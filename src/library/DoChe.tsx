import React from "react";

/* Đồ chè cầm tay (15/12/2026, tập "Cô Tám hất chén chè"): chén, cốc men có nắp, khay ấm chén. Dùng cho cả đạo cụ nhân vật (Character.tsx) lẫn cảnh. */
export const CHE_GIA = "#2FD65C"; // màu xanh giả, gắt
export const CHE_THAT = "#E2CF6A"; // nước chè thật, vàng nhạt
const L = "#2B2233";

/** chén sứ nhỏ: gốc (0,0) = đáy chén; rộng ~44 */
export const ChenChe: React.FC<{ x?: number; y?: number; s?: number; c?: string; trong?: boolean }> = ({ x = 0, y = 0, s = 1, c = CHE_GIA, trong }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {c === CHE_GIA && !trong && <ellipse cx={0} cy={-30} rx={44} ry={30} fill={c} opacity={0.22} />}
    <path d="M-22 -30 Q-20 -4 -9 0 L9 0 Q20 -4 22 -30Z" fill="#FBF8F0" stroke={L} strokeWidth={2.5} />
    <path d="M-17 -14 Q0 -8 17 -14" stroke="#4A78B8" strokeWidth={2} fill="none" />
    <ellipse cx={0} cy={-30} rx={22} ry={7} fill="#FBF8F0" stroke={L} strokeWidth={2.5} />
    {!trong && <ellipse cx={0} cy={-29.5} rx={18} ry={5} fill={c} />}
  </g>
);

/** cốc men trắng viền xanh, hình con gà con, có nắp: gốc = đáy cốc; cao ~90 */
export const CocNap: React.FC<{ x?: number; y?: number; s?: number; mo?: boolean }> = ({ x = 0, y = 0, s = 1, mo }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M30 -56 Q58 -56 56 -34 Q54 -14 30 -16" fill="none" stroke={L} strokeWidth={11} />
    <path d="M30 -56 Q58 -56 56 -34 Q54 -14 30 -16" fill="none" stroke="#F6F2E6" strokeWidth={6} />
    <path d="M-34 -70 L-32 -4 Q0 6 32 -4 L34 -70Z" fill="#F6F2E6" stroke={L} strokeWidth={2.5} />
    <path d="M-32 -8 Q0 2 32 -8" stroke="#2F5BA8" strokeWidth={4} fill="none" />
    <path d="M20 -68 L22 -4 Q28 -5 32 -6 L34 -70Z" fill="#000" opacity={0.07} />
    {/* gà con */}
    <g transform="translate(-3 -34)">
      <ellipse cx={0} cy={4} rx={13} ry={11} fill="#F6C93C" stroke={L} strokeWidth={1.6} />
      <circle cx={8} cy={-9} r={8} fill="#F6C93C" stroke={L} strokeWidth={1.6} />
      <path d="M15 -10 l7 2 l-7 3Z" fill="#E8702A" />
      <circle cx={10} cy={-11} r={1.5} fill={L} />
      <path d="M-4 15 v6 M4 15 v6" stroke="#E8702A" strokeWidth={2} />
    </g>
    <ellipse cx={0} cy={-70} rx={34} ry={9} fill="#F6F2E6" stroke="#2F5BA8" strokeWidth={4} />
    {mo ? (
      <g>
        <ellipse cx={0} cy={-50} rx={60} ry={60} fill={CHE_GIA} opacity={0.18} />
        <ellipse cx={0} cy={-69} rx={29} ry={6.5} fill={CHE_GIA} />
        <path d="M-18 -70 q10 -3 20 0" stroke="#B8FFC8" strokeWidth={2} fill="none" />
      </g>
    ) : (
      <g>
        <path d="M-35 -72 Q-30 -88 0 -90 Q30 -88 35 -72 Q0 -62 -35 -72Z" fill="#F6F2E6" stroke={L} strokeWidth={2.5} />
        <path d="M-33 -74 Q0 -64 33 -74" stroke="#2F5BA8" strokeWidth={3} fill="none" />
        <circle cx={0} cy={-93} r={5.5} fill="#2F5BA8" stroke={L} strokeWidth={2} />
      </g>
    )}
  </g>
);

/** ấm chè sứ: gốc = đáy ấm; vòi bên trái */
export const AmChe: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M30 -44 Q58 -46 54 -24 Q50 -8 30 -12" fill="none" stroke={L} strokeWidth={10} />
    <path d="M30 -44 Q58 -46 54 -24 Q50 -8 30 -12" fill="none" stroke="#F4EEE0" strokeWidth={5} />
    <path d="M-32 -18 Q-50 -24 -58 -50 L-48 -52 Q-44 -38 -30 -36Z" fill="#F4EEE0" stroke={L} strokeWidth={2.5} />
    <path d="M-34 -28 Q-34 -56 0 -56 Q34 -56 34 -28 Q34 0 0 0 Q-34 0 -34 -28Z" fill="#F4EEE0" stroke={L} strokeWidth={2.5} />
    <path d="M-20 -26 q10 -12 20 0 q10 12 20 0" stroke="#4A78B8" strokeWidth={3} fill="none" />
    <path d="M-20 -55 Q0 -68 20 -55Z" fill="#F4EEE0" stroke={L} strokeWidth={2.5} />
    <circle cx={0} cy={-65} r={5} fill="#4A78B8" stroke={L} strokeWidth={2} />
  </g>
);

/** khay gỗ có ấm và hai chén */
export const KhayChe: React.FC<{ x?: number; y?: number; s?: number; c?: string }> = ({ x = 0, y = 0, s = 1, c = CHE_GIA }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-66 -8 L66 -8 L58 8 L-58 8Z" fill="#8A4A24" stroke={L} strokeWidth={2.5} />
    <AmChe x={-18} y={-8} s={0.75} />
    <ChenChe x={38} y={-8} s={0.8} c={c} />
  </g>
);

/** cốc thủy tinh nước trắng trong vắt: gốc = đáy cốc; cao ~56 */
export const CocTrong: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-18 -54 L-14 0 Q0 4 14 0 L18 -54Z" fill="#EAF6FA" opacity={0.8} />
    <path d="M-16 -38 L-13 -2 Q0 2 13 -2 L16 -38Z" fill="#BFE2F0" />
    <path d="M-18 -54 L-14 0 Q0 4 14 0 L18 -54Z" fill="none" stroke={L} strokeWidth={2.5} />
    <ellipse cx={0} cy={-54} rx={18} ry={4.5} fill="#F6FCFE" stroke={L} strokeWidth={2.5} />
    <path d="M-11 -44 L-9 -10" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
  </g>
);
