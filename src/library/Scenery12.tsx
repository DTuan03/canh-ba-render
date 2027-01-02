import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";

/* Bối cảnh tập "Bắc kim thang" (ngoại truyện đồng dao, làng ven sông ngày xưa). Luật hình docs/DINH-HUONG-KENH.md mục 02:
 * ba lớp, đồ vật đúng thời (phản gỗ, chiếu cói, đèn dầu hỏa, đòn gánh, thùng dầu sắt tây, cầu tre, giàn tre chữ Kim),
 * ánh sáng có nguồn (một ngọn đèn dầu giữa đêm xanh đen), chuyển động nhỏ (lửa đèn, lá tre, nước, chim).
 * Đêm tự vẽ để ngọn đèn và mắt chim nằm TRÊN lớp tối. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const SKIN = "#E2BC98";
const PALE = "#C8D2D6"; // da người chết đuối: tái xanh, không máu

/* ---------- Đồ vật, lớp dùng chung ---------- */

export const Dem: React.FC<{ deep?: boolean }> = ({ deep }) => (
  <g>
    <rect width={W} height={H} fill="#4A5C96" style={{ mixBlendMode: "multiply" }} />
    <rect width={W} height={H} fill="#040814" opacity={deep ? 0.42 : 0.26} />
  </g>
);

const Mua: React.FC<{ n?: number }> = ({ n = 56 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.26}>
      {Array.from({ length: n }).map((_, i) => {
        const x = (i * 157 + f * 14) % (W + 300) - 150;
        const y = (i * 263 + f * 40) % (H + 200) - 100;
        return <line key={i} x1={x} y1={y} x2={x - 20} y2={y + 60} stroke="#C8D4E0" strokeWidth={3} />;
      })}
    </g>
  );
};

/** Quầng sáng đèn dầu (vẽ SAU lớp đêm để nằm trên tối): gradient mềm, không viền. */
export const Glow: React.FC<{ x: number; y: number; r?: number; k?: number }> = ({ x, y, r = 420, k = 1 }) => {
  const f = useCurrentFrame();
  const fl = 1 + Math.sin(f / 3.3) * 0.04 + Math.sin(f / 7.1) * 0.03;
  const id = `glow-${Math.round(x)}-${Math.round(y)}-${Math.round(r)}`;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor="#FFD890" stopOpacity={0.55 * k} />
          <stop offset="18%" stopColor="#FFC060" stopOpacity={0.3 * k} />
          <stop offset="50%" stopColor="#FFA040" stopOpacity={0.1 * k} />
          <stop offset="100%" stopColor="#FF9030" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * fl} fill={`url(#${id})`} />
    </g>
  );
};

/** Đèn dầu hỏa: bầu thủy tinh đựng dầu, bóng đèn, ngọn lửa. oil 0..1 mức dầu · flame 0..1 · lit=false: tắt */
export const DenDau: React.FC<{ x: number; y: number; s?: number; oil?: number; flame?: number }> = ({ x, y, s = 1, oil = 0.6, flame = 1 }) => {
  const f = useCurrentFrame();
  const fl = flame * (1 + Math.sin(f / 2.7) * 0.1 + Math.sin(f / 6.3) * 0.06);
  const lean = Math.sin(f / 11) * 3 * flame;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={56} ry={10} fill="#000" opacity={0.3} />
      {/* đế, bầu dầu */}
      <path d="M-40 0 L40 0 L34 -14 L-34 -14Z" fill="#7A6A4A" stroke={LINE} strokeWidth={3} />
      <path d="M-34 -14 Q-50 -60 -18 -78 L18 -78 Q50 -60 34 -14Z" fill="#B8D0D0" opacity={0.55} stroke={LINE} strokeWidth={3} />
      {oil > 0.02 && (
        <path d={`M-36 -18 Q-44 ${-18 - 50 * oil} ${-30 + 6 * (1 - oil)} ${-20 - 52 * oil} L${30 - 6 * (1 - oil)} ${-20 - 52 * oil} Q44 ${-18 - 50 * oil} 36 -18Z`} fill="#C89A3A" opacity={0.8} />
      )}
      <path d="M-22 -70 Q-30 -40 -26 -24" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} fill="none" />
      {/* cổ đèn, bấc */}
      <rect x={-20} y={-92} width={40} height={14} fill="#A08850" stroke={LINE} strokeWidth={3} />
      {/* bóng đèn thủy tinh */}
      <path d="M-14 -92 Q-30 -130 -12 -170 L-12 -196 L12 -196 L12 -170 Q30 -130 14 -92Z" fill="#E8F0EC" opacity={0.35} stroke={LINE} strokeWidth={2.5} />
      {flame > 0.04 && (
        <g transform={`rotate(${lean} 0 -100)`}>
          <path d={`M0 ${-104 - 46 * fl} Q${-14 * fl} -112 0 -98 Q${14 * fl} -112 0 ${-104 - 46 * fl}Z`} fill="#FF9A3D" />
          <path d={`M0 ${-104 - 24 * fl} Q${-7 * fl} -110 0 -100 Q${7 * fl} -110 0 ${-104 - 24 * fl}Z`} fill="#FFF4B8" />
        </g>
      )}
      {flame <= 0.04 && <path d={`M0 -104 q${8 + Math.sin(f / 9) * 4} -30 0 -60 q-8 -24 4 -50`} stroke="#9AA0A8" strokeWidth={3} fill="none" opacity={0.5} />}
    </g>
  );
};

/** Le le (vịt trời nhỏ): mình tròn nâu, đầu sẫm, sườn hung, mỏ xám. Đậu trên cành tre. open: há mỏ kêu */
const LeLe: React.FC<{ x: number; y: number; s?: number; flip?: boolean; open?: boolean; eyes?: boolean; i?: number }> = ({ x, y, s = 1, flip, open, eyes, i = 0 }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 12 + i * 1.7) * 2;
  const beak = open ? Math.abs(Math.sin(f / 2.2 + i)) * 7 : 0;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-34 0 Q-38 -26 -8 -30 Q22 -32 30 -10 Q30 8 0 10 Q-26 10 -34 0Z" fill="#8A5A36" stroke={LINE} strokeWidth={2.5} />
      <path d="M-26 -4 Q0 4 24 -6 Q20 6 0 8 Q-20 8 -26 -4Z" fill="#B0703E" />
      <path d="M-30 -14 Q-10 -22 12 -18" stroke="#5A3A22" strokeWidth={3} fill="none" />
      {/* cổ, đầu */}
      <path d="M18 -18 Q22 -40 30 -46 Q42 -50 46 -40 Q44 -28 30 -16Z" fill="#9A6A44" stroke={LINE} strokeWidth={2.5} />
      <path d="M30 -46 Q40 -52 46 -42 Q40 -44 32 -40Z" fill="#3A2A1E" />
      <path d={`M45 -42 L60 ${-40 - beak / 2} L46 -36Z`} fill="#4A4E54" stroke={LINE} strokeWidth={1.5} />
      {open && <path d={`M46 -36 L58 ${-34 + beak / 2} L45 -33Z`} fill="#4A4E54" stroke={LINE} strokeWidth={1.5} />}
      <circle cx={38} cy={-40} r={eyes ? 3.5 : 2.5} fill={eyes ? "#F0E6A0" : "#140E0A"} />
      {eyes && <circle cx={38} cy={-40} r={9} fill="#F0E6A0" opacity={0.25} />}
      <path d="M-34 -2 L-46 4 L-34 6Z" fill="#5A3A22" />
      <path d="M-6 10 L-8 22 M6 10 L6 22" stroke="#4A4E54" strokeWidth={3} />
    </g>
  );
};

/** Bìm bịp: mình đen bóng, cánh hung đỏ, đuôi đen dài rủ, mắt đỏ. open: há mỏ kêu */
const BimBip: React.FC<{ x: number; y: number; s?: number; flip?: boolean; open?: boolean; eyes?: boolean; i?: number }> = ({ x, y, s = 1, flip, open, eyes, i = 0 }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 16 + i) * 3;
  const beak = open ? Math.abs(Math.sin(f / 3.4 + i)) * 8 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* đuôi dài rủ xuống */}
      <path d={`M-14 4 Q${-30 + sway} 60 ${-26 + sway * 2} 120 L${-10 + sway * 2} 122 Q${-8 + sway} 60 4 6Z`} fill="#1A1614" stroke={LINE} strokeWidth={2.5} />
      <path d={`M${-22 + sway * 2} 110 l10 2`} stroke="#3A3430" strokeWidth={2} />
      {/* thân đen, cánh hung */}
      <path d="M-22 6 Q-30 -30 0 -40 Q26 -42 28 -14 Q24 12 -4 16 Q-18 16 -22 6Z" fill="#1E1A18" stroke={LINE} strokeWidth={2.5} />
      <path d="M-18 -4 Q-14 -32 10 -32 Q24 -26 18 -4 Q4 8 -18 -4Z" fill="#9A3E1E" stroke={LINE} strokeWidth={2} />
      <path d="M-8 -20 q10 4 20 0 M-10 -12 q12 4 24 0" stroke="#6A2A14" strokeWidth={2} fill="none" />
      {/* đầu */}
      <circle cx={22} cy={-44} r={16} fill="#1E1A18" stroke={LINE} strokeWidth={2.5} />
      <path d={`M36 -48 L54 ${-44 - beak / 2} L37 -40Z`} fill="#141210" stroke={LINE} strokeWidth={1.5} />
      {open && <path d={`M37 -40 L52 ${-36 + beak / 2} L36 -36Z`} fill="#141210" stroke={LINE} strokeWidth={1.5} />}
      <circle cx={26} cy={-47} r={eyes ? 4.5 : 4} fill={eyes ? "#FF4A2A" : "#C8281C"} />
      {eyes && <circle cx={26} cy={-47} r={12} fill="#FF4A2A" opacity={0.3} />}
      <circle cx={27} cy={-48} r={1.5} fill="#140E0A" />
      <path d="M0 16 L-2 30 M10 14 L10 30" stroke="#2A2420" strokeWidth={3} />
    </g>
  );
};

/** Sóng âm nhỏ quanh mỏ chim đang kêu. */
const Keu: React.FC<{ x: number; y: number; i?: number }> = ({ x, y, i = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2].map((k) => {
        const t = ((f + i * 7 + k * 8) % 24) / 24;
        return <path key={k} d={`M${x + 10 + t * 40} ${y - 18 - t * 10} q${10 + t * 8} ${18 + t * 8} 0 ${36 + t * 16}`} stroke="#F4ECD8" strokeWidth={3} fill="none" opacity={(1 - t) * 0.6} />;
      })}
    </g>
  );
};

