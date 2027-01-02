import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { BAC_T, L, LAM, len, Ng, Roi, useNoi, vach } from "./DatGiaNguoi";
import { BangThucDon, DanNguyet, DO_LED, GiaQuay, HONG } from "./DatGiaChung";

/* NGOÀI TRỜI tập "Điện nhận đặt giá trước":
 * datGiaCong: mặt tiền nhà ống ba tầng điện Phúc Cường, cổng sắt xếp, biển đỏ chữ vàng, bảng thực đơn mica treo cổng, cây bàng, cột điện.
 * datGiaXuong: xưởng tàu bên sông (vỏ tàu sơn đỏ, cần cẩu vàng): han (hồi tưởng, ban ngày) · khoa (cổng khóa xích, chiều) · dem (ca đêm).
 * datGiaDenLang: đền làng hồi tưởng, mái ngói rêu, ban Ông Bảy ngai phủ khăn lam (ngày cưới).
 * datGiaBaoHa: bậc đá đền Bảo Hà ven sông Hồng, sương sớm, cổng xa (chỉ là nơi tạ lỗi). */
const NhaOng: React.FC<{ toi: boolean }> = ({ toi }) => {
  const f = useCurrentFrame();
  return <g strokeLinejoin="round">
    {/* nhà bên trái, bên phải */}<R x={-200} y={180} w={330} h={1000} f={toi ? "#4A4A58" : "#C8B898"} k={8} /><R x={950} y={260} w={330} h={920} f={toi ? "#3E4A54" : "#A8B8B0"} k={8} />{[[-140, 300], [-140, 640], [1000, 380], [1000, 700]].map(([x, y], i) => <R key={i} x={x} y={y} w={200} h={220} f={toi ? (i % 2 ? "#FFC870" : "#2A2A34") : "#6A8A9A"} k={6} />)}
    {/* nhà ống ba tầng */}<R x={130} y={0} w={820} h={1180} f={toi ? "#5A3A44" : "#E8D8C8"} k={9} />
    {[110, 430].map((y) => <g key={y}><R x={190} y={y} w={700} h={240} f={toi ? "#2A1A22" : "#8AA8B8"} k={7} />{vach(6).map((_, i) => <path key={i} d={`M${190 + (i + 1) * 100} ${y} V${y + 240}`} stroke={L} strokeWidth={5} />)}{toi && <rect x={200} y={y + 10} width={680} height={220} fill={DO_LED} opacity={0.25} />}<path d={`M150 ${y + 250} H930`} stroke={L} strokeWidth={14} /></g>)}
    {/* biển đỏ chữ vàng */}<R x={170} y={700} w={740} h={130} f="#B8202E" k={8} /><Chu x={540} y={790} s={72} c="#FFD86A" a="middle" b={900} w={640}>ĐIỆN PHÚC CƯỜNG</Chu>{toi && <path d="M176 706 H904 V824 H176Z" fill="none" stroke={HONG} strokeWidth={6} strokeDasharray="6 16" strokeDashoffset={-f * 2} />}
    {/* cửa: cổng sắt xếp kéo một nửa, trong sáng đỏ */}<rect x={190} y={850} width={700} height={330} fill={toi ? "#4A0E1E" : "#3A2A2E"} /><Quang x={540} y={1000} r={360} k={toi ? 0.8 : 0.3} c={DO_LED} />{vach(9).map((_, i) => <path key={i} d={`M${560 + i * 38} 850 V1180`} stroke="#6A6A74" strokeWidth={9} />)}<path d="M560 870 H890 M560 1000 H890 M560 1130 H890" stroke="#6A6A74" strokeWidth={6} />
    {/* cột điện, dây */}<path d="M1040 -100 V1180" stroke={L} strokeWidth={26} /><path d="M1040 -100 V1180" stroke="#9A9A9A" strokeWidth={16} /><path d="M-100 120 Q500 220 1040 90 M-100 160 Q600 260 1040 130" stroke="#111" strokeWidth={4} fill="none" />
    {/* cây bàng */}<path d="M60 1180 V600" stroke="#4A3020" strokeWidth={36} /><g fill={toi ? "#1E3A2A" : "#4E8A3E"} stroke={L} strokeWidth={5}>{[[0, 520, 150], [150, 560, 120], [-60, 640, 110]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.55} />)}</g>
    <rect x={-300} y={1180} width={1680} height={900} fill={toi ? "#3A3A42" : "#9A9894"} /><path d="M-300 1180 H1380" stroke={L} strokeWidth={8} />{vach(5).map((_, i) => <path key={i} d={`M${-200 + i * 300} 1180 L${-400 + i * 420} 1960`} stroke={toi ? "#2E2E36" : "#8A8884"} strokeWidth={6} />)}
  </g>;
};

