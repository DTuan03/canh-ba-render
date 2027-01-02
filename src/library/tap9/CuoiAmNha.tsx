import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AnhNgan, AoDap, AoGap, AoGiay, Chieu, Chu, DaiToi, DienThoai, GoiVideo, HaiGiay, Oi, Quang, R, r01, SanGach, SonGuong, Troi, TuiNilon, useHas, XeDien } from "./CuoiAmChung";
import { L, Roi, useNoi, vach, XANH_CN } from "./CuoiAmNguoi";

/* NHÀ XUYÊN (nhà cấp bốn ở Ứng Hòa, dựng): gian giữa tường vôi xanh nhạt bong mảng, trần gỗ, cửa sổ chớp xanh bên trái;
 * ban thờ mới của Ngấn trên kệ gỗ (ảnh, bát hương, đèn thờ đỏ, ÁO KHOÁC XANH GẤP VUÔNG cạnh ảnh); ban gia tiên treo cao hơn;
 * TỦ ĐỨNG GỖ CAO bên phải, trên nóc là CÁI TÚI NI LÔNG ĐEN; chiếu cói giữa nền gạch hoa; quạt cây, phích, lịch tờ, đồng hồ treo, cửa buồng rèm hoa.
 * BUỒNG: giường gỗ, màn cuộn, cửa sổ nhỏ. Bảng màu: chiều vàng ấm · đêm lam lạnh đối đèn thờ đỏ · gần sáng xám xanh. */
