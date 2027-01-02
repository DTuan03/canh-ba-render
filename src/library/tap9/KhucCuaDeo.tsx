import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BatSanh, BienVaXe, ChauNuoc, ChongLop, CocTieu, DaiToi, DayNui, DinhNam, GachVo, HangCoc, LaDinh, MatDuong, MayNen, Mieu, MuaPhun, MuHong, Nen, Oi, Quang, QuanLa, r01, Suong, TanSauSau, ThanSauSau, Troi, useHas, VachDa, XeKhach, XeMay, XeTai } from "./KhucCuaChung";
import { KH, L, len, Roi, useCum, useNoi, vach, type P2 } from "./KhucCuaNguoi";

/* NGOÀI TRỜI, đèo Lũng Váng (dựng; Ngân Sơn, Bắc Kạn chỉ làm nền). Ba góc nhìn:
 *  khucCuaMieu: đứng phía tiệm nhìn sang BÊN VỰC: mặt đường, hàng cọc tiêu trắng đỏ, bãi bằng sát vực (cỏ lau → miếu đỏ), vách đá bên trái, núi xa.
 *  khucCuaTaluy: đứng phía vực nhìn sang BÊN TALUY: tiệm vá lốp mái tôn, nhà ông Sử, quán lá bà Nhình, taluy dốc với lối mòn lên gốc sau sau.
 *  khucCuaGoc: trên taluy, dưới gốc sau sau: rễ nổi, bát hương sành; nhìn xuống khúc cua và mái miếu ở dưới. */

type Gio = "ngay" | "chieu" | "som" | "dem" | "toi";
type TT = "lau" | "xay" | "lenMai" | "mieu" | "khai" | "do" | "nen";
const toiG = (g: Gio) => g === "dem" || g === "toi";

