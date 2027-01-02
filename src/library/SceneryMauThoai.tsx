import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";
import { MauThoai } from "./Scenery5";

/* "Con dâu nhà ấy" (Tam tòa Thánh Mẫu · đề B, Mẫu Thoải): làng ven đê sông Hồng ở Thường Tín, 2015–2021.
 * Bến sông dưới chân đê (sương, Mẫu Thoải hiện trên sen), gốc gạo mép bãi, mặt đê và đền Mẫu ven đê,
 * nhà bà Hòa (gian giữa, buồng, hiên), xe buýt lên Hà Nội, và các cận cảnh.
 * Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/* Sương trôi: các dải mờ chạy ngang; gap = bỏ trống một đường giữa (sương tách) */
const Suong: React.FC<{ y0: number; y1: number; k?: number; gap?: number }> = ({ y0, y1, k = 1, gap = 0 }) => {
  const f = useCurrentFrame();
  const rows = 9;
  return (
    <g filter="url(#suongMo)">
      <defs>
        <filter id="suongMo" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation={34} />
        </filter>
      </defs>
      {Array.from({ length: rows }).map((_, i) => {
        const y = y0 + ((y1 - y0) * i) / (rows - 1);
        const drift = Math.sin(f / 70 + i) * 40 + ((f * (0.4 + (i % 3) * 0.2)) % 200);
        const w = gap * (0.25 + (0.75 * (y - y0)) / Math.max(1, y1 - y0));
        return (
          <g key={i} opacity={0.32 * k}>
            {[-1, 1].map((side) => (
              <ellipse
                key={side}
                cx={side < 0 ? 540 - w / 2 - 420 + drift * 0.3 : 540 + w / 2 + 420 - drift * 0.3}
                cy={y}
                rx={gap ? 440 : 760}
                ry={60 + i * 6}
                fill="#F2F4F2"
              />
            ))}
          </g>
        );
      })}
    </g>
  );
};

/* Hương cắm kẽ đá, khói bay thẳng */
const NenHuong: React.FC<{ x: number; y: number; n?: number; s?: number }> = ({ x, y, n = 1, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: n }).map((_, k) => (
        <g key={k} transform={`translate(${(k - (n - 1) / 2) * 12} 0)`}>
          <line x1={0} y1={0} x2={0} y2={-90} stroke="#B03A2A" strokeWidth={4} />
          <circle cx={0} cy={-92} r={4} fill="#FF7A3A" />
          <path d={`M0 -96 q${8 + Math.sin(f / 14 + k) * 8} -50 -4 -110 q-12 -50 ${6 + Math.sin(f / 18 + k) * 8} -110`} stroke="#EEE" strokeWidth={4} fill="none" opacity={0.4} />
        </g>
      ))}
    </g>
  );
};

/* Bông sen trắng nổi */
const Sen: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={70} ry={16} fill="#4E7A52" stroke={LINE} strokeWidth={3} />
    {[-30, -10, 10, 30].map((px, i) => (
      <path key={px} d={`M${px * 0.4} 6 Q${px - 16} ${-40 - (i % 2) * 14} ${px * 0.5} -64 Q${px + 16} ${-40 - (i % 2) * 14} ${px * 0.4} 6Z`} fill={i % 2 ? "#FFFFFF" : "#F6E6E8"} stroke={LINE} strokeWidth={2.5} />
    ))}
  </g>
);

/* ---------- Bến sông Hồng dưới chân đê, nhìn ra sông: bậc đá, mặt nước rộng, bờ bên kia mờ
 * (ngồi bậc đá quay lưng: sit back x≈0.5 y≈1780 size 520)
 * variants: fog (sương đặc, tảng sáng) · split (sương tách một đường) · glowFar (vệt sáng trắng mờ xa) · glow (quầng sáng, vòng nước, sen)
 *           mau (Mẫu Thoải hiện trên sen) · dusk (chiều, nén hương kẽ đá) · sun (sương tan, nắng sớm) · summer (trưa hè, bãi cát, cho hồi ức) ---------- */
export const BenSongHong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const fog = has("fog") || has("split") || has("glow") || has("mau") || has("glowFar");
  const dusk = has("dusk");
  const sun = has("sun");
  const summer = has("summer");
  const sky = summer ? ["#9CC8E6", "#E8F0E8"] : dusk ? ["#6A5A7A", "#F0B078"] : sun ? ["#C8DCE8", "#FFF2D0"] : ["#8A9AA8", "#D8DEE0"];
  const water = summer ? ["#C8A878", "#9A8058"] : dusk ? ["#B08868", "#5A4A50"] : sun ? ["#B8B4A0", "#7A7666"] : ["#A8AEAE", "#6A7272"];
  const a = interpolate(f, [0, 50], [0, 1], { extrapolateRight: "clamp" });
  return (
    <g>
      <defs>
        <linearGradient id="bshSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id="bshWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={water[0]} />
          <stop offset="100%" stopColor={water[1]} />
        </linearGradient>
        <radialGradient id="bshGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.95} />
          <stop offset="55%" stopColor="#E8F4F8" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#E8F4F8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={W} height={800} fill="url(#bshSky)" />
      {sun && <circle cx={820} cy={520} r={70} fill="#FFF0C0" opacity={0.85} />}
      {dusk && <circle cx={260} cy={640} r={80} fill="#F8C890" opacity={0.8} />}
      {/* bờ bên kia: bãi, hàng cây, cột điện cao thế mờ */}
      <path d="M0 760 Q200 730 400 748 Q620 724 820 744 Q960 734 1080 746 L1080 800 L0 800Z" fill={summer ? "#6A8A5A" : "#7A8484"} opacity={fog ? 0.45 : 0.85} />
      {[120, 300, 520, 760, 940].map((x, i) => (
        <ellipse key={x} cx={x} cy={738 - (i % 2) * 6} rx={50 + (i % 3) * 14} ry={22} fill={summer ? "#4E6E44" : "#5E6A6A"} opacity={fog ? 0.4 : 0.8} />
      ))}
      <path d="M690 760 L706 600 L722 760 M698 650 L716 650" stroke="#5A6262" strokeWidth={3} opacity={fog ? 0.3 : 0.6} fill="none" />
      {/* mặt nước */}
      <rect x={0} y={790} width={W} height={720} fill="url(#bshWater)" />
      {Array.from({ length: 16 }).map((_, i) => {
        const y = 820 + i * 42;
        const x = ((i * 173 + f * (0.6 + (i % 3) * 0.3)) % 1300) - 150;
        return <path key={i} d={`M${x} ${y} q40 -8 80 0 t80 0`} stroke={summer ? "#E8D8B0" : "#D8DEDC"} strokeWidth={2 + i * 0.25} fill="none" opacity={0.35} />;
      })}
      {dusk && <path d="M200 800 L320 800 L380 1500 L140 1500Z" fill="#F8C890" opacity={0.18} />}
      {sun && <path d="M770 800 L870 800 L940 1500 L700 1500Z" fill="#FFF0C0" opacity={0.18} />}
      {/* quầng sáng, vòng nước, sen */}
      {(has("glowFar") || has("glow") || has("mau")) && (
        <g opacity={has("glowFar") ? 0.55 * a : a}>
          <ellipse cx={540} cy={has("glowFar") ? 820 : 1000} rx={has("glowFar") ? 160 : 460} ry={has("glowFar") ? 120 : 520} fill="url(#bshGlow)" />
        </g>
      )}
      {(has("glow") || has("mau")) && (
        <g opacity={a}>
          {[0, 1, 2].map((k) => {
            const r = ((f * 1.6 + k * 70) % 210) + 40;
            return <ellipse key={k} cx={540} cy={1300} rx={r * 2.2} ry={r * 0.4} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={Math.max(0, 0.6 - r / 400)} />;
          })}
          <Sen x={380} y={1360} s={0.9} />
          <Sen x={720} y={1390} s={0.8} />
          <Sen x={600} y={1460} s={0.6} />
        </g>
      )}
      {has("mau") && <MauThoai x={540} y={1210} s={0.62} />}
      {/* sương */}
      {fog && <Suong y0={700} y1={1480} k={has("mau") ? 0.5 : 1.1} gap={has("split") || has("glow") || has("mau") || has("glowFar") ? 320 : 0} />}
      {has("split") && <path d="M520 760 L560 760 L640 1480 L440 1480Z" fill="#FFFFFF" opacity={0.08} />}
      {(sun || summer) && !fog && <Suong y0={760} y1={900} k={sun ? 0.35 : 0} />}
      {/* bậc đá bến nước */}
      {[0, 1, 2, 3, 4].map((k) => {
        const y = 1480 + k * 92;
        const inset = 160 - k * 40;
        return (
          <g key={k}>
            <path d={`M${inset} ${y} L${W - inset} ${y} L${W - inset + 40} ${y + 92} L${inset - 40} ${y + 92}Z`} fill={k % 2 ? "#7A746A" : "#8A8478"} stroke={LINE} strokeWidth={4} />
            {Array.from({ length: 6 }).map((_, i) => (
              <line key={i} x1={inset + 40 + i * ((W - 2 * inset) / 6)} y1={y + 6} x2={inset + 30 + i * ((W - 2 * inset) / 6)} y2={y + 86} stroke="#5E584E" strokeWidth={3} />
            ))}
          </g>
        );
      })}
      {/* nước vỗ bậc đá */}
      <path d={`M150 ${1482 + Math.sin(f / 12) * 4} Q540 ${1470 + Math.sin(f / 10) * 5} 930 ${1482 + Math.sin(f / 13) * 4}`} stroke="#E8ECEA" strokeWidth={6} fill="none" opacity={0.55} />
      {/* lau sậy hai bên */}
      {[[40, 1500], [90, 1540], [990, 1510], [1040, 1550]].map(([x, y], i) => (
        <g key={i}>
          {[-14, 0, 14].map((d) => (
            <path key={d} d={`M${x + d} ${y + 300} Q${x + d + Math.sin(f / 20 + i + d) * 12} ${y + 120} ${x + d * 1.6} ${y - 60}`} stroke={dusk ? "#5A4A3A" : "#6A6A4A"} strokeWidth={5} fill="none" />
          ))}
          <ellipse cx={x} cy={y - 70} rx={10} ry={30} fill={dusk ? "#C8A070" : "#D8D0B0"} opacity={0.8} />
        </g>
      ))}
      {/* nén hương kẽ đá (chiều) */}
      {dusk && <NenHuong x={720} y={1560} n={1} s={1.2} />}
      {summer && <rect width={W} height={H} fill="#FFF0C8" opacity={0.08} />}
      {fog && <rect width={W} height={H} fill="#DDE4E6" opacity={0.12} />}
    </g>
  );
};

