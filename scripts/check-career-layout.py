"""Report PDF page density and detect unexpected page counts or blank pages.
Visual QA and semantic heading continuity remain manual review requirements.
"""
import pathlib, subprocess, sys, re
root = pathlib.Path(sys.argv[1])
errors = []
for f in sorted(root.glob("*.pdf")):
    if "ProductTech" in f.name:
        continue
    info = subprocess.check_output(["pdfinfo", str(f)], text=True)
    n = int(re.search(r"^Pages:\s+(\d+)", info, re.M).group(1))
    print(f"{f.name}: {n} pages")
    if "Resume" in f.name and n != 1:
        errors.append(f"{f.name}: expected one page")
    if "_Portfolio_" in f.name and n != 12:
        errors.append(f"{f.name}: expected twelve pages")
    for p in range(1, n+1):
        t = subprocess.check_output(["pdftotext", "-f", str(p), "-l", str(p), str(f), "-"], text=True)
        count = len(re.sub(r"\s+", "", t))
        print(f"  page {p}: {count} non-whitespace characters")
        if count < 30:
            errors.append(f"{f.name} page {p}: nearly blank")
        elif "CV" in f.name and count < 350:
            print("  REVIEW: sparse CV page")
for e in errors:
    print("ERROR:", e)
sys.exit(bool(errors))
