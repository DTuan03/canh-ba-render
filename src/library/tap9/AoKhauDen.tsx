import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { LINE } from "../Character";
import { clamp, FONT, Quang, r01, useHas, useUid } from "../SceneryVotVong";
import { Ban, Ng, Roi, X } from "./AoKhauNguoi";

/* HỘI ĐỀN ĐÔNG CUÔNG, buổi sáng bên sông Hồng (dựng). Chiếu hầu trải trên thềm trước cửa đền, sáng trời, khác mọi canh hầu đêm của kênh.
 * Chieu = từ chỗ người xem nhìn vào ban · Nhin = từ ban nhìn ra người xem, sông Hồng · Van = góc cung văn · Hoi = đường vào hội · Dat = cụ Hợi cầm tay dắt (vẽ riêng, đẹp nhất phim) */

export const useId2 = (k: string) => `aoKhau${k}-${useUid()}-`;
const Nui: React.FC<{ y: number; c: string[]; cao?: number }> = ({ y, c, cao = 1 }) => <g><path d={`M-20 ${y} L90 ${y - 190 * cao} L190 ${y - 90 * cao} L330 ${y - 270 * cao} L470 ${y - 120 * cao} L620 ${y - 230 * cao} L760 ${y - 100 * cao} L900 ${y - 290 * cao} L1020 ${y - 130 * cao} L1100 ${y - 200 * cao} V${y + 60} H-20Z`} fill={c[0]} /><path d={`M-20 ${y + 40} Q120 ${y - 110 * cao} 260 ${y - 20} Q400 ${y - 130 * cao} 560 ${y - 10} Q720 ${y - 120 * cao} 860 ${y - 20} Q980 ${y - 90 * cao} 1100 ${y} V${y + 120} H-20Z`} fill={c[1]} /></g>;
/** cây quế: thân thẳng, tán xanh non pha đỏ đồng */
export const Que: React.FC<{ x: number; y: number; s?: number; i?: number; t?: number }> = ({ x, y, s = 1, i = 0, t = 0 }) => { const f = useCurrentFrame(), a = Math.sin(f / 30 + i) * 1.2; return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`}><path d="M-13 0 L-8 -420 H8 L13 0Z" fill="#8A5A3A" stroke={LINE} strokeWidth={4} />{[[0, -470, 92], [-62, -390, 74], [62, -380, 78], [-30, -540, 66], [40, -560, 60], [0, -340, 70]].map(([cx, cy, r], k) => <ellipse key={k} cx={cx} cy={cy} rx={r} ry={r * 0.78} fill={[["#5E9A5A", "#73AE62", "#4E8A52", "#86B868", "#B87A52", "#5E9A5A"], ["#4A6A6A", "#567A74", "#3E5E62", "#62867A", "#7A6A62", "#4A6A6A"]][t][k]} stroke={LINE} strokeWidth={3.4} />)}</g>; };
/** cờ hội ngũ sắc hình vuông */
export const CoHoi: React.FC<{ x: number; y: number; h?: number; s?: number; i?: number }> = ({ x, y, h = 520, s = 1, i = 0 }) => { const f = useCurrentFrame() + i * 13, w = (k: number) => Math.sin(f / 9 + k) * 9; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 0 V${-h}`} stroke={LINE} strokeWidth={13} /><path d={`M0 0 V${-h}`} stroke="#C8923E" strokeWidth={7} />{[["#2F62A8", 150], ["#F2C94C", 118], ["#C8281E", 86], ["#FFF6E0", 54], ["#3E9A4E", 24]].map(([c, r], k) => <path key={k} d={`M${4} ${-h + 80 - (r as number) / 2} Q${(r as number) * 0.5} ${-h + 80 - (r as number) / 2 + w(1)} ${(r as number) * 1.05} ${-h + 80 - (r as number) / 2 + w(2)} L${(r as number) * 1.05} ${-h + 80 + (r as number) / 2 + w(2)} Q${(r as number) * 0.5} ${-h + 80 + (r as number) / 2 + w(1)} 4 ${-h + 80 + (r as number) / 2}Z`} fill={c as string} stroke={LINE} strokeWidth={3} />)}</g>; };
export const Nen: React.FC<{ x: number; y: number; i?: number; h?: number }> = ({ x, y, i = 0, h = 60 }) => { const f = useCurrentFrame() + i * 11, a = Math.sin(f / 4) * 3; return <g transform={`translate(${x} ${y})`}><rect x={-8} y={-h} width={16} height={h} fill="#D8402E" stroke={LINE} strokeWidth={3} /><path d={`M0 ${-h - 36 + a} Q13 ${-h - 12} 0 ${-h - 2} Q-13 ${-h - 12} 0 ${-h - 36}Z`} fill="#FFC04A" /><path d={`M0 ${-h - 20} Q6 ${-h - 9} 0 ${-h - 4} Q-6 ${-h - 9} 0 ${-h - 20}Z`} fill="#FFF3C0" /></g>; };
export const Khoi: React.FC<{ x: number; y: number; h?: number; k?: number; n?: number; w?: number }> = ({ x, y, h = 700, k = 0.4, n = 3, w = 28 }) => { const f = useCurrentFrame(); return <g fill="none" stroke="#FFFBEE" strokeLinecap="round">{Array.from({ length: n }).map((_, i) => { const s = Math.sin(f / 26 + i * 2), c = Math.cos(f / 31 + i); return <path key={i} d={`M${x + (i - n / 2) * 12} ${y} C${x + s * 46} ${y - h * 0.3} ${x - 60 * c + i * 14} ${y - h * 0.55} ${x + s * 90 + (i - 1) * 40} ${y - h}`} strokeWidth={w * (0.5 + i * 0.28)} opacity={k * (0.6 - i * 0.13)} />; })}</g>; };
export const Vien: React.FC<{ k?: number; c?: string }> = ({ k = 0.45, c = "#1A0C10" }) => { const id = useId2("vien"); return <g><defs><radialGradient id={id} cx="50%" cy="48%" r="74%"><stop offset="48%" stopColor={c} stopOpacity={0} /><stop offset="100%" stopColor={c} stopOpacity={k} /></radialGradient></defs><rect x={-20} y={-20} width={W + 40} height={H + 40} fill={`url(#${id})`} /></g>; };
/** nếp nhăn trên chiếu quanh (x,y) */
export const Nhan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" fill="none">{[["M-190 26 Q-110 -30 -20 14 Q60 50 170 0", 30], ["M-150 74 Q-60 24 40 66 Q120 92 210 52", 24], ["M-90 -30 Q-20 -64 70 -30 Q120 -14 180 -44", 20]].map(([d, w], i) => <g key={i}><path d={d as string} stroke="#7A5A26" strokeWidth={w as number} opacity={0.55} transform="translate(0 9)" /><path d={d as string} stroke="#FBE9B0" strokeWidth={(w as number) * 0.6} transform="translate(0 -5)" /><path d={d as string} stroke={LINE} strokeWidth={4} transform={`translate(0 ${(w as number) * 0.5 + 8})`} opacity={0.75} /></g>)}</g>;
/** chiếu cói hoa: phẳng lì; nhan = nhăn dưới chân */
export const Chieu3: React.FC<{ y0?: number; y1?: number; x0?: number; x1?: number; nhan?: boolean; toi?: boolean }> = ({ y0 = 1250, y1 = 1850, x0 = 250, x1 = 40, nhan, toi }) => {
  const m = toi ? "#D8B468" : "#EED48C", v = toi ? "#B88E46" : "#D2AE62", q = (t: number, k: number) => { const xl = x0 + (x1 - x0) * t, xr = W - xl; return xl + (xr - xl) * k; }, yy = (t: number) => y0 + (y1 - y0) * t;
  return <g strokeLinejoin="round"><path d={`M${x0 + 8} ${y0 + 14} H${W - x0 + 8} L${W - x1 + 14} ${y1 + 18} H${x1 + 10}Z`} fill="#000" opacity={0.22} /><path d={`M${x0} ${y0} H${W - x0} L${W - x1} ${y1} H${x1}Z`} fill={m} stroke={LINE} strokeWidth={6} />{Array.from({ length: 22 }).map((_, i) => { const t = ((i + 1) / 23) ** 1.25; return <path key={i} d={`M${q(t, 0)} ${yy(t)} H${q(t, 1)}`} stroke={v} strokeWidth={2.4 + t * 2.4} />; })}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${q(0, (i + 1) / 12)} ${y0} L${q(1, (i + 1) / 12)} ${y1}`} stroke={v} strokeWidth={2.4} />)}
    <path d={`M${q(0.05, 0.045)} ${yy(0.05)} H${q(0.05, 0.955)} L${q(0.955, 0.965)} ${yy(0.955)} H${q(0.955, 0.035)}Z`} fill="none" stroke="#C8402C" strokeWidth={15} /><path d={`M${q(0.12, 0.09)} ${yy(0.12)} H${q(0.12, 0.91)} L${q(0.9, 0.925)} ${yy(0.9)} H${q(0.9, 0.075)}Z`} fill="none" stroke="#3E8A56" strokeWidth={6} />
    {nhan && <Nhan x={540} y={yy(0.62)} s={1.5} />}</g>;
};
const Loa: React.FC<{ x: number; y: number; keu?: boolean }> = ({ x, y, keu }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y})`}><path d="M-6 0 V240 M-50 250 L0 200 L50 250" stroke={LINE} strokeWidth={13} fill="none" /><rect x={-62} y={-190} width={124} height={210} rx={10} fill="#2A2C34" stroke={LINE} strokeWidth={5} /><circle cy={-50} r={44 + (keu ? Math.sin(f / 2) * 2 : 0)} fill="#4A4E5A" stroke={LINE} strokeWidth={5} /><circle cy={-50} r={17} fill="#1A1C22" /><circle cy={-138} r={22} fill="#4A4E5A" stroke={LINE} strokeWidth={5} />{keu && [0, 1, 2].map((i) => { const t = (f / 30 + i / 3) % 1; return <path key={i} d={`M${76 + t * 70} ${-110 - t * 40} Q${110 + t * 90} -60 ${76 + t * 70} ${-10 + t * 40}`} stroke="#FFF6D8" strokeWidth={8} fill="none" opacity={1 - t} strokeLinecap="round" />; })}</g>; };
/** đầu người xem nhìn từ sau; dt = giơ điện thoại quay */
export const DauKhach: React.FC<{ y?: number; dt?: boolean }> = ({ y = 1900, dt }) => { const f = useCurrentFrame(); return <g>{[30, 200, 372, 720, 890, 1050].map((x, i) => <g key={x} transform={`translate(${x} ${y + (i % 2) * 24})`}>{dt && i % 2 === 0 && <g transform={`translate(${i < 3 ? 66 : -66} ${-250 + Math.sin(f / 13 + i) * 5})`}><path d="M0 70 L-6 250" stroke={LINE} strokeWidth={46} strokeLinecap="round" /><path d="M0 70 L-6 250" stroke={["#C9825E", "#5E7EA8", "#B8607A", "#7A8890", "#E0A84E", "#6A5A8A"][i]} strokeWidth={36} strokeLinecap="round" /><circle cy={62} r={26} fill="#E6BE98" stroke={LINE} strokeWidth={5} /><rect x={-44} y={-74} width={88} height={140} rx={12} fill="#1E222A" stroke={LINE} strokeWidth={5} /><rect x={-35} y={-62} width={70} height={114} fill="#EED48C" /><path d="M-10 48 L-14 -4 Q0 -20 14 -4 L10 48Z" fill={X.xanh} /><circle cy={-18} r={13} fill="#EBC3A0" /></g>}<path d="M-108 140 Q-98 10 0 4 Q98 10 108 140Z" fill={["#C9825E", "#5E7EA8", "#B8607A", "#7A8890", "#E0A84E", "#6A5A8A"][i]} stroke={LINE} strokeWidth={5} /><circle cy={-50} r={66} fill={["#1C171C", "#2A2226", "#D8D4CC", "#151216", "#3A3034", "#1C171C"][i]} stroke={LINE} strokeWidth={5} />{i % 3 === 0 && <circle cy={-112} r={24} fill="#1C171C" stroke={LINE} strokeWidth={5} />}</g>)}</g>; };

