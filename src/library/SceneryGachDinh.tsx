import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Gạch đình" (nhân quả báo ứng · đề F): một làng lúa ở Vũ Thư, Thái Bình, 1972 → 2004 → nay.
 * Đình làng (làm kho 1972, dỡ, dựng lại 2004, xong), bãi gạch cột đêm mưa, bếp rạ có hai cột lim sơn son,
 * ngõ nhà nhìn vào (khói bếp sà xuống bò ra ngõ / bay thẳng), chuồng lợn xây gạch vồ, nền đình cũ, và các cận cảnh.
 * Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ, bảng màu riêng. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

const SON = "#A8362C"; // sơn son mới
const SON_BAC = "#8E4A3C"; // sơn son đã bạc
const LIM = "#5A3422";
const GACH = "#B4553A"; // gạch vồ đỏ
const NGOI = "#8A4A32";

/* ---------- Mảnh dùng chung ---------- */
const Mua: React.FC<{ k?: number }> = ({ k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.45 * k}>
      {Array.from({ length: 90 }).map((_, i) => {
        const x = (i * 137 + f * 9) % 1240 - 80;
        const y = (i * 263 + f * 46) % 2100 - 120;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 70} stroke="#C8D4E8" strokeWidth={3} />;
      })}
    </g>
  );
};

/** Cây cột lim đứng: (x, y0) đỉnh → y1 chân. son = màu sơn; mong = vẽ lỗ mộng gần đỉnh; xem = cháy xém */
const Cot: React.FC<{ x: number; y0: number; y1: number; w?: number; son?: string; mong?: boolean; xem?: boolean }> = ({ x, y0, y1, w = 70, son = SON_BAC, mong, xem }) => (
  <g>
    <defs>
      <linearGradient id={`cot${Math.round(x)}${Math.round(w)}`} x1="0" x2="1">
        <stop offset="0%" stopColor="#000" stopOpacity={0.35} />
        <stop offset="35%" stopColor="#FFF" stopOpacity={0.12} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.45} />
      </linearGradient>
    </defs>
    <rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill={xem ? "#2A1E18" : son} stroke={LINE} strokeWidth={5} />
    {xem && Array.from({ length: 7 }).map((_, i) => <rect key={i} x={x - w / 2 + 6 + (i % 3) * (w / 4)} y={y0 + 60 + i * ((y1 - y0) / 8)} width={w / 5} height={(y1 - y0) / 14} fill={son} opacity={0.55} />)}
    {!xem && Array.from({ length: 5 }).map((_, i) => <line key={i} x1={x - w / 2 + 10 + i * (w / 5)} y1={y0 + 20} x2={x - w / 2 + 6 + i * (w / 5)} y2={y1 - 10} stroke="#000" strokeWidth={2} opacity={0.12} />)}
    <rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill={`url(#cot${Math.round(x)}${Math.round(w)})`} />
    {mong && (
      <g>
        <rect x={x - w * 0.18} y={y0 + 40} width={w * 0.36} height={70} fill="#1A100C" stroke={LINE} strokeWidth={3} />
        <rect x={x - w / 2 - 2} y={y0 + 150} width={w * 0.3} height={44} fill="#1A100C" />
      </g>
    )}
  </g>
);

/** Đống gạch vồ đỏ to bản xếp chồng */
const DongGach: React.FC<{ x: number; y: number; n?: number; s?: number; reu?: boolean }> = ({ x, y, n = 4, s = 1, reu }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, r) =>
      Array.from({ length: n - r }).map((__, c) => (
        <g key={`${r}-${c}`}>
          <rect x={-((n - r) * 70) / 2 + c * 70} y={-r * 34 - 34} width={68} height={32} fill={(r + c) % 3 ? GACH : "#A24A32"} stroke={LINE} strokeWidth={2.5} />
          {reu && (r + c) % 2 === 0 && <ellipse cx={-((n - r) * 70) / 2 + c * 70 + 30} cy={-r * 34 - 30} rx={22} ry={8} fill="#5E7A3A" opacity={0.7} />}
        </g>
      )),
    )}
  </g>
);

/** Khói bếp: sa = khói sà xuống chảy dọc mặt đất theo đường pts; ngược lại bay thẳng lên */
const KhoiBep: React.FC<{ x: number; y: number; sa?: boolean; pts?: [number, number][]; k?: number }> = ({ x, y, sa, pts = [], k = 1 }) => {
  const f = useCurrentFrame();
  if (!sa) {
    return (
      <g opacity={0.7 * k}>
        {Array.from({ length: 14 }).map((_, i) => {
          const t = ((f * 0.9 + i * 40) % 560) / 560;
          return <ellipse key={i} cx={x + Math.sin(f / 30 + i) * 10 * t} cy={y - t * 760} rx={26 + t * 70} ry={22 + t * 40} fill="#E8E6E0" opacity={(1 - t) * 0.6} />;
        })}
      </g>
    );
  }
  // nối các đoạn: (x,y) → pts…
  const path: [number, number][] = [[x, y], ...pts];
  const seg = path.slice(1).map((p, i) => ({ a: path[i], b: p, len: Math.hypot(p[0] - path[i][0], p[1] - path[i][1]) }));
  const total = seg.reduce((s, q) => s + q.len, 0);
  const at = (d: number): [number, number] => {
    let r = d;
    for (const q of seg) {
      if (r <= q.len) return [q.a[0] + ((q.b[0] - q.a[0]) * r) / q.len, q.a[1] + ((q.b[1] - q.a[1]) * r) / q.len];
      r -= q.len;
    }
    return path[path.length - 1];
  };
  return (
    <g opacity={0.8 * k}>
      {Array.from({ length: 48 }).map((_, i) => {
        const d = ((f * 3.2 + i * (total / 48)) % total);
        const t = d / total;
        const [px, py] = at(d);
        return <ellipse key={i} cx={px + Math.sin(f / 20 + i) * 12} cy={py - 18 + Math.cos(f / 25 + i) * 6} rx={90 + t * 70} ry={30 + t * 14} fill="#E4E2DC" opacity={0.6 * (1 - t * 0.5)} />;
      })}
    </g>
  );
};

/** Trời theo giờ */
const Troi: React.FC<{ kind: "day" | "dusk" | "night" | "rain" | "dawn"; y1?: number }> = ({ kind, y1 = 1000 }) => {
  const C = { day: ["#9CC4DC", "#E8EEDC"], dusk: ["#5A5A8A", "#F0A868"], night: ["#0E1428", "#2A3458"], rain: ["#2A3040", "#5A6270"], dawn: ["#7A8AA8", "#E8D8C0"] }[kind];
  const id = `troigd${kind}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C[0]} />
          <stop offset="100%" stopColor={C[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={y1} fill={`url(#${id})`} />
    </g>
  );
};

/** Lũy tre in bóng xa */
const LuyTre: React.FC<{ y: number; c: string; seed?: number }> = ({ y, c, seed = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 16 }).map((_, i) => {
        const x = (i * 83 + seed * 31) % 1160 - 40;
        const h = 220 + ((i * 47 + seed) % 120);
        const sw = Math.sin(f / 40 + i) * 8;
        return (
          <g key={i}>
            <path d={`M${x} ${y} Q${x + 10 + sw} ${y - h * 0.6} ${x + 40 + sw * 2} ${y - h}`} stroke={c} strokeWidth={6} fill="none" />
            <ellipse cx={x + 30 + sw * 2} cy={y - h + 20} rx={80} ry={60} fill={c} />
            <ellipse cx={x - 20 + sw} cy={y - h * 0.6} rx={70} ry={50} fill={c} />
          </g>
        );
      })}
      <rect x={0} y={y - 40} width={W} height={60} fill={c} />
    </g>
  );
};

