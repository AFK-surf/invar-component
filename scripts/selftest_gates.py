#!/usr/bin/env python3
"""Red/green counterexample selftest for `check_layers.py`, `check_arch.py`, `check_showcase.py`, strict Playground
gating and the arguments of `gates.sh`.

Runs exclusively in isolated temporary directories so the repository working tree is never modified.
usage: python3 scripts/selftest_gates.py
"""
import contextlib
import io
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_arch
import check_layers
import check_showcase


def write_tree(root: Path, files: dict):
    for rel, content in files.items():
        p = root / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content, encoding="utf-8")


def base_fixture():
    return {
        "packages/mobile_tokens/pion.toml": '[package]\nname = "mobile_tokens"\n[dependencies]\n',
        "packages/mobile_tokens/src/metrics.pion": "pub let rule_w : Double = 1.0\n",
        "packages/mobile_tokens/src/date_sheet.pion": "pub let date_disc : Double = 40.0\n",
        "packages/mobile_tokens/src/transaction_row.pion": "pub let tx_strike_h : Double = 1.0\n",
        "packages/mobile_ui/pion.toml": (
            '[package]\nname = "mobile_ui"\n[dependencies]\nmobile_tokens = { workspace = true }\n'
            '[dev-dependencies]\nmobile_audit = { workspace = true }\n'
        ),
        "packages/mobile_ui/src/base.pion": (
            'import "mobile_tokens"\n'
            "pub fn base_rule() -> Double { mobile_tokens::rule_w }\n"
        ),
        "packages/mobile_ui/src/text.pion": (
            'import "mobile_tokens"\n'
            "pub fn Label(parent : Int) -> Int { let _ = mobile_tokens::rule_w\n parent }\n"
        ),
        "packages/mobile_ui/src/a_day.pion": (
            'import "mobile_tokens"\n'
            "pub fn DayMark(v : Int) -> Int { let _ = mobile_tokens::date_disc\n v.shapes(0) }\n"
        ),
        "packages/mobile_ui/src/a_ok.pion": (
            'import "view"\n'
            "pub fn OkAtom(v : view::View, share : () -> Double) -> view::View {\n"
            "  let _ = view::Role::Button\n"
            "  let _ = share()\n"
            "  let _ = v.lines(view::Live::Is([]))\n"
            "  v.shapes(view::Live::Is([]))\n"
            "}\n"
        ),
        "packages/mobile_ui/src/button.pion": "pub fn Button(parent : Int) -> Int { parent }\n",
        "packages/mobile_ui/src/amount_edit.pion": 'import "text"\npub fn amount_raw(s : String) -> String { s }\n',
        "packages/mobile_ui/src/m_share_rows.pion": "pub fn share(x : Int) -> Int { x }\n",
        "packages/mobile_ui/src/snap_carousel.pion": (
            "pub fn SnapCarousel[T : Eq](parent : Int, items : Array[T]) -> Int { let _ = items\n parent }\n"
        ),
        "packages/mobile_ui/src/ok_test.pion": (
            'import "mobile_audit"\n'
            'import "signals"\n'
            "let test_counter : signals::Ref[Int] = signals::ref_new(0)\n"
        ),
        "packages/mobile_pages/pion.toml": (
            '[package]\nname = "mobile_pages"\n[dependencies]\n'
            'mobile_tokens = { workspace = true }\nmobile_ui = { workspace = true }\n'
            '[dev-dependencies]\nmobile_audit = { workspace = true }\n'
        ),
        "packages/mobile_pages/src/home.pion": (
            'import "mobile_ui"\n'
            "pub fn HomePage(p : Int) -> Int { mobile_ui::Label(p) }\n"
        ),
    }


def run_layers(root: Path):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        rc = check_layers.check_layers(root=str(root))
    return rc, buf.getvalue()


def run_arch(root: Path):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        rc = check_arch.check_arch(root=str(root))
    return rc, buf.getvalue()


def case(name, fn):
    try:
        fn()
        print(f"  ok   {name}")
    except AssertionError as e:
        print(f"  FAIL {name}: {e}")
        raise