/* =================== A. NHÌN SANG BÊN VỰC =================== */
const CoLau: React.FC<{ x0: number; x1: number; y: number; toi?: boolean; thua?: boolean }> = ({ x0, x1, y, toi, thua }) => {
  const f = useCurrentFrame(), n = thua ? 18 : 46;
  return <g strokeLinecap="round">{vach(n).map((_, i) => { const x = x0 + r01(i, 21) * (x1 - x0), h = 120 + r01(i, 22) * 140, yy = y + r01(i, 23) * 60, lay = Math.sin(f / 16 + i) * 10; return <g key={i}><path d={`M${x} ${yy} Q${x + lay / 2} ${yy - h / 2} ${x + lay} ${yy - h}`} stroke={toi ? "#4A4A3A" : "#A8A070"} strokeWidth={5} fill="none" /><path d={`M${x + lay} ${yy - h} q${8 + lay / 3} 20 ${4 + lay / 2} 54`} stroke={toi ? "#8A8A7A" : "#F2EAD4"} strokeWidth={14} fill="none" opacity={0.85} /></g>; })}</g>;
};
/** nền khung nhìn sang bên vực. tt: trạng thái bãi bằng · tien: tiền cảnh mép mái tôn tiệm bên phải */
export const NenMieu: React.FC<{ g: Gio; tt: TT; tien?: boolean; mo?: boolean; uot?: boolean }> = ({ g, tt, tien, mo = true, uot }) => {
  const toi = toiG(g);
  return <g>
    <Troi g={g} y={1120} mx={820} my={300} />
    <DayNui y={1120} g={g} />
    {/* bãi bằng sát vực + mép bãi */}
    <path d="M-300 1090 Q120 1060 380 1080 Q700 1060 1380 1075 V1262 H-300Z" fill={toi ? "#283024" : "#8A9A5A"} stroke={L} strokeWidth={6} />
    <path d="M-300 1230 Q500 1215 1380 1232 V1262 H-300Z" fill={toi ? "#1E221C" : "#6A6A48"} />
    {(tt === "lau" || tt === "nen") && <CoLau x0={360} x1={1120} y={1140} toi={toi} thua={tt === "nen"} />}
    {tt === "nen" && <g><path d="M520 1180 H900 V1200 H520Z" fill={toi ? "#4A4A44" : "#B8B4AA"} stroke={L} strokeWidth={4} opacity={0.8} /><GachVo x={600} y={1176} s={0.28} /><GachVo x={790} y={1180} s={0.25} r={8} /></g>}
    {tt !== "lau" && tt !== "nen" && <Mieu x={720} y={1182} s={0.82} xay={tt === "xay"} lenMai={tt === "lenMai"} khai={tt === "khai"} do_={tt === "do"} den={toi && tt !== "xay" && tt !== "lenMai"} mo={mo} />}
    {/* vách đá khúc cua bên trái */}
    <VachDa d="M-300 1300 L-300 -200 L160 -200 Q240 200 190 560 Q270 860 230 1080 Q260 1200 330 1270Z" toi={toi} />
    <HangCoc a={[320, 1268]} b={[1060, 1252]} n={9} s0={0.78} s1={0.66} toi={toi} />
    <MatDuong y0={1262} toi={toi} uot={uot} />
    {tien && <g><path d="M1380 -100 L860 160 L880 196 L1380 -20Z" fill={toi ? "#3A3028" : "#8A6A4A"} stroke={L} strokeWidth={8} />{vach(8).map((_, i) => <path key={i} d={`M${900 + i * 60} ${150 - i * 30} l24 30`} stroke={toi ? "#2A221C" : "#6A4A34"} strokeWidth={6} />)}<rect x={980} y={160} width={30} height={1800} fill={toi ? "#2A241E" : "#6A5A4A"} stroke={L} strokeWidth={6} /><ChongLop x={1040} y={1940} n={6} r={110} toi={toi} /></g>}
  </g>;
};
const Mieu_: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Mieu", variant), cum = useCum("Mieu", variant);
  return (
    <g>
      {/* 2 · ban ngày: miếu đỏ chói, xe tải xẹp bánh đỗ trước miếu, tài xế đứng nhìn; mép tiệm bên phải */}
      {has("xeNgay") && <g><NenMieu g="ngay" tt="mieu" tien /><XeTai x={440} y={1560} s={0.78} xep /><Roi who="taiXe" x={150} y={1640} s={1.25} e="sad" mieng="neutral" nhin={4} t={[120, 1420]} p={[230, 1320]} gp={1} /><Oi k={0.25} /></g>}
      {/* 2d · chập tối, máy đẩy sát nền miếu: miếu ngồi trên bãi bằng, nền bê tông mới đổ lên đất cũ */}
      {has("nenMieu") && <g><g transform={`translate(${-620 - f * 0.6} ${-1260 - f * 0.4}) scale(${1.95 + f * 0.0008})`}><NenMieu g="toi" tt="mieu" /></g><Oi k={0.45} /></g>}
      {/* 5 · thầy Dũ đứng ở khúc cua chỉ vào bãi cỏ lau; Đôn đứng cạnh */}
      {has("chi") && <g><NenMieu g="ngay" tt="lau" /><Roi who="don" x={240} y={1760} s={1.6} e="neutral" mieng="neutral" nhin={5} tay="#3A3430" /><Roi who="du" x={520} y={1800} s={1.75} e="happy" mieng="happy" nhin={6} t={[450, 1500]} p={[780, 1120]} gp={1} /><Oi k={0.25} /></g>}
      {/* 5c · cận thầy Dũ cười, nói; sau lưng bãi cỏ lau và núi */}
      {has("loi") && <g><g transform="translate(-900 -1300) scale(2.2)"><NenMieu g="ngay" tt="lau" /></g><Roi who="du" x={520} y={2450} s={4.4} e="happy" mieng="happy" o={noi} nhin={4} p={[960, 1500]} gp={1} /><Oi k={0.3} /></g>}
      {/* 5b · bãi cỏ lau phẳng sát vực, như có người san sẵn */}
      {has("bai") && <g><g transform="translate(-480 -900) scale(1.75)"><NenMieu g="ngay" tt="lau" /></g><Oi k={0.25} /></g>}
      {/* 7 · Thà đào móng, xẻng chạm mấy viên gạch vồ cũ; thầy đứng xem */}
      {has("dao") && <g><g transform="translate(-560 -980) scale(1.8)"><NenMieu g="ngay" tt="lau" /></g>
        <path d="M120 1500 H1000 L960 1660 H160Z" fill="#6A4A30" stroke={L} strokeWidth={6} /><path d="M160 1660 H960" stroke="#4A3020" strokeWidth={10} />
        <GachVo x={520} y={1610} s={0.5} r={-6} /><GachVo x={700} y={1620} s={0.45} r={10} /><GachVo x={340} y={1625} s={0.42} r={-14} />
        <Roi who="tha" x={620} y={1600} s={1.8} e="neutral" mat="xuong" mieng="neutral" t={[560, 1300]} p={[640, 1420]} gt={1} /><path d={`M${560} 1290 L${680 + Math.sin(f / 6) * 6} 1600`} stroke={L} strokeWidth={14} strokeLinecap="round" /><path d={`M${560} 1290 L${680 + Math.sin(f / 6) * 6} 1600`} stroke="#8A6A40" strokeWidth={7} /><path d={`M${660 + Math.sin(f / 6) * 6} 1580 l40 30 l-20 26 l-46 -24Z`} fill="#8A9098" stroke={L} strokeWidth={4} />
        <Roi who="du" x={900} y={1490} s={1.5} e="neutral" mieng="neutral" nhin={-5} /><Roi who="don" x={160} y={1500} s={1.45} e="neutral" mieng="neutral" nhin={5} tay="#3A3430" /><Oi k={0.3} /></g>}
      {/* 7b · thầy hất tay về phía vực; Thà hất viên gạch qua hàng cọc tiêu; Đôn cúi nhặt một viên */}
      {has("hat") && (() => { const t = (f % 60) / 60; return <g><g transform="translate(-200 -500) scale(1.35)"><NenMieu g="ngay" tt="xay" /></g>
        <Roi who="du" x={300} y={1760} s={2.0} e="angry" mieng="neutral" nhin={6} t={[220, 1500]} p={[620, 1170]} gp={1} />
        <Roi who="tha" x={700} y={1700} s={1.7} e="neutral" mieng="neutral" nhin={6} p={[860, 1140]} gp={1} /><GachVo x={860 + t * 200} y={1120 - Math.sin(t * Math.PI) * 120 + t * 80} s={0.3} r={t * 300} />
        <Roi who="don" x={560} y={1880} s={1.9} quy e="sad" mat="xuong" mieng="sad" cui={10} t={[470, 1820]} p={[600, 1830]} tay="#3A3430" /><GachVo x={530} y={1830} s={0.34} /><Oi k={0.3} /></g>; })()}
      {/* 8b · ông Sử đứng ở hiên quay lưng (tiền cảnh trái), nhìn sang miếu đang lên mái */}
      {has("suNhin") && <g><NenMieu g="chieu" tt="lenMai" tien /><Roi who="su" x={260} y={2060} s={2.9} lung t={[180, 1700]} p={[370, 1660]} gay="p" /><Oi k={0.3} /></g>}
      {/* 9 · đêm sương: xe tải xẹp lốp trước miếu, đèn khẩn cấp nháy; Đôn rót chén nước cho tài xế (tiền cảnh) */}
      {has("rot") && <g><NenMieu g="dem" tt="mieu" /><XeTai x={600} y={1500} s={0.7} xep den toi /><Suong k={0.5} y={1150} dem /><Roi who="taiXe2" x={260} y={1880} s={2.0} e="neutral" mieng="neutral" nhin={6} t={[200, 1540]} p={[420, 1540]} /><Roi who="don" x={760} y={1900} s={2.1} e="neutral" mat="xuong" mieng="neutral" nhin={-5} t={[520, 1520]} p={[860, 1560]} tay="#3A3430" /><g transform="translate(560 1470)"><path d="M-30 0 L-24 -50 H24 L30 0Z" fill="#8AAAB8" stroke={L} strokeWidth={4} /><path d="M24 -36 q18 -4 18 -22" stroke={L} strokeWidth={5} fill="none" /><path d="M-36 6 q-20 30 -30 50" stroke="#C8A86A" strokeWidth={5} fill="none" /></g><rect x={410} y={1520} width={26} height={22} fill="#F2EEE2" stroke={L} strokeWidth={3} /><Oi k={0.45} /></g>}
      {/* 9b · cận Đôn hạ giọng, hất hàm sang miếu đỏ sáng đèn; tài xế quay lưng nghe */}
      {has("ha") && <g><g transform="translate(-700 -1150) scale(1.95)"><NenMieu g="dem" tt="mieu" /></g><Suong k={0.4} y={1000} dem /><Roi who="taiXe2" x={180} y={2200} s={2.8} lung /><Roi who="don" x={700} y={2320} s={3.9} e="neutral" mieng="neutral" o={noi} nhin={-8} dau={-6} tay="#3A3430" /><Oi k={0.5} /></g>}
      {/* 10 · chiều: xe khách đoàn đi lễ xẹp bánh, cả đoàn sang miếu; bà Mến đứng lại (tiền cảnh phải, cửa tiệm) */}
      {has("doan") && <g><NenMieu g="chieu" tt="mieu" tien /><XeKhach x={360} y={1520} s={0.62} xep />
        {[[560, 1400, "b3"], [640, 1390, "b7"], [700, 1380, "b5"], [760, 1370, "b4"], [600, 1330, "b2"]].map(([x, y, w], i) => <Roi key={i} who={w as string} x={x as number} y={y as number} s={0.62} lung />)}
        <Roi who="baMen" x={850} y={1820} s={1.8} e="neutral" mieng="neutral" nhin={-6} /><Oi k={0.3} /></g>}
      {/* 10b · cận bà Mến (phải) nhìn sang bát hương trong miếu: chân hương còn trắng tinh */}
      {has("men") && <g><g transform="translate(-1330 -2000) scale(2.9)"><NenMieu g="chieu" tt="mieu" /></g><Quang x={760} y={830} r={220} k={0.5} c="#FFE8C0" /><Roi who="baMen" x={300} y={2500} s={4.4} e="neutral" mieng="neutral" o={noi} nhin={9} /><Oi k={0.35} /></g>}
      {/* 13 · đêm: Thà vốc đinh trong túi vải rải xuống nhựa đường trước miếu */}
      {has("rai") && <g><NenMieu g="dem" tt="mieu" /><Roi who="tha" x={560} y={1820} s={2.1} e="neutral" mat="xuong" mieng="neutral" nhin={2} t={[460, 1500]} p={[700 + Math.sin(f / 5) * 16, 1580]} /><g transform="translate(450 1520)"><path d="M-40 -10 Q-50 60 0 70 Q50 60 40 -10Z" fill="#B8A882" stroke={L} strokeWidth={4} /></g>{vach(16).map((_, i) => <DinhNam key={i} x={620 + r01(i, 31) * 380} y={1680 + r01(i, 32) * 220} s={0.6} r={r01(i, 33) * 180} lap={0.3} />)}{vach(4).map((_, i) => { const t = ((f + i * 9) % 30) / 30; return <DinhNam key={`r${i}`} x={700 + i * 14} y={1590 + t * 160} s={0.5} r={f * 9 + i * 40} />; })}<Oi k={0.45} /></g>}
      {/* 14b · gần canh ba: mặt đường trống, mấy điểm đinh lấp lánh tắt dần từng cái (như có ai nhặt) */}
      {has("trong") && <g><NenMieu g="dem" tt="mieu" /><Suong k={0.4} y={1300} dem />{vach(12).map((_, i) => { const mat = 20 + i * 11; return f < mat ? <DinhNam key={i} x={300 + r01(i, 41) * 620} y={1500 + r01(i, 42) * 360} s={0.7} r={r01(i, 43) * 180} lap={0.5 + 0.5 * Math.sin(f / 4 + i)} /> : null; })}<Oi k={0.55} /></g>}
      {/* 14c · đèn pha xe tải quét qua: đường trống không */}
      {has("pha") && <g><NenMieu g="dem" tt="mieu" /><XeTai x={len(f, 0, 150, 1500, -300)} y={1560} s={0.8} toi pha /><path d={`M${len(f, 0, 150, 1180, -620)} 1460 L${len(f, 0, 150, 300, -1500)} 1300 L${len(f, 0, 150, 300, -1500)} 1900Z`} fill="#FFF6D8" opacity={0.18} /><Oi k={0.5} /></g>}
      {/* 15 · chập tối: thầy Dũ dúi hai túi đinh cho Thà ở cửa miếu, mặt giận */}
      {has("gapDoi") && <g><g transform="translate(-480 -820) scale(1.6)"><NenMieu g="toi" tt="mieu" /></g><Roi who="du" x={360} y={1860} s={2.4} e="angry" mieng="angry" nhin={6} p={[600, 1460]} gp={1} t={[260, 1560]} /><Roi who="tha" x={780} y={1860} s={2.2} e="neutral" mat="xuong" mieng="neutral" nhin={-5} t={[640, 1500]} p={[720, 1540]} />{[[620, 1470], [660, 1530]].map(([x, y], i) => <path key={i} d={`M${x - 40} ${y - 10} Q${x - 50} ${y + 60} ${x} ${y + 70} Q${x + 50} ${y + 60} ${x + 40} ${y - 10}Z`} fill="#B8A882" stroke={L} strokeWidth={4} />)}<Oi k={0.45} /></g>}
      {/* 15b · chập tối mưa phùn: xe máy chở hai mẹ con vòng qua khúc cua, túi đồ Tết buộc sau */}
      {has("xeMay") && <g><NenMieu g="toi" tt="mieu" uot /><XeMay x={len(f, 0, 160, 200, 560)} y={1640} s={1.3} /><MuaPhun k={0.6} /><Oi k={0.45} /></g>}
      {/* 15c · bánh trước nổ: xe chao về phía vực, đổ nghiêng, dừng sát hàng cọc tiêu; hai mẹ con ngồi dậy */}
      {has("no") && (() => { const n0 = 14, a = (cum[2]?.from ?? 70), t = Math.min(1, Math.max(0, (f - a) / 20)); return <g><g transform="translate(-260 -460) scale(1.35)"><NenMieu g="toi" tt="mieu" uot /></g>
        <XeMay x={len(f, 0, a, 300, 520) + t * 120} y={1560 - t * 70} s={1.2} do_={-t * 62 + (f > n0 && f < a ? Math.sin(f / 2) * 6 : 0)} nguoi={t < 1} />{t >= 1 && <g><Roi who="co" x={420} y={1640} s={1.5} quy e="surprised" mat="to" mieng="neutral" nhin={4} t={[380, 1400]} p={[500, 1420]} /><Roi who="be" x={520} y={1640} s={1.0} quy e="cry" mat="khoc" mieng="sad" nhin={-3} /></g>}
        {f > n0 - 2 && f < n0 + 8 && <Quang x={260} y={1560} r={220} k={0.9} c="#FFF2C0" />}<MuaPhun k={0.6} /><Oi k={0.5} /></g>; })()}
      {/* 16b · đêm: Đôn sang miếu, đứng trước thầy Dũ ở cửa miếu */}
      {has("sang") && <g><g transform="translate(-560 -1000) scale(1.75)"><NenMieu g="dem" tt="mieu" /></g><Roi who="du" x={700} y={1700} s={2.0} e="neutral" mieng="neutral" nhin={-6} /><Roi who="don" x={300} y={2060} s={2.8} lung tay="#3A3430" /><Oi k={0.5} /></g>}
      {/* 16d · cận thầy Dũ ở cửa miếu, hạ giọng; kính râm hắt đèn đỏ */}
      {has("du") && <g><g transform="translate(-1100 -1500) scale(2.5)"><NenMieu g="dem" tt="mieu" /></g><Roi who="du" x={520} y={2450} s={4.4} e="angry" mieng="neutral" o={noi} nhin={2} dau={4} /><Quang x={420} y={1150} r={60} k={0.6} c="#FF5A4A" /><Oi k={0.55} /></g>}
      {/* 18 · rằm tháng Chạp: khúc cua chăng đèn, cờ ngũ sắc, xe đỗ kín vệ đường, người bản đứng xem */}
      {has("khai") && <g><NenMieu g="dem" tt="khai" /><XeTai x={150} y={1480} s={0.45} toi /><XeKhach x={1000} y={1500} s={0.4} />
        {vach(16).map((_, i) => <Roi key={i} who={KH[i % 8]} x={220 + (i % 8) * 92 + (i > 7 ? 40 : 0)} y={i > 7 ? 1800 : 1560} s={i > 7 ? 1.25 : 0.95} lung />)}<Oi k={0.45} /></g>}
      {/* 25c · Thà lùi về xe máy định chạy, hai thanh niên trong bản giữ lại; giỏ xe lòi nửa túi đinh */}
      {has("giu") && <g><g transform="translate(-300 -640) scale(1.4)"><NenMieu g="dem" tt="khai" /></g>
        <g transform="translate(560 1760) scale(1.3)"><XeMay x={0} y={0} nguoi={false} tui={false} /><g transform="translate(-100 -170)"><rect x={-40} y={-10} width={80} height={60} fill="none" stroke="#3A3A40" strokeWidth={6} /><path d="M-36 -10 Q-40 -60 0 -64 Q40 -60 36 -10Z" fill="#B8A882" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <DinhNam key={i} x={-24 + i * 12} y={-40 - (i % 2) * 8} s={0.35} r={40 + i * 30} />)}</g></g>
        <Roi who="tha" x={560} y={1780} s={2.2} e="surprised" mat="to" mieng="neutral" nhin={-3} t={[420, 1320]} p={[700, 1330]} />
        <Roi who="b6" x={300} y={1820} s={2.3} e="angry" mieng="neutral" nhin={6} p={[470, 1340]} gp={1} /><Roi who="b8" x={860} y={1820} s={2.3} e="angry" mieng="neutral" nhin={-6} t={[700, 1360]} gt={-1} /><Oi k={0.45} /></g>}
      {/* 26 · ban ngày: công an huyện lập biên bản trước miếu, mái đỏ hạ xuống; thầy Dũ ký */}
      {has("bienBan") && <g><NenMieu g="ngay" tt="do" /><Roi who="ca" x={260} y={1780} s={1.8} e="determined" mieng="neutral" nhin={6} t={[220, 1520]} p={[400, 1500]} /><g transform="translate(400 1480) rotate(-8)"><rect x={-50} y={-66} width={100} height={132} fill="#F4F2EC" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M-36 ${-44 + i * 18} H36`} stroke="#8A94A8" strokeWidth={3} />)}</g><Roi who="du" x={620} y={1800} s={1.8} e="sad" mat="xuong" mieng="sad" nhin={-4} t={[520, 1500]} /><Roi who="b1" x={900} y={1700} s={1.4} e="neutral" mieng="neutral" nhin={-5} /><Oi k={0.25} /></g>}
      {/* 27 · sáng sương: Đôn đi trước, ông Sử chống gậy theo sau, cúi nhìn mặt đường; nền miếu trống, cỏ lau */}
      {has("nhat") && <g><NenMieu g="som" tt="nen" /><Suong k={0.6} y={1150} /><Roi who="don" x={len(f, 0, 300, 520, 420)} y={1720} s={1.7} e="neutral" mat="xuong" mieng="neutral" cui={8} dau={4} tay="#3A3430" /><Roi who="su" x={len(f, 0, 300, 860, 760)} y={1700} s={1.6} e="neutral" mat="xuong" mieng="neutral" cui={8} cong={-10} t={[760, 1470]} gay="t" /><Oi k={0.25} /></g>}
      {/* cảnh lời mời: chập tối vắng, miếu đứng một mình, sương lên */}
      {has("moi") && <g><g transform={`translate(${-200 - f * 0.4} -300) scale(1.25)`}><NenMieu g="toi" tt="mieu" /></g><Suong k={0.5} y={1100} /><Oi k={0.4} /></g>}
    </g>
  );
};

/* =================== B. NHÌN SANG BÊN TALUY =================== */
/** lối mòn zic zắc từ mặt đường lên gốc sau sau */
const LOI: P2[] = [[860, 1150], [640, 1060], [760, 940], [520, 860], [620, 760], [420, 680], [360, 600]];
const LoiMon: React.FC<{ toi?: boolean }> = ({ toi }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${LOI.map((p) => p.join(" ")).join(" L")}`} stroke={toi ? "#2A2622" : "#9A8466"} strokeWidth={34} /><path d={`M${LOI.map((p) => p.join(" ")).join(" L")}`} stroke={toi ? "#3A342C" : "#C2A882"} strokeWidth={22} />{LOI.slice(0, -1).map((p, i) => <path key={i} d={`M${p[0] - 18} ${p[1] + 6} h36`} stroke={toi ? "#1E1A16" : "#7A6448"} strokeWidth={4} />)}</g>;
/** tiệm vá lốp + nhà ông Sử (gắn liền): gốc trái chân tường x0, chân y */
const Tiem: React.FC<{ x0: number; y: number; toi?: boolean; den?: boolean; rem?: number; gach?: boolean }> = ({ x0, y, toi, den, rem = 0.2, gach = true }) => (
  <g strokeLinejoin="round">
    {/* nhà ông Sử (bên trái, tường vôi, cửa sổ có rèm) */}
    <rect x={x0} y={y - 300} width={200} height={300} fill={toi ? "#3A3A40" : "#D8CCB0"} stroke={L} strokeWidth={6} />
    <rect x={x0 + 50} y={y - 240} width={110} height={110} fill={toi ? (den ? "#E8C47A" : "#1A1E26") : "#5A6A7A"} stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <path key={i} d={`M${x0 + 72 + i * 22} ${y - 238} V${y - 132}`} stroke="#3A3A40" strokeWidth={4} />)}
    <rect x={x0 + 52} y={y - 238} width={106 * rem} height={106} fill="#9A6A7A" opacity={0.95} /><rect x={x0 + 158 - 106 * rem} y={y - 238} width={106 * rem} height={106} fill="#9A6A7A" opacity={0.95} />
    <path d={`M${x0 - 30} ${y - 300} L${x0 + 100} ${y - 400} L${x0 + 230} ${y - 300}Z`} fill={toi ? "#3A2E28" : "#8A4A34"} stroke={L} strokeWidth={6} />
    {/* tiệm mái tôn gỉ, mặt trước mở */}
    <path d={`M${x0 + 200} ${y} V${y - 330} H${x0 + 560} V${y}`} fill={toi ? (den ? "#3A3020" : "#14161A") : "#3A3632"} stroke={L} strokeWidth={6} />
    <path d={`M${x0 + 170} ${y - 320} L${x0 + 220} ${y - 400} H${x0 + 600} L${x0 + 640} ${y - 300}Z`} fill={toi ? "#4A3A30" : "#A8683E"} stroke={L} strokeWidth={6} />{vach(12).map((_, i) => <path key={i} d={`M${x0 + 190 + i * 38} ${y - 316} L${x0 + 226 + i * 32} ${y - 396}`} stroke={toi ? "#2E241E" : "#7A4A2E"} strokeWidth={5} />)}
    {den && <Quang x={x0 + 380} y={y - 200} r={260} k={0.6} c="#E8F0FF" />}
    {/* lốp treo vách trong, đèn tuýp */}<g opacity={toi && !den ? 0.4 : 1}>{[x0 + 260, x0 + 360, x0 + 460].map((c) => <circle key={c} cx={c} cy={y - 250} r={36} fill="none" stroke="#1A1A1E" strokeWidth={16} />)}<rect x={x0 + 300} y={y - 320} width={140} height={10} fill={den ? "#F8FAFF" : "#C8CCD0"} /></g>
    <BienVaXe x={x0 + 380} y={y - 352} s={0.55} />
    <MayNen x={x0 + 300} y={y - 4} s={0.6} toi={toi} /><ChauNuoc x={x0 + 470} y={y - 2} s={0.6} />
    <ChongLop x={x0 + 620} y={y} n={6} r={50} toi={toi} /><ChongLop x={x0 + 700} y={y + 10} n={3} r={50} toi={toi} />
    {gach && <GachVo x={x0 + 215} y={y - 14} s={0.2} />}
  </g>
);
/** nền khung nhìn sang bên taluy */
export const NenTaluy: React.FC<{ g: Gio; den?: boolean; rem?: number; bep?: boolean; huong?: boolean; trang?: boolean; khai?: boolean }> = ({ g, den, rem, bep, huong, trang, khai }) => {
  const toi = toiG(g);
  return <g>
    <Troi g={g} y={900} mx={880} my={200} />
    <DayNui y={700} g={g} />
    {/* taluy: dốc đất đá cỏ bụi, từ mặt đường lên đỉnh trái */}
    <VachDa d="M-300 1240 L-300 300 Q200 420 460 520 Q700 640 900 900 Q1060 1060 1380 1120 V1240Z" toi={toi} />
    <path d="M-300 300 Q200 420 460 520 Q700 640 900 900 Q1060 1060 1380 1120" stroke={toi ? "#1E2A1E" : "#4E7A34"} strokeWidth={30} fill="none" opacity={0.9} />
    <LoiMon toi={toi} />
    <ThanSauSau x={300} y={620} w={110} h={720} toi={toi} />
    <TanSauSau x={300} y={60} r={460} toi={toi} />
    <BatSanh x={400} y={600} s={0.32} huong={huong} toi={toi} />
    {trang && <Quang x={330} y={560} r={260} k={0.35} c="#C8E0FF" />}
    <Tiem x0={-40} y={1260} toi={toi} den={den} rem={rem} />
    <QuanLa x={880} y={1250} s={0.78} toi={toi} bep={bep} />
    {khai && <Quang x={540} y={1500} r={800} k={0.35} c="#FF5A4A" />}
    <MatDuong y0={1262} toi={toi} vach_={false} />
    <HangCoc a={[1060, 1880]} b={[1180, 1500]} n={3} s0={1.4} s1={1.0} toi={toi} />
  </g>;
};
const Taluy: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Taluy", variant);
  return (
    <g>
      {/* 4 · tiệm vá lốp lưng đèo (máy nén, chậu nước, biển VÁ XE 24/24); Đôn tay đen dầu ngồi không trên ghế nhựa */}
      {has("tiem") && <g><g transform="translate(-60 -600) scale(1.5)"><NenTaluy g="ngay" /></g><g transform="translate(700 1700)"><rect x={-60} y={-90} width={120} height={14} fill="#3A6AB8" stroke={L} strokeWidth={4} /><path d="M-50 -76 L-56 0 M50 -76 L56 0" stroke="#3A6AB8" strokeWidth={10} /></g><Roi who="don" x={700} y={1780} s={1.8} quy e="sad" mieng="neutral" nhin={-3} t={[640, 1650]} p={[760, 1650]} tay="#3A3430" /><Oi k={0.25} /></g>}
      {/* 4c · nhìn rộng: đường đèo phẳng lì vắng xe, tiệm nhỏ, Đôn ngồi một mình */}
      {has("vang") && <g><NenTaluy g="chieu" /><Roi who="don" x={560} y={1290} s={0.72} quy e="sad" mieng="neutral" tay="#3A3430" /><Oi k={0.3} /></g>}
      {/* 8 · hiên tiệm: ông Sử chống gậy ra cửa, cúi nhìn viên gạch chặn cửa */}
      {has("hien") && <g><g transform="translate(-60 -1500) scale(2.3)"><NenTaluy g="chieu" /></g><Roi who="su" x={560} y={1920} s={2.5} e="sad" mat="xuong" mieng="sad" cui={14} dau={4} nhin={-3} t={[430, 1560]} gay="t" /><Oi k={0.3} /></g>}
      {/* 8c · ông Sử quay vào, kéo rèm cửa sổ (nhìn từ ngoài) */}
      {has("rem") && <g><g transform="translate(80 -2120) scale(3.1)"><NenTaluy g="chieu" rem={len(f, 30, 110, 0.15, 0.5)} /></g><Oi k={0.35} /></g>}
      {/* 11 · sáng sớm sương: quán nước lá bà Nhình trên khúc cua, taluy, gốc sau sau đỏ */}
      {has("quan") && <g><NenTaluy g="som" huong /><Suong k={0.6} y={900} /><Oi k={0.2} /></g>}
      {/* 11b · bà Nhình chống gậy leo lối mòn lên taluy */}
      {has("leo") && <g><g transform="translate(-700 -900) scale(1.9)"><NenTaluy g="som" /></g><Roi who="nhinh" x={len(f, 0, 200, 640, 560)} y={len(f, 0, 200, 1380, 1300)} s={1.9} e="neutral" mat="xuong" mieng="neutral" cong={-16} cui={6} t={[500, 1080]} gay="t" flip /><Suong k={0.4} y={900} /><Oi k={0.25} /></g>}
      {/* 12 · hiên quán lá: bà Nhình rót chè cho Đôn, nhìn đôi tay đen dầu của anh */}
      {has("che") && <g><g transform="translate(-1500 -1700) scale(2.6)"><NenTaluy g="ngay" /></g><Roi who="don" x={260} y={2040} s={2.6} quy e="neutral" mieng="neutral" nhin={6} t={[300, 1720]} p={[420, 1720]} tay="#3A3430" /><Roi who="nhinh" x={790} y={2000} s={2.7} e="neutral" mieng="neutral" o={noi} nhin={-7} cong={-10} t={[560, 1620]} p={[860, 1560]} /><g transform="translate(560 1640)"><path d="M-30 0 Q-34 -44 0 -48 Q34 -44 30 0Z" fill="#6A8A9A" stroke={L} strokeWidth={4} /><path d="M-30 -26 q-24 2 -34 20" stroke={L} strokeWidth={6} fill="none" /><path d={`M-64 -6 q-6 ${16 + Math.sin(f / 4) * 2} -4 40`} stroke="#C8A86A" strokeWidth={5} fill="none" /></g><rect x={460} y={1740} width={34} height={28} fill="#F2EEE2" stroke={L} strokeWidth={3} /><Oi k={0.3} /></g>}
      {/* 13c · dưới quán: bà Nhình còng gập, vịn cột nhóm bếp */}
      {has("cong") && <g><g transform="translate(-1700 -1640) scale(2.6)"><NenTaluy g="som" bep /></g><Roi who="nhinh" x={600} y={1940} s={2.6} e="neutral" mat="xuong" mieng="neutral" cong={-28} cui={10} t={[380, 1260]} p={[640, 1640]} flip /><Oi k={0.3} /></g>}
      {/* 14d · đêm trăng: lối mòn lên gốc sau sau, lá động khẽ, không bóng người */}
      {has("loiDem") && <g><g transform="translate(-200 -260) scale(1.3)"><NenTaluy g="dem" trang /></g>{vach(5).map((_, i) => { const t = ((f / 90) + i * 0.2) % 1, k = Math.floor(t * (LOI.length - 1)), u = t * (LOI.length - 1) - k; const a = LOI[k], b = LOI[k + 1]; return <circle key={i} cx={-200 + (a[0] + (b[0] - a[0]) * u) * 1.3 + Math.sin(f / 7 + i) * 6} cy={-260 + (a[1] + (b[1] - a[1]) * u) * 1.3 - 6} r={3} fill="#E8F0FF" opacity={0.45} />; })}<Oi k={0.55} /></g>}
      {/* 17 · khuya: Đôn ngồi bậc tiệm, điện thoại áp tai */}
      {has("goi") && <g><g transform="translate(-200 -1100) scale(2)"><NenTaluy g="dem" den /></g><Roi who="donToi" x={620} y={1900} s={2.4} quy e="sad" mieng="neutral" nhin={-3} t={[540, 1720]} p={[690, 1230]} gp={1} tay="#3A3430" /><g transform="translate(690 1220) rotate(10)"><rect x={-18} y={-34} width={36} height={68} rx={6} fill="#16181E" stroke={L} strokeWidth={3} /></g><Quang x={690} y={1220} r={120} k={0.3} c="#CDE6FF" /><Oi k={0.5} /></g>}
      {/* 21 · đêm khai miếu: Đôn dìu bà Nhình lên lối mòn, bà vẫn chậm, vẫn còng; dưới đường đám đông ngước nhìn */}
      {has("diu") && <g><g transform="translate(-520 -820) scale(1.75)"><NenTaluy g="dem" khai trang /></g>
        <Roi who="nhinh" x={len(f, 0, 220, 640, 560)} y={len(f, 0, 220, 1080, 1000)} s={1.6} e="neutral" mat="xuong" mieng="neutral" cong={-14} cui={6} t={[520, 860]} gay="t" flip />
        <Roi who="don" x={len(f, 0, 220, 760, 680)} y={len(f, 0, 220, 1130, 1050)} s={1.7} e="neutral" mieng="neutral" nhin={-5} t={[len(f, 0, 220, 690, 610), len(f, 0, 220, 880, 800)]} tay="#3A3430" />
        {vach(10).map((_, i) => <Roi key={i} who={KH[i % 8]} x={80 + i * 104} y={1900 + (i % 2) * 30} s={1.5} lung />)}<Oi k={0.5} /></g>}
      {/* 22 · ông Sử chống gậy lết lên lối mòn, thở dốc */}
      {has("suLeo") && <g><g transform="translate(-900 -1200) scale(2.2)"><NenTaluy g="dem" khai trang /></g><Roi who="su" x={len(f, 0, 200, 620, 540)} y={len(f, 0, 200, 1620, 1540)} s={2.3} e="sad" mieng="sad" mat="xuong" cong={-12} cui={6} t={[len(f, 0, 200, 470, 390), 1280]} gay="t" flip tham /><Oi k={0.5} /></g>}
      {/* 27b (gà gáy) · bình minh: gốc sau sau trên taluy, bà Nhình thắp hương; hai bố con đi dọc khúc cua dưới đường; dải tối sau chữ */}
      {has("ga") && <g><NenTaluy g="som" huong /><Roi who="nhinh" x={470} y={630} s={0.5} e="neutral" mieng="neutral" cong={-14} flip /><GachVo x={440} y={598} s={0.08} /><Roi who="don" x={len(f, 0, 300, 560, 480)} y={1560} s={0.9} e="neutral" mat="xuong" mieng="neutral" tay="#3A3430" /><Roi who="su" x={len(f, 0, 300, 760, 680)} y={1550} s={0.85} e="neutral" mat="xuong" mieng="neutral" cong={-10} t={[690, 1420]} gay="t" /><Suong k={0.5} y={1000} /><DaiToi y={1380} h={560} k={0.8} /></g>}
    </g>
  );
};

