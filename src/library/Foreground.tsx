import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { BanNuoc } from "./ChauLucDo";
import { affFront } from "./DoAff";
import { h3Front } from "./SceneryH3";
import { quanTranhFront } from "./SceneryQuanTranhNen";

/**
 * Lớp TIỀN CẢNH vẽ ĐÈ LÊN nhân vật (trường "front" của cảnh), cho cảnh có chiều sâu.
 * Nhiều món cách nhau bằng dấu cách; món nào có số thì viết "món@số" (thường là độ cao y, khung 1920).
 *   grass         cỏ dại mép dưới khung, lay nhẹ
 *   reeds         lau sậy cao hai góc dưới (bờ sông, bãi)
 *   pillarL/R     cột gỗ sát ống kính bên trái / phải
 *   netL/R        mép màn tuyn buông bên trái / phải
 *   rail@y        lan can cầu tre ngang khung ở độ cao y (mặc định 1640)
 *   water@y       mặt nước đục ngang khung từ y trở xuống, có sóng (người lội: chân chìm sau nước)
 *   leaves        cành lá rủ từ mép trên khung
 *   khachNgoi@y   hàng khách dự canh hầu ngồi quay lưng sát ống kính (bóng tối viền nến)
 *   frame         khung cửa tối viền quanh (nhìn trộm qua cửa)
 *   banTien/banHop/banCom  bàn nước gỗ che nửa dưới người đứng sau bàn: ba xấp tiền / hộp quà / mâm cơm
 *   dark          tối sát mép khung phía trước (tiền cảnh mờ tối, đẩy mắt vào giữa)
 *   denDau@y amChen@y chaiRuaBat@y tatLen@y mutLac@y   đồ vật aff đợt 2 đặt góc phải (thêm L = góc trái: denDauL@y), xem DoAff.tsx
 */
