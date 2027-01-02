import React from "react";
import { useCurrentFrame } from "remotion";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { AO_DO, AO_DO_D, L, len, LAM, useUid, vach, VANG, VANG_D, type P2 } from "./KieuDungNguoi";

/* Đồ vật dùng chung tập "Kiệu dừng trước nhà nào…". Gốc tọa độ ghi ở từng món.
 * KIỆU BÁT CỐNG sơn son thếp vàng: thân hộp chạm hoa, bốn cột, mái cong bốn đao, BỐN QUẢ NHẠC ĐỒNG treo bốn góc mái, ngai Quan bên trong phủ nệm đỏ.
 * ĐÒN KHIÊNG sơn son, hai đầu bịt đồng; VẢI LÓT VAI đỏ quấn ở chỗ đặt vai. SỔ THU BÌA XANH của ban khánh tiết, chữ viết tay đọc được.
 * Bảng màu tập: đỏ son, vàng thếp, nâu gỗ lim, lam sẫm áo Quan; ngày rước nắng xuân trong, đêm hầu đèn nến vàng cam. */
export { Chu, Quang, R, r01, useHas };
export const FONT = "Be Vietnam Pro, sans-serif";
export const SON = "#B8241E", SON_D = "#7E1612", SON_S = "#E04A34", GO = "#5A3220", GO_D = "#3A1E12", GO_S = "#8A5232", DONG = "#C8923A", DONG_D = "#8A5A1E", DONG_S = "#FFE0A0";
const WW = 1080, HH = 1920;

/* ---------- nền chung ---------- */
export const Nen: React.FC<{ c: string[]; y?: number }> = ({ c, y = 2000 }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={`${(i / (c.length - 1)) * 100}%`} stopColor={k} />)}</linearGradient></defs><rect x={-300} y={-300} width={1680} height={y + 300} fill={`url(#${id})`} /></g>; };
export const Oi: React.FC<{ k?: number; c?: string }> = ({ k = 0.35, c = "#0E0A18" }) => { const id = useUid(); return <g><defs><radialGradient id={id} cx="50%" cy="46%" r="75%"><stop offset="52%" stopColor={c} stopOpacity={0} /><stop offset="100%" stopColor={c} stopOpacity={k} /></radialGradient></defs><rect x={-300} y={-300} width={WW + 600} height={HH + 600} fill={`url(#${id})`} /></g>; };
/** dải tối mềm sau chữ (bìa, gà gáy): gradient nhiều mốc, phủ hết bề ngang */
export const DaiToi: React.FC<{ y: number; h: number; k?: number }> = ({ y, h, k = 0.8 }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{[[0, 0], [0.18, 0.25], [0.38, 1], [0.62, 1], [0.84, 0.25], [1, 0]].map(([o, q]) => <stop key={o} offset={o} stopColor="#0E0618" stopOpacity={q * k} />)}</linearGradient></defs><rect x={-400} y={y} width={WW + 800} height={h} fill={`url(#${id})`} /></g>; };
export type Gio = "ngay" | "chieu" | "som" | "dem" | "toi";
const TROI: Record<Gio, string[]> = { ngay: ["#7EC0EC", "#BFE2F4", "#F2F4E6"], chieu: ["#E88A5A", "#F6B878", "#FBE2B0"], som: ["#9AB4C8", "#D4DEE0", "#EEEAE0"], dem: ["#0C0E2A", "#1E2448", "#3A3A62"], toi: ["#2A1E44", "#6A3E5E", "#C0705A"] };
export const Troi: React.FC<{ g: Gio; y: number; mx?: number; my?: number }> = ({ g, y, mx = 820, my = 260 }) => {
  const f = useCurrentFrame(), toi = g === "dem";
  return <g><Nen c={TROI[g]} y={y} />
    {g === "ngay" && <g><Quang x={mx} y={my} r={420} k={0.7} c="#FFF6D0" /><circle cx={mx} cy={my} r={70} fill="#FFF8E0" /></g>}
    {g === "chieu" && <g><Quang x={mx} y={my} r={520} k={0.9} c="#FFC070" /><circle cx={mx} cy={my} r={86} fill="#FFE2A0" /></g>}
    {toi && <g>{vach(40).map((_, i) => <circle key={i} cx={r01(i, 2) * 1180 - 50} cy={r01(i, 3) * y * 0.8} r={1.5 + r01(i, 4) * 2.4} fill="#FFF8DC" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 20 + i))} />)}<Quang x={mx} y={my} r={260} k={0.6} c="#C8DCFF" /><circle cx={mx} cy={my} r={54} fill="#FFF6D6" /></g>}
    {(g === "ngay" || g === "som") && <g fill="#FFF" opacity={g === "som" ? 0.5 : 0.85}>{[[160, 180, 1], [700, 300, 0.8], [980, 120, 0.6]].map(([x, yy, s], i) => <path key={i} transform={`translate(${x + f * 0.2} ${yy}) scale(${s})`} d="M-120 30 Q-150 -20 -90 -24 Q-70 -70 -10 -50 Q30 -90 80 -40 Q140 -40 130 20Z" />)}</g>}
  </g>;
};

