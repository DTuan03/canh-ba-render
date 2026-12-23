import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Candle, FLOOR_Y, H, W, WoodFloor } from "./Backgrounds";
import { LINE } from "./Character";
import { HomeYard } from "./Scenery2";
import { DenInside, DenMau } from "./Scenery3";

/* Bối cảnh tập "Mẹ tôi có căn" (Nam Định 1985, hồi ức 1970; kiểu K2): bếp có hòm gạo, đường đê mưa đêm,
 * trong đền ban đêm (chiếu cung văn trống, bóng người gảy đàn), cổng đền có đuốc, sân đốt khăn áo năm 1970, cảnh cận.
 * Không vẽ Thánh. Bóng người trên chiếu chỉ là bóng mờ, không mặt, không gán danh tính. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const RED = "#B8322C";

/** Mưa đêm (dùng chung, biến thể "mua" của nhiều bối cảnh trong file này). */
export const RainNight: React.FC<{ o?: number }> = ({ o = 0.55 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: 90 }).map((_, i) => {
        const x = (i * 97 + f * 9) % (W + 200) - 100;
        const y = ((i * 211) % H + f * 38) % (H + 100) - 50;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 46} stroke="#CFE0EA" strokeWidth={2.5} strokeLinecap="round" />;
      })}
    </g>
  );
};
const Dark: React.FC<{ o?: number }> = ({ o = 0.55 }) => (
  <g>
    <rect width={W} height={H} fill="#3A4A70" style={{ mixBlendMode: "multiply" }} />
    <rect width={W} height={H} fill="#03060E" opacity={o * 0.5} />
  </g>
);

/** Cái hòm gạo gỗ. open: nắp mở; state: khan (gạo gạt phẳng, khăn đỏ gấp vuông) · empty (đáy trống) · rice (gạo thường) */
const RiceChest: React.FC<{ x: number; y: number; s?: number; open?: boolean; state?: "khan" | "empty" | "rice" }> = ({ x, y, s = 1, open, state = "rice" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-180} width={400} height={200} fill="#7A5236" stroke={LINE} strokeWidth={6} />
    {[-120, -40, 40, 120].map((xx) => <line key={xx} x1={xx} y1={-180} x2={xx} y2={20} stroke="#5E3E28" strokeWidth={3} />)}
    <rect x={-210} y={10} width={30} height={40} fill="#5E3E28" stroke={LINE} strokeWidth={4} />
    <rect x={180} y={10} width={30} height={40} fill="#5E3E28" stroke={LINE} strokeWidth={4} />
    {open ? (
      <g>
        <ellipse cx={0} cy={-180} rx={192} ry={30} fill={state === "empty" ? "#2A1E14" : "#ECE4CF"} stroke={LINE} strokeWidth={4} />
        {state === "khan" && (
          <g>
            <rect x={-90} y={-200} width={180} height={40} fill="#F6F0DE" stroke="#D8CDB0" strokeWidth={3} />
            <rect x={-40} y={-196} width={80} height={30} fill={RED} stroke={LINE} strokeWidth={3} />
          </g>
        )}
        <path d="M-200 -180 L-210 -320 L190 -320 L200 -180" fill="#8A5E3E" stroke={LINE} strokeWidth={5} />
      </g>
    ) : (
      <rect x={-210} y={-210} width={420} height={40} fill="#8A5E3E" stroke={LINE} strokeWidth={5} />
    )}
  </g>
);