/** Ngói mũi hài: dải ngói lợp từ y0 đến y1 trên khoảng x0–x1 */
const MaiNgoi: React.FC<{ x0: number; x1: number; y0: number; y1: number; c?: string; holes?: [number, number, number][] }> = ({ x0, x1, y0, y1, c = NGOI, holes = [] }) => (
  <g>
    <path d={`M${x0 - 80} ${y1} Q${x0 - 120} ${y1 - 40} ${x0 - 150} ${y1 - 90} L${x0 + 40} ${y0} L${x1 - 40} ${y0} L${x1 + 150} ${y1 - 90} Q${x1 + 120} ${y1 - 40} ${x1 + 80} ${y1}Z`} fill={c} stroke={LINE} strokeWidth={6} />
    {Array.from({ length: Math.floor((y1 - y0) / 26) }).map((_, r) => (
      <path key={r} d={Array.from({ length: Math.floor((x1 - x0 + 200) / 36) }).map((__, i) => `M${x0 - 100 + i * 36} ${y0 + 20 + r * 26} q18 14 36 0`).join(" ")} stroke="#5E2E1E" strokeWidth={2.5} fill="none" opacity={0.7} />
    ))}
    {holes.map(([hx, hy, hr], i) => (
      <g key={i}>
        <ellipse cx={hx} cy={hy} rx={hr} ry={hr * 0.45} fill="#1A120E" />
        {[-1, 0, 1].map((k) => <line key={k} x1={hx - hr * 0.8} y1={hy + k * hr * 0.15} x2={hx + hr * 0.8} y2={hy + k * hr * 0.15 + 6} stroke="#4A2E1E" strokeWidth={6} />)}
      </g>
    ))}
    {/* bờ nóc và hai đao cong */}
    <rect x={x0 + 30} y={y0 - 22} width={x1 - x0 - 60} height={26} fill="#6A3424" stroke={LINE} strokeWidth={4} />
    {[x0 - 150, x1 + 150].map((dx, i) => <path key={i} d={`M${dx} ${y1 - 90} q${i ? 30 : -30} -50 ${i ? 10 : -10} -110`} stroke="#6A3424" strokeWidth={16} fill="none" strokeLinecap="round" />)}
  </g>
);

/** Cờ ngũ hành trên cán tre */
const CoNguHanh: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const cs = ["#2A5AA8", "#E8E8E0", "#D8B030", "#C8302A", "#3A8A4A"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1={0} y1={0} x2={0} y2={-520} stroke="#B8A060" strokeWidth={10} />
      {cs.map((c, i) => (
        <path key={i} d={`M0 ${-500 + i * 34} Q${80 + Math.sin(f / 12 + i) * 14} ${-510 + i * 34} 160 ${-500 + i * 34 + Math.sin(f / 10 + i) * 8} L160 ${-466 + i * 34} Q80 ${-476 + i * 34} 0 ${-466 + i * 34}Z`} fill={c} stroke={LINE} strokeWidth={2} />
      ))}
      <path d={`M0 -330 L160 ${-330 + Math.sin(f / 10) * 8} L140 -300 L0 -312Z`} fill="#C8302A" opacity={0.0} />
    </g>
  );
};

/** Đèn bão (đặt trên đất / treo) */
const DenBao: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-26 0 L26 0 L20 -14 L-20 -14Z" fill="#6A5A40" stroke={LINE} strokeWidth={3} />
    <ellipse cx={0} cy={-46} rx={24} ry={32} fill="#FFE6A0" stroke={LINE} strokeWidth={3} opacity={0.95} />
    <ellipse cx={0} cy={-46} rx={8} ry={14} fill="#FF9A3A" />
    <path d="M-22 -78 L22 -78 L12 -94 L-12 -94Z" fill="#6A5A40" stroke={LINE} strokeWidth={3} />
    <path d="M-14 -94 Q0 -124 14 -94" stroke={LINE} strokeWidth={4} fill="none" />
  </g>
);

/* ---------- ĐÌNH LÀNG nhìn từ sân: mái ngói mũi hài hai đao cong, hàng cột, cửa bức bàn, bậc đá, sân gạch
 * (đứng sân: y≈1720 size 560; bên trái/phải sân: x≈0.2/0.8)
 * variants: kho (1972: làm kho thóc, mái sụt một góc, bao thóc trong cửa, loa trên cây tre)
 *           do (đang dỡ: một nửa mái trơ rui, ngói chồng dưới sân, thang tre, đống gạch vồ)
 *           dung (2004: khung gỗ mới dựng chưa lợp, giàn giáo tre, cờ ngũ hành ở cổng, công nông, gạch trả xếp đống)
 *           le (2004: như dung + ban thờ tạm, mâm lễ, khói hương, chiếu)
 *           xong (nay: đình mới hoàn chỉnh, hai cột gian bên tả sơn son nổi rõ, đèn lồng)
 *           rain · dusk (thời tiết, giờ) ---------- */
