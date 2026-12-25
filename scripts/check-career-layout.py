"""Automated layout, geometry, density, and leak validation for all 8 career PDFs.
Supports both poppler (pdfinfo/pdftotext) and PyMuPDF (pymupdf) fallback.
Visual QA and semantic continuity are additionally verified via contact sheets and full-page renders.
"""
import pathlib
import re
import shutil
import subprocess
import sys

root = pathlib.Path(sys.argv[1])
pdfs = sorted(root.glob("*.pdf"))
errors = []

if len(pdfs) != 8:
    errors.append(f"Expected 8 PDFs in {root}, found {len(pdfs)}")

FORBIDDEN = [
    ("Commit SHA", re.compile(r"(25a248f|3cdff7d|494cd76|c7f73b6|56cef65|09a2ab8|126287c)")),
    ("Internal CI/PR ID", re.compile(r"(47729383535|codex/production|CI\s*#37)", re.I)),
    ("Excluded project", re.compile(r"flareseed", re.I)),
]

use_poppler = shutil.which("pdfinfo") and shutil.which("pdftotext")
pymupdf_mod = None
if not use_poppler:
    import pymupdf as pymupdf_mod


def inspect_pdf(path: pathlib.Path):
    if use_poppler:
        info = subprocess.check_output(["pdfinfo", str(path)], text=True)
        n = int(re.search(r"^Pages:\s+(\d+)", info, re.M).group(1))
        m_size = re.search(r"^Page size:\s+([\d.]+)\s+x\s+([\d.]+)\s+pts", info, re.M)
        w, h = (float(m_size.group(1)), float(m_size.group(2))) if m_size else (0.0, 0.0)
        texts = [
            subprocess.check_output(["pdftotext", "-f", str(p), "-l", str(p), str(path), "-"], text=True)
            for p in range(1, n + 1)
        ]
        return n, w, h, texts
    doc = pymupdf_mod.open(str(path))
    n = len(doc)
    rect = doc[0].rect if n else None
    w, h = (rect.width, rect.height) if rect else (0.0, 0.0)
    texts = [page.get_text() for page in doc]
    return n, w, h, texts


for f in pdfs:
    n, w, h, texts = inspect_pdf(f)
    print(f"{f.name}: {n} pages ({w:.1f}x{h:.1f} pt)")

    # Geometry checks: A4 Portrait (~595x842 pt) for Resume/CV, 16:9 Landscape (~960x540 pt) for Portfolios
    if "Resume" in f.name or "_CV_" in f.name:
        if not (585 <= w <= 605 and 832 <= h <= 852):
            errors.append(f"{f.name}: expected A4 portrait (~595x842pt), got {w:.1f}x{h:.1f}pt")
    elif "Portfolio" in f.name:
        if not (950 <= w <= 970 and 530 <= h <= 550):
            errors.append(f"{f.name}: expected 16:9 landscape (~960x540pt), got {w:.1f}x{h:.1f}pt")

    if "Resume" in f.name and n != 1:
        errors.append(f"{f.name}: expected 1 page, got {n}")
    if "_CV_" in f.name and n < 2:
        errors.append(f"{f.name}: expected multi-page CV (>=2), got {n}")
    if "Portfolio" in f.name and n < 8:
        errors.append(f"{f.name}: expected >=8 portfolio pages, got {n}")

    full_text = "\n".join(texts)
    for label, rx in FORBIDDEN:
        if rx.search(full_text):
            errors.append(f"{f.name}: forbidden pattern ({label}) detected")

    for idx, t in enumerate(texts, start=1):
        count = len(re.sub(r"\s+", "", t))
        print(f"  page {idx:2d}: {count:4d} non-whitespace chars")
        if count < 40:
            errors.append(f"{f.name} page {idx}: blank or nearly blank ({count} chars)")
        elif "_CV_" in f.name and count < 280:
            print(f"  REVIEW: sparse CV page {idx} ({count} chars)")

for e in errors:
    print("ERROR:", e)
sys.exit(bool(errors))
