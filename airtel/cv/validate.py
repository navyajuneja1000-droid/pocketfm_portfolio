import sys, pymupdf
d = pymupdf.open(sys.argv[1]); print("pages:", len(d))
rows = {}
for pg in d:
  for b in pg.get_text("dict")["blocks"]:
    for l in b.get("lines", []):
      for s in l["spans"]:
        if not s["text"].strip(): continue
        key = (pg.number, round(s["bbox"][1]))
        rows.setdefault(key, []).append((s["bbox"][0], s["bbox"][2], s["text"]))
issues = 0
for (pn, y), spans in sorted(rows.items()):
  spans.sort()
  body = [s for s in spans if 90 < s[0] < 500]; rightside = [s for s in spans if s[0] >= 500 and not any(b[0] < s[0] < b[1] for b in body)]
  txt = "".join(s[2] for s in spans if s[0] > 90)
  maxx = max([s[1] for s in body] or [0]); rx = min([s[0] for s in rightside] or [999])
  flag = ""
  if body and rightside and maxx > rx - 6: flag += " OVERLAP"; issues += 1
  if maxx > 576.5: flag += " PAST-MARGIN"; issues += 1
  print(f"p{pn} y{y:4d} x{spans[0][0]:5.1f}-{maxx:5.1f} r{rx:5.1f}{flag} | {''.join(s[2] for s in spans)[:150]}")
print("geometry issues:", issues)
