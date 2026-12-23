import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { DeSong } from "./Scenery6";

/* Bối cảnh tập "Cái miếu gốc đa" (Hải Hưng, mùa đông 1977). Theo luật hình docs/DINH-HUONG-KENH.md mục 02:
 * ba lớp (tiền cảnh · trung cảnh · hậu cảnh), đồ vật đúng thời, ánh sáng có nguồn (đèn bão, đuốc), chuyển động nhỏ (lá đa, sương, nước, mưa).
 * Đêm tự vẽ (không dùng NightOverlay chung) để ánh đèn bão, đuốc và ông già trên bờ mương nằm TRÊN lớp tối. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------- Đồ vật dùng chung ---------- */

/** Bát hương sành nâu, chân hương đỏ. lit: có hương cháy · chip: sứt một miếng ở miệng · mud: lấm bùn */
const BatSanh: React.FC<{ x: number; y: number; s?: number; lit?: boolean; chip?: boolean; mud?: boolean }> = ({ x, y, s = 1, lit, chip, mud }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-50 -46 L50 -46 Q46 -6 30 8 Q0 16 -30 8 Q-46 -6 -50 -46Z" fill={mud ? "#5A4A36" : "#7A5236"} stroke={LINE} strokeWidth={4} />
      <ellipse cx={0} cy={-46} rx={50} ry={12} fill={mud ? "#4A3C2A" : "#9A6A44"} stroke={LINE} strokeWidth={3} />
      <ellipse cx={0} cy={-46} rx={40} ry={8} fill="#6E6450" />
      <path d="M-40 -26 Q0 -16 40 -26" stroke={mud ? "#3A2E20" : "#5A3A22"} strokeWidth={3} fill="none" />
      {chip && <path d="M14 -56 L34 -56 L26 -40Z" fill="#2A2420" stroke={LINE} strokeWidth={2} />}
      {mud && <path d="M-46 -30 Q-30 -10 -10 -20 Q10 0 30 -16 L36 0 Q0 18 -34 4Z" fill="#3A2E1E" opacity={0.8} />}
      {[-16, -4, 10, 20].map((dx, i) => (
        <g key={dx}>
          <line x1={dx} y1={-50} x2={dx + (i - 1.5) * 4} y2={lit ? -150 : -78 - (i % 2) * 16} stroke={lit ? "#9A3A22" : "#B8322C"} strokeWidth={4} />
          {lit && i < 3 && <circle cx={dx + (i - 1.5) * 4} cy={-152} r={5} fill="#FF7A3D" />}
          {lit && i < 3 && <path d={`M${dx} -158 q${Math.sin(f / 18 + i) * 20} -100 ${-8 + i * 8} -220`} stroke="#E8E2D6" strokeWidth={4} fill="none" opacity={0.3} />}
        </g>
      ))}
    </g>
  );
};

/** Miếu gạch nhỏ bằng cái chuồng gà: bệ, tường gạch, mái cong phủ rêu, khám tối có bát hương. */
const Mieu: React.FC<{ x: number; y: number; s?: number; lit?: boolean; fresh?: boolean; two?: boolean; half?: boolean }> = ({ x, y, s = 1, lit, fresh, two, half }) => {
  const brick = fresh ? "#A65E44" : "#8E5A44";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={150} ry={22} fill="#000" opacity={0.25} />
      <rect x={-130} y={-40} width={260} height={46} fill="#7A6A5A" stroke={LINE} strokeWidth={5} />
      <rect x={-100} y={half ? -110 : -200} width={200} height={half ? 70 : 160} fill={brick} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: half ? 3 : 7 }).map((_, r) => (
        <g key={r}>
          <line x1={-100} y1={-62 - r * 22} x2={100} y2={-62 - r * 22} stroke="#5A3626" strokeWidth={2} />
          {[-70, -30, 10, 50, 90].map((bx, k) => <line key={k} x1={bx + (r % 2) * 20 - 10} y1={-62 - r * 22} x2={bx + (r % 2) * 20 - 10} y2={-40 - r * 22} stroke="#5A3626" strokeWidth={2} />)}
        </g>
      ))}
      {!half && (
        <g>
          {/* khám tối */}
          <path d="M-50 -40 L-50 -130 Q0 -170 50 -130 L50 -40Z" fill="#1E1612" stroke={LINE} strokeWidth={4} />
          <BatSanh x={two ? -16 : 0} y={-48} s={0.62} lit={lit} />
          {two && <BatSanh x={30} y={-46} s={0.38} lit={lit} />}
          {/* mái cong */}
          <path d="M-150 -196 Q-120 -212 -100 -206 L100 -206 Q120 -212 150 -196 L130 -226 Q0 -262 -130 -226Z" fill="#6A4A3A" stroke={LINE} strokeWidth={5} />
          <path d="M-150 -196 q-14 -10 -10 -30 M150 -196 q14 -10 10 -30" stroke={LINE} strokeWidth={6} fill="none" />
          <path d="M-60 -250 Q0 -290 60 -250" stroke="#6A4A3A" strokeWidth={14} fill="none" />
          {/* rêu */}
          {!fresh && (
            <g fill="#5E7A3A" opacity={0.85}>
              <path d="M-130 -226 Q-90 -246 -50 -236 Q-70 -222 -110 -220Z" />
              <path d="M40 -240 Q90 -250 128 -226 Q90 -222 50 -228Z" />
              <path d="M-100 -60 Q-80 -80 -60 -60 Q-70 -44 -100 -44Z" />
              <path d="M70 -150 Q96 -170 100 -130 L100 -110 Q80 -120 70 -150Z" />
            </g>
          )}
          {fresh && <path d="M-40 -150 Q0 -170 40 -150" stroke="#B8322C" strokeWidth={5} fill="none" />}
        </g>
      )}
    </g>
  );
};

/** Đèn bão (đèn dầu Hồng Kông): bầu kính, khung dây, ngọn lửa; vầng sáng ấm. */
const DenBao: React.FC<{ x: number; y: number; s?: number; glow?: number; flame?: number }> = ({ x, y, s = 1, glow = 1, flame = 1 }) => {
  const f = useCurrentFrame();
  const fl = flame * (1 + Math.sin(f / 3) * 0.08 + Math.sin(f / 7) * 0.05);
  return (
    <g>
      <circle cx={x} cy={y - 40 * s} r={360 * s * glow} fill="#FFB860" opacity={0.1 * glow} />
      <circle cx={x} cy={y - 40 * s} r={170 * s * glow} fill="#FFC870" opacity={0.18 * glow} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-26 -118 Q0 -150 26 -118" stroke="#3A3530" strokeWidth={5} fill="none" />
        <rect x={-30} y={-112} width={60} height={14} rx={4} fill="#B8322C" stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-56} rx={34} ry={44} fill="#FFF0C8" opacity={0.55} stroke={LINE} strokeWidth={3} />
        <path d={`M0 ${-40 - 30 * fl} Q${-12 * fl} -48 0 -36 Q${12 * fl} -48 0 ${-40 - 30 * fl}Z`} fill="#FF9A3D" opacity={flame > 0.05 ? 1 : 0} />
        <path d={`M0 ${-40 - 16 * fl} Q${-6 * fl} -46 0 -38 Q${6 * fl} -46 0 ${-40 - 16 * fl}Z`} fill="#FFF4B0" opacity={flame > 0.05 ? 1 : 0} />
        <line x1={-34} y1={-98} x2={-34} y2={-14} stroke="#3A3530" strokeWidth={4} />
        <line x1={34} y1={-98} x2={34} y2={-14} stroke="#3A3530" strokeWidth={4} />
        <path d="M-40 -14 L40 -14 L34 14 L-34 14Z" fill="#B8322C" stroke={LINE} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Đuốc rơm cháy (người làng ra đồng). */
const Duoc: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 4 + seed) * 6;
  return (
    <g>
      <circle cx={x} cy={y - 90 * s} r={200 * s} fill="#FF9A3D" opacity={0.14} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <line x1={0} y1={0} x2={6} y2={-90} stroke="#4A3626" strokeWidth={8} />
        <path d={`M6 -80 Q${-30 + w} -130 ${4 + w} -190 Q${36 + w} -130 6 -80Z`} fill="#FF7A2D" />
        <path d={`M6 -88 Q${-12 + w} -120 ${4 + w} -156 Q${20 + w} -120 6 -88Z`} fill="#FFE08A" />
      </g>
    </g>
  );
};

