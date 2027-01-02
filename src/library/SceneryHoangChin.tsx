import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Ông Hoàng Chín ném lộc ra ngoài cổng" (Đồ Sơn, Hải Phòng; khách sạn dựng) · loạt Mười canh hầu, 15/12/2026.
 * Mọi khóa có tiền tố hoangChin. Vật chứng: cột số chín, phướn đỏ bốn câu thơ (chữ đầu DƯỚI · CHÂN · CỘT · CHÍN),
 * quả trứng gói giấy xi măng, mũ vàng dán ngôi sao giấy, thang máy "tầng 0". Chữ trong hình: font Be Vietnam Pro. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const gid = (n: string, v: string) => `hc-${n}-${v.replace(/[^a-zA-Z0-9]+/g, "_")}`;
const FONT = "Be Vietnam Pro, sans-serif";
const GOLD = "#E8B94A";
const GOLD_D = "#A97C24";
const DO = "#B3201C";
const DO_D = "#7A1210";
const GIAY_XM = "#B79A6C";
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const T: React.FC<{ x: number; y: number; s: number; c?: string; w?: number; a?: "start" | "middle" | "end"; len?: number; op?: number; children: React.ReactNode }> = ({ x, y, s, c = "#222", w = 800, a = "middle", len, op = 1, children }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={op} fontFamily={FONT} {...(len ? { textLength: len, lengthAdjust: "spacingAndGlyphs" as const } : {})}>{children}</text>
);

/* ---------- vật chứng dùng chung ---------- */

/** Ngôi sao giấy năm cánh (bé Mây cắt): tâm (x, y), bán kính r */
export const SaoGiay: React.FC<{ x: number; y: number; r: number; rot?: number }> = ({ x, y, r, rot = -8 }) => {
  const p = Array.from({ length: 10 }).map((_, i) => {
    const a = ((i * 36 - 90) * Math.PI) / 180;
    const k = i % 2 ? r * 0.45 : r;
    return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`;
  });
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M${p.join("L")}Z`} fill="#F4F6FF" stroke={LINE} strokeWidth={Math.max(1.5, r * 0.08)} strokeLinejoin="round" />
      <path d={`M${p[0]} L0 0 L${p[4]} M0 0 L${p[6]}`} stroke="#B8C4E8" strokeWidth={Math.max(1, r * 0.05)} fill="none" />
    </g>
  );
};

/** Mũ bảo hộ vàng nhìn ngang: tâm vành (x, y); s=1 rộng ~200 */
export const MuVang: React.FC<{ x: number; y: number; s?: number; sao?: boolean; bac?: boolean; rot?: number }> = ({ x, y, s = 1, sao, bac, rot = 0 }) => {
  const c = bac ? "#DDBE6A" : "#F5BE22";
  const d = bac ? "#B8994A" : "#C98E0E";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-88 -6 Q-92 -104 0 -108 Q92 -104 88 -6Z" fill={c} stroke={LINE} strokeWidth={5} />
      <path d="M40 -98 Q86 -80 84 -8 L52 -8 Q60 -66 22 -106Z" fill={d} opacity={0.45} />
      <path d="M-16 -110 Q0 -120 16 -110 L14 -10 L-14 -10Z" fill={c} stroke={d} strokeWidth={4} />
      <path d="M-58 -78 Q-70 -50 -68 -26" stroke="#FFF2B8" strokeWidth={8} fill="none" strokeLinecap="round" opacity={bac ? 0.35 : 0.8} />
      <path d="M-108 4 Q0 -22 116 4 Q112 18 96 16 Q0 -4 -92 16 Q-108 16 -108 4Z" fill={c} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
      {sao && <SaoGiay x={-2} y={-58} r={34} />}
    </g>
  );
};

/** Quả trứng luộc: tâm (x, y) */
const Trung: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={4} cy={50} rx={46} ry={10} fill="#000" opacity={0.25} />
    <path d="M0 -64 C34 -64 50 -14 50 10 C50 40 28 54 0 54 C-28 54 -50 40 -50 10 C-50 -14 -34 -64 0 -64Z" fill="#F3DCC0" stroke={LINE} strokeWidth={4} />
    <path d="M20 -44 C40 -16 44 26 14 48 C42 44 50 24 48 6 C46 -14 36 -36 20 -44Z" fill="#C89A74" opacity={0.45} />
    <ellipse cx={-18} cy={-22} rx={9} ry={18} fill="#FFF8EC" opacity={0.8} transform="rotate(14 -18 -22)" />
  </g>
);

/** Hơi ấm bốc */
const HoiAm: React.FC<{ x: number; y: number; h?: number; n?: number; w?: number; op?: number }> = ({ x, y, h = 160, n = 3, w = 40, op = 0.5 }) => {
  const f = useCurrentFrame();
  return (
    <g style={{ filter: "blur(5px)" }}>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f + i * 23) % 70) / 70;
        const xx = x + (i - (n - 1) / 2) * w;
        return <path key={i} d={`M${xx} ${y - t * h * 0.5} q${18 + Math.sin(f / 12 + i) * 8} -${h * 0.25} 0 -${h * 0.5} q-18 -${h * 0.2} 4 -${h * 0.35}`} stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinecap="round" opacity={op * Math.sin(Math.PI * t)} />;
      })}
    </g>
  );
};

/** Người ngồi bó gối, nhìn ngang (gốc = mông chạm đất). phan: 0..1 lộ dần; ngang: 0 gục → 1 ngẩng đầu */
const NguoiNgoi: React.FC<{ x: number; y: number; s?: number; c: string; op?: number; ngang?: number; net?: string }> = ({ x, y, s = 1, c, op = 1, ngang = 0, net }) => {
  const hx = 104 - ngang * 34;
  const hy = -296 - ngang * 20;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      {/* lưng cong, mông, đùi, ống chân, bàn chân */}
      <path d="M-34 0 Q-78 -120 -30 -214 Q-2 -268 52 -262 Q84 -258 92 -226 L96 -196 L158 -222 Q196 -232 202 -192 L206 -38 Q250 -34 252 -8 L252 0 L166 0 L158 -120 L92 -50 Q76 0 40 0Z" fill={c} />
      <ellipse cx={hx} cy={hy} rx={51} ry={58} fill={c} transform={`rotate(${26 - ngang * 34} ${hx} ${hy})`} />
      <path d={`M36 -250 L${hx - 32} ${hy + 22} L${hx + 34} ${hy + 34} L98 -226Z`} fill={c} />
      {/* tay vòng qua gối */}
      <path d="M22 -226 Q60 -120 196 -128 L204 -160 Q100 -156 66 -240Z" fill={c} />
      {net && <path d="M26 -216 Q64 -118 194 -126 M96 -196 L158 -222 M158 -120 L92 -50" stroke={net} strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />}
    </g>
  );
};

/** Người đứng thẳng (bóng), gốc = chân */
const NguoiDung: React.FC<{ x: number; y: number; s?: number; c: string; op?: number }> = ({ x, y, s = 1, c, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M-44 0 L-40 -250 Q-92 -250 -86 -300 L-74 -470 Q-70 -520 -30 -528 L30 -528 Q70 -520 74 -470 L86 -300 Q92 -250 40 -250 L44 0 L8 0 L0 -220 L-8 0Z" fill={c} />
    <rect x={-18} y={-560} width={36} height={40} fill={c} />
    <ellipse cx={0} cy={-604} rx={48} ry={58} fill={c} />
  </g>
);

/* ---------- Ông Hoàng Chín Cờn Môn ----------
 * Áo the đen, khăn xếp đen như thầy đồ (phuday.com, hatvan.vn); bút lông, bát rượu. Râu ba chòm đen ngắn, mặt sáng, buồn mà nghiêm.
 * (x, y) = gấu áo; cao ~1200 ở s=1. pose: but (cầm bút) · mu (hai tay nâng mũ vàng) · chi (chỉ tay) · bat (nghiêng bát rượu) */
export const OngHoangChin: React.FC<{ x: number; y: number; s?: number; flip?: boolean; pose?: "but" | "mu" | "chi" | "bat"; appear?: boolean }> = ({ x, y, s = 1, flip, pose = "but", appear }) => {
  const f = useCurrentFrame();
  const a = appear ? interpolate(f, [62, 125], [0, 1], clamp) : 1;
  const sw = Math.sin(f / 26) * 8;
  const th = 1 + Math.sin(f / 30) * 0.02;
  const id = `hcOng${Math.round(x)}_${Math.round(y)}_${pose}`;
  const ao = `url(#${id}r)`;
  const da = "#F1D9BE";
  const vien = "#8FB8C8";
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id={`${id}g`} cx="50%" cy="42%" r="56%">
          <stop offset="0%" stopColor="#F4FFFF" stopOpacity={0.95} />
          <stop offset="38%" stopColor="#9FE3E6" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#2A8AA0" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34323E" />
          <stop offset="45%" stopColor="#1B1A22" />
          <stop offset="100%" stopColor="#0E0D13" />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 620 * s} rx={560 * s * th} ry={820 * s * th} fill={`url(#${id}g)`} />
      <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
        <circle cx={0} cy={-1010} r={196} fill="#F0FFFF" opacity={0.35} />
        <circle cx={0} cy={-1010} r={196} fill="none" stroke="#F6E9B0" strokeWidth={7} opacity={0.95} />
        <circle cx={0} cy={-1010} r={220} fill="none" stroke="#D8F6F6" strokeWidth={3} opacity={0.7} strokeDasharray="5 13" />
        {/* quần trắng, hài đen thấp thoáng */}
        <path d={`M-150 -60 L-130 10 L-20 10 L-10 -60Z M150 -60 L130 10 L20 10 L10 -60Z`} fill="#ECE8DC" stroke={LINE} strokeWidth={4} />
        {/* thân áo the: hai vạt dài, ánh lụa */}
        <path d={`M-140 -770 Q-210 -420 ${-236 + sw} -30 Q0 ${4 + sw * 0.4} ${236 + sw} -30 Q210 -420 140 -770 Q0 -810 -140 -770Z`} fill={ao} stroke={LINE} strokeWidth={5} />
        <path d={`M-60 -760 Q-100 -400 ${-110 + sw} -26 M70 -760 Q110 -380 ${130 + sw} -26`} stroke="#4A4858" strokeWidth={7} fill="none" opacity={0.7} />
        <path d={`M20 -740 Q44 -400 ${30 + sw} -14`} stroke="#5A586A" strokeWidth={5} fill="none" />
        {/* sóng nước thêu chìm ở gấu */}
        {[-170, -100, -30, 40, 110].map((cx, i) => (
          <path key={cx} d={`M${cx + sw * 0.8} -70 q18 -34 36 0 q18 30 36 0`} stroke={vien} strokeWidth={5} fill="none" opacity={0.75 - (i % 2) * 0.15} />
        ))}
        <path d={`M${-230 + sw} -44 Q0 ${-10 + sw * 0.4} ${230 + sw} -44`} stroke={vien} strokeWidth={5} fill="none" opacity={0.8} />
        {/* hoa văn chữ thọ tròn chìm trên áo */}
        {[[-70, -560], [80, -500], [-96, -330], [100, -270], [0, -420]].map(([cx, cy], i) => (
          <g key={i} opacity={0.45}>
            <circle cx={cx} cy={cy} r={34} fill="none" stroke="#6A687C" strokeWidth={4} />
            <path d={`M${cx - 18} ${cy - 12} h36 M${cx - 18} ${cy} h36 M${cx - 18} ${cy + 12} h36 M${cx} ${cy - 22} v44`} stroke="#6A687C" strokeWidth={4} />
          </g>
        ))}
        {/* vai, ngực, cổ đứng trắng */}
        <path d="M-140 -690 Q-168 -850 -104 -900 Q0 -934 104 -900 Q168 -850 140 -690Z" fill={ao} stroke={LINE} strokeWidth={5} />
        <path d="M-50 -912 Q0 -888 50 -912 L42 -950 L-42 -950Z" fill="#F6F4EC" stroke={LINE} strokeWidth={4} />
        <path d="M10 -900 Q70 -860 96 -740" stroke="#5A586A" strokeWidth={5} fill="none" />
        {[[26, -884], [66, -838], [90, -776]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r={8} fill={GOLD} stroke={LINE} strokeWidth={2.5} />)}
        {/* đầu */}
        <rect x={-34} y={-968} width={68} height={50} fill={da} stroke={LINE} strokeWidth={4} />
        <path d="M-84 -1040 Q-88 -940 0 -926 Q88 -940 84 -1040 Q84 -1120 0 -1122 Q-84 -1120 -84 -1040Z" fill={da} stroke={LINE} strokeWidth={5} />
        <path d="M44 -1104 Q92 -1040 52 -950 Q88 -980 84 -1050 Q80 -1090 44 -1104Z" fill="#B8865E" opacity={0.28} />
        <ellipse cx={-84} cy={-1026} rx={12} ry={22} fill={da} stroke={LINE} strokeWidth={4} />
        <ellipse cx={84} cy={-1026} rx={12} ry={22} fill={da} stroke={LINE} strokeWidth={4} />
        {/* mày, mắt, mũi, miệng, râu */}
        <path d="M-58 -1058 Q-36 -1072 -14 -1058 M58 -1058 Q36 -1072 14 -1058" stroke="#1A1418" strokeWidth={8} fill="none" strokeLinecap="round" />
        {[-36, 36].map((cx) => (
          <g key={cx}>
            <path d={`M${cx - 20} -1034 Q${cx} -1050 ${cx + 20} -1034 Q${cx} -1024 ${cx - 20} -1034Z`} fill="#FBF6EC" stroke={LINE} strokeWidth={3} />
            <circle cx={cx} cy={-1036} r={7.5} fill="#17121A" />
            <circle cx={cx + 2.5} cy={-1039} r={2.5} fill="#fff" />
            <path d={`M${cx - 22} -1036 Q${cx} -1054 ${cx + 22} -1036`} stroke={LINE} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <path d="M-2 -1030 Q-10 -1004 -8 -998 Q0 -992 9 -998" stroke="#A87850" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M-34 -982 Q-14 -994 0 -986 Q14 -994 34 -982" stroke="#1A1418" strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M-15 -972 Q0 -966 15 -972" stroke="#A8483C" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={`M-16 -954 Q0 -946 16 -954 Q${18 + sw * 0.3} -900 ${sw * 0.6} -862 Q${-18 + sw * 0.3} -900 -16 -954Z`} fill="#1A1418" stroke={LINE} strokeWidth={2} />
        {/* khăn xếp đen nhiều nếp */}
        <path d="M-94 -1072 Q-100 -1176 0 -1184 Q100 -1176 94 -1072 Q0 -1108 -94 -1072Z" fill="#14131A" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-94 + i * 4} ${-1084 - i * 22} Q0 ${-1126 - i * 18} ${94 - i * 4} ${-1084 - i * 22}`} stroke="#4C4A5A" strokeWidth={5} fill="none" />)}
        <path d="M-20 -1112 L0 -1138 L20 -1112" stroke="#4C4A5A" strokeWidth={5} fill="none" />
        {/* tay */}
        {pose === "mu" ? (
          <g>
            <path d="M-124 -880 Q-230 -740 -190 -600 Q-120 -560 -40 -590 L-30 -660 Q-110 -660 -110 -770Z" fill={ao} stroke={LINE} strokeWidth={5} />
            <path d="M124 -880 Q230 -740 190 -600 Q120 -560 40 -590 L30 -660 Q110 -660 110 -770Z" fill={ao} stroke={LINE} strokeWidth={5} />
            <MuVang x={0} y={-640} s={1.05} sao />
            <ellipse cx={-70} cy={-612} rx={34} ry={22} fill={da} stroke={LINE} strokeWidth={4} />
            <ellipse cx={70} cy={-612} rx={34} ry={22} fill={da} stroke={LINE} strokeWidth={4} />
          </g>
        ) : (
          <g>
            <path d="M-124 -880 Q-250 -720 -226 -540 L-130 -530 Q-140 -690 -104 -780Z" fill={ao} stroke={LINE} strokeWidth={5} />
            <path d="M-228 -552 L-130 -542" stroke="#F6F4EC" strokeWidth={12} />
            <ellipse cx={-178} cy={-516} rx={30} ry={28} fill={da} stroke={LINE} strokeWidth={4} />
            {pose === "chi" && (
              <g transform={`rotate(${Math.sin(f / 40) * 1.6} 124 -870)`}>
                <path d="M116 -886 Q280 -930 396 -1010 L430 -940 Q300 -820 120 -770Z" fill={ao} stroke={LINE} strokeWidth={5} />
                <path d="M400 -1012 L432 -944" stroke="#F6F4EC" strokeWidth={12} />
                <ellipse cx={444} cy={-996} rx={30} ry={26} fill={da} stroke={LINE} strokeWidth={4} />
                <path d="M460 -1010 L516 -1052" stroke={LINE} strokeWidth={24} strokeLinecap="round" />
                <path d="M460 -1010 L516 -1052" stroke={da} strokeWidth={16} strokeLinecap="round" />
              </g>
            )}
            {pose === "but" && (
              <g>
                <path d="M116 -886 Q280 -800 240 -650 L160 -650 Q170 -740 110 -776Z" fill={ao} stroke={LINE} strokeWidth={5} />
                <g transform={`translate(204 -668) rotate(${18 + Math.sin(f / 18) * 4})`}>
                  <rect x={-8} y={-190} width={16} height={240} rx={5} fill="#B98A4A" stroke={LINE} strokeWidth={3.5} />
                  <path d="M-12 50 Q-16 84 0 116 Q16 84 12 50Z" fill="#15121A" stroke={LINE} strokeWidth={2} />
                </g>
                <ellipse cx={204} cy={-660} rx={32} ry={28} fill={da} stroke={LINE} strokeWidth={4} />
              </g>
            )}
            {pose === "bat" && (
              <g>
                <path d="M116 -886 Q290 -820 310 -690 L230 -660 Q190 -750 110 -776Z" fill={ao} stroke={LINE} strokeWidth={5} />
                <g transform="translate(320 -650) rotate(58)">
                  <path d="M-74 -30 L74 -30 Q62 40 0 44 Q-62 40 -74 -30Z" fill="#D9CBB0" stroke={LINE} strokeWidth={5} />
                  <path d="M-60 -10 Q0 6 60 -10" stroke="#5A7AA0" strokeWidth={5} fill="none" />
                </g>
                <path d={`M364 -596 Q${384 + Math.sin(f / 5) * 3} -300 372 60`} stroke="#E6FBFF" strokeWidth={16} fill="none" opacity={0.85} strokeLinecap="round" />
                <ellipse cx={286} cy={-672} rx={32} ry={28} fill={da} stroke={LINE} strokeWidth={4} />
              </g>
            )}
          </g>
        )}
      </g>
    </g>
  );
};

/* ---------- sóng biển dâng ---------- */
const Song: React.FC<{ y: number; h?: number; v: string; dang?: boolean }> = ({ y, h = 1920, v, dang }) => {
  const f = useCurrentFrame();
  const up = dang ? interpolate(f, [20, 190], [1150, 0], clamp) : 0;
  const lop = (k: number, yy: number, amp: number, sp: number) => {
    const p = Array.from({ length: 13 }).map((_, i) => {
      const x = i * 100 - 60;
      return `${x} ${(yy + Math.sin(i * 0.9 + f / sp + k) * amp).toFixed(1)}`;
    });
    return p;
  };
  return (
    <g transform={`translate(0 ${up})`}>
      <defs>
        <linearGradient id={gid("song", v)} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7FE6DC" />
          <stop offset="22%" stopColor="#2AA5AE" />
          <stop offset="62%" stopColor="#0E5C78" />
          <stop offset="100%" stopColor="#06283F" />
        </linearGradient>
      </defs>
      {[0, 1, 2].map((k) => {
        const p = lop(k * 2, y + k * 150, 34 - k * 6, 13 + k * 4);
        return (
          <g key={k}>
            <path d={`M${p.join(" L")} L1180 ${h} L-60 ${h}Z`} fill={`url(#${gid("song", v)})`} opacity={k === 0 ? 0.82 : 0.6} />
            <path d={`M${p.join(" L")}`} stroke="#F2FFFD" strokeWidth={k === 0 ? 18 : 9} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.95 - k * 0.25} />
            {k === 0 && p.map((q, i) => {
              const [px, py] = q.split(" ").map(Number);
              return <g key={i}><circle cx={px + 20} cy={py + 16} r={20} fill="#F2FFFD" opacity={0.75} /><circle cx={px + 60} cy={py + 30} r={12} fill="#F2FFFD" opacity={0.55} /></g>;
            })}
          </g>
        );
      })}
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${(i * 137) % 1000} ${y + 260 + ((i * 211) % 700)} q50 -26 100 0 q50 24 100 0`} stroke="#BFF4EE" strokeWidth={6} fill="none" opacity={0.3 + 0.2 * Math.sin(f / 16 + i)} strokeLinecap="round" />
      ))}
      {Array.from({ length: 22 }).map((_, i) => {
        const t = ((f * (1 + (i % 3) * 0.4) + i * 19) % 60) / 60;
        return <circle key={`g${i}`} cx={(i * 173) % 1080} cy={y - 10 - Math.sin(Math.PI * t) * (80 + (i % 5) * 26)} r={4 + (i % 3) * 2} fill="#F2FFFD" opacity={0.8 * (1 - t)} />;
      })}
    </g>
  );
};

/* ---------- BÀI THƠ · tấm phướn ----------
 * Thơ tự sáng tác (stories/canh-hau-hoang-chin/loi.md). Chữ đầu mỗi câu viết to. */
export const THO: [string, string][] = [
  ["DƯỚI", "trăng sóng biếc vỗ thềm hoa"],
  ["CHÂN", "bước vào đây phúc đến nhà"],
  ["CỘT", "cả chống trời ngàn tuổi vững"],
  ["CHÍN", "phương tài lộc đổ về ta"],
];

/** Phướn lụa đỏ treo: tâm ngang x, mép trên y, rộng w, cao h. n = số câu đã viết; sang = số chữ đầu đang sáng */
const Phuon: React.FC<{ x: number; y: number; w: number; h: number; tho?: boolean; trong?: boolean; v: string }> = ({ x, y, w, h, tho, trong, v }) => {
  const f = useCurrentFrame();
  const k = Math.sin(f / 22) * 4;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={gid("ph", v)} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8A1412" />
          <stop offset="25%" stopColor="#C62A22" />
          <stop offset="55%" stopColor="#A81C18" />
          <stop offset="80%" stopColor="#CC2E26" />
          <stop offset="100%" stopColor="#861210" />
        </linearGradient>
      </defs>
      <rect x={-w / 2 - 20} y={-16} width={w + 40} height={20} rx={8} fill={GOLD} stroke={LINE} strokeWidth={4} />
      <g opacity={trong ? 0.5 : 1}>
        <path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2 + k} ${h} L${k} ${h + w * 0.16} L${-w / 2 + k} ${h}Z`} fill={`url(#${gid("ph", v)})`} stroke={LINE} strokeWidth={4} />
        <path d={`M${-w / 2 + 12} 10 L${w / 2 - 12} 10 L${w / 2 - 12 + k} ${h - 8} L${k} ${h + w * 0.16 - 16} L${-w / 2 + 12 + k} ${h - 8}Z`} fill="none" stroke={GOLD} strokeWidth={5} />
      </g>
      {tho && THO.map(([a, b], i) => {
        const yy = h * (0.17 + i * 0.235);
        return (
          <g key={a} opacity={trong ? [1, 1, 0.5, 0.16][i] : 1}>
            <T x={0} y={yy} s={w * 0.29} w={900} c={trong ? "#FFE9A0" : GOLD}>{a}</T>
            <T x={0} y={yy + w * 0.16} s={w * 0.062} w={800} c={trong ? "#FFE9A0" : "#F0CE78"} len={w * 0.82} op={trong ? 0.5 : 0.95}>{b}</T>
          </g>
        );
      })}
    </g>
  );
};

