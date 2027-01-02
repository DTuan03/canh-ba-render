import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Bg, Glow } from "./Scenery12";

/* "Vay Bà mà không trả" (truyện đơn, nhân quả báo ứng, Từ Sơn – Bắc Ninh 1999–2000):
 * chợ vải Ninh Hiệp, đền Bà Chúa Kho trên sườn núi Kho (ngoài cổng và sân đền), gian kho vải nhà người kể
 * (đầy hàng · nồm mốc · đêm · giấc mơ ánh vàng · sáng thơm trầm), đường tỉnh và mảnh đất, nhà cô Nụ ở Lạng Giang, các cận cảnh.
 * Luật hình mục 02: ba lớp, nhiều đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ.
 * BÀ: chưa có nguồn hình tượng → chỉ vẽ BÓNG người phụ nữ ngồi quay lưng trong quầng sáng, KHÔNG mặt, mũ, áo cụ thể (2B-2). */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const Nen: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;
const DO = "#B8241E";
const VANG = "#E8B83A";

/* Lớp đêm */
const Dem: React.FC<{ k?: number; c?: string }> = ({ k = 0.2, c = "#5A6AA8" }) => (
  <g>
    <rect width={W} height={H} fill={c} style={{ mixBlendMode: "multiply" }} />
    <rect width={W} height={H} fill="#040814" opacity={k} />
  </g>
);

/* Bụi lấp lánh trong nắng */
const Bui: React.FC<{ x0: number; y0: number; w: number; h: number; n?: number; c?: string; op?: number }> = ({ x0, y0, w, h, n = 14, c = "#FFF6D8", op = 0.6 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} cx={x0 + ((i * 97 + f * 0.7) % w)} cy={y0 + ((i * 131 + f * 0.45 + Math.sin(f / 20 + i) * 20) % h)} r={2 + (i % 3)} fill={c} opacity={op * (0.5 + 0.5 * Math.sin(f / 9 + i))} />
      ))}
    </g>
  );
};

/* Khói hương / khói trầm cuộn lên */
const Khoi: React.FC<{ x: number; y: number; h?: number; k?: number; c?: string; n?: number }> = ({ x, y, h = 300, k = 0.35, c = "#E8E4DC", n = 2 }) => {
  const f = useCurrentFrame();
  return (
    <g fill="none" stroke={c} strokeLinecap="round">
      {Array.from({ length: n }).map((_, i) => {
        const p = (f / 60 + i / n) % 1;
        const a = Math.sin(f / 17 + i * 2) * 26;
        return (
          <path key={i} d={`M${x} ${y} q${a} ${-h * 0.3} ${-a * 0.6} ${-h * 0.55} q${-a} ${-h * 0.25} ${a * 0.9} ${-h * 0.45}`} strokeWidth={6 + i * 3} opacity={k * (1 - p * 0.5)} transform={`translate(0 ${-p * 30})`} />
        );
      })}
    </g>
  );
};

/* bàn tay: x,y cổ tay; ang góc */
const Tay: React.FC<{ x: number; y: number; ang?: number; s?: number; c?: string; sleeve?: string }> = ({ x, y, ang = 0, s = 1, c = "#D8A882", sleeve = "#5A3A2A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s})`}>
    <path d="M-260 -60 L0 -46 L0 46 L-260 60Z" fill={sleeve} stroke={LINE} strokeWidth={6} />
    <path d="M0 -44 Q80 -60 130 -40 Q150 0 130 40 Q80 56 0 44Z" fill={c} stroke={LINE} strokeWidth={5} />
    {[-34, -12, 10, 30].map((yy, k) => <path key={k} d={`M120 ${yy - 8} Q190 ${yy - 12} 210 ${yy + 2} Q194 ${yy + 16} 120 ${yy + 12}`} fill={c} stroke={LINE} strokeWidth={4} />)}
    <path d="M40 -44 Q60 -90 100 -96 Q112 -84 80 -40" fill={c} stroke={LINE} strokeWidth={4} />
    <path d="M30 -10 q30 6 60 0 M34 16 q24 4 50 0" stroke="#8A6A5A" strokeWidth={2} opacity={0.6} />
  </g>
);

/* ---------- Đồ vật dùng chung ---------- */

/** Đầu cây vải cuộn nhìn thẳng (vòng xoắn), mold 0..1: mốc từ lõi ra */
const DauVai: React.FC<{ x: number; y: number; r: number; c: string; mold?: number; i?: number }> = ({ x, y, r, c, mold = 0, i = 0 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={c} stroke={LINE} strokeWidth={3} />
    <circle cx={x} cy={y} r={r * 0.66} fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={2} />
    <circle cx={x} cy={y} r={r * 0.36} fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={2} />
    <circle cx={x} cy={y} r={r * 0.14} fill="#3A2A20" />
    {mold > 0 && (
      <g>
        <circle cx={x} cy={y} r={r * (0.2 + 0.7 * mold)} fill="#1E2A1E" opacity={0.75} />
        {[0, 1, 2, 3, 4].map((k) => (
          <circle key={k} cx={x + Math.cos(k * 1.3 + i) * r * 0.75 * mold} cy={y + Math.sin(k * 1.7 + i) * r * 0.7 * mold} r={r * 0.16} fill="#3A4A30" opacity={0.7} />
        ))}
      </g>
    )}
  </g>
);

const MAU_VAI = ["#C83A4A", "#E8B83A", "#3A6AB0", "#2E8A5A", "#E87AA0", "#F0E8D8", "#8A4AA0", "#E8783A", "#5AB0C0", "#B8A07A"];

/** Chồng vải cuộn nhìn đầu, xếp hình tháp. hoa: vải hoa (chấm trắng) */
const ChongVai: React.FC<{ x: number; y: number; cols: number; rows: number; r?: number; seed?: number; mold?: number; hoa?: boolean }> = ({ x, y, cols, rows, r = 34, seed = 0, mold = 0, hoa }) => (
  <g>
    {Array.from({ length: rows }).map((_, row) =>
      Array.from({ length: cols - (row % 2) }).map((__, col) => {
        const k = row * 7 + col + seed;
        const cx = x + col * r * 2 + (row % 2) * r;
        const cy = y - row * r * 1.75;
        const c = MAU_VAI[(k * 3) % MAU_VAI.length];
        return (
          <g key={`${row}-${col}`}>
            <DauVai x={cx} y={cy} r={r} c={c} mold={mold > 0 ? Math.max(0, Math.min(1, mold * (0.6 + ((k * 37) % 10) / 20))) : 0} i={k} />
            {hoa && <g fill="#FFF8E8" opacity={0.8}>{[0, 1, 2].map((j) => <circle key={j} cx={cx + Math.cos(j * 2.1 + k) * r * 0.5} cy={cy + Math.sin(j * 2.1 + k) * r * 0.5} r={3.5} />)}</g>}
          </g>
        );
      }),
    )}
  </g>
);

/** Cây vải cuộn nằm ngang nhìn thân */
const CayVai: React.FC<{ x: number; y: number; len: number; r?: number; c: string; rot?: number; hoa?: boolean; mold?: boolean; open?: boolean }> = ({ x, y, len, r = 30, c, rot = 0, hoa, mold, open }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={0} y={-r} width={len} height={r * 2} fill={c} stroke={LINE} strokeWidth={3} />
    {hoa && <g fill="#FFF8E8" opacity={0.85}>{Array.from({ length: Math.floor(len / 34) }).map((_, i) => <circle key={i} cx={14 + i * 34} cy={((i * 13) % 30) - 15} r={5} />)}</g>}
    <rect x={0} y={-r} width={len} height={r * 0.5} fill="#FFFFFF" opacity={0.18} />
    <ellipse cx={len} cy={0} rx={r * 0.35} ry={r} fill={c} stroke={LINE} strokeWidth={3} />
    {mold && <g>{[0.2, 0.45, 0.7, 0.85].map((p, i) => <ellipse key={i} cx={len * p} cy={(i % 2) * 10 - 5} rx={26} ry={r * 0.7} fill="#2A3A26" opacity={0.55} />)}</g>}
    {open && <path d={`M${len} ${r} q60 10 120 70 l-30 40 q-50 -50 -90 -60Z`} fill={c} stroke={LINE} strokeWidth={3} />}
  </g>
);

/** Xe Cub 81 cũ nhìn ngang, có thể chằng bao hàng */
const XeCub: React.FC<{ x: number; y: number; s?: number; load?: boolean; flip?: boolean }> = ({ x, y, s = 1, load, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={6} rx={170} ry={14} fill="#000" opacity={0.3} />
    {[-110, 110].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={-46} r={48} fill="#1E1A1E" stroke={LINE} strokeWidth={4} />
        <circle cx={cx} cy={-46} r={20} fill="#9A9A9A" stroke={LINE} strokeWidth={3} />
      </g>
    ))}
    <path d="M-110 -46 L-30 -60 L40 -120 L110 -46" stroke="#4A4A4A" strokeWidth={10} fill="none" />
    <path d="M-60 -64 Q-40 -110 30 -110 L60 -64Z" fill="#2E5A8A" stroke={LINE} strokeWidth={4} />
    <path d="M-120 -112 L-20 -112 Q-10 -128 -40 -132 L-120 -132Z" fill="#2A2224" stroke={LINE} strokeWidth={3} />
    <path d="M60 -120 L110 -170 M96 -176 h40" stroke="#3A3A3A" strokeWidth={8} />
    <circle cx={130} cy={-150} r={14} fill="#E8E0B0" stroke={LINE} strokeWidth={3} />
    <path d="M-30 -60 L60 -60 L80 -40 L-40 -40Z" fill="#7A7A7A" stroke={LINE} strokeWidth={3} />
    {load && (
      <g>
        <rect x={-190} y={-230} width={130} height={110} rx={14} fill="#D8D0B8" stroke={LINE} strokeWidth={4} />
        <rect x={-200} y={-300} width={110} height={80} rx={14} fill="#C8BCA0" stroke={LINE} strokeWidth={4} />
        <path d="M-190 -200 L-60 -150 M-190 -150 L-60 -210" stroke="#5A4A3A" strokeWidth={4} />
      </g>
    )}
  </g>
);

/** Đèn tuýp treo tường */
const DenTuyp: React.FC<{ x: number; y: number; on?: number; flick?: boolean }> = ({ x, y, on = 1, flick }) => {
  const f = useCurrentFrame();
  const k = flick ? (f % 47 < 3 || f % 83 < 2 ? 0.15 : 1) * on : on;
  return (
    <g>
      <rect x={x - 130} y={y - 10} width={260} height={20} rx={8} fill="#E8E8E0" stroke={LINE} strokeWidth={3} />
      <rect x={x - 120} y={y - 6} width={240} height={12} rx={6} fill="#F8FFF8" opacity={0.3 + 0.7 * k} />
      {k > 0.05 && <ellipse cx={x} cy={y + 40} rx={360} ry={160} fill="#E8FFF0" opacity={0.12 * k} />}
    </g>
  );
};

/** Ban thờ nhỏ treo tường trong kho: bát hương, gói lộc đỏ, lọ hoa, chén nước */
const BanThoKho: React.FC<{ x: number; y: number; s?: number; lit?: boolean; faded?: boolean }> = ({ x, y, s = 1, lit = true, faded }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-130} y={0} width={260} height={24} fill="#7A2A1A" stroke={LINE} strokeWidth={4} />
      <path d="M-110 24 L-80 80 L80 80 L110 24" fill="#5A1E12" stroke={LINE} strokeWidth={3} />
      <rect x={-120} y={-200} width={240} height={10} fill="#7A2A1A" />
      <rect x={-110} y={-190} width={220} height={190} fill={DO} opacity={0.4} />
      {/* gói lộc đỏ */}
      <g transform="translate(60 -6)">
        <rect x={-40} y={-56} width={80} height={56} rx={4} fill={faded ? "#A85A50" : "#D02A22"} stroke={LINE} strokeWidth={3} />
        <rect x={-40} y={-56} width={80} height={10} fill={faded ? "#C8A060" : VANG} opacity={0.85} />
        <circle cx={0} cy={-26} r={14} fill="none" stroke={faded ? "#C8A060" : VANG} strokeWidth={4} />
        <rect x={-5} y={-31} width={10} height={10} fill="none" stroke={faded ? "#C8A060" : VANG} strokeWidth={3} />
      </g>
      {/* bát hương */}
      <path d="M-50 0 Q-46 -50 -10 -52 Q26 -50 30 0Z" fill="#D8CCAA" stroke={LINE} strokeWidth={3} />
      {[-30, -20, -10, 0, 10].map((cx, i) => <line key={i} x1={cx} y1={-50} x2={cx * 1.1} y2={-80 - (i % 3) * 8} stroke="#C8423A" strokeWidth={2.5} />)}
      {lit && (
        <g>
          <line x1={-10} y1={-50} x2={-14} y2={-120} stroke="#8A2A20" strokeWidth={3} />
          <circle cx={-14} cy={-121} r={3} fill="#FFB040" />
          <path d={`M-14 -124 q${10 + Math.sin(f / 14) * 10} -30 -4 -60`} stroke="#D8D4CC" strokeWidth={4} fill="none" opacity={0.4} />
        </g>
      )}
      {/* lọ hoa, chén nước */}
      <path d="M-104 0 L-110 -46 L-80 -46 L-86 0Z" fill="#3A6A8A" stroke={LINE} strokeWidth={2.5} />
      {[-112, -96, -82].map((cx, i) => <circle key={i} cx={cx} cy={-60 - (i % 2) * 14} r={11} fill={VANG} stroke={LINE} strokeWidth={2} />)}
      <rect x={-74} y={-16} width={18} height={16} fill="#EDE8DA" stroke={LINE} strokeWidth={2} />
    </g>
  );
};

