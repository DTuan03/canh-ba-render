import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Quang, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { XeMay } from "./MatTromChung";
import { L, len, Ng, Roi, useNoi, vach } from "./ChuOngNguoi";
import { KhungKinh, PhongBiDo, ToChu, XapTien, type ChuKieu } from "./ChuOngChu";

/* NGOÀI TRỜI tập "Chữ Ông Hoàng Chín": đường làng tháng Chạp (Ân Thi, dựng) · sân điện thầy Cảo (nhà hai tầng mái đao, biển "ĐIỆN PHÚC LỘC", dựng)
 * · cửa Cờn (biển, ghềnh đá, am nhỏ; không hiện hình Thánh) · hậu điện (buồng kho sau gian thờ). */
const FONT = "Be Vietnam Pro, sans-serif";

/* ---------- đường làng ---------- */
/** nhà cấp bốn mở cửa, trong nhà treo chữ đỏ lồng kính: gốc = chân tường giữa, rộng w */
const NhaCapBon: React.FC<{ x: number; y: number; w: number; k: ChuKieu; flip?: boolean; den?: boolean }> = ({ x, y, w, k, flip, den = true }) => {
  const h = w * 0.62, q = w / 400;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} strokeLinejoin="round">
      <path d={`M${-w / 2 - 20 * q} ${-h} L${-w / 2 + 40 * q} ${-h - 110 * q} H${w / 2 - 40 * q} L${w / 2 + 20 * q} ${-h}Z`} fill="#9A3A26" stroke={L} strokeWidth={5 * q} />{vach(8).map((_, i) => <path key={i} d={`M${-w / 2 + i * w / 8} ${-h - 8 * q} l${16 * q} ${-90 * q}`} stroke="#6A2414" strokeWidth={3 * q} />)}
      <rect x={-w / 2} y={-h} width={w} height={h} fill="#D8C8A0" stroke={L} strokeWidth={5 * q} /><rect x={-w / 2} y={-h * 0.18} width={w} height={h * 0.18} fill="#8A8070" opacity={0.5} />
      <rect x={-w * 0.18} y={-h * 0.82} width={w * 0.36} height={h * 0.82} fill={den ? "#FFD490" : "#3A2A20"} stroke={L} strokeWidth={5 * q} />{den && <Quang x={0} y={-h * 0.4} r={w * 0.5} k={0.7} c="#FFB050" />}
      <g transform={`scale(${flip ? -1 : 1} 1)`}><KhungKinh k={k} x={0} y={-h * 0.52} w={w * 0.12} dinh={false} sang={0.3} /></g>
      {[-1, 1].map((s) => <rect key={s} x={s * w * 0.32 - w * 0.07} y={-h * 0.7} width={w * 0.14} height={h * 0.34} fill="#5A6A6A" stroke={L} strokeWidth={4 * q} />)}
    </g>
  );
};
/** cây quất trong chậu: gốc = đáy chậu */
const CayQuat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-60 0 L-70 -90 H70 L60 0Z" fill="#B85A3A" stroke={L} strokeWidth={5} /><path d="M0 -90 V-150" stroke="#5A3A1E" strokeWidth={10} /><ellipse cy={-230} rx={110} ry={110} fill="#2E6A34" stroke={L} strokeWidth={5} />{vach(14).map((_, i) => <circle key={i} cx={(r01(i, 2) - 0.5) * 170} cy={-230 + (r01(i, 3) - 0.5) * 170} r={12} fill="#F4A020" stroke={L} strokeWidth={2} />)}</g>;
const DuongLang: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={["#2A3450", "#6A6A88", "#D8A080"]} y={900} />
      <Quang x={540} y={880} r={500} k={0.4} c="#FFC890" />
      {/* lũy tre xa */}<path d="M-200 900 Q0 760 200 830 Q380 740 540 820 Q700 740 880 830 Q1060 760 1280 900Z" fill="#2A3A30" />
      {/* đường bê tông */}<path d="M470 880 H610 L1000 1960 H80Z" fill="#8A8478" /><path d="M540 880 V1960" stroke="#A8A294" strokeWidth={6} strokeDasharray="40 50" />
      <rect x={-300} y={880} width={770} height={1100} fill="#4A5A3A" /><rect x={610} y={880} width={770} height={1100} fill="#4A5A3A" />
      {/* nhà hai bên, xa → gần */}
      <NhaCapBon x={300} y={930} w={220} k="an" /><NhaCapBon x={780} y={930} w={220} k="loc" flip />
      <NhaCapBon x={190} y={1120} w={360} k="phuc" /><NhaCapBon x={890} y={1120} w={360} k="an" flip />
      <NhaCapBon x={60} y={1480} w={620} k="loc" /><NhaCapBon x={1020} y={1480} w={620} k="phuc" flip />
      {/* cột điện, dây */}<path d="M380 1500 V760 M700 1500 V760" stroke="#5A5A60" strokeWidth={14} /><path d="M-100 800 Q380 860 380 780 Q540 840 700 780 Q900 860 1200 800" stroke={L} strokeWidth={3} fill="none" />
      <CayQuat x={420} y={1620} s={1.1} /><CayQuat x={700} y={1640} s={0.9} />
      {/* xe đạp chở cành đào */}<g transform={`translate(${len(f, 0, 240, 560, 520)} 1300) scale(0.8)`}><circle cx={-60} cy={0} r={46} fill="none" stroke={L} strokeWidth={8} /><circle cx={60} cy={0} r={46} fill="none" stroke={L} strokeWidth={8} /><path d="M-60 0 L0 -60 L60 0 M0 -60 V-90 M-20 -90 H20" stroke={L} strokeWidth={8} fill="none" /><path d="M-70 -70 L-130 -200" stroke="#5A2A1E" strokeWidth={8} />{vach(9).map((_, i) => <circle key={i} cx={-100 - r01(i, 2) * 60} cy={-120 - r01(i, 3) * 100} r={12} fill="#F0A0B0" stroke={L} strokeWidth={2} />)}</g>
      {/* khói bếp chiều */}<path d={`M240 700 q${20 + Math.sin(f / 20) * 10} -80 0 -160 t10 -160`} stroke="#C8C8D0" strokeWidth={22} fill="none" opacity={0.25} strokeLinecap="round" />
    </g>
  );
};

