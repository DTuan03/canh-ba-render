import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AoGap, Chu, DenTuyp, DienThoai, GoiVideo, MuBaoHiem, Oi, Quang, R, r01, SanGach, Troi, useHas, XapTien, XeDien, XeMay } from "./CuoiAmChung";
import { KH, L, Roi, useNoi, vach, XANH_CN } from "./CuoiAmNguoi";

/* NGOÀI TRỜI, NƠI CÔNG CỘNG của tập cưới âm (đều dựng, không gắn nơi thật):
 * CỔNG KHU CÔNG NGHIỆP chiều tan ca (cổng thép, barie, dòng công nhân áo xanh, xe máy) · HÀNH LANG BỆNH VIỆN HUYỆN đêm (tường xanh nửa dưới, đèn tuýp, dãy ghế nhựa)
 * XÓM VEN ĐÊ xã bên: đường đê bê tông, ĐẦU NGÕ cổng bê tông, cột điện, nhà ống hai tầng, rặng tre; QUÁN BÁNH CUỐN đầu chợ mái tôn, nồi hấp căng vải, bàn nhựa xanh ghế đỏ
 * QUẦY GIAO DỊCH NGÂN HÀNG (kính, số thứ tự, ghế chờ) · SÂN ỦY BAN XÃ (nhà hai tầng vàng, cờ, bàn tiếp dân). Bảng màu: chập tối tím cam, đêm bệnh viện xanh lạnh, ngày trắng nắng. */