/** Sổ nợ bìa đỏ mở (nhìn từ trên) */
const SoNo: React.FC<{ x: number; y: number; s?: number; rot?: number; torn?: boolean; text?: boolean }> = ({ x, y, s = 1, rot = 0, torn, text = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-250} y={-170} width={500} height={340} rx={8} fill="#9A1E1A" stroke={LINE} strokeWidth={5} />
    <rect x={-236} y={-160} width={232} height={320} fill="#F2EAD4" stroke={LINE} strokeWidth={3} />
    <rect x={4} y={-160} width={232} height={320} fill="#F0E6CE" stroke={LINE} strokeWidth={3} />
    {Array.from({ length: 10 }).map((_, i) => (
      <g key={i}>
        <line x1={-226} y1={-130 + i * 30} x2={-14} y2={-130 + i * 30} stroke="#9AB0D0" strokeWidth={1.5} />
        <line x1={14} y1={-130 + i * 30} x2={226} y2={-130 + i * 30} stroke="#9AB0D0" strokeWidth={1.5} />
      </g>
    ))}
    {text && [0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M-216 ${-140 + i * 30} q30 -8 60 0 t60 0 t50 -2`} stroke="#2A3A7A" strokeWidth={2.5} fill="none" opacity={0.8} />)}
    {torn && <path d="M24 -160 l10 20 l-8 18 l12 22 l-10 24 l8 20 l-12 24 l10 26 l-8 22 l12 24 l-10 30 l10 30 L24 160Z" fill="#E8DCBC" stroke={LINE} strokeWidth={2} />}
    {!torn && text && [0, 1, 2, 3].map((i) => <path key={i} d={`M24 ${-140 + i * 30} q30 -8 60 0 t60 0 t40 0`} stroke="#2A3A7A" strokeWidth={2.5} fill="none" opacity={0.8} />)}
    <rect x={-6} y={-170} width={12} height={340} fill="#7A1410" />
  </g>
);

/* ===================== BỐI CẢNH ===================== */

/* ---------- CHỢ VẢI NINH HIỆP 1999: dãy sạp chất vải cuộn cao, bạt che, vải treo, người chen ----------
 * Mẹ đứng trên sạp: x≈0.3 y≈1560 size 600. Thu ngồi ghi sổ: sit x≈0.6 y≈1640 size 470.
 * variants: busy (đông, mặc định) · empty (vắng, ế, ánh xám) · neighbor (sạp bên phải đang mở vải trắng) · today (bây giờ: bạt mới, quạt) */
export const ChoVai: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const empty = has("empty");
  const today = has("today");
  const busy = !empty;
  return (
    <g>
      <Bg c={empty ? "#5A5650" : "#8A7458"} light="#FFF0C8" lx={540} ly={300} k={empty ? 0.08 : 0.22} />
      {/* hậu cảnh: lối chợ hun hút, mái tôn, dải sáng trời */}
      <path d="M380 0 L700 0 L620 700 L460 700Z" fill={empty ? "#A8B0B0" : "#F0E6C8"} />
      {Array.from({ length: 6 }).map((_, i) => {
        const t = i / 6;
        const xl = 380 + 80 * t, xr = 700 - 80 * t, y = 120 + 580 * t;
        return (
          <g key={i}>
            <rect x={xl - 120 + 60 * t} y={y} width={120 - 50 * t} height={260 - 160 * t} fill={MAU_VAI[(i * 3) % 10]} opacity={0.75} />
            <rect x={xr} y={y} width={120 - 50 * t} height={260 - 160 * t} fill={MAU_VAI[(i * 3 + 5) % 10]} opacity={0.75} />
          </g>
        );
      })}
      {/* đám đông xa (bóng người) */}
      {busy && Array.from({ length: 16 }).map((_, i) => {
        const x = 440 + ((i * 53) % 200) + Math.sin(f / 15 + i) * 6;
        const y = 640 + (i % 4) * 30;
        const s = 0.5 + (i % 4) * 0.12;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <circle cx={0} cy={-80} r={18} fill="#3A3030" />
            <path d="M-24 -60 L24 -60 L30 20 L-30 20Z" fill={MAU_VAI[(i * 7) % 10]} opacity={0.8} />
            {i % 3 === 0 && <path d="M-34 -84 L0 -112 L34 -84Z" fill="#D8C08A" />}
          </g>
        );
      })}
      {/* sạp bên phải (trung cảnh) */}
      <g>
        <rect x={720} y={300} width={360} height={60} fill={today ? "#2E7AB0" : "#3A6A4A"} stroke={LINE} strokeWidth={4} />
        <path d="M720 360 L1080 360 L1080 400 L720 380Z" fill={today ? "#2468A0" : "#2E5A3E"} />
        <ChongVai x={760} y={1040} cols={5} rows={6} r={30} seed={3} />
        {[0, 1, 2].map((i) => <rect key={i} x={760 + i * 100} y={380} width={70} height={240 + (i % 2) * 60} fill={MAU_VAI[(i * 4 + 2) % 10]} stroke={LINE} strokeWidth={3} />)}
        <rect x={720} y={1060} width={360} height={200} fill="#6A4A30" stroke={LINE} strokeWidth={4} />
        {has("neighbor") && <path d="M740 1060 L1060 1060 L1080 1300 L700 1300Z" fill="#F8F6F0" stroke={LINE} strokeWidth={3} />}
      </g>
      {/* sạp nhà người kể (tiền – trung cảnh trái): bạt, vải treo, chồng vải cao, bóng đèn */}
      <g>
        <path d="M0 220 L620 260 L640 330 L0 300Z" fill={today ? "#C83A3A" : "#2E5A8A"} stroke={LINE} strokeWidth={5} />
        <path d="M0 300 L640 330" stroke="#FFF" strokeWidth={6} strokeDasharray="30 30" opacity={0.6} />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${60 + i * 130} 320 L${130 + i * 130} 320 L${126 + i * 130 + Math.sin(f / 20 + i) * 6} ${620 + (i % 2) * 80} L${64 + i * 130 + Math.sin(f / 20 + i) * 6} ${620 + (i % 2) * 80}Z`} fill={MAU_VAI[(i * 3 + 1) % 10]} stroke={LINE} strokeWidth={3} />
        ))}
        {[0, 1].map((i) => (
          <g key={i}>
            <line x1={200 + i * 260} y1={320} x2={200 + i * 260} y2={380} stroke="#2A2224" strokeWidth={3} />
            <circle cx={200 + i * 260} cy={392} r={16} fill={empty ? "#C8C0A0" : "#FFF4C0"} stroke={LINE} strokeWidth={2} />
            {!empty && <Glow x={200 + i * 260} y={392} r={180} k={0.5} />}
          </g>
        ))}
        <ChongVai x={40} y={1180} cols={7} rows={7} r={38} seed={0} hoa />
        <rect x={0} y={1200} width={680} height={90} fill="#7A5236" stroke={LINE} strokeWidth={5} />
        <rect x={0} y={1290} width={680} height={50} fill="#5A3A24" />
        {/* thước gỗ, kéo, máy tính bỏ túi, sổ trên mặt sạp */}
        <rect x={360} y={1180} width={260} height={14} fill="#D8B070" stroke={LINE} strokeWidth={2} />
        <path d="M120 1186 l60 -18 l6 10 l-60 18Z M140 1200 l50 -30" stroke="#3A3A3A" strokeWidth={5} />
        <rect x={250} y={1170} width={50} height={26} rx={3} fill="#3A3A3A" stroke={LINE} strokeWidth={2} />
      </g>
      {/* nền xi măng ẩm */}
      <rect x={0} y={1340} width={W} height={H - 1340} fill={empty ? "#6A6660" : "#8A8270"} />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={300 + i * 280} cy={1600 + i * 80} rx={140} ry={20} fill="#5A5448" opacity={0.4} />)}
      {/* tiền cảnh: xe đạp thồ bao hàng, bao tải */}
      <g transform="translate(900 1820)">
        <circle cx={-100} cy={-60} r={64} fill="none" stroke="#2A2A2A" strokeWidth={8} />
        <circle cx={100} cy={-60} r={64} fill="none" stroke="#2A2A2A" strokeWidth={8} />
        <path d="M-100 -60 L0 -60 L40 -150 L100 -60 M-40 -150 L40 -150" stroke="#3A5A3A" strokeWidth={9} fill="none" />
        <rect x={-180} y={-260} width={170} height={120} rx={16} fill="#D8CCAA" stroke={LINE} strokeWidth={4} />
      </g>
      <path d="M40 1860 Q60 1760 160 1750 Q250 1760 260 1860Z" fill="#C8BC98" stroke={LINE} strokeWidth={4} />
      {empty && <rect width={W} height={H} fill="#6A7080" opacity={0.18} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

/* ---------- ĐỀN BÀ CHÚA KHO NHÌN TỪ CHÂN BẬC: sườn núi Kho, tam quan mái cong, bậc đá, cây cổ thụ, khói hương ----------
 * Đi trên bậc: x≈0.4–0.6 y≈1700 size 560. Không ghi tên chữ trên biển (chỉ nét chữ Hán trang trí).
 * variants: festival (rằm tháng Giêng: đông, cờ ngũ sắc, khói nhiều, người đội mâm lễ) · quiet (chiều tháng Chạp vắng) · dawn (sáng sớm, sương hồng) */
export const DenBaKho: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const fest = has("festival");
  const quiet = has("quiet");
  const dawn = has("dawn");
  const sky = dawn ? ["#F0B8A0", "#F8E0C0"] : quiet ? ["#C8A878", "#E8D0A0"] : ["#B8D0E0", "#E8EEE0"];
  return (
    <g>
      <defs>
        <linearGradient id="bckSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bckSky)" />
      {/* sườn núi Kho, cây */}
      <path d="M0 700 Q200 420 520 380 Q820 360 1080 560 L1080 1200 L0 1200Z" fill="#5A7A4A" />
      <path d="M0 820 Q300 600 620 640 Q900 680 1080 760 L1080 1200 L0 1200Z" fill="#4A6A3E" />
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx={(i * 97) % 1080} cy={520 + ((i * 53) % 200)} r={50 + (i % 3) * 20} fill="#3E5E34" opacity={0.8} />
      ))}
      {/* cây cổ thụ bên trái (tiền – trung cảnh) */}
      <g>
        <path d="M120 1500 Q100 1100 150 820 L230 820 Q260 1100 250 1500Z" fill="#5A4A3A" stroke={LINE} strokeWidth={5} />
        <path d="M150 900 Q60 820 20 860 M230 880 Q320 800 360 830" stroke="#5A4A3A" strokeWidth={22} fill="none" />
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx={30 + (i % 3) * 140 + Math.sin(f / 30 + i) * 4} cy={560 + Math.floor(i / 3) * 110} r={110} fill={i % 2 ? "#3A5A2E" : "#4A6E38"} stroke={LINE} strokeWidth={3} />
        ))}
        {/* dải vải đỏ quấn gốc */}
        <rect x={136} y={1180} width={126} height={30} fill={DO} />
      </g>
      {/* tam quan */}
      <g>
        <rect x={330} y={760} width={480} height={420} fill="#E8DCC0" stroke={LINE} strokeWidth={5} />
        {/* mái giữa cao, hai mái bên thấp, đầu đao cong */}
        <path d="M300 760 L520 640 L620 640 L840 760 Q860 740 870 712 L840 760Z" fill="#6A3A2A" stroke={LINE} strokeWidth={5} />
        <path d="M270 780 Q290 760 300 730 L330 760 L810 760 L840 730 Q850 760 870 780Z" fill="#7A4430" stroke={LINE} strokeWidth={4} />
        <path d="M500 640 L640 640 L620 610 L520 610Z" fill="#5A2E22" stroke={LINE} strokeWidth={3} />
        <circle cx={570} cy={600} r={14} fill={VANG} stroke={LINE} strokeWidth={3} />
        {/* biển ngang đỏ, nét chữ Hán trang trí */}
        <rect x={460} y={780} width={220} height={60} fill="#8A1E18" stroke={LINE} strokeWidth={3} />
        {[0, 1, 2].map((k) => <path key={k} d={`M${490 + k * 64} 796 v28 M${478 + k * 64} 808 h24 M${482 + k * 64} 824 l16 -14`} stroke={VANG} strokeWidth={4} />)}
        {/* ba cửa vòm */}
        {[400, 570, 740].map((cx, i) => (
          <path key={cx} d={`M${cx - (i === 1 ? 70 : 50)} 1180 L${cx - (i === 1 ? 70 : 50)} ${i === 1 ? 940 : 990} Q${cx} ${i === 1 ? 870 : 930} ${cx + (i === 1 ? 70 : 50)} ${i === 1 ? 940 : 990} L${cx + (i === 1 ? 70 : 50)} 1180Z`} fill={dawn || quiet ? "#3A2A20" : "#4A3A2A"} stroke={LINE} strokeWidth={4} />
        ))}
        {/* trụ biểu hai bên */}
        {[300, 840].map((x) => (
          <g key={x}>
            <rect x={x - 22} y={820} width={44} height={360} fill="#E0D2B0" stroke={LINE} strokeWidth={4} />
            <path d={`M${x - 30} 820 L${x} 780 L${x + 30} 820Z`} fill="#7A4430" stroke={LINE} strokeWidth={3} />
          </g>
        ))}
        {/* trong cửa giữa: ánh nến xa */}
        <circle cx={570} cy={1100} r={10} fill="#FFC060" />
        <Glow x={570} y={1100} r={140} k={0.7} />
      </g>
      {/* bậc đá rộng dần về phía người xem */}
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 1180 + i * i * 7 + i * 40;
        const w2 = 260 + i * 70;
        return <path key={i} d={`M${570 - w2} ${y} L${570 + w2} ${y} L${570 + w2 + 20} ${y + 28 + i * 6} L${570 - w2 - 20} ${y + 28 + i * 6}Z`} fill={i % 2 ? "#A89E8A" : "#B8AE98"} stroke={LINE} strokeWidth={3} />;
      })}
      <rect x={0} y={1180} width={190} height={740} fill="#6A7A52" opacity={0.6} />
      <rect x={950} y={1180} width={130} height={740} fill="#6A7A52" opacity={0.6} />
      {/* lư hương lớn trước cổng, khói */}
      <g transform="translate(860 1300)">
        <path d="M-60 0 Q-70 -80 0 -90 Q70 -80 60 0Z" fill="#8A6A3A" stroke={LINE} strokeWidth={4} />
        <path d="M-40 0 L-50 50 M40 0 L50 50 M0 0 L0 50" stroke="#6A4A2A" strokeWidth={8} />
        <Khoi x={0} y={-90} h={fest ? 420 : 240} k={fest ? 0.5 : 0.3} n={fest ? 3 : 2} />
      </g>
      {/* lễ hội: cờ ngũ sắc, người đội mâm lễ leo bậc (bóng) */}
      {fest && (
        <g>
          {[260, 880].map((x, k) => (
            <g key={x}>
              <line x1={x} y1={600} x2={x} y2={1180} stroke="#5A4A3A" strokeWidth={6} />
              {["#C8302A", "#E8B83A", "#2E8A5A", "#3A6AB0", "#F0F0E8"].map((c, i) => (
                <path key={i} d={`M${x} ${610 + i * 18} l${110 + Math.sin(f / 8 + i + k) * 12} ${8 + i * 2} l-6 16 l${-104 - Math.sin(f / 8 + i + k) * 12} -6Z`} fill={c} />
              ))}
            </g>
          ))}
          {Array.from({ length: 9 }).map((_, i) => {
            const x = 380 + ((i * 71) % 380);
            const y = 1250 + (i % 3) * 70;
            const s = 0.55 + (i % 3) * 0.15;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                <circle cx={0} cy={-120} r={20} fill="#2A2224" />
                <path d="M-28 -100 L28 -100 L36 0 L-36 0Z" fill={MAU_VAI[(i * 3 + 2) % 10]} opacity={0.9} />
                {i % 2 === 0 && <g><ellipse cx={0} cy={-148} rx={46} ry={10} fill="#B8862E" /><circle cx={-14} cy={-160} r={10} fill={DO} /><circle cx={12} cy={-160} r={10} fill={VANG} /></g>}
              </g>
            );
          })}
        </g>
      )}
      {quiet && (
        <g>
          {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={(i * 131 + f * 0.8) % 1080} cy={1300 + ((i * 97 + f * 1.4) % 600)} rx={12} ry={6} fill="#B88A3A" opacity={0.8} transform={`rotate(${(f * 3 + i * 40) % 360} ${(i * 131 + f * 0.8) % 1080} ${1300 + ((i * 97 + f * 1.4) % 600)})`} />)}
          <rect width={W} height={H} fill="#FFD8A0" opacity={0.12} style={{ mixBlendMode: "multiply" }} />
        </g>
      )}
      {dawn && <rect y={900} width={W} height={500} fill="#FFFFFF" opacity={0.18} />}
    </g>
  );
};