/* hoangChinPhuon: trọn tấm phướn. variants: viet (nét chữ hiện dần theo bút) · du (trọn bài, mặc định) · c1 c2 c3 c4 (chữ đầu thứ n sáng, chữ khác mờ) */
const PhuonTo: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const n = has("c1") ? 1 : has("c2") ? 2 : has("c3") ? 3 : has("c4") ? 4 : 0;
  const viet = has("viet");
  const nen = gid("phn", variant);
  const ROW = [390, 755, 1120, 1485];
  const k = Math.sin(f / 24) * 5;
  const p = viet ? interpolate(f, [12, 150], [0, 4], clamp) : 4;
  const cau = Math.min(3, Math.floor(p));
  const trongCau = p - cau;
  const butX = trongCau < 0.45 ? 170 + (trongCau / 0.45) * 620 : 150 + ((trongCau - 0.45) / 0.55) * 760;
  const butY = ROW[cau] + (trongCau < 0.45 ? Math.sin(f * 0.9) * 46 - 60 : 78 + Math.sin(f * 0.9) * 16);
  return (
    <g>
      <defs>
        <linearGradient id={nen} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7E100E" />
          <stop offset="22%" stopColor="#B82420" />
          <stop offset="48%" stopColor="#9C1815" />
          <stop offset="76%" stopColor="#BE2822" />
          <stop offset="100%" stopColor="#780E0C" />
        </linearGradient>
        <radialGradient id={`${nen}v`} cx="50%" cy="45%" r="70%">
          <stop offset="55%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={n ? 0.75 : 0.45} />
        </radialGradient>
      </defs>
      {/* sau phướn: cột đá, sảnh mờ, đèn vàng */}
      <rect width={W} height={H} fill="#2A1A16" />
      <rect x={120} width={840} height={H} fill="#D8CFC2" opacity={0.35} />
      {[60, 1020].map((x, i) => <g key={x}><circle cx={x} cy={260 + i * 900} r={70} fill="#FFDC90" opacity={0.35} style={{ filter: "blur(14px)" }} /><circle cx={x} cy={900 - i * 500} r={46} fill="#FFDC90" opacity={0.3} style={{ filter: "blur(12px)" }} /></g>)}
      {/* lụa đỏ */}
      <rect x={30} y={120} width={1020} height={26} rx={12} fill={GOLD} stroke={LINE} strokeWidth={5} />
      {[54, 1026].map((x) => <circle key={x} cx={x} cy={133} r={26} fill={GOLD} stroke={LINE} strokeWidth={5} />)}
      <path d={`M70 146 L1010 146 L${1010 + k} 1660 L${540 + k} 1740 L${70 + k} 1660Z`} fill={`url(#${nen})`} stroke={LINE} strokeWidth={6} />
      {[230, 420, 640, 850].map((x, i) => <path key={x} d={`M${x} 150 Q${x + 20 + k * (i % 2 ? 1 : -1)} 900 ${x + k} 1690`} stroke={i % 2 ? "#E2463A" : "#6A0C0A"} strokeWidth={18} fill="none" opacity={0.22} />)}
      <path d={`M98 172 L982 172 L${982 + k} 1640 L${540 + k} 1706 L${98 + k} 1640Z`} fill="none" stroke={GOLD} strokeWidth={7} />
      <path d={`M112 186 L968 186 L${968 + k} 1630 L${540 + k} 1692 L${112 + k} 1630Z`} fill="none" stroke={GOLD_D} strokeWidth={3} />
      {Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${90 + i * 64 + k} ${1664 + (i < 8 ? i : 14 - i) * 10} v${46 + Math.sin(f / 10 + i) * 4}`} stroke={GOLD} strokeWidth={7} strokeLinecap="round" />)}
      {/* bốn câu */}
      {THO.map(([a, b], i) => {
        const y = ROW[i];
        const da = n ? i < n : true;
        const dang = n === i + 1;
        const lo = viet ? interpolate(p, [i, i + 0.45], [0, 1], clamp) : 1;
        const lo2 = viet ? interpolate(p, [i + 0.45, i + 1], [0, 1], clamp) : 1;
        const nh = dang ? interpolate(f, [0, 14], [0.5, 1], clamp) : 1;
        const cid = `${nen}c${i}`;
        return (
          <g key={a}>
            <defs>
              <clipPath id={cid}><rect x={110} y={y - 240} width={860 * lo} height={312} /></clipPath>
              <clipPath id={`${cid}b`}><rect x={110} y={y + 10} width={860 * lo2} height={140} /></clipPath>
            </defs>
            {dang && <ellipse cx={540} cy={y - 60} rx={430} ry={170} fill="#FFC850" opacity={0.42 * nh} style={{ filter: "blur(40px)", mixBlendMode: "screen" }} />}
            <g clipPath={`url(#${cid})`} opacity={da ? 1 : 0.28}>
              <T x={546} y={y + 6} s={212} w={900} c="#3A0604" op={0.5}>{a}</T>
              <T x={540} y={y} s={212} w={900} c={n && da ? "#FFF0B4" : "#F2C552"}>{a}</T>
            </g>
            <g clipPath={`url(#${cid}b)`} opacity={n ? 0.2 : 1}>
              <T x={540} y={y + 112} s={54} w={800} c="#F8DC94">{b}</T>
            </g>
          </g>
        );
      })}
      {viet && p < 4 && (
        <g transform={`translate(${butX} ${butY}) rotate(22)`}>
          <path d="M-16 -50 Q-22 -10 0 22 Q22 -10 16 -50Z" fill="#E8B030" stroke={LINE} strokeWidth={4} />
          <rect x={-14} y={-74} width={28} height={26} fill="#8A5A2A" stroke={LINE} strokeWidth={3} />
          <rect x={-11} y={-420} width={22} height={348} rx={6} fill="#B98A4A" stroke={LINE} strokeWidth={4} />
          <path d="M-46 -250 Q-60 -190 -20 -176 L40 -190 Q60 -230 34 -262Z" fill="#F1D9BE" stroke={LINE} strokeWidth={5} />
          {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${-240 + i * 22} q30 -8 58 0`} stroke={LINE} strokeWidth={4} fill="none" />)}
          <path d="M20 -262 L60 -180 Q220 -120 420 -60 L560 -330 Q260 -330 20 -262Z" fill="#1B1A22" stroke={LINE} strokeWidth={6} />
          <path d="M22 -262 L58 -184" stroke="#F6F4EC" strokeWidth={14} />
        </g>
      )}
      <rect width={W} height={H} fill={`url(#${nen}v)`} />
    </g>
  );
};

/* ---------- mảnh của sảnh ---------- */

/** Khách ngồi quay lưng (tiền cảnh). kieu: ngoi · tay (giơ tay xin lộc) · vo (đứng vỗ tay) */
const Khach: React.FC<{ kieu: "ngoi" | "tay" | "vo"; toi?: boolean }> = ({ kieu, toi }) => {
  const f = useCurrentFrame();
  const AO = ["#3A4668", "#7A3048", "#4A6A5A", "#8A6A3A", "#5A3A6A", "#2E5A78", "#A0505A", "#3A3A44"];
  const TOC = ["#1A1418", "#2A1C1A", "#141014", "#3A2A22", "#4A4448"];
  const da = "#E8C4A0";
  const mot = (x: number, y: number, s: number, i: number) => {
    const dy = kieu === "vo" ? -120 + Math.abs(Math.sin(f / 7 + i)) * 8 : 0;
    const a = Math.sin(f / (kieu === "vo" ? 2.4 : 9) + i * 1.7);
    const nu = i % 3 === 1;
    return (
      <g key={`${x}-${y}`} transform={`translate(${x} ${y + dy}) scale(${s})`}>
        {kieu === "tay" && (
          <g stroke={LINE} strokeWidth={4}>
            <path d={`M70 -60 Q${110 + a * 10} -190 ${84 + a * 16} -300 L${52 + a * 16} -300 Q${66 + a * 8} -180 34 -80Z`} fill={AO[i % 8]} />
            <circle cx={68 + a * 16} cy={-318} r={22} fill={da} />
            {[-14, 0, 14].map((d) => <path key={d} d={`M${68 + a * 16 + d * 0.7} -332 l${d * 0.6} -26`} stroke={LINE} strokeWidth={13} strokeLinecap="round" />)}
            {[-14, 0, 14].map((d) => <path key={`b${d}`} d={`M${68 + a * 16 + d * 0.7} -332 l${d * 0.6} -26`} stroke={da} strokeWidth={7} strokeLinecap="round" />)}
            {i % 2 === 0 && <path d={`M-70 -60 Q${-104 - a * 10} -180 ${-80 - a * 12} -280 L${-50 - a * 12} -280 Q-60 -170 -34 -80Z`} fill={AO[i % 8]} />}
            {i % 2 === 0 && <circle cx={-66 - a * 12} cy={-296} r={21} fill={da} />}
          </g>
        )}
        {kieu === "vo" && (
          <g stroke={LINE} strokeWidth={4}>
            <path d="M84 -40 Q150 -110 104 -190 L78 -172 Q104 -120 50 -70Z" fill={AO[i % 8]} />
            <path d="M-84 -40 Q-150 -110 -104 -190 L-78 -172 Q-104 -120 -50 -70Z" fill={AO[i % 8]} opacity={0} />
            <g transform={`translate(${92 + a * 7} -206)`}><ellipse cx={0} cy={0} rx={17} ry={25} fill={da} transform="rotate(18)" /></g>
            <g transform={`translate(${116 - a * 7} -210)`}><ellipse cx={0} cy={0} rx={17} ry={25} fill={da} transform="rotate(-18)" /></g>
          </g>
        )}
        <path d={`M-104 ${kieu === "vo" ? 260 : 120} Q-110 -70 -44 -96 L44 -96 Q110 -70 104 ${kieu === "vo" ? 260 : 120}Z`} fill={AO[i % 8]} stroke={LINE} strokeWidth={4} />
        <path d="M40 -92 Q88 -60 92 110 L60 110 Q62 -40 20 -94Z" fill="#000" opacity={0.18} />
        <rect x={-18} y={-120} width={36} height={34} fill={da} stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-160} rx={50} ry={56} fill={TOC[i % 5]} stroke={LINE} strokeWidth={4} />
        {nu && <circle cx={0} cy={-216} r={24} fill={TOC[i % 5]} stroke={LINE} strokeWidth={4} />}
        <path d="M-30 -190 Q0 -206 28 -192" stroke="#5A4A50" strokeWidth={4} fill="none" opacity={0.7} />
        {kieu === "ngoi" && i % 4 === 2 && (
          <g>
            <path d="M60 -50 Q100 -130 84 -210 L58 -206 Q70 -130 30 -70Z" fill={AO[i % 8]} stroke={LINE} strokeWidth={4} />
            <rect x={44} y={-296} width={54} height={92} rx={9} fill="#15151C" stroke={LINE} strokeWidth={3} />
            <rect x={50} y={-289} width={42} height={76} rx={4} fill="#F0C070" />
          </g>
        )}
      </g>
    );
  };
  return (
    <g opacity={toi ? 1 : 1} style={toi ? { filter: "brightness(0.3) saturate(0.7)" } : undefined}>
      {Array.from({ length: 8 }).map((_, i) => mot(50 + i * 142, 1716, 0.72, i))}
      {Array.from({ length: 6 }).map((_, i) => mot(20 + i * 208, 1880, 1.02, i + 3))}
    </g>
  );
};

/** Lộc bay: từ tay Ông (giữa) vòng qua đầu khách, ra cửa kính bên trái */
const LocBay: React.FC<{ tu: [number, number]; toi: [number, number]; dinh: number }> = ({ tu, toi, dinh }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 18 }).map((_, i) => {
        const t = ((f + i * 4.3) % 62) / 62;
        const x = tu[0] + (toi[0] - tu[0]) * t + Math.sin(i * 2.1) * 46 * Math.sin(Math.PI * t);
        const y = tu[1] + (toi[1] - tu[1]) * t - Math.sin(Math.PI * t) * (dinh + (i % 4) * 34);
        const s = 1.1 - t * 0.62;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${f * 9 + i * 50}) scale(${s})`}>
            {i % 3 === 2 ? (
              <circle r={19} fill={GOLD} stroke={LINE} strokeWidth={4} />
            ) : (
              <g>
                <rect x={-24} y={-34} width={48} height={68} rx={5} fill="#E02A22" stroke={LINE} strokeWidth={4} />
                <circle r={12} fill={GOLD} />
              </g>
            )}
          </g>
        );
      })}
      <path d={`M${tu[0]} ${tu[1]} Q${(tu[0] + toi[0]) / 2} ${Math.min(tu[1], toi[1]) - dinh * 1.5} ${toi[0]} ${toi[1]}`} stroke="#FFE08A" strokeWidth={26} fill="none" opacity={0.28} style={{ filter: "blur(10px)", mixBlendMode: "screen" }} />
    </g>
  );
};

/** Đèn chùm pha lê */
const DenChum: React.FC<{ x: number; y: number; s?: number; tat?: boolean }> = ({ x, y, s = 1, tat }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 44) * 0.8}) scale(${s})`}>
        <line x1={0} y1={-260} x2={0} y2={-60} stroke={tat ? "#3A3430" : GOLD_D} strokeWidth={8} />
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <ellipse cx={0} cy={-50 + k * 52} rx={170 - k * 48} ry={26 - k * 5} fill={tat ? "#2A2420" : GOLD} stroke={LINE} strokeWidth={4} />
            {Array.from({ length: 11 - k * 2 }).map((_, i, a) => {
              const u = i / (a.length - 1) - 0.5;
              const px = u * (320 - k * 92);
              return <path key={i} d={`M${px} ${-44 + k * 52} l-8 22 l8 24 l8 -24Z`} fill={tat ? "#4A5058" : Math.sin(f / 5 + i * 2 + k) > 0.5 ? "#FFFFFF" : "#FFF0C0"} stroke={LINE} strokeWidth={1.5} />;
            })}
          </g>
        ))}
        {!tat && Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-144 + i * 48} -66 q-8 -22 0 -36 q8 14 0 36`} fill="#FFF6D0" stroke={GOLD_D} strokeWidth={2} />)}
      </g>
      {!tat && <Glow x={x} y={y} r={420 * s} k={0.75} />}
    </g>
  );
};

/** Vệt ẩm trên đá: muc 1 = bàn tay … 3 = người ngồi bó gối (t 0..3) */
const VetAm: React.FC<{ x: number; y: number; s: number; t: number; c?: string }> = ({ x, y, s, t, c = "#4A5258" }) => {
  const o = (a: number) => Math.max(0, Math.min(1, t - a));
  const vid = `hc-vet-${Math.round(x)}-${Math.round(s * 100)}`;
  return (
    <g style={{ filter: `blur(${2.2 * s}px)` }}>
      <g transform={`translate(${x + 30 * s} ${y - 210 * s}) scale(${s})`} opacity={0.62 * o(0) * (1 - o(1) * 0.5)}>
        <ellipse cx={0} cy={0} rx={30} ry={36} fill={c} />
        {[-24, -9, 7, 22].map((dx, i) => <rect key={dx} x={dx - 6} y={-84 + Math.abs(i - 1.5) * 8} width={13} height={62} rx={6} fill={c} />)}
        <rect x={26} y={-24} width={13} height={44} rx={6} fill={c} transform="rotate(38 32 0)" />
      </g>
      <g opacity={0.6 * o(1)}>
        {/* đầu và vai: phần trên của người ngồi, chân còn chưa hiện */}
        <defs><linearGradient id={`${vid}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0.5" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient><mask id={vid} maskUnits="userSpaceOnUse" x={x - 400 * s} y={y - 400 * s} width={800 * s} height={420 * s}><rect x={x - 400 * s} y={y - 400 * s} width={800 * s} height={260 * s} fill={`url(#${vid}g)`} /></mask></defs>
        <g mask={`url(#${vid})`}><NguoiNgoi x={x - 78 * s} y={y} s={s} c={c} /></g>
      </g>
      <NguoiNgoi x={x - 78 * s} y={y} s={s} c={c} op={0.72 * o(2)} />
    </g>
  );
};

/** Cửa thang máy inox + bảng số đỏ */
const Thang: React.FC<{ x: number; y: number; w: number; h: number; so: string; toi?: boolean }> = ({ x, y, w, h, so, toi }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-16} y={-16} width={w + 32} height={h + 16} fill={toi ? "#1C1A1E" : "#8E7A58"} stroke={LINE} strokeWidth={5} />
    <rect width={w} height={h} fill={toi ? "#26262C" : "#C4C8CE"} stroke={LINE} strokeWidth={4} />
    <path d={`M${w * 0.1} ${h} L${w * 0.3} 0 L${w * 0.42} 0 L${w * 0.22} ${h}Z M${w * 0.62} ${h} L${w * 0.82} 0 L${w * 0.88} 0 L${w * 0.68} ${h}Z`} fill="#fff" opacity={toi ? 0.04 : 0.4} />
    <line x1={w / 2} y1={0} x2={w / 2} y2={h} stroke={LINE} strokeWidth={5} />
    <rect x={w / 2 - 44} y={-84} width={88} height={56} rx={6} fill="#14080A" stroke={LINE} strokeWidth={4} />
    <T x={w / 2} y={-42} s={44} w={900} c="#FF3A2A">{so}</T>
  </g>
);

/* ---------- hoangChinSanh: sảnh khách sạn, cột số chín ở giữa ----------
 * Trần thạch cao, hai đèn chùm, cửa kính ra cổng (trái), thang máy (phải), cột chín giữa (x 540, rộng 240), nền đá bóng.
 * (đứng trên sập trước cột: y≈1470 size 560 · đứng dưới nền hai bên: y≈1640 size 560 · khách ngồi là hình vẽ ở mép dưới)
 * variants: doDang (bê tông trần, cột đánh số 7 8 9, bàn kế toán ban) · da (ốp đá xong, ban ngày, vắng) · am (vệt ẩm bàn tay)
 *   treo (phướn đỏ trơn phủ cột) · le (khai trương: băng rôn, lễ, sập hầu, nến) · tho (phướn có thơ)
 *   ngoi / tay / vo (khách ngồi, giơ tay, đứng vỗ tay) · nem (lộc bay ra cửa kính)
 *   toi (tắt đèn) · sang (cột sáng từ trong, người ngồi bó gối) · ngang (người ấy từ từ ngẩng đầu) · dung (đứng dậy)
 *   song (sóng biển dâng sau cột) · ong (Ông Hoàng Chín đứng trên sóng) · dang (sóng và Ông dâng lên) · mu / chi (tư thế Ông)
 *   tan (rạng sáng, sóng tan, cột khô) · trong (đã gỡ cột chín, dây chắn) */
