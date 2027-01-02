import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { FONT } from "./Overlays";

/* "Mở canh hầu cầu cháu trai, Chầu gọi tên đứa cháu gái đã đem cho" (15/12/2026), loạt Mười canh hầu số 2.
 * Vụ Bản, Nam Định; làng, đền bà Vang, người là DỰNG (không vẽ đền Khâm Sai thật ở Phủ Dầy).
 * CHẦU ĐỆ TỨ KHÂM SAI: áo vàng, khăn vàng, kiếm lệnh, cờ lệnh, cuốn sổ ánh vàng (nguồn: docs/DINH-HUONG-KENH.md mục 4).
 * BÉ THÓC: bé gái 5 tuổi, áo cánh nâu vá, tóc cắt ngắn, ôm cái bát không; hiền, không ghê. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const VANG = "#E9B730";
const VANG_N = "#FFE9A0";
const SON = "#9C2419";
const SON_D = "#4E120D";
const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const useUid = (p: string) => `${p}${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;

/* ---------- đồ dùng chung ---------- */

/** vầng sáng mềm (screen) */
const Sang: React.FC<{ x: number; y: number; r: number; c?: string; k?: number; ry?: number }> = ({ x, y, r, c = "#FFB040", k = 0.5, ry }) => {
  const id = useUid("ctS");
  const f = useCurrentFrame();
  const fl = 1 + Math.sin(f / 4.1 + x) * 0.03 + Math.sin(f / 9.3) * 0.03;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={c} stopOpacity={k} />
          <stop offset="40%" stopColor={c} stopOpacity={k * 0.42} />
          <stop offset="100%" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={r * fl} ry={(ry ?? r) * fl} fill={`url(#${id})`} />
    </g>
  );
};

/** tối dần ra mép, giữ sáng quanh (x, y) */
const Toi: React.FC<{ x?: number; y?: number; k?: number; c?: string; r?: number }> = ({ x = 50, y = 45, k = 0.75, c = "#0A0406", r = 72 }) => {
  const id = useUid("ctT");
  return (
    <g>
      <defs>
        <radialGradient id={id} cx={`${x}%`} cy={`${y}%`} r={`${r}%`}>
          <stop offset="25%" stopColor={c} stopOpacity={0} />
          <stop offset="100%" stopColor={c} stopOpacity={k} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
    </g>
  );
};

const Dai: React.FC<{ a: string; b: string; m?: string; y?: number; h?: number }> = ({ a, b, m, y = 0, h = H }) => {
  const id = useUid("ctD");
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={a} />
          {m && <stop offset="55%" stopColor={m} />}
          <stop offset="100%" stopColor={b} />
        </linearGradient>
      </defs>
      <rect y={y} width={W} height={h} fill={`url(#${id})`} />
    </g>
  );
};

/** nến: (x, y) = đáy; lean = độ ngả ngọn lửa (độ); on 0..1 */
const Nen: React.FC<{ x: number; y: number; h?: number; s?: number; lean?: number; on?: number; do_?: boolean }> = ({ x, y, h = 90, s = 1, lean = 0, on = 1, do_ }) => {
  const f = useCurrentFrame();
  const fl = 1 + Math.sin(f / 2.9 + x) * 0.1 + Math.sin(f / 6.7 + x * 2) * 0.07;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-20 0 L20 0 L14 -12 L-14 -12Z" fill={VANG} stroke={LINE} strokeWidth={2.5} />
      <rect x={-9} y={-h - 10} width={18} height={h} rx={3} fill={do_ ? "#C8322A" : "#F2E2B8"} stroke={LINE} strokeWidth={2.5} />
      <line x1={0} y1={-h - 10} x2={0} y2={-h - 20} stroke="#2A1A10" strokeWidth={3} />
      {on > 0.02 && (
        <g transform={`translate(0 ${-h - 18}) rotate(${lean + Math.sin(f / 5 + x) * 3}) scale(${on} ${on * fl})`}>
          <path d="M0 4 Q-15 -14 0 -50 Q15 -14 0 4Z" fill="#FF9A2A" />
          <path d="M0 2 Q-8 -12 0 -34 Q8 -12 0 2Z" fill="#FFF0B0" />
        </g>
      )}
      {on <= 0.02 && <path d={`M0 ${-h - 22} q${Math.sin(f / 8 + x) * 10} -30 ${Math.sin(f / 10 + x) * 14} -70`} stroke="#B8B0A8" strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" />}
    </g>
  );
};

/** khói trầm: n cụm bay lên từ (x, y), cao h */
const Khoi: React.FC<{ x: number; y: number; h?: number; n?: number; w?: number; c?: string; k?: number }> = ({ x, y, h = 420, n = 5, w = 30, c = "#F0E4D0", k = 0.3 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f * 0.8 + (i * 130) / n) % 130) / 130;
        return <ellipse key={i} cx={x + Math.sin(f / 16 + i * 1.7) * w * (0.4 + t)} cy={y - t * h} rx={w * (0.4 + t * 1.3)} ry={w * (0.7 + t)} fill={c} opacity={k * (1 - t) * Math.min(1, t * 6)} />;
      })}
    </g>
  );
};

/** hạt bụi vàng lơ lửng */
const Hat: React.FC<{ n?: number; c?: string; k?: number }> = ({ n = 22, c = "#FFD870", k = 0.6 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const y = H - ((f * (0.7 + (i % 5) * 0.25) + i * 173) % (H + 100));
        return <circle key={i} cx={((i * 211) % W) + Math.sin(f / 24 + i) * 26} cy={y} r={2.5 + (i % 3) * 1.6} fill={c} opacity={k * (0.45 + 0.55 * Math.sin(f / 13 + i * 2))} />;
      })}
    </g>
  );
};

const MuaRoi: React.FC<{ n?: number; x0?: number; x1?: number; y0?: number; y1?: number; k?: number }> = ({ n = 60, x0 = 0, x1 = W, y0 = 0, y1 = H, k = 0.4 }) => {
  const f = useCurrentFrame();
  const w = x1 - x0;
  const h = y1 - y0;
  return (
    <g opacity={k} stroke="#C8DCEC" strokeWidth={3} strokeLinecap="round">
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + ((i * 157 + f * 9) % w);
        const y = y0 + ((i * 263 + f * 46) % Math.max(60, h - 60));
        return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 54} />;
      })}
    </g>
  );
};

/* ---------- CHẦU ĐỆ TỨ KHÂM SAI ----------
 * (x, y) = gấu áo. s=1 cao ~1180. pose: "lenh" (kiếm lệnh + cờ lệnh) · "so" (tay mở cuốn sổ sáng) · "ngoi" (ngồi lật sổ, cao ~820).
 * hien: hiện dần từ khói · bong: chỉ là bóng vàng mờ · mo: mặt nhòa trong sương (giấc mơ) */
export const ChauDeTu: React.FC<{ x: number; y: number; s?: number; pose?: "lenh" | "so" | "ngoi"; hien?: boolean; bong?: boolean; mo?: boolean }> = ({ x, y, s = 1, pose = "lenh", hien, bong, mo }) => {
  const f = useCurrentFrame();
  const id = useUid("ctC");
  const a = (hien ? interpolate(f, [6, 70], [0, 1], cl) : 1) * (bong ? 0.34 + 0.05 * Math.sin(f / 20) : 1);
  const sw = Math.sin(f / 26) * 7;
  const br = 1 + Math.sin(f / 30) * 0.02;
  const ngoi = pose === "ngoi";
  const dy = ngoi ? 330 : 0;
  const da = "#F3D8BC";
  const tay = (d: string) => <path d={d} fill={`url(#${id}a)`} stroke="#7A4A08" strokeWidth={5} strokeLinejoin="round" />;
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id={`${id}h`} cx="50%" cy="42%" r="56%">
          <stop offset="0%" stopColor="#FFF6D0" stopOpacity={0.95} />
          <stop offset="38%" stopColor="#FFC840" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#E07A10" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFDF5E" />
          <stop offset="55%" stopColor="#EDB324" />
          <stop offset="100%" stopColor="#BE7A12" />
        </linearGradient>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B4700C" stopOpacity={0.55} />
          <stop offset="30%" stopColor="#FFF0A0" stopOpacity={0.15} />
          <stop offset="70%" stopColor="#FFF0A0" stopOpacity={0.15} />
          <stop offset="100%" stopColor="#B4700C" stopOpacity={0.55} />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 600 * s} rx={600 * s * br} ry={860 * s * br} fill={`url(#${id}h)`} style={{ mixBlendMode: "screen" }} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {/* hào quang tròn, tia */}
        <g transform={`translate(0 ${-1000 + dy})`}>
          {Array.from({ length: 24 }).map((_, i) => (
            <path key={i} d={`M-7 -226 L0 ${i % 2 ? -292 : -330} L7 -226Z`} fill="#FFE088" opacity={0.75} transform={`rotate(${i * 15 + f * 0.12})`} />
          ))}
          <circle r={216} fill="#FFF4C8" opacity={0.28} />
          <circle r={216} fill="none" stroke="#FFD860" strokeWidth={8} />
          <circle r={196} fill="none" stroke="#FFF2B8" strokeWidth={3} />
        </g>
        {ngoi ? (
          /* thân dưới ngồi xếp, vạt áo trải rộng */
          <g>
            <path d={`M-150 -330 Q-330 -250 -380 -40 Q-200 ${30 + sw} 0 20 Q200 ${30 - sw} 380 -40 Q330 -250 150 -330Z`} fill={`url(#${id}a)`} stroke="#7A4A08" strokeWidth={6} />
            <path d="M-372 -60 Q-190 0 0 -8 Q190 0 372 -60" stroke={SON} strokeWidth={22} fill="none" />
            <path d="M-366 -84 Q-190 -26 0 -34 Q190 -26 366 -84" stroke="#FFF0B0" strokeWidth={5} fill="none" strokeDasharray="16 10" />
            <path d="M-120 -280 Q-200 -180 -210 -60 M120 -280 Q200 -180 210 -60 M0 -260 L0 -50" stroke="#A86A10" strokeWidth={5} fill="none" opacity={0.6} />
          </g>
        ) : (
          <g>
            {/* vạt sau bay nhẹ */}
            <path d={`M-150 -640 Q-330 -300 ${-340 + sw * 2} -30 L${340 + sw * 2} -30 Q330 -300 150 -640Z`} fill="#A8640C" stroke="#7A4A08" strokeWidth={5} />
            {/* áo dài chính */}
            <path d={`M-150 -700 Q-230 -340 ${-262 + sw} 0 Q0 ${36 + sw * 0.4} ${262 + sw} 0 Q230 -340 150 -700Z`} fill={`url(#${id}a)`} stroke="#7A4A08" strokeWidth={6} />
            <path d={`M-150 -700 Q-230 -340 ${-262 + sw} 0 Q0 ${36 + sw * 0.4} ${262 + sw} 0 Q230 -340 150 -700Z`} fill={`url(#${id}v)`} />
            {/* gấu áo: dải son thêu sóng vàng */}
            <path d={`M${-256 + sw} -78 Q0 ${-42 + sw * 0.4} ${256 + sw} -78 L${262 + sw} 0 Q0 ${36 + sw * 0.4} ${-262 + sw} 0Z`} fill={SON} stroke="#7A4A08" strokeWidth={4} />
            {Array.from({ length: 9 }).map((_, i) => (
              <path key={i} d={`M${-228 + i * 52 + sw} ${-22 + Math.sin((i / 8) * Math.PI) * 20} q13 -34 26 0 q13 26 26 -4`} stroke="#FFD860" strokeWidth={5} fill="none" />
            ))}
            {/* thêu phượng hai bên vạt */}
            {[-1, 1].map((k) => (
              <g key={k} transform={`translate(${k * 116 + sw * 0.6} -300) scale(${k} 1)`} stroke="#B8341C" strokeWidth={6} fill="none" strokeLinecap="round">
                <path d="M-30 -120 q34 -30 50 6 q10 34 -22 52 q-40 24 -22 70 q16 36 56 26" />
                <path d="M0 -64 q50 -10 66 36 M-8 -34 q44 4 52 48 M-14 2 q30 12 32 50" strokeWidth={4} />
                <circle cx={-18} cy={-116} r={5} fill="#B8341C" />
              </g>
            ))}
            {/* vạt giữa + dải đai */}
            <path d={`M-44 -650 L-56 ${-110} Q0 -90 56 -110 L44 -650Z`} fill="#FFF0BC" stroke="#A86A10" strokeWidth={4} opacity={0.95} />
            <path d={`M-18 -640 Q${-26 + sw} -400 ${-30 + sw} -190 M18 -640 Q${26 + sw} -400 ${30 + sw} -170`} stroke={SON} strokeWidth={18} fill="none" strokeLinecap="round" />
            {[-30, 30].map((k) => [-10, 0, 10].map((d) => <line key={`${k}${d}`} x1={k + sw} y1={-185} x2={k + d + sw} y2={-130} stroke="#FFD860" strokeWidth={5} />))}
          </g>
        )}
        <g transform={`translate(0 ${dy})`}>
          {/* thân trên */}
          <path d="M-150 -640 Q-176 -790 -124 -862 Q0 -896 124 -862 Q176 -790 150 -640Z" fill={`url(#${id}a)`} stroke="#7A4A08" strokeWidth={6} />
          {/* đai ngọc */}
          <path d="M-158 -672 Q0 -640 158 -672 L160 -622 Q0 -590 -160 -622Z" fill={SON} stroke="#5A1A08" strokeWidth={4} />
          {[-118, -60, 0, 60, 118].map((cx, i) => <rect key={cx} x={cx - 18} y={-650 - Math.abs(i - 2) * 7} width={36} height={26} rx={5} fill={i === 2 ? "#7AD0B0" : "#FFD860"} stroke="#7A4A08" strokeWidth={3} />)}
          {/* vân kiên bốn cánh */}
          <path d="M-136 -858 Q-150 -776 -84 -770 Q-62 -712 0 -742 Q62 -712 84 -770 Q150 -776 136 -858 Q0 -900 -136 -858Z" fill={SON} stroke="#FFD860" strokeWidth={8} strokeLinejoin="round" />
          <path d="M-104 -840 q10 40 44 44 M104 -840 q-10 40 -44 44 M-30 -782 q30 26 60 0" stroke="#FFD860" strokeWidth={5} fill="none" />
          <path d="M-46 -888 L0 -806 L46 -888" stroke="#FFF6DC" strokeWidth={16} fill="none" strokeLinejoin="round" />
          <path d="M-46 -888 L0 -806 L46 -888" stroke="#A86A10" strokeWidth={3} fill="none" />
          {/* chuỗi ngọc */}
          {Array.from({ length: 13 }).map((_, i) => {
            const t = (i / 12) * Math.PI;
            return <circle key={i} cx={-Math.cos(t) * 78} cy={-846 + Math.sin(t) * 84} r={8} fill={i === 6 ? "#E04030" : "#FFFDF0"} stroke="#A86A10" strokeWidth={2} />;
          })}

          {pose === "lenh" && (
            <g>
              {/* tay trái (bên trái khung): kiếm lệnh dựng trước vai */}
              <g transform={`rotate(${Math.sin(f / 34) * 1.6} -190 -560)`}>
                <path d="M-206 -560 L-206 -1190 L-190 -1236 L-174 -1190 L-174 -560Z" fill="#F4F8FA" stroke="#5A6A78" strokeWidth={4} />
                <line x1={-190} y1={-580} x2={-190} y2={-1196} stroke="#9CB0C0" strokeWidth={4} />
                <rect x={-244} y={-566} width={108} height={22} rx={8} fill="#FFD860" stroke="#7A4A08" strokeWidth={4} />
                <rect x={-203} y={-546} width={26} height={96} rx={8} fill={SON} stroke="#5A1A08" strokeWidth={4} />
                <path d={`M-190 -450 q${-12 + sw} 50 ${-4 + sw} 96`} stroke="#E04030" strokeWidth={14} fill="none" strokeLinecap="round" />
              </g>
              {tay("M-124 -850 Q-292 -760 -296 -560 Q-290 -440 -210 -440 Q-150 -470 -146 -540 Q-160 -640 -96 -720Z")}
              <path d="M-298 -520 Q-260 -420 -196 -440" stroke={SON} strokeWidth={14} fill="none" />
              <ellipse cx={-190} cy={-506} rx={30} ry={26} fill={da} stroke={LINE} strokeWidth={4} />
              {/* tay phải (bên phải khung): cờ lệnh giơ */}
              <g transform={`translate(262 -760) rotate(${6 + Math.sin(f / 30) * 1.4})`}>
                <rect x={-8} y={-430} width={16} height={720} rx={6} fill={SON} stroke="#5A1A08" strokeWidth={4} />
                <path d="M0 -486 L18 -446 L0 -424 L-18 -446Z" fill="#FFE070" stroke="#7A4A08" strokeWidth={4} />
                {(() => {
                  const w1 = Math.sin(f / 8) * 12;
                  const w2 = Math.sin(f / 8 + 1.1) * 16;
                  return (
                    <g>
                      <path d={`M8 -420 Q90 ${-440 + w1} 170 ${-412 + w2} L262 ${-392 + w2} L226 ${-348 + w2} L266 ${-304 + w2} L222 ${-262 + w2} L256 ${-216 + w2} L168 ${-206 + w2} Q90 ${-234 + w1} 8 -210Z`} fill={SON} stroke="#5A1A08" strokeWidth={5} strokeLinejoin="round" />
                      <path d={`M8 -400 Q90 ${-420 + w1} 196 ${-386 + w2} L200 ${-238 + w2} Q90 ${-254 + w1} 8 -230Z`} fill="#FFCF3C" stroke="#A86A10" strokeWidth={3} />
                      <circle cx={104} cy={-322 + w1} r={48} fill={SON} />
                      <text x={104} y={-304 + w1} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#FFE9A0">LỆNH</text>
                    </g>
                  );
                })()}
              </g>
              {tay("M124 -850 Q250 -850 330 -770 Q362 -690 316 -640 Q262 -630 226 -676 Q170 -700 96 -700Z")}
              <path d="M338 -742 Q350 -664 300 -636" stroke={SON} strokeWidth={14} fill="none" />
              <ellipse cx={268} cy={-724} rx={30} ry={26} fill={da} stroke={LINE} strokeWidth={4} />
            </g>
          )}
          {(pose === "so" || ngoi) && (
            <g transform={ngoi ? "translate(0 40)" : undefined}>
              {tay("M-124 -850 Q-280 -740 -236 -560 Q-190 -490 -112 -520 L-100 -590 Q-150 -640 -90 -720Z")}
              {tay("M124 -850 Q280 -740 236 -560 Q190 -490 112 -520 L100 -590 Q150 -640 90 -720Z")}
              {/* cuốn sổ mở, trang phát sáng */}
              <g transform="translate(0 -540)">
                <ellipse cx={0} cy={-20} rx={320} ry={180} fill="#FFE890" opacity={0.35 + 0.08 * Math.sin(f / 9)} style={{ mixBlendMode: "screen" }} />
                <path d="M-186 -54 Q-92 -92 0 -50 Q92 -92 186 -54 L206 66 Q98 28 0 70 Q-98 28 -206 66Z" fill={SON} stroke="#5A1A08" strokeWidth={5} strokeLinejoin="round" />
                <path d="M-172 -62 Q-88 -98 0 -56 L0 56 Q-92 18 -190 52Z" fill="#FFFBE4" stroke="#A86A10" strokeWidth={4} />
                <path d="M172 -62 Q88 -98 0 -56 L0 56 Q92 18 190 52Z" fill="#FFF6CE" stroke="#A86A10" strokeWidth={4} />
                {[0, 1, 2, 3].map((i) => (
                  <g key={i} stroke="#B8862A" strokeWidth={5} opacity={0.75} fill="none">
                    <path d={`M${-158 - i * 4} ${-42 + i * 22} Q-86 ${-74 + i * 22} -22 ${-40 + i * 22}`} />
                    {i < 2 && <path d={`M${158 + i * 4} ${-42 + i * 22} Q86 ${-74 + i * 22} 22 ${-40 + i * 22}`} />}
                  </g>
                ))}
                {/* trang đang lật */}
                {ngoi && (
                  <path d={`M0 -56 Q${Math.cos(f / 16) * 90} ${-130 - Math.abs(Math.sin(f / 16)) * 30} ${Math.cos(f / 16) * 170} ${-90 - Math.abs(Math.sin(f / 16)) * 70} L${Math.cos(f / 16) * 186} ${30 - Math.abs(Math.sin(f / 16)) * 70} Q${Math.cos(f / 16) * 90} ${-20} 0 56Z`} fill="#FFFDF0" stroke="#A86A10" strokeWidth={4} opacity={0.95} />
                )}
                <ellipse cx={-196} cy={30} rx={28} ry={24} fill={da} stroke={LINE} strokeWidth={4} />
                <ellipse cx={196} cy={30} rx={28} ry={24} fill={da} stroke={LINE} strokeWidth={4} />
              </g>
            </g>
          )}
          {/* cổ, mặt: người phụ nữ chừng bốn mươi, nghiêm mà thương */}
          <path d="M-26 -930 L26 -930 L30 -872 Q0 -850 -30 -872Z" fill="#E6C4A4" stroke={LINE} strokeWidth={4} />
          <path d="M-82 -1030 Q-86 -930 -44 -900 Q0 -874 44 -900 Q86 -930 82 -1030 Q70 -1096 0 -1098 Q-70 -1096 -82 -1030Z" fill={da} stroke={LINE} strokeWidth={5} />
          <path d="M48 -1090 Q92 -1050 76 -950 Q62 -900 14 -888 Q60 -950 48 -1090Z" fill="#C88A5A" opacity={0.2} />
          {!mo && !bong ? (
            <g>
              <path d="M-58 -1022 Q-38 -1038 -16 -1024 M16 -1024 Q38 -1038 58 -1022" stroke="#2A1A14" strokeWidth={6} fill="none" strokeLinecap="round" />
              {[-1, 1].map((k) => (
                <g key={k} transform={`translate(${k * 37} -992)`}>
                  <path d="M-20 2 Q0 -15 20 0 Q4 11 -20 2Z" fill="#FFFDF6" stroke={LINE} strokeWidth={3} transform={`scale(${k} 1)`} />
                  <circle cx={0} cy={-2} r={7} fill="#2A1408" />
                  <circle cx={2} cy={-5} r={2.2} fill="#FFF" />
                  <path d="M-21 1 Q0 -17 23 -4" stroke="#1A100C" strokeWidth={5} fill="none" strokeLinecap="round" transform={`scale(${k} 1)`} />
                </g>
              ))}
              <path d="M-2 -984 q-9 26 5 30" stroke="#B88058" strokeWidth={4} fill="none" strokeLinecap="round" />
              <path d="M-19 -930 Q-8 -938 0 -933 Q8 -938 19 -930 Q0 -914 -19 -930Z" fill="#B8281E" stroke="#6A1410" strokeWidth={2.5} />
              <ellipse cx={-52} cy={-954} rx={15} ry={9} fill="#E88A70" opacity={0.35} />
              <ellipse cx={52} cy={-954} rx={15} ry={9} fill="#E88A70" opacity={0.35} />
            </g>
          ) : (
            <ellipse cx={0} cy={-980} rx={84} ry={110} fill="#FFF6D8" opacity={0.75} />
          )}
          {/* hoa tai vàng */}
          {[-88, 88].map((cx) => <g key={cx}><circle cx={cx} cy={-962} r={9} fill="#FFD860" stroke="#7A4A08" strokeWidth={3} /><path d={`M${cx} -953 l0 34`} stroke="#FFD860" strokeWidth={5} /><circle cx={cx} cy={-914} r={7} fill="#E04030" /></g>)}
          {/* tóc + khăn vấn vàng nhiều nếp, trâm phượng */}
          <path d="M-86 -1020 Q-92 -1092 0 -1108 Q92 -1092 86 -1020 Q52 -1076 0 -1076 Q-52 -1076 -86 -1020Z" fill="#1E1212" stroke={LINE} strokeWidth={3} />
          <path d="M-124 -1072 Q-140 -1168 0 -1176 Q140 -1168 124 -1072 Q70 -1108 0 -1108 Q-70 -1108 -124 -1072Z" fill="#F6C432" stroke="#7A4A08" strokeWidth={6} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${-124 + i * 6} ${-1092 - i * 20} Q0 ${-1138 - i * 12} ${124 - i * 6} ${-1092 - i * 20}`} stroke="#B87A14" strokeWidth={5} fill="none" />)}
          <g transform="translate(0 -1132)">
            <path d="M0 -70 Q34 -40 26 0 Q0 18 -26 0 Q-34 -40 0 -70Z" fill="#FFE27A" stroke="#7A4A08" strokeWidth={4} />
            <circle cy={-22} r={12} fill="#E04030" stroke="#7A1408" strokeWidth={3} />
            {[-1, 1].map((k) => <path key={k} d={`M${k * 24} -14 Q${k * 70} -60 ${k * 96} -30 Q${k * 70} -24 ${k * 44} 6Z`} fill="#FFD860" stroke="#7A4A08" strokeWidth={4} />)}
          </g>
          {[-1, 1].map((k) => [0, 1].map((i) => <path key={`${k}${i}`} d={`M${k * (112 - i * 12)} -1074 q${k * 8 + sw * 0.5} 56 ${k * 2 + sw * 0.6} ${110 + i * 26}`} stroke="#FFE9A0" strokeWidth={5} fill="none" strokeDasharray="3 9" strokeLinecap="round" />))}
        </g>
        {/* chân tan vào khói trầm */}
        {!ngoi && Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={-300 + i * 100 + Math.sin(f / 22 + i) * 26} cy={6 - (i % 2) * 34} rx={150} ry={52} fill="#FFF0D0" opacity={0.36} />)}
      </g>
    </g>
  );
};

/* ---------- BÉ THÓC ----------
 * (x, y) = bàn chân. s=1 cao ~400 (như nhân vật thường). chia: hai tay chìa bát ra · cuoi · nhat: tan dần như hơi nóng (từ khung nhat) · xoi: bát đã có xôi */
export const BeThoc: React.FC<{ x: number; y: number; s?: number; flip?: boolean; chia?: boolean; cuoi?: boolean; nhat?: number; xoi?: boolean; boi?: boolean }> = ({ x, y, s = 1, flip, chia, cuoi, nhat, xoi, boi }) => {
  const f = useCurrentFrame();
  const a = nhat != null ? interpolate(f, [nhat, nhat + 70], [1, 0], cl) : 1;
  const up = nhat != null ? interpolate(f, [nhat, nhat + 70], [0, 30], cl) : 0;
  const bob = Math.sin(f / 14) * 1.6;
  const bl = f % 110 < 4 ? 0.15 : 1;
  const DA = "#EFCFB0";
  const AO = "#7C5638";
  return (
    <g opacity={a}>
      <Sang x={x} y={y - 190 * s} r={260 * s} c="#FFDCA0" k={0.4 * a} />
      <g transform={`translate(${x} ${y - up}) scale(${s * (flip ? -1 : 1)} ${s}) translate(-100 -384)`}>
        <ellipse cx={100} cy={386} rx={46} ry={7} fill="#000" opacity={0.2} />
        <g transform={`translate(0 ${bob})`}>
          {/* chân trần */}
          {[76, 106].map((cx) => (
            <g key={cx}>
              <rect x={cx} y={318} width={20} height={58} rx={8} fill={DA} stroke={LINE} strokeWidth={3} />
              <ellipse cx={cx + 8} cy={378} rx={17} ry={9} fill={DA} stroke={LINE} strokeWidth={2.5} />
            </g>
          ))}
          {/* quần nâu ngắn */}
          <path d="M66 282 L134 282 L138 342 L104 342 L100 310 L96 342 L62 342Z" fill="#3E3028" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
          {/* áo cánh nâu, vá khuỷu và vạt */}
          <path d="M66 196 Q100 186 134 196 L142 298 L58 298Z" fill={AO} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
          <path d="M100 192 L100 298" stroke="#4A3020" strokeWidth={2.5} />
          {[214, 240, 266].map((cy) => <circle key={cy} cx={104} cy={cy} r={3} fill="#D8B880" stroke={LINE} strokeWidth={1.2} />)}
          <g transform="translate(112 262) rotate(8)"><rect width={24} height={22} fill="#A8784C" stroke="#E8D0A0" strokeWidth={2} strokeDasharray="4 3" /></g>
          {/* tay ôm / chìa bát */}
          {chia ? (
            <g>
              <path d="M70 208 Q52 244 96 246 M130 208 Q148 244 104 246" stroke={LINE} strokeWidth={23} fill="none" strokeLinecap="round" />
              <path d="M70 208 Q52 244 96 246 M130 208 Q148 244 104 246" stroke={AO} strokeWidth={17} fill="none" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <path d="M68 208 Q44 250 88 264 M132 208 Q156 250 112 264" stroke={LINE} strokeWidth={23} fill="none" strokeLinecap="round" />
              <path d="M68 208 Q44 250 88 264 M132 208 Q156 250 112 264" stroke={AO} strokeWidth={17} fill="none" strokeLinecap="round" />
              <rect x={46} y={232} width={18} height={18} fill="#A8784C" stroke="#E8D0A0" strokeWidth={2} strokeDasharray="4 3" transform="rotate(-14 55 241)" />
            </g>
          )}
          <g transform={`translate(100 ${chia ? 236 : 254})`}>
            {xoi && <path d="M-26 -10 Q-24 -32 0 -34 Q24 -32 26 -10Z" fill="#F6C83A" stroke={LINE} strokeWidth={2.5} />}
            <path d="M-34 -12 L34 -12 Q32 18 14 24 L-14 24 Q-32 18 -34 -12Z" fill="#F4F2EA" stroke={LINE} strokeWidth={3} />
            <ellipse cx={0} cy={-12} rx={34} ry={7} fill={xoi ? "#F6C83A" : "#CFCBBE"} stroke={LINE} strokeWidth={2.5} />
            <path d="M-30 0 Q0 10 30 0" stroke="#3A6AA8" strokeWidth={3} fill="none" />
            <circle cx={-32} cy={6} r={9} fill={DA} stroke={LINE} strokeWidth={2.5} />
            <circle cx={32} cy={6} r={9} fill={DA} stroke={LINE} strokeWidth={2.5} />
          </g>
          {/* đầu tròn, tóc cắt ngắn ngang tai */}
          <g transform={`rotate(${cuoi ? Math.sin(f / 18) * 3 : 0} 100 180)`}>
            <path d="M44 150 Q38 84 100 82 Q162 84 156 150 L154 176 Q140 188 136 160 L64 160 Q60 188 46 176Z" fill="#241A18" stroke={LINE} strokeWidth={3} />
            <circle cx={100} cy={142} r={48} fill={DA} stroke={LINE} strokeWidth={3} />
            <path d="M50 140 Q48 88 100 86 Q152 88 150 140 Q146 120 128 118 L122 126 L112 116 L100 125 L88 116 L78 126 L72 118 Q54 120 50 140Z" fill="#241A18" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
            {boi ? null : cuoi ? (
              <g stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round"><path d="M76 148 Q84 138 92 148 M108 148 Q116 138 124 148" /></g>
            ) : (
              <g>
                {[84, 116].map((cx) => <g key={cx}><ellipse cx={cx} cy={146} rx={6.5} ry={8 * bl} fill={LINE} /><circle cx={cx + 2} cy={143} r={2.4} fill="#FFF" /></g>)}
              </g>
            )}
            <circle cx={72} cy={160} r={9} fill="#F0A090" opacity={0.6} />
            <circle cx={128} cy={160} r={9} fill="#F0A090" opacity={0.6} />
            <path d={cuoi ? "M86 162 Q100 178 114 162Z" : "M93 166 Q100 170 107 166"} stroke={LINE} strokeWidth={3} fill={cuoi ? "#A8383A" : "none"} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      </g>
      {nhat != null &&
        Array.from({ length: 10 }).map((_, i) => {
          const t = interpolate(f, [nhat + i * 4, nhat + 80 + i * 4], [0, 1], cl);
          return <ellipse key={i} cx={x + Math.sin(i * 2.1) * 60 * s + Math.sin(f / 12 + i) * 18} cy={y - (80 + i * 26) * s - t * 320} rx={16 + t * 34} ry={22 + t * 40} fill="#FFF4DC" opacity={t > 0 && t < 1 ? 0.4 * (1 - t) : 0} />;
        })}
    </g>
  );
};

/* một dấu bàn chân trẻ con ướt: (x, y) tâm, a = góc (độ, 0 = mũi chân hướng lên), trai = chân trái */
const DauChan: React.FC<{ x: number; y: number; s?: number; a?: number; trai?: boolean; c?: string; k?: number }> = ({ x, y, s = 1, a = 0, trai, c = "#BFD8E4", k = 0.75 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(trai ? -1 : 1) * s} ${s})`} fill={c} opacity={k}>
    <path d="M-20 -14 Q-26 -42 4 -46 Q30 -44 27 -12 Q22 6 22 26 Q24 56 0 58 Q-20 56 -16 28 Q-10 6 -20 -14Z" />
    <ellipse cx={-17} cy={-62} rx={11} ry={13} />
    <ellipse cx={4} cy={-65} rx={7.5} ry={9} />
    <ellipse cx={18} cy={-60} rx={6.5} ry={8} />
    <ellipse cx={29} cy={-51} rx={5.5} ry={7} />
    <ellipse cx={36} cy={-40} rx={5} ry={6} />
  </g>
);

