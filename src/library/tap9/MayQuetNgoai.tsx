import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BienHiflex, Bui, Chu, DaiToi, DenDo, GachHoa, Khoi, len, LN, Lua, Oi, P, Quang, R, r01, useHas, W } from "./MayQuetChung";
import { AO_TIM, Ng } from "./MayQuetNguoi";

/* NGOÀI và các nơi khác của tập may-quet-can.
 * mayQuetSan: sân điện nhìn từ trong ra cổng, hàng người xếp từ cổng ra ĐƯỜNG ĐÊ, biển hiflex trên cổng. vang = ngày xưa vắng khách.
 * mayQuetCong: cổng điện buổi tối, bậc gạch, đèn đường vàng; chị Lành ngồi khóc ở bậc (vẽ sẵn).
 * mayQuetTro: phòng trọ công nhân · mayQuetNuoc: bàn nước nhà thầy · mayQuetXom: cổng xóm trọ · mayQuetDenNho: đền nhỏ trên Thái Nguyên. */
type Gio = "ngay" | "chieu" | "toi";
const TROI: Record<Gio, string[]> = { ngay: ["#7AB8E0", "#BFE0F0", "#F4F0D8"], chieu: ["#7A8AC0", "#F0A880", "#FFD890"], toi: ["#0E1428", "#1E2A48", "#3A3A5A"] };
const Troi: React.FC<{ g: Gio; y: number }> = ({ g, y }) => { const f = useCurrentFrame(); return <g><rect x={-300} y={-300} width={W + 600} height={y + 400} fill={TROI[g][0]} /><rect x={-300} y={y * 0.4} width={W + 600} height={y * 0.6 + 100} fill={TROI[g][1]} opacity={0.8} /><rect x={-300} y={y * 0.75} width={W + 600} height={y * 0.25 + 100} fill={TROI[g][2]} opacity={0.7} />
  {g !== "toi" ? [[200, 200, 1], [760, 140, 0.8]].map(([x, v, s], i) => <path key={i} transform={`translate(${((x + f * 0.3) % 1400) - 150} ${v}) scale(${s})`} d="M-130 26 Q-140 -26 -76 -24 Q-50 -74 14 -54 Q70 -80 100 -28 Q150 -20 128 26 Q0 40 -130 26Z" fill="#FFFFFF" opacity={0.8} />) : Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={r01(i, 1) * 1200 - 60} cy={r01(i, 2) * y * 0.7} r={1.5 + r01(i, 3) * 2.5} fill="#E8F0FF" opacity={0.3 + 0.4 * Math.sin(f / 13 + i)} />)}</g>; };

