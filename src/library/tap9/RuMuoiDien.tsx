import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Choe, Chu, Chun, Dep, H, Khoi, LN, NenCay, Ng, NoiKhe, Oi, P, PHU, Quang, R, r01, Trang, Tuyp, useHas, useUid, Vo, W } from "./RuMuoiChung";

/* ĐIỆN BÀ ĐIỀN: gian nhà ống cuối phố trọ, tường đỏ mận, đèn led chạy. Đàn mở phủ có bốn chóe nước trùm khăn đỏ, xanh, trắng, vàng.
 * Nhìn vào ban (ruMuoiDan), nhìn ra hàng người (ruMuoiHang), góc cửa (ruMuoiGoc), bàn nước ngày thường (ruMuoiBanNuoc). Không vẽ rõ mặt tượng Thánh. */
const Led: React.FC<{ d: [number, number][] }> = ({ d }) => { const f = useCurrentFrame(); return <g>{d.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={["#FF5A4A", "#FFD23A", "#4AE08A", "#5AB8FF"][(i + Math.floor(f / 7)) % 4]} stroke={LN} strokeWidth={3} />)}</g>; };
const duong = (x0: number, y0: number, x1: number, y1: number, n: number): [number, number][] => Array.from({ length: n }).map((_, i) => [x0 + ((x1 - x0) * i) / (n - 1), y0 + ((y1 - y0) * i) / (n - 1)]);
/** tòa tượng phủ áo choàng, mặt khuất sau rèm hạt */
const Toa: React.FC<{ x: number; y: number; c: string; s?: number }> = ({ x, y, c, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={-150} r={190} k={0.7} c="#FFD060" /><P d="M-84 0 Q-96 -110 -40 -160 H40 Q96 -110 84 0Z" f={c} w={7} /><path d="M-60 -30 Q0 -10 60 -30 M-30 -150 L0 -96 L30 -150" stroke="#F2D060" strokeWidth={7} fill="none" /><circle cy={-196} r={42} fill="#C8925A" stroke={LN} strokeWidth={6} /><path d="M-52 -206 Q-50 -266 0 -268 Q50 -266 52 -206 Q0 -236 -52 -206Z" fill={c} stroke={LN} strokeWidth={6} /><path d="M-40 -236 L0 -284 L40 -236" stroke="#F2D060" strokeWidth={8} fill="none" />{[-40, -24, -8, 8, 24, 40].map((a) => <path key={a} d={`M${a} -214 V-164`} stroke="#F6E8B0" strokeWidth={5} strokeDasharray="6 5" />)}</g>;
const Oan: React.FC<{ x: number; y: number; k?: number; s?: number }> = ({ x, y, k = 0, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-52 0 L-40 -16 H40 L52 0Z" f="#D8A034" w={5} />{k % 3 === 0 ? [[-26, -30], [0, -30], [26, -30], [-13, -54], [13, -54], [0, -78]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={15} fill={["#E8483A", "#F08A2A", "#E8483A"][i % 3]} stroke={LN} strokeWidth={4} />) : k % 3 === 1 ? [[-28, -16], [0, -16], [28, -16], [-14, -46], [14, -46], [0, -76]].map(([a, b], i) => <path key={i} d={`M${a - 14} ${b} L${a - 9} ${b - 30} H${a + 9} L${a + 14} ${b}Z`} fill={["#F2A0C0", "#8AD08A", "#F8E27A"][i % 3]} stroke={LN} strokeWidth={4} />) : <g>{[-30, -10, 10, 30].map((a) => <path key={a} d={`M${a - 8} -16 Q${a - 14} -76 ${a + 2} -92 Q${a + 14} -60 ${a + 8} -16Z`} fill="#F2CC3A" stroke={LN} strokeWidth={4} />)}</g>}</g>;
/** ngựa giấy hàng mã. Gốc = giữa đáy, cao ~260 */
const Ngua: React.FC<{ x: number; y: number; c: string; s?: number; lat?: boolean }> = ({ x, y, c, s = 1, lat }) => <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`}><P d="M-92 0 V-120 Q-90 -160 -40 -160 H34 Q50 -230 76 -262 L92 -244 Q140 -220 136 -190 L106 -184 Q96 -150 88 -120 V0 H58 V-84 H-60 V0Z" f={c} w={7} /><path d="M34 -160 Q44 -230 72 -254 M-92 -140 Q-130 -110 -120 -50" stroke="#F6D84A" strokeWidth={12} fill="none" /><P d="M-44 -164 H20 V-112 H-44Z" f="#F6D84A" w={5} /><circle cx={98} cy={-216} r={6} fill={LN} /></g>;
const Tuong: React.FC<{ y: number }> = ({ y }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4E1230" /><stop offset="100%" stopColor="#A62A3A" /></linearGradient></defs><rect x={-120} y={-120} width={W + 240} height={y + 130} fill={`url(#${id})`} />{Array.from({ length: 60 }).map((_, i) => <path key={i} d="M0 -16 L12 0 L0 16 L-12 0Z" transform={`translate(${(i % 10) * 120 + (Math.floor(i / 10) % 2) * 60} ${60 + Math.floor(i / 10) * 180})`} fill="#E8A83A" opacity={0.2} />)}</g>; };
const Chieu: React.FC<{ y: number; c?: string }> = ({ y, c = "#D8B25E" }) => <g><rect x={-120} y={y} width={W + 240} height={H - y + 140} fill="#5A2A2E" /><path d={`M-120 ${y} H1200`} stroke={LN} strokeWidth={8} /><path d={`M70 ${y + 40} H1010 L1130 ${H + 120} H-50Z`} fill={c} stroke={LN} strokeWidth={8} /><path d={`M120 ${y + 74} H960 L1060 ${H + 120} H20Z`} fill="none" stroke="#C0382A" strokeWidth={12} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${100 + i * 73} ${y + 44} L${-10 + i * 91} ${H + 120}`} stroke="#8E6A2A" strokeWidth={4} opacity={0.45} />)}</g>;

/** ĐÀN MỞ PHỦ nhìn vào ban */
const Dan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), gan = has("gan"), lat = has("lat");
  return (
    <g><g transform={gan ? "translate(-240 -330) scale(1.44)" : undefined}><Tuong y={1230} />
      {/* khám ba tòa */}
      <P d="M190 900 V330 Q200 210 330 220 Q540 60 750 220 Q880 210 890 330 V900Z" f="#6E1A16" w={10} /><P d="M240 900 V390 Q540 200 840 390 V900Z" f="#2E0C14" w={8} /><path d="M190 330 Q200 210 330 220 Q540 60 750 220 Q880 210 890 330" stroke="#F2B834" strokeWidth={22} fill="none" /><Led d={[...duong(212, 880, 212, 360, 11), ...duong(868, 360, 868, 880, 11)]} />
      <Toa x={350} y={720} c="#1F9A5E" s={0.92} /><Toa x={730} y={720} c="#F2F0EA" s={0.92} /><Toa x={540} y={700} c="#D8281E" s={1.1} />
      <path d="M240 390 Q300 600 250 860 M840 390 Q780 600 830 860" stroke="#D8281E" strokeWidth={42} fill="none" opacity={0.95} /><R x={390} y={236} w={300} h={86} f="#F2C23A" k={8} r={8} /><Chu x={540} y={298} s={48} b={900} c="#8E1A12" a="middle" w={262}>TỨ PHỦ ĐIỆN</Chu>
      {/* phướn bốn màu, ngựa giấy */}
      {PHU.map((c, i) => { const x = [60, 138, 942, 1020][i], g = Math.sin(f / 24 + i) * 7; return <g key={i}><path d={`M${x - 30} 90 H${x + 30} L${x + 30 + g} 760 L${x + g} 800 L${x - 30 + g} 760Z`} fill={c} stroke={LN} strokeWidth={6} /><path d={`M${x} 130 L${x + g} 730`} stroke={i === 2 ? "#C8A030" : "#F8E08A"} strokeWidth={6} strokeDasharray="26 16" /></g>; })}
      <Ngua x={94} y={1130} c="#D8281E" s={0.96} /><Ngua x={986} y={1130} c="#1F9A5E" s={0.96} lat />
      {/* ban lễ */}
      <P d="M200 760 H880 V850 H200Z" f="#C8382A" w={8} />{[260, 380, 500, 620, 740, 830].map((x, i) => <Oan key={x} x={x} y={764} k={i} s={0.86} />)}<P d="M150 890 H930 V1060 H150Z" f="#A8281E" w={9} /><path d="M160 930 q32 40 64 0 t64 0 t64 0 t64 0 t64 0 t64 0 t64 0 t64 0 t64 0 t64 0 t64 0 t64 0" stroke="#F2C23A" strokeWidth={9} fill="none" />{[210, 330, 450, 640, 760, 880].map((x, i) => <Oan key={x} x={x} y={894} k={i + 1} s={1.02} />)}
      <g transform="translate(540 892)"><P d="M-50 0 Q-66 -60 -56 -74 H56 Q66 -60 50 0Z" f="#3E6EB8" w={7} />{[-22, 0, 22].map((a) => <g key={a}><path d={`M${a * 0.6} -76 L${a} -160`} stroke="#C83A2A" strokeWidth={6} /><circle cx={a} cy={-162} r={6} fill="#FFB84A" /></g>)}<Khoi x={0} y={-170} h={300} o={0.35} /></g>
      {[176, 270, 810, 904].map((x, i) => <NenCay key={x} x={x} y={i % 3 ? 762 : 892} i={i} h={60} />)}
      <Chieu y={1216} c="#DDB968" />
      {/* bàn dài và bốn chóe */}
      <P d="M130 1210 H950 L970 1262 H110Z" f="#B8862E" w={8} /><P d="M110 1262 H970 V1304 H110Z" f="#7A4A1E" w={8} />{PHU.map((c, i) => <Choe key={i} x={240 + i * 200} y={1240} s={0.62} khan={c} lat={lat && i === 1} />)}
      <Quang x={540} y={860} r={900} k={0.55} c="#FFC860" />
      {/* cung văn ngồi bên cạnh chiếu, hầu dâng hai bên */}
      {has("hau") && <g><Ng who="cv" x={950} y={1610} size={560} p="sit" e="happy" flip talk /><Ng who="cv2" x={1040} y={1790} size={600} p="sit" flip seed={4} /><Ng who="hd1" x={150} y={1560} size={520} p="kneel" /><Ng who="hd2" x={800} y={1500} size={480} p="kneel" flip seed={2} /></g>}
      </g>
      {has("sau") && <g>{[70, 260, 450, 640, 830, 1010].map((x, i) => <Trang key={x} k="k1" trum x={x} y={1960 + (i % 2) * 24} size={760} back seed={i * 3} />)}</g>}
      <Oi k={0.36} /></g>
  );
};

/** hàng người ngồi: [ai, x, y, cao] xa trước gần sau */
const HANG: [string, number, number, number][] = [["k6", 130, 1300, 440], ["k5", 330, 1310, 440], ["k8", 540, 1300, 440], ["k7", 750, 1310, 440], ["k3", 950, 1300, 440], ["k4", 110, 1520, 600], ["k1", 330, 1534, 600], ["k2", 552, 1524, 600], ["k6", 770, 1534, 600]];
const XA: [string, number, number, number][] = Array.from({ length: 16 }).map((_, i) => [["k9", "k4", "k2", "k5", "k7", "k1", "ch5", "k8"][(i * 3) % 8], 60 + (i % 8) * 138 + (i > 7 ? 60 : 0), i > 7 ? 1150 : 1080, i > 7 ? 340 : 290] as [string, number, number, number]).sort((a, b) => a[2] - b[2]);
/** ĐÀN NHÌN RA CỬA: hàng người của Thùy, phía sau là người của mười người ấy */
const Hang: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), bo = has("bo") || has("loi"), loi = has("loi");
  return (
    <g><Tuong y={980} /><R x={-20} y={130} w={1120} h={70} f="#8E1A1E" k={8} /><path d="M-20 200 Q70 270 160 200 T340 200 T520 200 T700 200 T880 200 T1100 200" stroke="#F2B834" strokeWidth={20} fill="none" /><Led d={duong(20, 166, 1060, 166, 20)} />
      {/* cửa cuốn mở ra phố đêm */}
      <R x={300} y={330} w={480} h={610} f="#141A34" k={14} /><rect x={307} y={760} width={466} height={176} fill="#2A2C48" />{[[360, 560, 70], [640, 520, 90], [500, 600, 80]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={220} fill="#222848" stroke={LN} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <rect key={k} x={x + 12 + (k % 2) * 30} y={y + 26 + Math.floor(k / 2) * 60} width={18} height={26} fill={r01(i, k + 2) > 0.4 ? "#FFD88A" : "#3A4268"} />)}</g>)}<P d="M288 270 H792 V340 H288Z" f="#8A94A0" w={8} /><path d="M290 292 H790 M290 314 H790" stroke="#5A6470" strokeWidth={5} />
      <R x={60} y={360} w={170} h={300} f="#F8E8C8" k={8} /><Chu x={145} y={430} s={34} b={900} a="middle" w={140} c="#B0281E">NỘI QUY</Chu>{[0, 1, 2, 3].map((i) => <path key={i} d={`M84 ${480 + i * 42} h${i % 2 ? 90 : 120}`} stroke="#8A7A6A" strokeWidth={6} />)}<g transform="translate(930 520)"><circle r={86} fill="#F4F0E4" stroke={LN} strokeWidth={9} /><path d="M0 0 V-56 M0 0 L38 20" stroke={LN} strokeWidth={9} strokeLinecap="round" /></g>
      <Chieu y={960} c="#D6AE5C" />
      {XA.map(([k, x, y, s], i) => <Ng key={i} who={k} x={x} y={y} size={s * 1.25} p="sit" e={bo ? "sad" : "neutral"} seed={i * 2} loc="brightness(.62) saturate(.8)" them={loi && i % 3 === 0 ? { hunch: true } : undefined} flip={i % 2 === 0} />)}
      <rect x={-120} y={900} width={W + 240} height={260} fill="#2A0E1A" opacity={has("tang") ? 0.1 : 0.34} />
      {HANG.map(([k, x, y, s], i) => { const mo = bo && !(loi && !has("xong") && f < 14 + ((i * 5) % 9) * 17), quay = loi && i > 4 && (has("xong") || f > 170 + (i - 5) * 16); return <Trang key={i} k={k} x={x} y={y} size={s * 1.12} trum={!mo} seed={i * 3 + 1} e={bo ? (i % 3 === 1 ? "cry" : "sad") : "neutral"} back={quay && i % 2 === 0} flip={i % 2 === 1} p={quay && i % 2 === 1 ? "bow" : "sit"} />; })}
      {/* người thứ mười, cuối hàng */}
      {!has("khong10") && <g><Trang k="thom" x={985} y={1530} size={672} trum={!has("mat10")} seed={29} e="sad" flip />{!has("mat10") && <Chun x={944} y={1372} a={42} s={0.48} r={-10} />}</g>}
      {has("vo") && [[180, 1640, -18], [400, 1700, 12], [620, 1650, -8], [840, 1706, 24]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) scale(1 .5)`}><Vo x={0} y={0} s={0.62} r={r} /></g>)}
      <Quang x={540} y={1500} r={900} k={0.4} c="#FFC860" /><Oi k={0.4} /></g>
  );
};

