import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = join(process.cwd(), 'src', 'assets', 'previews');
mkdirSync(OUT, { recursive: true });

const rect = (x, y, w, h, fill = '#ffffff', stroke = '#e5e5e5', r = 8, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1" ${extra}/>`;
const line = (x1, y1, x2, y2, stroke = '#e5e5e5', width = 1, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const txt = (x, y, s, size = 12, fill = '#0a0a0a', weight = 600, extra = '') =>
  `<text x="${x}" y="${y}" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${s}</text>`;
const circle = (cx, cy, r, fill = '#0a0a0a', extra = '') =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;

const chrome = (title) => `
  <rect width="800" height="500" fill="#f5f5f5"/>
  <rect x="0" y="0" width="800" height="46" fill="#ffffff"/>
  ${line(0, 46, 800, 46)}
  ${rect(14, 11, 24, 24, '#0a0a0a', '#0a0a0a', 5)}
  ${circle(26, 23, 5, '#f97316')}
  ${txt(46, 28, 'IPDC', 14, '#0a0a0a', 800, 'letter-spacing="1.5"')}
  ${txt(96, 28, 'DEPTH CREATES ADVANTAGE', 7.5, '#a3a3a3', 700, 'letter-spacing="1.4"')}
  ${rect(676, 13, 108, 20, '#0a0a0a', '#0a0a0a', 10)}
  ${txt(730, 27, 'PORTAL', 8.5, '#ffffff', 700, 'text-anchor="middle" letter-spacing="1"')}
  <rect x="0" y="46" width="52" height="454" fill="#ffffff"/>
  ${line(52, 46, 52, 500)}
  <path d="M 0 228 A 46 46 0 0 1 46 274 L 0 274 Z" fill="#0a0a0a"/>
  ${circle(24, 238, 4, '#f97316')}
  ${circle(24, 256, 4, '#525252')}
  ${[96, 138, 180, 320, 362].map((y) => rect(14, y, 24, 24, '#fafafa', '#e5e5e5', 6)).join('')}
  ${txt(72, 76, title, 17, '#0a0a0a', 700)}
  ${line(72, 86, 780, 86)}
`;

const statCard = (x, label, value, accent = false) => `
  ${rect(x, 102, 164, 74)}
  ${txt(x + 14, 124, label, 9, '#a3a3a3', 700, 'letter-spacing="0.8"')}
  ${txt(x + 14, 156, value, 22, accent ? '#f97316' : '#0a0a0a', 800)}
  ${rect(x + 120, 140, 30, 4, accent ? '#f97316' : '#0a0a0a', 'none', 2)}
`;

const pages = {
  dashboard: () => `
    ${statCard(72, 'ACTIVE PROJECTS', '12')}
    ${statCard(248, 'TASKS DONE', '148', true)}
    ${statCard(424, 'MEMBERS', '36')}
    ${statCard(600, 'ATTENDANCE', '92%')}
    ${rect(72, 190, 444, 176)}
    ${txt(90, 214, 'Activity Overview', 11, '#0a0a0a', 700)}
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const h = [58, 88, 44, 106, 72, 96, 62, 84][i];
      return rect(96 + i * 50, 344 - h, 28, h, i === 3 ? '#f97316' : '#0a0a0a', 'none', 4);
    }).join('')}
    ${rect(530, 190, 250, 176)}
    ${txt(548, 214, 'Completion', 11, '#0a0a0a', 700)}
    ${circle(655, 288, 52, 'none', 'stroke="#e5e5e5" stroke-width="14"')}
    <circle cx="655" cy="288" r="52" fill="none" stroke="#0a0a0a" stroke-width="14" stroke-dasharray="245 327" transform="rotate(-90 655 288)"/>
    <circle cx="655" cy="288" r="52" fill="none" stroke="#f97316" stroke-width="14" stroke-dasharray="65 327" stroke-dashoffset="-250" transform="rotate(-90 655 288)"/>
    ${txt(655, 293, '75%', 18, '#0a0a0a', 800, 'text-anchor="middle"')}
    ${rect(72, 380, 708, 100)}
    ${txt(90, 404, 'Recent Activity', 11, '#0a0a0a', 700)}
    ${[0, 1, 2].map((i) => `
      ${line(90, 418 + i * 20, 762, 418 + i * 20)}
      ${circle(102, 428 + i * 20, 5, i === 0 ? '#f97316' : '#0a0a0a')}
      ${rect(118, 424 + i * 20, 190 - i * 25, 7, '#d4d4d4', 'none', 3)}
      ${rect(640, 422 + i * 20, 70, 11, '#f4f4f5', '#e5e5e5', 5)}
    `).join('')}
  `,

  projects: () => `
    ${[0, 1, 2].map((col) => {
      const x = 72 + col * 240;
      return `
        ${rect(x, 102, 224, 378, '#fafafa')}
        ${rect(x + 12, 114, 90, 9, '#0a0a0a', 'none', 4)}
        ${rect(x + 190, 112, 22, 13, '#f97316', 'none', 6)}
        ${[0, 1, 2].map((row) => {
          const y = 140 + row * 108;
          return `
            ${rect(x + 12, y, 200, 94)}
            ${rect(x + 24, y + 14, 42, 12, col === 1 && row === 1 ? '#f97316' : '#0a0a0a', 'none', 6)}
            ${rect(x + 24, y + 36, 150, 8, '#404040', 'none', 3)}
            ${rect(x + 24, y + 52, 116, 6, '#d4d4d4', 'none', 3)}
            ${rect(x + 24, y + 74, 152, 5, '#e5e5e5', 'none', 3)}
            ${rect(x + 24, y + 74, 60 + row * 35, 5, col === 1 ? '#f97316' : '#0a0a0a', 'none', 3)}
          `;
        }).join('')}
      `;
    }).join('')}
  `,

  teams: () => `
    ${rect(72, 98, 400, 30, '#ffffff')}
    ${txt(88, 117, 'Search members...', 10, '#a3a3a3', 500)}
    ${rect(500, 98, 100, 30, '#0a0a0a', '#0a0a0a', 7)}
    ${txt(550, 117, 'Directory', 10, '#ffffff', 700, 'text-anchor="middle"')}
    ${[0, 1, 2, 3, 4, 5].map((i) => {
      const x = 72 + (i % 3) * 240;
      const y = 144 + Math.floor(i / 3) * 164;
      return `
        ${rect(x, y, 224, 148)}
        ${circle(x + 36, y + 36, 18, i === 1 ? '#f97316' : '#0a0a0a')}
        ${rect(x + 64, y + 26, 96, 9, '#171717', 'none', 4)}
        ${rect(x + 64, y + 42, 62, 7, '#a3a3a3', 'none', 3)}
        ${rect(x + 16, y + 72, 68, 16, '#f4f4f5', '#e5e5e5', 8)}
        ${line(x + 16, y + 100, x + 208, y + 100)}
        ${rect(x + 16, y + 112, 160, 6, '#d4d4d4', 'none', 3)}
        ${rect(x + 16, y + 126, 110, 6, '#e5e5e5', 'none', 3)}
      `;
    }).join('')}
  `,

  tasks: () => `
    ${[0, 1, 2, 3].map((i) => rect(72 + i * 92, 98, 82, 22, i === 0 ? '#0a0a0a' : '#ffffff', i === 0 ? '#0a0a0a' : '#e5e5e5', 6)).join('')}
    ${rect(72, 132, 490, 348)}
    ${[0, 1, 2, 3, 4, 5].map((i) => {
      const y = 154 + i * 52;
      return `
        ${line(88, y + 38, 546, y + 38)}
        ${rect(88, y + 8, 14, 14, '#ffffff', '#a3a3a3', 3)}
        ${rect(114, y + 10, 160 + (i % 3) * 30, 8, '#262626', 'none', 3)}
        ${rect(114, y + 24, 94, 5, '#d4d4d4', 'none', 3)}
        ${rect(450, y + 6, 86, 18, i % 2 ? '#f4f4f5' : '#0a0a0a', 'none', 9)}
      `;
    }).join('')}
    ${rect(578, 132, 202, 348)}
    ${txt(596, 158, 'Project Progress', 11, '#0a0a0a', 700)}
    ${circle(679, 250, 56, 'none', 'stroke="#e5e5e5" stroke-width="14"')}
    <circle cx="679" cy="250" r="56" fill="none" stroke="#f97316" stroke-width="14" stroke-dasharray="270 352" transform="rotate(-90 679 250)"/>
    ${txt(679, 255, '78%', 19, '#0a0a0a', 800, 'text-anchor="middle"')}
    ${[0, 1, 2].map((i) => `
      ${rect(596, 336 + i * 40, 166, 7, '#e5e5e5', 'none', 3)}
      ${rect(596, 336 + i * 40, [130, 92, 150][i], 7, i === 0 ? '#f97316' : '#0a0a0a', 'none', 3)}
    `).join('')}
  `,

  attendance: () => `
    ${statCard(72, 'PRESENT', '92%', true)}
    ${statCard(248, 'ON LEAVE', '04')}
    ${statCard(424, 'LATE', '02')}
    ${rect(72, 190, 470, 290)}
    ${txt(90, 216, 'Attendance Calendar', 11, '#0a0a0a', 700)}
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => txt(104 + i * 62, 244, ['M', 'T', 'W', 'T', 'F', 'S', 'S'][i], 9, '#a3a3a3', 700, 'text-anchor="middle"')).join('')}
    ${Array.from({ length: 28 }, (_, i) => {
      const x = 80 + (i % 7) * 62;
      const y = 256 + Math.floor(i / 7) * 52;
      const fill = i === 9 || i === 17 ? '#f97316' : i % 5 === 0 ? '#f4f4f5' : '#0a0a0a';
      return `${rect(x, y, 48, 38, fill, '#e5e5e5', 6)}${txt(x + 24, y + 23, String(i + 1), 10, fill === '#f4f4f5' ? '#0a0a0a' : '#ffffff', 700, 'text-anchor="middle"')}`;
    }).join('')}
    ${rect(558, 190, 222, 290)}
    ${txt(576, 216, 'Leave Requests', 11, '#0a0a0a', 700)}
    ${[0, 1, 2].map((i) => `
      ${rect(574, 232 + i * 78, 190, 66, '#fafafa')}
      ${circle(592, 254 + i * 78, 10, '#0a0a0a')}
      ${rect(610, 246 + i * 78, 90, 8, '#262626', 'none', 3)}
      ${rect(610, 260 + i * 78, 64, 6, '#a3a3a3', 'none', 3)}
      ${rect(588, 274 + i * 78, 76, 15, i === 0 ? '#f97316' : '#0a0a0a', 'none', 7)}
    `).join('')}
  `,

  meetings: () => `
    ${rect(72, 102, 300, 378)}
    ${txt(90, 128, 'Upcoming Meetings', 11, '#0a0a0a', 700)}
    ${[0, 1, 2, 3].map((i) => `
      ${rect(88, 146 + i * 80, 268, 68, '#fafafa')}
      ${rect(100, 158 + i * 80, 42, 16, i === 0 ? '#f97316' : '#0a0a0a', 'none', 5)}
      ${rect(152, 160 + i * 80, 150, 8, '#262626', 'none', 3)}
      ${rect(152, 176 + i * 80, 110, 6, '#a3a3a3', 'none', 3)}
      ${rect(100, 190 + i * 80, 190, 5, '#e5e5e5', 'none', 3)}
    `).join('')}
    ${rect(388, 102, 392, 378)}
    ${txt(406, 128, 'Schedule', 11, '#0a0a0a', 700)}
    ${[0, 1, 2, 3, 4].map((i) => line(406, 160 + i * 62, 762, 160 + i * 62)).join('')}
    ${[['10:00', 176, 0, 48], ['11:30', 238, 1, 62], ['14:00', 300, 0, 1], ['15:30', 362, 1, 44]].map(([t, y, col, w]) =>
      `${txt(406, y + 4, t, 9, '#a3a3a3', 600)}${rect(452 + col * 150, y - 12, 136 + w, 42, col === 0 ? '#0a0a0a' : '#f97316', 'none', 6)}`
    ).join('')}
  `,

  documents: () => `
    ${rect(72, 98, 708, 86, '#fafafa', '#d4d4d4', 8, 'stroke-dasharray="6 5"')}
    ${circle(426, 132, 14, '#0a0a0a')}
    ${txt(426, 137, '+', 18, '#ffffff', 700, 'text-anchor="middle"')}
    ${txt(426, 162, 'Drop files here or browse', 10, '#737373', 600, 'text-anchor="middle"')}
    ${[0, 1, 2, 3].map((i) => rect(72 + i * 110, 200, 98, 28, i === 0 ? '#0a0a0a' : '#ffffff', i === 0 ? '#0a0a0a' : '#e5e5e5', 8)).join('')}
    ${rect(72, 244, 708, 236)}
    ${[0, 1, 2, 3, 4].map((i) => {
      const y = 262 + i * 42;
      return `
        ${line(88, y + 32, 764, y + 32)}
        ${rect(90, y + 5, 22, 22, i % 2 ? '#f97316' : '#0a0a0a', 'none', 5)}
        ${rect(124, y + 10, 190 - i * 18, 8, '#262626', 'none', 3)}
        ${rect(590, y + 9, 56, 8, '#d4d4d4', 'none', 3)}
        ${rect(680, y + 5, 64, 16, '#f4f4f5', '#e5e5e5', 8)}
      `;
    }).join('')}
  `,

  analytics: () => `
    ${statCard(72, 'ENGAGEMENT', '84%', true)}
    ${statCard(248, 'EVENTS', '26')}
    ${statCard(424, 'REACH', '1.2k')}
    ${rect(600, 102, 180, 74)}
    ${txt(614, 124, 'GROWTH', 9, '#a3a3a3', 700)}
    ${txt(614, 156, '+18%', 22, '#f97316', 800)}
    ${rect(72, 190, 470, 290)}
    ${txt(90, 216, 'Engagement Trend', 11, '#0a0a0a', 700)}
    ${[0, 1, 2, 3].map((i) => line(96, 250 + i * 52, 518, 250 + i * 52)).join('')}
    <polyline points="96,352 156,320 216,332 276,280 336,292 396,248 456,260 518,228" fill="none" stroke="#0a0a0a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="96,376 156,362 216,344 276,350 336,318 396,326 456,296 518,286" fill="none" stroke="#f97316" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${rect(558, 190, 222, 290)}
    ${txt(576, 216, 'By Category', 11, '#0a0a0a', 700)}
    ${circle(669, 306, 62, 'none', 'stroke="#e5e5e5" stroke-width="18"')}
    <circle cx="669" cy="306" r="62" fill="none" stroke="#0a0a0a" stroke-width="18" stroke-dasharray="200 389" transform="rotate(-90 669 306)"/>
    <circle cx="669" cy="306" r="62" fill="none" stroke="#f97316" stroke-width="18" stroke-dasharray="110 389" stroke-dashoffset="-205" transform="rotate(-90 669 306)"/>
  `,

  announcements: () => `
    ${rect(72, 102, 708, 116, '#0a0a0a', '#0a0a0a', 10)}
    ${rect(72, 102, 6, 116, '#f97316', 'none', 3)}
    ${rect(96, 126, 66, 16, '#f97316', 'none', 8)}
    ${rect(96, 156, 400, 12, '#ffffff', 'none', 4)}
    ${rect(96, 178, 290, 8, '#a3a3a3', 'none', 4)}
    ${[0, 1, 2].map((i) => `
      ${rect(72, 238 + i * 80, 708, 68)}
      ${circle(104, 272 + i * 80, 16, i === 1 ? '#f97316' : '#0a0a0a')}
      ${rect(134, 258 + i * 80, 220 - i * 20, 9, '#262626', 'none', 3)}
      ${rect(134, 276 + i * 80, 380 - i * 40, 7, '#d4d4d4', 'none', 3)}
      ${rect(700, 260 + i * 80, 58, 10, '#f4f4f5', '#e5e5e5', 5)}
    `).join('')}
  `,

  notifications: () => `
    ${rect(72, 98, 708, 30, '#ffffff')}
    ${txt(88, 117, 'All notifications', 10, '#a3a3a3', 600)}
    ${rect(690, 102, 78, 22, '#0a0a0a', '#0a0a0a', 6)}
    ${txt(729, 117, 'Mark read', 9, '#ffffff', 700, 'text-anchor="middle"')}
    ${[0, 1, 2, 3, 4, 5].map((i) => `
      ${rect(72, 140 + i * 56, 708, 48, i % 3 === 0 ? '#fafafa' : '#ffffff')}
      ${circle(100, 164 + i * 56, 12, i % 2 ? '#f97316' : '#0a0a0a')}
      ${rect(124, 154 + i * 56, 220 - i * 15, 8, '#262626', 'none', 3)}
      ${rect(124, 170 + i * 56, 340 - i * 25, 6, '#d4d4d4', 'none', 3)}
      ${rect(710, 158 + i * 56, 52, 8, '#e5e5e5', 'none', 4)}
    `).join('')}
  `,

  profile: () => `
    ${rect(72, 98, 708, 108, '#0a0a0a', '#0a0a0a', 10)}
    ${circle(132, 152, 34, '#f97316')}
    ${rect(182, 128, 160, 13, '#ffffff', 'none', 4)}
    ${rect(182, 150, 110, 9, '#a3a3a3', 'none', 4)}
    ${rect(182, 168, 78, 16, '#f97316', 'none', 8)}
    ${rect(72, 222, 340, 258)}
    ${txt(92, 248, 'Skills & Expertise', 11, '#0a0a0a', 700)}
    ${[0, 1, 2, 3, 4, 5].map((i) => rect(92 + (i % 3) * 102, 268 + Math.floor(i / 3) * 42, 92, 28, i === 1 ? '#f97316' : '#f4f4f5', i === 1 ? '#f97316' : '#e5e5e5', 6)).join('')}
    ${[0, 1, 2].map((i) => `
      ${rect(92, 372 + i * 34, 300, 7, '#e5e5e5', 'none', 3)}
      ${rect(92, 372 + i * 34, [240, 170, 210][i], 7, i === 0 ? '#f97316' : '#0a0a0a', 'none', 3)}
    `).join('')}
    ${rect(428, 222, 352, 258)}
    ${txt(448, 248, 'Edit Profile', 11, '#0a0a0a', 700)}
    ${[0, 1, 2, 3].map((i) => `
      ${rect(448, 266 + i * 48, 312, 36, '#fafafa', '#e5e5e5', 6)}
      ${rect(460, 280 + i * 48, 110 - i * 10, 8, '#d4d4d4', 'none', 3)}
    `).join('')}
    ${rect(448, 442, 100, 26, '#0a0a0a', '#0a0a0a', 6)}
  `,
};

for (const [slug, body] of Object.entries(pages)) {
  const title = slug.charAt(0).toUpperCase() + slug.slice(1);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">${chrome(title)}${body()}</svg>`;
  writeFileSync(join(OUT, `${slug}.svg`), svg);
}
console.log(`Generated ${Object.keys(pages).length} page previews in ${OUT}`);