/** SÂN ĐIỆN nhìn ra cổng: cổng trụ gạch, biển hiflex, hàng người dài ra đê */
const CSan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), vang = has("vang"), g: Gio = has("chieu") ? "chieu" : "ngay";
  return <g><Troi g={g} y={760} />
    {/* đê xa: dải đất cao chạy ngang, bãi ngô */}<P d="M-300 700 Q300 640 1380 690 V820 H-300Z" f="#9AAA6A" w={6} /><path d="M-300 704 Q300 646 1380 694" stroke="#C8B888" strokeWidth={18} fill="none" />{Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${i * 50 - 40} 800 q8 -40 0 -70 M${i * 50 - 40} 770 q-14 -6 -22 -20 M${i * 50 - 40} 760 q14 -6 20 -22`} stroke="#5A8A3A" strokeWidth={5} fill="none" />)}
    {/* tường rào, cổng */}<R x={-300} y={800} w={1680} h={160} f="#D8C8A8" k={6} />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-300 + i * 120} 800 V960`} stroke="#B8A888" strokeWidth={4} />)}
    {[290, 790].map((x) => <g key={x}><R x={x - 50} y={560} w={100} h={420} f="#C8A47A" k={7} /><R x={x - 64} y={540} w={128} h={40} f="#A8845A" k={6} /><P d={`M${x - 40} 540 Q${x} 500 ${x + 40} 540`} f="#C8281E" w={5} /></g>)}
    {!vang ? <BienHiflex x={540} y={330} s={0.72} w={760} /> : <g><R x={330} y={420} w={420} h={90} f="#8A2A22" k={6} r={4} /><Chu x={540} y={482} s={46} c="#F2D46A" a="middle" b={800} w={340}>ĐIỆN THẦY TRÁC</Chu></g>}
    {/* đường đê từ cổng ra: dải đất */}<P d="M440 980 L640 980 L760 720 L700 720Z" f="#C8B48A" w={0} />
    {/* hàng người: từ đê xuống cổng, rồi vào sân */}{!vang && <g>{Array.from({ length: 14 }).map((_, i) => { const u = i / 13, x = 720 - u * 170 + Math.sin(i * 1.3) * 10, y = 720 + u * 250, s = 70 + u * 150; return <Ng key={i} who={["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"][i % 8]} x={x} y={y} size={s} p={i % 4 === 1 ? "hold" : "idle"} seed={i * 3} flip={i % 2 === 0} them={i % 4 === 1 ? { prop: "tap:mayQuetPhieu" } : undefined} />; })}</g>}
    {/* sân gạch */}<GachHoa y={980} /><rect x={-300} y={980} width={1680} height={1300} fill="#C8A07A" opacity={0.55} />
    {!vang && <g>{[["k6", 470, 1300, 520], ["k3", 610, 1360, 560], ["k1", 380, 1470, 640], ["k5", 560, 1560, 700], ["k8", 420, 1720, 820]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} seed={i * 5} p={i % 2 ? "hold" : "idle"} flip={i % 2 === 0} them={i % 2 ? { prop: "tap:mayQuetPhieu" } : undefined} />)}</g>}
    {vang && <g><Ng who="k4" x={760} y={1180} size={360} p="idle" seed={3} /><g transform="translate(300 1300)">{[0, 1, 2].map((i) => <path key={i} d={`M${i * 60} 0 q20 -20 40 0`} stroke="#8A6A3A" strokeWidth={6} fill="none" opacity={0.5} />)}</g></g>}
    {/* cây vối, chum nước, xe máy dựng */}<g transform="translate(980 1100)"><path d="M0 0 V-500" stroke={LN} strokeWidth={30} /><path d="M0 0 V-500" stroke="#6A4A30" strokeWidth={20} />{[[-90, -520, 130], [80, -560, 140], [0, -660, 150]].map(([a, b, r], i) => <circle key={i} cx={a + Math.sin(f / 30 + i) * 4} cy={b} r={r} fill={["#3E8A4E", "#4E9A5A", "#5AAA62"][i]} stroke={LN} strokeWidth={6} />)}</g>
    <g transform="translate(120 1180)"><P d="M-70 0 Q-96 -80 -56 -140 H56 Q96 -80 70 0Z" f="#8A5A3A" w={7} /><ellipse cx={0} cy={-140} rx={56} ry={14} fill="#5AB8C8" stroke={LN} strokeWidth={5} /></g>
    <Bui n={12} /><Oi k={0.18} /></g>;
};