export const DinhLang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const kho = has("kho"), doo = has("do"), dung = has("dung") || has("le"), le = has("le"), xong = has("xong");
  const sky = has("rain") ? "rain" : has("dusk") ? "dusk" : "day";
  const son = xong ? SON : dung ? "#B8885A" : SON_BAC; // 2004: cột gỗ mới chưa sơn (trừ hai cột trả về)
  const cotX = [170, 330, 460, 620, 750, 910];
  return (
    <g>
      <Troi kind={sky} y1={1100} />
      {sky === "dusk" && <circle cx={860} cy={420} r={70} fill="#FFE0A0" opacity={0.8} />}
      <LuyTre y={900} c={sky === "rain" ? "#2E3A34" : "#4E6A44"} seed={2} />
      {/* cây đa trái */}
      <g>
        <rect x={-40} y={420} width={120} height={700} fill="#4A3A2C" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={40 + Math.sin(i * 2) * 120} cy={360 + i * 70} rx={220} ry={120} fill={i % 2 ? "#3E5E3A" : "#4A6E42"} />)}
        {[0, 1, 2, 3].map((i) => <line key={i} x1={20 + i * 30} y1={560} x2={10 + i * 34 + Math.sin(f / 40 + i) * 4} y2={900 + i * 20} stroke="#5A4A3A" strokeWidth={3} />)}
      </g>
      {/* thân đình */}
      {!dung && <rect x={140} y={900} width={800} height={460} fill={kho || doo ? "#8A7E6A" : "#C8B48A"} stroke={LINE} strokeWidth={6} />}
      {kho && Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={200 + i * 130} cy={960 + (i % 3) * 110} rx={60} ry={30} fill="#6A5E4C" opacity={0.5} />)}
      {/* cửa bức bàn: tối, trong kho thì thấy bao tải */}
      {!dung &&
        [250, 400, 540, 680, 830].map((x, i) => (
          <g key={x}>
            <rect x={x - 55} y={1000} width={110} height={340} fill={xong ? "#3A1E14" : "#2A201A"} stroke={LINE} strokeWidth={4} />
            {kho && (i === 1 || i === 2 || i === 3) && [0, 1, 2].map((k) => <ellipse key={k} cx={x - 20 + k * 22} cy={1300 - k * 40} rx={40} ry={34} fill="#C8B48A" stroke={LINE} strokeWidth={3} />)}
            {xong && <rect x={x - 45} y={1010} width={90} height={320} fill="none" stroke="#C8A040" strokeWidth={3} />}
          </g>
        ))}
      {/* cột hiên */}
      {(!dung || true) &&
        cotX.map((x, i) => (
          <Cot key={x} x={x} y0={dung ? 640 : 880} y1={1380} w={dung ? 50 : 56} son={dung && (i === 0 || i === 1) ? SON_BAC : xong && (i === 0 || i === 1) ? "#C0302A" : son} />
        ))}
      {/* khung xà khi đang dựng */}
      {dung && (
        <g>
          {[640, 760].map((y) => <rect key={y} x={120} y={y} width={840} height={30} fill="#B8885A" stroke={LINE} strokeWidth={4} />)}
          {[300, 540, 780].map((x) => <path key={x} d={`M${x - 160} 640 L${x} 480 L${x + 160} 640`} stroke="#B8885A" strokeWidth={22} fill="none" strokeLinejoin="round" />)}
          {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={120 + i * 74} y1={500 + Math.abs(i - 5.5) * 24} x2={120 + i * 74} y2={640} stroke="#9A7048" strokeWidth={8} />)}
          {/* giàn giáo tre */}
          {[90, 990].map((x) => (
            <g key={x}>
              {[0, 60].map((d) => <line key={d} x1={x + d - 30} y1={420} x2={x + d - 30} y2={1400} stroke="#C8B070" strokeWidth={9} />)}
              {Array.from({ length: 8 }).map((_, k) => <line key={k} x1={x - 50} y1={480 + k * 120} x2={x + 50} y2={480 + k * 120} stroke="#C8B070" strokeWidth={7} />)}
              {Array.from({ length: 4 }).map((_, k) => <line key={`c${k}`} x1={x - 30} y1={480 + k * 240} x2={x + 30} y2={600 + k * 240} stroke="#B8A060" strokeWidth={5} />)}
            </g>
          ))}
          {/* tấm bạt che */}
          <path d={`M180 470 Q540 ${430 + Math.sin(f / 20) * 6} 900 470 L900 500 Q540 470 180 500Z`} fill="#3A6A8A" opacity={0.7} />
        </g>
      )}
      {/* mái */}
      {!dung && (
        <g>
          <MaiNgoi x0={180} x1={900} y0={600} y1={900} c={xong ? "#9A4A30" : NGOI} holes={kho ? [[780, 760, 90]] : []} />
          {doo && (
            <g>
              {/* nửa phải trơ rui mè */}
              <path d="M560 600 L860 600 L1050 810 L1000 900 L560 900Z" fill={sky === "rain" ? "#3A4048" : "#BCD0DC"} />
              {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={580 + i * 50} y1={600} x2={580 + i * 58} y2={900} stroke="#5A3A26" strokeWidth={10} />)}
              {[660, 740, 820].map((y) => <line key={y} x1={560} y1={y} x2={560 + (y - 600) * 1.6 + 300} y2={y} stroke="#5A3A26" strokeWidth={6} />)}
              {/* thang tre */}
              <g transform="rotate(-14 900 1400)">
                {[870, 940].map((x) => <line key={x} x1={x} y1={700} x2={x} y2={1420} stroke="#C8B070" strokeWidth={8} />)}
                {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={870} y1={740 + i * 76} x2={940} y2={740 + i * 76} stroke="#C8B070" strokeWidth={6} />)}
              </g>
            </g>
          )}
        </g>
      )}
      {xong && (
        <g>
          {[300, 780].map((x, i) => (
            <g key={x}>
              <line x1={x} y1={900} x2={x} y2={940} stroke={LINE} strokeWidth={3} />
              <ellipse cx={x} cy={975 + Math.sin(f / 18 + i) * 3} rx={34} ry={40} fill="#D8302A" stroke={LINE} strokeWidth={3} />
              <Glow x={x} y={975} r={160} k={sky === "dusk" ? 0.8 : 0.3} />
            </g>
          ))}
          {/* hoành phi */}
          <rect x={420} y={920} width={240} height={60} fill="#2A1810" stroke="#D8B040" strokeWidth={6} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={448 + i * 52} y={936} width={30} height={28} fill="#D8B040" opacity={0.85} />)}
        </g>
      )}
      {/* bậc đá */}
      {[0, 1].map((k) => <rect key={k} x={100 - k * 30} y={1380 + k * 40} width={880 + k * 60} height={40} fill={k ? "#8A8478" : "#9A9488"} stroke={LINE} strokeWidth={4} />)}
      {/* sân gạch */}
      <rect x={0} y={1460} width={W} height={460} fill={sky === "rain" ? "#6A5048" : "#B47A5A"} />
      {Array.from({ length: 9 }).map((_, i) => <line key={`h${i}`} x1={0} y1={1490 + i * 50} x2={W} y2={1490 + i * 50} stroke="#8A5A42" strokeWidth={3} />)}
      {Array.from({ length: 14 }).map((_, i) => <line key={`v${i}`} x1={i * 90 - 40} y1={1460} x2={i * 120 - 300} y2={1920} stroke="#8A5A42" strokeWidth={3} />)}
      {/* kho: loa trên cây tre, quang gánh, bao thóc ngoài sân */}
      {kho && (
        <g>
          <line x1={1000} y1={380} x2={1010} y2={1480} stroke="#B8A060" strokeWidth={14} />
          <g transform="translate(1000 430) rotate(-12)">
            <path d="M0 0 L-90 -40 L-90 60 Z" fill="#7A8278" stroke={LINE} strokeWidth={4} />
            <rect x={-10} y={-12} width={30} height={34} fill="#5A625A" stroke={LINE} strokeWidth={3} />
          </g>
          <g transform="translate(860 1560)">
            <ellipse cx={0} cy={0} rx={70} ry={50} fill="#C8B48A" stroke={LINE} strokeWidth={4} />
            <ellipse cx={-90} cy={20} rx={64} ry={46} fill="#BCA880" stroke={LINE} strokeWidth={4} />
            <path d="M-60 -40 L-40 -64" stroke={LINE} strokeWidth={4} />
          </g>
          <g transform="translate(120 1600)">
            <line x1={-80} y1={-20} x2={120} y2={-60} stroke="#8A6A3A" strokeWidth={9} />
            {[-70, 110].map((x) => <path key={x} d={`M${x} ${-20 - (x + 70) * 0.2} l-20 70 h40z`} stroke="#6A5A3A" strokeWidth={3} fill="#A88850" />)}
          </g>
        </g>
      )}
      {/* dỡ: ngói chồng, gạch vồ */}
      {doo && (
        <g>
          <DongGach x={250} y={1640} n={5} s={1.1} />
          <DongGach x={820} y={1700} n={4} s={1.2} />
          {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${420 + i * 40} ${1760 - i * 10} q20 -16 40 0`} stroke={NGOI} strokeWidth={14} fill="none" />)}
          {/* hai cột hạ nằm */}
          <g transform="rotate(-6 540 1860)">
            <rect x={60} y={1820} width={780} height={58} fill={SON_BAC} stroke={LINE} strokeWidth={5} />
          </g>
        </g>
      )}
      {/* 2004: gạch trả xếp đống, công nông, cờ */}
      {dung && (
        <g>
          <DongGach x={230} y={1640} n={4} s={1} />
          <CoNguHanh x={40} y={1500} s={0.9} />
          {!le && (
            <g transform="translate(900 1680)">
              <rect x={-120} y={-120} width={200} height={110} fill="#3A6A4A" stroke={LINE} strokeWidth={5} />
              <rect x={60} y={-160} width={90} height={100} fill="#2A4A3A" stroke={LINE} strokeWidth={5} />
              <circle cx={-80} cy={0} r={44} fill="#222" stroke={LINE} strokeWidth={5} />
              <circle cx={110} cy={0} r={36} fill="#222" stroke={LINE} strokeWidth={5} />
              <line x1={110} y1={-160} x2={110} y2={-210} stroke="#444" strokeWidth={10} />
              <ellipse cx={116 + Math.sin(f / 8) * 4} cy={-230 - ((f * 2) % 60)} rx={14} ry={10} fill="#888" opacity={0.5} />
              <DongGach x={-20} y={-120} n={3} s={0.55} />
            </g>
          )}
          {/* thợ mộc: phôi gỗ, phoi bào */}
          {!le && <rect x={420} y={1560} width={300} height={40} fill="#C89A60" stroke={LINE} strokeWidth={4} />}
          {!le && Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${440 + i * 28} ${1610 + (i % 3) * 8} q8 -10 16 0`} stroke="#E8C890" strokeWidth={4} fill="none" />)}
        </g>
      )}
      {/* lễ tạ: ban thờ tạm, mâm lễ, chiếu, khói hương */}
      {le && (
        <g>
          <rect x={360} y={1240} width={360} height={30} fill="#7A2A1E" stroke={LINE} strokeWidth={4} />
          <rect x={380} y={1270} width={320} height={130} fill="#9A3A28" stroke={LINE} strokeWidth={4} />
          <path d="M520 1240 Q520 1206 540 1200 Q560 1206 560 1240Z" fill="#C8A060" stroke={LINE} strokeWidth={3} />
          {[-14, 0, 14].map((d, k) => (
            <g key={d}>
              <line x1={540 + d} y1={1206} x2={540 + d * 1.4} y2={1130} stroke="#B03A2A" strokeWidth={4} />
              <path d={`M${540 + d * 1.4} 1126 q${8 + Math.sin(f / 18 + k) * 6} -80 -4 -170 q-10 -70 ${6 + Math.sin(f / 22 + k) * 6} -160`} stroke="#F2F0EA" strokeWidth={5} fill="none" opacity={0.55} />
            </g>
          ))}
          {[420, 660].map((x) => (
            <g key={x}>
              <rect x={x - 8} y={1176} width={16} height={60} fill="#E8D040" stroke={LINE} strokeWidth={2} />
              <ellipse cx={x} cy={1170 + Math.sin(f / 4) * 2} rx={7} ry={12} fill="#FF7A3A" />
              <Glow x={x} y={1170} r={90} k={0.5} />
            </g>
          ))}
          <rect x={300} y={1500} width={480} height={200} fill="#D8C080" stroke="#A88A48" strokeWidth={4} />
          {/* mâm lễ: xôi, gà, trầu cau, rượu */}
          <g transform="translate(540 1560)">
            <ellipse cx={0} cy={0} rx={160} ry={40} fill="#B8302A" stroke={LINE} strokeWidth={4} />
            <ellipse cx={-60} cy={-14} rx={44} ry={20} fill="#F0D870" stroke={LINE} strokeWidth={2} />
            <path d="M20 -10 Q40 -60 90 -40 Q110 -20 80 -4Z" fill="#E8B050" stroke={LINE} strokeWidth={3} />
            <rect x={-130} y={-40} width={20} height={34} rx={6} fill="#E8E4DC" stroke={LINE} strokeWidth={2} />
            <ellipse cx={120} cy={-10} rx={22} ry={9} fill="#3A7A3A" />
          </g>
          <CoNguHanh x={980} y={1500} s={0.8} />
        </g>
      )}
      {has("rain") && <Mua />}
      {sky === "dusk" && <rect width={W} height={H} fill="#FF9A50" opacity={0.07} />}
    </g>
  );
};

