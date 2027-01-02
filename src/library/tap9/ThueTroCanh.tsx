import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Cloud, FLOOR_Y, H, W } from "../Backgrounds";
import { FONT } from "../Overlays";

/** Bối cảnh, ảnh cận riêng của tập "Người thuê trọ mất, tôi bán đồ của cậu trước Tết" (`nguoi-thue-tro-mat`, loạt 10 tập 28/12/2026, C102). Khóa bắt đầu bằng "thueTro".
 *  Dựng theo khung kênh mẫu: nền phẳng ít đồ (mẫu `PhangCanh.tsx`), người đứng y≈1660, cỡ 560–680. Script dựng: scripts/build-nguoi-thue-tro-mat.py
 *  Dãy trọ sáu phòng cấp bốn ở Yên Phong: tường vôi vàng cũ, mái tôn vá, cửa gỗ sơn xanh, số phòng sơn nâu trên tường. Cửa phòng số 4 là hình lặp của tập (mỗi lần một ánh sáng). */
const LINE = "#2B2233";
const S = { stroke: LINE, strokeWidth: 5, strokeLinejoin: "round" as const };
const Chu: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number; i?: boolean; a?: "start" | "middle"; r?: number }> = ({ x, y, s, c = LINE, children, w = 800, i, a = "middle", r = 0 }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} fontStyle={i ? "italic" : undefined} transform={r ? `rotate(${r} ${x} ${y})` : undefined}>{children}</text>
);
const Toi: React.FC<{ o?: number; c?: string }> = ({ o = 0.55, c = "#0B0A1A" }) => <rect width={W} height={H} fill={c} opacity={o} />;
const Trang: React.FC<{ x?: number; y?: number; r?: number }> = ({ x = 860, y = 280, r = 62 }) => <circle cx={x} cy={y} r={r} fill="#EFE4BC" />;
const Sao: React.FC<{ n?: number }> = ({ n = 26 }) => <g>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={(i * 173 + 40) % 1080} cy={(i * 97 + 30) % 520} r={2 + (i % 3)} fill="#F4EBCC" opacity={0.45 + ((i * 7) % 5) / 10} />)}</g>;
const CUA = "#3F6F7A", CUA_TOI = "#2E525B", TUONG = "#D8CDB6", SO = "#6E4A2A";

/** Nhịp gõ cửa: trả về độ lệch x của cánh cửa theo khung. mot = một tiếng; ba = ba tiếng cách nhau; lien = gõ đều không ngừng */
const nhipGo = (f: number, kieu: string) => {
  const rung = (t0: number) => (f >= t0 && f < t0 + 7 ? Math.sin((f - t0) * 2.2) * 5 : 0);
  if (kieu === "mot") return rung(12);
  if (kieu === "ba") return rung(12) + rung(54) + rung(96);
  if (kieu === "lien") return f > 150 ? 0 : Math.sin(f * 1.9) * 2.4 * (((f % 46) < 30) ? 1 : 0); // dừng sau ~5 giây (tiếng gõ dừng)
  return 0;
};

/** Ổ khóa treo ở cửa */
const OKhoa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3}>
    <path d="M-16 0 V-26 Q-16 -52 0 -52 Q16 -52 16 -26 V0" fill="none" strokeWidth={8} />
    <rect x={-28} y={0} width={56} height={46} rx={8} fill="#C9A04A" />
    <circle cy={22} r={6} fill={LINE} />
  </g>
);
/** Biển "CHO THUÊ" treo trên cửa */
const Bien: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-28} width={140} height={56} fill="#F6F1E4" {...S} strokeWidth={3} />
    <Chu x={0} y={10} s={30} c="#B8322C" w={900}>CHO THUÊ</Chu>
  </g>
);
/** Bánh chưng nhỏ buộc lạt đỏ */
const BanhChung: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3}>
    <rect x={-40} y={-40} width={80} height={80} rx={6} fill="#4E8A50" />
    <path d="M-40 -13 h80 M-40 13 h80 M-13 -40 v80 M13 -40 v80" stroke="#C9343A" strokeWidth={5} />
  </g>
);
/** Xe đạp cũ (dựng nghiêng). dan = có băng dính vàng */
const XeDap: React.FC<{ x: number; y: number; s?: number; dan?: boolean }> = ({ x, y, s = 1, dan }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <circle cx={-110} cy={0} r={62} fill="none" strokeWidth={7} stroke="#4A4A50" /><circle cx={110} cy={0} r={62} fill="none" strokeWidth={7} stroke="#4A4A50" />
    <path d="M-110 0 L-50 -90 L60 -90 L110 0 M-50 -90 L10 0 L-110 0 M10 0 L60 -90 M-60 -104 h30 M60 -110 l-6 20" fill="none" stroke="#7A4E33" strokeWidth={7} />
    <rect x={-74} y={-116} width={44} height={14} rx={6} fill="#2B2233" />
    {dan && <><rect x={-150} y={-26} width={30} height={14} fill="#E3B23C" transform="rotate(-30 -135 -19)" /><rect x={-20} y={-60} width={36} height={12} fill="#E3B23C" transform="rotate(40 -2 -54)" /></>}
  </g>
);
/** Cân bàn đồng nát (mặt đỏ, kim) */
const CanBan: React.FC<{ x: number; y: number; s?: number; hang?: boolean }> = ({ x, y, s = 1, hang }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3}>
    <path d="M-90 0 L-80 -60 H80 L90 0Z" fill="#B8322C" />
    <rect x={-100} y={-70} width={200} height={14} rx={4} fill="#8E2A1E" />
    <rect x={-30} y={-130} width={60} height={60} rx={6} fill="#F6F1E4" />
    <path d="M0 -100 L14 -118" strokeWidth={3} />
    {hang && <g><rect x={-80} y={-124} width={140} height={54} rx={10} fill="#9A7A66" /><rect x={-60} y={-150} width={100} height={30} rx={8} fill="#E8DCC0" /></g>}
  </g>
);
/** Hòm gỗ đựng quần áo. mo = mở nắp, thấy chăn và túi nilon đen ở đáy */
const Hom: React.FC<{ x: number; y: number; s?: number; mo?: boolean; tui?: boolean }> = ({ x, y, s = 1, mo, tui = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <rect x={-170} y={-150} width={340} height={150} fill="#8A5A3A" />
    <path d="M-170 -150 h340" strokeWidth={6} />
    {mo ? (
      <g>
        <rect x={-150} y={-136} width={300} height={122} fill="#3A2218" />
        {tui && <path d="M-110 -40 Q-80 -110 -20 -80 Q40 -120 90 -60 Q110 -30 80 -24 H-100Z" fill="#1E1C22" />}
        {tui && <path d="M-20 -80 l10 -22 l12 20" fill="none" stroke="#5A5560" strokeWidth={3} />}
        <path d="M-150 -60 Q-60 -90 30 -60 Q100 -40 150 -70 V-14 H-150Z" fill="#C86A6E" />
        {[-100, -40, 20, 80].map((k) => <circle key={k} cx={k} cy={-40} r={9} fill="#F0D8CE" strokeWidth={2} />)}
        <path d="M-180 -150 L-150 -330 H150 L180 -150Z" fill="#6E4128" />
      </g>
    ) : (
      <rect x={-180} y={-178} width={360} height={30} rx={6} fill="#6E4128" />
    )}
  </g>
);
/** Túi nilon đen buộc kín (gốc = đáy túi) */
const TuiDen: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <path d="M-120 0 Q-150 -110 -90 -190 Q-30 -220 10 -190 Q110 -210 120 -60 Q130 -10 100 0Z" fill="#1E1C22" />
    <path d="M-20 -195 Q-10 -250 20 -240 Q40 -232 26 -200 M-40 -190 Q-46 -236 -10 -244" fill="none" stroke="#2B2233" strokeWidth={5} />
    <path d="M-28 -200 Q0 -214 30 -200" stroke="#5A5560" strokeWidth={3} fill="none" />
    <path d="M-80 -150 Q-40 -120 -60 -70" stroke="#4A4652" strokeWidth={3} fill="none" opacity={0.7} />
  </g>
);
/** Áo len nâu gấp, còn nhãn giấy ở cổ */
const AoLen: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S} strokeWidth={4}>
    <path d="M-150 -40 L-70 -100 L-32 -72 L32 -72 L70 -100 L150 -40 L124 10 L96 -6 L104 150 L-104 150 L-96 -6 L-124 10Z" fill="#8A5A3A" />
    {[-60, -20, 20, 60].map((k) => <path key={k} d={`M-96 ${k + 30} H96`} stroke="#6E4128" strokeWidth={3} opacity={0.7} />)}
    <path d="M-32 -72 Q0 -46 32 -72" fill="none" />
    <path d="M20 -62 L54 -30 L40 -4 L6 -36Z" fill="#F6F1E4" strokeWidth={2} />
    <path d="M24 -60 L4 -78" strokeWidth={2} />
    <circle cx={14} cy={-50} r={3} fill={LINE} />
  </g>
);
/** Hộp thuốc bổ (hộp giấy) */
const HopThuoc: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#E6B45A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S} strokeWidth={3}>
    <rect x={-70} y={-44} width={140} height={88} rx={6} fill={c} />
    <rect x={-54} y={-26} width={108} height={30} rx={4} fill="#F6F1E4" />
    <path d="M-40 -11 h80 M-40 0 h60" stroke="#8A7A66" strokeWidth={3} />
    <rect x={-54} y={14} width={50} height={14} rx={3} fill="#3E7A5E" />
  </g>
);
/** Xấp tiền buộc dây chun */
const XapTien: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S} strokeWidth={3}>
    {[8, 4, 0].map((k) => <rect key={k} x={-90 + k} y={-40 - k * 2} width={180} height={76} rx={6} fill={k ? "#7FA8B8" : "#8FB8C6"} />)}
    <circle cx={0} cy={-2} r={20} fill="#B7D1DA" strokeWidth={2} />
    <path d="M-30 -40 v76 M30 -40 v76" stroke="#5A3A2A" strokeWidth={6} />
  </g>
);

