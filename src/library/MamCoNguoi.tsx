import React from "react";
/* Phục trang, đồ cầm tay vẽ đè lên Character cho tập "Mâm cỗ bẫy Thánh" (trường look.mamCo, 15/12/2026). Hệ tọa độ 200x400 của Character. */
export type MamCoKieu = "quan" | "quanRoi" | "quanGuom" | "quanMam" | "quanChuoi" | "linh" | "hoa" | "hoaChoi" | "mom" | "khanLam";
const L = "#2B2233";
const laQuan = (k: MamCoKieu) => k.startsWith("quan");

/** lưỡi gươm thẳng, gốc chuôi ở (0,0), mũi chĩa lên */
export const Guom: React.FC<{ dai?: number; ri?: number }> = ({ dai = 190, ri = 0 }) => (
  <g strokeLinejoin="round">
    <path d={`M-7 -22 L-6 ${-dai + 16} L0 ${-dai} L6 ${-dai + 16} L7 -22Z`} fill={ri ? "#9A4A26" : "#DCE6EE"} stroke={L} strokeWidth={2.5} />
    <path d={`M0 -24 V${-dai + 14}`} stroke={ri ? "#6A2E16" : "#8FA4B4"} strokeWidth={2} />
    <path d="M-20 -24 Q0 -34 20 -24 L18 -15 Q0 -22 -18 -15Z" fill="#D9A93C" stroke={L} strokeWidth={2.5} />
    <rect x={-5} y={-18} width={10} height={36} rx={4} fill="#3A1E2E" stroke={L} strokeWidth={2.5} /><path d="M-5 -8 h10 M-5 2 h10 M-5 12 h10" stroke="#D9A93C" strokeWidth={2} />
    <circle cy={22} r={6} fill="#D9A93C" stroke={L} strokeWidth={2.5} />
  </g>
);

/** sau lưng (vẽ trước thân) */
export const MamCoSau: React.FC<{ k: MamCoKieu }> = ({ k }) =>
  k === "quanMam" ? <g transform="translate(150 232) rotate(38)"><Guom dai={170} /></g> : null;

/** trên thân áo: áo bào tía hoa tròn chỉ vàng, đai ngọc, vỏ gươm · giáp lính */
export const MamCoThan: React.FC<{ k: MamCoKieu; kneel: boolean }> = ({ k, kneel }) => {
  if (k === "linh") return (
    <g><path d="M60 142 Q100 130 140 142 L146 226 L54 226Z" fill="#4A3E44" stroke={L} strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((r) => Array.from({ length: 6 }).map((_, c) => <path key={`${r}-${c}`} d={`M${62 + c * 13 + (r % 2) * 4} ${148 + r * 15} h10 v7 q-5 6 -10 0Z`} fill="#6E5E62" stroke={L} strokeWidth={1.4} />))}</g>
  );
  if (!laQuan(k)) return null;
  return (
    <g>
      <path d="M78 134 L100 176 L122 134" fill="#F0E8DA" stroke={L} strokeWidth={2.5} /><path d="M72 135 L100 188 L128 135" fill="none" stroke="#D9A93C" strokeWidth={5} />
      {[[74, 196], [126, 196], [100, 206]].map(([x, y], i) => <g key={i} stroke="#C99AE0" strokeWidth={1.8} fill="none" opacity={0.75}><circle cx={x} cy={y - 4} r={10} /><path d={`M${x - 6} ${y - 4} q6 -8 12 0 q-6 8 -12 0`} /></g>)}
      {!kneel && [[72, 290], [128, 290], [100, 322], [66, 340], [134, 340]].map(([x, y], i) => <g key={i} stroke="#C99AE0" strokeWidth={1.8} fill="none" opacity={0.6}><circle cx={x} cy={y} r={11} /><path d={`M${x - 7} ${y} q7 -9 14 0 q-7 9 -14 0`} /></g>)}
      <rect x={52} y={224} width={96} height={13} rx={3} fill="#1E1A22" stroke={L} strokeWidth={2.5} />
      {[62, 80, 98, 116, 134].map((x) => <rect key={x} x={x - 6} y={226} width={12} height={9} rx={2} fill="#BFE0C8" stroke={L} strokeWidth={1.8} />)}
      {k === "quan" && !kneel && <g transform="translate(146 232) rotate(14)"><rect x={-7} y={0} width={14} height={120} rx={5} fill="#2A1620" stroke={L} strokeWidth={2.5} /><path d="M-7 20 h14 M-7 96 h14" stroke="#D9A93C" strokeWidth={4} /><path d="M-16 -2 h32" stroke="#D9A93C" strokeWidth={7} /><rect x={-5} y={-34} width={10} height={32} rx={4} fill="#3A1E2E" stroke={L} strokeWidth={2.5} /></g>}
    </g>
  );
};

