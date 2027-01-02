import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Dịch tả lợn về xóm, thầy bán bùa dán chuồng" (bua-chuong-lon, 24/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở BuaChuongChung.tsx; bối cảnh ở BuaChuongXom/Nhan/Me/Den/Thay/Can.tsx. Khung rối Roi chép từ NhaMaNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc),
 * thêm lớp "tren" (vẽ trên nét mặt: khẩu trang, khăn đỏ phủ diện, ria). */
export const L = "#2B2233";
export const useUid = () => `buaChuong-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `buaChuong${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `buaChuong${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
export const DA_TRUC = "#C8986E", DA_NHAN = "#D8A47E", DA_LUNG = "#D6A680", DA_ME = "#D0A07A", DA_MEN = "#E0B894", DA_BONG = "#B07E58";
/** áo vàng giá Quan Đệ Tứ (vàng nghệ đậm hơn áo vàng nhạt của giá Cô) */
export const VANG_Q = "#EDB52E", VANG_Q_D = "#B07C14", VANG_Q_S = "#FFE07A";
export const XANH_TY = "#3F6FA8";

/* ---------- áo, khăn vẽ đè ---------- */
/** áo sơ mi xanh thú y: cổ bẻ, túi ngực có bút, nẹp khuy */
const AoXanh: React.FC = () => <g><path d="M82 130 L100 150 L118 130 L114 146 L100 156 L86 146Z" fill="#5A86BE" stroke={L} strokeWidth={2.2} /><path d="M100 152 V262" stroke="#2E5486" strokeWidth={2.4} />{[176, 206, 236].map((y) => <circle key={y} cx={104} cy={y} r={2.6} fill="#E8ECF2" />)}<rect x={112} y={168} width={24} height={26} fill="none" stroke="#2E5486" strokeWidth={2} /><path d="M118 160 V176" stroke="#1E1E28" strokeWidth={3.4} strokeLinecap="round" /></g>;
/** đồ bảo hộ trắng liền thân: khóa kéo, nếp nhăn ni lông */
const BaoHo: React.FC = () => <g><path d="M100 136 V262" stroke="#B8C0C8" strokeWidth={3} />{[[66, 170, 84, 210], [130, 168, 116, 214], [72, 236, 90, 250]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} Q${(a + c) / 2 + 6} ${(b + d) / 2} ${c} ${d}`} stroke="#C8D0D8" strokeWidth={2.4} fill="none" />)}</g>;
/** mũ trùm của đồ bảo hộ: vòng ôm mặt; phía sau là túi mũ trắng */
const MuTrum: React.FC<{ back: boolean }> = ({ back }) => back
  ? <path d="M44 96 Q36 20 100 16 Q164 20 156 96 Q156 132 100 138 Q44 132 44 96Z" fill="#EEF0F2" stroke={L} strokeWidth={3} />
  : <path d="M40 120 Q30 18 100 12 Q170 18 160 120 L150 128 Q154 40 100 34 Q46 40 50 128Z" fill="#EEF0F2" stroke={L} strokeWidth={3} strokeLinejoin="round" />;
