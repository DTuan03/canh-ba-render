import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, Chu, clamp, DiaXu, H, Khoi, LINE, LoHoa, MamQua, Nen, Ng, Quang, r01, TrumKhan, useUid, W } from "./DongXuChung";
import type { Expression, Pose } from "../Character";
import { CAN_BG } from "./DongXuCan";
import { NGOAI_BG } from "./DongXuNgoai";

/* Bối cảnh tập "hai-dong-xu" (loạt Mua thần bán thánh). Mọi khóa có tiền tố dongXu.
 * File này: tòa điện ba gian của cô Nga (nhìn vào ban, nhìn ra cửa, giá Mẫu, cửa ngách). Chỗ khác: DongXuNgoai.tsx · ảnh cận: DongXuCan.tsx · đồ chung: DongXuChung.tsx.
 * Điện vách NGỌC LAM, cột sơn son, KHÔNG viền led, KHÔNG ghế đỏ (khác dienKhoi, h1DienThay). Ban thờ là ngai, khăn áo, mành: không vẽ mặt Thánh. */
const useHas = (v?: string) => (k: string) => (v ?? "").split(/\s+/).includes(k);
const VACH = "#1E6462", VACH2 = "#174E50", SON = "#A8281E", SON2 = "#7E1A14", VANG = "#E3B04A";

