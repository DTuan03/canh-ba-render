import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanNuoc, Chieu, DaiToi, GO, GO_D, Nen, Oi, PhongBi, Quang, R, r01, SoXanh, Troi, useHas, VaiGap } from "./KieuDungChung";
import { AO_DO, L, len, Roi, useNoi, vach } from "./KieuDungNguoi";

/* NHÀ TRƯỜNG (nhà cấp bốn mái ngói, hiên gạch đỏ, cột gỗ, cửa bức bàn xanh; sân gạch, chuồng lợn, bếp rơm sau nhà).
 * Hiên: bàn nước gỗ thấp, đèn tuýp tối, nắng chiều xiên. Bảng màu ấm vàng gạch, khác hiên các tập trước (cửa xanh lá ngả, tường vôi vàng chanh nhạt). */
const Hien: React.FC<{ gio: "toi" | "chieu" | "sang" }> = ({ gio }) => {
  const f = useCurrentFrame(), toi = gio === "toi";
  return (
    <g>
      <Nen c={toi ? ["#1A1420", "#2A2030", "#3A2C34"] : gio === "sang" ? ["#C8D8E0", "#F0E8D8", "#F6EAD0"] : ["#F0B880", "#F6D2A0", "#F2E0BC"]} y={1200} />
      {/* tường vôi vàng nhạt, cửa bức bàn xanh */}<path d="M-300 260 H1380 V1200 H-300Z" fill={toi ? "#5A4E3A" : "#EAD8A0"} stroke={L} strokeWidth={8} />
      {[160, 400, 680, 920].map((c, i) => <g key={c}><rect x={c - 100} y={420} width={200} height={780} fill={toi ? "#2A3A36" : "#4E8A7A"} stroke={L} strokeWidth={7} /><rect x={c - 80} y={450} width={160} height={260} fill={toi ? "#1E2A28" : "#3E7A6A"} stroke={L} strokeWidth={4} />{i === 1 && <g><rect x={c - 80} y={450} width={160} height={260} fill={toi ? "#FFD890" : "#2A2A26"} opacity={toi ? 0.5 : 0.8} /></g>}{vach(4).map((_, k) => <path key={k} d={`M${c - 80 + k * 53} 740 V1180`} stroke={toi ? "#1E2A28" : "#3E7A6A"} strokeWidth={5} />)}</g>)}
      {/* mái hiên, xà gỗ, cột */}<path d="M-300 120 H1380 V270 H-300Z" fill={toi ? "#3A2620" : "#9A4A30"} stroke={L} strokeWidth={8} />{vach(16).map((_, i) => <path key={i} d={`M${-280 + i * 100} 120 V270`} stroke={toi ? "#2A1A16" : "#7A3A24"} strokeWidth={6} />)}<path d="M-300 270 H1380" stroke={GO_D} strokeWidth={22} />
      {[40, 1040].map((c) => <g key={c}><rect x={c - 34} y={270} width={68} height={1100} fill={GO} stroke={L} strokeWidth={7} /><rect x={c - 50} y={1360} width={100} height={50} fill="#9A9488" stroke={L} strokeWidth={5} /></g>)}
      {/* lịch tờ, ảnh thờ trong nhà không vẽ; treo nón, quạt nan, giỏ */}<g transform="translate(540 330)"><R x={-70} y={0} w={140} h={150} f="#F6F2E6" k={5} /><rect x={-70} y={0} width={140} height={40} fill="#C8282E" /><path d="M-50 70 H50 M-50 100 H40 M-50 125 H30" stroke="#8A8A9A" strokeWidth={6} /></g>
      <g transform="translate(260 380)"><ellipse rx={70} ry={20} fill="#E1C68A" stroke={L} strokeWidth={4} /><path d="M-70 0 L0 -60 L70 0" fill="#E1C68A" stroke={L} strokeWidth={4} /></g>
      {/* hiên gạch đỏ */}<path d="M-300 1200 H1380 V2000 H-300Z" fill={toi ? "#5A3028" : "#C8644A"} />{vach(10).map((_, i) => <path key={i} d={`M${-400 + i * 200} 2000 L${100 + i * 90} 1200`} stroke={toi ? "#3A1E18" : "#9A4632"} strokeWidth={4} />)}{[1300, 1460, 1680].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#3A1E18" : "#9A4632"} strokeWidth={4} />)}
      {toi && <g><R x={380} y={300} w={300} h={22} f="#F6F8FA" k={4} r={11} /><Quang x={530} y={330} r={900} k={0.55} c="#E8F4FF" /></g>}
      {gio === "chieu" && <g opacity={0.35}>{vach(5).map((_, i) => <path key={i} d={`M${-200 + i * 260} 260 L${100 + i * 260} 260 L${600 + i * 260} 2000 L${300 + i * 260} 2000Z`} fill="#FFE2A0" />)}</g>}
      {gio === "chieu" && vach(14).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={300 + ((f * 0.5 + r01(i, 3) * 1400) % 1400)} r={3} fill="#FFF2C8" opacity={0.6} />)}
    </g>
  );
};

