import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";
import { CoChinSongSon } from "./SceneryCoChin";

/* "Mẹ gọi cửa" (14/12/2026). Ý Yên, Nam Định, ngày nay (dựng).
 * Con tà đội lốt mẹ: cái bóng đen cao lêu nghêu, khoác áo nâu khâm liệm của bà Thơm, không có mặt, tay dài chạm đất.
 * Cô Chín: dùng lại CoChinSongSon (áo hồng đào, quạt lông trắng; 2B-2). */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const NAU = "#6A4A32";
const HONG = "#F2A0B4";

/* ---------- con tà khoác áo nâu: (x, y) = chân; s=1 cao ~1000 ---------- */
export const TaAoNau: React.FC<{ x: number; y: number; s?: number; mode?: "dung" | "vuon" | "chay"; t0?: number }> = ({ x, y, s = 1, mode = "dung" }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 8) * 12;
  const burn = mode === "chay" ? Math.min(1, f / 50) : 0;
  const reach = mode === "vuon" ? Math.min(1, f / 40) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - burn * 0.9}>
      <ellipse cx={0} cy={-500} rx={380} ry={600} fill="#000" opacity={0.3} />
      {/* thân đen dài */}
      <path d="M-70 0 Q-110 -420 -60 -900 Q0 -940 60 -900 Q110 -420 70 0Z" fill="#070606" />
      {/* áo nâu khoác lệch */}
      <path d={`M-150 -820 Q0 -880 150 -820 L190 ${-360 + w * 0.3} Q0 -330 -190 ${-360 - w * 0.3}Z`} fill={NAU} stroke="#2A1A10" strokeWidth={6} />
      <path d="M0 -860 L-40 -560 M0 -860 L40 -560" stroke="#3A2618" strokeWidth={6} />
      {[0, 1, 2].map((i) => <circle key={i} cx={-30} cy={-760 + i * 70} r={7} fill="#C9A25A" />)}
      {/* tay dài */}
      <path d={`M-140 -800 Q${-300 - reach * 120} ${-500 + w} ${-260 - reach * 260} ${-40 + w - reach * 380}`} stroke="#070606" strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={`M140 -800 Q${300 + reach * 60} ${-500 - w} ${270 + reach * 80} ${-30 - w - reach * 200}`} stroke="#070606" strokeWidth={30} fill="none" strokeLinecap="round" />
      {[-1, 0, 1].map((k) => (
        <path key={k} d={`M${-260 - reach * 260} ${-40 + w - reach * 380} l${-30 + k * 20} ${40 + Math.abs(k) * 6}`} stroke="#070606" strokeWidth={10} strokeLinecap="round" />
      ))}
      {/* đầu không mặt, búi tóc như bà già */}
      <ellipse cx={0} cy={-990} rx={95} ry={115} fill="#070606" />
      <ellipse cx={0} cy={-1100} rx={55} ry={34} fill="#070606" />
      {mode === "chay" && <Glow x={0} y={-500} r={560} k={0.9} />}
      {mode === "chay" &&
        Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d={`M${-90 + i * 16} ${-80 - i * 70} q${Math.sin(f / 3 + i) * 24} -70 0 -140`} stroke={i % 2 ? HONG : "#FFE8F0"} strokeWidth={20} strokeLinecap="round" fill="none" opacity={burn} />
        ))}
    </g>
  );
};

/* vong bà Thơm đứng ngoài vườn quay lưng mà mặt nhìn vào: (x,y)=chân, s=1 cao ~420 */
const BaQuayLung: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.85}>
    <path d="M-60 0 L-70 -260 Q0 -300 70 -260 L60 0Z" fill="#4A3A2C" />
    <ellipse cx={0} cy={-320} rx={52} ry={60} fill="#D8D0C4" />
    <ellipse cx={0} cy={-372} rx={50} ry={22} fill="#8A847C" />
    <ellipse cx={-18} cy={-320} rx={7} ry={10} fill="#0A0808" />
    <ellipse cx={18} cy={-320} rx={7} ry={10} fill="#0A0808" />
    <path d="M-14 -290 Q0 -296 14 -290" stroke="#0A0808" strokeWidth={4} fill="none" />
  </g>
);

