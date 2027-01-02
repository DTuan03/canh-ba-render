import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/PatrickHand";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { FONT } from "./Overlays";
import { DauLuong, Khoi, Nen, Quang, QuanTuanTranh, Song, ThanLuong, VanTay, rnd } from "./SceneryQuanTranh";
import { HoPhu, LAM, LAM_D, LAM_L, LongDaoNho, VANG, VANG_D, VANG_L } from "./TrangPhucQuanTranh";

/* Cận cảnh đồ vật tập "Một canh hầu, hai người cùng xưng là Quan" (bg quanTranhCan, variant = tên cận). */
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const { fontFamily: TAYVIET } = loadFont("normal", { weights: ["400"], subsets: ["vietnamese", "latin"] }); // chữ viết tay, có dấu tiếng Việt, chạy được trên máy render Linux
const DO = "#C0221A";

/** Mặt bàn/ chiếu nhìn từ trên xuống */
const Ban: React.FC<{ c?: string; d?: string; lanh?: boolean }> = ({ c = "#6A3A22", d = "#3E1E12", lanh }) => (
  <g><rect width={W} height={H} fill={c} />{Array.from({ length: 9 }).map((_, i) => <g key={i}><rect x={0} y={i * 220} width={W} height={212} fill={i % 2 ? d : c} opacity={0.35} /><path d={`M0 ${i * 220} H1080`} stroke="#000" strokeWidth={6} opacity={0.4} /><path d={`M${rnd(i) * 300} ${i * 220 + 70} q260 -30 ${400 + rnd(i, 2) * 300} 10 M${rnd(i, 3) * 400} ${i * 220 + 150} q200 24 520 -6`} stroke="#000" strokeWidth={4} fill="none" opacity={0.2} /></g>)}{lanh && <rect width={W} height={H} fill="#0A3A48" opacity={0.4} />}</g>
);
const Chieu: React.FC<{ lanh?: boolean }> = ({ lanh }) => (
  <g><rect width={W} height={H} fill={lanh ? "#5A7A74" : "#C89A54"} />{Array.from({ length: 64 }).map((_, i) => <path key={i} d={`M0 ${i * 30} H1080`} stroke="#000" strokeWidth={3} opacity={i % 2 ? 0.12 : 0.2} />)}{[90, 130, 950, 990].map((x) => <path key={x} d={`M${x} 0 V1920`} stroke={lanh ? "#2E3A68" : "#A82A1E"} strokeWidth={16} opacity={0.75} />)}{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M540 ${i * 250 + 40} l70 80 l-70 80 l-70 -80Z`} fill="none" stroke={lanh ? "#2E3A68" : "#A82A1E"} strokeWidth={8} opacity={0.35} />)}</g>
);
const To: React.FC<{ x: number; y: number; w: number; h: number; r?: number; tua?: string; phu?: string; n?: number; c?: string; children?: React.ReactNode; dong?: number }> = ({ x, y, w, h, r = 0, tua, phu, n = 8, c = "#FAF3DF", children, dong = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d={`M${-w / 2 + 16} ${-h / 2 + 22} L${w / 2 + 18} ${-h / 2 + 18} L${w / 2 + 22} ${h / 2 + 22} L${-w / 2 + 14} ${h / 2 + 24}Z`} fill="#000" opacity={0.35} />
    <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 4} L${w / 2 + 4} ${h / 2} L${-w / 2 - 2} ${h / 2 + 2}Z`} fill={c} stroke={LINE} strokeWidth={5} /><path d={`M${-w / 2} 0 L${w / 2} -4`} stroke="#C8BC9C" strokeWidth={4} opacity={0.7} />
    {tua && <text x={0} y={-h / 2 + 96} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={Math.min(60, (w * 1.45) / tua.length)} fill={LINE} opacity={dong}>{tua}</text>}
    {phu && <text x={0} y={-h / 2 + 150} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#5A5464" opacity={dong}>{phu}</text>}
    {Array.from({ length: n }).map((_, i) => <path key={i} d={`M${-w / 2 + 60} ${-h / 2 + 206 + i * 46} h${(w - 120) * (i % 4 === 3 ? 0.55 : 0.92 + rnd(i) * 0.08)}`} stroke="#6A6474" strokeWidth={8} opacity={0.75 * dong} strokeDasharray="60 10 90 12 40 9" />)}
    {children}
  </g>
);
/** Bàn tay chỉ xuống: đầu ngón trỏ ở (0,0), cổ tay ở trên */
const TayChi: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; da2?: string; tay?: string; do?: number; gia?: boolean; flip?: boolean; cham?: number }> = ({ x, y, s = 1, r = 0, da = "#E8C6A2", da2 = "#B88A64", tay = "#6B4630", do: k = 0, gia, flip, cham = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-130 -560 L190 -560 L176 -400 L-96 -400Z" fill={tay} stroke={LINE} strokeWidth={7} /><path d="M-118 -430 L180 -430" stroke="#000" strokeWidth={7} opacity={0.35} />
    <path d="M-66 -410 Q-100 -330 -78 -262 Q-60 -220 -34 -214 L150 -190 Q196 -240 178 -320 L150 -410Z" fill={da} stroke={LINE} strokeWidth={7} />
    {/* ba ngón co */}
    {[[40, -226, 0], [92, -222, 1], [138, -222, 2]].map(([a, b, i]) => <path key={i} d={`M${a - 26} ${b - 34} Q${a - 34} ${b + 66 - i * 12} ${a} ${b + 78 - i * 14} Q${a + 34} ${b + 62 - i * 12} ${a + 26} ${b - 34}`} fill={da} stroke={LINE} strokeWidth={7} />)}
    <path d="M44 -176 q-2 22 -10 30 M96 -178 q-2 20 -10 28" stroke={da2} strokeWidth={6} fill="none" />
    {/* ngón cái */}
    <path d="M-70 -300 Q-140 -250 -132 -170 Q-118 -136 -90 -158 Q-84 -210 -40 -236" fill={da} stroke={LINE} strokeWidth={7} />
    {/* ngón trỏ */}
    <path d="M-40 -250 Q-44 -110 -30 -34 Q-24 0 0 2 Q26 0 30 -34 Q38 -120 30 -236" fill={da} stroke={LINE} strokeWidth={7} />
    <path d="M-20 -60 Q0 -78 21 -60 Q22 -20 0 -14 Q-20 -20 -20 -60Z" fill={k ? "#E88A78" : "#F8E4D0"} stroke={da2} strokeWidth={5} />
    <path d="M-30 -120 q30 12 58 0 M-30 -134 q30 12 58 0 M-32 -206 q30 12 60 0" stroke={da2} strokeWidth={5} fill="none" />
    {k > 0 && <path d="M-37 -90 Q0 -70 35 -92 Q34 -50 30 -32 Q24 2 0 4 Q-24 2 -30 -34 Q-36 -60 -37 -90Z" fill={DO} opacity={0.82 * k} />}
    {cham > 0 && <g><circle cx={4} cy={-42} r={cham} fill={DO} /></g>}
    {gia && <path d="M-40 -340 q40 20 90 4 M20 -380 q40 60 20 110 M90 -380 q20 60 10 110 M-20 -300 q30 10 50 4" stroke={da2} strokeWidth={6} fill="none" opacity={0.8} />}
  </g>
);
const Toi: React.FC<{ k?: number; y?: number; c?: string }> = ({ k = 0.75, y = 45, c = "#060308" }) => { const id = `qtToi${Math.round(k * 100)}${y}`; return <g><defs><radialGradient id={id} cx="50%" cy={`${y}%`} r="68%"><stop offset="35%" stopColor={c} stopOpacity={0} /><stop offset="100%" stopColor={c} stopOpacity={k} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></g>; };
const HopMuc: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse cx={10} cy={40} rx={130} ry={40} fill="#000" opacity={0.3} /><path d="M-120 0 V30 Q0 90 120 30 V0Z" fill="#8A949C" stroke={LINE} strokeWidth={6} /><ellipse rx={120} ry={44} fill="#C8D0D6" stroke={LINE} strokeWidth={6} /><ellipse rx={98} ry={34} fill={DO} stroke="#7A120E" strokeWidth={5} /><path d="M-60 -8 q40 -20 90 -10" stroke="#F08A78" strokeWidth={8} fill="none" opacity={0.7} /></g>
);
const XapTien: React.FC<{ x: number; y: number; r?: number; s?: number; dau?: boolean }> = ({ x, y, r = 0, s = 1, dau }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-190} y={-86} width={380} height={172} rx={8} fill="#2E6E9A" stroke={LINE} strokeWidth={6} /><rect x={-172} y={-68} width={344} height={136} fill="#8CC4DC" /><circle cx={-86} cy={0} r={50} fill="#CFE8F0" stroke="#2E6E9A" strokeWidth={5} /><path d="M20 -40 h130 M20 -10 h110 M20 40 h130" stroke="#2E6E9A" strokeWidth={9} /><path d="M-150 -50 q20 -14 40 0 M120 54 q20 -14 40 0" stroke="#F4E8B0" strokeWidth={6} fill="none" />{dau && <VanTay x={78} y={0} s={1.35} r={12} />}</g>
);

