import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Mouth, Tears, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";

/* Tập "Lợn đất mở phủ" (lon-dat-mo-phu, năm phần, loạt Có căn, 25/12/2026): NGƯỜI, áo, khăn, tóc.
 * Đồ vật ở LonDatChung.tsx; bối cảnh ở LonDatTro/Xuong/Ngoai/Den/Can.tsx.
 * Khung người dựng lại từ DongTinhNguoi.tsx, khác ở chỗ: khuỷu tay TỰ chọn hướng (chúc xuống, ra ngoài, không vắt ngang mặt), dáng chắp tay riêng (chap),
 *   ngồi xếp bằng (xep), ngồi ghế hay bậc (ghe), tóc vẽ riêng từng kiểu cả mặt trước lẫn sau gáy.
 * DÀN VAI (giọng khớp VO trong scripts/lon_dat_common.py):
 *   TUYỀN 26: tóc đuôi ngựa, da sáng · tuyen (áo phông vàng nhạt, ở trọ) · tuyenXuong (đồng phục xanh ngọc) · tuyenOm (ốm, áo xám, mặt hốc) · tuyen19 (hồi ức, gầy xanh) · tuyenQuan (tạp dề phụ quán)
 *     · tuyenThu (áo hầu trắng chưa cắt chỉ) · tuyenLe (áo cánh trắng trước lễ) · tuyenCo (giá Cô Bơ: áo trắng, đai lam nhạt, khăn vành trắng)
 *   HÊN 25: tóc bob, da ngăm, đồ bộ tím hoa · CHỊ NHIÊN 41: đậm người, tóc búi cao, đồng phục + băng tay đỏ TỔ TRƯỞNG · CỤ HỚN 78: gầy, tóc râu bạc, áo nâu (honLe áo the khăn xếp, honDo áo đỏ khăn đỏ khai đàn)
 *   BÀ GÁI 55: khăn mỏ quạ đen, áo cánh nâu tím · CHÚ BẢY bảo vệ mũ kê-pi · cậu cung văn 20 áo the · công an, bà chủ quán, chủ sạp vải, quản đốc · w1–w10 thợ may · d1–d6 người làng, người trọ */
export const L = "#2B2233";
export const useUid = () => `lonDat-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng nói theo nhịp giọng ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** biến thể có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong một phần; lặp thì thêm n2, n3…) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `lonDat${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n); };

/* ---------- màu ---------- */
export const DA_TUYEN = "#F2CDB0", DA_HEN = "#DBA57C", DA_NHIEN = "#E2B48C", DA_HON = "#D2A27A", DA_GAI = "#D9AC86";
/** xanh ngọc đồng phục xưởng, vàng áo Tuyền, tím áo Hên */
export const DP = "#4FA3A0", DP_D = "#2E7472", VANG_T = "#F0CE7A", TIM_H = "#8E6AB0", TRANG = "#F7F5EF", TRANG_D = "#CFCBC0", LAM_N = "#9CC4D8", KIM = "#E8C24A", DIEU = "#CE2A24", DIEU_D = "#8C1612", NAU = "#7A5236", THE = "#46415E";