/** Bụi tre: thân cong vút, đốt tre, tán lá nhọn. x gốc, h chiều cao, lean nghiêng */
export const BuiTre: React.FC<{ x: number; base: number; h: number; lean?: number; n?: number; dark?: boolean; i?: number }> = ({ x, base, h, lean = 0, n = 7, dark, i = 0 }) => {
  const f = useCurrentFrame();
  const stem = dark ? "#3A4A2A" : "#6E8A3E";
  const leaf = dark ? ["#22341E", "#2A3E22"] : ["#4E6E2E", "#5E7E36"];
  return (
    <g>
      {Array.from({ length: n }).map((_, k) => {
        const dx = (k - n / 2) * 18;
        const sw = Math.sin(f / 30 + i + k) * 8;
        const tipX = x + dx + lean * (0.6 + k * 0.12) * h + sw;
        const tipY = base - h * (0.9 + (k % 3) * 0.06);
        const cx = x + dx + lean * h * 0.2;
        return (
          <g key={k}>
            <path d={`M${x + dx} ${base} Q${cx} ${base - h * 0.6} ${tipX} ${tipY}`} stroke={stem} strokeWidth={9} fill="none" />
            {[0.25, 0.45, 0.65].map((p) => {
              const px = (1 - p) ** 2 * (x + dx) + 2 * (1 - p) * p * cx + p * p * tipX;
              const py = (1 - p) ** 2 * base + 2 * (1 - p) * p * (base - h * 0.6) + p * p * tipY;
              return <line key={p} x1={px - 6} y1={py} x2={px + 6} y2={py} stroke={dark ? "#1E2A16" : "#4A5E2A"} strokeWidth={3} />;
            })}
            {[0.6, 0.78, 0.95].map((p, j) => {
              const px = (1 - p) ** 2 * (x + dx) + 2 * (1 - p) * p * cx + p * p * tipX;
              const py = (1 - p) ** 2 * base + 2 * (1 - p) * p * (base - h * 0.6) + p * p * tipY;
              return (
                <g key={p} transform={`translate(${px} ${py})`}>
                  {[-50, -20, 15, 45, 80].map((a, q) => (
                    <path key={q} d="M0 0 Q14 -6 46 0 Q14 6 0 0Z" fill={leaf[(q + j) % 2]} transform={`rotate(${a + sw + (k % 2 ? 180 : 0)})`} />
                  ))}
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

/** Dải lũy tre phía sau (khối lá dày + thân). */
export const LuyTre: React.FC<{ top: number; bottom: number; dark?: boolean }> = ({ top, bottom, dark }) => {
  const f = useCurrentFrame();
  const c = dark ? ["#24341E", "#2C3E24", "#1C2A18"] : ["#4E6A32", "#5A783A", "#425C2A"];
  return (
    <g>
      {Array.from({ length: 13 }).map((_, i) => {
        const x = i * 92 - 20;
        const r = 120 + ((i * 37) % 60);
        return <ellipse key={i} cx={x + Math.sin(f / 40 + i) * 5} cy={top + 80 + ((i * 53) % 90)} rx={r} ry={r * 1.15} fill={c[i % 3]} />;
      })}
      <rect x={0} y={top + 160} width={W} height={bottom - top - 160} fill={c[2]} />
      {Array.from({ length: 22 }).map((_, i) => (
        <path key={i} d={`M${i * 52} ${bottom} Q${i * 52 + 10} ${(top + bottom) / 2} ${i * 52 + (i % 2 ? 40 : -30)} ${top + 60}`} stroke={dark ? "#3A4A2A" : "#7A9446"} strokeWidth={7} fill="none" opacity={0.8} />
      ))}
    </g>
  );
};

/** Nhà tranh vách đất. */
export const NhaTranh: React.FC<{ x: number; y: number; w?: number; s?: number; lit?: boolean; door?: "open" | "shut" }> = ({ x, y, w = 420, s = 1, lit, door = "shut" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={0} y={-220} width={w} height={220} fill="#A8865A" stroke={LINE} strokeWidth={5} />
    {Array.from({ length: Math.floor(w / 40) }).map((_, i) => <path key={i} d={`M${20 + i * 40} -210 q6 100 0 200`} stroke="#8A6A44" strokeWidth={3} fill="none" opacity={0.6} />)}
    <rect x={w * 0.38} y={-170} width={w * 0.24} height={170} fill={lit ? "#E8A850" : door === "open" ? "#1A120C" : "#6A5232"} stroke={LINE} strokeWidth={4} />
    {door === "shut" && Array.from({ length: 6 }).map((_, i) => <line key={i} x1={w * 0.38 + 8 + i * (w * 0.24 - 16) / 5} y1={-168} x2={w * 0.38 + 8 + i * (w * 0.24 - 16) / 5} y2={-2} stroke="#4A3820" strokeWidth={3} />)}
    {/* mái rạ dày */}
    <path d={`M-50 -200 L${w + 50} -200 L${w - 40} -360 L40 -360Z`} fill="#B89A5A" stroke={LINE} strokeWidth={5} />
    {Array.from({ length: Math.floor(w / 26) + 4 }).map((_, i) => <line key={i} x1={-40 + i * 26} y1={-202} x2={-30 + i * 26 + (i % 2 ? 6 : -6)} y2={-232} stroke="#8A7040" strokeWidth={3} />)}
    <path d={`M40 -360 L${w - 40} -360`} stroke="#7A6036" strokeWidth={12} />
    <path d={`M-50 -200 Q${w / 2} -190 ${w + 50} -200`} stroke="#8A7040" strokeWidth={6} fill="none" />
  </g>
);

/** Tấm phản gỗ ngoài cổng, cái xác đắp chiếu cói. Phối cảnh 3/4: đầu bên trái, chân bên phải.
 *  stage: neat (ngay ngắn) · wind (mép chiếu lật) · foot (thò bàn chân) · hair (lộ tóc ướt) */
const PhanXac: React.FC<{ x: number; y: number; s?: number; foot?: boolean; hair?: boolean; wind?: boolean; drip?: boolean }> = ({ x, y, s = 1, foot, hair, wind, drip }) => {
  const f = useCurrentFrame();
  const flap = wind ? Math.max(0, Math.sin(f / 7)) * 26 + 10 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={300} cy={150} rx={360} ry={40} fill="#000" opacity={0.35} />
      {/* chân phản */}
      {[[20, 110], [560, 110], [80, 60], [520, 60]].map(([lx, ly], i) => <rect key={i} x={lx} y={ly - 10} width={26} height={70} fill="#4A3020" stroke={LINE} strokeWidth={3} />)}
      {/* mặt phản */}
      <path d="M0 110 L600 110 L560 0 L60 0Z" fill="#7A5236" stroke={LINE} strokeWidth={4} />
      <path d="M0 110 L600 110 L600 132 L0 132Z" fill="#5A3A24" stroke={LINE} strokeWidth={4} />
      {[150, 300, 450].map((bx) => <line key={bx} x1={bx * 0.93 + 30} y1={2} x2={bx} y2={110} stroke="#5A3A24" strokeWidth={3} />)}
      {/* tóc ướt lòi ra đầu phản */}
      {hair && (
        <g>
          {Array.from({ length: 11 }).map((_, i) => (
            <path key={i} d={`M${40 + i * 6} 40 Q${18 + i * 4} 90 ${10 + i * 5 + Math.sin(f / 20 + i) * 2} ${140 + (i % 3) * 18}`} stroke="#0E0C0C" strokeWidth={5} fill="none" />
          ))}
          {[0, 1].map((k) => {
            const t = ((f * 1.6 + k * 40) % 80) / 80;
            return <ellipse key={k} cx={20 + k * 30} cy={150 + t * 60} rx={4} ry={7} fill="#9AB0C0" opacity={1 - t} />;
          })}
        </g>
      )}
      {/* bàn chân trắng bệch thò ra cuối chiếu */}
      {foot && (
        <g>
          <path d="M520 44 Q566 36 590 52 Q604 66 592 80 Q560 88 522 78Z" fill={PALE} stroke={LINE} strokeWidth={3} />
          {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={594 - k * 3} cy={58 + k * 6} rx={6} ry={4} fill="#B4C0C4" stroke={LINE} strokeWidth={1.5} />)}
          <path d="M530 70 Q556 72 578 66" stroke="#9AA8AC" strokeWidth={2} fill="none" />
        </g>
      )}
      {/* chiếu cói phủ người: phồng lên theo dáng người nằm */}
      <path d={`M40 30 Q80 -50 170 -30 Q260 -70 330 -36 Q420 -50 ${foot ? 500 : 540} -20 Q${foot ? 520 : 560} 10 ${foot ? 520 : 556} ${70 - flap} L${foot ? 510 : 548} 96 Q300 112 40 96 Q24 60 40 30Z`} fill="#D8C48A" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${60 + i * 34} ${-30 - Math.sin(i / 2) * 20} Q${66 + i * 34} 40 ${58 + i * 34} 98`} stroke="#B8A066" strokeWidth={3} fill="none" opacity={0.75} />)}
      <path d="M44 34 Q300 0 548 22" stroke="#A88A50" strokeWidth={3} fill="none" opacity={0.6} />
      <path d="M44 96 Q300 112 548 96" stroke="#9A3A2A" strokeWidth={8} fill="none" opacity={0.6} />
      {/* mép chiếu lật trong gió */}
      {wind && <path d={`M${foot ? 480 : 520} -14 Q${foot ? 520 : 560} ${-10 - flap} ${foot ? 540 : 580} ${20 - flap} L${foot ? 520 : 556} ${70 - flap}Z`} fill="#C8B47A" stroke={LINE} strokeWidth={3} />}
      {/* nước rỉ dưới chiếu */}
      {drip && [0, 1, 2].map((k) => {
        const t = ((f * 1.8 + k * 30) % 90) / 90;
        return <ellipse key={k} cx={200 + k * 120} cy={132 + t * 50} rx={4} ry={8} fill="#9AB0C0" opacity={1 - t} />;
      })}
    </g>
  );
};

/** Vòng dấu chân trần ướt (elip quanh tâm). */
const VongChan: React.FC<{ cx: number; cy: number; rx: number; ry: number; n?: number; s?: number }> = ({ cx, cy, rx, ry, n = 18, s = 1 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2;
      const x = cx + Math.cos(a) * rx + (i % 2 ? 10 : -10) * Math.sin(a);
      const y = cy + Math.sin(a) * ry;
      const rot = (a * 180) / Math.PI + 90;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={0.75}>
          <ellipse cx={0} cy={0} rx={11} ry={20} fill="#3A3A40" />
          {[-8, -3, 2, 7].map((tx, k) => <circle key={k} cx={tx} cy={-24 + Math.abs(tx) * 0.3} r={3.5} fill="#3A3A40" />)}
        </g>
      );
    })}
  </g>
);

/* ---------- Bối cảnh 1 (khung đẹp nhất, ảnh bìa): ngõ đêm, tấm phản ngoài cổng ---------- */

const BIRDS_HEDGE: [number, number, "l" | "b", number][] = [
  [80, 560, "b", 1], [190, 610, "l", 0.9], [300, 520, "l", 0.85], [380, 640, "b", 0.95], [470, 560, "l", 0.8], [560, 600, "l", 0.9],
  [640, 520, "b", 0.85], [120, 760, "l", 0.95], [250, 720, "b", 1], [430, 760, "l", 0.9], [520, 700, "l", 0.85], [690, 650, "l", 0.8],
  [40, 680, "l", 0.8], [340, 860, "l", 0.85], [600, 820, "b", 0.9], [210, 880, "l", 0.8], [720, 760, "l", 0.75], [470, 900, "l", 0.8],
];

/** Ngõ làng, tấm phản ngoài cổng nhà anh Dầu, xác đắp chiếu, đèn dầu, bờ tre đậu kín le le và bìm bịp.
 *  Actor anh Ếch ngồi bên phải phản: x≈0.8, y≈1600. */
export const NgoPhan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const dawn = has("dawn");
  const phan = !has("noPhan");
  const lamp = phan && (has("lamp") || has("lampLow"));
  const flame = has("lampLow") ? 0.35 : 1;
  const sky = night ? ["#4A5468", "#7A8090"] : dawn ? ["#B8B4B0", "#F0D4A8"] : ["#8C96A0", "#C8C2AE"];
  return (
    <g>
      <defs>
        <linearGradient id="np-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id="np-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dawn ? "#9A8266" : "#7A6A54"} />
          <stop offset="100%" stopColor={dawn ? "#6A5440" : "#4A3E30"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#np-sky)" />
      {night && <circle cx={880} cy={230} r={44} fill="#E8E2C0" opacity={0.6} />}
      {/* mái làng xa */}
      {[[-40, 830, 300], [230, 850, 260]].map(([x, y, w], i) => <NhaTranh key={i} x={x} y={y} w={w} s={0.55} />)}
      {/* bờ tre sau, cong rủ về phía ngõ */}
      <LuyTre top={360} bottom={1120} dark={night} />
      <BuiTre x={60} base={1140} h={820} lean={0.25} n={8} dark={night} />
      <BuiTre x={420} base={1140} h={760} lean={0.1} n={6} dark={night} i={2} />
      {/* nhà anh Dầu sau cổng (phải) */}
      <NhaTranh x={700} y={1110} w={400} s={0.95} lit={night && has("lit")} />
      {/* cổng tre */}
      <g>
        {[742, 1010].map((x) => <rect key={x} x={x} y={800} width={30} height={430} fill="#8A7A4E" stroke={LINE} strokeWidth={4} />)}
        <path d="M720 810 L1060 800" stroke="#7A6A40" strokeWidth={16} />
        <g transform="translate(772 1230) skewY(-14)">
          <rect x={0} y={-300} width={140} height={290} fill="none" stroke="#9A8A5A" strokeWidth={8} />
          {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={i * 22} y1={-300} x2={i * 22} y2={-10} stroke="#9A8A5A" strokeWidth={6} />)}
        </g>
        {/* hàng rào tre đan hai bên cổng */}
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={560 + i * 16} y1={1230} x2={562 + i * 16} y2={1060} stroke="#7A6A44" strokeWidth={6} />)}
        <path d="M550 1110 L742 1104 M550 1170 L742 1166" stroke="#6A5A38" strokeWidth={6} />
      </g>
      {/* ngõ đất ướt */}
      <path d="M0 1200 L1080 1180 L1080 1920 L0 1920Z" fill="url(#np-ground)" />
      {[[180, 1640, 140], [760, 1760, 180], [520, 1300, 90], [930, 1420, 100]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.18} fill={night ? "#3A4458" : "#9AA4AC"} opacity={0.55} />
      ))}
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${(i * 71) % 1080} ${1240 + ((i * 97) % 640)} q8 -18 16 0`} stroke={night ? "#2A3A20" : "#5A6A34"} strokeWidth={4} fill="none" />)}
      {night && <Dem deep={has("lampOut")} />}
      {phan && (
        <g>
          <g transform="translate(30 1250) scale(1.32)">
            <PhanXac x={0} y={0} s={1} foot={has("foot")} hair={has("hair")} wind={has("wind")} drip={has("trail")} />
          </g>
          {/* lớp tối riêng cho phản: đêm nhưng ấm hơn nền (đèn rọi) */}
          {night && <rect x={0} y={1150} width={900} height={500} fill={has("lampOut") ? "#3A4670" : "#8A86A0"} style={{ mixBlendMode: "multiply" }} opacity={0.9} />}
          {has("trail") && <path d={`M440 1440 Q560 ${1500 + Math.sin(f / 20) * 6} 660 1560 Q760 1610 ${800 + Math.min(60, f * 0.5)} 1680`} stroke="#5A6A80" strokeWidth={24} fill="none" opacity={0.75} strokeLinecap="round" />}
          {has("ring") && <VongChan cx={430} cy={1400} rx={440} ry={150} n={22} />}
          {lamp && <DenDau x={90} y={1560} s={1.05} oil={has("lampLow") ? 0.08 : 0.6} flame={flame} />}
          {has("lampOut") && <DenDau x={90} y={1560} s={1.05} oil={0} flame={0} />}
          <g transform="translate(250 1560)">
            <path d="M-26 0 L26 0 Q22 -24 0 -26 Q-22 -24 -26 0Z" fill="#8A6A4A" stroke={LINE} strokeWidth={3} />
            {[-8, 0, 8].map((dx) => <line key={dx} x1={dx} y1={-24} x2={dx * 1.4} y2={-80} stroke="#9A3A22" strokeWidth={3} />)}
            {night && [-8, 0, 8].map((dx) => <circle key={`e${dx}`} cx={dx * 1.4} cy={-81} r={3} fill="#FF7A3A" />)}
          </g>
        </g>
      )}
      {/* bờ tre đậu kín chim (vẽ sau lớp đêm nếu có mắt sáng) */}
      {has("birds") && BIRDS_HEDGE.map(([x, y, k, s], i) =>
        k === "b" ? <BimBip key={i} x={x} y={y} s={s} i={i} flip={i % 3 === 0} eyes={has("eyes")} open={has("cry")} /> : <LeLe key={i} x={x} y={y} s={s} i={i} flip={i % 2 === 0} eyes={has("eyes")} open={has("cry")} />,
      )}
      {lamp && night && <Glow x={90} y={1440} r={760} k={flame} />}
      {has("rain") && <Mua />}
    </g>
  );
};

/* ---------- Bối cảnh 2: hai nhà tranh sát vách, giàn tre chữ Kim ---------- */

/** Giàn tre bắc chéo (hình chữ Kim) cho cà, lang, bí rợ leo. */
const GianKim: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* khung chữ Kim: mái chéo chụm đỉnh, ba thanh ngang, cột giữa */}
      <path d="M-260 0 L0 -420 L260 0" stroke="#A08A50" strokeWidth={14} fill="none" strokeLinecap="round" />
      <line x1={0} y1={-430} x2={0} y2={0} stroke="#A08A50" strokeWidth={12} />
      {[-300, -200, -100].map((yy) => <line key={yy} x1={yy * 0.62} y1={yy} x2={-yy * 0.62} y2={yy} stroke="#9A8448" strokeWidth={10} />)}
      <path d="M-130 -60 L-60 -150 M130 -60 L60 -150" stroke="#9A8448" strokeWidth={8} />
      {/* dây leo và lá */}
      {Array.from({ length: 26 }).map((_, i) => {
        const t = i / 26;
        const side = i % 2 ? 1 : -1;
        const lx = side * (260 - t * 250) + Math.sin(i) * 20;
        const ly = -t * 420;
        return <ellipse key={i} cx={lx + Math.sin(f / 30 + i) * 3} cy={ly} rx={30} ry={22} fill={i % 3 ? "#4E7A32" : "#5E8A3A"} stroke={LINE} strokeWidth={2} transform={`rotate(${i * 37} ${lx} ${ly})`} />;
      })}
      {/* bí rợ treo, cà tím, hoa bí */}
      {[[-150, -200], [120, -150], [-60, -330]].map(([bx, by], i) => (
        <g key={i} transform={`translate(${bx} ${by + Math.sin(f / 26 + i) * 3})`}>
          <line x1={0} y1={-30} x2={0} y2={0} stroke="#4A6A2A" strokeWidth={4} />
          <ellipse cx={0} cy={26} rx={40} ry={32} fill="#D8822E" stroke={LINE} strokeWidth={3} />
          {[-20, 0, 20].map((d) => <path key={d} d={`M${d} 0 Q${d * 1.3} 26 ${d} 54`} stroke="#B8621E" strokeWidth={3} fill="none" />)}
        </g>
      ))}
      {[[60, -260], [180, -80], [-200, -90]].map(([bx, by], i) => (
        <g key={i} transform={`translate(${bx} ${by})`}>
          <path d="M0 0 Q-14 30 0 56 Q14 30 0 0Z" fill="#5A2E6A" stroke={LINE} strokeWidth={2.5} />
          <path d="M-8 0 L8 0 L0 -10Z" fill="#4A6A2A" />
        </g>
      ))}
      {[[-100, -260], [200, -40], [30, -120]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={12} fill="#F2C43A" stroke={LINE} strokeWidth={2} />)}
      {/* luống khoai lang dưới chân giàn */}
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-280 + i * 48} 10 q14 -30 28 0`} fill="#4A6E2E" stroke={LINE} strokeWidth={2} />)}
    </g>
  );
};

/** Hai nhà tranh sát vách của anh Dầu (trái) và anh Ếch (phải), giàn chữ Kim trước nhà.
 *  variant: dusk · night · building (nhà anh Dầu dựng lại: khung cột kèo) · funeral (đám mẹ anh Ếch: rạp, cờ phướn, quan tài) · roof (mái nhà anh Ếch lợp rạ mới) */
export const NhaVach: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dusk = has("dusk");
  const night = has("night");
  const sky = dusk ? ["#D89A6A", "#F4D49A"] : night ? ["#4A5468", "#7A8090"] : ["#9CC0D4", "#EEE6CC"];
  return (
    <g>
      <defs>
        <linearGradient id="nv-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#nv-sky)" />
      {dusk && <circle cx={180} cy={560} r={70} fill="#FFE2A0" opacity={0.9} />}
      <LuyTre top={620} bottom={1000} dark={night} />
      {/* nhà anh Dầu (trái) */}
      {has("building") ? (
        <g transform="translate(60 1080)">
          {/* khung cột kèo mới dựng */}
          {[0, 200, 400].map((x) => <rect key={x} x={x} y={-300} width={22} height={300} fill="#B08A5A" stroke={LINE} strokeWidth={4} />)}
          <path d="M-40 -290 L211 -470 L462 -290" stroke="#A07A4A" strokeWidth={18} fill="none" />
          <line x1={-20} y1={-300} x2={440} y2={-300} stroke="#A07A4A" strokeWidth={14} />
          <path d="M100 -300 L211 -390 L322 -300" stroke="#A07A4A" strokeWidth={10} fill="none" />
          {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={-20 + i * 8} y1={-300 - i * 26} x2={440 - i * 8} y2={-300 - i * 26} stroke="#8A6A3A" strokeWidth={4} opacity={0.7} />)}
          {/* thang tre */}
          <g transform="translate(470 0) rotate(-16)">
            <line x1={0} y1={0} x2={0} y2={-360} stroke="#9A8448" strokeWidth={8} />
            <line x1={50} y1={0} x2={50} y2={-360} stroke="#9A8448" strokeWidth={8} />
            {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={-20 - i * 44} x2={50} y2={-20 - i * 44} stroke="#9A8448" strokeWidth={6} />)}
          </g>
          {/* bó rạ, cột chưa dựng */}
          <rect x={-40} y={-30} width={300} height={26} rx={12} fill="#B08A5A" stroke={LINE} strokeWidth={3} transform="rotate(-4)" />
          <ellipse cx={360} cy={-20} rx={80} ry={30} fill="#C8A85A" stroke={LINE} strokeWidth={3} />
        </g>
      ) : (
        <NhaTranh x={40} y={1080} w={460} lit={night} />
      )}
      {/* nhà anh Ếch (phải), chung vách */}
      <NhaTranh x={520} y={1080} w={480} lit={night} door={has("funeral") ? "open" : "shut"} />
      {has("roof") && <path d="M640 750 L880 750 L860 800 L660 800Z" fill="#E0C478" stroke={LINE} strokeWidth={3} />}
      {/* sân đất */}
      <path d="M0 1080 L1080 1080 L1080 1920 L0 1920Z" fill={night ? "#5A4A3A" : "#B49468"} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${(i * 113) % 1080} ${1180 + ((i * 89) % 600)} q10 -8 22 0`} stroke="#8A7048" strokeWidth={4} fill="none" />)}
      {/* đám ma: rạp vải trắng, cờ phướn, quan tài sơn đỏ */}
      {has("funeral") && (
        <g>
          <path d="M520 860 L1060 860 L1080 940 L500 940Z" fill="#F0ECE0" stroke={LINE} strokeWidth={4} />
          {[540, 1040].map((x) => <line key={x} x1={x} y1={860} x2={x} y2={1200} stroke="#8A7A5A" strokeWidth={10} />)}
          <g transform="translate(660 1180)">
            <rect x={0} y={-30} width={300} height={24} fill="#5A3A24" stroke={LINE} strokeWidth={3} />
            <path d="M10 -30 Q0 -110 40 -120 L270 -120 Q300 -110 290 -30Z" fill="#A82A22" stroke={LINE} strokeWidth={4} />
            <path d="M40 -100 L260 -100" stroke="#E9B949" strokeWidth={5} />
            <circle cx={150} cy={-74} r={16} fill="#E9B949" stroke={LINE} strokeWidth={2} />
          </g>
          {[[440, 700], [1000, 760]].map(([x, y], i) => (
            <g key={i}>
              <line x1={x} y1={y} x2={x} y2={1200} stroke="#7A6A4A" strokeWidth={8} />
              <path d={`M${x} ${y + 10} L${x + 60 + Math.sin(f / 14 + i) * 14} ${y + 30} L${x + 50 + Math.sin(f / 12 + i) * 18} ${y + 300} L${x} ${y + 280}Z`} fill="#F4F0E4" stroke={LINE} strokeWidth={3} />
            </g>
          ))}
          {/* khói hương */}
          {[0, 1, 2].map((k) => <path key={k} d={`M${800 + k * 10} 1040 q${10 + Math.sin(f / 15 + k) * 14} -60 0 -120 q-14 -50 6 -110`} stroke="#E8E4DA" strokeWidth={4} fill="none" opacity={0.4} />)}
        </g>
      )}
      {!has("funeral") && <GianKim x={has("building") ? 820 : 300} y={1560} s={has("building") ? 0.75 : 0.9} />}
      {night && <Dem />}
      {dusk && <rect width={W} height={H} fill="#FF9A4A" opacity={0.1} style={{ mixBlendMode: "screen" }} />}
    </g>
  );
};

