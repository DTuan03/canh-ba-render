import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanChau, BongDen, BuongChuoi, GanhChuoi, Chieu, Chu, DieuCay, DoiRung, KhanTrum, MamBong, Nen, NHU, Oi, QuaChuoi, Quang, QuatXanh, r01, SoGach, Troi, TruCong, useHas, XANH, XANH_D } from "./LeCongChung";
import { DanNguyet } from "./KhucCuaChung";
import { KH, L, len, Roi, useCum, useNoi, vach } from "./LeCongNguoi";

/* TRONG ĐỀN đêm rằm (gian Chầu), hiên gian bên, nhà trọ dưới bản, và hai hình nhớ lại (ba mươi năm trước, màu cũ).
 * Gian Chầu nhỏ, mộc: bệ xây ốp gạch men đỏ, khám gỗ rèm xanh lá (không tượng rõ mặt), đôi nến xanh, cờ đuôi nheo xanh, chiếu hoa.
 * Hai góc: leCongDien (nhìn vào ban, người hầu ngồi quay mặt ra cửa = về phía máy) · biến thể "cua…" (nhìn từ trong ra cửa: ngoài sân tối là cổng, bóng đèn, bà cụ ngồi cạnh buồng chuối). */

/* =================== GIAN CHẦU, NHÌN VÀO BAN =================== */
const NenBan: React.FC<{ mam?: boolean; chuoi?: boolean }> = ({ mam = true, chuoi }) => {
  const f = useCurrentFrame();
  return <g>
    <Nen c={["#1A1410", "#2A1E16", "#1E1610"]} y={1200} />
    {/* vách gỗ, hai cột, cửa võng xanh */}
    <rect x={-300} y={-300} width={1680} height={1500} fill="#3A2818" />{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 130} -300 V1200`} stroke="#2A1C10" strokeWidth={5} />)}
    {[90, 990].map((c) => <rect key={c} x={c - 40} y={-300} width={80} height={1500} fill="#6A2A1E" stroke={L} strokeWidth={7} />)}
    <path d="M130 240 Q540 120 950 240 L950 300 Q540 190 130 300Z" fill={XANH_D} stroke={L} strokeWidth={6} /><path d="M130 296 Q540 186 950 296" stroke={NHU} strokeWidth={6} fill="none" />
    {/* đèn lồng đỏ hai bên */}{[230, 850].map((c, i) => <g key={c} transform={`translate(${c} ${380 + Math.sin(f / 30 + i) * 4})`}><path d="M0 -80 V-40" stroke={L} strokeWidth={3} /><Quang x={0} y={0} r={160} k={0.5} c="#FF7040" /><ellipse rx={44} ry={56} fill="#D8301E" stroke={L} strokeWidth={4} /><path d="M-40 0 H40 M-30 -36 H30 M-30 36 H30" stroke="#F2C23C" strokeWidth={3} /><path d="M0 56 V90" stroke="#F2C23C" strokeWidth={5} /></g>)}
    <BanChau x={540} y={1060} s={0.82} />
    {/* quạt cây, chuông, khay trầu cau bên bệ */}
    <g transform="translate(1010 1160)"><path d="M0 0 V-300" stroke={L} strokeWidth={10} /><circle cy={-340} r={60} fill="#C8D2D8" stroke={L} strokeWidth={5} /><circle cy={-340} r={14} fill="#5A6A74" /><path d="M-60 0 H60" stroke={L} strokeWidth={12} /></g>
    <g transform="translate(120 1080)"><path d="M-40 0 Q-44 -60 0 -64 Q44 -60 40 0Z" fill="#C8923A" stroke={L} strokeWidth={4} /><path d="M-44 0 H44" stroke={L} strokeWidth={6} /></g>
    {/* sàn gạch, chiếu hoa */}
    <path d="M-300 1060 H1380 V2300 H-300Z" fill="#5A3A28" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1100 + i * 130} H1380`} stroke="#4A2E1E" strokeWidth={4} />)}
    <Chieu q={[[120, 1120], [960, 1120], [1240, 2000], [-160, 2000]]} n={16} v="#2E7A4A" c="#D8B878" />
    {mam && <MamBong x={540} y={1330} s={0.95} cao={1.15} i={1} />}
    {chuoi && <BuongChuoi x={760} y={1260} s={0.5} r={100} gay={5} />}
  </g>;
};
/** khách dự canh hầu ngồi quay lưng ở mép dưới khung (đè lên người khác) · quay: ngoảnh đầu sang phải (nhìn Mừng ở cửa) */
const KhachLung: React.FC<{ y?: number; quay?: number; s?: number }> = ({ y = 2120, quay = 0, s = 2.3 }) => <g>{[60, 330, 600, 870, 1120].map((x, i) => <Roi key={i} who={KH[(i + 3) % 8]} x={x} y={y + (i % 2) * 30} s={s} quy lung dau={quay * (i % 2 ? 10 : 14)} />)}</g>;
/** cung văn ngồi mép chiếu ôm đàn nguyệt, tay gảy */
const CungVan: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => { const go = Math.max(0, Math.sin(useCurrentFrame() / 4)) * 14; return <g><Roi who="cv" x={x} y={y} s={s} quy e="neutral" mieng="neutral" nhin={5} mat="xuong" t={[x - 40 * s, y - 130 * s]} p={[x + 50 * s + go * s / 2, y - 120 * s]} /><DanNguyet x={x + 10 * s} y={y - 110 * s} s={0.42 * s} r={-50} /><Roi who="cv" x={x} y={y} s={s} quy chiTay t={[x - 40 * s, y - 130 * s]} p={[x + 50 * s + go * s / 2, y - 120 * s]} /></g>; };
/** giá Chầu ngồi (quỳ) trên chiếu, mặt hướng về máy, tay phải cầm quạt. o: miệng · quat: góc quạt (khép) hoặc xòe · tay: điểm tay phải */
const Chau: React.FC<{ x: number; y: number; s: number; o?: number; xoe?: number; tay?: [number, number]; rq?: number; mat?: "mo" | "xuong"; nhin?: number }> = ({ x, y, s, o = 0, xoe = 0, tay, rq = 20, mat = "mo", nhin = 0 }) => {
  const p: [number, number] = tay ?? [x + 70 * s, y - 120 * s];
  return <g><Roi who="xinhChau" x={x} y={y} s={s} quy e="neutral" mieng="neutral" mat={mat} o={o} nhin={nhin} khongP /><QuatXanh x={p[0]} y={p[1]} s={0.32 * s} xoe={xoe} r={rq} /><Roi who="xinhChau" x={x} y={y} s={s} quy chiTay khongT p={p} dai={46} /></g>;
};
const HauDang: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g><Roi who="hd1" x={x - 230 * s / 1.6} y={y + 20} s={s * 0.86} quy e="neutral" mieng="neutral" mat="xuong" nhin={5} /><Roi who="hd2" x={x + 230 * s / 1.6} y={y + 20} s={s * 0.86} quy e="neutral" mieng="neutral" mat="xuong" nhin={-5} /></g>;

