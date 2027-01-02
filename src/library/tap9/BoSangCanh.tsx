import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Candle, H, W } from "../Backgrounds";
import { FONT } from "../Overlays";
import { Character, type CharacterLook } from "../Character";

/** Bối cảnh, ảnh cận riêng của tập "Đêm nào bố tôi cũng sang nhà hàng xóm" (`bo-sang-nha-hang-xom`, loạt 10 tập 28/12/2026, C100). Khóa bắt đầu bằng "boSang".
 *  Dựng theo khung kênh mẫu: nền phẳng ít đồ (mẫu `PhangCanh.tsx`), người đứng y≈1660, cỡ 560–680. Script dựng: scripts/build-bo-sang-nha-hang-xom.py
 *  Hình cốt: CHÉN RƯỢU trước GHẾ TRỐNG đầu mâm vơi dần (vẽ bằng một hàm `ChenRuou`, mức rượu `muc` 0..1) và BỐ (ông Mãn: gầy, áo bông cũ, chống gậy)
 *  đứng ở cổng chắp tay vái, nhỏ, xa, hiền: vẽ trong nền bằng `Bo` (không phải actor) để có cái gậy và đặt được thật xa. */
const LINE = "#2B2233";
const S = { stroke: LINE, strokeWidth: 5, strokeLinejoin: "round" as const };
const Chu: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number; i?: boolean; a?: "start" | "middle" | "end"; r?: number }> = ({ x, y, s, c = LINE, children, w = 800, i, a = "middle", r = 0 }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} fontStyle={i ? "italic" : undefined} transform={r ? `rotate(${r} ${x} ${y})` : undefined}>{children}</text>
);
const Toi: React.FC<{ o?: number; c?: string }> = ({ o = 0.5, c = "#0B0A1A" }) => <rect width={W} height={H} fill={c} opacity={o} />;
const Glow: React.FC<{ x: number; y: number; r: number; c?: string; o?: number }> = ({ x, y, r, c = "#FFC56A", o = 0.22 }) => <ellipse cx={x} cy={y} rx={r} ry={r * 0.8} fill={c} opacity={o} />;

/** Người vẽ trong nền: chân ở (x,y), cao size. */
const Ng: React.FC<{ look: CharacterLook; x: number; y: number; size: number; e?: React.ComponentProps<typeof Character>["expression"]; p?: React.ComponentProps<typeof Character>["pose"]; flip?: boolean; back?: boolean; mo?: number }> = ({ look, x, y, size, e = "neutral", p = "idle", flip, back, mo = 1 }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo}><Character look={look} expression={e} pose={p} flip={flip} back={back} /></svg>
);
/** Ông Mãn (bố): tóc bạc, gầy, còng, áo bông cũ màu xám nâu, quần thâm. Cùng màu ở mọi cảnh. */
const BO_LOOK: CharacterLook = { hair: "short", hairColor: "#D8D5CF", shirt: "#8C7B68", pants: "#4A4044", wrinkles: true, hunch: true };
/** Bố đứng chống gậy: vai = vái (chắp tay cúi), lung = quay lưng đi, mo = độ đậm (vong: 0.82) */
const Bo: React.FC<{ x: number; y: number; size: number; vai?: boolean; lung?: boolean; mo?: number; flip?: boolean }> = ({ x, y, size, vai, lung, mo = 1, flip }) => {
  const k = size / 400;
  const gx = x + (flip ? -1 : 1) * 62 * k;
  return (
    <g opacity={mo}>
      <Ng look={BO_LOOK} x={x} y={y} size={size} e="neutral" p={vai ? "bow" : "idle"} back={lung} flip={flip} />
      {/* gậy tre: từ bàn tay xuống đất */}
      {!vai && <g transform={`translate(${gx} ${y}) scale(${k})`}><path d="M0 0 L-8 -230 q-2 -22 18 -22 q14 0 14 14" stroke="#8A6A3A" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M0 0 L-8 -230" stroke={LINE} strokeWidth={3} fill="none" opacity={0.5} /></g>}
      {vai && <g transform={`translate(${x + (flip ? 1 : -1) * 54 * k} ${y}) scale(${k})`}><path d="M0 0 L4 -200" stroke="#8A6A3A" strokeWidth={9} strokeLinecap="round" /></g>}
    </g>
  );
};

/** Tay áo + bàn tay: gốc (0,0) = cổ tay, cánh tay kéo xuống phía dưới (dài `dai`), xoay `rot` quanh cổ tay. mo = bàn tay ngửa */
const Tay: React.FC<{ x: number; y: number; ao: string; da: string; rot?: number; dai?: number; w?: number; mo?: boolean }> = ({ x, y, ao, da, rot = 0, dai = 700, w = 150, mo }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} {...S}>
    <path d={`M${-w / 2} 60 L${-w / 2 - 20} ${dai} H${w / 2 + 20} L${w / 2} 60Z`} fill={ao} />
    <rect x={-w / 2 - 10} y={40} width={w + 20} height={50} rx={22} fill={ao} />
    {mo ? (
      <g fill={da}>
        <path d="M-74 50 Q-90 -30 -50 -60 Q0 -84 50 -60 Q90 -30 74 50Z" />
        {[-52, -22, 8, 38].map((k, i) => <rect key={k} x={k - 12} y={-110 - (i % 2) * 10} width={28} height={70} rx={14} />)}
        <path d="M60 -20 Q96 -40 90 -70 Q66 -74 52 -44" />
      </g>
    ) : (
      <g fill={da}>
        <path d="M-62 56 Q-84 -10 -56 -40 Q0 -70 56 -40 Q84 -10 62 56Z" />
        {[-40, -14, 12, 38].map((k, i) => <rect key={k} x={k - 13} y={-78 - (i % 3) * 6} width={28} height={62} rx={14} />)}
        <path d="M54 0 Q96 -20 88 -52 Q64 -58 48 -28" />
      </g>
    )}
  </g>
);