/* ---------- Bối cảnh 3: cầu tre ngập mùa nước ---------- */

/** Cây cầu tre đầu làng mùa nước: sông đục chảy xiết, cầu ngập gần sát mặt, tay vịn tre. Anh Dầu đi trên cầu: actor x≈0.45, y≈1330.
 *  variant: dusk · night · rain · flood (nước sát mặt cầu) · spill (thùng dầu đổ trôi, xoáy nước, không người) · morning */
export const CauTre: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const dusk = has("dusk");
  const flood = has("flood") || has("spill");
  const sky = night ? ["#3A4458", "#5A6474"] : dusk ? ["#6A6A78", "#B09A88"] : ["#9AA8B0", "#D8D4C4"];
  const waterY = flood ? 1290 : 1420;
  return (
    <g>
      <defs>
        <linearGradient id="ct-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id="ct-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={night ? "#4A3A30" : "#9A6E4A"} />
          <stop offset="100%" stopColor={night ? "#2A1E18" : "#6A4630"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ct-sky)" />
      {/* bờ bên kia: lũy tre, mái làng */}
      <LuyTre top={760} bottom={1050} dark={night} />
      <NhaTranh x={760} y={1020} w={260} s={0.6} />
      {/* sông */}
      <rect x={0} y={1040} width={W} height={H - 1040} fill="url(#ct-water)" />
      {Array.from({ length: 26 }).map((_, i) => {
        const t = ((f * 3 + i * 83) % 1300) / 1300;
        const y = 1080 + ((i * 131) % 820);
        return <path key={i} d={`M${-200 + t * 1500} ${y} q50 -12 110 0 q40 10 80 0`} stroke={night ? "#6A5A4A" : "#C89A72"} strokeWidth={4} fill="none" opacity={0.55} />;
      })}
      {/* cây cầu: từ góc trái dưới chạy chéo sang bờ phải */}
      <g>
        {Array.from({ length: 7 }).map((_, i) => {
          const x = 40 + i * 170;
          const y = 1500 - i * 50;
          return (
            <g key={i}>
              <line x1={x - 20} y1={y + 200} x2={x + 10} y2={y - 150} stroke="#6A5A3A" strokeWidth={10} />
              <line x1={x + 30} y1={y + 200} x2={x} y2={y - 150} stroke="#6A5A3A" strokeWidth={10} />
            </g>
          );
        })}
        {/* mặt cầu: ba cây tre bó */}
        {[0, 10, 20].map((d) => <path key={d} d={`M-40 ${1520 + d} L1120 ${1190 + d}`} stroke={d === 10 ? "#A89060" : "#988050"} strokeWidth={12} />)}
        {/* tay vịn */}
        <path d="M-40 1380 L1120 1040" stroke="#A89060" strokeWidth={9} />
        {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={40 + i * 170 + 10} y1={1500 - i * 50 + 20} x2={40 + i * 170 + 5} y2={1357 - i * 50} stroke="#8A7448" strokeWidth={6} />)}
      </g>
      {/* nước lũ ngập gần mặt cầu, sóng vỗ */}
      {flood && (
        <g>
          <path d={`M0 ${waterY + 250} ${Array.from({ length: 12 }).map((_, i) => `Q${i * 100 + 50} ${waterY + 250 - i * 28 + Math.sin(f / 8 + i) * 10 - 12} ${i * 100 + 100} ${waterY + 250 - (i + 1) * 28}`).join(" ")} L1080 1920 L0 1920Z`} fill="url(#ct-water)" opacity={0.92} />
          {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={80 + i * 140} cy={1540 - i * 39 + Math.sin(f / 6 + i) * 5} rx={30} ry={6} fill="#E8D4B8" opacity={0.4} />)}
        </g>
      )}
      {/* thùng dầu đổ trôi, đòn gánh trôi, xoáy, váng dầu */}
      {has("spill") && (
        <g>
          {[0, 1, 2].map((k) => {
            const t = ((f + k * 30) % 90) / 90;
            return <ellipse key={k} cx={560} cy={1560} rx={60 + t * 220} ry={14 + t * 50} fill="none" stroke="#E8D4B8" strokeWidth={4} opacity={(1 - t) * 0.7} />;
          })}
          <ellipse cx={600} cy={1600} rx={200} ry={40} fill="#7A6AA0" opacity={0.18} />
          <ellipse cx={640} cy={1610} rx={130} ry={24} fill="#6AA08A" opacity={0.16} />
          <g transform={`translate(${380 + f * 0.6} ${1640 + Math.sin(f / 9) * 6}) rotate(${70 + Math.sin(f / 12) * 10})`}>
            <rect x={-26} y={-34} width={52} height={68} rx={5} fill="#8A8E90" stroke={LINE} strokeWidth={3} />
            <ellipse cx={0} cy={-34} rx={26} ry={7} fill="#5A5E60" stroke={LINE} strokeWidth={2} />
          </g>
          <g transform={`translate(${740 + f * 0.8} ${1700 + Math.sin(f / 7) * 6}) rotate(${-50 + Math.sin(f / 10) * 8})`}>
            <rect x={-26} y={-34} width={52} height={68} rx={5} fill="#7A7E80" stroke={LINE} strokeWidth={3} />
          </g>
          <path d={`M${200 + f * 0.5} ${1760 + Math.sin(f / 8) * 5} l300 -30`} stroke="#B89A5A" strokeWidth={10} strokeLinecap="round" />
        </g>
      )}
      {night && <Dem deep={has("rain")} />}
      {has("rain") && <Mua n={70} />}
    </g>
  );
};