def test_clean_baseline():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, base_fixture())
        rc_l, out_l = run_layers(root)
        assert rc_l == 0, f"expected layers pass, got {rc_l}:\n{out_l}"
        rc_a, out_a = run_arch(root)
        assert rc_a == 0, f"expected arch pass, got {rc_a}:\n{out_a}"


def test_shapes_and_lines_layer_gate():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/m_bad.pion"] = "pub fn BadMol(v : Int) -> Int { v.shapes(0) }\n"
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 1 and "m_bad.pion" in out, f"expected .shapes( fail in molecule:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/m_bad_lines.pion"] = "pub fn BadMol(v : Int) -> Int { v.lines(0) }\n"
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 1 and "m_bad_lines.pion" in out, f"expected .lines( fail in molecule:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_pages/src/bad_page.pion"] = "pub fn BadPage(v : Int) -> Int { v.shapes(0) }\n"
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 1 and "bad_page.pion" in out, f"expected .shapes( fail in page:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/m_comment_string.pion"] = (
            '/* multiline comment with .shapes(0) and .lines(0)\n'
            '   /* nested .ground(0) */\n'
            '   still commented .shapes(1) */\n'
            'pub fn SafeMol() -> String { "literal .shapes(0) and .lines(0)" }\n'
        )
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 0, f"expected comment/string .shapes(/.lines( ignored:\n{out}"


def test_multiline_binding_and_comments():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/bad_multiline.pion"] = (
            'import "signals"\n'
            "let\n"
            "  hidden_counter\n"
            "  : signals::Ref[Int]\n"
            "  = signals::ref_new(0)\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[TEST_ISO_GLOBAL_REF]" in out and "hidden_counter" in out, (
            f"expected multiline Ref caught:\n{out}"
        )

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/commented_multiline.pion"] = (
            'import "signals"\n'
            "/*\n"
            "let\n"
            "  commented_counter : signals::Ref[Int] = signals::ref_new(0)\n"
            "*/\n"
            "pub fn LocalOk() -> Int {\n"
            "  let local_ref : signals::Ref[Int] = signals::ref_new(0)\n"
            "  local_ref.v\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected commented/local Ref allowed:\n{out}"


def test_global_counter_and_hook():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/bad_counter.pion"] = (
            "let amount_field_measured : signals::Ref[Int] = signals::ref_new(0)\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[TEST_ISO_GLOBAL_REF]" in out, f"expected global counter caught:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/bad_hook.pion"] = "fn reset_layout_count() -> Unit { () }\n"
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[TEST_ISO_HOOK]" in out, f"expected test hook caught:\n{out}"


def test_generic_constructor_and_per_fn_scoping():
    # Generic constructor called from atom -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/a_bad_generic.pion"] = (
            "pub fn BadAtom(p : Int) -> Int {\n"
            "  SnapCarousel\n"
            "    [String]\n"
            "    (\n"
            "      p, []\n"
            "    )\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_ATOM_UI_CALL]" in out and "SnapCarousel" in out, (
            f"expected multiline generic constructor call from atom caught:\n{out}"
        )

    # Multiline call `Button\n  (` in atom -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/a_bad_multiline_call.pion"] = (
            "pub fn BadMulti(p : Int) -> Int {\n"
            "  Button\n"
            "    (\n"
            "      p\n"
            "    )\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_ATOM_UI_CALL]" in out and "Button" in out, (
            f"expected multiline Button call from atom caught:\n{out}"
        )

    # Sibling function parameter `share` MUST NOT exempt illegal `share(1)` in another function -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/a_sibling_param.pion"] = (
            "fn ok_helper(share : () -> Double) -> Double {\n"
            "  share()\n"
            "}\n"
            "pub fn bad_sibling() -> Int {\n"
            "  share(1)\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_ATOM_UI_CALL]" in out and "a_sibling_param.pion:5" in out and "share" in out, (
            f"expected sibling param NOT to exempt call in bad_sibling:\n{out}"
        )