/** Người vẽ phẳng (cho ảnh bìa): x,y = chân; h = cao. tre = trẻ con (đầu to hơn); bun = búi tóc; buon = miệng buồn */
const Nguoi: React.FC<{ x: number; y: number; h: number; ao: string; toc: string; quan?: string; bare?: boolean; bun?: boolean; tayT?: [number, number]; tayP?: [number, number]; cuoi?: boolean; buon?: boolean; tre?: boolean; o?: number }> = ({ x, y, h, ao, toc, quan = "#2F2A33", bare, bun, tayT, tayP, cuoi, buon, tre, o = 1 }) => {
  const r = h * (tre ? 0.19 : 0.15), cy = -h + r + h * 0.02, vai = -h + 2 * r - h * 0.01, da = "#F2D3B8";
  const T = tayT ?? [-h * 0.19, -h * 0.4], P = tayP ?? [h * 0.19, -h * 0.4];
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <rect x={-h * 0.14} y={-h * 0.3} width={h * 0.12} height={h * 0.3} fill={quan} {...S} strokeWidth={3} /><rect x={h * 0.02} y={-h * 0.3} width={h * 0.12} height={h * 0.3} fill={quan} {...S} strokeWidth={3} />
      <ellipse cx={-h * 0.08} cy={0} rx={h * 0.07} ry={h * 0.025} fill={bare ? da : "#5B3A29"} {...S} strokeWidth={3} />
      <ellipse cx={h * 0.08} cy={0} rx={h * 0.07} ry={h * 0.025} fill={bare ? da : "#5B3A29"} {...S} strokeWidth={3} />
      <path d={`M${-h * 0.15} ${vai} L${h * 0.15} ${vai} L${h * 0.19} ${-h * 0.28} L${-h * 0.19} ${-h * 0.28}Z`} fill={ao} {...S} strokeWidth={4} />
      <path d={`M${-h * 0.13} ${vai + h * 0.03} Q${(T[0] - h * 0.13) / 2 - h * 0.04} ${(T[1] + vai) / 2} ${T[0]} ${T[1]}`} stroke={ao} strokeWidth={h * 0.075} fill="none" strokeLinecap="round" />
      <path d={`M${h * 0.13} ${vai + h * 0.03} Q${(P[0] + h * 0.13) / 2 + h * 0.04} ${(P[1] + vai) / 2} ${P[0]} ${P[1]}`} stroke={ao} strokeWidth={h * 0.075} fill="none" strokeLinecap="round" />
      <circle cx={T[0]} cy={T[1]} r={h * 0.04} fill={da} {...S} strokeWidth={3} />
      <circle cx={P[0]} cy={P[1]} r={h * 0.04} fill={da} {...S} strokeWidth={3} />
      <circle cx={0} cy={cy} r={r} fill={da} {...S} strokeWidth={4} />
      <path d={`M${-r} ${cy - r * 0.05} Q${-r * 0.9} ${cy - r * 1.18} 0 ${cy - r * 1.12} Q${r * 0.9} ${cy - r * 1.18} ${r} ${cy - r * 0.05} Q${r * 0.6} ${cy - r * 0.55} 0 ${cy - r * 0.6} Q${-r * 0.6} ${cy - r * 0.55} ${-r} ${cy - r * 0.05}Z`} fill={toc} {...S} strokeWidth={3} />
      {bun && <circle cx={0} cy={cy - r * 1.12} r={r * 0.32} fill={toc} {...S} strokeWidth={3} />}
      <circle cx={-r * 0.36} cy={cy + r * 0.02} r={r * 0.08} fill={LINE} /><circle cx={r * 0.36} cy={cy + r * 0.02} r={r * 0.08} fill={LINE} />
      <path d={cuoi ? `M${-r * 0.22} ${cy + r * 0.42} q${r * 0.22} ${r * 0.2} ${r * 0.44} 0` : buon ? `M${-r * 0.2} ${cy + r * 0.5} q${r * 0.2} ${-r * 0.16} ${r * 0.4} 0` : `M${-r * 0.18} ${cy + r * 0.46} h${r * 0.36}`} stroke={LINE} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ---------- Dãy trọ sáu phòng nhìn từ sân ---------- */
const Day: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), trang = v.includes("trang"), sang = v.includes("sang"), toi = dem || trang;
  const cuaX = (i: number) => 90 + 180 * i; // tâm cửa phòng i+1
  const lua = Math.sin(f / 2.3) * 8;
  return (
    <g>
      <rect width={W} height={H} fill={toi ? "#1A2244" : sang ? "#E4D6C8" : "#E9DDC0"} />
      {toi ? <><Trang x={880} y={250} r={60} />{trang && <Sao />}</> : <><circle cx={880} cy={250} r={64} fill={sang ? "#F6D9B0" : "#F5DC93"} /><Cloud x={120} y={240} s={0.8} color={sang ? "#F0E2D6" : "#D9B48F"} /><Cloud x={520} y={160} s={0.6} color={sang ? "#F0E2D6" : "#D9B48F"} /></>}
      {/* mái tôn vá */}
      <g {...S}>
        <path d="M-20 560 L1100 520 L1100 640 L-20 680Z" fill="#6F7C86" />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 80 - 10} ${562 - i * 2.9} L${i * 80 + 10} ${678 - i * 2.9}`} stroke="#5A6670" strokeWidth={3} />)}
        <rect x={300} y={575} width={120} height={60} fill="#A2633F" transform="rotate(-2 360 605)" /><rect x={760} y={548} width={90} height={56} fill="#8C5A3C" transform="rotate(-2 805 576)" />
        <rect x={0} y={640} width={W} height={540} fill={TUONG} />
        <path d="M-20 640 L1100 600 L1100 660 L-20 700Z" fill="#B9AE98" />
      </g>
      {[[40, 760], [410, 1040], [980, 820]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={70 + i * 10} ry={40} fill="#C8BBA2" opacity={0.6} />)}
      {/* sáu cửa */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = cuaX(i), so4 = i === 3, mo = so4 && v.includes("mo"), mo5 = i === 4 && v.includes("cua5");
        const bien = v.includes("bien") && (i === 0 || i === 1 || i === 3);
        return (
          <g key={i} {...S} strokeWidth={4}>
            <Chu x={x} y={742} s={44} c={SO} w={900}>{i + 1}</Chu>
            {mo || mo5 ? (
              <g>
                <rect x={x - 52} y={760} width={104} height={420} fill={mo5 ? "#F2D98A" : "#1E1A22"} />
                <path d={`M${x + 52} 760 L${x + 118} 790 L${x + 118} 1210 L${x + 52} 1180Z`} fill={CUA} />
              </g>
            ) : (
              <g>
                <rect x={x - 52} y={760} width={104} height={420} fill={toi ? CUA_TOI : CUA} />
                <rect x={x - 38} y={780} width={76} height={160} fill="none" stroke="#2E525B" strokeWidth={3} /><rect x={x - 38} y={970} width={76} height={180} fill="none" stroke="#2E525B" strokeWidth={3} />
                <circle cx={x + 36} cy={960} r={6} fill="#C9A04A" strokeWidth={2} />
                {so4 && v.includes("khoa") && <OKhoa x={x + 42} y={960} s={0.55} />}
              </g>
            )}
            {bien && <Bien x={x} y={820} s={0.62} />}
            <path d={`M${x} 700 v26`} strokeWidth={3} /><circle cx={x} cy={736} r={9} fill={dem ? "#FFE9A8" : "#D8D2C4"} strokeWidth={2} />
          </g>
        );
      })}
      {/* dây phơi góc trái */}
      <g {...S} strokeWidth={3}>
        <path d="M-10 880 Q200 900 420 884" fill="none" strokeWidth={4} stroke="#5A5560" />
        {[["#5C7FA6", 60], ["#C86A6E", 160], ["#F6F1E4", 270], ["#6E8B5A", 360]].map(([c, x], i) => <path key={i} d={`M${(x as number) - 30} ${886 + i * 2} h60 l12 120 h-84Z`} fill={c as string} transform={`translate(${Math.sin(f / 22 + i) * 3} 0)`} />)}
      </g>
      {/* hành lang xi măng, sân gạch */}
      <rect y={1180} width={W} height={100} fill="#C9BFAE" /><line x1={0} x2={W} y1={1180} y2={1180} stroke={LINE} strokeWidth={5} />
      <rect y={1280} width={W} height={640} fill="#B49074" /><line x1={0} x2={W} y1={1280} y2={1280} stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} x2={W} y1={1330 + i * i * 24 + i * 56} y2={1330 + i * i * 24 + i * 56} stroke="#9C7A60" strokeWidth={4} />)}
      {[180, 420, 660, 900].map((x) => <path key={x} d={`M${x} 1280 L${(x - 540) * 1.8 + 540} 1920`} stroke="#9C7A60" strokeWidth={4} />)}
      {/* đồ theo biến thể */}
      {v.includes("can") && <g><Hom x={460} y={1270} s={0.62} /><CanBan x={660} y={1278} s={0.8} hang /><path d="M560 1260 q30 -60 70 -20 q30 -40 60 10Z" fill="#C86A6E" {...S} strokeWidth={3} /></g>}
      {v.includes("canXe") && <g><XeDap x={400} y={1250} s={0.62} dan /><CanBan x={660} y={1278} s={0.8} /><g {...S} strokeWidth={3}><ellipse cx={820} cy={1250} rx={46} ry={14} fill="#B9C3C8" /><rect x={786} y={1200} width={60} height={50} rx={10} fill="#9A9FA6" /><circle cx={880} cy={1236} r={20} fill="#E8E4DC" /></g></g>}
      {v.includes("xeTang") && (
        <g {...S} strokeWidth={4}>
          <rect x={700} y={1060} width={420} height={210} rx={18} fill="#F2F0EA" />
          <rect x={720} y={1080} width={120} height={90} fill="#6E8B9A" /><rect x={860} y={1080} width={100} height={90} fill="#6E8B9A" /><rect x={980} y={1080} width={100} height={90} fill="#6E8B9A" />
          <circle cx={790} cy={1280} r={34} fill="#2B2233" /><circle cx={1040} cy={1280} r={34} fill="#2B2233" />
          <path d="M700 1160 L1120 1160" stroke="#F6F1E4" strokeWidth={14} /><path d="M700 1200 L1120 1200" stroke="#F6F1E4" strokeWidth={10} opacity={0.8} />
        </g>
      )}
      {v.includes("dot") && (
        <g>
          <ellipse cx={540} cy={1560} rx={150} ry={40} fill="#5A4A40" />
          {[[-60, -8], [20, 4], [70, -12], [-20, 12]].map(([dx, dy], i) => <rect key={i} x={540 + dx - 36} y={1540 + dy - 24} width={72} height={48} fill={i % 2 ? "#E9DCB4" : "#D9CDB6"} {...S} strokeWidth={2} transform={`rotate(${i * 23 - 30} ${540 + dx} ${1540 + dy})`} />)}
          <path d={`M470 1560 Q500 ${1420 + lua} 520 1500 Q540 ${1360 - lua} 560 1470 Q590 ${1400 + lua} 610 1560Z`} fill="#E8742C" />
          <path d={`M500 1560 Q520 ${1470 + lua} 540 1520 Q555 ${1440 - lua} 580 1560Z`} fill="#F7C04A" />
          {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={540 + Math.sin(f / 9 + i) * 30} cy={1380 - ((f * 3 + i * 60) % 260)} rx={10} ry={6} fill="#4A4044" opacity={0.6 - ((f * 3 + i * 60) % 260) / 500} />)}
        </g>
      )}
      {v.includes("vali") && <g {...S} strokeWidth={3}><rect x={700} y={1130} width={80} height={120} rx={8} fill="#8E5A9A" /><path d="M740 1130 v-30 M722 1100 h36" strokeWidth={5} /><circle cx={716} cy={1254} r={6} fill={LINE} /><circle cx={764} cy={1254} r={6} fill={LINE} /></g>}
      {v.includes("banh") && <BanhChung x={630} y={1232} s={0.44} />}
      {toi && <Toi o={trang ? 0.62 : 0.56} />}
      {trang && <rect width={W} height={H} fill="#3B5A9A" opacity={0.12} />}
      {dem && [0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={cuaX(i)} cy={760} rx={120} ry={150} fill="#FFD27A" opacity={0.12} />)}
      {dem && v.includes("cua5") && <ellipse cx={cuaX(4)} cy={1000} rx={120} ry={300} fill="#FFD27A" opacity={0.12} />}
    </g>
  );
};

/* ---------- Cận hành lang: cửa phòng số 4 (hình lặp của tập) ---------- */
const Cua: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const sang = v.includes("sang"), bia = v.includes("bia");
  const kieu = v.includes("goMot") ? "mot" : v.includes("goBa") ? "ba" : v.includes("goLien") ? "lien" : "";
  const dx = nhipGo(f, kieu);
  const yeu = v.includes("yeu") ? 0.7 + Math.abs(Math.sin(f / 3.1)) * 0.2 * (((f * 7) % 23) < 15 ? 1 : 0.4) : 1;
  const toiKieu = sang ? "" : v.includes("sau") ? "sau" : v.includes("toi") ? "toi" : "vang";
  return (
    <g>
      <rect width={W} height={H} fill={TUONG} />
      {[[120, 300], [900, 520], [200, 1100]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={90 + i * 20} ry={50} fill="#C8BBA2" opacity={0.6} />)}
      <g {...S}>
        <rect x={-200} y={420} width={260} height={880} fill={CUA} />
        <rect x={1020} y={420} width={260} height={880} fill={toiKieu === "sau" ? "#F2D98A" : CUA} />
        {toiKieu === "sau" && <path d="M1020 420 L1000 440 L1000 1300 L1020 1300Z" fill="#6E4128" />}
        <Chu x={-20} y={380} s={70} c={SO} w={900}>3</Chu><Chu x={1060} y={380} s={70} c={SO} w={900}>5</Chu>
      </g>
      <g transform={`translate(${dx} 0)`} {...S} strokeWidth={5}>
        <rect x={300} y={420} width={480} height={880} fill={CUA} />
        <rect x={340} y={460} width={400} height={340} fill="none" stroke="#2E525B" strokeWidth={5} /><rect x={340} y={860} width={400} height={400} fill="none" stroke="#2E525B" strokeWidth={5} />
        <path d="M340 460 L740 800 M740 460 L340 800" stroke="#2E525B" strokeWidth={3} opacity={0.5} />
        <circle cx={720} cy={850} r={14} fill="#C9A04A" strokeWidth={3} />
        {!sang && <OKhoa x={742} y={870} s={1.05} />}
        {v.includes("bien") && <Bien x={540} y={600} s={1.3} />}
      </g>
      <Chu x={540} y={372} s={110} c={SO} w={900} r={-3}>4</Chu>
      <rect y={1300} width={W} height={620} fill="#C9BFAE" /><line x1={0} x2={W} y1={1300} y2={1300} stroke={LINE} strokeWidth={5} />
      <rect x={260} y={1300} width={560} height={40} fill="#B5AA98" {...S} strokeWidth={3} />
      {[0, 1, 2].map((i) => <line key={i} x1={0} x2={W} y1={1400 + i * i * 40 + i * 80} y2={1400 + i * i * 40 + i * 80} stroke="#B3A997" strokeWidth={4} />)}
      {v.includes("banh") && <BanhChung x={540} y={1320} s={0.8} />}
      <path d="M540 0 V130" stroke={LINE} strokeWidth={6} /><circle cx={540} cy={150} r={26} fill={toiKieu === "vang" ? "#FFE9A8" : "#D8D2C4"} {...S} strokeWidth={3} />
      {toiKieu === "vang" && <g><Toi o={0.5} /><ellipse cx={540} cy={420} rx={560} ry={560} fill="#FFD27A" opacity={0.26 * yeu} /><ellipse cx={540} cy={200} rx={260} ry={200} fill="#FFE9A8" opacity={0.3 * yeu} /></g>}
      {toiKieu === "toi" && <g><Toi o={0.66} /><rect width={W} height={H} fill="#3B5A9A" opacity={0.14} /><path d="M-100 0 L300 0 L900 1920 L500 1920Z" fill="#9AB6E8" opacity={0.07} /></g>}
      {toiKieu === "sau" && <g><Toi o={0.72} /><rect width={W} height={H} fill="#3B5A9A" opacity={0.12} /><path d="M1020 420 L1080 420 L1080 1300 L1020 1300Z" fill="#FFD27A" opacity={0.5} /><path d="M1020 1300 L1080 1300 L1080 1920 L700 1920Z" fill="#FFD27A" opacity={0.18} /></g>}
      {bia && (
        <g>
          <Nguoi x={920} y={1170} h={520} ao="#6B5A8E" toc="#B9B0A6" bun tayT={[-70, -290]} tayP={[20, -250]} buon />
          <Nguoi x={880} y={1170} h={300} ao="#F2D05A" toc="#1F1A24" tayT={[-20, -150]} tayP={[40, -150]} tre buon />
        </g>
      )}
    </g>
  );
};

/* ---------- Trong phòng số 4 ---------- */
const Phong: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), trong = v.includes("trong"), hom = v.includes("hom");
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill="#CFE0D8" />
      {[[160, 300], [820, 900], [500, 1100]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={110 + i * 20} ry={60} fill="#BFD0C8" opacity={0.7} />)}
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#A9A196" /><line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1320 + i * i * 22 + i * 60} y2={1320 + i * i * 22 + i * 60} stroke="#948C82" strokeWidth={4} />)}
      <g {...S}>
        <rect x={700} y={300} width={300} height={260} fill={dem ? "#1C2850" : "#BFE0EA"} />
        {dem && <circle cx={920} cy={370} r={34} fill="#F2E4B4" />}
        <path d="M775 300 V560 M850 300 V560 M925 300 V560" strokeWidth={6} />
      </g>
      {/* bệ bếp góc trái: chậu bát, nồi cơm nhỏ (chai nước rửa bát đặt front chaiRuaBatL@1100) */}
      <g {...S} strokeWidth={4}>
        <rect x={0} y={1100} width={360} height={200} fill="#9C9488" /><rect x={0} y={1090} width={360} height={20} fill="#B5ADA2" />
        <ellipse cx={250} cy={1086} rx={80} ry={22} fill="#B9C3C8" /><path d="M170 1086 Q250 1150 330 1086" fill="#9A9FA6" />
        {[-30, 0, 30].map((k) => <ellipse key={k} cx={250 + k} cy={1070 - Math.abs(k) / 3} rx={30} ry={8} fill="#F6F1E4" strokeWidth={2} />)}
        {!trong && <g><rect x={60} y={1010} width={90} height={80} rx={12} fill="#F2F0EA" /><rect x={70} y={996} width={70} height={18} rx={8} fill="#D8D2C4" /><circle cx={105} cy={1050} r={8} fill="#E0342C" strokeWidth={2} /></g>}
      </g>
      {!trong && !hom && (
        <g>
          <g {...S} strokeWidth={3}><path d="M420 470 h320" strokeWidth={5} stroke="#5A5560" />{[["#5C7FA6", 470], ["#8A8A90", 560], ["#F6F1E4", 650]].map(([c, x], i) => <path key={i} d={`M${(x as number) - 34} 476 h68 l10 150 h-88Z`} fill={c as string} transform={`translate(${Math.sin(f / 24 + i) * 2} 0)`} />)}</g>
          <Hom x={560} y={1250} s={0.8} />
          <g {...S} strokeWidth={3}><rect x={330} y={1150} width={300} height={100} fill="#D4B46E" transform="skewX(-14)" /></g>
          {v.includes("xe") && <XeDap x={860} y={1240} s={0.95} dan />}
        </g>
      )}
      {trong && <g><rect x={400} y={1130} width={320} height={130} fill="#B9C8C0" opacity={0.6} /><path d="M420 470 h320" stroke="#5A5560" strokeWidth={5} /><circle cx={580} cy={478} r={8} fill="none" stroke="#5A5560" strokeWidth={4} /></g>}
      {hom && <Hom x={540} y={1560} s={1.25} mo />}
      {dem && <Toi o={0.5} />}
    </g>
  );
};

/* ---------- Phòng bà Xuân (nhà chủ, đầu dãy) ---------- */
const Nha: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), man = v.includes("man"), cua = v.includes("cua");
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill="#E2D2B0" />
      {[[200, 340], [700, 1000]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={120} ry={60} fill="#D2C2A0" opacity={0.7} />)}
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#A8604A" /><line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1320 + i * i * 20 + i * 60} y2={1320 + i * i * 20 + i * 60} stroke="#8E4E3A" strokeWidth={4} />)}
      <g {...S} strokeWidth={3}>
        <rect x={420} y={520} width={240} height={30} fill="#8A5A3A" /><rect x={430} y={550} width={20} height={120} fill="#8A5A3A" /><rect x={630} y={550} width={20} height={120} fill="#8A5A3A" />
        <rect x={500} y={410} width={80} height={100} fill="#F2E6C6" /><rect x={512} y={422} width={56} height={70} fill="#9FB8C4" /><circle cx={540} cy={448} r={13} fill="#F3D7BE" strokeWidth={2} />
        <path d="M440 520 q-5 -40 22 -40 q27 0 22 40Z" fill="#B8322C" /><path d="M462 480 v-22 M452 486 v-18 M472 486 v-18" stroke="#7A2018" strokeWidth={3} />
        {[0, 1].map((i) => <path key={i} d={`M${456 + i * 10} 458 q${Math.sin(f / 16 + i) * 8} -40 ${Math.sin(f / 11 + i) * 12} -80`} stroke="#BBB" strokeWidth={3} fill="none" opacity={0.5} />)}
      </g>
      <g {...S}>
        <rect x={860} y={560} width={220} height={700} fill={cua ? (dem ? "#141B3A" : "#C9BFAE") : CUA} />
        {!cua && <><rect x={890} y={600} width={160} height={240} fill="none" stroke="#2E525B" strokeWidth={4} /><rect x={890} y={880} width={160} height={320} fill="none" stroke="#2E525B" strokeWidth={4} /><circle cx={1040} cy={930} r={8} fill="#C9A04A" strokeWidth={2} /></>}
        {cua && <g><rect x={900} y={700} width={110} height={360} fill={CUA_TOI} /><Chu x={955} y={680} s={40} c={SO} w={900}>4</Chu>{dem && <ellipse cx={955} cy={700} rx={120} ry={140} fill="#FFD27A" opacity={0.18} />}</g>}
        <path d="M860 560 L820 540 L820 1280 L860 1260Z" fill="#5A2A18" />
      </g>
      <g {...S}>
        <rect x={40} y={1180} width={560} height={70} rx={10} fill="#8A5A3A" />
        <rect x={56} y={1140} width={528} height={52} rx={14} fill="#F6F1E4" />
        <rect x={66} y={1092} width={160} height={60} rx={24} fill="#FFFFFF" />
        <rect x={60} y={1250} width={30} height={160} fill="#6E4128" /><rect x={550} y={1250} width={30} height={160} fill="#6E4128" />
      </g>
      {man && <g><rect x={30} y={560} width={590} height={20} fill="#6E4128" {...S} strokeWidth={3} /><path d={`M30 580 Q${320 + Math.sin(f / 30) * 10} 900 30 1400 L30 580Z M620 580 Q${330 - Math.sin(f / 30) * 10} 900 620 1400 L620 580Z`} fill="#EDE9DC" opacity={0.8} /><rect x={30} y={580} width={590} height={820} fill="#EDE9DC" opacity={0.25} /></g>}
      <g {...S}><rect x={700} y={1680} width={380} height={30} fill="#8A5A3A" /><rect x={730} y={1710} width={26} height={170} fill="#6E4128" /><rect x={1030} y={1710} width={26} height={170} fill="#6E4128" /></g>
      {dem && <Toi o={0.56} />}
      {dem && !cua && <ellipse cx={880} cy={1640} rx={260} ry={200} fill="#FFC56A" opacity={0.1} />}
    </g>
  );
};

/* ---------- Hiên nhà bà Xuân: mái tôn vá chằng, cột hiên, bàn học bé ---------- */
const Hien: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#E9DDC0" />
      <circle cx={880} cy={240} r={64} fill="#F5DC93" /><Cloud x={160} y={200} s={0.8} />
      <g {...S}>
        <path d="M-20 430 L1100 380 L1100 520 L-20 570Z" fill="#6F7C86" />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 80 - 10} ${432 - i * 3.6} L${i * 80 + 10} ${570 - i * 3.6}`} stroke="#5A6670" strokeWidth={3} />)}
        <rect x={180} y={440} width={160} height={70} fill="#A2633F" transform="rotate(-2.6 260 475)" /><rect x={560} y={420} width={110} height={60} fill="#8C5A3C" transform="rotate(-2.6 615 450)" /><rect x={820} y={400} width={140} height={64} fill="#B9AE98" transform="rotate(-2.6 890 432)" />
        <path d="M250 455 l40 30 M600 440 l30 24" stroke="#4A4A50" strokeWidth={6} />
        <rect x={0} y={560} width={W} height={720} fill="#D8CDB6" />
        <path d="M-20 560 L1100 520 L1100 580 L-20 620Z" fill="#B9AE98" />
        <rect x={120} y={580} width={44} height={700} fill="#8A5A3A" /><rect x={916} y={580} width={44} height={700} fill="#8A5A3A" />
        <rect x={440} y={720} width={200} height={560} fill={CUA} /><rect x={470} y={760} width={140} height={200} fill="none" stroke="#2E525B" strokeWidth={4} />
        <rect x={230} y={740} width={130} height={130} fill="#8DB8CE" /><path d="M230 805 h130 M295 740 v130" />
      </g>
      <rect y={FLOOR_Y} width={W} height={120} fill="#B5AA98" /><line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      <rect y={1380} width={W} height={540} fill="#B49074" /><line x1={0} x2={W} y1={1380} y2={1380} stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1440 + i * i * 30 + i * 50} y2={1440 + i * i * 30 + i * 50} stroke="#9C7A60" strokeWidth={4} />)}
      <g {...S} strokeWidth={3}><rect x={60} y={1200} width={260} height={24} fill="#D4B46E" /><rect x={80} y={1224} width={18} height={100} fill="#B8963C" /><rect x={280} y={1224} width={18} height={100} fill="#B8963C" /><rect x={120} y={1170} width={120} height={30} fill="#F6F1E4" transform="rotate(-6 180 1185)" /></g>
      <Cloud x={620 + Math.sin(f / 60) * 16} y={300} s={0.5} />
    </g>
  );
};

