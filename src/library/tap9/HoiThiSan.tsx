import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanGK, BangTen, Bang, Chu, Cup, DaiToi, DenPar, DoiThong, Ghe, gioOf, HangKhach, HomAo, KhachSau, KIM, LN, Ng, Oi, P, Phieu, PhongBi, Quang, R, r01, SanKhau, Troi, useHas, vach } from "./HoiThiChung";

/* SÂN ĐỀN BẢN MÂY dựng sân khấu hội thi (hoiThiSan), BÀN GIÁM KHẢO (hoiThiBan), HẬU TRƯỜNG (hoiThiHau), BÌA (hoiThiBia). */

/** mái đình ngói nâu hai bên sân (khung cảnh sân đền), y = chân cột */
const Dinh: React.FC<{ x: number; y: number; s?: number; lat?: boolean; toi?: boolean }> = ({ x, y, s = 1, lat, toi }) => <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round">
  <P d="M-420 -420 Q-300 -470 -200 -560 H260 Q340 -470 420 -440 Q440 -460 450 -500 Q446 -420 400 -410 H-400Z" f={toi ? "#3A2A26" : "#8A4A34"} w={9} />{vach(9).map((_, i) => <path key={i} d={`M${-360 + i * 90} -420 L${-300 + i * 70} -550`} stroke={toi ? "#2A1E1C" : "#6A3424"} strokeWidth={6} />)}
  <R x={-380} y={-410} w={760} h={410} f={toi ? "#4A3A30" : "#D8C8A0"} k={8} />{[-300, -100, 100, 300].map((a) => <R key={a} x={a - 24} y={-410} w={48} h={410} f={toi ? "#5A2A1E" : "#9A3A24"} k={6} />)}
  {[-200, 0, 200].map((a) => <R key={a} x={a - 70} y={-330} w={140} h={330} f={toi ? "#2A1A16" : "#6A3A22"} k={6} />)}{toi && <Quang x={0} y={-200} r={300} k={0.6} c="#FFB040" />}</g>;
