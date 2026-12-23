import React from "react";

/* Phụ kiện nhân vật của tập "Chầu Năm về trên người cô em dâu" (15/12/2026), gọi từ Character.tsx qua trường `phu`.
 * Tọa độ theo khung nhân vật 200x400. */
export type PhuKien = "bot" | "gui" | "van";
const L = "#2B2233";

/** bọt xà phòng bám bàn tay (tâm 0,0 = bàn tay) */
export const BotTay: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {[[-9, -4, 7], [6, -8, 6], [10, 4, 8], [-4, 8, 8], [2, -1, 7], [-12, 8, 5], [12, -8, 4]].map(([x, y, r], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={r + Math.sin(f / 9 + i) * 0.6} fill="#F4FAFF" stroke="#9FBBD0" strokeWidth={1.2} />
        <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.25} fill="#fff" />
      </g>
    ))}
    {[0, 1].map((k) => {
      const t = ((f + k * 31) % 62) / 62;
      return <circle key={k} cx={k ? 6 : -5} cy={12 + t * 44} r={2.4} fill="#EAF6FF" stroke="#9FBBD0" strokeWidth={1} opacity={1 - t} />;
    })}
  </g>
);

/** gùi nan: truoc = nhìn từ trước (nhô sau vai), sau = nhìn từ lưng (che lưng) */
export const Gui: React.FC<{ sau?: boolean }> = ({ sau }) =>
  sau ? (
    <g>
      <path d="M52 138 L148 138 L136 262 L64 262Z" fill="#B88A4A" stroke={L} strokeWidth={3} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${54 + i * 2} ${156 + i * 22} L${146 - i * 2} ${156 + i * 22}`} stroke="#8A6230" strokeWidth={4} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${66 + i * 14} 140 L${72 + i * 11} 260`} stroke="#8A6230" strokeWidth={2.5} />)}
      <ellipse cx={100} cy={138} rx={48} ry={10} fill="#8A6230" stroke={L} strokeWidth={3} />
      <path d="M66 134 Q80 112 100 118 Q122 108 136 134Z" fill="#7A8A9A" stroke={L} strokeWidth={2.5} />
    </g>
  ) : (
    <g>
      <path d="M38 118 L162 118 L150 236 L50 236Z" fill="#B88A4A" stroke={L} strokeWidth={3} strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M40 ${134 + i * 24} L160 ${134 + i * 24}`} stroke="#8A6230" strokeWidth={4} />)}
      <ellipse cx={100} cy={118} rx={62} ry={9} fill="#8A6230" stroke={L} strokeWidth={3} />
    </g>
  );

/** hai quai gùi vắt vai (vẽ trên thân áo) */
export const QuaiGui: React.FC = () => <path d="M70 134 Q62 180 60 222 M130 134 Q138 180 140 222" stroke="#6A4A24" strokeWidth={8} fill="none" strokeLinecap="round" />;

/** chồng ván bóc vác trên vai phải */
export const VanVai: React.FC = () => (
  <g transform="rotate(-9 130 128)">
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-30 + i * 4} y={122 - i * 10} width={290} height={9} fill={i % 2 ? "#E8C88E" : "#D8B070"} stroke={L} strokeWidth={2} />)}
  </g>
);

/** chân nhấc cao quá gối như đang trèo (thay chân phải) */
export const ChanCao: React.FC<{ pants: string; f: number }> = ({ pants, f }) => {
  const u = Math.sin(f / 14) * 6;
  return (
    <g>
      <path d={`M104 250 L128 250 L176 ${216 + u} L182 ${238 + u} L134 280 L104 280Z`} fill={pants} stroke={L} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M160 ${222 + u} L184 ${222 + u} L186 ${312 + u} L162 ${312 + u}Z`} fill={pants} stroke={L} strokeWidth={3} strokeLinejoin="round" />
      <rect x={158} y={308 + u} width={36} height={12} rx={6} fill="#5B3A29" stroke={L} strokeWidth={2.5} />
    </g>
  );
};
