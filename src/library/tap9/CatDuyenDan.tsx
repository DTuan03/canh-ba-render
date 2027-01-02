import React from "react";
import type { BgTap } from "./kieu";
import { Bui, Chi, Chu, DenLong, DO, Hinh, Khoi, LN, Nen, Ng, P, Quang, R, r01, San, TroiDem, useHas, VANG, W } from "./CatDuyenChung";

/* ĐÀN LỄ LẦN THỨ BA ngoài sân điện thầy Tịnh, đêm, đèn lồng đỏ. Giá Cô Cả Thượng Thiên: áo đỏ thêu phượng, khăn đóng, múa quạt.
 * Lề lối: hầu dâng ngồi hai bên thanh đồng, cung văn ngồi bên cạnh chiếu. Khám buông rèm kín, không vẽ mặt Thánh. */
const Phuong: React.FC<{ x: number; y: number; s?: number; lat?: boolean }> = ({ x, y, s = 1, lat }) => <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} fill="none" stroke={VANG} strokeLinecap="round" strokeLinejoin="round"><path d="M20 -60 Q-10 -20 -60 -6 Q-120 0 -150 60 M-40 -8 Q-110 40 -110 120 M-20 -4 Q-60 60 -50 150" strokeWidth={13} /><path d="M20 -60 Q10 -110 50 -116 L84 -100 L58 -88 Q56 -40 30 0 Q0 30 -40 0" fill="#F08A2E" strokeWidth={9} /><path d="M-10 -20 Q-60 -90 -130 -90 Q-90 -60 -100 -40 Q-60 -40 -30 0" fill="#F2C84A" strokeWidth={8} /><path d="M46 -116 q-6 -30 -26 -34 M56 -116 q4 -30 -8 -44" strokeWidth={7} />{[[-150, 66], [-110, 128], [-50, 158]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={15} fill="#3E9A6E" strokeWidth={7} />)}<circle cx={54} cy={-98} r={5} fill={LN} stroke="none" /></g>;
const Oan: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 0 }) => <g transform={`translate(${x} ${y})`}><P d="M-56 0 L-42 -18 H42 L56 0Z" f="#D8A034" w={6} />{[[-28, -34], [0, -34], [28, -34], [-14, -62], [14, -62], [0, -90]].map(([a, b], i) => k % 2 ? <circle key={i} cx={a} cy={b} r={17} fill={["#E8483A", "#F2A02A"][i % 2]} stroke={LN} strokeWidth={5} /> : <path key={i} d={`M${a - 16} ${b + 16} L${a - 10} ${b - 18} H${a + 10} L${a + 16} ${b + 16}Z`} fill={["#F2A0C0", "#FBE27A", "#F0708E"][i % 3]} stroke={LN} strokeWidth={5} />)}</g>;
/** sân đàn nhìn vào ban */
const Vao: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), gan = has("gan"), ngac = has("ngac");
  return (
    <g><TroiDem y={1000} trang={[160, 210, 58]} /><path d="M-140 900 Q100 700 330 820 Q560 660 800 800 Q1000 690 1240 830 V1200 H-140Z" fill="#141A3E" />
      <g transform={gan ? "translate(-300 -470) scale(1.55)" : undefined}>
        {/* phông đỏ, hai phượng */}
        <R x={130} y={330} w={820} h={880} f="#8E1A1E" k={11} /><path d="M130 330 L540 180 L950 330Z" fill="#B8281E" stroke={LN} strokeWidth={11} strokeLinejoin="round" /><path d="M176 326 L540 200 L904 326" stroke={VANG} strokeWidth={12} fill="none" /><Phuong x={300} y={560} s={1.05} /><Phuong x={780} y={560} s={1.05} lat />
        {!has("khongBien") && <g><R x={360} y={360} w={360} h={80} f="#F2C84A" k={8} r={8} /><Chu x={540} y={420} s={48} b={900} c="#8E1A14" a="middle" w={310}>CẮT TIỀN DUYÊN</Chu></g>}
        <P d="M420 900 V560 Q540 450 660 560 V900Z" f="#5E1014" w={9} /><P d="M440 890 V572 Q540 480 640 572 V890Z" f={DO} w={6} />{[470, 505, 540, 575, 610].map((x) => <path key={x} d={`M${x} ${540 + Math.abs(x - 540) * 0.5} V884`} stroke="#8E1A14" strokeWidth={9} />)}<path d="M432 572 Q540 470 648 572" stroke={VANG} strokeWidth={13} fill="none" />
        <R x={190} y={890} w={700} h={44} f="#7A4426" k={8} /><R x={214} y={932} w={652} h={110} f="#C8281E" k={7} /><path d="M218 960 q27 40 54 0 t54 0 t54 0 t54 0 t54 0 t54 0 t54 0 t54 0 t54 0 t54 0 t54 0 t54 0" stroke={VANG} strokeWidth={9} fill="none" /><R x={150} y={1040} w={780} h={46} f="#7A4426" k={8} /><R x={176} y={1084} w={728} h={140} f="#8E1A1E" k={8} />
        <g transform="translate(540 890)"><P d="M-50 0 Q-66 -60 -56 -74 H56 Q66 -60 50 0Z" f="#3E6EB8" w={7} />{[-22, 0, 22].map((a) => <g key={a}><path d={`M${a * 0.6} -76 L${a} -160`} stroke="#FFB0A0" strokeWidth={6} /><circle cx={a} cy={-162} r={6} fill="#FFB84A" /></g>)}<Khoi x={0} y={-170} h={320} o={0.35} /></g>
        {[270, 390, 690, 810].map((x, i) => <Oan key={x} x={x} y={892} k={i} />)}{[230, 340, 740, 850].map((x) => <Nen key={x} x={x} y={1042} h={66} q={150} />)}<Oan x={450} y={1042} k={1} /><Oan x={630} y={1042} k={0} />
        {!has("khongHinh") && <Hinh x={890} y={1010} s={0.44} que lac={!has("rung")} r={has("rung") ? 9 : 0} />}
        <Quang x={540} y={900} r={820} k={0.7} c="#FF9A50" /></g>
      {!has("khongDen") && <g><path d="M-40 170 Q540 330 1120 170" stroke={LN} strokeWidth={7} fill="none" />{(gan ? [90, 990] : [70, 280, 800, 1010]).map((x) => <DenLong key={x} x={x} y={gan ? 190 : 170 + 0.00047 * (270400 - (x - 540) ** 2) * 0.6} s={gan ? 1 : 0.86} />)}</g>}
      <San y={gan ? 1420 : 1210} c="#7A4A4E" />{!gan && <g><P d="M210 1270 H870 L1040 1960 H40Z" f="#D8AE62" w={9} /><path d="M252 1304 H828 L970 1960 M252 1304 L110 1960" stroke={DO} strokeWidth={16} fill="none" />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${276 + i * 59} 1308 L${140 + i * 90} 1960`} stroke="#8E6228" strokeWidth={5} opacity={0.5} />)}</g>}
      {!has("vang") && !gan && <g><Ng w="cv" x={985} y={1560} size={560} p="sit" flip talk={!ngac} seed={2} /><Ng w="cv2" x={960} y={1390} size={480} p="sit" flip seed={5} /><Ng w="hd1" x={200} y={1430} size={500} p="sit" seed={3} e={ngac ? "surprised" : "neutral"} /><Ng w="hd2" x={790} y={1370} size={460} p="sit" flip seed={7} e={ngac ? "surprised" : "neutral"} /></g>}
      {gan && !has("vang") && <g><Ng w="hd1" x={90} y={1700} size={820} p="sit" seed={3} e={ngac ? "surprised" : "neutral"} /><Ng w="hd2" x={1000} y={1690} size={820} p="sit" flip seed={7} e={ngac ? "surprised" : "neutral"} /></g>}
      {has("chiRoi") && <Chi d="M300 1700 q60 -50 110 0 t100 -10 t80 30" w={9} sang={0.5} />}<Bui n={16} c="#FFD08A" o={0.7} /></g>
  );
};
/** từ ban nhìn ra khách */
const Ra: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), ngac = has("ngac"), dung = has("dung");
  const hang: [string, number, number, number][] = [["k5", 60, 1090, 350], ["k7", 210, 1080, 350], ["k1", 360, 1090, 350], ["k4", 520, 1080, 350], ["k2", 680, 1090, 350], ["k6", 840, 1080, 350], ["k3", 1000, 1090, 350], ["k2", -10, 1240, 450], ["k6", 160, 1250, 450], ["men", 350, 1250, 470], ["toi", 520, 1250, 480], ["k7", 700, 1240, 450], ["k1", 880, 1250, 450], ["k4", 1060, 1240, 450]];
  return (
    <g><TroiDem y={800} trang={[850, 330, 64]} /><path d="M-140 760 Q100 600 330 700 Q560 560 800 690 Q1000 590 1240 720 V1000 H-140Z" fill="#141A3E" />
      <R x={-140} y={690} w={1360} h={330} f="#8A5A5E" k={9} />{[770, 850, 930].map((y) => <path key={y} d={`M-140 ${y} H1240`} stroke={LN} strokeOpacity={0.3} strokeWidth={6} />)}<R x={400} y={560} w={280} h={460} f="#1C2248" k={12} /><P d="M360 570 L540 470 L720 570Z" f="#B4523A" w={9} />{[400, 660].map((x) => <R key={x} x={x - 20} y={560} w={44} h={460} f="#C87A5A" k={8} />)}
      <rect x={-140} y={990} width={W + 280} height={1000} fill="#6A4048" />{hang.map(([w, x, y, s], i) => <Ng key={i} w={w} x={x} y={y + (dung ? 50 : 0)} size={s} p={dung ? "idle" : i % 3 ? "sit" : "kneel"} e={w === "men" ? "sad" : ngac ? "surprised" : "neutral"} flip={i % 2 === 0 && w !== "men"} seed={i * 3} loc="brightness(.86)" />)}
      {!has("khongDen") && <g><path d="M-40 150 Q540 330 1120 150" stroke={LN} strokeWidth={7} fill="none" />{[60, 260, 480, 700, 900, 1050].map((x) => <DenLong key={x} x={x} y={150 + 0.00053 * (270400 - (x - 540) ** 2) * 0.6} s={0.86} />)}</g>}
      <P d="M130 1300 H950 L1180 2060 H-100Z" f="#D8AE62" w={9} /><path d="M170 1334 H910 L1110 2060 M170 1334 L-30 2060" stroke={DO} strokeWidth={16} fill="none" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${200 + i * 62} 1338 L${20 + i * 96} 2060`} stroke="#8E6228" strokeWidth={5} opacity={0.5} />)}
      {has("non") && <g transform="translate(770 1690) rotate(14)"><ellipse cy={40} rx={170} ry={24} fill="#000" opacity={0.25} /><P d="M-170 30 L0 -130 L170 30 Q0 72 -170 30Z" f="#EBD29A" w={9} /><path d="M-116 -14 Q0 20 116 -14 M-64 -64 Q0 -44 64 -64" stroke="#B8965A" strokeWidth={6} fill="none" /></g>}
      {has("chiRoi") && <Chi d="M560 1730 q50 -60 110 -10 t120 20 t90 -30" w={10} sang={0.7} />}
      <Quang x={540} y={1450} r={860} k={0.55} c="#FF9A50" />{Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={r01(i, 6) * W} cy={400 + r01(i, 5) * 800} r={4} fill="#FFE2A0" opacity={0.5} />)}</g>
  );
};
export const DAN_BG: Record<string, BgTap> = {
  catDuyenDan: { label: "Đàn cắt tiền duyên ngoài sân, đêm, đèn lồng đỏ: phông đỏ hai phượng, khám buông rèm, hình nhân cắm que, cung văn bên phải chiếu, hầu dâng hai bên (hầu đứng x≈0.5 y≈1640 size 860)", variants: { gan: "cận ban, hầu dâng ngồi hai bên cỡ lớn", ngac: "hầu dâng ngạc nhiên", vang: "không người", khongHinh: "hình nhân đã rơi", rung: "hình nhân nghiêng", khongDen: "bỏ đèn lồng", khongBien: "bỏ biển chữ", chiRoi: "chỉ rơi trên chiếu" }, render: (v) => <Vao variant={v} /> },
  catDuyenKhach: { label: "Đàn cắt tiền duyên nhìn từ ban ra khách: bà Mến và người dẫn ở giữa hàng, cổng gạch, đèn lồng (nhân vật chính y≈1760 trở xuống)", variants: { ngac: "khách ngạc nhiên", dung: "khách đứng dậy", non: "nón lá rơi trên chiếu", chiRoi: "chỉ đỏ rơi", khongDen: "bỏ đèn lồng" }, render: (v) => <Ra variant={v} /> },
};
