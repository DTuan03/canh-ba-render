import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Chu, clamp, MayTroi, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Lễ bao đỗ, trượt hoàn tiền" (22/12/2026): đồ dùng chung của các file BaoDo*.tsx.
 * SỔ CẦU ĐỖ bìa đỏ, trang kẻ cột: <SoMo>, <SoDong>. · BÙA giấy điều chữ kim: <Bua>. · PHONG BÌ HỌC TRÒ dán hồ cơm: <PhongBi nhau>.
 * CHỮ VIẾT BÚT LÔNG (nét chạy dần): <Net chu="NAM"|"ĐỖ">. · ÁN THƯ, BÀN GHI SỔ, BÀN HỌC là lớp "truoc" của nhân vật (BaoDoDo.tsx). */
export { Bui, Chu, clamp, FONT, Khoi, MayTroi, P, Quang, R, r01, useHas, useHien } from "./ToSoChung";
export { Nen as NenCay, Oi, Tay } from "./DenMoiChung";
export { Dep, Tuyp, Xe } from "./RuMuoiChung";
export { H, LN, W };
export const useUid = () => `baoDo-${uidGoc()}-`;
export const DIEU = "#D8301F", KIM = "#F6CF5A", MUC = "#1E3A9A", DA_NGHI = "#E6BE98", AO_NGHI = "#2F7F78", DA_TAO = "#B07A50", AO_TAO = "#6C8296", DA_NAM = "#E4B890", AO_NAM = "#A9C6DA";

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-le-bao-do.py) ---------- */
const D = "#1D1820";
const NGHI: CharacterLook = { hair: "short", hairColor: "#3E383C", skin: DA_NGHI, shirt: AO_NGHI, pants: "#2E2A34", tap: "baoDoRia" };
const TAO: CharacterLook = { hair: "messy", hairColor: "#2A2428", skin: DA_TAO, shirt: AO_TAO, pants: "#3E3A3A", stubble: "#4A3A34", wrinkles: true, tap: "baoDoVua" };
const NAM: CharacterLook = { hair: "short", hairColor: D, skin: DA_NAM, shirt: AO_NAM, pants: "#34405A", build: "thin", tap: "baoDoKinh" };
const TRE = (hair: CharacterLook["hair"], skin: string, shirt: string, them: Partial<CharacterLook> = {}): CharacterLook => ({ hair, hairColor: D, skin, shirt, pants: "#2E3448", ...them });
export const BD: Record<string, CharacterLook> = {
  nghi: NGHI, nghiDo: { ...NGHI, shirt: DIEU, robe: DIEU, pants: DIEU, belt: "#A81E14", hauDong: true, headwear: "khanDong", tap: "baoDoRia baoDoRong baoDoThat" }, tao: TAO, nam: NAM,
  me: { hair: "bun", hairColor: "#2A2226", skin: "#CFA078", shirt: "#C8707A", pants: "#3A3440" },
  be: { hair: "braid", hairColor: "#241A1E", skin: "#F4D2B4", shirt: "#FBFBF6", pants: "#2E3A5A", tie: "#F0B23A" }, meBe: { hair: "bun", hairColor: "#3A2C28", skin: "#E2B48C", shirt: "#7C5AA8", pants: "#2F2A33" },
  xe: { hair: "short", hairColor: D, skin: "#E8BE96", shirt: "#2C4A86", pants: "#2A2A34", build: "stout", tap: "baoDoPolo" }, mang: { hair: "short", hairColor: D, skin: "#D69E76", shirt: "#E08A2E", pants: "#33303E", build: "stout", tap: "baoDoPolo" },
  t1: TRE("short", "#E8C09C", "#4E9AD0"), t2: TRE("long", "#F2CFB2", "#F2A0B4"), t3: TRE("messy", "#D8A67E", "#7CC07A"), t4: TRE("haiBim", "#EFC8A6", "#F6D24A", { tie: "#D8403A" }), t5: TRE("short", "#DDB088", "#F4F4EE", { glasses: true }), t6: TRE("bun", "#F0CDAE", "#9A7AD0"),
  p1: { hair: "bun", hairColor: "#3A3034", skin: "#DDB088", shirt: "#B0486E", pants: "#2F2A33" }, p2: { hair: "short", hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", pants: "#3B3540", wrinkles: true }, p3: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D8AC88", shirt: "#7A5A48", pants: "#2F2A33", wrinkles: true }, p4: { hair: "short", hairColor: D, skin: "#C88E66", shirt: "#8A94A8", pants: "#3B3540" },
  p5: { hair: "bun", hairColor: D, skin: "#EBC4A0", shirt: "#3F9C94", pants: "#3B3540" }, p6: { hair: "messy", hairColor: "#3A3034", skin: "#B98058", shirt: "#A8583A", pants: "#3A3438" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#C86A2E", robe: "#C86A2E", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#7A3A1A" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#2A5A6A", robe: "#2A5A6A", pants: "#E8E4DA", headwear: "khanDong" },
  cv: { hair: "short", hairColor: "#8A868A", skin: "#D6A880", shirt: "#3A3048", robe: "#3A3048", pants: "#E9E4D8", headwear: "khanDong", prop: "dan" }, cv2: { hair: "short", hairColor: D, skin: "#C8936A", shirt: "#2E4038", robe: "#2E4038", pants: "#E9E4D8", headwear: "khanDong", prop: "trong" },
};
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; talk?: boolean; them?: Partial<CharacterLook> }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, talk, them }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...BD[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg>
);

