import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import type { CharacterLook } from "../Character";
import { Roi, type RoiProps } from "./AoKhauNguoi";
import { Ban, Bui, C, Chu, Chuoi, clamp, CT, Cuon, H, Khoi, LINE, Mua, Ng, O, Oto, Phu, Quang, r01, Trum, useHas, useUid, W } from "./ChieuTrenChung";

/* Ngoài tòa điện: hiên có GÓC MÁI HỤT (chỗ bà cụ Vi ngồi mưa; một năm sau lợp thêm tấm ngói mới), sân, cổng, ngõ đỗ kín ô tô. */
/** người có hai tay đặt được đúng chỗ, dùng dàn vai của tập */
export const R2: React.FC<Omit<RoiProps, "w"> & { ai: string }> = ({ ai, them, ...o }) => <Roi w="d0" {...o} them={{ belt: undefined, robe: undefined, trim: undefined, headwear: undefined, collar: undefined, wrinkles: false, build: undefined, hatColor: undefined, ...CT[ai], tap: "", ...them } as Partial<CharacterLook>} />;
export const VaVi: React.FC = () => <g><path d="M84 130 L100 152 L116 130" stroke="#6E5A44" strokeWidth={5} fill="none" /><path d="M100 152 V260" stroke="#6E5A44" strokeWidth={2.6} />{[172, 196, 220, 244].map((y) => <circle key={y} cx={100} cy={y} r={3.2} fill="#5A4632" />)}<path d="M112 214 h26 v26 h-26Z" fill="#7E6A54" stroke={LINE} strokeWidth={2} strokeDasharray="5 4" /></g>;
const NauMen: React.FC = () => <g><path d="M108 138 Q136 146 140 172" stroke={C.vang} strokeWidth={3} fill="none" /></g>;
/** bà cụ Vi ngồi bệt trên nền gạch, hai tay ôm cuộn chiếu bọc áo khoác. (x,y) = chỗ ngồi */
export const ViNgoi: React.FC<{ x: number; y: number; s?: number; lat?: boolean; cuoi?: boolean; xua?: boolean; uot?: boolean; nhin?: number }> = ({ x, y, s = 1.5, lat, cuoi, xua, uot, nhin = 0 }) => {
  const f = useCurrentFrame(), v = Math.sin(f / 5) * 12;
  return (
    <g transform={lat ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
      <R2 ai="vi" x={x} y={y} s={s} quy e={cuoi ? "happy" : "sad"} mat={cuoi ? "cuoi" : "diu"} cui={6} dau={-4} nhin={nhin} them={{ wet: uot }} t={[x - 34 * s, y - 128 * s]} p={xua ? [x + (92 + v * 0.3) * s, y - 250 * s] : [x + 40 * s, y - 88 * s]} gt={0.9} gp={xua ? -0.8 : -0.9} boc={<g><VaVi /><Cuon x={100} y={214} r={-20} s={0.36} dai={250} boc /></g>} />
      {uot && [[-44, -180], [38, -160], [10, -100]].map(([a, b], i) => { const u = ((f + i * 13) % 40) / 40; return <path key={i} d={`M${x + a * s} ${y + (b + u * 80) * s} q-5 11 0 15 q5 -4 0 -15Z`} fill="#BFE0F4" stroke={LINE} strokeWidth={2.6} opacity={1 - u} />; })}
    </g>
  );
};
const Troi: React.FC<{ c: [string, string]; y?: number }> = ({ c, y = H }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs><rect x={-160} y={-160} width={W + 320} height={y + 160} fill={`url(#${id})`} /></g>; };
const May: React.FC<{ c: string; o?: number; n?: number; y0?: number }> = ({ c, o = 0.9, n = 4, y0 = 90 }) => { const f = useCurrentFrame(); return <g fill={c} opacity={o}>{Array.from({ length: n }).map((_, i) => { const x = ((i * 390 + f * 0.7) % (W + 700)) - 480; return <path key={i} d={`M${x} ${y0 + (i % 3) * 120 + 60} q30 -90 140 -60 q70 -80 180 -10 q100 -20 120 70 q-210 40 -440 0Z`} />; })}</g>; };
type Gio = "mua" | "chieu" | "ngay" | "rang";
const G: Record<Gio, { troi: [string, string]; gach: string; san: string; vach: string; ngoi: string }> = {
  mua: { troi: ["#0C1430", "#26345E"], gach: "#6E3E44", san: "#2E3450", vach: "#26376A", ngoi: "#5A2C2C" }, chieu: { troi: ["#3A4460", "#8A8E98"], gach: "#8E4C40", san: "#5E6070", vach: "#2C4076", ngoi: "#7E3C2E" },
  ngay: { troi: ["#74B8DE", "#E8F2DC"], gach: "#C0644A", san: "#C8AE88", vach: "#3A5494", ngoi: "#B0503A" }, rang: { troi: ["#5E6EA4", "#F8C8A0"], gach: "#B86452", san: "#B49A90", vach: "#3A4E8C", ngoi: "#A84C38" },
};
const gio = (has: (k: string) => boolean): Gio => (has("mua") ? "mua" : has("chieu") ? "chieu" : has("rang") ? "rang" : "ngay");

/** HIÊN nhìn từ sân vào: cửa bên trái, góc mái hụt bên phải */
const Hien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), k = gio(has), g = G[k], dem = k === "mua", lop = has("lop"), mua = dem || has("dotmua"), Y = 1190;
  const keo = has("keo") ? interpolate(f, [26, 52], [0, 1], clamp) : has("rem") ? 1 : 0;
  const zoom = has("goc") ? "translate(540 1100) scale(1.5) translate(-800 -1230)" : has("cua") ? "translate(540 960) scale(1.5) translate(-345 -960)" : undefined;
  return (
    <g transform={zoom}>
      <Troi c={g.troi} />{k === "ngay" && <May c="#FFFFFF" n={3} />}{k === "rang" && <g><circle cx={965} cy={640} r={70} fill="#FFE6B0" /><Quang x={965} y={640} r={360} k={1} c="#FFD090" /></g>}
      <Chuoi x={1040} y={1220} s={1.05} toi={dem} />
      <rect x={-160} y={400} width={1130} height={Y - 390} fill={g.vach} stroke={LINE} strokeWidth={7} />{Array.from({ length: 15 }).map((_, i) => <path key={i} transform={`translate(${(i % 5) * 190 + 10} ${520 + Math.floor(i / 5) * 210})`} d="M0 -22 Q14 0 0 22 Q-14 0 0 -22Z M-26 0 Q0 -12 26 0 Q0 12 -26 0Z" fill={C.chamSang} opacity={0.4} />)}<rect x={-160} y={1090} width={1130} height={100} fill="#8E8A86" stroke={LINE} strokeWidth={6} />
      {/* cửa, trong điện sáng nến */}
      <g><rect x={120} y={500} width={460} height={Y - 500} fill={dem || k === "chieu" ? "#C8742A" : "#5A2E20"} stroke={LINE} strokeWidth={8} /><Quang x={350} y={820} r={400} k={dem ? 1.3 : 0.6} c="#FFCE70" />
        <path d="M250 560 H450 V760 H250Z" fill={C.doDam} stroke={C.vang} strokeWidth={9} opacity={0.9} /><circle cx={350} cy={650} r={48} fill="#F6C83A" /><path d="M210 880 H490 V960 H210Z" fill={C.go} stroke={LINE} strokeWidth={5} />
        {has("trongKhach") && <g>{([["ongB", 178], ["baC", 296], ["k4", 412], ["k3", 524]] as const).map(([w, x], i) => <Ng key={w} who={w} x={x} y={Y + 30} size={410} p="sit" back={!has("nhin")} e="surprised" seed={i * 4} loc="brightness(0.88)" />)}</g>}
        {has("mucvan") && <Khoi x={350} y={880} h={300} o={0.4} />}</g>
      {keo > 0 && <g><path d={`M120 520 H${120 + 460 * keo} Q${134 + 460 * keo} 860 ${120 + 460 * keo} ${Y - 8} H120Z`} fill={C.rem} stroke={LINE} strokeWidth={7} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${150 + i * 56 * keo} 526 q${(i % 2 ? 1 : -1) * 12} 330 0 ${Y - 550}`} stroke="#A86414" strokeWidth={8} fill="none" />)}{keo > 0.98 && <Quang x={350} y={860} r={330} k={0.4} c="#FFE0A0" />}</g>}
      {keo < 1 && <path d={`M580 520 H${600 - 0} Q610 700 566 780 Q600 960 586 ${Y - 8} H560 Q546 960 548 780 Q560 660 540 520Z`} fill={C.rem} stroke={LINE} strokeWidth={7} strokeLinejoin="round" opacity={keo > 0 ? 0 : 1} />}
      <path d={`M92 474 H608 V526 H92Z M92 500 H142 V${Y} H92Z M558 500 H608 V${Y} H558Z`} fill={C.goSang} stroke={LINE} strokeWidth={6} />
      {/* biển nhỏ, đèn hiên, lịch */}
      <g transform="translate(784 800)"><rect x={-112} y={-90} width={224} height={170} rx={8} fill="#F4EBD0" stroke={C.goDam} strokeWidth={9} />{has("bang") ? <g><Chu x={0} y={-24} s={36} b={900} c={C.do} a="middle">KHÔNG VÉ</Chu><Chu x={0} y={24} s={36} b={900} c={C.do} a="middle">ĐỨNG Ở ĐÂY</Chu></g> : <g><path d="M-70 40 Q-40 -30 0 -60 Q40 -30 70 40Z" fill={C.chamSang} /><circle cx={40} cy={-46} r={16} fill={C.do} /></g>}</g>
      <g transform={`translate(668 560) rotate(${Math.sin(f / 26) * 3})`}><path d="M0 -150 V0" stroke={LINE} strokeWidth={5} /><path d="M-28 0 H28 L36 86 H-36Z" fill={dem || k === "chieu" ? "#FFD880" : "#E8E0C8"} stroke={LINE} strokeWidth={6} /><path d="M-40 0 H40 L24 -22 H-24Z" fill={C.goDam} stroke={LINE} strokeWidth={5} /></g>{(dem || k === "chieu") && <Quang x={668} y={606} r={330} k={0.9} c="#FFD080" />}
      {/* nền hiên */}
      <path d={`M-160 ${Y} H1016 L1096 1500 H-160Z`} fill={g.gach} stroke={LINE} strokeWidth={7} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${i * 100 + 10} ${Y} L${i * 112 - 30} 1500`} stroke="#000" strokeOpacity={0.24} strokeWidth={5} />)}{[80, 185].map((d) => <path key={d} d={`M-160 ${Y + d} H${1034 + d * 0.2}`} stroke="#000" strokeOpacity={0.24} strokeWidth={5} />)}<path d="M-160 1500 H1096 V1562 H-160Z" fill="#8E8A86" stroke={LINE} strokeWidth={7} />
      <rect x={-160} y={1562} width={W + 320} height={520} fill={g.san} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 150 - 40} 1562 L${i * 210 - 300} 2080`} stroke="#000" strokeOpacity={0.16} strokeWidth={5} />)}<path d="M-160 1700 H1240" stroke="#000" strokeOpacity={0.16} strokeWidth={5} />
      {mua && <g>{[[250, 1660, 200], [820, 1740, 230]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.17} fill="#5E78A8" opacity={0.55} />)}<path d="M700 1200 L980 1200 L1056 1500 H690Z" fill="#7E9AC8" opacity={0.4} /><Ban x0={710} x1={1010} y0={1210} y1={1490} n={18} /><Ban x0={0} x1={1080} y0={1590} y1={1860} n={20} /></g>}
      {/* mái hiên, góc hụt */}
      <g strokeLinejoin="round"><path d={`M-160 -160 H1240 V150 L1190 300 H${lop ? 1190 : 1010} L${lop ? 1190 : 1000} 250 ${lop ? "" : "L960 270 L930 196 L880 230 L846 150 L790 190 L752 270 L706 300"} H-160Z`} fill={g.ngoi} stroke={LINE} strokeWidth={8} />{[0, 1, 2, 3, 4].map((r) => <path key={r} d={Array.from({ length: 24 }).map((_, i) => `${i ? "" : `M-160 ${20 + r * 58}`} q29 26 58 0`).join(" ")} stroke="#000" strokeOpacity={0.24} strokeWidth={7} fill="none" clipPath={undefined} opacity={r > 1 && !lop ? 0 : 1} />)}
        {!lop && [2, 3, 4].map((r) => <path key={r} d={Array.from({ length: 14 }).map((_, i) => `${i ? "" : `M-160 ${20 + r * 58}`} q29 26 58 0`).join(" ")} stroke="#000" strokeOpacity={0.24} strokeWidth={7} fill="none" />)}
        {!lop && <g><path d="M730 290 L820 -20 M900 240 L960 -20 M1010 290 L1060 60" stroke={LINE} strokeWidth={26} /><path d="M730 290 L820 -20 M900 240 L960 -20 M1010 290 L1060 60" stroke={C.go} strokeWidth={15} /></g>}
        {lop && <g><path d="M694 296 L742 96 H1040 L1024 296Z" fill="#E8825A" stroke={LINE} strokeWidth={8} />{[150, 206, 262].map((y) => <path key={y} d={`M${734 - (y - 100) * 0.22} ${y} ${Array.from({ length: 5 }).map(() => "q29 24 58 0").join(" ")}`} stroke="#A8482A" strokeWidth={7} fill="none" />)}</g>}
        <path d={`M-160 300 H${lop ? 1190 : 716} V346 H-160Z`} fill={C.goSang} stroke={LINE} strokeWidth={7} />{lop && <path d="M700 300 H1030 V346 H700Z" fill="#D8A060" stroke={LINE} strokeWidth={7} />}</g>
      {mua && !lop && <g stroke="#BFD6F2" strokeLinecap="round" fill="none">{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${724 + i * 32} ${290 - (i % 3) * 30} Q${716 + i * 32 + Math.sin(f / 5 + i) * 4} 760 ${722 + i * 33} ${1230 + r01(i, 6) * 230}`} strokeWidth={3 + (i % 3) * 2} opacity={0.5} strokeDasharray="70 26" strokeDashoffset={-f * 44 - i * 20} />)}</g>}
      {[46, 1000].map((x) => <g key={x}><rect x={x - 30} y={346} width={60} height={1160} fill={C.go} stroke={LINE} strokeWidth={7} /><rect x={x - 18} y={350} width={9} height={1150} fill="#fff" opacity={0.18} /><path d={`M${x - 44} 1470 H${x + 44} L${x + 54} 1512 H${x - 54}Z`} fill="#A8A49A" stroke={LINE} strokeWidth={6} /></g>)}
      {has("dung") && <g>{([["k1", 640, 1420, 640], ["k7", 750, 1450, 600], ["rau", 860, 1420, 640], ["k6", 960, 1460, 650]] as const).map(([w, x, y, s], i) => <Ng key={w} who={w} x={x} y={y} size={s} e={i % 2 ? "sad" : "neutral"} seed={i * 4} flip />)}</g>}
      {has("vi") && <ViNgoi x={has("men") ? 850 : 820} y={1440} s={1.36} uot={mua} cuoi={has("cuoi")} xua={has("xua")} lat={has("latvi")} nhin={has("men") ? -5 : -3} />}
      {has("men") && <Ng who="baMen" x={640} y={1446} size={580} p="sit" e="neutral" seed={2} />}
      {has("trumquy") && <Trum x={420} y={1450} s={0.82} tay="run" />}
      {mua && <g><Mua n={34} o={0.4} y0={1500} /><Mua n={26} o={0.45} x0={1010} x1={1300} y0={200} /></g>}
      {dem && <Phu o={0.12} />}{k === "ngay" && <Bui n={14} />}
      {has("ket") && <g><rect x={-160} y={400} width={W + 320} height={520} fill="#1A1430" opacity={0.5} /></g>}
    </g>
  );
};