/* ---------- GIAN THỜ ĐỀN BÀ VANG (trong) ----------
 * Khám sơn son thếp vàng giữa, ba tầng hương án, cột rồng hai bên, phướn vàng, giá áo hầu bên phải, trống chiêng bên trái.
 * Người hầu đứng giữa: x≈0.5 y≈1660 size 720 · cung văn sit x≈0.86 y≈1560 size 420 · người quỳ dâng lễ x≈0.25 y≈1800 size 620
 * variants: ngay · nghieng (nến ngả dần về một phía) · tat (nến tắt dần, còn một ngọn) · mot (chỉ còn một ngọn) · can (máy đứng gần khám)
 *   · bong (bóng vàng Chầu sau khám) · chau (Chầu cầm kiếm lệnh, cờ lệnh hiện dần) · so (Chầu mở sổ, hiện dần) · rang (ánh vàng tràn đền) */
export const ChauTuDen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = useUid("ctd");
  const ngay = has("ngay");
  const lean = has("nghieng") ? interpolate(f, [18, 46], [0, 62], cl) + Math.sin(f / 5) * 5 : 0;
  // nến: 12 ngọn, "tat" tắt lần lượt từ ngoài vào, giữ ngọn giữa-trái
  const on = (i: number) => (ngay ? 1 : has("mot") ? (i === 5 ? 1 : 0) : has("tat") ? (i === 5 ? 1 : interpolate(f, [16 + ((i * 5) % 12) * 9, 22 + ((i * 5) % 12) * 9], [1, 0], cl)) : 1);
  const sang = ngay ? 1 : has("mot") ? 0.25 : has("tat") ? interpolate(f, [16, 120], [1, 0.25], cl) : 1;
  const hienChau = has("chau") || has("so");
  const gold = `url(#${id}g)`;
  const nenY: [number, number, number, number][] = [
    [214, 1030, 100, 1], [300, 1030, 84, 0.9], [780, 1030, 84, 0.9], [866, 1030, 100, 1],
    [356, 925, 76, 0.8], [440, 925, 70, 0.8], [640, 925, 70, 0.8], [724, 925, 76, 0.8],
    [250, 925, 60, 0.75], [830, 925, 60, 0.75], [150, 1172, 80, 0.9], [930, 1172, 80, 0.9],
  ];
  const trong = (
    <g>
      <Dai a={ngay ? "#6A2A1C" : "#2E0F0C"} b={ngay ? "#8E4A2E" : "#3A1410"} h={1230} />
      {/* ván vách, hoa văn triện */}
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={i * 90} y1={0} x2={i * 90} y2={1230} stroke="#1A0806" strokeWidth={4} opacity={0.6} />)}
      {/* xà, kẻ, hoành */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={0} y={20 + i * 78} width={W} height={38 - i * 6} fill={ngay ? "#7E2A1C" : "#5A1812"} stroke={LINE} strokeWidth={4} />
          <path d={`M0 ${39 + i * 78} ${Array.from({ length: 18 }).map((_, k) => `q15 -10 30 0 q15 10 30 0`).join(" ")}`} stroke={VANG} strokeWidth={3} fill="none" opacity={0.7} />
        </g>
      ))}
      {/* khám thờ */}
      <path d="M262 900 L262 470 Q262 372 340 360 Q440 300 540 296 Q640 300 740 360 Q818 372 818 470 L818 900Z" fill={gold} stroke="#4A2606" strokeWidth={7} />
      <path d="M312 900 L312 500 Q320 430 400 420 Q470 372 540 370 Q610 372 680 420 Q760 430 768 500 L768 900Z" fill="#1C0706" stroke="#4A2606" strokeWidth={5} />
      {/* chạm rồng mây trên khám */}
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(540 0) scale(${k} 1)`} stroke="#7A3A08" strokeWidth={6} fill="none" strokeLinecap="round">
          <path d="M40 336 q40 -26 74 2 q26 26 62 8 q40 -14 58 22" />
          <path d="M246 440 q26 40 -2 78 q-26 36 2 80 q26 40 -2 80 q-24 34 4 76 q20 30 0 70" />
          <circle cx={60} cy={330} r={9} fill="#7A3A08" />
        </g>
      ))}
      <circle cx={540} cy={334} r={26} fill="#E84030" stroke={VANG_N} strokeWidth={6} />
      {/* trong khám: ngai trống, khăn áo vàng gấp (không vẽ tượng) */}
      <Sang x={540} y={640} r={260} ry={320} c="#FFB030" k={ngay ? 0.25 : 0.55 * sang} />
      <path d="M430 880 L430 590 Q440 540 470 560 Q540 500 610 560 Q640 540 650 590 L650 880Z" fill={SON} stroke={VANG} strokeWidth={7} />
      <path d="M470 780 L610 780 L626 880 L454 880Z" fill="#F0BE34" stroke="#7A4A08" strokeWidth={4} />
      <path d="M470 806 H612 M464 832 H618" stroke="#FFF0B0" strokeWidth={5} />
      <ellipse cx={540} cy={752} rx={74} ry={30} fill="none" stroke="#F6C432" strokeWidth={24} />
      <ellipse cx={540} cy={752} rx={74} ry={30} fill="none" stroke="#B87A14" strokeWidth={4} />
      {/* rèm vàng vén hai bên khám */}
      {[-1, 1].map((k) => (
        <path key={k} d={`M${540 + k * 226} 440 Q${540 + k * 120} 520 ${540 + k * (150 + Math.sin(f / 26) * 5)} 640 Q${540 + k * 170} 760 ${540 + k * 222} 890Z`} fill="#D89A20" stroke="#7A4A08" strokeWidth={5} opacity={0.95} />
      ))}
      {has("bong") && <ChauDeTu x={540} y={1180} s={0.86} bong />}
      {hienChau && (
        <g>
          <Sang x={540} y={560} r={900} ry={1000} c="#FFB428" k={0.7 * interpolate(f, [0, 60], [0, 1], cl)} />
          <ChauDeTu x={540} y={1150} s={0.76} pose={has("so") ? "so" : "lenh"} hien />
        </g>
      )}
      {/* hoành phi */}
      {!hienChau && (
        <g>
          <path d="M268 196 Q540 176 812 196 L800 300 Q540 284 280 300Z" fill="#3A0E0A" stroke={gold} strokeWidth={12} />
          <text x={540} y={264} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} letterSpacing={5} fill={VANG_N}>TỨ PHỦ LINH TỪ</text>
        </g>
      )}
      {/* hương án ba tầng */}
      {[
        [210, 900, 660, 46],
        [160, 1010, 760, 50],
      ].map(([bx, by, bw, bh]) => (
        <g key={by}>
          <rect x={bx} y={by} width={bw} height={bh + 64} fill={SON_D} stroke={LINE} strokeWidth={4} />
          <rect x={bx - 14} y={by} width={bw + 28} height={bh - 20} fill={SON} stroke={gold} strokeWidth={6} />
          {Array.from({ length: Math.floor(bw / 66) }).map((_, i) => <path key={i} d={`M${bx + 24 + i * 66} ${by + bh + 22} q12 -26 24 0 q12 22 24 0`} stroke={VANG} strokeWidth={4} fill="none" opacity={0.85} />)}
        </g>
      ))}
      <rect x={90} y={1150} width={900} height={36} fill={SON} stroke={gold} strokeWidth={6} />
      <path d="M104 1186 H976 V1330 Q540 1372 104 1330Z" fill="#A82A1C" stroke={LINE} strokeWidth={4} />
      <path d="M104 1318 Q540 1360 976 1318" stroke={VANG} strokeWidth={12} fill="none" strokeDasharray="6 8" />
      <circle cx={540} cy={1250} r={54} fill="#E8A020" stroke={VANG_N} strokeWidth={5} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 -62 Q8 -78 0 -92 Q-8 -78 0 -62" fill={VANG_N} transform={`translate(540 1250) rotate(${i * 30})`} />)}
      {[-1, 1].map((k) => <path key={k} d={`M${540 + k * 110} 1290 q${k * 60} -90 ${k * 130} -50 q${k * 80} 40 ${k * 150} -30 M${540 + k * 200} 1256 q${k * 30} 50 ${k * 100} 40`} stroke={VANG} strokeWidth={8} fill="none" strokeLinecap="round" />)}
      {/* đồ lễ: bát hương, oản, quả, hoa, hạc đồng */}
      <path d="M490 900 L590 900 L604 838 Q540 818 476 838Z" fill="#E8DCC0" stroke={LINE} strokeWidth={4} />
      <path d="M494 868 q22 -18 46 0 q22 18 46 0" stroke="#3A6AA8" strokeWidth={5} fill="none" />
      {Array.from({ length: 9 }).map((_, i) => <g key={i}><line x1={510 + i * 8} y1={838} x2={502 + i * 10} y2={764 - (i % 3) * 14} stroke="#B8322C" strokeWidth={3.5} /><circle cx={502 + i * 10} cy={762 - (i % 3) * 14} r={4} fill="#FF9A40" /></g>)}
      <Khoi x={540} y={760} h={520} n={7} w={34} k={0.3} />
      {[[196, 1010], [884, 1010]].map(([cx, cy], k) => (
        <g key={cx} transform={`translate(${cx} ${cy}) scale(${k ? -1 : 1} 1)`}>
          <path d="M-8 -4 L-2 -80 Q-34 -112 -6 -134 Q18 -140 14 -112 L22 -190 Q10 -220 34 -226 L64 -214 L38 -206 L30 -110 Q44 -96 20 -78 L10 -4Z" fill="#C89A30" stroke="#5A3A08" strokeWidth={4} />
        </g>
      ))}
      {[[400, 1010], [680, 1010]].map(([cx, cy]) => (
        <g key={cx}>
          <path d={`M${cx - 54} ${cy - 24} L${cx + 54} ${cy - 24} L${cx + 26} ${cy} L${cx - 26} ${cy}Z`} fill="#C8322A" stroke={LINE} strokeWidth={4} />
          {[[-30, -42, "#F0A030"], [2, -44, "#E8C040"], [34, -42, "#F0A030"], [-14, -74, "#D8483A"], [18, -74, "#8ABA4A"], [2, -102, "#F0A030"]].map(([dx, dy, c], i) => <circle key={i} cx={cx + (dx as number)} cy={cy + (dy as number)} r={19} fill={c as string} stroke={LINE} strokeWidth={3} />)}
        </g>
      ))}
      {[[330, 900], [750, 900]].map(([cx, cy]) => (
        <g key={cx}>
          <path d={`M${cx - 22} ${cy} Q${cx - 34} ${cy - 46} ${cx - 10} ${cy - 66} L${cx + 10} ${cy - 66} Q${cx + 34} ${cy - 46} ${cx + 22} ${cy}Z`} fill="#4A7AB0" stroke={LINE} strokeWidth={4} />
          {[-34, -12, 12, 34].map((dx, i) => <g key={dx}><line x1={cx} y1={cy - 64} x2={cx + dx} y2={cy - 118 - (i % 2) * 26} stroke="#4A7A3A" strokeWidth={4} /><circle cx={cx + dx} cy={cy - 124 - (i % 2) * 26} r={18} fill={i % 2 ? "#F8D040" : "#F0E8D8"} stroke={LINE} strokeWidth={3} /></g>)}
        </g>
      ))}
      {[[500, 1150], [580, 1150], [420, 1150], [660, 1150]].map(([cx, cy], i) => (
        <g key={cx}>
          <path d={`M${cx - 30} ${cy} L${cx - 14} ${cy - 76} Q${cx} ${cy - 92} ${cx + 14} ${cy - 76} L${cx + 30} ${cy}Z`} fill={i % 2 ? "#F6D040" : "#E85A6A"} stroke={LINE} strokeWidth={4} />
          <path d={`M${cx - 20} ${cy - 44} L${cx + 20} ${cy - 44}`} stroke="#FFF2C0" strokeWidth={6} />
        </g>
      ))}
      {nenY.map(([cx, cy, h, sc], i) => <Nen key={i} x={cx} y={cy - 4} h={h} s={sc} lean={lean} on={on(i)} do_={i % 2 === 0} />)}
      {nenY.map(([cx, cy, h, sc], i) => (on(i) > 0.3 && !ngay ? <Sang key={i} x={cx + lean * 0.3} y={cy - h * sc - 36} r={150} c="#FFA83A" k={0.5} /> : null))}
      {/* cột sơn son rồng cuốn */}
      {[92, 988].map((cx, k) => (
        <g key={cx} transform={`translate(${cx} 0) scale(${k ? -1 : 1} 1)`}>
          <rect x={-58} y={0} width={116} height={1420} fill={ngay ? "#A82E20" : "#7E1C14"} stroke={LINE} strokeWidth={6} />
          <rect x={-40} y={0} width={20} height={1420} fill="#E86A40" opacity={0.35} />
          <path d="M-56 180 Q60 240 50 340 Q36 430 -50 480 Q-60 570 50 640 Q60 740 -48 800 Q-58 890 48 960 Q58 1050 -40 1120 Q-56 1200 40 1280" stroke={VANG} strokeWidth={18} fill="none" strokeLinecap="round" />
          <path d="M-56 180 Q60 240 50 340 Q36 430 -50 480 Q-60 570 50 640 Q60 740 -48 800 Q-58 890 48 960 Q58 1050 -40 1120 Q-56 1200 40 1280" stroke="#8A4A08" strokeWidth={4} fill="none" strokeDasharray="4 12" />
          <path d="M-78 1420 L78 1420 L66 1360 L-66 1360Z" fill="#8A8278" stroke={LINE} strokeWidth={5} />
        </g>
      ))}
      {/* phướn vàng hai bên */}
      {[206, 874].map((cx, k) => (
        <g key={cx} transform={`rotate(${Math.sin(f / 30 + k) * 1.6} ${cx} 250)`}>
          <path d={`M${cx - 34} 250 L${cx + 34} 250 L${cx + 34} 760 L${cx} 810 L${cx - 34} 760Z`} fill="#E2A828" stroke={SON_D} strokeWidth={5} />
          <path d={`M${cx - 22} 270 L${cx + 22} 270 L${cx + 22} 748 L${cx} 780 L${cx - 22} 748Z`} fill="none" stroke={SON} strokeWidth={5} />
          {["PHÚC", "LỘC", "THỌ", "KHANG"].map((t, i) => <text key={t} x={cx} y={360 + i * 110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={t.length > 3 ? 21 : 26} fill={SON_D}>{t}</text>)}
        </g>
      ))}
      {/* đèn lồng */}
      {[206, 874].map((cx, k) => (
        <g key={`l${cx}`} transform={`rotate(${Math.sin(f / 24 + k * 2) * 2.4} ${cx} 60)`}>
          <line x1={cx} y1={40} x2={cx} y2={96} stroke={LINE} strokeWidth={4} />
          <ellipse cx={cx} cy={150} rx={58} ry={56} fill="#D83A2A" stroke={LINE} strokeWidth={4} />
          <path d={`M${cx - 30} 102 Q${cx - 46} 150 ${cx - 30} 198 M${cx} 94 V206 M${cx + 30} 102 Q${cx + 46} 150 ${cx + 30} 198`} stroke={VANG} strokeWidth={3} fill="none" />
          <path d={`M${cx - 8} 206 v34 M${cx} 206 v42 M${cx + 8} 206 v34`} stroke={VANG} strokeWidth={4} />
          <Sang x={cx} y={150} r={190} c="#FF7A30" k={ngay ? 0.2 : 0.55 * sang} />
        </g>
      ))}
      {/* trống, chiêng bên trái · giá áo hầu bên phải */}
      <g transform="translate(64 1440)">
        <path d="M-60 40 L60 40 M-50 40 L-40 120 M50 40 L40 120" stroke="#4A2A14" strokeWidth={12} />
        <ellipse cx={0} cy={0} rx={84} ry={78} fill={SON} stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={0} rx={62} ry={58} fill="#EAD6A8" stroke={VANG} strokeWidth={6} />
      </g>
      <g transform="translate(1010 1180)">
        <path d="M-120 0 H60 M-110 0 V330 M50 0 V330" stroke="#4A2A14" strokeWidth={12} />
        {[["#2E8A5A", -100], ["#E8E4DC", -66], ["#3A6AC0", -32], ["#E8B424", 2], ["#C8322A", 34]].map(([c, dx], i) => (
          <path key={i} d={`M${dx} 4 q18 -10 34 0 l10 ${220 + (i % 2) * 24} q-28 12 -56 0Z`} fill={c as string} stroke={LINE} strokeWidth={4} />
        ))}
      </g>
      {/* sàn gỗ bóng, chiếu cạp điều */}
      <Dai a={ngay ? "#8A5230" : "#4A2014"} b={ngay ? "#5A3018" : "#1C0B08"} y={1420} h={500} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={540 + (i - 4) * 110} y1={1420} x2={540 + (i - 4) * 260} y2={H} stroke="#1A0806" strokeWidth={4} opacity={0.5} />)}
      <path d="M200 1450 L880 1450 L1040 1890 L40 1890Z" fill="#C8A050" stroke={SON_D} strokeWidth={5} />
      <path d="M200 1450 L880 1450 L1040 1890 L40 1890Z M256 1486 L824 1486 L948 1846 L132 1846Z" fillRule="evenodd" fill={SON} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={280 + i * 58} y1={1486} x2={170 + i * 84} y2={1846} stroke="#A07C34" strokeWidth={3} opacity={0.7} />)}
      <circle cx={540} cy={1660} r={0} />
      {/* ánh nến đổ xuống sàn */}
      {!ngay && <Sang x={540} y={1560} r={620} ry={260} c="#FF9A30" k={0.4 * sang} />}
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE890" />
          <stop offset="45%" stopColor="#D8981E" />
          <stop offset="100%" stopColor="#8A5208" />
        </linearGradient>
      </defs>
      {has("can") ? <g transform="translate(540 860) scale(1.5) translate(-540 -860)">{trong}</g> : trong}
      {ngay && (
        <g style={{ mixBlendMode: "screen" }}>
          <path d="M-60 300 L300 1900 L860 1900 L60 200Z" fill="#FFE8B0" opacity={0.16} />
          <path d="M-60 700 L60 1900 L300 1900 L20 600Z" fill="#FFE8B0" opacity={0.16} />
        </g>
      )}
      {!ngay && <Sang x={540} y={900} r={820} ry={900} c="#FF8A28" k={0.26 * sang} />}
      {sang < 1 && <rect width={W} height={H} fill="#070308" opacity={(1 - sang) * 0.72} />}
      {sang < 1 && <Sang x={440 * (has("can") ? 1 : 1)} y={830} r={520} c="#FFB050" k={(1 - sang) * 0.7} />}
      <Toi k={ngay ? 0.45 : 0.78} />
      {has("rang") && (
        <g style={{ mixBlendMode: "screen" }}>
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M-26 0 L-120 -1700 L120 -1700 L26 0Z" fill="#FFD060" opacity={0.09} transform={`translate(540 640) rotate(${i * 30 + f * 0.2})`} />)}
        </g>
      )}
      <Hat n={has("rang") || hienChau ? 46 : 18} k={ngay ? 0.35 : 0.6} />
    </g>
  );
};

/* ---------- CỬA ĐỀN NHÌN TỪ TRONG RA ----------
 * Cửa giữa mở (x 270–810, y 470–1400), bậu cửa gỗ cao, ngoài sân trăng có gốc đa, giếng tròn. Bé Thóc đứng NGOÀI bậu (vẽ trong cảnh).
 * Người trong đền: quỳ trước bậu kneel x≈0.3 y≈1820 size 600 back · đứng x≈0.8 y≈1800 size 640
 * variants: moDan (cửa mở dần) · thoc (bé Thóc ôm bát) · thocGan (bé Thóc to, gần) · cuoi · chia (chìa bát) · xoi (bát có xôi) · nhat (tan dần) · trong (không có ai) */
export const ChauTuCua: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const mo = has("moDan") ? interpolate(f, [10, 54], [0, 1], { ...cl }) : 1;
  const gan = has("thocGan");
  const co = has("thoc") || gan;
  return (
    <g>
      <Dai a="#26100C" b="#3A1812" />
      {/* ngoài sân trăng */}
      <g>
        <rect x={262} y={460} width={556} height={950} fill="#16284A" />
        <circle cx={650} cy={590} r={56} fill="#F6EEC8" />
        <Sang x={650} y={590} r={330} c="#A8C8FF" k={0.5} />
        {/* tán đa, thân, rễ phụ */}
        <path d="M262 460 H818 V640 Q760 690 700 640 Q650 700 590 650 Q540 690 480 640 Q420 700 360 640 Q300 680 262 630Z" fill="#0C1A22" />
        <path d="M300 640 Q330 860 290 1130 L430 1130 Q390 900 420 640Z" fill="#1A2028" />
        {[320, 360, 400, 452, 492].map((x, i) => <path key={x} d={`M${x} 640 Q${x + Math.sin(f / 30 + i) * 5} 860 ${x + (i % 2 ? 10 : -10)} ${980 + (i % 3) * 40}`} stroke="#1A2830" strokeWidth={7} fill="none" />)}
        {/* tường, cổng xa */}
        <rect x={262} y={1010} width={556} height={110} fill="#26364E" />
        <path d="M560 1120 V930 Q620 870 680 930 V1120Z" fill="#0E1A30" stroke="#3A4E6C" strokeWidth={8} />
        <rect x={262} y={1110} width={556} height={300} fill="#33486A" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={262} x2={818} y1={1150 + i * 62} y2={1150 + i * 62} stroke="#22344E" strokeWidth={4} />)}
        {/* giếng tròn */}
        <ellipse cx={706} cy={1180} rx={84} ry={26} fill="#5A6A7C" stroke="#1A2434" strokeWidth={5} />
        <path d="M622 1180 L630 1250 Q706 1280 782 1250 L790 1180 Q706 1226 622 1180Z" fill="#4A586C" stroke="#1A2434" strokeWidth={5} />
        <ellipse cx={706} cy={1178} rx={58} ry={15} fill="#0A1220" />
        {/* sương là đà */}
        {Array.from({ length: 5 }).map((_, i) => <ellipse key={i} cx={262 + ((i * 190 + f * 0.9) % 700)} cy={1130 + i * 46} rx={190} ry={30} fill="#B8D0EC" opacity={0.2} />)}
      </g>
      {/* vệt nước chân trẻ từ sân tới bậu */}
      {co && [[470, 1216, 0.34], [500, 1262, 0.42], [532, 1316, 0.52]].map(([x, y, s], i) => <DauChan key={i} x={x} y={y} s={s} a={180 + (i % 2 ? 8 : -6)} trai={i % 2 === 0} c="#DDEBFF" k={0.6} />)}
      {co && <BeThoc x={540} y={gan ? 1480 : 1392} s={gan ? 2.1 : 1.22} cuoi={has("cuoi")} chia={has("chia")} xoi={has("xoi")} nhat={has("nhat") ? 60 : undefined} />}
      {/* hai cánh cửa: mở = ép vào mép */}
      {[0, 1].map((k) => {
        const w = interpolate(mo, [0, 1], [278, 70]);
        const x0 = k ? 818 - w : 262;
        return (
          <g key={k}>
            <rect x={x0} y={460} width={w} height={950} fill="#6A2418" stroke={LINE} strokeWidth={6} />
            <rect x={x0 + w * 0.14} y={510} width={w * 0.72} height={330} fill="#4A160E" stroke={VANG} strokeWidth={4} />
            <rect x={x0 + w * 0.14} y={890} width={w * 0.72} height={450} fill="#4A160E" stroke={VANG} strokeWidth={4} />
            <circle cx={k ? x0 + 14 : x0 + w - 14} cy={930} r={13} fill={VANG} stroke={LINE} strokeWidth={3} />
          </g>
        );
      })}
      {/* khung cửa, bậu cửa */}
      <path d="M200 400 H880 V1450 H818 V460 H262 V1450 H200Z" fill="#8A2A1C" stroke={LINE} strokeWidth={7} />
      <rect x={180} y={330} width={720} height={92} fill="#3A0E0A" stroke={VANG} strokeWidth={8} />
      <text x={540} y={394} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} letterSpacing={8} fill={VANG_N}>TÂM THÀNH TẤT ỨNG</text>
      <path d="M170 1400 H910 V1484 H170Z" fill="#7A2E1C" stroke={LINE} strokeWidth={7} />
      <path d="M180 1414 H900" stroke="#D88A50" strokeWidth={6} opacity={0.6} />
      {/* vách, cột hai bên, đèn lồng */}
      {[70, 1010].map((cx, k) => (
        <g key={cx} transform={`translate(${cx} 0) scale(${k ? -1 : 1} 1)`}>
          <rect x={-64} y={0} width={128} height={1560} fill="#86200F" stroke={LINE} strokeWidth={6} />
          <rect x={-44} y={0} width={22} height={1560} fill="#F07A40" opacity={0.4} />
          <path d="M-60 240 Q64 300 52 420 Q36 520 -54 580 Q-62 680 52 760 Q62 870 -50 940 Q-58 1040 50 1120 Q60 1220 -40 1300" stroke={VANG} strokeWidth={18} fill="none" strokeLinecap="round" />
          <path d="M-86 1560 L86 1560 L72 1490 L-72 1490Z" fill="#8A8278" stroke={LINE} strokeWidth={5} />
        </g>
      ))}
      {[0, 1, 2].map((i) => <rect key={i} x={0} y={30 + i * 90} width={W} height={42} fill="#5A1812" stroke={LINE} strokeWidth={4} />)}
      {[170, 910].map((cx, k) => (
        <g key={`d${cx}`} transform={`rotate(${Math.sin(f / 26 + k) * 2} ${cx} 250)`}>
          <line x1={cx} y1={250} x2={cx} y2={300} stroke={LINE} strokeWidth={4} />
          <ellipse cx={cx} cy={350} rx={54} ry={52} fill="#D83A2A" stroke={LINE} strokeWidth={4} />
          <path d={`M${cx - 26} 306 Q${cx - 40} 350 ${cx - 26} 394 M${cx + 26} 306 Q${cx + 40} 350 ${cx + 26} 394`} stroke={VANG} strokeWidth={3} fill="none" />
          <Sang x={cx} y={350} r={240} c="#FF8030" k={0.6} />
        </g>
      ))}
      {/* sàn trong đền, ánh trăng đổ qua cửa */}
      <Dai a="#4E2416" b="#1A0A08" y={1484} h={436} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={540 + (i - 4) * 120} y1={1484} x2={540 + (i - 4) * 230} y2={H} stroke="#180806" strokeWidth={4} opacity={0.6} />)}
      <path d={`M${540 - 270 * mo} 1484 L${540 + 270 * mo} 1484 L${540 + 420 * mo} 1920 L${540 - 420 * mo} 1920Z`} fill="#A8C4F0" opacity={0.2} style={{ mixBlendMode: "screen" }} />
      {co && <path d="M470 1484 L610 1484 L680 1920 L400 1920Z" fill="#FFE0A8" opacity={0.22} style={{ mixBlendMode: "screen" }} />}
      <Toi k={0.72} y={50} />
      <Hat n={14} k={0.45} />
    </g>
  );
};

/* tán lá đa: mảng lá nhiều lớp quanh một dải */
const TanDa: React.FC<{ c1: string; c2: string; c3: string; x0?: number; x1?: number; y0?: number; day?: number }> = ({ c1, c2, c3, x0 = 0, x1 = W, y0 = 0, day = 520 }) => {
  const f = useCurrentFrame();
  const w = x1 - x0;
  return (
    <g>
      {[c1, c2, c3].map((c, L) =>
        Array.from({ length: 16 }).map((_, i) => {
          const x = x0 + ((i * 137 + L * 61) % w);
          const y = y0 + ((i * 89 + L * 47) % (day - L * 90)) + Math.sin(f / 34 + i + L) * 4;
          return <path key={`${L}${i}`} d={`M${x - 110} ${y + 20} q10 -70 70 -64 q40 -50 90 -12 q64 -4 62 56 q10 50 -50 54 q-50 36 -100 4 q-66 12 -72 -38Z`} fill={c} />;
        }),
      )}
    </g>
  );
};

/* giếng tròn gạch rêu: (x, y) = tâm miệng giếng */
const Gieng: React.FC<{ x: number; y: number; s?: number; dem?: boolean }> = ({ x, y, s = 1, dem }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={150} rx={210} ry={44} fill="#000" opacity={0.22} />
    <path d="M-170 0 L-156 130 Q0 196 156 130 L170 0Z" fill={dem ? "#4A4C50" : "#9A8468"} stroke={LINE} strokeWidth={6} />
    {[0, 1, 2].map((r) => <path key={r} d={`M${-166 + r * 5} ${36 + r * 34} Q0 ${96 + r * 36} ${166 - r * 5} ${36 + r * 34}`} stroke={dem ? "#2E3036" : "#6A5640"} strokeWidth={4} fill="none" />)}
    {[-110, -50, 20, 84, 130].map((dx, i) => <path key={dx} d={`M${dx} ${44 + (i % 2) * 34} v34`} stroke={dem ? "#2E3036" : "#6A5640"} strokeWidth={4} />)}
    <ellipse cx={0} cy={0} rx={176} ry={56} fill={dem ? "#62666C" : "#C0AA8A"} stroke={LINE} strokeWidth={6} />
    <ellipse cx={0} cy={2} rx={132} ry={38} fill="#10202A" stroke={LINE} strokeWidth={5} />
    <path d="M-90 14 q40 12 84 4" stroke="#8AC0D8" strokeWidth={5} fill="none" opacity={0.6} />
    <path d="M-176 10 q-6 40 14 60 q20 -14 16 -44Z M120 30 q10 50 34 44 q16 -30 10 -60Z" fill={dem ? "#2A4A34" : "#5E8A3E"} opacity={0.85} />
  </g>
);

/* ---------- CỔNG ĐỀN CỔ, CÂY ĐA, GIẾNG TRÒN (ngoài cổng) ----------
 * Cổng vòm rêu giữa-trái (cửa x≈0.42, chân y≈1330), gốc đa to bên phải, giếng tròn tiền cảnh trái.
 * Người đứng: x≈0.55–0.75 y≈1760 size 640 · trong cổng x≈0.42 y≈1400 size 380
 * variants: sang · chieu (mặc định) · dem · mua (mưa đêm) · boc (bọc chăn đặt ở gốc đa) */
export const ChauTuCong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem") || has("mua");
  const sang = has("sang");
  const la = dem ? ["#0E1C1C", "#142A26", "#1C3830"] : sang ? ["#3E6A34", "#558A40", "#7AAE54"] : ["#4A4A24", "#6A6A2C", "#92883A"];
  const than = dem ? "#1C1A1C" : "#6A4E38";
  const than2 = dem ? "#2C2A2E" : "#8A6A4C";
  return (
    <g>
      {dem ? <Dai a="#0A1226" m="#182848" b="#22365A" h={1300} /> : sang ? <Dai a="#8CC0DC" m="#CFE6E4" b="#F4ECC8" h={1300} /> : <Dai a="#C8683A" m="#F0A860" b="#FBE0A0" h={1300} />}
      {!dem && <circle cx={sang ? 220 : 170} cy={sang ? 620 : 880} r={76} fill="#FFF2C0" />}
      {!dem && <Sang x={sang ? 220 : 170} y={sang ? 620 : 880} r={460} c="#FFE098" k={0.6} />}
      {dem && !has("mua") && <g><circle cx={170} cy={560} r={58} fill="#F4ECCC" /><Sang x={170} y={560} r={340} c="#B0CCFF" k={0.5} /></g>}
      {/* đồng chiêm xa, lũy tre, núi thấp */}
      <path d="M0 1090 Q180 1000 340 1070 Q560 980 760 1060 Q940 1010 1080 1070 V1300 H0Z" fill={dem ? "#12203A" : sang ? "#8AB4A0" : "#B87A48"} opacity={0.8} />
      <path d={`M0 1130 ${Array.from({ length: 14 }).map((_, i) => `q38 ${-60 - (i % 3) * 26} 77 0`).join(" ")} V1300 H0Z`} fill={dem ? "#0E1A26" : sang ? "#5E8A4A" : "#7A6430"} />
      <rect y={1130} width={W} height={190} fill={dem ? "#1C2E3A" : sang ? "#A8C060" : "#C89A3E"} />
      {[0, 1, 2].map((i) => <path key={i} d={`M0 ${1166 + i * 46} H${W}`} stroke={dem ? "#2E4656" : "#8A9A3A"} strokeWidth={6} opacity={0.6} />)}
      {/* thân đa + rễ phụ (sau cổng một phần) */}
      <path d="M1100 320 Q880 420 840 760 Q824 1100 700 1420 Q820 1380 860 1440 Q900 1360 960 1440 Q1020 1380 1100 1430Z" fill={than} stroke={LINE} strokeWidth={7} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${900 + i * 42} ${560 + i * 20} Q${880 + i * 34} 900 ${800 + i * 62} ${1380 - i * 8}`} stroke={i % 2 ? than2 : "#3A2A1E"} strokeWidth={i % 2 ? 16 : 7} fill="none" opacity={0.75} strokeLinecap="round" />)}
      <path d="M900 520 Q700 360 420 330 M940 440 Q760 240 560 130" stroke={than} strokeWidth={54} fill="none" strokeLinecap="round" />
      {/* cổng vòm hai tầng mái */}
      <g>
        <path d="M60 1340 V930 H220 V1340Z M640 1340 V930 H800 V1340Z" fill={dem ? "#3A3638" : "#C8A878"} stroke={LINE} strokeWidth={6} />
        <path d="M40 930 Q140 900 240 930 L228 890 H52Z M620 930 Q720 900 820 930 L808 890 H632Z" fill={dem ? "#2A1C1C" : "#8E4630"} stroke={LINE} strokeWidth={5} />
        <path d="M200 1350 V780 H660 V1350 H560 V1010 Q430 850 300 1010 V1350Z" fill={dem ? "#4A4242" : "#DCC090"} stroke={LINE} strokeWidth={7} />
        <path d="M300 1350 V1010 Q430 850 560 1010 V1350" fill="none" stroke={dem ? "#7A3A28" : "#A83E28"} strokeWidth={14} />
        {/* nhìn qua cổng: sân, đền sáng nến */}
        <path d="M308 1350 V1014 Q430 866 552 1014 V1350Z" fill={dem ? "#1A1420" : "#E8C890"} />
        <path d="M330 1180 Q430 1120 530 1180 L520 1200 H340Z" fill={dem ? "#3A1A14" : "#8E3A26"} stroke={LINE} strokeWidth={4} />
        <rect x={352} y={1200} width={156} height={110} fill={dem ? "#5A2A1A" : "#A85A38"} stroke={LINE} strokeWidth={4} />
        <rect x={402} y={1214} width={56} height={96} fill={dem ? "#FFB040" : "#4A2014"} />
        {dem && <Sang x={430} y={1260} r={230} c="#FFA030" k={0.75} />}
        <path d="M308 1310 H552 V1350 H308Z" fill={dem ? "#2A2028" : "#C89A68"} />
        {/* biển chữ, câu đối */}
        <rect x={290} y={800} width={280} height={70} fill="#7E1C14" stroke={VANG} strokeWidth={6} />
        <text x={430} y={851} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} letterSpacing={6} fill={VANG_N}>LINH TỪ</text>
        {[[230, "TÂM"], [586, "ĐỨC"]].map(([x, t]) => <g key={x as number}><rect x={x as number} y={930} width={46} height={330} fill="#7E1C14" stroke={VANG} strokeWidth={4} /><text x={(x as number) + 23} y={1104} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={19} fill={VANG_N}>{t}</text>{[980, 1030, 1160, 1210].map((y) => <path key={y} d={`M${(x as number) + 10} ${y} q13 -16 26 0 q-13 16 -26 0Z`} fill={VANG} />)}</g>)}
        {/* mái dưới, mái trên, đao cong */}
        <path d="M130 790 Q210 764 236 690 H624 Q650 764 730 790 Q690 720 664 660 H196 Q170 720 130 790Z" fill={dem ? "#34201E" : "#9A4A32"} stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
        {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${226 + i * 34} 668 l${(i - 6) * 3} 100`} stroke={dem ? "#1E1010" : "#6E2E20"} strokeWidth={5} />)}
        <rect x={290} y={570} width={280} height={94} fill={dem ? "#4A4242" : "#E6CC9E"} stroke={LINE} strokeWidth={6} />
        {[330, 410, 490].map((x) => <circle key={x} cx={x + 20} cy={617} r={26} fill={dem ? "#2A1C1C" : "#A85A38"} stroke={LINE} strokeWidth={4} />)}
        <path d="M210 580 Q280 552 300 490 H560 Q580 552 650 580 Q612 516 590 458 H270 Q248 516 210 580Z" fill={dem ? "#34201E" : "#9A4A32"} stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
        <path d="M380 458 Q430 400 480 458Z" fill={VANG} stroke={LINE} strokeWidth={5} /><circle cx={430} cy={412} r={20} fill="#E85A3A" stroke={LINE} strokeWidth={4} />
        {/* rêu, dương xỉ */}
        {[[210, 1200], [640, 1120], [250, 700], [600, 690], [300, 560], [80, 1000]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q20 -34 46 -8 q26 20 4 50 q-30 26 -50 0 q-16 -22 0 -42Z`} fill={dem ? "#24402E" : "#6E8E3C"} opacity={0.85} />)}
      </g>
      {/* đèn đất trước cổng */}
      {[270, 590].map((x) => (
        <g key={x} transform={`rotate(${Math.sin(f / 24 + x) * 3} ${x} 880)`}>
          <line x1={x} y1={790} x2={x} y2={890} stroke={LINE} strokeWidth={3} />
          <ellipse cx={x} cy={924} rx={34} ry={36} fill="#D8402E" stroke={LINE} strokeWidth={4} />
          {dem && <Sang x={x} y={924} r={200} c="#FF8038" k={0.75} />}
        </g>
      ))}
      {/* đất, lối gạch, lá rụng */}
      <path d={`M0 1330 H${W} V${H} H0Z`} fill={dem ? "#2A2A30" : sang ? "#B89A6A" : "#B07E4A"} />
      <path d="M310 1340 H552 L800 1920 H40Z" fill={dem ? "#3A363C" : "#CFA878"} stroke={LINE} strokeWidth={4} opacity={0.9} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${292 - i * 38} ${1390 + i * i * 14} H${578 + i * 40}`} stroke={dem ? "#22202A" : "#8E6A44"} strokeWidth={4} opacity={0.8} />)}
      {Array.from({ length: 22 }).map((_, i) => <ellipse key={i} cx={(i * 197) % W} cy={1400 + ((i * 83) % 480)} rx={15} ry={7} fill={dem ? "#4A4A3A" : i % 2 ? "#C8862E" : "#8A7A2E"} transform={`rotate(${i * 47} ${(i * 197) % W} ${1400 + ((i * 83) % 480)})`} />)}
      {/* gốc đa xòe tiền cảnh + bát hương gốc đa */}
      <path d="M1100 1200 Q960 1300 900 1450 Q820 1560 660 1590 Q820 1620 900 1580 Q900 1640 840 1700 Q960 1680 1000 1600 Q1040 1660 1100 1680Z" fill={than} stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
      <path d="M1080 1260 Q980 1360 930 1500 M1090 1400 Q1010 1480 990 1580" stroke={than2} strokeWidth={14} fill="none" strokeLinecap="round" />
      <g transform="translate(760 1560)">
        <path d="M-34 0 L34 0 L42 -44 Q0 -56 -42 -44Z" fill="#D8C8A0" stroke={LINE} strokeWidth={4} />
        {[-14, 0, 14].map((x) => <g key={x}><line x1={x} y1={-46} x2={x * 1.5} y2={-104} stroke="#B8322C" strokeWidth={4} /><circle cx={x * 1.5} cy={-106} r={4} fill="#FFB060" /></g>)}
        <Khoi x={0} y={-110} h={240} n={3} w={16} k={0.3} />
      </g>
      {has("boc") && (
        <g transform="translate(720 1660) scale(1.5)">
          <Sang x={0} y={-30} r={170} c="#FFD890" k={0.5} />
          <path d="M-90 10 Q-96 -46 -30 -50 L70 -38 Q110 -20 98 20 Q80 52 4 50 Q-76 50 -90 10Z" fill="#E8DCC0" stroke={LINE} strokeWidth={4} />
          <path d="M-30 -48 Q-8 2 -24 48 M22 -44 Q42 6 26 50" stroke="#B8A880" strokeWidth={4} fill="none" />
          <circle cx={-60} cy={-10} r={25} fill="#F3CDB4" stroke={LINE} strokeWidth={4} />
          <path d="M-72 -6 q5 5 10 0 M-56 -6 q5 5 10 0" stroke={LINE} strokeWidth={3} fill="none" />
          {/* một bàn chân bé xíu thò ra, đi chiếc tất vàng */}
          <path d="M88 -6 q36 -10 44 -32 q22 2 16 30 q-10 30 -54 26Z" fill="#F4C83A" stroke={LINE} strokeWidth={4} />
        </g>
      )}
      <Gieng x={170} y={1560} s={0.98} dem={dem} />
      {/* tán đa phủ trên, rễ phụ rủ */}
      <TanDa c1={la[0]} c2={la[1]} c3={la[2]} x0={240} day={470} />
      {[640, 720, 790, 850, 1000, 1050].map((x, i) => <path key={x} d={`M${x} 380 Q${x + Math.sin(f / 30 + i) * 10} 620 ${x + Math.sin(f / 30 + i) * 16} ${760 + (i * 71) % 260}`} stroke={dem ? "#26262A" : "#7A5E44"} strokeWidth={7} fill="none" strokeLinecap="round" />)}
      {!dem && Array.from({ length: 6 }).map((_, i) => { const t = ((f * 0.7 + i * 70) % 420) / 420; return <ellipse key={i} cx={300 + i * 130 + Math.sin(f / 16 + i) * 50} cy={420 + t * 1300} rx={14} ry={7} fill="#D8A038" transform={`rotate(${f * 3 + i * 50} ${300 + i * 130 + Math.sin(f / 16 + i) * 50} ${420 + t * 1300})`} />; })}
      {has("mua") && <MuaRoi n={90} k={0.5} />}
      {dem && <rect width={W} height={H} fill="#060A18" opacity={0.2} />}
      <Toi k={dem ? 0.7 : 0.4} c={dem ? "#04060E" : "#2A1008"} />
    </g>
  );
};

/* ---------- SÂN ĐỀN BÀ VANG (trong cổng) ----------
 * Đền ba gian mái cong giữa khung, thềm đá, lư hương đồng, chậu cảnh, cành đa vươn vào từ phải, giếng xa bên trái.
 * Người: x≈0.3/0.7 y≈1760 size 640 · ngồi thềm sit x≈0.5 y≈1500
 * variants: sang · chieu (mặc định) · dem */
export const ChauTuSan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const sang = has("sang");
  const ngoi = dem ? "#3A1E1A" : sang ? "#B0543A" : "#9E4A30";
  return (
    <g>
      {dem ? <Dai a="#0A1226" b="#243A60" h={1250} /> : sang ? <Dai a="#8CC4E0" m="#D4ECEA" b="#FCF2D4" h={1250} /> : <Dai a="#D07A44" m="#F2B46C" b="#FCE4AC" h={1250} />}
      {!dem && <Sang x={880} y={420} r={620} c="#FFF0B8" k={0.6} />}
      <path d={`M0 900 ${Array.from({ length: 10 }).map((_, i) => `q54 ${-90 - (i % 3) * 40} 108 0`).join(" ")} V1250 H0Z`} fill={dem ? "#0E1A26" : sang ? "#6A9A5A" : "#8A7A3A"} />
      {/* đền ba gian */}
      <rect x={110} y={760} width={860} height={520} fill={dem ? "#4A2A20" : "#E4C898"} stroke={LINE} strokeWidth={6} />
      {[[170, 200], [420, 240], [710, 200]].map(([x, w], i) => (
        <g key={x}>
          <rect x={x} y={860} width={w} height={420} fill={dem ? "#FFB048" : "#3A160E"} stroke={LINE} strokeWidth={6} />
          {i === 1 ? (
            <g>
              <path d={`M${x + 50} 1280 V1130 H${x + w - 50} V1280Z`} fill={SON} stroke={VANG} strokeWidth={4} />
              <path d={`M${x + 70} 1130 V980 Q${x + w / 2} 920 ${x + w - 70} 980 V1130Z`} fill={VANG} stroke={LINE} strokeWidth={4} />
              <Sang x={x + w / 2} y={1080} r={dem ? 380 : 190} c="#FFA838" k={dem ? 0.85 : 0.55} />
              {[x + 76, x + w - 76].map((cx) => <Nen key={cx} x={cx} y={1130} h={50} s={0.7} />)}
            </g>
          ) : (
            Array.from({ length: 5 }).map((_, k) => <rect key={k} x={x + 10 + k * ((w - 20) / 5)} y={870} width={(w - 20) / 5 - 8} height={400} fill={dem ? "#7A2E1C" : "#8E3A24"} stroke={LINE} strokeWidth={3} opacity={0.92} />)
          )}
        </g>
      ))}
      {[130, 395, 685, 950].map((x) => <g key={x}><rect x={x - 22} y={760} width={44} height={530} fill={dem ? "#6A1C14" : "#B8321F"} stroke={LINE} strokeWidth={5} /><rect x={x - 28} y={1262} width={56} height={34} fill="#9A9084" stroke={LINE} strokeWidth={4} /></g>)}
      <path d="M20 780 Q120 740 150 620 H930 Q960 740 1060 780 Q1000 680 980 560 H100 Q80 680 20 780Z" fill={ngoi} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
      {[0, 1, 2, 3].map((r) => <path key={r} d={`M${108 - r * 12} ${596 + r * 42} ${Array.from({ length: 22 }).map(() => "q20 18 40 0").join(" ")}`} stroke={dem ? "#220E0C" : "#6E2A1C"} strokeWidth={5} fill="none" />)}
      <path d="M100 560 H980 L960 530 H120Z" fill={dem ? "#2A1410" : "#8A3A24"} stroke={LINE} strokeWidth={6} />
      {/* lưỡng long chầu nguyệt */}
      <circle cx={540} cy={490} r={34} fill="#FFD050" stroke={LINE} strokeWidth={5} />
      {[-1, 1].map((k) => <path key={k} d={`M${540 + k * 60} 530 q${k * 30} -60 ${k * 80} -30 q${k * 50} 36 ${k * 100} 0 q${k * 50} -40 ${k * 110} 16`} stroke={dem ? "#7A8A4A" : "#4E8A5A"} strokeWidth={20} fill="none" strokeLinecap="round" />)}
      <rect x={400} y={790} width={280} height={64} fill="#5A120C" stroke={VANG} strokeWidth={6} />
      <text x={540} y={837} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} letterSpacing={5} fill={VANG_N}>LINH TỪ</text>
      {[265, 815].map((x) => <g key={x} transform={`rotate(${Math.sin(f / 24 + x) * 3} ${x} 780)`}><line x1={x} y1={770} x2={x} y2={806} stroke={LINE} strokeWidth={4} /><ellipse cx={x} cy={842} rx={36} ry={38} fill="#D83A2A" stroke={LINE} strokeWidth={4} /><Sang x={x} y={842} r={170} c="#FF8038" k={dem ? 0.75 : 0.25} /></g>)}
      {/* thềm đá ba bậc */}
      {[0, 1, 2].map((i) => <rect key={i} x={80 - i * 34} y={1284 + i * 36} width={920 + i * 68} height={38} fill={dem ? ["#4A4854", "#424050", "#3A3848"][i] : ["#C8BEAC", "#B8AE9C", "#A89E8C"][i]} stroke={LINE} strokeWidth={5} />)}
      {/* sân gạch bát */}
      <Dai a={dem ? "#3A3240" : sang ? "#D0906A" : "#B8744A"} b={dem ? "#1E1A28" : sang ? "#A86A48" : "#8A4E30"} y={1392} h={528} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} x2={W} y1={1420 + i * i * 17 + i * 14} y2={1420 + i * i * 17 + i * 14} stroke="#000" strokeWidth={4} opacity={0.16} />)}
      {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={540 + (i - 5) * 110} y1={1392} x2={540 + (i - 5) * 250} y2={H} stroke="#000" strokeWidth={4} opacity={0.14} />)}
      <Gieng x={128} y={1420} s={0.62} dem={dem} />
      {/* lư hương đồng */}
      <g transform="translate(540 1500)">
        <ellipse cx={0} cy={40} rx={110} ry={20} fill="#000" opacity={0.25} />
        <path d="M-52 34 L-40 -20 M52 34 L40 -20 M0 40 V-10" stroke="#5A4418" strokeWidth={18} strokeLinecap="round" />
        <path d="M-92 -70 Q-96 4 0 10 Q96 4 92 -70Z" fill="#A87E2A" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-70} rx={94} ry={20} fill="#6A5020" stroke={LINE} strokeWidth={5} />
        <path d="M-92 -66 q-40 -10 -34 -46 M92 -66 q40 -10 34 -46" stroke="#A87E2A" strokeWidth={14} fill="none" strokeLinecap="round" />
        {[-30, -16, 0, 16, 30].map((x) => <g key={x}><line x1={x} y1={-72} x2={x * 1.4} y2={-156 - (30 - Math.abs(x))} stroke="#B8322C" strokeWidth={4} /><circle cx={x * 1.4} cy={-158 - (30 - Math.abs(x))} r={4} fill="#FFB060" /></g>)}
        <Khoi x={0} y={-180} h={460} n={6} w={30} k={0.34} />
      </g>
      {/* chậu sanh, chổi tre */}
      <g transform="translate(964 1500)">
        <path d="M-70 -20 H70 L52 70 H-52Z" fill="#3E6A9A" stroke={LINE} strokeWidth={5} /><path d="M0 -20 Q-20 -90 20 -140 M6 -80 Q50 -110 60 -150" stroke="#5A3E28" strokeWidth={14} fill="none" />
        {[[-30, -150], [30, -190], [70, -150], [0, -110]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx={58} ry={36} fill={dem ? "#1E3A2A" : "#4E8A3E"} stroke={LINE} strokeWidth={4} />)}
      </g>
      {/* cành đa vươn từ phải */}
      <path d="M1110 200 Q900 260 720 190 M1110 320 Q960 340 840 310" stroke={dem ? "#1C1A1C" : "#6A4E38"} strokeWidth={40} fill="none" strokeLinecap="round" />
      <TanDa c1={dem ? "#0E1C1C" : sang ? "#3E6A34" : "#4E4E24"} c2={dem ? "#142A26" : sang ? "#5A8E42" : "#74702E"} c3={dem ? "#1C3830" : sang ? "#80B458" : "#9A903C"} x0={620} day={400} />
      {[700, 780, 880, 980].map((x, i) => <path key={x} d={`M${x} 330 Q${x + Math.sin(f / 30 + i) * 10} 460 ${x + Math.sin(f / 30 + i) * 16} ${520 + (i * 71) % 130}`} stroke={dem ? "#26262A" : "#7A5E44"} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {!dem && Array.from({ length: 5 }).map((_, i) => { const t = ((f * 0.7 + i * 80) % 420) / 420; const x = 560 + i * 110 + Math.sin(f / 16 + i) * 50; return <ellipse key={i} cx={x} cy={360 + t * 1300} rx={14} ry={7} fill="#D8A038" transform={`rotate(${f * 3 + i * 50} ${x} ${360 + t * 1300})`} />; })}
      {sang && <path d="M760 0 L1080 0 L700 1920 L120 1920Z" fill="#FFF4C8" opacity={0.14} style={{ mixBlendMode: "screen" }} />}
      <Toi k={dem ? 0.7 : 0.36} c={dem ? "#04060E" : "#2A1008"} />
    </g>
  );
};

/* ---------- BẢNG GỖ GHI TÊN CÁC ĐỜI TRƯỞNG ----------
 * (x, y) = tâm trên, w rộng ~700, cao ~w*1.12. bong: chữ vàng bong rơi từ khung 10 · hien: chỗ trống hiện GẠO, THÓC từ khung t0 */
const DOI = ["VŨ VĂN THẬN", "VŨ VĂN HUẤN", "VŨ VĂN LƯƠNG", "VŨ VĂN CƠ", "VŨ VĂN CẢNH", "VŨ VĂN QUYẾT"];
const BangGo: React.FC<{ x: number; y: number; w?: number; bong?: boolean; hien?: number; het?: boolean }> = ({ x, y, w = 700, bong, hien, het }) => {
  const f = useCurrentFrame();
  const id = useUid("ctB");
  const k = w / 700;
  const h1 = hien != null ? interpolate(f, [hien, hien + 24], [0, 1], cl) : 0;
  const h2 = hien != null ? interpolate(f, [hien + 34, hien + 58], [0, 1], cl) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0A8" /><stop offset="50%" stopColor="#E0A42A" /><stop offset="100%" stopColor="#9A6410" />
        </linearGradient>
      </defs>
      <rect x={-372} y={-16} width={744} height={834} rx={10} fill="#000" opacity={0.35} transform="translate(10 18)" />
      <path d="M-200 0 Q-120 -96 0 -100 Q120 -96 200 0Z" fill="#7A2414" stroke={`url(#${id})`} strokeWidth={10} />
      <circle cy={-48} r={24} fill={`url(#${id})`} />
      <rect x={-360} y={0} width={720} height={800} rx={8} fill="#4A1A10" stroke={`url(#${id})`} strokeWidth={18} />
      <rect x={-326} y={34} width={652} height={732} fill="#33100A" stroke="#8A4A18" strokeWidth={4} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-320 + i * 84} 36 q${12 - i * 3} 360 ${4} 728`} stroke="#220806" strokeWidth={5} fill="none" opacity={0.7} />)}
      <text x={0} y={96} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} letterSpacing={6} fill={`url(#${id})`}>CÁC ĐỜI TRƯỞNG</text>
      <path d="M-250 120 H250" stroke={`url(#${id})`} strokeWidth={4} />
      {DOI.map((t, r) => {
        const chars = t.split("");
        const step = 39;
        return (
          <g key={t}>
            {chars.map((ch, i) => {
              if (ch === " ") return null;
              const x0 = (i - (chars.length - 1) / 2) * step;
              const st = 12 + ((i * 37 + r * 53) % 100);
              const t1 = het ? 99 : bong ? Math.max(0, f - st) : 0;
              const dy = t1 < 8 ? t1 * 0.8 : 6 + (t1 - 8) ** 2 * 0.55;
              const rot = t1 < 8 ? t1 * 1.6 : 13 + (t1 - 8) * ((i % 2 ? 1 : -1) * 5);
              const o = bong || het ? interpolate(t1, [0, 34, 46], [1, 1, 0], cl) : 1;
              return (
                <g key={i}>
                  {t1 > 4 && <text x={x0} y={182 + r * 76} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#1E0906">{ch}</text>}
                  <text x={x0} y={182 + r * 76} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill={`url(#${id})`} opacity={o} transform={`translate(0 ${dy}) rotate(${rot} ${x0} ${166 + r * 76})`}>{ch}</text>
                </g>
              );
            })}
          </g>
        );
      })}
      {/* hàng cuối để trống */}
      <rect x={-286} y={612} width={572} height={126} fill="#5E2A18" opacity={0.55} stroke="#C88A2A" strokeWidth={3} strokeDasharray="12 10" />
      {hien == null && <path d={`M-270 ${640 + 0} L-150 ${640} L-210 730 L-286 730Z`} fill="#FFE0A0" opacity={0.12} />}
      {hien != null && (
        <g>
          <Sang x={0} y={676} r={420 * k + 60} c="#FFD860" k={0.75 * h1} />
          <text x={-136} y={702} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill="#FFF3B8" stroke="#B8741A" strokeWidth={5} paintOrder="stroke" opacity={h1}>GẠO</text>
          <text x={126} y={702} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill="#FFF3B8" stroke="#B8741A" strokeWidth={5} paintOrder="stroke" opacity={h2}>THÓC</text>
        </g>
      )}
    </g>
  );
};

