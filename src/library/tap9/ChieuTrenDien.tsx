import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import type { Expression, Pose } from "../Character";
import { Ban, Bui, C, Chu, Chuoi, clamp, H, Khoi, LINE, LoHoa, MamQua, Manh, Mua, Nen, Ng, Phu, Phuong, Quang, r01, type TayK, The, Trum, useHas, useUid, W } from "./ChieuTrenChung";

/* Điện của cô Diệp, nhìn hai chiều. Vách CHÀM, cột gỗ nâu, mái ngói lộ kèo, rèm vàng nghệ ở cửa ra hiên. Ban thờ chỉ có áo khăn, quạt, lọng: không vẽ mặt Thánh.
 * BA HẠNG CHỖ NGỒI (từ gần ban ra cửa): đệm nhung ĐỎ · chiếu hoa XANH · chiếu trơn · rồi tới HIÊN MƯA. */
export const MaiTrong: React.FC<{ y: number; dem?: boolean; dot?: boolean; moi?: boolean }> = ({ y, dem, dot, moi }) => {
  const f = useCurrentFrame();
  return (
    <g><rect x={-160} y={-160} width={W + 320} height={y + 160} fill={dem ? "#5E2E2A" : moi ? "#C8603E" : "#A4523A"} />{Array.from({ length: 7 }).map((_, r) => <path key={r} d={Array.from({ length: 19 }).map((_, i) => `${i ? "" : `M-160 ${y - 40 - r * 56}`} q37 26 74 0`).join(" ")} stroke="#000" strokeOpacity={0.26} strokeWidth={7} fill="none" />)}
      {[-60, 150, 360, 540, 720, 930, 1140].map((x) => <path key={x} d={`M${x} ${y} L${540 + (x - 540) * 0.7} -160`} stroke={LINE} strokeWidth={38} />)}{[-60, 150, 360, 540, 720, 930, 1140].map((x) => <path key={x} d={`M${x} ${y} L${540 + (x - 540) * 0.7} -160`} stroke={moi ? "#B87A44" : C.go} strokeWidth={27} />)}
      {dot && <g><path d="M812 96 l70 -26 l64 30 l-20 56 l-82 6Z" fill="#8FB4D8" stroke={LINE} strokeWidth={7} /><path d="M826 108 l44 -18 l40 20" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} />{[0, 1, 2].map((i) => { const u = ((f + i * 15) % 45) / 45; return <path key={i} d={`M${868 + i * 14} ${150 + u * u * 1200} q-8 18 0 26 q8 -8 0 -26Z`} fill="#BFE0F4" stroke={LINE} strokeWidth={3} />; })}</g>}
      <path d={`M-160 ${y - 34} H${W + 160} V${y + 34} H-160Z`} fill={moi ? "#A8683A" : C.go} stroke={LINE} strokeWidth={7} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 135 - 20} ${y + 6} q20 -26 48 -10 q22 20 -4 28`} stroke={C.vang} strokeWidth={6} fill="none" opacity={0.85} />)}</g>
  );
};
const Cot: React.FC<{ x: number; y0: number; y1: number; w?: number }> = ({ x, y0, y1, w = 62 }) => <g><rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill={C.go} stroke={LINE} strokeWidth={6} /><rect x={x - w * 0.32} y={y0} width={w * 0.13} height={y1 - y0} fill="#fff" opacity={0.2} /><rect x={x + w * 0.16} y={y0} width={w * 0.32} height={y1 - y0} fill="#000" opacity={0.2} /><path d={`M${x - w * 0.66} ${y1 - 30} H${x + w * 0.66} L${x + w * 0.78} ${y1 + 12} H${x - w * 0.78}Z`} fill="#A8A49A" stroke={LINE} strokeWidth={5} /></g>;
const DenSen: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 34 + x) * 1.8}) scale(${s})`} strokeLinejoin="round"><path d="M0 -120 V0" stroke={LINE} strokeWidth={5} />{[-58, 58, -32, 32, 0].map((a) => <path key={a} transform={`rotate(${a} 0 70)`} d="M0 74 Q-32 24 0 -22 Q32 24 0 74Z" fill={a === 0 ? "#FFC2CE" : "#F28AA4"} stroke={LINE} strokeWidth={4} />)}<path d="M-28 72 H28 L18 92 H-18Z" fill="#5EA04E" stroke={LINE} strokeWidth={4} /><path d="M-8 92 v46 M8 92 v46" stroke={C.vang} strokeWidth={5} /></g>; };
const Long: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = C.do }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M0 -360 V0" stroke={LINE} strokeWidth={18} /><path d="M0 -360 V0" stroke={C.vang} strokeWidth={9} /><path d="M-118 -330 Q-96 -430 0 -440 Q96 -430 118 -330Z" fill={c} stroke={LINE} strokeWidth={6} /><path d="M-118 -330 V-266 Q-88 -244 -59 -266 Q-30 -244 0 -266 Q30 -244 59 -266 Q88 -244 118 -266 V-330Z" fill={c} stroke={LINE} strokeWidth={6} /><path d="M-118 -330 H118" stroke={C.vang} strokeWidth={9} />{[-90, -45, 0, 45, 90].map((k, i) => <path key={k} d={`M${k} -262 q${Math.sin(f / 14 + i) * 5} 24 0 46`} stroke={C.vang} strokeWidth={5} fill="none" />)}<path d="M-40 -432 Q-52 -390 -50 -336 M40 -432 Q52 -390 50 -336" stroke="#000" strokeOpacity={0.25} strokeWidth={5} fill="none" /></g>; };
/** đệm nhung đỏ. (x,y) = tâm */
export const Dem: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-120 -24 Q0 -46 120 -24 Q142 6 126 34 Q0 58 -126 34 Q-142 6 -120 -24Z" fill="#B8182E" stroke={LINE} strokeWidth={7} /><path d="M-112 -20 Q0 -40 112 -20 Q120 2 106 12 Q0 30 -106 12 Q-120 2 -112 -20Z" fill="#E03A4E" /><path d="M-126 20 Q0 44 126 20" stroke={C.vang} strokeWidth={6} fill="none" strokeDasharray="12 8" />{[-1, 1].map((k) => <g key={k} transform={`translate(${k * 126} 30)`}><circle r={8} fill={C.vang} stroke={LINE} strokeWidth={3} /><path d="M-5 8 v18 M0 8 v22 M5 8 v18" stroke={C.vang} strokeWidth={4} /></g>)}</g>;

