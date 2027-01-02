import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";
import { Chu, clamp, FONT, P, Quang, R, r01, useHas } from "./ToSoChung";

/* Tập "Hội thi hầu đồng, giải nhất đã có tên trước ngày thi" (23/12/2026): đồ dùng chung của các file HoiThi*.tsx.
 * BẢNG MÀU: sân khấu hội thi phông ĐỎ SON chữ vàng, viền kim tuyến; giàn sắt đen; đèn PAR quét XANH LÁ, ĐỎ, TÍM;
 *   ghế nhựa ĐỎ; bàn giám khảo phủ khăn XANH DƯƠNG chữ trắng; sân đền Bản Mây mái ngói nâu, đồi thông Yên Thế sẫm phía sau.
 *   Trại gà đồi đất đỏ, chuồng mái tôn xanh rêu; nhà Uyên tường vôi vàng; hiệu in tường xám, đèn tuýp.
 * PHIẾU CHẤM <Phieu>: giấy trắng kẻ bảng, ô điểm viết bút đỏ, dòng "Giám khảo ký" để trống.
 * BẰNG <Bang>: giấy kem viền vàng hoa văn, "GIẢI NHẤT", dòng tên (nhoe = mực loang).
 * PHONG BÌ <PhongBi>: phong bì giấy xi măng dày, cột dây chun đỏ. TÚI VẢI của bà Lựu: túi vải bố nâu, quai xanh. */
