import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Khoi, MayTroi, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Đất Thánh chọn" (22/12/2026): đồ dùng chung của các file DatThanh*.tsx.
 * GẬY TRE của ông nội (gốc tre làm đầu gậy, quấn vải đỏ nâu, mũi bịt sắt): MỌI CẢNH dùng <Gay>. · BÁT HƯƠNG sành da lươn, khắc sóng, sứt một miếng bên phải miệng: <Bat>.
 * TIỂU sành đỏ chỉ thấy NẮP, không vẽ bên trong: <Nap>. · CÂY MÍT, GỐC MÍT, DÉP. Vùng Kim Bảng: núi đá vôi xa, lũy tre, đất vàng. */
export { Bui, Chu, clamp, FONT, Khoi, Lua, MayTroi, P, Quang, R, r01, useHas, useHien } from "./ToSoChung";
export { H, LN, W };
export const useUid = () => `datThanh-${uidGoc()}-`;
export const DA = "#C98F64", AO = "#8A6A48", VANG = "#E2A92A";

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-dat-thanh-chon.py) ---------- */
const D = "#1D1820";
const TOAN: CharacterLook = { hair: "short", hairColor: "#3A3234", skin: DA, shirt: AO, pants: "#4A4238", collar: "canh", trim: undefined };
const TOANV: CharacterLook = { ...TOAN, shirt: VANG, robe: VANG, pants: VANG, belt: "#A8481E", hauDong: true, thread: "#FFF0B0", headwear: "khanDong", hatColor: "#F2B430" };
const ME: CharacterLook = { hair: "greyBun", hairColor: "#D8D4CE", skin: "#D8A67E", shirt: "#6E5A7E", pants: "#2F2A33", wrinkles: true, build: "thin" };
const HUNG: CharacterLook = { hair: "short", hairColor: "#17131A", skin: "#EFC7A2", shirt: "#C8452E", pants: "#2A3048", build: "stout", tap: "datThanhPhong" };
export const DT: Record<string, CharacterLook> = {
  toan: TOAN, toanV: TOANV, me: ME, hung: HUNG, hungMay: { ...HUNG, prop: "phone" },
  cu: { hair: "bald", hairColor: "#000", skin: "#B98058", shirt: "#E4DCC8", pants: "#4A4448", beard: "#ECEAE6", wrinkles: true, build: "thin" },
  tam: { hair: "short", hairColor: D, skin: "#D29A70", shirt: "#3E78B0", pants: "#2E3A5A", build: "thin", tap: "datThanhThoMay" }, voTam: { hair: "long", hairColor: D, skin: "#EBC09A", shirt: "#F0A0A8", pants: "#3B3540" },
  vo: { hair: "bun", hairColor: "#3A2420", skin: "#F0CDAE", shirt: "#D86A8A", pants: "#2F2A33" }, con: { hair: "haiBim", hairColor: D, skin: "#EFC6A0", shirt: "#7CC4D8", pants: "#3A3A4A", child: true },
  k1: { hair: "bun", hairColor: D, shirt: "#A8506A", pants: "#2F2A33", skin: "#E8C09C" }, k2: { hair: "short", hairColor: "#5A545A", skin: "#C8936A", shirt: "#4E7A68", pants: "#3B3540", collar: "soMi" }, k3: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D8AC88", shirt: "#6A5478", pants: "#2F2A33", wrinkles: true },
  k4: { hair: "short", hairColor: D, skin: "#E2B48C", shirt: "#F0EEE4", pants: "#34343E", collar: "soMi", glasses: true }, k5: { hair: "long", hairColor: D, shirt: "#4A90B8", pants: "#3B3540", skin: "#EFCBAC" }, k6: { hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#D8783A", pants: "#3B3540" },
  k7: { hair: "messy", hairColor: D, skin: "#B98058", shirt: "#6A7484", pants: "#3A3438" }, k8: { hair: "short", hairColor: "#BDB8B0", skin: "#C48E64", shirt: "#8A5A4A", pants: "#3A3438", wrinkles: true }, k9: { hair: "short", hairColor: D, skin: "#DDA880", shirt: "#7A4E9A", pants: "#2E3040", build: "stout" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#8E4A2A", robe: "#8E4A2A", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#5A2A18" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#3A5A6A", robe: "#3A5A6A", pants: "#E8E4DA", headwear: "khanDong", hatColor: "#24404E" },
  cv: { hair: "short", hairColor: "#D8D4CC", skin: "#D6A880", shirt: "#2A2A34", robe: "#2A2A34", pants: "#E9E4D8", headwear: "khanDong", prop: "dan", wrinkles: true }, cv2: { hair: "short", hairColor: D, skin: "#C8936A", shirt: "#34404A", robe: "#34404A", pants: "#E9E4D8", headwear: "khanDong", prop: "trong" },
  tho1: { hair: "short", hairColor: D, skin: "#A8704A", shirt: "#D8B04A", pants: "#4A5260", headwear: "muBaoHo", prop: "tap:datThanhXeng" }, tho2: { hair: "messy", hairColor: D, skin: "#B07850", shirt: "#6A8A5A", pants: "#3A3A40", headwear: "nonLa", prop: "tap:datThanhXeng" },
  tp1: { hair: "bun", hairColor: "#5A5054", skin: "#E8C4A0", shirt: "#22202C", robe: "#22202C", pants: "#22202C", collar: "soMi" }, tp2: { hair: "short", hairColor: "#8A868A", skin: "#D8A880", shirt: "#22202C", robe: "#22202C", pants: "#22202C", glasses: true }, tp3: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#22202C", robe: "#22202C", pants: "#22202C" },
  ca: { hair: "short", hairColor: D, skin: "#DBAE86", shirt: "#6E8A4E", pants: "#5A7440", collar: "quanPhuc" }, ca2: { hair: "bun", hairColor: D, skin: "#EBC09A", shirt: "#6E8A4E", pants: "#5A7440", collar: "quanPhuc" },
};
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; chan?: boolean; prop?: CharacterLook["prop"]; talk?: boolean }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, chan, prop, talk }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...DT[who], ...(chan ? { feet: "bare" as const } : {}), ...(prop ? { prop } : {}) }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg>
);
/** hàng người xem: [ai, x, y, cao, mặt, dáng, lật] */
export type Dong = [string, number, number, number, Expression?, Pose?, boolean?, boolean?];
export const Dam: React.FC<{ ds: Dong[]; chan?: boolean }> = ({ ds, chan }) => <g>{ds.map(([w, x, y, s, e, p, l, b], i) => <Ng key={i} who={w} x={x} y={y} size={s} e={e} p={p} flip={l} back={b} seed={i * 3 + 1} chan={chan} />)}</g>;

