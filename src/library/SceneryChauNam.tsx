import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "./Character";
import { Glow } from "./Scenery12";

/* "Cả họ khinh cô em dâu, Chầu Năm lại về đúng trên người cô" (15/12/2026). Lục Nam, Bắc Giang ngày nay (họ Vũ, làng là dựng).
 * Từ đường gỗ lim có ngưỡng cửa mọc cao theo món nợ; mọi khóa có tiền tố chauNam.
 * Chầu Năm Suối Lân: áo xanh thiên thanh, khăn xanh, kiềng bạc, hai bó mồi lửa; quân ngàn sau mỗi cánh cửa (docs/DINH-HUONG-KENH.md mục 4). */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const F = "'Be Vietnam Pro', sans-serif";
const THIEN = "#4FB4DC";
const THIEN_D = "#1F7FB0";
const THIEN_L = "#BDEBFF";
const BAC = "#DDE4EA";
const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ---------- nhân vật nhúng trong cảnh (đứng sau vật khác) ---------- */
export const LOOK_NGUYET: CharacterLook = { hair: "bun", hairColor: "#1A1418", skin: "#DDB08A", shirt: "#6E7F86", pants: "#2E3038", phu: "bot", feet: "bare", build: "thin" };
const AO_THE: CharacterLook = { hair: "short", hairColor: "#1A1418", skin: "#D8AC86", shirt: "#23263A", robe: "#23263A", pants: "#E9E4D8", headwear: "khanDong" };
const Nguoi: React.FC<{ look: CharacterLook; x: number; y: number; size: number; e?: Expression; p?: Pose; back?: boolean; flip?: boolean; seed?: number; op?: number }> = ({ look, x, y, size, e = "neutral", p = "idle", back, flip, seed = 0, op = 1 }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} style={{ overflow: "visible" }} opacity={op}>
    <Character look={look} expression={e} pose={p} back={back} flip={flip} seed={seed} />
  </svg>
);

/* ---------- mảnh dùng chung ---------- */
/** quầng sáng xanh mép mềm */
const Quang: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number; id: string }> = ({ x, y, rx, ry, o = 0.5, id }) => (
  <g>
    <defs><radialGradient id={`cn-q-${id}`}><stop offset="0%" stopColor={THIEN_L} stopOpacity={1} /><stop offset="45%" stopColor={THIEN} stopOpacity={0.55} /><stop offset="100%" stopColor={THIEN} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#cn-q-${id})`} opacity={o} />
  </g>
);
/** ảnh chân dung (đầu, vai) cắt trong khung w x h */
const ChanDung: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <svg x={x} y={y} width={w} height={h} viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice">
    <rect width={400} height={520} fill="#A8BEC8" /><path d="M0 360 Q160 300 400 350 V520 H0Z" fill="#7A9A7A" />
    <Nguoi look={LOOK_HAI} x={200} y={1330} size={1280} e="happy" />
  </svg>
);
const DenLong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 26 + x) * 2}) scale(${s})`}>
      <line x1={0} y1={-200} x2={0} y2={-60} stroke="#1A100A" strokeWidth={5} />
      <rect x={-30} y={-64} width={60} height={14} rx={4} fill="#C89A3A" stroke={LINE} strokeWidth={3} />
      <path d="M-46 -50 Q-78 10 -46 70 L46 70 Q78 10 46 -50Z" fill="#D8542A" stroke={LINE} strokeWidth={4} />
      <path d="M-18 -50 Q-32 10 -18 70 M18 -50 Q32 10 18 70 M0 -50 V70" stroke="#8A2A14" strokeWidth={3} fill="none" />
      <ellipse cx={0} cy={10} rx={34} ry={46} fill="#FFD27A" opacity={0.55 + Math.sin(f / 5 + x) * 0.06} />
      <rect x={-30} y={68} width={60} height={12} rx={4} fill="#C89A3A" stroke={LINE} strokeWidth={3} />
      {[-16, 0, 16].map((d) => <line key={d} x1={d} y1={80} x2={d + Math.sin(f / 18 + d) * 5} y2={130} stroke="#C89A3A" strokeWidth={4} />)}
    </g>
  );
};

const CotLim: React.FC<{ x: number; w?: number; day?: boolean; chu?: string; y1?: number }> = ({ x, w = 104, day, chu, y1 = 1700 }) => (
  <g>
    <rect x={x - w / 2} y={-20} width={w} height={y1} fill={day ? "#6E3A22" : "#3A1C12"} stroke={LINE} strokeWidth={6} />
    <rect x={x - w / 2 + 12} y={-20} width={14} height={y1} fill={day ? "#8E5232" : "#6A3A22"} opacity={0.7} />
    <rect x={x + w / 2 - 26} y={-20} width={20} height={y1} fill="#000" opacity={0.25} />
    <path d={`M${x - w / 2 - 22} ${y1 + 40} L${x - w / 2 - 8} ${y1 - 20} L${x + w / 2 + 8} ${y1 - 20} L${x + w / 2 + 22} ${y1 + 40}Z`} fill={day ? "#A8A296" : "#57544E"} stroke={LINE} strokeWidth={5} />
    {chu && (
      <g>
        <rect x={x - 36} y={620} width={72} height={640} rx={6} fill="#7A1A14" stroke="#C89A3A" strokeWidth={6} />
        {chu.split(" ").map((t, i) => (
          <text key={i} x={x} y={720 + i * 150} textAnchor="middle" fontSize={t.length > 4 ? 19 : 25} fontWeight={800} fontFamily={F} fill="#F0C860">{t}</text>
        ))}
      </g>
    )}
  </g>
);

const HoanhPhi: React.FC<{ x: number; y: number; w: number; chu: string }> = ({ x, y, w, chu }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={120} rx={8} fill="#7A1A14" stroke="#C89A3A" strokeWidth={9} />
    <rect x={x - w / 2 + 16} y={y + 16} width={w - 32} height={88} fill="none" stroke="#E8C060" strokeWidth={3} />
    <text x={x} y={y + 80} textAnchor="middle" fontSize={52} fontWeight={900} fontFamily={F} fill="#F4D070" textLength={w - 90} lengthAdjust="spacingAndGlyphs">{chu}</text>
  </g>
);

/** quân ngàn: bóng lính nón dấu, giáo, viền xanh; (x,y)=chân, s=1 cao ~400 */
const QuanNgan: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <line x1={58} y1={10} x2={58} y2={-460} stroke="#8AC8E0" strokeWidth={6} />
    <path d="M46 -450 L58 -520 L70 -450Z" fill="#D8F4FF" />
    <path d="M58 -440 q22 14 12 44" stroke="#D8542A" strokeWidth={9} fill="none" />
    <path d="M-50 0 L-58 -230 Q0 -270 58 -230 L50 0Z" fill="#123048" stroke={THIEN} strokeWidth={4} />
    <path d="M-54 -130 H54" stroke={THIEN} strokeWidth={8} />
    <ellipse cx={0} cy={-280} rx={32} ry={36} fill="#0C2030" stroke={THIEN} strokeWidth={3} />
    <path d="M-66 -296 L0 -370 L66 -296 Q0 -274 -66 -296Z" fill="#1C4A68" stroke={THIEN_L} strokeWidth={4} />
    <circle cx={0} cy={-374} r={8} fill="#D8542A" />
    <circle cx={-11} cy={-282} r={4} fill="#E8FBFF" />
    <circle cx={11} cy={-282} r={4} fill="#E8FBFF" />
  </g>
);

const Lua: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2].map((i) => {
        const w = Math.sin(f / 4 + i * 2 + k) * 10;
        const c = ["#F0702A", "#FFB23E", "#FFF0B0"][i];
        const z = 1 - i * 0.3;
        return <path key={i} d={`M0 0 Q${-46 * z} ${-40 * z} ${-18 * z + w} ${-100 * z} Q${-6 + w} ${-130 * z} ${w * 1.4} ${-170 * z} Q${24 * z + w} ${-110 * z} ${34 * z} ${-60 * z} Q${40 * z} ${-20 * z} 0 0Z`} fill={c} opacity={0.92} />;
      })}
    </g>
  );
};

/* ---------- CHẦU NĂM SUỐI LÂN ---------- (x, y) = gấu áo; s=1 cao ~1130. pose: dung (hai bó mồi giơ ngang vai) · chi (tay phải chỉ mồi ra trước) */
export const ChauNam: React.FC<{ x: number; y: number; s?: number; pose?: "dung" | "chi"; appear?: boolean; id?: string; khongMoi?: boolean }> = ({ x, y, s = 1, pose = "dung", appear, id = "a", khongMoi }) => {
  const f = useCurrentFrame();
  const a = appear ? interpolate(f, [0, 55], [0, 1], cl) : 1;
  const sw = Math.sin(f / 24) * 9;
  const br = 1 + Math.sin(f / 30) * 0.02;
  const R = `url(#cn-ao-${id})`;
  const moi = (mx: number, my: number, r: number, k: number) => (
    <g transform={`translate(${mx} ${my}) rotate(${r})`}>
      {[-12, -4, 4, 12].map((d) => <line key={d} x1={d * 0.5} y1={60} x2={d} y2={-96} stroke={d % 8 ? "#B83A24" : "#8A4A20"} strokeWidth={8} strokeLinecap="round" />)}
      <rect x={-14} y={6} width={28} height={16} rx={5} fill={THIEN} stroke={LINE} strokeWidth={3} />
      <g transform={`rotate(${-r} 0 -96)`}><Lua x={0} y={-84} s={0.95} k={k} /></g>
      <ellipse cx={0} cy={16} rx={27} ry={24} fill="#F0D6BE" stroke={LINE} strokeWidth={4} />
    </g>
  );
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id={`cn-hq-${id}`} cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#F4FDFF" stopOpacity={0.95} />
          <stop offset="38%" stopColor="#8AD8F4" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#1F7FB0" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`cn-ao-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7CD2F0" />
          <stop offset="60%" stopColor={THIEN} />
          <stop offset="100%" stopColor={THIEN_D} />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 600 * s} rx={560 * s * br} ry={820 * s * br} fill={`url(#cn-hq-${id})`} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <circle cx={0} cy={-1010} r={196} fill="#E8FAFF" opacity={0.28} />
        <circle cx={0} cy={-1010} r={196} fill="none" stroke="#E8C868" strokeWidth={7} />
        <circle cx={0} cy={-1010} r={176} fill="none" stroke={THIEN_L} strokeWidth={3} strokeDasharray="16 12" transform={`rotate(${f * 0.3} 0 -1010)`} />
        {/* váy chàm */}
        <path d={`M-150 -420 Q-210 -200 ${-236 + sw} 0 Q0 ${30 + sw * 0.4} ${236 + sw} 0 Q210 -200 150 -420Z`} fill="#1B2848" stroke={LINE} strokeWidth={5} />
        {[-26, -56].map((d, i) => <path key={d} d={`M${-230 + sw + i * 8} ${d} Q0 ${d + 28} ${230 + sw - i * 8} ${d}`} stroke={i ? "#E8C868" : THIEN} strokeWidth={i ? 6 : 14} fill="none" strokeDasharray={i ? "18 10" : undefined} />)}
        {/* áo dài thiên thanh, tà xẻ, sóng nước suối thêu ở gấu */}
        <path d={`M-136 -880 Q-186 -560 ${-208 + sw * 0.7} -110 Q-110 -84 -20 -100 L0 -560 L20 -100 Q110 -84 ${208 + sw * 0.7} -110 Q186 -560 136 -880 Q0 -924 -136 -880Z`} fill={R} stroke={LINE} strokeWidth={5} />
        {[0, 1, 2].map((r) => (
          <path key={r} d={`M${-196 + sw * 0.7 + r * 8} ${-140 - r * 34} ${Array.from({ length: 5 }).map((_, i) => `q17 ${-26} 34 0`).join(" ")} M${24} ${-134 - r * 34} ${Array.from({ length: 5 }).map(() => `q17 ${-26} 34 0`).join(" ")}`} stroke={r % 2 ? "#E8C868" : "#EAFBFF"} strokeWidth={5} fill="none" opacity={0.9} />
        ))}
        {/* yếm vai thêu, cổ, cúc bạc */}
        <path d="M-128 -872 Q0 -700 128 -872 Q60 -896 0 -900 Q-60 -896 -128 -872Z" fill="#164F7C" stroke="#E8C868" strokeWidth={6} />
        {[-70, -35, 0, 35, 70].map((d) => <circle key={d} cx={d} cy={-836 + (70 - Math.abs(d)) * 0.55} r={9} fill="#F0D070" stroke={LINE} strokeWidth={2} />)}
        {[0, 1, 2, 3].map((i) => <g key={i}><circle cx={0} cy={-740 + i * 50} r={9} fill={BAC} stroke={LINE} strokeWidth={3} /><path d={`M-26 ${-740 + i * 50} H26`} stroke={BAC} strokeWidth={4} /></g>)}
        {/* đai + xà tích bạc */}
        <rect x={-152} y={-596} width={304} height={52} rx={12} fill="#164F7C" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-132 + i * 31} -570 l12 -14 l12 14 l-12 14Z`} fill="#E8C868" />)}
        <path d={`M86 -544 q${20 + sw} 90 ${8 + sw * 0.6} 180 M106 -544 q${26 + sw} 80 ${20 + sw * 0.6} 150`} stroke={BAC} strokeWidth={7} fill="none" strokeDasharray="3 7" strokeLinecap="round" />
        {/* tay áo rộng */}
        <path d="M-118 -868 Q-250 -800 -300 -690 L-240 -590 Q-170 -640 -96 -740Z" fill={R} stroke={LINE} strokeWidth={5} />
        <path d="M-300 -690 L-240 -590" stroke="#E8C868" strokeWidth={14} />
        <path d="M-268 -648 Q-300 -740 -286 -800" stroke="#F0D6BE" strokeWidth={34} fill="none" strokeLinecap="round" />
        {!khongMoi && moi(-284, -826, -12, 0)}
        {pose === "chi" ? (
          <g>
            <path d="M118 -868 Q250 -850 350 -770 L320 -660 Q210 -690 96 -740Z" fill={R} stroke={LINE} strokeWidth={5} />
            <path d="M350 -770 L320 -660" stroke="#E8C868" strokeWidth={14} />
            <path d="M336 -716 L400 -690" stroke="#F0D6BE" strokeWidth={34} strokeLinecap="round" />
            {!khongMoi && moi(420, -684, 62, 3)}
          </g>
        ) : (
          <g>
            <path d="M118 -868 Q250 -800 300 -690 L240 -590 Q170 -640 96 -740Z" fill={R} stroke={LINE} strokeWidth={5} />
            <path d="M300 -690 L240 -590" stroke="#E8C868" strokeWidth={14} />
            <path d="M268 -648 Q300 -740 286 -800" stroke="#F0D6BE" strokeWidth={34} fill="none" strokeLinecap="round" />
            {!khongMoi && moi(284, -826, 12, 3)}
          </g>
        )}
        {/* cổ, kiềng bạc */}
        <rect x={-25} y={-944} width={50} height={60} fill="#E6C8AE" stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${-62 - i * 14} ${-896 + i * 4} Q0 ${-842 + i * 26} ${62 + i * 14} ${-896 + i * 4}`} stroke={BAC} strokeWidth={10} fill="none" strokeLinecap="round" />)}
        {/* mặt: người đàn bà ngoài ba mươi, nghiêm mà hiền */}
        <path d="M-72 -1030 Q-76 -930 0 -908 Q76 -930 72 -1030 Q60 -1092 0 -1094 Q-60 -1092 -72 -1030Z" fill="#F4DCC6" stroke={LINE} strokeWidth={5} />
        <path d="M-50 -1010 Q-32 -1026 -12 -1010 Q-32 -1000 -50 -1010Z M12 -1010 Q32 -1026 50 -1010 Q32 -1000 12 -1010Z" fill="#fff" stroke="#2A2020" strokeWidth={3} />
        <circle cx={-30} cy={-1012} r={8} fill="#1F1A24" /><circle cx={32} cy={-1012} r={8} fill="#1F1A24" />
        <circle cx={-27} cy={-1015} r={2.6} fill="#fff" /><circle cx={35} cy={-1015} r={2.6} fill="#fff" />
        <path d="M-56 -1036 Q-34 -1052 -10 -1038 M10 -1038 Q34 -1052 56 -1036" stroke="#2A2020" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M0 -1000 q-8 22 2 28" stroke="#C89A80" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M-19 -950 Q0 -962 19 -950 Q0 -936 -19 -950Z" fill="#B8323A" stroke="#7A1820" strokeWidth={2.5} />
        {/* hoa tai bạc */}
        {[-1, 1].map((d) => <g key={d}><circle cx={d * 78} cy={-980} r={11} fill="none" stroke={BAC} strokeWidth={5} /><path d={`M${d * 78} -968 v26`} stroke={BAC} strokeWidth={5} /></g>)}
        {/* tóc, khăn xanh vấn củ ấu: hai chóp nhọn hai bên */}
        <path d="M-78 -1030 Q-82 -1104 0 -1110 Q82 -1104 78 -1030 Q46 -1074 0 -1072 Q-46 -1074 -78 -1030Z" fill="#17121A" />
        <path d="M-92 -1066 Q0 -1124 92 -1066 L128 -1128 Q60 -1176 0 -1172 Q-60 -1176 -128 -1128Z" fill={THIEN_D} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-108 -1096 Q0 -1148 108 -1096 M-118 -1114 Q0 -1162 118 -1114" stroke={THIEN_L} strokeWidth={5} fill="none" />
        <circle cx={0} cy={-1136} r={13} fill="#E8C868" stroke={LINE} strokeWidth={3} />
      </g>
    </g>
  );
};

