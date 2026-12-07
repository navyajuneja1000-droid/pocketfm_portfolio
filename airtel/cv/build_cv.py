"""Builds Navya Juneja's Airtel Digital PM (AI/ML) CV as DOCX, in the master CV's layout.
Markup: **bold** inside any run. Base style per paragraph: regular or italic."""
import re, sys
from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT, WD_COLOR_INDEX, WD_LINE_SPACING
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

FONT, SIZE, LINE = "Calibri", Pt(9), Pt(9.75)
LABEL_W, BODY_W = Pt(62.05), Pt(477.95)
BLUE = RGBColor(0x11, 0x55, 0xCC)
PORTFOLIO = "https://personalportfolio-lilac-tau.vercel.app/"

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Pt(612), Pt(792)
sec.left_margin = sec.right_margin = Pt(36)
sec.top_margin, sec.bottom_margin = Pt(22), Pt(12)
sec.header_distance = sec.footer_distance = Pt(0)
st = doc.styles["Normal"]
st.font.name, st.font.size = FONT, SIZE
rpr = st.element.get_or_add_rPr()
rf = rpr.find(qn("w:rFonts"))
if rf is None:
    rf = OxmlElement("w:rFonts"); rpr.append(rf)
for a in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
    rf.set(qn(a), FONT)
pf = st.paragraph_format
pf.space_before = pf.space_after = Pt(0)
pf.line_spacing_rule, pf.line_spacing = WD_LINE_SPACING.EXACTLY, LINE
doc.core_properties.title = "Navya Juneja"
doc.core_properties.author = "Navya Juneja"
doc.core_properties.subject = "Product Manager – AI/ML · Airtel Digital"
doc.core_properties.keywords = ""
doc.core_properties.comments = ""

def para(container, before=0, align=None, tab=True):
    p = container.add_paragraph()
    p.paragraph_format.space_before = Pt(before)
    if align: p.alignment = align
    if tab:
        p.paragraph_format.tab_stops.add_tab_stop(BODY_W, WD_TAB_ALIGNMENT.RIGHT)
    return p

def runs(p, text, italic=False, underline=False, color=None):
    for i, part in enumerate(re.split(r"\*\*", text)):
        if not part: continue
        r = p.add_run(part)
        r.bold = (i % 2 == 1); r.italic = italic; r.underline = underline
        if color: r.font.color.rgb = color
    return p

def link(p, url, text, bold=False):
    rid = p.part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)
    h = OxmlElement("w:hyperlink"); h.set(qn("r:id"), rid)
    r = OxmlElement("w:r"); rp = OxmlElement("w:rPr")
    c = OxmlElement("w:color"); c.set(qn("w:val"), "1155CC"); rp.append(c)
    if bold: rp.append(OxmlElement("w:b"))
    u = OxmlElement("w:u"); u.set(qn("w:val"), "single"); rp.append(u)
    r.append(rp); t = OxmlElement("w:t"); t.text = text; t.set(qn("xml:space"), "preserve"); r.append(t)
    h.append(r); p._p.append(h)

def right(p, text, bold=False):
    if not text: return
    r = p.add_run("\t" + text); r.bold = bold

# ---------- header ----------
p = para(doc, align=WD_ALIGN_PARAGRAPH.CENTER, tab=False); p.add_run("NAVYA JUNEJA").bold = True
p = para(doc, align=WD_ALIGN_PARAGRAPH.CENTER, tab=False)
link(p, "mailto:navya.juneja2027@mastersunion.org", "navya.juneja2027@mastersunion.org")
p.add_run(" | +91 8556817288 | ")
link(p, "https://www.linkedin.com/in/junejanavya", "www.linkedin.com/in/junejanavya")
p.add_run(" | ")
link(p, PORTFOLIO, "personalportfolio-lilac-tau.vercel.app")

para(doc, tab=False).paragraph_format.line_spacing = Pt(2)  # breathing room under the contact line
# ---------- body table ----------
tbl = doc.add_table(rows=0, cols=2)
tbl.alignment = WD_TABLE_ALIGNMENT.LEFT
tbl.autofit = False
tblPr = tbl._tbl.tblPr
lay = OxmlElement("w:tblLayout"); lay.set(qn("w:type"), "fixed"); tblPr.append(lay)
mar = OxmlElement("w:tblCellMar")
for side in ("top", "left", "bottom", "right"):
    e = OxmlElement(f"w:{side}"); e.set(qn("w:w"), "0"); e.set(qn("w:type"), "dxa"); mar.append(e)
tblPr.append(mar)
tw = OxmlElement("w:tblW"); tw.set(qn("w:w"), str(int((62.05+477.95)*20))); tw.set(qn("w:type"), "dxa")
for old in tblPr.findall(qn("w:tblW")): tblPr.remove(old)
tblPr.append(tw)
grid = tbl._tbl.tblGrid
for gc, w in zip(grid.findall(qn("w:gridCol")), (62.05, 477.95)): gc.set(qn("w:w"), str(int(w*20)))
ind = OxmlElement("w:tblInd"); ind.set(qn("w:w"), "0"); ind.set(qn("w:type"), "dxa"); tblPr.append(ind)

def section(label, before):
    row = tbl.add_row()
    a, b = row.cells
    a.width, b.width = LABEL_W, BODY_W
    for c in (a, b): c._tc.remove(c.paragraphs[0]._p)
    words = label.split(" ")
    lines = [" ".join(words)] if label not in ("Professional Summary",) else words
    for i, w in enumerate(lines):
        lp = para(a, before if i == 0 else 0, tab=False)
        r = lp.add_run(w); r.bold = True; r.font.highlight_color = WD_COLOR_INDEX.YELLOW
    return b, before

class Body:
    def __init__(self, cell, before): self.c, self.first = cell, before
    def p(self, before):
        if self.first is not None: before, self.first = self.first, None
        return para(self.c, before)
    def line(self, text, r=None, rbold=False, before=0, italic=False, underline=False):
        p = self.p(before); runs(p, text, italic, underline); right(p, r, rbold); return p
    def bullet(self, text, r=None, before=0, rbold=None):
        # locations on the right are bold, dates regular (as in the master CV)
        if rbold is None: rbold = not (r and r[0].isdigit())
        p = self.p(before); p.add_run("• "); runs(p, text); right(p, r, rbold); return p
    def sub(self, text, r=None, before=3):
        return self.line(text, r, True, before, italic=True, underline=True)
    def head(self, parts, r=None, before=0, url=None):
        """parts: list of (text, style) with style in b|bi; joined by ' | '."""
        p = self.p(before)
        for i, (t, s) in enumerate(parts):
            if i:
                p.add_run(" "); p.add_run("|").bold = True; p.add_run(" ")
            if i == 0 and url: link(p, url, t, bold=True)
            else:
                rr = p.add_run(t); rr.bold = True; rr.italic = (s == "bi")
        right(p, r); return p

S_GAP, E_GAP, ROLE_GAP = 6, 4, 7
import content
content.render(section, Body, S_GAP, E_GAP, ROLE_GAP)

# keep table rows from splitting oddly
for row in tbl.rows:
    trPr = row._tr.get_or_add_trPr()
    cs = OxmlElement("w:cantSplit"); trPr.append(cs)
doc.save(sys.argv[1] if len(sys.argv) > 1 else "Navya_Juneja_CV_Airtel_PM_AIML.docx")
print("saved")
