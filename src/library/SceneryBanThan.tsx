import React from "react";
import { Sequence, useCurrentFrame } from "remotion";
import { CAN_BT, CanBanThan } from "./BanThanCan";
import {
  co, cuc, DAN, DAT, DAT_D, DAT_L, Dau, DayChao, di, Duoc, em, hat, HatTo, KhomLua, L, MatToLich, May, mocs, Nen, Nguoi, NhaTranh, Nuoc, OngGia, Quang, rnd, Sao, TanBay, ThanhDat, ThanToLich, Thuyen, Tre, TroBay, TuongSat,
  useNoi, VANG, VANG_D, VANG_L, type CayLua,
} from "./BanThanDo";

/* Bối cảnh tập "Người bán thần sông Tô Lịch" (khóa banThan…, 15/12/2026). Mốc c<khung> = hình khớp tiếng. */
type V = { variant?: string };
const DEM = ["#0B1030", "#232654", "#4A3558"];
const toi = "brightness(0.62) saturate(0.85) hue-rotate(-6deg)", lua = "brightness(0.82) sepia(0.28) saturate(1.2)";

/* ============ 1. MẶT CẮT CÁI HỐ ============ */
const HO = { y: 1000, day: 1612 };
const DatCat: React.FC<{ vang?: number }> = ({ vang = 0 }) => (
  <g strokeLinejoin="round">
    <rect x={-40} y={HO.y} width={1160} height={960} fill={DAT} /><path d={`M-40 ${HO.y + 130} Q200 ${HO.y + 100} 400 ${HO.y + 140} T1120 ${HO.y + 120} V1960 H-40Z`} fill="#573622" /><path d={`M-40 ${HO.y + 380} Q300 ${HO.y + 350} 600 ${HO.y + 390} T1120 ${HO.y + 360} V1960 H-40Z`} fill="#452A1B" /><path d={`M-40 ${HO.y + 690} Q300 ${HO.y + 660} 600 ${HO.y + 700} T1120 ${HO.y + 680} V1960 H-40Z`} fill="#301C13" />
    {Array.from({ length: 34 }).map((_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={HO.y + 70 + rnd(i + 40) * 840} rx={10 + rnd(i + 2) * 26} ry={8 + rnd(i + 3) * 14} fill={i % 3 ? "#7E5C46" : "#8E8078"} stroke={L} strokeWidth={3} opacity={0.8} />)}
    {[60, 180, 900, 1010].map((x, i) => <path key={x} d={`M${x} ${HO.y} q${i % 2 ? 26 : -22} 90 6 170 t${i % 2 ? -30 : 26} 130`} stroke="#A88460" strokeWidth={6} fill="none" opacity={0.7} />)}
    <path d={`M318 ${HO.y - 6} Q340 ${HO.y + 300} 352 ${HO.day} Q540 ${HO.day + 34} 728 ${HO.day} Q742 ${HO.y + 300} 762 ${HO.y - 6}Z`} fill="#170E10" stroke={L} strokeWidth={8} />
    <path d={`M350 ${HO.y} Q372 ${HO.y + 300} 384 ${HO.day - 10} Q540 ${HO.day + 16} 696 ${HO.day - 10} Q710 ${HO.y + 300} 730 ${HO.y}Z`} fill="#2E1C16" />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${372 + i * 1.5} ${HO.y + 50 + i * 56} q${168 - i * 1.5} 26 ${336 - i * 3} 0`} stroke="#4A2E20" strokeWidth={5} fill="none" opacity={0.7} />)}
    {vang > 0 && <Quang x={540} y={HO.day - 140} r={520 * vang} c="#FFD24A" o={0.75 * vang} id="hoVang" />}
    <path d={`M-40 ${HO.y} H318 M762 ${HO.y} H1120`} stroke={L} strokeWidth={10} /><path d={`M-40 ${HO.y + 14} H322 M760 ${HO.y + 14} H1120`} stroke={DAT_L} strokeWidth={16} />
    {[40, 150, 260, 820, 930, 1040].map((x, i) => <path key={x} d={`M${x} ${HO.y - 2} l-10 -26 M${x + 8} ${HO.y - 2} l4 -34 M${x + 16} ${HO.y - 2} l14 -22`} stroke={i % 2 ? "#5A6A3A" : "#46552E"} strokeWidth={6} strokeLinecap="round" />)}
  </g>
);
/** khung gỗ treo tượng */
const KhungGo: React.FC<{ y?: number }> = ({ y = 150 }) => (
  <g stroke={L} strokeWidth={6} fill="#5E3E28" strokeLinejoin="round"><path d={`M196 1004 L250 ${y - 60} L286 ${y - 60} L240 1004Z M884 1004 L830 ${y - 60} L794 ${y - 60} L840 1004Z`} /><rect x={170} y={y - 30} width={740} height={46} rx={6} fill="#75502F" /><path d={`M262 ${y + 160} L400 ${y + 14} L366 ${y + 14} L268 ${y + 104}Z M818 ${y + 160} L680 ${y + 14} L714 ${y + 14} L812 ${y + 104}Z`} /><circle cx={470} cy={y + 16} r={26} fill="#3A2A20" /><circle cx={610} cy={y + 16} r={26} fill="#3A2A20" /></g>
);
/** lượng đất (thật ra là thóc) trong hố: h = độ cao. vang: đã lộ màu thóc */
const DoDay: React.FC<{ h: number; vang?: boolean }> = ({ h, vang }) => {
  if (h <= 2) return null;
  const y = HO.day - h, x0 = 384 - h * 0.05, x1 = 696 + h * 0.05;
  return <g><path d={`M${x0} ${y + 10} Q440 ${y - 22} 540 ${y - 14} Q650 ${y - 26} ${x1} ${y + 8} L696 ${HO.day - 8} Q540 ${HO.day + 18} 384 ${HO.day - 8}Z`} fill={vang ? VANG : "#4A3220"} stroke={L} strokeWidth={6} /><path d={(vang ? hat : cuc)(120, (i) => [400 + rnd(i) * 280, y + 14 + rnd(i + 200) * (h - 16), rnd(i + 5) * 180, 0.8])} fill={vang ? VANG_L : "#5E422C"} stroke={vang ? VANG_D : "#38241A"} strokeWidth={2} /></g>;
};
const Ho: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), [a = 0, b = 60] = mocs(variant);
  const bia = v("bia"), lap = v("lap"), hang = v("hang"), vang = v("vang");
  const h = lap ? (f < b ? 96 * em(di(f, 0, a)) : 96 + 92 * em(di(f, b, b + 34))) : vang ? 188 : 0;
  return (
    <g>
      <Nen c={DEM} h={1100} id="hoTroi" /><Sao h={620} />
      <ThanhDat x0={-60} x1={1140} y0={v("hang") ? 560 : 640} y1={1004} c="#5A4254" d="#3E2C40" rang />
      <Quang x={120} y={760} r={460} id="hoDuoc1" /><Quang x={970} y={760} r={460} id="hoDuoc2" />
      <KhungGo y={v("treo") || hang ? 130 : 60} />
      {v("treo") || hang ? <g><DayChao d="M470 150 L452 330" /><DayChao d="M610 150 L628 330" /><TuongSat x={540} y={812 + Math.sin(f / 40) * 5} s={0.88} r={Math.sin(f / 46) * 0.6} sang="#E09A5A" /></g>
        : <g><DayChao d="M470 70 V-20" /><DayChao d="M610 70 V-20" /><TuongSat x={540} y={132} s={0.9} sang="#E09A5A" /></g>}
      {!bia && <g><Duoc x={70} y={1000} s={0.9} i={1} cao={240} /><Duoc x={1012} y={1000} s={0.9} i={2} cao={240} /></g>}
      <DatCat vang={vang ? 0.8 : 0} />
      <Quang x={540} y={HO.y + 60} r={330} ry={260} c="#FF9A40" o={0.35} id="hoMieng" />
      {lap && <g><DoDay h={0.1} /><Nguoi ai="suu" x={540} y={1600} size={470} mat={f < b ? "sad" : "cry"} dang={f < b ? "idle" : "hug"} loc={toi} /><DoDay h={h} />
        {[-1, 1, -1].map((k, i) => { const on = f > i * 26; return on && <DongDo key={i} x0={540 + k * (196 - i * 20)} y0={HO.y - 14} x1={540 + k * (90 - i * 46)} y1={HO.day - h} i={i} />; })}
        {[[214, 0], [866, 1], [112, 2], [968, 3]].map(([x, i]) => <Nguoi key={i} ai={i === 0 ? "khoanDauRong" : { ...DAN[[0, 2, 3, 4][i]], banThan: i < 2 ? "dauRong" : "dauVai" }} x={x} y={1004 - (i > 1 ? 10 : 0)} size={i > 1 ? 400 : 450} mat="sad" dang="hold" flip={x > 540} i={i} loc={lua} />)}</g>}
      {vang && <g><Nguoi ai="suu" x={540} y={1600} size={470} mat="surprised" dang="spread" loc={lua} /><DoDay h={h} vang /><TanBay n={26} x={540} y={1500} w={330} h={620} /></g>}
      {hang && <g>{[0, 1, 2, 3, 4, 5].map((i) => <Nguoi key={i} ai={DAN[i]} x={i < 3 ? 60 + i * 104 : 812 + (i - 3) * 104} y={1004} size={i % 2 ? 400 : 430} mat={i % 2 ? "neutral" : "determined"} dang="hold" flip={i > 2} i={i} loc={lua} />)}<Nguoi ai="suu" x={540} y={1600} size={430} mat="sad" dang="hug" loc={toi} /></g>}
      {bia && <g><Duoc x={56} y={1000} s={0.9} i={1} cao={240} /><Duoc x={1030} y={1000} s={0.9} i={2} cao={240} /><Nguoi ai="khoanDau" x={228} y={1004} size={540} mat="cry" dang="hold" loc={lua} /><Nguoi ai="caoBien" x={856} y={1004} size={560} mat="neutral" dang="point" flip loc={lua} i={2} /><Quang x={540} y={1440} r={280} c="#7A9AE0" o={0.4} id="hoBia" /><Nguoi ai="suu" x={540} y={1600} size={470} mat="cry" i={3} /></g>}
      {/* mép hố tối lại phía dưới cho phụ đề */}
      <Nen c={["rgba(14,8,10,0)", "rgba(14,8,10,0.75)"]} y={1600} h={360} id="hoDay" />
    </g>
  );
};
/** dòng đổ từ miệng đấu xuống (màu sẫm, chưa lộ là gì) */
const DongDo: React.FC<{ x0: number; y0: number; x1: number; y1: number; i?: number; w?: number; vang?: boolean }> = ({ x0, y0, x1, y1, i = 0, w = 22, vang }) => {
  const f = useCurrentFrame(), h = y1 - y0;
  return <g><path d={`M${x0 - w * 0.5} ${y0} Q${(x0 + x1) / 2} ${y0 + h * 0.14} ${x1 - w * 0.8} ${y1} L${x1 + w * 0.8} ${y1} Q${(x0 + x1) / 2 + w} ${y0 + h * 0.14} ${x0 + w * 0.5} ${y0}Z`} fill={vang ? VANG : "#3A271A"} opacity={0.95} /><path d={(vang ? hat : cuc)(46, (k) => { const t = (rnd(k + i * 9) + f / 22) % 1, q = Math.sqrt(t); return [x0 + (x1 - x0) * q + (rnd(k + 60) - 0.5) * w * (1.2 + t * 1.6), y0 + h * t, 70 + rnd(k) * 40, 0.8]; })} fill={vang ? VANG_L : "#5A3E2A"} stroke={vang ? VANG_D : "#281812"} strokeWidth={2} /></g>;
};

/* ============ 2. TỪ ĐÁY HỐ NHÌN LÊN ============ */
const DayHo: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), [a = 20, b = 70] = mocs(variant);
  const cx = 540, cy = 700, R = 372, roi = v("roi"), do_ = v("do");
  const k = roi ? em(di(f, a, a + 12)) : 0, giu = roi ? em(di(f, b, b + 26)) : 0;
  const s = roi ? 0.58 + k * 0.62 - giu * 0.12 : 0.54;
  const vien = (r: number, lech = 10) => Array.from({ length: 40 }).map((_, i) => { const t = (i / 40) * Math.PI * 2, rr = r + (rnd(i + Math.round(r)) - 0.5) * lech; return `${(cx + Math.cos(t) * rr).toFixed(0)} ${(cy + (r - R) * 0.42 + Math.sin(t) * rr * 1.04).toFixed(0)}`; }).join(" L");
  return (
    <g>
      <rect x={-40} width={1160} height={1920} fill="#150D10" />
      {[[1400, "#1E1314"], [1130, "#2A1A17"], [900, "#38231B"], [710, "#4A2E20"], [560, "#5E3C28"], [450, "#785034"]].map(([r, c]) => <path key={r} d={`M${vien(+r, 26)}Z`} fill={c as string} stroke={L} strokeWidth={5} />)}
      {Array.from({ length: 44 }).map((_, i) => { const t = rnd(i) * 6.28, r = 440 + rnd(i + 50) * 620; return <g key={i} transform={`translate(${cx + Math.cos(t) * r} ${cy + (r - R) * 0.42 + Math.sin(t) * r}) rotate(${(t * 180) / Math.PI})`}>{i % 3 ? <ellipse rx={16 + r / 60} ry={9 + r / 110} fill="#8A6A54" stroke={L} strokeWidth={3} opacity={0.75} /> : <path d="M0 0 q40 -20 70 10 t60 8" stroke="#B08E6A" strokeWidth={6} fill="none" opacity={0.6} />}</g>; })}
      <defs><clipPath id="btMiengHo"><path d={`M${vien(R, 14)}Z`} /></clipPath></defs>
      <g clipPath="url(#btMiengHo)"><Nen c={["#101744", "#2C3068", "#5A4068"]} y={300} h={800} id="dayTroi" /><Sao h={1060} n={60} /><circle cx={770} cy={470} r={44} fill="#F4ECC8" /><path d="M120 470 L960 470 L960 516 L120 516Z" fill="#5E3E28" stroke={L} strokeWidth={5} /></g>
      <path d={`M${vien(R, 14)}Z`} fill="none" stroke="#C88A4E" strokeWidth={12} /><path d={`M${vien(R + 8, 14)}Z`} fill="none" stroke={L} strokeWidth={5} />
      {/* người quanh miệng hố: đầu chụm vào giữa */}
      {[200, 238, 276, 314, 350].map((d, i) => { const t = (d * Math.PI) / 180, x = cx + Math.cos(t) * (R + 12), y = cy + Math.sin(t) * (R + 12); const ln = i % 2 === 0; return <g key={d} transform={`translate(${x} ${y}) rotate(${d - 90})`}>{ln ? <g transform="scale(.8)"><Duoc x={74} y={130} i={i} cao={150} /></g> : null}<svg x={-105} y={-70} width={210} height={420} style={{ overflow: "visible", filter: "brightness(.5) sepia(.3)" }}><NguoiNho i={i} linh={ln} /></svg></g>; })}
      {!roi && <g><DayChao d="M500 440 L490 520" w={11} /><DayChao d="M580 440 L590 520" w={11} /></g>}
      {roi && f < a && <g><DayChao d="M500 440 L490 520" w={11} /><DayChao d="M580 440 L590 520" w={11} /></g>}
      <g transform={roi && k < 1 && k > 0 ? `rotate(${k * 4} 540 700)` : undefined}><TuongSat x={540} y={roi ? 862 + k * 330 - giu * 130 : 850} s={s * 0.86} sang="#D89A66" /></g>
      {v("cha") && <g><Quang x={540} y={1060} r={300} id="dayCha" o={0.5} /></g>}
      {do_ && [[330, 450], [760, 480], [210, 760], [880, 780], [540, 1030]].map(([x, y], i) => f > [0, a * 0.5, a, b, 4][i] && <g key={i}><g transform={`translate(${x} ${y}) rotate(${[160, 200, 100, 260, 0][i]})`}><Dau s={0.5} trong="dat" /></g><DongDo x0={x} y0={y + 20} x1={x + (540 - x) * -0.35} y1={1960} i={i} w={44} /></g>)}
      {roi && <g><KhomLua cay={Array.from({ length: 64 }).map((_, i) => ({ x: 20 + i * 16.6, y: 1980, h: 760 + rnd(i) * 180 - Math.abs(i - 32) * 2, lech: (540 - (20 + i * 16.6)) * 0.35, i }))} moc={0.12 + 0.88 * em(di(f, a - 4, b))} chin={1} to={1.5} gio={8} /><Quang x={540} y={1300} r={700} c="#FFD04A" o={0.4 * em(di(f, a, b))} id="dayLua" /></g>}
    </g>
  );
};
const NguoiNho: React.FC<{ i: number; linh?: boolean }> = ({ i, linh }) => <Nguoi ai={linh ? "linh" : DAN[i % 6]} x={105} y={420} size={420} i={i} mat="neutral" />;

/* ============ 3. TỪ MIỆNG HỐ NHÌN XUỐNG ============ */
const MiengHo: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), cx = 540, cy = 830;
  const vong = (rx: number, ry: number, y: number, s: number) => Array.from({ length: 36 }).map((_, i) => { const t = (i / 36) * Math.PI * 2, k = 1 + (rnd(i + s) - 0.5) * 0.05; return `${(cx + Math.cos(t) * rx * k).toFixed(0)} ${(y + Math.sin(t) * ry * k).toFixed(0)}`; }).join(" L");
  const do_ = v("do");
  return (
    <g>
      <rect x={-40} width={1160} height={1920} fill="#5E4034" />{Array.from({ length: 50 }).map((_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={rnd(i + 20) * 1920} rx={12 + rnd(i + 4) * 22} ry={7 + rnd(i + 5) * 9} fill={i % 2 ? "#4A3028" : "#7A5A48"} />)}
      <Quang x={100} y={300} r={640} id="mhA" o={0.65} /><Quang x={1000} y={360} r={620} id="mhB" o={0.6} />
      {[[500, 640, 830, "#7E5638"], [452, 580, 840, "#5E3E2A"], [396, 506, 856, "#46301F"], [336, 430, 876, "#332118"], [280, 356, 896, "#241613"], [236, 296, 912, "#3A281C"]].map(([rx, ry, y, c], i) => <path key={i} d={`M${vong(+rx, +ry, +y, i * 40)}Z`} fill={c as string} stroke={L} strokeWidth={i ? 4 : 9} />)}
      {/* xẻng, dấu cuốc trên vách */}
      {Array.from({ length: 30 }).map((_, i) => { const t = (i / 30) * 6.28, r = 0.62 + rnd(i) * 0.3; return <path key={i} d={`M${cx + Math.cos(t) * 500 * r} ${850 + Math.sin(t) * 640 * r} l${Math.cos(t) * 34} ${Math.sin(t) * 40}`} stroke="#8A6248" strokeWidth={7} opacity={0.45} strokeLinecap="round" />; })}
      {/* Sửu nhìn từ trên: mặt ngửa lên, thân thu ngắn */}
      <g transform={`translate(540 ${925})`}><ellipse cx={0} cy={60} rx={170} ry={110} fill="#000" opacity={0.4} /><g style={{ filter: do_ ? "brightness(.72)" : "brightness(.86)" }}>
        <path d="M-30 96 L-44 168 L-8 172 L0 110 L10 172 L46 168 L30 96Z" fill="#3A302A" stroke={L} strokeWidth={5} /><ellipse cx={-28} cy={172} rx={23} ry={11} fill="#C99468" stroke={L} strokeWidth={4} /><ellipse cx={28} cy={172} rx={23} ry={11} fill="#C99468" stroke={L} strokeWidth={4} />
        <path d="M-112 64 Q-120 16 -60 10 L60 10 Q120 16 112 64 Q70 118 0 120 Q-70 118 -112 64Z" fill="#7E8A6A" stroke={L} strokeWidth={5} /><circle cx={-108} cy={80} r={20} fill="#D8A47A" stroke={L} strokeWidth={4} /><circle cx={108} cy={80} r={20} fill="#D8A47A" stroke={L} strokeWidth={4} />
        <svg x={-130} y={-150} width={260} height={252} viewBox="38 20 124 120"><MatSuu f={f} khoc={v("khoc") || do_} nham={do_ && f > 24} /></svg>
      </g></g>
      {do_ && <g><DongDo x0={520} y0={1400} x1={560} y1={985} i={0} w={1} /><DoXuong f={f} /></g>}
      {v("tay") && <g>
        <g transform={`translate(540 1500) rotate(${Math.sin(f / 3) * 1.2})`}><g stroke={L} strokeLinecap="round" fill="none"><path d="M-560 520 Q-330 260 -190 40" strokeWidth={176} /><path d="M-560 520 Q-330 260 -190 40" stroke="#56627A" strokeWidth={160} /><path d="M560 520 Q330 260 190 40" strokeWidth={176} /><path d="M560 520 Q330 260 190 40" stroke="#56627A" strokeWidth={160} /></g><Dau s={1.75} trong="vai" /><NganTay x={-196} /><NganTay x={196} f /></g></g>}
      {do_ && <g><g transform={`translate(540 1480) rotate(${Math.sin(f / 8) * 2})`}><g stroke={L} fill="none"><path d="M-560 520 Q-330 260 -190 40" strokeWidth={176} /><path d="M-560 520 Q-330 260 -190 40" stroke="#56627A" strokeWidth={160} /><path d="M560 520 Q330 260 190 40" strokeWidth={176} /><path d="M560 520 Q330 260 190 40" stroke="#56627A" strokeWidth={160} /></g><DauNghieng /><NganTay x={-200} /><NganTay x={200} f /></g></g>}
    </g>
  );
};
/** đấu nhìn từ sau khi nghiêng về phía trước: thấy đáy và lưng */
const DauNghieng: React.FC = () => <g strokeLinejoin="round"><path d="M-196 -120 L196 -120 L170 130 L-170 130Z" fill="#8A5E38" stroke={L} strokeWidth={8} /><path d="M-196 -120 L196 -120 L192 -84 L-192 -84Z" fill="#B88852" stroke={L} strokeWidth={6} /><path d="M-170 130 L-140 190 L140 190 L170 130Z" fill="#6A4426" stroke={L} strokeWidth={8} /><path d="M-184 -30 Q0 -14 184 -30 M-178 40 Q0 58 178 40" stroke="#6A4426" strokeWidth={5} fill="none" /></g>;
const NganTay: React.FC<{ x: number; f?: boolean }> = ({ x, f }) => <g transform={`translate(${x} 20) scale(${f ? -1 : 1} 1)`} stroke={L} strokeLinecap="round">{[-54, -18, 18, 54].map((y) => <path key={y} d={`M-24 ${y} L52 ${y - 6}`} strokeWidth={46} />)}{[-54, -18, 18, 54].map((y) => <path key={y} d={`M-24 ${y} L52 ${y - 6}`} stroke="#B9825C" strokeWidth={34} />)}<path d="M-30 -84 Q-70 0 -34 88" strokeWidth={10} fill="#B9825C" /></g>;
const DoXuong: React.FC<{ f: number }> = ({ f }) => <g><path d="M380 1370 Q470 1120 500 985 L596 985 Q630 1120 700 1370Z" fill="#34231A" /><path d={cuc(150, (k) => { const t = (rnd(k) + f / 26) % 1; return [540 + (rnd(k + 300) - 0.5) * (300 - 214 * t), 1370 - 385 * t, rnd(k) * 180, 1.7 - t]; })} fill="#543A28" stroke="#20140F" strokeWidth={2.4} /><path d={cuc(54, (k) => [540 + Math.cos(k * 2.4) * (40 + rnd(k) * 150), 1010 + Math.sin(k * 2.4) * (20 + rnd(k) * 66), rnd(k) * 180, 0.8])} fill="#4E3524" stroke="#20140F" strokeWidth={2} /></g>;
const MatSuu: React.FC<{ f: number; khoc?: boolean; nham?: boolean }> = ({ f, khoc, nham }) => (
  <g stroke={L} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round"><circle cx={100} cy={84} r={50} fill="#D8A47A" /><path d="M50 88 Q40 44 64 34 L60 22 L80 30 L84 14 L100 28 L112 12 L120 30 L138 18 L136 36 Q160 46 150 88 Q144 62 128 58 Q108 70 92 58 Q70 62 50 88Z" fill="#1E181C" />
    <path d="M77 76 L91 70 M123 76 L109 70" strokeWidth={3.5} />{nham ? <path d="M78 87 Q85 92 92 87 M108 87 Q115 92 122 87" fill="none" strokeWidth={3.5} /> : <g fill={L}><circle cx={85} cy={86} r={6.5} /><circle cx={115} cy={86} r={6.5} /><circle cx={87} cy={83} r={2} fill="#fff" stroke="none" /><circle cx={117} cy={83} r={2} fill="#fff" stroke="none" /></g>}
    <path d="M91 111 Q100 103 109 111" fill="none" />{khoc && <path d={`M80 ${94 + (f % 30) * 0.6} q-4 7 0 9 q4 -2 0 -9Z M120 ${94 + ((f + 14) % 30) * 0.6} q-4 7 0 9 q4 -2 0 -9Z`} fill="#8FCBEF" strokeWidth={1.5} />}</g>
);

/* ============ 4. SÔNG TÔ LỊCH VÀ BỨC THÀNH ============ */
const Song: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), [a = 60] = mocs(variant), dem = v("dem") || v("guong");
  const sut = v("sut") ? di(f, a, a + 40) : 0, g = sut * sut;
  return (
    <g>
      <Nen c={dem ? DEM : ["#6FB4CC", "#C2DEC8", "#F4E6B8"]} h={1100} id="sTroi" />{dem ? <g><Sao /><circle cx={820} cy={300} r={76} fill="#F6EFCF" /><Quang x={820} y={300} r={260} c="#DCE4FF" o={0.4} id="sTrang" /></g> : <g><circle cx={830} cy={290} r={70} fill="#FFF2B0" /><May x={240} y={300} /><May x={640} y={460} s={0.7} /><May x={930} y={540} s={0.6} /></g>}
      <path d="M-40 800 Q120 700 300 760 T700 730 T1120 780 V1060 H-40Z" fill={dem ? "#1E2448" : "#8FB88A"} /><path d="M-40 880 Q200 800 480 860 T1120 840 V1060 H-40Z" fill={dem ? "#161B38" : "#6A9A62"} />
      {/* làng bên kia sông */}
      {[[90, 950, 0.34], [214, 930, 0.28], [330, 956, 0.32]].map(([x, y, s], i) => <NhaTranh key={i} x={x} y={y} s={s} toi={dem} den={dem && i === 1} />)}<Tre x={20} y={960} h={280} toi={dem} /><Tre x={420} y={960} h={250} toi={dem} i={2} />
      {/* thành */}
      <g transform={`translate(0 ${g * 60})`}><ThanhDat x0={470} x1={1180} y0={590 + g * 120} y1={1120} gian={!dem || !v("sut")} c={dem ? "#5C4658" : "#B88858"} d={dem ? "#41304A" : "#8A6040"} rang={!dem} /></g>
      {v("dap") && <g>{[[560, 596, 0], [700, 596, 1], [850, 596, 3], [1000, 596, 4]].map(([x, y, i]) => <Nguoi key={x} ai={{ ...DAN[i], banThan: undefined, headwear: "nonLa" }} x={x} y={y} size={210} dang={i % 2 ? "carve" : "bow"} i={i * 7} flip={i % 2 === 0} />)}{[0, 1, 2].map((i) => { const t = ((f * 1.6 + i * 190) % 560) / 560; return <Nguoi key={i} ai={{ ...DAN[i + 1], banThan: "ganhDat", headwear: "nonLa", hunch: false }} x={1120 - t * 620} y={1150} size={330} i={i * 11} flip dang="hug" />; })}</g>}
      {v("sut") && sut > 0 && <g>{Array.from({ length: 44 }).map((_, i) => { const t = Math.max(0, sut * 1.5 - rnd(i) * 0.5); return <path key={i} transform={`translate(${520 + rnd(i + 5) * 560 - t * 120} ${640 + rnd(i + 9) * 260 + t * t * 620}) rotate(${i * 50 + t * 200}) scale(${0.6 + rnd(i + 2) * 1.7})`} d="M-40 -20 L10 -34 L42 -6 L24 30 L-30 26Z" fill={i % 2 ? "#6A5064" : "#4E3A50"} stroke={L} strokeWidth={4} opacity={t > 0 && t < 1.15 ? 1 : 0} />; })}{Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={460 + i * 80} cy={1130 - Math.sin(sut * 3.1) * 60} rx={90 * sut + 10} ry={70 * sut} fill="#8A7A90" opacity={0.5 * Math.sin(sut * 3.1)} />)}</g>}
      <path d="M-40 1000 Q200 980 440 1012 Q760 1040 1120 1096 V1220 H-40Z" fill={dem ? "#2E3448" : "#8AA85A"} stroke={L} strokeWidth={5} />
      <Nuoc y={1130} h={820} c={v("guong") ? ["#5A6CA8", "#1A2248"] : dem ? ["#2C3A6A", "#101632"] : ["#7CC0B8", "#2C7480"]} gon={v("guong") ? 0 : dem ? 0.5 : 1} l={dem ? "#8A9AD0" : "#E4F6EE"} id="sNuoc" />
      {v("guong") && <g><circle cx={820} cy={1650} r={76} fill="#F6EFCF" opacity={0.75} /><g transform="translate(0 2268) scale(1 -1)" opacity={0.32}><ThanhDat x0={470} x1={1180} y0={590} y1={1120} c="#5C4658" d="#41304A" /></g><LaRoi f={f} t={a} /></g>}
      {v("sut") && sut > 0.5 && [0, 1, 2].map((i) => <ellipse key={i} cx={640 + i * 130} cy={1240 + i * 30} rx={(f - a) * 3.2 + i * 30} ry={((f - a) * 3.2 + i * 30) * 0.2} fill="none" stroke="#B8C4F0" strokeWidth={6} opacity={Math.max(0, 1 - (f - a) / 120)} />)}
      <path d="M-40 1960 V1700 Q90 1640 210 1740 Q330 1800 380 1960Z" fill={dem ? "#11152A" : "#4E7A40"} stroke={L} strokeWidth={5} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 30 - 10} 1800 q${Math.sin(f / 18 + i) * 14} -90 ${i % 2 ? 30 : -24} ${-190 - rnd(i) * 70}`} stroke={dem ? "#1E2648" : "#6FA04E"} strokeWidth={10} fill="none" strokeLinecap="round" />)}
    </g>
  );
};
const LaRoi: React.FC<{ f: number; t: number }> = ({ f, t }) => { const k = em(di(f, 0, t)); return <g transform={`translate(${330 + Math.sin(k * 9) * 90 * (1 - k)} ${820 + k * 620}) rotate(${(1 - k) * 220 * Math.sin(k * 6)})`}><path d="M-60 0 Q-10 -40 66 0 Q-10 34 -60 0Z M-84 6 L-60 0 L50 0" fill="#D8923A" stroke={L} strokeWidth={5} /></g>; };