/** Gian bếp 1985 có hòm gạo. variant: night (đêm, đèn dầu) · open (nắp mở, khăn đỏ) · empty (nắp mở, đáy trống) · granny (bóng bà ngồi cạnh hòm – để actor) · day */
export const BepHomGao: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  return (
    <g>
      <rect width={W} height={H} fill="#BFA882" />
      <rect width={W} height={120} fill="#4E3424" />
      {/* vách đất, gác bếp, nồi gang */}
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${80 + i * 100} ${300 + (i % 3) * 120} q20 6 40 0`} stroke="#A08A64" strokeWidth={4} fill="none" />)}
      <rect x={560} y={600} width={440} height={30} fill="#5E3E28" stroke={LINE} strokeWidth={4} />
      <g transform="translate(780 1180)">
        <path d="M-120 0 L-90 -60 L90 -60 L120 0Z" fill="#3A2E26" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-60} rx={110} ry={20} fill="#2A2018" stroke={LINE} strokeWidth={4} />
        {[-60, 0, 60].map((xx) => <rect key={xx} x={xx - 10} y={0} width={20} height={70} fill="#4A4038" stroke={LINE} strokeWidth={3} />)}
        <ellipse cx={0} cy={80} rx={120} ry={18} fill="#E0612C" opacity={night ? 0.5 + Math.sin(f / 5) * 0.1 : 0.25} />
      </g>
      {/* cửa sổ chấn song */}
      <g transform="translate(110 360)">
        <rect width={220} height={200} fill={night ? "#1A2440" : "#C9DCC8"} stroke={LINE} strokeWidth={6} />
        {[44, 88, 132, 176].map((x) => <rect key={x} x={x - 5} y={0} width={10} height={200} fill="#5E3E28" stroke={LINE} strokeWidth={2} />)}
      </g>
      {/* gác bếp: bắp ngô, ớt, tỏi treo; bồ hóng */}
      <rect x={520} y={330} width={520} height={18} fill="#3A2A1E" stroke={LINE} strokeWidth={3} />
      {[580, 640, 700].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={348} x2={x} y2={400} stroke="#3A2A1E" strokeWidth={3} />
          <ellipse cx={x} cy={430} rx={20} ry={36} fill={["#E3B23C", "#D9A441", "#E3B23C"][i]} stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      {[800, 840, 880].map((x) => <path key={x} d={`M${x} 348 l0 30 M${x - 6} 380 q6 40 6 60 q6 -20 6 -60Z`} stroke={LINE} strokeWidth={2} fill="#C0392B" />)}
      <path d="M940 348 L940 380" stroke="#3A2A1E" strokeWidth={3} />
      {[0, 1, 2].map((i) => <circle key={i} cx={940 + (i - 1) * 14} cy={394 + (i % 2) * 10} r={12} fill="#EDE6D6" stroke={LINE} strokeWidth={2} />)}
      {/* chạn bát */}
      <g transform="translate(870 760)">
        <rect x={-110} y={0} width={220} height={300} fill="#6E4A30" stroke={LINE} strokeWidth={5} />
        {[70, 150, 230].map((y) => <line key={y} x1={-110} x2={110} y1={y} y2={y} stroke="#4E3420" strokeWidth={5} />)}
        {[-70, -30, 10, 50].map((x) => <ellipse key={x} cx={x} cy={60} rx={18} ry={8} fill="#EDE6D6" stroke={LINE} strokeWidth={2} />)}
        {[-60, -10, 40].map((x) => <path key={x} d={`M${x - 20} 140 Q${x} 110 ${x + 20} 140Z`} fill="#B9A47E" stroke={LINE} strokeWidth={2} />)}
      </g>
      {/* rổ rá treo tường */}
      {[460, 540].map((x, i) => <ellipse key={x} cx={x} cy={680 + i * 30} rx={40} ry={40} fill="#C9A26B" stroke={LINE} strokeWidth={3} />)}
      <WoodFloor y={FLOOR_Y} color="#7A6A50" line="#6A5A42" />
      {/* chum nước, bó củi, ấm đất trên kiềng */}
      <g transform="translate(980 1320)">
        <path d="M-70 0 Q-90 -110 -50 -150 L50 -150 Q90 -110 70 0Z" fill="#8A5A36" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-150} rx={52} ry={14} fill="#2A3440" stroke={LINE} strokeWidth={3} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={600 + i * 16} y1={1330} x2={540 + i * 20} y2={1270} stroke="#8A6A44" strokeWidth={10} strokeLinecap="round" />)}
      <g transform="translate(780 1110)">
        <path d="M-50 0 Q-60 -60 0 -64 Q60 -60 50 0Z" fill="#6E4A30" stroke={LINE} strokeWidth={4} />
        <path d="M46 -30 Q80 -40 84 -60" stroke={LINE} strokeWidth={6} fill="none" />
        {night && <path d={`M0 -70 q${10 + Math.sin(f / 8) * 6} -40 0 -80 q-10 -40 4 -80`} stroke="#D8D8D8" strokeWidth={4} fill="none" opacity={0.35} />}
      </g>
      <RiceChest x={300} y={1300} s={0.9} open={has("open") || has("empty")} state={has("empty") ? "empty" : has("open") ? "khan" : "rice"} />
      {night && (
        <>
          <rect width={W} height={H} fill="#0E1638" opacity={0.55} />
          <defs>
            <radialGradient id="bhgLamp">
              <stop offset="0%" stopColor="#FFC979" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#FFB25A" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={300} cy={1100} r={420 * (1 + Math.sin(f / 3) * 0.05)} fill="url(#bhgLamp)" />
        </>
      )}
    </g>
  );
};

/** Đường đê đêm mưa, lầy. variant: footprints (một hàng dấu chân trần chỉ đi một chiều) · lamp (ánh đèn bão ở giữa) */
export const DeMua: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  return (
    <g>
      <rect width={W} height={H} fill="#7E8890" />
      <rect y={700} width={W} height={240} fill="#5E6E7A" />
      <path d="M0 980 Q540 900 1080 980 L1080 1300 Q540 1220 0 1300Z" fill="#6E6450" stroke={LINE} strokeWidth={5} />
      <path d="M380 1290 L520 960 L600 960 L760 1290Z" fill="#5A4E3E" opacity={0.6} />
      <rect y={1300} width={W} height={H - 1300} fill="#4E5A44" />
      {[60, 160, 940, 1020].map((x, i) => <path key={i} d={`M${x} 980 q${-10 + i * 6} -220 ${12} -360`} stroke="#3E5A38" strokeWidth={14} fill="none" />)}
      {has("footprints") &&
        Array.from({ length: 7 }).map((_, i) => {
          const t = i / 6;
          const x = 560 + (i % 2 ? 22 : -22) - t * 20;
          const y = 1270 - t * 300;
          const sc = 1 - t * 0.6;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${sc}) rotate(-6)`}>
              <ellipse cx={0} cy={0} rx={16} ry={28} fill="#1A140E" stroke="#9CB4BE" strokeWidth={2} />
              {[-10, -3, 4, 11].map((dx) => <circle key={dx} cx={dx} cy={-34} r={5} fill="#1A140E" stroke="#9CB4BE" strokeWidth={1.5} />)}
            </g>
          );
        })}
      {has("lamp") && <circle cx={540} cy={1180} r={160} fill="#FFC979" opacity={0.18} />}
      <RainNight />
      <Dark />
    </g>
  );
};

