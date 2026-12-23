import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Chu, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Tôi ngồi khóc thuê dưới chiếu" (22/12/2026): đồ dùng chung của các file KhocThue*.tsx.
 * CÁI KHĂN TAY TÍM thêu bông hoa: <Khan> (phẳng, khô), <KhanVat> (ướt sũng, đang vắt) · BẢY NGƯỜI KHÓC THUÊ: vai bac, hoa, t3…t7, ngồi cố định trong <DamDong> ở KhocThueDien.tsx.
 * NƯỚC MẮT to: <Giot>. · KHUÔN MẶT LOAN rất cận: <MatLoan>. */
export { Bui, Chu, clamp, FONT, Khoi, MayTroi, P, Quang, R, r01, useHas, useHien } from "./ToSoChung";
export { Oi, Tay } from "./DenMoiChung";
export { Dep, Tuyp, Xe } from "./RuMuoiChung";
export { H, LN, W };
export const useUid = () => `khocThue-${uidGoc()}-`;
export const DA_LOAN = "#EFC9A6", DA_NU = "#C08A60", DA_MEN = "#E2BE9C", AO_LOAN = "#1F5C63", AO_CHO = "#D0763E", AO_NU = "#D2A54C", TIMK = "#CDA9EC", TIMU = "#8158B4", LE = "#8FD0F6";

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-khoc-thue.py) ---------- */
const D = "#1D1820";
const LOAN: CharacterLook = { hair: "bun", hairColor: "#2A1E22", skin: DA_LOAN, shirt: AO_LOAN, pants: "#2A2630" };
const NU: CharacterLook = { hair: "bun", hairColor: "#3E3436", skin: DA_NU, shirt: AO_NU, pants: "#33303A", wrinkles: true, collar: "canh" };
const TUONG: CharacterLook = { hair: "short", hairColor: "#2A1C28", skin: "#F4D6BA", shirt: "#E6DAF6", pants: "#F0EADC", tap: "khocThueLua" };
export const KT: Record<string, CharacterLook> = {
  loan: LOAN, loanCho: { ...LOAN, shirt: AO_CHO }, nu: NU, tuong: TUONG,
  tuongHau: { ...TUONG, shirt: "#8440BE", robe: "#8440BE", pants: "#8440BE", belt: "#2C3C80", hauDong: true, headwear: "khanChau", hatColor: "#2C3C80", tap: undefined, prop: "tap:khocThueMoi", propL: "tap:khocThueMoi" },
  mo: { hair: "haiBim", hairColor: D, skin: "#F6D8BE", shirt: "#F6C84A", pants: "#E0708A", child: true, tie: "#F06A8A" },
  // bảy người khóc thuê
  bac: { hair: "short", hairColor: "#ECEAE6", skin: "#CE9C74", shirt: "#6F9A62", pants: "#3B3540", wrinkles: true }, hoa: { hair: "short", hairColor: "#4A2A24", skin: "#F0CDAE", shirt: "#E2486C", pants: "#2F3044", pattern: "hoa", patternColor: "#FFF2C8", patternColor2: "#F8B84A" },
  t3: { hair: "greyBun", hairColor: "#BDB6B0", skin: "#D8AC88", shirt: "#9A6A48", pants: "#2F2A33", wrinkles: true, headwear: "khanVan", hatColor: "#5E3E2A" }, t4: { hair: "messy", hairColor: D, skin: "#DDB088", shirt: "#F0EEE6", pants: "#3A4252", glasses: true },
  t5: { hair: "long", hairColor: "#3A2420", skin: "#F4D4B8", shirt: "#F2A03C", pants: "#2E3A5A" }, t6: { hair: "short", hairColor: D, skin: "#B98058", shirt: "#4A86C0", pants: "#33303E", pattern: "ke", patternColor: "#BFE0F4", patternColor2: "#2A5A8E" }, t7: { hair: "bun", hairColor: "#5A5054", skin: "#D9A47C", shirt: "#58B0A0", pants: "#3B3540" },
  // người gõ lưng, khách
  go: { hair: "short", hairColor: D, skin: "#E0B48E", shirt: "#2E3148", pants: "#22242E", collar: "soMi", tap: "khocThueTaiNghe" },
  g1: { hair: "bun", hairColor: D, skin: "#E8C09C", shirt: "#8E6AA8", pants: "#2F2A33" }, g2: { hair: "short", hairColor: "#4A444A", skin: "#CE9C74", shirt: "#7E7460", pants: "#3B3540" }, g3: { hair: "long", hairColor: D, skin: "#EFCBAC", shirt: "#B87894", pants: "#34343E" }, g4: { hair: "bun", hairColor: "#6E666A", skin: "#D0A078", shirt: "#5E7288", pants: "#3A3438", wrinkles: true },
  g5: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#8A5A44", pants: "#3A3438" }, g6: { hair: "bun", hairColor: "#4A2E24", skin: "#E6B994", shirt: "#A89A58", pants: "#3B3540" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#3E4E96", robe: "#3E4E96", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#26305E" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#5A3A7A", robe: "#5A3A7A", pants: "#E8E4DA", headwear: "khanDong" },
  cv: { hair: "short", hairColor: "#8A868A", skin: "#D6A880", shirt: "#2A3A44", robe: "#2A3A44", pants: "#E9E4D8", headwear: "khanDong", prop: "dan" }, cv2: { hair: "short", hairColor: D, skin: "#C8936A", shirt: "#44344A", robe: "#44344A", pants: "#E9E4D8", headwear: "khanDong", prop: "trong" },
  ca: { hair: "short", hairColor: D, skin: "#DBAE86", shirt: "#6E8A4E", pants: "#5A7440", collar: "quanPhuc" }, ca2: { hair: "bun", hairColor: D, skin: "#EBC09A", shirt: "#6E8A4E", pants: "#5A7440", collar: "quanPhuc" },
  bs: { hair: "short", hairColor: "#4A444A", skin: "#E2B892", shirt: "#F6F8FA", robe: "#F6F8FA", pants: "#5A7A9A", collar: "soMi", glasses: true }, yt: { hair: "bun", hairColor: D, skin: "#F2D0B2", shirt: "#8CCFD8", pants: "#8CCFD8" },
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", skin: "#F3D7BE", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, headwear: "khanVan", hatColor: "#5A3A22" },
};
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; talk?: boolean; them?: Partial<CharacterLook> }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, talk, them }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...KT[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg>
);

