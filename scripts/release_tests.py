"""Make the temporary source tree for release_tests.sh. Only *_test.pion files change."""
from bisect import bisect_right
from pathlib import Path
import re
import shutil
import subprocess
import sys

from upgrade import Source

SPACE = re.compile(r"(?:\s|//[^\n]*)*")


def keep_checks(text, name="<test>"):
    """Keep the condition in place and evaluate the diagnostic only on failure."""
    if "debug_assert" not in text:
        return text, 0
    src = Source(text)
    edits = []
    count = 0
    for call in re.finditer(r"\bdebug_assert\b", text):
        if src.quiet[call.start()]:
            continue
        prev = call.start()
        while prev > 0 and (text[prev - 1].isspace() or src.quiet[prev - 1]):
            prev -= 1
        if prev and re.search(r"(?:[.:]|\bfn)$", text[max(0, prev - 3):prev]):
            continue
        start = SPACE.match(text, call.end()).end()
        end = src.close.get(start)
        if end is None or text[start] != "(":
            raise ValueError(f"{name}:{bisect_right(src.lines, call.start())}: expected debug_assert(...)")
        commas = [i for i in range(start + 1, end) if src.comma(i, start)]
        # A trailing comma does not introduce a message.
        if commas and SPACE.match(text, commas[-1] + 1).end() == end:
            last = commas.pop()
            edits.append((last, last + 1, ""))
        if len(commas) > 1:
            raise ValueError(f"{name}:{bisect_right(src.lines, call.start())}: too many arguments to debug_assert")
        edits.append((call.start(), call.end(), "{ if !"))
        if commas:
            comma, = commas
            edits.append((comma, comma + 1, ") { abort("))
            edits.append((end, end + 1, ") } }"))
        else:
            edits.append((end, end + 1, ') { abort("debug_assert") } }'))
        count += 1
    parts, pos = [], 0
    for a, b, replacement in sorted(edits):
        parts.extend((text[pos:a], replacement))
        pos = b
    return "".join(parts) + text[pos:], count


def copy_sources(dest):
    dest.mkdir()  # Never write into an existing checkout.
    files = subprocess.check_output([
        "git", "ls-files", "-co", "--exclude-standard", "-z", "--", "pion.toml", "pion.lock", "packages",
    ])
    count = 0
    for name in files.decode().split("\0"):
        if not name or not Path(name).is_file():
            continue
        target = dest / name
        target.parent.mkdir(parents=True, exist_ok=True)
        if name.endswith("_test.pion"):
            source, kept = keep_checks(Path(name).read_text(encoding="utf-8"), name)
            target.write_text(source, encoding="utf-8")
            count += kept
        else:
            shutil.copyfile(name, target)
    if not count:
        sys.exit("No debug_assert found in test sources")
    print(f"Kept {count} checks in the test sources")


if __name__ == "__main__":
    copy_sources(Path(sys.argv[1]))
