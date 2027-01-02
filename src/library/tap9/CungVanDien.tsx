import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import type { Expression, Pose } from "../Character";
import { Bui, Chu, Cong, Da, Dan, DayLed, Khoi, KIM, LN, LoaThung, Nen, Ng, Oi, P, Phach, Quang, R, r01, TatDien, Tien, Troi, useHas, vach } from "./CungVanChung";

/* TRONG ĐIỆN đền ven sông Lam: nhìn thẳng ban Ông Mười (cungVanDien), nhìn ngược ra cửa (cungVanCua), cận chiếu cung văn (cungVanChieu), góc ổ điện (cungVanGoc). */
const NGOC = "#1E5E5A", NGOC2 = "#174C49", SON = "#A8281E", SON2 = "#7E1C16", VANG = "#F2B81E", VANG2 = "#D8901A";

/** tường xanh ngọc, ô vuông chìm, cột son */
const Tuong: React.FC<{ y: number }> = ({ y }) => <g><rect x={-300} y={-300} width={1680} height={y + 300} fill={NGOC} />{vach(10).map((_, i) => <rect key={i} x={-260 + i * 160} y={140} width={130} height={y - 300} fill="none" stroke={NGOC2} strokeWidth={8} />)}<R x={-200} y={40} w={1480} h={70} f={SON2} k={10} /><path d="M-200 76 H1300" stroke={KIM} strokeWidth={5} strokeDasharray="30 18" /></g>;
const Cot: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => <g><R x={x - 34} y={y - h} w={68} h={h} f={SON} k={10} /><path d={`M${x - 14} ${y - h + 40} V${y - 40}`} stroke="#C8463A" strokeWidth={9} /><R x={x - 46} y={y - 30} w={92} h={30} f="#5A4A3A" k={7} /></g>;
/** ban thờ Ông Mười: khám vàng, rèm vàng nghệ vén hai bên, ngai phủ áo vàng (không vẽ tượng), hoành phi son vân mây. Gốc = giữa mép bàn thờ */
const BanOngMuoi: React.FC<{ x: number; y: number; s?: number; tat?: boolean }> = ({ x, y, s = 1, tat }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <R x={-300} y={-720} w={600} h={90} f={SON} k={9} /><path d="M-250 -676 q25 -30 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke={KIM} strokeWidth={8} fill="none" />
  <R x={-240} y={-620} w={480} h={500} f="#3A1A14" k={10} /><path d="M-240 -620 Q-160 -520 -200 -120 H-240Z M240 -620 Q160 -520 200 -120 H240Z" fill={VANG} stroke={LN} strokeWidth={8} /><path d="M-240 -620 H240 V-570 Q120 -540 0 -580 Q-120 -540 -240 -570Z" fill={VANG} stroke={LN} strokeWidth={8} /><path d="M-224 -590 V-140 M-206 -580 Q-180 -400 -214 -150 M224 -590 V-140 M206 -580 Q180 -400 214 -150" stroke={VANG2} strokeWidth={6} fill="none" />
  {/* ngai phủ áo vàng */}<P d="M-110 -120 V-360 Q-110 -470 0 -486 Q110 -470 110 -360 V-120Z" f="#B8862E" w={9} /><P d="M-80 -120 Q-96 -300 -40 -390 Q0 -420 40 -390 Q96 -300 80 -120Z" f={VANG} w={8} /><path d="M-50 -170 q25 -30 50 0 t50 0 M0 -380 V-200" stroke={SON} strokeWidth={7} fill="none" /><path d="M-60 -300 q20 -18 40 0 M20 -300 q20 -18 40 0" stroke={VANG2} strokeWidth={6} fill="none" />
  {/* bàn thờ, mâm quả, nến, quạt và bút trên đĩa */}<R x={-340} y={-120} w={680} h={60} f={SON} k={9} /><R x={-300} y={-60} w={600} h={260} f={SON2} k={9} /><path d="M-260 30 q30 -40 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke={KIM} strokeWidth={8} fill="none" />
  <g transform="translate(0 -120)"><ellipse rx={90} ry={20} fill="#D8A040" stroke={LN} strokeWidth={6} />{[[-40, -26, "#FFD04A"], [0, -40, "#F0802A"], [40, -26, "#8AC84A"], [-20, -60, "#FFE27A"], [20, -60, "#E8502A"]].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={24} fill={c as string} stroke={LN} strokeWidth={5} />)}</g>
  <g transform="translate(160 -132)"><ellipse rx={56} ry={12} fill="#E8E0D0" stroke={LN} strokeWidth={5} /><path d="M-40 -8 L30 -30" stroke={LN} strokeWidth={10} strokeLinecap="round" /><path d="M-40 -8 L30 -30" stroke="#E8C048" strokeWidth={5} strokeLinecap="round" /></g>
  {[-250, 250].map((a, i) => <Nen key={a} x={a} y={-120} s={0.9} i={i} q={tat ? 1.4 : 0.8} />)}{!tat && <Khoi x={-120} y={-150} h={380} o={0.3} />}
  <Quang x={0} y={-380} r={420} k={tat ? 0.4 : 0.7} c={tat ? "#FF9A3A" : "#FFE08A"} />{!tat && <circle cx={0} cy={-560} r={8 + Math.sin(f / 6)} fill="#FFF0B0" opacity={0.6} />}</g>; };
