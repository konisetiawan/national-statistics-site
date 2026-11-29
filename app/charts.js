const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg = (w, h, label, content, extra = '') => `<svg class="chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" ${extra}>${content}</svg>`;
const axisText = (x, y, text, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="chart-label">${esc(text)}</text>`;

export function lineChart({ values, labels, title, color = '#0d7770', suffix = '%', min, max, compact = false }) {
  const w = 660, h = compact ? 235 : 270, p = {l: 44, r: 18, t: 18, b: 36};
  const lo = min ?? Math.min(0, ...values), hi = max ?? Math.max(...values) * 1.12;
  const x = i => p.l + i * (w - p.l - p.r) / Math.max(1, values.length - 1);
  const y = v => p.t + (hi - v) * (h - p.t - p.b) / (hi - lo || 1);
  const grid = Array.from({length: 4}, (_, i) => { const v = lo + (hi - lo) * i / 3, yy = y(v); return `<line x1="${p.l}" y1="${yy}" x2="${w-p.r}" y2="${yy}" class="chart-grid"/>${axisText(p.l-9, yy+4, `${v.toFixed(1)}${suffix}`, 'end')}`; }).join('');
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  const area = `${p.l},${h-p.b} ${points} ${x(values.length-1)},${h-p.b}`;
  const dots = values.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="${color}" stroke="#faf7f1" stroke-width="3"><title>${esc(labels[i])}: ${v}${suffix}</title></circle>${axisText(x(i), h-11, labels[i])}`).join('');
  return svg(w, h, title, `${grid}<polygon points="${area}" fill="${color}" opacity=".09"/><polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${dots}`);
}

export function barChart({ values, labels, title, color = '#e8a33d', suffix = '%', horizontal = false, max }) {
  if (horizontal) return horizontalBars({ values, labels, title, color, suffix, max });
  const w = 660, h = 280, p = {l: 52, r: 16, t: 24, b: 38};
  const min = Math.min(0, ...values), hi = max ?? Math.max(...values) * 1.15;
  const xStep = (w-p.l-p.r)/values.length, y = v => p.t + (hi-v)*(h-p.t-p.b)/(hi-min || 1), zero = y(0);
  const grid = Array.from({length: 4}, (_, i) => { const v = min+(hi-min)*i/3, yy=y(v); return `<line x1="${p.l}" y1="${yy}" x2="${w-p.r}" y2="${yy}" class="chart-grid"/>${axisText(p.l-9,yy+4,`${v.toFixed(1)}${suffix}`,'end')}`; }).join('');
  const bars = values.map((v,i) => { const bw=xStep*.54, xx=p.l+xStep*i+(xStep-bw)/2, yy=Math.min(y(v),zero), bh=Math.max(2,Math.abs(zero-y(v))); return `<rect x="${xx}" y="${yy}" width="${bw}" height="${bh}" rx="5" fill="${v<0?'#ca7767':color}"><title>${esc(labels[i])}: ${v}${suffix}</title></rect>${axisText(xx+bw/2,h-11,labels[i])}${axisText(xx+bw/2, v<0 ? yy+bh+15 : yy-8, `${v.toFixed(2)}${suffix}`)}`; }).join('');
  return svg(w,h,title,`${grid}<line x1="${p.l}" y1="${zero}" x2="${w-p.r}" y2="${zero}" class="chart-zero"/>${bars}`);
}

function horizontalBars({ values, labels, title, color, suffix, max }) {
  const w=660, h=Math.max(250, values.length*36+26), p={l:136,r:48,t:10,b:8}, hi=max??Math.max(...values)*1.08;
  const rows=values.map((v,i)=>{const yy=p.t+i*34, bw=(w-p.l-p.r)*v/hi; return `${axisText(p.l-12,yy+18,labels[i],'end')}<rect x="${p.l}" y="${yy+3}" width="${w-p.l-p.r}" height="17" rx="8.5" fill="#eee9df"/><rect x="${p.l}" y="${yy+3}" width="${bw}" height="17" rx="8.5" fill="${color}"><title>${esc(labels[i])}: ${v}${suffix}</title></rect>${axisText(p.l+bw+8,yy+17,`${v.toFixed(1)}${suffix}`,'start')}`;}).join('');
  return svg(w,h,title,rows);
}

export function donutChart({ segments, title }) {
  const w=300,h=260,cx=132,cy=130,r=82,stroke=26,total=segments.reduce((a,s)=>a+s.value,0); let offset=0;
  const arcs=segments.map(s=>{const length=2*Math.PI*r*s.value/total, dash=Math.max(0,length-3), part=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${stroke}" stroke-dasharray="${dash} ${2*Math.PI*r-dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})"><title>${esc(s.name)} ${s.value}%</title></circle>`; offset+=length; return part;}).join('');
  const center=`<text x="${cx}" y="${cy-4}" text-anchor="middle" class="donut-total">GDP</text><text x="${cx}" y="${cy+17}" text-anchor="middle" class="donut-caption">BY SECTOR</text>`;
  const legend=segments.map((s,i)=>`<circle cx="237" cy="${73+i*36}" r="5" fill="${s.color}"/>${axisText(248,77+i*36,`${s.name} ${s.value}%`,'start')}`).join('');
  return svg(w,h,title,`${arcs}${center}${legend}`);
}

export function pyramidChart({ bands, title }) {
  const w=660,row=18,h=bands.length*row+30,mid=325,gap=24,max=Math.max(...bands.flatMap(b=>[b.male,b.female]))*1.15,scale=220/max;
  const grid=[0,5,10].map(v=>{const xx=mid-v*scale;return `<line x1="${xx}" y1="8" x2="${xx}" y2="${h-12}" class="chart-grid"/>${axisText(xx,h-1,String(v))}<line x1="${mid+v*scale}" y1="8" x2="${mid+v*scale}" y2="${h-12}" class="chart-grid"/>${v?axisText(mid+v*scale,h-1,String(v)):''}`;}).join('');
  const rows=[...bands].reverse().map((b,i)=>{const yy=12+i*row,m=b.male*scale,f=b.female*scale;return `<rect x="${mid-gap-m}" y="${yy}" width="${m}" height="12" rx="3" fill="#0d7770"><title>Male ${b.age}: ${b.male} million</title></rect><rect x="${mid+gap}" y="${yy}" width="${f}" height="12" rx="3" fill="#e8a33d"><title>Female ${b.age}: ${b.female} million</title></rect><rect x="${mid-23}" y="${yy-1}" width="46" height="14" rx="3" fill="#fffefa"/>${axisText(mid,yy+10,b.age)}`;}).join('');
  return svg(w,h,title,`${grid}${rows}`);
}