/* =================== GIAN CHẦU, NHÌN RA CỬA =================== */
const NenCua: React.FC<{ chuoi?: boolean; ba?: boolean }> = ({ chuoi = true, ba = true }) => {
  const f = useCurrentFrame();
  return <g>
    <Nen c={["#1A1410", "#2A1E16"]} y={1300} />
    <rect x={-300} y={-300} width={1680} height={1600} fill="#3A2818" />{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 130} -300 V1300`} stroke="#2A1C10" strokeWidth={5} />)}
    {/* khung cửa gỗ mở: ngoài là sân tối, cổng, bóng đèn */}
    <g><rect x={250} y={300} width={580} height={960} fill="#0C1020" />
      <Troi g="dem" y={760} mx={700} my={420} />
      <g transform="translate(250 300)"><rect x={0} y={0} width={580} height={960} fill="#10142A" opacity={0.6} /></g>
      <g transform="translate(0 0)"><path d="M250 840 Q540 800 830 840 V1260 H250Z" fill="#20222A" /><DoiRung y={860} g="dem" suong={0.2} /><path d="M250 860 H830 V1260 H250Z" fill="#26282E" />
        <TruCong x={360} y={1000} h={260} w={40} toi den /><TruCong x={720} y={1000} h={260} w={40} toi den />
        {chuoi && <BuongChuoi x={750} y={1004} s={0.16} r={172} gay={5} toi />}
        {ba && <Roi who="thoang" x={800} y={1010} s={0.5} ngoi e="sad" mieng="sad" mat="xuong" cong={6} />}</g>
      <rect x={-300} y={-300} width={550} height={1600} fill="#3A2818" /><rect x={240} y={-300} width={600} height={590} fill="#3A2818" /><rect x={830} y={-300} width={600} height={1600} fill="#3A2818" />{vach(5).map((_, i) => <path key={i} d={`M${-300 + i * 130} -300 V1300`} stroke="#2A1C10" strokeWidth={5} />)}
      <rect x={230} y={280} width={620} height={990} fill="none" stroke="#5A2A1A" strokeWidth={40} /><rect x={230} y={280} width={620} height={990} fill="none" stroke={L} strokeWidth={6} />
      {/* cánh cửa mở hé hai bên */}<path d="M250 300 L150 330 V1240 L250 1260Z" fill="#5A2E1A" stroke={L} strokeWidth={6} /><path d="M830 300 L930 330 V1240 L830 1260Z" fill="#5A2E1A" stroke={L} strokeWidth={6} /></g>
    {/* nến xanh trên bệ sau lưng (ánh hắt) */}<Quang x={540} y={1500} r={700} k={0.35} c="#FFB060" />
    <path d="M-300 1260 H1380 V2300 H-300Z" fill="#5A3A28" /><Chieu q={[[80, 1300], [1000, 1300], [1300, 2100], [-220, 2100]]} n={16} v="#2E7A4A" c="#D8B878" />
    <rect x={-300} y={-300} width={1680} height={2600} fill="#FF9A40" opacity={0.04 + 0.02 * Math.sin(f / 9)} />
  </g>;
};

const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Dien", variant), cum = useCum("Dien", variant);
  return (
    <g>
      {/* 1 · bìa: nhìn từ sau lưng thanh đồng áo xanh khăn xanh, quạt khép đặt lên mép mâm giấy bóng đẩy ra; ngoài cửa là cổng tối, buồng chuối */}
      {(has("dau") || has("bia")) && (() => { const d = has("bia") ? 0 : len(f, 10, 60, 0, 40); return <g transform={has("bia") ? "translate(0 -360)" : undefined}><NenCua />
        <MamBong x={780 + d} y={1560} s={1.0} cao={1.15} i={3} />
        <Roi who="xinhChau" x={470} y={1960} s={2.7} quy lung khongP /><Roi who="xinhChau" x={470} y={1960} s={2.7} quy chiTay khongT p={[690 + d, 1420]} dai={52} /><QuatXanh x={690 + d} y={1420} s={0.7} xoe={0} r={70} />
        <Oi k={0.5} /></g>; })()}
      {/* 2d · đêm Chầu về: giá Chầu ngồi, mắt nhìn ra cửa, mâm giấy bóng đặt lệch một bên không nhìn đến */}
      {has("tom") && <g><NenBan mam={false} /><MamBong x={200} y={1380} s={0.9} cao={1.1} i={2} /><Chau x={600} y={1640} s={2.0} rq={10} /><CungVan x={120} y={1900} s={1.8} /><Oi k={0.5} /></g>}
      {/* 21 · canh hầu mở lúc trăng lên: mâm năm triệu giữa chiếu, cung văn ôm đàn, chị Xinh trùm khăn đỏ, hầu dâng hai bên; anh Mừng đứng mép phải sát cửa */}
      {has("chieu") && <g><NenBan /><HauDang x={540} y={1250} s={1.3} /><Roi who="xinhTrum" x={540} y={1240} s={1.3} quy e="neutral" mieng="neutral" t={[480, 1080]} p={[600, 1080]} /><KhanTrum x={540} y={1240 - 290 * 1.3} s={1.3} /><MamBong x={540} y={1500} s={0.9} cao={1.1} i={4} /><CungVan x={150} y={1640} s={1.7} /><Roi who="mungToi" x={990} y={1700} s={1.9} e="sad" mieng="sad" nhin={7} dau={6} /><KhachLung /><Oi k={0.5} /></g>}
      {/* 21b · nhìn từ trong ra: anh Mừng đứng sát cửa (quay lưng) nhìn ra cổng tối, nơi mẹ ngồi cạnh buồng chuối */}
      {has("cua") && <g><NenCua /><Roi who="mungToi" x={300} y={1800} s={2.4} lung dau={4} /><Oi k={0.5} /></g>}
      {/* 22 · tiếng đàn chuyển bản văn: cận tay cung văn gảy đàn nguyệt, chị Xinh trùm khăn đỏ phía sau */}
      {has("dan") && <g><g transform="translate(-200 -500) scale(1.5)"><NenBan mam={false} /><Roi who="xinhTrum" x={600} y={1300} s={1.3} quy e="neutral" mieng="neutral" t={[540, 1140]} p={[660, 1140]} /><KhanTrum x={600} y={1300 - 290 * 1.3} s={1.3} /></g><CungVan x={380} y={2300} s={3.6} /><Oi k={0.5} /></g>}
      {/* 22b · khăn mở: chị Xinh áo xanh, khăn xanh, đai bản to, tay quạt, ngồi im nhìn ra cửa; bà Mến chắp tay bên chiếu */}
      {has("khai") && <g><NenBan /><HauDang x={540} y={1620} s={1.9} /><Chau x={540} y={1600} s={1.9} xoe={len(f, 20, 60, 0, 1)} rq={len(f, 20, 60, 10, -10)} /><MamBong x={540} y={1780} s={0.7} cao={0.9} i={4} /><Roi who="baMen" x={940} y={1980} s={2.1} quy e="neutral" mieng="neutral" nhin={-6} t={[905, 1720]} p={[955, 1720]} /><Oi k={0.5} /></g>}
      {/* 22c · cận bà Mến chắp tay nhìn chị Xinh */}
      {has("men") && <g><g transform="translate(-200 -400) scale(1.4)"><NenBan mam={false} /><Chau x={540} y={1600} s={1.9} xoe={1} rq={-10} /></g><Roi who="baMen" x={820} y={2150} s={3.8} quy e="neutral" mieng="neutral" nhin={-6} t={[785, 1690]} p={[845, 1690]} /><Oi k={0.5} /></g>}
      {/* 23 · hầu dâng bưng mâm năm triệu lên; Chầu khép quạt, đặt lên mép mâm, đẩy nhẹ ra */}
      {has("day") && (() => { const a = cum[1]?.from ?? 70, k = len(f, a - 10, a + 15, 0, 1), d = len(f, a + 15, a + 45, 0, 70); return <g><g transform="translate(-150 -200) scale(1.25)"><NenBan mam={false} /></g>
        <Chau x={380} y={1660} s={2.2} xoe={1 - k} rq={len(f, a - 10, a + 15, -10, 80)} tay={[530 + d * 0.6, 1440 + k * 40]} mat="xuong" nhin={5} />
        <MamBong x={700 + d} y={1620} s={1.05} cao={1.15} i={2} /><Roi who="hd1" x={940 + d * 0.4} y={1900} s={2.0} quy e="neutral" mieng="neutral" mat="xuong" nhin={-6} t={[820, 1620]} /><Oi k={0.5} /></g>; })()}
      {/* 23b · cận giá Chầu nói, chậm, không giận; quạt khép trong tay */}
      {has("chau") && <g><g transform="translate(-400 -700) scale(1.7)"><NenBan mam={false} /></g><Chau x={540} y={2200} s={4.1} o={noi} rq={25} tay={[790, 1700]} nhin={0} /><Oi k={0.5} /></g>}
      {/* 24 · cả gian lặng: Chầu ngồi nhìn thẳng ra cửa; bà Đượm đứng mép phải, mặt tái */}
      {has("lang") && <g><NenBan mam={false} /><MamBong x={250} y={1450} s={0.85} cao={1.1} i={2} /><HauDang x={560} y={1520} s={1.6} /><Chau x={560} y={1500} s={1.6} rq={20} /><CungVan x={130} y={1780} s={1.7} /><Roi who="duom" x={1000} y={1720} s={2.0} e="surprised" mieng="sad" tham nhin={-5} /><KhachLung /><Oi k={0.5} /></g>}
      {/* 24b · cả gian quay lại nhìn anh Mừng (đứng mép phải, sát cửa) */}
      {has("quay") && <g><g transform="translate(-100 -200) scale(1.2)"><NenBan mam={false} /><Chau x={480} y={1500} s={1.6} rq={20} nhin={6} /></g><Roi who="mungToi" x={960} y={1760} s={2.3} e="surprised" mat="to" mieng="sad" nhin={-5} /><KhachLung quay={1} /><Oi k={0.5} /></g>}
      {/* 26 · Chầu bẻ nải đầu đặt vào tay bà cụ (quỳ trước chiếu); buồng chuối có mấy quả gãy nằm trên chiếu */}
      {has("loc") && <g><g transform="translate(-150 -200) scale(1.25)"><NenBan mam={false} /></g><BuongChuoi x={300} y={1720} s={0.6} r={95} gay={5} mat1 /><Roi who="xinhChau" x={420} y={1680} s={2.2} quy e="neutral" mieng="neutral" mat="xuong" nhin={5} p={[700, 1560]} t={[360, 1560]} /><g transform="translate(700 1560)">{vach(5).map((_, i) => <QuaChuoi key={i} x={0} y={i * 6} s={1.2} r={-80 + i * 22} />)}</g>
        <Roi who="thoang" x={840} y={1900} s={2.1} quy e="sad" mieng="sad" nhin={-6} cong={-14} t={[720, 1590]} p={[770, 1600]} /><Oi k={0.5} /></g>}
      {/* 26b · Chầu bẻ từng quả phát lộc khắp chiếu; mâm năm triệu nằm nguyên một bên, giấy bóng chưa bóc */}
      {has("phat") && (() => { const n = 6; return <g><NenBan mam={false} chuoi /><MamBong x={210} y={1420} s={0.85} cao={1.1} i={5} /><Chau x={560} y={1560} s={1.7} rq={20} tay={[700, 1300]} />{vach(n).map((_, i) => { const t = ((f + i * 25) % 70) / 70; return <QuaChuoi key={i} x={720 + t * (160 + i * 70)} y={1320 + t * 620 - Math.sin(t * 3.1) * 160} s={1.3} r={t * 360} />; })}<KhachLung y={2140} /><Oi k={0.5} /></g>; })()}
      {/* 27 · Chầu đã thăng; anh Mừng quỳ giữa chiếu, rút cuốn sổ con */}
      {has("so") && <g><NenBan mam={false} /><MamBong x={220} y={1420} s={0.85} cao={1.1} i={2} /><Roi who="xinhChau" x={840} y={1500} s={1.5} quy e="sad" mieng="neutral" mat="xuong" them={{ tap: "leCongAoChau" }} /><Roi who="mungToi" x={540} y={1840} s={2.3} quy e="sad" mieng="sad" mat="xuong" t={[480, 1500]} p={[600, 1490]} /><g transform="translate(540 1490)"><SoGach x={0} y={0} s={0.26} mo={false} r={len(f, 0, 40, -30, 0)} /></g><KhachLung y={2200} /><Oi k={0.5} /></g>}
      {/* 27b · cận anh Mừng quỳ nói, khàn; sổ mở trong tay */}
      {has("mung") && <g><g transform="translate(-400 -700) scale(1.7)"><NenBan mam={false} /></g><Roi who="mungToi" x={540} y={2250} s={4.0} quy e="sad" mieng="sad" mat="xuong" o={noi} t={[420, 1640]} p={[660, 1640]} /><SoGach x={540} y={1640} s={0.55} n={150} /><Oi k={0.5} /></g>}
      {/* 28 · bà Đượm ở cửa chỉ tay về phía anh Mừng (cười gượng rồi gắt) */}
      {has("duom") && <g><g transform="translate(-150 -200) scale(1.25)"><NenBan mam={false} /></g><Roi who="mungToi" x={220} y={1900} s={2.2} quy e="sad" mieng="sad" mat="xuong" nhin={5} /><Roi who="duom" x={780} y={2100} s={3.0} e="angry" mieng="sad" o={noi} nhin={-6} t={[480, 1230]} gt={-1} /><Oi k={0.5} /></g>}
      {/* 28b · bà Mến chống gậy đứng dậy nói, chậm */}
      {has("menDung") && <g><NenBan mam={false} /><MamBong x={240} y={1420} s={0.8} cao={1.1} i={2} /><Roi who="mungToi" x={420} y={1800} s={2.0} quy e="sad" mieng="sad" mat="xuong" nhin={4} /><Roi who="duom" x={1000} y={1800} s={2.0} e="sad" mieng="sad" nhin={-5} tham /><Roi who="baMen" x={720} y={1820} s={2.3} e="determined" mieng="neutral" o={noi} nhin={2} p={[820, 1500]} gay="p" /><KhachLung y={2240} /><Oi k={0.5} /></g>}
      {/* 28c · cận bà Mến nói tiếp */}
      {has("menCan") && <g><g transform="translate(-400 -700) scale(1.7)"><NenBan mam={false} /></g><Roi who="baMen" x={560} y={2380} s={4.1} e="determined" mieng="neutral" o={noi} nhin={-2} /><Oi k={0.5} /></g>}
    </g>
  );
};

/* =================== HIÊN GIAN BÊN (chiều) =================== */
const NenHien: React.FC = () => <g>
  <Troi g="chieu" y={1000} mx={880} my={300} />
  <DoiRung y={1100} g="chieu" suong={0.3} />
  {/* mái hiên, cột, tường vàng gian bên */}
  <rect x={-300} y={-300} width={600} height={1700} fill="#C8A85A" stroke={L} strokeWidth={6} /><rect x={-200} y={420} width={300} height={500} fill="#5A3A22" stroke={L} strokeWidth={6} />
  <path d="M-300 200 L1380 60 V180 L-300 320Z" fill="#B8301E" stroke={L} strokeWidth={8} />{vach(12).map((_, i) => <path key={i} d={`M${-280 + i * 140} ${300 - i * 12} l20 -110`} stroke="#8A2416" strokeWidth={5} />)}
  {[380, 1000].map((c) => <rect key={c} x={c - 34} y={260} width={68} height={1180} fill="#A8301E" stroke={L} strokeWidth={6} />)}
  {/* hiên gạch, bậc */}
  <path d="M-300 1400 H1380 V2300 H-300Z" fill="#9A8A74" /><path d="M-300 1400 H1380" stroke={L} strokeWidth={6} />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 170} 1400 L${-400 + i * 200} 2300`} stroke="#7A6A56" strokeWidth={3} />)}
  {/* chổi, ấm tích, chõng tre */}
  <path d="M1080 1400 L1160 900" stroke={L} strokeWidth={10} /><path d="M1050 1400 Q1080 1300 1120 1400Z" fill="#C8A86A" stroke={L} strokeWidth={4} />
  <g transform="translate(160 1360)"><path d="M-30 0 Q-40 -60 0 -64 Q40 -60 30 0Z" fill="#6A8A9A" stroke={L} strokeWidth={4} /><path d="M30 -40 q16 -6 18 -22" stroke={L} strokeWidth={5} fill="none" /></g>
