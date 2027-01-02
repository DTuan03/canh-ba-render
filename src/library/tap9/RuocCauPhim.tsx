import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, GianCau, LN, Mam, OcNgu, P, Quang, R, Rem, San, Thia, Tuong, useChay, useHas, useUid } from "./RuocCauChung";

/* ĐOẠN PHIM quay đêm bằng điện thoại (1 giờ 12) và PHÔNG CHIẾU trong điện tắt đèn. Phim: màu xanh xám, viền máy, nút ghi đỏ, đồng hồ; khác hẳn cảnh thường.
 * Ốc mặc áo ngủ xanh nhạt chấm sao như ở nhà. Búp bê hiền, ngồi yên suốt. */
export type PhimK = "im" | "rem" | "tay" | "quy" | "xin" | "xuc" | "san" | "vuot";
const GIAY: Record<PhimK, number> = { im: 4, rem: 11, tay: 16, quy: 21, xin: 29, xuc: 38, san: 74, vuot: 85 };
/** nội dung phim, khung 1080×1920, việc chính nằm trong y 420–1560 */
export const PhimTrong: React.FC<{ k: PhimK; noi?: boolean; khongLich?: boolean }> = ({ k, noi, khongLich }) => {
  const f = useCurrentFrame(), l = useChay(), id = useUid();
  const vao = k === "quy" ? l(4, 42, -330, 0) : 0, buoc = k === "quy" ? Math.abs(Math.sin(f / 5)) * (vao < -4 ? 14 : 0) : 0;
  const xucU = (Math.sin(f / 6.5 - 1.3) + 1) / 2, sx = Math.sin(f / 7) * 34;
  const baiTay = k === "quy" || k === "xin";
  const x = k === "vuot" ? 474 : k === "xuc" || k === "san" ? 356 : 300, y = 1610, s = 2.15;
  const ph: [number, number] = k === "xuc" ? [interpolate(xucU, [0, 1], [610, 398]), interpolate(xucU, [0, 1], [1270, 1196])] : k === "san" ? [596 + sx, 1262 - Math.abs(sx) * 0.12] : k === "vuot" ? [748 + Math.sin(f / 13) * 10, 1062 + Math.sin(f / 13) * 26] : [x + 13, y - 292];
  return (
    <g>
      <g style={{ filter: "saturate(.5) brightness(.86) contrast(1.12)" }}>
        <Tuong y={1420} a="#C8C4B4" b="#9AA8A4" chan="#6A8C8A" /><San y={1420} c="#8A7468" o={0.4} />
        {/* lịch, ảnh, quạt treo tường */}
        {!khongLich && k !== "tay" && k !== "san" && <g><R x={470} y={440} w={110} h={150} f="#F4F0E4" k={7} /><rect x={470} y={440} width={110} height={40} fill="#C8483A" stroke={LN} strokeWidth={6} /><Chu x={525} y={562} s={64} b={900} a="middle" c="#C8281E">14</Chu></g>}
        <Rem x={56} y={500} w={300} h={930} toi bay={k === "rem" ? 22 : k === "tay" ? 12 : 4} he={k === "rem" ? 40 + Math.sin(f / 9) * 26 : k === "tay" ? 70 : k === "im" ? 0 : 90} />
        <GianCau x={780} y={1330} w={580} mam="khong" />
        <Mam x={634} y={1330} s={0.74} bat={k === "san" || k === "vuot" ? "phang" : k === "xuc" ? "voi" : "day"} thia={k === "xuc" || k === "san" ? "khong" : k === "vuot" ? "trai" : "phai"} />
        {k === "tay" && <g transform={`translate(${l(2, 34, -150, 0)} 0)`}><path d="M250 1120 Q330 1096 408 1136" stroke={LN} strokeWidth={48} fill="none" strokeLinecap="round" /><path d="M250 1120 Q330 1096 408 1136" stroke="#CFE0F6" strokeWidth={36} fill="none" strokeLinecap="round" /><path d="M392 1130 L452 1150" stroke={LN} strokeWidth={36} strokeLinecap="round" /><path d="M392 1130 L452 1150" stroke="#F0CDAC" strokeWidth={25} strokeLinecap="round" /><circle cx={462} cy={1154} r={25} fill="#F0CDAC" stroke={LN} strokeWidth={6} />{[[-34, 44], [-10, 52], [14, 50], [38, 40]].map(([a, d], i) => <g key={i} transform={`translate(468 1156) rotate(${a + Math.sin(f / 8 + i) * 5})`}><path d={`M8 0 H${d}`} stroke={LN} strokeWidth={21} strokeLinecap="round" /><path d={`M4 0 H${d}`} stroke="#F0CDAC" strokeWidth={12} strokeLinecap="round" /></g>)}<path d="M56 500 H316 Q352 960 300 1400 Q180 1424 56 1400Z" fill="none" /></g>}
        {k === "tay" && <Rem x={56} y={500} w={300} h={930} toi bay={12} he={70} />}
        {k !== "im" && k !== "rem" && k !== "tay" && <g transform={`translate(${vao} ${-buoc})`}><OcNgu x={x} y={y} s={s} quy={vao > -4} e={k === "xuc" || k === "san" ? "neutral" : k === "vuot" ? "sad" : "sad"} mat={k === "xin" || (k === "quy" && vao > -4) ? "diu" : k === "vuot" ? "diu" : "mo"} nhin={k === "vuot" ? 7 : 6} dau={k === "vuot" ? 8 : k === "xin" ? 7 : 4} cui={k === "xin" ? 6 : 0} ng={k === "vuot" ? 5 : k === "xuc" || k === "san" ? 3 : 0} talk={noi} t={baiTay && vao > -4 ? [x - 13, y - 292] : k === "san" ? [500, 1330] : undefined} p={vao > -4 ? ph : undefined} /></g>}
        {(k === "xuc" || k === "san") && <g transform={`translate(${ph[0]} ${ph[1]})`}><Thia x={k === "san" ? -8 : interpolate(xucU, [0, 1], [-6, -26])} y={k === "san" ? 14 : interpolate(xucU, [0, 1], [14, -8])} s={0.6} r={k === "san" ? 38 : interpolate(xucU, [0, 1], [30, 84])} /><circle r={21} fill="#F0CDAC" stroke={LN} strokeWidth={5} /></g>}
      </g>
      <defs><radialGradient id={id} cx="66%" cy="58%" r="70%"><stop offset="30%" stopColor="#0A2230" stopOpacity={0} /><stop offset="100%" stopColor="#061420" stopOpacity={0.72} /></radialGradient></defs>
      <rect x={-120} y={-120} width={1320} height={2160} fill="#2A7A8A" opacity={0.17} /><rect x={-120} y={-120} width={1320} height={2160} fill={`url(#${id})`} />
      {Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M-120 ${((i * 60 + f * 1.4) % 2040) - 60} H1200`} stroke="#DFF6FF" strokeWidth={3} opacity={0.07} />)}
    </g>
  );
};
/** viền máy điện thoại đang quay: chấm đỏ, đồng hồ 1:12, pin, bốn góc lấy nét. y0,y1 = mép trên dưới */
export const VienMay: React.FC<{ k: PhimK; y0?: number; y1?: number; dx?: number }> = ({ k, y0 = 70, y1 = 1850, dx = 0 }) => {
  const f = useCurrentFrame(), t = GIAY[k] + Math.floor(f / 30), mm = 12 + Math.floor(t / 60), ss = String(t % 60).padStart(2, "0");
  return <g><g opacity={0.42 + 0.58 * (Math.floor(f / 15) % 2)}><circle cx={104 + dx} cy={y0 + 62} r={19} fill="#FF3A30" /></g><Chu x={138 + dx} y={y0 + 78} s={46} b={800} c="#fff">ĐANG QUAY</Chu><rect x={724} y={y0 + 18} width={276} height={88} rx={14} fill="#000" opacity={0.5} /><Chu x={862} y={y0 + 82} s={58} b={900} c="#fff" a="middle">{`1:${mm}:${ss}`}</Chu>
    {[[80, y0 + 150, 1, 1], [1000, y0 + 150, -1, 1], [80, y1 - 60, 1, -1], [1000, y1 - 60, -1, -1]].map(([x, y, a, b], i) => <path key={i} d={`M${x} ${y + b * 70} V${y} H${x + a * 70}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.85} />)}</g>;
};
const kOf = (has: (k: string) => boolean): PhimK => (["im", "rem", "tay", "quy", "xin", "xuc", "san", "vuot"] as PhimK[]).find((k) => has(k)) ?? "im";

