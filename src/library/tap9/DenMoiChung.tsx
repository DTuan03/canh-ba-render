import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "../Character";
import { clamp, FONT, Quang, r01, useHas, useUid as uid0 } from "../SceneryVotVong";

/* "Ngôi đền dựng bằng chuyện bịa" (Chi Lăng, Lạng Sơn; đền và người là dựng): đồ dùng chung của các file DenMoi*.tsx.
 * GỐC ĐA: thân bện nhiều dây, rễ chống như cột, rễ nổi toả như bàn tay, tán dẹt từng tầng; luôn ở bên TRÁI khung, núi đá vôi dựng đứng phía sau
 *   (khác cây tròn, bên phải, giữa đồng chiêm của "Cái miếu gốc đa").
 * KHÓI: cả truyện là là mặt đất, trôi về gốc đa (KhoiBo); chỉ cảnh 27 trở đi mới bay thẳng (KhoiThang).
 * HỒI TƯỞNG 1979: màu ngả tro, chỉ áo của Mười và quả na giữ màu vàng. Không súng đạn, không lính, không cờ. */
export { clamp, FONT, H, LINE, Quang, r01, useHas, W };
export const useUid = () => `denMoi-${uid0()}-`;
export const DO = "#D3231C", DO2 = "#A3140F", VANG = "#F5B921";

/* ---------- vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-ngoi-den-moi-xay.py) ---------- */
const L = (hair: CharacterLook["hair"], hairColor: string, shirt: string, pants = "#33303A", o: Partial<CharacterLook> = {}): CharacterLook => ({ hair, hairColor, shirt, pants, ...o });
export const DM: Record<string, CharacterLook> = {
  thinh: L("short", "#17131A", "#3E8C8A", "#3A3A46", { skin: "#E0B48A" }), thinhVest: L("short", "#17131A", "#2B3A66", "#2B3A66", { skin: "#E0B48A", tap: "denMoiVest" }),
  ong: L("short", "#EDEAE4", "#8A7F6C", "#4A443E", { skin: "#D0A078", wrinkles: true, gaunt: true, build: "thin", tap: "denMoiRau" }),
  ban1: L("messy", "#1F1A24", "#C8663A", undefined, { skin: "#CE9A70" }), ban2: L("short", "#2A2226", "#5E7E4A", undefined, { skin: "#D8A880", build: "stout" }),
  thau: L("short", "#1C181C", "#3A2A44", "#26222C", { skin: "#E6BE98", build: "stout", tap: "denMoiChuyen" }), thau2: L("short", "#8A8480", "#4E6A8A", undefined, { skin: "#D2A078", glasses: true }), thau3: L("bald", "#000", "#8A3A3A", "#26222C", { skin: "#D8A880" }),
  k1: L("bun", "#2A2226", "#C85A7A"), k2: L("short", "#2A2428", "#4E7AA0", undefined, { skin: "#D8A47C" }), k3: L("greyBun", "#CFC9C2", "#8A6A4E", undefined, { wrinkles: true, skin: "#DDB48E" }), k4: L("long", "#1F1A24", "#5EA08A"),
  k5: L("short", "#8A8480", "#8E8450", undefined, { wrinkles: true, skin: "#CE9A70" }), k6: L("bun", "#1F1A24", "#E09A4A", undefined, { skin: "#E6BE98" }), k7: L("messy", "#1F1A24", "#6A6E9A", undefined, { skin: "#D2A078" }), k8: L("greyBun", "#E2DED6", "#7A5A8A", undefined, { headwear: "khanVan", wrinkles: true }),
  cv1: L("short", "#1F1A24", "#1F4A4A", "#1F4A4A", { robe: "#1F4A4A", headwear: "khanDong", prop: "dan" }), cv2: L("short", "#5A545A", "#5A3A24", "#5A3A24", { robe: "#5A3A24", headwear: "khanDong", skin: "#D2A078" }),
  hd: L("bun", "#1F1A24", "#D8922A", "#F0ECE0", { robe: "#D8922A", trim: "#FFF0B8", headwear: "khanVan", hatColor: "#B86E14" }),
  // người chạy xuôi 1979: màu tro
  x1: L("bun", "#3A3632", "#7A7468", "#4A4640", { headwear: "nonLa", hatColor: "#C8BEA0", prop: "ganh", skin: "#CDB497" }), x2: L("short", "#3A3632", "#6A6E68", "#45423E", { prop: "tui", skin: "#C4A888" }), x3: L("greyBun", "#B8B2A8", "#80766A", "#4A4640", { headwear: "khanVan", hatColor: "#5A544C", skin: "#C9AE90", wrinkles: true, prop: "tui" }),
  x4: L("short", "#3A3632", "#8A8474", "#4A4640", { child: true, skin: "#CDB497" }), x5: L("bun", "#3A3632", "#746E74", "#45423E", { prop: "ganh", skin: "#CDB497" }), x6: L("haiBim", "#3A3632", "#948C7C", "#4A4640", { child: true, skin: "#CDB497", tie: "#8A8070" }), x7: L("messy", "#3A3632", "#626660", "#403D3A", { prop: "ganh", skin: "#BFA282" }),
  me79: L("bun", "#4A443E", "#80746A", "#45423E", { headwear: "khanVan", hatColor: "#5A5048", skin: "#CDB497" }), anh79: L("short", "#2E2A28", "#6E7A72", "#45423E", { skin: "#C9A582" }),
  muoi: L("braid", "#2A2224", "#F6C32C", "#4A4238", { child: true, skin: "#E8C4A0", tie: "#C8482E", feet: "bare", tap: "denMoiGui" }),
};
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; mo?: number; loc?: string; them?: Partial<CharacterLook> }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, mo = 1, loc, them }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...DM[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg>
);
/** đầu người ngồi quay lưng ở mép dưới khung */
export const DauKhach: React.FC<{ y?: number }> = ({ y = 1880 }) => <g>{[30, 205, 875, 1050].map((x, i) => <g key={x} transform={`translate(${x} ${y + (i % 2) * 30})`}><path d="M-125 160 Q-112 6 0 0 Q112 6 125 160Z" fill={["#A8506A", "#3E6284", "#7A5E48", "#4A8272"][i]} stroke={LINE} strokeWidth={5} /><circle cy={-56} r={74} fill={["#1F1A20", "#2A2226", "#B8B2AA", "#1C171C"][i]} stroke={LINE} strokeWidth={5} />{i % 2 === 0 && <circle cy={-128} r={27} fill={i ? "#B8B2AA" : "#1F1A20"} stroke={LINE} strokeWidth={5} />}</g>)}</g>;

