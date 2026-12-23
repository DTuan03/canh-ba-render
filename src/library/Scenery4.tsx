import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";

/* Bối cảnh tập "Ma xó nhà bá hộ Toàn" (năm đói 1945): kho thóc (ngoài, trong), bếp, nhà bá hộ, cảnh cận đồ vật.
 * Thánh (Bà Chúa Kho) chỉ là dáng mờ trong vầng sáng, không rõ mặt (docs/DINH-HUONG-KENH.md mục 2B-2). */

const FONT = "-apple-system, Helvetica, Arial";
const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GRAIN = "#E3B23C";
const GRAIN_D = "#C08A2A";

/** Đống thóc: gò vàng có chấm hạt. */
const GrainHeap: React.FC<{ x: number; y: number; w: number; h: number; seed?: number }> = ({ x, y, w, h, seed = 1 }) => (
  <g>
    <path d={`M${x - w / 2} ${y} Q${x - w / 4} ${y - h} ${x} ${y - h} Q${x + w / 4} ${y - h} ${x + w / 2} ${y}Z`} fill={GRAIN} stroke={LINE} strokeWidth={5} />
    {Array.from({ length: Math.round(w / 9) }).map((_, i) => {
      const px = x - w / 2 + 20 + ((i * 53 * seed) % (w - 40));
      const py = y - 12 - ((i * 37 * seed) % Math.max(10, h * 0.8)) * (1 - Math.abs(px - x) / (w / 2)) ;
      return <ellipse key={i} cx={px} cy={py} rx={6} ry={3.5} fill={GRAIN_D} transform={`rotate(${(i * 47) % 180} ${px} ${py})`} />;
    })}
  </g>
);

/** Bồ thóc: thùng tre đan tròn. full = đầy thóc. */
const Bin: React.FC<{ x: number; y: number; s?: number; full?: boolean }> = ({ x, y, s = 1, full = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-330} rx={150} ry={34} fill={full ? GRAIN : "#3A2A1E"} stroke={LINE} strokeWidth={5} />
    {full && <path d="M-150 -330 Q0 -420 150 -330" fill={GRAIN} stroke={LINE} strokeWidth={5} />}
    <path d="M-150 -330 L-130 0 Q0 30 130 0 L150 -330 Q0 -296 -150 -330Z" fill="#B88A55" stroke={LINE} strokeWidth={5} />
    {[-260, -190, -120, -50].map((yy) => (
      <path key={yy} d={`M-146 ${yy} Q0 ${yy + 32} 146 ${yy}`} stroke="#8A6236" strokeWidth={4} fill="none" />
    ))}
    {[-100, -40, 20, 80].map((xx) => (
      <line key={xx} x1={xx} y1={-320} x2={xx * 0.9} y2={10} stroke="#9A7244" strokeWidth={3} />
    ))}
  </g>
);

/** Chùm chìa khóa đồng. */
const Keys: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle cx={0} cy={0} r={38} fill="none" stroke="#B8862E" strokeWidth={10} />
    {[-35, 0, 35].map((a, i) => (
      <g key={i} transform={`rotate(${a}) translate(0 38)`}>
        <rect x={-7} y={0} width={14} height={110 + i * 12} fill="#D4A445" stroke={LINE} strokeWidth={3} />
        <rect x={-7} y={88 + i * 12} width={30} height={12} fill="#D4A445" stroke={LINE} strokeWidth={3} />
        <rect x={-7} y={66 + i * 12} width={22} height={10} fill="#D4A445" stroke={LINE} strokeWidth={3} />
      </g>
    ))}
  </g>
);

/** Ổ khóa đồng to treo cửa kho. */
const Padlock: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-26 0 L-26 -36 Q0 -66 26 -36 L26 0" fill="none" stroke="#8A6A2A" strokeWidth={10} />
    <rect x={-46} y={0} width={92} height={70} rx={10} fill="#C99A3E" stroke={LINE} strokeWidth={5} />
    <circle cx={0} cy={30} r={9} fill={LINE} />
  </g>
);