/* =================== C. DƯỚI GỐC SAU SAU =================== */
/** nền dưới gốc sau sau: thân to bên trái, rễ nổi; bát hương sành giữa rễ; phía phải là mép taluy, dưới là khúc cua và miếu (đêm khai: đèn đỏ, đám đông) */
export const NenGoc: React.FC<{ g: Gio; khai?: boolean; dinh?: number; huong?: boolean; nhat?: number }> = ({ g, khai, dinh = 0, huong, nhat }) => {
  const toi = toiG(g), f = useCurrentFrame();
  return <g>
    <Troi g={g} y={1000} mx={880} my={240} />
    <DayNui y={900} g={g} />
    {/* dưới vực: khúc cua, miếu nhỏ, đèn */}
    <g transform="translate(560 1000) scale(0.38)"><path d="M-800 300 Q400 200 1600 320 V700 H-800Z" fill={toi ? "#1A1C24" : "#5A5C62"} /><Mieu x={700} y={260} s={1} khai={khai} den={toi} />{khai && vach(14).map((_, i) => <Roi key={i} who={KH[i % 8]} x={300 + i * 60} y={560 + (i % 2) * 30} s={0.8} lung />)}</g>
    {khai && <Quang x={820} y={1000} r={420} k={0.5} c="#FF5A4A" />}
    {/* mặt đất taluy, cỏ, lá rụng */}
    <path d="M-300 1080 Q400 1040 760 1120 Q920 1180 1380 1180 V2300 H-300Z" fill={toi ? "#22261E" : "#6A6A46"} stroke={L} strokeWidth={6} />
    {vach(40).map((_, i) => <path key={i} transform={`translate(${r01(i, 51) * 1200 - 60} ${1160 + r01(i, 52) * 760}) rotate(${r01(i, 53) * 90}) scale(${0.5 + r01(i, 54) * 0.4})`} d="M0 -40 L9 -14 L36 -16 L14 2 L24 30 L0 14 L-24 30 L-14 2 L-36 -16 L-9 -14Z" fill={toi ? "#4A2424" : ["#B8442A", "#D8742E", "#9A3226"][i % 3]} opacity={0.8} />)}
    <ThanSauSau x={180} y={1320} w={360} h={1500} toi={toi} />
    <TanSauSau x={300} y={-80} r={560} toi={toi} />
    <BatSanh x={560} y={1360} s={0.9} dinh={dinh} huong={huong} toi={toi} nhat={nhat} />
    {g === "dem" && <Quang x={560} y={1250} r={300} k={0.25 + 0.05 * Math.sin(f / 9)} c="#C8E0FF" />}
  </g>;
};
const Goc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Goc", variant), cum = useCum("Goc", variant);
  return (
    <g>
      {/* 1 / bìa · đêm khai miếu: bà Nhình ngồi trên rễ cây, đặt chiếc lá đầy đinh vào hai bàn tay đen dầu của Đôn đang quỳ; dưới đường miếu đỏ, đám đông */}
      {(has("bia") || has("dat")) && <g transform={has("bia") ? "translate(0 -330)" : undefined}><NenGoc g="dem" khai dinh={has("bia") ? 0 : 0} />
        <Roi who="nhinh" x={330} y={1700} s={2.2} quy e="neutral" mat="sang" mieng="neutral" o={has("bia") ? 0 : noi} nhin={6} cong={8} t={[420, 1460]} p={[560, 1440]} />
        <Roi who="don" x={790} y={1800} s={2.4} quy e="sad" mieng="sad" mat="xuong" nhin={-6} cui={8} t={[590, 1470]} p={[650, 1480]} tay="#3A3430" />
        <LaDinh x={600} y={1446} s={0.62} r={-4} />
        <Roi who="nhinh" x={330} y={1700} s={2.2} quy chiTay cong={8} t={[420, 1460]} p={[560, 1440]} />
        <Oi k={0.5} /></g>}
      {/* 11c · sáng: bà Nhình cắm ba nén hương vào bát sành sứt miệng dưới gốc */}
      {has("thap") && <g><g transform="translate(-400 -700) scale(1.5)"><NenGoc g="som" huong /></g><Roi who="nhinh" x={820} y={1960} s={2.4} e="neutral" mieng="neutral" mat="xuong" nhin={-6} cong={-14} cui={4} t={[560, 1500]} p={[900, 1640]} gay="p" /><Suong k={0.4} y={1000} /><Oi k={0.25} /></g>}
      {/* 13b · ĐIỀM 1: trong bát hương, mấy chục cái đinh cắm đứng giữa tro, đầu nhọn chĩa lên như chân hương; đầu gối Đôn ló ở mép */}
      {has("dinh") && <g><g transform={`translate(${-1450 - f * 0.4} ${-3300 - f * 0.6}) scale(${3.4 + f * 0.0012})`}><NenGoc g="som" dinh={44} /></g><Roi who="don" x={1000} y={2500} s={3.6} quy lung tay="#3A3430" /><Oi k={0.3} /></g>}
      {/* 21b · bà ngồi xuống rễ cây, nhặt từng cái đinh ra khỏi bát, xếp lên chiếc lá */}
      {has("xep") && (() => { const k = Math.min(1, f / 200); return <g><g transform="translate(-300 -420) scale(1.35)"><NenGoc g="dem" khai dinh={44} nhat={k} /></g>
        <Roi who="nhinh" x={420} y={1960} s={2.4} quy e="neutral" mat="xuong" mieng="neutral" cong={10} cui={6} t={[520, 1660]} p={[720 + Math.sin(f / 5) * 20, 1520]} />
        <LaDinh x={520} y={1700} s={0.6} n={Math.round(26 * k)} /><Roi who="don" x={960} y={2000} s={2.4} quy e="sad" mieng="neutral" nhin={-6} tay="#3A3430" /><Oi k={0.5} /></g>; })()}
      {/* 21c · cận bà Nhình lúc Cô về: mắt sáng, nói chậm, khăn xanh vấn lại */}
      {has("can") && <g><g transform="translate(-200 -500) scale(1.5)"><NenGoc g="dem" khai dinh={0} /></g><Roi who="nhinh" x={560} y={2500} s={4.6} e="neutral" mat="sang" mieng="neutral" o={noi} nhin={3} /><Oi k={0.5} /></g>}
      {/* 22b · ông Sử quỳ trước bát hương; bà Nhình đặt tay phải lên bàn tay chai sạn của ông */}
      {has("tay") && <g><g transform="translate(-300 -420) scale(1.35)"><NenGoc g="dem" khai /></g>
        <Roi who="su" x={760} y={1960} s={2.4} quy e="sad" mat="khoc" mieng="sad" nhin={-6} cui={8} t={[560, 1610]} p={[820, 1680]} />
        <Roi who="nhinh" x={300} y={1940} s={2.4} quy e="neutral" mat="sang" mieng="neutral" nhin={6} cong={10} p={[568, 1596]} gp={1} />
        <Oi k={0.5} /></g>}
      {/* 22c · cận bà (Cô) nói nhẹ hẳn, ông Sử cúi đầu bên phải */}
      {has("nho") && <g><g transform="translate(-300 -600) scale(1.6)"><NenGoc g="dem" khai /></g><Roi who="su" x={930} y={2060} s={3.0} quy e="sad" mat="khoc" mieng="sad" nhin={-6} cui={12} /><Roi who="nhinh" x={380} y={2240} s={4.0} quy e="neutral" mat="sang" mieng="neutral" o={noi} nhin={5} /><Oi k={0.5} /></g>}
      {/* 22d · bà khuỵu xuống, Đôn đỡ; Cô thăng (ánh mắt thường lại, khăn lệch) */}
      {has("khuyu") && (() => { const a = cum[1]?.from ?? 50, t = Math.min(1, Math.max(0, (f - 10) / 30)); return <g><g transform="translate(-300 -420) scale(1.35)"><NenGoc g="dem" khai /></g>
        <Roi who="don" x={660} y={1980} s={2.4} quy e="surprised" mat="to" mieng="neutral" nhin={-6} t={[520, 1660]} p={[640, 1580]} tay="#3A3430" />
        <Roi who="nhinh" x={440} y={1980} s={2.3} quy e="sad" mat={f > a ? "nham" : "mo"} mieng="neutral" ng={-t * 22} cong={10} cui={t * 14} />
        <Roi who="su" x={940} y={1980} s={2.2} quy e="sad" mieng="sad" nhin={-6} /><Oi k={0.5} /></g>; })()}
      {/* 23 · bố ngồi bệt xuống rễ cây, chống gậy, bắt đầu kể */}
      {has("ke") && <g><g transform="translate(-300 -420) scale(1.35)"><NenGoc g="dem" khai /></g><Roi who="su" x={560} y={1900} s={2.6} ngoi e="sad" mat="xuong" mieng="sad" o={noi} cui={8} t={[420, 1600]} p={[700, 1640]} gay="t" /><Roi who="don" x={940} y={1960} s={2.3} quy e="sad" mieng="neutral" nhin={-6} tay="#3A3430" /><Roi who="nhinh" x={170} y={1940} s={2.1} quy e="neutral" mieng="neutral" nhin={6} cong={10} /><Oi k={0.5} /></g>}
    </g>
  );
};

