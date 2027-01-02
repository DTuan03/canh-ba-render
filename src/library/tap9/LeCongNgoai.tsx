import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BacDa, BienGia, GaNilon, HopXoi, ThungGiay, XeChoDuoi, BongDen, BuongChuoi, CanhChim, Chu, DaiToi, DenChinh, DoiRung, GanhChuoi, HonDa, LanLe, MamBong, NamCom, Nen, Oi, QuaChuoi, Quang, QuayLe, r01, SoGach, toiG, Troi, TruCong, useHas, XapTien, type Gio } from "./LeCongChung";
import { KH, L, len, Roi, useCum, useNoi, vach, type P2 } from "./LeCongNguoi";

/* NGOÀI TRỜI, đền Khe Mây trên đồi (dựng; huyện Lục Yên là thật). Các góc nhìn:
 *  leCongCong: đứng ở bậc đá nhìn thẳng vào CỔNG: quầy lễ bên trái sát trụ, khe cổng thấy sân và đền mái đỏ, chân trụ phải là chỗ dựng buồng chuối, bậc đá dưới chân.
 *  leCongDoc: đứng ở đầu dốc (sát cổng) nhìn XUỐNG dốc bậc đá: người đi lễ leo lên phía máy, xa là thung lũng, rừng keo, ruộng bậc thang.
 *  leCongQuay: cận quầy lễ · leCongSau: sau quầy, bãi đất xe tải lùi vào, mỏm đá bà Mến ngồi · leCongRung: rừng sau đền, cành có chim
 *  leCongThi: phố thị trấn, căn nhà xây dở · leCongVuon: vườn chuối dưới bản. */

