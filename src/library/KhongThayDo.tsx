import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import NHIP from "./khongThayNhip.json";

/* Đồ dùng chung của tập "Không có thầy nào cả" (15/12/2026): chân dung ông Cửu, khung ảnh, điện thoại, bong bóng tin, bàn phím, bàn tay.
 * File này không import Character.tsx (Character dùng lại AnhOmCuu cho nhân vật ôm khung ảnh).
 * Quy ước màu: tin của ba đứa = xanh lạnh · tin ông Cửu tự gõ = ngà ấm, có quầng sáng. */

export const VIEN = "#2B2233";
export const PHONG = "Be Vietnam Pro, sans-serif";
export const NGA = "#F6E7BE";
export const XANH = "#1F8F93";
const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const di = (f: number, a: number, b: number, x = 0, y = 1) => interpolate(f, [a, Math.max(a + 1, b)], [x, y], kep);
/** mốc khung hình của từng cảnh, scripts/build-khong-co-thay-nao.py ghi theo tiếng đọc; chưa có thì dùng mặc định */
export const nhip = (k: string, macDinh: number[]): number[] => (NHIP as Record<string, number[]>)[k] ?? macDinh;
export const useMa = () => React.useId().replace(/[^a-zA-Z0-9]/g, "");

export const Chu: React.FC<{ x: number; y: number; s?: number; w?: number; c?: string; giua?: boolean; phai?: boolean; children: React.ReactNode; o?: number }> = ({ x, y, s = 44, w = 700, c = "#F2F4F2", giua, phai, children, o = 1 }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} opacity={o} fontFamily={PHONG} textAnchor={giua ? "middle" : phai ? "end" : "start"}>{children}</text>
);

