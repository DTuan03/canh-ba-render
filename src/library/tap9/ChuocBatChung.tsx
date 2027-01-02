import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Chu, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Muốn lấy lại bát hương, nộp năm mươi triệu" (22/12/2026): đồ dùng chung của các file ChuocBat*.tsx.
 * GIÁ GỖ năm tầng <Gia>: bốn tầng dưới 62 bát nhỏ, tầng trên cùng ĐÚNG MỘT bát to men xanh cũ quấn chỉ đen (bát của thầy Vượng) = 63.
 * BÁT HƯƠNG nhìn ngang <Bat>, bát to <BatTo>, ĐÁY BÁT có mảnh giấy tên <Day>. Mỗi bát thắt chỉ đỏ. */
export { Bui, Chu, clamp, FONT, Khoi, P, Quang, R, r01, useHas, useHien } from "./ToSoChung";
export { Tay } from "./DongXuChung";
export { DenLong, Nen } from "./CaChepChung";
export { H, LN, W };
export const useUid = () => `chuocBat-${uidGoc()}-`;
export const VANG = "#E8B84A", TIM = "#7B45A8", TIM2 = "#4A2470";
export const DA_THUAN = "#CB9168", AO_THUAN = "#3D6CB0", DA_VUONG = "#D9AE88", AO_VUONG = "#4A3E5C", DA_MEN = "#F0CDAE", AO_MEN = "#7A5234";
export const TEN_THUAN = "Hoàng Thị Thuận", TEN_VUONG = "Đỗ Văn Vượng";

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-chuoc-bat-huong.py) ---------- */
const D = "#1D1820";
export const THUAN: CharacterLook = { hair: "bun", hairColor: "#A39C9A", skin: DA_THUAN, shirt: AO_THUAN, pants: "#2F2A33", wrinkles: true, collar: "canh" };
const VUONG: CharacterLook = { hair: "short", hairColor: "#5E565C", skin: DA_VUONG, shirt: AO_VUONG, robe: AO_VUONG, pants: "#E9E4D8", headwear: "khanDong", wrinkles: true, tap: "chuocBatRau" };
export const VUONG_TIM: CharacterLook = { ...VUONG, shirt: TIM, robe: TIM, belt: TIM2, hatColor: "#5B2C86", headwear: "khanChau", hauDong: true };
export const VUONG_TRE: CharacterLook = { hair: "short", hairColor: D, skin: "#DDB28C", shirt: "#8FA58A", pants: "#4A463E", build: "thin", collar: "soMi" };
export const ME_VUONG: CharacterLook = { hair: "greyBun", hairColor: "#CFC9C2", skin: "#C48E66", shirt: "#8A6E5A", pants: "#2F2A33", wrinkles: true, build: "thin", hunch: true };
export const CC: Record<string, CharacterLook> = {
  thuan: THUAN, vuong: VUONG, vuongTim: VUONG_TIM, vuongTre: VUONG_TRE, meVuong: ME_VUONG,
  dongCu: { hair: "short", hairColor: "#3A3436", skin: "#E0B48E", shirt: "#8E2A2A", robe: "#8E2A2A", pants: "#E9E4D8", headwear: "khanDong", build: "stout" },
  k1: { hair: "bun", hairColor: D, shirt: "#C25A72", pants: "#2F2A33", skin: "#E8C09C" }, k2: { hair: "short", hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E8A62", pants: "#3B3540", wrinkles: true }, k3: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D8AC88", shirt: "#A87848", pants: "#2F2A33", wrinkles: true },
  k4: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#D8923E", pants: "#3B3540" }, k5: { hair: "long", hairColor: D, shirt: "#E2CE6A", pants: "#3B3540", skin: "#EFCBAC" }, k6: { hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#4E9AA0", pants: "#3B3540" }, k7: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#8A5A44", pants: "#3A3438" }, k8: { hair: "short", hairColor: "#BDB8B0", skin: "#C48E64", shirt: "#B4AEA0", pants: "#3A3438", wrinkles: true },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#B07AC8", robe: "#B07AC8", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#5B2C86" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#4A5E8E", robe: "#4A5E8E", pants: "#E8E4DA", headwear: "khanDong" },
  cv: { hair: "short", hairColor: "#D8D4CC", skin: "#D6A880", shirt: "#2E4A4A", robe: "#2E4A4A", pants: "#E9E4D8", headwear: "khanDong", prop: "dan", wrinkles: true }, cv2: { hair: "short", hairColor: D, skin: "#C8936A", shirt: "#3E3A4E", robe: "#3E3A4E", pants: "#E9E4D8", headwear: "khanDong", prop: "trong" },
  mua: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#F0EDE4", pants: "#3A4456", collar: "soMi", build: "stout" },
};
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; o?: Partial<CharacterLook>; talk?: boolean }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, o, talk }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...CC[who], ...o }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg>
);

