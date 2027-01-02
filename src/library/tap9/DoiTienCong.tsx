import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bao, BanDoi, BuiBay, Chu, Coc, DaiToi, DayBan, DenDuong, KhanTay, MamBuon, Nen, Oi, Quang, r01, TamQuan, Thuyen, To, Troi, useHas, XeMay, type Menh } from "./DoiTienChung";
import type { Expression } from "../Character";
import { KH, L, len, Roi, useNoi, vach, type P2 } from "./DoiTienNguoi";

/* CỔNG ĐỀN LÀNG thờ vọng Bà Chúa Kho (Quế Võ, Bắc Ninh; dựng): tam quan nhỏ tường vàng đất, mái ngói đỏ đầu đao cong, cờ hội;
 * trước cổng một dãy bàn gỗ con phủ vải, mặt bàn xếp cọc tiền lẻ buộc chun như xếp gạch; đường làng trải nhựa, đèn đường vàng cam.
 * Bảng màu: sáng mùa lễ xám lam lạnh, cờ đỏ vàng, tiền nâu vàng xanh lam; bốn giờ sáng xanh đêm đối đèn đường cam. */

/** cờ ngũ sắc cắm trên tường cổng, bay */
const CoHoi: React.FC<{ x: number; y: number; s?: number; i?: number }> = ({ x, y, s = 1, i = 0 }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 6 + i) * 10, mau = ["#D8282E", "#F2C23C", "#2E6AB8", "#3E9A4A", "#F2F2EA"];
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 V-300" stroke={L} strokeWidth={8} />{mau.map((c, k) => <path key={k} d={`M0 ${-300 + k * 22} Q60 ${-290 + k * 22 + w} 120 ${-300 + k * 22 + w * 1.4} V${-278 + k * 22 + w * 1.4} Q60 ${-268 + k * 22 + w} 0 ${-278 + k * 22}Z`} fill={c} stroke={L} strokeWidth={2} />)}</g>;
};
/** gà trống gáy trên đầu tường */
const GaTrong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), g = Math.min(1, Math.max(0, Math.sin(f / 10))) * 10; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-60 -10 Q-120 -100 -80 -170 Q-40 -110 -20 -80Z" fill="#2E6A4A" stroke={L} strokeWidth={5} /><ellipse cx={0} cy={-60} rx={70} ry={50} fill="#C8562A" stroke={L} strokeWidth={5} /><g transform={`rotate(${-g} 40 -90)`}><path d="M30 -80 L50 -150 Q70 -170 86 -150 L80 -110Z" fill="#E8702A" stroke={L} strokeWidth={5} /><path d="M60 -168 q6 -20 14 -4 q6 -18 12 2" fill="#D8282A" stroke={L} strokeWidth={3} /><path d="M86 -150 l26 -6 l-22 14" fill="#F2C23C" stroke={L} strokeWidth={3} /><circle cx={72} cy={-150} r={4} fill={L} /></g><path d="M-10 -12 V0 M20 -12 V0" stroke="#E8A030" strokeWidth={6} /></g>; };

