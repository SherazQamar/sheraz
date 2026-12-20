import { createElement as h } from "react";

// One line drawing per layer, on a 240 by 240 grid.
const bar = (x, y, width, height = 10, rx = 5) => h("rect", { x, y, width, height, rx, fill: "currentColor" });
const box = (x, y, width, height, rx = 10) =>
  h("rect", { x, y, width, height, rx, fill: "none", stroke: "currentColor", strokeWidth: 3 });
const path = (d) => h("path", { d, fill: "none", stroke: "currentColor", strokeWidth: 3 });
const dot = (cx, cy, r = 8) => h("circle", { cx, cy, r, fill: "currentColor" });
const drawing = (...shapes) => h("svg", { viewBox: "0 0 240 240" }, ...shapes.flat(3));

const screen = drawing(
  box(24, 24, 192, 192),
  path("M24 60H216"),
  dot(42, 42, 5),
  dot(58, 42, 5),
  bar(44, 80, 90, 14),
  bar(44, 104, 60),
  bar(44, 130, 56, 22, 8),
  box(146, 80, 52, 72),
  bar(44, 176, 154, 18)
);

const circuit = drawing(
  box(84, 84, 72, 72),
  path("M84 120H30M156 120H210M120 84V30M120 156V210M84 100H56V50M156 140H184V190"),
  [[30, 120], [210, 120], [120, 30], [120, 210], [56, 50], [184, 190]].map(([x, y]) => dot(x, y)),
  bar(102, 112, 36, 16)
);

const ends = [60, 120, 180];
const middle = [40, 88, 152, 200];
const network = drawing(
  ends.map((y) => middle.map((m) => path(`M50 ${y}L120 ${m}L190 ${y}`))),
  ends.map((y) => [dot(50, y, 12), dot(190, y, 12)]),
  middle.map((y) => dot(120, y, 12))
);

const table = drawing(
  box(24, 24, 192, 192),
  [64, 104, 144, 184].map((y) => [
    path(`M24 ${y}H216`),
    bar(38, y - 25, 30),
    bar(96, y - 25, 44),
    bar(164, y - 25, 34),
  ]),
  path("M82 24V216M152 24V216")
);

const containers = drawing(
  [0, 1, 2].map((a) =>
    [0, 1, 2].map((b) => {
      const x = 26 + a * 66;
      const y = 26 + b * 66;
      const ribs = [14, 28, 42].map((dx) => `M${x + dx} ${y + 12}V${y + 44}`).join("");
      return [box(x, y, 56, 56), (a + b) % 2 ? bar(x + 12, y + 22, 32, 12) : path(ribs)];
    })
  )
);

export const drawings = [screen, circuit, network, table, containers];