/* ---------- Bãi đồng nát ven đường ngoài xã ---------- */
const BaoTai: React.FC<{ x: number; y: number; s?: number; c?: string; rach?: boolean }> = ({ x, y, s = 1, c = "#B9A27A", rach }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <path d="M-150 0 Q-160 -170 -120 -200 Q0 -240 120 -200 Q160 -170 150 0Z" fill={c} />
    <path d="M-120 -200 Q0 -170 120 -200" fill="none" strokeWidth={3} opacity={0.6} />
    <path d="M-40 -230 Q0 -260 40 -230" fill="none" strokeWidth={6} />
    {rach && <g><path d="M-60 -150 L10 -40" stroke="#2B2233" strokeWidth={6} /><path d="M-70 -140 Q-20 -110 0 -50 Q-40 -60 -80 -120Z" fill="#5C7FA6" /><path d="M-30 -120 Q10 -100 10 -50 Q-20 -70 -40 -110Z" fill="#C86A6E" /></g>}
  </g>
);
const Bai: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), du = v.includes("du"), keo = v.includes("keo");
  const sang = du ? interpolate(f, [0, 40], [0, 1], { extrapolateRight: "clamp" }) : 0;
  return (
    <g>
      <defs>
        <radialGradient id="thueTro-du" cx="50%" cy="60%" r="50%"><stop offset="0%" stopColor="#F4EBCC" stopOpacity={0.5} /><stop offset="100%" stopColor="#F4EBCC" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={W} height={H} fill={dem ? "#121A36" : "#E2B88A"} />
      {dem ? <><Sao n={34} /><Trang x={220} y={300} r={70} /></> : <circle cx={220} cy={360} r={80} fill="#F2A65A" />}
      {!dem && <rect y={700} width={W} height={200} fill="#D9955E" opacity={0.5} />}
      <g {...S}>
        <rect x={0} y={780} width={W} height={320} fill={dem ? "#2C3448" : "#7E8A94"} />
        {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i * 72} 780 V1100`} stroke={dem ? "#222A3C" : "#5A6670"} strokeWidth={3} />)}
        <rect x={960} y={200} width={20} height={900} fill={dem ? "#1A2030" : "#4A4A50"} /><path d="M900 300 h140 M910 360 h120" strokeWidth={8} stroke={dem ? "#1A2030" : "#4A4A50"} />
      </g>
      <rect y={1100} width={W} height={820} fill={dem ? "#3A3A44" : "#A58A62"} /><line x1={0} x2={W} y1={1100} y2={1100} stroke={LINE} strokeWidth={5} />
      {[[120, 1500], [700, 1700], [900, 1380], [300, 1800]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={90 + i * 10} ry={24} fill={dem ? "#2E2E38" : "#8E7450"} opacity={0.7} />)}
      <g {...S} strokeWidth={3}>
        <rect x={80} y={1240} width={120} height={70} fill="#C9B48E" transform="rotate(-8 140 1275)" /><rect x={880} y={1600} width={100} height={60} fill="#C9B48E" transform="rotate(12 930 1630)" />
        <rect x={360} y={1860} width={30} height={60} rx={6} fill="#6FA3B8" /><rect x={760} y={1500} width={22} height={48} rx={6} fill="#E3B23C" transform="rotate(70 771 1524)" />
      </g>
      {[[160, 1160, 0.78], [420, 1150, 0.82], [690, 1160, 0.8], [950, 1150, 0.76], [290, 1000, 0.72], [560, 990, 0.74], [820, 1000, 0.7], [430, 850, 0.66], [690, 850, 0.64], [560, 720, 0.6]].map(([x, y, s], i) => <BaoTai key={i} x={x} y={y} s={s} c={["#B9A27A", "#A8946E", "#C4AE84", "#9E8A64"][i % 4]} />)}
      {v.includes("rach") && <><BaoTai x={200} y={1560} s={0.9} rach /><BaoTai x={880} y={1500} s={0.85} rach /><path d="M300 1520 q60 -40 120 -10 q60 20 100 -20" stroke="#5C7FA6" strokeWidth={14} fill="none" strokeLinecap="round" /></>}
      {keo && <g><BaoTai x={540} y={1760} s={1.1} c="#8E7A58" rach /><TuiDen x={520} y={1740} s={0.7} /></g>}
      {dem && <Toi o={0.42} />}
      {dem && <rect width={W} height={H} fill="#3B5A9A" opacity={0.1} />}
      {dem && v.includes("pin") && <path d={`M${840 + Math.sin(f / 20) * 10} 1700 L${300 + Math.sin(f / 14) * 40} 980 L${520 + Math.sin(f / 14) * 40} 940Z`} fill="#FFF4D8" opacity={0.14} />}
      {du && <ellipse cx={540} cy={1300} rx={330} ry={420} fill="url(#thueTro-du)" opacity={sang} />}
    </g>
  );
};

/* ---------- Bến xe đêm 28 Tết ---------- */
const Ben: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#1A2244" /><Sao n={20} />
      <g {...S}>
        <rect x={0} y={540} width={W} height={60} fill="#2E3A5C" /><rect x={0} y={600} width={W} height={560} fill="#3A4668" />
        {[80, 320, 560, 800].map((x) => <rect key={x} x={x} y={560} width={30} height={600} fill="#2A3452" />)}
        <rect x={120} y={700} width={880} height={420} rx={30} fill="#D9442E" />
        <rect x={150} y={730} width={820} height={160} rx={12} fill="#9FC4C9" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${300 + i * 150} 730 V890`} stroke="#5A7080" strokeWidth={4} />)}
        <rect x={120} y={900} width={880} height={40} fill="#B8322C" />
        <rect x={360} y={960} width={400} height={110} rx={10} fill="#F6F1E4" />
        <circle cx={260} cy={1130} r={56} fill="#2B2233" /><circle cx={860} cy={1130} r={56} fill="#2B2233" />
        <circle cx={160} cy={1060} r={22} fill="#FFE9A8" strokeWidth={3} /><circle cx={960} cy={1060} r={22} fill="#FFE9A8" strokeWidth={3} />
      </g>
      <Chu x={560} y={1036} s={54} c="#B8322C" w={900}>CHIÊM HÓA</Chu>
      <rect y={1160} width={W} height={760} fill="#4A4A54" /><line x1={0} x2={W} y1={1160} y2={1160} stroke={LINE} strokeWidth={5} />
      {[0, 1, 2].map((i) => <line key={i} x1={0} x2={W} y1={1260 + i * i * 40 + i * 90} y2={1260 + i * i * 40 + i * 90} stroke="#3A3A44" strokeWidth={4} />)}
      <path d="M60 180 V1160" stroke="#2A3452" strokeWidth={14} /><path d="M60 180 h90" stroke="#2A3452" strokeWidth={10} /><circle cx={160} cy={190} r={22} fill="#FFE9A8" />
      <ellipse cx={200} cy={520} rx={360} ry={420} fill="#FFE9A8" opacity={0.08} />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={160 + Math.sin(f / 20 + i) * 20} cy={1250 - ((f * 2 + i * 60) % 300)} rx={6} ry={4} fill="#E7A6B4" opacity={0.5} />)}
      <ellipse cx={560} cy={1500} rx={520} ry={140} fill="#FFE9A8" opacity={0.08} />
    </g>
  );
};