/* ---------- CHÂN DUNG ---------- khung −100..100 × −125..125, ảnh đen trắng cũ */
export const AnhCuu: React.FC<{ nhin?: number; am?: number }> = ({ nhin = 0, am = 0 }) => {
  const id = useMa();
  const mx = nhin * 6.4;
  return (
    <g>
      <defs>
        <radialGradient id={`nen${id}`} cx="50%" cy="38%" r="75%">
          <stop offset="0%" stopColor={am ? "#DCCFAE" : "#C9C7BF"} />
          <stop offset="60%" stopColor={am ? "#A89672" : "#96948C"} />
          <stop offset="100%" stopColor={am ? "#5E4E36" : "#55534F"} />
        </radialGradient>
        <linearGradient id={`da${id}`} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor={am ? "#F1E2C4" : "#E6E3DB"} />
          <stop offset="62%" stopColor={am ? "#DDC9A2" : "#CFCBC1"} />
          <stop offset="100%" stopColor={am ? "#A88F68" : "#98948A"} />
        </linearGradient>
      </defs>
      <rect x={-100} y={-125} width={200} height={250} fill={`url(#nen${id})`} />
      {/* vai, áo the, cổ áo trắng */}
      <path d="M-100 125 L-96 92 Q-82 66 -30 56 L30 56 Q82 66 96 92 L100 125Z" fill="#35343A" stroke={VIEN} strokeWidth={2.5} />
      <path d="M-26 56 L0 92 L26 56 L18 48 L-18 48Z" fill="#E9E6DD" stroke={VIEN} strokeWidth={2} />
      <path d="M0 92 L-4 125 M-30 58 Q-22 84 0 94 M30 58 Q22 84 0 94" stroke="#17161B" strokeWidth={2.4} fill="none" />
      <circle cx={24} cy={88} r={2.6} fill="#8F8C86" /><circle cx={36} cy={104} r={2.6} fill="#8F8C86" />
      {/* cổ */}
      <path d="M-18 30 L-18 54 Q0 66 18 54 L18 30Z" fill="#A9A59B" stroke={VIEN} strokeWidth={2} />
      {/* tai */}
      {[-1, 1].map((k) => <path key={k} d={`M${k * 45} -26 Q${k * 60} -30 ${k * 57} -8 Q${k * 54} 8 ${k * 43} 4Z`} fill={k < 0 ? "#DAD6CC" : "#A5A197"} stroke={VIEN} strokeWidth={2.2} />)}
      {/* mặt */}
      <path d="M-46 -44 Q-50 -6 -40 16 Q-26 44 0 46 Q26 44 40 16 Q50 -6 46 -44 Q30 -70 0 -70 Q-30 -70 -46 -44Z" fill={`url(#da${id})`} stroke={VIEN} strokeWidth={2.8} />
      {/* gò má, rãnh má */}
      <path d="M-34 8 Q-26 18 -24 28 M34 8 Q26 18 24 28 M-15 6 Q-21 14 -19 22 M15 6 Q21 14 19 22" stroke="#807C73" strokeWidth={1.9} fill="none" strokeLinecap="round" />
      {/* tóc mai bạc */}
      <path d="M-46 -48 Q-51 -30 -45 -16 L-39 -40Z M46 -48 Q51 -30 45 -16 L39 -40Z" fill="#F1EFE9" stroke={VIEN} strokeWidth={1.6} />
      {/* khăn đóng nhiều nếp */}
      <path d="M-52 -46 Q-58 -96 0 -101 Q58 -96 52 -46 Q0 -72 -52 -46Z" fill="#2A282E" stroke={VIEN} strokeWidth={2.8} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-51 + i * 2} ${-54 - i * 9} Q0 ${-80 - i * 6} ${51 - i * 2} ${-54 - i * 9}`} stroke="#5B5862" strokeWidth={2.2} fill="none" />)}
      <path d="M-11 -98 L0 -72 L11 -98" stroke="#5B5862" strokeWidth={2.2} fill="none" />
      {/* nếp trán */}
      <path d="M-24 -46 Q0 -52 24 -46 M-20 -38 Q0 -43 20 -38" stroke="#8E8A81" strokeWidth={1.7} fill="none" />
      {/* lông mày bạc xuôi hiền */}
      {[-1, 1].map((k) => <path key={k} d={`M${k * 8} -28 Q${k * 20} -38 ${k * 36} -24 Q${k * 22} -31 ${k * 8} -25Z`} fill="#F4F2EC" stroke="#6A675F" strokeWidth={1.3} />)}
      {/* mắt: lòng trắng, con ngươi trượt theo hướng nhìn, mí sụp hiền */}
      {[-1, 1].map((k) => (
        <g key={k}>
          <clipPath id={`m${k + 1}${id}`}><path d={`M${k * 21 - 13} -13 Q${k * 21} -24 ${k * 21 + 13} -13 Q${k * 21} -5 ${k * 21 - 13} -13Z`} /></clipPath>
          <path d={`M${k * 21 - 13} -13 Q${k * 21} -24 ${k * 21 + 13} -13 Q${k * 21} -5 ${k * 21 - 13} -13Z`} fill="#F6F4EE" />
          <g clipPath={`url(#m${k + 1}${id})`}>
            <circle cx={k * 21 + mx} cy={-14} r={6.4} fill="#3A3636" />
            <circle cx={k * 21 + mx} cy={-14} r={3} fill="#0F0D10" />
            <circle cx={k * 21 + mx + 2} cy={-16.4} r={1.5} fill="#FFFFFF" />
          </g>
          <path d={`M${k * 21 - 14} -12 Q${k * 21} -25 ${k * 21 + 14} -12`} stroke={VIEN} strokeWidth={2.7} fill="none" strokeLinecap="round" />
          <path d={`M${k * 21 - 11} -10 Q${k * 21} -3 ${k * 21 + 11} -10`} stroke="#7C786F" strokeWidth={1.5} fill="none" />
          <path d={`M${k * 21 - 10} 0 Q${k * 21} 5 ${k * 21 + 11} -1`} stroke="#98948A" strokeWidth={1.6} fill="none" />
          <path d={`M${k * 37} -12 l${k * 7} -4 M${k * 37} -9 l${k * 8} 1 M${k * 36} -6 l${k * 6} 5`} stroke="#8A867D" strokeWidth={1.4} />
        </g>
      ))}
      {/* mũi */}
      <path d="M-3 -16 Q-6 2 -10 8 Q-4 14 0 13 Q5 14 10 8 Q6 2 4 -10" stroke="#6F6B63" strokeWidth={2} fill="none" strokeLinecap="round" />
      {/* miệng cười nhẹ, ria thưa */}
      <path d="M-13 26 Q0 33 13 26" stroke={VIEN} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      {[-1, 1].map((k) => [0, 1, 2, 3].map((i) => <path key={`${k}${i}`} d={`M${k * (3 + i * 2)} 18 Q${k * (12 + i * 3)} ${20 + i} ${k * (19 + i * 4)} ${30 + i * 3}`} stroke="#F7F5F0" strokeWidth={1.8} fill="none" strokeLinecap="round" />))}
      {/* chòm râu thưa: từng sợi */}
      {Array.from({ length: 15 }).map((_, i) => {
        const t = (i - 7) / 7;
        return <path key={i} d={`M${t * 15} ${43 - Math.abs(t) * 4} Q${t * 22} ${62 + (i % 3) * 3} ${t * 12 + (i % 2 ? 3 : -2)} ${92 - Math.abs(t) * 26 + (i % 3) * 5}`} stroke={i % 4 === 0 ? "#C6C2B8" : "#F9F7F2"} strokeWidth={1.9} fill="none" strokeLinecap="round" />;
      })}
      {/* xước, ố */}
      <path d="M-82 -100 l14 60 M70 -112 l-8 40 M-60 70 l20 34" stroke="#FFFFFF" strokeWidth={1} opacity={0.35} />
      <ellipse cx={74} cy={-96} rx={26} ry={18} fill="#6B5A3A" opacity={0.22} />
    </g>
  );
};