/** Đồ đạc sân nhà quê Bắc Bộ (cây cau, đống rơm, chum, dây phơi, xe đạp) đè lên HomeYard. bike = có xe đạp dựng. */
const YardProps: React.FC<{ bike?: boolean }> = ({ bike }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {/* cây cau */}
      {[60, 1000].map((x, i) => (
        <g key={x}>
          <rect x={x - 10} y={420 - i * 40} width={20} height={1000} fill="#9A9A80" stroke={LINE} strokeWidth={3} />
          {[-1, 1].map((d) => [0, 1].map((k) => <path key={`${d}${k}`} d={`M${x} ${430 - i * 40} Q${x + d * (90 + Math.sin(f / 30) * 6)} ${380 - i * 40 + k * 40} ${x + d * 150} ${470 - i * 40 + k * 50}`} stroke="#5E8A3E" strokeWidth={14 - k * 4} fill="none" strokeLinecap="round" />))}
        </g>
      ))}
      {/* đống rơm */}
      <g transform="translate(900 1560)">
        <path d="M-130 0 Q-120 -200 0 -230 Q120 -200 130 0Z" fill="#D9B864" stroke={LINE} strokeWidth={5} />
        <rect x={-6} y={-290} width={12} height={70} fill="#8A6A44" />
        {[-80, -30, 30, 80].map((x) => <path key={x} d={`M${x} -20 q10 -60 0 -120`} stroke="#B89A4A" strokeWidth={3} fill="none" />)}
      </g>
      {/* chum nước và gáo dừa */}
      <g transform="translate(150 1600)">
        <path d="M-70 0 Q-90 -120 -50 -160 L50 -160 Q90 -120 70 0Z" fill="#8A5A36" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-160} rx={52} ry={14} fill="#2A3440" stroke={LINE} strokeWidth={3} />
        <path d="M30 -170 q30 -10 40 -40" stroke="#6E4A30" strokeWidth={6} fill="none" />
      </g>
      {/* dây phơi */}
      <path d="M70 700 Q540 760 1000 680" stroke="#5A4A3A" strokeWidth={3} fill="none" />
      {[300, 420, 700].map((x, i) => (
        <path key={x} d={`M${x - 40} ${718 + (x - 540) * (x - 540) * 0.00003} l80 0 l-10 ${110 - i * 20} l-60 0Z`} fill={["#5D7C8F", "#B5605E", "#E9E4D8"][i]} stroke={LINE} strokeWidth={3} />
      ))}
      {bike && (
        <g transform="translate(760 1480)" stroke={LINE} strokeWidth={5} fill="none">
          <circle cx={-90} cy={0} r={60} />
          <circle cx={90} cy={0} r={60} />
          <path d="M-90 0 L-20 -80 L60 -80 L90 0 M-20 -80 L10 0 L-90 0 M60 -80 L70 -110 M-30 -96 L0 -96" stroke="#2E3A55" />
        </g>
      )}
    </g>
  );
};