const Cong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Cong", variant), toi = !(has("doi") || has("be")), run = Math.sin(f / 4) * 5;
  const tr = has("gan") ? "translate(-300 -700) scale(1.55)" : undefined;
  return (
    <g>
      <Nen c={toi ? ["#0E1230", "#2A2650", "#5A3A5A"] : ["#7CB0D8", "#B8D8E8", "#E8E8DC"]} y={1200} />
      <g transform={tr}>
        <NhaOng toi={toi} />
        {/* bảng mica treo bên cổng (y nguyên mọi cảnh) */}
        {!has("be") && <BangThucDon x={360} y={1000} s={0.42} sang={has("dan")} />}
        {/* 7 · Cường dán bảng (áo phông) */}
        {has("dan") && <g><Roi who="cuong" x={600} y={1700} s={2.3} e="happy" mat="mo" mieng="happy" nhin={-6} t={[260, 900 + run]} p={[470, 1090]} /><g transform="translate(560 1660)"><path d="M-30 0 V-120 M-30 -120 h60 V0" stroke={L} strokeWidth={8} fill="#C8C8D0" /></g></g>}
        {/* 8 · ông Khoát vác bao đàn nhìn bảng, hỏi · 8b Cường vỗ vai bác, đáp */}
        {(has("khoat") || has("cuong")) && <g>
          <Roi who="khoat" x={has("cuong") ? 360 : 300} y={1780} s={2.35} e={has("khoat") ? "sad" : "neutral"} mat="mo" mieng="sad" o={has("khoat") ? noi : 0} nhin={has("cuong") ? 6 : -4} dau={-4} t={[220, 1360]} p={[400, 1180]} /><g transform="translate(250 1500) rotate(-20)"><DanNguyet x={0} y={0} s={0.55} r={10} /></g>
          <Roi who="cuong" x={has("cuong") ? 760 : 820} y={1800} s={2.35} e="happy" mat={has("cuong") ? "cuoi" : "mo"} mieng="happy" o={has("cuong") ? noi : 0} nhin={-7} t={has("cuong") ? [480, 1160 + Math.abs(run) * 2] : [760, 1500]} />
        </g>}
        {/* 29 · sáng hôm sau: khách kéo đến đòi tiền, giơ điện thoại */}
        {has("doi") && <g><BangThucDon x={360} y={1000} s={0.42} sang={false} />{[[180, 1700, 0], [420, 1760, 1], [660, 1720, 2], [880, 1780, 3], [300, 1960, 4], [780, 1980, 6]].map(([x, y, i]) => <Ng key={i} who={`k${i + 1}`} x={x} y={y} size={560 + (y - 1700) * 0.9} p={i % 2 ? "point" : "hold"} e="angry" flip={x > 540} seed={i * 5} them={i % 2 ? undefined : { prop: "phone" }} />)}<Roi who="cuong" x={540} y={1300} s={1.4} e="sad" mat="mo" mieng="sad" cui={8} /></g>}
        {/* 29b · Cường gỡ bảng, bẻ đôi; loa, máy quay dồn ở cổng chờ bán */}
        {has("be") && <g><GiaQuay x={880} y={1420} s={0.45} live={false} /><g transform="translate(760 1420)"><R x={-70} y={-200} w={140} h={200} f="#1A1A22" k={6} r={8} /><circle cx={0} cy={-130} r={40} fill="#2A2A36" stroke="#5A5A6A" strokeWidth={5} /></g><g transform="translate(990 1380) rotate(-6)"><R x={-80} y={-50} w={160} h={70} f="#FBFAF4" k={5} /><Chu x={0} y={2} s={30} c="#C8202E" a="middle" b={900}>CẦN BÁN</Chu></g><Roi who="cuong" x={460} y={1800} s={2.4} e="sad" mat="mo" mieng="sad" nhin={2} cui={8} t={[290, 1300]} p={[620, 1300]} /><BangThucDon x={455} y={1330} s={0.5} be={len(f, 20, 60, 0, 1)} sang={false} /></g>}
      </g>
      <Oi k={toi ? 0.45 : 0.2} c="#0A0A1E" />
    </g>
  );
};