/* ---------- nhìn vào ban ---------- */
const KHAN_TAY = (has: (k: string) => boolean): TayK => (has("giat") ? "giat" : has("mot") ? "mot" : has("ngon") ? "ngon" : has("ha") ? "ha" : has("run") ? "run" : "yen");
export const BanTho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), id = useUid(), f = useCurrentFrame(), Y = 1150;
  const dan = has("dan"), dem = has("dem"), moi = has("moi"), thang = has("thang");
  const zoom = has("gan") ? "translate(540 760) scale(1.36) translate(-540 -800)" : has("lech") ? "translate(-130 40) scale(1.16)" : undefined;
  return (
    <g transform={zoom}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.chamDam} /><stop offset="1" stopColor={C.cham} /></linearGradient></defs>
      <rect x={-160} y={200} width={W + 320} height={Y - 100} fill={`url(#${id})`} />{Array.from({ length: 28 }).map((_, i) => <path key={i} transform={`translate(${(i % 7) * 180 - 10 + (Math.floor(i / 7) % 2) * 90} ${360 + Math.floor(i / 7) * 190})`} d="M0 -22 Q14 0 0 22 Q-14 0 0 -22Z M-26 0 Q0 -12 26 0 Q0 12 -26 0Z" fill={C.chamSang} opacity={0.5} />)}
      <MaiTrong y={230} dem={dem || dan} dot={has("dot")} moi={moi} />
      {/* tấm thêu mặt trời, đôi phượng: thượng thiên */}
      <path d="M290 300 H790 V820 H290Z" fill={C.doDam} stroke={C.vang} strokeWidth={14} /><path d="M283 293 H797 V827 H283Z" fill="none" stroke={LINE} strokeWidth={5} /><Quang x={540} y={520} r={300} k={dem ? 0.25 : 0.95} c="#FFC860" />
      <g transform="translate(540 480)"><g transform={`rotate(${f * 0.12})`}>{Array.from({ length: 16 }).map((_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M-11 -84 L0 -128 L11 -84Z" fill={C.vang} />)}</g><circle r={76} fill="#F6C83A" stroke={LINE} strokeWidth={5} /><circle r={54} fill="none" stroke="#C8781E" strokeWidth={6} /><path d="M-30 6 q30 -46 60 0 q-30 34 -60 0Z" fill="#C8781E" opacity={0.7} /></g><Phuong x={404} y={650} s={0.92} /><Phuong x={676} y={650} s={0.92} lat />
      <path d="M262 288 H818 V346 Q770 390 726 346 Q680 392 633 346 Q586 392 540 346 Q494 392 447 346 Q400 392 354 346 Q310 390 262 346Z" fill="#E8A02C" stroke={LINE} strokeWidth={5} /><path d="M270 308 H810" stroke={C.do} strokeWidth={10} />
      {/* áo khăn trên giá, không có mặt */}
      <g transform="translate(540 822)" strokeLinejoin="round"><path d="M-66 0 Q-60 -96 -34 -118 L-104 -70 L-120 -106 L-30 -168 H30 L120 -106 L104 -70 L34 -118 Q60 -96 66 0Z" fill="#E03A28" stroke={LINE} strokeWidth={5} /><path d="M-30 -168 L0 -128 L30 -168 M0 -128 V0 M-60 -18 H60" stroke={C.vang} strokeWidth={7} fill="none" /><path d="M-40 -176 Q-44 -224 0 -230 Q44 -224 40 -176 Q0 -198 -40 -176Z" fill="#E03A28" stroke={LINE} strokeWidth={5} /><path d="M-34 -190 Q0 -212 34 -190" stroke={C.vang} strokeWidth={6} fill="none" /></g>
      {/* án gỗ chạm sen */}
      <path d="M210 820 H870 V872 H210Z" fill={C.goSang} stroke={LINE} strokeWidth={6} /><rect x={240} y={872} width={600} height={Y - 868} fill={C.go} stroke={LINE} strokeWidth={6} /><path d="M270 906 H810 V1110 H270Z" fill={C.goDam} stroke={C.vang} strokeWidth={6} />{[380, 540, 700].map((x) => <g key={x} transform={`translate(${x} 1030)`}>{[-54, 54, -28, 28, 0].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 24 Q-22 -20 0 -66 Q22 -20 0 24Z" fill={C.vang} stroke={C.goDam} strokeWidth={4} />)}</g>)}
      <LoHoa x={262} y={822} s={0.82} c="#F6D45A" lo="#C4261D" /><LoHoa x={818} y={822} s={0.82} c="#F6D45A" lo="#C4261D" /><MamQua x={378} y={802} s={0.74} /><MamQua x={704} y={802} s={0.74} />
      <g transform="translate(540 866)"><path d="M-42 -56 H42 Q52 -14 28 0 H-28 Q-52 -14 -42 -56Z" fill="#E9E4D2" stroke={LINE} strokeWidth={5} /><path d="M-36 -36 H36" stroke={C.cham} strokeWidth={6} />{[-18, 0, 18].map((x) => <g key={x}><path d={`M${x} -56 L${x * 1.4} -132`} stroke="#B8402E" strokeWidth={5} /><circle cx={x * 1.4} cy={-134} r={5} fill="#FF8A3C" /></g>)}</g><Khoi x={540} y={730} h={380} o={0.3} />
      <Long x={150} y={Y} s={1.2} /><Long x={930} y={Y} s={1.2} /><DenSen x={104} y={420} s={0.86} /><DenSen x={976} y={420} s={0.86} />
      <Cot x={226} y0={264} y1={Y} /><Cot x={854} y0={264} y1={Y} /><Cot x={-6} y0={264} y1={Y} w={70} /><Cot x={1086} y0={264} y1={Y} w={70} />
      {/* sàn */}
      <rect x={-160} y={Y} width={W + 320} height={H - Y + 160} fill={C.gach} /><path d={`M-160 ${Y} H${W + 160}`} stroke={LINE} strokeWidth={6} />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${540 + (i - 7) * 110} ${Y} L${540 + (i - 7) * 270} ${H + 160}`} stroke="#000" strokeOpacity={0.17} strokeWidth={5} />)}{[50, 130, 250, 410, 610].map((k) => <path key={k} d={`M-160 ${Y + k} H${W + 160}`} stroke="#000" strokeOpacity={0.17} strokeWidth={5} />)}
      {has("manh") ? <Manh x={540} y={Y + 70} wt={680} wb={1060} h={500} thay n={22} /> : thang ? <Manh x={540} y={Y + 44} wt={860} wb={1500} h={620} vien="#A2543C" /> : <Manh x={540} y={Y + 44} wt={560} wb={900} h={500} c="#E8CE8C" vien={C.do} hoa="#D8402E" />}
      {has("dem3") && <g><Dem x={367} y={1700} s={1.5} /><Dem x={734} y={1676} s={1.5} /></g>}
      {has("dot") && <g transform="translate(884 1400)"><ellipse cy={6} rx={84} ry={20} fill="#000" opacity={0.3} /><path d="M-76 -60 L-58 0 Q0 18 58 0 L76 -60Z" fill="#4E9AC8" stroke={LINE} strokeWidth={6} /><ellipse cy={-60} rx={76} ry={20} fill="#BFE0F4" stroke={LINE} strokeWidth={6} /></g>}
      {has("cv") && <g><Ng who="cv1" x={836} y={1440} size={480} p="hold" flip seed={2} /><Ng who="cv2" x={960} y={1600} size={520} p="sit" flip seed={5} /><g transform="translate(866 1690)"><ellipse cy={34} rx={92} ry={24} fill="#000" opacity={0.3} /><path d="M-80 -52 V22 Q0 58 80 22 V-52Z" fill={C.do} stroke={LINE} strokeWidth={6} /><ellipse cy={-52} rx={80} ry={27} fill="#F2E2C0" stroke={LINE} strokeWidth={6} /></g></g>}
      {dan && <g><Nen x={458} y={820} h={52} q={120} /><Nen x={622} y={820} h={52} q={120} /><Nen x={286} y={1240} h={120} q={330} c="#D8402E" />{!has("cv") && <Nen x={794} y={1240} h={120} q={330} c="#D8402E" />}<Quang x={540} y={900} r={900} k={0.75} c="#FFB050" /></g>}
      {has("ngay") && <g><path d="M-60 0 L360 0 L900 1920 H200Z" fill="#FFF4D0" opacity={0.13} /><Bui n={18} /></g>}
      {dem && <g><Phu o={0.55} /><Nen x={640} y={820} h={64} q={520} /></g>}
      {has("k") && <Trum x={has("traik") ? 420 : 540} y={has("cao") ? 1500 : 1610} s={has("to") ? 1.12 : 0.92} tay={KHAN_TAY(has)} khan={has("tron") ? "tron" : has("khanVa") ? "cu" : "moi"} />}
      {has("guc") && <Guc x={540} y={1600} s={1.06} />}
      {has("hd") && <g><Ng who="hauThe" x={176} y={1640} size={640} p="kneel" seed={1} /><Ng who="hd" x={918} y={1640} size={620} p="kneel" flip seed={6} /></g>}
      {has("lung") && <g>{([["baC", 120], ["ongB", 372], ["ongA", 742], ["baD", 980]] as const).map(([w, x], i) => <Ng key={w} who={w} x={x} y={2110 + (i % 2) * 26} size={620} p="kneel" back seed={i * 3} loc="brightness(0.62)" />)}</g>}
    </g>
  );
};

/** cô Diệp gục đầu xuống chiếu, khăn đã lật ra sau. Gốc = chỗ trán chạm chiếu */
const Guc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), n = Math.abs(Math.sin(f / 7)) * 9; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><ellipse cy={40} rx={330} ry={40} fill="#000" opacity={0.28} /><path d={`M-250 10 Q-290 -250 -120 ${-350 - n} Q0 ${-392 - n} 120 ${-350 - n} Q290 -250 250 10 Q0 60 -250 10Z`} fill={C.do} stroke={LINE} strokeWidth={9} /><path d="M-246 -30 Q0 30 246 -30" stroke={C.vang} strokeWidth={14} fill="none" /><Phuong x={-80} y={-190 - n} s={0.8} /><Phuong x={80} y={-190 - n} s={0.8} lat /><path d={`M-130 ${-230 - n * 0.6} Q0 ${-300 - n * 0.6} 130 ${-230 - n * 0.6} L160 -60 Q0 -10 -160 -60Z`} fill="#E8281A" stroke={LINE} strokeWidth={8} /><path d="M-150 -76 Q0 -26 150 -76" stroke={C.vang} strokeWidth={11} fill="none" />
  {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><path d="M170 -120 Q290 -20 190 62" stroke={LINE} strokeWidth={92} fill="none" /><path d="M170 -120 Q290 -20 190 62" stroke={C.do} strokeWidth={76} fill="none" /><path d="M212 28 l-66 34" stroke={C.vang} strokeWidth={20} /><path d="M176 52 Q120 60 92 84 Q88 106 124 106 Q180 104 196 84Z" fill="#F2D0B0" stroke={LINE} strokeWidth={7} /><path d="M100 90 h32 M104 100 h30" stroke={LINE} strokeWidth={4} /></g>)}
  <g transform={`translate(0 ${-n * 0.5})`}><ellipse cy={6} rx={104} ry={96} fill="#1C1820" stroke={LINE} strokeWidth={8} /><circle cy={-76} r={44} fill="#1C1820" stroke={LINE} strokeWidth={8} /><path d="M-60 -20 Q-30 -70 0 -76 M60 -20 Q30 -70 0 -76 M0 -40 V60" stroke="#4A4450" strokeWidth={7} fill="none" /><path d="M-78 66 Q0 112 78 66 Q50 100 0 102 Q-50 100 -78 66Z" fill="#F2D0B0" stroke={LINE} strokeWidth={6} /></g></g>; };

/* ---------- nhìn từ ban ra cửa: ba hạng chỗ, rồi hiên mưa ---------- */
type Hg = [string, number, number, number];
const H1: Hg[] = [["baC", 118, 1420, 520], ["ongB", 306, 1408, 520], ["chi", 776, 1408, 510], ["ongA", 964, 1420, 520]];
const H2: Hg[] = [["k3", 60, 1262, 410], ["k4", 208, 1254, 410], ["k5", 342, 1248, 400], ["k6", 742, 1248, 400], ["k2", 880, 1254, 410], ["k1", 1020, 1262, 410]];
const H3: Hg[] = [["k7", 96, 1140, 320], ["k1", 206, 1134, 320], ["rau", 872, 1134, 320], ["k5", 984, 1140, 320]];
const HTHANG: Hg[] = [["k3", 80, 1210, 390], ["b1", 236, 1200, 400], ["k4", 866, 1206, 390], ["k2", 1010, 1212, 390]];
const HTHANG2: Hg[] = [["k1", 170, 1480, 540], ["b2", 372, 1470, 520], ["rau", 700, 1476, 530], ["ongA", 910, 1486, 550]];
export const Nguoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), Y = 1040, f = useCurrentFrame();
  const mua = has("mua"), toi = mua || has("dem"), thang = has("thang"), hang = has("hang");
  const e = (i: number): Expression => (has("xi") ? (["angry", "surprised", "neutral"] as const)[i % 3] : has("sung") ? "surprised" : has("vui") ? "happy" : "neutral"), p: Pose = "sit", quay = has("quay");
  const ve = (ds: Hg[], s0: number) => ds.map(([w, x, y, s], i) => <Ng key={w + i} who={w} x={x} y={y} size={s} p={p} back={quay} e={e(i + s0)} flip={x > 540} seed={i * 4 + s0} loc={toi ? "brightness(0.93) sepia(0.1)" : undefined} them={w === "ongB" && has("xi") ? { tap: "chieuTrenDongHo" } : undefined} />);
  const zoom = has("cuoi") ? "translate(540 960) scale(1.5) translate(-540 -1060)" : has("dau") ? "translate(540 1010) scale(1.19) translate(-540 -1210)" : has("lech") ? "translate(-150 -20) scale(1.14)" : undefined;
  const o = (a: number) => interpolate(f, [a, a + 9], [0, 1], clamp);
  return (
    <g transform={zoom}>
      <rect x={-160} y={200} width={W + 320} height={Y - 180} fill={C.cham} />{Array.from({ length: 28 }).map((_, i) => <path key={i} transform={`translate(${(i % 7) * 180 - 10 + (Math.floor(i / 7) % 2) * 90} ${400 + Math.floor(i / 7) * 180})`} d="M0 -22 Q14 0 0 22 Q-14 0 0 -22Z M-26 0 Q0 -12 26 0 Q0 12 -26 0Z" fill={C.chamSang} opacity={0.5} />)}
      <MaiTrong y={230} dem={toi} moi={has("moi") || thang} />
      {/* cửa rộng ra hiên */}
      <rect x={250} y={420} width={580} height={Y - 420} fill={toi ? "#16244A" : "#CFE6EC"} stroke={LINE} strokeWidth={8} />
      {toi ? <g><Chuoi x={330} y={960} s={0.62} toi /><path d="M254 860 H826 V960 H254Z" fill="#22305A" />{mua && <Mua n={46} o={0.55} x0={260} x1={850} y0={424} y1={960} />}</g> : <g><path d="M254 820 H826 V960 H254Z" fill="#E0C890" /><Chuoi x={340} y={930} s={0.6} /><circle cx={700} cy={740} r={90} fill="#6EB05A" /><circle cx={780} cy={780} r={70} fill="#5EA04E" /></g>}
      <path d={`M254 956 H826 V${Y} H254Z`} fill={toi ? "#6A4048" : C.gach} stroke={LINE} strokeWidth={5} />{[340, 440, 540, 640, 740].map((x) => <path key={x} d={`M${x} 958 L${540 + (x - 540) * 1.1} ${Y}`} stroke="#000" strokeOpacity={0.25} strokeWidth={4} />)}
      {has("cu") && <g><Ng who="vi" x={688} y={1014} size={360} p="sit" flip e="sad" seed={3} loc="brightness(0.82)" /><g transform="translate(608 1000)"><ellipse rx={74} ry={9} fill="#000" opacity={0.3} /><rect x={-66} y={-34} width={132} height={32} rx={12} fill="#6E7A86" stroke={LINE} strokeWidth={5} /><path d="M-66 -30 h-16 v24 h16 M66 -30 h16 v24 h-16" fill="#D9BC78" stroke={LINE} strokeWidth={4} /></g>{mua && <Ban x0={560} x1={800} y0={980} y1={1030} n={9} />}</g>}
      {has("cuMen") && <g><Ng who="baMen" x={600} y={1016} size={360} p="sit" e="neutral" seed={5} loc="brightness(0.85)" /><Ng who="vi" x={720} y={1014} size={350} p="sit" flip e="neutral" seed={3} loc="brightness(0.85)" /></g>}
      <path d={`M250 420 H300 V${Y} H250Z M780 420 H830 V${Y} H780Z M250 420 H830 V462 H250Z`} fill={C.goSang} stroke={LINE} strokeWidth={6} />
      {/* rèm vàng nghệ */}
      {has("rem") ? <g><path d={`M286 440 H794 V${Y - 8} Q740 ${Y + 8} 700 ${Y - 8} T600 ${Y - 8} T500 ${Y - 8} T400 ${Y - 8} T286 ${Y - 8}Z`} fill={C.rem} stroke={LINE} strokeWidth={7} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${330 + i * 54} 446 q${(i % 2 ? 1 : -1) * 12} 300 0 ${Y - 470}`} stroke="#A86414" strokeWidth={8} fill="none" />)}</g>
        : <g>{[-1, 1].map((k) => <g key={k} transform={`translate(540 0) scale(${k} 1)`}><path d={`M254 440 H170 Q196 640 236 740 Q214 860 226 ${Y - 6} H254Z`} fill={C.rem} stroke={LINE} strokeWidth={7} strokeLinejoin="round" /><path d={`M230 446 Q236 640 246 740 M200 446 Q216 640 240 736 M240 750 Q230 880 240 ${Y - 14}`} stroke="#A86414" strokeWidth={7} fill="none" /><path d="M222 736 h36" stroke={C.do} strokeWidth={16} /></g>)}</g>}
      {!has("khongBien") && <g><rect x={330} y={300} width={420} height={92} rx={10} fill={C.doDam} stroke={C.vang} strokeWidth={9} /><Chu x={540} y={364} s={46} b={900} c="#F6D060" a="middle" w={350}>CON MẪU MỘT NHÀ</Chu></g>}
      <DenSen x={120} y={420} s={0.86} /><DenSen x={960} y={420} s={0.86} />
      {[[-4, 700], [1000, 700]].map(([x], i) => <g key={i}><rect x={(x as number) + 34} y={620} width={92} height={210} fill="#F4EBD0" stroke={C.vang} strokeWidth={9} /><path d={`M${(x as number) + 48} 810 Q${(x as number) + 70} 700 ${(x as number) + 82} 670 Q${(x as number) + 96} 720 ${(x as number) + 114} 810Z`} fill={C.chamSang} /><circle cx={(x as number) + 100} cy={660} r={14} fill={C.do} /></g>)}
      <Cot x={196} y0={264} y1={Y + 14} w={56} /><Cot x={884} y0={264} y1={Y + 14} w={56} /><Cot x={-10} y0={264} y1={Y + 40} w={78} /><Cot x={1090} y0={264} y1={Y + 40} w={78} />
      {/* sàn */}
      <rect x={-300} y={Y} width={W + 600} height={H - Y + 260} fill={toi ? "#8A4438" : C.gach} /><path d={`M-300 ${Y} H${W + 300}`} stroke={LINE} strokeWidth={6} />{Array.from({ length: 17 }).map((_, i) => <path key={i} d={`M${540 + (i - 8) * 100} ${Y} L${540 + (i - 8) * 280} ${H + 200}`} stroke="#000" strokeOpacity={0.17} strokeWidth={5} />)}
      {thang ? <g><Manh x={540} y={Y + 22} wt={1000} wb={1900} h={860} vien="#A2543C" n={30} />{[0.2, 0.42, 0.68].map((u) => <path key={u} d={`M${540 - (500 + 450 * u) } ${Y + 22 + 860 * u} H${540 + 500 + 450 * u}`} stroke="#A2543C" strokeWidth={9} opacity={0.7} />)}</g> : hang ? <g>
        {/* hạng ba, hạng hai, hạng nhất: hai bên lối đi */}
        {[-1, 1].map((k) => <g key={k}><Manh x={540 + k * 372} y={Y + 24} wt={360} wb={390} h={86} c="#D8C08A" vien="#8A7A5A" n={10} /><Manh x={540 + k * 408} y={Y + 128} wt={400} wb={440} h={108} c="#9AC8B4" vien="#1F6E6A" hoa="#E88AA0" n={10} /><Manh x={540 + k * 456} y={Y + 254} wt={470} wb={540} h={150} c="#E8B0A0" vien={C.do} n={10} /></g>)}
        {[118, 306, 776, 964].map((x) => <Dem key={x} x={x} y={1406} s={0.72} />)}<Manh x={540} y={Y + 420} wt={700} wb={1060} h={440} c="#E8CE8C" vien={C.do} hoa="#D8402E" /></g>
        : <g><Manh x={540} y={Y + 26} wt={860} wb={1180} h={360} c="#D8C08A" vien="#8A7A5A" n={26} /><Manh x={540} y={Y + 420} wt={700} wb={1060} h={440} c="#E8CE8C" vien={C.do} hoa="#D8402E" /></g>}
      {has("so") && hang && <g>{[[118, 1], [306, 2], [776, 3], [964, 4]].map(([x, n], i) => <g key={n} opacity={o(i * 4)}><circle cx={x} cy={1334} r={34} fill="#FFF6DC" stroke={C.do} strokeWidth={8} /><Chu x={x as number} y={1350} s={44} b={900} c={C.do} a="middle">{n}</Chu></g>)}{[[70, 5], [220, 6], [350, 7], [736, 8], [866, 9], [1014, 10]].map(([x, n], i) => <g key={n} opacity={o(12 + i * 3)}><circle cx={x} cy={1204} r={25} fill="#FFF6DC" stroke="#1F6E6A" strokeWidth={6} /><Chu x={x as number} y={1216} s={32} b={900} c="#1F6E6A" a="middle">{n}</Chu></g>)}</g>}
      {has("thay") && <Manh x={540} y={1470} wt={430} wb={600} h={240} thay n={14} />}
      {has("khach") && (thang ? <g>{ve(HTHANG, 1)}{has("dong") && ve(HTHANG2, 2)}</g> : <g>{!has("it") && ve(H3, 7)}{(has("it") ? ve(H2.filter((_, i) => i % 3 === 1), 3) : ve(H2, 3))}{!has("it") && !has("khongDau") && ve(H1, 0)}</g>)}
      {has("nhon") && <g>{H3.concat([["k6", 330, 1130, 330], ["k3", 740, 1130, 330]]).map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y - 6} size={s + 130} p="idle" e={i % 2 ? "happy" : "surprised"} seed={i * 5} flip={x > 540} />)}</g>}
      {has("gia") && hang && <g><g opacity={o(0)}><The x={540} y={1430} s={1} t="2 triệu" w={260} /></g><g opacity={o(24)}><The x={540} y={1262} s={0.8} t="500 nghìn" c="#1F6E6A" w={320} /></g><g opacity={o(48)}><The x={540} y={1130} s={0.66} t="200 nghìn" c="#7A6A4A" w={320} /></g><g opacity={o(78)}><The x={540} y={902} s={0.72} t="RA HIÊN" c="#2E3E6E" w={260} /></g></g>}
      {has("cv") && <g><Ng who="cv1" x={904} y={1660} size={600} p="hold" flip seed={3} /><g transform="translate(990 1720)"><path d="M-86 -60 V20 Q0 58 86 20 V-60Z" fill={C.do} stroke={LINE} strokeWidth={6} /><ellipse cy={-60} rx={86} ry={30} fill="#F2E2C0" stroke={LINE} strokeWidth={6} /></g></g>}
      {toi && <g><Nen x={56} y={1680} h={150} q={430} c="#D8402E" />{!has("cv") && <Nen x={1024} y={1680} h={150} q={430} c="#D8402E" />}<Quang x={540} y={1300} r={900} k={0.55} c="#FFA848" /></g>}
      {has("ngay") && <Bui n={18} />}
      {has("k") && <Trum x={has("bia") ? 372 : 540} y={has("bia") ? 1290 : has("xuong") ? 1880 : 1660} s={has("bia") ? 0.98 : has("to") ? 1.3 : 0.94} tay={KHAN_TAY(has)} khan={has("tron") ? "tron" : "moi"} />}
      {has("hauTai") && <Ng who="hauThe" x={252} y={1690} size={760} p="kneel" e="angry" seed={2} />}
    </g>
  );
};
void r01;
const KV = { yen: "(với k) hai tay đặt gối", ngon: "(với k) giơ một ngón", ha: "(với k) giơ rồi buông", mot: "(với k) một tay hất khăn", giat: "(với k) hai tay giật khăn", run: "(với k) nắm vạt khăn run", tron: "(với k) khăn vải trơn", to: "(với k) thanh đồng to hơn" };
const N = { ngay: "ban ngày", khach: "có khách ngồi" };
export const DIEN_BG: Record<string, BgTap> = {
  chieuTrenBan: { label: "(Chiếu trên chiếu dưới) Điện cô Diệp nhìn vào ban: vách chàm, mái ngói lộ kèo, tấm thêu mặt trời đôi phượng, áo khăn đỏ trên giá, hai lọng đỏ (quỳ x≈0.5 y≈1640 size 720; đứng y≈1680)", variants: { ngay: "nắng xiên", dan: "đêm hầu, nến", dem: "đêm vắng", dot: "mái dột, chậu hứng", moi: "mái mới lợp", gan: "nhìn gần", lech: "góc lệch", cv: "cung văn ngồi cạnh chiếu", hd: "hai hầu dâng hai bên", lung: "lưng khách hàng đầu ở tiền cảnh", thang: "chiếu cói trải thẳng một mặt", manh: "manh chiếu cũ của thầy trải giữa điện", guc: "cô Diệp gục đầu xuống chiếu", dem3: "hai đệm đỏ hàng đầu", ...KV, k: "thanh đồng trùm khăn", khanVa: "(với k) khăn cũ có miếng vá" }, render: (v) => <BanTho variant={v} /> },
  chieuTrenNguoc: { label: "(Chiếu trên chiếu dưới) Điện nhìn từ ban ra cửa: đệm đỏ, chiếu xanh, chiếu trơn, rồi tới hiên (người đứng giữa lối đi x≈0.5 y≈1690 size 760)", variants: { ...N, mua: "đêm mưa", hang: "ba hạng chỗ", so: "(với hang) số ghế", gia: "(với hang) thẻ giá hiện dần", cu: "bà cụ ngồi ngoài hiên", cuMen: "bà Mến ngồi cùng bà cụ ngoài hiên", rem: "rèm kéo kín", xi: "khách xì xào", sung: "khách sững sờ", vui: "khách vui", quay: "khách quay lưng nhìn ra hiên", it: "khách về quá nửa", nhon: "người đứng chen ở cửa", thang: "một năm sau, chiếu trải thẳng một mặt", dong: "(với thang) ngồi đông hơn", thay: "manh chiếu cũ ở giữa", cuoi: "nhìn gần ra cửa", dau: "nhìn gần hàng đầu", ...KV, lech: "góc lệch", khongBien: "bỏ biển", bia: "bố cục ảnh bìa", xuong: "(với k) đứng gần máy", khongDau: "(với khach) hàng đầu để trống", k: "thanh đồng trùm khăn", hauTai: "Hậu ghé tai", cv: "cung văn" }, render: (v) => <Nguoc variant={v} /> },
};