/* ---------- Gậy tre ---------- */
const G = [[0, 0], [7, -128], [-5, -256], [5, -384], [-3, -510], [6, -612]];
/** GẬY TRE ÔNG NỘI. Gốc = mũi gậy (chạm đất), dài 660, thẳng đứng; r = nghiêng (độ) quanh mũi */
export const Gay: React.FC<{ x: number; y: number; s?: number; r?: number; bun?: boolean }> = ({ x, y, s = 1, r = 0, bun }) => {
  const d = `M${G.map((p) => p.join(" ")).join(" L")}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d={d} stroke={LN} strokeWidth={42} /><path d={d} stroke="#C79C48" strokeWidth={29} /><path d={d} stroke="#8E6826" strokeWidth={8} transform="translate(9 0)" opacity={0.65} /><path d={d} stroke="#F2D98E" strokeWidth={6} transform="translate(-7 0)" />
      {G.slice(1, 5).map(([a, b], i) => <g key={i}><ellipse cx={a} cy={b} rx={20} ry={7} fill="#7A5420" stroke={LN} strokeWidth={4} /><path d={`M${a - 14} ${b - 11} H${a + 14}`} stroke="#F2D98E" strokeWidth={4} /></g>)}
      {/* mũi bịt sắt */}
      <path d="M-15 -44 H17 L7 0 Q0 8 -5 0Z" fill={bun ? "#5E4630" : "#6A7076"} stroke={LN} strokeWidth={5} />
      {/* vải đỏ nâu quấn chỗ tay cầm */}
      <path d="M-20 -548 L20 -544 L22 -462 L-19 -466Z" fill="#9A3222" stroke={LN} strokeWidth={5} /><path d="M-18 -530 L20 -520 M-18 -506 L21 -496 M-18 -482 L21 -474" stroke="#D8705A" strokeWidth={4} /><path d="M20 -470 q24 16 14 46 M18 -470 q8 24 -2 50" stroke={LN} strokeWidth={11} /><path d="M20 -470 q24 16 14 46 M18 -470 q8 24 -2 50" stroke="#9A3222" strokeWidth={6} />
      {/* gốc tre làm đầu gậy */}
      <path d="M-24 -604 Q-44 -640 -18 -662 Q6 -684 34 -664 Q54 -642 32 -604 Q4 -592 -24 -604Z" fill="#A87432" stroke={LN} strokeWidth={6} />{[[-28, -640], [40, -644], [-8, -668], [18, -670]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill="#7A5020" stroke={LN} strokeWidth={3} />)}<path d="M-14 -640 q18 -14 36 -2" stroke="#E8C070" strokeWidth={5} />
    </g>
  );
};

/* ---------- Bát hương sành ---------- */
/** BÁT HƯƠNG SÀNH CỔ. Gốc = giữa đáy; rộng ~440, cao ~330 (miệng y≈-306). tro = đầy tro mới; huong = số nén; dai = chiều dài nén (1 = nguyên, 0,3 = sắp tàn); dat = dính đất */
export const Bat: React.FC<{ x: number; y: number; s?: number; r?: number; tro?: boolean; huong?: number; dai?: number; dat?: boolean; khoi?: boolean; net?: number }> = ({ x, y, s = 1, r = 0, tro, huong = 0, dai = 1, dat, khoi = true, net = 1 }) => {
  const id = useUid(), f = useCurrentFrame(), ch = 330 * dai;
  const n = [[-52, -316, -34], [0, -324, 4], [52, -316, 40]].slice(0, huong);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0%" stopColor="#6A3E20" /><stop offset="30%" stopColor="#B07A44" /><stop offset="55%" stopColor="#94602F" /><stop offset="100%" stopColor="#4E2C18" /></linearGradient></defs>
      <ellipse cy={4} rx={170} ry={26} fill="#000" opacity={0.28} />
      <path d="M-206 -306 Q-236 -150 -112 -46 L-126 0 Q0 26 126 0 L112 -46 Q236 -150 206 -306Z" fill={`url(#${id})`} stroke={LN} strokeWidth={9 * net} strokeLinejoin="round" />
      {/* hai tai nhỏ */}
      {[-1, 1].map((k) => <path key={k} d={`M${k * 214} -240 q${k * 44} -6 ${k * 34} 34 q${k * -8} 30 ${k * -40} 26`} fill="none" stroke={LN} strokeWidth={24 * net} />)}{[-1, 1].map((k) => <path key={k} d={`M${k * 214} -240 q${k * 44} -6 ${k * 34} 34 q${k * -8} 30 ${k * -40} 26`} fill="none" stroke="#8A562C" strokeWidth={11} />)}
      {/* khắc sóng, men chảy */}
      <path d="M-216 -218 Q0 -168 216 -218 M-206 -146 Q0 -96 206 -146" stroke="#4A2814" strokeWidth={6} fill="none" /><path d={`M-196 -178 ${Array.from({ length: 7 }).map((_, i) => `q14 ${-26 + Math.abs(3 - i) * 1} 28 ${i < 3 ? 6 : i > 3 ? -6 : 0} t28 ${i < 3 ? 4 : i > 3 ? -4 : 0}`).join(" ")}`} stroke="#E0B070" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M-170 -286 q-20 70 10 120 M-140 -282 q-6 40 6 66" stroke="#E8C08A" strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" /><path d="M-118 -44 Q0 -22 118 -44" stroke="#4A2814" strokeWidth={6} fill="none" />
      {/* miệng: lòng bát */}
      <ellipse cy={-306} rx={210} ry={56} fill="#A06C3A" stroke={LN} strokeWidth={9 * net} /><ellipse cy={-302} rx={180} ry={42} fill={tro ? "#8A858A" : "#2A1810"} stroke={LN} strokeWidth={6 * net} />
      {tro ? <g><path d="M-178 -304 Q-120 -344 -40 -338 Q30 -352 90 -336 Q150 -330 178 -302 Q120 -262 0 -260 Q-120 -262 -178 -304Z" fill="#B8B2B4" />{Array.from({ length: 22 }).map((_, i) => <ellipse key={i} cx={(r01(i, 4) - 0.5) * 290} cy={-300 + (r01(i, 5) - 0.5) * 46} rx={7 + r01(i, 6) * 9} ry={4} fill={["#D8D4D4", "#8E888C", "#ECE8E6"][i % 3]} />)}</g>
        : <path d="M-150 -318 Q0 -344 150 -318 Q90 -336 0 -336 Q-90 -336 -150 -318Z" fill="#6A4022" />}
      {/* miếng sứt bên phải miệng */}
      <path d="M128 -276 l18 22 l22 -8 l14 -26 l-20 6Z" fill="#E0C09A" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      {n.map(([a, b, l], i) => { const ex = a + l * dai, ey = b - ch; return <g key={i}><path d={`M${a} ${b} L${ex} ${ey}`} stroke={LN} strokeWidth={17} strokeLinecap="round" /><path d={`M${a} ${b} L${a + (ex - a) * 0.34} ${b + (ey - b) * 0.34}`} stroke="#D8322A" strokeWidth={9} /><path d={`M${a + (ex - a) * 0.34} ${b + (ey - b) * 0.34} L${ex} ${ey}`} stroke="#B8863E" strokeWidth={10} />
        <Quang x={ex} y={ey} r={86} k={1.3} c="#FF7A30" /><circle cx={ex} cy={ey} r={13} fill="#FF4A1E" stroke={LN} strokeWidth={4} /><circle cx={ex} cy={ey} r={6 + Math.sin(f / 5 + i) * 1.5} fill="#FFE08A" />{khoi && <Khoi x={ex} y={ey - 18} h={360} o={0.5} w={8} />}</g>; })}
      {dat && <g>{[[-176, -110, 46], [-90, -40, 38], [150, -90, 44], [60, -20, 32], [-196, -300, 26]].map(([a, b, q], i) => <path key={i} d={`M${a - q} ${b} q${q * 0.4} ${-q * 0.9} ${q} ${-q * 0.6} q${q * 0.8} ${-q * 0.1} ${q} ${q * 0.6} q${-q * 0.5} ${q * 0.7} ${-q} ${q * 0.5} q${-q * 0.7} ${q * 0.2} ${-q} ${-q * 0.5}Z`} fill={i % 2 ? "#A8743A" : "#8A5A2C"} stroke={LN} strokeWidth={4} />)}</g>}
    </g>
  );
};