const Sanh: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dd = has("doDang");
  const toi = has("toi") || has("song");
  const le = has("le");
  const sang = has("sang");
  const tan = has("tan") || has("trong");
  const ngay = has("da") || dd || tan;
  const id = (n: string) => gid(n, variant);
  const tuong = dd ? ["#8A8880", "#A8A498"] : toi ? ["#0C0D16", "#1A1620"] : tan ? ["#A8B4C4", "#E8D8C8"] : ngay ? ["#D8CDBA", "#F0E8DA"] : ["#B98E54", "#E8C88E"];
  const san = dd ? ["#7C7870", "#5C5850"] : toi ? ["#17141C", "#07070C"] : tan ? ["#C8C8CC", "#8A8C96"] : ngay ? ["#E2D8C8", "#A89A86"] : ["#C99A5C", "#6A4526"];
  const ng = has("ngang") ? interpolate(f, [252, 310], [0, 1], clamp) : has("ngang1") ? 1 : 0;
  const len = has("dung") ? interpolate(f, [20, 90], [0, 1], clamp) : has("dung1") ? 1 : 0;
  const CX = 540, CW = 240, CT = 210, CB = 1390;
  const damO = 0.55 + Math.sin(f / 13) * 0.06;
  return (
    <g>
      <defs>
        <linearGradient id={id("w")} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={tuong[0]} /><stop offset="100%" stopColor={tuong[1]} /></linearGradient>
        <linearGradient id={id("s")} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={san[0]} /><stop offset="100%" stopColor={san[1]} /></linearGradient>
        <linearGradient id={id("cot")} x1="0" y1="0" x2="1" y2="0">
          {dd ? (<><stop offset="0%" stopColor="#6E6C66" /><stop offset="40%" stopColor="#A3A098" /><stop offset="100%" stopColor="#605E58" /></>)
            : sang ? (<><stop offset="0%" stopColor="#C87A20" /><stop offset="50%" stopColor="#FFF3C4" /><stop offset="100%" stopColor="#C87A20" /></>)
            : toi ? (<><stop offset="0%" stopColor="#15151E" /><stop offset="50%" stopColor="#2E2C38" /><stop offset="100%" stopColor="#101018" /></>)
            : (<><stop offset="0%" stopColor="#A89C8C" /><stop offset="32%" stopColor="#F6F0E6" /><stop offset="62%" stopColor="#E2D8CA" /><stop offset="100%" stopColor="#8E8272" /></>)}
        </linearGradient>
        <radialGradient id={id("tt")} cx="50%" cy="46%" r="72%"><stop offset="50%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={toi ? 0.7 : 0.38} /></radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id("w")})`} />
      {/* trần */}
      <path d="M0 0 L1080 0 L1080 170 L860 250 L220 250 L0 170Z" fill={dd ? "#6A6862" : toi ? "#08090F" : tan ? "#C8D0DA" : "#F3E6CC"} stroke={LINE} strokeWidth={4} />
      {!dd && <path d="M60 0 L270 210 L810 210 L1020 0" fill="none" stroke={toi ? "#1E1C24" : GOLD} strokeWidth={8} opacity={0.8} />}
      {dd && Array.from({ length: 7 }).map((_, i) => <line key={i} x1={i * 180} y1={0} x2={220 + i * 107} y2={250} stroke="#4A4842" strokeWidth={6} />)}
      {dd && <path d="M0 120 L1080 96" stroke="#8A4A2A" strokeWidth={14} />}
      {/* phào tường, vách gỗ */}
      {!dd && <rect y={560} width={W} height={14} fill={toi ? "#2A2218" : GOLD_D} opacity={0.8} />}
      {!dd && Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 110 + 8} y={590} width={94} height={690} fill="none" stroke={toi ? "#26202A" : "#B89A6A"} strokeWidth={4} opacity={0.6} />)}
      {/* cột phụ phía sau */}
      {[388, 694].map((x, i) => (
        <g key={x}>
          <rect x={x - 34} y={250} width={68} height={1030} fill={dd ? "#8E8C84" : toi ? "#1C1B26" : tan ? "#D4D4D8" : "#E6DAC6"} stroke={LINE} strokeWidth={4} />
          <rect x={x + 10} y={250} width={24} height={1030} fill="#000" opacity={0.16} />
          {dd && <T x={x} y={760} s={54} w={900} c="#B8281E">{i ? "8" : "7"}</T>}
        </g>
      ))}
      {/* cửa kính trái nhìn ra cổng */}
      <g transform="translate(50 690)">
        <rect x={-14} y={-14} width={278} height={604} fill={dd ? "#5A5448" : toi ? "#2A2430" : GOLD_D} stroke={LINE} strokeWidth={5} />
        <rect width={250} height={590} fill={ngay ? "#BFE0EC" : "#15203C"} />
        {ngay ? (
          <g><rect y={330} width={250} height={60} fill="#5AA6BE" /><rect y={390} width={250} height={200} fill="#C8BCA4" /><path d="M200 330 q-40 -90 10 -150 q40 60 20 150" fill="#5A8A5A" /></g>
        ) : (
          <g>
            <rect y={400} width={250} height={190} fill="#3A3440" />
            {[30, 76, 122, 168, 214].map((x, i) => <circle key={x} cx={x} cy={120 + Math.sin(i * 0.9) * 22} r={9} fill={["#FFD860", "#FF7A5A", "#7AD8E8"][i % 3]} opacity={0.6 + 0.4 * Math.sin(f / 9 + i * 2)} />)}
            <rect x={20} y={240} width={34} height={240} fill="#7A6A58" /><rect x={196} y={240} width={34} height={240} fill="#7A6A58" />
            <circle cx={125} cy={300} r={60} fill="#FFD890" opacity={0.3} style={{ filter: "blur(10px)" }} />
            {/* bóng nhỏ chị bán trứng ngoài cổng */}
            {le && !has("vao") && <g transform="translate(128 470)"><path d="M-30 0 Q-30 -44 0 -50 Q30 -44 30 0Z" fill="#7A8A98" /><circle cx={0} cy={-62} r={14} fill="#D8A880" /><ellipse cx={48} cy={-2} rx={26} ry={9} fill="#D8BE84" stroke={LINE} strokeWidth={2} /></g>}
          </g>
        )}
        <path d="M30 590 L130 0 L180 0 L80 590Z" fill="#fff" opacity={toi ? 0.04 : 0.16} />
        {has("nem") || has("vao") ? <path d="M0 0 L-40 -20 L-40 620 L0 590Z M250 0 L290 -20 L290 620 L250 590Z" fill={GOLD_D} stroke={LINE} strokeWidth={4} /> : <line x1={125} y1={0} x2={125} y2={590} stroke={dd ? "#5A5448" : GOLD_D} strokeWidth={10} />}
      </g>
      {/* thang máy phải */}
      {dd ? (
        <g><rect x={790} y={760} width={220} height={520} fill="#26241F" stroke={LINE} strokeWidth={5} /><path d="M780 900 L1020 880 M780 1100 L1020 1120" stroke="#E8A020" strokeWidth={22} /><T x={900} y={720} s={26} w={800} c="#4A463E">HỐ THANG MÁY</T></g>
      ) : <Thang x={790} y={770} w={220} h={510} so={has("so0") ? "0" : "1"} toi={toi} />}
      {/* sàn */}
      <rect y={1280} width={W} height={H - 1280} fill={`url(#${id("s")})`} />
      <line x1={0} y1={1280} x2={W} y2={1280} stroke={LINE} strokeWidth={4} />
      {!dd && [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={540 + k * 110} y1={1280} x2={540 + k * 330} y2={H} stroke={toi ? "#2A2632" : "#8A6A44"} strokeWidth={3} opacity={0.5} />)}
      {!dd && [1330, 1410, 1530, 1700].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke={toi ? "#2A2632" : "#8A6A44"} strokeWidth={3} opacity={0.5} />)}
      {/* bóng cột trên nền đá */}
      {!dd && !has("trong") && <path d={`M${CX - CW / 2} ${CB} L${CX + CW / 2} ${CB} L${CX + CW / 2 + 60} 1900 L${CX - CW / 2 - 60} 1900Z`} fill={sang ? "#FFD070" : "#fff"} opacity={sang ? 0.4 : 0.14} style={{ filter: "blur(8px)" }} />}
      {/* đèn chùm */}
      {!dd && <DenChum x={210} y={380} s={0.82} tat={toi || tan} />}
      {!dd && <DenChum x={870} y={380} s={0.82} tat={toi || tan} />}
      {dd && [270, 800].map((x, i) => <g key={x}><line x1={x} y1={200} x2={x + Math.sin(f / 30 + i) * 6} y2={430} stroke="#222" strokeWidth={4} /><circle cx={x + Math.sin(f / 30 + i) * 6} cy={448} r={18} fill="#FFF0B0" stroke={LINE} strokeWidth={3} /><Glow x={x} y={448} r={260} k={0.6} /></g>)}
      {/* sóng biển + Ông */}
      {has("song") && <Song y={620} v={variant} dang={has("dang")} />}
      {/* CỘT CHÍN */}
      {!has("trong") && (
        <g>
          {sang && <ellipse cx={CX} cy={880} rx={420} ry={760} fill="#FFC860" opacity={0.34 + Math.sin(f / 12) * 0.04} style={{ filter: "blur(60px)", mixBlendMode: "screen" }} />}
          <rect x={CX - CW / 2} y={CT} width={CW} height={CB - CT} fill={`url(#${id("cot")})`} stroke={LINE} strokeWidth={6} />
          {dd && [420, 640, 860, 1080].map((y) => <line key={y} x1={CX - CW / 2} y1={y} x2={CX + CW / 2} y2={y} stroke="#5A5852" strokeWidth={4} opacity={0.8} />)}
          {dd && <T x={CX} y={640} s={190} w={900} c="#C42A1E">9</T>}
          {!dd && !sang && !toi && [[-80, 330, 60], [30, 520, -50], [-40, 900, 70], [60, 1120, -60], [-90, 1230, 80]].map(([dx, y, q], i) => <path key={i} d={`M${CX + dx} ${y} q${q / 2} 46 ${q} 60 q10 40 -10 90`} stroke="#A09080" strokeWidth={4} fill="none" opacity={0.5} />)}
          {!dd && (
            <g>
              <path d={`M${CX - CW / 2 - 26} ${CT} L${CX + CW / 2 + 26} ${CT} L${CX + CW / 2 + 8} ${CT + 70} L${CX - CW / 2 - 8} ${CT + 70}Z`} fill={toi && !sang ? "#3A3020" : GOLD} stroke={LINE} strokeWidth={5} />
              <rect x={CX - CW / 2 - 22} y={CB - 60} width={CW + 44} height={70} fill={toi && !sang ? "#2E2618" : GOLD_D} stroke={LINE} strokeWidth={5} />
              {!has("treo") && !has("tho") && (
                <g>
                  <rect x={CX - 46} y={380} width={92} height={92} rx={10} fill={toi && !sang ? "#3A3020" : GOLD} stroke={LINE} strokeWidth={5} />
                  <T x={CX} y={450} s={66} w={900} c="#3A2410">9</T>
                </g>
              )}
            </g>
          )}
          {has("am") && <VetAm x={CX} y={1190} s={0.8} t={1 + Math.sin(f / 20) * 0.05} />}
          {sang && !has("khong") && len < 1 && <NguoiNgoi x={CX - 78} y={1300} s={0.78} c="#3A1E0A" op={(1 - len) * (damO + 0.3)} ngang={Math.max(ng, len)} net="#FFE9B0" />}
          {sang && len > 0 && <NguoiDung x={CX} y={1310} s={0.98} c="#3A1E0A" op={len * (damO + 0.25)} />}
        </g>
      )}
      {has("trong") && (
        <g>
          <ellipse cx={540} cy={1400} rx={190} ry={50} fill="#6A6660" stroke={LINE} strokeWidth={5} />
          <ellipse cx={540} cy={1396} rx={150} ry={36} fill="#4A4640" />
          {[-70, -20, 34, 80].map((dx) => <path key={dx} d={`M${540 + dx} 1398 q4 -26 -6 -44`} stroke="#7A4A2A" strokeWidth={8} fill="none" strokeLinecap="round" />)}
          <path d={`M420 250 L660 250 L640 300 L440 300Z`} fill="#B8B4AC" stroke={LINE} strokeWidth={4} />
          {/* nắng sớm rọi đúng chỗ trống */}
          <path d="M470 250 L610 250 L730 1420 L350 1420Z" fill="#FFF2C8" opacity={0.34} style={{ mixBlendMode: "screen" }} />
          {[230, 850].map((x) => <g key={x}><rect x={x - 10} y={1330} width={20} height={190} fill="#D84A2A" stroke={LINE} strokeWidth={4} /><ellipse cx={x} cy={1524} rx={40} ry={12} fill="#3A3A40" /></g>)}
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${240 + i * 50} ${1372 + Math.sin(i / 11 * Math.PI) * 26} l30 0 l-8 30 l-30 0Z`} fill={i % 2 ? "#F4F0E4" : "#D8301E"} stroke={LINE} strokeWidth={2} />)}
        </g>
      )}
      {(has("treo") || has("tho")) && <Phuon x={540} y={300} w={330} h={960} tho={has("tho")} trong={sang} v={variant} />}
      {sang && !has("khong") && (has("treo") || has("tho")) && len < 1 && <NguoiNgoi x={462} y={1300} s={0.78} c="#1E0A06" op={(1 - len) * 0.85} ngang={Math.max(ng, len)} />}
      {has("khong") && <g><ellipse cx={770} cy={1270} rx={250} ry={420} fill="#FFF0B8" opacity={0.55 + Math.sin(f / 16) * 0.05} style={{ filter: "blur(40px)" }} />{Array.from({ length: 16 }).map((_, i) => { const t = ((f + i * 13) % 90) / 90; return <circle key={i} cx={600 + ((i * 83) % 340)} cy={1580 - t * 700} r={5 + (i % 3) * 3} fill="#FFFBE0" opacity={Math.sin(Math.PI * t)} />; })}</g>}
      {has("hien") && <g style={{ filter: "brightness(0.75)" }}><path d="M70 1318 L300 1318 L336 1360 L34 1360Z" fill="#C43A2C" stroke={LINE} strokeWidth={5} /><rect x={34} y={1360} width={302} height={46} fill="#6A2214" stroke={LINE} strokeWidth={5} /><path d="M48 1382 H322" stroke={GOLD} strokeWidth={5} /></g>}
      {/* Ông */}
      {has("ong") && <OngHoangChin x={has("giua") ? 540 : 800} y={1330} s={0.76} flip={!has("giua")} pose={has("mu") ? "mu" : has("chi") ? "chi" : "but"} appear={has("hien")} />}
      {/* khai trương: băng rôn, lễ, sập */}
      {le && (
        <g style={toi ? { filter: sang ? "brightness(0.5)" : "brightness(0.25)" } : undefined}>
          <path d="M190 150 Q540 210 890 150 L890 250 Q540 310 190 250Z" fill={DO} stroke={LINE} strokeWidth={5} />
          <T x={540} y={246} s={58} w={900} c="#FFE08A" len={560}>LỄ KHAI TRƯƠNG</T>
          {[186, 894].map((x) => <g key={x}><circle cx={x} cy={200} r={38} fill="#E84038" stroke={LINE} strokeWidth={4} /><circle cx={x} cy={200} r={16} fill={GOLD} /><path d={`M${x - 10} 236 l-12 70 M${x + 10} 236 l12 70`} stroke="#E84038" strokeWidth={12} /></g>)}
          {/* lẵng hoa hai bên */}
          {[70, 1010].map((x, k) => (
            <g key={x} transform={`translate(${x} 1420)`}>
              <path d="M-34 0 L34 0 L16 -190 L-16 -190Z" fill="#8A5A2A" stroke={LINE} strokeWidth={4} />
              {Array.from({ length: 17 }).map((_, i) => <circle key={i} cx={Math.cos(i * 2.4) * (20 + i * 4)} cy={-240 + Math.sin(i * 2.4) * (20 + i * 4)} r={21} fill={["#E84A5A", "#FFC83A", "#F4F0E4", "#E87AB0"][(i + k) % 4]} stroke={LINE} strokeWidth={2.5} />)}
            </g>
          ))}
          {/* mâm lễ */}
          {[222, 858].map((x, k) => (
            <g key={x} transform={`translate(${x} 1400)`}>
              <rect x={-74} y={-70} width={148} height={90} fill={DO} stroke={LINE} strokeWidth={4} /><rect x={-74} y={-70} width={148} height={16} fill={GOLD} stroke={LINE} strokeWidth={3} />
              {[0, 1, 2, 3].map((r) => Array.from({ length: 4 - r }).map((_, i) => <circle key={`${r}${i}`} cx={(i - (3 - r) / 2) * 33} cy={-88 - r * 29} r={17} fill={k ? ["#E8503A", "#F4A030"][(i + r) % 2] : ["#F0D048", "#7AB04A"][(i + r) % 2]} stroke={LINE} strokeWidth={3} />))}
            </g>
          ))}
          {/* sập hầu */}
          <path d="M290 1410 L790 1410 L850 1462 L230 1462Z" fill="#C43A2C" stroke={LINE} strokeWidth={5} />
          <path d="M312 1418 L768 1418 L806 1452 L274 1452Z" fill="none" stroke={GOLD} strokeWidth={4} />
          <rect x={230} y={1462} width={620} height={70} fill="#6A2214" stroke={LINE} strokeWidth={5} />
          <path d="M250 1480 H830 M250 1514 H830" stroke={GOLD} strokeWidth={5} />
          {[280, 800].map((x, i) => (
            <g key={x}>
              <rect x={x - 11} y={1340} width={22} height={80} fill="#F2E6D0" stroke={LINE} strokeWidth={3} />
              {!(toi && !has("song")) && <path d={`M${x} 1336 q${-9 + Math.sin(f / 4 + i) * 4} -24 0 -44 q10 18 0 44`} fill="#FFC040" stroke="#C86A10" strokeWidth={2} />}
              {!toi && <Glow x={x} y={1312} r={170} k={0.6} />}
            </g>
          ))}
        </g>
      )}
      {dd && (
        <g>
          {/* bao xi măng, xẻng, dây điện */}
          {[[120, 1500], [190, 1470], [90, 1440], [960, 1480], [1010, 1530]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-80} y={-46} width={160} height={70} rx={16} fill={GIAY_XM} stroke={LINE} strokeWidth={4} /><T x={0} y={2} s={24} w={900} c="#3A5A8A">XI MĂNG</T></g>)}
          <path d="M0 1380 Q300 1440 520 1400 T1080 1440" stroke="#1A1A1A" strokeWidth={8} fill="none" />
          {has("ban") && (
            <g transform="translate(560 1560)">
              <rect x={-300} y={0} width={600} height={36} fill="#9A6A3A" stroke={LINE} strokeWidth={5} />
              <rect x={-280} y={36} width={560} height={190} fill="#7A5028" stroke={LINE} strokeWidth={5} />
              <rect x={-230} y={-22} width={170} height={24} fill="#2A4A7A" stroke={LINE} strokeWidth={3} /><rect x={-222} y={-40} width={154} height={20} fill="#7A2A2A" stroke={LINE} strokeWidth={3} />
              <rect x={130} y={-64} width={110} height={66} rx={6} fill="#D8D8D0" stroke={LINE} strokeWidth={4} /><rect x={142} y={-56} width={86} height={22} fill="#A8C8A0" />
              <rect x={-30} y={-12} width={130} height={14} fill="#F8F4E8" stroke={LINE} strokeWidth={3} transform="rotate(-3)" />
              <path d="M-40 100 H60" stroke="#5A3818" strokeWidth={5} />
            </g>
          )}
        </g>
      )}
      {has("da") && (
        <g>
          {/* ghế chờ, chậu cây, quầy lễ tân */}
          <g transform="translate(160 1480)"><rect x={-130} y={-120} width={260} height={90} rx={24} fill="#8A3A34" stroke={LINE} strokeWidth={5} /><rect x={-140} y={-50} width={280} height={70} rx={18} fill="#A84A42" stroke={LINE} strokeWidth={5} /><path d="M-110 20 v36 M110 20 v36" stroke={LINE} strokeWidth={12} /></g>
          <g transform="translate(980 1470)"><path d="M-50 0 L50 0 L38 90 L-38 90Z" fill="#E8E0D0" stroke={LINE} strokeWidth={4} />{[-60, -30, 0, 30, 60].map((r) => <path key={r} d={`M0 0 Q${r} -110 ${r * 1.9} -${200 - Math.abs(r)} Q${r * 0.6} -110 0 0Z`} fill="#4A8A4A" stroke={LINE} strokeWidth={3} />)}</g>
        </g>
      )}
      {has("tho") && toi && !sang && <rect width={W} height={H} fill="#05060C" opacity={0.3} />}
      {has("ngoi") && <Khach kieu="ngoi" toi={toi} />}
      {has("tay") && <Khach kieu="tay" toi={toi} />}
      {has("vo") && <Khach kieu="vo" toi={toi} />}
      {has("nem") && <LocBay tu={[600, 900]} toi={[176, 1010]} dinh={300} />}
      {le && !toi && Array.from({ length: 24 }).map((_, i) => <rect key={i} x={(i * 173) % 1080} y={((i * 97 + f * (1.6 + (i % 4) * 0.5)) % 1300) + 180} width={12} height={18} fill={["#FFD860", "#FF8A6A", "#F8F0E0"][i % 3]} opacity={0.75} transform={`rotate(${f * 4 + i * 40} ${(i * 173) % 1080} ${((i * 97 + f * (1.6 + (i % 4) * 0.5)) % 1300) + 180})`} />)}
      <rect width={W} height={H} fill={`url(#${id("tt")})`} />
    </g>
  );
};

/* ---------- hoangChinToa: cả tòa mười hai tầng bên biển ----------
 * variants: hoangHon (trước giờ khai trương, đèn lên) · sang (sau này, sáng sớm, nhìn từ kè; người đứng ở kè y≈1780) */
const CuaSo: React.FC<{ x: number; y: number; w: number; tang: number; cot: number; cao: number; den: boolean }> = ({ x, y, w, tang, cot, cao, den }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: tang }).map((_, r) => (
        <g key={r}>
          <rect x={x} y={y + r * cao + cao - 12} width={w} height={8} fill="#B8A88E" />
          {Array.from({ length: cot }).map((_, c) => {
            const on = den && (r * 7 + c * 5) % 4 !== 0;
            return <rect key={c} x={x + 18 + c * ((w - 24) / cot)} y={y + r * cao + 14} width={(w - 24) / cot - 14} height={cao - 34} fill={on ? ((r + c + Math.floor(f / 90)) % 9 ? "#FFD98A" : "#FFF0C0") : den ? "#2E3A58" : "#8FC0D4"} stroke={LINE} strokeWidth={2.5} />;
          })}
        </g>
      ))}
    </g>
  );
};
const Toa: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sang = has("sang");
  return (
    <g>
      <defs>
        <linearGradient id={gid("ts", variant)} x1="0" y1="0" x2="0" y2="1">
          {sang ? (<><stop offset="0%" stopColor="#8CC4E0" /><stop offset="100%" stopColor="#FBE6C8" /></>) : (<><stop offset="0%" stopColor="#3A2E62" /><stop offset="45%" stopColor="#C85A5A" /><stop offset="100%" stopColor="#FFC474" /></>)}
        </linearGradient>
        <linearGradient id={gid("tb", variant)} x1="0" y1="0" x2="0" y2="1">
          {sang ? (<><stop offset="0%" stopColor="#7CC0CC" /><stop offset="100%" stopColor="#2E7E96" /></>) : (<><stop offset="0%" stopColor="#E88A5A" /><stop offset="40%" stopColor="#6A4A70" /><stop offset="100%" stopColor="#2A2848" /></>)}
        </linearGradient>
      </defs>
      <rect width={W} height={1220} fill={`url(#${gid("ts", variant)})`} />
      <circle cx={sang ? 200 : 150} cy={sang ? 900 : 1080} r={74} fill={sang ? "#FFF6D8" : "#FFE49A"} />
      {[[120, 420, 1.2], [620, 300, 0.9], [860, 620, 1.1]].map(([x, y, s], i) => <path key={i} d={`M${x + ((f * 0.25) % 60)} ${y} q60 -50 120 -10 q60 -30 110 20 q-120 26 -230 -10Z`} fill={sang ? "#FFFFFF" : "#F09A7A"} opacity={0.55} transform={`scale(1 ${s})`} />)}
      {/* bán đảo, đồi thông xa */}
      <path d="M0 1170 Q120 1080 260 1110 Q380 1060 520 1140 L520 1230 L0 1230Z" fill={sang ? "#6A9A88" : "#4A3A5A"} />
      <rect y={1200} width={W} height={320} fill={`url(#${gid("tb", variant)})`} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${((i * 149 + f * 0.7) % 1160) - 60} ${1230 + ((i * 37) % 260)} q28 -12 56 0 q28 12 56 0`} stroke={sang ? "#DDF4F4" : "#FFC890"} strokeWidth={5} fill="none" opacity={0.6} />)}
      {/* tòa nhà 12 tầng */}
      <g>
        <path d="M940 330 L1060 400 L1060 1440 L940 1440Z" fill={sang ? "#B8A890" : "#6A4A52"} stroke={LINE} strokeWidth={5} />
        <rect x={470} y={330} width={470} height={1110} fill={sang ? "#F2E6CE" : "#D8A07A"} stroke={LINE} strokeWidth={6} />
        <CuaSo x={470} y={360} w={470} tang={11} cot={6} cao={84} den={!sang} />
        <path d="M440 330 L970 330 L950 280 L460 280Z" fill={GOLD_D} stroke={LINE} strokeWidth={5} />
        <rect x={520} y={176} width={370} height={92} rx={10} fill={sang ? "#8A2A24" : "#C0201A"} stroke={LINE} strokeWidth={5} />
        <T x={705} y={242} s={56} w={900} c="#FFE9A0" len={320}>KHÁCH SẠN</T>
        {!sang && <Glow x={705} y={222} r={300} k={0.7} />}
        {/* sảnh tầng trệt */}
        <rect x={470} y={1290} width={470} height={150} fill={sang ? "#6A5A44" : "#FFD27A"} stroke={LINE} strokeWidth={5} />
        {(sang ? [500, 578, 734, 812, 890] : [500, 578, 656, 734, 812, 890]).map((x) => <rect key={x} x={x} y={1290} width={26} height={150} fill={sang ? "#E8DCC4" : "#A8744A"} stroke={LINE} strokeWidth={3} />)}
        {!sang && <path d="M480 1270 Q705 1310 930 1270 L930 1306 Q705 1344 480 1306Z" fill={DO} stroke={LINE} strokeWidth={4} />}
      </g>
      {!sang && [0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${430 + i * 106} ${1180 - Math.abs(2.5 - i) * -16 + Math.sin(f / 18 + i) * 6})`}><ellipse rx={22} ry={27} fill={["#E84A4A", "#FFC83A", "#F0F0F0"][i % 3]} stroke={LINE} strokeWidth={3} /><path d="M0 27 q6 40 0 80" stroke={LINE} strokeWidth={2} fill="none" /></g>)}
      {/* kè, đường, phi lao */}
      <path d="M0 1440 L1080 1440 L1080 1920 L0 1920Z" fill={sang ? "#C8BCA6" : "#5A4654"} />
      <path d="M0 1500 L1080 1480 L1080 1530 L0 1556Z" fill={sang ? "#E4DACA" : "#7A6070"} stroke={LINE} strokeWidth={4} />
      {sang && Array.from({ length: 13 }).map((_, i) => <rect key={i} x={i * 90} y={1556 - i * 2} width={26} height={120} fill="#E8E0D2" stroke={LINE} strokeWidth={3} />)}
      {sang && <rect y={1536} width={W} height={26} fill="#F2ECE0" stroke={LINE} strokeWidth={4} />}
      <g transform={`translate(110 1480)`}>
        <path d="M-12 0 Q-4 -260 10 -520 L26 -520 Q18 -260 22 0Z" fill="#5A4030" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 24 }).map((_, i) => { const a = -2.9 + (i % 12) * 0.46; const r = 110 + (i % 5) * 34; return <path key={i} d={`M14 ${-500 + i * 12} q${Math.cos(a) * r * 0.6} ${Math.sin(a) * 60 - 20} ${Math.cos(a) * r + Math.sin(f / 20 + i) * 9} ${40 + Math.sin(a) * 60}`} stroke={sang ? "#3E7A5A" : "#2A3A40"} strokeWidth={11} fill="none" strokeLinecap="round" />; })}
      </g>
      {!sang && [[250, 1700], [560, 1760], [900, 1690]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${i === 1 ? 1.1 : 0.9})`}><circle cx={-60} cy={0} r={34} fill="#1A161E" stroke={LINE} strokeWidth={5} /><circle cx={70} cy={0} r={34} fill="#1A161E" stroke={LINE} strokeWidth={5} /><path d="M-60 -6 L-10 -54 L50 -54 L70 -6" stroke={["#B83A3A", "#3A6AA8", "#D8D8D8"][i]} strokeWidth={24} fill="none" strokeLinejoin="round" /><path d="M62 -50 L76 -96 L100 -100" stroke="#333" strokeWidth={8} fill="none" /></g>)}
    </g>
  );
};

/* ---------- hoangChinCong: cổng khách sạn nhìn từ vỉa hè ----------
 * Trụ cổng, tường rào, tòa nhà phía sau (trái), biển và phi lao (phải), chỗ ngồi của chị Duyên: rổ trứng, bếp than, nón.
 * (chị Duyên ngồi: sit x≈0.36 y≈1640 size 560 · bé Mây: x≈0.74 y≈1700 size 420)
 * variants: sang (sáng sớm, nhà còn giàn giáo) · dem (đêm khai trương) · loc (lộc đỏ bay tới) · roi (gói nhỏ rơi vào nón) */
const Cong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const roiT = has("roi") ? interpolate(f, [14, 60], [0, 1], clamp) : 0;
  return (
    <g>
      <defs>
        <linearGradient id={gid("cs", variant)} x1="0" y1="0" x2="0" y2="1">
          {dem ? (<><stop offset="0%" stopColor="#0B1230" /><stop offset="100%" stopColor="#3A3460" /></>) : (<><stop offset="0%" stopColor="#A8D0E4" /><stop offset="100%" stopColor="#FCE6C6" /></>)}
        </linearGradient>
      </defs>
      <rect width={W} height={1300} fill={`url(#${gid("cs", variant)})`} />
      {dem && Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 131) % 640} r={2 + (i % 3)} fill="#fff" opacity={0.5 + 0.4 * Math.sin(f / 14 + i)} />)}
      {/* biển phải */}
      <rect x={560} y={1030} width={520} height={240} fill={dem ? "#1E3050" : "#5FAEC0"} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${590 + ((i * 97 + f * 0.6) % 480)} ${1060 + i * 24} q24 -10 48 0`} stroke={dem ? "#8AA8D8" : "#E8FAFA"} strokeWidth={5} fill="none" opacity={0.7} />)}
      {/* tòa nhà sau cổng */}
      <rect x={-60} y={-40} width={620} height={1300} fill={dem ? "#8A6450" : "#E6D8C0"} stroke={LINE} strokeWidth={6} />
      <CuaSo x={-60} y={10} w={620} tang={8} cot={6} cao={124} den={dem} />
      {!dem && (
        <g stroke="#6A5A48" strokeWidth={9} opacity={0.9}>
          {[20, 180, 340, 500].map((x) => <line key={x} x1={x} y1={0} x2={x} y2={1250} />)}
          {[120, 370, 620, 870, 1120].map((y) => <line key={y} x1={-20} y1={y} x2={580} y2={y} />)}
          <path d="M20 370 L180 120 M180 620 L340 370 M340 870 L500 620" strokeWidth={6} />
          <path d={`M340 0 Q${460 + Math.sin(f / 18) * 12} 180 350 370 L500 370 L500 0Z`} fill="#3A7AB0" stroke={LINE} strokeWidth={4} opacity={0.85} />
        </g>
      )}
      {/* tường rào, cổng */}
      <rect x={640} y={1060} width={460} height={240} fill={dem ? "#6A5A60" : "#D8CAB0"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${660 + i * 46} 1060 v-120 l8 -22 l8 22 v120Z`} fill={dem ? "#2A2430" : "#4A4A50"} />)}
      {[60, 600].map((x) => (
        <g key={x}>
          <rect x={x - 54} y={760} width={108} height={540} fill={dem ? "#A07A5A" : "#EADCC4"} stroke={LINE} strokeWidth={6} />
          <rect x={x - 70} y={730} width={140} height={40} fill={GOLD_D} stroke={LINE} strokeWidth={5} />
          <circle cx={x} cy={694} r={36} fill={dem ? "#FFE9A8" : "#F8F4E8"} stroke={LINE} strokeWidth={5} />
          {dem && <Glow x={x} y={694} r={320} k={0.9} />}
        </g>
      ))}
      <rect x={114} y={1010} width={432} height={290} fill={dem ? "#FFCF80" : "#B8A68C"} opacity={dem ? 0.55 : 0.5} />
      <path d="M104 820 Q330 700 556 820 L556 900 Q330 780 104 900Z" fill={dem ? DO : "#8A7A66"} stroke={LINE} strokeWidth={5} />
      <T x={330} y={842} s={46} w={900} c={dem ? "#FFE08A" : "#F0E4CC"} len={300}>KHÁCH SẠN</T>
      {dem && Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={110 + i * 40} cy={930 + Math.sin((i / 11) * Math.PI) * 46} r={11} fill={["#FFD860", "#FF6A5A", "#7AE0E8"][(i + Math.floor(f / 12)) % 3]} stroke={LINE} strokeWidth={2} />)}
      {/* phi lao */}
      <path d="M980 1300 Q990 900 1010 560 L1030 560 Q1016 900 1020 1300Z" fill="#5A4030" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M1016 ${580 + i * 20} q${i % 2 ? 60 : -60} -20 ${(i % 2 ? 1 : -1) * (120 + (i % 4) * 26) + Math.sin(f / 16 + i) * 10} 50`} stroke={dem ? "#1E3440" : "#4A8A66"} strokeWidth={11} fill="none" strokeLinecap="round" />)}
      {/* vỉa hè */}
      <rect y={1300} width={W} height={H - 1300} fill={dem ? "#4A404E" : "#CDBFA6"} />
      <line x1={0} y1={1300} x2={W} y2={1300} stroke={LINE} strokeWidth={5} />
      {[1380, 1480, 1600, 1750].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke={dem ? "#372E3C" : "#A8987E"} strokeWidth={4} />)}
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => <line key={k} x1={540 + k * 130} y1={1300} x2={540 + k * 290} y2={H} stroke={dem ? "#372E3C" : "#A8987E"} strokeWidth={4} />)}
      {dem && <path d="M114 1300 L546 1300 L760 1800 L-80 1800Z" fill="#FFC870" opacity={0.2} style={{ mixBlendMode: "screen" }} />}
      {/* hàng của chị Duyên: rổ trứng, nồi ủ, biển giấy, nón lật */}
      <g transform="translate(600 1700)">
        <ellipse cx={0} cy={44} rx={170} ry={26} fill="#000" opacity={0.25} />
        {Array.from({ length: 11 }).map((_, i) => <Trung key={i} x={-104 + (i % 6) * 42 + (i > 5 ? 20 : 0)} y={-44 - (i > 5 ? 38 : 0)} s={0.5} rot={(i * 37) % 40 - 20} />)}
        <path d="M-150 -34 L150 -34 L116 50 L-116 50Z" fill="#C89A5A" stroke={LINE} strokeWidth={6} />
        {[-12, 12, 34].map((y) => <path key={y} d={`M${-142 + (y + 12) * 0.5} ${y} H${142 - (y + 12) * 0.5}`} stroke="#8A6030" strokeWidth={5} strokeDasharray="22 8" />)}
        <HoiAm x={0} y={-90} h={150} op={0.4} />
      </g>
      <g transform="translate(420 1560) rotate(-3)"><rect x={-96} y={-40} width={192} height={74} fill="#E8D8B0" stroke={LINE} strokeWidth={4} /><T x={0} y={10} s={34} w={800} c="#8A2A1E">TRỨNG LUỘC</T></g>
      {/* nón lật ngửa */}
      <g transform="translate(250 1790)">
        <ellipse cx={0} cy={26} rx={150} ry={22} fill="#000" opacity={0.25} />
        <path d="M-150 -20 Q0 130 150 -20Z" fill="#D8BC7E" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-20} rx={150} ry={42} fill="#F2E0AE" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-12} rx={104} ry={26} fill="none" stroke="#B89A5E" strokeWidth={4} /><ellipse cx={0} cy={-6} rx={56} ry={13} fill="none" stroke="#B89A5E" strokeWidth={4} />
        {has("loc") && [-60, 10, 70].map((x, i) => <rect key={x} x={x - 18} y={-40 - i * 6} width={40} height={54} rx={5} fill="#E02A22" stroke={LINE} strokeWidth={3.5} transform={`rotate(${i * 34 - 30} ${x} -20)`} />)}
      </g>
      {has("loc") && <LocBay tu={[330, 1080]} toi={[250, 1760]} dinh={260} />}
      {has("roi") && (
        <g>
          <path d={`M330 1080 Q200 700 250 1760`} stroke="#FFE9A0" strokeWidth={20} fill="none" opacity={0.35 * (1 - roiT * 0.3)} style={{ filter: "blur(9px)" }} />
          <g transform={`translate(${330 - 80 * roiT - Math.sin(Math.PI * roiT) * 70} ${1080 + 670 * roiT - Math.sin(Math.PI * roiT) * 330}) rotate(${(1 - roiT) * 420})`}>
            <path d="M-46 -30 L34 -40 L50 26 L-30 40Z" fill={GIAY_XM} stroke={LINE} strokeWidth={5} /><path d="M-46 -30 L4 4 L34 -40 M4 4 L-30 40 M4 4 L50 26" stroke="#7A6240" strokeWidth={4} fill="none" />
          </g>
          {roiT >= 1 && <Glow x={250} y={1750} r={260} k={0.9} />}
          {[[90, 1500], [880, 1520], [760, 1860], [960, 1740], [520, 1860]].map(([x, y], i) => <rect key={i} x={x} y={y} width={44} height={30} fill="#D82A22" stroke={LINE} strokeWidth={3} transform={`rotate(${i * 40} ${x} ${y})`} />)}
        </g>
      )}
    </g>
  );
};

/* ---------- hoangChinCongTruong: công trường đêm, ca đổ cột (không có người) ----------
 * Hàng cột bê tông mới, cột số 9 còn bọc cốp pha, thùng vữa treo cần cẩu, đèn pha, sắt chờ, trăng, biển xa. */
const CongTruong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  const lac = Math.sin(f / 34) * 2.4;
  return (
    <g>
      <defs>
        <linearGradient id={gid("ct", variant)} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#070B1C" /><stop offset="70%" stopColor="#26365E" /><stop offset="100%" stopColor="#4A5478" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${gid("ct", variant)})`} />
      {Array.from({ length: 36 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(i * 119) % 800} r={1.6 + (i % 3)} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f / 15 + i)} />)}
      <circle cx={240} cy={330} r={84} fill="#F4F0DA" /><circle cx={240} cy={330} r={180} fill="#C8D4FF" opacity={0.14} style={{ filter: "blur(18px)" }} />
      <rect y={1060} width={W} height={140} fill="#1C2C50" />
      <path d={`M120 1090 h240 M180 1120 h150 M150 1150 h190`} stroke="#E8E8D0" strokeWidth={6} opacity={0.5 + Math.sin(f / 10) * 0.2} strokeDasharray="30 14" />
      {/* cẩu tháp */}
      <g stroke="#C8901E" strokeWidth={12} fill="none"><path d="M960 1200 L960 170 M1004 1200 L1004 170 M980 170 L300 210 M980 120 L980 170 M980 120 L340 206 M980 120 L1080 170" /></g>
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M960 ${1190 - i * 64} L1004 ${1126 - i * 64}`} stroke="#A8741A" strokeWidth={6} />)}
      <circle cx={980} cy={112} r={11} fill={f % 40 < 20 ? "#FF4A3A" : "#6A1A18"} />
      {/* sàn tầng trên, sắt chờ */}
      <rect y={1200} width={W} height={720} fill="#4E4A46" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 140 - 30} 1200 L${i * 260 - 500} 1920`} stroke="#3A3734" strokeWidth={5} />)}
      {[1290, 1410, 1580, 1780].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#3A3734" strokeWidth={5} />)}
      {/* hàng cột 7, 8 đã đổ */}
      {[[130, "7"], [330, "8"]].map(([x, n]) => (
        <g key={n}>
          <rect x={(x as number) - 60} y={720} width={120} height={580} fill="#9A968C" stroke={LINE} strokeWidth={6} /><rect x={(x as number) + 18} y={720} width={42} height={580} fill="#000" opacity={0.25} />
          {[-40, -14, 14, 40].map((dx) => <path key={dx} d={`M${(x as number) + dx} 720 v-110 q0 -20 ${dx > 0 ? 16 : -16} -22`} stroke="#8A4A2A" strokeWidth={9} fill="none" />)}
          <T x={x as number} y={960} s={96} w={900} c="#B82A1E">{n}</T>
        </g>
      ))}
      {/* cột 9: cốp pha gỗ, giằng, sàn thao tác */}
      <g>
        <rect x={560} y={600} width={230} height={760} fill="#A8743A" stroke={LINE} strokeWidth={7} />
        {[616, 674, 732].map((x) => <line key={x} x1={x} y1={600} x2={x} y2={1360} stroke="#7A5022" strokeWidth={5} />)}
        {[680, 830, 980, 1130, 1280].map((y) => <rect key={y} x={536} y={y} width={278} height={34} fill="#C8944E" stroke={LINE} strokeWidth={5} />)}
        {[-76, -26, 26, 76].map((dx) => <path key={dx} d={`M${675 + dx} 600 v-130`} stroke="#8A4A2A" strokeWidth={10} />)}
        <path d="M814 700 L930 1360 M536 700 L450 1360" stroke="#B88440" strokeWidth={18} />
        <T x={675} y={1088} s={170} w={900} c="#F4E8D0">9</T>
      </g>
      {/* thùng vữa treo, vữa chảy */}
      <g transform={`rotate(${lac} 675 180)`}>
        <line x1={675} y1={186} x2={675} y2={330} stroke="#DDD" strokeWidth={6} />
        <path d="M600 330 L750 330 L720 450 L630 450Z" fill="#8A9098" stroke={LINE} strokeWidth={6} /><path d="M590 330 H760" stroke="#D8A020" strokeWidth={14} />
      </g>
      <path d={`M${672 + lac} 452 Q${678 + Math.sin(f / 4) * 4} 520 675 604`} stroke="#A8A8A4" strokeWidth={34} fill="none" strokeLinecap="round" />
      {/* đèn pha */}
      {[[60, 560, 1], [1030, 620, -1]].map(([x, y, d], i) => (
        <g key={i}>
          <path d={`M${x} ${y} L${(x as number) + (d as number) * 760} ${(y as number) + 330} L${(x as number) + (d as number) * 620} ${(y as number) + 860}Z`} fill="#FFF2C0" opacity={0.2 + 0.02 * Math.sin(f / 5)} style={{ mixBlendMode: "screen" }} />
          <rect x={(x as number) - 8} y={y} width={16} height={720} fill="#2A2A30" /><rect x={(x as number) - 46} y={(y as number) - 34} width={92} height={62} rx={8} fill="#FFF8DC" stroke={LINE} strokeWidth={6} />
        </g>
      ))}
      {/* tiền cảnh: xe rùa, xẻng, bó sắt */}
      <g transform="translate(250 1690)"><path d="M-130 -90 L120 -90 L70 20 L-80 20Z" fill="#3A7A5A" stroke={LINE} strokeWidth={7} /><circle cx={-70} cy={54} r={40} fill="#1A1A1E" stroke={LINE} strokeWidth={7} /><path d="M70 -10 L260 -60 M60 20 L110 90" stroke="#5A5A60" strokeWidth={14} /><path d="M-120 -90 Q0 -140 110 -90Z" fill="#B0ACA4" stroke={LINE} strokeWidth={5} /></g>
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={560} y1={1720 + i * 16} x2={1110} y2={1650 + i * 18} stroke={i % 2 ? "#8A4A2A" : "#A85C34"} strokeWidth={13} strokeLinecap="round" />)}
      <path d="M0 1200 L1080 1200" stroke="#F0B020" strokeWidth={8} strokeDasharray="40 30" />
      <rect width={W} height={H} fill="#0A1030" opacity={0.18} />
    </g>
  );
};