/** Bụi cỏ khô mùa đông, đung đưa nhẹ. */
const CoKho: React.FC<{ x: number; y: number; s?: number; c?: string; storm?: boolean }> = ({ x, y, s = 1, c = "#8A7A4E", storm }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: 12 }).map((_, i) => {
        const dx = (i - 6) * 15;
        const sw = Math.sin(f / (storm ? 6 : 26) + i) * (storm ? 22 : 7) + (storm ? 20 : 0);
        return <path key={i} d={`M${dx} 0 Q${dx + sw} -${60 + (i % 3) * 30} ${dx + sw * 2 + (i - 6) * 7} -${120 + (i % 4) * 26}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Mưa phùn rét chéo. */
const Mua: React.FC<{ n?: number; heavy?: boolean }> = ({ n = 46, heavy }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={heavy ? 0.3 : 0.22}>
      {Array.from({ length: n }).map((_, i) => {
        const x = (i * 157 + f * 14) % (W + 300) - 150;
        const y = (i * 263 + f * (heavy ? 46 : 30)) % (H + 200) - 100;
        return <line key={i} x1={x} y1={y} x2={x - 22} y2={y + (heavy ? 70 : 46)} stroke="#C8D4E0" strokeWidth={3} />;
      })}
    </g>
  );
};

/* ---------- Ông già trên bờ mương ---------- */

/** Ông già gầy, áo nâu ướt sũng, ngồi bó gối.
 *  mode: back (quay lưng) · turn (quay lại, mặt nhòe như sương xóa) · mud (lội dưới mương, cúi mò) · walk (đi xa dần về phía làng) · look (ngồi nhìn xuống) */
export const OngGia: React.FC<{ x: number; y: number; s?: number; mode?: "back" | "turn" | "mud" | "walk" | "look"; fade?: boolean; id?: string }> = ({ x, y, s = 1, mode = "back", fade = true, id = "og" }) => {
  const f = useCurrentFrame();
  const a = fade ? interpolate(f, [0, 24], [0.3, 0.92], clamp) : 0.92;
  const AO = "#4E4436";
  const AO_D = "#3A3228";
  const SK = "#C9CCC4";
  const drips = [0, 1, 2, 3].map((i) => {
    const d = (f * 3 + i * 37) % 120;
    return { i, d, o: 1 - d / 120 };
  });
  const walkX = mode === "walk" ? interpolate(f, [0, 150], [0, -60], clamp) : 0;
  const walkS = mode === "walk" ? interpolate(f, [0, 150], [1, 0.7], clamp) : 1;
  const walkA = mode === "walk" ? interpolate(f, [60, 150], [1, 0], clamp) : 1;
  return (
    <g opacity={a * walkA} transform={`translate(${x + walkX} ${y}) scale(${s * walkS})`}>
      <defs>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={9} />
        </filter>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0%" stopColor="#C8D8E8" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#C8D8E8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={-160} rx={240} ry={260} fill={`url(#${id}-halo)`} />
      {(mode === "back" || mode === "turn" || mode === "look") && (
        <g>
          {/* chân, bàn chân trần thò ra trước */}
          <path d="M-70 -10 L-40 -110 L-10 -10Z" fill={AO_D} stroke={LINE} strokeWidth={4} />
          <path d="M20 -10 L50 -110 L80 -10Z" fill={AO_D} stroke={LINE} strokeWidth={4} />
          <ellipse cx={-36} cy={-6} rx={30} ry={12} fill={SK} stroke={LINE} strokeWidth={3} />
          <ellipse cx={54} cy={-6} rx={30} ry={12} fill={SK} stroke={LINE} strokeWidth={3} />
          {/* lưng còng, áo nâu ướt dính vào người */}
          <path d="M-96 -20 Q-118 -160 -60 -230 Q0 -262 60 -230 Q118 -160 96 -20 Q0 6 -96 -20Z" fill={AO} stroke={LINE} strokeWidth={5} />
          <path d="M-60 -200 Q-80 -120 -66 -30 M0 -236 L0 -20 M60 -200 Q76 -120 66 -30" stroke={AO_D} strokeWidth={4} fill="none" opacity={0.8} />
          <path d="M-40 -150 q10 6 22 0 M30 -110 q10 6 22 0" stroke="#7A6E5E" strokeWidth={3} fill="none" opacity={0.6} />
          {/* hai tay vòng ôm gối */}
          <path d="M-92 -150 Q-120 -90 -64 -84 L-10 -90" stroke={AO} strokeWidth={30} fill="none" strokeLinecap="round" />
          <path d="M92 -150 Q120 -90 64 -84 L20 -90" stroke={AO} strokeWidth={30} fill="none" strokeLinecap="round" />
          <circle cx={4} cy={-90} r={18} fill={SK} stroke={LINE} strokeWidth={3} />
          {/* gáy, đầu cúi */}
          <rect x={-18} y={-262} width={36} height={30} fill={SK} stroke={LINE} strokeWidth={3} />
          {mode !== "turn" && (
            <g>
              <ellipse cx={0} cy={-302} rx={52} ry={56} fill={SK} stroke={LINE} strokeWidth={4} />
              <path d="M-48 -310 Q-40 -350 -10 -356 M48 -310 Q40 -350 10 -356" stroke="#E8E8E2" strokeWidth={5} fill="none" opacity={0.8} />
              <ellipse cx={-52} cy={-296} rx={10} ry={16} fill={SK} stroke={LINE} strokeWidth={3} />
              <ellipse cx={52} cy={-296} rx={10} ry={16} fill={SK} stroke={LINE} strokeWidth={3} />
              {mode === "look" && <ellipse cx={0} cy={-280} rx={40} ry={34} fill="#9AA0A0" filter={`url(#${id}-blur)`} opacity={0.6} />}
            </g>
          )}
          {mode === "turn" && (
            <g>
              <ellipse cx={20} cy={-302} rx={54} ry={58} fill={SK} stroke={LINE} strokeWidth={4} />
              <path d="M-26 -320 Q-20 -356 14 -362" stroke="#E8E8E2" strokeWidth={5} fill="none" opacity={0.8} />
              {/* mặt nhòe trong sương: không nét nào rõ */}
              <ellipse cx={34} cy={-298} rx={44} ry={50} fill="#E6EAEA" filter={`url(#${id}-blur)`} />
              <ellipse cx={22} cy={-306} rx={12} ry={8} fill="#7A8486" filter={`url(#${id}-blur)`} opacity={0.6} />
              <ellipse cx={50} cy={-306} rx={12} ry={8} fill="#7A8486" filter={`url(#${id}-blur)`} opacity={0.6} />
              <ellipse cx={36} cy={-276} rx={14} ry={6} fill="#8A9496" filter={`url(#${id}-blur)`} opacity={0.5} />
            </g>
          )}
          {/* nước nhỏ tong tỏng từ vạt áo */}
          {drips.map(({ i, d, o }) => (
            <ellipse key={i} cx={-80 + i * 52} cy={-12 + d * 0.5} rx={5} ry={9} fill="#9AB0C8" opacity={o * 0.8} />
          ))}
          <ellipse cx={0} cy={4} rx={130} ry={14} fill="#2A3038" opacity={0.5} />
        </g>
      )}
      {mode === "mud" && (
        <g>
          {/* lội nước bùn ngang đùi, cúi gập, hai tay thọc xuống bùn */}
          <path d="M-70 -40 Q-90 -170 -20 -230 Q60 -250 100 -170 Q110 -110 70 -40Z" fill={AO} stroke={LINE} strokeWidth={5} />
          <path d="M-60 -170 Q-80 -90 -70 -40" stroke={AO} strokeWidth={30} fill="none" strokeLinecap="round" />
          <path d="M80 -160 Q100 -90 70 -30" stroke={AO} strokeWidth={30} fill="none" strokeLinecap="round" />
          <ellipse cx={92} cy={-222} rx={46} ry={50} fill={SK} stroke={LINE} strokeWidth={4} />
          <path d="M60 -250 Q90 -280 128 -250" stroke="#E8E8E2" strokeWidth={5} fill="none" opacity={0.8} />
          <ellipse cx={0} cy={-30} rx={190} ry={30} fill="#3A3020" opacity={0.9} />
          {[0, 1, 2].map((i) => {
            const r = ((f * 1.4 + i * 40) % 120);
            return <ellipse key={i} cx={0} cy={-30} rx={80 + r * 1.6} ry={14 + r * 0.25} fill="none" stroke="#8A9AAA" strokeWidth={3} opacity={(1 - r / 120) * 0.6} />;
          })}
        </g>
      )}
      {mode === "walk" && (
        <g>
          <path d="M-46 -10 L-24 -130 L0 -10Z" fill={AO_D} stroke={LINE} strokeWidth={4} transform={`rotate(${Math.sin(f / 10) * 8} -24 -130)`} />
          <path d="M0 -10 L24 -130 L46 -10Z" fill={AO_D} stroke={LINE} strokeWidth={4} transform={`rotate(${-Math.sin(f / 10) * 8} 24 -130)`} />
          <path d="M-70 -120 Q-80 -260 0 -290 Q80 -260 70 -120Z" fill={AO} stroke={LINE} strokeWidth={5} />
          <ellipse cx={10} cy={-326} rx={46} ry={50} fill={SK} stroke={LINE} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/* ---------- Bối cảnh chính: cánh đồng chiêm trũng, cây đa, miếu, mương, lán ---------- */

/** Cánh đồng chiêm trũng Hải Hưng, mùa đông 1977: cây đa cổ thụ, miếu gạch nhỏ dưới gốc, đường mương, lán tre đội thủy lợi, lũy tre làng xa.
 *  variant: line · ditch · nomieu · sunk · lan · lamp · collapsed · storm · rain · torches · building · newMieu · spring · y1997 · dusk ·
 *           ghost · ghostTurn · ghostMud · ghostWalk · night */
export const DongMuong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const storm = has("storm");
  const dusk = has("dusk");
  const spring = has("spring") || has("y1997");
  const ditch = has("ditch") || has("sunk") || has("collapsed") || has("ghostMud") || has("newMieu") || has("building") || spring;
  const lan = has("lan") || has("lamp") || has("collapsed");
  const sky = storm ? ["#3A424C", "#5A626A"] : dusk ? ["#5E5670", "#C98A62"] : spring ? ["#B8D4E6", "#F2ECD4"] : ["#AEBCC6", "#E4E0D4"];
  const sway = Math.sin(f / (storm ? 7 : 30)) * (storm ? 16 : 4);
  const field = spring ? "#8AAE5A" : "#A89A70";
  const water = spring ? "#7AA8BE" : storm ? "#4A545C" : "#8EA0AA";
  return (
    <g>
      <defs>
        <linearGradient id="dm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id="dm-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={water} />
          <stop offset="100%" stopColor="#3A3A34" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#dm-sky)" />
      {/* hậu cảnh: lũy tre, mái làng, khói bếp */}
      <path d="M0 900 Q40 820 90 870 Q150 800 210 860 Q260 810 330 866 Q400 806 470 860 Q520 820 560 870 L560 940 L0 940Z" fill={storm ? "#2E3A34" : "#4E6A46"} />
      {[[90, 905], [250, 912], [430, 908]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x - 60} ${y} L${x} ${y - 40} L${x + 60} ${y}Z`} fill="#7A5A44" stroke={LINE} strokeWidth={3} />
          {!storm && <path d={`M${x + 20} ${y - 40} q${Math.sin(f / 30 + i) * 14} -60 ${10} -130`} stroke="#E8E4DA" strokeWidth={8} fill="none" opacity={0.35} />}
        </g>
      ))}
      <rect y={936} width={W} height={H - 936} fill={field} />
      {/* ruộng chiêm trũng: bờ ruộng, nước loáng, gốc rạ */}
      {[[0, 1000, 1080, 1060], [0, 1130, 1080, 1220], [0, 1300, 1080, 1420]].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M${x1} ${y1} Q540 ${(y1 + y2) / 2 - 20} ${x2} ${y2}`} stroke={spring ? "#6E8E44" : "#8A7A52"} strokeWidth={14} fill="none" />
      ))}
      {[[120, 1080, 160], [430, 1170, 120], [880, 1260, 150], [200, 1380, 140]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.18} fill={water} opacity={spring ? 0.4 : 0.7} />
      ))}
      {Array.from({ length: 60 }).map((_, i) => {
        const x = (i * 83) % 1080;
        const y = 960 + ((i * 47) % 560);
        const sz = 6 + (y - 960) / 40;
        return spring ? (
          <path key={i} d={`M${x} ${y} q-4 ${-sz * 1.6} -8 ${-sz * 2.4} M${x} ${y} q4 ${-sz * 1.6} 8 ${-sz * 2.4}`} stroke="#5E8E3A" strokeWidth={3} fill="none" />
        ) : (
          <line key={i} x1={x} y1={y} x2={x + 2} y2={y - sz} stroke="#6E5E3A" strokeWidth={3} />
        );
      })}
      {/* đường mương: dây vạch hoặc mương đã đào (từ tiền cảnh trái chạy qua gốc đa vào xa) */}
      {has("line") && !ditch && (
        <g>
          <path d="M120 1920 L520 1500 L760 1000" stroke="#F4EEDC" strokeWidth={4} fill="none" />
          {[[120, 1920], [330, 1700], [520, 1500], [640, 1250], [760, 1000]].map(([x, y], i) => (
            <line key={i} x1={x} y1={y} x2={x} y2={y - 60 + i * 8} stroke="#6A4A2E" strokeWidth={10 - i} />
          ))}
        </g>
      )}
      {ditch && (
        <g>
          {/* đất đào đổ thành đống dọc bờ phải */}
          <path d="M260 1920 Q420 1700 560 1540 Q680 1300 790 1000 L830 1004 Q720 1320 610 1560 Q470 1760 420 1920Z" fill={spring ? "#7A8A4E" : "#7A5A3A"} stroke={LINE} strokeWidth={4} />
          {!spring && [[380, 1800], [470, 1680], [560, 1570], [640, 1400]].map(([x, y], i) => (
            <ellipse key={i} cx={x + 40} cy={y} rx={60 - i * 8} ry={22 - i * 3} fill="#8E6A44" stroke={LINE} strokeWidth={3} />
          ))}
          {/* lòng mương */}
          <path d="M-40 1920 Q140 1720 300 1580 Q440 1420 560 1300 Q680 1120 760 1000 L790 1000 Q700 1160 590 1330 Q480 1480 340 1650 Q240 1780 260 1920Z" fill="url(#dm-water)" stroke={LINE} strokeWidth={5} />
          {/* nước gợn / nước chảy */}
          {Array.from({ length: 7 }).map((_, i) => {
            const t = ((f * (spring ? 2.2 : 0.6) + i * 30) % 210) / 210;
            const yy = 1880 - t * 860;
            const xx = 100 + t * 630;
            return <path key={i} d={`M${xx - 40} ${yy} q40 -10 80 0`} stroke="#DDE6EA" strokeWidth={3} fill="none" opacity={0.4} />;
          })}
          {has("sunk") && (
            <path d="M380 1500 Q470 1450 560 1300 L640 1320 Q560 1470 470 1560 Q420 1560 380 1500Z" fill="#8E6A44" stroke={LINE} strokeWidth={4} />
          )}
          {has("sunk") && <path d="M420 1520 l40 -30 l20 20 l40 -40 M470 1440 l30 -20" stroke="#4A3626" strokeWidth={4} fill="none" />}
        </g>
      )}
      {/* cây đa cổ thụ: thân xù xì, rễ buông thành vách, tán lớn */}
      <g transform={`translate(${sway * 0.2} 0)`}>
        <path d="M700 1500 Q690 1300 740 1150 Q760 1050 720 960 L900 960 Q860 1060 880 1150 Q930 1320 930 1500 Q820 1530 700 1500Z" fill="#5A4636" stroke={LINE} strokeWidth={6} />
        {[730, 760, 800, 850, 890, 915].map((x, i) => (
          <path key={x} d={`M${x} ${980 + (i % 2) * 30} Q${x - 10 + Math.sin(f / 40 + i) * 4} 1250 ${x + (i % 2 ? 8 : -6)} 1500`} stroke="#4A3828" strokeWidth={i % 2 ? 6 : 9} fill="none" />
        ))}
        <path d="M760 1200 q30 20 20 60 M860 1120 q-20 40 0 80" stroke="#3A2C20" strokeWidth={5} fill="none" />
        {/* cành lớn */}
        <path d="M760 1000 Q620 900 460 860" stroke="#5A4636" strokeWidth={36} fill="none" strokeLinecap="round" />
        {!has("collapsed") && !has("broken") && <path d="M860 980 Q980 880 1100 860" stroke="#5A4636" strokeWidth={34} fill="none" strokeLinecap="round" />}
        {has("collapsed") && <path d="M860 980 L940 930" stroke="#5A4636" strokeWidth={34} fill="none" strokeLinecap="round" />}
        {has("collapsed") && <path d="M935 935 l20 -30 l10 26 l24 -10" stroke="#E8D8B8" strokeWidth={6} fill="none" />}
        {/* rễ phụ thả từ cành */}
        {[520, 580, 640, 960, 1020].map((x, i) => (
          <path key={x} d={`M${x} ${880 + (i % 2) * 20} q${Math.sin(f / 26 + i) * (storm ? 30 : 8)} 200 ${(i % 2) * 10} ${300 + (i % 3) * 80}`} stroke="#6A5440" strokeWidth={4} fill="none" />
        ))}
        {/* tán */}
        <g transform={`translate(${sway} 0)`}>
          {[[780, 560, 330], [520, 700, 240], [1020, 680, 260], [680, 380, 220], [940, 400, 230], [400, 820, 170], [1080, 860, 160]].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? (spring ? "#4E7A3A" : "#3E5A34") : spring ? "#5E8A44" : "#4A663C"} stroke={LINE} strokeWidth={5} />
          ))}
          {Array.from({ length: 40 }).map((_, i) => (
            <ellipse key={i} cx={420 + ((i * 97) % 660)} cy={300 + ((i * 61) % 600)} rx={22} ry={12} fill={spring ? "#7AA25A" : "#6A8A4E"} opacity={0.7} transform={`rotate(${(i * 37) % 180} ${420 + ((i * 97) % 660)} ${300 + ((i * 61) % 600)})`} />
          ))}
        </g>
      </g>
      {/* lá đa rơi */}
      {Array.from({ length: storm ? 14 : 5 }).map((_, i) => {
        const t = (f * (storm ? 7 : 2) + i * 140) % 1100;
        return <ellipse key={i} cx={(500 + i * 90 + t * (storm ? 0.6 : 0.15) + Math.sin(t / 50) * 40) % 1100} cy={800 + t} rx={14} ry={8} fill="#8A7A3A" opacity={0.8} transform={`rotate(${t} ${(500 + i * 90) % 1100} ${800 + t})`} />;
      })}
      {/* miếu dưới gốc đa (bị dỡ thì còn nền gạch vỡ) */}
      {!has("nomieu") && !has("newMieu") && !has("building") && !spring && <Mieu x={650} y={1530} s={0.75} lit={!night} />}
      {(has("nomieu") || has("newMieu") || has("building") || spring) && (
        <g>
          <ellipse cx={650} cy={1530} rx={110} ry={20} fill="#6A5A48" />
          {[[600, 1528, 10], [668, 1534, -16], [700, 1522, 30], [628, 1540, 50]].map(([x, y, r], i) => (
            <rect key={i} x={x - 18} y={y - 8} width={36} height={16} fill="#8E5A44" stroke={LINE} strokeWidth={2} transform={`rotate(${r} ${x} ${y})`} />
          ))}
        </g>
      )}
      {(has("newMieu") || spring) && <Mieu x={560} y={1640} s={0.8} lit two fresh={false} />}
      {has("building") && (
        <g>
          <Mieu x={560} y={1640} s={0.8} half />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={380 + (i % 2) * 40} y={1640 - i * 20} width={70} height={20} fill="#8E5A44" stroke={LINE} strokeWidth={3} />)}
        </g>
      )}
      {/* lán tre đội thủy lợi */}
      {lan && !has("collapsed") && (
        <g transform="translate(200 1450)">
          <path d="M-170 0 L0 -260 L170 0Z" fill="#B8A06A" stroke={LINE} strokeWidth={6} />
          {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-150 + i * 36} y1={-4} x2={-10 + i * 4} y2={-240} stroke="#8A764A" strokeWidth={3} />)}
          <path d="M-190 10 L0 -280 L190 10" stroke="#6A5434" strokeWidth={14} fill="none" />
          <path d="M-60 0 L0 -110 L60 0Z" fill="#2A1E16" />
          <line x1={-150} y1={0} x2={-150} y2={-40} stroke="#6A5434" strokeWidth={12} />
          <line x1={150} y1={0} x2={150} y2={-40} stroke="#6A5434" strokeWidth={12} />
          {/* cuốc, xẻng, quang gánh dựng cạnh lán */}
          <line x1={180} y1={10} x2={240} y2={-170} stroke="#7A5A3A" strokeWidth={8} />
          <path d="M232 -170 l40 -10 l-6 30Z" fill="#6A6A6E" stroke={LINE} strokeWidth={3} />
          <line x1={210} y1={10} x2={210} y2={-160} stroke="#7A5A3A" strokeWidth={8} />
          <path d="M196 -160 L224 -160 L218 -210 L202 -210Z" fill="#7A7A7E" stroke={LINE} strokeWidth={3} />
          <path d="M-230 10 Q-200 -40 -170 10" stroke="#5A4A2E" strokeWidth={5} fill="none" />
          <ellipse cx={-200} cy={10} rx={34} ry={12} fill="#8A764A" stroke={LINE} strokeWidth={3} />
        </g>
      )}
      {/* lán sập trượt xuống lòng mương, cành đa đè lên */}
      {has("collapsed") && (
        <g>
          <path d="M120 1720 L300 1600 L460 1700 L340 1800Z" fill="#8A764A" stroke={LINE} strokeWidth={5} />
          {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={140 + i * 50} y1={1712 - i * 14} x2={260 + i * 36} y2={1790 - i * 8} stroke="#6A5434" strokeWidth={6} />)}
          <path d="M80 1560 Q300 1640 560 1760" stroke="#5A4636" strokeWidth={42} fill="none" strokeLinecap="round" />
          {[[200, 1580], [340, 1650], [470, 1710]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x} ${y} q30 -60 70 -80`} stroke="#5A4636" strokeWidth={12} fill="none" />
              <circle cx={x + 74} cy={y - 90} r={60} fill="#3E5A34" stroke={LINE} strokeWidth={4} />
            </g>
          ))}
        </g>
      )}
      {/* tiền cảnh: bờ đất, cỏ khô, cọc tre */}
      <path d="M0 1800 Q200 1760 420 1920 L0 1920Z" fill={spring ? "#6E8A44" : "#6A5A3E"} />
      <CoKho x={70} y={1920} s={1.5} c={spring ? "#5E7E3A" : "#8A7A4E"} storm={storm} />
      <CoKho x={1010} y={1920} s={1.3} c={spring ? "#5E7E3A" : "#7A6A44"} storm={storm} />
      <line x1={960} y1={1920} x2={950} y2={1700} stroke="#7A6440" strokeWidth={16} />
      <line x1={944} y1={1760} x2={958} y2={1760} stroke="#5A4A30" strokeWidth={6} />

      {/* ---------- đêm (tự vẽ) ---------- */}
      {night && (
        <g>
          <rect width={W} height={H} fill="#5468A0" style={{ mixBlendMode: "multiply" }} />
          <rect width={W} height={H} fill="#040814" opacity={storm ? 0.3 : 0.22} />
          {!storm && <circle cx={180} cy={240} r={56} fill="#E8E2C0" opacity={0.85} />}
          {!storm && <circle cx={180} cy={240} r={160} fill="#E8E2C0" opacity={0.06} />}
        </g>
      )}
      {storm && !night && <rect width={W} height={H} fill="#0A0E14" opacity={0.2} />}
      {/* ánh sáng có nguồn: đèn bão ở cửa lán, đuốc */}
      {has("lamp") && <DenBao x={200} y={1350} s={0.9} />}
      {has("torches") && [[300, 1260, 0.7], [420, 1200, 0.6], [180, 1330, 0.8]].map(([x, y, s], i) => <Duoc key={i} x={x} y={y} s={s} seed={i} />)}
      {/* ông già */}
      {has("ghost") && <OngGia x={640} y={1580} s={1.05} mode="back" />}
      {has("ghostTurn") && <OngGia x={620} y={1600} s={1.2} mode="turn" fade={false} />}
      {has("ghostMud") && <OngGia x={470} y={1520} s={1.0} mode="mud" />}
      {has("ghostWalk") && <OngGia x={640} y={1360} s={0.75} mode="walk" fade={false} />}
      {(has("rain") || storm) && <Mua heavy={storm} />}
      {storm && f % 90 < 3 && <rect width={W} height={H} fill="#E8F0FF" opacity={0.25} />}
    </g>
  );
};

/** Đường đê, vợ đẩy xe cải tiến (xe có người ngồi là actor). */
export const DeXe: React.FC<{ variant?: string }> = ({ variant = "" }) => (
  <g>
    <DeSong variant={variant} />
    <g transform="translate(560 1700)">
      <rect x={-210} y={-70} width={420} height={40} fill="#8A6A44" stroke={LINE} strokeWidth={5} />
      {[-170, -90, -10, 70, 150].map((x) => <line key={x} x1={x} y1={-70} x2={x} y2={-30} stroke="#5A4228" strokeWidth={3} />)}
      <rect x={-214} y={-110} width={14} height={60} fill="#6A4E30" stroke={LINE} strokeWidth={3} />
      <rect x={200} y={-110} width={14} height={60} fill="#6A4E30" stroke={LINE} strokeWidth={3} />
      <line x1={-200} y1={-60} x2={-330} y2={-150} stroke="#6A4E30" strokeWidth={12} />
      <line x1={-200} y1={-40} x2={-330} y2={-120} stroke="#6A4E30" strokeWidth={12} />
      {[-110, 110].map((x) => (
        <g key={x}>
          <circle cx={x} cy={0} r={60} fill="none" stroke="#2A2A2E" strokeWidth={10} />
          {[0, 45, 90, 135].map((d) => <line key={d} x1={x} y1={0} x2={x + 56 * Math.cos((d * Math.PI) / 180)} y2={56 * Math.sin((d * Math.PI) / 180)} stroke="#6A6A6E" strokeWidth={2} transform={`rotate(0)`} />)}
          {[0, 45, 90, 135].map((d) => <line key={`b${d}`} x1={x} y1={0} x2={x - 56 * Math.cos((d * Math.PI) / 180)} y2={-56 * Math.sin((d * Math.PI) / 180)} stroke="#6A6A6E" strokeWidth={2} />)}
          <circle cx={x} cy={0} r={10} fill="#3A3A3E" />
        </g>
      ))}
    </g>
  </g>
);

/* ---------- Cận đồ vật ---------- */

const Bg: React.FC<{ c: string; light?: string; lx?: number; ly?: number }> = ({ c, light = "#FFE0A8", lx = 540, ly = 900 }) => (
  <g>
    <rect width={W} height={H} fill={c} />
    <ellipse cx={lx} cy={ly} rx={720} ry={640} fill={light} opacity={0.16} />
    <defs>
      <radialGradient id="v10vig" cx="50%" cy="50%" r="70%">
        <stop offset="55%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.78} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#v10vig)" />
  </g>
);

/** Cận gốc đa: rễ buông thành vách, cái miếu gạch nhỏ rêu phủ, bát hương sành, lá đa rụng. */
const MieuGoc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#3A4436" light="#F4E8C8" lx={540} ly={700} />
      <rect y={1380} width={W} height={H - 1380} fill="#6A5A3E" />
      {[60, 150, 250, 830, 920, 1010].map((x, i) => (
        <path key={x} d={`M${x} 0 Q${x + Math.sin(f / 40 + i) * 6 + 20} 700 ${x + (i % 2 ? 30 : -20)} 1400`} stroke="#5A4636" strokeWidth={30 + (i % 3) * 14} fill="none" />
      ))}
      {[110, 200, 880, 970].map((x, i) => (
        <path key={x} d={`M${x} 0 Q${x + Math.sin(f / 30 + i) * 10} 600 ${x + 10} 1200`} stroke="#6A5440" strokeWidth={6} fill="none" />
      ))}
      <Mieu x={540} y={1460} s={1.9} lit />
      {Array.from({ length: 9 }).map((_, i) => (
        <ellipse key={i} cx={120 + i * 110} cy={1560 + (i % 3) * 60} rx={30} ry={14} fill={i % 2 ? "#9A8A3A" : "#7A6A2E"} stroke={LINE} strokeWidth={2} transform={`rotate(${i * 40} ${120 + i * 110} ${1560 + (i % 3) * 60})`} />
      ))}
    </g>
  );
};

/** Đôi dép mo cau cũ, xếp gọn. onStep: trên bậc miếu mới, mũi quay vào trong (sáng sương) · ngược lại: trên bờ mương bùn. */
const DepMoCau: React.FC<{ onStep?: boolean }> = ({ onStep }) => {
  const f = useCurrentFrame();
  const Dep: React.FC<{ x: number; r: number }> = ({ x, r }) => (
    <g transform={`translate(${x} 1300) rotate(${r})`}>
      <path d="M-62 120 Q-74 -60 -40 -150 Q0 -180 40 -150 Q74 -60 62 120 Q0 150 -62 120Z" fill="#C9A87A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-46 + i * 15} 110 Q${-50 + i * 16} -40 ${-30 + i * 10} -140`} stroke="#A8865A" strokeWidth={3} fill="none" />)}
      <path d="M-60 -30 Q0 -70 60 -30" stroke="#6A4E30" strokeWidth={12} fill="none" />
      <path d="M-60 -20 Q0 -56 60 -20" stroke="#4A3620" strokeWidth={3} fill="none" />
      <path d="M-40 110 Q0 126 40 110" stroke="#8A6A44" strokeWidth={5} fill="none" opacity={0.7} />
    </g>
  );
  return onStep ? (
    <g>
      <Bg c="#B8BCB8" light="#FFF4E0" lx={540} ly={600} />
      {/* thân miếu mới phía trên, bậc gạch dưới */}
      <rect x={140} y={0} width={800} height={900} fill="#8E5A44" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 10 }).map((_, r) => <line key={r} x1={140} y1={90 * r} x2={940} y2={90 * r} stroke="#5A3626" strokeWidth={3} />)}
      <path d="M380 900 L380 520 Q540 380 700 520 L700 900Z" fill="#1E1612" stroke={LINE} strokeWidth={6} />
      <rect x={60} y={900} width={960} height={140} fill="#7A6A5A" stroke={LINE} strokeWidth={6} />
      <rect y={1040} width={W} height={H - 1040} fill="#8E8A7E" />
      <Dep x={430} r={-4} />
      <Dep x={650} r={5} />
      <rect width={W} height={H} fill="#FFFFFF" opacity={0.12 + Math.sin(f / 40) * 0.03} />
    </g>
  ) : (
    <g>
      <Bg c="#4A4E4A" light="#E8ECF0" lx={540} ly={700} />
      <rect y={0} width={W} height={760} fill="#5A6468" />
      <path d="M0 760 Q540 720 1080 780 L1080 1920 L0 1920Z" fill="#6E5A40" />
      <path d="M0 760 Q540 720 1080 780 L1080 840 Q540 790 0 820Z" fill="#4A3C2A" />
      {[0, 1, 2].map((i) => {
        const r = (f * 1.2 + i * 40) % 120;
        return <ellipse key={i} cx={540} cy={380} rx={120 + r * 2} ry={20 + r * 0.3} fill="none" stroke="#9AA8B0" strokeWidth={3} opacity={(1 - r / 120) * 0.5} />;
      })}
      <Dep x={430} r={-6} />
      <Dep x={650} r={4} />
    </g>
  );
};