/** GÓC CỬA điện: khách ngồi bệt sát tường, dép xếp đống, hai người ngồi cạnh nhau mà quay mặt đi */
const Goc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  return (
    <g><Tuong y={1240} /><rect x={-120} y={900} width={W + 240} height={350} fill="#7A1E2E" /><path d="M-120 900 H1200" stroke="#F2B834" strokeWidth={12} />
      <R x={650} y={250} w={360} h={990} f="#141A34" k={16} /><rect x={660} y={900} width={340} height={332} fill="#30324E" /><g transform="translate(830 560)"><Quang x={0} y={0} r={260} k={0.9} c="#FFD080" /><path d="M0 340 V-20 H-60" stroke="#6A7484" strokeWidth={14} fill="none" /><P d="M-96 -34 H-40 L-28 0 H-108Z" f="#FFE8A8" w={5} /></g><P d="M650 250 H700 L684 1240 H650Z" f="#8A94A0" w={7} />
      <R x={70} y={330} w={250} h={330} f="#3A1420" k={9} /><g transform="translate(195 610)"><P d="M-70 0 Q-60 -90 0 -96 Q60 -90 70 0Z" f="#1F9A5E" w={5} /><circle cy={-130} r={38} fill="#C8925A" stroke={LN} strokeWidth={5} /><P d="M-44 -138 Q-42 -186 0 -186 Q42 -186 44 -138 Q0 -160 -44 -138Z" f="#157A4A" w={5} /></g><Tuyp x={480} y={190} w={240} k={0.5} />
      <g transform="translate(470 1230)">{[0, 1, 2].map((i) => <P key={i} d={`M-70 ${-i * 34} L-60 ${-120 - i * 34} H60 L70 ${-i * 34} M-60 ${-120 - i * 34} L-66 ${-250 - i * 34} H66 L60 ${-120 - i * 34}`} f={i === 2 ? "#C8322A" : "none"} s={LN} w={7} />)}</g>
      <rect x={-120} y={1240} width={W + 240} height={800} fill="#8A6A5A" /><path d="M-120 1240 H1200" stroke={LN} strokeWidth={8} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-120 ${1290 + i * i * 22 + i * 40} H1200`} stroke="#000" strokeOpacity={0.14} strokeWidth={6} />)}
      {[[760, 1290, 10, "#C8322A"], [850, 1310, -20, "#3E8AC0"], [940, 1286, 30, "#4E9A5A"], [820, 1370, 60, "#E8A83A"], [930, 1384, -8, "#8A5AB0"]].map(([x, y, r, c], i) => <Dep key={i} x={x as number} y={y as number} r={r as number} s={0.72} c={c as string} />)}
      {has("cap") && <g><Trang k="k2" x={300} y={1700} size={1040} e="sad" flip /><Trang k="k5" x={760} y={1700} size={1040} e="sad" seed={7} /><g transform="translate(530 1650) scale(1 .5)"><Vo x={-40} y={0} s={0.8} r={-12} /><Vo x={70} y={40} s={0.8} r={20} /></g></g>}
      <Oi k={0.3} /></g>
  );
};

/** BÀN NƯỚC ngày thường trong điện: phản gỗ thấp, ấm chén, ban thờ phía sau mờ */
const BanNuoc: React.FC = () => (
  <g><Tuong y={1220} /><P d="M560 1000 V380 Q800 230 1040 380 V1000Z" f="#6E1A16" w={10} /><P d="M604 1000 V440 Q800 320 996 440 V1000Z" f="#2E0C14" w={7} /><Toa x={700} y={820} c="#1F9A5E" s={0.8} /><Toa x={900} y={820} c="#F2F0EA" s={0.8} /><Toa x={800} y={810} c="#D8281E" s={0.92} /><P d="M560 850 H1040 V1000 H560Z" f="#A8281E" w={8} />{[620, 740, 860, 980].map((x, i) => <Oan key={x} x={x} y={854} k={i} s={0.86} />)}<Led d={[...duong(580, 980, 580, 420, 9), ...duong(1020, 420, 1020, 980, 9)]} />
    <R x={90} y={330} w={330} h={420} f="#F8EED2" k={10} /><rect x={90} y={330} width={330} height={84} fill="#B0281E" stroke={LN} strokeWidth={7} /><Chu x={255} y={390} s={46} b={900} c="#FFE9A0" a="middle">BẢNG LỄ</Chu><Chu x={114} y={480} s={34} b={700}>Trình đồng</Chu><Chu x={396} y={480} s={34} b={900} a="end" c="#B0281E">25 tr</Chu><Chu x={114} y={560} s={34} b={700}>Mở phủ</Chu><Chu x={396} y={560} s={34} b={900} a="end" c="#B0281E">60 tr</Chu><Chu x={114} y={640} s={34} b={700}>Lễ chung</Chu><Chu x={396} y={640} s={34} b={900} a="end" c="#B0281E">12 tr</Chu><path d="M114 690 H396" stroke="#C8A878" strokeWidth={5} />
    <Chieu y={1206} c="#C89A56" /><Oi k={0.24} /></g>
);
/** bàn thấp trước mặt hai người ngồi: khai ở front không được nên vẽ trong nền, người ngồi hai bên */
const NgoiBan: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant); return <g><BanNuoc />{has("dung") ? <g><Ng who="dien" x={280} y={1640} size={980} p="wave" e="happy" talk /><Ng who="thuy" x={800} y={1720} size={1000} p="idle" e="sad" flip seed={3} /></g> : null}<P d="M330 1560 H800 L850 1640 H280Z" f="#B8743A" w={9} /><P d="M280 1640 H850 V1676 H280Z" f="#7E4A22" w={8} /><g transform="translate(500 1600)"><P d="M-54 0 Q-66 -70 0 -76 Q66 -70 54 0Z" f="#F4F6F8" w={6} /><path d="M54 -50 q36 -10 30 -36 M-54 -54 q-40 0 -30 40" stroke={LN} strokeWidth={9} fill="none" /><circle cy={-84} r={11} fill="#3E6EB8" stroke={LN} strokeWidth={4} /></g>{[620, 690].map((x) => <P key={x} d={`M${x - 24} 1590 h48 l-8 30 h-32Z`} f="#F4F6F8" w={5} />)}{has("dung") && <g transform="translate(400 1606) scale(1 .5)"><Vo x={0} y={0} s={0.6} r={-14} /></g>}</g>; };

export const DIEN_BG: Record<string, BgTap> = {
  ruMuoiDan: {
    label: "ĐÀN MỞ PHỦ nhìn vào ban: khám ba tòa viền led, phướn bốn màu, ngựa giấy, bàn dài đặt bốn chóe nước trùm khăn đỏ xanh trắng vàng; chiếu trống phía dưới (người hầu, người ngồi x≈0,3–0,7 y≈1760 size 900)",
    variants: { gan: "máy gần, bốn chóe to ngang tầm mặt", lat: "khăn xanh ở chóe thứ hai đã lật, thấy nước", hau: "có cung văn bên phải, hầu dâng quỳ hai bên", sau: "tiền cảnh hàng lưng người trùm khăn đỏ" },
    render: (v) => <Dan variant={v} />,
  },
  ruMuoiHang: {
    label: "ĐÀN MỞ PHỦ nhìn ra cửa: mười người áo trắng trùm khăn đỏ ngồi hai hàng, sau nữa là khách ngồi trong bóng tối, cửa cuốn mở ra phố đêm (nhân vật tiền cảnh y≈1900 size 900 trở lên)",
    variants: { tang: "sáng thêm tầng người phía sau", bo: "ai cũng đã bỏ khăn, buồn", loi: "từng người bỏ khăn, quay lại xin lỗi người ngồi sau", vo: "vở kẻ dòng rơi trên chiếu", xong: "đã bỏ khăn hết", mat10: "người cuối hàng (Thơm) đã bỏ khăn", khong10: "chỗ cuối hàng để trống (Thơm đặt bằng nhân vật)" },
    render: (v) => <Hang variant={v} />,
  },
  ruMuoiGoc: { label: "GÓC CỬA điện bà Điền: tường đỏ mận, cửa mở ra phố đêm, dép xếp đống, chồng ghế nhựa (ngồi sit y≈1720 size 900, x≈0,2–0,8)", variants: { cap: "hai người áo trắng ngồi cạnh nhau, quay mặt đi hai phía, hai cuốn vở ở giữa" }, render: (v) => <Goc variant={v} /> },
  ruMuoiBanNuoc: { label: "BÀN NƯỚC trong điện ngày thường: bảng giá lễ, ban thờ led, bàn trà thấp (ngồi sit hai bên x≈0,24 / 0,78 y≈1760 size 960)", variants: { dung: "Thùy đứng dậy, bà Điền ngồi vẫy lại (vẽ sẵn)" }, render: (v) => <NgoiBan variant={v} /> },
};
void NoiKhe;