/* ---------- NGƯỠNG CỬA ---------- tấm gỗ lim dựng từ chân cửa (y0) cao h */
const Nguong: React.FC<{ h: number; y0?: number; x0?: number; x1?: number; sang?: boolean }> = ({ h, y0 = 1490, x0 = 236, x1 = 844, sang }) => {
  const n = Math.max(1, Math.round(h / 90));
  return (
    <g>
      {h > 60 && <rect x={x0 - 14} y={y0 - h - 16} width={x1 - x0 + 28} height={h + 30} fill={THIEN} opacity={0.35} rx={10} />}
      <rect x={x0} y={y0 - h} width={x1 - x0} height={h + 6} fill="#5A3018" stroke={LINE} strokeWidth={7} />
      <rect x={x0 + 8} y={y0 - h + 6} width={x1 - x0 - 16} height={Math.min(16, h * 0.3)} fill="#A8693A" />
      {Array.from({ length: n }).map((_, i) => (
        <path key={i} d={`M${x0 + 20} ${y0 - h + 40 + i * 90} Q${(x0 + x1) / 2} ${y0 - h + 22 + i * 90 + (i % 2) * 34} ${x1 - 20} ${y0 - h + 44 + i * 90}`} stroke="#3C1E0E" strokeWidth={5} fill="none" opacity={h > 50 ? 0.8 : 0} />
      ))}
      {h > 60 && <path d={`M${x0} ${y0 - h} H${x1}`} stroke={THIEN_L} strokeWidth={8} opacity={0.9} />}
      {sang && <path d={`M${x0} ${y0} H${x1}`} stroke={THIEN_L} strokeWidth={6} opacity={0.8} />}
    </g>
  );
};
const CAO: Record<string, number> = { lun: 8, gang: 46, goi: 190, bung: 330, nguc: 470, tuong: 900 };