/** ĐỀN nhìn từ chỗ người xem */
export const Chieu: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useId2("chieu");
  const tr = has("goc1") ? "translate(-30 -560) scale(1.52)" : has("goc2") ? "translate(-532 -560) scale(1.52)" : undefined;
  return (
    <g transform={tr}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F0C890" /><stop offset="100%" stopColor="#FFF4D8" /></linearGradient></defs>
      <rect width={W} height={900} fill={`url(#${id})`} /><Nui y={620} c={["#B8B8B0", "#8EA08E"]} cao={1.3} />{[0, 1].map((i) => <ellipse key={i} cx={((f * 0.7 + i * 700) % 1500) - 200} cy={600 + i * 60} rx={330} ry={44} fill="#FFF8E4" opacity={0.6} style={{ filter: "blur(16px)" }} />)}
      <path d="M-20 840 Q120 800 260 850 H820 Q960 800 1100 840 V1200 H-20Z" fill="#6E8E6A" /><path d="M-20 980 H1100 V1200 H-20Z" fill="#B89A7A" stroke={LINE} strokeWidth={4} />{[1030, 1090, 1150].map((y) => <path key={y} d={`M-20 ${y} H1100`} stroke="#8E7050" strokeWidth={4} />)}
      <Que x={36} y={930} s={1.15} /><Que x={1052} y={930} s={1.2} i={3} />
      {/* thân đền gỗ nâu đỏ, lòng đền tối ấm */}
      <path d="M150 560 H930 V1190 H150Z" fill="#8E3E26" stroke={LINE} strokeWidth={6} /><rect x={226} y={640} width={628} height={550} fill="#3E160E" stroke={LINE} strokeWidth={5} /><Quang x={540} y={900} r={460} k={0.95} />
      {/* ban: màn xanh, ngai trống, khăn lễ xanh (không tượng, không mặt Thánh) */}
      <path d="M352 1010 V760 Q352 690 440 690 H640 Q728 690 728 760 V1010Z" fill="#5E2012" stroke="#E2B048" strokeWidth={9} />{[-1, 1].map((k) => <path key={k} d={`M540 704 Q${540 + k * 60} 850 ${540 + k * 150} 868 Q${540 + k * (158 + Math.sin(f / 26) * 3)} 930 ${540 + k * 168} 1004 H${540 + k * 182} V704Z`} fill="#4E9A58" stroke={LINE} strokeWidth={4} />)}
      <path d="M492 1004 V850 Q492 800 540 800 Q588 800 588 850 V1004Z" fill="#B8842E" stroke={LINE} strokeWidth={4} /><path d="M508 1000 V862 Q510 826 540 824 Q570 826 572 862 V1000Z" fill={X.xanh} stroke={LINE} strokeWidth={3} /><path d="M514 866 Q540 846 566 866" stroke={X.vang} strokeWidth={5} fill="none" /><Ban x={540} y={900} s={1.4} />
      <path d="M300 1000 H780 L800 1190 H280Z" fill="#A8482A" stroke={LINE} strokeWidth={5} /><path d="M318 1020 H762 L774 1128 Q540 1166 306 1128Z" fill="#3E8A50" stroke={LINE} strokeWidth={4} /><path d="M308 1112 Q540 1148 772 1112" stroke={X.vang} strokeWidth={7} fill="none" />{[410, 540, 670].map((x) => <Ban key={x} x={x} y={1074} s={1.9} />)}
      <Nen x={340} y={1000} /><Nen x={740} y={1000} i={4} /><Nen x={430} y={1000} i={2} h={40} /><Nen x={650} y={1000} i={5} h={40} /><path d="M510 1000 Q502 952 520 948 H560 Q578 952 570 1000Z" fill="#E8EEE8" stroke={LINE} strokeWidth={4} />{[-12, 0, 12].map((d) => <path key={d} d={`M${540 + d} 950 L${540 + d * 1.6} 896`} stroke="#B8602E" strokeWidth={4} />)}
      {[[384, "#E08A2E"], [404, "#E9C63A"], [690, "#D8503A"], [710, "#E9C63A"]].map(([x, c], i) => <circle key={i} cx={x as number} cy={984 - (i % 2) * 8} r={17} fill={c as string} stroke={LINE} strokeWidth={3} />)}
      {/* cột, cửa bức bàn, câu đối gỗ hoa văn */}
      {[196, 884].map((x, i) => <g key={x}><rect x={x - 34} y={600} width={68} height={590} fill="#A84E2C" stroke={LINE} strokeWidth={5} /><rect x={x - 20} y={680} width={40} height={400} fill="#6E1E14" stroke={X.vang} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x - 10} ${730 + k * 90} q10 -22 20 0 q-10 26 -20 0`} stroke={X.vang} strokeWidth={4} fill="none" />)}<path d={`M${x - 46} 1190 h92 v-24 h-92Z`} fill="#A8A090" stroke={LINE} strokeWidth={4} />{i === 9 && null}</g>)}
      {/* mái cong hai tầng, hoành phi */}
      <path d="M-30 640 Q90 600 150 500 L300 400 H780 L930 500 Q990 600 1110 640 L1080 668 H0Z" fill="#9A4A34" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />{Array.from({ length: 19 }).map((_, i) => <path key={i} d={`M${320 + i * 24.5} 404 L${20 + i * 58} 652`} stroke="#6E2E20" strokeWidth={5} />)}<path d="M0 660 H1080" stroke="#D8A23C" strokeWidth={10} />
      <path d="M270 410 Q300 350 280 300 Q340 330 360 370 H720 Q740 330 800 300 Q780 350 810 410Z" fill="#B85A3E" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><circle cx={540} cy={346} r={30} fill="#F2B43A" stroke={LINE} strokeWidth={5} />{[-1, 1].map((k) => <path key={k} d={`M${540 + k * 44} 366 q${k * 30} -44 ${k * 70} -14 q${k * 30} 20 ${k * 60} -8`} stroke={X.xanhDam} strokeWidth={13} fill="none" strokeLinecap="round" />)}
      <rect x={300} y={560} width={480} height={86} rx={8} fill="#7E1A14" stroke="#F0BE4A" strokeWidth={7} /><text x={540} y={619} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#FFE08A" textLength={410}>ĐỀN ĐÔNG CUÔNG</text>
      {[92, 988].map((x, i) => <g key={x} transform={`translate(${x} 668) rotate(${Math.sin(f / 28 + i) * 4})`}><path d="M0 0 V34" stroke={LINE} strokeWidth={4} /><path d="M-34 34 Q-56 80 -34 126 H34 Q56 80 34 34Z" fill="#E8503A" stroke={LINE} strokeWidth={4} /><path d="M-12 34 Q-20 80 -12 126 M12 34 Q20 80 12 126" stroke="#B02E20" strokeWidth={3} fill="none" /><path d="M0 126 v44 M-8 126 v34 M8 126 v34" stroke={X.vang} strokeWidth={4} /></g>)}
      {/* thềm đá, chiếu */}
      <path d="M0 1190 H1080 V1960 H0Z" fill="#C8B69A" stroke={LINE} strokeWidth={5} />{[1218, 1262, 1330, 1430, 1570, 1750].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.22} />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 112} 1190 L${540 + (i - 5) * 224} 1930`} stroke={LINE} strokeWidth={3} opacity={0.2} />)}
      <CoHoi x={24} y={1280} h={560} s={0.9} /><g transform="translate(1056 0) scale(-1 1)"><CoHoi x={0} y={1280} h={560} s={0.9} i={5} /></g>
      <Chieu3 nhan={has("nhan")} />
      {has("hau") && <g><Loa x={66} y={1250} keu={has("loa")} /><Ng w="dang" x={206} y={1560} size={420} p="sit" seed={3} /><Ng w="dang" x={884} y={1560} size={420} p="sit" seed={8} flip /><Ng w="cungVan" x={1006} y={1430} size={400} p="sit" seed={5} /></g>}
      <Khoi x={540} y={940} h={640} k={0.4} />
      <path d="M700 0 L1080 0 L700 1500 L240 1500Z" fill="#FFF2C0" opacity={0.13} />
      {has("toi") && <rect x={-20} y={-20} width={W + 40} height={H + 40} fill="#1E0E10" opacity={0.42} />}
      {has("khach") && <DauKhach dt={has("dt")} />}
      <Vien k={0.32} />
    </g>
  );
};