/* ---------- Bối cảnh 4: bờ tre đầu làng, đường ngập ---------- */

const BIRDS_BAMBOO: [number, number, "l" | "b", number][] = [
  [90, 520, "b", 1.3], [220, 470, "l", 1.2], [360, 560, "l", 1.1], [500, 480, "b", 1.25], [640, 540, "l", 1.15], [790, 470, "l", 1.1], [930, 540, "b", 1.2],
  [150, 700, "l", 1.15], [300, 660, "b", 1.2], [450, 720, "l", 1.1], [600, 680, "l", 1.15], [760, 720, "b", 1.2], [900, 690, "l", 1.1],
  [60, 860, "l", 1.05], [240, 840, "l", 1.1], [400, 880, "b", 1.15], [560, 850, "l", 1.05], [720, 880, "l", 1.1], [1000, 860, "l", 1.05],
];

/** Bờ tre đầu làng nhìn từ đường làng ngập: lũy tre rủ kín trên đầu, mặt nước đục, lối đi chìm.
 *  variant: birds · cry (chim đồng loạt kêu) · eyes · fly (chim bay theo) · funeral (đám ma lội nước đi xa, không cờ không kèn) · flood · night · morning · fog */
export const BoTre: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const sky = night ? ["#3A4458", "#5A6474"] : ["#A8B4B8", "#E4E0D0"];
  const flood = has("flood") || has("funeral");
  return (
    <g>
      <defs>
        <linearGradient id="bt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bt-sky)" />
      {/* đồng xa, làng xa */}
      <path d="M0 1120 L1080 1100 L1080 1200 L0 1200Z" fill="#7A8A6A" />
      <LuyTre top={980} bottom={1140} dark={night} />
      {/* lũy tre lớn rủ vòm phía trên (hai bên) */}
      <BuiTre x={40} base={1300} h={1000} lean={0.22} n={8} dark={night} />
      <BuiTre x={1040} base={1300} h={1000} lean={-0.22} n={8} dark={night} i={3} />
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse key={i} cx={(i * 97) % 1080 + Math.sin(f / 36 + i) * 6} cy={200 + ((i * 61) % 260)} rx={150} ry={110} fill={night ? (i % 2 ? "#1C2A18" : "#22321C") : i % 2 ? "#3E5A2A" : "#4A6A30"} />
      ))}
      <path d="M0 0 L1080 0 L1080 380 Q540 260 0 380Z" fill={night ? "#1C2A18" : "#3E5A2A"} />
      {Array.from({ length: 30 }).map((_, i) => (
        <path key={i} d="M0 0 Q14 -6 46 0 Q14 6 0 0Z" fill={i % 2 ? (night ? "#22341E" : "#4E6E2E") : night ? "#2A3E22" : "#5E7E36"} transform={`translate(${(i * 37) % 1080} ${300 + ((i * 53) % 160)}) rotate(${60 + (i * 47) % 80 + Math.sin(f / 30 + i) * 6})`} />
      ))}
      {/* cành tre ngang làm chỗ chim đậu */}
      {[540, 720, 880].map((y, k) => <path key={k} d={`M-20 ${y + 30} Q540 ${y - 40 + Math.sin(f / 40 + k) * 6} 1100 ${y + 30}`} stroke={night ? "#3A4A2A" : "#6E8A3E"} strokeWidth={9} fill="none" />)}
      {/* mặt đường / nước */}
      {flood ? (
        <g>
          <rect x={0} y={1200} width={W} height={H - 1200} fill={night ? "#3A3430" : "#8A6E52"} />
          {Array.from({ length: 18 }).map((_, i) => {
            const t = ((f * 1.5 + i * 70) % 900) / 900;
            return <path key={i} d={`M${1100 - t * 1300} ${1240 + ((i * 97) % 660)} q40 -8 90 0`} stroke={night ? "#6A5A4A" : "#C8A884"} strokeWidth={4} fill="none" opacity={0.5} />;
          })}
        </g>
      ) : (
        <path d="M0 1200 L1080 1200 L1080 1920 L0 1920Z" fill={night ? "#4A4034" : "#9A8466"} />
      )}
      {/* đám ma lội nước: bóng người khiêng quan tài đi xa dần */}
      {has("funeral") && (
        <g transform={`translate(${640 - Math.min(f * 0.6, 160)} 1520) scale(1.5)`}>
          <rect x={-160} y={-170} width={320} height={60} rx={10} fill="#3A2A20" stroke={LINE} strokeWidth={4} />
          <line x1={-220} y1={-110} x2={220} y2={-110} stroke="#5A4A30" strokeWidth={10} />
          {[-180, -60, 60, 180].map((x, i) => (
            <g key={i} transform={`translate(${x} ${Math.sin(f / 9 + i) * 3})`}>
              <circle cx={0} cy={-136} r={20} fill="#3A3430" />
              <path d="M-26 -116 L26 -116 L22 -20 L-22 -20Z" fill={i % 2 ? "#5A5248" : "#4A443C"} />
              <path d="M-30 -150 L30 -150 L0 -186Z" fill="#8A7A5A" opacity={i === 1 ? 1 : 0} />
            </g>
          ))}
          <ellipse cx={0} cy={-18} rx={260} ry={14} fill="#C8A884" opacity={0.5} />
        </g>
      )}
      {night && <Dem />}
      {has("birds") && BIRDS_BAMBOO.map(([x, y, k, s], i) => (
        <g key={i}>
          {k === "b" ? <BimBip x={x} y={y} s={s} i={i} flip={i % 2 === 1} eyes={has("eyes")} open={has("cry")} /> : <LeLe x={x} y={y + 20} s={s} i={i} flip={i % 2 === 0} eyes={has("eyes")} open={has("cry")} />}
          {has("cry") && i % 3 === 0 && <Keu x={x + (i % 2 ? -40 : 40) * s} y={y - 40} i={i} />}
        </g>
      ))}
      {has("fly") && Array.from({ length: 14 }).map((_, i) => {
        const t = ((f * 2 + i * 60) % 900) / 900;
        const x = 1150 - t * 1300 + (i % 3) * 40;
        const y = 300 + ((i * 71) % 500) + Math.sin(f / 5 + i) * 10;
        const wing = Math.sin(f / 2 + i) * 22;
        return <path key={i} d={`M${x - 34} ${y - wing} Q${x - 10} ${y - 6} ${x} ${y} Q${x + 10} ${y - 6} ${x + 34} ${y - wing}`} stroke={night ? "#0A0A0A" : "#3A2A20"} strokeWidth={6} fill="none" />;
      })}
      {has("fog") && <rect x={0} y={1000} width={W} height={400} fill="#E8E8E0" opacity={0.25} />}
      {has("rain") && <Mua />}
    </g>
  );
};

