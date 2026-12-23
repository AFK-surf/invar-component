#!/usr/bin/env python3
"""Red/green counterexample selftest for `check_layers.py`, `check_arch.py`, `check_invar_rev.py`,
`check_hygiene.py`, and the CLI arguments of `gates.sh`.

Runs exclusively in isolated temporary directories so the repository working tree is never modified.
usage: python3 scripts/selftest_gates.py
"""
import contextlib
import io
import os
import subprocess
import sys
import tempfile
from pathlib import Path

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_desktop_arch as check_arch
import check_hygiene
import check_invar_rev
import check_desktop_layers as check_layers


REV_A = "8272ea62679f79f8d4eb15ef641dc0a69e7a3cc9"
REV_B = "1111111111111111111111111111111111111111"


def write_tree(root: Path, files: dict):
    for rel, content in files.items():
        p = root / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content, encoding="utf-8")


def base_fixture():
    return {
        "packages/desktop_tokens/pion.toml": '[package]\nname = "desktop_tokens"\n[dependencies]\n',
        "packages/desktop_tokens/src/metrics.pion": (
            "pub let rule_w : Double = 1.0\n"
            "pub let sp_4 : Double = 4.0\n"
            "pub let sp_8 : Double = 8.0\n"
            "pub let r_m : Double = 8.0\n"
            "pub let g_16 : Double = 16.0\n"
        ),
        "packages/desktop_tokens/src/material.pion": (
            'import "view"\n'
            "pub fn glass_ready(v : view::View) -> Bool { !v.glass_solid() }\n"
        ),
        "packages/desktop_tokens/src/a_badge.pion": (
            "pub let badge_corner_pad : Double = 5.0\n"
            "pub let badge_pad : Double = sp_8\n"
        ),
        "packages/desktop_tokens/src/m_row.pion": "pub let row_gap : Double = sp_8\n",
        # (its words followed, what nobody reads plain: green under `WORDS_FOLLOW`)
        "packages/desktop_ui/src/worded.pion": (
            "pub fn Worded(\n  parent : view::View,\n  label~ : () -> String = fn() { words_here(parent).common.close },\n  id~ : String,\n"
            "  icon? : String,\n  chosen~ : () -> Array[String],\n  picked~ : signals::Signal[Array[Int]],\n  tones~ : Array[ChartTone],\n  on_pick~ : (String) -> Unit,\n) -> view::View { parent }\n"
            "pub fn worded_key(label : String) -> String { \"\\{label} last\" }\n"
            "fn worded_seen(v : view::View) -> Unit { let _ = v.memo(fn() { 1 }, loc=\"worded made here\") }\n"
        ),
        "packages/desktop_ui/src/words.pion": (
            "pub fn WordedWords::en() -> WordedWords {\n  WordedWords::{ close: \"Close\" }\n}\n"
            "pub fn WordedWords::zh() -> WordedWords {\n  WordedWords::{ close: \"关闭\" }\n}\n"
        ),
        "packages/desktop_ui/pion.toml": (
            '[package]\nname = "desktop_ui"\n[dependencies]\ndesktop_tokens = { workspace = true }\n'
            '[dev-dependencies]\ndesktop_audit = { workspace = true }\n'
        ),
        "packages/desktop_ui/src/base.pion": (
            'import "desktop_tokens"\n'
            "pub fn base_rule() -> Double { desktop_tokens::rule_w }\n"
        ),
        "packages/desktop_ui/src/text.pion": (
            'import "desktop_tokens"\n'
            "pub fn Label(parent : Int) -> Int { let _ = desktop_tokens::rule_w\n parent }\n"
            "pub fn Glyph(parent : Int, name : String, optical~ : desktop_tokens::Optical = desktop_tokens::Optical::Off) -> Int { let _ = (name, optical)\n parent }\n"
        ),
        "packages/desktop_ui/src/a_liquid_glass.pion": (
            'import "view"\n'
            "pub fn liquid_glass(v : view::View) -> view::View { v.glass(view::Live::Is(None)) }\n"
        ),
        "packages/desktop_ui/src/a_ok.pion": (
            'import "view"\n'
            "pub fn OkAtom(v : view::View, share : () -> Double) -> view::View {\n"
            "  let _ = view::Role::Button\n"
            "  let _ = share()\n"
            "  let _ = v.lines(view::Live::Is([]))\n"
            "  let _ = 0x000000FFL\n"
            "  v.shapes(view::Live::Is([]))\n"
            "}\n"
        ),
        "packages/desktop_ui/src/gap.pion": "pub fn Gap(parent : Int) -> Int { parent }\n",
        "packages/desktop_ui/src/m_row.pion": (
            "pub fn Row(parent : Int) -> Int { let _ = Gap(parent)\n Label(parent) }\n"
        ),
        "packages/desktop_ui/src/button.pion": (
            "pub fn Button(parent : Int) -> Int { Row(parent) }\n"
        ),
        "packages/desktop_ui/src/amount_edit.pion": 'import "text"\npub fn amount_raw(s : String) -> String { s }\n',
        "packages/desktop_ui/src/ok_test.pion": (
            'import "desktop_audit"\n'
            'import "signals"\n'
            "let test_counter : signals::Ref[Int] = signals::ref_new(0)\n"
        ),
        "packages/desktop_audit/pion.toml": (
            '[package]\nname = "desktop_audit"\n[dependencies]\ndesktop_tokens = { workspace = true }\n'
        ),
        "packages/desktop_audit/src/audit.pion": 'import "desktop_tokens"\npub fn ok() -> Int { 0 }\n',
        "packages/desktop_pages/pion.toml": (
            '[package]\nname = "desktop_pages"\n[dependencies]\n'
            'desktop_tokens = { workspace = true }\ndesktop_ui = { workspace = true }\n'
            '[dev-dependencies]\ndesktop_audit = { workspace = true }\n'
        ),
        "packages/desktop_pages/src/home.pion": (
            'import "desktop_ui"\n'
            "pub fn HomePage(p : Int) -> Int { desktop_ui::Label(p) }\n"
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


def run_invar_rev(root: Path):
    buf_out = io.StringIO()
    buf_err = io.StringIO()
    with contextlib.redirect_stdout(buf_out), contextlib.redirect_stderr(buf_err):
        rc = check_invar_rev.check_invar_rev(root=str(root))
    return rc, buf_out.getvalue() + buf_err.getvalue()


def case(name, fn):
    try:
        fn()
        print(f"  ok   {name}")
    except AssertionError as e:
        print(f"  FAIL {name}: {e}")
        raise


# --- check_layers ----------------------------------------------------------------------------------------------------

def test_clean_baseline():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, base_fixture())
        rc_l, out_l = run_layers(root)
        assert rc_l == 0, f"expected layers pass, got {rc_l}:\n{out_l}"
        rc_a, out_a = run_arch(root)
        assert rc_a == 0, f"expected arch pass, got {rc_a}:\n{out_a}"


def test_layer_painting_and_comments():
    for fname, body in [
        ("packages/desktop_ui/src/m_bad.pion", "pub fn BadMol(v : Int) -> Int { v.shapes(0) }\n"),
        ("packages/desktop_ui/src/m_bad_lines.pion", "pub fn BadMol(v : Int) -> Int { v.lines(0) }\n"),
        ("packages/desktop_ui/src/m_bad_jsx.pion", "pub fn BadMol(p : Int, c : Int) -> Int { <ui::Box in={p} bg={c} /> }\n"),
        ("packages/desktop_ui/src/bad_org.pion", "pub fn BadOrg(v : Int) -> Int { v.ground(0) }\n"),
        ("packages/desktop_ui/src/bad_org_shadows.pion", "pub fn BadOrg(v : Int) -> Int { v.shadows(0) }\n"),
        ("packages/desktop_ui/src/bad_org_insets.pion", "pub fn BadOrg(v : Int) -> Int { v.inset_shadows(0) }\n"),
        ("packages/desktop_ui/src/bad_org_gradient.pion", "pub fn BadOrg(v : Int) -> Int { v.gradient(0) }\n"),
        ("packages/desktop_ui/src/m_bad_drop.pion", "pub fn BadMol(v : Int) -> Int { paint::drop_shadow(color=v) }\n"),
        ("packages/desktop_pages/src/bad_page.pion", "pub fn BadPage(v : Int) -> Int { v.gap(0) }\n"),
        ("packages/desktop_pages/src/bad_page_jsx.pion", "pub fn BadPage(p : Int) -> Int { <ui::Box in={p} pad={desktop_tokens::sp_8} /> }\n"),
    ]:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_layers(root)
            assert rc == 1 and os.path.basename(fname) in out, f"expected layer fail for {fname}:\n{out}"

    # A type of an upper file, and what is said of it, are of that file's layer, as its functions are.
    upper = "pub struct CardWords {\n  pub close : String\n}\n\npub fn CardWords::en() -> CardWords {\n  CardWords::{ close: \"Close\" }\n}\n"
    for fname, body, code in [
        ("packages/desktop_ui/src/a_bad.pion", "pub struct Table {\n  pub card : CardWords\n}\n", "LAYER_ATOM_UP"),
        ("packages/desktop_ui/src/a_bad_method.pion", "pub fn bad() -> Int { let _ = CardWords::en()\n 0 }\n", "LAYER_ATOM_UP"),
        ("packages/desktop_ui/src/m_bad.pion", "pub fn bad(w : CardWords) -> Int { 0 }\n", "LAYER_MOLECULE_UP"),
        ("packages/desktop_ui/src/tray.pion", "pub fn Tray(w : CardWords) -> Int { 0 }\n", None),
    ]:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files["packages/desktop_ui/src/card_words.pion"] = upper
            files[fname] = body
            write_tree(root, files)
            rc, out = run_layers(root)
            if code is None:
                assert rc == 0, f"expected an organism on an organism's type to pass:\n{out}"
            else:
                assert rc == 1 and f"[{code}]" in out and "CardWords" in out, f"expected {code} for {fname}:\n{out}"

    # Painting in desktop_tokens (method or JSX) must fail zero-tolerance.
    for fname, body in [
        ("packages/desktop_tokens/src/bad_paint.pion", "pub fn P(v : Int) -> Int { v.ground(0) }\n"),
        ("packages/desktop_tokens/src/bad_shadow.pion", "pub fn P(v : Int) -> Int { v.shadow(view::Live::Is(1)) }\n"),
        ("packages/desktop_tokens/src/bad_shadow_fn.pion", "pub fn P(v : Int) -> Int { view::View::shadow(v, view::Live::Is(1)) }\n"),
        ("packages/desktop_tokens/src/bad_jsx.pion", "pub fn P(p : Int, c : Int) -> Int { <ui::Box in={p} bg={c} /> }\n"),
    ]:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_layers(root)
            assert rc == 1 and "[LAYER_TOKENS_PAINT]" in out, f"expected LAYER_TOKENS_PAINT for {fname}:\n{out}"

    # A step of the shadow ladder read off the theme paints nothing.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_tokens/src/shadow.pion"] = (
            "pub fn Theme::shadow(self : Theme, step : ShadowStep) -> Shadow { self.shadows[step.index()] }\n"
            "pub fn low(th : Theme) -> Shadow { th.shadow(ShadowStep::Xs) }\n"
            "pub fn dot(th : Theme, s : ShadowStep) -> Shadow { th.shadow(.Xs).or(th.shadow(s)) }\n"
        )
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 0, f"expected a step read off the theme to pass:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_comment_string.pion"] = (
            "// v.ground(0) v.glass(None) <ui::Box bg={0xFF0000FFL} pad={11.0} radius={7.0} />\n"
            "/* multiline comment with .shapes(0) and .lines(0)\n"
            "   /* nested .ground(0) and import \"lg\" */\n"
            "   still commented .shapes(1) */\n"
            'pub fn SafeMol() -> String { "literal .shapes(0) and .ground(0)" }\n'
        )
        files["packages/desktop_tokens/src/comment_only.pion"] = (
            "// v.ground(0) and <ui::Box bg={0xFF0000FFL} />\n"
            "pub let safe_tok : Double = sp_8\n"
        )
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 0, f"expected comment/string ignored by check_layers:\n{out}"
        rc_a, out_a = run_arch(root)
        assert rc_a == 0, f"expected comment/string ignored by check_arch:\n{out_a}"