/* ============ 5. TRÊN THUYỀN, GIỮA TRƯA ============ */
const ThuyenTrua: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), noi = useNoi(variant), [a = 18, b = 34] = mocs(variant);
  const vo = v("vo") ? di(f, a - 9, a) : 0, t = v("vo") ? di(f, a, b) : 0, gan = v("gan"), bp = Math.sin(f / 26) * 6;
  return (
    <g>
      <Nen c={["#4FA6C8", "#A8DCD0", "#FBEEC0"]} h={1150} id="tTroi" /><circle cx={540} cy={230} r={92} fill="#FFF4B8" /><Quang x={540} y={230} r={420} c="#FFF0A0" o={0.6} id="tNang" /><May x={170} y={420} s={0.8} /><May x={880} y={380} s={0.9} />
      <path d="M-40 900 Q260 840 560 880 T1120 860 V1100 H-40Z" fill="#82B478" /><Tre x={90} y={960} h={330} /><Tre x={960} y={950} h={380} i={3} /><ThanhDat x0={360} x1={760} y0={800} y1={950} /><Nuoc y={940} h={1000} c={["#8AD0BE", "#2A7C88"]} id="tNuoc" />
      <g transform={gan ? "translate(-330 -560) scale(1.72)" : undefined}>
        <g transform={`translate(0 ${bp})`}><Thuyen x={530} y={1370} s={1.02} />
          <path d="M110 1370 H930 L900 1330 H150Z" fill="#B07A48" stroke={L} strokeWidth={5} />
          {!v("trong") && <OngGia x={v("doi") ? 300 : 320} y={1358} s={0.92} dang="gio" t={vo} noi={noi} />}
          {v("trong") && <g transform="translate(300 1336)"><HatTo s={0.3} r={-14} /><Quang x={0} y={0} r={110} c="#FFF0A0" o={0.8} id="tHat" /></g>}
        </g>
      </g>
      {vo >= 1 && f < a + 10 && <g transform={gan ? "translate(260 1180)" : "translate(330 1020)"}>{Array.from({ length: 12 }).map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M0 ${-60 - (f - a) * 14} V${-130 - (f - a) * 22}`} stroke="#FFF8D0" strokeWidth={14} strokeLinecap="round" />)}</g>}
      {t > 0 && <g><rect x={-40} width={1160} height={1920} fill="#04060F" opacity={0.93 * t} />{t >= 1 && <Sao h={900} n={70} />}</g>}
    </g>
  );
};

/* ============ 6. TRANH CŨ: NĂM ĐÓI ============ */
const GIAY = "#E9D9B4";
const Tranh: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), [a = 30] = mocs(variant), M = "#4A2E22";
  const gay = (i: number) => ({ ...DAN[i % 6], build: "thin" as const, gaunt: true, banThan: undefined });
  return (
    <g>
      <rect x={-40} width={1160} height={1920} fill={GIAY} />{Array.from({ length: 90 }).map((_, i) => <path key={i} d={`M${rnd(i) * 1080} ${rnd(i + 100) * 1920} l${14 + rnd(i + 3) * 26} ${(rnd(i + 5) - 0.5) * 12}`} stroke={i % 2 ? "#FFF6DC" : "#CDB88A"} strokeWidth={3} />)}
      <rect x={34} y={40} width={1012} height={1480} fill="none" stroke={M} strokeWidth={12} /><rect x={56} y={62} width={968} height={1436} fill="none" stroke="#A83A26" strokeWidth={5} />
      <g style={{ filter: "sepia(.42) saturate(1.05) contrast(.96)" }}>
        {v("doi") && <g><circle cx={800} cy={300} r={96} fill="#C8452A" stroke={M} strokeWidth={7} /><path d="M56 900 Q300 840 560 890 T1024 870 V1498 H56Z" fill="#C9A668" stroke={M} strokeWidth={6} />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${90 + rnd(i) * 880} ${960 + rnd(i + 7) * 480} l34 22 l26 -14 l30 26 m-56 -12 l-8 30`} stroke={M} strokeWidth={5} fill="none" />)}
          <path d="M200 900 Q190 700 230 560 M222 700 L130 600 M226 640 L320 540 M214 780 L300 720" stroke={M} strokeWidth={20} fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map((i) => <Nguoi key={i} ai={gay(i + 1)} x={250 + i * 160} y={1330 - (i % 2) * 40} size={460 - i * 22} mat="sad" dang={i % 2 ? "hug" : "idle"} i={i} />)}</g>}
        {v("chia") && <g><path d="M56 780 H1024 V1498 H56Z" fill="#D4B274" stroke={M} strokeWidth={6} /><NhaTranh x={790} y={900} s={1.1} mo={1} /><Bo x={250} y={1330} s={1} day={0.9} /><OngGia x={480} y={1330} s={0.9} dang="gat" ao="#7C9A7E" />{[0, 1, 2].map((i) => <Nguoi key={i} ai={{ ...gay(i + 2), banThan: i ? undefined : "dauRong" }} x={740 + i * 118} y={1360 - i * 22} size={440 - i * 30} mat={i ? "sad" : "happy"} dang={i ? "hug" : "hold"} flip i={i} />)}</g>}
        {v("song") && <g><path d="M56 420 Q300 330 560 400 T1024 380 V1498 H56Z" fill="#A8B878" stroke={M} strokeWidth={6} /><path d="M700 400 Q420 620 620 820 Q860 1040 420 1230 Q300 1300 330 1498 H820 Q760 1330 900 1210 Q1060 1010 800 800 Q680 640 860 396Z" fill="#5E9AA8" stroke={M} strokeWidth={7} />{Array.from({ length: 14 }).map((_, i) => { const t = (i / 14 + f / 400) % 1; return <path key={i} d={`M${600 + Math.sin(t * 7) * 130} ${480 + t * 960} q26 -14 52 0 t52 0`} stroke="#DDEEE6" strokeWidth={6} fill="none" />; })}{[[190, 700], [300, 920], [170, 1130], [930, 620], [940, 1420]].map(([x, y], i) => <NhaTranh key={i} x={x} y={y} s={0.46} />)}
          <g opacity={di(f, a - 8, a + 4)}><rect x={405} y={150} width={270} height={560} fill="#FBEFD2" stroke={M} strokeWidth={8} /><rect x={421} y={166} width={238} height={528} fill="none" stroke="#A83A26" strokeWidth={5} />{["SÔNG", "TÔ", "LỊCH"].map((t, i) => <text key={t} x={540} y={300 + i * 148} textAnchor="middle" fontSize={i === 1 ? 84 : 72} fontWeight={900} fill={i ? "#A83A26" : M} fontFamily="Be Vietnam Pro, sans-serif">{t}</text>)}</g></g>}
      </g>
    </g>
  );
};
/** bồ thóc đan tre, gốc giữa đáy, cao 420; day 0..1 */
const Bo: React.FC<{ x: number; y: number; s?: number; day?: number }> = ({ x, y, s = 1, day = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={-400} rx={170} ry={40} fill="#3A261A" stroke={L} strokeWidth={5} />{day > 0.2 && <g><path d="M-160 -398 Q-90 -500 0 -512 Q90 -500 160 -398 Q0 -350 -160 -398Z" fill={VANG} stroke={L} strokeWidth={5} /><path d={hat(60, (i) => { const u = (rnd(i) - 0.5) * 2, h = rnd(i + 70) * 96 * (1 - u * u); return [u * 140, -396 - h, rnd(i) * 180, 0.9]; })} fill={VANG_L} stroke={VANG_D} strokeWidth={2} /></g>}<path d="M-170 -400 Q0 -336 170 -400 L184 -10 Q0 40 -184 -10Z" fill="#C79A58" stroke={L} strokeWidth={6} />{Array.from({ length: 8 }).map((_, k) => <path key={k} d={`M${-172 - k * 1.6} ${-350 + k * 46} Q0 ${-288 + k * 46} ${172 + k * 1.6} ${-350 + k * 46}`} stroke="#8E6634" strokeWidth={6} fill="none" strokeDasharray={k % 2 ? "26 16" : "16 26"} />)}<path d="M-170 -400 Q0 -336 170 -400" stroke="#7A5228" strokeWidth={18} fill="none" /></g>
);

/* ============ 7. NHÀ BÀ NHIÊU ============ */
const NhaNhieu: React.FC<V> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-40} width={1160} height={1920} fill="#9A7650" />{Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${i * 52} 260 q10 450 0 950`} stroke="#7E5C3A" strokeWidth={6} fill="none" opacity={0.6} />)}{[480, 800, 1080].map((y) => <path key={y} d={`M-40 ${y} H1120`} stroke="#6A4A2C" strokeWidth={15} />)}
      <path d="M-40 -20 H1120 V250 Q540 330 -40 250Z" fill="#6E5230" stroke={L} strokeWidth={6} />{Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${i * 28} ${232 + Math.sin(i) * 16} l${i % 2 ? 8 : -10} 66`} stroke="#A88648" strokeWidth={7} strokeLinecap="round" />)}
      <rect x={640} y={420} width={330} height={430} fill="#CBE8C0" stroke={L} strokeWidth={9} /><circle cx={880} cy={520} r={40} fill="#FFF6C0" /><path d="M640 740 Q780 690 970 730 V850 H640Z" fill="#7FAE5C" /><Tre x={740} y={850} h={380} i={1} />{[705, 770, 835, 900].map((x) => <path key={x} d={`M${x} 420 V850`} stroke={L} strokeWidth={15} />)}{[705, 770, 835, 900].map((x) => <path key={`b${x}`} d={`M${x} 420 V850`} stroke="#B89058" strokeWidth={8} />)}
      <path d="M640 850 L330 1620 L980 1620 L970 850Z" fill="#FFF2B0" opacity={0.24} /><g fill="#FFF8D8">{Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={420 + ((rnd(i) * 500 + f * 0.4) % 500)} cy={900 + ((rnd(i + 4) * 600 + f * 0.6) % 600)} r={3} opacity={0.6} />)}</g>
      <path d="M-40 1210 H1120 V1960 H-40Z" fill="#7A5A40" stroke={L} strokeWidth={6} /><path d="M120 1430 L960 1400 L1080 1740 L20 1760Z" fill="#D8BC7C" stroke={L} strokeWidth={6} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${100 - i * 7} ${1456 + i * 25} L${974 + i * 9} ${1428 + i * 26}`} stroke="#B8944E" strokeWidth={4} />)}
      {/* treo: ngô, tỏi, nón, gùi; chum */}
      {[110, 190, 270].map((x, i) => <g key={x}><path d={`M${x} 260 V${430 + i * 22}`} stroke={L} strokeWidth={4} />{[0, 1, 2].map((k) => <ellipse key={k} cx={x + (k - 1) * 18} cy={460 + i * 22 + (k % 2) * 24} rx={15} ry={38} fill="#E8B840" stroke={L} strokeWidth={4} />)}</g>)}<g transform="translate(440 560)"><path d="M0 -80 L96 34 Q0 62 -96 34Z" fill="#DCC284" stroke={L} strokeWidth={5} /><path d="M-60 8 Q0 24 60 8 M-34 -26 Q0 -16 34 -26" stroke="#B0904E" strokeWidth={4} fill="none" /></g>
      {[[90, 1250, 1.1], [235, 1230, 0.8]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 -170 H60 L72 -140 Q120 -60 90 30 H-90 Q-120 -60 -72 -140Z" fill="#7A4632" stroke={L} strokeWidth={6} /><ellipse cy={-170} rx={64} ry={16} fill="#A87A52" stroke={L} strokeWidth={5} /><path d="M-92 -70 Q0 -44 92 -70" stroke="#A8664A" strokeWidth={6} fill="none" /></g>)}
      {/* hũ sành và nia thóc giống trước mặt */}
      <g transform="translate(700 1660)"><ellipse rx={190} ry={56} fill="#C8A054" stroke={L} strokeWidth={6} /><ellipse cy={-6} rx={160} ry={40} fill="#E4C480" /><path d={hat(70, (i) => [(rnd(i) - 0.5) * 250, -8 + (rnd(i + 30) - 0.5) * 50, rnd(i) * 180, 1])} fill={VANG} stroke="#7A5210" strokeWidth={2.4} /></g>
      <g transform="translate(250 1640)" stroke={L} strokeWidth={6}><path d="M-50 -150 H50 L58 -124 Q108 -70 92 14 Q0 50 -92 14 Q-108 -70 -58 -124Z" fill="#8A4E34" /><ellipse cy={-150} rx={52} ry={14} fill="#1E1418" /><path d="M-82 -50 Q0 -24 82 -50" stroke="#C07A54" fill="none" /></g>
    </g>
  );
};

/* ============ 8. CÔNG TRƯỜNG ĐẮP THÀNH ============ */
const CongTruong: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant);
  return (
    <g>
      <Nen c={["#C87A4A", "#E8B070", "#F6DCA0"]} h={1000} id="cTroi" /><circle cx={250} cy={330} r={84} fill="#FFE6A0" /><May x={760} y={260} c="#F8D8A8" /><May x={420} y={470} s={0.6} c="#F8D8A8" />
      <path d="M-40 760 Q300 700 600 750 T1120 720 V1000 H-40Z" fill="#B88A58" /><ThanhDat x0={-80} x1={1170} y0={500} y1={1090} gian rang c="#B98656" d="#8A5C3A" />
      {/* đoạn sụt hình chữ V giữa thành */}
      <path d="M330 470 L420 800 L470 1010 L640 1030 L700 800 L800 470Z" fill="#E9BE80" stroke={L} strokeWidth={7} />{Array.from({ length: 22 }).map((_, i) => <path key={i} transform={`translate(${340 + rnd(i) * 440} ${1010 + rnd(i + 5) * 90}) rotate(${i * 47}) scale(${0.8 + rnd(i + 8) * 1.2})`} d="M-40 -20 L10 -34 L42 -6 L24 30 L-30 26Z" fill={i % 2 ? "#9A6C46" : "#7E5436"} stroke={L} strokeWidth={4} />)}
      {[[160, "#8A2E3A"], [930, "#4A2860"]].map(([x, c], i) => <g key={i}><path d={`M${x} 1080 V300`} stroke={L} strokeWidth={15} /><path d={`M${x} 1080 V300`} stroke="#C9A860" strokeWidth={8} /><path d={`M${x} 310 q60 ${-16 + Math.sin(f / 8) * 12} 120 4 t100 ${Math.sin(f / 8 + 1) * 14} v150 q-50 ${14 + Math.sin(f / 8) * 10} -110 0 t-110 6Z`} fill={c as string} stroke={L} strokeWidth={5} /></g>)}
      <path d="M-40 1080 Q300 1050 600 1090 T1120 1070 V1960 H-40Z" fill="#C0925E" stroke={L} strokeWidth={6} />{Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M${rnd(i) * 1080} ${1140 + rnd(i + 4) * 740} q20 -9 44 0`} stroke="#8E6640" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {v("hang") && [0, 1, 2, 3, 4, 5].map((i) => <Nguoi key={i} ai={{ ...DAN[i], banThan: undefined, hunch: false }} x={90 + i * 180} y={1250 - (i % 2) * 14} size={380} mat="sad" i={i} />)}
      {/* quang gánh, đầm đất, xẻng rơi */}
      <g transform="translate(130 1720)" stroke={L} strokeWidth={6}><path d="M-100 0 H100 L70 90 H-70Z" fill="#B8944E" /><path d="M-92 0 Q0 -80 92 0Z" fill={DAT} /><path d="M-96 0 L0 -190 L96 0" fill="none" /></g><g transform="translate(960 1760) rotate(24)" stroke={L} strokeWidth={6}><rect x={-13} y={-330} width={26} height={300} fill="#C9A860" /><path d="M-60 -40 H60 V60 H-60Z" fill="#8A5A34" /></g>
    </g>
  );
};