/* ---------- nhạc đồng ---------- */
/** quả nhạc đồng (chuông tròn có khe, quả lắc trong) treo dưới góc mái. gốc = điểm treo; g = góc lắc (độ) */
export const NhacDong: React.FC<{ x: number; y: number; s?: number; g?: number; sang?: number }> = ({ x, y, s = 1, g = 0, sang = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${g}) scale(${s})`} strokeLinejoin="round">
    <path d="M0 0 V26" stroke={L} strokeWidth={5} /><path d="M0 0 V26" stroke="#E8C060" strokeWidth={2} />
    {sang > 0 && <Quang x={0} y={58} r={90} k={sang} c="#FFD27A" />}
    <circle cy={58} r={32} fill={DONG} stroke={L} strokeWidth={5} /><path d="M-30 52 H30" stroke={DONG_D} strokeWidth={4} /><path d="M-18 66 Q0 80 18 66" fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" /><circle cx={0} cy={74} r={5} fill={L} />
    <path d="M-18 40 Q-8 32 4 36" stroke={DONG_S} strokeWidth={5} fill="none" strokeLinecap="round" /><circle cy={26} r={7} fill={DONG_D} stroke={L} strokeWidth={3} />
  </g>
);
/** góc lắc của bốn quả nhạc: rung = 0..1 (đều theo nhịp bước khi kiệu đi; khi kiệu đứng mà vẫn rung là điềm 2) */
export const lac = (f: number, rung: number, i: number) => Math.sin(f / 4.2 + i * 0.7) * 16 * rung;

/* ---------- kiệu bát cống ---------- */
/** nhìn thẳng (đầu kiệu hướng về máy quay). gốc = giữa đáy thân kiệu; s = 1: rộng thân 440, cao tới nóc ~620.
 *  rung: nhạc lắc · vai: mảnh vải đỏ gấp vuông đặt trên ngai (điềm 1) · toi: đêm (bớt bóng thếp) */
export const KieuTruoc: React.FC<{ x: number; y: number; s?: number; r?: number; rung?: number; vai?: boolean; toi?: boolean }> = ({ x, y, s = 1, r = 0, rung = 0, vai, toi }) => {
  const f = useCurrentFrame(), id = useUid();
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <defs><linearGradient id={`${id}t`} x1="0" x2="1"><stop offset="0" stopColor={SON_D} /><stop offset="0.45" stopColor={SON_S} /><stop offset="1" stopColor={SON_D} /></linearGradient></defs>
      {/* nhạc hai góc sau (nhỏ, cao) */}<NhacDong x={-196} y={-548} s={0.62} g={lac(f, rung, 2)} /><NhacDong x={196} y={-548} s={0.62} g={lac(f, rung, 3)} />
      {/* thân dưới: hộp chạm hoa sen */}<path d="M-220 0 H220 L236 -30 V-150 H-236 V-30Z" fill={`url(#${id}t)`} stroke={L} strokeWidth={8} />
      <path d="M-210 -128 H210 M-210 -22 H210" stroke={VANG} strokeWidth={8} />{[-150, 0, 150].map((c) => <g key={c} transform={`translate(${c} -76)`}><rect x={-58} y={-38} width={116} height={76} rx={10} fill={SON_D} stroke={VANG} strokeWidth={5} /><path d="M-30 14 Q-20 -24 0 -30 Q20 -24 30 14 Q0 26 -30 14Z" fill={VANG} stroke={VANG_D} strokeWidth={3} /><path d="M0 -26 V12 M-16 6 Q0 -10 16 6" stroke={VANG_D} strokeWidth={3} fill="none" /></g>)}
      {/* lòng kiệu: tối, ngai Quan, nệm đỏ */}<path d="M-180 -150 V-470 H180 V-150Z" fill="#2A0C0A" /><Quang x={0} y={-300} r={200} k={toi ? 0.3 : 0.5} c="#FF9A50" />
      <g transform="translate(0 -150)"><path d="M-110 0 V-200 Q-110 -250 -76 -262 H76 Q110 -250 110 -200 V0Z" fill="#C89030" stroke={L} strokeWidth={6} /><path d="M-90 -190 H90 M-90 -110 H90" stroke="#FFE08A" strokeWidth={6} /><path d="M-76 -262 Q0 -320 76 -262" fill={VANG} stroke={L} strokeWidth={5} /><path d="M-96 -96 Q0 -124 96 -96 L102 -10 H-102Z" fill={SON} stroke={L} strokeWidth={5} /><path d="M-90 -94 Q0 -120 90 -94" stroke={VANG} strokeWidth={4} fill="none" />
        {vai && <VaiGap x={0} y={-112} s={0.9} />}</g>
      {/* rèm vàng vén hai bên */}{[-1, 1].map((q) => <path key={q} d={`M${q * 180} -470 Q${q * 120} -380 ${q * 168} -250 Q${q * 196} -350 ${q * 196} -470Z`} fill="#F2C23C" stroke={L} strokeWidth={5} opacity={0.95} />)}
      {/* bốn cột sơn son quấn rồng vàng (thấy hai cột trước) */}{[-1, 1].map((q) => <g key={q}><rect x={q * 200 - 18} y={-470} width={36} height={320} fill={SON} stroke={L} strokeWidth={6} />{vach(5).map((_, i) => <path key={i} d={`M${q * 200 - 18} ${-440 + i * 62} q18 -22 36 0`} stroke={VANG} strokeWidth={5} fill="none" />)}</g>)}
      {/* mái cong bốn đao */}<path d="M-300 -486 Q-250 -470 -210 -500 H210 Q250 -470 300 -486 Q270 -530 230 -540 L160 -610 H-160 L-230 -540 Q-270 -530 -300 -486Z" fill={SON} stroke={L} strokeWidth={8} />
      <path d="M-280 -490 Q-240 -480 -206 -506 H206 Q240 -480 280 -490" stroke={VANG} strokeWidth={7} fill="none" />{[-1, 1].map((q) => <path key={q} d={`M${q * 300} -486 q${q * 18} -18 ${q * 6} -46`} stroke={L} strokeWidth={14} strokeLinecap="round" fill="none" />)}{[-1, 1].map((q) => <path key={`v${q}`} d={`M${q * 300} -486 q${q * 18} -18 ${q * 6} -46`} stroke={VANG} strokeWidth={7} strokeLinecap="round" fill="none" />)}
      {vach(7).map((_, i) => <path key={i} d={`M${-150 + i * 50} -606 L${-180 + i * 60} -508`} stroke={SON_D} strokeWidth={4} />)}
      <path d="M-40 -610 Q0 -680 40 -610Z" fill={VANG} stroke={L} strokeWidth={6} /><circle cy={-672} r={16} fill={VANG} stroke={L} strokeWidth={5} />
      {!toi && <path d="M-150 -590 Q-60 -606 30 -596" stroke="#FFF" strokeWidth={6} opacity={0.35} fill="none" strokeLinecap="round" />}
      {/* nhạc hai góc trước */}<NhacDong x={-296} y={-500} s={0.9} g={lac(f, rung, 0)} /><NhacDong x={296} y={-500} s={0.9} g={lac(f, rung, 1)} />
    </g>
  );
};
/** nhìn ngang (kiệu đi sang phải). gốc = giữa đáy thân; thân rộng 560. Không vẽ đòn (vẽ riêng bằng Don). */
export const KieuNgang: React.FC<{ x: number; y: number; s?: number; r?: number; rung?: number }> = ({ x, y, s = 1, r = 0, rung = 0 }) => {
  const f = useCurrentFrame(), id = useUid();
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <defs><linearGradient id={`${id}n`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={SON_S} /><stop offset="1" stopColor={SON_D} /></linearGradient></defs>
      <NhacDong x={-250} y={-540} s={0.62} g={lac(f, rung, 2)} /><NhacDong x={250} y={-540} s={0.62} g={lac(f, rung, 3)} />
      <path d="M-280 0 H280 L294 -30 V-150 H-294 V-30Z" fill={`url(#${id}n)`} stroke={L} strokeWidth={8} /><path d="M-270 -128 H270 M-270 -22 H270" stroke={VANG} strokeWidth={8} />
      {[-190, -64, 64, 190].map((c) => <g key={c} transform={`translate(${c} -76)`}><rect x={-52} y={-38} width={104} height={76} rx={10} fill={SON_D} stroke={VANG} strokeWidth={5} /><circle r={20} fill={VANG} stroke={VANG_D} strokeWidth={3} /><circle r={8} fill={SON} /></g>)}
      <path d="M-240 -150 V-470 H240 V-150Z" fill="#2A0C0A" /><Quang x={0} y={-300} r={220} k={0.45} c="#FF9A50" />
      <g transform="translate(20 -150)"><path d="M-80 0 V-190 Q-80 -240 -40 -250 H40 Q80 -240 80 -190 V0Z" fill="#C89030" stroke={L} strokeWidth={6} /><path d="M-70 -100 Q0 -124 70 -100 L76 -10 H-76Z" fill={SON} stroke={L} strokeWidth={5} /></g>
      {[-1, 1].map((q) => <path key={q} d={`M${q * 240} -470 Q${q * 170} -380 ${q * 226} -240 Q${q * 254} -350 ${q * 254} -470Z`} fill="#F2C23C" stroke={L} strokeWidth={5} />)}
      {[-250, 250].map((c) => <g key={c}><rect x={c - 18} y={-470} width={36} height={320} fill={SON} stroke={L} strokeWidth={6} />{vach(5).map((_, i) => <path key={i} d={`M${c - 18} ${-440 + i * 62} q18 -22 36 0`} stroke={VANG} strokeWidth={5} fill="none" />)}</g>)}
      <path d="M-360 -486 Q-310 -470 -270 -500 H270 Q310 -470 360 -486 Q330 -530 290 -540 L210 -610 H-210 L-290 -540 Q-330 -530 -360 -486Z" fill={SON} stroke={L} strokeWidth={8} /><path d="M-340 -490 Q-300 -480 -266 -506 H266 Q300 -480 340 -490" stroke={VANG} strokeWidth={7} fill="none" />
      {[-1, 1].map((q) => <g key={q}><path d={`M${q * 360} -486 q${q * 18} -18 ${q * 6} -46`} stroke={L} strokeWidth={14} strokeLinecap="round" fill="none" /><path d={`M${q * 360} -486 q${q * 18} -18 ${q * 6} -46`} stroke={VANG} strokeWidth={7} strokeLinecap="round" fill="none" /></g>)}
      <path d="M-40 -610 Q0 -680 40 -610Z" fill={VANG} stroke={L} strokeWidth={6} /><circle cy={-672} r={16} fill={VANG} stroke={L} strokeWidth={5} />
      <NhacDong x={-356} y={-500} s={0.9} g={lac(f, rung, 0)} /><NhacDong x={356} y={-500} s={0.9} g={lac(f, rung, 1)} />
    </g>
  );
};
/** đòn khiêng sơn son từ a tới b, bề dày w1 (đầu a) → w2 (đầu b), hai đầu bịt đồng */
export const Don: React.FC<{ a: P2; b: P2; w1?: number; w2?: number; bit?: boolean }> = ({ a, b, w1 = 30, w2 = 30, bit = true }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
  const q = (p: P2, w: number, k: number): string => `${p[0] + nx * w * k} ${p[1] + ny * w * k}`;
  return <g strokeLinejoin="round"><path d={`M${q(a, w1, 0.5)} L${q(b, w2, 0.5)} L${q(b, w2, -0.5)} L${q(a, w1, -0.5)}Z`} fill={SON} stroke={L} strokeWidth={6} /><path d={`M${q(a, w1, 0.22)} L${q(b, w2, 0.22)}`} stroke={SON_S} strokeWidth={Math.max(3, w1 * 0.16)} opacity={0.7} />
    {bit && [[a, w1], [b, w2]].map(([p, w], i) => { const pp = p as P2, ww = w as number, k = i ? -1 : 1, e: P2 = [pp[0] + (dx / d) * ww * 0.9 * k, pp[1] + (dy / d) * ww * 0.9 * k]; return <path key={i} d={`M${q(pp, ww, 0.55)} L${q(e, ww, 0.55)} L${q(e, ww, -0.55)} L${q(pp, ww, -0.55)}Z`} fill={DONG} stroke={L} strokeWidth={5} />; })}</g>;
};
/** vải lót vai đỏ quấn quanh đòn ở (x,y), r = góc đòn (độ), w = bề dày đòn */
export const VaiLot: React.FC<{ x: number; y: number; r?: number; w?: number }> = ({ x, y, r = 0, w = 30 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round"><path d={`M-34 ${-w * 0.7} H34 L30 ${w * 0.7} H-30Z`} fill="#D8302A" stroke={L} strokeWidth={5} /><path d={`M-24 ${-w * 0.7} L-28 ${w * 0.7} M0 ${-w * 0.7} V${w * 0.7} M24 ${-w * 0.7} L28 ${w * 0.7}`} stroke="#9A1A16" strokeWidth={3} /><path d={`M30 ${w * 0.4} q16 10 10 ${w * 0.9}`} stroke="#D8302A" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
);
/** mảnh vải đỏ lót vai GẤP VUÔNG (điềm 1): gốc = tâm đáy; s = 1 rộng 120 */
export const VaiGap: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-64 0 L-56 -30 H64 L56 0Z" fill="#9A1A16" stroke={L} strokeWidth={5} /><path d="M-60 -30 L-52 -58 H60 L52 -30Z" fill="#D8302A" stroke={L} strokeWidth={5} /><path d="M-52 -58 L-44 -84 H52 L60 -58Z" fill="#E8483A" stroke={L} strokeWidth={5} /><path d="M-36 -74 H40" stroke="#FF9A84" strokeWidth={4} strokeLinecap="round" /><path d="M-62 -16 H60 M-58 -44 H58" stroke="#7A1210" strokeWidth={2} /></g>
);