/** Lá bùa đỏ. */
const Talisman: React.FC<{ x: number; y: number; s?: number; rot?: number; burn?: number }> = ({ x, y, s = 1, rot = 0, burn = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-160} width={140} height={320} fill="#B8322C" stroke={LINE} strokeWidth={5} />
    <rect x={-58} y={-148} width={116} height={296} fill="none" stroke="#E3B23C" strokeWidth={3} />
    <path d="M-30 -110 Q0 -130 30 -110 M0 -125 L0 -40 M-36 -70 L36 -70 M-24 -40 Q0 -10 24 -40" stroke="#1A1010" strokeWidth={7} fill="none" />
    <text x={0} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#1A1010">CÒ</text>
    <path d="M-34 90 Q0 110 34 90 M-20 120 L20 120" stroke="#1A1010" strokeWidth={6} fill="none" />
    {burn > 0 && (
      <g>
        <rect x={-72} y={160 - burn * 320} width={144} height={burn * 320 + 4} fill="#1A0E0A" />
        <path d={`M-72 ${160 - burn * 320} Q-40 ${120 - burn * 320} -10 ${150 - burn * 320} Q20 ${100 - burn * 320} 40 ${150 - burn * 320} Q60 ${120 - burn * 320} 72 ${160 - burn * 320}`} fill="#F2994A" />
      </g>
    )}
  </g>
);

/** Bóng người đàn bà khăn vấn mờ trong vầng sáng ấm (gợi Bà Chúa Kho): không rõ mặt, không nói. */
const HolyGlow: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 30], [0, 1], { extrapolateRight: "clamp" });
  const breathe = 1 + Math.sin(f / 20) * 0.03;
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="holyglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF3C4" stopOpacity={0.95} />
          <stop offset="55%" stopColor="#F6C86A" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#F6C86A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y - 260 * s} rx={420 * s * breathe} ry={560 * s * breathe} fill="url(#holyglow)" />
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.42}>
        {/* khăn vấn + dáng áo the, không vẽ mặt */}
        <ellipse cx={0} cy={-560} rx={70} ry={30} fill="#7A5A3A" />
        <ellipse cx={0} cy={-510} rx={56} ry={66} fill="#F8E7C0" />
        <path d="M-60 -450 Q-150 -300 -170 0 L170 0 Q150 -300 60 -450Z" fill="#5A4636" />
        <path d="M-60 -450 Q0 -420 60 -450" stroke="#F8E7C0" strokeWidth={6} fill="none" />
      </g>
    </g>
  );
};

/** Kho thóc nhìn từ sân. variant: ajar · open · glow · empty · trail · grave · thread · talisman */
export const KhoThoc: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const open = has("open") || has("glow") || has("empty");
  return (
    <g>
      <rect width={W} height={H} fill="#AFC6CF" />
      <rect y={900} width={W} height={260} fill="#7E8F6A" />
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={i} d={`M${i * 120 - 20} 1160 q-10 -260 40 -420`} stroke="#5E7A4A" strokeWidth={12} fill="none" />
      ))}
      <rect y={1300} width={W} height={H - 1300} fill="#B9A47E" />
      {/* nền đá ong + tường gỗ + mái rạ */}
      <rect x={170} y={1190} width={740} height={120} fill="#9A6A4A" stroke={LINE} strokeWidth={6} />
      <rect x={210} y={640} width={660} height={560} fill="#8A5E3A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={i} x1={210 + i * 60} x2={210 + i * 60} y1={640} y2={1200} stroke="#6E4A2C" strokeWidth={4} />
      ))}
      <path d="M120 680 L540 360 L960 680Z" fill="#B49056" stroke={LINE} strokeWidth={7} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={160 + i * 68} y1={680} x2={540 + (i - 5.5) * 20} y2={400} stroke="#8F6E3A" strokeWidth={3} />
      ))}
      {/* cửa kho */}
      <rect x={420} y={820} width={240} height={380} fill={open ? (has("empty") ? "#1E1610" : "#3A2A1A") : "#6E4A2C"} stroke={LINE} strokeWidth={6} />
      {open && !has("empty") && <GrainHeap x={540} y={1200} w={220} h={150} />}
      {has("glow") && <HolyGlow x={540} y={1190} s={0.55} />}
      {open ? (
        <g>
          <path d="M420 820 L330 790 L330 1230 L420 1200Z" fill="#7A522F" stroke={LINE} strokeWidth={5} />
          <path d="M660 820 L750 790 L750 1230 L660 1200Z" fill="#7A522F" stroke={LINE} strokeWidth={5} />
        </g>
      ) : (
        <g>
          <line x1={540} y1={820} x2={540} y2={1200} stroke={LINE} strokeWidth={5} />
          {has("ajar") && <rect x={536} y={822} width={16} height={376} fill="#F6C86A" opacity={0.85} />}
          <rect x={430} y={960} width={220} height={22} fill="#5A3A22" stroke={LINE} strokeWidth={3} />
          <Padlock x={540} y={985} s={0.9} />
        </g>
      )}
      {has("talisman") && <Talisman x={470} y={900} s={0.35} />}
      {has("thread") && (
        <g>
          <line x1={420} y1={810} x2={660} y2={810} stroke="#D63A2F" strokeWidth={5} />
          <line x1={410} y1={820} x2={410} y2={1200} stroke="#D63A2F" strokeWidth={5} />
        </g>
      )}
      {has("trail") &&
        Array.from({ length: 70 }).map((_, i) => {
          const t = i / 70;
          const px = 540 + t * 380 + Math.sin(i) * 18;
          const py = 1310 + t * 600 + Math.cos(i * 1.7) * 10;
          return <ellipse key={i} cx={px} cy={py} rx={9} ry={5} fill={GRAIN} stroke={GRAIN_D} strokeWidth={2} />;
        })}
      {has("grave") && (
        <g>
          <path d="M60 1520 Q190 1380 330 1520Z" fill="#7A5A3A" stroke={LINE} strokeWidth={5} />
          {[100, 180, 260].map((x) => <circle key={x} cx={x} cy={1500} r={6} fill="#5A3E28" />)}
        </g>
      )}
    </g>
  );
};

