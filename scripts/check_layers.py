#!/usr/bin/env python3
"""Unified layer gate orchestrator for invar-component (Desktop + Mobile).

Dispatches to `scripts/check_desktop_layers.py` and `scripts/check_mobile_layers.py` according to `--scope`.

usage: python3 scripts/check_layers.py [--scope all|desktop|mobile] [--update] [--root DIR]
"""
import argparse
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_desktop_layers as d_layers
import check_mobile_layers as m_layers

ROOT = os.path.dirname(SCRIPT_DIR)


def check_layers(root=ROOT, update=False, scope="all"):
    rc = 0
    if scope in ("all", "desktop"):
        if d_layers.check_layers(root=root, update=update) != 0:
            rc = 1
    if scope in ("all", "mobile"):
        if m_layers.check_layers(root=root, update=update) != 0:
            rc = 1
    return rc


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--scope", choices=("all", "desktop", "mobile"), default="all")
    parser.add_argument("--update", action="store_true")
    parser.add_argument("--root", default=ROOT)
    args = parser.parse_args()
    return check_layers(root=os.path.abspath(args.root), update=args.update, scope=args.scope)


if __name__ == "__main__":
    sys.exit(main())