/* ---------- đồ hội ---------- */
const NGU = ["#D8282A", "#F2C230", "#2E8A4A", "#2E6AC8", "#F4F2EA"];
/** cờ ngũ sắc đuôi nheo trên cán tre: gốc = chân cán, h = cao cán */
export const CoHoi: React.FC<{ x: number; y: number; h?: number; s?: number; i?: number }> = ({ x, y, h = 700, s = 1, i = 0 }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 9 + i) * 18;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d={`M0 0 V${-h}`} stroke={L} strokeWidth={14} strokeLinecap="round" /><path d={`M0 0 V${-h}`} stroke="#D8B870" strokeWidth={7} strokeLinecap="round" />
    {NGU.map((c, k) => <path key={k} d={`M4 ${-h + 20 + k * 34} Q90 ${-h + 10 + k * 34 + w} 180 ${-h + 26 + k * 34 + w * 1.4} L200 ${-h + 46 + k * 34 + w * 1.4} Q100 ${-h + 46 + k * 34 + w} 4 ${-h + 54 + k * 34}Z`} fill={c} stroke={L} strokeWidth={4} />)}
    <path d={`M180 ${-h + 26 + w * 1.4} L240 ${-h + 100 + w * 1.6} L200 ${-h + 200 + w * 1.4}`} fill="none" stroke={L} strokeWidth={0} /><circle cy={-h - 12} r={12} fill={VANG} stroke={L} strokeWidth={4} /></g>;
};
/** trống cái trên giá gỗ có bánh xe: gốc = giữa chân, mặt trống r = 150 */
export const TrongCai: React.FC<{ x: number; y: number; s?: number; go?: boolean }> = ({ x, y, s = 1, go }) => {
  const f = useCurrentFrame(), k = go ? Math.max(0, Math.sin(f / 4)) : 0;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-170 0 L-130 -200 M170 0 L130 -200" stroke={L} strokeWidth={18} /><path d="M-170 0 L-130 -200 M170 0 L130 -200" stroke={GO_S} strokeWidth={10} /><circle cx={-150} cy={0} r={30} fill={GO} stroke={L} strokeWidth={6} /><circle cx={150} cy={0} r={30} fill={GO} stroke={L} strokeWidth={6} />
    <path d="M-170 -360 Q-200 -260 -170 -160 H170 Q200 -260 170 -360Z" fill={SON} stroke={L} strokeWidth={8} /><ellipse cy={-360} rx={170} ry={40} fill="#EAD7AE" stroke={L} strokeWidth={7} />{vach(10).map((_, i) => <circle key={i} cx={-160 + i * 35.5} cy={-354 + Math.abs(i - 4.5) * 2.6} r={5} fill={VANG} />)}<path d="M-150 -300 Q-160 -250 -150 -200" stroke="#FF8A6A" strokeWidth={9} opacity={0.5} fill="none" />
    {go && <ellipse cy={-360} rx={120 + k * 30} ry={26 + k * 8} fill="none" stroke="#FFF" strokeWidth={4} opacity={k * 0.7} />}</g>;
};
/** pháo dây đỏ treo, đang nổ (tia, khói, xác pháo bay): gốc = móc treo */
export const Phao: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 14 }) => {
  const f = useCurrentFrame(), no = (f % 9) / 9;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d={`M0 0 V${n * 26}`} stroke={L} strokeWidth={4} />{vach(n).map((_, i) => <g key={i} transform={`translate(0 ${20 + i * 26}) rotate(${i % 2 ? 70 : -70})`}><rect x={-8} y={-26} width={16} height={34} rx={3} fill="#D8282A" stroke={L} strokeWidth={3} /></g>)}
    <Quang x={0} y={n * 26 + 20} r={150} k={0.8} c="#FFD06A" />{vach(8).map((_, i) => <path key={i} d={`M0 ${n * 26 + 20} l${Math.cos(i * 0.8 + f) * (30 + no * 60)} ${Math.sin(i * 0.8 + f) * (30 + no * 60)}`} stroke="#FFE680" strokeWidth={5} strokeLinecap="round" />)}
    <g fill="#EDE6E0" opacity={0.45}>{vach(5).map((_, i) => <circle key={i} cx={Math.sin(f / 7 + i) * 40 + (i - 2) * 30} cy={n * 26 - ((f * 2 + i * 40) % 200)} r={40 + i * 6} />)}</g>
    {vach(10).map((_, i) => { const t = ((f / 30 + r01(i, 2)) % 1); return <rect key={`x${i}`} x={-120 + r01(i, 5) * 240} y={n * 26 + t * 300 - 120} width={14} height={8} fill="#E8302A" transform={`rotate(${t * 400 + i * 30} ${-113 + r01(i, 5) * 240} ${n * 26 + t * 300 - 116})`} />; })}</g>;
};