/* ---------- Bãi sông nhìn ngược vào bờ: bãi ngô, mép bãi có GỐC GẠO to, xa là thân đê và cổng đền đèn đỏ
 * (người đứng ở bãi: y≈1720 size 560; người nấp sau gốc gạo: x≈0.62 y≈1440 size 360)
 * variants: fog (sương tảng sáng) · nap (bóng đàn ông nép sau thân cây) · sun (sương tan) ---------- */
export const BaiGao: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const fog = has("fog") || !has("sun");
  return (
    <g>
      <defs>
        <linearGradient id="bgSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={has("sun") ? "#C0D4E0" : "#7E8C9A"} />
          <stop offset="100%" stopColor={has("sun") ? "#F4ECD8" : "#CED4D6"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bgSky)" />
      {/* thân đê dài, mặt đê, cổng đền */}
      <path d="M0 860 L1080 800 L1080 900 L0 960Z" fill="#7A8A6A" opacity={0.7} />
      <path d="M0 852 L1080 792" stroke="#9A9A8A" strokeWidth={10} opacity={0.7} />
      <g transform="translate(830 760)" opacity={0.8}>
        <rect x={-40} y={-40} width={80} height={60} fill="#8A7A66" stroke={LINE} strokeWidth={2} />
        <path d="M-56 -40 L0 -70 L56 -40Z" fill="#6A4A3A" stroke={LINE} strokeWidth={2} />
        {[-30, 30].map((x) => <circle key={x} cx={x} cy={-30} r={8} fill="#E04030" />)}
        {[-30, 30].map((x) => <Glow key={x} x={x} y={-30} r={60} k={0.6} />)}
      </g>
      {/* bãi ngô nhiều lớp */}
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          {Array.from({ length: 16 }).map((_, i) => {
            const x = ((i * 74 + r * 31) % 1120) - 20;
            const y = 1000 + r * 120;
            const s = 0.6 + r * 0.25;
            const sw = Math.sin(f / 25 + i + r) * 4;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                <line x1={0} y1={0} x2={sw} y2={-160} stroke="#5A6A3A" strokeWidth={5} />
                {[-1, 1, -1].map((d, k) => (
                  <path key={k} d={`M${sw * 0.5} ${-40 - k * 40} q${d * 40} -10 ${d * 70} 20`} stroke="#6A7A44" strokeWidth={8} fill="none" strokeLinecap="round" />
                ))}
              </g>
            );
          })}
        </g>
      ))}
      {/* mép bãi đất */}
      <path d="M0 1500 Q300 1460 600 1490 Q860 1470 1080 1500 L1080 1920 L0 1920Z" fill="#8A7458" />
      {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={(i * 97) % 1080} cy={1560 + (i % 4) * 90} rx={40} ry={8} fill="#6E5A44" opacity={0.6} />)}
      {/* GỐC GẠO: thân to, rễ bạnh, cành trơ */}
      <g transform="translate(700 0)">
        <path d="M-90 1520 Q-120 1460 -70 1400 L-50 600 Q0 560 50 600 L70 1400 Q120 1460 90 1520Z" fill="#4A3E36" stroke={LINE} strokeWidth={6} />
        {[-1, 1].map((d) => <path key={d} d={`M${d * 60} 1440 Q${d * 140} 1480 ${d * 180} 1530`} stroke="#4A3E36" strokeWidth={30} fill="none" strokeLinecap="round" />)}
        {[[-1, 820, 260], [1, 760, 300], [-1, 660, 220], [1, 620, 200], [-1, 560, 160]].map(([d, y, l], i) => (
          <g key={i}>
            <path d={`M0 ${y} Q${d * l * 0.5} ${y - 80} ${d * l} ${y - 160}`} stroke="#3E342E" strokeWidth={22 - i * 3} fill="none" strokeLinecap="round" />
            <path d={`M${d * l * 0.6} ${y - 100} q${d * 40} -40 ${d * 70} -110`} stroke="#3E342E" strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
        ))}
        {/* gai sần trên thân */}
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-40 + (i % 3) * 40} ${700 + i * 50} l-8 6 l10 2Z`} fill="#2E2622" />)}
        {/* bóng người nép sau thân cây */}
        {has("nap") && (
          <g opacity={0.9}>
            <ellipse cx={-96} cy={1256} rx={26} ry={30} fill="#2A2630" />
            <path d="M-124 1290 Q-130 1360 -118 1460 L-78 1460 Q-70 1360 -72 1290Z" fill="#2A2630" />
          </g>
        )}
      </g>
      {fog && <Suong y0={700} y1={1500} k={0.6} />}
      {fog && <rect width={W} height={H} fill="#DDE2E4" opacity={0.14} />}
    </g>
  );
};

/* Nhà ống hai tầng mặt tiền ốp gạch, ban công, cửa cuốn */
const NhaOng: React.FC<{ x: number; y: number; w: number; c: string; lit?: boolean }> = ({ x, y, w, c, lit }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={-620} width={w} height={620} fill={c} stroke={LINE} strokeWidth={5} />
    <rect x={0} y={-660} width={w} height={44} fill="#B8B0A4" stroke={LINE} strokeWidth={4} />
    <rect x={30} y={-560} width={w - 60} height={170} fill={lit ? "#F0D090" : "#5A6470"} stroke={LINE} strokeWidth={4} />
    <line x1={w / 2} y1={-560} x2={w / 2} y2={-390} stroke={LINE} strokeWidth={3} />
    <rect x={10} y={-380} width={w - 20} height={16} fill="#8A8A90" />
    {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={20 + i * ((w - 40) / 8)} y1={-364} x2={20 + i * ((w - 40) / 8)} y2={-320} stroke="#6A6A70" strokeWidth={3} />)}
    <rect x={30} y={-300} width={w - 60} height={300} fill="#9AA0A8" stroke={LINE} strokeWidth={4} />
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={30} y1={-290 + i * 20} x2={w - 30} y2={-290 + i * 20} stroke="#7A8088" strokeWidth={2} />)}
  </g>
);

/* ---------- Làng ven đê Thường Tín (2015–2021): đường bê tông, nhà ống hai tầng xen nhà mái ngói cũ, cổng sắt nhà bà Hòa,
 * cột điện dây chằng chịt, thân đê phía sau (người đứng: y≈1700 size 600)
 * variants: night (đèn đường) · dawn (sáng sớm xanh, có biển dừng xe buýt) ---------- */
export const LangDe: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const dawn = has("dawn");
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#1A2234" : dawn ? "#7A8AA4" : "#BFD6E8"} />
      {!night && !dawn && <ellipse cx={800} cy={300} rx={300} ry={90} fill="#F4F8FA" opacity={0.7} />}
      {/* thân đê phía sau */}
      <path d="M0 700 L1080 660 L1080 760 L0 800Z" fill={night ? "#26302A" : "#7A9A5E"} />
      <path d="M0 694 L1080 654" stroke={night ? "#3A3A3A" : "#A8A89A"} strokeWidth={12} />
      {/* nhà ống trái */}
      <NhaOng x={-20} y={1360} w={300} c={night ? "#4A4A58" : "#E8D8C0"} lit={night} />
      {/* nhà mái ngói cũ nhà bà Hòa, cổng sắt */}
      <g transform="translate(300 1360)">
        <path d="M-10 -360 L250 -500 L520 -360Z" fill={night ? "#4A2A24" : "#A04A34"} stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={10 + i * 50} y1={-372} x2={130 + i * 25} y2={-470} stroke="#7A3424" strokeWidth={3} />)}
        <rect x={20} y={-360} width={480} height={360} fill={night ? "#4E4A48" : "#E6D8B8"} stroke={LINE} strokeWidth={5} />
        <rect x={190} y={-280} width={140} height={280} fill={night ? "#E8B060" : "#6A4A30"} stroke={LINE} strokeWidth={4} />
        {[60, 390].map((x) => <rect key={x} x={x} y={-260} width={80} height={110} fill={night ? "#D8A050" : "#4A5A6A"} stroke={LINE} strokeWidth={3} />)}
        {night && <Glow x={260} y={-140} r={260} k={0.8} />}
      </g>
      {/* tường rào, cổng sắt xanh */}
      <rect x={280} y={1360} width={560} height={150} fill={night ? "#3E3E44" : "#D0C8B8"} stroke={LINE} strokeWidth={4} />
      <rect x={460} y={1300} width={200} height={210} fill="none" stroke={night ? "#2A4A4A" : "#3A7A6A"} strokeWidth={10} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={470 + i * 30} y1={1300} x2={470 + i * 30} y2={1510} stroke={night ? "#2A4A4A" : "#3A7A6A"} strokeWidth={5} />)}
      {/* nhà ống phải */}
      <NhaOng x={850} y={1360} w={260} c={night ? "#3E4452" : "#C8D8D0"} lit={night} />
      {/* cột điện, dây */}
      <rect x={820} y={700} width={20} height={820} fill="#8A8A86" stroke={LINE} strokeWidth={3} />
      <path d="M0 760 Q420 820 830 720 Q960 760 1080 740 M0 790 Q420 850 830 760 M830 730 Q700 900 560 940" stroke="#2A2A2E" strokeWidth={3} fill="none" />
      {night && (
        <g>
          <path d="M830 760 l60 -10" stroke="#8A8A86" strokeWidth={6} />
          <ellipse cx={892} cy={756} rx={18} ry={8} fill="#FFE0A0" />
          <path d="M880 760 L1040 1900 L620 1900Z" fill="#FFD890" opacity={0.12} />
        </g>
      )}
      {/* biển dừng xe buýt */}
      {dawn && (
        <g transform="translate(150 1450)">
          <rect x={-6} y={-300} width={12} height={300} fill="#8A8A90" />
          <rect x={-70} y={-360} width={140} height={90} rx={10} fill="#2A5AA8" stroke={LINE} strokeWidth={3} />
          <text x={0} y={-300} textAnchor="middle" fontSize={34} fontWeight={800} fill="#FFF" fontFamily="sans-serif">BUS</text>
        </g>
      )}
      {/* đường bê tông */}
      <rect x={0} y={1500} width={W} height={420} fill={night ? "#3A3A40" : "#B8B4AC"} />
      <path d="M0 1520 L1080 1520" stroke={night ? "#2A2A2E" : "#9A968E"} strokeWidth={6} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 200} y1={1500} x2={i * 200 - 60} y2={1920} stroke={night ? "#2E2E34" : "#A8A49C"} strokeWidth={3} />)}
      {/* xe Wave dựng */}
      <g transform="translate(900 1640)">
        <circle cx={-60} cy={40} r={34} fill="#222" />
        <circle cx={70} cy={40} r={34} fill="#222" />
        <path d="M-60 40 L-10 -20 L60 -20 L70 40 M-10 -20 L-30 -60 L-60 -60" stroke="#B02A2A" strokeWidth={14} fill="none" strokeLinejoin="round" />
        <rect x={0} y={-40} width={70} height={20} rx={8} fill="#2A2A2A" />
      </g>
      {dawn && <rect width={W} height={H} fill="#1A2A4A" opacity={0.18} />}
      {/* gió nhẹ lá cây */}
      <g transform={`translate(${Math.sin(f / 40) * 3} 0)`} opacity={0.9}>
        <ellipse cx={1010} cy={680} rx={120} ry={90} fill={night ? "#1E2A22" : "#5E8A4A"} />
      </g>
    </g>
  );
};

/* ---------- Gian giữa nhà bà Hòa (2015–2021): tường vôi vàng, ban thờ treo có ảnh bố chồng, ảnh cưới, tủ ti vi,
 * quạt cây, phản gỗ bên trái, ghế nhựa, nền gạch hoa, cửa ra hiên bên phải
 * (ngồi chiếu: sit y≈1640; ngồi phản: sit x≈0.2 y≈1560; đứng: y≈1720 size 600)
 * variants: meal (mâm cơm trên chiếu) · feast (đám giỗ: hai mâm cỗ, chiếu dài) · night (đèn tuýp, ngoài cửa tối) · smoke (hương đang cháy) · baby (2021: nôi nhỏ cạnh phản) ---------- */
export const NhaHoa: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const Mam = ({ x, y, big }: { x: number; y: number; big?: boolean }) => (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={0} rx={big ? 200 : 170} ry={big ? 56 : 48} fill="#C8A060" stroke={LINE} strokeWidth={4} />
      <ellipse cx={0} cy={-6} rx={big ? 180 : 150} ry={big ? 46 : 38} fill="#D8B070" />
      {(big ? [[-110, -10, "#E8D8B0"], [-40, -20, "#C86A3A"], [40, -18, "#7AA05A"], [110, -8, "#E0C070"], [0, 10, "#F0EAD8"]] : [[-80, -8, "#F0EAD8"], [0, -16, "#C86A3A"], [80, -6, "#7AA05A"]]).map(([dx, dy, c], i) => (
        <g key={i}>
          <ellipse cx={dx as number} cy={dy as number} rx={36} ry={12} fill="#F4F4F0" stroke={LINE} strokeWidth={2} />
          <ellipse cx={dx as number} cy={(dy as number) - 4} rx={26} ry={8} fill={c as string} />
        </g>
      ))}
      <rect x={-12} y={-50} width={24} height={44} rx={6} fill="#E8E4DC" stroke={LINE} strokeWidth={2} />
    </g>
  );
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#8A8264" : "#E8D9A6"} />
      {/* vết ố tường */}
      {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={(i * 263) % 1080} cy={300 + ((i * 197) % 700)} rx={80} ry={30} fill={night ? "#7A7258" : "#D8C890"} opacity={0.4} />)}
      {/* đèn tuýp */}
      <rect x={380} y={140} width={320} height={18} rx={8} fill={night ? "#F8FAF0" : "#E8ECE4"} stroke={LINE} strokeWidth={3} />
      {night && <ellipse cx={540} cy={170} rx={420} ry={140} fill="#F8FAF0" opacity={0.18} />}
      {/* ban thờ treo */}
      <g transform="translate(540 520)">
        <rect x={-230} y={-40} width={460} height={60} fill="#7A2A1E" stroke={LINE} strokeWidth={5} />
        <path d="M-230 20 L-190 70 L190 70 L230 20Z" fill="#5A1E16" stroke={LINE} strokeWidth={4} />
        <rect x={-70} y={-230} width={140} height={180} fill="#E8E0D0" stroke="#C8A040" strokeWidth={10} />
        <ellipse cx={0} cy={-160} rx={40} ry={48} fill="#8A8478" />
        <path d="M-50 -60 Q0 -110 50 -60Z" fill="#5A5650" />
        <path d="M-50 -60 L50 -60 L40 -110 L-40 -110Z" fill="#6A665E" opacity={0.6} />
        <path d="M-40 -40 L40 -40 L30 -10 L-30 -10Z" fill="#C8B88A" stroke={LINE} strokeWidth={3} />
        {[-170, 170].map((x) => (
          <g key={x}>
            <rect x={x - 10} y={-110} width={20} height={70} fill="#E8C040" stroke={LINE} strokeWidth={2} />
            <ellipse cx={x} cy={-116} rx={8} ry={12} fill="#FF5A3A" opacity={0.85} />
          </g>
        ))}
        <rect x={-150} y={-90} width={60} height={50} fill="#E8E4D4" stroke={LINE} strokeWidth={2} />
        <ellipse cx={120} cy={-56} rx={36} ry={20} fill="#E8A030" stroke={LINE} strokeWidth={2} />
        {has("smoke") &&
          [0, 1, 2].map((k) => (
            <path key={k} d={`M${(k - 1) * 8} -46 q${10 + Math.sin(f / 15 + k) * 10} -60 -6 -130 q-14 -60 ${8 + Math.sin(f / 19 + k) * 10} -140`} stroke="#F4F2EC" strokeWidth={5} fill="none" opacity={0.45} />
          ))}
      </g>
      {/* ảnh cưới */}
      <g transform="translate(140 420)">
        <rect x={-90} y={-120} width={180} height={240} fill="#F4F0E8" stroke="#B89040" strokeWidth={12} />
        <ellipse cx={-30} cy={-20} rx={30} ry={36} fill="#E8C8A8" />
        <ellipse cx={30} cy={-24} rx={30} ry={36} fill="#E8C8A8" />
        <path d="M-70 110 Q-30 20 0 40 Q30 20 70 110Z" fill="#FFFFFF" />
        <path d="M10 110 Q30 30 70 110Z" fill="#2A2A3A" />
      </g>
      {/* lịch treo tường */}
      <g transform="translate(900 360)">
        <rect x={-70} y={-90} width={140} height={180} fill="#F4F2EC" stroke={LINE} strokeWidth={3} />
        <rect x={-70} y={-90} width={140} height={50} fill="#C83A2A" />
        <text x={0} y={30} textAnchor="middle" fontSize={64} fontWeight={800} fill="#C83A2A" fontFamily="sans-serif">15</text>
      </g>
      {/* cửa ra hiên bên phải */}
      <rect x={880} y={620} width={200} height={720} fill={night ? "#141A28" : "#CFE2EA"} stroke={LINE} strokeWidth={6} />
      {!night && <path d="M880 1340 L1080 1340 L1080 1920 L760 1920Z" fill="#FFF8E0" opacity={0.18} />}
      {/* tủ ti vi, ti vi màn phẳng */}
      <rect x={600} y={1000} width={260} height={300} fill="#6A4A30" stroke={LINE} strokeWidth={5} />
      <rect x={620} y={850} width={220} height={140} rx={6} fill="#1A1A20" stroke={LINE} strokeWidth={4} />
      {/* quạt cây */}
      <g transform={`translate(860 1100)`}>
        <line x1={0} y1={0} x2={0} y2={240} stroke="#E8E8EC" strokeWidth={10} />
        <ellipse cx={0} cy={240} rx={50} ry={14} fill="#E8E8EC" stroke={LINE} strokeWidth={3} />
        <circle cx={0} cy={-20} r={70} fill="#D8E4EC" stroke={LINE} strokeWidth={4} opacity={0.9} />
        <g transform={`translate(0 -20) rotate(${(f * 25) % 360})`}>
          {[0, 120, 240].map((d) => <ellipse key={d} cx={0} cy={-34} rx={18} ry={32} fill="#9AB8D0" transform={`rotate(${d})`} />)}
        </g>
      </g>
      {/* phản gỗ bên trái */}
      <rect x={-20} y={1420} width={440} height={80} fill="#7A5030" stroke={LINE} strokeWidth={5} />
      {[20, 380].map((x) => <rect key={x} x={x} y={1500} width={24} height={90} fill="#5A3A22" />)}
      {/* nền gạch hoa */}
      <rect x={0} y={1340} width={W} height={580} fill="#C89A78" opacity={0.0} />
      <rect x={0} y={1580} width={W} height={340} fill={night ? "#8A6A5A" : "#C89070"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={`a${i}`} x1={0} y1={1600 + i * 60} x2={W} y2={1600 + i * 60} stroke="#A87058" strokeWidth={3} />)}
      {Array.from({ length: 12 }).map((_, i) => <line key={`b${i}`} x1={i * 100} y1={1580} x2={i * 100 - 40} y2={1920} stroke="#A87058" strokeWidth={3} />)}
      {Array.from({ length: 20 }).map((_, i) => <circle key={`c${i}`} cx={50 + (i % 10) * 100} cy={1630 + Math.floor(i / 10) * 120} r={14} fill="#E0B898" opacity={0.6} />)}
      {/* chiếu, mâm */}
      {(has("meal") || has("feast")) && <rect x={has("feast") ? 60 : 260} y={1660} width={has("feast") ? 960 : 560} height={180} fill="#D8C080" stroke="#A88A48" strokeWidth={4} />}
      {has("meal") && <Mam x={540} y={1740} />}
      {has("feast") && (
        <>
          <Mam x={320} y={1740} big />
          <Mam x={780} y={1750} big />
        </>
      )}
      {/* ghế nhựa */}
      {!has("feast") && (
        <g transform="translate(560 1590)">
          <rect x={-50} y={-60} width={100} height={14} rx={6} fill="#2A6AB0" stroke={LINE} strokeWidth={3} />
          <path d="M-46 -46 L-56 40 M46 -46 L56 40" stroke="#2A6AB0" strokeWidth={10} />
          <rect x={-46} y={-140} width={92} height={80} rx={14} fill="#2A6AB0" stroke={LINE} strokeWidth={3} opacity={0.95} />
        </g>
      )}
      {/* nôi */}
      {has("baby") && (
        <g transform="translate(300 1640)">
          <path d="M-90 -40 Q0 40 90 -40" stroke="#B88A50" strokeWidth={10} fill="#F0E4C8" />
          <ellipse cx={0} cy={-38} rx={90} ry={16} fill="none" stroke="#B88A50" strokeWidth={6} />
        </g>
      )}
      {night && <rect width={W} height={H} fill="#1A1A2A" opacity={0.12} />}
    </g>
  );
};

/* ---------- Buồng hai vợ chồng: giường gỗ chăn hoa, cửa sổ có đèn đường hắt vào, lịch tờ trên tường,
 * mắc áo đứng góc phải (ngồi mép giường: sit x≈0.42 y≈1600 size 540; nằm: lie x≈0.5 y≈1360)
 * variants: night · ao (bộ khăn áo trắng treo trên mắc, như người đứng ở chân giường) · lich (lịch có ngày khoanh đỏ rồi gạch) ---------- */
export const BuongVoChong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night") || has("ao");
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#2A2E40" : "#D8CCB0"} />
      {/* cửa sổ khung nhôm kính */}
      <rect x={120} y={360} width={300} height={360} fill={night ? "#0E1424" : "#BFD6E2"} stroke="#8A8A90" strokeWidth={12} />
      <line x1={270} y1={360} x2={270} y2={720} stroke="#8A8A90" strokeWidth={8} />
      {night && <ellipse cx={200} cy={420} rx={30} ry={14} fill="#FFE0A0" opacity={0.8} />}
      {night && <path d="M120 720 L420 720 L760 1920 L300 1920Z" fill="#FFE2A8" opacity={0.12} />}
      {/* rèm */}
      <path d={`M100 340 Q${130 + Math.sin(f / 30) * 6} 540 110 760 L150 760 Q170 540 150 340Z`} fill={night ? "#4A3A5A" : "#B88AA8"} />
      {/* lịch tờ */}
      <g transform="translate(560 420)">
        <rect x={-80} y={-110} width={160} height={210} fill={night ? "#8A8A8A" : "#F4F2EC"} stroke={LINE} strokeWidth={3} />
        <rect x={-80} y={-110} width={160} height={50} fill="#C83A2A" />
        {Array.from({ length: 20 }).map((_, i) => <rect key={i} x={-66 + (i % 5) * 28} y={-44 + Math.floor(i / 5) * 32} width={18} height={14} fill="#9A9A9A" opacity={0.5} />)}
        {has("lich") && (
          <g>
            <circle cx={-10} cy={4} r={22} fill="none" stroke="#D02020" strokeWidth={5} />
            <path d="M-34 24 L16 -18" stroke="#D02020" strokeWidth={5} />
          </g>
        )}
      </g>
      {/* giường */}
      <rect x={60} y={1120} width={700} height={110} fill="#7A5030" stroke={LINE} strokeWidth={6} />
      <rect x={40} y={900} width={60} height={420} fill="#6A4026" stroke={LINE} strokeWidth={5} />
      <path d="M90 1100 Q420 1060 760 1110 L760 1240 L90 1240Z" fill={night ? "#7A4A5A" : "#D86A7A"} stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={140 + i * 64} cy={1160 + (i % 2) * 30} r={14} fill={night ? "#A07A8A" : "#F4C8D0"} />)}
      <ellipse cx={180} cy={1090} rx={90} ry={34} fill="#F0EAE0" stroke={LINE} strokeWidth={3} />
      <rect x={60} y={1230} width={700} height={120} fill="#5E3E26" stroke={LINE} strokeWidth={5} />
      {/* mắc áo đứng và bộ khăn áo trắng */}
      <g transform="translate(900 0)">
        <line x1={0} y1={560} x2={0} y2={1560} stroke="#5A3A22" strokeWidth={14} />
        <path d="M-80 1560 L0 1500 L80 1560" stroke="#5A3A22" strokeWidth={12} fill="none" />
        <path d="M-50 590 L0 560 L50 590" stroke="#5A3A22" strokeWidth={10} fill="none" />
        {has("ao") && (
          <g opacity={0.95}>
            <ellipse cx={0} cy={620} rx={56} ry={30} fill="#F4F6F8" stroke={LINE} strokeWidth={4} />
            <path d={`M-90 660 Q-120 1000 -110 ${1400 + Math.sin(f / 26) * 6} L110 ${1400 - Math.sin(f / 26) * 6} Q120 1000 90 660 Q0 630 -90 660Z`} fill="#F2F4F6" stroke={LINE} strokeWidth={4} />
            <path d="M-50 666 L0 760 L50 666" stroke="#E3B23C" strokeWidth={8} fill="none" />
            <path d="M-110 1400 L110 1400" stroke="#E3B23C" strokeWidth={8} />
            <path d="M-90 680 Q-150 860 -130 1020 L-96 1020 Q-100 860 -70 720Z" fill="#EEF0F2" stroke={LINE} strokeWidth={3} />
            <path d="M90 680 Q150 860 130 1020 L96 1020 Q100 860 70 720Z" fill="#EEF0F2" stroke={LINE} strokeWidth={3} />
          </g>
        )}
      </g>
      {/* nền */}
      <rect x={0} y={1460} width={W} height={460} fill={night ? "#3A3440" : "#B89A80"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1480 + i * 70} x2={W} y2={1480 + i * 70} stroke={night ? "#2E2A34" : "#A08268"} strokeWidth={3} />)}
      {night && <rect width={W} height={H} fill="#0A0E1E" opacity={0.25} />}
    </g>
  );
};

/* ---------- Hiên nhà đêm: bậc thềm lát gạch, cột, cửa trong nhà hắt sáng vàng, chậu cây, sân tối
 * (ngồi bậc thềm: sit x≈0.4 y≈1640 size 560; đứng ở cửa: x≈0.8 y≈1460 size 560) ---------- */
export const HienNha: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#141A28" />
      {/* tường hiên, cửa hắt sáng */}
      <rect x={0} y={300} width={W} height={1100} fill="#4A4640" />
      <rect x={700} y={560} width={260} height={840} fill="#E8B868" stroke={LINE} strokeWidth={6} />
      <path d="M700 1400 L960 1400 L1080 1920 L520 1920Z" fill="#FFD890" opacity={0.18} />
      <Glow x={830} y={900} r={420} k={0.8} />
      <rect x={140} y={620} width={200} height={240} fill="#2A2E3A" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={160 + i * 50} y1={620} x2={160 + i * 50} y2={860} stroke="#6A6A70" strokeWidth={5} />)}
      {/* cột hiên */}
      {[60, 620].map((x) => <rect key={x} x={x} y={300} width={50} height={1110} fill="#6A645A" stroke={LINE} strokeWidth={4} />)}
      <rect x={0} y={260} width={W} height={60} fill="#5A4A3A" stroke={LINE} strokeWidth={4} />
      {/* bậc thềm */}
      {[0, 1, 2].map((k) => <rect key={k} x={-20} y={1400 + k * 90} width={1120} height={90} fill={k % 2 ? "#6A5E54" : "#7A6E62"} stroke={LINE} strokeWidth={4} />)}
      {/* chậu cây */}
      <g transform="translate(980 1380)">
        <path d="M-50 0 L50 0 L40 80 L-40 80Z" fill="#8A4A30" stroke={LINE} strokeWidth={3} />
        {[-30, 0, 30].map((d, i) => <path key={i} d={`M0 0 Q${d + Math.sin(f / 30 + i) * 4} -80 ${d * 2} -140`} stroke="#3A5A34" strokeWidth={10} fill="none" />)}
      </g>
      {/* sân tối, côn trùng */}
      <rect x={0} y={1670} width={W} height={250} fill="#1E1E26" />
      {Array.from({ length: 6 }).map((_, i) => (
        <circle key={i} cx={760 + Math.sin(f / 9 + i * 2) * 60 + i * 20} cy={760 + Math.cos(f / 11 + i) * 50} r={3} fill="#FFE8A0" opacity={0.6} />
      ))}
    </g>
  );
};

/* ---------- Mặt đê và đền Mẫu ven đê: đường nhựa trên đê, cổng đền nhỏ đèn lồng đỏ bên phải, sông dưới chân đê bên trái
 * (người đi trên đê: y≈1620 size 560)
 * variants: moon (đêm rằm, trăng tròn soi sông) · dawn4 (bốn giờ sáng: xanh tối, sương, đền sáng nến, bóng người trong điện) · day ---------- */
export const DeDen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const moon = has("moon");
  const dawn = has("dawn4");
  const dark = moon || dawn;
  return (
    <g>
      <rect width={W} height={H} fill={moon ? "#101A30" : dawn ? "#2A3A56" : "#BCD4E4"} />
      {moon && (
        <g>
          <circle cx={240} cy={300} r={90} fill="#F4ECC8" />
          <circle cx={240} cy={300} r={150} fill="#F4ECC8" opacity={0.12} />
        </g>
      )}
      {/* sông dưới chân đê bên trái */}
      <path d="M0 900 L520 900 L380 1380 L0 1380Z" fill={dark ? "#1A2434" : "#9AA4A0"} />
      {moon && <path d={`M200 920 L280 920 L260 1360 L170 1360Z`} fill="#F4ECC8" opacity={0.25 + Math.sin(f / 20) * 0.05} />}
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${40 + ((i * 70 + f) % 300)} ${960 + i * 70} q30 -6 60 0`} stroke={dark ? "#4A5A70" : "#C8D0CC"} strokeWidth={3} fill="none" />)}
      {/* bãi xa */}
      <path d="M0 880 Q260 860 520 900 L0 900Z" fill={dark ? "#1E2A26" : "#7A9466"} />
      {/* mái dốc đê */}
      <path d="M520 900 L1080 860 L1080 1380 L380 1380Z" fill={dark ? "#22302A" : "#6E8E58"} />
      {/* cổng đền ven đê */}
      <g transform="translate(830 1300)">
        <rect x={-150} y={-260} width={300} height={260} fill={dark ? "#4A3E36" : "#D8C8A8"} stroke={LINE} strokeWidth={5} />
        <path d="M-190 -260 Q0 -330 190 -260 L170 -240 Q0 -300 -170 -240Z" fill={dark ? "#3A2A26" : "#8A3A2A"} stroke={LINE} strokeWidth={4} />
        <path d="M-190 -260 q-20 -20 -10 -44 M190 -260 q20 -20 10 -44" stroke={dark ? "#3A2A26" : "#8A3A2A"} strokeWidth={10} fill="none" />
        <rect x={-60} y={-190} width={120} height={190} fill={dawn ? "#F0C070" : dark ? "#2A2420" : "#5A3A28"} stroke={LINE} strokeWidth={4} />
        {dawn &&
          [-30, 0, 30].map((x, i) => (
            <g key={x} opacity={0.6}>
              <ellipse cx={x} cy={-120 + Math.sin(f / 30 + i) * 2} rx={12} ry={14} fill="#3A2A20" />
              <path d={`M${x - 16} -104 L${x + 16} -104 L${x + 18} -40 L${x - 18} -40Z`} fill="#3A2A20" />
            </g>
          ))}
        {[-110, 110].map((x) => (
          <g key={x}>
            <line x1={x} y1={-260} x2={x} y2={-230} stroke="#2A2A2A" strokeWidth={3} />
            <ellipse cx={x} cy={-200 + Math.sin(f / 25 + x) * 3} rx={26} ry={32} fill="#D83A2A" stroke={LINE} strokeWidth={3} />
            <rect x={x - 10} y={-172} width={20} height={10} fill="#E8B040" />
          </g>
        ))}
        {dark && [-110, 110].map((x) => <Glow key={x} x={x} y={-200} r={160} k={0.9} />)}
        {dawn && <Glow x={0} y={-100} r={300} k={0.9} />}
      </g>
      {/* mặt đê: đường nhựa chạy ngang */}
      <path d="M0 1380 L1080 1380 L1080 1560 L0 1560Z" fill={dark ? "#2E2E34" : "#6A6A6E"} />
      <path d="M0 1470 L1080 1470" stroke={dark ? "#5A5A50" : "#E8E4D0"} strokeWidth={6} strokeDasharray="60 50" />
      {/* mái đê phía làng */}
      <path d="M0 1560 L1080 1560 L1080 1920 L0 1920Z" fill={dark ? "#1E2822" : "#7A9A5E"} />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${(i * 37) % 1080} ${1600 + (i % 6) * 50} l6 -20 l6 20`} stroke={dark ? "#2E3A2E" : "#5E7A44"} strokeWidth={3} fill="none" />)}
      {dawn && <Suong y0={900} y1={1500} k={0.6} />}
      {dawn && <rect width={W} height={H} fill="#1A2A4A" opacity={0.15} />}
    </g>
  );
};

/* ---------- Trong xe buýt chiều: hàng ghế nệm xanh, tay vịn, cửa kính nhìn đường đê và bãi lùi lại, nắng chiều
 * (ngồi hàng ghế: sit x≈0.3/0.5/0.72 y≈1600 size 520) ---------- */
export const XeBuyt: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#5A6470" />
      {/* cửa kính dài */}
      <rect x={0} y={300} width={W} height={620} fill="#E8D8B0" />
      <g>
        <rect x={0} y={680} width={W} height={240} fill="#8AA060" />
        <path d="M0 640 L1080 640 L1080 700 L0 700Z" fill="#7A8A6A" />
        {Array.from({ length: 8 }).map((_, i) => {
          const x = ((i * 220 - f * 6) % 1760) + 1200;
          return (
            <g key={i} transform={`translate(${(x % 1760) - 340} 0)`}>
              <line x1={0} y1={420} x2={0} y2={700} stroke="#6A6A66" strokeWidth={8} />
              <ellipse cx={60} cy={600} rx={70} ry={60} fill="#5E7A44" />
            </g>
          );
        })}
      </g>
      {[0, 360, 720].map((x) => <rect key={x} x={x} y={300} width={24} height={620} fill="#3A3A40" />)}
      <rect x={0} y={280} width={W} height={30} fill="#3A3A40" />
      <rect x={0} y={910} width={W} height={30} fill="#3A3A40" />
      {/* nắng chiều chéo vào */}
      <path d="M200 920 L800 920 L1080 1920 L400 1920Z" fill="#FFD890" opacity={0.15} />
      {/* tay vịn trần */}
      <line x1={0} y1={220} x2={W} y2={220} stroke="#C8C8CC" strokeWidth={12} />
      {[160, 480, 800].map((x) => <path key={x} d={`M${x} 220 l0 50 q-20 10 0 40 q20 -30 0 -40`} stroke="#E8E4D0" strokeWidth={6} fill="none" />)}
      {/* ghế */}
      <rect x={0} y={1180} width={W} height={340} fill="#2A6A8A" stroke={LINE} strokeWidth={5} />
      {[270, 540, 810].map((x) => <line key={x} x1={x} y1={1180} x2={x} y2={1520} stroke="#1E4E66" strokeWidth={6} />)}
      <rect x={0} y={1500} width={W} height={120} fill="#245A76" stroke={LINE} strokeWidth={4} />
      <rect x={0} y={1620} width={W} height={300} fill="#3A3A40" />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={1640 + i * 30} x2={W} y2={1640 + i * 30} stroke="#2E2E34" strokeWidth={3} />)}
      <rect width={W} height={H} fill="#FFE0A0" opacity={0.05 + Math.sin(f / 9) * 0.01} />
    </g>
  );
};

/* ---------- Cận cảnh ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => (
  <>
    <defs>
      <radialGradient id={`cgmt${c.slice(1)}`} cx="50%" cy="50%" r="62%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#cgmt${c.slice(1)})`} />
  </>
);
const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string }> = ({ x, y, r = 0, s = 1, c = "#C8946A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 120 L-50 0 Q-50 -30 -30 -40 L40 -40 Q60 -30 60 0 L70 120Z" fill={c} stroke={LINE} strokeWidth={4} />
    {[-36, -12, 12, 36].map((dx, i) => <path key={i} d={`M${dx} -36 q-4 -50 6 -60 q12 2 10 60`} fill={c} stroke={LINE} strokeWidth={3} />)}
    {[-20, 10, 30].map((dx, i) => <path key={i} d={`M${dx - 14} ${10 + i * 20} q14 6 28 0`} stroke="#8A5A3A" strokeWidth={2} fill="none" />)}
  </g>
);

const SoTietKiem: React.FC = () => (
  <g>
    <NenCan c="#6A5A48" />
    <g transform="translate(540 1000) rotate(-6)">
      <rect x={-300} y={-220} width={600} height={440} fill="#E8DCC0" stroke={LINE} strokeWidth={6} />
      <rect x={-300} y={-220} width={600} height={90} fill="#2A6A3A" />
      <text x={0} y={-160} textAnchor="middle" fontSize={44} fontWeight={800} fill="#F4F0E0" fontFamily="sans-serif">SỔ TIẾT KIỆM</text>
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-260} y1={-80 + i * 60} x2={260} y2={-80 + i * 60} stroke="#B8A888" strokeWidth={3} />)}
      <text x={-240} y={-20} fontSize={34} fill="#3A3A4A" fontFamily="sans-serif">Số dư:</text>
      <text x={240} y={100} textAnchor="end" fontSize={64} fontWeight={800} fill="#2A2A3A" fontFamily="sans-serif">60.000.000</text>
      <path d="M-280 210 Q-200 190 -100 214 L-290 214Z" fill="#C8B898" />
    </g>
    <Tay x={220} y={1280} r={20} s={1.5} c="#B8845A" />
    <Tay x={860} y={1300} r={-20} s={1.5} c="#B8845A" />
  </g>
);