/* ngoài sân nhìn qua khung cửa */
const NgoaiCua: React.FC<{ day?: boolean; xanh?: boolean; sang?: boolean }> = ({ day, xanh, sang }) => (
  <g>
    <rect x={230} y={420} width={620} height={1080} fill={day ? "#BFDCE6" : sang ? "#8AA4B8" : "#0D1830"} />
    {!day && !sang && Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={250 + ((i * 83) % 580)} cy={450 + ((i * 47) % 330)} r={2.5} fill="#DCE8F4" opacity={0.8} />)}
    <path d="M230 1010 Q380 900 540 960 Q700 890 850 990 V1180 H230Z" fill={day ? "#7FA68A" : sang ? "#5A7A78" : "#13233A"} />
    {/* trụ cổng + cây cau */}
    {[330, 750].map((x) => (
      <g key={x}>
        <rect x={x - 26} y={880} width={52} height={330} fill={day ? "#E4D8BE" : sang ? "#A8A498" : "#2A3448"} stroke={LINE} strokeWidth={4} />
        <path d={`M${x - 38} 884 L${x} 820 L${x + 38} 884Z`} fill={day ? "#B8543A" : "#3A2A34"} stroke={LINE} strokeWidth={4} />
      </g>
    ))}
    <path d="M460 1200 Q452 980 462 760" stroke={day ? "#8A7A5A" : "#1A2230"} strokeWidth={18} fill="none" />
    {[-70, -35, 5, 40, 75].map((a) => <path key={a} d={`M462 762 q${a * 1.1} ${-60 + Math.abs(a) * 0.4} ${a * 1.8} ${Math.abs(a) * 0.9 - 10}`} stroke={day ? "#4E7A3E" : "#16263A"} strokeWidth={15} fill="none" strokeLinecap="round" />)}
    <path d="M230 1190 H850 V1500 H230Z" fill={day ? "#C48468" : sang ? "#8A6A60" : "#2C2834"} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M230 ${1230 + i * 58} H850`} stroke="#00000038" strokeWidth={4} />)}
    {xanh && (
      <g>
        <rect x={230} y={420} width={620} height={1080} fill={THIEN} opacity={0.3} />
        <Quang x={540} y={1040} rx={420} ry={640} o={0.6} id="cua" />
      </g>
    )}
  </g>
);

/* ---------- TỪ ĐƯỜNG, từ trong nhìn ra cửa chính ----------
 * Khung cửa x 236..844, chân cửa y=1490. Người đứng ngay ngưỡng x≈0.5 y≈1500 size 640; người phía trong y≈1800–1880 size 560–620.
 * gang/goi/bung/nguc/tuong/lun: độ cao ngưỡng · moc: mọc dần tới mức ấy · ng: cô Nguyệt đứng bên kia ngưỡng (vẽ sẵn) · tom: thằng Tôm đã sang
 * dong: cửa đóng · he: tự mở dần · then: then tự rút, cối đá lăn · xanh: ánh xanh ngoài cửa · quan: quân ngàn · chau/hien: Chầu sau lưng · long: cửa lồng cửa · ngay/sang/vang */
export const ChauNamTrong: React.FC<{ variant?: string; tang?: number }> = ({ variant = "", tang = 0 }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("ngay");
  const long = has("long");
  const mocKey = Object.keys(CAO).find((k) => has(k));
  const dich = mocKey ? CAO[mocKey] : 46;
  const h = has("moc") ? (mocKey === "lun" ? interpolate(f, [8, 40], [200, 8], cl) : interpolate(f, [6, 22, 34, 60], [46, 46 + (dich - 46) * 0.4, 46 + (dich - 46) * 0.46, dich], cl)) : has("tho") ? 190 + Math.sin(f / 16) * 150 : dich;
  const dong = has("dong") || has("then") || has("he");
  const mo = has("he") ? interpolate(f, [25, 110], [0, 1], cl) : 0;
  const rut = has("then") ? interpolate(f, [30, 90], [0, 1], cl) : has("he") ? 1 : 0;
  const lan = has("then") ? interpolate(f, [80, 170], [0, 1], cl) : 0;
  const wood = day ? "#6E4228" : "#34201A";
  const wood2 = day ? "#8A5838" : "#4A2C1E";
  return (
    <g>
      <rect width={W} height={H} fill={wood} />
      {/* vách ván + bức bàn hai bên */}
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 100} y1={380} x2={i * 100} y2={1490} stroke="#00000055" strokeWidth={4} />)}
      {[[96, 226], [854, 984]].map(([a, b], k) => (
        <g key={k}>
          <rect x={a} y={470} width={b - a} height={1020} fill={wood2} stroke={LINE} strokeWidth={6} />
          <rect x={a + 14} y={500} width={b - a - 28} height={330} fill={has("xanh") || has("quan") || has("chau") ? "#2E7CA0" : day ? "#BFDCE6" : "#101C34"} />
          {has("quan") && <svg x={a + 14} y={500} width={b - a - 28} height={330} viewBox="0 0 102 330"><QuanNgan x={50} y={420} s={0.95} /></svg>}
          {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={a + 24 + i * 21} y1={500} x2={a + 24 + i * 21} y2={830} stroke={wood2} strokeWidth={9} />)}
          <rect x={a + 14} y={870} width={b - a - 28} height={260} fill={wood} stroke="#00000066" strokeWidth={5} />
          <path d={`M${(a + b) / 2} 900 q30 50 0 100 q-30 50 0 100`} stroke="#B8863E" strokeWidth={5} fill="none" opacity={0.6} />
          <rect x={a + 14} y={1160} width={b - a - 28} height={290} fill={wood} stroke="#00000066" strokeWidth={5} />
        </g>
      ))}
      {/* ngoài cửa */}
      {long && tang < 4 ? (
        <svg x={236} y={446} width={608} height={1050} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
          <ChauNamTrong variant={variant} tang={tang + 1} />
          <Nguoi look={AO_THE} x={540 + Math.sin(f / 7 + tang) * 26} y={1800} size={1010} back p="flail" seed={2} />
        </svg>
      ) : (
        <NgoaiCua day={day} sang={has("sang")} xanh={has("xanh") || has("quan") || has("chau") || long} />
      )}
      {has("quan") && (
        <g>
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((i) => <QuanNgan key={`${r}${i}`} x={310 + i * 155 + (r % 2) * 30} y={1210 + r * 120} s={0.72 + r * 0.16} op={0.55 + r * 0.2} />))}
        </g>
      )}
      {(has("chau") || has("hien")) && <ChauNam x={540} y={1500} s={0.83} appear={has("hien")} pose={has("chi") ? "chi" : "dung"} id="tr" />}
      {has("ng") && <Nguoi look={LOOK_NGUYET} x={540} y={1486} size={660} e="determined" />}
      {has("tom") && <Nguoi look={{ hair: "short", hairColor: "#1A1418", shirt: "#E8B84A", pants: "#3A4A6A", child: true }} x={690} y={1488} size={390} e="happy" p="hold" seed={3} flip />}
      {/* cánh cửa đóng */}
      {dong && (
        <g>
          {[0, 1].map((k) => (
            <g key={k} transform={k ? `translate(844 0) scale(${1 - mo * 0.82} 1) translate(-844 0)` : `translate(236 0) scale(${1 - mo * 0.82} 1) translate(-236 0)`}>
              <rect x={236 + k * 304} y={446} width={304} height={1044} fill={k ? "#4E2C1C" : "#553020"} stroke={LINE} strokeWidth={7} />
              <rect x={266 + k * 304} y={490} width={244} height={300} fill="#3A2016" stroke="#B8863E" strokeWidth={4} />
              <path d={`M${290 + k * 304} 640 q50 -90 100 0 t100 0`} stroke="#B8863E" strokeWidth={6} fill="none" />
              <rect x={266 + k * 304} y={830} width={244} height={600} fill="#3A2016" stroke="#00000077" strokeWidth={4} />
              <circle cx={k ? 580 : 500} cy={1090} r={26} fill="none" stroke="#C8A050" strokeWidth={10} />
            </g>
          ))}
          <g transform={`translate(${rut * 460} ${rut * 40}) rotate(${rut * 8} 540 990)`} opacity={has("he") ? 0 : 1}>
            <rect x={300} y={966} width={480} height={48} rx={8} fill="#9A6A3A" stroke={LINE} strokeWidth={6} />
            <path d="M320 984 H760" stroke="#C8925A" strokeWidth={6} />
          </g>
          {[300, 730].map((x) => <rect key={x} x={x} y={950} width={44} height={80} rx={6} fill="#2A1810" stroke={LINE} strokeWidth={4} opacity={has("he") ? 0 : 1} />)}
        </g>
      )}
      {!long && !dong && <Nguong h={h} sang={has("lun")} />}
      {long && <rect x={236} y={1478} width={608} height={20} fill="#5A3018" stroke={LINE} strokeWidth={5} />}
      {dong && <Nguong h={46} />}
      {/* khung cửa */}
      <path d="M220 1496 V430 H860 V1496" fill="none" stroke="#6A3A1E" strokeWidth={30} />
      <path d="M204 1496 V414 H876 V1496" fill="none" stroke={LINE} strokeWidth={5} />
      {/* trần: xà, kẻ, hoành phi */}
      <rect width={W} height={400} fill={day ? "#4A2C1C" : "#1E120E"} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${540 + (i - 4) * 70} 400 L${540 + (i - 4) * 210} -10`} stroke={day ? "#6E4630" : "#38221A"} strokeWidth={20} />)}
      <rect y={372} width={W} height={46} fill="#5A301C" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${20 + i * 92} 396 q22 -18 44 0 q22 18 44 0`} stroke="#B8863E" strokeWidth={4} fill="none" opacity={0.7} />)}
      <HoanhPhi x={540} y={236} w={520} chu="TỪ ĐƯỜNG HỌ VŨ" />
      {/* nền gạch bát */}
      <rect y={1494} width={W} height={430} fill={day ? "#B4674A" : "#4A281E"} />
      {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={540 + (i - 5) * 112} y1={1494} x2={540 + (i - 5) * 250} y2={H} stroke="#00000050" strokeWidth={4} />)}
      {[1540, 1606, 1694, 1806].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#00000050" strokeWidth={4} />)}
      {/* vệt sáng từ cửa đổ vào */}
      {!dong && <path d="M250 1498 L830 1498 L1010 1920 L70 1920Z" fill={has("xanh") || has("quan") || has("chau") || long ? THIEN : day ? "#FFF0C8" : "#6A88B8"} opacity={day ? 0.3 : 0.2} />}
      {has("he") && <path d={`M${540 - 280 * mo} 1498 L${540 + 280 * mo} 1498 L${540 + 460 * mo} 1920 L${540 - 460 * mo} 1920Z`} fill={THIEN} opacity={0.22} />}
      {(has("then") || has("coi")) && (
        <g transform={`translate(${600 + lan * 330} ${1640 - lan * 20}) rotate(${lan * 260})`}>
          <ellipse rx={120} ry={112} fill="#7A766E" stroke={LINE} strokeWidth={7} />
          <ellipse rx={66} ry={60} fill="#4A4742" stroke={LINE} strokeWidth={5} />
          <path d="M-96 -30 q20 -50 60 -62 M60 80 q36 -20 48 -60" stroke="#9A968C" strokeWidth={8} fill="none" />
        </g>
      )}
      {/* cột tiền cảnh + câu đối, đèn lồng */}
      <CotLim x={62} day={day} chu="CÂY CÓ CỘI NGUỒN" />
      <CotLim x={1018} day={day} chu="NƯỚC CÓ NGỌN NGÀNH" />
      {!has("vang") && <DenLong x={178} y={560} s={0.8} />}
      {!has("vang") && <DenLong x={902} y={560} s={0.8} />}
      {!has("vang") && !day && tang === 0 && <Glow x={178} y={570} r={330} k={0.8} />}
      {!has("vang") && !day && tang === 0 && <Glow x={902} y={570} r={330} k={0.8} />}
      {has("vang") && (
        <g>
          <rect width={W} height={H} fill="#050810" opacity={0.42} />
          <Glow x={800} y={1650} r={420} k={0.9} />
          <path d="M770 1730 L830 1730 L820 1680 L780 1680Z" fill="#B88A3E" stroke={LINE} strokeWidth={4} />
          <Lua x={800} y={1690} s={0.35} />
        </g>
      )}
      {has("rung") && <rect width={W} height={H} fill={THIEN_L} opacity={0.1 + Math.abs(Math.sin(f / 5)) * 0.08} />}
    </g>
  );
};

/* ---------- TỪ ĐƯỜNG, nhìn vào ban thờ ----------
 * Ban thờ họ giữa, bàn thờ Mẫu dựng tạm bên trái (x<330), tủ khóa bên phải (x 800..1060). Thầy đồng ngồi x≈0.27 y≈1700 size 540; họ ngồi y≈1820.
 * khan: khăn đỏ tung lên trần · tu: tủ mở, biên lai sáng · gio: gió lùa, ánh xanh, nến rạp · tat: chỉ ánh xanh, lặng */
export const ChauNamBan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const gio = has("gio");
  const nen = (x: number, y: number, s = 0.3) => (
    <g key={`${x}-${y}`}>
      <rect x={x - 9} y={y - 70} width={18} height={70} fill="#E8D8B8" stroke={LINE} strokeWidth={3} />
      <g transform={gio ? `rotate(${38 + Math.sin(f / 3 + x) * 12} ${x} ${y - 70})` : undefined}><Lua x={x} y={y - 68} s={s} k={x} /></g>
    </g>
  );
  const kt = ((f % 64) / 64);
  return (
    <g>
      <rect width={W} height={H} fill="#2C1A16" />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 80} y1={300} x2={i * 80} y2={1500} stroke="#00000055" strokeWidth={4} />)}
      {/* y môn đỏ */}
      <path d="M200 420 H880 V1240 H200Z" fill="#160C0C" />
      {/* ba tầng ban thờ */}
      <rect x={250} y={720} width={580} height={70} fill="#8A2018" stroke="#C89A3A" strokeWidth={6} />
      <rect x={220} y={900} width={640} height={80} fill="#8A2018" stroke="#C89A3A" strokeWidth={6} />
      <rect x={190} y={1100} width={600} height={400} fill="#6A1812" stroke="#C89A3A" strokeWidth={8} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${230 + i * 190} 1200 q80 -60 160 0 q-80 60 -160 0 M${310 + i * 190} 1300 v140`} stroke="#C89A3A" strokeWidth={6} fill="none" />)}
      {/* ngai, bài vị */}
      <path d="M460 720 V520 Q540 450 620 520 V720Z" fill="#A8341E" stroke="#E8C060" strokeWidth={7} />
      <rect x={502} y={550} width={76} height={160} rx={10} fill="#E8C060" stroke={LINE} strokeWidth={4} />
      <text x={540} y={620} textAnchor="middle" fontSize={26} fontWeight={800} fontFamily={F} fill="#7A1A14">THỦY</text>
      <text x={540} y={660} textAnchor="middle" fontSize={26} fontWeight={800} fontFamily={F} fill="#7A1A14">TỔ</text>
      {/* ảnh thờ chú Hải bên phải tầng hai */}
      <g transform="translate(730 790)">
        <rect x={-62} y={-40} width={124} height={150} fill="#1A1210" stroke="#C8A050" strokeWidth={7} />
        <ChanDung x={-50} y={-28} w={100} h={126} />
        <path d="M-66 -44 L-34 -44 L-66 -6Z M66 -44 L34 -44 L66 -6Z" fill="#17121A" />
      </g>
      {/* bát hương, lộc bình, hoa, quả */}
      <path d="M470 900 Q460 830 480 810 H600 Q620 830 610 900Z" fill="#3A68A0" stroke={LINE} strokeWidth={5} />
      {[-30, -10, 12, 30].map((d, i) => <g key={i}><line x1={540 + d * 0.6} y1={812} x2={540 + d} y2={716} stroke="#B8322C" strokeWidth={5} /><circle cx={540 + d} cy={714} r={5} fill="#FFB040" /></g>)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${530 + i * 12} 700 q${Math.sin(f / 20 + i) * 30 + (gio ? 90 : 0)} -90 ${gio ? 170 : Math.sin(f / 26 + i) * 20} -190`} stroke="#E8E4DC" strokeWidth={7} fill="none" opacity={0.22} />)}
      {[290, 400].map((x, k) => <g key={x}><path d={`M${x - 24} 900 Q${x - 40} 850 ${x - 14} 810 H${x + 14} Q${x + 40} 850 ${x + 24} 900Z`} fill="#E8EEF0" stroke={LINE} strokeWidth={4} />{[-26, 0, 26].map((d) => <circle key={d} cx={x + d} cy={790 - Math.abs(d) * -0.3} r={18} fill={k ? "#E8A0B4" : "#F4D060"} stroke={LINE} strokeWidth={3} />)}</g>)}
      {[330, 420, 510].map((x, i) => <circle key={x} cx={x + 60} cy={1078 - (i % 2) * 8} r={26} fill={["#D8542A", "#E8B83A", "#6A9A3A"][i]} stroke={LINE} strokeWidth={4} />)}
      <path d="M560 1100 L680 1100 L664 1060 L576 1060Z" fill="#C8A050" stroke={LINE} strokeWidth={4} />
      {nen(250, 900)}{nen(850, 900)}{nen(230, 1100, 0.36)}{nen(760, 1100, 0.36)}
      {/* y môn rủ */}
      <path d={`M190 400 H890 V470 Q${800} 560 ${720} 478 Q${630} 566 540 478 Q450 566 360 478 Q280 560 190 470Z`} fill="#B02A1C" stroke="#E8C060" strokeWidth={7} transform={gio ? `skewX(${Math.sin(f / 5) * 4})` : undefined} />
      {[210, 866].map((x) => <path key={x} d={`M${x - 20} 440 Q${x + (gio ? Math.sin(f / 5) * 50 : 0)} 800 ${x - 10} 1060 L${x + 26} 1060 Q${x + 40} 800 ${x + 24} 440Z`} fill="#8E2016" stroke={LINE} strokeWidth={4} />)}
      {!has("khan") && <HoanhPhi x={540} y={244} w={600} chu="TỔ ĐỨC LƯU QUANG" />}
      {/* tủ thờ khóa bên phải */}
      <g>
        <rect x={806} y={980} width={250} height={520} fill="#54301E" stroke={LINE} strokeWidth={7} />
        <rect x={796} y={960} width={270} height={30} fill="#6E4028" stroke={LINE} strokeWidth={5} />
        {has("tu") ? (
          <g>
            <rect x={826} y={1010} width={210} height={460} fill="#120A08" />
            <rect x={836} y={1190} width={190} height={10} fill="#6E4028" />
            {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={856 + (i % 3) * 3} y={1178 - i * 10} width={140} height={9} fill={i % 2 ? "#F4ECD4" : "#E4D8B8"} stroke="#A89870" strokeWidth={1.5} />)}
            <path d="M826 1010 L770 1040 L770 1500 L826 1470Z M1036 1010 L1078 1040 L1078 1500 L1036 1470Z" fill="#6E4028" stroke={LINE} strokeWidth={5} />
            <Quang x={930} y={1130} rx={300} ry={290} o={0.75 + Math.sin(f / 10) * 0.12} id="tu" />
            <g transform={`translate(880 ${interpolate(f, [0, 12, 16, 20], [1250, 1540, 1528, 1540], cl)})`}><rect x={-24} y={-14} width={48} height={40} rx={6} fill="#C8A050" stroke={LINE} strokeWidth={4} /><path d="M-14 -14 V-34 Q0 -52 14 -34" stroke="#A8A8A8" strokeWidth={8} fill="none" /></g>
          </g>
        ) : (
          <g>
            {[826, 936].map((x) => <g key={x}><rect x={x} y={1010} width={100} height={460} fill="#6E4028" stroke={LINE} strokeWidth={4} /><path d={`M${x + 50} 1060 q34 60 0 120 q-34 60 0 120`} stroke="#B8863E" strokeWidth={5} fill="none" /></g>)}
            <rect x={908} y={1230} width={48} height={42} rx={6} fill="#C8A050" stroke={LINE} strokeWidth={4} /><path d="M918 1230 V1208 Q932 1190 946 1208 V1230" stroke="#A8A8A8" strokeWidth={8} fill="none" /><circle cx={932} cy={1250} r={6} fill="#2A1A10" />
          </g>
        )}
      </g>
      {/* bàn thờ Mẫu dựng tạm, bên trái */}
      <g>
        <path d="M20 800 Q160 690 310 800 V1180 H20Z" fill="#C83A2C" stroke="#E8C060" strokeWidth={7} />
        <path d="M56 1180 V880 Q165 800 274 880 V1180Z" fill="#4A0E12" />
        {[["#C0392B", 165, 0], ["#2E8A50", 100, 30], ["#EDEFF0", 230, 30]].map(([c, x, d]) => (
          <g key={String(x)}><path d={`M${Number(x) - 34} 1180 Q${Number(x) - 36} ${1010 + Number(d)} ${x} ${980 + Number(d)} Q${Number(x) + 36} ${1010 + Number(d)} ${Number(x) + 34} 1180Z`} fill={String(c)} stroke="#E8C060" strokeWidth={4} /></g>
        ))}
        <rect x={0} y={1180} width={336} height={320} fill="#B02A1C" stroke={LINE} strokeWidth={6} />
        <path d="M0 1210 H336" stroke="#E8C060" strokeWidth={10} strokeDasharray="20 12" />
        {[60, 160, 260].map((x, i) => <g key={x}><path d={`M${x - 34} 1180 H${x + 34} L${x + 20} 1150 H${x - 20}Z`} fill="#C8A050" stroke={LINE} strokeWidth={4} /><circle cx={x - 12} cy={1136} r={18} fill={["#E8B83A", "#E87A9A", "#E8B83A"][i]} stroke={LINE} strokeWidth={3} /><circle cx={x + 14} cy={1138} r={18} fill={["#E87A9A", "#E8B83A", "#E87A9A"][i]} stroke={LINE} strokeWidth={3} /></g>)}
        {nen(20, 1180, 0.32)}{nen(316, 1180, 0.32)}
      </g>
      {/* trần + đèn */}
      <rect width={W} height={236} fill="#1C100C" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${i * 160 - 20} 236 L${i * 190 - 120} 0`} stroke="#38221A" strokeWidth={22} />)}
      <rect y={214} width={W} height={34} fill="#5A301C" stroke={LINE} strokeWidth={5} />
      {/* nền, chiếu */}
      <rect y={1500} width={W} height={420} fill="#47261C" />
      {[1550, 1624, 1724, 1850].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#00000055" strokeWidth={4} />)}
      <path d="M70 1560 H1010 L1090 1920 H-10Z" fill="#B8904E" stroke="#8A6630" strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${100 + i * 78} 1562 L${40 + i * 92} 1920`} stroke="#9A743C" strokeWidth={4} />)}
      <path d="M110 1590 H970 L1030 1880 H50Z" fill="none" stroke="#B8382A" strokeWidth={9} />
      {has("khan") && (
        <g transform={`translate(${300 + kt * 120} ${1180 - Math.sin(kt * Math.PI) * 560}) rotate(${kt * 160 - 40})`}>
          <path d={`M-150 -90 Q-60 ${-150 + Math.sin(f / 3) * 40} 40 -96 Q120 -60 160 ${-110 + Math.sin(f / 4) * 30} L150 100 Q60 ${60 + Math.sin(f / 3) * 40} -20 110 Q-100 130 -160 90Z`} fill="#D8281E" stroke={LINE} strokeWidth={6} />
          <path d="M-130 70 Q-60 110 -10 88 Q70 50 136 78" stroke="#F0C850" strokeWidth={10} fill="none" />
          <path d="M-100 -60 q30 60 -10 120 M0 -80 q30 60 0 150 M90 -70 q20 70 0 130" stroke="#9A140E" strokeWidth={6} fill="none" />
        </g>
      )}
      <Glow x={165} y={1080} r={460} k={0.7} />
      <Glow x={560} y={900} r={560} k={0.7} />
      {gio && (
        <g>
          <rect width={W} height={H} fill={THIEN} opacity={0.16 + Math.sin(f / 6) * 0.03} />
          {Array.from({ length: 10 }).map((_, i) => { const t = ((f * 3 + i * 37) % 130) / 130; return <path key={i} d={`M${-200 + t * 1300} ${480 + i * 120} q120 -34 260 0`} stroke="#DFF6FF" strokeWidth={6} fill="none" opacity={0.5 * (1 - t)} strokeLinecap="round" />; })}
        </g>
      )}
      {has("tat") && <rect width={W} height={H} fill="#081624" opacity={0.36} />}
    </g>
  );
};
export const LOOK_HAI: CharacterLook = { hair: "short", hairColor: "#1A1418", skin: "#D8AC86", shirt: "#3E6A8A", pants: "#2A2A30" };

/* ---------- SÂN TỪ ĐƯỜNG (nhìn mặt tiền) ----------
 * Thềm ba bậc chân y≈1330; người đứng sân y≈1720–1840 size 580–640; trên thềm x≈0.5 y≈1300 size 420.
 * hoi: cờ hội, mâm bát (ngày giỗ) · dem · mo: cửa mở · sang: sớm mai · coi: cối đá giữa sân */
export const ChauNamSan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const sang = has("sang");
  const id = `cn-san-${dem ? "d" : sang ? "s" : "n"}`;
  const c = (n: string, d: string, s = n) => (dem ? d : sang ? s : n);
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c("#7FC0DE", "#081226", "#A8B8D0")} /><stop offset="100%" stopColor={c("#EAF4E8", "#223654", "#F4D8B8")} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
      {dem && Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={(i * 137) % W} cy={(i * 59) % 480} r={2.6} fill="#E4ECF8" opacity={0.5 + Math.abs(Math.sin(f / 20 + i)) * 0.5} />)}
      {!dem && [0, 1].map((i) => <ellipse key={i} cx={((i * 560 + f * 0.5) % 1400) - 100} cy={240 + i * 120} rx={190} ry={40} fill="#fff" opacity={0.6} />)}
      {/* núi xa Huyền Đinh */}
      <path d="M0 760 Q160 560 330 690 Q520 520 700 680 Q880 560 1080 700 V900 H0Z" fill={c("#8AB0A8", "#14233C", "#A0A8B4")} />
      {/* cau hai bên */}
      {[60, 1016].map((x, k) => (
        <g key={x}>
          <path d={`M${x} 1330 Q${x + 8} 900 ${x - 4} 420`} stroke={c("#9A8A6A", "#1C2430")} strokeWidth={30} fill="none" />
          {[-90, -55, -20, 20, 55, 90].map((a) => <path key={a} d={`M${x - 4} 424 q${a} ${-90 + Math.abs(a) * 0.5 + Math.sin(f / 22 + a + k) * 8} ${a * 1.9} ${Math.abs(a) * 0.9}`} stroke={c("#4E8A42", "#14283A")} strokeWidth={24} fill="none" strokeLinecap="round" />)}
        </g>
      ))}
      {/* thân nhà */}
      <rect x={90} y={820} width={900} height={420} fill={c("#7A4A2E", "#2E1C18", "#6A4230")} stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((k) => {
        const x = 120 + k * 172; const giua = k === 2; const mo = has("mo") && giua;
        return (
          <g key={k}>
            <rect x={x} y={850} width={152} height={380} fill={mo ? (has("toi") ? "#05070E" : dem ? "#3A88A8" : "#2A1810") : c("#8E5A38", "#3C241C", "#7A4C36")} stroke={LINE} strokeWidth={5} />
            {!mo && <g><line x1={x + 76} y1={850} x2={x + 76} y2={1230} stroke={LINE} strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={x + 14 + i * 25} y1={862} x2={x + 14 + i * 25} y2={960} stroke={c("#5A341E", "#1C100C")} strokeWidth={8} />)}<rect x={x + 10} y={980} width={56} height={230} fill="none" stroke="#B8863E" strokeWidth={3} opacity={0.6} /><rect x={x + 86} y={980} width={56} height={230} fill="none" stroke="#B8863E" strokeWidth={3} opacity={0.6} /></g>}
            {mo && <path d={`M${x} 850 l-34 20 v370 l34 -10Z M${x + 152} 850 l34 20 v370 l-34 -10Z`} fill={c("#8E5A38", "#4A2C20")} stroke={LINE} strokeWidth={5} />}
          </g>
        );
      })}
      {/* mái ngói mũi, đầu đao */}
      <path d="M10 850 Q70 800 110 560 H970 Q1010 800 1070 850 Q1000 836 940 820 H140 Q80 836 10 850Z" fill={c("#A84E34", "#34222A", "#8E5448")} stroke={LINE} strokeWidth={7} />
      {Array.from({ length: 5 }).map((_, r) => <path key={r} d={`M${110 - r * 12} ${610 + r * 46} ${Array.from({ length: 22 }).map(() => `q${(860 + r * 24) / 44} 20 ${(860 + r * 24) / 22} 0`).join(" ")}`} stroke={c("#7A3220", "#1E141A")} strokeWidth={5} fill="none" />)}
      <path d="M90 568 Q110 520 70 490 M990 568 Q970 520 1010 490" stroke={LINE} strokeWidth={12} fill="none" />
      <rect x={96} y={536} width={888} height={34} rx={10} fill={c("#C8A078", "#4A3A3C")} stroke={LINE} strokeWidth={5} />
      <circle cx={540} cy={500} r={40} fill={c("#E8C060", "#6A5A40")} stroke={LINE} strokeWidth={5} />
      {[-1, 1].map((d) => <path key={d} d={`M${540 + d * 60} 530 q${d * 60} -50 ${d * 120} -10 q${d * 50} 30 ${d * 110} 0`} stroke={c("#E8C060", "#6A5A40")} strokeWidth={14} fill="none" strokeLinecap="round" />)}
      <rect x={340} y={770} width={400} height={76} rx={6} fill="#7A1A14" stroke="#C89A3A" strokeWidth={6} />
      <text x={540} y={824} textAnchor="middle" fontSize={40} fontWeight={900} fontFamily={F} fill="#F4D070" textLength={340} lengthAdjust="spacingAndGlyphs">TỪ ĐƯỜNG HỌ VŨ</text>
      {/* cột hiên */}
      {[104, 366, 714, 976].map((x) => <g key={x}><rect x={x - 22} y={846} width={44} height={392} fill={c("#6A3420", "#26140F")} stroke={LINE} strokeWidth={5} /><rect x={x - 32} y={1226} width={64} height={22} fill={c("#B4AEA0", "#4A4A50")} stroke={LINE} strokeWidth={4} /></g>)}
      {dem && [240, 840].map((x) => <g key={x}><DenLong x={x} y={930} s={0.6} /><Glow x={x} y={936} r={260} k={0.9} /></g>)}
      {/* thềm đá */}
      {[0, 1, 2].map((i) => <rect key={i} x={60 - i * 24} y={1244 + i * 34} width={960 + i * 48} height={36} fill={c(["#C4BEB0", "#B4AEA0", "#A49E90"][i], ["#4E5058", "#44464E", "#3A3C44"][i])} stroke={LINE} strokeWidth={5} />)}
      {/* sân gạch */}
      <rect y={1346} width={W} height={580} fill={c("#C4785A", "#2E2A34", "#A87868")} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={540 + (i - 5.5) * 110} y1={1346} x2={540 + (i - 5.5) * 240} y2={H} stroke="#00000030" strokeWidth={4} />)}
      {[1390, 1450, 1530, 1640, 1780].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#00000030" strokeWidth={4} />)}
      {/* lư hương đá */}
      <g transform="translate(540 1430)"><path d="M-80 0 Q-90 -60 -70 -80 H70 Q90 -60 80 0Z" fill={c("#8A887E", "#3C3E48")} stroke={LINE} strokeWidth={5} /><path d="M-60 0 L-76 50 M60 0 L76 50" stroke={LINE} strokeWidth={18} />{[-20, 0, 20].map((d) => <line key={d} x1={d} y1={-80} x2={d * 1.2} y2={-150} stroke="#B8322C" strokeWidth={6} />)}{[0, 1].map((i) => <path key={i} d={`M${i * 14} -150 q${Math.sin(f / 18 + i) * 30} -80 ${Math.sin(f / 24 + i) * 24} -170`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.3} />)}</g>
      {has("hoi") && (
        <g>
          {[52, 1028].map((x, k) => (
            <g key={x}>
              <line x1={x} y1={1500} x2={x} y2={640} stroke="#8A6A3A" strokeWidth={12} />
              {["#3E8A4A", "#E8C040", "#E8E8E0", "#3A6AA8", "#C8322A"].map((co, i) => { const z = 210 - i * 40; const dx = k ? -1 : 1; return <path key={i} d={`M${x} ${660 + i * 18} q${dx * z * 0.5} ${-16 + Math.sin(f / 9) * 12} ${dx * z} ${10 + Math.sin(f / 9 + 1) * 10} V${660 + i * 18 + z * 0.9} q${-dx * z * 0.5} ${18} ${-dx * z} 0Z`} fill={co} stroke={LINE} strokeWidth={3} />; })}
            </g>
          ))}
        </g>
      )}
      {has("coi") && <g transform="translate(560 1640)"><ellipse rx={150} ry={118} fill="#8A867C" stroke={LINE} strokeWidth={7} /><ellipse cy={-30} rx={96} ry={54} fill="#4E4B46" stroke={LINE} strokeWidth={5} /></g>}
    </g>
  );
};

/* ---------- THỀM TỪ ĐƯỜNG, đêm, nhìn gần hai cánh cửa từ ngoài ----------
 * Người đứng thềm y≈1640 size 640 (back). bui: bụi bật lên như có vật nặng đặt xuống, không thấy gì · gui: cái gùi đặt trên thềm · he: cửa hé ánh xanh */
export const ChauNamThem: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const m = has("he") ? interpolate(f, [20, 90], [0.1, 0.62], cl) : has("mo") ? 0.8 : 0;
  const b = has("bui") ? interpolate(f, [14, 60], [0, 1], cl) : 0;
  return (
    <g>
      <rect width={W} height={H} fill="#1A1218" />
      <rect x={0} y={0} width={W} height={260} fill="#120C10" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 116 - 20} y={150} width={50} height={110} fill="#3A241C" stroke={LINE} strokeWidth={4} />)}
      <rect y={250} width={W} height={60} fill="#4A2A1E" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={i * 108} y1={310} x2={i * 108} y2={1420} stroke="#00000066" strokeWidth={5} />)}
      {/* trong nhà */}
      <rect x={220} y={380} width={640} height={1040} fill="#1F5E80" />
      <Quang x={540} y={900} rx={420} ry={640} o={0.9} id="them" />
      <path d="M470 1420 V900 H610 V1420Z" fill="#7A1A14" opacity={0.6} />
      {/* hai cánh */}
      {[0, 1].map((k) => (
        <g key={k} transform={k ? `translate(860 0) scale(${1 - m} 1) translate(-860 0)` : `translate(220 0) scale(${1 - m} 1) translate(-220 0)`}>
          <rect x={220 + k * 320} y={380} width={320} height={1040} fill={k ? "#4A2A1E" : "#523022"} stroke={LINE} strokeWidth={8} />
          <rect x={250 + k * 320} y={420} width={260} height={280} fill="#341C14" stroke="#B8863E" strokeWidth={5} />
          <path d={`M${276 + k * 320} 600 q52 -110 104 0 t104 0`} stroke="#B8863E" strokeWidth={7} fill="none" />
          <rect x={250 + k * 320} y={740} width={260} height={620} fill="#341C14" stroke="#00000088" strokeWidth={5} />
          <circle cx={k ? 582 : 498} cy={930} r={30} fill="none" stroke="#C8A050" strokeWidth={11} />
        </g>
      ))}
      <path d="M204 1424 V364 H876 V1424" fill="none" stroke="#6A3A1E" strokeWidth={30} />
      <rect x={190} y={1386} width={700} height={48} fill="#5A3018" stroke={LINE} strokeWidth={6} />
      {/* thềm */}
      <rect y={1430} width={W} height={150} fill="#5A5C64" stroke={LINE} strokeWidth={6} />
      <rect y={1580} width={W} height={90} fill="#44464E" stroke={LINE} strokeWidth={6} />
      <rect y={1670} width={W} height={250} fill="#2A2832" />
      <path d="M100 1450 q60 20 140 6 M700 1500 q90 24 200 4 M300 1610 q80 14 160 0" stroke="#3A3C44" strokeWidth={6} fill="none" />
      <CotLim x={50} y1={1440} w={96} />
      <CotLim x={1030} y1={1440} w={96} />
      <DenLong x={150} y={560} s={0.75} />
      <Glow x={150} y={570} r={360} k={0.7} />
      {m > 0 && <path d={`M${540 - 320 * m} 1430 H${540 + 320 * m} L${540 + 480 * m} 1920 H${540 - 480 * m}Z`} fill={THIEN} opacity={0.28} />}
      {has("gui") && (
        <g transform="translate(250 1560) scale(2.1)">
          <path d="M-50 -110 H50 L38 0 H-38Z" fill="#B88A4A" stroke={LINE} strokeWidth={3} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-48 + i * 2} ${-90 + i * 24} H${48 - i * 2}`} stroke="#8A6230" strokeWidth={5} />)}
          <ellipse cx={0} cy={-110} rx={50} ry={10} fill="#8A6230" stroke={LINE} strokeWidth={3} />
          <path d="M-34 -112 Q-10 -140 12 -126 Q34 -134 36 -112Z" fill="#7A8A9A" stroke={LINE} strokeWidth={2.5} />
        </g>
      )}
      {has("bui") && (
        <g>
          <ellipse cx={540} cy={1540} rx={150} ry={26} fill="#000" opacity={0.45 * b} />
          {b > 0 && Array.from({ length: 16 }).map((_, i) => { const d = i < 8 ? -1 : 1; return <circle key={i} cx={540 + d * (120 + b * (40 + (i % 8) * 34))} cy={1535 - Math.sin(b * Math.PI) * (20 + (i % 4) * 26)} r={14 + (i % 3) * 8 + b * 16} fill="#C8C0B4" opacity={0.5 * (1 - b)} />; })}
          {[0, 1, 2].map((i) => <path key={i} d={`M${540 - 130 - i * 34} ${1560 + i * 8} q-30 14 -70 8 M${540 + 130 + i * 34} ${1560 + i * 8} q30 14 70 8`} stroke="#9AA0AA" strokeWidth={5} fill="none" opacity={b > 0.05 ? 1 - b * 0.6 : 0} />)}
        </g>
      )}
    </g>
  );
};