/* ---------- SÂN ĐỀN BÀ CHÚA KHO: nhìn vào tiền tế (cột đỏ, cửa võng, hương án), sân gạch, mâm lễ ----------
 * Quỳ trước mâm: kneel x≈0.45 y≈1660 size 560. Người thứ hai quỳ cạnh: x≈0.68.
 * variants: festival (đông, nhiều mâm, khói dày) · quiet (chiều tháng Chạp, lễ mọn: đĩa xôi, nải chuối) · big (mâm lễ to gấp đôi trước mặt) */
export const SanDenBaKho: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const fest = has("festival");
  const quiet = has("quiet");
  return (
    <g>
      <Bg c={quiet ? "#6A4A30" : "#7A5A3A"} light="#FFD890" lx={540} ly={800} k={0.25} />
      {/* mái tiền tế */}
      <path d="M-40 380 Q540 300 1120 380 L1080 470 L0 470Z" fill="#6A3A2A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${i * 52} 380 q26 -12 52 0`} stroke="#4A2418" strokeWidth={5} fill="none" />)}
      <rect x={0} y={470} width={W} height={60} fill="#4A2418" stroke={LINE} strokeWidth={4} />
      {/* trong tiền tế tối, ánh nến */}
      <rect x={0} y={530} width={W} height={720} fill="#2A1810" />
      {[260, 540, 820].map((x) => (
        <g key={x}>
          <rect x={x - 120} y={620} width={240} height={360} fill="#4A2214" stroke={LINE} strokeWidth={3} />
          <path d={`M${x - 120} 640 Q${x} 560 ${x + 120} 640`} stroke="#C89A3A" strokeWidth={8} fill="none" />
          {[-60, 60].map((dx) => (
            <g key={dx}>
              <rect x={x + dx - 8} y={880} width={16} height={60} fill="#F0E8D0" />
              <path d={`M${x + dx} 876 q-8 -18 0 -34 q8 16 0 34`} fill="#FFC040" />
              <Glow x={x + dx} y={860} r={150} k={0.7} />
            </g>
          ))}
        </g>
      ))}
      {/* cửa võng chạm vàng */}
      <path d="M0 560 Q540 700 1080 560 L1080 600 Q540 740 0 600Z" fill="#9A2A1E" stroke={LINE} strokeWidth={3} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${60 + i * 120} ${600 + Math.sin(i / 8 * Math.PI) * 120} q30 -20 60 0`} stroke="#E8B83A" strokeWidth={5} fill="none" />)}
      {/* cột đỏ */}
      {[60, 380, 700, 1020].map((x) => <rect key={x} x={x - 30} y={470} width={60} height={800} fill="#9A2A1E" stroke={LINE} strokeWidth={5} />)}
      {[380, 700].map((x) => <rect key={`d${x}`} x={x - 22} y={700} width={44} height={420} fill="#8A1E14" opacity={0.6} />)}
      {/* hương án đá + lư đồng lớn giữa sân */}
      <rect x={380} y={1180} width={320} height={110} fill="#8A847A" stroke={LINE} strokeWidth={5} />
      <g transform="translate(540 1180)">
        <path d="M-80 0 Q-90 -100 0 -110 Q90 -100 80 0Z" fill="#9A7A3A" stroke={LINE} strokeWidth={4} />
        <path d="M-100 -60 q-20 -10 -20 -30 M100 -60 q20 -10 20 -30" stroke="#9A7A3A" strokeWidth={10} fill="none" />
        <Khoi x={0} y={-110} h={fest ? 480 : 300} k={fest ? 0.55 : 0.3} n={fest ? 3 : 2} />
      </g>
      {/* sân gạch Bát Tràng */}
      <rect x={0} y={1290} width={W} height={H - 1290} fill="#A8644A" />
      {Array.from({ length: 9 }).map((_, r) => <line key={r} x1={0} y1={1290 + r * r * 9 + r * 26} x2={W} y2={1290 + r * r * 9 + r * 26} stroke="#7A4434" strokeWidth={3} />)}
      {Array.from({ length: 13 }).map((_, i) => { const x = -180 + i * 120; return <line key={`v${i}`} x1={540 + (x - 540) * 0.4} y1={1290} x2={x} y2={H} stroke="#7A4434" strokeWidth={3} />; })}
      {/* mâm lễ, chiếu */}
      {fest && [[150, 1420, 0.8], [900, 1440, 0.85], [760, 1360, 0.6], [300, 1360, 0.6]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <ellipse cx={0} cy={0} rx={130} ry={30} fill="#B8862E" stroke={LINE} strokeWidth={4} />
          <rect x={-90} y={-60} width={70} height={50} fill={VANG} stroke={LINE} strokeWidth={3} />
          <rect x={10} y={-50} width={70} height={40} fill={DO} stroke={LINE} strokeWidth={3} />
          {[-40, 0, 40].map((cx) => <circle key={cx} cx={cx} cy={-80} r={18} fill="#E8783A" stroke={LINE} strokeWidth={2} />)}
        </g>
      ))}
      {!quiet ? (
        <g transform={`translate(540 ${has("big") ? 1470 : 1440}) scale(${has("big") ? 1.15 : 0.9})`}>
          {/* mâm lễ trước người quỳ: tiền âm, vàng mã, hoa, quả, tờ sớ */}
          <ellipse cx={0} cy={0} rx={220} ry={46} fill="#B8862E" stroke={LINE} strokeWidth={4} />
          <rect x={-180} y={-80} width={110} height={70} fill={VANG} stroke={LINE} strokeWidth={3} />
          <path d="M-170 -60 h90 M-170 -40 h90" stroke={DO} strokeWidth={4} />
          <rect x={-60} y={-60} width={90} height={50} fill="#3A7A4A" stroke={LINE} strokeWidth={3} />
          <path d="M40 -10 L60 -110 L140 -110 L120 -10Z" fill="#E87AA0" stroke={LINE} strokeWidth={3} />
          {[60, 100].map((cx) => <circle key={cx} cx={cx} cy={-130} r={22} fill="#F0D0E0" stroke={LINE} strokeWidth={2} />)}
          {[140, 175].map((cx) => <circle key={cx} cx={cx} cy={-26} r={20} fill="#E8783A" stroke={LINE} strokeWidth={2} />)}
          <rect x={-30} y={-110} width={70} height={46} fill="#F6EED6" stroke={LINE} strokeWidth={2} transform="rotate(-8)" />
          {has("big") && <g><rect x={-200} y={-150} width={120} height={70} fill={VANG} stroke={LINE} strokeWidth={3} /><rect x={-80} y={-140} width={100} height={60} fill={DO} stroke={LINE} strokeWidth={3} /></g>}
        </g>
      ) : (
        <g transform="translate(540 1560)">
          {/* lễ mọn: đĩa xôi, nải chuối, ba nén hương */}
          <ellipse cx={-80} cy={0} rx={80} ry={18} fill="#EDE8DA" stroke={LINE} strokeWidth={3} />
          <path d="M-140 -4 Q-80 -60 -20 -4Z" fill="#F0D060" stroke={LINE} strokeWidth={3} />
          <path d="M40 0 q30 -60 90 -70 M50 0 q30 -50 90 -50 M60 0 q30 -36 86 -30" stroke="#C8B030" strokeWidth={18} fill="none" strokeLinecap="round" />
          {[-12, 0, 12].map((dx) => <line key={dx} x1={dx} y1={0} x2={dx * 1.6} y2={-90} stroke="#8A2A20" strokeWidth={3} />)}
          <Khoi x={0} y={-92} h={200} k={0.35} n={1} />
        </g>
      )}
      {/* tiền cảnh: bóng người đứng lễ hai mép (lễ hội) */}
      {fest && [[60, 1900], [1010, 1920]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle cx={0} cy={-380} r={60} fill="#2A2224" />
          <path d="M-90 -320 L90 -320 L120 0 L-120 0Z" fill={i ? "#4A3A5A" : "#5A3A2A"} />
        </g>
      ))}
      {quiet && <rect width={W} height={H} fill="#FFB060" opacity={0.1} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

/* ---------- GIAN KHO VẢI NHÀ NGƯỜI KỂ: gian nhà ngang tường vôi, phản gỗ, vải cuộn chất cao, GÓC TRÁI để hàng cô Nụ,
 * ban thờ nhỏ có gói lộc đỏ bên phải, song cửa trái, đèn tuýp ----------
 * Quỳ giữa kho: kneel x≈0.5 y≈1680 size 580. Nằm phản: lie x≈0.5 y≈1380 size 520. Đứng cửa: x≈0.82 y≈1720.
 * variants: day (mặc định) · bags (bao tải vải hoa ở góc trái, hàng cô Nụ) · mold (nồm: mốc từ lõi, tường đổ mồ hôi, vải vứt nền)
 *   · rotten (bao vải mục rách giữa nền) · night (đêm, đèn tuýp tắt, đèn đường qua song) · lamp (đêm, đèn tuýp chập chờn)
 *   · dream (giấc mơ: ánh vàng ấm, BÓNG Bà ngồi trên chồng vải quay lưng, lật sổ) · dawn (bình minh qua song) · incense (sáng, khói trầm, nắng)
 *   · moldLeft (chỉ góc trái mốc) · faded (gói lộc bạc màu) · tidy (vải xếp gọn, không mốc)
 *   · feast (mâm lễ chất cao trước ban thờ) · peek (nhìn qua khe cửa gỗ: chỉ hở một khe dọc, dùng với dream) */
export const KhoVai: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dream = has("dream");
  const night = has("night") || has("lamp");
  const mold = has("mold") ? 1 : 0;
  const moldLeft = has("moldLeft") || has("mold");
  const dawn = has("dawn");
  const wall = dream ? "#E8C878" : night ? "#7A7462" : mold ? "#B8B090" : "#E0D4AE";
  return (
    <g>
      <Bg c="#3A3024" light="#FFE8B0" lx={540} ly={700} k={0} />
      {/* tường vôi, xà gỗ */}
      <rect x={0} y={130} width={W} height={1150} fill={wall} />
      {Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={(i * 241) % 1080} cy={300 + ((i * 167) % 800)} rx={80} ry={46} fill="#A0946A" opacity={0.25 + mold * 0.25} />)}
      {mold > 0 && Array.from({ length: 16 }).map((_, i) => <path key={`s${i}`} d={`M${40 + i * 66} ${200 + (i % 4) * 40} q4 ${200 + (i % 3) * 120} -6 ${420 + (i % 5) * 80}`} stroke="#7A7A5A" strokeWidth={5} opacity={0.45} fill="none" />)}
      <rect x={0} y={0} width={W} height={130} fill="#3E2A1C" />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={i * 80} y={0} width={14} height={130} fill="#5A3E28" />)}
      <rect x={0} y={112} width={W} height={30} fill="#6A4628" stroke={LINE} strokeWidth={4} />
      {/* song cửa sổ trái */}
      <g>
        <rect x={60} y={300} width={240} height={330} fill={night ? "#1A2440" : dawn ? "#F8C8A0" : "#E8F0E0"} stroke={LINE} strokeWidth={5} />
        {night && <circle cx={240} cy={360} r={22} fill="#F8E8B0" opacity={0.8} />}
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={76 + i * 38} y={300} width={11} height={330} fill="#5A3A22" stroke={LINE} strokeWidth={2} />)}
        <rect x={46} y={630} width={268} height={18} fill="#5A3A22" stroke={LINE} strokeWidth={3} />
      </g>
      {/* lịch tờ, nón, quạt treo */}
      <rect x={420} y={250} width={110} height={150} fill="#F2EAD8" stroke={LINE} strokeWidth={3} />
      <rect x={420} y={250} width={110} height={36} fill={DO} />
      <path d="M440 330 h70 M440 360 h50" stroke="#3A3A3A" strokeWidth={4} />
      <path d="M580 330 L650 260 L720 330Z" fill="#D2B47A" stroke={LINE} strokeWidth={4} />
      {/* đèn tuýp */}
      <DenTuyp x={560} y={190} on={night ? (has("lamp") ? 1 : 0) : dream ? 0 : 0.6} flick={has("lamp")} />
      {/* ban thờ nhỏ bên phải, gói lộc đỏ */}
      <BanThoKho x={860} y={560} s={1} lit={!night || has("lamp")} faded={has("faded") || mold > 0} />
      {/* phản gỗ dài sau, vải cuộn chất trên phản (giữa) */}
      <rect x={340} y={1100} width={520} height={50} fill="#6A4428" stroke={LINE} strokeWidth={4} />
      {[360, 820].map((x) => <rect key={x} x={x} y={1150} width={24} height={130} fill="#5A3A22" stroke={LINE} strokeWidth={3} />)}
      <ChongVai x={384} y={1060} cols={7} rows={6} r={36} seed={11} mold={mold * 0.8} />
      {/* góc trái: hàng cô Nụ (bao tải hoặc vải hoa) */}
      {has("bags") ? (
        <g>
          {[[120, 1180], [250, 1200], [180, 1060], [60, 1080]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x - 80} ${y} Q${x - 90} ${y - 120} ${x} ${y - 130} Q${x + 90} ${y - 120} ${x + 80} ${y}Z`} fill="#D8CCAA" stroke={LINE} strokeWidth={4} />
              <path d={`M${x - 20} ${y - 128} q20 -20 40 0`} stroke="#8A7A5A" strokeWidth={5} fill="none" />
              <circle cx={x - 20} cy={y - 60} r={10} fill="#E87AA0" opacity={0.7} />
              <circle cx={x + 18} cy={y - 50} r={8} fill={VANG} opacity={0.7} />
            </g>
          ))}
        </g>
      ) : (
        <ChongVai x={40} y={1240} cols={4} rows={7} r={36} seed={2} hoa mold={moldLeft ? (mold ? 1 : 0.9) : 0} />
      )}
      {/* nền xi măng */}
      <rect x={0} y={1280} width={W} height={H - 1280} fill={night ? "#4A4640" : "#8A8476"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1280 + i * i * 22 + i * 30} x2={W} y2={1280 + i * i * 22 + i * 30} stroke="#6A665C" strokeWidth={2} opacity={0.5} />)}
      {mold > 0 && <ellipse cx={540} cy={1600} rx={420} ry={60} fill="#5A5A48" opacity={0.35} />}
      {/* tiền cảnh: cây vải nằm, thước gỗ, kéo; nồm thì vải mốc vứt đầy nền */}
      {mold > 0 ? (
        <g>
          <CayVai x={60} y={1780} len={420} r={34} c="#C83A4A" rot={-6} hoa mold open />
          <CayVai x={600} y={1820} len={400} r={32} c="#3A6AB0" rot={5} mold />
          <CayVai x={240} y={1560} len={300} r={28} c="#E8B83A" rot={14} mold />
          <CayVai x={720} y={1520} len={280} r={28} c="#2E8A5A" rot={-12} mold />
        </g>
      ) : (
        <g>
          <CayVai x={-20} y={1840} len={520} r={40} c={has("tidy") ? "#E87AA0" : "#C83A4A"} rot={-4} hoa />
          <rect x={620} y={1760} width={360} height={16} fill="#D8B070" stroke={LINE} strokeWidth={3} transform="rotate(-8 800 1768)" />
          <path d="M880 1840 l90 -26 l8 14 l-90 26Z M900 1860 l70 -44" stroke="#3A3A3A" strokeWidth={6} />
        </g>
      )}
      {has("rotten") && (
        <g>
          <path d="M360 1700 Q340 1540 540 1520 Q740 1540 720 1700Z" fill="#B8AC88" stroke={LINE} strokeWidth={5} />
          <path d="M420 1560 L660 1560 L700 1720 L380 1720Z" fill="#8A7A5A" opacity={0.6} />
          {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${400 + i * 30} ${1600 + (i % 3) * 30} l${10 + (i % 2) * 8} ${30 + (i % 4) * 10} l-14 6Z`} fill="#4A3A2A" />)}
          <path d="M470 1580 q30 40 80 10 q40 30 70 0" stroke="#5A4A3A" strokeWidth={5} fill="none" />
        </g>
      )}
      {/* ÁNH SÁNG */}
      {night && !dream && (
        <g>
          <Dem k={has("lamp") ? 0.14 : 0.34} c="#5A6AA8" />
          {/* đèn đường hắt qua song */}
          <path d="M70 320 L290 320 L560 1900 L40 1900Z" fill="#C8D4F0" opacity={0.1} style={{ mixBlendMode: "screen" }} />
          {has("lamp") && <rect width={W} height={H} fill="#E8FFF0" opacity={(f % 47 < 3 ? 0 : 0.08)} style={{ mixBlendMode: "screen" }} />}
          {has("lamp") && <Glow x={860} y={480} r={260} k={0.6} />}
        </g>
      )}
      {dawn && (
        <g>
          <path d="M70 320 L290 320 L700 1900 L120 1900Z" fill="#FFC8A0" opacity={0.22} />
          <Bui x0={140} y0={500} w={420} h={1200} n={14} c="#FFE8D0" />
        </g>
      )}
      {has("incense") && (
        <g>
          <path d="M70 320 L290 320 L760 1900 L140 1900Z" fill="#FFF0C0" opacity={0.25} />
          <Bui x0={160} y0={500} w={520} h={1200} n={18} />
          {[240, 520, 800].map((x, i) => <Khoi key={x} x={x} y={1500 - i * 80} h={700} k={0.22} c="#F4F0E8" n={2} />)}
        </g>
      )}
      {!night && !dream && !dawn && !has("incense") && (
        <path d="M70 320 L290 320 L660 1900 L120 1900Z" fill="#FFF6D8" opacity={mold ? 0.06 : 0.14} />
      )}
      {mold > 0 && <rect width={W} height={H} fill="#7A8A7A" opacity={0.22} style={{ mixBlendMode: "multiply" }} />}
      {has("feast") && <MamLe x={820} y={1330} />}
      {dream && <GiacMoBa />}
      {has("peek") && <KheCua />}
    </g>
  );
};

/* Mâm lễ chất cao trước ban thờ (lễ trả gấp ba): mâm đồng, xôi gấc, gà luộc, tháp hoa quả, vàng mã chồng cao, hương cháy */
const MamLe: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={150} rx={250} ry={40} fill="#000" opacity={0.25} />
      <rect x={-200} y={60} width={400} height={90} fill="#6A3A1E" stroke={LINE} strokeWidth={4} />
      <ellipse cx={0} cy={60} rx={230} ry={36} fill="#C8962E" stroke={LINE} strokeWidth={4} />
      {/* vàng mã chồng ba tầng */}
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-190 + (i % 2) * 6} y={-20 - i * 34} width={120} height={34} fill={i % 2 ? "#E8B83A" : "#D8402A"} stroke={LINE} strokeWidth={3} />)}
      <rect x={-176} y={-196} width={92} height={22} fill="#F0D060" stroke={LINE} strokeWidth={3} />
      {/* tháp hoa quả */}
      {[[-10, 30], [30, 30], [70, 30], [10, -4], [50, -4], [30, -38]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={22} fill={["#E8782A", "#E8B83A", "#8AB04A"][i % 3]} stroke={LINE} strokeWidth={3} />)}
      {/* đĩa xôi gấc, gà */}
      <ellipse cx={150} cy={36} rx={64} ry={26} fill="#C8301E" stroke={LINE} strokeWidth={3} />
      <path d="M110 20 Q140 -30 190 4 Q200 26 160 30Z" fill="#F0C060" stroke={LINE} strokeWidth={3} />
      {/* bó hương cháy */}
      {[-60, -40].map((xx, i) => (
        <g key={i}>
          <line x1={xx} y1={40} x2={xx + 4} y2={-60} stroke="#8A2A20" strokeWidth={4} />
          <circle cx={xx + 4} cy={-61} r={4} fill="#FFB040" />
          <path d={`M${xx + 4} -64 q${12 + Math.sin(f / 13 + i) * 12} -40 -6 -90`} stroke="#E0DCD4" strokeWidth={5} fill="none" opacity={0.45} />
        </g>
      ))}
    </g>
  );
};

/* Nhìn qua khe cửa kho: cả khung tối là hai cánh cửa gỗ, chỉ hở một khe dọc giữa, ánh vàng hắt ra, viền khe sáng nhòe */
const KheCua: React.FC = () => {
  const f = useCurrentFrame();
  const flick = 0.85 + 0.15 * Math.sin(f / 7) * Math.sin(f / 13);
  return (
    <g>
      <path fillRule="evenodd" d={`M0 0 H${W} V${H} H0Z M400 0 L690 0 L670 ${H} L420 ${H}Z`} fill="#1A120C" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i < 4 ? 40 + i * 90 : 740 + (i - 4) * 90} y1={0} x2={i < 4 ? 40 + i * 90 : 740 + (i - 4) * 90} y2={H} stroke="#0C0806" strokeWidth={6} />)}
      {[300, 1500].map((y) => <rect key={y} x={0} y={y} width={W} height={40} fill="#2A1C12" opacity={0.9} />)}
      <rect x={300} y={900} width={110} height={30} rx={8} fill="#3A2A1A" stroke="#0C0806" strokeWidth={4} />
      {/* viền khe sáng */}
      <path d={`M400 0 L420 ${H}`} stroke="#FFD890" strokeWidth={10} opacity={0.6 * flick} />
      <path d={`M690 0 L670 ${H}`} stroke="#FFD890" strokeWidth={10} opacity={0.6 * flick} />
      <rect x={380} y={0} width={320} height={H} fill="#FFC870" opacity={0.08 * flick} style={{ mixBlendMode: "screen" }} />
    </g>
  );
};

/* Giấc mơ của mẹ: kho phủ ánh vàng như nắng chiều, bụi lấp lánh; BÓNG một người phụ nữ ngồi thẳng trên chồng vải cao nhất,
 * QUAY LƯNG, khuất trong quầng sáng: chỉ dáng ngồi, búi tóc tròn, tà áo dài rủ xuống mép vải, đôi tay lật sổ trên đùi.
 * Không mặt, không mũ, không màu áo cụ thể (chưa có nguồn hình tượng Bà Chúa Kho). Chuyển động rất chậm, sáng tắt dần cuối cảnh. */
const GiacMoBa: React.FC = () => {
  const f = useCurrentFrame();
  const fade = 0.75 + 0.25 * Math.min(1, f / 30);
  const breath = Math.sin(f / 40) * 3;
  const S = "#B8873E"; // viền mềm màu hổ phách
  return (
    <g>
      {/* cả kho chìm vào ánh hổ phách tối, chỉ chỗ Bà ngồi sáng */}
      <rect width={W} height={H} fill="#7A4A18" opacity={0.55} style={{ mixBlendMode: "multiply" }} />
      <rect width={W} height={H} fill="#1A0E04" opacity={0.25} />
      <g opacity={fade}>
        <Glow x={560} y={640} r={820} k={1.5} />
        <ellipse cx={560} cy={620} rx={330} ry={460} fill="#FFE6B0" opacity={0.3} />
        <Bui x0={180} y0={200} w={760} h={1400} n={30} c="#FFF4D0" op={0.85} />
        {/* bóng người ngồi trên đỉnh chồng vải giữa (đỉnh ≈ y 745), quay lưng */}
        <g transform={`translate(600 ${770 + breath})`}>
          {/* tà áo dài rủ xuống mép chồng vải */}
          <path d="M-128 0 Q-160 130 -120 290 L120 290 Q160 130 128 0Z" fill="#FFF2D2" stroke={S} strokeWidth={3} />
          <path d="M-70 40 q-8 120 -2 240 M0 40 v245 M70 40 q8 120 2 240" stroke="#E8C88A" strokeWidth={4} fill="none" />
          {/* lưng, vai */}
          <path d="M-100 14 Q-116 -150 -66 -232 Q0 -266 66 -232 Q116 -150 100 14Z" fill="#FFEAC0" stroke={S} strokeWidth={3} />
          <path d="M-40 -200 q-10 100 -4 210 M40 -200 q10 100 4 210" stroke="#E8C88A" strokeWidth={4} fill="none" />
          {/* gáy, búi tóc tròn (không mũ, không khăn) */}
          <rect x={-20} y={-282} width={40} height={54} fill="#F4D8A8" stroke={S} strokeWidth={2} />
          <circle cx={0} cy={-314} r={48} fill="#4A3424" />
          <circle cx={0} cy={-350} r={26} fill="#3A2818" />
          {/* hai cánh tay ló hai bên hông, tay phải đỡ cuốn sổ đỏ */}
          <path d="M-100 -80 Q-156 -36 -134 14" stroke="#FFEAC0" strokeWidth={34} fill="none" strokeLinecap="round" />
          <path d="M100 -80 Q156 -36 134 14" stroke="#FFEAC0" strokeWidth={34} fill="none" strokeLinecap="round" />
          <rect x={118} y={-24} width={84} height={56} fill="#9A1E1A" stroke={LINE} strokeWidth={3} transform="rotate(14 160 4)" />
        </g>
      </g>
    </g>
  );
};

/* ---------- ĐƯỜNG TỈNH VEN TỪ SƠN: đường nhựa, cột điện, ruộng xa, mảnh đất trống cắm cọc / cổng nhà / xe tải ----------
 * Đứng trên đất: x≈0.3/0.6 y≈1700 size 600.
 * variants: plot (mảnh đất cắm cọc, chiều, mặc định) · truck (bãi hàng ở Lạng Sơn: xe tải nhỏ, bao vải, đồi xa) · gate (chạng vạng, cổng nhà gạch, đèn đường, xe Cub dựng) */
export const BeDuong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const truck = has("truck");
  const gate = has("gate");
  const sky = gate ? ["#3A3458", "#C87A5A"] : truck ? ["#A8B8C8", "#E0E4E0"] : ["#E8B070", "#F8E0B0"];
  return (
    <g>
      <defs>
        <linearGradient id="bckDuong" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bckDuong)" />
      {truck ? (
        <g>
          {/* đồi núi Lạng Sơn xa */}
          <path d="M0 900 Q180 640 360 820 Q520 600 700 800 Q880 620 1080 820 L1080 1100 L0 1100Z" fill="#7A8A8A" />
          <path d="M0 1000 Q260 860 520 960 Q800 860 1080 980 L1080 1100 L0 1100Z" fill="#6A7A6A" />
        </g>
      ) : (
        <g>
          {/* ruộng xa, rặng tre, mái nhà */}
          <rect x={0} y={900} width={W} height={300} fill={gate ? "#4A5A3A" : "#8AA05A"} />
          {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={i * 130} cy={900} rx={90} ry={60} fill={gate ? "#2E3A2A" : "#4A6A3A"} />)}
          {[200, 760].map((x) => <path key={x} d={`M${x - 80} 900 L${x} 840 L${x + 80} 900Z`} fill={gate ? "#4A2A2A" : "#A84A3A"} />)}
        </g>
      )}
      {/* cột điện, dây */}
      {[140, 640, 980].map((x, i) => <rect key={x} x={x} y={500 + i * 80} width={14} height={700 - i * 80} fill="#6A6A6A" />)}
      <path d="M147 520 Q400 600 647 600 Q820 640 987 680" stroke="#2A2A2A" strokeWidth={3} fill="none" />
      {/* đường nhựa chéo */}
      <path d="M0 1180 L1080 1080 L1080 1260 L0 1400Z" fill={gate ? "#3A3A40" : "#5A5A5A"} />
      <path d="M0 1290 L1080 1170" stroke="#E8E0C0" strokeWidth={5} strokeDasharray="40 40" opacity={0.7} />
      {/* nền đất trước */}
      <rect x={0} y={1360} width={W} height={H - 1360} fill={truck ? "#8A7A6A" : "#A8845A"} />
      <path d="M0 1400 L1080 1260 L1080 1300 L0 1440Z" fill="#000" opacity={0.15} />
      {has("plot") || (!truck && !gate) ? (
        <g>
          {/* cọc tre, dây căng ranh đất */}
          {[[120, 1500], [960, 1440], [1000, 1860], [80, 1880]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 8} y={y - 140} width={16} height={140} fill="#C8A86A" stroke={LINE} strokeWidth={3} />
              <rect x={x - 10} y={y - 140} width={20} height={20} fill={DO} />
            </g>
          ))}
          <path d="M120 1370 L960 1310 L1000 1730 L80 1750Z" fill="none" stroke="#F0E8D0" strokeWidth={3} />
          {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${100 + (i * 73) % 900} ${1500 + (i * 41) % 300} q6 -30 12 0 q6 -20 10 0`} stroke="#6A8A3A" strokeWidth={4} fill="none" />)}
          <ellipse cx={540} cy={1650} rx={120} ry={18} fill="#8A6A44" opacity={0.5} />
        </g>
      ) : null}
      {truck && (
        <g>
          {/* xe tải nhỏ màu xanh, thùng chất bao vải */}
          <g transform="translate(620 1420)">
            <rect x={-300} y={-360} width={420} height={280} fill="#3A6A8A" stroke={LINE} strokeWidth={5} />
            {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <path key={`${r}${c}`} d={`M${-290 + c * 100} ${-380 - r * 60} q50 -40 100 0 l0 60 l-100 0Z`} fill={r % 2 ? "#D8CCAA" : "#C8BC98"} stroke={LINE} strokeWidth={3} />))}
            <path d="M120 -300 L260 -300 L300 -200 L300 -80 L120 -80Z" fill="#4A7A9A" stroke={LINE} strokeWidth={5} />
            <path d="M140 -280 L240 -280 L270 -200 L140 -200Z" fill="#B8D0E0" stroke={LINE} strokeWidth={3} />
            {[-200, 220].map((cx) => <g key={cx}><circle cx={cx} cy={-70} r={58} fill="#1E1A1E" stroke={LINE} strokeWidth={4} /><circle cx={cx} cy={-70} r={22} fill="#9A9A9A" /></g>)}
          </g>
          <path d="M60 1800 Q80 1700 200 1690 Q300 1700 320 1800Z" fill="#C8BC98" stroke={LINE} strokeWidth={4} />
        </g>
      )}
      {gate && (
        <g>
          {/* cổng nhà gạch bên phải, đèn đường vàng, xe Cub dựng */}
          <rect x={760} y={900} width={60} height={560} fill="#B88A6A" stroke={LINE} strokeWidth={4} />
          <rect x={1020} y={900} width={60} height={560} fill="#B88A6A" stroke={LINE} strokeWidth={4} />
          <rect x={820} y={1000} width={200} height={460} fill="#5A6A7A" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={840 + i * 34} y1={1000} x2={840 + i * 34} y2={1460} stroke="#3A4A5A" strokeWidth={6} />)}
          <rect x={40} y={500} width={12} height={900} fill="#5A5A5A" />
          <path d="M46 510 Q100 480 140 500" stroke="#5A5A5A" strokeWidth={8} fill="none" />
          <circle cx={140} cy={512} r={16} fill="#FFD080" />
          <Glow x={140} y={540} r={500} k={0.8} />
          <path d="M110 520 L170 520 L460 1900 L-160 1900Z" fill="#FFD080" opacity={0.1} />
          <XeCub x={720} y={1780} s={1.45} flip />
          <Dem k={0.16} c="#6A6AA8" />
        </g>
      )}
      {!gate && !truck && <rect width={W} height={H} fill="#FFD8A0" opacity={0.12} style={{ mixBlendMode: "multiply" }} />}
      {/* chim bay xa (chuyển động nhỏ) */}
      {!gate && [0, 1, 2].map((i) => {
        const x = (i * 300 + f * 1.6) % 1200 - 60;
        return <path key={i} d={`M${x} ${300 + i * 40} q12 -12 24 0 q12 -12 24 0`} stroke="#3A3A3A" strokeWidth={3} fill="none" />;
      })}
    </g>
  );
};