/* ---------- Tiểu sành: chỉ thấy nắp ---------- */
/** TIỂU sành đỏ đậy kín nhìn chếch từ trên: nắp vồng có gờ và núm, thành khắc hoa, không thấy gì bên trong. Gốc = giữa, rộng 480 × 240. dat = đất còn phủ mép */
export const Nap: React.FC<{ x: number; y: number; s?: number; r?: number; dat?: boolean; toi?: number }> = ({ x, y, s = 1, r = 0, dat, toi = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-226 20 L-212 138 Q0 158 212 138 L226 20Z" fill="#8E3420" stroke={LN} strokeWidth={9} strokeLinejoin="round" /><path d="M-206 62 Q0 86 206 62 M-202 122 Q0 142 202 122" stroke="#5E1E12" strokeWidth={6} fill="none" />{[-120, 0, 120].map((a) => <g key={a} transform={`translate(${a} ${a ? 96 : 104})`}><circle r={11} fill="#D8683F" stroke="#5E1E12" strokeWidth={4} />{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} cy={-17} rx={7} ry={9} fill="#B84A2C" stroke="#5E1E12" strokeWidth={3} transform={`rotate(${q})`} />)}</g>)}
    <path d="M-244 34 L-240 6 Q-196 -92 -160 -104 Q0 -136 160 -104 Q196 -92 240 6 L244 34 Q0 66 -244 34Z" fill="#C4522F" stroke={LN} strokeWidth={9} strokeLinejoin="round" /><path d="M-240 8 Q0 40 240 8" stroke="#7E2E1C" strokeWidth={7} fill="none" /><path d="M-188 -22 Q-150 -82 -128 -86 Q0 -108 128 -86 Q150 -82 188 -22 Q0 4 -188 -22Z" fill="#D8683F" stroke="#8A3420" strokeWidth={6} /><path d="M-150 -44 Q-120 -76 -60 -84" stroke="#F8BC98" strokeWidth={9} fill="none" strokeLinecap="round" />
    <ellipse cy={-56} rx={46} ry={17} fill="#A83E24" stroke={LN} strokeWidth={6} /><path d="M-30 -60 Q-30 -88 0 -90 Q30 -88 30 -60 Q0 -48 -30 -60Z" fill="#E07A4E" stroke={LN} strokeWidth={6} />
    {dat && <g>{[[-206, 128, 60], [-90, 150, 54], [44, 148, 58], [170, 136, 56], [232, 30, 36], [-232, 20, 34]].map(([a, b, q], i) => <path key={i} d={`M${a - q} ${b + 24} Q${a - q * 0.6} ${b - 22} ${a} ${b - 16} Q${a + q * 0.8} ${b - 24} ${a + q} ${b + 24}Z`} fill={i % 2 ? "#A8743A" : "#8E6030"} stroke={LN} strokeWidth={5} />)}</g>}
    {toi > 0 && <path d="M-244 34 L-240 6 Q-196 -92 -160 -104 Q0 -136 160 -104 Q196 -92 240 6 L212 138 Q0 158 -212 138Z" fill="#1A0E14" opacity={toi} />}
  </g>
);
/** thầy Toàn áo vàng phủ phục, trán chạm đất, quay sang phải. Gốc = giữa chỗ quỳ, dài ~620 */
export const PhuPhuc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), n = Math.sin(f / 5) * 5; return (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={30} cy={6} rx={360} ry={26} fill="#000" opacity={0.2} />
    <P d="M-270 0 Q-300 -20 -286 -40 L-220 -44 V0Z" f={DA} w={8} /><P d={`M-240 0 Q-290 -130 -190 -${210 + n} Q-60 -${256 + n} 90 -150 Q170 -90 180 -40 L150 0Z`} f={VANG} w={9} /><path d={`M-200 -30 Q-150 -120 -40 -110 M-120 -${200 + n} Q-20 -190 60 -130`} stroke="#A8701A" strokeWidth={8} fill="none" />{[-170, -70, 30].map((a) => <path key={a} d={`M${a} -40 q14 -26 28 0 t28 0`} stroke="#FFF0B0" strokeWidth={6} fill="none" />)}<path d={`M-150 -${222 + n} Q-110 -120 -140 0`} stroke="#A8481E" strokeWidth={24} fill="none" />
    {/* đầu gục, trán chạm đất */}
    <g transform={`translate(214 ${-78 + n * 0.4})`}><circle r={86} fill={DA} stroke={LN} strokeWidth={9} /><path d="M-86 -6 Q-90 -92 0 -90 Q88 -86 84 10 Q66 -20 30 -26 Q-6 -14 -16 30 Q-34 66 -62 58 Q-84 34 -86 -6Z" fill="#3A3234" stroke={LN} strokeWidth={7} /><path d="M28 44 q14 10 28 2" stroke={LN} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M8 20 q12 10 24 2" stroke={LN} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
    <P d="M120 -120 Q220 -70 330 -34 L322 4 Q200 -4 90 -50Z" f={VANG} w={9} /><path d="M306 -42 L298 2" stroke="#FFF0B0" strokeWidth={10} /><P d="M322 -38 Q376 -40 396 -12 Q380 8 318 4Z" f={DA} w={8} />
    {[0, 1].map((k) => { const u = ((f + k * 20) % 40) / 40; return <path key={k} d="M0 0 q-7 12 0 16 q7 -4 0 -16Z" transform={`translate(${262 + k * 16} ${-34 + u * 34})`} fill="#8FCCF4" stroke={LN} strokeWidth={3} opacity={1 - u * 0.6} />; })}
  </g>); };

