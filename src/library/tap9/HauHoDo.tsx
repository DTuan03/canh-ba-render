import React from "react";
import type { DoTap } from "./kieu";

/* Áo mũ, đồ cầm tay tập "hau-ho-qua-mang". Mọi khóa có tiền tố hauHo. Cách dùng: ./kieu.ts */
const L = "#2B2233";

/** hai bàn tay úp vào nhau xoa xoa: tật của mẹ Hoài. Dùng với dáng hold, kneel (hai cổ tay chụm ở (100,234)) */
const TayXoa: React.FC<{ f: number; da: string; ao: string; y?: number }> = ({ f, da, ao, y = 226 }) => {
  const a = Math.sin(f / 5) * 8, b = Math.sin(f / 5) * 5;
  return (
    <g transform={`translate(100 ${y})`}>
      <path d="M-46 6 Q-34 -8 -16 -4 L-12 14 Q-30 26 -44 22Z M46 6 Q34 -8 16 -4 L12 14 Q30 26 44 22Z" fill={ao} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
      <g transform={`translate(2 ${-a}) rotate(${b})`}><path d="M-4 20 Q-18 14 -16 -4 L-13 -26 Q-12 -34 -6 -33 L-2 -34 Q4 -36 6 -30 L10 -4 Q12 12 4 20Z" fill={da} stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>
      <g transform={`translate(-2 ${a}) rotate(${-b})`}><path d="M4 20 Q18 14 16 -4 L13 -24 Q12 -32 6 -31 Q2 -36 -3 -30 L-9 -4 Q-12 12 -3 20Z" fill={da} stroke={L} strokeWidth={2.6} strokeLinejoin="round" /><path d="M2 -26 V-4 M8 -24 V-4 M-14 2 q8 -8 14 -2" stroke={L} strokeWidth={1.8} fill="none" strokeLinecap="round" /></g>
      {[-1, 1].map((k) => <path key={k} d={`M${k * 30} ${-20 + a * 0.4} q${k * 8} -6 ${k * 6} -16 M${k * 38} ${-12 - a * 0.4} q${k * 10} -4 ${k * 11} -12`} stroke="#F6E2BC" strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.7} />)}
    </g>
  );
};
export const DA_ME = "#CB9C76", AO_ME = "#6B3F27", DA_HOAI = "#EBC4A2";

/** vật che lên cánh tay (gốc = khung nhân vật 200×400), dùng cả ở lớp người nền Ng */
export const SoVe: React.FC<{ f: number }> = ({ f }) => <g transform={`translate(100 206) rotate(${Math.sin(f / 9) * 1.6})`}><path d="M-52 -40 H52 V36 Q26 44 0 36 Q-26 28 -52 36Z" fill="#F6D95E" stroke={L} strokeWidth={2.8} /><path d="M-45 -33 H45 V28 Q22 34 0 28 Q-22 22 -45 28Z" fill="none" stroke="#C0321E" strokeWidth={2.4} />{[-32, -19, -6, 7, 20, 33].map((x) => <path key={x} d={`M${x} -26 V${18 - Math.abs(x) * 0.1}`} stroke="#8A2A18" strokeWidth={2.4} strokeDasharray="7 4" />)}<ellipse cx={-54} cy={2} rx={9} ry={11} fill="#EDC8A4" stroke={L} strokeWidth={2.4} /><ellipse cx={54} cy={2} rx={9} ry={11} fill="#EDC8A4" stroke={L} strokeWidth={2.4} /></g>;

/** vật che lên cánh tay (gốc = khung nhân vật 200×400), dùng cả ở lớp người nền Ng */
export const MayVe: React.FC<{ f: number }> = ({ f }) => <g transform={`translate(100 ${214 + Math.sin(f / 18)})`}><circle cy={-30} r={52} fill="#A8DCFF" opacity={0.2} /><rect x={-23} y={-44} width={46} height={82} rx={8} fill="#23252E" stroke={L} strokeWidth={3} /><rect x={-17} y={-38} width={16} height={18} rx={4} fill="#3A3E4C" stroke={L} strokeWidth={1.6} /><circle cx={-9} cy={-32} r={3.4} fill="#0E1016" /><path d="M-23 -44 H23" stroke="#CDEBFF" strokeWidth={4} /><ellipse cx={-25} cy={20} rx={9} ry={11} fill={DA_HOAI} stroke={L} strokeWidth={2.4} /><ellipse cx={25} cy={20} rx={9} ry={11} fill={DA_HOAI} stroke={L} strokeWidth={2.4} /></g>;

