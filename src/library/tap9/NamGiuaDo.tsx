import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { FONT } from "../Overlays";
import { BanTay, L, VAI, type Vai } from "./BanhChungNguoi";
import { em } from "../kt/nhip";
import { Doc, Gach, Loang } from "./NamGiuaNen";

/* Tập "Thầy bảo có người nằm giữa hai vợ chồng tôi" (C108, 02/01/2027): DÀN VAI và ĐỒ VẬT.
 * NGẦN 32 tóc búi, áo tím hoa · TOÁN 35 áo thợ xanh xám, râu lún phún (toanKhoac: áo khoác xe ôm) · THẦY PHẢ 55 áo the đỏ mận, khăn vấn đen · BÀ MẾN lấy từ VAI.
 * Vật chứng: miếng băng cá nhân in HÌNH CON VỊT VÀNG ở ngón cái tay phải Toán, vẽ bằng một hàm BangVit. */
export const S = { stroke: L, strokeWidth: 5, strokeLinejoin: "round" as const };
export const NGAN: Vai = { ten: "ngan", hair: "bun", hairColor: "#2A1E26", shirt: "#9A7BB0", ao2: "#F1DDF0", pants: "#3A3448", ao: "bong" };
export const TOAN: Vai = { ten: "toan", hair: "short", hairColor: "#1F1A24", shirt: "#5C7C93", ao2: "#D8E0E2", pants: "#37343F", ao: "tho", stubble: "#6A5A58", skin: "#E6BE9A" };
export const TOANK: Vai = { ...TOAN, shirt: "#3F5A46", ao2: "#C9B98A", ao: "khoac" };
export const PHA: Vai = { ten: "pha", hair: "short", hairColor: "#3A3338", shirt: "#6E2436", pants: "#2A2430", ao: "tron", wrinkles: true, skin: "#DDB48E",
  hoa: (b) => (b ? null : <g><path d="M-14 -6 H14 V4 Q0 12 -14 4Z" fill="#F4EEDD" stroke={L} strokeWidth={2.2} /><path d="M0 8 Q24 16 34 40 V126" stroke="#C9A25A" strokeWidth={3} fill="none" /><path d="M-24 6 Q0 74 24 6" stroke={L} strokeWidth={7} fill="none" /><path d="M-24 6 Q0 74 24 6" stroke="#C9A25A" strokeWidth={4} strokeDasharray="5 3" fill="none" /></g>) };
export const BACSI: Vai = { ten: "bacsi", hair: "short", hairColor: "#55504E", shirt: "#F6F7F5", pants: "#4A5A6A", ao: "tron", hoa: (b) => (b ? null : <g><path d="M-16 -6 L0 24 L16 -6" fill="#8FB8CC" stroke={L} strokeWidth={2.6} /><path d="M0 24 V126" stroke={L} strokeWidth={2.4} /><path d="M-26 4 Q-22 60 0 62 Q22 60 26 4" stroke="#3E4A58" strokeWidth={4} fill="none" /></g>) };
export const ME: Vai = { ...VAI.baMen, ten: "baMen" };
const den = (t: string): Vai => ({ hair: "short", hairColor: t, shirt: t, pants: t, ao: "tron", skin: t, hoa: () => null, chan: t });
export const BONG = den("#0E1126");

export const Chu: React.FC<{ x: number; y: number; s: number; c?: string; w?: number; i?: boolean; children: React.ReactNode }> = ({ x, y, s, c = L, w = 800, i, children }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} stroke="none" fontStyle={i ? "italic" : undefined}>{children}</text>
);
export const Phu: React.FC<{ c?: string; o?: number }> = ({ c = "#0B0F2A", o = 0.4 }) => <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={c} opacity={o} />;
export const Sang: React.FC<{ x: number; y: number; r: number; c?: string; o?: number }> = ({ x, y, r, c = "#FFC56A", o = 0.3 }) => {
  const id = `ngs${Math.round(x)}-${Math.round(y)}-${r}`;
  return <g><defs><radialGradient id={id}><stop offset="0%" stopColor={c} stopOpacity={o} /><stop offset="55%" stopColor={c} stopOpacity={o * 0.4} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>;
};
export const Nen: React.FC<{ t: string; s: string; y?: number; t2?: string; s2?: string; k?: string; loang?: string; hoa?: string }> = ({ t, s, y = 1260, t2 = t, s2 = s, k = "#5E3A2A", loang = "#000000", hoa }) => <g><Doc h={y + 200} a={t2} b={t} /><Loang c={loang} o={loang === "#000000" ? 0.05 : 0.35} y={y} /><Gach y={y} a={s} b={s2} k={k} hoa={hoa} /><rect x={-200} y={y - 26} width={W + 400} height={26} fill={k} opacity={0.75} /><path d={`M-200 ${y} H${W + 200} M-200 ${y - 26} H${W + 200}`} stroke={L} strokeWidth={4} /></g>;

