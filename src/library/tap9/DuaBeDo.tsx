import React from "react";
import type { DoTap } from "./kieu";
import { CuonLen, GiayNhan, Mon, Tat, TocXoa, VaiLam, type DoBe } from "./DuaBeChung";

/* Áo mũ, đồ cầm tay tập dua-be-chua-ten. Khóa bắt đầu bằng "duaBe". Cách dùng: ./kieu.ts */
const L = "#2B2233";
const cam = (k: DoBe): DoTap => ({ tay: () => <g transform="translate(6 30)"><Mon k={k} x={0} y={0} s={0.52} /></g> });
const KHAN: React.FC<{ back: boolean; f: number; lech?: boolean }> = ({ back, f, lech }) => <g strokeLinejoin="round" transform={lech ? "rotate(17 100 60) translate(8 -2)" : undefined}><path d={`M142 62 Q${166 + Math.sin(f / 18) * 3} 104 ${158 + Math.sin(f / 20) * 4} 168 L142 164 Q150 112 128 72Z`} fill="#fff" stroke={L} strokeWidth={2.6} /><path d="M47 78 Q42 22 100 20 Q158 22 153 78 Q100 48 47 78Z" fill="#FBFDFE" stroke={L} strokeWidth={3} /><path d="M52 62 Q100 34 148 62 M60 44 Q100 22 140 44" stroke="#BCD2DE" strokeWidth={2.6} fill="none" />{!back && <g><circle cx={134} cy={44} r={8} fill="#FFE6EA" stroke={L} strokeWidth={1.8} /><circle cx={146} cy={52} r={6} fill="#fff" stroke={L} strokeWidth={1.8} /><circle cx={134} cy={44} r={2.6} fill="#F2B440" /></g>}</g>;
/** miệng nói mà vẫn buồn: hai khóe trĩu xuống (miệng nói chung lúc há trông như cười). Vẽ đè lên miệng "sad", nói tới khung `den` thì khép.
 * Dùng: thêm vào "tap" của người đang nói và đặt speaker của cảnh thành mã khác (xem MIENG trong scripts/build-dua-be-chua-ten.py) */