/* ---------- NHÀ CÔ NỤ Ở LẠNG GIANG: mái rạ thấp, tường đất, bậc thềm gạch vỡ, sân đất, đống rơm, ruộng và đồi trung du ----------
 * Đứng giữa sân: x≈0.4/0.62 y≈1720 size 600. Ngồi bậc thềm: sit x≈0.36/0.6 y≈1560 size 560.
 * variants: dusk (chiều muộn, trời cam tím, khói bếp) */
export const NhaNu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dusk = has("dusk");
  return (
    <g>
      <defs>
        <linearGradient id="bckNu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dusk ? "#5A4A78" : "#A8C8D8"} />
          <stop offset="100%" stopColor={dusk ? "#F0A070" : "#E8EED8"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bckNu)" />
      {/* đồi trung du, ruộng */}
      <path d="M0 640 Q240 460 520 600 Q780 480 1080 620 L1080 900 L0 900Z" fill={dusk ? "#5A6A4A" : "#7A9A5A"} />
      <rect x={0} y={760} width={W} height={200} fill={dusk ? "#6A7A4A" : "#9AB86A"} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={780 + i * 22} x2={W} y2={770 + i * 24} stroke={dusk ? "#5A6A3A" : "#7A9A4A"} strokeWidth={3} />)}
      {/* nhà mái rạ */}
      <path d="M60 960 L540 700 L1020 960Z" fill={dusk ? "#8A6A3A" : "#B8944A"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${100 + i * 66} ${950 - Math.abs(7 - i) * 6} l-20 -60`} stroke="#8A6A2A" strokeWidth={4} />)}
      <rect x={120} y={960} width={840} height={420} fill={dusk ? "#8A7058" : "#B89A78"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={180 + i * 140} cy={1080 + (i % 2) * 120} rx={40} ry={20} fill="#8A6A4A" opacity={0.4} />)}
      {/* cửa, liếp tre, cửa sổ */}
      <rect x={420} y={1040} width={240} height={340} fill="#2A2018" stroke={LINE} strokeWidth={4} />
      {dusk && <><rect x={440} y={1060} width={200} height={300} fill="#FFB060" opacity={0.35} /><Glow x={540} y={1240} r={300} k={0.6} /></>}
      <rect x={200} y={1080} width={140} height={120} fill="#3A2A20" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={210 + i * 34} y={1080} width={8} height={120} fill="#6A4A2A" />)}
      {/* nón, quang gánh dựng tường */}
      <path d="M760 1120 L820 1060 L880 1120Z" fill="#D2B47A" stroke={LINE} strokeWidth={3} />
      <path d="M720 1380 L880 1180" stroke="#8A6A3A" strokeWidth={10} />
      <ellipse cx={720} cy={1330} rx={50} ry={16} fill="#8A6A3A" stroke={LINE} strokeWidth={3} />
      {/* bậc thềm gạch vỡ */}
      <rect x={100} y={1380} width={880} height={40} fill="#A86A4A" stroke={LINE} strokeWidth={4} />
      <path d="M300 1380 l20 40 M640 1380 l-16 40" stroke="#6A3A2A" strokeWidth={3} />
      {/* sân đất */}
      <rect x={0} y={1420} width={W} height={H - 1420} fill={dusk ? "#8A6A4A" : "#B08A5A"} />
      {/* đống rơm trái, chum nước phải, gà */}
      <path d="M-40 1700 Q20 1440 160 1440 Q280 1460 300 1700Z" fill="#D8B860" stroke={LINE} strokeWidth={4} />
      <rect x={120} y={1360} width={14} height={100} fill="#6A4A2A" />
      <path d="M900 1760 Q880 1620 960 1600 Q1040 1620 1020 1760Z" fill="#8A5A3A" stroke={LINE} strokeWidth={4} />
      <g transform={`translate(${780 + Math.sin(f / 25) * 20} 1820)`}>
        <ellipse cx={0} cy={0} rx={34} ry={22} fill="#C87A3A" stroke={LINE} strokeWidth={3} />
        <circle cx={28} cy={-22} r={12} fill="#C87A3A" stroke={LINE} strokeWidth={3} />
        <path d="M36 -34 l6 -8 l4 8Z" fill={DO} />
      </g>
      {/* khói bếp */}
      <Khoi x={900} y={760} h={300} k={dusk ? 0.4 : 0.25} c="#E8E4E0" n={2} />
    </g>
  );
};

/* ===================== CẬN CẢNH ===================== */

/* Cây vải bị rạch bọc ni lông: ngoài còn đẹp, lõi mốc đen từng vòng; ánh đèn tuýp lạnh */
const CVaiMoc: React.FC = () => {
  const f = useCurrentFrame();
  const m = Math.min(1, 0.4 + f / 120);
  return (
    <g>
      <Bg c="#2A2E28" light="#D8F0E0" lx={540} ly={500} k={0.18} />
      <rect x={0} y={1300} width={W} height={620} fill="#5A5A50" />
      {/* thân cây vải nằm chéo, bọc ni lông bóng */}
      <g transform="translate(-80 1180) rotate(-14)">
        <rect x={0} y={-220} width={900} height={440} fill="#C83A4A" stroke={LINE} strokeWidth={6} />
        <g fill="#FFF8E8" opacity={0.85}>{Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={30 + (i * 53) % 880} cy={-190 + ((i * 97) % 380)} r={10} />)}</g>
        <rect x={0} y={-220} width={900} height={440} fill="#E8F0F8" opacity={0.18} stroke="#E8F0F8" strokeWidth={4} />
        <path d="M60 -200 L860 -190" stroke="#FFFFFF" strokeWidth={10} opacity={0.45} />
      </g>
      {/* mặt cắt: đầu cây vải lớn, lõi mốc */}
      <g transform="translate(760 960)">
        <circle cx={0} cy={0} r={300} fill="#C83A4A" stroke={LINE} strokeWidth={6} />
        {[0.85, 0.7, 0.55, 0.4, 0.26].map((k, i) => <circle key={i} cx={0} cy={0} r={300 * k} fill="none" stroke="#7A1E28" strokeWidth={4} opacity={0.6} />)}
        <circle cx={0} cy={0} r={300 * m * 0.8} fill="#1A221A" opacity={0.85} />
        {Array.from({ length: 18 }).map((_, i) => (
          <circle key={i} cx={Math.cos(i * 0.9) * 300 * m * (0.5 + (i % 4) * 0.12)} cy={Math.sin(i * 1.3) * 300 * m * (0.5 + (i % 3) * 0.14)} r={22 + (i % 3) * 10} fill={i % 2 ? "#2E4A2A" : "#4A5A38"} opacity={0.8} />
        ))}
        <circle cx={0} cy={0} r={36} fill="#3A2A20" />
        {/* vết rạch ni lông */}
        <path d="M-320 -60 L-180 -40 L-200 40 L-330 30Z" fill="#E8F0F8" opacity={0.4} stroke="#E8F0F8" strokeWidth={3} />
      </g>
      <Tay x={-40} y={600} ang={20} s={1.2} c="#D8A882" sleeve="#5A5A6A" />
      <rect width={W} height={H} fill="#4A6A5A" opacity={0.2} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/* Sổ nợ bìa đỏ mở, cận dòng "Nụ, vải hoa, 11.400.000"; bút bi, máy tính bỏ túi, ánh ngày */
const CSoNo: React.FC = () => (
  <g>
    <Bg c="#5A3A24" light="#FFE8B0" lx={540} ly={800} k={0.3} />
    <rect x={0} y={0} width={W} height={H} fill="#7A5236" opacity={0.6} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${i * 170} q540 30 1080 0`} stroke="#6A4428" strokeWidth={4} fill="none" opacity={0.5} />)}
    <SoNo x={520} y={940} s={2} rot={-4} />
    {/* dòng ghi rõ */}
    <g transform="translate(520 940) rotate(-4)">
      <rect x={14} y={-150} width={218} height={110} fill="#FFFBE8" opacity={0.85} />
      <text x={24} y={-108} fontFamily="'Patrick Hand', 'Comic Sans MS', cursive" fontSize={34} fill="#1E2A7A">Nụ · vải hoa</text>
      <text x={24} y={-60} fontFamily="'Patrick Hand', 'Comic Sans MS', cursive" fontSize={34} fill="#1E2A7A">11.400.000</text>
    </g>
    <path d="M760 1480 L1000 1300" stroke="#E8E0D0" strokeWidth={22} strokeLinecap="round" />
    <path d="M760 1480 L800 1450" stroke="#1E2A7A" strokeWidth={22} strokeLinecap="round" />
    <rect x={80} y={1420} width={200} height={300} rx={14} fill="#3A3A3A" stroke={LINE} strokeWidth={4} />
    <rect x={100} y={1440} width={160} height={60} fill="#A8B8A0" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={104 + (i % 3) * 52} y={1520 + Math.floor(i / 3) * 48} width={40} height={36} rx={4} fill="#6A6A6A" />)}
  </g>
);

