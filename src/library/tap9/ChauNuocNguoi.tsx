import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { HoPhu, KhanLam, RongTheu } from "../TrangPhucQuanTranh";
import type { DoTap } from "./kieu";

/* Tập "Chồng tôi trục vong bằng chậu nước" (23/12/2026): NGƯỜI, áo mũ. Đồ vật ở ChauNuocChung.tsx.
 * DUYẾN: búi tóc thấp, áo cánh tím cà, khuy trắng; ốm thì gầy, quầng mắt (chauNuocGay).
 * TUYÊN: lúc say áo cộc xám, râu lún phún, tóc rối; lúc làm thầy áo nâu cổ đứng, chuỗi hạt gỗ, tóc gọn.
 * GIÁ QUAN TUẦN TRANH (bà Vạn, 60): áo lam thêu rồng vàng, hổ phù, đai lam, khăn lam, thanh long đao (vẽ trong nền). */
export const L = "#2B2233";
export const useUid = () => `chauNuoc-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);
export const AO_DUYEN = "#8E6AA8", AO_SAY = "#8C949C", AO_THAY = "#8A5634", LAM = "#1F56B4", LAM_D = "#12326F", VANG = "#F0C252", DA_DUYEN = "#EFCFB2", DA_TUYEN = "#D2A27A", DA_VAN = "#E2B892", DA_CHUAN = "#C49068", AO_CHUAN = "#8E9AA8";

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `chauNuoc${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn, giận: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
/** chauNuocMieng<n>: đè miệng nghiêm lên nhân vật trong story ở cảnh n */
export const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`chauNuocMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- áo, tóc ---------- */
/** áo cánh Duyến: cổ tròn viền, hàng khuy trắng, hai túi */
const AoCanh: React.FC<{ quy?: boolean }> = ({ quy }) => <g strokeLinejoin="round"><path d="M82 130 Q100 146 118 130" stroke="#E8DDF0" strokeWidth={6} fill="none" /><path d="M100 144 V262" stroke="#5E4478" strokeWidth={2.6} />{[166, 190, 214, 238].map((y) => <circle key={y} cx={100} cy={y} r={3.6} fill="#FFF" stroke={L} strokeWidth={1.3} />)}{!quy && <g><path d="M64 214 H88 V240 H64Z M112 214 H136 V240 H112Z" fill="none" stroke="#5E4478" strokeWidth={2.4} /></g>}{[[70, 160], [130, 168], [76, 196], [126, 200]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.2} fill="#D8C4E8" />)}</g>;
/** áo cộc xám nhàu lúc say: vết ố, cổ giãn */
const AoSay: React.FC = () => <g><path d="M78 130 Q100 158 122 130" stroke="#6E7680" strokeWidth={6} fill="none" /><ellipse cx={118} cy={214} rx={14} ry={9} fill="#6E7680" opacity={0.6} /><ellipse cx={80} cy={180} rx={8} ry={6} fill="#6E7680" opacity={0.5} /><path d="M64 236 q10 6 20 0 M110 248 q12 5 22 -2" stroke="#6E7680" strokeWidth={2.4} fill="none" /></g>;
/** áo nâu thầy: cổ đứng, khuy tết, chuỗi hạt gỗ */
const AoThay: React.FC = () => <g strokeLinejoin="round"><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#6A3E22" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#5A3018" strokeWidth={3} />{[168, 194, 220, 246].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#E8C890" strokeWidth={4} strokeLinecap="round" />)}<path d="M76 136 Q100 228 124 136" stroke={L} strokeWidth={9} fill="none" strokeDasharray="0.1 11" strokeLinecap="round" /><path d="M76 136 Q100 228 124 136" stroke="#B8763A" strokeWidth={6} fill="none" strokeDasharray="0.1 11" strokeLinecap="round" /><circle cx={100} cy={196} r={6} fill="#C0392B" stroke={L} strokeWidth={1.6} /></g>;
const Rau: React.FC = () => <g fill="#4A3A34" opacity={0.55}>{vach(26).map((_, i) => <circle key={i} cx={78 + ((i * 37) % 44)} cy={104 + ((i * 23) % 22)} r={1.5} />)}</g>;
/** áo giá Quan: lam, rồng vàng thêu hai vạt, hổ phù trước ngực, đai lam nạm vàng, cổ giao lĩnh viền vàng */
const AoQuan: React.FC<{ quy?: boolean }> = ({ quy }) => { const h = quy ? 300 : 362; return <g strokeLinejoin="round">
  <path d="M74 130 L100 176 L126 130" stroke={L} strokeWidth={13} fill="none" /><path d="M74 130 L100 176 L126 130" stroke={VANG} strokeWidth={8} fill="none" /><path d="M84 130 L100 158 L116 130Z" fill="#F4F0E4" stroke={L} strokeWidth={2} />
  <g transform="translate(100 186)"><HoPhu s={0.7} /></g>
  <path d="M52 206 H148 V228 H52Z" fill={LAM_D} stroke={L} strokeWidth={2.4} />{[64, 82, 100, 118, 136].map((x) => <rect key={x} x={x - 5} y={211} width={10} height={12} rx={2} fill={VANG} stroke={L} strokeWidth={1} />)}
  <g transform={`translate(72 ${quy ? 262 : 290})`}><RongTheu s={0.36} /></g><g transform={`translate(128 ${quy ? 262 : 300})`}><RongTheu s={0.36} flip /></g>
  <path d={`M44 ${h - 14} Q100 ${h - 2} 156 ${h - 14}`} stroke={VANG} strokeWidth={5} fill="none" /><path d={`M46 ${h - 24} q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0`} stroke="#8CC0F0" strokeWidth={3} fill="none" /></g>; };
/** áo hầu dâng: trắng, viền lam */
const AoHauDang: React.FC = () => <g><path d="M78 130 L100 166 L122 130" stroke={LAM} strokeWidth={6} fill="none" /><path d="M54 206 H146 V222 H54Z" fill={LAM} stroke={L} strokeWidth={2} /></g>;
const QuangMat: React.FC = () => <g fill="none" strokeLinecap="round"><path d="M75 95 Q85 102 95 95 M105 95 Q115 102 125 95" stroke="#8E6A86" strokeWidth={5} opacity={0.75} /><path d="M60 98 Q72 108 72 124 M140 98 Q128 108 128 124" stroke="#B98468" strokeWidth={4.4} opacity={0.85} /></g>;
/** khăn mỏ quạ nâu của bà Chuẩn? không dùng. khăn lau vắt vai Duyến (lau chậu) */
const KhanVai: React.FC = () => <path d="M126 132 Q142 136 146 160 L140 214 L128 212 L132 164 Q128 146 118 138Z" fill="#F2EEE0" stroke={L} strokeWidth={2.4} strokeLinejoin="round" />;
/** bông băng dán sau tai? không. Ống truyền ở cổ tay Duyến (viện) */
const BangTay: React.FC = () => <g />;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  chauNuocAoCanh: { than: ({ back }) => (back ? null : <AoCanh />) }, chauNuocAoCanhQuy: { than: ({ back }) => (back ? null : <AoCanh quy />) },
  chauNuocAoSay: { than: ({ back }) => (back ? null : <AoSay />) }, chauNuocRau: { dau: ({ back }) => (back ? null : <Rau />) },
  chauNuocAoThay: { than: ({ back }) => (back ? null : <AoThay />) },
  chauNuocAoQuan: { than: ({ back }) => (back ? null : <AoQuan />) }, chauNuocAoQuanQuy: { than: ({ back }) => (back ? null : <AoQuan quy />) },
  chauNuocKhanQuan: { dau: ({ back }) => (back ? <path d="M44 80 Q36 22 100 10 Q164 22 156 80 Q100 98 44 80Z" fill={LAM} stroke={L} strokeWidth={3} /> : <KhanLam />) },
  chauNuocHauDang: { than: ({ back }) => (back ? null : <AoHauDang />) },
  chauNuocGay: { dau: ({ back }) => (back ? null : <QuangMat />) },
  chauNuocKhan: { than: ({ back }) => (back ? null : <KhanVai />) }, chauNuocBang: { than: () => <BangTay /> },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-chau-nuoc-truc-vong.py, script đọc thẳng TL) ---------- */
const DUYEN: CharacterLook = { hair: "bun", hairColor: "#2A1E26", skin: DA_DUYEN, shirt: AO_DUYEN, pants: "#3A3448", tap: "chauNuocAoCanh" };
const SAY: CharacterLook = { hair: "messy", hairColor: "#231C20", skin: DA_TUYEN, shirt: AO_SAY, pants: "#3E4458", tap: "chauNuocAoSay chauNuocRau" };
const THAY: CharacterLook = { hair: "short", hairColor: "#231C20", skin: DA_TUYEN, shirt: AO_THAY, pants: "#3A2E2A", tap: "chauNuocAoThay" };
const D = "#1F181E";
export const TL: Record<string, CharacterLook> = {
  duyen: DUYEN, duyenQuy: { ...DUYEN, tap: "chauNuocAoCanhQuy" }, duyenKhan: { ...DUYEN, tap: "chauNuocAoCanh chauNuocKhan" },
  duyenOm: { ...DUYEN, skin: "#E8CCB4", build: "thin", tap: "chauNuocAoCanh chauNuocGay" }, duyenOmQuy: { ...DUYEN, skin: "#E8CCB4", build: "thin", tap: "chauNuocAoCanhQuy chauNuocGay" },
  tuyenSay: SAY, tuyen: THAY, tuyenTho: { ...THAY, shirt: "#5E7A8A", tap: "" },
  con: { hair: "haiBim", hairColor: D, skin: "#F2D4B8", shirt: "#E8584A", pants: "#3A4A7A", child: true, tie: "#FFD23E" },
  conLon: { hair: "braid", hairColor: D, skin: "#F2D4B8", shirt: "#E8584A", pants: "#3A4A7A" },
  con1: { hair: "short", hairColor: D, skin: "#C88E66", shirt: "#4E9A52", pants: "#3A3A44" }, con2: { hair: "messy", hairColor: D, skin: "#D8A47C", shirt: "#E0A03A", pants: "#44404E" },
  chuan: { hair: "short", hairColor: "#B8B2B4", skin: DA_CHUAN, shirt: AO_CHUAN, pants: "#4A4440", wrinkles: true, hunch: true, collar: "canh" },
  doan: { hair: "short", hairColor: D, skin: "#E4C8AE", shirt: "#E8E4D8", pants: "#5A6478" },
  van: { hair: "bun", hairColor: "#3A2E30", skin: DA_VAN, shirt: LAM, robe: LAM, trim: VANG, pants: LAM_D, wrinkles: true, tap: "chauNuocAoQuan chauNuocKhanQuan" },
  vanQuy: { hair: "bun", hairColor: "#3A2E30", skin: DA_VAN, shirt: LAM, robe: LAM, trim: VANG, pants: LAM_D, wrinkles: true, tap: "chauNuocAoQuanQuy chauNuocKhanQuan" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: "#E0B894" },
  toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#6E8C9A", pants: "#34343E" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#F4F2EA", robe: "#F4F2EA", trim: LAM, pants: "#F1ECE0", headwear: "khanVan", hatColor: LAM, tap: "chauNuocHauDang" },
  hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#F4F2EA", robe: "#F4F2EA", trim: LAM, pants: "#F1ECE0", headwear: "khanDong", hatColor: LAM, tap: "chauNuocHauDang" },
  cv: { hair: "short", hairColor: "#6A646A", skin: "#D2A078", shirt: "#3A2A2A", robe: "#3A2A2A", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#2A1E1E", prop: "dan", wrinkles: true },
  cv2: { hair: "short", hairColor: D, skin: "#DDB088", shirt: "#3A2A2A", robe: "#3A2A2A", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#2A1E1E", prop: "trong" },
  k1: { hair: "short", hairColor: D, skin: "#CE9C74", shirt: "#6A8A3E", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#3AA0A8", pants: "#33303A" }, k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#B05A6A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#F0E2C0", pants: "#4A443C", wrinkles: true, collar: "canh" },
  k5: { hair: "bun", hairColor: "#4A2A20", skin: "#F2D2B4", shirt: "#E8A8B8", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#C87A3A", pants: "#33303A" }, k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#E8B83A", pants: "#5A3A4A" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#7A6A9A", pants: "#33303A", wrinkles: true, glasses: true },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, them }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg>
);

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
