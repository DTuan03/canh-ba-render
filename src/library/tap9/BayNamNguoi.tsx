import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Bảy năm không ra bệnh" (bay-nam-khong-ra-benh, loạt Có căn, 25/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở BayNamChung.tsx; bối cảnh ở BayNamDen/Nha/Truong/Can.tsx. Khung rối Roi chép từ XungTuoiNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc).
 * Thêm so với bản gốc: gapTay (tay áo gấp hai lần, áo hầu mượn rộng), cuoiNhe (mắt cười nhẹ). */
export const L = "#2B2233";
export const useUid = () => `bayNam-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `bayNam${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `bayNam${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
export const DA_HA = "#EFC6A6", DA_HA_GAY = "#D9B684", DA_HA_OM = "#E4C2A4", DA_NHO = "#D2A078", DA_DOAN = "#D8A882", DA_TUYEN = "#B8845E", DA_NU = "#F2CCB0";
/** xanh lá giá Chầu Lục (Nhạc phủ): áo xanh lá, khăn xanh, đai kim tuyến */
export const XANH = "#3E8A4E", XANH_D = "#245A30", XANH_S = "#7AC088", KIM = "#E8C85A";
/** đỏ áo hầu mượn ngày mở phủ, khăn phủ diện */
export const DO = "#C8302A", DO_D = "#8A1A14";

/* ---------- áo, khăn vẽ đè ---------- */
/** áo cánh nâu của bà Nhỡ: cổ tròn, hàng khuy vải, hai túi dưới */
const AoCanh: React.FC = () => <g strokeLinejoin="round"><path d="M86 130 Q100 142 114 130" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" /><path d="M100 140 V262" stroke="#5A4224" strokeWidth={2.6} />{[156, 180, 204, 228].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#4A3418" stroke={L} strokeWidth={1} />)}{[60, 112].map((x) => <rect key={x} x={x} y={220} width={28} height={26} rx={2} fill="none" stroke="#5A4224" strokeWidth={2.2} />)}</g>;
/** áo bà ba tím than của bà Đoan: khuy chéo, túi */
const AoBaBa: React.FC = () => <g strokeLinejoin="round"><path d="M100 136 L118 150 V262" stroke="#2E2238" strokeWidth={2.6} fill="none" />{[160, 186, 212].map((y) => <circle key={y} cx={118} cy={y} r={2.6} fill="#D8C8A0" stroke={L} strokeWidth={1} />)}<rect x={64} y={222} width={26} height={24} fill="none" stroke="#2E2238" strokeWidth={2.2} /></g>;
/** áo dài: viền cổ cao, khuy chéo, tà xẻ hai bên hông, nếp vải */
const AoDai: React.FC<{ vien: string }> = ({ vien }) => <g strokeLinejoin="round"><path d="M84 130 Q100 140 116 130 L116 124 Q100 132 84 124Z" fill={vien} stroke={L} strokeWidth={2} /><path d="M100 138 L124 152 L130 168" stroke={vien} strokeWidth={3} fill="none" />{[146, 158].map((y, i) => <circle key={y} cx={110 + i * 10} cy={y} r={2.4} fill={vien} stroke={L} strokeWidth={1} />)}<path d="M58 262 Q60 300 56 340 M142 262 Q140 300 144 340" stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" /><path d="M82 170 Q84 230 80 262" stroke="#000" strokeOpacity={0.08} strokeWidth={6} fill="none" /></g>;
/** áo hầu giá Chầu Lục: vân kiên xanh sẫm viền kim tuyến, thêu hoa lá kim tuyến trước ngực, đai kim tuyến */
const AoXanh: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M58 138 Q100 182 142 138 L146 160 Q100 204 54 160Z" fill={XANH_D} stroke={L} strokeWidth={2.4} /><path d="M60 147 Q100 188 140 147" stroke={KIM} strokeWidth={2.8} fill="none" />{[66, 82, 100, 118, 134].map((x, i) => <circle key={x} cx={x} cy={153 + Math.sin((i / 4) * Math.PI) * 19} r={2.4} fill={KIM} />)}
  {!back && <g><path d="M86 132 L100 154 L114 132" stroke={KIM} strokeWidth={3} fill="none" />
    {/* cành hoa lá thêu kim tuyến */}
    <path d="M78 236 Q86 200 104 186 Q118 176 120 162" stroke={KIM} strokeWidth={3.4} fill="none" strokeLinecap="round" />{[[88, 214], [104, 190], [116, 170]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y} q-9 -4 -12 -12 q10 0 12 12Z`} fill={KIM} /><path d={`M${x} ${y} q9 -3 12 -11 q-10 0 -12 11Z`} fill={KIM} /></g>)}<circle cx={76} cy={238} r={5} fill="#F6E6A0" stroke={KIM} strokeWidth={1.6} /></g>}
  <path d="M54 222 Q100 232 146 222 L146 232 Q100 242 54 232Z" fill={KIM} stroke={L} strokeWidth={2} />{!back && <path d="M110 232 l-4 30 M120 232 l4 28" stroke={XANH_S} strokeWidth={5} strokeLinecap="round" />}
