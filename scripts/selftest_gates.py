#!/usr/bin/env python3
"""Unified red/green counterexample selftest for invar-component (Desktop + Mobile + Cross-Paradigm + Unified Gates).

Runs:
  1. `scripts/selftest_desktop_gates.py` (all Desktop layer, arch, hygiene, invar rev, and CLI checks)
  2. `scripts/selftest_mobile_gates.py` (all Mobile layer, arch, showcase, hygiene, and CLI checks)
  3. Monorepo-level adversarial tests:
     - `check_cross_paradigm.py`: desktop->mobile / mobile->desktop manifest & import RED, comments & playground GREEN
     - `check_hygiene.py`: index/HEAD rejects "open", unrelated-history merge side-branch allows "open", all history
       rejects "iconists"
     - `check_invar_rev.py`: residual external `AFK-surf/invar-mobile.git` in manifest or lock is RED
     - `gates.sh`: `--scope` validation & `--changed-from` CLI validation
"""
import io
import os
from pathlib import Path
import subprocess
import sys
import tempfile

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_cross_paradigm
import check_invar_rev
import selftest_desktop_gates
import selftest_mobile_gates


def write_tree(root, files):
    for rel, content in files.items():
        path = root / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")


def run_cross(root):
    buf = io.StringIO()
    old = sys.stdout
    sys.stdout = buf
    try:
        rc = check_cross_paradigm.check_cross_paradigm(root=str(root))
    finally:
        sys.stdout = old
    return rc, buf.getvalue()


def test_cross_paradigm_gate():
    # Clean baseline: desktop + mobile isolated, playground uses both -> GREEN
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": '[workspace]\nmembers = ["packages/desktop_ui", "packages/mobile_ui"]\n',
            "packages/desktop_ui/pion.toml": '[package]\nname = "desktop_ui"\n[dependencies]\ndesktop_tokens = { path = "../desktop_tokens" }\n',
            "packages/desktop_ui/src/a.pion": '// import "mobile_ui"\nimport "desktop_tokens"\npub fn d() -> Unit { () }\n',
            "packages/mobile_ui/pion.toml": '[package]\nname = "mobile_ui"\n[dependencies]\nmobile_tokens = { path = "../mobile_tokens" }\n',
            "packages/mobile_ui/src/a.pion": '/* import "desktop_ui" */\nimport "mobile_tokens"\npub fn m() -> Unit { () }\n',
            "packages/playground/pion.toml": (
                '[package]\nname = "invar_playground"\n[dependencies]\n'
                'desktop_ui = { path = "../desktop_ui" }\nmobile_ui = { path = "../mobile_ui" }\n'
            ),
            "packages/playground/src/main.pion": 'import "desktop_ui"\nimport "mobile_ui"\npub fn main() -> Unit { () }\n',
        })
        rc, out = run_cross(root)
        assert rc == 0, f"expected clean monorepo + playground GREEN:\n{out}"

    # desktop manifest -> mobile_tokens -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/desktop_ui/pion.toml": '[package]\nname = "desktop_ui"\n[dependencies]\nmobile_tokens = { path = "../mobile_tokens" }\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected desktop->mobile manifest RED:\n{out}"

    # desktop test source -> import "mobile_ui" -> RED (tests are not exempt)
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/desktop_ui/src/foo_test.pion": 'import "mobile_ui"\ntest "bad" { () }\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected desktop test->mobile import RED:\n{out}"

    # mobile manifest -> desktop_tokens -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/mobile_ui/pion.toml": '[package]\nname = "mobile_ui"\n[dependencies]\ndesktop_tokens = { path = "../desktop_tokens" }\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected mobile->desktop manifest RED:\n{out}"

    # mobile source -> import "desktop_ui" -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/mobile_pages/src/p.pion": 'import "desktop_ui"\npub fn p() -> Unit { () }\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected mobile->desktop import RED:\n{out}"

    # Non-playground package mixing both -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "packages/shared_hack/pion.toml": '[package]\nname = "shared_hack"\n[dependencies]\ndesktop_ui = { path = "../desktop_ui" }\nmobile_ui = { path = "../mobile_ui" }\n',
        })
        rc, out = run_cross(root)
        assert rc == 1 and "[DEP_CROSS_PARADIGM]" in out, f"expected non-playground dual-paradigm RED:\n{out}"