def test_layer_direction():
    for fname, body, code in [
        ("packages/desktop_ui/src/a_up.pion", "pub fn UpAtom(p : Int) -> Int { Row(p) }\n", "[LAYER_ATOM_UP]"),
        ("packages/desktop_ui/src/a_up_jsx.pion", "pub fn UpAtom(parent : Int) -> Int { <Button in={parent} /> }\n", "[LAYER_ATOM_UP]"),
        ("packages/desktop_ui/src/m_up.pion", "pub fn UpMol(p : Int) -> Int { Button(p) }\n", "[LAYER_MOLECULE_UP]"),
        ("packages/desktop_ui/src/m_up_jsx.pion", "pub fn UpMol(parent : Int) -> Int { <Button in={parent} /> }\n", "[LAYER_MOLECULE_UP]"),
        ("packages/desktop_ui/src/m_up_jsx_q.pion", "pub fn UpMol(parent : Int) -> Int { <desktop_ui::Button in={parent} /> }\n", "[LAYER_MOLECULE_UP]"),
        ("packages/desktop_tokens/src/bad_imp.pion", 'import "desktop_ui"\npub let x : Int = 1\n', "[LAYER_TOKENS_UP]"),
        ("packages/desktop_icon_pack/src/bad_imp.pion", 'import "desktop_ui"\npub let x : Int = 1\n', "[LAYER_TOKENS_UP]"),
    ]:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_layers(root)
            assert rc == 1 and code in out, f"expected {code} for {fname}:\n{out}"

    # Valid JSX downward calls (molecule -> atom, molecule -> molecule) and shadowed params must pass.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_row.pion"] += "pub fn row_helper(p : Int) -> Int { p }\n"
        files["packages/desktop_ui/src/m_down_jsx.pion"] = (
            "pub fn DownMol(parent : Int) -> Int { <Row in={parent}><Label in={parent} /></Row> }\n"
        )
        files["packages/desktop_ui/src/a_shadow.pion"] = (
            "pub fn ShadowAtom(row_helper : (Int) -> Int, p : Int) -> Int { row_helper(p) }\n"
        )
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 0, f"expected downward JSX & shadowed param allowed:\n{out}"


