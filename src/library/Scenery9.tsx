import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";

/* Bối cảnh tập "Tiền rải đường" (Nam Hà 1991). Theo luật hình docs/DINH-HUONG-KENH.md mục 02:
 * ba lớp (tiền cảnh · trung cảnh · hậu cảnh), đồ vật đúng thời, ánh sáng có nguồn, chuyển động nhỏ. */

const FONT = "-apple-system, Helvetica, Arial";
const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Tờ tiền giấy thời 1991 (100, 200 đồng). */
const Note: React.FC<{ x: number; y: number; r?: number; s?: number; v?: string; wet?: boolean }> = ({ x, y, r = 0, s = 1, v = "200", wet }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-30} width={120} height={60} rx={4} fill={wet ? "#7A6A58" : v === "200" ? "#C98A6A" : "#9AB08A"} stroke={LINE} strokeWidth={3} />
    <rect x={-50} y={-22} width={100} height={44} rx={3} fill="none" stroke={wet ? "#5A4A3A" : "#FBEBD8"} strokeWidth={2} opacity={0.8} />
    <circle cx={-26} cy={0} r={13} fill={wet ? "#6A5A48" : "#FBEBD8"} opacity={0.7} />
    <text x={22} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={wet ? "#4A3A2A" : "#5A2E1E"}>{v}</text>
  </g>
);

/** Bát hương sứt cắm trong cỏ. lit: có hương cháy · fresh: bát mới sạch */
const Censer: React.FC<{ x: number; y: number; s?: number; lit?: boolean; fresh?: boolean; seed?: number }> = ({ x, y, s = 1, lit, fresh, seed = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-46 -40 L46 -40 L36 6 Q0 18 -36 6Z" fill={fresh ? "#E8DCC0" : "#B9AE96"} stroke={LINE} strokeWidth={4} />
      <ellipse cx={0} cy={-40} rx={46} ry={11} fill={fresh ? "#F4ECD6" : "#9A8E78"} stroke={LINE} strokeWidth={3} />
      {!fresh && <path d={`M${18 + seed * 4} -48 l10 18 l-14 6`} fill="#6E6450" stroke={LINE} strokeWidth={2} />}
      {fresh && <path d="M-30 -18 Q0 -10 30 -18" stroke="#B8322C" strokeWidth={4} fill="none" />}
      {/* chân hương cũ hoặc hương đang cháy */}
      {[-14, 0, 14].map((dx, i) => (
        <g key={dx}>
          <line x1={dx} y1={-44} x2={dx + (lit ? 0 : (i - 1) * 6)} y2={lit ? -150 : -80 - (i % 2) * 14} stroke={lit ? "#8A3A22" : "#6E3A2A"} strokeWidth={4} />
          {lit && <circle cx={dx} cy={-152} r={5} fill="#FF7A3D" />}
          {lit && <path d={`M${dx} -158 q${Math.sin(f / 18 + i + seed) * 22} -110 ${-10 + i * 8} -240`} stroke="#E8E2D6" strokeWidth={4} fill="none" opacity={0.35} />}
        </g>
      ))}
    </g>
  );
};

/** Bụi cỏ tiền cảnh, đung đưa nhẹ. */
const Grass: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#4E6A3A" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: 11 }).map((_, i) => {
        const dx = (i - 5) * 16;
        const sw = Math.sin(f / 25 + i) * 8;
        return <path key={i} d={`M${dx} 0 Q${dx + sw} -${70 + (i % 3) * 30} ${dx + sw * 2 + (i - 5) * 6} -${130 + (i % 4) * 30}`} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Xe tải chở đá đầu những năm 90 (cabin tròn, thùng ben). */
const Truck: React.FC<{ x: number; y: number; s?: number; lights?: boolean }> = ({ x, y, s = 1, lights = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-20} y={-230} width={420} height={170} fill="#5E6A4A" stroke={LINE} strokeWidth={6} />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={30 + i * 62} cy={-238 - (i % 2) * 14} r={34} fill="#8A847A" stroke={LINE} strokeWidth={4} />)}
    <path d="M-250 -60 L-250 -250 Q-240 -300 -180 -300 L-30 -300 L-30 -60Z" fill="#3E5A7A" stroke={LINE} strokeWidth={6} />
    <rect x={-215} y={-275} width={150} height={90} rx={10} fill="#1E2A38" stroke={LINE} strokeWidth={4} />
    <rect x={-260} y={-70} width={680} height={40} fill="#2A2A2E" />
    {[-160, 120, 300].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={-20} r={58} fill="#1A1A1E" stroke={LINE} strokeWidth={5} />
        <circle cx={cx} cy={-20} r={22} fill="#7A7A7A" />
      </g>
    ))}
    {lights && [-230].map((cx) => <circle key={cx} cx={cx} cy={-110} r={22} fill="#FFF6C8" stroke={LINE} strokeWidth={3} />)}
  </g>
);