/* "ông thầy" áo vàng tải trên mạng (người vẽ, không phải ai có thật) */
export const AnhThayVang: React.FC = () => (
  <g>
    <rect x={-100} y={-125} width={200} height={250} fill="#B02A1E" />
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d="M0 -30 L-14 -260 L14 -260Z" fill="#F4C640" opacity={0.45} transform={`rotate(${i * 22.5} 0 -30)`} />)}
    <circle cx={0} cy={-30} r={78} fill="#FFE08A" opacity={0.75} />
    <path d="M-100 125 Q-86 60 -30 48 L30 48 Q86 60 100 125Z" fill="#F0B61C" stroke={VIEN} strokeWidth={3} />
    <path d="M-28 50 L0 100 L28 50" fill="#FFF3C8" stroke={VIEN} strokeWidth={2.4} />
    <path d="M-70 80 q14 -14 28 0 q14 14 28 0 M14 92 q14 -14 28 0 q14 14 28 0" stroke="#B02A1E" strokeWidth={4} fill="none" />
    <rect x={-16} y={26} width={32} height={30} fill="#E2A77E" stroke={VIEN} strokeWidth={2} />
    <ellipse cx={0} cy={-18} rx={50} ry={54} fill="#F0BE96" stroke={VIEN} strokeWidth={3} />
    <path d="M-52 -34 Q-54 -98 0 -100 Q54 -98 52 -34 Q0 -58 -52 -34Z" fill="#E8AE18" stroke={VIEN} strokeWidth={3} />
    <circle cx={0} cy={-72} r={10} fill="#D23A2A" stroke={VIEN} strokeWidth={2} />
    <path d="M-34 -24 L-10 -18 M34 -24 L10 -18" stroke={VIEN} strokeWidth={5} strokeLinecap="round" />
    <path d="M-30 -8 Q-20 -14 -10 -8 M10 -8 Q20 -14 30 -8" stroke={VIEN} strokeWidth={4} fill="none" />
    <path d="M-16 20 Q0 12 18 22" stroke={VIEN} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-22 12 Q0 4 22 12" stroke={VIEN} strokeWidth={5} fill="none" />
  </g>
);