/* ---------- áo vẽ đè lên thân (thân x 54–146, y 136–262) ---------- */
type Mon = React.FC<{ back: boolean }>;
const DongPhuc: Mon = ({ back }) => back ? <path d="M66 176 H134" stroke={DP_D} strokeWidth={3} /> : <g strokeLinejoin="round"><path d="M80 130 L100 150 L120 130 L126 138 L100 162 L74 138Z" fill={DP_D} stroke={L} strokeWidth={2.2} /><path d="M100 160 V262" stroke={DP_D} strokeWidth={2.6} />{[180, 206, 232].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#F2F0E8" stroke={L} strokeWidth={0.8} />)}<rect x={108} y={174} width={26} height={24} fill="none" stroke={DP_D} strokeWidth={2.4} /><rect x={112} y={166} width={18} height={12} rx={2} fill="#FFF" stroke={L} strokeWidth={1.6} /><path d="M115 172 H127" stroke={DP_D} strokeWidth={2} /></g>;
const Phong: Mon = ({ back }) => back ? null : <g><path d="M82 132 Q100 150 118 132" stroke="#C99A3E" strokeWidth={4} fill="none" /><path d="M84 200 q8 -12 16 0 q8 -12 16 0 q-2 14 -16 22 q-14 -8 -16 -22Z" fill="#E88A6A" opacity={0.9} /></g>;
const DoBo: Mon = ({ back }) => <g>{[[70, 168], [92, 186], [126, 172], [76, 214], [110, 216], [136, 204], [90, 246], [126, 246]].map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} cy={-4} rx={2.6} ry={4} fill="#F4E2F6" transform={`rotate(${q})`} />)}<circle r={1.9} fill="#F0C040" /></g>)}{!back && <path d="M84 132 Q100 152 116 132 M100 146 V262" stroke="#6A4A8C" strokeWidth={3} fill="none" />}</g>;
const AoNau: Mon = ({ back }) => back ? null : <g><path d="M86 130 Q100 142 114 130" stroke="#4E3220" strokeWidth={3} fill="none" /><path d="M100 140 V262" stroke="#4E3220" strokeWidth={2.6} />{[158, 184, 210, 236].map((y) => <path key={y} d={`M93 ${y} H107`} stroke="#D8C09A" strokeWidth={3} strokeLinecap="round" />)}<rect x={62} y={218} width={28} height={26} fill="none" stroke="#4E3220" strokeWidth={2.2} /><rect x={110} y={218} width={28} height={26} fill="none" stroke="#4E3220" strokeWidth={2.2} /></g>;
const AoTheHat: Mon = ({ back }) => back ? null : <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#F2EEE2" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#2A2640" strokeWidth={3} />{[164, 190, 216, 242].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#B8A878" strokeWidth={3.2} strokeLinecap="round" />)}</g>;
const AoDo: Mon = ({ back }) => <g strokeLinejoin="round"><path d="M56 138 Q100 182 144 138 L148 160 Q100 206 52 160Z" fill={DIEU_D} stroke={L} strokeWidth={2.4} /><path d="M58 148 Q100 190 142 148" stroke={KIM} strokeWidth={3} fill="none" />{!back && <g><path d="M74 236 Q70 214 88 206 Q110 200 106 186 Q104 176 118 172" stroke={KIM} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M116 165 l10 3 l-5 8Z" fill={KIM} /></g>}<path d="M53 222 Q100 232 147 222 L147 235 Q100 245 53 235Z" fill={KIM} stroke={L} strokeWidth={2} /></g>;
/** áo hầu trắng tổ may may: cổ cao, nẹp chéo thẳng, đường kim đều; xong = giá Cô Bơ (vân kiên bạc, sóng nước, đai lam nhạt) */
const AoTrang: React.FC<{ back: boolean; xong?: boolean }> = ({ back, xong }) => <g strokeLinejoin="round">{!back && <g><path d="M84 128 H116 V141 Q100 147 84 141Z" fill="#FFFFFF" stroke={L} strokeWidth={2.2} /><path d="M100 142 Q124 150 134 176 V262" stroke="#B8B4A8" strokeWidth={3} fill="none" /><path d="M104 146 Q128 154 138 178 V262" stroke="#B8B4A8" strokeWidth={1.8} fill="none" strokeDasharray="5 4" /></g>}{xong ? <g><path d="M57 140 Q100 178 143 140 L146 156 Q100 196 54 156Z" fill="#E4ECF0" stroke={L} strokeWidth={2.2} /><path d="M60 148 Q100 186 140 148" stroke={LAM_N} strokeWidth={2.6} fill="none" />{!back && [[70, 204], [104, 212], [126, 200]].map(([x, y]) => <path key={x} d={`M${x - 14} ${y} q7 -9 14 0 q7 9 14 0`} stroke={LAM_N} strokeWidth={2.6} fill="none" />)}<path d="M53 222 Q100 232 147 222 L147 236 Q100 246 53 236Z" fill={LAM_N} stroke={L} strokeWidth={2} />{!back && <path d="M108 238 l-5 26 M118 238 l3 26" stroke={LAM_N} strokeWidth={6} strokeLinecap="round" />}</g> : !back && <g>{[[62, 236], [74, 250], [90, 242]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q6 10 ${2 + i * 3} 22`} stroke="#8A8A92" strokeWidth={1.6} fill="none" />)}</g>}</g>;
const AoCanhTrang: Mon = ({ back }) => back ? null : <g><path d="M84 130 Q100 146 116 130" stroke="#B8B4A8" strokeWidth={3} fill="none" /><path d="M100 142 V262" stroke="#C4C0B4" strokeWidth={2.4} />{[166, 192, 218, 244].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#D8D4C8" stroke={L} strokeWidth={0.8} />)}</g>;
const AoXam: Mon = ({ back }) => back ? null : <path d="M82 132 Q100 148 118 132" stroke="#6A707A" strokeWidth={4} fill="none" />;
const AoGai: Mon = ({ back }) => back ? null : <g><path d="M86 130 L100 148 L114 130" stroke="#3E2838" strokeWidth={3} fill="none" /><path d="M100 148 V262" stroke="#3E2838" strokeWidth={2.4} />{[172, 198, 224].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#D8C8A0" stroke={L} strokeWidth={0.8} />)}</g>;
const TapDe: Mon = ({ back }) => back ? <path d="M54 218 H146" stroke="#E8E2D0" strokeWidth={6} /> : <g strokeLinejoin="round"><path d="M76 160 H124 L128 206 Q146 212 146 262 H54 Q54 212 72 206Z" fill="#E8E2D0" stroke={L} strokeWidth={2.6} /><path d="M80 160 L88 132 M120 160 L112 132" stroke="#E8E2D0" strokeWidth={5} /><rect x={82} y={218} width={36} height={24} fill="none" stroke="#B8AE94" strokeWidth={2.4} /></g>;
const QuanPhuc = (c: string, bien: string): Mon => ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M80 130 L100 150 L120 130 L126 140 L100 164 L74 140Z" fill={c} stroke={L} strokeWidth={2.2} /><path d="M100 162 V262" stroke={L} strokeOpacity={0.4} strokeWidth={2.4} />{[182, 208, 234].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#E8D8A0" />)}{[64, 110].map((x) => <rect key={x} x={x} y={174} width={26} height={22} fill="none" stroke={L} strokeOpacity={0.4} strokeWidth={2.2} />)}<rect x={64} y={164} width={24} height={8} fill={bien} stroke={L} strokeWidth={1.4} /></g>;
const SoMiTrang: Mon = ({ back }) => back ? null : <g><path d="M82 130 L100 148 L118 130 L124 138 L100 158 L76 138Z" fill="#DDE4EA" stroke={L} strokeWidth={2.2} /><path d="M100 158 V262" stroke="#B0BAC4" strokeWidth={2.4} /><path d="M86 138 Q100 176 114 138" stroke="#C8302A" strokeWidth={2.6} fill="none" /><rect x={90} y={176} width={20} height={26} rx={2} fill="#FFF" stroke={L} strokeWidth={1.8} /></g>;
const HoaNhi: Mon = ({ back }) => <g>{[[70, 170], [96, 190], [128, 176], [78, 220], [116, 224], [136, 246]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={4} fill="#FFF" opacity={0.65} />)}{!back && <path d="M86 132 L100 150 L114 132 M100 150 V262" stroke="#000" strokeOpacity={0.3} strokeWidth={3} fill="none" />}</g>;

/* ---------- khăn, mũ (đầu tâm 100,84, bán kính 50) ---------- */
const KhanXep = (c: string, d: string): Mon => ({ back }) => <g strokeLinejoin="round"><path d="M47 74 Q42 27 100 23 Q158 27 153 74 Q100 58 47 74Z" fill={c} stroke={L} strokeWidth={3} />{[36, 48, 60].map((y, i) => <path key={y} d={`M${50 - i} ${y + 8} Q100 ${y - 10} ${150 + i} ${y + 8}`} stroke={d} strokeWidth={3} fill="none" />)}{back && <path d="M60 74 Q100 66 140 74 L138 84 Q100 76 62 84Z" fill={d} stroke={L} strokeWidth={2} />}</g>;
/** khăn vành dây trắng giá Cô Bơ: vành tròn nhiều vòng, viền bạc, dải khăn thả sau */
const KhanVanh: Mon = ({ back }) => <g strokeLinejoin="round"><path d="M42 72 Q38 18 100 14 Q162 18 158 72 Q100 48 42 72Z" fill={TRANG} stroke={L} strokeWidth={3} />{[26, 38, 50].map((y, i) => <path key={y} d={`M${47 - i} ${y + 12} Q100 ${y - 12} ${153 + i} ${y + 12}`} stroke={TRANG_D} strokeWidth={3} fill="none" />)}{!back && <g><circle cx={100} cy={46} r={7} fill={LAM_N} stroke={L} strokeWidth={2} />{[52, 148].map((x) => <path key={x} d={`M${x} 102 v12`} stroke="#DDE8EE" strokeWidth={4} strokeLinecap="round" />)}</g>}{back && <path d="M88 74 Q80 130 86 196 L98 194 Q94 130 98 74Z M102 74 Q108 130 102 194 L114 196 Q120 130 112 74Z" fill={TRANG} stroke={L} strokeWidth={2.4} />}</g>;
/** khăn mỏ quạ bà Gái: chít kín tóc, chỏm nhọn trên trán, buộc dưới cằm; nhìn sau là khối khăn có nếp và chóp đuôi */
const MoQua: Mon = ({ back }) => back ? <g strokeLinejoin="round"><path d="M46 92 Q38 26 100 24 Q162 26 154 92 Q156 124 130 142 L100 176 L70 142 Q44 124 46 92Z" fill="#3A3038" stroke={L} strokeWidth={3} /><path d="M66 60 Q100 78 134 60 M78 140 Q100 116 122 140" stroke="#5A4E58" strokeWidth={3} fill="none" /></g> : <path fillRule="evenodd" d="M44 90 Q36 24 100 22 Q164 24 156 90 Q158 122 132 138 L112 146 H88 L68 138 Q42 122 44 90Z M100 46 Q66 54 60 88 Q60 122 88 131 H112 Q140 122 140 88 Q134 54 100 46Z" fill="#3A3038" stroke={L} strokeWidth={3} strokeLinejoin="round" />;
const MuKepi = (c: string): Mon => () => <g strokeLinejoin="round"><path d="M46 52 Q44 16 100 14 Q156 16 154 52 L148 66 H52Z" fill={c} stroke={L} strokeWidth={3} /><path d="M50 60 Q100 48 150 60 L156 74 Q100 60 44 74Z" fill="#1E1A24" stroke={L} strokeWidth={2.6} /><circle cx={100} cy={36} r={8} fill={KIM} stroke={L} strokeWidth={2} /></g>;
/** mũ vải trùm tóc của thợ may */
const MuVai: Mon = () => <g strokeLinejoin="round"><path d="M46 70 Q42 24 100 20 Q158 24 154 70 Q100 54 46 70Z" fill="#E4EEF0" stroke={L} strokeWidth={3} /><path d="M46 70 Q100 54 154 70 L153 80 Q100 64 47 80Z" fill={DP} stroke={L} strokeWidth={2.4} /><path d="M70 34 Q76 48 72 58 M126 32 Q122 46 128 56" stroke="#A8BCC0" strokeWidth={3} fill="none" /></g>;
/** râu bạc cụ Hớn: râu mép và chòm râu dài có sợi, sẫm hơn mặt để không thành mảng răng trắng */
const Rau: React.FC = () => <g strokeLinejoin="round"><path d="M76 116 Q82 150 100 180 Q118 150 124 116 Q112 127 100 125 Q88 127 76 116Z" fill="#D9D3C6" stroke={L} strokeWidth={2.4} /><path d="M88 126 Q92 150 99 170 M100 128 V172 M112 126 Q108 150 101 170" stroke="#A8A294" strokeWidth={2.2} fill="none" /><path d="M99 99 Q88 96 78 108 Q90 107 99 103Z M101 99 Q112 96 122 108 Q110 107 101 103Z" fill="#D9D3C6" stroke={L} strokeWidth={1.8} /></g>;

/* ---------- TÓC ---------- */
type KieuToc = "duoi" | "bob" | "bui" | "dai" | "nam" | "bac" | "roi" | "khong";
const TocSauDau: React.FC<{ k: KieuToc; c: string }> = ({ k, c }) => k === "duoi" ? <path d="M126 40 Q176 48 172 112 Q170 156 150 184 Q148 148 142 120 Q140 80 118 60Z" fill={c} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : k === "bob" ? <path d="M44 84 Q40 26 100 25 Q160 26 156 84 Q160 122 144 134 L56 134 Q40 122 44 84Z" fill={c} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : k === "dai" ? <path d="M46 84 Q40 26 100 25 Q160 26 154 84 Q160 150 146 190 L54 190 Q40 150 46 84Z" fill={c} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : k === "bui" ? <g><circle cx={100} cy={24} r={21} fill={c} stroke={L} strokeWidth={3} /><path d="M86 20 Q100 30 114 20" stroke="#FFF" strokeOpacity={0.18} strokeWidth={3} fill="none" /></g> : null;
const TocTruoc: React.FC<{ k: KieuToc; c: string }> = ({ k, c }) => {
  const d = { duoi: "M50 90 Q44 30 102 29 Q156 31 150 90 Q146 64 126 52 Q104 70 74 60 Q56 68 50 90Z", bob: "M50 98 Q44 32 100 31 Q156 32 150 98 L142 100 Q142 78 134 68 Q100 60 66 68 Q58 78 58 100Z", bui: "M51 82 Q46 32 100 31 Q154 32 149 82 Q142 58 112 50 Q76 54 51 82Z", dai: "M51 92 Q46 31 100 31 Q154 31 149 92 Q140 58 100 48 Q60 58 51 92Z", nam: "M51 80 Q46 30 100 29 Q154 30 149 80 Q143 60 126 56 Q104 66 82 54 Q60 60 51 80Z", bac: "M51 82 Q46 32 100 31 Q154 32 149 82 Q144 62 134 56 Q100 46 66 56 Q56 62 51 82Z", roi: "M48 86 Q42 30 100 27 Q158 30 152 86 L142 66 L132 72 L120 56 L104 68 L90 54 L76 70 L64 60Z", khong: "" }[k];
  return d ? <path d={d} fill={c} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : null;
};
const tong = (c: string) => { const n = parseInt(c.slice(1, 7), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255); };
const tocToi = (c: string) => { if (tong(c) < 420) return c; const n = parseInt(c.slice(1, 7), 16), k = 0.66; return `rgb(${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k)).join(",")})`; };
/** đầu nhìn từ sau: hai tai, gáy da liền, tóc phủ, hai nếp mờ */
const DauSau: React.FC<{ k: KieuToc; c: string; da: string }> = ({ k, c, da }) => { const m = tocToi(c), n = <path d="M80 42 Q72 66 74 92 M120 42 Q128 66 126 92" stroke={tong(c) < 300 ? "#FFF" : "#000"} strokeOpacity={0.15} strokeWidth={2.6} fill="none" strokeLinecap="round" />;
  return <g strokeLinejoin="round">{k !== "bob" && k !== "dai" && [50, 150].map((x) => <ellipse key={x} cx={x} cy={92} rx={9} ry={14} fill={da} stroke={L} strokeWidth={3} />)}<path d="M78 108 L76 154 H124 L122 108Z" fill={da} /><path d="M78 118 L76 150 M122 118 L124 150" stroke={L} strokeWidth={3} fill="none" />
    <path d={k === "bob" ? "M46 88 Q42 27 100 26 Q158 27 154 88 Q158 120 144 134 Q100 142 56 134 Q42 120 46 88Z" : k === "dai" ? "M46 88 Q42 27 100 26 Q158 27 154 88 Q160 150 146 192 Q100 202 54 192 Q40 150 46 88Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 114 130 121 Q100 128 70 121 Q50 114 50 90Z"} fill={m} stroke={L} strokeWidth={3} />{n}
    {k === "duoi" && <g><path d="M84 62 Q74 120 92 190 Q104 196 112 188 Q128 120 116 62Z" fill={m} stroke={L} strokeWidth={3} /><path d="M98 78 Q94 130 102 182" stroke="#FFF" strokeOpacity={0.16} strokeWidth={3} fill="none" /><rect x={82} y={56} width={36} height={13} rx={6} fill="#E86A5A" stroke={L} strokeWidth={2.4} /></g>}
    {k === "bui" && <g><circle cx={100} cy={27} r={23} fill={m} stroke={L} strokeWidth={3} /><path d="M84 40 Q100 52 116 40 M88 22 Q100 14 112 22" stroke={tong(c) < 300 ? "#FFF" : "#000"} strokeOpacity={0.2} strokeWidth={2.6} fill="none" strokeLinecap="round" /></g>}</g>; };

/* ---------- DÀN VAI ---------- */
export type Vai = { toc: KieuToc; mt: string; da: string; ao: string; quan: string; vay?: string; vien?: string; mon?: Mon; khan?: Mon; rau?: boolean; nhan?: boolean; beo?: number; hoc?: boolean; dep?: "dep" | "giay" | "chan"; bang?: boolean; ho?: string; kinh?: boolean };
const D = "#241A1C";
const TUYEN: Vai = { toc: "duoi", mt: D, da: DA_TUYEN, ao: VANG_T, quan: "#4A5470", mon: Phong, ho: "#E88A7A", dep: "dep" };
const HON: Vai = { toc: "bac", mt: "#DAD6CC", da: DA_HON, ao: NAU, quan: "#E6DFCF", mon: AoNau, rau: true, nhan: true, beo: 0.9, dep: "dep" };
const W_ = (k: Partial<Vai>): Vai => ({ toc: "nam", mt: D, da: "#DDAE86", ao: DP, quan: "#3A4454", mon: DongPhuc, dep: "giay", ...k });
const N_ = (k: Partial<Vai>): Vai => ({ toc: "nam", mt: D, da: "#D8A880", ao: "#5A7A9A", quan: "#3B3540", dep: "dep", ...k });
export const TL: Record<string, Vai> = {
  tuyen: TUYEN, tuyenXuong: { ...TUYEN, ao: DP, mon: DongPhuc, quan: "#3A4454", dep: "giay" }, tuyenOm: { ...TUYEN, ao: "#A8AEB8", mon: AoXam, da: "#E8CDB4", ho: undefined, hoc: true },
  tuyen19: { ...TUYEN, ao: "#C8D4D0", mon: AoXam, da: "#E2CFB8", quan: "#5A6470", ho: undefined, hoc: true, beo: 0.88 }, tuyenQuan: { ...TUYEN, ao: "#D88A6A", mon: TapDe },
  tuyenThu: { ...TUYEN, ao: TRANG, vay: TRANG, vien: "#E4E0D4", quan: "#EDEAE2", mon: ({ back }) => <AoTrang back={back} />, dep: "chan" }, tuyenLe: { ...TUYEN, ao: "#F4F1E8", mon: AoCanhTrang, quan: "#3A3440" },
  tuyenCo: { ...TUYEN, toc: "bui", ao: TRANG, vay: TRANG, vien: LAM_N, quan: "#EDEAE2", mon: ({ back }) => <AoTrang back={back} xong />, khan: KhanVanh, dep: "chan" },
  hen: { toc: "bob", mt: "#3A2418", da: DA_HEN, ao: TIM_H, quan: TIM_H, mon: DoBo, ho: "#D87A6A", dep: "dep" },
  nhien: { toc: "bui", mt: "#2E2224", da: DA_NHIEN, ao: DP, quan: "#3A4454", mon: DongPhuc, beo: 1.16, bang: true, dep: "giay" }, nhienThuong: { toc: "bui", mt: "#2E2224", da: DA_NHIEN, ao: "#D8705A", quan: "#4E4E66", mon: HoaNhi, beo: 1.16, dep: "dep" },
  hon: HON, honLe: { ...HON, ao: THE, vay: THE, vien: "#6A6488", mon: AoTheHat, khan: KhanXep("#35304A", "#5C5678"), dep: "chan" }, honDo: { ...HON, ao: DIEU, vay: DIEU, vien: KIM, mon: AoDo, khan: KhanXep(DIEU_D, KIM), dep: "chan" },
  gai: { toc: "khong", mt: "#4A3E40", da: DA_GAI, ao: "#7E5A6E", quan: "#4A4252", mon: AoGai, khan: MoQua, nhan: true, dep: "dep" },
  bay: { toc: "nam", mt: "#8A8684", da: "#C4906A", ao: "#5C7EA8", quan: "#2E3850", mon: QuanPhuc("#48678E", "#F2EEE0"), khan: MuKepi("#3E5A80"), nhan: true, dep: "giay" },
  cungVan: { toc: "nam", mt: D, da: "#E6BC98", ao: THE, vay: THE, vien: "#6A6488", quan: "#EDEAE2", mon: AoTheHat, khan: KhanXep("#35304A", "#5C5678"), beo: 0.92, dep: "chan" },
  congAn: { toc: "nam", mt: D, da: "#D8A67E", ao: "#5E8A58", quan: "#46683E", mon: QuanPhuc("#4A7046", "#C8302A"), khan: MuKepi("#46683E"), dep: "giay" },
  baChu: { toc: "bui", mt: "#4A3A34", da: "#DDAE88", ao: "#C85A6A", quan: "#3A3440", mon: HoaNhi, beo: 1.14, nhan: true, dep: "dep" },
  chuSap: { toc: "dai", mt: "#3A2A24", da: "#E8C09A", ao: "#4A8A6A", quan: "#3A3440", mon: HoaNhi, kinh: true, dep: "dep" },
  quanDoc: { toc: "nam", mt: "#3A3436", da: "#D8B498", ao: "#EEF2F4", quan: "#2E3240", mon: SoMiTrang, kinh: true, dep: "giay" },
  w1: W_({ toc: "bui", khan: MuVai }), w2: W_({ toc: "dai", mt: "#3A2620", da: "#EAC2A0" }), w3: W_({ da: "#C8946C" }), w4: W_({ toc: "bob", khan: MuVai, da: "#E4B894" }), w5: W_({ toc: "bui", mt: "#4A3830", nhan: true, da: "#D2A078" }),
  w6: W_({ toc: "dai", mt: "#5A3A28", da: "#EBC6A6" }), w7: W_({ toc: "roi", da: "#D2A07A" }), w8: W_({ toc: "bob", mt: "#1E1618", da: "#DDAE88" }), w9: W_({ toc: "dai", khan: MuVai, da: "#E8BE9A" }), w10: W_({ toc: "nam", mt: "#6A6260", nhan: true, da: "#C8966E" }),
  t1: N_({ toc: "bui", ao: "#D88A4A", mon: HoaNhi, da: "#EAC2A0" }), t2: N_({ toc: "bob", ao: "#4A8AB8", mon: HoaNhi }), t3: N_({ ao: "#8AA04A", da: "#C8946C" }), t4: N_({ toc: "dai", ao: "#E0A8B4", mon: HoaNhi, da: "#EBC6A6" }), t5: N_({ toc: "bui", mt: "#4A3830", ao: "#6A8AA0", nhan: true, da: "#D2A078" }),
  d1: N_({ toc: "bui", mt: "#6A5E58", ao: "#9A5A6A", nhan: true, mon: HoaNhi }), d2: N_({ mt: "#8A8480", ao: "#6A7A5A", nhan: true, da: "#C8946C" }), d3: N_({ toc: "dai", ao: "#5A86A8", da: "#EAC2A0" }), d4: N_({ ao: "#B87A3A" }), d5: N_({ toc: "khong", ao: "#5E5470", khan: MoQua, nhan: true, mon: AoGai }), d6: N_({ toc: "bob", ao: "#C8963E", da: "#E4B894" }),
};
export const THO = ["w1", "w2", "w3", "w4", "w5", "w6", "w7", "w8", "w9", "w10"];

/* ---------- KHUNG NGƯỜI ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; ben: -1 | 1; v: Vai; g?: number }> = ({ vai, tay, ben, v, g }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(d * 0.53, 45), h = Math.sqrt(l * l - (d / 2) ** 2);
  const khuyu = (k: number): P2 => [(vai[0] + tay[0]) / 2 - (dy / d) * h * k, (vai[1] + tay[1]) / 2 + (dx / d) * h * k];
  const diem = (p: P2) => p[1] + 0.9 * ben * p[0], a = khuyu(1), b = khuyu(-1), [ex, ey] = g ? khuyu(g) : diem(a) > diem(b) ? a : b;
  const ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, goc = (Math.atan2(uy, ux) * 180) / Math.PI, q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={v.ao} strokeWidth={19} />{v.bang && ben < 0 && <g transform={`translate(${(vai[0] + ex) / 2} ${(vai[1] + ey) / 2}) rotate(${(Math.atan2(ey - vai[1], ex - vai[0]) * 180) / Math.PI})`}><rect x={-11} y={-12} width={22} height={24} fill="#D8302A" stroke={L} strokeWidth={2.4} /><path d="M-4 -7 V7 M2 -7 V7" stroke="#FFE08A" strokeWidth={2.6} /></g>}
    <g transform={`translate(${tay[0]} ${tay[1]}) rotate(${goc})`}><circle r={10.5} fill={v.da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{v.vien ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={v.ao} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={v.vien} strokeWidth={5} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type Dang = "dung" | "quy" | "xep" | "ghe";
export type NguoiP = { who: string; x: number; y: number; s: number; dang?: Dang; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; mieng?: Expression; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; khongT?: boolean; khongP?: boolean; tSau?: boolean; pSau?: boolean; chiTay?: boolean; lung?: boolean; chap?: boolean; flip?: boolean; run?: number; tham?: boolean; ngam?: boolean; v?: Partial<Vai> };
/** độ hạ thân của từng dáng (đơn vị khung người); đầu ở y − (300 − ha)·s */
export const HA: Record<Dang, number> = { dung: 0, quy: 76, xep: 92, ghe: 52 };
/** (x, y) = điểm chạm đất giữa người; s = 1 cao 384. t, p = điểm bàn tay trái/phải KHUNG (tọa độ cảnh). chap = chắp tay trước ngực.
 *  chiTay = chỉ vẽ hai cánh tay (đè lên đồ đang cầm) · lung = quay lưng · ngam = ngậm kim, bàn chải (miệng mím) · dang: dung đứng · quy quỳ · xep ngồi xếp bằng · ghe ngồi ghế, bậc */
export const Nguoi: React.FC<NguoiP> = ({ who, x, y, s, dang = "dung", e = "neutral", mat = "mo", mieng, nhin = 0, o = 0, ng = 0, dau = 0, cui = 0, t, p, gt, gp, khongT, khongP, tSau, pSau, chiTay, lung, chap, flip, run = 0, tham, ngam, v: them }) => {
  const f = useCurrentFrame(), v: Vai = { ...TL[who], ...them }, kx = (v.beo ?? 1) * (flip ? -1 : 1), dy = HA[dang], rr = run ? Math.sin(f / 1.7) * run : 0;
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, X = q[0] - x, Y = q[1] - y; return [(X * Math.cos(a) - Y * Math.sin(a)) / (s * kx) + 100, (X * Math.sin(a) + Y * Math.cos(a)) / s + 384]; };
  const nghi: [P2, P2] = dang === "dung" ? [[48, 253], [152, 253]] : dang === "ghe" ? [[72, 296], [128, 296]] : [[70, 262 + dy - 22], [130, 262 + dy - 22]];
  const tt: P2 = chap ? [91, 200 + dy] : t ? vao(t) : nghi[0], pp: P2 = chap ? [109, 200 + dy] : p ? vao(p) : nghi[1];
  const T = khongT ? null : <Canh vai={[63, 149 + dy + rr]} tay={tt} ben={-1} v={v} g={gt} />, Ph = khongP ? null : <Canh vai={[137, 149 + dy - rr]} tay={pp} ben={1} v={v} g={gp} />;
  const cy = (f + 20 + Math.round(x)) % 105, b = f > 2 && cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1, giay = v.dep === "giay" ? "#22202A" : v.dep === "chan" ? v.da : "#6A4632";
  const dauG = `translate(0 ${dy + cui}) rotate(${dau + rr * 0.3} 100 132)`;
  return <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`} strokeLinejoin="round">
    {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={dang === "dung" ? 54 : 76} ry={8} fill="#000" opacity={0.18} />
      {!lung && v.toc !== "khong" && <g transform={dauG}><TocSauDau k={v.toc} c={v.mt} /></g>}{tSau && T}{pSau && Ph}
      {dang === "xep" && <g><path d={`M56 ${242 + dy} Q8 ${254 + dy} 6 ${276 + dy} Q12 ${294 + dy} 70 ${288 + dy} H130 Q188 ${294 + dy} 194 ${276 + dy} Q192 ${254 + dy} 144 ${242 + dy}Z`} fill={v.vay ?? v.quan} stroke={L} strokeWidth={3} /><path d={`M42 ${284 + dy} Q100 ${262 + dy} 158 ${284 + dy}`} stroke={L} strokeOpacity={0.5} strokeWidth={2.6} fill="none" />{!v.vay && [64, 136].map((c) => <ellipse key={c} cx={c} cy={286 + dy} rx={17} ry={7} fill={v.da} stroke={L} strokeWidth={2.4} />)}</g>}
      {dang === "quy" && <path d={`M52 ${240 + dy} H148 L164 ${298 + dy} Q100 ${312 + dy} 36 ${298 + dy}Z`} fill={v.vay ?? v.quan} stroke={L} strokeWidth={3} />}
      {dang === "ghe" && <g>{[60, 104].map((c) => <g key={c}><rect x={c + 4} y={318} width={28} height={52} fill={v.vay ?? v.quan} stroke={L} strokeWidth={3} /><rect x={c} y={364} width={36} height={16} rx={7} fill={giay} stroke={L} strokeWidth={2.6} /><rect x={c - 2} y={286} width={40} height={44} rx={16} fill={v.vay ?? v.quan} stroke={L} strokeWidth={3} /></g>)}</g>}
      {dang === "dung" && (v.vay ? <g>{[72, 104].map((c) => <rect key={c} x={c} y={358} width={26} height={16} rx={7} fill={giay} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L158 362 Q100 371 42 362Z" fill={v.vay} stroke={L} strokeWidth={3} /><path d="M70 262 Q66 312 62 360 M130 262 Q134 312 138 360" stroke="#000" strokeOpacity={0.12} strokeWidth={3} fill="none" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={v.quan} stroke={L} strokeWidth={3} /><rect x={c - 3} y={361} width={31} height={14} rx={6.5} fill={giay} stroke={L} strokeWidth={2.6} /></g>)}</g>)}
      <g transform={`translate(0 ${dy})`}><path d="M58 136 Q100 122 142 136 L148 262 Q100 268 52 262Z" fill={v.ao} stroke={L} strokeWidth={3} /><path d="M122 130 Q136 133 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />{v.mon && <v.mon back={!!lung} />}</g>
      <g transform={dauG}>
        {!lung && <g><path d="M90 116 V138 Q100 146 110 138 V116Z" fill={v.da} stroke={L} strokeWidth={2.4} />{[51, 149].map((c) => <ellipse key={c} cx={c} cy={90} rx={7} ry={11} fill={v.da} stroke={L} strokeWidth={2.6} />)}<circle cx={100} cy={84} r={50} fill={v.da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} /></g>}
        {lung ? <g><DauSau k={v.toc} c={v.mt} da={v.da} />{v.khan && <v.khan back />}</g> : <g>
          {(v.hoc || tham) && <g><path d="M64 100 Q73 112 71 124 M136 100 Q127 112 129 124" stroke="#9A6A4A" strokeWidth={3} fill="none" opacity={0.55} /><g fill="#6A4A5A" opacity={0.26}><ellipse cx={85} cy={97} rx={11} ry={4} /><ellipse cx={115} cy={97} rx={11} ry={4} /></g></g>}
          {v.ho && <g fill={v.ho} opacity={0.3}><ellipse cx={72} cy={102} rx={9} ry={6} /><ellipse cx={128} cy={102} rx={9} ry={6} /></g>}
          <TocTruoc k={v.toc} c={v.mt} />{v.rau && <Rau />}{v.khan && <v.khan back={false} />}
          {v.nhan && <path d="M70 91 l-7 -3 M130 91 l7 -3 M83 99 Q79 107 82 113 M117 99 Q121 107 118 113" stroke={L} strokeWidth={2} fill="none" opacity={0.38} strokeLinecap="round" />}
          {v.kinh && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11.5} /><circle cx={115} cy={87} r={11.5} /><path d="M96.5 87 H103.5" /></g>}
          <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
          {mat === "cuoi" ? <path d="M77 88 Q85 79 93 88 M107 88 Q115 79 123 88" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <path d="M77 86 Q85 92 93 87 M107 87 Q115 92 123 86" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.4 : 4.8} ry={(mat === "to" ? 7.4 : 5.8) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
          <g transform={`translate(${nhin * 0.6} ${v.rau ? 3 : 0})`}>{ngam ? <path d="M92 109 H108" stroke={L} strokeWidth={3} strokeLinecap="round" /> : o > 0.05 ? (e === "happy" ? <path d={`M88 104 Q100 ${108 + o * 16} 112 104Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} /> : <path d={`M88 ${111 + o} Q100 ${106 - o * 15} 112 ${111 + o} Q100 ${111 + o * 5} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} />) : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g>
    </g>}
    {!tSau && T}{!pSau && Ph}
    {/* chắp tay: hai bàn tay áp vào nhau, ngón hướng lên, trước ngực */}
    {chap && !lung && <g transform={`translate(100 ${196 + dy})`}><path d="M-11 14 Q-13 -8 -4 -30 Q0 -34 0 -28 V16Z" fill={v.da} stroke={L} strokeWidth={2.6} /><path d="M11 14 Q13 -8 4 -30 Q0 -34 0 -28 V16Z" fill={v.da} stroke={L} strokeWidth={2.6} />{v.vien && <path d="M-14 12 H14 V22 H-14Z" fill={v.vien} stroke={L} strokeWidth={2.4} />}</g>}
  </g>;
};
/** khăn phủ diện đỏ (cái khăn Hên khâu): trùm kín đầu, đường chỉ trắng LỆCH dễ nhận; ha 0→1 khăn hạ xuống. (x, y, s, dang) như Nguoi */
export const KhanPhu: React.FC<{ x: number; y: number; s: number; dang?: Dang; ha?: number; ng?: number }> = ({ x, y, s, dang = "quy", ha = 1, ng = 0 }) => { const f = useCurrentFrame(), cy = y + (HA[dang] + 84 - 384) * s - (1 - ha) * 240 * s, w = Math.sin(f / 30) * 2; return <g transform={`translate(${x} ${cy}) rotate(${ng}) scale(${s})`} strokeLinejoin="round"><path d={`M-62 -10 Q-60 -64 0 -66 Q60 -64 62 -10 Q70 50 ${84 + w} 102 Q0 118 ${-84 - w} 102 Q-70 50 -62 -10Z`} fill={DIEU} stroke={L} strokeWidth={3} /><path d="M-40 -34 Q-46 30 -54 96 M44 -30 Q48 40 58 98 M-4 -40 Q2 40 -8 104" stroke={DIEU_D} strokeWidth={3} fill="none" opacity={0.7} /><path d="M-78 84 l16 5 l12 -7 l16 9 l14 -4 l15 6 l13 -8 l17 7 l14 -6 l16 3 l13 -8" stroke="#F6EEDC" strokeWidth={3} fill="none" strokeDasharray="9 6" /></g>; };