/** Trong kho thóc. variant: night · dawn · glow · empty · talisman */
export const TrongKho: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const empty = has("empty");
  return (
    <g>
      <rect width={W} height={H} fill="#4A3424" />
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1={i * 80} x2={i * 80} y1={0} y2={1300} stroke="#3A2818" strokeWidth={5} />
      ))}
      <rect x={0} y={180} width={W} height={26} fill="#2E2014" />
      <rect y={1300} width={W} height={H - 1300} fill="#6A4E32" />
      {has("dawn") && <path d="M440 0 L640 0 L900 1920 L120 1920Z" fill="#F6E7B8" opacity={0.16} />}
      {has("night") && <rect x={532} y={300} width={16} height={1000} fill="#F6C86A" opacity={0.6} />}
      {has("talisman") && <Talisman x={540} y={720} s={0.8} />}
      <Bin x={170} y={1380} s={0.95} full={!empty} />
      <Bin x={910} y={1380} s={0.95} full={!empty} />
      <Bin x={350} y={1300} s={0.7} full={!empty} />
      <Bin x={730} y={1300} s={0.7} full={!empty} />
      {!empty && <GrainHeap x={540} y={1560} w={620} h={220} seed={3} />}
      {has("glow") && <HolyGlow x={540} y={1340} s={1} />}
      {(has("night") || empty) && <rect width={W} height={H} fill="#05070F" opacity={empty ? 0.35 : 0.5} />}
    </g>
  );
};

/** Bếp đất: xó bếp tối (ổ rơm) bên trái, kiềng ba chân và nồi, bậu bếp phía trên.
 *  variant: night · keys · altar · smoke · bowl · dent · home (bếp nhà bà Nhàn năm 1997) */