const Nha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant);
  const tr = has("gan") ? "translate(-330 -560) scale(1.6)" : undefined;
  return (
    <g>
      <g transform={tr}>
        {/* 6 · tối mười năm trước: ông Phụng ngồi ghế ở hiên mở sổ bìa xanh; bà Uyển ngồi bệt dưới chiếu */}
        {has("phung") && <g><Hien gio="toi" /><Chieu q={[[80, 1500], [700, 1500], [760, 1900], [20, 1900]]} n={10} /><BanNuoc x={640} y={1360} w={380} /><Roi who="phungTre" x={720} y={1560} s={2.0} quy e="happy" mieng="happy" o={noi} nhin={-6} t={[600, 1260]} p={[700, 1270]} /><SoXanh x={650} y={1250} s={0.2} trang="dau" r={-4} /><Roi who="phungTre" x={720} y={1560} s={2.0} quy chiTay t={[600, 1260]} p={[700, 1270]} /><Roi who="uyenTre" x={300} y={1620} s={1.9} ngoi e="sad" mat="xuong" mieng="sad" cui={8} t={[230, 1390]} p={[370, 1390]} /></g>}
        {/* 8 · tối sau hội: ông Tiệp đặt phong bì lên bàn nước; bà Uyển cầm lấy */}
        {has("loc") && <g><Hien gio="toi" /><BanNuoc x={540} y={1400} w={460} am={false} /><PhongBi x={len(f, 0, 30, 460, 540)} y={1370} s={0.34} r={-6} day /><Roi who="tiepTreNha" x={300} y={1820} s={2.2} e="neutral" mat="xuong" mieng="neutral" nhin={4} p={[len(f, 0, 30, 440, 520), 1360]} /><Roi who="uyenTre" x={800} y={1820} s={2.1} e="neutral" mieng="neutral" nhin={-5} t={[630, 1380]} /></g>}
        {/* 9 · tối trước hội: ông Tiệp ngồi ghế đẩu vá áo đỏ khiêng kiệu; Trường đứng ở cửa · 9b cận ông Tiệp (vai trái có vết chai) · 9c cận Trường */}
        {has("va") && <g><Hien gio="toi" /><Roi who="truong" x={860} y={1640} s={2.0} e="neutral" mieng="neutral" nhin={-6} /><Roi who="tiepChai" x={420} y={1700} s={2.0} quy e="sad" mat="xuong" mieng="sad" cui={8} t={[340 + Math.sin(f / 4) * 10, 1500]} p={[500, 1510]} /><AoVa x={420} y={1540} s={0.9} /></g>}
        {has("tiep") && <g><Hien gio="toi" /><Roi who="tiepChai" x={500} y={1900} s={3.6} quy e="sad" mat="xuong" mieng="sad" o={noi} cui={8} dau={4} t={[380 + Math.sin(f / 4) * 10, 1600]} p={[640, 1620]} /><AoVa x={520} y={1640} s={1.6} /></g>}
        {has("truong") && <g><Hien gio="toi" /><Roi who="tiep" x={160} y={1900} s={2.4} lung /><Roi who="truong" x={680} y={2160} s={3.5} e="sad" mieng="sad" o={noi} nhin={-6} /></g>}
        {/* 19 · chiều: Trường ngồi trước bà Mến và tôi, hai tay đan chặt; mảnh vải đỏ gấp vuông trên bàn · 19b cận bà Mến · 19c cận Trường */}
        {has("men") && <g><Hien gio="chieu" /><BanNuoc x={540} y={1460} w={460} /><VaiGap x={600} y={1440} s={0.7} /><Roi who="baMen" x={270} y={1680} s={1.9} quy e="neutral" mieng="neutral" nhin={6} /><Roi who="toi" x={110} y={1620} s={1.7} quy e="neutral" mieng="neutral" nhin={6} /><Roi who="truong" x={820} y={1740} s={2.1} quy e="sad" mat="xuong" mieng="sad" cui={6} t={[790, 1500]} p={[820, 1500]} /></g>}
        {has("menNoi") && <g><Hien gio="chieu" /><Roi who="truong" x={920} y={1900} s={2.2} quy lung /><Roi who="baMen" x={460} y={2140} s={3.4} quy e="determined" mieng="neutral" o={noi} nhin={6} /></g>}
        {has("truongNoi") && <g><Hien gio="chieu" /><Roi who="baMen" x={150} y={1900} s={2.2} quy lung /><Roi who="truong" x={640} y={2180} s={3.5} quy e="sad" mieng="sad" o={noi} nhin={-6} t={[580, 1780]} p={[640, 1780]} /></g>}
        {/* 30b · bữa cơm: ông Tiệp ngồi một mình ở mâm nhà trên; bà Uyển bưng bát xuống bếp ngồi ăn (bên phải, bếp rơm) */}
        {/* 19d · bà Mến cầm mảnh vải đỏ gấp vuông lên ngắm */}
        {has("vai") && <g><Hien gio="chieu" /><Roi who="baMen" x={540} y={2000} s={3.3} quy e="neutral" mat="xuong" mieng="neutral" cui={4} t={[450, 1420]} p={[630, 1420]} /><VaiGap x={540} y={1400} s={1.3} r={-4} /><Roi who="baMen" x={540} y={2000} s={3.3} quy chiTay t={[450, 1420]} p={[630, 1420]} /></g>}
        {has("com") && <g><Hien gio="toi" /><rect x={600} y={-300} width={800} height={2600} fill="#2A1E18" /><path d="M600 -300 V2300" stroke={L} strokeWidth={14} /><g transform="translate(840 1500)"><path d="M-120 0 H120 V-60 H-120Z" fill="#6A6460" stroke={L} strokeWidth={6} /><Quang x={0} y={-30} r={220} k={0.8} c="#FF8A3A" />{vach(3).map((_, i) => <path key={i} d={`M${-60 + i * 60} -60 q10 -40 0 -80`} stroke="#FF9A4A" strokeWidth={10} fill="none" opacity={0.7 + 0.3 * Math.sin(f / 3 + i)} />)}</g><g transform="translate(920 1300)">{vach(6).map((_, i) => <path key={i} d={`M${-120 + i * 30} 0 l${20 + i * 4} -180`} stroke="#D8B060" strokeWidth={10} />)}</g>
          <Roi who="uyen" x={840} y={1820} s={1.9} ngoi e="sad" mat="xuong" mieng="sad" cui={8} t={[790, 1580]} p={[860, 1570]} /><g transform="translate(830 1580)"><path d="M-36 0 Q-30 36 0 38 Q30 36 36 0Z" fill="#F4F2EA" stroke={L} strokeWidth={4} /><ellipse rx={36} ry={8} fill="#F8F6F0" stroke={L} strokeWidth={4} /></g>
          <Chieu q={[[40, 1520], [540, 1520], [560, 1860], [20, 1860]]} n={8} /><g transform="translate(300 1620)"><ellipse rx={180} ry={50} fill="#D8A040" stroke={L} strokeWidth={6} />{[[-80, -10], [0, -16], [80, -8]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={40} ry={14} fill="#F4F2EA" stroke={L} strokeWidth={4} />)}<ellipse cx={-120} cy={10} rx={34} ry={12} fill="#F4F2EA" stroke={L} strokeWidth={4} /></g><Roi who="tiep" x={300} y={1580} s={1.8} quy e="sad" mat="xuong" mieng="sad" cui={10} t={[240, 1480]} p={[360, 1480]} /></g>}
        {/* 31c · sáng sớm (gà gáy): ông Tiệp ngồi bậc hiên, áo cánh vắt vai để lộ vết chai vai trái; gà trống gáy trên tường */}
        {has("chai") && <VaiChai />}
        {has("sang") && <g><Hien gio="sang" /><Ga x={850} y={1560} s={0.9} /><Roi who="tiepChai" x={420} y={1880} s={2.6} quy e="sad" mat="xuong" mieng="neutral" cui={6} dau={-4} them={{ shirt: "#C49A78", tap: "kieuDungChai" }} /><DaiToi y={380} h={720} k={0.8} /></g>}
        {/* 7 · sân mười năm trước: chuồng lợn trống, cặp sách treo đinh cột, thằng bé vác bao xi măng ra cổng */}
        {has("san") && <g><Troi g="ngay" y={900} /><path d="M-300 900 H1380 V2000 H-300Z" fill="#C8644A" />{vach(10).map((_, i) => <path key={i} d={`M${-300} ${960 + i * 110} H1380`} stroke="#9A4632" strokeWidth={4} />)}
          <g strokeLinejoin="round"><path d="M560 1150 V760 H1100 V1150Z" fill="#B8A890" stroke={L} strokeWidth={8} /><path d="M540 780 L820 640 L1120 780Z" fill="#8A4A30" stroke={L} strokeWidth={8} /><path d="M600 1150 V900 H1060 V1150Z" fill="#3A2E28" />{vach(9).map((_, i) => <path key={i} d={`M${620 + i * 50} 900 V1150`} stroke={GO} strokeWidth={10} />)}<path d="M640 1130 H1020" stroke="#6A5A4A" strokeWidth={12} /></g>
          <g transform="translate(280 760)"><path d="M-30 0 V800" stroke={L} strokeWidth={30} /><path d="M-30 0 V800" stroke={GO} strokeWidth={20} /><circle cx={-30} cy={140} r={6} fill="#8A8A90" /><g transform="translate(-10 146)"><path d="M-60 0 Q0 -30 60 0" stroke={L} strokeWidth={5} fill="none" /><R x={-70} y={10} w={140} h={110} f="#3E6AB8" k={6} r={12} /><path d="M-70 50 H70" stroke="#2A4A8A" strokeWidth={5} /></g></g>
          <Roi who="truongBe" x={520} y={1820} s={2.1} e="sad" mieng="sad" mat="xuong" nhin={4} t={[420, 1420]} p={[620, 1410]} /><g transform="translate(520 1420) rotate(-4)"><path d="M-110 -40 H110 L120 50 H-120Z" fill="#D8D2C4" stroke={L} strokeWidth={6} /><path d="M-100 0 H100" stroke="#B8AE98" strokeWidth={5} /></g><Roi who="truongBe" x={520} y={1820} s={2.1} chiTay t={[420, 1420]} p={[620, 1410]} /></g>}
      </g>
      <Oi k={has("sang") ? 0.2 : 0.4} c="#120A10" />
    </g>
  );
};
/** cận vai trái ông Tiệp lúc sáng sớm: áo cánh trễ xuống, vết chai sẫm, dày như da trâu; nắng sớm xiên */
const VaiChai: React.FC = () => {
  const f = useCurrentFrame(), th = Math.sin(f / 40) * 4;
  return <g>
    <Nen c={["#F6E2C2", "#F2D2A8", "#E8C090"]} y={2000} />{vach(5).map((_, i) => <rect key={i} x={-300 + i * 340} y={-300} width={150} height={2600} fill="#E8B880" opacity={0.25} transform="rotate(14 540 960)" />)}
    <g transform={`translate(0 ${th})`} strokeLinejoin="round">
      {/* gáy và sau đầu (tóc muối tiêu cắt ngắn), lệch trái trên */}<path d="M120 640 Q100 420 150 260 L420 300 Q450 470 430 600Z" fill="#9A6440" stroke={L} strokeWidth={12} /><circle cx={260} cy={120} r={290} fill="#8A8682" stroke={L} strokeWidth={12} />{vach(40).map((_, i) => <circle key={i} cx={60 + r01(i, 5) * 400} cy={-60 + r01(i, 6) * 360} r={6} fill={i % 3 ? "#D6D2CC" : "#4A4448"} />)}<path d="M40 330 Q260 420 500 300" stroke="#9A6440" strokeWidth={40} fill="none" /><ellipse cx={510} cy={170} rx={40} ry={70} fill="#9A6440" stroke={L} strokeWidth={10} />
      {/* vai trần */}<path d="M420 560 Q600 540 800 610 Q1100 720 1300 1000 L1300 2100 H-300 L-300 900 Q0 640 120 600Z" fill="#A86E48" stroke={L} strokeWidth={12} /><path d="M380 620 Q640 600 900 700" stroke="#C88A5E" strokeWidth={30} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* vết chai: mảng sẫm dày, sần, lõm theo hình đòn */}<g transform="translate(640 700) rotate(14)"><ellipse rx={220} ry={92} fill="#6A3E24" stroke={L} strokeWidth={6} /><ellipse rx={170} ry={62} fill="#5A321C" />{vach(22).map((_, i) => <path key={i} d={`M${-180 + i * 16} ${-40 + (i % 3) * 18} q8 ${10 + (i % 4) * 6} 0 ${24}`} stroke="#3E2214" strokeWidth={4} fill="none" opacity={0.7} />)}{vach(9).map((_, i) => <ellipse key={i} cx={-150 + i * 38} cy={(i % 2) * 20 - 10} rx={14} ry={8} fill="#8A5A3A" opacity={0.7} />)}<path d="M-210 -10 Q0 -50 210 -10" stroke="#3E2214" strokeWidth={6} fill="none" /></g>
      {/* áo cánh nâu trễ xuống bắp tay */}<path d="M-300 1300 Q100 980 520 1040 Q900 1100 1300 1300 L1300 2100 H-300Z" fill="#7A5E44" stroke={L} strokeWidth={12} /><path d="M-200 1360 Q200 1100 600 1150" stroke="#5E4632" strokeWidth={10} fill="none" />{[[200, 1500], [420, 1700]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill="#3E2E20" stroke={L} strokeWidth={4} />)}
    </g>
    <Quang x={900} y={300} r={900} k={0.35} c="#FFE2B0" />
  </g>;
};
/** áo đỏ khiêng kiệu đang vá vắt trên gối: kim chỉ */
const AoVa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-150 -40 L-60 -70 H60 L150 -40 L130 40 L90 20 V110 H-90 V20 L-130 40Z" fill={AO_DO} stroke={L} strokeWidth={6} /><path d="M-60 -70 Q0 -30 60 -70" stroke="#F2C23C" strokeWidth={6} fill="none" /><path d="M40 -66 L56 -20" stroke="#5A1210" strokeWidth={4} strokeDasharray="6 5" /><path d={`M56 -20 q${20 + Math.sin(f / 4) * 10} -40 ${40} -90`} stroke="#F4F2EA" strokeWidth={2.4} fill="none" /></g>; };
/** gà trống trên bờ tường: gốc = chân */
const Ga: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), g = Math.min(1, Math.max(0, Math.sin(f / 10))) * 10; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-200 0 H220 V40 H-200Z" fill="#B8A890" stroke={L} strokeWidth={6} /><path d="M-60 -10 Q-120 -100 -80 -170 Q-40 -110 -20 -80Z" fill="#2E6A4A" stroke={L} strokeWidth={5} /><ellipse cx={0} cy={-60} rx={70} ry={50} fill="#C8562A" stroke={L} strokeWidth={5} /><g transform={`rotate(${-g} 40 -90)`}><path d="M30 -80 L50 -150 Q70 -170 86 -150 L80 -110Z" fill="#E8702A" stroke={L} strokeWidth={5} /><path d="M60 -168 q6 -20 14 -4 q6 -18 12 2" fill="#D8282A" stroke={L} strokeWidth={3} /><path d="M86 -150 l26 -6 l-22 14" fill="#F2C23C" stroke={L} strokeWidth={3} /><circle cx={72} cy={-150} r={4} fill={L} /></g><path d="M-10 -12 V0 M20 -12 V0" stroke="#E8A030" strokeWidth={6} /></g>; };