/* ---------- Bãi đất sau đình đêm mưa 1972: cột lim nằm trong bùn, đống gạch vồ, ngói vỡ, khung đình dỡ dở phía sau
 * (đứng y≈1700 size 600; cúi sờ cột: x≈0.36) ---------- */
export const BaiCotDem: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Troi kind="night" y1={1100} />
      {/* khung đình dỡ dở in bóng */}
      <g opacity={0.9}>
        {[260, 420, 580, 740].map((x) => <rect key={x} x={x} y={560} width={34} height={460} fill="#141A26" />)}
        <path d="M200 580 L500 420 L820 580" stroke="#141A26" strokeWidth={24} fill="none" />
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={230 + i * 60} y1={570 - Math.min(i, 9 - i) * 30} x2={230 + i * 60} y2={600} stroke="#141A26" strokeWidth={8} />)}
      </g>
      <LuyTre y={1040} c="#121A1A" seed={5} />
      {/* bùn */}
      <rect x={0} y={1040} width={W} height={880} fill="#2A241E" />
      {Array.from({ length: 7 }).map((_, i) => (
        <ellipse key={i} cx={(i * 173) % 1080} cy={1160 + ((i * 97) % 600)} rx={130} ry={24} fill="#5A6680" opacity={0.35 + Math.sin(f / 10 + i) * 0.05} />
      ))}
      {/* vòng nước mưa trong vũng */}
      {Array.from({ length: 10 }).map((_, i) => {
        const t = ((f + i * 9) % 40) / 40;
        return <ellipse key={i} cx={(i * 211) % 1000 + 40} cy={1180 + ((i * 131) % 560)} rx={10 + t * 40} ry={3 + t * 10} fill="none" stroke="#9AA8C0" strokeWidth={2} opacity={1 - t} />;
      })}
      {/* đống gạch, ngói vỡ */}
      <DongGach x={860} y={1300} n={5} s={1.1} />
      <DongGach x={180} y={1260} n={3} s={0.9} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${360 + i * 50} ${1290 + (i % 2) * 14} q18 -14 36 0`} stroke={NGOI} strokeWidth={12} fill="none" />)}
      {/* ba cây cột lim nằm chéo trong bùn */}
      {[
        [80, 1480, -8, 900],
        [160, 1640, 4, 820],
        [-60, 1790, -3, 1000],
      ].map(([x, y, r, len], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <rect x={x} y={y} width={len} height={78} rx={8} fill={SON_BAC} stroke={LINE} strokeWidth={5} />
          <rect x={x} y={y} width={len} height={24} fill="#FFF" opacity={0.08} />
          <rect x={x + len - 120} y={y + 18} width={60} height={40} fill="#1A100C" />
          <ellipse cx={x + len} cy={y + 39} rx={14} ry={39} fill="#6A3A26" stroke={LINE} strokeWidth={4} />
          <ellipse cx={x + len / 2} cy={y + 80} rx={len / 2} ry={10} fill="#1A1612" opacity={0.6} />
        </g>
      ))}
      <DenBao x={640} y={1500} s={1.3} />
      <Glow x={640} y={1440} r={460} k={0.85} />
      <Mua k={1.2} />
    </g>
  );
};

/* ---------- Bếp rạ có hai cột lim sơn son (cột đình): vách đất ám khói, mái rạ, gác bếp treo ngô, kiềng ba chân, nồi đất,
 * ổ rơm, chum, ghế con cạnh bếp (ngồi ghế con: sit x≈0.36 y≈1680 size 560; đứng cửa bếp: x≈0.82 y≈1720)
 * variants: new (1972 ban ngày, mới dựng) · night (đèn dầu + lửa bếp) · smoke (khói sà thấp, đặc) · burnt (1988: cháy rụi, hai cột xém đứng giữa tro) ---------- */
export const BepCot: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const burnt = has("burnt"), night = has("night") || has("smoke");
  const fl = 1 + Math.sin(f / 3) * 0.08 + Math.sin(f / 7) * 0.05;
  if (burnt) {
    return (
      <g>
        <Troi kind="dawn" y1={1200} />
        <LuyTre y={1080} c="#5A6458" seed={7} />
        {/* vách đất đổ, đen */}
        <path d="M0 900 L260 860 L300 1200 L0 1240Z" fill="#3A2E26" stroke={LINE} strokeWidth={5} />
        <path d="M1080 880 L820 920 L800 1200 L1080 1220Z" fill="#3A2E26" stroke={LINE} strokeWidth={5} />
        <rect x={0} y={1180} width={W} height={740} fill="#2A2420" />
        {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={(i * 97) % 1080} cy={1240 + ((i * 61) % 640)} rx={40 + (i % 4) * 20} ry={10} fill={i % 3 ? "#4A423C" : "#1A1612"} />)}
        {/* rui cháy đổ */}
        {[[200, 1400, 18], [560, 1500, -10], [700, 1340, 30]].map(([x, y, r], i) => <rect key={i} x={x} y={y} width={300} height={22} fill="#141010" transform={`rotate(${r} ${x} ${y})`} />)}
        <Cot x={260} y0={420} y1={1560} w={84} xem mong />
        <Cot x={820} y0={440} y1={1580} w={84} xem mong />
        {/* khói tro còn bốc */}
        {[300, 540, 760].map((x, i) => <KhoiBep key={x} x={x + i * 10} y={1500} k={0.5} />)}
        {/* nồi đất vỡ */}
        <path d="M480 1640 Q540 1580 600 1640 L590 1680 L490 1680Z" fill="#5A3A2A" stroke={LINE} strokeWidth={4} />
      </g>
    );
  }
  return (
    <g>
      {/* vách đất */}
      <rect width={W} height={H} fill={night ? "#4A3628" : "#8A6A4A"} />
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={(i * 151) % 1080} cy={300 + ((i * 113) % 900)} rx={70} ry={26} fill="#2A1E16" opacity={0.35} />)}
      {/* vệt ám khói trên vách */}
      <path d="M380 1500 Q420 900 540 300 Q660 900 700 1500Z" fill="#1A120C" opacity={0.4} />
      {/* mái rạ nhìn từ dưới, rui tre */}
      <path d="M0 0 L1080 0 L1080 260 Q540 340 0 260Z" fill={night ? "#3A2A1A" : "#9A7A48"} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 100} y1={0} x2={i * 100 + 20} y2={300} stroke="#5A4026" strokeWidth={8} />)}
      {/* cửa sổ nhỏ phải: sáng ngoài */}
      <rect x={880} y={560} width={150} height={190} fill={night ? "#1A2440" : "#E8E8D0"} stroke={LINE} strokeWidth={5} />
      {[0, 1, 2].map((i) => <line key={i} x1={910 + i * 44} y1={560} x2={910 + i * 44} y2={750} stroke="#4A3626" strokeWidth={8} />)}
      {/* gác bếp treo ngô, rổ rá */}
      <rect x={340} y={480} width={420} height={22} fill="#5A4026" stroke={LINE} strokeWidth={3} />
      {[380, 450, 520, 640, 700].map((x, i) => (
        <g key={x} transform={`rotate(${Math.sin(f / 40 + i) * 2} ${x} 500)`}>
          <line x1={x} y1={500} x2={x} y2={560} stroke="#5A4026" strokeWidth={3} />
          <ellipse cx={x} cy={600} rx={18} ry={44} fill={i % 2 ? "#E8B840" : "#D8A030"} stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      <ellipse cx={180} cy={700} rx={80} ry={60} fill="#B89858" stroke={LINE} strokeWidth={4} />
      <ellipse cx={130} cy={840} rx={60} ry={46} fill="#A88848" stroke={LINE} strokeWidth={4} />
      {/* bậu, đèn dầu */}
      <rect x={760} y={900} width={200} height={26} fill="#5A4026" stroke={LINE} strokeWidth={3} />
      <g transform="translate(860 900)">
        <path d="M-20 0 L20 0 L14 -40 L-14 -40Z" fill="#6A8A9A" stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-60} rx={10} ry={18} fill="#FFB050" opacity={0.9} />
      </g>
      {night && <Glow x={860} y={840} r={260} k={0.7} />}
      {/* ổ rơm trái, chum phải */}
      <path d="M-20 1720 Q80 1520 300 1600 Q340 1720 280 1800 L-20 1800Z" fill="#C8A050" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={20 + i * 22} y1={1620 + (i % 3) * 20} x2={40 + i * 22} y2={1700} stroke="#A88030" strokeWidth={3} />)}
      <g transform="translate(980 1640)">
        <path d="M-80 0 Q-110 -120 -60 -170 L60 -170 Q110 -120 80 0Z" fill="#6A4A36" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-170} rx={62} ry={16} fill="#2A1E16" />
      </g>
      {/* nền đất */}
      <rect x={0} y={1640} width={W} height={280} fill={night ? "#2E2218" : "#6A5038"} />
      {/* kiềng ba chân, nồi đất, lửa */}
      <g transform="translate(560 1720)">
        <path d="M-90 0 L-70 -70 M90 0 L70 -70 M0 20 L0 -60" stroke="#2A2420" strokeWidth={12} />
        <ellipse cx={0} cy={-70} rx={90} ry={16} fill="#2A2420" />
        {[0, 1, 2].map((k) => <path key={k} d={`M${-40 + k * 40} -10 Q${-50 + k * 40 + Math.sin(f / 3 + k) * 10} ${-80 * fl} ${-30 + k * 40} -120 Q${-10 + k * 40} -70 ${-20 + k * 40} -10Z`} fill={k === 1 ? "#FFD060" : "#FF7A2A"} opacity={0.9} />)}
        <path d="M-110 -90 Q-110 -200 0 -210 Q110 -200 110 -90Z" fill="#6A3A26" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-200} rx={70} ry={14} fill="#4A2A1C" stroke={LINE} strokeWidth={3} />
        {[-140, 150].map((x) => <rect key={x} x={x} y={-6} width={110} height={16} fill="#5A3A26" transform={`rotate(${x < 0 ? 10 : -12} ${x} 0)`} />)}
      </g>
      <Glow x={560} y={1660} r={night ? 640 : 360} k={night ? 1.1 : 0.5} />
      {/* ống thổi lửa, ghế con */}
      <line x1={420} y1={1760} x2={500} y2={1700} stroke="#8A9A5A" strokeWidth={10} />
      <g transform="translate(380 1800)">
        <rect x={-60} y={-60} width={120} height={20} fill="#7A5232" stroke={LINE} strokeWidth={4} />
        {[-50, 40].map((x) => <rect key={x} x={x} y={-40} width={12} height={60} fill="#5A3A22" />)}
      </g>
      {/* hai cột lim sơn son: tiền cảnh trái + trung cảnh phải */}
      <Cot x={210} y0={180} y1={1700} w={92} mong son={has("new") ? "#A0402E" : SON_BAC} />
      <Cot x={790} y0={200} y1={1680} w={84} mong son={has("new") ? "#A0402E" : SON_BAC} />
      {/* khói */}
      {has("smoke") ? (
        <g>
          {Array.from({ length: 16 }).map((_, i) => (
            <ellipse key={i} cx={((i * 160 + f * 2.4) % 1400) - 160} cy={1180 + (i % 4) * 90 + Math.sin(f / 20 + i) * 20} rx={260} ry={70} fill="#C8C2B8" opacity={0.22} />
          ))}
        </g>
      ) : (
        <KhoiBep x={560} y={1500} k={night ? 0.6 : 0.4} />
      )}
      {night && <rect width={W} height={H} fill="#140C08" opacity={0.25} />}
    </g>
  );
};

/* ---------- Ngõ nhà nhìn vào: cổng tre tiền cảnh trái, sân đất, nhà chính (tranh hoặc ngói), bếp rạ bên phải,
 * ngõ chạy sang phải ra đường làng (về phía nền đình) (đứng ngõ: x≈0.2 y≈1760 size 600; giữa sân: y≈1600)
 * variants: night (đêm, trăng) · dusk · gach (sau 1975: nhà gạch ngói) · khoiSa (khói bếp sà xuống, bò ra ngõ về phía phải)
 *           khoiThang (khói bếp bay thẳng lên) · tam (2004: bếp tạm lợp tôn tre mới) ---------- */
export const NgoKhoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sky = has("night") ? "night" : has("dusk") ? "dusk" : "day";
  const gach = has("gach") || has("tam");
  return (
    <g>
      <Troi kind={sky} y1={1000} />
      {sky === "night" && <circle cx={860} cy={300} r={60} fill="#F4F0DC" />}
      {sky === "dusk" && <circle cx={180} cy={520} r={80} fill="#FFD898" opacity={0.85} />}
      <LuyTre y={900} c={sky === "night" ? "#141E1E" : "#4A6A44"} seed={3} />
      {/* nhà chính */}
      <g>
        <rect x={120} y={760} width={560} height={320} fill={gach ? "#C8B490" : "#9A7A58"} stroke={LINE} strokeWidth={5} />
        {gach ? (
          <path d="M60 780 L380 560 L740 780Z" fill={NGOI} stroke={LINE} strokeWidth={5} />
        ) : (
          <path d="M60 790 Q380 520 740 790 L700 800 Q380 580 100 800Z" fill="#B89A58" stroke={LINE} strokeWidth={5} />
        )}
        {!gach && <path d="M60 790 Q380 540 740 790 L740 820 L60 820Z" fill="#A88A48" stroke={LINE} strokeWidth={4} />}
        {[220, 400, 580].map((x) => <rect key={x} x={x - 50} y={860} width={100} height={220} fill={sky === "night" ? "#E8B060" : "#3A2A1E"} stroke={LINE} strokeWidth={4} opacity={sky === "night" && x !== 400 ? 0.4 : 1} />)}
        {sky === "night" && <Glow x={400} y={960} r={260} k={0.6} />}
      </g>
      {/* bếp rạ (hoặc bếp tạm) bên phải */}
      <g>
        <rect x={760} y={860} width={260} height={220} fill={has("tam") ? "#C8B070" : "#8A6A48"} stroke={LINE} strokeWidth={5} />
        {has("tam") ? (
          <path d="M730 880 L890 780 L1050 880Z" fill="#9AA0A4" stroke={LINE} strokeWidth={5} />
        ) : (
          <path d="M730 880 Q890 720 1050 880Z" fill="#B09050" stroke={LINE} strokeWidth={5} />
        )}
        <rect x={840} y={960} width={90} height={120} fill="#2A1E14" />
        <ellipse cx={885} cy={1040} rx={30} ry={20} fill="#FF8A3A" opacity={0.6 + Math.sin(f / 4) * 0.1} />
      </g>
      {/* sân đất, rơm, chum */}
      <rect x={0} y={1080} width={W} height={840} fill={sky === "night" ? "#2A2620" : "#A88A64"} />
      <path d="M560 1200 Q620 1060 760 1120 Q800 1220 760 1260 L560 1260Z" fill="#D0A850" stroke={LINE} strokeWidth={4} />
      <g transform="translate(140 1240)">
        <path d="M-60 0 Q-80 -90 -40 -120 L40 -120 Q80 -90 60 0Z" fill="#6A4A36" stroke={LINE} strokeWidth={4} />
      </g>
      {/* ngõ đất: chạy từ cổng (trái dưới) sang phải ra xa */}
      <path d="M0 1700 Q400 1560 760 1500 Q960 1470 1080 1480 L1080 1600 Q860 1600 700 1660 Q400 1760 0 1920Z" fill={sky === "night" ? "#3A342C" : "#C8A878"} />
      {/* rào râm bụt dọc ngõ */}
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i}>
          <ellipse cx={500 + i * 70} cy={1440 - i * 4} rx={60} ry={44} fill={sky === "night" ? "#1A2A1E" : "#3E6A3A"} />
          {sky !== "night" && <circle cx={490 + i * 70} cy={1426 - i * 4} r={7} fill="#D8302A" />}
        </g>
      ))}
      {/* khói bếp */}
      {has("khoiSa") && (
        <KhoiBep
          x={890}
          y={820}
          sa
          pts={[
            [860, 1000],
            [700, 1180],
            [420, 1380],
            [300, 1560],
            [520, 1620],
            [800, 1560],
            [1120, 1520],
          ]}
          k={1.1}
        />
      )}
      {has("khoiThang") && <KhoiBep x={890} y={820} k={1.1} />}
      {/* cổng tre tiền cảnh trái */}
      <g>
        <rect x={-10} y={760} width={46} height={1160} fill="#8A7A4A" stroke={LINE} strokeWidth={5} />
        <rect x={300} y={1000} width={38} height={920} fill="#8A7A4A" stroke={LINE} strokeWidth={5} />
        <path d={`M30 800 Q170 ${760 + Math.sin(f / 30) * 4} 320 1020`} stroke="#6A5A34" strokeWidth={16} fill="none" />
        <path d="M30 800 Q160 790 320 1030" stroke="#3E6A3A" strokeWidth={34} fill="none" opacity={0.6} />
      </g>
      {sky === "night" && <rect width={W} height={H} fill="#0A1020" opacity={0.25} />}
      {sky === "dusk" && <rect width={W} height={H} fill="#FF9A50" opacity={0.08} />}
    </g>
  );
};

/* ---------- Chuồng lợn xây gạch vồ đỏ (gạch đình), cạnh chuồng tre lợp rạ; vườn chuối, bờ tre sau
 * (đứng trước chuồng: x≈0.3 y≈1760 size 580; ngồi thụp: sit)
 * variants: lon (hai lợn con trong chuồng gạch) · beo (lợn béo trong chuồng tre) · reu (gạch phủ rêu, bỏ không)
 *           do (đang dỡ: tường thấp dần, gạch cạo vữa xếp chồng, xà beng) · night (đêm rằm, trăng) ---------- */
export const ChuongGach: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const reu = has("reu") || has("do");
  const wallRows = has("do") ? 3 : 7;
  const Lon: React.FC<{ x: number; y: number; s?: number; beo?: boolean }> = ({ x, y, s = 1, beo }) => (
    <g transform={`translate(${x} ${y + Math.sin(f / 10 + x) * 2}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={beo ? 110 : 70} ry={beo ? 66 : 42} fill={beo ? "#3A3434" : "#E8B0A0"} stroke={LINE} strokeWidth={4} />
      <ellipse cx={beo ? -110 : -70} cy={-6} rx={26} ry={22} fill={beo ? "#3A3434" : "#E8B0A0"} stroke={LINE} strokeWidth={4} />
      <ellipse cx={beo ? -132 : -92} cy={-2} rx={10} ry={8} fill={beo ? "#5A4A4A" : "#D89080"} />
      <circle cx={beo ? -112 : -72} cy={-14} r={3} fill="#111" />
      {[-40, 30].map((d) => <rect key={d} x={d * (beo ? 1.4 : 1)} y={beo ? 50 : 30} width={14} height={beo ? 30 : 22} fill={beo ? "#2A2424" : "#D89A8A"} />)}
    </g>
  );
  return (
    <g>
      <Troi kind={night ? "night" : "day"} y1={1000} />
      {night && <circle cx={820} cy={260} r={80} fill="#F8F4DC" />}
      {night && <Glow x={820} y={260} r={300} k={0.3} />}
      <LuyTre y={860} c={night ? "#121C1C" : "#4A6A44"} seed={9} />
      {/* bụi chuối */}
      {[120, 980].map((x, i) => (
        <g key={x}>
          <rect x={x - 14} y={700} width={28} height={300} fill={night ? "#1E2E1E" : "#6A8A4A"} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M${x} ${720 + k * 20} q${(k % 2 ? 1 : -1) * (160 + Math.sin(f / 30 + k + i) * 10)} -60 ${(k % 2 ? 1 : -1) * 220} 20`} fill={night ? "#1A2A1A" : "#5A8A3E"} stroke={LINE} strokeWidth={3} />)}
        </g>
      ))}
      <rect x={0} y={1000} width={W} height={920} fill={night ? "#26221C" : "#9A7E58"} />
      {/* chuồng tre bên phải */}
      <g>
        <path d="M640 900 L1060 900 L1100 980 L600 980Z" fill={night ? "#3A3020" : "#B89A58"} stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={640 + i * 52} y1={980} x2={640 + i * 52} y2={1380} stroke={night ? "#4A4228" : "#C8B070"} strokeWidth={14} />)}
        {[1080, 1220, 1340].map((y) => <line key={y} x1={620} y1={y} x2={1080} y2={y} stroke={night ? "#4A4228" : "#B8A060"} strokeWidth={10} />)}
        {has("beo") && <Lon x={860} y={1300} s={1} beo />}
      </g>
      {/* chuồng gạch: mái nhỏ, tường gạch vồ, máng */}
      <g>
        {!has("do") && <path d="M40 1000 L600 1000 L640 1080 L0 1080Z" fill={reu ? "#5A5A3A" : NGOI} stroke={LINE} strokeWidth={5} />}
        {!has("do") && [80, 560].map((x) => <rect key={x} x={x} y={1080} width={36} height={260} fill={GACH} stroke={LINE} strokeWidth={4} />)}
        {Array.from({ length: wallRows }).map((_, r) =>
          Array.from({ length: 8 }).map((__, c) => (
            <g key={`${r}-${c}`}>
              <rect x={20 + c * 72 + (r % 2) * 36 - 18} y={1640 - (r + 1) * 40} width={70} height={38} fill={(r * 3 + c) % 4 ? GACH : "#A24A32"} stroke={LINE} strokeWidth={2.5} />
              {reu && (r + c) % 3 === 0 && <ellipse cx={20 + c * 72 + (r % 2) * 36 + 10} cy={1640 - (r + 1) * 40 + 6} rx={30} ry={10} fill="#4E7A34" opacity={0.75} />}
            </g>
          )),
        )}
        {/* máng ăn */}
        <rect x={200} y={1610} width={220} height={40} fill="#6A6A60" stroke={LINE} strokeWidth={4} />
        {has("lon") && (
          <g>
            <Lon x={250} y={1480} s={0.8} />
            <Lon x={420} y={1500} s={0.75} />
          </g>
        )}
        {reu && !has("do") && Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${60 + i * 90} 1620 q6 -40 0 -70`} stroke="#5E8A3A" strokeWidth={5} fill="none" />)}
      </g>
      {/* dỡ: gạch cạo vữa xếp chồng, xà beng */}
      {has("do") && (
        <g>
          <DongGach x={760} y={1760} n={5} s={1.2} />
          <DongGach x={300} y={1860} n={3} s={1} reu />
          <line x1={520} y1={1880} x2={680} y2={1640} stroke="#3A3A40" strokeWidth={12} strokeLinecap="round" />
          {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={420 + ((i * 53) % 300)} cy={1780 + ((i * 29) % 100)} r={6} fill="#D8D0C0" />)}
        </g>
      )}
      {/* tiền cảnh: rơm, chậu cám */}
      <ellipse cx={1000} cy={1860} rx={140} ry={60} fill={night ? "#3A3020" : "#C8A050"} stroke={LINE} strokeWidth={4} />
      {night && <rect width={W} height={H} fill="#0A1020" opacity={0.3} />}
    </g>
  );
};