/* ---------- Bối cảnh 5: bãi tha ma đầu làng ---------- */

export const Mo: React.FC<{ x: number; y: number; s?: number; fresh?: boolean; stone?: boolean }> = ({ x, y, s = 1, fresh, stone }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={170} ry={30} fill="#000" opacity={0.2} />
    <path d="M-160 0 Q-150 -110 0 -120 Q150 -110 160 0Z" fill={fresh ? "#8A6A48" : "#6E8A4A"} stroke={LINE} strokeWidth={4} />
    {!fresh && Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-130 + i * 28} ${-20 - Math.sin(i / 3) * 70} q6 -14 12 0`} stroke="#4E6A32" strokeWidth={4} fill="none" />)}
    {fresh && Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={-110 + i * 30} cy={-30 - Math.sin(i / 2.4) * 60} rx={14} ry={8} fill="#6A4E34" />)}
    {stone && (
      <g>
        <rect x={-40} y={-180} width={80} height={110} rx={10} fill="#9A9890" stroke={LINE} strokeWidth={4} />
        <path d="M-22 -150 h44 M-22 -130 h44 M-22 -110 h30" stroke="#6A6860" strokeWidth={4} />
      </g>
    )}
  </g>
);

/** Bãi tha ma giữa đồng: mộ đất, bờ ruộng, lũy tre xa.
 *  variant: grave (mộ mới đắp, hương) · dig (huyệt đào, quan tài cạnh huyệt) · birds (chim đậu kín bờ ruộng quanh huyệt) · cry · flood (ruộng ngập) ·
 *           old (mộ cũ có bia) · lamp (ngọn đèn dầu cháy trên mộ cũ) · night · moon · ken (rạp nhỏ bên mộ cho phường kèn) */
export const BaiThaMa: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const sky = night ? ["#2E3850", "#4E5870"] : ["#A0B4C0", "#E8E4D0"];
  return (
    <g>
      <defs>
        <linearGradient id="bm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bm-sky)" />
      {has("moon") && <circle cx={820} cy={300} r={70} fill="#F0EAC8" />}
      {has("moon") && <circle cx={820} cy={300} r={200} fill="#F0EAC8" opacity={0.08} />}
      <LuyTre top={820} bottom={1040} dark={night} />
      {/* đồng ruộng */}
      <path d="M0 1030 L1080 1010 L1080 1920 L0 1920Z" fill={has("flood") ? "#8A7A62" : night ? "#3E4A34" : "#8AA058"} />
      {has("flood") && Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${(i * 131) % 1080} ${1080 + ((i * 89) % 300)} q40 -8 90 0`} stroke="#C8B494" strokeWidth={4} fill="none" opacity={0.5} />)}
      {/* bờ ruộng */}
      {[1120, 1280, 1500].map((y, k) => <path key={k} d={`M0 ${y} Q540 ${y - 30} 1080 ${y - 10}`} stroke={night ? "#2E3A26" : "#6E8444"} strokeWidth={22} fill="none" />)}
      {/* mộ xa, mộ gần */}
      <Mo x={140} y={1150} s={0.45} stone />
      <Mo x={420} y={1130} s={0.4} />
      <Mo x={930} y={1160} s={0.5} stone />
      <Mo x={720} y={1240} s={0.55} />
      {has("old") || has("lamp") ? <Mo x={540} y={1560} s={1.4} stone /> : null}
      {has("grave") && (
        <g>
          <Mo x={520} y={1520} s={1.3} fresh />
          <g transform="translate(520 1560)">
            <path d="M-36 0 L36 0 Q30 -34 0 -36 Q-30 -34 -36 0Z" fill="#8A6A4A" stroke={LINE} strokeWidth={3} />
            {[-12, 0, 12].map((dx) => <line key={dx} x1={dx} y1={-34} x2={dx * 1.5} y2={-120} stroke="#9A3A22" strokeWidth={4} />)}
            {[0, 1].map((k) => <path key={k} d={`M${k * 10} -124 q${12 + Math.sin(f / 14 + k) * 10} -50 0 -100`} stroke="#E8E4DA" strokeWidth={3} fill="none" opacity={0.4} />)}
          </g>
        </g>
      )}
      {has("dig") && (
        <g>
          <path d="M260 1500 L800 1500 L760 1600 L300 1600Z" fill="#2A1C12" stroke={LINE} strokeWidth={4} />
          <path d="M800 1500 Q900 1420 1000 1500 Q960 1540 820 1530Z" fill="#7A5A3A" stroke={LINE} strokeWidth={4} />
          <path d="M140 1500 Q200 1430 270 1500Z" fill="#7A5A3A" stroke={LINE} strokeWidth={4} />
          <g transform="translate(330 1700)">
            <path d="M0 0 Q-10 -70 30 -80 L380 -80 Q410 -70 400 0Z" fill="#5A3A2A" stroke={LINE} strokeWidth={4} />
            <path d="M30 -60 L370 -60" stroke="#3A2618" strokeWidth={4} />
          </g>
          <line x1={980} y1={1520} x2={1040} y2={1300} stroke="#7A6A4A" strokeWidth={8} />
          <path d="M970 1520 L996 1520 L1000 1570 L966 1570Z" fill="#8A8E90" stroke={LINE} strokeWidth={3} />
        </g>
      )}
      {has("ken") && (
        <g>
          <path d="M680 1240 L1060 1240 L1080 1300 L660 1300Z" fill="#F0ECE0" stroke={LINE} strokeWidth={4} />
          {[690, 1050].map((x) => <line key={x} x1={x} y1={1240} x2={x} y2={1480} stroke="#8A7A5A" strokeWidth={8} />)}
        </g>
      )}
      {night && <Dem />}
      {has("lamp") && (
        <g>
          <DenDau x={540} y={1440} s={0.85} oil={0.7} />
          <Glow x={540} y={1360} r={560} />
        </g>
      )}
      {has("birds") && Array.from({ length: 22 }).map((_, i) => {
        const row = i % 2;
        const x = 30 + ((i * 97) % 1020);
        const y = row ? 1272 - Math.sin(x / 340) * 10 : 1112 - Math.sin(x / 340) * 10;
        return i % 4 === 0 ? <BimBip key={i} x={x} y={y - 26} s={0.75} i={i} flip={i % 3 === 0} open={has("cry")} /> : <LeLe key={i} x={x} y={y - 18} s={0.8} i={i} flip={i % 2 === 0} open={has("cry")} />;
      })}
    </g>
  );
};