def test_unified_hygiene_merge_history():
    hygiene = os.path.join(SCRIPT_DIR, "check_hygiene.py")
    mpack = "packages/mobile_icon_pack/src/pack.pion"
    dpack = "packages/desktop_icon_pack/src/data_lucide.pion"
    lucide = 'pub fn pack_name() -> String { "lucide" }\n'
    open_stub = 'pub fn pack_name() -> String { "open" }\n'
    iconists = '// Central Icons by Iconists\npub fn pack_name() -> String { "lucide" }\n'
    env = {k: v for k, v in os.environ.items() if not k.startswith(("GIT_", "HYGIENE_"))}

    def git(root, *args):
        return subprocess.run(["git", *args], cwd=root, env=env, check=True, capture_output=True, text=True).stdout.strip()

    def run_hygiene(root, *args):
        r = subprocess.run([sys.executable, hygiene, *args], cwd=root, env=env, capture_output=True, text=True)
        return r.returncode, r.stdout + r.stderr

    # Unrelated-history merge where side-branch had early "open" stub -> final "lucide" is GREEN under --commits BASE
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        git(root, "init", "-q", "-b", "main")
        git(root, "config", "user.name", "Lin")
        git(root, "config", "user.email", "lin@example.com")
        git(root, "config", "commit.gpgsign", "false")
        write_tree(root, {dpack: lucide})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "desktop base")
        base_sha = git(root, "rev-parse", "HEAD")

        git(root, "checkout", "--orphan", "mobile-hist", "-q")
        git(root, "rm", "-rf", ".", "-q")
        write_tree(root, {mpack: open_stub})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "early mobile stub")
        write_tree(root, {mpack: lucide})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "mobile lucide")

        git(root, "checkout", "main", "-q")
        git(root, "merge", "--allow-unrelated-histories", "--no-edit", "mobile-hist", "-q")

        rc, out = run_hygiene(root, "--commits", base_sha)
        assert rc == 0, f"expected unrelated-history merge with early open stub GREEN:\n{out}"

        # Putting "open" back in index must be RED
        write_tree(root, {mpack: open_stub})
        git(root, "add", mpack)
        rc, out = run_hygiene(root, "--commits", base_sha)
        assert rc == 1, f"expected open stub in index RED:\n{out}"

    # Unrelated-history merge where side-branch ever touched "iconists" must be RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        git(root, "init", "-q", "-b", "main")
        git(root, "config", "user.name", "Lin")
        git(root, "config", "user.email", "lin@example.com")
        git(root, "config", "commit.gpgsign", "false")
        write_tree(root, {dpack: lucide})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "desktop base")
        base_sha = git(root, "rev-parse", "HEAD")

        git(root, "checkout", "--orphan", "mobile-bad", "-q")
        git(root, "rm", "-rf", ".", "-q")
        write_tree(root, {mpack: iconists})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "leaked iconists")
        write_tree(root, {mpack: lucide})
        git(root, "add", "-A")
        git(root, "commit", "-q", "-m", "replace with lucide")

        git(root, "checkout", "main", "-q")
        git(root, "merge", "--allow-unrelated-histories", "--no-edit", "mobile-bad", "-q")

        rc, out = run_hygiene(root, "--commits", base_sha)
        assert rc == 1, f"expected leaked iconists in merge history RED:\n{out}"


def test_invar_rev_forbids_retired_mobile_git():
    rev = "a" * 40
    invar_line = f'view = {{ git = "https://github.com/AFK-surf/invar.git", rev = "{rev}", subdir = "packages/view" }}\n'
    lock_block = f'[[package]]\nname = "view"\ngit = "https://github.com/AFK-surf/invar.git"\nref = "rev:{rev}"\nrev = "{rev}"\n'
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": "[workspace.dependencies]\n" + invar_line,
            "pion.lock": lock_block,
            "packages/playground/pion.toml": (
                "[dependencies]\n" + invar_line
                + 'mobile_ui = { git = "https://github.com/AFK-surf/invar-mobile.git", rev = "' + rev + '", subdir = "packages/mobile_ui" }\n'
            ),
            "packages/playground/pion.lock": lock_block,
        })
        buf = io.StringIO()
        old = sys.stderr
        sys.stderr = buf
        try:
            rc = check_invar_rev.check_invar_rev(root=str(root))
        finally:
            sys.stderr = old
        assert rc == 1 and "invar-mobile.git" in buf.getvalue(), f"expected retired invar-mobile.git RED:\n{buf.getvalue()}"


def test_gates_scope_cli():
    gates = os.path.join(SCRIPT_DIR, "gates.sh")
    for args in (["--scope"], ["--scope", "bogus"], ["--changed-from"]):
        r = subprocess.run(["bash", gates, *args], capture_output=True, text=True)
        assert r.returncode == 2, f"expected exit 2 for {args}, got {r.returncode}: {r.stderr}"


def main():
    print("=== [1/3] selftest_desktop_gates ===")
    rc_d = selftest_desktop_gates.main()
    if rc_d != 0:
        return rc_d
    print("=== [2/3] selftest_mobile_gates ===")
    rc_m = selftest_mobile_gates.main()
    if rc_m != 0:
        return rc_m
    print("=== [3/3] unified monorepo gates ===")
    unified = [
        ("cross-paradigm isolation (DEP_CROSS_PARADIGM)", test_cross_paradigm_gate),
        ("unified hygiene merge history (open stub vs iconists)", test_unified_hygiene_merge_history),
        ("invar_rev forbids retired invar-mobile.git", test_invar_rev_forbids_retired_mobile_git),
        ("gates.sh --scope / --changed-from CLI validation", test_gates_scope_cli),
    ]
    for name, fn in unified:
        fn()
        print(f"  PASS  {name}")
    print(f"selftest_gates (unified): all {len(unified)} monorepo suite(s) PASSED")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