/* ---------- Chữ viết bút lông ---------- */
/** nét chữ trong ô cao 200; mỗi nét một path, viết lần lượt theo u (0 → số nét) */
const NET: Record<string, { w: number; n: string[] }> = {
  N: { w: 150, n: ["M14 200 Q8 100 16 4", "M16 4 Q60 100 122 196", "M124 198 Q118 90 126 2"] },
  A: { w: 160, n: ["M70 2 Q46 100 6 200", "M72 4 Q96 100 142 198", "M36 132 Q76 122 112 130"] },
  M: { w: 190, n: ["M10 200 Q14 90 24 6", "M24 8 Q54 80 86 142", "M86 142 Q120 70 150 6", "M152 6 Q162 100 170 198"] },
  Đ: { w: 160, n: ["M24 4 Q20 100 24 196", "M22 6 Q136 2 132 100 Q130 200 24 194", "M-6 100 H66"] },
  Ỗ: { w: 170, n: ["M80 10 Q8 20 10 104 Q14 200 84 198 Q152 192 148 100 Q142 14 80 10", "M40 -18 Q80 -62 84 -58 Q90 -54 126 -18", "M34 -86 Q56 -120 82 -96 Q106 -76 132 -106"] },
};
export const DAI = (chu: string) => [...chu].reduce((a, c) => a + NET[c].n.length, 0);
/** CHỮ viết bằng bút lông. Gốc = góc trên trái ô chữ (cao 200 × s). u = số nét đã viết (có phần lẻ). but = vẽ cây bút ở đầu nét đang viết */
export const Net: React.FC<{ chu: string; x: number; y: number; s?: number; u?: number; c?: string; b?: number }> = ({ chu, x, y, s = 1, u = 99, c = "#17131A", b = 25 }) => {
  let ox = 0, k = 0;
  return <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round">{[...chu].map((ch, i) => { const g = NET[ch], a = ox; ox += g.w + 22; return <g key={i} transform={`translate(${a} 0)`}>{g.n.map((d, j) => { const v = Math.max(0, Math.min(1, u - k++)); return v > 0 ? <path key={j} d={d} strokeWidth={b} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - v} /> : null; })}</g>; })}</g>;
};
export const RONG = (chu: string) => [...chu].reduce((a, c) => a + NET[c].w + 22, -22);