/* ---------- Bát hương ---------- */
const MEN: [string, string, string][] = [["#F2F4F6", "#C6D2DC", "#3E6FB0"], ["#EFE6D2", "#CDBB98", "#8A5A2E"], ["#DDE9EA", "#A8C2C6", "#2E7A86"], ["#F4EEE6", "#D6C8BC", "#A83A34"]];
export const menCua = (i: number) => MEN[Math.floor(r01(i, 11) * 4)];
/** BÁT HƯƠNG nhỏ thắt chỉ đỏ. Gốc = giữa đáy, rộng ~150, cao ~100 (chân hương cao thêm ~60). khoi = có nén đang cháy */
export const Bat: React.FC<{ x: number; y: number; s?: number; i?: number; huong?: boolean; r?: number; chi?: boolean; net?: number }> = ({ x, y, s = 1, i = 0, huong = true, r = 0, chi = true, net = 7 }) => {
  const [a, b, c] = menCua(i);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {huong && [-26, -9, 8, 26].slice(0, 2 + (i % 3)).map((k) => <path key={k} d={`M${k * 0.7} -92 L${k * 1.15} ${-138 - r01(i, k + 40) * 22}`} stroke="#A8382E" strokeWidth={6} />)}
      <path d="M-66 -94 Q-86 -40 -40 -10 V0 H40 V-10 Q86 -40 66 -94Z" fill={a} stroke={LN} strokeWidth={net} /><path d="M-40 -12 Q-74 -36 -66 -78 Q-50 -30 -14 -12Z" fill={b} /><ellipse cy={-94} rx={67} ry={14} fill="#A89E94" stroke={LN} strokeWidth={net} />
      <path d="M-46 -34 q15 -16 30 0 t30 0 t30 0" stroke={c} strokeWidth={6} fill="none" />{chi && <g><path d="M-75 -64 Q0 -48 75 -64" stroke="#D8281E" strokeWidth={9} fill="none" /><path d="M6 -54 q-16 14 -12 30 M10 -54 q14 12 14 28" stroke="#D8281E" strokeWidth={6} fill="none" /></g>}
    </g>
  );
};
/** BÁT TO của thầy: men xanh cũ rạn, chỉ quấn mấy chục vòng đã đen. Gốc = giữa đáy, rộng ~520, cao ~400. dut 0–1 = chỉ bung ra; chi=false = không còn chỉ */
export const BatTo: React.FC<{ x: number; y: number; s?: number; dut?: number; chi?: boolean; net?: number }> = ({ x, y, s = 1, dut = 0, chi = true, net = 13 }) => {
  const id = useUid();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0%" stopColor="#2E5E62" /><stop offset="30%" stopColor="#86B4AE" /><stop offset="62%" stopColor="#5C908E" /><stop offset="100%" stopColor="#28494E" /></linearGradient></defs>
      <ellipse cy={4} rx={190} ry={22} fill="#000" opacity={0.3} />{[-120, -84, -50, -20, 14, 46, 80, 118].map((k, i) => <path key={k} d={`M${k * 0.8} -380 L${k * 1.05} ${-470 - r01(i, 3) * 70}`} stroke="#5E2A26" strokeWidth={13} />)}
      <path d="M-240 -380 Q-310 -170 -150 -44 V0 H150 V-44 Q310 -170 240 -380Z" fill={`url(#${id})`} stroke={LN} strokeWidth={net} /><path d="M-150 -44 Q0 -16 150 -44" stroke={LN} strokeWidth={net * 0.6} fill="none" /><ellipse cy={-380} rx={250} ry={50} fill="#4E7A7C" stroke={LN} strokeWidth={net} /><ellipse cy={-378} rx={214} ry={36} fill="#8A8078" stroke={LN} strokeWidth={net * 0.6} />
      <path d="M-190 -130 q40 -44 80 0 t80 0 t80 0 t80 0 M-150 -92 q38 -36 76 0 t76 0 t76 0" stroke="#1E4A66" strokeWidth={11} fill="none" /><path d="M-214 -320 l30 40 l-14 34 l36 30 M196 -330 l-22 44 l26 30 M120 -80 l-30 -28 l12 -26" stroke="#1E3438" strokeWidth={5} fill="none" opacity={0.7} />
      {chi && <g fill="none">{Array.from({ length: 11 }).map((_, i) => { const v = -306 + i * 13, w = 262 + Math.sin(i * 1.4) * 5, d = dut * (i % 2 ? 1 : -1) * (30 + i * 7); return <path key={i} d={`M${-w} ${v - 14 + d * 0.5} Q${d} ${v + 44 + Math.abs(d)} ${w} ${v - 14 - d * 0.4}`} stroke={i % 4 === 1 ? "#6E2420" : i % 3 ? "#2A1A1C" : "#3E2022"} strokeWidth={11} opacity={dut ? 1 - dut * 0.5 : 1} />; })}<path d={`M20 -214 q-40 60 -${20 + dut * 60} 130 M34 -214 q50 40 ${30 + dut * 90} 150`} stroke="#3A1C1E" strokeWidth={13} /></g>}
    </g>
  );
};
/** ĐÁY BÁT nhìn thẳng: vành men, vòng chân, mảnh giấy tên. Gốc = giữa, bán kính 300. giay: co (mặc định) · mat (chỉ còn vệt hồ) · doi (hai tên chồng). nhoe = chữ nhòe. to = bát to men xanh chỉ đen */
export const Day: React.FC<{ x: number; y: number; s?: number; r?: number; ten?: string; ten2?: string; giay?: "co" | "mat" | "doi"; nhoe?: number; i?: number; to?: boolean; dan?: number }> = ({ x, y, s = 1, r = 0, ten = "", ten2, giay = "co", nhoe = 0, i = 0, to, dan = 1 }) => {
  const id = useUid(), [a, b, c] = to ? ["#6E9E9A", "#3E6A6C", "#1E4A66"] : menCua(i);
  const Manh: React.FC<{ t: string; g: number; dx?: number; dy?: number; m: string }> = ({ t, g, dx = 0, dy = 0, m }) => <g transform={`translate(${dx} ${dy}) rotate(${g})`}><path d="M-152 -70 L148 -76 L156 66 L60 74 L-40 68 L-150 74Z" fill={m} stroke={LN} strokeWidth={7} strokeLinejoin="round" /><path d="M-134 -54 L132 -58 L138 50 L-134 56Z" fill="none" stroke="#C0321E" strokeWidth={4} opacity={0.7} /><g opacity={1 - nhoe * 0.55} style={nhoe ? { filter: `blur(${nhoe * 2.2}px)` } : undefined}><Chu x={0} y={16} s={t.length > 13 ? 36 : 41} b={800} c="#26366E" a="middle" n w={Math.min(250, t.length * 21)}>{t}</Chu></g>{nhoe > 0 && <g fill="#5A6A9E" opacity={0.3 * nhoe}><ellipse cx={-50} cy={16} rx={56} ry={26} /><ellipse cx={70} cy={-6} rx={38} ry={22} /></g>}</g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <defs><radialGradient id={id} cx="42%" cy="38%" r="70%"><stop offset="0%" stopColor={a} /><stop offset="62%" stopColor={a} /><stop offset="84%" stopColor={b} /><stop offset="100%" stopColor={to ? "#1E3E42" : "#7E8C98"} /></radialGradient></defs>
      <circle cx={14} cy={22} r={300} fill="#000" opacity={0.28} /><circle r={300} fill={`url(#${id})`} stroke={LN} strokeWidth={12} />{Array.from({ length: 16 }).map((_, k) => <path key={k} d="M-30 -262 q15 -20 30 0 t30 0" transform={`rotate(${k * 22.5})`} stroke={c} strokeWidth={8} fill="none" />)}
      <circle r={232} fill="none" stroke={to ? "#2A1A1C" : "#D8281E"} strokeWidth={to ? 26 : 11} />{to && <circle r={232} fill="none" stroke="#6E2420" strokeWidth={6} strokeDasharray="60 30" />}<circle cx={8} cy={12} r={212} fill="#000" opacity={0.28} /><circle r={208} fill="#C08A5C" stroke={LN} strokeWidth={9} /><circle r={196} fill="none" stroke="#E2B488" strokeWidth={8} strokeDasharray="90 40" /><circle r={176} fill="#CDB896" stroke={LN} strokeWidth={7} /><path d="M-168 -30 A171 171 0 0 1 60 -160" stroke="#000" strokeOpacity={0.22} strokeWidth={20} fill="none" /><path d="M-140 -90 Q-60 -150 40 -156" stroke="#F2E6CC" strokeWidth={12} fill="none" strokeLinecap="round" />
      {giay === "mat" ? <g><path d="M-140 -62 L142 -66 L146 58 L-138 64Z" fill="#C4AC86" stroke="#A48A62" strokeWidth={5} strokeDasharray="16 10" /><path d="M-140 -62 l60 -2 l-20 26 l-38 8Z" fill="#F2E2B8" stroke={LN} strokeWidth={5} /></g> : giay === "doi" ? <g><Manh t={ten2 ?? ""} g={7} dx={-4} dy={62} m="#DCC48C" /><Manh t={ten} g={-7} dx={6} dy={-48} m="#F6E8C0" /></g> : dan > 0 ? <g transform={`scale(${1 + (1 - dan) * 0.35})`} opacity={Math.min(1, dan * 3)}><Manh t={ten} g={-4} m={to ? "#D8BE86" : "#F6E8C0"} /></g> : null}
    </g>
  );
};