/* ---------- Nhà sàn ven suối Chiêm Hóa, sáng 29 Tết ---------- */
const NhaSan: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#DCE8E6" />
      <path d="M0 520 Q200 300 420 480 Q600 360 800 500 Q950 400 1080 520 V800 H0Z" fill="#8FAE9A" /><path d="M0 640 Q300 520 600 640 Q850 560 1080 660 V900 H0Z" fill="#6E9A7E" />
      <Cloud x={700 + Math.sin(f / 60) * 20} y={260} s={0.8} color="#F2F4F6" /><Cloud x={120} y={360} s={0.6} color="#F2F4F6" />
      <g {...S}>
        <path d="M60 560 L540 300 L1020 560 L980 600 L100 600Z" fill="#7A5A3A" />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${120 + i * 100} 600 L${540 - (420 - i * 100) * 0.42} 340`} stroke="#5E4328" strokeWidth={3} />)}
        <rect x={120} y={600} width={840} height={400} fill="#A8865A" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <path key={i} d={`M${140 + i * 84} 600 V1000`} stroke="#8E6E44" strokeWidth={3} />)}
        <rect x={430} y={700} width={220} height={300} fill="#3A2218" />
        <rect x={100} y={1000} width={880} height={50} fill="#7A5A3A" />
        {[160, 400, 680, 920].map((x) => <rect key={x} x={x} y={1050} width={34} height={400} fill="#6E4128" />)}
        <path d="M980 1050 L1080 1440 M940 1050 L1040 1440" strokeWidth={14} stroke="#8A5A3A" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${950 + i * 7} ${1080 + i * 64} h80`} strokeWidth={10} stroke="#B98550" />)}
      </g>
      <rect y={1440} width={W} height={480} fill="#A58A62" /><line x1={0} x2={W} y1={1440} y2={1440} stroke={LINE} strokeWidth={5} />
      <path d="M0 1700 Q300 1660 540 1720 T1080 1700 V1920 H0Z" fill="#6FA3B8" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${(i * 211) % 900} ${1760 + i * 22} q40 -10 80 0`} stroke="#D6EAF0" strokeWidth={4} fill="none" transform={`translate(${Math.sin(f / 26 + i) * 14} 0)`} />)}
      {[[260, 1300], [700, 1250]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y + 140} V${y}`} stroke="#4E7A3A" strokeWidth={8} />{[0, 1, 2].map((k) => <path key={k} d={`M${x} ${y + k * 40} q${30 + Math.sin(f / 24 + k) * 6} -50 80 -30`} stroke="#5E8A44" strokeWidth={7} fill="none" />)}</g>)}
      {v.includes("ao") && <AoLen x={330} y={930} s={0.62} r={-8} />}
      <ellipse cx={540} cy={1100} rx={400} ry={100} fill="#F8E3A0" opacity={0.08} />
    </g>
  );
};