/* chồng bát: (x,y)=đáy */
const ChongBat: React.FC<{ x: number; y: number; n: number; s?: number }> = ({ x, y, n, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => (
      <g key={i} transform={`translate(${Math.sin(i * 1.7) * 7} ${-i * 25})`}>
        <path d="M-62 -34 Q-52 4 -24 8 H24 Q52 4 62 -34Z" fill={i % 3 ? "#F2F0E8" : "#E4ECEE"} stroke={LINE} strokeWidth={3.5} />
        <path d="M-56 -20 Q0 -8 56 -20" stroke="#3A68A0" strokeWidth={4} fill="none" />
      </g>
    ))}
    <ellipse cx={Math.sin((n - 1) * 1.7) * 7} cy={-(n - 1) * 25 - 34} rx={62} ry={12} fill="#DCE4E4" stroke={LINE} strokeWidth={3.5} />
  </g>
);

/* ---------- SÂN GIẾNG SAU BẾP ----------
 * Giếng trái, chậu nước giữa (x≈0.52 y≈1700), chồng bát phải; tường đá ong, cửa bếp x≈0.80. Ngồi bên chậu sit x≈0.36 / 0.68 y≈1720 size 560.
 * dem · vo: chồng bát đổ, mảnh sành · cao: chồng bát cao quá đầu hai bên */