/* ---------- Nền đình cũ: bãi cỏ giữa làng, mấy tảng đá kê chân cột xếp hàng, ruộng và lũy tre xa
 * (đứng y≈1720 size 560; cúi bên tảng đá trước: kneel x≈0.42 y≈1700)
 * variants: huong (ba nén hương cắm khe đá trước, khói) · dusk ---------- */
export const NenDinh: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dusk = has("dusk");
  return (
    <g>
      <Troi kind={dusk ? "dusk" : "day"} y1={1000} />
      {dusk && <circle cx={820} cy={560} r={80} fill="#FFD898" opacity={0.85} />}
      {/* ruộng xa */}
      <rect x={0} y={880} width={W} height={160} fill={dusk ? "#8A8A4A" : "#9AB85A"} />
      <LuyTre y={900} c={dusk ? "#3A4A30" : "#4E6E42"} seed={11} />
      {/* bãi cỏ */}
      <rect x={0} y={1000} width={W} height={920} fill={dusk ? "#6A7040" : "#7A9A4A"} />
      {Array.from({ length: 60 }).map((_, i) => {
        const x = (i * 97) % 1080, y = 1020 + ((i * 59) % 880);
        return <path key={i} d={`M${x} ${y} q${4 + Math.sin(f / 20 + i) * 4} -24 ${2} -40`} stroke={dusk ? "#4A5228" : "#5A7A34"} strokeWidth={4} fill="none" />;
      })}
      {/* đá kê chân cột theo phối cảnh */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const s = 0.55 + r * 0.28;
          const y = 1180 + r * 210;
          const x = 540 + (c - 1.5) * 220 * s * 1.4;
          return (
            <g key={`${r}-${c}`} transform={`translate(${x} ${y}) scale(${s})`}>
              <ellipse cx={0} cy={30} rx={110} ry={34} fill="#000" opacity={0.2} />
              <path d="M-90 20 L-70 -30 L70 -30 L90 20Z" fill="#9A968A" stroke={LINE} strokeWidth={5} />
              <ellipse cx={0} cy={-30} rx={70} ry={20} fill="#B4B0A4" stroke={LINE} strokeWidth={4} />
              <circle cx={0} cy={-30} r={22} fill="#8A867A" />
            </g>
          );
        }),
      )}
      {has("huong") && (
        <g transform="translate(470 1660)">
          {[-12, 0, 12].map((d, k) => (
            <g key={d}>
              <line x1={d} y1={0} x2={d * 1.3} y2={-110} stroke="#B03A2A" strokeWidth={5} />
              <circle cx={d * 1.3} cy={-112} r={4} fill="#FF7A3A" />
              <path d={`M${d * 1.3} -116 q${10 + Math.sin(f / 15 + k) * 8} -60 -4 -120 q-12 -60 ${8 + Math.sin(f / 19 + k) * 8} -120`} stroke="#F4F2EC" strokeWidth={5} fill="none" opacity={0.5} />
            </g>
          ))}
        </g>
      )}
      {/* tiền cảnh: cỏ cao */}
      {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${i * 64} 1920 q${10 + Math.sin(f / 24 + i) * 8} -140 ${-6} -220`} stroke={dusk ? "#3A4020" : "#4A6A2A"} strokeWidth={10} fill="none" />)}
      {dusk && <rect width={W} height={H} fill="#FF9A50" opacity={0.08} />}
    </g>
  );
};

/* ---------- Cận cảnh ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => (
  <>
    <defs>
      <radialGradient id={`cggd${c.slice(1)}`} cx="50%" cy="50%" r="62%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#cggd${c.slice(1)})`} />
  </>
);

