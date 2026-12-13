#!/usr/bin/env node

/**
 * Build the editable XLSX and print PDF sources for the ungated abaya
 * measurement specification resource.
 *
 * The workbook is intentionally blank: it supplies standard point names,
 * measuring methods and workflow guidance, but never supplies garment values,
 * grading increments or tolerances. Those inputs must come from the approved
 * garment, sample and project brief.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "..");
const OUTPUT_DIR = path.join(ROOT, "private-resources");
const XLSX_OUTPUT = path.join(OUTPUT_DIR, "abaya-measurement-spec-template.xlsx");
const PDF_OUTPUT = path.join(OUTPUT_DIR, "abaya-measurement-spec-template.pdf");
const PREVIEW_DIR =
  process.env.ZAMEETT_RESOURCE_PREVIEW_DIR ||
  path.join(os.tmpdir(), "zameett-abaya-measurement-spec-preview");

const BUNDLED_NODE_MODULES =
  process.env.CODEX_BUNDLED_NODE_MODULES ||
  "/Users/ahadmubashir/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules";
const BUNDLED_PYTHON =
  process.env.CODEX_BUNDLED_PYTHON ||
  "/Users/ahadmubashir/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3";
const SPREADSHEET_TOOLS_DIR =
  process.env.CODEX_SPREADSHEET_TOOLS_DIR ||
  "/Users/ahadmubashir/.codex/plugins/cache/openai-primary-runtime/spreadsheets/26.1210.11222/skills/spreadsheets/container_tools";

const FONT = "Helvetica Neue";
const COLORS = {
  burgundy: "#4A0E2B",
  burgundyDeep: "#350920",
  gold: "#B98735",
  ink: "#281F24",
  muted: "#675B61",
  line: "#D8CCC3",
  ivory: "#FAF7F2",
  input: "#FFF8E8",
  white: "#FFFFFF",
};

const pointsOfMeasure = [
  ["A01", "Full length from high point shoulder", "Measure from the high point shoulder, following the garment to the finished hem."],
  ["A02", "Shoulder width", "Measure straight across the back from shoulder point to shoulder point."],
  ["A03", "Chest / bust", "Measure straight across the garment at the agreed underarm level; record whether the figure is half or full."],
  ["A04", "Sleeve length", "Measure from the agreed shoulder or neckline reference point to the finished sleeve edge."],
  ["A05", "Bicep", "Measure across the sleeve at the agreed level below the armhole; record whether the figure is half or full."],
  ["A06", "Cuff opening", "Measure the finished cuff opening edge to edge; record whether the figure is half or full."],
  ["A07", "Neck width", "Measure straight across between the neck seam points."],
  ["A08", "Front neck drop", "Measure vertically from the high point shoulder line to the lowest front neckline point."],
  ["A09", "Back neck drop", "Measure vertically from the high point shoulder line to the lowest back neckline point."],
  ["A10", "Hem sweep", "Measure the finished hem edge from side to side; record whether the figure is half or full."],
  ["A11", "Front opening length", "Measure along the front opening between the agreed start and finished end points."],
  ["A12", "Slit height", "Measure from the finished hem to the top of the slit along the slit edge."],
  ["A13", "Hood dimensions, where relevant", "Define the hood reference points first, then record each required height, width or opening as a separate row."],
];

async function loadArtifactTool() {
  try {
    return await import("@oai/artifact-tool");
  } catch (error) {
    const fallback = path.join(
      BUNDLED_NODE_MODULES,
      "@oai",
      "artifact-tool",
      "dist",
      "artifact_tool.mjs",
    );
    if (!fs.existsSync(fallback)) {
      throw new Error(
        `@oai/artifact-tool is unavailable. Install it or set CODEX_BUNDLED_NODE_MODULES. Original error: ${error.message}`,
      );
    }
    return import(pathToFileURL(fallback).href);
  }
}

function run(command, args, label) {
  const result = spawnSync(command, args, { cwd: ROOT, stdio: "inherit" });
  if (result.error) {
    throw new Error(`${label} could not start: ${result.error.message}`);
  }
  if (result.status !== 0) {
    throw new Error(`${label} failed with exit code ${result.status}`);
  }
}

function setColumnWidths(sheet, widths, lastRow) {
  for (const [column, width] of Object.entries(widths)) {
    sheet.getRange(`${column}1:${column}${lastRow}`).format.columnWidth = width;
  }
}

function styleSheetBase(sheet, usedRange) {
  const lastRow = Number(usedRange.match(/\d+$/)?.[0] || 40);
  sheet.showGridLines = false;
  sheet.getRange(usedRange).format.font = {
    name: FONT,
    size: 10,
    color: COLORS.ink,
  };
  sheet.getRange(usedRange).format.verticalAlignment = "center";
  sheet.getRange(`A1:A${lastRow}`).format.columnWidth = 2.83203125;
  sheet.getRange(`A1:A${lastRow}`).format.fill = COLORS.white;
  sheet.getRange("A1:L1").format.rowHeight = 6;
}

function styleTitle(sheet, title, tabName, lastColumn) {
  sheet.mergeCells(`B2:${lastColumn}2`);
  sheet.getRange("B2").values = [[title]];
  sheet.getRange(`B2:${lastColumn}2`).format = {
    fill: COLORS.white,
    font: { name: FONT, size: 14, bold: true, color: COLORS.burgundy },
    verticalAlignment: "center",
    borders: { bottom: { style: "thin", color: COLORS.gold } },
  };
  sheet.getRange(`B2:${lastColumn}2`).format.rowHeight = 27;

  sheet.mergeCells(`B3:${lastColumn}3`);
  sheet.getRange("B3").values = [[tabName]];
  sheet.getRange(`B3:${lastColumn}3`).format = {
    font: { name: FONT, size: 9, bold: true, color: COLORS.gold },
    verticalAlignment: "center",
  };
  sheet.getRange(`B3:${lastColumn}3`).format.rowHeight = 18;
}

function styleSectionHeader(sheet, range, label) {
  const cell = range.split(":")[0];
  sheet.getRange(cell).values = [[label]];
  sheet.getRange(range).format = {
    fill: COLORS.burgundy,
    font: { name: FONT, size: 10, bold: true, color: COLORS.white },
    verticalAlignment: "center",
    borders: { preset: "outside", style: "thin" },
  };
}

function buildMeasurementSheet(workbook) {
  const sheet = workbook.worksheets.add("Measurement Spec");
  styleSheetBase(sheet, "A1:L28");
  setColumnWidths(sheet, {
    B: 9,
    C: 27,
    D: 46,
    E: 8.5,
    F: 8.5,
    G: 8.5,
    H: 8.5,
    I: 8.5,
    J: 8.5,
    K: 13,
    L: 24,
  }, 28);
  styleTitle(sheet, "Abaya measurement specification", "Measurement Spec", "L");

  sheet.mergeCells("B5:L5");
  sheet.getRange("B5").values = [[
    "Enter only approved finished-garment measurements. Keep size values and tolerances blank until the measuring method, units and sample stage are confirmed.",
  ]];
  sheet.getRange("B5:L5").format = {
    fill: COLORS.ivory,
    font: { name: FONT, size: 9, color: COLORS.muted, italic: true },
    wrapText: true,
    borders: { preset: "outside", style: "thin" },
    verticalAlignment: "center",
  };
  sheet.getRange("B5:L5").format.rowHeight = 34;

  const headers = [
    "POM",
    "Point of measure",
    "How to measure",
    "Size 1",
    "Size 2",
    "Size 3",
    "Size 4",
    "Size 5",
    "Size 6",
    "Tolerance (+/-)",
    "Notes",
  ];
  sheet.getRange("B7:L7").values = [headers];
  sheet.getRange("B7:L7").format = {
    fill: COLORS.burgundyDeep,
    font: { name: FONT, size: 9, bold: true, color: COLORS.white },
    wrapText: true,
    horizontalAlignment: "center",
    verticalAlignment: "center",
    borders: { preset: "all", style: "thin" },
  };
  sheet.getRange("B7:L7").format.rowHeight = 30;

  const rows = pointsOfMeasure.map(([code, name, method]) => [
    code,
    name,
    method,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
  ]);
  sheet.getRange(`B8:L${7 + rows.length}`).values = rows;
  sheet.getRange(`B8:L${7 + rows.length}`).format = {
    font: { name: FONT, size: 9, color: COLORS.ink },
    wrapText: true,
    verticalAlignment: "center",
    borders: { preset: "all", style: "thin" },
  };
  sheet.getRange(`B8:B${7 + rows.length}`).format = {
    fill: COLORS.ivory,
    font: { name: FONT, size: 9, bold: true, color: COLORS.burgundy },
    horizontalAlignment: "center",
    verticalAlignment: "center",
    borders: { preset: "all", style: "thin" },
  };
  sheet.getRange(`C8:D${7 + rows.length}`).format.fill = COLORS.white;
  sheet.getRange(`E8:L${7 + rows.length}`).format.fill = COLORS.input;
  sheet.getRange(`E8:K${7 + rows.length}`).format.horizontalAlignment = "center";
  sheet.getRange(`B8:L${7 + rows.length}`).format.rowHeight = 34;

  const extraStart = 8 + rows.length;
  sheet.getRange(`B${extraStart}:L${extraStart + 2}`).format = {
    fill: COLORS.input,
    font: { name: FONT, size: 9, color: COLORS.ink },
    wrapText: true,
    verticalAlignment: "center",
    borders: { preset: "all", style: "thin" },
  };
  sheet.getRange(`B${extraStart}:L${extraStart + 2}`).format.rowHeight = 26;
  sheet.getRange(`B${extraStart}:B${extraStart + 2}`).values = [
    ["ADD"],
    ["ADD"],
    ["ADD"],
  ];
  sheet.getRange(`B${extraStart}:B${extraStart + 2}`).format = {
    fill: COLORS.ivory,
    font: { name: FONT, size: 9, bold: true, color: COLORS.burgundy },
    horizontalAlignment: "center",
    verticalAlignment: "center",
    borders: { preset: "all", style: "thin" },
  };

  const noteRow = extraStart + 4;
  sheet.mergeCells(`B${noteRow}:L${noteRow}`);
  sheet.getRange(`B${noteRow}`).values = [[
    "Important: grading increments and tolerances are product-, fabric- and fit-specific. Do not copy generic values; confirm them against the approved sample and written specification.",
  ]];
  sheet.getRange(`B${noteRow}:L${noteRow}`).format = {
    fill: COLORS.ivory,
    font: { name: FONT, size: 9, color: COLORS.muted },
    wrapText: true,
    borders: { preset: "outside", style: "thin" },
    verticalAlignment: "center",
  };
  sheet.getRange(`B${noteRow}:L${noteRow}`).format.rowHeight = 34;

  sheet.freezePanes.freezeRows(7);
  sheet.freezePanes.freezeColumns(4);
  sheet.tabColor = COLORS.burgundy;
  return sheet;
}

function buildDetailsSheet(workbook) {
  const sheet = workbook.worksheets.add("Garment Details");
  styleSheetBase(sheet, "A1:J44");
  setColumnWidths(sheet, {
    B: 22,
    C: 22,
    D: 3,
    E: 22,
    F: 22,
    G: 3,
    H: 18,
    I: 18,
    J: 18,
  }, 44);
  styleTitle(sheet, "Abaya garment details and revision status", "Garment Details", "J");

  styleSectionHeader(sheet, "B5:J5", "GARMENT DETAILS");
  sheet.getRange("B5:J5").format.rowHeight = 22;

  const detailRows = [
    ["Brand / company", "Style name"],
    ["Style code", "Garment type"],
    ["Collection / season", "Fabric / finish"],
    ["Construction / feature notes", "Reference sample"],
    ["Base size", "Units"],
    ["Sample stage", "Supplier / factory"],
    ["Document status", "Revision / version"],
    ["Prepared by", "Reviewed / approved by"],
    ["Issue date", "Approval date"],
  ];
  let row = 7;
  for (const [leftLabel, rightLabel] of detailRows) {
    sheet.getRange(`B${row}`).values = [[leftLabel]];
    sheet.getRange(`E${row}`).values = [[rightLabel]];
    sheet.mergeCells(`B${row}:C${row}`);
    sheet.mergeCells(`E${row}:F${row}`);
    sheet.getRange(`B${row}:C${row}`).format = {
      fill: COLORS.ivory,
      font: { name: FONT, size: 9, bold: true, color: COLORS.burgundy },
      borders: { preset: "outside", style: "thin" },
    };
    sheet.getRange(`E${row}:F${row}`).format = {
      fill: COLORS.ivory,
      font: { name: FONT, size: 9, bold: true, color: COLORS.burgundy },
      borders: { preset: "outside", style: "thin" },
    };
    sheet.mergeCells(`B${row + 1}:C${row + 1}`);
    sheet.mergeCells(`E${row + 1}:F${row + 1}`);
    sheet.getRange(`B${row + 1}:C${row + 1}`).format = {
      fill: COLORS.input,
      borders: { preset: "outside", style: "thin" },
    };
    sheet.getRange(`E${row + 1}:F${row + 1}`).format = {
      fill: COLORS.input,
      borders: { preset: "outside", style: "thin" },
    };
    sheet.getRange(`B${row}:J${row + 1}`).format.rowHeight = 18;
    row += 3;
  }

  sheet.mergeCells("H7:J7");
  sheet.getRange("H7").values = [["Project notes / approval conditions"]];
  sheet.getRange("H7:J7").format = {
    fill: COLORS.ivory,
    font: { name: FONT, size: 9, bold: true, color: COLORS.burgundy },
    borders: { preset: "outside", style: "thin" },
  };
  sheet.mergeCells("H8:J32");
  sheet.getRange("H8:J32").format = {
    fill: COLORS.input,
    font: { name: FONT, size: 10, color: COLORS.ink },
    wrapText: true,
    verticalAlignment: "top",
    borders: { preset: "outside", style: "thin" },
  };

  // Text-only validations are safe defaults; no numeric measurement data is supplied.
  sheet.getRange("E20:F20").dataValidation = {
    rule: { type: "list", values: ["cm", "in"] },
  };
  sheet.getRange("B26:C26").dataValidation = {
    rule: {
      type: "list",
      values: ["Draft", "For review", "Approved for sample", "Approved for production"],
    },
  };

  const revisionTop = row + 1;
  styleSectionHeader(sheet, `B${revisionTop}:J${revisionTop}`, "REVISION LOG");
  sheet.getRange(`B${revisionTop}:J${revisionTop}`).format.rowHeight = 22;
  const revisionHeader = revisionTop + 2;
  sheet.mergeCells(`D${revisionHeader}:F${revisionHeader}`);
  sheet.mergeCells(`G${revisionHeader}:H${revisionHeader}`);
  sheet.mergeCells(`I${revisionHeader}:J${revisionHeader}`);
  sheet.getRange(`B${revisionHeader}`).values = [["Revision"]];
  sheet.getRange(`C${revisionHeader}`).values = [["Date"]];
  sheet.getRange(`D${revisionHeader}`).values = [["Change summary"]];
  sheet.getRange(`G${revisionHeader}`).values = [["Prepared / approved by"]];
  sheet.getRange(`I${revisionHeader}`).values = [["Status"]];
  sheet.getRange(`B${revisionHeader}:J${revisionHeader}`).format = {
    fill: COLORS.burgundyDeep,
    font: { name: FONT, size: 9, bold: true, color: COLORS.white },
    wrapText: true,
    horizontalAlignment: "center",
    borders: { preset: "all", style: "thin" },
  };
  sheet.getRange(`B${revisionHeader}:J${revisionHeader}`).format.rowHeight = 28;

  for (let index = 1; index <= 5; index += 1) {
    const logRow = revisionHeader + index;
    sheet.mergeCells(`D${logRow}:F${logRow}`);
    sheet.mergeCells(`G${logRow}:H${logRow}`);
    sheet.mergeCells(`I${logRow}:J${logRow}`);
    sheet.getRange(`B${logRow}:J${logRow}`).format = {
      fill: COLORS.input,
      font: { name: FONT, size: 9, color: COLORS.ink },
      wrapText: true,
      borders: { preset: "all", style: "thin" },
    };
    sheet.getRange(`B${logRow}:J${logRow}`).format.rowHeight = 25;
  }
  sheet.getRange(`I${revisionHeader + 1}:J${revisionHeader + 5}`).dataValidation = {
    rule: {
      type: "list",
      values: ["Draft", "For review", "Approved for sample", "Approved for production"],
    },
  };

  sheet.freezePanes.freezeRows(5);
  sheet.tabColor = COLORS.gold;
  return sheet;
}

function buildInstructionsSheet(workbook) {
  const sheet = workbook.worksheets.add("Instructions");
  styleSheetBase(sheet, "A1:J37");
  setColumnWidths(sheet, {
    B: 9,
    C: 27,
    D: 27,
    E: 27,
    F: 27,
    G: 27,
    H: 27,
    I: 27,
    J: 9,
  }, 37);
  styleTitle(sheet, "How to use the abaya measurement spec", "Instructions", "J");

  sheet.mergeCells("B5:J5");
  sheet.getRange("B5").values = [[
    "This template supports garment specification and sample review. It is not a sewing pattern, a grading service or production approval by itself.",
  ]];
  sheet.getRange("B5:J5").format = {
    fill: COLORS.ivory,
    font: { name: FONT, size: 9, italic: true, color: COLORS.muted },
    wrapText: true,
    borders: { preset: "outside", style: "thin" },
  };
  sheet.getRange("B5:J5").format.rowHeight = 34;

  styleSectionHeader(sheet, "B7:J7", "WORKFLOW");
  const workflow = [
    ["01", "Define the garment", "Complete the garment details, units, base size, sample stage and document status before entering values."],
    ["02", "Confirm measuring methods", "Agree the reference points and whether each width is recorded as a half or full measurement."],
    ["03", "Enter approved values", "Add finished-garment measurements for each required size. Leave unknown cells blank rather than estimating."],
    ["04", "Set tolerances deliberately", "Record tolerances only after fabric, construction, fit and production capability have been reviewed."],
    ["05", "Review the sample", "Measure the sample using the same method, record discrepancies separately and update the revision log."],
    ["06", "Release a controlled revision", "Issue the dated version to the named supplier and keep superseded files separate from the active specification."],
  ];
  sheet.getRange("B9:J14").values = workflow.map(([number, title, text]) => [
    number,
    title,
    "",
    text,
    "",
    "",
    "",
    "",
    "",
  ]);
  for (let row = 9; row <= 14; row += 1) {
    sheet.mergeCells(`C${row}:D${row}`);
    sheet.mergeCells(`E${row}:J${row}`);
    sheet.getRange(`B${row}`).format = {
      fill: COLORS.burgundy,
      font: { name: FONT, size: 9, bold: true, color: COLORS.white },
      horizontalAlignment: "center",
      borders: { preset: "outside", style: "thin" },
    };
    sheet.getRange(`C${row}:D${row}`).format = {
      fill: COLORS.ivory,
      font: { name: FONT, size: 9, bold: true, color: COLORS.burgundy },
      wrapText: true,
      borders: { preset: "outside", style: "thin" },
    };
    sheet.getRange(`E${row}:J${row}`).format = {
      fill: COLORS.white,
      font: { name: FONT, size: 9, color: COLORS.ink },
      wrapText: true,
      borders: { preset: "outside", style: "thin" },
    };
    sheet.getRange(`B${row}:J${row}`).format.rowHeight = 36;
  }

  styleSectionHeader(sheet, "B17:J17", "FIELD GUIDE");
  sheet.getRange("B19:D19").values = [["Field", "", "Purpose"]];
  sheet.mergeCells("B19:C19");
  sheet.mergeCells("D19:J19");
  sheet.getRange("B19:J19").format = {
    fill: COLORS.burgundyDeep,
    font: { name: FONT, size: 9, bold: true, color: COLORS.white },
    borders: { preset: "all", style: "thin" },
  };
  const fieldGuide = [
    ["POM", "A stable reference code for the point of measure."],
    ["Size columns", "Approved finished-garment values for each size included in this style."],
    ["Tolerance", "The permitted variation for that point only, agreed for the specific product and process."],
    ["Notes", "Half/full method, position, special construction, sample observation or approval condition."],
    ["Revision log", "A dated record of what changed, who prepared it and the current approval status."],
  ];
  for (let index = 0; index < fieldGuide.length; index += 1) {
    const row = 20 + index;
    sheet.getRange(`B${row}`).values = [[fieldGuide[index][0]]];
    sheet.getRange(`D${row}`).values = [[fieldGuide[index][1]]];
    sheet.mergeCells(`B${row}:C${row}`);
    sheet.mergeCells(`D${row}:J${row}`);
    sheet.getRange(`B${row}:C${row}`).format = {
      fill: COLORS.ivory,
      font: { name: FONT, size: 9, bold: true, color: COLORS.burgundy },
      borders: { preset: "all", style: "thin" },
    };
    sheet.getRange(`D${row}:J${row}`).format = {
      fill: COLORS.white,
      font: { name: FONT, size: 9, color: COLORS.ink },
      wrapText: true,
      borders: { preset: "all", style: "thin" },
    };
    sheet.getRange(`B${row}:J${row}`).format.rowHeight = 30;
  }

  styleSectionHeader(sheet, "B27:J27", "GRADING IN PRINCIPLE");
  sheet.mergeCells("B29:J31");
  sheet.getRange("B29").values = [[
    "Grading is the controlled change between sizes. The increment is not universal: it depends on the intended fit, proportion, layering, garment length, fabric behaviour and approved size strategy. Define each size from evidence and fit review; do not copy a generic increment into this sheet.",
  ]];
  sheet.getRange("B29:J31").format = {
    fill: COLORS.ivory,
    font: { name: FONT, size: 9, color: COLORS.ink },
    wrapText: true,
    borders: { preset: "outside", style: "thin" },
    verticalAlignment: "center",
  };
  sheet.getRange("B29:J31").format.rowHeight = 24;

  sheet.mergeCells("B33:J34");
  sheet.getRange("B33").values = [[
    "Before supplier handoff: confirm the current revision, units, measurement method, size range, sample stage, tolerances, open decisions and written approval route.",
  ]];
  sheet.getRange("B33:J34").format = {
    fill: COLORS.input,
    font: { name: FONT, size: 9, bold: true, color: COLORS.burgundy },
    wrapText: true,
    borders: { preset: "outside", style: "thin" },
    verticalAlignment: "center",
  };
  sheet.getRange("B33:J34").format.rowHeight = 24;

  sheet.freezePanes.freezeRows(7);
  sheet.tabColor = COLORS.burgundyDeep;
  return sheet;
}

async function renderWorkbook(workbook) {
  const renderTargets = [
    ["Measurement Spec", "measurement-spec.png"],
    ["Garment Details", "garment-details.png"],
    ["Instructions", "instructions.png"],
  ];
  await fsp.mkdir(PREVIEW_DIR, { recursive: true });
  for (const [sheetName, fileName] of renderTargets) {
    const preview = await workbook.render({
      sheetName,
      autoCrop: "all",
      scale: 1,
      format: "png",
    });
    await fsp.writeFile(
      path.join(PREVIEW_DIR, fileName),
      new Uint8Array(await preview.arrayBuffer()),
    );
  }
}

async function main() {
  const { SpreadsheetFile, Workbook } = await loadArtifactTool();
  const workbook = Workbook.create();
  buildMeasurementSheet(workbook);
  buildDetailsSheet(workbook);
  buildInstructionsSheet(workbook);

  workbook.worksheets.setActiveWorksheet("Measurement Spec");
  workbook.recalculate();
  const inspection = await workbook.inspect({
    kind: "workbook,sheet,region",
    maxChars: 5000,
    tableMaxRows: 8,
    tableMaxCols: 12,
    tableMaxCellChars: 100,
  });
  if (inspection?.ndjson) {
    console.log(inspection.ndjson);
  }

  await renderWorkbook(workbook);
  await fsp.mkdir(OUTPUT_DIR, { recursive: true });
  const xlsx = await SpreadsheetFile.exportXlsx(workbook);
  await xlsx.save(XLSX_OUTPUT);

  const fontTool = path.join(SPREADSHEET_TOOLS_DIR, "set_default_font.py");
  if (!fs.existsSync(fontTool)) {
    throw new Error(
      `Spreadsheet finalizer not found at ${fontTool}. Set CODEX_SPREADSHEET_TOOLS_DIR.`,
    );
  }
  run(
    BUNDLED_PYTHON,
    [
      fontTool,
      XLSX_OUTPUT,
      "--font",
      FONT,
      "--middle",
      "--print-output",
      "Measurement Spec",
      "--print-support",
      "Garment Details",
      "--print-support",
      "Instructions",
    ],
    "Workbook finalization",
  );

  run(
    BUNDLED_PYTHON,
    [path.join(SCRIPT_DIR, "build-abaya-measurement-spec-template-pdf.py"), PDF_OUTPUT],
    "PDF build",
  );

  // Artifact Tool may emit a verbose inspect sidecar while the workbook is
  // being verified. It is QA output, not part of the public resource source.
  await fsp.rm(`${XLSX_OUTPUT}.inspect.ndjson`, { force: true });

  console.log(`XLSX: ${XLSX_OUTPUT}`);
  console.log(`PDF: ${PDF_OUTPUT}`);
  console.log(`Previews: ${PREVIEW_DIR}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