def test_foundation_reads_business_token():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/text.pion"] = (
            'import "mobile_tokens"\n'
            "pub fn Label(p : Int) -> Int { let _ = mobile_tokens::tx_strike_h\n p }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_FOUNDATION_TOKEN]" in out and "tx_strike_h" in out, (
            f"expected text.pion reading business token caught:\n{out}"
        )

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/base.pion"] = (
            'import "mobile_tokens"\n'
            "pub fn bad_base() -> Double { mobile_tokens::tx_strike_h }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_FOUNDATION_TOKEN]" in out and "tx_strike_h" in out, (
            f"expected base.pion reading business token caught:\n{out}"
        )


def test_package_reverse_imports_and_pure_logic():
    # mobile_tokens prod imports mobile_ui -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_tokens/src/bad_tok.pion"] = 'import "mobile_ui"\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_IMPORT]" in out and "mobile_ui" in out, f"expected tokens->ui fail:\n{out}"

    # mobile_tokens manifest depends on mobile_ui -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_tokens/pion.toml"] = (
            '[package]\nname = "mobile_tokens"\n[dependencies]\nmobile_ui = { workspace = true }\n'
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_MANIFEST]" in out and "mobile_ui" in out, f"expected manifest fail:\n{out}"

    # mobile_ui prod imports mobile_audit -> RED (while ok_test.pion importing mobile_audit stays GREEN)
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/bad_prod.pion"] = 'import "mobile_audit"\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_IMPORT]" in out and "bad_prod.pion" in out and "ok_test.pion" not in out, (
            f"expected prod mobile_audit fail while test allowed:\n{out}"
        )

    # mobile_tokens test imports mobile_ui -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_tokens/src/bad_test.pion"] = 'import "mobile_ui"\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_IMPORT]" in out and "bad_test.pion" in out, (
            f"expected tokens test importing mobile_ui fail:\n{out}"
        )

    # pure logic module imports view -> RED
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/amount_edit.pion"] = 'import "view"\npub fn f() -> Unit { () }\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_PURE_LOGIC]" in out and "view" in out, f"expected pure logic fail:\n{out}"