/** sân gạch */
const SanGach: React.FC<{ y: number; toi?: boolean }> = ({ y, toi }) => <g><rect x={-300} y={y} width={1680} height={2300 - y} fill={toi ? "#2E2A30" : "#B89A84"} />{vach(16).map((_, i) => <path key={i} d={`M-300 ${y + i * i * 6 + i * 20} H1380`} stroke={toi ? "#24202A" : "#A08470"} strokeWidth={4} />)}</g>;
/** dãy cờ đuôi nheo ngũ sắc */
const Co: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = -100, x1 = 1180 }) => { const f = useCurrentFrame(); return <g><path d={`M${x0} ${y} Q540 ${y + 80} ${x1} ${y}`} stroke={LN} strokeWidth={4} fill="none" />{vach(16).map((_, i) => { const t = (i + 0.5) / 16, x = x0 + (x1 - x0) * t, v = y + 80 * 4 * t * (1 - t) * 0.5 * 2 * 0.5; return <path key={i} d={`M${x - 18} ${v} L${x + 18} ${v} L${x + Math.sin(f / 8 + i) * 6} ${v + 50}Z`} fill={["#E8283A", "#F2C83A", "#2A9A5A", "#2A6AD8", "#F4F2EE"][i % 5]} stroke={LN} strokeWidth={3} />; })}</g>; };
/** ghế nhựa đỏ nhìn thẳng (người ngồi lên được): gốc = giữa chân */
export const GheTruoc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-60 0 L-54 -120 M60 0 L54 -120" stroke={LN} strokeWidth={14} /><path d="M-60 0 L-54 -120 M60 0 L54 -120" stroke="#D8283A" strokeWidth={7} /><P d="M-62 -270 H62 L66 -130 H-66Z" f="#C8202E" w={6} /><P d="M-80 -130 H80 L70 -104 H-70Z" f="#E8343E" w={6} /></g>;
/** máy livestream trên gậy (ba cái): gốc = đáy gậy */
const GayLive: React.FC<{ x: number; y: number; s?: number; i?: number }> = ({ x, y, s = 1, i = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 V-560" stroke="#3A3A44" strokeWidth={14} /><path d="M-60 0 L0 -120 L60 0" stroke="#3A3A44" strokeWidth={8} fill="none" /><R x={-60} y={-700} w={120} h={210} f="#16161C" k={6} r={14} /><rect x={-50} y={-690} width={100} height={190} rx={8} fill="#1E3A5A" /><circle cx={30} cy={-670} r={9} fill="#FF2A3A" opacity={0.5 + 0.5 * Math.sin(f / 4 + i)} /><Chu x={-36} y={-660} s={20} c="#FF3A4A" b={800}>LIVE</Chu><Quang x={0} y={-600} r={120} k={0.6} c="#6AB0FF" /></g>; };

/* ---------- SÂN ĐỀN: SÂN KHẤU HỘI THI ---------- */
const CSan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has), toi = g === "dem", lan = has("lan1") ? 1 : 2;
  /* GẦN SÂN KHẤU: người đứng trên sàn y≈1580 size 900–1000; cung văn ngồi trái vẽ sẵn */
  if (has("sanGan")) {
    const im = has("chau") || has("sup");
    return <g><rect x={-300} y={-300} width={1680} height={2600} fill={toi ? "#0A0A16" : "#3A3A48"} />
      <SanKhau y0={1560} xa={-160} xb={1240} phongH={1380} lan={lan} denTat={im} tat={im} bac={false} />
      {toi && !im && <Quang x={540} y={900} r={700} k={0.5} c="#6AE0A0" />}{im && <g><path d="M540 -300 L180 1640 H900Z" fill="#FFF4D0" opacity={0.18} /><Quang x={540} y={1100} r={600} k={0.7} c="#FFF0C0" /></g>}
      {/* cung văn ngồi trái sân khấu, hầu dâng ngồi phải */}<Ng who="cv" x={90} y={1580} size={620} p="sit" flip seed={3} /><g transform="translate(150 1470) rotate(-60)"><circle r={60} fill="#C89A4A" stroke={LN} strokeWidth={6} /><path d="M40 -20 L220 -90" stroke={LN} strokeWidth={14} /></g>
      {!has("vongLoai") && <Ng who="hd1" x={1000} y={1590} size={560} p="sit" seed={5} />}
      {has("khanRoi") && <g transform={`translate(${len2(f, 0, 30, 620, 700)} ${len2(f, 0, 30, 1100, 1540)}) rotate(${len2(f, 0, 30, -30, 70)})`}><P d="M-90 -10 Q0 -40 90 -10 Q60 30 0 26 Q-60 30 -90 -10Z" f="#1E5A9A" w={5} /><path d="M-70 -6 Q0 -26 70 -6" stroke={KIM} strokeWidth={4} fill="none" /></g>}
      {has("sup") && <g>{[110, 300, 970].map((x, i) => <GayLive key={x} x={x} y={2100} s={1.1} i={i} />)}</g>}
      <Oi k={toi ? 0.55 : 0.3} /></g>;
  }
  /* LỐI GIỮA HAI DÃY GHẾ, HÀNG ĐẦU: ghế trống x≈0.36 (người ngồi sit y≈1720 size 760), người đứng lối giữa x≈0.6 y≈1760 size 940 */
  if (has("loi")) {
    return <g><Troi g="dem" y={700} /><DoiThong y={560} g="dem" />
      <SanKhau y0={880} xa={160} xb={920} phongH={500} lan={lan} denTat={has("tat")} />
      {has("uyenSup") && <Ng who="uyenSup" x={540} y={900} size={250} p="sit" seed={2} />}
      {has("chauLen") && <Ng who="uyenHau" x={540} y={1060} size={300} p="wave" back seed={2} />}
      <rect x={-300} y={1030} width={1680} height={1300} fill="#2A2630" />
      <HangKhach y={1080} n={14} s={0.5} lech={0} bo={[6, 7]} toi={0.25} dt={[3, 10]} />
      <HangKhach y={1220} n={11} s={0.66} lech={-20} bo={[5]} toi={0.15} />
      {/* hàng ghế đầu nhìn thẳng: hai bên lối giữa */}
      {[0.06, 0.2, 0.36, 0.78, 0.94].map((t, i) => <GheTruoc key={t} x={t * 1080} y={1730} s={1.15} />)}
      <Ng who="d2" x={0.06 * 1080} y={1740} size={720} p="sit" seed={6} e={has("ngac") ? "surprised" : "neutral"} /><Ng who="d4" x={0.2 * 1080} y={1740} size={700} p="sit" seed={7} e={has("ngac") ? "surprised" : "neutral"} />
      <Ng who="d1" x={0.78 * 1080} y={1740} size={720} p="sit" flip seed={8} e={has("ngac") ? "surprised" : "neutral"} /><Ng who="d5" x={0.94 * 1080} y={1740} size={730} p="sit" flip seed={9} />
      <Quang x={540} y={700} r={700} k={0.4} c="#A65AFF" /><Oi k={0.45} /></g>;
  }
  /* VÒNG LOẠI: sân ban ngày, hàng thí sinh, mâm lễ trên hiên, bàn thu tiền có mã chuyển khoản. hang = chừa chỗ người đứng trước x≈0.3/0.6 y≈1760 */
  if (has("hang")) {
    const gan = has("gan");
    return <g><g transform={gan ? "translate(540 1100) scale(1.45) translate(-540 -1100)" : undefined}><Troi g="ngay" y={700} /><DoiThong y={520} g="ngay" />
      <Dinh x={540} y={1100} s={1.25} />
      {/* mâm lễ trên hiên */}{vach(7).map((_, i) => <g key={i} transform={`translate(${80 + i * 150} 1110)`}><ellipse rx={64} ry={18} fill="#C8281E" stroke={LN} strokeWidth={5} /><circle cx={-20} cy={-26} r={22} fill="#F2B81E" stroke={LN} strokeWidth={4} /><circle cx={18} cy={-30} r={20} fill={i % 2 ? "#E8E4DA" : "#3AA05A"} stroke={LN} strokeWidth={4} /><path d="M0 -40 V-80" stroke="#C8281E" strokeWidth={5} /></g>)}
      <SanGach y={1100} />
      {/* hàng thí sinh áo đủ màu */}{["ts1", "ts2", "ts3", "ts4", "ts1", "ts3", "ts2"].map((w, i) => <Ng key={i} who={w} x={420 + i * 95} y={1260 + (i % 2) * 8} size={360} seed={i} flip />)}
      {/* bàn thu tiền + mã chuyển khoản trên cột */}<g transform="translate(230 1320) scale(0.85)"><R x={-150} y={-600} w={300} h={300} f="#FFFFFF" k={6} />{vach(64).map((_, i) => r01(i, 4) > 0.45 ? <rect key={i} x={-120 + (i % 8) * 30} y={-570 + Math.floor(i / 8) * 30} width={30} height={30} fill="#1A1A22" /> : null)}{[[-120, -570], [60, -570], [-120, -390]].map(([a, b], i) => <g key={i}><rect x={a} y={b} width={60} height={60} fill="#1A1A22" /><rect x={a + 12} y={b + 12} width={36} height={36} fill="#fff" /><rect x={a + 22} y={b + 22} width={16} height={16} fill="#1A1A22" /></g>)}
        <R x={-160} y={-680} w={320} h={70} f="#C8281E" k={5} /><Chu x={0} y={-632} s={30} c="#FFF4C0" a="middle" b={900} w={290}>LỆ PHÍ + TIỀN LỄ</Chu><Chu x={0} y={-262} s={34} c="#C8281E" a="middle" b={900}>6.000.000đ</Chu><R x={-170} y={-200} w={340} h={200} f="#3A6AA8" k={6} /></g>
      <Co y={720} /></g>{gan && <Oi k={0.2} />}</g>;
  }
  /* SÂN KHẤU ĐÃ DỠ: phông rách, ghế xếp chồng, sáng hôm sau */
  if (has("dep")) return <g><Troi g="ngay" y={800} /><DoiThong y={640} g="ngay" /><SanKhau y0={1080} xa={140} xb={940} phongH={620} rach denTat bac={false} /><SanGach y={1200} />
    {vach(5).map((_, k) => <g key={k}>{vach(7).map((_, i) => <Ghe key={i} x={150 + k * 190} y={1700 - i * 34} s={1.2} />)}</g>)}{vach(6).map((_, i) => <P key={i} d={`M${100 + i * 170} ${1800 + (i % 2) * 40} l60 -10 l20 30 l-70 10Z`} f="#F4F2EE" w={3} />)}<Oi k={0.25} /></g>;
  /* RỘNG: sân khấu giữa, khán giả nhìn từ sau */
  const nam = has("namNgoai"), vo = has("voTay"), live = has("live"), trao = has("trao");
  return <g><Troi g={toi ? "dem" : g} y={760} /><DoiThong y={600} g={toi ? "dem" : g} /><Dinh x={-120} y={1080} s={0.9} toi={toi} /><Dinh x={1200} y={1080} s={0.9} lat toi={toi} />
    <Co y={360} />
    <SanKhau y0={1000} xa={150} xb={930} phongH={560} lan={lan} />
    {has("hau") && <g><Ng who="cv" x={250} y={1010} size={260} p="sit" flip seed={3} /><Ng who="uyenHau" x={560} y={1000} size={340} p="wave" seed={2} /><Ng who="hd1" x={820} y={1010} size={240} p="sit" seed={5} /></g>}
    {trao && <g><Ng who="boXuong" x={360} y={1000} size={360} e="happy" seed={1} /><Ng who="coXuong" x={500} y={1000} size={330} e="happy" p="hold" seed={2} them={{ prop: "none" }} /><Cup x={520} y={860} s={0.4} /><Ng who="uyenHau" x={790} y={990} size={310} e="sad" p="hold" seed={4} them={{ prop: "tap:hoiThiGiayKhen" }} /><Quang x={510} y={820} r={260} k={0.8} c="#FFE070" /></g>}
    {has("buocXuong") && <g><path d="M540 -300 L380 1140 H700Z" fill="#E8FFF0" opacity={0.15} /><Ng who="uyenHau" x={540} y={1140} size={360} p="hold" seed={2} them={{ prop: "none" }} /></g>}
    <rect x={-300} y={1150} width={1680} height={1200} fill={toi ? "#1E1A24" : "#8A7A6A"} />
    <HangKhach y={1240} n={13} s={0.55} vo={vo} dt={live ? [2, 6, 10] : []} toi={toi ? 0.3 : 0} />
    <HangKhach y={1430} n={10} s={0.75} lech={-30} vo={vo} toi={toi ? 0.2 : 0} />
    <HangKhach y={1680} n={7} s={1.05} lech={10} vo={vo} toi={toi ? 0.1 : 0} bo={vo ? [] : []} />
    {vo && <g transform="translate(860 1760)"><KhachSau x={0} y={0} s={1.25} i={3} /><path d="M-30 -110 Q-10 -150 20 -140" stroke="#E8E4DA" strokeWidth={22} strokeLinecap="round" fill="none" /></g>}
    {live && [160, 540, 920].map((x, i) => <GayLive key={x} x={x} y={2000} s={1} i={i} />)}
    {nam && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#C8A060" opacity={0.12} /></g>}<Oi k={toi ? 0.5 : 0.25} /></g>;
};
const len2 = (f: number, a: number, b: number, x0: number, x1: number) => x0 + (x1 - x0) * Math.min(1, Math.max(0, (f - a) / (b - a)));

/* ---------- BÀN GIÁM KHẢO (nhìn từ phía khán giả). Giám khảo ngồi sau bàn vẽ sẵn. Người đứng đầu bàn trái x≈0.18 y≈1780 size 980 ---------- */
const CBan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), toi = g === "dem", gan = has("gan");
  return <g><g transform={gan ? "translate(640 1300) scale(1.5) translate(-640 -1300)" : undefined}>
    {toi ? <rect x={-300} y={-300} width={1680} height={2600} fill="#0C0A18" /> : <g><Troi g="ngay" y={600} /><DoiThong y={440} g="ngay" /></g>}
    <SanKhau y0={900} xa={-100} xb={1180} phongH={640} tat={toi} denTat={!toi} bac={false} />
    {toi && <g><rect x={-300} y={-300} width={1680} height={1220} fill="#06060E" opacity={0.55} /><DenPar x={140} y={140} i={0} dai={1800} /><DenPar x={940} y={140} i={1} dai={1800} /></g>}
    {!toi && <g><P d="M-300 -300 L1380 -300 L1380 200 Q540 280 -300 200Z" f="#E8E4DA" w={8} /><path d="M-300 200 Q540 280 1380 200" stroke="#C8281E" strokeWidth={14} fill="none" />{vach(8).map((_, i) => <path key={i} d={`M${-200 + i * 200} -300 V${230 + Math.sin(i) * 10}`} stroke="#C8C4BA" strokeWidth={5} />)}</g>}
    <rect x={-300} y={900} width={1680} height={1400} fill={toi ? "#2A2430" : "#B89A84"} />
    {/* giám khảo ngồi sau bàn */}
    {!has("trong") && <g>{has("que") && <Ng who="que" x={980} y={1560} size={760} p="sit" flip seed={4} e={has("ngac") ? "surprised" : "neutral"} />}
      {!has("khongMen") && <Ng who="baMen" x={640} y={1560} size={760} p="sit" seed={2} e="neutral" them={has("chap") ? { prop: "none" } : undefined} />}
      {has("toi") && <Ng who="toi" x={380} y={1560} size={760} p="sit" seed={6} />}</g>}
    <BanGK x={640} y={1660} s={1.15} />
    {has("phieu") && <g><P d="M470 1322 L560 1300 L660 1312 L580 1336Z" f="#FBFAF4" w={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${520 + i * 14} ${1312 + i * 4} h18`} stroke="#D81E28" strokeWidth={3} />)}</g>}
    <BangTen x={640} y={1316} s={1} ten="Đồng thầy Đ. T. MẾN" />{has("que") && <BangTen x={980} y={1316} s={1} ten="Trưởng ban" />}
    {has("tan") && <g>{["ts2", "ts1", "ts4", "ts3", "ts1", "ts2"].map((w, i) => <Ng key={i} who={w} x={120 + i * 180} y={1880 + (i % 2) * 40} size={820} p={i % 2 ? "point" : "wave"} back seed={i} e="angry" />)}</g>}
    </g>{toi && <Oi k={0.5} />}</g>;
};

/* ---------- HẬU TRƯỜNG: rèm vải, giá treo áo hầu, gương bóng đèn, ghế nhựa. Người ngồi ghế x≈0.4 y≈1720 size 760; người đứng x≈0.7 y≈1760 size 940 ---------- */
const CHau: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  if (has("canhGa")) return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#14101C" />
    {/* cánh gà: rèm đen, khe sáng sân khấu bên phải */}<path d="M720 -300 H1380 V2300 H720Z" fill="#2A0E14" /><Quang x={1000} y={700} r={700} k={0.7} c="#3AE07A" /><Quang x={1100} y={300} r={500} k={0.6} c="#FF3A4A" />
    {vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 110} -300 Q${-260 + i * 110 + Math.sin(f / 30 + i) * 10} 900 ${-300 + i * 110} 2300`} stroke="#0A0810" strokeWidth={40} fill="none" />)}<rect x={-300} y={-300} width={1020} height={2600} fill="#1E1824" opacity={0.6} />
    <path d="M720 -300 Q700 900 740 2300" stroke="#5A1A24" strokeWidth={60} fill="none" />{[200, 500].map((x) => <g key={x}><R x={x - 10} y={500} w={20} h={1300} f="#3A3A44" k={4} /></g>)}<HomAo x={180} y={1800} s={0.9} />
    <rect x={-300} y={1700} width={1680} height={700} fill="#1A1620" /><Oi k={0.5} /></g>;
  return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#3A2E3A" />{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 140} -300 Q${-250 + i * 140} 800 ${-300 + i * 140} 1700`} stroke="#2A2030" strokeWidth={30} fill="none" />)}
    {/* giá treo áo hầu đủ màu */}<path d="M-100 300 H620" stroke="#8A8A94" strokeWidth={14} />{["#E8586A", "#F2D24A", "#F4F2EE", "#C86AB0", "#2A9A5A", "#E8283A"].map((c, i) => <g key={i}><path d={`M${-40 + i * 110} 300 v30`} stroke="#8A8A94" strokeWidth={5} /><P d={`M${-90 + i * 110} 340 H${10 + i * 110} L${20 + i * 110} 760 H${-100 + i * 110}Z`} f={c} w={5} /><path d={`M${-80 + i * 110} 400 H${i * 110}`} stroke={KIM} strokeWidth={5} /></g>)}
    {/* gương bóng đèn */}<g transform="translate(860 700)"><R x={-180} y={-260} w={360} h={460} f="#8A9AA8" k={10} r={10} /><rect x={-160} y={-240} width={320} height={420} fill="#B8C8D4" opacity={0.6} />{vach(10).map((_, i) => { const t = i / 9, a = -200 + (i < 5 ? 0 : 400), b = -240 + (i % 5) * 110; return <g key={i}><circle cx={a} cy={b} r={16} fill="#FFF4C0" stroke={LN} strokeWidth={3} /><Quang x={a} y={b} r={60} k={0.6} c="#FFE8A0" />{t < 0 && null}</g>; })}<R x={-220} y={200} w={440} h={60} f="#5A3A2A" k={6} /></g>
    <rect x={-300} y={1500} width={1680} height={900} fill="#4A3A34" /><path d="M-300 1500 H1380" stroke={LN} strokeWidth={8} /><HomAo x={160} y={1640} s={0.8} mo={0.4} ao />
    <Quang x={860} y={700} r={600} k={0.5} c="#FFE0A0" /><Oi k={0.4} /></g>;
};