export const BepNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const flick = 0.75 + Math.sin(f / 3) * 0.08 + Math.sin(f / 7) * 0.06;
  const night = has("night");
  return (
    <g>
      <rect width={W} height={H} fill={has("home") ? "#9A7A5E" : "#7E6248"} />
      <rect y={0} width={W} height={260} fill="#4A3A2C" />
      {/* vết khói ám trên vách */}
      <ellipse cx={720} cy={520} rx={260} ry={360} fill="#2E2620" opacity={0.35} />
      <rect y={1260} width={W} height={H - 1260} fill="#6E5640" />
      {/* xó bếp + ổ rơm */}
      <path d="M0 760 L300 900 L300 1300 L0 1300Z" fill="#3A2E24" />
      <path d={`M30 1330 Q170 ${has("dent") ? 1300 : 1270} 330 1330 Q180 1380 30 1330Z`} fill="#C9A85E" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1={40 + i * 20} y1={1330} x2={60 + i * 20} y2={1300 - (i % 3) * 8} stroke="#A8873E" strokeWidth={3} />
      ))}
      {has("bowl") && (
        <g transform="translate(230 1250)">
          <path d="M-46 0 Q0 50 46 0Z" fill="#E9E4D8" stroke={LINE} strokeWidth={4} />
          <ellipse cx={0} cy={-4} rx={52} ry={12} fill="#DCD6C8" stroke={LINE} strokeWidth={4} />
        </g>
      )}
      {/* bậu bếp */}
      <rect x={480} y={820} width={520} height={34} fill="#6A4A30" stroke={LINE} strokeWidth={5} />
      {[520, 960].map((x) => <rect key={x} x={x} y={854} width={20} height={60} fill="#5A3E28" />)}
      <path d="M560 820 L560 760 Q600 740 640 760 L640 820" fill="#7A6A5A" stroke={LINE} strokeWidth={4} />
      {has("keys") && <Keys x={820} y={790} s={0.55} rot={-70} />}
      {/* kiềng + nồi + than */}
      <ellipse cx={720} cy={1330} rx={170} ry={36} fill="#3A2A1E" />
      <ellipse cx={720} cy={1322} rx={120} ry={22} fill="#E0612C" opacity={flick} />
      {[600, 720, 840].map((x) => <path key={x} d={`M${x - 30} 1340 L${x} 1250 L${x + 30} 1340Z`} fill="#5A4A3E" stroke={LINE} strokeWidth={4} />)}
      <path d="M600 1150 Q720 1110 840 1150 L820 1250 Q720 1275 620 1250Z" fill="#2E2A28" stroke={LINE} strokeWidth={5} />
      {has("altar") && (
        <g transform="translate(330 1120)">
          <ellipse cx={0} cy={60} rx={190} ry={34} fill="#9A3A2A" stroke={LINE} strokeWidth={5} />
          {/* ba mũ ông Táo (giấy): hai mũ quan, một mũ bà */}
          {[-110, 0, 110].map((x, i) => (
            <g key={x} transform={`translate(${x} 30)`}>
              <path d="M-40 0 Q-40 -60 0 -64 Q40 -60 40 0Z" fill={i === 1 ? "#C9473A" : "#3A5A8A"} stroke={LINE} strokeWidth={4} />
              {i !== 1 && <rect x={-58} y={-30} width={116} height={10} fill="#E3B23C" stroke={LINE} strokeWidth={3} />}
            </g>
          ))}
          <ellipse cx={0} cy={150} rx={150} ry={40} fill="#5E7A8A" stroke={LINE} strokeWidth={5} />
          <ellipse cx={0} cy={144} rx={130} ry={28} fill="#7EA6B8" />
          {!has("nofish") && [-40, 40].map((x, i) => (
            <path key={x} d={`M${x - 30} ${144 + i * 6} q30 -18 60 0 l14 -10 l0 20 l-14 -10 q-30 18 -60 0Z`} fill="#E0612C" stroke={LINE} strokeWidth={3} />
          ))}
        </g>
      )}
      {has("smoke") && (
        <g opacity={0.55}>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={322 + i * 6} y={-40} width={6} height={1120} fill="#E8E4DC" opacity={0.5 - i * 0.12} />
          ))}
        </g>
      )}
      {night && <rect width={W} height={H} fill="#05070F" opacity={0.55} />}
      {night && <ellipse cx={720} cy={1300} rx={360} ry={260} fill="#E0612C" opacity={0.12 * flick} />}
    </g>
  );
};

