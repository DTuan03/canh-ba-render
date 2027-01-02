import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT } from "./library/Overlays";

/* Bộ nhận diện kênh CANH BA (ảnh tĩnh): ảnh đại diện vuông (cắt tròn) và ảnh bìa.
 * Cùng kiểu với nền "canhBa" trong video: trời đêm, trăng khuyết, mái làng và cây gạo in bóng, ba vạch mõ vàng. */

const GOLD = "#E9B949";
const CREAM = "#F6EED0";

const Sky: React.FC<{ w: number; h: number; stars?: number; moon: [number, number, number] }> = ({ w, h, stars = 60, moon }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="bSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#070B1A" />
        <stop offset="65%" stopColor="#121A36" />
        <stop offset="100%" stopColor="#24305C" />
      </linearGradient>
      <radialGradient id="bGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F6E7B0" stopOpacity={0.22} />
        <stop offset="100%" stopColor="#F6E7B0" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={w} height={h} fill="url(#bSky)" />
    {Array.from({ length: stars }).map((_, i) => {
      const x = (i * 157 + 31) % w, y = (i * 263 + 17) % (h * 0.75);
      return <circle key={i} cx={x} cy={y} r={i % 9 === 0 ? 2.6 : 1.4} fill={CREAM} opacity={0.35 + ((i * 37) % 60) / 100} />;
    })}
    <g transform={`translate(${moon[0]} ${moon[1]})`}>
      <circle r={moon[2] * 2.2} fill="url(#bGlow)" />
      <circle r={moon[2]} fill="#F6E7B0" />
      <circle cx={moon[2] * 0.42} cy={-moon[2] * 0.24} r={moon[2] * 0.9} fill="#0B1124" />
    </g>
  </svg>
);

/** Mái làng, lũy tre, cây gạo in bóng dọc chân ảnh. */
const Village: React.FC<{ w: number; h: number; base: number; scale?: number; tree?: number }> = ({ w, h, base, scale = 1, tree }) => {
  const s = scale;
  const roofs: string[] = [];
  for (let x = -40 * s, i = 0; x < w + 100; x += 230 * s, i++) {
    const hh = (i % 3 === 0 ? 70 : i % 3 === 1 ? 50 : 60) * s;
    roofs.push(`L${x} ${base} L${x + 30 * s} ${base - hh * 0.6} L${x + 115 * s} ${base - hh} L${x + 200 * s} ${base - hh * 0.6} L${x + 230 * s} ${base}`);
  }
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0 }}>
      <g fill="#05070F">
        {/* hàng cây sau mái làng */}
        {Array.from({ length: Math.ceil(w / (90 * s)) + 1 }).map((_, i) => (
          <circle key={i} cx={i * 90 * s + ((i * 37) % 30) * s} cy={base - (60 + ((i * 53) % 50)) * s} r={(48 + ((i * 29) % 30)) * s} fill="#0A0E1C" />
        ))}
        <path d={`M-50 ${h} L-50 ${base} ${roofs.join(" ")} L${w + 50} ${base} L${w + 50} ${h}Z`} />
        {tree !== undefined && (
          <g transform={`translate(${tree} ${base}) scale(${s})`}>
            <rect x={-20} y={-300} width={40} height={300} />
            {[
              [-70, -330, 80],
              [20, -390, 100],
              [100, -320, 70],
              [-20, -270, 60],
            ].map(([cx, cy, r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} />
            ))}
          </g>
        )}
      </g>
    </svg>
  );
};

const Knocks: React.FC<{ w: number; gap: number; h: number }> = ({ w, gap, h }) => (
  <div style={{ display: "flex", justifyContent: "center", gap }}>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{ width: w, height: h, borderRadius: h / 2, background: GOLD, boxShadow: `0 0 ${h * 2.4}px ${GOLD}` }} />
    ))}
  </div>
);