/** PHIM đầy khung: nhìn thẳng vào đoạn quay */
const PhimDay: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), k = kOf(has), l = useChay(), z = k === "tay" ? 1.5 : k === "san" ? 1.32 : k === "vuot" ? 1.12 : k === "xin" ? 1.1 : 1.04;
  const [cx, cy] = k === "tay" ? [400, 1120] : k === "san" ? [500, 1210] : k === "vuot" ? [590, 1090] : k === "xin" ? [520, 1160] : [540, 1080], dy = k === "san" || k === "tay" ? 1000 : 1020;
  const zz = z + l(0, 200, 0, 0.05);
  return <g><rect x={-120} y={-120} width={1320} height={2160} fill="#08080C" /><g transform={`translate(540 ${dy}) scale(${zz}) translate(${-cx} ${-cy})`}><PhimTrong k={k} noi={has("noi")} /></g>
    <path d="M-140 -140 H1220 V2060 H-140Z M90 48 Q42 48 42 96 V1824 Q42 1872 90 1872 H990 Q1038 1872 1038 1824 V96 Q1038 48 990 48Z" fill="#101016" fillRule="evenodd" stroke={LN} strokeWidth={8} /><rect x={42} y={48} width={996} height={1824} rx={48} fill="none" stroke="#5A6070" strokeWidth={5} /><VienMay k={k} y0={56} y1={1610} dx={84} /></g>;
};

