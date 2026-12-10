// Google Apps Script backend voor L. Wagt OS (v4)
// Koppel dit script aan je Google Spreadsheet (Extensies -> Apps Script)

const SHEET_APPS = "Apps";
const SHEET_CONFIG = "Instellingen";

function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureSheets_(ss);

  const configData = readAll_(ss);
  const output = ContentService.createTextOutput(JSON.stringify(configData));
  output.setMimeType(ContentService.MimeType.JSON);
  return output;
}

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    ensureSheets_(ss);

    const payload = JSON.parse(e.postData.contents);
    writeAll_(ss, payload);

    const output = ContentService.createTextOutput(JSON.stringify({ ok: true }));
    output.setMimeType(ContentService.MimeType.JSON);
    return output;
  } catch (err) {
    const output = ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }));
    output.setMimeType(ContentService.MimeType.JSON);
    return output;
  }
}

function ensureSheets_(ss) {
  let cfgSheet = ss.getSheetByName(SHEET_CONFIG);
  if (!cfgSheet) {
    cfgSheet = ss.insertSheet(SHEET_CONFIG);
    cfgSheet.getRange("A1:B4").setValues([
      ["Sleutel", "Waarde"],
      ["osName", "L. Wagt OS"],
      ["pinEnabled", false],
      ["pinCode", "1234"]
    ]);
  }

  let appsSheet = ss.getSheetByName(SHEET_APPS);
  if (!appsSheet) {
    appsSheet = ss.insertSheet(SHEET_APPS);
    appsSheet.getRange("A1:E1").setValues([
      ["Naam", "Omschrijving", "Icoon", "Kleur", "URL"]
    ]);
    appsSheet.getRange("A2:E8").setValues([
      ["PWA 1", "Tik op Instellingen om in te vullen", "💧", "#0284c7", ""],
      ["PWA 2", "Tik op Instellingen om in te vullen", "🚗", "#16a34a", ""],
      ["PWA 3", "Tik op Instellingen om in te vullen", "📊", "#d97706", ""],
      ["PWA 4", "Tik op Instellingen om in te vullen", "📅", "#7c3aed", ""],
      ["PWA 5", "Tik op Instellingen om in te vullen", "📝", "#db2777", ""],
      ["PWA 6", "Tik op Instellingen om in te vullen", "📷", "#0d9488", ""],
      ["PWA 7", "Tik op Instellingen om in te vullen", "⚙️", "#38bdf8", ""]
    ]);
  }
}

function readAll_(ss) {
  const cfgSheet = ss.getSheetByName(SHEET_CONFIG);
  const appsSheet = ss.getSheetByName(SHEET_APPS);

  const cfgValues = cfgSheet.getDataRange().getValues();
  const cfgMap = {};
  for (let i = 1; i < cfgValues.length; i++) {
    const key = String(cfgValues[i][0] || "").trim();
    if (key) cfgMap[key] = cfgValues[i][1];
  }

  const appValues = appsSheet.getDataRange().getValues();
  const apps = [];
  for (let i = 1; i < appValues.length; i++) {
    const row = appValues[i];
    if (row[0] || row[4]) {
      apps.push({
        name: String(row[0] || ("PWA " + i)),
        sub: String(row[1] || ""),
        icon: String(row[2] || "📱"),
        color: String(row[3] || "#38bdf8"),
        url: String(row[4] || "")
      });
    }
  }

  return {
    osName: String(cfgMap.osName || "L. Wagt OS"),
    pinEnabled: cfgMap.pinEnabled === true || String(cfgMap.pinEnabled).toUpperCase() === "TRUE",
    pinCode: String(cfgMap.pinCode || "1234"),
    apps: apps
  };
}

function writeAll_(ss, payload) {
  const cfgSheet = ss.getSheetByName(SHEET_CONFIG);
  const appsSheet = ss.getSheetByName(SHEET_APPS);

  cfgSheet.clearContents();
  cfgSheet.getRange("A1:B4").setValues([
    ["Sleutel", "Waarde"],
    ["osName", String(payload.osName || "L. Wagt OS")],
    ["pinEnabled", Boolean(payload.pinEnabled)],
    ["pinCode", String(payload.pinCode || "1234")]
  ]);

  appsSheet.clearContents();
  appsSheet.getRange("A1:E1").setValues([
    ["Naam", "Omschrijving", "Icoon", "Kleur", "URL"]
  ]);

  const list = Array.isArray(payload.apps) ? payload.apps : [];
  if (list.length > 0) {
    const rows = list.map((a, idx) => [
      String(a.name || ("PWA " + (idx + 1))),
      String(a.sub || ""),
      String(a.icon || "📱"),
      String(a.color || "#38bdf8"),
      String(a.url || "")
    ]);
    appsSheet.getRange(2, 1, rows.length, 5).setValues(rows);
  }
}
