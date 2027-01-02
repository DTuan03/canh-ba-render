import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AnhNgan, AnhThao, BatNuoc, BoMoi, DanNguyet, DayDen, DenLong, DienThoai, HoaGiay, MamCuoi, MoiTat, Oi, Quang, SoDo, TinNhan, useHas } from "./CuoiAmChung";
import { Trong } from "./CuoiAmDien";
import { L, Roi, useNoi, VANG_CO, VANG_CO_D } from "./CuoiAmNguoi";

/* ĐÊM CƯỚI Ở ĐIỆN THẦY TRIỂN (tối mồng mười tháng Bảy, dựng). Gian điện ốp gỗ vàng, khám rèm vàng (CuoiAmDien: Trong) giăng thêm dây đèn lồng đỏ,
 * HOA GIẤY ĐÔI CHIM đỏ dán vách (không chữ Hán), ánh đỏ phủ; giữa chiếu là MÂM CƯỚI: ảnh Ngấn cạnh ảnh Thạo, hai hình nhân giấy, đôi nến đỏ.
 * Nhà gái (mẹ Xuyên, Xuyên) ngồi bên trái chiếu, nhà trai (mẹ Thạo, chị Hĩm) bên phải; cung văn ôm đàn nguyệt góc phải; hầu dâng hai bên.
 * Giá Cô Tư về trên chính thầy Triển: áo vàng nhạt, khăn vàng trâm hoa; nét hiền, buồn, mắt nhìn xuống, không cau mày. Cảnh 1 và bìa: không thấy rõ mặt người hầu. */