/* ---------- hoangChinBep: bếp ăn công trường ----------
 * Bàn dài xếp cơm hộp (hộp cuối mở nắp), nồi to bốc hơi, bếp gas, rổ rau, hàng mũ vàng treo vách, cửa sổ tôn.
 * (chị nấu bếp đứng sau bàn phải: x≈0.76 y≈1560 size 600) */
const Bep: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="hc-bepw" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A7A80" /><stop offset="100%" stopColor="#9AB0A8" /></linearGradient>
      </defs>
      <rect width={W} height={1250} fill="url(#hc-bepw)" />
      {Array.from({ length: 19 }).map((_, i) => <line key={i} x1={i * 60} y1={0} x2={i * 60} y2={1250} stroke="#4A686E" strokeWidth={6} opacity={0.6} />)}
      {/* cửa sổ, nắng sớm */}
      <rect x={640} y={330} width={330} height={300} fill="#FFE6B0" stroke={LINE} strokeWidth={8} /><path d="M805 330 V630 M640 480 H970" stroke="#5A4630" strokeWidth={10} />
      <path d="M640 330 L970 330 L560 1500 L120 1500Z" fill="#FFE8A8" opacity={0.2} style={{ mixBlendMode: "screen" }} />
      {/* hàng mũ treo */}
      <rect x={30} y={300} width={540} height={16} fill="#7A5228" stroke={LINE} strokeWidth={4} /><rect x={30} y={470} width={540} height={16} fill="#7A5228" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 10 }).map((_, i) => <MuVang key={i} x={90 + (i % 5) * 106} y={i < 5 ? 392 : 562} s={0.46} />)}
      <T x={300} y={270} s={34} w={900} c="#F8F0D8">BẾP ĂN CÔNG TRƯỜNG</T>
      {/* bảng phấn */}
      <rect x={70} y={650} width={440} height={230} fill="#24443A" stroke="#8A5A2A" strokeWidth={14} />
      <T x={290} y={720} s={44} w={800} c="#F0F0E4">Hôm nay: 27 suất</T>
      <T x={290} y={784} s={36} w={700} c="#D8E4D8">Thịt kho · trứng</T>
      <T x={290} y={838} s={36} w={700} c="#D8E4D8">Rau muống</T>
      {/* bếp, nồi */}
      <g transform="translate(250 1180)">
        <rect x={-230} y={0} width={460} height={180} fill="#8A8E92" stroke={LINE} strokeWidth={6} />
        {[-110, 110].map((x) => <g key={x}>{[-40, -14, 14, 40].map((d) => <path key={d} d={`M${x + d} 0 q-9 -20 0 -${30 + Math.sin(f / 3 + d) * 5} q9 12 0 30`} fill="#4AA8FF" />)}<rect x={x - 94} y={-170} width={188} height={140} rx={14} fill="#C4C8CC" stroke={LINE} strokeWidth={6} /><ellipse cx={x} cy={-170} rx={94} ry={22} fill="#E8E4D8" stroke={LINE} strokeWidth={5} /><path d={`M${x - 94} -120 h-26 v26 h26 M${x + 94} -120 h26 v26 h-26`} stroke={LINE} strokeWidth={7} fill="none" /></g>)}
        <HoiAm x={-110} y={-190} h={320} op={0.6} /><HoiAm x={110} y={-190} h={320} op={0.6} />
      </g>
      {/* nền, bàn cơm hộp */}
      <rect y={1250} width={W} height={H - 1250} fill="#A89C88" />
      {[1340, 1480, 1660].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#8A7E6A" strokeWidth={4} />)}
      <path d="M-40 1540 L1120 1540 L1160 1660 L-80 1660Z" fill="#C8A06A" stroke={LINE} strokeWidth={7} /><rect x={-80} y={1660} width={1240} height={60} fill="#8A6234" stroke={LINE} strokeWidth={6} />
      <rect x={60} y={1720} width={40} height={220} fill="#7A5228" stroke={LINE} strokeWidth={5} /><rect x={980} y={1720} width={40} height={220} fill="#7A5228" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 12 }).map((_, i) => {
        const r = Math.floor(i / 6);
        const x = 60 + (i % 6) * 124 + r * 10;
        return <g key={i} transform={`translate(${x} ${1570 + r * 58})`}><path d="M-52 -36 L52 -36 L58 16 L-58 16Z" fill="#F8F8F4" stroke={LINE} strokeWidth={4} /><path d="M-52 -36 L-44 -48 L44 -48 L52 -36Z" fill="#E4E4DE" stroke={LINE} strokeWidth={4} /><path d="M-20 -10 h40" stroke="#D84A3A" strokeWidth={5} /></g>;
      })}
      {/* suất thứ 28, tách riêng, mở nắp */}
      <g transform="translate(930 1616)">
        <ellipse cx={0} cy={-10} rx={150} ry={60} fill="#FFF2C0" opacity={0.35} style={{ filter: "blur(12px)" }} />
        <path d="M-70 -40 L70 -40 L60 -110 L-60 -110Z" fill="#EDEDE6" stroke={LINE} strokeWidth={5} /><path d="M-72 -40 L72 -40 L80 24 L-80 24Z" fill="#F8F8F4" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-38} rx={66} ry={14} fill="#D8D4C8" /><Trung x={34} y={-52} s={0.4} /><path d="M-62 -44 L10 -70" stroke="#B88A4A" strokeWidth={7} strokeLinecap="round" />
      </g>
    </g>
  );
};