/* ============ 9. TRƯỚNG CAO BIỀN ============ */
const Truong: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), dem = v("dem");
  return (
    <g>
      <Nen c={dem ? ["#1C1030", "#3A2050", "#241432"] : ["#4E2A66", "#7A4A86", "#54306A"]} id="trNen" />
      {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M540 -120 L${-160 + i * 140} 560 L${-90 + i * 140} 560Z`} fill={i % 2 ? "#D9A93C" : "#6A3A86"} opacity={dem ? 0.35 : 0.6} />)}<path d="M-40 545 Q30 620 100 545 T240 545 T380 545 T520 545 T660 545 T800 545 T940 545 T1120 545 V510 H-40Z" fill="#D9A93C" stroke={L} strokeWidth={5} />
      {/* bình phong bản đồ sông */}
      <g transform="translate(0 30)"><rect x={270} y={640} width={620} height={500} fill="#E8D8B0" stroke={L} strokeWidth={9} /><path d="M476 640 V1140 M684 640 V1140" stroke={L} strokeWidth={6} /><path d="M300 800 Q420 720 520 850 T720 900 T880 820" stroke="#4A8EA0" strokeWidth={30} fill="none" /><path d="M560 900 h190 v140 h-190Z M590 900 v-26 h26 v26 M650 900 v-26 h26 v26 M710 900 v-26 h26 v26" fill="none" stroke="#8A2E2A" strokeWidth={8} />{[[350, 960], [400, 1030], [330, 1050]].map(([x, y]) => <path key={x} d={`M${x - 24} ${y} L${x} ${y - 30} L${x + 24} ${y}Z`} fill="#8A6A3A" stroke={L} strokeWidth={4} />)}<circle cx={520} cy={850} r={40} fill="none" stroke="#C8281E" strokeWidth={9} /></g>
      {[[60, 0], [1020, 1]].map(([x, i]) => <g key={i}><rect x={x - 30} y={540} width={60} height={760} fill="#8A2A2A" stroke={L} strokeWidth={6} /><path d={`M${x - 30} 640 h60 M${x - 30} 1180 h60`} stroke="#D9A93C" strokeWidth={16} /></g>)}
      <path d="M-40 1180 H1120 V1960 H-40Z" fill={dem ? "#3A1E2A" : "#7A2E34"} stroke={L} strokeWidth={6} /><path d="M100 1270 L980 1270 L1120 1860 L-40 1860Z" fill={dem ? "#57283C" : "#A8404A"} stroke="#D9A93C" strokeWidth={9} />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${190 + i * 175} ${1560 + (i % 2) * 120})`} stroke="#D9A93C" strokeWidth={5} fill="none" opacity={0.6}><circle r={46} /><path d="M-30 0 Q0 -38 30 0 Q0 38 -30 0Z" /></g>)}
      {/* kỷ trà */}
      {!v("trongBan") && <g transform="translate(792 1420)" stroke={L} strokeWidth={6}><path d="M-230 -70 H210 L180 -40 H-200Z" fill="#5A2A1E" /><path d="M-190 -40 L-214 90 H-170 L-160 -40 M150 -40 L170 90 H126 L120 -40" fill="#5A2A1E" /><g transform="translate(-120 -108)"><path d="M-44 36 Q-62 -8 -30 -28 H30 Q62 -8 44 36Z" fill="#C8E0D0" /><path d="M42 -6 Q80 -24 84 -46 M-52 -4 q-30 -2 -22 26 q8 14 26 6" fill="none" /><path d="M-16 -30 q16 -20 32 0" fill="#C8E0D0" /></g><g transform="translate(20 -82)"><path d="M-26 -16 H26 Q22 12 0 12 Q-22 12 -26 -16Z" fill="#E8F0E4" /></g></g>}
      {dem && <g><Quang x={930} y={1180} r={560} id="trDen" o={0.7} /><g transform="translate(930 1356)"><path d="M-20 0 H20 L12 -90 H-12Z" fill="#D9A93C" stroke={L} strokeWidth={5} /><g transform="translate(0 -92)"><Lua0 f={f} /></g></g></g>}
      {!dem && <Quang x={540} y={700} r={700} c="#FFE0A0" o={0.25} id="trSang" />}
    </g>
  );
};
const Lua0: React.FC<{ f: number }> = ({ f }) => <path d={`M-14 0 Q-20 -30 ${Math.sin(f / 4) * 5} -64 Q20 -30 14 0Z`} fill="#FFC44A" stroke={L} strokeWidth={4} />;

