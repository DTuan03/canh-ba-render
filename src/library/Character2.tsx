import React, { useId } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { CharacterLook, Expression, Pose } from "./Character";
import { Headwear, Prop } from "./Character";

/* NHÂN VẬT KIỂU 2 ("búp bê"): đầu to tròn, thân thon như búp bê gỗ, đổ bóng mềm bằng gradient,
 * mắt to có lòng trắng, tròng, ánh sáng và hàng mi, tóc dày nhiều lọn có ánh sáng, áo có cổ, cúc, túi, hoa văn.
 * Bật bằng look.style = "v2". Cùng khung 200×400, chân chạm y≈384 như kiểu cũ nên đặt cảnh không phải đổi. */

const OL = "#241C2A"; // nét viền

const hex = (c: string) => {
  const h = c.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((x) => x + x).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
/** amt > 0 sáng lên (pha trắng), amt < 0 tối đi (pha đen) */
export const shade = (c: string, amt: number) => {
  const [r, g, b] = hex(c);
  const t = amt < 0 ? 0 : 255;
  const k = Math.abs(amt);
  const m = (v: number) => Math.round(v + (t - v) * k);
  return `#${[m(r), m(g), m(b)].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
};

const RIGHT: Record<Pose, (f: number, s: number) => number> = {
  idle: (_, s) => 6 + s, point: (f) => -62 + Math.sin(f / 14) * 4, wave: (f) => -125 + Math.sin(f / 4) * 18, hold: (_, s) => 30 + s,
  carve: (f) => -40 - ((f % 18) / 18) * 60, kneel: (_, s) => 22 + s, bow: () => 28, cheer: (f) => -150 + Math.sin(f / 6) * 10,
  comb: (f) => -158 + Math.sin(f / 7) * 14, flail: (f) => -135 + Math.sin(f / 3) * 38, hug: (_, s) => 56 + s, scared: (f) => 150 + Math.sin(f / 3) * 3,
  sit: (_, s) => 16 + s, dance: (f) => -110 + Math.sin(f / 12) * 45, spread: (_, s) => -92 + s, ngoiOm: (_, s) => 30 + s, cheo: () => -46, bitTai: () => 150, vanVe: () => 150, doiDang: () => 150, chiRang: () => 150, omCo: () => 150, apTuong: () => 150, ngheMay: () => 150, quyNghe: () => 150, gaiGay: () => -12,
};
const LEFT: Record<Pose, (f: number, s: number) => number> = {
  idle: (_, s) => -6 + s, point: (_, s) => -6 + s, wave: (_, s) => -6 + s, hold: (_, s) => -30 + s, carve: () => -34, kneel: (_, s) => -22 - s,
  bow: () => -28, cheer: (f) => 150 - Math.sin(f / 6) * 10, comb: (_, s) => -22 + s, flail: (f) => 135 - Math.sin(f / 3 + 1.3) * 38,
  hug: (_, s) => -56 - s, scared: (f) => -150 - Math.sin(f / 3) * 3, sit: (_, s) => -16 - s, dance: (f) => 70 + Math.sin(f / 12 + 1.2) * 35, spread: (_, s) => 92 - s, ngoiOm: (_, s) => -30 + s, cheo: () => 46, bitTai: () => -150, vanVe: () => -150, doiDang: () => -150, chiRang: () => -150, omCo: () => -150, apTuong: () => -150, ngheMay: () => -8, quyNghe: () => -20, gaiGay: () => 12,
};

type Props = { look: CharacterLook; expression: Expression; pose: Pose; seed?: number; flip?: boolean; talk?: boolean; back?: boolean };

export const Character2: React.FC<Props> = ({ look, expression, pose, seed = 0, flip, talk, back }) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame() + seed * 17;
  const child = !!look.child;
  const kneel = pose === "kneel" || pose === "sit" || pose === "comb";
  const bw = look.build === "thin" ? 0.84 : look.build === "stout" ? 1.2 : 1; // bề ngang thân
  const fw = look.build === "thin" ? 0.94 : look.build === "stout" ? 1.08 : 1; // bề ngang mặt

  // tỉ lệ: trẻ con đầu to hơn, thân ngắn hơn
  const RX = (child ? 70 : 62) * fw;
  const RY = child ? 64 : 58;
  const hem = child ? 336 : 350;
  const sit = kneel ? (child ? 52 : 70) : 0; // ngồi: hạ cả người xuống
  const CY = (child ? 150 : 130) + sit;
  const neckTop = CY + RY - 8;
  const shY = CY + RY + 6; // vai
  const hemY = kneel ? 336 : hem;
  const sw = 40 * bw; // nửa bề ngang vai
  const hw = 54 * bw; // nửa bề ngang gấu áo

  const ghost = !!look.ghost;
  const pale = !!look.pale || ghost;
  const drowned = !!look.drowned;
  const skin = drowned ? "#A3B2AA" : ghost ? "#C8D4DE" : pale ? "#C9CFD6" : look.skin ?? "#F1D6C2";
  const fem = ["long", "braid", "bun", "greyBun"].includes(look.hair ?? "") || look.headwear === "moQua" || look.headwear === "khanVan";
  const shirt = look.shirt;
  const hair = look.hairColor;

  const bob = pose === "cheer" ? -Math.abs(Math.sin(frame / 6)) * 10 : pose === "flail" ? Math.sin(frame / 4) * 9 : Math.sin(frame / 10) * 1.8;
  const sway = Math.sin(frame / 16) * 3;
  const cyc = frame % 110;
  const blink = cyc < 5 ? interpolate(cyc, [0, 2, 5], [1, 0.05, 1]) : 1;
  const mouthOpen = talk ? Math.max(0, Math.sin(frame / 2.6)) * (0.6 + 0.4 * Math.sin(frame / 7)) : 0;
  const floatY = ghost ? -20 + Math.sin(frame / 14) * 7 : 0;
  const tilt = (pose === "bow" ? 10 : expression === "cry" || expression === "sad" ? 4 : 0) + (look.hunch ? 8 : 0);

  const g = (k: string) => `${uid}${k}`;
  const ra = RIGHT[pose]?.(frame, sway) ?? 6;
  const la = LEFT[pose]?.(frame, sway) ?? -6;

  /* ---------- tay ---------- */
  const armLen = child ? 84 : 100;
  const arm = (side: "l" | "r", ang: number) => {
    const px = side === "l" ? 100 - sw - 5 : 100 + sw + 5;
    const shortSleeve = look.collar === "canh" && child;
    const prop = side === "r" && pose !== "idle" && pose !== "kneel" && look.prop && look.prop !== "none" && look.prop !== "chisel";
    const upright = ["incense", "lamp", "fan", "scroll", "beads", "basket", "ganh", "trong", "can"].includes(look.prop ?? "");
    return (
      <g transform={`rotate(${ang} ${px} ${shY + 8})`}>
        <path
          d={`M${px - 11} ${shY + 2} Q${px} ${shY - 6} ${px + 11} ${shY + 2} L${px + 10} ${shY + armLen - 10} Q${px} ${shY + armLen - 2} ${px - 10} ${shY + armLen - 10}Z`}
          fill={shortSleeve ? skin : `url(#${g("sl")})`}
          stroke={OL}
          strokeWidth={2.2}
        />
        {shortSleeve && <path d={`M${px - 11} ${shY + 2} Q${px} ${shY - 6} ${px + 11} ${shY + 2} L${px + 11} ${shY + 34} L${px - 11} ${shY + 34}Z`} fill={`url(#${g("sl")})`} stroke={OL} strokeWidth={2.2} />}
        {!shortSleeve && <path d={`M${px - 10} ${shY + armLen - 18} L${px + 10} ${shY + armLen - 18}`} stroke={shade(shirt, -0.35)} strokeWidth={2} />}
        <ellipse cx={px} cy={shY + armLen - 4} rx={9} ry={10} fill={`url(#${g("sk")})`} stroke={OL} strokeWidth={2} />
        <path d={`M${px + (side === "l" ? 6 : -6)} ${shY + armLen - 8} q${side === "l" ? 5 : -5} 3 ${side === "l" ? 3 : -3} 8`} stroke={OL} strokeWidth={1.6} fill="none" />
        {prop && (
          <g transform={`translate(${px} ${shY + armLen + 2}) rotate(${upright ? -ang : 0}) scale(0.9)`}>
            <Prop prop={look.prop} />
          </g>
        )}
      </g>
    );
  };

  /* ---------- tóc ---------- */
  const hl = shade(hair, 0.28);
  const hairBack = () => {
    if (look.hair !== "long") return null;
    const len = back ? 330 : 300;
    const w = Math.sin(frame / 20) * 3;
    return (
      <g>
        <path d={`M${100 - RX - 4} ${CY} Q${100 - RX - 20} ${CY + 120} ${100 - RX - 4 + w} ${len} Q100 ${len + 16} ${100 + RX + 4 + w} ${len} Q${100 + RX + 20} ${CY + 120} ${100 + RX + 4} ${CY}Z`} fill={`url(#${g("hr")})`} stroke={OL} strokeWidth={2.4} />
        {Array.from({ length: 7 }).map((_, i) => (
          <path key={i} d={`M${100 - RX + 10 + i * ((RX * 2 - 20) / 6)} ${CY + 30} q${i % 2 ? 6 : -6} ${(len - CY) * 0.5} ${i % 2 ? -3 : 3 + w} ${len - CY - 30}`} stroke={shade(hair, -0.3)} strokeWidth={2} fill="none" opacity={0.8} />
        ))}
      </g>
    );
  };
  const wetLocks = () => {
    const top = CY - RY - 4;
    const sw2 = Math.sin(frame / 26) * 1.5;
    const locks: [number, number, number][] = [
      // [x đầu lọn, x cuối lọn, độ dài]
      [0.3, 0.46, 128],
      [0.62, 0.74, 112],
      [0.86, 0.94, 138],
      [-0.12, -0.2, 96],
      [-0.82, -0.9, 124],
    ];
    return (
      <g>
        {locks.map(([a, b, L], i) => {
          const x0 = 100 + RX * a;
          const x1 = 100 + RX * b + sw2;
          const y1 = CY - 20 + L;
          return (
            <path
              key={i}
              d={`M${x0} ${top + 8} Q${x0 - 9} ${CY - 10} ${x1 - 1} ${y1} Q${x1 + 1} ${y1 + 7} ${x1 + 2.5} ${y1 - 3} Q${x0 + 7} ${CY - 16} ${x0 + 1} ${top + 8}Z`}
              fill={`url(#${g("hr")})`}
              stroke={OL}
              strokeWidth={1.8}
            />
          );
        })}
        {/* rong rêu vướng tóc */}
        {[
          [0.32, 0.1],
          [0.7, 0.55],
          [-0.78, 0.4],
          [0.14, 0.85],
        ].map(([a, t], i) => (
          <path key={i} d={`M${100 + RX * a} ${CY - RY * 0.6 + t * 110} q5 -6 9 -1 q-3 5 -9 1 q-4 6 -10 3 q4 -6 10 -3Z`} fill="#3E6A3A" stroke="#1E3420" strokeWidth={1} />
        ))}
      </g>
    );
  };
  const hairCap = () => {
    const h = look.hair;
    if (h === "bald") return null;
    const top = CY - RY - 6;
    const TIPS = [0.62, 0.32, 0.04, -0.26, -0.6];
    const fringe = h === "short" || h === "messy" ? CY - RY * 0.42 : CY - RY * 0.28;
    // vòm tóc + mái lởm chởm
    const bangs =
      h === "messy"
        ? `M${100 - RX - 3} ${CY + 4} L${100 - RX - 8} ${CY - 30} L${100 - RX + 4} ${top + 8} L${100 - 30} ${top - 10} L${100} ${top + 2} L${100 + 26} ${top - 12} L${100 + RX - 2} ${top + 6} L${100 + RX + 8} ${CY - 30} L${100 + RX + 3} ${CY + 4} Q${100 + RX - 6} ${fringe} ${100 + 20} ${fringe + 4} L${100 + 8} ${fringe - 8} L${100 - 6} ${fringe + 6} L${100 - 22} ${fringe - 6} Q${100 - RX + 6} ${fringe} ${100 - RX - 3} ${CY + 4}Z`
        : h === "braid"
          ? `M${100 - RX - 4} ${CY + 10} Q${100 - RX - 8} ${top} ${100} ${top} Q${100 + RX + 8} ${top} ${100 + RX + 4} ${CY + 10} Q${100 + RX - 4} ${fringe} ${100 + 4} ${fringe - 14} L100 ${top + 10} L${100 - 4} ${fringe - 14} Q${100 - RX + 4} ${fringe} ${100 - RX - 4} ${CY + 10}Z`
          : `M${100 - RX - 4} ${CY + 12} Q${100 - RX - 10} ${top} ${100} ${top} Q${100 + RX + 10} ${top} ${100 + RX + 4} ${CY + 12} Q${100 + RX - 2} ${fringe - 2} ${100 + RX * 0.62} ${fringe + 6}` +
            TIPS.map((t, i) => (i === 0 ? "" : ` Q${100 + RX * ((TIPS[i - 1] + t) / 2)} ${fringe - 18} ${100 + RX * t} ${fringe + (i % 2 ? 2 : 7)}`)).join("") +
            ` Q${100 - RX + 2} ${fringe - 2} ${100 - RX - 4} ${CY + 12}Z`;
    return (
      <g>
        {(h === "bun" || h === "greyBun") && <circle cx={100} cy={top + 4} r={child ? 20 : 22} fill={`url(#${g("hr")})`} stroke={OL} strokeWidth={2.4} />}
        {h === "braid" &&
          [0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse key={i} cx={100 + RX - 4 + (i % 2 ? 4 : -2)} cy={CY + 26 + i * 22} rx={13 - i} ry={13} fill={`url(#${g("hr")})`} stroke={OL} strokeWidth={2} />
          ))}
        {h === "braid" && <rect x={100 + RX - 14} y={CY + 152} width={18} height={9} rx={3} fill={look.tie ?? "#C83A3A"} stroke={OL} strokeWidth={1.8} />}
        <path d={bangs} fill={`url(#${g("hr")})`} stroke={OL} strokeWidth={2.4} strokeLinejoin="round" />
        {/* sợi tóc từ đỉnh xuống từng lọn mái */}
        {h !== "messy" && h !== "braid" &&
          TIPS.slice(1, 4).map((t) => <path key={t} d={`M${100 + RX * t * 0.3} ${top + 10} Q${100 + RX * t * 0.8} ${fringe - 24} ${100 + RX * t} ${fringe - 2}`} stroke={shade(hair, -0.45)} strokeWidth={1.6} fill="none" opacity={0.7} />)}
        {/* vòng ánh sáng trên tóc (kiểu búp bê) */}
        <path d={`M${100 - RX * 0.7} ${top + RY * 0.42} Q${100 - RX * 0.25} ${top + 4} ${100 + RX * 0.35} ${top + RY * 0.22}`} stroke={hl} strokeWidth={6} fill="none" strokeLinecap="round" opacity={drowned ? 0.25 : 0.5} />
        {!drowned && [-0.5, -0.2, 0.12].map((t) => <path key={t} d={`M${100 + RX * t} ${top + RY * 0.24 - t * 8} l7 -2`} stroke="#fff" strokeWidth={2.2} strokeLinecap="round" opacity={0.45} />)}
        {drowned && look.eyes === "hollow" && !back && wetLocks()}
        {look.hair === "long" && !back && (
          <g>
            <path d={`M${100 - RX - 2} ${CY + 6} Q${100 - RX - 10} ${CY + 70} ${100 - RX + 4} ${CY + 130} L${100 - RX + 20} ${CY + 120} Q${100 - RX + 6} ${CY + 60} ${100 - RX + 10} ${CY + 6}Z`} fill={`url(#${g("hr")})`} stroke={OL} strokeWidth={2} />
            <path d={`M${100 + RX + 2} ${CY + 6} Q${100 + RX + 10} ${CY + 70} ${100 + RX - 4} ${CY + 130} L${100 + RX - 20} ${CY + 120} Q${100 + RX - 6} ${CY + 60} ${100 + RX - 10} ${CY + 6}Z`} fill={`url(#${g("hr")})`} stroke={OL} strokeWidth={2} />
          </g>
        )}
      </g>
    );
  };

  /* ---------- mặt ---------- */
  const EX = 25 * fw;
  const EY = CY + 12;
  const face = () => {
    const closed = expression === "happy" || pose === "bow";
    const cry = expression === "cry";
    const big = expression === "surprised";
    const glow = look.eyes === "glow";
    const dead = look.eyes === "dead" || (pale && !glow && expression !== "happy");
    const lookDown = expression === "sad" || cry ? 2 : 0;
    const hollow = look.eyes === "hollow";
    const shut = look.eyes === "closed";
    const eye = (sx: number) => {
      const x = 100 + sx * EX;
      if (hollow) {
        const glint = 0.7 + 0.3 * Math.sin(frame / 9 + sx);
        const d = ((frame + (sx > 0 ? 17 : 0)) % 70) / 70; // giọt đen chảy
        return (
          <g>
            <ellipse cx={x} cy={EY + 2} rx={17} ry={16} fill="#20141E" opacity={0.45} />
            <ellipse cx={x} cy={EY + 1} rx={12.5} ry={13.5 * Math.max(blink, 0.6)} fill={`url(#${g("so")})`} stroke={OL} strokeWidth={1.8} />
            {/* vệt nước đen chảy từ hốc mắt */}
            <path d={`M${x - 5} ${EY + 11} Q${x - 7} ${EY + 30} ${x - 4} ${EY + 46} L${x - 1.5} ${EY + 46} Q${x - 3} ${EY + 28} ${x} ${EY + 12}Z`} fill="#0E080C" opacity={0.9} />
            <path d={`M${x + 4} ${EY + 12} Q${x + 6} ${EY + 22} ${x + 4} ${EY + 31} L${x + 2} ${EY + 31} Q${x + 3} ${EY + 22} ${x + 1} ${EY + 12}Z`} fill="#0E080C" opacity={0.8} />
            <ellipse cx={x - 3} cy={EY + 46 + d * 26} rx={2} ry={3} fill="#0E080C" opacity={1 - d} />
            <circle cx={x + sx * 0.8} cy={EY + 2} r={1.9} fill="#F4F6F2" opacity={glint} />
            <circle cx={x + sx * 0.8} cy={EY + 2} r={4.5} fill="#D8E4E0" opacity={glint * 0.18} />
          </g>
        );
      }
      if (closed || cry || shut)
        return (
          <g>
            <path d={cry ? `M${x - 10} ${EY - 2} Q${x} ${EY + 6} ${x + 10} ${EY - 2}` : shut ? `M${x - 10} ${EY + 1} Q${x} ${EY + 5} ${x + 10} ${EY + 1}` : `M${x - 10} ${EY + 2} Q${x} ${EY - 8} ${x + 10} ${EY + 2}`} stroke={OL} strokeWidth={3.2} fill="none" strokeLinecap="round" />
            {fem && !cry && [-1, 0, 1].map((k) => <path key={k} d={`M${x + sx * (7 + k * 2)} ${EY + (shut ? 3 : -2)} l${sx * 3} ${shut ? 4 : 3}`} stroke={OL} strokeWidth={1.6} strokeLinecap="round" />)}
          </g>
        );
      const rx = big ? 12 : 10.5;
      const ry = (big ? 13 : 11.5) * blink;
      const irx = big ? 5.5 : dead ? 9 : 8.2;
      const iry = big ? 6 : dead ? 10 : 9.6;
      const iy = EY + 1.5 + lookDown;
      return (
        <g>
          <ellipse cx={x} cy={EY} rx={rx} ry={ry} fill={dead ? "#E0E6EA" : "#FFFEFB"} stroke={OL} strokeWidth={1.6} />
          {blink > 0.4 && (
            <g clipPath={`url(#${g(sx < 0 ? "el" : "er")})`}>
              <ellipse cx={x + sx * 0.4} cy={iy} rx={irx} ry={iry} fill={glow ? "#E0201C" : dead ? "#3A3E4A" : `url(#${g("ir")})`} />
              {!dead && !glow && <ellipse cx={x + sx * 0.4} cy={iy + 0.5} rx={big ? 2.4 : 3.8} ry={big ? 2.8 : 4.6} fill="#140C10" />}
              {/* bóng mí trên đổ xuống tròng */}
              {!glow && <ellipse cx={x} cy={EY - ry + 1} rx={rx} ry={4} fill="#2A1E22" opacity={0.22} />}
              {!dead && !glow && <ellipse cx={x - 3.4} cy={iy - 3.6} rx={3.2} ry={3.8} fill="#fff" />}
              {!dead && !glow && <circle cx={x + 3.6} cy={iy + 4.2} r={1.6} fill="#fff" opacity={0.9} />}
              {glow && <circle cx={x} cy={EY + 1} r={14} fill="#FF3020" opacity={0.25 + 0.1 * Math.sin(frame / 5)} />}
            </g>
          )}
          {/* mí trên dày, nếp mí, mi cong (nữ), mi dưới */}
          <path d={`M${x - rx - 1.5} ${EY + 1} Q${x - rx * 0.6} ${EY - ry - 4} ${x + 1} ${EY - ry - 3.5} Q${x + rx * 0.7} ${EY - ry - 3} ${x + rx + 1.5} ${EY + 1}`} stroke={OL} strokeWidth={3.8} fill="none" strokeLinecap="round" />
          {!dead && blink > 0.5 && <path d={`M${x - rx + 2} ${EY - ry - 5} Q${x} ${EY - ry - 10} ${x + rx - 2} ${EY - ry - 5}`} stroke={shade(skin, -0.38)} strokeWidth={1.4} fill="none" strokeLinecap="round" />}
          {fem && !dead && [0, 1, 2].map((k) => <path key={k} d={`M${x + sx * (rx - 3 + k * 2.2)} ${EY - ry * (0.62 - k * 0.22) - 2} l${sx * (4 - k * 0.6)} -${4 - k}`} stroke={OL} strokeWidth={1.8} strokeLinecap="round" />)}
          {!fem && !child && <path d={`M${x + sx * rx} ${EY - 3} l${sx * 4} -3`} stroke={OL} strokeWidth={2} strokeLinecap="round" />}
          <path d={`M${x - rx + 3} ${EY + ry * 0.82} Q${x} ${EY + ry + 2} ${x + rx - 3} ${EY + ry * 0.82}`} stroke={OL} strokeWidth={1.2} fill="none" opacity={0.55} />
          {fem && !dead && [-0.4, 0.15].map((t) => <path key={t} d={`M${x + rx * t} ${EY + ry + 1} l${sx * 0.8} 2.6`} stroke={OL} strokeWidth={1} opacity={0.5} />)}
        </g>
      );
    };
    const brow: Partial<Record<Expression, [number, number]>> = { sad: [5, -3], cry: [6, -4], angry: [-6, 5], determined: [-4, 3], surprised: [-8, -8] };
    const [bi, bo] = hollow ? [7, -6] : brow[expression] ?? [0, 0];
    const by = EY - 20;
    const lip = drowned ? "#3E4656" : pale ? "#6A5080" : fem ? "#C25664" : shade(skin, -0.45);
    const my = CY + 36;
    const mouthD: Record<Expression, string> = {
      happy: `M${100 - 8} ${my - 2} Q100 ${my + 7} ${100 + 8} ${my - 2}`, neutral: fem && !pale ? `M${100 - 5} ${my - 0.5} Q100 ${my + 2.5} ${100 + 5} ${my - 0.5}` : `M${100 - 5} ${my} L${100 + 5} ${my}`, sad: `M${100 - 7} ${my + 3} Q100 ${my - 3} ${100 + 7} ${my + 3}`,
      cry: `M${100 - 8} ${my + 4} Q100 ${my - 5} ${100 + 8} ${my + 4}`, determined: `M${100 - 6} ${my + 1} L${100 + 6} ${my - 1}`, angry: `M${100 - 7} ${my + 2} Q100 ${my - 2} ${100 + 7} ${my + 2}`, surprised: "",
    };
    return (
      <g>
        {/* má hồng, quầng mắt */}
        {!pale && <ellipse cx={100 - EX - 6} cy={EY + 18} rx={10} ry={6} fill="#E88A8A" opacity={look.skin ? 0.22 : 0.35} />}
        {!pale && <ellipse cx={100 + EX + 6} cy={EY + 18} rx={10} ry={6} fill="#E88A8A" opacity={look.skin ? 0.22 : 0.35} />}
        {!pale && (fem || child) && [-1, 1].map((sx) => [0, 1, 2].map((k) => <path key={`${sx}${k}`} d={`M${100 + sx * (EX + 1 + k * 5)} ${EY + 21} l3 -4`} stroke="#D86A70" strokeWidth={1.3} strokeLinecap="round" opacity={0.6} />))}
        {pale && !hollow && [-1, 1].map((sx) => <ellipse key={sx} cx={100 + sx * EX} cy={EY + 10} rx={15} ry={9} fill="#5A6078" opacity={0.3} />)}
        {drowned && (
          <g stroke="#3C4A5E" strokeWidth={1.3} fill="none" opacity={0.55} strokeLinecap="round">
            <path d={`M${100 - RX + 8} ${CY - 12} q8 6 6 16 m-3 -9 q-6 3 -8 9`} />
            <path d={`M${100 + RX - 10} ${CY + 26} q-6 8 -4 18 m2 -10 q6 2 8 8`} />
            <path d={`M${100 - 20} ${CY - RY + 20} q4 8 0 14`} />
            <path d={`M${100 - RX + 14} ${CY + 30} q6 4 6 12`} />
          </g>
        )}
        {look.gaunt && [-1, 1].map((sx) => <path key={sx} d={`M${100 + sx * (RX - 14)} ${EY + 10} Q${100 + sx * (RX - 18)} ${EY + 26} ${100 + sx * (RX - 28)} ${EY + 34}`} stroke={shade(skin, -0.35)} strokeWidth={2.2} fill="none" />)}
        {look.wrinkles && (
          <g stroke={shade(skin, -0.4)} strokeWidth={1.8} fill="none" strokeLinecap="round">
            <path d={`M${100 - 16} ${CY - 26} Q100 ${CY - 30} ${100 + 16} ${CY - 26}`} />
            <path d={`M${100 - 12} ${CY - 19} Q100 ${CY - 22} ${100 + 12} ${CY - 19}`} />
            <path d={`M${100 - 10} ${my - 12} Q${100 - 15} ${my - 2} ${100 - 11} ${my + 6}`} />
            <path d={`M${100 + 10} ${my - 12} Q${100 + 15} ${my - 2} ${100 + 11} ${my + 6}`} />
          </g>
        )}
        {look.stubble && (
          <g fill={look.stubble} opacity={0.55}>
            {Array.from({ length: 46 }).map((_, i) => {
              const a = Math.PI * (0.15 + (i / 45) * 0.7);
              const r = RY * (0.62 + (i % 4) * 0.07);
              return <circle key={i} cx={100 + Math.cos(a) * RX * 0.78 * (i % 2 ? 1 : -1)} cy={CY + 8 + Math.sin(a) * r} r={1.3} />;
            })}
          </g>
        )}
        <g stroke={OL} strokeWidth={hollow ? 1.4 : 2.4} strokeLinecap="round" opacity={hollow ? 0.45 : 1}>
          <line x1={100 - EX - 9} y1={by + bo} x2={100 - EX + 8} y2={by - bi} />
          <line x1={100 + EX + 9} y1={by + bo} x2={100 + EX - 8} y2={by - bi} />
        </g>
        {eye(-1)}
        {eye(1)}
        {/* mũi */}
        <path d={`M${101} ${EY + 12} q-3 7 2 9`} stroke={shade(skin, -0.4)} strokeWidth={1.8} fill="none" strokeLinecap="round" />
        {mouthOpen > 0.05 ? (
          <path d={`M${100 - 6} ${my} Q100 ${my + 4 + mouthOpen * 9} ${100 + 6} ${my}Z`} fill="#5A2026" stroke={OL} strokeWidth={1.8} />
        ) : expression === "surprised" ? (
          <ellipse cx={100} cy={my + 2} rx={4.5} ry={6} fill="#5A2026" stroke={OL} strokeWidth={1.8} />
        ) : drowned ? (
          <g>
            <path d={`M${100 - 7} ${my} Q100 ${my - 2} ${100 + 7} ${my} Q${100 + 2} ${my + 9} ${100 - 3} ${my + 7}Z`} fill="#140A10" stroke={lip} strokeWidth={2.4} strokeLinejoin="round" />
            <path d={`M${100 + 2} ${my + 7} q1 8 -1 14`} stroke="#2A3430" strokeWidth={1.6} fill="none" opacity={0.7} />
          </g>
        ) : (
          <path d={mouthD[expression]} stroke={lip} strokeWidth={pale ? 3.6 : fem ? 2.8 : 2.4} fill="none" strokeLinecap="round" />
        )}
        {cry &&
          [0, 1].map((k) => {
            const t = ((frame + k * 22) % 44) / 44;
            return (
              <g key={k} opacity={1 - t * 0.6} fill="#9FD0F0" stroke={OL} strokeWidth={1.2}>
                <path d={`M${100 - EX} ${EY + 8 + t * 30} q-4 7 0 9 q4 -2 0 -9Z`} />
                <path d={`M${100 + EX} ${EY + 8 + t * 30} q-4 7 0 9 q4 -2 0 -9Z`} />
              </g>
            );
          })}
        {look.glasses && (
          <g stroke="#3A3036" strokeWidth={2.4} fill="rgba(255,255,255,0.18)">
            <rect x={100 - EX - 15} y={EY - 12} width={30} height={24} rx={8} />
            <rect x={100 + EX - 15} y={EY - 12} width={30} height={24} rx={8} />
            <path d={`M${100 - EX + 15} ${EY - 2} L${100 + EX - 15} ${EY - 2}`} />
          </g>
        )}
        {look.beard && (
          <g>
            {/* râu dê dài rủ xuống cằm, có sợi; ria mép mảnh hai bên */}
            <path d={`M${100 - 16} ${my + 8} Q${100 - 14} ${my + 52} 100 ${my + 84} Q${100 + 14} ${my + 52} ${100 + 16} ${my + 8} Q100 ${my + 16} ${100 - 16} ${my + 8}Z`} fill={look.beard} stroke={OL} strokeWidth={1.8} />
            {[-6, 0, 6].map((k) => <path key={k} d={`M${100 + k} ${my + 20} Q${100 + k * 1.4} ${my + 50} ${100 + k * 0.4} ${my + 74}`} stroke={OL} strokeWidth={1} opacity={0.35} fill="none" />)}
            {[-1, 1].map((k) => <path key={`m${k}`} d={`M${100 + k * 4} ${my - 2} Q${100 + k * 18} ${my - 4} ${100 + k * 26} ${my + 12}`} stroke={look.beard} strokeWidth={4} strokeLinecap="round" fill="none" />)}
          </g>
        )}
        {expression === "surprised" && <path d={`M${100 + RX - 4} ${CY - 20} q6 10 0 14 q-6 -4 0 -14Z`} fill="#BFE0F4" stroke={OL} strokeWidth={1.4} />}
      </g>
    );
  };

  /* ---------- quần, chân ---------- */
  const legs = () => {
    if (kneel)
      return (
        <g>
          <path d={`M${100 - hw - 8} ${hemY - 10} Q100 ${hemY - 26} ${100 + hw + 8} ${hemY - 10} Q${100 + hw + 16} ${hemY + 34} ${100 + hw} ${hemY + 44} L${100 - hw} ${hemY + 44} Q${100 - hw - 16} ${hemY + 34} ${100 - hw - 8} ${hemY - 10}Z`} fill={`url(#${g("pt")})`} stroke={OL} strokeWidth={2.4} />
          <path d={`M100 ${hemY - 14} L100 ${hemY + 40}`} stroke={shade(look.pants, -0.35)} strokeWidth={2} />
        </g>
      );
    const lw = 15 * bw;
    const footY = 380;
    const bare = look.feet !== "shoe";
    return (
      <g>
        {[-1, 1].map((sx) => (
          <g key={sx}>
            <path d={`M${100 + sx * 4} ${hemY - 10} L${100 + sx * (4 + lw * 1.5)} ${hemY - 10} L${100 + sx * (4 + lw * 1.4)} ${footY - 6} L${100 + sx * 5} ${footY - 6}Z`} fill={`url(#${g("pt")})`} stroke={OL} strokeWidth={2.2} />
            <ellipse cx={100 + sx * (5 + lw * 0.75)} cy={footY} rx={lw * 0.95} ry={6} fill={bare ? `url(#${g("sk")})` : "#3A2A22"} stroke={OL} strokeWidth={2} />
            {drowned && <path d={`M${100 + sx * 5} ${footY - 14} L${100 + sx * (4 + lw * 1.4)} ${footY - 18} L${100 + sx * (5 + lw * 1.7)} ${footY + 4} Q${100 + sx * (5 + lw * 0.75)} ${footY + 8} ${100 + sx * 2} ${footY + 4}Z`} fill="#3A3220" opacity={0.7} />}
            {bare && look.feet !== "bare" && <path d={`M${100 + sx * 3} ${footY + 5} L${100 + sx * (8 + lw * 1.5)} ${footY + 5}`} stroke="#6A5A4A" strokeWidth={3.5} strokeLinecap="round" />}
          </g>
        ))}
      </g>
    );
  };

  /* ---------- thân áo ---------- */
  const bodyD = `M${100 - sw} ${shY} Q100 ${shY - 10} ${100 + sw} ${shY} Q${100 + sw + 12} ${shY + 40} ${100 + hw} ${hemY} Q100 ${hemY + 10} ${100 - hw} ${hemY} Q${100 - sw - 12} ${shY + 40} ${100 - sw} ${shY}Z`;
  const robeD = look.robe ? `M${100 - sw} ${shY} Q100 ${shY - 10} ${100 + sw} ${shY} Q${100 + sw + 16} ${shY + 60} ${100 + hw + 10} ${kneel ? hemY + 40 : 378} Q100 ${kneel ? hemY + 50 : 388} ${100 - hw - 10} ${kneel ? hemY + 40 : 378} Q${100 - sw - 16} ${shY + 60} ${100 - sw} ${shY}Z` : null;
  const body = () => {
    const P = look.pattern;
    const pc = look.patternColor ?? shade(shirt, -0.3);
    const midY = (shY + hemY) / 2;
    return (
      <g>
        <path d={robeD ?? bodyD} fill={`url(#${g("sh")})`} stroke={OL} strokeWidth={2.6} strokeLinejoin="round" />
        <g clipPath={`url(#${g("clip")})`}>
          {P === "hoa" &&
            Array.from({ length: 22 }).map((_, i) => {
              const x = 100 - hw + ((i * 37) % (hw * 2));
              const y = shY + 8 + ((i * 53) % (hemY - shY));
              return (
                <g key={i} transform={`translate(${x} ${y})`}>
                  {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 3.6} cy={Math.sin((a * Math.PI) / 180) * 3.6} r={2.6} fill={pc} />)}
                  <circle r={1.8} fill={look.patternColor2 ?? "#F2D060"} />
                </g>
              );
            })}
          {P === "ke" && Array.from({ length: 14 }).map((_, i) => <line key={i} x1={100 - hw + i * 10} y1={shY - 10} x2={100 - hw + i * 10} y2={hemY + 12} stroke={pc} strokeWidth={2.4} opacity={0.6} />)}
          {P === "ke" && Array.from({ length: 12 }).map((_, i) => <line key={`h${i}`} x1={100 - hw} y1={shY + i * 14} x2={100 + hw} y2={shY + i * 14} stroke={pc} strokeWidth={1.6} opacity={0.45} />)}
          {P === "cham" && Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={100 - hw + ((i * 29) % (hw * 2))} cy={shY + 6 + ((i * 41) % (hemY - shY))} r={2.2} fill={pc} />)}
          {drowned && (
            <g>
              <rect x={0} y={shY} width={200} height={hemY - shY + 60} fill={`url(#${g("mud")})`} />
              {[
                [-0.5, 0.35, 14, 9],
                [0.3, 0.6, 18, 11],
                [-0.1, 0.82, 22, 9],
                [0.55, 0.2, 10, 7],
              ].map(([a, t, rx, ry], i) => (
                <ellipse key={i} cx={100 + hw * a} cy={shY + (hemY - shY) * t} rx={rx} ry={ry} fill="#2E3020" opacity={0.35} transform={`rotate(${i * 23} ${100 + hw * a} ${shY + (hemY - shY) * t})`} />
              ))}
            </g>
          )}
          {/* nếp gấp và bóng bên phải */}
          <path d={`M${100 + sw * 0.4} ${shY} L${100 + hw + 20} ${hemY + 40} L${100 + hw + 40} ${shY}Z`} fill="#000" opacity={0.12} />
          <path d={`M${100 - sw * 0.5} ${midY} q6 30 2 ${hemY - midY - 4}`} stroke={shade(shirt, -0.3)} strokeWidth={2} fill="none" opacity={0.6} />
        </g>
        {/* cổ áo, cúc, túi theo kiểu áo */}
        {(look.collar === "canh" || !look.collar) && (
          <g>
            <path d={`M${100 - 14} ${shY - 2} Q100 ${shY + 12} ${100 + 14} ${shY - 2}`} stroke={OL} strokeWidth={2.2} fill={shade(shirt, -0.15)} />
            <path d={`M100 ${shY + 8} L100 ${shY + 34}`} stroke={shade(shirt, -0.35)} strokeWidth={2} />
          </g>
        )}
        {look.collar === "baBa" && (
          <g>
            <path d={`M${100 - 14} ${shY - 2} Q100 ${shY + 12} ${100 + 14} ${shY - 2}`} stroke={OL} strokeWidth={2.2} fill="none" />
            <path d={`M100 ${shY + 8} L100 ${hemY}`} stroke={shade(shirt, -0.35)} strokeWidth={2.2} />
            {[0, 1, 2, 3].map((i) => <circle key={i} cx={104} cy={shY + 20 + i * ((hemY - shY - 30) / 4)} r={2.6} fill={shade(shirt, 0.45)} stroke={OL} strokeWidth={1} />)}
            {[-1, 1].map((sx) => <rect key={sx} x={100 + sx * hw * 0.55 - 11} y={hemY - 44} width={22} height={20} rx={3} fill="none" stroke={shade(shirt, -0.35)} strokeWidth={2} />)}
          </g>
        )}
        {look.collar === "quanPhuc" && (
          <g>
            <path d={`M${100 - 20} ${shY - 4} L${100 - 4} ${shY + 18} L100 ${shY + 6} L${100 + 4} ${shY + 18} L${100 + 20} ${shY - 4}`} fill={shade(shirt, 0.1)} stroke={OL} strokeWidth={2.2} strokeLinejoin="round" />
            <path d={`M100 ${shY + 8} L100 ${hemY}`} stroke={shade(shirt, -0.35)} strokeWidth={2.2} />
            {[0, 1, 2, 3].map((i) => <circle key={i} cx={100} cy={shY + 24 + i * 24} r={2.6} fill="#C8B060" stroke={OL} strokeWidth={1} />)}
            {[-1, 1].map((sx) => (
              <g key={sx}>
                <rect x={100 + sx * 22 - 12} y={shY + 18} width={24} height={22} rx={2} fill={shade(shirt, -0.08)} stroke={OL} strokeWidth={1.8} />
                <path d={`M${100 + sx * 22 - 12} ${shY + 24} L${100 + sx * 22 + 12} ${shY + 24}`} stroke={OL} strokeWidth={1.6} />
              </g>
            ))}
            <rect x={100 - hw + 4} y={hemY - 30} width={(hw - 4) * 2} height={10} fill="#4A3A2A" stroke={OL} strokeWidth={1.8} />
            <rect x={94} y={hemY - 31} width={12} height={12} fill="#C8B060" stroke={OL} strokeWidth={1.4} />
          </g>
        )}
        {look.collar === "len" && (
          <g>
            <path d={`M${100 - 16} ${shY - 2} Q100 ${shY + 14} ${100 + 16} ${shY - 2}`} stroke={shade(shirt, -0.3)} strokeWidth={6} fill="none" />
            <path d={`M${100 - hw + 2} ${hemY - 8} Q100 ${hemY + 2} ${100 + hw - 2} ${hemY - 8}`} stroke={shade(shirt, -0.3)} strokeWidth={8} fill="none" />
            {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${100 - 30 + i * 12} ${shY + 30} l5 8 l5 -8`} stroke={shade(shirt, 0.25)} strokeWidth={2} fill="none" />)}
          </g>
        )}
        {look.collar === "soMi" && (
          <g>
            <path d={`M${100 - 18} ${shY - 4} L${100 - 2} ${shY + 16} L${100 - 10} ${shY + 20}Z M${100 + 18} ${shY - 4} L${100 + 2} ${shY + 16} L${100 + 10} ${shY + 20}Z`} fill={shade(shirt, 0.2)} stroke={OL} strokeWidth={2} />
            <path d={`M100 ${shY + 14} L100 ${hemY}`} stroke={shade(shirt, -0.35)} strokeWidth={2} />
            {[0, 1, 2, 3].map((i) => <circle key={i} cx={100} cy={shY + 26 + i * 24} r={2.2} fill="#F4F0E4" stroke={OL} strokeWidth={1} />)}
            <rect x={100 - 30} y={shY + 20} width={20} height={18} rx={2} fill="none" stroke={shade(shirt, -0.3)} strokeWidth={1.8} />
          </g>
        )}
        {look.collar === "the" && (
          <g>
            <path d={`M${100 - 18} ${shY - 2} L${100 + 12} ${shY + 50} M${100 + 18} ${shY - 2} L${100 - 4} ${shY + 30}`} stroke={shade(shirt, 0.25)} strokeWidth={3} fill="none" />
          </g>
        )}
        {look.belt && <rect x={100 - hw + 6} y={hemY - 46} width={(hw - 6) * 2} height={10} fill={look.belt} stroke={OL} strokeWidth={1.8} />}
        {look.apron && <path d={`M${100 - hw * 0.6} ${shY + 40} L${100 + hw * 0.6} ${shY + 40} L${100 + hw * 0.7} ${hemY} L${100 - hw * 0.7} ${hemY}Z`} fill={look.apron} stroke={OL} strokeWidth={2} />}
      </g>
    );
  };

  /* ---------- đầu ---------- */
  const head = () => (
    <g transform={`rotate(${tilt} 100 ${CY + RY})`}>
      {/* cổ */}
      <path d={`M${100 - 12} ${neckTop - 6} L${100 - 13} ${shY + 4} L${100 + 13} ${shY + 4} L${100 + 12} ${neckTop - 6}Z`} fill={`url(#${g("sk")})`} stroke={OL} strokeWidth={2} />
      <path d={`M${100 - 12} ${neckTop + 2} Q100 ${neckTop + 10} ${100 + 12} ${neckTop + 2}`} fill={shade(skin, -0.25)} opacity={0.6} />
      {look.bruise && (
        <g>
          <path d={`M${100 - 13} ${neckTop + 4} L${100 + 13} ${neckTop + 4} L${100 + 13} ${neckTop + 13} L${100 - 13} ${neckTop + 13}Z`} fill="#5E3466" opacity={0.75} />
          {[-8, -2, 4, 10].map((x) => <ellipse key={x} cx={100 + x} cy={neckTop + 8} rx={2.6} ry={4.6} fill="#3E1A48" opacity={0.85} />)}
        </g>
      )}
      {/* tai */}
      {!back && [-1, 1].map((sx) => <ellipse key={sx} cx={100 + sx * (RX - 2)} cy={CY + 12} rx={8} ry={11} fill={`url(#${g("sk")})`} stroke={OL} strokeWidth={2} />)}
      {/* khuôn mặt: tròn to, cằm thon nhẹ */}
      <path
        d={`M${100 - RX} ${CY} Q${100 - RX} ${CY - RY} 100 ${CY - RY} Q${100 + RX} ${CY - RY} ${100 + RX} ${CY} Q${100 + RX} ${CY + RY * 0.72} 100 ${CY + RY} Q${100 - RX} ${CY + RY * 0.72} ${100 - RX} ${CY}Z`}
        fill={back ? `url(#${g("hr")})` : `url(#${g("fc")})`}
        stroke={OL}
        strokeWidth={2.6}
      />
      {back ? (
        <path d={`M${100 - RX * 0.6} ${CY - RY * 0.6} Q100 ${CY - RY - 2} ${100 + RX * 0.4} ${CY - RY * 0.7}`} stroke={hl} strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
      ) : (
        face()
      )}
      {!back && hairCap()}
      {back && (look.hair === "bun" || look.hair === "greyBun") && <circle cx={100} cy={CY - RY + 6} r={22} fill={`url(#${g("hr")})`} stroke={OL} strokeWidth={2.4} />}
      {look.headwear && (
        <g transform={`translate(100 ${CY}) scale(${(RX / 50) * 1.04} ${(RY / 50) * 1.04}) translate(-100 -84)`}>
          <Headwear kind={look.headwear} color={look.hatColor} />
        </g>
      )}
      {look.wet &&
        [0, 1, 2, 3, 4].map((k) => {
          const t = ((frame + k * 11) % 40) / 40;
          const x = [100 - RX + 6, 100 + RX - 6, 100 - RX + 20, 100 + RX - 20, 100][k];
          const y0 = look.hair === "long" ? CY + 120 : CY + 20;
          return <path key={k} d={`M${x} ${y0 + t * 120} q-4 8 0 11 q4 -3 0 -11Z`} fill="#A8CCE0" stroke={OL} strokeWidth={1.1} opacity={1 - t} />;
        })}
    </g>
  );

  return (
    <svg viewBox="0 0 200 400" width="100%" height="100%" style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id={g("fc")} cx="42%" cy="40%" r="70%">
          <stop offset="0%" stopColor={shade(skin, 0.22)} />
          <stop offset="65%" stopColor={skin} />
          <stop offset="100%" stopColor={shade(skin, -0.22)} />
        </radialGradient>
        <linearGradient id={g("sk")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={shade(skin, 0.1)} />
          <stop offset="100%" stopColor={shade(skin, -0.2)} />
        </linearGradient>
        <linearGradient id={g("sh")} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor={shade(look.robe ?? shirt, 0.16)} />
          <stop offset="55%" stopColor={look.robe ?? shirt} />
          <stop offset="100%" stopColor={shade(look.robe ?? shirt, -0.28)} />
        </linearGradient>
        <linearGradient id={g("sl")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={shade(shirt, 0.1)} />
          <stop offset="100%" stopColor={shade(shirt, -0.25)} />
        </linearGradient>
        <linearGradient id={g("pt")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={shade(look.pants, 0.12)} />
          <stop offset="100%" stopColor={shade(look.pants, -0.3)} />
        </linearGradient>
        <linearGradient id={g("hr")} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={shade(hair, 0.18)} />
          <stop offset="60%" stopColor={hair} />
          <stop offset="100%" stopColor={shade(hair, -0.35)} />
        </linearGradient>
        <radialGradient id={g("ir")} cx="50%" cy="78%" r="75%">
          <stop offset="0%" stopColor="#B07A48" />
          <stop offset="45%" stopColor="#6A3E2A" />
          <stop offset="100%" stopColor="#1E1218" />
        </radialGradient>
        <radialGradient id={g("so")} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#000" />
          <stop offset="70%" stopColor="#0C0610" />
          <stop offset="100%" stopColor="#3A2638" />
        </radialGradient>
        <linearGradient id={g("mud")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A2A18" stopOpacity={0} />
          <stop offset="55%" stopColor="#2A2A18" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#2E2616" stopOpacity={0.75} />
        </linearGradient>
        <clipPath id={g("el")}>
          <ellipse cx={100 - EX} cy={EY} rx={expression === "surprised" ? 12 : 10.5} ry={(expression === "surprised" ? 13 : 11.5) * blink} />
        </clipPath>
        <clipPath id={g("er")}>
          <ellipse cx={100 + EX} cy={EY} rx={expression === "surprised" ? 12 : 10.5} ry={(expression === "surprised" ? 13 : 11.5) * blink} />
        </clipPath>
        <clipPath id={g("clip")}>
          <path d={robeD ?? bodyD} />
        </clipPath>
      </defs>
      <g transform={flip ? "translate(200 0) scale(-1 1)" : undefined} opacity={ghost ? 0.7 : 1}>
        {!ghost && <ellipse cx={100} cy={386} rx={kneel ? 70 : 52} ry={8} fill="rgba(0,0,0,0.22)" />}
        <g transform={`translate(0 ${bob + floatY})${look.hunch && !kneel ? " rotate(4 100 380)" : ""}`}>
          {hairBack()}
          {!look.robe && legs()}
          {look.robe && kneel && legs()}
          {body()}
          {arm("l", la)}
          {head()}
          {arm("r", ra)}
        </g>
      </g>
    </svg>
  );
};