/* Tay xé trang sổ (trang có tên cô Nụ), giấy rách dần */
const CSoXe: React.FC = () => {
  const f = useCurrentFrame();
  const t = Math.min(1, f / 50);
  return (
    <g>
      <Bg c="#3A2818" light="#FFD8A0" lx={540} ly={900} k={0.25} />
      <SoNo x={500} y={1100} s={1.9} rot={-6} torn={t > 0.95} />
      {t <= 0.95 && (
        <g transform={`translate(560 820) rotate(${-6 - t * 30} 0 300)`}>
          <path d={`M0 -20 L440 -20 L440 600 L0 600 Z`} fill="#F0E6CE" stroke={LINE} strokeWidth={4} />
          {[0, 1, 2, 3].map((i) => <line key={i} x1={20} y1={40 + i * 56} x2={420} y2={40 + i * 56} stroke="#9AB0D0" strokeWidth={2} />)}
          <text x={30} y={86} fontFamily="'Patrick Hand', 'Comic Sans MS', cursive" fontSize={44} fill="#1E2A7A">Nụ · vải hoa</text>
          <path d={`M0 ${600 - t * 600} l18 20 l-14 22 l20 24`} stroke="#B8A888" strokeWidth={4} fill="none" />
        </g>
      )}
      <Tay x={1160} y={820 - t * 120} ang={200} s={1.3} c="#D8A882" sleeve="#6A4A5A" />
      <Tay x={-120} y={1200} ang={-6} s={1.2} c="#D8A882" sleeve="#6A4A5A" />
    </g>
  );
};