/* ---------- NHÀ THỜ HỌ ----------
 * variants: ngoai (bên ngoài: làng đồng chiêm, mái ngói mới, cổng sắt sơn vàng) · trong (mặc định: bảng gỗ chữ vàng giữa vách, án thờ)
 *   · dem (đêm, không người) · bong (chữ vàng bong rơi) · hien (chỗ trống hiện GẠO, THÓC)
 * Trong: người lau bảng x≈0.72 y≈1760 size 760 */
export const ChauTuNhaTho: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  if (has("ngoai")) {
    return (
      <g>
        <Dai a="#7EB6D8" m="#CDE4E8" b="#F6EED0" h={1050} />
        {[[180, 360, 1], [720, 300, 1.3], [980, 520, 0.8]].map(([x, y, s], i) => <path key={i} d="M-110 20 q10 -50 60 -44 q30 -46 84 -18 q60 -6 62 46 q0 26 -40 26 H-84 q-30 0 -22 -10Z" fill="#FFF" opacity={0.8} transform={`translate(${(x + f * 0.25) % 1240 - 60} ${y}) scale(${s})`} />)}
        <path d="M0 960 Q200 900 420 950 Q700 880 1080 940 V1080 H0Z" fill="#8AB0A0" />
        <path d={`M0 1000 ${Array.from({ length: 16 }).map((_, i) => `q34 ${-70 - (i % 4) * 22} 68 0`).join(" ")} V1080 H0Z`} fill="#5A8A48" />
        {/* đồng chiêm nước loáng */}
        <Dai a="#A8C86A" b="#6A9A48" y={1040} h={880} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 60} ${1090 + i * 34} H${360 - i * 30} L${330 - i * 36} ${1116 + i * 34} H${-60 + i * 60}Z`} fill="#CBE6EE" opacity={0.8} />)}
        {/* nhà thờ họ */}
        <g transform="translate(0 40)">
          <rect x={210} y={800} width={700} height={440} fill="#F4DCA0" stroke={LINE} strokeWidth={7} />
          {[260, 450, 640, 830].map((x) => <rect key={x} x={x - 20} y={800} width={40} height={440} fill="#E8B84A" stroke={LINE} strokeWidth={5} />)}
          {[[290, 130], [480, 130], [670, 130]].map(([x, w], i) => <g key={x}><rect x={x + 5} y={900} width={w} height={340} fill={i === 1 ? "#3A140C" : "#7E2A18"} stroke={LINE} strokeWidth={5} />{i === 1 ? <Sang x={x + 70} y={1080} r={120} c="#FFA838" k={0.7} /> : [0, 1, 2].map((k) => <line key={k} x1={x + 40 + k * 32} x2={x + 40 + k * 32} y1={905} y2={1236} stroke="#4A160C" strokeWidth={5} />)}</g>)}
          <path d="M110 820 Q220 770 250 640 H870 Q900 770 1010 820 Q950 720 930 580 H190 Q170 720 110 820Z" fill="#C8452C" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
          {[0, 1, 2, 3].map((r) => <path key={r} d={`M${200 - r * 14} ${622 + r * 44} ${Array.from({ length: 18 + r }).map(() => "q20 18 40 0").join(" ")}`} stroke="#8A2416" strokeWidth={5} fill="none" />)}
          <path d="M190 580 H930 L908 546 H212Z" fill="#A83420" stroke={LINE} strokeWidth={6} />
          <path d="M500 546 q0 -60 60 -62 q60 2 60 62Z" fill={VANG} stroke={LINE} strokeWidth={5} />
          <rect x={410} y={826} width={300} height={58} fill="#7E1C14" stroke={VANG} strokeWidth={6} />
          <text x={560} y={869} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={31} letterSpacing={1} fill={VANG_N}>NHÀ THỜ HỌ VŨ</text>
        </g>
        {/* tường rào, cổng sắt sơn vàng */}
        <rect x={0} y={1270} width={W} height={180} fill="#F0E0B8" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${20 + i * 80} 1300 h44 v90 h-44Z`} fill="#C8A868" stroke={LINE} strokeWidth={3} />)}
        {[300, 780].map((x) => <g key={x}><rect x={x - 44} y={1120} width={88} height={340} fill="#F4E4BC" stroke={LINE} strokeWidth={6} /><path d={`M${x - 60} 1120 L${x} 1060 L${x + 60} 1120Z`} fill="#C8452C" stroke={LINE} strokeWidth={6} /><circle cx={x} cy={1044} r={22} fill={VANG} stroke={LINE} strokeWidth={5} /></g>)}
        <rect x={344} y={1150} width={392} height={306} fill="#6A5020" opacity={0.2} />
        {Array.from({ length: 11 }).map((_, i) => <g key={i}><rect x={350 + i * 36} y={1150 - Math.sin((i / 10) * Math.PI) * 44} width={13} height={310 + Math.sin((i / 10) * Math.PI) * 44} fill="#F0BC2E" stroke={LINE} strokeWidth={3} /><path d={`M${356 + i * 36} ${1124 - Math.sin((i / 10) * Math.PI) * 44} l14 26 h-28Z`} fill="#F8D860" stroke={LINE} strokeWidth={3} /></g>)}
        {[1210, 1400].map((y) => <rect key={y} x={344} y={y} width={392} height={16} fill="#F0BC2E" stroke={LINE} strokeWidth={4} />)}
        {[440, 640].map((x) => <circle key={x} cx={x} cy={1308} r={44} fill="none" stroke="#F0BC2E" strokeWidth={13} />)}
        {/* đường bê tông, mương, cỏ, trâu xa */}
        <path d="M300 1460 H780 L1010 1920 H60Z" fill="#CFC8B8" stroke={LINE} strokeWidth={5} />
        <path d="M0 1500 H250 L20 1920 H0Z" fill="#9ACBDA" stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${14 + i * 30} ${1580 + i * 80} q30 -10 60 0`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.7} />)}
        {Array.from({ length: 34 }).map((_, i) => { const x = i < 12 ? 230 - i * 18 + (i % 2) * 20 : 830 + ((i * 47) % 260); const y = i < 12 ? 1520 + i * 34 : 1490 + ((i * 71) % 420); return <path key={i} d={`M${x} ${y} q${-8 + Math.sin(f / 14 + i) * 5} -40 ${-14 + Math.sin(f / 14 + i) * 8} -60 M${x + 8} ${y} q${6 + Math.sin(f / 14 + i) * 5} -36 ${16 + Math.sin(f / 14 + i) * 8} -52`} stroke={i % 3 ? "#3E7A34" : "#8AB84A"} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
        {/* cau */}
        {[[90, 1280, 620], [1000, 1290, 560]].map(([x, y, h]) => <g key={x}><path d={`M${x} ${y} Q${x + 10} ${y - h / 2} ${x} ${y - h}`} stroke="#9A8A6A" strokeWidth={20} fill="none" />{[-150, -120, -80, -40, -10, 20].map((a, i) => <path key={a} d="M0 0 Q70 -50 150 10 Q80 -14 0 12Z" fill={i % 2 ? "#3E7A34" : "#5A9A44"} stroke={LINE} strokeWidth={3} transform={`translate(${x} ${y - h}) rotate(${a + Math.sin(f / 30 + i) * 3})`} />)}</g>)}
        <Toi k={0.35} c="#1A2410" />
      </g>
    );
  }
  return (
    <g>
      <Dai a={dem ? "#14121E" : "#7A4630"} b={dem ? "#1E1824" : "#9A6242"} h={1260} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 120} x2={i * 120} y1={0} y2={1260} stroke="#000" strokeWidth={5} opacity={0.25} />)}
      {[0, 1].map((i) => <g key={i}><rect x={0} y={30 + i * 96} width={W} height={50} fill={dem ? "#2A1A1C" : "#5E2416"} stroke={LINE} strokeWidth={5} />{Array.from({ length: 7 }).map((_, k) => <path key={k} d={`M${30 + k * 160} ${55 + i * 96} q20 -22 40 0 q20 22 40 0`} stroke={VANG} strokeWidth={4} fill="none" opacity={dem ? 0.35 : 0.8} />)}</g>)}
      {/* cửa sổ con tiện: nắng hoặc trăng */}
      <rect x={-20} y={420} width={130} height={560} fill={dem ? "#2A4474" : "#FFF0C0"} stroke={LINE} strokeWidth={7} />
      {[0, 1, 2].map((i) => <line key={i} x1={14 + i * 38} x2={14 + i * 38} y1={420} y2={980} stroke="#3A1A10" strokeWidth={14} />)}
      <path d="M110 430 L110 980 L760 1920 L360 1920Z" fill={dem ? "#8AB0FF" : "#FFE8A8"} opacity={dem ? 0.12 : 0.22} style={{ mixBlendMode: "screen" }} />
      <BangGo x={560} y={270} w={690} bong={has("bong")} het={has("het")} hien={has("hien") ? (has("het") ? 10 : 120) : undefined} />
      {/* câu đối hai bên bảng */}
      {[[164, ["TỔ", "TÔNG", "CÔNG", "ĐỨC"]], [956, ["CON", "CHÁU", "THẢO", "HIỀN"]]].map(([x, ts]) => (
        <g key={x as number}>
          <rect x={(x as number) - 42} y={300} width={84} height={690} rx={8} fill="#6A160E" stroke={VANG} strokeWidth={7} opacity={dem ? 0.7 : 1} />
          {(ts as string[]).map((t, i) => <text key={t} x={x as number} y={420 + i * 160} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={25} fill={VANG_N} opacity={dem ? 0.5 : 1}>{t}</text>)}
        </g>
      ))}
      {/* án thờ */}
      <rect x={130} y={1080} width={830} height={54} fill={dem ? "#4A1812" : "#8E2A18"} stroke={LINE} strokeWidth={6} />
      <rect x={160} y={1134} width={770} height={260} fill={dem ? "#34100C" : "#6E1E12"} stroke={LINE} strokeWidth={6} />
      {[0, 1, 2].map((i) => <rect key={i} x={186 + i * 250} y={1164} width={218} height={196} fill="none" stroke={VANG} strokeWidth={6} opacity={dem ? 0.4 : 1} />)}
      <path d="M500 1080 L620 1080 L636 1010 Q560 990 484 1010Z" fill="#E8DCC0" stroke={LINE} strokeWidth={5} />
      {[-30, -12, 8, 26].map((x) => <line key={x} x1={560 + x} y1={1008} x2={560 + x * 1.3} y2={936} stroke="#B8322C" strokeWidth={4} />)}
      {!dem && <Khoi x={560} y={930} h={300} n={4} w={20} />}
      {[250, 870].map((x) => <g key={x}><path d={`M${x - 30} 1080 L${x - 10} 1040 L${x - 10} 950 L${x + 10} 950 L${x + 10} 1040 L${x + 30} 1080Z`} fill="#C89A30" stroke={LINE} strokeWidth={4} /><Nen x={x} y={952} h={60} on={dem ? 0 : 1} />{!dem && <Sang x={x} y={870} r={170} k={0.4} />}</g>)}
      <path d="M340 1080 Q320 1030 346 1000 H384 Q410 1030 390 1080Z" fill="#3E6AA8" stroke={LINE} strokeWidth={4} /><path d="M720 1056 H830 L810 1080 H740Z" fill="#C8322A" stroke={LINE} strokeWidth={4} />{[740, 776, 812].map((x) => <circle key={x} cx={x} cy={1042} r={20} fill="#F0A030" stroke={LINE} strokeWidth={3} />)}
      {/* cột, nền gạch hoa */}
      {[20, 1060].map((x) => <rect key={x} x={x - 46} y={0} width={92} height={1440} fill={dem ? "#34181A" : "#8A3220"} stroke={LINE} strokeWidth={6} />)}
      <Dai a={dem ? "#24222E" : "#C88A5E"} b={dem ? "#0E0E16" : "#8A5236"} y={1394} h={526} />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} x2={W} y1={1430 + i * i * 22 + i * 16} y2={1430 + i * i * 22 + i * 16} stroke="#000" strokeWidth={4} opacity={0.2} />)}
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={540 + (i - 4) * 130} y1={1394} x2={540 + (i - 4) * 280} y2={H} stroke="#000" strokeWidth={4} opacity={0.2} />)}
      {/* vảy vàng rơi trên án, trên nền */}
      {has("bong") && Array.from({ length: 34 }).map((_, i) => { const st = 40 + (i * 23) % 110; const t = Math.max(0, f - st); const y = Math.min(1440 + (i * 37) % 260, 620 + t * t * 0.5); return t > 0 ? <path key={i} d="M-12 -5 L8 -9 L13 4 L-6 9Z" fill={i % 2 ? "#FFE07A" : "#E0A42A"} transform={`translate(${250 + (i * 97) % 620 + Math.sin(t / 6 + i) * 12} ${y}) rotate(${t * 9 + i * 40})`} /> : null; })}
      {dem && <rect width={W} height={H} fill="#080A1C" opacity={0.28} />}
      {has("hien") && <Sang x={560} y={930} r={interpolate(f, has("het") ? [10, 80] : [120, 190], [10, 760], cl)} c="#FFC840" k={0.6} />}
      <Toi k={dem ? 0.75 : 0.5} />
      <Hat n={12} k={0.35} />
    </g>
  );
};

/* ---------- NHÀ BÀ CẨN (trong, gian giữa nhìn ra cửa) ----------
 * Cửa giữa mở ra sân (x 360–720, y 520–1330), tủ chè + ảnh + đồng hồ bên trái, ti vi + lịch bên phải, quạt trần, nền gạch hoa.
 * Mâm cơm trên chiếu giữa (x 540, y ~1660): người ngồi quanh sit x≈0.17 / 0.83 y≈1680 size 560; người ngồi sau mâm x≈0.5 y≈1540 size 520
 * variants: ngay · dem · mua · mam3 / mam4 (ba, bốn bát; bát thứ tư ở góc mâm) · hai (mâm nhỏ hai bát) · chan (dấu chân trẻ từ cửa tới mâm)
 *   · muoi (vệt muối ngang ngưỡng cửa) · ban (bàn gỗ, xấp tiền) · som (rạng sáng) · them (ngồi bậc thềm nhìn ra sân: bậc ở tiền cảnh) */
export const ChauTuNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const mua = has("mua");
  const som = has("som");
  const ngoai = dem ? "#1A2A46" : som ? "#E8A878" : mua ? "#7A8C94" : "#CFE4DC";
  const bat = (x: number, y: number, s = 1, com = true, rieng = false) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {rieng && <Sang x={0} y={-10} r={130} c="#CFE8FF" k={0.75} />}
      <path d="M-46 -20 L46 -20 Q42 22 20 30 H-20 Q-42 22 -46 -20Z" fill={rieng ? "#E6EEF2" : "#F6F2E8"} stroke={LINE} strokeWidth={4} />
      <ellipse cx={0} cy={-20} rx={46} ry={13} fill={rieng ? "#B8C4CC" : "#E0DACA"} stroke={LINE} strokeWidth={4} />
      {com && <path d="M-40 -22 Q-30 -46 0 -48 Q30 -46 40 -22Z" fill="#FFFEF6" stroke={LINE} strokeWidth={3} />}
      <path d="M-40 -2 Q0 12 40 -2" stroke="#3A6AA8" strokeWidth={4} fill="none" />
      {rieng && [[-60, 24], [-72, 8], [58, 30]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={7} ry={4} fill="#FFF" stroke={LINE} strokeWidth={1.5} transform={`rotate(${i * 40} ${a} ${b})`} />)}
    </g>
  );
  return (
    <g>
      <Dai a={dem ? "#2A3038" : som ? "#A89484" : "#A9C2B4"} b={dem ? "#343A40" : som ? "#B8A08A" : "#CFDCC8"} h={1340} />
      <rect y={1130} width={W} height={210} fill={dem ? "#2A2420" : "#8A6A4A"} opacity={0.75} />
      <path d="M0 1130 H1080" stroke={LINE} strokeWidth={5} />
      {/* trần, xà, quạt trần */}
      <rect width={W} height={150} fill={dem ? "#1E2024" : "#E8E2D0"} stroke={LINE} strokeWidth={5} />
      <g transform="translate(540 190)">
        <rect x={-7} y={-110} width={14} height={90} fill="#5A5A5A" />
        {[0, 1, 2].map((i) => { const a = f * (dem ? 0.05 : 0.14) + (i * Math.PI * 2) / 3; return <path key={i} d={`M0 0 L${Math.cos(a) * 250} ${Math.sin(a) * 34 - 10} L${Math.cos(a) * 250} ${Math.sin(a) * 34 + 12}Z`} fill="#7A4A2A" stroke={LINE} strokeWidth={4} />; })}
        <ellipse rx={44} ry={24} fill="#C89A40" stroke={LINE} strokeWidth={4} />
      </g>
      {/* cửa giữa, sân */}
      <rect x={350} y={500} width={380} height={840} fill={ngoai} stroke={LINE} strokeWidth={8} />
      {!dem && !mua && <path d="M350 900 q60 -90 110 -30 q60 -80 120 -10 q70 -60 150 20 V1080 H350Z" fill={som ? "#8A6A58" : "#7AA864"} />}
      {(dem || mua) && <path d="M350 900 q60 -90 110 -30 q60 -80 120 -10 q70 -60 150 20 V1080 H350Z" fill={dem ? "#0E1A26" : "#4E6258"} />}
      <rect x={354} y={1060} width={372} height={70} fill={dem ? "#2A3444" : "#D8C49A"} />
      <path d="M470 1130 V990 H610 V1130" fill="none" stroke={dem ? "#B8902A" : "#E8B830"} strokeWidth={10} />{[495, 520, 545, 570].map((x) => <line key={x} x1={x} x2={x} y1={990} y2={1130} stroke={dem ? "#B8902A" : "#E8B830"} strokeWidth={6} />)}
      <rect x={354} y={1130} width={372} height={206} fill={dem ? "#3A4458" : mua ? "#8A9290" : "#D8A67A"} />
      {mua && <MuaRoi n={34} x0={360} x1={724} y0={510} y1={1330} k={0.65} />}
      {mua && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={410 + i * 88} cy={1190 + (i % 2) * 70} rx={((f + i * 9) % 26) * 1.4} ry={((f + i * 9) % 26) * 0.4} fill="none" stroke="#E0F0F8" strokeWidth={3} opacity={1 - ((f + i * 9) % 26) / 26} />)}
      {[0, 1].map((k) => <path key={k} d={k ? "M730 490 L826 450 V1376 L730 1346Z" : "M350 490 L254 450 V1376 L350 1346Z"} fill={dem ? "#4A2E1E" : "#8A5232"} stroke={LINE} strokeWidth={6} />)}
      {[0, 1].map((k) => [560, 960].map((y) => <path key={`${k}${y}`} d={k ? `M746 ${y} l64 -18 v330 l-64 12Z` : `M334 ${y} l-64 -18 v330 l64 12Z`} fill="none" stroke={dem ? "#2A180E" : "#5E3218"} strokeWidth={6} />))}
      <rect x={336} y={1330} width={408} height={34} fill={dem ? "#4A4038" : "#A89078"} stroke={LINE} strokeWidth={5} />
      {has("muoi") && <g>{Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={350 + i * 6.5} cy={1352 + Math.sin(i * 2.7) * 8} r={6 + (i % 3) * 2} fill="#FFFFFF" />)}<Sang x={540} y={1350} r={280} ry={60} c="#FFFFFF" k={0.5} /></g>}
      {/* trái: tủ chè khảm, ảnh đen trắng, đồng hồ */}
      <rect x={-30} y={860} width={270} height={500} fill={dem ? "#3A1E14" : "#6E3420"} stroke={LINE} strokeWidth={7} />
      {[0, 1].map((i) => <g key={i}><rect x={0 + i * 116} y={1080} width={104} height={240} fill="none" stroke="#C88A4A" strokeWidth={5} /><path d={`M${52 + i * 116} 1290 q-30 -60 6 -110 q30 -30 0 -70`} stroke="#E8DCC0" strokeWidth={6} fill="none" /><circle cx={52 + i * 116} cy={1120} r={14} fill="#E8DCC0" /></g>)}
      <rect x={4} y={890} width={212} height={160} fill={dem ? "#1A2428" : "#BFD4D4"} opacity={0.75} stroke={LINE} strokeWidth={4} />
      {[40, 96, 152].map((x, i) => <path key={x} d={`M${x} 1046 q-14 -50 8 -80 h14 q22 30 8 80Z`} fill={["#3E6AA8", "#E8E0D0", "#A83A2A"][i]} stroke={LINE} strokeWidth={4} />)}
      <rect x={34} y={560} width={160} height={200} fill="#2A1A12" stroke={VANG} strokeWidth={7} /><rect x={50} y={578} width={128} height={164} fill="#D8D2C4" /><circle cx={114} cy={640} r={34} fill="#8A847A" /><path d="M62 742 Q70 684 114 682 Q158 684 166 742Z" fill="#5A544C" /><path d="M80 632 Q84 594 114 596 Q144 594 148 632 Q130 612 114 614 Q98 612 80 632Z" fill="#3A342E" />
      {/* phải: ti vi, kệ, lịch, nón */}
      <rect x={852} y={1100} width={260} height={260} fill={dem ? "#3A2A1E" : "#8A5E3A"} stroke={LINE} strokeWidth={6} />
      <rect x={862} y={930} width={236} height={166} rx={8} fill="#16181C" stroke={LINE} strokeWidth={6} /><path d="M880 946 L960 946 L900 1076 L880 1076Z" fill="#FFF" opacity={0.08} />
      <rect x={880} y={560} width={150} height={220} fill="#FBF6E8" stroke={LINE} strokeWidth={5} /><rect x={880} y={560} width={150} height={60} fill="#C8322A" stroke={LINE} strokeWidth={5} /><text x={955} y={722} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill="#C8322A">9</text>
      <path d="M930 800 l60 70 h-120Z" fill="#E0C888" stroke={LINE} strokeWidth={4} />
      {/* bóng đèn */}
      {(dem || mua) && <g><line x1={780} y1={150} x2={780} y2={300} stroke={LINE} strokeWidth={4} /><circle cx={780} cy={322} r={24} fill="#FFF2B8" stroke={LINE} strokeWidth={4} /></g>}
      {/* nền gạch hoa */}
      <Dai a={dem ? "#4A3C34" : som ? "#B08A6A" : "#D8B894"} b={dem ? "#241C1A" : som ? "#7A5A48" : "#A87E5E"} y={1364} h={556} />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} x2={W} y1={1398 + i * i * 24 + i * 18} y2={1398 + i * i * 24 + i * 18} stroke="#5A2A1A" strokeWidth={4} opacity={0.3} />)}
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={540 + (i - 4) * 140} y1={1364} x2={540 + (i - 4) * 300} y2={H} stroke="#5A2A1A" strokeWidth={4} opacity={0.3} />)}
      {has("ban") && (
        <g>
          <path d="M250 1480 H830 L900 1560 H180Z" fill="#8A4E2A" stroke={LINE} strokeWidth={6} /><rect x={180} y={1560} width={720} height={40} fill="#6A3A1E" stroke={LINE} strokeWidth={6} />
          {[210, 840].map((x) => <rect key={x} x={x} y={1600} width={34} height={240} fill="#5A2E18" stroke={LINE} strokeWidth={5} />)}
          <path d="M620 1476 q-8 -70 40 -74 q50 4 42 74Z" fill="#E8DCC8" stroke={LINE} strokeWidth={5} /><path d="M702 1440 q34 -16 30 -36" stroke="#E8DCC8" strokeWidth={10} fill="none" />
          {[[430, 1532], [500, 1510], [470, 1488]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 7 - 8})`}><path d="M-84 -18 H84 V22 H-84Z" fill="#4E9A86" stroke={LINE} strokeWidth={4} /><path d="M-84 -18 L-66 -38 H100 L84 -18Z" fill="#7AC4AC" stroke={LINE} strokeWidth={4} /><rect x={-18} y={-18} width={36} height={40} fill="#F4EEDC" stroke={LINE} strokeWidth={3} /></g>)}
        </g>
      )}
      {(has("mam3") || has("mam4") || has("hai")) && (
        <g>
          <path d="M150 1540 H930 L1050 1850 H30Z" fill={dem ? "#8A7A4A" : "#D8BC74"} stroke={LINE} strokeWidth={5} />
          {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={180 + i * 66} y1={1540} x2={80 + i * 84} y2={1850} stroke="#A8843E" strokeWidth={3} />)}
          <ellipse cx={540} cy={1706} rx={has("hai") ? 250 : 300} ry={has("hai") ? 84 : 104} fill="#000" opacity={0.25} />
          <ellipse cx={540} cy={1686} rx={has("hai") ? 250 : 300} ry={has("hai") ? 84 : 104} fill="#C8CCCE" stroke={LINE} strokeWidth={6} />
          <ellipse cx={540} cy={1678} rx={has("hai") ? 226 : 272} ry={has("hai") ? 70 : 88} fill="#E4E8E8" stroke="#9AA2A6" strokeWidth={4} />
          {/* đĩa rau, cá, bát canh */}
          <ellipse cx={540} cy={1650} rx={76} ry={22} fill="#FFF" stroke={LINE} strokeWidth={4} /><path d="M484 1648 q24 -34 56 -18 q30 -20 56 16 q-50 18 -112 2Z" fill="#4E9A3E" stroke={LINE} strokeWidth={3} />
          {!has("hai") && <g><ellipse cx={440} cy={1690} rx={64} ry={20} fill="#FFF" stroke={LINE} strokeWidth={4} /><path d="M392 1688 q44 -26 84 0 l20 -12 v24 l-20 -10 q-40 22 -84 -2Z" fill="#C8742E" stroke={LINE} strokeWidth={3} /></g>}
          <ellipse cx={has("hai") ? 540 : 620} cy={1704} rx={58} ry={20} fill="#E8B848" stroke={LINE} strokeWidth={4} />
          {has("hai") ? (
            <g>{bat(400, 1700, 1)}{bat(690, 1700, 1, true, true)}</g>
          ) : (
            <g>
              {bat(330, 1672, 0.92)}{bat(752, 1672, 0.92)}{bat(530, 1752, 1)}
              {has("mam4") && bat(706, 1746, 0.8, false, true)}
              {[[372, 1712, 20], [790, 1706, -30], [590, 1776, 8]].map(([x, y, a], i) => <path key={i} d="M-50 0 H50 M-50 8 H50" stroke="#A8642E" strokeWidth={5} transform={`translate(${x} ${y}) rotate(${a})`} />)}
            </g>
          )}
          {has("hai") && (
            <g>
              <Khoi x={400} y={1650} h={150} n={3} w={14} k={0.45} c="#FFF" />
              {/* hơi nóng bát bên kia tự xoáy */}
              {Array.from({ length: 3 }).map((_, i) => { const a = f / 9 + i * 2.1; return <path key={i} d={`M${690 + Math.cos(a) * 10} 1650 q${Math.cos(a) * 46} -40 ${Math.cos(a + 1) * 8} -80 q${Math.cos(a + 2) * 60} -46 ${Math.cos(a + 3) * 12} -100`} stroke="#FFF" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />; })}
            </g>
          )}
        </g>
      )}
      {has("chan") && [[560, 1392, 0.5], [520, 1436, 0.58], [566, 1486, 0.68], [524, 1540, 0.78], [572, 1600, 0.88]].map(([x, y, s], i) => { const o = interpolate(f, [14 + i * 16, 22 + i * 16], [0, 1], cl); return <g key={i} opacity={o}><DauChan x={x} y={y} s={s} a={180 + (i % 2 ? -7 : 7)} trai={i % 2 === 0} c={dem ? "#BFE0F4" : "#5A7A8A"} k={0.85} /></g>; })}
      {dem && <rect width={W} height={H} fill="#080C1C" opacity={0.3} />}
      {(dem || mua) && <Sang x={780} y={322} r={760} c="#FFC870" k={0.5} />}
      {!dem && !mua && <path d="M356 510 H724 L980 1920 H240Z" fill={som ? "#FFD0A0" : "#FFF6D8"} opacity={0.2} style={{ mixBlendMode: "screen" }} />}
      <Toi k={dem ? 0.75 : som ? 0.6 : 0.42} c="#0A0A10" />
    </g>
  );
};