export const ChauNamGieng: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const c = (n: string, d: string) => (dem ? d : n);
  const id = `cn-gieng-${dem ? "d" : "n"}`;
  const t = has("vo") ? interpolate(f, [4, 26], [0, 1], cl) : 0;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c("#A8D4E0", "#0A1428")} /><stop offset="100%" stopColor={c("#F0EBD0", "#22304A")} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
      {/* mái từ đường phía sau */}
      <path d="M-20 560 Q60 500 90 360 H620 Q650 500 740 560Z" fill={c("#A85A42", "#241A26")} stroke={LINE} strokeWidth={5} />
      <rect x={0} y={556} width={700} height={140} fill={c("#8A5A40", "#1C1418")} />
      {dem && [120, 300, 480].map((x) => <rect key={x} x={x} y={590} width={90} height={80} fill="#F0A840" opacity={0.75} />)}
      {/* tường đá ong + bếp */}
      <rect x={0} y={690} width={W} height={680} fill={c("#C88A54", "#3A2A28")} />
      {Array.from({ length: 9 }).map((_, r) => Array.from({ length: 8 }).map((_, i) => <rect key={`${r}${i}`} x={i * 150 - (r % 2) * 75} y={694 + r * 76} width={146} height={72} fill={(i + r) % 3 ? c("#C08048", "#352624") : c("#D09A66", "#43302C")} stroke={c("#9A6234", "#241818")} strokeWidth={4} />))}
      <path d="M610 700 L840 560 L1100 690 V730 H590Z" fill={c("#8A7048", "#2A2420")} stroke={LINE} strokeWidth={6} />
      <rect x={770} y={860} width={230} height={510} fill={dem ? "#5A2E14" : "#2E2018"} stroke={LINE} strokeWidth={8} />
      {dem && <Glow x={885} y={1180} r={300} k={1} />}
      <path d={`M800 1330 Q810 1270 850 1260 H920 Q960 1270 966 1330Z`} fill="#1A1412" />
      <Lua x={880} y={1270} s={dem ? 0.5 : 0.3} />
      {/* giàn mướp */}
      {[0, 1, 2, 3].map((i) => <line key={i} x1={20 + i * 190} y1={700} x2={60 + i * 190} y2={430} stroke={c("#8A7448", "#1E1A18")} strokeWidth={12} />)}
      <path d="M0 470 H700 M0 540 H700" stroke={c("#8A7448", "#1E1A18")} strokeWidth={10} />
      {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${(i * 61) % 700} ${430 + ((i * 37) % 130)} q36 -50 74 0 q-36 52 -74 0Z`} fill={i % 2 ? c("#5A9A44", "#16301E") : c("#7AB85A", "#1C3A26")} transform={`rotate(${Math.sin(f / 24 + i) * 5} ${(i * 61) % 700} 470)`} />)}
      {[120, 330, 560].map((x, i) => <g key={x}><path d={`M${x} 560 q-16 70 0 ${150 + i * 20} q22 -60 8 ${-150 - i * 20}Z`} fill={c("#6AA04A", "#1C3A24")} stroke={LINE} strokeWidth={4} /><circle cx={x + 60} cy={540} r={14} fill="#F4D040" opacity={dem ? 0.4 : 1} /></g>)}
      {/* dây phơi */}
      <path d="M0 800 Q330 850 700 780" stroke={LINE} strokeWidth={4} fill="none" />
      {[90, 220, 380].map((x, i) => <path key={x} d={`M${x} ${816 + i * 3} h100 l${6 + Math.sin(f / 16 + i) * 10} 170 h-104Z`} fill={[c("#6E7F86", "#2A3440"), c("#D8D0BC", "#4A4C58"), c("#B0605A", "#402830")][i]} stroke={LINE} strokeWidth={4} />)}
      {/* nền */}
      <rect y={1366} width={W} height={560} fill={c("#A89A88", "#2C2C36")} />
      {[1420, 1500, 1610, 1760].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#00000028" strokeWidth={5} />)}
      <path d="M380 1640 Q560 1590 820 1650 Q900 1760 680 1810 Q420 1820 360 1730Z" fill={c("#8AA0A8", "#3A4A5E")} opacity={0.6} />
      {/* giếng */}
      <g transform="translate(150 1480)">
        <path d="M-130 0 V-150 Q0 -190 130 -150 V0 Q0 46 -130 0Z" fill={c("#A8A294", "#40424C")} stroke={LINE} strokeWidth={7} />
        <ellipse cx={0} cy={-152} rx={130} ry={34} fill={c("#C4BEB0", "#54565E")} stroke={LINE} strokeWidth={6} />
        <ellipse cx={0} cy={-150} rx={94} ry={22} fill="#0C1418" />
        <path d="M-110 -80 q50 20 90 4 M10 -40 q50 14 100 0" stroke="#00000044" strokeWidth={6} fill="none" />
        <path d="M-100 -150 V-380 M100 -150 V-380 M-120 -374 H120" stroke={c("#7A5A38", "#2A2220")} strokeWidth={18} />
        <line x1={20} y1={-370} x2={20} y2={-210} stroke="#C8B890" strokeWidth={6} />
        <path d="M-10 -210 H50 L42 -150 H-2Z" fill="#6A7078" stroke={LINE} strokeWidth={4} />
      </g>
      {/* chum */}
      <path d="M990 1480 Q940 1380 990 1310 H1090 V1490Z" fill={c("#8A5234", "#34221C")} stroke={LINE} strokeWidth={6} />
      {/* chậu nước */}
      <g transform="translate(560 1720)">
        <path d="M-150 -40 L-118 50 H118 L150 -40Z" fill="#A8B0B6" stroke={LINE} strokeWidth={6} />
        <ellipse cx={0} cy={-40} rx={150} ry={36} fill="#7FA8B8" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-110 + ((i * 47) % 220)} cy={-44 + ((i * 13) % 26) - 10} r={10 + (i % 4) * 4} fill="#F4FAFF" stroke="#B8CCD8" strokeWidth={2} />)}
      </g>
      {has("cao") && <g><ChongBat x={860} y={1660} n={26} s={1.05} /><ChongBat x={980} y={1720} n={20} s={1.1} /><ChongBat x={745} y={1620} n={12} s={0.95} /></g>}
      {!has("cao") && !has("vo") && <g><ChongBat x={880} y={1690} n={12} /><ChongBat x={990} y={1730} n={8} s={1.1} /></g>}
      {has("vo") && (
        <g>
          {Array.from({ length: 22 }).map((_, i) => {
            const a = (i / 22) * Math.PI; const d = (120 + (i % 5) * 70) * t;
            return <path key={i} d="M-34 -18 L10 -30 L38 4 L-6 26Z" fill={i % 3 ? "#F2F0E8" : "#C8DCE8"} stroke={LINE} strokeWidth={3.5} transform={`translate(${760 + Math.cos(a) * d * 1.2} ${1740 - Math.sin(a) * d * 0.8 * (1 - t) + (i % 4) * 34}) rotate(${i * 47 + t * 200}) scale(${0.8 + (i % 3) * 0.3})`} />;
          })}
        </g>
      )}
      {dem && <rect width={W} height={H} fill="#081020" opacity={0.08} />}
    </g>
  );
};

/* ---------- GIAN NHÀ NGANG của cụ bà ---------- ngồi giường sit x≈0.34 y≈1620 size 540; đứng x≈0.72 y≈1760 size 600. Cửa sổ nhìn ra sân giếng, có bóng người rửa bát. */
export const ChauNamNha: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#C9B48E" />
      <rect y={1240} width={W} height={180} fill="#8A9A7A" />
      {/* cửa sổ lớn */}
      <rect x={560} y={560} width={420} height={480} fill="#DCEBE4" stroke="#5A3A22" strokeWidth={24} />
      <rect x={572} y={820} width={396} height={210} fill="#C08A58" />
      <Nguoi look={LOOK_NGUYET} x={770} y={1080} size={300} back p="sit" />
      <ChongBat x={880} y={1010} n={9} s={0.5} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={640 + i * 84} y1={560} x2={640 + i * 84} y2={1040} stroke="#5A3A22" strokeWidth={12} />)}
      {/* giường, màn */}
      <path d="M20 520 H500 V560 H20Z" fill="#6A4428" stroke={LINE} strokeWidth={5} />
      <path d={`M40 560 Q${80 + Math.sin(f / 30) * 10} 900 50 1330 H150 Q110 900 180 560Z M480 560 Q440 900 474 1330 H404 Q430 900 380 560Z`} fill="#EEF2EC" opacity={0.85} stroke="#A8B0A8" strokeWidth={4} />
      <rect x={10} y={1320} width={560} height={70} fill="#C8A060" stroke={LINE} strokeWidth={6} />
      <rect x={10} y={1390} width={560} height={110} fill="#6A4428" stroke={LINE} strokeWidth={6} />
      <rect x={36} y={1270} width={150} height={60} rx={24} fill="#B85A5A" stroke={LINE} strokeWidth={5} />
      {/* ảnh, lịch, quạt */}
      <g transform="translate(280 700)"><rect x={-80} y={-70} width={160} height={120} fill="#F4ECD8" stroke="#6A4428" strokeWidth={10} /><circle cx={-28} cy={-14} r={24} fill="#8A6A5A" /><circle cx={30} cy={-14} r={24} fill="#A88A78" /><path d="M-64 46 Q-28 4 4 46 M0 46 Q30 4 64 46" fill="#5A6A7A" /></g>
      <g transform="translate(466 400)"><rect x={-60} y={-70} width={120} height={160} fill="#fff" stroke={LINE} strokeWidth={4} /><rect x={-60} y={-70} width={120} height={40} fill="#C8322A" /><text x={0} y={50} textAnchor="middle" fontSize={72} fontWeight={900} fontFamily={F} fill="#2B2233">12</text></g>
      {/* bàn thuốc, phích */}
      <rect y={1500} width={W} height={420} fill="#A8674A" />
      {[1560, 1640, 1750].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#00000030" strokeWidth={5} />)}
      <rect x={900} y={1240} width={190} height={26} fill="#7A4E2E" stroke={LINE} strokeWidth={5} /><path d="M920 1266 V1520 M1070 1266 V1520" stroke="#7A4E2E" strokeWidth={20} />
      <path d="M930 1240 V1130 Q960 1090 990 1130 V1240Z" fill="#C8403A" stroke={LINE} strokeWidth={5} /><rect x={944} y={1090} width={32} height={26} fill="#E8E0D0" stroke={LINE} strokeWidth={4} />
      <rect x={1010} y={1190} width={50} height={50} fill="#E8F0F0" stroke={LINE} strokeWidth={4} />
      <path d="M570 1040 L980 1040 L860 1500 L300 1500Z" fill="#FFF4C8" opacity={0.2} />
    </g>
  );
};

/* ---------- GÓC VƯỜN chập tối, đống lửa nhỏ ---------- người đứng x≈0.40 y≈1720 size 640 (back) ; lửa x≈0.66 y≈1700 */
export const ChauNamVuon: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="cn-vuon" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#27304E" /><stop offset="70%" stopColor="#B8604A" /><stop offset="100%" stopColor="#E8A060" /></linearGradient></defs>
      <rect width={W} height={1200} fill="url(#cn-vuon)" />
      <path d="M0 820 Q60 760 80 620 H560 Q590 760 660 820Z" fill="#1E1620" /><rect x={40} y={816} width={580} height={220} fill="#1A1218" />
      {[110, 260, 410].map((x) => <rect key={x} x={x} y={860} width={90} height={130} fill="#F0A840" opacity={0.8} />)}
      <rect y={1010} width={W} height={280} fill="#4A3230" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 8 }).map((_, i) => <rect key={`${r}${i}`} x={i * 150 - (r % 2) * 75} y={1016 + r * 68} width={144} height={62} fill="none" stroke="#2E1E20" strokeWidth={5} />))}
      {/* chuối */}
      {[900, 1010].map((x, k) => <g key={x}><path d={`M${x} 1420 Q${x - 10} 1150 ${x - 4} 900`} stroke="#3A4A34" strokeWidth={56} fill="none" />{[-1, 1, -0.6, 0.6].map((d, i) => <path key={i} d={`M${x} ${920 + i * 24} q${d * 150} ${-190 + Math.sin(f / 20 + i + k) * 12} ${d * 320} ${-20 + i * 30} q${-d * 160} -60 ${-d * 320} 60Z`} fill={i % 2 ? "#24402E" : "#1C3426"} stroke={LINE} strokeWidth={4} />)}</g>)}
      <rect y={1286} width={W} height={640} fill="#2E221E" />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${(i * 83) % W} ${1330 + ((i * 67) % 560)} l10 -34 l8 34`} stroke="#4A5A34" strokeWidth={6} fill="none" />)}
      {/* lửa + tờ giấy */}
      <ellipse cx={720} cy={1716} rx={170} ry={34} fill="#140C0A" />
      <g transform={`translate(720 1600) rotate(${Math.sin(f / 10) * 6})`}><rect x={-80} y={-60} width={160} height={120} fill="#F0E4C4" stroke="#8A5A2A" strokeWidth={5} /><path d="M-60 -30 H60 M-60 -6 H60 M-60 18 H20" stroke="#5A4A3A" strokeWidth={6} /><path d="M-80 60 V10 Q-40 40 -10 16 Q30 44 80 4 V60Z" fill="#2A140C" /></g>
      <Lua x={660} y={1720} s={1} /><Lua x={720} y={1730} s={1.3} k={2} /><Lua x={784} y={1720} s={0.95} k={4} />
      {Array.from({ length: 14 }).map((_, i) => { const t = ((f * 1.3 + i * 23) % 130) / 130; return <rect key={i} x={700 + Math.sin(f / 12 + i) * 70 + (i % 5) * 20} y={1580 - t * 900} width={18} height={12} fill={t < 0.4 ? "#F08A3A" : "#3A2E2A"} opacity={1 - t} transform={`rotate(${f * 4 + i * 30} 720 ${1580 - t * 900})`} />; })}
      <Glow x={720} y={1640} r={620} k={1.2} />
    </g>
  );
};