/* ---------- xưởng tàu ---------- */
const TiaLua: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => { const f = useCurrentFrame(); return <g><Quang x={x} y={y} r={300 * k} k={0.9} c="#BFE4FF" /><circle cx={x} cy={y} r={18 * k} fill="#FFFFFF" />{vach(16).map((_, i) => { const a = r01(i + f, 3) * Math.PI - Math.PI * 0.1, d = (40 + r01(i + f, 5) * 160) * k; return <path key={i} d={`M${x} ${y} l${Math.cos(a) * d} ${Math.sin(a) * d * 0.7 + d * 0.3}`} stroke={i % 2 ? "#FFE08A" : "#FFB040"} strokeWidth={4} strokeLinecap="round" />; })}</g>; };
const Xuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), han = has("han"), dem = has("dem"), chieu = has("khoa");
  return (
    <g>
      <Nen c={han ? ["#B8C8D0", "#E8D8B8", "#F0D8A8"] : dem ? ["#020414", "#0A1230", "#14204A"] : ["#3A2A50", "#B86A5A", "#F0A868"]} y={1200} />
      {han && <rect x={-200} y={-200} width={1480} height={2400} fill="#C8A060" opacity={0.12} />}
      {/* cần cẩu vàng, vỏ tàu sơn đỏ */}<g strokeLinejoin="round"><path d="M820 1100 V200 L560 120 V170 L800 240" stroke={L} strokeWidth={26} fill="none" /><path d="M820 1100 V200 L560 120" stroke="#E8B030" strokeWidth={16} fill="none" />{vach(8).map((_, i) => <path key={i} d={`M806 ${260 + i * 100} l28 50`} stroke="#E8B030" strokeWidth={8} />)}<path d="M600 140 V420" stroke="#222" strokeWidth={4} /><path d="M580 420 h40 l-6 30 h-28Z" fill="#555" />
        <path d="M-120 1000 L-60 560 H720 L760 1000Z" fill={dem ? "#5A1A1A" : "#A8302A"} stroke={L} strokeWidth={10} /><path d="M-90 720 H740" stroke={dem ? "#3A1A1A" : "#6A1A18"} strokeWidth={60} />{vach(9).map((_, i) => <path key={i} d={`M${-40 + i * 90} 560 V1000`} stroke={dem ? "#4A1414" : "#8A2420"} strokeWidth={5} />)}<path d="M-60 560 H720" stroke={L} strokeWidth={14} />{/* giàn giáo */}{[100, 400].map((x) => <path key={x} d={`M${x} 1000 V480 M${x + 120} 1000 V480 M${x} 600 H${x + 120} M${x} 800 H${x + 120} M${x} 600 L${x + 120} 800`} stroke="#5A5A64" strokeWidth={10} />)}</g>
      <rect x={-300} y={1000} width={1680} height={1000} fill={dem ? "#1A1A22" : "#6A6460"} /><path d="M-300 1000 H1380" stroke={L} strokeWidth={8} />{vach(6).map((_, i) => <circle key={i} cx={r01(i, 2) * 1000} cy={1100 + r01(i, 4) * 700} r={30 + r01(i, 6) * 40} fill={dem ? "#22222A" : "#5A544E"} opacity={0.6} />)}
      {/* 9 · hồi tưởng: Cường 25 tuổi hàn vỏ tàu */}
      {han && <g><Roi who="cuongTre" x={540} y={1760} s={2.4} e="happy" mat="mo" mieng="happy" nhin={6} t={[640, 1260]} p={[720, 1300]} /><path d="M440 1000 Q540 960 640 1000 L630 1030 H450Z" fill="#3A3A40" stroke={L} strokeWidth={6} /><path d="M720 1300 L800 1180" stroke={L} strokeWidth={14} strokeLinecap="round" /><TiaLua x={810} y={1170} k={0.8} /><rect x={-200} y={-200} width={1480} height={2400} fill="#E8C890" opacity={0.15} /></g>}
      {/* 10 · cổng xưởng khóa xích, thông báo; Cường ngồi bậc thềm xem điện thoại */}
      {chieu && <g><R x={60} y={760} w={960} h={420} f="none" k={0} />{vach(12).map((_, i) => <path key={i} d={`M${80 + i * 80} 760 V1180`} stroke="#4A4A54" strokeWidth={14} />)}<path d="M60 760 H1020 M60 970 H1020 M60 1180 H1020" stroke="#4A4A54" strokeWidth={14} /><path d="M520 900 q20 40 40 0 q20 40 40 0" stroke="#8A8A90" strokeWidth={12} fill="none" /><rect x={540} y={930} width={44} height={50} rx={6} fill="#B88A3A" stroke={L} strokeWidth={4} /><g transform="translate(260 880) rotate(-3)"><R x={-120} y={-70} w={240} h={150} f="#F4F0E4" k={6} /><Chu x={0} y={-22} s={26} c="#C8202E" a="middle" b={900}>THÔNG BÁO</Chu><Chu x={0} y={18} s={20} c="#2A2A30" a="middle" b={700}>Tạm dừng sản xuất</Chu><Chu x={0} y={48} s={20} c="#2A2A30" a="middle" b={700}>Cắt giảm lao động</Chu></g><path d="M-100 1300 H1180 V1360 H-100Z" fill="#8A8480" stroke={L} strokeWidth={7} /><Roi who="cuong" x={600} y={1760} s={2.3} quy e="sad" mat="mo" mieng="neutral" nhin={2} cui={14} dau={6} t={[560, 1500]} p={[650, 1490]} /><g transform="translate(605 1470)"><rect x={-40} y={-70} width={80} height={130} rx={10} fill="#1A1A22" stroke={L} strokeWidth={4} /><rect x={-32} y={-62} width={64} height={114} rx={5} fill="#FF6A8A" /><Quang x={0} y={-20} r={260} k={0.6} c="#FF6A9A" /></g></g>}
      {/* 30b · ca đêm: Cường áo bảo hộ, mặt nạ hàn, tia lửa lam */}
      {dem && <g>{vach(3).map((_, i) => <g key={i}><path d={`M${200 + i * 340} -100 V${120}`} stroke="#222" strokeWidth={5} /><circle cx={200 + i * 340} cy={140} r={26} fill="#E8F0FF" /><Quang x={200 + i * 340} y={160} r={300} k={0.5} c="#9AB8FF" /></g>)}<Roi who="cuongBaoHo" x={420} y={1780} s={2.5} quy e="neutral" mat="nham" mieng="neutral" nhin={6} cui={10} t={[560, 1300]} p={[640, 1330]} /><path d="M330 1120 H500 V1240 Q415 1270 330 1240Z" fill="#2A2A30" stroke={L} strokeWidth={6} /><rect x={370} y={1160} width={90} height={30} rx={6} fill="#4A6A3A" /><path d="M640 1330 L740 1200" stroke={L} strokeWidth={14} strokeLinecap="round" /><TiaLua x={750} y={1190} k={1} /></g>}
      <Oi k={dem ? 0.55 : 0.3} c="#0A0614" />
    </g>
  );
};

