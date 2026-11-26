// Hand-rolled SVG charts — no library, no network. Every chart is drawn from
// the numbers in data.js, with axes, labels and values baked into the SVG so
// the picture is readable even in a screenshot.
const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs, text) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text !== undefined) el.textContent = text;
  return el;
}

function niceMax(v) {
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

function fmt(n, dp = 0) {
  return n.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });
}

// Line chart with labelled points. series: [{year, v}] — v is the plotted value.
export function lineChart(series, opts) {
  const { w = 560, h = 260, color = '#0b6b5d', fill = '#0b6b5d', unit = '', dp = 0, min = null } = opts || {};
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  const vals = series.map((s) => s.v);
  const lo = min === null ? Math.min(0, ...vals) : min;
  const hi = niceMax(Math.max(...vals) * 1.05);
  const x = (i) => padL + (i / (series.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts?.label || 'line chart' });
  const grid = [0, 0.25, 0.5, 0.75, 1];
  for (const g of grid) {
    const gv = lo + (hi - lo) * g;
    const gy = padT + ih - g * ih;
    svg.appendChild(svgEl('line', { x1: padL, y1: gy, x2: w - padR, y2: gy, stroke: '#e3ddd0', 'stroke-width': 1 }));
    svg.appendChild(svgEl('text', { x: padL - 8, y: gy + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#6b6558' }, fmt(gv, dp) + unit));
  }
  const area = series.map((s, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(s.v).toFixed(1)}`).join(' ');
  svg.appendChild(svgEl('path', { d: `${area} L${x(series.length - 1).toFixed(1)},${(padT + ih).toFixed(1)} L${x(0).toFixed(1)},${(padT + ih).toFixed(1)} Z`, fill, opacity: 0.12 }));
  svg.appendChild(svgEl('path', { d: area, fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  series.forEach((s, i) => {
    svg.appendChild(svgEl('circle', { cx: x(i), cy: y(s.v), r: 3.5, fill: '#fff', stroke: color, 'stroke-width': 2 }));
    if (i % 2 === 0 || i === series.length - 1) {
      const anchor = i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle';
      const lx = i === 0 ? x(i) + 4 : i === series.length - 1 ? x(i) - 4 : x(i);
      svg.appendChild(svgEl('text', { x: lx, y: y(s.v) - 9, 'text-anchor': anchor, 'font-size': 11, 'font-weight': 700, fill: '#1c2b28' }, fmt(s.v, dp) + unit));
    }
    svg.appendChild(svgEl('text', { x: x(i), y: h - 8, 'text-anchor': 'middle', 'font-size': 11, fill: '#6b6558' }, String(s.year)));
  });
  return svg;
}

// Vertical bar chart. series: [{label, v}].
export function barChart(series, opts) {
  const { w = 560, h = 260, color = '#0b6b5d', unit = '', dp = 0 } = opts || {};
  const padL = 46, padR = 10, padT = 22, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  const hi = niceMax(Math.max(...series.map((s) => s.v)) * 1.08);
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts?.label || 'bar chart' });
  for (const g of [0, 0.5, 1]) {
    const gy = padT + ih - g * ih;
    svg.appendChild(svgEl('line', { x1: padL, y1: gy, x2: w - padR, y2: gy, stroke: '#e3ddd0', 'stroke-width': 1 }));
    svg.appendChild(svgEl('text', { x: padL - 8, y: gy + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#6b6558' }, fmt(hi * g, dp) + unit));
  }
  const slot = iw / series.length;
  const bw = Math.min(46, slot * 0.62);
  series.forEach((s, i) => {
    const bh = (s.v / hi) * ih;
    const bx = padL + i * slot + (slot - bw) / 2;
    const by = padT + ih - bh;
    svg.appendChild(svgEl('rect', { x: bx, y: by, width: bw, height: bh, rx: 3, fill: i === series.length - 1 ? '#e8a33d' : color }));
    svg.appendChild(svgEl('text', { x: bx + bw / 2, y: by - 6, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#1c2b28' }, fmt(s.v, dp) + unit));
    svg.appendChild(svgEl('text', { x: bx + bw / 2, y: h - 8, 'text-anchor': 'middle', 'font-size': 11, fill: '#6b6558' }, s.label));
  });
  return svg;
}

// Population pyramid: rows [{group, m, f}] in millions.
export function pyramid(rows, opts) {
  const { w = 560, h = 380 } = opts || {};
  const padL = 46, padR = 46, padT = 26, padB = 24, mid = w / 2;
  const max = Math.max(...rows.map((r) => Math.max(r.m, r.f)));
  const half = mid - padL - 14;
  const rh = (h - padT - padB) / rows.length;
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': 'population pyramid 2024' });
  svg.appendChild(svgEl('text', { x: mid - half / 2, y: 16, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#0b6b5d' }, 'Male'));
  svg.appendChild(svgEl('text', { x: mid + half / 2, y: 16, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#b4762a' }, 'Female'));
  rows.forEach((r, i) => {
    const y0 = padT + i * rh + 2;
    const bh = rh - 4;
    const mw = (r.m / max) * half;
    const fw = (r.f / max) * half;
    svg.appendChild(svgEl('rect', { x: mid - 12 - mw, y: y0, width: mw, height: bh, fill: '#0b6b5d' }));
    svg.appendChild(svgEl('rect', { x: mid + 12, y: y0, width: fw, height: bh, fill: '#e8a33d' }));
    svg.appendChild(svgEl('text', { x: mid, y: y0 + bh / 2 + 4, 'text-anchor': 'middle', 'font-size': 10.5, fill: '#6b6558' }, r.group));
    svg.appendChild(svgEl('text', { x: mid - 16 - mw, y: y0 + bh / 2 + 4, 'text-anchor': 'end', 'font-size': 10.5, fill: '#1c2b28' }, r.m.toFixed(1)));
    svg.appendChild(svgEl('text', { x: mid + 16 + fw, y: y0 + bh / 2 + 4, 'font-size': 10.5, fill: '#1c2b28' }, r.f.toFixed(1)));
  });
  return svg;
}

// Donut chart with a centre total. slices: [{name, share}].
export function donut(slices, opts) {
  const { size = 240, center = '' } = opts || {};
  const r = 92, ir = 58, cx = size / 2, cy = size / 2;
  const colors = ['#0b6b5d', '#e8a33d', '#3d7ea6', '#7a5c9e', '#c65b4e', '#5a8a4f', '#8a6d3b', '#4f6d7a', '#a67c52', '#6b8e7a', '#9aa38f'];
  const svg = svgEl('svg', { viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': opts?.label || 'donut chart' });
  let a0 = -Math.PI / 2;
  slices.forEach((s, i) => {
    const a1 = a0 + (s.share / 100) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + ir * Math.cos(a1), y2 = cy + ir * Math.sin(a1);
    const x3 = cx + ir * Math.cos(a0), y3 = cy + ir * Math.sin(a0);
    svg.appendChild(svgEl('path', {
      d: `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} A${ir},${ir} 0 ${large} 0 ${x3.toFixed(1)},${y3.toFixed(1)} Z`,
      fill: colors[i % colors.length], stroke: '#faf6ef', 'stroke-width': 2,
    }));
    a0 = a1;
  });
  const t = svgEl('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: '#1c2b28' }, center);
  svg.appendChild(t);
  svg.appendChild(svgEl('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', 'font-size': 11, fill: '#6b6558' }, 'of GDP, 2024'));
  return svg;
}

// Horizontal ranked bars: rows [{label, v, note}].
export function rankedBars(rows, opts) {
  const { w = 560, barH = 26, color = '#0b6b5d', unit = '', dp = 1 } = opts || {};
  const h = rows.length * (barH + 8) + 10;
  const padL = 150, padR = 64;
  const max = Math.max(...rows.map((r) => r.v));
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts?.label || 'ranked bars' });
  rows.forEach((r, i) => {
    const y0 = 5 + i * (barH + 8);
    const bw = ((w - padL - padR) * r.v) / max;
    svg.appendChild(svgEl('text', { x: padL - 10, y: y0 + barH / 2 + 4, 'text-anchor': 'end', 'font-size': 12, fill: '#1c2b28' }, r.label));
    svg.appendChild(svgEl('rect', { x: padL, y: y0, width: Math.max(2, bw), height: barH, rx: 3, fill: i === 0 ? '#e8a33d' : color }));
    svg.appendChild(svgEl('text', { x: padL + Math.max(2, bw) + 8, y: y0 + barH / 2 + 4, 'font-size': 12, 'font-weight': 700, fill: '#1c2b28' }, fmt(r.v, dp) + unit));
  });
  return svg;
}