/* =================== CỔNG ĐỀN =================== */
type ChuoiTT = "khong" | "dung" | "gay" | "cam";
/** nền cổng. g: giờ · quay: trạng thái quầy · chuoi: buồng chuối ở chân trụ phải · lan: làn lễ chị Xinh để chân trụ trái · dong: khách đông sau cổng */
export const NenCong: React.FC<{ g?: Gio; quay?: "day" | "het" | "do"; chuoi?: ChuoiTT; lan?: boolean; dong?: number; mo?: boolean }> = ({ g = "ngay", quay = "day", chuoi = "khong", lan, dong = 0, mo }) => {
  const toi = toiG(g), f = useCurrentFrame();
  return <g>
    <Troi g={g === "som" ? "som" : g === "chieu" ? "chieu" : g === "toi" ? "toi" : g === "dem" ? "dem" : "ngay"} y={1000} mx={860} my={200} />
    <DoiRung y={1060} g={g} suong={g === "som" ? 0.6 : 0.3} />
    {/* tường đá thấp hai bên cổng */}
    <path d="M-300 1000 H1380 V1190 H-300Z" fill={toi ? "#3A3C3E" : "#9A968C"} stroke={L} strokeWidth={6} />
    {vach(22).map((_, i) => <path key={i} d={`M${-280 + (i % 11) * 150 + (i > 10 ? 70 : 0)} ${i > 10 ? 1100 : 1010} h120 v80 h-120Z`} fill={toi ? "#323436" : ["#8A867C", "#A8A49A", "#949086"][i % 3]} stroke={L} strokeWidth={3} />)}
    {/* sân trong + đền */}
    <path d="M330 1000 H770 V1190 H330Z" fill={toi ? "#4A4844" : "#C8C2B4"} />
    <DenChinh x={550} y={1010} s={0.56} toi={toi} den={toi && mo !== false} />
    {dong > 0 && vach(dong).map((_, i) => <Roi key={i} who={KH[i % 8]} x={400 + (i * 97) % 320} y={1040 + (i % 3) * 30} s={0.42} e="neutral" lung={i % 2 === 0} />)}
    {/* sân trước cổng (xi măng) */}
    <path d="M-300 1180 H1380 V1320 H-300Z" fill={toi ? "#3E3C38" : "#B8B2A4"} stroke={L} strokeWidth={6} />
    {vach(8).map((_, i) => <ellipse key={i} cx={r01(i, 31) * 1100} cy={1220 + r01(i, 32) * 80} rx={50 + r01(i, 33) * 60} ry={8} fill="#000" opacity={0.08} />)}
    {/* quầy lễ sát trụ trái */}
    <QuayLe x={130} y={1250} s={0.66} toi={toi} het={quay === "het"} do_={quay === "do"} />
    {toi && <BongDen x={160} y={820} d={60} />}
    {/* hai trụ cổng, xà ngang biển chữ */}
    <rect x={330} y={470} width={440} height={64} fill={toi ? "#5A1E1A" : "#B8302A"} stroke={L} strokeWidth={6} /><Chu x={550} y={516} s={38} c={toi ? "#C8A860" : "#F6D84A"} a="middle" b={800} w={380}>ĐỀN KHE MÂY</Chu>
    <TruCong x={330} y={1200} h={760} w={110} toi={toi} den={toi} /><TruCong x={770} y={1200} h={760} w={110} toi={toi} den={toi} />
    {lan && <LanLe x={430} y={1232} s={0.42} toi={toi} />}
    {chuoi === "dung" && <BuongChuoi x={870} y={1236} s={0.58} r={172} toi={toi} />}
    {chuoi === "gay" && <BuongChuoi x={870} y={1236} s={0.58} r={172} toi={toi} gay={5} />}
    {/* bậc đá xuống dốc */}
    <BacDa x0={560} y0={2100} w0={1300} x1={560} y1={1320} w1={760} n={7} toi={toi} />
    {toi && <Quang x={550} y={900} r={500} k={0.2 + 0.05 * Math.sin(f / 20)} c="#FFB060" />}
  </g>;
};
const Cong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Cong", variant), cum = useCum("Cong", variant);
  const lac = Math.sin(f / 5) * 8;
  return (
    <g>
      {/* 2b · ban ngày: anh Mừng đứng giữa cổng dang tay chắn người đàn bà xách làn xôi; quầy lễ chói giấy bóng */}
      {has("tom") && <g><NenCong g="ngay" dong={4} /><Roi who="mung" x={550} y={1290} s={1.5} e="determined" mieng="neutral" mat="xuong" nhin={-3} t={[330, 1000]} p={[770, 1000]} gt={-1} gp={1} /><Roi who="dbXoi" x={330} y={1560} s={1.7} lung t={[290, 1360]} /><g transform="translate(270 1400)"><LanLe x={0} y={0} s={0.5} /></g><Roi who="k3" x={880} y={1560} s={1.6} e="neutral" nhin={-5} mieng="neutral" /><Oi k={0.3} /></g>}
      {/* 5 · sáng sương: quầy lễ sát cổng, bà Đượm đứng quầy; anh Mừng giữa cổng cầm sổ; bà Mến, chị Xinh lên tới (quay lưng) */}
      {has("som") && <g><NenCong g="som" dong={3} /><Roi who="duom" x={250} y={1290} s={1.3} e="happy" mieng="happy" nhin={5} t={[200, 1110]} /><Roi who="mung" x={550} y={1280} s={1.35} e="neutral" mieng="neutral" nhin={4} p={[600, 1080]} /><g transform="translate(600 1080) rotate(-20)"><SoGach x={0} y={0} s={0.18} mo={false} /></g>
        <Roi who="baMen" x={700} y={1780} s={2.0} lung t={[600, 1560]} gay="t" /><Roi who="xinh" x={420} y={1800} s={2.1} lung t={[300, 1560]} /><g transform="translate(300 1560)"><LanLe x={0} y={120} s={0.5} /></g><Oi k={0.3} /></g>}
      {/* 5b · gần hơn: anh Mừng nhìn làn lễ chị Xinh (chị đứng trước, nghiêng), lắc đầu */}
      {has("nhin") && <g><g transform="translate(-280 -480) scale(1.5)"><NenCong g="som" /></g><Roi who="mung" x={560} y={1760} s={2.5} e="neutral" mieng="neutral" mat="xuong" nhin={-5} dau={Math.sin(f / 6) * 7} p={[650, 1340]} /><g transform="translate(650 1340) rotate(-20)"><SoGach x={0} y={0} s={0.3} mo={false} /></g><Roi who="xinh" x={200} y={2000} s={2.8} e="neutral" mieng="neutral" nhin={6} t={[330, 1700]} /><LanLe x={350} y={1830} s={0.75} /><Oi k={0.35} /></g>}
      {/* 5c · cận anh Mừng nói đều đều, cuốn sổ con trong tay */}
      {has("mung") && <g><g transform="translate(-500 -900) scale(1.9)"><NenCong g="som" /></g><Roi who="mung" x={560} y={2300} s={4.0} e="neutral" mieng="neutral" mat="xuong" o={noi} nhin={-3} p={[720, 1660]} /><g transform="translate(720 1640) rotate(-16)"><SoGach x={0} y={0} s={0.5} mo={false} /></g><Oi k={0.4} /></g>}
      {/* 6c · anh Mừng giữa cổng gạch một nét vào sổ; chị Xinh bưng mâm giấy bóng qua cổng */}
      {has("gach") && <g><NenCong g="som" lan /><Roi who="mung" x={330} y={1560} s={2.1} e="neutral" mieng="neutral" mat="xuong" nhin={3} t={[380, 1150]} p={[470, 1120]} /><g transform="translate(420 1140) rotate(-8)"><SoGach x={0} y={0} s={0.32} n={36} gach={len(f, 20, 40, 0, 1)} /></g>
        <Roi who="xinh" x={700} y={1520} s={2.0} e="sad" mieng="sad" nhin={-2} lung t={[640, 1140]} p={[760, 1140]} /><MamBong x={700} y={1180} s={0.62} cao={1} /><Oi k={0.3} /></g>}
      {/* 9 · anh Mừng bước ra chắn trước gánh chuối, mắt nhìn xuống chân; bà cụ đứng trước, gánh trên vai */}
      {has("chan") && <g><g transform="translate(-160 -300) scale(1.3)"><NenCong g="som" /></g><Roi who="mung" x={720} y={1700} s={2.2} e="neutral" mieng="neutral" mat="xuong" o={noi} nhin={-3} cui={6} t={[560, 1300]} gt={-1} />
        <GanhChuoi a={[120, 1300]} b={[460, 1290]} d={260} s={1.1} /><Roi who="thoang" x={300} y={1720} s={2.0} e="neutral" mieng="neutral" nhin={6} cong={8} t={[250, 1310]} p={[350, 1300]} /><Oi k={0.35} /></g>}
      {/* 9b · cận hai người: anh Mừng nhìn xuống chân, bà cụ ngước nhìn mặt anh */}
      {has("mat") && <g><g transform="translate(-500 -800) scale(1.8)"><NenCong g="som" /></g><Roi who="mung" x={780} y={2300} s={3.9} e="neutral" mieng="neutral" mat="xuong" nhin={-4} cui={14} /><Roi who="thoang" x={270} y={2380} s={3.4} e="sad" mieng="sad" nhin={7} dau={-6} cong={6} /><Oi k={0.45} /></g>}
      {/* 10c · bà cụ dựng buồng chuối vào chân trụ phải, vái ba vái về phía ban Chầu (trong cổng) */}
      {has("vai") && (() => { const v = Math.max(0, Math.sin(f / 13)) * 12; return <g><g transform="translate(-520 -520) scale(1.5)"><NenCong g="som" chuoi="dung" /></g><Roi who="thoang" x={640} y={1700} s={2.3} e="neutral" mieng="neutral" mat="xuong" nhin={-6} flip cong={-10 - v} t={[560, 1290 + v * 3]} p={[590, 1290 + v * 3]} /><GanhChuoi a={[900, 1640]} b={[1200, 1640]} d={80} s={0.6} /><HonDa x={1010} y={1650} s={0.7} /><Oi k={0.35} /></g>; })()}
      {/* 11 · bà cụ ngồi bậc đá ngoài cổng cạnh buồng chuối, giở nắm cơm muối vừng */}
      {has("ngoi") && <g><g transform="translate(-700 -700) scale(1.7)"><NenCong g="som" chuoi="dung" /></g><Roi who="thoang" x={460} y={1720} s={2.4} ngoi e="neutral" mieng="neutral" mat="xuong" cong={6} t={[440, 1400]} p={[560, 1400]} /><NamCom x={500} y={1390} s={0.9} /><HonDa x={170} y={1690} s={0.8} /><Oi k={0.35} /></g>}
      {/* 12 · cận bà Mến nói khẽ, mắt nhìn buồng chuối */}
      {has("men") && <g><g transform="translate(-900 -760) scale(1.8)"><NenCong g="som" chuoi="dung" /></g><Roi who="baMen" x={380} y={2300} s={3.8} e="sad" mieng="sad" o={noi} nhin={6} dau={4} /><Oi k={0.4} /></g>}
      {/* 13 · trưa: thằng Nghé ngồi xổm cạnh bà cụ ở bậc ngoài cổng */}
      {has("nghe") && <g><g transform="translate(-700 -700) scale(1.7)"><NenCong g="ngay" chuoi="dung" /></g><Roi who="thoang" x={420} y={1720} s={2.3} ngoi e="neutral" mieng="neutral" nhin={5} cong={6} /><Roi who="nghe" x={700} y={1720} s={1.5} quy e="happy" mieng="neutral" nhin={-5} /><Oi k={0.3} /></g>}
      {/* 13c · anh Mừng trong cổng quát; thằng Nghé chạy vào */}
      {has("quat") && <g><NenCong g="ngay" chuoi="dung" /><Roi who="mung" x={500} y={1290} s={1.6} e="angry" mieng="neutral" nhin={4} p={[680, 900]} /><Roi who="nghe" x={len(f, 0, 50, 860, 600)} y={1360} s={0.95} e="sad" mieng="sad" nhin={-5} flip /><Roi who="thoang" x={900} y={1350} s={1.3} ngoi e="sad" mieng="sad" nhin={-5} cong={6} /><Oi k={0.3} /></g>}
      {/* 16 · chạng vạng lên đèn: khách đông dần; bà Đượm đứng cổng chỉ buồng chuối ở chân cột, nhăn mặt */}
      {has("toi") && <g><NenCong g="toi" chuoi="dung" dong={8} /><Roi who="duom" x={560} y={1300} s={1.6} e="angry" mieng="sad" nhin={6} p={[790, 1080]} /><Roi who="thoang" x={960} y={1380} s={1.3} ngoi e="sad" mieng="sad" mat="xuong" cong={6} />{vach(4).map((_, i) => <Roi key={i} who={KH[(i + 3) % 8]} x={150 + i * 260} y={1750 + (i % 2) * 40} s={1.7} lung />)}<Oi k={0.45} /></g>}
      {/* 16b · cận bà Đượm mỉa, tay hất về phía buồng chuối; anh Mừng đứng sau */}
      {has("duom") && <g><g transform="translate(-700 -700) scale(1.7)"><NenCong g="toi" chuoi="dung" /></g><Roi who="mung" x={240} y={2000} s={2.6} e="sad" mieng="sad" mat="xuong" nhin={4} /><Roi who="duom" x={600} y={2250} s={3.5} e="angry" mieng="sad" o={noi} nhin={5} p={[940, 1540]} /><Oi k={0.45} /></g>}
      {/* 17 · anh Mừng cúi nhấc buồng chuối lên rồi đứng im; bà cụ ngồi bậc dưới ngước nhìn */}
      {has("nhac") && <g><g transform="translate(-520 -520) scale(1.5)"><NenCong g="toi" /></g><Roi who="mung" x={560} y={1640} s={2.3} e="sad" mieng="sad" mat="xuong" nhin={4} cui={8} t={[560, 1330]} p={[650, 1320]} /><BuongChuoi x={605} y={1325} s={0.62} r={len(f, 0, 30, 50, 8)} toi /><Roi who="thoang" x={880} y={1880} s={2.2} ngoi e="sad" mieng="sad" nhin={-6} dau={-10} cong={-6} /><Oi k={0.5} /></g>}
      {/* 19 · thằng Nghé lao ra ôm bà cụ, quay lại nhìn bố, mếu */}
      {has("ngheNoi") && <g><g transform="translate(-200 -560) scale(1.45)"><NenCong g="toi" /></g><Roi who="mung" x={250} y={1500} s={1.9} e="sad" mieng="sad" mat="xuong" /><Roi who="thoang" x={760} y={1760} s={2.2} e="sad" mieng="sad" nhin={-4} cong={10} t={[640, 1400]} p={[700, 1360]} /><Roi who="nghe" x={620} y={1780} s={1.6} e="cry" mat="khoc" mieng="sad" o={noi} nhin={-7} t={[700, 1500]} p={[740, 1480]} />{vach(3).map((_, i) => <QuaChuoi key={i} x={860 + i * 50} y={1800 + i * 12} s={1.2} r={i * 50 - 30} toi />)}<Oi k={0.5} /></g>}
      {/* 20 · anh Mừng đứng giữa cổng, hai tay buông thõng */}
      {has("buong") && <g><NenCong g="toi" dong={6} /><Roi who="mung" x={550} y={1330} s={1.7} e="sad" mieng="sad" mat="xuong" cui={6} /><Oi k={0.55} /></g>}
      {/* 20c · cận anh Mừng cúi mặt */}
      {has("cu") && <g><g transform="translate(-500 -900) scale(1.9)"><NenCong g="toi" /></g><Roi who="mung" x={560} y={2300} s={4.0} e="sad" mieng="sad" mat="xuong" cui={16} nhin={-2} /><Oi k={0.55} /></g>}
      {/* 20d · bà cụ nhặt từng quả bỏ vào quang, dựng buồng chuối lại chân cột */}
      {has("lai") && <g><g transform="translate(-700 -700) scale(1.7)"><NenCong g="toi" chuoi="gay" /></g><Roi who="thoang" x={430} y={1720} s={2.4} e="sad" mieng="sad" mat="xuong" cong={22} t={[560, 1640]} p={[600, 1640]} /><QuaChuoi x={560} y={1660} s={1.3} r={len(f, 0, 60, 30, -60)} /><HonDa x={190} y={1700} s={0.8} /><Oi k={0.5} /></g>}
      {/* 25 · đêm: anh Mừng quỳ trước mẹ, bưng buồng chuối bằng hai tay */}
      {has("quy") && <g><g transform="translate(-520 -560) scale(1.55)"><NenCong g="dem" /></g><Roi who="mungToi" x={420} y={1780} s={2.3} quy e="sad" mieng="sad" mat="xuong" nhin={5} t={[470, 1500]} p={[580, 1490]} /><BuongChuoi x={525} y={1490} s={0.5} gay={5} toi /><Roi who="thoang" x={820} y={1760} s={2.2} ngoi e="sad" mieng="sad" nhin={-6} dau={-4} cong={-6} /><Oi k={0.55} /></g>}
      {/* 25b · anh Mừng bưng buồng chuối qua cổng, bà cụ chống gậy theo sau */}
      {has("qua") && <g><NenCong g="dem" dong={6} /><Roi who="mungToi" x={len(f, 0, 200, 560, 520)} y={1330} s={1.5} lung t={[520, 1080]} p={[610, 1080]} /><BuongChuoi x={len(f, 0, 200, 565, 525)} y={1000} s={0.32} gay={5} toi /><Roi who="thoang" x={len(f, 0, 200, 760, 700)} y={1450} s={1.5} lung cong={10} t={[720, 1260]} gay="t" /><Oi k={0.5} /></g>}
      {/* 29 · sáng hôm sau: khách vây quầy đòi tiền; quầy tháo giấy bóng; chị Xinh cầm lại tiền */}
      {has("doi") && <g><NenCong g="ngay" quay="do" /><Roi who="duom" x={200} y={1290} s={1.35} e="sad" mieng="sad" nhin={5} t={[300, 1100]} /><XapTien x={330} y={1100} s={0.5} /><Roi who="xinh" x={420} y={1560} s={1.9} lung t={[340, 1200]} />{vach(5).map((_, i) => <Roi key={i} who={KH[(i + 1) % 8]} x={560 + i * 120} y={1500 + (i % 2) * 70} s={1.7} lung t={i % 2 ? [500 + i * 120, 1100] : undefined} />)}<Oi k={0.3} /></g>}
      {/* cảnh lời mời: cổng sáng sương vắng người, đẩy chậm */}
      {has("moi") && <g><g transform={`translate(${-60 - f * 0.25} -80) scale(1.12)`}><NenCong g="som" dong={2} /></g><Oi k={0.35} /></g>}
      {/* 31b · gà gáy: bình minh, cổng không ai đứng; trong sân một buồng chuối đã đặt trên bậc đền */}
      {has("ga") && <g><NenCong g="som" quay="het" /><BuongChuoi x={550} y={1000} s={0.2} r={172} /><DaiToi y={1380} h={560} k={0.8} /></g>}
    </g>
  );
};