/* ảnh lồng kính khung gỗ, tâm (x,y), s = tỉ lệ (1 → 244×294) · vo: kính vỡ · bui: lớp bụi 0..1 (lau = phần đã lau 0..1) */
export const KhungAnh: React.FC<{ x: number; y: number; s?: number; r?: number; nhin?: number; vo?: boolean; bui?: number; lau?: number; am?: number }> = ({ x, y, s = 1, r = 0, nhin = 0, vo, bui = 0, lau = 0, am = 0 }) => {
  const id = useMa();
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-128} y={-153} width={256} height={306} rx={5} fill="#000" opacity={0.35} transform="translate(8 12)" />
      <rect x={-124} y={-149} width={248} height={298} rx={5} fill="#5A3620" stroke={VIEN} strokeWidth={4} />
      <rect x={-114} y={-139} width={228} height={278} fill="none" stroke="#8A5A34" strokeWidth={4} />
      <path d="M-124 -149 L-100 -125 M124 -149 L100 -125 M-124 149 L-100 125 M124 149 L100 125" stroke={VIEN} strokeWidth={2.5} />
      <AnhCuu nhin={nhin} am={am} />
      <path d="M-96 -121 L-30 -121 L-96 20Z" fill="#FFFFFF" opacity={0.13} />
      <rect x={-100} y={-125} width={200} height={250} fill="none" stroke={VIEN} strokeWidth={3} />
      {bui > 0 && (
        <g opacity={bui}>
          <defs><mask id={`b${id}`}><rect x={-130} y={-155} width={260} height={310} fill="#fff" /><path d="M-80 -70 Q0 -110 70 -60 Q-70 -20 60 20 Q-60 50 70 84" stroke="#000" strokeWidth={66} strokeLinecap="round" fill="none" strokeDasharray={900} strokeDashoffset={900 * (1 - lau)} /></mask></defs>
          <g mask={`url(#b${id})`}>
            <rect x={-124} y={-149} width={248} height={298} fill="#B9AC92" opacity={0.72} />
            {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={-118 + ((i * 71) % 236)} cy={-143 + ((i * 113) % 286)} r={2 + (i % 4)} fill="#E6DCC6" opacity={0.6} />)}
          </g>
        </g>
      )}
      {vo && (
        <g stroke="#FFFFFF" strokeWidth={2.6} fill="none" opacity={0.92}>
          <path d="M44 34 L-100 -60 M44 34 L-40 -125 M44 34 L72 -125 M44 34 L100 -30 M44 34 L100 92 M44 34 L30 125 M44 34 L-64 125 M44 34 L-100 60" />
          <path d="M16 6 L34 -6 L62 4 L74 30 L60 58 L32 62 L14 42Z M-22 -20 L22 -54 L80 -36 M96 60 L52 98 L-8 92 L-30 50 L-22 -20" />
          <path d="M44 34 L72 -125 L100 -30Z" fill="#0E0C12" opacity={0.28} stroke="none" />
        </g>
      )}
    </g>
  );
};

/* nhân vật ôm khung ảnh trước ngực (look.om = "anhCuu"), toạ độ nhân vật 200×400 */
export const AnhOmCuu: React.FC = () => <KhungAnh x={100} y={208} s={0.36} vo />;

/* ảnh đại diện tròn */
export const AnhTron: React.FC<{ x: number; y: number; r: number; kieu?: "cuu" | "cuc" | "ba" | "vang" | "trong"; nhin?: number; vien?: string }> = ({ x, y, r, kieu = "cuu", nhin = 0, vien = "#E8E2D0" }) => {
  const id = useMa();
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs><clipPath id={`t${id}`}><circle r={r} /></clipPath></defs>
      <g clipPath={`url(#t${id})`}>
        {kieu === "cuu" && <g transform={`scale(${r / 78}) translate(0 26)`}><AnhCuu nhin={nhin} /></g>}
        {kieu === "vang" && <g transform={`scale(${r / 78}) translate(0 26)`}><AnhThayVang /></g>}
        {kieu === "cuc" && <g><rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#2E6A3A" /><BongCuc x={0} y={0} s={r / 44} /></g>}
        {kieu === "ba" && <g><rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#8C6A8E" /><circle cy={-r * 0.12} r={r * 0.42} fill="#F0CDB0" /><path d={`M${-r * 0.48} ${-r * 0.1} Q${-r * 0.5} ${-r * 0.75} 0 ${-r * 0.72} Q${r * 0.5} ${-r * 0.75} ${r * 0.48} ${-r * 0.1} Q0 ${-r * 0.6} ${-r * 0.48} ${-r * 0.1}Z`} fill="#2A2028" /><path d={`M${-r} ${r} Q${-r * 0.6} ${r * 0.4} 0 ${r * 0.4} Q${r * 0.6} ${r * 0.4} ${r} ${r}Z`} fill="#D8A040" /></g>}
        {kieu === "trong" && <g><rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#5A6A72" /><circle cy={-r * 0.18} r={r * 0.36} fill="#93A3AA" /><ellipse cy={r * 0.8} rx={r * 0.66} ry={r * 0.52} fill="#93A3AA" /></g>}
      </g>
      <circle r={r} fill="none" stroke={vien} strokeWidth={Math.max(3, r / 14)} />
    </g>
  );
};

/* bông cúc vàng nhiều lớp cánh, s=1 → bán kính ~44 */
export const BongCuc: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={0} cy={-28} rx={7} ry={17} fill="#E9A514" stroke="#8A5A08" strokeWidth={1.5} transform={`rotate(${i * 22.5})`} />)}
    {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={0} cy={-18} rx={6} ry={13} fill="#FFC928" stroke="#A86E0A" strokeWidth={1.2} transform={`rotate(${i * 30 + 12})`} />)}
    {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={0} cy={-9} rx={5} ry={8} fill="#FFE06A" transform={`rotate(${i * 45})`} />)}
    <circle r={6} fill="#D88A10" />
  </g>
);