/* ---------- Phông chiếu ---------- */
/** đầu người ngồi xem, nhìn từ sau, viền sáng theo ánh phông */
const DauSau: React.FC<{ x: number; y: number; s?: number; i: number; bup?: boolean }> = ({ x, y, s = 1, i }) => { const f = useCurrentFrame(), b = Math.sin(f / 26 + i) * 2; return <g transform={`translate(${x} ${y + b}) scale(${s})`}><P d="M-128 210 Q-124 66 -40 54 H40 Q124 66 128 210Z" f={["#3A3458", "#2E4660", "#4A3048", "#2E4A4A", "#4A4030"][i % 5]} w={7} /><path d="M-118 150 Q-108 74 -38 62 H38 Q108 74 118 150" stroke="#A8D4F0" strokeWidth={7} fill="none" opacity={0.65} /><circle r={66} fill="#1E1826" stroke={LN} strokeWidth={7} />{i % 3 === 0 && <circle cy={-62} r={24} fill="#1E1826" stroke={LN} strokeWidth={6} />}{i % 3 === 1 && <P d="M-64 -4 Q-74 90 -50 120 H50 Q74 90 64 -4Z" f="#1E1826" w={6} />}<path d="M-54 -34 Q-34 -64 0 -65 Q34 -64 54 -34" stroke="#BCE2F8" strokeWidth={8} fill="none" opacity={0.8} strokeLinecap="round" /></g>; };
export const Phong: React.FC<{ k: PhimK; noi?: boolean; y?: number; h?: number; dau?: boolean }> = ({ k, noi, y = 210, h = 960, dau = true }) => {
  const f = useCurrentFrame(), id = useUid(), w = 900, x = 90, vh = (h / w) * 1080;
  return (
    <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#141C40" /><stop offset="60%" stopColor="#1E2E58" /><stop offset="100%" stopColor="#0C1228" /></linearGradient><linearGradient id={`${id}b`} x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor="#CFEAFF" stopOpacity={0.5} /><stop offset="100%" stopColor="#CFEAFF" stopOpacity={0.1} /></linearGradient></defs>
      <rect x={-120} y={-120} width={1320} height={2160} fill={`url(#${id})`} />
      {/* diềm vải, ban thờ mờ hai bên */}
      <path d="M-20 60 Q70 150 160 60 T340 60 T520 60 T700 60 T880 60 T1100 60 V-120 H-20Z" fill="#2E4E8E" stroke={LN} strokeWidth={8} /><path d="M-20 66 Q70 156 160 66 T340 66 T520 66 T700 66 T880 66 T1100 66" stroke="#8AB4E0" strokeWidth={7} fill="none" opacity={0.7} />
      {[24, 1056].map((a) => <g key={a}><rect x={a - 40} y={90} width={80} height={1300} fill="#26386A" stroke={LN} strokeWidth={7} /><path d={`M${a} 180 V1200`} stroke="#6A8EC8" strokeWidth={7} strokeDasharray="30 24" /></g>)}
      <Quang x={540} y={y + h / 2} r={980} k={0.7} c="#9CD4F4" />
      {/* phông vải trắng treo dây */}
      <path d={`M${x} ${y - 20} L${x - 60} ${y - 120} M${x + w} ${y - 20} L${x + w + 60} ${y - 120}`} stroke={LN} strokeWidth={8} /><P d={`M${x - 26} ${y - 26} H${x + w + 26} V${y + h + 26} Q540 ${y + h + 44 + Math.sin(f / 20) * 6} ${x - 26} ${y + h + 26}Z`} f="#F4F8FC" w={9} />
      <svg x={x} y={y} width={w} height={h} viewBox={`0 ${1010 - vh / 2} 1080 ${vh}`} preserveAspectRatio="xMidYMid slice"><PhimTrong k={k} noi={noi} /></svg><g transform={`translate(${x} ${y - 30}) scale(${w / 1080})`}><VienMay k={k} y0={30} y1={(h / w) * 1080 + 30} /></g>
      <P d={`M${x - 40} ${y - 44} H${x + w + 40} V${y - 16} H${x - 40}Z`} f="#8A5A34" w={7} />
      {/* luồng máy chiếu */}
      <path d={`M540 2040 L${x} ${y + h} H${x + w}Z`} fill={`url(#${id}b)`} />
      {dau && <g>{[[120, 1330], [330, 1310], [540, 1326], [750, 1310], [960, 1330]].map(([a, b], i) => <DauSau key={i} x={a} y={b + (y - 210)} s={0.76} i={i + 2} />)}{[[20, 1500], [250, 1520], [830, 1520], [1060, 1500]].map(([a, b], i) => <DauSau key={i} x={a} y={b + (y - 210)} s={1.08} i={i} />)}<DauSau x={540} y={1530 + (y - 210)} s={1.1} i={7} /></g>}
    </g>
  );
};
const PhongChieu: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), k = kOf(has);
  if (has("bia")) return <g><g transform="translate(-10 -520) scale(1.02)"><PhimTrong k="xuc" khongLich /></g><path d="M-140 -140 H1220 V2060 H-140Z M90 40 Q42 40 42 88 V1824 Q42 1872 90 1872 H990 Q1038 1872 1038 1824 V88 Q1038 40 990 40Z" fill="#101016" fillRule="evenodd" /><VienMay k="xuc" y0={56} y1={1180} /></g>;
  return <g><Phong k={k} noi={has("noi")} y={has("mo") ? 500 : 210} h={has("mo") ? 900 : 960} />{has("keu") && <g opacity={0.95}><path d="M690 1230 Q700 1140 850 1136 Q1010 1140 1010 1216 Q1010 1290 860 1294 L800 1350 L804 1292 Q690 1286 690 1230Z" fill="#FFFDF4" stroke={LN} strokeWidth={8} /><Chu x={850} y={1236} s={58} b={900} a="middle" c="#C8281E">Cậu về!</Chu></g>}</g>;
};
export const PHIM_BG: Record<string, BgTap> = {
  ruocCauPhim: {
    label: "ĐOẠN PHIM quay đêm đầy khung (viền điện thoại, chấm đỏ, đồng hồ 1:12, màu xanh xám): gian thờ búp bê trong nhà, bé Ốc áo ngủ chấm sao vẽ sẵn; không cần nhân vật",
    variants: { im: "chưa có ai, búp bê ngồi yên", rem: "rèm cửa bếp lay", tay: "bàn tay bé xíu thò ra", quy: "Ốc bước vào, quỳ chắp tay", xin: "Ốc quỳ xin", xuc: "Ốc xúc cơm ăn", san: "san bát cơm cho phẳng", vuot: "vuốt má búp bê", noi: "Ốc nhép miệng" },
    render: (v) => <PhimDay variant={v} />,
  },
  ruocCauPhong: {
    label: "PHÔNG CHIẾU trong điện tắt đèn, nhìn từ sau lưng người xem; trên phông là đoạn phim (cùng biến thể với ruocCauPhim)",
    variants: { im: "phim: chưa có ai", rem: "phim: rèm lay", quy: "phim: Ốc quỳ", xin: "phim: Ốc xin", xuc: "phim: xúc cơm", mo: "phông hạ thấp, chừa chỗ chữ lớn ở trên", keu: "bong bóng lời Cậu về", noi: "Ốc nhép miệng", bia: "ảnh bìa: Ốc xúc cơm trước búp bê" },
    render: (v) => <PhongChieu variant={v} />,
  },
};