/** khẩu trang y tế xanh nhạt, dây vắt tai (vẽ trên miệng) */
const KhauTrang: React.FC = () => <g strokeLinejoin="round"><path d="M70 94 Q100 88 130 94 L128 118 Q100 132 72 118Z" fill="#BFE0EA" stroke={L} strokeWidth={2.4} /><path d="M74 102 Q100 97 126 102 M74 110 Q100 106 126 110" stroke="#8AB8C8" strokeWidth={1.8} fill="none" /><path d="M70 96 L52 88 M72 116 L52 98 M130 96 L148 88 M128 116 L148 98" stroke="#E8F2F4" strokeWidth={1.8} /></g>;
/** áo the đen xanh của thầy Lừng: cổ đứng, hàng khuy chéo vàng, tràng hạt */
const AoThe: React.FC = () => <g><path d="M86 128 H114 V140 Q100 146 86 140Z" fill="#1A2030" stroke={L} strokeWidth={2.4} /><path d="M100 142 Q112 170 128 182" stroke="#0E1420" strokeWidth={3} fill="none" />{[150, 162, 174].map((y, i) => <circle key={y} cx={104 + i * 8} cy={y + i * 2} r={3} fill="#E0B860" />)}<path d="M74 140 Q100 200 126 140" stroke="#6A3A1A" strokeWidth={2} fill="none" />{vach(9).map((_, i) => { const t = i / 8; return <circle key={i} cx={74 + 52 * t} cy={140 + Math.sin(t * Math.PI) * 60} r={i === 4 ? 6 : 4.2} fill={i === 4 ? "#C83A2A" : "#8A5A2E"} stroke={L} strokeWidth={1.2} />; })}</g>;
/** khăn xếp: đen (thầy Lừng), nâu (cụ từ), vàng (giá Quan, có ngọc đỏ trước trán) */
const KhanXep: React.FC<{ c: string; d: string; ngoc?: boolean; back: boolean }> = ({ c, d, ngoc, back }) => back
  ? <g strokeLinejoin="round"><path d="M44 72 Q38 20 100 16 Q162 20 156 72 Q154 94 140 100 Q100 92 60 100 Q46 94 44 72Z" fill={c} stroke={L} strokeWidth={3} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${48 + i} ${88 - i * 13} Q100 ${74 - i * 13} ${152 - i} ${88 - i * 13}`} stroke={d} strokeWidth={3.4} fill="none" />)}<path d="M84 96 Q100 104 116 96 L112 112 Q100 116 88 112Z" fill={d} stroke={L} strokeWidth={2.4} /></g>
  : <g strokeLinejoin="round"><path d="M44 66 Q40 22 100 18 Q160 22 156 66 Q100 52 44 66Z" fill={c} stroke={L} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${46 + i * 1} ${60 - i * 10} Q100 ${42 - i * 10} ${154 - i} ${60 - i * 10}`} stroke={d} strokeWidth={3.4} fill="none" />)}{ngoc && !back && <g><circle cx={100} cy={46} r={8} fill="#C8242A" stroke={L} strokeWidth={2} /><circle cx={98} cy={44} r={2.4} fill="#FFF" opacity={0.7} /></g>}</g>;
/** áo phao cũ: đường may chần ngang, khóa kéo */
const AoPhao: React.FC<{ c?: string }> = ({ c = "#000" }) => <g>{[164, 190, 216, 242].map((y) => <path key={y} d={`M56 ${y} Q100 ${y + 6} 144 ${y}`} stroke={c} strokeOpacity={0.22} strokeWidth={3} fill="none" />)}<path d="M100 136 V262" stroke="#D8D8D8" strokeWidth={2.4} /><path d="M80 130 Q100 144 120 130 L118 142 Q100 152 82 142Z" fill="#000" opacity={0.15} /></g>;
/** khăn len quàng cổ (mẹ) */
const KhanLen: React.FC = () => <g strokeLinejoin="round"><path d="M70 128 Q100 150 130 128 L134 146 Q100 168 66 146Z" fill="#8A3A3A" stroke={L} strokeWidth={2.4} /><path d="M112 150 L118 196 L104 198 L100 154Z" fill="#8A3A3A" stroke={L} strokeWidth={2.2} />{[0, 1, 2].map((i) => <path key={i} d={`M${106 + i * 4} 196 v8`} stroke="#8A3A3A" strokeWidth={2.4} />)}</g>;
/** áo cánh có cổ (bà con) */
const AoCanh: React.FC = () => <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />;
/** áo giá Quan: vàng, vân kiên đỏ viền kim tuyến, rồng chỉ vàng sẫm, đai đỏ thả */
const AoQuan: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M60 138 Q100 178 140 138 L144 158 Q100 198 56 158Z" fill="#B8282A" stroke={L} strokeWidth={2.4} /><path d="M62 147 Q100 184 138 147" stroke={VANG_Q_S} strokeWidth={2.6} fill="none" />
  {!back && <path d="M86 132 L100 154 L114 132" stroke={VANG_Q_D} strokeWidth={3} fill="none" />}
  {!back && <path d="M70 214 Q84 196 100 206 Q116 216 130 198 M76 228 q8 -8 16 0 t16 0 t16 0" stroke={VANG_Q_D} strokeWidth={3} fill="none" />}
  <path d="M54 222 Q100 232 146 222 L146 234 Q100 244 54 234Z" fill="#B8282A" stroke={L} strokeWidth={2} />{!back && <path d="M108 234 l-4 30 M120 234 l4 28" stroke="#B8282A" strokeWidth={5} strokeLinecap="round" />}