/* ---------- CỬA NHÀ ANH CẢ (trong nhà nhìn ra cửa chính) ----------
 * Cửa gỗ hai cánh, ô kính mờ phía trên, then cài; cửa sổ trái nhìn ra vườn.
 * Người ngồi sau cửa: sit x≈0.5 y≈1700 size 560 · đứng trước cửa: y≈1820 size 620 · ở cửa sổ: x≈0.2 y≈1760.
 * variants: ngay (ban ngày) · rung (cửa rung bần bật) · bong (bóng bà già in lên kính) · nuoc (nước đen loang dưới khe cửa)
 *   · mo (cửa bật tung, ngoài là con tà khoác áo nâu) · vuon (tà vươn tay vào) · suong (cửa mở, ngoài sương, trống) · cuaSo (cửa sổ: bà đứng ngoài vườn) · lua (ánh lửa hồng hắt vào) */
export const CuaNhaCa: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("ngay");
  const mo = has("mo") || has("vuon") || has("suong");
  const jit = has("rung") ? Math.sin(f * 2.3) * 6 + Math.sin(f * 4.1) * 3 : 0;
  const wall = day ? "#D8CDBA" : "#2A2622";
  return (
    <g>
      <rect width={W} height={H} fill={wall} />
      <rect y={1580} width={W} height={H - 1580} fill={day ? "#B8AA98" : "#1C1A18"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 200 - 40} y1={1580} x2={i * 260 - 240} y2={H} stroke={day ? "#A0927E" : "#14120F"} strokeWidth={3} />)}
      <line x1={0} y1={1580} x2={W} y2={1580} stroke={LINE} strokeWidth={5} />
      {/* khung cửa */}
      <rect x={280} y={440} width={520} height={1150} fill="#1A120C" stroke={LINE} strokeWidth={8} />
      {mo ? (
        <g>
          <rect x={290} y={450} width={500} height={1130} fill={has("suong") ? "#5A6670" : "#0C0E14"} />
          {/* sân ngoài */}
          <path d="M290 1300 L790 1300 L790 1580 L290 1580Z" fill={has("suong") ? "#6A747A" : "#151A20"} />
          <rect x={290} y={1040} width={500} height={60} fill={has("suong") ? "#7A848A" : "#1E242C"} />
          {has("suong") && [0, 1, 2].map((i) => <ellipse key={i} cx={540 + Math.sin(f / 40 + i) * 60} cy={1200 + i * 120} rx={300} ry={50} fill="#C8D0D4" opacity={0.35} />)}
          {/* hai cánh cửa bật vào trong */}
          <path d="M280 440 L170 400 L170 1640 L280 1590Z" fill="#5A3A22" stroke={LINE} strokeWidth={6} />
          <path d="M800 440 L910 400 L910 1640 L800 1590Z" fill="#5A3A22" stroke={LINE} strokeWidth={6} />
          {(has("mo") || has("vuon")) && <TaAoNau x={540} y={1560} s={1.02} mode={has("vuon") ? "vuon" : "dung"} />}
        </g>
      ) : (
        <g transform={`translate(${jit} 0)`}>
          {[0, 1].map((k) => (
            <g key={k}>
              <rect x={290 + k * 250} y={450} width={240} height={1130} fill="#6A4428" stroke={LINE} strokeWidth={5} />
              <rect x={318 + k * 250} y={500} width={184} height={380} fill={day ? "#C8D4DA" : "#3A4048"} stroke={LINE} strokeWidth={4} />
              <rect x={318 + k * 250} y={960} width={184} height={540} fill="#5A3A22" stroke="#3A2414" strokeWidth={4} />
            </g>
          ))}
          {has("bong") && (
            <g opacity={0.85 + Math.sin(f / 6) * 0.1}>
              <ellipse cx={560} cy={640} rx={70} ry={80} fill="#0A0A0C" />
              <ellipse cx={560} cy={570} rx={48} ry={26} fill="#0A0A0C" />
              <path d="M470 880 Q480 720 560 710 Q640 720 650 880Z" fill="#0A0A0C" />
              <path d={`M640 760 Q700 ${700 + Math.sin(f / 4) * 20} 690 600`} stroke="#0A0A0C" strokeWidth={26} strokeLinecap="round" fill="none" />
            </g>
          )}
          {/* then cài */}
          <rect x={500} y={1020} width={80} height={26} rx={6} fill="#B8A070" stroke={LINE} strokeWidth={3} transform={`rotate(${has("rung") ? Math.sin(f * 3) * 5 : 0} 540 1033)`} />
          <circle cx={520} cy={1100} r={12} fill="#B8A070" stroke={LINE} strokeWidth={3} />
          <circle cx={560} cy={1100} r={12} fill="#B8A070" stroke={LINE} strokeWidth={3} />
        </g>
      )}
      {has("nuoc") && (
        <path d={`M300 1590 Q420 ${1640 + Math.min(80, f)} 540 ${1600 + Math.min(220, f * 2)} Q680 ${1650 + Math.min(120, f)} 780 1590Z`} fill="#06080A" opacity={0.9} />
      )}
      {/* cửa sổ trái */}
      <rect x={40} y={620} width={190} height={420} fill={day ? "#A8C0CC" : "#0E1218"} stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={78 + i * 38} y1={620} x2={78 + i * 38} y2={1040} stroke={LINE} strokeWidth={5} />)}
      {has("cuaSo") && (
        <g>
          <rect x={40} y={620} width={190} height={420} fill="#141A1E" />
          <path d="M40 960 Q130 930 230 970 L230 1040 L40 1040Z" fill="#0A0E10" />
          <BaQuayLung x={140} y={1000} s={0.75} />
          {[0, 1, 2, 3].map((i) => <line key={i} x1={78 + i * 38} y1={620} x2={78 + i * 38} y2={1040} stroke={LINE} strokeWidth={5} />)}
        </g>
      )}
      {/* lịch, bàn thờ nhỏ góc phải */}
      <rect x={880} y={700} width={150} height={110} fill={day ? "#8A3A2A" : "#3A1A14"} stroke={LINE} strokeWidth={4} />
      <rect x={870} y={810} width={170} height={20} fill="#3A2416" />
      {!day && <Glow x={950} y={760} r={120} k={0.25} />}
      {has("lua") && <rect width={W} height={H} fill={HONG} opacity={0.18 + Math.sin(f / 3) * 0.05} />}
      {!day && !has("lua") && <rect width={W} height={H} fill="#06080E" opacity={0.25} />}
    </g>
  );
};

