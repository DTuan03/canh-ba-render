import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Candle, H, Lantern, W } from "./Backgrounds";
import { LINE } from "./Character";

/* Bối cảnh tập "Áo ngự của bà": đền Mẫu (ngoài, trong, hậu cung), trạm xá, các cảnh cận đồ vật.
 * Nguyên tắc (docs/DINH-HUONG-KENH.md mục 2B-1): KHÔNG vẽ tượng hay hình Mẫu. Khám thờ luôn buông rèm. */

const FONT = "-apple-system, Helvetica, Arial";

/** Áo ngự đỏ treo, tay áo đung đưa. swing = biên độ (độ). */
const HangingRobe: React.FC<{ x: number; y: number; swing?: number; scale?: number }> = ({ x, y, swing = 14, scale = 1 }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 9) * swing;
  const body = Math.sin(f / 9 + 0.6) * swing * 0.25;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <line x1={0} y1={-30} x2={0} y2={0} stroke={LINE} strokeWidth={4} />
      <g transform={`rotate(${body})`}>
        <path d="M-70 10 L70 10 L100 330 Q0 350 -100 330Z" fill="#B5352A" stroke={LINE} strokeWidth={5} />
        <path d="M-100 318 L100 318 L100 330 Q0 350 -100 330Z" fill="#E3B23C" stroke={LINE} strokeWidth={3} />
        <path d="M-20 10 L0 70 L20 10" fill="none" stroke="#E3B23C" strokeWidth={6} />
        {/* miếng vá gần gấu */}
        <rect x={30} y={250} width={36} height={30} fill="#9A2E25" stroke={LINE} strokeWidth={2} strokeDasharray="5 4" />
        <g transform={`rotate(${a} -68 20)`}>
          <path d="M-68 14 L-170 150 L-140 175 L-60 70Z" fill="#B5352A" stroke={LINE} strokeWidth={4} />
        </g>
        <g transform={`rotate(${-a * 0.8} 68 20)`}>
          <path d="M68 14 L170 150 L140 175 L60 70Z" fill="#B5352A" stroke={LINE} strokeWidth={4} />
        </g>
      </g>
    </g>
  );
};

/** Cây đại (hoa trắng). still = lá đứng im. */
const DaiTree: React.FC<{ still?: boolean; petals?: boolean }> = ({ still, petals }) => {
  const f = useCurrentFrame();
  const sway = still ? 0 : Math.sin(f / 14) * 6;
  return (
    <g transform="translate(-80 0)">
      <path d="M90 1300 Q70 1000 120 820 Q140 760 110 700 L150 690 Q190 800 160 1000 Q150 1150 170 1300Z" fill="#7A6A5A" stroke={LINE} strokeWidth={5} />
      <path d="M130 860 Q220 760 300 740" stroke="#7A6A5A" strokeWidth={22} fill="none" strokeLinecap="round" />
      <g transform={`translate(${sway} 0)`}>
        {[
          [60, 600, 140],
          [210, 560, 130],
          [330, 680, 110],
          [120, 720, 110],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#5E7A4E" : "#4E6A42"} stroke={LINE} strokeWidth={5} />
        ))}
        {Array.from({ length: 22 }).map((_, i) => {
          const x = 10 + ((i * 97) % 360), y = 500 + ((i * 61) % 260);
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r={13} fill="#FBF6EA" stroke="#C9BFA8" strokeWidth={2} />
              <circle r={5} fill="#F2C94C" />
            </g>
          );
        })}
      </g>
      {petals &&
        Array.from({ length: 14 }).map((_, i) => {
          const t = ((f * (still ? 0 : 1) + i * 37) % 160) / 160;
          const x = 40 + ((i * 131) % 700) + Math.sin(t * 8 + i) * 30;
          return <ellipse key={i} cx={x} cy={620 + t * 1150} rx={9} ry={6} fill="#FBF6EA" opacity={0.9 - t * 0.4} transform={`rotate(${t * 400 + i * 30} ${x} ${620 + t * 1150})`} />;
        })}
    </g>
  );
};

/** Dấu dép tổ ong (trên tro). strap = có vệt dây buộc ngang quai. */
const SandalPrint: React.FC<{ x: number; y: number; s?: number; rot?: number; strap?: boolean }> = ({ x, y, s = 1, rot = 0, strap }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={0.85}>
    <rect x={-16} y={-40} width={32} height={80} rx={15} fill="#5A5550" />
    {Array.from({ length: 12 }).map((_, k) => (
      <circle key={k} cx={-7 + (k % 2) * 14} cy={-30 + Math.floor(k / 2) * 12} r={3.2} fill="#9A948C" />
    ))}
    {strap && <line x1={-20} y1={-6} x2={20} y2={-14} stroke="#3A342E" strokeWidth={4} strokeDasharray="4 3" />}
  </g>
);

/** Đền Mẫu nhìn từ sân.
 *  variant: robe (áo ngự treo cột hiên) · still (lá đứng im) · petals (hoa đại rụng) · glow (khe cửa hắt ánh nến)
 *           ajar (cửa khép hờ, bên trong sáng nến) · ash (tro + dấu dép trên bậc) · festival (ngày giỗ: đèn lồng, cờ) */