/* Cuống trang bị xé nham nhở giữa cuốn sổ đỏ; old: sổ cũ sờn, tay già (bây giờ) */
const CCuongXe: React.FC<{ old?: boolean }> = ({ old }) => (
  <g>
    <Bg c={old ? "#4A3A2A" : "#20140E"} light={old ? "#FFE8C0" : "#FFB860"} lx={540} ly={900} k={0.3} />
    <SoNo x={540} y={960} s={2} rot={2} torn text />
    {old && <rect x={40} y={600} width={1000} height={700} fill="#C8B080" opacity={0.18} />}
    <path d="M590 640 l18 24 l-12 30 l20 30 l-16 32 l14 30 l-18 34 l16 30 l-14 36 l20 30 l-16 40" stroke="#8A7A5A" strokeWidth={5} fill="none" />
    {old ? <Tay x={-80} y={1380} ang={-20} s={1.25} c="#C8A080" sleeve="#4A5A6A" /> : <Glow x={540} y={900} r={700} k={0.4} />}
  </g>
);

/* Gói lộc đỏ trên ban thờ nhỏ trong kho, hương cháy, sáng sớm */
const CLocDo: React.FC = () => (
  <g>
    <Bg c="#4A2A1A" light="#FFD8A0" lx={540} ly={800} k={0.35} />
    <rect x={0} y={0} width={W} height={1100} fill="#C8B488" opacity={0.6} />
    <BanThoKho x={540} y={1180} s={2.8} />
    <Glow x={540} y={900} r={600} k={0.5} />
  </g>
);