/* ---------- SÂN NHÀ ANH CẢ đêm (từ hiên nhìn ra cổng, đồng xa) ----------
 * Cô Chín giữa sân; con tà ở cổng. Người ở hiên: x≈0.2 / 0.8 y≈1820 size 600 (đứng), quỳ kneel y≈1840.
 * variants: ta (tà đứng giữa sân) · co (Cô Chín) · hien (Cô hiện dần) · vung (Cô vung quạt, gió, tà bị hất cháy ở xa) · tro (tiền cháy, tro bay) · suong (sân sương, trống) · sang (rạng sáng) */
export const SanNhaCa: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sang = has("sang");
  const co = has("co") || has("hien") || has("vung");
  return (
    <g>
      <rect width={W} height={H} fill={sang ? "#B8C4CC" : "#0C1018"} />
      {!sang && <circle cx={860} cy={300} r={60} fill="#E8E4D0" opacity={0.85} />}
      <path d="M0 980 Q300 940 540 960 Q800 980 1080 950 L1080 1060 L0 1060Z" fill={sang ? "#6A8A6A" : "#121A16"} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${60 + i * 190} 980 q30 -120 60 0`} fill={sang ? "#4A6A4A" : "#0A100C"} />)}
      {/* tường rào, cổng */}
      <rect x={0} y={1000} width={W} height={180} fill={sang ? "#A89A88" : "#2A2622"} stroke={LINE} strokeWidth={5} />
      <rect x={400} y={960} width={280} height={240} fill={sang ? "#8A9AA4" : "#14181E"} stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={420 + i * 48} y1={960} x2={420 + i * 48} y2={1200} stroke={LINE} strokeWidth={5} />)}
      {/* cây chuối */}
      <path d="M140 1200 L160 760" stroke="#2A3A22" strokeWidth={26} />
      {[-1, 1, -1, 1].map((d, i) => <path key={i} d={`M160 ${780 + i * 40} q${d * 160} -60 ${d * 220} 40`} stroke={sang ? "#5A8A4A" : "#1A2A18"} strokeWidth={40} fill="none" strokeLinecap="round" />)}
      {/* nền sân */}
      <rect y={1180} width={W} height={H - 1180} fill={sang ? "#9A8E80" : "#1A1816"} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1240 + i * 100} x2={W} y2={1240 + i * 100} stroke={sang ? "#8A7E70" : "#121010"} strokeWidth={3} />)}
      {has("suong") && [0, 1, 2].map((i) => <ellipse key={i} cx={540 + Math.sin(f / 50 + i) * 80} cy={1150 + i * 140} rx={520} ry={60} fill="#C8D0D4" opacity={0.3} />)}
      {has("ta") && <TaAoNau x={540} y={1500} s={1} mode="vuon" />}
      {has("vung") && <TaAoNau x={880} y={1060} s={0.42} mode="chay" />}
      {co && (
        <g>
          <Glow x={540} y={1100} r={900} k={has("vung") ? 0.6 : 0.45} />
          <rect width={W} height={H} fill={HONG} opacity={0.08} />
          <CoChinSongSon x={540} y={1700} s={0.92} pose={has("vung") ? "vung" : "quat"} appear={has("hien")} />
        </g>
      )}
      {has("vung") &&
        Array.from({ length: 9 }).map((_, i) => {
          const t = ((f * 2 + i * 23) % 120) / 120;
          return <path key={i} d={`M${200 + t * 700} ${700 + i * 90} q120 -30 240 0`} stroke="#FFE8F0" strokeWidth={8} fill="none" opacity={0.7 * (1 - t)} strokeLinecap="round" />;
        })}
      {has("tro") &&
        Array.from({ length: 40 }).map((_, i) => {
          const t = ((f * 1.4 + i * 17) % 160) / 160;
          const x = (i * 97) % W;
          return (
            <g key={i} transform={`translate(${x + Math.sin(f / 10 + i) * 40} ${1700 - t * 1500}) rotate(${f * 4 + i * 30})`} opacity={1 - t}>
              <rect x={-22} y={-12} width={44} height={24} fill={t < 0.3 ? "#E86A3A" : "#3A3430"} />
            </g>
          );
        })}
      {has("tro") && <Glow x={540} y={1500} r={500} k={0.4} />}
    </g>
  );
};

/* ---------- KHO CỦA ÔNG TƯ (mái tôn ven bãi sông) ----------
 * Đứng giữa kho: y≈1800 size 600. variants: den (đèn pin rọi) · co (tượng Cô Chín đã gỡ vải, ánh hồng) · ngoai (bên ngoài: kho mái tôn, xe tải không biển, đêm)
 *   · baiMo (sáng: bãi mộ hoang, mấy chục cái điện phơi sương giữa cỏ) */
export const KhoTa: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("ngoai"))
    return (
      <g>
        <rect width={W} height={H} fill="#0A0E16" />
        <circle cx={200} cy={280} r={50} fill="#E8E4D0" opacity={0.8} />
        <rect y={1250} width={W} height={H - 1250} fill="#141814" />
        <path d="M0 1250 Q540 1210 1080 1260 L1080 1320 L0 1320Z" fill="#1A2630" />
        <path d="M180 760 L540 600 L920 760 L920 1260 L180 1260Z" fill="#2A2C30" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={200 + i * 75} y1={760 - (i < 5 ? i * 32 : (9 - i) * 32)} x2={200 + i * 75} y2={1260} stroke="#1E2024" strokeWidth={4} />)}
        <rect x={430} y={960} width={220} height={300} fill="#060608" stroke={LINE} strokeWidth={5} />
        <Glow x={540} y={1150} r={160} k={0.2 + Math.sin(f / 9) * 0.05} />
        <g transform="translate(700 1380)">
          <rect x={0} y={-220} width={280} height={200} fill="#3A3A3E" stroke={LINE} strokeWidth={5} />
          <rect x={-130} y={-170} width={140} height={150} fill="#2A2A2E" stroke={LINE} strokeWidth={5} />
          <rect x={-110} y={-150} width={80} height={60} fill="#101418" />
          <circle cx={-60} cy={0} r={34} fill="#0A0A0A" />
          <circle cx={200} cy={0} r={34} fill="#0A0A0A" />
          <rect x={60} y={-30} width={100} height={26} fill="#D8D4C8" />
        </g>
      </g>
    );
  if (has("baiMo"))
    return (
      <g>
        <rect width={W} height={H} fill="#B4C0C4" />
        <rect y={1000} width={W} height={H - 1000} fill="#5A6A4A" />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={300 + i * 300} cy={1040 + i * 30} rx={500} ry={50} fill="#E0E6E8" opacity={0.45} />)}
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 120 + (i % 3) * 420 + (i > 2 ? 60 : 0);
          const y = 1180 + Math.floor(i / 3) * 230;
          return i % 2 ? (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M-90 0 Q0 -90 90 0Z" fill="#6A6A52" stroke={LINE} strokeWidth={4} />
              <rect x={-14} y={-110} width={28} height={50} fill="#8A8A80" stroke={LINE} strokeWidth={3} />
            </g>
          ) : (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x={-90} y={-160} width={180} height={160} fill="#7A3A22" stroke={LINE} strokeWidth={4} />
              <rect x={-70} y={-140} width={140} height={110} fill="#3A2A1E" />
              <path d="M-60 -30 Q-40 -120 0 -130 Q40 -120 60 -30Z" fill="#2A2420" opacity={0.85} />
              <path d="M-60 -50 L60 -60" stroke="#4A4438" strokeWidth={6} />
            </g>
          );
        })}
        {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${(i * 71) % W} ${1100 + ((i * 53) % 800)} l8 -40 l8 40`} stroke="#3A4A2A" strokeWidth={4} fill="none" />)}
      </g>
    );
  return (
    <g>
      <rect width={W} height={H} fill="#0E0D0C" />
      {/* mái tôn, xà */}
      <path d="M0 0 L1080 0 L1080 260 L0 260Z" fill="#1E1E20" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 150} y1={0} x2={i * 150 + 40} y2={260} stroke="#2A2A2E" strokeWidth={6} />)}
      <rect y={1560} width={W} height={H - 1560} fill="#181614" />
      {/* giá tượng bọc vải đen, ba tầng */}
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={20} y={500 + r * 340} width={1040} height={22} fill="#3A2A1E" stroke={LINE} strokeWidth={3} />
          {Array.from({ length: 7 }).map((_, i) => {
            const x = 90 + i * 150;
            const y = 500 + r * 340;
            if (r === 1 && i === 3) return null;
            return (
              <g key={i}>
                <path d={`M${x - 46} ${y} Q${x - 50} ${y - 200} ${x} ${y - 230} Q${x + 50} ${y - 200} ${x + 46} ${y}Z`} fill="#050505" stroke="#1A1A1A" strokeWidth={3} />
                <path d={`M${x - 40} ${y - 120} L${x + 40} ${y - 130}`} stroke="#3A3A3A" strokeWidth={5} />
              </g>
            );
          })}
        </g>
      ))}
      {/* tượng Cô ở giữa giá thứ hai */}
      {has("co") ? (
        <g>
          <Glow x={540} y={680} r={420} k={0.55 + Math.sin(f / 10) * 0.08} />
          <CoChinSongSon x={540} y={840} s={0.2} pose="quat" />
          <path d="M600 840 Q680 880 700 940 L640 940Z" fill="#050505" opacity={0.8} />
        </g>
      ) : (
        <path d="M494 840 Q490 640 540 610 Q590 640 586 840Z" fill="#050505" stroke="#1A1A1A" strokeWidth={3} />
      )}
      {/* hàng bát hương dán giấy đỏ dưới đất */}
      {Array.from({ length: 2 }).map((_, r) =>
        Array.from({ length: 9 }).map((_, i) => {
          const x = 70 + i * 118 + r * 40;
          const y = 1640 + r * 130;
          return (
            <g key={`${r}-${i}`}>
              <path d={`M${x - 40} ${y - 50} L${x + 40} ${y - 50} L${x + 30} ${y} L${x - 30} ${y}Z`} fill="#8A7A5A" stroke={LINE} strokeWidth={3} />
              <rect x={x - 18} y={y - 42} width={36} height={30} fill="#C82A20" />
              {[-12, 0, 12].map((d) => <line key={d} x1={x + d} y1={y - 50} x2={x + d} y2={y - 90} stroke="#6A5A4A" strokeWidth={3} />)}
            </g>
          );
        }),
      )}
      {has("den") && (
        <g>
          <path d={`M540 1900 L${200 + Math.sin(f / 30) * 60} 500 L${880 + Math.sin(f / 30) * 60} 500Z`} fill="#F4E8C0" opacity={0.14} />
          <rect width={W} height={H} fill="#000" opacity={0.3} />
        </g>
      )}
    </g>
  );
};