/** Đám ma thôn quê 1991: nhà táng đỏ trên xe, cờ trắng, người chít khăn tang, kèn. */
const Funeral: React.FC = () => {
  const f = useCurrentFrame();
  const move = f * 0.6;
  return (
    <g transform={`translate(${-move} 0)`}>
      {/* nhà táng trên xe đẩy */}
      <g transform="translate(620 1200)">
        <rect x={-200} y={-40} width={400} height={50} fill="#5A3A22" stroke={LINE} strokeWidth={5} />
        {[-150, 150].map((cx) => <circle key={cx} cx={cx} cy={30} r={40} fill="#3A2A1E" stroke={LINE} strokeWidth={5} />)}
        <rect x={-170} y={-260} width={340} height={220} fill="#B8322C" stroke={LINE} strokeWidth={5} />
        {[-120, -40, 40, 120].map((dx) => <rect key={dx} x={dx - 16} y={-240} width={32} height={180} fill="#E9B949" opacity={0.7} />)}
        <path d="M-210 -260 Q0 -380 210 -260 L190 -240 Q0 -340 -190 -240Z" fill="#E9B949" stroke={LINE} strokeWidth={5} />
        <path d="M0 -330 Q-20 -400 0 -440 Q20 -400 0 -330Z" fill="#E9B949" stroke={LINE} strokeWidth={4} />
      </g>
      {/* cờ trắng, cờ đuôi nheo */}
      {[300, 980].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={1260} x2={x} y2={840} stroke="#5A3A22" strokeWidth={8} />
          <path d={`M${x} 850 Q${x + 90} ${860 + Math.sin(f / 10 + i) * 20} ${x + 170} ${880 + Math.sin(f / 9 + i) * 30} L${x} 960Z`} fill="#F4F1EA" stroke={LINE} strokeWidth={4} />
        </g>
      ))}
      {/* người đi đưa: áo trắng, khăn tang */}
      {[180, 380, 860, 1060, 1200].map((x, i) => (
        <g key={x} transform={`translate(${x} ${1270 + (i % 2) * 20}) translate(0 ${Math.abs(Math.sin(f / 8 + i)) * -6})`}>
          <rect x={-36} y={-150} width={72} height={150} rx={18} fill="#F4F1EA" stroke={LINE} strokeWidth={4} />
          <circle cx={0} cy={-185} r={36} fill="#E6BE96" stroke={LINE} strokeWidth={4} />
          <path d="M-40 -200 Q0 -235 40 -200 L44 -186 Q0 -210 -44 -186Z" fill="#F4F1EA" stroke={LINE} strokeWidth={3} />
          <path d="M36 -195 q30 30 10 70" stroke="#F4F1EA" strokeWidth={10} fill="none" />
          {i === 3 && <path d="M30 -170 L120 -200 L130 -170 L40 -150Z" fill="#E9B949" stroke={LINE} strokeWidth={3} />}
        </g>
      ))}
    </g>
  );
};

/** Tiền rơi lả tả trên mặt đường. */
const FallingNotes: React.FC<{ n?: number }> = ({ n = 14 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = 120 + ((i * 137) % 860) + Math.sin(f / 14 + i) * 40;
        const fallY = 700 + ((f * (3 + (i % 3)) + i * 90) % 1000);
        const y = Math.min(fallY, 1380 + (i % 5) * 90);
        return <Note key={i} x={x} y={y} r={(f * (i % 2 ? 4 : -3) + i * 40) % 360} s={0.8} v={i % 3 ? "200" : "100"} />;
      })}
    </g>
  );
};