/** chiếu hầu đỏ viền vàng nhìn phối cảnh: gốc = giữa mép xa */
const ChieuHau: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string }> = ({ x, y, w = 520, h = 380, c = "#C8322A" }) => <g><P d={`M${x - w / 2} ${y} H${x + w / 2} L${x + w * 0.8} ${y + h} H${x - w * 0.8}Z`} f={c} w={9} /><P d={`M${x - w / 2 + 26} ${y + 16} H${x + w / 2 - 26} L${x + w * 0.8 - 40} ${y + h - 20} H${x - w * 0.8 + 40}Z`} f="none" s={KIM} w={7} />{vach(7).map((_, i) => { const t = (i + 1) / 8 - 0.5; return <path key={i} d={`M${x + t * w} ${y} L${x + t * w * 1.6} ${y + h}`} stroke="#A8261E" strokeWidth={4} />; })}</g>;
/** chiếu cói cung văn */
const ChieuCoi: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => <g><P d={`M${x} ${y} H${x + w} L${x + w + 80} ${y + h} H${x - 80}Z`} f="#E0C27A" w={8} />{vach(9).map((_, i) => <path key={i} d={`M${x - 70 + i * ((w + 140) / 9)} ${y + h - 6} L${x + 10 + i * (w / 9)} ${y + 6}`} stroke="#B8964A" strokeWidth={4} />)}<path d={`M${x - 40} ${y + h * 0.5} H${x + w + 40}`} stroke="#C8281E" strokeWidth={6} /></g>;