/* ---------- Dép ---------- */
/** một đôi dép nhìn từ trên. k: to = tổ ong · quai = dép quai · guoc = guốc · tre = dép trẻ con · giay */
export const Dep: React.FC<{ x: number; y: number; s?: number; r?: number; k?: "to" | "quai" | "guoc" | "tre" | "giay"; c?: string }> = ({ x, y, s = 1, r = 0, k = "quai", c = "#3E6A9A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k === "tre" ? s * 0.66 : s})`}>{[-1, 1].map((q) => <g key={q} transform={`translate(${q * 44} ${q * 9}) rotate(${q * 5})`}><path d="M-34 -70 Q-36 -104 0 -106 Q36 -104 34 -66 Q26 -10 30 50 Q28 92 0 92 Q-28 92 -30 50 Q-26 -10 -34 -70Z" fill="#000" opacity={0.22} transform="translate(8 12)" />
    <path d="M-34 -70 Q-36 -104 0 -106 Q36 -104 34 -66 Q26 -10 30 50 Q28 92 0 92 Q-28 92 -30 50 Q-26 -10 -34 -70Z" fill={k === "to" ? "#F0EEE6" : k === "guoc" ? "#B87A42" : k === "giay" ? "#2A2630" : "#4A3E3A"} stroke={LN} strokeWidth={6} />
    {k === "to" ? <g><path d="M-36 -62 Q0 -96 36 -58 L32 -6 Q0 -34 -30 -10Z" fill="#E4DFD0" stroke={LN} strokeWidth={6} />{[-16, 0, 16].map((a) => <ellipse key={a} cx={a} cy={-44} rx={5} ry={8} fill="#A8A294" />)}</g> : k === "giay" ? <g><path d="M-28 6 Q0 -16 28 6 L26 62 Q0 82 -26 62Z" fill="#5A4A44" stroke={LN} strokeWidth={5} /><path d="M-14 -40 H14 M-15 -24 H15" stroke="#C8C0B4" strokeWidth={5} /></g> : <path d="M0 -76 L-32 -8 M0 -76 L32 -8" stroke={LN} strokeWidth={19} strokeLinecap="round" />}{(k === "quai" || k === "tre" || k === "guoc") && <path d="M0 -76 L-32 -8 M0 -76 L32 -8" stroke={c} strokeWidth={11} strokeLinecap="round" />}</g>)}</g>
);