/* ---------- SÂN, CỔNG NHÀ BÀ CẨN ----------
 * Hiên và bậc thềm bên trái (ngồi bậc sit x≈0.3 y≈1560 size 560), sân gạch, cổng sắt sơn vàng mở bên phải nhìn ra đường làng (đi ra x≈0.75 y≈1640)
 * variants: chieu (mặc định) · sang · dem */
export const ChauTuSanNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const sang = has("sang");
  return (
    <g>
      {dem ? <Dai a="#0E1830" b="#2A3E62" h={1200} /> : sang ? <Dai a="#9CCCE0" b="#F4EED0" h={1200} /> : <Dai a="#8A6A8A" m="#E08A5A" b="#FAD090" h={1200} />}
      {!dem && <Sang x={860} y={900} r={560} c="#FFD890" k={0.7} />}
      <path d={`M0 1040 ${Array.from({ length: 14 }).map((_, i) => `q40 ${-80 - (i % 3) * 36} 80 0`).join(" ")} V1200 H0Z`} fill={dem ? "#0C1826" : sang ? "#5E8E50" : "#6A4A3E"} />
      <rect y={1120} width={W} height={200} fill={dem ? "#1C2C38" : sang ? "#A8C468" : "#C08A44"} />
      {/* tường rào, cổng vàng mở */}
      <rect x={430} y={1080} width={700} height={280} fill={dem ? "#3A3A44" : "#EAD8AE"} stroke={LINE} strokeWidth={6} />
      <rect x={640} y={1060} width={300} height={304} fill={dem ? "#1E2C3C" : sang ? "#C4D480" : "#D8A860"} />
      <path d="M640 1300 L940 1300 L960 1364 H620Z" fill={dem ? "#3A3E4A" : "#D8CCB4"} />
      {[620, 960].map((x) => <g key={x}><rect x={x - 40} y={960} width={80} height={410} fill={dem ? "#4A4850" : "#F2E2BA"} stroke={LINE} strokeWidth={6} /><path d={`M${x - 54} 960 L${x} 910 L${x + 54} 960Z`} fill={dem ? "#5A2A20" : "#C8452C"} stroke={LINE} strokeWidth={5} /></g>)}
      {[0, 1].map((k) => <g key={k} transform={k ? "translate(920 0) skewY(14) translate(-920 -230)" : "translate(660 0) skewY(-14) translate(-660 165)"}>{Array.from({ length: 4 }).map((_, i) => <rect key={i} x={k ? 920 + i * 26 : 570 + i * 26} y={1010} width={11} height={330} fill="#E8B830" stroke={LINE} strokeWidth={3} />)}</g>)}
      {/* nhà: tường, hiên, cột, mái */}
      <rect x={-20} y={560} width={420} height={860} fill={dem ? "#3E4448" : "#BFD0BE"} stroke={LINE} strokeWidth={6} />
      <rect x={60} y={780} width={220} height={620} fill={dem ? "#FFB850" : "#4A2A1A"} stroke={LINE} strokeWidth={7} />
      {dem && <Sang x={170} y={1060} r={420} c="#FFA840" k={0.7} />}
      <path d="M60 780 L10 750 V1430 L60 1400Z" fill="#8A5232" stroke={LINE} strokeWidth={5} /><path d="M280 780 L330 750 V1430 L280 1400Z" fill="#8A5232" stroke={LINE} strokeWidth={5} />
      <rect x={420} y={580} width={44} height={860} fill={dem ? "#5A5450" : "#E8DCC0"} stroke={LINE} strokeWidth={6} />
      <path d="M-40 420 H520 L580 600 H-40Z" fill={dem ? "#4A221A" : "#B8482E"} stroke={LINE} strokeWidth={7} />
      {[0, 1, 2].map((r) => <path key={r} d={`M-30 ${466 + r * 46} ${Array.from({ length: 14 + r }).map(() => "q20 18 40 0").join(" ")}`} stroke={dem ? "#2A100C" : "#7E2616"} strokeWidth={5} fill="none" />)}
      {/* bậc thềm */}
      {[0, 1, 2].map((i) => <path key={i} d={`M-20 ${1420 + i * 48} H${500 + i * 36} V${1470 + i * 48} H-20Z`} fill={dem ? ["#5A5450", "#4E4846", "#423E3C"][i] : ["#D8CCB8", "#C8BCA8", "#B8AC98"][i]} stroke={LINE} strokeWidth={5} />)}
      {/* sân gạch đỏ */}
      <path d={`M0 1564 H572 L560 1364 H${W} V${H} H0Z`} fill={dem ? "#3A2E34" : sang ? "#C88462" : "#A8603E"} />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={i < 2 ? 580 : 0} x2={W} y1={1410 + i * i * 22 + i * 20} y2={1410 + i * i * 22 + i * 20} stroke="#000" strokeWidth={4} opacity={0.18} />)}
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={600 + i * 70} y1={1366} x2={300 + i * 160} y2={H} stroke="#000" strokeWidth={4} opacity={0.14} />)}
      {/* chum, xe máy, dây phơi, cây cau */}
      <path d="M520 1560 q-50 -90 20 -140 h60 q70 50 20 140Z" fill="#7A4428" stroke={LINE} strokeWidth={5} /><ellipse cx={570} cy={1420} rx={44} ry={13} fill="#2A1810" stroke={LINE} strokeWidth={4} />
      {!has("xua") && <g transform="translate(900 1520)"><circle cx={-90} cy={40} r={50} fill="none" stroke="#222" strokeWidth={17} /><circle cx={90} cy={40} r={50} fill="none" stroke="#222" strokeWidth={17} /><path d="M-90 40 L-40 -30 L50 -30 L90 40 L0 40Z" fill="#B8322C" stroke={LINE} strokeWidth={5} /><path d="M-40 -30 L-70 -90 M-100 -92 H-50 M-10 -48 H76 L66 -30 H0Z" stroke={LINE} strokeWidth={11} fill="#333" /></g>}
      <path d="M440 720 Q760 800 1090 700" stroke={LINE} strokeWidth={3} fill="none" />
      {[[560, "#C8D8E8"], [660, "#E8B0A8"], [780, "#8AA87A"]].map(([x, c], i) => <path key={x as number} d={`M${x} ${748 + i * 5} h76 l${6 + Math.sin(f / 18 + i) * 6} 130 h-84Z`} fill={c as string} stroke={LINE} strokeWidth={4} />)}
      <Toi k={dem ? 0.7 : 0.42} c={dem ? "#04060E" : "#2A100C"} />
    </g>
  );
};

