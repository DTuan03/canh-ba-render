import React, { useId } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { CharacterLook, Expression, Pose } from "./Character";
import { Brows, Chisel, Hair, HauDongEmbroidery, Headwear, LINE, Mallet, Mouth, Prop, Tears } from "./Character";
import { shade } from "./Character2";

/* NHÂN VẬT KIỂU 1 MỚI (mặc định từ 08/12/2026, người làm kênh chốt bản thử 2, lộ hai tay): giữ tinh thần kiểu 1 (đầu tròn, nét phẳng, dễ đọc)
 * nhưng vẽ đẹp hơn: mặt có tai, mũi, mắt có ánh sáng và mí, lông mày; tóc có ánh sáng;
 * thân áo vai tròn, eo, vạt, đổ bóng, nếp, cổ áo đúng kiểu; tay áo loe, bàn tay có ngón cái;
 * quần có nếp, chân dép / giày / chân đất. Cùng khung 200×400, cùng chỗ cầm đồ như kiểu 1 nên cảnh cũ dùng được. */

const SKIN = "#F3D7BE";
const SW = 2.8; // nét viền chính

type Props = { look: CharacterLook; expression: Expression; pose: Pose; seed?: number; flip?: boolean; talk?: boolean; back?: boolean };

const RIGHT: Record<Pose, (f: number, s: number, c: number) => number> = {
  idle: (_, s) => 8 + s, point: (f) => -62 + Math.sin(f / 14) * 4, wave: (f) => -125 + Math.sin(f / 4) * 18, hold: (_, s) => 28 + s,
  carve: (_, __, c) => c, kneel: (_, s) => 24 + s, bow: () => 30, cheer: (f) => -150 + Math.sin(f / 6) * 10, comb: (f) => -158 + Math.sin(f / 7) * 14,
  flail: (f) => -135 + Math.sin(f / 3) * 38, hug: (_, s) => 52 + s, scared: (f) => 142 + Math.sin(f / 3) * 3, sit: (_, s) => 14 + s,
  dance: (f) => -110 + Math.sin(f / 12) * 45, spread: (_, s) => -92 + s, ngoiOm: (_, s) => 28 + s, cheo: () => -46, bitTai: () => 150, vanVe: () => 150, doiDang: () => 150, chiRang: () => 150, omCo: () => 150, apTuong: () => 150, ngheMay: () => 150, quyNghe: () => 150, gaiGay: () => -12,
};
const LEFT: Record<Pose, (f: number, s: number) => number> = {
  idle: (_, s) => -6 + s, point: (_, s) => -6 + s, wave: (_, s) => -6 + s, hold: (_, s) => -28 + s, carve: () => -34, kneel: (_, s) => -24 - s,
  bow: () => -30, cheer: (f) => 150 - Math.sin(f / 6) * 10, comb: (_, s) => -22 + s, flail: (f) => 135 - Math.sin(f / 3 + 1.3) * 38,
  hug: (_, s) => -52 - s, scared: (f) => -142 - Math.sin(f / 3) * 3, sit: (_, s) => -14 - s, dance: (f) => 70 + Math.sin(f / 12 + 1.2) * 35, spread: (_, s) => 92 - s, ngoiOm: (_, s) => -28 + s, cheo: () => 46, bitTai: () => -150, vanVe: () => -150, doiDang: () => -150, chiRang: () => -150, omCo: () => -150, apTuong: () => -150, ngheMay: () => -8, quyNghe: () => -20, gaiGay: () => 12,
};

