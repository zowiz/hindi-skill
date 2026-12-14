import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { loadFont as loadBask } from "@remotion/google-fonts/LibreBaskerville";
import { loadFont as loadDevaSans } from "@remotion/google-fonts/NotoSansDevanagari";
import { loadFont as loadDevaSerif } from "@remotion/google-fonts/NotoSerifDevanagari";

export const FPS = 30;
const _oswald = loadOswald("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily;
const _devaSans = loadDevaSans("normal", { weights: ["600", "700", "800"], subsets: ["devanagari"] }).fontFamily;
const _bask = loadBask("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;
const _baskI = loadBask("italic", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const _devaSerif = loadDevaSerif("normal", { weights: ["400", "700"], subsets: ["devanagari"] }).fontFamily;
export const OSWALD = `${_oswald}, ${_devaSans}, sans-serif`;
export const SERIF = `${_bask}, ${_devaSerif}, serif`;
export const SERIF_I = `${_baskI}, ${_devaSerif}, serif`;

export const C = {
  ink: "#171717", paper: "#F5F5F3", yellow: "#20A176", red: "#155B47", green: "#20A176",
  sea: "#DDEBE5", land: "#E9EFEB", italy: "#CDE5D9", silver: "#E9E9E7", steel: "#8A9690",
  dark: "#155B47", blue: "#238A69", glass: "#173F34",
};

/* ---------- look: narrator time map + texture level ----------
   Scenes are timed on the base (Andrew) timeline. `real`/`base` map the actual narrator's time onto it,
   so the same scenes follow any read of the same script. rich = heavier Vox texture pack. dy = layout shift. */
export type Look = { real: number[]; base: number[]; rich: boolean; dy: number; wide?: boolean };
export const BASE_LOOK: Look = { real: [], base: [], rich: false, dy: 0 };
export const LookCtx = createContext<Look>(BASE_LOOK);
export const useLook = () => useContext(LookCtx);
const lerpMap = (x: number, xs: number[], ys: number[]) => {
  if (!xs.length) return x;
  if (x <= xs[0]) return ys[0] + (x - xs[0]);
  if (x >= xs[xs.length - 1]) return ys[ys.length - 1] + (x - xs[xs.length - 1]);
  let lo = 0, hi = xs.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] <= x) lo = m; else hi = m; }
  return ys[lo] + ((x - xs[lo]) / (xs[hi] - xs[lo])) * (ys[hi] - ys[lo]);
};
export const toBase = (L: Look, real: number) => lerpMap(real, L.real, L.base);
export const toReal = (L: Look, base: number) => lerpMap(base, L.base, L.real);

/** base-timeline time (s) inside a Sequence that starts at real second `s` */
export const useT = (s: number) => {
  const f = useCurrentFrame();
  return toBase(useLook(), f / FPS + s);
};
export const ramp = (t: number, a: number, b: number, ease: (n: number) => number = Easing.inOut(Easing.cubic)) =>
  interpolate(t, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
export const pop = (t: number, a: number, damping = 11, stiffness = 170) =>
  t < a ? 0 : spring({ frame: (t - a) * FPS, fps: FPS, config: { damping, stiffness, mass: 0.8 } });

/** Clean infographic canvas: warm off-white with a restrained green dot motif. */
export const PaperBG: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 94% 8%, rgba(32,161,118,0.12) 0 3px, transparent 3.5px) 0 0 / 24px 24px, #F5F5F3", overflow: "hidden" }}>
    <AbsoluteFill style={{ borderLeft: "20px solid #20A176", opacity: 0.95, width: 20 }} />
  </AbsoluteFill>
);

/** Keep the infographic crisp: no film grain, scratches, vignette or flicker. */
export const PaperOverlay: React.FC = () => null;