/* ---------- XƯỞNG GỖ BÓC đêm ---------- người vác ván x≈0.5 y≈1760 size 660 */
export const ChauNamXuong: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#2A2622" />
      <path d="M0 0 H1080 V360 L540 190 L0 360Z" fill="#3A3E42" />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={540 + (i - 6.5) * 60} y1={190 + Math.abs(i - 6.5) * 19} x2={540 + (i - 6.5) * 170} y2={-10} stroke="#24282C" strokeWidth={7} />)}
      <path d="M0 360 L540 190 L1080 360 M0 420 H1080 M270 276 V420 M810 276 V420" stroke="#6A4A30" strokeWidth={20} fill="none" />
      <rect x={0} y={420} width={W} height={860} fill="#1A2234" />
      <path d="M0 1000 Q300 880 560 980 Q820 880 1080 980 V1280 H0Z" fill="#121A28" />
      {/* giá phơi ván */}
      {[0, 1, 2, 3].map((r) => <g key={r}><rect x={-10} y={620 + r * 160} width={400} height={14} fill="#6A4A30" />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${10 + i * 54} ${620 + r * 160} q${8 + Math.sin(f / 18 + i) * 4} -70 0 -132 h42 q8 70 0 132Z`} fill={i % 2 ? "#E8C88E" : "#D8B070"} stroke="#8A6234" strokeWidth={3} />)}</g>)}
      {[20, 380].map((x) => <rect key={x} x={x - 10} y={440} width={22} height={860} fill="#54381F" stroke={LINE} strokeWidth={4} />)}
      {/* máy bóc */}
      <g transform="translate(780 1120)">
        <rect x={-190} y={-60} width={480} height={260} fill="#3E6A54" stroke={LINE} strokeWidth={8} />
        <rect x={-190} y={-60} width={480} height={50} fill="#54886C" stroke={LINE} strokeWidth={5} />
        <g transform={`translate(0 -120) rotate(${f * 7})`}><circle r={100} fill="#B8844A" stroke={LINE} strokeWidth={7} />{[74, 50, 26].map((r) => <circle key={r} r={r} fill="none" stroke="#7A4E26" strokeWidth={6} />)}<path d="M0 0 L96 0" stroke="#7A4E26" strokeWidth={6} /></g>
        <circle cx={150} cy={-80} r={54} fill="#8A9094" stroke={LINE} strokeWidth={6} />
        <path d={`M-90 -80 Q-190 -60 ${-260 + Math.sin(f / 4) * 10} 60 Q-280 140 -330 200`} stroke="#E8C88E" strokeWidth={18} fill="none" />
        <circle cx={210} cy={70} r={26} fill="#D84030" stroke={LINE} strokeWidth={5} /><rect x={-150} y={40} width={150} height={90} fill="#2A4A3A" stroke={LINE} strokeWidth={5} />
      </g>
      {/* nền, gỗ tròn, ván xếp */}
      <rect y={1276} width={W} height={650} fill="#5A4632" />
      {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${(i * 97) % W} ${1320 + ((i * 61) % 590)} l26 ${i % 2 ? 8 : -8}`} stroke="#C89A5C" strokeWidth={6} opacity={0.6} />)}
      {[[910, 1560], [1030, 1560], [970, 1460], [1090, 1460]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={60} fill="#C89A62" stroke={LINE} strokeWidth={6} /><circle cx={x} cy={y} r={36} fill="none" stroke="#8A5E32" strokeWidth={5} /><circle cx={x} cy={y} r={14} fill="none" stroke="#8A5E32" strokeWidth={5} /></g>)}
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-20 + (i % 3) * 6} y={1640 - i * 20} width={300} height={17} fill={i % 2 ? "#E8C88E" : "#D0A468"} stroke="#7A5430" strokeWidth={3} />)}
      {/* bóng đèn */}
      {[300, 700].map((x) => <g key={x}><line x1={x} y1={300} x2={x} y2={500} stroke="#111" strokeWidth={5} /><path d={`M${x - 46} 520 L${x - 16} 490 H${x + 16} L${x + 46} 520Z`} fill="#4A5A54" stroke={LINE} strokeWidth={4} /><circle cx={x} cy={534} r={20} fill="#FFF0B0" /><Glow x={x} y={540} r={520} k={1} /></g>)}
      {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={(i * 71 + f * 0.8) % W} cy={560 + ((i * 89 + f * 0.6) % 900)} r={3.5} fill="#F0D8A0" opacity={0.55} />)}
      <g transform="translate(540 480)"><circle r={54} fill="#F4F0E4" stroke={LINE} strokeWidth={7} /><path d="M0 0 L-20 -30 M0 0 L6 40" stroke={LINE} strokeWidth={7} strokeLinecap="round" /></g>
    </g>
  );
};

/* ---------- ĐÁM TANG chú Hải trong sân ---------- quan tài phủ vải giữa (x 300..780, y≈1300); anh Trọng x≈0.24 y≈1720; họ hàng x≥0.6 */
export const ChauNamTang: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#8E98A0" />
      <path d="M0 700 Q80 640 110 480 H970 Q1000 640 1080 700Z" fill="#5E4844" stroke={LINE} strokeWidth={6} /><rect x={60} y={696} width={960} height={500} fill="#6E5A4C" />
      {/* bạt rạp */}
      <path d="M-20 200 Q270 330 540 250 Q810 330 1100 200 V330 Q810 440 540 370 Q270 440 -20 330Z" fill="#4A6A8A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 120} 350 v60`} stroke="#E8E4DC" strokeWidth={10} />)}
      {[50, 1030].map((x) => <rect key={x} x={x - 14} y={300} width={28} height={1180} fill="#8A7A5A" stroke={LINE} strokeWidth={5} />)}
      {/* phông tang */}
      <rect x={230} y={560} width={620} height={560} fill="#17141C" stroke="#E8E4DC" strokeWidth={8} />
      <text x={540} y={650} textAnchor="middle" fontSize={56} fontWeight={900} fontFamily={F} fill="#F4F1EA" textLength={460} lengthAdjust="spacingAndGlyphs">KÍNH VIẾNG</text>
      <g transform="translate(540 850)"><rect x={-90} y={-130} width={180} height={230} fill="#1A1210" stroke="#C8A050" strokeWidth={9} /><ChanDung x={-74} y={-114} w={148} h={198} /><path d="M-96 -136 L-46 -136 L-96 -76Z M96 -136 L46 -136 L96 -76Z" fill="#17121A" /></g>
      {[330, 750].map((x) => <g key={x}><circle cx={x} cy={880} r={84} fill="#E8E0C0" stroke={LINE} strokeWidth={5} />{Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <circle key={i} cx={x + Math.cos(a) * 66} cy={880 + Math.sin(a) * 66} r={24} fill={i % 2 ? "#F4D060" : "#F4F1EA"} stroke={LINE} strokeWidth={3} />; })}<circle cx={x} cy={880} r={34} fill="#5A3A6A" /></g>)}
      <rect y={1190} width={W} height={740} fill="#8A7468" />
      {[1260, 1350, 1470, 1630].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#00000030" strokeWidth={5} />)}
      {/* quan tài phủ vải đỏ, nến */}
      <path d="M270 1390 V1240 Q540 1200 810 1240 V1390Z" fill="#A82A20" stroke={LINE} strokeWidth={8} />
      <path d="M270 1300 H810 M270 1370 H810" stroke="#E8C060" strokeWidth={9} />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={330 + i * 105} cy={1335} r={17} fill="none" stroke="#E8C060" strokeWidth={6} />)}
      <path d="M300 1390 V1450 M780 1390 V1450" stroke="#4A3424" strokeWidth={28} />
      {[340, 440, 540, 640, 740].map((x) => <g key={x}><rect x={x - 7} y={1180} width={14} height={46} fill="#F0E8D8" stroke={LINE} strokeWidth={3} /><Lua x={x} y={1184} s={0.22} k={x} /></g>)}
      {Array.from({ length: 3 }).map((_, i) => <path key={i} d={`M${520 + i * 20} 1150 q${Math.sin(f / 20 + i) * 40} -90 0 -200`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.25} />)}
      <rect width={W} height={H} fill="#3A4A6A" opacity={0.16} />
    </g>
  );
};

/* ---------- NGÕ LÀNG ---------- som: tờ mờ sáng sương (cô đi) · nha: trước cửa một nhà bình thường, ngưỡng cửa thấp (x 560..900, chân y≈1440) · chieu. Đứng đường y≈1740 size 600. */
export const ChauNamNgo: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const som = has("som"); const chieu = has("chieu");
  const id = `cn-ngo-${som ? "s" : chieu ? "c" : "n"}`;
  const c = (n: string, s: string, ch = n) => (som ? s : chieu ? ch : n);
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c("#8CC8E4", "#3A4A6E", "#E88A5A")} /><stop offset="100%" stopColor={c("#F0F4E4", "#D8B8A8", "#FBE0A8")} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
      {chieu && <circle cx={300} cy={640} r={90} fill="#FFF0B8" />}
      <path d="M0 900 Q180 640 380 820 Q560 620 760 800 Q940 660 1080 800 V1100 H0Z" fill={c("#8AB49A", "#5A6A84", "#B88A6A")} />
      <path d="M0 980 Q260 880 540 960 Q820 880 1080 970 V1200 H0Z" fill={c("#6A9A62", "#46566A", "#8A7A4A")} />
      {has("nha") ? (
        <g>
          <path d="M380 800 Q430 740 450 600 H1090 V800Z" fill="#A85A42" stroke={LINE} strokeWidth={6} />
          {Array.from({ length: 4 }).map((_, r) => <path key={r} d={`M440 ${640 + r * 40} ${Array.from({ length: 16 }).map(() => "q20 16 40 0").join(" ")}`} stroke="#7A3A28" strokeWidth={4} fill="none" />)}
          <rect x={430} y={796} width={660} height={660} fill="#E8D8A8" stroke={LINE} strokeWidth={6} />
          <rect x={590} y={900} width={290} height={540} fill="#4A3424" stroke="#6A8A5A" strokeWidth={22} />
          <path d="M590 900 L500 930 V1460 L590 1440Z M880 900 L960 930 V1460 L880 1440Z" fill="#7AA07A" stroke={LINE} strokeWidth={5} />
          <rect x={650} y={1080} width={170} height={120} fill="#8A5A38" stroke={LINE} strokeWidth={4} /><circle cx={735} cy={1050} r={26} fill="#E8D0A0" />
          <rect x={574} y={1430} width={322} height={26} fill="#9A7A5A" stroke={LINE} strokeWidth={5} />
          <rect x={1000} y={960} width={70} height={110} fill="#C8322A" stroke={LINE} strokeWidth={4} />
        </g>
      ) : (
        <g>
          {/* cổng làng đá ong */}
          <path d="M560 1400 V760 Q760 600 960 760 V1400 H860 V960 Q760 840 660 960 V1400Z" fill={c("#C88A54", "#5A4A50", "#A86A40")} stroke={LINE} strokeWidth={7} />
          <path d="M520 780 Q760 560 1000 780 L980 740 Q760 520 540 740Z" fill={c("#A85A42", "#42363E")} stroke={LINE} strokeWidth={6} />
          <rect x={650} y={770} width={220} height={60} fill="#7A1A14" stroke="#C89A3A" strokeWidth={5} /><text x={760} y={812} textAnchor="middle" fontSize={34} fontWeight={800} fontFamily={F} fill="#F4D070">CỔNG LÀNG</text>
          {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M564 ${980 + i * 84} h92 M864 ${980 + i * 84} h92`} stroke="#00000044" strokeWidth={5} />)}
        </g>
      )}
      {/* tường đá ong trái, cây vải */}
      <rect x={-10} y={1150} width={has("nha") ? 430 : 560} height={260} fill={c("#B87A48", "#4E4048", "#9A5E38")} stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 4 }).map((_, i) => <rect key={`${r}${i}`} x={i * 140 - (r % 2) * 70} y={1154 + r * 84} width={136} height={80} fill="none" stroke="#00000030" strokeWidth={5} />))}
      <path d="M190 1160 Q170 1000 200 860" stroke="#5A4030" strokeWidth={46} fill="none" />
      {[[120, 800, 150], [260, 740, 170], [60, 900, 120], [330, 880, 120]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? c("#4A8A44", "#34484E", "#6A7A38") : c("#5A9E50", "#3E545A", "#7A8A42")} />)}
      {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={30 + ((i * 59) % 360)} cy={680 + ((i * 41) % 280)} r={13} fill={som ? "#7A4A50" : "#C8342E"} />)}
      {/* đường gạch nghiêng */}
      <rect y={1400} width={W} height={520} fill={c("#8AA05E", "#4A5A58", "#9A8A4A")} />
      <path d="M560 1400 H960 L1180 1920 H60Z" fill={c("#C88A68", "#7A6A6E", "#C07A50")} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${540 - i * 64} ${1440 + i * 66} l${430 + i * 90} 0`} stroke="#00000030" strokeWidth={5} />)}
      {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${i % 2 ? (i * 37) % 260 : 980 + ((i * 29) % 100)} ${1480 + ((i * 71) % 430)} l10 -36 l9 36`} stroke={c("#5A7A34", "#36464A", "#6A6A2E")} strokeWidth={6} fill="none" />)}
      {som && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={540 + Math.sin(f / 60 + i * 2) * 120} cy={1020 + i * 150} rx={680} ry={60} fill="#EAE4E4" opacity={0.28} />)}
    </g>
  );
};

/* ==================== CẬN CẢNH ==================== */
const Nen: React.FC<{ c?: string; k?: number; id: string }> = ({ c = "#3A2418", k = 0.5, id }) => (
  <g>
    <defs><radialGradient id={`cn-nen-${id}`} cx="50%" cy="48%" r="75%"><stop offset="0%" stopColor="#FFD890" stopOpacity={k} /><stop offset="100%" stopColor="#000" stopOpacity={0.62} /></radialGradient></defs>
    <rect width={W} height={H} fill={c} />
    {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M0 ${i * 160} Q540 ${i * 160 + (i % 2 ? 40 : -40)} 1080 ${i * 160 + 20}`} stroke="#00000040" strokeWidth={6} fill="none" />)}
    <rect width={W} height={H} fill={`url(#cn-nen-${id})`} />
  </g>
);