/** Cọc tre của lán trong đêm: ba tiếng gõ chậm, cọc rung, bụi rơi. Không thấy tay ai. */
const CocTre: React.FC = () => {
  const f = useCurrentFrame();
  const knocks = [12, 42, 72];
  const hit = knocks.reduce((a, k) => a + Math.max(0, 1 - Math.abs(f - k) / 6), 0);
  return (
    <g>
      <Bg c="#12161E" light="#FFB860" lx={200} ly={800} />
      {/* vách cót */}
      <rect x={0} y={0} width={W} height={H} fill="#2A2418" opacity={0.6} />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={0} y1={i * 70} x2={W} y2={i * 70 + 40} stroke="#3A3222" strokeWidth={6} />)}
      <circle cx={140} cy={760} r={420} fill="#FFB860" opacity={0.12} />
      {/* cọc tre */}
      <g transform={`translate(${Math.sin(f * 2.4) * hit * 6} 0)`}>
        <rect x={430} y={0} width={220} height={H} fill="#A8925A" stroke={LINE} strokeWidth={8} />
        {[260, 820, 1380].map((y) => (
          <g key={y}>
            <rect x={420} y={y} width={240} height={30} rx={10} fill="#8A764A" stroke={LINE} strokeWidth={5} />
            <path d={`M450 ${y + 50} q30 -10 60 0`} stroke="#6A5A34" strokeWidth={4} fill="none" />
          </g>
        ))}
        <rect x={460} y={0} width={30} height={H} fill="#C8B278" opacity={0.5} />
      </g>
      {/* bụi đất rơi khi gõ */}
      {knocks.map((k, i) => f >= k && (
        <g key={i}>
          {[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={500 + j * 30} cy={900 + (f - k) * (4 + j)} r={4} fill="#C8B888" opacity={Math.max(0, 1 - (f - k) / 40)} />)}
          <circle cx={540} cy={880} r={20 + (f - k) * 3} fill="none" stroke="#E8D8A8" strokeWidth={3} opacity={Math.max(0, 0.5 - (f - k) / 30)} />
        </g>
      ))}
    </g>
  );
};