const DOT = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="7" height="7"><circle cx="3.5" cy="3.5" r="1.25" fill="#000" fill-opacity="0.16"/></svg>`);

/** SVG filters: #cut = white cut-out border + shadow; #cutx = printed cut-out (paper tooth + halftone) + border + shadow;
    #tex = printed texture only (for maps); #shadow = shadow only */
export const Defs: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <defs>
      <filter id="cut" x="-20%" y="-20%" width="140%" height="150%" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius="8" result="d" />
        <feFlood floodColor="#FFFFFF" result="w" />
        <feComposite in="w" in2="d" operator="in" result="border" />
        <feGaussianBlur in="d" stdDeviation="9" result="b" />
        <feOffset in="b" dx="8" dy="14" result="o" />
        <feFlood floodColor="#000000" floodOpacity="0.33" />
        <feComposite in2="o" operator="in" result="shadow" />
        <feMerge><feMergeNode in="shadow" /><feMergeNode in="border" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id="cutx" x="-20%" y="-20%" width="140%" height="150%" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d" />
        <feFlood floodColor="#FBF7EC" result="w" />
        <feComposite in="w" in2="d" operator="in" result="border" />
        <feImage href={`data:image/svg+xml,${DOT}`} x="0" y="0" width="7" height="7" result="dot" />
        <feTile in="dot" result="dots" />
        <feComposite in="dots" in2="SourceAlpha" operator="in" result="dotsIn" />
        <feMerge result="card"><feMergeNode in="border" /><feMergeNode in="SourceGraphic" /><feMergeNode in="dotsIn" /></feMerge>
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7" result="n" />
        <feColorMatrix in="n" type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1" result="ng" />
        <feComponentTransfer in="ng" result="tooth">
          <feFuncR type="linear" slope="0.35" intercept="0.74" /><feFuncG type="linear" slope="0.35" intercept="0.73" /><feFuncB type="linear" slope="0.35" intercept="0.70" />
        </feComponentTransfer>
        <feBlend in="card" in2="tooth" mode="multiply" result="printed" />
        <feComposite in="printed" in2="d" operator="in" result="clipped" />
        <feGaussianBlur in="d" stdDeviation="10" result="b" />
        <feOffset in="b" dx="9" dy="16" result="o" />
        <feFlood floodColor="#2A1A08" floodOpacity="0.36" />
        <feComposite in2="o" operator="in" result="shadow" />
        <feMerge><feMergeNode in="shadow" /><feMergeNode in="clipped" /></feMerge>
      </filter>
      <filter id="tex" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href={`data:image/svg+xml,${DOT}`} x="0" y="0" width="7" height="7" result="dot" />
        <feTile in="dot" result="dots" />
        <feComposite in="dots" in2="SourceAlpha" operator="in" result="dotsIn" />
        <feMerge result="card"><feMergeNode in="SourceGraphic" /><feMergeNode in="dotsIn" /></feMerge>
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="3" result="n" />
        <feColorMatrix in="n" type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1" result="ng" />
        <feComponentTransfer in="ng" result="tooth">
          <feFuncR type="linear" slope="0.3" intercept="0.78" /><feFuncG type="linear" slope="0.3" intercept="0.77" /><feFuncB type="linear" slope="0.3" intercept="0.74" />
        </feComponentTransfer>
        <feBlend in="card" in2="tooth" mode="multiply" result="printed" />
        <feComposite in="printed" in2="SourceAlpha" operator="in" />
      </filter>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="8" result="b" />
        <feOffset in="b" dx="6" dy="12" result="o" />
        <feFlood floodColor="#000000" floodOpacity="0.3" />
        <feComposite in2="o" operator="in" result="shadow" />
        <feMerge><feMergeNode in="shadow" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
  </svg>
);

/** strip of masking tape */
/** Retained as a compatibility primitive; infographic layouts do not use masking tape. */
export const Tape: React.FC<{ x: number | string; y: number | string; rot: number; w?: number }> = () => null;

/** Clean rounded image/card treatment replacing paper cut-outs and tape. */
export const CutOut: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tape?: boolean }> = ({ children, style }) => (
  <div style={{ position: "relative", borderRadius: 22, overflow: "hidden", background: "#FFFFFF", border: "1px solid #E3E8E5", boxShadow: "0 8px 24px rgba(21,91,71,0.10)", ...style }}>
    {children}
  </div>
);

/** engineering graph paper (rich look only) */
export const Grid: React.FC = () => null;

/** Graph-paper grids are intentionally disabled in the clean infographic theme. */
export const GridFull: React.FC = () => null;

/** Animated green highlight bar, p = 0..1. */
export const Hi: React.FC<{ p: number; children: React.ReactNode; color?: string }> = ({ p, children, color = C.green }) => (
  <span style={{ position: "relative", display: "inline-block", padding: "0 0.12em" }}>
    <span style={{ position: "absolute", left: 0, right: 0, top: "18%", bottom: "4%", background: color, transform: `scaleX(${p})`, transformOrigin: "left center", borderRadius: "0.16em", opacity: 0.20 }} />
    <span style={{ position: "relative" }}>{children}</span>
  </span>
);

/** Clean infographic headline with a restrained scale-in. */
export const Slam: React.FC<{ t: number; at: number; children: React.ReactNode; size?: number; color?: string; out?: number; style?: React.CSSProperties }> = ({ t, at, children, size = 160, color = C.ink, out, style }) => {
  const p = pop(t, at, 18, 150);
  const o = ramp(t, at, at + 0.10, Easing.linear) * (out ? 1 - ramp(t, out, out + 0.15) : 1);
  return (
    <div style={{ fontFamily: OSWALD, fontWeight: 700, fontSize: size, lineHeight: 1.12, color, letterSpacing: "-0.025em", transform: `translateY(${(1-p)*18}px) scale(${0.96 + 0.04*p})`, opacity: o, ...style }}>
      {children}
    </div>
  );
};

/** hand-drawn loop (marker circle that overshoots) */
export const loopPath = (cx: number, cy: number, rx: number, ry: number) => {
  const n = 80, pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, th = -2.3 + u * (Math.PI * 2 + 0.7), k = 1 + 0.045 * Math.sin(th * 3 + 1) + 0.07 * u;
    pts.push(`${(cx + rx * k * Math.cos(th)).toFixed(1)} ${(cy + ry * k * Math.sin(th)).toFixed(1)}`);
  }
  return "M" + pts.join(" L");
};

/** arrow (curved shaft + head) from a to b */
export const Arrow: React.FC<{ a: [number, number]; b: [number, number]; bend?: number; p: number; stroke?: string; w?: number }> = ({ a, b, bend = 80, p, stroke = C.green, w = 9 }) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  const cx = mx - (dy / L) * bend, cy = my + (dx / L) * bend;
  const ang = Math.atan2(b[1] - cy, b[0] - cx), h = 46;
  const head = `M ${b[0] - h * Math.cos(ang - 0.45)} ${b[1] - h * Math.sin(ang - 0.45)} L ${b[0]} ${b[1]} L ${b[0] - h * Math.cos(ang + 0.45)} ${b[1] - h * Math.sin(ang + 0.45)}`;
  return (
    <g>
      <Draw d={`M ${a[0]} ${a[1]} Q ${cx} ${cy} ${b[0]} ${b[1]}`} p={Math.min(1, p * 1.25)} stroke={stroke} w={w} />
      <Draw d={head} p={Math.max(0, (p - 0.8) * 5)} stroke={stroke} w={w} />
    </g>
  );
};

/** scene wrapper: slides in from the right, slow camera push, slides out to the left */
export const Scene: React.FC<{ len: number; children: React.ReactNode; push?: number }> = ({ len, children, push = 0.05 }) => {
  const f = useCurrentFrame();
  const { dy } = useLook();
  const total = len * FPS;
  const inP = interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const outP = interpolate(f, [total - 7, total], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const s = 1 + push * (f / total);
  return (
    <AbsoluteFill style={{ transform: `translateX(${(1 - inP) * 120 - outP * 140}px) translateY(${dy}px) scale(${s})`, opacity: inP * (1 - outP) }}>
      {children}
    </AbsoluteFill>
  );
};