/* ---------- ĐIỆN THOẠI ---------- vật nằm trong cảnh; màn hình 856×1416, gốc = góc trái trên màn hình */
export const MH = { w: 856, h: 1416 };
export const DienThoaiTo: React.FC<{ x?: number; y?: number; s?: number; r?: number; nen?: string; children?: React.ReactNode; quang?: string; vo?: string }> = ({ x = 112, y = 146, s = 1, r = 0, nen = "#0D1519", children, quang = "#5FD6E0", vo = "#17171D" }) => {
  const f = useCurrentFrame();
  const id = useMa();
  return (
    <g transform={`translate(${x} ${y}) rotate(${r} 428 708) scale(${s})`}>
      <defs>
        <clipPath id={`mh${id}`}><rect width={MH.w} height={MH.h} rx={52} /></clipPath>
        <radialGradient id={`q${id}`}><stop offset="0%" stopColor={quang} stopOpacity={0.5} /><stop offset="55%" stopColor={quang} stopOpacity={0.16} /><stop offset="100%" stopColor={quang} stopOpacity={0} /></radialGradient>
      </defs>
      <ellipse cx={428} cy={708} rx={980} ry={1180} fill={`url(#q${id})`} opacity={0.85 + 0.06 * Math.sin(f / 11)} style={{ mixBlendMode: "screen" }} />
      <rect x={-30} y={-30} width={MH.w + 60} height={MH.h + 60} rx={80} fill="#000" opacity={0.4} transform="translate(14 22)" />
      <rect x={-26} y={-26} width={MH.w + 52} height={MH.h + 52} rx={76} fill={vo} stroke={VIEN} strokeWidth={7} />
      <rect x={-14} y={-14} width={MH.w + 28} height={MH.h + 28} rx={64} fill="none" stroke="#4A4A56" strokeWidth={3} />
      <g clipPath={`url(#mh${id})`}>
        <rect width={MH.w} height={MH.h} fill={nen} />
        {children}
      </g>
      <path d="M760 -10 L846 -10 L560 1426 L420 1426Z" fill="#FFFFFF" opacity={0.035} />
    </g>
  );
};

/* đầu trang: ảnh ông cụ + tên trang + đang trả lời ai */
export const DauTrang: React.FC<{ ten?: string; phu?: string; nhin?: number; gio?: string; kieu?: "cuu" | "vang"; soan?: boolean }> = ({ ten = "Thầy Tâm An", phu, nhin = 0, gio = "2:07", kieu = "cuu", soan }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={MH.w} height={206} fill="#15232A" />
      <Chu x={54} y={46} s={30} c="#A9BDC2">{gio}</Chu>
      <rect x={752} y={22} width={50} height={24} rx={6} fill="none" stroke="#A9BDC2" strokeWidth={3} /><rect x={757} y={27} width={26} height={14} fill="#A9BDC2" />
      <AnhTron x={100} y={128} r={58} kieu={kieu} nhin={nhin} />
      <Chu x={182} y={120} s={48} w={800}>{ten}</Chu>
      {soan ? (
        <g>
          <Chu x={182} y={172} s={36} w={600} c={NGA}>đang soạn tin</Chu>
          {[0, 1, 2].map((i) => <circle key={i} cx={438 + i * 24} cy={162 - Math.max(0, Math.sin(f / 5 - i * 0.9)) * 12} r={7} fill={NGA} />)}
        </g>
      ) : phu && <Chu x={182} y={172} s={34} w={600} c="#8FB0B6">{phu}</Chu>}
      <line x1={0} y1={206} x2={MH.w} y2={206} stroke="#2C414A" strokeWidth={3} />
    </g>
  );
};