/** Nhà bá hộ: gian giữa gỗ lim, hoành phi, sập gụ, tủ chè, đèn treo. variant: night */
export const NhaBaHo: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  return (
    <g>
      <rect width={W} height={H} fill="#6A3E2A" />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={i * 200 - 20} y={0} width={44} height={1300} fill="#4E2C1E" stroke={LINE} strokeWidth={4} />
      ))}
      <rect x={290} y={300} width={500} height={130} fill="#2E1A12" stroke="#C99A3E" strokeWidth={8} />
      <text x={540} y={390} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill="#E3B23C">PHÚ QUÝ</text>
      <rect x={720} y={760} width={300} height={420} fill="#4A2A1C" stroke={LINE} strokeWidth={5} />
      {[830, 940].map((y) => <line key={y} x1={720} y1={y} x2={1020} y2={y} stroke={LINE} strokeWidth={3} />)}
      <rect y={1300} width={W} height={H - 1300} fill="#8A5A3A" />
      <rect x={120} y={1260} width={600} height={70} fill="#3E2216" stroke={LINE} strokeWidth={6} />
      <rect x={140} y={1330} width={30} height={110} fill="#3E2216" />
      <rect x={670} y={1330} width={30} height={110} fill="#3E2216" />
      <line x1={540} y1={0} x2={540} y2={160} stroke={LINE} strokeWidth={4} />
      <rect x={500} y={160} width={80} height={110} rx={20} fill="#C9473A" stroke={LINE} strokeWidth={4} />
      <ellipse cx={540} cy={215} rx={160} ry={160} fill="#F6C86A" opacity={0.15} />
      {has("night") && <rect width={W} height={H} fill="#05070F" opacity={0.45} />}
    </g>
  );
};

/* ---------- Cảnh cận đồ vật ---------- */

const Bg: React.FC<{ c: string }> = ({ c }) => (
  <>
    <defs>
      <radialGradient id={`cg4${c.slice(1)}`} cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#cg4${c.slice(1)})`} />
  </>
);

/** Bàn tay trẻ con nắm thóc. cold = xám lạnh (lúc chết). */
const SmallFist: React.FC<{ cold?: boolean; grab?: boolean }> = ({ cold, grab }) => {
  const skin = cold ? "#A9A6A0" : "#D9A77E";
  return (
    <g transform="translate(540 1060)">
      {grab && <GrainHeap x={0} y={260} w={900} h={260} seed={2} />}
      <path d="M-420 120 L-120 60 Q-60 50 -40 90 L-40 170 Q-200 200 -420 240Z" fill={cold ? "#7A7670" : "#8A6A4A"} stroke={LINE} strokeWidth={6} />
      <path d="M-60 40 Q-70 -60 20 -80 Q140 -90 160 10 Q170 110 60 140 Q-40 150 -60 40Z" fill={skin} stroke={LINE} strokeWidth={6} />
      {[-30, 20, 70, 115].map((x, i) => (
        <path key={x} d={`M${x} -70 Q${x + 20} ${-20 + i * 4} ${x + 10} 30`} stroke={LINE} strokeWidth={4} fill="none" />
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <ellipse key={i} cx={-20 + i * 22} cy={135 + (i % 3) * 8} rx={9} ry={5} fill={GRAIN} stroke={GRAIN_D} strokeWidth={2} transform={`rotate(${i * 31} ${-20 + i * 22} ${135 + (i % 3) * 8})`} />
      ))}
      {cold && <rect x={-500} y={-300} width={1000} height={700} fill="#4A6A8A" opacity={0.12} />}
    </g>
  );
};

