import React from "react";
import { useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Character, type CharacterLook, type Expression, type Pose } from "../Character";
import { CayHeo } from "../HoangDoiDo";
import type { DoTap } from "./kieu";
import { DenPinTay, P, R, TrauDong, VoNho, vach } from "./MatTromChung";

/* Tập "Mất trộm lên đền hỏi" (23/12/2026): NGƯỜI, áo mũ, đồ cầm tay, miệng nói.
 * ÔNG BỔNG 66 tuổi: gầy, da sạm, tóc bạc cắt ngắn, áo kaki bạc màu, CHÂN TRÁI TEO (bại liệt từ bé), chống GẬY TRE có tay nắm. Không phải lính: không mũ cối, không quân phục.
 * BÀ HUÂN: khăn mỏ quạ, áo cánh xanh rêu. THẦY HẠP 54: đậm người, áo the nâu; lên giá Ông Hoàng Đôi: áo xanh lá, áo trấn thủ, khăn mỏ rìu, đôi hèo.
 * TUẤT 23: gầy, tóc rối; ngày thường áo khoác xám xanh cũ; ở đền áo hầu dâng trắng viền xanh lá. Tuất chín tuổi: áo cam bạc. */
const L = "#2B2233";

/* ---------- miệng khi nói: khớp nhịp giọng cảnh story n (đếm từ 1) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
export const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `matTrom${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm: vòm trên cong, mép trễ */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`matTromMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- đồ cầm tay (gốc = bàn tay, trục đứng) ---------- */
/** gậy tre có tay nắm cong, chạm đất */
const Gay: React.FC = () => <g><path d="M0 -30 L4 132" stroke={L} strokeWidth={12} strokeLinecap="round" /><path d="M0 -30 L4 132" stroke="#C8A85A" strokeWidth={7} strokeLinecap="round" />{[10, 60, 110].map((y) => <path key={y} d={`M-5 ${y} l12 1`} stroke="#7A5A2A" strokeWidth={3} />)}<path d="M0 -30 Q-2 -48 -22 -46" stroke={L} strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M0 -30 Q-2 -48 -22 -46" stroke="#C8A85A" strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
/** hèo chĩa theo tay đang chỉ (dáng point, góc tay -62) */
const HeoChi: React.FC = () => <g transform="rotate(-62)"><g transform="translate(0 58)"><CayHeo L={66} w={8} /></g></g>;
const Heo2: React.FC = () => <g><g transform="rotate(-10)"><CayHeo L={60} w={7} /></g><g transform="translate(8 0) rotate(8)"><CayHeo L={60} w={7} /></g></g>;
const Khay: React.FC = () => <g transform="translate(0 -14)"><P d="M-56 0 H56 L48 16 H-48Z" f="#B8862A" w={3} />{[-30, -6, 18].map((a, i) => <g key={a} transform={`translate(${a} -6) rotate(${-8 + i * 7})`}><R x={-14} y={-20} w={28} h={20} f="#E83A2A" k={2.4} r={2} /><path d="M-14 -20 L0 -10 L14 -20" stroke="#F2C84A" strokeWidth={2} fill="none" /></g>)}</g>;
const DienThoai: React.FC<{ f: number }> = ({ f }) => <g transform="translate(-2 -26)"><R x={-14} y={-24} w={28} h={50} f="#1A1C22" k={3} r={5} /><R x={-11} y={-19} w={22} h={38} f="#8AB8E8" k={1.5} r={2} /><circle cx={6} cy={-14} r={2.6} fill={f % 30 < 15 ? "#FF3A2A" : "#7A1A14"} /></g>;
const BanhMi: React.FC = () => <g transform="rotate(-20)"><ellipse cx={0} cy={-12} rx={34} ry={13} fill="#E0A860" stroke={L} strokeWidth={3} /><path d="M-20 -18 l8 -6 M-4 -20 l8 -6 M12 -18 l8 -6" stroke="#B87A3A" strokeWidth={3} /></g>;
const BienBan: React.FC = () => <g transform="translate(0 -20) rotate(-6)"><R x={-30} y={-40} w={60} h={78} f="#F6F2E6" k={3} r={2} />{[-26, -16, -6, 4, 14].map((y) => <path key={y} d={`M-22 ${y} h44`} stroke="#8A8A9A" strokeWidth={2} />)}</g>;

export type Lop = DoTap;
export const LOP: Record<string, Lop> = {
  matTromGay: { tay: () => <Gay /> },
  matTromHeo: { tay: () => <g transform="rotate(14)"><CayHeo L={66} w={8} /></g> },
  matTromHeoChi: { tay: () => <HeoChi /> },
  matTromHeo2: { tay: () => <Heo2 /> },
  matTromVo: { tay: () => <g transform="translate(0 -40) scale(0.45)"><VoNho x={0} y={0} r={-8} /></g> },
  matTromKhay: { tay: () => <Khay /> },
  matTromDenPin: { tay: () => <DenPinTay a={-14} /> },
  matTromDienThoai: { tay: ({ f }) => <DienThoai f={f} /> },
  matTromBanhMi: { tay: () => <BanhMi /> },
  matTromTrau: { tay: () => <g transform="translate(0 -14)"><TrauDong x={0} y={0} s={0.34} chia={false} /></g> },
  matTromBienBan: { tay: () => <BienBan /> },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-mat-trom-hoi-den.py, script đọc thẳng TL) ---------- */
const DT = "#1F181E";
const BONG: CharacterLook = { hair: "short", hairColor: "#CFC9C0", skin: "#B9845E", shirt: "#8C7C58", pants: "#4E4A3E", build: "thin", gaunt: true, wrinkles: true, stubble: "#A8A098", collar: "canh" };
const HUAN: CharacterLook = { hair: "bun", hairColor: "#6A6266", skin: "#CE9C74", shirt: "#5A7A62", pants: "#2F2A33", wrinkles: true, headwear: "moQua", hatColor: "#3A3440", collar: "canh" };
const HAP: CharacterLook = { hair: "short", hairColor: "#4A4246", skin: "#DCA67C", shirt: "#5C3B2A", pants: "#2A2626", build: "stout", stubble: "#6A6060", collar: "the" };
const HAP_GIA: CharacterLook = { ...HAP, shirt: "#2F9A56", pants: "#F4F0E4", collar: undefined, hoangDoi: "heo" };
const TUAT: CharacterLook = { hair: "messy", hairColor: DT, skin: "#C99A70", shirt: "#4A5666", pants: "#2A2A32", build: "thin", gaunt: true };
const TUAT_HD: CharacterLook = { ...TUAT, shirt: "#F2EEE2", robe: "#F2EEE2", trim: "#2F9A56", pants: "#F1ECE0" };
export const TL: Record<string, CharacterLook> = {
  bong: BONG, bongGay: { ...BONG, prop: "tap:matTromGay" }, bongHeo: { ...BONG, prop: "tap:matTromHeoChi" }, bongTrau: { ...BONG, prop: "tap:matTromTrau" }, bongBanh: { ...BONG, prop: "tap:matTromBanhMi" },
  bongTre: { ...BONG, hairColor: "#3A3236", stubble: "#4A4044", wrinkles: false },
  huan: HUAN, huanDT: { ...HUAN, prop: "tap:matTromDienThoai" },
  hap: HAP, hapVo: { ...HAP, prop: "tap:matTromVo" }, hapBien: { ...HAP, prop: "tap:matTromBienBan" }, hapGia: HAP_GIA, hapGiaTay: { ...HAP_GIA, hoangDoi: "ao" },
  tuat: TUAT, tuatHd: TUAT_HD, tuatKhay: { ...TUAT_HD, prop: "tap:matTromKhay" }, tuatTrau: { ...TUAT, prop: "tap:matTromTrau" }, tuatTu: { ...TUAT, hair: "short", shirt: "#6A7A8A", pants: "#3A3E48" }, tuatTuTrau: { ...TUAT, hair: "short", shirt: "#6A7A8A", pants: "#3A3E48", prop: "tap:matTromTrau" },
  tuatBe: { hair: "messy", hairColor: DT, skin: "#D2A27A", shirt: "#E0A03A", pants: "#3A3A48", child: true }, tuatBe12: { hair: "messy", hairColor: DT, skin: "#D2A27A", shirt: "#C8B86A", pants: "#3A3A48", child: true },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  toi: { hair: "messy", hairColor: DT, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E" },
  kiem: { hair: "short", hairColor: DT, skin: "#C8936A", shirt: "#4A6A9A", pants: "#3A3A44", stubble: "#4A3A34" },
  tn1: { hair: "short", hairColor: DT, skin: "#D2A078", shirt: "#C8483A", pants: "#2A2E3A", prop: "tap:matTromDenPin" }, tn2: { hair: "messy", hairColor: DT, skin: "#C8936A", shirt: "#3A6A4A", pants: "#2A2E3A", prop: "tap:matTromDenPin" },
  q1: { hair: "short", hairColor: DT, skin: "#E2B892", shirt: "#3A4A7A", pants: "#2A2A32", prop: "tap:matTromDienThoai" }, q2: { hair: "long", hairColor: "#3A2420", skin: "#F0CCA8", shirt: "#C86A8A", pants: "#3A3A4A", prop: "tap:matTromDienThoai" },
  k1: { hair: "short", hairColor: DT, skin: "#CE9C74", shirt: "#7A4A3A", pants: "#3A3438", collar: "canh" }, k2: { hair: "bun", hairColor: DT, skin: "#EFC8A6", shirt: "#C8A04A", pants: "#33303A", headwear: "moQua", hatColor: "#3A3440" },
  k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#6A5A8A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#D8CCA8", pants: "#4A443C", wrinkles: true, collar: "canh" },
  k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#5A8AB8", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: DT, skin: "#C88E66", shirt: "#6A7A3E", pants: "#33303A", stubble: "#4A3A34" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#B8603A", pants: "#5A3A4A", build: "stout" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#4E5A7A", pants: "#33303A", wrinkles: true },
  cu1: { hair: "bald", hairColor: "#000", skin: "#D0A07A", shirt: "#2E3A55", pants: "#E9E4D8", headwear: "khanDong", hatColor: "#1E1A22", wrinkles: true }, cu2: { hair: "short", hairColor: "#E2DED8", skin: "#C8966E", shirt: "#4A3A2E", pants: "#E9E4D8", headwear: "khanDong", hatColor: "#1E1A22", wrinkles: true },
  cb: { hair: "short", hairColor: DT, skin: "#DCAA84", shirt: "#E8E4D8", pants: "#3A3E4A", collar: "soMi" },
  hd1: { hair: "bun", hairColor: DT, skin: "#F0CFB2", shirt: "#F2F0E4", robe: "#F2F0E4", trim: "#2F9A56", pants: "#F1ECE0", headwear: "khanVan", hatColor: "#2F7A4A" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#5A2E3E", robe: "#5A2E3E", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#2A1A22", prop: "dan" },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];

export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; them?: Partial<CharacterLook>; mo?: number; noi?: number };
/** người vẽ sẵn trong nền: (x,y) = giữa hai bàn chân, size = cao. noi: độ há miệng nghiêm (0..1) */
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, them, mo, noi = 0 }) => {
  const look = { ...TL[who], ...them };
  return <g opacity={mo}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" viewBox="0 0 200 400"><Character look={look} expression={e} pose={p} flip={flip} back={back} seed={seed} />{noi > 0.05 && !back && <g transform={flip ? "translate(200 0) scale(-1 1)" : undefined}><g transform={look.build ? `translate(100 0) scale(${look.build === "thin" ? 0.84 : 1.17} 1) translate(-100 0)` : undefined}><MiengNghiem o={noi} da={look.skin ?? "#F3D7BE"} /></g></g>}</svg></g>;
};

/** ÔNG BỔNG ĐỨNG MỘT CHÂN: chân phải (bên phải khung) thẳng chịu sức, chân trái teo co, mũi chân không chạm đất.
 *  Thân trên vẽ bằng Character (cắt bỏ chân). (x,y) = bàn chân đứng, size = cao. p: idle (tay buông vịn cột) / point (cầm hèo chỉ) */
export const BongDung: React.FC<{ x: number; y: number; size: number; p?: Pose; e?: Expression; who?: string; noi?: number; flip?: boolean }> = ({ x, y, size, p = "idle", e = "determined", who = "bong", noi = 0, flip }) => {
  const look = TL[who], id = `matTromBong${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`, f = useCurrentFrame(), run = Math.sin(f / 5) * 0.6;
  return <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" viewBox="0 0 200 400"><g transform={flip ? "translate(200 0) scale(-1 1)" : undefined}>
    <defs><clipPath id={id}><rect x={-400} y={-400} width={1000} height={660} /></clipPath></defs>
    <ellipse cx={116} cy={384} rx={40} ry={7} fill="rgba(0,0,0,0.22)" />
    {/* chân trái teo: ống quần rộng thõng, cẳng nhỏ, bàn chân rủ */}
    <path d="M70 252 Q64 300 74 330 Q78 346 86 352" stroke={L} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M70 252 Q64 300 74 330 Q78 346 86 352" stroke={look.pants} strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d="M80 344 Q86 360 82 372" stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M80 344 Q86 360 82 372" stroke={look.skin} strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={86} cy={372} rx={7} ry={11} fill="#5B3A29" stroke={L} strokeWidth={2.4} transform="rotate(-20 86 372)" />
    {/* chân phải thẳng */}<g transform={`translate(${run} 0)`}><rect x={102} y={248} width={26} height={124} rx={4} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={100} y={364} width={34} height={13} rx={6} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>
    <g clipPath={`url(#${id})`}><Character look={{ ...look, hunch: false }} expression={e} pose={p} seed={3} /></g>
    {noi > 0.05 && <g transform="translate(100 0) scale(0.84 1) translate(-100 0)"><MiengNghiem o={noi} da={look.skin ?? "#B9845E"} /></g>}
  </g></svg>;
};