/* chữ gõ dần: hiện n ký tự đầu qua nhiều dòng */
const catDong = (lines: string[], n: number) => {
  let con = n;
  return lines.map((l) => { const t = l.slice(0, Math.max(0, con)); con -= l.length; return t; });
};

/* Bong bóng tin. ai: khach (trái, xám) · gia (phải, xanh lạnh, ba đứa gõ) · cuu (phải, ngà ấm, tự gõ)
 * hien: khung hiện ra · go: [khung bắt đầu, khung xong] gõ dần từng chữ · anh: ảnh đại diện cạnh tin */
export const Bong: React.FC<{ y: number; lines: string[]; ai: "khach" | "gia" | "cuu"; hien?: number; go?: [number, number]; s?: number; anh?: "cuc" | "ba" | "trong" | "cuu"; w?: number; nhin?: number; sang?: number }> = ({ y, lines, ai, hien = -99, go, s = 46, anh, w, nhin = 0, sang = 0 }) => {
  const f = useCurrentFrame();
  const o = di(f, hien, hien + 8);
  if (o <= 0) return null;
  const tong = lines.reduce((a, l) => a + l.length, 0);
  const n = go ? Math.floor(di(f, go[0], go[1], 0, tong + 0.99)) : tong;
  const dong = catDong(lines, n);
  const rong = w ?? Math.min(690, Math.max(...lines.map((l) => l.length)) * s * 0.545 + 64);
  const cao = lines.length * s * 1.34 + 40;
  const trai = ai === "khach";
  const x = trai ? 118 : MH.w - rong - 30;
  const mau = ai === "khach" ? "#2A383F" : ai === "gia" ? XANH : NGA;
  const chu = ai === "cuu" ? "#3A2A14" : "#F3F7F6";
  const dangGo = go && n < tong;
  let hang = 0; { let c = n; for (let i = 0; i < lines.length; i++) { if (c <= lines[i].length) { hang = i; break; } c -= lines[i].length; hang = i; } }
  return (
    <g opacity={o} transform={`translate(0 ${(1 - o) * 26})`}>
      {anh && trai && <AnhTron x={62} y={y + 44} r={40} kieu={anh} nhin={nhin} />}
      {ai === "cuu" && <rect x={x - 16} y={y - 16} width={rong + 32} height={cao + 32} rx={48} fill={NGA} opacity={0.16 + 0.05 * Math.sin(f / 9)} />}
      <rect x={x} y={y} width={rong} height={cao} rx={36} fill={mau} />
      {sang > 0 && <rect x={x - 6} y={y - 6} width={rong + 12} height={cao + 12} rx={42} fill="none" stroke="#FFC928" strokeWidth={8} opacity={sang} />}
      {dong.map((l, i) => <Chu key={i} x={x + 32} y={y + 20 + s * 1.02 + i * s * 1.34} s={s} w={ai === "cuu" ? 800 : 600} c={chu}>{l}</Chu>)}
      {dangGo && f % 16 < 10 && <rect x={x + 36 + dong[hang].length * s * 0.535} y={y + 24 + hang * s * 1.34} width={5} height={s * 1.05} fill="#8A5A20" />}
    </g>
  );
};

/* bàn phím tự nhấn: nhan = đang gõ (không có ngón tay nào) */
export const BanPhim: React.FC<{ y?: number; nhan?: boolean; mau?: string }> = ({ y = 1046, nhan, mau = NGA }) => {
  const f = useCurrentFrame();
  const hang = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
  const ma = Math.floor(f / 4);
  const phim = (ma * 7 + ((ma * ma) % 11)) % 26;
  let k = -1;
  return (
    <g>
      <rect x={0} y={y} width={MH.w} height={MH.h - y} fill="#1A262C" />
      {hang.map((h, r) => h.split("").map((c, i) => {
        k++;
        const w = 78, x = (MH.w - h.length * (w + 6)) / 2 + i * (w + 6);
        const an = nhan && k === phim;
        return (
          <g key={c} transform={an ? "translate(0 5)" : undefined}>
            {!an && <rect x={x} y={y + 24 + r * 92} width={w} height={78} rx={12} fill="#0C1317" />}
            <rect x={x} y={y + 18 + r * 92} width={w} height={76} rx={12} fill={an ? mau : "#33454D"} />
            <Chu x={x + w / 2} y={y + 70 + r * 92} s={38} giua c={an ? "#3A2A14" : "#CFDDDF"}>{c}</Chu>
          </g>
        );
      }))}
      <rect x={210} y={y + 296} width={436} height={62} rx={14} fill="#33454D" />
    </g>
  );
};