/* ---------- Cận đồ vật ---------- */
const BanTay: React.FC<{ x: number; y: number; r?: number; ao: string; da: string }> = ({ x, y, r = 0, ao, da }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} {...S} strokeWidth={4}>
    <path d="M-80 120 L-100 620 H100 L80 120Z" fill={ao} /><rect x={-92} y={96} width={184} height={50} rx={20} fill={ao} />
    <path d="M-64 110 Q-86 20 -60 -20 Q0 -50 60 -20 Q86 20 64 110Z" fill={da} />
    {[-42, -14, 14, 42].map((k, j) => <rect key={k} x={k - 15} y={-66 - (j % 3) * 8} width={30} height={76} rx={15} fill={da} />)}
  </g>
);
const VAT: Record<string, React.FC> = {
  can: () => {
    const f = useCurrentFrame();
    const d = interpolate(f, [10, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g>
        <rect width={W} height={H} fill="#5A4A40" /><rect y={1180} width={W} height={740} fill="#8E7A66" /><line x1={0} x2={W} y1={1180} y2={1180} stroke={LINE} strokeWidth={6} />
        <ellipse cx={540} cy={900} rx={520} ry={600} fill="#E9C98A" opacity={0.12} />
        <Hom x={260} y={1260} s={1.0} mo tui={false} />
        <CanBan x={760} y={1300} s={2.1} />
        <g transform={`translate(${-80 + d * 420} ${-120 + Math.sin(d * Math.PI) * -260 + (1 - d) * 300}) rotate(${d * 30})`}><TuiDen x={280} y={1180} s={0.9} /></g>
      </g>
    );
  },
  tui: () => (
    <g>
      <rect width={W} height={H} fill="#121A36" /><rect y={1300} width={W} height={620} fill="#2E2E38" /><line x1={0} x2={W} y1={1300} y2={1300} stroke={LINE} strokeWidth={6} />
      <ellipse cx={540} cy={1000} rx={560} ry={640} fill="#FFF4D8" opacity={0.1} />
      <g transform="translate(540 1480) scale(2.1)" {...S} strokeWidth={3}>
        <path d="M-200 0 Q-210 -200 -150 -240 Q0 -290 150 -240 Q210 -200 200 0Z" fill="#8E7A58" />
        <path d="M-110 -230 L40 -60" stroke="#2B2233" strokeWidth={5} />
        <path d="M-130 -220 Q-40 -200 30 -70 Q-60 -90 -150 -170Z" fill="#C86A6E" /><path d="M-60 -220 Q20 -180 40 -80 Q0 -120 -50 -190Z" fill="#E8DCC0" />
        {[-90, -40].map((k) => <circle key={k} cx={k} cy={-150} r={9} fill="#F0D8CE" strokeWidth={2} />)}
      </g>
      <TuiDen x={520} y={1200} s={1.5} />
      <path d="M700 1900 L180 700 L520 640Z" fill="#FFF4D8" opacity={0.16} />
    </g>
  ),
  mo: () => (
    <g>
      <rect width={W} height={H} fill="#121A36" /><rect y={1500} width={W} height={420} fill="#2E2E38" />
      <path d="M100 1500 Q80 900 300 760 Q540 640 820 760 Q1020 900 980 1500Z" fill="#8E7A58" {...S} />
      <path d="M160 1460 Q160 1000 380 880 Q540 820 700 880 Q920 1000 920 1460Z" fill="#1E1C22" {...S} strokeWidth={4} />
      <ellipse cx={540} cy={1100} rx={520} ry={600} fill="#FFF4D8" opacity={0.14} />
      <AoLen x={520} y={1040} s={1.55} r={-6} />
      <HopThuoc x={300} y={1370} s={1.0} r={-14} /><HopThuoc x={470} y={1420} s={1.0} r={8} c="#D96A3E" />
      <XapTien x={760} y={1380} s={1.0} r={12} />
      <path d="M760 1900 L160 760 L500 700Z" fill="#FFF4D8" opacity={0.12} />
    </g>
  ),
  ao: () => (
    <g>
      <rect width={W} height={H} fill="#121A36" /><Sao n={18} /><Trang x={220} y={300} r={70} />
      <rect y={1100} width={W} height={820} fill="#3A3A44" /><line x1={0} x2={W} y1={1100} y2={1100} stroke={LINE} strokeWidth={5} />
      {[[200, 1000, 0.7], [560, 980, 0.72], [900, 1000, 0.68]].map(([x, y, s], i) => <BaoTai key={i} x={x} y={y} s={s} c="#6E6250" />)}
      <AoLen x={540} y={1080} s={1.6} r={4} />
      <BanTay x={300} y={1560} r={-14} ao="#6B5A8E" da="#E8C6A8" /><BanTay x={790} y={1560} r={14} ao="#6B5A8E" da="#E8C6A8" />
      <Toi o={0.2} />
    </g>
  ),
  phongBi: () => {
    const f = useCurrentFrame();
    const d = interpolate(f, [20, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g>
        <rect width={W} height={H} fill="#E9DDC0" /><rect y={1300} width={W} height={620} fill="#B5AA98" /><line x1={0} x2={W} y1={1300} y2={1300} stroke={LINE} strokeWidth={5} />
        <BanTay x={300} y={1120} r={16} ao="#6B5A8E" da="#E8C6A8" />
        <g transform={`translate(${720 - d * 220} ${1060 + d * 80}) rotate(${-10 + d * 14})`}>
          <BanTay x={0} y={0} ao="#5C7FA6" da="#F2D3B8" />
          <g transform="translate(0 -30) rotate(-8)" {...S} strokeWidth={4}><rect x={-150} y={-90} width={300} height={180} fill="#F6F1E4" /><path d="M-150 -90 L0 20 L150 -90" fill="none" strokeWidth={3} /></g>
        </g>
      </g>
    );
  },
};

const BG: React.FC<{ variant?: string; kind: string }> = ({ variant = "", kind }) => {
  const v = variant.split(/\s+/).filter(Boolean);
  switch (kind) {
    case "day": return <Day v={v} />;
    case "cua": return <Cua v={v} />;
    case "phong": return <Phong v={v} />;
    case "nha": return <Nha v={v} />;
    case "hien": return <Hien />;
    case "bai": return <Bai v={v} />;
    case "ben": return <Ben />;
    case "san": return <NhaSan v={v} />;
    case "vat": { const O = VAT[v[0]]; if (!O) throw new Error("thueTroVat: " + variant); return <O />; }
    default: throw new Error("thueTro: " + kind);
  }
};

export const CANH: Record<string, BgTap> = {
  thueTroDay: {
    label: "Dãy trọ sáu phòng cấp bốn ở Yên Phong nhìn từ sân: mái tôn vá, tường vôi vàng, sáu cửa xanh đánh số (tâm cửa phòng n ở x≈(90+180(n−1))/1080, cửa 4 x≈0.58), dây phơi góc trái, hành lang y 1180–1280, sân gạch (người đứng y≈1660 cỡ 560–640)",
    variants: { dem: "đêm, đèn hành lang vàng mỗi cửa", trang: "đêm trăng lạnh, đèn tắt", sang: "sáng sớm, trời xám hồng", khoa: "phòng 4 khóa ngoài", mo: "cửa phòng 4 mở, trong tối", cua5: "cửa phòng 5 mở, sáng đèn (bà Mến)", bien: "biển CHO THUÊ ở phòng 1, 2, 4", can: "cân đồng nát + hòm quần áo + chăn trước cửa 4 (chiều 23)", canXe: "cân + xe đạp dán dở + xoong chậu trước cửa 4 (sáng 24)", xeTang: "xe 16 chỗ trắng quấn khăn trắng đỗ góc sân phải (đưa cậu về quê)", dot: "đống giấy tờ, ảnh cháy giữa sân (x≈0.5 y≈1560)", vali: "vali tím ở cửa phòng 4", banh: "bánh chưng nhỏ ở bậc cửa phòng 4" },
    render: (variant) => <BG variant={variant} kind="day" />,
  },
  thueTroCua: {
    label: "CẬN hành lang trọ: cửa phòng số 4 sơn xanh giữa khung (x 300–780, y 420–1300), số 4 sơn nâu, ổ khóa, mép cửa 3 và 5 hai bên, bóng đèn hành lang trên đầu. Hình lặp của tập, mỗi lần một ánh sáng. Người đứng sát cửa x≈0.2 hay 0.85 y≈1660 cỡ 560–620",
    variants: { vang: "đèn hành lang vàng (mặc định đêm)", yeu: "(vang) đèn chập chờn", toi: "đèn tắt, trăng xanh lạnh", sau: "khuya nhất: tối sâu, cửa phòng 5 bên phải mở sáng đèn (bà Mến ra)", sang: "ban ngày, không khóa", goMot: "cửa rung một tiếng gõ (khung 12)", goBa: "ba tiếng gõ cách nhau (khung 12, 54, 96)", goLien: "gõ đều không ngừng", bien: "biển CHO THUÊ treo trên cửa", banh: "bánh chưng ở bậc cửa", bia: "ảnh bìa: bà Xuân ôm bé Sò đứng góc phải thấp (bo duoi)" },
    render: (variant) => <BG variant={variant} kind="cua" />,
  },
  thueTroPhong: {
    label: "Trong phòng số 4: tường vôi xanh nhạt, cửa sổ chấn song phải, bệ bếp góc trái có chậu bát + nồi cơm nhỏ (chai nước rửa bát: front chaiRuaBatL@1100). Người ngồi sit x≈0.5 y≈1660 cỡ 600",
    variants: { xe: "(đồ đầy) xe đạp dán dở bên phải x≈0.8", trong: "phòng trống: chỉ còn chậu bát, vết hòm trên nền, móc treo không", hom: "hòm gỗ mở to phía trước x≈0.5 y≈1560: chăn hoa đỏ, túi nilon đen ở đáy (tất len: front tatLenL@1760)", dem: "đêm" },
    render: (variant) => <BG variant={variant} kind="phong" />,
  },
  thueTroNha: {
    label: "Phòng bà Xuân (nhà chủ đầu dãy): giường trái (ngồi trên giường: sit x≈0.3 y≈1250 cỡ 520; nằm: lie x≈0.3 y≈1100), ban thờ treo nhỏ giữa, cửa ra hành lang phải x≈0.9, bàn nước thấp góc phải (ấm chén: front amChen@1700)",
    variants: { dem: "đêm, đèn ngủ ấm góc phải", man: "màn trắng buông quanh giường", cua: "cửa phải mở nhìn ra hành lang, thấy cửa phòng 4 xa" },
    render: (variant) => <BG variant={variant} kind="nha" />,
  },
  thueTroHien: { label: "Hiên nhà bà Xuân ban ngày: mái tôn vá chằng ba miếng (thợ chỉ lên mái: point x≈0.7), cột hiên, cửa xanh giữa, bàn học bé Sò góc trái (bé ngồi sit x≈0.18 y≈1620 cỡ 380)", render: (variant) => <BG variant={variant} kind="hien" /> },
  thueTroBai: {
    label: "Bãi đồng nát ven đường ngoài xã: hàng rào tôn, cột điện, núi bao tải chất cao giữa khung (y 700–1160), nền đất rác. Người đứng x≈0.2/0.8 y≈1660 cỡ 600; cậu Dư hiện giữa bãi trên đống bao: duHon x≈0.5 y≈1360 cỡ 460 point",
    variants: { chieu: "chiều muộn nắng cam (mặc định)", dem: "đêm trăng sao, lạnh", pin: "(dem) vệt đèn pin quét lên đống bao", rach: "hai bao đã kéo xuống rạch, quần áo lạ tung ra", du: "CẢNH THIÊNG: quầng sáng trắng nhẹ hiện dần ở giữa bãi (đặt actor duHon ở đó)", keo: "bao dưới cùng kéo ra phía trước, rạch, lộ túi nilon đen (x≈0.5 y≈1760)" },
    render: (variant) => <BG variant={variant} kind="bai" />,
  },
  thueTroBen: { label: "Bến xe đêm 28 Tết: xe khách đỏ biển CHIÊM HÓA, đèn cao áp trái, cánh đào bay. Người đứng y≈1660 cỡ 600 (bà ôm túi: prop tui)", render: (variant) => <BG variant={variant} kind="ben" /> },
  thueTroSan: { label: "Nhà sàn ven suối Chiêm Hóa, sáng 29 Tết: mái lá, sàn gỗ y≈1000 (bà Pằng ngồi ở cửa: sit x≈0.5 y≈1010 cỡ 480), cầu thang phải, suối dưới (bà Xuân quỳ ở bậc: kneel x≈0.84 y≈1660)", variants: { ao: "áo len nâu đặt trên sàn cạnh bà Pằng (x≈330 y≈930)" }, render: (variant) => <BG variant={variant} kind="san" /> },
  thueTroVat: {
    label: "Cận đồ vật của tập (không cần diễn viên)",
    variants: { can: "hồi tưởng: hòm mở, cái cân đồng nát, túi nilon đen bay lên cân (tự chuyển động ~2 giây)", tui: "đêm, đèn pin: bao tải rạch, giữa đống chăn là túi nilon đen buộc kín", mo: "túi mở trên bao tải: áo len nâu còn nhãn giấy, hai hộp thuốc bổ, xấp tiền buộc dây chun", ao: "hai bàn tay già (áo tím than) cầm cái áo len nâu, núi bao tải đêm sau lưng", phongBi: "hiên ngày: tay Dư (áo xanh xưởng) đưa phong bì trắng rồi rụt lại, tay bà Xuân chìa ra (tự chuyển động ~1 giây)" },
    render: (variant) => <BG variant={variant} kind="vat" />,
  },
};