/** Vết lõm trên đất ướt bờ mương như chỗ ai vừa ngồi, nước rỉ vào; đèn bão rọi. */
const VetNgoi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#1A1E24" light="#FFC870" lx={540} ly={1100} />
      <rect y={700} width={W} height={H - 700} fill="#4A3C2C" />
      <ellipse cx={540} cy={1180} rx={520} ry={360} fill="#FFC870" opacity={0.14} />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 131) % 1080} cy={760 + ((i * 89) % 1100)} r={4 + (i % 4)} fill="#5E4E3A" />)}
      {/* vết lõm: mông + hai bàn chân */}
      <path d="M380 1120 Q400 1020 540 1010 Q680 1020 700 1120 Q690 1220 540 1230 Q390 1220 380 1120Z" fill="#3A2E20" opacity={0.7} />
      {[[440, 1400], [640, 1400]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={46} ry={90} fill="#2E2418" />
          {[0, 1, 2, 3, 4].map((t) => <circle key={t} cx={x - 30 + t * 15} cy={y - 100 - (t === 0 ? 6 : 0)} r={10} fill="#2E2418" />)}
        </g>
      ))}
      {/* nước rỉ vào, loang sáng */}
      <path d={`M420 1190 Q540 ${1170 + Math.sin(f / 20) * 4} 660 1190 Q540 1215 420 1190Z`} fill="#6A8098" opacity={0.35} />
    </g>
  );
};

