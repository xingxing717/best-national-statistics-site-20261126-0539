/* Japan in Numbers — hand-written SVG charts. No libraries, no network. */
'use strict';

/* Escape text for insertion into SVG/HTML. */
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function fmt(v, decimals) {
  return Number(v).toLocaleString('en-US', { minimumFractionDigits: decimals || 0, maximumFractionDigits: decimals || 0 });
}

/* Line chart for an annual series. years: number[], values: number[].
   Returns an SVG string sized by viewBox; CSS scales it to full width. */
function lineChart(years, values, opts) {
  const o = opts || {};
  const w = 640, h = 260, padL = 52, padR = 14, padT = 14, padB = 30;
  const min = Math.min.apply(null, values);
  const max = Math.max.apply(null, values);
  const span = (max - min) || 1;
  const lo = o.zeroBase ? 0 : min - span * 0.12;
  const hi = max + span * 0.12;
  const x = function (i) { return padL + (i / (values.length - 1)) * (w - padL - padR); };
  const y = function (v) { return padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB); };
  const color = o.color || '#1d3557';
  const pts = values.map(function (v, i) { return x(i).toFixed(1) + ',' + y(v).toFixed(1); }).join(' ');
  const gridVals = 4;
  let grid = '';
  for (let g = 0; g <= gridVals; g++) {
    const gv = lo + (hi - lo) * g / gridVals;
    const gy = y(gv);
    grid += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) +
      '" stroke="#e5e0d5" stroke-width="1"/><text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) +
      '" text-anchor="end" font-size="11" fill="#6b7280">' + fmt(gv, o.decimals || 1) + '</text>';
  }
  let labels = '';
  years.forEach(function (yr, i) {
    if (i % 2 === 0 || i === years.length - 1) {
      labels += '<text x="' + x(i).toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="11" fill="#6b7280">' + yr + '</text>';
    }
  });
  let dots = '';
  values.forEach(function (v, i) {
    dots += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="3.2" fill="' + color + '">' +
      '<title>' + years[i] + ': ' + fmt(v, o.decimals || 1) + (o.unit ? ' ' + esc(o.unit) : '') + '</title></circle>';
  });
  const zeroLine = (lo < 0 && hi > 0)
    ? '<line x1="' + padL + '" y1="' + y(0).toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y(0).toFixed(1) + '" stroke="#c0392b" stroke-width="1" stroke-dasharray="4 3"/>'
    : '';
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(o.label || 'Line chart') + '">' +
    grid + zeroLine +
    '<polyline points="' + pts + '" fill="none" stroke="' + color + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
    dots + labels + '</svg>';
}

/* Horizontal bar chart. items: [{label, value}], maxValue for scale. */
function barChart(items, opts) {
  const o = opts || {};
  const max = o.max || Math.max.apply(null, items.map(function (d) { return d.value; }));
  let rows = '';
  items.forEach(function (d, i) {
    const pct = Math.max(1.5, (d.value / max) * 100);
    const color = (o.colors && o.colors[i % o.colors.length]) || '#1d3557';
    rows += '<div class="bar-row"><span>' + esc(d.label) + '</span>' +
      '<span class="bar-track"><span class="bar-fill" style="display:block;width:' + pct.toFixed(1) + '%;background:' + color + '"></span></span>' +
      '<span class="v">' + esc(d.valueLabel || fmt(d.value, o.decimals || 1)) + '</span></div>';
  });
  return rows;
}

/* Donut chart for shares that sum to ~100. items: [{label, share, color}]. */
function donutChart(items, opts) {
  const o = opts || {};
  const size = 200, r = 78, cx = 100, cy = 100, circ = 2 * Math.PI * r;
  let offset = 0;
  let arcs = '';
  items.forEach(function (d) {
    const len = (d.share / 100) * circ;
    arcs += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + d.color +
      '" stroke-width="30" stroke-dasharray="' + len.toFixed(1) + ' ' + (circ - len).toFixed(1) +
      '" stroke-dashoffset="' + (-offset).toFixed(1) + '"><title>' + esc(d.label) + ': ' + d.share + '%</title></circle>';
    offset += len;
  });
  const total = items.reduce(function (s, d) { return s + d.share; }, 0);
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + esc(o.label || 'Share chart') +
    '" style="max-width:200px;margin:0 auto">' + arcs +
    '<text x="100" y="96" text-anchor="middle" font-size="26" font-weight="700" fill="#1d3557">' + total + '%</text>' +
    '<text x="100" y="116" text-anchor="middle" font-size="11" fill="#6b7280">of GDP</text></svg>';
}

/* Sortable table builder. columns: [{key, label, num, fmt}]. rows: objects.
   Returns HTML; sorting is wired by app.js via data-sort attributes. */
function dataTable(id, columns, rows) {
  let head = '<tr>';
  columns.forEach(function (c) {
    head += '<th scope="col" class="' + (c.num ? 'num' : '') + '"><button type="button" data-table="' + id +
      '" data-key="' + c.key + '">' + esc(c.label) + ' <span aria-hidden="true">↕</span></button></th>';
  });
  head += '</tr>';
  let body = '';
  rows.forEach(function (r) {
    body += '<tr>';
    columns.forEach(function (c) {
      const raw = r[c.key];
      const shown = c.fmt ? c.fmt(raw, r) : esc(raw === null || raw === undefined ? '—' : raw);
      body += '<td class="' + (c.num ? 'num' : '') + '" data-value="' + esc(raw === null || raw === undefined ? '' : raw) + '">' + shown + '</td>';
    });
    body += '</tr>';
  });
  return '<div class="table-wrap"><table class="data" id="' + id + '"><thead>' + head +
    '</thead><tbody>' + body + '</tbody></table></div>';
}