export const DO: Record<string, DoTap> = {
  /** áo nâu của mẹ Hoài: miếng vá vai, túi áo cài kim băng */
  hauHoMe: {
    than: ({ back }) => back ? <path d="M112 146 l24 4 l-3 24 l-24 -3Z" fill="#8A5A3A" stroke={L} strokeWidth={2} /> : (
      <g>
        <path d="M100 152 V258" stroke="#3A2016" strokeWidth={2.4} />{[170, 192, 214].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#E8D8B8" stroke={L} strokeWidth={1.4} />)}
        <path d="M62 148 l24 -4 l4 24 l-25 4Z" fill="#94623E" stroke={L} strokeWidth={2} /><path d="M65 151 l18 -3 M68 169 l19 -3 M66 154 l2 12 M85 150 l3 12" stroke="#E8D8B8" strokeWidth={1.6} strokeDasharray="4 3" />
        <path d="M112 178 H138 L140 206 H112Z" fill="#7C4C30" stroke={L} strokeWidth={2.2} />
        <g transform="translate(126 180) rotate(-6)"><path d="M-9 0 H8 M-9 0 q-4 4 0 7 H8" stroke="#E6EEF2" strokeWidth={2.4} fill="none" strokeLinecap="round" /><rect x={6} y={-3} width={6} height={11} rx={3} fill="#C8D2DA" stroke={L} strokeWidth={1.4} /></g>
      </g>
    ),
  },
  /** hai tay mẹ xoa vào nhau (hold, kneel) */
  hauHoXoa: { truoc: ({ f }) => <TayXoa f={f} da={DA_ME} ao={AO_ME} /> },
  /** Hoài về sau: cùng một tật xoa tay */
  hauHoXoaHoai: { truoc: ({ f }) => <TayXoa f={f} da={DA_HOAI} ao="#5F8E88" /> },
  /** ngồi bó gối, tay xoa trên đầu gối (dáng kneel) */
  hauHoBoGoi: {
    truoc: ({ f }) => (
      <g>
        <path d="M50 302 Q40 246 52 214 Q64 194 86 206 Q100 224 98 302Z M150 302 Q160 246 148 214 Q136 194 114 206 Q100 224 102 302Z" fill="#3A3036" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M58 222 Q70 206 84 216 M142 222 Q130 206 116 216 M62 286 Q58 256 64 238 M138 286 Q142 256 136 238" stroke="#6A5C62" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M48 306 Q50 292 70 292 H96 V308 H52Z M152 306 Q150 292 130 292 H104 V308 H148Z" fill={DA_ME} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
        <TayXoa f={f} da={DA_ME} ao={AO_ME} y={192} />
      </g>
    ),
  },
  /** dải băng tang đen thò ra ở túi áo Hoài */
  hauHoTang: { than: ({ back }) => back ? null : <g><path d="M110 172 H138 L140 202 H110Z" fill="#FFFFFF" fillOpacity={0.28} stroke={L} strokeWidth={2.2} /><path d="M116 174 L114 158 L122 162 L128 156 L132 174Z" fill="#16141A" stroke={L} strokeWidth={1.8} /><path d="M110 174 H138" stroke={L} strokeWidth={2.4} /></g> },
  /** tạp dề xưởng may, thước dây trên cổ */
  hauHoTho: { than: ({ back }) => back ? null : <g><path d="M72 160 H128 L138 262 H62Z" fill="#3E6A9A" stroke={L} strokeWidth={2.6} /><path d="M72 160 L66 134 M128 160 L134 134" stroke="#3E6A9A" strokeWidth={6} /><path d="M80 212 H120 V240 H80Z" fill="#547FB0" stroke={L} strokeWidth={2} /><path d="M78 132 Q74 190 84 206 M122 132 Q128 180 118 196" stroke="#F4D048" strokeWidth={6} fill="none" /><path d="M78 150 h5 M77 164 h5 M78 178 h5 M122 150 h5 M122 164 h5" stroke={L} strokeWidth={1.4} /></g> },
  /** cầm điện thoại bằng hai tay, thấy lưng máy (dáng hold, kneel) */
  hauHoCamMay: { tay: ({ f }) => <g transform="translate(-94 -234)"><MayVe f={f} /></g> },
  /** tờ sớ mở rộng trước ngực (prop, dáng hold) */
  hauHoSo: { tay: ({ f }) => <g transform="translate(-94 -234)"><SoVe f={f} /></g> },
  /** va li kéo bên tay phải */
  hauHoVali: { tay: () => <g><path d="M-10 0 H10 V74 M-10 0 V74" stroke={L} strokeWidth={8} fill="none" /><path d="M-10 0 H10 V74 M-10 0 V74" stroke="#AEB8C0" strokeWidth={4} fill="none" /><rect x={-34} y={62} width={68} height={92} rx={10} fill="#C8485A" stroke={L} strokeWidth={3} />{[-18, 0, 18].map((x) => <path key={x} d={`M${x} 72 V144`} stroke="#8E2C3E" strokeWidth={4} />)}<rect x={-14} y={98} width={28} height={16} rx={2} fill="#F4F1EA" stroke={L} strokeWidth={2} /><circle cx={-22} cy={158} r={7} fill="#26242C" stroke={L} strokeWidth={2} /><circle cx={22} cy={158} r={7} fill="#26242C" stroke={L} strokeWidth={2} /></g> },
  /** áo giá Mẫu Thoải lúc chưa phủ khăn: sóng bạc ở gấu, dải lam */
  hauHoAoTrang: { than: ({ back }) => <g><path d="M56 238 q8 -9 16 0 t16 0 t16 0 t16 0 t16 0 t10 0" stroke="#8FB6CC" strokeWidth={4} fill="none" />{!back && <path d="M86 131 L100 156 L114 131 M100 156 L128 250" stroke="#8FB6CC" strokeWidth={5} fill="none" />}<rect x={54} y={206} width={92} height={10} fill="#A9CBDC" stroke={L} strokeWidth={2} /></g> },
  /** đàn nguyệt của cung văn, ôm trước người (dáng kneel, sit) */
  hauHoDan: { truoc: ({ f }) => <g transform="translate(92 214)"><path d="M14 -16 L78 -84 L88 -76 L26 -4Z" fill="#6E3E22" stroke={L} strokeWidth={2.6} /><path d="M70 -90 L96 -84 L88 -70Z" fill="#4A2414" stroke={L} strokeWidth={2.4} /><path d="M66 -84 l-9 -7 M92 -66 l8 6 M76 -94 l-8 -8" stroke={L} strokeWidth={5} strokeLinecap="round" /><circle r={36} cx={-4} cy={8} fill="#D8A25A" stroke={L} strokeWidth={3} /><circle r={27} cx={-4} cy={8} fill="none" stroke="#A86E30" strokeWidth={2} /><path d="M-22 26 L84 -80 M-17 30 L88 -76" stroke="#F8F0DC" strokeWidth={1.6} /><path d="M-30 20 L-10 40" stroke={L} strokeWidth={5} /><ellipse cx={-10 + Math.sin(f / 3) * 4} cy={14 + Math.cos(f / 3) * 4} rx={12} ry={10} fill="#D6A880" stroke={L} strokeWidth={2.4} /><ellipse cx={54} cy={-48} rx={10} ry={9} fill="#D6A880" stroke={L} strokeWidth={2.4} /></g> },
  /** túi áo, kính trễ của cung văn già: khăn xếp đã có, thêm kính */
  hauHoTuiLam: { than: ({ back }) => back ? null : <path d="M110 176 H138 L140 204 H110Z" fill="#FFFFFF" fillOpacity={0.35} stroke={L} strokeWidth={2.2} /> },
};