/* ---------- đồ vật dùng chung ---------- */
/** Chén rượu sứ nhỏ, tâm = giữa đáy; rộng 60 ở s=1. muc = mức rượu 0..1 (0 = cạn) */
const ChenRuou: React.FC<{ x: number; y: number; s?: number; muc: number }> = ({ x, y, s = 1, muc }) => {
  const h = 36 * Math.max(0, Math.min(1, muc));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={34} ry={8} fill="#000" opacity={0.18} />
      <path d="M-30 -46 Q-27 -8 -12 0 L12 0 Q27 -8 30 -46Z" fill="#F7F3EA" stroke={LINE} strokeWidth={2.4} />
      {h > 0 && <path d={`M${-30 + (46 - h) * 0.25} ${-h - 2} Q${-27 + (46 - h) * 0.2} -8 -12 0 L12 0 Q${27 - (46 - h) * 0.2} -8 ${30 - (46 - h) * 0.25} ${-h - 2}Z`} fill="#E8DFC0" opacity={0.95} />}
      {h > 0 && <ellipse cx={0} cy={-h - 2} rx={30 - (46 - h) * 0.25} ry={5} fill="#F5EEDC" stroke="#C9BC94" strokeWidth={1.5} />}
      <ellipse cx={0} cy={-46} rx={30} ry={6} fill="none" stroke={LINE} strokeWidth={2.4} />
      <path d="M-18 -40 Q-10 -38 -8 -24" stroke="#4A78B8" strokeWidth={2} fill="none" opacity={0.8} />
    </g>
  );
};
/** Ghế gỗ trống (ghế tựa), tâm = giữa chân trước, cao ~190 ở s=1. Quay mặt sang phải (flip = sang trái) */
const Ghe: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...S} strokeWidth={4}>
    <rect x={-60} y={-190} width={18} height={190} fill="#8A5A3A" />
    <rect x={-22} y={-190} width={18} height={190} fill="#8A5A3A" />
    <rect x={-66} y={-184} width={70} height={14} fill="#A06A42" />
    <rect x={-66} y={-130} width={70} height={14} fill="#A06A42" />
    <rect x={-70} y={-86} width={130} height={16} fill="#B07A4C" />
    <rect x={44} y={-74} width={16} height={74} fill="#8A5A3A" />
    <rect x={-54} y={-74} width={16} height={74} fill="#8A5A3A" />
  </g>
);
/** Mâm cỗ tròn trên chiếu: tâm = giữa mâm (mặt mâm), rx 230 ở s=1 */
const MamCo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3}>
    <ellipse rx={236} ry={64} fill="#B5872F" />
    <ellipse cy={-6} rx={224} ry={54} fill="#D9A84A" />
    {[[-120, -14], [-40, -30], [50, -26], [130, -10], [-80, 14], [20, 16], [100, 16]].map(([bx, by], i) => (
      <g key={i} transform={`translate(${bx} ${by})`}><ellipse rx={36} ry={14} fill="#F7F3EA" /><ellipse cy={-6} rx={26} ry={8} fill={["#C9A04A", "#8FAE72", "#D96A4A", "#F0D9A0", "#B8322C", "#8FAE72", "#E3C770"][i]} stroke="none" /></g>
    ))}
    <ellipse cx={-10} cy={-10} rx={44} ry={18} fill="#E6C98A" /><ellipse cx={-10} cy={-16} rx={34} ry={11} fill="#F6EFD8" stroke="none" />
    <path d="M-150 30 h30 M-146 36 h30" stroke={LINE} strokeWidth={2.5} /><path d="M150 30 h-30 M146 36 h-30" stroke={LINE} strokeWidth={2.5} />
  </g>
);
/** Chiếu cói trải sân */
const Chieu: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g {...S} strokeWidth={4}>
    <rect x={x} y={y} width={w} height={h} rx={8} fill="#D4B46E" />
    {Array.from({ length: Math.floor(h / 40) }).map((_, i) => <line key={i} x1={x + 8} x2={x + w - 8} y1={y + 22 + i * 40} y2={y + 22 + i * 40} stroke="#BFA05C" strokeWidth={3} />)}
    <rect x={x} y={y} width={w} height={h} rx={8} fill="none" stroke="#B8322C" strokeWidth={6} />
  </g>
);
/** Tráp gỗ nhỏ (đựng giấy tờ): tâm = giữa đáy, rộng 220 ở s=1. mo = mở nắp, thấy gói tiền dây chuối và xấp giấy */
const Trap: React.FC<{ x: number; y: number; s?: number; mo?: boolean; r?: number }> = ({ x, y, s = 1, mo, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S} strokeWidth={4}>
    <rect x={-110} y={-80} width={220} height={80} rx={6} fill="#6E4128" />
    <path d="M-110 -52 h220" stroke="#4A2A1E" strokeWidth={3} />
    <rect x={-18} y={-66} width={36} height={24} rx={4} fill="#C9A04A" strokeWidth={2.5} />
    {mo ? (
      <g>
        <path d="M-112 -82 L-100 -170 H100 L112 -82Z" fill="#8A5434" />
        <rect x={-96} y={-96} width={192} height={18} fill="#3A2218" strokeWidth={2.5} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-88 + i * 3} y={-108 - i * 5} width={110} height={12} rx={2} fill="#F2E6C6" strokeWidth={2} />)}
        <g transform="translate(40 -118)"><rect x={-44} y={-20} width={88} height={34} rx={4} fill="#79B4C4" strokeWidth={2.5} /><rect x={-44} y={-12} width={88} height={6} fill="#A9D3DD" stroke="none" /><path d="M-6 -20 v34 M6 -20 v34" stroke="#C9B48E" strokeWidth={5} /><path d="M-2 -22 q-10 -14 2 -12 q12 -2 4 12" stroke="#A98E58" strokeWidth={4} fill="none" /></g>
      </g>
    ) : (
      <path d="M-112 -82 L-104 -108 H104 L112 -82Z" fill="#8A5434" />
    )}
  </g>
);
/** Khay phong bì phúng: tâm = giữa mặt khay; rộng 260 ở s=1 */
const KhayPhongBi: React.FC<{ x: number; y: number; s?: number; it?: boolean }> = ({ x, y, s = 1, it }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3}>
    <path d="M-130 0 L130 0 L116 26 L-116 26Z" fill="#8A4A24" />
    {Array.from({ length: it ? 3 : 9 }).map((_, i) => <rect key={i} x={-104 + (i % 3) * 70 + (i > 5 ? 6 : 0)} y={-14 - Math.floor(i / 3) * 12} width={62} height={30} rx={3} fill="#FBF8F0" strokeWidth={2} transform={`rotate(${(i % 4) * 3 - 4} ${-73 + (i % 3) * 70} ${0 - Math.floor(i / 3) * 12})`} />)}
    {Array.from({ length: it ? 3 : 9 }).map((_, i) => <path key={i} d={`M${-100 + (i % 3) * 70} ${-6 - Math.floor(i / 3) * 12} h50`} stroke="#B8322C" strokeWidth={2} opacity={0.7} />)}
  </g>
);
/** Ảnh thờ: khung gỗ, ảnh ông cụ đen trắng, dải đen chéo góc (tang) */
const AnhTho: React.FC<{ x: number; y: number; s?: number; tang?: boolean }> = ({ x, y, s = 1, tang = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3}>
    <rect x={-60} y={-80} width={120} height={150} fill="#6E4128" />
    <rect x={-48} y={-68} width={96} height={126} fill="#B9C0BF" />
    <path d="M-34 58 Q-30 -4 0 -4 Q30 -4 34 58Z" fill="#5A5A5E" />
    <circle cy={-28} r={22} fill="#D6D2CA" /><path d="M-22 -36 Q0 -62 22 -36 Q0 -50 -22 -36Z" fill="#E8E6E0" />
    {tang && <path d="M34 -68 L48 -68 L48 -54 L-48 42 L-48 58 L-34 58Z" fill="#111" opacity={0.85} />}
  </g>
);
/** Bát hương nhỏ + hương cháy */
const BatHuong: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3}>
    <path d="M-40 0 q-6 -50 40 -50 q46 0 40 50Z" fill="#B8322C" />
    <path d="M-10 -50 v-40 M8 -50 v-44 M-1 -50 v-48" stroke="#7A2018" strokeWidth={3} />
    {[-10, -1, 8].map((k, i) => <circle key={k} cx={k} cy={-92 - (i % 2) * 6} r={2.5} fill="#F2A65A" stroke="none" />)}
    {[0, 1].map((k) => <path key={k} d={`M${-4 + k * 8} -96 q${8 * Math.sin(f / 15 + k)} -30 ${4 * Math.cos(f / 19 + k)} -70`} stroke="#D8D2C4" strokeWidth={2.5} fill="none" opacity={0.5} />)}
  </g>
);
/** Cây cau: gốc (x,y), cao `cao` */
const Cau: React.FC<{ x: number; y: number; cao: number; f: number; c?: string }> = ({ x, y, cao, f, c = "#4E8A50" }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M-10 0 L-7 ${-cao} h14 L10 0Z`} fill="#A9A08C" stroke={LINE} strokeWidth={3} />
    {[-150, -110, -70, -30, 10, 50].map((a, i) => <path key={a} d="M0 0 Q70 -40 150 -10 Q80 -10 0 0Z" transform={`translate(0 ${-cao}) rotate(${a + Math.sin(f / 30 + i) * 2})`} fill={c} stroke={LINE} strokeWidth={3} />)}
  </g>
);
/** Trăng và sao */
const Trang: React.FC<{ x?: number; y?: number; r?: number }> = ({ x = 820, y = 260, r = 70 }) => (
  <g><circle cx={x} cy={y} r={r} fill="#EADFB6" opacity={0.92} /><Glow x={x} y={y} r={r * 2.6} c="#EADFB6" o={0.1} />{[[120, 160], [300, 90], [520, 200], [980, 420], [200, 420], [660, 80]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={3} fill="#FFFFFF" opacity={0.7} />)}</g>
);
/** Mưa */
const Mua: React.FC<{ f: number; o?: number }> = ({ f, o = 0.5 }) => (
  <g>{Array.from({ length: 48 }).map((_, i) => { const y = (i * 131 + f * 36) % H; const x = (i * 97) % W; return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 56} stroke="#C8D4E0" strokeWidth={3} opacity={o} />; })}</g>
);
/** Cổng gạch hai trụ, cánh gỗ. Tâm = giữa nền cổng (y = mặt sân). cao = chiều cao trụ, rong = khoảng mở. dong = khép cánh. */
const CongGach: React.FC<{ x: number; y: number; cao: number; rong: number; dong?: boolean; mau?: string; trong?: string }> = ({ x, y, cao, rong, dong, mau = "#B98A62", trong }) => (
  <g transform={`translate(${x} ${y})`} {...S} strokeWidth={4}>
    {trong && <rect x={-rong / 2} y={-cao + 20} width={rong} height={cao - 20} fill={trong} stroke="none" />}
    {[-1, 1].map((k) => <g key={k}><rect x={k * (rong / 2 + 30) - 30} y={-cao} width={60} height={cao} fill={mau} /><rect x={k * (rong / 2 + 30) - 38} y={-cao - 18} width={76} height={22} fill="#8E6A48" /></g>)}
    {dong ? <g><rect x={-rong / 2} y={-cao + 70} width={rong / 2} height={cao - 70} fill="#6E4128" /><rect x={0} y={-cao + 70} width={rong / 2} height={cao - 70} fill="#6E4128" /><path d={`M${-rong / 2 + 10} ${-cao + 110} v${cao - 130} M${rong / 2 - 10} ${-cao + 110} v${cao - 130}`} stroke="#4A2A1E" strokeWidth={3} /></g>
      : <g><path d={`M${-rong / 2} ${-cao + 70} l-40 30 v${cao - 110} l40 -20Z`} fill="#6E4128" /><path d={`M${rong / 2} ${-cao + 70} l40 30 v${cao - 110} l-40 -20Z`} fill="#6E4128" /></g>}
  </g>
);
/** Dãy mái nhà xóm phía xa (bóng), chân ở y */
const XomXa: React.FC<{ y: number; c: string }> = ({ y, c }) => (
  <g fill={c}>
    {[[0, 150, 150], [120, 230, 180], [330, 170, 120], [520, 260, 200], [760, 180, 140], [930, 200, 170]].map(([x, w, h], i) => <g key={i}><rect x={x} y={y - h * 0.6} width={w} height={h * 0.6} /><path d={`M${x - 14} ${y - h * 0.6} L${x + w / 2} ${y - h} L${x + w + 14} ${y - h * 0.6}Z`} /></g>)}
    <rect x={0} y={y - 2} width={W} height={4} fill={LINE} opacity={0.5} />
  </g>
);
const Troi = (v: string[]) => v.includes("dem") ? "#1C2440" : v.includes("mua") ? "#9FA7B0" : v.includes("chieu") ? "#F0C98A" : v.includes("sang") ? "#DCE2DE" : "#EADFC4";

/** SÂN NHÀ TƯỚC nhìn từ nhà ra cổng: tường rào gạch, cổng gạch giữa (nền cổng y=1180), cau hai bên, xóm xa. Sân gạch y 1180–1920. Người đứng y≈1660 cỡ 560–680.
 *  mam = mâm cỗ giữa sân (y≈1500), ghế trống đầu mâm bên trái (x≈290), chén rượu trước ghế · tang = bàn phủ khăn trắng, khay phong bì, ảnh thờ, dải tang
 *  bo = bố (vong) đứng trong cổng chắp tay vái (nhỏ) · boLung = bố quay lưng đi · boDi = bố (còn sống) chống gậy đi ra ngõ (quay lưng) · dem, mua, chieu, sang */
const San: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), mua = v.includes("mua"), chieu = v.includes("chieu");
  const sanC = dem ? "#5A5A66" : mua ? "#8C8A86" : chieu ? "#C8A078" : "#B9A08A";
  const tuong = dem ? "#5E5450" : "#C9A27A";
  return (
    <g>
      <rect width={W} height={H} fill={Troi(v)} />
      {dem && <Trang x={860} y={240} />}
      {chieu && <circle cx={200} cy={330} r={74} fill="#F7B860" />}
      {!dem && !mua && [[160, 170], [700, 120]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={150} ry={34} fill="#FFFFFF" opacity={0.55} />)}
      <XomXa y={880} c={dem ? "#2A2E44" : mua ? "#7A8088" : "#A98E6E"} />
      <rect x={0} y={900} width={W} height={290} fill={tuong} stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={960 + i * 60} y2={960 + i * 60} stroke={dem ? "#4E4542" : "#B38E68"} strokeWidth={3} />)}
      <rect x={0} y={880} width={W} height={26} fill={dem ? "#4A423E" : "#A6805A"} stroke={LINE} strokeWidth={4} />
      <CongGach x={540} y={1185} cao={360} rong={210} mau={dem ? "#6A5E58" : "#C99A6A"} trong={dem ? "#2A3150" : mua ? "#B3BBC2" : chieu ? "#E9C58E" : "#DCCFB0"} />
      <Cau x={110} y={905} cao={720} f={f} c={dem ? "#2E3A36" : "#4E8A50"} />
      <Cau x={980} y={905} cao={640} f={f} c={dem ? "#2E3A36" : "#4E8A50"} />
      <rect y={1185} width={W} height={H - 1185} fill={sanC} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} x2={W} y1={1250 + i * i * 26 + i * 60} y2={1250 + i * i * 26 + i * 60} stroke={dem ? "#4A4A56" : "#9E8872"} strokeWidth={4} />)}
      {[160, 400, 680, 920].map((x) => <path key={x} d={`M${x} 1185 L${(x - 540) * 2.2 + 540} ${H}`} stroke={dem ? "#4A4A56" : "#9E8872"} strokeWidth={3} />)}
      <line x1={0} x2={W} y1={1185} y2={1185} stroke={LINE} strokeWidth={5} />
      {v.includes("bo") && <g><Glow x={540} y={1080} r={200} c="#C9D6F0" o={dem ? 0.12 : 0.06} /><Bo x={540} y={1180} size={400} vai mo={0.86} /></g>}
      {v.includes("boLung") && <Bo x={540} y={1150} size={360} lung mo={0.8} />}
      {v.includes("boDi") && <Bo x={540} y={1200} size={430} lung />}
      {v.includes("mam") && (
        <g>
          <Chieu x={150} y={1380} w={780} h={300} />
          <MamCo x={560} y={1520} s={1.05} />
          <Ghe x={290} y={1500} s={1.15} />
          <ChenRuou x={360} y={1512} s={1.1} muc={v.includes("can") ? 0 : 1} />
          {v.includes("giay") && <g transform="translate(420 1500) rotate(-8)"><rect x={-40} y={-26} width={80} height={52} fill="#F2E6C6" {...S} strokeWidth={2.5} />{[-12, 0, 12].map((k) => <path key={k} d={`M-28 ${k} h56`} stroke="#8A7A5A" strokeWidth={2} />)}</g>}
        </g>
      )}
      {v.includes("tang") && (
        <g>
          <rect x={290} y={1240} width={500} height={170} fill="#F4F1EA" {...S} strokeWidth={4} />
          <path d="M290 1300 h500" stroke="#D8D2C4" strokeWidth={3} />
          <AnhTho x={540} y={1180} s={0.9} />
          <BatHuong x={540} y={1240} s={0.6} f={f} />
          <Candle x={400} y={1226} seed={2} smoke={false} /><Candle x={680} y={1226} seed={5} smoke={false} />
          <KhayPhongBi x={700} y={1340} s={0.9} it={v.includes("it")} />
          <path d="M300 1260 q-8 60 0 150 M780 1260 q8 60 0 150" stroke="#D8D2C4" strokeWidth={10} fill="none" />
          {[200, 880].map((x) => <g key={x}><rect x={x - 6} y={1000} width={12} height={240} fill="#B9B2A6" {...S} strokeWidth={2} /><path d={`M${x - 70} 1000 h140 l-10 60 h-120Z`} fill="#F4F1EA" {...S} strokeWidth={3} /></g>)}
        </g>
      )}
      {v.includes("bupBe") && <g transform="translate(470 1700)" {...S} strokeWidth={2.5}><path d="M-24 0 Q-30 -60 0 -70 Q30 -60 24 0Z" fill="#F2A7B8" /><circle cy={-86} r={20} fill="#F3D7BE" /><path d="M-18 -92 Q0 -116 18 -92Z" fill="#3B2A22" /></g>}
      {dem && <Toi o={0.45} />}
      {dem && <Glow x={540} y={1000} r={330} c="#C9D6F0" o={0.08} />}
      {mua && <Mua f={f} />}
      {mua && <Toi o={0.18} c="#2A3240" />}
      {chieu && <Toi o={0.1} c="#D96A2A" />}
    </g>
  );
};

/** NHÌN TỪ HÈ NHÀ TƯỚC ra sân và cổng, ban đêm: hè gỗ tối ở dưới (người ngồi y≈1700), cột hiên hai bên, cổng nhà mình ở giữa xa (nền cổng y≈1180),
 *  bên kia cổng là xóm: mái nhà, một cái cổng khác cuối xóm có đèn. boXa = bóng bố nhỏ xíu đứng chắp tay ở cái cổng xa (x≈830, y≈1000) · sang = buổi sáng · mua */
const Hien: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = !v.includes("sang"), mua = v.includes("mua");
  return (
    <g>
      <rect width={W} height={H} fill={dem ? "#182038" : mua ? "#9FA7B0" : "#DCE2DE"} />
      {dem && <Trang x={250} y={300} r={64} />}
      {!dem && <circle cx={880} cy={300} r={60} fill="#F8E3A0" opacity={0.9} />}
      <XomXa y={1000} c={dem ? "#232A44" : "#A8927A"} />
      <g transform="translate(830 1000)" {...S} strokeWidth={3}>
        <rect x={-60} y={-130} width={120} height={130} fill={dem ? "#2E3450" : "#B59A7A"} />
        <rect x={-30} y={-104} width={60} height={104} fill={dem ? "#121728" : "#6E4128"} />
        {dem && <g><Glow x={0} y={-150} r={120} o={0.26} /><circle cy={-146} r={10} fill="#FFE9A8" /></g>}
      </g>
      {v.includes("boXa") && <Bo x={830} y={1000} size={150} vai mo={0.82} />}
      <rect x={0} y={1030} width={W} height={160} fill={dem ? "#3E3A48" : "#C9A27A"} stroke={LINE} strokeWidth={4} />
      <CongGach x={540} y={1185} cao={260} rong={150} mau={dem ? "#4E4858" : "#C99A6A"} trong={dem ? "#1C2440" : "#DCCFB0"} />
      {v.includes("bo") && <Bo x={540} y={1180} size={300} vai mo={0.86} />}
      <rect y={1185} width={W} height={320} fill={dem ? "#3A3E50" : "#B9A08A"} />
      {[0, 1, 2].map((i) => <line key={i} x1={0} x2={W} y1={1250 + i * 80} y2={1250 + i * 80} stroke={dem ? "#30344A" : "#9E8872"} strokeWidth={3} />)}
      <line x1={0} x2={W} y1={1185} y2={1185} stroke={LINE} strokeWidth={4} />
      <rect y={1500} width={W} height={60} fill={dem ? "#4A4040" : "#9A8A7A"} stroke={LINE} strokeWidth={5} />
      <rect y={1560} width={W} height={H - 1560} fill={dem ? "#3A3230" : "#8A7A6A"} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1640 + i * 80} y2={1640 + i * 80} stroke={dem ? "#2E2826" : "#7A6A5A"} strokeWidth={3} />)}
      {[40, 1040].map((x) => <rect key={x} x={x - 36} y={0} width={72} height={1560} fill={dem ? "#2A2420" : "#6E4128"} stroke={LINE} strokeWidth={5} />)}
      <rect x={0} y={0} width={W} height={90} fill={dem ? "#2A2420" : "#5A3A24"} stroke={LINE} strokeWidth={5} />
      {dem && <g><path d="M540 90 V170" stroke={LINE} strokeWidth={6} /><Glow x={540} y={210} r={180} o={0.14} /><circle cx={540} cy={194} r={18} fill="#FFE9A8" {...S} strokeWidth={3} /></g>}
      {mua && <Mua f={f} o={0.4} />}
    </g>
  );
};

/** NGÕ XÓM: con ngõ gạch đi sâu vào, hai bên tường và cổng các nhà, cau, mái ngói. Người đứng y≈1660.
 *  chieu, dem, mua · bo = bố chống gậy đi giữa ngõ, quay lưng, xa (y≈1300) · ngoai = cổng nhà ngoại Nở khép, bên phải gần (x≈880) */
const Ngo: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), chieu = v.includes("chieu"), mua = v.includes("mua");
  const tuong = dem ? "#4E4A52" : "#C9A27A", tuongT = dem ? "#3E3A44" : "#B08A62";
  return (
    <g>
      <rect width={W} height={H} fill={Troi(v)} />
      {dem && <Trang x={540} y={220} r={60} />}
      {chieu && <circle cx={540} cy={560} r={90} fill="#F7B860" />}
      <XomXa y={860} c={dem ? "#2A2E44" : "#A98E6E"} />
      <path d="M0 760 L480 980 L480 1200 L0 1560Z" fill={tuong} {...S} />
      <path d="M1080 760 L600 980 L600 1200 L1080 1560Z" fill={tuongT} {...S} />
      {[[0, 760, 1560], [130, 795, 1465], [260, 830, 1370], [390, 865, 1272]].map(([x, y1, y2], i) => <line key={i} x1={x} x2={x} y1={y1 + 30} y2={y2 - 20} stroke={LINE} strokeWidth={3} opacity={0.5} />)}
      {[[1080, 760, 1560], [950, 795, 1465], [820, 830, 1370], [690, 865, 1272]].map(([x, y1, y2], i) => <line key={i} x1={x} x2={x} y1={y1 + 30} y2={y2 - 20} stroke={LINE} strokeWidth={3} opacity={0.5} />)}
      {[[70, 1500, 150, 330], [300, 1330, 100, 220], [430, 1230, 60, 140]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y - h} width={w} height={h} fill="#6E4128" {...S} strokeWidth={3} /><path d={`M${x + w / 2} ${y - h} v${h}`} stroke="#4A2A1E" strokeWidth={3} /></g>)}
      {[[1010, 1500, 150, 330], [780, 1330, 100, 220], [650, 1230, 60, 140]].map(([x, y, w, h], i) => <g key={i}><rect x={x - w} y={y - h} width={w} height={h} fill="#6E4128" {...S} strokeWidth={3} /><path d={`M${x - w / 2} ${y - h} v${h}`} stroke="#4A2A1E" strokeWidth={3} /></g>)}
      <Cau x={520} y={985} cao={300} f={f} c={dem ? "#2E3A36" : "#4E8A50"} />
      <path d="M480 980 H600 L1080 1560 V1920 H0 V1560Z" fill={dem ? "#4A4A56" : mua ? "#8C8A86" : "#B9A08A"} {...S} />
      {[0, 1, 2, 3, 4].map((i) => { const y = 1040 + i * i * 32 + i * 60; const k = (y - 980) / 580; return <line key={i} x1={480 - 480 * k} x2={600 + 480 * k} y1={y} y2={y} stroke={dem ? "#3A3A46" : "#9E8872"} strokeWidth={3} />; })}
      {v.includes("bo") && <Bo x={548} y={1300} size={330} lung />}
      {v.includes("ngoai") && <CongGach x={880} y={1600} cao={520} rong={240} dong mau="#B9A27A" />}
      {dem && <Toi o={0.45} />}
      {mua && <Mua f={f} />}
      {mua && <Toi o={0.18} c="#2A3240" />}
      {chieu && <Toi o={0.12} c="#D96A2A" />}
    </g>
  );
};

/** BUỒNG BỐ: tường vôi vàng cũ, tủ thờ bên trái (nóc tủ y≈820: đèn dầu đặt bằng front denDauL@820), phản gỗ bên phải (mặt phản y≈1400). Người đứng y≈1660.
 *  dem · bo = bố ngồi trên phản ôm tráp (mo = tráp mở, mặc định đậy nắp) · trap = tráp nằm trong gầm tủ thờ (cảnh 23) · trapRa = tráp lôi ra giữa nhà, mở (Tước quỳ x≈.3)
 *  mau = giường thay phản, Mầu nằm (actor lie y=1330, x≈.68) · tang = ảnh bố dải đen trên tủ thờ */
const Buong: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem");
  return (
    <g>
      <rect width={W} height={1260} fill={dem ? "#7A6E58" : "#D4C4A0"} />
      <rect y={1260} width={W} height={H - 1260} fill={dem ? "#6A5440" : "#9A7A54"} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1320 + i * i * 26 + i * 60} y2={1320 + i * i * 26 + i * 60} stroke={dem ? "#5A4636" : "#86693F"} strokeWidth={4} />)}
      <line x1={0} x2={W} y1={1260} y2={1260} stroke={LINE} strokeWidth={5} />
      <g transform="translate(760 380)" {...S}><rect width={220} height={240} fill={dem ? "#1C2440" : "#BFE0EA"} />{dem && <circle cx={160} cy={60} r={30} fill="#EADFB6" />}<path d="M110 0 V240 M0 120 H220" fill="none" /></g>
      <g {...S}>
        <rect x={50} y={820} width={330} height={440} fill="#8A5A3A" />
        <rect x={40} y={800} width={350} height={30} fill="#6E4128" />
        <rect x={80} y={860} width={270} height={220} fill="#6E4128" />
        <circle cx={215} cy={970} r={10} fill="#E3B23C" strokeWidth={3} />
        <rect x={60} y={1100} width={310} height={160} fill="#3A2218" />
        {v.includes("trap") && <Trap x={215} y={1250} s={0.8} />}
        <AnhTho x={290} y={720} s={0.7} tang={v.includes("tang")} />
        <BatHuong x={290} y={800} s={0.5} f={f} />
        <rect x={330} y={752} width={24} height={48} rx={6} fill="#3E7A5E" /><circle cx={342} cy={742} r={14} fill="#E7A6B4" strokeWidth={2.5} />
      </g>
      {v.includes("mau") ? (
        <g {...S}>
          <rect x={430} y={1330} width={620} height={70} rx={10} fill="#8A5A3A" />
          <rect x={446} y={1290} width={588} height={52} rx={14} fill="#F6F1E4" />
          <rect x={456} y={1240} width={190} height={66} rx={26} fill="#FFFFFF" />
          <rect x={452} y={1400} width={34} height={180} fill="#6E4128" /><rect x={994} y={1400} width={34} height={180} fill="#6E4128" />
          <rect x={700} y={1250} width={70} height={30} rx={8} fill="#F4F1EA" strokeWidth={3} /><path d="M712 1265 h46" stroke="#C0392B" strokeWidth={4} />
        </g>
      ) : (
        <g {...S}>
          <rect x={470} y={1400} width={580} height={40} fill="#8A5A3A" />
          <rect x={460} y={1390} width={600} height={16} fill="#A06A42" />
          <path d="M500 1440 v200 M1020 1440 v200" strokeWidth={26} />
          <rect x={520} y={1370} width={120} height={40} rx={14} fill="#F6F1E4" strokeWidth={3} />
        </g>
      )}
      {v.includes("bo") && (
        <g>
          <Ng look={BO_LOOK} x={780} y={1400} size={520} e="neutral" p="sit" />
          <Trap x={790} y={1292} s={0.92} mo={v.includes("mo")} r={-3} />
          <path d="M1000 1400 L1008 1210 q0 -20 18 -18" stroke="#8A6A3A" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      )}
      {v.includes("trapRa") && <Trap x={560} y={1640} s={1.35} mo r={-4} />}
      {dem && <Toi o={0.46} />}
      {dem && <Glow x={150} y={700} r={280} o={0.28} />}
    </g>
  );
};

/** BẾP đêm: bếp củi bên trái lửa đỏ, nồi, phong bì rải trên nền trước bếp (x≈300–520, y≈1560–1700). Tước ngồi x≈.64 y=1700. */
const Bep: React.FC = () => {
  const f = useCurrentFrame();
  const lua = 1 + Math.sin(f / 3) * 0.12;
  return (
    <g>
      <rect width={W} height={1260} fill="#5E5248" />
      <rect y={1260} width={W} height={H - 1260} fill="#6E5A44" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1320 + i * i * 26 + i * 60} y2={1320 + i * i * 26 + i * 60} stroke="#5A4836" strokeWidth={4} />)}
      <line x1={0} x2={W} y1={1260} y2={1260} stroke={LINE} strokeWidth={5} />
      <ellipse cx={200} cy={700} rx={300} ry={400} fill="#2E2622" opacity={0.6} />
      <g {...S}>
        <path d="M60 1420 Q200 1300 340 1420 L330 1500 H70Z" fill="#6E4A3A" />
        {[110, 200, 290].map((x) => <path key={x} d={`M${x - 26} 1420 q26 -50 52 0Z`} fill="#3A2A22" />)}
        <path d="M80 1480 l200 60 M330 1470 l-180 70" stroke="#5A3A24" strokeWidth={16} strokeLinecap="round" />
        <g transform={`translate(200 1400) scale(${lua})`}><path d="M-40 0 Q-20 -70 0 -40 Q10 -90 30 -30 Q50 -60 40 0Z" fill="#F2A65A" /><path d="M-18 0 Q-6 -40 2 -20 Q10 -50 20 0Z" fill="#FFF0B0" /></g>
        <path d="M110 1340 h180 l-14 -90 h-152Z" fill="#3A3A40" /><path d="M96 1250 h208" strokeWidth={8} />
        <path d="M200 1250 q-40 -40 0 -80 q40 40 0 80Z" fill="#4A4A52" />
      </g>
      <Glow x={200} y={1400} r={360} c="#F2A65A" o={0.26 * lua} />
      {[[300, 1600, -8], [370, 1640, 6], [440, 1590, -3], [510, 1650, 10], [340, 1690, 4], [470, 1700, -6]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} {...S} strokeWidth={2.5}><rect x={-44} y={-22} width={88} height={44} rx={3} fill="#FBF8F0" /><path d="M-34 -8 h68" stroke="#B8322C" strokeWidth={2} opacity={0.7} /></g>
      ))}
      {[[420, 1560, "#79B4C4"], [460, 1545, "#C98A6A"], [390, 1555, "#79B4C4"]].map(([x, y, c], i) => <rect key={i} x={(x as number) - 40} y={(y as number) - 18} width={80} height={36} rx={3} fill={c as string} {...S} strokeWidth={2.5} transform={`rotate(${i * 7 - 7} ${x} ${y})`} />)}
      <Toi o={0.32} />
    </g>
  );
};

/** GIAN NHÀ, BÀN NƯỚC: cửa ra sân giữa, tủ thờ bên phải (nóc y≈900: đèn dầu đặt bằng front denDau@900), bàn nước thấp bên phải trước (mặt bàn y≈1480: bộ ấm chén đặt bằng front amChen@1480).
 *  Chủ ngồi x≈.52 y=1700, khách ngồi x≈.9 y=1700 flip. sang = sáng sớm (cửa sáng), tang = ảnh bố dải đen */
const BanNuoc: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={1260} fill="#D8C9A6" />
      {[90, 990].map((x) => <rect key={x} x={x - 7} y={0} width={14} height={1260} fill="#C6B692" />)}
      <rect y={1260} width={W} height={H - 1260} fill="#9A7A54" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1320 + i * i * 26 + i * 60} y2={1320 + i * i * 26 + i * 60} stroke="#86693F" strokeWidth={4} />)}
      <line x1={0} x2={W} y1={1260} y2={1260} stroke={LINE} strokeWidth={5} />
      <g {...S}>
        <rect x={300} y={420} width={330} height={840} fill={v.includes("sang") ? "#E3E8E0" : "#DCCFB0"} />
        <rect x={300} y={420} width={330} height={300} fill={v.includes("sang") ? "#C9D4D8" : "#B9D4DC"} />
        <path d="M300 720 h330" /><path d="M300 1000 h330" stroke="#A98E6E" strokeWidth={3} />
        <rect x={286} y={400} width={358} height={24} fill="#6E4128" />
        <rect x={280} y={420} width={20} height={840} fill="#6E4128" /><rect x={630} y={420} width={20} height={840} fill="#6E4128" />
        <rect x={760} y={900} width={300} height={360} fill="#8A5A3A" />
        <rect x={750} y={880} width={320} height={30} fill="#6E4128" />
        <rect x={790} y={940} width={240} height={180} fill="#6E4128" />
        <AnhTho x={840} y={800} s={0.7} tang={v.includes("tang")} />
        <BatHuong x={960} y={880} s={0.5} f={f} />
        <rect x={700} y={1480} width={380} height={30} fill="#8A5434" />
        <path d="M740 1510 v180 M1040 1510 v180" strokeWidth={22} />
        <rect x={560} y={1500} width={110} height={24} rx={6} fill="#B07A4C" /><path d="M580 1524 v100 M650 1524 v100" strokeWidth={14} />
      </g>
      <g {...S} strokeWidth={3}><rect x={110} y={560} width={150} height={200} fill="#F2E6C6" /><path d="M130 720 q50 -100 110 0" stroke="#8FAE72" strokeWidth={6} fill="none" /><circle cx={190} cy={620} r={18} fill="#F7B860" /></g>
      {v.includes("sang") && <rect x={300} y={420} width={330} height={840} fill="#FFFFFF" opacity={0.2} />}
    </g>
  );
};

/* ---------- ảnh cận ---------- */
const NenGio: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#B9A08A" />
    <rect x={0} y={0} width={W} height={900} fill="#D4B46E" />
    {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={0} x2={W} y1={i * 40 + 20} y2={i * 40 + 20} stroke="#BFA05C" strokeWidth={3} />)}
    <path d="M0 900 H1080" stroke="#B8322C" strokeWidth={10} />
  </g>
);
/** Cận chén rượu trước ghế trống đầu mâm. voi = rượu vơi dần (khung 12–135) · can = đã cạn, giấy gấp tư đặt cạnh · day = tay Tước rót lại đầy · thường = đầy */
const CanChen: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const muc = v.includes("voi") ? interpolate(f, [12, 135], [0.95, 0.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : v.includes("can") ? 0.03 : v.includes("day") ? interpolate(f, [10, 55], [0.03, 0.95], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0.95;
  const rot = v.includes("day") ? interpolate(f, [0, 10, 55, 75], [-30, -62, -62, -20], { extrapolateRight: "clamp" }) : 0;
  return (
    <g>
      <NenGio />
      <Ghe x={330} y={1040} s={3.4} />
      <ellipse cx={700} cy={1360} rx={640} ry={200} fill="#B5872F" {...S} />
      <ellipse cx={700} cy={1344} rx={610} ry={176} fill="#D9A84A" {...S} strokeWidth={3} />
      <g transform="translate(1000 1300)"><ellipse rx={120} ry={46} fill="#F7F3EA" {...S} strokeWidth={3} /><ellipse cy={-18} rx={90} ry={28} fill="#8FAE72" /></g>
      <g transform="translate(760 1420)"><ellipse rx={130} ry={50} fill="#F7F3EA" {...S} strokeWidth={3} /><ellipse cy={-18} rx={96} ry={30} fill="#E6C98A" /></g>
      <path d="M340 1430 h110 M346 1446 h110" stroke={LINE} strokeWidth={5} />
      <ChenRuou x={470} y={1300} s={4.2} muc={muc} />
      {v.includes("can") && <g transform="translate(700 1190) rotate(-6)"><rect x={-130} y={-80} width={260} height={160} fill="#F2E6C6" {...S} strokeWidth={3} /><path d="M0 -80 v160 M-130 0 h260" stroke="#C9B48E" strokeWidth={3} />{[-50, -20, 10, 40].map((k) => <path key={k} d={`M-100 ${k} h200`} stroke="#8A7A5A" strokeWidth={3} opacity={0.6} />)}</g>}
      {v.includes("day") && (
        <g>
          <g transform={`translate(${690 + (rot + 62) * 1.5} ${960 + (rot + 62) * 2}) rotate(${rot})`}>
            <path d="M-60 -200 Q-70 -60 -40 -20 L-40 30 H40 L40 -20 Q70 -60 60 -200Z" fill="#F2E6C6" {...S} />
            <rect x={-48} y={-240} width={96} height={44} rx={6} fill="#8A5A3A" {...S} strokeWidth={3} />
            {muc < 0.9 && <path d="M-30 30 q-30 60 -60 140" stroke="#F5EEDC" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.85} />}
          </g>
          <Tay x={700 + (rot + 62) * 1.5} y={1000 + (rot + 62) * 2} ao="#4E6577" da="#E2BE9C" rot={-150 + rot * 0.3} dai={900} w={170} />
        </g>
      )}
      {v.includes("tay") && <Tay x={380} y={1560} ao="#4E6577" da="#E2BE9C" rot={-6} dai={700} w={170} />}
    </g>
  );
};
/** Tờ tiền tự chế (chỉ gợi màu, không chép mẫu tiền thật): 500 xanh lơ, 200 nâu đỏ; 300×140 ở s=1 */
const ToTien: React.FC<{ x: number; y: number; s?: number; rot?: number; m?: 500 | 200 }> = ({ x, y, s = 1, rot = 0, m = 500 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-70} width={300} height={140} rx={10} fill={m === 500 ? "#79B4C4" : "#C98A6A"} stroke={LINE} strokeWidth={4} />
    <rect x={-138} y={-58} width={276} height={116} rx={6} fill="none" stroke={m === 500 ? "#3F7E92" : "#8A4E34"} strokeWidth={3} />
    <ellipse cx={-80} cy={0} rx={38} ry={46} fill={m === 500 ? "#CFE6EC" : "#E8C9B4"} stroke={m === 500 ? "#3F7E92" : "#8A4E34"} strokeWidth={3} />
    <Chu x={92} y={52} s={30} c={m === 500 ? "#2E6678" : "#6E3A24"} w={900}>{m}</Chu>
  </g>
);
const VAT: Record<string, React.FC<{ v: string[] }>> = {
  chen: ({ v }) => <CanChen v={v} />,
  // khay phong bì trên bàn phủ khăn trắng, tay áo tang trắng của Tước đặt lên (cảnh 3)
  khay: () => (
    <g>
      <rect width={W} height={H} fill="#2A2630" />
      <rect x={0} y={760} width={W} height={1160} fill="#F4F1EA" />
      <path d="M0 760 H1080" stroke={LINE} strokeWidth={6} />
      {[0, 1, 2].map((i) => <path key={i} d={`M0 ${1000 + i * 260} q540 30 1080 0`} stroke="#D8D2C4" strokeWidth={4} fill="none" />)}
      <ellipse cx={540} cy={1200} rx={420} ry={110} fill="#000" opacity={0.12} />
      <KhayPhongBi x={540} y={1160} s={3} />
      {Array.from({ length: 9 }).map((_, i) => <Chu key={i} x={228 + (i % 3) * 210 + (i > 5 ? 18 : 0)} y={1172 - Math.floor(i / 3) * 36} s={22} c="#B8322C" w={700} r={(i % 4) * 3 - 4}>Kính viếng</Chu>)}
      <Tay x={760} y={1300} ao="#F4F1EA" da="#E2BE9C" rot={-30} dai={820} w={170} />
    </g>
  ),
  // sổ phúng: chữ nắn nót của Nở (cảnh 6, 7); cuoi = ba dòng cuối, "37. Nhà Tước" khoanh đỏ (cảnh 16)
  so: ({ v }) => {
    const f = useCurrentFrame();
    const g = interpolate(f, [20, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const dong = ["1. Ông Khuông (trưởng xóm) . . 500", "2. Bà Vần (hàng bún) . . . . 500", "3. Ông Tụ thợ mộc . . . . . 500", "4. Cô giáo Lý . . . . . . . 500", "5. Bà Thềm . . . . . . . . 500", "6. Ông Đoán . . . . . . . . 500"];
    const cuoi = v.includes("cuoi");
    return (
      <g>
        <rect width={W} height={H} fill="#8A5A3A" />
        <g transform="translate(540 960) rotate(-2)" {...S}>
          <rect x={-420} y={-560} width={840} height={1120} rx={10} fill="#F2E6C6" />
          {[-460, -360, -260, -160, -60, 40, 140, 240, 340, 440].map((y) => <path key={y} d={`M-380 ${y} H380`} stroke="#C9B48E" strokeWidth={3} />)}
          <Chu x={0} y={-490} s={44} w={800}>SỔ PHÚNG · ÔNG MÃN</Chu>
          <Chu x={0} y={-440} s={26} w={600} i c="#8A7A5A">(Nở ghi)</Chu>
          {(cuoi ? ["35. Bà Tám hàng xén . . . . 300", "36. Ông Đoán . . . . . . . . 500", "37. Nhà Tước (con cả) . . . 500"] : dong).map((d, i) => <Chu key={i} x={-380} y={-380 + i * 100} s={34} w={600} a="start" i>{d}</Chu>)}
          {!cuoi && <Chu x={-380} y={240} s={34} w={600} a="start" i>. . . . . . . . . . . . . . . .</Chu>}
          {!cuoi && <Chu x={0} y={400} s={40} w={800} c="#B8322C">Cộng 37 nhà: 18.500.000</Chu>}
          {cuoi && <ellipse cx={-120} cy={-168} rx={320 * g} ry={44 * g} fill="none" stroke="#C0392B" strokeWidth={8} />}
          {cuoi && g >= 1 && <Chu x={0} y={120} s={40} w={800} c="#B8322C">Nhà thứ ba mươi bảy</Chu>}
        </g>
      </g>
    );
  },
  // phong bì mở trên bàn bếp, tiền hai trăm, năm trăm xòe ra, hai tay áo bông của Tước (cảnh 6)
  phongBi: () => (
    <g>
      <rect width={W} height={H} fill="#4A3A30" />
      <ellipse cx={540} cy={1060} rx={480} ry={300} fill="#000" opacity={0.2} />
      {[[200, 1400, -14], [860, 1420, 12], [540, 1500, 3]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} {...S} strokeWidth={3}><rect x={-120} y={-60} width={240} height={120} rx={6} fill="#FBF8F0" /><path d="M-120 -60 L0 10 L120 -60" fill="none" stroke="#B8322C" strokeWidth={3} /></g>)}
      <ToTien x={420} y={1000} s={1.3} rot={-12} m={200} /><ToTien x={560} y={960} s={1.3} rot={-4} /><ToTien x={700} y={1010} s={1.3} rot={8} m={500} /><ToTien x={520} y={1120} s={1.3} rot={14} m={200} /><ToTien x={660} y={1160} s={1.3} rot={-6} />
      <Tay x={300} y={1560} ao="#4E6577" da="#E2BE9C" rot={-24} dai={700} w={170} />
      <Tay x={820} y={1560} ao="#4E6577" da="#E2BE9C" rot={24} dai={700} w={170} />
      <Toi o={0.2} />
      <Glow x={540} y={700} r={420} c="#F2A65A" o={0.14} />
    </g>
  ),
  // phong bì "Kính viếng" đã mở trong tay Mầu, rút từ túi áo chồng (cảnh 19)
  phongBiTay: () => {
    const f = useCurrentFrame();
    const r = Math.sin(f / 5) * 1.4;
    return (
      <g>
        <rect width={W} height={H} fill="#DCE2DE" />
        <rect y={1200} width={W} height={720} fill="#8A7A6A" /><path d="M0 1200 H1080" stroke={LINE} strokeWidth={5} />
        <g transform={`translate(${r} 0)`}>
          <Tay x={540} y={1180} ao="#8E5A9A" da="#E8C3A0" rot={6} dai={900} w={160} mo />
          <g transform="translate(540 1000) rotate(-8)" {...S}><rect x={-230} y={-120} width={460} height={240} rx={8} fill="#FBF8F0" /><path d="M-230 -120 L0 10 L230 -120" fill="none" stroke="#B8322C" strokeWidth={4} /><Chu x={0} y={80} s={44} c="#B8322C" w={800}>Kính viếng</Chu><path d="M-230 -70 L-180 -120" stroke="#111" strokeWidth={16} /></g>
        </g>
      </g>
    );
  },
  // màn hình điện thoại tự vẽ, không logo: gọi chú Đam mười cuộc không nghe máy (cảnh 13)
  dienThoai: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <rect width={W} height={H} fill="#1A1620" />
        <g transform={`translate(540 960) rotate(${Math.sin(f / 40) * 1.2})`} {...S}>
          <rect x={-250} y={-500} width={500} height={1000} rx={56} fill="#22202C" />
          <rect x={-222} y={-440} width={444} height={880} rx={14} fill="#F2F2F6" />
          <Chu x={0} y={-330} s={46} c="#2B2233" w={900}>Chú Đam</Chu>
          <Chu x={0} y={-270} s={30} c="#6E6A78" w={600}>Đài Loan</Chu>
          {Array.from({ length: 10 }).map((_, i) => <g key={i} transform={`translate(0 ${-200 + i * 56})`}><path d="M-190 -8 q-14 -6 -8 -16 l10 -10 q6 -4 12 2 l10 14 q4 8 -4 12 l-6 4 q14 24 36 36 l4 -6 q4 -8 12 -4 l16 10 q6 6 0 12 l-8 10 q-10 8 -22 2 q-50 -26 -72 -74Z" fill="#C0392B" /><Chu x={-96} y={6} s={26} c="#2B2233" w={600} a="start">Không nghe máy</Chu><Chu x={200} y={6} s={24} c="#6E6A78" w={600} a="end">{`2${Math.floor(i / 2)}:${(10 + i * 7) % 60 < 10 ? "0" : ""}${(10 + i * 7) % 60}`}</Chu></g>)}
          <Chu x={0} y={400} s={34} c="#C0392B" w={800}>10 cuộc · không trả lời</Chu>
        </g>
      </g>
    );
  },
  // tờ giấy vay gấp tư mở ra trên mâm, chữ run của ông Mãn, cạnh chén đã cạn (cảnh 22)
  giay: () => {
    const f = useCurrentFrame();
    const o = interpolate(f, [0, 20], [0, 1], { extrapolateRight: "clamp" });
    return (
      <g>
        <NenGio />
        <ellipse cx={540} cy={1400} rx={640} ry={200} fill="#B5872F" {...S} /><ellipse cx={540} cy={1384} rx={610} ry={176} fill="#D9A84A" {...S} strokeWidth={3} />
        <ChenRuou x={160} y={1360} s={3} muc={0.03} />
        <g transform="translate(600 1000) rotate(-4)" opacity={o}>
          <rect x={-340} y={-300} width={680} height={600} fill="#F2E6C6" {...S} />
          <path d="M0 -300 v600 M-340 0 h680" stroke="#C9B48E" strokeWidth={3} />
          {[-200, -110, -20, 70, 160].map((y) => <path key={y} d={`M-300 ${y} H300`} stroke="#D8CBA6" strokeWidth={2} />)}
          <Chu x={-300} y={-150} s={54} w={700} a="start" i c="#3A3040">Mãn vay ông Khuông 500.</Chu>
          <Chu x={-300} y={-60} s={54} w={700} a="start" i c="#3A3040">Trả khi thằng Tước</Chu>
          <Chu x={-300} y={30} s={54} w={700} a="start" i c="#3A3040">xong nợ viện.</Chu>
          <Chu x={220} y={200} s={46} w={700} i c="#3A3040">Mãn</Chu>
          <Chu x={-300} y={200} s={34} w={600} a="start" i c="#8A7A5A">tháng Bảy</Chu>
        </g>
      </g>
    );
  },
  // tráp mở: gói tiền buộc dây chuối, ba mươi bảy tờ giấy vay gấp tư, tờ viện phí nhàu có vết tay (cảnh 23)
  trapMo: () => {
    const f = useCurrentFrame();
    const o = interpolate(f, [30, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g>
        <rect width={W} height={H} fill="#6A5440" />
        <rect y={1300} width={W} height={620} fill="#9A7A54" /><path d="M0 1300 H1080" stroke={LINE} strokeWidth={5} />
        <ellipse cx={540} cy={1560} rx={520} ry={80} fill="#000" opacity={0.2} />
        <Trap x={540} y={1540} s={3.2} mo />
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${140 + i * 26} ${1620 + i * 8}) rotate(${-14 + i * 4})`}><rect x={-70} y={-40} width={140} height={80} fill="#F2E6C6" {...S} strokeWidth={2.5} />{[-14, 0, 14].map((k) => <path key={k} d={`M-50 ${k} h100`} stroke="#8A7A5A" strokeWidth={2} opacity={0.6} />)}</g>)}
        <Chu x={300} y={1800} s={34} w={700} c="#F2E6C6">37 tờ giấy vay</Chu>
        <g transform="translate(820 1180) rotate(6)" opacity={o}>
          <path d="M-150 -200 L150 -210 L162 190 L-140 200 L-156 20Z" fill="#F7F3EA" {...S} strokeWidth={3} />
          <path d="M-120 -120 l60 30 l-40 50 M60 -40 l50 60 l-70 20" stroke="#D8D2C4" strokeWidth={3} fill="none" />
          <Chu x={0} y={-140} s={30} w={900} c="#2B2233">PHIẾU VIỆN PHÍ</Chu>
          <Chu x={-120} y={-80} s={22} w={600} a="start" c="#3A3040">Bệnh nhân: Mầu</Chu>
          <Chu x={-120} y={-40} s={22} w={600} a="start" c="#3A3040">Mổ u . . . . . . .</Chu>
          {[0, 40, 80].map((k) => <path key={k} d={`M-120 ${k} h240`} stroke="#8A7A5A" strokeWidth={2} opacity={0.6} />)}
          <Chu x={-120} y={150} s={26} w={800} a="start" c="#B8322C">Thành tiền: 58.400.000</Chu>
          <ellipse cx={80} cy={100} rx={46} ry={30} fill="#5A3A24" opacity={0.35} />
        </g>
        <Toi o={0.18} />
        <Glow x={540} y={1300} r={420} o={0.14} />
      </g>
    );
  },
  // cận mặt bố dưới trăng ở cổng: không giận, mắt buồn, hai tay chắp trước ngực (cảnh 17)
  matBo: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <defs><radialGradient id="boSangMatBo" cx="50%" cy="30%" r="75%"><stop offset="0%" stopColor="#3A4870" /><stop offset="100%" stopColor="#0E1222" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#boSangMatBo)" />
        <Trang x={820} y={300} r={80} />
        {[-1, 1].map((k) => <rect key={k} x={540 + k * 470 - 60} y={400} width={120} height={1520} fill="#2A2838" stroke={LINE} strokeWidth={4} />)}
        <Glow x={540} y={900} r={420} c="#C9D6F0" o={0.1 + Math.sin(f / 20) * 0.02} />
        <Ng look={BO_LOOK} x={540} y={2260} size={1500} e="neutral" p="hold" mo={0.9} />
      </g>
    );
  },
};

