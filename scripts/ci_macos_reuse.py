#!/usr/bin/env python3
"""Decide whether push:main must run macos.yml or can safely skip it.

Pure standard library and strictly fail-closed: any missing or invalid input,
API error, ambiguous job/step identity, or git failure outputs run_macos=true.

Usage:
  python3 -B scripts/ci_macos_reuse.py
  python3 -B scripts/ci_macos_reuse.py --self-test
"""
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request

MACOS_JOB_NAME = "macOS arm64"
NATIVE_GATES_STEP = "Run native gates"
MAIN_TESTS_STEP = "Run the prepared Playground tests"
WORKFLOW_FILE = "macos.yml"
MAX_MAIN_CACHE_AGE_SECS = 14400
MAX_FUTURE_SKEW_SECS = 300
MAX_MAIN_JOBS_QUERIES = 10
API_TIMEOUT_SECS = 8

HEX40_RE = re.compile(r"^[0-9a-f]{40}$")
REPO_RE = re.compile(r"^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$")
POS_INT_RE = re.compile(r"^[1-9][0-9]*$")

CACHE_INPUT_FILES = frozenset({
    "pion.toml",
    "pion.lock",
    ".github/workflows/macos.yml",
    "scripts/ci_macos_reuse.py",
    "scripts/gates.sh",
    "scripts/ci_reach.py",
    "scripts/ci-fetch-pion-prebuilt.sh",
})
NON_NATIVE_EXACT = frozenset({
    "THIRD_PARTY_NOTICES.md",
    "LICENSE",
    ".gitignore",
    ".github/workflows/npm-icons-ci.yml",
})
NON_NATIVE_PREFIXES = ("docs/", "skills/", "packages/npm-icons/")


def is_pos_int(value):
    return type(value) is int and value > 0


def parse_iso_utc(value):
    if not isinstance(value, str) or not value:
        return None
    text = value[:-1] + "+00:00" if value.endswith("Z") else value
    try:
        dt = datetime.fromisoformat(text)
    except ValueError:
        return None
    if dt.tzinfo is None:
        return None
    return dt.astimezone(timezone.utc)


def is_cache_input(path):
    return path in CACHE_INPUT_FILES or path.endswith("/pion.toml") or path.endswith("/pion.lock")


def is_non_native(path):
    if not path or path.startswith("/") or ".." in path.split("/"):
        return False
    return (
        path in NON_NATIVE_EXACT
        or path.endswith(".md")
        or path.startswith("LICENSE-")
        or any(path.startswith(prefix) for prefix in NON_NATIVE_PREFIXES)
    )


def github_get_json(url, token):
    req = urllib.request.Request(
        url,
        headers={
            "Accept": "application/vnd.github+json",
            "Authorization": f"Bearer {token}",
            "X-GitHub-Api-Version": "2022-11-28",
            "User-Agent": "invar-ui-ci-macos-reuse",
        },
    )
    with urllib.request.urlopen(req, timeout=API_TIMEOUT_SECS) as resp:
        return json.loads(resp.read().decode("utf-8"))


def run_git(repo_root, *args):
    return subprocess.run(
        ["git", *args],
        cwd=repo_root,
        capture_output=True,
        check=False,
    )


def sort_runs_desc(runs):
    valid = []
    for run in runs:
        if not isinstance(run, dict):
            continue
        created = parse_iso_utc(run.get("created_at"))
        run_id = run.get("id")
        if created is None or not is_pos_int(run_id):
            continue
        valid.append((created, run_id, run))
    valid.sort(key=lambda item: (item[0], item[1]), reverse=True)
    return [item[2] for item in valid]


def fetch_jobs(api_get, gh_repo, run_id):
    path = f"https://api.github.com/repos/{gh_repo}/actions/runs/{run_id}/jobs?filter=latest&per_page=100"
    data = api_get(path)
    if not isinstance(data, dict) or not isinstance(data.get("jobs"), list):
        raise ValueError("invalid jobs payload")
    jobs = data["jobs"]
    total = data.get("total_count")
    if total is not None and (type(total) is not int or total != len(jobs)):
        raise ValueError("truncated jobs payload")
    return jobs