const LichGach: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [30, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#B8A888" />
      <g transform="translate(540 960)">
        <rect x={-340} y={-460} width={680} height={900} fill="#F4F2EC" stroke={LINE} strokeWidth={6} />
        <rect x={-340} y={-460} width={680} height={150} fill="#C83A2A" />
        <text x={0} y={-360} textAnchor="middle" fontSize={64} fontWeight={800} fill="#FFF" fontFamily="sans-serif">THÁNG 10</text>
        {Array.from({ length: 30 }).map((_, i) => (
          <text key={i} x={-280 + (i % 6) * 112} y={-220 + Math.floor(i / 6) * 120} textAnchor="middle" fontSize={44} fill="#4A4A52" fontFamily="sans-serif">
            {i + 1}
          </text>
        ))}
        <circle cx={-280 + (13 % 6) * 112} cy={-232 + Math.floor(13 / 6) * 120} r={50} fill="none" stroke="#D02020" strokeWidth={8} />
        <path d={`M${-330 + (13 % 6) * 112} ${-200 + Math.floor(13 / 6) * 120} L${-330 + (13 % 6) * 112 + 100 * t} ${-200 + Math.floor(13 / 6) * 120 - 70 * t}`} stroke="#D02020" strokeWidth={9} strokeLinecap="round" />
      </g>
    </g>
  );
};