/* =================== DỐC BẬC ĐÁ (nhìn xuống từ đầu dốc) =================== */
export const NenDoc: React.FC<{ g?: Gio }> = ({ g = "som" }) => {
  const toi = toiG(g), f = useCurrentFrame();
  return <g>
    <Troi g={g === "dem" ? "dem" : g === "toi" ? "toi" : g === "ngay" ? "ngay" : "som"} y={700} mx={260} my={200} />
    {/* núi xa, thung lũng, ruộng bậc thang */}
    {[0, 1, 2].map((k) => <path key={k} d={`M-300 ${560 + k * 70} ${vach(8).map((_, i) => `Q${-200 + i * 200} ${480 + k * 70 - r01(i, k + 11) * 120} ${-100 + i * 200} ${540 + k * 70}`).join(" ")} V1200 H-300Z`} fill={toi ? ["#2A3450", "#222C44", "#1A2236"][k] : ["#A8BCC8", "#8AA4AE", "#6E8E8E"][k]} />)}
    <path d="M-300 780 Q540 740 1380 780 V1300 H-300Z" fill={toi ? "#1E2A26" : "#7A9A5E"} />
    {vach(6).map((_, i) => <path key={i} d={`M-300 ${800 + i * 44} Q${300 + i * 40} ${780 + i * 44} 1380 ${806 + i * 44}`} stroke={toi ? "#16201C" : "#9AB86A"} strokeWidth={5} fill="none" />)}
    {/* rừng keo hai bên dốc */}
    {[-1, 1].map((q) => <g key={q}>{vach(9).map((_, i) => { const x = q < 0 ? -60 + i * 40 : 1140 - i * 40, y = 900 + i * 110; return <g key={i}><path d={`M${x} ${y + 200} V${y}`} stroke={toi ? "#2A2620" : "#E8E2D2"} strokeWidth={10} /><ellipse cx={x} cy={y - 40} rx={110} ry={80} fill={toi ? "#1A261E" : ["#4E7A3A", "#5E8A44", "#3E6A32"][i % 3]} stroke={L} strokeWidth={3} /></g>; })}</g>)}
    {/* sương lưng dốc */}
    {vach(3).map((_, i) => <ellipse key={i} cx={((i * 420 + f * 0.6) % 1600) - 260} cy={900 + i * 60} rx={420} ry={40} fill={toi ? "#3A4462" : "#F4F6F4"} opacity={g === "som" ? 0.5 : 0.25} />)}
    {/* dốc bậc đá: gần (đáy khung) rộng, xa (giữa khung) hẹp */}
    <BacDa x0={540} y0={2050} w0={1100} x1={560} y1={820} w1={220} n={16} toi={toi} />
    {/* lan can sắt sơn đỏ bên trái dốc */}
    <path d="M-40 1900 L455 830" stroke={L} strokeWidth={16} /><path d="M-40 1900 L455 830" stroke={toi ? "#5A2420" : "#C03A2A"} strokeWidth={9} />{vach(7).map((_, i) => { const t = i / 6, x = -40 + 495 * t, y = 1900 - 1070 * t; return <path key={i} d={`M${x} ${y} V${y + 90 - t * 60}`} stroke={toi ? "#5A2420" : "#C03A2A"} strokeWidth={8 - t * 4} />; })}
  </g>;
};
const Doc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const nhun = Math.abs(Math.sin(f / 7)) * 6;
  return (
    <g>
      {/* 2c · một bà cụ gánh buồng chuối leo dốc (xa), người đi lễ hai bên */}
      {has("tom") && <g><NenDoc g="som" /><Roi who="thoang" x={600} y={1460 - len(f, 0, 200, 0, 60)} s={1.2} e="neutral" mieng="neutral" mat="xuong" cong={10} t={[550, 1150]} /><GanhChuoi a={[460, 1120 - len(f, 0, 200, 0, 60)]} b={[720, 1110 - len(f, 0, 200, 0, 60)]} d={170} s={0.75} nhun={nhun} />{[[280, 1200, 0], [820, 1300, 1], [380, 1700, 2]].map(([x, y, i]) => <Roi key={i} who={KH[i + 2]} x={x} y={y} s={0.9 + i * 0.4} e="neutral" mieng="neutral" nhin={i === 1 ? -4 : 4} />)}<Oi k={0.3} /></g>}
      {/* 4 · sáng rằm sương núi: người đi lễ nối nhau leo lên; bà Mến chống gậy, chị Xinh xách làn (gần) */}
      {has("len") && <g><NenDoc g="som" />{vach(5).map((_, i) => <Roi key={i} who={KH[i]} x={460 + (i % 2) * 180} y={950 + i * 70} s={0.45 + i * 0.12} e="neutral" mieng="neutral" mat="xuong" />)}<Roi who="baMen" x={360} y={1720} s={2.1} e="neutral" mieng="neutral" mat="xuong" t={[260, 1500]} gay="t" cong={4} /><Roi who="xinh" x={700} y={1760} s={2.2} e="neutral" mieng="neutral" nhin={-3} p={[820, 1480]} /><LanLe x={820} y={1600} s={0.6} /><Oi k={0.3} /></g>}
      {/* 4b · nghỉ chân giữa dốc: chị Xinh ngước nhìn lên đền, tay đặt lên ngực; dưới xa là rừng keo */}
      {has("nghi") && <g><g transform="translate(-300 -300) scale(1.4)"><NenDoc g="som" /></g><Roi who="xinh" x={560} y={2250} s={3.6} e="sad" mieng="neutral" nhin={2} dau={-8} t={[540, 1500]} /><LanLe x={880} y={2000} s={0.9} /><Oi k={0.35} /></g>}
      {/* 8 · bà cụ gánh lên tới bậc cuối (gần máy): đầu trước buồng chuối, đầu sau hòn đá */}
      {has("cu") && <g><NenDoc g="som" />{vach(3).map((_, i) => <Roi key={i} who={KH[i + 4]} x={480 + i * 120} y={1000 + i * 50} s={0.5 + i * 0.1} e="neutral" mat="xuong" />)}<GanhChuoi a={[300, 1360 + nhun / 2]} b={[800, 1350 + nhun / 2]} d={260} s={1.15} nhun={nhun} /><Roi who="thoang" x={560} y={1760} s={2.1} e="neutral" mieng="neutral" mat="xuong" cong={10} t={[500, 1370]} p={[640, 1360]} /><Oi k={0.3} /></g>}
      {/* 18 · chạng vạng: buồng chuối lăn mấy bậc đá, mấy quả gãy văng; tay bà Đượm vừa quăng ở tiền cảnh */}
      {has("lan") && (() => { const t = Math.min(1, f / 70), y = 1300 + t * 0, x = 560; return <g><NenDoc g="toi" /><BuongChuoi x={x + Math.sin(t * 9) * 40} y={1250 - t * 280} s={0.55 - t * 0.25} r={t * 540} toi />{vach(4).map((_, i) => <QuaChuoi key={i} x={500 + i * 60 + t * (i - 1.5) * 120} y={1150 - t * 160 + Math.sin(t * 6 + i) * 40} s={1.4 - t * 0.5} r={t * 300 + i * 80} toi />)}<Roi who="duom" x={300} y={2350} s={3.4} lung t={[520 + (1 - t) * -80, 1380 - t * 40]} /><Oi k={0.45} /></g>; })()}
      {/* 18b · bà cụ chống tay đứng dậy, lần xuống bậc nhặt */}
      {has("nhat") && <g><g transform="translate(-200 -200) scale(1.25)"><NenDoc g="toi" /></g><Roi who="thoang" x={560} y={1700} s={2.1} quy e="sad" mieng="sad" mat="xuong" nhin={3} cong={len(f, 0, 60, 18, 8)} t={[440, 1650]} p={[690, 1640]} /><BuongChuoi x={820} y={1560} s={0.3} r={100} gay={5} toi />{vach(3).map((_, i) => <QuaChuoi key={i} x={380 + i * 160} y={1680 + (i % 2) * 20} s={1.1} r={-70 + i * 60} toi />)}<Oi k={0.5} /></g>}
      {/* 31 · rằm tháng Hai: anh Mừng gánh chuối lên dốc (đầu sau hòn đá), bà cụ chống gậy đi trước, thằng Nghé chạy theo */}
      {has("ram") && <g><NenDoc g="ngay" /><Roi who="thoang" x={440} y={1400 - len(f, 0, 240, 0, 40)} s={1.3} e="neutral" mieng="neutral" cong={10} t={[380, 1150]} gay="t" /><Roi who="nghe" x={780} y={1500 - len(f, 0, 240, 0, 40)} s={1.0} e="happy" mieng="neutral" nhin={-4} />
        <GanhChuoi a={[300, 1440 + nhun / 2]} b={[820, 1430 + nhun / 2]} d={250} s={1.15} nhun={nhun} /><Roi who="mung" x={560} y={1800} s={2.2} e="neutral" mieng="neutral" mat="xuong" t={[490, 1450]} p={[640, 1440]} /><Oi k={0.25} /></g>}
      {/* cảnh lời mời: dốc vắng, sương chiều */}
      {has("moi") && <g><g transform={`translate(${-200 - f * 0.3} -200) scale(1.25)`}><NenDoc g="som" /></g><Oi k={0.35} /></g>}
    </g>
  );
};

