"""Check publishable files and commit messages for private infrastructure."""
import argparse
import os
from pathlib import Path
import re
import subprocess

private = re.compile(
    r"/(?:Users|home)/[A-Za-z0-9_.-]+/|file[:]//|\.agents?/skills/|"
    r"-----BEGIN [A-Z ]*PRIVATE KEY-----|"
    r"\b(?:ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}|"
    r"\b(?:sk|rk)_live_[A-Za-z0-9]{16,}|"
    r"\b(?:10\.\d{1,3}|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b",
    re.I,
)
trailer = re.compile(r"^(?:co-authored-by|generated-by|assisted-by|signed-off-by:.*\[bot\])\s*:?", re.I | re.M)


email = re.compile(r"[\w.+%-]+@([\w.-]+\.[a-z]{2,})\b", re.I)
internal_host = re.compile(
    r"\b(?:[a-z0-9]+-)+(?:office|pool|studio|host)-[a-z0-9-]+\b|"
    r"\b[a-z0-9.-]+\.(?:internal|corp|lan|local)\b(?![.-][a-z0-9-])", re.I
)


def private_reference(line):
    if private.search(line) or internal_host.search(line):
        return True
    for domain in email.findall(line):
        if domain.lower() not in {"example.com", "example.org", "example.net", "users.noreply.github.com"}:
            return True
    return any(token.lower() in line.lower() for token in os.getenv("HYGIENE_PRIVATE_TERMS", "").split())


ICON_PACK_FILES = (
    "packages/desktop_icon_pack/src/data_lucide.pion",
    "packages/desktop_icon_pack/src/pack.pion",
)
# (the name the pack's one `pack_name()` declaration returns, read with comments taken out so a comment naming a pack
# or holding a declaration never counts)
PACK_NAME = re.compile(rb'^pub\s+fn\s+pack_name\s*\(\s*\)\s*->\s*String\s*\{\s*"([^"]+)"\s*\}', re.M)
COMMENT = re.compile(rb'/\*.*?\*/|//[^\n]*', re.S)


def pack_name(source):
    matches = PACK_NAME.findall(COMMENT.sub(b"", source))
    return matches[0] if len(matches) == 1 else None


def git(*args):
    return subprocess.check_output(["git", *args])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--commits", metavar="BASE")
    args = parser.parse_args()
    failed = False
    for name in git("ls-files", "-co", "--exclude-standard", "-z").split(b"\0"):
        if not name:
            continue
        path = Path(name.decode())
        if private_reference(str(path)):
            print(f"{path}: private path")
            failed = True
        if path.is_file():
            for i, line in enumerate(path.read_text(errors="replace").splitlines(), 1):
                if private_reference(line):
                    print(f"{path}:{i}: private reference")
                    failed = True
    commits = []
    if subprocess.run(["git", "rev-parse", "--verify", "--quiet", "HEAD"], stdout=subprocess.DEVNULL).returncode == 0:
        revision = f"{args.commits}..HEAD" if args.commits else "HEAD"
        commits = git("rev-list", revision).decode().splitlines()
        for sha in commits:
            message = git("show", "-s", "--format=%B", sha).decode()
            if private_reference(message) or trailer.search(message):
                print(f"{sha}: private reference or disallowed trailer")
                failed = True
    # (licensed icon sets are never handed on: the default Lucide slot as staged, at HEAD and in every commit a change
    # brings (`--commits BASE`) is the open-source Lucide one, and no committed icon pack file mentions licensed sources)
    for where in [""] + commits:
        found = None
        for icon_pack in ICON_PACK_FILES:
            blob = subprocess.run(["git", "show", f"{where}:{icon_pack}"], capture_output=True)
            if blob.returncode == 0:
                found = (icon_pack, blob.stdout)
                break
        if found is None:
            continue
        icon_pack, stdout = found
        name = pack_name(stdout)
        allowed = (b"lucide",)
        if name not in allowed or b"iconists" in stdout.lower():
            print(f"{icon_pack} ({where or 'index'}): not the committed Lucide icon pack")
            failed = True
        for extra in (
            "packages/desktop_icon_pack/src/pack.pion",
            "packages/desktop_icon_pack/src/data_tabler.pion",
            "packages/desktop_icon_pack/src/data_phosphor.pion",
            "packages/desktop_icon_pack/src/data_remix.pion",
        ):
            blob = subprocess.run(["git", "show", f"{where}:{extra}"], capture_output=True)
            if blob.returncode == 0 and b"iconists" in blob.stdout.lower():
                print(f"{extra} ({where or 'index'}): licensed icon reference not allowed in committed pack")
                failed = True
    if not failed:
        print("Repository hygiene passed.")
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