/* ---------- ĐIỆN: nhìn thẳng ban ---------- */
type Hang = [string, number, number, number][];
const HANG_SAU: Hang = [["d2", 70, 1600, 470], ["d5", 210, 1590, 460], ["d1", 350, 1600, 470], ["d6", 690, 1600, 470], ["d9", 830, 1590, 460], ["d8", 970, 1600, 470]];
const HANG_TRUOC: Hang = [["d3", -10, 1930, 620], ["d7", 180, 1920, 600], ["d4", 380, 1930, 620], ["d1", 620, 1930, 620], ["d6", 830, 1920, 600], ["d5", 1040, 1930, 620]];
const CDien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), tat = has("tat"), gan = has("gan"), quay = has("quay"), e: Expression = quay ? "surprised" : "neutral", p: Pose = has("voTay") ? "cheer" : "sit", f = useCurrentFrame();
  const giaX = has("trao") ? 720 : 540;
  return <g><g transform={gan ? "translate(540 1150) scale(1.32) translate(-560 -1190)" : undefined}>
    <Tuong y={1080} /><DayLed x0={-60} y0={150} x1={540} y1={170} sag={40} tat={tat} /><DayLed x0={540} y0={170} x1={1140} y1={150} sag={40} tat={tat} />
    <BanOngMuoi x={540} y={880} s={0.92} tat={tat} /><Cot x={60} y={1100} h={1100} /><Cot x={1020} y={1100} h={1100} />
    <rect x={-300} y={1080} width={1680} height={1200} fill="#8A4A32" stroke={LN} strokeWidth={10} />{[40, 110, 220, 380, 600].map((k) => <path key={k} d={`M-300 ${1080 + k} H1380`} stroke="#6A3424" strokeWidth={7} />)}
    <ChieuHau x={540} y={1110} w={500} h={330} /><ChieuCoi x={800} y={1180} w={260} h={250} />
    {/* loa thùng trái, loa thứ hai */}<LoaThung x={150} y={1330} s={0.62} tat={tat} rung={!tat} />{(has("loa2") || has("khieng")) && <LoaThung x={has("khieng") ? 330 : 300} y={has("khieng") ? 1180 : 1300} s={0.5} tat={tat} />}
    {has("khieng") && <g><Ng who="tho1" x={250} y={1420} size={520} p="hold" seed={3} /><Ng who="d8" x={420} y={1420} size={520} p="hold" flip seed={4} /></g>}
    {/* hầu dâng hai bên chiếu */}{(has("gia") || has("phu") || has("trao")) && <g><Ng who="hd1" x={290} y={1430} size={430} p="sit" seed={2} /><Ng who="hd2" x={770} y={1430} size={430} p="sit" flip seed={5} /></g>}
    {/* cung văn: Vĩnh ngồi chiếu cói, đàn ôm; cạnh là người gõ trống con */}{!has("trong") && <g><Ng who="cv2" x={1010} y={1420} size={430} p="sit" flip seed={8} e="neutral" /><Ng who="vinhDan" x={890} y={1450} size={470} p="sit" flip seed={6} e={quay || tat ? "surprised" : "neutral"} talk={has("hat")} /></g>}
    {has("cu") && <Ng who="cuNap" x={760} y={1470} size={520} p="idle" flip seed={9} e="neutral" />}
    {/* giá Ông Mười: bà Thơm áo vàng, quạt, bút */}{(has("gia") || has("phu")) && <Ng who={has("phu") ? "thoPhu" : "tho"} x={giaX} y={1390} size={560} p={has("phu") ? "idle" : "dance"} seed={1} r={has("nghieng") ? -6 : 0} them={has("phu") ? { headwear: "phuDien", hatColor: "#C8281E" } : undefined} />}
    {has("trao") && <g><Ng who="thoTien" x={700} y={1430} size={560} p="hold" flip seed={1} /><Ng who="cu" x={930} y={1460} size={540} p="hold" flip seed={9} /></g>}
    {has("nghieng") && <g opacity={0.8}><path d="M420 1010 q-30 -30 -10 -60 M380 1030 q-50 -40 -20 -90" stroke="#FFE8A0" strokeWidth={6} fill="none" strokeLinecap="round" /></g>}
    {has("mamTien") && <g transform="translate(420 1330)"><ellipse rx={80} ry={20} fill="#D8A040" stroke={LN} strokeWidth={6} /><Tien x={0} y={-20} s={0.4} r={-6} /></g>}
    {/* khách dưới chiếu */}{!has("vang") && <g>{HANG_SAU.map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y} size={s} p={p} e={e} back={!quay} seed={i * 5} flip={x > 540} />)}{HANG_TRUOC.map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y} size={s} p={p} e={e} back={!quay} seed={i * 7 + 2} flip={x > 540} />)}</g>}
    {has("live") && <g transform="translate(880 1700)"><path d="M0 0 L-60 220 M0 0 L60 220 M0 0 V230" stroke={LN} strokeWidth={9} /><R x={-44} y={-120} w={88} h={150} f="#1A1A22" k={7} r={10} /><rect x={-36} y={-110} width={72} height={130} rx={6} fill={tat ? "#06060A" : "#3A4A8A"} />{!tat && <circle cx={22} cy={-96} r={8} fill="#FF3A3A" />}</g>}
  </g>{tat && <g><TatDien k={0.66} /><Quang x={310} y={780} r={300} k={1} c="#FF9A3A" /><Quang x={770} y={780} r={300} k={1} c="#FF9A3A" /><Quang x={540} y={1300} r={520} k={0.45} c="#FFB060" /></g>}
    {!tat && <Bui n={14} c="#FFE8C0" />}<Oi k={tat ? 0.55 : 0.32} c="#04101A" />{has("chop") && <rect x={-300} y={-300} width={1680} height={2600} fill="#DDE8FF" opacity={Math.max(0, 0.7 - f / 8)} />}</g>;
};