def job_matches_run(job, run_id, head_sha, run_attempt):
    return (
        type(job.get("run_id")) is int
        and job.get("run_id") == run_id
        and isinstance(job.get("head_sha"), str)
        and job.get("head_sha") == head_sha
        and type(job.get("run_attempt")) is int
        and job.get("run_attempt") == run_attempt
    )


def step_succeeded(job, step_name):
    steps = job.get("steps")
    if not isinstance(steps, list):
        return False
    matches = [s for s in steps if isinstance(s, dict) and s.get("name") == step_name]
    if len(matches) != 1:
        return False
    step = matches[0]
    return step.get("status") == "completed" and step.get("conclusion") == "success"


def find_latest_green_main_run(api_get, gh_repo, current_run_id):
    url = (
        f"https://api.github.com/repos/{gh_repo}/actions/workflows/{WORKFLOW_FILE}/runs"
        "?branch=main&event=push&status=completed&per_page=30"
    )
    data = api_get(url)
    if not isinstance(data, dict) or not isinstance(data.get("workflow_runs"), list):
        raise ValueError("invalid main runs payload")
    checked = 0
    for run in sort_runs_desc(data["workflow_runs"]):
        run_id = run.get("id")
        if run_id == current_run_id:
            continue
        if run.get("status") != "completed" or run.get("conclusion") != "success" or run.get("event") != "push":
            continue
        if run.get("head_branch") != "main":
            continue
        repo = run.get("repository")
        if not isinstance(repo, dict) or repo.get("full_name") != gh_repo:
            continue
        run_head_sha = run.get("head_sha")
        run_attempt = run.get("run_attempt")
        if not isinstance(run_head_sha, str) or not HEX40_RE.match(run_head_sha) or not is_pos_int(run_attempt):
            return None, "main_run_invalid"
        if checked >= MAX_MAIN_JOBS_QUERIES:
            break
        checked += 1
        jobs = fetch_jobs(api_get, gh_repo, run_id)
        matching = [j for j in jobs if isinstance(j, dict) and j.get("name") == MACOS_JOB_NAME]
        if not matching:
            continue
        if len(matching) != 1:
            return None, "main_job_ambiguous"
        job = matching[0]
        if not job_matches_run(job, run_id, run_head_sha, run_attempt):
            return None, "main_job_mismatch"
        if job.get("status") != "completed":
            return None, "main_job_incomplete"
        if job.get("conclusion") == "skipped":
            continue
        if job.get("conclusion") != "success" or not (
                step_succeeded(job, NATIVE_GATES_STEP) and step_succeeded(job, MAIN_TESTS_STEP)):
            continue
        completed_at = parse_iso_utc(job.get("completed_at"))
        if completed_at is None:
            return None, "main_job_missing_completed_at"
        return (run_head_sha, completed_at), None
    return None, "main_cache_refresh"


def validate_env(env):
    token = env.get("GH_TOKEN", "")
    gh_repo = env.get("GH_REPO", "")
    head_sha = env.get("HEAD_SHA", "")
    run_id_raw = env.get("CURRENT_RUN_ID", "")
    if not token or not REPO_RE.match(gh_repo):
        return None
    if not HEX40_RE.match(head_sha):
        return None
    if not POS_INT_RE.match(run_id_raw):
        return None
    return token, gh_repo, head_sha, int(run_id_raw)


def plan_macos_run(env=None, repo_root=None, api_get=None, now=None):
    env = os.environ if env is None else env
    repo_root = Path(__file__).resolve().parent.parent if repo_root is None else Path(repo_root)
    now = datetime.now(timezone.utc) if now is None else now.astimezone(timezone.utc)
    parsed = validate_env(env)
    if parsed is None:
        return True, "invalid_env"
    token, gh_repo, head_sha, current_run_id = parsed
    fetcher = (lambda url: github_get_json(url, token)) if api_get is None else api_get

    try:
        prev_main, err = find_latest_green_main_run(fetcher, gh_repo, current_run_id)
    except (OSError, ValueError, urllib.error.URLError, TimeoutError, RecursionError):
        return True, "api_error"
    if prev_main is None:
        return True, err

    prev_main_sha, completed_at = prev_main
    age = (now - completed_at).total_seconds()
    if age > MAX_MAIN_CACHE_AGE_SECS or age < -MAX_FUTURE_SKEW_SECS:
        return True, "main_cache_refresh"

    anc = run_git(repo_root, "merge-base", "--is-ancestor", prev_main_sha, head_sha)
    if anc.returncode != 0:
        return True, "prev_main_not_ancestor"

    diff = run_git(repo_root, "diff", "-z", "--name-only", "--no-renames", f"{prev_main_sha}..{head_sha}")
    if diff.returncode != 0:
        return True, "git_diff_failed"
    changed = [p for p in diff.stdout.decode("utf-8", errors="surrogateescape").split("\0") if p]
    if not changed:
        return True, "empty_diff"

    if any(is_cache_input(p) for p in changed):
        return True, "cache_inputs_changed"
    if all(is_non_native(p) for p in changed):
        return False, "non_native_changes_only"

    # A pull request green on this very tree is no reason to skip: it neither linked the Playground's app nor drew with it, and
    # may be green by a second try. What passed in it for good is not tested again (scripts/ci_reach.py --tested).
    return True, "native_changes"