</g>;
/** khăn xanh vấn đầu giá Chầu Lục: khăn vành xanh có viền kim tuyến, hai đầu khăn gài chéo, đuôi khăn thả sau */
const KhanXanh: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  {back && <path d="M90 100 Q84 150 92 190 M110 100 Q116 150 108 190" stroke={XANH} strokeWidth={9} strokeLinecap="round" />}
  <path d="M46 74 Q44 30 100 26 Q156 30 154 74 Q100 58 46 74Z" fill={XANH} stroke={L} strokeWidth={3} />
  <path d="M50 70 Q100 52 150 70" stroke={KIM} strokeWidth={3} fill="none" /><path d="M54 56 Q100 40 146 56" stroke={XANH_D} strokeWidth={3} fill="none" />
  {!back && <g><path d="M60 50 l18 -22 l6 24Z" fill={XANH_S} stroke={L} strokeWidth={2} /><path d="M140 50 l-18 -22 l-6 24Z" fill={XANH_S} stroke={L} strokeWidth={2} />{[70, 85, 100, 115, 130].map((x) => <circle key={x} cx={x} cy={62 - Math.abs(x - 100) * 0.12} r={2.2} fill={KIM} />)}</g>}
</g>;
/** áo hầu mượn ngày mở phủ: áo đỏ rộng, vân kiên đỏ sẫm viền vàng, nếp áo thừa ở hông */
const AoMuon: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M56 138 Q100 184 144 138 L150 162 Q100 208 50 162Z" fill={DO_D} stroke={L} strokeWidth={2.4} /><path d="M58 148 Q100 190 142 148" stroke={KIM} strokeWidth={2.6} fill="none" />
  {!back && <g><path d="M84 132 L100 156 L116 132" stroke={KIM} strokeWidth={3} fill="none" /><path d="M66 262 Q62 220 70 190 M134 262 Q138 220 130 190" stroke="#000" strokeOpacity={0.22} strokeWidth={5} fill="none" /><path d="M100 160 V262" stroke="#000" strokeOpacity={0.1} strokeWidth={3} /></g>}
  <path d="M52 224 Q100 236 148 224 L148 234 Q100 246 52 234Z" fill={KIM} stroke={L} strokeWidth={2} />