/** CỔNG ĐIỆN BUỔI TỐI: trụ cổng, bậc gạch, đèn đường vàng; lanh = chị Lành ngồi khóc ở bậc, ôm tờ phiếu */
const CCong: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(); return <g><Troi g="toi" y={900} />
  <P d="M-300 820 Q400 780 1380 810 V940 H-300Z" f="#1E2A2A" w={5} />
  <R x={-300} y={760} w={1680} h={360} f="#5A4A40" k={6} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-300 + i * 180} 760 V1120`} stroke="#4A3A32" strokeWidth={4} />)}
  {[220, 860].map((x) => <g key={x}><R x={x - 70} y={420} w={140} h={720} f="#7A5A42" k={7} /><R x={x - 86} y={396} w={172} h={44} f="#5A4232" k={6} /></g>)}
  <g transform="translate(540 280)"><BienHiflex x={0} y={0} s={0.62} w={760} /></g><DenDo x={220} y={470} s={0.6} i={0} day={20} /><DenDo x={860} y={470} s={0.6} i={1} day={20} />
  {/* đèn đường cột điện */}<g transform="translate(1040 1200)"><path d="M0 0 V-900 Q0 -940 -80 -940" stroke={LN} strokeWidth={14} fill="none" /><path d="M0 0 V-900 Q0 -940 -80 -940" stroke="#6A6E78" strokeWidth={8} fill="none" /><R x={-120} y={-950} w={60} h={22} f="#E8E0C0" k={4} r={6} /><Quang x={-90} y={-900} r={500} k={0.75} c="#FFC860" /></g>
  {/* bậc gạch */}{[0, 1, 2].map((i) => <R key={i} x={240 - i * 40} y={1140 + i * 70} w={600 + i * 80} h={72} f={["#8A5A42", "#7A4E3A", "#6A4232"][i]} k={6} />)}<rect x={-300} y={1350} width={1680} height={1000} fill="#3A3230" /><path d="M-300 1350 H1380" stroke={LN} strokeWidth={6} />
  {has("lanh") && <g><Quang x={500} y={1100} r={260} k={0.4} c="#FFC860" /><Ng who="lanhPhieu" x={480} y={1250} size={600} p="sit" e="cry" seed={2} /></g>}
  {has("xe") && <g transform={`translate(${len(f, 0, 200, 860, 980)} 1500)`}><circle cx={-110} cy={-40} r={46} fill="#1A1A20" stroke={LN} strokeWidth={6} /><circle cx={110} cy={-40} r={46} fill="#1A1A20" stroke={LN} strokeWidth={6} /><P d="M-130 -80 Q-40 -150 80 -110 L140 -60 L-60 -50Z" f="#B82A22" w={6} /></g>}
  {[0, 1].map((i) => <ellipse key={i} cx={480} cy={1350} rx={60 + i * 40} ry={6} fill="#000" opacity={0.15} />)}<Bui n={8} c="#FFE0A0" o={0.3} /><Oi k={0.45} c="#05060C" />{f < 0 && <Khoi x={0} y={0} />}</g>; };

/** PHÒNG TRỌ CÔNG NHÂN: tường xi măng loang, gác xép sắt, giường chiếu, móc áo đồng phục, nồi cơm điện, quạt bàn, lịch ca; chị Lành ngồi bệt (story) */
const CTro: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(), dem = has("dem"); return <g>
  <rect x={-300} y={-300} width={1680} height={1600} fill={dem ? "#3A4048" : "#9AA4A8"} />{[[200, 300, 160], [780, 520, 200]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill={dem ? "#30363E" : "#8A9498"} opacity={0.7} />)}
  {/* gác xép sắt */}<R x={-300} y={300} w={1680} h={40} f="#5A5E68" k={6} />{[100, 500, 900].map((x) => <path key={x} d={`M${x} 340 V1300`} stroke={LN} strokeWidth={10} />)}<path d="M-300 260 L1380 260" stroke="#5A5E68" strokeWidth={8} />{Array.from({ length: 8 }).map((_, i) => <R key={i} x={-260 + i * 200} y={180} w={140} h={80} f={["#C83A2A", "#3A6AC8", "#E8C24A", "#E8E0D0"][i % 4]} k={4} />)}
  {/* cửa sổ song sắt */}<R x={620} y={430} w={300} h={280} f={dem ? "#1A2438" : "#CFE6F2"} k={7} />{[680, 740, 800, 860].map((x) => <path key={x} d={`M${x} 430 V710`} stroke={LN} strokeWidth={6} />)}{!dem && <Quang x={770} y={570} r={300} k={0.5} c="#FFF6D0" />}
  {/* móc treo đồng phục, lịch ca */}<g transform="translate(200 460)"><path d="M0 0 V30" stroke={LN} strokeWidth={6} /><P d="M-80 30 H80 L100 260 H-100Z" f="#3E7AB8" w={6} /><path d="M-30 30 L0 70 L30 30" stroke="#E8F0F8" strokeWidth={5} fill="none" /></g><R x={380} y={460} w={160} h={210} f="#F2EEE4" k={4} /><rect x={380} y={460} width={160} height={40} fill="#2A6AC8" /><Chu x={460} y={490} s={22} c="#FFF" a="middle" b={800}>LỊCH CA</Chu>{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={392 + (i % 4) * 36} y={512 + Math.floor(i / 4) * 48} width={28} height={36} fill={i % 3 === 0 ? "#E8C24A" : "#E8E8EE"} stroke="#8A8A9A" strokeWidth={2} />)}
  {/* sàn gạch men, chiếu, giường */}<rect x={-300} y={1300} width={1680} height={1000} fill={dem ? "#6A6A70" : "#C8C4BC"} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-300 ${1340 + i * i * 26} H1380`} stroke="#9A968E" strokeWidth={4} />)}<path d="M-300 1300 H1380" stroke={LN} strokeWidth={7} />
  <P d="M600 1200 H1300 V1420 H600Z" f="#8A6A4A" w={7} /><P d="M620 1200 H1300 L1290 1160 H640Z" f="#D8C890" w={6} /><R x={680} y={1110} w={160} h={70} f="#E8A8B8" k={5} r={20} />
  <g transform="translate(260 1440)"><P d="M-70 0 V-110 Q0 -140 70 -110 V0Z" f="#F2F0EC" w={6} /><path d="M-70 -60 H70" stroke="#C83A2A" strokeWidth={5} /><circle cx={0} cy={-120} r={14} fill="#5A5E68" /></g>
  <g transform="translate(470 1440)"><circle cx={0} cy={-150} r={80} fill="#D8DCE4" stroke={LN} strokeWidth={6} />{[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={-150} rx={70} ry={14} fill="#9AA4B0" transform={`rotate(${f * 20 + i * 60} 0 -150)`} />)}<path d="M0 -70 V0" stroke={LN} strokeWidth={10} /><ellipse cx={0} cy={0} rx={60} ry={12} fill="#5A5E68" stroke={LN} strokeWidth={4} /></g>
  {/* tờ giấy vay tiền và phiếu trên chiếu */}<g transform="translate(860 1660) rotate(-6)"><R x={-120} y={-80} w={240} h={160} f="#FFFDF4" k={5} /><Chu x={0} y={-40} s={22} c="#3A2A22" a="middle" b={800} w={200}>GIẤY VAY TIỀN</Chu><Chu x={-100} y={0} s={18} c="#3A2A22" b={600} w={200}>Số tiền: 30.000.000đ</Chu><path d="M-100 30 H100 M-100 54 H60" stroke="#8A8A9A" strokeWidth={3} /></g>
  {dem && <Quang x={540} y={200} r={500} k={0.5} c="#E8F0FF" />}<Oi k={dem ? 0.5 : 0.25} /></g>; };