/** Mắt: chấm to có ánh sáng + mí trên mảnh (giữ nét kiểu 1, sáng và có hồn hơn). */
const Eyes: React.FC<{ expression: Expression; blink: number; closed: boolean; look: CharacterLook }> = ({ expression, blink, closed, look }) => {
  const st = { stroke: LINE, strokeWidth: 3.4, fill: "none", strokeLinecap: "round" as const };
  if (look.eyes === "closed" || closed || expression === "happy")
    return (
      <g {...st}>
        <path d="M78 87 Q85 80 92 87" />
        <path d="M108 87 Q115 80 122 87" />
      </g>
    );
  if (expression === "cry")
    return (
      <g {...st}>
        <path d="M78 85 Q85 91 92 85" />
        <path d="M108 85 Q115 91 122 85" />
      </g>
    );
  if (look.eyes === "glow")
    return (
      <g>
        {[85, 115].map((x) => <ellipse key={x} cx={x} cy={87} rx={7} ry={5 * blink} fill="#F4F0C0" stroke={LINE} strokeWidth={2} />)}
        {[85, 115].map((x) => <circle key={`g${x}`} cx={x} cy={87} r={9} fill="#F4F0C0" opacity={0.25} />)}
      </g>
    );
  if (look.eyes === "dead" || look.eyes === "hollow")
    return (
      <g fill={look.eyes === "hollow" ? "#120C16" : "#E8E8E0"} stroke={LINE} strokeWidth={2}>
        <ellipse cx={85} cy={87} rx={6.5} ry={7 * blink} />
        <ellipse cx={115} cy={87} rx={6.5} ry={7 * blink} />
      </g>
    );
  const big = expression === "surprised";
  const rx = big ? 6.6 : 5.8;
  const ry = (big ? 7.6 : 7) * blink;
  return (
    <g>
      {[85, 115].map((x) => (
        <g key={x}>
          {big && <ellipse cx={x} cy={87} rx={rx + 3.5} ry={ry + 3.5} fill="#fff" stroke={LINE} strokeWidth={2} />}
          <ellipse cx={x} cy={87} rx={rx} ry={ry} fill="#4A2E22" />
          <ellipse cx={x} cy={87.5} rx={rx * 0.62} ry={ry * 0.66} fill="#1A1014" />
          {blink > 0.5 && <circle cx={x + 2} cy={84} r={2.2} fill="#fff" />}
          {blink > 0.5 && <circle cx={x - 1.8} cy={89.6} r={0.9} fill="#fff" opacity={0.8} />}
          {/* mí trên */}
          {!big && <path d={`M${x - 8} ${82} Q${x} ${76.5} ${x + 8} ${82}`} stroke={LINE} strokeWidth={2.6} fill="none" strokeLinecap="round" />}
        </g>
      ))}
    </g>
  );
};

/** Lông mày thường (khi biểu cảm không có lông mày riêng). */
const BrowsNeutral: React.FC<{ color: string }> = ({ color }) => (
  <g stroke={color} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.85}>
    <path d="M77 72 Q85 68.5 93 71.5" />
    <path d="M107 71.5 Q115 68.5 123 72" />
  </g>
);