</g>;
/** khăn quàng đỏ học sinh: tam giác sau gáy, hai đầu buộc trước ngực */
const KhanQuang: React.FC<{ back: boolean }> = ({ back }) => back ? <path d="M70 136 L100 186 L130 136Z" fill="#D8302A" stroke={L} strokeWidth={2} /> : <g strokeLinejoin="round"><path d="M72 134 L100 148 L128 134 L124 142 L100 156 L76 142Z" fill="#D8302A" stroke={L} strokeWidth={2} /><path d="M94 156 L84 196 L100 162 L112 198 L106 156Z" fill="#D8302A" stroke={L} strokeWidth={2} /><circle cx={100} cy={158} r={4} fill="#A82018" stroke={L} strokeWidth={1.4} /></g>;
/** sơ mi bạc màu của Tuyên: cổ bẻ, túi ngực, tay xắn */
const SoMi: React.FC = () => <g strokeLinejoin="round"><path d="M80 128 L100 150 L120 128 L124 140 L100 160 L76 140Z" fill="#5A7A8A" stroke={L} strokeWidth={2.2} /><path d="M92 136 L100 150 L108 136" fill="#E8E2D6" stroke={L} strokeWidth={1.4} /><path d="M100 158 V262" stroke="#3A5A6A" strokeWidth={2.4} />{[172, 196, 220, 244].map((y) => <circle key={y} cx={100} cy={y} r={2.4} fill="#D8D0C0" stroke={L} strokeWidth={0.8} />)}<rect x={108} y={168} width={26} height={26} fill="none" stroke="#3A5A6A" strokeWidth={2} /></g>;
/** áo the đen cung văn: khuy tết */
const AoThe: React.FC = () => <g><path d="M100 140 V262" stroke="#14121A" strokeWidth={3} />{[160, 186, 212].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8B890" strokeWidth={3} strokeLinecap="round" />)}</g>;
/** áo len xám cũ của chị Hà năm gầy: cổ lọ, sọc đan ngang */
const AoLen: React.FC = () => <g><path d="M84 128 H116 V138 Q100 144 84 138Z" fill="#7A7A72" stroke={L} strokeWidth={2.2} />{vach(6).map((_, i) => <path key={i} d={`M58 ${160 + i * 18} Q100 ${166 + i * 18} 142 ${160 + i * 18}`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} fill="none" />)}</g>;
/** áo blouse trắng y tá: cổ, hàng khuy, túi */
const Blouse: React.FC = () => <g><path d="M100 140 V262" stroke="#C8C8C0" strokeWidth={2.4} />{[164, 192, 220].map((y) => <circle key={y} cx={100} cy={y} r={2.4} fill="#B8B8B0" />)}<rect x={108} y={176} width={26} height={24} fill="none" stroke="#C8C8C0" strokeWidth={2} /><rect x={64} y={176} width={26} height={24} fill="none" stroke="#C8C8C0" strokeWidth={2} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  bayNamAoCanh: { than: ({ back }) => (back ? null : <AoCanh />) }, bayNamAoBaBa: { than: ({ back }) => (back ? null : <AoBaBa />) },
  bayNamAoDaiHong: { than: ({ back }) => (back ? null : <AoDai vien="#E8D0A0" />) }, bayNamAoDaiNgoc: { than: ({ back }) => (back ? null : <AoDai vien="#FFFFFF" />) },
  bayNamAoXanh: { than: ({ back }) => <AoXanh back={back} /> }, bayNamKhanXanh: { dau: ({ back }) => <KhanXanh back={back} /> },
  bayNamAoMuon: { than: ({ back }) => <AoMuon back={back} /> }, bayNamKhanQuang: { than: ({ back }) => <KhanQuang back={back} /> },
  bayNamSoMi: { than: ({ back }) => (back ? null : <SoMi />) }, bayNamAoThe: { than: ({ back }) => (back ? null : <AoThe />) },
  bayNamAoLen: { than: ({ back }) => (back ? null : <AoLen />) }, bayNamBlouse: { than: ({ back }) => (back ? null : <Blouse />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-bay-nam-khong-ra-benh.py) ----------
 * CHỊ HÀ: ha40 (hôm nay, 40, khỏe, tóc búi, áo dài hồng đất) · haTa (áo hầu xanh lá giá Chầu Lục, khăn xanh) · haGay (3 năm trước: 42 cân, da vàng, áo len xám, mặt tái)
 *   · haMuon (áo hầu đỏ mượn rộng, tay gấp) · haOm (5 năm trước: tóc buông, áo len mỏng, mặt tái) · ha33 (ngày đầu: tươi, tóc dài, áo dài xanh ngọc)
 * BÀ NHỠ 60+: tóc búi muối tiêu KHÔNG khăn, áo cánh nâu đất, quần đen, dép (khác bà Mến: áo dài nâu sồng, khăn vấn) · nhoTre: 7 năm trước, tóc sẫm hơn
 * BÀ ĐOAN 65: khăn vấn đen, áo bà ba tím than · TUYÊN 35: da sạm, sơ mi bạc · BÉ NỤ: nu12 (tóc đuôi dài), nu9, nu7 (hai bím) · TÔI: áo sơ mi xám xanh
 * hau1, hau2 hầu dâng · cv cung văn · hs1–hs5 học sinh áo trắng khăn quàng · k1–k5 người đi lễ · yta */
const D = "#1F181E";
const HA_: CharacterLook = { hair: "bun", hairColor: "#1E1614", skin: DA_HA, shirt: "#B8605A", robe: "#B8605A", trim: "#E8D0A0", pants: "#F1ECE0", tap: "bayNamAoDaiHong", feet: "dep" };
export const TL: Record<string, CharacterLook> = {
  ha40: HA_,
  haTa: { ...HA_, shirt: XANH, robe: XANH, trim: KIM, pants: "#F1ECE0", tap: "bayNamAoXanh bayNamKhanXanh" },
  haGay: { hair: "bun", hairColor: "#2A2220", skin: DA_HA_GAY, shirt: "#8A8A82", pants: "#3A3A40", build: "thin", gaunt: true, tap: "bayNamAoLen", feet: "dep" },
  haMuon: { hair: "bun", hairColor: "#2A2220", skin: DA_HA_GAY, shirt: DO, robe: DO, trim: KIM, pants: "#F1ECE0", build: "thin", gaunt: true, tap: "bayNamAoMuon" },
  haOm: { hair: "long", hairColor: "#1E1614", skin: DA_HA_OM, shirt: "#6A7A8A", pants: "#3A3A40", build: "thin", tap: "bayNamAoLen", feet: "dep" },
  ha33: { hair: "long", hairColor: "#1E1614", skin: "#F2CCB0", shirt: "#7FB7C8", robe: "#7FB7C8", trim: "#FFFFFF", pants: "#F4F0E8", tap: "bayNamAoDaiNgoc", feet: "shoe" },
  nho: { hair: "greyBun", hairColor: "#A8A29A", skin: DA_NHO, shirt: "#8A6A3A", pants: "#2E2A2A", wrinkles: true, build: "thin", tap: "bayNamAoCanh", feet: "dep" },
  nhoTre: { hair: "greyBun", hairColor: "#6A645E", skin: DA_NHO, shirt: "#8A6A3A", pants: "#2E2A2A", wrinkles: true, build: "thin", tap: "bayNamAoCanh", feet: "dep" },
  doan: { hair: "greyBun", hairColor: "#D8D4CE", skin: DA_DOAN, headwear: "khanVan", hatColor: "#2A2420", shirt: "#4A3A5E", pants: "#2A2628", wrinkles: true, tap: "bayNamAoBaBa", feet: "dep" },
  tuyen: { hair: "short", hairColor: "#1E1614", skin: DA_TUYEN, shirt: "#5A7A8A", pants: "#3A3A40", stubble: "#3A3034", tap: "bayNamSoMi", feet: "dep" },
  nu12: { hair: "long", hairColor: "#1E1614", skin: DA_NU, shirt: "#F2E27D", pants: "#3B3540", feet: "shoe" },
  nu9: { hair: "haiBim", hairColor: "#1E1614", skin: DA_NU, shirt: "#E890A8", pants: "#3B3540", feet: "shoe" },
  nu7: { hair: "haiBim", hairColor: "#1E1614", skin: DA_NU, shirt: "#F2C06A", pants: "#3B3540", feet: "bare" },
  toi: { hair: "short", hairColor: "#1E1614", skin: "#DDB08C", shirt: "#5A6A7A", pants: "#2E2C30", feet: "dep" },
  hau1: { hair: "bun", hairColor: D, skin: "#E8C09C", shirt: "#8A3A5A", robe: "#8A3A5A", pants: "#F1ECE0", trim: "#E8D28A" },
  hau2: { hair: "bun", hairColor: "#3A2E2A", skin: "#DDB088", shirt: "#2E6A6A", robe: "#2E6A6A", pants: "#F1ECE0", trim: "#E8D28A" },
  cv: { hair: "short", hairColor: "#CFCBC6", skin: "#D2A078", shirt: "#2A2832", robe: "#2A2832", pants: "#F1ECE0", wrinkles: true, headwear: "khanDong", hatColor: "#1E1A24", tap: "bayNamAoThe" },
  hs1: { hair: "short", hairColor: D, skin: "#E8C09C", shirt: "#F4F2EA", pants: "#2E3A5A", tap: "bayNamKhanQuang", feet: "shoe" },
  hs2: { hair: "long", hairColor: "#2A1E18", skin: "#F0C8A8", shirt: "#F4F2EA", pants: "#2E3A5A", tap: "bayNamKhanQuang", feet: "shoe" },
  hs3: { hair: "messy", hairColor: D, skin: "#D8A880", shirt: "#F4F2EA", pants: "#2E3A5A", tap: "bayNamKhanQuang", feet: "shoe" },
  hs4: { hair: "braid", hairColor: "#1E1614", skin: "#EFC8A8", shirt: "#F4F2EA", pants: "#2E3A5A", tap: "bayNamKhanQuang", feet: "shoe" },
  hs5: { hair: "short", hairColor: "#2A2220", skin: "#E0B08A", shirt: "#F4F2EA", pants: "#2E3A5A", tap: "bayNamKhanQuang", feet: "shoe" },
  k1: { hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#9A4E6A", pants: "#3B3540", feet: "dep" },
  k2: { hair: "short", hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", pants: "#3B3540", wrinkles: true, feet: "dep" },
  k3: { hair: "greyBun", hairColor: "#BFBAB4", skin: "#D8AC88", shirt: "#6A5478", pants: "#3B3540", wrinkles: true, headwear: "khanVan", hatColor: "#3A2E2A", feet: "dep" },
  k4: { hair: "long", hairColor: "#1E1614", skin: "#EFCBAC", shirt: "#5A86A8", pants: "#3B3540", feet: "dep" },
  k5: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#B87A3A", pants: "#3B3540", feet: "dep" },
  yta: { hair: "bun", hairColor: D, skin: "#E8C09C", shirt: "#F4F1EA", pants: "#E8E4DA", tap: "bayNamBlouse", feet: "shoe" },
};
/** khăn phủ diện đỏ trùm kín đầu, rủ tới vai: vẽ ĐÈ lên đầu Roi (x, y = điểm vẽ Roi; quy: đang quỳ) */
export const KhanPhu: React.FC<{ x: number; y: number; s: number; quy?: boolean; ha?: number }> = ({ x, y, s, quy, ha = 0 }) => { const f = useCurrentFrame(), cy = y + ((quy ? 76 : 0) + 84 - 384) * s - ha; return <g transform={`translate(${x} ${cy}) scale(${s})`} strokeLinejoin="round"><path d={`M-62 -10 Q-60 -64 0 -66 Q60 -64 62 -10 Q70 50 ${84 + Math.sin(f / 30) * 2} 100 Q0 116 ${-84 - Math.sin(f / 30) * 2} 100 Q-70 50 -62 -10Z`} fill={DO} stroke={L} strokeWidth={3} /><path d="M-40 -40 Q0 -56 40 -40 M-56 30 Q0 50 56 30" stroke={DO_D} strokeWidth={3} fill="none" /><path d="M-80 96 Q0 110 80 96" stroke={KIM} strokeWidth={4} fill="none" />{[-60, -30, 0, 30, 60].map((c) => <path key={c} d={`M${c} 104 v12`} stroke={KIM} strokeWidth={3} />)}</g>; };
/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number; gapTay?: boolean }> = ({ vai, tay, gap, look, dai, gapTay }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={gapTay ? 31 : 25} /><path d={q} stroke={look.shirt} strokeWidth={gapTay ? 25 : 19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{gapTay ? <g><path d="M-44 -16 L-10 -16 V16 L-44 16Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-34 -15 V15 M-22 -15 V15" stroke={L} strokeWidth={2} /><path d="M-40 -15 V15" stroke={look.trim ?? "#FFF"} strokeWidth={4} /></g> : ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; gapTay?: boolean; moHoi?: boolean };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái · gapTay = tay áo gấp hai lần · moHoi = giọt mồ hôi thái dương */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham, gapTay, moHoi }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} gapTay={gapTay} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} gapTay={gapTay} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} /><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}</g>{tSau && T}{pSau && Ph}
      {!lung && look.hair === "long" && <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}><path d="M50 84 Q44 170 60 230 L140 230 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g>}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={!!lung} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M74 104 L72 156 H128 L126 104Z" fill={da} /><path d="M74 112 L72 156 M126 112 L128 156" stroke={L} strokeWidth={3} fill="none" /><path d="M90 112 Q92 128 88 146 M110 112 Q108 128 112 146" stroke="#000" strokeOpacity={0.22} strokeWidth={2.6} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q152 104 142 108 L134 101 L126 110 L117 102 L108 111 L100 103 L92 111 L83 102 L74 110 L66 101 L58 108 Q48 104 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[60, 50, 56, 84], [78, 40, 72, 90], [118, 34, 126, 90], [140, 46, 146, 84], [70, 44, 64, 80], [88, 36, 84, 86], [112, 36, 116, 86], [130, 44, 136, 80], [100, 32, 100, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toiMau(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toiMau(look.hairColor ?? D) ? 0.2 : 0.32} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={88} rx={24} ry={18} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M82 84 Q100 96 118 84" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} fill="none" /></g> : look.hair === "haiBim" ? <g>{[48, 152].map((c) => <g key={c}><circle cx={c} cy={70} r={14} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><circle cx={c} cy={58} r={5} fill="#E84A6A" stroke={L} strokeWidth={1.6} /></g>)}</g> : null}{look.headwear && look.headwear !== "muBaoHo" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{(look.gaunt || tham) && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {tham && <g fill="#6A4A5A" opacity={0.28}><ellipse cx={85} cy={96} rx={11} ry={4} /><ellipse cx={115} cy={96} rx={11} ry={4} /></g>}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        {look.hair === "long" ? <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={L} strokeWidth={3} /> : <Hair look={look} />}<Headwear kind={look.headwear} color={look.hatColor} />
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <path d="M78 88 Q85 93 92 88 M108 88 Q115 93 122 88" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        {moHoi && <g>{[[58, 70], [142, 76], [66, 104]].map(([mx, my], i) => <path key={i} d={`M${mx} ${my + ((f / 2 + i * 9) % 26)} q-4 -8 0 -14 q4 6 0 14Z`} fill="#D8ECF8" stroke="#8AB0C8" strokeWidth={1.2} opacity={0.85} />)}</g>}
        </g>}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