/* ============ 10. NHÀ ÔNG KHOAN, BÀN THỜ CÁI ĐẤU ============ */
const NhaKhoan: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), [a = 70] = mocs(variant), ngay = v("ngay"), tat = v("tat") ? di(f, a, a + 8) : 0;
  return (
    <g>
      <rect x={-40} width={1160} height={1920} fill={ngay ? "#B08A62" : "#57443E"} />{Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${i * 52} 300 q-9 450 0 980`} stroke={L} strokeWidth={5} fill="none" opacity={0.18} />)}
      <path d="M-40 -20 H1120 V230 L540 330 L-40 230Z" fill={ngay ? "#7A5A34" : "#33262A"} stroke={L} strokeWidth={6} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${i * 90} -20 L${270 + i * 45} 300`} stroke={L} strokeWidth={9} opacity={0.5} />)}
      {[120, 960].map((x) => <g key={x}><rect x={x - 32} y={230} width={64} height={1080} fill={ngay ? "#7A4E2E" : "#42302C"} stroke={L} strokeWidth={6} /><path d={`M${x - 10} 260 V1290`} stroke={L} opacity={0.3} strokeWidth={5} /></g>)}
      {/* ban thờ: vách gỗ son cũ, chữ ƠN */}
      <rect x={300} y={430} width={480} height={430} fill={ngay ? "#8E3A2A" : "#5E2824"} stroke={L} strokeWidth={8} /><rect x={322} y={452} width={436} height={386} fill="none" stroke="#C9973A" strokeWidth={6} /><g transform="translate(540 560)"><circle r={74} fill="#C9973A" stroke={L} strokeWidth={5} /><text y={24} textAnchor="middle" fontSize={68} fontWeight={900} fill="#6A1E18" fontFamily="Be Vietnam Pro, sans-serif">ƠN</text></g>
      <path d="M220 900 H860 L900 960 H180Z" fill={ngay ? "#9A6238" : "#5E3E2C"} stroke={L} strokeWidth={7} /><path d="M196 960 H884 V1010 H196Z" fill={ngay ? "#7E4C2A" : "#462C22"} stroke={L} strokeWidth={7} /><path d="M230 1010 V1300 H286 V1010 M794 1010 V1300 H850 V1010" fill={ngay ? "#7E4C2A" : "#462C22"} stroke={L} strokeWidth={7} /><path d="M286 1010 q60 70 127 0 q60 70 127 0 q60 70 127 0 q60 70 127 0" fill="none" stroke={L} strokeWidth={7} />
      {/* bát hương, oản, hoa, đèn */}
      <g transform="translate(330 898)" stroke={L} strokeWidth={5}><path d="M-46 -60 H46 Q56 -10 24 0 H-24 Q-56 -10 -46 -60Z" fill="#5A86A8" /><path d="M-12 -60 V-150 M0 -60 V-162 M12 -60 V-148" stroke="#A8322A" /><g fill="#FFB040" stroke="none"><circle cx={-12} cy={-152} r={5} /><circle cy={-164} r={5} /><circle cx={12} cy={-150} r={5} /></g></g>
      {[0, 1].map((k) => <path key={k} d={`M${326 + k * 8} 730 q${Math.sin(f / 13 + k) * 26} -70 0 -140 q${-Math.sin(f / 15 + k) * 30} -60 8 -130`} stroke="#E8E0D0" strokeWidth={7} fill="none" opacity={0.34} />)}
      <g transform="translate(760 898)"><path d="M-30 0 H30 L20 -30 H-20Z M-12 -30 H12 V-74 H-12Z" fill="#C9973A" stroke={L} strokeWidth={5} />{tat < 1 && !ngay && <g transform="translate(0 -74)" opacity={1 - tat}><Lua0 f={f} /></g>}{tat > 0 && <path d={`M0 -80 q${Math.sin(f / 8) * 20} -70 0 -150`} stroke="#C8C0C8" strokeWidth={8} fill="none" opacity={0.6} />}</g>
      <ellipse cx={540} cy={905} rx={130} ry={14} fill="#1E1214" opacity={0.55} />{v("dau") && <g><Dau x={540} y={834} s={0.94} cu trong={v("thoc") ? "thoc" : "rong"} />{ngay && <Quang x={540} y={830} r={230} c="#FFE08A" o={0.5} id="nkDau" />}</g>}{!v("dau") && <path d="M452 896 H628 M452 888 H628" stroke="#8A7A6A" strokeWidth={4} strokeDasharray="10 12" opacity={0.7} />}
      <path d="M-40 1290 H1120 V1960 H-40Z" fill={ngay ? "#94704E" : "#3E2E30"} stroke={L} strokeWidth={6} />{Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${rnd(i) * 1040} ${1350 + rnd(i + 3) * 520} q26 -10 60 0`} stroke={L} strokeWidth={5} opacity={0.22} fill="none" />)}
      {ngay && <path d="M-40 520 L470 1960 H-40Z" fill="#FFF0B8" opacity={0.2} />}
      {!ngay && <g><Quang x={760} y={800} r={640} o={0.62 * (1 - tat)} id="nkDen" /><rect x={-40} width={1160} height={1920} fill="#060714" opacity={0.12 + tat * 0.6} />{tat > 0 && <path d="M-40 380 L300 1960 H-40Z" fill="#8FA8E8" opacity={0.22 * tat} />}</g>}
      {v("bep") && <g transform="translate(800 1660)"><path d="M-120 20 L-150 90 M120 20 L150 90 M0 30 V96" stroke={L} strokeWidth={20} /><path d="M-130 -110 H130 Q150 0 90 30 H-90 Q-150 0 -130 -110Z" fill="#3A3438" stroke={L} strokeWidth={7} /><ellipse cy={-110} rx={134} ry={28} fill="#5A5258" stroke={L} strokeWidth={6} /></g>}
    </g>
  );
};

/* ============ 11. ĐÀN TẾ, TƯỢNG HẠ XUỐNG ============ */
const Dan: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), [a = 10, b = 90] = mocs(variant);
  const ha = v("ha") ? em(di(f, a, b)) : 1, quay = v("quay") ? f / 2.2 : 0, nen = v("nen");
  const y = -60 + ha * 1150;
  return (
    <g>
      <Nen c={v("quay") && Math.sin(quay / 9) > 0 ? ["#3A4A86", "#7A6A96", "#C88A7A"] : ["#12102E", "#3A1E4A", "#7A3040"]} h={1250} id="dTroi" /><Sao h={700} />
      {v("quay") && <g transform={`rotate(${quay * 4} 540 1200)`}><circle cx={540} cy={250} r={64} fill="#FFDC80" /><circle cx={540} cy={2150} r={54} fill="#E8ECFF" /></g>}
      {[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${i * 330 - 60 + Math.sin(f / 40 + i) * 20} ${330 + (i % 2) * 130}) scale(1.1 .6)`} d="M-150 20 Q-160 -20 -110 -22 Q-96 -64 -44 -52 Q-10 -92 44 -60 Q92 -70 104 -26 Q156 -24 148 20Z" fill="#1A1230" opacity={0.75} />)}
      <ThanhDat x0={-80} x1={1160} y0={800} y1={1150} c="#4E3648" d="#33222E" />
      {/* cờ phướn bùa quanh đàn */}
      {[90, 250, 830, 990].map((x, i) => <g key={x}><path d={`M${x} 1190 V${430 + (i % 3) * 40}`} stroke={L} strokeWidth={14} /><path d={`M${x} ${450 + (i % 3) * 40} q${40 + Math.sin(f / 9 + i) * 16} 120 ${6 + Math.sin(f / 9 + i) * 10} 300 l-64 -26 q20 -140 10 -274Z`} fill="#E8C850" stroke={L} strokeWidth={5} /><path d={`M${x - 10} ${520 + (i % 3) * 40} q-22 30 0 52 t-6 60 m-18 -40 h34 m-30 70 h34`} stroke="#B8241E" strokeWidth={7} fill="none" /></g>)}
      <path d="M-40 1160 H1120 V1960 H-40Z" fill="#4A2E2A" stroke={L} strokeWidth={6} /><path d="M60 1180 H1020 L1100 1330 H-20Z" fill="#6E463A" stroke={L} strokeWidth={6} /><path d="M-20 1330 H1100 V1400 H-20Z" fill="#54322A" stroke={L} strokeWidth={6} />
      {!nen && <g><ellipse cx={540} cy={1238} rx={270} ry={46} fill="#140A0C" stroke={L} strokeWidth={7} /><Quang x={540} y={1210} r={330} ry={140} c="#FFE070" o={0.6} id="dHo" /></g>}
      {nen && <ellipse cx={540} cy={1246} rx={320} ry={50} fill="#3A221E" stroke={L} strokeWidth={6} />}
      <DayChao d={`M450 -20 L440 ${y - 500}`} /><DayChao d={`M630 -20 L640 ${y - 500}`} />
      <defs><clipPath id="btDan"><path d="M-40 -100 H1120 V1230 H810 Q800 1270 540 1272 Q280 1270 270 1230 H-40Z" /></clipPath></defs>
      <g clipPath="url(#btDan)"><TuongSat x={540} y={nen ? 1268 : y + 150} s={nen ? 1.28 : 1.16} sang={nen ? "#8A9AD0" : "#E08A5A"} /></g>
      {nen && <g stroke="#FFD65A" fill="none" strokeLinecap="round" opacity={0.65 + 0.35 * Math.sin(f / 13)}><path d="M300 1262 L210 1310 L130 1300 M410 1288 L380 1370 L300 1420 M560 1294 L580 1390 L520 1470 M700 1284 L790 1360 L900 1370 M780 1256 L900 1280" strokeWidth={15} opacity={0.4} /><path d="M300 1262 L210 1310 L130 1300 M410 1288 L380 1370 L300 1420 M560 1294 L580 1390 L520 1470 M700 1284 L790 1360 L900 1370 M780 1256 L900 1280" strokeWidth={6} /><Quang x={540} y={1300} r={520} ry={190} c="#FFCC40" o={0.55} id="dNut" /></g>}
      {!nen && [[150, 1330], [940, 1330]].map(([x, y2], i) => <Duoc key={i} x={x} y={y2} i={i} cao={220} s={0.85} />)}
      {v("ha") && [[70, 1560, 0], [200, 1600, 2], [890, 1600, 4], [1020, 1560, 0]].map(([x, y2, i]) => <g key={x}><path d={`M${x + (x < 540 ? 40 : -40)} ${y2 - 250} L${x < 540 ? 440 : 640} -60`} stroke="#8A6A40" strokeWidth={9} /><Nguoi ai="linh" x={x} y={y2} size={440} dang="carve" flip={x > 540} i={i} loc={lua} /></g>)}
    </g>
  );
};