export const DenMau: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  const has = (k: string) => variant.split(/\s+/).includes(k);
  const doorLight = has("glow") || has("ajar");
  return (
    <g>
      <rect width={W} height={H} fill="#EBD7AE" />
      <circle cx={880} cy={240} r={70} fill="#F4DE9E" />
      {/* mái */}
      <path d="M120 600 Q160 470 300 450 L780 450 Q920 470 960 600 Q920 575 880 582 L200 582 Q160 575 120 600Z" fill="#8E3B2E" stroke={LINE} strokeWidth={6} />
      <path d="M280 450 Q540 370 800 450Z" fill="#A9473A" stroke={LINE} strokeWidth={5} />
      <path d="M120 600 q-20 -40 -10 -70 M960 600 q20 -40 10 -70" stroke={LINE} strokeWidth={6} fill="none" />
      {/* tường */}
      <rect x={180} y={582} width={720} height={600} fill="#E6D4AE" stroke={LINE} strokeWidth={5} />
      {/* hoành phi */}
      <rect x={400} y={610} width={280} height={86} rx={8} fill="#E3B23C" stroke={LINE} strokeWidth={5} />
      <text x={540} y={668} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#8E2A1E" letterSpacing={6}>
        {has("co") ? "ĐỀN CÔ" : "ĐỀN MẪU"}
      </text>
      {/* cửa */}
      <rect x={400} y={740} width={280} height={442} fill={doorLight ? "#E9B24A" : "#5A3B27"} stroke={LINE} strokeWidth={5} />
      {doorLight && <rect x={400} y={740} width={280} height={442} fill="#FFD27A" opacity={0.25 + 0.1 * Math.sin(f / 3)} />}
      {has("ajar") ? (
        <>
          <rect x={400} y={740} width={110} height={442} fill="#6E4A31" stroke={LINE} strokeWidth={4} />
          <rect x={570} y={740} width={110} height={442} fill="#6E4A31" stroke={LINE} strokeWidth={4} />
        </>
      ) : (
        <>
          <rect x={400} y={740} width={136} height={442} fill="#6E4A31" stroke={LINE} strokeWidth={4} />
          <rect x={544} y={740} width={136} height={442} fill="#6E4A31" stroke={LINE} strokeWidth={4} />
          {has("glow") && <rect x={536} y={740} width={8} height={442} fill="#FFD27A" opacity={0.9} />}
          {/* ổ khóa ngoài */}
          <rect x={526} y={940} width={28} height={36} rx={4} fill="#C9A26B" stroke={LINE} strokeWidth={3} />
        </>
      )}
      {doorLight && <path d="M520 1182 L470 1340 L610 1340 L560 1182Z" fill="#FFD27A" opacity={0.25} />}
      {/* cửa sổ tròn */}
      {[270, 810].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={880} r={60} fill={doorLight ? "#C98B3E" : "#5A3B27"} stroke={LINE} strokeWidth={5} />
          {[-30, 0, 30].map((d) => (
            <line key={d} x1={cx + d} y1={824} x2={cx + d} y2={936} stroke={LINE} strokeWidth={3} />
          ))}
        </g>
      ))}
      {/* cột hiên */}
      {[200, 846].map((x) => (
        <rect key={x} x={x} y={582} width={34} height={600} fill="#B83A2E" stroke={LINE} strokeWidth={4} />
      ))}
      {/* bậc đền */}
      <rect x={300} y={1182} width={480} height={56} fill="#B8AE9A" stroke={LINE} strokeWidth={4} />
      <rect x={250} y={1238} width={580} height={60} fill="#A8A090" stroke={LINE} strokeWidth={4} />
      {has("ash") && (
        <g>
          <path d="M310 1190 L770 1190 L820 1294 L260 1294Z" fill="#BDB8B0" opacity={0.85} />
          {[
            [420, 1270, -8],
            [470, 1215, 6],
            [560, 1265, -4],
            [610, 1212, 8],
          ].map(([x, y, r], i) => (
            <SandalPrint key={i} x={x} y={y} s={0.55} rot={r + 90} strap={i % 2 === 1} />
          ))}
        </g>
      )}
      {/* sân gạch */}
      <rect y={1298} width={W} height={H - 1298} fill="#B9674A" />
      {Array.from({ length: 9 }).map((_, r) => (
        <g key={r}>
          <line x1={0} x2={W} y1={1298 + r * 80} y2={1298 + r * 80} stroke="#9E553C" strokeWidth={3} />
          {Array.from({ length: 7 }).map((__, c) => (
            <line key={c} x1={c * 180 + (r % 2) * 90} x2={c * 180 + (r % 2) * 90} y1={1298 + r * 80} y2={1378 + r * 80} stroke="#9E553C" strokeWidth={3} />
          ))}
        </g>
      ))}
      {has("festival") && (
        <g>
          <Lantern x={300} y={640} seed={0} />
          <Lantern x={780} y={640} seed={1.3} />
          {["#C0392B", "#E3B23C", "#3E7A4E", "#EDEFF2", "#3F7FA8"].map((c, i) => (
            <path key={c} d={`M${160 + i * 190} 560 l60 0 l-30 50Z`} fill={c} stroke={LINE} strokeWidth={2} />
          ))}
        </g>
      )}
      <DaiTree still={has("still")} petals={has("petals")} />
      {has("robe") && <HangingRobe x={863} y={720} swing={has("still") ? 22 : 14} scale={0.95} />}
    </g>
  );
};

