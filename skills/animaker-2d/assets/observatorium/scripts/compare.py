import difflib
import json
import re
import sys
from pathlib import Path


def norm(t):
    return re.sub("[^a-z0-9]", "", t.lower())


data = json.loads(
    Path(sys.argv[1] if sys.argv[1:] else "out/ucapan.json").read_text(encoding="utf8")
)
for r in data["lines"]:
    a, b = r["spoken"], r["asr"]
    score = difflib.SequenceMatcher(None, norm(a), norm(b)).ratio()
    if score < 0.94 or r["collapsedWords"] or re.search(r"\d", b):
        print(r["id"], round(score, 2), r["collapsedWords"], b)
print(len(data["lines"]))