/* ---------- Giá gỗ ---------- */
/** sáu mươi hai bát ở bốn tầng dưới: [tầng 0 = dưới cùng, x, lùi sau?] */
const CHO: [number, number, boolean][] = [];
for (let t = 0; t < 4; t++) { const sau = t < 2 ? 8 : 7; for (let k = 0; k < sau; k++) CHO.push([t, (k - (sau - 1) / 2) * 76 + 6, true]); for (let k = 0; k < 8; k++) CHO.push([t, (k - 3.5) * 79, false]); }
/** hai mươi mốt bát vô danh còn lại sau đêm tháo chỉ */
export const CON21 = new Set([1, 4, 9, 10, 13, 15, 17, 20, 25, 27, 31, 33, 36, 40, 43, 46, 48, 52, 55, 58, 61]);
/** GIÁ GỖ năm tầng. Gốc = giữa chân, rộng 720, cao ~1060. con = bát nào còn; to = còn bát to; rem 0–1 = rèm đỏ kéo kín tới đâu (1 = kín); chi=false = đã tháo chỉ */
export const Gia: React.FC<{ x: number; y: number; s?: number; con?: Set<number>; trong?: boolean; to?: boolean; rem?: number; chi?: boolean; toi?: boolean }> = ({ x, y, s = 1, con, trong, to = true, rem = 0, chi = true, toi }) => {
  const f = useCurrentFrame(), Y = [-46, -244, -442, -640, -838], go = toi ? ["#6A4028", "#4E2C1C", "#2E1812"] : ["#A86E3E", "#7E4C2A", "#4A2A1A"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={6} rx={390} ry={26} fill="#000" opacity={0.3} />
      <R x={-350} y={-1050} w={700} h={1040} f={go[2]} k={8} />{[-230, -115, 0, 115, 230].map((k) => <path key={k} d={`M${k} -1046 V-14`} stroke={LN} strokeOpacity={0.35} strokeWidth={5} />)}
      {Y.map((v, t) => <g key={t}><rect x={-346} y={v - 150} width={692} height={40} fill="#000" opacity={0.18} />
        {t < 4 && !trong && [true, false].map((sau) => <g key={String(sau)}>{CHO.map(([a, b, c], i) => a === t && c === sau && (!con || con.has(i)) ? <Bat key={i} x={b} y={v - (sau ? 22 : 0)} s={sau ? 0.47 : 0.52} i={i} net={9} chi={chi} /> : null)}</g>)}
        {t === 4 && to && <BatTo x={0} y={v} s={0.34} net={18} />}
        <P d={`M-366 ${v} H366 V${v + 30} H-366Z`} f={go[0]} w={8} /><path d={`M-356 ${v + 9} H356`} stroke="#E0A868" strokeOpacity={toi ? 0.25 : 0.6} strokeWidth={6} /></g>)}
      {[-1, 1].map((k) => <R key={k} x={k * 356 - 24} y={-1064} w={48} h={1070} f={go[0]} k={8} />)}<P d="M-410 -1050 Q-220 -1096 0 -1130 Q220 -1096 410 -1050 V-1010 H-410Z" f={go[1]} w={9} /><path d="M-370 -1032 H370" stroke={VANG} strokeWidth={8} /><path d="M-60 -1074 q30 -30 60 0 q30 -30 60 0" stroke={VANG} strokeWidth={8} fill="none" />
      {rem > 0 && <g><path d="M-400 -1000 H400" stroke={LN} strokeWidth={22} strokeLinecap="round" /><path d="M-400 -1000 H400" stroke={VANG} strokeWidth={12} strokeLinecap="round" />{[-1, 1].map((k) => { const n = 7, w = (394 * (0.16 + 0.84 * rem)) / n, x0 = 394; return <g key={k}><path d={`M${k * x0} -996 H${k * (x0 - w * n)} Q${k * (x0 - w * n - 10) + Math.sin(f / 26) * 5} -500 ${k * (x0 - w * n)} 0 H${k * x0}Z`} fill="#B8241E" stroke={LN} strokeWidth={9} />{Array.from({ length: n - 1 }).map((_, i) => <path key={i} d={`M${k * (x0 - w * (i + 1))} -988 Q${k * (x0 - w * (i + 1)) + Math.sin(f / 26 + i) * 6} -480 ${k * (x0 - w * (i + 1))} -8`} stroke={i % 2 ? "#7E1412" : "#E04A3A"} strokeWidth={9} fill="none" />)}<path d={`M${k * x0} -34 H${k * (x0 - w * n)}`} stroke={VANG} strokeWidth={13} /></g>; })}</g>}
    </g>
  );
};