/* =================== CẬN QUẦY LỄ =================== */
const NenQuay: React.FC<{ g?: Gio }> = ({ g = "som" }) => {
  const toi = toiG(g);
  return <g>
    <Nen c={toi ? ["#1A1E2A", "#2A2A34"] : ["#C8D4D8", "#E8E8DE"]} y={1300} />
    <g transform="translate(-200 -400) scale(1.5)"><DoiRung y={900} g={g} suong={0.5} /></g>
    {/* mái tôn xanh, khung sắt */}
    <path d="M-300 120 L1380 60 L1380 220 L-300 260Z" fill={toi ? "#2A4A5A" : "#3A8AA8"} stroke={L} strokeWidth={8} />{vach(14).map((_, i) => <path key={i} d={`M${-280 + i * 120} ${252 - i * 3} l10 -120`} stroke={toi ? "#1E3440" : "#2A6A84"} strokeWidth={6} />)}
    <rect x={40} y={240} width={26} height={1500} fill="#6A6E76" stroke={L} strokeWidth={6} />
    {/* kệ đỏ, mâm bọc giấy bóng xếp tầng sau lưng người bán */}
    <rect x={80} y={760} width={1100} height={26} fill="#B8241E" stroke={L} strokeWidth={5} /><rect x={80} y={420} width={1100} height={22} fill="#B8241E" stroke={L} strokeWidth={5} />
    {[200, 420, 640, 860].map((c, i) => <MamBong key={c} x={c} y={760} s={0.78} cao={1} i={i} toi={toi} />)}{[300, 560, 820].map((c, i) => <MamBong key={`b${c}`} x={c} y={420} s={0.58} cao={0.7} i={i + 4} toi={toi} />)}
    <BienGia x={830} y={300} s={0.95} r={3} toi={toi} />
    {/* mặt quầy phủ khăn đỏ, xấp vàng mã, hộp hương */}
    <path d="M-300 1240 H1380 V1300 H-300Z" fill="#9A1A16" stroke={L} strokeWidth={6} /><path d="M-300 1300 H1380 V2300 H-300Z" fill="#7A1412" /><path d="M-300 1270 H1380" stroke="#E8B83A" strokeWidth={6} />
    {vach(4).map((_, i) => <rect key={i} x={60 + i * 10} y={1200 - i * 12} width={110} height={30} fill={i % 2 ? "#F2C83A" : "#E83A2A"} stroke={L} strokeWidth={3} />)}
    <rect x={900} y={1150} width={140} height={90} fill="#C8302A" stroke={L} strokeWidth={4} /><Chu x={970} y={1206} s={22} c="#F6D24A" a="middle" b={800}>HƯƠNG</Chu>
  </g>;
};
const Quay: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Quay", variant);
  return (
    <g>
      {/* 2 · cận quầy: mâm bọc giấy bóng xếp tầng, biển "MÂM LỄ CHẦU 5.000.000Đ"; bà Đượm sau quầy đếm tiền */}
      {has("tom") && <g><NenQuay g="ngay" /><Roi who="duom" x={420} y={1520} s={2.0} e="happy" mieng="happy" mat="xuong" t={[380, 1200]} p={[500, 1190]} /><XapTien x={440} y={1190} s={0.7} /><MamBong x={760} y={1250} s={1.0} cao={1.1} i={2} /><Oi k={0.25} /></g>}
      {/* 6 · bà Đượm cười, vén giấy bóng cho xem mâm; chị Xinh đứng ngoài quầy (nghiêng) */}
      {has("duom") && <g><NenQuay g="som" /><Roi who="duom" x={360} y={1560} s={2.2} e="happy" mieng="neutral" o={noi} nhin={5} p={[620, 1060]} /><MamBong x={640} y={1250} s={1.05} cao={1.1} i={1} /><path d={`M560 ${1050 - Math.sin(f / 12) * 6} q60 -40 120 -10`} stroke="#F4FAFF" strokeWidth={6} fill="none" opacity={0.8} /><Roi who="xinh" x={960} y={2050} s={2.8} e="neutral" mieng="neutral" nhin={-6} /><Oi k={0.3} /></g>}
      {/* 6b · chị Xinh nhìn con gà trong làn, rồi rút tiền đưa qua quầy */}
      {has("tra") && (() => { const a = 70; return <g><NenQuay g="som" /><Roi who="duom" x={300} y={1560} s={2.0} e="happy" mieng="happy" nhin={5} p={[530, 1330]} /><Roi who="xinh" x={760} y={2000} s={2.8} e="sad" mieng="sad" mat={f < a ? "xuong" : "mo"} nhin={-5} t={[f < a ? 720 : 590, f < a ? 1760 : 1400]} /><LanLe x={900} y={1900} s={0.8} />{f >= a && <XapTien x={565} y={1360} s={0.6} r={-10} />}<Oi k={0.3} /></g>; })()}
    </g>
  );
};