const ViGiay: React.FC = () => (
  <g>
    <NenCan c="#3A3448" />
    <g transform="translate(540 1040)">
      <path d="M-300 -160 L300 -160 L300 200 L-300 200Z" fill="#5A3A26" stroke={LINE} strokeWidth={6} />
      <path d="M-300 -160 L300 -160 L280 -100 L-280 -100Z" fill="#4A2E1E" />
      {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={-260 + i * 104} cy={186} r={4} fill="#8A6A4A" />)}
      <g transform="translate(20 -150) rotate(-8)">
        <rect x={-150} y={-180} width={300} height={200} fill="#F2F0E8" stroke={LINE} strokeWidth={4} />
        <line x1={0} y1={-180} x2={0} y2={20} stroke="#C8C4B8" strokeWidth={3} />
        <line x1={-150} y1={-80} x2={150} y2={-80} stroke="#C8C4B8" strokeWidth={3} />
        {[0, 1, 2].map((i) => <line key={i} x1={-120} y1={-150 + i * 26} x2={-20} y2={-150 + i * 26} stroke="#A8A4A0" strokeWidth={4} />)}
      </g>
    </g>
    <Tay x={300} y={1340} r={24} s={1.4} c="#C08A60" />
  </g>
);

const PhieuXN: React.FC = () => (
  <g>
    <NenCan c="#8A9098" />
    <g transform="translate(540 980) rotate(3)">
      <rect x={-360} y={-520} width={720} height={1000} fill="#F8F8F4" stroke={LINE} strokeWidth={6} />
      <line x1={-360} y1={-30} x2={360} y2={-30} stroke="#D8D8D0" strokeWidth={4} />
      <text x={-320} y={-450} fontSize={30} fontWeight={700} fill="#2A4A8A" fontFamily="sans-serif">BỆNH VIỆN · HÀ NỘI</text>
      <text x={0} y={-360} textAnchor="middle" fontSize={40} fontWeight={800} fill="#1A1A22" fontFamily="sans-serif">PHIẾU KẾT QUẢ XÉT NGHIỆM</text>
      <text x={-320} y={-290} fontSize={28} fill="#4A4A52" fontFamily="sans-serif">Ngày ... tháng 12 năm 2017</text>
      <text x={-320} y={-220} fontSize={34} fontWeight={700} fill="#1A1A22" fontFamily="sans-serif">Tinh dịch đồ</text>
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i}>
          <rect x={-320} y={-180 + i * 56} width={260} height={14} fill="#B8B8C0" />
          <rect x={60} y={-180 + i * 56} width={180 + (i % 3) * 30} height={14} fill="#9A9AA4" />
        </g>
      ))}
      <path d="M-300 260 q40 -30 80 0 t80 -6 t80 10 t80 -8 t80 6" stroke="#2A3A8A" strokeWidth={5} fill="none" />
      <path d="M-300 320 q40 -24 80 4 t80 -10 t80 8 t80 -4" stroke="#2A3A8A" strokeWidth={5} fill="none" />
      <circle cx={220} cy={400} r={56} fill="none" stroke="#C83A3A" strokeWidth={5} opacity={0.7} />
      {/* nếp gấp tư */}
      <line x1={0} y1={-520} x2={0} y2={480} stroke="#E0E0D8" strokeWidth={4} />
    </g>
    <Tay x={180} y={1460} r={30} s={1.4} c="#D8A47A" />
  </g>
);