export const DEO_BG: Record<string, BgTap> = {
  khucCuaMieu: {
    label: "Đèo miền núi, đứng phía tiệm nhìn sang BÊN VỰC: mặt đường nhựa, hàng cọc tiêu trắng đỏ, bãi bằng sát vực (cỏ lau → miếu nhỏ sơn đỏ chói mới dựng), vách đá bên trái, núi xa nhiều lớp sương; người vẽ sẵn (đứng đường y≈1700–1800)",
    outdoor: true,
    variants: { xeNgay: "ban ngày, xe tải xẹp bánh trước miếu", loi: "cận thầy cười nói, bãi cỏ lau sau lưng", nenMieu: "chập tối, đẩy sát nền miếu", chi: "thầy chỉ bãi cỏ lau", bai: "bãi cỏ lau phẳng", dao: "đào móng gặp gạch vồ", hat: "hất gạch xuống vực, người cúi nhặt một viên", suNhin: "ông cụ quay lưng nhìn miếu lên mái", rot: "đêm sương, xe tải đèn khẩn cấp, rót chén nước", ha: "cận người hạ giọng, miếu đỏ sau lưng", doan: "chiều, xe khách đoàn đi lễ, bà Mến đứng lại", men: "cận bà Mến nhìn sang bát hương miếu", rai: "đêm rải đinh", trong: "đường trống, đinh lấp lánh tắt dần", pha: "đèn pha quét qua đường trống", gapDoi: "thầy dúi hai túi đinh", xeMay: "mưa phùn, xe máy hai mẹ con", no: "nổ lốp, xe đổ sát cọc tiêu", sang: "đêm, sang gặp thầy ở cửa miếu", du: "cận thầy hạ giọng ở cửa miếu đêm", khai: "rằm khai miếu, đèn cờ, đám đông", giu: "giữ người định chạy, túi đinh ở giỏ xe", bienBan: "công an lập biên bản, mái miếu hạ", nhat: "sáng sương hai bố con đi nhặt, nền miếu trống", moi: "chập tối vắng (cảnh lời mời)", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Mieu_ variant={v} />,
  },
  khucCuaTaluy: {
    label: "Đèo miền núi, đứng phía vực nhìn sang BÊN TALUY: tiệm vá lốp mái tôn (biển VÁ XE 24/24, máy nén, chồng lốp, gạch chặn cửa), nhà nhỏ có cửa sổ rèm, quán nước lá, taluy dốc có lối mòn lên gốc sau sau lá đỏ, bát hương sành; người vẽ sẵn",
    outdoor: true,
    variants: { tiem: "tiệm, người ngồi không", vang: "nhìn rộng đường vắng", hien: "ông cụ chống gậy nhìn viên gạch", rem: "kéo rèm cửa sổ", quan: "sáng sương, quán lá", leo: "bà cụ chống gậy leo lối mòn", che: "hiên quán rót chè", cong: "bà cụ còng vịn cột nhóm bếp", loiDem: "đêm trăng, lối mòn không người", goi: "khuya, ngồi bậc tiệm gọi điện", diu: "đêm khai miếu, dìu bà cụ lên lối mòn", suLeo: "ông cụ chống gậy leo lên", ga: "bình minh (gà gáy), dải tối sau chữ", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Taluy variant={v} />,
  },
  khucCuaGoc: {
    label: "Dưới gốc sau sau già trên taluy: thân xám to, rễ nổi, lá sao đỏ cam rụng, bát hương sành nâu sứt miệng; nhìn xuống khúc cua có miếu đỏ (đêm khai: đèn, đám đông); người vẽ sẵn",
    outdoor: true,
    variants: { bia: "bìa: bà cụ đặt lá đầy đinh vào tay người quỳ", dat: "như bìa, bà cụ nói", thap: "sáng, cắm ba nén hương", dinh: "điềm: đinh cắm đứng trong bát hương như chân hương", xep: "nhặt đinh xếp lên lá", can: "cận bà cụ lúc Cô về", tay: "đặt tay lên tay ông cụ quỳ", nho: "cận bà cụ nói, ông cụ cúi", khuyu: "bà khuỵu, người đỡ", ke: "ông cụ ngồi bệt kể", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Goc variant={v} />,
  },
};
export { Nen, CocTieu, MuHong };
