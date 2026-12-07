// Bespoke stats card — ukiyo-e / washi editorial theme (Fuji, pine, plum
// blossom, seigaiha waves, curved torii), cream ground, ink linework.
// No third-party rendering service — every shape below is hand-drawn SVG.

const PALETTE = {
  cream: "#F1EBE0", // card ground
  creamDeep: "#E6DEC8", // subtle vignette tint
  ink: "#3B332C", // primary text, mountain silhouette, torii
  hai: "#8A8274", // muted caption gray
  sage: "#8B9A81", // pine
  indigo: "#5C7C97", // waves, rank arc
  blush: "#D68F87", // plum blossom, sun
};

const SERIF = `"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif JP", "Iowan Old Style", Georgia, serif`;
const SANS = `"Helvetica Neue", Helvetica, Arial, "Segoe UI", sans-serif`;
const MONO = `"JetBrains Mono", "SF Mono", "Cascadia Code", Consolas, ui-monospace, monospace`;

const WIDTH = 760;
const HEIGHT = 300;

function esc(s = "") {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function seigaihaPattern(id, color, scale = 1) {
  const w = 36 * scale;
  const h = 18 * scale;
  return `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">
    <path d="M0,${h} A${w / 2},${w / 2} 0 0 1 ${w},${h}" fill="none" stroke="${color}" stroke-width="1.15" stroke-opacity="0.85" />
    <path d="M${-w / 4},${h} A${w / 4},${w / 4} 0 0 1 ${w / 4},${h}" fill="none" stroke="${color}" stroke-width="0.95" stroke-opacity="0.7" />
    <path d="M${w / 4},${h} A${w / 4},${w / 4} 0 0 1 ${(w * 3) / 4},${h}" fill="none" stroke="${color}" stroke-width="0.95" stroke-opacity="0.7" />
    <path d="M${(w * 3) / 4},${h} A${w / 4},${w / 4} 0 0 1 ${(w * 5) / 4},${h}" fill="none" stroke="${color}" stroke-width="0.95" stroke-opacity="0.7" />
  </pattern>`;
}

function plumBlossom(cx, cy, r = 7, color = PALETTE.blush) {
  const petals = [0, 72, 144, 216, 288]
    .map((deg) => {
      const a = ((deg - 90) * Math.PI) / 180;
      const px = cx + Math.cos(a) * r * 0.72;
      const py = cy + Math.sin(a) * r * 0.72;
      return `<circle cx="${px.toFixed(2)}" cy="${py.toFixed(2)}" r="${(r * 0.52).toFixed(2)}" fill="${color}" opacity="0.92" />`;
    })
    .join("");
  return `<g>
    ${petals}
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.28).toFixed(2)}" fill="${PALETTE.ink}" />
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.12).toFixed(2)}" fill="${PALETTE.cream}" />
  </g>`;
}

function woodblockVignette() {
  const vx = 22;
  const vy = 22;
  const vw = 144;
  const vh = 256;

  return `
  <g clip-path="url(#vignetteClip)">
    <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="${PALETTE.creamDeep}" fill-opacity="0.45" />
    <circle cx="122" cy="148" r="24" fill="${PALETTE.blush}" fill-opacity="0.78" />
    <circle cx="122" cy="148" r="30" fill="none" stroke="${PALETTE.blush}" stroke-opacity="0.28" stroke-width="1" />

    <path d="M 18,68 Q 52,60 76,82" fill="none" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linecap="round" />
    <path d="M 42,64 Q 54,48 68,50" fill="none" stroke="${PALETTE.ink}" stroke-width="1.5" stroke-linecap="round" />
    <g stroke="${PALETTE.sage}" stroke-width="1.6" stroke-linecap="round">
      <line x1="68" y1="50" x2="60" y2="39" /><line x1="68" y1="50" x2="68" y2="37" />
      <line x1="68" y1="50" x2="76" y2="40" /><line x1="68" y1="50" x2="81" y2="46" />
      <line x1="76" y1="82" x2="68" y2="71" /><line x1="76" y1="82" x2="77" y2="69" />
      <line x1="76" y1="82" x2="86" y2="73" /><line x1="76" y1="82" x2="90" y2="80" />
      <line x1="40" y1="65" x2="32" y2="55" /><line x1="40" y1="65" x2="41" y2="52" />
      <line x1="40" y1="65" x2="49" y2="56" />
    </g>

    <path d="M 168,104 Q 134,108 112,92" fill="none" stroke="${PALETTE.ink}" stroke-width="1.4" stroke-linecap="round" />
    ${plumBlossom(116, 94, 6.2)}
    ${plumBlossom(138, 106, 4.8)}
    ${plumBlossom(150, 92, 3.8)}

    <path d="M 20,236 Q 66,216 84,162 L 104,162 Q 122,216 168,236 Z" fill="${PALETTE.ink}" />
    <path d="M 73,182 Q 80,170 84,162 L 104,162 Q 108,170 115,182 L 107,177 L 100,185 L 94,176 L 87,185 L 80,177 Z" fill="${PALETTE.cream}" />

    <rect x="30" y="198" width="54" height="6" rx="3" fill="${PALETTE.cream}" fill-opacity="0.88" />
    <rect x="96" y="209" width="60" height="6.5" rx="3.25" fill="${PALETTE.cream}" fill-opacity="0.88" />

    <rect x="${vx}" y="232" width="${vw}" height="46" fill="url(#waveStrip)" />
    <line x1="${vx}" y1="232" x2="${vx + vw}" y2="232" stroke="${PALETTE.indigo}" stroke-opacity="0.35" stroke-width="1" />
  </g>
  <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" rx="4" fill="none" stroke="${PALETTE.ink}" stroke-opacity="0.28" stroke-width="1" />
  <rect x="${vx + 3}" y="${vy + 3}" width="${vw - 6}" height="${vh - 6}" rx="2" fill="none" stroke="${PALETTE.ink}" stroke-opacity="0.12" stroke-width="0.75" />
  `;
}

function toriiIcon(cx, cy) {
  return `<g transform="translate(${cx}, ${cy})">
    <path d="M -14,-9 Q 0,-6.5 14,-9 L 12.5,-6 Q 0,-4 -12.5,-6 Z" fill="${PALETTE.ink}" />
    <rect x="-11" y="-2" width="22" height="2.2" rx="0.6" fill="${PALETTE.ink}" />
    <rect x="-1.2" y="-5.5" width="2.4" height="3.8" fill="${PALETTE.ink}" />
    <rect x="-7.5" y="-5.5" width="2.4" height="15" fill="${PALETTE.ink}" />
    <rect x="5.1" y="-5.5" width="2.4" height="15" fill="${PALETTE.ink}" />
    <rect x="-8.5" y="8" width="4.4" height="2" rx="0.5" fill="${PALETTE.ink}" />
    <rect x="4.1" y="8" width="4.4" height="2" rx="0.5" fill="${PALETTE.ink}" />
  </g>`;
}

function gradeRing(cx, cy, r, progress, level, color) {
  const circumference = 2 * Math.PI * r;
  const dash = Math.max(0.05, Math.min(1, progress)) * circumference;

  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    const x1 = cx + Math.cos(a) * (r + 8);
    const y1 = cy + Math.sin(a) * (r + 8);
    const x2 = cx + Math.cos(a) * (r + 11);
    const y2 = cy + Math.sin(a) * (r + 11);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${PALETTE.ink}" stroke-opacity="0.2" stroke-width="1" />`;
  }).join("");

  return `
    ${ticks}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${PALETTE.creamDeep}" fill-opacity="0.35" stroke="${PALETTE.ink}" stroke-opacity="0.12" stroke-width="7" />
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"
      stroke-dasharray="${dash.toFixed(2)} ${(circumference - dash).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})" />
    <text x="${cx}" y="${cy + 6}" font-family='${SANS}' font-size="26" font-weight="700" fill="${PALETTE.ink}" text-anchor="middle">${esc(level)}</text>
    <text x="${cx}" y="${cy + 22}" font-family='${MONO}' font-size="8.5" letter-spacing="1.5" fill="${PALETTE.hai}" text-anchor="middle">RANK</text>
  `;
}