export const OGo: React.FC<{ y?: number }> = ({ y = 1300 }) => (
  <g>
    <rect x={0} y={y - 20} width={MH.w} height={MH.h - y + 20} fill="#15232A" />
    <rect x={34} y={y} width={660} height={78} rx={39} fill="#22323A" />
    <Chu x={76} y={y + 51} s={34} w={600} c="#6F8A92">Nhắn tin</Chu>
    <circle cx={766} cy={y + 39} r={38} fill={XANH} /><path d={`M750 ${y + 21} L788 ${y + 39} L750 ${y + 57} L758 ${y + 39}Z`} fill="#fff" />
  </g>
);

/* ---------- BÀN TAY ---------- gốc = cổ tay, ngón hướng lên trên; kieu: "mo" xòe · "cam" nắm hờ · "chi" một ngón chỉ */
export const BanTay: React.FC<{ x: number; y: number; s?: number; r?: number; lat?: boolean; da?: string; ao?: string; kieu?: "mo" | "cam" | "chi"; dai?: number; nhan?: boolean }> = ({ x, y, s = 1, r = 0, lat, da = "#EDC7A4", ao = "#D9A02E", kieu = "mo", dai = 420, nhan }) => {
  const ngon = kieu === "mo" ? [[-52, -128, 88, -12], [-18, -150, 104, -4], [18, -148, 102, 4], [52, -124, 84, 13]] : kieu === "chi" ? [[-44, -138, 112, -4], [-12, -104, 46, 0], [20, -102, 44, 2], [50, -94, 40, 6]] : [[-48, -108, 52, -8], [-16, -118, 56, -2], [17, -116, 56, 3], [48, -104, 50, 9]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`}>
      <path d={`M-58 14 L58 14 L82 ${dai} L-82 ${dai}Z`} fill={ao} stroke={VIEN} strokeWidth={6} />
      <path d={`M-60 14 L60 14 L62 46 L-62 46Z`} fill="#000" opacity={0.14} />
      <rect x={-40} y={-20} width={80} height={48} fill={da} stroke={VIEN} strokeWidth={6} />
      {ngon.map(([nx, ny, h, g], i) => (
        <g key={i} transform={`rotate(${g} ${nx} -60)`}>
          <rect x={nx - 17} y={ny - 22} width={34} height={h + 30} rx={17} fill={da} stroke={VIEN} strokeWidth={5.5} />
          {kieu !== "cam" && <path d={`M${nx - 9} ${ny - 8} q9 -9 18 0`} stroke="#B98A68" strokeWidth={3} fill="none" />}
        </g>
      ))}
      <path d="M-72 -62 Q-74 -96 0 -96 Q74 -96 72 -62 Q70 -6 42 10 L-42 10 Q-70 -6 -72 -62Z" fill={da} stroke={VIEN} strokeWidth={6} />
      <rect x={-71} y={-82} width={142} height={42} fill={da} />
      <path d="M-68 -26 Q-116 -52 -122 -92 Q-118 -116 -98 -106 Q-82 -76 -58 -66Z" fill={da} stroke={VIEN} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-66 -50 L-58 -30" stroke={da} strokeWidth={12} />
      {nhan && <path d="M-34 -40 Q0 -30 34 -42 M-26 -22 Q4 -14 30 -24" stroke="#A87E60" strokeWidth={3.5} fill="none" />}
    </g>
  );
};

/* tờ tiền nhàu (không vẽ chân dung, chữ) */
export const ToTien: React.FC<{ x: number; y: number; w?: number; r?: number; c?: string }> = ({ x, y, w = 150, r = 0, c = "#5FA38C" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-w / 2} y={-w * 0.23} width={w} height={w * 0.46} rx={4} fill={c} stroke={VIEN} strokeWidth={4} />
    <rect x={-w / 2 + 9} y={-w * 0.23 + 9} width={w - 18} height={w * 0.46 - 18} fill="none" stroke="#FFFFFF" strokeWidth={2.5} opacity={0.6} />
    <circle r={w * 0.12} fill="#FFFFFF" opacity={0.4} />
  </g>
);