/* =================== SAU QUẦY: BÃI ĐẤT, XE CHỢ, MỎM ĐÁ =================== */
const NenSau: React.FC = () => <g>
  <Troi g="ngay" y={900} mx={820} my={220} />
  <DoiRung y={980} g="ngay" suong={0.25} />
  {/* đường bê tông mới lên tới bãi, bãi đất đỏ */}
  <path d="M-300 960 H1380 V2300 H-300Z" fill="#B87A52" />
  <path d="M380 960 L700 960 L1100 2300 L-100 2300Z" fill="#B8B4A8" stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${540 + i * 6} ${1000 + i * 220} v120`} stroke="#E8E4D8" strokeWidth={8 + i * 2} />)}
  {/* mặt sau quầy: tôn quây, can nước, sọt rác giấy bóng */}
  <path d="M-300 600 H300 V1300 H-300Z" fill="#6A8A9A" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M${-280 + i * 72} 600 V1300`} stroke="#4A6A7A" strokeWidth={5} />)}
  <path d="M-300 560 L320 600 L320 640 L-300 610Z" fill="#3A8AA8" stroke={L} strokeWidth={6} />
  <g transform="translate(220 1300)"><rect x={-40} y={-120} width={80} height={120} rx={10} fill="#3A6AC8" stroke={L} strokeWidth={5} /><rect x={-14} y={-140} width={28} height={22} fill="#2A2A30" /></g>
  <g transform="translate(60 1330)"><path d="M-70 0 L-80 -120 H80 L70 0Z" fill="#4A4A50" stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <path key={i} d={`M${-60 + i * 30} -120 q10 -30 24 -10`} stroke="#F4FAFF" strokeWidth={4} fill="none" opacity={0.7} />)}</g>