/* Trong mơ: đôi tay trong quầng sáng vàng lật chậm cuốn sổ đỏ, dừng ở cuống trang bị xé. Không thấy mặt. */
const CTayLatSo: React.FC = () => {
  const f = useCurrentFrame();
  const flip = Math.max(0, Math.min(1, (f - 20) / 60));
  return (
    <g>
      <Nen c="#8A5A20" />
      <Glow x={540} y={900} r={1100} k={1.4} />
      <rect width={W} height={H} fill="#FFE0A0" opacity={0.25} style={{ mixBlendMode: "screen" }} />
      {/* tà áo sáng làm nền (không màu cụ thể) */}
      <path d="M0 1300 Q540 1180 1080 1300 L1080 1920 L0 1920Z" fill="#F4E2B4" opacity={0.6} />
      <SoNo x={540} y={1060} s={2} torn text />
      {flip < 1 && (
        <g transform={`translate(560 1060) scale(${1 - 2 * flip} 1)`}>
          <path d="M0 -320 L460 -320 L460 320 L0 320Z" fill="#F2EAD4" stroke={LINE} strokeWidth={3} opacity={0.95} />
        </g>
      )}
      {/* đôi tay mờ trong sáng */}
      <g opacity={0.85}>
        <Tay x={-60} y={1260} ang={-14} s={1.25} c="#F0D8B0" sleeve="#F4E6C0" />
        <Tay x={1140} y={1200 - flip * 60} ang={196} s={1.2} c="#F0D8B0" sleeve="#F4E6C0" />
      </g>
      <Bui x0={100} y0={300} w={880} h={1300} n={22} c="#FFF8E0" op={0.8} />
    </g>
  );
};