/** Ảnh bìa (bo: duoi, hình ở nửa trên): sân đêm trăng, ghế trống đầu mâm với chén rượu đầy ở tiền cảnh, xa xa trong cổng một bóng bố nhỏ chắp tay */
const Bia: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#141A30" />
      <Trang x={860} y={200} r={70} />
      <XomXa y={620} c="#20263E" />
      <rect x={0} y={640} width={W} height={160} fill="#3E3A48" stroke={LINE} strokeWidth={4} />
      <CongGach x={540} y={800} cao={260} rong={160} mau="#4E4858" trong="#1C2440" />
      <Glow x={540} y={700} r={200} c="#C9D6F0" o={0.14} />
      <Bo x={540} y={796} size={300} vai mo={0.86} />
      <rect y={800} width={W} height={1120} fill="#3A3E50" />
      {[0, 1, 2].map((i) => <line key={i} x1={0} x2={W} y1={860 + i * 70} y2={860 + i * 70} stroke="#30344A" strokeWidth={3} />)}
      <line x1={0} x2={W} y1={800} y2={800} stroke={LINE} strokeWidth={4} />
      <ellipse cx={620} cy={1140} rx={560} ry={150} fill="#9A7A30" {...S} />
      <ellipse cx={620} cy={1128} rx={530} ry={130} fill="#B8903E" {...S} strokeWidth={3} />
      <Ghe x={250} y={1090} s={2.4} />
      <ChenRuou x={400} y={1100} s={3} muc={0.95} />
      <g transform="translate(900 1090)"><ellipse rx={100} ry={38} fill="#D9D3C4" {...S} strokeWidth={3} /><ellipse cy={-14} rx={74} ry={24} fill="#7A8A5E" /></g>
      <Glow x={400} y={1000} r={220} c="#F5EEDC" o={0.06 + Math.sin(f / 15) * 0.01} />
      <defs><linearGradient id="boSangBiaMo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1620" stopOpacity={0} /><stop offset="1" stopColor="#1A1620" stopOpacity={1} /></linearGradient></defs>
      <rect y={1120} width={W} height={300} fill="url(#boSangBiaMo)" />
      <rect y={1400} width={W} height={520} fill="#1A1620" />
    </g>
  );
};