/** Ngọn nến rạp xuống ở frame `at` (dùng cho cảnh "nến rạp lần lượt"). */
const BowCandle: React.FC<{ x: number; y: number; at: number; seed: number }> = ({ x, y, at, seed }) => {
  const f = useCurrentFrame();
  const fl = 1 + Math.sin((f + seed * 9) / 2.3) * 0.12;
  const bend = interpolate(f, [at, at + 10], [0, 72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dim = interpolate(f, [at, at + 14], [1, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={-46} r={34 * fl * dim} fill="#FFC86B" opacity={0.16} />
      <rect x={-9} y={-30} width={18} height={56} fill="#F4EEDD" stroke={LINE} strokeWidth={3} />
      <g transform={`translate(0 -32) rotate(${-bend}) scale(${dim} ${fl * dim})`}>
        <path d="M0 -26 Q11 -8 0 0 Q-11 -8 0 -26Z" fill="#F6B53C" stroke={LINE} strokeWidth={2} />
      </g>
    </g>
  );
};

/** Trong đền Mẫu: ba khám thờ buông rèm (không vẽ tượng), ban thờ, hàng nến, chiếu cung văn.
 *  variant: night (tối, chỉ ánh nến) · bow (nến rạp lần lượt) · festival (ngày giỗ, sáng, đèn lồng) */
export const DenInside: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = (k: string) => variant.split(/\s+/).includes(k);
  return (
    <g>
      <rect width={W} height={H} fill="#7A3026" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={i * 90 + 40} x2={i * 90 + 40} y1={0} y2={1260} stroke="#6E2A22" strokeWidth={4} />
      ))}
      {/* ba khám thờ (Tam tòa) – rèm buông kín */}
      {[
        [160, "#C0392B"],
        [430, "#C0392B"],
        [700, "#C0392B"],
      ].map(([x, c], i) => (
        <g key={i} transform={`translate(${x} ${i === 1 ? 300 : 360})`}>
          <path d="M0 330 L20 0 L200 0 L220 330Z" fill="#9A4434" stroke={LINE} strokeWidth={5} />
          <path d="M10 -10 Q110 -70 210 -10 L200 20 L20 20Z" fill="#E3B23C" stroke={LINE} strokeWidth={4} />
          <rect x={40} y={50} width={140} height={250} fill={c as string} stroke="#E3B23C" strokeWidth={7} />
          {[60, 90, 120, 150].map((xx) => (
            <path key={xx} d={`M${xx} 54 Q${xx + 6} 175 ${xx} 296`} stroke="#8E2A1E" strokeWidth={4} fill="none" />
          ))}
          <path d="M40 50 Q110 100 180 50" fill="#E9B949" stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      {/* bàn thờ dài + hoa */}
      <rect x={120} y={760} width={840} height={36} fill="#E3B23C" stroke={LINE} strokeWidth={5} />
      <rect x={150} y={796} width={780} height={464} fill="#C0453A" stroke={LINE} strokeWidth={5} />
      <rect x={190} y={836} width={700} height={380} fill="none" stroke="#E3B23C" strokeWidth={4} />
      {[250, 830].map((x) => (
        <g key={x} transform={`translate(${x} 760)`}>
          <path d="M-24 0 L24 0 L16 -60 L-16 -60Z" fill="#3F7FA8" stroke={LINE} strokeWidth={3} />
          {[-30, 0, 30].map((d, k) => (
            <circle key={k} cx={d} cy={-90 - Math.abs(d) * 0.4} r={22} fill={["#F7B6C2", "#FBF6EA", "#F2C94C"][k]} stroke={LINE} strokeWidth={3} />
          ))}
        </g>
      ))}
      <g transform="translate(540 770)">
        <path d="M-50 -30 L50 -30 L38 18 L-38 18Z" fill="#C9A26B" stroke={LINE} strokeWidth={3} />
        {[-16, 0, 16].map((x) => (
          <line key={x} x1={x} y1={-30} x2={x * 1.4} y2={-120} stroke="#B8322C" strokeWidth={4} />
        ))}
      </g>
      {/* hàng nến */}
      {has("bow")
        ? [330, 420, 660, 750].map((x, i) => <BowCandle key={x} x={x} y={736} at={[150, 30, 90, 10][i] - 0} seed={i} />)
        : [330, 420, 660, 750].map((x, i) => <Candle key={x} x={x} y={736} seed={i} smoke={i % 2 === 0} />)}
      {has("festival") && (
        <>
          <Lantern x={110} y={300} seed={0} />
          <Lantern x={970} y={300} seed={1.6} />
        </>
      )}
      {/* sàn + chiếu */}
      <rect y={1260} width={W} height={H - 1260} fill="#7A4C30" />
      <path d="M140 1360 L940 1360 L1040 1900 L40 1900Z" fill="#D8B878" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={140 + i * 89} y1={1360} x2={40 + i * 111} y2={1900} stroke="#B8985A" strokeWidth={3} />
      ))}
      <path d="M100 1600 L980 1600" stroke="#C0392B" strokeWidth={8} opacity={0.5} />
      {(has("night") || has("bow")) && (
        <>
          <rect width={W} height={H} fill="#0A0610" opacity={0.55} />
          <defs>
            <radialGradient id="denGlow" cx="50%" cy="40%" r="45%">
              <stop offset="0%" stopColor="#FFC86B" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#FFC86B" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#denGlow)" />
        </>
      )}
    </g>
  );
};

