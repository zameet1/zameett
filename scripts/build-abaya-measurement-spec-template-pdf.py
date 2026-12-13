#!/usr/bin/env python3
"""Build the blank print edition of the Zameett abaya measurement spec."""

from pathlib import Path
import sys

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, landscape
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_OUTPUT = ROOT / "private-resources" / "abaya-measurement-spec-template.pdf"
OUTPUT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else DEFAULT_OUTPUT

BURGUNDY = colors.HexColor("#4A0E2B")
BURGUNDY_DEEP = colors.HexColor("#350920")
GOLD = colors.HexColor("#B98735")
INK = colors.HexColor("#281F24")
MUTED = colors.HexColor("#675B61")
LINE = colors.HexColor("#D8CCC3")
IVORY = colors.HexColor("#FAF7F2")
INPUT = colors.HexColor("#FFF8E8")
WHITE = colors.white

POM_ROWS = [
    ("A01", "Full length from high point shoulder", "High point shoulder to finished hem."),
    ("A02", "Shoulder width", "Back shoulder point to shoulder point."),
    ("A03", "Chest / bust", "Across at agreed underarm level; mark half or full."),
    ("A04", "Sleeve length", "Agreed shoulder or neckline point to sleeve edge."),
    ("A05", "Bicep", "Across sleeve at agreed level; mark half or full."),
    ("A06", "Cuff opening", "Finished opening edge to edge; mark half or full."),
    ("A07", "Neck width", "Across between neck seam points."),
    ("A08", "Front neck drop", "High point shoulder line to lowest front neck point."),
    ("A09", "Back neck drop", "High point shoulder line to lowest back neck point."),
    ("A10", "Hem sweep", "Finished hem edge to edge; mark half or full."),
    ("A11", "Front opening length", "Along opening from agreed start to finished end."),
    ("A12", "Slit height", "Finished hem to top of slit along slit edge."),
    ("A13", "Hood dimensions, where relevant", "Define hood reference points; add separate rows as needed."),
]


def wrap_lines(text, font_name, font_size, max_width):
    """Return line-wrapped text without splitting words."""
    words = text.split()
    lines = []
    current = ""
    for word in words:
        candidate = word if not current else f"{current} {word}"
        if stringWidth(candidate, font_name, font_size) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines or [""]


def draw_wrapped(pdf, text, x, y_top, width, font="Helvetica", size=8, color=INK, leading=None, max_lines=None):
    leading = leading or size * 1.25
    lines = wrap_lines(text, font, size, width)
    if max_lines:
        lines = lines[:max_lines]
    pdf.setFont(font, size)
    pdf.setFillColor(color)
    y = y_top
    for line in lines:
        pdf.drawString(x, y, line)
        y -= leading
    return y


def draw_brand_header(pdf, page_width, page_height, label):
    pdf.setFillColor(BURGUNDY_DEEP)
    pdf.rect(0, page_height - 18, page_width, 18, fill=1, stroke=0)
    pdf.setFillColor(BURGUNDY)
    pdf.setFont("Helvetica-Bold", 18)
    pdf.drawString(32, page_height - 50, "ZAMEETT")
    pdf.setFillColor(GOLD)
    pdf.setFont("Helvetica-Bold", 7)
    pdf.drawRightString(page_width - 32, page_height - 48, label)


def draw_footer(pdf, page_width, page_number):
    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(0.6)
    pdf.line(32, 27, page_width - 32, 27)
    pdf.setFont("Helvetica", 6.5)
    pdf.setFillColor(MUTED)
    pdf.drawString(32, 16, "Zameett Abaya Measurement Specification Template")
    pdf.drawRightString(page_width - 32, 16, f"Page {page_number}")