def test_layer_ratchet():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_paint.pion"] = "pub fn P(v : Int) -> Int { v.ground(0) }\n"
        files["scripts/desktop_layers_known.txt"] = "packages/desktop_ui/src/m_paint.pion 2\n"
        write_tree(root, files)
        rc, out = run_layers(root)
        assert rc == 1 and "better than known, lower its line" in out, f"expected ratchet lower:\n{out}"
        check_layers.check_layers(root=str(root), update=True)
        rc2, out2 = run_layers(root)
        assert rc2 == 0, f"expected pass after --update:\n{out2}"


# --- check_arch: deps, foundation, test isolation --------------------------------------------------------------------

def test_deps_and_pure_logic():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_audit/pion.toml"] = (
            '[package]\nname = "desktop_audit"\n[dependencies]\ndesktop_ui = { workspace = true }\n'
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_MANIFEST]" in out, f"expected audit->ui manifest fail:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/price_math.pion"] = 'import "view"\npub fn add(a : Int) -> Int { a }\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_PURE_LOGIC]" in out, f"expected pure logic fail:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/base.pion"] = (
            'import "desktop_tokens"\n'
            "pub fn bad_base() -> Double { desktop_tokens::row_gap }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[DEP_FOUNDATION_TOKEN]" in out, f"expected foundation token fail:\n{out}"


def test_isolation():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/bad_ref.pion"] = (
            'import "signals"\n'
            "let\n"
            "  hidden_counter\n"
            "  : signals::Ref[Int]\n"
            "  = signals::ref_new(0)\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[TEST_ISO_GLOBAL_REF]" in out, f"expected multiline global Ref fail:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/bad_hook.pion"] = "fn foo_probe() -> Int { 1 }\n"
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[TEST_ISO_HOOK]" in out, f"expected undocumented test hook fail:\n{out}"


# --- check_arch: ladders & raw values --------------------------------------------------------------------------------