/* ---------- ẢNH CẬN ---------- */
const NenCan: React.FC<{ c?: string }> = ({ c = "#120E0C" }) => <rect width={W} height={H} fill={c} />;

const ChotCua: React.FC = () => {
  const f = useCurrentFrame();
  const j = Math.sin(f * 2.6) * 10;
  return (
    <g>
      <NenCan c="#3A2416" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={i * 160} x2={W} y2={i * 160 + 30} stroke="#2E1C10" strokeWidth={6} />)}
      <g transform={`translate(${j} 0)`}>
        <rect x={180} y={760} width={560} height={110} rx={20} fill="#B8A070" stroke={LINE} strokeWidth={8} />
        <rect x={700} y={700} width={140} height={230} rx={16} fill="#8A7450" stroke={LINE} strokeWidth={8} />
        <circle cx={260} cy={815} r={30} fill="#D8C090" stroke={LINE} strokeWidth={5} />
      </g>
      <rect y={1500} width={W} height={420} fill="#1A1410" />
      <path d={`M0 1500 Q300 ${1560 + Math.min(120, f * 1.5)} 540 ${1520 + Math.min(260, f * 3)} Q800 ${1580 + Math.min(140, f * 1.5)} 1080 1500 L1080 1500Z`} fill="#050608" />
      <rect y={1480} width={W} height={24} fill="#0A0604" />
    </g>
  );
};