/** Bóng người mờ ngồi bó gối trong cỏ, quay lưng ra đường (hiện dần). */
const SittingShades: React.FC<{ x0?: number; n?: number }> = ({ x0 = 560, n = 6 }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [10, 60], [0, 0.6], clamp);
  return (
    <g opacity={a}>
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + i * 92 + (i % 2) * 20;
        const y = 1560 + (i % 3) * 40;
        const s = 0.7 + (i % 3) * 0.12;
        return (
          <g key={i} transform={`translate(${x} ${y + Math.sin(f / 30 + i) * 3}) scale(${s})`}>
            <path d="M-60 0 Q-70 -110 -30 -160 Q0 -175 30 -160 Q70 -110 60 0Z" fill="#B9C2CC" />
            <circle cx={0} cy={-190} r={36} fill="#B9C2CC" />
          </g>
        );
      })}
    </g>
  );
};

/** Mẫu áo đỏ, vấn khăn đỏ, trong giấc mơ: hiện dần (ánh đỏ, vạt áo, rồi rõ), dáng cao, mặt hiền, không nói.
 *  Chỉ vẽ những gì đã có nguồn (áo đỏ, khăn đỏ theo màu Thiên phủ; docs/DINH-HUONG-KENH.md mục 2B-1). Tay phải thả xuống, nắm tay đứa trẻ. */