const CuAnh: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen id="anh" c="#4A2018" />
      <rect y={1400} width={W} height={520} fill="#7A2018" stroke="#C89A3A" strokeWidth={10} />
      <g transform="translate(430 900)">
        <rect x={-270} y={-460} width={540} height={720} fill="#2A1810" stroke="#C8A050" strokeWidth={22} />
        <ChanDung x={-236} y={-426} w={472} h={652} />
        <path d="M-282 -472 H-130 L-282 -280Z M282 -472 H130 L282 -280Z" fill="#141018" stroke="#2A2430" strokeWidth={5} />
      </g>
      <g transform="translate(760 1430) rotate(7)">
        <rect x={-210} y={-190} width={440} height={330} fill="#F2E6C6" stroke={LINE} strokeWidth={5} />
        <text x={10} y={-112} textAnchor="middle" fontSize={44} fontWeight={800} fontFamily={F} fill="#3A2A20">NỢ ĐỂ LẠI</text>
        <text x={10} y={-10} textAnchor="middle" fontSize={52} fontWeight={900} fontFamily={F} fill="#B8201A">600.000.000</text>
        <path d="M-160 50 H180 M-160 90 H100" stroke="#8A7A64" strokeWidth={7} />
      </g>
      <path d="M170 1480 Q160 1380 190 1350 H310 Q340 1380 330 1480Z" fill="#3A68A0" stroke={LINE} strokeWidth={6} />
      {[-30, 0, 30].map((d) => <g key={d}><line x1={250 + d * 0.5} y1={1350} x2={250 + d} y2={1190} stroke="#B8322C" strokeWidth={7} /><circle cx={250 + d} cy={1188} r={7} fill="#FFB040" /></g>)}
      {[0, 1].map((i) => <path key={i} d={`M${240 + i * 24} 1180 q${Math.sin(f / 16 + i) * 50} -140 ${Math.sin(f / 22 + i) * 30} -320`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.28} />)}
      <Glow x={250} y={1200} r={420} k={0.7} />
    </g>
  );
};

const CuBia: React.FC<{ khac?: boolean }> = ({ khac }) => {
  const f = useCurrentFrame();
  const t = khac ? interpolate(f, [10, 50], [0, 1], cl) : 0;
  return (
    <g>
      <rect width={W} height={H} fill={khac ? "#F0D8A8" : "#9AA8A8"} />
      <path d="M0 760 Q260 620 540 720 Q820 620 1080 740 V1920 H0Z" fill={khac ? "#8AA85A" : "#66766A"} />
      {[90, 960].map((x, i) => <g key={x}><path d={`M${x - 90} 1060 V880 Q${x} 800 ${x + 90} 880 V1060Z`} fill={khac ? "#C8C2B0" : "#8A908C"} stroke={LINE} strokeWidth={5} /><path d={`M${x - 130} 1120 Q${x} ${1020 + i * 8} ${x + 130} 1120Z`} fill={khac ? "#A89A6A" : "#5E6A5A"} /></g>)}
      <path d="M0 1480 Q540 1400 1080 1480 V1920 H0Z" fill={khac ? "#6E9040" : "#4A5A4A"} />
      <path d="M200 1560 V560 Q540 330 880 560 V1560Z" fill={khac ? "#B8B4A8" : "#8E928E"} stroke={LINE} strokeWidth={10} />
      <path d="M244 1520 V590 Q540 390 836 590 V1520Z" fill="none" stroke="#6E6A60" strokeWidth={7} />
      <path d="M260 700 l40 60 l-16 50 M800 1300 l-34 60 l20 44" stroke="#6E6A60" strokeWidth={5} fill="none" />
      <g fontFamily={F} textAnchor="middle" fill="#2E2A2A">
        <text x={540} y={690} fontSize={50} fontWeight={700}>PHẦN MỘ</text>
        <text x={540} y={800} fontSize={76} fontWeight={900}>VŨ VĂN HẢI</text>
        <text x={540} y={890} fontSize={44} fontWeight={700}>hưởng dương 34 tuổi</text>
      </g>
      <path d="M380 940 H700" stroke="#6E6A60" strokeWidth={6} />
      {/* dòng để trống / dòng khắc mới */}
      <rect x={290} y={1050} width={500} height={150} rx={8} fill={khac ? "#D4D0C4" : "#7E827E"} stroke="#5E5A52" strokeWidth={6} strokeDasharray={khac ? undefined : "22 14"} />
      {khac && <text x={540} y={1150} textAnchor="middle" fontSize={78} fontWeight={900} fontFamily={F} fill="#A82018" opacity={t} textLength={440} lengthAdjust="spacingAndGlyphs">KHÔNG NỢ AI</text>}
      {khac && Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={320 + i * 40} cy={1210 + ((f * 3 + i * 29) % 120)} r={5} fill="#E8E4D8" opacity={1 - ((f * 3 + i * 29) % 120) / 120} />)}
      {/* bát hương, cỏ */}
      <path d="M450 1570 Q440 1480 466 1456 H614 Q640 1480 630 1570Z" fill="#8A5A3A" stroke={LINE} strokeWidth={6} />
      {khac && [-24, 0, 24].map((d) => <g key={d}><line x1={540 + d * 0.6} y1={1456} x2={540 + d} y2={1310} stroke="#B8322C" strokeWidth={7} /><circle cx={540 + d} cy={1308} r={7} fill="#FFB040" /></g>)}
      {khac && <path d={`M540 1296 q${Math.sin(f / 16) * 40} -120 0 -280`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.4} />}
      {Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M${(i * 67) % W} ${1660 + ((i * 43) % 250)} q${Math.sin(f / 20 + i) * 8} -50 ${8 + Math.sin(f / 20 + i) * 14} -90`} stroke={khac ? "#4A7A2E" : "#36463A"} strokeWidth={9} fill="none" strokeLinecap="round" />)}
      {khac && <path d="M760 0 L1080 0 L600 1920 L100 1920Z" fill="#FFF4C0" opacity={0.2} />}
      {!khac && <rect width={W} height={H} fill="#2A3A4A" opacity={0.18} />}
    </g>
  );
};

/* tờ biên lai (tâm 0,0; 620x780) */
const BienLai: React.FC<{ ky: string; tien: string; nguoi?: string; ghi?: string; op?: number }> = ({ ky, tien, nguoi, ghi }) => (
  <g fontFamily={F}>
    <rect x={-310} y={-390} width={620} height={780} fill="#F4EACB" stroke="#8A7A58" strokeWidth={6} />
    <rect x={-286} y={-366} width={572} height={732} fill="none" stroke="#3A68A0" strokeWidth={4} />
    <text y={-290} textAnchor="middle" fontSize={60} fontWeight={900} fill="#1F3F70">BIÊN LAI</text>
    <text y={-232} textAnchor="middle" fontSize={38} fontWeight={700} fill="#1F3F70">{ky}</text>
    <text x={-256} y={-140} fontSize={34} fontWeight={600} fill="#4A4038">Đã nhận:</text>
    <text x={-256} y={-84} fontSize={tien.length > 16 ? 44 : 54} fontWeight={900} fill="#2B2233">{tien}</text>
    <text x={-256} y={0} fontSize={34} fontWeight={600} fill="#4A4038">{ghi ? "Ghi chú:" : "Người nộp:"}</text>
    {ghi ? <text x={-256} y={56} fontSize={46} fontWeight={800} fill="#2B2233">{ghi}</text> : nguoi ? <text x={-256} y={60} fontSize={44} fontWeight={900} fill="#A82018">{nguoi}</text> : null}
    {ghi && nguoi && <g><text x={-256} y={130} fontSize={34} fontWeight={600} fill="#4A4038">Người nộp:</text><text x={-256} y={186} fontSize={44} fontWeight={900} fill="#A82018">{nguoi}</text></g>}
    <path d="M60 280 q30 -60 60 -10 q20 40 50 -20 q20 -30 50 10" stroke="#1F3F70" strokeWidth={6} fill="none" />
    <circle cx={-170} cy={270} r={64} fill="none" stroke="#C83A30" strokeWidth={7} opacity={0.8} /><text x={-170} y={284} textAnchor="middle" fontSize={32} fontWeight={900} fill="#C83A30" opacity={0.85}>ĐÃ THU</text>
  </g>
);

const CuKhe: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#4A2C1E" />
      <rect x={0} y={0} width={520} height={H} fill="#5E3624" stroke={LINE} strokeWidth={10} /><rect x={560} y={0} width={520} height={H} fill="#54301F" stroke={LINE} strokeWidth={10} />
      <rect x={520} y={0} width={40} height={H} fill="#BFE0E8" />
      {[60, 620].map((x) => <g key={x}><rect x={x} y={120} width={400} height={520} fill="#472617" stroke="#B8863E" strokeWidth={8} /><path d={`M${x + 40} 440 q80 -190 160 0 t160 0`} stroke="#B8863E" strokeWidth={12} fill="none" /><rect x={x} y={760} width={400} height={1000} fill="#472617" stroke="#00000066" strokeWidth={8} /></g>)}
      {[470, 610].map((x) => <circle key={x} cx={x} cy={1320} r={58} fill="none" stroke="#C8A050" strokeWidth={20} />)}
      {/* tờ giấy kẹp, gập nửa dưới */}
      <g transform={`translate(560 900) rotate(${-7 + Math.sin(f / 14) * 2})`}>
        <path d="M-150 -230 H210 V200 H-150Z" fill="#F4EACB" stroke="#8A7A58" strokeWidth={6} />
        <text x={30} y={-140} textAnchor="middle" fontSize={56} fontWeight={900} fontFamily={F} fill="#1F3F70">BIÊN LAI</text>
        <text x={30} y={-70} textAnchor="middle" fontSize={42} fontWeight={700} fontFamily={F} fill="#1F3F70">Kỳ thứ 41</text>
        <text x={30} y={20} textAnchor="middle" fontSize={54} fontWeight={900} fontFamily={F} fill="#C83A30">ĐÃ TRẢ</text>
        <path d={`M-150 200 L210 200 L${176 + Math.sin(f / 9) * 14} 90 L-110 110Z`} fill="#DCCFA8" stroke="#8A7A58" strokeWidth={6} />
        <rect x={-150} y={-240} width={60} height={450} fill="#5E3624" />
        <path d="M-90 -240 V210" stroke={LINE} strokeWidth={8} />
      </g>
      <path d="M520 0 H560 L980 1920 H300Z" fill="#E8F8FF" opacity={0.2} />
    </g>
  );
};

const CuTay: React.FC = () => {
  const f = useCurrentFrame();
  const Tay: React.FC<{ d: number }> = ({ d }) => (
    <g transform={`translate(${540 + d * 235} 1080) scale(${d} 1) rotate(8)`}>
      <path d="M-130 560 L-120 260 H140 L170 560Z" fill="#6E7F86" stroke={LINE} strokeWidth={8} />
      <path d="M-140 280 Q-190 60 -150 -90 Q-60 -150 60 -140 Q170 -120 176 0 Q186 180 140 290Z" fill="#DDA880" stroke={LINE} strokeWidth={8} />
      {/* ngón */}
      {[[-118, -100, -14, 250], [-40, -134, -4, 300], [42, -132, 5, 280], [122, -100, 15, 220]].map(([x, y, r, l], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect x={-38} y={-l} width={76} height={l + 46} rx={38} fill="#DDA880" stroke={LINE} strokeWidth={8} />
          <path d={`M-34 ${-l * 0.36} q34 12 68 0 M-34 ${-l * 0.66} q34 12 68 0`} stroke="#A87450" strokeWidth={6} fill="none" />
          <ellipse cx={0} cy={-l * 0.5} rx={22} ry={24} fill="#C88A5A" /><ellipse cx={0} cy={-l * 0.16} rx={26} ry={22} fill="#C88A5A" />
          <path d={`M${-12 + i * 5} ${-l + 26} l${10} 34`} stroke="#2A1A14" strokeWidth={7} strokeLinecap="round" />
          {i % 2 === 0 && <path d={`M${14} ${-l + 40} l-14 22`} stroke="#2A1A14" strokeWidth={5} strokeLinecap="round" />}
          <path d={`M-22 ${-l + 4} l10 -16 l12 12 l12 -14 l10 18`} stroke="#F0E0C8" strokeWidth={8} fill="none" />
        </g>
      ))}
      <path d="M150 60 Q260 20 290 -90 Q300 -140 250 -140 Q210 -130 190 -70 Q170 -30 130 -10Z" fill="#DDA880" stroke={LINE} strokeWidth={8} />
      {/* chai, đường chỉ tay */}
      <path d="M-120 -20 Q0 60 150 -30 M-130 60 Q0 120 90 240 M-60 -60 Q-110 120 -40 270" stroke="#A87450" strokeWidth={8} fill="none" />
      {[[-108, -64], [-34, -82], [42, -80], [116, -56], [-84, 190], [100, 180]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={36} ry={25} fill="#C08050" stroke="#9A6238" strokeWidth={4} /><ellipse cx={x - 6} cy={y - 5} rx={18} ry={11} fill="#E8C09A" /></g>)}
      {/* bọt */}
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-130 + ((i * 53) % 290)} cy={210 + ((i * 31) % 130)} r={16 + (i % 4) * 7 + Math.sin(f / 12 + i) * 2} fill="#F4FAFF" stroke="#A8C0D0" strokeWidth={3} />)}
    </g>
  );
  return (
    <g>
      <rect width={W} height={H} fill="#6A7478" />
      <ellipse cx={540} cy={1500} rx={720} ry={420} fill="#8FB4C0" stroke="#4A5458" strokeWidth={20} />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={(i * 91) % W} cy={1450 + ((i * 57) % 440)} r={22 + (i % 5) * 10} fill="#EEF8FC" stroke="#A8C0D0" strokeWidth={4} opacity={0.9} />)}
      <Tay d={-1} /><Tay d={1} />
      <rect width={W} height={H} fill="#FFE8B8" opacity={0.06} />
    </g>
  );
};

const CuChau: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><clipPath id="cn-chau"><ellipse cx={540} cy={1000} rx={452} ry={620} /></clipPath></defs>
      <rect width={W} height={H} fill="#7E7466" />
      {[200, 520, 1500, 1760].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#5A5248" strokeWidth={8} />)}
      <ellipse cx={540} cy={1010} rx={520} ry={690} fill="#B8C0C6" stroke={LINE} strokeWidth={12} />
      <ellipse cx={540} cy={1000} rx={470} ry={638} fill="#8A949A" />
      <g clipPath="url(#cn-chau)">
        <rect width={W} height={H} fill="#22445A" />
        <rect y={300} width={W} height={500} fill="#3A6A80" opacity={0.7} />
        {/* bóng: cô cúi, phía sau bà áo xanh đứng thẳng */}
        <g transform={`translate(${Math.sin(f / 14) * 5} 0)`}>
          <g opacity={interpolate(f, [12, 50], [0, 0.95], cl)}><ChauNam x={610} y={1660} s={1.06} id="chau" khongMoi /></g>
          <g transform={`translate(0 ${Math.sin(f / 18) * 4})`}><Nguoi look={LOOK_NGUYET} x={380} y={1990} size={1240} e="sad" p="bow" /></g>
        </g>
        <rect width={W} height={H} fill="#1E5A78" opacity={0.26} />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M80 ${440 + i * 140} q115 ${18 + Math.sin(f / 10 + i) * 14} 230 0 t230 0 t230 0 t230 0`} stroke="#DDF4FF" strokeWidth={6} fill="none" opacity={0.28} />)}
        {[0, 1].map((i) => { const t = ((f + i * 45) % 90) / 90; return <ellipse key={i} cx={420} cy={1380} rx={60 + t * 420} ry={24 + t * 150} fill="none" stroke="#E8F8FF" strokeWidth={6} opacity={0.5 * (1 - t)} />; })}
      </g>
      {/* bọt quanh mép, bát */}
      {Array.from({ length: 26 }).map((_, i) => { const a = (i / 26) * Math.PI * 1.2 + 0.2; return <circle key={i} cx={540 + Math.cos(a) * (420 - (i % 3) * 26)} cy={1000 + Math.sin(a) * (580 - (i % 3) * 30)} r={26 + (i % 4) * 11} fill="#F4FAFF" stroke="#A8C0D0" strokeWidth={4} />; })}
      <g transform="translate(170 1640) rotate(-16) scale(2.2)"><path d="M-62 -34 Q-52 4 -24 8 H24 Q52 4 62 -34Z" fill="#F2F0E8" stroke={LINE} strokeWidth={4} /><ellipse cy={-34} rx={62} ry={14} fill="#DCE4E4" stroke={LINE} strokeWidth={4} /></g>
    </g>
  );
};