</g>;
const Sau: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 14 · quá trưa: xe tải nhỏ từ chợ huyện lùi vào sau quầy; bà Đượm đứng chờ */}
      {has("xe") && <g><NenSau /><XeChoDuoi x={640} y={len(f, 0, 120, 1500, 1640)} s={len(f, 0, 120, 0.8, 0.95)} /><Roi who="duom" x={200} y={1700} s={2.0} e="neutral" mieng="neutral" nhin={6} p={[340, 1300]} /><Oi k={0.25} /></g>}
      {/* 14b · dỡ hàng: thùng giấy CHUỐI, hộp xôi đóng sẵn, gà luộc bọc nilon; người lái xe chuyền xuống, bà Đượm đếm */}
      {has("do") && <g><NenSau /><XeChoDuoi x={700} y={1600} s={0.95} /><Roi who="taiXe" x={460} y={1720} s={2.0} e="neutral" mieng="neutral" nhin={-4} t={[400, 1340]} p={[520, 1330]} /><ThungGiay x={460} y={1370} s={0.75} /><ThungGiay x={170} y={1760} s={0.9} /><ThungGiay x={330} y={1830} s={0.8} chu="XÔI" />{[0, 1, 2].map((i) => <HopXoi key={i} x={120 + i * 110} y={1600} s={0.8} />)}<GaNilon x={600} y={1820} s={0.9} /><Roi who="duom" x={150} y={1560} s={1.7} e="neutral" mieng="neutral" mat="xuong" nhin={4} t={[220, 1290]} /><Oi k={0.25} /></g>}
      {/* 14c · bà Mến ngồi trên mỏm đá phía trên, nhìn xuống chiếc xe đang dỡ (bà to ở tiền cảnh trái) */}
      {has("men") && <g><g transform="translate(300 300) scale(0.75)"><NenSau /><XeChoDuoi x={700} y={1600} s={0.95} /><ThungGiay x={300} y={1760} s={0.9} /><GaNilon x={480} y={1800} s={0.9} /></g>
        <path d="M-300 1500 Q100 1380 420 1460 Q560 1520 540 1700 L540 2300 H-300Z" fill="#7A766C" stroke={L} strokeWidth={8} />{vach(8).map((_, i) => <path key={i} d={`M${-200 + i * 90} ${1520 + (i % 3) * 60} l60 -20`} stroke="#5A564E" strokeWidth={5} />)}
        <Roi who="baMen" x={230} y={1600} s={2.4} ngoi e="neutral" mieng="neutral" nhin={6} dau={6} t={[200, 1320]} p={[300, 1320]} /><Oi k={0.3} /></g>}
    </g>
  );
};

/* =================== RỪNG SAU ĐỀN (chim) =================== */
const NenRung: React.FC = () => <g>
  <Troi g="som" y={1000} mx={300} my={260} />
  <DoiRung y={1300} g="som" suong={0.55} />
  {/* mái đền đỏ ló dưới tán */}
  <g transform="translate(860 1420)"><rect x={-200} y={-10} width={400} height={140} fill="#E8C878" stroke={L} strokeWidth={6} /><path d="M-280 0 Q-250 -20 -230 -60 L-170 -150 H170 L230 -60 Q250 -20 280 0 Q240 -6 210 -20 H-210 Q-240 -6 -280 0Z" fill="#B8301E" stroke={L} strokeWidth={6} />{vach(9).map((_, i) => <path key={i} d={`M${-160 + i * 40} -146 L${-200 + i * 50} -22`} stroke="#8A2416" strokeWidth={4} />)}<path d="M-180 -150 H180" stroke={L} strokeWidth={12} /><path d="M-190 -152 q-20 -30 -6 -40 M190 -152 q20 -30 6 -40" stroke={L} strokeWidth={8} fill="none" /><circle cy={-170} r={14} fill="#E8B83A" stroke={L} strokeWidth={4} /></g>
  <path d="M-300 1500 H1380 V2300 H-300Z" fill="#3E6A44" />{vach(30).map((_, i) => <circle key={i} cx={r01(i, 41) * 1300 - 100} cy={1520 + r01(i, 42) * 500} r={60 + r01(i, 43) * 50} fill={["#3E6A3A", "#4E7A44", "#2E5A32"][i % 3]} stroke={L} strokeWidth={3} />)}
  {/* thân cây to bên trái */}
  <path d="M40 2300 Q60 1200 120 200 L-60 200 Q-100 1200 -140 2300Z" fill="#5A4636" stroke={L} strokeWidth={8} />{vach(6).map((_, i) => <path key={i} d={`M${-40 + i * 24} 2200 q10 -800 ${i * 6} -1900`} stroke="#3E2E22" strokeWidth={4} fill="none" />)}