const KhayAo: React.FC = () => (
  <g>
    <NenCan c="#8A3A2A" />
    <g transform="translate(540 1060)">
      <ellipse cx={0} cy={60} rx={400} ry={120} fill="#B8382A" stroke={LINE} strokeWidth={6} />
      <ellipse cx={0} cy={40} rx={370} ry={100} fill="#D8A030" />
      <rect x={-260} y={-60} width={520} height={110} rx={10} fill="#F4F6F8" stroke={LINE} strokeWidth={5} />
      <rect x={-260} y={-130} width={520} height={80} rx={10} fill="#EEF0F2" stroke={LINE} strokeWidth={4} />
      <path d="M-260 -10 L260 -10" stroke="#E3B23C" strokeWidth={10} />
      <path d="M-200 -130 L-200 50" stroke="#E3B23C" strokeWidth={6} />
      <path d="M-180 -210 Q0 -260 180 -210 L180 -140 L-180 -140Z" fill="#C8302A" stroke={LINE} strokeWidth={4} />
    </g>
    <Glow x={540} y={700} r={500} k={0.7} />
  </g>
);

const TrapAo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#6A4A30" />
      <g transform="translate(540 1080)">
        <rect x={-340} y={-120} width={680} height={340} fill="#7A3A22" stroke={LINE} strokeWidth={6} />
        <path d="M-340 -120 L340 -120 L300 -260 L-300 -260Z" fill="#8A4428" stroke={LINE} strokeWidth={6} transform={`rotate(${-6 + Math.sin(f / 40)} -340 -120)`} />
        <rect x={-300} y={-110} width={600} height={120} fill="#F4F6F8" stroke={LINE} strokeWidth={4} />
        <path d="M-300 -50 L300 -50" stroke="#E3B23C" strokeWidth={8} />
        {[-200, 0, 200].map((x) => <path key={x} d={`M${x} 120 l40 0 l-20 30Z`} fill="#D8A030" />)}
      </g>
      <Glow x={540} y={980} r={360} k={0.6} />
    </g>
  );
};