/** dãy nhà ống hai ba tầng làm hậu cảnh: chân ở y; toi: chập tối (cửa sáng vàng) */
const NhaOng: React.FC<{ y: number; toi?: boolean; x0?: number }> = ({ y, toi, x0 = -300 }) => (
  <g strokeLinejoin="round">{vach(8).map((_, i) => { const w = 200 + r01(i, 3) * 80, h = 380 + r01(i, 4) * 300, x = x0 + i * 230; const mau = ["#E8D0A0", "#C8D8E0", "#F0E0C0", "#D8C0C8", "#E0E8C8"][i % 5]; return <g key={i}>
    <rect x={x} y={y - h} width={w} height={h} fill={toi ? "#4A4458" : mau} stroke={L} strokeWidth={5} /><rect x={x - 6} y={y - h - 18} width={w + 12} height={20} fill={toi ? "#3A3448" : "#B8A890"} stroke={L} strokeWidth={4} />
    {vach(2).map((_, k) => <rect key={k} x={x + 30} y={y - h + 40 + k * 170} width={w - 60} height={100} fill={toi ? (r01(i + k, 9) > 0.5 ? "#F2C870" : "#2A2838") : "#7A90A4"} stroke={L} strokeWidth={3} />)}
    <rect x={x + 20} y={y - 150} width={w - 40} height={150} fill={toi ? "#3A3444" : "#8A8E94"} stroke={L} strokeWidth={4} />{vach(6).map((_, k) => <path key={k} d={`M${x + 20} ${y - 140 + k * 24} H${x + w - 20}`} stroke={toi ? "#2A2434" : "#6A6E74"} strokeWidth={2} />)}
  </g>; })}</g>
);
/** cột điện bê tông + dây: gốc = chân */
const CotDien: React.FC<{ x: number; y: number; h?: number; toi?: boolean; den?: boolean }> = ({ x, y, h = 900, toi, den }) => (
  <g strokeLinejoin="round"><path d={`M${x - 14} ${y} L${x - 8} ${y - h} H${x + 8} L${x + 14} ${y}Z`} fill={toi ? "#4A4A50" : "#A8A8A4"} stroke={L} strokeWidth={4} /><path d={`M${x - 60} ${y - h + 60} H${x + 60}`} stroke={L} strokeWidth={8} />
    {den && <g><path d={`M${x} ${y - h + 120} q60 -10 80 20`} stroke={L} strokeWidth={6} fill="none" /><ellipse cx={x + 82} cy={y - h + 146} rx={22} ry={10} fill="#FFE8A0" stroke={L} strokeWidth={3} /><Quang x={x + 82} y={y - h + 200} r={260} k={0.6} c="#FFD27A" /></g>}</g>
);
/** XÓM VEN ĐÊ chập tối: đê chạy ngang, đầu ngõ cổng bê tông ở giữa, nhà ống, rặng tre, cột điện có đèn. gio "toi" | "dem" */
const Xom: React.FC<{ gio?: "toi" | "dem"; cong?: number }> = ({ gio = "toi", cong = 560 }) => {
  const f = useCurrentFrame(), dem = gio === "dem";
  return (
    <g strokeLinejoin="round">
      <Troi g={dem ? "dem" : "toi"} y={1200} mx={880} my={dem ? 220 : 760} />
      {/* rặng tre xa */}<path d={`M-300 1000 ${vach(26).map((_, i) => `Q${-270 + i * 66} ${860 - r01(i, 8) * 140} ${-240 + i * 66} 990`).join(" ")} V1100 H-300Z`} fill={dem ? "#1A2430" : "#3A3E4A"} />
      <NhaOng y={1180} toi />
      {/* cổng ngõ bê tông: hai trụ, thanh ngang */}<g transform={`translate(${cong} 1190)`}>{[-170, 170].map((c) => <rect key={c} x={c - 26} y={-420} width={52} height={420} fill={dem ? "#4A4A50" : "#9A968E"} stroke={L} strokeWidth={5} />)}<rect x={-210} y={-470} width={420} height={60} fill={dem ? "#4A4A50" : "#A8A49C"} stroke={L} strokeWidth={5} /><rect x={-150} y={-458} width={300} height={36} fill={dem ? "#3A3A40" : "#8A2A24"} /><Chu x={0} y={-430} s={22} c="#F2E2B0" a="middle" b={800} w={280}>NGÕ 3 · XÓM ĐÊ</Chu></g>
      <CotDien x={cong + 300} y={1220} h={980} toi den />
      {/* đường đê bê tông (mặt đường dưới khung) */}<path d="M-300 1180 H1380 V2400 H-300Z" fill={dem ? "#2E2E36" : "#5E5A62"} /><path d="M-300 1300 Q540 1280 1380 1300" stroke={dem ? "#3A3A44" : "#7A7680"} strokeWidth={6} fill="none" />{vach(9).map((_, i) => <path key={i} d={`M${-200 + i * 180} 1480 h80`} stroke="#E8E4D8" strokeWidth={8} opacity={0.5} />)}
      {/* mép đê cỏ, cọc tiêu */}<path d="M-300 1860 Q540 1830 1380 1860 V2400 H-300Z" fill={dem ? "#1E2A22" : "#3E5240"} />{vach(6).map((_, i) => <g key={i} transform={`translate(${-100 + i * 260} 1860)`}><rect x={-12} y={-90} width={24} height={90} fill="#F2F0EA" stroke={L} strokeWidth={3} /><rect x={-12} y={-70} width={24} height={16} fill="#D83A2A" /></g>)}
      {vach(14).map((_, i) => <path key={i} d={`M${-280 + i * 110} 1870 q${10 + Math.sin(f / 20 + i) * 6} -40 20 -70`} stroke={dem ? "#2A3A2E" : "#5A7A52"} strokeWidth={6} fill="none" />)}
    </g>
  );
};
/** QUÁN BÁNH CUỐN đầu chợ: mái tôn xanh, nồi hấp căng vải bốc hơi, mẹt bánh, bàn nhựa xanh ghế đỏ, biển "BÁNH CUỐN NÓNG" */
const Quan: React.FC<{ toi?: boolean }> = ({ toi }) => {
  const f = useCurrentFrame();
  return (
    <g strokeLinejoin="round">
      <Troi g={toi ? "toi" : "som"} y={1100} mx={900} my={700} />
      <NhaOng y={1080} toi={toi} x0={-260} />
      {/* mái tôn quán */}<path d="M-300 260 L1380 360 V430 L-300 340Z" fill="#3A7A9A" stroke={L} strokeWidth={6} />{vach(20).map((_, i) => <path key={i} d={`M${-300 + i * 90} ${262 + i * 5} V${342 + i * 5}`} stroke="#2A5A74" strokeWidth={4} />)}
      {[40, 1040].map((c) => <rect key={c} x={c - 12} y={340} width={24} height={1000} fill="#8A8E94" stroke={L} strokeWidth={4} />)}
      <g transform="translate(540 500)"><rect x={-260} y={-50} width={520} height={90} rx={8} fill="#F4E04A" stroke={L} strokeWidth={5} /><Chu x={0} y={18} s={50} c="#C8282A" a="middle" b={900} w={480}>BÁNH CUỐN NÓNG</Chu></g>
      {toi && <g><circle cx={540} cy={420} r={18} fill="#FFF6D0" stroke={L} strokeWidth={3} /><Quang x={540} y={500} r={600} k={0.55} c="#FFE8A0" /></g>}
      {/* sàn xi măng */}<path d="M-300 1120 H1380 V2400 H-300Z" fill={toi ? "#4A4448" : "#8A8680"} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1160 + i * i * 12} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
      {/* bàn nhựa xanh, ghế đỏ */}{[[880, 1440], [180, 1560]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-120} y={-80} width={240} height={20} fill="#3A8ABA" stroke={L} strokeWidth={4} /><path d="M-100 -60 L-110 60 M100 -60 L110 60" stroke="#2A6A8A" strokeWidth={10} />{[-150, 150].map((c) => <g key={c} transform={`translate(${c} 0)`}><rect x={-34} y={0} width={68} height={14} fill="#D83A3A" stroke={L} strokeWidth={3} /><path d="M-28 14 L-32 70 M28 14 L32 70" stroke="#B82A2A" strokeWidth={8} /></g>)}<g transform="translate(-40 -86)"><ellipse rx={40} ry={10} fill="#F4F0E4" stroke={L} strokeWidth={2} /><path d="M50 -8 L90 -40" stroke="#C8A060" strokeWidth={4} /></g></g>)}
    </g>
  );
};
/** bếp tráng bánh: nồi hấp căng vải (mặt trắng), lò than, mẹt bánh cuốn, chai nước mắm: gốc = giữa đáy bếp, rộng ~500 */
const BepBanh: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-250} y={-300} width={500} height={300} fill="#6A5A4A" stroke={L} strokeWidth={6} /><rect x={-250} y={-320} width={500} height={30} fill="#8A7A6A" stroke={L} strokeWidth={5} />
      <g transform="translate(-90 -320)"><ellipse rx={140} ry={40} fill="#B8BCC2" stroke={L} strokeWidth={5} /><ellipse rx={118} ry={30} fill="#F6F4EE" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <path key={i} d={`M${-70 + i * 34} -20 q${Math.sin(f / 10 + i) * 16} -80 ${Math.sin(f / 14 + i) * 8} -200`} stroke="#FFF" strokeWidth={10} opacity={0.35} fill="none" strokeLinecap="round" />)}</g>
      <g transform="translate(150 -330)"><ellipse rx={90} ry={22} fill="#C8A060" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <rect key={i} x={-60 + (i % 3) * 40} y={-22 - Math.floor(i / 3) * 14} width={36} height={14} rx={6} fill="#F4F0E4" stroke={L} strokeWidth={2} />)}</g>
      <rect x={-210} y={-150} width={160} height={120} fill="#2A1E1A" stroke={L} strokeWidth={4} /><Quang x={-130} y={-90} r={100} k={0.8} c="#FF7A2A" />
    </g>
  );
};

const NgoaiBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Ngoai", variant);
  return (
    <g>
      {/* 4 · hồi tưởng: cổng khu công nghiệp chiều tan ca; Ngấn áo khoác xanh dắt xe đạp điện, giơ điện thoại gọi video, cười */}
      {has("kcn") && <g strokeLinejoin="round"><Troi g="chieu" y={1200} mx={820} my={620} />
        {/* nhà xưởng mái tôn xa */}{vach(4).map((_, i) => <g key={i}><rect x={-300 + i * 420} y={700} width={400} height={480} fill="#C8CCD0" stroke={L} strokeWidth={5} /><path d={`M${-300 + i * 420} 700 L${-100 + i * 420} 600 L${100 + i * 420} 700Z`} fill="#8A9AA8" stroke={L} strokeWidth={5} />{vach(5).map((_, k) => <rect key={k} x={-270 + i * 420 + k * 76} y={760} width={50} height={60} fill="#6A8AA0" stroke={L} strokeWidth={2} />)}</g>)}
        {/* cổng thép: cột vuông hai bên, xà ngang có biển */}<rect x={60} y={620} width={60} height={600} fill="#5A6A7A" stroke={L} strokeWidth={5} /><rect x={960} y={620} width={60} height={600} fill="#5A6A7A" stroke={L} strokeWidth={5} /><rect x={30} y={560} width={1020} height={90} fill="#2A5A9A" stroke={L} strokeWidth={6} /><Chu x={540} y={620} s={42} c="#FFF" a="middle" b={900} w={940}>KHU CÔNG NGHIỆP</Chu>
        <rect x={120} y={1060} width={300} height={22} fill="#E8E4D8" stroke={L} strokeWidth={3} />{vach(6).map((_, i) => <rect key={i} x={120 + i * 50} y={1060} width={25} height={22} fill="#D83A2A" />)}
        <path d="M-300 1180 H1380 V2400 H-300Z" fill="#8A8680" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1220 + i * i * 12} H1380`} stroke="#6A6660" strokeWidth={4} />)}
        <Quang x={820} y={620} r={900} k={0.4} c="#FFB060" />
        {/* dòng công nhân áo xanh đổ ra */}{vach(7).map((_, i) => <Roi key={i} who={["cn1", "cn2", "cn3", "cn4"][i % 4]} x={460 + i * 90 + (i % 2) * 30} y={1300 + (i % 3) * 40} s={1.0 + (i % 3) * 0.06} e="neutral" mieng="neutral" nhin={(i % 2 ? -3 : 3)} />)}
        <XeMay x={880} y={1560} s={0.7} flip /><Roi who="cn4" x={880} y={1460} s={1.2} e="neutral" mieng="neutral" khongT khongP />
        <XeDien x={560} y={1760} s={1.0} />
        <Roi who="ngan" x={330} y={1800} s={2.0} e="happy" mat="cuoi" mieng="happy" nhin={4} t={[250, 1290]} p={[480, 1560]} gt={-1} />
        <g transform="translate(248 1240) rotate(-6) scale(0.3)"><DienThoai x={0} y={0} sang={0.3}><GoiVideo /></DienThoai></g>
        <Roi who="ngan" x={330} y={1800} s={2.0} chiTay t={[250, 1290]} p={[480, 1560]} gt={-1} />
        <rect x={-300} y={-300} width={1680} height={2700} fill="#8A5A20" opacity={0.14} />
        <Oi k={0.32} /></g>}
      {/* 5 · hành lang bệnh viện huyện, đêm: mẹ ngồi ghế nhựa ôm áo khoác xanh; Xuyên đứng tựa tường */}
      {(has("vien") || has("vienCan")) && <g strokeLinejoin="round" transform={has("vienCan") ? "translate(-420 -700) scale(1.7)" : undefined}>
        <rect x={-300} y={-300} width={1680} height={1600} fill="#E8ECE6" /><rect x={-300} y={760} width={1680} height={540} fill="#5A9A8A" /><path d="M-300 760 H1380" stroke="#3A7A6A" strokeWidth={10} />
        <DenTuyp x={540} y={180} s={1.1} sang={0.5} />
        {/* cửa phòng bệnh, biển khoa */}<rect x={640} y={420} width={300} height={880} fill="#C8D8E0" stroke={L} strokeWidth={6} /><rect x={680} y={480} width={220} height={260} fill="#9ABCD0" stroke={L} strokeWidth={4} /><g transform="translate(790 380)"><rect x={-170} y={-40} width={340} height={60} rx={6} fill="#2A6AA8" stroke={L} strokeWidth={4} /><Chu x={0} y={2} s={26} c="#FFF" a="middle" b={800} w={310}>KHOA TRUYỀN NHIỄM</Chu></g>
        <g transform="translate(160 600)"><rect x={-90} y={-60} width={180} height={120} fill="#F6F4EE" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <path key={i} d={`M-70 ${-36 + i * 24} H${60 - i * 10}`} stroke="#8A8A8A" strokeWidth={4} />)}</g>
        <SanGach y={1300} mau="#C8C4B8" nghieng={200} />
        {/* dãy ghế nhựa xanh */}{vach(4).map((_, i) => <g key={i} transform={`translate(${60 + i * 150} 1480)`}><rect x={-60} y={-130} width={120} height={110} rx={20} fill="#3A6AA8" stroke={L} strokeWidth={4} /><rect x={-64} y={-30} width={128} height={30} rx={10} fill="#2A5A98" stroke={L} strokeWidth={4} /></g>)}<rect x={-20} y={1480} width={520} height={14} fill="#8A8E94" stroke={L} strokeWidth={3} />
        <Roi who="me" x={300} y={1560} s={1.5} ngoi tham e="sad" mat="xuong" mieng="sad" t={[250, 1420]} p={[360, 1420]} />
        <g transform="translate(305 1430)"><path d="M-90 -40 Q-94 -70 -50 -76 Q0 -84 50 -76 Q94 -70 90 -40 L80 60 Q0 74 -80 60Z" fill={XANH_CN} stroke={L} strokeWidth={4} /><path d="M0 -60 V60" stroke="#D8E0E8" strokeWidth={3} /></g>
        <Roi who="me" x={300} y={1560} s={1.5} ngoi chiTay t={[250, 1420]} p={[360, 1420]} />
        <Roi who="xuyen" x={580} y={1500} s={1.5} flip e="sad" mat="xuong" mieng="neutral" ng={-4} />
        <rect x={-300} y={-300} width={1680} height={2700} fill="#0A1A28" opacity={0.3} />
        <Oi k={0.4} /></g>}
      {/* 13 · quán bánh cuốn đầu chợ: Hĩm tráng bánh, nồi hấp bốc hơi, mắt nhìn ra hiên nhà bên kia đường */}
      {has("quan") && <g><Quan />
        <Roi who="him" x={330} y={1640} s={1.9} e="sad" mieng="neutral" o={noi} nhin={6} t={[200, 1360]} p={[420, 1350]} />
        <BepBanh x={330} y={1720} s={0.9} />
        <Roi who="him" x={330} y={1640} s={1.9} chiTay t={[200, 1360]} p={[420, 1350]} />
        <Oi k={0.3} /></g>}
      {/* 14 · chập tối, đầu ngõ: mẹ Thạo đứng nhìn ra đường cái, tay cầm cái mũ bảo hiểm cũ */}
      {has("ngo") && !has("ngoBa") && <g><g transform="translate(-160 -280) scale(1.3)"><Xom /></g>
        <Roi who="meThao" x={540} y={1720} s={2.0} e="sad" mieng="sad" nhin={5} p={[650, 1500]} />
        <MuBaoHiem x={652} y={1500} s={1.0} r={10} />
        <Oi k={0.38} /></g>}
      {/* 14b · mẹ Thạo ở quán đưa tiền thừa cho khách mà mắt nhìn ra đường, khóc */}
      {has("tien") && <g><Quan toi />
        <BepBanh x={180} y={1720} s={0.9} />
        <Roi who="x4" x={860} y={1700} s={1.9} flip lung />
        <Roi who="meThao" x={470} y={1700} s={1.9} e="sad" mat="khoc" mieng="sad" nhin={-6} p={[700, 1440]} gp={1} />
        <XapTien x={710} y={1440} s={0.4} r={-20} n={2} />
        <Roi who="meThao" x={470} y={1700} s={1.9} chiTay p={[700, 1440]} gp={1} khongT />
        <Oi k={0.36} /></g>}
      {/* 15 · quầy giao dịch ngân hàng: Hĩm nhét xấp tiền vào túi áo, mẹ ngồi ghế chờ phía sau */}
      {has("nganHang") && <g strokeLinejoin="round">
        <rect x={-300} y={-300} width={1680} height={1600} fill="#E6EEF2" /><rect x={-300} y={-300} width={1680} height={260} fill="#2A5A8A" />
        <DenTuyp x={300} y={60} sang={0.4} /><DenTuyp x={800} y={60} sang={0.4} />
        {/* quầy kính */}<rect x={-300} y={900} width={1680} height={420} fill="#C8D2DA" stroke={L} strokeWidth={6} /><rect x={-300} y={500} width={1680} height={400} fill="#BFE0F0" opacity={0.35} stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <rect key={i} x={-260 + i * 420} y={500} width={14} height={400} fill="#8A9AA8" />)}
        <Roi who="nv" x={760} y={1060} s={1.2} e="neutral" mieng="neutral" nhin={-4} /><rect x={560} y={890} width={400} height={30} fill="#9AA8B4" stroke={L} strokeWidth={3} />
        <g transform="translate(220 400)"><rect x={-90} y={-50} width={180} height={90} rx={8} fill="#1A1E26" stroke={L} strokeWidth={4} /><Chu x={0} y={14} s={44} c="#FF4A3A" a="middle" b={900}>0127</Chu></g>
        <SanGach y={1300} mau="#D8D4CC" />
        <Roi who="meThao" x={900} y={1480} s={1.2} ngoi e="sad" mieng="neutral" nhin={-6} /><rect x={760} y={1350} width={300} height={20} fill="#8A8E94" stroke={L} strokeWidth={3} />
        <Roi who="him" x={400} y={1760} s={2.1} e="sad" mieng="neutral" o={noi} nhin={3} p={[470, 1460]} t={[330, 1470]} />
        <XapTien x={470} y={1450} s={0.5} r={70} n={4} />
        <Roi who="him" x={400} y={1760} s={2.1} chiTay p={[470, 1460]} t={[330, 1470]} />
        <Oi k={0.3} /></g>}
      {/* 15b · ra khỏi ngân hàng: mẹ Thạo khoác tay Hĩm, Hĩm kể */}
      {has("meGat") && <g strokeLinejoin="round"><Troi g="ngay" y={1200} mx={200} my={260} />
        <rect x={-300} y={500} width={1680} height={720} fill="#F2F4F6" stroke={L} strokeWidth={6} /><rect x={-300} y={500} width={1680} height={120} fill="#2A5A8A" /><Chu x={540} y={580} s={60} c="#FFF" a="middle" b={900} w={900}>NGÂN HÀNG</Chu>
        <rect x={160} y={680} width={760} height={540} fill="#9ACCE0" stroke={L} strokeWidth={6} /><path d="M540 680 V1220" stroke={L} strokeWidth={6} />
        <path d="M-300 1220 H1380 V2400 H-300Z" fill="#B8B4AC" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1260 + i * i * 12} H1380`} stroke="#9A968E" strokeWidth={4} />)}
        <XeMay x={880} y={1500} s={0.8} flip mau="#8A2A2A" />
        <Roi who="meThao" x={340} y={1780} s={1.95} e="sad" mieng="neutral" nhin={4} p={[470, 1480]} gp={1} />
        <Roi who="him" x={600} y={1790} s={2.05} e="sad" mieng="neutral" o={noi} nhin={-3} />
        <Roi who="meThao" x={340} y={1780} s={1.95} chiTay p={[470, 1480]} gp={1} khongT />
        <Oi k={0.3} /></g>}
      {/* 17 · chập tối trên đường đê: Xuyên đi xe máy chậm, đầu ngõ phía trước có bóng bà cụ đứng */}
      {has("de") && <g><Xom cong={760} />
        <Roi who="meThao" x={700} y={1260} s={0.75} e="sad" mieng="sad" nhin={-4} /><MuBaoHiem x={735} y={1180} s={0.4} r={10} />
        <XeMay x={300} y={1700} s={1.0} />
        <Roi who="xuyen" x={300} y={1690} s={1.6} ngoi e="neutral" mieng="neutral" nhin={6} t={[430, 1420]} p={[470, 1430]} />
        <Oi k={0.38} /></g>}
      {/* 17b · nhìn từ xe máy của Xuyên (tay lái, gương tiền cảnh): bà đứng đầu ngõ, mắt sưng húp, tay cầm mũ bảo hiểm cũ */}
      {has("ngoBa") && <g><g transform="translate(-480 -820) scale(1.85)"><Xom /></g>
        <Roi who="meThao" x={560} y={1900} s={3.0} e="sad" mieng="sad" nhin={-3} p={[730, 1560]} />
        <MuBaoHiem x={732} y={1560} s={1.3} r={10} />
        {/* tay lái, gương, đồng hồ xe tiền cảnh */}<path d="M-100 1900 Q300 1780 540 1800 Q780 1780 1180 1900" stroke={L} strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M-100 1900 Q300 1780 540 1800 Q780 1780 1180 1900" stroke="#3A3A42" strokeWidth={34} fill="none" strokeLinecap="round" />
        <g transform="translate(130 1700)"><path d="M0 120 L40 0" stroke={L} strokeWidth={10} /><ellipse cx={40} cy={-30} rx={70} ry={50} fill="#5A6A7A" stroke={L} strokeWidth={6} /><ellipse cx={40} cy={-30} rx={56} ry={38} fill="#8AA0B8" /></g>
        <rect x={430} y={1780} width={220} height={140} rx={30} fill="#2A2A30" stroke={L} strokeWidth={6} /><circle cx={540} cy={1850} r={44} fill="#F2EEE4" stroke={L} strokeWidth={4} />
        <Oi k={0.4} /></g>}
      {/* 17c · Xuyên trên xe máy ngoái lại nhìn, rồi rồ ga; bà đứng nhỏ ở đầu ngõ sau lưng */}
      {has("roGa") && <g><Xom cong={300} />
        <Roi who="meThao" x={260} y={1240} s={0.7} e="sad" mieng="sad" nhin={4} />
        <XeMay x={700} y={1760} s={1.15} flip />
        <Roi who="xuyen" x={700} y={1740} s={1.8} ngoi flip e="sad" mieng="neutral" nhin={-7} dau={-8} t={[560, 1450]} p={[520, 1440]} />
        {vach(5).map((_, i) => <path key={i} d={`M${980 + i * 30} ${1640 + i * 14} h${60 + (f % 10) * 4}`} stroke="#B8B4C0" strokeWidth={5} opacity={0.4} />)}
        <Oi k={0.38} /></g>}
      {/* 28 · sân ủy ban xã ban ngày: mấy nhà nữa xếp hàng, ai cũng cầm điện thoại; thầy Triển ngồi bàn ký giấy, cán bộ xã bên cạnh */}
      {has("uyBan") && <g strokeLinejoin="round"><Troi g="ngay" y={1200} mx={880} my={240} />
        <rect x={-300} y={420} width={1680} height={800} fill="#F0D88A" stroke={L} strokeWidth={6} /><path d="M-300 420 H1380 L1340 380 H-260Z" fill="#B8302A" stroke={L} strokeWidth={5} />{vach(6).map((_, i) => <rect key={i} x={-220 + i * 260} y={500} width={160} height={200} fill="#6A90B0" stroke={L} strokeWidth={4} />)}
        <g transform="translate(540 760)"><rect x={-330} y={-40} width={660} height={70} rx={6} fill="#C8282A" stroke={L} strokeWidth={4} /><Chu x={0} y={12} s={36} c="#F8E070" a="middle" b={900} w={620}>ỦY BAN NHÂN DÂN XÃ</Chu></g>
        {vach(6).map((_, i) => <rect key={i} x={-260 + i * 300} y={880} width={180} height={340} fill="#7A5A3A" stroke={L} strokeWidth={4} />)}
        <g transform="translate(980 300)"><path d="M0 0 V500" stroke="#8A8E94" strokeWidth={8} /><path d={`M0 0 Q60 ${10 + Math.sin(f / 10) * 6} 120 0 V80 Q60 ${90 + Math.sin(f / 10) * 6} 0 80Z`} fill="#D8202A" stroke={L} strokeWidth={3} /><path d="M60 26 l6 14 h14 l-11 9 4 14 -13 -8 -13 8 4 -14 -11 -9 h14Z" fill="#F8E070" /></g>
        <path d="M-300 1220 H1380 V2400 H-300Z" fill="#B8B4AC" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1260 + i * i * 12} H1380`} stroke="#9A968E" strokeWidth={4} />)}
        {/* bàn tiếp dân: thầy Triển ngồi ký, cán bộ đứng */}<Roi who="cb" x={300} y={1420} s={1.3} e="neutral" mieng="neutral" nhin={4} />
        <Roi who="trien" x={480} y={1460} s={1.3} ngoi e="sad" mat="xuong" mieng="neutral" t={[460, 1340]} p={[540, 1340]} them={{ tap: "cuoiAmTocLat", shirt: "#4A4A52" }} />
        <g transform="translate(470 1420)"><rect x={-200} y={-60} width={400} height={20} fill="#E8E4DA" stroke={L} strokeWidth={4} /><rect x={-190} y={-40} width={380} height={120} fill="#3A6AA8" stroke={L} strokeWidth={4} /><rect x={-30} y={-78} width={110} height={24} fill="#FFF" stroke={L} strokeWidth={2} /></g>
        {/* hàng người cầm điện thoại */}{vach(6).map((_, i) => { const x = 680 + (i % 3) * 140 - Math.floor(i / 3) * 40, y = 1500 + Math.floor(i / 3) * 280, s = 1.3 + Math.floor(i / 3) * 0.35; return <g key={i}><Roi who={KH[i]} x={x} y={y} s={s} flip e="sad" mieng="neutral" nhin={-5} p={[x - 50 * s, y - 200 * s]} /><rect x={x - 50 * s - 14 * s} y={y - 200 * s - 30 * s} width={28 * s} height={50 * s} rx={5 * s} fill="#1E2026" stroke={L} strokeWidth={3} /><rect x={x - 50 * s - 10 * s} y={y - 200 * s - 25 * s} width={20 * s} height={38 * s} fill="#9AC8F0" /></g>; })}
        <Oi k={0.28} /></g>}
      {/* 30 · chập tối, đầu ngõ ven đê: hai bà mẹ đứng cạnh nhau nhìn ra đường; mẹ Xuyên mặc áo khoác công nhân xanh; xe đạp dựng bên */}
      {has("haiMe") && <g><g transform="translate(-200 -300) scale(1.3)"><Xom /></g>
        <XeDien x={880} y={1640} s={0.8} flip />
        <Roi who="meThao" x={390} y={1700} s={2.1} e="sad" mieng="neutral" nhin={5} p={[470, 1450]} />
        <MuBaoHiem x={472} y={1450} s={0.9} r={10} />
        <Roi who="meAo" x={640} y={1710} s={2.05} e="sad" mieng="neutral" nhin={4} />
        <Oi k={0.38} /></g>}
      {/* 30b · Hĩm đứng ở cửa nhà sáng đèn gọi ra ăn cơm; hai bà mẹ quay lưng đi vào */}
      {has("goi") && <g strokeLinejoin="round"><Troi g="toi" y={1100} mx={200} my={700} />
        <rect x={-300} y={360} width={1680} height={860} fill="#6A6A78" stroke={L} strokeWidth={6} /><path d="M-300 360 H1380 L1300 300 H-220Z" fill="#4A3A3A" stroke={L} strokeWidth={5} />
        <rect x={320} y={560} width={440} height={660} fill="#FFD890" stroke={L} strokeWidth={6} /><Quang x={540} y={900} r={700} k={0.75} c="#FFC860" />
        {/* trong nhà: mâm cơm trên chiếu, ban thờ có ảnh Thạo nhỏ */}<g transform="translate(540 1120)"><ellipse rx={160} ry={30} fill="#C8962E" stroke={L} strokeWidth={4} />{[-80, 0, 80].map((c) => <ellipse key={c} cx={c} cy={-10} rx={34} ry={10} fill="#F4F0E4" stroke={L} strokeWidth={2} />)}</g>
        <Roi who="him" x={540} y={1240} s={1.4} e="happy" mieng="neutral" o={noi} nhin={0} p={[680, 950]} gp={1} />
        <rect x={-300} y={1220} width={1680} height={1200} fill="#4A4448" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1260 + i * i * 10} H1380`} stroke="#2A2428" strokeWidth={4} />)}
        <Roi who="meThao" x={380} y={1820} s={2.1} lung />
        <Roi who="meAo" x={720} y={1830} s={2.05} lung />
        <g transform="translate(720 1440)"><path d="M-80 -80 Q0 -100 80 -80 L84 110 H-84Z" fill={XANH_CN} opacity={0} /></g>
        <Oi k={0.36} /></g>}
      {has("aoGap") && <AoGap x={540} y={1400} />}
    </g>
  );
};