/* ---------- hoangChinThang: buồng thang máy nhìn thẳng ----------
 * variants: dem (2 giờ sáng, bảng số tự nhảy 2 → 1 → 0; bác bảo vệ: x≈0.2 y≈1760) · mo (cửa mở, bên trong là móng nhà: đất, sắt, cốp pha, bóng đèn đung đưa)
 *   khep (đang khép lại) · ra (cửa mở lại, bụi xi măng trắng tràn ra; người quỳ x≈0.5 y≈1720) */
const ThangMay: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const mo = has("mo") || has("ra");
  const so = has("dem") ? (f < 128 ? "3" : f < 152 ? "2" : f < 184 ? "1" : "0") : "0";
  const m = has("khep") ? interpolate(f, [120, 170], [1, 0], clamp) : mo ? interpolate(f, [0, 34], [0.12, 1], clamp) : 0;
  const lac = Math.sin(f / 16) * 12;
  return (
    <g>
      <defs>
        <linearGradient id={gid("tmw", variant)} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#14121C" /><stop offset="100%" stopColor="#3A2E2C" /></linearGradient>
        <linearGradient id={gid("tmi", variant)} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#5A5E68" /><stop offset="30%" stopColor="#A8AEB8" /><stop offset="60%" stopColor="#7A808C" /><stop offset="100%" stopColor="#4A4E58" /></linearGradient>
        <linearGradient id={gid("tmd", variant)} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0E0A0A" /><stop offset="60%" stopColor="#4A3020" /><stop offset="100%" stopColor="#6A4A2E" /></linearGradient>
        <clipPath id={gid("tmc", variant)}><rect x={250} y={520} width={580} height={960} /></clipPath>
      </defs>
      <rect width={W} height={H} fill={`url(#${gid("tmw", variant)})`} />
      {/* tường đá, đèn vách */}
      {[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={c * 270} y={r * 300} width={270} height={300} fill="none" stroke="#4A3E3C" strokeWidth={4} />))}
      {[110, 970].map((x, i) => <g key={x}><path d={`M${x - 34} 700 L${x + 34} 700 L${x + 22} 820 L${x - 22} 820Z`} fill={has("dem") && Math.sin(f / 3 + i) > 0.92 ? "#6A5A40" : "#FFDFA0"} stroke={LINE} strokeWidth={5} /><Glow x={x} y={760} r={330} k={0.6} /></g>)}
      {/* bảng số */}
      <rect x={430} y={330} width={220} height={136} rx={14} fill="#12070A" stroke={GOLD_D} strokeWidth={9} />
      <T x={566} y={438} s={116} w={900} c="#FF3A28">{so}</T>
      <path d="M470 378 L500 378 L485 410Z" fill="#FF3A28" opacity={f % 16 < 9 ? 1 : 0.25} />
      <circle cx={540} cy={400} r={180} fill="#FF3A28" opacity={0.12} style={{ filter: "blur(24px)" }} />
      {/* khung */}
      <rect x={218} y={488} width={644} height={1000} fill="#7A6440" stroke={LINE} strokeWidth={8} />
      {/* bên trong: móng nhà */}
      <g clipPath={`url(#${gid("tmc", variant)})`}>
        <rect x={250} y={520} width={580} height={960} fill={`url(#${gid("tmd", variant)})`} />
        {(mo || has("khep")) && (
          <g>
            {/* đất tầng tầng, sắt, cốp pha, chân cột */}
            {[700, 860, 1000].map((y, i) => <path key={y} d={`M250 ${y} q120 -30 260 6 t320 -10 V1480 H250Z`} fill={["#3A2618", "#4E3420", "#63442A"][i]} />)}
            <rect x={440} y={520} width={200} height={760} fill="#8A867C" stroke={LINE} strokeWidth={6} /><T x={540} y={900} s={130} w={900} c="#C42A1E">9</T>
            <path d="M400 1280 L680 1280 L740 1420 L340 1420Z" fill="#7A766C" stroke={LINE} strokeWidth={6} />
            {[280, 330, 380, 700, 750, 800].map((x) => <line key={x} x1={x} y1={520} x2={x} y2={1330} stroke="#8A4A2A" strokeWidth={8} />)}
            {[620, 780, 940, 1100, 1250].map((y) => <path key={y} d={`M250 ${y} H420 M660 ${y} H830`} stroke="#A05A34" strokeWidth={7} />)}
            <path d="M250 1440 q60 -26 120 0 t120 0 t120 0 t120 0 t120 0 V1500 H250Z" fill="#2A6A80" opacity={0.75} />
            <g transform={`rotate(${lac} 540 520)`}><line x1={540} y1={520} x2={540} y2={670} stroke="#111" strokeWidth={5} /><path d="M510 670 L570 670 L586 704 L494 704Z" fill="#2A5A4A" stroke={LINE} strokeWidth={4} /><circle cx={540} cy={716} r={20} fill="#FFF4C0" /></g>
            <ellipse cx={540 - lac * 3} cy={940} rx={300} ry={420} fill="#FFD070" opacity={0.28} style={{ filter: "blur(40px)", mixBlendMode: "screen" }} />
          </g>
        )}
        {/* hai cánh inox */}
        <rect x={250 - 290 * m} y={520} width={290} height={960} fill={`url(#${gid("tmi", variant)})`} stroke={LINE} strokeWidth={6} />
        <rect x={540 + 290 * m} y={520} width={290} height={960} fill={`url(#${gid("tmi", variant)})`} stroke={LINE} strokeWidth={6} />
      </g>
      {/* nút bấm 1..12, không có số 0 */}
      <g transform="translate(962 1040)"><rect x={-44} y={-150} width={88} height={300} rx={10} fill="#8A8E96" stroke={LINE} strokeWidth={5} />{Array.from({ length: 12 }).map((_, i) => <g key={i}><circle cx={i % 2 ? 18 : -18} cy={-122 + Math.floor(i / 2) * 48} r={15} fill="#E8E8E0" stroke={LINE} strokeWidth={3} /><T x={i % 2 ? 18 : -18} y={-116 + Math.floor(i / 2) * 48} s={16} w={900}>{i + 1}</T></g>)}</g>
      {/* nền */}
      <rect y={1488} width={W} height={432} fill="#4A3A34" /><line x1={0} y1={1488} x2={W} y2={1488} stroke={LINE} strokeWidth={6} />
      {[1560, 1680, 1840].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#2E2420" strokeWidth={4} />)}
      {(mo || has("khep")) && <path d={`M${540 - 290 * m} 1488 L${540 + 290 * m} 1488 L${540 + 480 * m} 1920 L${540 - 480 * m} 1920Z`} fill={has("ra") ? "#F4F0E6" : "#FFC870"} opacity={has("ra") ? 0.4 : 0.26} style={{ mixBlendMode: "screen" }} />}
      {has("ra") && (
        <g style={{ filter: "blur(10px)" }}>
          {Array.from({ length: 16 }).map((_, i) => { const t = ((f * 0.9 + i * 9) % 90) / 90; return <ellipse key={i} cx={540 + (i % 2 ? 1 : -1) * (40 + t * (200 + (i % 5) * 60))} cy={1420 + (i % 4) * 60 - t * 160} rx={60 + t * 120} ry={34 + t * 60} fill="#E4E0D6" opacity={0.5 * (1 - t)} />; })}
        </g>
      )}
      {has("dem") && <path d="M330 1180 L900 900 L900 1500Z" fill="#FFF8D8" opacity={0.16} style={{ mixBlendMode: "screen" }} />}
    </g>
  );
};

/* ---------- hoangChinKe: kè biển đêm (ném mũ) ----------
 * (người đứng trước lan can: x≈0.3 y≈1700 size 660). variants: nem (mũ vàng bay ra, rơi xuống nước) */
const Ke: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const t = interpolate(f, [84, 142], [0, 1], clamp);
  return (
    <g>
      <defs>
        <linearGradient id={gid("kb", variant)} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A1024" /><stop offset="60%" stopColor="#1C2C52" /><stop offset="100%" stopColor="#344A70" /></linearGradient>
        <linearGradient id={gid("kn", variant)} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2A4468" /><stop offset="100%" stopColor="#070E1E" /></linearGradient>
      </defs>
      <rect width={W} height={900} fill={`url(#${gid("kb", variant)})`} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${i * 300 - 120 + ((f * 0.4) % 80)} ${240 + i * 110} q120 -70 240 -10 q100 -40 190 30 q-210 40 -430 -20Z`} fill="#3A4668" opacity={0.6} />)}
      <circle cx={820} cy={300} r={70} fill="#F0ECD4" opacity={0.9} />
      <path d="M0 880 Q160 800 320 850 L430 900 L0 900Z" fill="#0E1830" />
      {[60, 130, 210, 280].map((x, i) => <circle key={x} cx={x} cy={868 - (i % 2) * 16} r={5} fill="#FFD880" />)}
      <rect y={896} width={W} height={720} fill={`url(#${gid("kn", variant)})`} />
      <path d="M760 900 L880 900 L960 1600 L680 1600Z" fill="#E8ECD8" opacity={0.12} />
      {Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${((i * 173 + f * (0.8 + (i % 3) * 0.5)) % 1200) - 80} ${930 + i * 33} q${30 + i * 2} -${12 + i} ${60 + i * 4} 0 q${30 + i * 2} ${12 + i} ${60 + i * 4} 0`} stroke={i % 4 ? "#6A8AB8" : "#DCE8F8"} strokeWidth={4 + i * 0.2} fill="none" opacity={0.5} strokeLinecap="round" />)}
      {has("nem") && (
        <g>
          {t < 1 && <MuVang x={430 + t * 350} y={1010 - Math.sin(Math.PI * t) * 330 + t * 240} s={1 - t * 0.45} sao bac rot={t * 400} />}
          {t >= 1 && [0, 1, 2].map((k) => { const r = ((f - 142 + k * 18) % 66) / 66; return <ellipse key={k} cx={780} cy={1256} rx={30 + r * 170} ry={8 + r * 40} fill="none" stroke="#DCE8F8" strokeWidth={6} opacity={1 - r} />; })}
          {t >= 1 && f < 166 && Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${780 + (i - 3) * 16} 1250 q${(i - 3) * 8} -${60 + (i % 3) * 30} ${(i - 3) * 20} -${40}`} stroke="#F0F8FF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />)}
        </g>
      )}
      {/* kè đá, lan can */}
      <path d="M0 1560 L1080 1520 L1080 1920 L0 1920Z" fill="#4A4654" stroke={LINE} strokeWidth={6} />
      <path d="M0 1560 L1080 1520 L1080 1560 L0 1602Z" fill="#6A6676" />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 132 - 10} y={1330 - i * 4} width={22} height={240} fill="#8A8696" stroke={LINE} strokeWidth={4} />)}
      <path d="M-10 1340 L1090 1300 L1090 1330 L-10 1370Z" fill="#A8A4B4" stroke={LINE} strokeWidth={5} />
      <path d="M-10 1450 L1090 1410 L1090 1426 L-10 1466Z" fill="#A8A4B4" stroke={LINE} strokeWidth={4} />
      {/* cột đèn */}
      <path d="M1010 1540 V520 Q1010 450 930 450" stroke="#2A2836" strokeWidth={18} fill="none" /><ellipse cx={916} cy={458} rx={44} ry={16} fill="#FFE6A0" stroke={LINE} strokeWidth={5} />
      <path d="M880 470 L960 470 L1080 1800 L560 1800Z" fill="#FFDE90" opacity={0.14} style={{ mixBlendMode: "screen" }} />
      <Glow x={916} y={466} r={300} k={0.8} />
      <rect width={W} height={H} fill="#060A1C" opacity={0.16} />
    </g>
  );
};

/* ---------- hoangChinDuong: đường ven biển lúc bình minh, hai hàng thợ đội mũ vàng đi sau ----------
 * 27 thợ vẽ sẵn (lùi dần ra xa), người xóm cúi đầu hai bên. (chị Duyên ôm ảnh: x≈0.4 y≈1800 size 640 · bé Mây: x≈0.68 y≈1810 size 440) */