/* ---------- Sổ cầu đỗ ---------- */
export type Dong = [string, ("do" | "gach" | "nhan" | "han" | "tuDo" | "")?];
export const TEN: Dong[] = [["Lê Thị Ngân"], ["Phạm Quốc Bảo"], ["Đỗ Minh Khôi"], ["Vũ Thu Hà"], ["Trần Hoài Nam"], ["Bùi Đức Long"], ["Mai Phương Linh"], ["Tạ Văn Hậu"]];
/** dấu tích xanh viết tay */
export const Tich: React.FC<{ x: number; y: number; s?: number; u?: number; c?: string }> = ({ x, y, s = 1, u = 1, c = MUC }) => <path d={`M${x - 26 * s} ${y - 4 * s} q${12 * s} ${10 * s} ${18 * s} ${26 * s} q${14 * s} ${-44 * s} ${48 * s} ${-62 * s}`} stroke={c} strokeWidth={11 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} />;
/** MỘT TRANG SỔ nhìn từ trên. Gốc = giữa đỉnh trang, rộng 900; dòng i ở y = 250 + i*120. u(i) = tiến độ dấu dòng i */
export const SoMo: React.FC<{ x: number; y: number; s?: number; r?: number; ds?: Dong[]; u?: (i: number) => number; sang?: number; cu?: boolean; tieuDe?: string }> = ({ x, y, s = 1, r = 0, ds = TEN, u = () => 1, sang, cu, tieuDe = "SỔ CẦU ĐỖ" }) => {
  const f = useCurrentFrame(), giay = cu ? "#EAD9B0" : "#FBF5E2", dong = (i: number) => 250 + i * 120;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-470 24 H476 V1300 H-470Z" fill="#000" opacity={0.26} transform="translate(14 18)" /><path d="M-1300 -22 H478 V1290 H-1300Z" fill="#B3261C" stroke={LN} strokeWidth={10} strokeLinejoin="round" /><path d="M-1290 0 H-440 V1266 H-1290Z" fill={cu ? "#DECB9C" : "#F2EAD0"} stroke={LN} strokeWidth={7} />
      <rect x={-440} y={0} width={890} height={1266} fill={giay} stroke={LN} strokeWidth={8} /><path d="M-440 0 h60 V1266 h-60Z" fill="#000" opacity={0.08} />{cu && [[300, 200, 90], [-200, 1040, 120], [360, 900, 70]].map(([a, b, k], i) => <circle key={i} cx={a} cy={b} r={k} fill="#C8A868" opacity={0.25} />)}
      <Chu x={10} y={104} s={60} b={900} a="middle" c="#B0281E" w={420}>{tieuDe}</Chu><path d="M-410 150 H430 M-310 150 V1240 M196 150 V1240" stroke="#D88A78" strokeWidth={5} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-410 ${dong(i) + 24} H430`} stroke="#C8B48A" strokeWidth={4} />)}
      {sang != null && <rect x={-404} y={dong(sang) - 88} width={828} height={106} fill="#FFE27A" opacity={0.45 + 0.2 * Math.sin(f / 7)} />}
      {ds.map(([t, k], i) => { const v = k ? u(i) : 0; return <g key={i}><Chu x={-362} y={dong(i)} s={48} b={800} a="middle" c="#8A7A60">{i + 1}</Chu><Chu x={-288} y={dong(i)} s={56} b={700} c="#2B2A3A" n>{t}</Chu>
        {k === "do" && v > 0 && <Tich x={306} y={dong(i) - 18} u={v} s={1.15} />}{k === "gach" && v > 0 && <path d={`M-300 ${dong(i) - 14} q220 ${-14} ${470 * v} ${-6}`} stroke={MUC} strokeWidth={11} fill="none" strokeLinecap="round" />}
        {k === "nhan" && <g opacity={v > 0 ? 1 : 0} transform={`translate(312 ${dong(i) - 22}) rotate(-9) scale(${1.5 - 0.5 * v})`}><rect x={-108} y={-40} width={216} height={76} rx={10} fill="none" stroke={DIEU} strokeWidth={9} /><Chu x={0} y={16} s={42} b={900} a="middle" c={DIEU} w={180}>ĐÃ NHẬN</Chu></g>}
        {k === "han" && <g fill="none" strokeLinecap="round"><path d={`M-300 ${dong(i) - 18} q220 -14 ${470 * v} -4`} stroke="#A8986E" strokeWidth={9} opacity={0.75} /><path d={`M-300 ${dong(i) - 12} q220 -14 ${470 * v} -4`} stroke="#FFFFFF" strokeWidth={5} /></g>}
        {k === "tuDo" && <Chu x={318} y={dong(i) - 2} s={62} b={800} a="middle" c="#141C4A" n o={v}>Tự đỗ</Chu>}</g>; })}
    </g>
  );
};
/** SỔ đóng, bìa đỏ, nhìn từ trên. Gốc = giữa, rộng 300 cao 400 */
export const SoDong: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-136} y={-184} width={300} height={400} fill="#000" opacity={0.26} /><R x={-144} y={-194} w={300} h={400} f="#F2EAD0" k={6} /><R x={-150} y={-200} w={300} h={400} f="#B3261C" k={8} r={4} /><rect x={-150} y={-200} width={38} height={400} fill="#7E1610" stroke={LN} strokeWidth={6} /><rect x={-84} y={-150} width={206} height={150} fill="#FBF0CE" stroke={LN} strokeWidth={6} /><Chu x={19} y={-88} s={42} b={900} a="middle" c="#8E1A12">SỔ CẦU</Chu><Chu x={19} y={-34} s={50} b={900} a="middle" c="#8E1A12">ĐỖ</Chu></g>;

/* ---------- Bùa, giấy điều, phong bì, tiền ---------- */
/** LÁ BÙA giấy điều in chữ kim. Gốc = giữa, rộng 150 cao 330 */
export const Bua: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-68} y={-156} width={150} height={330} fill="#000" opacity={0.22} /><R x={-75} y={-165} w={150} h={330} f={DIEU} k={6} /><rect x={-62} y={-152} width={124} height={304} fill="none" stroke={KIM} strokeWidth={5} /><g stroke={KIM} strokeWidth={7} fill="none" strokeLinecap="round"><path d="M-34 -122 q34 -26 68 0 q-34 26 -68 0 M0 -108 V-76 M-30 -80 q30 22 60 0 M-26 112 q26 -34 52 0 t-52 26" /></g><Chu x={0} y={-16} s={38} b={900} c={KIM} a="middle">ÔNG</Chu><Chu x={0} y={34} s={38} b={900} c={KIM} a="middle">NHẬN</Chu><path d="M-40 60 H40" stroke={KIM} strokeWidth={6} /></g>;
/** tờ GIẤY ĐIỀU vuông chấm kim nhũ. Gốc = giữa, cạnh 2a */
export const GiayDieu: React.FC<{ x: number; y: number; a?: number; h?: number; r?: number; s?: number; children?: React.ReactNode }> = ({ x, y, a = 300, h = a, r = 0, s = 1, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-a + 12} y={-h + 16} width={2 * a} height={2 * h} fill="#000" opacity={0.25} /><R x={-a} y={-h} w={2 * a} h={2 * h} f={DIEU} k={8} />{Array.from({ length: 46 }).map((_, i) => <circle key={i} cx={(r01(i, 1) - 0.5) * 1.9 * a} cy={(r01(i, 2) - 0.5) * 1.9 * h} r={3 + r01(i, 3) * 5} fill={KIM} opacity={0.65} />)}<rect x={-a + 20} y={-h + 20} width={2 * a - 40} height={2 * h - 40} fill="none" stroke={KIM} strokeWidth={6} />{children}</g>;
/** PHONG BÌ. Gốc = giữa, rộng 340 cao 210. nhau = phong bì học trò gấp bằng giấy vở, nhàu, dán hồ cơm; bung = mép đã bung */
export const PhongBi: React.FC<{ x: number; y: number; s?: number; r?: number; nhau?: boolean; bung?: boolean; c?: string; chu?: string; chu2?: string }> = ({ x, y, s = 1, r = 0, nhau, bung, c = "#F6E6BE", chu, chu2 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-160} y={-94} width={340} height={210} fill="#000" opacity={0.22} />
    {nhau ? <g><path d="M-172 -100 L-60 -106 L40 -100 L170 -106 L172 0 L166 104 L20 108 L-168 102 L-174 10Z" fill="#F4F1E4" stroke={LN} strokeWidth={7} />{[-66, -30, 6, 42, 78].map((k) => <path key={k} d={`M-166 ${k} H166`} stroke="#A8C4DE" strokeWidth={4} />)}<path d="M-120 -100 L-60 -20 L-90 100 M60 -100 L90 10 L40 104 M-60 -20 L90 10" stroke="#B8B09A" strokeWidth={5} fill="none" />
      {bung ? <path d="M-172 -100 L-120 -190 L30 -214 L150 -184 L170 -106 Q0 -60 -172 -100Z" fill="#E6E0CC" stroke={LN} strokeWidth={7} /> : <g><path d="M-172 -100 L0 6 L170 -106" stroke={LN} strokeWidth={6} fill="none" />{[[-20, -8], [10, 2], [26, -16], [-4, 14]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={9} ry={5} fill="#fff" stroke="#A8A088" strokeWidth={2.5} transform={`rotate(${i * 40} ${a} ${b})`} />)}</g>}</g>
      : <g><R x={-170} y={-105} w={340} h={210} f={c} k={7} r={4} /><path d="M-168 -102 L0 14 L168 -102" stroke={LN} strokeWidth={6} fill="none" /></g>}
    {chu && <Chu x={0} y={nhau ? 62 : 58} s={42} b={800} a="middle" c={nhau ? MUC : LN} n={nhau}>{chu}</Chu>}{chu2 && <Chu x={0} y={96} s={30} b={700} a="middle">{chu2}</Chu>}</g>
);
const TIEN: Record<string, [string, string]> = { "2.000": ["#B8A894", "#6A5644"], "5.000": ["#7FB0DC", "#24507E"], "10.000": ["#D8C06A", "#7A5A1E"], "20.000": ["#6EA8C8", "#1E4E6E"], "500.000": ["#74BEC8", "#1E5A6A"], "1.000": ["#C8B878", "#6A5A2A"] };
/** TỜ TIỀN. Gốc = giữa, rộng 300 cao 132 */
export const Tien: React.FC<{ x: number; y: number; r?: number; s?: number; so?: string }> = ({ x, y, r = 0, s = 1, so = "500.000" }) => { const [a, b] = TIEN[so]; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-142} y={-58} width={300} height={132} fill="#000" opacity={0.18} /><R x={-150} y={-66} w={300} h={132} f={a} k={6} r={3} /><rect x={-134} y={-50} width={268} height={100} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={5} /><circle cx={78} r={36} fill="#fff" opacity={0.42} /><path d="M56 12 q22 -40 44 0" stroke={b} strokeWidth={6} fill="none" /><Chu x={-118} y={18} s={44} b={900} c={b}>{so}</Chu></g>; };

/* ---------- Bút ---------- */
/** BÚT BI: gốc = ngòi, thân hướng lên phải */
export const ButBi: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 34, c = "#2F6FD0" }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 L-13 -40 H13Z" fill="#C8D0D8" stroke={LN} strokeWidth={6} /><path d="M-15 -40 H15 L19 -320 H-19Z" fill={c} stroke={LN} strokeWidth={7} /><path d="M-15 -80 H15" stroke="#fff" strokeOpacity={0.6} strokeWidth={9} /><rect x={-19} y={-356} width={38} height={40} rx={8} fill={LN} /><path d="M20 -330 V-230" stroke={LN} strokeWidth={9} /></g>;
/** BÚT LÔNG: gốc = đầu ngọn, thân hướng lên */
export const ButLong: React.FC<{ x: number; y: number; s?: number; r?: number; muc?: boolean }> = ({ x, y, s = 1, r = 24, muc = true }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 Q-34 -56 -17 -112 H17 Q34 -56 0 0Z" fill="#E8DCC4" stroke={LN} strokeWidth={6} />{muc && <path d="M0 0 Q-30 -44 -22 -76 Q0 -62 22 -76 Q30 -44 0 0Z" fill="#17131A" />}<path d="M-18 -112 H18 V-142 H-18Z" fill={KIM} stroke={LN} strokeWidth={6} /><path d="M-13 -142 H13 L10 -430 H-10Z" fill="#8E3A1E" stroke={LN} strokeWidth={6} /><path d="M-4 -160 L-3 -410" stroke="#D88A5A" strokeWidth={5} /><path d="M0 -430 q-20 -26 0 -42 q20 16 0 42" fill="none" stroke="#D8301F" strokeWidth={6} /></g>;

/** KHĂN XẾP đen thắt lét đỏ, nhìn chếch. Gốc = giữa đáy, rộng ~440 */
export const KhanXep: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><ellipse cy={10} rx={240} ry={44} fill="#000" opacity={0.28} /><path d="M-220 -40 Q-230 -190 -120 -250 Q0 -300 120 -250 Q230 -190 220 -40 Q120 40 0 40 Q-120 40 -220 -40Z" fill="#2A2530" stroke={LN} strokeWidth={10} /><ellipse cy={-190} rx={140} ry={52} fill="#120E16" stroke={LN} strokeWidth={8} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-214 + i * 12} ${-66 - i * 36} Q0 ${30 - i * 44} ${214 - i * 12} ${-66 - i * 36}`} stroke="#5A5264" strokeWidth={7} fill="none" />)}<path d="M-222 -56 Q0 60 222 -56 L218 -26 Q0 92 -218 -26Z" fill={DIEU} stroke={LN} strokeWidth={8} /><path d="M-206 -34 Q0 72 206 -34" stroke={KIM} strokeWidth={6} fill="none" strokeDasharray="20 12" /><circle cy={28} r={25} fill={KIM} stroke={LN} strokeWidth={7} /><circle cy={28} r={11} fill="#3AA88A" /></g>;