/** NHÌN RA: người xem, sông Hồng nước đỏ, sương */
export const SongHong: React.FC<{ y0?: number; y1?: number }> = ({ y0 = 640, y1 = 900 }) => { const f = useCurrentFrame(); return <g><rect y={y0} width={W} height={y1 - y0} fill="#C98A6A" />{Array.from({ length: 16 }).map((_, i) => { const t = i / 15, y = y0 + 8 + (y1 - y0 - 16) * t; return <path key={i} d={`M${((i * 257 + f * (0.6 + t)) % 1300) - 200} ${y} q${50 + t * 40} ${-8 - t * 6} ${100 + t * 80} 0`} stroke={i % 3 ? "#E8B898" : "#FFF0D8"} strokeWidth={3 + t * 4} fill="none" strokeLinecap="round" opacity={0.7} />; })}<g transform={`translate(${760 - f * 0.25} ${y0 + 70})`}><path d="M-90 0 H90 L64 30 H-66Z" fill="#6E4A34" stroke={LINE} strokeWidth={4} /><path d="M-20 0 V-34 H40 V0" fill="#D8C49A" stroke={LINE} strokeWidth={4} /></g></g>; };
export const Nhin: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useId2("nhin");
  const e = has("len") ? "surprised" : has("lang") ? "neutral" : has("ve") ? "angry" : has("vui") ? "happy" : "neutral";
  const re = has("re"), dt = has("dt");
  const hang2 = re ? [40, 160, 280, 800, 920, 1040] : has("ve") ? [120, 420, 860] : [40, 180, 320, 460, 620, 760, 900, 1040];
  const hang1 = re ? [70, 220, 860, 1010] : has("ve") ? [70, 330, 980] : has("cho") ? [90, 250, 840, 1000] : [90, 250, 410, 670, 840, 1000];
  return (
    <g transform={has("gan") ? "translate(-190 -520) scale(1.35)" : undefined}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E8B48A" /><stop offset="100%" stopColor="#FFF0D0" /></linearGradient></defs>
      <rect width={W} height={700} fill={`url(#${id})`} /><circle cx={800} cy={330} r={74} fill="#FFF8DC" /><circle cx={800} cy={330} r={150} fill="#FFF8DC" opacity={0.3} />
      <Nui y={650} c={["#C0A8A4", "#8E8E8A"]} cao={1.1} /><SongHong y0={690} y1={900} />{[0, 1, 2].map((i) => <ellipse key={i} cx={((f * 0.8 + i * 520) % 1600) - 240} cy={680 + i * 40} rx={360} ry={38} fill="#FFF6E4" opacity={0.65} style={{ filter: "blur(14px)" }} />)}
      <path d="M0 890 H1080 V1960 H0Z" fill="#D8C6A6" /><path d="M0 890 H1080" stroke={LINE} strokeWidth={5} />{[930, 1000, 1100, 1240, 1420, 1650].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.18} />)}
      <Que x={60} y={960} s={1.1} /><Que x={1030} y={950} s={1.05} i={2} />
      <CoHoi x={210} y={980} h={620} s={0.95} /><CoHoi x={470} y={940} h={560} s={0.8} i={4} /><CoHoi x={860} y={980} h={640} s={0.92} i={7} />
      {/* người xem */}
      {hang2.map((x, i) => <Ng key={`b${i}`} w={`d${(i * 3 + 1) % 8}`} x={x} y={1330 + (i % 2) * 18} size={500} e={e} seed={i + 2} back={has("ve")} p={dt && i % 3 === 0 ? "wave" : "idle"} them={dt && i % 3 === 0 ? { prop: "tap:aoKhauDt" } : undefined} r={re ? (x < 540 ? -5 : 5) : 0} />)}
      {has("giua") && <Ng w="hoi" x={540} y={1400} size={560} e="neutral" them={{ hunch: false }} />}
      {hang1.map((x, i) => <Ng key={`a${i}`} w={`d${(i * 5 + 2) % 8}`} x={x} y={1510 + (i % 2) * 20} size={560} e={e} seed={i + 9} p={re ? "idle" : dt && i % 2 ? "wave" : "sit"} them={dt && i % 2 ? { prop: "tap:aoKhauDt" } : undefined} back={has("ve") && i !== 1} r={re ? (x < 540 ? -7 : 7) : 0} />)}
      {has("thang") && (() => { const t = interpolate(f, [16, 96], [1, 0], clamp); return <g><Ng w="quyet" x={800} y={1700} size={960} e="surprised" p={f > 60 ? "point" : "idle"} flip /><Roi w="hoi" x={400} y={1730} s={2.35} ng={t * 13} dau={t * 18} cui={t * 20} e={t > 0.4 ? "neutral" : "happy"} mat={t > 0.5 ? "nham" : "to"} them={{ hunch: false }} /></g>; })()}
      {has("buoc") && (() => { const t = interpolate(f, [0, 120], [0, 1], clamp), s2 = 1.5 + t * 0.75; return <g><Quang x={540} y={1500 + t * 100} r={420} k={0.5} c="#FFE9A8" /><Roi w="hoi" x={540 + Math.sin(f / 7) * 5} y={1430 + t * 240} s={s2} e="happy" mat="to" them={{ hunch: false }} chan={[Math.sin(f / 7) * 9, -Math.sin(f / 7) * 9]} /></g>; })()}
      {has("chieu") && <Chieu3 y0={1590} y1={2050} x0={150} x1={-60} nhan={has("nhan")} />}
      <path d="M0 0 H1080 V74 Q1040 120 1000 74 Q960 120 920 74 Q880 120 840 74 Q800 120 760 74 Q720 120 680 74 Q640 120 600 74 Q560 120 520 74 Q480 120 440 74 Q400 120 360 74 Q320 120 280 74 Q240 120 200 74 Q160 120 120 74 Q80 120 40 74 Q20 100 0 74Z" fill="#8E3E26" stroke={LINE} strokeWidth={5} /><path d="M0 60 H1080" stroke={X.vang} strokeWidth={8} />
      <Vien k={0.34} />
    </g>
  );
};