const TienVangMa: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [20, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#2A2420" />
      <rect x={120} y={1100} width={840} height={600} fill="#3A3028" />
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i} transform={`translate(${200 + (i % 3) * 230} ${1000 + Math.floor(i / 3) * 260}) rotate(${(i * 13) % 20 - 10})`}>
          <rect x={-100} y={-50} width={200} height={100} rx={6} fill={i === 0 ? `rgb(${Math.round(30 + t * 200)},${Math.round(120 + t * 80)},${Math.round(160 - t * 140)})` : "#2C8AA8"} stroke={LINE} strokeWidth={4} />
          <rect x={-12} y={-50} width={24} height={100} fill="#E8E0D0" />
          {i === 0 && t > 0.5 && <text x={0} y={18} textAnchor="middle" fontSize={44} fontWeight={800} fill="#A01818" fontFamily="serif" opacity={t}>冥</text>}
        </g>
      ))}
      {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={200 + i * 40} cy={1100 + ((f * 2 + i * 30) % 200)} r={6} fill="#4A5A6A" opacity={t * 0.8} />)}
      <Glow x={200} y={1000} r={200} k={0.3 * t} />
    </g>
  );
};

const QuatRoi: React.FC = () => (
  <g>
    <NenCan c="#1A1816" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={300 + i * 220} x2={W} y2={260 + i * 220} stroke="#121010" strokeWidth={4} />)}
    <Glow x={540} y={1000} r={420} k={0.35} />
    <g transform="translate(540 1200) rotate(-25) scale(2.4)">
      {Array.from({ length: 11 }).map((_, i) => {
        const a = -165 + 15 * i;
        return (
          <g key={i} transform={`rotate(${a + 90})`}>
            <path d="M0 0 Q-21 -78 0 -130 Q21 -78 0 0Z" fill="#FFFFFF" stroke="#C8B8C0" strokeWidth={2} />
            <path d="M0 -107 Q-10 -120 0 -130 Q10 -120 0 -107Z" fill={HONG} />
          </g>
        );
      })}
      <circle r={10} fill="#D87090" stroke={LINE} strokeWidth={2} />
    </g>
  </g>
);