const Cot: React.FC<{ x: number; y0: number; y1: number; w?: number }> = ({ x, y0, y1, w = 66 }) => (
  <g><rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill={SON} stroke={LINE} strokeWidth={6} /><rect x={x + w * 0.16} y={y0} width={w * 0.3} height={y1 - y0} fill="#000" opacity={0.16} /><rect x={x - w * 0.34} y={y0} width={w * 0.12} height={y1 - y0} fill="#fff" opacity={0.18} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - w / 2} ${y0 + 180 + i * 130} Q${x} ${y0 + 130 + i * 130} ${x + w / 2} ${y0 + 110 + i * 130}`} stroke={VANG} strokeWidth={12} fill="none" />)}
    <path d={`M${x - w * 0.66} ${y1 - 34} H${x + w * 0.66} L${x + w * 0.76} ${y1 + 12} H${x - w * 0.76}Z`} fill="#8A948E" stroke={LINE} strokeWidth={5} /></g>
);
const DenLong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 34 + x) * 1.6}) scale(${s})`}><path d="M0 -90 V0" stroke={VANG} strokeWidth={5} /><path d="M-26 0 H26 L20 12 H-20Z M-20 118 H20 L26 130 H-26Z" fill={VANG} stroke={LINE} strokeWidth={4} /><path d="M-20 12 Q-66 64 -20 118 H20 Q66 64 20 12Z" fill="#E8452E" stroke={LINE} strokeWidth={4} /><path d="M-8 12 Q-28 64 -8 118 M8 12 Q28 64 8 118" stroke="#FFB04A" strokeWidth={4} fill="none" /><path d="M-12 130 V176 M0 130 V186 M12 130 V176" stroke={VANG} strokeWidth={4} /></g>; };
/** ngai khăn áo sau mành: tượng trưng, không có mặt */
const Ngai: React.FC<{ x: number; y: number; s?: number; c: string; c2: string }> = ({ x, y, s = 1, c, c2 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-78 0 V-170 Q-96 -214 -66 -226 Q0 -270 66 -226 Q96 -214 78 -170 V0Z" fill="#C8902E" stroke={LINE} strokeWidth={5} /><path d="M-54 0 V-160 Q0 -206 54 -160 V0Z" fill="#8E1F18" /><path d="M-60 0 Q-56 -88 -28 -112 H28 Q56 -88 60 0Z" fill={c} stroke={LINE} strokeWidth={4} /><path d="M0 -112 V0 M-48 -40 q24 14 48 0 q24 -14 48 0" stroke={VANG} strokeWidth={5} fill="none" /><path d="M-34 -112 Q-40 -176 0 -182 Q40 -176 34 -112 Q0 -100 -34 -112Z" fill={c2} stroke={LINE} strokeWidth={4} /><path d="M-30 -150 Q0 -166 30 -150" stroke={VANG} strokeWidth={5} fill="none" /><path d="M-26 -176 L-14 -204 L0 -186 L14 -204 L26 -176Z" fill={VANG} stroke={LINE} strokeWidth={3} /></g>
);
/** tòa mã giấy: ngựa mã lớn */
const NguaMa: React.FC<{ x: number; y: number; s?: number; c: string; lat?: boolean }> = ({ x, y, s = 1, c, lat }) => (
  <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round"><rect x={-150} y={-24} width={300} height={24} fill="#8A5A2A" stroke={LINE} strokeWidth={5} />{[-104, -56, 56, 104].map((k) => <path key={k} d={`M${k - 16} -24 L${k - 12} -170 H${k + 18} L${k + 16} -24Z`} fill={c} stroke={LINE} strokeWidth={5} />)}<path d="M-140 -300 Q-150 -170 -110 -150 H110 Q150 -180 120 -290 Q0 -250 -140 -300Z" fill={c} stroke={LINE} strokeWidth={6} /><path d="M-140 -296 q-60 40 -40 140 q30 -30 50 -90Z" fill="#F6E8C0" stroke={LINE} strokeWidth={4} /><path d="M60 -280 Q90 -420 150 -470 L170 -500 L186 -462 Q250 -410 240 -380 Q200 -372 180 -390 Q160 -330 128 -240Z" fill={c} stroke={LINE} strokeWidth={6} /><path d="M80 -300 Q92 -420 150 -476 q-50 0 -80 60 q-24 60 -20 120Z" fill="#F6E8C0" stroke={LINE} strokeWidth={4} /><circle cx={184} cy={-430} r={8} fill={LINE} /><path d="M-60 -300 H50 L64 -190 H-72Z" fill={SON} stroke={LINE} strokeWidth={5} /><path d="M-60 -280 H52 M-68 -210 H60" stroke={VANG} strokeWidth={9} />{[-50, -20, 10, 40].map((k) => <circle key={k} cx={k} cy={-246} r={9} fill={VANG} />)}</g>
);
const TuNho: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-100} y={-250} width={200} height={250} rx={8} fill="#7A4A2A" stroke={LINE} strokeWidth={6} /><rect x={-86} y={-236} width={172} height={62} fill="#8C5832" stroke="#4A2C18" strokeWidth={5} /><circle cy={-205} r={9} fill={VANG} stroke={LINE} strokeWidth={3} /><rect x={-86} y={-164} width={82} height={148} fill="#8C5832" stroke="#4A2C18" strokeWidth={5} /><rect x={4} y={-164} width={82} height={148} fill="#8C5832" stroke="#4A2C18" strokeWidth={5} /></g>);
export const ChieuSan: React.FC<{ y: number; toi?: boolean; ngang?: boolean }> = ({ y, toi }) => (
  <g><rect y={y} width={W} height={H - y} fill={toi ? "#4E3A34" : "#A65A40"} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${540 + (i - 6) * 110} ${y} L${540 + (i - 6) * 260} ${H}`} stroke="#000" strokeOpacity={0.16} strokeWidth={5} />)}{[60, 150, 280, 450, 640].map((k) => <path key={k} d={`M0 ${y + k} H${W}`} stroke="#000" strokeOpacity={0.16} strokeWidth={5} />)}
    <path d={`M250 ${y + 70} H830 L1010 ${H - 60} H70Z`} fill="#D8B46A" stroke={LINE} strokeWidth={6} /><path d={`M272 ${y + 90} H808 L972 ${H - 90} H108Z`} fill="none" stroke="#B8322A" strokeWidth={16} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${300 + i * 48} ${y + 100} L${150 + i * 78} ${H - 100}`} stroke="#B08A48" strokeWidth={4} opacity={0.7} />)}</g>
);