/** trên đầu: mũ phốc đầu đen hai dải rủ · mũ trụ lính · hoa nhài · miệng móm hở chỗ răng gãy */
export const MamCoDau: React.FC<{ k: MamCoKieu; frame: number; back?: boolean; open?: number }> = ({ k, frame, back, open = 0 }) => {
  const s = Math.sin(frame / 17) * 4;
  if (laQuan(k)) return (
    <g stroke={L} strokeWidth={3} strokeLinejoin="round">
      <path d={`M54 60 Q20 66 ${14 + s} 118 Q${20 + s} 126 ${28 + s} 118 Q34 82 58 74Z`} fill="#1C1822" /><path d={`M146 60 Q180 66 ${186 - s} 118 Q${180 - s} 126 ${172 - s} 118 Q166 82 142 74Z`} fill="#1C1822" />
      <path d="M64 44 Q62 4 84 2 Q100 2 100 14 Q100 2 116 2 Q138 4 136 44Z" fill="#26212E" /><path d="M100 14 V42" stroke="#3E3648" />
      <path d={back ? "M48 84 Q46 34 100 32 Q154 34 152 84 Q100 96 48 84Z" : "M48 72 Q46 34 100 32 Q154 34 152 72 Q100 52 48 72Z"} fill="#1C1822" />
      {!back && <path d="M52 70 Q100 50 148 70" stroke="#D9A93C" strokeWidth={4} fill="none" />}{!back && <rect x={91} y={42} width={18} height={14} rx={4} fill="#BFE0C8" strokeWidth={2.5} />}
      {!back && <path d="M72 108 Q84 100 98 106 M128 108 Q116 100 102 106" stroke="#1E1A22" strokeWidth={4.5} fill="none" strokeLinecap="round" transform="translate(0 -5)" />}
    </g>
  );
  if (k === "linh") return <g stroke={L} strokeWidth={3}><path d="M48 78 Q46 28 100 26 Q154 28 152 78 Q100 58 48 78Z" fill="#5E5258" /><path d="M96 28 h8 l3 -20 h-14Z" fill="#8A2E3A" /><path d="M50 76 Q44 104 54 122 M150 76 Q156 104 146 122" strokeWidth={9} stroke="#5E5258" fill="none" /></g>;
  if (k === "hoa" || k === "hoaChoi") return <g transform="translate(146 50)"><HoaNhai /></g>;
  if (k === "khanLam") return <g stroke={L} strokeWidth={3} strokeLinejoin="round"><path d="M46 82 Q40 20 100 18 Q160 20 154 82 Q136 52 100 50 Q64 52 46 82Z" fill="#2E6A92" /><path d="M52 60 Q76 36 118 34 M60 44 Q88 26 128 28 M148 58 Q136 42 118 34" stroke="#1E4A6A" strokeWidth={2.6} fill="none" /><path d="M50 78 Q46 100 50 120 M150 78 Q154 100 150 118" stroke="#1E1820" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
  if (k === "mom" && !back) return <g><path d={`M84 101 Q100 ${108 + open * 4} 116 101 Q112 ${120 + open * 10} 100 ${121 + open * 10} Q88 ${120 + open * 10} 84 101Z`} fill="#4A1E24" stroke={L} strokeWidth={2.5} /><path d="M87 103 h9 v6 h-7Z M106 103.6 h8 l-3 6 h-5Z" fill="#F6EEDC" stroke={L} strokeWidth={1.2} /></g>;
  return null;
};
export const HoaNhai: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} stroke={L} strokeWidth={1.8}><path d="M2 4 Q20 -4 26 10 Q12 16 2 4Z M-2 6 Q-4 22 10 26 Q14 14 -2 6Z" fill="#5E9A52" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-9} rx={5.4} ry={9} fill="#FFFDF4" transform={`rotate(${a})`} />)}<circle r={4} fill="#F2D06A" /></g>
);