</g>;
/** khăn đỏ phủ diện: trùm kín đầu, mặt, buông tới gối (dáng quỳ) */
const KhanDo: React.FC = () => <g strokeLinejoin="round"><path d="M100 18 Q40 22 34 110 Q28 220 20 300 Q100 322 180 300 Q172 220 166 110 Q160 22 100 18Z" fill="#B81E22" stroke={L} strokeWidth={3} /><path d="M60 60 Q50 180 44 290 M140 60 Q150 180 156 290 M100 30 Q98 170 100 306" stroke="#8A1216" strokeWidth={3} fill="none" /><path d="M24 292 Q100 312 176 292" stroke="#F2C23C" strokeWidth={5} fill="none" /></g>;
/** ria mép muối tiêu (thầy Lừng) */
const Ria: React.FC = () => <path d="M80 104 Q90 98 100 103 Q110 98 120 104 Q112 110 100 107 Q88 110 80 104Z" fill="#5A5458" stroke={L} strokeWidth={1.6} />;
/** quân phục công an (xanh lá nhạt), cầu vai, phù hiệu đỏ ở cổ */
const AoCongAn: React.FC = () => <g><path d="M84 130 L100 148 L116 130" stroke="#4A5A2E" strokeWidth={3} fill="none" /><rect x={80} y={134} width={10} height={8} fill="#C8242A" /><rect x={110} y={134} width={10} height={8} fill="#C8242A" />{[[66, 164], [110, 164]].map(([x, y]) => <rect key={x} x={x} y={y} width={24} height={22} fill="none" stroke="#4A5A2E" strokeWidth={2} />)}<path d="M54 222 H146" stroke="#3A3A2A" strokeWidth={5} /></g>;
/** mũ kê-pi công an */
const MuCongAn: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M44 58 Q40 14 100 12 Q160 14 156 58 Z" fill="#8A9A5A" stroke={L} strokeWidth={3} /><path d="M44 58 H156 V66 H44Z" fill="#3A3A2A" stroke={L} strokeWidth={2.4} />{!back && <g><path d="M50 66 Q100 82 150 66 Q140 78 100 82 Q60 78 50 66Z" fill="#1E1E1E" /><circle cx={100} cy={40} r={9} fill="#F2C23C" stroke="#C8242A" strokeWidth={3} /></g>}</g>;
/** mũ len trùm (bà con mùa rét) */
const MuLen: React.FC<{ back: boolean; c: string }> = ({ c }) => <g strokeLinejoin="round"><path d="M46 70 Q42 18 100 16 Q158 18 154 70 Q100 58 46 70Z" fill={c} stroke={L} strokeWidth={3} /><path d="M46 70 Q100 58 154 70 L154 60 Q100 48 46 60Z" fill="#000" opacity={0.18} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }>; tren?: React.FC<{ f: number }> };
const kTrong = { than: ({ back }: { back: boolean }) => (back ? null : <BaoHo />), dau: ({ back }: { back: boolean }) => <MuTrum back={back} /> };
export const LOP: Record<string, Lop> = {
  buaChuongAoXanh: { than: ({ back }) => (back ? null : <AoXanh />) },
  buaChuongBaoHo: { ...kTrong, sau: () => <path d="M44 96 Q36 20 100 16 Q164 20 156 96 Q160 132 100 140 Q40 132 44 96Z" fill="#EEF0F2" stroke={L} strokeWidth={3} /> },
  buaChuongKhauTrang: { tren: () => <KhauTrang /> },
  buaChuongAoThe: { than: ({ back }) => (back ? null : <AoThe />) },
  buaChuongKhanXep: { dau: ({ back }) => <KhanXep c="#1E2230" d="#363C50" back={back} /> },
  buaChuongKhanXepNau: { dau: ({ back }) => <KhanXep c="#5A3A22" d="#3E2614" back={back} /> },
  buaChuongKhanQuan: { dau: ({ back }) => <KhanXep c={VANG_Q} d={VANG_Q_D} ngoc back={back} /> },
  buaChuongAoPhao: { than: ({ back }) => (back ? null : <AoPhao />) },
  buaChuongKhanLen: { than: ({ back }) => (back ? null : <KhanLen />) },
  buaChuongAoCanh: { than: ({ back }) => (back ? null : <AoCanh />) },
  buaChuongAoQuan: { than: ({ back }) => <AoQuan back={back} /> },
  buaChuongKhanDo: { tren: () => <KhanDo /> },
  buaChuongRia: { tren: () => <Ria /> },
  buaChuongAoCongAn: { than: ({ back }) => (back ? null : <AoCongAn />) },
  buaChuongMuCongAn: { dau: ({ back }) => <MuCongAn back={back} /> },
  buaChuongMuLenDo: { dau: ({ back }) => <MuLen back={back} c="#8A2A2A" /> },
  buaChuongMuLenXam: { dau: ({ back }) => <MuLen back={back} c="#5A5A62" /> },
  buaChuongMuLenXanh: { dau: ({ back }) => <MuLen back={back} c="#2E4A6A" /> },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-bua-chuong-lon.py) ----------
 * TRỰC 33, thú y xã: da sạm, tóc ngắn, sơ mi xanh thú y, quần sẫm (khi tiêu hủy: đồ bảo hộ trắng, mũ trùm, khẩu trang)
 * CHỊ NHẶN 38: gầy, tóc búi, áo phao đỏ đô cũ · THẦY LỪNG 55: đậm người, ria muối tiêu, áo the đen xanh, khăn xếp đen, tràng hạt
 * MẸ ngoài 60: tóc búi muối tiêu, áo cánh nâu, khăn len đỏ sẫm · BÀ MẾN: áo dài nâu sồng, khăn vấn nâu; khi hầu: áo vàng, khăn xếp vàng (giá Quan), trùm khăn đỏ
 * BỒNG: béo, da ngăm, râu lún phún, áo phông xám · ÔNG HÀNG XÓM: gầy, tóc bạc, kính, áo len xanh xám · CỤ TỪ: áo the nâu, khăn xếp nâu
 * đội tiêu hủy t1–t3 (bảo hộ trắng) · công an, thú y huyện · bà con d1–d10 (áo phao, áo khoác, mũ len) · hai con chị Nhặn */