def test_playground_strict_gate():
    # Minimal strict registry.py supporting generic constructors `pub fn Name[T](`
    registry_script = (
        'import argparse, re\n'
        'from pathlib import Path\n'
        'src = Path(__file__).resolve().parent / "src"\n'
        'output = src / "registry.pion"\n'
        'def generate(partial):\n'
        '    public = set()\n'
        '    for path in sorted((src.parents[1] / "mobile_ui/src").glob("*.pion")):\n'
        '        if path.name.endswith("_test.pion"): continue\n'
        '        for line in path.read_text().splitlines():\n'
        '            m = re.match(r"pub fn ([A-Z]\\w*)(?:\\[[^\\]]*\\])?\\(", line)\n'
        '            if m: public.add(m.group(1))\n'
        '    seen = set()\n'
        '    for path in sorted(src.glob("builder_*.pion")):\n'
        '        for row in re.findall(r"^///\\| @sample (.+)$", path.read_text(), re.M):\n'
        '            for k in row.split("|")[0].split(","):\n'
        '                seen.add(k.strip())\n'
        '    missing = sorted(public - seen)\n'
        '    if missing and not partial:\n'
        '        raise SystemExit("Missing " + ", ".join(missing))\n'
        '    return "// generated " + ",".join(sorted(seen)) + "\\n"\n'
        'p = argparse.ArgumentParser()\n'
        'p.add_argument("--partial", action="store_true")\n'
        'p.add_argument("--write", action="store_true")\n'
        'opts = p.parse_args()\n'
        'data = generate(opts.partial)\n'
        'if opts.write: output.write_text(data)\n'
        'elif not output.exists() or output.read_text() != data:\n'
        '    raise SystemExit("Stale registry")\n'
    )

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = {
            "packages/mobile_ui/src/snap_carousel.pion": (
                "pub fn SnapCarousel[T : Eq](p : Int, xs : Array[T]) -> Int { p }\n"
            ),
            "packages/mobile_playground/registry.py": registry_script,
            "packages/mobile_playground/src/builder_core.pion": "///| @sample Other | Other | Core | A, B, C, D\n",
            "packages/mobile_playground/src/registry.pion": "// generated Other\n",
        }
        write_tree(root, files)
        # Strict mode (no --partial) MUST fail on missing generic constructor SnapCarousel
        r_miss = subprocess.run(
            [sys.executable, str(root / "packages/mobile_playground/registry.py")],
            capture_output=True,
            text=True,
        )
        assert r_miss.returncode != 0 and "Missing SnapCarousel" in (r_miss.stdout + r_miss.stderr), (
            f"expected strict registry miss on SnapCarousel: rc={r_miss.returncode} out={r_miss.stdout}{r_miss.stderr}"
        )

        # Register SnapCarousel but leave registry.pion stale -> MUST fail
        (root / "packages/mobile_playground/src/builder_core.pion").write_text(
            "///| @sample SnapCarousel | Carousel | Core | A, B, C, D\n", encoding="utf-8"
        )
        r_stale = subprocess.run(
            [sys.executable, str(root / "packages/mobile_playground/registry.py")],
            capture_output=True,
            text=True,
        )
        assert r_stale.returncode != 0 and "Stale registry" in (r_stale.stdout + r_stale.stderr), (
            f"expected stale registry fail: rc={r_stale.returncode} out={r_stale.stdout}{r_stale.stderr}"
        )

        # Sync registry.pion -> MUST pass in strict mode
        subprocess.run(
            [sys.executable, str(root / "packages/mobile_playground/registry.py"), "--write"],
            check=True,
        )
        r_ok = subprocess.run(
            [sys.executable, str(root / "packages/mobile_playground/registry.py")],
            capture_output=True,
            text=True,
        )
        assert r_ok.returncode == 0, f"expected strict registry pass: {r_ok.stdout}{r_ok.stderr}"

    # Verify scripts/gates.sh has strict playground branch (no --partial on command lines) and explicit skip when absent
    gates_raw = Path(check_layers.ROOT, "scripts/gates.sh").read_text(encoding="utf-8")
    gates_code = "\n".join(line.split("#", 1)[0] for line in gates_raw.splitlines())
    assert "packages/mobile_playground/registry.py" in gates_code, "gates.sh missing registry.py check"
    assert "--partial" not in gates_code, "gates.sh must never pass --partial to registry.py"
    assert "gate check --json packages/mobile_playground" in gates_code, "gates.sh missing native playground check"
    assert "gate check --target wasm32 --json packages/mobile_playground" in gates_code, "gates.sh missing wasm32 playground check"
    assert "gate test --deps --json packages/mobile_playground" in gates_code, "gates.sh missing playground test with --deps"
    assert "gate test --json packages/mobile_playground" not in gates_code, "gates.sh must pass --deps to single-package playground test"
    assert "skip mobile_playground gate" in gates_code, "gates.sh missing explicit skip message when playground absent"


def test_compiler_nonzero_exit_fails_gate():
    gates_raw = Path(check_layers.ROOT, "scripts/gates.sh").read_text(encoding="utf-8")
    m = re.search(r"(gate\(\)\s*\{.*?\n\})", gates_raw, re.S)
    assert m, "could not locate gate() definition in scripts/gates.sh"
    gate_fn = m.group(1)

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        (root / "pion.toml").write_text(
            'invar = { git = "https://github.com/AFK-surf/invar.git", rev = "' + ("a" * 40) + '" }\n',
            encoding="utf-8",
        )
        fake_fail = root / "fake_pionc_fail.sh"
        fake_fail.write_text('#!/usr/bin/env bash\necho \'{"ok": true}\'\nexit 1\n', encoding="utf-8")
        fake_fail.chmod(0o755)
        fake_ok = root / "fake_pionc_ok.sh"
        fake_ok.write_text('#!/usr/bin/env bash\necho \'{"ok": true}\'\nexit 0\n', encoding="utf-8")
        fake_ok.chmod(0o755)

        harness = (
            "set -euo pipefail\n"
            f'cd "{root}"\n'
            'result="$(mktemp)"\n'
            'trap \'rm -f "$result"\' EXIT\n'
            f"{gate_fn}\n"
            'gate check --json\n'
        )
        r_red = subprocess.run(
            ["bash", "-c", f'compiler="{fake_fail}"\n{harness}'],
            capture_output=True,
            text=True,
        )
        assert r_red.returncode != 0, (
            f"expected non-zero compiler exit with ok=true JSON to FAIL gate(): rc={r_red.returncode} out={r_red.stdout}{r_red.stderr}"
        )
        r_green = subprocess.run(
            ["bash", "-c", f'compiler="{fake_ok}"\n{harness}'],
            capture_output=True,
            text=True,
        )
        assert r_green.returncode == 0, (
            f"expected zero compiler exit with ok=true JSON to PASS gate(): rc={r_green.returncode} out={r_green.stdout}{r_green.stderr}"
        )