type Gio = "chieu" | "dem" | "sang" | "toi";
/** TỦ ĐỨNG GỖ CAO (hai cánh, gương giữa): gốc = giữa đáy, rộng ~300, cao ~760. tui: túi ni lông trên nóc ("day" còn áo, "trong" mở miệng trống) */
const Tu: React.FC<{ x: number; y: number; s?: number; tui?: "day" | "trong"; toi?: boolean }> = ({ x, y, s = 1, tui, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-150} y={-760} width={300} height={760} fill={toi ? "#4A2E1E" : "#7A4A2A"} stroke={L} strokeWidth={6} /><rect x={-160} y={-776} width={320} height={24} fill={toi ? "#3A2214" : "#5A3420"} stroke={L} strokeWidth={5} />
    <rect x={-130} y={-730} width={120} height={600} fill={toi ? "#5A3824" : "#8A5A34"} stroke={L} strokeWidth={4} /><rect x={10} y={-730} width={120} height={600} fill={toi ? "#5A3824" : "#8A5A34"} stroke={L} strokeWidth={4} />
    <rect x={30} y={-660} width={80} height={300} fill={toi ? "#3A4A5A" : "#B8D0DC"} stroke={L} strokeWidth={3} /><path d="M44 -640 L90 -560" stroke="#FFF" strokeWidth={6} opacity={0.4} />
    <rect x={-130} y={-110} width={260} height={90} fill={toi ? "#4A2E1E" : "#6A3E22"} stroke={L} strokeWidth={4} /><circle cx={0} cy={-64} r={8} fill="#C8A050" />
    {[-20, 20].map((c) => <rect key={c} x={c - 4} y={-450} width={8} height={40} rx={4} fill="#C8A050" stroke={L} strokeWidth={2} />)}
    {tui && <TuiNilon x={20} y={-776} s={1} trong={tui === "trong"} />}
    <rect x={-150} y={-120} width={300} height={10} fill="#000" opacity={0.2} />
  </g>
);
/** BAN THỜ NGẤN mới lập trên kệ gỗ: gốc = giữa mép trước mặt kệ, rộng ~460·s. den: độ sáng đèn thờ đỏ. ao: áo khoác gấp cạnh ảnh */
const BanTho: React.FC<{ x: number; y: number; s?: number; den?: number; ao?: boolean }> = ({ x, y, s = 1, den = 1, ao = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <Quang x={0} y={-200} r={420} k={0.5 * den} c="#FF4A3A" />
      <rect x={-230} y={0} width={460} height={34} fill="#6A3A1E" stroke={L} strokeWidth={5} /><path d="M-210 34 V360 M210 34 V360" stroke="#4A2A14" strokeWidth={18} /><rect x={-216} y={200} width={432} height={18} fill="#5A3018" stroke={L} strokeWidth={3} />
      <AnhNgan x={-20} y={-130} s={0.82} />
      {ao && <AoGap x={150} y={0} s={0.62} />}
      {/* bát hương sứ, ba nén hương */}<g transform="translate(-160 0)"><path d="M-36 0 Q-40 -46 0 -48 Q40 -46 36 0Z" fill="#F0ECE0" stroke={L} strokeWidth={3} /><path d="M-30 -30 Q0 -22 30 -30" stroke="#3A6AA8" strokeWidth={3} fill="none" />{[-10, 0, 10].map((c, i) => <g key={c}><path d={`M${c} -48 V-120`} stroke="#B8282A" strokeWidth={3} /><circle cx={c} cy={-120} r={3} fill="#FF7A3A" /><path d={`M${c} -124 q${Math.sin(f / 15 + i) * 14} -50 ${Math.sin(f / 22 + i) * 6} -110`} stroke="#E8ECF0" strokeWidth={3} fill="none" opacity={0.3} /></g>)}</g>
      {/* đèn thờ điện đỏ */}{[-216, 216].map((c) => <g key={c} transform={`translate(${c} 0)`}><rect x={-12} y={-70} width={24} height={70} fill="#C8962E" stroke={L} strokeWidth={3} /><ellipse cx={0} cy={-84} rx={16} ry={20} fill={den > 0.5 ? "#FF5A4A" : "#B8403A"} stroke={L} strokeWidth={3} />{den > 0.5 && <Quang x={0} y={-84} r={90} k={0.9} c="#FF3A2A" />}</g>)}
      {/* đĩa hoa quả, lọ hoa cúc */}<g transform="translate(-90 0)"><ellipse rx={40} ry={8} fill="#E8E4DC" stroke={L} strokeWidth={2} />{[[-14, -14, "#E8A020"], [10, -16, "#F2D23A"], [0, -30, "#5AA040"]].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={14} fill={c as string} stroke={L} strokeWidth={2} />)}</g>
      <g transform="translate(70 0)"><path d="M-14 0 L-18 -60 H18 L14 0Z" fill="#D8E4EC" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <circle key={i} cx={-20 + i * 10} cy={-74 - (i % 2) * 12} r={10} fill="#F2E06A" stroke={L} strokeWidth={1.6} />)}</g>
    </g>
  );
};
/** GIAN GIỮA nhà Xuyên. ban: ban thờ Ngấn · tui: túi trên nóc tủ · den: đèn tuýp bật */
const Gian: React.FC<{ gio: Gio; tui?: "day" | "trong"; ao?: boolean; dx?: number }> = ({ gio, tui = "day", ao = true }) => {
  const f = useCurrentFrame(), dem = gio === "dem", sang = gio === "sang", toi = gio === "toi";
  const tuong = dem ? "#2E3E48" : sang ? "#8AA0A4" : toi ? "#8A9C84" : "#BCD0B8";
  return (
    <g strokeLinejoin="round">
      <rect x={-300} y={-300} width={1680} height={1580} fill={tuong} />
      {vach(9).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={200 + r01(i, 3) * 900} rx={40 + r01(i, 4) * 90} ry={18 + r01(i, 5) * 40} fill="#000" opacity={0.07} />)}
      <rect x={-300} y={1080} width={1680} height={200} fill={dem ? "#24323A" : "#7A9A82"} opacity={0.6} />
      {/* trần gỗ, xà */}<rect x={-300} y={-300} width={1680} height={260} fill={dem ? "#1A1416" : "#5A3E2A"} /><path d="M-300 -40 H1380" stroke={L} strokeWidth={10} />{vach(9).map((_, i) => <path key={i} d={`M${-300 + i * 200} -300 V-40`} stroke="#3A2618" strokeWidth={22} />)}
      {/* cửa sổ chớp xanh trái */}<g><rect x={-20} y={380} width={260} height={460} fill={sang ? "#B8C8D8" : dem ? "#0E1428" : gio === "chieu" ? "#F2C47A" : "#3A3A58"} stroke={L} strokeWidth={8} />{vach(5).map((_, i) => <path key={i} d={`M14 ${410 + i * 84} H210`} stroke="#3A6A6A" strokeWidth={10} opacity={0.6} />)}<rect x={-34} y={366} width={288} height={488} fill="none" stroke="#3A6A5A" strokeWidth={16} />
        {gio === "chieu" && <g><Quang x={110} y={600} r={480} k={0.6} c="#FFC070" /><path d="M240 840 L760 1600 L120 1600 L-20 840Z" fill="#FFD890" opacity={0.18} /></g>}{sang && <Quang x={110} y={600} r={420} k={0.5} c="#D8E8FF" />}</g>
      {/* lịch tờ, đồng hồ */}<g transform="translate(360 300)"><R x={-50} y={0} w={100} h={120} f="#F6F2E6" k={4} /><rect x={-50} y={0} width={100} height={30} fill="#C8282E" /><Chu x={0} y={96} s={50} c="#C8282E" a="middle" b={800}>{dem || sang ? "5" : "21"}</Chu></g>
      <g transform="translate(560 220)"><circle r={50} fill="#F4F0E4" stroke={L} strokeWidth={5} /><path d={`M0 0 L0 -32 M0 0 L${Math.sin(f / 60) * 22} ${-Math.cos(f / 60) * 22}`} stroke={L} strokeWidth={4} strokeLinecap="round" /></g>
      {/* ban gia tiên treo cao */}<g transform="translate(560 400)"><rect x={-140} y={0} width={280} height={26} fill="#6A3A1E" stroke={L} strokeWidth={4} /><rect x={-50} y={-110} width={100} height={110} fill="#8A2A20" stroke={L} strokeWidth={4} /><path d="M-34 -94 H34 V-18 H-34Z" fill="#C8962E" opacity={0.5} /><path d="M-120 26 L-100 60 M120 26 L100 60" stroke="#4A2A14" strokeWidth={10} /></g>
      <BanTho x={560} y={900} s={0.95} den={dem || sang ? 1 : 0.4} ao={ao} />
      {/* cửa buồng rèm hoa (phải, sau tủ) */}<g><rect x={1080} y={380} width={260} height={900} fill="#1E1A1E" stroke={L} strokeWidth={6} /><path d={`M1080 380 Q${1110 + Math.sin(f / 30) * 8} 800 1090 1280 H1200 Q1180 800 1200 380Z`} fill="#C86A7A" stroke={L} strokeWidth={4} />{vach(8).map((_, i) => <circle key={i} cx={1120 + (i % 2) * 40} cy={440 + i * 100} r={10} fill="#F2D8A8" opacity={0.7} />)}</g>
      <Tu x={920} y={1290} tui={tui} toi={dem} />
      <SanGach y={1260} mau={dem ? "#3A3638" : sang ? "#8A8478" : "#B8A488"} />
      <Chieu q={[[160, 1330], [920, 1330], [1080, 1780], [0, 1780]]} n={16} v={dem ? "#6A5A3A" : "#C8A860"} c={dem ? "#4A3E2A" : "#E2CC8C"} />
      {/* quạt cây trái, phích */}<g transform="translate(70 1300)"><path d="M0 0 V-300" stroke="#C8CCD2" strokeWidth={12} /><ellipse cy={6} rx={60} ry={14} fill="#8A8E94" stroke={L} strokeWidth={3} /><circle cy={-370} r={84} fill="#DCE4EC" stroke={L} strokeWidth={5} opacity={0.9} />{vach(3).map((_, i) => <ellipse key={i} cy={-370} rx={70} ry={20} fill="#9AB8D0" opacity={0.6} transform={`rotate(${f * (dem ? 0 : 12) + i * 60} 0 -370)`} />)}<circle cy={-370} r={14} fill="#5A6470" /></g>
      <g transform="translate(250 1310)"><path d="M-26 0 V-140 Q-26 -158 -8 -164 H8 Q26 -158 26 -140 V0Z" fill="#3A8A6A" stroke={L} strokeWidth={4} /><rect x={-20} y={-182} width={40} height={20} fill="#E8E2D2" stroke={L} strokeWidth={3} /></g>
      {dem && <g><rect x={-300} y={-300} width={1680} height={2700} fill="#06081A" opacity={0.42} /><Quang x={560} y={720} r={760} k={0.55} c="#FF3A2A" /></g>}
      {sang && <rect x={-300} y={-300} width={1680} height={2700} fill="#24344A" opacity={0.25} />}
      {toi && <g><Quang x={540} y={0} r={1200} k={0.4} c="#F0F6FF" /><rect x={430} y={-60} width={220} height={24} rx={12} fill="#F6FAFF" stroke={L} strokeWidth={4} /></g>}
    </g>
  );
};
/** BUỒNG: giường gỗ, chiếu, màn cuộn trên đầu giường, cửa sổ nhỏ, móc treo áo trên tường. gio; aoTreo: áo khoác xanh treo móc */
const Buong: React.FC<{ gio: Gio; aoTreo?: boolean }> = ({ gio, aoTreo }) => {
  const f = useCurrentFrame(), sang = gio === "sang";
  return (
    <g strokeLinejoin="round">
      <rect x={-300} y={-300} width={1680} height={1560} fill={sang ? "#A8B8B0" : gio === "chieu" ? "#D2D8B8" : "#5A6A64"} />
      {vach(6).map((_, i) => <ellipse key={i} cx={r01(i, 7) * 1080} cy={200 + r01(i, 8) * 700} rx={50 + r01(i, 4) * 80} ry={20 + r01(i, 5) * 30} fill="#000" opacity={0.06} />)}
      <rect x={-300} y={-300} width={1680} height={200} fill="#5A3E2A" />{vach(9).map((_, i) => <path key={i} d={`M${-300 + i * 200} -300 V-100`} stroke="#3A2618" strokeWidth={20} />)}
      {/* cửa sổ nhỏ phải */}<g><rect x={720} y={300} width={260} height={320} fill={sang ? "#FFD8B0" : gio === "chieu" ? "#F2C47A" : "#2A3448"} stroke={L} strokeWidth={8} />{vach(4).map((_, i) => <path key={i} d={`M${752 + i * 60} 304 V616`} stroke="#3A4450" strokeWidth={7} />)}{sang && <g><Quang x={850} y={460} r={520} k={0.75} c="#FFC8A0" /><path d="M720 620 L300 1500 L1000 1500 L980 620Z" fill="#FFE0C0" opacity={0.2} /></g>}{gio === "chieu" && <Quang x={850} y={460} r={480} k={0.6} c="#FFC070" />}</g>
      {/* móc áo trên tường trái */}<g transform="translate(200 860)"><path d="M-80 0 H80" stroke="#6A4A2A" strokeWidth={14} />{[-50, 0, 50].map((c) => <circle key={c} cx={c} cy={10} r={7} fill="#C8A050" stroke={L} strokeWidth={2} />)}
        {aoTreo && <g transform="translate(0 12)"><path d="M-50 0 L-110 60 L-90 100 L-56 70 L-60 330 H60 L56 70 L90 100 L110 60 L50 0 Q0 26 -50 0Z" fill={XANH_CN} stroke={L} strokeWidth={4} /><path d="M0 18 V330" stroke="#D8E0E8" strokeWidth={3} /><rect x={20} y={70} width={22} height={14} fill="#F2F4F6" stroke={L} strokeWidth={1.4} /></g>}
        {!aoTreo && <path d="M30 14 Q60 120 40 220 L70 220 Q86 120 60 14Z" fill="#A86A5A" stroke={L} strokeWidth={3} />}</g>
      {/* giường gỗ */}<g transform="translate(540 1420)"><rect x={-520} y={-220} width={40} height={300} fill="#6A3A1E" stroke={L} strokeWidth={5} /><rect x={480} y={-160} width={40} height={240} fill="#6A3A1E" stroke={L} strokeWidth={5} /><rect x={-520} y={-80} width={1040} height={80} fill="#7A4A2A" stroke={L} strokeWidth={6} /><path d="M-500 -80 H500 L520 -110 H-520Z" fill="#D8C08A" stroke={L} strokeWidth={4} />{vach(14).map((_, i) => <path key={i} d={`M${-490 + i * 72} -108 L${-500 + i * 72} -82`} stroke="#B8A070" strokeWidth={3} />)}
        {/* màn cuộn trên đầu giường */}<path d="M-500 -560 H500" stroke="#E8E8E0" strokeWidth={28} strokeLinecap="round" /><path d="M-500 -560 V-220 M500 -560 V-160" stroke="#8A6A4A" strokeWidth={8} /></g>
      <SanGach y={1500} mau={sang ? "#8A8478" : "#A89478"} />
      {/* dép nhựa dưới giường */}<g transform="translate(300 1560)">{[-26, 26].map((c) => <ellipse key={c} cx={c} rx={22} ry={9} fill="#3A6AA8" stroke={L} strokeWidth={2} />)}</g>
      {sang && <rect x={-300} y={-300} width={1680} height={2700} fill="#F8B8A0" opacity={0.08} />}
    </g>
  );
};
/** hiên nhà Xuyên chập tối (cảnh lời mời): sân gạch, xe đạp điện dựng, đèn thờ đỏ hắt ra cửa, cây cau, dây phơi */
const Hien: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g strokeLinejoin="round">
      <Troi g="toi" y={1100} mx={860} my={600} />
      <path d={`M-300 1000 ${vach(30).map((_, i) => `Q${-280 + i * 60} ${920 - r01(i, 6) * 80} ${-250 + i * 60} 980`).join(" ")} V1160 H-300Z`} fill="#2A3A34" />
      <g transform="translate(990 1240)"><path d="M-10 0 Q-20 -500 10 -900" stroke="#5A5648" strokeWidth={26} fill="none" />{vach(7).map((_, i) => <path key={i} d={`M10 -900 Q${-120 + i * 40} ${-980 - (i % 2) * 40} ${-220 + i * 70} ${-860 + Math.abs(i - 3) * 40 + Math.sin(f / 30 + i) * 6}`} stroke="#2A4A32" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>
      <path d="M-300 440 H720 L820 660 H-300Z" fill="#6A2E22" stroke={L} strokeWidth={6} />{vach(18).map((_, i) => <path key={i} d={`M${-300 + i * 60} 446 L${-280 + i * 62} 656`} stroke="#4A1E16" strokeWidth={4} />)}
      <rect x={-300} y={660} width={1080} height={560} fill="#7A8A78" stroke={L} strokeWidth={6} />
      <rect x={120} y={780} width={300} height={440} fill="#FF6A4A" stroke={L} strokeWidth={6} /><Quang x={270} y={1000} r={520} k={0.7} c="#FF4A2A" /><g transform="translate(270 1000) scale(0.5)"><rect x={-200} y={0} width={400} height={30} fill="#5A2A16" /><AnhNgan x={0} y={-130} s={0.8} /></g>
      <rect x={520} y={800} width={180} height={220} fill="#2A3040" stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <path key={i} d={`M${546 + i * 42} 804 V1016`} stroke="#5A6470" strokeWidth={6} />)}
      {[0, 760].map((c) => <rect key={c} x={c - 20} y={660} width={40} height={560} fill="#8A9A88" stroke={L} strokeWidth={5} />)}
      <path d="M-300 1220 H1380 V2400 H-300Z" fill="#5A4A44" />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1250 + i * i * 9} H1380`} stroke="#3A2E2A" strokeWidth={4} />)}{vach(16).map((_, i) => <path key={i} d={`M${-300 + i * 110} 1220 L${-1000 + i * 230} 2400`} stroke="#3A2E2A" strokeWidth={3} />)}
      <XeDien x={720} y={1420} s={0.9} flip />
      <path d="M-100 560 Q300 600 700 570" stroke={L} strokeWidth={3} fill="none" />{[[60, "#C86A6A"], [260, "#6A8AB8"]].map(([x, c], i) => <g key={i} transform={`translate(${x} ${572 + i * 6}) rotate(${Math.sin(f / 40 + i) * 3})`}><path d="M-40 0 L-56 24 L-40 30 V120 H40 V30 L56 24 L40 0 Q0 16 -40 0Z" fill={c as string} stroke={L} strokeWidth={3} opacity={0.8} /></g>)}
      <rect x={-300} y={-300} width={1680} height={2700} fill="#140A1E" opacity={0.25} />
    </g>
  );
};

const NhaBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant);
  return (
    <g>
      {/* 2 · ban thờ Ngấn mới lập, chiều; áo khoác xanh gấp vuông cạnh ảnh */}
      {has("tho") && <g><g transform="translate(-380 -760) scale(1.7)"><Gian gio="chieu" /></g><Oi k={0.35} /></g>}
      {/* 6 · đêm: mẹ ngồi bệt trên chiếu trước ban thờ (quay lưng), điện thoại sáng; Xuyên đứng cửa buồng */}
      {has("khoc") && <g><Gian gio="dem" />
        <Roi who="me" x={430} y={1560} s={1.25} ngoi lung p={[520, 1360]} t={[360, 1380]} />
        <Quang x={460} y={1330} r={200} k={0.7} c="#BFE0FF" /><rect x={440} y={1296} width={44} height={70} rx={6} fill="#CFE6FF" stroke={L} strokeWidth={3} />
        <Roi who="xuyen" x={920} y={1400} s={1.35} flip e="sad" mieng="neutral" nhin={-6} />
        <Oi k={0.4} /></g>}
      {/* 6b · cận mẹ gầy rộc ngồi gục, điện thoại sáng trên tay, mâm cơm úp lồng bàn để nguyên bên cạnh */}
      {has("gay") && <g><g transform="translate(-260 -500) scale(1.5)"><Gian gio="dem" /></g>
        <g transform="translate(860 1640)"><ellipse rx={190} ry={40} fill="#B8962E" stroke={L} strokeWidth={4} /><path d="M-150 -6 Q-150 -150 0 -156 Q150 -150 150 -6Z" fill="#C83A2A" stroke={L} strokeWidth={4} opacity={0.92} />{vach(7).map((_, i) => <path key={i} d={`M${-130 + i * 44} -10 Q${-110 + i * 36} -120 0 -150`} stroke="#8A1E16" strokeWidth={3} fill="none" />)}</g>
        <Roi who="me" x={460} y={1900} s={2.6} ngoi tham e="sad" mat="xuong" mieng="sad" cui={8} dau={-6} t={[440, 1660]} p={[570, 1650]} them={{ gaunt: true }} />
        <Quang x={505} y={1600} r={260} k={0.8} c="#BFE0FF" /><g transform="translate(505 1600) rotate(-8) scale(0.36)"><DienThoai x={0} y={0} sang={0.3}><GoiVideo /></DienThoai></g>
        <Roi who="me" x={460} y={1900} s={2.6} ngoi chiTay t={[440, 1660]} p={[570, 1650]} />
        <Oi k={0.45} /></g>}
      {/* 7 · gần sáng: mẹ ngủ gục trên chiếu, áo khoác xanh đắp trên vai; trên nóc tủ túi ni lông mở miệng, trống */}
      {has("ao") && <g><g transform="translate(-200 -330) scale(1.3)"><Gian gio="sang" tui="trong" ao={false} /></g>
        <Roi who="me" x={460} y={1720} s={2.1} ngoi e="sad" mat="nham" mieng="neutral" cui={28} dau={14} />
        <AoDap x={478} y={1430} s={0.9} r={8} />
        <Quang x={920} y={520} r={180} k={0.25} c="#D8E8FF" />
        <Oi k={0.4} /></g>}
      {/* 7c · Xuyên kiễng chân với lên nóc tủ; mẹ ngủ gục tiền cảnh trái, thấp hơn cả cái đầu */}
      {has("kieng") && <g><Gian gio="sang" tui="trong" ao={false} />
        <Roi who="xuyen" x={760} y={1312} s={2.3} e="sad" mieng="neutral" nhin={5} p={[905, 530]} gp={-1} ng={3} dai={66} />
        <Roi who="me" x={330} y={1560} s={1.5} ngoi e="sad" mat="nham" mieng="neutral" cui={28} dau={14} /><AoDap x={340} y={1352} s={0.64} r={8} />
        <Oi k={0.4} /></g>}
      {/* 8 · cận mẹ tỉnh dậy ôm chặt áo khoác vào ngực, thì thào */}
      {has("om") && <g><g transform="translate(-500 -900) scale(1.9)"><Gian gio="sang" tui="trong" ao={false} /></g><rect x={-300} y={-300} width={1680} height={2700} fill="#1A2030" opacity={0.25} />
        <Roi who="me" x={540} y={1857} s={4.2} ngoi e="sad" mat="khoc" mieng="sad" o={noi * 0.8} nhin={0} t={[420, 1470]} p={[660, 1470]} />
        <g transform="translate(540 1500) rotate(-4) scale(0.8)"><path d="M-200 -90 Q-210 -150 -120 -160 Q0 -180 120 -160 Q210 -150 200 -90 L180 120 Q0 150 -180 120Z" fill={XANH_CN} stroke={L} strokeWidth={6} /><path d="M-60 -160 Q0 -110 60 -160" stroke="#28588A" strokeWidth={8} fill="none" /><path d="M0 -130 V130" stroke="#D8E0E8" strokeWidth={5} /><rect x={50} y={-80} width={44} height={28} fill="#F2F4F6" stroke={L} strokeWidth={2} /></g>
        <Roi who="me" x={540} y={1857} s={4.2} ngoi chiTay t={[420, 1470]} p={[660, 1470]} />
        <Oi k={0.45} /></g>}
      {/* 11b · tối, đèn tuýp: mẹ ngồi mâm cơm, ăn được lưng bát; Xuyên ngồi cạnh nhìn */}
      {has("com") && <g><g transform="translate(-200 -300) scale(1.25)"><Gian gio="toi" /></g>
        <Roi who="xuyen" x={820} y={1640} s={1.6} ngoi flip e="sad" mieng="neutral" nhin={-5} />
        <Roi who="me" x={300} y={1640} s={1.55} ngoi tham e="neutral" mat="xuong" mieng="neutral" t={[370, 1470]} p={[430, 1430]} />
        <g transform="translate(560 1580)"><ellipse rx={200} ry={44} fill="#C8962E" stroke={L} strokeWidth={4} />{[[-110, 0], [0, -14], [100, 4]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><ellipse rx={50} ry={14} fill="#F4F0E4" stroke={L} strokeWidth={3} /><ellipse cy={-6} rx={36} ry={10} fill={["#5A8A3A", "#C87A3A", "#E8D8A0"][i]} /></g>)}</g>
        <g transform="translate(375 1470)"><path d="M-30 -10 Q-30 24 0 26 Q30 24 30 -10Z" fill="#F4F0E4" stroke={L} strokeWidth={3} /><ellipse cy={-10} rx={30} ry={8} fill="#FFF" stroke={L} strokeWidth={2} /><path d="M30 -20 L80 -60 M34 -14 L86 -50" stroke="#C8A060" strokeWidth={4} /></g>
        <Roi who="me" x={300} y={1640} s={1.55} ngoi chiTay t={[370, 1470]} p={[430, 1430]} />
        <Oi k={0.35} /></g>}
      {/* 16 · mẹ ngồi mép giường cầm thỏi son ngắm, gương nhỏ; mặt có chút sáng */}
      {has("son") && <g><g transform="translate(-200 -260) scale(1.3)"><Buong gio="chieu" /></g>
        <AoGiay x={760} y={1560} s={0.6} r={80} /><HaiGiay x={900} y={1640} s={0.7} />
        <Roi who="me" x={420} y={1900} s={2.4} ngoi e="happy" mieng="neutral" mat="xuong" nhin={3} t={[470, 1650]} p={[610, 1640]} />
        <g transform="translate(474 1640) rotate(-20)"><rect x={-12} y={-48} width={24} height={48} fill="#E0B048" stroke={L} strokeWidth={3} /><path d="M-10 -48 V-70 Q0 -80 10 -64 V-48Z" fill="#D8202A" stroke={L} strokeWidth={3} /></g>
        <g transform="translate(616 1610)"><circle r={50} fill="#C8A060" stroke={L} strokeWidth={4} /><circle r={38} fill="#C8DCE8" /><path d="M-22 -16 L6 -26" stroke="#FFF" strokeWidth={5} strokeLinecap="round" opacity={0.7} /></g>
        <Roi who="me" x={420} y={1900} s={2.4} ngoi chiTay t={[470, 1650]} p={[610, 1640]} />
        <Oi k={0.3} /></g>}
      {/* 16b · trên giường bày bộ áo cưới giấy đỏ, đôi hài, son, gương; mẹ vuốt nếp áo; Xuyên đứng cửa, lo */}
      {has("giuong") && <g><Buong gio="chieu" />
        <g transform="translate(560 1300) scale(1 0.42)"><AoGiay x={0} y={0} s={0.7} r={90} /></g><HaiGiay x={340} y={1300} s={0.8} /><SonGuong x={250} y={1290} s={0.6} />
        <Roi who="me" x={820} y={1560} s={1.4} ngoi flip e="happy" mieng="neutral" mat="xuong" nhin={-3} p={[650, 1300]} t={[720, 1430]} gp={1} />
        <Roi who="xuyen" x={130} y={1640} s={1.6} e="sad" mieng="neutral" nhin={6} />
        <Oi k={0.32} /></g>}
      {/* 30c · gà gáy: sáng sớm, mẹ ngủ yên trên giường đắp chăn, áo khoác xanh treo trên móc tường (không trên vai) */}
      {has("ga") && <g><Buong gio="sang" aoTreo />
        <g transform="translate(540 1300)"><Roi who="me" x={-50} y={-10} s={1.1} ng={-84} e="neutral" mat="nham" mieng="neutral" /><path d="M-300 -60 Q-100 -110 300 -70 L320 30 H-320Z" fill="#D88A9A" stroke={L} strokeWidth={5} />{vach(6).map((_, i) => <path key={i} d={`M${-250 + i * 90} -60 l20 80`} stroke="#B86A7A" strokeWidth={3} />)}<ellipse cx={-380} cy={-40} rx={80} ry={34} fill="#F2EEE4" stroke={L} strokeWidth={4} /></g>
        <DaiToi y={200} h={620} k={0.75} /><Oi k={0.3} /></g>}
      {/* lời mời (giữa chừng): hiên nhà chập tối vắng, đèn thờ đỏ hắt ra cửa */}
      {has("moi") && <g><Hien /><Oi k={0.35} /></g>}
      {has("tu") && null}
    </g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  cuoiAmNha: {
    label: "Nhà cấp bốn ở Ứng Hòa (dựng): gian giữa tường vôi xanh nhạt, ban thờ cô gái mới mất (ảnh, áo khoác công nhân xanh gấp vuông, đèn thờ đỏ), tủ đứng gỗ cao (túi ni lông trên nóc), chiếu cói, quạt cây; buồng giường gỗ; hiên chập tối; người vẽ sẵn",
    variants: { tho: "ban thờ chiều, không người", khoc: "đêm, mẹ ngồi bệt quay lưng trước ban thờ, con trai đứng cửa buồng", gay: "cận mẹ gầy, điện thoại gọi video cũ, mâm cơm úp lồng bàn",
      ao: "gần sáng, mẹ ngủ gục, áo khoác đắp trên vai, túi trên nóc tủ trống", kieng: "con trai kiễng chân với nóc tủ, mẹ ngủ gục tiền cảnh", om: "cận mẹ ôm áo khoác nói",
      com: "tối, mẹ ăn lưng bát cơm, con ngồi cạnh", son: "buồng chiều, mẹ ngắm thỏi son, gương", giuong: "áo cưới giấy, hài, son trên giường, mẹ vuốt áo, con đứng lo",
      ga: "sáng sớm, mẹ ngủ yên, áo khoác treo móc (cảnh gà gáy, có dải tối)", moi: "hiên nhà chập tối vắng (cảnh lời mời)", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <NhaBg variant={v} />,
  },
};