/** Điện nhìn vào ban */
const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid();
  const dem = has("dem"), dan = has("dan"), gan = has("gan"), Y = 1170;
  return (
    <g transform={gan ? "translate(540 640) scale(1.42) translate(-540 -720)" : has("lech") ? "translate(-150 60) scale(1.18)" : undefined}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={VACH2} /><stop offset="100%" stopColor={VACH} /></linearGradient></defs>
      <rect x={-60} width={W + 120} height={Y} fill={`url(#${id})`} />
      {/* hoa văn vách, xà */}
      {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${(i % 6) * 210 - 40} ${380 + Math.floor(i / 6) * 190} q26 -40 60 -14 q26 30 -8 44 q-28 0 -22 -24`} stroke="#3E8A84" strokeWidth={6} fill="none" opacity={0.7} />)}
      <rect x={-60} y={0} width={W + 120} height={118} fill={SON2} stroke={LINE} strokeWidth={6} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 116 - 20} 78 q24 -50 60 -24 q30 30 0 44 q-26 0 -20 -20`} stroke={VANG} strokeWidth={7} fill="none" />)}
      <path d={`M-60 118 H${W + 60} V150 H-60Z`} fill={VANG} stroke={LINE} strokeWidth={5} />
      {/* hoành phi giữa, cuốn thư hai bên */}
      <g><rect x={296} y={172} width={488} height={122} rx={12} fill={SON2} stroke={VANG} strokeWidth={12} /><Chu x={540} y={256} s={64} b={900} c="#F6D060" a="middle" w={410}>MẪU NGHI THIÊN HẠ</Chu></g>
      {/* gian giữa: khám, ba ngai sau mành */}
      <rect x={278} y={330} width={524} height={470} fill="#4A1210" stroke={LINE} strokeWidth={6} /><Quang x={540} y={560} r={340} k={dem ? 0.25 : 0.9} c="#FFC060" />
      <Ngai x={540} y={700} s={1.12} c="#C8281E" c2="#D8402E" /><Ngai x={378} y={740} s={0.86} c="#2E8A4E" c2="#3EA05E" /><Ngai x={702} y={740} s={0.86} c="#F0EEE4" c2="#FFFFFF" />
      {Array.from({ length: 27 }).map((_, i) => { const x = 292 + i * 19, d = Math.abs(i - 13); return <path key={i} d={`M${x} 336 V${430 + d * d * 1.25}`} stroke={i % 2 ? "#F6D060" : "#E8452E"} strokeWidth={5} strokeDasharray="9 5" opacity={0.9} />; })}
      <path d="M278 330 H802 V392 Q740 440 690 392 Q640 440 590 392 Q540 446 490 392 Q440 440 390 392 Q340 440 278 392Z" fill={VANG} stroke={LINE} strokeWidth={5} /><path d="M300 350 H780" stroke={SON} strokeWidth={10} />
      {/* án thờ hai cấp */}
      <path d="M240 800 H840 V850 H240Z" fill={VANG} stroke={LINE} strokeWidth={5} /><rect x={256} y={850} width={568} height={90} fill={SON} stroke={LINE} strokeWidth={5} /><path d="M200 940 H880 V984 H200Z" fill={VANG} stroke={LINE} strokeWidth={5} /><rect x={216} y={984} width={648} height={190} fill={SON} stroke={LINE} strokeWidth={5} />
      <g fill="none" stroke={VANG} strokeWidth={8}><rect x={240} y={1006} width={600} height={146} />{[320, 540, 760].map((x) => <g key={x}><circle cx={x} cy={1080} r={44} /><path d={`M${x - 24} 1080 q12 -26 24 0 t24 0`} /></g>)}<path d="M280 896 q40 -34 80 0 t80 0 t80 0 t80 0 t80 0 t80 0" /></g>
      <LoHoa x={300} y={800} s={0.86} c="#F2A8B8" /><LoHoa x={780} y={800} s={0.86} c="#F2A8B8" /><MamQua x={420} y={936} s={0.86} /><MamQua x={660} y={936} s={0.86} />
      <g transform="translate(540 938)"><path d="M-46 -70 H46 Q56 -20 30 0 H-30 Q-56 -20 -46 -70Z" fill="#3E68B4" stroke={LINE} strokeWidth={5} /><path d="M-40 -50 H40" stroke="#fff" strokeWidth={5} />{[-20, 0, 20].map((x) => <g key={x}><path d={`M${x} -70 L${x * 1.4} -160`} stroke="#B8402E" strokeWidth={5} /><circle cx={x * 1.4} cy={-162} r={5} fill="#FF8A3C" /></g>)}</g><Khoi x={540} y={770} h={360} o={0.32} />
      {/* hai gian bên: cờ, lọng, tủ */}
      <g><rect x={20} y={330} width={180} height={300} fill="#12403E" stroke={VANG} strokeWidth={9} /><path d="M50 600 Q70 420 110 380 Q150 420 170 600Z" fill="#E3B04A" opacity={0.8} /><circle cx={110} cy={420} r={26} fill="#F6D060" /></g><g><rect x={880} y={330} width={180} height={300} fill="#12403E" stroke={VANG} strokeWidth={9} /><path d="M910 600 Q930 420 970 380 Q1010 420 1030 600Z" fill="#E3B04A" opacity={0.8} /><circle cx={970} cy={420} r={26} fill="#F6D060" /></g>
      {!has("ma") && <g><TuNho x={104} y={Y + 4} s={1} />{["#C8281E", "#F0C030", "#2E8A4E", "#F2F0E8", "#2F66B0"].map((c, i) => <g key={c} transform={`translate(${900 + i * 34} ${Y})`}><path d="M0 0 V-380" stroke="#8A5A2A" strokeWidth={8} /><path d={`M0 -380 L56 -${352 + Math.sin(f / 16 + i) * 5} L0 -300Z`} fill={c} stroke={LINE} strokeWidth={4} /></g>)}<rect x={884} y={Y - 70} width={176} height={70} fill="#7A4A2A" stroke={LINE} strokeWidth={5} /></g>}
      <Cot x={226} y0={150} y1={Y} /><Cot x={854} y0={150} y1={Y} /><Cot x={-6} y0={150} y1={Y} /><Cot x={1086} y0={150} y1={Y} />
      <DenLong x={112} y={230} s={0.9} /><DenLong x={968} y={230} s={0.9} />
      <ChieuSan y={Y} toi={dem} />
      {has("ma") && <g><NguaMa x={96} y={1300} s={0.92} c="#D8402E" /><NguaMa x={984} y={1300} s={0.92} c="#F4F0E4" lat /><NguaMa x={50} y={1470} s={1} c="#3E9A5E" /><NguaMa x={1030} y={1470} s={1} c="#F0C030" lat /></g>}
      {has("cv") && <g><Ng who="cv1" x={850} y={1470} size={500} p={has("buong") ? "sit" : "hold"} e={has("buong") ? "sad" : "neutral"} flip seed={2} /><Ng who="cv2" x={985} y={1600} size={540} p="sit" e="neutral" flip seed={5} /><g transform="translate(850 1690)"><ellipse cy={30} rx={86} ry={26} fill="#000" opacity={0.3} /><path d="M-76 -50 V20 Q0 54 76 20 V-50Z" fill={SON} stroke={LINE} strokeWidth={6} /><ellipse cy={-50} rx={76} ry={26} fill="#F2E2C0" stroke={LINE} strokeWidth={6} /></g></g>}
      {(dan || has("ngay")) && <g>{(dan ? [330, 400, 470, 610, 680, 750] : [400, 680]).map((x, i) => <Nen key={x} x={x} y={dan ? 846 : 846} h={dan ? 54 + (i % 2) * 14 : 50} q={dan ? 130 : 60} />)}</g>}
      {dan && <g><Nen x={262} y={940} h={96} q={260} c="#D8402E" /><Nen x={818} y={940} h={96} q={260} c="#D8402E" /><Quang x={540} y={860} r={900} k={0.8} c="#FFB050" /></g>}
      {has("ngay") && <g><path d="M0 0 L420 0 L900 1920 H240Z" fill="#FFF4D0" opacity={0.12} /><Bui n={18} /></g>}
      {dem && <g><rect x={-60} y={-60} width={W + 120} height={H + 120} fill="#0A0C22" opacity={0.62} /><Nen x={540} y={1240} h={110} q={620} /><Khoi x={540} y={900} h={420} o={0.24} /></g>}
      {has("doLe") && <g><g transform="translate(860 1700) rotate(28)"><ellipse rx={170} ry={54} fill={VANG} stroke={LINE} strokeWidth={8} /><ellipse rx={136} ry={38} fill="#C8902E" /></g>{[[190, 1700, "#F08A2C"], [300, 1790, "#D8402E"], [720, 1800, "#F2C03A"], [610, 1740, "#8CBC4A"], [960, 1590, "#D8402E"], [110, 1590, "#F2C03A"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={34} fill={c as string} stroke={LINE} strokeWidth={6} />)}<g transform="translate(430 1810) rotate(-70)"><path d="M-26 -90 H26 L20 -60 Q50 -30 30 20 H-30 Q-50 -30 -20 -60Z" fill="#F4F6F8" stroke={LINE} strokeWidth={6} /></g><path d="M480 1800 q60 -30 150 6 q60 30 -20 40 q-120 10 -130 -46Z" fill="#8FC4DC" opacity={0.6} /></g>}
      {has("khach") && <Khach />}
    </g>
  );
};
/** lưng khách ở tiền cảnh */
const Khach: React.FC = () => (<g>{[["k3", 90], ["k2", 330], ["k6", 760], ["k5", 990]].map(([w, x], i) => <Ng key={w} who={w as string} x={x as number} y={2100 + (i % 2) * 34} size={620} p="kneel" back seed={i * 3} loc="brightness(0.62)" />)}</g>);