const Duong: React.FC = () => {
  const f = useCurrentFrame();
  const tho = (x: number, y: number, s: number, i: number) => (
    <g key={`t${i}`} transform={`translate(${x} ${y + Math.abs(Math.sin(f / 12 + i * 0.8)) * -6 * s}) scale(${s})`}>
      <path d={`M-30 0 L-26 -130 L-2 -130 L-6 0Z M30 0 L26 -130 L2 -130 L6 0Z`} fill="#2E3648" stroke={LINE} strokeWidth={4} />
      <path d="M-58 -128 Q-62 -270 -34 -286 L34 -286 Q62 -270 58 -128Z" fill={["#4A6E9A", "#5A7A6A", "#6A6A7A", "#3E5E86"][i % 4]} stroke={LINE} strokeWidth={4} />
      <path d="M-54 -262 Q-80 -190 -20 -160 L-10 -182 Q-46 -200 -34 -262Z M54 -262 Q80 -190 20 -160 L10 -182 Q46 -200 34 -262Z" fill={["#3E5E86", "#4A6A5A", "#5A5A6A", "#33507A"][i % 4]} stroke={LINE} strokeWidth={4} />
      <circle cx={0} cy={-172} r={13} fill="#C89A72" stroke={LINE} strokeWidth={3} />
      <ellipse cx={0} cy={-322} rx={38} ry={42} fill="#D8A880" stroke={LINE} strokeWidth={4} />
      <path d="M-18 -316 q7 5 13 0 M5 -316 q7 5 13 0 M-9 -298 q9 -6 18 0" stroke={LINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <MuVang x={0} y={-334} s={0.46} />
    </g>
  );
  const nguoi = (x: number, y: number, s: number, i: number, d: number) => (
    <g key={`n${i}`} transform={`translate(${x} ${y}) scale(${s * d} ${s})`}>
      <path d="M-50 0 L-56 -200 Q-50 -290 0 -294 Q54 -288 56 -200 L50 0Z" fill={["#7A5A6A", "#5A6A5A", "#8A6A4A", "#4A5A7A", "#6A4A4A"][i % 5]} stroke={LINE} strokeWidth={5} />
      <ellipse cx={22} cy={-314} rx={38} ry={42} fill="#D8A880" stroke={LINE} strokeWidth={4} transform="rotate(26 22 -314)" />
      <path d="M-18 -322 Q-10 -372 34 -362 Q58 -352 58 -330 Q24 -340 4 -300Z" fill={["#1A1418", "#8A8488", "#2A1E1A"][i % 3]} stroke={LINE} strokeWidth={4} />
      <path d="M-20 -240 Q30 -180 40 -150" stroke={LINE} strokeWidth={4} fill="none" opacity={0.5} />
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id="hc-dgs" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A78A8" /><stop offset="60%" stopColor="#F0A890" /><stop offset="100%" stopColor="#FFE0A8" /></linearGradient>
      </defs>
      <rect width={W} height={900} fill="url(#hc-dgs)" />
      <circle cx={540} cy={800} r={110} fill="#FFF4D0" /><circle cx={540} cy={800} r={300} fill="#FFE8B0" opacity={0.35} style={{ filter: "blur(30px)" }} />
      {[[80, 300], [640, 220], [820, 460]].map(([x, y], i) => <path key={i} d={`M${x + ((f * 0.2) % 50)} ${y} q70 -46 130 -8 q70 -28 120 22 q-130 24 -250 -14Z`} fill="#FFD0C0" opacity={0.65} />)}
      <rect y={860} width={W} height={180} fill="#D89A90" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${((i * 131 + f * 0.6) % 1120) - 40} ${880 + i * 12} q26 -9 52 0`} stroke="#FFF0D8" strokeWidth={5} fill="none" opacity={0.7} />)}
      <path d="M440 1000 L640 1000 L1240 1920 L-160 1920Z" fill="#8A7A78" stroke={LINE} strokeWidth={5} />
      <path d="M0 1000 L440 1000 L-160 1920 L0 1920Z" fill="#B8A890" /><path d="M1080 1000 L640 1000 L1240 1920Z" fill="#B8A890" />
      {/* nhà xóm chài hai bên */}
      {[[-40, 760, 260, "#C8B090"], [840, 740, 280, "#B8C0B0"]].map(([x, y, w, c], i) => <g key={i}><rect x={x as number} y={y as number} width={w as number} height={280} fill={c as string} stroke={LINE} strokeWidth={5} /><path d={`M${(x as number) - 24} ${y} L${(x as number) + (w as number) / 2} ${(y as number) - 110} L${(x as number) + (w as number) + 24} ${y}Z`} fill="#A8503A" stroke={LINE} strokeWidth={5} /><rect x={(x as number) + 90} y={(y as number) + 90} width={80} height={190} fill="#5A4030" stroke={LINE} strokeWidth={4} /></g>)}
      {/* 27 người thợ, hai hàng + một người cuối */}
      {tho(540, 1046, 0.22, 26)}
      {Array.from({ length: 13 }).map((_, k) => { const t = k / 12; const s = 0.24 + t * t * 0.52; const y = 1060 + t * t * 400; const dx = 34 + t * t * 150; return <React.Fragment key={k}>{tho(540 - dx, y, s, k * 2)}{tho(540 + dx, y, s, k * 2 + 1)}</React.Fragment>; })}
      {/* người xóm cúi đầu */}
      {[[330, 1120, 0.4], [230, 1200, 0.52], [120, 1320, 0.7], [10, 1500, 0.95]].map(([x, y, s], i) => nguoi(x, y, s, i, 1))}
      {[[752, 1120, 0.4], [852, 1200, 0.52], [962, 1320, 0.7], [1074, 1500, 0.95]].map(([x, y, s], i) => nguoi(x, y, s, i + 2, -1))}
      <rect width={W} height={H} fill="#FFB080" opacity={0.08} />
    </g>
  );
};

/** Ảnh anh Lâm trong khung (đội mũ vàng có sao): tâm (x, y) */
const AnhLam: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-96} y={-124} width={192} height={248} fill="#3A2618" stroke={LINE} strokeWidth={6} /><rect x={-78} y={-106} width={156} height={212} fill="#C8DCE4" />
    <path d="M-70 106 Q-66 40 0 34 Q66 40 70 106Z" fill="#4A6E9A" stroke={LINE} strokeWidth={4} /><rect x={-14} y={16} width={28} height={28} fill="#D8A880" />
    <ellipse cx={0} cy={-14} rx={40} ry={46} fill="#E0B088" stroke={LINE} strokeWidth={4} />
    <path d="M-22 -14 q8 -8 15 0 M7 -14 q8 -8 15 0 M-14 10 Q0 22 14 10" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
    <MuVang x={0} y={-30} s={0.5} sao />
  </g>
);

/* ---------- hoangChinNha: nhà chị Duyên ở xóm chài ----------
 * Một gian: vách gỗ quét vôi xanh, cửa sổ ra biển, giường, bàn học thấp, lưới treo, quạt, tủ con.
 * variants: cu (tối, bóng đèn vàng, mâm cơm; ngày anh Lâm còn) · phuon (tấm phướn đỏ treo trên vách cạnh ban thờ có ảnh và mũ vàng; bé Mây đứng x≈0.66 y≈1740 size 440) */
const Nha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const cu = has("cu");
  return (
    <g>
      <defs>
        <linearGradient id={gid("nw", variant)} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={cu ? "#3E5A5A" : "#7AB0AC"} /><stop offset="100%" stopColor={cu ? "#8A8A60" : "#C0DCD0"} /></linearGradient>
      </defs>
      <rect width={W} height={1340} fill={`url(#${gid("nw", variant)})`} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 120} y1={190} x2={i * 120} y2={1340} stroke={cu ? "#34504E" : "#6A9E9A"} strokeWidth={5} opacity={0.7} />)}
      <path d="M0 0 H1080 V200 H0Z" fill={cu ? "#4A3826" : "#8A6A48"} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 216 - 60} 0 L${i * 190 + 30} 200`} stroke="#3A2A1C" strokeWidth={18} />)}<rect y={190} width={W} height={22} fill="#5A4028" stroke={LINE} strokeWidth={4} />
      {/* cửa sổ ra biển */}
      <g transform={cu ? "translate(90 420)" : "translate(660 330)"}>
        <rect width={290} height={300} fill={cu ? "#1A2848" : "#CDEAF0"} stroke={LINE} strokeWidth={8} /><rect y={180} width={290} height={120} fill={cu ? "#22406A" : "#5AAEC0"} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${20 + i * 80 + Math.sin(f / 20 + i) * 8} ${210 + i * 26} q24 -9 48 0`} stroke={cu ? "#8AB0D8" : "#F0FFFF"} strokeWidth={5} fill="none" />)}
        {cu ? <circle cx={216} cy={76} r={30} fill="#F4EED0" /> : <path d="M60 176 L170 176 L150 206 L80 206Z M112 176 V100 L160 164Z" fill="#8A5A3A" stroke={LINE} strokeWidth={4} />}
        <path d="M145 0 V300 M0 150 H290" stroke="#6A4A2A" strokeWidth={10} /><path d={`M-20 -14 H310 V30 Q${240 + Math.sin(f / 18) * 10} 120 262 240 Q290 120 310 30`} fill="#E8A0A0" stroke={LINE} strokeWidth={4} opacity={0.9} />
      </g>
      {cu ? (
        <g>
          {/* ban lịch, tranh vẽ của con, áo treo, lưới */}
          <rect x={660} y={420} width={150} height={200} fill="#F8F0DC" stroke={LINE} strokeWidth={5} /><rect x={660} y={420} width={150} height={44} fill="#C83A2A" /><T x={735} y={560} s={88} w={900} c="#C83A2A">5</T>
          <rect x={850} y={480} width={170} height={130} fill="#FFFDF2" stroke={LINE} strokeWidth={4} transform="rotate(4 930 540)" /><g transform="rotate(4 930 540)"><circle cx={910} cy={532} r={18} fill="#F5BE22" /><path d="M910 550 v36 M890 566 h40" stroke="#2A6AC0" strokeWidth={6} /><path d="M970 586 q-10 -50 20 -50 q20 4 12 50Z" fill="#E86A8A" /></g>
          <path d="M440 400 Q520 470 620 400 Q600 640 440 620Z" fill="none" stroke="#C8D8C0" strokeWidth={4} /><path d="M450 440 L610 600 M500 420 L600 520 M460 520 L540 620 M600 430 L450 600 M560 420 L445 540" stroke="#C8D8C0" strokeWidth={3} />
          <line x1={540} y1={200} x2={540} y2={330} stroke="#222" strokeWidth={5} /><circle cx={540} cy={352} r={24} fill="#FFF4C4" stroke={LINE} strokeWidth={4} /><Glow x={540} y={352} r={760} k={1.1} />
          {/* tủ */}
          <rect x={800} y={860} width={260} height={480} fill="#8A5A34" stroke={LINE} strokeWidth={6} /><path d="M930 870 V1330 M800 1000 H1060" stroke="#5A3818" strokeWidth={5} /><rect x={840} y={790} width={120} height={70} rx={8} fill="#B8C4C8" stroke={LINE} strokeWidth={4} />
        </g>
      ) : (
        <g>
          <Phuon x={300} y={270} w={380} h={940} tho v={variant} />
          {/* ban thờ */}
          <rect x={540} y={920} width={470} height={30} fill="#8A4A24" stroke={LINE} strokeWidth={6} /><path d="M590 950 L620 1040 M1000 950 L970 1040" stroke="#5A3014" strokeWidth={16} />
          <AnhLam x={770} y={800} s={0.92} /><MuVang x={920} y={914} s={0.66} sao />
          <path d="M610 920 L690 920 L680 862 L620 862Z" fill="#4A7AA8" stroke={LINE} strokeWidth={5} />{[632, 650, 668].map((x, i) => <g key={x}><line x1={x} y1={862} x2={x + (i - 1) * 6} y2={780} stroke="#8A2A20" strokeWidth={5} /><circle cx={x + (i - 1) * 6} cy={778} r={5} fill="#FFB040" /></g>)}
          {[0, 1].map((i) => <path key={i} d={`M${650 + i * 8} 770 q${24 + Math.sin(f / 20 + i) * 16} -70 -8 -150 q-26 -60 14 -130`} stroke="#F4F8F4" strokeWidth={11} fill="none" opacity={0.4} style={{ filter: "blur(6px)" }} />)}
        </g>
      )}
      {/* nền, chiếu, bàn học / mâm cơm */}
      <rect y={1340} width={W} height={H - 1340} fill={cu ? "#7A5A3E" : "#B89470"} /><line x1={0} y1={1340} x2={W} y2={1340} stroke={LINE} strokeWidth={5} />
      {[1430, 1550, 1710].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke={cu ? "#5E4430" : "#9A7854"} strokeWidth={5} />)}
      {cu ? (
        <g transform="translate(540 1830)"><ellipse rx={230} ry={60} fill="#C8CCD0" stroke={LINE} strokeWidth={6} /><ellipse cy={-6} rx={200} ry={46} fill="#DDE0E4" />{[[-110, -16, "#F4F4EE"], [0, -34, "#7AB04A"], [110, -14, "#F4F4EE"], [10, 14, "#C86A3A"]].map(([x, y, c], i) => <g key={i}><ellipse cx={x as number} cy={y as number} rx={52} ry={20} fill="#F8F8F4" stroke={LINE} strokeWidth={4} /><ellipse cx={x as number} cy={(y as number) - 4} rx={38} ry={12} fill={c as string} /></g>)}{has("goi") && <g><MauGiay x={0} y={-34} s={0.5} mo /><Trung x={-14} y={-52} s={0.72} rot={-12} /><HoiAm x={-14} y={-96} h={110} w={28} /></g>}</g>
      ) : (
        <g><g transform="translate(250 1600)"><rect x={-170} y={-20} width={340} height={26} fill="#A8703A" stroke={LINE} strokeWidth={5} /><path d="M-150 6 L-160 130 M150 6 L160 130" stroke="#7A4A20" strokeWidth={18} /><rect x={-110} y={-44} width={130} height={24} fill="#3A7AC0" stroke={LINE} strokeWidth={4} /><rect x={-100} y={-62} width={118} height={20} fill="#E8A030" stroke={LINE} strokeWidth={4} /><path d="M60 -22 L130 -50" stroke="#D84A3A" strokeWidth={9} strokeLinecap="round" /></g></g>
      )}
      <rect width={W} height={H} fill={cu ? "#FF9A40" : "#FFF0C0"} opacity={0.07} />
    </g>
  );
};

/* ---------- hoangChinCan: cận cảnh vật chứng ----------
 * Vật chính nằm trong khoảng y 300–1300, phụ đề đặt thấp (captionTop ~1480). */
const MauGiay: React.FC<{ x: number; y: number; s?: number; mo?: boolean }> = ({ x, y, s = 1, mo }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {mo ? (
      <g>
        <path d="M-330 40 L-250 -150 L-90 -110 L20 -190 L190 -120 L330 -60 L300 130 L150 210 L-40 180 L-230 220Z" fill={GIAY_XM} stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-250 -150 L-120 20 L-230 220 M20 -190 L60 -20 L300 130 M-120 20 L60 -20 M190 -120 L60 -20 M-120 20 L-40 180" stroke="#8A6E44" strokeWidth={6} fill="none" />
        <path d="M-120 20 L60 -20 L300 130 L150 210 L-40 180Z" fill="#C8AC7E" opacity={0.6} />
        <g transform="rotate(-9 190 80)"><T x={200} y={70} s={58} w={900} c="#2F568E" op={0.85}>XI MĂNG</T><T x={200} y={114} s={30} w={800} c="#B03A2A" op={0.8}>50 KG</T></g>
      </g>
    ) : (
      <g>
        <path d="M-130 80 Q-160 -30 -100 -100 L-30 -130 L50 -126 L120 -80 Q160 10 120 90 Q0 130 -130 80Z" fill={GIAY_XM} stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-100 -100 Q-20 -60 40 -128 M-60 -118 Q0 0 -110 80 M60 -120 Q40 0 124 70" stroke="#8A6E44" strokeWidth={6} fill="none" />
        <g transform="rotate(-12)"><T x={6} y={30} s={44} w={900} c="#2F568E" op={0.85}>XI MĂNG</T></g>
      </g>
    )}
  </g>
);