</g>;
const Rung: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  return (
    <g>
      {/* 10 · cả quả đồi sau đền ríu rít: chim chuyền cành, mỏ hót */}
      {has("hot") && <g><NenRung /><CanhChim x={40} y={700} w={760} n={6} hot s={1.15} /><CanhChim x={1180} y={1150} w={600} n={4} hot flip /><CanhChim x={60} y={1380} w={480} n={3} hot s={0.9} /><Oi k={0.25} /></g>}
      {/* 10b · im bặt: chim đứng im trên cành; bà Mến (tiền cảnh) ngẩng lên */}
      {has("im") && <g><NenRung /><CanhChim x={40} y={700} w={760} n={6} s={1.15} /><CanhChim x={1180} y={1150} w={600} n={4} flip /><Roi who="baMen" x={760} y={2500} s={3.8} e="surprised" mat="to" mieng="neutral" nhin={-4} dau={-12} /><rect x={-300} y={-300} width={1680} height={2600} fill="#1A2030" opacity={0.18} /><Oi k={0.4} /></g>}
      {/* 10d · vái xong, chim kêu lại */}
      {has("lai") && <g><NenRung /><CanhChim x={40} y={760} w={760} n={6} hot s={1.15} /><CanhChim x={1180} y={1180} w={600} n={4} hot flip /><Roi who="baMen" x={300} y={2500} s={3.6} e="neutral" mieng="neutral" nhin={5} dau={-8} /><Oi k={0.3} /></g>}
    </g>
  );
};

/* =================== PHỐ THỊ TRẤN: NHÀ XÂY DỞ =================== */
const Thi: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  return (
    <g>
      {/* 30 · căn nhà ống xây dở: tường gạch trần, cột thép chờ, tấm bìa "BÁN NHÀ" kèm số điện thoại; anh Mừng đứng trước */}
      {has("ban") && <g>
        <Troi g="ngay" y={1100} mx={900} my={240} />
        {/* nhà hai bên đã xong: sơn vàng, xanh */}
        <rect x={-300} y={300} width={460} height={1100} fill="#E8C86A" stroke={L} strokeWidth={6} />{[420, 760, 1100].map((y) => <rect key={y} x={-40} y={y} width={150} height={170} fill="#6A8AA8" stroke={L} strokeWidth={5} />)}
        <rect x={880} y={360} width={500} height={1040} fill="#8AB8B0" stroke={L} strokeWidth={6} />{[480, 800].map((y) => <g key={y}><rect x={930} y={y} width={180} height={200} fill="#4A6A7A" stroke={L} strokeWidth={5} /><path d={`M920 ${y + 210} H1120`} stroke="#2A2A30" strokeWidth={8} /></g>)}
        {/* nhà xây dở ở giữa */}
        <rect x={160} y={420} width={720} height={980} fill="#B85A3A" stroke={L} strokeWidth={6} />
        {vach(24).map((_, r) => <path key={r} d={`M160 ${440 + r * 40} H880`} stroke="#8A3E26" strokeWidth={3} />)}
        {vach(24).map((_, r) => vach(6).map((_, c) => <path key={`${r}-${c}`} d={`M${200 + c * 120 + (r % 2) * 60} ${440 + r * 40} v-40`} stroke="#8A3E26" strokeWidth={3} />))}
        {[[280, 560], [600, 560], [280, 920], [600, 920]].map(([x, y], i) => <rect key={i} x={x} y={y} width={180} height={220} fill="#2A2420" stroke={L} strokeWidth={5} />)}
        <path d="M160 820 H880 M160 1180 H880" stroke="#9A9A94" strokeWidth={22} />
        {[200, 520, 840].map((c) => <g key={c}>{[0, 1, 2].map((k) => <path key={k} d={`M${c + k * 10} 420 V320`} stroke="#5A4A44" strokeWidth={4} />)}</g>)}
        <g transform="translate(700 1050) rotate(4)"><rect x={-130} y={-90} width={260} height={180} fill="#D8C4A0" stroke={L} strokeWidth={5} /><Chu x={0} y={-16} s={44} c="#C8241E" a="middle" b={800}>BÁN NHÀ</Chu><Chu x={0} y={48} s={26} c="#1E2A4A" a="middle" b={700}>09xx.xxx.xxx</Chu></g>
        {/* vỉa hè, cát, gạch xếp */}
        <path d="M-300 1400 H1380 V2300 H-300Z" fill="#A8A49A" /><path d="M-300 1400 H1380" stroke={L} strokeWidth={6} />
        <path d="M720 1500 Q860 1380 1000 1500Z" fill="#D8C08A" stroke={L} strokeWidth={4} /><g transform="translate(120 1480)">{vach(12).map((_, i) => <rect key={i} x={(i % 4) * 46} y={-Math.floor(i / 4) * 24} width={44} height={22} fill="#B85A3A" stroke={L} strokeWidth={2.4} />)}</g>
        {/* xe máy dựng vỉa hè */}
        <g transform="translate(930 1640)"><circle cx={-90} cy={-40} r={40} fill="#1E1E24" stroke={L} strokeWidth={5} /><circle cx={90} cy={-40} r={40} fill="#1E1E24" stroke={L} strokeWidth={5} /><path d="M-90 -40 L-50 -140 M-70 -100 L70 -96 L90 -40" stroke="#8A2A2A" strokeWidth={14} fill="none" /><rect x={-30} y={-140} width={110} height={24} rx={10} fill="#1E1E24" /></g>
        <Roi who="mung" x={400} y={1800} s={2.4} e="sad" mieng="sad" mat="xuong" nhin={4} cui={6} /><Oi k={0.3} /></g>}
    </g>
  );
};