/** Sân nhà quê năm 1985 có đồ đạc. variant: night · bike */
export const SanNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  return (
    <g>
      <HomeYard variant="" />
      <YardProps bike={has("bike")} />
      {has("night") && <rect width={W} height={H} fill="#0E1638" opacity={0.55} />}
    </g>
  );
};

/** Sân nhà năm 1970, đêm, đống lửa đốt khăn áo hầu. */
export const SanDot: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  const flick = 1 + Math.sin(f / 3) * 0.08 + Math.sin(f / 7) * 0.05;
  return (
    <g>
      <HomeYard variant="" />
      <YardProps />
      <rect width={W} height={H} fill="#0E1638" opacity={0.6} />
      <g transform="translate(540 1560)">
        <ellipse cx={0} cy={0} rx={300 * flick} ry={120} fill="#F6A04A" opacity={0.25} />
        <path d="M-140 0 L-40 -40 L60 -10 L150 -30 L120 20 L-120 20Z" fill={RED} stroke={LINE} strokeWidth={4} />
        <path d="M-60 -30 L40 -60 L90 -20Z" fill="#E3B23C" stroke={LINE} strokeWidth={3} />
        {[-80, -20, 40, 100].map((x, i) => (
          <path key={x} d={`M${x - 40} 0 Q${x} ${-200 * flick - i * 20} ${x + 40} 0Z`} fill={i % 2 ? "#F6A04A" : "#E0612C"} opacity={0.9} />
        ))}
      </g>
      {variant.includes("ash") && <rect width={W} height={H} fill="#000" opacity={0.2} />}
    </g>
  );
};

