import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bao, Bat, ChongBao, Chu, CotDien, DienThoai, FONT, Nen, Oi, Quang, r01, Ruong, Troi, useHas, XeMay, XeTai, XomXa } from "./XayMoChung";
import { KH, L, Roi, vach } from "./XayMoNguoi";

/* NGOÀI LÀNG, PHỐ HUYỆN (Kiến Xương, dựng): xưởng mộc của bố đầu làng (khung sắt mái tôn, biển chữ đỏ, gỗ xếp; góc kho cháy đen), sân nhà chú Hai có xe tải,
 * nhà ống đang xây (giàn giáo tre), ngân hàng huyện (quầy kính), cửa hàng vật liệu đầu xã (bao xi măng, sắt cây), cổng nhà chú Ất (đêm bị sơn chữ đòi nợ),
 * con đê chạng vạng, điện thầy Chiểu ở huyện bên khóa cửa dán "CHO THUÊ". Tên trên biển đều dựng. */
const Z = (cx: number, cy: number, k: number, tx = 540, ty = 960) => `translate(${tx - cx * k} ${ty - cy * k}) scale(${k})`;
/** biển hiệu chữ: gốc = tâm */
const Bien: React.FC<{ x: number; y: number; w: number; h?: number; nen?: string; c?: string; s?: number; children: React.ReactNode; s2?: string }> = ({ x, y, w, h = 110, nen = "#F2F0E8", c = "#B8241E", s = 50, children, s2 }) => (
  <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={nen} stroke={L} strokeWidth={6} /><text x={0} y={s2 ? -4 : s * 0.36} fontFamily={FONT} fontSize={s} fontWeight={900} fill={c} textAnchor="middle" textLength={w - 60} lengthAdjust="spacingAndGlyphs">{children}</text>{s2 && <text x={0} y={36} fontFamily={FONT} fontSize={s * 0.5} fontWeight={700} fill="#3A3A44" textAnchor="middle">{s2}</text>}</g>
);
/** sân xi măng / đường bê tông xóm: từ y tới hết khung */
const San: React.FC<{ y: number; c?: string; d?: string }> = ({ y, c = "#B8B2A4", d = "#9A9486" }) => <g><path d={`M-300 ${y} H1380 V2300 H-300Z`} fill={c} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${y + 40 + i * i * 14} H1380`} stroke={d} strokeWidth={3} opacity={0.6} />)}{vach(9).map((_, i) => <path key={i} d={`M${-200 + i * 170} ${y} L${-900 + i * 340} 2300`} stroke={d} strokeWidth={2.4} opacity={0.5} />)}</g>;
/** đống gỗ xẻ xếp: gốc = tâm đáy */
const DongGo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{vach(6).map((_, i) => <g key={i}><rect x={-200 + (i % 2) * 20} y={-30 - i * 30} width={400} height={30} fill={i % 2 ? "#C8925A" : "#B8824A"} stroke={L} strokeWidth={3} />{vach(3).map((_, k) => <ellipse key={k} cx={-160 + k * 140 + (i % 2) * 20} cy={-15 - i * 30} rx={14} ry={10} fill="#E8C08A" stroke={L} strokeWidth={2} />)}</g>)}</g>;
/** tủ gỗ làm dở phủ bạt: gốc = tâm đáy */
const TuPhuBat: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#5A7A9A" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-130 0 L-120 -380 Q0 -420 120 -380 L130 0Z" fill={c} stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <path key={i} d={`M${-90 + i * 60} -390 Q${-80 + i * 60} -200 ${-96 + i * 64} 0`} stroke="#000" strokeOpacity={0.2} strokeWidth={5} fill="none" />)}<rect x={-120} y={-30} width={60} height={30} fill="#8A5A34" stroke={L} strokeWidth={3} /></g>;
/** xưởng mộc nhìn ngoài: khung sắt, mái tôn, biển. chay: góc kho phải cháy đen; nua: một nửa ngăn tôn, người khác thuê */
const Xuong: React.FC<{ chay?: boolean; nua?: boolean }> = ({ chay, nua }) => {
  const f = useCurrentFrame();
  return <g strokeLinejoin="round">
    <Troi g="ngay" y={900} mx={900} my={220} /><XomXa y={860} s={0.7} />
    <path d="M-120 520 L540 380 L1200 520 V1240 H-120Z" fill="#C8C4BC" stroke={L} strokeWidth={6} />
    <path d="M-160 540 L540 360 L1240 540 L1240 580 L540 410 L-160 580Z" fill="#8AA0B0" stroke={L} strokeWidth={6} />{vach(22).map((_, i) => <path key={i} d={`M${-150 + i * 64} ${540 - (i < 11 ? i * 16 : (21 - i) * 16)} v40`} stroke="#5A7080" strokeWidth={4} />)}
    {chay && <g><path d="M820 470 L1240 560 V1240 H820Z" fill="#2A2420" opacity={0.85} /><path d="M840 480 q60 80 20 180 q80 -40 120 60 q40 -90 120 -20 q30 -60 140 -100" stroke="#120E0C" strokeWidth={30} fill="none" opacity={0.7} /><path d="M900 440 L1000 470 L960 520Z M1080 500 L1160 520 L1120 580Z" fill="#120E0C" /></g>}
    <rect x={60} y={700} width={680} height={540} fill="#3A2A22" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M60 ${720 + i * 30} H740`} stroke="#5A6470" strokeWidth={8} />)}
    <rect x={60} y={960} width={680} height={280} fill="#4A3A2A" /><DongGo x={240} y={1240} s={0.7} /><TuPhuBat x={560} y={1240} s={0.6} />
    {nua ? <g><path d="M760 520 V1240" stroke={L} strokeWidth={10} /><rect x={770} y={640} width={420} height={600} fill="#8A96A2" stroke={L} strokeWidth={5} />{vach(10).map((_, i) => <path key={i} d={`M${790 + i * 40} 650 V1230`} stroke="#6A7682" strokeWidth={5} />)}<Bien x={980} y={600} w={380} h={90} nen="#2A5AA8" c="#FFF" s={40}>KHO HÀNG</Bien></g> : null}
    <Bien x={nua ? 400 : 540} y={600} w={nua ? 560 : 760} nen="#F6F2E2" c="#B8241E" s={56} s2="Đóng tủ · giường · bàn ghế">XƯỞNG MỘC VƯỢNG</Bien>
    <San y={1240} />
    {!chay && <g opacity={0.4}>{vach(10).map((_, i) => <circle key={i} cx={200 + r01(i, 3) * 500} cy={1000 + ((f * 0.8 + r01(i, 4) * 300) % 300)} r={3} fill="#E8D8B0" />)}</g>}
  </g>;
};

const PhoBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 4 · xưởng mộc đầu làng vắng đơn: cửa mở nửa, gỗ xếp, tủ làm dở phủ bạt; Vững đứng ở sân */}
      {has("xuongXa") && <g><Xuong /><XeMay x={880} y={1420} s={0.8} flip mau="#2A4A8A" />
        <Roi who="vung" x={260} y={1760} s={2.0} e="sad" mieng="neutral" nhin={5} /><Oi k={0.3} /></g>}
      {/* 4b · trong kho: một góc tường cháy đen, xà ám khói, tủ bàn làm dở phủ bạt; bố ngồi ghế nhựa nhìn giấy báo nợ ngân hàng */}
      {has("xuong") && !has("xuongXa") && !has("xuongNua") && <g strokeLinejoin="round">
        <Nen c={["#5A5048", "#6A6056", "#4A4038"]} y={1260} />
        <path d="M600 -300 H1380 V1260 H600Z" fill="#1E1A18" /><path d="M620 -300 q80 300 0 600 q120 200 40 500 q100 100 60 460" stroke="#0E0C0A" strokeWidth={60} fill="none" opacity={0.8} />
        {[180, 520, 860].map((c) => <rect key={c} x={c - 18} y={-300} width={36} height={1560} fill={c > 600 ? "#1A1410" : "#6A5A4A"} stroke={L} strokeWidth={4} />)}
        <path d="M-300 160 H1380" stroke="#3A2A20" strokeWidth={40} /><path d="M700 160 H1380" stroke="#120E0C" strokeWidth={40} />
        <Quang x={300} y={300} r={600} k={0.4} c="#E8F0FF" /><rect x={200} y={180} width={200} height={140} fill="#C8DCEC" stroke={L} strokeWidth={5} />
        <path d="M-300 1260 H1380 V2300 H-300Z" fill="#6A5E52" />{vach(30).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1300 - 100} cy={1300 + r01(i, 3) * 500} rx={10 + r01(i, 4) * 30} ry={4} fill="#C8A87A" opacity={0.5} />)}
        <TuPhuBat x={140} y={1300} s={1.1} /><TuPhuBat x={420} y={1280} s={0.9} c="#4A6A5A" /><DongGo x={900} y={1320} s={0.9} />
        <path d="M800 1300 L860 1080 L980 1100 L940 1300Z" fill="#1A1410" stroke={L} strokeWidth={4} />
        <Roi who="bo" x={620} y={1780} s={2.1} ngoi e="sad" mat="xuong" mieng="neutral" dau={10} t={[520, 1560]} p={[660, 1560]} tham />
        <g transform="translate(590 1550) rotate(-4)"><rect x={-90} y={-60} width={180} height={120} fill="#F4F2EA" stroke={L} strokeWidth={4} /><Chu x={0} y={-24} s={17} c="#1A3A7A" a="middle" b={900}>THÔNG BÁO NỢ ĐẾN HẠN</Chu>{vach(3).map((_, i) => <path key={i} d={`M-70 ${0 + i * 18} H70`} stroke="#5A5A66" strokeWidth={3} />)}</g>
        <Roi who="bo" x={620} y={1780} s={2.1} ngoi chiTay t={[520, 1560]} p={[660, 1560]} />
        <Oi k={0.45} /></g>}
      {/* 4c · sân nhà chú Hai: xe tải ben đỗ, chú Hai ngồi bậc thềm ôm đầu */}
      {has("xeTai") && <g><Troi g="ngay" y={900} /><rect x={-300} y={870} width={1680} height={460} fill="#7A9A4A" /><XomXa y={880} s={0.8} /><path d="M-300 1080 H1380 V1310 H-300Z" fill="#C8C2B0" stroke={L} strokeWidth={4} />
        <path d="M-300 600 H500 V1300 H-300Z" fill="#E8DCC0" stroke={L} strokeWidth={6} /><rect x={-100} y={760} width={260} height={420} fill="#7A5A3A" stroke={L} strokeWidth={5} /><path d="M-320 620 L520 560 L520 600 L-320 660Z" fill="#B84A3A" stroke={L} strokeWidth={5} />
        <San y={1300} /><XeTai x={760} y={1400} s={0.9} flip />
        <rect x={-300} y={1300} width={560} height={50} fill="#A8A498" stroke={L} strokeWidth={4} />
        <Roi who="hai" x={180} y={1660} s={2.0} ngoi e="sad" mat="nham" mieng="neutral" dau={14} t={[150, 1180]} p={[260, 1180]} />
        <Oi k={0.3} /></g>}
      {/* 4d · nhà ống đang xây, giàn giáo tre; chú Ất đứng sàn tầng một nghe điện thoại, quay mặt đi */}
      {has("congTrinh") && <g strokeLinejoin="round"><Troi g="ngay" y={1000} mx={200} /><XomXa y={980} s={0.7} />
        <path d="M200 160 H900 V1360 H200Z" fill="#B8B4AC" stroke={L} strokeWidth={6} /><path d="M200 760 H900 V800 H200Z" fill="#9A968C" stroke={L} strokeWidth={5} />{[260, 840].map((c) => <rect key={c} x={c - 30} y={160} width={60} height={1200} fill="#A8A49C" stroke={L} strokeWidth={4} />)}
        {vach(3).map((_, r) => vach(9).map((_, c) => <rect key={`${r}${c}`} x={290 + c * 60} y={1240 - r * 40} width={60} height={40} fill="#B8503A" stroke="#7A2E20" strokeWidth={3} />))}
        {vach(6).map((_, i) => <path key={i} d={`M${140 + i * 160} 100 V1400`} stroke="#C8A86A" strokeWidth={14} />)}{vach(5).map((_, i) => <path key={i} d={`M120 ${300 + i * 240} H980`} stroke="#B8985A" strokeWidth={12} />)}
        <San y={1360} c="#A89E8A" d="#8A806A" /><Bao x={160} y={1500} s={0.9} /><Bao x={300} y={1520} s={0.9} r={4} />
        <Roi who="atMu" x={600} y={760} s={1.55} flip e="sad" mieng="neutral" nhin={-8} p={[560, 400]} gp={1} />
        <g transform="translate(560 400) rotate(-14)"><rect x={-16} y={-32} width={32} height={64} rx={6} fill="#16181E" stroke={L} strokeWidth={3} /></g>
        <Oi k={0.3} /></g>}
      {/* 11 · ngân hàng huyện: quầy kính, nhân viên áo trắng; bố ký giấy vay, sổ đỏ đặt trên quầy */}
      {has("nganHang") && <g strokeLinejoin="round"><Nen c={["#E8EEF2", "#D8E2EA", "#C8D4DE"]} y={1300} />
        <Bien x={540} y={260} w={700} h={100} nen="#1E5A9A" c="#FFF" s={44}>QUẦY GIAO DỊCH SỐ 2</Bien>
        <rect x={-300} y={420} width={1680} height={20} fill="#9AAAB8" />
        <Roi who="nganHang" x={600} y={1300} s={1.6} flip e="neutral" mieng="neutral" nhin={-5} />
        <path d="M-300 600 H1380" stroke="#C8D8E8" strokeWidth={6} opacity={0.6} /><rect x={-300} y={440} width={1680} height={720} fill="#DCECF6" opacity={0.25} /><path d="M100 460 L300 1150 M700 460 L900 1150" stroke="#FFF" strokeWidth={14} opacity={0.4} />
        <path d="M-300 1150 H1380 V1300 H-300Z" fill="#8A6A4A" stroke={L} strokeWidth={6} /><path d="M-300 1170 H1380" stroke="#B8946A" strokeWidth={6} />
        <g transform="translate(900 1190) rotate(-8)"><rect x={-110} y={-70} width={220} height={140} rx={6} fill="#D8506A" stroke={L} strokeWidth={5} /><Chu x={0} y={-18} s={18} c="#F8E8C8" a="middle" b={900}>GIẤY CHỨNG NHẬN</Chu><Chu x={0} y={10} s={14} c="#F8E8C8" a="middle" b={700}>QUYỀN SỬ DỤNG ĐẤT</Chu><circle cx={0} cy={40} r={16} fill="#F2C84A" opacity={0.8} /></g>
        <path d="M-300 1300 H1380 V2300 H-300Z" fill="#C8CCD0" />{vach(6).map((_, i) => <path key={i} d={`M-300 ${1340 + i * i * 20} H1380`} stroke="#A8ACB0" strokeWidth={3} />)}
        <Roi who="bo" x={330} y={1980} s={2.6} lung t={[420, 1230]} p={[600, 1220]} />
        <g transform="translate(640 1210)"><rect x={-100} y={-40} width={200} height={80} fill="#F6F6F2" stroke={L} strokeWidth={4} /><path d="M-60 10 q20 -20 40 0 q20 20 40 -6" stroke="#1E3A8A" strokeWidth={4} fill="none" /></g>
        <Oi k={0.25} /></g>}
      {/* 12 · cửa hàng vật liệu đầu xã: bao xi măng chất cao, sắt cây; Vững cầm điện thoại, chủ cửa hàng ghi sổ */}
      {has("cuaHang") && <g strokeLinejoin="round"><Troi g="ngay" y={800} />
        <path d="M-300 300 H1380 V1300 H-300Z" fill="#E8E0CC" stroke={L} strokeWidth={6} />
        <Bien x={540} y={380} w={900} h={130} nen="#F2D23A" c="#B8241E" s={58} s2="Xi măng · sắt thép · gạch · cát">VẬT LIỆU XÂY DỰNG HẢI LÝ</Bien>
        <rect x={-100} y={480} width={1280} height={820} fill="#4A4038" stroke={L} strokeWidth={6} />
        <ChongBao x={260} y={1290} s={0.75} n={60} /><g>{vach(14).map((_, i) => <path key={i} d={`M${760 + i * 18} 600 L${750 + i * 18} 1290`} stroke="#6A6A72" strokeWidth={8} />)}</g>
        <San y={1300} c="#B8AE98" d="#9A907A" />
        <rect x={420} y={1180} width={360} height={200} fill="#8A6A4A" stroke={L} strokeWidth={5} />
        <Roi who="cuaHang" x={600} y={1260} s={1.4} e="happy" mieng="neutral" nhin={6} />
        <g transform="translate(560 1200)"><rect x={-90} y={-30} width={180} height={60} fill="#F4F0E2" stroke={L} strokeWidth={3} />{vach(3).map((_, i) => <path key={i} d={`M-70 ${-16 + i * 14} H70`} stroke="#2A3A7A" strokeWidth={3} />)}</g>
        <Roi who="vung" x={240} y={1820} s={2.2} e="neutral" mieng="neutral" nhin={6} p={[400, 1350]} />
        <g transform="translate(400 1330) rotate(-10)"><rect x={-24} y={-46} width={48} height={92} rx={8} fill="#16181E" stroke={L} strokeWidth={3} /><rect x={-18} y={-38} width={36} height={74} rx={3} fill="#E8F2FC" /><rect x={-18} y={-38} width={36} height={14} fill="#1F7AE8" /></g>
        <XeTai x={1100} y={1500} s={0.6} flip /><Oi k={0.25} /></g>}
      {/* 19c · đêm tháng Sáu: cổng nhà chú Ất, tường bị sơn đỏ chữ đòi nợ, hai người đi xe máy rọi đèn vào cổng */}
      {has("doa") && <g strokeLinejoin="round"><Troi g="dem" y={900} />
        <path d="M-300 520 H1380 V1300 H-300Z" fill="#4A4A54" stroke={L} strokeWidth={6} />
        <text x={300} y={920} fontFamily={FONT} fontSize={130} fontWeight={900} fill="#D8201C" transform="rotate(-4 300 920)" opacity={0.9}>TRẢ NỢ</text><path d="M120 960 q10 60 0 120 M380 970 q8 50 -4 110" stroke="#D8201C" strokeWidth={8} fill="none" />
        <rect x={640} y={660} width={420} height={640} fill="#2A2A30" stroke={L} strokeWidth={6} />{vach(9).map((_, i) => <path key={i} d={`M${660 + i * 46} 660 V1300`} stroke="#4A4A54" strokeWidth={8} />)}
        <San y={1300} c="#2E2E34" d="#24242A" />
        <path d="M1380 1480 L760 1100 L700 1300 Z" fill="#FFF6C8" opacity={0.18} />
        <XeMay x={1040} y={1640} s={1.1} flip mau="#1E1E22" den />
        <Roi who="h6" x={1080} y={1560} s={1.6} lung them={{ shirt: "#1A1A20" }} /><Roi who="h1" x={940} y={1580} s={1.6} lung them={{ shirt: "#24242A" }} />
        <g transform="translate(820 1680)"><rect x={-40} y={-90} width={80} height={90} rx={8} fill="#C8302A" stroke={L} strokeWidth={4} /><rect x={-14} y={-110} width={28} height={22} fill="#2A2A30" stroke={L} strokeWidth={3} /></g>
        <Oi k={0.55} /></g>}
      {/* 21c · chạng vạng trên đê: đoàn xe máy của cả họ lên đền; Vững ngồi sau xe nhìn màn hình điện thoại */}
      {has("de") && <g strokeLinejoin="round"><Troi g="toi" y={1000} mx={260} my={760} /><Quang x={260} y={780} r={700} k={0.5} c="#FF9A50" />
        <path d="M-300 1000 H1380 V1150 H-300Z" fill="#4A4A6A" /><path d="M-300 1060 Q540 1040 1380 1070" stroke="#8A8AB0" strokeWidth={4} fill="none" opacity={0.6} />
        <path d="M-300 1150 L1380 1150 L1380 1260 L-300 1260Z" fill="#6A6A58" stroke={L} strokeWidth={4} /><path d="M-300 1260 L1380 1260 L1380 2300 H-300Z" fill="#3A4A2E" />
        {vach(4).map((_, i) => <g key={i}><XeMay x={980 - i * 260} y={1250} s={0.42} flip mau={["#2A4A8A", "#8A2A2A", "#3A3A3A", "#5A6A2A"][i]} den /><Roi who={KH[i + 2]} x={980 - i * 260} y={1190} s={0.55} flip ngoi /></g>)}
        <XeMay x={460} y={1900} s={1.4} flip mau="#B8302A" />
        <Roi who="bo" x={380} y={1700} s={1.9} flip ngoi e="sad" mieng="neutral" nhin={-6} />
        <Roi who="vung" x={680} y={1720} s={1.9} flip ngoi e="sad" mat="xuong" mieng="neutral" dau={8} p={[620, 1460]} />
        <g transform="translate(620 1450) rotate(-30)"><rect x={-24} y={-44} width={48} height={88} rx={8} fill="#16181E" stroke={L} strokeWidth={3} /><rect x={-18} y={-36} width={36} height={70} rx={3} fill="#C8DCEC" /></g><Quang x={620} y={1450} r={160} k={0.4} c="#D8ECFF" />
        <Oi k={0.45} /></g>}
      {/* 28 · điện thầy Chiểu ở huyện bên: nhà ống, cửa sắt khóa xích, dán tờ "CHO THUÊ"; bố và chú Hai đứng trước cổng */}
      {has("dienKhoa") && <g strokeLinejoin="round"><Troi g="ngay" y={700} mx={180} />
        <path d="M120 -300 H960 V1300 H120Z" fill="#E8D8B8" stroke={L} strokeWidth={6} /><path d="M100 520 H980 V560 H100Z" fill="#B8A88A" stroke={L} strokeWidth={5} /><rect x={260} y={100} width={560} height={300} fill="#8AA8C0" stroke={L} strokeWidth={5} />
        <Bien x={540} y={620} w={560} h={90} nen="#B8241E" c="#F2D27A" s={40}>ĐIỆN THỜ · XEM NGÀY</Bien>
        <rect x={200} y={700} width={680} height={600} fill="#5A5E66" stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M200 ${730 + i * 40} H880`} stroke="#3E424A" strokeWidth={6} />)}
        <path d="M480 1000 q60 40 120 0" stroke="#9AA0A8" strokeWidth={10} fill="none" /><rect x={520} y={1010} width={40} height={50} rx={6} fill="#C8962E" stroke={L} strokeWidth={4} />
        <g transform="translate(700 880) rotate(4)"><rect x={-110} y={-70} width={220} height={140} fill="#FFFFFF" stroke={L} strokeWidth={4} /><Chu x={0} y={-12} s={40} c="#D8201C" a="middle" b={900}>CHO THUÊ</Chu><Chu x={0} y={40} s={22} c="#2A2A34" a="middle" b={700}>LH: 09xx xxx xxx</Chu></g>
        <San y={1300} />
        <Roi who="bo" x={340} y={1820} s={2.1} lung /><Roi who="hai" x={720} y={1850} s={2.2} lung />
        <Oi k={0.3} /></g>}
      {/* 29 · xưởng của bố: một nửa ngăn tôn, người khác thuê làm kho hàng; bố đứng nhìn */}
      {has("xuongNua") && <g><Xuong nua /><XeTai x={1000} y={1440} s={0.55} flip />
        <Roi who="bo" x={300} y={1760} s={2.0} lung /><Oi k={0.3} /></g>}
      {/* 29b · sáng sớm: chú Ất đeo ba lô đi ra đường làng; thím đứng ở cổng nhà (dán tờ "BÁN NHÀ"), không tiễn */}
      {has("di") && <g strokeLinejoin="round"><Troi g="som" y={900} />
        <path d="M-300 420 H600 V1300 H-300Z" fill="#D8D0C0" stroke={L} strokeWidth={6} /><rect x={-40} y={760} width={380} height={540} fill="#4A4A54" stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <path key={i} d={`M${-20 + i * 50} 760 V1300`} stroke="#6A6A74" strokeWidth={8} />)}
        <g transform="translate(460 880) rotate(-3)"><rect x={-100} y={-60} width={200} height={120} fill="#FFFFFF" stroke={L} strokeWidth={4} /><Chu x={0} y={-6} s={36} c="#D8201C" a="middle" b={900}>BÁN NHÀ</Chu><Chu x={0} y={38} s={18} c="#2A2A34" a="middle" b={700}>chính chủ</Chu></g>
        <path d="M600 900 H1380 V1300 H600Z" fill="#6A8A4A" /><Ruong y0={1100} y1={1300} mua="ra" bo={false} />
        <San y={1300} />
        <Roi who="thim" x={200} y={1560} s={1.6} e="sad" mat="xuong" mieng="neutral" t={[150, 1300]} p={[240, 1300]} />
        <Roi who="at" x={800} y={1800} s={2.1} lung them={{ tap: "xayMoAoTho" }} />
        <g transform="translate(800 1300)"><rect x={-90} y={-60} width={180} height={260} rx={30} fill="#3A4A3A" stroke={L} strokeWidth={5} /><rect x={-60} y={60} width={120} height={70} rx={10} fill="#2A3A2A" stroke={L} strokeWidth={3} /></g>
        <Oi k={0.3} /></g>}
    </g>
  );
};

export const PHO_BG: Record<string, BgTap> = {
  xayMoPho: {
    label: "Ngoài làng, phố huyện Thái Bình (dựng): xưởng mộc mái tôn biển đỏ (góc kho cháy đen, nửa xưởng cho thuê), sân xe tải, nhà ống đang xây giàn giáo tre, quầy ngân hàng huyện, cửa hàng vật liệu xây dựng, cổng bị sơn chữ đòi nợ, đê chạng vạng đoàn xe máy, điện thầy khóa cửa dán 'CHO THUÊ'; người vẽ sẵn",
    variants: { xuongXa: "xưởng mộc vắng đơn, người kể đứng sân", xuong: "trong kho cháy góc, bố ngồi nhìn giấy báo nợ", xeTai: "chú Hai ngồi bậc thềm cạnh xe tải ôm đầu", congTrinh: "nhà ống đang xây, chú út nghe điện thoại quay đi", nganHang: "quầy ngân hàng, ký giấy vay, sổ đỏ", cuaHang: "cửa hàng vật liệu, đặt xi măng", doa: "đêm, cổng bị sơn TRẢ NỢ, hai người xe máy", de: "đê chạng vạng, đoàn xe máy lên đền", dienKhoa: "điện thầy khóa cửa CHO THUÊ", xuongNua: "nửa xưởng người khác thuê", di: "chú út đeo ba lô đi, thím đứng cổng BÁN NHÀ", noi: "người chính mở miệng theo giọng cảnh" },
    outdoor: true,
    render: (v) => <PhoBg variant={v} />,
  },
};
export { Bat, CotDien, DienThoai, r01 };