const BanThoTamToa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#5A2A1E" />
      {/* ba khám thờ: đỏ, xanh, trắng buông rèm */}
      {[
        [-300, "#B8302A"],
        [0, "#2E6A8A"],
        [300, "#F0F2F4"],
      ].map(([dx, c], i) => (
        <g key={i} transform={`translate(${540 + (dx as number)} 900)`}>
          <rect x={-130} y={-360} width={260} height={480} fill="#3A1E16" stroke="#C8A040" strokeWidth={10} />
          <path d={`M-120 -350 Q0 -300 120 -350 L120 ${100 + Math.sin(f / 30 + i) * 4} L-120 100Z`} fill={c as string} opacity={0.92} />
          {Array.from({ length: 6 }).map((_, k) => <line key={k} x1={-100 + k * 40} y1={-330} x2={-100 + k * 40} y2={100} stroke="#000" strokeWidth={2} opacity={0.12} />)}
        </g>
      ))}
      <rect x={120} y={1060} width={840} height={60} fill="#7A2A1E" stroke={LINE} strokeWidth={5} />
      <g transform="translate(540 1060)">
        <path d="M-60 0 Q-56 -70 0 -76 Q56 -70 60 0Z" fill="#C8A060" stroke={LINE} strokeWidth={4} />
        {[-12, 0, 12].map((x, k) => (
          <g key={x}>
            <line x1={x} y1={-70} x2={x * 1.3} y2={-170} stroke="#B03A2A" strokeWidth={4} />
            <path d={`M${x * 1.3} -176 q${6 + Math.sin(f / 20 + k) * 4} -80 -2 -170 q-8 -80 ${4 + Math.sin(f / 24 + k) * 4} -170`} stroke="#F4F2EC" strokeWidth={4} fill="none" opacity={0.5} />
          </g>
        ))}
      </g>
      {[200, 880].map((x) => <Glow key={x} x={x} y={1000} r={200} k={0.8} />)}
    </g>
  );
};

