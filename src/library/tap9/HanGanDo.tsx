import React from "react";
import { LINE } from "../Character";
import type { DoTap } from "./kieu";

/* Áo mũ, đồ cầm tay tập "le-han-gan" (Lễ hàn gắn ba mươi triệu, Chầu Bát Nàn). Mọi khóa có tiền tố hanGan. Cách dùng: ./kieu.ts
 * QUY ƯỚC TAI: nhân vật luôn nhìn ra người xem, nên tai PHẢI của cô Quý ở bên TRÁI khung, tai TRÁI (điếc) ở bên PHẢI khung (quay lưng thì ngược lại). */

const VANG = "#F0B92E", VANG2 = "#FFE79A", SON = "#B8281E";

/** cờ lệnh đuôi nheo vàng viền đỏ, cán sơn son: gốc = bàn tay */
export const CoLenhBat: React.FC<{ f: number; s?: number }> = ({ f, s = 1 }) => {
  const a = Math.sin(f / 7) * 6, b = Math.sin(f / 7 + 1.3) * 9;
  return (
    <g transform={`scale(${s})`}>
      <rect x={-4} y={-176} width={8} height={226} rx={3} fill="#9A2018" stroke={LINE} strokeWidth={2} />
      <path d="M0 -204 Q12 -186 0 -174 Q-12 -186 0 -204Z" fill={VANG2} stroke={LINE} strokeWidth={2} />
      <path d={`M4 -170 Q42 ${-180 + a} 120 ${-150 + b} L86 ${-126 + b} L116 ${-98 + b} Q46 ${-92 + a} 4 -84Z`} fill={SON} stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
      <path d={`M4 -160 Q40 ${-168 + a} 94 ${-146 + b} L70 ${-126 + b} L90 ${-104 + b} Q42 ${-102 + a} 4 -94Z`} fill={VANG} />
      <circle cx={36} cy={-130 + a * 0.7} r={15} fill={SON} /><path d={`M36 ${-141 + a * 0.7} q9 11 0 22 q-9 -11 0 -22Z`} fill={VANG2} />
      <path d={`M-2 -168 q-14 20 -8 48 M-2 -168 q-6 24 2 44`} stroke={VANG} strokeWidth={3} fill="none" />
    </g>
  );
};
/** kiếm lệnh lưỡi thẳng: gốc = bàn tay nắm chuôi, mũi chúc lên */
export const KiemLenh: React.FC<{ r?: number; s?: number }> = ({ r = -8, s = 1 }) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <path d="M-8 -22 L-6 -164 L0 -186 L6 -164 L8 -22Z" fill="#E4EAEE" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" /><path d="M0 -176 V-24" stroke="#9FB0BC" strokeWidth={2.5} />
    <path d="M-22 -24 Q0 -34 22 -24 L18 -13 Q0 -20 -18 -13Z" fill={VANG} stroke={LINE} strokeWidth={2.5} />
    <rect x={-5} y={-15} width={10} height={32} rx={4} fill="#8A1E18" stroke={LINE} strokeWidth={2} /><circle cy={20} r={6} fill={VANG} stroke={LINE} strokeWidth={2} />
    <path d="M0 26 q-6 16 -2 32 M0 26 q6 16 4 32" stroke={SON} strokeWidth={4} fill="none" />
  </g>
);

const Tai: React.FC<{ back?: boolean }> = () => (
  <g>
    {[-1, 1].map((k) => (
      <g key={k} transform={`translate(${100 + k * 50} 94) scale(${k} 1)`}>
        <path d="M-4 -15 Q12 -22 14 -4 Q14 10 4 16 Q-4 18 -5 10Z" fill="#EBC6A6" stroke={LINE} strokeWidth={2.8} /><path d="M1 -9 Q8 -9 7 0 Q5 5 1 6" stroke="#A8785A" strokeWidth={2.2} fill="none" />
        <circle cx={3} cy={19} r={3.6} fill={VANG} stroke={LINE} strokeWidth={1.5} />
      </g>
    ))}
  </g>
);