/* ---------- sân điện thầy Cảo ---------- */
/** mặt tiền điện: nhà hai tầng mái đao. gốc khung 1080 × 1920, chân tường y = 1080 */
const MatDien: React.FC<{ dong?: boolean; bien?: boolean; g?: "ngay" | "chieu" | "sang" }> = ({ dong, bien = true, g = "ngay" }) => {
  const f = useCurrentFrame(), M = g === "chieu" ? "#7A2A1A" : "#8A3020";
  const Mai = ({ y, w }: { y: number; w: number }) => <g strokeLinejoin="round"><path d={`M${540 - w / 2 - 70} ${y + 10} Q${540 - w / 2 - 40} ${y + 30} ${540 - w / 2} ${y + 40} L${540 - w / 2 + 70} ${y - 90} H${540 + w / 2 - 70} L${540 + w / 2} ${y + 40} Q${540 + w / 2 + 40} ${y + 30} ${540 + w / 2 + 70} ${y + 10} Q${540 + w / 2 + 30} ${y - 10} ${540 + w / 2 + 50} ${y - 50} L${540 + w / 2 - 40} ${y - 10} L${540 - w / 2 + 40} ${y - 10} L${540 - w / 2 - 50} ${y - 50} Q${540 - w / 2 - 30} ${y - 10} ${540 - w / 2 - 70} ${y + 10}Z`} fill={M} stroke={L} strokeWidth={7} />{vach(12).map((_, i) => <path key={i} d={`M${540 - w / 2 + 70 + i * (w - 140) / 11} ${y - 88} l-${20} 120`} stroke="#5A1A10" strokeWidth={4} />)}<path d={`M${540 - w / 2 + 60} ${y - 90} H${540 + w / 2 - 60}`} stroke="#E0B040" strokeWidth={8} /><g transform={`translate(540 ${y - 110})`}><circle r={22} fill="#E0B040" stroke={L} strokeWidth={4} /><path d="M-60 6 Q-30 -20 0 -24 Q30 -20 60 6" stroke="#E0B040" strokeWidth={8} fill="none" /></g></g>;
  return (
    <g strokeLinejoin="round">
      <rect x={210} y={400} width={660} height={680} fill="#E8D4A8" stroke={L} strokeWidth={7} />
      <Mai y={420} w={720} /><Mai y={720} w={860} />
      {/* tầng hai: lan can, ba ô cửa */}{[300, 540, 780].map((x) => <rect key={x} x={x - 60} y={500} width={120} height={180} fill="#6A2A1A" stroke={L} strokeWidth={5} />)}<path d="M220 680 H860" stroke="#B8A070" strokeWidth={10} />{vach(12).map((_, i) => <path key={i} d={`M${240 + i * 52} 640 v40`} stroke="#B8A070" strokeWidth={6} />)}
      {/* tầng một: ba cửa */}{[300, 540, 780].map((x, i) => <g key={x}><rect x={x - 80} y={800} width={160} height={280} fill={dong ? "#7A7A80" : i === 1 ? "#FFC870" : "#5A2414"} stroke={L} strokeWidth={6} />{!dong && i === 1 && <g><Quang x={x} y={940} r={220} k={0.6} c="#FFB050" /><rect x={x - 40} y={880} width={80} height={100} fill="#C21E26" opacity={0.8} /></g>}{dong && vach(10).map((_, j) => <path key={j} d={`M${x - 80} ${812 + j * 27} H${x + 80}`} stroke="#5A5A60" strokeWidth={4} />)}</g>)}
      {dong && <g><rect x={520} y={1000} width={40} height={30} fill="#C8A040" stroke={L} strokeWidth={4} /><path d="M528 1000 q12 -26 24 0" stroke="#8A8A90" strokeWidth={6} fill="none" /></g>}
      {bien && <g><rect x={330} y={740} width={420} height={70} rx={6} fill="#B8201A" stroke={L} strokeWidth={6} /><text x={540} y={790} fontFamily={FONT} fontWeight={900} fontSize={44} fill="#F6D27A" textAnchor="middle" textLength={380} lengthAdjust="spacingAndGlyphs">ĐIỆN PHÚC LỘC</text></g>}
      {/* đèn lồng hiên */}{[250, 830].map((x) => <g key={x}><path d={`M${x} 760 V800`} stroke={L} strokeWidth={4} /><ellipse cx={x} cy={830 + Math.sin(f / 15 + x) * 2} rx={26} ry={34} fill="#D8301E" stroke={L} strokeWidth={4} /></g>)}
    </g>
  );
};
/** biển "ĐIỆN PHÚC LỘC" đã tháo, dựng nghiêng vào tường: gốc = chân biển */
const BienThao: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(-12) scale(${s})`}><rect x={-210} y={-70} width={420} height={70} rx={6} fill="#8A1A14" stroke={L} strokeWidth={6} /><text x={0} y={-20} fontFamily={FONT} fontWeight={900} fontSize={44} fill="#C8A060" textAnchor="middle" textLength={380} lengthAdjust="spacingAndGlyphs">ĐIỆN PHÚC LỘC</text><path d="M-160 -60 L-120 -10 M100 -66 L140 -6" stroke="#5A0E0A" strokeWidth={5} /></g>;
const SanDien: React.FC<{ g: "ngay" | "chieu" | "sang" }> = ({ g }) => (
  <g>
    <Nen c={g === "sang" ? ["#8A9AB0", "#C8C8C8", "#E8DCC8"] : g === "chieu" ? ["#3A3A6A", "#B86A5A", "#F0B070"] : ["#6A9AC8", "#A8C8E0", "#E8E8D8"]} y={1000} />
    {/* cây đa sau điện */}<g opacity={0.9}><ellipse cx={120} cy={380} rx={260} ry={220} fill={g === "chieu" ? "#2A3A2A" : "#3A6A3A"} /><ellipse cx={980} cy={420} rx={220} ry={200} fill={g === "chieu" ? "#2A3A2A" : "#3A6A3A"} /></g>
    <rect x={-300} y={1060} width={1680} height={1000} fill={g === "chieu" ? "#9A6A50" : "#B07A5A"} />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 200} 1960 L${300 + i * 60} 1060`} stroke="#8A5A40" strokeWidth={4} />)}{[1160, 1300, 1480, 1720].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#8A5A40" strokeWidth={4} />)}
  </g>
);

