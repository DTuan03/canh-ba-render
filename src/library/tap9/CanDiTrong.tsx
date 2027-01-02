import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { useHas } from "../SceneryVotVong";
import { Chu, gioOf, Lich, LN, Oi, P, PhuToi, Quang, QuatTran, R, r01, SanHoa, toiOf, Vali, vach } from "./CanDiChung";
import { Ng, Roi } from "./CanDiNguoi";

/* TRONG NHÀ tập can-di-xa: nhà ông Thìn (gian giữa dột, bếp), quầy ngân hàng huyện, lớp tiếng Nhật tầng hai ở thị trấn, văn phòng công ty đêm. */

/** NHÀ ÔNG THÌN: gian giữa tường vôi vàng loang, kèo tre, ngói hở; bàn thờ gia tiên nhỏ, giường tre, chậu nhôm hứng dột */
const CNha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "ngay"), toi = toiOf(g);
  if (has("bep")) return <g><R x={-300} y={-300} w={1680} h={2600} f={toi ? "#2A2030" : "#5A4636"} k={0} />{vach(30).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1300 - 100} cy={r01(i, 3) * 1100} rx={60} ry={30} fill="#1A1414" opacity={0.25} />)}
    <R x={720} y={260} w={300} h={260} f={toi ? "#1A1430" : "#D8E8F0"} k={7} />{vach(4).map((_, i) => <path key={i} d={`M${760 + i * 60} 260 V520`} stroke={LN} strokeWidth={4} />)}
    <P d="M-300 1260 H1380 V2400 H-300Z" f={toi ? "#3A3040" : "#7A6248"} w={8} />
    {/* kiềng ba chân, ấm nhôm, củi lửa */}<g transform="translate(560 1300)"><P d="M-200 0 Q-200 -60 -150 -70 H150 Q200 -60 200 0Z" f="#8A8A90" w={6} />{vach(3).map((_, i) => <path key={i} d={`M${-120 + i * 120} 0 V-90`} stroke={LN} strokeWidth={14} />)}<Quang x={0} y={-40} r={300} k={0.9 + 0.1 * Math.sin(f / 4)} c="#FF8A3A" />{vach(5).map((_, i) => <path key={i} d={`M${-60 + i * 30} -40 q${-10 + Math.sin(f / 3 + i) * 8} -50 0 -${70 + (i % 2) * 30}`} fill="#FFB43A" stroke="#E8582A" strokeWidth={3} />)}<g transform="translate(0 -120)"><P d="M-110 0 Q-120 -90 -70 -120 H70 Q120 -90 110 0Z" f="#C8CCD4" w={7} /><P d="M110 -60 Q170 -80 200 -150" f="none" w={10} /><path d="M-60 -120 Q0 -170 60 -120" stroke={LN} strokeWidth={9} fill="none" />{vach(3).map((_, i) => <path key={i} d={`M${-20 + i * 20} -140 q${Math.sin(f / 9 + i) * 14} -60 0 -120`} stroke="#F4F0EA" strokeWidth={6} fill="none" opacity={0.5} />)}</g></g>
    {vach(6).map((_, i) => <R key={i} x={-120 + i * 26} y={900 + (i % 2) * 20} w={20} h={360} f="#8A6A4A" k={4} />)}<g transform="translate(980 1240)"><P d="M-70 0 Q-80 -110 -40 -140 H40 Q80 -110 70 0Z" f="#5A4A3A" w={6} /></g>
    {toi && <PhuToi k={0.15} />}<Oi k={0.45} c="#0A0612" /></g>;
  if (has("goc")) return <g transform={has("lich") ? "translate(540 760) scale(1.25) translate(-540 -560)" : has("dongHo") ? "translate(540 1400) scale(1.25) translate(-540 -1500)" : undefined}><R x={-300} y={-300} w={1680} h={2600} f={toi ? "#3A3036" : "#D8C08A"} k={0} />{vach(6).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={300 + r01(i, 3) * 800} rx={90} ry={40} fill={toi ? "#2A2028" : "#C0A470"} opacity={0.7} />)}
    <Lich x={300} y={560} s={1.5} ngay="9" thu="CHỦ NHẬT" /><Lich x={760} y={500} s={0.9} ngay="14" thu="THỨ SÁU" khoanh />
    <P d="M-300 1180 H1380 V2400 H-300Z" f={toi ? "#4A3A3A" : "#9A7A5A"} w={8} />
    <Vali x={430} y={1760} s={2.6} i={0} /><g transform="translate(820 1640)"><R x={-110} y={-130} w={220} h={200} f="#E8E4DC" k={7} r={30} /><circle cx={0} cy={-30} r={80} fill="#FFFDF4" stroke={LN} strokeWidth={6} />{vach(12).map((_, i) => <path key={i} d={`M${Math.sin(i * 0.52) * 68} ${-30 - Math.cos(i * 0.52) * 68} L${Math.sin(i * 0.52) * 60} ${-30 - Math.cos(i * 0.52) * 60}`} stroke={LN} strokeWidth={4} />)}<path d="M0 -30 L0 -90 M0 -30 L52 -30" stroke={LN} strokeWidth={7} strokeLinecap="round" /><path d="M0 -30 L-20 -90" stroke="#D8281E" strokeWidth={4} /><circle cy={-30} r={7} fill={LN} /><Chu x={0} y={50} s={28} c="#3A3A4A" a="middle" b={800}>3:00</Chu><circle cx={-80} cy={-120} r={22} fill="#D8281E" stroke={LN} strokeWidth={4} /><circle cx={80} cy={-120} r={22} fill="#D8281E" stroke={LN} strokeWidth={4} /></g>
    {toi && <g><PhuToi k={0.2} /><Quang x={540} y={900} r={600} k={0.4} c="#FFD890" /></g>}<Oi k={0.4} c="#0A0612" /></g>;
  /* gian giữa: dột */
  const mua = has("mua");
  return <g><R x={-300} y={-300} w={1680} h={2600} f="#D8C08A" k={0} />{vach(8).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={300 + r01(i, 3) * 800} rx={90} ry={40} fill="#C0A470" opacity={0.7} />)}
    <P d="M-300 -300 H1380 V220 H-300Z" f="#7A5A3A" w={0} />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 180} 220 L${-200 + i * 160} -300`} stroke="#5A3E26" strokeWidth={16} />)}<path d="M-300 220 H1380" stroke={LN} strokeWidth={10} />{[[300, 120], [700, 60]].map(([a, b], i) => <R key={i} x={a} y={b} w={70} h={40} f="#C8D8E8" k={4} />)}
    {/* bàn thờ gia tiên nhỏ */}<g transform="translate(540 760)"><R x={-200} y={-30} w={400} h={30} f="#8A3A2A" k={6} /><R x={-120} y={-230} w={240} h={200} f="#5A2A1E" k={6} /><R x={-80} y={-200} w={160} h={140} f="#E8D8B8" k={4} /><circle cx={0} cy={-150} r={30} fill="#C8A080" stroke={LN} strokeWidth={3} /><P d="M-40 -30 Q-44 -60 -30 -70 H30 Q44 -60 40 -30Z" f="#F2F4F8" w={4} /></g>
    {/* giường tre */}<g transform="translate(220 1420)"><P d="M-260 0 H260 L240 -60 H-240Z" f="#C8A060" w={6} />{vach(10).map((_, i) => <path key={i} d={`M${-240 + i * 50} -60 L${-250 + i * 52} 0`} stroke="#9A7A3A" strokeWidth={4} />)}<path d="M-230 0 V80 M230 0 V80" stroke={LN} strokeWidth={14} /></g>
    <P d="M-300 1300 H1380 V2400 H-300Z" f="#9A7A5A" w={8} />
    {/* chậu nhôm hứng dột, giọt nước rơi */}<g transform="translate(720 1560)"><P d="M-120 0 Q-130 -60 -110 -80 H110 Q130 -60 120 0Z" f="#C8CCD4" w={6} /><ellipse cy={-80} rx={110} ry={20} fill="#8AB0C8" stroke={LN} strokeWidth={5} />{vach(2).map((_, i) => { const u = ((f / 20 + i * 0.5) % 1); return <ellipse key={i} cy={-80} rx={20 + u * 80} ry={4 + u * 14} fill="none" stroke="#E8F4FF" strokeWidth={3} opacity={1 - u} />; })}</g>
    {vach(3).map((_, i) => { const u = ((f / 22 + i / 3) % 1); return <ellipse key={i} cx={720} cy={240 + u * 1220} rx={7} ry={13} fill="#8AC8E8" stroke={LN} strokeWidth={2} />; })}
    {mua && vach(3).map((_, i) => { const u = ((f / 18 + i / 3) % 1); return <ellipse key={i} cx={330} cy={260 + u * 1000} rx={6} ry={12} fill="#8AC8E8" />; })}
    <ellipse cx={330} cy={1340} rx={120} ry={24} fill="#7A9AB0" opacity={0.6} /><Oi k={0.35} c="#0A0612" /></g>;
};

/** NGÂN HÀNG HUYỆN: quầy giao dịch kính, giao dịch viên áo trắng ngồi sau quầy (vẽ sẵn), ghế chờ, bảng số; người đứng trước quầy y≈1720 */
const CNganHang: React.FC = () => <g><R x={-300} y={-300} w={1680} h={2600} f="#E4ECF2" k={0} /><R x={-300} y={-300} w={1680} h={440} f="#2A5A8E" k={0} /><R x={180} y={40} w={720} h={90} f="#F4F6FA" k={5} r={10} /><Chu x={540} y={104} s={50} c="#2A5A8E" a="middle" b={800} w={620}>QUẦY GIAO DỊCH SỐ 2</Chu>
  <R x={-40} y={300} w={300} h={180} f="#1A2230" k={6} r={8} /><Chu x={110} y={410} s={84} c="#FF5A3A" a="middle" b={800}>0217</Chu><R x={820} y={300} w={200} h={260} f="#F4F6FA" k={5} /><path d="M840 340 H1000 M840 380 H980 M840 420 H1000 M840 460 H960" stroke="#8A9AB0" strokeWidth={6} />
  <Ng who="gdv" x={540} y={1140} size={520} p="hold" seed={3} />
  <R x={-300} y={1000} w={1680} h={360} f="#D8DEE6" k={8} /><path d="M-300 1060 H1380" stroke="#2A5A8E" strokeWidth={14} /><R x={-300} y={560} w={1680} h={440} f="#DCEFF8" k={6} o={0.35} />{[160, 540, 920].map((x) => <path key={x} d={`M${x} 560 V1000`} stroke="#A8B8C8" strokeWidth={8} />)}<R x={380} y={900} w={320} h={100} f="#F2F4F8" k={5} />
  <P d="M-300 1360 H1380 V2400 H-300Z" f="#C8D0D8" w={8} />{vach(8).map((_, i) => <path key={i} d={`M${-300 + i * 240} 1360 L${-800 + i * 400} 2400`} stroke="#B0BAC4" strokeWidth={5} />)}
  <Quang x={540} y={0} r={900} k={0.25} c="#FFFFFF" /><Oi k={0.15} /></g>;

/** LỚP TIẾNG NHẬT tầng hai nhà thuê ở thị trấn: bảng trắng chép bảng chữ kana (vẽ nét gạch tượng trưng, không chữ Hán), quạt trần, bàn ghế nhựa.
 *  sau = nhìn từ cuối lớp lên bảng · truoc = từ bảng nhìn xuống cả lớp · hanhLang = hành lang tầng hai · toi = lớp buổi tối, đèn tuýp · vp = văn phòng đêm, máy tính kế toán */
const Kana: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#2A3A8A" strokeWidth={6} fill="none" strokeLinecap="round">{vach(15).map((_, i) => { const a = (i % 5) * 110, b = Math.floor(i / 5) * 120; return <g key={i} transform={`translate(${a} ${b})`}><path d={["M-30 -20 H30 M0 -40 Q10 0 -20 30", "M-20 -40 V30 M20 -30 Q30 10 10 30", "M-30 -10 Q0 -40 30 -10 Q0 40 -30 20", "M-20 -30 H20 L-10 30", "M-30 0 H30 M10 -40 V40 Q-10 30 -20 20"][(i * 3) % 5]} /></g>; })}</g>;
const BanHoc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><P d="M-200 0 H200 L190 -40 H-190Z" f="#E8D2A8" w={6} /><path d="M-180 0 V140 M180 0 V140" stroke={LN} strokeWidth={10} /><R x={-90} y={-36} w={120} h={26} f="#FBF8EE" k={4} /></g>;
const CLop: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), toi = has("toi") || has("vp");
  if (has("vp")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#1E2238" k={0} /><R x={-300} y={-300} w={1680} h={300} f="#161A2C" k={0} /><R x={700} y={300} w={300} h={400} f="#0E1020" k={6} />{vach(10).map((_, i) => <circle key={i} cx={720 + r01(i, 2) * 260} cy={330 + r01(i, 3) * 200} r={3} fill="#F2D890" />)}
    <R x={60} y={420} w={260} h={300} f="#5A4A3A" k={6} />{vach(4).map((_, i) => <R key={i} x={80 + i * 58} y={460} w={46} h={240} f={["#C8382E", "#2E6AB8", "#E8B830", "#3EA87A"][i]} k={3} />)}
    <P d="M-300 1300 H1380 V2400 H-300Z" f="#2A2E44" w={8} />
    <Roi who="trang" x={430} y={1500} s={1.5} quy e="sad" t={[520, 1300]} p={[640, 1290]} gt={1} gp={1} nhin={4} />
    <g transform="translate(700 1240)"><R x={-260} y={-60} w={520} h={60} f="#8A6A4A" k={6} /><R x={-180} y={-380} w={360} h={250} f="#1A1C24" k={7} r={8} /><R x={-164} y={-364} w={328} h={218} f="#DCEEFF" k={0} />{vach(8).map((_, i) => <path key={i} d={`M-150 ${-344 + i * 24} H${i === 7 ? 40 : 150}`} stroke={i === 7 ? "#D8281E" : "#7A8AA8"} strokeWidth={i === 7 ? 8 : 5} />)}<path d="M-20 -130 H20 V-60 H-20Z" fill="#5A5A64" stroke={LN} strokeWidth={4} /><Quang x={0} y={-260} r={520} k={0.8} c="#BFE0FF" /></g>
    <Oi k={0.55} c="#04020E" /></g>;
  if (has("hanhLang")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#F0E8D8" k={0} /><R x={-300} y={-300} w={600} h={2600} f="#E2D6C0" k={0} />
    <R x={560} y={360} w={600} h={900} f="#BFE0F0" k={8} />{vach(5).map((_, i) => <path key={i} d={`M${560 + i * 120} 360 V1260`} stroke="#8AA0B0" strokeWidth={6} />)}<path d="M560 800 H1160" stroke="#8AA0B0" strokeWidth={6} /><path d="M600 1000 Q760 900 1000 980 L1100 1100" stroke="#9AB8C8" strokeWidth={30} fill="none" opacity={0.5} />
    <R x={-120} y={460} w={340} h={760} f="#8A5A3A" k={8} /><R x={-80} y={520} w={260} h={160} f="#D8E8F0" k={5} /><Kana x={-50} y={570} s={0.35} />
    <P d="M-300 1260 H1380 V2400 H-300Z" f="#C8BCA8" w={8} /><R x={540} y={1180} w={660} h={80} f="#B8B0A0" k={6} />{vach(10).map((_, i) => <path key={i} d={`M${570 + i * 64} 1180 V1060`} stroke="#8A8A90" strokeWidth={8} />)}<path d="M550 1060 H1190" stroke="#8A8A90" strokeWidth={12} />
    <Oi k={0.2} /></g>;
  const truoc = has("truoc");
  return <g><R x={-300} y={-300} w={1680} h={2600} f={toi ? "#D8D4C8" : "#F2ECDC"} k={0} />
    {truoc ? <g>{/* nhìn xuống cả lớp: tường cuối có cửa sổ, ba hàng bàn kín người */}<R x={-200} y={300} w={300} h={400} f="#BFE0F0" k={7} /><R x={980} y={300} w={300} h={400} f="#BFE0F0" k={7} /><R x={360} y={360} w={360} h={220} f="#FBF8EE" k={6} /><Chu x={540} y={450} s={40} c="#C8281E" a="middle" b={800}>NỘI QUY LỚP</Chu>{vach(4).map((_, i) => <path key={i} d={`M400 ${490 + i * 22} H680`} stroke="#8A8A9A" strokeWidth={4} />)}
      <P d="M-300 900 H1380 V2400 H-300Z" f="#C8BCA8" w={8} />
      {[1020, 1250, 1520].map((y, r) => <g key={y}>{vach(5 - (r === 2 ? 1 : 0)).map((_, i) => { const xs = r === 2 ? [120, 380, 700, 960] : [60, 300, 540, 780, 1020]; return <Ng key={i} who={["t1", "t2", "t3", "t4", "t5", "t6", "k5", "k6", "k1", "k2", "t3", "t1", "t4", "k6"][(i + r * 5) % 14]} x={xs[i]} y={y} size={360 + r * 120} p="sit" seed={i * 2 + r} />; })}{vach(5).map((_, i) => <BanHoc key={i} x={60 + i * 240 + (r % 2) * 20} y={y - 40 + r * 10} s={0.6 + r * 0.2} />)}</g>)}
      <Ng who="hoa" x={540} y={1840} size={780} p="sit" seed={5} /><BanHoc x={540} y={1760} s={1.4} /></g>
      : <g>{/* từ cuối lớp nhìn lên bảng */}<R x={140} y={300} w={800} h={520} f="#FBFBF8" k={10} /><Kana x={240} y={420} s={1} /><R x={130} y={820} w={820} h={30} f="#B8B0A0" k={5} />
        <R x={-260} y={280} w={300} h={480} f="#BFE0F0" k={7} />{vach(3).map((_, i) => <path key={i} d={`M${-260 + i * 100} 280 V760`} stroke={LN} strokeWidth={4} />)}<Quang x={-100} y={500} r={400} k={toi ? 0.1 : 0.4} c="#FFF8D8" />
        <P d="M-300 1000 H1380 V2400 H-300Z" f="#C8BCA8" w={8} />
        {[1180, 1400, 1660].map((y, r) => <g key={y}>{[100, 340, 740, 980].map((x, i) => <g key={i}><Ng who={["t1", "t2", "t3", "t4", "t5", "t6", "k5", "k6", "k1", "k2", "t2", "t5"][(i + r * 4) % 12]} x={x + (r - 1) * (x < 540 ? -40 : 40)} y={y} size={320 + r * 140} p="sit" back seed={i * 3 + r} /></g>)}</g>)}</g>}
    <QuatTran x={540} y={140} s={1} />{toi && <g><R x={300} y={40} w={480} h={26} f="#FFFFFF" k={4} r={12} /><Quang x={540} y={60} r={700} k={0.35} c="#F0FAFF" /></g>}<Oi k={toi ? 0.32 : 0.15} /></g>;
};

export const TRONG_BG: Record<string, BgTap> = {
  canDiNha: { label: "Nhà ông Thìn: gian giữa tường vôi loang, mái hở dột, chậu hứng nước; bếp củi; góc nhà có vali mới và đồng hồ báo thức; người đứng y≈1720", variants: { mua: "dột thêm chỗ thứ hai", bep: "bếp củi, ấm nước sôi", goc: "góc nhà: vali mới, lịch khoanh thứ Sáu, đồng hồ báo thức 3:00", lich: "(goc) gần hai tờ lịch", dongHo: "(goc) gần vali và đồng hồ", dem: "đêm" }, render: (v) => <CNha variant={v} /> },
  canDiNganHang: { label: "Quầy giao dịch ngân hàng huyện, giao dịch viên vẽ sẵn sau quầy; người đứng trước quầy y≈1720", render: () => <CNganHang /> },
  canDiLop: { label: "Lớp tiếng Nhật tầng hai ở thị trấn: bảng kana (nét tượng trưng), bàn nhựa; người đứng y≈1720", variants: { sau: "từ cuối lớp nhìn lên bảng (mặc định)", truoc: "từ bảng nhìn xuống cả lớp, Hòa bàn đầu", hanhLang: "hành lang tầng hai", toi: "buổi tối, đèn tuýp", vp: "văn phòng đêm: chị Thu Trang bên máy tính kế toán (vẽ sẵn)" }, render: (v) => <CLop variant={v} /> },
};