/* ---------- Bối cảnh 6: trong nhà anh Ếch ---------- */

/** Gian nhà tranh anh Ếch: vách đất, cửa liếp tre có then cài, bàn gỗ với đèn dầu, giường tre (người nằm: actor lie x≈0.66, y≈1500).
 *  variant: night · barred (then cài ngang cửa) · lamp (đèn sáng) · full (sáng sớm, đèn đầy ắp dầu không ai châm) · shadow (bóng người gánh đòn gánh qua khe liếp) · mother (bà mẹ lòa ngồi giường: dùng actor) */
export const NhaEch: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const lamp = has("lamp");
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#3A2E24" : "#8A6E50"} />
      {/* vách đất trát rơm */}
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${(i * 71) % 1080} ${200 + ((i * 113) % 900)} l24 -6`} stroke={night ? "#2A2018" : "#6E563C"} strokeWidth={4} />)}
      {/* xà, kèo, mái rạ nhìn từ trong */}
      <path d="M0 0 L1080 0 L1080 220 L0 220Z" fill={night ? "#2A2018" : "#6A5232"} />
      <line x1={0} y1={220} x2={1080} y2={220} stroke="#4A3620" strokeWidth={22} />
      {[200, 540, 880].map((x) => <path key={x} d={`M${x} 220 L${x + 60} 0`} stroke="#4A3620" strokeWidth={14} />)}
      {/* cửa liếp tre bên trái */}
      <g transform="translate(90 520)">
        <rect x={0} y={0} width={330} height={780} fill={night ? "#1A120C" : "#C8C0A0"} />
        {Array.from({ length: 11 }).map((_, i) => <rect key={i} x={i * 30} y={0} width={24} height={780} fill={night ? "#4A3A26" : "#9A8256"} stroke={LINE} strokeWidth={2} />)}
        {/* khe sáng giữa nan */}
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={24 + i * 30} y={0} width={6} height={780} fill={night ? "#7A8AB0" : "#FFF0C8"} opacity={has("full") ? 0.9 : night ? 0.35 : 0.6} />)}
        {/* bóng người gánh đòn gánh ngoài cửa, hắt qua khe */}
        {has("shadow") && (
          <g opacity={0.85}>
            <rect x={110} y={120} width={110} height={620} fill="#0A0806" />
            <circle cx={165} cy={90} r={50} fill="#0A0806" />
            <path d="M-20 170 L350 150" stroke="#0A0806" strokeWidth={18} />
            {[0, 330].map((x) => <rect key={x} x={x - 30} y={230} width={60} height={110} fill="#0A0806" />)}
          </g>
        )}
        <rect x={0} y={0} width={330} height={780} fill="none" stroke={LINE} strokeWidth={8} />
        {/* then cài */}
        {has("barred") && <rect x={-30} y={380} width={390} height={34} rx={8} fill="#7A5A36" stroke={LINE} strokeWidth={4} />}
        {has("barred") && [-30, 330].map((x) => <rect key={x} x={x} y={366} width={30} height={62} fill="#5A3E24" stroke={LINE} strokeWidth={3} />)}
      </g>
      {/* nền đất */}
      <path d="M0 1300 L1080 1300 L1080 1920 L0 1920Z" fill={night ? "#2A2018" : "#7A6046"} />
      {/* giường tre (phải) */}
      <g transform="translate(560 1420)">
        <path d="M0 0 L500 0 L520 60 L-20 60Z" fill="#A8925A" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 44} y1={2} x2={i * 44 - 10} y2={58} stroke="#8A7444" strokeWidth={3} />)}
        {[-10, 500].map((x) => <rect key={x} x={x} y={60} width={24} height={130} fill="#8A7444" stroke={LINE} strokeWidth={3} />)}
        <path d="M20 -40 Q100 -70 200 -40 L200 0 L20 0Z" fill="#7A6A5A" stroke={LINE} strokeWidth={3} opacity={0.9} />
        {/* chăn */}
        <path d="M220 -10 Q340 -50 500 -16 L500 4 L220 4Z" fill="#5A4A6A" stroke={LINE} strokeWidth={3} />
      </g>
      {/* bàn gỗ, đèn dầu */}
      <g transform="translate(520 1360)">
        <rect x={-120} y={-20} width={240} height={26} fill="#6A4A2E" stroke={LINE} strokeWidth={4} />
        {[-100, 90].map((x) => <rect key={x} x={x} y={6} width={18} height={180} fill="#5A3E24" stroke={LINE} strokeWidth={3} />)}
      </g>
      <DenDau x={520} y={1340} s={0.75} oil={has("full") ? 1 : lamp ? 0.5 : 0.05} flame={lamp ? 1 : 0} />
      {has("full") && (
        <g style={{ mixBlendMode: "screen" }}>
          {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${120 + i * 54} 520 L${400 + i * 90} 1500 L${430 + i * 90} 1500 L${126 + i * 54} 520Z`} fill="#FFE8B0" opacity={0.08} />)}
        </g>
      )}
      {night && <rect width={W} height={H} fill="#1A2440" opacity={lamp ? 0.35 : 0.55} style={{ mixBlendMode: "multiply" }} />}
      {lamp && <Glow x={520} y={1240} r={700} />}
      {has("shadow") && <rect x={90} y={520} width={330} height={780} fill="#7A8AB0" opacity={0.05 + Math.max(0, Math.sin(f / 20)) * 0.04} />}
    </g>
  );
};

/* ---------- Cận cảnh ---------- */

export const Bg: React.FC<{ c: string; light?: string; lx?: number; ly?: number; k?: number }> = ({ c, light = "#FFC060", lx = 540, ly = 900, k = 0.16 }) => (
  <g>
    <rect width={W} height={H} fill={c} />
    <ellipse cx={lx} cy={ly} rx={720} ry={640} fill={light} opacity={k} />
    <defs>
      <radialGradient id="v12vig" cx="50%" cy="50%" r="70%">
        <stop offset="55%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.85} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#v12vig)" />
  </g>
);

/** Chiếu cói phẳng (cận), sọc đan. */
const ChieuPhang: React.FC<{ d: string; id: string }> = ({ d, id }) => (
  <g>
    <defs>
      <pattern id={id} width="34" height="34" patternUnits="userSpaceOnUse">
        <rect width="34" height="34" fill="#C8B47A" />
        <path d="M0 8 H34 M0 25 H34" stroke="#A89458" strokeWidth={5} />
        <path d="M8 0 V34 M25 0 V34" stroke="#B8A468" strokeWidth={2} opacity={0.5} />
      </pattern>
    </defs>
    <path d={d} fill={`url(#${id})`} stroke={LINE} strokeWidth={5} />
  </g>
);

