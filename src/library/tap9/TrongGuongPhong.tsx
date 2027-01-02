import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, GheTruoc, GU, GU_S, Oi, Quang, ThoiSon, useHas, L } from "./TrongGuongChung";
import { PhongSau } from "./TrongGuongGuong";
import { clampX, Roi, SON_DO, useNoi } from "./TrongGuongNguoi";

/* PHÒNG TRANG ĐIỂM nhìn NGƯỢC từ phía gương ra (người quay mặt về máy). Là hình trong gương LẬT NGANG: ghế trống sang bên TRÁI, Hân bên PHẢI, bà Nhuần phải giữa;
 * túi áo có thỏi son của bà ở bên TRÁI khung (`nhuan`). Không bao giờ có Giáng ở góc nhìn này: chỉ gương mới thấy cô. */
const Nen: React.FC<{ k?: number; cx?: number; children?: React.ReactNode; ban?: boolean; toi?: number }> = ({ k = 1.9, cx = 540, children, ban, toi }) => <g>
  <g transform={`translate(540 900) scale(${-k} ${k}) translate(${-cx} -760)`}><PhongSau toi={toi} /></g>
  {children}
  {ban && <g strokeLinejoin="round"><path d="M-300 1500 H1380 V1580 H-300Z" fill={GU_S} stroke={L} strokeWidth={6} /><rect x={-300} y={1580} width={1680} height={900} fill={GU} /><path d="M-300 1518 H1380" stroke="#FFF" strokeOpacity={0.2} strokeWidth={6} /></g>}
