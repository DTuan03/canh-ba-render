import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, Chu, clamp, CON21, Day, DenLong, DoiChe, Gia, H, Khoi, LN, Nen, Ng, P, Quang, R, r01, TIM, TIM2, useHas, useUid, VANG, W } from "./ChuocBatChung";

/* ĐIỆN THẦY VƯỢNG (giá gỗ sáu mươi ba bát hương bên phải ban thờ), nhìn ra chiếu khách, và ĐIỆN CŨ hồi tưởng.
 * Lề lối: hầu dâng ngồi hai bên thanh đồng, cung văn ngồi bên cạnh chiếu. Khám buông rèm kín. */
const Bup: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-70 -20 H70 L52 14 H-52Z" f="#F2EEE4" w={6} />{[[-40, -30], [-14, -44], [14, -40], [40, -28], [0, -22]].map(([a, b], i) => <path key={i} d={`M${a} ${b + 14} l-14 -24 M${a} ${b + 14} l12 -28 M${a} ${b + 14} v-34`} stroke={i % 2 ? "#7CC04A" : "#4E9A3E"} strokeWidth={8} strokeLinecap="round" />)}</g>;
const Hoa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-26 0 Q-40 -50 -16 -70 H16 Q40 -50 26 0Z" f="#E8E0F0" w={6} />{[[-40, -120], [0, -150], [40, -118], [-18, -100], [22, -98]].map(([a, b], i) => <g key={i}><path d={`M${a * 0.3} -68 L${a} ${b}`} stroke="#4E8A4E" strokeWidth={5} /><circle cx={a} cy={b} r={22} fill={i % 2 ? "#F0B8E0" : "#A86AD0"} stroke={LN} strokeWidth={5} /><circle cx={a} cy={b} r={7} fill="#FFE08A" /></g>)}</g>;
/** ban thờ khám buông rèm tím; gốc = giữa chân, rộng 460, cao ~900 */
const Ban: React.FC<{ x: number; y: number; s?: number; cu?: boolean }> = ({ x, y, s = 1, cu }) => { const f = useCurrentFrame(), l = Math.sin(f / 30) * 5, a = cu ? "#A8483A" : TIM, b = cu ? "#7A2A20" : TIM2; return (
  <g transform={`translate(${x} ${y}) scale(${s})`}><R x={-190} y={-880} w={380} h={420} f="#6E2A20" k={9} /><R x={-156} y={-820} w={312} h={360} f="#2A1834" k={6} /><P d="M-226 -870 Q-110 -950 0 -960 Q110 -950 226 -870 L206 -846 H-206Z" f="#C8902E" w={8} /><P d="M-60 -900 q30 -34 60 0 q30 -34 60 0" s="#FFE9A0" w={8} />
    {[-1, 1].map((k) => <g key={k}><P d={`M${k * 158} -820 H0 Q${k * 12} -640 ${k * 5 + l} -464 H${k * 158}Z`} f={a} w={7} />{[36, 74, 112].map((v) => <path key={v} d={`M${k * v} -814 Q${k * (v - 8)} -650 ${k * v + l * 0.6} -470`} stroke={b} strokeWidth={7} fill="none" />)}</g>)}<P d="M-160 -822 H160 V-782 q-27 30 -53 0 t-53 0 t-54 0 t-53 0 t-53 0 t-54 0Z" f={VANG} w={6} />
    <R x={-250} y={-470} w={500} h={44} f="#A8623A" k={7} /><R x={-234} y={-430} w={468} h={150} f={a} k={7} /><path d={`M-230 -350 ${Array.from({ length: 7 }).map(() => "q16 -30 33 0 t33 0").join(" ")}`} stroke={VANG} strokeWidth={7} fill="none" />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-226 + i * 30} -284 v24`} stroke={VANG} strokeWidth={6} />)}
    <R x={-280} y={-266} w={560} h={44} f="#A8623A" k={7} /><R x={-262} y={-224} w={524} h={224} f={b} k={7} /><path d="M-60 -110 q30 -40 60 0 q30 -40 60 0 q-30 40 -60 0 q-30 40 -60 0Z M-200 -110 q24 -30 48 0 M150 -110 q24 -30 48 0" stroke={VANG} strokeWidth={8} fill="none" />
    <Hoa x={-190} y={-472} s={0.8} /><Hoa x={190} y={-472} s={0.8} /><g transform="translate(0 -472)"><P d="M-52 -66 Q-50 0 -24 0 H24 Q50 0 52 -66Z" f="#F2F0E8" w={6} />{[-16, 0, 16].map((k) => <g key={k}><path d={`M${k} -68 L${k * 1.3} -160`} stroke="#B8863E" strokeWidth={5} /><circle cx={k * 1.3} cy={-162} r={5} fill="#FF5A2A" /></g>)}</g><Khoi x={0} y={-640} h={260} o={0.3} /><Nen x={-104} y={-472} h={58} q={140} /><Nen x={104} y={-472} h={58} q={140} />
    <Bup x={-150} y={-280} /><Bup x={150} y={-280} /><Nen x={-250} y={-268} h={70} q={150} /><Nen x={250} y={-268} h={70} q={150} /><Bup x={0} y={-280} s={0.8} /></g>
); };
const Chieu: React.FC<{ x0?: number; x1?: number; y0?: number; X0?: number; X1?: number; y1?: number }> = ({ x0 = 60, x1 = 640, y0 = 1270, X0 = -120, X1 = 820, y1 = 2040 }) => <g><P d={`M${x0} ${y0} H${x1} L${X1} ${y1} H${X0}Z`} f="#E4C47A" w={9} />{Array.from({ length: 12 }).map((_, i) => { const t = (i + 0.5) / 12; return <path key={i} d={`M${x0 + (x1 - x0) * t} ${y0 + 8} L${X0 + (X1 - X0) * t} ${y1}`} stroke={i % 3 === 1 ? TIM : "#C49C4A"} strokeWidth={i % 3 === 1 ? 9 : 5} opacity={0.8} />; })}</g>;
const San: React.FC<{ y: number; dem?: boolean }> = ({ y, dem }) => <g><rect x={-320} y={y} width={1740} height={1200} fill={dem ? "#5A3A44" : "#A8683E"} stroke={LN} strokeWidth={8} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${540 + (i - 6) * 140} ${y + 4} L${540 + (i - 6) * 250} 2300`} stroke={LN} strokeOpacity={0.25} strokeWidth={5} />)}{[70, 180, 330, 520].map((v) => <path key={v} d={`M-320 ${y + v} H1420`} stroke={LN} strokeOpacity={0.22} strokeWidth={5} />)}</g>;

