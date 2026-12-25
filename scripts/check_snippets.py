#!/usr/bin/env python3
"""Compile-check every Playground code snippet, of both paradigms, with `pionc check`.

Extracts all `Code` tab snippets from the playground registry files (the
Desktop's and the Mobile's), verifies that every snippet declares all package
imports it references (from `packages/playground/pion.toml`), no other, and
calls its advertised `desktop_ui::<symbol>` or `mobile_ui::<symbol>`, emits a
temporary `.pion` file inside `packages/playground/src/`, runs
`pionc check --json packages/playground`, and always removes the temporary file
before exiting.
"""

from __future__ import annotations

import json
import os
import pathlib
import re
import subprocess
import sys
import time
from dataclasses import dataclass

ROOT = pathlib.Path(__file__).resolve().parent.parent
PLAYGROUND_DIR = ROOT / "packages" / "playground"
PLAYGROUND_SRC = PLAYGROUND_DIR / "src"
PLAYGROUND_TOML = PLAYGROUND_DIR / "pion.toml"

SNIPPET_SOURCES = (
    "desktop_registry.pion",
    "desktop_demos_pickers_overlays.pion",
    "desktop_demos_data_ai.pion",
    "desktop_demos_radix.pion",
    "desktop_demos_mail_filter.pion",
    "desktop_demos_shell.pion",
)

# Where the Mobile entries are (`entry(...)`).
MOBILE_SOURCES = "demos_*.pion"

EXPECTED_MIN = {"desktop_ui": 150, "mobile_ui": 130}
TMP_FILENAME = "__snippet_check_tmp.pion"


@dataclass(frozen=True)
class SnippetEntry:
    source: str
    entry_id: str
    symbol: str
    snippet: str
    package: str = "desktop_ui"


def _unescape_pion_string(raw: str) -> str:
    out: list[str] = []
    i = 0
    n = len(raw)
    while i < n:
        ch = raw[i]
        if ch == "\\" and i + 1 < n:
            nxt = raw[i + 1]
            if nxt == "n":
                out.append("\n")
            elif nxt == "t":
                out.append("\t")
            elif nxt == "r":
                out.append("\r")
            elif nxt == '"':
                out.append('"')
            elif nxt == "\\":
                out.append("\\")
            elif nxt == "{":
                out.append("{")
            else:
                out.append("\\" + nxt)
            i += 2
        else:
            out.append(ch)
            i += 1
    return "".join(out)


def _parse_string_literal(src: str, pos: int) -> tuple[str, int]:
    if pos >= len(src) or src[pos] != '"':
        raise ValueError(f"Expected string literal at offset {pos}")
    i = pos + 1
    n = len(src)
    while i < n:
        ch = src[i]
        if ch == "\\":
            i += 2
        elif ch == '"':
            return _unescape_pion_string(src[pos + 1 : i]), i + 1
        else:
            i += 1
    raise ValueError(f"Unterminated string literal at offset {pos}")


def _find_matching_brace(src: str, open_pos: int) -> int:
    depth = 1
    i = open_pos + 1
    n = len(src)
    while i < n:
        ch = src[i]
        if ch == '"':
            _, i = _parse_string_literal(src, i)
            continue
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return i
        i += 1
    raise ValueError(f"Unterminated brace at offset {open_pos}")


def _prepend_desktop_ui_import(snippet: str) -> str:
    if snippet.startswith('import "'):
        return 'import "desktop_ui"\n' + snippet
    return 'import "desktop_ui"\n\n' + snippet


def _playground_packages() -> set[str]:
    text = PLAYGROUND_TOML.read_text(encoding="utf-8")
    in_deps = False
    pkgs: set[str] = set()
    for line in text.splitlines():
        stripped = line.strip()
        if stripped.startswith("["):
            in_deps = stripped == "[dependencies]"
            continue
        if in_deps and "=" in stripped and not stripped.startswith("#"):
            name = stripped.split("=", 1)[0].strip()
            if name:
                pkgs.add(name)
    return pkgs