/* ---------- cửa Cờn ---------- */
const CuaCon: React.FC<{ ta?: boolean }> = ({ ta }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={["#1A2440", "#6A5A7A", "#E8A070"]} y={900} />
      <Quang x={760} y={860} r={420} k={0.6} c="#FFC880" /><circle cx={760} cy={870} r={60} fill="#FFD8A0" opacity={0.7} />
      {/* biển */}<rect x={-300} y={880} width={1680} height={1100} fill="#2A4A6A" />{vach(14).map((_, i) => <path key={i} d={`M${-200 + ((i * 140 + f * (1 + (i % 3))) % 1500)} ${920 + i * 60} q40 -14 80 0 t80 0`} stroke="#8AB0D0" strokeWidth={4 + i * 0.4} fill="none" opacity={0.6} />)}
      <path d={`M700 880 L820 880 L${900} 1300 L600 1300Z`} fill="#FFC880" opacity={0.18} />
      {/* thuyền nan xa */}<g transform={`translate(${300 + Math.sin(f / 40) * 10} 960)`}><path d="M-60 0 Q0 30 60 0Z" fill="#3A2A20" /><path d="M0 0 V-70 L40 -10Z" fill="#C8B080" /></g>
      {/* ghềnh đá, am nhỏ */}<path d="M-300 1500 Q-100 1260 200 1300 Q420 1240 600 1420 Q760 1520 900 1500 L1380 1560 V1980 H-300Z" fill="#3A3430" stroke={L} strokeWidth={8} /><path d="M-100 1400 Q100 1340 260 1380 M400 1360 Q520 1400 600 1460" stroke="#5A524A" strokeWidth={10} fill="none" />
      <g transform="translate(260 1320)" strokeLinejoin="round"><path d="M-120 0 V-160 H120 V0Z" fill="#C8B898" stroke={L} strokeWidth={7} /><path d="M-160 -150 Q0 -240 160 -150 L130 -170 Q0 -250 -130 -170Z" fill="#8A3020" stroke={L} strokeWidth={7} /><rect x={-50} y={-130} width={100} height={130} fill="#3A1A10" /><Quang x={0} y={-60} r={90} k={0.7} c="#FFB050" /><path d="M140 -150 V-330" stroke="#5A3A1E" strokeWidth={8} /><path d={`M140 -330 Q${190 + Math.sin(f / 6) * 10} -310 240 ${-320 + Math.sin(f / 5) * 8} L240 -270 Q190 -280 140 -270Z`} fill="#D8301E" stroke={L} strokeWidth={4} /></g>
      {/* sóng vỗ ghềnh */}<path d={`M600 ${1440 + Math.sin(f / 8) * 6} q60 -30 120 0 t120 0 t120 0 t120 0`} stroke="#E8F0F8" strokeWidth={10} fill="none" opacity={0.6} />
      {ta && <g><Ng who="cao" x={420} y={1640} size={480} p="kneel" back seed={3} /><g transform="translate(330 1560)"><ellipse rx={60} ry={14} fill="#C89A3A" stroke={L} strokeWidth={4} /><circle cx={-20} cy={-12} r={12} fill="#F0A020" /><circle cx={14} cy={-12} r={12} fill="#F0A020" /></g><path d={`M300 1540 q${8 + Math.sin(f / 7) * 6} -40 0 -80`} stroke="#EEE" strokeWidth={4} fill="none" opacity={0.4} /></g>}
    </g>
  );
};