/* ============ 12. TRONG LÒNG ĐẤT ============ */
const LongDat: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), noi = useNoi(variant), gan = v("gan"), r = Math.sin(f / 2.2) * 1.4;
  return (
    <g>
      <Nen c={["#1C1112", "#2E1A14", "#140B0C"]} id="ldNen" />
      {Array.from({ length: 46 }).map((_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={560 + rnd(i + 40) * 1360} rx={16 + rnd(i + 2) * 40} ry={12 + rnd(i + 3) * 22} fill={i % 3 ? "#4A2E22" : "#5E5048"} stroke="#120A0B" strokeWidth={5} />)}
      <Quang x={540} y={1180} r={620} c="#FFC84A" o={0.62} id="ldSang" />
      <path d="M170 1480 Q110 900 330 760 Q540 690 750 760 Q970 900 910 1480 Q540 1580 170 1480Z" fill="#4A2C18" stroke="#120A0B" strokeWidth={8} /><Quang x={540} y={1230} r={440} c="#FFDC78" o={0.75} id="ldSang2" />
      <g transform={gan ? "translate(-388 -960) scale(1.72)" : undefined}>
        {/* vàng bạc đồng sắt găm quanh */}
        {Array.from({ length: 16 }).map((_, i) => { const t = Math.PI * (1.02 + (i / 15) * 0.96); return <g key={i} transform={`translate(${540 + Math.cos(t) * 372} ${1170 + Math.sin(t) * 360}) rotate(${i * 37})`}><path d="M-30 -14 Q0 -30 30 -14 L22 16 H-22Z" fill={["#E8B830", "#D8DEE8", "#B86A3A", "#4A5060"][i % 4]} stroke="#120A0B" strokeWidth={5} /></g>; })}
        <g transform={`translate(${r} 0)`}>
          <OngGia x={540} y={1450} s={1} dang="om" noi={noi} met={!v("ngo")} ngo={v("ngo")} cui={gan ? 4 : 9} ao="#B8A878" />
        </g>
      </g>
      {/* nghìn cân sắt đè xuống lưng */}
      {!gan && <g transform={`translate(0 ${r * 0.6})`} strokeLinejoin="round"><path d="M-40 -20 H1120 V700 L900 752 Q740 880 540 884 Q340 880 180 752 L-40 700Z" fill="#1E222C" stroke="#0C0A0E" strokeWidth={10} /><path d="M180 738 Q340 862 540 866 Q740 862 900 738" stroke="#8A94AE" strokeWidth={7} fill="none" opacity={0.7} />{[60, 250, 440, 640, 830, 1000].map((x) => <path key={x} d={`M${x} -20 V${640 + Math.sin(x) * 30}`} stroke="#0F1218" strokeWidth={12} />)}{[200, 420].map((y) => <path key={y} d={`M-40 ${y} Q540 ${y + 60} 1120 ${y}`} stroke="#353B4A" strokeWidth={9} fill="none" />)}<text x={540} y={590} textAnchor="middle" fontSize={78} fontWeight={900} letterSpacing={6} fill="#3A4152" fontFamily="Be Vietnam Pro, sans-serif">NGHÌN CÂN SẮT</text></g>}
      <g fill="#8A6A50">{Array.from({ length: 22 }).map((_, i) => { const t = ((f * 1.5 + rnd(i) * 160) % 160) / 160; return <circle key={i} cx={240 + rnd(i + 4) * 600} cy={(gan ? 100 : 850) + t * 620} r={3 + rnd(i) * 5} opacity={1 - t} />; })}</g>
    </g>
  );
};