/** Đoạn mương qua gốc đa, sáng ra đất sụt lấp phẳng; hai bên vẫn sâu. Cái cuốc cắm trên đống đất. */
const MuongSut: React.FC = () => (
  <g>
    <Bg c="#9AA4AA" light="#F4F0E4" lx={540} ly={500} />
    <rect y={0} width={W} height={700} fill="#B8C2C8" />
    <path d="M0 700 L1080 700 L1080 1920 L0 1920Z" fill="#8E7A58" />
    {/* hai đoạn mương sâu hai đầu */}
    <path d="M380 700 L700 700 L760 900 L320 900Z" fill="#3A3A34" stroke={LINE} strokeWidth={5} />
    <path d="M200 1500 L880 1500 L1000 1920 L80 1920Z" fill="#3A3A34" stroke={LINE} strokeWidth={5} />
    <path d="M220 1560 L860 1560" stroke="#6A7A84" strokeWidth={6} opacity={0.6} />
    {/* khúc giữa: đất sụt lấp phẳng, nứt nẻ */}
    <path d="M320 900 L760 900 L880 1500 L200 1500Z" fill="#7A5E3E" stroke={LINE} strokeWidth={5} />
    <path d="M360 1000 l80 60 l-20 80 l90 50 M600 980 l-40 90 l60 70 l-30 100 M720 1200 l-90 60 l40 80" stroke="#4A3626" strokeWidth={5} fill="none" />
    {[[300, 1000], [800, 1120], [260, 1350]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={70} ry={26} fill="#8E6A44" stroke={LINE} strokeWidth={3} />)}
    {/* cuốc */}
    <line x1={640} y1={1260} x2={760} y2={980} stroke="#7A5A3A" strokeWidth={14} />
    <path d="M610 1250 L700 1270 L680 1310 L600 1290Z" fill="#6A6A6E" stroke={LINE} strokeWidth={4} />
  </g>
);