/** Ảnh đại diện 720×720 (Facebook, YouTube, TikTok cắt tròn): chữ nằm trong vòng tròn giữa. */
export const BrandAvatar: React.FC = () => (
  <AbsoluteFill style={{ background: "#070B1A", fontFamily: FONT }}>
    <Sky w={720} h={720} stars={40} moon={[545, 150, 40]} />
    <Village w={720} h={720} base={640} scale={0.7} />
    <div style={{ position: "absolute", top: 228, left: 0, right: 0, textAlign: "center" }}>
      <Knocks w={70} gap={22} h={9} />
      <div style={{ marginTop: 20, fontSize: 132, fontWeight: 900, letterSpacing: 6, lineHeight: 0.98, color: CREAM, textShadow: "0 0 36px rgba(233,185,73,0.55)" }}>
        CANH
        <br />
        BA
      </div>
    </div>
  </AbsoluteFill>
);

/** Ảnh bìa Facebook 1640×624 (hiển thị 820×312; ảnh đại diện đè giữa mép dưới, điện thoại cắt hai bên): chữ ở giữa, nửa trên. */
export const BrandCover: React.FC = () => (
  <AbsoluteFill style={{ background: "#070B1A", fontFamily: FONT }}>
    <Sky w={1640} h={624} stars={90} moon={[1460, 130, 56]} />
    <Village w={1640} h={624} base={600} scale={0.9} tree={250} />
    <div style={{ position: "absolute", top: 92, left: 0, right: 0, textAlign: "center" }}>
      <Knocks w={92} gap={30} h={10} />
      <div style={{ marginTop: 22, fontSize: 150, fontWeight: 900, letterSpacing: 18, lineHeight: 1, color: CREAM, textShadow: "0 0 40px rgba(233,185,73,0.5)" }}>
        CANH BA
      </div>
      <div style={{ marginTop: 22, fontSize: 46, fontWeight: 800, fontStyle: "italic", color: "#C9B98E" }}>Chuyện kể lúc canh ba</div>
    </div>
  </AbsoluteFill>
);

/* ================= Phương án B: Đèn lồng đỏ · trăng lớn sau chữ · mái đình cong ================= */

/** Mái đình cong vút in bóng. */
const DinhRoof: React.FC<{ x: number; y: number; s?: number; fill?: string }> = ({ x, y, s = 1, fill = "#04060C" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <path d="M-330 0 Q-360 -10 -380 -60 Q-330 -30 -280 -40 L-120 -150 L120 -150 L280 -40 Q330 -30 380 -60 Q360 -10 330 0Z" />
    <path d="M-150 -150 Q-170 -160 -185 -195 Q-150 -180 -120 -185 L-60 -230 L60 -230 L120 -185 Q150 -180 185 -195 Q170 -160 150 -150Z" />
    <rect x={-300} y={0} width={600} height={160} />
    <rect x={-30} y={-262} width={60} height={34} />
  </g>
);

/** Đèn lồng đỏ phát sáng. */
const Lantern: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id="lnGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FF7A3D" stopOpacity={0.55} />
        <stop offset="100%" stopColor="#FF7A3D" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="lnBody" cx="40%" cy="40%" r="70%">
        <stop offset="0%" stopColor="#FF6A3A" />
        <stop offset="100%" stopColor="#A0141C" />
      </radialGradient>
    </defs>
    <line x1={0} y1={-260} x2={0} y2={-70} stroke="#04060C" strokeWidth={4} />
    <circle r={210} fill="url(#lnGlow)" />
    <rect x={-34} y={-78} width={68} height={16} rx={4} fill="#E9B949" />
    <ellipse rx={78} ry={66} fill="url(#lnBody)" />
    {[-40, 0, 40].map((dx) => (
      <path key={dx} d={`M${dx} -62 Q${dx * 1.6} 0 ${dx} 62`} stroke="#7A0E14" strokeWidth={3} fill="none" />
    ))}
    <rect x={-34} y={62} width={68} height={16} rx={4} fill="#E9B949" />
    {[-18, -6, 6, 18].map((dx) => (
      <line key={dx} x1={dx} y1={78} x2={dx} y2={130} stroke="#C9372C" strokeWidth={4} />
    ))}
  </g>
);