/** GÓC CUNG VĂN: hai người, đàn nguyệt, trống ban, cột đền */
export const Van: React.FC<{ variant?: string }> = ({ variant }) => { const f = useCurrentFrame(), has = useHas(variant); return (
  <g><rect width={W} height={1300} fill="#8E4028" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 200 + 60} 0 V1300`} stroke="#6E2C1A" strokeWidth={9} />)}<rect x={330} y={240} width={420} height={700} fill="#F6DDA8" stroke={LINE} strokeWidth={9} /><g transform="translate(0 40)"><clipPath id="aoKhauVanCua"><rect x={336} y={206} width={408} height={688} /></clipPath><g clipPath="url(#aoKhauVanCua)"><Nui y={620} c={["#C0A8A4", "#8E9A8A"]} /><rect x={330} y={700} width={420} height={220} fill="#C98A6A" /><path d={`M360 ${770} q40 -12 80 0 M520 ${820} q50 -14 100 0`} stroke="#FFF0D8" strokeWidth={6} fill="none" /><CoHoi x={640} y={920} h={560} s={0.9} /></g></g>{[430, 540, 650].map((x) => <path key={x} d={`M${x} 240 V940`} stroke="#6E2C1A" strokeWidth={12} />)}
    {[110, 970].map((x) => <g key={x}><rect x={x - 60} y={0} width={120} height={1300} fill="#A84E2C" stroke={LINE} strokeWidth={6} /><rect x={x - 32} y={150} width={64} height={720} fill="#6E1E14" stroke={X.vang} strokeWidth={6} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${x - 14} ${230 + k * 140} q14 -30 28 0 q-14 40 -28 0`} stroke={X.vang} strokeWidth={6} fill="none" />)}</g>)}
    <rect y={1300} width={W} height={660} fill="#B87E56" stroke={LINE} strokeWidth={6} /><Chieu3 y0={1340} y1={2000} x0={90} x1={-160} />
    <g transform="translate(870 1420)"><path d="M-70 60 L-40 -40 M70 60 L40 -40" stroke={LINE} strokeWidth={16} /><ellipse rx={98} ry={98} fill="#C8402C" stroke={LINE} strokeWidth={8} /><ellipse rx={74} ry={74} fill="#F4E4C0" stroke={LINE} strokeWidth={6} /><circle r={20 + Math.max(0, Math.sin(f / 5)) * 8} fill="none" stroke="#C8A878" strokeWidth={5} /></g>
    <Ng w="cungVan2" x={740} y={1690} size={760} p="sit" e="neutral" seed={4} talk /><Ng w="cungVan" x={330} y={1780} size={960} p="sit" e="happy" talk seed={1} />
    {[0, 1, 2, 3].map((i) => { const t = (f / 80 + i / 4) % 1; return <path key={i} d={`M${420 + t * 700} ${1300 - t * 640 + Math.sin(f / 9 + i) * 20} q60 -60 120 0 t120 0`} stroke="#FFE9A8" strokeWidth={9} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.8} />; })}{has("toi") && <rect width={W} height={H} fill="#1E0E10" opacity={0.3} />}<Vien k={0.4} /></g>); };