/** Bóng người mờ ngồi xếp bằng gảy đàn (không mặt). */
const ShadowMusician: React.FC<{ x: number; y: number; s?: number; o: number }> = ({ x, y, s = 1, o }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={-150} rx={40} ry={46} fill="#1A1418" />
    <path d="M-50 -110 Q-80 -20 -100 20 L100 20 Q80 -20 50 -110Z" fill="#1A1418" />
    <ellipse cx={0} cy={20} rx={120} ry={26} fill="#1A1418" />
    <ellipse cx={70} cy={-40} rx={46} ry={46} fill="#1A1418" />
    <line x1={70} y1={-40} x2={10} y2={-170} stroke="#1A1418" strokeWidth={10} />
  </g>
);

/** Trong đền Mẫu ban đêm (dùng DenInside), thêm chiếu cung văn trống, nến; biến thể "shadows" = bóng người gảy đàn mờ hiện rồi tan. */
export const TrongDenDem: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const o = has("shadows") ? interpolate(f, [0, 20, 60, 80], [0, 0.55, 0.55, 0.3], { extrapolateRight: "clamp" }) : 0;
  return (
    <g>
      <DenInside variant="night" />
      {/* chiếu cung văn bên phải */}
      <path d="M620 1500 L1040 1500 L1080 1780 L580 1780Z" fill="#C9B47E" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={620 + i * 56} y1={1500} x2={580 + i * 64} y2={1780} stroke="#A8945E" strokeWidth={3} />)}
      {/* cây đàn nguyệt nằm trên chiếu */}
      <g transform="translate(860 1640) rotate(-20)">
        <circle cx={0} cy={0} r={52} fill="#8A5A36" stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={0} r={12} fill="#3A2418" />
        <rect x={40} y={-8} width={200} height={16} fill="#6E4A30" stroke={LINE} strokeWidth={3} />
      </g>
      {has("shadows") && (
        <g>
          <ShadowMusician x={720} y={1680} s={0.9} o={o} />
          <ShadowMusician x={940} y={1700} s={0.95} o={o * 0.9} />
        </g>
      )}
      {[160, 300, 780, 920].map((x, i) => <Candle key={x} x={x} y={1240} seed={i + 2} smoke={false} />)}
      {/* đèn lồng treo, cờ đuôi nheo, mâm lễ hoa quả trước ban thờ */}
      {[200, 880].map((x) => (
        <g key={x} transform={`translate(${x} 170)`}>
          <line x1={0} y1={-170} x2={0} y2={-20} stroke="#3A2418" strokeWidth={3} />
          <ellipse cx={0} cy={30} rx={46} ry={56} fill="#C0392B" stroke={LINE} strokeWidth={4} />
          <ellipse cx={0} cy={30} rx={90} ry={90} fill="#F6A04A" opacity={0.12} />
          <rect x={-22} y={-26} width={44} height={10} fill="#E9B949" />
          <path d="M-10 86 l0 30 M0 86 l0 34 M10 86 l0 30" stroke="#E9B949" strokeWidth={3} />
        </g>
      ))}
      {[340, 540, 740].map((x, i) => (
        <path key={x} d={`M${x - 50} 0 L${x + 50} 0 L${x + 40} 140 L${x} 110 L${x - 40} 140Z`} fill={["#C0392B", "#E9B949", "#3E7A4E"][i]} stroke={LINE} strokeWidth={3} opacity={0.9} />
      ))}
      <g transform="translate(540 1270)">
        <ellipse cx={0} cy={0} rx={120} ry={24} fill="#C9A23C" stroke={LINE} strokeWidth={4} />
        {[-70, -30, 10, 50].map((x, i) => <circle key={x} cx={x} cy={-18 - (i % 2) * 10} r={22} fill={["#E3B23C", "#E0612C", "#7DB35A", "#E3B23C"][i]} stroke={LINE} strokeWidth={3} />)}
      </g>
      {has("lamp") && <circle cx={540} cy={1400} r={520} fill="#FFE6A6" opacity={0.25} />}
    </g>
  );
};