/** Rương gỗ có khóa đồng hình con cá. open = mở nắp, thấy áo đỏ. newChest = rương gỗ mít mới. */
const Chest: React.FC<{ x: number; y: number; s?: number; open?: boolean; newChest?: boolean; lockOpen?: boolean }> = ({ x, y, s = 1, open, newChest, lockOpen }) => {
  const wood = newChest ? "#D9A15A" : "#3E2A1E";
  const edge = newChest ? "#A8743A" : "#2A1C14";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-230} y={-120} width={460} height={240} rx={10} fill={wood} stroke={LINE} strokeWidth={6} />
      {[-150, 0, 150].map((d) => (
        <line key={d} x1={d} y1={-120} x2={d} y2={120} stroke={edge} strokeWidth={5} />
      ))}
      {open ? (
        <>
          <path d="M-230 -120 L-200 -300 L200 -300 L230 -120Z" fill={wood} stroke={LINE} strokeWidth={6} />
          <path d="M-210 -118 Q0 -170 210 -118 L200 -100 L-200 -100Z" fill="#B5352A" stroke={LINE} strokeWidth={4} />
          <path d="M-120 -130 Q0 -160 120 -130" stroke="#E3B23C" strokeWidth={6} fill="none" />
        </>
      ) : (
        <path d="M-240 -120 Q0 -190 240 -120 L240 -100 L-240 -100Z" fill={wood} stroke={LINE} strokeWidth={6} />
      )}
      {!open && (
        <g transform={`translate(0 -86) rotate(${lockOpen ? 25 : 0})`}>
          <path d="M-40 0 Q0 -26 40 0 Q0 26 -40 0Z" fill="#D9A441" stroke={LINE} strokeWidth={3} />
          <path d="M40 0 L58 -14 L58 14Z" fill="#D9A441" stroke={LINE} strokeWidth={3} />
          <circle cx={-20} cy={-4} r={4} fill={LINE} />
        </g>
      )}
    </g>
  );
};

/** Hậu cung đền: tường ván tối, cửa sổ nhỏ, rương áo ngự.
 *  variant: open (rương mở) · night · lockOpen (khóa bật ra) */
export const HauCung: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = (k: string) => variant.split(/\s+/).includes(k);
  return (
    <g>
      <rect width={W} height={H} fill="#5A3B27" />
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1={i * 80} x2={i * 80} y1={0} y2={1300} stroke="#4A2F1E" strokeWidth={5} />
      ))}
      <rect x={700} y={420} width={220} height={260} fill={has("night") ? "#26324E" : "#E8D9A8"} stroke={LINE} strokeWidth={6} />
      {[755, 810, 865].map((x) => (
        <line key={x} x1={x} y1={420} x2={x} y2={680} stroke={LINE} strokeWidth={4} />
      ))}
      <path d={`M700 680 L560 1300 L880 1300 L920 680Z`} fill={has("night") ? "#9DB0C8" : "#F4E7B8"} opacity={0.15} />
      <rect y={1300} width={W} height={H - 1300} fill="#6E4A31" />
      <Chest x={540} y={1400} open={has("open")} lockOpen={has("lockOpen")} newChest={has("new")} />
      {has("night") && <rect width={W} height={H} fill="#05070F" opacity={0.45} />}
    </g>
  );
};

/** Trạm xá xã: tường xanh nhạt, giường sắt, cọc truyền dịch. */
export const TramXa: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#DCE8E0" />
    <rect y={0} width={W} height={260} fill="#C8DACF" />
    <rect x={120} y={420} width={240} height={300} fill="#BFD8E6" stroke={LINE} strokeWidth={5} />
    <line x1={240} y1={420} x2={240} y2={720} stroke={LINE} strokeWidth={4} />
    <g transform="translate(860 520)">
      <circle cx={0} cy={-30} r={70} fill="#F4F1EA" stroke={LINE} strokeWidth={4} />
      <path d="M-24 -30 L24 -30 M0 -54 L0 -6" stroke="#C0392B" strokeWidth={12} />
    </g>
    <line x1={820} y1={760} x2={820} y2={1420} stroke="#8A8F96" strokeWidth={10} />
    <rect x={790} y={780} width={60} height={110} rx={12} fill="#E9F2F6" stroke={LINE} strokeWidth={4} />
    <path d="M820 890 Q760 1080 640 1230" stroke="#9FB2C2" strokeWidth={4} fill="none" />
    <rect y={1300} width={W} height={H - 1300} fill="#B8B2A6" />
    <rect x={160} y={1240} width={640} height={90} fill="#F4F1EA" stroke={LINE} strokeWidth={5} />
    <rect x={140} y={1330} width={680} height={24} fill="#8A8F96" stroke={LINE} strokeWidth={4} />
    {[160, 780].map((x) => (
      <rect key={x} x={x} y={1354} width={20} height={170} fill="#8A8F96" stroke={LINE} strokeWidth={3} />
    ))}
  </g>
);

/* ---------- Cảnh cận đồ vật ---------- */

const Bg: React.FC<{ c: string }> = ({ c }) => (
  <>
    <defs>
      <radialGradient id={`cg3${c.slice(1)}`} cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#cg3${c.slice(1)})`} />
  </>
);