/* ---------- cổng, nhà làng ---------- */
/** cổng gạch nhà Trường: hai trụ gạch vôi vàng, mái ngói nhỏ, cánh gỗ xanh mở. gốc = giữa chân cổng, rộng 420 */
export const CongGach: React.FC<{ x: number; y: number; s?: number; dong?: boolean }> = ({ x, y, s = 1, dong }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((q) => <g key={q}><rect x={q * 240 - 50} y={-560} width={100} height={560} fill="#E6C880" stroke={L} strokeWidth={7} />{vach(9).map((_, i) => <path key={i} d={`M${q * 240 - 50} ${-500 + i * 56} h100`} stroke="#B8955A" strokeWidth={3} />)}<path d={`M${q * 240 - 70} -560 H${q * 240 + 70} L${q * 240 + 50} -620 H${q * 240 - 50}Z`} fill="#A8442E" stroke={L} strokeWidth={6} /></g>)}
    <path d="M-300 -560 Q0 -610 300 -560 L310 -520 Q0 -566 -310 -520Z" fill="#B84A30" stroke={L} strokeWidth={6} />
    {dong ? <path d="M-190 0 V-440 H190 V0Z" fill="#3E7A6E" stroke={L} strokeWidth={6} /> : <g>{[-1, 1].map((q) => <path key={q} d={`M${q * 190} 0 V-440 L${q * 120} -430 V-10Z`} fill="#3E7A6E" stroke={L} strokeWidth={6} />)}</g>}
    {!dong && <path d="M-120 0 V-430 H120 V0Z" fill="#6A5A3A" opacity={0.25} />}
  </g>
);
/** cổng tre nhà bà Hưởng: hai cột tre, cánh phên tre, rào dâm bụt hai bên. gốc = giữa chân, rộng ~380 */
export const CongTre: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[-200, 200].map((c) => <g key={c}><path d={`M${c} 0 V-520`} stroke={L} strokeWidth={30} /><path d={`M${c} 0 V-520`} stroke="#B8A05A" strokeWidth={20} />{vach(5).map((_, i) => <path key={i} d={`M${c - 12} ${-90 - i * 96} h24`} stroke="#7A6A3A" strokeWidth={4} />)}</g>)}
    <path d="M-220 -500 H220" stroke={L} strokeWidth={22} /><path d="M-220 -500 H220" stroke="#C8B06A" strokeWidth={13} />
    <g transform="translate(-180 0) rotate(-24)"><path d="M0 0 V-400 H160 V0Z" fill="#C8B070" stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <path key={i} d={`M${20 + i * 20} -4 V-396`} stroke="#9A8448" strokeWidth={4} />)}<path d="M0 -100 H160 M0 -300 H160" stroke="#8A7438" strokeWidth={8} /></g>
    {[-1, 1].map((q) => <g key={q}>{vach(9).map((_, i) => <circle key={i} cx={q * (250 + (i % 3) * 70)} cy={-60 - Math.floor(i / 3) * 90 + Math.sin(f / 20 + i) * 3} r={58} fill={i % 2 ? "#3E7A3A" : "#2E6A2E"} stroke={L} strokeWidth={4} />)}{vach(4).map((_, i) => <circle key={`h${i}`} cx={q * (260 + i * 50)} cy={-120 - (i % 2) * 90} r={14} fill="#E83A3A" stroke={L} strokeWidth={3} />)}</g>)}
  </g>;
};
/** cổng nhà mới xây: trụ ốp đá xám, cổng sắt sơn vàng đồng mở, nhà hai tầng phía sau. gốc = giữa chân cổng */
export const CongMoi: React.FC<{ x: number; y: number; s?: number; mau?: string }> = ({ x, y, s = 1, mau = "#F0D8A0" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-280 -560 V-1150 H280 V-560Z" fill={mau} stroke={L} strokeWidth={7} /><path d="M-320 -1150 L0 -1300 L320 -1150Z" fill="#C8483A" stroke={L} strokeWidth={7} />
    {[[-170, -1060], [70, -1060], [-170, -820], [70, -820]].map(([a, b], i) => <g key={i}><rect x={a} y={b} width={100} height={150} fill="#8AB8D8" stroke={L} strokeWidth={5} /><path d={`M${a + 50} ${b} V${b + 150}`} stroke={L} strokeWidth={3} /></g>)}<path d="M-300 -900 H300 V-870 H-300Z" fill="#E8E4DA" stroke={L} strokeWidth={5} />
    {[-1, 1].map((q) => <g key={q}><rect x={q * 250 - 46} y={-600} width={92} height={600} fill="#9A9AA0" stroke={L} strokeWidth={7} />{vach(6).map((_, i) => <path key={i} d={`M${q * 250 - 46} ${-560 + i * 96} h92 M${q * 250 + (i % 2 ? -10 : 14)} ${-560 + i * 96} v96`} stroke="#6E6E76" strokeWidth={3} />)}<path d={`M${q * 250 - 60} -600 H${q * 250 + 60} V-630 H${q * 250 - 60}Z`} fill="#7A7A82" stroke={L} strokeWidth={5} /><circle cx={q * 250} cy={-660} r={26} fill="#F2E6C8" stroke={L} strokeWidth={4} /></g>)}
    {[-1, 1].map((q) => <g key={`c${q}`}><path d={`M${q * 204} 0 V-420 L${q * 110} -400 V-10Z`} fill="#C8A040" stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <path key={i} d={`M${q * (196 - i * 24)} -14 V${-410 + i * 5}`} stroke="#8A6A1E" strokeWidth={4} />)}</g>)}
  </g>
);
/** cổng sắt đóng chặt sơn xanh, tường rào gạch: gốc = giữa chân, rộng 480 */
export const CongSat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((q) => <g key={q}><path d={`M${q * 300} 0 V-400 H${q * 900} V0Z`} fill="#D8C8A8" stroke={L} strokeWidth={7} />{vach(7).map((_, i) => <path key={i} d={`M${q * 300} ${-350 + i * 50} H${q * 900}`} stroke="#B8A888" strokeWidth={3} />)}<rect x={q * 270 - 40} y={-560} width={80} height={560} fill="#C8B898" stroke={L} strokeWidth={7} /><path d={`M${q * 270 - 54} -560 H${q * 270 + 54} V-590 H${q * 270 - 54}Z`} fill="#A89878" stroke={L} strokeWidth={5} /></g>)}
    <path d="M-230 0 V-470 H230 V0Z" fill="#2E5A6A" stroke={L} strokeWidth={7} />{vach(9).map((_, i) => <path key={i} d={`M${-205 + i * 51} -10 V-460`} stroke="#1E4250" strokeWidth={8} />)}<path d="M-230 -240 H230 M-230 -440 H230" stroke="#1E4250" strokeWidth={10} /><path d="M0 -470 V0" stroke={L} strokeWidth={5} />
    <g transform="translate(26 -250)"><rect x={-14} y={-22} width={28} height={36} rx={4} fill="#8A8A92" stroke={L} strokeWidth={4} /><path d="M-8 -22 Q0 -42 8 -22" stroke={L} strokeWidth={4} fill="none" /></g>
  </g>
);
/** dãy nhà làng xa: mái ngói đỏ, tường vôi, cây cau; g = giờ */
export const XomXa: React.FC<{ y: number; toi?: boolean }> = ({ y, toi }) => (
  <g opacity={toi ? 0.7 : 1}>{vach(7).map((_, i) => { const x = -120 + i * 200 + r01(i, 3) * 60, h = 160 + r01(i, 4) * 110; return <g key={i} strokeLinejoin="round"><path d={`M${x} ${y} V${y - h} H${x + 170} V${y}Z`} fill={toi ? "#4A4258" : ["#EAD8B0", "#F2E2C0", "#E0CCA0"][i % 3]} stroke={L} strokeWidth={5} /><path d={`M${x - 20} ${y - h} L${x + 85} ${y - h - 70} L${x + 190} ${y - h}Z`} fill={toi ? "#3A2A34" : "#B8503A"} stroke={L} strokeWidth={5} /><rect x={x + 60} y={y - h + 50} width={50} height={60} fill={toi ? "#E8B860" : "#5A6A7A"} stroke={L} strokeWidth={4} /></g>; })}
    {vach(5).map((_, i) => { const x = -40 + i * 270 + r01(i, 6) * 80; return <g key={`c${i}`} strokeLinecap="round"><path d={`M${x} ${y} Q${x + 10} ${y - 200} ${x + 4} ${y - 380}`} stroke={L} strokeWidth={12} fill="none" /><path d={`M${x} ${y} Q${x + 10} ${y - 200} ${x + 4} ${y - 380}`} stroke="#9A8A6A" strokeWidth={6} fill="none" />{vach(6).map((_, k) => <path key={k} d={`M${x + 4} ${y - 380} q${Math.cos(k) * 80} ${-30 + Math.sin(k) * 40} ${Math.cos(k) * 130} ${30 + Math.sin(k) * 50}`} stroke={toi ? "#2A3A30" : "#3E8A3E"} strokeWidth={14} fill="none" />)}</g>; })}
  </g>
);
/** cây nhãn già sau đền: gốc = gốc cây, tán tròn rộng */
export const CayNhan: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-60 0 Q-40 -300 -20 -520 L30 -520 Q50 -300 70 0Z" fill="#5A4234" stroke={L} strokeWidth={8} /><path d="M-30 -420 Q-160 -520 -260 -560 M20 -460 Q140 -560 250 -600" stroke={L} strokeWidth={30} strokeLinecap="round" fill="none" /><path d="M-30 -420 Q-160 -520 -260 -560 M20 -460 Q140 -560 250 -600" stroke="#5A4234" strokeWidth={20} strokeLinecap="round" fill="none" />
    {vach(14).map((_, i) => <circle key={i} cx={-360 + r01(i, 2) * 720 + Math.sin(f / 30 + i) * 4} cy={-560 - r01(i, 3) * 360} r={110 + r01(i, 4) * 60} fill={toi ? ["#2A3E34", "#34483C"][i % 2] : ["#3E6A3A", "#4E7A42", "#2E5A30"][i % 3]} stroke={L} strokeWidth={5} />)}
    <path d="M-60 0 Q-100 10 -140 0 M70 0 Q110 12 150 4" stroke="#5A4234" strokeWidth={14} strokeLinecap="round" fill="none" /></g>;
};

