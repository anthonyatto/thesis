// Interactive versions of the thesis charts, drawn with Observable Plot and styled
// after the original ggplot2 (theme_gray) figures. Each function takes the matching
// CSV in assets/data (parsed with typed columns) and returns a DOM node.
import * as Plot from "https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6.17/+esm";

// Inherit the book's body font so the charts match the rest of the site.
const SERIF = "inherit";
const SANS = "inherit";
const PANEL = "#EBEBEB";
const RED = "#F8766D";
const TEAL = "#00BFC4";

const seq = (start, stop, step) =>
  Array.from({ length: Math.round((stop - start) / step) + 1 }, (_, i) => start + i * step);

// ggplot draws minor gridlines halfway between the major ones.
const minor = (ticks, [lo, hi]) => {
  const step = ticks[1] - ticks[0];
  return [ticks[0] - step / 2, ...ticks.map((t) => t + step / 2)].filter((t) => t > lo && t < hi);
};

const fixed = (v, digits = 2) => Number(v).toFixed(digits);

// A ggplot-style panel: gray background, white major and minor gridlines, axis
// titles inside the SVG, and a `marks` list drawn on top.
function chart({
  width = 800, height, marginLeft = 62, marginBottom = 52, marginRight = 6,
  xDomain, yDomain, xTicks, yTicks, xTitle = "Year", yTitle,
  titleSize = 22, tickSize = 16, marks,
}) {
  const grid = { stroke: "white", strokeOpacity: 1 };
  return Plot.plot({
    width, height, marginLeft, marginBottom, marginRight, marginTop: 4,
    style: { fontFamily: SERIF, fontSize: `${tickSize}px`, overflow: "visible", background: "none" },
    x: { domain: xDomain, ticks: xTicks, tickFormat: "d", tickSize: 4, label: null, line: false },
    y: { domain: yDomain, ticks: yTicks, tickFormat: "d", tickSize: 4, label: null, line: false },
    marks: [
      Plot.frame({ fill: PANEL, stroke: "none" }),
      Plot.gridX(minor(xTicks, xDomain), { ...grid, strokeWidth: 0.5 }),
      Plot.gridY(minor(yTicks, yDomain), { ...grid, strokeWidth: 0.5 }),
      Plot.gridX(xTicks, { ...grid, strokeWidth: 1.1 }),
      Plot.gridY(yTicks, { ...grid, strokeWidth: 1.1 }),
      Plot.text([xTitle], {
        frameAnchor: "bottom", lineAnchor: "bottom", dy: marginBottom, fontSize: titleSize,
      }),
      Plot.text([yTitle], {
        frameAnchor: "left", textAnchor: "middle", lineAnchor: "top", rotate: -90, dx: 4 - marginLeft, fontSize: titleSize,
      }),
      ...marks,
    ],
  });
}

// Title, optional subtitle and legend around a plot, like the original images.
function figure(
  { title, subtitle, legend = [], label, titleSize = 26, subtitleSize = 13, width = 800 },
  plot,
) {
  const el = (tag, css, text) => {
    const node = document.createElement(tag);
    Object.assign(node.style, css);
    if (text) node.textContent = text;
    return node;
  };
  const root = el("div", { maxWidth: `${width}px`, margin: "1em auto" });
  root.setAttribute("role", "img");
  root.setAttribute("aria-label", label);
  root.append(el("div", { fontFamily: SERIF, fontSize: `${titleSize}px`, lineHeight: 1.2 }, title));
  if (subtitle) {
    root.append(el("div", { fontFamily: SERIF, fontSize: `${subtitleSize}px`, marginBottom: "0.4em" }, subtitle));
  }
  root.append(plot);
  if (legend.length) {
    const row = el("div", {
      display: "flex", justifyContent: "center", gap: "1.2em", marginTop: "0.6em",
      fontFamily: SERIF, fontSize: "18px",
    });
    for (const { name, color, line } of legend) {
      const item = el("span", { display: "inline-flex", alignItems: "center", gap: "0.35em" });
      item.append(el("span", {
        display: "inline-block", background: color, width: line ? "1.5em" : "1em",
        height: line ? "4px" : "1em", borderRadius: line ? "2px" : "0",
      }), name);
      row.append(item);
    }
    root.append(row);
  }
  return root;
}

const tip = (data, title, options) =>
  Plot.tip(data, Plot.pointerX({ ...options, title, fontFamily: SANS, fontSize: 14 }));