/** ĐƯỜNG VÀO HỘI bên sông Hồng: cổng chào, hàng quà, cờ */
export const Hoi: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(), id = useId2("hoi"); return (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8EC4C8" /><stop offset="100%" stopColor="#FFF0CC" /></linearGradient></defs><rect width={W} height={760} fill={`url(#${id})`} /><Nui y={640} c={["#A8B8B4", "#7EA088"]} cao={1.2} /><SongHong y0={700} y1={960} /><path d="M0 940 Q500 900 1080 960 V1960 H0Z" fill="#D8BC90" stroke={LINE} strokeWidth={5} /><path d="M380 950 H700 L1040 1960 H20Z" fill="#E8D4AC" /><path d="M380 950 L20 1960 M700 950 L1040 1960" stroke="#B8966A" strokeWidth={6} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={((f * 0.7 + i * 540) % 1600) - 240} cy={700 + i * 26} rx={330} ry={34} fill="#FFFBEE" opacity={0.6} style={{ filter: "blur(14px)" }} />)}
    <Que x={70} y={1030} s={1.25} /><Que x={1030} y={1040} s={1.3} i={3} />
    {/* cổng chào tre lá */}
    {[290, 790].map((x) => <g key={x}><rect x={x - 26} y={480} width={52} height={560} fill="#4E9A52" stroke={LINE} strokeWidth={5} />{[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={`M${x - 26} ${520 + k * 74} l52 -26`} stroke="#8FD07E" strokeWidth={9} />)}</g>)}<path d="M230 500 Q540 380 850 500 L830 600 Q540 490 250 600Z" fill="#C8281E" stroke={LINE} strokeWidth={6} /><path id="aoKhauCong" d="M276 574 Q540 456 804 574" fill="none" /><text fontFamily={FONT} fontWeight={800} fontSize={44} fill="#FFE08A" textAnchor="middle"><textPath href="#aoKhauCong" startOffset="50%">HỘI ĐỀN ĐÔNG CUÔNG</textPath></text>
    <CoHoi x={120} y={1120} h={420} /><CoHoi x={862} y={1100} h={520} s={0.9} i={6} />
    {/* hàng quà hai bên */}
    <g transform="translate(60 1290)"><path d="M-120 -290 H190 L150 -210 H-110Z" fill="#E85A3E" stroke={LINE} strokeWidth={5} />{[-70, 10, 90].map((x) => <path key={x} d={`M${x} -290 l-8 80`} stroke="#FFF0D0" strokeWidth={18} />)}<path d="M140 -210 V60 M-100 -210 V60" stroke={LINE} strokeWidth={9} /><path d="M-130 -60 H170 V60 H-130Z" fill="#A8683E" stroke={LINE} strokeWidth={5} />{[-90, -30, 30, 90].map((x, i) => <g key={x}><path d={`M${x - 24} -62 q24 -${46 + (i % 2) * 14} 48 0Z`} fill={["#F2C94C", "#5EA858", "#E8E0D0", "#D8503A"][i]} stroke={LINE} strokeWidth={4} /></g>)}</g>
    <g transform="translate(1000 1330)">{[[0, -300, "#E8503A"], [-54, -260, "#F2C94C"], [48, -250, "#5AA0D8"], [-10, -210, "#8FD07E"]].map(([x, y, c], i) => <g key={i}><path d={`M${x} ${y} Q0 -100 0 20`} stroke={LINE} strokeWidth={3} fill="none" /><ellipse cx={(x as number) + Math.sin(f / 20 + i) * 7} cy={y as number} rx={36} ry={44} fill={c as string} stroke={LINE} strokeWidth={4} /></g>)}</g>
    {!has("vang") && <g>{[[430, 1040, 1], [510, 1020, 4], [590, 1030, 6], [660, 1050, 2]].map(([x, y, i]) => <Ng key={x} w={`d${i}`} x={x} y={y} size={250} back seed={i} />)}<Ng w="d3" x={190} y={1300} size={440} seed={4} e="happy" /><Ng w="d7" x={880} y={1290} size={440} seed={7} flip e="happy" /></g>}
    {has("bang") && <g transform="translate(540 1230)"><path d="M-250 -340 V420 M250 -340 V420" stroke={LINE} strokeWidth={22} /><rect x={-310} y={-430} width={620} height={720} rx={12} fill="#1E6A3A" stroke={LINE} strokeWidth={9} /><rect x={-290} y={-410} width={580} height={680} fill="none" stroke={X.vang} strokeWidth={6} /><clipPath id="aoKhauBang"><rect x={-286} y={-406} width={572} height={430} /></clipPath><g clipPath="url(#aoKhauBang)"><Quang x={0} y={-160} r={330} k={0.8} c="#F2E08A" /><Ng w="khangAo" x={0} y={440} size={860} e="happy" p="spread" /></g><g fontFamily={FONT} fontWeight={800} textAnchor="middle"><rect x={-286} y={18} width={572} height={252} fill="#7E1A14" /><text y={92} fontSize={56} fill="#FFE08A">THẦY KHANG</text><text y={158} fontSize={36} fill="#FFF6E0" textLength={500}>Truyền nhân cụ đồng Hợi</text><text y={228} fontSize={40} fill="#FFE08A">Hầu giá Chầu Đệ Nhị</text></g></g>}
    <Vien k={0.3} /></g>); };