/** gian điện đêm cưới, phóng k lần quanh điểm (cx, cy) của khung gốc. mam: vẽ mâm ở giữa chiếu */
const Hoi: React.FC<{ k?: number; cx?: number; cy?: number; mam?: boolean; anh?: boolean; nen?: boolean }> = ({ k = 1, cx = 540, cy = 960, mam = true, anh = true, nen = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${540 - cx * k} ${960 - cy * k}) scale(${k})`}>
      <Trong lich={false} />
      <HoaGiay x={150} y={560} s={0.7} /><HoaGiay x={930} y={560} s={0.7} />
      <DayDen x0={-120} y0={180} x1={1200} y1={180} n={7} s={0.62} />
      <DenLong x={200} y={40} s={0.8} i={1} /><DenLong x={880} y={40} s={0.8} i={3} />
      {mam && <MamCuoi x={540} y={1400} s={0.82} anh={anh} nen={nen} />}
      <rect x={-300} y={-300} width={1680} height={2700} fill="#3A0608" opacity={0.22} />
      <Quang x={540} y={500} r={1000} k={0.25 + Math.sin(f / 30) * 0.03} c="#FF5A3A" />
    </g>
  );
};
/** vạt khăn vàng nhạt cầm tay (lau nước mắt): gốc = bàn tay */
const VatKhan: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-14 -10 Q10 -24 30 -6 Q40 30 24 70 Q4 80 -10 60 Q-20 20 -14 -10Z" fill={VANG_CO} stroke={L} strokeWidth={3} /><path d="M0 0 Q14 30 10 60" stroke={VANG_CO_D} strokeWidth={2.4} fill="none" /></g>;
/** khăn vàng trâm hoa rơi trên chiếu */
const KhanRoi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-90 0 Q-60 -40 0 -36 Q70 -40 96 4 Q40 24 -20 18 Q-70 20 -90 0Z" fill={VANG_CO} stroke={L} strokeWidth={4} /><path d="M-70 -6 Q0 -26 80 0" stroke={VANG_CO_D} strokeWidth={4} fill="none" /><g transform="translate(120 20) rotate(30)"><path d="M0 0 L-40 0" stroke="#C8A040" strokeWidth={4} />{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cy={-8} rx={5} ry={8} fill="#F4B8C8" stroke={L} strokeWidth={1.2} transform={`rotate(${a})`} />)}<circle r={4} fill="#F2D23A" /></g></g>;
/** bàn tay cầm điện thoại thò từ mép khung (cận): gốc = tâm điện thoại; tu: hướng tay ("trai" từ dưới trái, "phai" từ dưới phải) */
const TayDT: React.FC<{ x: number; y: number; s?: number; r?: number; tu: "trai" | "phai"; da: string; ao: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, tu, da, ao, children }) => {
  const k = tu === "trai" ? -1 : 1;
  return <g><path d={`M${x + k * 60 * s} ${y + 200 * s} L${x + k * 260 * s} ${y + 900 * s}`} stroke={L} strokeWidth={130 * s} strokeLinecap="round" /><path d={`M${x + k * 60 * s} ${y + 200 * s} L${x + k * 260 * s} ${y + 900 * s}`} stroke={ao} strokeWidth={118 * s} strokeLinecap="round" />
    <DienThoai x={x} y={y} s={s} r={r}>{children}</DienThoai>
    <g transform={`translate(${x + k * 120 * s} ${y + 140 * s}) scale(${s})`}><ellipse rx={70} ry={90} fill={da} stroke={L} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-k * 60 - 18} y={-80 + i * 40} width={40} height={30} rx={14} fill={da} stroke={L} strokeWidth={4} />)}</g></g>;
};

const CuoiBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Cuoi", variant);
  const lau = Math.sin(f / 12) * 10;
  return (
    <g>
      {/* 1 · bìa: người hầu giá Cô Tư (quay lưng, không thấy mặt) quỳ lau nước mắt cho mẹ Xuyên; mâm hai ảnh, hai hình nhân phía sau; mẹ Thạo ngồi bên kia */}
      {has("bia") && <g><Hoi k={1.6} cx={520} cy={1080} mam={false} />
        <Roi who="meThao" x={1010} y={1190} s={1.0} quy e="sad" mat="khoc" mieng="sad" nhin={-6} />
        <MamCuoi x={860} y={1170} s={0.55} />
        <Roi who="meSung" x={330} y={1560} s={2.6} quy e="sad" mat="khoc" mieng="sad" nhin={4} dau={-4} />
        <Roi who="hau" x={650} y={1670} s={2.7} quy lung t={[430, 1010 + lau * 0.4]} p={[820, 1420]} />
        <VatKhan x={432} y={1005 + lau * 0.4} s={1.6} r={-20} />
        <Oi k={0.4} /></g>}
      {/* 2c · cận bát nước sứ và bó mồi đang cháy trên chiếu, mâm cưới nhòe phía sau */}
      {has("moi") && <g><Hoi k={2.2} cx={540} cy={1360} />
        <rect x={-300} y={-300} width={1680} height={2700} fill="#1A0606" opacity={0.25} />
        <BatNuoc x={380} y={1560} s={2.4} />
        <g transform="translate(720 1560) rotate(-62)"><BoMoi x={0} y={0} s={1.8} /></g>
        <Oi k={0.45} /></g>}
      {/* 18 · cận mâm cưới: ảnh Ngấn cạnh ảnh cậu trai tóc húi cua, hai hình nhân giấy, đôi nến đỏ */}
      {has("mam") && <g><Hoi k={2.0} cx={540} cy={1250} /><Oi k={0.4} /></g>}
      {/* 18b · toàn cảnh: nhà gái bên trái, nhà trai bên phải, cách nhau cái mâm; thầy đứng trước khám; cung văn góc phải */}
      {has("rong") && <g><Hoi />
        <Roi who="trien" x={540} y={1250} s={1.15} e="neutral" mieng="neutral" nhin={0} />
        <Roi who="cv" x={1000} y={1420} s={1.05} quy e="neutral" mieng="neutral" nhin={-5} /><DanNguyet x={960} y={1340} s={0.5} r={-30} />
        <Roi who="xuyen" x={110} y={1600} s={1.3} quy e="sad" mieng="neutral" nhin={6} /><Roi who="meSung" x={260} y={1540} s={1.2} quy e="sad" mieng="sad" nhin={6} />
        <Roi who="meThao" x={810} y={1540} s={1.2} quy e="sad" mieng="sad" nhin={-6} /><Roi who="him" x={960} y={1620} s={1.3} quy e="sad" mieng="neutral" nhin={-6} />
        <Oi k={0.4} /></g>}
      {/* 19 · thầy quay lưng ngồi trước khám đọc sớ; mẹ Xuyên (tiền cảnh trái) liếc sang bên kia mâm */}
      {has("so") && <g><Hoi k={1.3} cx={600} cy={1100} />
        <Roi who="trien" x={640} y={1200} s={1.4} quy lung t={[560, 1040]} p={[720, 1040]} tSau pSau /><SoDo x={640} y={1000} s={0.7} />
        <Roi who="meSung" x={250} y={1900} s={2.6} quy e="sad" mieng="sad" nhin={9} />
        <Oi k={0.42} /></g>}
      {/* 19b · hai bà mẹ nhìn nhau qua mâm: mẹ Xuyên trái, mẹ Thạo phải, mắt sưng như nhau */}
      {has("nhin") && <g><Hoi k={1.6} cx={540} cy={1280} />
        <Roi who="meSung" x={190} y={1840} s={2.5} quy e="sad" mieng="sad" nhin={9} />
        <Roi who="meThao" x={890} y={1840} s={2.5} quy e="sad" mieng="sad" nhin={-9} />
        <Oi k={0.42} /></g>}
      {/* 20 · thầy trùm khăn đỏ kín đầu, ngồi lặng trước ban; hầu dâng hai bên, cung văn gảy đàn */}
      {has("trum") && <g><Hoi k={1.2} cx={540} cy={1080} mam={false} />
        <Roi who="hd" x={250} y={1500} s={1.4} quy e="neutral" mieng="neutral" nhin={6} /><Roi who="hd2" x={830} y={1500} s={1.4} quy e="neutral" mieng="neutral" nhin={-6} />
        <Roi who="hauKhan" x={540} y={1440} s={1.6} quy />
        <Roi who="cv" x={1000} y={1700} s={1.6} quy e="neutral" mieng="neutral" nhin={-6} /><DanNguyet x={950} y={1580} s={0.75} r={-34} />
        <Oi k={0.42} /></g>}
      {/* 20b · khai khăn: áo vàng nhạt, khăn vàng trâm hoa, hai tay bó mồi cháy múa quanh chiếu */}
      {has("mua") && (() => { const lac = Math.sin(f / 9) * 60, nang = Math.sin(f / 9 + 1) * 40, tt: [number, number] = [330 - lac * 0.4, 1120 + nang], pp: [number, number] = [760 + lac * 0.4, 1120 - nang]; return <g><Hoi k={1.3} cx={540} cy={1120} mam={false} />
        <Roi who="meSung" x={140} y={1680} s={1.6} quy e="sad" mieng="sad" nhin={6} /><Roi who="meThao" x={940} y={1680} s={1.6} quy e="sad" mieng="sad" nhin={-6} />
        <Roi who="hau" x={540} y={1660} s={2.2} e="sad" mat="xuong" mieng="neutral" t={tt} p={pp} />
        <BoMoi x={tt[0]} y={tt[1]} s={1.1} r={-14} /><BoMoi x={pp[0]} y={pp[1]} s={1.1} r={14} />
        <Roi who="hau" x={540} y={1660} s={2.2} chiTay t={tt} p={pp} />
        <MamCuoi x={540} y={1820} s={0.7} />
        <Oi k={0.42} /></g>; })()}
      {/* 21 · khựng lại: hạ bó mồi nhúng vào bát nước, tắt; khói trắng; cung văn dừng tay */}
      {has("tat") && <g><Hoi k={1.5} cx={540} cy={1200} mam={false} />
        <Roi who="hau" x={520} y={1640} s={2.3} quy e="sad" mat="xuong" mieng="neutral" cui={14} t={[420, 1500]} p={[640, 1520]} />
        <BatNuoc x={640} y={1600} s={1.3} khoi={1} /><MoiTat x={640} y={1520} s={1.2} r={180} />
        <Roi who="hau" x={520} y={1640} s={2.3} quy chiTay t={[420, 1500]} p={[640, 1520]} />
        <Oi k={0.45} /></g>}
      {/* 21b · cung văn dừng đàn, tay đặt lên dây; mẹ Xuyên phía sau sụt sịt */}
      {has("cv") && <g><Hoi k={1.6} cx={360} cy={1200} />
        <Roi who="meSung" x={260} y={1500} s={1.5} quy e="sad" mat="khoc" mieng="sad" nhin={4} />
        <Roi who="cv" x={760} y={2000} s={2.8} quy e="neutral" mieng="neutral" nhin={-6} p={[640, 1560]} t={[560, 1700]} />
        <DanNguyet x={620} y={1720} s={1.4} r={-40} />
        <Roi who="cv" x={760} y={2000} s={2.8} quy chiTay p={[640, 1560]} t={[560, 1700]} />
        <Oi k={0.45} /></g>}
      {/* 22 · người hầu đến quỳ trước mẹ Xuyên, cầm vạt khăn lau mặt cho mẹ, chậm */}
      {has("quy") && <g><Hoi k={1.35} cx={420} cy={1180} />
        <Roi who="meSung" x={330} y={1640} s={2.1} quy e="sad" mat="khoc" mieng="sad" nhin={5} />
        <Roi who="hau" x={660} y={1680} s={2.2} quy flip e="sad" mat="xuong" mieng="neutral" nhin={-4} t={[450, 1250 + lau * 0.4]} />
        <VatKhan x={452} y={1245 + lau * 0.4} s={1.3} r={-20} />
        <Oi k={0.42} /></g>}
      {/* 22b · cận mặt mẹ Xuyên, vạt khăn vàng chậm lau qua má */}
      {has("lau") && <g><Hoi k={2.6} cx={300} cy={1100} mam={false} /><rect x={-300} y={-300} width={1680} height={2700} fill="#1A0606" opacity={0.2} />
        <Roi who="meSung" x={460} y={2250} s={5.0} quy e="sad" mat="khoc" mieng="sad" nhin={4} />
        <Roi who="hau" x={1180} y={2500} s={4.4} quy chiTay t={[560 + lau, 1170]} gt={1} />
        <VatKhan x={566 + lau} y={1166} s={2.4} r={-18} />
        <Oi k={0.45} /></g>}
      {/* 22c · giá Cô Tư cất giọng: tiền cảnh khăn vàng trâm hoa sau gáy người hầu, mẹ Xuyên ngẩng nhìn */}
      {has("co") && <g><Hoi k={1.9} cx={380} cy={1150} mam={false} />
        <Roi who="meSung" x={420} y={1760} s={3.3} quy e="sad" mat="khoc" mieng="neutral" nhin={6} />
        <Roi who="hau" x={860} y={2500} s={4.2} quy lung />
        <Oi k={0.45} /></g>}
      {/* 23 · người hầu quay sang bà mẹ nhà trai, cũng lau như thế */}
      {has("sang") && <g><Hoi k={1.35} cx={660} cy={1180} />
        <Roi who="meThao" x={760} y={1640} s={2.1} quy e="sad" mat="khoc" mieng="sad" nhin={-5} />
        <Roi who="hau" x={360} y={1680} s={2.2} quy e="sad" mat="xuong" mieng="neutral" nhin={4} p={[650, 1200 + lau * 0.4]} />
        <VatKhan x={652} y={1195 + lau * 0.4} s={1.3} r={20} />
        <Oi k={0.42} /></g>}
      {/* 23b · "Thằng Thạo cũng thế": cận mẹ Thạo ngẩng lên, tiền cảnh khăn vàng sau gáy người hầu */}
      {has("thao") && <g><Hoi k={1.9} cx={720} cy={1150} mam={false} />
        <Roi who="meThao" x={640} y={1760} s={3.3} quy e="sad" mat="khoc" mieng="neutral" nhin={-6} />
        <Roi who="hau" x={220} y={2500} s={4.2} quy lung />
        <Oi k={0.45} /></g>}
      {/* 23c · đặt ảnh Ngấn vào lòng mẹ Xuyên, ảnh Thạo vào lòng mẹ Thạo; người hầu quay lưng giữa */}
      {has("anh") && <g><Hoi k={1.2} cx={540} cy={1150} mam={false} />
        <Roi who="meSung" x={240} y={1640} s={1.9} quy e="sad" mat="khoc" mieng="sad" nhin={5} t={[180, 1410]} p={[300, 1410]} />
        <AnhNgan x={240} y={1380} s={0.62} />
        <Roi who="meSung" x={240} y={1640} s={1.9} quy chiTay t={[180, 1410]} p={[300, 1410]} />
        <Roi who="meThao" x={840} y={1640} s={1.9} quy e="sad" mat="khoc" mieng="sad" nhin={-5} t={[780, 1410]} p={[900, 1410]} />
        <AnhThao x={840} y={1380} s={0.62} />
        <Roi who="meThao" x={840} y={1640} s={1.9} quy chiTay t={[780, 1410]} p={[900, 1410]} />
        <Roi who="hau" x={540} y={1760} s={2.1} quy lung t={[330, 1460]} p={[750, 1460]} />
        <Oi k={0.42} /></g>}
      {/* 23d · thăng: thầy ngồi thụp xuống chiếu, khăn tuột khỏi đầu, trâm rơi; mặt ngơ ngác */}
      {has("thup") && <g><Hoi k={1.4} cx={540} cy={1200} />
        <Roi who="hauXoc" x={540} y={1700} s={2.3} ngoi e="surprised" mat="to" mieng="neutral" nhin={0} them={{ tap: "cuoiAmAoHauXoc cuoiAmTocLat" }} />
        <KhanRoi x={300} y={1690} s={1.1} />
        <Oi k={0.45} /></g>}
      {/* 24 · mẹ Xuyên ôm ảnh con đi vòng qua mâm, quỳ xuống trước bà mẹ nhà trai */}
      {has("vong") && <g><Hoi k={1.3} cx={600} cy={1180} />
        <Roi who="meThao" x={830} y={1620} s={2.0} quy e="sad" mieng="sad" nhin={-5} />
        <Roi who="meSung" x={430} y={1700} s={2.1} quy flip e="sad" mat="khoc" mieng="sad" nhin={4} t={[490, 1450]} p={[600, 1450]} />
        <AnhNgan x={545} y={1430} s={0.55} r={-6} />
        <Roi who="meSung" x={430} y={1700} s={2.1} quy flip chiTay t={[490, 1450]} p={[600, 1450]} />
        <Oi k={0.42} /></g>}
      {/* 24b · cận mẹ Xuyên nói nghẹn, ôm ảnh em trước ngực */}
      {has("me") && <g><Hoi k={2.0} cx={420} cy={1150} mam={false} />
        <Roi who="meSung" x={540} y={1960} s={4.0} quy e="sad" mat="khoc" mieng="sad" o={noi * 0.7} nhin={2} t={[440, 1460]} p={[640, 1460]} />
        <AnhNgan x={540} y={1450} s={1.1} r={-4} />
        <Roi who="meSung" x={540} y={1960} s={4.0} quy chiTay t={[440, 1460]} p={[640, 1460]} />
        <Oi k={0.45} /></g>}
      {/* 25 · bà mẹ nhà trai ngơ ngác; chị Hĩm đứng sau mẹ, mặt đổi sắc, rút điện thoại trong túi áo */}
      {has("him") && !has("himTo") && !has("himNho") && <g><Hoi k={1.35} cx={680} cy={1150} mam={false} />
        <Roi who="him" x={720} y={1760} s={2.3} e="sad" mieng="neutral" o={noi} nhin={-3} p={[820, 1300]} gp={1} />
        <g transform="translate(822 1290) rotate(-10) scale(0.22)"><DienThoai x={0} y={0} sang={0.4}><TinNhan gai={false} /></DienThoai></g>
        <Roi who="him" x={720} y={1760} s={2.3} chiTay p={[820, 1300]} gp={1} khongT />
        <Roi who="meThao" x={460} y={1800} s={2.0} quy e="surprised" mat="to" mieng="neutral" nhin={4} />
        <Oi k={0.42} /></g>}
      {/* 25b · cận chị Hĩm giơ điện thoại, nói to, run */}
      {has("himTo") && <g><Hoi k={2.0} cx={760} cy={1100} mam={false} />
        <Roi who="him" x={540} y={2280} s={4.4} e="sad" mieng="neutral" o={noi} nhin={0} p={[820, 1340]} gp={1} />
        <g transform={`translate(824 ${1330 + Math.sin(f / 3) * 3}) rotate(-8) scale(0.42)`}><DienThoai x={0} y={0} sang={0.5}><TinNhan gai={false} /></DienThoai></g>
        <Roi who="him" x={540} y={2280} s={4.4} chiTay p={[820, 1340]} gp={1} khongT />
        <Oi k={0.45} /></g>}
      {/* 26c · Xuyên và chị Hĩm giơ hai điện thoại cạnh nhau; thầy áo vàng xộc xệch ngồi sau, nhìn */}
      {has("hai") && <g><Hoi k={1.3} cx={540} cy={1150} />
        <Roi who="hauXoc" x={540} y={1340} s={1.3} ngoi e="sad" mat="to" mieng="neutral" them={{ tap: "cuoiAmAoHauXoc cuoiAmTocLat" }} />
        <Roi who="xuyen" x={250} y={1880} s={2.3} e="sad" mieng="neutral" nhin={6} p={[440, 1260]} gp={1} />
        <g transform="translate(445 1250) rotate(6) scale(0.3)"><DienThoai x={0} y={0}><TinNhan gai /></DienThoai></g>
        <Roi who="xuyen" x={250} y={1880} s={2.3} chiTay p={[440, 1260]} gp={1} khongT />
        <Roi who="him" x={830} y={1880} s={2.3} e="sad" mieng="neutral" nhin={-6} t={[640, 1260]} gt={-1} />
        <g transform="translate(636 1250) rotate(-6) scale(0.3)"><DienThoai x={0} y={0}><TinNhan gai={false} /></DienThoai></g>
        <Roi who="him" x={830} y={1880} s={2.3} chiTay t={[640, 1260]} gt={-1} khongP />
        <Oi k={0.42} /></g>}
      {/* 26d · chị Hĩm hạ điện thoại, nói nhỏ lại, nhìn xuống */}
      {has("himNho") && <g><Hoi k={1.8} cx={700} cy={1150} mam={false} />
        <Roi who="him" x={600} y={2100} s={3.6} e="sad" mat="xuong" mieng="neutral" o={noi * 0.7} nhin={-2} p={[700, 1700]} />
        <Oi k={0.45} /></g>}
      {/* 27 · thầy ngồi bệt trên chiếu, áo vàng xộc xệch, nhìn hai cái điện thoại giơ trước mặt (tay hai người thò vào khung) */}
      {has("bet") && <g><Hoi k={1.6} cx={540} cy={1150} mam={false} />
        <Roi who="hauXoc" x={540} y={1500} s={2.4} ngoi e="sad" mat="to" mieng="neutral" nhin={0} them={{ tap: "cuoiAmAoHauXoc cuoiAmTocLat" }} />
        <KhanRoi x={820} y={1560} s={0.9} />
        <TayDT x={250} y={1450} s={0.5} r={8} tu="trai" da="#C8946C" ao="#2E3C58"><TinNhan gai /></TayDT>
        <TayDT x={830} y={1450} s={0.5} r={-8} tu="phai" da="#E0AE88" ao="#C2705C"><TinNhan gai={false} /></TayDT>
        <Oi k={0.45} /></g>}
    </g>
  );
};

export const CUOI_BG: Record<string, BgTap> = {
  cuoiAmCuoi: {
    label: "Đêm cưới âm ở điện thầy đồng (dựng): gian ốp gỗ vàng, khám rèm vàng, dây đèn lồng đỏ, hoa giấy đôi chim đỏ dán vách, mâm cưới giữa chiếu (hai ảnh thờ, hai hình nhân giấy cô dâu chú rể, đôi nến đỏ); nhà gái trái, nhà trai phải; giá Cô Tư áo vàng nhạt khăn vàng trâm hoa; người vẽ sẵn",
    variants: { bia: "người hầu quay lưng quỳ lau nước mắt cho bà mẹ (bìa)", moi: "cận bát nước và bó mồi cháy", mam: "cận mâm cưới hai ảnh", rong: "toàn cảnh hai nhà hai bên mâm",
      so: "thầy quay lưng đọc sớ, mẹ liếc sang", nhin: "hai bà mẹ nhìn nhau qua mâm", trum: "thầy trùm khăn đỏ ngồi trước ban", mua: "giá Cô Tư múa mồi", tat: "nhúng bó mồi vào bát nước, tắt",
      cv: "cung văn dừng đàn, mẹ khóc phía sau", quy: "người hầu quỳ lau mặt cho mẹ", lau: "cận vạt khăn lau má", co: "khăn vàng tiền cảnh, mẹ ngẩng nghe", sang: "người hầu lau cho bà mẹ nhà trai",
      thao: "cận bà mẹ nhà trai nghe", anh: "ảnh đặt vào lòng hai mẹ", thup: "thầy ngồi thụp, khăn rơi", vong: "mẹ ôm ảnh quỳ trước bà mẹ kia", me: "cận mẹ ôm ảnh nói",
      him: "chị gái chú rể rút điện thoại", himTo: "cận chị giơ điện thoại nói to", hai: "hai điện thoại giơ cạnh nhau, thầy ngồi sau", himNho: "chị nói nhỏ lại", bet: "thầy ngồi bệt nhìn hai điện thoại",
      noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <CuoiBg variant={v} />,
  },
};