def test_raw_measures_and_ladders():
    cases_fail = [
        ("RAW_COLOR", "packages/desktop_ui/src/m_col.pion", "pub fn C() -> Int64 { 0xFF0000FFL }\n"),
        ("RAW_COLOR", "packages/desktop_ui/src/m_mask.pion", "pub fn C() -> Int64 { 0x000000FFL }\n"),
        ("RAW_RADIUS", "packages/desktop_ui/src/a_rad.pion", "pub fn R(v : Int) -> Int { v.radius(view::Live::Is(8.0)) }\n"),
        ("RAW_RADIUS", "packages/desktop_ui/src/m_rad_kw.pion", "pub fn R(v : Int) -> Int { surface(v, radius=12.0) }\n"),
        ("RAW_RADIUS", "packages/desktop_ui/src/a_rad_jsx.pion", "pub fn R(p : Int) -> Int { <ui::Box in={p} radius={7.0} /> }\n"),
        ("RAW_SPACING", "packages/desktop_ui/src/m_sp.pion", "pub fn S(v : Int) -> Int { v.gap(view::Live::Is(12.0)) }\n"),
        ("RAW_SPACING", "packages/desktop_ui/src/m_pad.pion", "pub fn S(v : Int) -> Int { v.pad(8.0, 12.0) }\n"),
        ("RAW_SPACING", "packages/desktop_ui/src/a_pad_jsx.pion", "pub fn S(p : Int) -> Int { <ui::Box in={p} pad={11.0} gap={9.0} /> }\n"),
        ("RAW_RADIUS", "packages/desktop_ui/src/a_combo_jsx.pion", "pub fn C(p : Int) -> Int { <ui::Box in={p} pad={11.0} gap={9.0} radius={7.0} bg={0xFF0000FFL} /> }\n"),
        ("RAW_SPACING", "packages/desktop_ui/src/a_combo_jsx.pion", "pub fn C(p : Int) -> Int { <ui::Box in={p} pad={11.0} gap={9.0} radius={7.0} bg={0xFF0000FFL} /> }\n"),
        ("RAW_COLOR", "packages/desktop_ui/src/a_combo_jsx.pion", "pub fn C(p : Int) -> Int { <ui::Box in={p} pad={11.0} gap={9.0} radius={7.0} bg={0xFF0000FFL} /> }\n"),
        ("UI_LOCAL_VALUE", "packages/desktop_ui/src/m_val.pion", "let local_pad : Double = 12.0\n"),
        ("WEIGHT_LITERAL", "packages/desktop_ui/src/m_wt.pion", "pub fn W(p : Int) -> Int { Label(p, weight=600) }\n"),
        ("TOKEN_LITERAL_SPACING", "packages/desktop_tokens/src/m_card.pion", "pub let card_pad : Double = 12.0\n"),
        ("GLYPH_LADDER", "packages/desktop_tokens/src/m_card.pion", "pub let card_icon : Double = 16.0\n"),
        ("RADIUS_LADDER", "packages/desktop_tokens/src/m_card.pion", "pub let card_r : Double = 8.0\n"),
        ("CONTROL_LADDER", "packages/desktop_ui/src/m_ctl.pion", "pub fn H() -> Double { desktop_tokens::ctl_m }\n"),
        ("CONTROL_LADDER", "packages/desktop_tokens/src/m_card.pion", "pub let card_btn_h : Double = ctl_s\n"),
        ("ROW_FIXED", "packages/desktop_ui/src/m_line.pion", "pub fn L(v : Int) -> Int { v.height(view::Live::Is(Some(desktop_tokens::row_m))) }\n"),
        ("ROW_FIXED", "packages/desktop_ui/src/m_line.pion", "pub fn L(v : Int) -> Int { v.height(view::Live::Is(Some(row_now(v, h)))) }\n"),
        ("CONTROL_LADDER", "packages/desktop_tokens/src/m_search.pion", "let search_large : ControlMetrics = ControlMetrics::{ h: mark_48, pad: sp_16 }\n"),
        ("CONTROL_LADDER", "packages/desktop_ui/src/m_ctl.pion", "fn m() -> Int { desktop_tokens::ControlMetrics::{ h: 1, pad: 2 } }\n"),
        ("CONTROL_LADDER", "packages/playground/src/desktop_page.pion", "fn head(v : Int) -> Int { v.height(view::Live::Is(Some(desktop_tokens::mark_36))) }\n"),
        ("CONTROL_LADDER", "packages/playground/src/desktop_page.pion", "fn menu_face(t : Int) -> Int { t.fixed(desktop_tokens::mark_32, desktop_tokens::mark_32) }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a() -> Int { desktop_tokens::Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a() -> Int {\n  let s : desktop_tokens::Shadow = { blur: 1, dy: 1, ink: 0 }\n  s\n}\n"),
        ("SHADOW_LADDER", "packages/desktop_tokens/src/m_card.pion", "pub let card_lift : Shadow = Shadow::{ blur: 1, dy: 1, ink: 0 }\n"),
        ("SHADOW_LADDER", "packages/desktop_tokens/src/kbd.pion", "pub let kbd_other : Shadow = Shadow::{ blur: 1, dy: 1, ink: 0 }\n"),
        ("SHADOW_LADDER", "packages/playground/src/desktop_page.pion", "fn a() -> Int { desktop_tokens::Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a(v : Int) -> Int { cast(v, { blur: 8.0, dy: 4.0, ink: if v { 1 } else { 2 } }) }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a(x : Int) -> Int { desktop_tokens::Shadow::{ ..x, blur: 12.0, dy: 6.0 } }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a(x : Int) -> Int { cast({ ..x, dy: 6.0 }) }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/a_lift.pion", "fn a(v : Int) -> Int { v.shadow(view::Live::Is((8.0, 4.0, 0))) }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/base.pion", "fn other(v : Int) -> Int { v.shadow(view::Live::By(fn() { s })) }\n"),
        ("SHADOW_LADDER", "packages/playground/src/desktop_page.pion", "fn a(v : Int) -> Int { v.shadow(view::Live::By(fn() { (24.0, 8.0, ink()) })) }\n"),
        ("SHADOW_LADDER", "packages/playground/src/desktop_page.pion", "fn a(v : Int) -> Int { v.shadow(view::Live::Is((s.blur, 8.0, s.ink))) }\n"),
        ("SHADOW_LADDER", "packages/playground/src/desktop_page.pion", "fn a(v : Int) -> Int { v.shadow(view::Live::Is((s.blur, -4.0, s.ink))) }\n"),
        ("SHADOW_LADDER", "packages/playground/src/desktop_page.pion", "fn a(v : Int) -> Int { v.shadow(view::Live::Is((blur_of(th), 4.0, s.ink))) }\n"),
        ("SHADOW_LADDER", "packages/desktop_ui/src/slider.pion", "fn slider_knob_shadow() -> Int { desktop_tokens::Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"),
        ("WORDS_SCALE", "packages/desktop_ui/src/m_words.pion", "pub fn W(v : Int) -> Double { desktop_tokens::word_w * desktop_tokens::type_scale() }\n"),
    ]
    for code, fname, body in cases_fail:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and f"[{code}]" in out, f"expected [{code}] for {fname}:\n{out}"

    # A component's own row token is a row too; read through the density, or by its control step, it passes.
    for body, held in [
        ("pub fn L(v : Int) -> Int { v.height(view::Live::Is(Some(desktop_tokens::list_line_h))) }\n", True),
        ("pub fn L(v : Int) -> Int { v.height(view::Live::By(fn() { Some(row_now(v, desktop_tokens::list_line_h)) })) }\n", False),
        ("pub fn L(v : Int) -> Int { v.height(view::Live::Is(Some(th.row_h(desktop_tokens::list_line_h)))) }\n", True),
        ("pub fn L(v : Int) -> Int { v.height(view::Live::Is(Some(density.row_h()))) }\n", True),
        ("pub fn L(v : Int) -> Int { v.height(row_h(v, density.row_h())) }\n", False),
    ]:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files["packages/desktop_tokens/src/controls.pion"] = "let ctl_m : Double = 32.0\npub let row_m : Double = ctl_m\n"
            files["packages/desktop_tokens/src/m_list.pion"] = "pub let list_line_h : Double = row_m\n"
            files["packages/desktop_ui/src/m_line.pion"] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert ("[ROW_FIXED]" in out) == held and rc == (1 if held else 0), f"ROW_FIXED {held}:\n{body}{out}"

    # A step's measures with a pad of their own, a mark on a surface of its own and both sizes of words read pass.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_ok.pion"] = (
            "fn m(at : Int) -> Int { desktop_tokens::ControlMetrics::{ ..at, pad: 2 } }\n"
            "fn s(v : Int) -> Int { look(desktop_tokens::type_scale_here(v), desktop_tokens::type_scale()) }\n"
        )
        files["packages/playground/src/desktop_page.pion"] = (
            "fn well(p : Int) -> Int { desktop_ui::Surface(p, children=fn(b) { b.fixed(desktop_tokens::mark_36, desktop_tokens::mark_36) }) }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected a step's own pad, a mark's well and both scales to pass:\n{out}"

    # The table itself, a named state's own shadow, one with its ink faded and the other library's pass.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_tokens/src/shadow.pion"] = "fn step() -> Shadow { Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"
        files["packages/desktop_tokens/src/kbd.pion"] = "pub fn kbd_lip() -> Shadow { Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"
        files["packages/desktop_ui/src/a_ok.pion"] = (
            "fn a(s : Int) -> Int {\n  let f : desktop_tokens::Shadow = { ..s, ink: 0 }\n  let _ = desktop_tokens::Shadow::none()\n"
            "  paint::DropShadow::{ blur: 1 }\n  let _ = desktop_tokens::Shadow::{ ..s, ink: fade(0, 1) }\n"
            "  pose({ dx: 1, dy: 2 })\n}\n"
        )
        files["packages/desktop_ui/src/base.pion"] = "pub fn lift(v : Int) -> Int { v.shadow(view::Live::By(fn() { (s.blur, s.dy, s.ink) })) }\n"
        files["packages/playground/src/mobile_page.pion"] = (
            "fn a() -> Int { mobile_tokens::Shadow::{ blur: 1, dy: 1, ink: 0 } }\n"
            "fn b(v : Int) -> Int { v.shadow(view::Live::Is((sh.blur, sh.dy, sh.ink))) }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected the shadow table, a named state and a faded shadow to pass:\n{out}"

    # Zero spacing/radius and symbolic token steps must pass.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/a_good.pion"] = (
            'import "desktop_tokens"\n'
            "let half_pi : Double = 1.570796\n"
            "pub fn Good(v : Int) -> Int {\n"
            "  let _ = v.radius(view::Live::Is(0.0))\n"
            "  let _ = v.radius(view::Live::Is(desktop_tokens::r_m))\n"
            "  let _ = v.gap(view::Live::Is(desktop_tokens::sp_8))\n"
            "  let _ = <ui::Box in={v} pad={desktop_tokens::sp_8} gap={0.0} radius={desktop_tokens::r_m} />\n"
            "  v.pad(0.0, 0.0)\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected valid ladder/zero calls to pass:\n{out}"


# --- check_arch: glass, motion, curves, presses, hover, optical ------------------------------------------------------

def test_glass_gate():
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_glass.pion"] = 'import "lg"\npub fn G() -> Int { 0 }\n'
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[GLASS_PACKAGE]" in out, f"expected GLASS_PACKAGE:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/a_bad_glass.pion"] = (
            'import "view"\n'
            "pub fn G(v : view::View) -> view::View { v.glass(view::Live::Is(None)) }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[GLASS_OUTSIDE_ATOM]" in out, f"expected GLASS_OUTSIDE_ATOM:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/a_bad_glass_jsx.pion"] = (
            "pub fn G(p : Int, g : Int) -> Int { <ui::Box in={p} glass={g} /> }\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 1 and "[GLASS_OUTSIDE_ATOM]" in out, f"expected JSX GLASS_OUTSIDE_ATOM:\n{out}"


def test_motion_and_curves():
    cases_fail = [
        ("STEP_FADE_GAP", "packages/desktop_ui/src/m_tray.pion", "pub fn T() -> Int { tween(delay=tray_out_ms) }\n"),
        ("POLYLINE_ARC", "packages/desktop_ui/src/a_arc.pion", "pub fn A() -> Int { paint::line(paint::arc(0.0, 1.0, tol=paint::curve_tol(2.0))) }\n"),
        ("COARSE_CURVE_TOL", "packages/desktop_ui/src/a_arc.pion", "pub fn A() -> Int { paint::arc(0.0, 1.0) }\n"),
        ("COARSE_CURVE_TOL", "packages/desktop_ui/src/a_arc.pion", "pub fn A() -> Int { paint::arc(0.0, 1.0, tol=0.25) }\n"),
        ("PEN_FIXED_TOL", "packages/desktop_ui/src/a_pen.pion", "pub fn P() -> Int { Pen::new() }\n"),
        ("FIXED_STEP_CURVE", "packages/desktop_ui/src/a_loop.pion", "pub fn L() -> Double { let mut x = 0.0\n for i = 0; i < 16; i = i + 1 { x = x + dmath::cos(i.to_double()) }\n x }\n"),
        ("NO_OPTICAL_INK", "packages/desktop_ui/src/a_trim.pion", "pub fn W(v : Int) -> Int { v.words_optical_ink(true) }\n"),
        ("WAY_BYPASS", "packages/desktop_ui/src/a_way.pion", "pub fn W(w : Int, n : Int) -> Unit { w.go(n, 1.0, m_choose, velocity=2.0) }\n"),
        ("WAY_BYPASS", "packages/desktop_ui/src/a_way.pion", "pub fn W(w : Int, n : Int) -> Unit { w.put_at(n, 0.0, 1.0, m_choose, 3.0) }\n"),
        ("WAY_BYPASS", "packages/desktop_ui/src/a_way.pion", "pub fn W(w : Int, n : Int) -> Unit { w.go_from(n, 0.0, 1.0, m_choose) }\n"),
        ("WAY_BYPASS", "packages/desktop_ui/src/a_way.pion", "pub fn W(v : Int, on : () -> Bool) -> Unit { let _ = motion::moves_for(v, on, spec=m_choose) }\n"),
        ("OVERLAY_FOCUS", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int) -> Unit { headless::overlay(v)\n v.ask_focus(visible=true) }\n"),
        ("OVERLAY_FOCUS", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int) -> Bool { overlay_layer(v)\n v.tree.focused_now().1 }\n"),
        ("OVERLAY_FOCUS", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, f : Int) -> Unit { base_overlay_modal(v)\n f.focus() }\n"),
        ("WINDOW_KEYMAP", "packages/desktop_ui/src/tip.pion", "pub fn T(v : Int, m : Int) -> Int { v.keymap(m) }\n"),
        ("WINDOW_KEYMAP", "packages/desktop_ui/src/tip.pion", "pub fn T(v : Int, m : Int) -> Int {\n  v\n  .keymap (m)\n}\n"),
        ("POINTER_STILL", "packages/desktop_ui/src/rows.pion", "pub fn R(r : Int, s : Int) -> Unit { r.reacts(fn() { r.pointed() }, at_start=false, fn(now : Bool) { if now { s.set(1) } }) }\n"),
        ("POINTER_STILL", "packages/desktop_ui/src/rows.pion", "pub fn R(r : Int, s : Int) -> Unit {\n  r\n  .reacts (fn() { pressable_hovered(r) }, fn(over) { if over && s.on() { show(s) } })\n}\n"),
        ("ONE_DIRECTION", "packages/desktop_ui/src/text.pion", "pub fn C(v : Int, x : Double) -> Double { if v.dir_is_rtl() { -x } else { x } }\n"),
        ("ONE_DIRECTION", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, x : Double) -> Double { if runs_rtl(v) { -x } else { x } }\n"),
        ("ONE_DIRECTION", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, x : Double) -> Double { if direction_of(v) == TextDirection::Rtl { -x } else { x } }\n"),
        ("ONE_DIRECTION", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, x : Double) -> Double { match v.dir_said() { Some(_) => -x; None => x } }\n"),
        ("LOGICAL_SIDES", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, x : Double) -> Int { v.padding(view::Live::Is((x, 0.0, 0.0, 0.0))) }\n"),
        ("LOGICAL_SIDES", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int, x : Double) -> Int {\n  v\n  .margin (view::Live::By(fn() { let y = f(x)\n (0.0, y, g(x, y), y) }))\n}\n"),
        ("LOGICAL_SIDES", "packages/desktop_ui/src/card.pion", "pub fn C(v : Int) -> Int { v.over(view::Live::Is(true), edges=(Some(0.0), Some(0.0), None, None)) }\n"),
        ("FIELD_TYPE_SCALED", "packages/desktop_ui/src/entry.pion", "pub fn E(v : Int, s : Int) -> Int { ui::field(v, size_by=fn() { desktop_tokens::style_size_of(v, s) }, line_by=fn() { desktop_tokens::field_line_of(v, s) }) }\n"),
        ("FIELD_TYPE_SCALED", "packages/desktop_ui/src/entry.pion", "pub fn E(v : Int, s : Int) -> Int { ui::field(v, size_by=fn() { desktop_tokens::field_size_of(v, s) }) }\n"),
        ("FIELD_WEIGHT", "packages/desktop_ui/src/entry.pion", "pub fn E(v : Int, s : Int) -> Int { ui::field(v, size_by=fn() { desktop_tokens::field_size_of(v, s) }, line_by=fn() { desktop_tokens::field_line_of(v, s) }, weight=desktop_tokens::w_regular) }\n"),
        ("FIELD_WEIGHT", "packages/desktop_ui/src/entry.pion", "pub fn E(v : Int, s : Int) -> Int { ui::field(v, size_by=fn() { desktop_tokens::field_size_of(v, s) }, line_by=fn() { desktop_tokens::field_line_of(v, s) }) }\n"),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", 'pub fn Card(parent : view::View, label~ : String) -> view::View { parent }\n'),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", 'pub fn Card(parent : view::View, hint? : String) -> view::View { parent }\n'),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", 'pub fn Card(\n  parent : view::View,\n  on_go~ : (String) -> Unit,\n  title~ : String = "Card",\n) -> view::View { parent }\n'),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", 'pub fn Card(parent : view::View, labels~ : (String, String) = ("Low", "High")) -> view::View { parent }\n'),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", "pub fn CardHost::show(self : CardHost, message : String) -> Unit { () }\n"),
        ("WORDS_NONE_ONCE", "packages/desktop_ui/src/card.pion", 'pub fn Card(parent : view::View, note~ : () -> String) -> view::View { if signals::untracked(note) != "" { row(parent) }\n parent }\n'),
        ("WORDS_NONE_ONCE", "packages/desktop_ui/src/card.pion", 'fn card_note(row : view::View, note : () -> String) -> Unit { if untracked(note) == "" { return }\n () }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_close(parent : view::View) -> Unit { let _ = Button(parent, label=fn() { "Close" }) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_count(n : Int) -> String { "\\{n} selected" }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_state(name : String) -> String { "\\{name}, required" }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/date_picker.pion", 'fn date_picker_none() -> String { "No date" }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/calendar.pion", 'fn calendar_note() -> String { "Today" }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_to(parent : view::View) -> Unit { let _ = Label(parent, text=fn() { "To" }) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_ok(parent : view::View) -> Unit { let _ = Button(parent, label=fn() { "OK" }) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_held(parent : view::View) -> Unit { let _ = Label(parent, text=memo(fn() { "Held" }, loc="card held")) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_send(parent : view::View) -> Unit { let _ = Shortcut(parent, key="Enter", label=fn() { "Send" }) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'fn card_rows(row : view::View) -> Unit { follow_eq(row, rows, fn(i : Int, _r : Row) -> String { "\\{i} bare" }, fn(slot, _r, _at) { let _ = Label(slot, text=fn() { "Empty" }) }) }\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'pub fn CardWords::en() -> CardWords {\n  CardWords::{ close: "Close" }\n}\n'),
        ("WORDS_TABLE", "packages/desktop_ui/src/card.pion", 'pub fn CardWords::zh() -> CardWords {\n  CardWords::{ close: "关闭" }\n}\n'),
        ("WORDS_NONE_ONCE", "packages/desktop_ui/src/card.pion", 'fn card_note(row : view::View, note : () -> String) -> Unit { let _ = Label(row, text=note).over(view::Live::By(fn() { note() == "" })) }\n'),
        ("WORDS_TABLE", "packages/desktop_tokens/src/a_card.pion", 'pub let card_none_said : String = "No data"\n'),
        ("WORDS_TABLE", "packages/desktop_tokens/src/a_card.pion", 'pub fn card_said(c : Int) -> String { "\\{c}% opacity" }\n'),
        ("ARRAYS_FOLLOW", "packages/desktop_ui/src/card.pion", "pub fn Card(parent : view::View, rows~ : Array[CardRow]) -> view::View { parent }\n"),
        # (what the mobile library may leave out is no leave for the desktop's)
        ("ARRAYS_FOLLOW", "packages/desktop_ui/src/card.pion", "pub fn Card(parent : view::View, detents~ : Array[Detent]) -> view::View { parent }\n"),
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", "pub fn Card(parent : view::View, active_icon~ : String) -> view::View { parent }\n"),
        # (a name the list keeps for one component is no other's)
        ("WORDS_FOLLOW", "packages/desktop_ui/src/card.pion", "pub fn Card(parent : view::View, leading? : String) -> view::View { parent }\n"),
    ]
    for code, fname, body in cases_fail:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and f"[{code}]" in out, f"expected [{code}] for {fname}:\n{out}"
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/tip.pion"] = "// v.keymap(m)\npub fn T(v : Int, f : Int) -> Int { v.on_key_first(f) }\n"
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected a comment and on_key_first to pass:\n{out}"
        files["packages/desktop_ui/src/rows.pion"] = (
            "// r.reacts(fn() { r.pointed() }, fn(now) { s.set(1) })\n"
            "pub fn R(r : Int, s : Int) -> Unit {\n"
            "  r.on_pointer_moved(fn() { s.set(1) })\n"
            "  r.reacts(fn() { r.pointed() }, fn(over : Bool) -> Unit { if !over { s.set(0) } })\n"
            "  r.reacts(fn() { s.get() }, fn(now) { if r.pointed() { s.set(now) } })\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected the pointer's own moving, a letting go and another reaction to pass:\n{out}"


def test_press_hover_cursor():
    cases_fail = [
        (
            "VISUAL_PRESSED",
            "packages/desktop_ui/src/a_btn.pion",
            "pub fn B(v : Int) -> Int { v.ground(view::Live::By(fn() { if v.pressed() { 1 } else { 0 } })) }\n",
        ),
        (
            "HELD_GATES_PRESS_SHOWN",
            "packages/desktop_ui/src/a_btn.pion",
            "pub fn B(v : Int) -> Int { v.ground(view::Live::By(fn() { if window_held() && v.press_shown() { 1 } else { 0 } })) }\n",
        ),
        (
            "HOVER_WITHOUT_PRESS",
            "packages/desktop_ui/src/a_btn.pion",
            "pub fn B(v : Int) -> Int { v.ground(view::Live::By(fn() { if v.pointed() { 1 } else { 0 } })) }\n",
        ),
        (
            "HOVER_CLICK_THROUGH",
            "packages/desktop_ui/src/m_row_act.pion",
            "pub fn R(v : Int, act : Int) -> Int { let _ = act.alpha(view::Live::By(fn() { if v.pointed() || v.focused() { 1.0 } else { 0.0 } }))\n act.on_press(fn() { () }) }\n",
        ),
        (
            "CURSOR_ON_STATIC",
            "packages/desktop_ui/src/m_static.pion",
            "pub fn S(v : Int) -> Int { v.cursor(view::Live::Is(view::Cursor::Hand)) }\n",
        ),
        (
            "CURSOR_ON_STATIC",
            "packages/desktop_ui/src/a_static_jsx.pion",
            "pub fn S(p : Int) -> Int { <ui::Box in={p} cursor={view::Cursor::Hand} /> }\n",
        ),
        (
            "HOVER_CLICK_THROUGH",
            "packages/desktop_ui/src/a_hover_jsx.pion",
            "pub fn H(p : Int, v : Int) -> Int { <ui::Box in={p} alpha={if v.pointed() || v.focused() { 1.0 } else { 0.0 }} on_press={fn() { () }} /> }\n",
        ),
    ]
    for code, fname, body in cases_fail:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and f"[{code}]" in out, f"expected [{code}] for {fname}:\n{out}"

    # Properly gated hover action + pressable hand cursor must pass.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/a_hover_ok.pion"] = (
            "pub fn H(v : Int, act : Int) -> Int {\n"
            "  let _ = v.ground(view::Live::By(fn() { if v.hovered() || v.press_shown() || v.focused() { 1 } else { 0 } }))\n"
            "  let _ = act.alpha(view::Live::By(fn() { if v.hovered() || v.focused() { 1.0 } else { 0.0 } }))\n"
            "  let _ = act.presses(view::Live::By(fn() { v.hovered() || v.focused() }))\n"
            "  let _ = act.cursor(view::Live::Is(view::Cursor::Hand))\n"
            "  act.on_press(fn() { () })\n"
            "}\n"
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected properly gated hover/cursor to pass:\n{out}"


def test_optical_governance():
    cases_fail = [
        ("OPTICAL_LOCAL_FN", "packages/desktop_ui/src/a_opt.pion", "fn optical_dx(s : Double) -> Double { s }\n"),
        ("OPTICAL_LITERAL_DX", "packages/desktop_ui/src/m_opt.pion", 'pub fn O(p : Int) -> Int { Glyph(p, "chevron-right", dx=1.0) }\n'),
        ("OPTICAL_DISC_MISSING", "packages/desktop_ui/src/m_disc.pion", 'pub fn D(p : Int) -> Int { let _ = round_disc(p)\n Glyph(p, "chevron-right") }\n'),
        (
            "OPTICAL_DISC_MISSING",
            "packages/desktop_ui/src/m_sq_disc.pion",
            'pub fn Sq(p : view::View) -> Unit {\n  let _ = p.box(fn(b : view::View) -> Unit {\n    let _ = b.fixed(d, d).center()\n    let _ = Glyph(b, name="arrow-up")\n  })\n}\n',
        ),
        # An automatic centring with a hand nudge stacked on it: in the call, or chained after it.
        ("OPTICAL_AUTO_STACKED", "packages/desktop_ui/src/m_stack_dx.pion", 'pub fn S(p : Int) -> Int { Glyph(p, name="play-filled", optical=.Auto, dx=tok) }\n'),
        (
            "OPTICAL_AUTO_STACKED",
            "packages/desktop_ui/src/m_stack_margin.pion",
            'pub fn S(p : Int) -> Int { Glyph(p, name="play-filled", optical=desktop_tokens::Optical::Auto).margin(view::Live::Is((1.0, 0.0, -1.0, 0.0))) }\n',
        ),
        (
            "OPTICAL_AUTO_STACKED",
            "packages/desktop_ui/src/m_stack_off.pion",
            'pub fn S(p : Int) -> Int { Glyph(p, name="send", optical=.Auto).drawn_off(view::Live::Is((0.5, 0.0))) }\n',
        ),
        (
            "MULTILINE_MIDDLE_ALIGN",
            "packages/desktop_ui/src/m_ml_bad.pion",
            'pub fn Ml(p : view::View) -> Unit {\n  let _ = p.box(fn(line : view::View) -> Unit {\n    let _ = line.row(view::Live::Is(true)).lines_up(view::Live::Is(Some(view::Along::Middle)))\n    let _ = Glyph(line, name="info")\n    let _ = Label(line, text=fn() { "x" }, lines=Lines::Max(2))\n  })\n}\n',
        ),
    ]
    for code, fname, body in cases_fail:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            files = base_fixture()
            files[fname] = body
            write_tree(root, files)
            rc, out = run_arch(root)
            assert rc == 1 and f"[{code}]" in out, f"expected [{code}] for {fname}:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        files = base_fixture()
        files["packages/desktop_ui/src/m_disc_ok.pion"] = (
            'pub fn D(p : Int) -> Int {\n'
            '  let _ = round_disc(p)\n'
            '  let _ = Glyph(p, name="chevron-right", optical=.Auto)\n'
            '  let _ = Glyph(p, name="chevron-right") // optical-exempt\n'
            '  Glyph(p, name="close")\n'
            '}\n'
            'pub fn Sq(p : view::View) -> Unit {\n'
            '  let _ = p.box(fn(b : view::View) -> Unit {\n'
            '    let _ = b.fixed(d, d).center()\n'
            '    let _ = Glyph(b, name="arrow-up", optical=desktop_tokens::Optical::Off)\n'
            '    let _ = Glyph(b, name="play-filled", optical=.Measured(desktop_tokens::optical_play_shift, 0.0))\n'
            '    let _ = Glyph(b, name="plus")\n'
            '    let _ = Glyph(b, name="arrow-up-down")\n'
            '  })\n'
            '}\n'
            'pub fn Auto(p : Int) -> Int { Glyph(p, name="send", optical=.Auto).alpha(shown) }\n'
            'pub fn Ml(p : view::View) -> Unit {\n'
            '  let _ = p.box(fn(line : view::View) -> Unit {\n'
            '    let _ = line.row(view::Live::Is(true)).lines_up_first_line(view::Live::Is(true))\n'
            '    let _ = Glyph(line, name="info")\n'
            '    let _ = Label(line, text=fn() { "x" }, lines=Lines::Max(2))\n'
            '  })\n'
            '}\n'
        )
        write_tree(root, files)
        rc, out = run_arch(root)
        assert rc == 0, f"expected said optical decisions / symmetric glyphs / optical-exempt / lines_up_first_line to pass:\n{out}"


# --- check_invar_rev -------------------------------------------------------------------------------------------------

def test_invar_rev():
    def manifest(rev):
        return f'[workspace.dependencies]\nview = {{ git = "https://github.com/AFK-surf/invar.git", rev = "{rev}", subdir = "packages/view" }}\n'

    def lock(rev):
        return f'[[package]]\nname = "view"\ngit = "https://github.com/AFK-surf/invar.git"\nrev = "{rev}"\nref = "rev:{rev}"\n'

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": manifest(REV_A),
            "pion.lock": lock(REV_A),
            "packages/desktop_shots/pion.toml": manifest(REV_A),
            "packages/desktop_shots/pion.lock": lock(REV_A),
        })
        rc, out = run_invar_rev(root)
        assert rc == 0, f"expected matching invar rev pass:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": manifest(REV_A),
            "pion.lock": lock(REV_A),
            "packages/desktop_shots/pion.toml": manifest(REV_B),
            "packages/desktop_shots/pion.lock": lock(REV_B),
        })
        rc, out = run_invar_rev(root)
        assert rc == 1 and REV_B in out, f"expected mismatched invar rev fail:\n{out}"

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": manifest(REV_A),
            "pion.lock": lock(REV_A),
            "packages/desktop_shots/pion.toml": manifest(REV_A),
        })
        rc, out = run_invar_rev(root)
        assert rc == 1 and "no pion.lock" in out, f"expected missing lock fail:\n{out}"

    # Missing root pion.lock must fail non-zero.
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        write_tree(root, {
            "pion.toml": manifest(REV_A),
            "packages/desktop_shots/pion.toml": manifest(REV_A),
            "packages/desktop_shots/pion.lock": lock(REV_A),
        })
        rc, out = run_invar_rev(root)
        assert rc == 1 and "missing root lock" in out, f"expected missing root lock fail:\n{out}"


