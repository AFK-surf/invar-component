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


ICON_PACK = "packages/mobile_icon_pack/src/pack.pion"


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
    # (the icon pack as staged and in every commit looked over is the open-source Lucide one: Central Icons are
    # licensed, never handed on)
    for where in [""] + commits:
        blob = subprocess.run(["git", "show", f"{where}:{ICON_PACK}"], capture_output=True)
        if blob.returncode == 0 and (b'"lucide"' not in blob.stdout or b'"central"' in blob.stdout or b"Iconists" in blob.stdout):
            print(f"{ICON_PACK} ({where or 'index'}): not the committed Lucide icon pack; INVAR_MOBILE_ICONS=lucide bash scripts/deps_icons.sh")
            failed = True
    if not failed:
        print("Repository hygiene passed.")
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