</g>;
const Hien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), noi = useNoi("Hien", variant);
  return (
    <g>
      {/* 15 · chiều: anh Mừng ngồi hiên rít điếu cày, cuốn sổ con trên đùi; bà Mến ngồi xuống cạnh */}
      {has("hoi") && <g><NenHien /><Roi who="mung" x={640} y={1720} s={2.2} ngoi e="neutral" mieng="neutral" mat="xuong" nhin={4} t={[500, 1490]} p={[720, 1510]} /><DieuCay x={470} y={1500} s={0.75} r={-4} khoi /><g transform="translate(730 1510) rotate(-10)"><SoGach x={0} y={0} s={0.22} mo={false} /></g><Roi who="baMen" x={300} y={1740} s={2.2} ngoi e="neutral" mieng="neutral" nhin={6} /><Oi k={0.3} /></g>}
      {/* 15b · cận anh Mừng không quay sang, nói */}
      {has("mung") && <g><g transform="translate(-300 -500) scale(1.5)"><NenHien /></g><Roi who="mung" x={600} y={2150} s={3.8} ngoi e="neutral" mieng="neutral" mat="xuong" o={noi} nhin={6} dau={6} t={[400, 1810]} /><DieuCay x={370} y={1810} s={1.2} r={-6} /><Oi k={0.35} /></g>}
    </g>
  );
};