/** Canh một: mép chiếu lật, bàn chân trắng bệch thò ra, đèn dầu hắt. */
const ChanChieu: React.FC = () => {
  const f = useCurrentFrame();
  const flap = Math.max(0, Math.sin(f / 8)) * 40;
  return (
    <g>
      <Bg c="#141820" lx={200} ly={1300} />
      {/* mặt phản */}
      <path d="M0 1180 L1080 1060 L1080 1700 L0 1820Z" fill="#4A3020" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M0 ${1330 + k * 120} L1080 ${1210 + k * 120}`} stroke="#3A2416" strokeWidth={4} />)}
      {/* chiếu phủ ống chân */}
      <ChieuPhang id="cc-ch" d={`M-40 760 Q300 640 560 700 Q620 ${820 - flap} 640 ${1000 - flap} Q560 1240 -40 1360Z`} />
      {/* bàn chân trắng bệch, gầy, nhăn nước */}
      <g transform="translate(560 1010) rotate(-14)">
        <path d="M0 -70 Q120 -110 250 -80 Q330 -60 340 -10 Q330 40 250 50 Q120 70 0 60Z" fill={PALE} stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={330 - k * 8} cy={-46 + k * 22} rx={20 - k * 1.5} ry={14} fill="#B8C4C8" stroke={LINE} strokeWidth={3} />)}
        {[0, 1, 2, 3, 4].map((k) => <ellipse key={`n${k}`} cx={340 - k * 8} cy={-48 + k * 22} rx={7} ry={5} fill="#9AA4B0" />)}
        {[60, 120, 180].map((x) => <path key={x} d={`M${x} -60 q10 50 0 100`} stroke="#A0ACB0" strokeWidth={3} fill="none" />)}
        <path d="M20 40 Q140 56 260 30" stroke="#8A989C" strokeWidth={3} fill="none" />
      </g>
      {/* mép chiếu lật trong gió */}
      <path d={`M460 690 Q600 ${640 - flap} 700 ${720 - flap * 1.4} L640 ${1000 - flap}Z`} fill="#B8A468" stroke={LINE} strokeWidth={4} />
      <rect width={W} height={H} fill="#3A4A7A" opacity={0.25} style={{ mixBlendMode: "multiply" }} />
      <Glow x={140} y={1400} r={700} k={0.9} />
    </g>
  );
};

/** Canh hai: nước rỉ từ gầm phản thành vệt, bò về đôi chân trần anh Ếch đang ngồi. */
const VetNuoc: React.FC = () => {
  const f = useCurrentFrame();
  const grow = Math.min(1, f / 120);
  return (
    <g>
      <Bg c="#1A1814" lx={300} ly={600} k={0.12} />
      {/* nền đất ngõ */}
      <rect x={0} y={0} width={W} height={H} fill="#3A3024" opacity={0.85} />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 131) % 1080} cy={(i * 271) % 1920} r={4 + (i % 4)} fill="#2A2218" />)}
      {/* gầm phản, chân phản (trên trái) */}
      <path d="M-20 -20 L700 -20 L640 380 L-20 460Z" fill="#1A120C" />
      <rect x={520} y={-20} width={50} height={400} fill="#4A3020" stroke={LINE} strokeWidth={4} />
      <path d="M-20 380 L640 360" stroke="#5A3A24" strokeWidth={30} />
      {/* mép chiếu buông */}
      <path d="M-20 300 Q300 360 620 330 L600 420 Q300 450 -20 400Z" fill="#B8A468" stroke={LINE} strokeWidth={4} />
      {/* vệt nước bò dài */}
      <path d={`M380 430 Q420 ${700} 520 ${900} Q640 1120 ${600 + 120 * grow} ${1100 + 420 * grow}`} stroke="#5A6A80" strokeWidth={46} fill="none" strokeLinecap="round" opacity={0.85} />
      <path d={`M380 430 Q420 700 520 900 Q640 1120 ${600 + 120 * grow} ${1100 + 420 * grow}`} stroke="#A0B4C8" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5} />
      <ellipse cx={600 + 120 * grow} cy={1100 + 420 * grow} rx={40} ry={18} fill="#5A6A80" opacity={0.9} />
      {/* đôi chân trần anh Ếch ngồi bó gối (dưới phải), quần xắn */}
      <g transform="translate(700 1560)">
        <path d="M0 -300 L120 -300 L130 -40 L10 -40Z" fill="#3A3A40" stroke={LINE} strokeWidth={4} />
        <path d="M170 -300 L290 -300 L280 -40 L160 -40Z" fill="#3A3A40" stroke={LINE} strokeWidth={4} />
        <path d="M10 -40 L130 -40 L140 100 Q80 130 0 110Z" fill={SKIN} stroke={LINE} strokeWidth={4} />
        <path d="M160 -40 L280 -40 L290 100 Q220 130 150 110Z" fill={SKIN} stroke={LINE} strokeWidth={4} />
        {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={10 + k * 26} cy={116} rx={12} ry={9} fill={SKIN} stroke={LINE} strokeWidth={2} />)}
        {[0, 1, 2, 3, 4].map((k) => <ellipse key={`b${k}`} cx={160 + k * 26} cy={116} rx={12} ry={9} fill={SKIN} stroke={LINE} strokeWidth={2} />)}
        {/* run rẩy: ngón chân co */}
        <path d={`M0 ${100 + Math.sin(f / 2) * 2} q60 10 140 0`} stroke="#A07A5A" strokeWidth={3} fill="none" />
      </g>
      <rect width={W} height={H} fill="#3A4A7A" opacity={0.3} style={{ mixBlendMode: "multiply" }} />
      <Glow x={980} y={300} r={600} k={0.6} />
    </g>
  );
};

/** Chiếu lệch ở đầu phản: lộ mớ tóc ướt bết, nhỏ nước. */
const TocUot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#12161E" lx={800} ly={1200} />
      <path d="M0 1000 L1080 900 L1080 1500 L0 1600Z" fill="#4A3020" stroke={LINE} strokeWidth={5} />
      <path d="M0 1600 L1080 1500 L1080 1560 L0 1660Z" fill="#3A2416" stroke={LINE} strokeWidth={4} />
      <ChieuPhang id="tu-ch" d="M260 560 Q700 470 1120 520 L1120 1360 Q700 1420 300 1300 Q200 1000 260 560Z" />
      {/* tóc đen bết ướt tràn ra mép chiếu, rủ xuống mép phản */}
      {Array.from({ length: 22 }).map((_, i) => {
        const y0 = 800 + i * 18;
        const sw = Math.sin(f / 24 + i) * 3;
        return <path key={i} d={`M300 ${y0} Q160 ${y0 + 60} 120 ${1300 + (i % 5) * 30} Q${100 + sw} ${1500 + (i % 4) * 40} ${90 + (i % 3) * 20 + sw} ${1640 + (i % 6) * 26}`} stroke={i % 3 ? "#0C0A0A" : "#1E1C20"} strokeWidth={9} fill="none" />;
      })}
      <path d="M300 820 Q240 900 260 1180" stroke="#2A2A34" strokeWidth={4} fill="none" opacity={0.6} />
      {/* giọt nước từ đuôi tóc */}
      {[0, 1, 2, 3].map((k) => {
        const t = ((f * 1.5 + k * 25) % 70) / 70;
        return <ellipse key={k} cx={100 + k * 22} cy={1700 + t * 180} rx={6} ry={11} fill="#9AB4C8" opacity={1 - t} />;
      })}
      <ellipse cx={140} cy={1900} rx={120} ry={20} fill="#3A4A5A" opacity={0.6} />
      <rect width={W} height={H} fill="#3A4A7A" opacity={0.3} style={{ mixBlendMode: "multiply" }} />
      <Glow x={900} y={1500} r={600} k={0.55} />
    </g>
  );
};

/** Gần canh ba: đèn dầu leo lét cạn dầu, chai dầu rót dở bên cạnh. */
const DenCan: React.FC = () => {
  const f = useCurrentFrame();
  const flame = Math.max(0.12, 0.6 - f / 240) * (0.8 + Math.abs(Math.sin(f / 4)) * 0.3);
  return (
    <g>
      <Bg c="#0E1018" lx={540} ly={900} k={0.1 * flame + 0.04} />
      <path d="M0 1500 L1080 1460 L1080 1920 L0 1920Z" fill="#2A2018" />
      <DenDau x={540} y={1460} s={3.2} oil={0.03} flame={flame} />
      {/* chai dầu nằm đổ, hết dầu */}
      <g transform="translate(860 1500) rotate(-70)">
        <rect x={-40} y={-160} width={80} height={160} rx={18} fill="#6A8A80" opacity={0.6} stroke={LINE} strokeWidth={4} />
        <rect x={-16} y={-200} width={32} height={44} fill="#6A8A80" opacity={0.6} stroke={LINE} strokeWidth={4} />
        <rect x={-14} y={-214} width={28} height={16} fill="#8A6A4A" stroke={LINE} strokeWidth={3} />
      </g>
      <Glow x={540} y={1000} r={700} k={flame} />
    </g>
  );
};

/** Trong bóng tối, dưới mép chiếu: nửa mặt dưới, cằm, đôi môi tím đang mấp máy. */
const MoiTim: React.FC = () => {
  const f = useCurrentFrame();
  const mouth = Math.abs(Math.sin(f / 6)) * 10;
  return (
    <g>
      <rect width={W} height={H} fill="#06080C" />
      <g transform="translate(540 1100)">
        {/* cằm, má dưới (mờ trong tối) */}
        <path d="M-300 -260 Q-310 120 -120 260 Q0 320 120 260 Q310 120 300 -260Z" fill={PALE} stroke={LINE} strokeWidth={6} opacity={0.85} />
        <path d="M-300 -60 Q-200 -40 -160 -120" stroke="#A8B4B8" strokeWidth={4} fill="none" />
        <path d="M300 -60 Q200 -40 160 -120" stroke="#A8B4B8" strokeWidth={4} fill="none" />
        {/* môi tím */}
        <path d={`M-110 40 Q-50 ${18 - mouth / 2} 0 26 Q50 ${18 - mouth / 2} 110 40 Q50 ${70 + mouth} 0 ${74 + mouth} Q-50 ${70 + mouth} -110 40Z`} fill="#5A4A78" stroke={LINE} strokeWidth={5} />
        <path d={`M-96 40 Q0 ${46 + mouth / 2} 96 40`} stroke="#241A30" strokeWidth={5 + mouth / 2} fill="none" />
        {/* nước đọng, giọt trên cằm */}
        {[[-180, 120], [150, 160], [-40, 230]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y + ((f + i * 20) % 60) * 0.6} rx={7} ry={11} fill="#B4C8D8" opacity={0.7} />)}
      </g>
      {/* mép chiếu che phần trên mặt */}
      <ChieuPhang id="mt-ch" d="M-40 -40 L1120 -40 L1120 860 Q540 960 -40 880Z" />
      <path d="M-40 880 Q540 960 1120 860" stroke="#7A6A3A" strokeWidth={10} fill="none" />
      <rect width={W} height={H} fill="#1A2440" opacity={0.55} style={{ mixBlendMode: "multiply" }} />
      <rect width={W} height={H} fill="#000" opacity={0.25} />
      <Glow x={-60} y={1400} r={760} k={0.35} />
    </g>
  );
};

/** Lần lộ mặt duy nhất: chiếu trượt xuống, mặt anh Dầu tái, ướt, mắt mở nhìn thẳng. Không máu, không méo. */
const MatDau: React.FC = () => {
  const f = useCurrentFrame();
  const slide = Math.min(1, f / 50);
  const blink = 0; // không chớp mắt
  return (
    <g>
      <rect width={W} height={H} fill="#080A10" />
      <g transform="translate(540 860)">
        {/* tóc ướt bết trên mặt phản */}
        <path d="M-330 -120 Q-360 -440 0 -470 Q360 -440 330 -120 Q300 -300 0 -310 Q-300 -300 -330 -120Z" fill="#0C0A0C" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-300 + i * 70} -300 Q${-330 + i * 76} 0 ${-360 + i * 88} 260`} stroke="#0C0A0C" strokeWidth={12} fill="none" opacity={i === 0 || i === 8 ? 1 : 0} />)}
        {/* tai, mặt */}
        <ellipse cx={-312} cy={10} rx={34} ry={66} fill={PALE} stroke={LINE} strokeWidth={5} />
        <ellipse cx={312} cy={10} rx={34} ry={66} fill={PALE} stroke={LINE} strokeWidth={5} />
        <path d="M-300 -200 Q-310 240 -120 380 Q0 430 120 380 Q310 240 300 -200 Q260 -300 0 -310 Q-260 -300 -300 -200Z" fill={PALE} stroke={LINE} strokeWidth={6} />
        {/* lọn tóc bết xuống trán */}
        {[-170, 30, 150].map((x, i) => <path key={i} d={`M${x} -300 Q${x - 30} -210 ${x + (i % 2 ? 26 : -22)} -136`} stroke="#0C0A0C" strokeWidth={8} fill="none" strokeLinecap="round" />)}
        {/* quầng mắt thâm xanh */}
        {[-130, 130].map((x) => <ellipse key={x} cx={x} cy={-10} rx={92} ry={66} fill="#9AA6B4" opacity={0.6} />)}
        {/* mắt mở, nhìn thẳng */}
        {[-130, 130].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={-10} rx={64} ry={38 - blink} fill="#E4E8E6" stroke={LINE} strokeWidth={5} />
            <circle cx={x} cy={-8} r={26} fill="#2A2A30" />
            <circle cx={x} cy={-8} r={13} fill="#060608" />
            <circle cx={x + 8} cy={-16} r={5} fill="#FFFFFF" opacity={0.7} />
            <path d={`M${x - 66} -30 Q${x} -66 ${x + 66} -30`} stroke={LINE} strokeWidth={7} fill="none" />
          </g>
        ))}
        <path d="M-200 -110 Q-130 -126 -60 -110 M60 -110 Q130 -126 200 -110" stroke="#1A1618" strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d="M0 0 L-16 120 Q0 134 20 122" stroke="#9AA4AC" strokeWidth={6} fill="none" />
        {/* môi tím khép */}
        <path d="M-80 210 Q0 196 80 210 Q0 234 -80 210Z" fill="#5A4A78" stroke={LINE} strokeWidth={5} />
        {/* nước trên mặt */}
        {[[-220, 100], [200, 60], [-60, 300], [100, 280], [240, -160]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y + ((f * 0.7 + i * 17) % 50)} rx={8} ry={13} fill="#C4D4E0" opacity={0.75} />)}
      </g>
      {/* chiếu đang trượt xuống dưới cằm */}
      <ChieuPhang id="md-ch" d={`M-40 ${1300 + slide * 360} Q540 ${1220 + slide * 360} 1120 ${1300 + slide * 360} L1120 2000 L-40 2000Z`} />
      <rect width={W} height={H} fill="#2A3A6A" opacity={0.3} style={{ mixBlendMode: "multiply" }} />
      <Glow x={-40} y={1500} r={800} k={0.35} />
    </g>
  );
};