/** Bậc gạch trước cửa: vũng nước bùn đọng thành hình như người ngồi; sân xung quanh khô. */
const VungBun: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#C8BEA8" light="#FFF4D8" lx={540} ly={800} />
      {/* khung cửa gỗ, ngưỡng cửa */}
      <rect x={160} y={0} width={760} height={760} fill="#2A2018" />
      <rect x={120} y={0} width={60} height={800} fill="#6A4E34" stroke={LINE} strokeWidth={5} />
      <rect x={900} y={0} width={60} height={800} fill="#6A4E34" stroke={LINE} strokeWidth={5} />
      <rect x={100} y={760} width={880} height={50} fill="#5A4430" stroke={LINE} strokeWidth={5} />
      {/* bậc gạch */}
      <rect x={40} y={810} width={1000} height={360} fill="#B8644A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 4 }).map((_, r) => (
        <g key={r}>
          <line x1={40} y1={900 + r * 90} x2={1040} y2={900 + r * 90} stroke="#7A3E2C" strokeWidth={4} />
          {Array.from({ length: 6 }).map((_, k) => <line key={k} x1={100 + k * 170 + (r % 2) * 85} y1={810 + r * 90} x2={100 + k * 170 + (r % 2) * 85} y2={900 + r * 90} stroke="#7A3E2C" strokeWidth={4} />)}
        </g>
      ))}
      <rect y={1170} width={W} height={H - 1170} fill="#C9B48A" />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={(i * 113) % 1080} cy={1220 + ((i * 71) % 680)} r={4} fill="#A8946A" />)}
      {/* vũng bùn hình người ngồi bó gối */}
      <path d="M380 1060 Q350 960 420 900 Q480 860 540 860 Q610 860 660 900 Q730 960 700 1060 Q720 1120 640 1140 Q540 1160 440 1140 Q360 1120 380 1060Z" fill="#4A3C26" opacity={0.92} />
      <ellipse cx={540} cy={1000} rx={110} ry={50} fill="#7A8A90" opacity={0.35 + Math.sin(f / 25) * 0.05} />
      <path d="M700 1100 Q760 1160 740 1240 Q730 1290 760 1330" stroke="#4A3C26" strokeWidth={14} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Con trâu hợp tác xã chết đứng giữa đồng sương, bốn chân cứng, đầu quay về phía gốc đa xa. */