/* Bao vải mục: bàn tay kéo lên, vải rách tơi như giấy ướt */
const CVaiMuc: React.FC = () => {
  const f = useCurrentFrame();
  const pull = Math.min(1, f / 60);
  return (
    <g>
      <Bg c="#3A3428" light="#D8E0D0" lx={540} ly={700} k={0.2} />
      <path d="M100 1900 Q60 1200 540 1120 Q1020 1200 980 1900Z" fill="#B8AC88" stroke={LINE} strokeWidth={6} />
      <path d="M200 1300 Q540 1200 880 1300 L880 1700 L200 1700Z" fill="#7A6A4A" />
      <g transform={`translate(0 ${-pull * 160})`}>
        <path d="M300 1260 Q540 1180 780 1260 L760 1420 L700 1400 L660 1460 L600 1410 L540 1470 L480 1400 L420 1450 L360 1400 L320 1430Z" fill="#8A9AB0" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={340 + (i * 37) % 420} cy={1280 + ((i * 53) % 130)} r={8 + (i % 3) * 5} fill="#4A4030" opacity={0.8} />)}
        <Tay x={760} y={1150} ang={160} s={1.1} c="#D8A882" sleeve="#5A3A3A" />
      </g>
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${400 + i * 40} ${1480 + (i % 3) * 20} l10 ${20 + pull * 40} l-12 4Z`} fill="#6A7A90" opacity={0.8} />)}
      <rect width={W} height={H} fill="#5A6A5A" opacity={0.2} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/* Gói tiền trong hai bàn tay đưa ra, sân đất chiều */
const CGoiTien: React.FC = () => (
  <g>
    <Bg c="#7A5A3A" light="#FFC890" lx={540} ly={700} k={0.35} />
    <rect x={0} y={1100} width={W} height={820} fill="#9A7A52" />
    <g transform="translate(540 1060)">
      <rect x={-170} y={-110} width={340} height={220} rx={14} fill="#E8E0C8" stroke={LINE} strokeWidth={5} />
      <path d="M-170 -30 h340" stroke="#B8A880" strokeWidth={4} />
      <rect x={-140} y={-140} width={280} height={40} fill="#5A9A6A" stroke={LINE} strokeWidth={3} />
      <rect x={-120} y={-160} width={240} height={30} fill="#C86A6A" stroke={LINE} strokeWidth={3} />
    </g>
    <Tay x={-120} y={1140} ang={-10} s={1.3} c="#D8A882" sleeve="#4A5A7A" />
    <Tay x={1200} y={1140} ang={190} s={1.3} c="#D8A882" sleeve="#4A5A7A" />
  </g>
);

/* Tay bà Lựu (nhẫn vàng, tay áo tím) gõ gõ cuốn sổ đỏ giấy tờ đất lên mặt bàn gỗ, bên cạnh máy tính, xấp tiền buộc chun */
const CGiayDat: React.FC = () => {
  const f = useCurrentFrame();
  const tap = Math.max(0, Math.sin(f / 5)) * 26;
  return (
    <g>
      <Bg c="#3A2416" light="#FFD8A0" lx={540} ly={600} k={0.3} />
      <rect x={0} y={900} width={W} height={1020} fill="#7A4A2A" />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M0 ${960 + i * 130} q540 ${-20 + (i % 2) * 30} 1080 0`} stroke="#5A3418" strokeWidth={4} fill="none" opacity={0.6} />)}
      {/* xấp tiền, máy tính */}
      <g transform="translate(820 1500) rotate(8)">
        {[0, 1, 2].map((i) => <rect key={i} x={-120} y={-60 - i * 14} width={240} height={110} fill={i % 2 ? "#6AAA7A" : "#5A9A6A"} stroke={LINE} strokeWidth={3} />)}
        <rect x={-14} y={-104} width={28} height={130} fill="#D84A3A" />
      </g>
      <g transform="translate(220 1560) rotate(-10)">
        <rect x={-90} y={-130} width={180} height={260} rx={14} fill="#3A3A3A" stroke={LINE} strokeWidth={4} />
        <rect x={-70} y={-110} width={140} height={50} fill="#B8C8A0" />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-70 + (i % 3) * 50} y={-40 + Math.floor(i / 3) * 40} width={40} height={30} rx={4} fill="#5A5A5A" />)}
      </g>
      {/* sổ đỏ giấy đất */}
      <g transform={`translate(540 ${1180 - tap}) rotate(-6)`}>
        <rect x={-200} y={-140} width={400} height={280} rx={10} fill="#A81E18" stroke={LINE} strokeWidth={5} />
        <rect x={-170} y={-110} width={340} height={220} fill="none" stroke={VANG} strokeWidth={4} />
        <circle cx={0} cy={-30} r={40} fill="none" stroke={VANG} strokeWidth={5} />
        <path d="M-12 -30 l12 -20 l12 20 l-20 -12 h16Z" fill={VANG} />
        <rect x={-120} y={40} width={240} height={14} fill={VANG} opacity={0.8} />
        <rect x={-90} y={66} width={180} height={10} fill={VANG} opacity={0.6} />
      </g>
      <g transform={`translate(0 ${-tap})`}>
        <Tay x={1000} y={1110} ang={192} s={1.3} c="#E0B494" sleeve="#5A2A5A" />
        <circle cx={850} cy={1090} r={14} fill="none" stroke={VANG} strokeWidth={8} />
      </g>
    </g>
  );
};

/* Lịch bloc treo tường, tờ trên bị xé rơi dần; số đỏ to, dòng âm lịch, vòng bút bi khoanh ngày rằm ở tờ cuối */
const CLichBloc: React.FC = () => {
  const f = useCurrentFrame();
  const fall = Math.max(0, Math.min(1, (f - 30) / 40));
  const To: React.FC<{ so: string; sub: string; dx?: number; dy?: number; rot?: number; op?: number }> = ({ so, sub, dx = 0, dy = 0, rot = 0, op = 1 }) => (
    <g transform={`translate(${540 + dx} ${980 + dy}) rotate(${rot})`} opacity={op}>
      <rect x={-260} y={-300} width={520} height={600} fill="#F6F0E2" stroke={LINE} strokeWidth={4} />
      <rect x={-260} y={-300} width={520} height={80} fill={DO} />
      <text x={0} y={-246} textAnchor="middle" fontSize={44} fontWeight={800} fill="#FFF4D8" fontFamily="sans-serif">THÁNG CHẠP</text>
      <text x={0} y={90} textAnchor="middle" fontSize={300} fontWeight={900} fill={DO} fontFamily="serif">{so}</text>
      <text x={0} y={200} textAnchor="middle" fontSize={40} fill="#3A3A3A" fontFamily="sans-serif">{sub}</text>
    </g>
  );
  return (
    <g>
      <Bg c="#5A4A36" light="#FFE8C0" lx={540} ly={700} k={0.25} />
      <rect x={0} y={0} width={W} height={H} fill="#C8B890" opacity={0.5} />
      {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={(i * 211) % 1080} cy={300 + ((i * 237) % 1300)} rx={90} ry={50} fill="#8A8060" opacity={0.25} />)}
      <circle cx={540} cy={620} r={12} fill="#3A3A3A" />
      <rect x={270} y={660} width={540} height={40} fill="#6A4A2A" stroke={LINE} strokeWidth={4} />
      {/* các tờ còn lại dày phía sau */}
      {[10, 6, 3].map((d) => <rect key={d} x={280 + d} y={690 + d} width={520} height={600} fill="#E8E0CC" stroke={LINE} strokeWidth={2} />)}
      <To so="3" sub="Còn 12 ngày đến rằm" />
      {fall < 1 && <To so="2" sub="" dx={fall * 260} dy={fall * 900} rot={fall * 40} op={1 - fall * 0.6} />}
    </g>
  );
};

/* Câu hỏi giữa video: nửa trên là đền Bà trên núi trong khói hương, nửa dưới cuống trang sổ bị xé; vệt chéo chia đôi */
const CNoAi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#1A120C" />
      <g>
        <rect x={0} y={0} width={W} height={960} fill="#C88A50" />
        <path d="M0 700 Q260 380 560 360 Q840 360 1080 560 L1080 960 L0 960Z" fill="#4A5A3A" />
        <g transform="translate(560 620)">
          <rect x={-180} y={-40} width={360} height={200} fill="#8A3A2A" stroke={LINE} strokeWidth={5} />
          <path d="M-220 -40 Q0 -140 220 -40Z" fill="#5A2A1E" stroke={LINE} strokeWidth={5} />
          <rect x={-50} y={40} width={100} height={120} fill="#FFC870" />
          <Glow x={0} y={100} r={220} k={0.8} />
        </g>
        {[400, 560, 720].map((x, i) => <Khoi key={x} x={x} y={900} h={500} k={0.3} c="#F4ECE0" n={2} />)}
        <rect x={0} y={0} width={W} height={960} fill="#F8C880" opacity={0.12 + 0.04 * Math.sin(f / 20)} />
      </g>
      <g>
        <path d={`M0 1020 L${W} 900 L${W} ${H} L0 ${H}Z`} fill="#20140E" />
        <SoNo x={540} y={1500} s={1.6} rot={-4} torn text />
        <Glow x={560} y={1500} r={600} k={0.35} />
      </g>
      <path d={`M0 1020 L${W} 900`} stroke="#F4E2B4" strokeWidth={12} />
    </g>
  );
};

const CLOSEUP_BCK_LIST: Record<string, [string, React.FC]> = {
  giayDat: ["tay bà cho vay (nhẫn vàng) gõ cuốn sổ đỏ giấy đất lên bàn, xấp tiền, máy tính", CGiayDat],
  lichBloc: ["lịch bloc tháng Chạp: tờ số 2 bị xé rơi, lộ số 3, 'còn 12 ngày đến rằm'", CLichBloc],
  noAi: ["chia đôi: đền Bà trên núi khói hương / cuống trang sổ bị xé", CNoAi],
  vaiMoc: ["cây vải hoa rạch bọc ni lông, ngoài còn đẹp, lõi mốc đen từng vòng, ánh đèn tuýp lạnh", CVaiMoc],
  soNo: ["sổ nợ bìa đỏ mở, dòng ghi 'Nụ · vải hoa · 11.400.000', bút bi, máy tính bỏ túi", CSoNo],
  soXe: ["tay xé trang sổ có tên cô Nụ khỏi cuốn sổ đỏ", CSoXe],
  cuongXe: ["cuống trang bị xé nham nhở giữa cuốn sổ đỏ, ánh đèn", () => <CCuongXe />],
  cuongXeGia: ["cuốn sổ đỏ cũ sờn còn cuống trang xé, tay già vuốt mép (bây giờ)", () => <CCuongXe old />],
  locDo: ["gói lộc đỏ trên ban thờ nhỏ trong kho vải, bát hương, lọ cúc", CLocDo],
  tayLatSo: ["trong mơ: đôi tay trong quầng sáng vàng lật cuốn sổ đỏ đến cuống trang bị xé (không thấy mặt)", CTayLatSo],
  vaiMuc: ["bao vải mục: tay kéo lên, vải rách tơi, đốm mục", CVaiMuc],
  goiTien: ["gói tiền giấy trong hai bàn tay đưa ra, sân đất chiều", CGoiTien],
};
export const CLOSEUP_BCK = Object.keys(CLOSEUP_BCK_LIST);
export const CLOSEUP_BCK_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_BCK_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupBCK: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_BCK_LIST[item]?.[1];
  return C ? <C /> : null;
};