const SkyB: React.FC<{ w: number; h: number; moon: [number, number, number]; stars?: number }> = ({ w, h, moon, stars = 70 }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="sbSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#03050D" />
        <stop offset="55%" stopColor="#0C1630" />
        <stop offset="100%" stopColor="#1B2C52" />
      </linearGradient>
      <radialGradient id="sbHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FCEBB6" stopOpacity={0.55} />
        <stop offset="40%" stopColor="#F2C46A" stopOpacity={0.18} />
        <stop offset="100%" stopColor="#F2C46A" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="sbMoon" cx="40%" cy="38%" r="65%">
        <stop offset="0%" stopColor="#FFF6D8" />
        <stop offset="100%" stopColor="#E8C878" />
      </radialGradient>
    </defs>
    <rect width={w} height={h} fill="url(#sbSky)" />
    {Array.from({ length: stars }).map((_, i) => {
      const x = (i * 173 + 11) % w, y = (i * 241 + 29) % (h * 0.7);
      return <circle key={i} cx={x} cy={y} r={i % 11 === 0 ? 2.4 : 1.2} fill="#F6EED0" opacity={0.3 + ((i * 41) % 60) / 100} />;
    })}
    <circle cx={moon[0]} cy={moon[1]} r={moon[2] * 2.4} fill="url(#sbHalo)" />
    <circle cx={moon[0]} cy={moon[1]} r={moon[2]} fill="url(#sbMoon)" />
    {[[-0.3, -0.2, 0.16], [0.25, 0.15, 0.12], [-0.05, 0.35, 0.09]].map(([dx, dy, r], i) => (
      <circle key={i} cx={moon[0] + dx * moon[2]} cy={moon[1] + dy * moon[2]} r={r * moon[2]} fill="#D9B45E" opacity={0.35} />
    ))}
    {/* mây mỏng vắt ngang trăng */}
    <path d={`M${moon[0] - moon[2] * 2} ${moon[1] + moon[2] * 0.35} q${moon[2]} ${-moon[2] * 0.25} ${moon[2] * 2.2} 0 t${moon[2] * 2} 0`} stroke="#0C1630" strokeWidth={moon[2] * 0.16} fill="none" opacity={0.85} strokeLinecap="round" />
  </svg>
);

const TitleB: React.FC<{ size: number; spacing: number; twoLines?: boolean }> = ({ size, spacing, twoLines }) => (
  <div
    style={{
      fontSize: size,
      fontWeight: 900,
      letterSpacing: spacing,
      lineHeight: 0.98,
      backgroundImage: "linear-gradient(180deg, #FFF4D2 0%, #F3D27A 55%, #C98A2C 100%)",
      WebkitBackgroundClip: "text",
      color: "transparent",
      WebkitTextStroke: `${Math.round(size / 28)}px #2A1406`,
      paintOrder: "stroke fill",
      filter: "drop-shadow(0 5px 0 #140803) drop-shadow(0 0 18px rgba(0,0,0,0.8))",
    }}
  >
    {twoLines ? (
      <>
        CANH
        <br />
        BA
      </>
    ) : (
      "CANH BA"
    )}
  </div>
);

export const BrandAvatarB: React.FC = () => (
  <AbsoluteFill style={{ background: "#03050D", fontFamily: FONT }}>
    <SkyB w={720} h={720} moon={[360, 330, 175]} stars={40} />
    <svg width={720} height={720} viewBox="0 0 720 720" style={{ position: "absolute", inset: 0 }}>
      <DinhRoof x={360} y={640} s={0.95} />
      <Lantern x={545} y={560} s={0.55} />
    </svg>
    <div style={{ position: "absolute", top: 205, left: 0, right: 0, textAlign: "center" }}>
      <TitleB size={150} spacing={6} twoLines />
    </div>
  </AbsoluteFill>
);

