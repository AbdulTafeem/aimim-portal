const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'public', 'data');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function cleanHouseNo(val) {
  if (val === null || val === undefined || val === '') return '—';
  // Excel date serial number fix (e.g. 3-1-79 converted to date)
  if (typeof val === 'number' && val > 10000 && val < 60000) {
    const parsed = XLSX.SSF.parse_date_code(val);
    if (parsed) {
      const yy = String(parsed.y).slice(-2);
      return `${parsed.d}-${parsed.m}-${yy}`;
    }
  }
  let s = String(val).trim();
  if (s.endsWith('.0')) s = s.slice(0, -2);
  return s || '—';
}

function cleanNum(val) {
  if (val === null || val === undefined || val === '') return '';
  let s = String(val).trim();
  if (s.endsWith('.0')) s = s.slice(0, -2);
  return s;
}

function processExcel(excelFileName, jsonFileName) {
  const fullPath = path.join(__dirname, excelFileName);
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ File nahi mili: ${excelFileName}`);
    return;
  }

  console.log(`⏳ Processing ${excelFileName}...`);
  const wb = XLSX.readFile(fullPath, { cellDates: false });
  const rows = [];
  const partCounts = {};

  wb.SheetNames.forEach((sheetName) => {
    const part = String(sheetName).trim();
    const ws = wb.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
    let count = 0;

    for (let i = 1; i < data.length; i++) {
      const r = data[i];
      if (!r || r.every((c) => String(c || '').trim() === '')) continue;

      const sno = cleanNum(r[0]);
      const epic = String(r[1] || '').trim() || '—';
      const name = String(r[2] || '').trim() || '—';
      const rel = String(r[3] || '').trim() || '—';
      const hno = cleanHouseNo(r[4]);
      const age = cleanNum(r[5]);
      const gender = String(r[6] || '').trim() || '—';

      if (name === '—' && epic === '—') continue;
      rows.push([part, sno, epic, name, rel, hno, age, gender]);
      count++;
    }
    partCounts[part] = count;
  });

  const payload = {
    parts: wb.SheetNames,
    partCounts,
    total: rows.length,
    rows,
  };

  const outPath = path.join(outDir, jsonFileName);
  fs.writeFileSync(outPath, JSON.stringify(payload), 'utf8');
  console.log(`✅ Created ${jsonFileName} (${rows.length} voters, ${wb.SheetNames.length} parts)`);
}

processExcel('KISMATPUR VOTES.xlsx', 'kismatpur-votes.json');
processExcel('DRAFT LIST 2026.xlsx', 'draft-list-2026.json');