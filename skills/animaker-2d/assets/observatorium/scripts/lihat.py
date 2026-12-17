import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw

file = Path("src/waktu.json")
times = json.loads(file.read_text(encoding="utf8"))
rows = [
    r
    for r in times
    if (not sys.argv[1:] or any(r["id"].startswith(x) for x in sys.argv[1:]))
    and Path("out/stills/" + r["id"] + ".png").exists()
]
w, h = 320, 180
sheet = Image.new("RGB", (w * 4, (h + 20) * ((len(rows) + 3) // 4)), "#171c30")
for j, r in enumerate(rows):
    image = Image.open("out/stills/" + r["id"] + ".png")
    x, y = (j % 4) * w, (j // 4) * (h + 20)
    sheet.paste(image.resize((w, h)), (x, y))
    ImageDraw.Draw(sheet).text(
        (x + 7, y + h + 2),
        r["id"] + "   " + str(round(r["start"] / 60, 2)) + "s",
        fill="white",
    )
sheet.save("out/periksa.jpg", quality=92)