# --- check_hygiene ---------------------------------------------------------------------------------------------------

def test_hygiene_rules():
    assert check_hygiene.private_reference("/" + "Users" + "/alice/dev/repo")
    assert check_hygiene.private_reference("see file" + "://local/path")
    assert check_hygiene.private_reference("read .agent" + "/skills/foo")
    assert check_hygiene.private_reference("ping dev-" + "office-1")
    assert check_hygiene.private_reference("mail alice@" + "acme.io")
    assert not check_hygiene.private_reference("mail lin@example.com")
    assert not check_hygiene.private_reference("40333372+zanwei@users.noreply.github.com")
    assert check_hygiene.trailer.search("Co-Authored-" + "By: Bot <bot@example.com>")
    assert check_hygiene.pack_name(b'pub fn pack_name() -> String { "lucide" }') == b"lucide"
    assert check_hygiene.pack_name(b'// pub fn pack_name() -> String { "central" }\npub fn pack_name() -> String { "lucide" }') == b"lucide"


# --- gates.sh CLI ----------------------------------------------------------------------------------------------------

def test_gates_cli():
    gates = os.path.join(SCRIPT_DIR, "gates.sh")
    for args in [
        ["--native-only", "--commits", "HEAD"],
        ["--commits"],
        ["--unknown-flag"],
    ]:
        r = subprocess.run(["bash", gates, *args], capture_output=True, text=True)
        assert r.returncode == 2, f"expected exit 2 for {args}, got {r.returncode}: {r.stderr}"


def main():
    tests = [
        ("clean baseline", test_clean_baseline),
        ("layer painting & comments", test_layer_painting_and_comments),
        ("layer direction (atom/molecule/tokens)", test_layer_direction),
        ("layer ratchet", test_layer_ratchet),
        ("deps, pure logic & foundation tokens", test_deps_and_pure_logic),
        ("prod/test isolation", test_isolation),
        ("raw colors/radius/spacing/weight/token ladders", test_raw_measures_and_ladders),
        ("glass single-atom gate", test_glass_gate),
        ("motion fade gap & curves", test_motion_and_curves),
        ("press, hover click-through & cursor", test_press_hover_cursor),
        ("optical alignment governance", test_optical_governance),
        ("single invar rev gate", test_invar_rev),
        ("public repo hygiene", test_hygiene_rules),
        ("gates.sh CLI validation", test_gates_cli),
    ]
    print(f"selftest_gates: running {len(tests)} suite(s)")
    for name, fn in tests:
        case(name, fn)
    print(f"selftest_gates: all {len(tests)} suite(s) PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