/* ============ 13. LÀNG ĐÊM ============ */
const Lang: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), [a = 20, b = 60, c = 100] = mocs(variant), M = [a, b, c, c + 22, c + 40], cua = v("cua") || v("sang");
  const N = [[230, 1010, 0.74], [850, 960, 0.7], [520, 800, 0.5], [130, 1400, 0.96], [930, 1390, 0.96]];
  return (
    <g>
      <Nen c={["#0A1030", "#1E2654", "#3A3A62"]} id="lTroi" /><Sao /><path d="M800 180 a80 80 0 1 0 60 130 a66 66 0 0 1 -60 -130Z" fill="#F2EBC8" /><Tre x={60} y={820} h={480} toi /><Tre x={1010} y={790} h={520} toi i={2} /><Tre x={360} y={720} h={300} toi i={4} />
      <path d="M-40 760 Q400 700 1120 750 V1960 H-40Z" fill="#232A44" stroke={L} strokeWidth={5} /><path d="M500 800 Q600 900 470 1060 Q320 1260 470 1500 Q560 1660 480 1960 H860 Q840 1600 680 1440 Q560 1260 680 1080 Q760 930 590 800Z" fill="#4E5070" stroke={L} strokeWidth={5} />
      {N.map(([x, y, s], i) => { const mo = v("sang") ? em(di(f, M[i] - 10, M[i] + 12)) * 0.95 : v("cua") ? em(di(f, M[i], M[i] + 12)) * 0.55 : 0; return <g key={i}>{mo > 0 && <Quang x={x} y={y - 90 * s} r={360 * s * mo + 60} o={0.75} id={`lDen${i}`} />}<NhaTranh x={x} y={y} s={s} toi den={cua} mo={mo}>{mo > 0.1 && <g clipPath={undefined}><Nguoi ai={{ ...DAN[i], banThan: v("sang") ? "dauVai" : undefined }} x={i % 2 ? 14 : 20} y={0} size={186} mat="surprised" dang={v("sang") ? "hold" : "idle"} i={i} loc="brightness(.8) sepia(.25)" /></g>}</NhaTranh></g>; })}
      {v("chay") && <g transform={`translate(${-Math.sin(f / 60) * 20} ${Math.abs(Math.sin(f / 4)) * -16})`}><Nguoi ai="khoan" x={600 - f * 0.9} y={1650 - f * 1.6} size={600 - f * 0.8} back dang="flail" i={1} loc={toi} /></g>}
      {v("sang") && [0, 1, 2, 3].map((i) => { const t = ((f + i * 34) % 140) / 140; return <g key={i}><Nguoi ai={DAN[(i + 2) % 6]} x={560 + Math.sin(t * 5 + i) * 60} y={1080 + t * 640} size={250 + t * 320} dang="hold" mat="determined" i={i * 5} loc={lua} /></g>; })}
      {!cua && <rect x={-40} width={1160} height={1920} fill="#060A20" opacity={0.18} />}
    </g>
  );
};
/** cửa nhà bà Nhiêu hé, nhìn từ sau lưng ông Khoan quỳ ngoài hiên */
const CuaHe: React.FC<V> = () => (
  <g>
    <rect x={-40} width={1160} height={1920} fill="#3A3448" />{Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${i * 48} 200 V1330`} stroke="#2A2438" strokeWidth={6} />)}<path d="M-40 -20 H1120 V270 Q540 350 -40 270Z" fill="#2E2634" stroke={L} strokeWidth={6} />{Array.from({ length: 36 }).map((_, i) => <path key={i} d={`M${i * 31} ${258 + Math.sin(i * 2) * 14} l${i % 2 ? 9 : -9} 72`} stroke="#54465A" strokeWidth={7} strokeLinecap="round" />)}
    <rect x={290} y={420} width={500} height={920} fill="#FFBE5C" stroke={L} strokeWidth={10} /><Quang x={540} y={900} r={760} id="chSang" o={0.7} /><path d="M290 1340 L120 1960 H960 L790 1340Z" fill="#FFC86A" opacity={0.5} />
    <Nguoi ai="nhieu" x={560} y={1340} size={760} mat="surprised" dang="hug" loc="brightness(.92) sepia(.15)" />
    <path d="M290 420 L420 470 V1390 L290 1340Z" fill="#6A4C36" stroke={L} strokeWidth={8} /><path d="M790 420 L690 460 V1380 L790 1340Z" fill="#6A4C36" stroke={L} strokeWidth={8} /><path d="M330 440 V1360 M372 456 V1376 M740 444 V1360" stroke={L} strokeWidth={5} opacity={0.6} />
    <path d="M-40 1340 H290 M790 1340 H1120" stroke={L} strokeWidth={8} /><g transform="translate(130 900)" stroke={L} strokeWidth={5}><path d="M0 -130 L90 0 Q0 30 -90 0Z" fill="#8A7A5A" /></g><g transform="translate(950 1190)" stroke={L} strokeWidth={6}><path d="M-60 -120 H60 Q110 -20 70 140 H-70 Q-110 -20 -60 -120Z" fill="#4A3A48" /></g>
  </g>
);
/** ba gian bếp xếp tầng, nhà nào cũng mở chum */
const BaBep: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), [a = 60] = mocs(variant);
  return (
    <g><rect x={-40} width={1160} height={1920} fill="#12101E" />
      {[0, 1, 2].map((i) => { const y = 120 + i * 490, on = di(f, i * 18, i * 18 + 10), d = i % 2; return <g key={i} opacity={on}><rect x={60} y={y} width={960} height={460} fill={["#6E4A34", "#5E4A44", "#6A5638"][i]} stroke={L} strokeWidth={9} /><path d={`M60 ${y} H1020 V${y + 70} Q540 ${y + 110} 60 ${y + 70}Z`} fill="#4A3424" stroke={L} strokeWidth={5} />{Array.from({ length: 16 }).map((_, k) => <path key={k} d={`M${90 + k * 60} ${y + 110} V${y + 380}`} stroke={L} opacity={0.22} strokeWidth={5} />)}<path d={`M60 ${y + 380} H1020 V${y + 460} H60Z`} fill="#3E2A20" stroke={L} strokeWidth={5} />
        <Quang x={d ? 230 : 850} y={y + 330} r={330} id={`bb${i}`} o={0.8} /><g transform={`translate(${d ? 210 : 870} ${y + 400})`}><path d="M-70 0 H70 M-50 0 L-60 30 M50 0 L60 30" stroke={L} strokeWidth={12} /><g transform="scale(.7)"><Lua1 i={i} /></g></g>
        <g transform={`translate(${d ? 620 : 470} ${y + 400}) rotate(${(d ? -1 : 1) * 0})`} stroke={L} strokeWidth={6}><path d="M-56 -170 H56 L70 -140 Q112 -60 82 20 H-82 Q-112 -60 -70 -140Z" fill={["#7A4632", "#5A6A72", "#8A6A42"][i]} /><ellipse cy={-170} rx={60} ry={16} fill="#140C0E" />{f > a && <path d="M-40 -168 Q-60 -90 -44 -20 Q-34 -70 -18 -166 M10 -166 Q14 -100 26 -50 Q34 -110 36 -168" fill="#231A1E" />}</g>
        <Nguoi ai={{ ...DAN[[4, 1, 5][i]], banThan: undefined }} x={d ? 800 : 290} y={y + 440} size={330} mat={f > a ? "surprised" : "neutral"} dang={f > a ? "hug" : "point"} flip={!!d} i={i} loc={lua} /></g>; })}
    </g>
  );
};
const Lua1: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame() + i * 9; return <path d={`M-60 0 Q-70 -50 ${-30 + Math.sin(f / 4) * 8} -80 Q-20 -50 -6 -60 Q${8 + Math.sin(f / 3) * 8} -110 24 -130 Q30 -70 48 -60 Q70 -30 60 0Z`} fill="#FF9A34" stroke={L} strokeWidth={5} />; };

/* ============ 14. CỔNG TRẠI ============ */
const CongTrai: React.FC<V> = () => (
  <g>
    <Nen c={DEM} h={1200} id="ctTroi" /><Sao />{[[170, 760], [330, 720], [760, 730], [930, 770]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 200} L${x + 130} ${y + 120} H${x - 130}Z`} fill={i % 2 ? "#3A2450" : "#4A2C60"} stroke={L} strokeWidth={5} />)}
    <path d="M-40 850 H1120 V1960 H-40Z" fill="#3A2E3E" stroke={L} strokeWidth={5} /><path d="M380 860 H700 L900 1960 H180Z" fill="#5A4654" />
    {Array.from({ length: 12 }).map((_, i) => i !== 5 && i !== 6 && i !== 4 && i !== 7 ? <path key={i} d={`M${20 + i * 92} 1150 V${640 + (i % 2) * 20} l30 -54 l30 54 V1150Z`} fill="#6A4A34" stroke={L} strokeWidth={6} /> : null)}<path d="M-20 800 H370 M710 800 H1110 M-20 1010 H370 M710 1010 H1110" stroke="#B08A54" strokeWidth={15} />
    <path d="M356 1180 V460 H412 V1180Z M668 1180 V460 H724 V1180Z" fill="#7A4A30" stroke={L} strokeWidth={7} /><path d="M300 400 H780 V470 H300Z" fill="#8A2A2A" stroke={L} strokeWidth={7} /><text x={540} y={452} textAnchor="middle" fontSize={48} fontWeight={900} fill="#F0C860" fontFamily="Be Vietnam Pro, sans-serif">TRẠI ĐẮP THÀNH</text>
    <Duoc x={330} y={1190} i={3} cao={330} /><Duoc x={750} y={1190} i={4} cao={330} />
    <Nguoi ai="linh" x={240} y={1230} size={470} i={2} loc={lua} /><Nguoi ai="linh" x={850} y={1230} size={470} flip i={5} loc={lua} />
    <path d="M300 1120 L790 1000 M780 1120 L290 1000" stroke={L} strokeWidth={19} /><path d="M300 1120 L790 1000 M780 1120 L290 1000" stroke="#B89058" strokeWidth={10} />
  </g>
);

/* ============ 15. LÚA NÂNG TƯỢNG ============ */
const COT: CayLua[] = Array.from({ length: 110 }).map((_, i) => { const u = (i / 109 - 0.5) * 2; return { x: 540 + u * 190, y: 1540, h: 640 + rnd(i) * 110 + (1 - u * u) * 60, lech: u * (70 + 120 * Math.abs(u)), i, dir: u > 0 ? 1 : -1 }; });
const Nang: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), [a = 0, b = 110, c = 200] = mocs(variant), tro = v("tro");
  const cao = tro ? 1 : em(di(f, a, b)), tan = tro ? di(f, b, b + 46) : 0, no = tro ? di(f, a, a + 40) : 0;
  const yT = 1180 - cao * 330;
  return (
    <g>
      <Nen c={["#0E1440", "#2E2A66", "#8A5A5A", "#E8A85A"]} h={1500} id="nTroi" /><Sao h={700} /><Quang x={540} y={1150} r={900} c="#FFD04A" o={0.6 * (0.4 + cao * 0.6)} id="nVang" />
      <g transform={tro ? `translate(0 ${em(di(f, b, b + 50)) * 260})` : undefined}><ThanhDat x0={-80} x1={1160} y0={930} y1={1480} c="#5E465A" d="#42304A" rang /></g>
      <path d="M-40 1440 Q300 1400 540 1430 T1120 1430 V1960 H-40Z" fill="#54382A" stroke={L} strokeWidth={6} /><ellipse cx={540} cy={1500} rx={300} ry={58} fill="#1A0E0E" stroke={L} strokeWidth={8} />
      {!tro && <g><path d={`M450 -20 q${30 + Math.sin(f / 9) * 14} 90 -10 190`} stroke="#B08A54" strokeWidth={15} fill="none" /><path d={`M630 -20 q${-30 + Math.sin(f / 8) * 14} 70 12 150`} stroke="#B08A54" strokeWidth={15} fill="none" /></g>}
      <TuongSat x={540} y={yT - (tro ? 0 : Math.sin(f / 20) * 6)} s={0.98} r={Math.sin(f / 30) * 1.4} tan={tan} sang="#FFD88A" />
      <KhomLua cay={COT.map((p) => ({ ...p, h: p.h - 330 + cao * 330 }))} to={1.15} gio={5} chin={1} />
      <path d={Array.from({ length: 17 }).map((_, i) => { const k = (i - 8) / 8; return `M${540 + k * 190} 1512 Q${540 + k * 190} ${1330 - cao * 90} ${540 + k * (190 + cao * 40)} ${yT + 90 + Math.abs(k) * 60}`; }).join("")} stroke="#8A5E14" strokeWidth={5} fill="none" opacity={0.75} />
      <path d="M240 1500 Q300 1560 540 1562 Q780 1560 840 1500 Q830 1590 540 1596 Q250 1590 240 1500Z" fill="#6E4A34" stroke={L} strokeWidth={6} />
      {tro && <g>{Array.from({ length: 70 }).map((_, i) => { const t = di(no, 0, 1), g = rnd(i) * 6.28, r = 120 + t * (200 + rnd(i + 3) * 520); return <path key={i} transform={`translate(${540 + Math.cos(g) * r} ${1430 - Math.abs(Math.sin(g)) * r * 1.5 * t - 40}) rotate(${i * 60 + f * 5}) scale(${1.1 - tan * 0.4})`} d="M-24 -10 Q0 -24 24 -10 L17 12 H-17Z" fill={tan > 0.5 ? "#5E5A5E" : ["#F2C230", "#E4E9F2", "#C8743E", "#4A5164"][i % 4]} stroke={L} strokeWidth={4} opacity={t > 0 ? 1 - tan * 0.7 : 0} />; })}{tan > 0 && <TroBay n={90} c="#A8A29C" />}</g>}
      {/* người nhỏ hai bên cho thấy độ lớn */}
      {!tro && [[90, 0], [200, 1], [880, 3], [990, 4]].map(([x, i]) => <Nguoi key={x} ai={{ ...DAN[i], banThan: "dauRong", hunch: false }} x={x} y={1590 + (i % 2) * 24} size={330} mat="surprised" dang={i % 2 ? "cheer" : "hold"} flip={x > 540} i={i} loc="brightness(.86) sepia(.2) saturate(1.2)" />)}
      {c > 0 && <TanBay n={36} x={540} y={1500} w={900} h={1200} />}
    </g>
  );
};

/* ============ 16. SỬU GIỮA BIỂN LÚA ============ */
const LenBo: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), [a = 50] = mocs(variant), k = em(di(f, 0, a)), y = 1760 - k * 420;
  const hang = (n: number, yy: number, h: number, s: number): CayLua[] => Array.from({ length: n }).map((_, i) => ({ x: -20 + (i * 1120) / (n - 1), y: yy, h: h + rnd(i + s) * 90, i: i + s }));
  return (
    <g>
      <Nen c={["#141A4A", "#4A3A70", "#D88A5A", "#FFD080"]} h={1500} id="lbTroi" /><Sao h={560} /><Quang x={540} y={1000} r={900} c="#FFE070" o={0.7} id="lbV" />
      <ThanhDat x0={-80} x1={1160} y0={880} y1={1260} c="#7E5E5C" d="#5A4048" /><KhomLua cay={hang(46, 1500, 330, 0)} to={0.9} />
      <Nguoi ai="suu" x={560 - k * 70} y={y} size={620} mat={k > 0.9 ? "cry" : "surprised"} dang={k > 0.9 ? "hug" : "spread"} loc="brightness(.96) sepia(.14)" />
      <Nguoi ai="khoan" x={250 + k * 60} y={1440} size={660} mat="cry" dang={k > 0.9 ? "hug" : "spread"} i={3} loc="brightness(.96) sepia(.14)" />
      <path d="M-40 1430 H330 Q400 1500 420 1960 H-40Z" fill="#6E4A34" stroke={L} strokeWidth={7} /><path d="M-40 1450 H320" stroke="#9A6E4A" strokeWidth={17} />
      <KhomLua cay={hang(40, 1990, 430, 50).filter((c) => c.x > 330)} to={1.3} /><TanBay n={40} y={1700} w={1000} h={1300} />
    </g>
  );
};