/* 2. tờ bán đất trên khay lễ, hộp mực, ngón tay mẹ run */
const GiayKhay: React.FC = () => {
  const f = useCurrentFrame(), run = Math.sin(f * 1.1) * 5 + Math.sin(f * 2.3) * 3;
  return <g><Ban c="#7A1A14" d="#4A0E0A" /><path d="M40 420 L1040 400 L1060 1480 L20 1500Z" fill="#B0281E" stroke={VANG} strokeWidth={16} /><path d="M90 470 L990 452 L1006 1430 L74 1448Z" fill="#8A1C14" stroke={VANG_D} strokeWidth={6} />
    <To x={520} y={900} w={700} h={860} r={-3} tua="GIẤY BÁN ĐẤT" phu="4.000.000.000 đồng" n={7}><path d="M60 300 h230" stroke={LINE} strokeWidth={5} strokeDasharray="12 10" /><text x={175} y={280} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={DO}>NGƯỜI BÁN</text><rect x={94} y={312} width={160} height={84} fill="none" stroke={DO} strokeWidth={5} strokeDasharray="14 9" /></To>
    <HopMuc x={210} y={1370} s={1.25} /><TayChi x={720 + run} y={1150 + run * 0.4} s={1.02} r={24} gia da="#DDB694" do={1} />
    <Nen x={110} y={560} h={130} /><Nen x={980} y={540} h={130} /><Quang x={540} y={760} r={760} c="#FFB050" k={0.35} /><Toi /></g>;
};
/* 6, 33. mặt cắt dưới nền nhà: bảy cọc lim, thứ gì đen cuộn quanh */
const CocXoay: React.FC<{ luong?: boolean; lun?: boolean }> = ({ luong, lun }) => {
  const f = useCurrentFrame();
  const g = luong ? 1 : 0.42, jit = luong ? Math.sin(f * 1.9) * 5 : 0;
  return <g>
    <defs><linearGradient id="qtDuoi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1E5A78" /><stop offset="45%" stopColor="#0E3248" /><stop offset="100%" stopColor="#04101A" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#qtDuoi)" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${120 + i * 200} 560 L${20 + i * 220 + Math.sin(f / 30 + i) * 30} 1800 L${150 + i * 220} 1800 L${190 + i * 200} 560Z`} fill="#9CD8F0" opacity={0.08} />)}
    {/* nền nhà trên mặt nước */}
    <g transform={luong ? `rotate(${-3 + Math.sin(f / 2.4) * 0.5} 540 500)` : undefined}><rect width={W + 80} x={-40} y={0} height={300} fill={lun ? "#16283E" : "#2A1812"} /><rect x={-40} y={236} width={W + 80} height={70} fill="#5A3A26" stroke={LINE} strokeWidth={6} /><path d="M-40 306 H1120 V420 H-40Z" fill="#6A6058" stroke={LINE} strokeWidth={7} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${i * 150 - 20} 306 v114 M${i * 150 + 50} 362 h80`} stroke="#3A342E" strokeWidth={6} />)}{[170, 540, 910].map((x) => <g key={x}><rect x={x - 90} y={60} width={180} height={176} fill="#FFB850" stroke={LINE} strokeWidth={7} /><path d={`M${x} 60 v176 M${x - 90} 140 h180`} stroke={LINE} strokeWidth={6} /><Quang x={x} y={150} r={190} c="#FFB050" k={0.5} /></g>)}</g>
    <path d={`M0 470 ${Array.from({ length: 12 }).map((_, i) => `q45 ${(i % 2 ? 16 : -16) * (1 + Math.sin(f / 10) * 0.4)} 90 0`).join(" ")}`} stroke="#BCE8F8" strokeWidth={10} fill="none" />
    {/* nửa thân sau */}
    <g opacity={g}><ThanLuong id="qtLx1" P={(t) => [1180 - t * 1280, 1120 + Math.sin(t * 22 + f / 16) * 210 - t * 60]} w={(t) => 44 + Math.sin(t * 3.1) * 40} n={120} /></g>
    {/* bảy cọc */}
    {Array.from({ length: 7 }).map((_, i) => { const x = 96 + i * 148, xuong = lun ? interpolate(f, [6 + i * 9, 10 + i * 9], [0, 150], clamp) : 0, nay = lun && f > 10 + i * 9 && f < 18 + i * 9; return <g key={i} transform={`translate(${jit * (i % 2 ? 1 : -1)} ${xuong})`}><path d={`M${x - 42} 400 L${x - 34} 1600 L${x} 1690 L${x + 34} 1600 L${x + 42} 400Z`} fill="#1A1312" stroke="#040608" strokeWidth={7} /><path d={`M${x - 22} 420 L${x - 18} 1580 M${x + 6} 420 L${x + 4} 1640`} stroke="#6A8A98" strokeWidth={7} opacity={0.45} /><path d={`M${x - 40} 620 h80 M${x - 40} 640 h80`} stroke="#A8382C" strokeWidth={9} /><circle cx={x} cy={720} r={20} fill="none" stroke={VANG} strokeWidth={7} opacity={0.8} />{nay && <ellipse cx={x} cy={1560} rx={90} ry={26} fill="none" stroke="#9CDCFF" strokeWidth={10} />}{lun && <Quang x={x} y={900} r={150} c="#5CB8FF" k={0.35} />}</g>; })}
    {/* nửa thân trước */}
    {luong && <g><ThanLuong id="qtLx2" P={(t) => [-110 + t * 960, 1360 + Math.cos(t * 17 + f / 10) * 130 - t * 240]} w={(t) => 66 + t * 24} n={110} /><DauLuong x={850} y={1060 + Math.sin(f / 8) * 12} s={1.0} r={-18 + Math.sin(f / 9) * 5} ha={1.4} /></g>}
    {!luong && !lun && <g><ellipse cx={700 + Math.sin(f / 40) * 20} cy={1180} rx={26} ry={16} fill="#E8D040" opacity={0.5 + 0.4 * Math.sin(f / 12)} /><ellipse cx={700 + Math.sin(f / 40) * 20} cy={1180} rx={5} ry={14} fill="#05070A" /></g>}
    {/* đáy bùn */}
    <path d="M-20 1640 Q200 1560 420 1620 Q700 1560 1100 1640 V1940 H-20Z" fill="#2E2418" stroke="#0A0806" strokeWidth={8} />{Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={1690 + rnd(i, 2) * 200} rx={24 + rnd(i, 3) * 50} ry={14} fill="#4A3A28" />)}
    {Array.from({ length: 26 }).map((_, i) => { const t = ((f * (0.9 + rnd(i)) + i * 31) % 180) / 180; return <circle key={i} cx={rnd(i, 4) * 1080 + Math.sin(f / 12 + i) * 10} cy={1660 - t * 1180} r={4 + rnd(i, 5) * 12} fill="none" stroke="#BCE8F8" strokeWidth={3.5} opacity={0.65} />; })}
    {luong && <Quang x={560} y={1150} r={640} c="#48C8A8" k={0.25} />}
  </g>;
};
/* 8. bàn tay bố lúc liệm: ngón trỏ có vệt đỏ */
const TayBo: React.FC = () => {
  const f = useCurrentFrame();
  return <g><rect width={W} height={H} fill="#D8D2C4" />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${-100 + i * 130} 0 Q${40 + i * 110} 900 ${-160 + i * 150} 1920`} stroke="#A8A294" strokeWidth={16} fill="none" opacity={0.4} />)}
    <path d="M-40 700 Q500 560 1120 760 V1500 Q600 1620 -40 1480Z" fill="#F4F1EA" stroke="#A8A294" strokeWidth={7} /><path d="M0 1300 Q500 1400 1080 1280" stroke="#C8C2B4" strokeWidth={14} fill="none" />
    <TayChi x={560} y={1290} s={1.35} r={-58} da="#C8B49C" da2="#8A7860" tay="#EDE8DC" gia do={1} /><Quang x={560} y={1280} r={230 + Math.sin(f / 7) * 20} c="#FF5040" k={0.45} />
    <Nen x={170} y={520} h={190} c="#F4F1EA" /><Nen x={920} y={470} h={190} c="#F4F1EA" /><Khoi x={540} y={500} h={460} c="#8A8478" o={0.3} /><rect width={W} height={H} fill="#1A2238" opacity={0.28} /><Quang x={540} y={560} r={720} c="#FFC070" k={0.3} /><Toi k={0.8} y={55} /></g>;
};
/* 9. bản vẽ bãi cát, cọc tiền */
const BanVe: React.FC = () => (
  <g><Ban c="#8A4A28" d="#5A2A14" /><path d="M60 380 L1020 340 L1050 1420 L30 1460Z" fill="#3A74AE" stroke={LINE} strokeWidth={8} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${60 + i * 76} 376 L${40 + i * 80} 1456 M50 ${440 + i * 80} L1034 ${404 + i * 80}`} stroke="#8CB8E0" strokeWidth={2.5} opacity={0.5} />)}
    <g stroke="#F4FAFF" strokeWidth={7} fill="none"><path d="M80 620 Q300 540 520 640 T1030 580" /><path d="M80 660 Q300 580 520 680 T1030 620" /><path d="M140 800 h360 v300 h-360Z M580 780 l150 -120 l150 120Z M620 1000 l130 -100 l140 100Z" /><path d="M200 1180 h640 v140 h-640Z" strokeDasharray="20 14" /><path d="M900 1130 v-260 l-120 70 M900 870 l90 60" /></g>
    <text x={320} y={930} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#FFD0C0">NHÀ CŨ</text><path d="M180 820 L466 1080 M466 820 L180 1080" stroke="#F05040" strokeWidth={16} /><text x={320} y={1010} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#FFD0C0">phá</text><text x={520} y={1270} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#FFF6D0">BÃI CÁT</text><text x={300} y={580} fontFamily={FONT} fontWeight={700} fontSize={36} fill="#E0F0FF">sông</text>
    <g>{[0, 1, 2, 3, 4].map((i) => <g key={i}><XapTien x={790 - i * 6} y={1520 - i * 34} r={-7} s={0.9} /></g>)}</g><path d="M120 1560 L420 1500" stroke="#E8B030" strokeWidth={30} strokeLinecap="round" /><path d="M420 1500 l54 -10 l-42 30Z" fill="#F4E0C0" stroke={LINE} strokeWidth={4} />
    <Quang x={540} y={800} r={820} c="#FFE0A0" k={0.3} /><Toi k={0.6} /></g>
);
/* 10. phong bì đẩy sang */
const PhongBi: React.FC = () => {
  const f = useCurrentFrame(), x = interpolate(f, [0, 34], [250, 560], clamp);
  return <g><Ban c="#8A4A28" d="#5A2A14" /><path d="M840 460 q-70 -8 -60 -70 q10 -44 74 -44 q68 0 76 44 q10 62 -62 70Z" fill="#8A3A24" stroke={LINE} strokeWidth={6} />{[260, 480].map((a) => <g key={a}><ellipse cx={a} cy={420} rx={80} ry={56} fill="#F4F1EA" stroke={LINE} strokeWidth={6} /><ellipse cx={a} cy={412} rx={58} ry={36} fill="#B87A2A" /></g>)}
    <g transform={`translate(${x} 900) rotate(-5)`}><path d="M-310 -170 H330 V210 H-310Z" fill="#000" opacity={0.3} transform="translate(14 18)" /><rect x={-310} y={-180} width={640} height={380} rx={8} fill="#E8C878" stroke={LINE} strokeWidth={7} /><path d="M-310 -180 L10 40 L330 -180" fill="#D8B460" stroke={LINE} strokeWidth={7} />{[0, 1, 2].map((i) => <rect key={i} x={-240 + i * 12} y={-236 - i * 16} width={480} height={70} fill="#5AA0C8" stroke={LINE} strokeWidth={5} />)}<path d="M-310 -180 H330 V-170 L10 50 L-310 -170Z" fill="#D8B460" /><text x={10} y={150} textAnchor="middle" fontFamily={TAYVIET} fontSize={96} fill="#7A1A14">50 triệu</text></g>
    <g transform={`translate(${x - 310} 960) rotate(-84)`}><TayChi x={0} y={0} s={1.2} da="#C8966E" da2="#8A5A3A" tay="#6A2030" flip /><circle cx={0} cy={-400} r={0} /></g><path d={`M${x - 820} 840 q40 -20 80 0 v170 q-40 20 -80 0Z`} fill={VANG} stroke={LINE} strokeWidth={5} />
    <Quang x={540} y={700} r={800} c="#FFD890" k={0.3} /><Toi k={0.65} /></g>;
};
/* 11, 16. mẩu giấy ba câu */
const BaCau: React.FC<{ uot?: boolean }> = ({ uot }) => {
  const f = useCurrentFrame();
  const hien = (a: number) => (uot ? 1 : interpolate(f, [a, a + 8], [0.12, 1], clamp));
  
  return <g>{uot ? <Chieu lanh /> : <Ban c="#8A4A28" d="#4A2212" />}
    <g transform={`rotate(${uot ? 3 : -2} 540 880)`}><path d="M170 420 L930 400 L950 1370 L160 1390Z" fill="#000" opacity={0.35} transform="translate(18 22)" /><path d="M170 420 L930 400 L950 1370 L880 1378 L860 1352 L820 1384 L160 1390Z" fill="#FBF4DC" stroke={LINE} strokeWidth={6} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M190 ${560 + i * 92} L930 ${544 + i * 92}`} stroke="#A8C4DC" strokeWidth={4} />)}<path d="M270 424 L262 1386" stroke="#E08A80" strokeWidth={4} />
      {[["1. Quan về.", 690, 50], ["2. Đất này hết lộc.", 874, 78], ["3. Ký đi.", 1058, 112]].map(([t, y, a], i) => <text key={i} x={300} y={y as number} fontFamily={TAYVIET} fontSize={88} fill="#1E2E6A" opacity={hien(a as number)}>{t}</text>)}
      {uot && <path d="M300 1262 H850" stroke="#C0221A" strokeWidth={7} strokeDasharray="22 18" opacity={0.35 + 0.35 * Math.abs(Math.sin(f / 9))} />}
    </g>
    {uot && <g><ellipse cx={930} cy={1560} rx={90} ry={26} fill="#B8862E" stroke={LINE} strokeWidth={7} /><g transform="translate(930 1554) scale(2.1)"><Nen x={0} y={0} h={120} tat={26} /></g></g>}
    {!uot && <g><path d="M-40 1180 Q80 1120 200 1170 Q250 1200 214 1240 L120 1260 Q180 1290 150 1330 L-40 1370Z" fill="#F0D2BA" stroke={LINE} strokeWidth={7} /><path d="M1120 1120 Q980 1080 880 1140 Q840 1180 880 1210 L980 1210 Q920 1250 950 1300 L1120 1340Z" fill="#F0D2BA" stroke={LINE} strokeWidth={7} /><path d="M90 1180 l-26 16 M960 1150 l26 14" stroke="#B88A64" strokeWidth={6} /><path d="M-40 1100 L30 1090 L40 1400 L-40 1420Z M1120 1060 L1050 1070 L1040 1370 L1120 1380Z" fill="#1E1B26" stroke={LINE} strokeWidth={6} /></g>}
    <Quang x={540} y={760} r={760} c={uot && f > 26 ? "#5CE0D8" : "#FFD890"} k={0.28} /><Toi k={0.72} /></g>;
};
/* 18. nến quanh sập tắt lần lượt, mỗi ngọn bốc một sợi hơi trắng; sau là gấu áo lam rồng, không có gió */
const NenTat: React.FC = () => {
  const f = useCurrentFrame(), X = [130, 335, 540, 745, 950], con = X.filter((_, i) => f < 22 + i * 32).length;
  return <g><rect width={W} height={H} fill="#0A1A22" />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 120} 0 V1200`} stroke="#061016" strokeWidth={14} />)}
    {/* màn lam rủ im phăng phắc */}<path d="M0 0 H250 Q210 620 90 1180 H0Z M1080 0 H830 Q870 620 990 1180 H1080Z" fill="#1A3E78" stroke={VANG_D} strokeWidth={10} />{[60, 130, 200].map((x) => <path key={x} d={`M${x} 0 Q${x - 10} 560 ${x * 0.4} 1120 M${1080 - x} 0 Q${1090 - x} 560 ${1080 - x * 0.4} 1120`} stroke="#0A1A38" strokeWidth={10} fill="none" opacity={0.5} />)}
    {/* thân áo rồng lù lù ngồi giữa, chỉ thấy từ ngực xuống */}
    <path d="M330 -20 Q250 420 170 1010 Q540 1080 910 1010 Q830 420 750 -20Z" fill={LAM} stroke={LINE} strokeWidth={11} /><path d="M540 -20 V1040" stroke={LAM_D} strokeWidth={12} /><path d="M176 960 Q540 1030 904 960 L910 1010 Q540 1080 170 1010Z" fill={VANG} stroke={LINE} strokeWidth={8} /><path d="M182 930 q36 -34 72 4 t72 8 t72 6 t72 4 t72 0 t72 -2 t72 -6 t72 -8 t72 -10 t40 -6" stroke="#F4F8FF" strokeWidth={13} fill="none" /><g transform="translate(540 300) scale(6)"><HoPhu /></g><path d="M300 620 q70 -90 140 0 q50 110 -60 140 q-100 30 -60 130 M780 620 q-70 -90 -140 0 q-50 110 60 140 q100 30 60 130" stroke={VANG} strokeWidth={22} fill="none" strokeLinecap="round" /><rect width={W} height={1100} fill="#04141C" opacity={0.28} />
    {/* mép sập son */}<rect x={-20} y={1010} width={1120} height={70} fill="#B0281E" stroke={LINE} strokeWidth={9} /><path d="M0 1028 H1080" stroke={VANG} strokeWidth={10} /><rect x={-20} y={1080} width={1120} height={180} fill="#6A1812" stroke={LINE} strokeWidth={9} /><path d="M20 1170 q40 -44 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke={VANG_D} strokeWidth={11} fill="none" /><rect y={1260} width={W} height={660} fill="#2E484E" />{Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M0 ${1280 + i * 30} H1080`} stroke="#000" strokeWidth={3} opacity={0.2} />)}
    {X.map((x, i) => <g key={x}><ellipse cx={x} cy={1392} rx={84} ry={24} fill="#B8862E" stroke={LINE} strokeWidth={7} /><g transform={`translate(${x} 1386) scale(2.3)`}><Nen x={0} y={0} h={150} tat={22 + i * 32} /></g></g>)}
    <rect width={W} height={H} fill="#02080E" opacity={0.36 - con * 0.07} /><Toi k={0.55 + (5 - con) * 0.05} y={56} /></g>;
};
/* 19, 27. mặt giá giả cúi sát (nghiêng sang mẹ); gan = chính diện, há miệng gào */
const MatTa: React.FC<{ gan?: boolean }> = ({ gan }) => {
  const f = useCurrentFrame(), noi = Math.max(0, Math.sin(f / 2.8)) * (0.5 + 0.5 * Math.sin(f / 7.3)), m = gan ? 40 + noi * 60 : 10 + noi * 34;
  return <g><rect width={W} height={H} fill="#061A22" />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 120} 0 V1920`} stroke="#0A2830" strokeWidth={40} />)}<Quang x={540} y={700} r={820} c="#3EB8B0" k={0.4} />
    <g transform={gan ? `translate(540 800) scale(1.16) rotate(${Math.sin(f / 13) * 4})` : `translate(420 780) rotate(${14 + Math.sin(f / 21) * 2})`}>
      {/* khăn xếp, cổ áo rồng */}
      <path d="M-420 900 Q-400 500 -150 470 L150 470 Q400 500 430 900Z" fill={LAM_D} stroke={LINE} strokeWidth={10} /><path d="M-170 440 L0 720 L170 440" stroke={VANG} strokeWidth={46} fill="none" /><path d="M-120 440 L0 640 L120 440Z" fill="#D8E4DC" stroke={LINE} strokeWidth={6} /><rect x={-84} y={330} width={168} height={170} fill="#A8C4B4" stroke={LINE} strokeWidth={9} />
      <ellipse rx={330} ry={380} fill="#BCD4C4" stroke={LINE} strokeWidth={12} /><path d="M180 -300 Q380 0 170 320 Q300 0 180 -300Z" fill="#1E4A50" opacity={0.35} /><path d="M-300 120 Q-240 260 -130 310 M300 120 Q240 260 130 310" stroke="#5E8A84" strokeWidth={10} fill="none" />
      {/* mạch xanh, vảy ẩn dưới da */}
      <path d="M-280 -40 q60 30 40 90 q50 10 40 70 M290 -60 q-60 40 -34 100 q-50 16 -30 80" stroke="#3E7A80" strokeWidth={7} fill="none" opacity={0.7} />{Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${(i % 2 ? 1 : -1) * (190 + rnd(i) * 90)} ${40 + rnd(i, 2) * 180} q16 20 34 0`} stroke="#2E5A60" strokeWidth={6} fill="none" opacity={0.6} />)}
      <path d="M-350 -140 Q-390 -420 -190 -480 Q0 -540 190 -480 Q390 -420 350 -140 Q0 -320 -350 -140Z" fill={LAM} stroke={LINE} strokeWidth={10} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-346 + i * 22} ${-210 - i * 62} Q0 ${-380 - i * 48} ${346 - i * 22} ${-210 - i * 62}`} stroke={i % 2 ? LAM_L : LAM_D} strokeWidth={14} fill="none" />)}<path d="M-350 -146 Q0 -328 350 -146" stroke={VANG} strokeWidth={26} fill="none" /><path d="M0 -430 L44 -340 L0 -250 L-44 -340Z" fill={VANG} stroke={LINE} strokeWidth={7} />
      {/* mắt con ngươi dọc, không chớp */}
      {[-140, 140].map((x) => <g key={x}><ellipse cx={x} cy={-20} rx={112} ry={104} fill="#2E5A58" opacity={0.5} /><ellipse cx={x} cy={-24} rx={92} ry={84} fill="#DCE070" stroke={LINE} strokeWidth={11} /><ellipse cx={x} cy={-24} rx={92} ry={84} fill="none" stroke="#7A8A20" strokeWidth={16} opacity={0.4} />{Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * 6.28; return <path key={i} d={`M${x + Math.cos(a) * 30} ${-24 + Math.sin(a) * 30} L${x + Math.cos(a) * 74} ${-24 + Math.sin(a) * 68}`} stroke="#9AA830" strokeWidth={5} />; })}<ellipse cx={x + Math.sin(f / 24) * 8} cy={-24} rx={14} ry={72} fill="#05080A" /><ellipse cx={x - 34} cy={-60} rx={16} ry={12} fill="#fff" opacity={0.9} /></g>)}
      <path d="M-240 -128 Q-140 -160 -40 -110 M240 -128 Q140 -160 40 -110" stroke={LINE} strokeWidth={18} fill="none" strokeLinecap="round" /><path d="M-18 60 Q-40 124 -10 130 M18 60 Q40 124 10 130" stroke="#5E8A84" strokeWidth={9} fill="none" />
      {/* miệng rộng quá mang tai, răng nhọn */}
      {(() => { const r = gan ? 318 : 236, e = gan ? 70 : 140; return <g><path d={`M${-r} ${e} Q${-r * 0.5} ${196} 0 196 Q${r * 0.5} 196 ${r} ${e} Q${r * 0.72} ${222 + m * 1.7} 0 ${220 + m * 2} Q${-r * 0.72} ${222 + m * 1.7} ${-r} ${e}Z`} fill="#12080C" stroke={LINE} strokeWidth={11} strokeLinejoin="round" />{Array.from({ length: gan ? 13 : 9 }).map((_, i, A) => { const n = A.length, x = (-0.8 + (1.6 * i) / (n - 1)) * r, y = 194 - Math.pow(Math.abs(x) / r, 2.2) * (196 - e); return <path key={i} d={`M${x - 15} ${y - 2} l15 ${24 + m * 0.45} l15 -${24 + m * 0.45}Z`} fill="#E8F0DC" stroke={LINE} strokeWidth={4} />; })}<path d={`M${-r - 8} ${e - 24} q-14 22 8 40 M${r + 8} ${e - 24} q14 22 -8 40`} stroke={LINE} strokeWidth={9} fill="none" /></g>; })()}
    </g>
    {!gan && <g>{/* mẹ: nghiêng, nhỏ lại ở góc phải, tờ giấy */}<g transform="translate(960 1290)"><path d="M-190 640 Q-200 190 0 150 Q190 190 230 640Z" fill="#6B4630" stroke={LINE} strokeWidth={9} /><circle cx={0} cy={0} r={160} fill="#DDB694" stroke={LINE} strokeWidth={9} /><path d="M-160 -10 Q-180 -190 0 -196 Q180 -190 164 0 Q80 -110 -60 -96 Q-130 -80 -160 -10Z" fill="#CFCAC2" stroke={LINE} strokeWidth={8} /><path d="M-166 -60 Q0 -130 166 -60 L164 -14 Q0 -86 -164 -14Z" fill="#F4F1EA" stroke={LINE} strokeWidth={6} /><circle cx={-76} cy={20} r={17} fill={LINE} /><circle cx={-70} cy={14} r={5} fill="#fff" /><circle cx={20} cy={20} r={17} fill={LINE} /><circle cx={26} cy={14} r={5} fill="#fff" /><path d="M-104 -24 q26 -18 48 -2 M0 -26 q26 -14 48 6" stroke={LINE} strokeWidth={8} fill="none" /><ellipse cx={-30} cy={88} rx={18} ry={22} fill="#7A2E3A" stroke={LINE} strokeWidth={6} /><path d="M-110 70 q-10 30 10 50 M60 64 q14 30 -6 54" stroke="#A87A58" strokeWidth={6} fill="none" /></g></g>}
    <Toi k={0.8} y={42} /></g>;
};
/* 20. đồng hồ 3 giờ 10 */
const DongHo: React.FC = () => {
  const f = useCurrentFrame(), kim = (h: number) => (h * Math.PI) / 6 - Math.PI / 2;
  return <g><rect width={W} height={H} fill="#1E1210" />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 120} 0 V1920`} stroke="#140A08" strokeWidth={10} />)}<Quang x={540} y={760} r={760} c="#FFB050" k={0.35} />
    <path d="M250 420 Q260 240 540 210 Q820 240 830 420 V1370 Q540 1470 250 1370Z" fill="#6A3418" stroke={LINE} strokeWidth={12} /><path d="M290 440 Q300 290 540 262 Q780 290 790 440 V1330 Q540 1410 290 1330Z" fill="#4A2210" stroke={VANG_D} strokeWidth={9} /><path d="M460 210 q80 -90 160 0" fill={VANG} stroke={LINE} strokeWidth={8} />
    <circle cx={540} cy={690} r={232} fill="#F8F0D8" stroke={VANG} strokeWidth={22} /><circle cx={540} cy={690} r={246} fill="none" stroke={LINE} strokeWidth={6} />{Array.from({ length: 12 }).map((_, i) => { const a = kim(i + 1); return <text key={i} x={540 + Math.cos(a) * 178} y={690 + Math.sin(a) * 178 + 19} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill={LINE}>{i + 1}</text>; })}
    <path d={`M540 690 L${540 + Math.cos(kim(3.17)) * 112} ${690 + Math.sin(kim(3.17)) * 112}`} stroke={LINE} strokeWidth={20} strokeLinecap="round" /><path d={`M540 690 L${540 + Math.cos(kim(2 + f / 1800)) * 166} ${690 + Math.sin(kim(2 + f / 1800)) * 166}`} stroke={LINE} strokeWidth={12} strokeLinecap="round" /><path d={`M540 690 L${540 + Math.cos(Math.floor(f / 30) * 0.105) * 180} ${690 + Math.sin(Math.floor(f / 30) * 0.105) * 180}`} stroke={DO} strokeWidth={5} /><circle cx={540} cy={690} r={17} fill={VANG} stroke={LINE} strokeWidth={5} />
    <g transform={`rotate(${Math.sin((f / 30) * Math.PI) * 13} 540 960)`}><path d="M540 960 V1210" stroke={VANG} strokeWidth={12} /><circle cx={540} cy={1230} r={62} fill={VANG} stroke={LINE} strokeWidth={8} /><circle cx={522} cy={1212} r={20} fill={VANG_L} opacity={0.8} /></g>
    <path d="M300 1000 H780" stroke={VANG_D} strokeWidth={6} /><path d="M700 300 L790 500 L790 1000 L640 300Z" fill="#fff" opacity={0.07} />
    {/* nước đã vào tới chân vách */}
    <Song y={1640} c1="#2A6480" c2="#081C28" n={14} manh={1.4} /><Toi k={0.6} y={40} /></g>;
};
/* 21. ngón tay chấm mực hạ dần xuống ô ký */
const TayMuc: React.FC = () => {
  const f = useCurrentFrame(), y = interpolate(f, [0, 100], [900, 1096], clamp), run = Math.sin(f * 1.3) * 4;
  return <g><Chieu lanh /><To x={540} y={900} w={860} h={1240} r={2} tua="GIẤY BÁN ĐẤT" phu="thửa số 7, khúc sông xoáy" n={9}><text x={0} y={120} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={DO}>ĐIỂM CHỈ TẠI ĐÂY</text><rect x={-130} y={150} width={260} height={230} fill="#F4E4D0" stroke={DO} strokeWidth={8} strokeDasharray="20 12" /></To>
    <ellipse cx={540} cy={1150} rx={interpolate(y, [900, 1096], [30, 90])} ry={interpolate(y, [900, 1096], [12, 36])} fill="#000" opacity={0.35} /><TayChi x={540 + run} y={y} s={1.5} r={4} gia da="#DDB694" do={1} />{f % 70 > 50 && <path d={`M${540} ${y + 10 + (f % 70 - 50) * 6} q-10 24 0 30 q10 -6 0 -30Z`} fill={DO} />}<Quang x={540} y={1150} r={420} c="#FF5A48" k={0.25} /><Toi k={0.8} y={55} /></g>;
};
/* 28. tờ di chúc kẹp dưới tờ bán đất, dấu tay đỏ */
const DiChuc: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [4, 40], [0, 1], clamp);
  return <g><Ban c="#1E3A4E" d="#0E2230" /><To x={540} y={920} w={800} h={1140} r={-2} tua="DI CHÚC" phu="để lại đất cho con cả" n={8}><VanTay x={170} y={360} s={2.5} r={10} /><text x={-190} y={340} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={LINE}>NGƯỜI ĐỂ LẠI</text><text x={-190} y={396} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#5A5464">(điểm chỉ)</text></To>
    <g transform={`translate(${-900 * k} ${120 * k}) rotate(${-16 * k} 540 900)`}><To x={540} y={900} w={830} h={1180} r={2} tua="GIẤY BÁN ĐẤT" n={10} /></g>
    <Quang x={720} y={1270} r={330 + Math.sin(f / 8) * 24} c="#6CC8FF" k={0.55 * k} />{/* hơi lạnh bốc từ dấu tay */}{k > 0.6 && <Khoi x={712} y={1230} h={420} c="#BCE8FF" o={0.5} />}
    <g transform="translate(850 1420) rotate(128)"><TayChi x={0} y={0} s={1.05} da="#B98458" da2="#7A5234" tay="#4E90B4" /></g><Toi k={0.75} y={52} /></g>;
};
/* 29. hồi tưởng: anh Khang (bóng lưng) nắm tay bố ấn xuống giấy. Không thấy mặt bố. */
const HoiTuong: React.FC = () => {
  const f = useCurrentFrame(), an = interpolate(f, [8, 40], [-70, 0], clamp);
  return <g><rect width={W} height={H} fill="#5E807C" /><rect x={0} y={0} width={W} height={760} fill="#48686A" /><rect x={120} y={160} width={300} height={420} fill="#12263C" stroke={LINE} strokeWidth={12} /><circle cx={330} cy={280} r={40} fill="#F2EFD8" /><path d="M270 160 v420 M120 370 h300" stroke={LINE} strokeWidth={9} />
    <path d={`M820 0 L1090 0 V1000 Q940 960 850 1010 Q800 500 820 0Z`} fill="#5E94A0" stroke={LINE} strokeWidth={8} />{[880, 950, 1020].map((x) => <path key={x} d={`M${x} 0 Q${x + 12} 500 ${x} 980`} stroke="#3A6470" strokeWidth={10} fill="none" />)}
    {/* giường, chăn trắng */}
    <path d="M-40 1060 Q400 900 1120 1020 V1940 H-40Z" fill="#E8EEEA" stroke={LINE} strokeWidth={9} /><path d="M-40 1260 Q420 1120 1120 1230 M100 1560 Q500 1420 1120 1530" stroke="#B8CCC8" strokeWidth={14} fill="none" />
    {/* bóng lưng anh Khang */}
    <path d="M220 1120 Q210 560 420 500 L640 500 Q830 570 800 1120Z" fill="#3A1420" stroke={LINE} strokeWidth={11} /><circle cx={530} cy={330} r={178} fill="#120E14" stroke={LINE} strokeWidth={11} /><path d="M360 340 q-30 10 -20 60 M700 340 q30 10 20 60" stroke="#8A6044" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M470 494 L590 494 L604 520 H456Z" fill="#8A6044" stroke={LINE} strokeWidth={8} /><path d="M450 516 Q530 560 612 516" stroke={VANG} strokeWidth={13} fill="none" /><path d="M530 560 V1100" stroke="#1E0A12" strokeWidth={10} />
    {/* tờ giấy, hai bàn tay */}
    <To x={560} y={1440} w={620} h={420} r={-5} tua="DI CHÚC" n={2}>{f > 42 && <VanTay x={150} y={96} s={1.3} />}</To>
    <g transform={`translate(0 ${an})`}><TayChi x={700} y={1530} s={0.95} r={22} da="#C8B49C" da2="#8A7860" tay="#D8E4E0" gia do={1} /><path d="M480 1080 Q640 1010 800 1150 Q860 1210 830 1270 Q760 1330 690 1290 Q640 1250 640 1210 Q560 1190 480 1230Z" fill="#B8865E" stroke={LINE} strokeWidth={10} /><path d="M700 1200 q60 20 96 -6 M690 1236 q60 22 120 0 M700 1268 q50 14 100 2" stroke="#7A5234" strokeWidth={7} fill="none" /><path d="M300 820 Q320 1080 480 1080 L490 1236 Q240 1220 210 900Z" fill="#3A1420" stroke={LINE} strokeWidth={10} /></g>
    <rect width={W} height={H} fill="#0A1A2A" opacity={0.42} /><Quang x={640} y={1400} r={480} c="#D8FFF0" k={0.4} /><Toi k={0.88} y={60} />{f < 5 && <rect width={W} height={H} fill="#fff" opacity={0.8 - f * 0.16} />}</g>;
};
/* 31. phong bì ném xuống chiếu, tiền văng */
const PhongBiNem: React.FC = () => {
  const f = useCurrentFrame(), t = interpolate(f, [0, 12], [0, 1], clamp), nay = f > 12 ? Math.abs(Math.sin((f - 12) / 5)) * Math.max(0, 40 - (f - 12) * 2) : 0;
  return <g><Chieu lanh />{[0, 1, 2, 3, 4, 5, 6].map((i) => { const k = interpolate(f, [11, 34], [0, 1], clamp), a = i * 0.9 + 0.3; return k > 0 ? <XapTien key={i} x={540 + Math.cos(a) * 380 * k} y={980 + Math.sin(a) * 420 * k - Math.sin(k * Math.PI) * 160} r={i * 47 + k * 60} s={0.8} /> : null; })}
    <g transform={`translate(540 ${-300 + 1260 * t * t - nay}) rotate(${-70 + 62 * t}) scale(${1.5 - 0.35 * t})`}><rect x={-310} y={-180} width={640} height={380} rx={8} fill="#E8C878" stroke={LINE} strokeWidth={8} /><path d="M-310 -180 L10 -330 L330 -180 L10 40Z" fill="#D8B460" stroke={LINE} strokeWidth={8} />{[0, 1, 2].map((i) => <rect key={i} x={-230 + i * 14} y={-214 - i * 20} width={460} height={70} fill="#5AA0C8" stroke={LINE} strokeWidth={5} />)}<path d="M-310 -180 L10 50 L330 -180 V200 H-310Z" fill="#E8C878" stroke={LINE} strokeWidth={8} /><text x={10} y={160} textAnchor="middle" fontFamily={TAYVIET} fontSize={96} fill="#7A1A14">50 triệu</text></g>
    {f > 11 && f < 30 && <ellipse cx={540} cy={1150} rx={200 + (f - 11) * 26} ry={60 + (f - 11) * 8} fill="none" stroke="#DDF8F8" strokeWidth={14} opacity={1 - (f - 11) / 19} />}<rect width={W} height={H} fill="#04202A" opacity={0.2} /><Quang x={540} y={960} r={700} c="#FFD890" k={0.3} /><Toi k={0.75} y={50} /></g>;
};
/* 32. đầu thuồng luồng trườn ra khỏi áo rồng rách */
const DauLuongCan: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [0, 60], [-190, 0], clamp);
  return <g><rect width={W} height={H} fill="#08161C" /><Chieu lanh /><rect width={W} height={H} fill="#061820" opacity={0.72} /><Quang x={600} y={760} r={820} c="#48C8A8" k={0.42} />
    {/* áo rồng rách nằm dưới */}
    <path d="M-40 1280 Q200 1120 420 1240 L520 1160 L600 1290 L760 1200 L860 1330 Q1000 1300 1120 1390 V1940 H-40Z" fill={LAM_D} stroke={LINE} strokeWidth={10} /><path d="M-40 1290 Q200 1130 420 1250 M520 1170 L600 1300 M760 1210 L860 1340" stroke={VANG} strokeWidth={16} fill="none" /><g transform="translate(250 1560) scale(4.6)"><HoPhu /></g><path d="M600 1500 q90 -90 170 0 q60 130 -80 150 q-130 40 -70 160" stroke={VANG} strokeWidth={24} fill="none" strokeLinecap="round" />
    <g transform={`translate(${k} ${-k * 0.4})`}><ThanLuong id="qtLd" P={(t) => [-160 + Math.sin(t * 3.6 + f / 22) * 150 + t * 640, 1640 - t * 860]} w={(t) => 190 - t * 46} n={52} /><DauLuong x={470} y={800} s={2.05} r={-6 + Math.sin(f / 12) * 4} ha={1.5} /></g>
    {Array.from({ length: 24 }).map((_, i) => { const t = ((f * 1.3 + i * 19) % 70) / 70; return <path key={i} d={`M${rnd(i) * 1080} ${200 + t * 1500} q-9 24 0 30 q9 -6 0 -30Z`} fill="#8FD4DC" opacity={0.7} />; })}<Toi k={0.7} y={42} /></g>;
};
/* 34. long đao gỗ trên ban thờ */
const DaoGo: React.FC = () => {
  const f = useCurrentFrame();
  return <g><rect width={W} height={H} fill="#16242A" />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 120} 0 V1920`} stroke="#0C161A" strokeWidth={12} />)}<path d="M0 0 H330 Q280 700 120 1300 H0Z M1080 0 H750 Q800 700 960 1300 H1080Z" fill="#16386E" stroke={VANG_D} strokeWidth={10} /><Quang x={540} y={700} r={760} c="#FFB050" k={0.4} />
    <g transform="translate(540 1030) scale(3.7)"><LongDaoNho /></g>
    {/* giá gỗ, mép ban, nến lam */}
    <path d="M340 1060 H740 V1130 H340Z M400 1130 V1440 M680 1130 V1440" fill="#7A4A2C" stroke={LINE} strokeWidth={9} /><rect x={-20} y={1400} width={1120} height={60} fill="#B0281E" stroke={LINE} strokeWidth={8} /><path d="M0 1414 H1080" stroke={VANG} strokeWidth={9} /><rect x={-20} y={1460} width={1120} height={480} fill="#5A120E" stroke={LINE} strokeWidth={8} /><g transform="translate(540 1690) scale(4)"><HoPhu /></g><Nen x={170} y={1400} h={190} lanh /><Nen x={910} y={1400} h={190} lanh /><Nen x={290} y={1400} h={120} lanh g={false} /><Nen x={800} y={1400} h={120} lanh g={false} />
    <path d={`M${560 + interpolate(f % 80, [0, 40], [-30, 60], clamp)} ${640 - interpolate(f % 80, [0, 40], [0, 520], clamp)} l26 0`} stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={f % 80 < 40 ? 0.8 : 0} /><Toi k={0.7} y={40} /></g>;
};
/* 35. bàn tay áo lam nắm lấy cây đao */
const TayCamDao: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [0, 16], [620, 0], clamp);
  return <g><defs><linearGradient id="qtTcd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A1E40" /><stop offset="100%" stopColor="#2E78B8" /></linearGradient></defs><rect width={W} height={H} fill="url(#qtTcd)" />{Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * 6.283 + f / 120; return <path key={i} d={`M480 900 L${480 + Math.cos(a) * 1500} ${900 + Math.sin(a) * 1500} L${480 + Math.cos(a + 0.16) * 1500} ${900 + Math.sin(a + 0.16) * 1500}Z`} fill="#9CDCFF" opacity={0.1} />; })}<Quang x={480} y={900} r={800} c="#7CCCFF" k={0.85} />
    <g transform="translate(480 960) rotate(8)"><rect x={-44} y={-1200} width={88} height={2600} rx={20} fill="#A8261E" stroke={LINE} strokeWidth={10} /><rect x={-24} y={-1200} width={18} height={2600} fill="#F08A70" opacity={0.6} />{[-620, -330, 330, 620].map((y) => <g key={y}><rect x={-56} y={y} width={112} height={64} rx={10} fill={VANG} stroke={LINE} strokeWidth={8} /><path d={`M-44 ${y + 32} h88`} stroke={VANG_D} strokeWidth={8} strokeDasharray="14 10" /></g>)}</g>
    <g transform={`translate(${k} ${k * 0.3})`}>
      {/* ống tay áo ngự */}
      <path d="M700 760 Q900 640 1180 560 V1440 Q920 1340 690 1180Z" fill={LAM} stroke={LINE} strokeWidth={12} /><path d="M660 740 L780 700 Q830 960 770 1230 L650 1190 Q690 960 660 740Z" fill={VANG} stroke={LINE} strokeWidth={10} /><path d="M716 740 q50 60 4 120 t6 120 t-2 120 t-10 110" stroke="#B02A22" strokeWidth={16} fill="none" /><path d="M880 780 q90 -80 150 10 q30 120 -80 130 q-110 30 -50 150 q90 70 170 -10" stroke={VANG} strokeWidth={24} fill="none" strokeLinecap="round" />
      {/* nắm tay */}
      <path d="M690 800 Q560 740 420 790 Q340 830 350 900 Q330 960 356 1010 Q340 1070 380 1110 Q400 1170 480 1170 Q600 1190 690 1130Z" fill="#F0D2B4" stroke={LINE} strokeWidth={12} />{[880, 966, 1056].map((y, i) => <path key={y} d={`M${356 + i * 8} ${y} Q460 ${y + 24} 560 ${y - 6}`} stroke={LINE} strokeWidth={9} fill="none" />)}<path d="M640 850 Q540 860 520 930 Q530 980 590 960 Q650 940 690 960" fill="#F0D2B4" stroke={LINE} strokeWidth={10} /><circle cx={420} cy={930} r={0} /><path d="M396 836 q40 -20 80 -14" stroke="#fff" strokeWidth={12} opacity={0.6} fill="none" strokeLinecap="round" /><rect x={470} y={1020} width={70} height={44} rx={10} fill="#58D0C0" stroke={VANG} strokeWidth={10} />
    </g>
    {Array.from({ length: 26 }).map((_, i) => { const t = ((f * 1.2 + i * 17) % 80) / 80; return <circle key={i} cx={rnd(i) * 1080} cy={1900 - t * 1800} r={5 + rnd(i, 2) * 13} fill="#DDF4FF" opacity={0.85 * (1 - t)} />; })}</g>;
};
/* 36. gương mặt Quan */
const MatQuan: React.FC = () => {
  const f = useCurrentFrame();
  return <g><rect width={W} height={H} fill="#0A1E40" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${((i * 230 + f * 0.6) % 1700) - 340} ${80 + (i % 4) * 170} q60 -110 190 -70 q90 -100 220 -14 q130 -30 130 74 q70 30 16 90 q-280 56 -550 14 q-74 -30 -6 -94Z`} fill={i % 2 ? "#1C3C66" : "#12294E"} opacity={0.85} />)}<QuanTuanTranh x={540} y={3090 + Math.sin(f / 26) * 8} s={2.2} /><path d="M0 1560 Q270 1480 540 1550 Q810 1480 1080 1560 V1920 H0Z" fill="#0A2A4C" opacity={0.75} />
    {Array.from({ length: 24 }).map((_, i) => { const t = ((f * 0.9 + i * 17) % 90) / 90; return <circle key={i} cx={rnd(i) * 1080} cy={1800 - t * 1500} r={4 + rnd(i, 2) * 8} fill="#DDF4FF" opacity={0.7 * (1 - t)} />; })}</g>;
};
/* 38. hộp mực đổ, mực bò lên tay anh Khang */
const MucBo: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [4, 66], [0, 1], clamp);
  return <g><Chieu lanh /><path d="M-40 1400 Q500 1300 1120 1420 V1940 H-40Z" fill="#12404E" opacity={0.5} /><g transform="translate(230 1260) rotate(24)"><HopMuc x={0} y={0} s={1.5} /></g>
    {/* dòng mực như sợi chỉ bò về đầu ngón */}
    {[0, 1, 2].map((i) => <path key={i} d={`M300 ${1280 + i * 20} Q${420} ${1400 - i * 50} 520 ${1290 + i * 14} T680 ${1130 + i * 8}`} stroke={DO} strokeWidth={26 - i * 7} fill="none" strokeLinecap="round" strokeDasharray="620" strokeDashoffset={620 * (1 - Math.min(1, k * 1.5))} />)}
    <g transform="translate(690 1120) rotate(52)"><TayChi x={0} y={0} s={1.45} da="#C8966E" da2="#8A5A3A" tay="#6A2030" flip do={Math.max(0, k * 1.6 - 0.6)} /></g>{k > 0.7 && <g opacity={(k - 0.7) * 3.3}><VanTay x={470} y={1490} s={1.5} r={-20} /><VanTay x={720} y={1500} s={1.4} r={14} /></g>}<Quang x={690} y={1100} r={480} c="#FF4A38" k={0.4 * k} /><Quang x={200} y={300} r={800} c="#5CB8FF" k={0.4} /><Toi k={0.75} y={56} /></g>;
};
/* 39. tờ bán đất trắng tinh trong nắng sớm */
const GiayTrang: React.FC = () => {
  const f = useCurrentFrame(), chu = interpolate(f, [6, 44], [1, 0], clamp);
  return <g><Ban c="#A86A3C" d="#7A4624" /><path d="M-40 200 L1120 -60 V620 L-40 1100Z" fill="#FFE8B0" opacity={0.35} /><path d="M-40 1300 L1120 820 V1180 L-40 1720Z" fill="#FFE8B0" opacity={0.28} /><To x={540} y={860} w={800} h={1080} r={-3} c="#FFFDF4" tua="GIẤY BÁN ĐẤT" phu="4.000.000.000 đồng" n={10} dong={chu} />{Array.from({ length: 22 }).map((_, i) => { const t = interpolate(f, [8 + i, 60 + i * 1.5], [0, 1], clamp); return <path key={i} transform={`translate(${250 + rnd(i) * 600 + Math.sin(f / 10 + i) * 20} ${620 + rnd(i, 2) * 560 - t * 640}) rotate(${f * 3 + i * 30})`} d="M-22 0 h44" stroke="#6A6474" strokeWidth={8} opacity={t > 0 && t < 1 ? 1 - t : 0} />; })}
    <HopMuc x={870} y={1500} s={1.1} r={8} /><Quang x={240} y={260} r={900} c="#FFF0C0" k={0.75} /><Toi k={0.35} y={48} c="#4A2A10" /></g>;
};
/* 41. thành bể, tay nắm cửa: chạm đâu ra dấu đấy */
const VanTayCan: React.FC = () => {
  const f = useCurrentFrame();
  const tay = interpolate(f, [0, 14, 22, 40], [-260, 0, 0, -330], clamp);
  return <g><rect width={W} height={H} fill="#A8C0C4" /><rect x={90} y={0} width={900} height={1920} fill="#E4E8E4" stroke={LINE} strokeWidth={12} /><rect x={170} y={120} width={740} height={620} fill="#8CB4C4" stroke={LINE} strokeWidth={9} /><path d="M240 700 L620 140 M420 720 L860 200" stroke="#fff" strokeWidth={30} opacity={0.35} /><rect x={170} y={860} width={740} height={940} fill="#D4DAD6" stroke={LINE} strokeWidth={9} /><rect x={760} y={800} width={110} height={260} rx={18} fill="#C8A040" stroke={LINE} strokeWidth={8} /><path d="M815 900 H560 q-30 0 -30 26 q0 26 30 26 H815Z" fill="#E8C458" stroke={LINE} strokeWidth={8} />
    {[[330, 330, 3, -14, 0], [640, 480, 3, 18, 12], [420, 1150, 3.3, 6, 20], [700, 1330, 3, -24, 30], [320, 1540, 2.8, 16, 40], [600, 926, 1.3, 90, 0]].map(([x, y, s, r, a], i) => <g key={i} opacity={interpolate(f, [a, a + 6], [0, 1], clamp)}><VanTay x={x} y={y} s={s} r={r} /></g>)}
    <TayChi x={430} y={1170 + tay} s={1.35} r={-24} da="#C8966E" da2="#8A5A3A" tay="#6A2030" do={1} /><Toi k={0.5} y={50} /></g>;
};
/* 41. so hai dấu: tờ di chúc và thành bể, cùng vết sẹo */
const SoVan: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [10, 40], [300, 0], clamp);
  return <g><Ban c="#4A2A1C" d="#2A140C" />
    <g transform={`translate(${-k} 0)`}><To x={300} y={800} w={470} h={760} r={-4} tua="DI CHÚC" n={2} /><VanTay x={300} y={860} s={4.4} r={0} /></g>
    <g transform={`translate(${k} 0)`}><g transform="translate(790 820) rotate(4)"><rect x={-230} y={-380} width={460} height={760} rx={14} fill="#A8ACA0" stroke={LINE} strokeWidth={8} /><path d="M-230 -190 h460 M-230 0 h460 M-230 190 h460 M0 -380 v190 M-110 -190 v190 M90 0 v190" stroke="#84887C" strokeWidth={7} /></g><VanTay x={790} y={860} s={4.4} r={0} /></g>
    {k < 4 && <g><path d="M330 1090 Q545 1230 770 1090" stroke={VANG} strokeWidth={11} fill="none" strokeDasharray="22 14" strokeDashoffset={-f} /><circle cx={300} cy={834} r={96} fill="none" stroke={VANG} strokeWidth={12} /><circle cx={790} cy={834} r={96} fill="none" stroke={VANG} strokeWidth={12} /></g>}
    <text x={300} y={1290} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#FFE9C2">TAY BỐ</text><text x={780} y={1290} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#FFE9C2">TAY ANH KHANG</text><Quang x={540} y={800} r={760} c="#FFD890" k={0.3} /><Toi k={0.7} y={45} /></g>;
};
/* 42. ba vật: cốc nước, tay lái, hợp đồng */
const BaVat: React.FC = () => {
  const f = useCurrentFrame(), v = (i: number) => interpolate(f, [i * 14, i * 14 + 9], [80, 0], clamp), o = (i: number) => interpolate(f, [i * 14, i * 14 + 7], [0, 1], clamp);
  return <g><rect width={W} height={H} fill="#1A1420" />
    <g opacity={o(0)} transform={`translate(${-v(0)} 0)`}><rect x={40} y={150} width={480} height={640} fill="#C89A5C" stroke={LINE} strokeWidth={10} /><rect x={40} y={590} width={480} height={200} fill="#8A5A30" /><path d="M170 300 L390 300 L360 680 L200 680Z" fill="#DDF0F8" opacity={0.9} stroke={LINE} strokeWidth={8} /><path d="M180 420 L380 420 L360 676 L200 676Z" fill="#8CC8E0" opacity={0.8} /><VanTay x={280} y={530} s={2} r={8} /></g>
    <g opacity={o(1)} transform={`translate(${v(1)} 0)`}><rect x={560} y={150} width={480} height={640} fill="#8CB8D4" stroke={LINE} strokeWidth={10} /><path d="M560 520 Q800 440 1040 520 V790 H560Z" fill="#2A2A34" /><circle cx={800} cy={600} r={170} fill="none" stroke="#14141A" strokeWidth={50} /><circle cx={800} cy={600} r={170} fill="none" stroke="#4A4A58" strokeWidth={10} /><path d="M640 600 H960 M800 600 V770" stroke="#14141A" strokeWidth={40} /><circle cx={800} cy={600} r={46} fill="#3A3A46" stroke={LINE} strokeWidth={6} /><VanTay x={662} y={500} s={1.5} r={-40} /><VanTay x={930} y={490} s={1.5} r={36} /></g>
    <g opacity={o(2)} transform={`translate(0 ${v(2)})`}><rect x={40} y={830} width={1000} height={660} fill="#5A3822" stroke={LINE} strokeWidth={10} /><To x={540} y={1160} w={820} h={560} r={-2} tua="HỢP ĐỒNG MUA BÁN" n={5}><path d="M-380 -250 L380 220 M380 -250 L-380 220" stroke={DO} strokeWidth={0} /></To>{[[260, 1120, 1.7, -14], [520, 1260, 2, 10], [790, 1140, 1.8, 26], [760, 1350, 1.6, -18]].map(([x, y, s, r], i) => <VanTay key={i} x={x} y={y} s={s} r={r} />)}</g><Toi k={0.4} y={50} /></g>;
};
/* 43. ghế Quan để trống */
const GheTrong: React.FC = () => {
  const f = useCurrentFrame();
  return <g><rect width={W} height={H} fill="#3A100C" /><path d="M0 0 H360 Q330 620 120 1400 H0Z M1080 0 H720 Q750 620 960 1400 H1080Z" fill="#1E4A92" stroke={VANG} strokeWidth={14} />{[80, 170, 260].map((x) => <path key={x} d={`M${x} 0 Q${x - 10} 600 ${x * 0.4} 1300 M${1080 - x} 0 Q${1090 - x} 600 ${1080 - x * 0.4} 1300`} stroke="#0A1A38" strokeWidth={14} fill="none" opacity={0.5} />)}<Quang x={540} y={720} r={760} c="#FFB050" k={0.6} />
    <g stroke={LINE} strokeWidth={11} strokeLinejoin="round"><path d="M300 1240 L300 620 Q290 440 420 420 Q540 320 660 420 Q790 440 780 620 L780 1240Z" fill="#B0281E" /><path d="M356 960 V630 Q370 500 540 480 Q710 500 724 630 V960Z" fill="#7A1812" stroke={VANG} strokeWidth={14} /><circle cx={540} cy={690} r={112} fill={VANG} /><path d="M470 730 q20 -60 70 -60 q50 0 70 60 M480 660 q60 -50 120 0 M540 600 v-20" stroke={VANG_D} strokeWidth={14} fill="none" />
      {[0, 1].map((k) => <g key={k} transform={k ? "translate(1080 0) scale(-1 1)" : undefined}><path d="M310 800 Q180 770 170 890 Q230 850 246 910 V1230 H312Z" fill={VANG} /><circle cx={206} cy={846} r={14} fill="#C0392B" /><path d="M176 850 q-50 -10 -60 -50 M180 880 q-50 10 -70 40" stroke={VANG} strokeWidth={14} fill="none" /></g>)}
      <path d="M270 1010 H810 L840 1110 H240Z" fill={LAM} /><path d="M256 1092 H826" stroke={VANG} strokeWidth={16} /><rect x={280} y={1116} width={520} height={130} fill="#8A1C14" /><path d="M300 1180 q40 -40 80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke={VANG} strokeWidth={12} fill="none" /></g>
    <rect x={-20} y={1240} width={1120} height={90} fill="#B0281E" stroke={LINE} strokeWidth={9} /><path d="M0 1262 H1080" stroke={VANG} strokeWidth={12} /><rect x={-20} y={1330} width={1120} height={620} fill="#5A120E" stroke={LINE} strokeWidth={9} /><Nen x={130} y={1240} h={210} /><Nen x={950} y={1240} h={210} /><Khoi x={540} y={1230} h={900} o={0.28} />
    {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={300 + rnd(i) * 480 + Math.sin(f / 26 + i) * 20} cy={1200 - ((f * 0.8 + i * 60) % 1000)} r={4} fill="#FFE8B0" opacity={0.7} />)}<Toi k={0.7} y={40} /></g>;
};
/* 45. xấp tiền: tờ nào cũng có dấu tay */
const TienDau: React.FC = () => {
  const f = useCurrentFrame();
  return <g><Ban c="#5A3822" d="#3A2012" /><g transform="translate(540 480) rotate(-4)"><rect x={-330} y={-190} width={660} height={380} fill="#E8C878" stroke={LINE} strokeWidth={8} /><path d="M-330 -190 L0 -370 L330 -190 L0 60Z" fill="#D8B460" stroke={LINE} strokeWidth={8} /></g>
    {[[300, 620, -16], [780, 640, 12], [540, 780, 3], [270, 960, 8], [810, 990, -12], [520, 1120, -5], [290, 1300, -14], [800, 1330, 10]].map(([x, y, r], i) => { const t = interpolate(f, [i * 5, i * 5 + 9], [0, 1], clamp); return <g key={i} opacity={t} transform={`translate(0 ${(1 - t) * -160})`}><XapTien x={x} y={y} r={r} s={1.22} dau /></g>; })}<Quang x={300} y={300} r={860} c="#FFC468" k={0.45} /><Toi k={0.75} y={48} /></g>;
};
/* 46. tay "tôi": chấm đỏ bé bằng đầu tăm; loang = nở ra một tí */
const ChamDo: React.FC<{ loang?: boolean }> = ({ loang }) => {
  const f = useCurrentFrame(), r = loang ? 6 + interpolate(f, [30, 100], [0, 9], clamp) + Math.max(0, Math.sin(f / 9)) * 1.4 : 4.5;
  return <g><Ban c="#6A4228" d="#42261A" /><path d="M-40 260 L1120 120 V700 L-40 1060Z" fill={loang ? "#7CA8E8" : "#FFE0A0"} opacity={0.16} /><g transform="translate(220 480) rotate(-8)"><rect x={-180} y={-120} width={400} height={270} fill="#FAF3DF" stroke={LINE} strokeWidth={6} /><path d="M-140 -70 h310 M-140 -24 h310 M-140 22 h200" stroke="#8A8494" strokeWidth={7} /></g><path d="M880 420 L896 300 H1030 L1044 420Z" fill="#E8EEF4" stroke={LINE} strokeWidth={6} /><Khoi x={962} y={290} h={230} o={0.35} />
    <g transform="translate(560 1330)"><ellipse cx={20} cy={20} rx={180} ry={46} fill="#000" opacity={0.3} /><TayChi x={0} y={0} s={2.1} r={-10} da="#E8C6A6" da2="#B08A68" tay="#E6EBEF" cham={r} /></g><Quang x={552} y={1244} r={loang ? 300 : 190} c="#FF4A38" k={loang ? 0.5 : 0.3} /><Toi k={loang ? 0.9 : 0.7} y={62} /></g>;
};