/** trong tay phải, luôn dựng đứng (đã xoay ngược theo tay) */
export const MamCoTay: React.FC<{ k: MamCoKieu; frame: number }> = ({ k, frame }) => {
  if (k === "quanRoi") return <g strokeLinecap="round" fill="none"><path d="M0 8 L4 -44" stroke={L} strokeWidth={10} /><path d="M0 8 L4 -44" stroke="#7A4A2A" strokeWidth={6} /><path d={`M4 -44 Q${30 + Math.sin(frame / 8) * 10} -96 62 -70 Q96 -40 ${84 + Math.sin(frame / 9) * 14} 22`} stroke={L} strokeWidth={6} /><path d={`M4 -44 Q${30 + Math.sin(frame / 8) * 10} -96 62 -70 Q96 -40 ${84 + Math.sin(frame / 9) * 14} 22`} stroke="#4A2E1E" strokeWidth={3} /></g>;
  if (k === "quanGuom") return <g transform={`rotate(${-18 + Math.sin(frame / 13) * 2})`}><Guom dai={230} /></g>;
  if (k === "quanChuoi") return <g transform="rotate(150)"><path d="M-7 -22 L-5 -40 L0 -33 L3 -44 L7 -22Z" fill="#8A4222" stroke={L} strokeWidth={2.5} /><path d="M-20 -24 Q0 -34 20 -24 L18 -15 Q0 -22 -18 -15Z" fill="#D9A93C" stroke={L} strokeWidth={2.5} /><rect x={-5} y={-18} width={10} height={36} rx={4} fill="#3A1E2E" stroke={L} strokeWidth={2.5} /></g>;
  if (k === "hoaChoi") return <g><path d="M-6 -110 L2 110" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M-6 -110 L2 110" stroke="#B98A4A" strokeWidth={5} strokeLinecap="round" /><path d="M-8 100 L14 100 L30 152 Q4 162 -24 152Z" fill="#C9A050" stroke={L} strokeWidth={2.5} /><path d="M-4 104 L-12 150 M4 104 L4 154 M10 104 L20 150" stroke="#8A6A2A" strokeWidth={2} /><path d="M-9 108 h24" stroke="#8A3A2A" strokeWidth={5} /></g>;
  return null;
};

/** trước người (vẽ sau tay trái, trước tay phải): mâm nhỏ chìa lên */
export const MamCoTruoc: React.FC<{ k: MamCoKieu }> = ({ k }) =>
  k === "quanMam" ? (
    <g transform="translate(100 206)" stroke={L} strokeWidth={2.5}>
      <circle cx={-36} cy={-40} r={14} fill="#D9822E" /><path d="M-14 -34 Q-10 -64 12 -62 Q30 -60 28 -34Z" fill="#E8B85A" /><path d="M14 -58 l10 -12 l6 10" fill="#C8382E" /><path d="M36 -34 v-18 q-5 -8 0 -14 h8 q5 6 0 14 v18Z" fill="#E6ECEA" />
      <ellipse cy={-26} rx={66} ry={13} fill="#A8322A" /><path d="M-66 -26 Q-60 -6 0 -4 Q60 -6 66 -26" fill="#7A2220" /><path d="M-58 -20 Q0 0 58 -20" stroke="#E0B040" strokeWidth={3} fill="none" />
    </g>
  ) : null;