/* ---------- TRẠM XÁ ĐÊM (chín năm trước) ----------
 * Phòng sau đẻ bên trái (giường sắt, chăn kẻ; người nằm lie x≈0.36 y≈1330), hành lang tối dẫn ra cửa sau bên phải (người bế bọc đi ra x≈0.78 y≈1600)
 * variants: gan (chỉ giường bệnh, người ngồi đầu giường sit x≈0.74 y≈1560) */
export const ChauTuTramXa: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const nh = Math.sin(f / 2.1) * Math.sin(f / 13) > 0.72 ? 0.55 : 1;
  return (
    <g>
      <Dai a="#3E5654" b="#5A726A" h={1400} />
      <rect y={1000} width={W} height={400} fill="#2E4A48" />
      <path d="M0 1000 H1080" stroke="#1E3230" strokeWidth={7} />
      {/* hành lang sâu bên phải */}
      {!has("gan") && (
        <g>
          <path d="M640 380 H1080 V1560 H640Z" fill="#1E2E30" stroke={LINE} strokeWidth={7} />
          <path d="M640 380 L790 560 V1300 L640 1560Z" fill="#34504C" stroke={LINE} strokeWidth={4} /><path d="M1080 380 L960 560 V1300 L1080 1560Z" fill="#2A4240" stroke={LINE} strokeWidth={4} />
          <path d="M640 380 H1080 L960 560 H790Z" fill="#26393A" stroke={LINE} strokeWidth={4} /><path d="M640 1560 H1080 L960 1300 H790Z" fill="#5A6A62" stroke={LINE} strokeWidth={4} />
          <rect x={806} y={690} width={138} height={610} fill="#0A1222" stroke={LINE} strokeWidth={6} /><circle cx={900} cy={790} r={18} fill="#E8E8D0" /><MuaRoi n={18} x0={810} x1={944} y0={700} y1={1290} k={0.5} />
          <text x={875} y={664} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#E86A5A">LỐI SAU</text>
          <rect x={830} y={430} width={90} height={14} fill="#E8FFF4" opacity={nh} /><Sang x={875} y={460} r={360} c="#B8F0DC" k={0.55 * nh} />
        </g>
      )}
      {/* phòng: cửa sổ mưa, quạt, bảng, cọc truyền */}
      <rect x={80} y={470} width={280} height={330} fill="#12203A" stroke="#D8E0D8" strokeWidth={14} /><path d="M220 470 V800 M80 636 H360" stroke="#D8E0D8" strokeWidth={10} /><MuaRoi n={22} x0={90} x1={352} y0={480} y1={790} k={0.6} />
      <rect x={420} y={500} width={160} height={200} fill="#F0F0E4" stroke={LINE} strokeWidth={5} /><path d="M490 530 h20 v26 h26 v20 h-26 v26 h-20 v-26 h-26 v-20 h26Z" fill="#C8322A" /><path d="M440 640 h120 M440 664 h90" stroke="#8A9490" strokeWidth={6} />
      <g><line x1={96} y1={860} x2={96} y2={1420} stroke="#B8C0C0" strokeWidth={11} /><path d="M60 870 H132" stroke="#B8C0C0" strokeWidth={9} /><rect x={66} y={880} width={44} height={84} rx={14} fill="#E0F0F4" opacity={0.85} stroke={LINE} strokeWidth={4} /><path d={`M88 964 Q100 1100 ${210} 1180`} stroke="#D0E4E8" strokeWidth={4} fill="none" /></g>
      {/* giường sắt */}
      <g>
        <path d="M50 1010 V1500 M50 1040 H60 M630 1120 V1500" stroke="#D0D8D4" strokeWidth={17} strokeLinecap="round" /><path d="M20 1060 H80 M20 1130 H80" stroke="#D0D8D4" strokeWidth={10} />
        <rect x={40} y={1270} width={600} height={110} rx={14} fill="#E8ECE4" stroke={LINE} strokeWidth={6} /><rect x={56} y={1200} width={170} height={84} rx={34} fill="#FFF" stroke={LINE} strokeWidth={5} />
      </g>
      <Dai a="#8A9A8C" b="#4A5A54" y={1500} h={420} />
      {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={0} x2={W} y1={1540 + i * i * 26 + i * 24} y2={1540 + i * i * 26 + i * 24} stroke="#2A3A36" strokeWidth={4} opacity={0.5} />)}
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={540 + (i - 4) * 150} y1={1500} x2={540 + (i - 4) * 280} y2={H} stroke="#2A3A36" strokeWidth={4} opacity={0.5} />)}
      {/* tủ đầu giường, phích, cặp lồng */}
      <rect x={has("gan") ? 660 : 480} y={1480} width={150} height={180} fill="#B8C4BC" stroke={LINE} strokeWidth={6} /><path d={`M${has("gan") ? 690 : 510} 1480 v-110 q26 -24 52 0 v110Z`} fill="#C8483A" stroke={LINE} strokeWidth={5} /><rect x={has("gan") ? 756 : 576} y={1420} width={44} height={60} fill="#D8DCE0" stroke={LINE} strokeWidth={4} />
      <rect x={120} y={290} width={380} height={18} fill="#F0FFF8" opacity={nh} /><Sang x={310} y={320} r={720} c="#C0F0DC" k={0.42 * nh} />
      <Toi k={0.78} c="#040A0C" />
    </g>
  );
};
/* chăn kẻ phủ người nằm giường trạm xá (vẽ ở lớp front không được, nên vẽ thành đồ che trong cảnh cận) */