def field(pdf, x, y_top, width, height, label):
    label_height = 16
    pdf.setFillColor(IVORY)
    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(0.55)
    pdf.rect(x, y_top - height, width, height, fill=1, stroke=1)
    pdf.setFillColor(INPUT)
    pdf.rect(x, y_top - height, width, height - label_height, fill=1, stroke=0)
    pdf.setStrokeColor(LINE)
    pdf.line(x, y_top - label_height, x + width, y_top - label_height)
    pdf.setFillColor(BURGUNDY)
    pdf.setFont("Helvetica-Bold", 6.8)
    pdf.drawString(x + 6, y_top - 11, label)


def table_cell(pdf, x, y_top, width, height, text="", fill=WHITE, font="Helvetica", size=6.8, color=INK, align="left", max_lines=3):
    pdf.setFillColor(fill)
    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(0.45)
    pdf.rect(x, y_top - height, width, height, fill=1, stroke=1)
    if not text:
        return
    lines = wrap_lines(text, font, size, max(width - 8, 1))[:max_lines]
    line_height = size * 1.18
    text_height = len(lines) * line_height
    y = y_top - ((height - text_height) / 2) - size
    pdf.setFont(font, size)
    pdf.setFillColor(color)
    for line in lines:
        if align == "center":
            pdf.drawCentredString(x + width / 2, y, line)
        else:
            pdf.drawString(x + 4, y, line)
        y -= line_height


def draw_details_page(pdf):
    page_width, page_height = A4
    pdf.setPageSize(A4)
    draw_brand_header(pdf, page_width, page_height, "BLANK WORKING TEMPLATE")

    pdf.setFont("Helvetica-Bold", 22)
    pdf.setFillColor(INK)
    pdf.drawString(32, page_height - 88, "Garment details and revision status")
    draw_wrapped(
        pdf,
        "Complete project identifiers before entering measurements. Leave unknown fields blank and confirm every approval in writing.",
        32,
        page_height - 106,
        page_width - 64,
        size=8,
        color=MUTED,
    )

    left = 32
    gap = 8
    column_width = (page_width - 64 - gap) / 2
    field_rows = [
        ("Brand / company", "Style name"),
        ("Style code", "Garment type"),
        ("Collection / season", "Fabric / finish"),
        ("Base size and units", "Sample stage"),
        ("Supplier / factory", "Reference sample"),
        ("Document status", "Revision / version"),
        ("Prepared by", "Reviewed / approved by"),
        ("Issue date", "Approval date"),
    ]
    y = page_height - 128
    for left_label, right_label in field_rows:
        field(pdf, left, y, column_width, 38, left_label)
        field(pdf, left + column_width + gap, y, column_width, 38, right_label)
        y -= 44

    pdf.setFillColor(BURGUNDY)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(left, y - 4, "Revision log")
    y -= 14
    widths = [52, 62, 184, 78, 78, 77]
    headers = ["Revision", "Date", "Change summary", "Prepared by", "Approved by", "Status"]
    x = left
    for width, header in zip(widths, headers):
        table_cell(pdf, x, y, width, 22, header, fill=BURGUNDY_DEEP, font="Helvetica-Bold", size=6.4, color=WHITE, align="center")
        x += width
    y -= 22
    for _ in range(4):
        x = left
        for width in widths:
            table_cell(pdf, x, y, width, 26, fill=INPUT)
            x += width
        y -= 26

    y -= 8
    pdf.setFillColor(BURGUNDY)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(left, y, "Short instructions")
    y -= 15
    instructions = [
        "Confirm the measuring points, units and whether width figures are half or full measurements.",
        "Enter only approved finished-garment values for the sizes included in this style.",
        "Set tolerances only after fabric, construction, fit and production capability are reviewed.",
        "Measure samples by the same method, record changes in the revision log and separate superseded files.",
    ]
    for instruction in instructions:
        pdf.setFillColor(GOLD)
        pdf.circle(left + 3, y + 2, 1.5, fill=1, stroke=0)
        y = draw_wrapped(pdf, instruction, left + 12, y + 5, page_width - 76, size=7.4, color=INK, leading=9.5) - 3

    pdf.setFillColor(IVORY)
    pdf.setStrokeColor(LINE)
    pdf.rect(left, 47, page_width - 64, 35, fill=1, stroke=1)
    draw_wrapped(
        pdf,
        "This template supports specification and sample review. It is not a sewing pattern, a grading service or production approval by itself.",
        left + 8,
        69,
        page_width - 80,
        font="Helvetica-Bold",
        size=7.2,
        color=BURGUNDY,
        leading=9,
    )
    draw_footer(pdf, page_width, 1)
    pdf.showPage()