const FishLock: React.FC<{ open?: boolean }> = ({ open }) => {
  const f = useCurrentFrame();
  const swing = open ? Math.sin(f / 10) * 10 : 0;
  return (
    <g>
      <rect x={0} y={1180} width={W} height={740} fill="#3E2A1E" />
      <rect x={0} y={1160} width={W} height={30} fill="#2A1C14" />
      <rect x={470} y={1120} width={140} height={60} rx={8} fill="#B88A3E" stroke={LINE} strokeWidth={5} />
      <g transform={`translate(540 ${open ? 1230 : 1150}) rotate(${swing + (open ? 18 : 0)} 0 -60)`}>
        <path d="M-20 -60 Q-20 -130 30 -130 Q80 -130 80 -60" fill="none" stroke="#9A7A3A" strokeWidth={14} />
        <path d="M-160 0 Q0 -110 160 0 Q0 110 -160 0Z" fill="#D9A441" stroke={LINE} strokeWidth={6} />
        <path d="M160 0 L240 -60 L240 60Z" fill="#D9A441" stroke={LINE} strokeWidth={6} />
        <circle cx={-90} cy={-14} r={14} fill={LINE} />
        {[-30, 10, 50, 90].map((x) => (
          <path key={x} d={`M${x} -40 q20 40 0 80`} stroke="#A8782C" strokeWidth={5} fill="none" />
        ))}
      </g>
    </g>
  );
};

const RobeClose: React.FC<{ damp?: boolean; hand?: boolean }> = ({ damp, hand }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M-40 300 Q540 200 1120 300 L1120 1920 L-40 1920Z" fill="#B5352A" stroke={LINE} strokeWidth={6} />
      <path d="M-40 1500 Q540 1440 1120 1500 L1120 1580 Q540 1520 -40 1580Z" fill="#E3B23C" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d={`M${60 + i * 140} 360 Q${80 + i * 140} 900 ${50 + i * 140} 1480`} stroke="#9A2E25" strokeWidth={5} fill="none" opacity={0.6} />
      ))}
      <rect x={560} y={1180} width={240} height={200} fill="#9A2E25" stroke={LINE} strokeWidth={4} />
      <rect x={560} y={1180} width={240} height={200} fill="none" stroke="#F4EEDD" strokeWidth={4} strokeDasharray="14 10" />
      {damp &&
        Array.from({ length: 26 }).map((_, i) => {
          const x = 40 + ((i * 173) % 1000), y = 1320 + ((i * 67) % 520);
          const tw = 0.5 + 0.5 * Math.sin(f / 6 + i);
          return <ellipse key={i} cx={x} cy={y} rx={9} ry={13} fill="#DCEAF2" opacity={0.5 + 0.4 * tw} stroke="#9FB2C2" strokeWidth={2} />;
        })}
      {hand && (
        <g transform={`translate(${380 + Math.sin(f / 12) * 30} 1000)`}>
          <path d="M-60 0 L60 0 L70 260 L-70 260Z" fill="#8DB8DE" stroke={LINE} strokeWidth={5} transform="translate(0 200)" />
          <path d="M-70 0 Q-80 -80 -40 -110 L50 -110 Q90 -80 70 0 L70 210 L-70 210Z" fill="#F3D7BE" stroke={LINE} strokeWidth={5} />
          {[-45, -15, 15, 45].map((x) => (
            <rect key={x} x={x - 12} y={-220} width={24} height={130} rx={12} fill="#F3D7BE" stroke={LINE} strokeWidth={4} />
          ))}
        </g>
      )}
    </g>
  );
};

const Receipt: React.FC = () => (
  <g transform="translate(540 980) rotate(-4)">
    <rect x={-380} y={-560} width={760} height={1100} fill="#E2CF9C" stroke={LINE} strokeWidth={7} />
    <line x1={0} y1={-560} x2={0} y2={540} stroke="#C2AE78" strokeWidth={4} />
    <line x1={-380} y1={-10} x2={380} y2={-10} stroke="#C2AE78" strokeWidth={4} />
    <path d="M-380 420 q60 -20 120 10 q80 30 160 -10 L-80 540 L-380 540Z" fill="#B89A5E" opacity={0.6} />
    <text x={-150} y={380} fontFamily="'Brush Script MT', 'Times New Roman', cursive" fontStyle="italic" fontSize={74} fill="#4A2E7A" transform="rotate(-6 -150 380)">
      Đặng Văn Hai
    </text>
    <path d="M-170 410 q120 30 300 -10" stroke="#4A2E7A" strokeWidth={5} fill="none" opacity={0.8} />
    {["Nhận của chị Nhàn:", "một con trâu cái,", "một đôi hoa tai,", "lễ giải căn ba ngày.", "", "    Năm Đinh Dậu"].map((t, i) => (
      <text key={i} x={-320} y={-420 + i * 110} fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize={60} fill="#5A3E8A" opacity={0.85}>
        {t}
      </text>
    ))}
  </g>
);

const Sandal: React.FC = () => (
  <g transform="translate(540 1050) rotate(-20)">
    <rect x={-140} y={-380} width={280} height={760} rx={130} fill="#E8E2D6" stroke={LINE} strokeWidth={7} />
    {Array.from({ length: 40 }).map((_, k) => (
      <circle key={k} cx={-90 + (k % 5) * 45} cy={-300 + Math.floor(k / 5) * 80} r={14} fill="#C9C1B2" />
    ))}
    <path d="M-120 -120 Q0 -260 120 -120" fill="none" stroke="#3F7FA8" strokeWidth={36} />
    <path d="M-60 -170 L-30 -230 M60 -170 L40 -230" stroke="#6E8B3A" strokeWidth={14} />
    <path d="M-100 -150 Q0 -120 100 -150" stroke="#7A8B4A" strokeWidth={10} fill="none" strokeDasharray="22 10" />
  </g>
);