/* ---------- CỬA ĐIỆN: nhìn ngược ra sân, cổng, gốc đa ---------- */
const NGOI: Hang = [["d1", 120, 1500, 470], ["d6", 280, 1490, 460], ["d9", 800, 1490, 460], ["d2", 960, 1500, 470], ["d5", 20, 1720, 560], ["d8", 220, 1720, 560], ["d3", 860, 1720, 560], ["d7", 1060, 1720, 560], ["d4", 400, 1560, 470], ["d6", 680, 1560, 470]];
const CCua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), tat = has("tat"), gan = has("gan"), quay = has("quay"), f = useCurrentFrame();
  return <g><g transform={gan ? "translate(540 1100) scale(1.3) translate(-540 -1100)" : undefined}>
    {/* ngoài cửa: sân đêm, đèn lồng, cổng, gốc đa */}<Troi g="dem" y={900} /><Quang x={540} y={700} r={500} k={0.5} c="#9AC8D0" /><Da x={820} y={980} s={0.5} g="dem" /><Cong x={460} y={990} s={0.44} g="dem" /><rect x={-300} y={980} width={1680} height={200} fill="#2A3A3A" />{!tat && vach(5).map((_, i) => <g key={i}><path d={`M${330 + i * 100} 520 v30`} stroke={LN} strokeWidth={3} /><ellipse cx={330 + i * 100} cy={570} rx={20} ry={26} fill="#E8402A" stroke={LN} strokeWidth={4} /><Quang x={330 + i * 100} y={570} r={60} k={0.8} c="#FF6A3A" /></g>)}
    {quay && <g>{/* ông Cử nhỏ dưới gốc đa, ánh đèn bão */}<Quang x={700} y={930} r={200} k={1.3} c="#FFC060" /><Ng who="cuNap" x={700} y={990} size={170} p="sit" seed={4} /></g>}
    {/* tường quanh cửa */}<path d="M-300 -300 H1380 V1180 H780 V380 H300 V1180 H-300Z" fill={NGOC} stroke={LN} strokeWidth={12} />{vach(4).map((_, i) => <rect key={i} x={i < 2 ? -40 + i * 150 : 820 + (i - 2) * 150} y={200} width={120} height={840} fill="none" stroke={NGOC2} strokeWidth={8} />)}<R x={260} y={330} w={560} h={60} f={SON2} k={9} /><Cot x={270} y={1190} h={880} /><Cot x={810} y={1190} h={880} /><DayLed x0={-80} y0={130} x1={1160} y1={130} sag={70} tat={tat} n={20} />
    
    <rect x={-300} y={1180} width={1680} height={1100} fill="#8A4A32" stroke={LN} strokeWidth={10} />{[40, 110, 220, 380].map((k) => <path key={k} d={`M-300 ${1180 + k} H1380`} stroke="#6A3424" strokeWidth={7} />)}<LoaThung x={960} y={1300} s={0.5} tat={tat} />
    {!has("vang") && NGOI.map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y} size={s} p="sit" e={quay ? "surprised" : "neutral"} back={quay} seed={i * 3} flip={x > 540} />)}
    {tat && quay && [[150, 1260], [880, 1280], [420, 1330]].map(([x, y], i) => <g key={i}><Quang x={x} y={y} r={120} k={0.9} c="#E8F0FF" /><R x={x - 12} y={y - 22} w={24} h={44} f="#20202A" k={4} r={4} /></g>)}
  </g>{tat && <g><TatDien k={0.6} /><Nen x={60} y={1900} s={1.2} i={1} q={1.5} /><Nen x={1020} y={1900} s={1.2} i={4} q={1.5} /><Quang x={540} y={760} r={340} k={0.5} c="#C8E0FF" /></g>}{has("cuVao") && <g transform={gan ? "translate(540 1100) scale(1.3) translate(-540 -1100)" : undefined}><Quang x={540} y={950} r={380} k={0.8} c="#FFE0B0" />{[[200, 1300], [880, 1320], [380, 1380], [700, 1380]].map(([x, y], i) => <Quang key={i} x={x} y={y} r={110} k={0.8} c="#E8F0FF" />)}<Ng who="cuNap" x={540} y={1250} size={640} p="hold" e="sad" seed={4} talk /></g>}<Oi k={0.5} c="#04101A" /></g>;
};