/** BÀN NƯỚC nhà thầy Trác: bàn gỗ, ấm chén, cuốn sổ hai mươi ba tên mở, giấy bán ô tô đang ký; biển hiflex dựng úp vào tường */
const CNuoc: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant); return <g>
  <rect x={-300} y={-300} width={1680} height={1500} fill="#C8A878" /><R x={-300} y={-300} w={1680} h={200} f="#A8885A" k={0} />
  <g transform="translate(300 380)"><BienHiflex x={0} y={0} s={0.9} w={520} up /></g>
  <R x={700} y={200} w={300} h={380} f="#8A5A34" k={7} /><R x={720} y={220} w={260} h={340} f="#EDE0C0" k={4} /><Chu x={850} y={280} s={26} c="#8A2A22" a="middle" b={800}>BẰNG KHEN</Chu><path d="M760 330 H940 M760 370 H920 M760 410 H930" stroke="#8A7A5A" strokeWidth={4} />
  <rect x={-300} y={1200} width={1680} height={1100} fill="#6A4A30" />
  {/* bàn */}<P d="M100 1100 H980 L1060 1460 H20Z" f="#7A4A2A" w={8} /><path d="M60 1300 H1020" stroke="#5A3A1E" strokeWidth={4} />
  <g transform="translate(250 1180)"><P d="M-40 0 Q-60 -50 -30 -80 H30 Q60 -50 40 0Z" f="#E8E4D8" w={5} /><path d="M40 -50 Q80 -60 70 -90" stroke={LN} strokeWidth={5} fill="none" />{[100, 160].map((a) => <g key={a}><P d={`M${a - 22} 10 L${a - 18} -20 H${a + 18} L${a + 22} 10Z`} f="#E8E4D8" w={4} /></g>)}</g>
  {/* sổ mở */}<g transform="translate(520 1300) rotate(-4)"><P d="M-240 -110 H0 V140 H-240Z" f="#FFFDF0" w={5} /><P d="M0 -110 H240 V140 H0Z" f="#FFFDF0" w={5} /><path d="M0 -110 V140" stroke="#8A6A4A" strokeWidth={6} />{Array.from({ length: 8 }).map((_, i) => <g key={i}><Chu x={-226} y={-76 + i * 28} s={16} c="#2A2A3A" b={600}>{i + 1}.</Chu><rect x={-200} y={-88 + i * 28} width={100 + r01(i, 2) * 70} height={6} fill="#5A5A7A" /><Chu x={-50} y={-76 + i * 28} s={15} c="#8A2A22" b={700}>38tr</Chu></g>)}{Array.from({ length: 8 }).map((_, i) => <g key={i}><Chu x={14} y={-76 + i * 28} s={16} c="#2A2A3A" b={600}>{i + 9}.</Chu><rect x={40} y={-88 + i * 28} width={90 + r01(i, 4) * 70} height={6} fill="#5A5A7A" /><Chu x={190} y={-76 + i * 28} s={15} c="#8A2A22" b={700}>38tr</Chu></g>)}<Chu x={120} y={136} s={18} c="#8A2A22" b={800} a="middle">Tổng: 23 người</Chu></g>
  {/* giấy bán ô tô */}{has("giay") && <g transform="translate(860 1420) rotate(8)"><R x={-140} y={-120} w={280} h={230} f="#FFFFFF" k={5} /><Chu x={0} y={-80} s={20} c="#1E2A4A" a="middle" b={800} w={250}>HỢP ĐỒNG MUA BÁN XE</Chu><path d="M-110 -50 H110 M-110 -24 H90 M-110 2 H100 M-110 28 H70" stroke="#9A9AA8" strokeWidth={3} /><Chu x={-110} y={80} s={16} c="#3A3A4A" b={600}>Bên bán: Nguyễn Văn Trác</Chu></g>}
  <Oi k={0.3} c="#1A0E06" /></g>; };