def draw_measurement_page(pdf):
    page_width, page_height = landscape(A4)
    pdf.setPageSize((page_width, page_height))
    draw_brand_header(pdf, page_width, page_height, "ABAYA MEASUREMENT SPECIFICATION")

    pdf.setFont("Helvetica-Bold", 20)
    pdf.setFillColor(INK)
    pdf.drawString(28, page_height - 78, "Measurement specification")
    draw_wrapped(
        pdf,
        "Enter project-approved values only. Grading increments and tolerances are product-, fabric- and fit-specific; do not copy generic values.",
        28,
        page_height - 96,
        page_width - 56,
        size=7.5,
        color=MUTED,
    )

    headers = ["POM", "Point of measure", "How to measure", "Size 1", "Size 2", "Size 3", "Size 4", "Size 5", "Size 6", "Tolerance (+/-)", "Notes"]
    widths = [34, 116, 202, 32, 32, 32, 32, 32, 32, 58, 154]
    x_start = 28
    y = page_height - 116
    x = x_start
    for width, header in zip(widths, headers):
        table_cell(pdf, x, y, width, 26, header, fill=BURGUNDY_DEEP, font="Helvetica-Bold", size=6.2, color=WHITE, align="center", max_lines=2)
        x += width
    y -= 26

    row_height = 26
    for code, name, method in POM_ROWS:
        values = [code, name, method, "", "", "", "", "", "", "", ""]
        fills = [IVORY, WHITE, WHITE, INPUT, INPUT, INPUT, INPUT, INPUT, INPUT, INPUT, INPUT]
        fonts = ["Helvetica-Bold", "Helvetica", "Helvetica", "Helvetica", "Helvetica", "Helvetica", "Helvetica", "Helvetica", "Helvetica", "Helvetica", "Helvetica"]
        colors_ = [BURGUNDY, INK, INK, INK, INK, INK, INK, INK, INK, INK, INK]
        aligns = ["center", "left", "left", "center", "center", "center", "center", "center", "center", "center", "left"]
        x = x_start
        for width, value, fill, font, color, align in zip(widths, values, fills, fonts, colors_, aligns):
            table_cell(pdf, x, y, width, row_height, value, fill=fill, font=font, size=5.8, color=color, align=align, max_lines=3)
            x += width
        y -= row_height

    # Extra blank rows allow a project-specific point without inventing a value.
    for _ in range(2):
        x = x_start
        values = ["ADD", "", "", "", "", "", "", "", "", "", ""]
        for index, (width, value) in enumerate(zip(widths, values)):
            table_cell(
                pdf,
                x,
                y,
                width,
                23,
                value,
                fill=IVORY if index == 0 else INPUT,
                font="Helvetica-Bold" if index == 0 else "Helvetica",
                size=5.8,
                color=BURGUNDY if index == 0 else INK,
                align="center" if index == 0 else "left",
            )
            x += width
        y -= 23

    draw_footer(pdf, page_width, 2)
    pdf.showPage()


def build_pdf():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    pdf = canvas.Canvas(str(OUTPUT), pagesize=A4, pageCompression=1, invariant=1)
    pdf.setTitle("Zameett Abaya Measurement Specification Template")
    pdf.setAuthor("Zameett")
    pdf.setSubject("Blank editable and printable abaya measurement specification template")
    pdf.setKeywords("abaya measurement spec, abaya size chart template, modest wear tech pack, garment specification")
    draw_details_page(pdf)
    draw_measurement_page(pdf)
    pdf.save()


if __name__ == "__main__":
    build_pdf()
    print(OUTPUT)