/* ---------- CHIẾU CUNG VĂN: cận nhìn chéo ---------- */
const CChieu: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), tat = has("tat"), gan = has("gan"), f = useCurrentFrame();
  return <g><g transform={gan ? "translate(540 1150) scale(1.25) translate(-500 -1200)" : undefined}>
    <Tuong y={1150} /><DayLed x0={-80} y0={210} x1={1160} y1={170} sag={60} tat={tat} n={18} />
    {/* mép ban thờ, rèm vàng bên trái */}<g><R x={-200} y={260} w={420} h={700} f="#3A1A14" k={10} /><path d="M-200 260 Q60 380 140 960 H220 V260Z" fill={VANG} stroke={LN} strokeWidth={9} /><path d="M80 300 Q130 600 170 950" stroke={VANG2} strokeWidth={8} fill="none" /><R x={-200} y={960} w={480} h={60} f={SON} k={9} /><R x={-200} y={1020} w={440} h={160} f={SON2} k={9} /><Nen x={170} y={960} s={1} i={2} q={tat ? 1.4 : 0.8} /></g>
    <Cot x={1000} y={1180} h={1000} />
    <rect x={-300} y={1150} width={1680} height={1100} fill="#8A4A32" stroke={LN} strokeWidth={10} /><ChieuCoi x={260} y={1240} w={560} h={420} />
    {/* loa thùng ngay sau lưng Vĩnh, USB cắm hông quay ra ngoài */}<LoaThung x={830} y={1460} s={0.92} tat={tat} usb={!has("rut")} lat rung={!tat && !has("im")} />
    {/* trống con, phách */}<g transform="translate(700 1600)"><ellipse rx={70} ry={20} fill="#F0D8A8" stroke={LN} strokeWidth={6} /><path d="M-70 0 V50 Q0 70 70 50 V0" fill={SON} stroke={LN} strokeWidth={6} /></g><Phach x={350} y={1640} s={0.7} r={-8} />
    {!has("trong") && <Ng who="vinhDan" x={470} y={1560} size={860} p="sit" seed={6} e={tat ? "surprised" : has("buon") ? "sad" : "neutral"} talk={has("hat")} />}
    {has("tien") && <g><Tien x={520} y={1390} s={0.5} r={-20} /><g transform="translate(-120 1180) rotate(28)"><path d="M0 -60 L420 -30 V60 L0 80Z" fill={VANG} stroke={LN} strokeWidth={10} /><path d="M380 -30 V60" stroke="#C8281E" strokeWidth={14} /><ellipse cx={470} cy={14} rx={56} ry={40} fill="#DDA87E" stroke={LN} strokeWidth={9} /></g></g>}
    {has("cu") && <Ng who="cuNap" x={120} y={1620} size={820} p="hold" seed={9} />}
  </g>{tat && <g><TatDien k={0.62} /><Quang x={170} y={800} r={420} k={1.2} c="#FF9A3A" /></g>}{!tat && <Bui n={12} />}<Oi k={tat ? 0.55 : 0.32} c="#04101A" /></g>;
};

/* ---------- GÓC ĐIỆN: ổ điện cắm chung ---------- */
const CGoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), tat = has("tat"), f = useCurrentFrame();
  return <g><Tuong y={1150} /><DayLed x0={-80} y0={200} x1={1160} y1={230} sag={50} tat={tat} n={18} /><Cot x={160} y={1180} h={1000} />
    {/* bảng điện cầu dao trên tường */}<g transform="translate(380 520)"><R x={-90} y={-130} w={180} h={260} f="#E8E4D8" k={8} r={6} /><R x={-50} y={-90} w={100} h={70} f="#2A2A34" k={5} /><path d="M-30 -60 v20 M0 -60 v20 M30 -60 v20" stroke={tat ? "#888" : "#F0F0F0"} strokeWidth={10} />{!tat && <circle cx={60} cy={-100} r={8} fill="#4AF06A" />}<Chu x={0} y={60} s={30} b={800} a="middle" c="#C8281E">CẦU DAO</Chu></g>
    <rect x={-300} y={1150} width={1680} height={1100} fill="#8A4A32" stroke={LN} strokeWidth={10} />
    {/* dàn đèn led trên chân, máy livestream */}<g transform="translate(860 1300)"><path d="M0 0 L-80 240 M0 0 L80 240 M0 0 V250" stroke={LN} strokeWidth={10} /><path d="M0 0 V-560" stroke={LN} strokeWidth={12} /><R x={-150} y={-720} w={300} h={170} f="#1A1A22" k={8} r={6} />{vach(12).map((_, i) => <circle key={i} cx={-120 + (i % 6) * 48} cy={-670 + Math.floor(i / 6) * 70} r={18} fill={tat ? "#2A2A34" : i % 2 ? "#FF5EC8" : "#7A6CFF"} />)}{!tat && <Quang x={0} y={-640} r={300} k={0.9} c="#FF8AE0" />}</g>
    <g transform="translate(640 1400)"><path d="M0 0 L-50 200 M0 0 L50 200 M0 0 V210" stroke={LN} strokeWidth={8} /><circle cy={-160} r={70} fill="none" stroke={tat ? "#3A3A3A" : "#FFF8E8"} strokeWidth={16} /><R x={-30} y={-210} w={60} h={100} f="#1A1A22" k={6} r={8} />{!tat && <circle cx={14} cy={-196} r={6} fill="#FF3A3A" />}<path d="M0 -90 V0" stroke={LN} strokeWidth={8} /></g>
    <LoaThung x={250} y={1450} s={0.62} tat={tat} /><LoaThung x={420} y={1420} s={0.52} tat={tat} />
    {/* ổ điện nối dài cắm kín, dây rối */}<g transform="translate(560 1640)"><R x={-150} y={-30} w={300} h={60} f="#F4F2EA" k={7} r={10} />{vach(6).map((_, i) => <g key={i}><R x={-130 + i * 44} y={-44} w={32} h={34} f="#2A2A2A" k={4} r={4} /><path d={`M${-114 + i * 44} -44 Q${-160 + i * 80} ${-180 - (i % 3) * 40} ${-300 + i * 140} -${260 + (i % 2) * 90}`} stroke={LN} strokeWidth={6} fill="none" /></g>)}{!tat && <circle cx={130} cy={0} r={8} fill="#FF4A3A" />}<path d="M150 0 Q300 30 400 -60" stroke={LN} strokeWidth={7} fill="none" /></g>
    {tat && <g><TatDien k={0.66} /><Quang x={540} y={900} r={300} k={0.6} c="#FF9A3A" /></g>}<Oi k={0.38} c="#04101A" /></g>;
};