/* ---------- đền làng ngày cưới (hồi tưởng) ---------- */
const DenLang: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("DenLang", variant), gan = has("gan");
  return (
    <g>
      <g transform={gan ? "translate(-260 -560) scale(1.45)" : undefined}>
        <Nen c={["#C8B890", "#E0CCA0", "#EAD8B0"]} y={1200} />
        {/* mái ngói rêu, cột gỗ, hoành phi */}<path d="M-200 0 H1280 V160 Q540 120 -200 160Z" fill="#6A4A3A" stroke={L} strokeWidth={9} />{vach(14).map((_, i) => <path key={i} d={`M${-160 + i * 100} 10 q50 30 100 0`} stroke="#4A3A2A" strokeWidth={6} fill="none" />)}
        {[80, 1000].map((x) => <g key={x}><R x={x - 45} y={140} w={90} h={1060} f="#8A3A2A" k={9} /><path d={`M${x - 20} 140 V1200`} stroke="#B86A4A" strokeWidth={10} opacity={0.6} /></g>)}
        <R x={300} y={200} w={480} h={110} f="#2A1A12" k={8} /><path d="M330 255 H750" stroke="#E8B84A" strokeWidth={8} strokeDasharray="40 14" />
        {/* ban Ông Bảy: ngai phủ khăn lam, bát hương, đôi nến, bao thuốc, chén trà */}
        <g><R x={280} y={340} w={520} h={420} f="#3A140E" k={9} /><Quang x={540} y={560} r={300} k={0.7} c="#FFC870" /><g transform="translate(540 740)"><path d="M-100 0 V-230 Q-100 -290 -64 -300 H64 Q100 -290 100 -230 V0Z" fill="#C8382E" stroke={L} strokeWidth={7} /><path d="M-82 -220 H82 M-82 -130 H82" stroke="#E8B84A" strokeWidth={7} /><path d="M-86 -120 Q0 -150 86 -120 L92 -20 H-92Z" fill={LAM} stroke={L} strokeWidth={5} /><path d="M-86 -116 Q0 -144 86 -116" stroke={BAC_T} strokeWidth={4} fill="none" /></g>
          <path d="M220 760 H860 V810 H220Z" fill="#8A1E18" stroke={L} strokeWidth={8} /><path d="M240 810 H840 V1000 H240Z" fill="#6A1612" stroke={L} strokeWidth={8} />{[320, 760].map((x, i) => <g key={x}><path d={`M${x - 10} 760 V690 H${x + 10} V760`} fill="#F4F0E0" stroke={L} strokeWidth={4} /><path d={`M${x} 688 q${6 + Math.sin(f / 4 + i) * 4} -16 0 -30 q-6 14 0 30`} fill="#FFB040" /></g>)}<path d="M500 760 Q500 710 540 710 Q580 710 580 760Z" fill="#E8DCC0" stroke={L} strokeWidth={5} /><path d={`M540 700 q${6 + Math.sin(f / 7) * 6} -30 0 -60`} stroke="#EEE" strokeWidth={5} fill="none" opacity={0.5} /></g>
        <rect x={-300} y={1000} width={1680} height={1000} fill="#8A6A4A" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1060 + i * 120} H1380`} stroke="#7A5A3E" strokeWidth={5} />)}
        {/* chiếu đỏ trước ban */}<path d="M260 1060 H820 L900 1500 H180Z" fill="#B8302A" stroke={L} strokeWidth={7} /><path d="M280 1100 H800 M240 1460 H840" stroke="#E8B84A" strokeWidth={6} />
        {/* Cường 25 quỳ, Yến áo cưới đỏ đứng sau */}
        {has("noi") ? <g><Roi who="yenCuoi" x={800} y={1560} s={2.0} e="happy" mat="mo" mieng="happy" nhin={-6} dau={-6} t={[700, 1200]} p={[760, 1220]} /><Roi who="cuongTre" x={460} y={1560} s={2.2} quy e="happy" mat="mo" mieng="neutral" o={noi} nhin={8} dau={10} t={[400, 1180]} p={[540, 1180]} /></g>
          : <g><Ng who="yenCuoi" x={680} y={1640} size={760} back seed={3} /><Ng who="cuongTre" x={450} y={1640} size={760} p="kneel" back seed={7} /></g>}
        {vach(12).map((_, i) => <circle key={i} cx={r01(i, 3) * 1080} cy={(r01(i, 5) * 1900 + f * (1 + r01(i, 7))) % 1900} r={5} fill="#E8382E" opacity={0.6} />)}
      </g>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#C8A060" opacity={0.16} /><Oi k={0.4} c="#3A2410" />
    </g>
  );
};

/* ---------- bậc đá đền Bảo Hà ven sông Hồng ---------- */
const BaoHa: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={["#B8C8D0", "#D8DCD4", "#E8E0CC"]} y={1200} />
      {/* núi xa, sông Hồng đỏ phù sa bên trái */}<path d="M-200 600 Q100 420 360 560 T900 500 T1300 560 V900 H-200Z" fill="#9AAAA8" opacity={0.7} /><path d="M-200 820 Q200 780 500 860 L320 1960 H-200Z" fill="#B87A5A" /><path d="M-160 900 q60 -10 120 0 M-120 1100 q60 -10 120 0 M-60 1400 q60 -10 120 0" stroke="#D8A080" strokeWidth={6} fill="none" opacity={0.6} transform={`translate(${(f * 0.6) % 60} 0)`} />
      {/* cổng đền mái cong trên cao */}<g transform="translate(700 520)"><path d="M-220 0 H220 L260 -40 Q200 -30 160 -90 H-160 Q-200 -30 -260 -40Z" fill="#6A4A3A" stroke={L} strokeWidth={7} strokeLinejoin="round" />{[-170, -60, 60, 170].map((x) => <R key={x} x={x - 20} y={0} w={40} h={240} f="#C8BCA8" k={6} />)}<path d="M-120 -100 Q0 -170 120 -100" stroke={L} strokeWidth={6} fill="#6A4A3A" /></g>
      {/* cây đa */}<path d="M980 1100 V500" stroke="#5A4030" strokeWidth={50} /><g fill="#4E7A4A" stroke={L} strokeWidth={5}>{[[980, 420, 200], [860, 480, 140], [1100, 500, 130]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} />)}</g>{vach(6).map((_, i) => <path key={i} d={`M${880 + i * 40} 520 V${760 + i * 30}`} stroke="#5A4030" strokeWidth={4} />)}
      {/* bậc đá dài lên cổng */}{vach(10).map((_, i) => { const y = 800 + i * 110, w = 360 + i * 90; return <g key={i}><path d={`M${700 - w / 2} ${y} H${700 + w / 2} V${y + 110} H${700 - w / 2}Z`} fill={i % 2 ? "#A8A094" : "#B8B0A2"} stroke={L} strokeWidth={6} /><path d={`M${700 - w / 2} ${y + 8} H${700 + w / 2}`} stroke="#D8D0C2" strokeWidth={6} /></g>; })}
      {/* sương */}{vach(5).map((_, i) => <ellipse key={i} cx={((i * 260 + f * 0.8) % 1500) - 200} cy={700 + i * 220} rx={340} ry={50} fill="#FFF" opacity={0.25} />)}
      {/* Cường áo thường quỳ bậc dưới cùng, không mâm lễ (lưng ba phần tư) */}
      <Ng who="cuongThuong" x={640} y={1880} size={760} p="kneel" back seed={5} />
      <Oi k={0.25} c="#3A3A44" />
    </g>
  );
};

export const NGOAI_BG: Record<string, BgTap> = {
  datGiaCong: { label: "Mặt tiền nhà ống ba tầng điện Phúc Cường: biển đỏ chữ vàng, cổng sắt xếp, bảng thực đơn mica treo cổng, cây bàng, cột điện (người vẽ sẵn)", outdoor: true, variants: { dan: "tối: Cường dán bảng", khoat: "ông Khoát hỏi", cuong: "Cường vỗ vai đáp", doi: "sáng: khách kéo đến đòi tiền", be: "Cường bẻ đôi bảng", noi: "người vẽ sẵn mở miệng theo giọng cảnh", gan: "phóng gần" }, render: (v) => <Cong variant={v} /> },
  datGiaXuong: { label: "Xưởng tàu bên sông: vỏ tàu đỏ, cần cẩu vàng, giàn giáo", outdoor: true, variants: { han: "hồi tưởng: Cường 25 tuổi hàn vỏ tàu", khoa: "chiều: cổng khóa xích, Cường ngồi bậc xem điện thoại", dem: "ca đêm: Cường áo bảo hộ hàn, tia lửa" }, render: (v) => <Xuong variant={v} /> },
  datGiaDenLang: { label: "Đền làng hồi tưởng ngày cưới: ban Ông Bảy ngai phủ khăn lam, Cường 25 tuổi quỳ, Yến áo cưới đỏ đứng sau", variants: { cuoi: "đền làng ngày cưới", noi: "Cường mở miệng theo giọng cảnh", gan: "phóng gần" }, render: (v) => <DenLang variant={v} /> },
  datGiaBaoHa: { label: "Bậc đá đền Bảo Hà ven sông Hồng, sương sớm, cây đa; Cường quỳ bậc dưới cùng, không mâm lễ", outdoor: true, render: (v) => <BaoHa variant={v} /> },
};
