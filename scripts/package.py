"""Build a portable hosting ZIP, including redirects for servers without Jekyll."""

import json
from pathlib import Path
import subprocess
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
subprocess.run(["node", "scripts/build.cjs", "--check"], cwd=root, check=True)
routes = json.loads((root / "data/routes.json").read_text(encoding="utf-8"))
target = root / "dist/Mote-Lala-Ji-hosting.zip"
target.parent.mkdir(exist_ok=True)

files = [root / "data/catalog.js", root / "data/reels.json"]
files.extend(root / route / "index.html" for route in routes.values())
files.extend((root / "products").rglob("*.html"))
files.extend(p for p in (root / "assets").rglob("*") if p.is_file())

temporary = target.with_suffix(".tmp")
with ZipFile(temporary, "w", compression=ZIP_DEFLATED) as archive:
    for file in sorted(files):
        archive.write(file, file.relative_to(root).as_posix())
    redirects = root / "redirects"
    for file in sorted(redirects.rglob("*.html")):
        page = file.read_bytes().split(b"---\n", 2)[2]
        archive.writestr(file.relative_to(redirects).as_posix(), page)

with ZipFile(temporary) as archive:
    failed = archive.testzip()
    if failed:
        raise ValueError("Failed ZIP verification for " + failed)
    print(f"Verified {len(archive.namelist())} files.")
temporary.replace(target)
print(target)