const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid(), dem = has("hau") || has("dem");
  const rem = has("keo") ? interpolate(f, [8, 58], [1, 0.06], clamp) : has("rem") ? 1 : has("mo") ? 0.06 : 0;
  const k = has("gan") ? "translate(-592 -440) scale(1.4)" : has("banGan") ? "translate(128 -440) scale(1.4)" : undefined, ngac = has("ngac");
  return (
    <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dem ? "#2A1A44" : "#9CC0A8"} /><stop offset="100%" stopColor={dem ? "#6A4068" : "#7EA48E"} /></linearGradient></defs>
      <g transform={k}><rect x={-320} y={-200} width={1740} height={1500} fill={`url(#${id})`} /><rect x={-320} y={900} width={1740} height={360} fill={dem ? "#40284A" : "#5E8674"} /><path d="M-320 900 H1420" stroke={LN} strokeOpacity={0.5} strokeWidth={7} />
        <R x={-320} y={-200} w={1740} h={340} f={dem ? "#4A2A2A" : "#7A4A2E"} k={8} />{[-60, 160, 380, 600, 820, 1040].map((x) => <R key={x} x={x - 16} y={60} w={32} h={110} f={dem ? "#2E1A20" : "#5A341F"} k={5} />)}
        <Ban x={290} y={1240} s={0.92} /><Gia x={806} y={1244} s={0.72} rem={rem} con={has("it") ? CON21 : undefined} to={!has("khongTo")} chi={!has("it")} toi={dem && rem > 0} trong={has("rong")} />
        {dem && <g><Quang x={290} y={760} r={620} k={0.8} c="#FFB860" /><Quang x={806} y={820} r={560} k={has("rem") ? 0.35 : 0.7} c="#FFB060" /></g>}
        <San y={1240} dem={dem} />{has("hau") ? <Chieu /> : <P d="M110 1300 H470 L540 1460 H40Z" f="#C8485A" w={8} />}
        {has("hau") && [40, 540, 1050].map((x) => <DenLong key={x} x={x} y={160} s={0.86} c="#A45CD8" />)}
        {has("hau") && !has("vang") && <g><Ng who="hd1" x={84} y={1500} size={500} p="sit" seed={3} e={ngac ? "surprised" : "neutral"} /><Ng who="hd2" x={600} y={1490} size={490} p="sit" flip seed={7} e={ngac ? "surprised" : "neutral"} /><Ng who="cv2" x={820} y={1520} size={500} p="sit" flip seed={5} e={ngac ? "surprised" : "neutral"} /><Ng who="cv" x={970} y={1640} size={560} p="sit" flip talk={!ngac} seed={2} e={ngac ? "surprised" : "neutral"} /></g>}
        {has("bong") && <g><defs><linearGradient id={`${id}b`} x1="1" x2="0"><stop offset="0%" stopColor="#120A1C" stopOpacity={0.85} /><stop offset="100%" stopColor="#120A1C" stopOpacity={0.3} /></linearGradient></defs><rect x={-320} y={-200} width={1740} height={2300} fill="#1A1030" opacity={0.4} /><P d={`M560 1250 H1050 L${640 - interpolate(f, [0, 120], [0, 160], clamp)} 2300 H-320 V1660Z`} f={`url(#${id}b)`} s="none" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${600 + i * 110} 1256 L${-200 + i * 200} 2300`} stroke="#0E0818" strokeWidth={26} opacity={0.5} />)}<path d="M480 1420 H1010 M330 1600 H900 M160 1820 H800" stroke="#0E0818" strokeWidth={34} opacity={0.45} /></g>}
      </g>
      {has("xum") && <g><Ng who="k2" x={150} y={1640} size={760} back seed={1} /><Ng who="k1" x={420} y={1600} size={720} back seed={4} /><Ng who="k4" x={690} y={1610} size={730} back seed={2} /><Ng who="k6" x={950} y={1640} size={760} back seed={6} />{[[250, 1230, 0.32, 12, 1, "?"], [560, 1200, 0.3, -10, 6, "?"], [840, 1240, 0.32, 8, 9, "?"]].map(([x, y, s, r, i], n) => <g key={n}><Day x={x as number} y={(y as number) + Math.sin(f / 11 + n) * 8} s={s as number} r={r as number} i={i as number} ten={["Phùng Văn Đáng", "Lý Thị Vui", "Tô Văn Hách"][n]} nhoe={0.5} /><Quang x={(x as number) + 90} y={y as number} r={180} k={0.9} /></g>)}</g>}
      {has("bui") && <Bui n={24} />}
    </g>
  );
};

/** NHÌN RA CHIẾU KHÁCH đêm tiệc, cửa mở ra sân có đèn lồng tím. dung = đứng cả lên */
const Khach: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dung = has("dung"), lo = has("lo");
  const h: [string, number, number, number][] = [["k5", 80, 1070, 340], ["k7", 230, 1060, 340], ["k1", 385, 1070, 340], ["k8", 540, 1060, 340], ["k2", 690, 1070, 340], ["k6", 845, 1060, 340], ["k4", 1000, 1070, 340], ["k3", 30, 1240, 450], ["k6", 215, 1250, 450], ["k2", 400, 1240, 450], ["k5", 590, 1250, 450], ["k8", 780, 1240, 450], ["k1", 970, 1250, 450], ["k4", 110, 1450, 580], ["k3", 340, 1460, 580], ["k7", 570, 1450, 580], ["k6", 800, 1460, 580], ["k2", 1020, 1450, 580]];
  return (
    <g><rect x={-200} y={-200} width={1480} height={1200} fill="#4A2E5E" /><rect x={-200} y={760} width={1480} height={260} fill="#362046" /><R x={-200} y={-200} w={1480} h={330} f="#4A2A2A" k={8} />
      <svg x={300} y={330} width={480} height={560} viewBox="0 200 1080 1260" preserveAspectRatio="none"><DoiChe g="dem" y={760} n={7} /></svg><R x={300} y={330} w={480} h={560} k={18} s="#7A4A2E" /><P d="M286 316 L150 290 V900 L286 890Z M794 316 L930 290 V900 L794 890Z" f="#8A5434" w={8} />{[[180, 400], [180, 640], [900, 400], [900, 640]].map(([x, y], i) => <R key={i} x={x - 0} y={y} w={76} h={170} f="none" s="#5A3220" k={7} />).slice(0, 2)}
      <San y={890} dem />{[130, 400, 680, 950].map((x) => <DenLong key={x} x={x} y={130} s={0.9} c="#A45CD8" />)}<Quang x={540} y={900} r={900} k={0.6} c="#FFB860" />
      {h.map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y + (dung ? 90 : 0)} size={s * (dung ? 1.04 : 1)} p={dung ? (i % 5 === 1 ? "point" : "idle") : i % 3 ? "sit" : "kneel"} e={dung ? (i % 3 ? "surprised" : "angry") : lo ? (i % 3 ? "sad" : "surprised") : i % 4 === 2 ? "happy" : "neutral"} flip={i % 2 === 0} seed={i * 3} loc={y < 1200 ? "brightness(.8)" : undefined} />)}
      <Chieu x0={120} x1={960} y0={1510} X0={-60} X1={1140} y1={2060} /></g>
  );
};

/** ĐIỆN CŨ gần ba mươi năm trước: đồng thầy béo ngồi ghế, bát to men xanh trên án */
const Xua: React.FC = () => (
  <g><rect x={-200} y={-200} width={1480} height={1500} fill="#C8A878" /><rect x={-200} y={880} width={1480} height={400} fill="#A07E56" /><R x={-200} y={-200} w={1480} h={330} f="#6E4A30" k={8} />{[80, 330, 580, 830, 1080].map((x) => <R key={x} x={x - 16} y={60} w={32} h={110} f="#4E321F" k={5} />)}
    <Ban x={420} y={1240} s={0.98} cu /><R x={800} y={330} w={210} h={280} f="#F2E2BC" k={9} /><Chu x={905} y={400} s={40} b={900} a="middle" c="#A82A20">1998</Chu>{[0, 1, 2, 3].map((i) => <path key={i} d={`M826 ${440 + i * 38} h158`} stroke="#A08A68" strokeWidth={6} strokeDasharray="18 12" />)}<San y={1240} />
    <Quang x={420} y={800} r={700} k={0.5} /><P d="M640 1520 V1010 Q800 930 960 1010 V1520Z" f="#7A3A24" w={9} /><P d="M668 1490 V1040 Q800 970 932 1040 V1490Z" f="#A8483A" w={6} /><Ng who="dongCu" x={800} y={1560} size={860} p="point" flip e="neutral" /><P d="M620 1420 H700 V1580 H620Z M900 1420 H980 V1580 H900Z" f="#7A3A24" w={8} />
    <Bui n={18} /></g>
);

export const DIEN_BG: Record<string, BgTap> = {
  chuocBatDien: { label: "Điện thầy Vượng: ban thờ rèm tím bên trái, GIÁ GỖ năm tầng sáu mươi ba bát hương bên phải (đứng x≈0.3 y≈1720 size 880; quỳ trên thảm x≈0.25) · hau: đêm tiệc, đèn lồng tím, hầu dâng, cung văn (thanh đồng x≈0.32 y≈1700 size 800)", variants: { hau: "đêm hầu", rem: "rèm đỏ kéo kín giá", keo: "rèm mở dần", mo: "rèm đã mở", gan: "cận giá gỗ", banGan: "cận ban thờ", ngac: "người ngồi ngạc nhiên", vang: "(với hau) không người", it: "chỉ còn 21 bát, đã tháo chỉ", khongTo: "không còn bát to", bong: "bóng cái giá đổ dài trên sàn", xum: "người xúm lưng lật bát xem đáy", bui: "bụi nắng", dem: "đêm, không người, không đèn lồng" }, render: (v) => <Dien variant={v} /> },
  chuocBatKhach: { label: "Từ ban thờ nhìn ra chiếu khách đêm tiệc: ba hàng người ngồi, cửa mở ra đồi chè đêm", variants: { dung: "đứng cả lên", lo: "mặt lo lắng" }, render: (v) => <Khach variant={v} /> },
  chuocBatXua: { label: "Điện cũ (hồi tưởng): đồng thầy béo ngồi ghế bên phải vẽ sẵn (người quỳ x≈0.25 y≈1700 size 800)", render: () => <Xua /> },
};