const Can: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const g = (n: string) => gid(`cn${n}`, variant);
  const go = (c1: string, c2: string, ke: string) => (
    <g>
      <defs><linearGradient id={g("go")} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c1} /><stop offset="100%" stopColor={c2} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${g("go")})`} />
      {[240, 520, 800, 1080, 1360, 1640].map((y, i) => <g key={y}><line x1={0} y1={y} x2={W} y2={y} stroke={ke} strokeWidth={7} /><path d={`M${(i * 270) % 800} ${y + 90} q160 -36 320 0 M${(i * 430) % 700 + 100} ${y + 170} q140 28 260 0`} stroke={ke} strokeWidth={4} fill="none" opacity={0.6} /></g>)}
    </g>
  );
  const toiVien = (k = 0.55) => (
    <g><defs><radialGradient id={g("v")} cx="50%" cy="42%" r="72%"><stop offset="48%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={k} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${g("v")})`} /></g>
  );

  if (has("giayNo")) {
    const t = interpolate(f, [8, 80], [0, 1], clamp);
    return (
      <g>
        {go("#8A6238", "#5E3E20", "#4A3018")}
        <g transform="rotate(-2 540 760)">
          <rect x={120} y={260} width={840} height={1060} fill="#000" opacity={0.3} transform="translate(16 20)" />
          <rect x={120} y={260} width={840} height={1060} fill="#FBF7EA" stroke={LINE} strokeWidth={6} />
          <T x={540} y={400} s={70} w={900}>GIẤY NHẬN NỢ</T>
          <path d="M360 432 H720" stroke="#222" strokeWidth={4} />
          <T x={180} y={530} s={42} w={600} a="start">Tôi là vợ của người thợ đã cầm</T>
          <T x={180} y={594} s={42} w={600} a="start">tiền tạm ứng, xin nhận trả thay:</T>
          <T x={540} y={750} s={104} w={900} c="#B3201C">80.000.000 đ</T>
          <T x={180} y={870} s={42} w={600} a="start">Trả dần mỗi tháng 3.000.000 đ,</T>
          <T x={180} y={934} s={42} w={600} a="start">nộp vào ngày mùng 5.</T>
          <T x={300} y={1050} s={36} w={800}>Bên cho nợ</T><T x={750} y={1050} s={36} w={800}>Người nhận nợ</T>
          <path d="M220 1150 q40 -70 70 0 t70 -20 q30 40 60 -20" stroke="#1E3A8A" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M660 1160 q20 -60 40 -4 q16 30 34 -14 q14 -34 30 6 q14 30 40 -10 q16 -24 34 8" stroke="#1E3A8A" strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="320" strokeDashoffset={320 * (1 - t)} />
        </g>
        {/* tay chị Duyên cầm bút */}
        <g transform={`translate(${650 + t * 178 + Math.sin(f * 1.7) * 3} ${1150 + Math.sin(f * 0.8) * 8})`}>
          <path d="M0 0 L22 -34 L190 -250 L214 -230 L46 -18Z" fill="#2A5AC0" stroke={LINE} strokeWidth={5} /><path d="M0 0 L22 -34 L46 -18Z" fill="#E8E8E0" stroke={LINE} strokeWidth={4} />
          <path d="M60 -110 Q20 -60 40 -20 Q70 0 100 -30 L170 40 Q230 130 420 240 L560 60 Q330 -60 250 -150 Q170 -190 60 -110Z" fill="#C99A72" stroke={LINE} strokeWidth={6} />
          <path d="M64 -100 q60 -10 110 30 M50 -62 q60 0 100 34 M60 -28 q40 4 70 20" stroke={LINE} strokeWidth={5} fill="none" />
          <path d="M300 170 L430 -40 L640 120 L560 330Z" fill="#8C97A4" stroke={LINE} strokeWidth={6} />
        </g>
        {toiVien()}
      </g>
    );
  }

  if (has("tranhVe")) {
    const sap = (d: string, c: string, w = 16) => <><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.92} /><path d={d} stroke={c} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" transform="translate(4 -5)" opacity={0.5} /></>;
    return (
      <g>
        <rect width={W} height={H} fill="#C9B48E" />{Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={(i * 211) % 1080} cy={(i * 331) % 1920} rx={40} ry={12} fill="#B49C72" opacity={0.6} />)}
        <g transform={`rotate(${2 + Math.sin(f / 22) * 1.2} 540 800)`}>
          <rect x={96} y={236} width={900} height={1080} fill="#000" opacity={0.25} /><rect x={84} y={216} width={900} height={1080} fill="#FFFEF6" stroke={LINE} strokeWidth={6} />
          {/* trời đêm chấm sao, đất, biển */}
          {sap("M120 260 Q300 300 520 256 T950 280 M120 310 Q360 350 620 300 T950 330", "#3A4AA8", 26)}
          <SaoGiay x={220} y={400} r={22} /><SaoGiay x={840} y={420} r={18} />
          <circle cx={830} cy={560} r={54} fill="#FFD83A" opacity={0.9} />{sap("M830 480 v-34 M900 540 l34 -18 M760 540 l-34 -18", "#FFD83A", 12)}
          {sap("M110 1190 Q300 1150 540 1190 T960 1180 M110 1230 Q340 1200 620 1234 T960 1226", "#5AAE4A", 28)}
          {/* bố */}
          {sap("M430 780 L430 980 M370 1170 L430 980 L490 1170 M430 840 L320 940 M430 840 L590 950", "#2A62C8", 30)}
          <circle cx={430} cy={660} r={92} fill="#FFE0BC" stroke="#C86A2A" strokeWidth={11} />
          <circle cx={398} cy={668} r={9} fill="#222" /><circle cx={462} cy={668} r={9} fill="#222" />{sap("M388 702 Q430 742 474 700", "#E03A2A", 10)}
          <path d="M322 628 Q330 500 430 496 Q532 500 540 628Z" fill="#FFC81E" stroke="#D08A0A" strokeWidth={12} strokeLinejoin="round" />{sap("M296 632 H566", "#F0A810", 20)}
          <SaoGiay x={430} y={568} r={50} rot={4} />
          {/* con */}
          {sap("M690 1010 L690 1090 M660 1180 L690 1090 L720 1180 M690 1030 L594 954 M690 1030 L768 980", "#E8488A", 24)}
          <path d="M690 1000 L636 1110 L744 1110Z" fill="#FF8AB8" stroke="#E8488A" strokeWidth={9} />
          <circle cx={690} cy={930} r={62} fill="#FFE0BC" stroke="#C86A2A" strokeWidth={10} /><circle cx={670} cy={930} r={7} fill="#222" /><circle cx={712} cy={930} r={7} fill="#222" />{sap("M668 954 Q690 978 714 952", "#E03A2A", 8)}
          {sap("M632 910 Q640 862 690 866 Q744 862 750 910 M630 910 L604 956 M750 910 L778 956", "#2A2020", 15)}
          <T x={250} y={1080} s={62} w={700} c="#2A62C8">bố</T><T x={850} y={1090} s={62} w={700} c="#E8488A">con</T>
        </g>
        {/* hai tay bé giữ tờ giấy */}
        {[[70, 1120, 1], [1010, 1150, -1]].map(([x, y, d], i) => <g key={i} transform={`translate(${x} ${y}) scale(${d} 1)`}><path d="M-120 240 Q-90 60 0 10 Q70 -30 90 10 Q100 40 50 60 Q90 70 84 100 Q70 130 30 120 Q0 190 -20 300Z" fill="#E4B48C" stroke={LINE} strokeWidth={6} /></g>)}
      </g>
    );
  }

  if (has("vetAm")) {
    /* t 1 → 3: bàn tay → vai, đầu → một người ngồi bó gối */
    const t = has("het") ? 3 : interpolate(f, [0, 20, 125, 200, 322, 385], [0.3, 1, 1.15, 2, 2.1, 3], clamp);
    return (
      <g>
        <defs><linearGradient id={g("d")} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#8E8474" /><stop offset="30%" stopColor="#F4EEE2" /><stop offset="66%" stopColor="#E4DACA" /><stop offset="100%" stopColor="#7E7464" /></linearGradient></defs>
        <rect width={W} height={H} fill="#B8A68C" />
        <rect x={90} width={900} height={1560} fill={`url(#${g("d")})`} stroke={LINE} strokeWidth={8} />
        {[[180, 90, 90], [700, 240, -100], [300, 620, 80], [860, 900, -90], [200, 1180, 100], [640, 1330, 70]].map(([x, y, q], i) => <path key={i} d={`M${x} ${y} q${q / 2} 70 ${q} 90 q20 60 -20 150 q-10 50 30 90`} stroke="#A89A86" strokeWidth={6} fill="none" opacity={0.55} />)}
        {[520, 1060].map((y) => <line key={y} x1={90} y1={y} x2={990} y2={y} stroke="#9A8E7C" strokeWidth={5} />)}
        <rect x={60} y={1500} width={960} height={110} fill={GOLD_D} stroke={LINE} strokeWidth={7} /><rect x={60} y={1514} width={960} height={18} fill={GOLD} />
        <rect y={1610} width={W} height={310} fill="#8A7A62" />
        <VetAm x={520} y={1460} s={2.55} t={t} c="#59646A" />
        {/* giọt nước lăn */}
        {t > 1.4 && Array.from({ length: 8 }).map((_, i) => { const r = ((f * 0.7 + i * 37) % 140) / 140; return <g key={i} opacity={0.75 * (1 - r)}><path d={`M${330 + i * 66} ${1010 + (i % 3) * 90} v${r * 260}`} stroke="#7A888E" strokeWidth={6} strokeLinecap="round" /><circle cx={330 + i * 66} cy={1010 + (i % 3) * 90 + r * 260} r={8} fill="#DCE8EC" stroke="#59646A" strokeWidth={2} /></g>; })}
        {/* mảnh giẻ lau ở chân cột */}
        <path d="M760 1620 Q800 1570 880 1590 Q960 1580 990 1640 Q900 1680 780 1660Z" fill="#C8D4D8" stroke={LINE} strokeWidth={6} />
        {toiVien(0.5)}
      </g>
    );
  }

  if (has("guong")) {
    const t = interpolate(f, [20, 110], [0, 1], clamp);
    const tho = 0.5 + Math.sin(f / 22) * 0.12;
    return (
      <g>
        <defs><linearGradient id={g("gu")} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#5E7A88" /><stop offset="50%" stopColor="#A8C0C8" /><stop offset="100%" stopColor="#4A6470" /></linearGradient><clipPath id={g("gc")}><rect x={110} width={860} height={1500} /></clipPath></defs>
        <rect width={W} height={H} fill="#3A332E" />
        <rect x={90} width={900} height={1520} fill={GOLD_D} stroke={LINE} strokeWidth={8} />
        <g clipPath={`url(#${g("gc")})`}>
          <rect x={110} width={860} height={1500} fill={`url(#${g("gu")})`} />
          {/* bóng sảnh vắng trong gương */}
          <path d="M110 1100 L970 1100 L970 1500 L110 1500Z" fill="#7A8A8E" /><path d="M110 1100 H970" stroke="#3A4A50" strokeWidth={6} />
          {[200, 780].map((x) => <rect key={x} x={x} y={260} width={90} height={850} fill="#C4D2D6" stroke="#3A4A50" strokeWidth={5} />)}
          <rect x={360} y={600} width={300} height={500} fill="#DCEEF2" stroke="#3A4A50" strokeWidth={6} /><path d="M510 600 V1100" stroke="#3A4A50" strokeWidth={6} />
          <g opacity={0.8}><ellipse cx={510} cy={230} rx={170} ry={26} fill="#C8B070" stroke="#3A4A50" strokeWidth={5} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${360 + i * 38} 240 l-8 26 l8 26 l8 -26Z`} fill="#F4FAFA" />)}</g>
          <path d="M170 0 L420 0 L110 620 L110 130Z M560 0 L640 0 L110 1090 L110 930Z" fill="#fff" opacity={0.18} />
          {/* hơi mờ đúng hình người ngồi */}
          <g style={{ filter: "blur(12px)" }} opacity={t}><NguoiNgoi x={380} y={1450} s={2.75} c="#EAF2F4" op={0.86} /></g>
          <g style={{ filter: "blur(22px)" }} opacity={t * tho}><ellipse cx={760} cy={720} rx={130} ry={90} fill="#F6FCFD" /><ellipse cx={840} cy={680} rx={80} ry={60} fill="#F6FCFD" /></g>
          {[620, 700, 560, 470].map((x, i) => <path key={x} d={`M${x} ${860 + i * 70} q6 60 -4 ${120 + ((f * 0.8 + i * 30) % 90)}`} stroke="#6A8692" strokeWidth={8} fill="none" strokeLinecap="round" opacity={t * 0.8} />)}
        </g>
        <rect x={110} y={745} width={860} height={10} fill={GOLD_D} opacity={0.9} />
        <rect y={1520} width={W} height={400} fill="#5A4E44" /><line x1={0} y1={1520} x2={W} y2={1520} stroke={LINE} strokeWidth={7} />
        {toiVien(0.6)}
      </g>
    );
  }

  if (has("hopCom")) {
    return (
      <g>
        {go("#D0AC76", "#A57E48", "#8A6434")}
        {/* các suất khác đóng nắp, mờ phía sau */}
        {[[150, 260], [470, 220], [800, 250], [1040, 330]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} style={{ filter: "blur(3px)" }}><rect x={-140} y={-90} width={280} height={190} rx={18} fill="#F2F0E8" stroke={LINE} strokeWidth={6} /><rect x={-118} y={-70} width={236} height={146} rx={12} fill="#E2DED2" /><path d="M-60 0 h120" stroke="#D84A3A" strokeWidth={10} /></g>)}
        {/* suất 28 mở nắp */}
        <ellipse cx={560} cy={1270} rx={470} ry={70} fill="#000" opacity={0.28} />
        <path d="M160 640 L900 640 L860 420 L200 420Z" fill="#E8E5DA" stroke={LINE} strokeWidth={7} /><path d="M200 610 L862 610 L832 450 L230 450Z" fill="#D6D2C4" />
        <T x={530} y={560} s={92} w={900} c="#C43A2A">SUẤT 28</T>
        <path d="M120 640 L940 640 L1000 1250 L60 1250Z" fill="#F8F6EE" stroke={LINE} strokeWidth={8} />
        <path d="M176 690 L884 690 L930 1196 L130 1196Z" fill="#DDD8CA" stroke="#B8B2A2" strokeWidth={5} />
        <path d="M560 690 L590 1196 M572 900 L906 900" stroke="#F8F6EE" strokeWidth={22} /><path d="M560 690 L590 1196 M572 900 L906 900" stroke="#B8B2A2" strokeWidth={4} />
        {/* ngăn cơm sạch trơn, còn vài hạt */}
        {[[230, 1120], [300, 1150], [270, 1090], [480, 1130], [420, 780]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={13} ry={6} fill="#FFFFFF" stroke="#B8B2A2" strokeWidth={2} transform={`rotate(${i * 40} ${x} ${y})`} />)}
        <path d="M620 1130 q60 -24 130 6 M660 1080 q30 14 70 0" stroke="#8AA860" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M200 1010 q120 60 280 30" stroke="#C8C2B0" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
        {/* quả trứng để gọn góc trên phải */}
        <ellipse cx={742} cy={806} rx={190} ry={130} fill="#FFF2B8" opacity={0.5 + Math.sin(f / 14) * 0.08} style={{ filter: "blur(26px)" }} />
        <Trung x={742} y={796} s={1.5} rot={12} />
        <HoiAm x={742} y={690} h={240} w={50} op={0.5} />
        {/* đũa gác ngay ngắn */}
        <path d="M250 1290 L900 1262 M256 1322 L906 1294" stroke={LINE} strokeWidth={24} strokeLinecap="round" /><path d="M250 1290 L900 1262 M256 1322 L906 1294" stroke="#C89A58" strokeWidth={15} strokeLinecap="round" />
        {toiVien(0.5)}
      </g>
    );
  }

  if (has("muTreo")) {
    const q = interpolate(f, [138, 205], [0, 1], clamp);
    return (
      <g>
        <rect width={W} height={H} fill="#7A949A" />{Array.from({ length: 19 }).map((_, i) => <line key={i} x1={i * 60} y1={0} x2={i * 60} y2={H} stroke="#647E84" strokeWidth={7} opacity={0.6} />)}
        {/* lia ngang tới cái cuối cùng */}
        <g transform={`translate(${-900 * q} 0)`}>
          {[480, 900].map((y) => <g key={y}><rect x={-60} y={y - 180} width={2040} height={24} fill="#7A5228" stroke={LINE} strokeWidth={5} /></g>)}
          {Array.from({ length: 11 }).map((_, i) => { const c = i % 6, r = Math.floor(i / 6); const x = 150 + c * 270, y = 480 + r * 420; return <g key={i}><path d={`M${x} ${y - 168} v40`} stroke="#4A4A50" strokeWidth={10} /><MuVang x={x} y={y} s={1.12} /><T x={x} y={y + 74} s={40} w={900} c="#F4F0E0">{17 + i}</T></g>; })}
          <g><path d="M1500 732 v40" stroke="#4A4A50" strokeWidth={10} /><ellipse cx={1500} cy={850} rx={210} ry={180} fill="#FFF4C8" opacity={0.5} style={{ filter: "blur(30px)" }} /><MuVang x={1500} y={920} s={1.5} sao bac rot={Math.sin(f / 18) * 3} /><T x={1500} y={1030} s={62} w={900} c="#FFE04A">28</T></g>
        </g>
        <rect y={1380} width={W} height={540} fill="#9A8A70" /><line x1={0} y1={1380} x2={W} y2={1380} stroke={LINE} strokeWidth={6} />
        {toiVien(0.5)}
      </g>
    );
  }

  if (has("batRuou")) {
    const gat = interpolate(f, [30, 60], [0, 1], clamp);
    const nuoc = interpolate(f, [60, 130], [0, 1], clamp);
    return (
      <g>
        <rect width={W} height={H} fill="#7A1C16" />
        {Array.from({ length: 7 }).map((_, r) => Array.from({ length: 5 }).map((_, c) => <g key={`${r}${c}`} transform={`translate(${c * 260 + (r % 2) * 130} ${r * 280 + 60})`} opacity={0.35}><circle r={62} fill="none" stroke={GOLD} strokeWidth={6} /><path d="M-34 -22 h68 M-34 0 h68 M-34 22 h68 M0 -44 v88" stroke={GOLD} strokeWidth={6} /></g>))}
        <path d="M0 1180 L1080 1120 L1080 1920 L0 1920Z" fill="#B8322A" stroke={LINE} strokeWidth={6} /><path d="M0 1216 L1080 1156" stroke={GOLD} strokeWidth={12} />
        {/* ly pha lê của ông Đạt: bàn tay áo vest đẩy vào, không ai nhận */}
        <g transform={`translate(${-60 + gat * -70} 0)`}>
          <path d="M-60 1060 L250 900 L330 1000 L0 1260Z" fill="#26324E" stroke={LINE} strokeWidth={7} /><path d="M238 908 L324 1000" stroke="#FFF" strokeWidth={22} />
          <path d="M250 900 Q330 820 400 850 Q430 880 410 930 Q380 990 330 1000Z" fill="#E4B08C" stroke={LINE} strokeWidth={6} /><rect x={296} y={868} width={26} height={22} fill={GOLD} stroke={LINE} strokeWidth={3} />
          <path d="M340 560 L470 560 Q476 720 420 750 L420 900 L470 930 L340 930 L392 900 L392 750 Q334 720 340 560Z" fill="#E8F4F8" opacity={0.85} stroke={LINE} strokeWidth={5} /><path d="M346 640 L465 640 Q458 722 406 736 Q354 722 346 640Z" fill="#D8842A" /><path d="M358 580 q-4 70 14 120" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
        {/* bát ăn cơm rót đầy, tay áo the đen */}
        <path d="M1140 560 L860 780 L900 1000 L1140 1080Z" fill="#1B1A22" stroke={LINE} strokeWidth={7} /><path d="M862 782 L902 1000" stroke="#F6F4EC" strokeWidth={22} />
        <path d="M560 780 L880 780 Q864 1010 776 1040 L664 1040 Q576 1010 560 780Z" fill="#E6DCC6" stroke={LINE} strokeWidth={8} />
        <path d="M580 880 q40 -30 80 0 t80 0 t80 0" stroke="#3A62A0" strokeWidth={10} fill="none" /><path d="M612 950 q36 -24 72 0 t72 0" stroke="#3A62A0" strokeWidth={8} fill="none" />
        <ellipse cx={720} cy={780} rx={160} ry={34} fill="#CFC4AC" stroke={LINE} strokeWidth={7} /><ellipse cx={720} cy={794 - nuoc * 12} rx={60 + nuoc * 84} ry={10 + nuoc * 16} fill="#F0F6F4" opacity={0.95} />
        <path d="M880 830 Q830 800 800 850 Q806 880 860 884 Q806 890 804 924 Q814 954 872 944 Q826 960 840 990 Q870 1010 906 990Z" fill="#F1D9BE" stroke={LINE} strokeWidth={6} />
        {f > 54 && f < 132 && <path d={`M724 380 Q${730 + Math.sin(f / 3) * 4} 600 722 786`} stroke="#EEF8F8" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.9} />}
        <path d="M1140 60 L880 180 L850 330 L1140 330Z" fill="#1B1A22" stroke={LINE} strokeWidth={7} /><path d="M884 176 L852 330" stroke="#F6F4EC" strokeWidth={20} />
        <g transform="translate(724 360) rotate(52)"><path d="M-52 -190 L52 -190 Q96 -90 30 -20 L26 20 L-26 20 L-30 -20 Q-96 -90 -52 -190Z" fill="#8A4A24" stroke={LINE} strokeWidth={7} /><rect x={-30} y={-140} width={60} height={64} fill={DO} stroke={LINE} strokeWidth={4} /></g>
        {toiVien(0.5)}
      </g>
    );
  }

  if (has("trungNon")) {
    const mo = interpolate(f, [24, 60], [0, 1], clamp);
    return (
      <g>
        <rect width={W} height={H} fill="#2A2E40" />{Array.from({ length: 8 }).map((_, r) => Array.from({ length: 5 }).map((_, c) => <path key={`${r}${c}`} d={`M${c * 270 - (r % 2) * 130} ${r * 250} h250 v230 h-250Z`} fill="none" stroke="#1C2030" strokeWidth={9} />))}
        {/* bao lì xì rơi quanh */}
        {[[120, 330, 20], [960, 420, -30], [90, 1280, -16], [980, 1330, 24]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-60} y={-88} width={120} height={176} rx={10} fill="#D42A22" stroke={LINE} strokeWidth={6} /><circle r={30} fill={GOLD} stroke={LINE} strokeWidth={4} /></g>)}
        {/* nón lật ngửa, nhìn từ trên */}
        <ellipse cx={540} cy={860} rx={490} ry={440} fill="#000" opacity={0.35} />
        <circle cx={540} cy={820} r={460} fill="#D8BE84" stroke={LINE} strokeWidth={9} />
        {[400, 336, 272, 208, 146].map((r) => <circle key={r} cx={540} cy={820} r={r} fill="none" stroke="#A88A50" strokeWidth={7} />)}
        {Array.from({ length: 32 }).map((_, i) => { const a = (i / 32) * Math.PI * 2; return <line key={i} x1={540 + Math.cos(a) * 60} y1={820 + Math.sin(a) * 60} x2={540 + Math.cos(a) * 452} y2={820 + Math.sin(a) * 452} stroke="#BFA368" strokeWidth={5} />; })}
        <circle cx={540} cy={820} r={190} fill="#A88A50" opacity={0.35} />
        <path d="M120 640 Q60 1000 200 1180" stroke="#B84A6A" strokeWidth={26} fill="none" strokeLinecap="round" />
        <ellipse cx={540} cy={830} rx={340} ry={260} fill="#FFE8A8" opacity={0.42 * mo} style={{ filter: "blur(40px)" }} />
        {mo < 0.5 ? <MauGiay x={540} y={840} s={2} /> : <g opacity={(mo - 0.5) * 2}><MauGiay x={540} y={830} s={1.12} mo /><Trung x={505} y={800} s={1.75} rot={-14} /><HoiAm x={505} y={690} h={330} w={64} op={0.75} n={4} /></g>}
        {toiVien(0.55)}
      </g>
    );
  }

  if (has("giayDinh")) {
    const k = interpolate(f, [10, 40], [0, 1], clamp);
    const giay = (x: number, y: number, s: number, i: number) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <ellipse cx={30} cy={10} rx={190 * k} ry={50 * k} fill="#8E8B84" stroke="#6A6862" strokeWidth={6} /><ellipse cx={30} cy={6} rx={140 * k} ry={34 * k} fill="#A5A29A" />
        <g transform={`rotate(${Math.sin(f / 3 + i * 2) * 2 * k} 0 0)`}>
          <path d="M-74 -420 L60 -420 L54 -80 L-60 -80Z" fill="#26304A" stroke={LINE} strokeWidth={7} /><path d="M10 -420 L16 -80" stroke="#141C30" strokeWidth={6} />
          <path d="M-70 -90 L60 -90 Q80 -50 150 -36 Q190 -24 186 8 L-76 8Z" fill="#17161C" stroke={LINE} strokeWidth={7} /><path d="M60 -70 l44 24 M36 -58 l44 24" stroke="#5A5864" strokeWidth={7} /><path d="M-60 -66 q50 -10 90 0" stroke="#5A5864" strokeWidth={6} fill="none" />
        </g>
        {/* vữa trào lên mũi giày, kéo sợi */}
        <path d={`M-96 14 Q-60 ${-30 * k} -20 ${2} Q30 ${-34 * k} 80 0 Q130 ${-26 * k} 206 12 Q120 44 30 42 Q-60 42 -96 14Z`} fill="#98958D" stroke="#6A6862" strokeWidth={5} />
        {k > 0.6 && [-50, 40, 130].map((d) => <path key={d} d={`M${d} 6 q${Math.sin(f / 5 + d) * 8} -26 4 -${50 + Math.abs(d) * 0.1}`} stroke="#A8A59C" strokeWidth={10} fill="none" strokeLinecap="round" />)}
      </g>
    );
    return (
      <g>
        <defs><linearGradient id={g("n")} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#D8A868" /><stop offset="100%" stopColor="#7A5230" /></linearGradient></defs>
        <rect width={W} height={520} fill="#B98E54" /><rect y={480} width={W} height={40} fill="#8A6234" stroke={LINE} strokeWidth={5} />
        <rect y={520} width={W} height={1400} fill={`url(#${g("n")})`} />
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <line key={i} x1={540 + i * 130} y1={520} x2={540 + i * 420} y2={H} stroke="#8A6234" strokeWidth={5} opacity={0.6} />)}{[620, 780, 1020, 1380].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#8A6234" strokeWidth={5} opacity={0.6} />)}
        {[[180, 760, 0.8], [420, 800, 0.82], [760, 750, 0.78], [980, 800, 0.82]].map(([x, y, s], i) => giay(x, y, s, i))}
        {[[220, 1230, 1.3], [700, 1280, 1.34]].map(([x, y, s], i) => giay(x, y, s, i + 4))}
        {toiVien(0.45)}
      </g>
    );
  }

  if (has("chanCot")) {
    return (
      <g>
        <defs><linearGradient id={g("c")} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#9A8E7C" /><stop offset="34%" stopColor="#F4EEE2" /><stop offset="100%" stopColor="#83786A" /></linearGradient><linearGradient id={g("s")} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C99A5C" /><stop offset="100%" stopColor="#4A2E18" /></linearGradient></defs>
        <rect width={W} height={860} fill="#A87E48" />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 146 - 20} y={40} width={120} height={740} fill="none" stroke="#8A6234" strokeWidth={6} />)}
        <rect y={860} width={W} height={1060} fill={`url(#${g("s")})`} />
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <line key={i} x1={540 + i * 150} y1={860} x2={540 + i * 400} y2={H} stroke="#7A5230" strokeWidth={5} opacity={0.6} />)}{[940, 1090, 1330, 1680].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#7A5230" strokeWidth={5} opacity={0.6} />)}
        <rect x={270} width={540} height={1040} fill={`url(#${g("c")})`} stroke={LINE} strokeWidth={8} />
        {/* mép phướn đỏ, tua vàng */}
        <path d={`M300 0 L780 0 L${780 + Math.sin(f / 20) * 6} 560 L${540 + Math.sin(f / 20) * 6} 640 L${300 + Math.sin(f / 20) * 6} 560Z`} fill="#A81C18" stroke={LINE} strokeWidth={7} /><path d={`M322 0 V548 L540 616 L758 548 V0`} fill="none" stroke={GOLD} strokeWidth={8} />
        <T x={540} y={330} s={190} w={900} c="#F2C552">CHÍN</T>
        <T x={540} y={430} s={40} w={800} c="#F0CE78" len={400}>phương tài lộc đổ về ta</T>
        {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${304 + i * 47} ${564 + (i < 6 ? i : 10 - i) * 15} v54`} stroke={GOLD} strokeWidth={9} strokeLinecap="round" />)}
        <rect x={232} y={960} width={616} height={120} fill={GOLD_D} stroke={LINE} strokeWidth={8} /><rect x={232} y={976} width={616} height={20} fill={GOLD} />
        {/* bóng ba trăm người đổ về chân cột */}
        {Array.from({ length: 9 }).map((_, i) => { const x = 60 + i * 120; return <g key={i} opacity={0.3} style={{ filter: "blur(9px)" }}><path d={`M${x - 90} 1920 Q${x - 70} 1560 ${x + (540 - x) * 0.25} 1440 Q${x + 80} 1560 ${x + 100} 1920Z`} fill="#140A06" /><ellipse cx={x + (540 - x) * 0.3} cy={1400} rx={46} ry={62} fill="#140A06" /></g>; })}
        <ellipse cx={540} cy={1120} rx={400} ry={70} fill="#FFE8B0" opacity={0.34 + Math.sin(f / 16) * 0.06} style={{ filter: "blur(20px)" }} />
        {toiVien(0.7)}
      </g>
    );
  }

  if (has("ongGan")) {
    return (
      <g>
        <defs><linearGradient id={g("t")} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A2A44" /><stop offset="100%" stopColor="#3AA8B0" /></linearGradient></defs>
        <rect width={W} height={H} fill={`url(#${g("t")})`} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-80 + ((f * 0.6 + i * 260) % 1300) - 200} ${300 + i * 210} q90 -70 180 -10 q90 -50 170 20 q-160 50 -350 -10Z`} fill="#BFEFF0" opacity={0.28} />)}
        <Song y={560} v={`${variant}a`} />
        <OngHoangChin x={540} y={2270} s={1.45} pose="but" />
        <Song y={1560} v={`${variant}b`} />
      </g>
    );
  }

  if (has("votMu")) {
    const t = interpolate(f, [10, 80], [0, 1], clamp);
    const y = 1080 - t * 330;
    return (
      <g>
        <defs><linearGradient id={g("t")} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A2438" /><stop offset="100%" stopColor="#1C6A80" /></linearGradient></defs>
        <rect width={W} height={H} fill={`url(#${g("t")})`} />
        <Song y={520} v={`${variant}a`} />
        <ellipse cx={540} cy={y - 60} rx={430} ry={330} fill="#FFF2B8" opacity={0.45} style={{ filter: "blur(50px)" }} />
        {/* hai tay áo the đen nâng mũ */}
        {[1, -1].map((d) => <g key={d} transform={`translate(540 ${y}) scale(${d} 1)`}>
          <path d="M240 90 L700 -120 L760 330 L330 260Z" fill="#1B1A22" stroke={LINE} strokeWidth={8} /><path d="M246 92 L330 256" stroke="#F6F4EC" strokeWidth={26} />
          <path d="M260 80 Q170 30 60 70 Q20 90 50 116 Q10 130 40 160 Q60 200 160 206 Q240 230 324 230Z" fill="#F1D9BE" stroke={LINE} strokeWidth={7} /><path d="M50 116 q70 -10 130 6 M40 160 q70 -4 130 8" stroke={LINE} strokeWidth={5} fill="none" />
        </g>)}
        <MuVang x={540} y={y + 40} s={2.9} sao />
        {/* nước chảy thành tia sáng */}
        {Array.from({ length: 11 }).map((_, i) => { const r = ((f * 1.6 + i * 23) % 60) / 60; const x = 270 + i * 54; return <g key={i}><line x1={x} y1={y + 70} x2={x} y2={y + 190 + (i % 3) * 90} stroke="#E6FFFF" strokeWidth={7} opacity={0.55} strokeLinecap="round" /><circle cx={x} cy={y + 90 + r * 420} r={9} fill="#FFFFFF" opacity={1 - r} /></g>; })}
        <Song y={1340} v={`${variant}b`} />
      </g>
    );
  }

  if (has("cotDung") || has("trongCot")) {
    /* trong cột: bát rượu rót xuống chân cột, người ngồi đứng dậy */
    const l = has("rot") || has("trongCot") ? 0 : interpolate(f, [8, 80], [0, 1], clamp);
    const cui = has("trongCot") ? interpolate(f, [6, 50], [0.35, 1], clamp) : 1;
    return (
      <g>
        <defs><linearGradient id={g("c")} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#B86A18" /><stop offset="50%" stopColor="#FFF6D0" /><stop offset="100%" stopColor="#B86A18" /></linearGradient></defs>
        <rect width={W} height={H} fill="#0C0C16" />{!has("trongCot") && <Song y={300} v={variant} />}
        <ellipse cx={540} cy={760} rx={560} ry={900} fill="#FFC860" opacity={0.4} style={{ filter: "blur(70px)", mixBlendMode: "screen" }} />
        <rect x={210} width={660} height={1380} fill={`url(#${g("c")})`} stroke={LINE} strokeWidth={9} /><rect x={170} y={1300} width={740} height={110} fill={GOLD_D} stroke={LINE} strokeWidth={8} />
        {l < 1 && <NguoiNgoi x={350} y={1290} s={2} c="#4A2608" op={(1 - l) * 0.85} ngang={cui} net="#FFE9B0" />}
        {l > 0 && <NguoiDung x={540} y={1296} s={1.72} c="#4A2608" op={l * 0.8} />}
        {l > 0.3 && Array.from({ length: 14 }).map((_, i) => { const r = ((f + i * 11) % 70) / 70; return <circle key={i} cx={270 + i * 42} cy={1240 - r * 1000} r={7 + (i % 3) * 3} fill="#FFFBE0" opacity={(1 - r) * l} />; })}
        {!has("trongCot") && <g>
        {/* bát rượu nghiêng từ góc phải */}
        <path d="M1140 980 L900 1040 L930 1180 L1140 1230Z" fill="#1B1A22" stroke={LINE} strokeWidth={7} /><g transform="translate(850 1080) rotate(-62)"><path d="M-120 -40 L120 -40 Q100 80 0 86 Q-100 80 -120 -40Z" fill="#E6DCC6" stroke={LINE} strokeWidth={7} /><path d="M-90 0 q45 -24 90 0 t90 0" stroke="#3A62A0" strokeWidth={8} fill="none" /></g>
        <path d={`M792 1190 Q${770 + Math.sin(f / 4) * 4} 1320 764 1470`} stroke="#F0FFFF" strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={740} cy={1480} rx={190} ry={34} fill="#CFF4F4" opacity={0.7} />
        </g>}
        <rect y={1410} width={W} height={510} fill="#1A1420" opacity={0.5} />
      </g>
    );
  }

  if (has("valiKhong")) {
    const lat = interpolate(f, [360, 386], [0, 1], clamp);
    return (
      <g>
        {go("#B49A78", "#8A6E4C", "#6E5638")}
        {/* va li tiền */}
        <path d="M110 560 L970 560 L930 250 L150 250Z" fill="#3A3A44" stroke={LINE} strokeWidth={8} /><path d="M160 530 L920 530 L890 290 L190 290Z" fill="#5E4A6A" />
        <path d="M80 570 L1000 570 L1040 1150 L40 1150Z" fill="#2C2C36" stroke={LINE} strokeWidth={9} /><path d="M120 610 L960 610 L990 1110 L90 1110Z" fill="#4A3A56" />
        {Array.from({ length: 12 }).map((_, i) => { const c = i % 4, r = Math.floor(i / 4); const x = 220 + c * 212 + (c - 1.5) * r * 5, y = 690 + r * 160; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-96} y={-62} width={192} height={130} fill="#3A7A98" stroke={LINE} strokeWidth={5} /><rect x={-96} y={-62} width={192} height={108} fill="#7ABCD0" stroke={LINE} strokeWidth={4} /><circle cx={0} cy={-8} r={30} fill="#BFE4EC" stroke="#3A7A98" strokeWidth={4} /><rect x={-22} y={-62} width={44} height={130} fill="#F4F0E0" stroke={LINE} strokeWidth={3} /></g>; })}
        {/* tờ giấy nợ lật mặt sau */}
        <g transform={`translate(540 860) rotate(-5) scale(${lat < 0.5 ? 1 - lat * 2 : (lat - 0.5) * 2} 1)`}>
          <rect x={-330} y={-300} width={660} height={640} fill="#000" opacity={0.3} transform="translate(14 18)" /><rect x={-330} y={-300} width={660} height={640} fill="#FBF7EA" stroke={LINE} strokeWidth={7} />
          {lat < 0.5 ? <g><T x={0} y={-170} s={60} w={900}>GIẤY NHẬN NỢ</T><T x={0} y={10} s={84} w={900} c="#B3201C">80.000.000 đ</T>{[90, 150, 210].map((y) => <path key={y} d={`M-250 ${y} H250`} stroke="#AAA" strokeWidth={8} />)}</g>
            : <g><path d="M-330 20 H330 M0 -300 V340" stroke="#E0D8C0" strokeWidth={6} /><T x={0} y={74} s={164} w={800} c="#1E3A8A">Không.</T></g>}
        </g>
        {toiVien()}
      </g>
    );
  }

  if (has("banTho")) {
    const t = interpolate(f, [20, 80], [0, 1], clamp);
    return (
      <g>
        <rect width={W} height={H} fill="#8ABAB4" />{Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 120} y1={0} x2={i * 120} y2={1150} stroke="#78A8A2" strokeWidth={6} />)}
        <Phuon x={120} y={-60} w={300} h={1010} tho v={variant} />
        <Glow x={640} y={560} r={640} k={0.7} />
        <AnhLam x={650} y={620} s={2.1} />
        <rect y={1110} width={W} height={60} fill="#A05A2A" stroke={LINE} strokeWidth={7} /><rect y={1170} width={W} height={750} fill="#6E3A1A" /><path d="M60 1230 H1020 M60 1400 H1020" stroke="#8A4E26" strokeWidth={10} />
        <MuVang x={930} y={1096} s={1.15} sao />
        {/* bát hương */}
        <path d="M300 900 L470 900 L450 1106 L320 1106Z" fill="#3F6FA6" stroke={LINE} strokeWidth={7} /><path d="M316 980 q36 -26 70 0 t70 0" stroke="#DCE8F4" strokeWidth={8} fill="none" /><ellipse cx={385} cy={900} rx={86} ry={18} fill="#C8B894" stroke={LINE} strokeWidth={5} />
        {[350, 385, 420].map((x, i) => <g key={x}><line x1={x} y1={896} x2={x + (i - 1) * 14} y2={650} stroke="#8A2A20" strokeWidth={8} /><circle cx={x + (i - 1) * 14} cy={648} r={9} fill="#FF9A3A" /><path d={`M${x + (i - 1) * 14} 636 q${30 + Math.sin(f / 18 + i) * 22} -90 -10 -190 q-30 -80 20 -170`} stroke="#F8FCF8" strokeWidth={15} fill="none" opacity={0.4} style={{ filter: "blur(8px)" }} /></g>)}
        {/* đĩa, trứng, tay bé đặt */}
        <ellipse cx={650} cy={1096} rx={150} ry={34} fill="#F8F8F4" stroke={LINE} strokeWidth={7} /><ellipse cx={650} cy={1088} rx={108} ry={20} fill="#E0E6EA" />
        <Trung x={650} y={1042 - (1 - t) * 70} s={1.05} />
        <g transform={`translate(${t * 46} ${-(1 - t) * 70 + t * 34})`}><path d="M1120 1330 L800 1150 Q740 1120 712 1070 Q700 1040 724 1030 Q752 1030 776 1066 Q752 1000 776 990 Q806 990 830 1050 Q900 1080 940 1110 L1120 1190Z" fill="#E4B48C" stroke={LINE} strokeWidth={7} /><path d="M1140 1340 L930 1226 L990 1098 L1140 1170Z" fill="#F4F6FA" stroke={LINE} strokeWidth={7} /></g>
        {toiVien(0.4)}
      </g>
    );
  }

  /* capSach: cặp sách mở buổi sáng, giữa vở tập viết có gói giấy xi măng, quả trứng */
  return (
    <g>
      <rect width={W} height={H} fill="#D8C49A" />{[300, 640, 980, 1320, 1660].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#C0A878" strokeWidth={7} />)}{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${i * 60} 0 V1920`} stroke="#CDB88A" strokeWidth={4} />)}
      <path d="M0 0 L540 0 L1080 1400 L640 1920 L0 1500Z" fill="#FFF8D8" opacity={0.4} />
      {/* cặp */}
      <path d="M130 520 Q140 330 540 320 Q940 330 950 520 L980 640 L100 640Z" fill="#C83A5A" stroke={LINE} strokeWidth={9} /><path d="M190 530 Q210 390 540 384 Q870 390 890 530" fill="none" stroke="#F08AA0" strokeWidth={12} strokeDasharray="30 16" />
      <SaoGiay x={540} y={500} r={62} />
      <path d="M90 640 L990 640 L1030 1340 Q540 1420 50 1340Z" fill="#A82A48" stroke={LINE} strokeWidth={9} />
      <path d="M140 680 L940 680 L970 1270 Q540 1330 110 1270Z" fill="#5A1428" />
      {/* sách vở */}
      {[[200, "#3A7AC0"], [300, "#E8A030"], [760, "#4A9A5A"], [860, "#7A5AB0"]].map(([x, c], i) => <rect key={i} x={x as number} y={620 + (i % 2) * 30} width={92} height={560} rx={8} fill={c as string} stroke={LINE} strokeWidth={6} transform={`rotate(${i < 2 ? -5 : 5} ${x} 900)`} />)}
      <g transform="rotate(-2 540 900)"><path d="M250 720 Q400 690 540 730 Q680 690 830 720 L850 1230 Q690 1200 540 1240 Q390 1200 230 1230Z" fill="#FFFEF6" stroke={LINE} strokeWidth={7} /><path d="M540 730 V1240" stroke="#B8B0A0" strokeWidth={6} />
        {[800, 870, 1130, 1190].map((y) => <path key={y} d={`M270 ${y} Q400 ${y - 20} 520 ${y + 8} M560 ${y + 8} Q690 ${y - 20} 810 ${y}`} stroke="#A8C4E8" strokeWidth={5} fill="none" />)}
        <T x={400} y={800} s={58} w={600} c="#3A2A7A">bố bố bố</T><T x={690} y={800} s={58} w={600} c="#3A2A7A">cột cột</T></g>
      <ellipse cx={540} cy={1000} rx={330} ry={210} fill="#FFEFA8" opacity={0.55 + Math.sin(f / 14) * 0.08} style={{ filter: "blur(34px)" }} />
      <MauGiay x={540} y={1010} s={0.92} mo /><Trung x={510} y={985} s={1.5} rot={-12} /><HoiAm x={510} y={890} h={260} w={54} op={0.7} />
      {toiVien(0.35)}
    </g>
  );
};