/** đàn nguyệt ôm chéo trước người; sang = đêm hầu */
const DanNguyet: React.FC<{ f: number }> = ({ f }) => (
  <g transform={`rotate(${Math.sin(f / 18) * 1.2} 100 220)`}>
    <g transform="translate(106 222) rotate(-62)">
      <rect x={-6} y={-168} width={12} height={150} fill="#7A4526" stroke={LINE} strokeWidth={2.5} />
      <path d="M-9 -168 Q-14 -194 4 -200 L10 -168Z" fill="#5A3018" stroke={LINE} strokeWidth={2.5} />
      {[-158, -148, -184].map((y, i) => <rect key={y} x={i % 2 ? 6 : -18} y={y} width={12} height={5} rx={2} fill="#E8D8B0" stroke={LINE} strokeWidth={1.5} />)}
      {[-130, -112, -94, -76, -60, -46].map((y) => <rect key={y} x={-8} y={y} width={16} height={5} fill="#E8D8B0" stroke={LINE} strokeWidth={1.2} />)}
      <circle r={37} fill="#D39A58" stroke={LINE} strokeWidth={3} /><circle r={30} fill="none" stroke="#8A5228" strokeWidth={2} /><rect x={-14} y={16} width={28} height={6} rx={2} fill="#5A3018" stroke={LINE} strokeWidth={1.5} />
      <path d="M-2 -166 V18 M2 -166 V18" stroke="#FFF4D8" strokeWidth={1.4} />
    </g>
  </g>
);