const DauChan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#14181C" />
      <rect y={0} width={W} height={700} fill="#0A0E12" />
      <rect x={0} y={700} width={W} height={160} fill="#4A4440" stroke={LINE} strokeWidth={5} />
      <rect x={0} y={860} width={W} height={1060} fill="#2A2C2A" />
      {Array.from({ length: 8 }).map((_, i) => {
        const x = 520 + (i % 2 ? 50 : -50) + i * 18;
        const y = 1780 - i * 150;
        const s = 1 - i * 0.07;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={interpolate(f, [i * 8, i * 8 + 10], [0, 0.85], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
            <ellipse cx={0} cy={0} rx={26} ry={50} fill="#0A1014" />
            {[-16, -6, 4, 13, 20].map((d, k) => <circle key={k} cx={d} cy={-58 + Math.abs(d) * 0.4} r={k === 0 ? 9 : 6} fill="#0A1014" />)}
          </g>
        );
      })}
      <Glow x={540} y={1500} r={400} k={0.12} />
    </g>
  );
};

const BatHuongTen: React.FC = () => (
  <g>
    <NenCan c="#0C0A0A" />
    <Glow x={540} y={900} r={560} k={0.4} />
    {[-60, 0, 60].map((d) => <line key={d} x1={540 + d} y1={760} x2={540 + d * 1.2} y2={380} stroke="#6A5A4A" strokeWidth={10} />)}
    <path d="M220 760 L860 760 L800 1260 L280 1260Z" fill="#9A8A64" stroke={LINE} strokeWidth={8} />
    <path d="M260 860 L820 860" stroke="#7A6A4A" strokeWidth={8} />
    <g transform="rotate(-3 540 1040)">
      <rect x={330} y={900} width={420} height={280} fill="#C82A20" stroke="#8A1810" strokeWidth={4} />
      <text x={540} y={1010} textAnchor="middle" fontSize={50} fontWeight={800} fill="#F4E0A0" fontFamily="serif">NGUYỄN VĂN</text>
      <text x={540} y={1080} textAnchor="middle" fontSize={60} fontWeight={800} fill="#F4E0A0" fontFamily="serif">THẮNG</text>
      <text x={540} y={1150} textAnchor="middle" fontSize={38} fill="#F4E0A0" fontFamily="serif">đêm trăm ngày</text>
    </g>
  </g>
);