const mieng = (den: number): DoTap => ({ truoc: ({ f }) => { const o = f < 10 || f > den ? 0 : Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)); return o < 0.05 ? null : <path d={`M89 111 Q100 ${102 - o * 3} 111 111 Q100 ${103 + o * 11} 89 111Z`} fill="#4A1E24" stroke={L} strokeWidth={2.5} strokeLinejoin="round" />; } });
export const DO: Record<string, DoTap> = {
  /** áo hoa nhí, cổ lá sen của chị Lam; tóc xõa hai bên */
  duaBeAoLam: { than: ({ back }) => back ? null : <g><VaiLam /></g> },
  /** bụng hơi lùm (mấy tháng đầu) */
  duaBeBung: { than: ({ back }) => back ? null : <path d="M66 208 Q100 186 134 208 Q150 244 128 260 H72 Q50 244 66 208Z" fill="#D9647C" stroke={L} strokeWidth={2.6} /> },
  duaBeMieng60: mieng(60), duaBeMieng115: mieng(115), duaBeMieng200: mieng(200), duaBeMieng280: mieng(280),
  duaBeToc: { than: () => <TocXoa /> },
  /** áo thợ mộc: túi ngực có thước gập; bút chì giắt tai */
  duaBeAoThien: { than: ({ back }) => back ? null : <g><path d="M86 130 L100 152 L114 130" stroke="#4E6A40" strokeWidth={5} fill="none" /><path d="M100 152 V260" stroke="#4E6A40" strokeWidth={2.6} />{[172, 200, 228].map((y) => <circle key={y} cx={104} cy={y} r={3} fill="#E8DCB8" stroke={L} strokeWidth={1.2} />)}<path d="M112 176 h26 v28 h-26Z" fill="#628050" stroke={L} strokeWidth={2} /><path d="M118 180 v-16 h7 v16 M129 180 v-12" stroke="#F2C040" strokeWidth={4} fill="none" /></g> },
  /** lụa hồng phấn vân chìm, chuỗi ngọc trai */
  duaBeLua: { than: ({ back }) => <g><path d="M66 160 Q78 200 64 250 M134 158 Q122 204 138 252" stroke="#F6CFD8" strokeWidth={6} fill="none" opacity={0.8} />{!back && <g><path d="M80 134 Q100 178 120 134" stroke={L} strokeWidth={1.4} fill="none" />{[[81, 137], [85, 147], [91, 155], [100, 158], [109, 155], [115, 147], [119, 137]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4.6} fill="#FFFCF6" stroke={L} strokeWidth={1.6} />)}</g>}</g> },
  /** trâm ngọc trai cài búi tóc, hoa tai */
  duaBeTram: { dau: ({ back }) => <g><path d="M112 18 L148 46" stroke={L} strokeWidth={6} strokeLinecap="round" /><path d="M112 18 L148 46" stroke="#F2D8A0" strokeWidth={3} strokeLinecap="round" /><circle cx={111} cy={17} r={6} fill="#FFFCF6" stroke={L} strokeWidth={2} />{!back && [52, 148].map((x) => <circle key={x} cx={x} cy={100} r={5} fill="#FFFCF6" stroke={L} strokeWidth={2} />)}</g> },
  /** khăn trắng giá Cô Bé Thoải (đơn giản, một dải thả, cài hoa nhỏ; khác khăn vành của Cô Bơ) */
  duaBeKhan: { dau: ({ back, f }) => <KHAN back={back} f={f} /> },
  duaBeKhanLech: { dau: ({ back, f }) => <KHAN back={back} f={f} lech /> },
  duaBeGau: cam("gau"), duaBeMu: cam("mu"), duaBeBinh: cam("binh"), duaBeAoBe: cam("ao"), duaBeXuc: cam("xuc"), duaBeGiay: cam("giay"), duaBeVit: cam("vit"), duaBeKhanBe: cam("khan"),
  duaBeButChi: { dau: ({ back }) => back ? null : <g transform="rotate(-24 146 78)"><rect x={128} y={74} width={34} height={6} fill="#F2B440" stroke={L} strokeWidth={1.8} /><path d="M162 74 l8 3 l-8 3Z" fill="#F6DDB8" stroke={L} strokeWidth={1.6} /></g> },
  /** ngón tay quấn băng dính (kim đâm) */
  duaBeBang: { tay: () => <g strokeLinecap="round"><path d="M-9 -6 l9 -4 M-7 3 l10 -4" stroke={L} strokeWidth={9} /><path d="M-9 -6 l9 -4 M-7 3 l10 -4" stroke="#FFF9F0" strokeWidth={6} /></g> },
  /** tất đang cầm */
  duaBeTatXieu: { tay: () => <Tat k="xieu" x={4} y={2} s={0.24} bong={false} /> },
  duaBeTatDeu: { tay: () => <Tat k="deu" x={4} y={2} s={0.24} bong={false} /> },
  /** đan dở: hai kim, mẩu len */
  duaBeDan: { tay: ({ f }) => <g transform={`translate(-26 -6) rotate(${Math.sin(f / 7) * 4})`}><path d="M-40 14 L34 -22 M34 16 L-34 -22" stroke={L} strokeWidth={6} strokeLinecap="round" /><path d="M-40 14 L34 -22 M34 16 L-34 -22" stroke="#D8A868" strokeWidth={3} strokeLinecap="round" /><path d="M-18 -4 H16 L14 22 H-16Z" fill="#FFF9EC" stroke={L} strokeWidth={3} /><path d="M-12 4 l4 4 l4 -4 l4 4 l4 -4 l4 4 M-12 12 l4 4 l4 -4 l4 4 l4 -4 l4 4" stroke="#D3C09C" strokeWidth={2} fill="none" /></g> },
  duaBeLen: { tay: () => <CuonLen x={0} y={0} s={0.3} /> },
  /** hai xấp giấy nhận tiền giơ lên (bà Mến) */
  duaBeGiayNhan: { tay: () => <g transform="translate(14 -20)"><GiayNhan x={0} y={0} s={0.27} r={8} le="6 LỄ" tien="chị Lam" /></g> },
  duaBeGiayNhanT: { tay: () => <g transform="translate(-14 -20)"><GiayNhan x={0} y={0} s={0.27} r={-8} le="5 LỄ" tien="anh Thiện" mau="#EEF6E8" /></g> },
  /** cái túi giấu sau lưng / trước người */
  duaBeTui: { tay: () => <g transform="translate(4 16)"><path d="M-14 -14 Q-14 -34 0 -34 Q14 -34 14 -14" stroke={L} strokeWidth={5} fill="none" /><path d="M-28 -16 H28 L32 36 H-32Z" fill="#D8B888" stroke={L} strokeWidth={3} /><path d="M-10 -16 q4 -12 12 -8 q12 0 10 8" fill="#FFF9EC" stroke={L} strokeWidth={2.4} /></g> },
  duaBeNon: { tay: () => <g transform="translate(6 20)"><path d="M-46 14 L0 -34 L46 14 Q0 26 -46 14Z" fill="#EAD6A0" stroke={L} strokeWidth={3} /><path d="M-30 -2 Q0 8 30 -2 M-16 -17 Q0 -10 16 -17" stroke="#B89A5A" strokeWidth={2.4} fill="none" /></g> },
};