/** Nhìn từ trên xuống lúc sáng sớm: tấm phản, chiếu đắp lại ngay ngắn, vòng dấu chân trần ướt quanh phản. */
const VongChanTop: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#8A7660" />
    {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 131) % 1080} cy={(i * 271) % 1920} r={5 + (i % 4)} fill="#7A6650" />)}
    <rect x={250} y={420} width={580} height={1080} fill="#5A3A24" stroke={LINE} strokeWidth={6} />
    {[1, 2, 3].map((k) => <line key={k} x1={250 + k * 145} y1={420} x2={250 + k * 145} y2={1500} stroke="#4A2E1C" strokeWidth={4} />)}
    <ChieuPhang id="vc-ch" d="M290 470 Q540 440 790 470 Q810 960 790 1450 Q540 1480 290 1450 Q270 960 290 470Z" />
    <path d="M290 470 Q540 440 790 470" stroke="#9A3A2A" strokeWidth={10} fill="none" opacity={0.6} />
    <VongChan cx={540} cy={960} rx={400} ry={680} n={26} s={1.6} />
    <rect width={W} height={H} fill="#FFD8A0" opacity={0.12} style={{ mixBlendMode: "screen" }} />
  </g>
);

/** Thùng dầu đổ nghiêng trên mặt cầu tre ngập, váng dầu, mưa rơi, không người. */
const ThungDo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#2A2420" />
      <rect x={0} y={0} width={W} height={H} fill="#4A3A30" />
      {Array.from({ length: 20 }).map((_, i) => {
        const t = ((f * 3 + i * 90) % 1400) / 1400;
        return <path key={i} d={`M${-200 + t * 1500} ${80 + ((i * 97) % 1800)} q50 -10 110 0`} stroke="#7A6656" strokeWidth={4} fill="none" opacity={0.6} />;
      })}
      {/* ba cây tre mặt cầu chìm nửa */}
      {[0, 70, 140].map((d) => <path key={d} d={`M-40 ${1180 + d} L1120 ${880 + d}`} stroke="#8A7650" strokeWidth={46} opacity={0.85} />)}
      <path d="M-40 1260 L1120 960" stroke="#5A4A3A" strokeWidth={200} opacity={0.35} />
      {/* váng dầu cầu vồng */}
      {[["#7A6AA0", 0], ["#6AA08A", 30], ["#C8A050", 60]].map(([c, d], i) => <ellipse key={i} cx={560 + Number(d)} cy={1500 + Number(d)} rx={300 - Number(d) * 2} ry={60} fill={String(c)} opacity={0.18} />)}
      {/* thùng dầu lật */}
      <g transform="translate(440 1080) rotate(-78)">
        <rect x={-80} y={-110} width={160} height={220} rx={12} fill="#8A8E90" stroke={LINE} strokeWidth={6} />
        <rect x={-80} y={-70} width={160} height={16} fill="#6A6E70" />
        <ellipse cx={0} cy={-110} rx={80} ry={22} fill="#3A3E40" stroke={LINE} strokeWidth={5} />
      </g>
      <path d="M400 1000 Q300 1080 260 1200 Q360 1180 420 1120Z" fill="#C89A3A" opacity={0.7} />
      {/* quang gánh đứt, dây buông xuống nước */}
      <path d="M560 1000 Q620 1100 600 1260" stroke="#6A5A3A" strokeWidth={6} fill="none" />
      <path d="M700 900 L960 840" stroke="#B89A5A" strokeWidth={22} strokeLinecap="round" />
      {/* vòng sóng mưa */}
      {Array.from({ length: 10 }).map((_, i) => {
        const t = ((f + i * 13) % 40) / 40;
        return <ellipse key={i} cx={(i * 211) % 1080} cy={1300 + ((i * 157) % 600)} rx={10 + t * 50} ry={3 + t * 12} fill="none" stroke="#C8B8A8" strokeWidth={3} opacity={1 - t} />;
      })}
      <rect width={W} height={H} fill="#3A4A7A" opacity={0.35} style={{ mixBlendMode: "multiply" }} />
      <Mua n={80} />
    </g>
  );
};

/** Cành tre sương sớm: bìm bịp và hai con le le đồng loạt há mỏ kêu như kèn trống. */
const ChimKeu: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#C8CCC4" />
      <ellipse cx={540} cy={700} rx={800} ry={600} fill="#F4F0E0" opacity={0.6} />
      <BuiTre x={-40} base={2000} h={1700} lean={0.3} n={4} />
      <path d={`M-40 1180 Q540 ${1080 + Math.sin(f / 30) * 8} 1120 1160`} stroke="#6E8A3E" strokeWidth={22} fill="none" />
      <path d="M200 1140 l0 -8 M520 1112 l0 -8 M820 1126 l0 -8" stroke="#4A5E2A" strokeWidth={10} />
      <BimBip x={560} y={1070} s={3.4} open i={1} />
      <Keu x={760} y={900} i={1} />
      <LeLe x={210} y={1110} s={2.6} open i={2} />
      <Keu x={360} y={1000} i={4} />
      <LeLe x={900} y={1120} s={2.4} flip open i={3} />
      <Keu x={720} y={1010} i={6} />
      <rect x={0} y={1500} width={W} height={420} fill="#E8E8E0" opacity={0.4} />
    </g>
  );
};

/** Sáng sớm: cái đèn dầu trên bàn nhà anh Ếch đầy ắp dầu, không ai châm; nắng qua khe liếp. */
const DenDay: React.FC = () => (
  <g>
    <Bg c="#4A3A2A" light="#FFE8B0" lx={300} ly={600} k={0.25} />
    <rect x={0} y={1480} width={W} height={440} fill="#6A4A2E" />
    <path d="M0 1480 L1080 1480" stroke={LINE} strokeWidth={6} />
    {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-100 + i * 120} 0 L${300 + i * 200} 1480 L${330 + i * 200} 1480 L${-80 + i * 120} 0Z`} fill="#FFE8B0" opacity={0.1} />)}
    <DenDau x={540} y={1500} s={3.2} oil={1} flame={0} />
    {/* dầu đầy tràn ngấn miệng */}
    <ellipse cx={540} cy={1250} rx={70} ry={10} fill="#E0B050" opacity={0.6} />
  </g>
);

const CLOSEUP12_LIST: Record<string, [string, React.FC]> = {
  chanChieu: ["canh một: mép chiếu lật, bàn chân trắng bệch thò ra, đèn dầu hắt", ChanChieu],
  vetNuoc: ["canh hai: nước rỉ từ gầm phản thành vệt bò về đôi chân trần anh Ếch", VetNuoc],
  tocUot: ["chiếu lệch đầu phản: mớ tóc ướt bết rủ xuống, nhỏ nước", TocUot],
  denCan: ["đèn dầu leo lét cạn dầu, chai dầu đổ hết", DenCan],
  moiTim: ["trong tối dưới mép chiếu: nửa mặt dưới, môi tím mấp máy", MoiTim],
  matDau: ["lộ mặt (một lần): mặt anh Dầu tái, ướt, mắt mở nhìn thẳng, chiếu trượt xuống", MatDau],
  vongChan: ["từ trên xuống, sáng sớm: chiếu đắp ngay ngắn, vòng dấu chân trần ướt quanh phản", VongChanTop],
  thungDo: ["thùng dầu lật trên mặt cầu tre ngập, váng dầu, mưa, không người", ThungDo],
  chimKeu: ["cành tre sương sớm: bìm bịp và le le há mỏ kêu như kèn trống", ChimKeu],
  denDay: ["sáng sớm: đèn dầu đầy ắp dầu không ai châm, nắng qua khe liếp", DenDay],
};
export const CLOSEUP12 = Object.keys(CLOSEUP12_LIST);
export const CLOSEUP12_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP12_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup12: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP12_LIST[item]?.[1];
  return C ? <C /> : null;
};