/* ---------- sổ, phong bì, kiếm ---------- */
/** SỔ THU BÌA XANH mở hai trang. gốc = gáy sổ (giữa), rộng 1000 (s = 1).
 *  trang: "dau" (trang đầu, năm nhà Tiệp) · "sau" (các trang sau, công đòn Tiệp hai triệu) · "nay" (trang năm nay, đang ghi nhà bà Hưởng) */
const DONG_SO: Record<string, string[][]> = {
  dau: [["Rước mùng 6 tháng Hai", "Ghé lấy tiếng: nhà Thoan · 10tr", "Ghé lấy tiếng: nhà Bính · 10tr", "Dừng nhắc: nhà Tiệp · 20tr", "Đòn: Tiệp · Công: không"], ["Chi lễ, cờ, pháo · 4tr", "Phường bát âm · 3tr", "Cỗ ban · 6tr", "Còn lại: 27tr", ""]],
  sau: [["Rước năm sau", "Ghé lấy tiếng: nhà Khải · 10tr", "Dừng nhắc: nhà Lành · 20tr", "Công đòn: Tiệp · 2tr", ""], ["Rước năm sau nữa", "Ghé lấy tiếng: nhà Sinh · 10tr", "Dừng nhắc: nhà Hạnh · 20tr", "Công đòn: Tiệp · 2tr", ""]],
  nay: [["Rước năm nay", "Ghé lấy tiếng: nhà Vượng · 10tr", "Ghé lấy tiếng: nhà Toàn · 10tr", "Dừng nhắc: nhà Hưởng · 20tr", "Công đòn: Tiệp · 2tr"], ["", "", "", "", ""]],
};
export const SoXanh: React.FC<{ x: number; y: number; s?: number; r?: number; trang?: "dau" | "sau" | "nay"; vach_?: boolean; nhan?: number; gap?: number }> = ({ x, y, s = 1, r = 0, trang = "dau", nhan = 0, gap = 0 }) => {
  const D = DONG_SO[trang], mark = (t: string) => /Dừng nhắc|Công đòn|Đòn:/.test(t);
  if (gap > 0.95) return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-260} y={-340} width={520} height={680} rx={14} fill="#1E5A9A" stroke={L} strokeWidth={10} /><rect x={-230} y={-300} width={460} height={110} rx={8} fill="#EEF2F6" stroke={L} strokeWidth={5} /><Chu x={0} y={-232} s={46} c="#1E3A6A" a="middle" b={800}>SỔ THU</Chu><path d="M-260 -340 V340" stroke="#0E3A6A" strokeWidth={30} /></g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <path d="M-520 -370 H520 V370 H-520Z" fill="#1E5A9A" stroke={L} strokeWidth={10} />
      {[-1, 1].map((q) => <g key={q} transform={q > 0 && gap > 0 ? `scale(${1 - gap * 2} 1)` : undefined}>
        <path d={q < 0 ? "M-8 -350 Q-250 -370 -500 -350 V350 Q-250 330 -8 350Z" : "M8 -350 Q250 -370 500 -350 V350 Q250 330 8 350Z"} fill="#F6F0DC" stroke={L} strokeWidth={6} />
        {vach(11).map((_, i) => <path key={i} d={`M${q * 40} ${-260 + i * 56} H${q * 470}`} stroke="#B8C8DC" strokeWidth={3} />)}<path d={`M${q * 90} -340 V340`} stroke="#E0A0A0" strokeWidth={3} />
        {(q < 0 ? D[0] : D[1]).map((t, i) => t && <g key={i}>{mark(t) && nhan > 0 && <rect x={q < 0 ? -478 : 40} y={-226 + i * 112 - 48} width={440} height={66} rx={10} fill="#FFE27A" opacity={nhan * 0.75} />}<Chu x={q < 0 ? -470 : 52} y={-200 + i * 112} s={i === 0 ? 34 : 38} c={i === 0 ? "#8A1E1E" : "#1E2E6A"} b={i === 0 ? 800 : 600} n={i > 0} w={i === 0 ? undefined : Math.min(420, t.length * 15.5)}>{t}</Chu></g>)}
      </g>)}
      <path d="M0 -360 V360" stroke="#C8BCA0" strokeWidth={8} /><path d="M-10 -360 V360 M10 -360 V360" stroke="#A89C80" strokeWidth={2} />
    </g>
  );
};
/** phong bì trắng dày: gốc = tâm, rộng 300 (s = 1); day: phồng */
export const PhongBi: React.FC<{ x: number; y: number; s?: number; r?: number; day?: boolean; chu?: string }> = ({ x, y, s = 1, r = 0, day, chu }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    {day && <path d="M-150 -78 Q0 -108 150 -78 V96 H-150Z" fill="#D8CDB4" stroke={L} strokeWidth={7} transform="translate(8 10)" />}
    <path d="M-150 -90 H150 V90 H-150Z" fill="#F6F2E4" stroke={L} strokeWidth={7} /><path d="M-150 -90 L0 6 L150 -90" fill="none" stroke="#C8BC9E" strokeWidth={5} />
    {chu && <Chu x={0} y={60} s={30} c="#2A3A7A" a="middle" b={600} n>{chu}</Chu>}
  </g>
);
/** thanh kiếm giá Quan: gốc = chuôi (chỗ tay cầm), mũi kiếm hướng xuống (r = 0); dài lưỡi 520 */
export const Kiem: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-14 40 L0 560 L14 40Z" fill="#DDE4EC" stroke={L} strokeWidth={5} /><path d="M0 48 V540" stroke="#9AA8B8" strokeWidth={3} /><path d="M-50 28 H50 L40 46 H-40Z" fill={VANG} stroke={L} strokeWidth={5} /><rect x={-10} y={-70} width={20} height={98} rx={6} fill="#6A2A1A" stroke={L} strokeWidth={4} /><circle cy={-78} r={14} fill={VANG} stroke={L} strokeWidth={4} /><path d={`M0 -70 q${-16 + Math.sin(f / 6) * 6} 40 ${-6 + Math.sin(f / 6) * 10} 90`} stroke={LAM} strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
};
/** nón lá rơi nghiêng trên chiếu: gốc = tâm */
export const NonLa: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><ellipse rx={150} ry={46} fill="#E1C68A" stroke={L} strokeWidth={6} />{[40, 80, 120].map((k) => <ellipse key={k} rx={k} ry={k * 0.3} fill="none" stroke="#C4A766" strokeWidth={3} />)}<circle r={10} fill="#C4A766" /></g>;
/** đèn dầu: gốc = đáy */
export const DenDau: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => { const f = useCurrentFrame(), a = Math.sin(f / 3) * 2; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><Quang x={0} y={-120} r={360} k={0.9 * k} c="#FFB050" /><path d="M-46 0 H46 L36 -50 Q0 -70 -36 -50Z" fill="#B8C4C8" stroke={L} strokeWidth={5} /><path d="M-24 -56 Q-40 -110 -18 -170 H18 Q40 -110 24 -56Z" fill="#F4F2E8" opacity={0.55} stroke={L} strokeWidth={4} /><path d={`M0 -80 q${-8 + a} -26 0 -50 q${8 - a} 24 0 50Z`} fill="#FFD060" /><path d="M-22 -170 H22 V-184 H-22Z" fill="#8A8A90" stroke={L} strokeWidth={3} /></g>; };
/** nến đỏ trên đế đồng: gốc = đáy */
export const Nen1: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), a = Math.sin(f / 3 + x) * 3; return <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={-130} r={150} k={0.8} c="#FFB060" /><path d="M-30 0 H30 L20 -24 H-20Z" fill={DONG} stroke={L} strokeWidth={4} /><rect x={-11} y={-100} width={22} height={76} fill="#C8282E" stroke={L} strokeWidth={4} /><path d={`M0 -104 q${-9 + a} -22 0 -46 q${9 - a} 22 0 46Z`} fill="#FFD27A" stroke="#E8A040" strokeWidth={2} /></g>; };
/** chiếu cói đỏ viền vàng trải theo tứ giác q */
export const Chieu: React.FC<{ q: [P2, P2, P2, P2]; n?: number; v?: string; c?: string }> = ({ q, n = 12, v = "#B8302A", c = "#E2C884" }) => {
  const [a, b, g, d] = q, at = (u: number, w: number): P2 => { const t: P2 = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], bo: P2 = [d[0] + (g[0] - d[0]) * u, d[1] + (g[1] - d[1]) * u]; return [t[0] + (bo[0] - t[0]) * w, t[1] + (bo[1] - t[1]) * w]; };
  return <g strokeLinejoin="round"><path d={`M${a.join(" ")} L${b.join(" ")} L${g.join(" ")} L${d.join(" ")}Z`} fill={c} stroke={L} strokeWidth={6} />{vach(n).map((_, i) => { const u = (i + 0.5) / n; return <path key={i} d={`M${at(u, 0).join(" ")} L${at(u, 1).join(" ")}`} stroke="#C8AA66" strokeWidth={3} />; })}{[0.06, 0.94].map((w) => <path key={w} d={`M${at(0, w).join(" ")} L${at(1, w).join(" ")}`} stroke={v} strokeWidth={14} />)}</g>;
};
/** bàn gỗ thấp kê ở hiên: ấm chén, gốc = giữa mặt bàn, rộng w */
export const BanNuoc: React.FC<{ x: number; y: number; w?: number; am?: boolean }> = ({ x, y, w = 420, am = true }) => (
  <g strokeLinejoin="round"><path d={`M${x - w / 2 + 30} ${y} V${y + 150} M${x + w / 2 - 30} ${y} V${y + 150}`} stroke={L} strokeWidth={22} /><path d={`M${x - w / 2 + 30} ${y} V${y + 150} M${x + w / 2 - 30} ${y} V${y + 150}`} stroke={GO_S} strokeWidth={12} /><path d={`M${x - w / 2} ${y - 22} H${x + w / 2} V${y + 12} H${x - w / 2}Z`} fill="#7A4A2E" stroke={L} strokeWidth={7} /><path d={`M${x - w / 2 + 20} ${y - 12} H${x + w / 2 - 60}`} stroke="#A8724A" strokeWidth={5} />
    {am && <g><path d={`M${x - 120} ${y - 22} Q${x - 130} ${y - 110} ${x - 80} ${y - 110} Q${x - 30} ${y - 110} ${x - 40} ${y - 22}Z`} fill="#E8E4DA" stroke={L} strokeWidth={5} /><path d={`M${x - 40} ${y - 80} q30 -10 40 -30`} stroke={L} strokeWidth={7} fill="none" /><path d={`M${x - 80} ${y - 110} v-14`} stroke={L} strokeWidth={8} />{[x + 20, x + 80].map((c) => <path key={c} d={`M${c - 22} ${y - 22} L${c - 18} ${y - 56} H${c + 18} L${c + 22} ${y - 22}Z`} fill="#F4F2EA" stroke={L} strokeWidth={4} />)}</g>}</g>
);