/* ---------- BÌA: bàn giám khảo cận, phiếu điền kín số đỏ, ngăn kéo hé phong bì; trên sân khấu sau lưng Uyên áo xanh đứng một mình. Mọi thứ chính trên y≈1130 ---------- */
const CBia: React.FC = () => <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0C0A18" /><SanKhau y0={640} xa={-60} xb={1140} phongH={620} lan={2} tat />
  <path d="M600 -300 L420 680 H780Z" fill="#E8FFF0" opacity={0.16} /><Ng who="uyenHau" x={600} y={660} size={330} p="hold" seed={2} them={{ prop: "none" }} e="sad" />
  <rect x={-300} y={760} width={1680} height={1600} fill="#1E1A24" />
  {/* mặt bàn gỗ cận */}<P d="M-300 820 H1380 V1500 H-300Z" f="#7A4A2E" w={10} />{vach(6).map((_, i) => <path key={i} d={`M-300 ${860 + i * 110} Q540 ${840 + i * 110} 1380 ${870 + i * 110}`} stroke="#6A3E24" strokeWidth={5} fill="none" />)}
  <Phieu x={120} y={780} s={0.62} r={-8} /><g transform="translate(860 960)"><PhongBi x={0} y={0} s={1.05} r={12} /></g><Bang x={600} y={640} s={0.5} r={10} nhoe={1} />
  <Quang x={540} y={900} r={700} k={0.5} c="#FFB040" /><DaiToi y={1080} h={1100} k={0.85} /><Oi k={0.4} /></g>;

