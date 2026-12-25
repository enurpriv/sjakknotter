"""Velger ut 12 000 nøtter fra Lichess (lichess_db_puzzle.csv på standard inn) og lager notter.js.
Bruk:  zstd -dc lichess_db_puzzle.csv.zst | python3 velg_notter.py notter.js"""
import csv, random, sys

PER, BUNKER = 200, 12
random.seed(2026)
KODER = [("doubleCheck", "d"), ("smotheredMate", "v"), ("backRankMate", "k"), ("discoveredAttack", "a"), ("fork", "g"), ("skewer", "s"),
         ("pin", "b"), ("deflection", "l"), ("attraction", "t"), ("trappedPiece", "f"), ("sacrifice", "o"), ("hangingPiece", "h"),
         ("quietMove", "r"), ("promotion", "p")]

def kategori(r, tema, trekk):
    """Kategori 1-5 ut fra vanskegrad, tema og antall egne trekk."""
    matt = next((n for n in range(1, 6) if f"mateIn{n}" in tema), 0)
    if matt == 1 and 400 <= r <= 1100: return 1
    if matt == 2 and 700 <= r <= 1300 or not matt and trekk <= 2 and 700 <= r <= 1250: return 2
    if matt == 3 and 1100 <= r <= 1700 or not matt and 2 <= trekk <= 3 and 1300 <= r <= 1650: return 3
    if 1700 < r <= 2000 and trekk >= 2: return 4
    if 2050 <= r <= 2500 and trekk >= 2: return 5
    return 0

# Trekker et tilfeldig utvalg per kategori og vanskegrad-trinn (50 poeng), halvt matt og halvt taktikk der begge finnes
bøtter, sett = {}, {}
MAKS = 1500
for rad in csv.DictReader(sys.stdin):
    r = int(rad["Rating"])
    if int(rad["Popularity"]) < 90 or int(rad["NbPlays"]) < 500 or int(rad["RatingDeviation"]) > 90: continue
    tema = set(rad["Themes"].split()); trekk = rad["Moves"].split()
    k = kategori(r, tema, len(trekk) // 2)
    if not k: continue
    matt = any(t.startswith("mateIn") for t in tema)
    n = (k, matt, r // 50); sett[n] = sett.get(n, 0) + 1
    b = bøtter.setdefault(n, [])
    koder = ("M" if matt else "u" if "equality" in tema else "") + "".join(c for t, c in KODER if t in tema)
    linje = (r, " ".join(rad["FEN"].split()[:4]) + "|" + rad["Moves"] + "|" + rad["Rating"] + "|" + koder)
    if len(b) < MAKS: b.append(linje)
    elif (j := random.randrange(sett[n])) < MAKS: b[j] = linje

ut, brukt = [], set()
for k in range(1, 6):
    valgt = []
    grupper = [[bøtter[n] for n in sorted(bøtter) if n[0] == k and n[1] == m] for m in (True, False)]
    grupper = [g for g in grupper if g]
    for g in grupper:
        for b in g: random.shuffle(b)
        mål, i, del_ = PER * BUNKER // len(grupper), 0, []
        while len(del_) < mål and any(g):
            if g[i % len(g)]:
                l = g[i % len(g)].pop(); stilling = l[1].split("|")[0]
                if stilling not in brukt: brukt.add(stilling); del_.append(l)   # aldri samme stilling to ganger
            i += 1
        valgt += del_
    assert len(valgt) == PER * BUNKER, (k, len(valgt))
    random.shuffle(valgt)
    for p in range(BUNKER):   # hver månedsbunke går fra lett til vanskelig
        ut_p = sorted(valgt[p * PER:(p + 1) * PER]); ut.append((k, [l for _, l in ut_p]))
with open(sys.argv[1], "w", encoding="utf-8") as f:
    f.write("// 12 000 nøtter fra Lichess (CC0, database.lichess.org). Én linje per nøtt: stilling|trekk|vanskegrad|tema\nwindow.NOTTER=[\n")
    for k in range(1, 6): f.write("`" + "\n".join(l for q, b in ut if q == k for l in b) + "`,\n")
    f.write("];\n")