export const NHA_BG: Record<string, BgTap> = {
  kieuDungNha: {
    label: "Nhà Trường: hiên gạch đỏ, cửa bức bàn xanh, cột gỗ, bàn nước thấp (tối đèn tuýp / chiều nắng xiên / sáng sớm); sân chuồng lợn; bếp rơm. Người vẽ sẵn",
    variants: { phung: "tối mười năm trước: ông Phụng mở sổ, bà Uyển ngồi bệt", loc: "ông Tiệp đặt phong bì lộc đòn lên bàn", va: "ông Tiệp vá áo đỏ, Trường đứng cửa", tiep: "cận ông Tiệp vá áo", truong: "cận Trường", men: "chiều: Trường ngồi trước bà Mến và tôi, mảnh vải đỏ trên bàn", menNoi: "cận bà Mến", truongNoi: "cận Trường (chiều)", vai: "bà Mến cầm mảnh vải đỏ gấp vuông lên ngắm", com: "bữa cơm: ông Tiệp ăn một mình, bà Uyển ngồi ăn dưới bếp", chai: "cận vai trái ông Tiệp: vết chai sẫm dày, áo cánh trễ, nắng sớm", sang: "sáng sớm gà gáy: ông Tiệp ngồi hiên, vết chai vai trái, dải tối cho chữ", san: "sân mười năm trước: chuồng lợn trống, cặp sách treo, thằng bé vác bao", gan: "phóng gần", noi: "mở miệng theo giọng" },
    render: (v) => <Nha variant={v} />,
  },
};
