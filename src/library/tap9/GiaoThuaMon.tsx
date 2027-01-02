import React from "react";

/** Bản chép các món gài (đèn dầu thủy tinh, ấm chén, hộp mứt lạc) của ../DoAff.tsx, ../DoChe.tsx cho tập giao-thua-bo-ngoai-cong, để đặt vào trong nền sau lưng người.
 *  Phải chép vì DoAff nhập LINE từ Character ở cấp module: nhập thẳng từ tap9 là thành vòng lặp import. */
const L = "#2B2233";
const CHE_GIA = "#2FD65C"; // màu xanh giả, gắt
const CHE_THAT = "#E2CF6A"; // nước chè thật, vàng nhạt
const ChenChe: React.FC<{ x?: number; y?: number; s?: number; c?: string; trong?: boolean }> = ({ x = 0, y = 0, s = 1, c = CHE_GIA, trong }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {c === CHE_GIA && !trong && <ellipse cx={0} cy={-30} rx={44} ry={30} fill={c} opacity={0.22} />}
    <path d="M-22 -30 Q-20 -4 -9 0 L9 0 Q20 -4 22 -30Z" fill="#FBF8F0" stroke={L} strokeWidth={2.5} />
    <path d="M-17 -14 Q0 -8 17 -14" stroke="#4A78B8" strokeWidth={2} fill="none" />
    <ellipse cx={0} cy={-30} rx={22} ry={7} fill="#FBF8F0" stroke={L} strokeWidth={2.5} />
    {!trong && <ellipse cx={0} cy={-29.5} rx={18} ry={5} fill={c} />}
  </g>
);
const AmChe: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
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
export const BoAmChen: React.FC<{ x?: number; y?: number; s?: number; f?: number; khoi?: boolean }> = ({ x = 0, y = 0, s = 1, f = 0, khoi = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 -10 L110 -10 L98 12 L-98 12Z" fill="#8A4A24" stroke={L} strokeWidth={2.5} />
    <path d="M-104 -6 L104 -6" stroke="#5A2E14" strokeWidth={2} />
    <AmChe x={-40} y={-10} s={1.05} />
    {/* hoa xanh trên thân ấm */}
    <g transform="translate(-40 -36)" fill="#4A78B8">
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-7} rx={3} ry={6} transform={`rotate(${a})`} />)}
    </g>
    <ChenChe x={40} y={-10} s={0.78} c={CHE_THAT} />
    <ChenChe x={78} y={-10} s={0.78} c={CHE_THAT} trong />
    <ChenChe x={60} y={-30} s={0.72} c={CHE_THAT} trong />
    {khoi && (
      <g opacity={0.55}>
        {[0, 1].map((i) => (
          <path key={i} d={`M${40 + i * 6} -44 q${6 + Math.sin(f / 9 + i) * 6} -16 0 -32 q${-6 + Math.cos(f / 11 + i) * 6} -14 0 -28`} stroke="#FFFFFF" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.5 + Math.sin(f / 13 + i) * 0.2} />
        ))}
      </g>
    )}
  </g>
);
export const HopMutLac: React.FC<{ x?: number; y?: number; s?: number; mo?: boolean }> = ({ x = 0, y = 0, s = 1, mo = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {mo && (
      <g>
        <path d="M-96 -70 L96 -70 L90 -150 L-90 -150Z" fill="#B8231E" stroke={L} strokeWidth={2.5} />
        <path d="M-80 -140 L80 -140 L76 -80 L-76 -80Z" fill="#D63A2E" />
        {[[-50, -112], [-20, -98], [20, -118], [50, -100]].map(([cx, cy], i) => (
          <g key={i} transform={`translate(${cx} ${cy})`} fill="#F7B5C4">
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-6} rx={3.2} ry={6} transform={`rotate(${a})`} />)}
            <circle r={2.2} fill="#F6D34A" />
          </g>
        ))}
      </g>
    )}
    <path d="M-100 0 L100 0 L96 -70 L-96 -70Z" fill="#B8231E" stroke={L} strokeWidth={2.5} />
    <path d="M-90 -8 L90 -8 L87 -62 L-87 -62Z" fill="#D63A2E" />
    <path d="M-60 -40 q14 -14 28 0 M30 -30 q14 -14 28 0" stroke="#F6D34A" strokeWidth={3} fill="none" />
    {/* lạc bao đường */}
    {Array.from({ length: 14 }).map((_, i) => {
      const cx = -82 + (i % 7) * 27 + (i > 6 ? 12 : 0);
      const cy = -78 + (i > 6 ? -10 : 0) + ((i * 7) % 5);
      return <ellipse key={i} cx={cx} cy={cy} rx={13} ry={9} fill="#FBF6EA" stroke={L} strokeWidth={1.8} transform={`rotate(${(i * 37) % 40 - 20} ${cx} ${cy})`} />;
    })}
  </g>
);
