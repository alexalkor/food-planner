/* Shopping list, text for an AI advisor, and the file exports (.txt, Word, two PDFs). */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dateText = (isoDate, opts) => fromIso(isoDate).toLocaleDateString(LANG_LOCALE[lang], opts || { day: 'numeric', month: 'long' });
const weekTitle = monday => fromIso(monday).toLocaleDateString(LANG_LOCALE[lang], { day: 'numeric', month: 'short' }) + ' – ' + fromIso(addDays(monday, 6)).toLocaleDateString(LANG_LOCALE[lang], { day: 'numeric', month: 'short' });

/* Everything the week needs, by food group. Portions with the same unit are added up. */
function shoppingList(monday) {
  const days = weekDays(monday), rows = new Map();
  for (const id of DAYS.flatMap(d => singles(dayIds(days[d])))) {
    const f = foodIndex.get(id);
    if (!f || id === 'water') continue;
    const unit = f.portion ? f.portion.u : '';
    const key = baseId(id) + '/' + unit;
    const row = rows.get(key) || { key, cat: f.cat, emoji: f.emoji, name: f.brand ? f.name + ', ' + f.brand : unit ? shortName(foodName(f)) : foodName(f), unit, n: 0 };
    row.n += f.portion ? f.portion.n : 1;
    rows.set(key, row);
  }
  const out = [...rows.values()].map(r => ({ ...r, amount: r.unit ? portionLabel({ n: r.n, u: r.unit }) : '×' + r.n }));
  const order = ['Fruits', 'Vegetables', 'Grains', 'Protein', 'Dairy', 'Meals', 'Snacks', 'Drinks', 'Condiments'];
  return [...new Set([...order, ...out.map(r => r.cat)])].map(cat => ({ cat, rows: out.filter(r => r.cat === cat).sort((a, b) => a.name.localeCompare(b.name, lang)) })).filter(g => g.rows.length);
}
const shoppingText = monday => t('shopping') + ', ' + weekTitle(monday) + '\n' + shoppingList(monday).map(g => '\n' + t(g.cat) + '\n' + g.rows.map(r => '- ' + r.name + ', ' + r.amount).join('\n')).join('\n');

/* The bridge to a private advisor: the week as plan data, plus what was ticked as eaten.
   In English and with food ids, so any assistant that has the repo can save it as it is. */
function advisorText(monday) {
  const eaten = readStore('food_eaten_v1', {});
  const lines = ['From my planner at food.alkor.dev. Please follow the instructions in my food repo.', '', 'PLAN for the week of ' + monday + (isOwn(monday) ? ' (my version, changed from the published plan)' : ' (published plan)') + ':', JSON.stringify(weekDays(monday))];
  const log = Object.keys(eaten).sort().filter(d => d >= monday && d <= addDays(monday, 6)).flatMap(d => {
    const day = weekDays(monday)[dayNameOf(fromIso(d))];
    return SLOTS.filter(s => eaten[d][s] && day[s].length).map(s => d + ' ' + s + ': ' + grouped(day[s]).map(g => g.id + (g.qty > 1 ? ' x' + g.qty : '')).join(', '));
  });
  lines.push('', 'EATEN, as ticked on the page (portions as planned, so estimated):', ...(log.length ? log : ['nothing ticked']));
  const own = customFoods.map(({ own: _, ...f }) => f);
  const shop = [...new Set(DAYS.flatMap(d => dayIds(weekDays(monday)[d])))].map(id => foodIndex.get(id)).filter(f => f && f.brand);
  if (shop.length) lines.push('', 'SHOP PRODUCTS in the plan (pl_ + barcode; values for the portion):', ...shop.map(f => `${f.id}: ${f.name}, ${f.brand}, ${f.portion.n} ${f.portion.u}, ${f.cal} kcal, P${f.p} C${f.c} F${f.f}`));
  if (own.length) lines.push('', 'MY OWN FOODS:', JSON.stringify(own));
  return lines.join('\n');
}

