import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Người có căn không ra hầu" (nguoi-co-can-khong-ra-hau, loạt Có căn, 25/12/2026): NGƯỜI, áo mũ.
 * Cái ngai ở KhongHauNgai.tsx; đồ vật ở KhongHauChung.tsx; bối cảnh ở KhongHauXuong/Den/Nha/Ngoai/Can.tsx.
 * Khung rối Roi chép từ MuoiNguoiNguoi.tsx (đầu quay lưng có tai, gáy một mảng da, ngồi xếp bằng), thêm CHẮP TAY (chap): hai bàn tay chụm trước ngực, khuỷu ra hai bên. */
export const L = "#2B2233";
export const useUid = () => `khongHau-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `khongHau${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
/** ÔNG TỊCH: áo cánh CHÀM bạc màu (nổi trên nền xưởng vàng), bút chì giắt tai ở mọi tuổi · BÀ VÀNH: áo cánh xanh rêu, khăn mặt vắt vai · ĐĨNH: sơ mi trắng xám kẻ ô */
export const DA_TICH = "#C99A70", CHAM = "#4A6478", CHAM_D = "#34495A", CHAM_S = "#6A8698", DA_VANH = "#D6A882", REU_AO = "#6E7E4E", DA_DINH = "#CF9C72", AO_DINH = "#CBD2D6", DA_MEN = "#D9B08E", DO_HAU = "#C0281E", DO_KHAN = "#C8241E", VANG_CHI = "#E8C24A";

/* ---------- áo, khăn vẽ đè ---------- */
/** áo cánh chàm của ông Tịch: cổ tròn, khuy, hai túi, vai bạc, mảnh vá, bụi gỗ vàng */
const AoTich: React.FC<{ back: boolean; va?: boolean; bui?: boolean }> = ({ back, va, bui }) => <g strokeLinejoin="round">{!back && <g><path d="M86 130 Q100 144 114 130" stroke={CHAM_D} strokeWidth={3.4} fill="none" /><path d="M100 142 V262" stroke={CHAM_D} strokeWidth={2.6} />{[158, 182, 206, 230].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#D8CDB0" stroke={L} strokeWidth={1} />)}{[62, 112].map((x) => <rect key={x} x={x} y={212} width={26} height={26} fill="none" stroke={CHAM_D} strokeWidth={2.2} />)}</g>}<path d="M60 138 Q76 146 88 136 M140 138 Q124 146 112 136" stroke={CHAM_S} strokeWidth={5} fill="none" opacity={0.6} />{va && <g transform="rotate(-6 124 176)"><rect x={114} y={164} width={22} height={24} fill={CHAM_S} stroke={L} strokeWidth={1.6} /><path d="M116 168 h18 M116 184 h18" stroke="#E8E0C8" strokeWidth={1.4} strokeDasharray="3 3" /></g>}{bui && vach(9).map((_, i) => <circle key={i} cx={62 + ((i * 37) % 78)} cy={168 + ((i * 53) % 86)} r={2.2} fill="#F0CE7A" opacity={0.85} />)}</g>;
/** bút chì thợ mộc giắt vành tai phải khung (chỉ thấy khi nhìn trước) */
const ButChi: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M138 66 L166 82 L163 88 L135 72Z" fill="#D8482E" stroke={L} strokeWidth={2} /><path d="M166 82 L174 89 L163 88Z" fill="#F2DCA8" stroke={L} strokeWidth={1.6} /></g>;
/** râu bạc thưa của ông Tịch già: ria mỏng hai bên, chòm ngắn dưới cằm */
const RauTich: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M88 129 Q92 148 100 156 Q108 148 112 129 Q100 135 88 129Z" fill="#DAD6CC" stroke={L} strokeWidth={2} /><path d="M96 134 L98 148 M104 134 L102 148" stroke="#A8A498" strokeWidth={1.6} /></g>;
/** áo cánh rêu bà Vành: cổ trái tim, khuy; khăn mặt trắng kẻ hồng vắt vai */
const AoVanh: React.FC<{ khan?: boolean }> = ({ khan }) => <g strokeLinejoin="round"><path d="M86 130 L100 150 L114 130" stroke="#46522E" strokeWidth={3.4} fill="none" /><path d="M100 150 V262" stroke="#46522E" strokeWidth={2.4} />{[168, 194, 220].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#E8E0C8" stroke={L} strokeWidth={1} />)}{khan && <g><path d="M60 134 Q74 128 86 134 L84 206 L62 204Z" fill="#F2EEE4" stroke={L} strokeWidth={2} /><path d="M63 190 L84 192 M63 198 L84 200" stroke="#D88A9A" strokeWidth={2.6} /></g>}</g>;
/** sơ mi kẻ ô của Đĩnh: cổ bẻ, túi ngực, ô kẻ xanh mờ */
const AoDinh: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><g stroke="#7E98AC" strokeWidth={3} opacity={0.5}>{[72, 92, 112, 132].map((x) => <path key={x} d={`M${x} 138 V260`} />)}{[156, 180, 204, 228, 250].map((y) => <path key={y} d={`M56 ${y} H144`} />)}</g>{!back && <g><path d="M84 128 L100 148 L116 128 L124 138 L100 160 L76 138Z" fill="#E2E6E8" stroke={L} strokeWidth={2.2} /><path d="M100 160 V262" stroke="#8A98A4" strokeWidth={2.4} />{[178, 204, 230].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#FFF" stroke={L} strokeWidth={1} />)}<rect x={112} y={168} width={22} height={22} fill="#D6DCE0" stroke={L} strokeWidth={1.6} /></g>}</g>;
/** áo phông xanh ngọc của Đĩnh hai mươi, hai quai ba lô */
const AoDinhTre: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{!back && <g><path d="M86 130 Q100 142 114 130" stroke="#000" strokeOpacity={0.28} strokeWidth={3} fill="none" /><path d="M56 186 H144" stroke="#E8F0EA" strokeWidth={10} opacity={0.8} />{[72, 118].map((x) => <path key={x} d={`M${x} 131 Q${x - 2} 180 ${x - 6} 226 H${x + 8} Q${x + 12} 180 ${x + 10} 131Z`} fill="#6A4A2A" stroke={L} strokeWidth={2} />)}</g>}{back && <g><rect x={64} y={148} width={72} height={92} rx={16} fill="#7A5630" stroke={L} strokeWidth={3} /><rect x={76} y={194} width={48} height={34} rx={6} fill="#5A3E20" stroke={L} strokeWidth={2} /></g>}</g>;
/** áo dài nâu gụ thầy Doãn: cổ đứng, khuy tết chéo, bụng tròn; ria mép (dau) */
const AoDoan: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M84 128 H116 V141 Q100 147 84 141Z" fill="#5A3018" stroke={L} strokeWidth={2.2} /><path d="M100 143 Q120 152 128 184 V262" stroke="#5A3018" strokeWidth={3} fill="none" />{[157, 178, 200].map((y, i) => <path key={y} d={`M${107 + i * 5} ${y} h13`} stroke="#E0C080" strokeWidth={3.4} strokeLinecap="round" />)}<path d="M66 214 Q96 238 130 216" stroke="#000" strokeOpacity={0.14} strokeWidth={4} fill="none" /></g>;
const RiaDoan: React.FC<{ back: boolean }> = ({ back }) => back ? null : <path d="M82 104 Q92 98 100 102 Q108 98 118 104 Q110 107 100 105.5 Q90 107 82 104Z" fill="#8E8A88" stroke={L} strokeWidth={1.8} strokeLinejoin="round" />;
/** áo nâu sồng bà Mến (hình cố định scripts/ba_men.py): cổ viền vàng nhạt, chuỗi hạt gỗ */
const AoMen: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M84 130 Q100 140 116 130 L118 136 Q100 148 82 136Z" fill="#C9A25A" stroke={L} strokeWidth={1.8} />{!back && vach(9).map((_, i) => <circle key={i} cx={78 + i * 5.5} cy={150 + Math.sin((i / 8) * Math.PI) * 26} r={3.2} fill="#5A3A22" stroke={L} strokeWidth={1} />)}</g>;
/** áo dài hầu dâng của bà Mến mười chín tuổi (1976): lam ngọc, cổ đứng, khuy bấm, gấu viền */
const AoMenTre: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M86 127 H114 V139 Q100 145 86 139Z" fill="#256A6E" stroke={L} strokeWidth={2} />{!back && <g><path d="M100 141 Q118 150 130 172" stroke="#256A6E" strokeWidth={3} fill="none" />{[[104, 144], [114, 151], [123, 161]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={2.6} fill="#F0E0B0" stroke={L} strokeWidth={1} />)}</g>}</g>;
/** áo lụa mỡ gà của cụ đồng đền xưa: cổ đứng, khuy tết, chuỗi hạt trắng */
const AoCu: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M85 128 H115 V140 Q100 146 85 140Z" fill="#D8BE84" stroke={L} strokeWidth={2} /><path d="M100 142 Q116 152 122 184 V262" stroke="#B89A5A" strokeWidth={3} fill="none" />{vach(9).map((_, i) => <circle key={i} cx={78 + i * 5.5} cy={152 + Math.sin((i / 8) * Math.PI) * 30} r={3} fill="#F6F2E6" stroke={L} strokeWidth={1} />)}</g>;
/** áo the đen thủ từ: vạt chéo, khuy vải */
const AoThe: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g><path d="M100 140 Q118 150 124 184 V262" stroke="#4A4650" strokeWidth={3} fill="none" />{[156, 178, 200].map((y, i) => <path key={y} d={`M${107 + i * 4} ${y} h12`} stroke="#C8B890" strokeWidth={3} strokeLinecap="round" />)}</g>;
/** áo đỏ trình đồng mở phủ 1976: đỏ điều, viền vàng, khuy chéo, gấu thêu sóng */
const AoDo: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{!back && <g><path d="M85 128 H115 V140 Q100 146 85 140Z" fill="#8A1612" stroke={L} strokeWidth={2} /><path d="M100 142 Q120 152 132 178" stroke={VANG_CHI} strokeWidth={4} fill="none" />{[[106, 146], [118, 156], [127, 168]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3} fill={VANG_CHI} stroke={L} strokeWidth={1} />)}</g>}<path d="M53 240 q8 -9 16 0 t16 0 t16 0 t16 0 t16 0 t15 0" stroke={VANG_CHI} strokeWidth={3} fill="none" /></g>;
/** áo nậu trai khiêng ngai: vàng nghệ nẹp đỏ; dải khăn đỏ thắt trán (dau) */
const AoNau: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{!back && <path d="M92 131 H108 V262 H92Z" fill="#B8281E" stroke={L} strokeWidth={2} />}<path d="M53 226 H147 V240 H53Z" fill="#B8281E" stroke={L} strokeWidth={2} /></g>;
const KhanTran: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M50 72 Q100 50 150 72 L150 58 Q100 34 50 58Z" fill="#C8281E" stroke={L} strokeWidth={2.4} />{back && <path d="M94 62 L84 100 L98 96 L108 102 L106 62Z" fill="#C8281E" stroke={L} strokeWidth={2} />}</g>;
/** áo trạm xá trắng: ve, túi, ống nghe */
const AoTram: React.FC = () => <g strokeLinejoin="round"><path d="M84 128 L100 164 L116 128 L126 138 L104 190 H96 L74 138Z" fill="#E6EAEA" stroke={L} strokeWidth={2} /><path d="M80 132 Q78 176 100 184 Q122 176 120 132" stroke="#3A3A44" strokeWidth={3.4} fill="none" /><circle cx={100} cy={190} r={6} fill="#A8AEB4" stroke={L} strokeWidth={2} /></g>;
/** áo cánh nâu vá của mẹ ông Tịch */
const AoMe: React.FC = () => <g><path d="M86 130 Q100 144 114 130" stroke="#3A2A1E" strokeWidth={3} fill="none" /><path d="M100 142 V262" stroke="#3A2A1E" strokeWidth={2.2} /><rect x={62} y={176} width={24} height={26} fill="#8A6E54" stroke={L} strokeWidth={1.6} transform="rotate(5 74 188)" /></g>;
/** áo gió be của "tôi" (người đi theo bà Mến), quai túi vải chéo */
const AoToi: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M100 134 V262" stroke="#8A7A5A" strokeWidth={3} /><path d="M80 128 L92 150 L100 136 L108 150 L120 128 Q100 138 80 128Z" fill="#D8CCB0" stroke={L} strokeWidth={2} /><path d="M66 134 L138 236" stroke="#5A4A3A" strokeWidth={7} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  khongHauAoTich: { than: ({ back }) => <AoTich back={back} bui /> }, khongHauAoTichVa: { than: ({ back }) => <AoTich back={back} va /> }, khongHauButChi: { dau: ({ back }) => <ButChi back={back} /> }, khongHauRauTich: { dau: ({ back }) => <RauTich back={back} /> },
  khongHauAoVanh: { than: ({ back }) => (back ? null : <AoVanh khan />) }, khongHauAoVanhTre: { than: ({ back }) => (back ? null : <AoVanh />) },
  khongHauAoDinh: { than: ({ back }) => <AoDinh back={back} /> }, khongHauAoDinhTre: { than: ({ back }) => <AoDinhTre back={back} /> },
  khongHauAoDoan: { than: ({ back }) => <AoDoan back={back} /> }, khongHauRiaDoan: { dau: ({ back }) => <RiaDoan back={back} /> },
  khongHauAoMen: { than: ({ back }) => <AoMen back={back} /> }, khongHauAoMenTre: { than: ({ back }) => <AoMenTre back={back} /> }, khongHauAoCu: { than: ({ back }) => <AoCu back={back} /> },
  khongHauAoThe: { than: ({ back }) => <AoThe back={back} /> }, khongHauAoDo: { than: ({ back }) => <AoDo back={back} /> },
  khongHauAoNau: { than: ({ back }) => <AoNau back={back} /> }, khongHauKhanTran: { dau: ({ back }) => <KhanTran back={back} /> },
  khongHauAoTram: { than: ({ back }) => (back ? null : <AoTram />) }, khongHauAoMe: { than: ({ back }) => (back ? null : <AoMe />) }, khongHauAoToi: { than: ({ back }) => <AoToi back={back} /> },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-nguoi-co-can-khong-ra-hau.py) ----------
 * ÔNG TỊCH, thợ mộc, áo chàm bạc, bút chì giắt tai: tich (73, tóc bạc, râu bạc, gầy) · tich23 (gầy rộc, tóc đen) · tich30 · tich40 · tich50 · tich72 như 73 · tichDo: áo đỏ mở phủ 1976
 * BÀ VÀNH: vanh (70, tóc bạc búi, áo rêu, khăn mặt vắt vai) · vanh40 · vanh50 · ĐĨNH: dinh (42, sơ mi trắng xám kẻ ô) · dinhTang (khăn tang) · dinh20 (áo phông xanh ngọc, ba lô)
 * ÔNG DOÃN: doan (65, béo, khăn xếp đen, áo dài nâu gụ, ria) · BÀ MẾN: men (cố định) · men19 (tóc đen vấn, áo lam ngọc) · CỤ ĐỒNG ĐỀN: cu (tóc bạc, khăn nhung đen, áo lụa mỡ gà)
 * me (mẹ ông Tịch, khăn mỏ quạ) · tuTu (thủ từ, áo the khăn đóng) · toi (người kể) · yTa · khieng1–4 (áo nậu vàng nẹp đỏ) · d1–d8 dân làng */
const D = "#1F181E";
const TICH: CharacterLook = { hair: "short", hairColor: "#D2CEC4", skin: DA_TICH, shirt: CHAM, pants: "#4A3A2C", wrinkles: true, build: "thin", gaunt: true, tap: "khongHauAoTich khongHauButChi khongHauRauTich", feet: "bare" };
const VANH: CharacterLook = { hair: "greyBun", hairColor: "#D8D4CC", skin: DA_VANH, shirt: REU_AO, pants: "#2E2A2A", wrinkles: true, tap: "khongHauAoVanh", feet: "dep" };
const DINH: CharacterLook = { hair: "short", hairColor: "#241C1E", skin: DA_DINH, shirt: AO_DINH, pants: "#2E3648", tap: "khongHauAoDinh", feet: "shoe" };
const DOAN: CharacterLook = { hair: "short", hairColor: "#7A7676", skin: "#DDAE84", shirt: "#8A4E2A", robe: "#8A4E2A", pants: "#F0EADC", build: "stout", wrinkles: true, headwear: "khanDong", hatColor: "#1E1A22", tap: "khongHauAoDoan khongHauRiaDoan" };
const MEN: CharacterLook = { hair: "greyBun", hairColor: "#E8E4DC", skin: DA_MEN, shirt: "#7A5234", robe: "#7A5234", pants: "#3B3030", trim: "#C9A25A", wrinkles: true, headwear: "khanVan", hatColor: "#5A3A22", tap: "khongHauAoMen" };
const K_ = (k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A6A7A", pants: "#3B3540", feet: "dep", ...k });
const NAU_LINH = (k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D2A078", shirt: "#E0A42E", pants: "#F0EADC", tap: "khongHauAoNau khongHauKhanTran", feet: "dep", ...k });
export const TL: Record<string, CharacterLook> = {
  tich: TICH,
  tich23: { ...TICH, hair: "messy", hairColor: D, skin: "#CDA27C", wrinkles: false, tap: "khongHauAoTichVa" },
  tich30: { ...TICH, hairColor: D, skin: "#CB986C", wrinkles: false, gaunt: false, build: undefined, tap: "khongHauAoTich khongHauButChi" },
  tich40: { ...TICH, hairColor: "#2E2628", skin: "#C8966A", wrinkles: false, gaunt: false, build: undefined, tap: "khongHauAoTich khongHauButChi" },
  tich50: { ...TICH, hairColor: "#7E7A7A", gaunt: false, build: undefined, tap: "khongHauAoTich khongHauButChi" },
  tichDo: { ...TICH, hairColor: D, skin: "#CDA27C", wrinkles: false, shirt: DO_HAU, robe: DO_HAU, pants: "#F2EEE4", trim: VANG_CHI, tap: "khongHauAoDo" },
  vanh: VANH, vanh40: { ...VANH, hair: "bun", hairColor: "#2A2022", wrinkles: false, tap: "khongHauAoVanhTre" }, vanh50: { ...VANH, hair: "bun", hairColor: "#5E585A", tap: "khongHauAoVanhTre" },
  dinh: DINH, dinhTang: { ...DINH, headwear: "khanTang", hatColor: "#F6F4EE" },
  dinh20: { ...DINH, hair: "messy", hairColor: "#1E1618", skin: "#DBAA80", shirt: "#3E8A86", pants: "#3E4E6E", tap: "khongHauAoDinhTre" },
  doan: DOAN, men: MEN,
  men19: { hair: "bun", hairColor: "#1E1618", skin: "#F0CBAA", shirt: "#3E9A9C", robe: "#3E9A9C", pants: "#F2EEE4", trim: "#F0E0B0", tap: "khongHauAoMenTre" },
  cu: { hair: "greyBun", hairColor: "#EAE6DE", skin: "#D2A47E", shirt: "#EAD8A4", robe: "#EAD8A4", pants: "#3A3030", trim: "#B89A5A", wrinkles: true, headwear: "khanVan", hatColor: "#26202A", tap: "khongHauAoCu" },
  me: K_({ hair: "bun", hairColor: "#3E3432", skin: "#C8966C", shirt: "#6A4C36", pants: "#2A2422", wrinkles: true, headwear: "moQua", hatColor: "#2A2226", tap: "khongHauAoMe", feet: "bare" }),
  tuTu: { hair: "short", hairColor: "#A8A4A0", skin: "#D0A27C", shirt: "#26242E", robe: "#26242E", pants: "#F2EEE4", wrinkles: true, headwear: "khanDong", hatColor: "#1A1820", tap: "khongHauAoThe" },
  toi: K_({ hairColor: "#2A2022", skin: "#E0B48E", shirt: "#B8A684", pants: "#3E4450", tap: "khongHauAoToi", feet: "shoe" }),
  yTa: K_({ hair: "short", hairColor: "#3A3234", skin: "#DDB08A", shirt: "#F4F6F4", pants: "#5A6470", glasses: true, tap: "khongHauAoTram" }),
  khieng1: NAU_LINH({}), khieng2: NAU_LINH({ hairColor: "#33282A", skin: "#C89468" }), khieng3: NAU_LINH({ hair: "messy", skin: "#DDB08A" }), khieng4: NAU_LINH({ skin: "#CB9A70", build: "stout" }),
  d1: K_({ hair: "bun", shirt: "#A85A6A", skin: "#E4BC98" }), d2: K_({ hairColor: "#8E8A88", skin: "#CC9C74", shirt: "#5E6E52", wrinkles: true }),
  d3: K_({ hair: "greyBun", hairColor: "#CFCAC4", skin: "#D4A882", shirt: "#6A5478", wrinkles: true }), d4: K_({ shirt: "#C08A3E" }),
  d5: K_({ hair: "long", hairColor: "#2A1E1A", skin: "#EFCBAC", shirt: "#5A8AA0" }), d6: K_({ hair: "bun", hairColor: "#4A3E3C", skin: "#DDB08C", shirt: "#8A6A4A", wrinkles: true, headwear: "khanVan", hatColor: "#3A2A2A" }),
  d7: K_({ skin: "#C8946A", shirt: "#4A5A6A", hairColor: "#5A5456", wrinkles: true }), d8: K_({ hair: "haiBim", hairColor: "#2A1E1A", skin: "#F2D0B0", shirt: "#E8B040" }),
  be: K_({ hair: "messy", skin: "#E8BE96", shirt: "#D8C24A", pants: "#4A5A7A", feet: "bare" }),
};
/** khăn phủ diện đỏ trùm kín đầu, rủ tới vai: vẽ ĐÈ lên đầu Roi (x, y = điểm vẽ Roi; quy/xep: đang quỳ, xếp bằng) */
export const KhanPhu: React.FC<{ x: number; y: number; s: number; quy?: boolean; xep?: boolean }> = ({ x, y, s, quy, xep }) => { const f = useCurrentFrame(), cy = y + ((quy ? 76 : xep ? 96 : 0) + 84 - 384) * s; return <g transform={`translate(${x} ${cy}) scale(${s})`} strokeLinejoin="round"><path d={`M-62 -10 Q-60 -64 0 -66 Q60 -64 62 -10 Q70 50 ${84 + Math.sin(f / 30) * 2} 100 Q0 116 ${-84 - Math.sin(f / 30) * 2} 100 Q-70 50 -62 -10Z`} fill={DO_KHAN} stroke={L} strokeWidth={3} /><path d="M-40 -40 Q0 -56 40 -40 M-56 30 Q0 50 56 30" stroke="#8A1612" strokeWidth={3} fill="none" /><path d="M-80 96 Q0 110 80 96" stroke="#E8C24A" strokeWidth={4} fill="none" />{[-60, -30, 0, 30, 60].map((c) => <path key={c} d={`M${c} 104 v12`} stroke="#E8C24A" strokeWidth={3} />)}</g>; };
/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
/** chắp tay trước ngực: bắp tay buông sát thân, cẳng tay gập vào, hai bàn tay chụm dựng đứng dưới cằm (toạ độ thân: ngực y≈180) */
const TayChapNguc: React.FC<{ look: CharacterLook; dy: number }> = ({ look, dy }) => { const da = look.skin ?? "#F3D7BE", ao = look.shirt; return <g transform={`translate(0 ${dy})`} strokeLinejoin="round" strokeLinecap="round" fill="none">
  {[-1, 1].map((q) => { const d = `M${100 + q * 38} 150 L${100 + q * 46} 208 L${100 + q * 14} 206`; return <g key={q}><path d={d} stroke={L} strokeWidth={25} /><path d={d} stroke={ao} strokeWidth={19} />{look.trim && look.robe && <path d={`M${100 + q * 17} 196 V216`} stroke={look.trim} strokeWidth={5} />}</g>; })}
  {[-1, 1].map((q) => <path key={q} d={`M100 212 L${100 + q * 11} 210 Q${100 + q * 15} 196 ${100 + q * 12} 182 L${100 + q * 5} 164 Q${100 + q * 2} 160 100 164Z`} fill={da} stroke={L} strokeWidth={2.6} />)}
  <path d="M100 163 V211" stroke={L} strokeWidth={2} /><path d="M92 190 Q96 184 100 188 M108 190 Q104 184 100 188" stroke={L} strokeWidth={1.8} />
</g>; };
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; xep?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; mo?: number; chap?: boolean };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt, xếp bằng y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · xep = ngồi xếp bằng · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái · mo = độ mờ · chap = CHẮP hai bàn tay trước ngực (dưới cằm, không che mặt) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, xep, them, khongT, khongP, mieng, flip, chiTay, lung, tham, mo, chap }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi || xep ? 96 : 0, T = khongT || chap ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP || chap ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`} opacity={mo}>
      {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={quy || ngoi || xep ? 72 : 54} ry={8} fill="#000" opacity={0.2} /><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}</g>{tSau && T}{pSau && Ph}
      {!lung && look.hair === "long" && <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}><path d="M50 84 Q44 170 60 230 L140 230 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g>}
      <g transform={`translate(0 ${dy})`}>
        {xep ? <g>{/* xếp bằng: hai đùi gập ngang, đầu gối hai bên, bàn chân gác chéo trước bụng */}<path d="M26 250 Q10 288 40 292 L160 292 Q190 288 174 250 Q140 238 100 252 Q60 238 26 250Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M40 268 Q70 280 100 272 Q130 280 160 268" stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" /><ellipse cx={86} cy={288} rx={16} ry={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.4} /><ellipse cx={30} cy={272} rx={10} ry={12} fill={look.robe ?? look.pants} stroke={L} strokeWidth={2.4} /><ellipse cx={170} cy={272} rx={10} ry={12} fill={look.robe ?? look.pants} stroke={L} strokeWidth={2.4} /></g>
          : ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {!lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
        {lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy một mảng da liền (một nếp mờ), tóc phủ trên chỉ hai nếp mờ (sửa 25/12: nhiều nếp trông như bàn tay úp lên đầu) */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M76 100 Q72 130 74 158 H126 Q128 130 124 100Z" fill={da} stroke={L} strokeWidth={3} /><path d="M86 138 Q100 144 114 138" stroke="#000" strokeOpacity={0.16} strokeWidth={2.4} fill="none" /><path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q152 104 142 108 L134 101 L126 110 L117 102 L108 111 L100 103 L92 111 L83 102 L74 110 L66 101 L58 108 Q48 104 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[80, 42, 76, 88], [120, 38, 124, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toiMau(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toiMau(look.hairColor ?? D) ? 0.14 : 0.2} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={88} rx={24} ry={18} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M82 84 Q100 96 118 84" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} fill="none" /></g> : null}{look.headwear && look.headwear !== "muBaoHo" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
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
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}{chap && <TayChapNguc look={look} dy={dy} />}
    </g>
  );
};
