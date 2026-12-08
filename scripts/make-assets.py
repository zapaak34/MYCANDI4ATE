#!/usr/bin/env python3
"""Génère les visuels et PDF de démonstration (aucune dépendance hors Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "site" / "public"
MEDIA = PUBLIC / "media"
PUBLIC.mkdir(parents=True, exist_ok=True)
MEDIA.mkdir(parents=True, exist_ok=True)

BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
GREEN = (34, 197, 94)
ORANGE = (249, 115, 22)
BG = (10, 20, 16)
TEXT = (243, 250, 245)
MUTED = (156, 181, 165)


def font(path, size):
    return ImageFont.truetype(path, size)


def og():
    img = Image.new("RGB", (1200, 630), BG)
    d = ImageDraw.Draw(img)
    for x in range(0, 1200, 60):
        d.line([(x, 0), (x - 300, 630)], fill=(14, 30, 22), width=1)
    d.rectangle([0, 0, 14, 630], fill=GREEN)
    d.text((70, 120), "ÉLECTIONS · CIRCONSCRIPTION 3", font=font(BOLD, 28), fill=ORANGE)
    d.text((70, 180), "Camille Martin", font=font(BOLD, 96), fill=TEXT)
    d.text((70, 300), "Une campagne de terrain,", font=font(REG, 46), fill=MUTED)
    d.text((70, 360), "des engagements clairs.", font=font(REG, 46), fill=MUTED)
    d.rounded_rectangle([70, 470, 420, 540], radius=35, fill=GREEN)
    d.text((110, 488), "Programme · Agenda", font=font(BOLD, 30), fill=(7, 18, 12))
    img.save(PUBLIC / "og.png", optimize=True)


def portrait():
    img = Image.new("RGB", (800, 1000), (18, 32, 25))
    d = ImageDraw.Draw(img)
    d.ellipse([250, 140, 550, 440], fill=(34, 197, 94))
    d.ellipse([200, 300, 600, 720], fill=(249, 115, 22))
    d.rectangle([0, 820, 800, 1000], fill=BG)
    d.text((60, 850), "Portrait fictif — démonstration", font=font(BOLD, 30), fill=TEXT)
    img.save(MEDIA / "portrait.jpg", quality=88)


def _pdf_escape(text: str) -> bytes:
    raw = text.encode("cp1252", "replace")
    return raw.replace(b"\\", b"\\\\").replace(b"(", b"\\(").replace(b")", b"\\)")


def make_pdf(path: Path, title: str, lines: list[tuple[str, int, bool]]):
    pages = []
    page_lines: list[tuple[str, int, bool, int]] = []
    y = 770
    for text, size, bold in lines:
        step = size + 14
        if y < 80:
            pages.append(page_lines)
            page_lines, y = [], 770
        page_lines.append((text, size, bold, y))
        y -= step
    pages.append(page_lines)

    objects: list[bytes] = []

    def add(obj: bytes) -> int:
        objects.append(obj)
        return len(objects)

    font_reg = add(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
    font_bold = add(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")

    page_ids: list[int | None] = []
    content_ids = []
    for page in pages:
        ops = []
        for text, size, bold, y in page:
            ops.append(b"BT /F%d %d Tf 60 %d Td (" % (2 if bold else 1, size, y) + _pdf_escape(text) + b") Tj ET")
        content = b"\n".join(ops)
        content_ids.append(add(b"<< /Length %d >>\nstream\n" % len(content) + content + b"\nendstream"))
        page_ids.append(None)

    pages_id = len(objects) + len(pages) + 1
    for i, content_id in enumerate(content_ids):
        page_ids[i] = add(
            b"<< /Type /Page /Parent %d 0 R /MediaBox [0 0 595 842] " % pages_id
            + b"/Resources << /Font << /F1 %d 0 R /F2 %d 0 R >> >> " % (font_reg, font_bold)
            + b"/Contents %d 0 R >>" % content_id
        )
    kids = b" ".join(b"%d 0 R" % pid for pid in page_ids)
    pages_obj_id = add(b"<< /Type /Pages /Kids [" + kids + b"] /Count %d >>" % len(page_ids))
    assert pages_obj_id == pages_id, (pages_obj_id, pages_id)
    catalog_id = add(b"<< /Type /Catalog /Pages %d 0 R >>" % pages_id)
    info_id = add(b"<< /Title (" + _pdf_escape(title) + b") /Producer (MON_CANDIDAT assets) >>")

    out = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for index, obj in enumerate(objects, start=1):
        offsets.append(len(out))
        out += b"%d 0 obj\n" % index + obj + b"\nendobj\n"
    xref = len(out)
    out += b"xref\n0 %d\n" % (len(objects) + 1)
    out += b"0000000000 65535 f \n"
    for offset in offsets[1:]:
        out += b"%010d 00000 n \n" % offset
    out += b"trailer\n<< /Size %d /Root %d 0 R /Info %d 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (
        len(objects) + 1,
        catalog_id,
        info_id,
        xref,
    )
    path.write_bytes(out)


def programme_pdf():
    lines = [
        ("Programme — Camille Martin", 24, True),
        ("Document de démonstration · utilisation interne", 11, False),
        ("", 10, False),
        ("Pouvoir d'achat et travail", 16, True),
        ("- Revaloriser les salaires les plus bas.", 12, False),
        ("- Encadrer les loyers dans les zones tendues.", 12, False),
        ("- Soutenir les petites entreprises locales.", 12, False),
        ("", 10, False),
        ("Sante et solidarite", 16, True),
        ("- Rouvrir des maisons de sante dans chaque canton.", 12, False),
        ("- Garantir un rendez-vous medical sous 7 jours.", 12, False),
        ("- Renforcer l'accompagnement des personnes agees isolees.", 12, False),
        ("", 10, False),
        ("Ecologie du quotidien", 16, True),
        ("- Plan velo securise et transports collectifs de proximite.", 12, False),
        ("- Renovation energetique aidee des logements modestes.", 12, False),
        ("- Zero artificialisation nette des terres agricoles.", 12, False),
        ("", 10, False),
        ("Education et jeunesse", 16, True),
        ("- Priorite a l'ecole primaire et aux AESH.", 12, False),
        ("- Bourses locales pour les etudiants du territoire.", 12, False),
        ("- Maisons des jeunes et espaces de coworking rural.", 12, False),
    ]
    make_pdf(PUBLIC / "programme.pdf", "Programme de campagne", lines)


def press_pdfs():
    make_pdf(PUBLIC / "dossier-presse.pdf", "Dossier de presse", [
        ("Dossier de presse — Camille Martin", 24, True),
        ("Contact presse : presse@moncandidat.fr", 12, False),
        ("", 10, False),
        ("Biographie fictive de demonstration.", 12, False),
        ("Le dossier complet est disponible sur demande.", 12, False),
    ])
    make_pdf(PUBLIC / "press-kit.pdf", "Press kit", [
        ("Press kit — Camille Martin", 24, True),
        ("Press contact: presse@moncandidat.fr", 12, False),
        ("", 10, False),
        ("Fictional demonstration biography.", 12, False),
        ("Full press kit available on request.", 12, False),
    ])


if __name__ == "__main__":
    og()
    portrait()
    programme_pdf()
    press_pdfs()
    print("assets generated")