/* ============ 17. THẦN HIỆN GIỮA SÔNG ============ */
const SongLon: React.FC<{ y: number; a: number; c: string; l: string; p?: number }> = ({ y, a, c, l, p = 0 }) => {
  const f = useCurrentFrame(), d = Array.from({ length: 7 }).map((_, i) => `Q${-200 + i * 220 + 110} ${y - a * (1 + 0.3 * Math.sin(f / 17 + i + p))} ${-200 + (i + 1) * 220} ${y + Math.sin(f / 19 + i * 2 + p) * 14}`).join(" ");
  return <g><path d={`M-200 ${y} ${d} V1960 H-200Z`} fill={c} stroke={L} strokeWidth={6} /><path d={`M-200 ${y + 22} ${d.replace(/ (\d+(\.\d+)?)(?= \d)/g, " $1")}`} stroke={l} strokeWidth={11} fill="none" opacity={0.9} transform="translate(0 22)" /></g>;
};
const Than: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), noi = useNoi(variant), [a = 30, b = 46] = mocs(variant);
  const len = v("len") ? em(di(f, a, b + 40)) : 1, t = v("vo") ? di(f, a - 12, a) : 0, mat = v("mat"), bia = v("bia");
  return (
    <g>
      <Nen c={["#0C1448", "#1E4A7A", "#4FA0A0", "#F4D98A"]} h={1500} id="thTroi" /><Sao h={600} />
      {[0, 1, 2, 3, 4].map((i) => <May key={i} x={i * 270 - 30} y={250 + (i % 2) * 190} s={1.1} c={i % 2 ? "#E8C88A" : "#7AA8C0"} o={0.5} v={i % 2 ? 0.4 : -0.3} />)}
      <path d="M-40 1120 Q160 1060 330 1110 V1400 H-40Z M1120 1090 Q900 1060 760 1120 V1400 H1120Z" fill="#26485A" stroke={L} strokeWidth={5} />{!mat && [[90, 1120], [220, 1120], [970, 1100]].map(([x, y], i) => <NhaTranh key={i} x={x} y={y} s={0.3} toi den />)}
      <SongLon y={1270} a={90} c="#2A7A8A" l="#A8E4E0" />
      <g transform={mat ? "translate(-756 -60) scale(2.4)" : undefined}><g transform={`translate(0 ${(1 - len) * 900})`}><ThanToLich x={540} y={mat ? 1440 : 1500} s={0.96} dang={v("vo") ? "vo" : "the"} t={t} noi={noi} /></g></g>
      {t >= 1 && f < a + 14 && <g transform="translate(540 905)">{Array.from({ length: 18 }).map((_, i) => <path key={i} transform={`rotate(${i * 20})`} d={`M0 ${-70 - (f - a) * 30} V${-190 - (f - a) * 46}`} stroke="#FFF8D0" strokeWidth={20} strokeLinecap="round" opacity={1 - (f - a) / 14} />)}</g>}
      {!mat && <g><SongLon y={1470} a={110} c="#1E6478" l="#C8F2EC" p={2} /><SongLon y={1620} a={90} c="#154E64" l="#7CC4CC" p={4} />
        {Array.from({ length: 24 }).map((_, i) => { const u = ((f * (1 + rnd(i)) + rnd(i + 3) * 90) % 90) / 90; return <circle key={i} cx={130 + rnd(i + 7) * 820} cy={1480 - Math.sin(u * 3.14) * (120 + rnd(i) * 260)} r={5 + rnd(i + 1) * 9} fill="#DDF8F4" opacity={0.9 * (1 - u)} />; })}</g>}
      {bia && null}
    </g>
  );
};

/* ============ 18. MƯA TRO, THÀNH ĐỔ ============ */
const MuaTro: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), do_ = v("do") ? di(f, 4, 70) : 1;
  return (
    <g>
      <Nen c={["#3A3A5A", "#6E6270", "#B89A84"]} h={1300} id="mtTroi" /><path d="M-40 900 H1120 V1300 H-40Z" fill="#544A5A" />
      <g transform={`translate(0 ${do_ * 330}) rotate(${do_ * 3} 900 1200)`}><ThanhDat x0={420} x1={1200} y0={560} y1={1230} c="#8A6A5C" d="#624A44" rang gian={do_ < 0.4} /></g><g transform={`translate(0 ${do_ * 200})`}><ThanhDat x0={-120} x1={420} y0={700} y1={1230} c="#806254" d="#5A443E" /></g>
      {Array.from({ length: 30 }).map((_, i) => <path key={i} transform={`translate(${rnd(i) * 1080} ${1180 + rnd(i + 5) * 120}) rotate(${i * 47}) scale(${1 + rnd(i + 8) * 1.8})`} d="M-40 -20 L10 -34 L42 -6 L24 30 L-30 26Z" fill={i % 2 ? "#7A5C50" : "#5E463E"} stroke={L} strokeWidth={4} opacity={do_} />)}
      <path d="M-40 1240 Q300 1210 600 1250 T1120 1240 V1960 H-40Z" fill="#6A5452" stroke={L} strokeWidth={6} /><path d="M-40 1520 Q300 1490 600 1530 T1120 1510 V1960 H-40Z" fill="#8E8482" opacity={0.8} />
      {v("chay") && [0, 1, 2].map((i) => <Nguoi key={i} ai="linh" x={820 + i * 130 + f * 3.4 - i * 200} y={1330 + i * 26} size={430} mat="surprised" dang="flail" i={i * 4} />)}
      {v("song") && <g><Nuoc y={1180} h={300} c={["#4E9AA4", "#2E6A7A"]} id="mtNuoc" /><path d="M-40 1440 Q300 1400 600 1440 T1120 1430 V1960 H-40Z" fill="#6A5452" stroke={L} strokeWidth={6} /><Quang x={540} y={1180} r={560} ry={180} c="#FFE48A" o={0.5} id="mtVang" /></g>}
      <TroBay n={80} c="#B4AEA8" />
    </g>
  );
};

/* ============ 19. THUYỀN VỀ BẮC ============ */
const VeBac: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), [a = 60] = mocs(variant), k = di(f, 0, 170), m = di(f, a, a + 50);
  return (
    <g><Nen c={["#8E96A8", "#C0C2C4", "#D8D2C6"]} h={1000} id="vbTroi" /><path d="M-40 860 Q120 600 260 770 Q400 520 560 760 Q700 600 820 780 Q960 640 1120 820 V1000 H-40Z" fill="#A0A6B4" /><path d="M-40 920 Q200 760 420 880 T800 860 T1120 900 V1010 H-40Z" fill="#8A909E" />
      <Nuoc y={960} h={1000} c={["#AEB6BC", "#5E6A78"]} id="vbNuoc" l="#EDEFF0" />
      <g opacity={1 - m} transform={`translate(${590 + k * 120} ${1190 - k * 170}) scale(${0.66 - k * 0.36})`}><path d="M0 130 q-60 60 -160 90 M40 130 q60 60 170 80" stroke="#EDEFF0" strokeWidth={10} fill="none" /><Thuyen x={0} y={0} s={0.8} /><path d="M-30 -10 V-470" stroke={L} strokeWidth={18} /><path d="M-30 -460 Q150 -380 190 -60 L-30 -80Z" fill="#6A4A80" stroke={L} strokeWidth={7} /><path d="M-30 -330 L150 -280 M-30 -200 L184 -170" stroke={L} strokeWidth={5} /><Nguoi ai="caoBien" x={-170} y={10} size={330} back /></g>
      {[0, 1, 2, 3].map((i) => <May key={i} x={i * 330 - 80} y={880 + i * 50} s={1.7} c="#E6E6E4" o={0.4 + m * 0.55} v={i % 2 ? 0.7 : -0.5} />)}
      <Tre x={70} y={1960} h={960} i={2} toi /><path d="M-40 1960 V1780 Q200 1720 420 1960Z" fill="#3A4450" stroke={L} strokeWidth={5} /></g>
  );
};

/* ============ 20. GẶT LÚA ============ */
const Gat: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant);
  const hang = (n: number, y: number, h: number, s: number, loc: (x: number) => boolean = () => true): CayLua[] => Array.from({ length: n }).map((_, i) => ({ x: -20 + (i * 1120) / (n - 1), y, h: h + rnd(i + s) * 50, i: i + s })).filter((c) => loc(c.x));
  return (
    <g><Nen c={["#8CC8E0", "#D8ECC8", "#FFF0B8"]} h={1000} id="gTroi" /><circle cx={230} cy={310} r={84} fill="#FFF2A8" /><Quang x={230} y={310} r={380} c="#FFF4B0" o={0.6} id="gNang" /><May x={680} y={280} /><May x={930} y={430} s={0.6} />
      <path d="M-40 820 Q260 740 560 800 T1120 780 V1000 H-40Z" fill="#94BE82" /><Tre x={980} y={880} h={360} /><ThanhDat x0={-80} x1={330} y0={720} y1={960} c="#C89A68" d="#9A6E46" /><path d="M330 960 L420 880 L520 930 L640 900 L700 960Z" fill="#B88A5C" stroke={L} strokeWidth={5} /><NhaTranh x={780} y={930} s={0.44} />
      <path d="M-40 940 H1120 V1960 H-40Z" fill="#E4B93E" stroke={L} strokeWidth={5} /><KhomLua cay={hang(52, 1080, 140, 0)} to={0.5} vien={false} /><KhomLua cay={hang(46, 1220, 190, 60)} to={0.66} />
      {[[200, 1290, 0], [430, 1270, 1], [650, 1290, 3], [880, 1270, 4]].map(([x, y, i]) => <Nguoi key={x} ai={{ ...DAN[i], banThan: "liem", headwear: "nonLa", hunch: false }} x={x} y={y} size={370} mat="happy" dang={Math.sin(f / 14 + i) > 0 ? "bow" : "hold"} flip={i % 2 === 1} i={i * 5} back={v("lung")} />)}
      <KhomLua cay={hang(40, 1400, 200, 120, (x) => !v("bo") || x < 560)} to={0.85} />
      {v("bo") && <g><path d="M500 1370 Q760 1330 1120 1350 V1960 H420Z" fill="#A88458" stroke={L} strokeWidth={6} />{[600, 760, 920].map((x, i) => <path key={x} d={`M${x} ${1480 + i * 30} l-8 -30 M${x + 10} ${1480 + i * 30} l2 -34 M${x + 20} ${1480 + i * 30} l12 -26`} stroke="#D8AE4A" strokeWidth={7} />)}</g>}
      {!v("bo") && <g>{[[250, 1640], [830, 1660]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><path d="M-150 0 Q0 -60 150 0 Q0 60 -150 0Z" fill="#D8A832" stroke={L} strokeWidth={6} /><path d={hat(40, (i) => [(rnd(i) - 0.2) * 190, (rnd(i + 8) - 0.5) * 50, rnd(i) * 60 - 30, 1.1])} fill={VANG_L} stroke={VANG_D} strokeWidth={2} /><path d="M-40 -44 Q-20 0 -40 44" stroke="#8A5A20" strokeWidth={17} fill="none" /></g>)}</g>}
    </g>
  );
};

