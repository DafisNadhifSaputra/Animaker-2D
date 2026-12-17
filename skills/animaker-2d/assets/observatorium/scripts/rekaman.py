"""Cegah percampuran profil dan pemakaian WAV berbeda setelah alignment."""

import hashlib
import json
from pathlib import Path


def read(path):
    return json.loads(Path(path).read_text(encoding="utf8"))


def fingerprint(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def profiles(folder):
    found = {}
    for p in sorted(Path(folder).glob("catatan-*.json")):
        m = read(p)
        values = tuple(
            m[key] for key in ("model", "revision", "referenceSha256", "guideSha256")
        )
        for r in m["takes"]:
            if r["id"] in found:
                raise ValueError("Ada dua catatan untuk " + r["id"])
            found[r["id"]] = values
    if len(set(found.values())) > 1:
        raise ValueError("Acuan atau checkpoint berubah di tengah episode")
    return found


def check(folder, rows):
    root = Path(folder)
    ids = profiles(root)
    if ids and set(ids) != set(rows):
        raise ValueError("Cakupan catatan sintesis berbeda dari naskah")
    for key, row in rows.items():
        file = root / (key + ".wav")
        if row.get("wavSha256") and fingerprint(file) != row["wavSha256"]:
            raise ValueError("WAV berubah sejak penyelarasan " + key)


if __name__ == "__main__":
    import tempfile

    with tempfile.TemporaryDirectory() as d:
        folder = Path(d)

        def record(n, reference):
            m = dict(
                model="tes",
                revision="tes",
                referenceSha256=reference,
                guideSha256="tetap",
                takes=[dict(id=n)],
            )
            (folder / ("catatan-" + n + ".json")).write_text(json.dumps(m))

        record("a", "sama")
        record("b", "sama")
        assert len(profiles(folder)) == 2
        record("b", "berbeda")
        try:
            profiles(folder)
        except ValueError:
            pass
        else:
            raise AssertionError("Dua profil lolos")
        record("b", "sama")
        (folder / "a.wav").write_bytes(b"lama")
        try:
            check(folder, {"a": {"wavSha256": "baru"}, "b": {}})
        except ValueError:
            pass
        else:
            raise AssertionError("Rekaman usang lolos")
    print("Lulus untuk profil berbeda dan WAV yang berubah.")