/** mặt tiền điện, nhìn từ sân */
const San: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), k = gio(has), g = G[k], dem = k === "mua", moi = has("moi"), Y = 1150, f = useCurrentFrame();
  return (
    <g><Troi c={g.troi} y={Y + 90} />{!dem && <May c="#FFFFFF" n={3} />}<Chuoi x={60} y={1170} s={1.2} toi={dem} /><Chuoi x={1030} y={1180} s={1.1} toi={dem} />
      <rect x={130} y={640} width={820} height={Y - 640} fill={g.vach} stroke={LINE} strokeWidth={8} />
      <g strokeLinejoin="round"><path d="M50 660 Q110 640 190 430 H890 Q970 640 1030 660 L1010 700 H70Z" fill={moi ? "#D8603A" : g.ngoi} stroke={LINE} strokeWidth={9} />{[0, 1, 2, 3].map((r) => <path key={r} d={`M${178 - r * 24} ${480 + r * 48} ${Array.from({ length: 13 + r }).map(() => `q${(724 + r * 48) / (13 + r) / 2} 22 ${(724 + r * 48) / (13 + r)} 0`).join(" ")}`} stroke="#000" strokeOpacity={0.25} strokeWidth={7} fill="none" />)}<path d="M176 412 H904 V444 H176Z" fill={moi ? "#F0C860" : "#C8B48A"} stroke={LINE} strokeWidth={7} />{moi && <g><path d="M540 412 q-80 -84 -150 -50 q50 -4 70 50Z M540 412 q80 -84 150 -50 q-50 -4 -70 50Z" fill="#F0C860" stroke={LINE} strokeWidth={6} /><circle cx={540} cy={372} r={38} fill="#F6C83A" stroke={LINE} strokeWidth={6} /></g>}
        {!moi && <g><path d="M690 520 l58 -20 l44 28 l-22 42 l-70 4Z" fill="#2A1A20" stroke={LINE} strokeWidth={6} /><path d="M300 560 l40 -16 l30 24 l-26 26Z" fill="#2A1A20" stroke={LINE} strokeWidth={6} /></g>}</g>
      <rect x={330} y={770} width={420} height={Y - 770} fill={dem ? "#FFB850" : "#5A2E20"} stroke={LINE} strokeWidth={8} />{(dem || has("day")) && <Quang x={540} y={940} r={420} k={1} />}
      {[-1, 1].map((q) => <g key={q} transform={`translate(540 0) scale(${q} 1)`}><path d="M206 780 H120 Q160 900 186 960 Q170 1060 180 1146 H206Z" fill={C.rem} stroke={LINE} strokeWidth={7} strokeLinejoin="round" /></g>)}<rect x={372} y={694} width={336} height={68} rx={8} fill={C.doDam} stroke={C.vang} strokeWidth={8} /><Chu x={540} y={744} s={44} b={900} c="#F6D060" a="middle" w={250}>ĐIỆN MẪU</Chu>
      {[160, 316, 764, 920].map((x) => <rect key={x} x={x - 20} y={696} width={40} height={Y - 696} fill={C.go} stroke={LINE} strokeWidth={6} />)}<path d={`M-160 ${Y - 10} H1240 V${Y + 60} H-160Z`} fill={dem ? "#22305A" : "#8EB070"} stroke={LINE} strokeWidth={5} /><path d={`M60 ${Y - 10} H1020 L1060 ${Y + 60} H20Z`} fill="#A8A49A" stroke={LINE} strokeWidth={7} />
      <rect x={-160} y={Y + 56} width={W + 320} height={H} fill={g.san} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${i * 120 - 60} ${Y + 58} L${i * 210 - 510} ${H + 100}`} stroke="#000" strokeOpacity={0.15} strokeWidth={5} />)}{[150, 290, 470].map((d) => <path key={d} d={`M-160 ${Y + 56 + d} H1240`} stroke="#000" strokeOpacity={0.15} strokeWidth={5} />)}
      {has("day") && <g>{([["k1", 420, 1140, 300], ["k3", 510, 1144, 300], ["k2", 600, 1140, 300], ["k5", 680, 1144, 300]] as const).map(([w, x, y, s], i) => <Ng key={w} who={w} x={x} y={y} size={s} back seed={i * 3} loc="brightness(0.8)" />)}{([["k4", 150, 1370, 480], ["rau", 330, 1350, 470], ["k6", 520, 1380, 490], ["k7", 700, 1350, 460], ["k3", 900, 1370, 480]] as const).map(([w, x, y, s], i) => <Ng key={w} who={w} x={x} y={y} size={s} back seed={i * 5} />)}{([["k5", 60, 1650, 620], ["b1", 270, 1640, 560], ["k1", 470, 1670, 640], ["k2", 700, 1650, 610], ["b2", 860, 1640, 560], ["k6", 1020, 1670, 640]] as const).map(([w, x, y, s], i) => <Ng key={w} who={w} x={x} y={y + Math.abs(Math.sin(f / 9 + i)) * -10} size={s} back seed={i * 7} />)}</g>}
      {has("bang") && <g transform="translate(250 1390)"><path d="M-90 0 L-60 -330 M90 0 L60 -330" stroke={LINE} strokeWidth={20} /><path d="M-90 0 L-60 -330 M90 0 L60 -330" stroke={C.goSang} strokeWidth={10} /><rect x={-170} y={-410} width={340} height={260} rx={10} fill="#FFF8E4" stroke={C.do} strokeWidth={12} /><Chu x={0} y={-320} s={48} b={900} c={C.do} a="middle">CHỖ NGỒI</Chu><g transform={`scale(${interpolate(f, [20, 32], [0, 1], clamp)}) rotate(-6)`}><rect x={-146} y={-282} width={292} height={104} rx={12} fill={C.do} stroke={LINE} strokeWidth={6} /><Chu x={0} y={-206} s={62} b={900} c="#FFE9A0" a="middle">GIÁ MỚI</Chu></g></g>}
      {has("ve") && <g><Oto x={250} y={1420} s={0.95} c="#5A6474" den lat /><Oto x={800} y={1610} s={1.2} c="#26303E" den /></g>}
      {dem && <g><Mua n={70} /><Ban x0={0} x1={1080} y0={1260} y1={1860} n={24} /><Phu o={0.1} /></g>}{k === "ngay" && <Bui n={12} />}
    </g>
  );
};

/** ngõ trước cổng điện: ô tô đỗ kín */
const Ngo: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), k = gio(has), g = G[k], u = k === "chieu", mua = has("roi"), Y = 1130, f = useCurrentFrame();
  const chop = u && !mua && f % 96 > 86;
  return (
    <g><Troi c={u ? ["#1E2438", "#6A7084"] : g.troi} y={Y} /><May c={u ? "#2E3448" : "#FFFFFF"} n={u ? 6 : 3} y0={u ? 40 : 90} />{u && <May c="#454C62" n={5} y0={230} o={0.8} />}{chop && <path d="M700 60 L650 220 L700 226 L640 420" stroke="#FFF8D8" strokeWidth={11} fill="none" strokeLinejoin="round" />}
      {/* tường ngõ, cổng */}
      <path d="M-160 1150 V640 H220 V1150Z" fill={u ? "#8A8A92" : "#E0CFA4"} stroke={LINE} strokeWidth={7} /><path d="M-160 640 H220 V600 H-160Z" fill={g.ngoi} stroke={LINE} strokeWidth={6} /><path d="M860 1150 V640 H1240 V1150Z" fill={u ? "#8A8A92" : "#E0CFA4"} stroke={LINE} strokeWidth={7} /><path d="M860 640 H1240 V600 H860Z" fill={g.ngoi} stroke={LINE} strokeWidth={6} /><Chuoi x={980} y={620} s={0.6} toi={u} /><Chuoi x={90} y={620} s={0.54} toi={u} />
      <path d="M300 1140 V760 H780 V1140Z" fill={u ? "#4A5478" : "#D8E4DC"} /><path d="M330 900 L380 800 H700 L750 900Z" fill={has("moi") || !u ? "#D8603A" : "#8E4030"} stroke={LINE} strokeWidth={6} /><rect x={370} y={900} width={340} height={240} fill={g.vach} stroke={LINE} strokeWidth={6} /><rect x={460} y={940} width={160} height={200} fill={u ? "#FFB850" : "#5A2E20"} stroke={LINE} strokeWidth={5} />{u && <Quang x={540} y={1030} r={240} k={1} />}
      {[250, 830].map((x) => <g key={x}><rect x={x - 50} y={620} width={100} height={540} fill={C.gach} stroke={LINE} strokeWidth={8} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${x - 50} ${680 + i * 58} H${x + 50}`} stroke="#000" strokeOpacity={0.25} strokeWidth={5} />)}<path d={`M${x - 70} 620 H${x + 70} L${x + 46} 570 H${x - 46}Z`} fill="#C8B48A" stroke={LINE} strokeWidth={7} /></g>)}<path d="M196 560 Q540 400 884 560 L860 612 Q540 470 220 612Z" fill={g.ngoi} stroke={LINE} strokeWidth={8} /><rect x={340} y={528} width={400} height={92} rx={10} fill={C.doDam} stroke={C.vang} strokeWidth={9} /><Chu x={540} y={594} s={56} b={900} c="#F6D060" a="middle" w={300}>ĐIỆN MẪU</Chu>
      <rect x={-160} y={Y} width={W + 320} height={H} fill={u ? "#5A5C68" : "#B8A888"} /><path d={`M-160 ${Y} H1240`} stroke={LINE} strokeWidth={6} />{[60, 190, 380, 600].map((d) => <path key={d} d={`M-160 ${Y + d} H1240`} stroke="#000" strokeOpacity={0.13} strokeWidth={6} />)}
      {has("xe") && <g><Oto x={120} y={1290} s={0.86} c="#8A2E2E" /><Oto x={960} y={1290} s={0.86} c="#E4E8EC" lat /><Oto x={70} y={1480} s={1.06} c="#26303E" /><Oto x={1020} y={1490} s={1.06} c="#3E6E8E" lat /></g>}
      {has("xedap") && <g transform="translate(900 1330)"><g fill="none" stroke={LINE} strokeWidth={9}><circle cx={-90} r={62} /><circle cx={90} r={62} /><path d="M-90 0 L-20 -96 H60 L90 0 M-20 -96 L10 0 L60 -96 M10 0 H-90 M60 -96 L52 -136 H92" stroke="#3E7E5E" /></g><path d="M-50 -104 h48" stroke={LINE} strokeWidth={14} strokeLinecap="round" /></g>}
      {mua && <g><ellipse cx={330} cy={1640} rx={230} ry={36} fill="#8A9AB8" opacity={0.6} /><Mua n={70} o={0.6} /><Ban x0={0} x1={1080} y0={1220} y1={1840} n={24} /></g>}
      {has("omen") && <g><Ng who="toi" x={450} y={1700} size={780} p="hold" seed={1} /><Ng who="baMen" x={680} y={1700} size={740} p="idle" seed={4} /><path d="M560 1200 V1410" stroke={LINE} strokeWidth={17} strokeLinecap="round" /><path d="M560 1200 V1410" stroke="#C8CCD2" strokeWidth={7} /><O x={560} y={1230} s={1.2} /></g>}
      {k === "ngay" && <Bui n={14} />}
    </g>
  );
};
const GIO = { mua: "đêm mưa", chieu: "chiều tối sầm", ngay: "ban ngày", rang: "rạng sáng" };
export const HIEN_BG: Record<string, BgTap> = {
  chieuTrenHien: { label: "(Chiếu trên chiếu dưới) Hiên điện nhìn từ sân vào: cửa rèm vàng nghệ bên trái, góc mái hụt bên phải (ngồi trên hiên y≈1440; đứng trước cửa x≈0.33 y≈1440 size 700)", outdoor: true, variants: { ...GIO, lop: "góc mái đã lợp ngói mới", dotmua: "có mưa rơi qua góc hụt", rem: "rèm kéo kín", keo: "rèm đang kéo", vi: "bà cụ ngồi ôm chiếu", xua: "(với vi) xua tay", cuoi: "(với vi) cười", latvi: "(với vi) quay sang trái", men: "bà Mến ngồi cạnh", dung: "người đứng xem", trongKhach: "khách trong điện", nhin: "(với trongKhach) khách quay ra nhìn", trumquy: "thanh đồng trùm khăn quỳ trước bà cụ", goc: "nhìn gần góc hụt", cua: "nhìn gần cửa", bang: "biển không vé đứng ở đây", ket: "dải tối sau chữ CANH BA" }, render: (v) => <Hien variant={v} /> },
  chieuTrenSan: { label: "(Chiếu trên chiếu dưới) Mặt tiền điện nhìn từ sân (đứng y≈1680 size 720)", outdoor: true, variants: { ...GIO, moi: "mái mới đỏ", day: "người đứng ngóng kín sân", bang: "biển giá mới", ve: "ô tô rời đi" }, render: (v) => <San variant={v} /> },
  chieuTrenNgo: { label: "(Chiếu trên chiếu dưới) Ngõ trước cổng gạch có biển ĐIỆN MẪU (đứng y≈1690 size 760)", outdoor: true, variants: { ...GIO, xe: "ô tô đỗ kín", roi: "mưa rơi", xedap: "xe đạp dựng tường", omen: "bà Mến và người kể che ô" }, render: (v) => <Ngo variant={v} /> },
};