/* ---------- giờ trong ngày ---------- */
export type Gio = "ngay" | "chieu" | "dem" | "sang" | "xua" | "ke" | "xuaDem";
export const gioOf = (has: (k: string) => boolean): Gio => (["chieu", "dem", "sang", "xuaDem", "xua", "ke"] as Gio[]).find((k) => has(k)) ?? "ngay";
type Mau = { sky: string[]; nui: string[]; reu: string; dat: string[]; than: string[]; la: string[]; duong: string; vet: string };
export const MAU: Record<Gio, Mau> = {
  ngay: { sky: ["#4FA9DC", "#BFE4EE", "#F7F2D6"], nui: ["#A9C0C8", "#8FA8AE", "#76908F"], reu: "#6E9C62", dat: ["#D9B07E", "#C4935E"], than: ["#9A6C48", "#7E5436", "#5E3C26"], la: ["#2F6B3C", "#4A8E48", "#78B558"], duong: "#6A6C74", vet: "#F4F0E0" },
  chieu: { sky: ["#6A5A9A", "#E88A6A", "#FBD58E"], nui: ["#B08A98", "#8E6E86", "#6E566E"], reu: "#6A6A56", dat: ["#C98E66", "#A86E4C"], than: ["#8A5A42", "#6E4432", "#4E2F24"], la: ["#3A5A3A", "#5E7E3E", "#9A9A4A"], duong: "#5E5A68", vet: "#FBE6C0" },
  dem: { sky: ["#0C1026", "#1E2444", "#4A3A50"], nui: ["#2E3558", "#242A48", "#1B2038"], reu: "#22344A", dat: ["#5E4638", "#3E2E2C"], than: ["#6A4A3A", "#4E352C", "#33221F"], la: ["#12261F", "#1D3A2A", "#2F5236"], duong: "#33343F", vet: "#C8B890" },
  sang: { sky: ["#8FB0CC", "#F6C8B0", "#FFF1CC"], nui: ["#C2C4CC", "#A4AEB4", "#8A9C9C"], reu: "#86A67E", dat: ["#DDBB92", "#C49C70"], than: ["#9A7050", "#7E563A", "#5E3E2A"], la: ["#3A744A", "#5E9A54", "#9CC46A"], duong: "#74747C", vet: "#FFF6E0" },
  xua: { sky: ["#8E9088", "#BDB6A2", "#DDD0B2"], nui: ["#A8A698", "#918F84", "#7A786E"], reu: "#7E8270", dat: ["#AEA084", "#8E8068"], than: ["#7E7060", "#665A4C", "#4C4238"], la: ["#565E4C", "#6E7660", "#8E947A"], duong: "#9A8C72", vet: "#CFC4A8" },
  ke: { sky: ["#E8A83C", "#F8CF6E", "#FFF2C4"], nui: ["#E2B468", "#CE9A54", "#B47E44"], reu: "#A8984A", dat: ["#E2B46A", "#C08E4A"], than: ["#A86E3E", "#8A542E", "#623A20"], la: ["#6E7A34", "#94983E", "#C8BA54"], duong: "#D8A860", vet: "#FFF2C4" },
  xuaDem: { sky: ["#23262E", "#3A3C42", "#5A5650"], nui: ["#4A4C50", "#3C3E42", "#303236"], reu: "#3A4038", dat: ["#5A5448", "#3E3A34"], than: ["#544A40", "#40382F", "#2C2722"], la: ["#23292A", "#2F362E", "#444C40"], duong: "#4A463E", vet: "#8A8270" },
};
export const Troi: React.FC<{ g: Gio; h?: number }> = ({ g, h = 1300 }) => {
  const id = useUid(), f = useCurrentFrame(), m = MAU[g];
  return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{m.sky.map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient></defs><rect width={W} height={h} fill={`url(#${id})`} />
    {(g === "dem" || g === "xuaDem") && Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={r01(i) * W} cy={r01(i, 2) * 620} r={2 + r01(i, 3) * 3} fill="#FFF6DC" opacity={0.35 + 0.35 * Math.sin(f / 14 + i * 2)} />)}
    {(g === "ngay" || g === "sang" || g === "chieu") && [[180, 250, 1], [700, 170, 1.3], [980, 400, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${((x + f * 0.25) % 1300) - 100} ${y}) scale(${s})`} d="M-90 20 Q-96 -14 -54 -14 Q-40 -50 0 -40 Q40 -56 54 -16 Q98 -14 92 20Z" fill="#FFF" opacity={g === "chieu" ? 0.4 : 0.85} />)}
    {g === "chieu" && <circle cx={860} cy={560} r={84} fill="#FFE6A0" />}{g === "sang" && <circle cx={800} cy={690} r={76} fill="#FFF8DC" />}{g === "ke" && <><circle cx={760} cy={430} r={150} fill="#FFF6CC" /><circle cx={760} cy={430} r={250} fill="#FFF6CC" opacity={0.35} /></>}</g>;
};
/** một ngọn núi đá vôi dựng đứng: chân (x, y), rộng w, cao h */
const Nui: React.FC<{ x: number; y: number; w: number; h: number; c: string; reu: string; i: number }> = ({ x, y, w, h, c, reu, i }) => {
  const a = 0.18 + r01(i) * 0.12, b = 0.16 + r01(i, 2) * 0.14;
  return <g transform={`translate(${x} ${y})`}>
    <path d={`M0 0 Q${w * 0.05} ${-h * 0.5} ${w * a} ${-h * 0.74} Q${w * (a + 0.06)} ${-h * 0.98} ${w * 0.46} ${-h} Q${w * 0.62} ${-h * 1.01} ${w * (1 - b - 0.06)} ${-h * 0.8} Q${w * 0.96} ${-h * 0.5} ${w} 0Z`} fill={c} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${w * 0.3} ${-h * 0.86} Q${w * 0.26} ${-h * 0.6} ${w * 0.32} ${-h * 0.4} M${w * 0.5} ${-h * 0.92} Q${w * 0.56} ${-h * 0.7} ${w * 0.5} ${-h * 0.5} M${w * 0.68} ${-h * 0.78} Q${w * 0.72} ${-h * 0.55} ${w * 0.66} ${-h * 0.36} M${w * 0.42} ${-h * 0.4} V${-h * 0.24}`} stroke="#FFF" strokeWidth={9} opacity={0.22} fill="none" strokeLinecap="round" />
    <path d={`M${w * 0.36} ${-h * 0.84} q8 60 -6 130 M${w * 0.6} ${-h * 0.82} q14 80 0 150 M${w * 0.2} ${-h * 0.5} q10 50 0 100`} stroke={LINE} strokeWidth={4} opacity={0.35} fill="none" strokeLinecap="round" />
    {[[0.46, 0.98, 0.2], [0.2, 0.68, 0.12], [0.8, 0.7, 0.13], [0.52, 0.55, 0.12]].map(([px, py, r], k) => <path key={k} transform={`translate(${w * px} ${-h * py})`} d={`M${-w * r} 14 q${w * r * 0.2} -34 ${w * r * 0.6} -20 q${w * r * 0.4} -34 ${w * r * 0.8} 0 q${w * r * 0.5} -6 ${w * r * 0.6} 24 q${-w * r} 22 ${-w * r * 2} -4Z`} fill={reu} opacity={0.85} />)}
  </g>;
};
export const DayNui: React.FC<{ g: Gio; y?: number; k?: number }> = ({ g, y = 1080, k = 1 }) => {
  const m = MAU[g];
  return <g>{([[-90, 420, 560, 0], [250, 360, 680, 0], [560, 330, 520, 0], [800, 400, 640, 0], [90, 330, 390, 1], [440, 300, 330, 1], [690, 340, 430, 1], [-120, 300, 260, 2], [960, 260, 300, 2]] as number[][]).map(([x, w, h, l], i) => <Nui key={i} x={x} y={y} w={w} h={h * k} c={m.nui[l]} reu={m.reu} i={i} />)}<rect y={y - 180} width={W} height={190} fill={m.sky[2]} opacity={0.25} style={{ filter: "blur(24px)" }} /></g>;
};

/* ---------- gốc đa ---------- */
/** đám lá dẹt có mép lượn */
const Tan: React.FC<{ x: number; y: number; rx: number; ry: number; c: string; i: number; vien?: string }> = ({ x, y, rx, ry, c, i, vien = LINE }) => {
  const n = 13, P = Array.from({ length: n }).map((_, k) => { const a = (k / n) * Math.PI * 2, q = 0.9 + r01(i * 20 + k) * 0.18; return [Math.cos(a) * rx * q, Math.sin(a) * ry * q]; });
  const d = P.map((p, k) => { const e = P[(k + 1) % n], mx = (p[0] + e[0]) / 2, my = (p[1] + e[1]) / 2; return `${k ? "" : `M${p[0].toFixed(0)} ${p[1].toFixed(0)}`} Q${(mx * 1.24).toFixed(0)} ${(my * 1.34).toFixed(0)} ${e[0].toFixed(0)} ${e[1].toFixed(0)}`; }).join(" ");
  return <path transform={`translate(${x} ${y})`} d={d + "Z"} fill={c} stroke={vien} strokeWidth={6} strokeLinejoin="round" />;
};
/** Cây đa, gốc (0,0) = giữa chân thân. Rễ na: điểm RE_NA. dan = chỉ thân rễ (không tán) */
export const RE_NA = { x: 205, y: -34 };
export const CayDa: React.FC<{ x: number; y: number; s?: number; g: Gio; tan?: boolean; lat?: boolean }> = ({ x, y, s = 1, g, tan = true, lat }) => {
  const m = MAU[g], f = useCurrentFrame(), sw = Math.sin(f / 34) * 5;
  // [đường, bề dày, lớp màu]
  const SAU: [string, number][] = [["M-250 -560 Q-330 -300 -300 30", 40], ["M330 -600 Q372 -320 352 20", 34], ["M430 -640 Q480 -330 462 10", 24], ["M-380 -600 Q-430 -300 -412 16", 26], ["M-170 -300 Q-420 -520 -640 -560", 58], ["M130 -320 Q400 -560 700 -590", 60], ["M0 -400 Q-60 -720 -230 -880", 66], ["M50 -400 Q120 -700 300 -880", 62]];
  const THAN: [string, number][] = [["M-108 20 Q-90 -160 -96 -330 Q-110 -560 -310 -840", 96], ["M-30 24 Q-60 -200 -14 -380 Q20 -600 -30 -900", 112], ["M62 24 Q90 -170 44 -340 Q60 -560 190 -880", 100], ["M124 20 Q120 -120 100 -260 Q90 -480 330 -790", 62], ["M-150 20 Q-150 -110 -130 -260", 54]];
  const RE: [string, number][] = [["M-110 -30 Q-230 10 -330 30 Q-430 40 -520 80", 50], ["M-60 -4 Q-130 70 -240 100 Q-320 120 -370 170", 44], ["M0 0 Q10 90 -50 150 Q-90 190 -80 240", 42], ["M60 0 Q120 80 210 110 Q300 130 350 190", 46], ["M100 -40 Q180 -24 270 -6 Q380 10 470 50", 60], ["M20 10 Q70 110 110 170", 30]];
  const ve = (A: [string, number][], c: string, w0 = 0) => <>{A.map(([d, w], i) => <path key={i} d={d} stroke={LINE} strokeWidth={w + 11} fill="none" strokeLinecap="round" />)}{A.map(([d, w], i) => <path key={i} d={d} stroke={c} strokeWidth={w + w0} fill="none" strokeLinecap="round" />)}</>;
  return (
    <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`}>
      {tan && <g transform={`translate(${sw * 0.4} 0)`}>{([[-430, -760, 330, 130], [430, -800, 350, 140], [0, -1010, 420, 170], [-210, -900, 300, 130], [650, -660, 210, 90], [-640, -640, 190, 84]] as number[][]).map(([a, b, c, d], i) => <Tan key={i} x={a} y={b} rx={c} ry={d} c={m.la[0]} i={i} />)}</g>}
      {ve(SAU, m.than[2])}
      {ve(RE, m.than[1])}
      {ve(THAN, m.than[0])}
      {/* rãnh thân, bướu, hốc */}
      <path d="M-66 10 Q-70 -170 -58 -330 M18 14 Q30 -190 18 -350 M96 0 Q104 -140 74 -280 M-124 0 Q-120 -120 -116 -220 M-20 -60 Q-34 -200 -4 -320 M-150 -430 Q-120 -390 -104 -320 M90 -500 Q70 -430 60 -380" stroke={m.than[2]} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M-46 -120 Q-50 -170 -34 -200 M40 -90 Q48 -140 40 -190 M-92 -250 Q-86 -290 -90 -330 M116 -60 Q116 -90 110 -120" stroke="#FFF" strokeWidth={6} opacity={g === "dem" || g === "xuaDem" ? 0.1 : 0.24} fill="none" strokeLinecap="round" />
      <path d="M-22 -210 Q-46 -250 -20 -290 Q14 -300 20 -258 Q18 -214 -22 -210Z" fill={m.than[2]} stroke={LINE} strokeWidth={6} />
      <path d="M-500 74 Q-420 34 -330 24 M210 104 Q300 124 344 180 M140 -44 Q260 -22 380 6 M-230 92 Q-310 112 -356 156" stroke="#FFF" strokeWidth={6} opacity={g === "dem" || g === "xuaDem" ? 0.1 : 0.22} fill="none" strokeLinecap="round" />
      {/* rễ buông */}
      {Array.from({ length: 24 }).map((_, i) => { const a = -600 + i * 54, dai = 130 + r01(i, 5) * 260, y0 = -600 - r01(i, 7) * 60; return Math.abs(a) < 110 ? null : <path key={i} d={`M${a} ${y0} Q${a + sw * (1 + r01(i))} ${y0 + dai * 0.6} ${a + sw * 2 * r01(i, 3)} ${y0 + dai}`} stroke={i % 3 ? m.than[1] : m.than[2]} strokeWidth={5 + r01(i, 9) * 6} fill="none" strokeLinecap="round" />; })}
      {tan && <g transform={`translate(${sw} 0)`}>{([[-560, -720, 210, 88, 1], [560, -740, 230, 92, 1], [-300, -830, 260, 104, 1], [270, -860, 270, 110, 1], [-20, -940, 280, 116, 1], [-420, -910, 180, 76, 2], [430, -930, 190, 80, 2], [60, -1080, 230, 88, 2], [-170, -1030, 170, 72, 2], [0, -790, 190, 70, 2]] as number[][]).map(([a, b, c, d, l], i) => <Tan key={i} x={a} y={b} rx={c} ry={d} c={m.la[l]} i={i + 9} />)}
        {Array.from({ length: 64 }).map((_, i) => { const a = -620 + r01(i, 11) * 1240, b = -1120 + r01(i, 13) * 430 + Math.abs(a) * 0.22; return <path key={i} transform={`translate(${a} ${b}) rotate(${r01(i, 17) * 180})`} d="M-15 0 Q0 -12 15 0 Q0 12 -15 0Z" fill={m.la[i % 2 ? 2 : 0]} opacity={0.75} />; })}</g>}
    </g>
  );
};

/* ---------- quả na ---------- */
export const Na: React.FC<{ x: number; y: number; r: number; chin?: boolean; g?: Gio; cuong?: boolean }> = ({ x, y, r, chin, g, cuong = true }) => {
  const a = chin ? "#F2C53A" : "#8DB45A", b = chin ? "#FFE48A" : "#B9D684", v = chin ? "#A8701A" : "#4E7434", toi = g === "dem" && !chin;
  const nho = r < 34;
  const O: [number, number][] = nho ? [[0, -0.42], [-0.5, -0.2], [0.5, -0.2], [0, 0.08], [-0.42, 0.38], [0.42, 0.38], [0, 0.62]] : [];
  if (!nho) for (let j = 0; j < 7; j++) { const yy = -0.78 + j * 0.27, w = Math.sqrt(Math.max(0, 1 - yy * yy)) * 0.92, n = Math.max(1, Math.round(w * 6)); for (let i = 0; i < n; i++) O.push([(n === 1 ? 0 : -w + (2 * w * i) / (n - 1)) * 0.92 + (j % 2 ? 0.03 : 0), yy]); }
  const q = nho ? 0.33 : 0.21;
  return (
    <g transform={`translate(${x} ${y}) scale(${r})`} opacity={toi ? 0.9 : 1}>
      {cuong && <path d="M0 -0.86 Q0.02 -1.14 0.16 -1.26" stroke={LINE} strokeWidth={0.19} fill="none" strokeLinecap="round" />}{cuong && <path d="M0 -0.86 Q0.02 -1.14 0.16 -1.26" stroke="#7A5A34" strokeWidth={0.09} fill="none" strokeLinecap="round" />}
      <path d="M0 -0.94 Q0.62 -1.12 0.96 -0.46 Q1.16 0.24 0.62 0.76 Q0.22 1.1 0 1.02 Q-0.22 1.1 -0.62 0.76 Q-1.16 0.24 -0.96 -0.46 Q-0.62 -1.12 0 -0.94Z" fill={v} stroke={LINE} strokeWidth={nho ? 0.16 : 0.08} />
      {O.map(([px, py], i) => { const k = 1 - Math.abs(px) * 0.28; return <g key={i} transform={`translate(${px} ${py})`}><path d={`M${-q * k} ${-q * 0.3} Q${-q * 0.6 * k} ${-q} 0 ${-q * 0.96} Q${q * 0.6 * k} ${-q} ${q * k} ${-q * 0.3} Q${q * 0.8 * k} ${q * 0.8} 0 ${q} Q${-q * 0.8 * k} ${q * 0.8} ${-q * k} ${-q * 0.3}Z`} fill={a} stroke={v} strokeWidth={0.03} />{!nho && <path d={`M${-q * 0.5 * k} ${-q * 0.3} Q${-q * 0.2} ${-q * 0.74} ${q * 0.3 * k} ${-q * 0.62}`} stroke={b} strokeWidth={0.05} fill="none" strokeLinecap="round" />}</g>; })}
    </g>
  );
};
/** gùi nan đầy na, gốc = đáy giữa, cao ~150 */
export const GuiNa: React.FC<{ x: number; y: number; s?: number; it?: boolean }> = ({ x, y, s = 1, it }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {(it ? [[-6, -172]] : [[-44, -148], [0, -160], [44, -148], [-22, -176], [24, -178]]).map(([a, b], i) => <Na key={i} x={a} y={b} r={30} cuong={false} chin={i === 3} />)}
    <path d="M-76 -140 L-52 0 H52 L76 -140Z" fill="#B88A50" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><path d="M-70 -108 H70 M-65 -76 H65 M-60 -44 H60 M-56 -16 H56" stroke="#7E5A30" strokeWidth={6} /><path d="M-44 -138 L-30 -2 M-14 -138 L-10 -2 M16 -138 L12 -2 M46 -138 L32 -2" stroke="#7E5A30" strokeWidth={4} /><rect x={-82} y={-152} width={164} height={20} rx={9} fill="#D0A468" stroke={LINE} strokeWidth={5} />
  </g>
);

/* ---------- khói ---------- */
/** khói là là mặt đất chảy từ (x0,y0) tới (x1,y1) */
export const KhoiBo: React.FC<{ x0: number; y0: number; x1: number; y1: number; k?: number; day?: number; cong?: number }> = ({ x0, y0, x1, y1, k = 0.6, day = 60, cong = 30 }) => {
  const f = useCurrentFrame(), dx = x1 - x0, dy = y1 - y0, dai = Math.hypot(dx, dy), nx = -dy / dai, ny = dx / dai;
  return (
    <g>
      <g style={{ filter: "blur(9px)" }}>{Array.from({ length: 16 }).map((_, i) => { const t = (i / 16 + f / 230) % 1, l = Math.sin(t * 9 + i * 2) * cong, o = Math.min(1, t * 5) * Math.min(1, (1 - t) * 5); return <ellipse key={i} cx={x0 + dx * t + nx * l} cy={y0 + dy * t + ny * l} rx={day * (1.7 + r01(i))} ry={day * (0.42 + r01(i, 2) * 0.3)} fill="#F6F0E2" opacity={k * 0.55 * o} />; })}</g>
      <g fill="none" stroke="#FFFBF0" strokeLinecap="round">{[-1, 0, 1].map((j) => { const N = 14, P = Array.from({ length: N + 1 }).map((_, i) => { const t = i / N, w = Math.sin(t * 11 - f / 13 + j * 1.9) * cong * 0.55 * Math.sin(Math.PI * t) + j * day * 0.42 * (1 - t * 0.6); return `${(x0 + dx * t + nx * w).toFixed(1)} ${(y0 + dy * t + ny * w).toFixed(1)}`; }); return <path key={j} d={`M${P[0]} L${P.slice(1).join(" L")}`} strokeLinejoin="round" strokeWidth={j ? 7 : 11} opacity={k * (j ? 0.6 : 0.85)} strokeDasharray={`${90 + j * 20} 46`} strokeDashoffset={-f * 3.4 + j * 40} />; })}</g>
    </g>
  );
};
/** khói bay thẳng lên từ (x,y), cao h */
export const KhoiThang: React.FC<{ x: number; y: number; h: number; k?: number; w?: number }> = ({ x, y, h, k = 0.8, w = 20 }) => {
  const f = useCurrentFrame(), id = useUid(), len = h * Math.min(1, (f + 6) / 70);
  return <g><defs><linearGradient id={id} x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor="#FFFDF4" stopOpacity={0.95} /><stop offset="70%" stopColor="#FFFDF4" stopOpacity={0.6} /><stop offset="100%" stopColor="#FFFDF4" stopOpacity={0} /></linearGradient></defs>
    <path d={`M${x - 3} ${y} Q${x - w} ${y - len * 0.5} ${x - w * 2.2} ${y - len} H${x + w * 2.2} Q${x + w} ${y - len * 0.5} ${x + 3} ${y}Z`} fill={`url(#${id})`} opacity={k * 0.45} style={{ filter: "blur(8px)" }} />
    {[-1, 0, 1].map((j) => { const N = 16; const P = Array.from({ length: N + 1 }).map((_, i) => { const t = i / N; return `${(x + j * w * t + Math.sin(t * 9 - f / 11 + j * 2) * w * 0.5 * t).toFixed(1)} ${(y - len * t).toFixed(1)}`; }); return <path key={j} d={`M${P.join(" L")}`} stroke={`url(#${id})`} strokeWidth={j ? 5 : 9} fill="none" strokeLinejoin="round" opacity={k} />; })}</g>;
};
/** nắm hương cắm: gốc (0,0), n nén cao c; khoiXuong: khói rũ xuống */
export const Huong: React.FC<{ x: number; y: number; n?: number; c?: number; s?: number }> = ({ x, y, n = 5, c = 110, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: n }).map((_, i) => { const d = n === 1 ? 0 : (i / (n - 1) - 0.5) * 2, X = d * c * 0.36, Y = -c * (1 - Math.abs(d) * 0.12 - r01(i) * 0.1); return <g key={i}><path d={`M${d * c * 0.12} 0 L${X} ${Y}`} stroke="#B8382A" strokeWidth={5} strokeLinecap="round" /><circle cx={X} cy={Y} r={5} fill="#FFB04A" opacity={0.75 + 0.25 * Math.sin(f / 5 + i)} /></g>; })}</g>;
};
export const BatHuong: React.FC<{ x: number; y: number; s?: number; n?: number; da?: boolean }> = ({ x, y, s = 1, n = 5, da }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Huong x={0} y={-74} n={n} c={96} /><path d={`M-52 -80 H52 Q70 -30 40 0 H-40 Q-70 -30 -52 -80Z`} fill={da ? "#9A9488" : "#F6F8F8"} stroke={LINE} strokeWidth={5} /><rect x={-60} y={-90} width={120} height={16} rx={7} fill={da ? "#B0AA9C" : "#F6F8F8"} stroke={LINE} strokeWidth={5} />{!da && <path d="M-42 -40 q14 -18 28 0 t28 0 t28 0" stroke="#2E62A8" strokeWidth={6} fill="none" strokeLinecap="round" />}</g>
);

/* ---------- đền mới sơn đỏ chót (mặt tiền), chân giữa (0,0), rộng ~620, cao ~760 ---------- */
export const DenDo: React.FC<{ x: number; y: number; s?: number; dem?: boolean; bien?: boolean; xay?: boolean; do_?: boolean }> = ({ x, y, s = 1, dem, bien = true, xay, do_ }) => {
  const f = useCurrentFrame(), son = xay ? "#C9A088" : DO, ngoi = xay ? "#D8BFA4" : "#F08A24";
  const mai = (yy: number, w: number, h: number) => <g transform={`translate(0 ${yy})`}><path d={`M${-w} 0 Q${-w - 50} -10 ${-w - 62} -52 Q${-w + 20} -34 ${-w * 0.62} ${-h} H${w * 0.62} Q${w - 20} -34 ${w + 62} -52 Q${w + 50} -10 ${w} 0Z`} fill={ngoi} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />{Array.from({ length: 13 }).map((_, i) => { const t = i / 12 - 0.5; return <path key={i} d={`M${t * w * 1.2} ${-h + 4} L${t * w * 1.94} -4`} stroke={LINE} strokeWidth={3} opacity={0.35} />; })}<rect x={-w * 0.64} y={-h - 18} width={w * 1.28} height={22} rx={6} fill={xay ? "#E2D4BC" : VANG} stroke={LINE} strokeWidth={5} /></g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2].map((i) => <rect key={i} x={-330 + i * 14} y={-30 * (i + 1)} width={660 - i * 28} height={32} fill={["#D8D2C6", "#E6E0D4", "#F2EDE2"][i]} stroke={LINE} strokeWidth={5} />)}
      <rect x={-270} y={-400} width={540} height={312} fill={xay ? "#D8C2AE" : "#E84A38"} stroke={LINE} strokeWidth={6} />
      {!do_ && <><path d="M-96 -88 V-340 H96 V-88Z" fill={dem ? "#FFD27A" : "#7A120C"} stroke={LINE} strokeWidth={6} />{dem || <path d="M-60 -88 V-200 Q0 -260 60 -200 V-88Z" fill="#F2A93A" opacity={0.5} />}{[-1, 1].map((k) => <path key={k} d={`M${k * 96} -340 L${k * 150} -322 V-84 L${k * 96} -88Z`} fill={son} stroke={LINE} strokeWidth={5} />)}</>}
      {[-270, -168, 168, 270].map((a) => <g key={a}><rect x={a - 21} y={-402} width={42} height={316} fill={xay ? "#C8B4A0" : DO2} stroke={LINE} strokeWidth={5} />{!xay && <path d={`M${a - 14} -120 q28 -24 28 -56 q-28 -24 -28 -56 q28 -24 28 -56 q-28 -20 -14 -60`} stroke={VANG} strokeWidth={7} fill="none" />}<rect x={a - 28} y={-104} width={56} height={18} fill="#F2EDE2" stroke={LINE} strokeWidth={4} /></g>)}
      {mai(-394, 330, 110)}
      <rect x={-190} y={-620} width={380} height={112} fill={xay ? "#D8C2AE" : son} stroke={LINE} strokeWidth={6} />{!do_ && mai(-612, 250, 104)}
      {!xay && !do_ && <g><circle cy={-748} r={26} fill={VANG} stroke={LINE} strokeWidth={5} /><path d="M-60 -730 Q-110 -790 -160 -738 M60 -730 Q110 -790 160 -738" stroke={LINE} strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-60 -730 Q-110 -790 -160 -738 M60 -730 Q110 -790 160 -738" stroke={VANG} strokeWidth={10} fill="none" strokeLinecap="round" /></g>}
      {bien && !xay && !do_ && <g><rect x={-176} y={-608} width={352} height={88} rx={6} fill={DO2} stroke={VANG} strokeWidth={8} /><text y={-549} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill="#FFE27A" textLength={312} lengthAdjust="spacingAndGlyphs">CÔ MƯỜI MỎ BA</text></g>}
      {!xay && !do_ && [-219, 219].map((a) => <g key={a} transform={`translate(${a} ${-372})`}><path d="M0 -10 V10" stroke={LINE} strokeWidth={4} /><ellipse cy={40} rx={30} ry={34} fill="#FF5A3A" stroke={LINE} strokeWidth={5} /><path d="M0 74 v26" stroke={VANG} strokeWidth={7} />{dem && <Quang x={0} y={40} r={130} />}</g>)}
      {!xay && !do_ && Array.from({ length: 21 }).map((_, i) => <circle key={i} cx={-330 + i * 33} cy={-388 + Math.sin(i * 0.9) * 9} r={7} fill={["#FFE04A", "#5AF07A", "#FF6AC8", "#5AC8FF"][(i + Math.floor(f / 9)) % 4]} stroke={LINE} strokeWidth={2} />)}
      {xay && <g stroke="#B8863E" strokeWidth={13} strokeLinecap="round">{[-350, -200, 200, 350].map((a) => <path key={a} d={`M${a} 0 V-720`} />)}{[-180, -400, -640].map((b) => <path key={b} d={`M-380 ${b} H380`} />)}<path d="M-350 -180 L-200 -400 M200 -180 L350 -400" /></g>}
    </g>
  );
};
/** hòm công đức to như cái tủ: chân giữa (0,0), rộng 300, cao 620 */
export const Hom: React.FC<{ x: number; y: number; s?: number; mo?: boolean; vang?: boolean }> = ({ x, y, s = 1, mo }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={4} rx={190} ry={22} fill="#000" opacity={0.25} />
    <path d="M-168 0 V-40 H168 V0Z" fill="#8A5A1E" stroke={LINE} strokeWidth={6} /><rect x={-150} y={-560} width={300} height={522} fill="#C8281E" stroke={LINE} strokeWidth={7} /><rect x={-128} y={-538} width={256} height={478} fill="none" stroke={VANG} strokeWidth={8} />
    <path d="M-176 -560 H176 L150 -612 H-150Z" fill={VANG} stroke={LINE} strokeWidth={6} /><path d="M-70 -612 Q0 -680 70 -612Z" fill={VANG} stroke={LINE} strokeWidth={6} />
    <rect x={-70} y={-592} width={140} height={13} rx={6} fill="#2A1410" /><g transform="rotate(-8 20 -600)"><rect x={2} y={-626} width={64} height={36} fill="#7AA8D8" stroke={LINE} strokeWidth={4} /></g>
    <rect x={-108} y={-516} width={216} height={122} rx={6} fill="#FFE9B0" stroke={LINE} strokeWidth={5} /><g fontFamily={FONT} fontWeight={800} textAnchor="middle" fill="#A3140F"><text y={-466} fontSize={42} textLength={120}>HÒM</text><text y={-416} fontSize={36} textLength={186} lengthAdjust="spacingAndGlyphs">CÔNG ĐỨC</text></g>
    {mo ? <g><rect x={-104} y={-366} width={208} height={290} fill="#2A1410" stroke={LINE} strokeWidth={6} />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-92 + r01(i) * 110} y={-180 + r01(i, 2) * 70} width={74} height={32} transform={`rotate(${r01(i, 3) * 40 - 20} ${-60 + i * 10} -150)`} fill={["#E08A9A", "#7AA8D8", "#8AC47A", "#E8C66A"][i % 4]} stroke={LINE} strokeWidth={3} />)}<path d="M104 -366 L196 -330 V-44 L104 -76Z" fill="#B0201A" stroke={LINE} strokeWidth={6} /></g>
      : <g><rect x={-104} y={-366} width={208} height={290} fill="#E8B22A" stroke={LINE} strokeWidth={5} /><rect x={-88} y={-350} width={176} height={258} fill="#C8E0E8" stroke={LINE} strokeWidth={4} />{Array.from({ length: 22 }).map((_, i) => <rect key={i} x={-82 + r01(i) * 108} y={-128 - (i / 22) * 190} width={62} height={28} transform={`rotate(${r01(i, 3) * 44 - 22} ${-50 + r01(i) * 108} ${-114 - (i / 22) * 190})`} fill={["#E08A9A", "#7AA8D8", "#8AC47A", "#E8C66A"][i % 4]} stroke={LINE} strokeWidth={2.5} />)}<path d="M-88 -350 L-20 -350 L-88 -240Z" fill="#FFF" opacity={0.35} />
        <g transform="translate(0 -78)"><path d="M-15 -6 V-24 Q0 -46 15 -24 V-6" stroke={LINE} strokeWidth={12} fill="none" /><rect x={-26} y={-8} width={52} height={42} rx={7} fill="#D8DDE2" stroke={LINE} strokeWidth={5} /><circle cy={12} r={6} fill={LINE} /></g></g>}
  </g>
);
export const Oi: React.FC<{ k?: number }> = ({ k = 0.5 }) => { const id = useUid(); return <g><defs><radialGradient id={id} cx="50%" cy="46%" r="72%"><stop offset="45%" stopColor="#0A0508" stopOpacity={0} /><stop offset="100%" stopColor="#0A0508" stopOpacity={k} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></g>; };
export const Nen: React.FC<{ x: number; y: number; i?: number; h?: number }> = ({ x, y, i = 0, h = 70 }) => { const f = useCurrentFrame() + i * 11; return <g transform={`translate(${x} ${y})`}><rect x={-10} y={-h} width={20} height={h} fill="#F2E8D0" stroke={LINE} strokeWidth={3} /><path d={`M0 ${-h - 42 + Math.sin(f / 4) * 3} Q15 ${-h - 14} 0 ${-h - 2} Q-15 ${-h - 14} 0 ${-h - 42}Z`} fill="#FFC04A" /><path d={`M0 ${-h - 24} Q6 ${-h - 10} 0 ${-h - 4} Q-6 ${-h - 10} 0 ${-h - 24}Z`} fill="#FFF3C0" /></g>; };
/** bàn tay: gốc = cổ tay, hướng lên. co: độ gập ngón */
export const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; da?: string; ao: string; co?: number; lat?: boolean; gia?: boolean }> = ({ x, y, r = 0, s = 1, da = "#E0B48A", ao, co = 0, lat, gia }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-46 30 L-60 -120 Q0 -160 64 -116 L46 30Z" fill={da} stroke={LINE} strokeWidth={7} /><path d="M52 -40 Q116 -84 118 -150" stroke={LINE} strokeWidth={54} fill="none" /><path d="M46 -34 Q114 -84 118 -150" stroke={da} strokeWidth={41} fill="none" />
    {[[-54, 150, -7], [-18, 176, -2], [18, 170, 3], [52, 140, 9]].map(([a, l, g], i) => { const k = l * (1 - co * 0.55); return <g key={i} transform={`translate(${a} -112) rotate(${g})`}><path d={`M0 0 V${-k}`} stroke={LINE} strokeWidth={46} /><path d={`M0 14 V${-k}`} stroke={da} strokeWidth={33} /><path d={`M-9 ${-k - 6} q9 -14 18 0 v14 h-18Z`} fill="#F4DCC4" stroke={LINE} strokeWidth={2.5} /><path d={`M-9 ${-k * 0.5} h18${gia ? ` M-9 ${-k * 0.58} h18 M-8 ${-k * 0.42} h16` : ""}`} stroke="#9A6A48" strokeWidth={3} /></g>; })}
    <path d="M-40 -96 Q0 -118 48 -96" stroke={da} strokeWidth={26} fill="none" />{gia && <path d="M-30 -10 Q-36 -50 -26 -84 M0 0 Q6 -50 -4 -92 M26 -8 Q34 -40 26 -80" stroke="#A8785A" strokeWidth={6} fill="none" />}
    <path d="M-66 -4 L-104 420 H104 L68 -4Z" fill={ao} stroke={LINE} strokeWidth={7} />
  </g>
);