export const Foreground: React.FC<{ spec?: string; night?: boolean }> = ({ spec, night }) => {
  const f = useCurrentFrame();
  if (!spec) return null;
  const items = spec.split(/\s+/).filter(Boolean).map((t) => {
    const [k, v] = t.split("@");
    return { k, v: v != null ? Number(v) : undefined };
  });
  const tone = (c: string, n: string) => (night ? n : c);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs>
        <linearGradient id="fgWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tone("#9A5E40", "#4A3428")} stopOpacity={0.92} />
          <stop offset="100%" stopColor={tone("#5A3424", "#22160F")} stopOpacity={1} />
        </linearGradient>
        <radialGradient id="fgDark" cx="50%" cy="45%" r="75%">
          <stop offset="60%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.7} />
        </radialGradient>
      </defs>
      {items.map(({ k, v }, idx) => {
        switch (k) {
          case "banTien":
          case "banHop":
          case "banCom":
            return <BanNuoc key={idx} mon={k.slice(3).toLowerCase()} />;
          case "thuyen": { // thuyền nan che chân người đứng trong: thuyen@<y mép mạn>
            const y = (v ?? 1330) + Math.sin(f / 24) * 6;
            return <g key={idx} transform={`translate(540 ${y})`} stroke="#2B2233" strokeWidth={6} strokeLinejoin="round"><path d="M-430 -40 Q0 70 430 -40 L340 110 Q0 170 -340 110Z" fill="#8A5A3A" /><path d="M-400 6 Q0 112 400 6" fill="none" strokeWidth={4} /></g>;
          }
          case "chan": // chăn đắp ngang người nằm giường: chan@<y mép trên>
            return <path key={idx} d={`M610 ${v ?? 1200} Q800 ${(v ?? 1200) - 50} 1030 ${v ?? 1200} L1044 1345 H590Z`} fill={tone("#B5605E", "#6A3F4C")} stroke="#2B2233" strokeWidth={5} strokeLinejoin="round" />;
          case "grass":
            return (
              <g key={idx}>
                {Array.from({ length: 34 }).map((_, i) => {
                  const x = (i * 97) % 1120 - 20;
                  const h = 90 + ((i * 53) % 120);
                  const sway = Math.sin(f / 18 + i) * 10;
                  return <path key={i} d={`M${x} 1940 Q${x + sway} ${1940 - h / 2} ${x + sway * 2 + (i % 2 ? 14 : -14)} ${1940 - h}`} stroke={tone(i % 3 ? "#3E5A2C" : "#55703A", i % 3 ? "#1A2418" : "#24301E")} strokeWidth={10 + (i % 3) * 3} fill="none" strokeLinecap="round" />;
                })}
              </g>
            );
          case "reeds":
            return (
              <g key={idx}>
                {[0, 1].map((side) =>
                  Array.from({ length: 11 }).map((_, i) => {
                    const x0 = side ? 1100 - i * 26 : -20 + i * 26;
                    const h = 420 + ((i * 71) % 260);
                    const sway = Math.sin(f / 22 + i + side) * 18;
                    return (
                      <g key={`${side}-${i}`}>
                        <path d={`M${x0} 1940 Q${x0 + sway / 2} ${1940 - h / 2} ${x0 + sway} ${1940 - h}`} stroke={tone("#6A6A3E", "#3A3E2C")} strokeWidth={11} fill="none" />
                        <ellipse cx={x0 + sway} cy={1940 - h - 30} rx={12} ry={46} fill={tone("#C8B890", "#6A6A58")} transform={`rotate(${sway} ${x0 + sway} ${1940 - h - 30})`} />
                      </g>
                    );
                  }),
                )}
              </g>
            );
          case "pillarL":
          case "pillarR": {
            const x = k === "pillarL" ? -30 : W - 130;
            return (
              <g key={idx}>
                <rect x={x} y={-20} width={160} height={H + 40} fill={tone("#4A3022", "#1A120C")} stroke={LINE} strokeWidth={6} />
                <rect x={x + (k === "pillarL" ? 120 : 10)} y={-20} width={24} height={H + 40} fill={tone("#6A4632", "#2A1C14")} opacity={0.8} />
                {[300, 900, 1500].map((y) => <path key={y} d={`M${x + 20} ${y} q60 30 120 0`} stroke="#2A1A10" strokeWidth={4} fill="none" opacity={0.6} />)}
              </g>
            );
          }
          case "netL":
          case "netR": {
            const L = k === "netL";
            return (
              <g key={idx} opacity={night ? 0.28 : 0.42}>
                <path d={L ? `M-10 -10 L200 -10 Q${170 + Math.sin(f / 30) * 10} 960 220 1940 L-10 1940Z` : `M1090 -10 L880 -10 Q${910 + Math.sin(f / 30) * 10} 960 860 1940 L1090 1940Z`} fill="#EEF2F4" />
                {[0, 1, 2, 3].map((i) => <line key={i} x1={L ? 30 + i * 44 : 1050 - i * 44} y1={0} x2={L ? 40 + i * 46 : 1040 - i * 46} y2={1920} stroke="#FFFFFF" strokeWidth={4} />)}
              </g>
            );
          }
          case "rail": {
            const y = v ?? 1640;
            return (
              <g key={idx}>
                <rect x={-20} y={y} width={W + 40} height={26} fill={tone("#8A7240", "#2E2618")} stroke={LINE} strokeWidth={5} />
                <rect x={-20} y={y + 90} width={W + 40} height={22} fill={tone("#7A6436", "#262014")} stroke={LINE} strokeWidth={5} />
                {[60, 330, 600, 870].map((x) => <rect key={x} x={x} y={y - 30} width={34} height={H - y + 40} fill={tone("#6A5430", "#201A10")} stroke={LINE} strokeWidth={5} />)}
              </g>
            );
          }
          case "water": {
            const y = v ?? 1500;
            return (
              <g key={idx}>
                <path d={`M-20 ${y} ${Array.from({ length: 12 }).map((_, i) => `Q${i * 100 + 50 - 20} ${y + Math.sin(f / 9 + i) * 12 - 10} ${i * 100 + 80} ${y}`).join(" ")} L1100 1940 L-20 1940Z`} fill="url(#fgWater)" />
                {Array.from({ length: 9 }).map((_, i) => {
                  const t = ((f * 1.4 + i * 70) % 600) / 600;
                  return <path key={i} d={`M${1100 - t * 1300 + (i % 3) * 80} ${y + 20 + (i % 4) * 60} q40 -10 90 0`} stroke={tone("#E8B48C", "#8A6A54")} strokeWidth={5} fill="none" opacity={0.55} />;
                })}
              </g>
            );
          }
          case "leaves":
            return (
              <g key={idx}>
                {Array.from({ length: 16 }).map((_, i) => {
                  const x = (i * 83) % 1100;
                  const sway = Math.sin(f / 26 + i) * 8;
                  const len = 120 + ((i * 37) % 160);
                  return (
                    <g key={i} transform={`translate(${x + sway} 0)`}>
                      <path d={`M0 -10 Q10 ${len / 2} 0 ${len}`} stroke={tone("#3A4A28", "#141A10")} strokeWidth={6} fill="none" />
                      {[0.4, 0.7, 1].map((p) => <ellipse key={p} cx={(p * 20) % 18 - 6} cy={len * p} rx={18} ry={40} fill={tone(i % 2 ? "#3E6A30" : "#4E7A3A", i % 2 ? "#16241A" : "#1C2C1E")} transform={`rotate(${p * 60 - 30} 0 ${len * p})`} />)}
                    </g>
                  );
                })}
              </g>
            );
          case "frame":
            return <path key={idx} d={`M-10 -10 H1090 V1930 H-10Z M110 160 V1800 H970 V160Z`} fillRule="evenodd" fill={tone("#2A1C14", "#0A0806")} stroke={LINE} strokeWidth={8} />;
          case "khachNgoi":
            // hàng khách dự canh hầu ngồi sát ống kính, nhìn từ sau lưng (bóng tối viền nến vàng)
            return (
              <g key={idx}>
                {[-20, 180, 420, 660, 900, 1080].map((x, i) => {
                  const y = (v ?? 1800) + (i % 2) * 46 + Math.sin(f / 30 + i) * 3;
                  return (
                    <g key={x} transform={`translate(${x} ${y})`}>
                      <path d="M-130 260 Q-130 96 -44 74 L44 74 Q130 96 130 260Z" fill="#140A0A" stroke="#E8A040" strokeOpacity={0.45} strokeWidth={4} />
                      <ellipse cx={0} cy={20} rx={56} ry={64} fill="#140A0A" stroke="#E8A040" strokeOpacity={0.45} strokeWidth={4} />
                      {i % 2 === 0 && <ellipse cx={0} cy={-40} rx={28} ry={22} fill="#140A0A" stroke="#E8A040" strokeOpacity={0.4} strokeWidth={4} />}
                    </g>
                  );
                })}
              </g>
            );
          case "dark":
            return <rect key={idx} width={W} height={H} fill="url(#fgDark)" />;
          default: {
            const aff = affFront(k, v, idx, f);
            if (aff) return aff;
            const Qt = quanTranhFront[k];
            return Qt ? <Qt key={idx} /> : h3Front(k, v, idx);
          }
        }
      })}
    </svg>
  );
};