/* ---------- ĐỒNG, SÔNG, GIẤC MƠ ----------
 * variants: go (gò đất nhỏ giữa đồng, chiều; quỳ x≈0.66 y≈1700 size 640) · mo (giấc mơ: đồng sương, Chầu ngồi lật sổ dưới gốc đa, giếng)
 *   · moDong (mơ, cận dòng trống trong sổ) · song (sông xưa, thuyền nan chở bé Thóc đi xa; người trên bờ y≈1780) · bo (sông vắng, sương, chiều tối) */
export const ChauTuDong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("mo"))
    return (
      <g>
        <Dai a="#4A4A78" m="#A898B8" b="#F0D8B0" h={1300} />
        <Sang x={540} y={780} r={900} c="#FFD880" k={0.7} />
        {/* cây đa và giếng mờ sau lưng */}
        <g opacity={0.55}>
          <path d="M820 1240 Q880 900 850 560 H980 Q960 900 1060 1240Z" fill="#4A4468" /><path d="M870 640 Q700 480 520 440 M930 600 Q1010 440 1090 420" stroke="#4A4468" strokeWidth={50} fill="none" strokeLinecap="round" />
          <TanDa c1="#54507A" c2="#6A6690" c3="#807CA4" x0={420} y0={120} day={420} />
          {[640, 720, 1000].map((x, i) => <path key={x} d={`M${x} 500 Q${x + Math.sin(f / 30 + i) * 10} 700 ${x + 6} ${860 + i * 40}`} stroke="#4A4468" strokeWidth={8} fill="none" />)}
        </g>
        <g opacity={0.75}><Gieng x={170} y={1210} s={0.8} /></g>
        <Dai a="#C8B888" b="#6A6A78" y={1290} h={630} />
        {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${(i * 83) % 1080} ${1340 + (i * 61) % 560} q${Math.sin(f / 18 + i) * 10} -40 ${-8 + Math.sin(f / 18 + i) * 14} -70`} stroke={i % 2 ? "#E8D8A0" : "#9A9478"} strokeWidth={7} fill="none" strokeLinecap="round" />)}
        <ChauDeTu x={540} y={1620} s={1.02} pose="ngoi" mo />
        {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={((i * 230 + f * (0.8 + (i % 3) * 0.4)) % 1600) - 260} cy={1180 + i * 88} rx={400} ry={64 + (i % 3) * 20} fill="#FFF6E8" opacity={0.3} />)}
        <Hat n={40} k={0.7} c="#FFF0B0" />
        <Toi k={0.5} c="#1A1430" />
      </g>
    );
  if (has("song") || has("bo")) {
    const t = has("song") ? interpolate(f, [0, 300], [0, 1], cl) : 1;
    return (
      <g>
        <Dai a="#C88A58" m="#F0C080" b="#FBE6B4" h={900} />
        <circle cx={760} cy={720} r={84} fill="#FFF2C4" /><Sang x={760} y={720} r={560} c="#FFE0A0" k={0.6} />
        <path d="M0 880 Q160 800 330 860 Q560 780 760 850 Q940 810 1080 860 V930 H0Z" fill="#A87A58" />
        <path d={`M0 900 ${Array.from({ length: 18 }).map((_, i) => `q30 ${-44 - (i % 4) * 18} 60 0`).join(" ")} V940 H0Z`} fill="#6A5A3E" />
        <Dai a="#E8C088" m="#B89068" b="#6E5A4C" y={920} h={1000} />
        {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${((i * 191 + f * 1.1) % 1240) - 100} ${950 + ((i * 47) % 560)} q50 -10 110 0`} stroke="#FFF0CC" strokeWidth={4 + (i % 3) * 2} opacity={0.45} fill="none" />)}
        <path d="M700 930 L820 930 L900 1500 L600 1500Z" fill="#FFF2C4" opacity={0.28} />
        {/* thuyền nan xa dần: người chèo đội nón, bé Thóc ngồi quay lại nhìn */}
        {has("song") && (
          <g transform={`translate(${430 + t * 190} ${1290 - t * 190 + Math.sin(f / 18) * 5}) scale(${1.15 - t * 0.45})`}>
            <path d="M-250 10 Q0 60 250 10" stroke="#FFF0CC" strokeWidth={7} fill="none" opacity={0.6} />
            <g transform="translate(140 -10)"><path d="M-40 0 L-34 -120 Q0 -146 34 -120 L40 0Z" fill="#4A3A2E" stroke={LINE} strokeWidth={5} /><circle cy={-156} r={32} fill="#D8A888" stroke={LINE} strokeWidth={5} /><path d="M0 -226 L76 -160 Q0 -140 -76 -160Z" fill="#D8C080" stroke={LINE} strokeWidth={5} /><path d={`M20 -100 L${110 + Math.sin(f / 14) * 24} 60`} stroke="#6A4A2A" strokeWidth={10} /><path d="M20 -100 L60 -50" stroke="#4A3A2E" strokeWidth={22} strokeLinecap="round" /></g>
            <BeThoc x={-70} y={96} s={0.72} />
            <path d="M-250 -22 Q-190 70 0 74 Q190 70 250 -22 Q200 8 0 10 Q-200 8 -250 -22Z" fill="#7A5230" stroke={LINE} strokeWidth={6} />{[-150, -75, 0, 75, 150].map((x) => <path key={x} d={`M${x} 10 v52`} stroke="#4A2E18" strokeWidth={4} />)}
          </g>
        )}
        {has("bo") && <path d="M380 1270 Q460 1300 560 1268 Q540 1310 460 1312 Q400 1310 380 1270Z" fill="#6A4A30" opacity={0.35} />}
        {/* bờ đất, lau */}
        <path d={`M0 1560 Q240 1500 480 1540 Q780 1500 ${W} 1560 V${H} H0Z`} fill="#8A6A44" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 30 }).map((_, i) => { const x = i < 15 ? i * 18 - 20 : 820 + (i - 15) * 19; return <g key={i}><path d={`M${x} ${1640 + (i % 4) * 30} q${Math.sin(f / 20 + i) * 14} -120 ${10 + Math.sin(f / 20 + i) * 22} -${200 + (i * 37) % 120}`} stroke={i % 2 ? "#7A7438" : "#A89A50"} strokeWidth={9} fill="none" strokeLinecap="round" />{i % 3 === 0 && <ellipse cx={x + 10 + Math.sin(f / 20 + i) * 22} cy={1640 + (i % 4) * 30 - 220 - ((i * 37) % 120)} rx={11} ry={40} fill="#EADCB4" />}</g>; })}
        {has("bo") && Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={((i * 260 + f) % 1500) - 200} cy={1080 + i * 90} rx={380} ry={50} fill="#FFF4DC" opacity={0.3} />)}
        <Toi k={0.5} c="#2A1408" />
      </g>
    );
  }
  return (
    <g>
      <Dai a="#5A6A8A" m="#C8988A" b="#F4CE9A" h={1120} />
      <circle cx={250} cy={960} r={92} fill="#FFE6B0" /><Sang x={250} y={960} r={560} c="#FFC080" k={0.65} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${420 + i * 90 + f * 0.5} ${420 + i * 46} q16 -18 30 0 q14 -18 30 0`} stroke="#3A3440" strokeWidth={5} fill="none" />)}
      <path d={`M0 1090 ${Array.from({ length: 12 }).map((_, i) => `q46 ${-50 - (i % 3) * 30} 92 0`).join(" ")} V1160 H0Z`} fill="#5E5048" />
      <Dai a="#B8A054" b="#4E5A30" y={1120} h={800} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${1150 + i * i * 14 + i * 20} Q540 ${1130 + i * i * 14 + i * 20} 1080 ${1156 + i * i * 14 + i * 20}`} stroke="#7A7838" strokeWidth={6} fill="none" opacity={0.7} />)}
      {[0, 1].map((i) => <path key={i} d={`M${i * 640 - 40} ${1180 + i * 30} h360 l-30 40 h-380Z`} fill="#E8C898" opacity={0.6} />)}
      {/* gò đất nhỏ, hương, bánh */}
      <path d="M40 1640 Q120 1400 340 1390 Q560 1400 640 1640 Q340 1700 40 1640Z" fill="#7E5C3A" stroke={LINE} strokeWidth={7} />
      <path d="M90 1600 Q180 1440 340 1424 M400 1430 Q520 1460 590 1600" stroke="#A88050" strokeWidth={10} fill="none" opacity={0.7} strokeLinecap="round" />
      {Array.from({ length: 24 }).map((_, i) => { const a = (i / 23) * Math.PI; const x = 340 - Math.cos(a) * 280; const y = 1640 - Math.sin(a) * 230; return <path key={i} d={`M${x} ${y} q${Math.sin(f / 15 + i) * 8} -34 ${-6 + Math.sin(f / 15 + i) * 12} -56`} stroke={i % 2 ? "#6E8A3A" : "#9AA84A"} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
      <path d="M312 1640 l56 0 l8 -50 q-36 -14 -72 0Z" fill="#E0D0A8" stroke={LINE} strokeWidth={4} />{[-12, 0, 12].map((x) => <g key={x}><line x1={340 + x} y1={1590} x2={340 + x * 1.5} y2={1510} stroke="#B8322C" strokeWidth={4} /><circle cx={340 + x * 1.5} cy={1508} r={5} fill="#FFA850" /></g>)}<Khoi x={340} y={1500} h={360} n={5} w={22} k={0.35} />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${(i * 71) % 1080} ${1740 + (i * 43) % 190} q${Math.sin(f / 16 + i) * 12} -70 ${-10 + Math.sin(f / 16 + i) * 18} -${100 + (i * 29) % 60}`} stroke={i % 3 ? "#5A6E30" : "#A8A850"} strokeWidth={10} fill="none" strokeLinecap="round" />)}
      <Toi k={0.55} c="#1A0C14" />
    </g>
  );
};

/* ================= ẢNH CẬN ================= */

/** Ngựa giấy đỏ trên mâm lễ. gay 0→1: chân khuỵu, thân đổ sập. nang: bụng trĩu như có vật nặng bên trong. */
const NguaGiay: React.FC<{ x: number; y: number; gay?: number; nang?: boolean }> = ({ x, y, gay = 0, nang }) => (
  <g transform={`translate(${x} ${y}) scale(2.3)`}>
    {[[-92, 82], [-66, 62], [66, -62], [92, -80]].map(([lx, ra], i) => <g key={i} transform={`translate(${lx} ${14 + gay * 96}) rotate(${ra * gay})`}><path d="M-15 -14 H15 L12 0 L11 190 H-11 L-12 0Z" fill={i % 3 ? "#B8281E" : "#E0382A"} stroke={LINE} strokeWidth={5} strokeLinejoin="round" transform={`scale(1 ${1 - gay * 0.3})`} /></g>)}
    <g transform={`translate(0 ${gay * 118}) rotate(${gay * 13})`}>
      <path d="M-120 -60 Q-176 -40 -166 60" stroke="#FFD850" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M-118 -10 Q-132 -56 -86 -66 H50 L84 -160 Q138 -186 168 -128 L198 -94 L168 -70 L130 -86 L108 10 Q96 ${nang ? 50 : 24} 40 ${nang ? 62 : 26} Q-40 ${nang ? 74 : 26} -84 ${nang ? 44 : 24} Q-116 20 -118 -10Z`} fill="#E0382A" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
      <path d="M84 -160 Q46 -124 42 -62" stroke="#FFD850" strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d="M100 -168 L106 -200 L122 -174Z" fill="#E0382A" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-44 -72 H28 V-18 H-44Z" fill="#FFD850" stroke={LINE} strokeWidth={4} /><path d="M-44 -34 H28" stroke="#C8322A" strokeWidth={5} /><circle cx={138} cy={-126} r={8} fill={LINE} />
      {[-84, -24, 34, 84].map((d) => <path key={d} d={`M${d} 0 l10 10 l-10 10 l-10 -10Z`} fill="#FFF0B0" />)}
      {gay > 0.5 && <path d="M-30 66 L-14 34 L4 62 L20 30 L40 62" stroke={LINE} strokeWidth={6} fill="#4A0E0A" strokeLinejoin="round" />}
    </g>
  </g>
);

const NenChieu: React.FC<{ c?: string; c2?: string }> = ({ c = "#C49A4E", c2 = "#8E6A2E" }) => (
  <g>
    <rect width={W} height={H} fill={c} />
    {Array.from({ length: 34 }).map((_, i) => <rect key={i} x={i * 32} y={0} width={14} height={H} fill={i % 4 === 0 ? "#A8482E" : c2} opacity={i % 4 === 0 ? 0.35 : 0.28} />)}
    {Array.from({ length: 64 }).map((_, i) => <path key={i} d={`M0 ${i * 30 + 10} H${W}`} stroke="#6A4A1E" strokeWidth={3} opacity={0.28} />)}
  </g>
);
const NenGach: React.FC<{ uot?: boolean }> = ({ uot }) => (
  <g>
    <rect width={W} height={H} fill={uot ? "#6A4234" : "#B8805C"} />
    {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => (
      <g key={`${r}${c}`} transform={`translate(${c * 380 - 40} ${r * 400 - 20})`}>
        <rect width={372} height={392} fill={(r + c) % 2 ? (uot ? "#754A3A" : "#C48C68") : uot ? "#5E3A2E" : "#AE7652"} stroke="#3A1E16" strokeWidth={6} />
        <path d="M186 70 Q240 140 310 196 Q240 250 186 324 Q132 250 62 196 Q132 140 186 70Z" fill="none" stroke={uot ? "#8E6250" : "#DCAA84"} strokeWidth={8} opacity={0.6} />
        <circle cx={186} cy={196} r={34} fill="none" stroke={uot ? "#8E6250" : "#DCAA84"} strokeWidth={7} opacity={0.6} />
      </g>
    )))}
    {uot && <g style={{ mixBlendMode: "screen" }}><path d="M520 0 H900 L760 1920 H300Z" fill="#8AB8E0" opacity={0.2} /><path d="M620 0 H740 L580 1920 H460Z" fill="#C8E4FF" opacity={0.16} /></g>}
  </g>
);

/* tất len vàng bé xíu, đan tay, lỗi một mũi ở gót (mũi đan chéo ngược, hở). Dài ~420 ở s=1, mũi tất sang phải */
const Tat: React.FC<{ x: number; y: number; s?: number; flip?: boolean; a?: number; loe?: boolean }> = ({ x, y, s = 1, flip, a = 0, loe }) => {
  const f = useCurrentFrame();
  const id = useUid("ctTat");
  const p = loe ? 0.5 + 0.5 * Math.sin(f / 7) : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <defs>
        <clipPath id={id}><path d="M-120 -210 L50 -210 L54 -10 Q60 20 110 34 Q206 56 206 112 Q202 170 120 170 L-40 166 Q-126 160 -124 70Z" /></clipPath>
      </defs>
      <path d="M-120 -210 L50 -210 L54 -10 Q60 20 110 34 Q206 56 206 112 Q202 170 120 170 L-40 166 Q-126 160 -124 70Z" fill="#000" opacity={0.3} transform="translate(12 18)" />
      <path d="M-120 -210 L50 -210 L54 -10 Q60 20 110 34 Q206 56 206 112 Q202 170 120 170 L-40 166 Q-126 160 -124 70Z" fill="#F4C62E" stroke="#7A5208" strokeWidth={9} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 16 }).map((_, r) => Array.from({ length: 13 }).map((_, c) => <path key={`${r}-${c}`} d={`M${-130 + c * 27} ${-150 + r * 21} l13 15 l13 -15`} stroke="#C08A14" strokeWidth={5} fill="none" />))}
        <path d="M120 20 Q160 100 120 180 H240 V0Z" fill="#FFDE70" opacity={0.6} />
      </g>
      {/* cổ tất gân */}
      <path d="M-130 -222 H60 V-156 H-130Z" fill="#FFD84E" stroke="#7A5208" strokeWidth={9} strokeLinejoin="round" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-116 + i * 20} x2={-116 + i * 20} y1={-214} y2={-164} stroke="#B8800E" strokeWidth={5} />)}
      <path d="M-40 -220 q-20 -40 -44 -22 q-4 26 44 22 q20 -40 44 -22 q4 26 -44 22" stroke="#E8604A" strokeWidth={8} fill="none" />
      {/* mũi lỗi ở gót: lỗ hở + sợi chéo ngược đỏ sẫm */}
      <g transform="translate(-78 112)">
        {loe && <circle r={54 + p * 10} fill="none" stroke="#FFF4C0" strokeWidth={9} opacity={0.5 + p * 0.5} />}
        <ellipse rx={18} ry={13} fill="#5A3A06" />
        <path d="M-30 -16 L24 18 M-26 18 Q0 -8 34 -20" stroke="#8A5A0A" strokeWidth={9} strokeLinecap="round" />
        <path d="M-30 -16 L24 18" stroke="#FFE68A" strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/* bàn tay ngửa: (x,y) giữa lòng bàn tay, ngón hướng lên */