const TrauChet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#B4BCC0" light="#F4F4EC" lx={540} ly={700} />
      <rect y={1100} width={W} height={H - 1100} fill="#9A8E6A" />
      {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={(i * 97) % 1080} y1={1120 + ((i * 53) % 760)} x2={(i * 97) % 1080 + 2} y2={1110 + ((i * 53) % 760)} stroke="#6E5E3A" strokeWidth={3} />)}
      {/* cây đa xa bên phải */}
      <g opacity={0.55}>
        <rect x={900} y={880} width={40} height={230} fill="#4A4A48" />
        <circle cx={920} cy={820} r={140} fill="#5A6058" />
        <circle cx={1020} cy={880} r={100} fill="#5A6058" />
      </g>
      {/* con trâu */}
      <g transform="translate(470 1380)">
        {[-170, -110, 110, 170].map((x, i) => <rect key={x} x={x - 22} y={0} width={44} height={250} fill="#3E3A3A" stroke={LINE} strokeWidth={5} transform={`rotate(${(i - 1.5) * 1.2} ${x} 0)`} />)}
        <ellipse cx={0} cy={-20} rx={260} ry={150} fill="#4A4646" stroke={LINE} strokeWidth={6} />
        <path d="M-250 -40 Q-300 0 -280 90" stroke="#4A4646" strokeWidth={14} fill="none" />
        {/* đầu quay sang phải, về phía gốc đa */}
        <path d="M200 -100 Q300 -140 370 -60 Q390 20 340 40 Q280 20 230 -20Z" fill="#4A4646" stroke={LINE} strokeWidth={6} />
        <path d="M300 -120 Q240 -230 140 -210 Q220 -190 270 -110" fill="#D8D0BC" stroke={LINE} strokeWidth={5} />
        <path d="M340 -110 Q420 -220 520 -190 Q440 -180 360 -96" fill="#D8D0BC" stroke={LINE} strokeWidth={5} />
        <circle cx={330} cy={-60} r={8} fill="#1A1A1A" />
        <ellipse cx={0} cy={250} rx={280} ry={24} fill="#000" opacity={0.2} />
      </g>
      {/* sương trôi */}
      <rect width={W} height={H} fill="#E8ECEE" opacity={0.22 + Math.sin(f / 50) * 0.04} />
    </g>
  );
};

/** Ngọn đèn bão run trong tay rồi lụi dần (hết dầu). */
const DenLui: React.FC = () => {
  const f = useCurrentFrame();
  const flame = interpolate(f, [0, 60, 110], [1, 0.5, 0], clamp);
  const shake = Math.sin(f * 1.7) * 6;
  return (
    <g>
      <rect width={W} height={H} fill="#06080E" />
      <g transform={`translate(${shake} 0)`}>
        <DenBao x={540} y={1180} s={3.4} glow={0.4 + flame * 0.6} flame={flame} />
        {/* bàn tay nắm quai */}
        <path d="M480 650 Q540 610 600 650 Q610 700 540 710 Q470 700 480 650Z" fill="#B88E6A" stroke={LINE} strokeWidth={5} opacity={0.5 + flame * 0.5} />
      </g>
    </g>
  );
};