const D = "#1F181E";
const TRUC: CharacterLook = { hair: "short", hairColor: D, skin: DA_TRUC, shirt: XANH_TY, pants: "#34343E", tap: "buaChuongAoXanh", feet: "shoe" };
const BH = (skin: string): CharacterLook => ({ hair: "short", hairColor: D, skin, shirt: "#EEF0F2", pants: "#EEF0F2", tap: "buaChuongBaoHo buaChuongKhauTrang", feet: "shoe" });
const BAMEN: CharacterLook = { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: DA_MEN };
const QUAN: CharacterLook = { hair: "greyBun", hairColor: "#CFCAC2", skin: DA_MEN, wrinkles: true, shirt: VANG_Q, robe: VANG_Q, pants: VANG_Q, trim: "#B8282A", tap: "buaChuongAoQuan buaChuongKhanQuan", feet: "bare" };
export const TL: Record<string, CharacterLook> = {
  truc: TRUC, trucKT: { ...TRUC, tap: "buaChuongAoXanh buaChuongKhauTrang" }, trucBH: BH(DA_TRUC),
  nhan: { hair: "bun", hairColor: "#2A2024", skin: DA_NHAN, shirt: "#8A3236", pants: "#2E2A30", build: "thin", tap: "buaChuongAoPhao", feet: "dep" },
  lung: { hair: "short", hairColor: "#8A8488", skin: DA_LUNG, shirt: "#1E2434", robe: "#1E2434", trim: "#1E2434", pants: "#1E2434", wrinkles: true, build: "stout", tap: "buaChuongAoThe buaChuongKhanXep buaChuongRia", feet: "shoe" },
  me: { hair: "greyBun", hairColor: "#A8A29C", skin: DA_ME, shirt: "#6A4A36", pants: "#2E2A2E", wrinkles: true, collar: "canh", tap: "buaChuongKhanLen", feet: "dep" },
  baMen: BAMEN, quan: QUAN, quanKhan: { ...QUAN, tap: "buaChuongAoQuan buaChuongKhanDo" },
  bong: { hair: "short", hairColor: D, skin: DA_BONG, shirt: "#5E6066", pants: "#2E3A4A", build: "stout", stubble: "#3A2A20", feet: "shoe" },
  ongHX: { hair: "short", hairColor: "#C8C2BC", skin: "#CC9C78", shirt: "#4E5E6A", pants: "#3A3634", wrinkles: true, build: "thin", glasses: true, feet: "dep" },
  cuTu: { hair: "short", hairColor: "#E2DED8", skin: "#D0A27E", shirt: "#5A4030", robe: "#5A4030", trim: "#5A4030", pants: "#5A4030", wrinkles: true, build: "thin", tap: "buaChuongKhanXepNau", feet: "dep" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#2E2A3A", robe: "#2E2A3A", pants: "#F1ECE0", wrinkles: true },
  hd: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#C84A5A", robe: "#C84A5A", pants: "#F1ECE0" },
  hd2: { hair: "bun", hairColor: D, skin: "#E8BE9A", shirt: "#3A6A8A", robe: "#3A6A8A", pants: "#F1ECE0" },
  buCu: { hair: "greyBun", hairColor: "#C6C0BA", skin: "#D2A47E", shirt: "#4A3A5A", pants: "#2A2630", wrinkles: true, build: "thin", collar: "canh", feet: "dep" },
  t1: BH("#C08A62"), t2: BH("#D2A27C"), t3: BH("#B8845E"),
  ca: { hair: "short", hairColor: D, skin: "#C8966E", shirt: "#A8B470", pants: "#4A5A34", tap: "buaChuongAoCongAn buaChuongMuCongAn", feet: "shoe" },
  ty: { hair: "short", hairColor: D, skin: "#D2A27C", shirt: "#5A86BE", pants: "#34343E", tap: "buaChuongAoXanh buaChuongKhauTrang", feet: "shoe" },
  con1: { hair: "short", hairColor: D, skin: "#E2B48E", shirt: "#E8C23A", pants: "#3A4A6A", feet: "dep" },
  con2: { hair: "haiBim", hairColor: D, skin: "#EAC09A", shirt: "#E87A8A", pants: "#4A3A5A", feet: "dep" },
  d1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: "#3A5A3A", pants: "#3A3438", tap: "buaChuongAoPhao" },
  d2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#6A4A8A", pants: "#33303A", tap: "buaChuongAoPhao buaChuongMuLenDo" },
  d3: { hair: "greyBun", hairColor: "#C6C2BC", skin: "#D8AC88", shirt: "#7A5A3A", pants: "#33303A", wrinkles: true, collar: "canh", tap: "buaChuongAoCanh" },
  d4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#4A4A54", pants: "#4A443C", wrinkles: true, tap: "buaChuongMuLenXam" },
  d5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#B85A3A", pants: "#4A4A5A", tap: "buaChuongAoPhao" },
  d6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#2E4A6A", pants: "#33303A" },
  d7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#3A6A6A", pants: "#5A3A4A", build: "stout", tap: "buaChuongAoPhao buaChuongMuLenXanh" },
  d8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#6A5A48", pants: "#33303A", wrinkles: true, glasses: true },
  d9: { hair: "bun", hairColor: D, skin: "#E0B490", shirt: "#8A6A2A", pants: "#2E2A30", tap: "buaChuongAoPhao" },
  d10: { hair: "short", hairColor: D, skin: "#B8845E", shirt: "#5A3A3A", pants: "#3A3438", tap: "buaChuongMuLenXam" },
};
export const KH = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "d10"];
/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái (thức trắng) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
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
        {!lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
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
        </g>}
        {mon.map((m, i) => (m.tren && (!lung || m === LOP.buaChuongKhanDo) ? <m.tren key={i} f={f} /> : null))}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
