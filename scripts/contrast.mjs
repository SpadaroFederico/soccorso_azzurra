// Calcolo contrasto WCAG 2.x per le coppie testo/fondo dei design token.
const L = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
export const ratio = (a, b) => { const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const pairs = process.argv.slice(2).length ? process.argv.slice(2).map((p) => p.split('/')) : [];
for (const [fg, bg] of pairs) { const r = ratio(fg, bg); console.log(`${fg} su ${bg}: ${r.toFixed(2)}:1 ${r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA-large/UI' : 'FAIL'}`); }