/** Bát cơm trong xó bếp. lid = úp đĩa; grain = một hạt thóc trên mặt cơm; raw = bát toàn thóc sống. */
const Bowl: React.FC<{ lid?: boolean; grain?: boolean; raw?: boolean }> = ({ lid, grain, raw }) => (
  <g transform="translate(540 1080)">
    <ellipse cx={0} cy={180} rx={320} ry={50} fill="#000" opacity={0.25} />
    <path d="M-280 -20 Q-260 200 0 210 Q260 200 280 -20Z" fill="#E9E4D8" stroke={LINE} strokeWidth={7} />
    <path d="M-250 40 Q0 70 250 40" stroke="#4A6A9A" strokeWidth={8} fill="none" />
    {!lid && (
      <g>
        <ellipse cx={0} cy={-20} rx={280} ry={56} fill={raw ? GRAIN : "#F8F6EE"} stroke={LINE} strokeWidth={6} />
        {raw
          ? Array.from({ length: 40 }).map((_, i) => (
              <ellipse key={i} cx={-240 + ((i * 61) % 480)} cy={-40 + ((i * 17) % 44)} rx={11} ry={6} fill={GRAIN_D} transform={`rotate(${i * 29} ${-240 + ((i * 61) % 480)} ${-40 + ((i * 17) % 44)})`} />
            ))
          : Array.from({ length: 26 }).map((_, i) => (
              <ellipse key={i} cx={-220 + ((i * 71) % 440)} cy={-40 + ((i * 13) % 40)} rx={9} ry={5} fill="#E6E1D4" />
            ))}
        {grain && <ellipse cx={30} cy={-28} rx={18} ry={9} fill={GRAIN} stroke={LINE} strokeWidth={3} transform="rotate(-20 30 -28)" />}
      </g>
    )}
    {lid && (
      <g>
        <ellipse cx={0} cy={-26} rx={310} ry={62} fill="#DCD6C8" stroke={LINE} strokeWidth={7} />
        <ellipse cx={0} cy={-34} rx={200} ry={34} fill="none" stroke="#B9B2A2" strokeWidth={4} />
      </g>
    )}
  </g>
);

/** Sổ nợ mở, ngón tay gõ lên. */
const Ledger: React.FC = () => {
  const f = useCurrentFrame();
  const tap = Math.abs(Math.sin(f / 6)) * 18;
  return (
    <g transform="translate(540 1040)">
      <path d="M-420 -260 L0 -220 L420 -260 L420 260 L0 300 L-420 260Z" fill="#E8DCC0" stroke={LINE} strokeWidth={7} />
      <line x1={0} y1={-220} x2={0} y2={300} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i}>
          <line x1={-370} y1={-170 + i * 52} x2={-50} y2={-150 + i * 52} stroke="#5A4A3A" strokeWidth={5} strokeDasharray="30 12 50 14" />
          <line x1={50} y1={-150 + i * 52} x2={370} y2={-170 + i * 52} stroke="#5A4A3A" strokeWidth={5} strokeDasharray="44 10 26 18" />
        </g>
      ))}
      <g transform={`translate(160 ${-40 - tap})`}>
        <path d="M0 0 Q-20 -10 -10 -60 L40 -260 Q70 -280 80 -250 L50 -40 Q60 0 30 20Z" fill="#E6BE96" stroke={LINE} strokeWidth={5} />
        <rect x={-8} y={-30} width={20} height={14} rx={4} fill="#D4A445" />
      </g>
    </g>
  );
};

/** Hai bát cháo loãng, bàn tay gạt nửa bát sang. */
const PorridgeBowls: React.FC = () => (
  <g transform="translate(540 1100)">
    {[-230, 230].map((x, i) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <path d="M-180 -10 Q-170 140 0 150 Q170 140 180 -10Z" fill="#B9A27E" stroke={LINE} strokeWidth={6} />
        <ellipse cx={0} cy={-10} rx={180} ry={40} fill="#E9E1C8" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-6} rx={150} ry={28} fill="#D9D2BA" opacity={i ? 1 : 0.5} />
        {Array.from({ length: i ? 9 : 4 }).map((_, k) => <ellipse key={k} cx={-90 + k * 22} cy={-6 + (k % 2) * 6} rx={7} ry={4} fill="#F8F6EE" />)}
      </g>
    ))}
    <path d="M-120 -200 Q0 -260 120 -170" stroke="#E9E1C8" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.85} />
    <path d="M-330 -230 L-160 -230 Q-110 -230 -110 -190 L-140 -150 L-330 -150Z" fill="#D9A77E" stroke={LINE} strokeWidth={5} />
  </g>
);

/** Chậu cá chép cúng ông Táo. empty = chậu trống. */
const CarpBasin: React.FC<{ empty?: boolean }> = ({ empty }) => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(540 1060)">
      <ellipse cx={0} cy={60} rx={430} ry={150} fill="#5E7A8A" stroke={LINE} strokeWidth={8} />
      <ellipse cx={0} cy={40} rx={390} ry={118} fill="#7EA6B8" />
      {Array.from({ length: 5 }).map((_, i) => (
        <ellipse key={i} cx={0} cy={40} rx={80 + i * 60 + ((f * 2) % 60)} ry={24 + i * 18} fill="none" stroke="#A9CAD8" strokeWidth={2} opacity={0.5} />
      ))}
      {!empty &&
        [-120, 110].map((x, i) => {
          const dx = Math.sin(f / 15 + i * 2) * 40;
          return (
            <path key={x} d={`M${x + dx - 80} ${30 + i * 30} q80 -50 160 0 l40 -30 l0 60 l-40 -30 q-80 50 -160 0Z`} fill="#E0612C" stroke={LINE} strokeWidth={5} />
          );
        })}
    </g>
  );
};