/* ---------- Đồ khác ---------- */
/** BÓ MỒI. Gốc = chỗ cầm; lửa hướng lên */
export const Moi: React.FC<{ x: number; y: number; s?: number; r?: number; tat?: boolean }> = ({ x, y, s = 1, r = 0, tat }) => { const f = useCurrentFrame(), a = Math.sin(f / 2.6) * 6; return (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">{!tat && <Quang x={0} y={-110} r={210} k={1} />}<path d="M-9 40 L-15 -66 H15 L9 40Z" fill="#C9A668" stroke={LN} strokeWidth={5} /><path d="M-4 36 L-7 -60 M4 36 L7 -60" stroke="#8A6A34" strokeWidth={3} /><path d="M-12 -8 H12 M-13 -40 H13" stroke={TIM} strokeWidth={9} />
    {tat ? <g><path d="M-16 -66 Q0 -84 16 -66 L12 -52 H-12Z" fill="#2A2226" stroke={LN} strokeWidth={4} />{[0, 1, 2].map((i) => <path key={i} d={`M${i * 8 - 8} -80 q${Math.sin(f / 14 + i) * 24} -40 0 -80 t0 -80`} stroke="#D8D0D8" strokeWidth={9 - i * 2} fill="none" opacity={0.55} />)}</g>
      : <g><path d={`M-24 -58 Q${-40 + a} -110 ${-8 + a} -170 Q${4 - a} -130 ${14 + a} -156 Q${42 - a} -104 24 -58Z`} fill="#F2682A" stroke={LN} strokeWidth={4} /><path d={`M-12 -60 Q${-18 + a} -92 ${a} -126 Q${20 - a} -90 12 -60Z`} fill="#FFE08A" /></g>}</g>
); };
/** cọc tiền cũ buộc lạt. Gốc = giữa đáy, rộng ~200 */
export const Tien: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; n?: number }> = ({ x, y, s = 1, r = 0, c = "#7FA888", n = 5 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{Array.from({ length: n }).map((_, i) => <path key={i} d={`M${-100 + r01(i, 5) * 12} ${-i * 12} l26 -34 h150 l${-22 + r01(i, 8) * 8} 34Z`} fill={i % 2 ? "#C8D2B4" : c} stroke={LN} strokeWidth={5} />)}<g transform={`translate(0 ${-(n - 1) * 12})`}><ellipse cx={2} cy={-17} rx={26} ry={9} fill="#DCE8D0" stroke="#4E7A5A" strokeWidth={4} /></g><path d={`M-34 4 L-10 ${-(n - 1) * 12 - 34} M38 4 L58 ${-(n - 1) * 12 - 34}`} stroke={LN} strokeWidth={15} /><path d={`M-34 4 L-10 ${-(n - 1) * 12 - 34} M38 4 L58 ${-(n - 1) * 12 - 34}`} stroke="#E2C878" strokeWidth={8} /></g>;
/** phong bì đỏ. Gốc = giữa */
export const PhongBi: React.FC<{ x: number; y: number; s?: number; r?: number; day?: number; t?: string }> = ({ x, y, s = 1, r = 0, day = 0, t }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d={`M-150 -90 H150 V${90 + day} H-150Z`} fill="#8E1E18" stroke={LN} strokeWidth={8} /><rect x={-150} y={-90} width={300} height={180} fill="#D8382C" stroke={LN} strokeWidth={8} /><path d="M-150 -90 L0 20 L150 -90" fill="#E8584A" stroke={LN} strokeWidth={7} />{t && <Chu x={0} y={68} s={t.length > 8 ? 36 : 44} b={900} c="#FFE9B0" a="middle">{t}</Chu>}</g>;
/** vòng tàn hương xám nhìn từ trên. Gốc = giữa; dep = độ dẹt */
export const VongTan: React.FC<{ x: number; y: number; r: number; dep?: number; n?: number; o?: number }> = ({ x, y, r, dep = 1, n = 120, o = 1 }) => <g transform={`translate(${x} ${y}) scale(1 ${dep})`} opacity={o}><circle r={r} fill="none" stroke="#8E8680" strokeWidth={r * 0.3} opacity={0.55} /><circle r={r} fill="none" stroke="#B8B0A8" strokeWidth={r * 0.17} opacity={0.8} />{Array.from({ length: n }).map((_, i) => { const a = (i / n) * 6.283 + r01(i, 2) * 0.1, k = r * (1 + (r01(i, 3) - 0.5) * 0.36); return <ellipse key={i} cx={Math.cos(a) * k} cy={Math.sin(a) * k} rx={r * (0.03 + r01(i, 4) * 0.05)} ry={r * 0.025} transform={`rotate(${r01(i, 5) * 180} ${Math.cos(a) * k} ${Math.sin(a) * k})`} fill={["#6E6660", "#D8D0C8", "#9A928C", "#EEE8E0"][i % 4]} />; })}</g>;

/* ---------- Đồi chè ---------- */
export type Che = "xanh" | "han" | "chieu" | "dem" | "som";
const CHE: Record<Che, { troi: [string, string, string]; nui: string; luong: [string, string]; bup: string; dat: string }> = {
  xanh: { troi: ["#6FB8DC", "#BFE2E4", "#F4F0D0"], nui: "#7FAE9E", luong: ["#3E8E46", "#2C6E38"], bup: "#A8DC5A", dat: "#B07A4A" },
  som: { troi: ["#7C8EC4", "#F4B8A0", "#FFE8B8"], nui: "#7E8CA0", luong: ["#3F9450", "#2C7040"], bup: "#C4E86A", dat: "#A87450" },
  han: { troi: ["#E0B870", "#F2D49A", "#F8E8C0"], nui: "#C0A078", luong: ["#A8803A", "#825A2A"], bup: "#D8A04A", dat: "#C88E54" },
  chieu: { troi: ["#5A4684", "#D8705E", "#F8C078"], nui: "#6E5478", luong: ["#5E6A3A", "#44502E"], bup: "#B09A48", dat: "#8A5A44" },
  dem: { troi: ["#0C1434", "#1E2E5A", "#44588A"], nui: "#1E2C50", luong: ["#22443E", "#18302E"], bup: "#4E7A6A", dat: "#2E2C40" },
};
/** ĐỒI CHÈ: trời, núi, các luống uốn theo sườn đồi từ y xuống y1 */
export const DoiChe: React.FC<{ g: Che; y?: number; y1?: number; n?: number; troi?: boolean }> = ({ g, y = 760, y1 = 1960, n = 9, troi = true }) => {
  const id = useUid(), f = useCurrentFrame(), c = CHE[g];
  return (
    <g strokeLinejoin="round">{troi && <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.troi.map((k, i) => <stop key={i} offset={`${i * 50}%`} stopColor={k} />)}</linearGradient></defs><rect x={-140} y={-140} width={W + 280} height={y + 260} fill={`url(#${id})`} />
      {(g === "som" || g === "chieu" || g === "han") && <g><Quang x={g === "som" ? 800 : 250} y={y - 250} r={460} k={1} c="#FFB868" /><circle cx={g === "som" ? 800 : 250} cy={y - (g === "han" ? 460 : 230)} r={g === "han" ? 96 : 78} fill={g === "han" ? "#FFF6D0" : "#FFE8B4"} /></g>}{g === "dem" && <g><circle cx={820} cy={260} r={62} fill="#FFF4D4" />{Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={r01(i, 1) * W} cy={r01(i, 2) * y * 0.7} r={2 + r01(i, 3) * 3} fill="#EAF2FF" opacity={0.6} />)}</g>}
      {g !== "han" && g !== "dem" && <g fill="#fff" opacity={0.75}>{[[180, 0.24, 1], [760, 0.38, 0.8]].map(([a, t, k], i) => <path key={i} transform={`translate(${((a + f * 0.4) % 1400) - 160} ${y * t}) scale(${k})`} d="M-120 30 Q-150 -20 -90 -26 Q-70 -80 0 -62 Q50 -96 90 -40 Q150 -40 130 20 Q120 36 90 34 H-90 Q-112 38 -120 30Z" />)}</g>}
      <path d={`M-140 ${y + 60} V${y - 110} Q60 ${y - 260} 260 ${y - 130} Q430 ${y - 300} 640 ${y - 150} Q840 ${y - 280} 1220 ${y - 90} V${y + 60}Z`} fill={c.nui} stroke={LN} strokeOpacity={0.4} strokeWidth={6} /></g>}
      <path d={`M-140 ${y1 + 60} V${y + 30} Q260 ${y - 110} 620 ${y - 10} Q900 ${y + 50} 1220 ${y - 60} V${y1 + 60}Z`} fill={c.dat} stroke={LN} strokeWidth={8} />
      {Array.from({ length: n }).map((_, j) => { const t = (j + 0.4) / n, v = y + 34 + Math.pow(t, 1.35) * (y1 - y), w = 34 + t * 86, h = 30 + t * 84, m = Math.ceil(1500 / (w * 2)), cong = (k: number) => Math.sin((k / 1080) * 3.1 + 0.4) * -(70 - t * 30) + 40; let d = `M-160 ${v + h * 0.9 + cong(-160)}`; const bup: [number, number][] = []; for (let i = 0; i < m; i++) { const x0 = -160 + i * w * 2, yy = v + cong(x0), y2 = v + cong(x0 + w * 2); d += ` L${x0} ${yy} Q${x0 + w * 0.4} ${yy - h} ${x0 + w} ${(yy + y2) / 2 - h * (0.86 + r01(i, j) * 0.2)} Q${x0 + w * 1.6} ${y2 - h} ${x0 + w * 2} ${y2}`; bup.push([x0 + w * 0.6, yy - h * 0.62], [x0 + w * 1.3, y2 - h * 0.66]); } d += ` L1400 ${v + h * 0.9 + cong(1400)}Z`; const q = 5 + t * 12; return <g key={j}><path d={d} fill={c.luong[j % 2]} stroke={LN} strokeWidth={4 + t * 4} />{bup.map(([a, b], i) => <path key={i} d={`M${a} ${b + q} l${-q} ${-q * 1.5} M${a} ${b + q} l${q * 0.9} ${-q * 1.7} M${a} ${b + q} v${-q * 2}`} stroke={g === "han" && i % 3 === 0 ? "#6E4422" : c.bup} strokeWidth={3 + t * 4} strokeLinecap="round" fill="none" />)}</g>; })}
    </g>
  );
};
/** GÙI chè đặt dưới đất. Gốc = giữa đáy */
export const Gui: React.FC<{ x: number; y: number; s?: number; day?: boolean }> = ({ x, y, s = 1, day = true }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{day && <g><path d="M-100 -200 Q-60 -270 0 -256 Q70 -276 100 -200Z" fill="#5EA83E" stroke={LN} strokeWidth={8} />{[-60, -20, 24, 60].map((k) => <path key={k} d={`M${k} -210 l-12 -30 M${k} -210 l14 -34`} stroke="#B8E06A" strokeWidth={7} />)}</g>}<path d="M-112 -200 H112 L74 0 H-74Z" fill="#C89A56" stroke={LN} strokeWidth={9} />{[-150, -100, -50].map((v) => <path key={v} d={`M${-104 + (v + 200) * -0.0} ${v} H104`} stroke="#8A6230" strokeWidth={6} clipPath="none" opacity={0.7} />)}<path d="M-60 -196 L-40 -4 M0 -196 V-4 M60 -196 L40 -4" stroke="#8A6230" strokeWidth={6} /><path d="M-118 -200 H118" stroke={LN} strokeWidth={22} strokeLinecap="round" /><path d="M-118 -200 H118" stroke="#E0B872" strokeWidth={11} strokeLinecap="round" /></g>;
/** đèn pin: chùm sáng rọi xuống. Gốc = đầu đèn */
export const ChumPin: React.FC<{ x: number; y: number; r?: number; d?: number }> = ({ x, y, r = 20, d = 260 }) => { const id = useUid(); return <g transform={`translate(${x} ${y}) rotate(${r})`} style={{ mixBlendMode: "screen" }}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF0B8" stopOpacity={0.8} /><stop offset="100%" stopColor="#FFF0B8" stopOpacity={0} /></linearGradient></defs><path d={`M-8 0 L${-d * 0.32} ${d} H${d * 0.32} L8 0Z`} fill={`url(#${id})`} /><circle r={16} fill="#FFFBE0" /></g>; };
/** dải tối sau chữ CANH BA */
export const DaiToi: React.FC = () => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E1638" stopOpacity="0" /><stop offset="0.3" stopColor="#1E1638" stopOpacity="0.8" /><stop offset="0.7" stopColor="#1E1638" stopOpacity="0.8" /><stop offset="1" stopColor="#1E1638" stopOpacity="0" /></linearGradient></defs><rect x={-120} y={420} width={W + 240} height={600} fill={`url(#${id})`} /></g>; };