/* ============ 21. ĐẦU LÀNG, ÔNG KHOAN ĐONG THÓC ============ */
const DauLang: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant);
  return (
    <g><Nen c={["#D8805A", "#F2B878", "#FBE4AE"]} h={1150} id="dlTroi" /><circle cx={830} cy={560} r={110} fill="#FFE29A" /><May x={260} y={290} c="#FBD8B0" /><path d="M-40 860 Q300 800 620 850 T1120 830 V1150 H-40Z" fill="#A88E58" />
      {/* cây đa */}
      <path d="M40 1180 Q110 820 60 560 L230 520 Q210 800 330 1180Z" fill="#6E4C34" stroke={L} strokeWidth={7} /><path d="M120 1170 Q150 900 130 640 M230 1160 Q190 900 190 620 M100 700 q-40 160 -60 380 M240 640 q60 200 40 420" stroke="#4A3020" strokeWidth={9} fill="none" />{[[0, 420, 220], [210, 330, 250], [420, 440, 190], [90, 240, 190], [330, 220, 160]].map(([x, y, r], i) => <ellipse key={i} cx={x + Math.sin(f / 40 + i) * 5} cy={y} rx={r} ry={r * 0.72} fill={i % 2 ? "#5E7A3A" : "#6E8C44"} stroke={L} strokeWidth={5} />)}
      <NhaTranh x={920} y={1060} s={0.5} /><NhaTranh x={700} y={1030} s={0.38} /><path d="M-40 1100 Q400 1060 1120 1090 V1960 H-40Z" fill="#C89C62" stroke={L} strokeWidth={6} />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${rnd(i) * 1040} ${1180 + rnd(i + 3) * 700} q26 -10 60 0`} stroke="#9A7240" strokeWidth={6} fill="none" />)}
      {[0, 1, 2, 3, 4].map((i) => <Nguoi key={i} ai={{ ...DAN[(i + 1) % 6], banThan: "dauRong", hunch: false, ...(v("doi") ? { build: "thin" as const, gaunt: true } : {}) }} x={1010 - i * 96} y={1330 + i * 40} size={380 + i * 26} mat={i > 3 ? "happy" : "neutral"} dang="hold" flip i={i * 3} />)}
      <Bo x={170} y={1640} s={0.98} day={1} /><path d={hat(50, (i) => [40 + rnd(i) * 420, 1660 + rnd(i + 9) * 50, rnd(i) * 180, 1.1])} fill={VANG} stroke="#8A5E14" strokeWidth={2} />
    </g>
  );
};

/* ============ 22. SÔNG NGÀY NAY ============ */
const Nay: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), v = co(variant), [a = 60] = mocs(variant), nhin = v("nhin"), binh = v("binh");
  const D = ["#FFC86A", "#FF8A6A", "#8AD0FF", "#FFE7A8", "#B8F0C8"];
  if (nhin) return (
    <g><rect x={-40} width={1160} height={1920} fill="#0B1016" /><Nen c={["#12202A", "#0A0E14"]} id="nyNuoc" />
      {Array.from({ length: 15 }).map((_, i) => <g key={i} opacity={0.6}>{Array.from({ length: 11 }).map((_, k) => <rect key={k} x={30 + i * 74 + Math.sin(f / 16 + k * 0.9 + i) * (9 + k)} y={120 + k * 128 + (i % 3) * 30} width={22 + (k % 3) * 11} height={76} rx={11} fill={D[i % 5]} opacity={0.5 - k * 0.032} />)}</g>)}
      <g opacity={0.55 * em(di(f, a, a + 50))} transform={`translate(540 800) scale(2.1 ${2.1 + Math.sin(f / 18) * 0.04}) skewX(${Math.sin(f / 22) * 1.6})`} style={{ filter: "sepia(1) saturate(1.5) brightness(1.02)" }}><MatBong /></g>
      <Quang x={540} y={830} r={640} c="#FFD060" o={0.3 * em(di(f, a, a + 50))} id="nyBong" />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${((rnd(i) * 1200 + f * 0.7) % 1300) - 110} ${200 + i * 105} q60 -16 120 0 t120 0`} stroke="#5A7A86" strokeWidth={6} fill="none" opacity={0.6} />)}
      <path d="M-40 1640 H1120 V1960 H-40Z" fill="#6A6E72" stroke={L} strokeWidth={8} /><path d="M-40 1640 H1120 V1684 H-40Z" fill="#9AA0A4" stroke={L} strokeWidth={6} /></g>
  );
  return (
    <g><Nen c={binh ? ["#5A6AA0", "#D88A8A", "#FFD09A"] : ["#0C1024", "#2A2444", "#5A3A50"]} h={1150} id="nyTroi" />{binh && <circle cx={800} cy={620} r={90} fill="#FFE6B0" opacity={0.9} />}
      {Array.from({ length: 9 }).map((_, i) => { const h = 260 + rnd(i) * 440, x = i * 128 - 30; return <g key={i}><rect x={x} y={1000 - h} width={120} height={h} fill={binh ? (i % 2 ? "#7A6A8A" : "#8E7A92") : i % 2 ? "#1E2036" : "#282640"} stroke={L} strokeWidth={5} />{Array.from({ length: Math.floor(h / 54) * 3 }).map((_, k) => <rect key={k} x={x + 16 + (k % 3) * 34} y={1016 - h + Math.floor(k / 3) * 54} width={21} height={28} fill={rnd(i * 20 + k) > 0.45 ? (binh ? "#F8D8A8" : D[(i + k) % 5]) : "#14162A"} opacity={0.9} />)}</g>; })}
      <path d="M-40 1000 H1120 V1100 H-40Z" fill="#4A5060" stroke={L} strokeWidth={6} />{[80, 330, 580, 830, 1050].map((x, i) => <g key={x}><path d={`M${x} 1010 V700 q0 -40 50 -40`} stroke="#2A2E3A" strokeWidth={12} fill="none" />{!binh && <Quang x={x + 56} y={668} r={180} c="#FFD080" id={`nyDen${i}`} o={0.75} />}<ellipse cx={x + 58} cy={664} rx={24} ry={10} fill="#FFE8B0" stroke={L} strokeWidth={4} /></g>)}
      {[0, 1].map((i) => { const x = ((f * 5 + i * 620) % 1400) - 160; return <g key={i} transform={`translate(${i ? 1080 - x : x} 996)`}><path d="M-70 0 V-40 L-44 -44 L-24 -76 H34 L58 -44 L74 -38 V0Z" fill={i ? "#C84A4A" : "#E8E8EC"} stroke={L} strokeWidth={5} /><circle cx={-40} r={15} fill="#1A1A22" /><circle cx={44} r={15} fill="#1A1A22" /></g>; })}
      <path d="M-40 1100 H1120 L1120 1220 H-40Z" fill="#7C8490" stroke={L} strokeWidth={6} />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${i * 80} 1100 l-18 120`} stroke="#5A606C" strokeWidth={5} />)}
      <Nuoc y={1216} h={740} c={binh ? ["#8A6A80", "#3A3448"] : ["#161C26", "#07090E"]} l={binh ? "#F0C0B0" : "#56647A"} gon={0.6} id="nyN" />
      {!binh && Array.from({ length: 12 }).map((_, i) => <g key={i}>{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={60 + i * 86 + Math.sin(f / 13 + k + i) * 9} y={1240 + k * 70} width={20 + k * 5} height={44} rx={10} fill={D[i % 5]} opacity={0.5 - k * 0.08} />)}</g>)}
      {binh && <g><path d="M-40 1560 H1120 V1960 H-40Z" fill="#B8B0AC" stroke={L} strokeWidth={8} /><path d="M-40 1560 H1120 V1612 H-40Z" fill="#DCD4CC" stroke={L} strokeWidth={6} /><ellipse cx={560} cy={1582} rx={50} ry={9} fill="#000" opacity={0.25} /><HatTo x={560} y={1560} s={0.5} r={-8} /><Quang x={560} y={1556} r={190} c="#FFE890" o={0.8} id="nyHat" /></g>}
    </g>
  );
};
const MatBong = MatToLich;

/** rải vàng bạc đồng sắt lên cái đấu (mốc c1..c4) rồi sang cảnh tượng hạ (mốc c5) */
const RaiHa: React.FC<V> = ({ variant = "" }) => {
  const f = useCurrentFrame(), m = mocs(variant), k = m[4] ?? 200;
  return f < k ? <CanBanThan variant={`rai ${m.slice(0, 4).map((x) => "c" + x).join(" ")}`} /> : <Sequence from={k} layout="none"><Dan variant="ha c6 c90" /></Sequence>;
};
export const BT_BACKGROUNDS: Record<string, { label: string; outdoor?: boolean; variants?: Record<string, string>; render: (v?: string) => React.ReactNode }> = {
  banThanHo: { label: "Hố chân thành, mặt cắt đất, đêm đuốc (đứng miệng hố x≈.2 hoặc .8 y≈1004 size 520; dưới đáy x≈.5 y≈1600 size 470)", variants: { treo: "tượng sắt treo trên miệng hố", hang: "dân làng xếp hàng ôm đấu phủ vải, tượng treo", lap: "đổ lấp dần tới ngang lưng (mốc c: gối, lưng)", vang: "hố đầy thóc vàng", bia: "ảnh bìa: đủ người" }, render: (v) => <Ho variant={v} /> },
  banThanDayHo: { label: "Từ đáy hố nhìn lên: miệng hố tròn, trời sao, đầu người chụm vào, tượng sắt treo giữa", variants: { cha: "sáng phía người cha", do: "từng nhà đổ xuống", roi: "tượng rơi, lúa vọt lên đỡ (mốc c: rơi, đỡ)" }, render: (v) => <DayHo variant={v} /> },
  banThanMiengHo: { label: "Từ miệng hố nhìn xuống: cậu trai ngửa mặt dưới đáy", variants: { tay: "hai tay ôm đấu phủ vải ở mép dưới", do: "đấu nghiêng, dòng sẫm đổ xuống", khoc: "cậu trai khóc" }, render: (v) => <MiengHo variant={v} /> },
  banThanSong: { label: "Sông Tô Lịch xưa, bức thành đất đang đắp bên phải, làng bên kia sông", variants: { ngay: "ngày", dap: "phu đang đắp", dem: "đêm trăng", sut: "thành sụt xuống sông (mốc c)", guong: "sông đứng im như gương, lá rơi (mốc c)" }, render: (v) => <Song variant={v} /> },
  banThanThuyen: { label: "Thuyền gỗ giữa sông, trưa nắng; Ông Tô Lịch (ông già) ngồi mũi trái (khách ngồi x≈.74 y≈1400 size 560)", variants: { gan: "cận ông già", vo: "vỗ tay, trời tối sập (mốc c: vỗ, tối hẳn)", trong: "mũi thuyền trống, còn hạt thóc", doi: "hai người" }, render: (v) => <ThuyenTrua variant={v} /> },
  banThanTranh: { label: "Tranh cũ giấy dó: năm đói ngày xưa", variants: { doi: "đồng nứt, người gầy", chia: "Ông Tô Lịch gạt đấu chia thóc", song: "con sông mang tên ông (mốc c: hiện chữ)" }, render: (v) => <Tranh variant={v} /> },
  banThanNhaNhieu: { label: "Nhà tranh bà Nhiêu, ban ngày: nia thóc giống, hũ sành, cửa sổ song tre (ngồi y≈1600)", render: (v) => <NhaNhieu variant={v} /> },
  banThanCongTruong: { label: "Công trường đắp thành, nắng cam, đoạn thành sụt chữ V (đứng y≈1600)", variants: { hang: "hàng phu đứng phía sau" }, render: (v) => <CongTruong variant={v} /> },
  banThanTruong: { label: "Trướng của Cao Biền: bình phong vẽ sông, kỷ trà phải (ngồi sau kỷ x≈.74 y≈1480; quỳ x≈.28 y≈1660)", variants: { dem: "đêm, một ngọn đèn", trongBan: "không có kỷ trà" }, render: (v) => <Truong variant={v} /> },
  banThanNhaKhoan: { label: "Nhà ông Khoan: ban thờ chữ ƠN, cái đấu gỗ (đứng y≈1640)", variants: { dau: "có cái đấu trên ban", ngay: "ban ngày", dem: "đêm", tat: "đèn tự tắt (mốc c)", thoc: "đấu đầy thóc", bep: "nồi gạo bên phải" }, render: (v) => <NhaKhoan variant={v} /> },
  banThanDan: { label: "Đàn tế bùa phướn, tượng sắt khổng lồ", variants: { ha: "tượng hạ dần, lính kéo dây (mốc c: bắt đầu, xong)", quay: "ngày đêm quay", nen: "tượng đã đè kín, đất nứt ánh vàng (quỳ x≈.3 y≈1640)" }, render: (v) => <Dan variant={v} /> },
  banThanRaiHa: { label: "Cận rải vàng, bạc, đồng, sắt lên cái đấu rồi sang tượng sắt hạ xuống (mốc c1–c4: bốn thứ, c5: sang cảnh)", render: (v) => <RaiHa variant={v} /> },
  banThanLongDat: { label: "Trong lòng đất: Ông Tô Lịch ngồi đếm dưới nghìn cân sắt", variants: { gan: "cận mặt", ngo: "ngạc nhiên" }, render: (v) => <LongDat variant={v} /> },
  banThanLang: { label: "Làng tranh đêm trăng khuyết, đường làng chữ S", variants: { chay: "ông Khoan chạy vào làng", cua: "từng cửa hé (mốc c)", sang: "cửa mở sáng, dân ôm đấu đi ra (mốc c)" }, render: (v) => <Lang variant={v} /> },
  banThanCuaHe: { label: "Cửa nhà bà Nhiêu hé sáng, nhìn từ sau người quỳ ngoài hiên (quỳ quay lưng x≈.5 y≈1900)", render: (v) => <CuaHe variant={v} /> },
  banThanBaBep: { label: "Ba gian bếp xếp tầng, ba nhà cùng mở chum (mốc c: hoảng)", render: (v) => <BaBep variant={v} /> },
  banThanCongTrai: { label: "Cổng trại đắp thành, đêm đuốc, hai lính gác chéo cây (quỳ ngoài cổng x≈.5 y≈1640)", render: (v) => <CongTrai variant={v} /> },
  banThanNang: { label: "Cột lúa chín nâng pho tượng sắt giữa trời", variants: { tro: "vàng bạc bay lên, tượng hóa tro (mốc c: bay, tro)" }, render: (v) => <Nang variant={v} /> },
  banThanLenBo: { label: "Lúa nâng cậu trai lên miệng hố vào tay bố (mốc c: lên tới nơi)", render: (v) => <LenBo variant={v} /> },
  banThanThan: { label: "Ông Tô Lịch hiện giữa sông: áo vàng, mũ tía, thẻ vàng", variants: { len: "nước dựng, ông đứng lên (mốc c)", mat: "cận mặt", vo: "vỗ tay (mốc c)", bia: "ảnh bìa" }, render: (v) => <Than variant={v} /> },
  banThanTro: { label: "Mưa tro, thành đổ (đứng x≈.4 y≈1640)", variants: { do: "thành đang đổ", chay: "lính chạy", song: "bờ sông" }, render: (v) => <MuaTro variant={v} /> },
  banThanVeBac: { label: "Thuyền Cao Biền xa dần trong sương (mốc c: mất hút)", render: (v) => <VeBac variant={v} /> },
  banThanGat: { label: "Cả làng gặt lúa chân thành, nắng sớm", variants: { bo: "bờ đất bên phải (đứng x≈.72 y≈1640)", lung: "người gặt quay lưng" }, render: (v) => <Gat variant={v} /> },
  banThanDauLang: { label: "Gốc đa đầu làng, bồ thóc, hàng người cầm đấu (ngồi đong x≈.42 y≈1640)", variants: { doi: "năm đói, người gầy" }, render: (v) => <DauLang variant={v} /> },
  banThanNay: { label: "Sông Tô Lịch ngày nay, đêm đèn phố", variants: { nhin: "nhìn xuống mặt nước đen, bóng ông già (mốc c)", binh: "rạng sáng, hạt thóc trên thành cầu" }, render: (v) => <Nay variant={v} /> },
  banThanCan: { label: "Ảnh cận tập Người bán thần sông", variants: CAN_BT, render: (v) => <CanBanThan variant={v} /> },
};