/** Lá bùa bốc cháy trong tay. */
const BurningTalisman: React.FC = () => {
  const f = useCurrentFrame();
  const b = interpolate(f, [10, 70], [0, 0.85], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <Talisman x={540} y={900} s={1.6} burn={b} />
      <ellipse cx={540} cy={1100} rx={300} ry={300} fill="#F2994A" opacity={0.2 * b} />
      <path d="M300 1400 Q420 1260 500 1180 L560 1220 Q480 1320 400 1460Z" fill="#C9A07A" stroke={LINE} strokeWidth={5} />
    </g>
  );
};

const TONE4: Record<string, string> = {
  chiaKhoa: "#5A4A30",
  chiaKhoaBau: "#4A3A2A",
  namThoc: "#6E5A3A",
  namThocLanh: "#3A4048",
  batComUp: "#3A2E24",
  hatThoc: "#6E5A48",
  batThoc: "#5A4A3A",
  laBua: "#3A2A24",
  buaChay: "#2A1E18",
  soNo: "#6E5A48",
  batChao: "#6E5A48",
  chauCa: "#4A5A62",
  chauTrong: "#3A4A52",
};
export const CLOSEUP4 = Object.keys(TONE4);
export const CLOSEUP4_LABELS: Record<string, string> = {
  chiaKhoa: "chùm chìa khóa kho bằng đồng trên thắt lưng",
  chiaKhoaBau: "chùm chìa khóa nằm trên bậu bếp",
  namThoc: "bàn tay trẻ con bốc một nắm thóc",
  namThocLanh: "bàn tay nhỏ xám lạnh vẫn nắm chặt nắm thóc",
  batComUp: "bát cơm nhỏ úp đĩa trong xó bếp tối",
  hatThoc: "bát cơm mở đĩa, một hạt thóc trên mặt cơm",
  batThoc: "bát cơm bới ra toàn thóc sống",
  laBua: "lá bùa đỏ ghi tên CÒ",
  buaChay: "lá bùa bốc cháy trong tay",
  soNo: "sổ nợ, ngón tay đeo nhẫn gõ lên",
  batChao: "hai bát cháo loãng, bàn tay gạt sang",
  chauCa: "chậu cá chép cúng ông Táo",
  chauTrong: "chậu cá chép trống trơn",
};

export const Closeup4: React.FC<{ item: string }> = ({ item }) => (
  <g>
    <Bg c={TONE4[item]} />
    {item === "chiaKhoa" && (
      <g>
        <rect x={0} y={760} width={W} height={260} fill="#2E3A5A" stroke={LINE} strokeWidth={6} />
        <rect x={0} y={860} width={W} height={60} fill="#B8322C" />
        <Keys x={540} y={900} s={2.2} rot={10} />
      </g>
    )}
    {item === "chiaKhoaBau" && (
      <g>
        <rect x={0} y={1080} width={W} height={120} fill="#6A4A30" stroke={LINE} strokeWidth={6} />
        <Keys x={540} y={1060} s={2.2} rot={-80} />
      </g>
    )}
    {item === "namThoc" && <SmallFist grab />}
    {item === "namThocLanh" && <SmallFist cold />}
    {item === "batComUp" && <Bowl lid />}
    {item === "hatThoc" && <Bowl grain />}
    {item === "batThoc" && <Bowl raw />}
    {item === "laBua" && <Talisman x={540} y={960} s={2} />}
    {item === "buaChay" && <BurningTalisman />}
    {item === "soNo" && <Ledger />}
    {item === "batChao" && <PorridgeBowls />}
    {item === "chauCa" && <CarpBasin />}
    {item === "chauTrong" && <CarpBasin empty />}
  </g>
);