/* ---------- Khăn tím ---------- */
export const Hoa5: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = "#FFF6E0", r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M4 14 Q14 46 -4 74 M6 40 q22 -12 30 4 q-18 10 -30 -4" stroke="#5E9A58" strokeWidth={6} fill="none" strokeLinecap="round" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-18} rx={12} ry={18} fill={c} stroke="#7A4E9E" strokeWidth={3} transform={`rotate(${a})`} />)}<circle r={9} fill="#F6C23A" stroke="#7A4E9E" strokeWidth={3} /></g>;
/** KHĂN TAY trải phẳng, khô: vuông cạnh 2a, viền ren, thêu bông hoa ở góc phải dưới. uot = thẫm màu, có vệt nước */
export const Khan: React.FC<{ x: number; y: number; r?: number; a?: number; uot?: boolean; s?: number }> = ({ x, y, r = 0, a = 230, uot, s = 1 }) => {
  const n = 11, b = (2 * a) / n, c = uot ? TIMU : TIMK;
  const ren = [0, 90, 180, 270].map((g) => <g key={g} transform={`rotate(${g})`}>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={-a + b * (i + 0.5)} cy={-a} r={b * 0.52} fill={uot ? "#B49AD6" : "#F6ECFF"} stroke={LN} strokeWidth={5} />)}</g>);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-a - 6} y={-a + 8} width={2 * a + 34} height={2 * a + 34} rx={20} fill="#000" opacity={0.2} />{ren}<rect x={-a} y={-a} width={2 * a} height={2 * a} fill={c} stroke={LN} strokeWidth={7} />
      <rect x={-a + 24} y={-a + 24} width={2 * a - 48} height={2 * a - 48} fill="none" stroke={uot ? "#6A4498" : "#A67CCB"} strokeWidth={5} strokeDasharray="16 12" /><path d={`M0 ${-a} Q10 0 0 ${a} M${-a} 0 Q0 12 ${a} 0`} stroke={uot ? "#5E3A8C" : "#B48CD8"} strokeWidth={7} fill="none" /><path d={`M8 ${-a + 6} Q18 0 8 ${a - 6} M${-a + 6} 8 Q0 20 ${a - 6} 8`} stroke="#fff" strokeOpacity={uot ? 0.2 : 0.55} strokeWidth={5} fill="none" /><Hoa5 x={a * 0.52} y={a * 0.4} s={a / 175} r={10} /></g>
  );
};
/** giọt nước, gốc = tâm, cao ~60 */
export const Giot: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M0 -34 Q-24 2 -20 14 Q-14 32 0 32 Q14 32 20 14 Q24 2 0 -34Z" fill={LE} stroke={LN} strokeWidth={5} strokeLinejoin="round" /><path d="M-9 8 Q-9 20 2 22" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
/** giọt rơi lặp lại từ (x,y) xuống h */
export const Roi: React.FC<{ x: number; y: number; h: number; s?: number; i?: number; ky?: number }> = ({ x, y, h, s = 1, i = 0, ky = 34 }) => { const f = useCurrentFrame(), u = ((f + i * 13) % ky) / ky; return <Giot x={x} y={y + u * u * h} s={s * Math.min(1, 0.4 + u * 2)} o={u > 0.94 ? 0 : 1} />; };

