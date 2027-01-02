import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Đền quyên tám trăm triệu cứu lũ" (23/12/2026): NGƯỜI, áo mũ, đồ cầm tay. Đồ vật, bối cảnh ở QuyenTienChung.tsx.
 * LỘC: gầy, da sạm, tóc húi cua, ÁO PHÔNG XÁM XANH BẠC MÀU có vết sờn vai; đêm tiệc mặc ÁO ĐỎ in chữ "ĐOÀN CỨU TRỢ".
 * ÔNG HÀM: 60 tuổi, tóc bạc chải ngược, sơ mi trắng cộc tay, túi ngực cài bút, đeo kính lão.
 * CÔ NHUNG: 45 tuổi, thủ nhang: áo dài lam xám, tóc búi. Hầu giá Quan Đệ Tam: áo trắng thêu sóng bạc, khăn trắng (khăn xếp), tay không.
 * ANH BÍNH: áo vest xám than, cà vạt đỏ rượu, bụng hơi phệ. */
const L = "#2B2233";
export const useUid = () => `quyenTien-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const DA_LOC = "#B98258", DA_HAM = "#E2B48E", DA_NHUNG = "#EEC6A2", DA_BINH = "#E8BC96";

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `quyenTien${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`quyenTienMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- áo ---------- */
/** áo phông bạc màu của Lộc: mảng bạc vai, đường sờn cổ, vết dầu mờ ở vạt */
const AoLoc: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M60 140 Q74 134 88 140 L84 156 Q72 152 60 156Z M140 140 Q126 134 112 140 L116 156 Q128 152 140 156Z" fill="#B8C4C8" opacity={0.5} />{!back && <g><path d="M84 132 Q100 148 116 132" stroke="#6E7E86" strokeWidth={4} fill="none" strokeDasharray="5 3" /><ellipse cx={122} cy={236} rx={10} ry={6} fill="#3A3E44" opacity={0.35} /><ellipse cx={80} cy={212} rx={6} ry={4} fill="#3A3E44" opacity={0.25} /></g>}</g>;
/** áo phông đỏ in chữ ĐOÀN CỨU TRỢ (mới tinh, nếp gấp còn hằn) */
const AoDo: React.FC<{ back: boolean }> = ({ back }) => back ? <path d="M60 180 H140 M60 210 H140" stroke="#C81E1E" strokeWidth={3} opacity={0.5} /> : <g><path d="M84 132 Q100 146 116 132" stroke="#F4E2C8" strokeWidth={4} fill="none" /><rect x={66} y={170} width={68} height={34} rx={4} fill="#F8E8C8" stroke={L} strokeWidth={2} /><text x={100} y={184} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={11} fill="#B8141A" textAnchor="middle" textLength={60} lengthAdjust="spacingAndGlyphs">ĐOÀN</text><text x={100} y={199} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={11} fill="#B8141A" textAnchor="middle" textLength={60} lengthAdjust="spacingAndGlyphs">CỨU TRỢ</text><path d="M60 222 H140 M100 140 V168" stroke="#A8181A" strokeWidth={1.6} opacity={0.5} /></g>;
/** sơ mi trắng cộc tay ông Hàm: túi ngực cài bút, cúc, cổ bẻ */
const AoHam: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M86 130 L100 150 L114 130" fill="#F7F5F0" stroke={L} strokeWidth={2.4} /><path d="M100 150 V262" stroke="#CFCAC0" strokeWidth={2.4} />{[170, 196, 222, 246].map((y) => <circle key={y} cx={102} cy={y} r={2.8} fill="#FFF" stroke={L} strokeWidth={1.3} />)}<path d="M112 164 H134 V186 H112Z" fill="none" stroke="#CFCAC0" strokeWidth={2.2} /><path d="M118 156 V176 M126 158 V174" stroke="#1E3E9A" strokeWidth={3.2} strokeLinecap="round" /><path d="M126 158 V164" stroke="#C81E1E" strokeWidth={3.2} strokeLinecap="round" /></g>;
/** vest xám than, cà vạt đỏ rượu */
const Vest: React.FC<{ back: boolean }> = ({ back }) => back ? <path d="M100 140 V262" stroke="#26262E" strokeWidth={2} /> : <g strokeLinejoin="round"><path d="M86 132 L100 200 L114 132Z" fill="#F4F2EE" stroke={L} strokeWidth={2} /><path d="M96 140 L100 136 L104 140 L102 200 L100 206 L98 200Z" fill="#7A1A2A" stroke={L} strokeWidth={1.6} /><path d="M80 134 L100 214 L62 178 L72 150Z M120 134 L100 214 L138 178 L128 150Z" fill="#3E3E48" stroke={L} strokeWidth={2.4} />{[226, 246].map((y) => <circle key={y} cx={104} cy={y} r={3.4} fill="#1A1A20" />)}<path d="M118 190 H138" stroke="#26262E" strokeWidth={3} /><path d="M122 182 l6 -6 l6 6" fill="#F4F2EE" stroke={L} strokeWidth={1.2} /></g>;
/** áo hầu giá Quan Đệ Tam: trắng, thêu sóng nước bạc ở vạt và ngực */
const AoQuan: React.FC<{ back: boolean }> = ({ back }) => <g fill="none" stroke="#B8C8D8" strokeWidth={2.6} strokeLinecap="round">{[176, 198].map((y) => <path key={y} d={`M64 ${y} q9 -8 18 0 q9 8 18 0 q9 -8 18 0 q9 8 18 0`} />)}{!back && <path d="M86 140 q14 22 28 0" stroke="#D8E4EE" strokeWidth={3} />}<path d="M62 250 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0" /></g>;
/** áo ba lỗ đen, hình xăm hai vai và ngực (người app vay) */
const AoXam: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M56 138 Q66 134 76 140 L74 196 Q62 190 56 182Z M144 138 Q134 134 124 140 L126 196 Q138 190 144 182Z" fill={DA_XAM} stroke={L} strokeWidth={2.4} /><path d="M60 150 q8 10 2 20 q8 6 4 16 M140 150 q-8 10 -2 20 q-8 6 -4 16" stroke="#2E4A6A" strokeWidth={3} fill="none" />{!back && <path d="M86 134 q14 10 28 0 q-4 18 -14 24 q-10 -6 -14 -24Z" fill="none" stroke="#2E4A6A" strokeWidth={2.4} />}</g>;
const DA_XAM = "#C48A60";
/** khăn trắng giá Quan (khăn xếp nhiều nếp, viền bạc) */
const KhanQuan: React.FC<{ back: boolean }> = () => <g strokeLinejoin="round"><path d="M46 70 Q48 26 100 22 Q152 26 154 70 Q100 54 46 70Z" fill="#F6F6F2" stroke={L} strokeWidth={3} />{[34, 44, 54].map((y) => <path key={y} d={`M${56 - (y - 34) * 0.3} ${y + 14} Q100 ${y - 4} ${144 + (y - 34) * 0.3} ${y + 14}`} stroke="#C8D0DA" strokeWidth={2.4} fill="none" />)}<path d="M48 70 Q100 52 152 70" stroke="#A8B8C8" strokeWidth={4} fill="none" /><circle cx={100} cy={40} r={5} fill="#D8E8F4" stroke={L} strokeWidth={1.6} /></g>;
/** kính lão gọng mảnh */
const KinhLao: React.FC = () => <g fill="none" stroke="#5A4A3A" strokeWidth={2.4}><rect x={72} y={80} width={24} height={15} rx={5} /><rect x={104} y={80} width={24} height={15} rx={5} /><path d="M96 86 Q100 82 104 86 M72 84 L54 80 M128 84 L146 80" /></g>;

/* ---------- đồ cầm tay (gốc = bàn tay) ---------- */
/** bó huệ trắng: kieu = tuoi | heo | nua (nửa bó tươi lại) */
export const BoHue: React.FC<{ kieu: "tuoi" | "heo" | "nua"; s?: number }> = ({ kieu, s = 1 }) => { const canh = [-30, -15, 0, 15, 30, -22, 22]; return <g transform={`scale(${s})`} strokeLinejoin="round">{canh.map((a, i) => { const heo = kieu === "heo" || (kieu === "nua" && i % 2 === 0), dx = heo ? a * 1.8 + (a < 0 ? -18 : 18) : a * 1.1, dy = heo ? -60 - Math.abs(a) * 0.5 : -110 - (i > 4 ? -16 : 0), cx = (dx) * 0.5; return <g key={i}><path d={`M0 0 Q${cx} ${dy * 0.6} ${dx} ${dy}`} stroke={heo ? "#7A8A4A" : "#3E8A3A"} strokeWidth={4} fill="none" />{heo ? <path d={`M${dx} ${dy} q${a < 0 ? -8 : 8} 10 ${a < 0 ? -4 : 4} 22 q${a < 0 ? 6 : -6} -4 ${a < 0 ? 10 : -10} -12Z`} fill="#D8CFA8" stroke={L} strokeWidth={2} /> : <g transform={`translate(${dx} ${dy})`}>{[0, 72, 144, 216, 288].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 0 Q-5 -10 0 -16 Q5 -10 0 0Z" fill="#FFFFFF" stroke={L} strokeWidth={1.6} />)}<circle r={2.4} fill="#E8D86A" /></g>}</g>; })}<path d="M-10 -4 L10 -4 L6 26 L-6 26Z" fill="#E8E2D0" stroke={L} strokeWidth={2} /><path d="M-8 6 H8" stroke="#C83A2A" strokeWidth={3} /></g>; };
/** điện thoại livestream: màn sáng, chấm đỏ TRỰC TIẾP */
const DtLive: React.FC<{ f: number }> = ({ f }) => <g transform="translate(-6 -64) rotate(-6)"><rect x={-18} y={-20} width={36} height={66} rx={6} fill="#16181E" stroke={L} strokeWidth={2.4} /><rect x={-14} y={-14} width={28} height={52} rx={2} fill="#C8DCF4" /><circle cx={-8} cy={-8} r={3} fill={f % 30 < 18 ? "#FF2A2A" : "#7A1A1A"} /><path d="M-10 20 H10 M-10 26 H6 M-10 32 H8" stroke="#5A7AA8" strokeWidth={2} /><circle cx={0} cy={6} r={60} fill="#C8DCF4" opacity={0.08} /></g>;
/** giẻ lau xanh */
const Gie: React.FC<{ f: number }> = ({ f }) => <g transform={`rotate(${Math.sin(f / 5) * 10})`}><path d="M-16 -18 Q0 -26 16 -16 L18 10 Q0 18 -18 8Z" fill="#4A8AC8" stroke={L} strokeWidth={2.4} /><path d="M-10 -8 H10 M-12 2 H10" stroke="#2A5A8A" strokeWidth={1.6} /></g>;
/** đèn pin: chùm sáng chéo xuống */
const DenPin: React.FC<{ f: number }> = ({ f }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFF6C8" stopOpacity={0.7} /><stop offset="100%" stopColor="#FFF6C8" stopOpacity={0} /></linearGradient></defs><path d={`M14 6 L280 ${60 + Math.sin(f / 20) * 14} L280 ${150 + Math.sin(f / 20) * 14} L14 18Z`} fill={`url(#${id})`} /><rect x={-14} y={2} width={30} height={14} rx={4} fill="#2A2A30" stroke={L} strokeWidth={2.4} /><rect x={14} y={0} width={6} height={18} rx={2} fill="#C8D0DC" stroke={L} strokeWidth={2} /></g>; };
/** miếng bìa thùng mì gấp tư, sờn mép */
const BiaTay: React.FC = () => <g transform="translate(-4 -36) rotate(-8)"><path d="M-26 -22 L24 -24 L26 22 L-24 24Z" fill="#C89A5A" stroke={L} strokeWidth={2.4} /><path d="M0 -24 V24 M-26 0 H26" stroke="#9A6A3A" strokeWidth={1.6} /><path d="M-20 -14 H-4 M-20 -8 H-6 M6 10 H20" stroke="#2A3A6A" strokeWidth={1.6} /><circle cx={14} cy={14} r={6} fill="none" stroke="#C81E1E" strokeWidth={2} /></g>;
/** gói lộc giấy đỏ */
const GoiLoc: React.FC = () => <g transform="translate(0 -14)"><rect x={-16} y={-14} width={32} height={26} rx={3} fill="#D02A22" stroke={L} strokeWidth={2.4} /><path d="M-16 -4 H16" stroke="#F2C84A" strokeWidth={3} /><path d="M-6 -14 Q0 -22 6 -14" stroke="#F2C84A" strokeWidth={2.4} fill="none" /></g>;
/** túi nilon trắng (say xe) */
const TuiNilon: React.FC<{ f: number }> = ({ f }) => <g transform={`translate(0 -10) rotate(${Math.sin(f / 9) * 3})`}><path d="M-22 -30 Q-26 10 -18 30 Q0 38 18 30 Q26 10 22 -30 Q10 -24 8 -38 Q0 -30 -8 -38 Q-10 -24 -22 -30Z" fill="#F4F6F8" stroke={L} strokeWidth={2.4} opacity={0.92} /><path d="M-12 -4 Q0 4 12 -4" stroke="#C8CCD4" strokeWidth={1.6} fill="none" /></g>;
/** thùng mì ôm trên tay (dáng hold) */
const ThungTay: React.FC = () => <g transform="translate(0 -30)"><rect x={-40} y={-30} width={80} height={52} rx={2} fill="#E8A83A" stroke={L} strokeWidth={2.6} /><rect x={-40} y={-30} width={80} height={10} fill="#C83A22" /><text x={0} y={6} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={12} fill="#7A1A12" textAnchor="middle">MÌ</text><path d="M-40 -6 H40" stroke="#D8C8A8" strokeWidth={4} opacity={0.8} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  quyenTienAoLoc: { than: ({ back }) => <AoLoc back={back} /> },
  quyenTienAoDo: { than: ({ back }) => <AoDo back={back} /> },
  quyenTienAoHam: { than: ({ back }) => <AoHam back={back} /> },
  quyenTienKinhLao: { truoc: () => <KinhLao /> },
  quyenTienVest: { than: ({ back }) => <Vest back={back} /> },
  quyenTienAoQuan: { than: ({ back }) => <AoQuan back={back} />, dau: ({ back }) => <KhanQuan back={back} /> },
  quyenTienAoXam: { than: ({ back }) => <AoXam back={back} /> },
  quyenTienHueHeo: { tay: () => <g transform="rotate(-20)"><BoHue kieu="heo" s={0.7} /></g> },
  quyenTienHueNua: { tay: () => <g transform="rotate(-20)"><BoHue kieu="nua" s={0.7} /></g> },
  quyenTienHueTuoi: { tay: () => <g transform="rotate(-10)"><BoHue kieu="tuoi" s={0.7} /></g> },
  quyenTienDt: { tay: ({ f }) => <DtLive f={f} /> }, quyenTienGie: { tay: ({ f }) => <Gie f={f} /> }, quyenTienDenPin: { tay: ({ f }) => <DenPin f={f} /> },
  quyenTienBia: { tay: () => <BiaTay /> }, quyenTienGoiLoc: { tay: () => <GoiLoc /> }, quyenTienTui: { tay: ({ f }) => <TuiNilon f={f} /> }, quyenTienThung: { tay: () => <ThungTay /> },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-quyen-tien-cuu-lu.py, script đọc thẳng TL) ---------- */
const LOC: CharacterLook = { hair: "short", hairColor: "#1A161A", skin: DA_LOC, shirt: "#7E9096", pants: "#3A3E46", build: "thin", gaunt: true, stubble: "#3E3430", feet: "dep", tap: "quyenTienAoLoc" };
const LOC_DO: CharacterLook = { ...LOC, shirt: "#D8262A", tap: "quyenTienAoDo" };
const HAM: CharacterLook = { hair: "short", hairColor: "#D8D4CE", skin: DA_HAM, shirt: "#F7F5F0", pants: "#4A4A56", wrinkles: true, collar: "soMi", feet: "shoe", tap: "quyenTienAoHam quyenTienKinhLao" };
const NHUNG: CharacterLook = { hair: "bun", hairColor: "#1E1A1E", skin: DA_NHUNG, shirt: "#7E8EA8", robe: "#7E8EA8", trim: "#D8D0C0", pants: "#2E2E3A" };
const QUAN: CharacterLook = { hair: "bun", hairColor: "#1E1A1E", skin: DA_NHUNG, shirt: "#F8F8F4", robe: "#F8F8F4", belt: "#E4EAF0", pants: "#F1ECE0", hauDong: true, thread: "#B8C8D8", tap: "quyenTienAoQuan" };
const BINH: CharacterLook = { hair: "short", hairColor: "#141014", skin: DA_BINH, shirt: "#3E3E48", pants: "#2E2E36", build: "stout", feet: "shoe", tap: "quyenTienVest" };
const DT = "#1F181E";
export const TL: Record<string, CharacterLook> = {
  loc: LOC, locGie: { ...LOC, prop: "tap:quyenTienGie" }, locBia: { ...LOC_DO, prop: "tap:quyenTienBia" }, locDo: LOC_DO, locDoLoc: { ...LOC_DO, prop: "tap:quyenTienGoiLoc" }, locThung: { ...LOC, prop: "tap:quyenTienThung" },
  ham: HAM, hamDt: { ...HAM, prop: "tap:quyenTienDt" }, hamDen: { ...HAM, prop: "tap:quyenTienDenPin" }, hamTui: { ...HAM, prop: "tap:quyenTienTui" }, hamThung: { ...HAM, prop: "tap:quyenTienThung" }, hamAo: { ...HAM, shirt: "#5E6E5A", collar: "canh", tap: "quyenTienKinhLao" },
  nhung: NHUNG, nhungHeo: { ...NHUNG, prop: "tap:quyenTienHueHeo" }, nhungTuoi: { ...NHUNG, prop: "tap:quyenTienHueTuoi" }, nhungNua: { ...NHUNG, prop: "tap:quyenTienHueNua" },
  quan: QUAN, quanLoc: { ...QUAN, prop: "tap:quyenTienGoiLoc" },
  binh: BINH, binhDt: { ...BINH, prop: "phone" }, binhAo: { ...BINH, shirt: "#5A3A2E", tap: undefined, collar: "canh" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  baMenHue: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, prop: "tap:quyenTienHueNua" },
  toi: { hair: "messy", hairColor: DT, skin: "#E2B892", shirt: "#8A6A9A", pants: "#34343E" },
  baTu: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#C8966E", shirt: "#6A5A4A", pants: "#2F2A33", wrinkles: true, hunch: true, collar: "canh", headwear: "khanVan", hatColor: "#3A3036" },
  xam1: { hair: "short", hairColor: "#C8A040", skin: DA_XAM, shirt: "#1C1C22", pants: "#2A3A5A", feet: "dep", tap: "quyenTienAoXam" }, xam2: { hair: "messy", hairColor: DT, skin: "#B88058", shirt: "#1C1C22", pants: "#3A3A44", feet: "dep", stubble: "#3A2E2A", tap: "quyenTienAoXam" },
  hd1: { hair: "bun", hairColor: DT, skin: "#F0CFB2", shirt: "#F2F0E8", robe: "#F2F0E8", trim: "#A8B8C8", pants: "#F1ECE0", headwear: "khanVan", hatColor: "#E8ECF0" }, hd2: { hair: "short", hairColor: DT, skin: "#E2B892", shirt: "#F2F0E8", robe: "#F2F0E8", trim: "#A8B8C8", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#E8ECF0" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#2E3A5A", robe: "#2E3A5A", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#1A1A2A", prop: "dan" },
  k1: { hair: "short", hairColor: DT, skin: "#CE9C74", shirt: "#C8603A", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: DT, skin: "#EFC8A6", shirt: "#E8C24A", pants: "#33303A" }, k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#9A4E7A", pants: "#33303A", wrinkles: true },
  k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#F0E2C0", pants: "#4A443C", wrinkles: true, collar: "canh" }, k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#7AA8E0", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: DT, skin: "#C88E66", shirt: "#4A6A3E", pants: "#33303A", stubble: "#4A3A34" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#D8784A", pants: "#5A3A4A", build: "stout" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#5E62A0", pants: "#33303A", wrinkles: true, glasses: true },
  /* trẻ con bản Khe Mạ: áo cũ, trùm chăn mới (chăn vẽ ở nền) */
  e1: { hair: "short", hairColor: DT, skin: "#C8946A", shirt: "#3A6A8A", pants: "#3A3A44", child: true, feet: "bare" }, e2: { hair: "haiBim", hairColor: DT, skin: "#D8A47A", shirt: "#C84A6A", pants: "#2A3A5A", child: true }, e3: { hair: "messy", hairColor: DT, skin: "#B8845A", shirt: "#6A8A3A", pants: "#3A3A44", child: true, feet: "bare" }, e4: { hair: "long", hairColor: DT, skin: "#D0A078", shirt: "#8A5AA8", pants: "#3A3A44", child: true },
  truong: { hair: "short", hairColor: "#3A3438", skin: "#B8845A", shirt: "#2E4A3A", pants: "#2A2A30", wrinkles: true, collar: "canh" },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; r?: number; them?: Partial<CharacterLook>; talk?: boolean; mo?: number };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, r, them, talk, mo }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={mo}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước (học từ GiaMuNguoi.tsx) ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; trong?: React.ReactNode; back?: boolean };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384. t/p = điểm bàn tay bên trái/phải KHUNG. trong = vật vẽ trong tay (tọa độ khung), vẽ trên tay. back = quay lưng (không mặt, có gáy tóc) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, trong, back }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").filter((k) => k !== "quyenTienKinhLao").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1, kinh = (look.tap ?? "").includes("quyenTienKinhLao");
  return (
    <g>
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} />{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {look.hauDong && <g><path d="M70 136 Q100 170 130 136 L126 160 Q100 186 74 160Z" fill={look.belt ?? "#F2C84A"} stroke={L} strokeWidth={2.4} /><path d="M52 218 H148 V232 H52Z" fill={look.belt ?? "#F2C84A"} stroke={L} strokeWidth={2.4} /></g>}
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={!!back} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {back ? <g><path d="M50 84 Q50 30 100 30 Q150 30 150 84 Q150 118 128 128 Q100 120 72 128 Q50 118 50 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} />{(look.hair === "bun" || look.hair === "greyBun") && <circle cx={100} cy={46} r={20} fill={look.hairColor} stroke={L} strokeWidth={3} />}<path d="M80 60 Q100 52 120 60" stroke="#000" strokeWidth={2} opacity={0.2} fill="none" />{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{look.gaunt && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        <Hair look={look} />{look.headwear === "khanVan" && <path d="M48 66 Q50 30 100 26 Q150 30 152 66 Q100 50 48 66Z" fill={look.hatColor} stroke={L} strokeWidth={3} />}
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        {kinh && <KinhLao />}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g></g>}
      </g>
      {!tSau && T}{!pSau && Ph}
    </g>{trong}</g>
  );
};