def test_window_size_whitelist_gate():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/sheet.pion"] = (
            'import "view"\n'
            "pub fn BadSheet(s : view::View) -> Double { s.window_h() }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "OVERLAY_WINDOW_SIZE" in out and "sheet.pion" in out, (
            f"expected non-whitelisted .window_h() to fail:\n{out}"
        )

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/dialog.pion"] = (
            'import "view"\n'
            "pub fn BadDialog(col : view::View) -> Double { col.window_w() }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "OVERLAY_WINDOW_SIZE" in out and "dialog.pion" in out, (
            f"expected non-whitelisted .window_w() to fail:\n{out}"
        )

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/base.pion"] = (
            'import "mobile_tokens"\n'
            'import "view"\n'
            "pub fn base_rule(v : view::View) -> Double { let _ = mobile_tokens::rule_w\n v.window_w() + v.window_h() }\n"
        )
        files["packages/mobile_ui/src/popover.pion"] = (
            '// comment mentioning s.window_w() and s.window_h()\n'
            'pub fn SafePopover() -> String { "literal .window_w()" }\n'
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected whitelisted base.pion + comments/strings to pass:\n{out}"


def test_design_ladder_gates():
    red = {
        "TOKEN_LITERAL_SPACING": ("packages/mobile_tokens/src/widget.pion", "pub let widget_gap : Double = 10.0\n"),
        "GLYPH_LADDER": ("packages/mobile_tokens/src/widget.pion", "pub let widget_glyph : Double = 18.0\n"),
        "RADIUS_LADDER": ("packages/mobile_tokens/src/widget.pion", "pub let widget_r : Double = 16.0\n"),
        "UI_LOCAL_VALUE": ("packages/mobile_ui/src/widget.pion", "let widget_pad : Double = 14.0\n"),
        "ROUND_TIER": (
            "packages/mobile_ui/src/widget.pion",
            "pub fn W(v : view::View) -> Unit { let _ = IconButton(v, icon=\"x\", label=\"X\", on_press=fn() { () }, size=36.0, glyph=18.0) }\n",
        ),
        "WEIGHT_LITERAL": ("packages/mobile_ui/src/widget.pion", "pub fn W(v : view::View) -> Unit { let _ = Label(v, text=fn() { \"a\" }, weight=500) }\n"),
    }
    for code, (path, body) in red.items():
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[path] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and code in out, f"expected {code} RED:\n{out}"
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_tokens/src/widget.pion"] = (
            "pub let widget_gap : Double = sp_8\n"
            "pub let widget_glyph : Double = g_20\n"
            "pub let widget_r : Double = concentric(r_l, sp_8)\n"
            "pub let widget_h : Double = 120.0\n"
            "pub let priority_bar_gap : Double = 2.5\n"
        )
        files["packages/mobile_ui/src/widget.pion"] = (
            "let widget_pi : Double = 3.141592653589793\n"
            "// let widget_pad : Double = 14.0 in a comment, weight=500 too\n"
            "pub fn W(v : view::View) -> Unit { let _ = IconButton(v, icon=\"x\", label=\"X\", on_press=fn() { () }, tier=RoundTier::Compact) }\n"
            "pub fn T(v : view::View) -> Unit { let _ = IconButton(v, icon=\"x\", label=\"X\", on_press=fn() { () }, size=mobile_tokens::tab_h, glyph=mobile_tokens::g_24) }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected ladder-named tokens, a tier, an exempt tab and a mark GREEN:\n{out}"


def test_step_fade_gap_gate():
    for body in (
        "pub fn W(v : view::View) -> Unit { fade.go(v, 1.0, motion::tween(mobile_tokens::tray_in_ms, ease=.InOut, delay=mobile_tokens::tray_out_ms)) }\n",
        "pub fn W(v : view::View) -> Unit {\n  let delay = if many { mobile_tokens::tray_out_ms } else { 0.0 }\n  w.go(v, 1.0, motion::tween(mobile_tokens::tray_in_ms, delay~))\n}\n",
    ):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files["packages/mobile_ui/src/widget.pion"] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and "STEP_FADE_GAP" in out and "widget.pion" in out, f"expected a tray_out_ms delay RED:\n{out}"
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/mobile_ui/src/widget.pion"] = (
            "// a delay=mobile_tokens::tray_out_ms in a comment\n"
            "pub fn W(v : view::View) -> Unit { w.go(v, 0.0, motion::tween(mobile_tokens::tray_out_ms, ease=.Out))\n"
            "  let s = \"delay=tray_out_ms\" }\n"
        )
        files["packages/mobile_ui/src/widget_test.pion"] = (
            "test \"w\" { let _ = motion::tween(1.0, delay=mobile_tokens::tray_out_ms) }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected a tray_out_ms way out, a comment, a string and a test GREEN:\n{out}"


def test_showcase_gate():
    ui = "packages/mobile_ui/src/"
    pages = "packages/mobile_pages/src/"

    def reached(files):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            write_tree(root, files)
            names, seen = check_showcase.reach(str(root))
            return [n for n in names if n not in seen]

    base = {
        ui + "card.pion": "pub fn Card(parent : Int) -> Int { Title(parent) }\n",
        ui + "title.pion": "pub fn Title(parent : Int) -> Int { parent }\n",
        ui + "card_test.pion": "fn card_test_all() -> Int { Badge(0) }\n",
        ui + "badge.pion": "pub fn Badge(parent : Int) -> Int {\n  Badge(parent)\n}\n",
        pages + "showcase.pion": "fn showcase_tab(p : Int) -> Int { mobile_ui::Card(p) }\n",
        pages + "showcase_test.pion": "fn showcase_test_all() -> Int { mobile_ui::Badge(0) }\n",
    }
    # Called by the showcase (Card) and by what it calls (Title) is reached; Badge, called only by itself, its test and
    # the showcase's test, is not.
    assert reached(base) == ["Badge"], reached(base)
    # A showcase call reaches it.
    files = dict(base)
    files[pages + "showcase.pion"] += "fn showcase_more(p : Int) -> Int { mobile_ui::Badge(p) }\n"
    assert reached(files) == [], reached(files)
    # A call behind a line comment is no call.
    files = dict(base)
    files[pages + "showcase.pion"] += "// mobile_ui::Badge(p)\n"
    files[ui + "card.pion"] += "// Badge(parent)\n"
    assert reached(files) == ["Badge"], reached(files)
    # Through another component's file it is reached, inside a line or at a line's start.
    files = dict(base)
    files[ui + "title.pion"] = "pub fn Title(parent : Int) -> Int { Badge(parent) }\n"
    assert reached(files) == [], reached(files)
    files[ui + "title.pion"] = "pub fn Title(parent : Int) -> Int {\nBadge(parent) }\n"
    assert reached(files) == [], reached(files)
    # The single pass says what the rule says name by name, in every corner of it.
    names = {"Foo", "Bar", "FooBar", "Ba"}
    for text in [
        "Foo(", "a.Foo(", "\nFoo(", "xFoo(", "\n.Foo(", "pub fn Foo(", "pub fn Foo(Foo(", "pub fn Foo( x Foo(",
        "\npub fn Bar(\nBar(", " pub fn FooBar(", "pub fn Ba(r(", "FooBar(", "é.Bar(", "Bar_(", "",
    ]:
        slow = {n for n in names if check_showcase.calls_slow(n, text)}
        fast = check_showcase.file_calls(text, names)
        assert slow == fast, f"{text!r}: rule {sorted(slow)}, single pass {sorted(fast)}"


def test_gates_arguments():
    with tempfile.TemporaryDirectory() as td:
        log = Path(td, "calls")
        fake = Path(td, "fake_pionc.sh")
        fake.write_text(
            "#!/usr/bin/env bash\n"
            f'echo "$*" >> "{log}"\n'
            "echo '{\"ok\": true, \"total\": 0, \"passed\": 0, \"failed\": 0, \"deps_skipped\": 0}'\n",
            encoding="utf-8",
        )
        fake.chmod(0o755)
        gates = os.path.join(check_layers.ROOT, "scripts", "gates.sh")
        env = dict(os.environ, PIONC=str(fake))

        def run(*args):
            if log.exists():
                log.unlink()
            r = subprocess.run(["bash", gates, *args], capture_output=True, text=True, env=env)
            return r, (log.read_text(encoding="utf-8").splitlines() if log.exists() else [])

        r, calls = run("--native-only")
        assert r.returncode == 0, f"--native-only: rc={r.returncode} {r.stdout}{r.stderr}"
        native = ["check --json", "check --json packages/mobile_shots", "check --json packages/mobile_bench",
                  "check --json packages/mobile_films", "test --json"]
        if os.path.isdir(os.path.join(check_layers.ROOT, "packages", "mobile_playground")):
            native += ["check --json packages/mobile_playground", "test --deps --json packages/mobile_playground"]
        assert calls == native, f"--native-only ran {calls}"
        for args in (["--bogus"], ["--native-only", "--list"], ["--commits"], ["--native-only", "--commits", "HEAD"]):
            r, calls = run(*args)
            assert r.returncode == 2 and not calls, f"{args}: rc={r.returncode} compiler ran {calls}"


def main():
    tests = [
        ("clean baseline (layers + arch)", test_clean_baseline),
        (".shapes( and .lines( in molecule/page RED, atom/comment/string GREEN", test_shapes_and_lines_layer_gate),
        ("multiline binding RED, multiline/nested block comment GREEN", test_multiline_binding_and_comments),
        ("global mutable counter & test hook RED", test_global_counter_and_hook),
        ("generic ctor, multiline call, and per-fn sibling param scoping RED", test_generic_constructor_and_per_fn_scoping),
        ("foundation text.pion/base.pion reading business token RED", test_foundation_reads_business_token),
        ("package reverse import/manifest (prod vs test) & pure logic RED", test_package_reverse_imports_and_pure_logic),
        ("playground strict registry.py (generic ctor, stale, no --partial, skip)", test_playground_strict_gate),
        ("gates.sh compiler non-zero exit with ok=true JSON RED, exit 0 GREEN", test_compiler_nonzero_exit_fails_gate),
        ("window_w()/window_h() overlay whitelist gate RED/GREEN", test_window_size_whitelist_gate),
        ("design ladders: spacing/glyph/radius literal, ui local measure, round tier, weight literal RED/GREEN", test_design_ladder_gates),
        ("step fade gap: a tray_out_ms delay in mobile_ui RED, way out/comment/string/test GREEN", test_step_fade_gap_gate),
        ("showcase: unreached/self-call/test/comment RED, showcase or component call GREEN, rule = one pass", test_showcase_gate),
        ("gates.sh --native-only runs the native checks and tests alone; unknown or misplaced arguments exit 2", test_gates_arguments),
    ]
    print("selftest_gates: running counterexample suite")
    for name, fn in tests:
        case(name, fn)
    print(f"selftest_gates: {len(tests)}/{len(tests)} passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
