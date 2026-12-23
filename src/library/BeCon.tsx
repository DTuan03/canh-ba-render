import React from "react";
import { useCurrentFrame } from "remotion";

/* Đứa bé lả trong tay người lớn (15/12/2026): chỉ vẽ khi nhân vật có `beCon` và ở dáng "hug" (ôm) hoặc "point" (một tay bế, tay kia chìa nắm tiền).
 * Đầu ngả lên vai, mắt nhắm, má đỏ vì sốt, chân buông; nằm giữa thân và tay phải của người bế. Hệ tọa độ 200×400 của Character. */
export const BeCon: React.FC<{ ao: string; line: string }> = ({ ao, line }) => {
  const f = useCurrentFrame();
  const tho = Math.sin(f / 11) * 1.2;
  return (
    <g transform={`translate(0 ${tho})`}>
      <path d="M118 214 Q140 222 142 262 L128 264 Q124 240 106 232Z" fill="#3E4658" stroke={line} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M102 218 Q122 232 122 272 L108 274 Q106 246 90 232Z" fill="#4A5368" stroke={line} strokeWidth={2.5} strokeLinejoin="round" />
      <ellipse cx={136} cy={267} rx={9} ry={6} fill="#EFC6A6" stroke={line} strokeWidth={2} />
      <ellipse cx={116} cy={277} rx={9} ry={6} fill="#EFC6A6" stroke={line} strokeWidth={2} />
      <path d="M62 168 Q84 150 108 170 Q136 192 130 220 Q108 244 84 230 Q62 208 62 168Z" fill={ao} stroke={line} strokeWidth={3} strokeLinejoin="round" />
      <path d="M88 182 Q104 198 100 226" stroke={line} strokeWidth={2} fill="none" opacity={0.5} />
      <g transform="rotate(-24 66 152)">
        <circle cx={66} cy={150} r={29} fill="#F2CBAC" stroke={line} strokeWidth={3} />
        <path d="M37 150 Q34 118 66 118 Q98 118 95 150 Q86 134 66 134 Q46 134 37 150Z" fill="#1A1418" stroke={line} strokeWidth={2.5} />
        <path d="M49 153 q6 4 12 0 M71 153 q6 4 12 0" stroke={line} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        <ellipse cx={51} cy={163} rx={7} ry={4.5} fill="#E8604E" opacity={0.6} />
        <ellipse cx={82} cy={163} rx={7} ry={4.5} fill="#E8604E" opacity={0.6} />
        <path d="M61 169 q5 -4 10 0" stroke={line} strokeWidth={2.4} fill="none" />
      </g>
    </g>
  );
};

/* nắm tiền lẻ trong tay chìa ra */
export const NamTien: React.FC<{ line: string }> = ({ line }) => (
  <g>
    {[[-20, "#7FA8C8"], [2, "#D88A8A"], [22, "#8FBF8A"]].map(([r, c], i) => (
      <g key={i} transform={`rotate(${r})`}>
        <rect x={-11} y={-4} width={22} height={40} rx={2} fill={c as string} stroke={line} strokeWidth={2} />
        <circle cx={0} cy={16} r={5} fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.8} />
      </g>
    ))}
  </g>
);