const CuChan: React.FC = () => {
  const f = useCurrentFrame();
  const h = interpolate(f, [24, 62], [90, 330], cl);
  return (
    <g>
      <rect width={W} height={H} fill="#0E1A30" />
      <rect y={0} width={W} height={1260} fill="#1C3A58" /><Quang x={540} y={700} rx={800} ry={800} o={0.6} id="chan" />
      <path d="M0 900 H1080 V1260 H0Z" fill="#2A3448" />{[960, 1040, 1140].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#00000044" strokeWidth={6} />)}
      <g transform="translate(540 0)">
        <Nguong h={h} y0={1330} x0={-560} x1={560} />
      </g>
      <rect y={1330} width={W} height={600} fill="#54301F" />
      {[1400, 1500, 1640, 1810].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#00000055" strokeWidth={6} />)}
      {/* hai chân người dẫn, nhìn từ sau */}
      {[[380, 1570, 0], [690, 1470, Math.sin(f / 10) * 8 - 10]].map(([x, y, d], i) => (
        <g key={i} transform={`translate(${x} ${Number(y) + Number(d)})`}>
          <path d="M-84 -20 L-100 -900 H100 L84 -20Z" fill="#3A3F52" stroke={LINE} strokeWidth={9} /><path d="M-40 -60 L-48 -880" stroke="#2A2E3E" strokeWidth={10} />
          <path d="M-96 30 Q-104 -50 -50 -56 H50 Q104 -50 96 30 Q90 70 0 72 Q-90 70 -96 30Z" fill="#4A3024" stroke={LINE} strokeWidth={9} /><path d="M-70 -10 Q0 -40 70 -10" stroke="#6E4A38" strokeWidth={10} fill="none" />
        </g>
      ))}
      <g transform={`translate(900 ${1330 - h / 2})`}><path d={`M0 ${-h / 2 + 6} V${h / 2 - 6}`} stroke="#FFE08A" strokeWidth={8} /><path d={`M-22 ${-h / 2 + 30} L0 ${-h / 2 + 4} L22 ${-h / 2 + 30}`} stroke="#FFE08A" strokeWidth={8} fill="none" /></g>
      <Glow x={200} y={300} r={500} k={0.5} />
    </g>
  );
};

const CuTu: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen id="tu" c="#2A1810" k={0.25} />
      <rect x={40} y={180} width={1000} height={1560} fill="#150C08" stroke="#6E4028" strokeWidth={40} />
      <Quang x={540} y={1000} rx={800} ry={980} o={0.5 + Math.sin(f / 12) * 0.08} id="tu72" />
      {/* xấp 72 tờ */}
      {Array.from({ length: 36 }).map((_, i) => <rect key={i} x={196 + Math.sin(i * 2.3) * 14} y={1560 - i * 11} width={690} height={12} fill={i % 2 ? "#F4EACB" : "#DCCFA4"} stroke="#A89468" strokeWidth={2} />)}
      <g transform={`translate(540 ${880 + interpolate(f, [0, 24], [60, 0], cl)}) rotate(-3)`}><BienLai ky="Kỳ thứ 72 / 72" tien="8.350.000 đ" nguoi="HOÀNG THỊ NGUYỆT" /></g>
      {Array.from({ length: 12 }).map((_, i) => { const t = ((f + i * 21) % 110) / 110; return <circle key={i} cx={160 + ((i * 83) % 760)} cy={1500 - t * 1100} r={5} fill={THIEN_L} opacity={1 - t} />; })}
    </g>
  );
};

const CuNhan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen id="nhan" c="#4A2C1C" k={0.45} />
      {[0, 1, 2].map((i) => <rect key={i} x={170 + i * 14} y={600 + i * 12} width={720} height={880} fill="#DCCFA4" stroke="#A89468" strokeWidth={4} transform={`rotate(${4 - i * 2} 540 1000)`} />)}
      <g transform="translate(520 960) rotate(-4) scale(1.12)"><BienLai ky="Kỳ thứ 1 / 72" tien="Một nhẫn vàng 2 chỉ" ghi="Mẹ chồng cho" nguoi="HOÀNG THỊ NGUYỆT" /></g>
      <g transform="translate(800 1440)"><ellipse rx={84} ry={60} fill="none" stroke="#8A6010" strokeWidth={38} /><ellipse rx={84} ry={60} fill="none" stroke="#F4C840" strokeWidth={26} /><path d="M-70 -32 Q0 -78 70 -32" stroke="#FFF4B8" strokeWidth={8} fill="none" /><path d={`M74 -70 v${-30 - Math.sin(f / 8) * 12} M74 -70 v30 M74 -70 h30 M74 -70 h-30`} stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>
      <Glow x={800} y={1420} r={380} k={0.9} />
    </g>
  );
};

const CuGiayNo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen id="no" c="#1E100A" k={0.2} />
      <rect x={30} y={240} width={1020} height={1480} fill="#120A06" stroke="#5A3220" strokeWidth={30} />
      <Quang x={540} y={960} rx={800} ry={1000} o={0.5} id="no" />
      <g transform="rotate(2 540 960)" fontFamily={F}>
        <path d="M140 420 L230 400 L320 428 L460 396 L620 420 L760 398 L930 424 L944 700 L926 980 L946 1260 L920 1500 L780 1520 L640 1496 L500 1524 L330 1498 L150 1516 L132 1240 L152 960 L130 690Z" fill="#E8D8AC" stroke="#2A140A" strokeWidth={26} strokeLinejoin="round" />
        <path d="M160 440 Q200 520 160 600 M920 1480 Q860 1430 920 1360 M180 1490 Q260 1440 330 1480 M900 450 Q820 470 780 430" stroke="#6A3A1A" strokeWidth={34} fill="none" opacity={0.45} />
        <text x={540} y={550} textAnchor="middle" fontSize={62} fontWeight={900} fill="#2B2233">GIẤY VAY TIỀN</text>
        <text x={540} y={640} textAnchor="middle" fontSize={62} fontWeight={900} fill="#2B2233">600.000.000 đ</text>
        <text x={540} y={706} textAnchor="middle" fontSize={34} fontWeight={600} fill="#4A4038">Thế chấp: nhà đất từ đường họ Vũ</text>
        <text x={220} y={810} fontSize={40} fontWeight={700} fill="#4A4038">Người vay:</text>
        <rect x={200} y={836} width={680} height={124} fill="#FFE88A" opacity={interpolate(f, [16, 34], [0, 0.85], cl)} />
        <text x={540} y={928} textAnchor="middle" fontSize={80} fontWeight={900} fill="#B8201A" textLength={620} lengthAdjust="spacingAndGlyphs">VŨ VĂN TRỌNG</text>
        <text x={220} y={1060} fontSize={40} fontWeight={700} fill="#4A4038">Người làm chứng:</text>
        {["Vũ Văn Quý", "Vũ Đình Lộc", "Vũ Thị Nhàn"].map((t, i) => <g key={t}><text x={240} y={1140 + i * 90} fontSize={44} fontWeight={700} fill="#2B2233">{t}</text><path d={`M620 ${1130 + i * 90} q30 -50 60 -6 q20 30 50 -20 q26 -30 60 14`} stroke="#1F3F70" strokeWidth={6} fill="none" /></g>)}
      </g>
      {Array.from({ length: 8 }).map((_, i) => { const t = ((f + i * 17) % 90) / 90; return <path key={i} d={`M${170 + i * 100} ${400 - t * 160} q${Math.sin(f / 9 + i) * 30} -60 0 -120`} stroke="#B8B0A8" strokeWidth={9} fill="none" opacity={0.3 * (1 - t)} />; })}
    </g>
  );
};

const CuChauGan: React.FC<{ chi?: boolean }> = ({ chi }) => (
  <g>
    <defs><radialGradient id="cn-gan" cx="50%" cy="40%" r="70%"><stop offset="0%" stopColor="#2E86AC" /><stop offset="100%" stopColor="#07131F" /></radialGradient></defs>
    <rect width={W} height={H} fill="url(#cn-gan)" />
    {[60, 210, 870, 1020].map((x, i) => <QuanNgan key={x} x={x} y={1500 + (i % 2) * 60} s={1.7} op={0.45} />)}
    <ChauNam x={chi ? 420 : 540} y={chi ? 1930 : 2010} s={chi ? 1.12 : 1.36} pose={chi ? "chi" : "dung"} id="gan" />
  </g>
);

/* ba việc làm thuê: khâu bao, nhặt chè, gặt mướn */
const CuViec: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen id="viec" c="#4A3222" k={0.5} />
      {/* bao tải + kim */}
      <g transform="translate(330 500)">
        <path d="M-220 -190 Q-60 -230 200 -190 L230 190 Q0 230 -240 190Z" fill="#C8A86A" stroke={LINE} strokeWidth={8} />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-216 + i * 52} -186 L${-230 + i * 56} 190 M-226 ${-150 + i * 40} L226 ${-150 + i * 40}`} stroke="#A0824A" strokeWidth={4} opacity={0.6} />)}
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-190 + i * 44} -150 l26 34`} stroke="#B8322C" strokeWidth={10} strokeLinecap="round" />)}
        <g transform={`translate(${206 + Math.sin(f / 7) * 8} ${-120 + Math.cos(f / 7) * 12}) rotate(38)`}><path d="M0 -90 L9 0 Q0 22 -9 0Z" fill="#E4E8EC" stroke={LINE} strokeWidth={4} /><path d="M0 4 Q60 80 -30 60 Q-120 40 -10 -10" stroke="#B8322C" strokeWidth={6} fill="none" /></g>
      </g>
      {/* mẹt chè */}
      <g transform="translate(700 960)">
        <ellipse rx={300} ry={190} fill="#B88A4A" stroke={LINE} strokeWidth={9} /><ellipse rx={262} ry={158} fill="#D8B070" stroke="#8A6230" strokeWidth={7} />
        {Array.from({ length: 46 }).map((_, i) => { const a = i * 2.4; const d = Math.sqrt(i / 46); return <path key={i} d="M-30 0 Q0 -24 32 0 Q0 22 -30 0Z M-26 0 H28" fill={i % 3 ? "#5A9A44" : "#7AB85A"} stroke="#2E5A24" strokeWidth={3} transform={`translate(${Math.cos(a) * d * 216} ${Math.sin(a) * d * 122}) rotate(${i * 53})`} />; })}
      </g>
      {/* lúa + liềm */}
      <g transform="translate(350 1360)">
        {Array.from({ length: 16 }).map((_, i) => <g key={i}><path d={`M${-150 + i * 8} 150 Q${-60 + i * 8} 0 ${-40 + i * 24} ${-190 + (i % 4) * 24}`} stroke={i % 2 ? "#E0B848" : "#C89A34"} strokeWidth={9} fill="none" />{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={-44 + i * 24 + (k % 2) * 12} cy={-190 + (i % 4) * 24 + k * 18} rx={8} ry={13} fill="#F0CC60" stroke="#9A7424" strokeWidth={2} />)}</g>)}
        <path d="M-130 60 Q-60 20 20 66" stroke="#8A5A2A" strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d="M230 130 Q430 60 390 -90 Q360 -190 230 -200 Q340 -150 334 -70 Q330 40 206 92Z" fill="#B8C0C6" stroke={LINE} strokeWidth={7} /><rect x={130} y={92} width={100} height={42} rx={16} fill="#7A4A26" stroke={LINE} strokeWidth={6} transform="rotate(-14 180 112)" />
      </g>
      <Glow x={540} y={900} r={760} k={0.5} />
    </g>
  );
};

const CU_LIST: Record<string, [string, React.FC]> = {
  chauNamAnh: ["ảnh thờ người chồng trẻ, dải đen, tờ giấy ghi NỢ ĐỂ LẠI 600.000.000", CuAnh],
  chauNamBia: ["bia mộ VŨ VĂN HẢI, một dòng còn để trống", () => <CuBia />],
  chauNamBiaKhac: ["bia mộ, dòng trống đã khắc KHÔNG NỢ AI, nắng sớm", () => <CuBia khac />],
  chauNamKhe: ["tờ biên lai kẹp ở khe hai cánh cửa gỗ, gập phần tên", CuKhe],
  chauNamTay: ["hai bàn tay chai, móng sứt, dằm gỗ, bọt xà phòng", CuTay],
  chauNamChau: ["mặt nước chậu rửa bát soi hai cái bóng: cô cúi đầu và bà áo xanh đứng sau", CuChau],
  chauNamChan: ["đôi chân trước ngưỡng cửa, ngưỡng nhích lên một gang", CuChan],
  chauNamTu72: ["trong tủ: xấp 72 tờ biên lai, người nộp HOÀNG THỊ NGUYỆT", CuTu],
  chauNamNhan: ["tờ biên lai đầu tiên ghi một nhẫn vàng, mẹ chồng cho", CuNhan],
  chauNamGiayNo: ["giấy vay gốc mép ám khói: NGƯỜI VAY VŨ VĂN TRỌNG, ba người làm chứng", CuGiayNo],
  chauNamViec: ["ba việc làm thuê: bao tải khâu dở, mẹt chè, bó lúa và liềm", CuViec],
  chauNamGan: ["cận Chầu Năm Suối Lân, hai bó mồi lửa, quân ngàn mờ phía sau", () => <CuChauGan />],
  chauNamGanChi: ["cận Chầu Năm chỉ bó mồi về phía trước", () => <CuChauGan chi />],
};
export const CLOSEUP_CN = Object.keys(CU_LIST);
export const CLOSEUP_CN_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CU_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCN: React.FC<{ item: string }> = ({ item }) => {
  const C = CU_LIST[item]?.[1];
  return C ? <C /> : null;
};
