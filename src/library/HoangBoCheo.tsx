import React from "react";

/* Đồ trong tay giá Ông Hoàng Bơ (15/12/2026, tập "Thuyền ấy của ai?"): tách file riêng để Character.tsx gọi sang, không vòng import.
 * cheoMe: mái chèo gỗ cũ chạy dọc theo cánh tay (chĩa khi tay "point") · cheoDung: mái chèo dựng đứng, lá chèo lên trên · quatGiay: quạt giấy trắng viền vàng.
 * Lá chèo mẻ một miếng tròn như vảy cá ở mép. Gốc (0,0) = bàn tay. */
export const MaiCheo: React.FC<{ line: string }> = ({ line }) => (
  <g strokeLinejoin="round">
    <rect x={-13} y={-92} width={26} height={11} rx={5} fill="#6E4726" stroke={line} strokeWidth={2} />
    <rect x={-4.5} y={-84} width={9} height={206} rx={4} fill="#9A6A3C" stroke={line} strokeWidth={2.2} />
    <path d="M-5 112 Q-24 130 -22 168 L-19 214 Q0 234 18 214 L20 202 Q7 198 8 187 Q9 176 21.5 175 L21 152 Q19 128 5 112Z" fill="#A87746" stroke={line} strokeWidth={2.4} />
    <path d="M0 120 L0 218 M-11 140 Q-12 180 -9 208 M10 138 Q12 152 11 166" stroke="#6E4726" strokeWidth={1.6} fill="none" opacity={0.75} />
    <path d="M-6 100 h12 M-6 106 h12" stroke="#E3C27A" strokeWidth={3} />
  </g>
);

export const DoHoangBo: React.FC<{ kind: "cheoMe" | "cheoDung" | "quatGiay" | "phongBi"; line: string }> = ({ kind, line }) => {
  if (kind === "cheoMe") return <g transform="rotate(-37)"><MaiCheo line={line} /></g>;
  if (kind === "cheoDung") return <g transform="rotate(206) translate(0 -6)"><MaiCheo line={line} /></g>;
  if (kind === "phongBi")
    return (
      <g transform="translate(0 2) rotate(-6)">
        <rect x={-36} y={-24} width={72} height={46} rx={3} fill="#F6EFDC" stroke={line} strokeWidth={2.6} />
        <path d="M-36 -22 L0 6 L36 -22" stroke={line} strokeWidth={2.2} fill="none" /><rect x={-8} y={-2} width={16} height={14} fill="#C8261E" />
      </g>
    );
  const nan = [-60, -40, -20, 0, 20, 40, 60];
  const p = (deg: number, r: number) => `${Math.sin((deg * Math.PI) / 180) * r} ${-Math.cos((deg * Math.PI) / 180) * r}`;
  return (
    <g transform="translate(0 4)">
      <path d={`M${p(-66, 22)} L${p(-66, 66)} A66 66 0 0 1 ${p(66, 66)} L${p(66, 22)} A22 22 0 0 0 ${p(-66, 22)}Z`} fill="#FBF7EC" stroke={line} strokeWidth={2.4} />
      <path d={`M${p(-66, 60)} A60 60 0 0 1 ${p(66, 60)}`} stroke="#E3B23C" strokeWidth={5} fill="none" />
      {nan.map((d) => <path key={d} d={`M0 0 L${p(d, 64)}`} stroke="#B08A50" strokeWidth={1.8} />)}
      <path d={`M${p(-36, 44)} q8 -9 16 0 q8 9 16 0 q8 -9 16 0`} stroke="#7FA8C8" strokeWidth={2.4} fill="none" />
      <circle r={4} fill="#8A5A30" stroke={line} strokeWidth={1.5} />
    </g>
  );
};