/* ---------- CỤ HỢI CẦM TAY DẮT ---------- */
/** hai người trên chiếu. kieu: do = vừa đỡ vừa cầm tay (cảnh 1, 15) · dat = dắt xoay từng bước · can = cận, vỗ tay theo nhịp · be = thằng bé thay chỗ Khang */
export const HaiNguoi: React.FC<{ kieu: "do" | "dat" | "can" | "be" | "vuot" | "khoac"; nha?: boolean }> = ({ kieu, nha }) => {
  const f = useCurrentFrame(), be = kieu === "be";
  const cui = nha ? "khangNau" : "khangAo";
  if (kieu === "do") {
    const kx = 752, ky = 1664, ks = 2.7, hx = 306, hy = 1690, hs = 2.52, ng = -5 + interpolate(f, [0, 36], [-1.5, 0], clamp), h: [number, number] = [536, 1262 + Math.sin(f / 14) * 4];
    return <g><Roi w={cui} x={kx} y={ky} s={ks} ng={ng} e="surprised" mat="to" nhin={-8} dau={-6} t={h} gt={-0.8} p={[944, 1080]} gp={0.9} dai={60} /><HuongTay x={946} y={1070} s={2.3} />
      <Roi w="hoi" x={hx} y={hy} s={hs} ng={4} e="happy" mat="diu" nhin={8} dau={6} t={[h[0] - 30, h[1] + 24]} p={[h[0] - 6, h[1] - 22]} gt={0.9} gp={0.8} dai={66} them={{ hunch: false }} /></g>;
  }
  if (kieu === "can") {
    const nh = Math.max(0, Math.sin(f / 9)), h: [number, number] = [552, 1590];
    return <g><Roi w={cui} x={812} y={2250} s={4.0} ng={1.5} e="cry" mat="khoc" nhin={-9} dau={-9} cui={4} t={h} gt={-1} dai={62} p={[1050, 1760]} /><Roi w="hoi" x={262} y={2250} s={3.75} ng={2} e="happy" mat="diu" nhin={9} dau={8} talk p={[h[0] - 14, h[1] + 40]} gp={1} t={[h[0] + 4, h[1] - 36 - nh * 46]} gt={1} dai={72} them={{ hunch: false }} /></g>;
  }
  if (kieu === "vuot") {
    const v = (Math.sin(f / 16) + 1) / 2;
    return <g><Roi w="khangAo" x={760} y={1690} s={2.95} e="surprised" mat="to" nhin={-8} dau={-7} /><Roi w="hoi" x={318} y={1700} s={2.62} ng={4} e="happy" mat="cuoi" nhin={6} dau={2 + v * 8} p={[650, 1130 + v * 230]} gp={1} t={[600, 1190 + v * 210]} gt={0.8} dai={74} them={{ hunch: false }} /></g>;
  }
  if (kieu === "khoac") {
    const t = interpolate(f, [6, 54], [60, 0], clamp);
    return <g><Roi w="hoi" x={440} y={1700} s={2.7} e="neutral" mat="diu" nhin={6} dau={4} them={{ hunch: false }} boc={<g transform={`translate(0 ${-t * 0.5})`}><path d="M50 138 Q100 120 150 138 L172 300 L136 306 L126 170 Q100 158 74 170 L64 306 L28 300Z" fill={X.xanh} stroke={LINE} strokeWidth={3} strokeLinejoin="round" /><path d="M30 288 L64 294 M170 288 L136 294" stroke={X.do} strokeWidth={13} /><path d="M30 288 L64 294 M170 288 L136 294" stroke={X.vang} strokeWidth={4} strokeDasharray="6 5" /><Ban x={48} y={212} s={1.3} /><Ban x={54} y={248} s={0.9} r={30} /><Ban x={148} y={186} s={1.1} /><Ban x={156} y={240} s={1.4} r={20} /><path d="M74 170 Q100 158 126 170" stroke={X.vang} strokeWidth={5} fill="none" /></g>} />
      <Roi w="khangTrang" x={800} y={1690} s={2.85} ng={-4} e="sad" mat="nham" nhin={-8} dau={-12} cui={6} t={[548, 1096 - t]} gt={-0.6} p={[632, 1190 - t]} gp={-0.8} dai={66} /></g>;
  }
  const u = f / 34, dx = Math.sin(u) * 40, dy = Math.cos(u) * 14, g = Math.cos(u) * 16;
  if (be) { const h: [number, number] = [560 + dx, 1290]; return <g><Roi w="be" x={742 + dx} y={1650 + dy} s={1.95} ng={Math.cos(u) * 2} e="happy" mat="to" nhin={-7} dau={-10} t={h} gt={-1} p={[900 + dx, 1200]} gp={1} chan={[Math.sin(u) * 8, -Math.sin(u) * 8]} /><Roi w="hoiTreAo" x={356 + dx} y={1650 - dy} s={2.6} ng={2 + Math.cos(u) * 1.5} e="happy" mat="diu" nhin={9} dau={9} t={[128 + dx, 1060 + dy * 2]} gt={-1} p={h} gp={1} dai={60} gau={g} /></g>; }
  const h: [number, number] = [540 + dx, 1190 - dy * 1.6];
  return <g><Roi w={cui} x={764 + dx} y={1640 + dy} s={2.6} ng={Math.cos(u) * 2.4} e="neutral" mat="nham" nhin={-6} dau={-6} t={h} gt={-1} p={[966 + dx, 1030 - dy]} gp={1} dai={60} gau={g} chan={[Math.sin(u) * 9, -Math.sin(u) * 9]} />{!nha && <HuongTay x={968 + dx} y={1020 - dy} s={2.2} />}
    <Roi w="hoi" x={318 + dx} y={1664 - dy} s={2.42} ng={2 + Math.cos(u) * 2} e="happy" mat="diu" nhin={8} dau={6} t={[112 + dx, 1100 + dy * 2]} gt={-1} p={h} gp={1} dai={60} them={{ hunch: false }} chan={[Math.sin(u) * 9, -Math.sin(u) * 9]} /></g>;
};
const HuongTay: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-7} y={-16} width={14} height={26} rx={4} fill={X.do} stroke={LINE} strokeWidth={2.2} />{[-6, 0, 6].map((a) => <g key={a}><path d={`M${a * 0.6} -15 L${a * 1.6} -72`} stroke="#B8602E" strokeWidth={3} /><circle cx={a * 1.6} cy={-73} r={3} fill="#FF8A3A" /></g>)}<path d={`M0 -78 q${Math.sin(f / 9) * 14} -30 0 -56 q${-Math.sin(f / 9) * 16} -30 4 -60`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" /><path d="M-9 -4 H9 M-9 3 H9" stroke={LINE} strokeWidth={1.4} /></g>; };
/** cánh ban trắng, lá quế bay chậm */
export const CanhBay: React.FC<{ n?: number }> = ({ n = 16 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const t = (f / (190 + r01(i) * 120) + r01(i, 2)) % 1; return <path key={i} transform={`translate(${r01(i, 3) * 1180 - 60 + Math.sin(f / 30 + i) * 50} ${t * 2000 - 40}) rotate(${f * 1.2 + i * 50}) scale(${1.5 + r01(i, 4)})`} d="M0 0 Q-7 -8 0 -16 Q7 -8 0 0Z" fill={i % 4 === 0 ? "#A8CE6E" : "#FFFDF4"} stroke="#C98AA0" strokeWidth={0.8} opacity={0.9} />; })}</g>; };
export const Dat: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useId2("dat");
  const k = has("can") ? "can" : has("dat") ? "dat" : has("be") ? "be" : has("vuot") ? "vuot" : has("khoac") ? "khoac" : "do";
  const sang = k === "dat" || k === "can" || k === "be";
  return (
    <g>
      {k === "can" ? <g transform="translate(-300 -520) scale(1.55)"><Chieu variant="toi" /></g> : k === "be" ? <LangTrong /> : <Chieu variant={sang ? "hau toi" : "hau"} />}
      {sang && <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF0B0" stopOpacity={0.75} /><stop offset="100%" stopColor="#FFF0B0" stopOpacity={0} /></linearGradient></defs><path d={`M420 -20 H700 L${1010 + Math.sin(f / 30) * 14} 1760 H${80 - Math.sin(f / 30) * 14}Z`} fill={`url(#${id})`} opacity={0.6} style={{ filter: "blur(34px)" }} /><Quang x={545} y={1080} r={640} k={0.75} c="#FFD88A" /></g>}
      {k === "dat" && <g>{/* chiếu sáng rõ, phẳng lì dưới chân hai người */}<Chieu3 />{[0, 1].map((i) => { const t = (f / 70 + i / 2) % 1; return <ellipse key={i} cx={545} cy={1640} rx={150 + t * 380} ry={26 + t * 70} fill="none" stroke="#FFF6D0" strokeWidth={8 * (1 - t)} opacity={0.8 * (1 - t)} />; })}</g>}
      {has("nhan") && <Nhan x={690} y={1660} s={1.25} />}
      {has("san") ? null : <HaiNguoi kieu={k} />}
      {sang && <><Khoi x={900} y={1500} h={1300} k={0.35} n={4} w={44} /><CanhBay /></>}
      {has("nhe") && <g>{[0, 1, 2, 3, 4].map((i) => { const t = (f / 60 + i / 5) % 1; return <path key={i} d={`M${600 + i * 62} ${1560 - t * 560} q16 -34 0 -66`} stroke="#E8FFC0" strokeWidth={9} strokeLinecap="round" fill="none" opacity={Math.sin(t * Math.PI) * 0.8} />; })}</g>}
      {has("khach") && !has("bia") && <DauKhach y={1930} dt={has("dt")} />}
      <Vien k={sang ? 0.6 : 0.34} />
    </g>
  );
};
/** nền đền làng xưa, tranh tối, cho hồi tưởng "dắt thằng bé" */
const LangTrong: React.FC = () => <g><rect width={W} height={1260} fill="#8A6A48" /><path d="M0 0 H1080 V120 H0Z" fill="#4E321E" />{[120, 400, 680, 960].map((x) => <rect key={x} x={x - 22} y={0} width={44} height={1260} fill="#6E4A2E" stroke={LINE} strokeWidth={5} />)}<rect x={250} y={420} width={580} height={620} fill="#4E2A1A" stroke={LINE} strokeWidth={6} /><path d="M310 1040 V640 Q540 500 770 640 V1040Z" fill="#6E3A20" stroke="#D8A848" strokeWidth={8} /><path d="M230 1010 H850 L880 1260 H200Z" fill="#8E5232" stroke={LINE} strokeWidth={6} /><Nen x={330} y={1010} h={70} /><Nen x={750} y={1010} h={70} i={4} /><Quang x={540} y={900} r={520} /><rect y={1240} width={W} height={720} fill="#A87852" stroke={LINE} strokeWidth={5} /><Chieu3 y0={1300} y1={1880} /></g>;