/* ---------- hậu điện ---------- */
/** sọt tre đựng giấy phủ khay vò nát: gốc = đáy */
export const Sot: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-120 0 L-150 -220 H150 L120 0Z" fill="#B89A5A" stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <path key={i} d={`M${-140 + i * 46} -220 L${-112 + i * 38} 0`} stroke="#8A6A30" strokeWidth={4} />)}{vach(4).map((_, i) => <path key={i} d={`M${-146 + i * 4} ${-180 + i * 50} H${146 - i * 4}`} stroke="#8A6A30" strokeWidth={4} />)}{vach(7).map((_, i) => <path key={i} transform={`translate(${-100 + i * 34} ${-230 - (i % 3) * 24}) rotate(${i * 40})`} d="M-30 -10 Q-20 -34 4 -26 Q30 -30 32 -4 Q36 20 10 24 Q-20 34 -30 14Z" fill="#C21E26" stroke={L} strokeWidth={4} />)}<path d="M-150 -220 Q0 -250 150 -220" stroke={L} strokeWidth={8} fill="none" /></g>;
const HauDien: React.FC = () => {
  const f = useCurrentFrame(), vo = len(f, 10, 60, 0, 1);
  return (
    <g>
      <Nen c={["#1A1410", "#2A2018", "#3A2C20"]} y={1200} />
      {/* kệ gỗ: cuộn giấy đỏ, khay chồng, ống bút */}<g strokeLinejoin="round"><rect x={40} y={300} width={380} height={760} fill="#3A2416" stroke={L} strokeWidth={7} />{[460, 660, 860].map((y) => <path key={y} d={`M40 ${y} H420`} stroke={L} strokeWidth={8} />)}{vach(6).map((_, i) => <g key={i}><rect x={60 + i * 56} y={360} width={44} height={96} rx={20} fill="#C21E26" stroke={L} strokeWidth={4} /><ellipse cx={82 + i * 56} cy={362} rx={22} ry={8} fill="#E85A4A" stroke={L} strokeWidth={3} /></g>)}{vach(4).map((_, i) => <rect key={i} x={70} y={620 - i * 22} width={320} height={22} rx={4} fill="#9E1A14" stroke={L} strokeWidth={3} />)}
        {/* xấp giấy đỏ trắng trơn cắt sẵn */}<g>{vach(6).map((_, i) => <rect key={i} x={80 + i * 3} y={830 - i * 8} width={150} height={20} fill="#C21E26" stroke={L} strokeWidth={2} />)}</g><g transform="translate(320 840)"><rect x={-50} y={-70} width={100} height={70} fill="#2A2A2E" stroke={L} strokeWidth={4} /><ellipse cx={0} cy={-70} rx={50} ry={10} fill="#0A0808" /></g></g>
      {/* cửa thông ra gian thờ: thầy Cảo đếm phong bì ngoài kia */}<g><rect x={560} y={260} width={420} height={820} fill="#0E2A20" stroke={L} strokeWidth={9} /><Quang x={770} y={700} r={330} k={0.7} c="#FFB060" /><path d="M560 260 H980" stroke="#D8A840" strokeWidth={8} /><g transform="translate(770 1020)"><Roi who="cao" x={0} y={0} s={1.1} quy e="happy" mat="cuoi" mieng="happy" nhin={0} cui={10} t={[-40, -70]} p={[40, -70 + Math.abs(Math.sin(f / 4)) * 8]} />{vach(5).map((_, i) => <PhongBiDo key={i} x={-90 + i * 12} y={-30 - i * 6} s={0.22} r={-10 + i * 4} />)}<XapTien x={70} y={-20} s={0.22} n={3} /></g></g>
      <rect x={-300} y={1080} width={1680} height={1000} fill="#4A3A2C" />{vach(8).map((_, i) => <path key={i} d={`M${-300 + i * 230} 1960 L${200 + i * 90} 1080`} stroke="#3A2C20" strokeWidth={4} />)}
      {/* bóng đèn vàng treo */}<path d="M300 0 V160" stroke={L} strokeWidth={5} /><Quang x={300} y={190} r={520} k={0.8} c="#FFD080" /><circle cx={300} cy={196} r={26} fill="#FFF4C8" stroke={L} strokeWidth={4} />
      {/* người hầu dâng vò tờ giấy phủ khay */}<Roi who="hd1" x={360} y={1800} s={2.6} e="neutral" mat="mo" nhin={8} cui={10} t={[300, 1240]} p={[440, 1250]} />
      <g transform={`translate(370 1230) scale(${1 - vo * 0.6})`}><ToChu x={0} y={0} w={200} chamMuc r={vo * 40} mep={false} /></g>
      <Roi who="hd1" x={360} y={1800} s={2.6} chiTay t={[300, 1240]} p={[440, 1250]} />
      <Sot x={720} y={1720} s={1.4} />
    </g>
  );
};