export const CharacterK1: React.FC<Props> = ({ look, expression, pose, seed = 0, flip, talk, back }) => {
  const frame = useCurrentFrame() + seed * 17;
  const uid = useId().replace(/:/g, "");
  const id = (s: string) => `k1${uid}${s}`;

  const bob =
    pose === "cheer" ? -Math.abs(Math.sin(frame / 6)) * 10 : pose === "dance" ? Math.sin(frame / 12) * 6 : pose === "flail" ? Math.sin(frame / 4) * 9 : Math.sin(frame / 9) * 2.2;
  const cycle = frame % 105;
  const blink = cycle < 4 ? interpolate(cycle, [0, 2, 4], [1, 0.12, 1]) : 1;
  const mouthOpen = talk ? Math.max(0, Math.sin(frame / 2.6)) * (0.6 + 0.4 * Math.sin(frame / 7)) : 0;
  const sway = Math.sin(frame / 16) * 3;
  const carveHit = (frame % 18) / 18;
  const carveAngle = carveHit < 0.7 ? interpolate(carveHit, [0, 0.7], [-40, -110]) : interpolate(carveHit, [0.7, 1], [-110, -40]);
  const right = (RIGHT[pose] ?? RIGHT.idle)(frame, sway, carveAngle);
  const left = (LEFT[pose] ?? LEFT.idle)(frame, sway);

  const kneel = pose === "kneel" || pose === "sit" || pose === "comb";
  const bow = pose === "bow";
  const child = !!look.child;
  const legH = kneel ? 46 : child ? 80 : 122;
  const bodyShift = kneel ? 76 : child ? 42 : 0;
  const ghost = !!look.ghost;
  const skin = ghost ? "#D6E2EA" : look.pale ? "#E2E6E2" : look.skin ?? SKIN;
  const skinD = shade(skin, -0.16);
  const shirt = look.shirt ?? "#8A7A6A";
  const shirtD = shade(shirt, -0.22);
  const pants = look.pants ?? "#2E2A33";
  const olS = shade(shirt, -0.6); // viền áo
  const olP = shade(pants, -0.55); // viền quần
  const olK = shade(skin, -0.62); // viền da
  const floatY = ghost ? -26 + Math.sin(frame / 14) * 8 : 0;
  const headTilt = bow ? 14 : expression === "cry" ? 6 : 0;
  const hairC = look.hairColor ?? "#1E1618";
  const feet = look.feet ?? "dep";

  const rightProp =
    pose === "carve" ? <Mallet /> : pose !== "idle" && pose !== "kneel" && look.prop && look.prop !== "chisel" ? <Prop prop={look.prop} /> : null;
  const leftProp = pose === "carve" || (pose === "hold" && look.prop === "chisel") ? <Chisel /> : null;
  const upright = ["incense", "lamp", "fan", "scroll", "beads", "basket", "ganh", "trong", "can"].includes(look.prop ?? "") && pose !== "carve";

  /* ---------- tay: tay áo loe ở cổ tay, bàn tay có ngón cái ---------- */
  const arm = (side: "l" | "r", angle: number, held: React.ReactNode) => {
    const x = side === "l" ? 50 : 130;
    const pivotX = side === "l" ? 62 : 138;
    const inward = side === "l" ? 1 : -1; // ngón cái quay vào trong người
    const shortSleeve = look.collar === "canh" && child;
    const cuffY = shortSleeve ? 190 : 230;
    return (
      <g transform={`rotate(${angle} ${pivotX} 146)`}>
        {shortSleeve && <path d={`M${x + 3} 186 L${x + 17} 186 L${x + 16} 238 L${x + 4} 238Z`} fill={skin} stroke={LINE} strokeWidth={2.4} />}
        <path
          d={`M${x + 2} 142 Q${x + 10} 134 ${x + 18} 142 L${x + 23} ${cuffY} Q${x + 10} ${cuffY + 7} ${x - 3} ${cuffY}Z`}
          fill={`url(#${id("sg")})`}
          stroke={olS}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        {!shortSleeve && <path d={`M${x + 3} 190 q7 4 14 0`} stroke={shirtD} strokeWidth={2} fill="none" />}
        {look.trim && <path d={`M${x - 2} ${cuffY - 8} L${x + 22} ${cuffY - 8} L${x + 23} ${cuffY} Q${x + 10} ${cuffY + 7} ${x - 3} ${cuffY}Z`} fill={look.trim} stroke={LINE} strokeWidth={2} />}
        {look.hauDong && (
          <g>
            <path d={`M${x - 6} 214 L${x + 26} 214 L${x + 30} 238 L${x - 10} 238Z`} fill={shirt} stroke={LINE} strokeWidth={2.5} />
            <path d={`M${x - 8} 230 L${x + 28} 230`} stroke={look.thread ?? "#E9B949"} strokeWidth={5} />
            <path d={`M${x - 2} 222 q6 -5 12 0 q6 5 12 0`} stroke={look.thread ?? "#E9B949"} strokeWidth={2} fill="none" />
          </g>
        )}
        {/* bàn tay */}
        <path
          d={`M${x + 2} ${cuffY + 2} Q${x + 1} 250 ${x + 10} 253 Q${x + 19} 250 ${x + 18} ${cuffY + 2}Z`}
          fill={skin}
          stroke={olK}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <ellipse cx={x + 10 + inward * 8} cy={cuffY + 9} rx={3.6} ry={5.5} fill={skin} stroke={olK} strokeWidth={2} transform={`rotate(${inward * -20} ${x + 10 + inward * 8} ${cuffY + 9})`} />
        {held && <g transform={`translate(${x + 10} 250) rotate(${upright ? -angle : 0})`}>{held}</g>}
      </g>
    );
  };

  /* ---------- chân ---------- */
  const footY = 248 + legH; // đáy ống quần
  const foot = (cx: number, sx: number) => {
    if (feet === "bare")
      return (
        <g>
          <path d={`M${cx - 10} ${footY - 4} L${cx + 10} ${footY - 4} Q${cx + sx * 20} ${footY + 2} ${cx + sx * 16} ${footY + 9} L${cx - sx * 10} ${footY + 9} Q${cx - sx * 13} ${footY + 2} ${cx - 10} ${footY - 4}Z`} fill={skin} stroke={LINE} strokeWidth={2.2} strokeLinejoin="round" />
          {[0, 1, 2].map((k) => <path key={k} d={`M${cx + sx * (6 + k * 4)} ${footY + 9} l0 -4`} stroke={LINE} strokeWidth={1.4} />)}
        </g>
      );
    if (feet === "shoe")
      return (
        <path d={`M${cx - 12} ${footY - 4} L${cx + 12} ${footY - 4} Q${cx + sx * 24} ${footY + 1} ${cx + sx * 20} ${footY + 10} L${cx - sx * 13} ${footY + 10} Q${cx - sx * 16} ${footY} ${cx - 12} ${footY - 4}Z`} fill="#3A2A22" stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" />
      );
    // dép: bàn chân da + đế + quai
    return (
      <g>
        <path d={`M${cx - sx * 14} ${footY + 7} L${cx + sx * 22} ${footY + 7} L${cx + sx * 21} ${footY + 12} L${cx - sx * 14} ${footY + 12}Z`} fill="#6A4A34" stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
        <path d={`M${cx - 10} ${footY - 4} L${cx + 10} ${footY - 4} Q${cx + sx * 20} ${footY + 1} ${cx + sx * 18} ${footY + 7} L${cx - sx * 11} ${footY + 7} Q${cx - sx * 13} ${footY + 1} ${cx - 10} ${footY - 4}Z`} fill={skin} stroke={LINE} strokeWidth={2.2} strokeLinejoin="round" />
        <path d={`M${cx + sx * 4} ${footY + 1} L${cx + sx * 12} ${footY + 7}`} stroke="#8A5A3A" strokeWidth={3.4} strokeLinecap="round" />
      </g>
    );
  };

  /* ---------- thân áo ---------- */
  const shY = 138;
  const hemY = 262;
  const bodyD = `M58 ${shY} Q100 ${shY - 12} 142 ${shY} Q152 ${shY + 5} 149 ${shY + 18} L144 206 Q151 236 152 ${hemY} Q100 ${hemY + 8} 48 ${hemY} Q49 236 56 206 L51 ${shY + 18} Q48 ${shY + 5} 58 ${shY}Z`;
  const collar = () => {
    const c = look.collar ?? "canh";
    if (look.hauDong) return null;
    if (c === "baBa")
      return (
        <g>
          <path d="M86 132 Q100 146 114 132" stroke={LINE} strokeWidth={2.4} fill="none" />
          <path d={`M100 144 L100 ${hemY}`} stroke={shirtD} strokeWidth={2.2} />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={104} cy={158 + i * 24} r={2.6} fill={shade(shirt, 0.45)} stroke={LINE} strokeWidth={1} />)}
          {[-1, 1].map((sx) => <path key={sx} d={`M${100 + sx * 28 - 11} 224 L${100 + sx * 28 + 11} 224 L${100 + sx * 28 + 10} 244 L${100 + sx * 28 - 10} 244Z`} fill="none" stroke={shirtD} strokeWidth={2} />)}
        </g>
      );
    if (c === "quanPhuc")
      return (
        <g>
          <path d="M80 132 L96 152 L100 142 L104 152 L120 132" fill={shade(shirt, 0.1)} stroke={LINE} strokeWidth={2.2} strokeLinejoin="round" />
          <path d={`M100 150 L100 ${hemY}`} stroke={shirtD} strokeWidth={2.2} />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={100} cy={160 + i * 22} r={2.6} fill="#C8B060" stroke={LINE} strokeWidth={1} />)}
          {[-1, 1].map((sx) => (
            <g key={sx}>
              <rect x={100 + sx * 24 - 12} y={156} width={24} height={22} rx={2} fill={shade(shirt, -0.08)} stroke={LINE} strokeWidth={1.8} />
              <path d={`M${100 + sx * 24 - 12} 162 L${100 + sx * 24 + 12} 162`} stroke={LINE} strokeWidth={1.6} />
            </g>
          ))}
          <rect x={52} y={226} width={96} height={10} fill="#4A3A2A" stroke={LINE} strokeWidth={1.8} />
          <rect x={94} y={225} width={12} height={12} fill="#C8B060" stroke={LINE} strokeWidth={1.4} />
        </g>
      );
    if (c === "len")
      return (
        <g>
          <path d="M84 134 Q100 148 116 134" stroke={shirtD} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d={`M51 ${hemY - 7} Q100 ${hemY + 2} 149 ${hemY - 7}`} stroke={shirtD} strokeWidth={9} fill="none" />
          {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${72 + i * 12} 176 l5 8 l5 -8`} stroke={shade(shirt, 0.22)} strokeWidth={2} fill="none" />)}
        </g>
      );
    if (c === "soMi")
      return (
        <g>
          <path d="M82 130 L98 150 L90 154Z M118 130 L102 150 L110 154Z" fill={shade(shirt, 0.2)} stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
          <path d={`M100 148 L100 ${hemY}`} stroke={shirtD} strokeWidth={2} />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={100} cy={164 + i * 24} r={2.2} fill="#F4F0E4" stroke={LINE} strokeWidth={1} />)}
          <path d="M68 168 L88 168 L88 184 Q78 188 68 184Z" fill="none" stroke={shirtD} strokeWidth={1.8} />
        </g>
      );
    if (c === "the")
      return (
        <g>
          <path d="M88 128 L112 128 L112 138 Q100 142 88 138Z" fill={shade(shirt, -0.1)} stroke={LINE} strokeWidth={2.2} />
          <path d="M100 140 Q118 146 128 160" stroke={LINE} strokeWidth={2.2} fill="none" />
          {[0, 1].map((i) => <circle key={i} cx={112 + i * 10} cy={146 + i * 8} r={2.2} fill={shade(shirt, 0.4)} stroke={LINE} strokeWidth={1} />)}
        </g>
      );
    // áo cánh: cổ tròn, nẹp cúc giữa
    return (
      <g>
        <path d="M86 132 Q100 146 114 132" stroke={LINE} strokeWidth={2.4} fill={shade(shirt, -0.12)} />
        <path d="M100 144 L100 214" stroke={shirtD} strokeWidth={2} />
        {[0, 1, 2].map((i) => <circle key={i} cx={100} cy={160 + i * 20} r={2.2} fill={shade(shirt, 0.45)} stroke={LINE} strokeWidth={1} />)}
      </g>
    );
  };
  const pattern = () => {
    const P = look.pattern;
    if (!P) return null;
    const pc = look.patternColor ?? shade(shirt, -0.3);
    return (
      <g clipPath={`url(#${id("body")})`}>
        {P === "hoa" &&
          Array.from({ length: 18 }).map((_, i) => (
            <g key={i} transform={`translate(${52 + ((i * 37) % 96)} ${142 + ((i * 53) % 120)})`}>
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 3.6} cy={Math.sin((a * Math.PI) / 180) * 3.6} r={2.6} fill={pc} />)}
              <circle r={1.8} fill="#F2D060" />
            </g>
          ))}
        {P === "ke" && Array.from({ length: 11 }).map((_, i) => <line key={i} x1={50 + i * 10} y1={130} x2={50 + i * 10} y2={270} stroke={pc} strokeWidth={2.4} opacity={0.6} />)}
        {P === "ke" && Array.from({ length: 10 }).map((_, i) => <line key={`h${i}`} x1={40} y1={140 + i * 14} x2={160} y2={140 + i * 14} stroke={pc} strokeWidth={1.6} opacity={0.45} />)}
        {P === "cham" && Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={52 + ((i * 29) % 96)} cy={144 + ((i * 41) % 116)} r={2.2} fill={pc} />)}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 200 400" width="100%" height="100%" style={{ overflow: "visible" }}>
      <defs>
        <clipPath id={id("body")}>
          <path d={bodyD} />
        </clipPath>
        <linearGradient id={id("sg")} x1="0" y1="0" x2="1" y2="0.25">
          <stop offset="0%" stopColor={shade(shirt, 0.16)} />
          <stop offset="55%" stopColor={shirt} />
          <stop offset="100%" stopColor={shade(shirt, -0.2)} />
        </linearGradient>
        <linearGradient id={id("pg")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={shade(pants, 0.12)} />
          <stop offset="100%" stopColor={shade(pants, -0.15)} />
        </linearGradient>
        <radialGradient id={id("kg")} cx="0.4" cy="0.38" r="0.72">
          <stop offset="0%" stopColor={shade(skin, 0.1)} />
          <stop offset="70%" stopColor={skin} />
          <stop offset="100%" stopColor={shade(skin, -0.12)} />
        </radialGradient>
        <clipPath id={id("face")}>
          <path d="M51 82 Q51 33 100 33 Q149 33 149 82 Q149 120 120 131 Q100 137 80 131 Q51 120 51 82Z" />
        </clipPath>
        {ghost && (
          <>
            <linearGradient id={id("gf")} gradientUnits="userSpaceOnUse" x1="0" y1="230" x2="0" y2="360">
              <stop offset="0%" stopColor="#fff" stopOpacity={1} />
              <stop offset="100%" stopColor="#fff" stopOpacity={0} />
            </linearGradient>
            <mask id={id("gm")}>
              <rect x={-100} y={-100} width={400} height={600} fill={`url(#${id("gf")})`} />
            </mask>
          </>
        )}
      </defs>
      <g
        transform={`${flip ? "translate(200 0) scale(-1 1) " : ""}${look.build ? `translate(100 0) scale(${look.build === "thin" ? 0.86 : 1.16} 1) translate(-100 0)` : ""}`.trim() || undefined}
        opacity={ghost ? 0.62 : 1}
        mask={ghost ? `url(#${id("gm")})` : undefined}
      >
        {!ghost && <ellipse cx={100} cy={386} rx={kneel ? 64 : 50} ry={8} fill="rgba(0,0,0,0.2)" />}
        <g transform={`translate(0 ${bob + bodyShift + floatY})${look.hunch && !kneel ? " rotate(6 100 380)" : ""}`}>
          {/* ---- chân ---- */}
          {kneel ? (
            <g>
              <ellipse cx={46} cy={300} rx={17} ry={8} fill={feet === "bare" ? skin : "#5B3A29"} stroke={LINE} strokeWidth={2.4} />
              <ellipse cx={154} cy={300} rx={17} ry={8} fill={feet === "bare" ? skin : "#5B3A29"} stroke={LINE} strokeWidth={2.4} />
              <path d="M54 246 Q100 236 146 246 Q158 270 158 296 Q100 314 42 296 Q42 270 54 246Z" fill={`url(#${id("pg")})`} stroke={olP} strokeWidth={SW} strokeLinejoin="round" />
              <path d="M100 252 Q98 280 100 302" stroke={shade(pants, -0.3)} strokeWidth={2.4} fill="none" />
              <path d="M66 276 q12 6 24 2 M134 276 q-12 6 -24 2" stroke={shade(pants, 0.2)} strokeWidth={2} fill="none" />
            </g>
          ) : look.robe ? (
            <g>
              {foot(84, -1)}
              {foot(116, 1)}
            </g>
          ) : (
            <g>
              {[
                [70, 98, 84, -1],
                [102, 130, 116, 1],
              ].map(([x0, x1, cx, sx]) => (
                <g key={cx}>
                  <path d={`M${x0} 244 L${x1} 244 L${x1 - 1 + sx} ${footY} L${x0 + 1 + sx} ${footY}Z`} fill={`url(#${id("pg")})`} stroke={olP} strokeWidth={SW} strokeLinejoin="round" />
                  <path d={`M${cx + 3 * sx} 262 L${cx + 4 * sx} ${footY - 4}`} stroke={shade(pants, -0.28)} strokeWidth={1.8} />
                  <path d={`M${x0 + 1 + sx} ${footY - 6} L${x1 - 1 + sx} ${footY - 6}`} stroke={shade(pants, -0.25)} strokeWidth={2} />
                  {foot(cx, sx)}
                </g>
              ))}
            </g>
          )}

          {look.hair === "long" && <Hair look={look} />}

          {/* ---- váy / áo dài phủ chân ---- */}
          {look.robe && (
            <g>
              <path
                d={kneel ? "M52 240 L148 240 Q160 270 162 300 Q100 314 38 300 Q40 270 52 240Z" : `M54 240 L146 240 Q156 ${240 + legH * 0.5} ${160 + (child ? -6 : 0)} ${240 + legH} Q100 ${248 + legH} ${40 + (child ? 6 : 0)} ${240 + legH} Q44 ${240 + legH * 0.5} 54 240Z`}
                fill={look.robe}
                stroke={LINE}
                strokeWidth={SW}
                strokeLinejoin="round"
              />
              {!kneel && <path d={`M86 250 Q84 ${240 + legH * 0.6} 80 ${236 + legH} M116 250 Q120 ${240 + legH * 0.6} 124 ${236 + legH}`} stroke={shade(look.robe, -0.22)} strokeWidth={2} fill="none" />}
              {look.trim && !kneel && (
                <path d={`M${44 + (child ? 6 : 0)} ${228 + legH} L${156 + (child ? -6 : 0)} ${228 + legH} L${160 + (child ? -6 : 0)} ${240 + legH} Q100 ${248 + legH} ${40 + (child ? 6 : 0)} ${240 + legH}Z`} fill={look.trim} stroke={LINE} strokeWidth={2} />
              )}
            </g>
          )}

          {/* ---- thân áo ---- */}
          <path d={bodyD} fill={`url(#${id("sg")})`} stroke={olS} strokeWidth={SW} strokeLinejoin="round" />
          {pattern()}
          <g clipPath={`url(#${id("body")})`}>
            {/* bóng khối bên phải + vệt sáng vai trái */}
            <path d="M128 124 Q148 150 152 270 L170 270 L170 120Z" fill="#000" opacity={0.07} />
            <path d="M60 142 Q72 136 84 138" stroke={shade(shirt, 0.3)} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
            {/* nếp áo */}
            <path d="M70 214 Q74 236 70 258" stroke={shirtD} strokeWidth={2} fill="none" opacity={0.8} />
            <path d="M130 220 Q127 240 131 258" stroke={shirtD} strokeWidth={2} fill="none" opacity={0.6} />
            <path d="M56 206 Q100 214 144 206" stroke={shirtD} strokeWidth={1.6} fill="none" opacity={0.45} />
          </g>
          {collar()}
          {look.apron && <path d="M70 168 L130 168 L136 258 L64 258Z" fill={look.apron} stroke={LINE} strokeWidth={2.5} />}
          {look.trim && !look.robe && <path d={`M50 250 L150 250 L152 ${hemY} Q100 ${hemY + 8} 48 ${hemY}Z`} fill={look.trim} stroke={LINE} strokeWidth={2} />}
          {look.sash && (
            <g>
              <path d="M58 142 Q100 176 142 142" stroke={look.sash} strokeWidth={10} fill="none" strokeLinecap="round" />
              <path d={`M58 146 Q${34 + Math.sin(frame / 10) * 8} 210 ${40 + Math.sin(frame / 12) * 14} 290`} stroke={look.sash} strokeWidth={8} fill="none" strokeLinecap="round" />
              <path d={`M142 146 Q${166 - Math.sin(frame / 11) * 8} 210 ${160 - Math.sin(frame / 13) * 14} 290`} stroke={look.sash} strokeWidth={8} fill="none" strokeLinecap="round" />
            </g>
          )}
          {look.belt && (
            <g>
              <rect x={53} y={212} width={94} height={12} rx={2} fill={look.belt} stroke={LINE} strokeWidth={2.4} />
              <path d="M112 224 L106 256 L118 252 L122 224Z" fill={look.belt} stroke={LINE} strokeWidth={2} />
            </g>
          )}
          {look.hauDong && <HauDongEmbroidery look={look} legH={legH} kneel={kneel} child={child} frame={frame} />}

          {/* ---- đầu ---- */}
          <g transform={`translate(0 ${headTilt})`}>
            {/* cổ */}
            <path d="M90 116 L91 138 Q100 143 109 138 L110 116Z" fill={skin} stroke={olK} strokeWidth={2.4} />
            <path d="M91 124 Q100 132 109 124 L109 130 Q100 136 91 130Z" fill={skinD} opacity={0.7} />
            {look.bruise && (
              <g>
                <rect x={91} y={122} width={18} height={10} fill="#6A3A6E" opacity={0.75} />
                {[93, 98, 103].map((x) => <ellipse key={x} cx={x + 2} cy={126} rx={2.4} ry={4} fill="#4A2050" opacity={0.8} />)}
              </g>
            )}
            {/* tai */}
            {!back &&
              [52, 148].map((x) => (
                <g key={x}>
                  <ellipse cx={x} cy={90} rx={8} ry={11} fill={skin} stroke={olK} strokeWidth={2.4} />
                  <path d={`M${x + (x < 100 ? -1 : 1) * 2} 85 q${x < 100 ? -3 : 3} 5 0 10`} stroke={skinD} strokeWidth={2} fill="none" />
                </g>
              ))}
            {/* mặt: tròn, cằm thon nhẹ */}
            <path d="M51 82 Q51 33 100 33 Q149 33 149 82 Q149 120 120 131 Q100 137 80 131 Q51 120 51 82Z" fill={`url(#${id("kg")})`} stroke={olK} strokeWidth={SW} />
            <g clipPath={`url(#${id("face")})`}>
              <path d="M132 40 Q156 90 120 136 L160 136 L160 40Z" fill="#000" opacity={0.07} />
              <ellipse cx={100} cy={40} rx={44} ry={14} fill="#000" opacity={0.06} />
            </g>
            {back && (
              <g>
                <path d="M50 84 Q50 32 100 32 Q150 32 150 84 Q150 124 100 134 Q50 124 50 84Z" fill={hairC} stroke={LINE} strokeWidth={SW} />
                <path d="M70 50 Q100 38 130 50" stroke={shade(hairC, 0.25)} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
                {look.hair === "long" && (
                  <path d={`M54 92 Q46 200 ${58 + Math.sin(frame / 20) * 3} 330 L${142 + Math.sin(frame / 22) * 3} 330 Q154 200 146 92Z`} fill={hairC} stroke={LINE} strokeWidth={SW} />
                )}
                {(look.hair === "bun" || look.hair === "greyBun") && <circle cx={100} cy={40} r={17} fill={hairC} stroke={LINE} strokeWidth={SW} />}
              </g>
            )}
            {!back && !ghost && !look.pale && (
              <g fill="#E98C8C" opacity={look.skin ? 0.32 : 0.5}>
                <ellipse cx={72} cy={103} rx={10} ry={6} />
                <ellipse cx={128} cy={103} rx={10} ry={6} />
              </g>
            )}
            {!back && ghost && <path d="M76 98 q9 6 18 0 M106 98 q9 6 18 0" stroke="#9FB2C2" strokeWidth={3} fill="none" />}
            {!back && look.hair !== "long" && <Hair look={look} />}
            {!back && look.hair === "long" && (
              <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={hairC} stroke={LINE} strokeWidth={SW} />
            )}
            {/* lọn tóc */}
            {!back && look.hair && look.hair !== "bald" && look.hair !== "messy" && !look.headwear && (
              <g stroke={shade(hairC, -0.4)} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.8}>
                <path d="M86 40 Q80 50 68 58" />
                <path d="M102 38 Q100 48 92 56" />
                <path d="M118 41 Q122 50 132 57" />
              </g>
            )}
            {/* ánh sáng trên tóc */}
            {!back && look.hair !== "bald" && !look.headwear && (
              <path d="M66 54 Q84 40 104 41" stroke={shade(hairC, 0.32)} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.75} />
            )}
            <Headwear kind={look.headwear} color={look.hatColor} />
            {look.wet && (
              <g>
                {[0, 1, 2, 3].map((k) => {
                  const t = ((frame + k * 13) % 40) / 40;
                  const x = [58, 142, 66, 134][k];
                  const y0 = back || look.hair === "long" ? 220 : 110;
                  return <path key={k} d={`M${x} ${y0 + t * 140} q-4 8 0 11 q4 -3 0 -11Z`} fill="#9FC4DA" stroke={LINE} strokeWidth={1.2} opacity={1 - t} />;
                })}
              </g>
            )}
            {!back && look.gaunt && (
              <g stroke={LINE} strokeWidth={2.2} fill="none" opacity={0.5} strokeLinecap="round">
                <path d="M64 98 Q68 112 78 120" />
                <path d="M136 98 Q132 112 122 120" />
              </g>
            )}
            {!back && look.wrinkles && (
              <g stroke={LINE} strokeWidth={1.8} fill="none" opacity={0.45} strokeLinecap="round">
                <path d="M80 60 Q100 54 120 60" />
                <path d="M84 66 Q100 62 116 66" />
                <path d="M88 100 Q85 110 90 118" />
                <path d="M112 100 Q115 110 110 118" />
                <path d="M68 86 l-6 -3 M68 91 l-6 0 M132 86 l6 -3 M132 91 l6 0" />
              </g>
            )}
            {!back && look.pale && (
              <g fill="#7A8090" opacity={0.35}>
                <ellipse cx={85} cy={96} rx={12} ry={5} />
                <ellipse cx={115} cy={96} rx={12} ry={5} />
              </g>
            )}
            {!back && look.stubble && (
              <g fill={look.stubble} opacity={0.6}>
                {Array.from({ length: 40 }).map((_, i) => {
                  const a = Math.PI * (0.14 + (i / 39) * 0.72);
                  const rr = 36 + (i % 3) * 5;
                  return <circle key={i} cx={100 + Math.cos(a) * rr * (i % 2 ? 1 : -1) * 0.85} cy={96 + Math.sin(a) * rr * 0.72} r={1.4} />;
                })}
              </g>
            )}
            {!back && (["sad", "cry", "determined", "angry", "surprised"].includes(expression) ? <Brows expression={expression} /> : <BrowsNeutral color={look.hair === "bald" ? shade(skin, -0.45) : shade(hairC, 0.05)} />)}
            {!back && <Eyes expression={expression} blink={blink} closed={bow} look={look} />}
            {!back && look.glasses && (
              <g stroke={LINE} strokeWidth={2.5} fill="rgba(255,255,255,0.25)">
                <circle cx={85} cy={88} r={11} />
                <circle cx={115} cy={88} r={11} />
                <path d="M96 88 L104 88" />
              </g>
            )}
            {/* mũi */}
            {!back && <path d="M100 95 Q104 101 99 104" stroke={skinD} strokeWidth={2.4} fill="none" strokeLinecap="round" />}
            {!back && look.beard && <path d="M80 114 Q100 160 120 114 Q111 124 100 122 Q89 124 80 114Z" fill={look.beard} stroke={LINE} strokeWidth={2.4} />}
            {!back && (
              <g transform="translate(0 2)">
                <Mouth expression={expression} open={mouthOpen} lip={look.pale ? "#6A4A86" : LINE} />
              </g>
            )}
            {!back && expression === "cry" && <Tears frame={frame} />}
            {look.headwear === "phuDien" && <Headwear kind="phuDien" color={look.hatColor} />}
            {expression === "angry" && <path d="M136 50 l8 -8 M140 56 l12 -4 M134 44 l2 -11" stroke="#C0392B" strokeWidth={3} strokeLinecap="round" />}
          </g>

          {arm("l", left, leftProp)}
          {arm("r", right, rightProp)}
        </g>
      </g>
    </svg>
  );
};