export const MauDo: React.FC<{ x: number; y: number; s?: number; handTo?: [number, number] }> = ({ x, y, s = 1, handTo }) => {
  const f = useCurrentFrame();
  const glow = interpolate(f, [0, 30], [0, 1], clamp);
  const body = interpolate(f, [20, 70], [0, 1], clamp);
  const wave = Math.sin(f / 24) * 8;
  const RED = "#B8241E";
  const RED_D = "#8A1A16";
  const GOLD = "#E3B23C";
  return (
    <g>
      <defs>
        <radialGradient id="maudoglow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFF4E8" stopOpacity={0.95} />
          <stop offset="45%" stopColor="#F6C8B8" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#F2A890" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="maudorobe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8302A" />
          <stop offset="100%" stopColor={RED_D} />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 360 * s} rx={520 * s} ry={820 * s} fill="url(#maudoglow)" opacity={glow} />
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={body}>
        <circle cx={0} cy={-720} r={170} fill="#FFF0D8" opacity={0.3} />
        <circle cx={0} cy={-720} r={170} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.7} />
        {/* áo dài đỏ, tà loe, viền vàng mảnh */}
        <path d={`M-118 -590 Q-210 -300 -250 ${170 + wave * 0.5} Q0 230 250 ${170 - wave * 0.5} Q210 -300 118 -590 Q0 -620 -118 -590Z`} fill="url(#maudorobe)" stroke={LINE} strokeWidth={5} />
        <path d={`M-250 ${170 + wave * 0.5} Q0 230 250 ${170 - wave * 0.5}`} stroke={GOLD} strokeWidth={10} fill="none" />
        <path d="M-90 -600 L0 -420 L90 -600" stroke={GOLD} strokeWidth={16} fill="none" strokeLinejoin="round" />
        <path d="M0 -420 L0 190" stroke={GOLD} strokeWidth={6} opacity={0.6} />
        {/* tay trái chắp hờ trước ngực */}
        <path d="M-110 -540 Q-200 -400 -120 -330 L-60 -360 Q-110 -420 -84 -470Z" fill={RED} stroke={LINE} strokeWidth={5} />
        <ellipse cx={-70} cy={-345} rx={30} ry={22} fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
        {/* tay phải thả xuống, nắm tay đứa trẻ */}
        {(() => {
          const [hx, hy] = handTo ?? [230, -300];
          return (
            <g>
              <path d={`M110 -540 Q200 -460 ${hx - 20} ${hy - 30} L${hx + 20} ${hy + 10} Q160 -420 92 -470Z`} fill={RED} stroke={LINE} strokeWidth={5} />
              <ellipse cx={hx} cy={hy} rx={30} ry={24} fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
            </g>
          );
        })()}
        {/* cổ, mặt hiền: da ấm, má hồng, tóc đen hai bên thái dương */}
        <rect x={-24} y={-612} width={48} height={30} fill="#EFCDB0" stroke={LINE} strokeWidth={4} />
        <path d="M-84 -720 Q-96 -650 -70 -620 L-58 -700Z" fill="#1E1A1A" />
        <path d="M84 -720 Q96 -650 70 -620 L58 -700Z" fill="#1E1A1A" />
        <ellipse cx={0} cy={-690} rx={80} ry={86} fill="#F2D4BA" stroke={LINE} strokeWidth={5} />
        <ellipse cx={-44} cy={-664} rx={16} ry={10} fill="#E9A090" opacity={0.6} />
        <ellipse cx={44} cy={-664} rx={16} ry={10} fill="#E9A090" opacity={0.6} />
        <path d="M-44 -692 q16 9 32 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M12 -692 q16 9 32 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M-14 -640 q14 7 28 0" stroke="#B0443A" strokeWidth={4} fill="none" strokeLinecap="round" />
        {/* tóc mai dưới khăn */}
        <path d="M-80 -712 Q0 -742 80 -712 Q0 -726 -80 -712Z" fill="#1E1A1A" />
        {/* khăn vấn đỏ: vành tròn quấn nhiều lớp, đính hạt vàng giữa trán */}
        <path d="M-96 -716 Q-108 -800 0 -812 Q108 -800 96 -716 Q0 -748 -96 -716Z" fill={RED} stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M-100 ${-728 - i * 22} Q0 ${-762 - i * 20} 100 ${-728 - i * 22}`} stroke={RED_D} strokeWidth={6} fill="none" />
        ))}
        <path d="M-98 -722 Q0 -752 98 -722" stroke={GOLD} strokeWidth={5} fill="none" />
        <circle cx={0} cy={-748} r={11} fill={GOLD} stroke={LINE} strokeWidth={3} />
      </g>
    </g>
  );
};

/** Khúc cua quốc lộ 1 ("khúc cua ông Bảy"), Nam Hà 1991: đường nhựa cong, cột cây số trắng đỏ, bát hương sứt dưới cỏ, cột điện, đồng rạ, lũy tre.
 *  variant: dusk · dream · money · funeral · headlights · truck · shades · mau · offering · fresh */
export const QuocLo: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dusk = has("dusk");
  const dream = has("dream");
  const sky = dream ? ["#F4F1EC", "#E6E2DA"] : dusk ? ["#5A4A72", "#D98A5A"] : ["#BFD6E4", "#EEE6CC"];
  const offering = has("offering");
  const fresh = has("fresh");
  return (
    <g>
      <defs>
        <linearGradient id="ql-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ql-sky)" />
      {/* hậu cảnh: lũy tre xa, đồng rạ */}
      <path d="M0 880 Q60 800 120 860 Q200 780 280 850 Q360 790 440 860 Q520 800 600 870 Q700 790 780 860 Q880 800 960 860 Q1020 820 1080 850 L1080 960 L0 960Z" fill={dream ? "#C9CCC4" : dusk ? "#3A3A44" : "#5E7A4A"} />
      <rect y={940} width={W} height={H - 940} fill={dream ? "#DAD6CC" : dusk ? "#6A5A48" : "#B8A876"} />
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1={0} y1={980 + i * 40} x2={W} y2={990 + i * 46} stroke={dream ? "#CCC6BA" : "#9A8A5E"} strokeWidth={3} opacity={0.6} />
      ))}
      {/* cột điện và dây */}
      {[[160, 700, 1.0], [470, 820, 0.6], [640, 880, 0.38]].map(([x, top, s], i) => (
        <g key={i}>
          <line x1={x} y1={top} x2={x} y2={top + 420 * s} stroke="#4A4038" strokeWidth={14 * s} />
          <line x1={x - 60 * s} y1={top + 30 * s} x2={x + 60 * s} y2={top + 30 * s} stroke="#4A4038" strokeWidth={10 * s} />
        </g>
      ))}
      <path d="M100 730 Q300 800 410 838 Q520 870 580 898" stroke="#2A2420" strokeWidth={3} fill="none" />
      <path d="M220 730 Q380 790 530 838 Q600 860 663 892" stroke="#2A2420" strokeWidth={3} fill="none" />
      {/* đường nhựa cong từ tiền cảnh vào xa */}
      <path d="M-120 1920 L1000 1920 Q860 1420 560 1160 Q420 1060 240 1010 L170 1018 Q300 1070 380 1150 Q520 1380 -120 1920Z" fill={dream ? "#B8B6B2" : "#4A4A4E"} stroke={LINE} strokeWidth={5} />
      <path d="M440 1920 Q560 1500 440 1210 Q350 1080 210 1014" stroke={dream ? "#E8E6E0" : "#E8E2C8"} strokeWidth={8} strokeDasharray="60 50" fill="none" />
      {/* lề sỏi */}
      <path d="M1000 1920 Q860 1420 560 1160 Q420 1060 240 1010" stroke="#8A7E68" strokeWidth={22} fill="none" opacity={0.7} />
      {/* tiền ướt, tiền rơi */}
      {has("money") && <FallingNotes />}
      {/* đám ma đi qua */}
      {has("funeral") && <Funeral />}
      {/* cột cây số + bát hương sứt dưới cỏ (trung cảnh phải) */}
      <g transform="translate(900 1560)">
        <rect x={-50} y={-250} width={100} height={250} fill="#F4F1EA" stroke={LINE} strokeWidth={5} />
        <path d="M-50 -250 Q0 -300 50 -250Z" fill="#C0392B" stroke={LINE} strokeWidth={5} />
        <text x={0} y={-180} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#2A2A2E">PHỦ LÝ</text>
        <text x={0} y={-130} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#C0392B">12</text>
        <text x={0} y={-96} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="#2A2A2E">KM</text>
      </g>
      {!fresh && !offering && <Grass x={980} y={1640} s={1.2} c={dusk || dream ? "#3E4A36" : "#5E7A3A"} />}
      {[[760, 1620, 0], [840, 1660, 1], [1000, 1650, 2], [700, 1680, 3], [940, 1700, 4], [1050, 1720, 5]].map(([x, y, i]) => (
        <Censer key={i} x={x} y={y} s={0.9} seed={i} lit={offering || fresh} fresh={fresh} />
      ))}
      {offering && (
        <g>
          {/* nồi cháo trắng, đĩa muối gạo */}
          <g transform="translate(640 1760)">
            <ellipse cx={0} cy={0} rx={110} ry={30} fill="#3A3A3E" stroke={LINE} strokeWidth={5} />
            <path d="M-110 0 L-96 -90 L96 -90 L110 0Z" fill="#7A7A7E" stroke={LINE} strokeWidth={5} />
            <ellipse cx={0} cy={-90} rx={96} ry={24} fill="#F4F1EA" stroke={LINE} strokeWidth={4} />
            {[0, 1].map((i) => <path key={i} d={`M${-20 + i * 40} -110 q${Math.sin(f / 15 + i) * 16} -60 ${i * 10} -120`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.4} />)}
          </g>
          <g transform="translate(830 1790)">
            <ellipse cx={0} cy={0} rx={80} ry={22} fill="#E8E2D6" stroke={LINE} strokeWidth={4} />
            <ellipse cx={-22} cy={-6} rx={30} ry={10} fill="#FBFBF6" />
            <ellipse cx={24} cy={-6} rx={28} ry={10} fill="#E8DCB0" />
          </g>
        </g>
      )}
      {!offering && !fresh && <Grass x={720} y={1720} s={1} c={dusk || dream ? "#3E4A36" : "#6E8A44"} />}
      {/* bóng người ngồi trong cỏ */}
      {has("shades") && <SittingShades />}
      {/* đèn pha xe tải từ xa rọi tới */}
      {has("headlights") && (() => {
        const g = interpolate(f, [0, 90], [0.2, 1], clamp);
        return (
          <g>
            <path d={`M230 1015 L${-200 * g} 1920 L${1100 + 100 * g} 1920Z`} fill="#FFF6C8" opacity={0.18 + 0.25 * g} />
            {[-14, 14].map((dx) => <circle key={dx} cx={230 + dx * (1 + g * 4)} cy={1015 + g * 60} r={10 + g * 40} fill="#FFFBE0" opacity={0.95} />)}
          </g>
        );
      })()}
      {has("truck") && <Truck x={interpolate(f, [0, 40], [1500, -700], clamp)} y={1820} s={1.3} />}
      {/* Mẫu dắt tay đứa trẻ (đứa trẻ là actor ở x≈0.62) */}
      {has("mau") && <MauDo x={interpolate(f, [0, 300], [456, 476], clamp)} y={1650} s={0.8} handTo={[215, -205]} />}
      {/* sương giấc mơ: sáng, trắng */}
      {dream && <rect width={W} height={H} fill="#FFFFFF" opacity={0.18 + Math.sin(f / 40) * 0.04} />}
      {/* tiền cảnh: bụi cỏ trái */}
      <Grass x={80} y={1920} s={1.6} c={dusk || dream ? "#2E3A2A" : "#4E6A3A"} />
    </g>
  );
};

/* ---------- Cận đồ vật ---------- */

const Bg: React.FC<{ c: string; light?: string; lx?: number; ly?: number }> = ({ c, light = "#FFE0A8", lx = 540, ly = 900 }) => (
  <g>
    <rect width={W} height={H} fill={c} />
    <ellipse cx={lx} cy={ly} rx={720} ry={640} fill={light} opacity={0.16} />
    <defs>
      <radialGradient id="v9vig" cx="50%" cy="50%" r="70%">
        <stop offset="55%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.78} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#v9vig)" />
  </g>
);

const Palm: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#D9B08A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-200 120 Q-230 -80 -120 -120 L140 -120 Q240 -80 210 120 Q180 260 0 280 Q-170 260 -200 120Z" fill={c} stroke={LINE} strokeWidth={6} />
    {[-150, -60, 30, 120].map((dx, i) => (
      <path key={dx} d={`M${dx} -110 Q${dx + 10} ${-300 - (i % 2) * 40} ${dx + 40} -330 Q${dx + 80} -300 ${dx + 70} -110`} fill={c} stroke={LINE} strokeWidth={5} />
    ))}
    <path d="M200 40 Q330 -20 360 -140 Q330 -170 300 -150 Q280 -60 190 -40Z" fill={c} stroke={LINE} strokeWidth={5} />
  </g>
);

/** Bàn tay nhỏ xòe ra dưới đèn pha: toàn lá khô ướt. */
const HandLeaves: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#14161C" light="#FFF6C8" lx={700} ly={500} />
      <path d="M1080 0 L300 1920 L1080 1920Z" fill="#FFF6C8" opacity={0.08 + Math.sin(f / 4) * 0.02} />
      <Palm x={540} y={1100} s={1.4} c="#C9A07A" />
      {[[-120, -10, 20], [10, 40, -30], [120, -20, 60], [-40, 110, 120], [70, 120, -80]].map(([dx, dy, r], i) => (
        <g key={i} transform={`translate(${540 + (dx as number) * 1.4} ${1100 + (dy as number) * 1.4}) rotate(${r})`}>
          <path d="M-70 0 Q-20 -40 70 0 Q-20 40 -70 0Z" fill={i % 2 ? "#6E5A3A" : "#8A6A3E"} stroke={LINE} strokeWidth={4} />
          <line x1={-60} y1={0} x2={62} y2={0} stroke="#4A3A22" strokeWidth={3} />
        </g>
      ))}
      {[0, 1, 2].map((i) => <circle key={i} cx={400 + i * 140} cy={1300 + ((f * 3 + i * 40) % 200)} r={6} fill="#9AB0C8" opacity={0.6} />)}
    </g>
  );
};

/** Lọ thuốc ho bổ phế và nắm tiền nhàu trên bàn trạm xá. */
const CoughSyrup: React.FC = () => (
  <g>
    <Bg c="#5E6A62" light="#FFF4D8" />
    <rect y={1150} width={W} height={H - 1150} fill="#8A7A62" />
    <rect y={1140} width={W} height={20} fill="#6E5E48" />
    <g transform="translate(430 1150)">
      <rect x={-110} y={-420} width={220} height={420} rx={30} fill="#6A3A1E" stroke={LINE} strokeWidth={6} opacity={0.92} />
      <rect x={-60} y={-500} width={120} height={90} rx={10} fill="#E8E2D6" stroke={LINE} strokeWidth={5} />
      <rect x={-100} y={-320} width={200} height={190} fill="#F4EEDC" stroke={LINE} strokeWidth={4} />
      <text x={0} y={-262} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#2E6A3A">THUỐC HO</text>
      <text x={0} y={-214} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#B8322C">BỔ PHẾ</text>
      <path d="M-70 -170 Q-40 -200 -10 -170 Q20 -200 50 -170" stroke="#2E6A3A" strokeWidth={6} fill="none" />
      <ellipse cx={-50} cy={-380} rx={18} ry={60} fill="#FFFFFF" opacity={0.18} />
    </g>
    {[[720, 1260, -12, "200"], [800, 1300, 18, "100"], [690, 1340, 6, "200"], [840, 1230, -30, "200"]].map(([x, y, r, v], i) => (
      <Note key={i} x={x as number} y={y as number} r={r as number} s={1.6} v={v as string} />
    ))}
  </g>
);

/** Đôi chân trẻ con đi trên đường tối; phía sau, một đôi dép lê kéo theo, không có chân. */
const FollowingSlippers: React.FC = () => {
  const f = useCurrentFrame();
  const step = Math.sin(f / 6);
  return (
    <g>
      <Bg c="#1E1E26" light="#8A7AA8" lx={540} ly={700} />
      <rect y={900} width={W} height={H - 900} fill="#34343C" />
      <path d="M540 900 L540 1920" stroke="#5A5A62" strokeWidth={10} strokeDasharray="70 60" />
      {/* chân trẻ con (tiền cảnh) */}
      {[-1, 1].map((d, i) => (
        <g key={d} transform={`translate(${540 + d * 110} ${1660 + (i ? step : -step) * 30})`}>
          <rect x={-40} y={-260} width={80} height={240} fill="#3B3540" stroke={LINE} strokeWidth={5} />
          <path d="M-46 -20 Q-50 40 0 50 Q50 40 46 -20Z" fill="#C9A07A" stroke={LINE} strokeWidth={5} />
        </g>
      ))}
      {/* đôi dép lê phía sau, kéo theo */}
      {[-1, 1].map((d, i) => (
        <g key={d} transform={`translate(${540 + d * 70} ${1180 + (i ? -step : step) * 16})`} opacity={0.9}>
          <ellipse cx={0} cy={0} rx={46} ry={22} fill="#7A6A52" stroke={LINE} strokeWidth={4} />
          <path d="M-30 -6 Q0 -30 30 -6" stroke="#4A3A2A" strokeWidth={8} fill="none" />
        </g>
      ))}
      <ellipse cx={540} cy={1200} rx={160} ry={30} fill="#000" opacity={0.25} />
    </g>
  );
};

/** Chiếc chiếu cói ngoài hiên, vết lõm dài như có người nằm, ướt sương. */
const DentedMat: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#2E3440" light="#C8D4E0" />
      <path d="M100 900 L980 900 L1060 1760 L20 1760Z" fill="#C9B47A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 26 }).map((_, i) => <line key={i} x1={100 + i * 34} y1={900} x2={20 + i * 40} y2={1760} stroke="#A8925A" strokeWidth={4} />)}
      {[1100, 1400].map((y) => <line key={y} x1={70} y1={y} x2={1010} y2={y} stroke="#B8322C" strokeWidth={8} opacity={0.6} />)}
      {/* vết lõm hình người nằm */}
      <path d="M360 1000 Q520 960 640 1010 Q700 1160 680 1400 Q660 1620 560 1680 Q460 1660 420 1500 Q360 1260 360 1000Z" fill="#8A7A50" opacity={0.5} />
      <ellipse cx={510} cy={1000} rx={110} ry={70} fill="#8A7A50" opacity={0.5} />
      {/* giọt sương */}
      {Array.from({ length: 30 }).map((_, i) => (
        <circle key={i} cx={160 + ((i * 137) % 780)} cy={950 + ((i * 89) % 760)} r={5 + (i % 3)} fill="#E8F0F8" opacity={0.5 + Math.sin(f / 20 + i) * 0.2} />
      ))}
    </g>
  );
};

/** Lon sữa bò dưới gầm giường: tiền ướt sũng nhỏ nước bùn (wet) hoặc khô cong phẳng phiu. */
const MilkTin: React.FC<{ wet?: boolean }> = ({ wet }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c={wet ? "#1A1E22" : "#2E2A26"} light={wet ? "#7A9AB0" : "#FFE0A8"} />
      <rect y={1300} width={W} height={H - 1300} fill={wet ? "#2A2A28" : "#4A3E30"} />
      <g transform="translate(540 1420)">
        <rect x={-170} y={-380} width={340} height={380} rx={14} fill="#B9BCC0" stroke={LINE} strokeWidth={6} />
        <rect x={-170} y={-300} width={340} height={200} fill="#E8D9A0" stroke={LINE} strokeWidth={4} />
        <text x={0} y={-215} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#B8322C">SỮA ĐẶC</text>
        <text x={0} y={-160} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#3E5A7A">CÓ ĐƯỜNG</text>
        <ellipse cx={0} cy={-380} rx={170} ry={36} fill="#8A8E92" stroke={LINE} strokeWidth={5} />
        {[[-60, -400, -20], [20, -420, 15], [70, -395, 40], [-20, -440, -5]].map(([x, y, r], i) => (
          <Note key={i} x={x} y={y} r={r} s={1.3} v={i % 2 ? "100" : "200"} wet={wet} />
        ))}
        {wet && [0, 1, 2, 3].map((i) => {
          const dy = (f * 4 + i * 60) % 260;
          return <ellipse key={i} cx={-150 + i * 100} cy={-60 + dy} rx={8} ry={14} fill="#5A5038" opacity={1 - dy / 260} />;
        })}
        {wet && <ellipse cx={0} cy={20} rx={260} ry={40} fill="#3A3424" opacity={0.7} />}
      </g>
    </g>
  );
};

/** Bát hương trên ban Mẫu: một nén cháy bùng lên rồi lụi. */
const FlaringIncense: React.FC = () => {
  const f = useCurrentFrame();
  const flare = interpolate(f, [15, 25, 45, 70], [0, 1, 1, 0], clamp);
  return (
    <g>
      <Bg c="#3A1A14" light="#FFB860" />
      <rect y={1240} width={W} height={H - 1240} fill="#6E2A1E" />
      <rect y={1230} width={W} height={24} fill="#C99A3E" />
      <g transform="translate(540 1240)">
        <path d="M-190 -170 L190 -170 L150 0 Q0 40 -150 0Z" fill="#C9A23C" stroke={LINE} strokeWidth={6} />
        <ellipse cx={0} cy={-170} rx={190} ry={42} fill="#E3C46A" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-170} rx={160} ry={30} fill="#9A8E78" />
        {[-80, -40, 0, 40, 80].map((dx, i) => (
          <g key={dx}>
            <line x1={dx} y1={-180} x2={dx + (i - 2) * 6} y2={-600} stroke="#8A3A22" strokeWidth={7} />
            <circle cx={dx + (i - 2) * 6} cy={-604} r={i === 2 ? 8 + flare * 34 : 7} fill={i === 2 ? "#FFB040" : "#FF7A3D"} opacity={i === 2 ? 0.6 + flare * 0.4 : 1} />
            <path d={`M${dx + (i - 2) * 6} -612 q${Math.sin(f / 16 + i) * 30} -200 ${-20 + i * 10} -420`} stroke="#E8E2D6" strokeWidth={5} fill="none" opacity={0.3} />
          </g>
        ))}
        <ellipse cx={0} cy={-610} rx={60 + flare * 160} ry={60 + flare * 160} fill="#FFC870" opacity={flare * 0.35} />
      </g>
    </g>
  );
};

/** Mấy tờ tiền phẳng phiu đặt dưới bát hương mới ở khúc cua, đè hòn đá. */
const NotesUnderStone: React.FC = () => (
  <g>
    <Bg c="#3E4A36" light="#FFE9B0" />
    <rect y={1100} width={W} height={H - 1100} fill="#5E6A3E" />
    {[[400, 1340, -10, "200"], [520, 1360, 12, "100"], [460, 1400, 4, "200"]].map(([x, y, r, v], i) => (
      <Note key={i} x={x as number} y={y as number} r={r as number} s={1.8} v={v as string} />
    ))}
    <path d="M360 1360 Q380 1250 470 1240 Q580 1236 600 1330 Q590 1400 480 1410 Q370 1410 360 1360Z" fill="#8A8478" stroke={LINE} strokeWidth={6} />
    <Censer x={790} y={1380} s={2.2} lit fresh />
  </g>
);

const CLOSEUP9_LIST: Record<string, [string, React.FC]> = {
  tayLaKho: ["bàn tay nhỏ xòe ra dưới đèn pha, toàn lá khô ướt", HandLeaves],
  thuocHo: ["lọ thuốc ho bổ phế và nắm tiền nhàu trên bàn trạm xá", CoughSyrup],
  depTheo: ["đôi chân trẻ con đi trên đường tối, phía sau một đôi dép lê kéo theo", FollowingSlippers],
  chieuLom: ["chiếu cói ngoài hiên có vết lõm như người nằm, ướt sương", DentedMat],
  lonTienUot: ["lon sữa bò đựng tiền: tờ nào cũng ướt sũng, nhỏ nước bùn", () => <MilkTin wet />],
  lonTienKho: ["lon sữa bò đựng tiền: tiền khô cong, phẳng phiu", () => <MilkTin />],
  huongBung: ["bát hương ban Mẫu: một nén cháy bùng lên rồi lụi", FlaringIncense],
  tienDuoiDa: ["mấy tờ tiền đè hòn đá dưới bát hương mới ở khúc cua", NotesUnderStone],
};
export const CLOSEUP9 = Object.keys(CLOSEUP9_LIST);
export const CLOSEUP9_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP9_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup9: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP9_LIST[item]?.[1];
  return C ? <C /> : null;
};