/** Điện nhìn từ ban ra cửa: thấy mặt khách, mặt cô Nga */
const Nguoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), Y = 1090;
  const dem = has("dem"), dan = has("dan"), cuoi = has("cuoi"), xe = has("xe");
  const lay = has("lay"), noi = has("noi"), buon = has("buon");
  const e = (i: number): Expression => (lay ? "happy" : noi ? (i % 2 ? "surprised" : "neutral") : buon ? (i % 3 ? "sad" : "surprised") : "neutral"), p: Pose = lay ? "kneel" : "sit";
  const hang: [string, number, number, number][] = [["k5", 120, 1290, 420], ["k4", 268, 1270, 410], ["k7", 810, 1270, 410], ["k3", 960, 1290, 420], ["k1", 60, 1440, 500], ["k2", 236, 1430, 490], ["k6", 850, 1430, 490], ["k8", 1024, 1440, 500]];
  return (
    <g transform={cuoi ? "translate(540 900) scale(1.3) translate(-540 -960)" : has("lech") ? "translate(110 40) scale(1.16) translate(-240 -40)" : undefined}>
      <rect x={-140} y={-100} width={W + 280} height={Y + 100} fill={VACH2} /><rect x={-140} y={-100} width={W + 280} height={250} fill={SON2} stroke={LINE} strokeWidth={6} /><path d={`M-140 150 H${W + 140} V180 H-140Z`} fill={VANG} stroke={LINE} strokeWidth={5} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 116 - 20} 100 q24 -50 60 -24 q30 30 0 44 q-26 0 -20 -20`} stroke={VANG} strokeWidth={7} fill="none" />)}
      {/* cửa giữa mở, sân ngoài */}
      <rect x={330} y={300} width={420} height={Y - 300} fill={dan || dem ? "#0E1630" : "#CFE6EC"} stroke={LINE} strokeWidth={8} />
      {dan || dem ? <g>{[[380, 360], [470, 420], [600, 350], [690, 430], [540, 480]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill="#E8F0FF" />)}<path d="M334 860 H746 V1086 H334Z" fill="#1A2238" /><path d="M334 860 V760 H420 V820 H660 V760 H746 V860Z" fill="#141A2E" stroke="#26304E" strokeWidth={5} /></g> : <g><path d="M334 820 H746 V1086 H334Z" fill="#D8C49A" /><path d="M334 820 V700 H430 V760 H650 V700 H746 V820Z" fill="#E8C890" stroke={LINE} strokeWidth={5} /><circle cx={660} cy={620} r={74} fill="#6EAE5A" /><circle cx={600} cy={660} r={54} fill="#5E9E4E" /></g>}
      {xe && <g><Quang x={480} y={930} r={260} k={1.5} c="#FFF2C0" /><Quang x={610} y={930} r={260} k={1.5} c="#FFF2C0" /><circle cx={480} cy={930} r={26} fill="#FFFBE8" /><circle cx={610} cy={930} r={26} fill="#FFFBE8" /></g>}
      {/* cánh cửa bức bàn */}
      {[[196, 1], [884, -1]].map(([x, k]) => <g key={x} transform={`translate(${x} 0) scale(${k} 1)`}><path d={`M-120 300 H130 V${Y} H-120Z`} fill="#8A3A22" stroke={LINE} strokeWidth={7} /><path d={`M4 300 V${Y}`} stroke={LINE} strokeWidth={7} />{[-104, 20].map((a) => <g key={a}><rect x={a} y={330} width={96} height={330} fill="#C8783A" stroke="#4A1E12" strokeWidth={6} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${a + 12 + i * 24} 336 V654 M${a + 4} ${400 + i * 66} H${a + 92}`} stroke="#5A2616" strokeWidth={7} />)}<rect x={a} y={690} width={96} height={360} fill="#A24A2C" stroke="#4A1E12" strokeWidth={6} /><path d={`M${a + 48} 740 q-34 50 0 100 q34 50 0 100`} stroke={VANG} strokeWidth={8} fill="none" /></g>)}</g>)}
      <g><rect x={300} y={196} width={480} height={90} rx={10} fill={SON} stroke={VANG} strokeWidth={9} /><Chu x={540} y={262} s={52} b={900} c="#F6D060" a="middle" w={390}>TÂM THÀNH TẤT ỨNG</Chu></g>
      <Cot x={36} y0={150} y1={Y + 20} w={78} /><Cot x={1044} y0={150} y1={Y + 20} w={78} /><DenLong x={170} y={260} s={0.86} /><DenLong x={910} y={260} s={0.86} />
      <rect x={-140} y={Y} width={W + 280} height={H - Y + 140} fill={dem ? "#4A342E" : "#A65A40"} /><path d={`M-140 ${Y} H${W + 140}`} stroke={LINE} strokeWidth={7} /><path d={`M330 ${Y} H750 V${Y + 22} H330Z`} fill="#6E2E1C" stroke={LINE} strokeWidth={5} />
      <path d={`M150 ${Y + 60} H930 L1200 2060 H-120Z`} fill="#D8B46A" stroke={LINE} strokeWidth={6} /><path d={`M180 ${Y + 82} H900 L1140 2060 H-60Z`} fill="none" stroke="#B8322A" strokeWidth={15} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${206 + i * 56} ${Y + 92} L${20 + i * 86} 2060`} stroke="#B08A48" strokeWidth={4} opacity={0.7} />)}
      {has("khach") && hang.map(([w, x, y, s], i) => <Ng key={w} who={w} x={x} y={y} size={s} p={p} e={e(i)} flip={x > 540} seed={i * 4} loc={dan ? "brightness(0.9) sepia(0.12)" : undefined} />)}
      {has("cv") && <g><Ng who="cv1" x={900} y={1640} size={600} p="hold" flip seed={3} /><g transform="translate(985 1690)"><path d="M-86 -60 V20 Q0 58 86 20 V-60Z" fill={SON} stroke={LINE} strokeWidth={6} /><ellipse cy={-60} rx={86} ry={30} fill="#F2E2C0" stroke={LINE} strokeWidth={6} /></g></g>}
      {dan && <g><Nen x={96} y={1660} h={150} q={420} c="#D8402E" />{!has("cv") && <Nen x={984} y={1660} h={150} q={420} c="#D8402E" />}<Quang x={540} y={1000} r={1000} k={0.7} c="#FFA848" /></g>}
      {dem && <g><rect x={-140} y={-100} width={W + 280} height={H + 240} fill="#0A0C22" opacity={xe ? 0.4 : 0.58} /><Nen x={170} y={1600} h={130} q={620} /></g>}
      {xe && <path d="M480 930 L-60 1960 H1140 L610 930Z" fill="#FFF6D0" opacity={0.16 + 0.03 * Math.sin(f / 5)} />}
      {has("dia") && <g><path d="M-20 1400 H1100 V1960 H-20Z" fill={SON2} stroke={LINE} strokeWidth={9} /><path d="M-20 1376 H1100 V1420 H-20Z" fill={VANG} stroke={LINE} strokeWidth={7} /><DiaXu x={540} y={has("bia") ? 1665 : 1560} rx={has("bia") ? 380 : 290} m={has("duoc") ? ["s", "n"] : ["s", "s"]} /></g>}
    </g>
  );
};

/** giá Mẫu: ngồi trùm khăn, hai hầu dâng hai bên. nho = đền nhỏ mười năm trước (ở DongXuNgoai) */
const Gia: React.FC<{ variant?: string }> = ({ variant }) => (
  <g><Dien variant={`dan gan ${variant ?? ""}`} /><rect width={W} height={H} fill="#3A0E0A" opacity={0.12} /><TrumKhan x={540} y={1560} s={1.02} /><Ng who="hd" x={150} y={1620} size={640} p="kneel" seed={1} /><Ng who="hd" x={930} y={1620} size={640} p="kneel" flip seed={6} loc="hue-rotate(20deg)" /><Khoi x={420} y={1300} h={700} o={0.3} w={16} /><Khoi x={700} y={1240} h={640} o={0.24} w={14} /><Nen x={330} y={1720} h={120} q={320} c="#D8402E" /><Nen x={760} y={1720} h={120} q={320} c="#D8402E" /></g>
);
/** cửa ngách bên hông điện */
const Ngach: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  return (
    <g><rect width={W} height={1200} fill={VACH} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${(i % 4) * 300 - 20} ${380 + Math.floor(i / 4) * 230} q26 -40 60 -14 q26 30 -8 44 q-28 0 -22 -24`} stroke="#3E8A84" strokeWidth={7} fill="none" opacity={0.7} />)}<rect width={W} height={130} fill={SON2} stroke={LINE} strokeWidth={6} /><path d="M0 130 H1080 V162 H0Z" fill={VANG} stroke={LINE} strokeWidth={5} />
      <rect x={300} y={330} width={480} height={880} fill="#16182E" stroke={SON2} strokeWidth={34} /><rect x={282} y={312} width={516} height={898} fill="none" stroke={LINE} strokeWidth={6} /><path d="M320 1208 L430 900 H650 L760 1208Z" fill="#2E2A3E" /><path d="M430 350 H650 V900 H430Z" fill="#20223A" /><path d="M540 350 V470" stroke="#8A8AA0" strokeWidth={5} /><circle cx={540} cy={490} r={24} fill="#EAF4FF" /><Quang x={540} y={490} r={430} k={1.1} c="#BFD8FF" />
      <path d="M318 330 Q420 420 390 640 Q360 820 330 1200 H318Z" fill="#C8382C" stroke={LINE} strokeWidth={7} /><path d="M762 330 Q660 420 690 640 Q720 820 750 1200 H762Z" fill="#C8382C" stroke={LINE} strokeWidth={7} /><path d="M340 380 Q390 500 356 700 M740 380 Q690 500 724 700" stroke="#8E1F18" strokeWidth={8} fill="none" />
      <g transform="translate(130 0)"><rect x={-86} y={430} width={172} height={270} fill="#F4EBD0" stroke={VANG} strokeWidth={12} /><path d="M-50 640 Q-20 520 0 480 Q30 540 50 640Z" fill="#3E8A84" /><circle cx={24} cy={500} r={18} fill="#D8402E" /></g><Cot x={960} y0={162} y1={1210} w={84} />
      <ChieuSan y={1200} /><Nen x={130} y={1250} h={150} q={420} c="#D8402E" /><Nen x={900} y={1300} h={130} q={380} c="#D8402E" /><Quang x={540} y={1300} r={900} k={0.45} />
      {has("nga") && <g><circle cx={830} cy={1730} r={34} fill="#F08A2C" stroke={LINE} strokeWidth={6} /></g>}
    </g>
  );
};