</g>;
const PhongBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Phong", variant);
  // Hân quay phắt lại: cái ghế trống không
  if (has("ngoanh")) return <g><Nen k={1.9} cx={700}>
    <Quang x={360} y={1200} r={420} k={0.5} c="#FFE6B0" /><GheTruoc x={360} y={1360} s={1.9} />
    <Roi who="han" x={860} y={1980} s={2.6} lung dau={-4}  />
  </Nen><Bui /><Oi k={0.5} /></g>;
  // Hân đánh phấn, bà ngồi im như tượng
  if (has("phan")) { const q = Math.sin(f / 8) * 16; return <g><Nen k={1.9} cx={420}>
    <GheTruoc x={440} y={1840} s={2.6} phan="tua" /><Roi who="nhuan" x={440} y={1900} s={3} quy mat="nham" e="neutral" t={[380, 1725]} p={[500, 1725]} gt={1} gp={-1} />
    <Roi who="han" x={930} y={2060} s={2.9} khongT khongP mat="xuong" nhin={-7} dau={-6} />
    <g transform={`translate(${612 + q} ${1238 + q * 0.5}) rotate(-64)`}><path d="M-9 0 V130 H9 V0Z" fill="#8A5A34" stroke={L} strokeWidth={5} /><path d="M-22 0 Q-36 -78 0 -96 Q36 -78 22 0Z" fill="#E8C4A0" stroke={L} strokeWidth={5} /></g>
    <Roi who="han" x={930} y={2060} s={2.9} chiTay t={[706 + q, 1284 + q * 0.5]} gt={-1} chun={1.5} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const t = ((f + i * 13) % 60) / 60; return <circle key={i} cx={570 + i * 9 + t * 50 * (i % 2 ? 1 : -0.4)} cy={1200 - t * 110 + i * 8} r={5 + t * 12} fill="#F6E2CC" opacity={0.5 * (1 - t)} />; })}
  </Nen><Oi k={0.45} /></g>; }
  // bà Nhuần giữ chặt túi áo, "Không. Cứ để đấy cho bác."
  if (has("giuTui")) return <g><Nen k={2} cx={420}>
    <GheTruoc x={540} y={1840} s={2.6} phan="tua" /><Roi who="nhuan" x={540} y={1900} s={3} quy e="sad" mieng="neutral" mat="to" nhin={7} dau={-3} o={noi} t={[448, 1645]} p={[494, 1612]} />
  </Nen><Bui /><Oi k={0.45} /></g>;
  // cận Hân nuốt nước bọt, mắt nhìn gương (tức nhìn về máy)
  if (has("han")) { const n = interpolate(f, [30, 40, 54], [0, 1, 0], clampX); return <g><Nen k={2.6} cx={480} toi={0.25}>
    <Roi who="han" x={540} y={2130} s={3.8} e="sad" mieng="neutral" mat="to" cui={n * 4} khongT khongP />
    <g fill="#CFE6F4" stroke={L} strokeWidth={3}><path d={`M372 ${930 + ((f * 1.2) % 90)} q-14 26 0 32 q14 -6 0 -32Z`} /></g><path d={`M516 ${1290 + n * 26} q24 16 48 0`} stroke={L} strokeOpacity={0.45} strokeWidth={6} fill="none" />
  </Nen><Oi k={0.6} /></g>; }
  // Hân hỏi: "Trong túi bác… có phải thỏi son không ạ?"
  if (has("hoiSon")) return <g><Nen k={2.1} cx={520}>
    <Roi who="han" x={660} y={2020} s={3.1} e="sad" mieng="neutral" mat="mo" nhin={-6} dau={-5} o={noi} />
    <Roi who="nhuan" x={110} y={2080} s={2.9} lung khongT khongP />
  </Nen><Bui /><Oi k={0.45} /></g>;
  // bà bật dậy, thỏi son lăn ra bàn
  if (has("batDay")) { const d = interpolate(f, [0, 14], [150, 0], clampX), l = interpolate(f, [16, 70], [0, 1], { ...clampX, easing: (t) => 1 - (1 - t) ** 3 }); return <g><Nen k={2} cx={420} ban>
    <GheTruoc x={760} y={1660} s={1.9} /><Roi who="nhuan0" x={520} y={1960 + d} s={2.8} e="surprised" mieng="neutral" mat="to" t={[434, 1530 + d]} p={[606, 1530 + d]} />
  </Nen><path d="M-300 1500 H1380 V1580 H-300Z" fill={GU_S} stroke={L} strokeWidth={6} /><rect x={-300} y={1580} width={1680} height={900} fill={GU} />
    <g transform={`translate(${360 + l * 340} ${1420 + Math.min(1, l * 3) * 116})`}><ellipse cx={0} cy={36} rx={130} ry={14} fill="#000" opacity={0.25} /><g transform={`rotate(${90 + (l < 1 ? 0 : 0)})`}><ThoiSon x={0} y={104} s={0.98} mau={SON_DO} nap gia={Math.floor(l * 9) % 2 === 0} /></g></g><Oi k={0.45} /></g>; }
  // bà kể trong nước mắt: "Bác bảo… không phải con tôi"
  if (has("ke")) return <g><Nen k={2.3} cx={420} toi={0.15}>
    <GheTruoc x={540} y={1900} s={2.8} phan="tua" /><Roi who="nhuan0" x={540} y={2000} s={3.4} quy e="cry" mieng="sad" mat="khoc" dau={4} run={2} o={noi} t={[486, 1815]} p={[594, 1815]} />
  </Nen><Oi k={0.55} /></g>;
  // Hân cúi bên bà: "Em đứng ngay sau bác đấy" (khoảng trống phía sau, bên trái)
  if (has("ngaySau")) return <g><Nen k={1.9} cx={470}>
    <GheTruoc x={250} y={1420} s={1.5} />
    <GheTruoc x={440} y={1820} s={2.4} phan="tua" /><Roi who="nhuan0" x={440} y={1880} s={2.7} quy e="sad" mieng="neutral" mat="mo" nhin={5} dau={4} t={[380, 1730]} p={[520, 1700]} gt={1} gp={-1} />
    <ThoiSon x={524} y={1716} s={0.6} r={8} mau={SON_DO} nap gia />
    <Roi who="han" x={850} y={1960} s={2.7} e="sad" mieng="neutral" mat="mo" nhin={-7} dau={-8} o={noi} t={[600, 1420]} gt={1} />
  </Nen><Bui c="#E4DCFF" /><Oi k={0.45} /></g>;
  return <Nen />;
};
export const PHONG: Record<string, BgTap> = {
  trongGuongPhong: {
    label: "Phòng trang điểm cạnh sân phủ nhìn ngược từ phía gương (dựng): tường vàng nghệ, cửa ra sân, giá áo hầu, ghế trống bên trái; không bao giờ thấy Giáng",
    variants: { ngoanh: "Hân quay lại, ghế trống không", phan: "Hân đánh phấn, bà Nhuần ngồi im", giuTui: "bà Nhuần giữ túi áo, nói", han: "cận Hân nuốt nước bọt", hoiSon: "Hân hỏi về thỏi son", batDay: "bà bật dậy, thỏi son lăn ra bàn", ke: "bà kể, khóc", ngaySau: "Hân nói 'Em đứng ngay sau bác đấy'", noi: "mở miệng theo giọng" },
    render: (v) => <PhongBg variant={v} />,
  },
};