def write_outputs(run_macos, reason, env=None):
    env = os.environ if env is None else env
    value = "true" if run_macos else "false"
    out_path = env.get("GITHUB_OUTPUT", "")
    if out_path:
        with open(out_path, "a", encoding="utf-8") as stream:
            stream.write(f"run_macos={value}\nreason={reason}\n")
    print(f"run_macos={value} reason={reason}")


def _extract_job_block(text, job_name):
    marker = f"  {job_name}:\n"
    start = text.find(marker)
    assert start != -1, f"missing job block: {job_name}"
    rest = text[start + len(marker):]
    match = re.search(r"\n  [A-Za-z0-9_-]+:\n", rest)
    return rest if match is None else rest[:match.start()]


def validate_workflow_text(text):
    gate = _extract_job_block(text, "macos-gate")
    macos = _extract_job_block(text, "macos")
    for name, block in (("macos-gate", gate), ("macos", macos)):
        tm = re.search(r"^    timeout-minutes:\s*(\d+)\s*$", block, re.M)
        assert tm and int(tm.group(1)) <= 3, f"{name}: timeout-minutes must be <= 3"
    assert "if: github.event_name == 'push' && github.ref == 'refs/heads/main'" in gate, "macos-gate if mismatch"
    assert "needs: macos-gate" in macos, "macos must need macos-gate"
    expected_if = (
        "if: ${{ !cancelled() && (github.event_name == 'pull_request' "
        "|| needs.macos-gate.result != 'success' || needs.macos-gate.outputs.run_macos != 'false') }}"
    )
    assert expected_if in macos, "macos fail-closed if mismatch"
    assert "            bash scripts/gates.sh --native-only\n" in macos, "a pull request must run gates.sh --native-only"
    assert "            bash scripts/gates.sh --native-only --ci-prepare\n" in macos, "main must build before it tests"
    assert f"      - name: {MAIN_TESTS_STEP}\n" in macos, "missing main's tests step name"
    assert "        run: bash scripts/gates.sh --native-only --ci-test\n" in macos, "main must run the prepared tests"
    assert (macos.index("Save Pion CAS") < macos.index("ci_reach.py --tested") < macos.index("--ci-test")
            < macos.index("Save verified test snapshot")), "main saves its objects, looks at pull requests, then tests"
    assert "--changed-from" not in macos, "macos must not pass --changed-from"


