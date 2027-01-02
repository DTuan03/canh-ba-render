import React from "react";

/* Đèn dầu thủy tinh, tất len: chép NGUYÊN hình từ ../DoAff.tsx (không import được vì vòng lặp Character → tap9 → DoAff → Character). Đổi hình ở DoAff thì chép lại đây. */
const L = "#2B2233";

/** Đèn dầu thủy tinh cổ (bầu dầu tròn, cổ đồng, bóng loe): gốc (0,0) = đáy đế; cao ~170 ở s=1 */
export const DenDauThuyTinh: React.FC<{ x?: number; y?: number; s?: number; f?: number; chay?: boolean }> = ({ x = 0, y = 0, s = 1, f = 0, chay = true }) => {
  const lay = Math.sin(f / 5) * 3 + Math.sin(f / 2.3) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {chay && <ellipse cx={0} cy={-110} rx={120} ry={130} fill="#FFC56A" opacity={0.16} />}
      {/* đế */}
      <path d="M-34 0 L34 0 L26 -14 L-26 -14Z" fill="#B88A3E" stroke={L} strokeWidth={2.5} />
      <path d="M-20 -14 L20 -14 L14 -30 L-14 -30Z" fill="#8A6230" stroke={L} strokeWidth={2.5} />
      {/* bầu dầu thủy tinh */}
      <path d="M-14 -30 Q-46 -46 -44 -72 Q-40 -96 0 -98 Q40 -96 44 -72 Q46 -46 14 -30Z" fill="#DCEAF2" opacity={0.92} stroke={L} strokeWidth={2.5} />
      <path d="M-38 -66 Q-36 -50 -12 -36 L12 -36 Q36 -50 38 -66Z" fill="#E8B04C" opacity={0.7} />
      <path d="M-30 -84 q6 -8 14 -8" stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      {/* cổ đồng, núm vặn bấc */}
      <path d="M-12 -98 L12 -98 L10 -112 L-10 -112Z" fill="#B88A3E" stroke={L} strokeWidth={2.5} />
      <circle cx={18} cy={-104} r={5} fill="#8A6230" stroke={L} strokeWidth={2} />
      {/* bóng thủy tinh loe */}
      <path d="M-11 -112 Q-16 -130 -24 -150 Q-26 -170 -14 -178 L14 -178 Q26 -170 24 -150 Q16 -130 11 -112Z" fill="#EAF2F6" opacity={0.55} stroke={L} strokeWidth={2.5} />
      {/* ngọn lửa */}
      {chay && (
        <g transform={`translate(${lay * 0.3} 0)`}>
          <path d={`M0 -116 Q${8 + lay} -128 ${2 + lay * 0.5} -146 Q${-6 + lay} -130 0 -116Z`} fill="#F6B53C" />
          <path d={`M0 -118 Q${4 + lay * 0.5} -126 ${1 + lay * 0.3} -136 Q${-3 + lay * 0.5} -127 0 -118Z`} fill="#FFF0B0" />
        </g>
      )}
    </g>
  );
};

/** Đôi tất len cổ cao gấp lại, sọc nâu kem: gốc = đáy; rộng ~130 */
export const TatLen: React.FC<{ x?: number; y?: number; s?: number; mau?: string }> = ({ x = 0, y = 0, s = 1, mau = "#A66A48" }) => {
  const Mot: React.FC<{ dx: number; r: number }> = ({ dx, r }) => (
    <g transform={`translate(${dx} 0) rotate(${r})`}>
      <path d="M-22 -120 L22 -120 L24 -40 Q40 -30 44 -10 Q44 4 24 4 L-10 4 Q-26 2 -24 -20 Z" fill={mau} stroke={L} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M-22 -120 L22 -120 L22 -96 L-22 -96Z" fill="#F0E3C6" stroke={L} strokeWidth={2.5} />
      {[-112, -106, -100].map((yy) => <line key={yy} x1={-20} y1={yy} x2={20} y2={yy} stroke="#C9B48E" strokeWidth={1.5} />)}
      {[-84, -70, -56].map((yy) => <path key={yy} d={`M-22 ${yy} L22 ${yy}`} stroke="#F0E3C6" strokeWidth={5} />)}
      <path d="M-8 -2 Q14 0 40 -8" stroke="#F0E3C6" strokeWidth={6} fill="none" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Mot dx={-26} r={-6} />
      <Mot dx={30} r={5} />
    </g>
  );
};