/** Ô TÔ con nhìn ngang, đầu quay trái. Gốc = giữa đáy, dài ~760 */
export const Oto: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#E8ECF0" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={400} ry={24} fill="#000" opacity={0.28} /><path d="M-384 -60 Q-392 -150 -300 -166 L-220 -182 Q-140 -290 -20 -296 H120 Q220 -290 280 -188 L350 -170 Q392 -150 384 -60Z" fill={c} stroke={LN} strokeWidth={10} /><path d="M-186 -184 Q-120 -262 -30 -266 V-184Z M0 -266 H112 Q188 -262 234 -184 H0Z" fill="#8AB8CE" stroke={LN} strokeWidth={8} /><path d="M-160 -196 L-90 -252 M40 -196 L90 -254" stroke="#fff" strokeOpacity={0.7} strokeWidth={9} /><path d="M-14 -180 V-70 M-384 -110 H-330 M330 -120 H384 M-60 -140 h30 M60 -140 h30" stroke={LN} strokeWidth={7} /><path d="M-376 -140 q30 -14 44 14 l-46 8Z" fill="#FFF0B0" stroke={LN} strokeWidth={6} />{[-230, 230].map((a) => <g key={a}><circle cx={a} cy={-58} r={66} fill="#26222C" stroke={LN} strokeWidth={8} /><circle cx={a} cy={-58} r={34} fill="#C0C8D0" stroke={LN} strokeWidth={6} /><path d={`M${a} -90 V-26 M${a - 32} -58 H${a + 32}`} stroke="#6A7480" strokeWidth={7} /></g>)}</g>;