/** CỔNG XÓM TRỌ: dãy phòng trọ mái tôn, cổng sắt xanh, dây phơi đồng phục; Thông dựng xe máy, chị Lành nhận phong bì (story) */
const CXom: React.FC<{ variant?: string }> = () => { const f = useCurrentFrame(); return <g><Troi g="chieu" y={700} />
  <R x={-300} y={500} w={1680} h={700} f="#C8C4B8" k={6} /><P d="M-300 500 L1380 440 V520 L-300 580Z" f="#8A9AA8" w={6} />{Array.from({ length: 6 }).map((_, i) => <g key={i}><R x={-240 + i * 260} y={680} w={150} h={300} f={["#3A6A9A", "#6A8A5A", "#8A5A4A"][i % 3]} k={6} /><R x={-80 + i * 260} y={700} w={80} h={80} f="#DDEFF4" k={5} /></g>)}
  <path d="M-300 620 Q540 680 1380 620" stroke={LN} strokeWidth={3} fill="none" />{[100, 300, 700].map((x, i) => <g key={x} transform={`translate(${x} ${640 + Math.sin(i) * 6}) rotate(${Math.sin(f / 30 + i) * 3})`}><P d="M-40 0 H40 L50 110 H-50Z" f={i === 1 ? "#3E7AB8" : "#E8E0D0"} w={5} /></g>)}
  {/* cổng sắt */}<g transform="translate(540 1200)"><R x={-420} y={-560} w={60} h={560} f="#2E7A6A" k={6} /><R x={360} y={-560} w={60} h={560} f="#2E7A6A" k={6} /><path d="M-360 -520 Q0 -600 360 -520" stroke="#2E7A6A" strokeWidth={22} fill="none" /><Chu x={0} y={-520} s={36} c="#F2EEE4" a="middle" b={800} w={360}>NHÀ TRỌ HẠNH PHÚC</Chu></g>
  <rect x={-300} y={1200} width={1680} height={1100} fill="#9A8E7A" /><path d="M-300 1200 H1380" stroke={LN} strokeWidth={6} />
  {/* xe máy dựng */}<g transform="translate(870 1560)"><circle cx={-130} cy={-50} r={56} fill="#1A1A20" stroke={LN} strokeWidth={7} /><circle cx={130} cy={-50} r={56} fill="#1A1A20" stroke={LN} strokeWidth={7} /><P d="M-160 -100 Q-40 -190 90 -150 L160 -80 L-70 -60Z" f="#2A4A7A" w={7} /><R x={-60} y={-200} w={120} h={30} f="#1A1A20" k={5} r={10} /></g>
  <Bui n={10} /><Oi k={0.2} /></g>; };

