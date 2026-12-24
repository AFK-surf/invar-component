"""Validate Pion's workspace and Playground test selection and the snapshot saved by main."""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile


def digest(path):
    try:
        raw = path.read_bytes()
        snap = json.loads(raw)
    except (OSError, ValueError, RecursionError):
        return None
    if (isinstance(snap, dict) and snap.get("format") == "reach-snap-v1"
            and snap.get("verified") is True and snap.get("packages")):
        return hashlib.sha256(raw).hexdigest()
    return None


def baseline(root, prefix, key):
    path = root / "pion-reach.json"
    match = re.fullmatch(re.escape(prefix) + r"[0-9a-f]{40}-([0-9a-f]{64})", key)
    if match and digest(path) == match[1]:
        return path
    if key:
        print("[gates] unusable test snapshot, running every candidate", file=sys.stderr)
    # An empty answer tells gates.sh to pass a missing path in its fresh temporary directory.
    return ""


def report(result):
    selection = result["selection"]
    if selection["mode"] != "affected":
        raise SystemExit("Unexpected test selection")
    candidates = selected = 0
    for p in selection["packages"]:
        reasons = p["reasons"]
        if (any(type(n) is not int or n < 0 for n in
                (p["selected"], p["skipped"], p["candidates"], reasons["changed"], reasons["added"], reasons["fallback"]))
                or p["selected"] + p["skipped"] != p["candidates"]
                or reasons["changed"] + reasons["added"] + reasons["fallback"] != p["selected"]
                or (p["fallback_reason"] and p["skipped"])):
            raise SystemExit("Inconsistent test selection")
        candidates += p["candidates"]
        selected += p["selected"]
        print(f'  {p["package"]}: selected={p["selected"]}/{p["candidates"]} skipped={p["skipped"]} '
              f'changed={reasons["changed"]} added={reasons["added"]} fallback={p["fallback_reason"] or "none"}')
    if not candidates or selected != result["total"] or len(result["tests"]) != selected:
        raise SystemExit("Inconsistent workspace test count")
    print(f"  selected={selected}/{candidates} skipped={candidates - selected} (unchanged)")


def publish(root, result):
    candidate = root / "pion-reach-next.json"
    sha = digest(candidate)
    if not sha or result.get("isolated_reruns", 0) != 0:
        print("[gates] no clean, verified test snapshot to save")
        return
    candidate.replace(root / "pion-reach.json")
    with open(os.environ["GITHUB_OUTPUT"], "a") as out:
        print(f"reach={sha}", file=out)


def gh(*args):
    return subprocess.run(["gh", *args], check=True, capture_output=True, text=True, timeout=8).stdout


def tested(root, repo, name, ask=gh):
    """Take the snapshot of a pull request of this repository whose green run tested this very tree with this Pion.

    None of it is trusted halfway: whatever is missing or unlike what it should be leaves main to run the tests.
    """
    try:
        found = json.loads(ask("api", f"repos/{repo}/actions/artifacts?name={name}&per_page=10"))["artifacts"]
        for artifact in found:
            origin = artifact["workflow_run"]
            # A fork's run keeps its artifacts here too.
            if (artifact["name"] != name or artifact["expired"]
                    or origin["head_repository_id"] != origin["repository_id"]):
                continue
            run = json.loads(ask("api", f"repos/{repo}/actions/runs/{origin['id']}"))
            if (run["event"], run["status"], run["conclusion"], run["path"]) != (
                    "pull_request", "completed", "success", ".github/workflows/ci.yml"):
                continue
            with tempfile.TemporaryDirectory(dir=root) as into:
                ask("run", "download", str(origin["id"]), "--repo", repo, "--name", name, "--dir", into)
                sha = digest(Path(into) / "pion-reach.json")
                if not sha:
                    continue
                (Path(into) / "pion-reach.json").replace(root / "pion-reach.json")
            print(f"[gates] this tree passed every test in run {origin['id']}: its snapshot is taken")
            return sha
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as error:
        print(f"[gates] could not ask for a tested tree: {type(error).__name__}")
        return None
    print("[gates] no pull request tested this tree: running the tests")
    return None


if __name__ == "__main__":
    if sys.argv[1:] == ["--tested"]:
        taken = tested(Path(os.environ["RUNNER_TEMP"]), os.environ["GITHUB_REPOSITORY"], os.environ["TESTED_NAME"])
        if taken:
            with open(os.environ["GITHUB_OUTPUT"], "a") as out:
                print(f"reach={taken}", file=out)
        sys.exit()
    print(baseline(Path(os.environ["RUNNER_TEMP"]), os.environ["REACH_PREFIX"], os.environ.get("REACH_KEY", "")))
