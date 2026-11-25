# Saving leads to a Google Sheet

Every form submission (demo, quote, contact, partner, advertiser) can be appended to a Google Sheet that the team can open. Partner and advertiser leads go to their own tabs, as the brief requires.

## 1. Create the sheet

1. Create a Google Sheet in the company account (for example "Enclavemark website leads").
2. Leave it empty. The script creates three tabs automatically: **Customer**, **Partner** and **Advertiser**.

## 2. Add the script

1. In the sheet: **Extensions → Apps Script**.
2. Replace the code with the script below.
3. Change `SECRET` to a long random string (keep it private).

```js
const SECRET = "change-me-to-a-long-random-string";

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  if (body.secret !== SECRET) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  }

  const allowed = ["Customer", "Partner", "Advertiser"];
  const tabName = allowed.indexOf(body.sheet) >= 0 ? body.sheet : "Customer";
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(tabName) || ss.insertSheet(tabName);
  const lead = body.lead || {};

  // Header row: created on first use, extended when new fields appear
  let headers = sheet.getLastRow() > 0 ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
  Object.keys(lead).forEach(function (key) {
    if (headers.indexOf(key) === -1) headers.push(key);
  });
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
  sheet.setFrozenRows(1);

  const row = headers.map(function (h) {
    const v = lead[h];
    return v === true ? "yes" : v === false ? "" : v == null ? "" : String(v);
  });
  sheet.appendRow(row);

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
```

## 3. Deploy it

1. **Deploy → New deployment → Web app**.
2. Execute as: **Me**. Who has access: **Anyone**.
3. Copy the Web app URL.

## 4. Connect the website

Set these environment variables in the hosting dashboard:

```
LEADS_WEBHOOK_URL=<the Web app URL>
LEADS_WEBHOOK_SECRET=<the same SECRET as in the script>
```

Redeploy the site, submit a test form and check the sheet.

> The sheet contains personal data. Share it only with the people who need it.