const CLOSEUP_MT_LIST: Record<string, [string, React.FC]> = {
  soTietKiem: ["hai bàn tay chai mở sổ tiết kiệm bưu điện, số dư 60.000.000", SoTietKiem],
  lichGach: ["lịch tờ tháng 10, ngày khoanh đỏ rồi bị gạch", LichGach],
  viGiay: ["ví da cũ, tờ giấy gấp tư rút ra một nửa", ViGiay],
  phieuXN: ["phiếu kết quả xét nghiệm bệnh viện Hà Nội cuối 2017, 'Tinh dịch đồ', kết luận viết tay không đọc rõ", PhieuXN],
  khayAo: ["bộ khăn áo trắng viền vàng gấp trên khay sơn, khăn đỏ", KhayAo],
  trapAo: ["tráp gỗ hé nắp, bộ áo trắng gấp ngay ngắn bên trong", TrapAo],
  banThoTamToa: ["ban thờ Tam tòa: ba khám rèm đỏ, xanh, trắng, bát hương khói bay thẳng", BanThoTamToa],
};
export const CLOSEUP_MT = Object.keys(CLOSEUP_MT_LIST);
export const CLOSEUP_MT_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_MT_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupMT: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_MT_LIST[item]?.[1];
  return C ? <C /> : null;
};