const BG: React.FC<{ variant?: string }> = ({ variant = "san" }) => {
  const v = variant.split(/\s+/);
  switch (v[0]) {
    case "san": return <San v={v} />;
    case "hien": return <Hien v={v} />;
    case "ngo": return <Ngo v={v} />;
    case "buong": return <Buong v={v} />;
    case "bep": return <Bep />;
    case "banNuoc": return <BanNuoc v={v} />;
    case "bia": return <Bia />;
    case "vat": { const O = VAT[v[1]]; if (!O) throw new Error("boSang vat: " + variant); return <O v={v.slice(2)} />; }
    default: throw new Error("boSang: " + variant);
  }
};

export const CANH: Record<string, BgTap> = {
  boSang: {
    label: "Tập Đêm nào bố tôi cũng sang nhà hàng xóm (nền phẳng, người đứng y≈1660, cỡ 560–680): sân nhà quê nhìn ra cổng (giỗ trăm ngày mâm cỗ ghế trống chén rượu / đám tang / đêm trăng bố đứng ở cổng vái), hè nhìn ra cổng đêm (bóng bố ở cổng xa cuối xóm), ngõ xóm, buồng bố có tủ thờ và tráp, bếp đêm, gian nhà bàn nước, cận chén rượu vơi dần, sổ phúng, giấy vay, tráp mở, mặt bố, bìa",
    // chữ đầu = nơi chốn, chữ sau = kiểu. Vd "san mam", "san tang", "san dem bo", "hien dem boXa", "ngo chieu bo", "buong dem bo mo", "vat chen voi", "vat so cuoi"
    variants: {
      san: "sân nhà Tước nhìn ra cổng gạch giữa (nền cổng y≈1180), sân gạch (dem, mua, chieu, sang, mam, can, giay, tang, it, bo, boLung, boDi, bupBe)",
      mam: "giỗ: chiếu + mâm cỗ giữa sân (y≈1500), ghế trống đầu mâm bên trái x≈290, chén rượu đầy trước ghế", can: "(với mam) chén đã cạn", giay: "(với mam) tờ giấy gấp tư đặt cạnh chén; vat giay = cận tờ giấy vay của ông Mãn đọc được, cạnh chén cạn",
      tang: "đám tang: bàn phủ khăn trắng trước cổng, ảnh thờ dải đen, khay phong bì (x≈700 y≈1340), dải khăn tang", it: "(với tang) khay chỉ còn ba phong bì",
      bo: "bố (vong) đứng trong cổng chắp tay vái, nhỏ, mờ (y≈1180, cỡ 400)", boLung: "bố quay lưng đi khỏi cổng", boDi: "bố còn sống chống gậy đi ra ngõ, quay lưng ở cổng (cảnh 4)", bupBe: "búp bê vải của Tủn ở sân trái",
      dem: "đêm trăng", mua: "mưa", chieu: "chiều nắng vàng", sang: "sáng sớm",
      hien: "nhìn từ hè ra sân và cổng, đêm (người ngồi hè y≈1700; sang = buổi sáng; mua)", boXa: "(với hien) bóng bố nhỏ xíu chắp tay ở cái cổng xa cuối xóm (x≈830 y≈1000)",
      ngo: "ngõ xóm hai bên tường, cổng các nhà, nền gạch (chieu, dem, mua, bo, ngoai)", ngoai: "(với ngo) cổng nhà ngoại Nở khép, bên phải gần (x≈880)",
      buong: "buồng bố: tủ thờ trái (nóc y≈820, đèn dầu front denDauL@820), phản phải (dem, bo, mo, trap, trapRa, mau, tang)", mo: "(với bo) tráp trong lòng bố mở nắp", trap: "tráp nằm trong gầm tủ thờ", trapRa: "tráp lôi ra giữa nhà, mở (Tước quỳ x≈.3)", mau: "giường Mầu nằm (actor lie y=1330 x≈.68)",
      bep: "bếp đêm: bếp củi trái, phong bì rải trước bếp (Tước ngồi x≈.64)",
      banNuoc: "gian nhà: cửa ra sân giữa, tủ thờ phải (đèn dầu front denDau@900), bàn nước phải (ấm chén front amChen@1480; chủ ngồi x≈.52, khách x≈.9 flip) (sang, tang)",
      bia: "ảnh bìa: sân đêm, ghế trống chén rượu đầy ở tiền cảnh, bố nhỏ chắp tay trong cổng xa",
      vat: "ảnh cận, chữ sau là tên", chen: "cận chén rượu trước ghế trống (voi = vơi dần, can = cạn + giấy, day = tay rót lại, tay = tay Tước đặt mâm)", voi: "(với vat chen) rượu vơi dần", day: "(với vat chen) tay Tước rót lại đầy", tay: "(với vat chen) tay Tước đặt mép mâm", cuoi: "(với vat so) ba dòng cuối, nhà 37 là nhà Tước", khay: "cận khay phong bì, tay áo tang", so: "cận sổ phúng chữ Nở (cuoi = dòng 37 nhà Tước)", phongBi: "cận phong bì mở, tiền 200/500 tự chế, hai tay Tước", phongBiTay: "phong bì Kính viếng đã mở trong tay Mầu", dienThoai: "màn hình gọi chú Đam 10 cuộc không nghe", trapMo: "cận tráp mở: gói tiền dây chuối, 37 giấy vay, tờ viện phí nhàu", matBo: "cận mặt bố dưới trăng, chắp tay, mắt buồn",
    },
    render: (variant) => <BG variant={variant} />,
  },
};
