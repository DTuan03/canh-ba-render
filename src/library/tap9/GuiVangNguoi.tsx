import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { RongTheu } from "../TrangPhucQuanTranh";
import type { DoTap } from "./kieu";

/* Tập "Bà tôi gửi vàng lên ban cho Bà Chúa Kho giữ" (24/12/2026): NGƯỜI, áo mũ. Đồ vật ở GuiVangChung.tsx.
 * xem DÀN VAI cuối file. */
export const L = "#2B2233";
export const useUid = () => `guiVang-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `guiVang${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn, giận: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
/** guiVangMieng<n>: đè miệng nghiêm lên nhân vật trong story ở cảnh n */
export const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`guiVangMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- màu ---------- */
/** áo giá Ông Hoàng Cả của cô Huyên: ĐỎ SON, rồng thêu kim tuyến vàng, viền vàng; khăn xếp đỏ thắt lét đỏ thẫm (docs/DINH-HUONG-KENH.md mục 4) */
export const DO_ONG = "#C21E24", DO_ONG_D = "#7E0E14", KIM = "#F2C84A";
export const AO_TOI = "#5E7A62", AO_BO = "#6E6252", AO_HUYEN = "#7A3A5E", AO_UAN = "#6A4A30", AO_NHUAN = "#56657E", AO_KIEM = "#E8E0CC";
export const DA_TOI = "#E2B892", DA_BO = "#C99A72", DA_HUYEN = "#E6BE9C", DA_UAN = "#DCAE88", DA_NHUAN = "#D8AE8C", DA_KIEM = "#C4926A";

/* ---------- áo, khăn ---------- */
/** khăn xếp: vành cuộn nhiều lớp, chữ nhân trước trán. c = màu khăn */
export const KhanXep: React.FC<{ c: string; d: string; s?: string }> = ({ c, d, s }) => (
  <g strokeLinejoin="round">
    <path d="M44 80 Q36 26 100 14 Q164 26 156 80 Q100 62 44 80Z" fill={c} stroke={L} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${47 + i * 4} ${70 - i * 12} Q100 ${52 - i * 11} ${153 - i * 4} ${70 - i * 12}`} stroke={d} strokeWidth={3} fill="none" />)}
    <path d="M72 74 L100 30 L128 74" stroke={s ?? d} strokeWidth={4} fill="none" />
    <path d="M45 78 Q100 60 155 78" stroke={s ?? d} strokeWidth={4} fill="none" />
  </g>
);
/** áo giá Ông Hoàng Cả: đỏ son, cổ giao lĩnh viền vàng, đai đỏ thẫm, rồng thêu vàng hai vạt. quy: vạt ngắn (ngồi) */
const AoOng: React.FC<{ quy?: boolean; uot?: boolean }> = ({ quy, uot }) => { const h = quy ? 300 : 362; return <g strokeLinejoin="round">
  <path d="M74 130 L100 176 L126 130" stroke={L} strokeWidth={13} fill="none" /><path d="M74 130 L100 176 L126 130" stroke={KIM} strokeWidth={8} fill="none" /><path d="M84 130 L100 158 L116 130Z" fill="#F4F0E4" stroke={L} strokeWidth={2} />
  <path d="M52 206 H148 V226 H52Z" fill={DO_ONG_D} stroke={L} strokeWidth={2.4} />{[70, 100, 130].map((x) => <circle key={x} cx={x} cy={216} r={5} fill={KIM} stroke={L} strokeWidth={1} />)}
  <g transform={`translate(72 ${quy ? 262 : 290})`}><RongTheu s={0.34} /></g><g transform={`translate(128 ${quy ? 262 : 300})`}><RongTheu s={0.34} flip /></g>
  <path d={`M44 ${h - 14} Q100 ${h - 2} 156 ${h - 14}`} stroke={KIM} strokeWidth={5} fill="none" /><path d={`M46 ${h - 24} q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0`} stroke="#F6D88A" strokeWidth={3} fill="none" />
  {uot && <g fill="#5A0A0E" opacity={0.4}><path d="M60 140 Q100 170 140 140 L146 200 Q100 230 54 200Z" /><ellipse cx={78} cy={250} rx={18} ry={30} /></g>}</g>; };
