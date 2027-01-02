import React from "react";
import { H, W } from "../Backgrounds";
import { FONT } from "../Overlays";
import { Character, type CharacterLook } from "../Character";
import { AmChe } from "../DoChe";

/** Đồ dùng chung của tập "Tết này nhà tôi khóa cửa đi biển" (diBien…): chữ, quầng sáng, đèn dầu, ấm chén úp, hộp mứt, cái điện thoại tự vẽ, người vẽ sẵn, ông Độ (bố, áo bộ đội cũ). */
export const LN = "#2B2233";
export const S = { stroke: LN, strokeWidth: 5, strokeLinejoin: "round" as const };
export const kep = (t: number) => Math.max(0, Math.min(1, t));
/** 0 → 1 trong khoảng khung a..b, vào ra êm */
export const em = (f: number, a: number, b: number) => { const t = kep((f - a) / (b - a)); return t * t * (3 - 2 * t); };

export const Chu: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number; i?: boolean; a?: "start" | "middle" | "end"; o?: number }> = ({ x, y, s, c = LN, children, w = 800, i, a = "middle", o = 1 }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} opacity={o} fontStyle={i ? "italic" : undefined}>{children}</text>
);
export const Toi: React.FC<{ o?: number; c?: string }> = ({ o = 0.5, c = "#0B0A1A" }) => <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={c} opacity={o} />;
/** Quầng sáng tan dần, không mép cứng */
export const Quang: React.FC<{ x: number; y: number; r: number; c?: string; o?: number; ry?: number }> = ({ x, y, r, c = "#FFC56A", o = 0.5, ry }) => {
  const id = `diBienQ${c.slice(1)}${Math.round(o * 100)}`;
  return <g><defs><radialGradient id={id}><stop offset="0%" stopColor={c} stopOpacity={o} /><stop offset="45%" stopColor={c} stopOpacity={o * 0.45} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} /></g>;
};
/** Tối quanh, sáng ở (x,y): lớp phủ cảnh đêm */
export const ToiQuanh: React.FC<{ x: number; y: number; r: number; c?: string; o?: number; giua?: number }> = ({ x, y, r, c = "#070610", o = 0.85, giua = 0.1 }) => {
  const id = `diBienT${c.slice(1)}${x | 0}_${y | 0}_${r | 0}_${Math.round(o * 100)}`;
  return <g><defs><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r}><stop offset="0%" stopColor={c} stopOpacity={giua} /><stop offset="50%" stopColor={c} stopOpacity={(giua + o) / 2} /><stop offset="100%" stopColor={c} stopOpacity={o} /></radialGradient></defs><rect x={-300} y={-300} width={W + 600} height={H + 600} fill={`url(#${id})`} /></g>;
};