const BIEN = { ngay: "ban ngày, nắng xiên", dan: "đêm đàn, nến rực", dem: "đêm vắng, một ngọn nến", khach: "có khách (nhìn vào: lưng khách tiền cảnh; nhìn ra: hai hàng khách ngồi)", cv: "cung văn ngồi cạnh chiếu", lech: "góc lệch" };
void interpolate; void clamp; void r01;
export const CANH: Record<string, BgTap> = {
  dongXuDien: { label: "(Hai đồng xu) Tòa điện ba gian nhà cô Nga nhìn vào ban: vách ngọc lam, cột sơn son, ba ngai sau mành, án hai cấp, tủ nhỏ có ngăn kéo bên trái (quỳ trước ban kneel x≈0.5 y≈1640 size 720; đứng y≈1680 size 700)", variants: { ...BIEN, gan: "nhìn gần ban", ma: "bốn tòa mã ngựa giấy hai bên", buong: "(với cv) cung văn buông đàn", doLe: "mâm lễ đổ, quả lăn" }, render: (v) => <Dien variant={v} /> },
  dongXuNguoc: { label: "(Hai đồng xu) Điện nhìn từ ban ra cửa bức bàn: thấy mặt khách và mặt cô Nga (quỳ giữa kneel x≈0.5 y≈1540 size 760; có đĩa thì y≈1500)", variants: { ...BIEN, lay: "(với khach) khách chắp tay lạy, mừng", noi: "(với khach) khách xì xào", buon: "(với khach) khách sững sờ", cuoi: "nhìn gần chiếu cuối cạnh cửa", dia: "tiền cảnh có đĩa hai xu sấp", bia: "(với dia) đĩa to, thấp, chừa chỗ cho chữ trên bìa", duoc: "(với dia) một sấp một ngửa", xe: "đèn xe rọi vào sân" }, render: (v) => <Nguoc variant={v} /> },
  dongXuGia: { label: "(Hai đồng xu) Giá Mẫu: thanh đồng ngồi trùm khăn phủ diện đỏ, giơ ba ngón, hai hầu dâng hai bên (không đặt thêm người)", variants: { ma: "có tòa mã" }, render: (v) => <Gia variant={v} /> },
  dongXuNgach: { label: "(Hai đồng xu) Cửa ngách bên hông điện, rèm đỏ vén, hành lang đèn lạnh (đứng ở cửa x≈0.5 y≈1420 size 760)", variants: { nga: "quả lăn trên chiếu" }, render: (v) => <Ngach variant={v} /> },
  ...NGOAI_BG,
  ...CAN_BG,
};