/** áo the nâu của thầy Uẩn: cổ đứng, khuy tết vàng, chuỗi hạt gỗ */
const AoThe: React.FC<{ c?: string }> = ({ c = "#4A3220" }) => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill={c} stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke={c} strokeWidth={3} />{[168, 196, 224].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#D8B070" strokeWidth={4} strokeLinecap="round" />)}</g>;
const Chuoi: React.FC = () => <g>{vach(13).map((_, i) => { const a = Math.PI * (0.12 + (i / 12) * 0.76); return <circle key={i} cx={100 + Math.cos(a) * 34} cy={128 + Math.sin(a) * 44} r={4.2} fill="#7A3A1A" stroke={L} strokeWidth={1.2} />; })}</g>;
/** tạp dề da thợ vàng ông Kiêm, kính lúp kẹp trán */
const TapDeDa: React.FC = () => <g strokeLinejoin="round"><path d="M80 134 Q100 150 120 134" stroke="#5A3A22" strokeWidth={4} fill="none" /><path d="M64 176 H136 L142 262 H58Z" fill="#8A5A36" stroke={L} strokeWidth={2.6} /><path d="M78 206 H122 V230 H78Z" fill="none" stroke="#5A3A22" strokeWidth={2.4} />{[[70, 250], [128, 244]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill="#2A1A10" opacity={0.6} />)}</g>;
/** khăn vấn nâu của bà Mến (Roi không tự vẽ headwear) */
const KhanVan: React.FC<{ c?: string; d?: string }> = ({ c = "#5A3A22", d = "#3E2614" }) => <g strokeLinejoin="round"><path d="M46 70 Q44 30 100 26 Q156 30 154 70 Q100 52 46 70Z" fill={c} stroke={L} strokeWidth={3} /><path d="M50 58 Q100 36 150 58 M48 46 Q100 26 152 46" stroke={d} strokeWidth={4} fill="none" /></g>;
const KinhLup: React.FC = () => <g><path d="M52 58 Q100 40 148 58" stroke="#2A2A30" strokeWidth={5} fill="none" /><rect x={110} y={56} width={22} height={18} rx={4} fill="#3A3A44" stroke={L} strokeWidth={2} /><circle cx={121} cy={80} r={11} fill="#BFE0F0" stroke={L} strokeWidth={2.4} opacity={0.85} /></g>;
/** áo sô trắng, khăn tang (đám tang) */
const AoSo: React.FC = () => <g><path d="M78 130 L100 160 L122 130" stroke="#D8D2C2" strokeWidth={5} fill="none" /><path d="M54 212 H146" stroke="#C8C0AE" strokeWidth={6} /><path d="M70 214 q-4 20 -2 40 M130 214 q4 20 2 40" stroke="#C8C0AE" strokeWidth={3} fill="none" /></g>;
const KhanTang: React.FC = () => <g strokeLinejoin="round"><path d="M48 70 Q100 50 152 70 L150 84 Q100 66 50 84Z" fill="#F2EEE2" stroke={L} strokeWidth={2.6} /><path d="M150 76 q14 30 4 64 l-10 -4 q8 -30 -2 -56Z" fill="#F2EEE2" stroke={L} strokeWidth={2.4} /></g>;
/** áo cánh bà Nhuận: cúc vải, túi */
const AoCanh: React.FC = () => <g><path d="M86 132 Q100 140 114 132" stroke="#3E4A60" strokeWidth={4} fill="none" />{[160, 188, 216, 244].map((y) => <circle key={y} cx={104} cy={y} r={3.4} fill="#E8E2D2" stroke={L} strokeWidth={1} />)}<path d="M66 214 H90 V238 H66Z" fill="none" stroke="#3E4A60" strokeWidth={2.4} /></g>;
/** khăn mỏ quạ đen của bà Nhuận (bà cụ Bắc Bộ) */
const KhanMoQua: React.FC = () => <g strokeLinejoin="round"><path d="M46 76 Q40 24 100 16 Q160 24 154 76 Q130 64 100 64 Q70 64 46 76Z" fill="#26222A" stroke={L} strokeWidth={3} /><path d="M100 16 L92 2 L108 2Z" fill="#26222A" stroke={L} strokeWidth={2.4} /><path d="M52 60 Q100 44 148 60" stroke="#3E3844" strokeWidth={3} fill="none" /></g>;
const QuanPhuc: React.FC = () => <g><path d="M80 130 L100 150 L120 130" stroke="#3A4A22" strokeWidth={5} fill="none" /><rect x={64} y={166} width={22} height={18} fill="none" stroke="#3A4A22" strokeWidth={2.4} /><rect x={114} y={166} width={22} height={18} fill="none" stroke="#3A4A22" strokeWidth={2.4} /><path d="M54 226 H146" stroke="#4A3A20" strokeWidth={8} /><rect x={92} y={220} width={16} height={12} fill="#E8C050" /><path d="M58 140 l12 -4 M142 140 l-12 -4" stroke="#C82020" strokeWidth={5} /></g>;
const AoTrang: React.FC = () => <g><path d="M80 130 L100 156 L120 130" stroke="#C8CCD4" strokeWidth={4} fill="none" /><path d="M100 156 V262" stroke="#C8CCD4" strokeWidth={2.4} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  guiVangAoOng: { than: ({ back }) => (back ? null : <AoOng />) }, guiVangAoOngQuy: { than: ({ back }) => (back ? null : <AoOng quy />) }, guiVangAoOngUot: { than: ({ back }) => (back ? null : <AoOng quy uot />) },
  guiVangKhanOng: { dau: () => <KhanXep c={DO_ONG} d={DO_ONG_D} s={KIM} /> },
  guiVangKhanUan: { dau: () => <KhanXep c="#2E2420" d="#4E4038" /> },
  guiVangAoThe: { than: ({ back }) => (back ? null : <g><AoThe /><Chuoi /></g>) },
  guiVangTapDe: { than: ({ back }) => (back ? null : <TapDeDa />) }, guiVangKinh: { dau: ({ back }) => (back ? null : <KinhLup />) },
  guiVangAoSo: { than: ({ back }) => (back ? null : <AoSo />) }, guiVangKhanTang: { dau: () => <KhanTang /> },
  guiVangKhanMen: { dau: () => <KhanVan /> }, guiVangKhanCu: { dau: () => <KhanVan c="#2A2220" d="#141012" /> },
  guiVangAoCanh: { than: ({ back }) => (back ? null : <AoCanh />) }, guiVangMoQua: { dau: () => <KhanMoQua /> },
  guiVangQuanPhuc: { than: ({ back }) => (back ? null : <QuanPhuc />) }, guiVangAoTrang: { than: ({ back }) => (back ? null : <AoTrang />) },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-gui-vang-ba-chua-kho.py, script đọc thẳng TL) ----------
 * TÔI (cháu nội, ~25): tóc rối, áo khoác xanh rêu · BỐ (ông Thành 58): tóc muối tiêu, da sạm, áo sơ mi nâu xám, râu lún phún
 * CÔ HUYÊN 52: tóc búi, áo len màu mận · giá Ông Hoàng Cả: áo đỏ son thêu rồng vàng, khăn xếp đỏ
 * THẦY UẨN 60: người đậm, áo the nâu, khăn xếp nâu đen, chuỗi hạt · BÀ NHUẬN 80: gầy, tóc bạc, khăn mỏ quạ đen, áo cánh chàm
 * ÔNG KIÊM 80: hói, gầy, kính lúp kẹp trán, tạp dề da · BÀ MẾN: chuẩn của kênh */
