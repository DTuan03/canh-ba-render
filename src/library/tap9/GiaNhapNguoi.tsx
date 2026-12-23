import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Tôi giả Thánh nhập để mẹ chồng thôi mắng" (23/12/2026): NGƯỜI, áo mũ. Đồ vật ở GiaNhapChung.tsx.
 * DIỄM: tóc buộc đuôi ngựa dây vàng, áo xưởng may xanh da trời có thẻ; giả Cô thì mặc ÁO THUÊ tím chàm bóng, viền hồng vàng, khăn cài hoa nhựa.
 * GIÁ CÔ SÁU (bà Đảm): áo chàm sẫm viền xanh lá, khăn chàm, vòng bạc, giỏ lá thuốc. Hai áo phải khác nhau rõ.
 * BÀ CÓT: áo hoa màu mâm xôi, ĐÔI KHUYÊN VÀNG (khóa giaNhapKhuyen) đeo trước cảnh 22, không đeo 22–36, đeo lại ở 37. */
const L = "#2B2233";
export const useUid = () => `giaNhap-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const AO_XUONG = "#4FB4E6", AO_COT = "#C9476E", AO_QUAN = "#EE7A2E", THUE = "#6A5AD0", CHAM = "#24407E", LUC = "#46B06A", VANGK = "#F6C22E", DA_D = "#F2D0B2", DA_C = "#DDAE88", DA_Q = "#D9A57A", DA_CO = "#E8C09A";

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `giaNhap${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn, giận: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
/** giaNhapMieng<n>: đè miệng nghiêm lên nhân vật trong story ở cảnh n, tự lấy nhịp giọng và màu da người nói */
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
export const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`giaNhapMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- tóc, nét mặt ---------- */
const TOC = "#2A1E2A";
const MaiD = () => <g strokeLinejoin="round" strokeLinecap="round"><path d="M50 94 Q42 28 100 28 Q158 28 150 94 Q148 70 134 58 Q112 76 82 60 Q60 68 50 94Z" fill={TOC} stroke={L} strokeWidth={3} /><path d="M112 34 Q92 44 84 58 M122 38 Q132 46 136 58 M96 34 Q70 42 60 66" stroke="#6A4E66" strokeWidth={2.6} fill="none" /></g>;
/** đuôi ngựa cao, dây chun vàng (Diễm ngày thường) */
const TocBuoc: React.FC<{ f: number; back: boolean }> = ({ f, back }) => { const w = Math.sin(f / 16) * 4; return <g strokeLinejoin="round"><path d={`M138 34 Q186 18 188 74 Q${190 + w} 118 ${170 + w} 150 Q${166 + w} 116 160 92 Q152 62 134 50Z`} fill={TOC} stroke={L} strokeWidth={3} /><path d={`M150 38 Q174 50 ${174 + w * 0.5} 112`} stroke="#6A4E66" strokeWidth={2.6} fill="none" />{back ? <path d="M50 92 Q42 28 100 28 Q158 28 150 92 Q150 124 100 134 Q50 124 50 92Z" fill={TOC} stroke={L} strokeWidth={3} /> : <MaiD />}<ellipse cx={141} cy={41} rx={9} ry={13} transform="rotate(38 141 41)" fill="#FFD23E" stroke={L} strokeWidth={2.6} /></g>; };
/** tóc xõa rối (đêm bát cơm, lúc vỡ òa) */
const TocXoa: React.FC<{ f: number; back: boolean }> = ({ f, back }) => { const w = Math.sin(f / 13) * 4; return <g strokeLinejoin="round" strokeLinecap="round">{back ? <path d={`M46 90 Q38 22 100 22 Q162 22 154 90 Q168 160 ${158 + w} 214 L136 204 L122 222 L100 206 L78 222 L64 204 L${42 + w} 214 Q32 160 46 90Z`} fill={TOC} stroke={L} strokeWidth={3} /> : <g><path d={`M56 60 Q34 92 42 140 Q46 178 ${32 + w} 206 Q58 204 64 176 Q70 140 56 112 Q54 84 62 70Z`} fill={TOC} stroke={L} strokeWidth={3} /><path d={`M144 60 Q166 92 158 140 Q154 178 ${168 + w} 206 Q142 204 136 176 Q130 140 144 112 Q146 84 138 70Z`} fill={TOC} stroke={L} strokeWidth={3} /><path d={`M50 120 Q46 160 ${44 + w} 184 M151 122 Q152 160 ${156 + w} 184`} stroke="#6A4E66" strokeWidth={2.6} fill="none" /><MaiD /><path d={`M84 30 Q70 12 ${54 + w} 14 M112 28 Q124 8 ${142 + w} 12 M140 44 Q160 34 ${170 + w} 42`} stroke={TOC} strokeWidth={5} fill="none" /><path d="M96 58 Q92 72 98 80" stroke={TOC} strokeWidth={4.6} fill="none" /></g>}</g>; };
const TocCot: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round" strokeLinecap="round"><ellipse cx={100} cy={25} rx={24} ry={17} fill="#A9A0AA" stroke={L} strokeWidth={3} /><path d="M82 22 Q100 12 118 22 M82 29 Q100 20 118 30" stroke="#7A707C" strokeWidth={2.4} fill="none" /><path d="M72 36 L130 16" stroke="#7A3A1E" strokeWidth={6} /><path d="M72 36 L130 16" stroke="#D08A4A" strokeWidth={2.4} />{back ? <path d="M49 92 Q42 32 100 32 Q158 32 151 92 Q150 122 100 132 Q50 122 49 92Z" fill="#A9A0AA" stroke={L} strokeWidth={3} /> : <path d="M49 100 Q40 32 100 32 Q160 32 151 100 Q148 76 132 68 Q112 62 100 48 Q88 62 68 68 Q52 76 49 100Z" fill="#A9A0AA" stroke={L} strokeWidth={3} />}<path d={back ? "M100 36 V126 M80 38 Q62 70 74 120 M120 38 Q138 70 126 120" : "M100 34 V48 M90 40 Q62 48 55 80 M110 40 Q138 48 145 80 M78 38 Q56 50 51 78 M122 38 Q144 50 149 78"} stroke="#7A707C" strokeWidth={2.6} fill="none" /></g>;
const KhuyenTai: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={9} r={9.5} fill="none" stroke={L} strokeWidth={8} /><circle cy={9} r={9.5} fill="none" stroke={VANGK} strokeWidth={4.6} /><circle cy={20} r={4.6} fill={VANGK} stroke={L} strokeWidth={2} /></g>;

/* ---------- áo ---------- */
/** áo thuê: tím chàm bóng, viền hồng vàng răng cưa, kim sa. rong = thùng thình khi người đã gầy */
const AoThue: React.FC<{ quy?: boolean; rong?: boolean }> = ({ quy, rong }) => { const h = quy ? 300 : 362, a = quy ? 38 : 40, x0 = rong ? a - 22 : a, x1 = rong ? 222 - a : 200 - a, n = 11; return <g strokeLinejoin="round">
  {rong && <path d={`M56 140 Q100 126 144 140 L${x1} ${h} Q100 ${h + 14} ${x0} ${h}Z`} fill={THUE} stroke={L} strokeWidth={3} />}{rong && <path d={`M66 170 Q58 240 ${x0 + 22} ${h - 26} M134 170 Q142 240 ${x1 - 22} ${h - 26} M96 214 Q88 270 ${quy ? 80 : 74} ${h - 30}`} stroke="#4A3CA0" strokeWidth={4} fill="none" />}
  <path d={`M${x0 + 3} ${h - 22} Q100 ${h - 10} ${x1 - 3} ${h - 22} L${x1} ${h} Q100 ${h + 13} ${x0} ${h}Z`} fill="#FF6FA8" stroke={L} strokeWidth={2.4} />{vach(n).map((_, i) => { const w = (x1 - x0) / n, x = x0 + i * w; return <path key={i} d={`M${x + 1} ${h + 4 + Math.sin(((i + 0.5) / n) * 3.14) * 6} l${w / 2} -15 l${w / 2 - 2} 15Z`} fill="#FFE04A" />; })}
  <path d="M82 128 L100 158 L118 128" stroke={L} strokeWidth={11} fill="none" /><path d="M82 128 L100 158 L118 128" stroke="#FF6FA8" strokeWidth={6.5} fill="none" /><path d="M100 158 V206" stroke="#FFE04A" strokeWidth={4} />
  <path d="M54 204 H146 V224 H54Z" fill="#FF6FA8" stroke={L} strokeWidth={2.4} /><path d="M58 214 H142" stroke="#FFE04A" strokeWidth={4} strokeDasharray="7 5" />{vach(16).map((_, i) => <path key={i} transform={`translate(${62 + ((i * 37) % 78)} ${168 + ((i * i * 23 + i * 31) % (quy ? 104 : 150))})`} d="M0 -4 L1.4 -1.2 L4 0 L1.4 1.2 L0 4 L-1.4 1.2 L-4 0 L-1.4 -1.2Z" fill="#FFF6D8" />)}</g>; };
/** áo giá Cô Sáu: chàm sẫm, viền xanh lá, vòng bạc, quai giỏ */
const AoCo: React.FC<{ quy?: boolean }> = ({ quy }) => { const h = quy ? 300 : 362, a = quy ? 38 : 40, b = 200 - a; return <g strokeLinejoin="round" strokeLinecap="round">
  <path d={`M${a + 3} ${h - 26} Q100 ${h - 14} ${b - 3} ${h - 26} L${b} ${h} Q100 ${h + 12} ${a} ${h}Z`} fill={LUC} stroke={L} strokeWidth={2.4} /><path d={`M${a + 4} ${h - 12} q6 -8 12 0 t12 1 t12 1 t12 1 t12 0 t12 -1 t12 -1 t12 -1 t12 -1`} stroke="#E8F6DC" strokeWidth={3} fill="none" />
  <path d="M100 150 Q132 160 140 206" stroke={L} strokeWidth={9} fill="none" /><path d="M100 150 Q132 160 140 206" stroke={LUC} strokeWidth={5} fill="none" />{[[112, 156], [126, 168], [135, 186]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4} fill="#EEF2F6" stroke={L} strokeWidth={1.6} />)}
  <path d="M54 202 H146 V224 H54Z" fill={LUC} stroke={L} strokeWidth={2.4} />{[64, 82, 100, 118, 136].map((x, i) => <path key={x} d={`M${x} 206 l7 7 l-7 7 l-7 -7Z`} fill={i % 2 ? "#F2D25A" : "#E8584A"} stroke={L} strokeWidth={1.1} />)}<path d={`M84 224 q-6 30 ${quy ? 0 : -4} ${quy ? 54 : 84} l12 1 q2 -40 2 -85Z`} fill={LUC} stroke={L} strokeWidth={2} />
  {[0, 9, 18].map((d) => <path key={d} d={`M${76 - d * 0.5} ${134 + d * 0.3} Q100 ${160 + d * 1.5} ${124 + d * 0.5} ${134 + d * 0.3}`} stroke={L} strokeWidth={7.5} fill="none" />)}{[0, 9, 18].map((d) => <path key={d} d={`M${76 - d * 0.5} ${134 + d * 0.3} Q100 ${160 + d * 1.5} ${124 + d * 0.5} ${134 + d * 0.3}`} stroke="#E4EAF0" strokeWidth={4} fill="none" />)}
  <path d="M62 140 Q66 176 58 204" stroke="#8A5A2E" strokeWidth={7} fill="none" /></g>; };
const GioThuoc = () => <g strokeLinejoin="round"><path d="M22 150 Q20 118 34 112 H168 Q182 118 178 150 L166 236 H36Z" fill="#C88A44" stroke={L} strokeWidth={3} />{[136, 160, 184, 208].map((y) => <path key={y} d={`M26 ${y} H174`} stroke="#8A5626" strokeWidth={3.4} />)}{[[34, -34], [54, -14], [148, 16], [168, 36], [26, -60], [176, 58]].map(([x, r], i) => <path key={i} transform={`translate(${x} 118) rotate(${r})`} d="M0 6 Q-17 -24 0 -58 Q17 -24 0 6Z M0 4 V-44" fill={i % 2 ? "#8AD06A" : "#4AA84E"} stroke={L} strokeWidth={2.6} />)}</g>;
/** khăn chàm giá Cô */
const KhanCo: React.FC<{ f: number }> = ({ f }) => <g strokeLinejoin="round"><path d={`M146 62 Q${176 + Math.sin(f / 13) * 3} 104 ${166 + Math.sin(f / 15) * 4} 176 L148 172 Q156 116 134 74Z`} fill={CHAM} stroke={L} strokeWidth={2.6} /><path d={`M${150 + Math.sin(f / 15) * 4} 160 l17 3`} stroke={LUC} strokeWidth={6} /><path d="M42 78 Q28 12 100 8 Q172 12 158 78 Q130 50 100 51 Q70 50 42 78Z" fill={CHAM} stroke={L} strokeWidth={3} /><path d="M48 60 Q100 20 152 60 M56 42 Q100 8 144 42" stroke="#5A7AC0" strokeWidth={2.8} fill="none" /><path d="M44 74 Q72 47 100 48 Q128 47 156 74" stroke={L} strokeWidth={10} fill="none" /><path d="M44 74 Q72 47 100 48 Q128 47 156 74" stroke={LUC} strokeWidth={6} fill="none" /><path d="M100 14 L108 28 L100 42 L92 28Z" fill="#E4EAF0" stroke={L} strokeWidth={2} />{[70, 130].map((x) => <circle key={x} cx={x} cy={38} r={4} fill="#E4EAF0" stroke={L} strokeWidth={1.4} />)}</g>;
/** khăn thuê: tím bóng, hoa nhựa, tua hồng */
const KhanThue: React.FC<{ f: number }> = ({ f }) => <g strokeLinejoin="round"><path d="M42 78 Q30 16 100 12 Q170 16 158 78 Q130 50 100 51 Q70 50 42 78Z" fill={THUE} stroke={L} strokeWidth={3} /><path d="M48 60 Q100 24 152 60" stroke="#A89AF0" strokeWidth={4} fill="none" /><path d="M44 74 Q72 47 100 48 Q128 47 156 74" stroke="#FFE04A" strokeWidth={5} fill="none" strokeDasharray="8 5" />{[62, 140].map((x, i) => <g key={x} transform={`translate(${x} 34)`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 8} cy={Math.sin((a * Math.PI) / 180) * 8} r={6.4} fill={i ? "#FF6FA8" : "#FFB0CC"} stroke={L} strokeWidth={1.6} />)}<circle r={4.4} fill="#FFE04A" /></g>)}{[148, 156].map((x, i) => <path key={x} d={`M${x} 66 q${4 + Math.sin(f / 10 + i) * 3} 24 0 48`} stroke="#FF6FA8" strokeWidth={4.6} fill="none" />)}</g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  giaNhapBuoc: { dau: ({ f, back }) => <TocBuoc f={f} back={back} /> }, giaNhapXoa: { dau: ({ f, back }) => <TocXoa f={f} back={back} /> },
  /** quầng mắt, má hóp: Diễm từ cảnh 17 */
  giaNhapGay: { dau: ({ back }) => back ? null : <g fill="none" strokeLinecap="round"><path d="M75 95 Q85 102 95 95 M105 95 Q115 102 125 95" stroke="#9A6E86" strokeWidth={5} opacity={0.75} /><path d="M60 98 Q72 108 72 124 M140 98 Q128 108 128 124" stroke="#B98468" strokeWidth={4.4} opacity={0.85} /></g> },
  giaNhapXuong: { than: ({ back }) => back ? <path d="M78 134 Q100 146 122 134" stroke="#FFF" strokeWidth={8} fill="none" /> : <g strokeLinejoin="round"><path d="M100 152 V260" stroke="#2A7AAA" strokeWidth={3} />{[172, 194, 216, 240].map((y) => <circle key={y} cx={100} cy={y} r={3.2} fill="#FFF" stroke={L} strokeWidth={1.2} />)}<path d="M80 128 L100 152 L90 164 L70 138Z M120 128 L100 152 L110 164 L130 138Z" fill="#FFF" stroke={L} strokeWidth={2.2} /><path d="M64 176 H88 V206 H64Z" fill="#8AD0F4" stroke={L} strokeWidth={2} /><g transform="rotate(4 124 190)"><path d="M111 172 H137 V208 H111Z" fill="#FFFDF4" stroke={L} strokeWidth={2.2} /><path d="M111 172 H137 V181 H111Z" fill="#E8483A" /><circle cx={124} cy={191} r={5} fill="#D8A888" /><path d="M116 202 H132" stroke={L} strokeWidth={2.4} /></g></g> },
  giaNhapMo: { than: ({ back }) => back ? null : <g><path d="M82 130 Q100 158 118 130" stroke="#FFF" strokeWidth={6} fill="none" />{[[68, 164], [92, 178], [130, 166], [112, 196], [72, 206], [132, 214], [92, 236], [122, 248], [66, 246]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={4.4} fill="#FFF" /><circle r={1.8} fill="#EE7A2E" /></g>)}</g> },
  giaNhapThue: { than: ({ back }) => (back ? null : <AoThue />) }, giaNhapThueQuy: { than: ({ back }) => (back ? null : <AoThue quy />) }, giaNhapThueRong: { than: ({ back }) => (back ? null : <AoThue rong />) }, giaNhapThueRongQuy: { than: ({ back }) => (back ? null : <AoThue quy rong />) },
  giaNhapKhanThue: { dau: ({ f, back }) => (back ? <path d="M42 86 Q30 16 100 12 Q170 16 158 86 Q100 104 42 86Z" fill={THUE} stroke={L} strokeWidth={3} /> : <KhanThue f={f} />) },
  giaNhapAoCo: { than: ({ back }) => (back ? null : <AoCo />), sau: GioThuoc }, giaNhapKhanCo: { dau: ({ f }) => <KhanCo f={f} /> },
  giaNhapTocCot: { dau: ({ back }) => <TocCot back={back} /> }, giaNhapKhuyen: { dau: ({ back }) => (back ? null : <g><KhuyenTai x={49} y={98} /><KhuyenTai x={151} y={98} /></g>) },
  giaNhapAoCot: { than: ({ back }) => <g>{!back && <g><path d="M84 130 Q90 148 100 154 Q110 148 116 130" stroke="#FFE4EA" strokeWidth={5} fill="none" /><path d="M100 154 V260" stroke="#7A2444" strokeWidth={2.6} />{[172, 196, 220, 244].map((y) => <circle key={y} cx={100} cy={y} r={3.6} fill="#FFE4EA" stroke={L} strokeWidth={1.3} />)}</g>}{[[70, 158], [84, 182], [126, 164], [116, 190], [70, 210], [134, 208], [84, 236], [118, 236], [136, 250], [66, 250]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 90, 180, 270].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 3.8} cy={Math.sin((a * Math.PI) / 180) * 3.8} r={3.2} fill="#FFD9E2" />)}<circle r={2.2} fill="#F6C22E" /></g>)}</g> },
  giaNhapQuan: { than: ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M80 128 L100 150 L88 160 L70 138Z M120 128 L100 150 L112 160 L130 138Z" fill="#2E3A66" stroke={L} strokeWidth={2.2} /><path d="M100 150 V188" stroke={L} strokeWidth={8} /><path d="M100 150 V188" stroke="#FFB27A" strokeWidth={4} /><path d="M54 206 H146 V224 H53Z" fill="#2E3A66" stroke={L} strokeWidth={2} /><path d="M54 215 H146" stroke="#FFF" strokeWidth={3} /></g>,
    dau: ({ back }) => back ? <path d="M50 88 Q42 26 100 26 Q158 26 150 88 Q148 112 100 116 Q52 112 50 88Z" fill="#1F1A24" stroke={L} strokeWidth={3} /> : <g strokeLinejoin="round"><path d="M50 88 Q44 46 66 34 Q60 60 60 82Z M150 88 Q156 46 134 34 Q140 60 140 82Z" fill="#5A4E5A" stroke={L} strokeWidth={2.4} /><path d="M58 62 Q48 18 96 16 Q150 10 146 60 Q128 40 104 48 Q78 58 58 62Z" fill="#1F1A24" stroke={L} strokeWidth={3} /><path d="M72 44 Q88 26 122 28" stroke="#6A5E70" strokeWidth={3} fill="none" /><path d="M88 99 Q100 93 112 99" stroke="#1F1A24" strokeWidth={3.4} fill="none" strokeLinecap="round" /></g> },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-gia-nhap-me-chong.py, script đọc thẳng TL) ---------- */
const DIEM: CharacterLook = { hair: "bald", hairColor: "#2A1E2A", skin: "#F2D0B2", shirt: "#4FB4E6", pants: "#3A3A5E", tap: "giaNhapXuong giaNhapBuoc" };
const COT: CharacterLook = { hair: "bald", hairColor: "#A9A0AA", skin: "#DDAE88", shirt: "#C9476E", pants: "#33293A", wrinkles: true, tap: "giaNhapAoCot giaNhapTocCot giaNhapKhuyen" };
const QUAN: CharacterLook = { hair: "bald", hairColor: "#1F1A24", skin: "#D9A57A", shirt: "#EE7A2E", pants: "#3E4660", tap: "giaNhapQuan" };
const CO: CharacterLook = { hair: "bald", hairColor: "#2A1E2A", skin: "#E8C09A", shirt: "#24407E", robe: "#24407E", trim: "#46B06A", pants: "#1E2A50", tap: "giaNhapAoCo giaNhapKhanCo" };
const TIM = { shirt: "#6A5AD0", robe: "#6A5AD0", trim: "#FF6FA8", pants: "#4A3CA0" };
const D = "#1F181E";
export const TL: Record<string, CharacterLook> = {
  diem: DIEM, diemXoa: { ...DIEM, tap: "giaNhapXuong giaNhapXoa" }, diemThue: { ...DIEM, ...TIM, tap: "giaNhapThue giaNhapBuoc giaNhapKhanThue" }, diemThueQuy: { ...DIEM, ...TIM, tap: "giaNhapThueQuy giaNhapBuoc giaNhapKhanThue" },
  diemGay: { ...DIEM, skin: "#EBCBB0", build: "thin", tap: "giaNhapXuong giaNhapBuoc giaNhapGay" }, diemRong: { ...DIEM, ...TIM, skin: "#EBCBB0", build: "thin", tap: "giaNhapThueRong giaNhapBuoc giaNhapGay" }, diemDen: { ...DIEM, ...TIM, skin: "#EBCBB0", build: "thin", tap: "giaNhapThueRong giaNhapBuoc giaNhapGay giaNhapKhanThue" }, diemDenQuy: { ...DIEM, ...TIM, skin: "#EBCBB0", build: "thin", tap: "giaNhapThueRongQuy giaNhapBuoc giaNhapGay giaNhapKhanThue" }, diemVoQuy: { ...DIEM, ...TIM, skin: "#EBCBB0", build: "thin", tap: "giaNhapThueRongQuy giaNhapXoa giaNhapGay" },
  diemMo: { ...DIEM, shirt: "#FFD25A", pants: "#4A6AA0", tap: "giaNhapMo giaNhapBuoc" },
  cot: COT, cotTran: { ...COT, tap: "giaNhapAoCot giaNhapTocCot" }, quan: QUAN, co: CO,
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true }, toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#F2F0E4", robe: "#F2F0E4", trim: "#46B06A", pants: "#F1ECE0", headwear: "khanVan" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#F2F0E4", robe: "#F2F0E4", trim: "#46B06A", pants: "#F1ECE0", headwear: "khanDong" },
  cv: { hair: "short", hairColor: "#6A646A", skin: "#D2A078", shirt: "#2F5A4A", robe: "#2F5A4A", pants: "#F1ECE0", headwear: "khanDong", prop: "dan" }, cv2: { hair: "short", hairColor: D, skin: "#DDB088", shirt: "#2F5A4A", robe: "#2F5A4A", pants: "#F1ECE0", headwear: "khanDong", prop: "trong" },
  k1: { hair: "short", hairColor: D, skin: "#CE9C74", shirt: "#6A8A3E", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#3AA0A8", pants: "#33303A" }, k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#7A5A9E", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#F0E2C0", pants: "#4A443C", wrinkles: true, collar: "canh" },
  k5: { hair: "bun", hairColor: "#4A2A20", skin: "#F2D2B4", shirt: "#F0A8B8", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#3E68A8", pants: "#33303A", stubble: "#4A3A34" }, k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#E8B83A", pants: "#5A3A4A" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#8A5A3E", pants: "#33303A", wrinkles: true, glasses: true },
  bo: { hair: "short", hairColor: "#5A5458", skin: "#C08A62", shirt: "#6A8A3E", pants: "#4A443C", wrinkles: true, stubble: "#5A4A40", collar: "canh" }, lon: { hair: "short", hairColor: "#9A949A", skin: "#B98058", shirt: "#4E8A8A", pants: "#4A3E3A", wrinkles: true, headwear: "muCoi" },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; r?: number; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, r, them }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg></g>
);

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; chiTay?: boolean };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~350. t/p = điểm bàn tay bên trái/phải KHUNG (tọa độ khung) */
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
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />{look.apron && <path d="M70 168 H130 L136 258 H64Z" fill={look.apron} stroke={L} strokeWidth={2.5} />}
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{[73, 127].map((c) => <circle key={c} cx={c + nhin * 0.5} cy={102} r={9} fill="#E9A3A0" opacity={0.5} />)}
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