type Gio = "sang" | "bon" | "trua" | "dem" | "ram" | "xuan" | "ga";
/** nền cổng đền nhìn từ đường: trời, xóm xa, tam quan, tường bao, đường. tq: [x, y, s] tam quan */
const Nen0: React.FC<{ gio: Gio; tq?: [number, number, number]; co?: boolean }> = ({ gio, tq = [660, 1120, 0.78], co = true }) => {
  const toi = gio === "bon" || gio === "dem";
  return (
    <g>
      <Troi g={toi ? "dem" : gio === "ga" ? "toi" : gio === "trua" ? "ngay" : gio === "xuan" ? "ngay" : "som"} y={1200} mx={gio === "ga" ? 820 : 880} my={gio === "ga" ? 980 : 200} />
      {/* xóm xa: mái nhà ống, cây */}<g opacity={toi ? 0.9 : 0.75}>{vach(9).map((_, i) => <rect key={i} x={-120 + i * 150} y={760 - r01(i, 2) * 160} width={130} height={500} fill={toi ? "#141A2A" : "#8E9AA8"} stroke={toi ? "#0A0E18" : "#6E7A88"} strokeWidth={4} />)}{vach(6).map((_, i) => <circle key={`c${i}`} cx={r01(i, 4) * 1080} cy={820 + r01(i, 5) * 80} r={90 + r01(i, 6) * 50} fill={toi ? "#0E1620" : "#6E8A72"} />)}</g>
      {toi && vach(6).map((_, i) => <rect key={i} x={-90 + i * 190} y={820 - r01(i, 2) * 120} width={26} height={34} fill="#FFD27A" opacity={0.5} />)}
      {/* tường bao đền hai bên tam quan */}<path d={`M-300 ${tq[1] - 170 * tq[2]} H1380 V${tq[1]} H-300Z`} fill={toi ? "#4E4838" : "#CDB47E"} stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <rect key={i} x={-280 + i * 120} y={tq[1] - 200 * tq[2]} width={60} height={30 * tq[2]} fill={toi ? "#4A2A22" : "#8A3A26"} stroke={L} strokeWidth={3} />)}
      <TamQuan x={tq[0]} y={tq[1]} s={tq[2]} toi={toi} trong={toi ? "#0E0A0A" : "#3A2418"} />
      {co && !toi && [tq[0] - 380 * tq[2], tq[0] + 380 * tq[2]].map((c, i) => <CoHoi key={i} x={c} y={tq[1] - 360 * tq[2]} s={tq[2] * 1.1} i={i} />)}
      {/* đường nhựa, vỉa hè gạch */}<path d={`M-300 ${tq[1]} H1380 V2300 H-300Z`} fill={toi ? "#2A2C34" : "#8A8A88"} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${tq[1] + 30 + i * i * 14} H1380`} stroke={toi ? "#22242C" : "#7A7A78"} strokeWidth={3} />)}
      <path d={`M-300 ${tq[1] + 60} H1380`} stroke={toi ? "#5A5E66" : "#C8C4B8"} strokeWidth={8} />
    </g>
  );
};
/** người ngồi sau bàn (thân trên nhô khỏi mặt bàn): b = [x, y, s] của bàn. tay: điểm hai bàn tay */
const SauBan: React.FC<{ who: string; b: [number, number, number]; dx?: number; s?: number; e?: Expression; mat?: "mo" | "xuong" | "to" | "cuoi" | "nham"; nhin?: number; t?: P2; p?: P2; o?: number; cui?: number; flip?: boolean; lung?: boolean }> = ({ who, b, dx = 0, s = 1.2, t, p, ...k }) => {
  const [bx, by, bs] = b;
  return <Roi who={who} x={bx + dx} y={by + 150 * bs} s={s * bs} t={t ?? [bx + dx - 70 * bs, by - 50 * bs]} p={p ?? [bx + dx + 70 * bs, by - 50 * bs]} mieng={k.e === "happy" ? "happy" : "neutral"} {...k} />;
};
/** dòng người đi lễ (lớp xa): n người, từ x0 bước dx, quay lưng đi về phía cổng nếu lung */
const Dong: React.FC<{ n: number; x0: number; y: number; dx?: number; s?: number; lung?: boolean; seed?: number; mam?: boolean }> = ({ n, x0, y, dx = 120, s = 1, lung, seed = 0, mam }) => (
  <g>{vach(n).map((_, i) => { const w = KH[(i + seed) % 8], yy = y + (i % 2) * 18, ss = s * (0.94 + (i % 3) * 0.04); return <g key={i}><Roi who={w} x={x0 + i * dx} y={yy} s={ss} lung={lung && i % 3 !== 1} nhin={i % 2 ? 4 : -4} mieng="neutral" them={{ shirt: ["#5A6A8A", "#8A4A3A", "#3E6A5A", "#7A6A4A", "#5A4A6A", "#A8743A"][(i + seed) % 6] }} t={mam && i % 2 === 0 ? [x0 + i * dx - 40 * ss, yy - 330 * ss] : undefined} p={mam && i % 2 === 0 ? [x0 + i * dx + 40 * ss, yy - 330 * ss] : undefined} />{mam && i % 2 === 0 && <MamBuon x={x0 + i * dx} y={yy - 330 * ss} s={0.42 * ss} />}</g>; })}</g>
);

const Cong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Cong", variant), dem = Math.sin(f / 3.5) * 8;
  const B1: [number, number, number] = [300, 1330, 1.15];
  return (
    <g>
      {/* 2 · sáng mùa lễ: Lanh (khẩu trang, túi đeo bụng) đếm tiền ở bàn gần nhất bên trái; dãy bàn chạy về phía tam quan; người đi lễ chen nhau, xách mâm */}
      {has("sang") && <g><Nen0 gio="sang" /><Dong n={7} x0={300} y={1250} dx={110} s={1.05} lung mam seed={2} />
        <SauBan who="lanhKT" b={B1} e="neutral" mat="xuong" nhin={2} t={[230 + dem * 0.4, 1290]} p={[390 - dem, 1280]} /><DayBan x0={B1[0]} y0={B1[1]} n={4} dx={190} dy={-50} k={0.84} /><Coc x={len(f, 0, 200, 380, 360)} y={1250} m="5" s={0.5} r={-10} />
        <Roi who="k2" x={560} y={1640} s={1.55} lung t={[500, 1300]} /><Roi who="k8" x={790} y={1690} s={1.6} lung /><Roi who="k5" x={1000} y={1660} s={1.5} lung p={[1000, 1380]} /><Oi k={0.35} /></g>}
      {/* 5d · bà Thìa khoe với hai bà hàng xóm trước cổng (mặt sáng lên, cười), quang gánh rổ rau */}
      {has("khoe") && <g><Nen0 gio="sang" tq={[760, 1080, 0.7]} /><Dong n={4} x0={620} y={1200} dx={120} s={0.95} lung seed={5} />
        <g transform="translate(160 1600)"><path d="M-90 0 Q-100 -70 -80 -90 H80 Q100 -70 90 0Z" fill="#B8864A" stroke={L} strokeWidth={5} />{vach(8).map((_, i) => <path key={i} d={`M${-70 + i * 20} -86 q${10 - i * 2} -60 ${i * 4 - 10} -100`} stroke="#4A8A3A" strokeWidth={14} strokeLinecap="round" />)}{vach(5).map((_, i) => <path key={`l${i}`} d={`M-90 ${-20 - i * 16} H90`} stroke="#8A5E2E" strokeWidth={3} />)}</g>
        <Roi who="ba" x={360} y={1680} s={2.0} e="happy" mat="cuoi" mieng="happy" nhin={6} ng={-4} cui={6} t={[300, 1420]} p={[500, 1300]} gp={1} />
        <Roi who="k3" x={720} y={1690} s={1.95} flip e="happy" mieng="happy" nhin={-5} /><Roi who="k2" x={930} y={1700} s={1.9} flip e="neutral" mieng="happy" nhin={-6} t={[880, 1430]} /><Oi k={0.3} /></g>}
      {/* 6 · bốn giờ sáng, đèn đường: chú Ổn dừng xe máy sát bàn, đưa Lanh cái bao tải; dãy bàn còn trống, cổng đền tối */}
      {has("bon") && <g><Nen0 gio="bon" tq={[720, 1080, 0.7]} /><DenDuong x={140} y={1300} s={1.05} k={0.85} /><DayBan x0={360} y0={1290} n={4} dx={170} dy={-44} k={0.84} khong />
        <XeMay x={700} y={1620} s={1.05} den mau="#2A3A5A" /><Roi who="on" x={700} y={1520} s={1.75} flip e="neutral" mieng="neutral" nhin={-6} p={[800, 1420]} t={[470, 1330]} gt={-1} /><Bao x={470} y={1440} s={0.62} r={-6} mo />
        <Roi who="lanhKT" x={300} y={1640} s={1.75} e="neutral" mieng="neutral" nhin={5} t={[420, 1390]} p={[460, 1400]} gp={1} /><Quang x={300} y={900} r={520} k={0.25} c="#FFB24A" /><Oi k={0.45} /></g>}
      {/* 7 · bà cụ lạ (bà Mến, áo nâu) đứng trước bàn rất lâu, nâng một cọc tiền lên mũi; Lanh ngẩng nhìn */}
      {has("men") && <g><Nen0 gio="sang" tq={[300, 1060, 0.72]} /><Dong n={4} x0={80} y={1190} dx={150} s={0.95} lung seed={1} />
        <SauBan who="lanhKT" b={[330, 1400, 1.15]} e="neutral" mat="to" nhin={6} t={[260, 1340]} p={[400, 1345]} /><BanDoi x={330} y={1400} s={1.15} />
        <Roi who="baMen" x={760} y={1700} s={2.1} flip e="neutral" mat="nham" mieng="neutral" nhin={-3} dau={-6} p={[640, 1080]} t={[780, 1350]} gp={1} /><Coc x={640} y={1060} m="2" s={0.5} r={70} nhau /><Roi who="baMen" x={760} y={1700} s={2.1} flip chiTay p={[640, 1080]} t={[780, 1350]} gp={1} /><Oi k={0.3} /></g>}
      {/* 7b · cận bà Mến nói, tay vẫn cầm cọc tiền; Lanh quay lưng ở tiền cảnh trái */}
      {has("menGan") && <g><g transform="translate(-260 -420) scale(1.4)"><Nen0 gio="sang" tq={[700, 1060, 0.72]} /></g><Roi who="baMen" x={640} y={2240} s={4.2} flip e="neutral" mieng="neutral" o={noi} nhin={-6} t={[860, 1720]} p={[420, 1300]} gp={1} /><Coc x={400} y={1270} m="2" s={0.85} r={70} nhau tan /><Roi who="baMen" x={640} y={2240} s={4.2} flip chiTay t={[860, 1720]} p={[420, 1300]} gp={1} /><Roi who="lanhKT" x={60} y={2300} s={3.4} lung /><Oi k={0.35} /></g>}
      {/* 8 · rằm tháng Chạp, trời xám rét: bà Thìa (trái) đặt gói khăn tay lên bàn Lanh; Lanh sau bàn (phải) */}
      {has("ram") && <g><Nen0 gio="ram" tq={[640, 1060, 0.72]} /><Dong n={5} x0={60} y={1190} dx={150} s={0.92} lung mam seed={3} />
        <SauBan who="lanhKT" b={[700, 1400, 1.15]} e="neutral" mat="xuong" nhin={-4} /><BanDoi x={700} y={1400} s={1.15} it />
        <KhanTay x={600} y={1300} s={0.5} /><Roi who="ba" x={320} y={1720} s={2.05} e="neutral" mat="xuong" mieng="neutral" nhin={6} ng={-6} cui={8} t={[520, 1320]} p={[590, 1300]} gp={1} /><Oi k={0.35} /></g>}
      {/* 8c · Lanh nói với bà (cận Lanh sau bàn, bà quay lưng tiền cảnh trái), khăn mở trên bàn */}
      {has("lanhNoi") && <g><g transform="translate(-300 -500) scale(1.45)"><Nen0 gio="ram" tq={[640, 1060, 0.72]} /></g><Roi who="lanh" x={640} y={2150} s={3.4} e="sad" mieng="sad" o={noi} nhin={-6} t={[520, 1540]} p={[780, 1560]} /><BanDoi x={620} y={1640} s={2.2} khong /><KhanTay x={620} y={1520} s={0.7} mo />
        <Roi who="ba" x={130} y={2200} s={3.2} lung ng={-5} /><Oi k={0.35} /></g>}
      {/* 8d · bà Thìa nói, xua tay (cận bà, Lanh quay lưng tiền cảnh phải) */}
      {has("baNoi") && <g><g transform="translate(-200 -460) scale(1.4)"><Nen0 gio="ram" tq={[460, 1060, 0.72]} /></g><Roi who="ba" x={430} y={2200} s={3.6} e="neutral" mieng="neutral" o={noi} nhin={6} ng={-4} cui={8} t={[300, 1700]} p={[640 + Math.sin(f / 4) * 30, 1260]} gp={1} /><Roi who="lanhKT" x={960} y={2280} s={3.2} lung /><Oi k={0.35} /></g>}
      {/* 10b · Lanh sau bàn giơ con thuyền lên nhìn; khách đứng chờ mờ phía trước */}
      {has("nghi") && <g><g transform="translate(-200 -400) scale(1.35)"><Nen0 gio="sang" tq={[700, 1060, 0.72]} /></g><Roi who="lanhKT" x={520} y={2120} s={3.3} e="surprised" mat="to" mieng="neutral" nhin={4} t={[380, 1560]} p={[700, 1180]} gp={1} /><Thuyen x={710} y={1170} s={0.62} /><Roi who="lanhKT" x={520} y={2120} s={3.3} chiTay t={[380, 1560]} p={[700, 1180]} gp={1} /><BanDoi x={480} y={1700} s={2.3} />
        <Roi who="k7" x={1010} y={2150} s={3.0} lung /><Oi k={0.4} /></g>}
      {/* 11 · trưa, sau dãy bàn: Lanh đưa con thuyền cho chú Ổn; chú cầm lên, mặt tái */}
      {has("trua") && <g><Nen0 gio="trua" tq={[860, 1040, 0.66]} co /><DayBan x0={120} y0={1230} n={4} dx={-160} dy={-30} k={0.9} it /><Dong n={3} x0={600} y={1190} dx={140} s={0.9} lung seed={4} />
        <Roi who="lanhKT" x={290} y={1700} s={2.15} e="neutral" mieng="neutral" nhin={6} p={[480, 1300]} /><Roi who="on" x={740} y={1720} s={2.3} flip e="sad" mat="to" mieng="neutral" nhin={-3} p={[560, 1180]} t={[840, 1400]} gp={1} tham /><Thuyen x={560} y={1170} s={0.4} r={-6} /><Roi who="on" x={740} y={1720} s={2.3} flip chiTay p={[560, 1180]} t={[840, 1400]} gp={1} /><Oi k={0.3} /></g>}
      {/* 11b · cận chú Ổn hạ giọng, cười, tay cầm con thuyền */}
      {has("onNoi") && <g><g transform="translate(-300 -440) scale(1.4)"><Nen0 gio="trua" tq={[860, 1040, 0.66]} /></g><Roi who="on" x={560} y={2240} s={4.1} e="neutral" mieng="neutral" o={noi} nhin={5} dau={4} t={[330, 1720]} p={[800, 1330]} gp={1} /><Thuyen x={810} y={1310} s={0.55} r={8} /><Roi who="on" x={560} y={2240} s={4.1} chiTay t={[330, 1720]} p={[800, 1330]} gp={1} /><Oi k={0.35} /></g>}
      {/* 14 · đêm, Lanh ôm cái bao, đứng bên đường nhìn theo đèn sau xe chú khuất cuối đường */}
      {has("duong") && <g><Nen0 gio="dem" tq={[260, 1060, 0.6]} co={false} /><DenDuong x={900} y={1240} s={0.9} k={0.6} /><DenDuong x={560} y={1160} s={0.55} k={0.4} />
        <path d="M-300 1300 L700 1100 L760 1100 L1380 1300Z" fill="#33363E" opacity={0.6} /><XeMay x={len(f, 0, 240, 650, 760)} y={1110} s={0.16} flip den />
        <Roi who="lanh" x={780} y={1700} s={2.4} flip e="sad" mieng="sad" nhin={-6} t={[700, 1340]} p={[860, 1340]} tham /><Bao x={790} y={1440} s={0.62} r={-18} /><Roi who="lanh" x={780} y={1700} s={2.4} flip chiTay t={[700, 1340]} p={[860, 1340]} /><Oi k={0.5} /></g>}
      {/* 26 · ra Giêng, nắng xuân, cờ: chú Ổn ngồi đúng cái bàn của Lanh, đếm đủ mười đưa lại mười */}
      {has("onBan") && <g><Nen0 gio="xuan" tq={[700, 1060, 0.72]} /><Dong n={5} x0={540} y={1190} dx={110} s={0.92} lung mam seed={6} />
        <SauBan who="on" b={[330, 1400, 1.15]} e="sad" mat="xuong" nhin={3} cui={6} t={[250, 1340]} p={[420 + Math.sin(f / 4) * 10, 1340]} /><BanDoi x={330} y={1400} s={1.15} />
        <Roi who="k1" x={760} y={1700} s={2.0} flip e="neutral" mieng="neutral" nhin={-5} p={[560, 1280]} /><To x={560} y={1290} m="500" s={0.5} r={-8} /><Oi k={0.3} /></g>}
      {/* 26b · người đổi xong quay đi, nhổ xuống chân bàn; chú cúi đầu đếm tiếp */}
      {has("nho") && <g><g transform="translate(-260 -420) scale(1.4)"><Nen0 gio="xuan" tq={[600, 1060, 0.72]} /></g><Roi who="on" x={400} y={1960} s={3.0} e="sad" mat="xuong" mieng="sad" cui={10} t={[310, 1560]} p={[500, 1560]} /><BanDoi x={400} y={1640} s={2.0} />
        <Roi who="k6" x={870} y={2000} s={3.0} flip e="angry" mieng="angry" nhin={-3} dau={8} /><g opacity={len(f, 30, 40, 0, 1)}><ellipse cx={660} cy={1880} rx={22} ry={8} fill="#E8ECEE" opacity={0.7} /><circle cx={690} cy={len(f, 30, 40, 1500, 1870)} r={5} fill="#E8ECEE" opacity={f < 40 ? 0.8 : 0} /></g><Oi k={0.35} /></g>}
      {/* 28 · mùa lễ năm sau: dãy bàn vẫn đông, người lạ ngồi đổi */}
      {has("namSau") && <g><Nen0 gio="sang" tq={[540, 1080, 0.74]} /><Dong n={6} x0={420} y={1220} dx={100} s={1.0} lung mam seed={7} />
        {[[230, 1330, 1.05, "k6"], [560, 1270, 0.86, "k5"], [820, 1220, 0.72, "k8"]].reverse().map(([x, y, s, w], i) => <g key={i}><SauBan who={w as string} b={[x as number, y as number, s as number]} e="neutral" mat="xuong" t={[(x as number) - 70 * (s as number) + Math.sin(f / 4 + i) * 8, (y as number) - 50 * (s as number)]} /><BanDoi x={x as number} y={y as number} s={s as number} /></g>)}
        <Roi who="k3" x={170} y={1720} s={2.1} lung /><Roi who="k7" x={980} y={1740} s={2.2} lung /><Oi k={0.3} /></g>}
      {/* 28b · Lanh (áo công nhân) đi ngang qua dãy bàn, mắt nhìn thẳng, không nhìn vào cọc tiền */}
      {has("qua") && <g><g transform="translate(-140 -300) scale(1.25)"><Nen0 gio="sang" tq={[300, 1080, 0.74]} /></g><DayBan x0={1000} y0={1440} n={3} dx={-260} dy={-70} k={0.82} /><SauBan who="k8" b={[1000, 1440, 1.2]} e="neutral" mat="xuong" /><BanDoi x={1000} y={1440} s={1.2} />
        <Roi who="lanhCN" x={len(f, 0, 200, 300, 520)} y={1760} s={2.6} e="sad" mieng="sad" nhin={-7} dau={-4} /><Oi k={0.3} /></g>}
      {/* 28c · gà gáy: tờ mờ sáng, cổng đền vắng, bàn phủ bạt, gà trống trên đầu tường; dải tối mềm sau chữ CANH BA */}
      {has("ga") && <g><Nen0 gio="ga" tq={[540, 1240, 0.8]} co={false} /><Quang x={820} y={980} r={600} k={0.5} c="#FFC070" />{[[200, 1500], [880, 1480]].map(([x, y], i) => <g key={i}><BanDoi x={x} y={y} s={1.1} khong /><path d={`M${x - 210} ${y + 30} Q${x} ${y - 140} ${x + 210} ${y + 30} L${x + 190} ${y + 120} H${x - 190}Z`} fill="#3E6A8A" stroke={L} strokeWidth={5} opacity={0.95} /></g>)}<GaTrong x={240} y={1100} s={1.1} /><DaiToi y={380} h={760} k={0.75} /><Oi k={0.45} /></g>}
      <BuiBay n={has("bon") || has("duong") ? 10 : 16} c={has("bon") || has("duong") ? "#FFD27A" : "#FFF6E0"} />
    </g>
  );
};

export const CONG_BG: Record<string, BgTap> = {
  doiTienCong: {
    label: "Cổng đền làng thờ vọng Bà Chúa Kho (tam quan nhỏ tường vàng đất, mái đỏ đầu đao, cờ ngũ sắc) và dãy bàn gỗ phủ vải đổi tiền lẻ, cọc tiền buộc chun xếp như gạch; người vẽ sẵn",
    variants: { sang: "sáng mùa lễ, cô gái khẩu trang đếm tiền ở bàn gần, người đi lễ xách mâm", khoe: "bà cụ khăn len cười khoe với hàng xóm, rổ rau", bon: "bốn giờ sáng đèn đường, người áo da dừng xe máy đưa bao tiền", men: "bà cụ áo nâu nâng cọc tiền lên ngửi", menGan: "cận bà cụ áo nâu nói, cầm cọc tiền",
      ram: "trời rét, bà cụ đặt gói khăn tay lên bàn", lanhNoi: "cận cô gái sau bàn nói, khăn tay mở có tiền", baNoi: "cận bà cụ khăn len nói, xua tay", nghi: "cô gái giơ con thuyền giấy tiền lên nhìn", trua: "trưa sau dãy bàn, cô gái đưa con thuyền cho người áo da",
      onNoi: "cận người áo da hạ giọng, cầm con thuyền", duong: "đêm, cô gái ôm bao nhìn theo đèn xe khuất", onBan: "ra Giêng, người áo da ngồi đổi tiền", nho: "người đổi xong quay đi nhổ xuống chân bàn, người ngồi cúi đầu", namSau: "năm sau, người lạ ngồi kín dãy bàn",
      qua: "cô gái áo công nhân đi ngang dãy bàn", ga: "gà gáy: tờ mờ sáng, bàn phủ bạt, gà trống trên tường (có dải tối sau chữ)", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Cong variant={v} />,
  },
};