/* =================== VƯỜN CHUỐI DƯỚI BẢN =================== */
const CayChuoi: React.FC<{ x: number; y: number; s?: number; i?: number; buong?: boolean }> = ({ x, y, s = 1, i = 0, buong }) => { const f = useCurrentFrame(); return (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-34 0 Q-30 -300 -16 -520 H16 Q30 -300 34 0Z" fill="#7A9A4A" stroke={L} strokeWidth={6} /><path d="M-10 -20 Q-8 -260 0 -500" stroke="#5A7A34" strokeWidth={4} fill="none" />
    {vach(6).map((_, k) => { const a = -150 + k * 60 + Math.sin(f / 30 + i + k) * 4; return <g key={k} transform={`translate(0 -500) rotate(${a})`}><path d="M0 0 Q140 -60 300 -10 Q140 50 0 0Z" fill={["#4E8A3A", "#5E9A44", "#3E7A32"][k % 3]} stroke={L} strokeWidth={4} /><path d="M0 0 Q150 -10 300 -10" stroke="#2E5A24" strokeWidth={3} fill="none" />{vach(5).map((_, j) => <path key={j} d={`M${50 + j * 50} -4 l10 ${j % 2 ? -36 : 30}`} stroke="#2E5A24" strokeWidth={2} />)}</g>; })}
    {buong && <BuongChuoi x={30} y={-460} s={0.5} r={-10} />}
  </g>
); };
const Vuon: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  return (
    <g>
      {/* 30b · vườn chuối dưới bản: anh Mừng cuốc đất trồng cây chuối con, bà cụ ngồi bên vun gốc */}
      {has("trong") && <g>
        <Troi g="ngay" y={1000} mx={820} my={260} />
        <DoiRung y={1050} g="ngay" suong={0.35} />
        {/* nhà sàn gỗ xa */}<g transform="translate(860 1020)"><path d="M-160 0 V-120 H160 V0" fill="#7A5A3A" stroke={L} strokeWidth={5} /><path d="M-200 -120 L0 -230 L200 -120Z" fill="#6A5A4A" stroke={L} strokeWidth={5} />{[-130, -40, 50, 140].map((c) => <path key={c} d={`M${c} 0 V80`} stroke={L} strokeWidth={8} />)}</g>
        <path d="M-300 1080 H1380 V2300 H-300Z" fill="#8A6A44" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1140 + i * 90} Q540 ${1120 + i * 90} 1380 ${1144 + i * 90}`} stroke="#6A4E30" strokeWidth={5} fill="none" />)}
        <CayChuoi x={120} y={1300} s={1.1} i={0} buong /><CayChuoi x={980} y={1260} s={0.9} i={2} /><CayChuoi x={760} y={1120} s={0.6} i={3} />
        <Roi who="mung" x={600} y={1760} s={2.2} e="neutral" mieng="neutral" mat="xuong" cui={10} t={[520, 1420]} p={[640, 1460]} />
        <path d="M520 1420 L700 1720" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M520 1420 L700 1720" stroke="#A8844E" strokeWidth={8} strokeLinecap="round" /><path d="M680 1700 l50 10 l-10 40 l-60 -10Z" fill="#6A6E76" stroke={L} strokeWidth={4} />
        <g transform="translate(380 1700)"><path d="M0 0 Q-4 -120 0 -200" stroke="#7A9A4A" strokeWidth={22} /><path d="M0 -200 Q60 -260 110 -230 Q60 -210 0 -200 Q-50 -270 -100 -250 Q-50 -220 0 -200" fill="#5E9A44" stroke={L} strokeWidth={4} /></g>
        <Roi who="thoang" x={260} y={1780} s={1.9} ngoi e="happy" mieng="neutral" nhin={5} cong={8} t={[340, 1700]} /><Oi k={0.25} /></g>}
    </g>
  );
};

export const NGOAI_BG: Record<string, BgTap> = {
  leCongCong: {
    label: "Cổng đền trên đồi miền núi (đền Khe Mây, dựng): hai trụ bê tông quét vôi vàng, xà biển chữ, trong khe cổng là sân và đền mái bê tông sơn đỏ; quầy lễ bọc giấy bóng sát trụ trái, biển giá, loa; bậc đá dưới chân; đồi rừng sau; người vẽ sẵn (đứng sân y≈1290, người gần y≈1700–2300)",
    outdoor: true,
    variants: { tom: "ban ngày, người trông đền dang tay chắn người xách làn xôi", som: "sáng sương, quầy và người trông đền, khách lên tới", nhin: "gần: người trông đền nhìn làn lễ, lắc đầu", mung: "cận người trông đền cầm sổ", gach: "gạch sổ, người bưng mâm qua cổng", chan: "chắn trước gánh chuối", mat: "cận hai người: một nhìn xuống, một ngước nhìn", vai: "bà cụ dựng buồng chuối chân trụ, vái", ngoi: "bà cụ ngồi bậc ăn nắm cơm", men: "cận bà Mến nói khẽ", nghe: "trưa, đứa bé ngồi xổm cạnh bà cụ", quat: "người trông đền quát, đứa bé chạy vào", toi: "chạng vạng lên đèn, chủ quầy chỉ buồng chuối", duom: "cận chủ quầy mỉa", nhac: "nhấc buồng chuối rồi đứng im", ngheNoi: "đứa bé ôm bà cụ, quay lại mếu", buong: "người trông đền đứng một mình giữa cổng", cu: "cận người trông đền cúi mặt", lai: "bà cụ nhặt quả, dựng buồng chuối lại", quy: "đêm, quỳ bưng buồng chuối", qua: "đêm, bưng buồng chuối qua cổng", doi: "sáng sau, khách đòi tiền, quầy dỡ", moi: "cổng sáng sương vắng (cảnh lời mời)", ga: "bình minh cổng vắng (gà gáy), dải tối sau chữ", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Cong variant={v} />,
  },
  leCongDoc: {
    label: "Đầu dốc bậc đá nhìn xuống: dốc đá ong rêu, lan can sắt đỏ, rừng keo hai bên, thung lũng ruộng bậc thang và núi xa sương; người leo lên phía máy",
    outdoor: true,
    variants: { tom: "bà cụ gánh chuối leo xa", len: "sáng sương, người đi lễ nối nhau, hai người gần", nghi: "cận nghỉ chân ngước nhìn lên", cu: "bà cụ gánh chuối lên bậc cuối (gần)", lan: "chạng vạng, buồng chuối lăn xuống bậc", nhat: "bà cụ lần xuống nhặt", ram: "người con gánh chuối lên, bà cụ đi trước, đứa bé", moi: "dốc vắng sương (cảnh lời mời)" },
    render: (v) => <Doc variant={v} />,
  },
  leCongQuay: {
    label: "Cận quầy lễ cổng đền: mái tôn xanh, kệ đỏ xếp mâm bọc giấy bóng lấp lánh, biển MÂM LỄ CHẦU 5.000.000Đ, mặt quầy khăn đỏ, vàng mã, hộp hương; người bán sau quầy",
    variants: { tom: "chủ quầy đếm tiền", duom: "chủ quầy vén giấy bóng mời", tra: "khách nhìn làn lễ rồi đưa tiền", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Quay variant={v} />,
  },
  leCongSau: {
    label: "Sau quầy lễ: bãi đất đỏ, đường bê tông lên đồi, mặt sau quầy quây tôn, can nước, sọt giấy bóng; xe tải nhỏ mui bạt lùi vào dỡ thùng chuối, hộp xôi, gà luộc bọc nilon",
    outdoor: true,
    variants: { xe: "xe tải lùi vào", do: "dỡ hàng, chủ quầy đếm", men: "bà Mến ngồi mỏm đá nhìn xuống xe" },
    render: (v) => <Sau variant={v} />,
  },
  leCongRung: {
    label: "Rừng trên đồi sau đền: thân cây to, cành ngang có chim chích đậu, mái đền đỏ ló dưới tán, sương sớm",
    outdoor: true,
    variants: { hot: "chim hót nhún nhảy", im: "chim đứng im, bà Mến ngẩng lên", lai: "chim kêu lại" },
    render: (v) => <Rung variant={v} />,
  },
  leCongThi: {
    label: "Phố thị trấn: nhà ống xây dở tường gạch trần, cột thép chờ, tấm bìa BÁN NHÀ, hai nhà bên đã sơn, vỉa hè, gạch xếp, xe máy",
    outdoor: true,
    variants: { ban: "người đứng trước nhà bán" },
    render: (v) => <Thi variant={v} />,
  },
  leCongVuon: {
    label: "Vườn chuối dưới bản: đất nâu, cây chuối có buồng, nhà sàn gỗ xa, đồi rừng; người cuốc đất trồng chuối con",
    outdoor: true,
    variants: { trong: "con cuốc đất, mẹ ngồi vun gốc" },
    render: (v) => <Vuon variant={v} />,
  },
};
export { SoGach, MamBong };
export type { P2 };