/** Hai bàn tay lấm bùn nhấc lên cái bát hương sành, sứt một miếng ở miệng. */
const BatHuongBun: React.FC = () => {
  const f = useCurrentFrame();
  const lift = interpolate(f, [0, 60], [80, 0], clamp);
  return (
    <g>
      <Bg c="#3A3022" light="#F4E0B0" lx={540} ly={900} />
      <rect y={1200} width={W} height={H - 1200} fill="#4A3C28" />
      <g transform={`translate(0 ${lift})`}>
        <BatSanh x={540} y={1120} s={4.2} chip mud />
        {[-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${540 + d * 560} 1920 Q${540 + d * 420} 1400 ${540 + d * 230} 1060`} stroke="#6A5236" strokeWidth={130} fill="none" strokeLinecap="round" />
            <path d={`M${540 + d * 560} 1920 Q${540 + d * 420} 1400 ${540 + d * 230} 1060`} stroke="#8A6A48" strokeWidth={90} fill="none" strokeLinecap="round" opacity={0.5} />
            {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={540 + d * (190 - k * 4)} cy={960 + k * 50} rx={34} ry={22} fill="#7A5E3E" stroke={LINE} strokeWidth={4} />)}
          </g>
        ))}
        {[0, 1, 2].map((i) => {
          const d = (f * 4 + i * 50) % 200;
          return <ellipse key={i} cx={420 + i * 120} cy={1160 + d} rx={10} ry={16} fill="#3A2E1E" opacity={1 - d / 200} />;
        })}
      </g>
    </g>
  );
};

/** Gạch miếu cũ rêu bám, xếp ở góc sân kho hợp tác xã. */
const GachCu: React.FC = () => (
  <g>
    <Bg c="#9A9488" light="#FFF0D0" />
    <rect x={0} y={0} width={W} height={900} fill="#B8AE9A" />
    {Array.from({ length: 10 }).map((_, r) => <line key={r} x1={0} y1={r * 90} x2={W} y2={r * 90} stroke="#9A907C" strokeWidth={3} />)}
    <text x={540} y={300} textAnchor="middle" fontFamily="-apple-system, Helvetica, Arial" fontWeight={900} fontSize={58} fill="#8A3A2E" opacity={0.7}>HTX NÔNG NGHIỆP</text>
    <rect y={900} width={W} height={H - 900} fill="#A89A80" />
    {Array.from({ length: 5 }).map((_, r) =>
      Array.from({ length: 6 - (r % 2) }).map((__, k) => (
        <g key={`${r}-${k}`}>
          <rect x={170 + k * 130 + (r % 2) * 65} y={1520 - r * 70} width={124} height={64} fill={(r + k) % 3 ? "#8E5A44" : "#7E4E3A"} stroke={LINE} strokeWidth={4} />
          {(r + k) % 2 === 0 && <path d={`M${180 + k * 130 + (r % 2) * 65} ${1530 - r * 70} q40 -16 80 0 l0 20 q-40 6 -80 0Z`} fill="#5E7A3A" opacity={0.8} />}
        </g>
      )),
    )}
    {[[120, 1640], [930, 1660]].map(([x, y], i) => <path key={i} d={`M${x - 70} ${y} Q${x} ${y - 70} ${x + 70} ${y}Z`} fill="#C9B47A" stroke={LINE} strokeWidth={3} />)}
  </g>
);

/** Ảnh thờ cụ Ngạn hồi trẻ: ảnh đen trắng, khăn xếp, khung gỗ; bát hương, đĩa chuối, đám ma đơn sơ. */
const AnhTho: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#2A2420" light="#FFC880" />
      <rect y={1300} width={W} height={H - 1300} fill="#5A3A26" />
      <rect y={1290} width={W} height={20} fill="#8A6A44" />
      <g transform="translate(540 760)">
        <rect x={-250} y={-330} width={500} height={640} fill="#6A4A2E" stroke={LINE} strokeWidth={8} />
        <rect x={-210} y={-290} width={420} height={560} fill="#C8C2B4" stroke={LINE} strokeWidth={4} />
        <rect x={-210} y={-290} width={420} height={560} fill="#8A8478" opacity={0.25} />
        {/* người trẻ, áo the, khăn xếp */}
        <path d="M-180 270 Q-170 80 0 60 Q170 80 180 270Z" fill="#3A3A3A" />
        <rect x={-30} y={20} width={60} height={50} fill="#9A948A" />
        <ellipse cx={0} cy={-40} rx={92} ry={108} fill="#A8A296" stroke="#3A3A3A" strokeWidth={3} />
        <path d="M-96 -80 Q-100 -170 0 -176 Q100 -170 96 -80 Q0 -110 -96 -80Z" fill="#2A2A2A" />
        {[-150, -134, -118].map((y) => <path key={y} d={`M-92 ${y + 60} Q0 ${y + 30} 92 ${y + 60}`} stroke="#4A4A4A" strokeWidth={3} fill="none" />)}
        <path d="M-40 -46 q14 -8 28 0 M12 -46 q14 -8 28 0" stroke="#3A3A3A" strokeWidth={5} fill="none" />
        <path d="M-22 20 q22 8 44 0" stroke="#3A3A3A" strokeWidth={4} fill="none" />
        {/* dải khăn tang vắt góc khung */}
        <path d="M-250 -330 L-150 -330 L250 70 L250 170Z" fill="#F4F1EA" opacity={0.85} />
      </g>
      <BatSanh x={540} y={1280} s={1.6} lit />
      <g transform="translate(830 1270)">
        <ellipse cx={0} cy={0} rx={110} ry={26} fill="#E8E2D6" stroke={LINE} strokeWidth={4} />
        {[-50, -10, 30].map((dx, i) => <path key={i} d={`M${dx} -10 Q${dx + 20} -110 ${dx + 70} -120`} stroke="#D9B84A" strokeWidth={26} fill="none" strokeLinecap="round" />)}
      </g>
      {[200, 880].map((x, i) => (
        <g key={x}>
          <rect x={x - 14} y={1150} width={28} height={140} fill="#E8D8B8" stroke={LINE} strokeWidth={3} />
          <path d={`M${x} 1150 q${-8 + Math.sin(f / 4 + i) * 4} -30 0 -56 q${8 + Math.sin(f / 4 + i) * 4} 26 0 56Z`} fill="#FFB040" />
        </g>
      ))}
    </g>
  );
};

/** Nhìn từ dưới lòng mương lên: ông già ngồi trên bờ sát đầu, cúi nhìn xuống; mưa; nước bùn nhỏ xuống ống kính. */
const OngGiaNhin: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#0A0E16" />
      <rect width={W} height={760} fill="#1A222E" />
      {/* bờ mương phía trên, nhìn ngước */}
      <path d="M0 640 Q540 560 1080 660 L1080 1920 L0 1920Z" fill="#2A241A" />
      <path d="M0 640 Q540 560 1080 660 L1080 760 Q540 680 0 740Z" fill="#3A3020" />
      <OngGia x={560} y={760} s={1.6} mode="look" fade={false} id="ogn" />
      {/* giọt bùn rơi về phía ống kính, to dần */}
      {[0, 1, 2, 3, 4].map((i) => {
        const t = ((f * 2 + i * 34) % 170) / 170;
        return <ellipse key={i} cx={400 + i * 70 + t * (i - 2) * 80} cy={760 + t * 1100} rx={6 + t * 40} ry={10 + t * 60} fill="#5A4A34" opacity={0.9 - t * 0.5} />;
      })}
      <Mua heavy />
      {/* mép nước bùn ngập đến cằm ở dưới khung */}
      <path d={`M0 ${1760 + Math.sin(f / 10) * 10} Q540 ${1720 + Math.sin(f / 12) * 14} 1080 ${1760 + Math.sin(f / 9) * 10} L1080 1920 L0 1920Z`} fill="#3A3020" opacity={0.95} />
    </g>
  );
};

const CLOSEUP10_LIST: Record<string, [string, React.FC]> = {
  mieuGoc: ["cận gốc đa: rễ buông, miếu gạch nhỏ rêu phủ, bát hương sành", MieuGoc],
  depBo: ["đôi dép mo cau xếp gọn trên bờ mương bùn", () => <DepMoCau />],
  depMieu: ["đôi dép mo cau cũ trên bậc miếu mới, mũi quay vào trong, sáng sương", () => <DepMoCau onStep />],
  cocTre: ["cọc tre của lán đêm tối: ba tiếng gõ, cọc rung, bụi rơi", CocTre],
  vetNgoi: ["vết lõm trên đất ướt bờ mương như chỗ ai vừa ngồi", VetNgoi],
  muongSut: ["đoạn mương sụt lấp phẳng, hai đầu vẫn sâu, cái cuốc cắm", MuongSut],
  vungBun: ["vũng nước bùn hình người ngồi trên bậc gạch trước cửa", VungBun],
  trauChet: ["con trâu chết đứng giữa đồng sương, đầu quay về phía gốc đa", TrauChet],
  denLui: ["ngọn đèn bão run trong tay, lụi dần", DenLui],
  batHuongBun: ["hai bàn tay bùn nhấc bát hương sành sứt miệng", BatHuongBun],
  gachCu: ["gạch miếu cũ rêu bám xếp ở góc sân kho hợp tác xã", GachCu],
  anhTho: ["ảnh thờ cụ Ngạn hồi trẻ, khăn xếp, dải khăn tang, đám ma đơn sơ", AnhTho],
  ongGiaNhin: ["từ dưới mương nhìn lên: ông già ngồi trên bờ cúi nhìn, mưa, giọt bùn rơi", OngGiaNhin],
};
export const CLOSEUP10 = Object.keys(CLOSEUP10_LIST);
export const CLOSEUP10_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP10_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup10: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP10_LIST[item]?.[1];
  return C ? <C /> : null;
};