/* ---------- Tiền, bánh mì, rau ---------- */
export const Tien: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string; so?: string }> = ({ x, y, r = 0, s = 1, c = "#8CC79A", so = "100" }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><R x={-150} y={-66} w={300} h={132} f={c} k={6} r={4} /><rect x={-134} y={-50} width={268} height={100} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={5} /><circle cx={60} r={34} fill="#fff" opacity={0.45} /><Chu x={-112} y={16} s={46} b={900} c="#1E4E36">{so}</Chu></g>;
/** NỬA CÁI BÁNH MÌ bẻ dở, đầu bẻ ở bên phải (lat: bên trái). Gốc = giữa, dài ~330 */
export const Banh: React.FC<{ x: number; y: number; s?: number; r?: number; lat?: boolean; giay?: boolean }> = ({ x, y, s = 1, r = 0, lat, giay }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round">
  <path d="M150 -66 Q-60 -120 -160 -36 Q-196 0 -160 40 Q-60 112 150 74 Q176 40 160 16 Q180 -20 150 -66Z" fill="#E2A24A" stroke={LN} strokeWidth={9} /><path d="M-140 -20 Q-60 -78 90 -66" stroke="#F8D48A" strokeWidth={14} fill="none" strokeLinecap="round" />{[-90, -10, 70].map((a) => <path key={a} d={`M${a - 26} -56 q30 20 44 60`} stroke="#9A5E1E" strokeWidth={10} fill="none" strokeLinecap="round" />)}
  <path d="M150 -66 Q126 -40 146 -18 Q118 0 142 22 Q120 44 150 74 Q186 60 184 6 Q186 -46 150 -66Z" fill="#FFF2D0" stroke={LN} strokeWidth={8} /><circle cx={162} cy={-22} r={5} fill="#D8B888" /><circle cx={166} cy={24} r={6} fill="#D8B888" />
  {giay && <g><path d="M-190 -60 L-20 -96 L6 92 L-170 80 Q-214 10 -190 -60Z" fill="#F6F2E6" stroke={LN} strokeWidth={8} /><path d="M-160 -30 L-40 -54 M-164 4 L-26 -14 M-158 40 L-24 32" stroke="#B8B2A4" strokeWidth={6} /></g>}</g>;
/** MỚ RAU buộc lạt. heo = héo rũ vàng. Gốc = chỗ buộc, dài ~300, lá hướng trái lên */
export const Rau: React.FC<{ x: number; y: number; s?: number; r?: number; heo?: boolean }> = ({ x, y, s = 1, r = 0, heo }) => { const c = heo ? ["#B0A14A", "#8E7E38", "#C8B868"] : ["#5DB44A", "#3E9038", "#8AD062"]; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">{Array.from({ length: 9 }).map((_, i) => { const a = -44 + i * 11, l = heo ? 118 + (i % 3) * 14 : 150 + (i % 3) * 22; return <g key={i} transform={`rotate(${a})`}><path d={`M90 0 L-${l * 0.4} 0`} stroke={LN} strokeWidth={15} /><path d={`M90 0 L-${l * 0.4} 0`} stroke={heo ? "#D8CC90" : "#C4E89A"} strokeWidth={8} /><path d={heo ? `M-30 0 Q-70 -30 -${l} ${10 + (i % 2) * 22} Q-${l * 0.8} 46 -${l * 0.6} 30 Q-60 34 -30 0Z` : `M-30 0 Q-60 -46 -${l * 0.8} -34 Q-${l * 1.1} -10 -${l} 10 Q-${l * 0.7} 44 -30 0Z`} fill={c[i % 3]} stroke={LN} strokeWidth={6} /><path d={`M-36 0 L-${l * 0.8} ${heo ? 14 : 0}`} stroke={heo ? "#7A6A2A" : "#2E7A30"} strokeWidth={4} /></g>; })}<path d="M20 -34 Q36 0 20 34" stroke={LN} strokeWidth={20} fill="none" /><path d="M20 -34 Q36 0 20 34" stroke="#E8D48A" strokeWidth={11} fill="none" /></g>; };

/* ---------- Khuôn mặt Loan rất cận ---------- */
/** MẶT LOAN đầy khung (tâm mặt ~540, 800). rao = khô khốc, tia đỏ, chớp; day = nước dâng rồi trào (0–1); dam = đẫm từ đầu; nham = nhắm */
export const MatLoan: React.FC<{ rao?: boolean; day?: number; nham?: boolean; ao?: string }> = ({ rao, day = 0, nham, ao = AO_LOAN }) => {
  const f = useCurrentFrame(), id = useUid(), chop = rao ? (f % 46 < 7 ? Math.abs(Math.cos(((f % 46) / 7) * Math.PI)) : 1) : f > 20 && f % 90 < 5 ? 0.3 : 1, k = nham ? 0 : chop;
  const run = Math.sin(f / 2.2) * (rao || day > 0.3 ? 2.4 : 0);
  return (
    <g strokeLinejoin="round" strokeLinecap="round"><defs><linearGradient id={`${id}t`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#D8F2FF" /><stop offset="100%" stopColor="#6FBCF0" /></linearGradient></defs>
      <path d="M-120 2060 Q60 1560 380 1500 V1300 H700 V1500 Q1020 1560 1200 2060Z" fill={ao} stroke={LN} strokeWidth={14} /><path d="M400 1290 V1500 Q540 1640 680 1500 V1290Z" fill="#D8A888" stroke={LN} strokeWidth={12} />
      <circle cx={860} cy={70} r={190} fill="#2A1E22" stroke={LN} strokeWidth={14} /><ellipse cx={540} cy={820} rx={510} ry={580} fill={DA_LOAN} stroke={LN} strokeWidth={14} />
      <path d="M26 860 Q-20 180 540 170 Q1100 180 1054 860 Q960 470 560 470 Q130 470 26 860Z" fill="#2A1E22" stroke={LN} strokeWidth={14} /><path d="M180 420 Q340 280 560 290 M640 296 Q820 320 930 450" stroke="#5A444A" strokeWidth={14} fill="none" /><path d="M60 760 Q40 960 96 1080 M1016 760 Q1046 940 990 1090" stroke="#2A1E22" strokeWidth={22} fill="none" />
      <ellipse cx={230} cy={1040} rx={96} ry={52} fill="#F08A7A" opacity={rao ? 0.16 : 0.5} /><ellipse cx={850} cy={1040} rx={96} ry={52} fill="#F08A7A" opacity={rao ? 0.16 : 0.5} />
      {[330, 750].map((cx, i) => { const m = i ? -1 : 1, ry = 98 * k; return <g key={cx}>
        <path d={`M${cx - 130 * m} ${650} Q${cx} ${596} ${cx + 120 * m} ${590}`} stroke={LN} strokeWidth={30} fill="none" />
        {rao && <ellipse cx={cx} cy={948} rx={118} ry={34} fill="#8A5A70" opacity={0.3} />}
        {k > 0.12 ? <g><clipPath id={`${id}m${i}`}><ellipse cx={cx} cy={830} rx={132} ry={ry} /></clipPath><ellipse cx={cx} cy={830} rx={132} ry={ry} fill={rao ? "#F2E6DA" : "#FDFBF6"} stroke={LN} strokeWidth={13} />
          <g clipPath={`url(#${id}m${i})`}>{rao && <g stroke="#D8564A" strokeWidth={5} fill="none" opacity={0.8}>{[-1, 1].map((q) => <path key={q} d={`M${cx + q * 128} 836 q${-q * 24} -10 ${-q * 44} 4 M${cx + q * 122} 806 q${-q * 22} -4 ${-q * 36} -18 M${cx + q * 116} 866 q${-q * 20} 2 ${-q * 34} 14`} />)}</g>}
            <circle cx={cx + run} cy={834} r={rao ? 52 : 66} fill="#4A2C22" stroke={LN} strokeWidth={8} /><circle cx={cx + run} cy={834} r={rao ? 24 : 38} fill="#150C10" />{!rao && <g><circle cx={cx - 24 + run} cy={804} r={20} fill="#fff" /><circle cx={cx + 24} cy={858} r={11} fill="#fff" /></g>}
            {day > 0 && <path d={`M${cx - 140} ${930 - 60 * Math.min(1, day * 1.6)} Q${cx} ${956 - 40 * Math.min(1, day * 1.6)} ${cx + 140} ${930 - 60 * Math.min(1, day * 1.6)} V960 H${cx - 140}Z`} fill={`url(#${id}t)`} opacity={0.92} />}</g>
          <path d={`M${cx - 138} ${836 - ry * 0.3} Q${cx} ${822 - ry * 1.16} ${cx + 138} ${836 - ry * 0.3}`} stroke={LN} strokeWidth={24} fill="none" /></g>
          : <path d={`M${cx - 128} 820 Q${cx} 890 ${cx + 128} 820`} stroke={LN} strokeWidth={22} fill="none" />}
        {/* dòng nước mắt */}
        {day > 0.4 && (() => { const h = Math.min(1, (day - 0.4) / 0.6), y1 = 910 + h * 400; return <g><path d={`M${cx - 26} 916 Q${cx - 40 * m} ${1000} ${cx - 14 * m} ${y1} Q${cx + 14 * m} ${y1 + 26} ${cx + 30 - 14 * m} ${y1} Q${cx + 40 - 30 * m} 1000 ${cx + 36} 916Z`} fill={`url(#${id}t)`} stroke={LN} strokeWidth={7} opacity={0.95} /><path d={`M${cx - 2} 940 Q${cx - 16 * m} 1010 ${cx - 2 * m} ${y1 - 30}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} />{h > 0.9 && <Roi x={cx + 10} y={1320} h={420} s={1.3} i={i * 2} ky={40} />}</g>; })()}
      </g>; })}
      <path d="M520 1010 Q540 1040 566 1012" stroke="#A8745A" strokeWidth={12} fill="none" /><path d={rao ? "M462 1182 H618" : `M446 1196 Q540 ${1130 + run} 634 1196`} stroke={LN} strokeWidth={17} fill="none" />{!rao && <path d="M500 1230 Q540 1216 580 1230" stroke="#A8745A" strokeWidth={9} fill="none" />}
    </g>
  );
};
/** khói máy màu tím bò sát sàn */
export const KhoiMay: React.FC<{ y: number; o?: number; n?: number; c?: string }> = ({ y, o = 0.3, n = 7, c = "#D8B8FF" }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => <ellipse key={i} cx={((r01(i, 3) * 1700 + f * (1 + r01(i, 5) * 1.4)) % 1900) - 400} cy={y + (r01(i, 8) - 0.5) * 220} rx={300 + r01(i, 2) * 160} ry={60 + r01(i, 6) * 50} fill={i % 2 ? c : "#F6ECFF"} opacity={o * (0.6 + 0.4 * Math.sin(f / 30 + i * 2))} />)}</g>; };
/** luồng đèn quay từ trần */
export const DenQuay: React.FC<{ o?: number }> = ({ o = 0.22 }) => { const f = useCurrentFrame(); return <g>{[140, 400, 680, 940].map((x, i) => <path key={x} d="M0 0 L-150 1500 H150Z" fill={["#B65CFF", "#5C7CFF", "#FF5CC8", "#8E5CFF"][i]} opacity={o} transform={`translate(${x} 40) rotate(${Math.sin(f / 34 + i * 1.7) * 22})`} />)}</g>; };
export const Song: React.FC<{ y: number; c: string }> = ({ y, c }) => <rect x={-120} y={y} width={W + 240} height={H - y + 140} fill={c} />;