const Ngoai: React.FC<{ bg: string; variant?: string }> = ({ bg, variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi(bg.replace("chuOng", ""), variant);
  if (bg === "chuOngLang") return <g><DuongLang /><Oi k={0.4} c="#0A0A1A" /></g>;
  if (bg === "chuOngCon") return <g><CuaCon ta={has("ta")} /><Oi k={0.45} c="#0A0A1A" /></g>;
  if (bg === "chuOngHau") return <g><HauDien /><Oi k={0.55} c="#060404" /></g>;
  /* chuOngSan */
  const g = has("chieu") ? "chieu" : has("sang") ? "sang" : "ngay";
  const tr = has("gan") ? "translate(-380 -900) scale(1.7)" : undefined;
  return (
    <g>
      <g transform={tr}>
        <SanDien g={g} />
        <MatDien dong={has("dong") || has("tra")} bien={!has("dong") && !has("tra")} g={g} />
        {/* 7 · xe máy dựng kín sân, khách lũ lượt */}
        {has("dien") && <g>{vach(6).map((_, i) => <XeMay key={i} x={120 + (i % 3) * 330 + (i > 2 ? 160 : 0)} y={1300 + (i > 2 ? 260 : 0)} s={0.55 + (i > 2 ? 0.15 : 0)} mau={["#2A5AA8", "#B8201A", "#1E1E26", "#E8E4DA", "#3A7A4A", "#A8A8B0"][i]} flip={i % 2 === 1} />)}{["k2", "k5", "k3"].map((k, i) => <Ng key={k} who={k} x={420 + i * 110} y={1150} size={330} back seed={i} />)}<Ng who="k6" x={900} y={1820} size={620} e="happy" seed={2} /></g>}
        {/* 9b · khách ôm tờ chữ lồng kính ra về, người xếp hàng ở cửa */}
        {has("khach") && <g>{["k1", "k4", "k7", "k2"].map((k, i) => <Ng key={k} who={k} x={480 + i * 70} y={1110 + i * 6} size={300} back seed={i} />)}<XeMay x={880} y={1380} s={0.7} mau="#B8201A" flip /><Roi who="k3" x={330} y={1820} s={2.2} e="happy" mat="mo" mieng="happy" nhin={4} t={[280, 1420]} p={[400, 1430]} /><KhungKinh k="an" x={340} y={1380} w={150} dinh={false} /><Roi who="k3" x={330} y={1820} s={2.2} chiTay t={[280, 1420]} p={[400, 1430]} /><Roi who="k8" x={720} y={1800} s={2.1} e="happy" mat="mo" nhin={-4} t={[650, 1400]} p={[770, 1420]} /><g transform="translate(710 1390) rotate(-70)"><rect x={-26} y={-120} width={52} height={240} rx={24} fill="#C21E26" stroke={L} strokeWidth={4} /><ellipse cx={0} cy={-120} rx={26} ry={10} fill="#E85A4A" stroke={L} strokeWidth={3} /></g><Roi who="k8" x={720} y={1800} s={2.1} chiTay t={[650, 1400]} p={[770, 1420]} /></g>}
        {/* 13 · ông Cự đặt cọc một xấp tiền lên ban ngoài sân; thầy Cảo cười, gật */}
        {(has("cu")) && <g><g transform="translate(560 1420)" strokeLinejoin="round"><path d="M-200 0 H200 V30 H-200Z" fill="#8A1A14" stroke={L} strokeWidth={6} /><path d="M-180 30 V280 M180 30 V280" stroke="#5A0E0A" strokeWidth={22} /><path d="M-30 0 Q-30 -50 0 -50 Q30 -50 30 0Z" fill="#C8B07A" stroke={L} strokeWidth={4} /><XapTien x={-110} y={-30} s={0.42} n={has("noi") ? 6 : Math.round(len(f, 0, 40, 1, 6))} /></g>
          <XeMay x={150} y={1420} s={0.65} mau="#1E1E26" /><Roi who="cao" x={790} y={1760} s={2.2} e="happy" mat="cuoi" mieng="happy" nhin={-6} dau={has("noi") ? 0 : Math.sin(f / 8) * 5} t={[690, 1420]} p={[860, 1440]} />
          <Roi who="cu" x={360} y={1800} s={2.4} e={has("noi") ? "happy" : "neutral"} mat="mo" mieng={has("noi") ? "happy" : "neutral"} o={noi} nhin={6} t={has("noi") ? [330, 1320] : [470, 1400]} p={has("noi") ? [400, 1240] : [510, 1390]} /></g>}
        {/* 14 · cổng điện: bà Mến, tôi, ông giáo sau lưng; thầy Cảo bước ra cười mỉm, tay chỉ vào trong */}
        {has("cong") && <g><Roi who="cao" x={has("noi") ? 720 : len(f, 0, 60, 820, 740)} y={1500} s={1.9} e="happy" mat="mo" mieng="happy" o={noi} nhin={-6} t={[610, 1160]} p={[790, 1260]} /><Roi who="giao" x={500} y={1560} s={1.7} e="neutral" mat="mo" nhin={4} /><Roi who="toi" x={360} y={1680} s={2.0} e="neutral" mat="mo" nhin={5} /><Roi who="baMen" x={200} y={1800} s={2.3} e="neutral" mat="mo" nhin={6} />
          {/* trụ cổng tiền cảnh */}{[-30, 1110].map((x) => <g key={x}><rect x={x - 70} y={500} width={140} height={1500} fill="#C8B898" stroke={L} strokeWidth={8} /><rect x={x - 90} y={470} width={180} height={60} fill="#8A3020" stroke={L} strokeWidth={6} /></g>)}</g>}
        {/* 2c · Giêng: cửa điện đóng, khóa, biển tháo dựng nghiêng, lá khô */}
        {has("dong") && <g><BienThao x={320} y={1090} s={0.8} />{vach(14).map((_, i) => <path key={i} transform={`translate(${r01(i, 2) * 1000 + 40} ${1150 + r01(i, 3) * 700}) rotate(${r01(i, 5) * 360})`} d="M-14 0 Q0 -10 14 0 Q0 10 -14 0Z" fill="#A87A3A" stroke={L} strokeWidth={2} />)}<path d="M-200 1600 Q540 1520 1280 1620" stroke="#FFF" strokeWidth={80} opacity={0.12} /></g>}
        {/* 29 · Giêng: người xếp hàng ôm chữ lồng kính đến trả; thầy Cảo cúi đầu ở cửa */}
        {has("tra") && <g><BienThao x={280} y={1090} s={0.8} /><Roi who="cao" x={560} y={1090} s={1.0} e="sad" mat="nham" mieng="sad" cui={14} />{[[800, 1240, "k2", "phuc"], [620, 1380, "k4", "an"], [820, 1560, "k6", "loc"], [340, 1740, "k3", "an"]].map(([x, y, k, c], i) => { const s = 0.9 + i * 0.35, xx = x as number, yy = y as number; return <g key={i}><Roi who={k as string} x={xx} y={yy} s={s} e="angry" mat="mo" mieng="sad" nhin={2} t={[xx - 45 * s, yy - 175 * s]} p={[xx + 45 * s, yy - 175 * s]} /><KhungKinh k={c as ChuKieu} x={xx} y={yy - 170 * s} w={85 * s} dinh={false} /><Roi who={k as string} x={xx} y={yy} s={s} chiTay t={[xx - 45 * s, yy - 175 * s]} p={[xx + 45 * s, yy - 175 * s]} /></g>; })}</g>}
      </g>
      <Oi k={0.4} c="#0A0A14" />
    </g>
  );
};

export const NGOAI_BG: Record<string, BgTap> = {
  chuOngLang: { label: "Đường làng tháng Chạp (Ân Thi, dựng): chiều tà, nhà cấp bốn hai bên mở cửa, trong nhà nào cũng treo chữ đỏ lồng kính, cây quất, xe đạp chở cành đào", outdoor: true, render: () => <Ngoai bg="chuOngLang" /> },
  chuOngSan: {
    label: "Sân điện thầy Cảo: nhà hai tầng mái đao, biển ĐIỆN PHÚC LỘC, sân gạch, cây đa; người vẽ sẵn", outdoor: true,
    variants: { dien: "xe máy kín sân, khách lũ lượt", khach: "khách ôm chữ lồng kính ra về", cu: "ông Cự đặt cọc xấp tiền lên ban ngoài sân (thêm chieu; noi: ông Cự vỗ ngực nói)", cong: "cổng điện: bà Mến, tôi, ông giáo; thầy Cảo ra mời (noi: thầy nói)", dong: "Giêng: cửa đóng, biển tháo dựng nghiêng (thêm sang)", tra: "Giêng: người xếp hàng ôm chữ đến trả", noi: "người vẽ sẵn nói", chieu: "nắng chiều", sang: "sáng sớm lạnh", gan: "phóng gần" },
    render: (v) => <Ngoai bg="chuOngSan" variant={v} />,
  },
  chuOngCon: { label: "Cửa Cờn (Nghệ An): biển chiều, ghềnh đá, am nhỏ cờ đỏ, thuyền nan xa; không hiện hình Thánh", outdoor: true, variants: { ta: "thầy Cảo quỳ tạ lỗi trước am (nhìn sau lưng)" }, render: (v) => <Ngoai bg="chuOngCon" variant={v} /> },
  chuOngHau: { label: "Hậu điện thầy Cảo: kệ giấy đỏ, khay chồng; hầu dâng vò tờ giấy phủ có chấm mực, sọt tre; qua cửa thấy thầy Cảo đếm phong bì", render: () => <Ngoai bg="chuOngHau" /> },
};