/* =================== NHÀ TRỌ DƯỚI BẢN =================== */
const Tro: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 15c · nhà trọ gỗ dưới bản: chị Xinh ngồi chiếu là bộ áo xanh cho canh hầu tối, khăn xanh gấp bên cạnh */}
      {has("la") && <g>
        <Nen c={["#6A4A2E", "#7A5634"]} y={1400} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${i * 150} H1380`} stroke="#5A3E24" strokeWidth={6} />)}
        <rect x={620} y={260} width={380} height={420} fill="#9AB4A0" stroke={L} strokeWidth={10} /><DoiRung y={720} g="chieu" suong={0.2} />
        <rect x={-300} y={-300} width={920} height={1000} fill="none" /><path d="M620 260 H1000 V680 H620Z" fill="none" stroke={L} strokeWidth={10} />{[715, 810, 905].map((c) => <path key={c} d={`M${c} 262 V678`} stroke="#5A3A22" strokeWidth={8} />)}
        <rect x={-300} y={-300} width={920} height={1700} fill="#7A5634" opacity={0} />
        {/* móc treo túi, gương, lịch */}<g transform="translate(160 400)"><rect x={-60} y={0} width={120} height={150} fill="#F6F2E6" stroke={L} strokeWidth={4} /><rect x={-60} y={0} width={120} height={40} fill="#C8282E" /><Chu x={0} y={118} s={56} c="#C8282E" a="middle" b={800}>15</Chu></g>
        <g transform="translate(420 520)"><path d="M0 0 Q-60 120 -40 260 H60 Q80 120 0 0Z" fill="#3A5A7A" stroke={L} strokeWidth={4} /></g>
        <path d="M-300 1400 H1380 V2300 H-300Z" fill="#5A3E26" /><Chieu q={[[-100, 1400], [1180, 1400], [1300, 2100], [-220, 2100]]} n={14} v="#B83A2A" c="#D8B878" />
        {/* bộ áo xanh trải trên chiếu, đai bản to, khăn vành gấp */}
        <g transform="translate(600 1600)"><path d="M-260 -120 L-120 -170 H120 L260 -120 L220 -20 L140 -60 V140 H-140 V-60 L-220 -20Z" fill={XANH} stroke={L} strokeWidth={6} /><path d="M-140 40 H140 V80 H-140Z" fill="#6CC48A" stroke={L} strokeWidth={4} /><path d="M-30 -170 L0 -120 L30 -170" stroke={NHU} strokeWidth={6} fill="none" />{vach(5).map((_, i) => <path key={i} d={`M${-110 + i * 50} -110 q10 -12 20 0`} stroke={NHU} strokeWidth={4} fill="none" />)}</g>
        <g transform="translate(980 1720)"><ellipse rx={100} ry={36} fill={XANH} stroke={L} strokeWidth={5} /><ellipse rx={60} ry={18} fill={XANH_D} /></g>
        {/* bàn là điện, dây */}<g transform={`translate(${520 + Math.sin(f / 14) * 60} 1560)`}><path d="M-70 0 Q-60 -50 40 -50 L80 0Z" fill="#E8E4DC" stroke={L} strokeWidth={5} /><path d="M-40 -50 Q0 -90 30 -50" stroke={L} strokeWidth={8} fill="none" /><circle cx={-10} cy={-24} r={6} fill="#E83A2A" /></g><path d="M600 1530 Q800 1460 1100 1520" stroke="#2A2A30" strokeWidth={5} fill="none" />
        <Roi who="xinh" x={300} y={1760} s={2.2} quy e="neutral" mieng="neutral" mat="xuong" nhin={5} p={[500 + Math.sin(f / 14) * 60, 1500]} /><Oi k={0.35} /></g>}
    </g>
  );
};

/* =================== NHỚ LẠI (ba mươi năm trước, màu cũ) =================== */
const NenXua: React.FC = () => <g>
  <Nen c={["#C8B48A", "#E0CDA0", "#D8C496"]} y={1300} />
  <g opacity={0.7}>{[0, 1].map((k) => <path key={k} d={`M-300 ${700 + k * 120} ${vach(8).map((_, i) => `Q${-200 + i * 200} ${600 + k * 120 - r01(i, k + 21) * 160} ${-100 + i * 200} ${680 + k * 120}`).join(" ")} V1400 H-300Z`} fill={["#A8946A", "#8A7A56"][k]} />)}</g>
  <path d="M-300 1200 H1380 V2300 H-300Z" fill="#9A8662" />
  {/* cái miếu nhỏ mái ngói rêu, tường đá ong */}
  <g transform="translate(560 1260)"><path d="M-220 0 V-300 H220 V0Z" fill="#B8945E" stroke="#4A3A28" strokeWidth={7} />{vach(12).map((_, i) => <path key={i} d={`M${-210 + (i % 4) * 110 + (Math.floor(i / 4) % 2) * 50} ${-280 + Math.floor(i / 4) * 90} h90 v70 h-90Z`} fill="none" stroke="#8A6E44" strokeWidth={3} />)}
    <path d="M-290 -290 L0 -470 L290 -290Z" fill="#8A5A3E" stroke="#4A3A28" strokeWidth={7} />{vach(8).map((_, i) => <path key={i} d={`M${-260 + i * 70} ${-300 - (i < 4 ? i * 40 : (7 - i) * 40)} l10 22`} stroke="#6A4430" strokeWidth={4} />)}<path d="M-200 -330 q40 -10 70 6" stroke="#6A7A4A" strokeWidth={8} fill="none" /></g>
  {/* lối mòn đất lên miếu */}
  <path d="M440 2300 Q520 1700 540 1270 H600 Q640 1700 800 2300Z" fill="#B8A07A" stroke="#4A3A28" strokeWidth={4} />
  <g transform="translate(150 1300)"><path d="M0 0 V-500" stroke="#5A4A34" strokeWidth={30} /><circle cy={-560} r={180} fill="#7A7A4E" stroke="#4A3A28" strokeWidth={5} /></g>
</g>;
const PhuCu: React.FC = () => <g><rect x={-300} y={-300} width={1680} height={2600} fill="#704A1E" opacity={0.18} /><Oi k={0.6} c="#2A1A0A" /></g>;
const Xua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 12b · ba mươi năm trước: ông từ mở cửa miếu, đặt buồng chuối lên ban (màu cũ) */}
      {has("mieu") && <g><NenXua /><g transform="translate(560 1260)"><rect x={-90} y={-250} width={180} height={250} fill="#3A2A1A" stroke="#4A3A28" strokeWidth={6} /><path d={`M-90 -250 L${-90 - len(f, 0, 60, 0, 70)} -240 V-10 L-90 0Z`} fill="#7A5A3A" stroke="#4A3A28" strokeWidth={5} /><rect x={-60} y={-120} width={120} height={20} fill="#8A6A44" /><Quang x={0} y={-160} r={120} k={0.5} c="#FFD890" /><g transform="translate(0 -125)"><BuongChuoi x={-60} y={-20} s={0.26} r={90} /></g></g>
        <Roi who="ongTu" x={760} y={1700} s={1.8} e="neutral" mieng="neutral" nhin={-5} t={[630, 1400]} /><PhuCu /></g>}
      {/* 20b · ba mươi năm: người vợ gánh chuối đi trước, ông từ đi bên, lên miếu (quay lưng, màu cũ) */}
      {has("ganh") && <g><NenXua /><Roi who="thoangXua" x={500} y={1820} s={2.0} lung t={[420, 1290]} p={[600, 1285]} /><GanhChuoi a={[300, 1290]} b={[700, 1280]} d={220} s={1.0} /><Roi who="ongTu" x={760} y={1760} s={1.9} lung /><PhuCu /></g>}
    </g>
  );
};

export const TRONG_BG: Record<string, BgTap> = {
  leCongDien: {
    label: "Gian Chầu đêm rằm (đền nhỏ miền núi): vách gỗ, cột đỏ, cửa võng xanh, đèn lồng đỏ, bệ ốp gạch men đỏ, khám gỗ rèm xanh lá (không tượng), đôi nến xanh, cờ đuôi nheo xanh, chiếu hoa; người vẽ sẵn. Biến thể dau/bia/cua nhìn từ trong ra cửa thấy cổng tối",
    variants: { dau: "từ sau lưng thanh đồng áo xanh đẩy mâm giấy bóng, ngoài cửa cổng tối", bia: "bìa (như dau, đẩy lên)", tom: "giá Chầu ngồi, mâm để lệch", chieu: "canh hầu mở: mâm giữa chiếu, trùm khăn đỏ, cung văn", cua: "người đứng sát cửa nhìn ra cổng tối", dan: "cận tay gảy đàn nguyệt", khai: "khăn mở: áo xanh, khăn xanh, quạt", men: "cận bà Mến chắp tay", day: "khép quạt đẩy mâm ra", chau: "cận giá Chầu nói", lang: "cả gian lặng, chủ quầy mặt tái", quay: "cả gian quay lại nhìn người ở cửa", loc: "bẻ nải chuối đặt vào tay bà cụ", phat: "phát lộc chuối, mâm giấy bóng còn nguyên", so: "quỳ giữa chiếu rút sổ", mung: "cận người quỳ nói, sổ mở", duom: "chủ quầy chỉ tay", menDung: "bà Mến chống gậy đứng nói", menCan: "cận bà Mến nói", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Dien variant={v} />,
  },
  leCongHien: {
    label: "Hiên gian bên của đền chiều: mái đỏ, cột đỏ, tường vàng, hiên gạch, chổi, ấm tích, đồi rừng nắng chiều; người ngồi hiên",
    outdoor: true,
    variants: { hoi: "người trông đền rít điếu cày, bà Mến ngồi cạnh", mung: "cận người trông đền nói", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Hien variant={v} />,
  },
  leCongTro: {
    label: "Nhà trọ gỗ dưới bản: vách ván, cửa sổ song nhìn đồi, lịch tờ, chiếu hoa, bộ áo hầu xanh trải chiếu, khăn vành, bàn là điện",
    variants: { la: "người ngồi là áo" },
    render: (v) => <Tro variant={v} />,
  },
  leCongXua: {
    label: "Hình nhớ lại ba mươi năm trước (màu nâu cũ): cái miếu nhỏ đá ong mái ngói rêu trên đồi, lối mòn đất, cây cổ thụ",
    outdoor: true,
    variants: { mieu: "ông từ mở cửa miếu, buồng chuối trên ban", ganh: "người vợ gánh chuối, ông từ đi bên (quay lưng)" },
    render: (v) => <Xua variant={v} />,
  },
};
export { Troi };