const SoMucDo: React.FC = () => (
  <g>
    <NenCan c="#2A2420" />
    <g transform="rotate(-4 540 960)">
      <rect x={160} y={560} width={760} height={860} fill="#EDE4CE" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={200} y1={680 + i * 80} x2={880} y2={680 + i * 80} stroke="#C8BCA4" strokeWidth={3} />)}
      <text x={220} y={660} fontSize={44} fill="#3A3028" fontFamily="serif">Mua: điện thờ, ngai, đồ đồng,</text>
      <text x={220} y={740} fontSize={44} fill="#3A3028" fontFamily="serif">bát hương bà Thơm</text>
      <text x={220} y={820} fontSize={44} fill="#3A3028" fontFamily="serif">Giá: 300.000.000 đ</text>
      <text x={220} y={980} fontSize={52} fontWeight={800} fill="#B01818" fontFamily="serif">Nguyễn Văn Thắng</text>
      <path d="M220 1000 Q500 1030 760 990" stroke="#B01818" strokeWidth={5} fill="none" />
    </g>
    <path d="M760 1300 L980 1080 L1000 1100 L780 1320Z" fill="#2A2A2A" />
    <path d="M760 1300 L740 1340 L780 1320Z" fill="#B01818" />
  </g>
);

const TuiChay: React.FC = () => {
  const f = useCurrentFrame();
  const t = Math.min(1, f / 70);
  return (
    <g>
      <NenCan c="#100C0A" />
      <Glow x={540} y={1100} r={700} k={0.5 + t * 0.3} />
      <path d="M300 1500 Q280 1000 400 900 L680 900 Q800 1000 780 1500Z" fill={`rgb(${Math.round(40 - t * 20)},${Math.round(40 - t * 25)},${Math.round(40 - t * 25)})`} stroke={LINE} strokeWidth={8} />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M${320 + i * 34} 1000 q${Math.sin(f / 3 + i) * 30} -120 0 ${-200 - Math.abs(Math.sin(f / 4 + i)) * 160}`} stroke={i % 2 ? "#F06A3A" : HONG} strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.9} />
      ))}
      {Array.from({ length: 20 }).map((_, i) => {
        const k = ((f * 1.6 + i * 19) % 140) / 140;
        return <rect key={i} x={300 + ((i * 53) % 480) + Math.sin(f / 8 + i) * 50} y={900 - k * 800} width={40} height={20} fill={k < 0.3 ? "#E86A3A" : "#3A3430"} opacity={1 - k} transform={`rotate(${f * 5 + i * 20} ${320 + ((i * 53) % 480)} ${900 - k * 800})`} />;
      })}
    </g>
  );
};

const CoChinGan: React.FC = () => (
  <g>
    <NenCan c="#1A0E14" />
    <Glow x={540} y={1100} r={800} k={0.5} />
    <CoChinSongSon x={540} y={2500} s={2.1} pose="quat" />
  </g>
);

const CLOSEUP_MGC_LIST: Record<string, [string, React.FC]> = {
  chotCua: ["then cửa gỗ rung bần bật, nước đen loang qua khe dưới chân cửa", ChotCua],
  tienVangMa: ["cọc tiền trong túi hóa thành vàng mã ướt", TienVangMa],
  quatRoi: ["cái quạt lông trắng viền hồng của tượng Cô Chín rơi trên nền sân", QuatRoi],
  dauChan: ["hàng dấu chân trần ướt từ bậc cửa đi ra ngõ", DauChan],
  batHuongTen: ["bát hương dán giấy đỏ ghi NGUYỄN VĂN THẮNG · đêm trăm ngày", BatHuongTen],
  soMucDo: ["sổ của lái buôn: mua điện 300 triệu, tên Nguyễn Văn Thắng viết mực đỏ", SoMucDo],
  tuiChay: ["túi tiền bốc lửa hồng, tiền cháy thành tro bay", TuiChay],
  coChinGan: ["cận Cô Chín Sòng Sơn: áo hồng đào, quạt lông trắng, hào quang hồng", CoChinGan],
};
export const CLOSEUP_MGC = Object.keys(CLOSEUP_MGC_LIST);
export const CLOSEUP_MGC_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_MGC_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupMGC: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_MGC_LIST[item]?.[1];
  return C ? <C /> : null;
};