const VaiPhai: React.FC = () => {
  const f = useCurrentFrame();
  const t = Math.sin(f / 18) * 8;
  return (
    <g>
      <NenCan c="#4A3628" />
      <Glow x={300} y={600} r={500} k={0.5} />
      {/* vai và cổ, áo nâu */}
      <path d="M140 1920 L140 1180 Q160 900 460 820 L600 800 Q640 600 700 560 L800 560 Q860 620 860 820 Q1000 880 1080 1000 L1080 1920Z" fill="#6A4A32" stroke={LINE} strokeWidth={7} />
      <path d="M600 800 Q640 600 700 560 L800 560 Q860 620 860 820 Q760 860 600 800Z" fill="#C8946A" stroke={LINE} strokeWidth={6} />
      {/* đầu nhìn từ sau, tóc ngắn, tai */}
      <ellipse cx={742} cy={380} rx={200} ry={230} fill="#1E1A18" stroke={LINE} strokeWidth={6} />
      <path d="M560 420 Q600 560 700 600 L800 600 Q900 560 930 420 Q860 520 742 520 Q630 520 560 420Z" fill="#C8946A" stroke={LINE} strokeWidth={5} />
      <ellipse cx={548} cy={420} rx={28} ry={50} fill="#C08A60" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${620 + i * 30} 220 q6 120 0 280`} stroke="#3A3430" strokeWidth={3} fill="none" opacity={0.6} />)}
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${260 + i * 120} ${1100 + i * 30} q40 60 0 200`} stroke="#4A3222" strokeWidth={5} fill="none" opacity={0.5} />)}
      {/* bàn tay trái xoa vai phải */}
      <g transform={`translate(${380 + t} ${960 + t * 0.4}) rotate(-28)`}>
        <path d="M-80 160 L-70 0 Q-70 -40 -40 -50 L50 -50 Q80 -40 80 0 L90 160Z" fill="#C8946A" stroke={LINE} strokeWidth={5} />
        {[-48, -16, 16, 48].map((dx, i) => <path key={i} d={`M${dx} -46 q-6 -70 8 -84 q16 2 12 84`} fill="#C8946A" stroke={LINE} strokeWidth={4} />)}
        <path d="M80 30 q60 -10 70 -60 q-10 -20 -40 0" fill="#C8946A" stroke={LINE} strokeWidth={4} />
      </g>
    </g>
  );
};