const hoverGuide = (data) =>
  Plot.ruleX(data, Plot.pointerX({ x: "year", stroke: "#000", strokeOpacity: 0.35 }));

// Decimal years are quarterly: 1947 is 1947 Q1, 1947.25 is 1947 Q2, and so on.
const quarter = (year) => `${Math.floor(year)} Q${Math.round((year % 1) * 4) + 1}`;

export function laborShare(data) {
  const xDomain = [1943.6, 2027.3], yDomain = [55.5, 66.85];
  const at = (year) => data.find((d) => d.year === year);
  const points = [at(1947), at(2000), at(2016.25)];
  const [first, mid, last] = points;
  const arrowX = 2018;
  const arrows = [
    { x: arrowX, y1: first.labor_share, y2: mid.labor_share },
    { x: arrowX, y1: mid.labor_share, y2: last.labor_share },
  ];
  const text = { fontFamily: SANS };

  const plot = chart({
    height: 490, xDomain, yDomain, xTicks: seq(1947, 2017, 5), yTicks: seq(56, 66, 2),
    yTitle: "Labor Share (%)",
    marks: [
      Plot.line(data, { x: "year", y: "labor_share", stroke: "#000", strokeWidth: 1.2 }),
      Plot.ruleY(points, { y: "labor_share", x1: arrowX, x2: xDomain[1], stroke: "#000" }),
      Plot.text(points, {
        x: xDomain[1], y: "labor_share", text: (d) => String(Math.floor(d.year)), dx: -4, dy: -9,
        textAnchor: "end", fontStyle: "italic", fontSize: 15, ...text,
      }),
      Plot.arrow(arrows, {
        x1: "x", x2: "x", y1: "y1", y2: "y2", stroke: "#000", strokeWidth: 3,
        bend: false, headLength: 14, headAngle: 40,
      }),
      Plot.text(
        [{ y: (first.labor_share + mid.labor_share) / 2, t: "-25%" },
         { y: (mid.labor_share + last.labor_share) / 2, t: "-75%" }],
        { x: arrowX + 0.9, y: "y", text: "t", textAnchor: "start", fontWeight: "bold", fontSize: 23, ...text },
      ),
      Plot.dot(points, { x: "year", y: "labor_share", r: 6.5, stroke: RED, strokeWidth: 3 }),
      Plot.text([first, mid], {
        x: "year", y: "labor_share", text: (d) => d.labor_share, dx: -8, dy: -17, fontSize: 14, ...text,
      }),
      Plot.text([last], {
        x: "year", y: "labor_share", text: (d) => d.labor_share, dx: -12, textAnchor: "end",
        fontSize: 14, ...text,
      }),
      hoverGuide(data),
      Plot.dot(data, Plot.pointerX({ x: "year", y: "labor_share", r: 4.5, fill: "#000", stroke: "white" })),
      tip(data, (d) => `${quarter(d.year)}\nLabor share: ${d.labor_share}%`, { x: "year", y: "labor_share" }),
    ],
  });
  return figure({
    title: "Labor Share of Gross Value-Added Output", subtitle: "Non-farm business sector",
    label: "Line chart of the U.S. labor share of gross value added, 1947 to 2016.",
  }, plot);
}