const LIST: Record<string, [string, React.FC]> = {
  giayKhay: ["giấy bán đất trên khay lễ son, hộp mực đỏ, ngón tay mẹ run", GiayKhay],
  cocXoay: ["mặt cắt dưới nền nhà ven sông: bảy cọc lim, bóng thuồng luồng mờ (thêm luong: nó quấn cọc, giật)", CocXoay],
  cocLun: ["bảy cọc lim tự lún xuống bùn, từng cái, ánh lam", () => <CocXoay lun />],
  tayBo: ["bàn tay người cha lúc liệm, ngón trỏ có vệt đỏ", TayBo],
  banVe: ["bản vẽ bãi cát, nhà cũ bị gạch phá, cọc tiền", BanVe],
  phongBi: ["tay đeo vòng vàng đẩy phong bì 50 triệu trên bàn trà", PhongBi],
  baCau: ["mẩu giấy viết tay ba câu thầy phải học thuộc", BaCau],
  baCauTrong: ["mẩu giấy chỉ có ba câu, chỗ câu thứ tư để trống, nến bên cạnh vụt tắt", () => <BaCau uot />],
  nenTat: ["năm ngọn nến quanh sập tắt lần lượt, mỗi ngọn bốc một sợi hơi trắng, sau là áo lam rồng", NenTat],
  matTa: ["mặt tà đội khăn lam cúi sát bà mẹ, con ngươi dọc, miệng răng nhọn (thêm gan: chính diện, mép kéo tới mang tai)", MatTa],
  dongHo: ["đồng hồ quả lắc 3 giờ 10, nước đã vào chân vách", DongHo],
  tayMuc: ["ngón tay chấm mực đỏ hạ dần xuống ô điểm chỉ", TayMuc],
  diChuc: ["rút tờ di chúc khỏi tờ bán đất, dấu tay đỏ bốc hơi lạnh", DiChuc],
  hoiTuong: ["hồi tưởng phòng bệnh: bóng lưng người con nắm tay cha ấn xuống di chúc (không thấy mặt cha)", HoiTuong],
  phongBiNem: ["phong bì ném xuống chiếu, tiền văng", PhongBiNem],
  dauLuong: ["đầu thuồng luồng có mào, râu cá, trườn khỏi áo rồng rách", DauLuongCan],
  daoGo: ["long đao gỗ sơn son trên ban thờ, nến lam", DaoGo],
  tayCamDao: ["bàn tay áo lam của Quan nắm cây long đao, ánh lam tỏa", TayCamDao],
  matQuan: ["gương mặt Quan Lớn Tuần Tranh: khăn lam, râu ngắn, mắt sáng", MatQuan],
  mucBo: ["hộp mực đổ, mực đỏ bò lên đầu ngón tay", MucBo],
  giayTrang: ["tờ bán đất mất hết chữ trong nắng sớm", GiayTrang],
  vanTay: ["chạm đâu ra dấu vân tay đỏ đấy (cửa, tay nắm)", VanTayCan],
  soVan: ["so hai dấu vân tay giống hệt, cùng vết sẹo", SoVan],
  baVat: ["cốc nước, tay lái xe, hợp đồng đều có dấu vân tay đỏ", BaVat],
  gheTrong: ["ngai sơn son của Quan để trống giữa màn lam", GheTrong],
  tienDau: ["xấp tiền, tờ nào cũng có dấu vân tay đỏ", TienDau],
  chamDo: ["đầu ngón tay có chấm đỏ bé bằng đầu tăm (thêm loang: chấm nở ra)", ChamDo],
};
export const QUAN_TRANH_CAN: Record<string, string> = { ...Object.fromEntries(Object.entries(LIST).map(([k, v]) => [k, v[0]])), luong: "cho cocXoay: thuồng luồng quấn cọc", gan: "cho matTa: mặt chính diện", loang: "cho chamDo: chấm đỏ nở ra" };
export const QuanTranhCan: React.FC<{ variant?: string }> = ({ variant = "giayKhay" }) => {
  const v = variant.split(/\s+/), C = LIST[v[0]]?.[1] ?? GiayKhay;
  if (v[0] === "cocXoay") return <CocXoay luong={v.includes("luong")} />;
  if (v[0] === "matTa") return <MatTa gan={v.includes("gan")} />;
  if (v[0] === "chamDo") return <ChamDo loang={v.includes("loang")} />;
  return <C />;
};
