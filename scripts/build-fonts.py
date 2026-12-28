#!/usr/bin/env python3
"""
Rebuild the self-hosted Recursive webfont used by WWApe.

The site already ships Recursive as an English-basic glyph subset
(`Recursive_VF_1.085--subset_range_english_basic.woff2` from ArrowType
Recursive 1.085). That file still contains the full 5-axis design space:

    MONO 0–1, CASL 0–1, wght 300–1000, slnt -15–0, CRSV 0–1

CSS on this site never sets CASL (the default is already 0 / Linear) and
never uses weights above 800. This script pins CASL at 0 and clamps wght
to 300–800, which keeps every axis combination the UI actually uses:

    MONO 0 and 1, slnt -15–0, CRSV 0–1, wght 300–800

Shantell Sans is left unchanged. It already ships without the unused SPAC
axis, and the site needs the remaining axes (wght, ital, INFM, BNCE).
Splitting roman/italic would load two files on pages that use both.

Requirements:
    pip install fonttools brotli

Usage:
    python3 scripts/build-fonts.py
    python3 scripts/build-fonts.py --source /path/to/Recursive_VF_1.085--subset_range_english_basic.woff2
"""

from __future__ import annotations

import argparse
import hashlib
import io
import sys
import urllib.request
import zipfile
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
OUT_PATH = ROOT / "assets/fonts/Recursive_VF_1.085--english_basic--CASL0_wght300-800.woff2"

# Official Recursive 1.085 web subset. Byte-identical to the file previously
# committed at assets/fonts/Recursive_VF_1.085--subset_range_english_basic.woff2.
SOURCE_ZIP_URL = (
    "https://github.com/arrowtype/recursive/releases/download/v1.085/"
    "ArrowType-Recursive-1.085.zip"
)
SOURCE_ZIP_MEMBER = (
    "ArrowType-Recursive-1.085/Recursive_Web/woff2_variable_subsets/fonts/"
    "Recursive_VF_1.085--subset_range_english_basic.woff2"
)
SOURCE_SHA256 = "881d5634390e100b9c3b49c72bc0aeef4945922d43ee15045b859a6c707971e8"
EXPECTED_SOURCE_BYTES = 204728
EXPECTED_AXES = {
    "MONO": (0.0, 0.0, 1.0),
    "CASL": (0.0, 0.0, 1.0),
    "wght": (300.0, 300.0, 1000.0),
    "slnt": (-15.0, 0.0, 0.0),
    "CRSV": (0.0, 0.5, 1.0),
}


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def load_source(source: Path | None) -> bytes:
    if source is not None:
        data = source.read_bytes()
        print(f"Using local source {source} ({len(data)} bytes)")
        return data

    print(f"Downloading {SOURCE_ZIP_URL}")
    with urllib.request.urlopen(SOURCE_ZIP_URL) as response:
        zip_bytes = response.read()
    with zipfile.ZipFile(io.BytesIO(zip_bytes)) as archive:
        data = archive.read(SOURCE_ZIP_MEMBER)
    print(f"Extracted {SOURCE_ZIP_MEMBER} ({len(data)} bytes)")
    return data


def assert_source(data: bytes) -> TTFont:
    digest = sha256(data)
    if len(data) != EXPECTED_SOURCE_BYTES or digest != SOURCE_SHA256:
        raise SystemExit(
            f"Unexpected source ({len(data)} bytes, sha256 {digest}). "
            "Refusing to subset a different Recursive build."
        )
    font = TTFont(io.BytesIO(data))
    axes = {axis.axisTag: (axis.minValue, axis.defaultValue, axis.maxValue) for axis in font["fvar"].axes}
    if axes != EXPECTED_AXES:
        raise SystemExit(f"Unexpected source axes: {axes}")
    cmap = font.getBestCmap() or {}
    if len(cmap) != 105:
        raise SystemExit(f"Unexpected source cmap size: {len(cmap)}")
    return font


def build(source_bytes: bytes) -> None:
    font = assert_source(source_bytes)
    print(f"Source SHA-256: {sha256(source_bytes)}")

    # Pin unused CASL at its default (Linear) and drop unused black weights.
    instantiateVariableFont(
        font,
        {"CASL": 0, "wght": (300, 800)},
        inplace=True,
        overlap=False,
    )

    axes = [(axis.axisTag, axis.minValue, axis.defaultValue, axis.maxValue) for axis in font["fvar"].axes]
    print("Output axes:", axes)
    expected_out = [
        ("MONO", 0.0, 0.0, 1.0),
        ("wght", 300.0, 300.0, 800.0),
        ("slnt", -15.0, 0.0, 0.0),
        ("CRSV", 0.0, 0.5, 1.0),
    ]
    if axes != expected_out:
        raise SystemExit(f"Unexpected output axes: {axes}")

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    font.flavor = "woff2"
    font.save(OUT_PATH)
    print(f"Wrote {OUT_PATH.relative_to(ROOT)} ({OUT_PATH.stat().st_size} bytes)")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--source",
        type=Path,
        help="Local Recursive english-basic woff2. Downloads the official 1.085 zip when omitted.",
    )
    args = parser.parse_args()
    build(load_source(args.source))
    return 0


if __name__ == "__main__":
    sys.exit(main())