export const SAN_BG: Record<string, BgTap> = {
  hoiThiBia: { label: "Hội thi hầu đồng · BÌA: bàn giám khảo cận, phiếu chấm điền kín số đỏ, phong bì dày, tờ bằng giải nhất; sau lưng sân khấu phông đỏ, cô gái áo xanh đứng dưới ánh đèn (vật chính trên y≈1130, dải tối dưới)", render: () => <CBia /> },
  hoiThiSan: {
    label: "Hội thi hầu đồng · SÂN ĐỀN dựng sân khấu: phông đỏ 'HỘI THI HẦU ĐỒNG MỞ RỘNG', giàn sắt, đèn PAR quét xanh đỏ tím, ghế nhựa đỏ, khán giả nhìn từ sau, đình mái ngói, đồi thông",
    outdoor: true,
    variants: {
      dem: "đêm", ngay: "ban ngày", lan1: "phông 'LẦN THỨ I' (năm ngoái)", namNgoai: "phủ màu hồi tưởng", hau: "(rộng) cô gái áo xanh hầu trên sân khấu, cung văn, hầu dâng", voTay: "(rộng) cả sân đứng dậy vỗ tay", trao: "(rộng) trao cúp cho cô áo vàng kim tuyến, bố đứng cạnh; cô áo xanh cầm giấy khen hàng sau", live: "(rộng) ba điện thoại livestream trên gậy", buocXuong: "(rộng) cô áo xanh đứng ở bậc gỗ dưới chùm sáng",
      sanGan: "GẦN SÂN KHẤU: người đứng sàn y≈1580 size 900–1000; cung văn ngồi trái, hầu dâng ngồi phải", chau: "(sanGan) tắt đèn màu, một chùm sáng trắng giữa", sup: "(sanGan) tắt đèn màu, ba máy livestream ở tiền cảnh", khanRoi: "(sanGan) khăn xanh rơi từ trên xuống chiếu", vongLoai: "(sanGan) không hầu dâng",
      loi: "LỐI GIỮA hai dãy ghế, hàng ghế đầu nhìn thẳng: ngồi ghế trống x≈0.36 y≈1720 size 760 (sit); đứng lối giữa x≈0.6 y≈1760", ngac: "(loi) người hàng đầu ngạc nhiên", chauLen: "(loi) bóng áo xanh quay lưng đi lên sân khấu", uyenSup: "(loi) cô áo xanh ngồi sụp trên sân khấu", tat: "(loi) tắt đèn màu",
      hang: "VÒNG LOẠI ban ngày: đình, mâm lễ trên hiên, hàng thí sinh áo đủ màu, cột dán mã chuyển khoản 'LỆ PHÍ + TIỀN LỄ 6.000.000đ'; người đứng trước x≈0.3/0.6 y≈1760", gan: "(hang) cận hơn",
      dep: "SÂN KHẤU ĐÃ DỠ: phông rách, ghế xếp chồng, ban ngày",
    },
    render: (v) => <CSan variant={v} />,
  },
  hoiThiBan: { label: "Hội thi hầu đồng · BÀN GIÁM KHẢO phủ khăn xanh, bảng tên, nhìn từ phía khán giả; giám khảo ngồi sau bàn vẽ sẵn (bà Mến giữa); người đứng đầu bàn trái x≈0.18 y≈1780 size 980", outdoor: true,
    variants: { dem: "đêm chung kết, đèn màu", ngay: "vòng loại ban ngày, mái bạt", que: "thầy Quế ngồi phải", toi: "người dẫn ngồi trái", ngac: "(que) thầy ngạc nhiên", phieu: "tờ phiếu trên bàn", tan: "thí sinh vây bàn đòi tiền (quay lưng)", trong: "không giám khảo", khongMen: "không bà Mến", gan: "cận hơn" },
    render: (v) => <CBan variant={v} /> },
  hoiThiHau: { label: "Hội thi hầu đồng · HẬU TRƯỜNG: rèm, giá treo áo hầu đủ màu, gương bóng đèn, hòm áo; ngồi x≈0.4 y≈1720 size 760; đứng x≈0.7 y≈1760", variants: { canhGa: "CÁNH GÀ: rèm đen, khe sáng sân khấu bên phải xanh đỏ; hai người đứng x≈0.3/0.6 y≈1780" }, render: (v) => <CHau variant={v} /> },
};