export const BrandCoverB: React.FC = () => (
  <AbsoluteFill style={{ background: "#03050D", fontFamily: FONT }}>
    <SkyB w={1640} h={624} moon={[820, 230, 190]} stars={100} />
    <svg width={1640} height={624} viewBox="0 0 1640 624" style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 24 }).map((_, i) => (
        <circle key={i} cx={i * 72 + ((i * 31) % 20)} cy={560 - ((i * 47) % 60)} r={46 + ((i * 23) % 28)} fill="#070B18" />
      ))}
      <DinhRoof x={250} y={560} s={0.75} />
      <DinhRoof x={1400} y={580} s={0.6} />
      <Lantern x={1180} y={300} s={0.7} />
      <Lantern x={460} y={330} s={0.55} />
      <rect y={560} width={1640} height={64} fill="#04060C" />
    </svg>
    <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
      <TitleB size={168} spacing={20} />
      <div style={{ marginTop: 16, fontSize: 44, fontWeight: 800, fontStyle: "italic", color: "#F6EED0", textShadow: "0 2px 0 #000, 0 0 18px #000" }}>
        Chuyện kể lúc canh ba
      </div>
    </div>
  </AbsoluteFill>
);

/* ================= Phương án C: Trăng máu · bóng người đội nón dưới gốc cây ================= */

const SkyC: React.FC<{ w: number; h: number; moon: [number, number, number] }> = ({ w, h, moon }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="scSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0A0306" />
        <stop offset="60%" stopColor="#2A0A10" />
        <stop offset="100%" stopColor="#5A1418" />
      </linearGradient>
      <radialGradient id="scHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FF5A3A" stopOpacity={0.5} />
        <stop offset="100%" stopColor="#FF5A3A" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="scMoon" cx="40%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#FFB08A" />
        <stop offset="100%" stopColor="#C2281E" />
      </radialGradient>
    </defs>
    <rect width={w} height={h} fill="url(#scSky)" />
    <circle cx={moon[0]} cy={moon[1]} r={moon[2] * 2.3} fill="url(#scHalo)" />
    <circle cx={moon[0]} cy={moon[1]} r={moon[2]} fill="url(#scMoon)" />
    {/* sương */}
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={w * (0.2 + i * 0.35)} cy={h * 0.86} rx={w * 0.35} ry={h * 0.05} fill="#E8C8C0" opacity={0.08} />
    ))}
  </svg>
);

/** Bóng người đội nón lá đứng quay lưng (một mình, lặng). */
const NonLaFigure: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#050103">
    <path d="M-70 -250 L0 -300 L70 -250Z" />
    <rect x={-14} y={-252} width={28} height={18} />
    <path d="M-34 -236 Q-46 -150 -52 0 L52 0 Q46 -150 34 -236Z" />
    <path d="M-34 -230 L-60 -120 L-48 -118 Z M34 -230 L60 -120 L48 -118Z" />
  </g>
);

const BigTree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#050103">
    <path d="M-30 0 Q-20 -200 -60 -330 L-30 -340 Q10 -220 20 -120 Q60 -260 130 -330 L150 -310 Q70 -220 40 0Z" />
    {[[-80, -380, 110], [40, -440, 140], [170, -370, 100], [-20, -320, 90], [110, -300, 80]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} />
    ))}
    {[-60, 0, 60, 120].map((dx) => (
      <path key={dx} d={`M${dx} -300 q6 120 -4 230`} stroke="#050103" strokeWidth={4} fill="none" />
    ))}
  </g>
);

const TitleC: React.FC<{ size: number; spacing: number; twoLines?: boolean }> = ({ size, spacing, twoLines }) => (
  <div style={{ fontSize: size, fontWeight: 900, letterSpacing: spacing, lineHeight: 0.98, color: "#FFF1E6", textShadow: "0 4px 0 #3A0508, 0 0 30px rgba(255,90,58,0.65)" }}>
    {twoLines ? (
      <>
        CANH
        <br />
        BA
      </>
    ) : (
      "CANH BA"
    )}
  </div>
);