const AshPrints: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#A8A090" />
    <rect width={W} height={H} fill="#C9C4BA" opacity={0.85} />
    {Array.from({ length: 80 }).map((_, i) => (
      <circle key={i} cx={(i * 137) % W} cy={(i * 293) % H} r={3 + (i % 4)} fill="#8E8A82" opacity={0.5} />
    ))}
    <SandalPrint x={420} y={1250} s={5} rot={-6} />
    <SandalPrint x={680} y={760} s={5} rot={8} strap />
  </g>
);

const RiceBall: React.FC = () => (
  <g transform="translate(540 1050)">
    <path d="M-380 120 Q0 -40 380 120 Q0 300 -380 120Z" fill="#5E8A3A" stroke={LINE} strokeWidth={6} />
    <path d="M-380 120 L380 120" stroke="#4E7A2E" strokeWidth={5} />
    <path d="M-200 60 Q-210 -180 0 -200 Q210 -180 200 60 Q0 130 -200 60Z" fill="#FBF8F0" stroke={LINE} strokeWidth={6} />
    {Array.from({ length: 50 }).map((_, i) => (
      <circle key={i} cx={-160 + ((i * 61) % 320)} cy={-150 + ((i * 37) % 200)} r={4} fill={i % 3 ? "#3A2E28" : "#E9D9A6"} />
    ))}
  </g>
);

const Clappers: React.FC = () => (
  <g>
    <rect x={120} y={700} width={840} height={760} fill="#4A2F1E" stroke={LINE} strokeWidth={7} />
    <rect x={160} y={740} width={760} height={680} fill="#2E1E14" />
    <g transform="translate(540 1080) rotate(-8)">
      <rect x={-300} y={-60} width={600} height={90} rx={20} fill="#B88A4E" stroke={LINE} strokeWidth={6} />
      <rect x={-260} y={60} width={420} height={60} rx={18} fill="#A8784A" stroke={LINE} strokeWidth={6} />
      <rect x={180} y={50} width={70} height={90} rx={16} fill="#A8784A" stroke={LINE} strokeWidth={6} />
    </g>
    <rect x={480} y={640} width={120} height={100} rx={10} fill="#B88A3E" stroke={LINE} strokeWidth={5} />
  </g>
);

const Ring: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(540 1000)">
      <path d="M-300 200 Q-320 0 -160 -20 L200 -20 Q320 0 300 200 Q0 320 -300 200Z" fill="#E9C9A8" stroke={LINE} strokeWidth={6} />
      <ellipse cx={0} cy={60} rx={150} ry={70} fill="none" stroke="#D9A441" strokeWidth={34} />
      <ellipse cx={0} cy={60} rx={150} ry={70} fill="none" stroke="#B8862E" strokeWidth={10} strokeDasharray="40 20" opacity={0.6} />
      <circle cx={-110 + Math.sin(f / 20) * 10} cy={20} r={10} fill="#FFF6D0" opacity={0.8} />
    </g>
  );
};

const CarvedLid: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#C98B4E" />
    {Array.from({ length: 14 }).map((_, i) => (
      <path key={i} d={`M0 ${200 + i * 130} q540 ${i % 2 ? 30 : -30} 1080 0`} stroke="#B27A44" strokeWidth={4} fill="none" opacity={0.6} />
    ))}
    <rect x={100} y={560} width={880} height={800} rx={20} fill="none" stroke="#8A5A36" strokeWidth={10} />
    {["HẦU MẪU", "LÀ HẦU", "CÁI TÂM"].map((t, i) => (
      <text key={t} x={540} y={800 + i * 200} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={118} fill="#5A341E" letterSpacing={6}>
        {t}
      </text>
    ))}
  </g>
);

const ShakyHand: React.FC = () => {
  const f = useCurrentFrame();
  const sh = Math.sin(f * 1.7) * 4;
  return (
    <g transform={`translate(${540 + sh} 1100) rotate(-10)`}>
      <path d="M-100 140 L100 140 L130 600 L-130 600Z" fill="#F4EEE2" stroke={LINE} strokeWidth={6} />
      <path d="M-110 140 Q-130 -40 -80 -80 L80 -80 Q130 -40 110 140Z" fill="#EBD2BC" stroke={LINE} strokeWidth={6} />
      {[-75, -25, 25, 75].map((x, i) => (
        <g key={x}>
          <rect x={x - 20} y={-330 + Math.abs(i - 1.5) * 26} width={40} height={260 - Math.abs(i - 1.5) * 26} rx={20} fill="#EBD2BC" stroke={LINE} strokeWidth={5} />
          <rect x={x - 13} y={-322 + Math.abs(i - 1.5) * 26} width={26} height={30} rx={10} fill="#F4F1EC" stroke="#C9C1B2" strokeWidth={2} />
        </g>
      ))}
    </g>
  );
};

const BroomHand: React.FC = () => {
  const f = useCurrentFrame();
  const tr = f > 40 && f < 52 ? Math.sin(f * 2.5) * 6 : 0;
  return (
    <g transform={`translate(${540 + tr} 960)`}>
      <rect x={-22} y={-900} width={44} height={1900} fill="#B88A4E" stroke={LINE} strokeWidth={5} />
      <path d="M-150 -60 Q-170 -160 -90 -170 L100 -170 Q170 -150 150 -60 L150 80 Q0 120 -150 80Z" fill="#E6C8AC" stroke={LINE} strokeWidth={6} />
      {[-100, -40, 20, 80].map((y) => (
        <path key={y} d={`M-150 ${y / 2 - 40} Q0 ${y / 2 - 10} 150 ${y / 2 - 40}`} stroke="#C9A88A" strokeWidth={4} fill="none" />
      ))}
      <path d="M-160 120 L160 120 L180 900 L-180 900Z" fill="#6E3B3B" stroke={LINE} strokeWidth={6} />
    </g>
  );
};

