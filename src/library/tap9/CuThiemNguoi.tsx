import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Canh hầu cuối của cụ Thiêm" (canh-hau-cuoi-cua-cu-thiem, loạt Có căn, 25/12/2026): NGƯỜI, áo mũ, khăn phủ diện.
 * Đồ vật ở CuThiemChung.tsx; bối cảnh ở CuThiemNha/San/Den/Can/Ve.tsx. Khung rối Roi theo MuoiNguoiNguoi.tsx, thêm:
 *   ghe = ngồi xe lăn nhìn thẳng · ngang = ngồi xe lăn nhìn nghiêng (chân đưa sang phải khung) · DauRoi = riêng cái đầu (người nằm, người được bế) · miệng móm của cụ. */
export const L = "#2B2233";
export const useUid = () => `cuThiem-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh dùng bối cảnh + biến thể ấy ---------- */
type Nhip = { durationInFrames: number; chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
const timCanh = (bg: string, variant?: string) => (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `cuThiem${bg}` && c.variant === variant);
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = timCanh(bg, variant); return n < 0 ? 0 : moMieng(f, n); };
/** độ dài (khung) của cảnh đang dùng bối cảnh + biến thể ấy; mặc định d */
export const useDai = (bg: string, variant: string | undefined, d = 200) => { const n = timCanh(bg, variant); return n < 0 ? d : ((timings.scenes as unknown as Nhip[])[n]?.durationInFrames ?? d); };

/** khung bắt đầu các cụm phụ đề của cảnh dùng bối cảnh + biến thể ấy; chưa có giọng thì chia đều n phần */
export const useCum = (bg: string, variant: string | undefined, n: number) => { const d = useDai(bg, variant), i = timCanh(bg, variant), c = i < 0 ? [] : (timings.scenes as unknown as Nhip[])[i]?.chunks ?? []; return c.length >= n ? c.slice(0, n).map((k) => k.from) : vach(n).map((_, k) => 6 + (k * d) / n); };

/* ---------- màu ---------- */
export const DO_KHAN = "#C4201C", DO_KHAN_D = "#8A1410", DO_KHAN_S = "#E24434", CHI_VANG = "#E8C24A";
export const TRANG = "#F4F1EA", TRANG_D = "#CFCBD0", HAU = "#C2923A", HAU_D = "#8E6620";
const D = "#1C1618", BAC = "#ECE9E4", BAC_D = "#A8A4A2";
const DA_CU = "#DDB596", DA_BOM = "#EFC29C", DA_VEN = "#CFA07C", DA_HAC = "#CC9A72", DA_BO = "#D2A078", DA_BN = "#DDB18E", DA_ME = "#ECC4A2";

/* ---------- tóc, mũ, áo vẽ đè ---------- */
/** tóc cụ Thiêm: bạc trắng, rẽ ngôi giữa chải lật hai bên, búi thấp sau gáy (khác búi đỉnh đầu của các bà khác) */
const TocCu: React.FC<{ back: boolean; c?: string; cs?: string; v?: string }> = ({ back, c = BAC, cs = BAC_D, v = "#A8A4A2" }) => back
  ? <g strokeLinejoin="round"><path d="M50 92 Q42 28 100 27 Q158 28 150 92 Q148 118 126 124 Q100 130 74 124 Q52 118 50 92Z" fill={cs} stroke={L} strokeWidth={3} /><path d="M100 30 V96 M78 44 Q70 74 82 104 M122 44 Q130 74 118 104" stroke="#6E6A6C" strokeWidth={2.4} fill="none" opacity={0.55} /><ellipse cx={100} cy={116} rx={24} ry={16} fill="#BDB9B6" stroke={L} strokeWidth={3} /><path d="M84 112 Q100 122 116 112" stroke="#6E6A6C" strokeWidth={2.2} fill="none" opacity={0.6} /></g>
  : <g strokeLinejoin="round"><path d="M51 96 Q42 30 100 28 Q158 30 149 96 Q144 66 122 54 Q108 48 100 44 Q92 48 78 54 Q56 66 51 96Z" fill={c} stroke={L} strokeWidth={3} /><path d="M100 30 V44 M84 36 Q64 50 58 76 M116 36 Q136 50 142 76" stroke={v} strokeWidth={2.4} fill="none" /></g>;
/** cô Thiêm mười tám (1953): cùng nếp rẽ ngôi giữa, tóc đen */
const TocXua: React.FC<{ back: boolean }> = ({ back }) => <TocCu back={back} c={D} cs={D} v="#5A5058" />;
/** nếp nhăn cụ 91: trán, khóe mắt, má hóp, quanh miệng móm */
const NepCu: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g stroke="#8A5A44" strokeWidth={2} fill="none" opacity={0.6} strokeLinecap="round"><path d="M84 62 Q100 58 116 62 M88 68 Q100 65 112 68 M66 84 l-7 -4 M66 90 l-8 1 M134 84 l7 -4 M134 90 l8 1 M72 100 Q70 112 78 122 M128 100 Q130 112 122 122 M80 96 Q85 99 91 96 M109 96 Q115 99 120 96" /></g>;
/** khăn vành trắng giá Cô Bơ: khăn trắng vấn vành, dải thả hai bên, hoa trắng nhụy vàng cài bên phải khung */
const KhanBo: React.FC<{ back: boolean; hoa?: boolean }> = ({ back, hoa = true }) => <g strokeLinejoin="round">{back && <g><path d="M50 56 Q100 24 150 56 Q156 106 134 118 Q100 128 66 118 Q44 106 50 56Z" fill={BAC_D} stroke={L} strokeWidth={3} /><ellipse cx={100} cy={112} rx={23} ry={15} fill="#BDB9B6" stroke={L} strokeWidth={3} /></g>}
  <path d="M47 76 Q38 20 100 16 Q162 20 153 76 Q128 50 100 50 Q72 50 47 76Z" fill="#FBFAF6" stroke={L} strokeWidth={3} /><path d="M52 62 Q74 34 100 34 Q126 34 148 62 M60 44 Q80 26 100 26 Q120 26 140 44" stroke="#C4CCD8" strokeWidth={2.6} fill="none" />
  <path d="M50 74 Q38 104 44 136 L58 132 Q52 104 56 76Z M150 74 Q162 104 156 136 L142 132 Q148 104 144 76Z" fill="#F2F2F0" stroke={L} strokeWidth={2.4} />
  {!back && <g><circle cx={100} cy={40} r={6} fill="#8FC4DC" stroke={L} strokeWidth={2} /></g>}
  {!back && hoa && <Hoa x={138} y={44} s={0.62} />}</g>;
/** hoa trắng năm cánh nhụy vàng. gốc = tâm */
export const Hoa: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} strokeLinejoin="round">{vach(5).map((_, i) => <ellipse key={i} cx={0} cy={-16} rx={11} ry={16} fill="#FFFDF6" stroke={L} strokeWidth={2.6} transform={`rotate(${i * 72})`} />)}<circle r={8} fill="#F2C84A" stroke={L} strokeWidth={2.2} /></g>;
/** tóc Bờm: cắt ngắn sát hai bên, trên đỉnh dựng một chỏm bờm */
const TocBom: React.FC<{ back: boolean }> = ({ back }) => back
  ? <g strokeLinejoin="round"><path d="M88 30 Q84 8 98 2 Q96 14 108 8 Q118 14 112 32Z" fill={D} stroke={L} strokeWidth={3} /><path d="M50 88 Q44 28 100 27 Q156 28 150 88 Q148 110 126 116 Q100 122 74 116 Q52 110 50 88Z" fill={D} stroke={L} strokeWidth={3} /><path d="M80 44 Q76 74 84 100 M120 44 Q124 74 116 100" stroke="#FFF" strokeOpacity={0.13} strokeWidth={2.6} fill="none" /></g>
  : <g strokeLinejoin="round"><path d="M80 36 Q76 10 94 2 Q92 14 106 6 Q122 10 118 36Z" fill={D} stroke={L} strokeWidth={3} /><path d="M52 82 Q48 30 100 30 Q152 30 148 82 Q142 62 130 58 L122 66 L112 56 L102 66 L92 56 L82 66 L72 58 Q58 62 52 82Z" fill={D} stroke={L} strokeWidth={3} /></g>;
const MaBom: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g><ellipse cx={70} cy={102} rx={9} ry={6} fill="#E8806A" opacity={0.42} /><ellipse cx={130} cy={102} rx={9} ry={6} fill="#E8806A" opacity={0.42} /></g>;
/** đầu ông Vẹn 88: hói đỉnh, tóc bạc hai mang tai, chòm râu cằm dài trắng, mày bạc */
const TocVen: React.FC<{ back: boolean }> = ({ back }) => back
  ? <g strokeLinejoin="round"><path d="M52 66 Q50 82 55 92 Q76 101 100 101 Q124 101 145 92 Q150 82 148 66Z" fill="#CFCBC6" stroke={L} strokeWidth={2.6} /><path d="M66 82 v10 M80 82 v14 M94 82 v15 M108 82 v15 M122 82 v14 M135 82 v10" stroke="#A29E9A" strokeWidth={2} fill="none" strokeLinecap="round" /></g>
  : <g strokeLinejoin="round"><path d="M50 70 Q40 88 52 108 Q60 96 58 72Z M150 70 Q160 88 148 108 Q140 96 142 72Z" fill={BAC} stroke={L} strokeWidth={3} /><path d="M78 40 Q100 34 122 40 M74 54 Q100 48 126 54" stroke="#8A5A44" strokeWidth={2} fill="none" opacity={0.5} /></g>;
const RauVen: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M88 122 Q86 146 98 166 Q112 148 112 122 Q100 128 88 122Z" fill="#DAD7D2" stroke={L} strokeWidth={2.4} /><path d="M97 128 Q95 146 98 158 M104 128 Q106 144 101 156" stroke="#9A9694" strokeWidth={2} fill="none" /></g>;
/** mũ len nâu gập vành của ông Vẹn đi đường */
const MuLen: React.FC<{ back: boolean }> = () => <g strokeLinejoin="round"><path d="M48 70 Q44 18 100 16 Q156 18 152 70Z" fill="#5A4636" stroke={L} strokeWidth={3} /><path d="M44 60 Q100 44 156 60 L154 78 Q100 62 46 78Z" fill="#7A6048" stroke={L} strokeWidth={3} />{vach(8).map((_, i) => <path key={i} d={`M${58 + i * 12} ${58 - Math.sin((i / 7) * 3.14) * 5} v14`} stroke="#4A3828" strokeWidth={2} />)}</g>;
/** khăn xếp đen của cung văn */
const KhanXep: React.FC<{ back: boolean }> = () => <g strokeLinejoin="round"><path d="M46 72 Q44 28 100 24 Q156 28 154 72 Q128 48 100 48 Q72 48 46 72Z" fill="#211C28" stroke={L} strokeWidth={3} /><path d="M52 60 Q76 36 100 36 Q124 36 148 60 M58 48 Q80 30 100 30 Q120 30 142 48" stroke="#5A5266" strokeWidth={2.4} fill="none" /></g>;
const Khuy: React.FC<{ c: string; y?: number[] }> = ({ c, y = [156, 180, 204, 228] }) => <g>{y.map((k) => <circle key={k} cx={100} cy={k} r={3} fill={c} stroke={L} strokeWidth={1.2} />)}</g>;
/** áo bông chần quả trám (cụ: màu mận; ông Vẹn: xanh rêu) */
const aoBong = (v: string, co: string): React.FC<{ back: boolean }> => ({ back }) => <g strokeLinejoin="round"><g stroke={v} strokeWidth={2} opacity={0.75}>{vach(5).map((_, i) => <path key={i} d={`M${60 + i * 18} 140 L${64 + i * 18} 260`} />)}{[164, 190, 216, 242].map((y) => <path key={y} d={`M56 ${y} H144`} />)}</g>{!back && <g><path d="M84 128 Q100 142 116 128 L122 138 Q100 156 78 138Z" fill={co} stroke={L} strokeWidth={2.2} /><path d="M100 148 V262" stroke={L} strokeWidth={2.2} opacity={0.6} /><Khuy c={co} y={[164, 192, 220, 246]} /></g>}</g>;
/** áo len gi-lê của ông nội Hạc: cổ chữ V trên sơ mi trắng ngà */
const AoHac: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M80 130 L100 176 L120 130 Q100 140 80 130Z" fill="#E8E2D2" stroke={L} strokeWidth={2.2} /><path d="M86 130 L100 146 L114 130" stroke={L} strokeWidth={2.2} fill="none" /><path d="M56 246 H144 M56 252 H144" stroke="#000" strokeOpacity={0.18} strokeWidth={3} /></g>;
/** áo khoác kaki thợ điện của bố Quýnh: khóa kéo, túi ngực cài bút thử điện đỏ */
const AoBo: React.FC<{ back: boolean }> = ({ back }) => back ? <path d="M58 158 H142" stroke="#000" strokeOpacity={0.18} strokeWidth={3} /> : <g strokeLinejoin="round"><path d="M80 128 L100 144 L120 128 L128 140 L100 160 L72 140Z" fill="#7E7452" stroke={L} strokeWidth={2.2} /><path d="M100 156 V262" stroke="#D8D0B0" strokeWidth={2.6} strokeDasharray="4 3" />{[66, 110].map((x) => <g key={x}><rect x={x} y={176} width={24} height={26} fill="none" stroke={L} strokeWidth={2} /><path d={`M${x} 184 h24`} stroke={L} strokeWidth={2} /></g>)}<rect x={118} y={166} width={5} height={20} rx={2} fill="#D8382A" stroke={L} strokeWidth={1.2} /></g>;
/** áo len của mẹ Bờm: cổ tim, gấu bo, hoa nhỏ */
const AoMe: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g><path d="M84 130 Q100 158 116 130" stroke={L} strokeWidth={2.4} fill="#F6EDE2" />{vach(9).map((_, i) => <circle key={i} cx={70 + (i % 3) * 30} cy={178 + Math.floor(i / 3) * 26} r={3.4} fill="#F6EDE2" opacity={0.85} />)}</g>;
const AoBaNoi: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g><path d="M86 130 L100 146 L114 130" stroke="#000" strokeOpacity={0.3} strokeWidth={3} fill="none" /><Khuy c="#D8C8D8" /></g>;
/** áo dài hầu dâng vàng mơ, viền nâu, cài khuy chéo */
const AoHau: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{!back && <g><path d="M86 128 Q100 138 114 128 L114 140 Q100 148 86 140Z" fill={HAU_D} stroke={L} strokeWidth={2} /><path d="M106 142 Q126 152 138 178" stroke={HAU_D} strokeWidth={4} fill="none" />{[150, 164].map((y, i) => <circle key={y} cx={116 + i * 13} cy={y} r={2.8} fill="#F6E2A0" stroke={L} strokeWidth={1} />)}</g>}<path d="M52 236 Q100 246 148 236" stroke={HAU_D} strokeWidth={3} fill="none" opacity={0.7} /></g>;
const KhanVanHau: React.FC<{ back: boolean }> = () => <g strokeLinejoin="round"><path d="M47 70 Q46 26 100 24 Q154 26 153 70 Q126 46 100 46 Q74 46 47 70Z" fill={HAU} stroke={L} strokeWidth={3} /><path d="M54 56 Q78 34 100 34 Q122 34 146 56" stroke={HAU_D} strokeWidth={2.6} fill="none" /></g>;
/** áo the đen cung văn trên áo trắng */
const AoThe: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M88 128 Q100 138 112 128 L112 142 Q100 150 88 142Z" fill="#F4F1EA" stroke={L} strokeWidth={2} /><path d="M106 144 Q124 154 134 178" stroke="#8A8296" strokeWidth={2.6} fill="none" />{[152, 166, 180].map((y, i) => <path key={y} d={`M${112 + i * 9} ${y} h8`} stroke="#D8CDA8" strokeWidth={3} strokeLinecap="round" />)}</g>;
/** áo trắng giá Cô Bơ: ngũ thân trắng, khuy chéo, sóng nước bạc lam ở gấu, đai lam nhạt */
const AoBo_: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{!back && <g><path d="M86 128 Q100 138 114 128 L114 141 Q100 149 86 141Z" fill="#E4ECF2" stroke={L} strokeWidth={2} /><path d="M106 142 Q126 152 138 178" stroke="#9CC4DA" strokeWidth={3.4} fill="none" />{[150, 164].map((y, i) => <circle key={y} cx={116 + i * 13} cy={y} r={2.8} fill="#9CC4DA" stroke={L} strokeWidth={1} />)}</g>}<path d="M53 214 Q100 224 147 214 L148 230 Q100 240 52 230Z" fill="#A8D0E2" stroke={L} strokeWidth={2} /><path d="M56 250 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#9CC4DA" strokeWidth={3} fill="none" /></g>;
/** áo dài trắng ngà cụ mặc ra đền (đi hầu, giá Mẫu) */
const AoNga: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M86 128 Q100 138 114 128 L114 141 Q100 149 86 141Z" fill="#F8F2E2" stroke={L} strokeWidth={2} /><path d="M106 142 Q126 152 138 178" stroke="#C8B88C" strokeWidth={2.6} fill="none" />{[150, 164].map((y, i) => <circle key={y} cx={116 + i * 13} cy={y} r={2.6} fill="#C8B88C" stroke={L} strokeWidth={1} />)}</g>;
/** áo len Bờm: xanh lá mạ sọc vàng; áo phao đỏ gạch lúc ra đường */
const AoBom: React.FC<{ back: boolean }> = () => <g>{[168, 196, 224].map((y) => <path key={y} d={`M55 ${y} H145`} stroke="#F2D25A" strokeWidth={9} opacity={0.9} />)}</g>;
const AoPhao: React.FC<{ back: boolean }> = ({ back }) => <g><g stroke="#8E3A1E" strokeWidth={2.6}>{[162, 188, 214, 240].map((y) => <path key={y} d={`M55 ${y} Q100 ${y + 7} 145 ${y}`} fill="none" />)}</g>{!back && <path d="M100 136 V262" stroke="#F2E6D0" strokeWidth={3.4} />}</g>;
const KhanQuang: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M66 128 Q100 148 134 128 L138 146 Q100 168 62 146Z" fill="#F2D25A" stroke={L} strokeWidth={2.6} />{!back && <path d="M114 150 L126 196 L108 198 L102 154Z" fill="#F2D25A" stroke={L} strokeWidth={2.6} />}</g>;
/** khăn tang trắng quấn trán, dải thả sau */
const KhanTang: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M49 74 Q100 50 151 74 L150 56 Q100 32 50 56Z" fill="#F6F3EC" stroke={L} strokeWidth={3} />{back && <path d="M94 60 L84 140 L98 142 L102 64 L110 142 L122 138 L108 60Z" fill="#F6F3EC" stroke={L} strokeWidth={2.6} />}</g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
const T_ = (C: React.FC<{ back: boolean }>): Lop => ({ than: ({ back }) => <C back={back} /> });
const H_ = (C: React.FC<{ back: boolean }>): Lop => ({ dau: ({ back }) => <C back={back} /> });
export const LOP: Record<string, Lop> = {
  cuThiemTocCu: H_(TocCu), cuThiemTocXua: H_(TocXua), cuThiemNepCu: H_(NepCu), cuThiemKhanBo: H_(KhanBo), cuThiemTocBom: H_(TocBom), cuThiemMaBom: H_(MaBom), cuThiemTocVen: H_(TocVen), cuThiemRauVen: H_(RauVen), cuThiemMuLen: H_(MuLen), cuThiemKhanXep: H_(KhanXep), cuThiemKhanVanHau: H_(KhanVanHau), cuThiemKhanTang: H_(KhanTang),
  cuThiemAoCu: T_(aoBong("#4E1E3A", "#D8B8C8")), cuThiemAoVen: T_(aoBong("#2E3A28", "#C8CCA8")), cuThiemAoHac: T_(AoHac), cuThiemAoBo: T_(AoBo), cuThiemAoMe: T_(AoMe), cuThiemAoBaNoi: T_(AoBaNoi), cuThiemAoHau: T_(AoHau), cuThiemAoThe: T_(AoThe), cuThiemAoCoBo: T_(AoBo_), cuThiemAoNga: T_(AoNga), cuThiemAoBom: T_(AoBom), cuThiemAoPhao: T_(AoPhao), cuThiemKhanQuang: T_(KhanQuang),
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-canh-hau-cuoi-cua-cu-thiem.py) ----------
 * CỤ THIÊM 91 (cu ở nhà, áo bông mận; cuDen áo dài trắng ngà ra đền; cuBo áo khăn trắng giá Cô Bơ): tóc bạc trắng rẽ ngôi, móm, cười hiền
 * BỜM 8 (bom áo len sọc; bomDi áo phao đỏ gạch, khăn vàng; bomTang) · ÔNG VẸN 88 (ven áo bông rêu, mũ len; venDen áo the, khăn xếp; venTang)
 * ÔNG NỘI HẠC 66 (hac) · BỐ QUÝNH 40 (bo) · BÀ NỘI 64 (baNoi; baHau áo hầu dâng vàng mơ) · MẸ 36 (me; meHau) · CHÁU ĐÀN 17 (chau) · CÔ TẸO (teo) · dân làng d1–d8 · 1953: cuXua, venXua */
const P_ = (k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A7A9A", pants: "#3B3540", feet: "dep", ...k });
const CU: CharacterLook = { hair: "bald", hairColor: BAC, skin: DA_CU, shirt: "#7A3458", pants: "#2E2830", build: "thin", tap: "cuThiemAoCu cuThiemTocCu cuThiemNepCu", feet: "dep" };
const BOM: CharacterLook = { hair: "bald", hairColor: D, skin: DA_BOM, shirt: "#4E9A5A", pants: "#34406A", tap: "cuThiemAoBom cuThiemTocBom cuThiemMaBom", feet: "dep" };
const VEN: CharacterLook = { hair: "bald", hairColor: BAC, skin: DA_VEN, shirt: "#58684A", pants: "#2E2C2A", build: "thin", wrinkles: true, tap: "cuThiemAoVen cuThiemTocVen cuThiemMuLen cuThiemRauVen", feet: "shoe" };
const HAC: CharacterLook = P_({ hairColor: "#9A9694", skin: DA_HAC, shirt: "#5E6E7E", pants: "#33323A", wrinkles: true, stubble: "#8A8684", tap: "cuThiemAoHac" });
const BO: CharacterLook = P_({ skin: DA_BO, shirt: "#A2946A", pants: "#38404E", tap: "cuThiemAoBo", feet: "shoe" });
const BANOI: CharacterLook = P_({ hair: "bun", hairColor: "#6E686A", skin: DA_BN, shirt: "#6A5280", pants: "#2A2630", wrinkles: true, tap: "cuThiemAoBaNoi" });
const ME: CharacterLook = P_({ hair: "bun", hairColor: "#2A1E1C", skin: DA_ME, shirt: "#D87A6A", pants: "#3A3A4E", tap: "cuThiemAoMe" });
const HAUD = { shirt: HAU, robe: HAU, pants: "#F1ECE0", trim: HAU_D, hair: "bald" as const, tap: "cuThiemAoHau cuThiemKhanVanHau" };
const TANG = { shirt: "#F2EFE6", robe: undefined };
export const TL: Record<string, CharacterLook> = {
  cu: CU,
  cuDen: { ...CU, shirt: "#EFE7D2", robe: "#EFE7D2", trim: "#C8B88C", pants: "#F4F1EA", tap: "cuThiemAoNga cuThiemTocCu cuThiemNepCu" },
  cuBo: { ...CU, shirt: TRANG, robe: TRANG, trim: "#9CC4DA", pants: "#F4F1EA", tap: "cuThiemAoCoBo cuThiemKhanBo cuThiemNepCu" },
  cuXua: { hair: "bald", hairColor: D, skin: "#F0CCAC", shirt: "#EFE7D2", robe: "#EFE7D2", trim: "#C8B88C", pants: "#F4F1EA", tap: "cuThiemAoNga cuThiemTocXua", feet: "bare" },
  bom: BOM, bomDi: { ...BOM, shirt: "#CC5A34", tap: "cuThiemAoPhao cuThiemKhanQuang cuThiemTocBom cuThiemMaBom", feet: "shoe" },
  bomDen: { ...BOM, shirt: "#CC5A34", tap: "cuThiemAoPhao cuThiemKhanQuang cuThiemTocBom cuThiemMaBom", feet: "bare" },
  bomTang: { ...BOM, ...TANG, tap: "cuThiemTocBom cuThiemMaBom cuThiemKhanTang" },
  bomXuan: { ...BOM, shirt: "#F2EDE0", tap: "cuThiemTocBom cuThiemMaBom", feet: "dep" },
  ven: VEN, venDen: { ...VEN, shirt: "#2A2632", robe: "#2A2632", trim: "#4A4458", pants: "#F1ECE0", tap: "cuThiemAoThe cuThiemTocVen cuThiemKhanXep cuThiemRauVen", feet: "bare" },
  venXua: { hair: "short", hairColor: D, skin: "#E0B088", shirt: "#3A3642", robe: "#3A3642", trim: "#5A5468", pants: "#F1ECE0", build: "thin", tap: "cuThiemAoThe cuThiemKhanXep", feet: "bare" },
  hac: HAC, hacTang: { ...HAC, ...TANG, tap: "cuThiemKhanTang" }, bo: BO, boTang: { ...BO, ...TANG, tap: "cuThiemKhanTang" }, boNha: { ...BO, shirt: "#6E7E8E", tap: "cuThiemAoHac" },
  baNoi: BANOI, baHau: { ...BANOI, ...HAUD }, me: ME, meHau: { ...ME, ...HAUD },
  chau: P_({ skin: "#E2B48E", shirt: "#3A3642", robe: "#3A3642", trim: "#5A5468", pants: "#F1ECE0", hair: "messy", tap: "cuThiemAoThe", feet: "bare" }),
  chauDi: P_({ skin: "#E2B48E", shirt: "#3E6A8E", pants: "#2A2E3A", hair: "messy", feet: "shoe" }),
  teo: P_({ hair: "bun", hairColor: "#2E2224", skin: "#DDAE88", shirt: "#C86A8E", pants: "#33303A" }),
  d1: P_({ hairColor: "#5E5A5C", skin: "#CC9A74", shirt: "#4A5A6A", wrinkles: true }), d2: P_({ hair: "bun", hairColor: "#4A4244", skin: "#DDB08C", shirt: "#8A5A4A", wrinkles: true }),
  d3: P_({ hair: "greyBun", hairColor: "#BAB6B0", skin: "#D2A27E", shirt: "#4E4A66", wrinkles: true }), d4: P_({ shirt: "#3E7A72" }), d5: P_({ hair: "long", hairColor: "#241A1A", skin: "#EAC09C", shirt: "#B8864A" }),
  d6: P_({ skin: "#D2A078", shirt: "#7A4238", hairColor: "#2A2426" }), d7: P_({ hair: "haiBim", skin: "#F0C8A4", shirt: "#E89AAE", pants: "#4A4A72" }), d8: P_({ hairColor: "#8A8684", skin: "#C8966E", shirt: "#6A6450", wrinkles: true }),
};
/** khăn phủ diện đỏ TO: trùm kín từ đỉnh đầu xuống khuỷu tay, viền chỉ vàng, bông hoa chanh vàng ở giữa trán. Vẽ ĐÈ lên đầu Roi (dy = độ hạ thân: quỳ 76, xếp bằng 96, ghế 44).
 *  run: khăn rung · nhac 0..1: đang nhấc khỏi đầu */
export const KhanPhu: React.FC<{ x: number; y: number; s: number; dy?: number; run?: number; nhac?: number; cui?: number; ng?: number }> = ({ x, y, s, dy = 96, run = 0, nhac = 0, cui = 0, ng = 0 }) => {
  const f = useCurrentFrame(), r = Math.sin(f / 1.9) * 1.3 * run, w = Math.sin(f / 26) * 2;
  return <g transform={`translate(${x} ${y}) rotate(${ng}) translate(0 ${(dy + 84 - 384 + cui) * s - nhac * 150 * s}) scale(${s}) rotate(${r})`} strokeLinejoin="round">
    <path d={`M-62 -8 Q-62 -66 0 -68 Q62 -66 62 -8 Q74 60 ${96 + w} 134 Q50 152 0 150 Q-50 152 ${-96 - w} 134 Q-74 60 -62 -8Z`} fill={DO_KHAN} stroke={L} strokeWidth={3} />
    <path d="M-34 -44 Q-54 20 -58 120 M34 -44 Q54 20 58 120 M-10 20 Q-16 80 -14 132 M20 30 Q26 90 22 134" stroke={DO_KHAN_D} strokeWidth={3} fill="none" opacity={0.85} />
    <path d="M-52 -26 Q-30 -52 0 -54" stroke={DO_KHAN_S} strokeWidth={5} fill="none" opacity={0.7} />
    <path d={`M${-90 - w} 124 Q-46 140 0 138 Q46 140 ${90 + w} 124`} stroke={CHI_VANG} strokeWidth={5} fill="none" /><path d={`M${-86 - w} 112 Q-46 127 0 125 Q46 127 ${86 + w} 112`} stroke={CHI_VANG} strokeWidth={2.4} fill="none" />
    <g transform="translate(0 -18)" fill="none" stroke={CHI_VANG} strokeWidth={3}>{[0, 90, 180, 270].map((k) => <path key={k} d="M0 0 Q-9 -10 0 -20 Q9 -10 0 0" transform={`rotate(${k})`} />)}<circle r={26} /></g>
  </g>;
};

/* ---------- ĐẦU ---------- */
export type Mat = "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong" | "uot";
type DauP = { look: CharacterLook; mom?: boolean; e?: Expression; mat?: Mat; nhin?: number; o?: number; lung?: boolean; mieng?: Expression };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
/** miệng vui khi nói (câu vui thật): há nhẹ, mép nhếch */
const MiengVui: React.FC<{ o: number }> = ({ o }) => <path d={`M87 103 Q100 ${108} 113 103 Q${110} ${112 + o * 12} 100 ${113 + o * 13} Q90 ${112 + o * 12} 87 103Z`} fill="#6A2A30" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />;
/** miệng móm của cụ: môi thụt vào, nếp tỏa; vui = cười hở lợi không răng */
const MiengMom: React.FC<{ o: number; vui: boolean; khoc?: boolean }> = ({ o, vui, khoc }) => <g strokeLinecap="round" strokeLinejoin="round">
  {vui ? <g><path d={`M84 103 Q100 109 116 103 Q113 ${119 + o * 8} 100 ${121 + o * 9} Q87 ${119 + o * 8} 84 103Z`} fill="#7A3038" stroke={L} strokeWidth={2.8} /><path d="M89 107 Q100 112 111 107 Q100 116 89 107Z" fill="#D88A86" /><path d="M80 98 Q76 103 80 109 M120 98 Q124 103 120 109" stroke="#8A5A44" strokeWidth={2.4} fill="none" /></g>
    : o > 0.05 ? <path d={`M90 110 Q100 ${106 - o * 8} 110 110 Q100 ${113 + o * 10} 90 110Z`} fill="#5A2228" stroke={L} strokeWidth={2.6} />
      : <path d={khoc ? "M89 111 Q100 105 111 111" : "M88 107 Q100 113 112 107"} stroke={L} strokeWidth={3} fill="none" />}
  {!vui && <path d="M92 117 q-2 4 -3 5 M100 118 v6 M108 117 q2 4 3 5 M88 101 l-3 -2 M112 101 l3 -2" stroke="#8A5A44" strokeWidth={1.8} fill="none" opacity={0.7} />}</g>;
const Dau: React.FC<DauP> = ({ look, mom, e = "neutral", mat = "mo", nhin = 0, o = 0, lung, mieng }) => {
  const f = useCurrentFrame(), da = look.skin ?? "#F3D7BE", mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean), cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1, mieng_ = mieng ?? e;
  if (lung) return <g>{/* đầu nhìn từ sau: hai tai, gáy một mảng da liền một nếp mờ, tóc phủ xuống */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}
    <path d="M78 104 L76 150 H124 L122 104Z" fill={da} stroke={L} strokeWidth={3} /><path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 128 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} />
    {look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 150 140 170 Q100 180 60 170 Q46 150 50 96Z" : "M50 88 Q44 28 100 27 Q156 28 150 88 Q148 112 126 119 Q100 125 74 119 Q52 112 50 88Z"} fill={tocSau(look.hairColor)} stroke={L} strokeWidth={3} />}
    {look.hair !== "bald" && <path d="M80 44 Q74 74 82 104 M120 44 Q126 74 118 104" stroke={toi(look.hairColor) ? "#FFF" : "#000"} strokeOpacity={toi(look.hairColor) ? 0.13 : 0.2} strokeWidth={2.6} fill="none" />}
    {(look.hair === "bun" || look.hair === "greyBun") && <g><ellipse cx={100} cy={92} rx={24} ry={18} fill={tocSau(look.hairColor)} stroke={L} strokeWidth={3} /><path d="M84 88 Q100 99 116 88" stroke="#FFF" strokeOpacity={0.16} strokeWidth={2.4} fill="none" /></g>}
    {look.hair === "haiBim" && [44, 156].map((c) => <g key={c}><path d={`M${c} 70 q${c < 100 ? -20 : 20} 20 ${c < 100 ? -8 : 8} 54 q14 -10 ${c < 100 ? 12 : -12} -50Z`} fill={tocSau(look.hairColor)} stroke={L} strokeWidth={3} /><circle cx={c} cy={72} r={7} fill="#F06A8A" stroke={L} strokeWidth={2} /></g>)}
    {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g>;
  return <g>
    <circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />
    {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.3} />}
    {look.hair === "long" ? <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={L} strokeWidth={3} /> : <Hair look={look} />}<Headwear kind={look.headwear} color={look.hatColor} />
    {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
    {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
    <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
    {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <path d="M78 88 Q85 93 92 88 M108 88 Q115 93 122 88" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.8} ry={(mat === "to" ? 7.5 : 5.8) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}{mat === "uot" && <path d={`M${c - 6} 93 Q${c} 97 ${c + 6} 93 Q${c} 100 ${c - 6} 93Z`} fill="#BFE0F8" stroke="#6A9AC8" strokeWidth={1.2} />}</g>)}
    {mat === "uot" && <g fill="#BFE0F8" stroke="#6A9AC8" strokeWidth={1.2}><path d={`M122 ${98 + (f % 60) * 0.35} q-4 7 0 10 q4 -3 0 -10Z`} opacity={1 - (f % 60) / 75} /></g>}
    <g transform={`translate(${nhin * 0.6} 0)`}>{mom ? <MiengMom o={o} vui={mieng_ === "happy"} khoc={mieng_ === "sad"} /> : o > 0.05 ? (mieng_ === "happy" ? <MiengVui o={o} /> : <MiengNghiem o={o} da={da} />) : <Mouth expression={mieng_} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
  </g>;
};
const toi = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.7; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
const laCu = (who: string) => who.startsWith("cu") && who !== "cuXua";
/** riêng cái đầu: (x,y) = TÂM đầu, s như Roi, r = góc nghiêng */
export const DauRoi: React.FC<{ who: string; x: number; y: number; s: number; r?: number } & Omit<DauP, "look" | "mom">> = ({ who, x, y, s, r = 0, ...k }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-100 -84)`}><Dau look={TL[who]} mom={laCu(who)} {...k} /></g>;

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
/** cánh tay lẻ (vẽ đè): từ vai tới tay, màu áo look; s = cỡ */
const Canh: React.FC<{ vai: P2; tay: P2; gap?: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap: gap_, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2), phia = vai[0] < 100 ? -1 : 1;
  /* gap bỏ trống: khuỷu tự chọn phía ngoài và phía dưới, để tay giơ lên hay với ngang không gập đè lên mặt */const gap = gap_ ?? ((-dy * phia + dx) / d >= 0 ? 1 : -1);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
