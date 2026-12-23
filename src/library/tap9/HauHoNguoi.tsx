import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Character, type CharacterLook, type Expression, type Pose } from "../Character";
import { clamp, Quang, useUid } from "../SceneryVotVong";
import { AO_ME, DA_HOAI, DA_ME } from "./HauHoDo";
import { MayVe, SoVe } from "./HauHoDo";

/* Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-hau-ho-qua-mang.py), khăn phủ diện giá Mẫu Thoải, cây nến, sông Mã mờ sương. */
export const LN = "#2B2233";
const D = "#1D1820";
const ME: CharacterLook = { hair: "greyBun", hairColor: "#A39C96", skin: DA_ME, shirt: AO_ME, pants: "#2C2428", wrinkles: true, build: "thin", tap: "hauHoMe hauHoXoa" };
const LAM: CharacterLook = { hair: "short", hairColor: D, skin: "#EDC8A4", shirt: "#4E5E86", pants: "#2C2A36" };
const HOAI: CharacterLook = { hair: "long", hairColor: D, skin: DA_HOAI, shirt: "#5F8E88", pants: "#2F3040" };
const THU: CharacterLook = { hair: "bun", hairColor: "#4A2C22", skin: "#F0CDB0", shirt: "#F0B23C", pants: "#5A3A56", ribbon: "#E8506A" };
export const HH: Record<string, CharacterLook> = {
  me: ME, meNgoi: { ...ME, tap: "hauHoMe hauHoBoGoi" }, meNon: { ...ME, tap: "hauHoMe", headwear: "nonLa" },
  lam: LAM, lamAo: { ...LAM, shirt: "#F2F6F8", robe: "#F2F6F8", pants: "#F2F6F8", tap: "hauHoAoTrang" }, lamSo: { ...LAM, shirt: "#F2F6F8", robe: "#F2F6F8", pants: "#F2F6F8", tap: "hauHoAoTrang" },
  hoai: HOAI, hoaiMay: HOAI, thu: THU, thuMay: THU,
  dang1: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#7A2230", robe: "#7A2230", pants: "#7A2230", headwear: "khanDong", hatColor: "#4A1620" },
  dang2: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#C8587A", robe: "#C8587A", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#8A2A48" },
  cungVan: { hair: "short", hairColor: "#D8D4CC", skin: "#D6A880", shirt: "#26303E", robe: "#26303E", pants: "#E9E4D8", headwear: "khanDong", hatColor: "#1A2230", beard: "#E4E0D8", wrinkles: true, tap: "hauHoDan" },
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", wrinkles: true, headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030" },
  toi: { hair: "short", hairColor: "#1F1A24", skin: "#E6BE98", shirt: "#4A5A6A", pants: "#2F2A33" },
  k1: { hair: "bun", hairColor: D, shirt: "#9A3E5A", pants: "#2F2A33", headwear: "khanVan", hatColor: "#4A2030" }, k2: { hair: "short", hairColor: "#6A646A", skin: "#CE9C74", shirt: "#56745A", pants: "#3B3540", wrinkles: true },
  k3: { hair: "bun", hairColor: "#2A2024", skin: "#EBC09A", shirt: "#3E6E9A", pants: "#2F2A33" }, k4: { hair: "greyBun", hairColor: "#D8D4CE", skin: "#D8AC88", shirt: "#4E3A62", pants: "#2F2A33", headwear: "khanVan", hatColor: "#2A2434", wrinkles: true },
  k5: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#B87A3A", pants: "#3B3540" }, k6: { hair: "long", hairColor: D, shirt: "#C8A0C0", pants: "#3B3540" },
  tho: { hair: "short", hairColor: D, skin: "#D2A078", shirt: "#3E6EA8", pants: "#2E3E5A", headwear: "muBaoHo", stubble: "#4A3A34" },
  boTho: { hair: "short", hairColor: "#C8C4BE", skin: "#D8AE88", shirt: "#A8C8D8", pants: "#3B3540", wrinkles: true, build: "thin" },
  khachIm: { hair: "messy", hairColor: "#1D1820", skin: "#D8AC84", shirt: "#6A5A7A", pants: "#2F2A33", prop: "phone" },
  khach: { hair: "short", hairColor: D, skin: "#DDB088", shirt: "#5A6E4A", pants: "#2F2A33", headwear: "muBaoHo", hatColor: "#C83A3A" },
};
/** người trong nền: (x, y) = chân, size = chiều cao như trường size của cảnh */
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; talk?: boolean; mo?: number; loc?: string }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, talk, mo = 1, loc }) => { const f = useCurrentFrame(); const V = who === "lamSo" ? SoVe : who.endsWith("May") ? MayVe : null; return (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={HH[who]} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} />{V && !back && <svg width={size / 2} height={size} viewBox="0 0 200 400" overflow="visible"><g transform={`translate(0 ${p === "kneel" ? 76 : 0})`}><V f={f} /></g></svg>}</svg>
); };