/** Cổng đền Mẫu ban đêm mưa (DenMau, cửa khóa ngoài khe sáng nến). variant: torches (đuốc ở cổng) · open (cửa mở) */
export const CongDenDem: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <DenMau variant={has("open") ? "ajar" : "glow"} />
      <Dark />
      <rect x={480} y={930} width={has("open") ? 120 : 14} height={240} fill="#FFC979" opacity={0.75} />
      {/* ổ khóa ngoài */}
      {!has("open") && <rect x={526} y={1040} width={30} height={40} rx={6} fill="#C9A23C" stroke={LINE} strokeWidth={3} />}
      {has("torches") &&
        [120, 230, 880].map((x, i) => {
          const fl = 1 + Math.sin(f / 3 + i) * 0.12;
          return (
            <g key={x} transform={`translate(${x} 1400)`}>
              <line x1={0} y1={0} x2={0} y2={-260} stroke="#5A3A24" strokeWidth={14} />
              <path d={`M-26 -250 Q0 ${-360 * fl} 26 -250Z`} fill="#F6A04A" />
              <circle cx={0} cy={-290} r={140 * fl} fill="#F6A04A" opacity={0.18} />
            </g>
          );
        })}
      <RainNight />
    </g>
  );
};

/* ---------- Cận cảnh ---------- */
const Bg: React.FC<{ c: string }> = ({ c }) => (
  <>
    <defs>
      <radialGradient id={`cg7${c.slice(1)}`} cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#cg7${c.slice(1)})`} />
  </>
);

const Lock: React.FC = () => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill="#5A2A22" />
    {[300, 780].map((x) => <rect key={x} x={x - 220} y={0} width={440} height={H} fill="#7A3026" stroke={LINE} strokeWidth={6} />)}
    <rect x={520} y={0} width={40} height={H} fill="#1A0E0A" />
    <rect x={400} y={860} width={280} height={36} rx={8} fill="#8A6A2A" stroke={LINE} strokeWidth={4} />
    <g transform="translate(540 960)">
      <path d="M-60 -60 Q-60 -150 0 -150 Q60 -150 60 -60" stroke="#C9A23C" strokeWidth={22} fill="none" />
      <rect x={-90} y={-60} width={180} height={150} rx={18} fill="#C9A23C" stroke={LINE} strokeWidth={5} />
      <circle cx={0} cy={0} r={14} fill="#3A2A10" />
      <rect x={-5} y={0} width={10} height={40} fill="#3A2A10" />
    </g>
    <RainNight o={0.7} />
  </g>
);

const RedScarfBamboo: React.FC = () => {
  const f = useCurrentFrame();
  const flap = Math.sin(f / 4) * 20;
  return (
    <g>
      {[200, 380, 700, 880].map((x, i) => <path key={x} d={`M${x} 1920 Q${x + 30} 1000 ${x - 20 + i * 10} 0`} stroke="#3E5A38" strokeWidth={30} fill="none" />)}
      <path d={`M460 760 Q600 720 ${700 + flap} ${820 + flap * 0.5} Q620 900 ${560 - flap * 0.3} 1000 Q500 880 460 760Z`} fill={RED} stroke={LINE} strokeWidth={5} />
      <path d={`M${700 + flap} ${820 + flap * 0.5} l20 30 M${700 + flap} ${820 + flap * 0.5} l30 10`} stroke="#E9B949" strokeWidth={4} />
      <RainNight o={0.7} />
      <Dark />
    </g>
  );
};

