import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";

/* Tập "Bảy dấu hiệu bạn có căn" (bay-dau-hieu-co-can, loạt Có căn, 25/12/2026): NGƯỜI (rối vẽ sẵn trong nền) và quần áo.
 * Đồ vật ở BayDauChung.tsx; mỗi dấu hiệu một file bối cảnh: Nha (Nhã), Xe (Hiệp), Cho (Giang), Ktx (Luân), Phu (bà Yên), Lop (Doanh), Quan (Trí), Den (chị Cải), Dien (cảnh 1), Man (màn hình, bảy mặt).
 * Khác rối cũ: đồ cầm (`giua`) vẽ giữa thân và tay nên không phải vẽ người hai lần; `chap` = chắp hai bàn tay trước ngực; `ghe` = ngồi ghế; gáy một mảng da liền. */
export const L = "#2B2233";
export const useUid = () => `bayDau-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh story dùng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `bayDau${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n); };
/** miệng há mà vẫn nghiêm: vòm trên cong, mép trễ xuống (không thành miệng cười) */
const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- quần áo vẽ đè lên thân (thân x 54–146, y 136–262) ---------- */
type AoFC = React.FC<{ back: boolean }>;
const net = { stroke: L, strokeWidth: 2.2, strokeLinejoin: "round" as const };
/** sơ mi cổ bẻ, hàng khuy; mau = màu cổ */
const soMi = (mau: string, them?: React.ReactNode): AoFC => ({ back }) => back ? <path d="M70 136 Q100 146 130 136" stroke={L} strokeWidth={2} fill="none" opacity={0.4} /> : <g strokeLinejoin="round"><path d="M100 152 V262" stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} /><path d="M84 128 L100 152 L116 128 L126 137 L104 164 L100 154 L96 164 L74 137Z" fill={mau} {...net} />{[178, 202, 226, 248].map((y) => <circle key={y} cx={104} cy={y} r={2.4} fill="#FFF" stroke={L} strokeWidth={1} />)}{them}</g>;
/** cổ tròn trơn, bóng cổ; hoa = chấm hoa vải màu */
const coTron = (hoa?: string): AoFC => ({ back }) => <g>{!back && <path d="M82 132 Q100 148 118 132" stroke="#000" strokeOpacity={0.3} strokeWidth={4} fill="none" />}{hoa && [[72, 168], [96, 184], [124, 166], [80, 214], [110, 222], [134, 208], [66, 244], [98, 250], [128, 244]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={Math.cos(r / 57.3) * 4.4} cy={Math.sin(r / 57.3) * 4.4} r={3.2} fill={hoa} />)}<circle r={2} fill="#FFF3C0" /></g>)}</g>;
/** áo cánh nâu: cổ tim, khuy giữa, hai túi */
const aoCanh = (khuy = "#E8DCC4"): AoFC => ({ back }) => back ? null : <g><path d="M86 130 L100 148 L114 130" stroke="#000" strokeOpacity={0.3} strokeWidth={3.4} fill="none" /><path d="M100 148 V262" stroke="#000" strokeOpacity={0.2} strokeWidth={2.4} />{[164, 188, 212, 236].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill={khuy} stroke={L} strokeWidth={1} />)}{[62, 112].map((x) => <path key={x} d={`M${x} 222 h26 v26 h-26Z`} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={2} />)}</g>;
/** áo dài khăn đóng: cổ đứng, khuy chéo sang vai phải; v = màu viền, k = gấm hoa tròn (không vẽ nét chữ) */
const aoDai = (v: string, gam?: string): AoFC => ({ back }) => <g strokeLinejoin="round"><path d="M84 126 H116 V138 Q100 146 84 138Z" fill={v} {...net} />{!back && <path d="M100 142 Q124 150 140 178" stroke={v} strokeWidth={3.4} fill="none" />}{!back && [[108, 145], [122, 153], [133, 165]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#F2DDA0" stroke={L} strokeWidth={1} />)}{gam && [[76, 176], [116, 196], [78, 224], [122, 236]].map(([x, y], i) => <g key={i} stroke={gam} strokeWidth={1.8} fill="none"><circle cx={x} cy={y} r={11} />{[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={x + Math.sin(g / 57.3) * 5} cy={y - Math.cos(g / 57.3) * 5} r={3.2} />)}</g>)}</g>;
/** áo khoác gió lái xe: khóa kéo, cổ dựng, sọc cam hai vai */
const aoGio: AoFC = ({ back }) => <g strokeLinejoin="round"><path d="M80 126 H120 V142 Q100 150 80 142Z" fill="#1E3450" {...net} />{!back && <g><path d="M100 146 V262" stroke="#DCE4EC" strokeWidth={3.4} strokeDasharray="4 3" /><path d="M58 158 L92 170 M142 158 L108 170" stroke="#F08A2E" strokeWidth={6} /><path d="M64 218 L84 212 M136 218 L116 212" stroke="#000" strokeOpacity={0.4} strokeWidth={3} /></g>}{back && <path d="M56 160 H144" stroke="#F08A2E" strokeWidth={7} />}</g>;
/** áo len gi-lê cô bán vải, thước dây vàng vắt cổ */
const aoVai: AoFC = ({ back }) => <g strokeLinejoin="round">{!back && <path d="M80 130 L100 160 L120 130" fill="#F4E6D8" {...net} />}<path d="M80 126 Q70 170 74 216 M120 126 Q130 166 126 206" stroke={L} strokeWidth={9} fill="none" /><path d="M80 126 Q70 170 74 216 M120 126 Q130 166 126 206" stroke="#F2D23A" strokeWidth={6} fill="none" />{!back && [150, 166, 182, 198].map((y) => <path key={y} d={`M70 ${y} h7 M124 ${y - 6} h7`} stroke={L} strokeWidth={1.4} />)}</g>;
/** áo phông in hình; kieu: sao | soc | chu */
const phong = (kieu: "sao" | "soc" | "tron", c: string): AoFC => ({ back }) => <g><path d="M82 132 Q100 146 118 132" stroke="#000" strokeOpacity={0.3} strokeWidth={4} fill="none" />{kieu === "soc" && [170, 196, 222, 246].map((y) => <path key={y} d={`M56 ${y} H144`} stroke={c} strokeWidth={8} />)}{!back && kieu === "sao" && <path d="M100 166 L107 184 L126 185 L111 197 L116 215 L100 205 L84 215 L89 197 L74 185 L93 184Z" fill={c} {...net} />}{!back && kieu === "tron" && <circle cx={100} cy={194} r={22} fill="none" stroke={c} strokeWidth={7} />}</g>;
/** quân phục cũ màu cỏ úa: ve cổ, hai túi ngực, khuy đồng */
const quanPhuc: AoFC = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M82 128 L100 154 L118 128 L128 140 L104 170 L100 156 L96 170 L72 140Z" fill="#6E7E4A" {...net} /><path d="M100 160 V262" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} />{[62, 112].map((x) => <g key={x}><rect x={x} y={178} width={27} height={26} fill="#74844E" {...net} /><path d={`M${x} 186 h27`} stroke={L} strokeWidth={2} /></g>)}{[176, 206, 236].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#E8C24A" stroke={L} strokeWidth={1} />)}</g>;
/** áo cô mầm non: tạp dề yếm hoa vàng, túi con thỏ */
const aoCoGiao: AoFC = ({ back }) => <g strokeLinejoin="round"><path d="M76 136 V170 M124 136 V170" stroke="#F2A0B4" strokeWidth={8} /><path d="M72 168 H128 L140 262 H60Z" fill="#FBD0DA" {...net} />{!back && <g><path d="M80 212 H120 V240 Q100 252 80 240Z" fill="#FFF" {...net} /><path d="M92 212 V198 M108 212 V198" stroke="#FFF" strokeWidth={7} strokeLinecap="round" /><circle cx={94} cy={224} r={2} fill={L} /><circle cx={106} cy={224} r={2} fill={L} /><path d="M97 231 q3 3 6 0" stroke={L} strokeWidth={1.6} fill="none" /></g>}</g>;
/** sơ mi + tạp dề nâu của chủ quán cà phê */
const aoQuan: AoFC = ({ back }) => <g strokeLinejoin="round">{!back && <path d="M84 128 L100 150 L116 128 L126 137 L100 164 L74 137Z" fill="#C8CED6" {...net} />}<path d="M78 136 L82 176 M122 136 L118 176" stroke="#5A3A24" strokeWidth={7} /><path d="M74 174 H126 L136 262 H64Z" fill="#6E4A30" {...net} />{!back && <path d="M84 214 h32 v26 h-32Z" fill="#5A3A24" {...net} />}</g>;
/** khăn len tím nhạt quàng cổ bà Yên trên áo hoa cà */
const aoYen: AoFC = ({ back }) => <g strokeLinejoin="round">{!back && [180, 206, 232].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#F4E6F0" stroke={L} strokeWidth={1} />)}<path d="M68 134 Q100 160 132 134 Q130 152 100 162 Q70 152 68 134Z" fill="#D8C0E0" {...net} />{!back && <path d="M112 152 L122 206 L104 208 L102 158Z" fill="#D8C0E0" {...net} />}</g>;
/** áo hầu dâng lam sẫm viền bạc của chị Cải (chỉ mặc trong canh hầu) */
const aoHau: AoFC = ({ back }) => <g strokeLinejoin="round"><path d="M84 126 H116 V138 Q100 146 84 138Z" fill="#E8E4D4" {...net} />{!back && <path d="M100 142 Q124 150 140 178" stroke="#E8E4D4" strokeWidth={3} fill="none" />}<path d="M54 236 Q100 246 146 236 L147 248 Q100 258 53 248Z" fill="#E8E4D4" stroke={L} strokeWidth={1.8} /></g>;
/** áo giá đỏ thêu kim tuyến (cụ Trữ dưới khăn phủ diện) */
const aoGia: AoFC = () => <g strokeLinejoin="round"><path d="M58 138 Q100 180 142 138 L146 160 Q100 204 54 160Z" fill="#E8C24A" {...net} /><path d="M62 150 Q100 188 138 150" stroke="#B8241E" strokeWidth={4} fill="none" strokeDasharray="5 5" />{[[74, 214], [100, 226], [126, 214]].map(([x, y], i) => <g key={i} fill="none" stroke="#F2D060" strokeWidth={2.6}><circle cx={x} cy={y} r={8} /><circle cx={x} cy={y} r={3} /></g>)}</g>;
/** áo ngủ sọc nhạt của Nhã */
const aoNgu: AoFC = ({ back }) => <g>{[66, 84, 116, 134].map((x) => <path key={x} d={`M${x} 140 V262`} stroke="#FFF" strokeOpacity={0.6} strokeWidth={5} />)}{!back && <path d="M84 130 L100 150 L116 130" stroke="#8AA8C8" strokeWidth={6} fill="none" />}</g>;
/** sơ mi trắng ngân hàng: nơ cổ xanh, thẻ tên */
const aoNganHang = soMi("#FFFFFF", <g><path d="M100 152 L84 144 L84 162Z M100 152 L116 144 L116 162Z" fill="#2E6AA8" {...net} /><rect x={114} y={184} width={24} height={15} rx={2} fill="#F2D060" stroke={L} strokeWidth={1.6} /><path d="M118 190 h16 M118 195 h10" stroke={L} strokeWidth={1.6} /></g>);
/** áo khoác be mở, trong áo trắng, quai ba lô (Nhã về quê) */
const aoQue: AoFC = ({ back }) => back ? <g strokeLinejoin="round"><path d="M66 150 Q64 136 82 138 H118 Q136 136 134 150 L138 240 Q100 254 62 240Z" fill="#E08A5A" {...net} /><path d="M74 196 H126 V232 H74Z" fill="#C8703E" {...net} /><path d="M86 138 Q100 122 114 138" stroke={L} strokeWidth={4} fill="none" /></g> : <g strokeLinejoin="round"><path d="M84 130 L92 262 H108 L116 130 Q100 146 84 130Z" fill="#FBFAF4" {...net} /><path d="M72 136 L76 220 M128 136 L124 220" stroke="#E08A5A" strokeWidth={8} /></g>;

export type LookB = CharacterLook & { vanh?: string; ao?: AoFC; dauThem?: AoFC };
/* ---------- DÀN VAI (giọng khớp VO trong scripts/build-bay-dau-hieu-co-can.py) ---------- */
const D = "#1E1614", TIEU = "#7A7470";
const nn = (k: Partial<LookB>): LookB => ({ hair: "short", hairColor: D, skin: "#DDB08A", shirt: "#5A7A9A", pants: "#3B3540", feet: "dep", ...k });
const NHA = nn({ hair: "long", hairColor: "#2A1C1A", skin: "#F2CDB0", shirt: "#FFFFFF", pants: "#2A3450", ao: aoNganHang, feet: "shoe" });
const HIEP = nn({ skin: "#C8946A", shirt: "#2E4E74", pants: "#2E3038", ao: aoGio, stubble: "#3A3230", feet: "shoe" });
const GIANG = nn({ hair: "bun", hairColor: "#2A1E1E", skin: "#E2B690", shirt: "#8E3E5E", pants: "#33303A", ao: aoVai });
const LUAN = nn({ hair: "messy", skin: "#E6BC96", shirt: "#F08A3A", ao: phong("sao", "#FFF0C0"), pants: "#3A4A6A" });
const YEN = nn({ hair: "greyBun", hairColor: "#C4BEB8", skin: "#D8AA84", shirt: "#8A6AA0", pants: "#2A2630", wrinkles: true, ao: aoYen });
const DOANH = nn({ hair: "braid", hairColor: "#33221C", skin: "#F0C8A6", shirt: "#FFF2C8", pants: "#4A6A8A", tie: "#F06A8A", ao: aoCoGiao });
const TRI = nn({ skin: "#DCAE88", shirt: "#AAB4C0", pants: "#2E3038", ao: aoQuan, gaunt: true, feet: "shoe" });
const CAI = nn({ hair: "bun", hairColor: "#2E2422", skin: "#CE9A70", shirt: "#7A4A2C", pants: "#221E22", ao: aoCanh(), build: "thin" });
const TRU = nn({ hair: "greyBun", hairColor: "#F0ECE4", skin: "#D4A884", shirt: "#E6D8B0", pants: "#2A2628", wrinkles: true, build: "thin", ao: aoCanh("#8A6A3A"), vanh: "#3A2436" });
export const TL: Record<string, LookB> = {
  nha: NHA, nhaNgu: { ...NHA, shirt: "#A8C4E0", pants: "#A8C4E0", ao: aoNgu, feet: "bare" }, nhaQue: { ...NHA, shirt: "#D8C09A", pants: "#4A6488", ao: aoQue },
  baQuet: nn({ hair: "greyBun", hairColor: "#CFCAC4", skin: "#C8966E", shirt: "#4E6A5A", pants: "#26222A", wrinkles: true, headwear: "khanVan", hatColor: "#3A2A3E", ao: aoCanh() }),
  baNgoai: nn({ hair: "greyBun", hairColor: "#E4DED4", skin: "#D8AC88", shirt: "#8A5A3A", pants: "#2A2426", wrinkles: true, ao: aoCanh() }),
  beNha: nn({ hair: "haiBim", hairColor: "#2A1C1A", skin: "#F6D2B6", shirt: "#F2A0A8", pants: "#E86A7A", tie: "#E8303A", ao: coTron("#FFF") }),
  /* thầy: bảy dấu hiệu bảy kiểu (mục 7 có ba thầy), không ai mặt xấu */
  thayMo: nn({ hairColor: "#2A2222", skin: "#DCAC84", shirt: "#7A1E28", robe: "#7A1E28", pants: "#EDE6D8", trim: "#E8C24A", headwear: "khanDong", hatColor: "#4A1018", ao: aoDai("#E8C24A", "#C8842E") }),          // cảnh 1: áo gấm đỏ rượu, khăn xếp
  thayTre: nn({ hair: "messy", hairColor: "#5A3A26", skin: "#F0CAAA", shirt: "#2E7A8A", robe: "#2E7A8A", pants: "#F0ECE0", trim: "#CFEAF0", glasses: true, ao: aoDai("#CFEAF0") }),                                   // DH1: trẻ, kính, áo dài xanh cổ vịt
  thayTuoi: nn({ hairColor: TIEU, skin: "#CC9A72", shirt: "#26242E", robe: "#26242E", pants: "#EDE8DC", trim: "#8A8690", wrinkles: true, headwear: "khanDong", hatColor: "#1A1820", ao: aoDai("#8A8690") }),        // DH2: đứng tuổi, the đen
  thayMa: nn({ hair: "greyBun", hairColor: "#8E8680", skin: "#DEB08A", shirt: "#5A3A7A", pants: "#26202A", wrinkles: true, headwear: "khanVan", hatColor: "#241A2A", ao: coTron("#C8A0E0"), build: "stout" }),        // DH3: bà hàng mã, bà ba tím hoa
  thayMang: nn({ hairColor: "#141218", skin: "#EFC6A4", shirt: "#2A2C3A", pants: "#222", ao: phong("tron", "#E8C24A") }),                                                                                             // DH4: thầy online, phông đen, tai nghe
  thaySan: nn({ hairColor: "#4A4240", skin: "#CE9C74", shirt: "#B87A3A", robe: "#B87A3A", pants: "#F0EADC", trim: "#F6E8C0", ao: aoDai("#F6E8C0"), build: "stout" }),                                                 // DH5: áo dài nâu vàng, đầu trần
  thayNgay: nn({ hairColor: "#DAD6D0", skin: "#D6A880", shirt: "#F2EFE6", pants: "#3A3A44", wrinkles: true, glasses: true, ao: soMi("#F2EFE6"), build: "thin" }),                                                    // DH6: ông già xem ngày, sơ mi trắng, kính
  thayMot: nn({ hairColor: "#241C1C", skin: "#E2B48C", shirt: "#2A4A9A", robe: "#2A4A9A", pants: "#F0EADC", trim: "#E8C24A", headwear: "khanDong", hatColor: "#1E3470", ao: aoDai("#E8C24A", "#7AA0E8"), build: "stout" }), // DH7a: gấm lam
  thayHai: nn({ hair: "bun", hairColor: "#33201E", skin: "#F4D0B4", shirt: "#E87A9A", robe: "#E87A9A", pants: "#FBF2EE", trim: "#FFF0F4", ribbon: "#D83A6A", ao: aoDai("#FFF0F4") }),                                // DH7b: cô đồng áo hồng
  thayBa: nn({ hair: "short", hairColor: "#8A8480", skin: "#C8966E", shirt: "#3E2E5A", robe: "#3E2E5A", pants: "#E8E2D4", trim: "#A890D8", wrinkles: true, gaunt: true, build: "thin", ao: aoDai("#A890D8") }),       // DH7c: ông gầy áo tím than
  hiep: HIEP, hiepNha: { ...HIEP, shirt: "#8A9AA0", ao: coTron(), feet: "dep" }, voHiep: nn({ hair: "bun", hairColor: "#3A2620", skin: "#E0B48E", shirt: "#4E8A7A", ao: coTron("#F6E0A0") }),
  bacSi: nn({ skin: "#EBC4A2", hairColor: D, shirt: "#F6F8FA", robe: "#F6F8FA", glasses: true, ao: soMi("#F6F8FA"), feet: "shoe" }),
  giang: GIANG, luan: LUAN,
  ban1: nn({ skin: "#D8A27A", shirt: "#4E9A5A", pants: "#50505A", ao: phong("soc", "#CFEAC0") }), ban2: nn({ hairColor: "#2A2422", skin: "#EFC8A8", shirt: "#3A3E4E", pants: "#6A6A72", glasses: true, ao: phong("tron", "#8AA0C8") }), ban3: nn({ hair: "messy", hairColor: "#2A1E1A", skin: "#E0B08A", shirt: "#E8C23A", pants: "#3E5A4A", build: "stout", ao: coTron() }),
  yen: YEN, baTrai: nn({ hair: "greyBun", hairColor: "#A8A09A", skin: "#CE9E78", shirt: "#7A5236", pants: "#2A2426", wrinkles: true, headwear: "khanVan", hatColor: "#4A3040", ao: aoCanh() }), boDoi: nn({ hairColor: "#C8C4BC", skin: "#C08E66", shirt: "#7E8E56", pants: "#5E6A42", wrinkles: true, ao: quanPhuc, feet: "shoe" }), coTre: nn({ hair: "long", hairColor: "#3A2620", skin: "#F4D0B4", shirt: "#F2C8C0", pants: "#5A6A8A", ao: coTron() }),
  doanh: DOANH, doanhLe: { ...DOANH, shirt: "#F4B8C4", robe: "#F4B8C4", pants: "#FBF6EE", trim: "#FFF4F0", ao: aoDai("#FFF4F0") }, meDoanh: nn({ hair: "bun", hairColor: "#6E645E", skin: "#DCAE88", shirt: "#3E7AA0", pants: "#2A2630", wrinkles: true, ao: coTron("#E8F2C0") }), yTa: nn({ hair: "bun", hairColor: D, skin: "#F0CAAA", shirt: "#F2F6FA", robe: "#F2F6FA", ao: soMi("#DCEAF4") }),
  be1: nn({ hair: "haiBim", hairColor: "#2A1C16", skin: "#F6D0B0", shirt: "#F2807A", pants: "#E8505A", tie: "#FFD23A", ao: coTron("#FFF") }), be2: nn({ hair: "short", hairColor: "#241A18", skin: "#E8BC94", shirt: "#5AA8E0", pants: "#2E5A9A", ao: phong("sao", "#FFE680") }), be3: nn({ hair: "braid", hairColor: "#3A2418", skin: "#F4CCAA", shirt: "#B8E07A", pants: "#6AA04A", tie: "#F06AA8", ao: coTron("#FFF4A0") }), be4: nn({ hair: "messy", hairColor: D, skin: "#DCA880", shirt: "#F2C23A", pants: "#C86A2A", ao: phong("soc", "#FFF2C0") }),
  tri: TRI, cai: CAI, caiHau: { ...CAI, shirt: "#22406E", robe: "#22406E", pants: "#F1ECE0", trim: "#E8E4D4", ao: aoHau, feet: "bare" },
  tru: TRU, truGia: { ...TRU, shirt: "#C8241E", robe: "#C8241E", pants: "#C8241E", trim: "#E8C24A", ao: aoGia, feet: "bare" },
  cv: nn({ hairColor: "#6A6460", skin: "#CE9C74", shirt: "#2E2A3A", robe: "#2E2A3A", pants: "#F1ECE0", wrinkles: true, headwear: "khanDong", hatColor: "#1E1A28", ao: aoDai("#8A7A5A") }), cv2: nn({ hairColor: D, skin: "#E0B48E", shirt: "#3E3A4E", robe: "#3E3A4E", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#26222E", ao: aoDai("#8A7A5A") }),
  coMo: nn({ hair: "long", hairColor: "#2E1E1A", skin: "#F4D0B2", shirt: "#F2E0A8", pants: "#5A6A8A", ao: coTron() }),
  k1: nn({ hair: "bun", shirt: "#B8607A", skin: "#E8C09C", ao: coTron() }), k2: nn({ hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", wrinkles: true, ao: soMi("#6E8A72") }), k3: nn({ hair: "greyBun", hairColor: "#BFBAB4", skin: "#D8AC88", shirt: "#6A5478", wrinkles: true, ao: aoCanh() }), k4: nn({ shirt: "#C88A4A", ao: coTron() }), k5: nn({ hair: "long", shirt: "#5A8AA8", skin: "#EFCBAC", ao: coTron() }), k6: nn({ hair: "bun", hairColor: "#4A3A34", shirt: "#C8A04E", ao: coTron("#FFF") }),
};

/* ---------- RỐI ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number; khongBan?: boolean }> = ({ vai, tay, gap, look, dai, khongBan }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, dai2 = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}>{!khongBan && <g><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} /></g>}{dai2 ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; ghe?: boolean; chap?: boolean; them?: Partial<LookB>; khongT?: boolean; khongP?: boolean; mieng?: Expression; lung?: boolean; tham?: boolean; nuocMat?: boolean; giua?: React.ReactNode; khongChan?: boolean; tai?: boolean };
const sang = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255); };
/** tóc bạc nhìn từ sau sẫm bớt cho có khối */
const tocSau = (c: string) => { if (sang(c) < 420) return c; const n = parseInt(c.replace("#", "").slice(0, 6), 16), k = 0.68; return `rgb(${Math.round(((n >> 16) & 255) * k)},${Math.round(((n >> 8) & 255) * k)},${Math.round((n & 255) * k)})`; };
/** đầu nhìn từ sau: hai tai, tóc phủ có nếp, chân tóc lượn mềm, gáy một mảng da liền */
const DauSau: React.FC<{ look: LookB; da: string }> = ({ look, da }) => {
  const c = tocSau(look.hairColor ?? D), toi = sang(look.hairColor ?? D) < 300, dai = look.hair === "long", bui = look.hair === "bun" || look.hair === "greyBun";
  return <g>
    <path d="M82 104 L80 152 Q100 160 120 152 L118 104Z" fill={da} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M84 140 Q100 146 116 140" stroke="#000" strokeOpacity={0.14} strokeWidth={3} fill="none" />
    {!dai && [50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={9} ry={14} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}
    <path d={dai ? "M50 92 Q44 28 100 28 Q156 28 150 92 Q160 170 144 226 Q100 238 56 226 Q40 170 50 92Z" : "M52 88 Q46 30 100 30 Q154 30 148 88 Q146 112 126 120 Q100 128 74 120 Q54 112 52 88Z"} fill={c} stroke={L} strokeWidth={3} strokeLinejoin="round" />
    {[[74, 44, 64, 96], [88, 36, 82, 112], [100, 34, 100, 116], [112, 36, 118, 112], [126, 44, 136, 96]].map(([a, b, d, e], i) => <path key={i} d={`M${a} ${b} Q${(a + d) / 2 + (d - a) * 0.4} ${(b + e) / 2} ${d} ${dai ? e + 100 : e - 4}`} stroke={toi ? "#FFF" : "#000"} strokeOpacity={toi ? 0.16 : 0.24} strokeWidth={2.4} fill="none" strokeLinecap="round" />)}
    {bui && !look.headwear && <g><circle cx={100} cy={30} r={19} fill={c} stroke={L} strokeWidth={3} /><path d="M88 34 Q92 18 108 20" stroke={toi ? "#FFF" : "#000"} strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>}
    {look.hair === "braid" && <g>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={100} cy={124 + i * 20} rx={13 - i} ry={12} fill={c} stroke={L} strokeWidth={2.6} />)}<rect x={93} y={214} width={14} height={8} fill={look.tie ?? "#D94C4C"} stroke={L} strokeWidth={2} /></g>}
    {look.hair === "haiBim" && [48, 152].map((k) => <g key={k}><path d={`M${k} 70 q${k < 100 ? -26 : 26} 10 ${k < 100 ? -18 : 18} 50 q${k < 100 ? 20 : -20} -14 ${k < 100 ? 18 : -18} -50Z`} fill={c} stroke={L} strokeWidth={3} /><circle cx={k} cy={72} r={7} fill={look.tie ?? "#F06A8A"} stroke={L} strokeWidth={2} /></g>)}
    {look.headwear && <path d="M47 78 Q100 58 153 78 L151 44 Q100 12 49 44Z" fill={look.hatColor ?? "#2A2028"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.headwear && <path d="M52 62 Q100 40 148 62 M56 48 Q100 26 144 48" stroke="#FFF" strokeOpacity={0.18} strokeWidth={3} fill="none" />}
  </g>;
};
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384. Tâm đầu: đứng y − 300·s · quỳ y − 224·s · ngồi bệt y − 204·s · ngồi ghế y − 252·s (mặt ghế ở y − 86·s). Bán kính đầu 50·s.
 *  t/p = điểm bàn tay bên trái/phải KHUNG · giua = đồ cầm, vẽ sau thân, trước tay (tọa độ khung) · chap = chắp tay trước ngực · o = độ há miệng (useNoi) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, ghe, chap, them, khongT, khongP, mieng, lung, tham, nuocMat, giua, khongChan, tai }) => {
  const f = useCurrentFrame(), look: LookB = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = look.build === "stout" ? 1.14 : look.build === "thin" ? 0.92 : 1, Ao = look.ao;
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy2 = q[1] - y; return [(dx * Math.cos(a) - dy2 * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy2 * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : ghe ? 48 : 0, tho = Math.sin((f + x) / 24) * 0.7;
  const T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={chap ? [91, 206 + dy] : t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} khongBan={chap} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={chap ? [109, 206 + dy] : p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} khongBan={chap} />;
  const open = o ?? 0, cy = (f + 20 + Math.round(x)) % 105, b = f > 8 && cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>{children}</g>;
  const giay = look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29";
  const dauG = `translate(0 ${dy + cui + tho}) rotate(${dau} 100 132)`;
  return (
    <g>
      {G({ children: <g>
        {!ng && <ellipse cx={100} cy={384} rx={quy || ngoi ? 74 : 56} ry={8} fill="#000" opacity={0.2} />}{tSau && T}{pSau && Ph}
        {!lung && look.hair === "long" && <g transform={dauG}><path d="M50 84 Q44 170 60 226 L140 226 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g>}
        <g transform={`translate(0 ${dy})`}>
          {khongChan ? null : ngoi ? <g>{[0, 1].map((i) => <g key={i}><path d={`M${i ? 118 : 82} 252 Q${i ? 168 : 32} 250 ${i ? 150 : 50} 278 L${i ? 92 : 108} 282`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${i ? 118 : 82} 252 Q${i ? 168 : 32} 250 ${i ? 150 : 50} 278 L${i ? 92 : 108} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}</g>
            : quy ? <path d="M52 240 H148 L162 298 Q100 314 38 298Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" />
            : ghe ? <g>{[74, 126].map((c) => <g key={c}><path d={`M${c - 13} 262 L${c - 11} 328 H${c + 11} L${c + 13} 262Z`} fill={look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /><rect x={c - 15} y={324} width={30} height={13} rx={6.5} fill={giay} stroke={L} strokeWidth={2.6} /><path d={`M${c - 20} 246 Q${c} 236 ${c + 20} 246 L${c + 17} 282 Q${c} 292 ${c - 17} 282Z`} fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g>)}</g>
            : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={giay} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L158 360 Q100 369 42 360Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M76 262 L70 360 M124 262 L130 360" stroke="#000" strokeOpacity={0.16} strokeWidth={3} /></g>
            : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={giay} stroke={L} strokeWidth={2.6} /></g>)}</g>}
          <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
          {Ao && <Ao back={!!lung} />}
        </g>
        <g transform={dauG}>
          {lung ? <DauSau look={look} da={da} /> : <g>
            <rect x={90} y={118} width={20} height={20} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
            <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{look.gaunt && <path d="M66 100 Q74 112 72 122 M134 100 Q126 112 128 122" stroke="#8A5A40" strokeWidth={2.6} fill="none" opacity={0.5} />}
            {!tham && !look.wrinkles && <g fill="#E8786A" opacity={0.18}><ellipse cx={74} cy={102} rx={9} ry={6} /><ellipse cx={126} cy={102} rx={9} ry={6} /></g>}{tham && <g fill="#5A3A4A" opacity={0.32}><ellipse cx={85} cy={96} rx={11} ry={4} /><ellipse cx={115} cy={96} rx={11} ry={4} /></g>}
            {look.stubble && <path d="M70 106 Q100 142 130 106 Q124 130 100 132 Q76 130 70 106Z" fill={look.stubble} opacity={0.25} />}
            {look.hair === "long" ? <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={L} strokeWidth={3} /> : <Hair look={look} />}{look.vanh && <g fill="none" strokeLinecap="round"><path d="M56 70 Q64 38 100 35 Q136 38 144 70" stroke={L} strokeWidth={17} /><path d="M56 70 Q64 38 100 35 Q136 38 144 70" stroke={look.vanh} strokeWidth={11} /><path d="M68 50 l6 6 M84 38 l4 8 M100 34 v9 M116 38 l-4 8 M132 50 l-6 6" stroke="#FFF" strokeOpacity={0.25} strokeWidth={2} /></g>}<Headwear kind={look.headwear} color={look.hatColor} />
            {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.36} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 107 85 114 M116 98 Q120 107 115 114" /></g>}
            {tai && <g stroke={L} strokeWidth={3}><path d="M50 84 Q46 26 100 24 Q154 26 150 84" fill="none" stroke="#2A2A32" strokeWidth={8} /><rect x={40} y={72} width={17} height={34} rx={8} fill="#E84A5A" /><rect x={143} y={72} width={17} height={34} rx={8} fill="#E84A5A" /></g>}
            <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
            {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <g>{[85, 115].map((c) => <g key={c}><path d={`M${c - 8 + nhin * 0.4} 85 Q${c + nhin * 0.4} 92 ${c + 8 + nhin * 0.4} 85`} stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /><path d={`M${c - 6} 77 Q${c} 74 ${c + 6} 77`} stroke={L} strokeOpacity={0.35} strokeWidth={2} fill="none" strokeLinecap="round" /></g>)}</g> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
            {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.22)"><circle cx={85} cy={87} r={12} /><circle cx={115} cy={87} r={12} /><path d="M97 87 H103 M73 85 L56 80 M127 85 L144 80" /></g>}
            {nuocMat && <g fill="#BFE0F8" stroke="#6A9AC8" strokeWidth={1}><path d={`M82 ${95 + (f % 40) * 0.5} q-3 6 0 10 q3 -4 0 -10Z`} /><path d={`M118 ${93 + ((f + 20) % 40) * 0.5} q-3 6 0 10 q3 -4 0 -10Z`} /></g>}
            <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
          </g>}
        </g>
      </g> })}
      {giua}
      {G({ children: <g>{!tSau && T}{!pSau && Ph}
        {chap && !lung && <g transform={`translate(0 ${dy})`} strokeLinejoin="round"><path d="M100 164 Q88 170 87 192 Q86 208 92 216 H108 Q114 208 113 192 Q112 170 100 164Z" fill={da} stroke={L} strokeWidth={2.8} /><path d="M100 166 V214" stroke={L} strokeWidth={2} /><path d="M93 178 V198 M107 178 V198" stroke="#000" strokeOpacity={0.18} strokeWidth={1.8} /></g>}
      </g> })}
    </g>
  );
};
/** hình tròn mặt (dùng cho ô ảnh, bảy mặt mờ dần): chỉ đầu và vai trong khung tròn bán kính r */
export const MatTron: React.FC<{ who: string; x: number; y: number; r: number; nen?: string; op?: number; vien?: string } & Partial<RoiP>> = ({ who, x, y, r, nen = "#4A3A5A", op = 1, vien = "#E8C24A", ...k }) => {
  const id = useUid(), s = r / 84;
  return <g opacity={op}><defs><clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath></defs><circle cx={x} cy={y} r={r} fill={nen} /><g clipPath={`url(#${id})`}><Roi {...k} who={who} x={x} y={y + 312 * s} s={s} /></g><circle cx={x} cy={y} r={r} fill="none" stroke={vien} strokeWidth={r * 0.06} /></g>;
};

/** khăn phủ diện đỏ điều phủ kín (giá Mẫu, cụ Trữ ngồi hầu): vẽ đè lên đầu Roi cùng x, y, s; ngoi/ghe theo dáng */
export const KhanPhuDien: React.FC<{ x: number; y: number; s: number; ngoi?: boolean }> = ({ x, y, s, ngoi }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 30) * 2, cy = y + ((ngoi ? 96 : 0) + 84 - 384) * s;
  return <g transform={`translate(${x} ${cy}) scale(${s})`} strokeLinejoin="round"><path d={`M-62 -8 Q-60 -64 0 -66 Q60 -64 62 -8 Q70 54 ${84 + w} 116 Q0 134 ${-84 - w} 116 Q-70 54 -62 -8Z`} fill="#C8241E" stroke={L} strokeWidth={3} /><path d="M-40 -40 Q0 -56 40 -40 M-56 30 Q0 50 56 30 M-28 -8 Q-10 60 -22 104 M28 -8 Q10 60 22 104" stroke="#8A1612" strokeWidth={3} fill="none" /><path d="M-48 -28 Q-20 -44 0 -46" stroke="#E8483A" strokeWidth={4} fill="none" opacity={0.6} /><path d={`M${-80 - w} 110 Q0 126 ${80 + w} 110`} stroke="#E8C24A" strokeWidth={4} fill="none" />{[-60, -30, 0, 30, 60].map((c) => <path key={c} d={`M${c} ${118 + 4 - Math.abs(c) * 0.06} v14`} stroke="#E8C24A" strokeWidth={3} />)}</g>;
};
