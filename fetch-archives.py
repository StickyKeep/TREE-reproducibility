#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Retrieve the two original companion ZIPs. Never overwrite, extract or execute."""
import argparse
import hashlib
import os
from pathlib import Path
import sys
import tempfile
import urllib.request
import zipfile

ARCHIVES = (
    ("https://tree-arithmetic-barstein.barstein.chatgpt.site/TREE-Lean.zip",
     "98c4356f588fc19410d8c2b7b73f00662cb8d592b4a86d3055f067ecbd73a8b1"),
    ("https://tree-shifts-barstein.barstein.chatgpt.site/tree-shifts-lean-v1.zip",
     "4b397d187a84c26c8a477f563d66f0a4211304057acb335e14319ac83c30f540"),
)
LIMIT = 64 * 1024 * 1024


def verify(path, expected):
    if path.is_symlink() or not path.is_file():
        raise ValueError("expected a regular file")
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    if digest.hexdigest() != expected:
        raise ValueError("SHA-256 mismatch. Received " + digest.hexdigest())
    if not zipfile.is_zipfile(path):
        raise ValueError("file is not a ZIP")


def fetch(directory, url, expected):
    name = url.rsplit("/", 1)[-1]
    target = directory / name
    if target.exists() or target.is_symlink():
        verify(target, expected)
        print("Verified existing file:", target)
        return
    # A unique temporary file on the same filesystem permits an atomic,
    # no-overwrite hard link after verification. A competing writer wins.
    with tempfile.TemporaryDirectory(dir=directory) as temp:
        stage = Path(temp) / name
        with urllib.request.urlopen(url, timeout=60) as response:
            if not response.geturl().lower().startswith("https://"):
                raise ValueError("refusing a non-HTTPS destination")
            with stage.open("xb") as out:
                total = 0
                for chunk in iter(lambda: response.read(1024 * 1024), b""):
                    total += len(chunk)
                    if total > LIMIT:
                        raise ValueError("size limit exceeded")
                    out.write(chunk)
        verify(stage, expected)
        os.link(stage, target)
    print("Downloaded and verified:", target)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("archives"),
                        help="destination directory (default: ./archives)")
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    failed = False
    for url, expected in ARCHIVES:
        try:
            fetch(args.output, url, expected)
        except (OSError, ValueError, EOFError) as error:
            failed = True
            print("Could not verify", url, "-", error, file=sys.stderr)
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