const AncestorPhoto: React.FC = () => (
  <g transform="translate(540 960)">
    <rect x={-300} y={-400} width={600} height={760} fill="#3A2618" stroke={LINE} strokeWidth={8} />
    <rect x={-250} y={-350} width={500} height={660} fill="#B8A98A" />
    <circle cx={0} cy={-90} r={130} fill="#8E8270" />
    <path d="M-200 310 Q-180 80 0 70 Q180 80 200 310Z" fill="#6E6454" />
    <rect x={-250} y={-350} width={500} height={660} fill="#1A1410" opacity={0.25} />
    <rect x={-420} y={420} width={840} height={60} fill="#7A2E2E" stroke={LINE} strokeWidth={5} />
  </g>
);


/** Chuỗi tràng hạt to bằng quả nhãn; hạt thứ bảy sứt một miếng (được tô sáng khi "chip"). */
const Beads: React.FC<{ fallen?: boolean }> = ({ fallen }) => {
  const f = useCurrentFrame();
  const n = 18;
  const glow = 0.5 + 0.5 * Math.sin(f / 8);
  return (
    <g>
      {fallen && <rect x={0} y={1100} width={W} height={820} fill="#8E8A82" />}
      {fallen && <rect x={0} y={1100} width={W} height={16} fill="#6E6A62" />}
      <g transform={`translate(540 ${fallen ? 1340 : 960}) ${fallen ? "scale(1 0.55)" : ""}`}>
        {Array.from({ length: n }).map((_, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(a) * 360, y = Math.sin(a) * 420;
          const chip = i === 6;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={62} fill="#6A3E22" stroke={LINE} strokeWidth={6} />
              <circle cx={x - 18} cy={y - 20} r={16} fill="#A8784A" opacity={0.7} />
              {chip && (
                <>
                  <path d={`M${x + 20} ${y - 60} L${x + 60} ${y - 22} L${x + 30} ${y - 10} Z`} fill="#D9B98A" stroke={LINE} strokeWidth={4} />
                  {!fallen && <circle cx={x} cy={y} r={96} fill="none" stroke="#FFE27A" strokeWidth={8} opacity={glow} />}
                </>
              )}
            </g>
          );
        })}
        <path d="M0 420 L0 620" stroke="#B8322C" strokeWidth={14} />
        <path d="M-40 620 L40 620 L20 760 L-20 760Z" fill="#B8322C" stroke={LINE} strokeWidth={5} />
      </g>
    </g>
  );
};

/** Cặp lồng cháo nhôm mở nắp, khói bốc. */
const PorridgePot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(540 1080)">
      <rect x={-460} y={260} width={920} height={60} fill="#7A5A3E" stroke={LINE} strokeWidth={5} />
      <rect x={-200} y={-120} width={400} height={380} rx={30} fill="#C9CDD2" stroke={LINE} strokeWidth={6} />
      <ellipse cx={0} cy={-120} rx={200} ry={50} fill="#F4EEDD" stroke={LINE} strokeWidth={6} />
      <ellipse cx={0} cy={-120} rx={150} ry={32} fill="#FBF6E8" />
      <path d="M-230 40 Q-300 -40 -200 -60 M230 40 Q300 -40 200 -60" stroke="#8A8F96" strokeWidth={14} fill="none" />
      <rect x={260} y={-60} width={280} height={60} rx={30} fill="#C9CDD2" stroke={LINE} strokeWidth={5} transform="rotate(20 260 -60)" />
      {[-60, 0, 60].map((x, i) => (
        <path key={x} d={`M${x} -170 q${30 + 10 * Math.sin(f / 12 + i)} -80 0 -160 q-30 -80 0 -160`} stroke="#FFFFFF" strokeWidth={12} fill="none" opacity={0.35 + 0.15 * Math.sin(f / 9 + i)} />
      ))}
    </g>
  );
};

/** Khăn tay gói nhẫn cưới trong hai bàn tay chìa ra. */
const HandkerchiefRing: React.FC = () => (
  <g transform="translate(540 1040)">
    <path d="M-420 160 Q-440 -20 -260 -40 L260 -40 Q440 -20 420 160 Q0 320 -420 160Z" fill="#E6C8AC" stroke={LINE} strokeWidth={6} />
    <path d="M-300 60 L0 -200 L300 60 L0 220Z" fill="#F4F1EA" stroke={LINE} strokeWidth={6} />
    <path d="M-300 60 L0 40 L300 60" stroke="#C9C1B2" strokeWidth={4} fill="none" />
    <ellipse cx={0} cy={0} rx={90} ry={40} fill="none" stroke="#D9A441" strokeWidth={22} />
    <path d="M-300 60 L-340 40 M300 60 L340 40" stroke="#B8322C" strokeWidth={8} />
  </g>
);