const LongTay: React.FC<{ x: number; y: number; s?: number; a?: number; flip?: boolean; da?: string; ao?: string; nhan?: boolean }> = ({ x, y, s = 1, a = 0, flip, da = "#EBC6A4", ao = "#5E7486", nhan }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path d="M-120 330 L130 330 L170 900 L-170 900Z" fill={ao} stroke={LINE} strokeWidth={10} />
    {[[-118, -150, 190, -9], [-50, -196, 220, -2], [22, -190, 214, 4], [92, -140, 180, 12]].map(([fx, fy, h, r], i) => <rect key={i} x={fx - 33} y={fy} width={66} height={h} rx={33} fill={da} stroke={LINE} strokeWidth={9} transform={`rotate(${r} ${fx} ${fy + h})`} />)}
    <path d="M128 90 Q214 40 244 -30 Q290 -60 304 -14 Q296 90 190 190Z" fill={da} stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-154 20 Q-160 -20 -120 -20 H100 Q150 -10 152 70 Q170 240 120 340 H-110 Q-170 200 -154 20Z" fill={da} stroke={LINE} strokeWidth={9} />
    <path d="M-120 -14 H96 V10 H-120Z" fill={da} />
    <path d="M-110 70 Q0 30 120 60 M-118 130 Q0 100 60 190 M110 110 Q50 160 40 300" stroke="#A87A58" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
    {nhan && [[-118, -60], [-50, -90], [22, -86], [92, -50]].map(([a1, b1], i) => <path key={i} d={`M${a1 - 18} ${b1} h36 M${a1 - 16} ${b1 + 12} h32`} stroke="#A87A58" strokeWidth={4} opacity={0.8} />)}
  </g>
);