/* ---------- đồ vật ---------- */
/** Đèn dầu thủy tinh cổ, cùng kiểu DoAff.DenDauThuyTinh. dau = lượng dầu 0..1; chay = có lửa. Gốc = đáy, cao ~180 */
export const DenDau: React.FC<{ x: number; y: number; s?: number; f: number; chay?: boolean; dau?: number }> = ({ x, y, s = 1, f, chay = true, dau = 1 }) => {
  const lay = Math.sin(f / 5) * 3 + Math.sin(f / 2.3) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {chay && <Quang x={0} y={-130} r={190} o={0.55} />}
      <path d="M-34 0 L34 0 L26 -14 L-26 -14Z" fill="#B88A3E" stroke={LN} strokeWidth={2.5} />
      <path d="M-20 -14 L20 -14 L14 -30 L-14 -30Z" fill="#8A6230" stroke={LN} strokeWidth={2.5} />
      <path d="M-14 -30 Q-46 -46 -44 -72 Q-40 -96 0 -98 Q40 -96 44 -72 Q46 -46 14 -30Z" fill="#DCEAF2" opacity={0.92} stroke={LN} strokeWidth={2.5} />
      {dau > 0.3 ? <path d="M-38 -66 Q-36 -50 -12 -36 L12 -36 Q36 -50 38 -66Z" fill="#E8B04C" opacity={0.7} /> : <path d="M-16 -37 Q0 -33 16 -37 L12 -34 L-12 -34Z" fill="#B07A2C" opacity={0.8} />}
      <path d="M0 -98 Q4 -70 -4 -44" stroke="#F4EBD0" strokeWidth={4} fill="none" opacity={0.8} />
      <path d="M-30 -84 q6 -8 14 -8" stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d="M-12 -98 L12 -98 L10 -112 L-10 -112Z" fill="#B88A3E" stroke={LN} strokeWidth={2.5} />
      <circle cx={18} cy={-104} r={5} fill="#8A6230" stroke={LN} strokeWidth={2} />
      <path d="M-11 -112 Q-16 -130 -24 -150 Q-26 -170 -14 -178 L14 -178 Q26 -170 24 -150 Q16 -130 11 -112Z" fill={chay ? "#EAF2F6" : "#A9A6A2"} opacity={0.55} stroke={LN} strokeWidth={2.5} />
      {!chay && <path d="M-18 -150 Q0 -140 18 -150 L13 -176 L-13 -176Z" fill="#3A3436" opacity={0.5} />}
      {!chay && <path d="M0 -112 v-9" stroke="#2A2022" strokeWidth={4} />}
      {chay && (
        <g transform={`translate(${lay * 0.3} 0)`}>
          <path d={`M0 -116 Q${9 + lay} -128 ${2 + lay * 0.5} -148 Q${-7 + lay} -130 0 -116Z`} fill="#F6B53C" />
          <path d={`M0 -118 Q${4 + lay * 0.5} -126 ${1 + lay * 0.3} -137 Q${-3 + lay * 0.5} -127 0 -118Z`} fill="#FFF0B0" />
        </g>
      )}
    </g>
  );
};
const ChenUp: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} stroke={LN} strokeWidth={2.5}><path d="M-19 0 Q-17 -24 -9 -28 L9 -28 Q17 -24 19 0Z" fill="#FBFAF4" /><rect x={-8} y={-33} width={16} height={6} fill="#E6E4DA" /><path d="M-17 -7 H17" stroke="#4A78B8" strokeWidth={3} /></g>
);
/** Bộ ấm chén sứ trắng hoa xanh, chén tráng xong ÚP trên khay (chưa dùng). Gốc = mặt khay giữa, rộng ~220 */
export const AmChenUp: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 -10 L110 -10 L98 12 L-98 12Z" fill="#8A4A24" stroke={LN} strokeWidth={2.5} />
    <AmChe x={-48} y={-10} s={1.05} />
    <g transform="translate(-48 -36)" fill="#4A78B8">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-7} rx={3} ry={6} transform={`rotate(${a})`} />)}</g>
    <ChenUp x={24} y={-10} /><ChenUp x={64} y={-10} /><ChenUp x={44} y={-38} />
  </g>
);
/** Hộp mứt lạc đỏ hoa đào, nắp còn đậy, ô kính trong thấy lạc bao đường. Gốc = đáy, rộng ~210 */
export const HopMut: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-104 0 L104 0 L100 -56 L-100 -56Z" fill="#B8231E" stroke={LN} strokeWidth={2.5} />
    <path d="M-60 -24 q14 -14 28 0 M30 -20 q14 -14 28 0" stroke="#F6D34A" strokeWidth={3} fill="none" />
    <path d="M-110 -52 L110 -52 L92 -112 L-92 -112Z" fill="#D63A2E" stroke={LN} strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M-66 -62 L66 -62 L56 -102 L-56 -102Z" fill="#7A3A22" stroke="#F6D34A" strokeWidth={3} />
    {Array.from({ length: 13 }).map((_, i) => <ellipse key={i} cx={-50 + (i % 5) * 25 + (Math.floor(i / 5) % 2) * 10} cy={-68 - Math.floor(i / 5) * 13} rx={12} ry={7.5} fill="#FBF6EA" stroke={LN} strokeWidth={1.4} transform={`rotate(${(i * 37) % 40 - 20} ${-50 + (i % 5) * 25} ${-68 - Math.floor(i / 5) * 13})`} />)}
    <path d="M-40 -98 L-52 -66" stroke="#fff" strokeWidth={5} opacity={0.5} />
    {[-82, 82].map((k) => <g key={k} transform={`translate(${k} -80)`} fill="#F7B5C4">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-6} rx={3.4} ry={6} transform={`rotate(${a})`} />)}<circle r={2.4} fill="#F6D34A" /></g>)}
  </g>
);
/** Cái chén nước lọc thủy tinh thấp ở khách sạn. muc 0..1. Gốc = đáy, rộng ~120 cao ~110 */
export const ChenNuoc: React.FC<{ x: number; y: number; s?: number; muc: number; f?: number }> = ({ x, y, s = 1, muc, f = 0 }) => {
  const t = -8 - 84 * muc, r = 40 + 14 * muc;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={4} cy={2} rx={62} ry={10} fill="#000" opacity={0.2} />
      <path d="M-56 -108 L-40 0 L40 0 L56 -108Z" fill="#EAF4F8" opacity={0.55} />
      {muc > 0.02 && <g><path d={`M${-r} ${t} L-39 -6 L39 -6 L${r} ${t}Z`} fill="#7FC4DE" opacity={0.85} /><ellipse cx={0} cy={t} rx={r} ry={9 + Math.sin(f / 14)} fill="#BDE6F2" stroke="#4E93AE" strokeWidth={2} /></g>}
      <path d="M-56 -108 L-40 0 L40 0 L56 -108" fill="none" stroke={LN} strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx={0} cy={-108} rx={56} ry={11} fill="none" stroke={LN} strokeWidth={4} />
      <path d="M-42 -92 L-32 -22" stroke="#fff" strokeWidth={7} opacity={0.75} strokeLinecap="round" />
    </g>
  );
};
/** Bát hương nhỏ; khoi = hương đang cháy; nén = số nén. Gốc = đáy */
export const BatHuong: React.FC<{ x: number; y: number; s?: number; f: number; khoi?: boolean; nen?: number }> = ({ x, y, s = 1, f, khoi, nen = 3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-46 -60 Q-54 -14 -32 0 H32 Q54 -14 46 -60Z" fill="#F2EEE2" {...S} strokeWidth={3} /><path d="M-46 -34 Q0 -22 46 -34" stroke="#4A78B8" strokeWidth={6} fill="none" />
    <ellipse cy={-60} rx={46} ry={10} fill="#8A7A66" {...S} strokeWidth={3} />
    {[-22, -8, 8, 20].map((k) => <path key={k} d={`M${k} -60 l${k * 0.2} -26`} stroke="#A8322A" strokeWidth={3} />)}
    {nen > 0 && Array.from({ length: nen }).map((_, i) => { const k = (i - (nen - 1) / 2) * 13; return <g key={i}><path d={`M${k} -60 L${k * 1.3} -168`} stroke="#8E5A34" strokeWidth={4} />{khoi && <><circle cx={k * 1.3} cy={-170} r={5} fill="#FF7A3C" /><path d={`M${k * 1.3} -176 q${Math.sin(f / 12 + i) * 14} -50 ${Math.sin(f / 10 + i) * 18} -120`} stroke="#EEE" strokeWidth={4} fill="none" opacity={0.45} /></>}</g>; })}
  </g>
);
/** Cành đào trong lọ: gốc = đáy lọ */
export const CanhDao: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${Math.sin(f / 40) * 1.2})`}>
      <path d="M0 -90 Q-20 -200 30 -300 M4 -150 Q60 -190 96 -270 M-8 -190 Q-70 -230 -90 -310 M22 -260 Q0 -330 -20 -380 M60 -205 Q110 -210 140 -240" stroke="#6E4A34" strokeWidth={9} fill="none" strokeLinecap="round" />
      {[[30, -300], [96, -270], [-90, -310], [-20, -380], [140, -240], [70, -230], [-50, -225], [0, -250], [40, -170], [-70, -280], [10, -340], [110, -215], [20, -210]].map(([a, b], i) => (
        <g key={i} transform={`translate(${a} ${b}) rotate(${i * 31}) scale(${0.8 + (i % 3) * 0.2})`} fill={i % 3 ? "#F28AA4" : "#F7B5C4"}>{[0, 72, 144, 216, 288].map((k) => <ellipse key={k} cx={0} cy={-11} rx={7} ry={11} transform={`rotate(${k})`} />)}<circle r={5} fill="#F6D34A" /></g>
      ))}
    </g>
    <path d="M-24 0 H24 Q44 -40 18 -84 V-100 H-18 V-84 Q-44 -40 -24 0Z" fill="#4A78B8" {...S} strokeWidth={4} /><path d="M-32 -44 Q0 -30 32 -44" stroke="#EAF2F6" strokeWidth={5} fill="none" />
  </g>
);

/* ---------- điện thoại tự vẽ, không logo ---------- */
/** Khung máy 460x940, gốc = tâm. Màn hình x -210..210, y -440..440; tat = màn đen */
export const May: React.FC<{ x?: number; y?: number; s?: number; r?: number; nen?: string; tat?: boolean; gio?: string; children?: React.ReactNode }> = ({ x = 540, y = 760, s = 1, r = 0, nen = "#182338", tat, gio, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-232} y={-470} width={464} height={940} rx={58} fill="#1B1A22" {...S} strokeWidth={6} />
    <rect x={-210} y={-446} width={420} height={892} rx={40} fill={tat ? "#07070B" : nen} />
    {tat ? <path d="M-150 -446 L40 -446 L-210 200 V-120Z" fill="#fff" opacity={0.06} /> : <>
      {gio && <Chu x={-172} y={-396} s={27} c="#fff" a="start" w={700}>{gio}</Chu>}
      {gio && <g fill="none" stroke="#fff" strokeWidth={3}><rect x={134} y={-416} width={40} height={20} rx={5} /><rect x={138} y={-412} width={26} height={12} rx={2} fill="#fff" stroke="none" /></g>}
      {children}</>}
    <rect x={-44} y={-430} width={88} height={22} rx={11} fill="#0B0A10" />
    <rect x={232} y={-220} width={9} height={90} rx={4} fill="#3A3844" />
  </g>
);
/** Tay cầm máy: lớp sau (lòng bàn tay, cổ tay áo) vẽ trước <May>, lớp trước (ngón) vẽ sau. Cùng x,y,s,r với máy */
export const TaySau: React.FC<{ x?: number; y?: number; s?: number; r?: number; ao: string; da?: string }> = ({ x = 540, y = 760, s = 1, r = 0, ao, da = "#F2D3B8" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S}>
    <path d="M-150 420 Q-300 520 -190 760 L-210 1500 H250 L230 760 Q330 560 250 200 L150 100Z" fill={da} />
    <path d="M-228 830 Q20 780 262 830 L330 1600 H-300Z" fill={ao} />
  </g>
);
export const TayTruoc: React.FC<{ x?: number; y?: number; s?: number; r?: number; da?: string; ngonCai?: number; gia?: boolean }> = ({ x = 540, y = 760, s = 1, r = 0, da = "#F2D3B8", ngonCai = 0, gia }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S} strokeWidth={4}>
    {[120, 210, 300, 386].map((k, i) => <g key={k}><rect x={178 - (i % 2) * 6} y={k - 100} width={92} height={78} rx={38} fill={da} />{gia && <path d={`M214 ${k - 78} q8 16 0 34`} fill="none" strokeWidth={2.5} opacity={0.5} />}</g>)}
    <path d={`M-196 560 Q-290 400 ${-262 + ngonCai * 0.4} 210 Q${-250 + ngonCai} 130 ${-206 + ngonCai} 150 Q${-176 + ngonCai} 176 -190 260 Q-196 380 -110 470Z`} fill={da} />
  </g>
);

/* ---------- người vẽ sẵn trong nền (cùng màu áo với CAST ở script dựng) ---------- */
export const LONG: CharacterLook = { hair: "short", hairColor: "#1F1A24", shirt: "#2F7E86", pants: "#3A3A46" };
export const DAN: CharacterLook = { hair: "long", hairColor: "#2A1C1A", shirt: "#E0A030", pants: "#E9E0CC" };
export const VUNG: CharacterLook = { hair: "haiBim", hairColor: "#1F1A24", shirt: "#F08FB0", robe: "#F08FB0", pants: "#F4E4D8", child: true, tie: "#E0342C" };
export const ME: CharacterLook = { hair: "greyBun", hairColor: "#E6E2DA", shirt: "#8C5468", pants: "#4A4044", trim: "#D9C0A0", wrinkles: true, hunch: true, skin: "#EBC9AA" };
export const BA_NAM: CharacterLook = { hair: "greyBun", hairColor: "#B9B4AC", shirt: "#5E7CA0", pants: "#3B3540", wrinkles: true, build: "stout", skin: "#E6C2A0" };
export const ONG: CharacterLook = { hair: "short", hairColor: "#ECE8E0", shirt: "#6E4B30", pants: "#5A3E2A", wrinkles: true, gaunt: true, skin: "#E6C6A6" };
export const Ng: React.FC<{ look: CharacterLook; x: number; y: number; size: number; e?: React.ComponentProps<typeof Character>["expression"]; p?: React.ComponentProps<typeof Character>["pose"]; flip?: boolean; talk?: boolean; back?: boolean; mo?: number; r?: number; seed?: number }> = ({ look, x, y, size, e = "neutral", p = "idle", flip, talk, back, mo = 1, r = 0, seed = 3 }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={mo}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={look} expression={e} pose={p} flip={flip} talk={talk} back={back} seed={seed} /></svg></g>
);

/** ÔNG ĐỘ (bố Long, mất mười năm): sáu mươi, tóc muối tiêu cắt ngắn, KHÔNG mũ; áo bộ đội cũ cổ bẻ, hai túi ngực, vai bạc trắng, tay áo xắn, dép cao su.
 *  Nghiêm mà thương. x,y = chân, size = cao (khung người 200x400 như Character). gio 0..1 = giơ tay chỉ sang TRÁI khung hình; noi 0..1 = hé miệng */
export const BoDo: React.FC<{ x: number; y: number; size: number; gio?: number; noi?: number; f: number; mo?: number; tre?: boolean }> = ({ x, y, size, gio = 0, noi = 0, f, mo = 1, tre }) => {
  const ao = "#8B966C", bac = "#C3C8AC", dam = "#6E7A54", da = "#E3BF9C", k = size / 400;
  const nhip = Math.sin(f / 16) * 1.4, goc = 6 + gio * 90;
  const chop = f % 120 < 4 && f > 10 ? 0.15 : 1;
  const st = { stroke: LN, strokeWidth: 3, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x - 100 * k} ${y - size}) scale(${k})`} opacity={mo}>
      <ellipse cx={100} cy={386} rx={48} ry={8} fill="#000" opacity={0.25} />
      <g {...st}>
        <rect x={71} y={250} width={26} height={122} rx={4} fill="#59633F" /><rect x={103} y={250} width={26} height={122} rx={4} fill="#59633F" />
        <ellipse cx={82} cy={376} rx={19} ry={9} fill={da} /><ellipse cx={118} cy={376} rx={19} ry={9} fill={da} />
        <path d="M64 381 h36 M100 381 h36 M72 370 l18 9 M90 370 l-16 9 M108 370 l18 9 M126 370 l-16 9" stroke="#1E1A1E" strokeWidth={5} fill="none" />
      </g>
      <g transform={`translate(0 ${nhip})`}>
        <g transform="rotate(-5 138 146)" {...st}><rect x={130} y={140} width={21} height={78} rx={9} fill={ao} /><rect x={129} y={206} width={23} height={14} rx={4} fill={dam} /><rect x={133} y={218} width={15} height={26} rx={7} fill={da} /><circle cx={140.5} cy={247} r={10} fill={da} /></g>
        <path d="M57 136 Q100 123 143 136 L149 264 L51 264Z" fill={ao} {...st} />
        <path d="M57 136 Q100 123 143 136 L144 160 Q126 146 116 134 L84 134 Q74 146 56 160Z" fill={bac} opacity={0.9} />
        <path d="M62 142 l16 -4 M128 139 l12 4 M60 152 l10 -4" stroke="#E4E6D6" strokeWidth={2.5} opacity={0.8} />
        <path d="M100 150 V262" stroke={LN} strokeWidth={2.5} />
        {[168, 192, 216, 240].map((b) => <circle key={b} cx={105} cy={b} r={2.8} fill="#4A5234" stroke={LN} strokeWidth={1} />)}
        {[62, 112].map((a) => <g key={a} {...st} strokeWidth={2.2}><rect x={a} y={176} width={28} height={30} rx={2} fill={ao} /><path d={`M${a - 1} 174 h30 v8 l-15 7 l-15 -7Z`} fill={dam} /><circle cx={a + 14} cy={183} r={1.8} fill={LN} stroke="none" /></g>)}
        <path d="M120 222 h18 v16 h-18Z" fill="#9AA47C" stroke={LN} strokeWidth={1.8} strokeDasharray="3 2" />
        <rect x={91} y={116} width={18} height={22} fill={da} {...st} strokeWidth={2.5} />
        <path d="M88 128 L70 138 L84 156 L100 142 L116 156 L130 138 L112 128 L100 141Z" fill={bac} {...st} strokeWidth={2.5} />
        {/* đầu */}
        <circle cx={100} cy={84} r={50} fill={da} {...st} />
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.08} />
        <path d="M51 82 Q46 32 100 29 Q154 32 149 82 Q146 66 138 58 Q120 50 100 52 Q78 50 62 58 Q54 66 51 82Z" fill={tre ? "#2A2628" : "#6B676C"} {...st} />
        {!tre && <path d="M52 80 Q50 62 60 52 L64 57 Q56 66 54 80Z M148 80 Q150 62 140 52 L136 57 Q144 66 146 80Z M78 36 q10 -4 18 -3 M108 33 q12 1 20 7" fill="#D8D4CE" stroke="#D8D4CE" strokeWidth={2} />}
        {!tre && <g stroke={LN} strokeWidth={2} fill="none" opacity={0.45} strokeLinecap="round"><path d="M80 64 Q100 60 120 64" /><path d="M68 100 Q71 114 80 121 M132 100 Q129 114 120 121" /><path d="M71 92 l-7 3 M129 92 l7 3" /></g>}
        <path d="M75 76 Q84 71 93 75 M107 75 Q116 71 125 76" stroke={tre ? "#2A2628" : "#4A464A"} strokeWidth={5} fill="none" strokeLinecap="round" />
        <g fill={LN}><ellipse cx={85} cy={88} rx={4.6} ry={5.6 * chop} /><ellipse cx={115} cy={88} rx={4.6} ry={5.6 * chop} /></g>
        {chop === 1 && <g fill="#fff"><circle cx={86.6} cy={86} r={1.7} /><circle cx={116.6} cy={86} r={1.7} /></g>}
        <path d="M78 97 q7 3 13 0 M109 97 q7 3 13 0" stroke={LN} strokeWidth={1.8} fill="none" opacity={0.4} />
        <path d="M99 94 q-5 8 3 9" stroke={LN} strokeWidth={2} fill="none" opacity={0.5} />
        {noi > 0.05 ? <ellipse cx={100} cy={115} rx={8} ry={1.5 + noi * 2.6} fill="#4A1E24" stroke={LN} strokeWidth={2.5} /> : <path d="M90 114 Q100 112.5 110 114" stroke={LN} strokeWidth={3} fill="none" strokeLinecap="round" />}
        {/* tay chỉ: giơ sang trái khung hình, xắn tay áo, ngón trỏ duỗi */}
        <g transform={`rotate(${goc} 62 146)`} {...st}>
          <rect x={51} y={139} width={22} height={74} rx={10} fill={ao} /><path d="M53 146 q9 -8 18 0 v12 q-9 -6 -18 0Z" fill={bac} stroke="none" />
          <rect x={50} y={202} width={24} height={14} rx={4} fill={dam} /><rect x={54} y={215} width={16} height={30} rx={7} fill={da} />
          <circle cx={62} cy={250} r={10.5} fill={da} />{gio > 0.4 && <><rect x={57} y={254} width={9} height={25} rx={4.5} fill={da} strokeWidth={2.4} /><path d="M66 252 h6 M66 247 h6" strokeWidth={2} /></>}
        </g>
      </g>
    </g>
  );
};
/** ÔNG NỘI ngồi ghế (áo nâu mặc ở nhà, râu thưa bạc): x,y = chỗ chân chạm sàn */
export const OngNgoi: React.FC<{ x: number; y: number; s?: number; mo?: number }> = ({ x, y, s = 1, mo = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={mo}>
    <Ng look={ONG} x={0} y={-60} size={520} p="sit" />
    <g {...S} strokeWidth={4}><path d="M-66 -190 Q-74 -80 -62 -16 H-14 L-8 -186Z" fill="#5A3E2A" /><path d="M66 -190 Q74 -80 62 -16 H14 L8 -186Z" fill="#5A3E2A" /><ellipse cx={-40} cy={-10} rx={32} ry={12} fill="#3A2A20" /><ellipse cx={40} cy={-10} rx={32} ry={12} fill="#3A2A20" /></g>
    <path d="M-12 -337 q4 30 12 44 q8 -14 12 -44" stroke="#ECE8E0" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M0 -337 v36" stroke="#ECE8E0" strokeWidth={4} strokeLinecap="round" />
  </g>
);
/** Pháo hoa: (x,y) tâm; t0 = khung nổ */
export const PhaoHoa: React.FC<{ x: number; y: number; r: number; c: string; f: number; t0: number }> = ({ x, y, r, c, f, t0 }) => {
  const t = ((f - t0 + 1200) % 75) / 75; if (f < t0) return null;
  return <g opacity={1 - t} stroke={c} strokeWidth={r / 26} strokeLinecap="round">{Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2, d = r * Math.sqrt(t), e = d * 0.72; return <path key={i} d={`M${x + Math.cos(a) * e} ${y + Math.sin(a) * e + t * t * r * 0.25} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d + t * t * r * 0.3}`} />; })}</g>;
};