/** GIÁ MẪU THOẢI: khăn trắng phủ diện kín đầu xuống lòng, ngồi im. (x, y) = mặt chiếu; cao ~600, rộng ~500 khi s = 1. Không mở khăn, không múa. */
export const KhanPhu: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const id = `hauHo-${useUid()}-`;
  const t = Math.sin(f / 38) * 2.4;
  const song = (y0: number, w: number, n: number, c: string, k: number) => <path d={`M${-w} ${y0} ${Array.from({ length: n }).map((_, i) => `q${w / n / 2} ${i % 2 ? 13 : -13} ${w / n} 0 t${w / n} 0`).join(" ")}`} stroke={c} strokeWidth={k} fill="none" strokeLinecap="round" />;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#C3D3DF" /><stop offset="30%" stopColor="#FFFFFF" /><stop offset="66%" stopColor="#F1F6F9" /><stop offset="100%" stopColor="#B6C7D6" /></linearGradient></defs>
      <ellipse cy={10} rx={290} ry={40} fill="#0A1420" opacity={0.34} />
      <path d="M-262 0 Q-246 -96 -150 -142 H150 Q246 -96 262 0 Q130 38 0 32 Q-130 38 -262 0Z" fill="#DCE7ED" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-206 -46 Q-120 -6 0 -8 Q120 -6 206 -46" stroke="#9DBACB" strokeWidth={6} fill="none" />{song(10, 236, 6, "#7FA9C0", 6)}
      <path d={`M-184 -64 Q-214 -256 -146 -376 Q-112 -424 -100 -476 Q-96 ${-604 + t} 0 ${-608 + t} Q96 ${-604 + t} 100 -476 Q112 -424 146 -376 Q214 -256 184 -64 Q154 -36 122 -56 Q82 -26 40 -48 Q0 -22 -40 -48 Q-82 -26 -122 -56 Q-154 -36 -184 -64Z`} fill="#F1F6F9" stroke={LN} strokeWidth={6.5} strokeLinejoin="round" /><path d={`M-184 -64 Q-214 -256 -146 -376 Q-112 -424 -100 -476 Q-96 ${-604 + t} 0 ${-608 + t} Q96 ${-604 + t} 100 -476 Q112 -424 146 -376 Q214 -256 184 -64 Q154 -36 122 -56 Q82 -26 40 -48 Q0 -22 -40 -48 Q-82 -26 -122 -56 Q-154 -36 -184 -64Z`} fill={`url(#${id})`} stroke={LN} strokeWidth={6.5} strokeLinejoin="round" />
      <path d="M-92 -452 Q-150 -300 -146 -90 M-54 -420 Q-86 -250 -72 -70 M92 -452 Q150 -300 146 -90 M54 -420 Q86 -250 72 -70 M4 -400 Q-8 -230 6 -58" stroke="#B4C6D4" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M-70 ${-548 + t} Q0 ${-586 + t} 70 ${-548 + t}`} stroke="#A9CBDC" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-60 -470 Q0 -430 60 -470" stroke="#D6E2EA" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M-188 -92 Q-154 -66 -122 -86 Q-82 -56 -40 -78 Q0 -52 40 -78 Q82 -56 122 -86 Q154 -66 188 -92" stroke="#6FA0BC" strokeWidth={8} fill="none" />{song(-128, 168, 5, "#9DBFD2", 5)}
      {[-168, -138, -104, -70, -34, 0, 34, 70, 104, 138, 168].map((a, i) => <path key={a} d={`M${a} ${-48 + (i % 2) * 10} v26`} stroke="#8FB6CC" strokeWidth={5} strokeLinecap="round" />)}
    </g>
  );
};

/** cây nến: (x, y) = chân đế. kieu: thuong · tat (ngả khung 60–100 rồi tắt) · dung (ngả rồi đứng thẳng lại) · daTat */
export const Nen: React.FC<{ x: number; y: number; s?: number; kieu?: "thuong" | "tat" | "dung" | "daTat"; quang?: number }> = ({ x, y, s = 1, kieu = "thuong", quang = 1 }) => {
  const f = useCurrentFrame();
  const g = kieu === "tat" ? interpolate(f, [54, 92], [0, 74], clamp) : kieu === "dung" ? interpolate(f, [46, 84, 128, 176], [0, 74, 78, 0], clamp) : 0;
  const tat = kieu === "daTat" || (kieu === "tat" && f > 104);
  const cao = kieu === "tat" ? interpolate(f, [88, 104], [1, 0.12], clamp) : kieu === "dung" ? interpolate(f, [46, 90, 128, 184, 200], [1, 0.45, 0.4, 1.35, 1.15], clamp) : 1;
  const w = Math.sin(f / 3.3 + x) * 3, k = f - (kieu === "tat" ? 104 : 0);
  return (
    <g>
      {!tat && <Quang x={x} y={y - 318 * s} r={330 * s * (0.5 + cao * 0.5)} k={quang} c="#FFB860" />}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-52 0 Q-46 -22 -16 -26 L-12 -74 H12 L16 -26 Q46 -22 52 0Z" fill="#D8A23C" stroke={LN} strokeWidth={5} strokeLinejoin="round" /><path d="M-40 -74 H40 L32 -92 H-32Z" fill="#F0C868" stroke={LN} strokeWidth={5} />
        <path d="M-19 -92 V-268 Q-10 -278 0 -274 Q12 -280 19 -266 V-92Z" fill="#F6F2E6" stroke={LN} strokeWidth={5} /><path d="M-19 -262 q-4 40 2 58 q5 6 5 -10 V-262Z M8 -268 q8 34 11 30" fill="#FFFFFF" stroke="#CFC8B4" strokeWidth={3} /><path d={`M0 -272 q${g * 0.06} -12 ${g * 0.12} -20`} stroke={LN} strokeWidth={5} fill="none" />
        {!tat && <g transform={`translate(${g * 0.1} -284) rotate(${g}) scale(1 ${cao})`}><path d={`M0 6 Q-24 -14 ${-9 + w} -46 Q${w} -68 ${w * 1.4} -92 Q${14 + w} -58 ${16 + w} -40 Q22 -12 0 6Z`} fill="#FF9A2E" /><path d={`M0 2 Q-12 -14 ${-3 + w * 0.7} -36 Q${w} -50 ${w} -60 Q10 -34 9 -20 Q10 -4 0 2Z`} fill="#FFF0B0" /></g>}
        {tat && [0, 1].map((i) => <path key={i} d={`M${i * 6} -292 q${Math.sin(k / 11 + i) * 26} -40 ${Math.sin(k / 15) * 14} -90 t${Math.sin(k / 13 + i) * 30} -110`} stroke="#D8DEE2" strokeWidth={6 - i * 2} fill="none" strokeLinecap="round" opacity={0.5} />)}
      </g>
    </g>
  );
};
/** khói hương bay lên từ (x, y) */
export const Khoi: React.FC<{ x: number; y: number; cao?: number; n?: number; mo?: number }> = ({ x, y, cao = 700, n = 4, mo = 0.3 }) => {
  const f = useCurrentFrame();
  return <g opacity={mo}>{Array.from({ length: n }).map((_, i) => { const a = Math.sin(f / 26 + i * 1.7) * 110, b = Math.sin(f / 33 + i * 1.4) * 150; return <path key={i} d={`M${x + (i - n / 2) * 14} ${y} C${x + a} ${y - cao * 0.3} ${x - b} ${y - cao * 0.55} ${x + b + (i - n / 2) * 50} ${y - cao}`} stroke="#F2F6F8" strokeWidth={5 + i * 3} fill="none" strokeLinecap="round" opacity={0.75 - i * 0.12} />; })}</g>;
};
/** chiếu cói: bốn góc, sọc, viền */
export const Chieu: React.FC<{ g: [number, number][]; n?: number; m?: string; v?: string }> = ({ g, n = 14, m = "#E6CF92", v = "#B8402E" }) => {
  const P = (a: [number, number], b: [number, number], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const d = "M" + g.map((p) => p.join(" ")).join(" L") + "Z";
  const o = [[0.04, 0.09], [0.96, 0.09], [0.96, 0.91], [0.04, 0.91]].map(([u, w]) => { const a = P(g[0], g[1], u), b = P(g[3], g[2], u); return P(a as [number, number], b as [number, number], w).join(" "); });
  return <g><path d={d} fill="#000" opacity={0.25} transform="translate(0 9)" /><path d={d} fill={m} stroke={LN} strokeWidth={5} strokeLinejoin="round" />{Array.from({ length: n - 1 }).map((_, i) => { const a = P(g[0], g[1], (i + 1) / n), b = P(g[3], g[2], (i + 1) / n); return <path key={i} d={`M${a.join(" ")} L${b.join(" ")}`} stroke="#B89A58" strokeWidth={3} opacity={0.65} />; })}<path d={`M${o.join(" L")}Z`} fill="none" stroke={v} strokeWidth={7} strokeLinejoin="round" /></g>;
};

/** SÔNG trước đền: nước rộng, núi đá vôi Thanh Hóa bờ kia, thuyền; gio: dem · xam · sang · chieu · suong */
export type GioSong = "dem" | "xam" | "sang" | "chieu" | "suong";
const SG: Record<GioSong, { t: string[]; nui: string[]; n: string[]; v: string }> = {
  dem: { t: ["#0A1626", "#17344A", "#3C6470"], nui: ["#1C3A4C", "#122A3A"], n: ["#3E6A74", "#0C2230"], v: "#A8D0D0" },
  xam: { t: ["#7E8E96", "#A8B4B4", "#CFD2C8"], nui: ["#8C9CA0", "#6E8086"], n: ["#B4C0BC", "#6A7E80"], v: "#F0F4F0" },
  sang: { t: ["#78BEDC", "#C0E2E0", "#FFF0CC"], nui: ["#8CBCB8", "#5E9A92"], n: ["#CDEADC", "#4E9C9C"], v: "#FFFFFF" },
  chieu: { t: ["#56608A", "#C88A86", "#F6C48A"], nui: ["#8A7890", "#5E5674"], n: ["#EDBC94", "#5A6484"], v: "#FFE8C0" },
  suong: { t: ["#8FA6B0", "#D8D2C4", "#F8E2C0"], nui: ["#B4BEC0", "#94A6AA"], n: ["#E4DCCC", "#8AA2A6"], v: "#FFFFFF" },
};
export const Song: React.FC<{ gio: GioSong; x?: number; w?: number; y0?: number; yH: number; yD: number }> = ({ gio, x = 0, w = 1080, y0 = 0, yH, yD }) => {
  const f = useCurrentFrame();
  const id = `hauHo-${useUid()}-`;
  const m = SG[gio];
  return (
    <svg x={x} y={y0} width={w} height={yD - y0} viewBox={`${x} ${y0} ${w} ${yD - y0}`}>
      <defs><linearGradient id={`${id}t`} x1="0" y1="0" x2="0" y2="1">{m.t.map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient><linearGradient id={`${id}n`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={m.n[0]} /><stop offset="100%" stopColor={m.n[1]} /></linearGradient></defs>
      <rect x={x} y={y0} width={w} height={yH - y0 + 4} fill={`url(#${id}t)`} />
      {gio === "sang" && <circle cx={820} cy={yH - 210} r={54} fill="#FFF8DC" />}{gio === "chieu" && <circle cx={260} cy={yH - 80} r={58} fill="#FFE8B0" />}
      {[0, 1, 2].map((i) => { const cx = ((i * 460 + f * 0.35) % 1500) - 200, cy = y0 + (yH - y0) * (0.2 + i * 0.18); return <path key={i} d={`M${cx} ${cy} q40 -46 110 -26 q50 -44 120 0 q70 -6 84 26 q-160 18 -314 0Z`} fill={gio === "dem" ? "#24455A" : "#FFFFFF"} opacity={0.5} />; })}
      <path d={`M-60 ${yH} V${yH - 70} Q10 ${yH - 190} 74 ${yH - 170} Q110 ${yH - 120} 150 ${yH - 104} Q190 ${yH - 260} 262 ${yH - 250} Q330 ${yH - 220} 350 ${yH - 90} Q430 ${yH - 60} 470 ${yH - 130} Q520 ${yH - 200} 580 ${yH - 170} Q640 ${yH - 70} 720 ${yH - 66} Q770 ${yH - 220} 840 ${yH - 236} Q910 ${yH - 230} 940 ${yH - 110} Q1000 ${yH - 150} 1060 ${yH - 140} T1200 ${yH - 60} V${yH}Z`} fill={m.nui[0]} />
      <path d={`M-60 ${yH} V${yH - 34} Q120 ${yH - 74} 300 ${yH - 36} T640 ${yH - 44} T960 ${yH - 34} T1200 ${yH - 40} V${yH}Z`} fill={m.nui[1]} />
      <rect x={x} y={yH} width={w} height={yD - yH} fill={`url(#${id}n)`} />
      {Array.from({ length: 34 }).map((_, i) => { const r = Math.abs(Math.sin(i * 91.7)), t = Math.abs(Math.sin(i * 37.3)), yy = yH + 10 + t * t * (yD - yH - 16), ww = 30 + t * 120; return <path key={i} d={`M${((r * 1400 + f * (0.4 + t)) % 1400) - 160} ${yy} q${ww / 2} ${-4 - t * 5} ${ww} 0`} stroke={m.v} strokeWidth={2 + t * 4} fill="none" strokeLinecap="round" opacity={0.5} />; })}
      <g transform={`translate(${700 + Math.sin(f / 60) * 20} ${yH + 26})`}><path d="M-60 0 Q0 26 64 -4 L50 18 Q0 30 -48 18Z" fill={gio === "dem" ? "#0A1822" : "#5A4A40"} /><path d="M-16 4 Q0 -26 22 2Z" fill={gio === "dem" ? "#14283A" : "#8A7458"} />{gio === "dem" && <circle cx={2} cy={-2} r={5} fill="#FFD080" />}</g>
      {gio === "suong" && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 380 + f * 0.8) % 1600) - 260} cy={yH + 10 + i * 34} rx={330} ry={36} fill="#FFFFFF" opacity={0.36} />)}
    </svg>
  );
};