/** miếng băng cá nhân in con vịt vàng: rộng 120, cao 56, tâm (0,0) */
export const BangVit: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={L} strokeWidth={4} strokeLinejoin="round">
    <rect x={-60} y={-30} width={120} height={60} rx={12} fill="#CDE9F5" />
    <path d="M-26 6 Q-30 24 0 24 Q28 24 28 2 Q20 8 10 2 Q-4 -2 -26 6Z" fill="#FFD23E" strokeWidth={3} />
    <circle cx={-14} cy={-6} r={14} fill="#FFD23E" strokeWidth={3} /><path d="M-27 -8 L-42 -3 L-27 2Z" fill="#F0842C" strokeWidth={2.5} /><circle cx={-18} cy={-9} r={2.6} fill={L} stroke="none" />
    <path d="M4 10 q8 6 14 -2" fill="none" strokeWidth={2.5} />
  </g>
);
/** tờ hai trăm nghìn tự chế (chỉ gợi màu), 300×140 */
export const To: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-70} width={300} height={140} rx={10} fill="#D69A80" stroke={L} strokeWidth={4} /><rect x={-138} y={-58} width={276} height={116} rx={6} fill="none" stroke="#9A4E3C" strokeWidth={3} />
    <ellipse cx={-76} rx={38} ry={44} fill="#F0CDBB" stroke="#9A4E3C" strokeWidth={3} /><path d="M-10 -20 q40 -14 70 0 t60 0 M-10 4 q40 -14 70 0 t60 0" stroke="#EBC0AC" strokeWidth={4} fill="none" />
    <Chu x={72} y={46} s={34} c="#8A3E2E" w={900}>200</Chu>
  </g>
);
export const Thung: React.FC<{ x: number; y: number; w?: number; h?: number; mo?: boolean }> = ({ x, y, w = 220, h = 170, mo }) => (
  <g {...S}>{mo && <path d={`M${x} ${y} l-46 -60 h${w / 2} l20 60 M${x + w} ${y} l46 -60 h-${w / 2} l-20 60`} fill="#D3AC7A" />}<rect x={x} y={y} width={w} height={h} fill="#C79A63" /><path d={`M${x + w / 2 - 20} ${y} v${mo ? 20 : h} h40 v-${mo ? 20 : h}`} fill="#E4C998" strokeWidth={3} />{mo && <path d={`M${x + 20} ${y} q24 -34 50 0 q30 -44 64 0 q20 -28 44 0`} fill="#E38FA0" />}</g>
);
/** cuốn sổ bìa xanh mở, tâm giữa gáy, rộng 760 cao 560. gach = các số bị gạch, so = số cuối */
export const SoNo: React.FC<{ x?: number; y?: number; s?: number; r?: number; gach?: string[]; so: string }> = ({ x = 540, y = 820, s = 1, r = -3, gach = [], so }) => {
  const f = useCurrentFrame(), t = em(f, 8, 26), moi = em(f, 22, 40);
  const ds = [...gach, so];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-400} y={-300} width={800} height={600} rx={18} fill="#2F6E9A" {...S} /><rect x={-372} y={-278} width={372} height={556} fill="#FBF5E4" {...S} strokeWidth={4} /><rect y={-278} width={372} height={556} fill="#F6EEDA" {...S} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-350 ${-210 + i * 56} H-22 M22 ${-210 + i * 56} H350`} stroke="#B9CDDC" strokeWidth={3} />)}
      {["Nhập hàng thu", "Khách trả về", "Tồn kho", "Tiền vay"].map((c, i) => <Chu key={c} x={-188} y={-162 + i * 112} s={42} w={600} c="#3A4468" i>{c}</Chu>)}
      <Chu x={186} y={-196} s={44} w={700} c="#3A4468" i>Nợ</Chu>
      {ds.map((d, i) => { const cuoi = i === ds.length - 1, y0 = cuoi ? (ds.length === 1 ? 40 : 170) : -120 + i * (ds.length > 3 ? 72 : 90), sz = cuoi ? 130 : ds.length > 3 ? 64 : 80; return <g key={d} opacity={cuoi && gach.length ? moi : 1}><Chu x={186} y={y0} s={sz} w={900} c={cuoi ? "#C0302A" : "#7A7688"}>{d}</Chu>{cuoi && <Chu x={186} y={y0 + 52} s={36} w={700} c="#C0302A">triệu</Chu>}{!cuoi && <path d={`M100 ${y0 - 22} L${100 + 172 * (i === ds.length - 2 ? t : 1)} ${y0 - 36}`} stroke="#C0302A" strokeWidth={9} strokeLinecap="round" />}</g>; })}
    </g>
  );
};
/** mâm cơm nhỏ, tâm mặt mâm */
export const MamCom: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <ellipse rx={210} ry={56} fill="#B9C0C4" /><ellipse cy={-6} rx={192} ry={46} fill="#D9DEE0" strokeWidth={3} />
    <ellipse cx={-70} cy={-14} rx={66} ry={20} fill="#FBF8F0" /><path d="M-120 -18 q40 -26 80 -4 l22 -12 v24 l-22 -6 q-44 16 -80 -2Z" fill="#C98A4A" strokeWidth={3} />
    <ellipse cx={76} cy={-22} rx={52} ry={16} fill="#FBF8F0" /><path d="M36 -26 q14 -24 34 -8 q24 -20 46 8Z" fill="#5E9A4A" strokeWidth={3} />
    {[[-10, 22], [140, 8]].map(([a, b]) => <g key={a}><path d={`M${a - 26} ${b - 20} q4 26 26 26 q22 0 26 -26Z`} fill="#FBF8F0" strokeWidth={3} /><path d={`M${a - 24} ${b - 20} q24 -20 48 0Z`} fill="#fff" strokeWidth={3} /></g>)}
  </g>
);
/** chén trà lớn, gốc = đáy; cao 150 ở s=1 */
export const ChenTo: React.FC<{ x: number; y: number; s?: number; khoi?: boolean }> = ({ x, y, s = 1, khoi = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={5 / Math.max(1, s * 0.7)}>
      <ellipse cy={2} rx={62} ry={12} fill="#000" stroke="none" opacity={0.2} /><path d="M-92 -140 Q-86 -24 -40 0 H40 Q86 -24 92 -140Z" fill="#FBF8F0" /><ellipse cy={-140} rx={92} ry={24} fill="#FBF8F0" /><ellipse cy={-137} rx={76} ry={17} fill="#B98A3A" strokeWidth={3} /><path d="M-62 -66 q16 -24 32 0 q16 24 32 0 q16 -24 32 0 q12 18 26 4" fill="none" stroke="#4A78B8" strokeWidth={6} />
      {khoi && [0, 1, 2].map((k) => { const t = ((f + k * 27) % 81) / 81; return <path key={k} d={`M${-26 + k * 26} ${-168 - t * 150} q${18 * Math.sin(t * 6 + k)} -24 0 -48 q${-18 * Math.sin(t * 6 + k)} -24 0 -48`} stroke="#F4EFE6" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5 * (1 - t)} />; })}
    </g>
  );
};
export const Am: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S}>
    <path d="M92 -120 Q176 -128 164 -66 Q152 -22 92 -36" fill="none" stroke={L} strokeWidth={28} /><path d="M92 -120 Q176 -128 164 -66 Q152 -22 92 -36" fill="none" stroke="#F4EEE0" strokeWidth={16} />
    <path d="M-96 -50 Q-150 -70 -176 -150 L-146 -156 Q-132 -112 -90 -104Z" fill="#F4EEE0" /><path d="M-104 -80 Q-104 -160 0 -160 Q104 -160 104 -80 Q104 0 0 0 Q-104 0 -104 -80Z" fill="#F4EEE0" /><path d="M-60 -76 q30 -34 60 0 q30 34 60 0" stroke="#4A78B8" strokeWidth={9} fill="none" /><path d="M-60 -156 Q0 -196 60 -156Z" fill="#F4EEE0" /><circle cy={-188} r={14} fill="#4A78B8" />
  </g>
);
/** đồng hồ điện tử (màn hình điện thoại tự vẽ) */
export const Gio: React.FC<{ x: number; y: number; s?: number; t: string; r?: number }> = ({ x, y, s = 1, t, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Sang x={0} y={0} r={330} c="#9FC4FF" o={0.35} /><rect x={-190} y={-100} width={380} height={200} rx={34} fill="#15131E" {...S} /><rect x={-170} y={-82} width={340} height={164} rx={20} fill="#223A66" /><Chu x={0} y={36} s={104} c="#F4F8FF" w={800}>{t}</Chu></g>
);
/** xe máy, gốc = giữa hai bánh, bánh chạm y=0, đầu xe bên phải */
export const XeMay: React.FC<{ x: number; y: number; s?: number; den?: boolean }> = ({ x, y, s = 1, den: d }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    {d && <path d="M168 -196 L620 -330 V-10Z" fill="#FFEFB0" stroke="none" opacity={0.3} />}
    {[-140, 140].map((k) => <g key={k}><circle cx={k} cy={-62} r={62} fill="#26252E" /><circle cx={k} cy={-62} r={34} fill="#A9ADB4" strokeWidth={3} /></g>)}
    <path d="M-176 -140 Q-120 -176 -60 -150 L20 -96 L96 -110 L128 -220 L160 -214 L146 -74 H-60 L-120 -86Z" fill="#3E6E9A" /><path d="M-170 -176 Q-80 -214 20 -168 L10 -146 Q-80 -166 -168 -146Z" fill="#26252E" />
    <path d="M128 -220 L112 -262 h-44" fill="none" strokeWidth={11} strokeLinecap="round" /><circle cx={158} cy={-200} r={20} fill={d ? "#FFF6C8" : "#D8D4C4"} strokeWidth={4} /><path d="M-40 -74 h60" strokeWidth={14} />
  </g>
);
/** mũ bảo hiểm, gốc = tâm đầu, bán kính đầu 50 */
export const Mu: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S} strokeWidth={3}><path d="M-57 -6 Q-62 -66 0 -68 Q62 -66 57 -6 Q0 -24 -57 -6Z" fill="#C8452E" /><path d="M-57 -6 Q0 -30 57 -6 L66 6 Q0 -16 -66 6Z" fill="#8E2A1E" /><path d="M-30 -50 Q0 -62 30 -50" stroke="#F4D9A0" strokeWidth={6} fill="none" /></g>;

/** bàn tay cầm chén từ bên phải vào, ngón cái vắt trước miệng chén có băng con vịt. Gốc = tâm đáy chén */
export const TayVit: React.FC<{ x: number; y: number; s?: number; ao?: string }> = ({ x, y, s = 1, ao = TOANK.shirt }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <g fill={TOAN.skin}>{[-118, -84, -50].map((k, i) => <rect key={k} x={-112 + i * 8} y={k - 16} width={150} height={34} rx={17} />)}</g>
    <ChenTo x={0} y={0} />
    <path d="M150 -190 L560 -250 V60 L150 -10Z" fill={ao} /><rect x={134} y={-196} width={52} height={196} rx={20} fill={ao} />
    <path d="M150 -176 Q96 -186 74 -150 Q56 -96 74 -40 Q100 -8 150 -22Z" fill={TOAN.skin} />
    <g transform="rotate(-10 90 -96)"><rect x={-46} y={-122} width={170} height={56} rx={28} fill={TOAN.skin} /><path d="M104 -118 h40 v48 h-40Z" fill={TOAN.skin} stroke="none" /><path d="M-36 -104 q-4 12 2 20 h16 v-24Z" fill="#F6DCC6" strokeWidth={3} /><BangVit x={40} y={-94} s={0.98} /></g>
  </g>
);
export { BanTay };
