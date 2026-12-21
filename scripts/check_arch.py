#!/usr/bin/env python3
"""Unified architecture gate orchestrator for invar-component (Desktop + Mobile).

Always runs `scripts/check_cross_paradigm.py` (zero-waiver Desktop/Mobile isolation), then dispatches to
`scripts/check_desktop_arch.py` and/or `scripts/check_mobile_arch.py` according to `--scope`.

usage: python3 scripts/check_arch.py [--scope all|desktop|mobile] [--root DIR]
"""
import argparse
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_cross_paradigm as cross
import check_desktop_arch as d_arch
import check_mobile_arch as m_arch

ROOT = os.path.dirname(SCRIPT_DIR)


def check_arch(root=ROOT, scope="all"):
    rc = 0
    if cross.check_cross_paradigm(root=root) != 0:
        rc = 1
    if scope in ("all", "desktop"):
        if d_arch.check_arch(root=root) != 0:
            rc = 1
    if scope in ("all", "mobile"):
        if m_arch.check_arch(root=root) != 0:
            rc = 1
    return rc


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--scope", choices=("all", "desktop", "mobile"), default="all")
    parser.add_argument("--root", default=ROOT)
    args = parser.parse_args()
    return check_arch(root=os.path.abspath(args.root), scope=args.scope)


if __name__ == "__main__":
    sys.exit(main())