const OldFan: React.FC = () => (
  <g>
    <rect x={0} y={900} width={W} height={1020} fill="#E9E1C8" />
    <path d="M0 900 Q540 860 1080 900" stroke="#C9BC94" strokeWidth={6} fill="none" />
    <g transform="translate(540 1180) rotate(-12)">
      <rect x={-260} y={-40} width={520} height={80} rx={10} fill="#D9C48E" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-240 + i * 42} y1={-40} x2={-240 + i * 42} y2={40} stroke="#B9A06A" strokeWidth={3} />)}
      <rect x={-260} y={-14} width={520} height={10} fill={RED} opacity={0.8} />
      <circle cx={250} cy={0} r={14} fill="#8A6A2A" stroke={LINE} strokeWidth={3} />
    </g>
    <path d="M300 980 q20 -40 0 -80 M780 1000 q-20 -40 0 -80" stroke="#E6E6E6" strokeWidth={4} fill="none" opacity={0.5} />
  </g>
);

const Bundle: React.FC = () => (
  <g transform="translate(540 1080)">
    <path d="M-360 120 L-300 -160 L300 -180 L380 120Z" fill="#3E4A3A" stroke={LINE} strokeWidth={6} />
    {/* áo hầu xanh lá (giá Cô Đôi Thượng Ngàn) gấp trong bọc, viền kim tuyến, trên có khăn đỏ */}
    <path d="M-260 80 L-220 -120 L240 -130 L280 80Z" fill="#8CC48A" stroke={LINE} strokeWidth={5} />
    <path d="M-80 -120 L0 20 L80 -126" stroke="#E9B949" strokeWidth={12} fill="none" />
    <path d="M-200 40 q20 -20 40 0 q20 20 40 0 M60 40 q20 -20 40 0 q20 20 40 0" stroke="#E9B949" strokeWidth={4} fill="none" />
    <rect x={120} y={-150} width={140} height={60} fill={RED} stroke={LINE} strokeWidth={4} transform="rotate(-8 190 -120)" />
    {[-150, -60, 70, 170].map((x) => <circle key={x} cx={x} cy={0} r={10} fill="#E9B949" />)}
    {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={-340 + ((i * 53) % 700)} cy={150 + (i % 3) * 14} rx={6} ry={3.5} fill="#F2ECD6" />)}
  </g>
);

const TONE7: Record<string, string> = {
  khoaDen: "#3A1E18",
  homGaoKhan: "#4A3A2A",
  homGaoTrong: "#2A2018",
  boAoHau: "#3A3028",
  dauChanDe: "#2A2E30",
  khanBuiTre: "#1E2A22",
  quatGiay: "#5A5040",
};
export const CLOSEUP7 = Object.keys(TONE7);
export const CLOSEUP7_LABELS: Record<string, string> = {
  khoaDen: "ổ khóa đồng ngoài cửa đền, nước mưa chảy",
  homGaoKhan: "hòm gạo mở: gạo gạt phẳng, khăn đỏ gấp vuông ở giữa",
  homGaoTrong: "hòm gạo mở nắp, đáy trống",
  boAoHau: "bọc vải dầu mở, bộ áo hầu đỏ trên lớp gạo",
  dauChanDe: "dấu chân trần trên đê lầy, đêm mưa",
  khanBuiTre: "khăn đỏ mắc trên bụi tre, gió giật",
  quatGiay: "cái quạt giấy cũ gấp gọn bên gối",
};

export const Closeup7: React.FC<{ item: string }> = ({ item }) => (
  <g>
    <Bg c={TONE7[item]} />
    {item === "khoaDen" && <Lock />}
    {item === "homGaoKhan" && <RiceChest x={540} y={1300} s={2.2} open state="khan" />}
    {item === "homGaoTrong" && <RiceChest x={540} y={1300} s={2.2} open state="empty" />}
    {item === "boAoHau" && <Bundle />}
    {item === "dauChanDe" && <DeMua variant="footprints" />}
    {item === "khanBuiTre" && <RedScarfBamboo />}
    {item === "quatGiay" && <OldFan />}
  </g>
);
