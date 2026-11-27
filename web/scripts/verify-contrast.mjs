import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(new URL("../src/app/globals.css", import.meta.url), "utf8");
const tokens = new Map([...css.matchAll(/--color-([\w-]+):\s*(#[\da-f]{6}|var\(--color-[\w-]+\));/gi)]
  .map(([, name, value]) => [name, value]));

assert.deepEqual(
  Object.fromEntries([...tokens].filter(([name]) => name.startsWith("brand-"))),
  { "brand-red": "#c8102e", "brand-blue": "#003b71", "brand-yellow": "#f4b41a" },
  "Official brand palette",
);

function luminance(name) {
  const token = tokens.get(name);
  assert.ok(token, `Missing color token: ${name}`);
  if (token.startsWith("var(")) return luminance(token.slice(12, -1));

  const channels = token.slice(1).match(/../g).map((channel) => {
    const value = parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

const pairs = [
  ["ink", "surface", 4.5],
  ["muted", "surface", 4.5],
  ["muted", "warm", 4.5],
  ["link", "surface", 4.5],
  ["link", "warm", 4.5],
  ["link", "warm-accent", 4.5],
  ["link-active", "surface", 4.5],
  ["link-active", "warm", 4.5],
  ["on-action", "action", 4.5],
  ["on-action", "action-hover", 4.5],
  ["on-action", "action-active", 4.5],
  ["focus", "surface", 3],
  ["focus", "warm", 3],
];

for (const [text, surface, minimum] of pairs) {
  const a = luminance(text);
  const b = luminance(surface);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  assert.ok(ratio >= minimum, `${text} / ${surface} must reach ${minimum}:1`);
  console.log(`${text} / ${surface}: ${ratio.toFixed(2)}:1`);
}