/* ---------- Trời ---------- */
export type Gio = "ngay" | "dem" | "chieu";
const TROI: Record<Gio, string[]> = { ngay: ["#58B4E0", "#B8E4EE", "#FBF2CE"], dem: ["#0A1230", "#1C2A56", "#46446E"], chieu: ["#5A5C9A", "#EE8E6A", "#FCD48A"] };
export const Troi: React.FC<{ g: Gio; y: number }> = ({ g, y }) => { const id = useUid(), f = useCurrentFrame(), c = TROI[g]; return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={`${i * 50}%`} stopColor={k} />)}</linearGradient></defs><rect x={-140} y={-140} width={W + 280} height={y + 180} fill={`url(#${id})`} />{g === "dem" ? <g>{Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={r01(i, 1) * W} cy={r01(i, 2) * y * 0.8} r={2 + r01(i, 3) * 3} fill="#E4ECFF" opacity={0.35 + 0.35 * Math.sin(f / 14 + i)} />)}</g> : <MayTroi y={210} c={g === "chieu" ? "#FFD8B0" : "#fff"} o={0.8} />}</g>; };
/** hàng cau, chuối sau tường */
export const Cay: React.FC<{ y: number; dem?: boolean }> = ({ y, dem }) => { const f = useCurrentFrame(), a = dem ? "#182C3C" : "#4E9A4A", b = dem ? "#122230" : "#3A7E3E"; return <g>{[[-20, 1], [170, 0.8], [900, 0.9], [1080, 1.1]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 40 Q14 -160 4 -360" stroke={LN} strokeWidth={26} fill="none" /><path d="M0 40 Q14 -160 4 -360" stroke={dem ? "#2A3040" : "#A88A5E"} strokeWidth={15} fill="none" />{[-150, -105, -60, -15, 30, 75, 120, 165].map((g, k) => <path key={g} d="M0 0 Q70 -50 170 6 Q80 -12 0 14Z" transform={`translate(4 -360) rotate(${g + Math.sin(f / 26 + k + i) * 3})`} fill={k % 2 ? a : b} stroke={LN} strokeWidth={5} />)}</g>)}</g>; };
export const l_ = (f: number, a: number, b: number, x0: number, x1: number) => interpolate(f, [a, b], [x0, x1], clamp);