export function renderStatsCard({ name, stats, year, rank }) {
  const rows = [
    { label: "Stars", value: stats.stars, dot: PALETTE.blush },
    { label: `Commits '${String(year).slice(2)}`, value: stats.commitsThisYear, dot: PALETTE.indigo },
    { label: "Pull Reqs", value: stats.pullRequests, dot: PALETTE.sage },
    { label: "Issues", value: stats.issues, dot: PALETTE.blush },
    { label: "Repos", value: stats.publicRepos, dot: PALETTE.indigo },
  ];

  const colLeft = 196;
  const listRight = 486;
  const rowStartY = 100;
  const rowGap = 33;

  const rowsSvg = rows
    .map((row, i) => {
      const y = rowStartY + i * rowGap;
      const leaderStart = colLeft + 114;
      const leaderEnd = listRight - 46;
      return `
        <circle cx="${colLeft + 3}" cy="${y - 4}" r="2.8" fill="${row.dot}" />
        <text x="${colLeft + 15}" y="${y}" font-family='${MONO}' font-size="11.5" letter-spacing="1.1" fill="${PALETTE.hai}">${esc(row.label.toUpperCase())}</text>
        <line x1="${leaderStart}" y1="${y - 3.5}" x2="${leaderEnd}" y2="${y - 3.5}" stroke="${PALETTE.ink}" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="1.5 4.5" />
        <text x="${listRight}" y="${y}" font-family='${MONO}' font-size="16.5" font-weight="600" fill="${PALETTE.ink}" text-anchor="end">${row.value}</text>
      `;
    })
    .join("");

  const ringCx = 626;
  const ringCy = rowStartY + ((rows.length - 1) * rowGap) / 2 - 4;

  return `<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GitHub stats for ${esc(name)}">
  <defs>
    ${seigaihaPattern("waveStrip", PALETTE.indigo, 0.85)}
    <clipPath id="vignetteClip">
      <rect x="22" y="22" width="144" height="256" rx="4" />
    </clipPath>
  </defs>

  <rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" rx="10" fill="${PALETTE.cream}" />
  <rect x="1" y="1" width="${WIDTH - 2}" height="${HEIGHT - 2}" rx="9.5" fill="none" stroke="${PALETTE.ink}" stroke-opacity="0.18" stroke-width="1" />
  <rect x="6" y="6" width="${WIDTH - 12}" height="${HEIGHT - 12}" rx="6.5" fill="none" stroke="${PALETTE.ink}" stroke-opacity="0.07" stroke-width="0.75" />

  ${woodblockVignette()}

  <text x="${colLeft}" y="46" font-family='${SANS}' font-size="18" font-weight="700" letter-spacing="0.4" fill="${PALETTE.ink}">GitHub Stats</text>

  <line x1="${colLeft}" y1="62" x2="${WIDTH - 30}" y2="62" stroke="${PALETTE.ink}" stroke-opacity="0.16" stroke-width="1" />

  ${rowsSvg}
  ${gradeRing(ringCx, ringCy, 46, rank.progress, rank.level, PALETTE.indigo)}

  <line x1="${colLeft}" y1="${HEIGHT - 44}" x2="${WIDTH - 30}" y2="${HEIGHT - 44}" stroke="${PALETTE.ink}" stroke-opacity="0.1" stroke-width="1" />
  <text x="${colLeft}" y="${HEIGHT - 23}" font-family='${SERIF}' font-style="italic" font-size="10.5" fill="${PALETTE.hai}">numbers? meh.</text>
  <text x="${WIDTH - 64}" y="${HEIGHT - 23}" font-family='${MONO}' font-size="10" fill="${PALETTE.hai}" text-anchor="end">github.com/fal3n-4ngel</text>
  ${toriiIcon(WIDTH - 40, HEIGHT - 26)}
</svg>`;
}