/* ---------- Cây mít ---------- */
const QuaMit: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -58 V-88" stroke={LN} strokeWidth={13} /><ellipse rx={42} ry={62} fill="#A8A83A" stroke={LN} strokeWidth={6} />{Array.from({ length: 15 }).map((_, i) => <path key={i} d="M-5 4 L0 -5 L5 4" transform={`translate(${((i % 3) - 1) * 22 + (Math.floor(i / 3) % 2) * 8 - 4} ${Math.floor(i / 3) * 22 - 42})`} stroke="#6E6E1E" strokeWidth={4} fill="none" />)}</g>;
/** CÂY MÍT nhà mẹ: thân to, quả mọc từ thân. Gốc = chân cây, cao ~900 */
export const Mit: React.FC<{ x: number; y: number; s?: number; toi?: boolean; nga?: number }> = ({ x, y, s = 1, toi, nga = 0 }) => {
  const f = useCurrentFrame(), l = toi ? ["#24403A", "#1C342F", "#2E4E42"] : ["#3F7A3E", "#346A38", "#558E44"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${nga})`}>
      <P d="M-62 0 Q-36 -30 -40 -160 Q-46 -330 -28 -480 H34 Q40 -330 44 -170 Q40 -30 74 0Z" f={toi ? "#3A2C2C" : "#7E5A3C"} w={8} /><path d="M-22 -40 Q-10 -200 -8 -420 M20 -60 Q26 -240 14 -400" stroke="#000" strokeOpacity={0.22} strokeWidth={7} fill="none" /><P d="M-20 -440 Q-110 -500 -170 -560 M20 -430 Q120 -500 176 -540" s={toi ? "#3A2C2C" : "#7E5A3C"} w={30} />
      <g transform={`rotate(${Math.sin(f / 42) * 0.7})`}>{[[0, -700, 190], [-190, -600, 140], [196, -590, 146], [-110, -790, 130], [120, -780, 132]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={l[i % 3]} stroke={LN} strokeWidth={8} />)}{[[0, -690, 176], [-180, -600, 122], [186, -592, 128], [0, -780, 120]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={l[0]} />)}{Array.from({ length: 30 }).map((_, i) => { const a = (r01(i, 1) - 0.5) * 560, b = -560 - r01(i, 2) * 300; return <path key={i} d="M-26 0 Q0 -20 26 0 Q0 20 -26 0Z" transform={`translate(${a} ${b}) rotate(${r01(i, 3) * 180})`} fill={l[1 + (i % 2)]} opacity={0.9} />; })}</g>
      <QuaMit x={-58} y={-300} s={0.95} /><QuaMit x={62} y={-236} s={1.1} /><QuaMit x={30} y={-392} s={0.8} /><QuaMit x={-120} y={-440} s={0.8} />
    </g>
  );
};
/** GỐC MÍT CỤT: mặt cắt vàng nghệ, vân tròn. Gốc = giữa chân, rộng ~320, mặt cắt y≈-150 */
export const GocMit: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={6} rx={230} ry={36} fill="#000" opacity={0.2} /><P d="M-132 -150 Q-126 -60 -210 0 Q-150 16 -110 -6 Q-60 30 0 6 Q70 30 116 -6 Q160 18 214 0 Q130 -60 132 -150Z" f="#7E5A3C" w={9} /><path d="M-90 -110 Q-84 -50 -110 -20 M-20 -100 V-10 M60 -104 Q56 -50 84 -16" stroke="#54381F" strokeWidth={8} fill="none" /><ellipse cy={-150} rx={134} ry={48} fill="#E8A83A" stroke={LN} strokeWidth={9} />{[104, 76, 48, 20].map((r) => <ellipse key={r} cx={4} cy={-150} rx={r} ry={r * 0.36} fill="none" stroke="#B87420" strokeWidth={5} />)}<P d="M-126 -140 Q-100 -118 -60 -108" s="#F8D888" w={6} /></g>
);

/* ---------- Trời, núi, đất ---------- */
export type Gio = "ngay" | "chieu" | "dem" | "som";
export const gioOf = (has: (k: string) => boolean): Gio => (["dem", "chieu", "som"] as Gio[]).find((k) => has(k)) ?? "ngay";
export const MAU: Record<Gio, { troi: string[]; nui: string[]; tre: string[]; dat: string[]; co: string[] }> = {
  ngay: { troi: ["#6DB6DC", "#CFE8E4", "#F8EFCF"], nui: ["#9CC0C4", "#7FAAA8"], tre: ["#6E9E54", "#55863F"], dat: ["#E0B45E", "#C08E40"], co: ["#8FA83E", "#6E8A2E", "#B8BC52"] },
  chieu: { troi: ["#5A4A7A", "#D87858", "#FBC878"], nui: ["#8A5E78", "#6A4864"], tre: ["#5E4A44", "#483838"], dat: ["#C08444", "#8E5A30"], co: ["#9A8A34", "#7A6A2A", "#C8A448"] },
  dem: { troi: ["#070A18", "#121A30", "#22304A"], nui: ["#141D34", "#0F1628"], tre: ["#10191E", "#0B1216"], dat: ["#3E3A38", "#26242A"], co: ["#2E3A30", "#222C28", "#3E4838"] },
  som: { troi: ["#8CA8BC", "#E4D8CC", "#FBE8C4"], nui: ["#B4C4CC", "#98AEB8"], tre: ["#86A090", "#6A8878"], dat: ["#D0B07A", "#A88650"], co: ["#94AA6A", "#7A9454", "#B4BE84"] },
};
export const Troi: React.FC<{ g: Gio; y: number }> = ({ g, y }) => {
  const id = useUid(), f = useCurrentFrame(), c = MAU[g];
  return (
    <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.troi.map((k, i) => <stop key={i} offset={`${i * 50}%`} stopColor={k} />)}</linearGradient></defs><rect width={W} height={y + 30} fill={`url(#${id})`} />
      {g === "dem" ? <g>{Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={r01(i, 1) * W} cy={r01(i, 2) * y * 0.75} r={2 + r01(i, 3) * 3} fill="#DCE6FF" opacity={0.35 + 0.4 * Math.sin(f / 14 + i)} />)}</g> : <MayTroi y={g === "ngay" ? 240 : 330} c={g === "chieu" ? "#FFD0A0" : "#FFFFFF"} o={0.75} />}
      {g === "chieu" && <g><Quang x={800} y={y - 170} r={460} k={1.2} c="#FFB060" /><circle cx={800} cy={y - 170} r={76} fill="#FFE0A0" /></g>}{g === "som" && <Quang x={760} y={y - 220} r={520} k={0.9} c="#FFE0A0" />}
      {/* núi đá vôi Kim Bảng: chóp dựng, sườn gãy */}
      <path d={`M-20 ${y} V${y - 120} L40 ${y - 210} L90 ${y - 226} L130 ${y - 300} L196 ${y - 316} L236 ${y - 210} L290 ${y - 190} L330 ${y - 120} L420 ${y - 150} L470 ${y - 250} L520 ${y - 262} L570 ${y - 160} L640 ${y - 130} L700 ${y - 280} L752 ${y - 350} L820 ${y - 356} L868 ${y - 260} L930 ${y - 230} L980 ${y - 140} L1100 ${y - 190} V${y}Z`} fill={c.nui[0]} />
      <path d={`M130 ${y - 296} l20 90 l-16 60 M752 ${y - 346} l24 120 l-20 80 M500 ${y - 250} l12 70 M860 ${y - 250} l-10 90`} stroke={c.nui[1]} strokeWidth={9} fill="none" strokeLinejoin="round" /><path d={`M-20 ${y} V${y - 60} L120 ${y - 110} L240 ${y - 70} L380 ${y - 40} L560 ${y - 84} L720 ${y - 60} L900 ${y - 120} L1100 ${y - 60} V${y}Z`} fill={c.nui[1]} />
    </g>
  );
};
/** lũy tre xa, đáy ở y */
export const LuyTre: React.FC<{ g: Gio; y: number; x0?: number; x1?: number; h?: number }> = ({ g, y, x0 = -40, x1 = 1120, h = 130 }) => { const f = useCurrentFrame(), c = MAU[g].tre, n = Math.round((x1 - x0) / 58); return <g>{Array.from({ length: n }).map((_, i) => { const x = x0 + i * 58, k = h * (0.7 + r01(i, 3) * 0.6), l = Math.sin(f / 34 + i) * 5; return <g key={i}><path d={`M${x} ${y} Q${x + 6} ${y - k * 0.7} ${x + 34 + l} ${y - k * 1.2}`} stroke={c[1]} strokeWidth={7} fill="none" /><ellipse cx={x + 20 + l} cy={y - k * 0.72} rx={46} ry={k * 0.48} fill={c[i % 2]} /></g>; })}<rect x={x0} y={y - 34} width={x1 - x0} height={40} fill={c[1]} /></g>; };
/** bụi cỏ; gốc = chân */
export const Co: React.FC<{ x: number; y: number; s?: number; c: string[]; seed?: number; hoa?: boolean }> = ({ x, y, s = 1, c, seed = 0, hoa }) => { const f = useCurrentFrame(), g = Math.sin(f / 22 + seed) * 7; return <g transform={`translate(${x} ${y}) scale(${s})`}>{[-34, -20, -7, 6, 19, 33].map((a, i) => { const h = 90 + r01(seed, i + 1) * 80; return <path key={i} d={`M${a * 0.5 - 6} 0 Q${a} ${-h * 0.6} ${a * 1.9 + g} ${-h} Q${a + 8} ${-h * 0.5} ${a * 0.5 + 7} 0Z`} fill={c[i % c.length]} stroke={LN} strokeWidth={3} strokeLinejoin="round" />; })}{hoa && <circle cx={8 + g} cy={-160} r={9} fill="#F4F0E0" stroke={LN} strokeWidth={3} />}</g>; };
/** đất bãi từ y xuống, cỏ lổn nhổn; tao = độ rậm 0–1 */
export const Dat: React.FC<{ g: Gio; y: number; ram?: number; cao?: number }> = ({ g, y, ram = 0.5, cao = 1 }) => {
  const id = useUid(), c = MAU[g], n = Math.round(46 * ram);
  return (
    <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={ram > 0.6 ? c.co[0] : c.dat[0]} /><stop offset="100%" stopColor={c.dat[1]} /></linearGradient></defs><rect y={y} width={W} height={H - y + 20} fill={`url(#${id})`} /><path d={`M0 ${y + 2} H1080`} stroke={LN} strokeWidth={5} />
      {Array.from({ length: 26 }).map((_, i) => { const t = r01(i, 8); return <path key={i} d={`M${r01(i, 9) * W} ${y + 30 + t * t * (H - y - 40)} q${20 + t * 30} ${-8 - t * 8} ${46 + t * 70} 0`} stroke="#000" strokeOpacity={0.13} strokeWidth={4 + t * 4} fill="none" strokeLinecap="round" />; })}
      {Array.from({ length: n }).map((_, i) => ({ t: (i + r01(i, 4)) / n, i })).map(({ t, i }) => <Co key={i} x={r01(i, 5) * 1140 - 30} y={y + 26 + t * t * (H - y)} s={(0.2 + t * 0.75) * cao} c={c.co} seed={i} hoa={i % 7 === 3} />)}
    </g>
  );
};
/** đống đất mới đào */
export const DongDat: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-210 10 Q-150 -90 -70 -120 Q0 -190 70 -120 Q150 -90 214 10 Q0 40 -210 10Z" f={toi ? "#5A4636" : "#B8803E"} w={8} />{Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={(r01(i, 2) - 0.5) * 300} cy={-10 - r01(i, 3) * 70} rx={12 + r01(i, 4) * 14} ry={9} fill={(toi ? ["#46362A", "#6E5642"] : ["#9A6A30", "#D09A52"])[i % 2]} stroke={LN} strokeWidth={3} />)}</g>;
/** hố vuông nhìn chếch: gốc = giữa miệng hố, rộng 560, sâu */
export const Ho: React.FC<{ x: number; y: number; s?: number; toi?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, toi, children }) => { const id = useUid(); return <g transform={`translate(${x} ${y}) scale(${s})`}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={toi ? "#1E1614" : "#7A4E26"} /><stop offset="100%" stopColor={toi ? "#0E0A0C" : "#3E2414"} /></linearGradient><clipPath id={`${id}c`}><path d="M-230 -90 H230 L290 100 H-290Z" /></clipPath></defs><path d="M-262 -112 Q0 -132 262 -112 L330 116 Q0 146 -330 116Z" fill={toi ? "#4E4034" : "#C89048"} stroke={LN} strokeWidth={7} strokeLinejoin="round" /><path d="M-230 -90 H230 L290 100 H-290Z" fill={`url(#${id})`} stroke={LN} strokeWidth={8} strokeLinejoin="round" /><g clipPath={`url(#${id}c)`}><path d="M-230 -90 H230 L214 -10 H-214Z" fill="#A86E34" opacity={toi ? 0.25 : 0.8} /><path d="M-214 -10 H214" stroke={LN} strokeWidth={5} opacity={0.6} />{Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={(r01(i, 3) - 0.5) * 420} cy={-70 + r01(i, 5) * 50} rx={14} ry={7} fill="#7A4E26" />)}{children}</g></g>; };
/** xẻng cắm hoặc nằm; gốc = lưỡi */
export const Xeng: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><P d="M-11 -110 V-470 H11 V-110Z" f="#C08A50" w={6} /><P d="M-52 -500 H52 V-466 H-52Z" f="#9A6A38" w={6} /><P d="M-58 -128 H58 L52 -30 Q0 24 -52 -30Z" f="#8E9AA2" w={7} /><path d="M-30 -110 V-30" stroke="#D0DAE0" strokeWidth={7} strokeLinecap="round" /></g>;
/** người trùm khăn vàng phủ diện, ngồi yên: giá Mẫu Địa. Gốc = giữa mép dưới, cao ~640. Không mở khăn, không múa */
export const MauDia: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const id = useUid(), f = useCurrentFrame(), t = Math.sin(f / 26) * 3; return (
  <g transform={`translate(${x} ${y}) scale(${s})`}><defs><linearGradient id={id} x1="0" x2="1"><stop offset="0%" stopColor="#E8A820" /><stop offset="45%" stopColor="#FFD860" /><stop offset="100%" stopColor="#C8821A" /></linearGradient></defs><ellipse cy={0} rx={300} ry={36} fill="#000" opacity={0.25} />
    {/* áo vàng, gối ngồi */}
    <P d="M-270 0 Q-300 -120 -170 -200 H170 Q300 -120 270 0 Q0 40 -270 0Z" f="#E2A92A" w={9} /><path d="M-240 -30 Q0 6 240 -30 M-200 -110 Q-120 -60 -40 -96 M200 -110 Q120 -60 40 -96" stroke="#A8701A" strokeWidth={7} fill="none" />{[-170, -60, 60, 170].map((a) => <path key={a} d={`M${a - 26} -54 q13 -26 26 0 t26 0`} stroke="#FFF0B0" strokeWidth={5} fill="none" />)}
    {/* khăn phủ diện vàng */}
    <P d={`M-92 -560 Q0 -650 92 -560 Q150 -470 172 ${-330 + t} Q200 -230 214 ${-150 + t} Q0 -96 -214 ${-150 - t} Q-200 -230 -172 ${-330 - t} Q-150 -470 -92 -560Z`} f={`url(#${id})`} w={10} /><path d="M-70 -540 Q-96 -360 -136 -176 M0 -590 Q-6 -380 -10 -140 M70 -540 Q104 -360 140 -176 M-34 -440 Q-52 -300 -70 -160 M38 -440 Q58 -300 74 -160" stroke="#B8781A" strokeWidth={6} fill="none" opacity={0.6} />
    <path d={`M-204 ${-176 - t} Q0 -124 204 ${-176 + t}`} stroke="#B83A1E" strokeWidth={10} fill="none" />{Array.from({ length: 15 }).map((_, i) => { const a = -196 + i * 28, b = -144 + 40 * (1 - (a / 200) ** 2) * 0.6; return <path key={i} d={`M${a} ${b} l${Math.sin(f / 18 + i) * 3} 34`} stroke="#B83A1E" strokeWidth={7} strokeLinecap="round" />; })}
    {[[0, -430], [-70, -300], [70, -300], [0, -230]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><circle r={24} fill="none" stroke="#FFF4C0" strokeWidth={5} /><path d="M-14 2 q7 -15 14 0 t14 0" stroke="#FFF4C0" strokeWidth={5} fill="none" /></g>)}
  </g>); };
/** nhà ngói xa */
export const NhaXa: React.FC<{ x: number; y: number; s?: number; toi?: boolean; den?: boolean }> = ({ x, y, s = 1, toi, den }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-80 0 V-80 H80 V0Z" f={toi ? "#3A3444" : "#F0DEB8"} w={6} /><P d="M-100 -76 L-60 -140 H60 L100 -76Z" f={toi ? "#4A2A34" : "#B8543E"} w={6} /><R x={-18} y={-58} w={36} h={58} f={den ? "#FFC860" : "#5A3A28"} k={5} /></g>;