def extract_snippets() -> list[SnippetEntry]:
    entries: list[SnippetEntry] = []
    for fname in SNIPPET_SOURCES:
        path = PLAYGROUND_SRC / fname
        text = path.read_text(encoding="utf-8")

        # 1. Explicit `DesktopEntry::{ ... }` literals.
        for match in re.finditer(r"DesktopEntry::\{", text):
            open_pos = match.end() - 1
            close_pos = _find_matching_brace(text, open_pos)
            block = text[open_pos + 1 : close_pos]
            id_m = re.search(r'\bid:\s*"', block)
            sym_m = re.search(r'\bsymbol:\s*"', block)
            snip_m = re.search(r'\bsnippet:\s*"', block)
            if not (id_m and sym_m and snip_m):
                continue
            eid, _ = _parse_string_literal(block, id_m.end() - 1)
            sym, _ = _parse_string_literal(block, sym_m.end() - 1)
            snip, _ = _parse_string_literal(block, snip_m.end() - 1)
            entries.append(SnippetEntry(fname, eid, sym, snip))

        # 2. Compact `dpo_entry(...)` and `drx_entry(...)` calls.
        for match in re.finditer(r"\b(?:dpo_entry|drx_entry)\(", text):
            prefix = text[max(0, match.start() - 8) : match.start()].strip()
            if prefix.endswith("fn"):
                continue
            pos = match.end()
            args: list[str] = []
            while len(args) < 8:
                while pos < len(text) and text[pos] in " \t\n\r,":
                    pos += 1
                val, pos = _parse_string_literal(text, pos)
                args.append(val)
            eid = args[0]
            sym = args[6]
            snip = _prepend_desktop_ui_import(args[7])
            entries.append(SnippetEntry(fname, eid, sym, snip))

    return entries


def _mobile_file(body: str, uses: list[str]) -> str:
    """What the Playground's `snippet(body, uses=)` (`demos_content.pion`) makes of an entry's own lines."""
    imports = "".join(f'import "{p}"\n' for p in sorted(["mobile_ui", *uses, "view"]))
    return f"{imports}\n///| The demo, on any page.\npub fn demo(parent : view::View) -> Unit {{\n{body}\n}}\n"


def extract_mobile_snippets() -> list[SnippetEntry]:
    entries: list[SnippetEntry] = []
    for path in sorted(PLAYGROUND_SRC.glob(MOBILE_SOURCES)):
        text = path.read_text(encoding="utf-8")
        for match in re.finditer(r"(?<![\w.])entry\(", text):
            if text[: match.start()].rstrip().endswith("fn"):
                continue
            pos = match.end()
            args: list[str] = []
            # (id, name, its Chinese, section, words, their Chinese, symbol; then `snippet("…", uses=[…])`)
            while len(args) < 8:
                while pos < len(text) and text[pos] in " \t\n\r,":
                    pos += 1
                if len(args) == 7:
                    if not text.startswith("snippet(", pos):
                        raise ValueError(f"{path.name}: {args[0]}: its code is no `snippet(\"…\")`")
                    pos += len("snippet(")
                val, pos = _parse_string_literal(text, pos)
                args.append(val)
            more = re.compile(r'\s*,\s*uses=\[([^\]]*)\]').match(text, pos)
            uses = re.findall(r'"([^"]+)"', more.group(1)) if more else []
            entries.append(SnippetEntry(path.name, args[0], args[6], _mobile_file(args[7], uses), "mobile_ui"))
    return entries


def _split_snippet(snippet: str) -> tuple[list[str], list[str]]:
    imports: list[str] = []
    body: list[str] = []
    in_imports = True
    for line in snippet.splitlines():
        stripped = line.strip()
        if in_imports and stripped.startswith('import "'):
            imports.append(stripped)
        elif in_imports and stripped == "":
            continue
        else:
            in_imports = False
            body.append(line)
    return imports, body


def _strip_strings_and_comments(code: str) -> str:
    out: list[str] = []
    i = 0
    n = len(code)
    while i < n:
        if code[i] == '"':
            i += 1
            while i < n:
                if code[i] == "\\":
                    i += 2
                elif code[i] == '"':
                    i += 1
                    break
                else:
                    i += 1
            out.append('""')
        elif code[i : i + 2] == "//":
            nl = code.find("\n", i)
            if nl == -1:
                break
            out.append("\n")
            i = nl + 1
        else:
            out.append(code[i])
            i += 1
    return "".join(out)