const LoMong: React.FC<{ tay?: boolean }> = ({ tay }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#5A3828" />
      {/* đầu cột lim nằm ngang, cận */}
      <rect x={-40} y={620} width={1200} height={680} fill={SON_BAC} stroke={LINE} strokeWidth={8} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-40 ${660 + i * 54} Q540 ${640 + i * 54 + (i % 2) * 16} 1120 ${668 + i * 54}`} stroke="#5A2A1E" strokeWidth={3} fill="none" opacity={0.5} />)}
      {/* vảy sơn bong */}
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${80 + i * 100} ${700 + ((i * 71) % 480)} l40 -10 l20 30 l-40 16z`} fill={LIM} opacity={0.8} />)}
      {/* lỗ mộng và vết đục */}
      <rect x={420} y={820} width={220} height={260} fill="#1A100C" stroke={LINE} strokeWidth={6} />
      <rect x={440} y={840} width={180} height={30} fill="#3A2216" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${400 - i * 6} ${830 + i * 70} l-30 14`} stroke="#2A1610" strokeWidth={6} />)}
      <rect x={760} y={1150} width={160} height={80} fill="#1A100C" />
      <rect x={-40} y={620} width={1200} height={140} fill="#FFF" opacity={0.07} />
      {tay && (
        <g transform={`translate(${560 + Math.sin(f / 22) * 10} 820) rotate(160)`}>
          <path d="M-60 200 L-50 0 Q-50 -30 -30 -40 L40 -40 Q60 -30 60 0 L70 200Z" fill="#B88A64" stroke={LINE} strokeWidth={5} />
          {[-36, -12, 12, 36].map((dx, i) => <path key={i} d={`M${dx} -36 q-4 ${-60 - (i === 1 ? 30 : 0)} 6 -70 q12 2 10 70`} fill="#B88A64" stroke={LINE} strokeWidth={4} />)}
          {[-30, 0, 30].map((dx, i) => <path key={i} d={`M${dx - 14} ${60 + i * 30} q14 6 28 0`} stroke="#7A5232" strokeWidth={3} fill="none" />)}
        </g>
      )}
      <Glow x={540} y={500} r={460} k={0.4} />
    </g>
  );
};

const HuongKheDa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#5A6A40" />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${(i * 71) % 1080} ${1500 + ((i * 37) % 400)} q${6 + Math.sin(f / 20 + i) * 6} -60 0 -110`} stroke="#5A7A34" strokeWidth={8} fill="none" />)}
      <g transform="translate(540 1300)">
        <path d="M-380 180 L-300 -120 L300 -120 L380 180Z" fill="#9A968A" stroke={LINE} strokeWidth={8} />
        <ellipse cx={0} cy={-120} rx={300} ry={80} fill="#B4B0A4" stroke={LINE} strokeWidth={6} />
        <path d="M-60 -140 L-20 -60 L10 -150" stroke="#5A564C" strokeWidth={8} fill="none" />
        {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={-240 + i * 90} cy={40 + (i % 2) * 50} rx={40} ry={14} fill="#6E8A4A" opacity={0.6} />)}
        {[-24, 0, 24].map((d, k) => (
          <g key={d}>
            <line x1={-20 + d * 0.4} y1={-90} x2={-20 + d * 2} y2={-560} stroke="#B03A2A" strokeWidth={8} />
            <circle cx={-20 + d * 2} cy={-566} r={8} fill="#FF7A3A" />
            <path d={`M${-20 + d * 2} -574 q${16 + Math.sin(f / 15 + k) * 14} -120 -8 -240 q-20 -110 ${14 + Math.sin(f / 19 + k) * 12} -240`} stroke="#F4F2EC" strokeWidth={8} fill="none" opacity={0.5} />
          </g>
        ))}
      </g>
    </g>
  );
};