export const DO_HG: Record<string, DoTap> = {
  /** hai tai, hoa tai vàng (cô Quý, để thấy rõ tai nào) */
  hanGanTai: { dau: ({ back }) => <Tai back={back} /> },
  /** khăn vành vàng giá Chầu Bát */
  hanGanKhanVanh: {
    dau: ({ f, back }) => (
      <g>
        <path d={`M150 70 Q${172 + Math.sin(f / 12) * 3} 120 160 186 L146 182 Q154 122 140 78Z`} fill={VANG} stroke={LINE} strokeWidth={2.5} />
        <path d="M40 74 Q24 8 100 2 Q176 8 160 74 Q144 48 100 46 Q56 48 40 74Z" fill={VANG} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${43 + i * 5} ${60 - i} Q${40 + i * 9} ${16 + i * 9} 100 ${11 + i * 10} Q${160 - i * 9} ${16 + i * 9} ${157 - i * 5} ${60 - i}`} fill="none" stroke="#B87A12" strokeWidth={2.4} />)}
        {!back && <g><path d="M86 24 Q100 -2 114 24 Q100 40 86 24Z" fill={SON} stroke={LINE} strokeWidth={2} /><circle cx={100} cy={21} r={5} fill={VANG2} stroke={LINE} strokeWidth={1.2} />{[60, 140].map((x) => <circle key={x} cx={x} cy={34} r={4} fill={SON} stroke={LINE} strokeWidth={1.2} />)}</g>}
      </g>
    ),
  },
  /** cờ, kiếm giắt sau lưng ló hai bên vai */
  hanGanSauLung: { than: ({ f }) => <g><g transform="translate(60 150) rotate(-24)"><CoLenhBat f={f} s={0.5} /></g><g transform="translate(138 150) rotate(14)"><CoLenhBat f={f + 20} s={0.44} /></g><path d="M52 136 Q100 122 148 136 L148 150 L52 150Z" fill={VANG} /></g> },
  /** áo dài tay cài kín cổ của Ngân */
  hanGanAoKin: { than: ({ back }) => back ? null : (<g><path d="M84 122 Q100 130 116 122 L118 142 Q100 150 82 142Z" fill="#A9C6DE" stroke={LINE} strokeWidth={2.5} /><path d="M100 146 V258" stroke="#5E7F9C" strokeWidth={2.5} />{[136, 158, 180, 202, 224, 246].map((y) => <circle key={y} cx={100} cy={y} r={3.6} fill="#F4F8FB" stroke={LINE} strokeWidth={1.4} />)}{[[72, 170], [128, 176], [76, 214], [126, 222], [70, 246]].map(([x, y]) => <g key={y} fill="#E8F1F8"><circle cx={x} cy={y} r={3} /><circle cx={x + 5} cy={y + 2} r={2} /></g>)}</g>) },
  /** dây chuyền, vòng ngọc: các bà mẹ chồng */
  hanGanVang: { than: ({ back }) => back ? null : (<g><path d="M74 136 Q100 182 126 136" stroke={LINE} strokeWidth={8} fill="none" /><path d="M74 136 Q100 182 126 136" stroke={VANG} strokeWidth={5} fill="none" strokeDasharray="6 2" /><path d="M100 160 l10 11 l-10 12 l-10 -12Z" fill="#3E9A72" stroke={LINE} strokeWidth={2} />{[[70, 200], [130, 206], [84, 236], [118, 240]].map(([x, y]) => <path key={x} d={`M${x} ${y} q6 -8 0 -13 q-6 5 0 13 M${x} ${y} q9 -2 11 -8 M${x} ${y} q-9 -2 -11 -8`} stroke={VANG} strokeWidth={2} fill="none" />)}</g>), dau: ({ back }) => back ? null : <g fill="#F8F4EA" stroke={LINE} strokeWidth={1.5}><circle cx={52} cy={108} r={5} /><circle cx={148} cy={108} r={5} /></g> },
  /** cổ sơ mi, cúc, tóc chải bóng: Hưng */
  hanGanSoMi: { than: ({ back }) => back ? null : (<g><path d="M80 130 L100 150 L88 164 L70 138Z M120 130 L100 150 L112 164 L130 138Z" fill="#FFF" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" /><path d="M100 152 V260" stroke="#B8BCC4" strokeWidth={2.5} />{[170, 192, 214, 236].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#8A90A0" />)}<path d="M112 178 h24 v26 h-24Z" fill="none" stroke="#B8BCC4" strokeWidth={2.2} /></g>), dau: ({ back }) => back ? null : <path d="M62 52 Q86 32 122 42 M70 60 Q92 44 130 52" stroke="#6E7488" strokeWidth={3} fill="none" strokeLinecap="round" /> },
  /** ôm đàn nguyệt (ông Khoái) */
  hanGanDan: { truoc: ({ f }) => <DanNguyet f={f} /> },
  /** râu bạc của ông Khoái: ria và chòm râu dưới cằm, chừa miệng cho rõ lúc ngậm, lúc nói */
  hanGanRau: { dau: ({ back }) => back ? null : (<g fill="#ECEAE6" stroke={LINE} strokeWidth={2} strokeLinejoin="round"><path d="M80 102 Q90 94 100 98 Q110 94 120 102 Q110 101 100 102 Q90 101 80 102Z" /><path d="M89 121 Q100 125 111 121 Q112 142 100 160 Q88 142 89 121Z" /><path d="M96 126 L98 148 M104 126 L102 148" strokeWidth={1.2} /></g>) },
  /** cúc áo the của ông Khoái */
  hanGanAoThe: { than: ({ back }) => back ? null : (<g><path d="M100 146 Q128 156 138 176" stroke="#7A8AB0" strokeWidth={3} fill="none" />{[[112, 151], [128, 162], [138, 178]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3.4} fill={VANG} stroke={LINE} strokeWidth={1.3} />)}</g>) },
  /** khăn len choàng vai (Ngân, sau khi bà Mến choàng cho) */
  hanGanKhanVai: { truoc: () => (<g><path d="M52 134 Q100 158 148 134 L160 206 Q138 222 122 200 L104 172 L78 206 Q56 222 40 206Z" fill="#8A4E3A" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${46 + i * 10} ${208 - i * 1} v13 M${126 + i * 10} ${205 + i * 1} v13`} stroke="#C98A5E" strokeWidth={3} />)}<path d="M54 152 Q100 178 146 152" stroke="#C98A5E" strokeWidth={4} fill="none" /></g>) },
  /* ---- đồ cầm tay ---- */
  hanGanCo: { tay: ({ f }) => <CoLenhBat f={f} /> },
  hanGanKiem: { tay: ({ f }) => <KiemLenh r={-10 + Math.sin(f / 2.2) * 0.8} /> },
  hanGanKhan: { tay: () => <g><path d="M-38 -8 Q0 -24 38 -8 L46 56 Q20 70 0 58 Q-24 70 -46 56Z" fill="#8A4E3A" stroke={LINE} strokeWidth={3} /><path d="M-40 14 Q0 2 41 14 M-42 34 Q0 22 44 34" stroke="#C98A5E" strokeWidth={4} fill="none" /></g> },
  hanGanChuoi: { tay: () => <g transform="translate(0 6)">{[-34, -20, -6, 8, 22, 36].map((a) => <path key={a} d="M-7 0 Q-12 34 -2 58 Q8 60 9 52 Q3 28 8 0Z" fill="#E9C63A" stroke={LINE} strokeWidth={2.2} transform={`rotate(${a})`} />)}<path d="M-14 -8 H14 V6 H-14Z" fill="#7A8A34" stroke={LINE} strokeWidth={2.2} /></g> },
  hanGanVali: { tay: () => <g><path d="M-12 0 V54 M12 0 V54 M-13 0 H13" stroke="#5A6270" strokeWidth={5} /><rect x={-40} y={50} width={80} height={92} rx={9} fill="#C2553F" stroke={LINE} strokeWidth={3} />{[-22, 0, 22].map((x) => <path key={x} d={`M${x} 58 V134`} stroke="#8E3626" strokeWidth={4} />)}<circle cx={-28} cy={146} r={7} fill={LINE} /><circle cx={28} cy={146} r={7} fill={LINE} /></g> },
  hanGanTui: { tay: () => <g><path d="M-12 24 Q-10 -6 0 0 Q10 -6 12 24" stroke="#D8E2E8" strokeWidth={6} fill="none" /><path d="M-26 24 Q0 14 26 24 L34 84 Q0 98 -34 84Z" fill="#E8EEF2" stroke={LINE} strokeWidth={2.8} opacity={0.94} /><path d="M-18 40 Q0 58 20 38 L24 78 Q0 86 -24 78Z" fill="#B9A0B8" opacity={0.75} /></g> },
  hanGanPhongBi: { tay: () => <PhongBiNho /> },
  hanGanDienThoai: { tay: () => <g><rect x={-15} y={-40} width={30} height={56} rx={6} fill="#1E222A" stroke={LINE} strokeWidth={2.5} /><rect x={-11} y={-34} width={22} height={42} fill="#8FD0E8" /></g> },
  hanGanKhau: { tay: ({ f }) => <g><path d="M-44 -4 Q-10 -20 26 -6 L34 44 Q-6 58 -46 42Z" fill="#E8A9B4" stroke={LINE} strokeWidth={2.5} />{[-28, -8, 12].map((x) => <circle key={x} cx={x} cy={18} r={4} fill="#FFF" />)}<path d={`M20 -4 L${38 + Math.sin(f / 9) * 8} ${-30 + Math.cos(f / 9) * 6}`} stroke="#E8EEF2" strokeWidth={3} /></g> },
};
export const PhongBiNho: React.FC = () => <g transform="rotate(-6)"><rect x={-36} y={-24} width={72} height={48} rx={3} fill="#F2E2B8" stroke={LINE} strokeWidth={2.8} /><path d="M-36 -24 L0 6 L36 -24" fill="none" stroke="#A88A4E" strokeWidth={2.5} /><rect x={-11} y={-24} width={22} height={48} fill="#C8281E" /></g>;

export const DO: Record<string, DoTap> = DO_HG;