def main() -> int:
    start = time.monotonic()
    entries = extract_snippets() + extract_mobile_snippets()
    for package, least in EXPECTED_MIN.items():
        found = sum(e.package == package for e in entries)
        if found < least:
            print(
                f"check_snippets: expected at least {least} snippets of {package}, found {found}",
                file=sys.stderr,
            )
            return 1

    known_pkgs = _playground_packages()
    static_errors: list[str] = []
    seen_ids: dict[tuple[str, str], str] = {}
    all_imports: list[str] = ['import "view"']

    for entry in entries:
        key = (entry.package, entry.entry_id)
        if key in seen_ids:
            static_errors.append(
                f"  [{entry.source}] {entry.entry_id}: duplicate entry id (also in {seen_ids[key]})"
            )
        seen_ids[key] = entry.source

        if not entry.snippet.strip():
            static_errors.append(f"  [{entry.source}] {entry.entry_id}: empty snippet")
            continue

        imports, body = _split_snippet(entry.snippet)
        imported_pkgs: set[str] = set()
        for imp in imports:
            m = re.fullmatch(r'import "([^"]+)"', imp)
            if not m:
                static_errors.append(
                    f"  [{entry.source}] {entry.entry_id}: malformed import line {imp!r}"
                )
                continue
            pkg = m.group(1)
            imported_pkgs.add(pkg)
            if imp not in all_imports:
                all_imports.append(imp)

        body_code = _strip_strings_and_comments("\n".join(body))
        used_pkgs = set(re.findall(r"\b([a-z][a-z0-9_]*)::", body_code)) & known_pkgs
        missing_pkgs = sorted(used_pkgs - imported_pkgs)
        if missing_pkgs:
            static_errors.append(
                f"  [{entry.source}] {entry.entry_id}: missing import(s) {', '.join(repr(p) for p in missing_pkgs)}"
            )

        spare_pkgs = sorted(imported_pkgs - used_pkgs)
        if spare_pkgs:
            static_errors.append(
                f"  [{entry.source}] {entry.entry_id}: imports what it does not use: {', '.join(repr(p) for p in spare_pkgs)}"
            )

        expected_call = f"{entry.package}::{entry.symbol}("
        if expected_call not in body_code:
            static_errors.append(
                f"  [{entry.source}] {entry.entry_id}: snippet does not call `{expected_call}`"
            )

    if static_errors:
        for err in static_errors:
            print(err, file=sys.stderr)
        print(
            f"check_snippets: {len(static_errors)} static snippet check failure(s)",
            file=sys.stderr,
        )
        return 1

    tmp_path = PLAYGROUND_SRC / TMP_FILENAME
    line_ranges: list[tuple[int, int, SnippetEntry]] = []
    lines_out: list[str] = []
    lines_out.extend(all_imports)
    lines_out.append("")

    for idx, entry in enumerate(entries):
        _, body = _split_snippet(entry.snippet)
        start_line = len(lines_out) + 1
        name = f"_snippet_check_{idx}"
        if any(line.startswith("pub fn demo(") for line in body):
            # (a file of its own: as it is, its one function called otherwise, that they stand in one file)
            lines_out.extend(line.replace("pub fn demo(", f"fn {name}(") if line.startswith("pub fn demo(") else line for line in body)
        else:
            lines_out.append("#render_thread")
            lines_out.append(f"fn {name}(parent : view::View) -> Unit {{")
            lines_out.append("  let _ = {")
            for line in body:
                lines_out.append("    " + line if line.strip() else "")
            lines_out.append("  }")
            lines_out.append("}")
        end_line = len(lines_out)
        line_ranges.append((start_line, end_line, entry))
        lines_out.append("")

    try:
        tmp_path.write_text("\n".join(lines_out), encoding="utf-8")
        compiler = os.environ.get("PIONC", "pionc")
        proc = subprocess.run(
            [compiler, "check", "--json", "packages/playground"],
            cwd=str(ROOT),
            capture_output=True,
            text=True,
        )
        raw = proc.stdout
        try:
            result = json.loads(raw)
        except ValueError:
            print("check_snippets: compiler printed no JSON:", file=sys.stderr)
            print((raw + "\n" + proc.stderr)[-4000:], file=sys.stderr)
            return 1

        if result.get("ok") is True and proc.returncode == 0:
            elapsed = time.monotonic() - start
            print(
                f"check_snippets: {len(entries)} snippets compiled cleanly ({elapsed:.2f}s)"
            )
            return 0

        diags = result.get("diagnostics", [])
        failing_ids: set[str] = set()
        for d in diags:
            dfile = pathlib.Path(d.get("file", "")).name
            code = d.get("code", "")
            line = d.get("line")
            msg = d.get("message", "")
            matched: SnippetEntry | None = None
            snippet_line = line
            if dfile == TMP_FILENAME and isinstance(line, int):
                for s_line, e_line, entry in line_ranges:
                    if s_line <= line <= e_line:
                        matched = entry
                        snippet_line = max(1, line - s_line - (2 if entry.package == "desktop_ui" else 1))
                        break
            if matched is not None:
                failing_ids.add(matched.entry_id)
                print(
                    f"  [{matched.source}] {matched.entry_id} (snippet line {snippet_line}): {code} {msg}",
                    file=sys.stderr,
                )
            else:
                print(f"  {d.get('file', '')}:{line}: {code} {msg}", file=sys.stderr)

        for key in ("error", "message", "stderr"):
            val = result.get(key)
            if val:
                print(f"  {key}: {val}", file=sys.stderr)

        print(
            f"check_snippets: {len(failing_ids)}/{len(entries)} snippets failed to compile",
            file=sys.stderr,
        )
        return 1
    finally:
        try:
            tmp_path.unlink()
        except FileNotFoundError:
            pass


if __name__ == "__main__":
    raise SystemExit(main())