export const HOANG_CHIN_BACKGROUNDS: Record<string, { label: string; variants?: Record<string, string>; render: (v?: string) => React.ReactNode }> = {
  hoangChinSanh: {
    label: "(Ông Hoàng Chín) Sảnh khách sạn mới: cửa kính ra cổng bên trái, thang máy phải, CỘT SỐ CHÍN ở giữa, hai đèn chùm (đứng trên sập trước cột y≈1470 size 560; dưới nền hai bên y≈1640; khách ngồi vẽ sẵn mép dưới). Ghép nhiều biến thể, vd 'le tho tay nem'",
    variants: { doDang: "còn dở dang, bê tông trần, cột đánh số 7 8 9", ban: "bàn kế toán (cùng doDang)", da: "ốp đá xong, ban ngày, vắng", am: "vệt ẩm bàn tay trên cột (cùng da)", treo: "phướn đỏ trơn phủ cột", le: "đêm khai trương: băng rôn, lễ, sập hầu", tho: "phướn có bốn câu thơ", ngoi: "khách ngồi kín, quay lưng", tay: "khách giơ tay xin lộc", vo: "khách đứng vỗ tay", nem: "lộc bay qua đầu khách ra cửa kính", vao: "cửa kính mở", toi: "tắt hết đèn", sang: "cột sáng từ trong, người ngồi bó gối", ngang: "người ấy từ từ ngẩng đầu", ngang1: "đã ngẩng đầu", dung1: "đã đứng", khong: "cột sáng nhưng trống, quầng sáng bên phải (anh Lâm đã ra ngoài)", dung: "người ấy đứng dậy", song: "sóng biển dâng sau cột", ong: "Ông Hoàng Chín đứng trên sóng", dang: "sóng từ từ dâng lên", hien: "Ông từ từ hiện ra", mu: "Ông nâng mũ vàng", chi: "Ông chỉ tay", so0: "bảng thang máy số 0", tan: "rạng sáng, đèn tắt", trong: "đã gỡ cột chín, dây chắn" },
    render: (v) => <Sanh variant={v} />,
  },
  hoangChinToa: { label: "(Ông Hoàng Chín) Tòa khách sạn mười hai tầng bên biển (đứng trên kè y≈1780)", variants: { hoangHon: "hoàng hôn, đèn lên, băng khai trương", sang: "sáng sớm, thiếu một cột mà vẫn đứng" }, render: (v) => <Toa variant={v} /> },
  hoangChinCong: { label: "(Ông Hoàng Chín) Vỉa hè trước cổng khách sạn: trụ cổng, rổ trứng, nón lật ngửa (chị bán trứng ngồi hoặc đứng y≈1700)", variants: { sang: "sáng sớm, nhà còn giàn giáo", dem: "đêm khai trương", loc: "lộc đỏ bay tới", roi: "gói nhỏ rơi vào nón" }, render: (v) => <Cong variant={v} /> },
  hoangChinCongTruong: { label: "(Ông Hoàng Chín) Công trường đêm, ca đổ cột số 9: cốp pha, sắt chờ, cẩu tháp, đèn pha, không có người", render: (v) => <CongTruong variant={v} /> },
  hoangChinBep: { label: "(Ông Hoàng Chín) Bếp ăn công trường: cơm hộp xếp bàn dài, nồi bốc hơi, mũ vàng treo vách, bảng 27 suất (người đứng sau bàn x≈0.76 y≈1560 size 600)", render: () => <Bep /> },
  hoangChinThang: { label: "(Ông Hoàng Chín) Thang máy nhìn thẳng, bảng số đỏ (đứng y≈1760)", variants: { dem: "hai giờ sáng, số nhảy 2, 1, 0", mo: "cửa mở, bên trong là móng nhà", khep: "đang khép lại", ra: "cửa mở, bụi xi măng tràn ra" }, render: (v) => <ThangMay variant={v} /> },
  hoangChinKe: { label: "(Ông Hoàng Chín) Kè biển đêm, lan can, cột đèn (đứng x≈0.3 y≈1700 size 660)", variants: { nem: "mũ vàng bay ra, rơi xuống nước" }, render: (v) => <Ke variant={v} /> },
  hoangChinDuong: { label: "(Ông Hoàng Chín) Đường ven biển bình minh: hai hàng thợ đội mũ vàng đi sau, dân xóm cúi đầu (người đi đầu x≈0.4 y≈1800 size 640)", render: () => <Duong /> },
  hoangChinNha: { label: "(Ông Hoàng Chín) Gian nhà xóm chài của chị Duyên, cửa sổ ra biển (đứng y≈1740)", variants: { cu: "buổi tối ngày trước, mâm cơm, bóng đèn vàng", goi: "(cùng cu) gói giấy xi măng bọc quả trứng trên mâm", phuon: "ban ngày: phướn thơ treo vách, ban thờ có ảnh và mũ vàng" }, render: (v) => <Nha variant={v} /> },
  hoangChinPhuon: { label: "(Ông Hoàng Chín) Cận trọn tấm phướn đỏ bốn câu thơ (DƯỚI CHÂN CỘT CHÍN)", variants: { viet: "bút lông đang viết", du: "trọn bài", c1: "chữ DƯỚI sáng", c2: "chữ CHÂN sáng", c3: "chữ CỘT sáng", c4: "chữ CHÍN sáng, đủ bốn chữ" }, render: (v) => <PhuonTo variant={v} /> },
  hoangChinCan: {
    label: "(Ông Hoàng Chín) Cận cảnh vật chứng (vật chính y 300–1300, phụ đề đặt thấp)",
    variants: { giayNo: "giấy nhận nợ 80 triệu, tay đang ký", tranhVe: "tranh bút sáp bố đội mũ có sao", vetAm: "vệt ẩm loang thành hình người bó gối", guong: "gương mờ hơi thở hình người ngồi", hopCom: "suất cơm thứ 28, còn mỗi quả trứng", muTreo: "lia hàng mũ tới cái thứ 28 có sao", batRuou: "ly pha lê bị bỏ, bát sành rót rượu", trungNon: "gói giấy xi măng trong nón mở ra quả trứng nóng", giayDinh: "giày bảo vệ dính vào nền đá như vữa ướt", chanCot: "chân cột chín, mép phướn", ongGan: "cận mặt Ông trên sóng", votMu: "Ông vớt mũ vàng từ sóng", cotDung: "bóng người trong cột đứng dậy, bát rượu rót", rot: "(cùng cotDung) còn ngồi, rượu đang rót", trongCot: "người ngồi bó gối trong cột sáng ngẩng đầu", valiKhong: "va li tiền, giấy nợ lật mặt sau chữ Không", banTho: "ban thờ, tay bé đặt quả trứng", capSach: "cặp sách, quả trứng gói giấy xi măng" },
    render: (v) => <Can variant={v} />,
  },
};