export { Chu, clamp, FONT, LN, P, Quang, R, r01, useHas };
export const useUid = () => `hoiThi-${uidGoc()}-`;
export const len = (f: number, a: number, b: number, x0: number, x1: number) => interpolate(f, [a, b], [x0, x1], clamp);
export const vach = (n: number) => Array.from({ length: n });
export const KIM = "#FFD25A", DO_PHONG = "#A8141E", XANH_BAN = "#1E4FA0";

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-hoi-thi-hau-dong.py) ---------- */
const D = "#1D1820";
export const AO_CHAU = "#2A72B8", KHAN_CHAU = "#1E5A9A", DAI_CHAU = "#123E78";
const UYEN: CharacterLook = { hair: "long", hairColor: "#1E1618", skin: "#EBC6A6", shirt: "#E9E2D2", pants: "#3A3440", collar: "canh", build: "thin" };
const UYEN_HAU: CharacterLook = { hair: "bun", hairColor: "#1E1618", skin: "#EBC6A6", shirt: AO_CHAU, robe: AO_CHAU, pants: AO_CHAU, belt: DAI_CHAU, hauDong: true, thread: KIM, headwear: "khanChau", hatColor: KHAN_CHAU, prop: "fan", build: "thin" };
const LUU: CharacterLook = { hair: "bun", hairColor: "#3A2E2C", skin: "#C8946C", shirt: "#7A6A8E", pants: "#2E2A30", wrinkles: true, collar: "baBa" };
const QUE: CharacterLook = { hair: "short", hairColor: "#3A3436", skin: "#DDAE88", shirt: "#2C5E5A", robe: "#2C5E5A", pants: "#E9E4D8", headwear: "khanDong", hatColor: "#16201E", collar: "the", build: "stout" };
export const NT: Record<string, CharacterLook> = {
  uyen: UYEN, uyenHau: UYEN_HAU, uyenTuot: { ...UYEN_HAU, headwear: undefined, prop: "tap:hoiThiKhanTay" }, uyenSup: { ...UYEN_HAU, prop: "none" },
  luu: LUU, luuNon: { ...LUU, headwear: "nonLa" }, luuTui: { ...LUU, prop: "tui" }, luuPB: { ...LUU, prop: "phongBi" },
  que: QUE, quePB: { ...QUE, prop: "phongBi" },
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E", collar: "soMi" },
  ngan: { hair: "long", hairColor: "#2A1C1E", skin: "#E8C0A0", shirt: "#D86A4A", pants: "#2E3040", tie: "#F2D46A" },
  coXuong: { hair: "bun", hairColor: "#2A1C1E", skin: "#F2D2B8", shirt: "#E8C04A", robe: "#E8C04A", pants: "#E8C04A", belt: "#C8281E", hauDong: true, thread: "#FFF4B0", headwear: "khanChau", hatColor: "#D8A020" },
  boXuong: { hair: "short", hairColor: "#2A2428", skin: "#D8A880", shirt: "#F2F0E8", pants: "#2A2A34", build: "stout", collar: "soMi" },
  cv: { hair: "short", hairColor: "#6A646A", skin: "#D6A880", shirt: "#3A2A3A", robe: "#3A2A3A", pants: "#E9E4D8", headwear: "khanDong", hatColor: "#1A1416", wrinkles: true },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#F2E8C8", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#2A72B8" },
  cu: { hair: "greyBun", hairColor: "#D8D4CE", skin: "#D8AC88", shirt: "#5A4A6A", pants: "#2F2A33", wrinkles: true, headwear: "khanVan", hatColor: "#3A2A3A" },
  ts1: { hair: "bun", hairColor: D, skin: "#E8C0A0", shirt: "#E8586A", robe: "#E8586A", pants: "#E8586A", belt: "#A8283A", hauDong: true, headwear: "khanChau", hatColor: "#C8384A" },
  ts2: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#F2D24A", robe: "#F2D24A", pants: "#FFF0C0", belt: "#D8281E", hauDong: true, headwear: "khanDong", hatColor: "#E89A10" },
  ts3: { hair: "bun", hairColor: D, skin: "#EFCBAC", shirt: "#F4F2EE", robe: "#F4F2EE", pants: "#F4F2EE", belt: "#6AA8D8", hauDong: true, headwear: "khanChau", hatColor: "#E8E8F0" },
  ts4: { hair: "bun", hairColor: D, skin: "#E4BA96", shirt: "#C86AB0", robe: "#C86AB0", pants: "#C86AB0", belt: "#8A3A7A", hauDong: true, headwear: "khanChau", hatColor: "#A84A90" },
  d1: { hair: "bun", hairColor: D, skin: "#E4BA96", shirt: "#C8587A", pants: "#2F2A33" }, d2: { hair: "short", hairColor: "#6A646A", skin: "#C8936A", shirt: "#4A7A9A", pants: "#3B3540", wrinkles: true },
  d3: { hair: "messy", hairColor: D, skin: "#B9805A", shirt: "#D8A24A", pants: "#3A3A48" }, d4: { hair: "long", hairColor: "#2A1C1E", skin: "#EFCBAC", shirt: "#5AA08E", pants: "#3B3540" },
  d5: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5E62A0", pants: "#33343E" }, d6: { hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#D8784A", pants: "#3A3438", build: "stout" },
  ca: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A6A4A", pants: "#3A4030", collar: "quanPhuc" },
};
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; mo?: number; talk?: boolean; r?: number; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, mo, talk, r, them }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo}><Character look={{ ...NT[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
const L = "#2B2233";
type Nhip = { chunks?: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
/** hoiThiMieng<n>: đè miệng nghiêm lên nhân vật trong story ở cảnh n, tự lấy nhịp giọng và màu da người nói */
export const MIENG: Record<string, DoTap> = Object.fromEntries(vach(160).map((_, i) => [`hoiThiMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- Trời, đồi thông Yên Thế ---------- */
export type Gio = "ngay" | "dem" | "hoang" | "chieu";
export const gioOf = (has: (k: string) => boolean): Gio => (["dem", "hoang", "chieu"] as Gio[]).find((k) => has(k)) ?? "ngay";
const TROI: Record<Gio, string[]> = { ngay: ["#7EC0E4", "#C4E4EC", "#F4F0D4"], dem: ["#0A0E1E", "#1A1A36", "#2E2440"], hoang: ["#3E3A6E", "#C8647A", "#F6B070"], chieu: ["#8AB4D4", "#E8C8A0", "#F8E0B0"] };
export const Troi: React.FC<{ g: Gio; y: number }> = ({ g, y }) => { const id = useUid(), f = useCurrentFrame(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{TROI[g].map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient></defs><rect x={-300} y={-300} width={1680} height={y + 420} fill={`url(#${id})`} />
  {g === "dem" && vach(34).map((_, i) => <circle key={i} cx={r01(i, 1) * 1240 - 80} cy={r01(i, 2) * y * 0.7} r={2 + r01(i, 3) * 3} fill="#E8E4FF" opacity={0.3 + 0.35 * Math.sin(f / 13 + i)} />)}
  {g === "hoang" && <g><Quang x={300} y={y - 40} r={560} k={1} c="#FF9A5A" /><circle cx={300} cy={y - 30} r={80} fill="#FFD89A" /></g>}
  {(g === "ngay" || g === "chieu") && [[200, 220, 1], [760, 150, 0.7], [540, 380, 0.5]].map(([x, v, s], i) => <path key={i} transform={`translate(${x + f * 0.3} ${v}) scale(${s})`} d="M-130 26 Q-140 -26 -76 -24 Q-50 -74 14 -54 Q70 -80 100 -28 Q150 -20 128 26 Q0 40 -130 26Z" fill="#fff" opacity={0.8} />)}</g>; };
/** dãy đồi thông phía sau: đỉnh ở y, màu theo giờ */
export const DoiThong: React.FC<{ y: number; g: Gio; k?: number }> = ({ y, g, k = 1 }) => { const c = g === "dem" ? ["#141A26", "#0E1420"] : g === "hoang" ? ["#4A3A58", "#3A2E48"] : ["#5E8A6A", "#4A7A5A"]; return <g><path d={`M-300 ${y + 60} Q0 ${y - 60 * k} 260 ${y + 10} T760 ${y - 30} T1380 ${y + 20} V${y + 900} H-300Z`} fill={c[0]} />{vach(28).map((_, i) => { const x = -200 + i * 54, v = y + 30 - Math.sin(i * 0.7) * 50 * k; return <path key={i} d={`M${x} ${v + 50} L${x + 22} ${v - 40} L${x + 44} ${v + 50}Z`} fill={c[1]} />; })}<path d={`M-300 ${y + 140} Q300 ${y + 70} 700 ${y + 130} T1380 ${y + 110} V${y + 900} H-300Z`} fill={c[1]} /></g>; };
export const Oi: React.FC<{ k?: number; c?: string }> = ({ k = 0.35, c = "#060A18" }) => { const id = useUid(); return <g><defs><radialGradient id={id} cx="50%" cy="46%" r="76%"><stop offset="50%" stopColor={c} stopOpacity={0} /><stop offset="100%" stopColor={c} stopOpacity={k} /></radialGradient></defs><rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${id})`} /></g>; };
/** dải tối đỡ chữ: phủ hết bề ngang, mờ dần cả hai đầu, không mép */
export const DaiToi: React.FC<{ y: number; h: number; k?: number }> = ({ y, h, k = 0.78 }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{[[0, 0], [0.18, 0.25], [0.38, 1], [0.62, 1], [0.84, 0.25], [1, 0]].map(([o, q]) => <stop key={o} offset={o} stopColor="#080A16" stopOpacity={q * k} />)}</linearGradient></defs><rect x={-400} y={y} width={1880} height={h} fill={`url(#${id})`} /></g>; };

/* ---------- Đèn sân khấu ---------- */
const PAR = ["#3AE07A", "#FF3A4A", "#A65AFF", "#3AE07A"];
/** đèn PAR treo giàn: gốc = thân đèn; chùm sáng quét theo khung. i = lệch pha, tat = tắt */
export const DenPar: React.FC<{ x: number; y: number; i?: number; dai?: number; tat?: boolean; c?: string }> = ({ x, y, i = 0, dai = 1300, tat, c }) => { const f = useCurrentFrame(), goc = Math.sin(f / 26 + i * 1.7) * 18 + (x < 540 ? -12 : 12), mau = c ?? PAR[(Math.floor(f / 22) + i) % 3], nhay = 0.55 + 0.45 * Math.abs(Math.sin(f / 9 + i));
  return <g>{!tat && <path transform={`translate(${x} ${y}) rotate(${-goc})`} d={`M-18 20 L${-dai * 0.22} ${dai} H${dai * 0.22} L18 20Z`} fill={mau} opacity={0.16 * nhay} style={{ mixBlendMode: "screen" }} />}<g transform={`translate(${x} ${y}) rotate(${-goc})`}><R x={-26} y={-40} w={52} h={64} f="#1A1A20" k={5} r={8} /><ellipse cy={24} rx={24} ry={9} fill={tat ? "#2A2A30" : mau} stroke={LN} strokeWidth={4} /></g>{!tat && <Quang x={x} y={y + 20} r={70} k={1.2} c={mau} />}</g>; };
/** dây giàn sắt đen ngang trên cùng */
export const Gian: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = -300, x1 = 1380 }) => <g><R x={x0} y={y - 26} w={x1 - x0} h={52} f="#22222A" k={6} />{vach(Math.ceil((x1 - x0) / 60)).map((_, i) => <path key={i} d={`M${x0 + i * 60} ${y - 22} L${x0 + i * 60 + 30} ${y + 22} L${x0 + i * 60 + 60} ${y - 22}`} stroke="#4A4A56" strokeWidth={5} fill="none" />)}</g>;

/* ---------- Phông sân khấu ---------- */
/** PHÔNG ĐỎ hội thi: (x,y) = góc trái trên, rộng w. lan = "LẦN THỨ I" / "LẦN THỨ II". tat = tối, rách = phông đã gỡ một nửa */
export const Phong: React.FC<{ x: number; y: number; w: number; h: number; lan?: number; toi?: number; rach?: boolean }> = ({ x, y, w, h, lan = 2, toi = 0, rach }) => { const id = useUid(), f = useCurrentFrame(), cx = x + w / 2, s = w / 1000;
  return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C81E28" /><stop offset="100%" stopColor="#7A0E16" /></linearGradient></defs>
    {rach ? <path d={`M${x} ${y} H${x + w} V${y + h * 0.4} L${x + w * 0.7} ${y + h * 0.55} L${x + w * 0.45} ${y + h * 0.36} L${x + w * 0.2} ${y + h * 0.7} L${x} ${y + h * 0.5}Z`} fill={`url(#${id})`} stroke={LN} strokeWidth={8} /> : <R x={x} y={y} w={w} h={h} f={`url(#${id})`} k={8} />}
    <R x={x + 14 * s} y={y + 14 * s} w={w - 28 * s} h={h - 28 * s} f="none" s={KIM} k={6 * s} o={rach ? 0 : 1} />
    {vach(9).map((_, i) => <circle key={i} cx={x + w * (0.08 + i * 0.105)} cy={y + h * 0.12} r={9 * s} fill="#FFF4B0" opacity={0.5 + 0.5 * Math.sin(f / 5 + i)} />)}
    <Chu x={cx} y={y + h * 0.33} s={74 * s} c={KIM} a="middle" b={900} w={w * 0.86}>HỘI THI HẦU ĐỒNG</Chu>
    {!rach && <g><Chu x={cx} y={y + h * 0.5} s={58 * s} c="#FFF0C0" a="middle" b={800} w={w * 0.56}>MỞ RỘNG</Chu><Chu x={cx} y={y + h * 0.64} s={34 * s} c={KIM} a="middle" b={700}>{lan === 1 ? "LẦN THỨ I" : "LẦN THỨ II"} · YÊN THẾ</Chu>
      <Chu x={cx} y={y + h * 0.8} s={26 * s} c="#FFD8C8" a="middle" b={600}>CÂU LẠC BỘ HẦU ĐỒNG BẢN MÂY</Chu></g>}
    {toi > 0 && <rect x={x} y={y} width={w} height={h} fill="#06060E" opacity={toi} />}</g>; };

/** SÂN KHẤU: mặt sàn gỗ (cao y0, rộng từ xa..xb), phông, giàn, đèn, ban thờ nhỏ, chiếu đỏ, bậc gỗ ở giữa. k = tỉ lệ (1 = cận) */
export const SanKhau: React.FC<{ y0: number; xa: number; xb: number; phongH: number; lan?: number; tat?: boolean; rach?: boolean; denTat?: boolean; bac?: boolean }> = ({ y0, xa, xb, phongH, lan = 2, tat, rach, denTat, bac = true }) => { const w = xb - xa, cx = (xa + xb) / 2, s = w / 1000;
  return <g strokeLinejoin="round">
    {/* giàn khung */}{[xa - 20 * s, xb + 20 * s].map((a) => <R key={a} x={a - 18 * s} y={y0 - phongH - 120 * s} w={36 * s} h={phongH + 120 * s} f="#22222A" k={5} />)}
    <Phong x={xa + 30 * s} y={y0 - phongH} w={w - 60 * s} h={phongH * 0.92} lan={lan} toi={tat ? 0.5 : 0} rach={rach} />
    {/* ban thờ nhỏ trên sân khấu, góc phải */}{!rach && <g transform={`translate(${xb - 150 * s} ${y0 - 6 * s}) scale(${s})`}><R x={-90} y={-130} w={180} h={130} f="#8A2A1A" k={6} /><R x={-100} y={-150} w={200} h={24} f="#C89A3A" k={5} /><path d="M-60 -150 V-200 M60 -150 V-200" stroke={LN} strokeWidth={6} /><circle cx={-60} cy={-210} r={12} fill="#FFB040" /><circle cx={60} cy={-210} r={12} fill="#FFB040" /><ellipse cx={0} cy={-170} rx={40} ry={18} fill="#F2E0A0" stroke={LN} strokeWidth={5} />{[-24, 0, 24].map((a) => <path key={a} d={`M${a} -170 V-240`} stroke="#C8281E" strokeWidth={4} />)}</g>}
    <Gian y={y0 - phongH - 120 * s} x0={xa - 60 * s} x1={xb + 60 * s} />
    {[0.12, 0.32, 0.68, 0.88].map((t, i) => <DenPar key={t} x={xa + w * t} y={y0 - phongH - 90 * s} i={i} dai={phongH * 2.4} tat={denTat || tat} />)}
    {/* mặt sàn */}<P d={`M${xa - 40 * s} ${y0} H${xb + 40 * s} L${xb + 70 * s} ${y0 + 40 * s} H${xa - 70 * s}Z`} f="#6A4028" w={6} /><R x={xa - 70 * s} y={y0 + 40 * s} w={w + 140 * s} h={110 * s} f="#4A2A1A" k={6} />
    {vach(8).map((_, i) => <path key={i} d={`M${xa - 70 * s + i * (w + 140 * s) / 8} ${y0 + 40 * s} v${110 * s}`} stroke="#3A2014" strokeWidth={4} />)}
    {/* viền kim tuyến mép sân khấu */}<path d={`M${xa - 70 * s} ${y0 + 46 * s} H${xb + 70 * s}`} stroke={KIM} strokeWidth={8 * s} />{vach(12).map((_, i) => <path key={i} d={`M${xa - 60 * s + i * (w + 120 * s) / 12} ${y0 + 46 * s} q${(w + 120 * s) / 24} ${30 * s} ${(w + 120 * s) / 12} 0`} stroke={KIM} strokeWidth={5 * s} fill="none" />)}
    {/* chiếu đỏ giữa sân khấu */}<P d={`M${cx - 260 * s} ${y0 + 4 * s} L${cx - 220 * s} ${y0 - 30 * s} H${cx + 220 * s} L${cx + 260 * s} ${y0 + 4 * s}Z`} f="#B8323A" w={4} /><path d={`M${cx - 230 * s} ${y0 - 14 * s} H${cx + 230 * s}`} stroke="#E8B04A" strokeWidth={4 * s} />
    {bac && <g>{vach(4).map((_, i) => <P key={i} d={`M${cx - (110 + i * 12) * s} ${y0 + (40 + i * 30) * s} H${cx + (110 + i * 12) * s} V${y0 + (70 + i * 30) * s} H${cx - (110 + i * 12) * s}Z`} f={i % 2 ? "#8A5A38" : "#9A6A44"} w={4} />)}</g>}
  </g>; };

/* ---------- Ghế, khán giả ---------- */
/** ghế nhựa đỏ nhìn từ sau: gốc = giữa chân */
export const Ghe: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#D8283A" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-46 0 L-40 -70 M46 0 L40 -70" stroke={LN} strokeWidth={12} /><path d="M-46 0 L-40 -70 M46 0 L40 -70" stroke={c} strokeWidth={6} /><P d="M-52 -66 H52 L48 -150 Q0 -160 -48 -150Z" f={c} w={6} /><path d="M-30 -130 H30 M-30 -110 H30" stroke="#8A1424" strokeWidth={5} /></g>;
const TOC = ["#1E1618", "#2A2024", "#3A3034", "#D8D4CE", "#1A1418"], AO = ["#4A7A9A", "#C8587A", "#D8A24A", "#5AA08E", "#5E62A0", "#D8784A", "#8A8A5A", "#7A5A8A", "#E8E4DA", "#3A5A3A"];
/** một người khán giả nhìn từ sau (đầu + vai), gốc = giữa vai. dung = đứng dậy (cao hơn), vo = giơ tay vỗ */
export const KhachSau: React.FC<{ x: number; y: number; s?: number; i?: number; vo?: boolean; dt?: boolean; toi?: number }> = ({ x, y, s = 1, i = 0, vo, dt, toi = 0 }) => { const f = useCurrentFrame(), ao = AO[i % AO.length], toc = TOC[i % TOC.length], v = vo ? Math.abs(Math.sin(f / 3 + i)) * 10 : 0;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {vo && [-1, 1].map((k) => <path key={k} d={`M${k * 50} -20 Q${k * 70} -90 ${k * (14 + v)} -150`} stroke={ao} strokeWidth={26} fill="none" strokeLinecap="round" />)}
    <P d="M-70 60 Q-70 -20 -40 -30 H40 Q70 -20 70 60Z" f={ao} w={5} /><circle cy={-66} r={42} fill={toc} stroke={LN} strokeWidth={5} />{i % 4 === 1 && <circle cy={-104} r={18} fill={toc} stroke={LN} strokeWidth={4} />}
    {dt && <g transform="translate(36 -130)"><path d="M-30 110 L0 0" stroke="#8A8A94" strokeWidth={6} /><R x={-20} y={-60} w={40} h={70} f="#1A1A22" k={4} r={6} /><rect x={-15} y={-54} width={30} height={56} fill="#6AD0FF" opacity={0.6 + 0.4 * Math.sin(f / 5)} /></g>}
    {toi > 0 && <path d="M-72 62 Q-72 -22 -40 -32 H40 Q72 -22 72 62Z M-44 -66 a44 44 0 1 0 88 0 a44 44 0 1 0 -88 0" fill="#06060E" opacity={toi} />}</g>; };
/** dãy ghế có người ngồi nhìn từ sau: hàng n (0 = gần) */
export const HangKhach: React.FC<{ y: number; n: number; s: number; trong?: number; vo?: boolean; dt?: number[]; lech?: number; toi?: number; bo?: number[] }> = ({ y, n, s, trong = 0, vo, dt = [], lech = 0, toi = 0, bo = [] }) => <g>{vach(n).map((_, i) => { const x = -60 + lech + i * (1200 / n) + (r01(i, y) - 0.5) * 20; return bo.includes(i) ? null : r01(i, y + 3) < trong ? <Ghe key={i} x={x} y={y + 40 * s} s={s * 1.05} /> : <g key={i}><Ghe x={x} y={y + 40 * s} s={s * 1.05} /><KhachSau x={x} y={y - 90 * s - (vo ? 40 * s : 0)} s={s} i={i + Math.round(y)} vo={vo} dt={dt.includes(i)} toi={toi} /></g>; })}</g>;

/* ---------- Bàn giám khảo ---------- */
/** BÀN GIÁM KHẢO phủ khăn xanh dương, chữ "BAN GIÁM KHẢO": gốc = giữa mép đất trước bàn, rộng 900·s. ngan = ngăn kéo kéo ra (0..1) */
export const BanGK: React.FC<{ x: number; y: number; s?: number; giay?: boolean; nuoc?: boolean }> = ({ x, y, s = 1, giay = true, nuoc = true }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <P d="M-470 -300 H470 L480 -270 H-480Z" f="#8A5A3A" w={7} />
  {giay && <g><P d="M-330 -296 L-250 -300 L-240 -284 L-326 -280Z" f="#F8F6EE" w={3} /><P d="M150 -298 L240 -300 L246 -284 L156 -282Z" f="#F8F6EE" w={3} /></g>}
  {nuoc && [-120, 320].map((a) => <g key={a}><R x={a - 14} y={-370} w={28} h={72} f="#CFE8F4" k={4} r={6} /><R x={a - 9} y={-384} w={18} h={16} f="#2A72B8" k={3} /></g>)}
  <P d="M-480 -270 H480 V0 H-480Z" f={XANH_BAN} w={8} />{vach(10).map((_, i) => <path key={i} d={`M${-460 + i * 100} -260 Q${-450 + i * 100} -130 ${-470 + i * 100} -4`} stroke="#163E80" strokeWidth={5} fill="none" />)}
  <path d="M-480 -250 H480" stroke={KIM} strokeWidth={6} /><R x={-260} y={-200} w={520} h={86} f="#F4F2EA" k={5} r={6} /><Chu x={0} y={-140} s={52} c="#0E2A60" a="middle" b={900} w={470}>BAN GIÁM KHẢO</Chu></g>;
/** bảng tên giám khảo nhỏ đặt trên bàn */
export const BangTen: React.FC<{ x: number; y: number; s?: number; ten: string }> = ({ x, y, s = 1, ten }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-90 0 L-80 -50 H80 L90 0Z" f="#F4F2EA" w={4} /><Chu x={0} y={-16} s={22} c="#0E2A60" a="middle" b={800} w={150}>{ten}</Chu></g>;

/* ---------- Giấy tờ ---------- */
const DIEM = ["9,5", "9,0", "8,5", "9,5", "8,0", "9,0", "7,5", "8,5", "9,0", "8,0", "7,0", "8,5"];
/** PHIẾU CHẤM ĐIỂM: gốc = góc trái trên, rộng 600·s, cao 800·s. day = ô điểm điền kín · ky = đã ký (không bao giờ) */
export const Phieu: React.FC<{ x: number; y: number; s?: number; r?: number; day?: boolean; ten?: boolean }> = ({ x, y, s = 1, r = 0, day = true, ten = true }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <R x={6} y={8} w={600} h={800} f="#000" k={0} o={0.25} /><R x={0} y={0} w={600} h={800} f="#FBFAF4" k={5} />
  <Chu x={300} y={70} s={40} c="#1A1A2A" a="middle" b={900} w={420}>PHIẾU CHẤM ĐIỂM</Chu><Chu x={300} y={110} s={22} c="#3A3A4A" a="middle" b={600}>Hội thi hầu đồng mở rộng · Chung kết</Chu>
  <R x={40} y={140} w={520} h={520} f="none" k={3} />{vach(7).map((_, i) => <path key={i} d={`M40 ${140 + (i + 1) * 65} H560`} stroke={LN} strokeWidth={2.4} />)}<path d="M330 140 V660 M450 140 V660" stroke={LN} strokeWidth={2.4} />
  <Chu x={60} y={185} s={22} c="#1A1A2A" b={800}>Thí sinh</Chu><Chu x={345} y={185} s={22} c="#1A1A2A" b={800}>Giá hầu</Chu><Chu x={465} y={185} s={22} c="#1A1A2A" b={800}>Điểm</Chu>
  {vach(7).map((_, i) => <g key={i}>{ten && <Chu x={60} y={250 + i * 65} s={20} c="#2A2A3A" b={600}>{["Số 07", "Số 18", "Số 23", "Số 41", "Số 56", "Số 72", "Số 100"][i]}</Chu>}<path d={`M345 ${242 + i * 65} q20 -10 40 0 t40 0`} stroke="#5A5A6A" strokeWidth={3} fill="none" />{day && <Chu x={470} y={252 + i * 65} s={34} c="#D81E28" b={800} n>{DIEM[i]}</Chu>}</g>)}
  <Chu x={60} y={720} s={22} c="#1A1A2A" b={700}>Giám khảo ký:</Chu><path d="M230 726 H540" stroke={LN} strokeWidth={2.4} strokeDasharray="8 8" />
  <Chu x={60} y={770} s={20} c="#5A5A6A" b={600}>Ngày 23 tháng 11</Chu></g>;
/** BẰNG GIẢI NHẤT viền vàng: gốc = góc trái trên, rộng 700·s, cao 500·s. nhoe = mực loang dòng tên (0..1) · ten = có in tên */
export const Bang: React.FC<{ x: number; y: number; s?: number; r?: number; nhoe?: number; ten?: boolean; giai?: string }> = ({ x, y, s = 1, r = 0, nhoe = 0, ten = true, giai = "GIẢI NHẤT" }) => { const id = useUid();
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><defs><filter id={id}><feGaussianBlur stdDeviation={nhoe * 9} /></filter></defs>
    <R x={6} y={8} w={700} h={500} f="#000" k={0} o={0.25} /><R x={0} y={0} w={700} h={500} f="#FFF6DC" k={5} /><R x={18} y={18} w={664} h={464} f="none" s="#D8A030" k={10} /><R x={34} y={34} w={632} h={432} f="none" s="#B8281E" k={3} />
    {[[34, 34], [666, 34], [34, 466], [666, 466]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={18} fill="#D8A030" stroke={LN} strokeWidth={3} />)}
    <Chu x={350} y={110} s={30} c="#8A1A14" a="middle" b={800}>GIẤY CHỨNG NHẬN</Chu><Chu x={350} y={190} s={64} c="#C8281E" a="middle" b={900} w={420}>{giai}</Chu>
    <Chu x={350} y={240} s={22} c="#3A2A1A" a="middle" b={600}>Hội thi hầu đồng mở rộng lần thứ II</Chu>
    {ten && <g><g filter={nhoe > 0 ? `url(#${id})` : undefined}><Chu x={350} y={320} s={44} c="#1A1A3A" a="middle" b={800} w={460}>NGUYỄN THỊ UYÊN</Chu></g>{nhoe > 0 && <g>{vach(7).map((_, i) => <ellipse key={i} cx={150 + i * 66 + r01(i, 3) * 20} cy={306 + r01(i, 4) * 24} rx={30 + r01(i, 5) * 30 * nhoe} ry={16 + nhoe * 14} fill="#1A1A3A" opacity={0.35 + 0.4 * nhoe} />)}<path d="M120 330 Q300 300 590 336" stroke="#1A1A3A" strokeWidth={22 * nhoe} opacity={0.5} fill="none" /></g>}</g>}
    <path d="M150 340 H550" stroke="#8A6A3A" strokeWidth={2} strokeDasharray="6 6" /><Chu x={350} y={390} s={20} c="#3A2A1A" a="middle" b={600}>Giá Chầu Đệ Nhị Thượng Ngàn</Chu>
    <circle cx={540} cy={420} r={40} fill="none" stroke="#C8281E" strokeWidth={5} opacity={0.75} /><Chu x={540} y={428} s={16} c="#C8281E" a="middle" b={800} o={0.75}>CLB</Chu></g>; };
/** PHONG BÌ dày giấy xi măng, dây chun đỏ: gốc = giữa, rộng 300·s */
export const PhongBi: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><R x={-150} y={-84} w={300} h={168} f="#C8A26A" k={6} r={6} /><R x={-146} y={-80} w={292} h={30} f="#B89058" k={0} /><path d="M-150 -84 L0 10 L150 -84" stroke="#8A6A3A" strokeWidth={5} fill="none" /><path d="M-60 -84 V84 M60 -84 V84" stroke="#D8283A" strokeWidth={8} /><path d="M-150 84 Q0 70 150 84" stroke="#8A6A3A" strokeWidth={4} fill="none" /></g>;
/** ĐIỆN THOẠI: gốc = giữa, màn hình rộng 520·s cao 1000·s; con = nội dung màn hình (hệ tọa độ màn hình 0..520, 0..1000) */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode; den?: boolean }> = ({ x, y, s = 1, r = 0, children, den }) => { const id = useUid(); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><defs><clipPath id={id}><rect x={0} y={0} width={520} height={1000} rx={20} /></clipPath></defs>{den && <Quang x={0} y={0} r={700} k={0.7} c="#8AC8FF" />}<R x={-290} y={-560} w={580} h={1120} f="#16161C" k={8} r={60} /><g transform="translate(-260 -500)"><g clipPath={`url(#${id})`}><rect x={0} y={0} width={520} height={1000} fill="#F4F6FA" />{children}</g></g><R x={-60} y={-546} w={120} h={22} f="#000" k={0} r={11} /></g>; };
/** thanh trên của màn hình chat (không logo): tên người, chấm xanh */
export const ThanhChat: React.FC<{ ten: string; c?: string }> = ({ ten, c = "#2E7AD8" }) => <g><rect x={0} y={0} width={520} height={110} fill={c} /><Chu x={26} y={40} s={20} c="#fff" b={600}>9:41</Chu><path d="M24 80 l16 -14 M24 80 l16 14" stroke="#fff" strokeWidth={5} /><circle cx={84} cy={80} r={22} fill="#fff" opacity={0.9} /><Chu x={118} y={90} s={30} c="#fff" b={800}>{ten}</Chu></g>;
/** bong bóng tin nhắn: (x,y) góc trái trên, rộng w; dong = các dòng chữ */
export const Bong: React.FC<{ x: number; y: number; w: number; dong: string[]; minh?: boolean; s?: number; gio?: string }> = ({ x, y, w, dong, minh, s = 26, gio }) => <g><R x={x} y={y} w={w} h={dong.length * s * 1.35 + 30 + (gio ? 24 : 0)} f={minh ? "#D6ECFF" : "#FFFFFF"} k={3} r={18} />{dong.map((d, i) => <Chu key={i} x={x + 18} y={y + 22 + s + i * s * 1.35} s={s} c="#1A1A2A" b={600}>{d}</Chu>)}{gio && <Chu x={x + w - 14} y={y + dong.length * s * 1.35 + 40} s={16} c="#7A7A8A" a="end" b={500}>{gio}</Chu>}</g>;

/* ---------- Đồ khác ---------- */
/** TÚI VẢI bố nâu quai xanh của bà Lựu: gốc = đáy giữa */
export const TuiVai: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-50 -150 Q-50 -230 0 -230 Q50 -230 50 -150" stroke="#2A6A9A" strokeWidth={14} fill="none" /><P d="M-90 -160 H90 L100 0 H-100Z" f="#B8945E" w={6} /><path d="M-80 -120 H80" stroke="#8A6A3A" strokeWidth={4} strokeDasharray="10 8" /></g>;
/** cúp vàng: gốc = đáy giữa */
export const Cup: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><Quang x={0} y={-200} r={260} k={0.8} c="#FFD25A" /><R x={-90} y={-60} w={180} h={60} f="#3A2A1A" k={6} /><P d="M-30 -60 L-20 -130 H20 L30 -60Z" f="#E8B830" w={6} /><P d="M-110 -330 H110 Q110 -140 0 -130 Q-110 -140 -110 -330Z" f="#F2C840" w={7} /><path d="M-110 -300 Q-180 -300 -170 -230 Q-160 -180 -96 -190 M110 -300 Q180 -300 170 -230 Q160 -180 96 -190" stroke={LN} strokeWidth={16} fill="none" /><path d="M-110 -300 Q-180 -300 -170 -230 Q-160 -180 -96 -190 M110 -300 Q180 -300 170 -230 Q160 -180 96 -190" stroke="#F2C840" strokeWidth={8} fill="none" /><path d="M-60 -300 Q-60 -200 -20 -170" stroke="#FFF4B0" strokeWidth={10} fill="none" opacity={0.7} /></g>;
/** HÒM GỖ đựng áo hầu: gốc = đáy giữa, rộng 360·s. mo = nắp mở (0..1) */
export const HomAo: React.FC<{ x: number; y: number; s?: number; mo?: number; ao?: boolean }> = ({ x, y, s = 1, mo = 0, ao }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><P d="M-180 -200 H180 V0 H-180Z" f="#7A4A2A" w={7} /><path d="M-180 -140 H180 M-180 -70 H180" stroke="#5A3218" strokeWidth={5} /><R x={-20} y={-180} w={40} h={40} f="#C8A04A" k={4} />
  {ao && <P d="M-160 -200 Q-120 -240 0 -236 Q120 -240 160 -200Z" f={AO_CHAU} w={5} />}{ao && <path d="M-140 -214 Q0 -230 140 -214" stroke={KIM} strokeWidth={5} fill="none" />}
  <g transform={`translate(0 -200) scale(1 ${1 - mo * 1.6})`}><P d="M-190 0 H190 V-60 Q0 -90 -190 -60Z" f="#8A5A32" w={7} /></g></g>;
/** CON GÀ ri: gốc = chân, quay phải; mo = mổ */
export const Ga: React.FC<{ x: number; y: number; s?: number; lat?: boolean; i?: number; c?: string }> = ({ x, y, s = 1, lat, i = 0, c }) => { const f = useCurrentFrame(), mo = Math.max(0, Math.sin(f / 7 + i * 2)) * 20, mau = c ?? ["#C8783A", "#E8D8B0", "#8A4A2A", "#D8A050"][i % 4];
  return <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round"><path d="M-10 0 V-40 M14 0 V-40" stroke="#D8A030" strokeWidth={6} /><P d="M-70 -90 Q-90 -150 -40 -140 Q0 -110 40 -100 Q60 -50 20 -40 H-30 Q-70 -50 -70 -90Z" f={mau} w={5} /><P d="M-70 -110 Q-110 -170 -80 -180 Q-60 -150 -50 -120Z" f="#2A3A2A" w={4} />
    <g transform={`rotate(${mo} 40 -100)`}><circle cx={52} cy={-120} r={22} fill={mau} stroke={LN} strokeWidth={5} /><P d="M44 -142 q6 -16 14 -4 q8 -12 12 4Z" f="#D8283A" w={3} /><P d="M72 -122 L90 -114 L72 -110Z" f="#E8A020" w={3} /><circle cx={58} cy={-124} r={4} fill={LN} /></g></g>; };
/** CHUỒNG GÀ mái tôn xanh rêu, lưới: gốc = giữa chân, rộng 700·s. trong = không gà, mo = cửa mở toang */
export const Chuong: React.FC<{ x: number; y: number; s?: number; trong?: boolean; mo?: boolean; toi?: boolean }> = ({ x, y, s = 1, trong, mo, toi }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <P d="M-380 -420 L0 -500 L380 -420 L380 -380 H-380Z" f={toi ? "#3A4A40" : "#5E7A62"} w={7} />{vach(12).map((_, i) => <path key={i} d={`M${-360 + i * 64} -424 L${-340 + i * 64} -380`} stroke={toi ? "#2A3A30" : "#4A6450"} strokeWidth={5} />)}
  <R x={-350} y={-380} w={700} h={380} f={toi ? "#3A3228" : "#8A7458"} k={7} />{vach(14).map((_, i) => <path key={i} d={`M${-350 + i * 50} -380 V0`} stroke={toi ? "#2A2420" : "#6A5640"} strokeWidth={4} />)}{vach(7).map((_, i) => <path key={i} d={`M-350 ${-380 + i * 54} H350`} stroke={toi ? "#2A2420" : "#6A5640"} strokeWidth={3} />)}
  {mo ? <P d="M120 -300 L260 -320 V-10 L120 -10Z" f="#4A3A2A" w={6} /> : <R x={120} y={-300} w={140} h={290} f="#6A5440" k={6} />}{mo && <P d="M260 -320 L360 -300 V20 L260 -10Z" f="#8A7458" w={6} />}
  {!trong && vach(5).map((_, i) => <Ga key={i} x={-300 + i * 90} y={-10} s={0.6} i={i} lat={i % 2 === 1} />)}
  <path d="M-380 0 H380" stroke="#5A3A2A" strokeWidth={8} /></g>;
/** máng ăn bằng tôn */
export const Mang: React.FC<{ x: number; y: number; s?: number; thoc?: boolean }> = ({ x, y, s = 1, thoc }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-200 -50 H200 L170 0 H-170Z" f="#8A9098" w={6} />{thoc && <ellipse cy={-50} rx={190} ry={14} fill="#E8C060" />}</g>;
/** thóc rơi lấm tấm */
export const Thoc: React.FC<{ x: number; y: number; w?: number; n?: number }> = ({ x, y, w = 400, n = 40 }) => <g>{vach(n).map((_, i) => <ellipse key={i} cx={x + (r01(i, 9) - 0.5) * w} cy={y + r01(i, 8) * 80} rx={5} ry={3} fill="#E8C060" />)}</g>;
/** MÁY IN văn phòng: gốc = đáy giữa, rộng 400·s. ra = tờ đang ra (0..1) */
export const MayIn: React.FC<{ x: number; y: number; s?: number; ra?: number; giay?: React.ReactNode }> = ({ x, y, s = 1, ra = 0.5, giay }) => { const f = useCurrentFrame(), rung = Math.sin(f * 2.2) * 2;
  return <g transform={`translate(${x} ${y + rung * 0.5}) scale(${s})`} strokeLinejoin="round"><R x={-200} y={-240} w={400} h={240} f="#DADCE0" k={7} r={14} /><R x={-180} y={-300} w={360} h={70} f="#C8CAD0" k={6} r={10} /><R x={-150} y={-140} w={300} h={18} f="#2A2A30" k={4} /><R x={120} y={-215} w={50} h={30} f="#3A3A44" k={4} r={4} /><circle cx={135} cy={-200} r={5} fill="#4AF06A" /><circle cx={155} cy={-200} r={5} fill={f % 20 < 10 ? "#FF9A2A" : "#3A2A1A"} />
    <g transform={`translate(0 ${-130 + ra * 160})`}>{giay ?? <R x={-140} y={-10} w={280} h={180} f="#FFF6DC" k={4} />}</g></g>; };
/** đèn tuýp trần */
export const DenTuyp: React.FC<{ x: number; y: number; w?: number; nhay?: boolean }> = ({ x, y, w = 360, nhay }) => { const f = useCurrentFrame(), o = nhay && f % 47 < 3 ? 0.3 : 1; return <g opacity={o}><Quang x={x} y={y + 40} r={w * 1.1} k={0.7} c="#E8F4FF" /><R x={x - w / 2} y={y - 12} w={w} h={24} f="#F4FAFF" k={4} r={12} /></g>; };