export const NGOAI_BG: Record<string, BgTap> = {
  cuoiAmNgoai: {
    label: "Ngoài trời, nơi công cộng ở Ứng Hòa (dựng): cổng khu công nghiệp tan ca, hành lang bệnh viện huyện đêm, xóm ven đê đầu ngõ cổng bê tông chập tối, quán bánh cuốn đầu chợ, quầy ngân hàng, sân ủy ban xã; người vẽ sẵn",
    variants: { kcn: "cổng khu công nghiệp chiều tan ca, cô công nhân gọi video cười", vien: "hành lang bệnh viện đêm, mẹ ôm áo khoác, con trai tựa tường", vienCan: "(cận) như vien",
      quan: "quán bánh cuốn, chị bán hàng tráng bánh", ngo: "đầu ngõ chập tối, bà mẹ cầm mũ bảo hiểm", tien: "bà mẹ đưa tiền thừa cho khách, khóc", nganHang: "quầy ngân hàng, cất tiền vào túi",
      meGat: "hai mẹ con ra khỏi ngân hàng", de: "đường đê, người đi xe máy, bà đứng đầu ngõ xa", ngoBa: "nhìn từ tay lái xe máy: bà đứng đầu ngõ mắt sưng", roGa: "người đi xe máy ngoái lại rồi rồ ga",
      uyBan: "sân ủy ban xã, hàng người cầm điện thoại, thầy ký giấy", haiMe: "hai bà mẹ đứng đầu ngõ, một bà mặc áo khoác công nhân", goi: "chị gái gọi từ cửa nhà sáng đèn, hai bà quay vào",
      noi: "người chính mở miệng theo giọng cảnh" },
    outdoor: true,
    render: (v) => <NgoaiBg variant={v} />,
  },
};
