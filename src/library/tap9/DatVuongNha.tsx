import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanGiaTien, ChauCay, Chu, DaiToi, DienThoai, Gach, GiayTay, HopDong, ManNhom, Nen, Oi, PhongBi, Quang, r01, SoTK, TEN, Troi, useHas, VaiGap, XeMay, XeTai } from "./DatVuongChung";
import { GheNhua } from "./OngTheChung";
import { L, len, Roi, useNoi, vach } from "./DatVuongNguoi";

/* NHÀ ÔNG TIỀM (thị trấn, dựng): nhà ống hai tầng mặt tiền sơn vàng nhạt, ban công lan can sắt, hiên mái tôn xanh có cột, cửa sắt sơn xanh lá;
 * sân gạch đỏ, chiếc XE TẢI CŨ phủ bạt xanh dương đỗ trong sân, cổng sắt, xe máy, ghế nhựa đỏ, chậu cây. Trong nhà: tường sơn xanh ngọc nhạt, ban thờ gia tiên
 * treo tường (hai ảnh ông bà), bộ bàn ghế gỗ, ti vi, lịch; bếp gạch men trắng, bàn ăn, bóng đèn sợi đốt. Bảng màu: xi măng xám, vàng nhạt, xanh tôn, đỏ gạch. */
type G = "ngay" | "chieu" | "toi" | "som";
/** mặt tiền nhìn từ sân (nhà x 40–1040, hiên y ~ 1180, sân từ y 1250) */
export const San: React.FC<{ g?: G; xe?: boolean; cat?: boolean }> = ({ g = "ngay", xe = true, cat }) => {
  const f = useCurrentFrame(), toi = g === "toi", k = (a: string, b: string) => (toi ? b : a);
  return <g>
    <Troi g={g === "toi" ? "dem" : g === "som" ? "som" : g === "chieu" ? "chieu" : "ngay"} y={1000} mx={toi ? 900 : 860} my={toi ? 160 : 140} />
    {/* nhà hàng xóm hai bên */}<rect x={-300} y={260} width={360} height={1000} fill={k("#C8C0B0", "#2A2830")} stroke={L} strokeWidth={6} /><rect x={1020} y={180} width={360} height={1080} fill={k("#D8C8B8", "#2E2A30")} stroke={L} strokeWidth={6} />
    {/* tầng hai */}<rect x={60} y={150} width={960} height={600} fill={k("#E8D8A0", "#4A4436")} stroke={L} strokeWidth={8} /><rect x={60} y={150} width={960} height={40} fill={k("#C8B880", "#3A3428")} />
    <rect x={300} y={260} width={480} height={330} fill={k("#6A8AA0", "#1A2230")} stroke={L} strokeWidth={6} />{[460, 620].map((x) => <path key={x} d={`M${x} 260 V590`} stroke={L} strokeWidth={6} />)}{toi && <rect x={306} y={266} width={150} height={318} fill="#F8D890" opacity={0.5} />}
    <path d="M80 600 H1000 V700 H80Z" fill="none" stroke={L} strokeWidth={6} />{vach(23).map((_, i) => <path key={i} d={`M${100 + i * 40} 604 V700`} stroke={L} strokeWidth={4} />)}<path d="M80 600 H1000" stroke={L} strokeWidth={10} />
    {/* tầng một + hiên mái tôn */}<rect x={60} y={750} width={960} height={450} fill={k("#E2D296", "#433E30")} stroke={L} strokeWidth={8} />
    <rect x={340} y={830} width={400} height={370} fill={k("#3E7A4E", "#1E3A26")} stroke={L} strokeWidth={6} />{[440, 540, 640].map((x) => <path key={x} d={`M${x} 830 V1200`} stroke={k("#2E5A3A", "#122A1A")} strokeWidth={5} />)}{toi && <rect x={346} y={836} width={388} height={358} fill="#FFD890" opacity={0.35} />}
    <rect x={120} y={860} width={160} height={200} fill={k("#8AA8B8", "#20283A")} stroke={L} strokeWidth={5} /><rect x={800} y={860} width={160} height={200} fill={k("#8AA8B8", "#20283A")} stroke={L} strokeWidth={5} />
    <path d="M20 720 L1060 720 L1100 790 L-20 790Z" fill={k("#4A7AA8", "#1E3048")} stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M${20 + i * 80} 722 L${-10 + i * 82} 788`} stroke={k("#3A6A98", "#14243A")} strokeWidth={4} />)}
    {[60, 1020].map((x) => <rect key={x} x={x - 14} y={790} width={28} height={410} fill={k("#D8D0C0", "#3A3630")} stroke={L} strokeWidth={5} />)}
    {toi && <g><rect x={480} y={800} width={120} height={14} rx={7} fill="#F8FCFF" /><Quang x={540} y={860} r={520} k={0.55} c="#E8F4FF" /></g>}
    <path d="M30 1200 H1050 V1250 H30Z" fill={k("#B8B0A0", "#3A3630")} stroke={L} strokeWidth={6} />
    <ChauCay x={110} y={1200} s={0.7} /><ChauCay x={980} y={1200} s={0.6} /><g transform="translate(880 1200) scale(0.55)"><GheNhua x={0} y={0} s={1} c="#C8302A" /></g>
    {/* sân gạch đỏ */}<path d="M-300 1250 H1380 V2300 H-300Z" fill={k("#B86848", "#4A2E24")} />{vach(12).map((_, i) => <path key={i} d={`M${-800 + i * 220} 2300 L${200 + i * 70} 1250`} stroke={k("#9A5438", "#3A221A")} strokeWidth={4} />)}{[1320, 1420, 1560, 1760, 2040].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={k("#9A5438", "#3A221A")} strokeWidth={4} />)}
    {xe && <g><XeTai x={150} y={1520} s={0.58} hang={!cat} bat={!cat} toi={toi} lich={false} mau="#6A8AA8" />{cat && <path d="M-140 1310 Q-50 1200 60 1230 Q130 1210 180 1310Z" fill="#D8B878" stroke={L} strokeWidth={5} />}</g>}
    {/* cổng sắt phải */}<g><path d="M1000 1100 V1500 M1060 1100 V1500" stroke={L} strokeWidth={20} />{vach(6).map((_, i) => <path key={i} d={`M${1000 + i * 12} 1140 V1480`} stroke={k("#3A6A4A", "#1A3020")} strokeWidth={6} />)}</g>
    {g === "som" && <Quang x={860} y={140} r={700} k={0.3} c="#FFE0B0" />}
    {toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#06060E" opacity={0.2} />}
    {vach(8).map((_, i) => <circle key={i} cx={(r01(i, 2) * 1080 + f * 0.5) % 1080} cy={300 + r01(i, 3) * 900} r={3} fill={toi ? "#FFE8B0" : "#FFF"} opacity={toi ? 0.4 : 0.2} />)}
  </g>;
};
/** phòng khách: tường xanh ngọc, ban thờ gia tiên treo giữa (mép trước y 880), bàn ghế gỗ, ti vi trái, cửa chính phải ra sân */
export const Trong: React.FC<{ g?: G; gach?: "boc" | "vai"; denDo?: boolean }> = ({ g = "ngay", gach, denDo }) => {
  const toi = g === "toi", k = (a: string, b: string) => (toi ? b : a);
  return <g>
    <Nen c={toi ? ["#0E1214", "#141A1C", "#1A2022"] : ["#9AC0B4", "#A8CCC0", "#B8D8CC"]} y={1260} />
    <path d="M-300 -300 H1380 V180 H-300Z" fill={k("#E8E4DA", "#14161A")} /><path d="M-300 180 H1380" stroke={L} strokeWidth={10} />
    <path d="M-300 1100 H1380 V1260 H-300Z" fill={k("#7AA898", "#16201E")} />
    {/* cửa chính phải */}<rect x={880} y={380} width={500} height={880} fill={toi ? "#0A0E1A" : g === "chieu" ? "#F2C890" : "#E8F2F4"} stroke={L} strokeWidth={8} />{!toi && <path d="M880 1000 H1380 V1260 H880Z" fill="#B86848" />}
    {/* ti vi, kệ */}<g><rect x={-60} y={760} width={300} height={200} rx={8} fill="#141418" stroke={L} strokeWidth={6} /><rect x={-90} y={960} width={360} height={140} fill="#7A4A2E" stroke={L} strokeWidth={6} /></g>
    {/* lịch tờ, đồng hồ */}<g transform="translate(790 420)"><rect x={-56} y={-76} width={112} height={160} fill="#F6F2E6" stroke={L} strokeWidth={5} /><rect x={-56} y={-76} width={112} height={36} fill="#C8221A" /><Chu x={0} y={-50} s={18} a="middle" c="#FFF" b={800}>THÁNG 10</Chu><Chu x={0} y={40} s={60} a="middle" c="#C8221A" b={900}>16</Chu></g>
    <BanGiaTien x={540} y={880} s={0.9} gach={gach} toi={toi || denDo} />
    {/* nền gạch hoa, bộ bàn ghế */}<path d="M-300 1260 H1380 V2300 H-300Z" fill={k("#D8C8A8", "#3A342A")} />{vach(12).map((_, i) => <path key={i} d={`M${-800 + i * 220} 2300 L${200 + i * 70} 1260`} stroke={k("#B8A888", "#2A241C")} strokeWidth={4} />)}{[1340, 1460, 1620, 1840].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={k("#B8A888", "#2A241C")} strokeWidth={4} />)}
    {toi && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#04060A" opacity={0.35} /><Quang x={560} y={600} r={420} k={0.5} c="#FF6A4A" /></g>}
    {g === "som" && <path d="M880 380 L1380 380 L900 1800 L400 1800Z" fill="#FFF0D0" opacity={0.18} />}
  </g>;
};
/** bếp: gạch men trắng, tủ bát, bếp ga, nồi cơm điện; bàn ăn gỗ giữa (mặt bàn y 1500); bóng đèn sợi đốt */
const Bep: React.FC = () => { const f = useCurrentFrame(); return <g>
  <Nen c={["#1A1A1C", "#22201E", "#2A2622"]} y={1500} /><path d="M-300 400 H1380 V1300 H-300Z" fill="#8A8A84" />{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 120} 400 V1300`} stroke="#6E6E6A" strokeWidth={3} />)}{vach(8).map((_, i) => <path key={i} d={`M-300 ${400 + i * 120} H1380`} stroke="#6E6E6A" strokeWidth={3} />)}
  <g><rect x={640} y={500} width={420} height={300} fill="#6A4A30" stroke={L} strokeWidth={6} /><path d="M850 500 V800" stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <circle key={i} cx={690 + i * 40} cy={760} r={16} fill="#E8E4DA" stroke={L} strokeWidth={3} />)}</g>
  <g><rect x={-100} y={1000} width={500} height={300} fill="#5A4A3A" stroke={L} strokeWidth={6} /><rect x={20} y={960} width={200} height={40} fill="#2A2A30" stroke={L} strokeWidth={4} /><path d="M260 1000 Q260 900 330 900 Q400 900 400 1000Z" fill="#E8E4DA" stroke={L} strokeWidth={5} /><circle cx={330} cy={950} r={8} fill="#E83A2A" /></g>
  <path d="M540 -200 V280" stroke={L} strokeWidth={5} /><circle cx={540} cy={310} r={34} fill="#FFE8A0" stroke={L} strokeWidth={4} /><Quang x={540} y={330} r={800} k={0.65} c="#FFC070" />
  <path d="M-300 1300 H1380 V2300 H-300Z" fill="#4A3A2E" />{vach(10).map((_, i) => <path key={i} d={`M${-600 + i * 220} 2300 L${200 + i * 70} 1300`} stroke="#3A2C22" strokeWidth={4} />)}
  <path d="M60 1500 H1020 L1060 1560 H20Z" fill="#7A5232" stroke={L} strokeWidth={7} /><path d="M20 1560 H1060 V1590 H20Z" fill="#5A3A22" stroke={L} strokeWidth={6} /><path d="M90 1590 V1900 M990 1590 V1900" stroke={L} strokeWidth={20} />
  {vach(6).map((_, i) => <circle key={i} cx={(r01(i, 2) * 1080 + f * 0.3) % 1080} cy={400 + r01(i, 3) * 600} r={2.5} fill="#FFE8B0" opacity={0.35} />)}