/** cánh tay lẻ vẽ theo tọa độ khung (người nằm, người được bế): vai → bàn tay */
export const TayLe: React.FC<{ who: string; vai: P2; tay: P2; s: number; gap?: number; dai?: number }> = ({ who, vai, tay, s, gap, dai = 56 }) => <g transform={`scale(${s})`}><Canh vai={[vai[0] / s, vai[1] / s]} tay={[tay[0] / s, tay[1] / s]} gap={gap} look={TL[who]} dai={dai} /></g>;
export type RoiP = Omit<DauP, "look" | "mom"> & { who: string; x: number; y: number; s: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; xep?: boolean; ghe?: boolean; ngang?: boolean; chan?: string; khongT?: boolean; khongP?: boolean; flip?: boolean; chiTay?: boolean; khongDau?: boolean };
export const HA = { quy: 76, xep: 96, ghe: 44, dung: 0 };
/** điểm cục bộ (X,Y trong khung 200×400 của Roi) → tọa độ khung */
export const diem = (x: number, y: number, s: number) => (X: number, Y: number): P2 => [x + (X - 100) * s, y + (Y - 384) * s];
/** hai bàn tay chắp trước ngực */
export const chap = (x: number, y: number, s: number, dy: number): { t: P2; p: P2 } => { const d = diem(x, y, s); return { t: d(92, 196 + dy), p: d(108, 196 + dy) }; };
/** hai bàn tay đặt trên đùi */
export const dui = (x: number, y: number, s: number, dy: number, w = 24): { t: P2; p: P2 } => { const d = diem(x, y, s); return { t: d(100 - w, 244 + dy), p: d(100 + w, 244 + dy) }; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (tâm đầu ở y − 300·s; quỳ y − 224·s; xếp bằng y − 204·s; ghế y − 256·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  lung = quay lưng · xep = xếp bằng · ghe = ngồi ghế nhìn thẳng · ngang = ngồi ghế, chân đưa ngang (flip: sang trái) · chan = màu chăn đắp đùi · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, ng = 0, dau = 0, cui = 0, t, p, gt, gp, tSau, pSau, dai = 56, quy, xep, ghe, ngang, chan, khongT, khongP, flip, chiTay, khongDau, lung, ...k }) => {
  const f = useCurrentFrame(), look = TL[who], da = look.skin ?? "#F3D7BE", kx = (look.build === "thin" ? 0.92 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((q) => LOP[q]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : xep ? 96 : ghe || ngang ? 44 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const vay = look.robe ?? look.pants, giay = look.feet === "bare" ? da : look.feet === "shoe" ? "#241E26" : "#5B3A29";
  const chanVe = ngang ? <g strokeLinejoin="round" strokeLinecap="round"><path d="M92 254 L178 258 L190 312" stroke={L} strokeWidth={42} fill="none" /><path d="M92 254 L178 258 L190 312" stroke={look.pants} strokeWidth={36} fill="none" /><path d="M176 318 H222 Q226 334 214 334 H176Z" fill={giay} stroke={L} strokeWidth={2.8} /></g>
    : ghe ? <g strokeLinejoin="round">{[66, 106].map((c) => <g key={c}><path d={`M${c} 276 H${c + 28} L${c + 26} 326 H${c + 2}Z`} fill={look.pants} stroke={L} strokeWidth={3} /><path d={`M${c - 2} 338 Q${c - 4} 322 ${c + 14} 322 Q${c + 32} 322 ${c + 30} 338Z`} fill={giay} stroke={L} strokeWidth={2.6} /></g>)}<path d="M52 246 Q100 236 148 246 L154 282 Q128 294 102 286 Q74 294 46 282Z" fill={vay} stroke={L} strokeWidth={3} /></g>
      : xep ? <g strokeLinejoin="round"><path d="M26 250 Q10 288 40 292 L160 292 Q190 288 174 250 Q140 238 100 252 Q60 238 26 250Z" fill={vay} stroke={L} strokeWidth={3} /><path d="M40 268 Q70 280 100 272 Q130 280 160 268" stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" /></g>
        : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={vay} stroke={L} strokeWidth={3} strokeLinejoin="round" />
          : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={giay} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g>
            : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={giay} stroke={L} strokeWidth={2.6} /></g>)}</g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g>
        {!ghe && !ngang && <ellipse cx={100} cy={384} rx={quy || xep ? 76 : 54} ry={8} fill="#000" opacity={0.2} />}{tSau && T}{pSau && Ph}
        {!lung && look.hair === "long" && <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}><path d="M50 84 Q44 170 60 200 L140 200 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g>}
        <g transform={`translate(0 ${dy})`}>
          {(xep || ghe) ? null : chanVe}
          <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.07} />
          {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={!!lung} /> : null))}
          {(xep || ghe) && chanVe}
          {chan && <g strokeLinejoin="round"><path d={ngang ? "M70 236 Q130 226 200 240 L212 300 Q150 312 64 280Z" : "M40 240 Q100 226 160 240 L168 306 Q100 320 32 306Z"} fill={chan} stroke={L} strokeWidth={3} />{ngang ? <path d="M70 262 Q140 262 206 276 M110 234 L108 288 M156 234 L160 298" stroke="#000" strokeOpacity={0.16} strokeWidth={4} fill="none" /> : <path d="M36 266 Q100 254 164 266 M34 288 Q100 276 166 288 M78 234 L74 310 M122 234 L126 310" stroke="#000" strokeOpacity={0.16} strokeWidth={4} fill="none" />}</g>}
        </g>
        {!khongDau && <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>{!lung && <rect x={90} y={116} width={20} height={20} fill={da} stroke={L} strokeWidth={2.5} />}<Dau look={look} mom={laCu(who)} lung={lung} {...k} /></g>}
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