/** ĐỀN NHỎ trên Thái Nguyên (dựng): gian thờ gỗ cũ, khăn chàm, đồi chè ngoài cửa; trình đồng (thanh đồng trùm khăn đỏ ngồi trước ban, bà đồng già bên cạnh) */
const CDenNho: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(); return <g><rect x={-300} y={-300} width={1680} height={1400} fill="#5A3A26" />
  <R x={60} y={-100} w={960} h={70} f="#3A2418" k={6} />{[120, 960].map((x) => <R key={x} x={x - 30} y={-100} w={60} h={1200} f="#6A4228" k={6} />)}
  {/* ô cửa nhìn ra đồi chè mùa thu */}<R x={720} y={260} w={220} h={360} f="#B8D8A0" k={7} /><path d="M720 520 Q830 460 940 520 M720 580 Q830 520 940 580" stroke="#4E8A3A" strokeWidth={14} fill="none" /><Quang x={830} y={380} r={200} k={0.5} c="#FFE8A0" />
  {/* ban thờ Cô */}<R x={240} y={300} w={440} h={440} f="#3A2A4A" k={7} /><circle cx={460} cy={470} r={90} fill="#E8C24A" opacity={0.25} /><Chu x={460} y={400} s={30} c="#F2D46A" a="middle" b={800} w={300}>CÔ BẢY</Chu><R x={200} y={740} w={520} h={50} f="#7A4A2A" k={6} /><P d="M210 790 H710 L700 960 Q460 980 220 960Z" f={AO_TIM} w={6} /><path d="M214 820 H706" stroke="#E8C24A" strokeWidth={7} />
  <g transform="translate(460 738)"><P d="M-50 0 H50 L40 -50 H-40Z" f="#F2EEE6" w={5} /><Khoi x={0} y={-60} h={260} o={0.35} /></g>{[260, 660].map((x, i) => <g key={x}><R x={x - 8} y={672} w={16} h={66} f="#F2EAD8" k={4} /><Lua x={x} y={672} i={i} /></g>)}
  <rect x={-300} y={1000} width={1680} height={1300} fill="#7A5232" /><path d="M-300 1000 H1380" stroke={LN} strokeWidth={7} /><P d="M160 1040 H920 L1020 1700 H60Z" f="#C8A86A" w={6} />
  {has("trinh") && <g><Ng who="hd1" x={250} y={1420} size={640} p="sit" seed={6} /><Ng who="hd2" x={730} y={1420} size={640} p="sit" flip seed={7} /><Ng who="nhaiPhu" x={490} y={1480} size={740} p="sit" seed={4} /><Ng who="dongGia" x={290} y={1580} size={720} p="point" flip={false} seed={2} /><Ng who="cv" x={940} y={1760} size={720} p="sit" flip seed={8} /></g>}
  <Bui n={10} c="#FFE8C0" /><Oi k={0.35} c="#1A0A06" />{f < 0 && <DaiToi y={0} h={0} />}</g>; };

export const NGOAI_BG: Record<string, BgTap> = {
  mayQuetSan: { label: "Sân điện thầy Trác nhìn ra cổng: biển hiflex XEM CĂN CÔNG NGHỆ, hàng người từ đường đê xếp vào sân; người đứng y≈1700 size 700–900", outdoor: true, variants: { ngay: "ngày (mặc định)", chieu: "chiều", vang: "ngày xưa vắng khách, biển cũ ĐIỆN THẦY TRÁC" }, render: (v) => <CSan variant={v} /> },
  mayQuetCong: { label: "Cổng điện buổi tối: trụ cổng, biển hiflex, đèn đường vàng, ba bậc gạch", outdoor: true, variants: { lanh: "chị Lành ngồi khóc ở bậc cổng, cầm phiếu", xe: "xe máy chạy qua" }, render: (v) => <CCong variant={v} /> },
  mayQuetTro: { label: "Phòng trọ công nhân: gác xép sắt, đồng phục treo, lịch ca, quạt bàn, giấy vay tiền trên chiếu; người ngồi bệt y≈1700", outdoor: false, variants: { dem: "đêm" }, render: (v) => <CTro variant={v} /> },
  mayQuetNuoc: { label: "Bàn nước nhà thầy Trác: sổ hai mươi ba người nộp lễ, biển hiflex dựng úp vào tường", outdoor: false, variants: { giay: "giấy bán ô tô trên bàn" }, render: (v) => <CNuoc variant={v} /> },
  mayQuetXom: { label: "Cổng xóm trọ chiều: cổng sắt xanh, dây phơi đồng phục, xe máy dựng; người đứng y≈1700", outdoor: true, render: (v) => <CXom variant={v} /> },
  mayQuetDenNho: { label: "Đền nhỏ trên Thái Nguyên (dựng): gian thờ gỗ, khăn tím, đồi chè ngoài cửa", outdoor: false, variants: { trinh: "lễ trình đồng: bà Nhài áo tím trùm khăn đỏ, bà đồng già, hầu dâng, cung văn (vẽ sẵn)" }, render: (v) => <CDenNho variant={v} /> },
};