export const BrandAvatarC: React.FC = () => (
  <AbsoluteFill style={{ background: "#0A0306", fontFamily: FONT }}>
    <SkyC w={720} h={720} moon={[470, 210, 120]} />
    <svg width={720} height={720} viewBox="0 0 720 720" style={{ position: "absolute", inset: 0 }}>
      <BigTree x={150} y={720} s={0.8} />
      <NonLaFigure x={520} y={690} s={0.55} />
      <rect y={680} width={720} height={40} fill="#050103" />
    </svg>
    <div style={{ position: "absolute", top: 225, left: 0, right: 0, textAlign: "center" }}>
      <TitleC size={150} spacing={6} twoLines />
    </div>
  </AbsoluteFill>
);

export const BrandCoverC: React.FC = () => (
  <AbsoluteFill style={{ background: "#0A0306", fontFamily: FONT }}>
    <SkyC w={1640} h={624} moon={[1260, 200, 140]} />
    <svg width={1640} height={624} viewBox="0 0 1640 624" style={{ position: "absolute", inset: 0 }}>
      <BigTree x={230} y={624} s={0.95} />
      <NonLaFigure x={1330} y={600} s={0.7} />
      <path d="M0 600 Q400 570 820 590 T1640 585 L1640 624 L0 624Z" fill="#050103" />
    </svg>
    <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: 30, marginBottom: 22 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 92, height: 10, borderRadius: 5, background: "#FF5A3A", boxShadow: "0 0 22px #FF5A3A" }} />
        ))}
      </div>
      <TitleC size={160} spacing={20} />
      <div style={{ marginTop: 18, fontSize: 44, fontWeight: 800, fontStyle: "italic", color: "#E8B8A8" }}>Chuyện kể lúc canh ba</div>
    </div>
  </AbsoluteFill>
);

/* ================= Ảnh biểu ngữ YouTube 2560×1440 (kiểu B) =================
 * Vùng an toàn (hiện trên mọi thiết bị): 1546×423 ở giữa → x 507–2053, y 508–931. Chữ nằm trọn trong vùng này.
 * Phần ngoài chỉ TV mới thấy: để trời, sao, mái đình, đèn lồng trang trí. */
export const BrandYoutubeB: React.FC = () => (
  <AbsoluteFill style={{ background: "#03050D", fontFamily: FONT }}>
    <SkyB w={2560} h={1440} moon={[1280, 700, 300]} stars={220} />
    <svg width={2560} height={1440} viewBox="0 0 2560 1440" style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={i * 68 + ((i * 31) % 20)} cy={1120 - ((i * 47) % 70)} r={60 + ((i * 23) % 34)} fill="#070B18" />
      ))}
      <DinhRoof x={330} y={1130} s={1.1} />
      <DinhRoof x={2250} y={1150} s={0.95} />
      <rect y={1130} width={2560} height={310} fill="#04060C" />
      {/* đèn lồng hai bên mép vùng an toàn */}
      <Lantern x={400} y={690} s={0.85} />
      <Lantern x={2160} y={670} s={0.95} />
    </svg>
    <div style={{ position: "absolute", top: 585, left: 0, right: 0, textAlign: "center" }}>
      <TitleB size={176} spacing={22} />
      <div style={{ marginTop: 22, fontSize: 60, fontWeight: 800, fontStyle: "italic", color: "#F6EED0", textShadow: "0 3px 0 #000, 0 0 22px #000" }}>
        Chuyện kể lúc canh ba
      </div>
    </div>
  </AbsoluteFill>
);

/** Nền kiểu B cho khung dọc (màn kết Reels): trời đêm, trăng lớn, mái đình, đèn lồng; không chữ. */
export const BrandBg: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <>
    <SkyB w={w} h={h} moon={[w / 2, h * 0.36, w * 0.3]} stars={120} />
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 18 }).map((_, i) => (
        <circle key={i} cx={i * 66 + ((i * 31) % 20)} cy={h - 330 - ((i * 47) % 60)} r={56 + ((i * 23) % 30)} fill="#070B18" />
      ))}
      <DinhRoof x={w / 2} y={h - 300} s={1.2} />
      <rect y={h - 300} width={w} height={300} fill="#04060C" />
      <Lantern x={150} y={420} s={0.8} />
      <Lantern x={w - 150} y={400} s={0.9} />
    </svg>
  </>
);