const CaoXem: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 90], [0, 1], { extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#6A5A48" />
      <rect x={300} y={-40} width={480} height={2000} fill="#1E1612" stroke={LINE} strokeWidth={8} />
      {/* phần đã cạo lộ gỗ và sơn son */}
      <rect x={300} y={700} width={480} height={300 + 300 * t} fill={SON_BAC} />
      <rect x={300} y={700} width={480} height={300 + 300 * t} fill="#C87A50" opacity={0.25} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={320 + i * 60} y1={700} x2={316 + i * 60} y2={1000 + 300 * t} stroke="#5A2A1E" strokeWidth={3} opacity={0.5} />)}
      {/* dao cạo */}
      <g transform={`translate(560 ${1000 + 300 * t}) rotate(-8)`}>
        <rect x={-180} y={-10} width={260} height={30} fill="#B8BCC0" stroke={LINE} strokeWidth={4} />
        <rect x={80} y={-14} width={180} height={38} rx={8} fill="#6A4A2A" stroke={LINE} strokeWidth={4} />
      </g>
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={460 + ((i * 37) % 200)} cy={1060 + 300 * t + ((i * 43 + f * 4) % 300)} r={5} fill="#1A1210" />)}
    </g>
  );
};

const SoCongDuc: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [20, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#7A5A3A" />
      <g transform="translate(540 1000) rotate(-4)">
        <rect x={-420} y={-520} width={840} height={1000} fill="#F0E6CC" stroke={LINE} strokeWidth={6} />
        <rect x={-440} y={-540} width={40} height={1040} fill="#A8302A" stroke={LINE} strokeWidth={5} />
        <text x={0} y={-430} textAnchor="middle" fontSize={44} fontWeight={800} fill="#8A2A20" fontFamily="serif">SỔ CÔNG ĐỨC</text>
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-360} y1={-340 + i * 90} x2={360} y2={-340 + i * 90} stroke="#C8B890" strokeWidth={3} />)}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-340 ${-370 + i * 90} q60 -16 120 0 t120 -4 t120 6`} stroke="#3A3A5A" strokeWidth={4} fill="none" opacity={0.7} />)}
        <text x={-340} y={30} fontSize={40} fill="#1E2A5A" fontFamily="serif" fontStyle="italic">Nhà ông Lục:</text>
        <g>
          <clipPath id="gdclip">
            <rect x={-340} y={50} width={720 * t} height={80} />
          </clipPath>
          <text x={-340} y={110} fontSize={40} fill="#1E2A5A" fontFamily="serif" fontStyle="italic" clipPath="url(#gdclip)">cung tiến hai cột lim, gạch vồ</text>
        </g>
      </g>
      <g transform={`translate(${200 + 640 * t} 1150) rotate(-30)`}>
        <rect x={-8} y={-140} width={16} height={150} fill="#2A2A40" />
        <path d="M-8 10 L0 34 L8 10Z" fill="#111" />
      </g>
    </g>
  );
};

const LoaXa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Troi kind="day" y1={H} />
      <LuyTre y={1920} c="#5A7A4C" seed={13} />
      {/* dây điện */}
      {[700, 760].map((y, i) => <path key={y} d={`M-20 ${y} Q540 ${y + 120} 1100 ${y - 40 + i * 20}`} stroke="#2A2A2A" strokeWidth={4} fill="none" />)}
      <rect x={470} y={300} width={60} height={1700} fill="#B8B4AC" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={476} y1={420 + i * 150} x2={524} y2={420 + i * 150} stroke="#8A867E" strokeWidth={3} />)}
      {/* hai loa nén */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${500 + s * 30} 520) rotate(${s * 22}) scale(${s} 1)`}>
          <path d="M0 -30 L230 -110 L230 110 L0 30Z" fill="#8A9488" stroke={LINE} strokeWidth={6} />
          <ellipse cx={230} cy={0} rx={30} ry={110} fill="#4A544A" stroke={LINE} strokeWidth={5} />
          <rect x={-40} y={-40} width={50} height={80} fill="#6A746A" stroke={LINE} strokeWidth={4} />
          {[0, 1, 2].map((k) => {
            const t = ((f + k * 15) % 45) / 45;
            return <path key={k} d={`M${270 + t * 120} ${-90 - t * 40} Q${300 + t * 150} 0 ${270 + t * 120} ${90 + t * 40}`} stroke="#F4F4EC" strokeWidth={5} fill="none" opacity={(1 - t) * 0.7} />;
          })}
        </g>
      ))}
    </g>
  );
};

const CLOSEUP_GD_LIST: Record<string, [string, React.FC]> = {
  vaiPhai: ["bàn tay xoa chậm lên vai phải (người đàn ông áo nâu)", VaiPhai],
  loMong: ["đầu cột lim sơn son bạc, lỗ mộng và vết đục", () => <LoMong />],
  loMongTay: ["bàn tay già lần vào lỗ mộng đầu cột lim", () => <LoMong tay />],
  huongKheDa: ["ba nén hương cắm khe tảng đá kê chân cột giữa cỏ", HuongKheDa],
  caoXem: ["dao cạo lớp xém đen trên cột lim, lộ sơn son bên dưới", CaoXem],
  soCongDuc: ["sổ công đức bìa đỏ, dòng chữ 'Nhà ông Lục: cung tiến hai cột lim, gạch vồ'", SoCongDuc],
  loaXa: ["loa nén trên cột điện bê tông làng 2004, sóng âm", LoaXa],
};
export const CLOSEUP_GD = Object.keys(CLOSEUP_GD_LIST);
export const CLOSEUP_GD_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_GD_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupGD: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_GD_LIST[item]?.[1];
  return C ? <C /> : null;
};