/** Cảnh cận đồ vật của tập "Áo ngự của bà". Trả về null nếu không phải đồ vật của tập này. */
export const Closeup3: React.FC<{ item: string }> = ({ item }) => {
  const tone: Record<string, string> = {
    khoaCaMo: "#6E5A48",
    khoaCaCai: "#6E5A48",
    aoVa: "#7A3A30",
    aoAm: "#4A5A6A",
    aoLot: "#7A3A30",
    bienNhan: "#7A6A4A",
    dep: "#6E5A48",
    comNam: "#6E7A4A",
    phach: "#5A4A3A",
    nhan: "#7A5A48",
    tayRun: "#5A4A48",
    tayChoi: "#8A6A4A",
    anhOng: "#4A3A30",
    trangHat: "#4A3A30",
    trangHatRoi: "#5A5650",
    capLong: "#6E5A48",
    khanNhan: "#4A3A30",
  };
  if (item === "dauDep") return <AshPrints />;
  if (item === "napRuong") return <CarvedLid />;
  if (!(item in tone)) return null;
  return (
    <g>
      <Bg c={tone[item]} />
      {item === "khoaCaMo" && <FishLock open />}
      {item === "khoaCaCai" && <FishLock />}
      {item === "aoVa" && <RobeClose />}
      {item === "aoAm" && <RobeClose damp />}
      {item === "aoLot" && <RobeClose hand />}
      {item === "bienNhan" && <Receipt />}
      {item === "dep" && <Sandal />}
      {item === "comNam" && <RiceBall />}
      {item === "phach" && <Clappers />}
      {item === "nhan" && <Ring />}
      {item === "tayRun" && <ShakyHand />}
      {item === "tayChoi" && <BroomHand />}
      {item === "anhOng" && <AncestorPhoto />}
      {item === "trangHat" && <Beads />}
      {item === "trangHatRoi" && <Beads fallen />}
      {item === "capLong" && <PorridgePot />}
      {item === "khanNhan" && <HandkerchiefRing />}
    </g>
  );
};

/** Hành lang bệnh viện huyện ban đêm: tường vôi xanh, bóng đèn tròn, ghế băng, cửa "CẤP CỨU". */
export const BenhVien: React.FC = () => {
  const f = useCurrentFrame();
  const flick = f % 97 < 3 ? 0.55 : 1;
  return (
    <g>
      <rect width={W} height={H} fill="#7E968C" />
      <rect y={0} width={W} height={300} fill="#5E7268" />
      <path d="M0 300 L380 760 L700 760 L1080 300Z" fill="#6E847A" />
      <path d="M0 1700 L380 1240 L700 1240 L1080 1700Z" fill="#9A9488" />
      <rect y={1700} width={W} height={220} fill="#8A8478" />
      <rect x={380} y={760} width={320} height={480} fill="#2A332F" />
      <rect x={430} y={820} width={220} height={420} fill="#3E4A44" stroke={LINE} strokeWidth={4} />
      <rect x={60} y={620} width={220} height={760} fill="#D8DDD2" stroke={LINE} strokeWidth={6} />
      <rect x={60} y={540} width={220} height={70} fill="#B8322C" stroke={LINE} strokeWidth={5} />
      <text x={170} y={590} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#FBEFDC">CẤP CỨU</text>
      <circle cx={250} cy={1000} r={12} fill="#8A8F96" />
      <rect x={700} y={1280} width={330} height={40} fill="#6E5A48" stroke={LINE} strokeWidth={4} />
      {[720, 1000].map((x) => <rect key={x} x={x} y={1320} width={16} height={120} fill="#4A3A30" />)}
      <line x1={540} y1={0} x2={540} y2={200} stroke="#2A2A2A" strokeWidth={5} />
      <circle cx={540} cy={230} r={42} fill="#FFF1B8" opacity={flick} />
      <ellipse cx={540} cy={900} rx={520} ry={900} fill="#FFF1B8" opacity={0.08 * flick} />
      <rect width={W} height={H} fill="#0A1418" opacity={0.35} />
    </g>
  );
};

/** Giếng làng: thành giếng đá ong, gầu múc, cây cau, bờ tre. */
export const Gieng: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#BFD9E6" />
    <rect y={760} width={W} height={300} fill="#6E9A5A" />
    {Array.from({ length: 9 }).map((_, i) => (
      <path key={i} d={`M${i * 130} 1060 q-20 -360 30 -560`} stroke="#4E7A3A" strokeWidth={14} fill="none" />
    ))}
    <rect y={1060} width={W} height={860} fill="#C9B896" />
    <rect x={820} y={300} width={22} height={780} fill="#8A7A5A" />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <path key={a} d={`M831 300 q${Math.cos((a * Math.PI) / 180) * 140} -40 ${Math.cos((a * Math.PI) / 180) * 220} 60`} stroke="#5E8A3A" strokeWidth={12} fill="none" />
    ))}
    <ellipse cx={540} cy={1280} rx={330} ry={80} fill="#2A3A44" />
    <path d="M210 1280 L210 1500 Q540 1600 870 1500 L870 1280" fill="#A8603E" stroke={LINE} strokeWidth={7} />
    {[1340, 1420].map((y) => <path key={y} d={`M210 ${y} Q540 ${y + 90} 870 ${y}`} stroke="#7A4A2E" strokeWidth={4} fill="none" />)}
    <ellipse cx={540} cy={1280} rx={330} ry={80} fill="none" stroke={LINE} strokeWidth={7} />
    <path d="M300 1180 L300 1280 M300 1180 L420 1120" stroke="#5A4A3A" strokeWidth={10} />
    <path d="M380 1100 L460 1100 L450 1170 L390 1170Z" fill="#8A8F96" stroke={LINE} strokeWidth={4} />
  </g>
);