const CLOSEUP_LIST: Record<string, [string, React.FC]> = {
  chauTuMamLe: ["(Chầu Đệ Tứ) mâm lễ vàng cao ngất: vàng mã, quả, ngựa giấy, tờ sớ xin cháu đích tôn", () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Dai a="#3A100C" b="#1A0806" />
        {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={(i * 137 + 60) % 1080} cy={180 + ((i * 97) % 420)} r={46 + (i % 3) * 20} fill="#FFA838" opacity={0.16} />)}
        <Sang x={540} y={700} r={860} c="#FFA030" k={0.5} />
        <NenChieuDuoi />
        {/* mâm đồng chân quỳ */}
        <path d="M200 1380 Q540 1490 880 1380 L820 1480 Q540 1560 260 1480Z" fill="#A8731A" stroke={LINE} strokeWidth={8} />
        <ellipse cx={540} cy={1370} rx={440} ry={96} fill="#E0A82E" stroke={LINE} strokeWidth={8} />
        <ellipse cx={540} cy={1360} rx={390} ry={74} fill="#F6CC56" stroke="#8A5A10" strokeWidth={5} />
        {/* thoi vàng mã xếp tháp */}
        {[[7, 1330], [6, 1260], [5, 1190], [4, 1120], [3, 1050]].map(([n, y], r) => Array.from({ length: n }).map((_, i) => { const x = 540 + (i - (n - 1) / 2) * 112; return <g key={`${r}${i}`} transform={`translate(${x} ${y})`}><path d="M-54 18 L54 18 L42 -36 H-42Z" fill={(i + r) % 2 ? "#F4C430" : "#FFDC62"} stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><path d="M-26 -10 H26" stroke="#C8322A" strokeWidth={9} /></g>; }))}
        {/* quả, hoa hai bên */}
        {[[190, 1270, 52, "#E8483A"], [262, 1210, 48, "#F09A2E"], [180, 1180, 44, "#8ABA4A"], [890, 1270, 52, "#F09A2E"], [826, 1208, 48, "#E8483A"], [900, 1180, 44, "#F0C840"]].map(([x, y, r, c], i) => <g key={i}><circle cx={x as number} cy={y as number} r={r as number} fill={c as string} stroke={LINE} strokeWidth={6} /><ellipse cx={(x as number) - 14} cy={(y as number) - 16} rx={12} ry={8} fill="#FFF" opacity={0.5} /></g>)}
        {/* ngựa giấy đỏ nhỏ trên đỉnh */}
        <g transform={`translate(540 ${930}) rotate(${Math.sin(f / 20) * 1.5})`}>
          <Sang x={0} y={-40} r={220} c="#FFE090" k={0.6} />
          <path d="M-110 90 L-100 0 Q-130 -40 -90 -60 H40 L76 -150 Q130 -176 160 -118 L190 -84 L160 -62 L122 -78 L100 10 L104 90 H74 L66 20 H-62 L-76 90Z" fill="#E0382A" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
          <path d="M76 -150 Q40 -120 34 -60 M-96 -50 Q-160 -30 -150 50" stroke="#FFD850" strokeWidth={15} fill="none" strokeLinecap="round" />
          <path d="M-40 -66 H24 V-16 H-40Z" fill="#FFD850" stroke={LINE} strokeWidth={5} /><circle cx={130} cy={-118} r={8} fill={LINE} />
          {[-70, -20, 30, 70].map((x) => <path key={x} d={`M${x} 4 l10 10 l-10 10 l-10 -10Z`} fill="#FFF0B0" />)}
        </g>
        {/* tờ sớ dựng phía trước */}
        <g transform="translate(540 1500) rotate(-3)">
          <rect x={-330} y={-120} width={660} height={250} fill="#F6DC8A" stroke={LINE} strokeWidth={7} /><rect x={-306} y={-98} width={612} height={206} fill="none" stroke="#C8322A" strokeWidth={7} />
          <text textAnchor="middle" y={-20} fontFamily={FONT} fontWeight={900} fontSize={56} fill="#A81E16">SỚ CẦU TỰ</text>
          <text textAnchor="middle" y={58} fontFamily={FONT} fontWeight={800} fontSize={44} fill="#3A1A10">xin một cháu đích tôn</text>
        </g>
        <Nen x={110} y={1420} h={210} s={1.5} /><Nen x={970} y={1420} h={210} s={1.5} />
        <Sang x={110} y={1050} r={280} k={0.6} /><Sang x={970} y={1050} r={280} k={0.6} />
        <Toi k={0.8} /><Hat n={20} />
      </g>
    );
  }],
  chauTuBatThua: ["(Chầu Đệ Tứ) mâm cơm nhìn từ trên: ba bát, bát thứ tư tự hiện ở góc mâm, vài hạt cơm vương", () => {
    const f = useCurrentFrame();
    const o = interpolate(f, [18, 38], [0, 1], cl);
    const bat = (x: number, y: number, com: boolean, c = "#F8F4EA") => (
      <g transform={`translate(${x} ${y})`}>
        <circle r={122} cx={8} cy={14} fill="#000" opacity={0.25} /><circle r={120} fill={c} stroke={LINE} strokeWidth={8} /><circle r={96} fill={com ? "#FFFFFA" : "#D4D8DA"} stroke="#3A6AA8" strokeWidth={8} />
        {com && Array.from({ length: 26 }).map((_, i) => <ellipse key={i} cx={Math.cos(i * 2.4) * (12 + i * 2.6)} cy={Math.sin(i * 2.4) * (12 + i * 2.6)} rx={11} ry={6} fill="#FFF" stroke="#D8D0BC" strokeWidth={2.5} transform={`rotate(${i * 50} ${Math.cos(i * 2.4) * (12 + i * 2.6)} ${Math.sin(i * 2.4) * (12 + i * 2.6)})`} />)}
        {!com && <path d="M-58 -30 Q0 -70 58 -30" stroke="#FFF" strokeWidth={9} fill="none" opacity={0.7} />}
      </g>
    );
    return (
      <g>
        <NenChieu />
        <circle cx={540} cy={860} r={520} fill="#000" opacity={0.28} transform="translate(14 26)" /><circle cx={540} cy={860} r={516} fill="#C4C9CC" stroke={LINE} strokeWidth={10} /><circle cx={540} cy={860} r={470} fill="#DDE2E3" stroke="#9AA2A6" strokeWidth={6} />
        <circle cx={540} cy={800} r={150} fill="#FFF" stroke={LINE} strokeWidth={7} /><path d="M430 790 q40 -90 110 -60 q70 -30 112 56 q10 70 -100 76 q-110 4 -122 -72Z" fill="#4E9A3E" stroke={LINE} strokeWidth={5} /><path d="M470 780 q60 20 140 -10 M500 830 q60 -10 110 -50" stroke="#2E6A26" strokeWidth={6} fill="none" />
        {bat(290, 640, true)}{bat(800, 640, true)}{bat(300, 1090, true)}
        {[[410, 560, 60], [680, 560, 118], [430, 1140, -20]].map(([x, y, a], i) => <path key={i} d="M-110 0 H110 M-110 16 H110" stroke="#A8642E" strokeWidth={10} strokeLinecap="round" transform={`translate(${x} ${y}) rotate(${a})`} />)}
        <g opacity={o}>
          <Sang x={790} y={1090} r={330} c="#CFE8FF" k={0.8} />
          {bat(790, 1090, false, "#E2EBF0")}
          {[[640, 1170, 20], [676, 1216, 70], [910, 1190, 130], [736, 1250, 10], [850, 1060, 40], [760, 1120, 100]].map(([x, y, a], i) => <ellipse key={i} cx={x} cy={y} rx={15} ry={8} fill="#FFF" stroke={LINE} strokeWidth={3} transform={`rotate(${a} ${x} ${y})`} />)}
        </g>
        <Toi k={0.7} y={46} /><path d="M-100 0 L420 0 L1080 1500 L1080 1920 L700 1920Z" fill="#FFE8B8" opacity={0.12} style={{ mixBlendMode: "screen" }} />
      </g>
    );
  }],
  chauTuDauChan: ["(Chầu Đệ Tứ) hàng dấu chân trẻ con ướt hiện dần trên nền gạch, tới mép mâm cơm thì hết", () => {
    const f = useCurrentFrame();
    const steps: [number, number, number][] = [[430, 1500, 0.86], [610, 1330, 0.9], [452, 1130, 0.94], [632, 950, 0.98], [486, 770, 1.0], [636, 640, 1.0]];
    return (
      <g>
        <NenGach uot />
        {/* mâm ở mép trên */}
        <ellipse cx={540} cy={190} rx={620} ry={270} fill="#000" opacity={0.35} transform="translate(0 34)" /><ellipse cx={540} cy={180} rx={610} ry={262} fill="#B8BEC2" stroke={LINE} strokeWidth={11} /><ellipse cx={540} cy={166} rx={556} ry={224} fill="#D8DEE0" stroke="#8A9296" strokeWidth={7} />
        {[[250, 190], [540, 110], [840, 190]].map(([x, y]) => <g key={x}><path d={`M${x - 110} ${y - 50} H${x + 110} Q${x + 100} ${y + 60} ${x + 46} ${y + 76} H${x - 46} Q${x - 100} ${y + 60} ${x - 110} ${y - 50}Z`} fill="#F6F2E8" stroke={LINE} strokeWidth={8} /><ellipse cx={x} cy={y - 50} rx={110} ry={30} fill="#FFFFFA" stroke={LINE} strokeWidth={7} /><path d={`M${x - 92} ${y + 4} Q${x} ${y + 34} ${x + 92} ${y + 4}`} stroke="#3A6AA8" strokeWidth={8} fill="none" /></g>)}
        {steps.map(([x, y, s], i) => { const o = interpolate(f, [10 + i * 15, 18 + i * 15], [0, 1], cl); return <g key={i} opacity={o}><DauChan x={x + 5} y={y + 7} s={s * 1.5} a={i % 2 ? 7 : -7} trai={i % 2 === 0} c="#1A1010" k={0.35} /><DauChan x={x} y={y} s={s * 1.5} a={i % 2 ? 7 : -7} trai={i % 2 === 0} c="#CDE6F4" k={0.92} />{[[-54, 40], [66, -30], [40, 92]].map(([dx, dy], k) => <circle key={k} cx={x + dx} cy={y + dy} r={7 + k * 2} fill="#CDE6F4" opacity={0.7} />)}</g>; })}
        {/* dép người lớn bên cạnh làm thước đo: dấu chân chỉ bằng nửa chiếc dép */}
        <g transform="translate(880 1180) rotate(9)"><path d="M-74 -170 Q-70 -232 0 -234 Q76 -230 74 -150 Q60 -20 66 100 Q66 176 0 178 Q-64 176 -62 100 Q-58 -20 -74 -170Z" fill="#5A4A3E" stroke={LINE} strokeWidth={9} /><path d="M-72 -110 Q0 -190 72 -104 L66 -44 Q0 -118 -62 -50Z" fill="#8A6A50" stroke={LINE} strokeWidth={8} /></g>
        <Toi k={0.8} c="#060A14" y={45} /><Sang x={540} y={900} r={700} c="#8AB8E8" k={0.22} />
      </g>
    );
  }],
  chauTuUomTay: ["(Chầu Đệ Tứ) bàn tay người mẹ đặt ướm cạnh dấu chân trẻ bốn, năm tuổi", () => {
    const f = useCurrentFrame();
    const x = interpolate(f, [0, 40], [980, 740], cl);
    return (
      <g>
        <NenGach uot />
        <Sang x={380} y={760} r={480} c="#A8D4F4" k={0.4} />
        <DauChan x={368} y={770} s={4.6} a={-5} c="#1A1010" k={0.35} /><DauChan x={356} y={756} s={4.6} a={-5} c="#D2EAF6" k={0.95} />
        {[[150, 1010], [560, 420], [230, 380], [560, 1060]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={13 + i * 3} fill="#CDE6F4" opacity={0.75} />)}
        {/* mu bàn tay úp, ngón duỗi */}
        <g transform={`translate(${x} 830) rotate(4) scale(1.12)`}>
          <path d="M-120 250 L130 250 L200 1100 L-150 1100Z" fill="#8FB0A8" stroke={LINE} strokeWidth={10} />
          {[[-112, -170, 220, -8], [-46, -220, 250, -2], [24, -212, 244, 4], [90, -160, 206, 11]].map(([fx, fy, h, r], i) => <g key={i} transform={`rotate(${r} ${fx} ${fy + h})`}><rect x={fx - 31} y={fy} width={62} height={h} rx={31} fill="#E9C3A0" stroke={LINE} strokeWidth={9} /><path d={`M${fx - 17} ${fy + 14} q17 -16 34 0 v26 q-17 12 -34 0Z`} fill="#F8DCC8" stroke="#A87A58" strokeWidth={4} /><path d={`M${fx - 14} ${fy + 92} q14 8 28 0`} stroke="#A87A58" strokeWidth={5} fill="none" /></g>)}
          <path d="M-130 70 Q-216 20 -236 -60 Q-280 -84 -290 -40 Q-280 80 -170 180Z" fill="#E9C3A0" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-150 30 Q-150 -10 -112 -14 H96 Q142 -4 146 60 Q162 190 124 270 H-112 Q-160 180 -150 30Z" fill="#E9C3A0" stroke={LINE} strokeWidth={9} />
          <path d="M-114 -8 H92 V18 H-114Z" fill="#E9C3A0" /><path d="M-70 40 Q-60 130 -50 200 M0 30 Q4 130 4 210 M66 44 Q60 130 54 200" stroke="#C0906C" strokeWidth={6} fill="none" opacity={0.6} />
        </g>
        {/* vạch ướm */}
        <g opacity={interpolate(f, [50, 70], [0, 1], cl)} stroke="#FFF2C0" strokeWidth={7} strokeDasharray="18 14" fill="none"><path d="M180 430 H860 M180 1060 H860" /></g>
        <Toi k={0.78} c="#060A14" y={42} />
      </g>
    );
  }],
  chauTuDauBau: ["(Chầu Đệ Tứ) dấu chân trẻ con còn ướt trên bậu cửa gỗ đền, ánh trăng ngoài sân, đúng cỡ dấu chân trong nhà", () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Dai a="#182C50" b="#2E4670" h={520} /><Sang x={760} y={140} r={620} c="#B0CCFF" k={0.6} />
        <path d="M0 470 H1080 V1500 H0Z" fill="#7E2E1C" stroke={LINE} strokeWidth={12} /><path d="M0 500 H1080" stroke="#E8A070" strokeWidth={14} opacity={0.6} />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 ${580 + i * 100} Q300 ${560 + i * 100 + (i % 3) * 22} 620 ${590 + i * 100} Q860 ${610 + i * 100} 1080 ${576 + i * 100}`} stroke="#4E160C" strokeWidth={7} fill="none" opacity={0.7} />)}
        <path d="M0 1500 H1080 V1920 H0Z" fill="#3A160E" stroke={LINE} strokeWidth={12} />
        <Sang x={500} y={940} r={560} c="#BFE0FF" k={0.4} />
        <DauChan x={380} y={990} s={4} a={172} c="#120808" k={0.4} /><DauChan x={370} y={978} s={4} a={172} c="#D8EEFA" k={0.95} />
        <DauChan x={730} y={830} s={4} a={186} trai c="#120808" k={0.4} /><DauChan x={720} y={818} s={4} a={186} trai c="#D8EEFA" k={0.95} />
        {[[180, 760], [560, 1180], [900, 1080], [560, 640]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14 + i * 3} fill="#D8EEFA" opacity={0.6 + 0.3 * Math.sin(f / 9 + i)} />)}
        <Toi k={0.78} c="#080610" />
      </g>
    );
  }],
  chauTuTatMe: ["(Chầu Đệ Tứ) một chiếc tất len vàng bé xíu trong lòng bàn tay người mẹ, trước ngực áo", () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Dai a="#7A9A92" b="#4A625C" />
        {/* ngực áo, túi áo */}
        <path d="M-40 1920 V300 Q240 120 540 170 Q840 120 1120 300 V1920Z" fill="#8FB0A8" stroke={LINE} strokeWidth={9} /><path d="M400 170 L540 420 L680 170" stroke={LINE} strokeWidth={9} fill="#E9C3A0" /><path d="M540 420 V1920" stroke="#5E7E76" strokeWidth={8} />{[560, 760].map((y) => <circle key={y} cx={540} cy={y} r={17} fill="#E8F0EA" stroke={LINE} strokeWidth={5} />)}
        <path d="M700 520 H960 V780 Q830 840 700 780Z" fill="#82A49C" stroke="#4E6E66" strokeWidth={8} /><path d="M700 560 H960" stroke="#4E6E66" strokeWidth={6} strokeDasharray="14 9" />
        <Sang x={540} y={900} r={560} c="#FFE090" k={0.55} />
        <g transform={`translate(0 ${Math.sin(f / 26) * 6})`}><LongTay x={520} y={1040} s={1.28} da="#E9C3A0" ao="#8FB0A8" /><Tat x={500} y={960} s={0.98} a={-6} /></g>
        <Toi k={0.7} c="#1A120A" />
      </g>
    );
  }],
  chauTuTatVang: ["(Chầu Đệ Tứ) tay già bà Vang run run chìa chiếc tất len vàng bé xíu lấy trong túi áo", () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Dai a="#3A1410" b="#1C0A08" /><Sang x={540} y={800} r={820} c="#FFA838" k={0.5} />
        {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={(i * 173 + 80) % 1080} cy={200 + ((i * 113) % 360)} r={40 + (i % 3) * 18} fill="#FFB048" opacity={0.2} />)}
        <g transform={`translate(${Math.sin(f * 0.9) * 3} ${Math.sin(f * 1.3) * 3})`}><LongTay x={560} y={1040} s={1.28} flip da="#D8A888" ao="#5E7486" nhan /><Tat x={560} y={940} s={0.98} a={5} flip /></g>
        <Toi k={0.8} /><Hat n={18} />
      </g>
    );
  }],
  chauTuHaiTat: ["(Chầu Đệ Tứ) hai chiếc tất len vàng đặt cạnh nhau trên chiếu, cùng lỗi một mũi ở gót", () => {
    const f = useCurrentFrame();
    const x2 = interpolate(f, [8, 44], [1300, 770], cl);
    const loe = f > 70;
    return (
      <g>
        <NenChieu c="#B88A42" /><Sang x={540} y={860} r={760} c="#FFC860" k={0.5} />
        <Tat x={310} y={850} s={1.12} a={-3} loe={loe} /><Tat x={x2} y={850} s={1.12} a={3} loe={loe} />
        <Toi k={0.78} /><Hat n={18} />
      </g>
    );
  }],
  chauTuSoUot: ["(Chầu Đệ Tứ) tờ sớ vàng ghi ba tên, dưới tên thứ ba giấy tự ướt loang thành một dòng trống", () => {
    const f = useCurrentFrame();
    const w = interpolate(f, [40, 150], [0, 1], cl);
    return (
      <g>
        <Dai a="#4A160E" b="#240A06" /><path d="M0 1380 H1080 V1920 H0Z" fill="#7E2416" stroke={LINE} strokeWidth={8} /><path d={`M0 1440 ${Array.from({ length: 14 }).map(() => "q20 -30 40 0 q20 30 40 0").join(" ")}`} stroke={VANG} strokeWidth={8} fill="none" />
        <Sang x={540} y={760} r={820} c="#FFA838" k={0.45} />
        <g transform="rotate(-2 540 800)">
          <rect x={154} y={274} width={790} height={1080} fill="#000" opacity={0.35} /><rect x={140} y={250} width={790} height={1080} fill="#F4D67C" stroke={LINE} strokeWidth={8} /><rect x={172} y={282} width={726} height={1016} fill="none" stroke="#B8281E" strokeWidth={9} />
          {[[200, 310], [870, 310], [200, 1270], [870, 1270]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={16} fill="#B8281E" />)}
          <text x={535} y={400} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#A81E16" letterSpacing={8}>LÒNG SỚ</text><path d="M300 440 H770" stroke="#A81E16" strokeWidth={6} /><text x={535} y={516} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={38} fill="#5A2A14">Tín chủ và người trong nhà</text>
          {["1. Phạm Thị Cẩn", "2. Vũ Văn Quyết", "3. Trần Thị Dịu"].map((t, i) => <g key={t}><path d={`M220 ${676 + i * 124} H850`} stroke="#B88A3E" strokeWidth={4} strokeDasharray="4 12" /><text x={240} y={662 + i * 124} fontFamily={FONT} fontWeight={800} fontSize={60} fill="#1E1210">{t}</text></g>)}
          {/* vệt ướt loang đúng một dòng */}
          <g opacity={w}><path d={`M${228} ${1000} q40 -34 ${150 * w} -18 q80 -22 ${170 * w} 4 q90 -24 ${180 * w} 6 q70 -6 ${100 * w} 22 q20 46 ${-60 * w} 62 q-90 22 ${-200 * w} 2 q-100 24 ${-200 * w} 0 q-90 18 ${-120 * w} -10 q-40 -30 0 -68Z`} fill="#9A6E2A" opacity={0.6} /><path d={`M250 1014 q60 -20 ${240 * w} -6 q100 -16 ${300 * w} 10`} stroke="#FFF2C0" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" /></g>
          {w > 0.9 && <path d={`M520 1080 q${-6} ${((f - 140) % 60) * 2} 0 ${((f - 140) % 60) * 2.6} q10 -20 0 -${((f - 140) % 60) * 2.6}`} fill="#9A6E2A" opacity={0.7} />}
        </g>
        <Nen x={70} y={1400} h={240} s={1.4} /><Nen x={1010} y={1400} h={240} s={1.4} /><Sang x={70} y={1000} r={300} k={0.6} /><Sang x={1010} y={1000} r={300} k={0.6} />
        <Toi k={0.72} y={44} />
      </g>
    );
  }],
  chauTuCamCo: ["(Chầu Đệ Tứ) cờ lệnh vàng cắm phập xuống chiếu, vòng sáng lan ra, mâm lễ bị gạt sang bên", () => {
    const f = useCurrentFrame();
    const y = interpolate(f, [0, 9], [-900, 0], cl);
    const r = Math.max(0, f - 9);
    const w1 = Math.sin(f / 7) * 16;
    return (
      <g>
        <Dai a="#3A120C" b="#5A2414" /><path d="M0 1080 H1080 V1920 H0Z" fill="#B88A42" />{Array.from({ length: 20 }).map((_, i) => <line key={i} x1={540 + (i - 10) * 70} y1={1080} x2={540 + (i - 10) * 170} y2={1920} stroke="#7E5A24" strokeWidth={7} opacity={0.6} />)}<path d="M0 1080 H1080" stroke="#8A2418" strokeWidth={34} />
        {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={(i * 151 + 60) % 1080} cy={220 + ((i * 97) % 640)} r={40 + (i % 3) * 18} fill="#FFA838" opacity={0.2} />)}
        <Sang x={540} y={900} r={900} c="#FFB838" k={0.6} />
        {[0, 14, 28].map((d) => { const t = Math.max(0, r - d); return t > 0 ? <ellipse key={d} cx={540} cy={1440} rx={t * 14} ry={t * 4.6} fill="none" stroke="#FFE488" strokeWidth={14} opacity={Math.max(0, 1 - t / 46)} /> : null; })}
        {/* hai bàn tay bà Cẩn co lại, vàng mã tung */}
        {[[170, 1500, -20], [900, 1520, 24], [250, 1620, 10], [820, 1640, -14]].map(([x, y0, a], i) => <g key={i} transform={`translate(${x} ${y0 - Math.max(0, Math.sin(Math.min(1, r / 24) * Math.PI)) * 130}) rotate(${a + Math.min(r, 24) * (i % 2 ? 4 : -4)})`}><path d="M-64 22 L64 22 L48 -40 H-48Z" fill="#F4C430" stroke={LINE} strokeWidth={7} /><path d="M-30 -10 H30" stroke="#C8322A" strokeWidth={10} /></g>)}
        <g transform={`translate(540 ${1440 + y}) rotate(${r < 20 ? Math.sin(r * 1.6) * (3 - r * 0.15) : 0})`}>
          <rect x={-17} y={-1240} width={34} height={1240} rx={10} fill="#9C2419" stroke={LINE} strokeWidth={7} /><path d="M-17 -60 L0 30 L17 -60Z" fill="#D8DEE4" stroke={LINE} strokeWidth={6} />{[-1100, -700, -300].map((k) => <rect key={k} x={-22} y={k} width={44} height={24} fill="#FFD860" stroke={LINE} strokeWidth={5} />)}
          <path d={`M17 -1190 Q180 ${-1230 + w1} 330 ${-1180 - w1} L460 ${-1150 - w1} L400 ${-1080 - w1} L470 ${-1000 - w1} L396 ${-930 - w1} L450 ${-850 - w1} L320 ${-820 - w1} Q170 ${-870 + w1} 17 -820Z`} fill={SON} stroke={LINE} strokeWidth={8} strokeLinejoin="round" /><path d={`M17 -1156 Q180 ${-1196 + w1} 350 ${-1140 - w1} L356 ${-870 - w1} Q170 ${-900 + w1} 17 -856Z`} fill="#FFCF3C" stroke="#A86A10" strokeWidth={5} /><circle cx={186} cy={-1016 + w1 * 0.4} r={96} fill={SON} /><text x={186} y={-982 + w1 * 0.4} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={92} fill="#FFE9A0">LỆNH</text>
        </g>
        <Toi k={0.78} /><Hat n={26} />
      </g>
    );
  }],
  chauTuNgua: ["(Chầu Đệ Tứ) con ngựa giấy đỏ trên mâm lễ, bụng trĩu nặng, khoảng giây thứ 4 gãy gục xuống", () => {
    const f = useCurrentFrame();
    const g = interpolate(f, [126, 141, 148, 155], [0, 1, 0.93, 1], cl);
    const truoc = f < 126 ? Math.sin(f * 0.9) * interpolate(f, [50, 126], [0, 5], cl) : 0;
    return (
      <g>
        <Dai a="#3A100C" b="#1A0806" /><Sang x={540} y={760} r={860} c="#FFA030" k={0.55} /><NenChieuDuoi />
        {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={(i * 137 + 60) % 1080} cy={160 + ((i * 97) % 380)} r={46 + (i % 3) * 20} fill="#FFA838" opacity={0.15} />)}
        <path d="M110 1400 Q540 1540 970 1400 L890 1520 Q540 1620 190 1520Z" fill="#A8731A" stroke={LINE} strokeWidth={10} />
        <ellipse cx={540} cy={1390} rx={540} ry={110} fill="#E0A82E" stroke={LINE} strokeWidth={10} /><ellipse cx={540} cy={1378} rx={480} ry={84} fill="#F6CC56" stroke="#8A5A10" strokeWidth={6} />
        {[-400, -280, -160, -40, 80, 200, 320, 430].map((x, i) => <g key={x} transform={`translate(${530 + x} ${1392 + (i % 2) * 14 - 10})`}><path d="M-58 20 L58 20 L45 -40 H-45Z" fill={i % 2 ? "#F4C430" : "#FFDC62"} stroke={LINE} strokeWidth={7} strokeLinejoin="round" /><path d="M-28 -10 H28" stroke="#C8322A" strokeWidth={10} /></g>)}
        <ellipse cx={540} cy={1350} rx={330} ry={34} fill="#5A2A08" opacity={0.4} />
        <NguaGiay x={530 + truoc} y={860} gay={g} nang />
        {f >= 138 && Array.from({ length: 12 }).map((_, i) => { const t = Math.min(1, (f - 138) / 30), k = i % 2 ? 1 : -1; return <circle key={i} cx={540 + k * (140 + i * 30 * t + 60 * t)} cy={1330 - Math.sin(t * Math.PI) * (40 + i * 9)} r={20 + t * 30} fill="#E8C890" opacity={0.42 * (1 - t)} />; })}
        <Nen x={70} y={1470} h={230} s={1.6} lean={f > 136 && f < 165 ? 0.5 : 0} /><Nen x={1010} y={1470} h={230} s={1.6} lean={f > 136 && f < 165 ? -0.5 : 0} />
        <Toi k={0.8} /><Hat n={18} />
      </g>
    );
  }],
  chauTuGach: ["(Chầu Đệ Tứ) bụng ngựa giấy rách, lăn ra hòn gạch quấn khăn xô trẻ con còn dính đất ruộng", () => {
    const f = useCurrentFrame();
    const t = interpolate(f, [12, 58], [0, 1], { ...cl, easing: (v) => 1 - (1 - v) ** 2.4 });
    const x = 330 + t * 300, y = 930 + t * 290, r = -250 + t * 244;
    return (
      <g>
        <Dai a="#3A100C" b="#1A0806" /><path d="M0 760 H1080 V1920 H0Z" fill="#D89A28" /><path d="M0 760 Q540 690 1080 760 V830 Q540 750 0 830Z" fill="#F8D468" stroke={LINE} strokeWidth={9} />
        <Sang x={600} y={1200} r={760} c="#FFE090" k={0.7} />
        {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-40} ${900 + i * 210} Q540 ${830 + i * 220} 1120 ${900 + i * 210}`} stroke="#A8731A" strokeWidth={6} fill="none" opacity={0.45} />)}
        {[[130, 1520, -14], [930, 900, 12], [900, 1560, 20], [300, 1660, 6]].map(([tx, ty, a], i) => <g key={i} transform={`translate(${tx} ${ty}) rotate(${a}) scale(1.7)`}><path d="M-58 20 L58 20 L45 -40 H-45Z" fill={i % 2 ? "#F4C430" : "#FFDC62"} stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><path d="M-28 -10 H28" stroke="#C8322A" strokeWidth={9} /></g>)}
        {/* bụng ngựa giấy rách toạc, lộ nan tre */}
        <g transform="translate(250 640) rotate(-8)">
          <path d="M-420 -260 Q60 -360 420 -230 L470 70 L400 40 L372 150 L300 70 L236 230 L150 110 L70 250 L-20 130 L-110 240 L-190 120 L-420 190Z" fill="#E0382A" stroke={LINE} strokeWidth={12} strokeLinejoin="round" />
          <path d="M372 150 L300 70 L236 230 L150 110 L70 250 L-20 130 L-110 240 L-150 60 Q120 -30 400 40Z" fill="#4A0E0A" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
          {[-60, 60, 180, 300].map((nx) => <path key={nx} d={`M${nx} 20 Q${nx + 26} 90 ${nx - 6} 170`} stroke="#D8B46A" strokeWidth={12} fill="none" strokeLinecap="round" />)}
          {[-300, -180, -60, 60, 180, 300].map((nx, i) => <path key={nx} d={`M${nx} ${-190 + (i % 2) * 40} l26 26 l-26 26 l-26 -26Z`} fill="#FFF0B0" stroke={LINE} strokeWidth={4} />)}
          <path d="M-420 -90 Q0 -170 440 -80" stroke="#FFD850" strokeWidth={26} fill="none" />
        </g>
        {/* vệt đất ruộng rơi theo */}
        {Array.from({ length: 16 }).map((_, i) => { const k = (i + 1) / 17; return t >= k ? <path key={i} d={`M${360 + k * 300 + Math.sin(i * 5) * 70} ${1030 + k * 350 + Math.cos(i * 3) * 34} q18 -16 36 0 q4 20 -18 22 q-24 -2 -18 -22Z`} fill={i % 2 ? "#4E3420" : "#6A4A2C"} stroke={LINE} strokeWidth={3} /> : null; })}
        <ellipse cx={x + 20} cy={y + 190} rx={300} ry={40} fill="#5A2A08" opacity={0.45} />
        <g transform={`translate(${x} ${y}) rotate(${r}) scale(1.16)`}>
          <path d="M-250 -110 L190 -130 L256 -84 L262 110 L200 150 L-236 140Z" fill="#B4492C" stroke={LINE} strokeWidth={11} strokeLinejoin="round" />
          <path d="M190 -130 L256 -84 L262 110 L200 150Z" fill="#7E2E1C" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
          {[[-210, -60], [-196, 70], [150, -70], [140, 84]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={9} fill="#7E2E1C" />)}
          {/* khăn xô trắng ngà quấn quanh, đầu khăn thò */}
          <path d="M-150 -132 Q0 -156 112 -138 Q132 10 104 160 Q-20 176 -146 158 Q-176 10 -150 -132Z" fill="#F2E8D2" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
          <path d="M60 -140 L128 -236 L176 -196 L112 -120Z M66 -136 L20 -226 L-26 -190 L40 -124Z" fill="#E6D8BC" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-154 -70 Q-20 -40 118 -90 M-164 10 Q-10 50 122 -6 M-158 92 Q0 126 114 76" stroke="#BCA884" strokeWidth={8} fill="none" />
          {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${-130 + (i % 8) * 32} ${-110 + Math.floor(i / 8) * 88} v26`} stroke="#D2C4A4" strokeWidth={3} />)}
          <path d="M-140 110 Q-60 70 0 120 Q60 86 100 126 L104 160 Q-20 176 -146 158Z" fill="#6A4A2C" opacity={0.85} /><path d="M-130 -100 q40 -18 66 10 q-30 26 -66 -10Z M40 -20 q40 -14 54 14 q-30 20 -54 -14Z" fill="#6A4A2C" opacity={0.7} />
          <path d="M-246 60 Q-210 40 -170 80 L-176 140 H-238Z M170 70 Q210 50 250 84 L210 140 L160 140Z" fill="#4E3420" />
        </g>
        <Toi k={0.74} /><Hat n={14} />
      </g>
    );
  }],
  chauTuSach: ["(Chầu Đệ Tứ) cuốn sổ ánh vàng mở, dòng chữ các tên trong nhà; hai dòng trống tự sáng lên: GẠO, THÓC", () => {
    const f = useCurrentFrame();
    const a1 = interpolate(f, [46, 70], [0, 1], cl);
    const a2 = interpolate(f, [86, 112], [0, 1], cl);
    const dong = (x: number, y: number, t: string, o: number) => (
      <g opacity={o}><Sang x={x} y={y - 26} r={300} ry={120} c="#FFD040" k={0.9} /><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={112} fill="#FFF8D0" stroke="#A8660E" strokeWidth={10} paintOrder="stroke">{t}</text></g>
    );
    return (
      <g>
        <Dai a="#4A2408" b="#1E0C06" /><Sang x={540} y={800} r={1000} c="#FFB428" k={0.75} />
        {Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-20 0 L-90 -1500 L90 -1500 L20 0Z" fill="#FFE088" opacity={0.08} transform={`translate(540 860) rotate(${i * 22.5 + f * 0.15})`} />)}
        <path d="M20 380 Q280 300 540 390 Q800 300 1060 380 L1080 1240 Q800 1160 540 1260 Q280 1160 0 1240Z" fill={SON} stroke={LINE} strokeWidth={10} /><path d="M50 400 Q290 320 540 420 V1216 Q280 1120 34 1196Z" fill="#FFF8DC" stroke="#A86A10" strokeWidth={8} /><path d="M1030 400 Q790 320 540 420 V1216 Q800 1120 1046 1196Z" fill="#FFF2C4" stroke="#A86A10" strokeWidth={8} />
        {["CẨN", "QUYẾT", "DỊU"].map((t, i) => <text key={t} x={296} y={580 + i * 160} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={72} fill="#7A4A14" opacity={0.85}>{t}</text>)}
        {[0, 1, 2].map((i) => <path key={i} d={`M96 ${612 + i * 160} Q290 ${560 + i * 160} 500 ${626 + i * 160}`} stroke="#C8983E" strokeWidth={5} fill="none" />)}
        {[0, 1].map((i) => <path key={i} d={`M580 ${690 + i * 230} Q790 ${620 + i * 230} 990 ${680 + i * 230}`} stroke="#C8983E" strokeWidth={6} strokeDasharray="16 12" fill="none" />)}
        {dong(786, 648, "GẠO", a1)}{dong(786, 880, "THÓC", a2)}
        <path d="M540 420 V1216" stroke="#A86A10" strokeWidth={7} />
        {/* ngón tay Chầu ở mép dưới */}
        {[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 430} 1230) scale(${k} 1)`}>{[0, 1, 2, 3].map((i) => <rect key={i} x={-110 + i * 52} y={-110 + i * 10} width={48} height={190} rx={24} fill="#F3D8BC" stroke={LINE} strokeWidth={7} />)}<path d="M-150 60 Q0 20 160 70 L220 760 H-210Z" fill="#EDB324" stroke="#7A4A08" strokeWidth={9} /><path d="M-154 80 Q0 40 164 90" stroke={SON} strokeWidth={30} fill="none" /></g>)}
        <Toi k={0.6} c="#2A1004" /><Hat n={50} k={0.8} />
      </g>
    );
  }],
  chauTuXoi: ["(Chầu Đệ Tứ) tay bà xới thìa xôi vàng vào cái bát không, hai bàn tay trẻ con đỡ bát", () => {
    const f = useCurrentFrame();
    const t = interpolate(f, [16, 56], [0, 1], cl);
    const co = f > 58;
    const run = Math.sin(f * 1.2) * 4;
    return (
      <g>
        <Dai a="#34120E" b="#1A0A0A" /><Sang x={540} y={760} r={860} c="#FFB048" k={0.55} />
        {/* tay bé đỡ bát: tay áo nâu vá */}
        {[-1, 1].map((k) => <g key={k} transform={`translate(540 1000) scale(${k} 1)`}><path d="M-330 900 L-440 340 Q-420 180 -300 150 L-170 220 Q-190 420 -120 900Z" fill="#7C5638" stroke={LINE} strokeWidth={11} />{k < 0 && <rect x={-380} y={380} width={140} height={120} fill="#A8784C" stroke="#E8D0A0" strokeWidth={8} strokeDasharray="20 14" transform="rotate(-10 -310 440)" />}<path d="M-320 170 Q-330 40 -220 -10 Q-150 -20 -150 60 Q-150 190 -190 240Z" fill="#EFCFB0" stroke={LINE} strokeWidth={10} /></g>)}
        <path d="M280 860 H800 Q780 1150 650 1210 H430 Q300 1150 280 860Z" fill="#F6F3EA" stroke={LINE} strokeWidth={12} strokeLinejoin="round" /><path d="M302 980 Q540 1060 778 980" stroke="#3A6AA8" strokeWidth={16} fill="none" /><ellipse cx={540} cy={860} rx={262} ry={62} fill="#CFCBBE" stroke={LINE} strokeWidth={11} />
        {co && <path d="M320 850 Q350 690 540 680 Q730 690 760 850 Q540 920 320 850Z" fill="#F6C232" stroke={LINE} strokeWidth={10} />}
        {co && Array.from({ length: 22 }).map((_, i) => <ellipse key={i} cx={370 + ((i * 67) % 340)} cy={740 + ((i * 41) % 110)} rx={17} ry={9} fill="#FFE07A" stroke="#B8801A" strokeWidth={3} transform={`rotate(${i * 43} ${370 + ((i * 67) % 340)} ${740 + ((i * 41) % 110)})`} />)}
        {[-1, 1].map((k) => <g key={k} transform={`translate(540 0) scale(${k} 1)`}>{[0, 1, 2].map((i) => <rect key={i} x={-282 + i * 14} y={950 + i * 64} width={116} height={56} rx={28} fill="#EFCFB0" stroke={LINE} strokeWidth={8} />)}</g>)}
        {/* thìa + tay bà Cẩn */}
        <g transform={`translate(${300 - t * 270 + run} ${-260 + t * 250 + (co ? Math.max(-90, -(f - 58) * 3) : 0)})`}>
          <path d="M1000 420 L1180 180 L1300 380 L1100 600Z" fill="#5A2A4A" stroke={LINE} strokeWidth={11} /><path d="M996 418 L1100 602" stroke={VANG} strokeWidth={30} />
          <path d="M640 800 Q620 770 700 700 L960 480" stroke="#D8DCE0" strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M640 800 Q620 770 700 700 L960 480" stroke={LINE} strokeWidth={4} fill="none" />
          <ellipse cx={610} cy={812} rx={100} ry={52} fill="#D8DCE0" stroke={LINE} strokeWidth={9} transform="rotate(-28 610 812)" />
          {!co && <path d="M520 830 Q520 730 610 720 Q700 730 690 790 Q610 850 520 830Z" fill="#F6C232" stroke={LINE} strokeWidth={9} />}
          <path d="M860 500 Q880 420 970 400 L1070 500 Q1070 580 980 600 Q880 620 860 500Z" fill="#DDB08C" stroke={LINE} strokeWidth={10} />{[0, 1, 2].map((i) => <rect key={i} x={840 + i * 34} y={506 + i * 26} width={120} height={50} rx={25} fill="#DDB08C" stroke={LINE} strokeWidth={8} transform={`rotate(-34 ${900 + i * 34} ${530 + i * 26})`} />)}
        </g>
        {co && <Khoi x={540} y={680} h={420} n={5} w={46} k={0.4} c="#FFF6E0" />}
        <Toi k={0.76} /><Hat n={20} />
      </g>
    );
  }],
  chauTuChanTat: ["(Chầu Đệ Tứ) bàn chân bé gái chín tuổi xỏ ngón vào chiếc tất len bé xíu, không vừa", () => {
    const f = useCurrentFrame();
    const ng = Math.sin(f / 7) * 5;
    return (
      <g>
        <Dai a="#D8A078" b="#A86A48" />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M0 ${200 + i * 260} H1080`} stroke="#7E4A30" strokeWidth={8} opacity={0.4} />)}{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${100 + i * 240} 0 V1920`} stroke="#7E4A30" strokeWidth={8} opacity={0.3} />)}
        <path d="M0 0 H700 L1080 1300 V1920 H500Z" fill="#FFF2C0" opacity={0.28} style={{ mixBlendMode: "screen" }} />
        {[[160, 420, 20], [900, 340, -30], [880, 1440, 60], [130, 1380, 110]].map(([x, y, a], i) => <ellipse key={i} cx={x} cy={y} rx={50} ry={22} fill={i % 2 ? "#C88A2E" : "#8A9A3E"} stroke={LINE} strokeWidth={5} transform={`rotate(${a} ${x} ${y})`} />)}
        {/* ống quần, chân */}
        <g transform={`rotate(${ng * 0.3} 300 700)`}>
          <path d="M-60 360 L330 480 L270 860 L-60 840Z" fill="#3A6A8A" stroke={LINE} strokeWidth={11} /><path d="M300 520 Q420 560 560 590 Q700 600 780 640 Q850 690 820 780 Q780 860 640 870 Q420 890 262 820Z" fill="#F0C8A4" stroke={LINE} strokeWidth={11} strokeLinejoin="round" /><path d="M420 600 q-30 60 10 100" stroke="#B8845E" strokeWidth={8} fill="none" opacity={0.7} />
          {/* tất bé xíu mắc ở đầu ngón cái */}
          {[[826, 846, 34], [800, 792, 38], [818, 730, 40]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r + 6} ry={r} fill="#F0C8A4" stroke={LINE} strokeWidth={9} />)}
          <g transform={`rotate(${ng} 820 660)`}><Tat x={900} y={620} s={0.72} a={-96} /></g>
        </g>
        <g transform="translate(330 1340) rotate(-18)"><path d="M-210 -60 Q-200 -110 -100 -104 H120 Q220 -96 220 0 Q220 90 120 96 H-100 Q-200 100 -210 50Z" fill="#F08AA8" stroke={LINE} strokeWidth={10} /><path d="M20 -100 Q90 -150 130 -96 V90 Q80 140 20 92Z" fill="#E0607E" stroke={LINE} strokeWidth={9} /></g>
        <Toi k={0.4} c="#3A1A0C" />
      </g>
    );
  }],
  chauTuBatSach: ["(Chầu Đệ Tứ) rạng sáng: hai cái bát trên mâm, bát bên kia sạch bong, một hạt cơm vương, nắng sớm", () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Dai a="#C8987A" b="#7A5244" /><path d="M0 1120 H1080 V1920 H0Z" fill="#C8A662" />{Array.from({ length: 16 }).map((_, i) => <line key={i} x1={540 + (i - 8) * 80} y1={1120} x2={540 + (i - 8) * 190} y2={1920} stroke="#94702E" strokeWidth={6} opacity={0.6} />)}
        <rect x={120} y={120} width={360} height={620} fill="#FFE2B0" stroke="#5A3220" strokeWidth={22} /><path d="M300 120 V740 M120 420 H480" stroke="#5A3220" strokeWidth={16} /><Sang x={300} y={430} r={760} c="#FFD890" k={0.7} />
        <ellipse cx={540} cy={1330} rx={520} ry={170} fill="#B8BEC2" stroke={LINE} strokeWidth={11} /><ellipse cx={540} cy={1312} rx={470} ry={140} fill="#DDE2E4" stroke="#8A9296" strokeWidth={7} />
        <g transform="translate(300 1180)" opacity={0.9}><path d="M-150 -60 H150 Q136 100 70 130 H-70 Q-136 100 -150 -60Z" fill="#F6F2E8" stroke={LINE} strokeWidth={10} /><ellipse cy={-60} rx={150} ry={40} fill="#FFFDF4" stroke={LINE} strokeWidth={9} /><path d="M-128 16 Q0 60 128 16" stroke="#3A6AA8" strokeWidth={11} fill="none" /></g>
        <g transform="translate(730 1200) scale(1.28)"><Sang x={0} y={-40} r={300} c="#FFF6D8" k={0.8} /><path d="M-150 -60 H150 Q136 100 70 130 H-70 Q-136 100 -150 -60Z" fill="#F4F8FA" stroke={LINE} strokeWidth={9} /><ellipse cy={-60} rx={150} ry={40} fill="#D0D8DC" stroke={LINE} strokeWidth={8} /><path d="M-100 -62 Q0 -84 90 -66" stroke="#FFF" strokeWidth={10} fill="none" /><path d="M-128 16 Q0 60 128 16" stroke="#3A6AA8" strokeWidth={10} fill="none" />
          {/* lấp lánh sạch bong */}
          {[[-90, -96], [110, -20], [20, -120]].map(([x, y], i) => { const k = Math.max(0, Math.sin(f / 9 + i * 2)); return <path key={i} d="M0 -34 Q4 -4 34 0 Q4 4 0 34 Q-4 4 -34 0 Q-4 -4 0 -34Z" fill="#FFFFFF" transform={`translate(${x} ${y}) scale(${k})`} />; })}
        </g>
        <DauChan x={930} y={1560} s={1.5} a={160} c="#8AB0C4" k={0.55} /><DauChan x={860} y={1700} s={1.6} a={166} trai c="#8AB0C4" k={0.5} />
        <path d="M120 120 H480 L1080 1500 V1920 H600Z" fill="#FFE8B0" opacity={0.2} style={{ mixBlendMode: "screen" }} />
        <Toi k={0.55} c="#2A120C" />
      </g>
    );
  }],
};

/* chiếu cạp điều ở nửa dưới khung cho ảnh cận mâm lễ */
function NenChieuDuoi() {
  return (
    <g>
      <path d="M0 1300 H1080 V1920 H0Z" fill="#B88A42" />
      {Array.from({ length: 18 }).map((_, i) => <line key={i} x1={540 + (i - 9) * 76} y1={1300} x2={540 + (i - 9) * 160} y2={1920} stroke="#7E5A24" strokeWidth={6} opacity={0.6} />)}
      <path d="M0 1300 H1080" stroke="#8A2418" strokeWidth={30} />
    </g>
  );
}

export const CLOSEUP_CT4 = Object.keys(CLOSEUP_LIST);
export const CLOSEUP_CT4_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCT4: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_LIST[item][1];
  return <C />;
};