</g>; };
/** gian ngoài đêm: phản gỗ, chăn; khung cửa vào gian trong le lói đèn đỏ ban thờ */
const GianNgoai: React.FC = () => <g><Nen c={["#08080E", "#0E0E16", "#14121A"]} y={2000} /><rect x={-300} y={200} width={1680} height={1200} fill="#1A2024" />
  <rect x={300} y={330} width={480} height={860} fill="#000" /><svg x={300} y={330} width={480} height={860} viewBox="290 400 500 896" preserveAspectRatio="xMidYMid slice"><Trong g="toi" gach="boc" /></svg><rect x={300} y={330} width={480} height={860} fill="none" stroke={L} strokeWidth={12} /><Quang x={540} y={700} r={380} k={0.35} c="#FF6A4A" />
  <path d="M-300 1200 H1380 V2300 H-300Z" fill="#2A221E" /><path d="M-40 1500 H1120 L1160 1640 H-80Z" fill="#5A3A22" stroke={L} strokeWidth={8} /><path d="M-80 1640 H1160 V1700 H-80Z" fill="#3A2414" stroke={L} strokeWidth={6} /></g>;

const NhaCanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant);
  const Z = (x: number, y: number, s: number, c: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s})`}>{c}</g>;
  return <g>
    {/* 4 · chiều, sân nhà: xe tải cũ phủ bạt; ông Tiềm ngồi hiên ghế nhựa lướt điện thoại; Thuyên (áo giáo viên) dắt xe máy vào cổng */}
    {has("san") && (() => { const x = len(f, 0, 90, 1120, 900); return <g><San g="chieu" /><g transform="translate(700 1200) scale(0.55)"><GheNhua x={0} y={0} s={1} c="#C8302A" /></g><Roi who="bo" x={700} y={1220} s={1.25} ngoi e="happy" mieng="neutral" mat="xuong" t={[660, 1050]} p={[740, 1050]} /><g transform="translate(700 1040)"><rect x={-18} y={-30} width={36} height={60} rx={5} fill="#1E1E26" stroke={L} strokeWidth={3} /><rect x={-14} y={-24} width={28} height={46} fill="#CDE6FF" /></g>
      <XeMay x={x - 60} y={1700} s={0.75} mau="#C8C4BC" flip /><Roi who="thuyen" x={x + 60} y={1720} s={1.6} flip e="neutral" mieng="neutral" nhin={-6} t={[x - 80, 1460]} /><Oi k={0.35} /></g>; })()}
    {/* 4b · bên kia ngõ: ông hàng xóm cười đếm xấp tiền trước nhà mới xây thêm tầng (giàn giáo); ông Tiềm đứng sau tường rào nhìn sang */}
    {has("xom") && <g><Troi g="ngay" y={1100} mx={200} my={200} /><g><rect x={160} y={260} width={760} height={980} fill="#F2EEE4" stroke={L} strokeWidth={8} />{[0, 1, 2].map((i) => <rect key={i} x={260 + i * 200} y={340} width={140} height={170} fill="#8AB0C8" stroke={L} strokeWidth={5} />)}<rect x={160} y={540} width={760} height={30} fill="#E8B83A" stroke={L} strokeWidth={5} /><rect x={360} y={760} width={360} height={480} fill="#B8C4CC" stroke={L} strokeWidth={6} />
      {vach(5).map((_, i) => <path key={i} d={`M${120 + i * 210} 120 V1240`} stroke="#8A6A3A" strokeWidth={10} />)}{[160, 420, 680].map((y) => <path key={y} d={`M100 ${y} H980`} stroke="#8A6A3A" strokeWidth={8} />)}<path d="M160 260 L540 120 L920 260" fill="#C8B8A0" stroke={L} strokeWidth={6} /></g>
      <path d="M-300 1240 H1380 V2300 H-300Z" fill="#A8A498" /><Roi who="hx" x={560} y={1500} s={1.5} e="happy" mieng="happy" nhin={4} t={[480, 1230]} p={[620, 1230]} /><g transform="translate(550 1230)">{vach(4).map((_, i) => <rect key={i} x={-40 + i * 6} y={-20 - i * 5} width={80} height={36} rx={3} fill={i % 2 ? "#BFE0F0" : "#7FB8DC"} stroke={L} strokeWidth={2.4} />)}</g>
      <path d="M-300 1700 H1380 V2300 H-300Z" fill="#C8C0B0" /><path d="M-300 1700 H1380" stroke={L} strokeWidth={8} />{vach(10).map((_, i) => <rect key={i} x={-300 + i * 170} y={1700} width={170} height={60} fill="#B8B0A0" stroke={L} strokeWidth={3} />)}
      <Roi who="bo" x={300} y={2240} s={2.6} lung /><Oi k={0.35} /></g>}
    {/* 4c · tối, hiên: ông Tiềm ngồi ghế nhựa, cận điện thoại nhóm "Đất nền view hồ" sáng mặt */}
    {has("hien") && <g>{Z(-520, -820, 1.9, <San g="toi" xe={false} />)}<Roi who="bo" x={360} y={1880} s={2.6} ngoi e="happy" mieng="neutral" mat="xuong" t={[560, 1420]} p={[660, 1420]} /><Quang x={700} y={1200} r={400} k={0.5} c="#CDE6FF" /><DienThoai x={720} y={1180} s={0.55} r={-8} sang={0.5}><ManNhom /></DienThoai><Oi k={0.55} /></g>}
    {/* 8 · bếp tối: mẹ ngồi lặng bên bàn; trên bàn sổ tiết kiệm, giấy bán ruộng, giấy vay viết tay; ông Tiềm đứng bên */}
    {has("bep") && <g><Bep /><Roi who="me" x={300} y={1720} s={1.7} ngoi e="sad" mieng="sad" mat="xuong" /><Roi who="bo" x={780} y={1640} s={1.9} flip e="determined" mieng="neutral" nhin={-6} /><SoTK x={480} y={1490} s={0.5} r={-10} /><GiayTay x={620} y={1480} s={0.45} r={8} kieu="ruong" /><GiayTay x={380} y={1500} s={0.4} r={-4} kieu="vay" /><Oi k={0.5} /></g>}
    {/* 9 · phòng khách: Thuyên đọc tờ hợp đồng, ngón tay chỉ dòng tiêu đề; ông Tiềm ngồi ghế gỗ nhìn lên */}
    {has("hd") && <g>{Z(-200, -260, 1.4, <Trong g="toi" />)}<Roi who="thuyen" x={380} y={2000} s={2.7} e="sad" mieng="neutral" mat="xuong" t={[300, 1380]} p={[520, 1300]} gp={1} /><HopDong x={420} y={1330} s={0.8} r={-4} chi /><Roi who="bo" x={820} y={2000} s={2.3} ngoi flip e="neutral" mieng="neutral" nhin={-6} /><Oi k={0.5} /></g>}
    {/* 9b · ông Tiềm giằng tờ hợp đồng, gấp đôi, nhét túi áo; gắt rồi dịu */}
    {has("giang") && (() => { const u = len(f, 0, 40, 0, 1); return <g>{Z(-300, -400, 1.55, <Trong g="toi" />)}<Roi who="bo" x={600} y={2140} s={3.2} e="angry" mieng="angry" o={noi * 0.7} nhin={-3} t={[440 + u * 80, 1500 + u * 60]} p={[700, 1640]} gp={1} /><HopDong x={450 + u * 80} y={1490 + u * 70} s={0.7} r={-12 + u * 10} gap={u > 0.6} /><Roi who="thuyen" x={110} y={2200} s={3.0} lung /><Oi k={0.5} /></g>; })()}
    {/* 9c · ông Tiềm quay lưng đi ra hiên; Thuyên đứng lặng ở phòng khách */}
    {has("lang") && <g><Trong g="toi" /><Roi who="bo" x={960} y={1500} s={1.5} lung /><Roi who="thuyen" x={380} y={1700} s={1.9} e="sad" mieng="sad" mat="xuong" /><Oi k={0.5} /></g>}
    {/* 11 · ông Tiềm bọc viên gạch bằng vải điều, viết sơn trắng "LÔ 7 · TIỀM"; ban thờ gia tiên trên tường */}
    {has("boc") && <g>{Z(-200, -280, 1.4, <Trong g="ngay" />)}<Roi who="bo" x={420} y={2080} s={2.6} quy e="determined" mieng="neutral" mat="xuong" t={[480, 1700]} p={[700, 1640]} /><Gach x={560} y={1790} s={1.0} ten={f > 40 ? TEN[0] : TEN[0].slice(0, Math.max(0, Math.floor(f / 4)))} boc /><g transform="translate(700 1640) rotate(-30)"><rect x={-6} y={-60} width={12} height={70} fill="#8A5A2A" /><path d="M-8 10 H8 L6 30 H-6Z" fill="#F4F2EA" stroke={L} strokeWidth={2} /></g><g transform="translate(800 1800)"><rect x={-40} y={-50} width={80} height={60} fill="#E8E4DA" stroke={L} strokeWidth={4} /><ellipse cy={-50} rx={40} ry={10} fill="#F8F8F4" stroke={L} strokeWidth={3} /></g><Oi k={0.4} /></g>}
    {/* 12 · đêm, gian ngoài: Thuyên nằm trên phản mở mắt; qua khung cửa, ban thờ gian trong le lói đèn đỏ */}
    {has("nam") && <g><GianNgoai /><path d="M60 1470 Q300 1440 420 1470 L430 1520 Q300 1500 60 1520Z" fill="#E8E2D6" stroke={L} strokeWidth={5} /><Roi who="thuyen" x={980} y={1500} s={1.6} ng={-90} e="sad" mieng="neutral" mat="to" nhin={-3} khongT khongP them={{ shirt: "#7A6A8A", tap: undefined }} tham /><path d="M560 1420 Q820 1400 1120 1440 L1130 1530 Q820 1510 560 1520Z" fill="#8A6A8A" stroke={L} strokeWidth={5} /><rect x={-300} y={-300} width={1680} height={2600} fill="#04040A" opacity={0.2} /><Oi k={0.6} /></g>}
    {/* 12b · sáng: cận chân ban thờ gia tiên, viên gạch nằm dưới nền gạch hoa, mặt có tên úp xuống */}
    {has("roi") && <g>{Z(-324, -700, 1.6, <Trong g="som" gach="vai" />)}<Gach x={560} y={1620} s={1.5} r={4} up /><path d="M300 1620 Q520 1600 760 1630" stroke="#000" strokeOpacity={0.12} strokeWidth={30} /><Oi k={0.5} /></g>}
    {/* 12c · cận mặt ban: mảnh vải điều vẫn gấp vuông vức cạnh bát hương */}
    {has("vai") && <g>{Z(-864, -486, 2.6, <Trong g="som" gach="vai" />)}<Oi k={0.5} /></g>}
    {/* 13 · Thuyên lặng lẽ bọc lại viên gạch, đặt lên ban; qua cửa, ông Tiềm rửa xe máy ngoài sân */}
    {has("boclai") && <g><Trong g="ngay" /><XeMay x={1120} y={1250} s={0.5} mau="#8A2A2A" flip /><Roi who="bo" x={980} y={1250} s={0.85} flip e="neutral" mieng="neutral" t={[1060, 1150]} /><Roi who="thuyen" x={470} y={1320} s={2.0} lung t={[500, 650]} p={[640, 650]} gt={1} gp={-1} /><Gach x={570} y={650} s={0.42} ten={TEN[0]} boc /><Oi k={0.4} /></g>}
    {/* 27 · thầy Nhạ đến cổng nhà, cúi đưa phong bì trả tiền hoa hồng, tiền lễ cho ông Tiềm */}
    {has("tra") && <g>{Z(-560, -760, 1.6, <San g="ngay" />)}<Roi who="nha" x={760} y={1980} s={2.4} flip e="sad" mieng="sad" mat="xuong" dau={-6} t={[580, 1480]} /><PhongBi x={570} y={1480} s={0.6} r={-10} /><Roi who="bo" x={300} y={2000} s={2.4} e="sad" mieng="neutral" nhin={5} p={[540, 1500]} gp={1} /><Oi k={0.4} /></g>}
    {/* 29 · ông Tiềm cúi đặt viên gạch bọc vải điều ở góc hiên; thầy Nhạ đã quay đi ở cổng */}
    {has("dat") && <g><San g="chieu" /><Roi who="bo" x={300} y={1260} s={1.3} quy e="sad" mieng="sad" mat="xuong" t={[200, 1180]} p={[290, 1180]} /><Gach x={240} y={1200} s={0.4} ten={TEN[0]} boc /><Roi who="nha" x={1030} y={1520} s={1.3} lung /><Oi k={0.4} /></g>}
    {/* 29b · tối, góc hiên: viên gạch bọc vải điều đã bạc màu cạnh cái ghế nhựa; ông Tiềm ngồi lặng trong bóng */}
    {has("goc") && <g>{Z(-200, -1180, 2.1, <San g="toi" xe={false} />)}<g transform="translate(820 1560) scale(1.0)"><GheNhua x={0} y={0} s={1} c="#9A3A32" /></g><Gach x={420} y={1580} s={1.3} ten={TEN[0]} boc bac /><Roi who="bo" x={820} y={1560} s={2.4} ngoi e="sad" mieng="sad" mat="xuong" /><Oi k={0.6} /></g>}
    {/* 29c · gà gáy: sân rạng sáng, gà trống trên tường rào; xe tải đã lại chở cát; dải tối sau chữ */}
    {has("ga") && <g><San g="som" cat /><g transform="translate(830 1460) scale(1.1)"><path d="M-60 0 Q-70 -60 -20 -70 Q10 -110 40 -90 L60 -110 L56 -80 Q80 -60 50 -40 Q40 0 -60 0Z" fill="#B8401E" stroke={L} strokeWidth={4} /><path d="M-60 -10 Q-110 -60 -96 -110 Q-70 -80 -60 -40Z" fill="#1E3A2A" stroke={L} strokeWidth={4} /><path d="M30 -96 Q34 -116 46 -110 Q50 -124 58 -112" fill="#E8281E" stroke={L} strokeWidth={3} /><path d="M58 -98 L72 -92 L58 -88" fill="#E8B83A" stroke={L} strokeWidth={2} /><path d="M-10 0 V24 M10 0 V24" stroke="#E8A02A" strokeWidth={5} /></g><path d="M600 1484 H1100 V1520 H600Z" fill="#C8C0B0" stroke={L} strokeWidth={5} /><DaiToi y={180} h={900} k={0.75} /></g>}
  </g>;
};
export const NHA_BG: Record<string, BgTap> = {
  datVuongNha: {
    label: "Nhà ống hai tầng ở thị trấn (tập Thầy phán đất ấy vượng): sân gạch đỏ, xe tải cũ phủ bạt, hiên mái tôn xanh; phòng khách tường xanh ngọc có ban thờ gia tiên treo tường; bếp; gian ngoài đêm; người vẽ sẵn",
    variants: { noi: "người chính mở miệng theo giọng cảnh", san: "chiều, bố ngồi hiên, con dắt xe vào", xom: "hàng xóm đếm tiền trước nhà mới xây", hien: "tối, bố xem nhóm đất nền", bep: "bếp tối, giấy tờ gom tiền", hd: "con chỉ dòng hợp đồng", giang: "bố giằng hợp đồng (nói)", lang: "bố bỏ ra hiên", boc: "bố bọc gạch viết tên", nam: "đêm, con nằm nghe tiếng cộp", roi: "gạch úp dưới chân ban", vai: "vải điều gấp trên ban", boclai: "con bọc lại gạch", tra: "thầy trả phong bì ở cổng", dat: "bố đặt gạch góc hiên", goc: "góc hiên tối, gạch bạc màu", ga: "gà gáy, sân rạng sáng" },
    render: (v) => <NhaCanh variant={v} />,
  },
};