export function wageGap(data) {
  const xDomain = [1944.5, 2023.6], yDomain = [-9.7, 208];
  const series = [
    { key: "productivity", name: "Productivity", color: RED },
    { key: "compensation", name: "Compensation", color: TEAL },
  ];
  const first = data[0], last = data[data.length - 1];
  const pivot = data.find((d) => d.year === 1979);
  const growth = (name, key, from, to) => `${name}:+${fixed((to[key] / from[key] - 1) * 100, 1)}%`;
  const block = (x, years, from, to) =>
    [years, ...series.map(({ key, name }) => growth(name, key, from, to))]
      .map((t, i) => ({ x, y: [191, 176, 161][i], t }));
  const text = { text: "t", fontFamily: SANS, fontSize: 17 };

  const plot = chart({
    height: 438, xDomain, yDomain, xTicks: seq(1950, 2020, 10), yTicks: seq(0, 200, 50),
    yTitle: "Cumulative Change",
    marks: [
      Plot.ruleX([1979], { stroke: "#000", strokeDasharray: "1,4" }),
      ...series.map(({ key, color }) =>
        Plot.line(data, { x: "year", y: key, stroke: color, strokeWidth: 4.5 })),
      ...series.flatMap(({ key, color }) => [
        Plot.dot([last], { x: "year", y: key, r: 6.5, fill: color, stroke: "none" }),
        Plot.text([last], {
          x: "year", y: key, text: (d) => `${fixed(d[key], 1)}%`, dy: -18,
          fill: color, fontWeight: "bold", fontFamily: SANS, fontSize: 16,
        }),
      ]),
      Plot.text(block(1960, "1948-1979", first, pivot), { x: "x", y: "y", ...text }),
      Plot.text(block(1997, "1979-2020", pivot, last), { x: "x", y: "y", ...text }),
      Plot.text([{ t: "Index 1979=100" }], { x: 1979.7, y: 4.8, textAnchor: "start", ...text }),
      hoverGuide(data),
      ...series.map(({ key, color }) =>
        Plot.dot(data, Plot.pointerX({ x: "year", y: key, r: 5, fill: color, stroke: "white" }))),
      tip(data, (d) => `${d.year}\n${series.map(({ key, name }) => `${name}: ${d[key]}`).join("\n")}`,
        { x: "year", y: (d) => Math.max(d.productivity, d.compensation) }),
    ],
  });
  return figure({
    title: "Productivity and Compensation Growth",
    legend: series.map(({ name, color }) => ({ name, color, line: true })),
    label: "Line chart of cumulative productivity and compensation growth, 1948 to 2020.",
  }, plot);
}

// Bars are drawn as rectangles on a numeric axis so that they share the gray panel and
// gridlines with the line charts.
const bars = (data, { y, fill, halfWidth, offset = 0 }) =>
  data.map((d) => ({
    year: d.year, x1: d.year + offset - halfWidth, x2: d.year + offset + halfWidth,
    xc: d.year + offset, value: d[y], fill,
  }));

export function devices(data) {
  const series = [
    { key: "iot", name: "IoT", color: RED, offset: -0.225 },
    { key: "non_iot", name: "Non-IoT", color: TEAL, offset: 0.225 },
  ];
  const long = series.flatMap(({ key, name, color, offset }) =>
    bars(data, { y: key, fill: color, halfWidth: 0.225, offset }).map((d) => ({ ...d, name })));

  const plot = chart({
    height: 438, xDomain: [2009.4, 2025.6], yDomain: [-1.9, 35.4],
    xTicks: seq(2010, 2025, 1), yTicks: seq(0, 30, 5), yTitle: "Connections (billions)",
    marks: [
      Plot.rectY(long, { x1: "x1", x2: "x2", y: "value", fill: "fill" }),
      Plot.text(long, {
        x: "xc", y: "value", text: "value", rotate: -90, textAnchor: "start", lineAnchor: "middle",
        dy: -4, fontFamily: SANS, fontSize: 15,
      }),
      Plot.rectY(long, Plot.pointerX({
        x: "xc", x1: "x1", x2: "x2", y: "value", fill: "none", stroke: "#000", strokeWidth: 1.5,
      })),
      tip(long, (d) => `${d.year}\n${d.name}: ${d.value} billion`, { x: "xc", y: "value" }),
    ],
  });
  return figure({
    title: "Worldwide Device Growth", subtitle: "Active internet connections",
    legend: series.map(({ name, color }) => ({ name, color })),
    label: "Bar chart of active IoT and non-IoT internet connections in billions, 2010 to 2025.",
  }, plot);
}

export function dataGrowth(data) {
  const long = bars(data, { y: "volume", fill: "#474747", halfWidth: 0.45 });

  const plot = chart({
    height: 490, xDomain: [2009.4, 2025.6], yDomain: [-8.1, 189],
    xTicks: seq(2010, 2025, 1), yTicks: seq(0, 180, 20), yTitle: "Volume (zettabytes)",
    marks: [
      Plot.rectY(long, { x1: "x1", x2: "x2", y: "value", fill: "fill" }),
      Plot.text(long, {
        x: "xc", y: "value", text: "value", lineAnchor: "bottom", dy: -2, fontFamily: SANS, fontSize: 15,
      }),
      Plot.rectY(long, Plot.pointerX({
        x: "xc", x1: "x1", x2: "x2", y: "value", fill: "none", stroke: "#000", strokeWidth: 1.5,
      })),
      tip(long, (d) => `${d.year}\nVolume: ${d.value} zettabytes`, { x: "xc", y: "value" }),
    ],
  });
  return figure({
    title: "Worldwide Data Growth", subtitle: "Volume created, captured, copied, and consumed",
    label: "Bar chart of worldwide data volume in zettabytes, 2010 to 2025.",
  }, plot);
}