/* Week(s) as text lines: [style, text]. Used by .txt, Word and the text PDF. */
function planLines(mondays) {
  const out = [['h1', t('exTitle')]];
  for (const m of mondays) {
    const days = weekDays(m);
    out.push(['h2', weekTitle(m)]);
    for (const d of DAYS) {
      out.push(['h3', `${t(d)}: ${Math.round(totals(dayIds(days[d])).cal)} ${t('kcal')}`]);
      for (const s of SLOTS) {
        out.push(['b', `${t(s)} (${Math.round(totals(days[d][s]).cal)} ${t('kcal')})`]);
        const rows = grouped(days[d][s]);
        for (const g of rows) { const i = itemOf(g.id); out.push(['p', '- ' + (i ? i.short + (i.detail ? ', ' + i.detail : '') : t('removed')) + (g.qty > 1 ? ' ×' + g.qty : '')]); }
        if (!rows.length) out.push(['p', t('nothing')]);
      }
    }
    const sum = totals(DAYS.flatMap(d => dayIds(days[d]))).cal;
    out.push(['h3', `${t('total')}: ${Math.round(sum)} ${t('kcal')}, ${t('avgDay', { n: Math.round(sum / 7) })}`]);
  }
  return out;
}
function download(name, blob) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
// The byte order mark lets Notepad and Word read Polish and Cyrillic letters correctly.
const BOM = '\ufeff';
function exportTxt(mondays) {
  const pad = { h1: s => s + '\n', h2: s => '\n== ' + s + ' ==', h3: s => '\n' + s, b: s => '  ' + s, p: s => '    ' + s };
  download('food-plan.txt', new Blob([BOM + planLines(mondays).map(([k, s]) => pad[k](s)).join('\n')], { type: 'text/plain;charset=utf-8' }));
  return 'food-plan.txt';
}
const LINE_CSS = { h1: 'font-size:20px;font-weight:700;margin:0 0 6px', h2: 'font-size:16px;font-weight:700;margin:16px 0 2px', h3: 'font-size:14px;font-weight:700;margin:12px 0 2px', b: 'margin:4px 0 0;color:#444', p: 'margin:0 0 0 14px' };
const linesHtml = mondays => planLines(mondays).map(([k, s]) => `<p style="${LINE_CSS[k]}">${esc(s)}</p>`).join('\n');
function exportWord(mondays) {
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(t('exTitle'))}</title></head><body style="font-family:Calibri,Arial,sans-serif;font-size:11pt">${linesHtml(mondays)}</body></html>`;
  download('food-plan.doc', new Blob([BOM + html], { type: 'application/msword;charset=utf-8' }));
  return 'food-plan.doc';
}

/* PDFs. jsPDF's built-in fonts have no Polish or Cyrillic letters, so the page is drawn by the
   browser off screen, turned into a picture and placed into the PDF. The libraries (vendor/) load
   only when a PDF is asked for. */
let pdfLibs = null;
const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { pdfLibs = null; no(new Error(src)); }; document.head.append(s); });
const needPdf = () => (pdfLibs = pdfLibs || Promise.all([loadScript('vendor/jspdf-4.2.1.umd.min.js'), loadScript('vendor/html2canvas-1.4.1.min.js')]));
async function paint(html, width) {
  const box = document.createElement('div');
  box.style.cssText = `position:fixed;left:-9999px;top:0;width:${width}px;background:#fff;color:#111;padding:28px;box-sizing:border-box;font:13px/1.5 Arial,'Noto Sans',sans-serif`;
  box.innerHTML = html; // every value inside went through esc()
  document.body.append(box);
  try { return await window.html2canvas(box, { scale: 2, backgroundColor: '#ffffff', logging: false }); } finally { box.remove(); }
}
async function exportPdfText(mondays) {
  await needPdf();
  const canvas = await paint(linesHtml(mondays), 760);
  const pdf = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' });
  const m = 24, w = pdf.internal.pageSize.getWidth() - 2 * m, h = pdf.internal.pageSize.getHeight() - 2 * m;
  const step = Math.floor(h * canvas.width / w);
  for (let y = 0; y < canvas.height; y += step) {
    const part = document.createElement('canvas');
    part.width = canvas.width;
    part.height = Math.min(step, canvas.height - y);
    part.getContext('2d').drawImage(canvas, 0, -y);
    if (y) pdf.addPage();
    pdf.addImage(part.toDataURL('image/jpeg', 0.9), 'JPEG', m, m, w, part.height * w / canvas.width);
  }
  pdf.save('food-plan.pdf');
  return 'food-plan.pdf';
}
async function exportPdfCards(mondays) {
  await needPdf();
  const pdf = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4', orientation: 'landscape' });
  const m = 24, W = pdf.internal.pageSize.getWidth() - 2 * m, H = pdf.internal.pageSize.getHeight() - 2 * m;
  const dot = { Morning: '#d99a1c', Afternoon: '#4866e0', Night: '#cf3f68' };
  for (const [n, monday] of mondays.entries()) {
    const days = weekDays(monday);
    const card = d => `<div style="border:1px solid #ddd;border-radius:10px;padding:12px;min-height:360px;display:flex;flex-direction:column">
      <div style="font-weight:700;font-size:15px">${esc(t(d))}</div>${SLOTS.map(s => `
      <div style="margin-top:8px;font-weight:700;font-size:11px;color:${dot[s]}">${esc(t(s))}</div>${grouped(days[d][s]).map(g => { const i = itemOf(g.id); return i ? `
      <div style="display:flex;justify-content:space-between;gap:6px;font-size:11px"><span>${esc(i.emoji + ' ' + itemLabel(g.id, g.qty))}</span><span style="color:#777">${Math.round(i.cal * g.qty)}</span></div>` : ''; }).join('') || `<div style="font-size:11px;color:#999">${esc(t('nothing'))}</div>`}`).join('')}
      <div style="margin-top:auto;padding-top:6px;text-align:right;font-weight:700;font-size:12px">${Math.round(totals(dayIds(days[d])).cal)} ${esc(t('kcal'))}</div></div>`;
    const canvas = await paint(`<div style="font-size:20px;font-weight:700;margin-bottom:14px">${esc(t('exTitle'))}, ${esc(weekTitle(monday))}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">${DAYS.map(card).join('')}</div>`, 1400);
    const k = Math.min(W / canvas.width, H / canvas.height);
    if (n) pdf.addPage();
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', m + (W - canvas.width * k) / 2, m, canvas.width * k, canvas.height * k);
  }
  pdf.save('food-plan-cards.pdf');
  return 'food-plan-cards.pdf';
}