def self_test():
    repo = "example-org/example-ui"
    now = datetime(2026, 6, 1, 12, 0, 0, tzinfo=timezone.utc)
    fresh_iso = "2026-06-01T11:30:00Z"
    stale_iso = "2026-06-01T07:59:59Z"

    def make_run(run_id, event, sha, created):
        return {
            "id": run_id,
            "event": event,
            "status": "completed",
            "conclusion": "success",
            "head_sha": sha,
            "head_branch": "main" if event == "push" else "feat",
            "run_attempt": 1,
            "created_at": created,
            "repository": {"full_name": repo},
            "head_repository": {"full_name": repo},
        }

    def make_jobs(run, sha, conclusion="success", completed_at=fresh_iso, steps=(), count=1, **more):
        job = {
            "name": MACOS_JOB_NAME,
            "status": "completed",
            "conclusion": conclusion,
            "run_id": run,
            "head_sha": sha,
            "run_attempt": 1,
            "completed_at": completed_at,
            "steps": list(steps),
            **more,
        }
        return {"total_count": count, "jobs": [dict(job) for _ in range(count)]}

    def ok_step(name, conclusion="success"):
        return {"name": name, "status": "completed", "conclusion": conclusion}

    main_steps = [ok_step(NATIVE_GATES_STEP), ok_step(MAIN_TESTS_STEP)]

    def git(root, *args):
        subprocess.run(["git", *args], cwd=root, check=True, capture_output=True)

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        git(root, "init", "-q", "-b", "main")
        git(root, "config", "user.name", "Lin")
        git(root, "config", "user.email", "lin@example.com")
        git(root, "config", "commit.gpgsign", "false")

        def commit(files, msg):
            for rel, content in files.items():
                p = root / rel
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_text(content, encoding="utf-8")
            git(root, "add", "-A")
            git(root, "commit", "-q", "-m", msg)
            return run_git(root, "rev-parse", "HEAD").stdout.decode().strip()

        base_sha = commit({"packages/ui/a.pion": "pub fn a() -> Int { 1 }\n"}, "base")
        feat_sha = commit({"packages/ui/a.pion": "pub fn a() -> Int { 2 }\n"}, "feat")
        docs_sha = commit({"docs/guide.md": "# Guide\n", "packages/npm-icons/index.js": "export {}\n"}, "docs")
        mixed_pion_sha = commit({"docs/note.md": "n\n", "packages/ui/b.pion": "pub fn b() -> Int { 1 }\n"}, "mixed-pion")
        mixed_sha = commit({"docs/a.md": "x\n", "scripts/helper.py": "x = 1\n"}, "mixed")
        window_sha = commit({"packages/playground_window/src/main.pion": "pub fn main() -> Unit { () }\n"}, "window")
        lock_sha = commit({"packages/ui/pion.lock": "rev = 1\n"}, "lock")
        wf_sha = commit({".github/workflows/macos.yml": "name: macos\n"}, "wf")
        gates_sha = commit({"scripts/gates.sh": "#!/bin/sh\n"}, "gates")

        git(root, "checkout", "-q", "--orphan", "unrelated")
        git(root, "rm", "-rf", "-q", ".")
        orphan_sha = commit({"README.md": "unrelated\n"}, "orphan")
        git(root, "checkout", "-q", "main")

        def run_case(head_sha, main_runs, jobs_map, env_override=None, pr_runs=()):
            env = {"GH_TOKEN": "tok", "GH_REPO": repo, "HEAD_SHA": head_sha, "CURRENT_RUN_ID": "999", **(env_override or {})}

            def api(url):
                if "/workflows/macos.yml/runs?" in url:
                    return {"workflow_runs": list(main_runs if "?branch=main&event=push" in url else pr_runs)}
                m = re.search(r"/actions/runs/(\d+)/jobs", url)
                assert m, f"unexpected URL: {url}"
                val = jobs_map[int(m.group(1))]
                if isinstance(val, Exception):
                    raise val
                return val

            return plan_macos_run(env=env, repo_root=root, api_get=api, now=now)

        def after(sha):
            return [make_run(10, "push", sha, "2026-06-01T11:29:00Z")], {10: make_jobs(10, sha, steps=main_steps)}

        runs_ok, jobs_ok = after(base_sha)

        # Whatever native is changed runs, docs beside it or not.
        for sha, prev in ((feat_sha, base_sha), (mixed_pion_sha, docs_sha), (mixed_sha, docs_sha), (window_sha, mixed_sha)):
            assert run_case(sha, *after(prev)) == (True, "native_changes"), sha

        # The app's entry alone changed, and a pull request green on the same tree, by the record such a run used to leave:
        # it linked no app and drew nothing.
        tree = run_git(root, "rev-parse", f"{window_sha}^{{tree}}").stdout.decode().strip()
        pion_sha = "1" * 40
        runs, jobs = after(mixed_sha)
        jobs[20] = make_jobs(20, "a" * 40, steps=[ok_step(NATIVE_GATES_STEP), ok_step(f"Verified main tree {tree} ({pion_sha})")])
        assert run_case(window_sha, runs, jobs, env_override={"PION_SHA": pion_sha},
                        pr_runs=[make_run(20, "pull_request", "a" * 40, "2026-06-01T11:50:00Z")]) == (True, "native_changes")

        # Changes of nothing native skip, and the answer is written for the workflow.
        res, reason = run_case(docs_sha, *after(feat_sha))
        assert (res, reason) == (False, "non_native_changes_only"), (res, reason)
        gh_out = root / "gh_out"
        write_outputs(res, reason, {"GITHUB_OUTPUT": str(gh_out)})
        assert gh_out.read_text(encoding="utf-8") == "run_macos=false\nreason=non_native_changes_only\n"

        # A skipped main run is passed over for the older real one; alone, it vouches for nothing.
        skipped = make_run(11, "push", feat_sha, "2026-06-01T11:55:00Z")
        runs, jobs = after(feat_sha)
        jobs[11] = make_jobs(11, feat_sha, conclusion="skipped")
        assert run_case(docs_sha, [skipped, *runs], jobs) == (False, "non_native_changes_only")
        assert run_case(docs_sha, [skipped], jobs) == (True, "main_cache_refresh")

        # Nor does one past 4 hours, one that built the tests and did not run them, one there are two of or another run's.
        for bad, why in (
            (dict(completed_at=stale_iso, steps=main_steps), "main_cache_refresh"),
            (dict(steps=[ok_step(NATIVE_GATES_STEP)]), "main_cache_refresh"),
            (dict(steps=[ok_step(NATIVE_GATES_STEP), ok_step(MAIN_TESTS_STEP, conclusion="skipped")]), "main_cache_refresh"),
            (dict(steps=main_steps, count=2), "main_job_ambiguous"),
            (dict(steps=main_steps, run_id=21), "main_job_mismatch"),
            (dict(steps=main_steps, head_sha="c" * 40), "main_job_mismatch"),
            (dict(steps=main_steps, run_attempt=2), "main_job_mismatch"),
        ):
            assert run_case(docs_sha, runs, {10: make_jobs(10, feat_sha, **bad)}) == (True, why), bad

        # Cache/workflow input changes force a run.
        for sha, prev in ((lock_sha, window_sha), (wf_sha, lock_sha), (gates_sha, wf_sha)):
            assert run_case(sha, *after(prev)) == (True, "cache_inputs_changed")

        # API failures, invalid JSON, non-ancestor, missing env -> fail-closed.
        for exc in (urllib.error.HTTPError("https://api.github.com", 500, "err", {}, None), TimeoutError("t"), ValueError("json")):
            assert run_case(docs_sha, runs, {10: exc}) == (True, "api_error")
        assert run_case(orphan_sha, runs_ok, jobs_ok) == (True, "prev_main_not_ancestor")
        assert run_case(docs_sha, runs, jobs, env_override={"HEAD_SHA": "short"}) == (True, "invalid_env")
        assert run_case(docs_sha, runs, jobs, env_override={"GH_TOKEN": ""}) == (True, "invalid_env")

    wf_path = Path(__file__).resolve().parent.parent / ".github" / "workflows" / WORKFLOW_FILE
    wf_text = wf_path.read_text(encoding="utf-8")
    validate_workflow_text(wf_text)
    mutations = [
        ("if: github.event_name == 'push' && github.ref == 'refs/heads/main'", "if: always()"),
        ("needs.macos-gate.outputs.run_macos != 'false'", "needs.macos-gate.outputs.run_macos == 'true'"),
        ("timeout-minutes: 3", "timeout-minutes: 4"),
        ("            bash scripts/gates.sh --native-only\n", "            bash scripts/gates.sh --native-only --changed-from origin/main\n"),
        ("--native-only --ci-prepare", "--native-only"),
        (f"- name: {MAIN_TESTS_STEP}", "- name: Test"),
        ("        run: bash scripts/gates.sh --native-only --ci-test\n", "        run: true\n"),
    ]
    for old, new in mutations:
        mutated = wf_text.replace(old, new, 1)
        assert mutated != wf_text, f"mutation target missing: {old}"
        try:
            validate_workflow_text(mutated)
        except AssertionError:
            continue
        raise AssertionError(f"workflow validator missed mutation: {old!r} -> {new!r}")


def main():
    if "--self-test" in sys.argv[1:]:
        self_test()
        print("ci_macos_reuse: self-test PASSED")
        return 0
    if sys.argv[1:]:
        print("usage: ci_macos_reuse.py [--self-test]", file=sys.stderr)
        return 2
    run_macos, reason = plan_macos_run()
    write_outputs(run_macos, reason)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