export const DIEN_BG: Record<string, BgTap> = {
  cungVanDien: { label: "Điện đền ven sông Lam nhìn thẳng ban Ông Mười (rèm vàng, tường xanh ngọc), chiếu hầu đỏ giữa, cung văn Vĩnh ngồi chiếu cói bên phải, loa thùng bên trái, khách ngồi quay lưng; người đứng giữa y≈1720", variants: { tat: "mất điện, chỉ còn nến", gia: "giá Ông Mười (bà Thơm áo vàng, quạt, bút) múa giữa chiếu, hầu dâng hai bên", phu: "giá phủ khăn đỏ (thăng)", nghieng: "(với gia) giá nghiêng đầu ra phía cổng", trao: "giá đưa tiền thưởng cho ông Cử đứng mé chiếu", cu: "ông Cử đứng mé chiếu cung văn", loa2: "thêm loa thùng thứ hai", khieng: "hai người khiêng loa thứ hai", voTay: "khách giơ tay vỗ theo nhịp", quay: "khách quay mặt lại (ra phía cổng), sửng sốt", hat: "Vĩnh nhép miệng", trong: "không vẽ cung văn", mamTien: "tiền thưởng đặt trên mâm", live: "máy livestream trên chân", vang: "không khách", chop: "chớp sáng trắng đầu cảnh", gan: "gần" }, render: (v) => <CDien variant={v} /> },
  cungVanCua: { label: "Trong điện nhìn ngược ra cửa: sân đêm, đèn lồng, cổng tam quan, gốc đa; khách ngồi quay mặt vào; người ngồi gần sit y≈2080", variants: { tat: "mất điện, nến hai góc", quay: "khách quay lưng nhìn ra cổng (thấy ông Cử nhỏ dưới gốc đa)", cuVao: "ông Cử cầm nắp ấm bước vào cửa, vừa đi vừa hát", vang: "không khách", gan: "gần" }, render: (v) => <CCua variant={v} /> },
  cungVanChieu: { label: "Cận chiếu cung văn nhìn chéo: Vĩnh áo the ôm đàn nguyệt, loa thùng sát sau lưng có USB dán MỘT MÙA, trống con, phách, mép ban rèm vàng trái; người đứng trái x≈0.15 y≈1720", variants: { tat: "mất điện, nến", hat: "Vĩnh nhép miệng", buon: "Vĩnh mặt buồn", tien: "tay áo vàng của giá đặt tiền thưởng lên mặt đàn", cu: "ông Cử đứng mé chiếu bên trái", trong: "không vẽ Vĩnh", rut: "USB đã rút khỏi loa", im: "loa không rung", gan: "gần" }, render: (v) => <CChieu variant={v} /> },
  cungVanGoc: { label: "Góc điện: bảng cầu dao, dàn đèn led trên chân, máy livestream, hai loa thùng, ổ điện nối dài cắm kín; người đứng y≈1720", variants: { tat: "mất điện" }, render: (v) => <CGoc variant={v} /> },
};