const D = "#1F181E";
const TOI: CharacterLook = { hair: "messy", hairColor: D, skin: DA_TOI, shirt: AO_TOI, pants: "#34343E" };
const BO: CharacterLook = { hair: "short", hairColor: "#4E4A4C", skin: DA_BO, shirt: AO_BO, pants: "#2E2C30", collar: "soMi", wrinkles: true, stubble: "#5A5250" };
const HUYEN: CharacterLook = { hair: "bun", hairColor: "#2A1E22", skin: DA_HUYEN, shirt: AO_HUYEN, pants: "#2E2A34", collar: "len" };
const ONG: CharacterLook = { ...HUYEN, shirt: DO_ONG, robe: DO_ONG, trim: KIM, pants: DO_ONG_D, collar: undefined, tap: "guiVangAoOngQuy guiVangKhanOng" };
const UAN: CharacterLook = { hair: "short", hairColor: "#4A4446", skin: DA_UAN, shirt: AO_UAN, robe: AO_UAN, pants: "#2A2220", build: "stout", wrinkles: true, tap: "guiVangAoThe guiVangKhanUan" };
const NHUAN: CharacterLook = { hair: "greyBun", hairColor: "#E4E0DA", skin: DA_NHUAN, shirt: AO_NHUAN, pants: "#2A2830", wrinkles: true, build: "thin", tap: "guiVangAoCanh guiVangMoQua" };
export const TL: Record<string, CharacterLook> = {
  toi: TOI, toiTang: { ...TOI, shirt: "#F0ECE0", tap: "guiVangAoSo guiVangKhanTang" },
  bo: BO, boTang: { ...BO, shirt: "#F0ECE0", tap: "guiVangAoSo guiVangKhanTang" },
  huyen: HUYEN, huyenTrang: { ...HUYEN, shirt: "#F2EEE4", robe: "#F2EEE4", trim: "#C82A2A", pants: "#F2EEE4", collar: undefined, tap: "guiVangKhanCu" }, huyenOng: ONG, huyenUot: { ...ONG, tap: "guiVangAoOngUot guiVangKhanOng" }, huyenTang: { ...HUYEN, shirt: "#F0ECE0", tap: "guiVangAoSo guiVangKhanTang" },
  namOng: { ...ONG, hair: "short", hairColor: D, skin: "#D8A47C" },
  uan: UAN, uanGia: { ...UAN, hairColor: "#C8C4C0", shirt: "#4A3A30", robe: "#4A3A30", gaunt: true, tap: "guiVangAoThe" },
  nhuan: NHUAN, nhuanTre: { hair: "bun", hairColor: "#1E1A1E", skin: "#E0B690", shirt: "#4E6A5A", pants: "#2A2E30", collar: "canh" },
  kiem: { hair: "bald", hairColor: "#C8C4C0", skin: DA_KIEM, shirt: AO_KIEM, pants: "#3A3430", wrinkles: true, build: "thin", tap: "guiVangTapDe guiVangKinh" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: "#E0B894", tap: "guiVangKhanMen" },
  cu: { hair: "greyBun", hairColor: "#D8D4CE", skin: "#D0A480", shirt: "#5A4632", pants: "#2E2A2A", wrinkles: true, build: "thin", tap: "guiVangKhanCu" },
  conCu: { hair: "short", hairColor: D, skin: "#D4A07A", shirt: "#F0ECE0", pants: "#2E2C30", tap: "guiVangAoSo guiVangKhanTang" },
  cv: { hair: "short", hairColor: "#9A949A", skin: "#D0A07A", shirt: "#2E2A36", robe: "#2E2A36", pants: "#E8E4D8", wrinkles: true, tap: "guiVangAoThe guiVangKhanUan" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#E8DCC0", robe: "#E8DCC0", trim: "#C82A2A", pants: "#E8DCC0" },
  hd2: { hair: "bun", hairColor: "#3A2A24", skin: "#E4BC98", shirt: "#E8DCC0", robe: "#E8DCC0", trim: "#C82A2A", pants: "#E8DCC0" },
  ca1: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#6A7A3E", pants: "#3A4428", tap: "guiVangQuanPhuc" },
  no1: { hair: "short", hairColor: D, skin: "#C8946C", shirt: "#26262C", pants: "#2A3040", build: "stout" }, no2: { hair: "messy", hairColor: D, skin: "#D8A47C", shirt: "#3A3A44", pants: "#2A2A30", stubble: "#3A3030" },
  mua: { hair: "short", hairColor: D, skin: "#E0B48E", shirt: "#F2F2EE", pants: "#2E3040", collar: "soMi", tap: "guiVangAoTrang" },
  k1: { hair: "short", hairColor: D, skin: "#CE9C74", shirt: "#6A8A3E", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#3A8AA8", pants: "#33303A" }, k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#B05A6A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#E8D2A0", pants: "#4A443C", wrinkles: true, collar: "canh" },
  k5: { hair: "bun", hairColor: "#4A2A20", skin: "#F2D2B4", shirt: "#E8A87A", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#8A5A3A", pants: "#33303A" }, k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#5A8A6A", pants: "#5A3A4A" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#7A6A9A", pants: "#33303A", wrinkles: true, glasses: true },
  k9: { hair: "short", hairColor: D, skin: "#D8A47C", shirt: "#4A5A7A", pants: "#2E2C30", collar: "soMi" }, k10: { hair: "bun", hairColor: "#2A1E22", skin: "#E8C0A0", shirt: "#C8B05A", pants: "#3A3438" }, k11: { hair: "messy", hairColor: "#3A3436", skin: "#CC9670", shirt: "#9A4A3A", pants: "#2E2E36" },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8", "k9", "k10", "k11"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; them?: Partial<CharacterLook> };
/** gáy người quay lưng, vẽ đè lên đầu Character (hệ tọa độ 0 0 200 400, tâm đầu 100,84 r50): hai tai, gáy da, chân tóc, sợi tóc.
 * Không có thì đầu quay lưng chỉ là một khối tròn trơn (lỗi người làm kênh đã nhắc). */
const NGOI = ["kneel", "sit"];
const GayDau: React.FC<{ look: CharacterLook; p: string }> = ({ look, p }) => {
  const dy = NGOI.includes(p) ? 76 : 0, da = look.skin ?? "#F3D7BE", khan = !!look.headwear;
  return (
    <svg viewBox="0 0 200 400" width="100%" height="100%" overflow="visible">
      <g transform={`translate(0 ${dy})`} strokeLinecap="round" strokeLinejoin="round">
        {/* tai hai bên */}
        {[[49, -1], [151, 1]].map(([x, k]) => <g key={x}><ellipse cx={x} cy={92} rx={9} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${x - 3 * k} 84 q${5 * k} 7 0 15`} stroke={L} strokeWidth={2} fill="none" opacity={0.5} /></g>)}
        {/* gáy: da cổ lộ dưới chân tóc */}
        <path d="M86 126 Q100 131 114 126 L112 140 H88Z" fill={da} stroke={L} strokeWidth={3} />
        {!khan && <g fill="none" stroke="#000" opacity={0.28} strokeWidth={3}>
          {/* xoáy tóc trên đỉnh và sợi tóc chảy xuống gáy */}
          <path d="M100 60 q8 -6 4 -12 q-6 -4 -10 2" />
          {[-30, -15, 0, 15, 30].map((d) => <path key={d} d={`M${100 + d * 0.3} 58 Q${100 + d * 1.2} 80 ${100 + d * 1.25} 112`} />)}
        </g>}
        {!khan && <path d="M100 60 q8 -6 4 -12" stroke="#FFFFFF" opacity={0.25} strokeWidth={4} fill="none" />}
      </g>
    </svg>
  );
};
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, them }) => {
  const look = { ...TL[who], ...them };
  return (
    <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={look} expression={e} pose={p} flip={flip} back={back} seed={seed} />{back && <GayDau look={look} p={p} />}</svg>
  );
};

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; chiTay?: boolean; lat?: boolean };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~350; đầu ở (x, y − 300·s), quỳ thì (x, y − 224·s). t/p = điểm bàn tay bên trái/phải KHUNG (tọa độ khung) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, them, khongT, khongP, mieng, chiTay }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1, mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g><ellipse cx={100} cy={384} rx={quy ? 66 : 54} ry={8} fill="#000" opacity={0.2} />{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{[73, 127].map((c) => <circle key={c} cx={c + nhin * 0.5} cy={102} r={9} fill="#E9A3A0" opacity={0.42} />)}
        <Hair look={look} />{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
      </g>
      </g>}{!tSau && T}{!pSau && Ph}
    </g>
  );
};
