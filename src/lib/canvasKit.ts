/** Small drawing helpers shared by the 2D canvas visuals. */

export type Ctx = CanvasRenderingContext2D;

export interface Point {
  x: number;
  y: number;
}

export interface Scene {
  w: number;
  h: number;
  /** Seconds since the start of the story. */
  t: number;
  pointer: Point | null;
}

export const MONO =
  '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "Noto Sans TC", "Microsoft JhengHei", monospace';
export const SANS =
  '"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
export const SERIF =
  'Newsreader, "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, "Noto Serif TC", "Songti TC", "PMingLiU", serif';

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

/** Linear 0→1 progress of `t` between `from` and `to`. */
export const span = (t: number, from: number, to: number) =>
  clamp01((t - from) / (to - from));

/** Eased 0→1 progress of `t` between `from` and `to`. */
export function ramp(t: number, from: number, to: number) {
  const u = span(t, from, to);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}

/** Stable pseudo-random value in [0, 1) for an integer seed. */
export function hash(seed: number) {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Paint with the current alpha multiplied by `alpha`; skipped when invisible. */
export function fade(ctx: Ctx, alpha: number, paint: () => void) {
  if (alpha <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= Math.min(1, alpha);
  paint();
  ctx.restore();
}

interface TextStyle {
  color: string;
  size?: number;
  font?: string;
  weight?: number;
  align?: CanvasTextAlign;
}

export function text(
  ctx: Ctx,
  value: string,
  x: number,
  y: number,
  { color, size = 11, font = MONO, weight = 500, align = "left" }: TextStyle,
) {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
}

const CJK_CHAR = /[\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/;
const NO_LINE_START = /^[，。、：；！？））」』】》％·.,:;!?)\]]$/;

/** Word- and CJK-aware wrapped text. Returns the baseline of the last line drawn. */
export function paragraph(
  ctx: Ctx,
  value: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  style: TextStyle,
) {
  ctx.font = `${style.weight ?? 500} ${style.size ?? 11}px ${style.font ?? MONO}`;
  // Fast path for pure Latin/space-delimited text keeps original spacing intact.
  if (!CJK_CHAR.test(value)) {
    let current = "";
    let baseline = y;
    for (const word of value.split(" ")) {
      const next = current ? `${current} ${word}` : word;
      if (current && ctx.measureText(next).width > maxWidth) {
        text(ctx, current, x, baseline, style);
        baseline += lineHeight;
        current = word;
      } else {
        current = next;
      }
    }
    text(ctx, current, x, baseline, style);
    return baseline;
  }

  // Tokenize into CJK single glyphs, Latin/number runs, and spaces.
  const tokens =
    value.match(/[\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]|[^\s\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]+|\s+/g) ??
    [value];
  let current = "";
  let baseline = y;
  for (const token of tokens) {
    if (/^\s+$/.test(token)) {
      if (current && !current.endsWith(" ")) current += " ";
      continue;
    }
    const next = current + token;
    if (current && !NO_LINE_START.test(token) && ctx.measureText(next).width > maxWidth) {
      text(ctx, current.trimEnd(), x, baseline, style);
      baseline += lineHeight;
      current = token;
    } else {
      current = next;
    }
  }
  if (current.trim()) text(ctx, current.trimEnd(), x, baseline, style);
  return baseline;
}

export function line(
  ctx: Ctx,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 1,
  dash?: number[],
) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (dash) ctx.setLineDash(dash);
  ctx.stroke();
  if (dash) ctx.setLineDash([]);
}

interface BoxStyle {
  fill?: string;
  stroke?: string;
  width?: number;
  dash?: number[];
}

export function box(
  ctx: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  { fill, stroke, width = 1, dash }: BoxStyle,
) {
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, Math.max(0, w), Math.max(0, h));
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash);
    ctx.strokeRect(x, y, Math.max(0, w), Math.max(0, h));
    if (dash) ctx.setLineDash([]);
  }
}

export function dot(ctx: Ctx, x: number, y: number, r: number, color: string) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

/** Point on the cubic used by {@link link}. */
export function linkPoint(a: Point, b: Point, u: number): Point {
  const mx = (a.x + b.x) / 2;
  const v = 1 - u;
  const k0 = v * v * v;
  const k1 = 3 * v * v * u;
  const k2 = 3 * v * u * u;
  const k3 = u * u * u;
  return {
    x: k0 * a.x + (k1 + k2) * mx + k3 * b.x,
    y: (k0 + k1) * a.y + (k2 + k3) * b.y,
  };
}

/** Horizontal-ease connector between two points. */
export function link(ctx: Ctx, a: Point, b: Point, color: string, width = 1) {
  const mx = (a.x + b.x) / 2;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.bezierCurveTo(mx, a.y, mx, b.y, b.x, b.y);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}