// Line plots reproduced from Acemoglu & Restrepo. The series are labelled directly (at
// fixed positions, like the originals) rather than with a legend.
const WAGE_BILL = [
  { key: "wage_bill", name: "Observed Wage Bill", color: "#333333", symbol: "triangle" },
  { key: "productivity", name: "Productivity Effect", color: "#006400", symbol: "square" },
  { key: "task_content_change", name: "Change in Task Content", color: "#FF9900", symbol: "circle" },
];
const TASK_CONTENT = [
  { key: "reinstatement", name: "Reinstatement", color: "#0000FF", symbol: "square" },
  { key: "task_content_change", name: "Change in Task Content", color: "#FF9900", symbol: "circle" },
  { key: "displacement", name: "Displacement", color: "#FF0000", symbol: "triangle" },
];

function changeChart(data, { title, series, labels, xDomain, yDomain, yTicks, label }) {
  const first = data[0].year;
  const xTicks = seq(first, first + Math.floor((xDomain[1] - first) / 5) * 5, 5);

  const plot = chart({
    width: 700, height: 224, marginLeft: 56, marginBottom: 44, xDomain, yDomain, xTicks, yTicks,
    yTitle: "Change (%)", titleSize: 18, tickSize: 14,
    marks: [
      ...series.flatMap(({ key, color, symbol }) => [
        Plot.line(data, { x: "year", y: key, stroke: color, strokeWidth: 1.2 }),
        Plot.dot(data, { x: "year", y: key, symbol, r: 3.5, fill: color, stroke: color }),
      ]),
      Plot.text(series.map(({ name, color }, i) => ({ name, color, ...labels[i] })), {
        x: "x", y: "y", text: "name", fill: "color", textAnchor: "end", fontStyle: "italic",
        fontFamily: SANS, fontSize: 14,
      }),
      hoverGuide(data),
      ...series.map(({ key, color, symbol }) =>
        Plot.dot(data, Plot.pointerX({ x: "year", y: key, symbol, r: 5, fill: color, stroke: "white" }))),
      tip(data,
        (d) => `${d.year}\n${series.map(({ key, name }) => `${name}: ${fixed(d[key])}%`).join("\n")}`,
        { x: "year", y: (d) => Math.max(...series.map(({ key }) => d[key])) }),
    ],
  });
  return figure({ title, titleSize: 20, width: 700, label }, plot);
}

// `period` is "1947-1987" (Figure 5.1a) or "1987-2016" (Figure 5.1b).
export function wageBill(data, period) {
  const early = period === "1947-1987";
  return changeChart(data, {
    title: "Wage Bill", series: WAGE_BILL,
    labels: early
      ? [{ x: 1982.6, y: 97 }, { x: 1984.4, y: 58 }, { x: 1987.6, y: 12 }]
      : [{ x: 2017.5, y: 22 }, { x: 2012.8, y: 44 }, { x: 2020.4, y: -2 }],
    xDomain: early ? [1944.6, 1989.8] : [1984.4, 2020.8],
    yDomain: early ? [-9, 105] : [-12, 47], yTicks: early ? seq(0, 100, 20) : seq(-10, 40, 10),
    label: `Line chart of the change in the wage bill, the productivity effect and the change in task content, ${period}.`,
  });
}

export function taskContent(data, period) {
  const early = period === "1947-1987";
  return changeChart(data, {
    title: "Change in Labor Task Content", series: TASK_CONTENT,
    labels: early
      ? [{ x: 1983.2, y: 19.5 }, { x: 1987.7, y: -3.6 }, { x: 1983.2, y: -18.6 }]
      : [{ x: 2013, y: 12 }, { x: 2020.6, y: -5 }, { x: 2013, y: -22 }],
    xDomain: early ? [1944.6, 1989.8] : [1984.4, 2020.8],
    yDomain: early ? [-22, 22.5] : [-24, 14], yTicks: seq(-20, early ? 20 : 10, 10),
    label: `Line chart of reinstatement, displacement and the change in labor task content, ${period}.`,
  });
}
