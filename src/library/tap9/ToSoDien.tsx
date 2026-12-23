import React from "react";
import { useCurrentFrame } from "remotion";
import type { Expression } from "../Character";
import type { BgTap } from "./kieu";
import { Nen } from "./DongXuChung";
import { AoLen, Bui, Chong, Chu, H, Hom, Khoi, LN, Loa, Ng, P, Quang, R, r01, useHas, useUid, W } from "./ToSoChung";

/* ĐIỆN BÀ CÚC (thờ Chầu Chín Cửu Tỉnh). Vách VÔI HỒNG, gỗ mộc, án thờ chạy dọc VÁCH TRÁI nhìn chéo (khác điện cô Nga, đền bến sông nhìn thẳng ban), chín bát nước giếng xếp hàng trên án.
 * Dien = nhìn dọc án thờ · Khach = nhìn xuống chiếu khách, cột treo loa · Sau = gian sau để hòm sớ · Ban = góc bàn giấy · AmThanh = góc bàn loa. Ban thờ chỉ có mành, nón, quạt, khăn áo: không vẽ mặt Thánh. */
const VOI = "#E9C2B4", VOI2 = "#D39E90", GO = "#8A5430", GO2 = "#643A20", HG = "#E8688E", HG2 = "#C23C66", VG = "#E3B04A";
const san = (y0: number, y1: number, c: string, n = 9, vx = 930) => <g><path d={`M-400 ${y0} H1700 V${y1} H-400Z`} fill={c} />{Array.from({ length: 19 }).map((_, i) => <path key={i} d={`M${vx + (i - 13) * 90} ${y0} L${vx + (i - 13) * 330} ${y1}`} stroke="#000" strokeOpacity={0.14} strokeWidth={5} />)}{Array.from({ length: n }).map((_, i) => <path key={i} d={`M-20 ${y0 + Math.pow(i / n, 1.7) * (y1 - y0)} H1700`} stroke="#000" strokeOpacity={0.14} strokeWidth={5} />)}</g>;

/* phối cảnh vách trái: u = 0 (gần) → 1 (góc phòng), h = độ cao, d = cách vách */
const sc = (u: number) => 1 - 0.484 * u;
const Q = (u: number, h: number, d: number): [number, number] => [-40 + 470 * u + d * sc(u), 1700 - 470 * u - h * sc(u)];
const M = (...a: [number, number, number][]) => "M" + a.map(([u, h, d]) => Q(u, h, d).map((v) => v.toFixed(1)).join(" ")).join(" L") + "Z";
/** chín bát nước giếng: bát sứ xanh trắng, mặt nước loáng */
const Bat: React.FC<{ x: number; y: number; s: number; i?: number }> = ({ x, y, s, i = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-46 -46 Q-40 0 -18 2 H18 Q40 0 46 -46Z" f="#F6F8FA" w={5} /><P d="M-40 -28 Q0 -14 40 -28" s="#3E78B8" w={6} /><ellipse cy={-46} rx={46} ry={14} fill="#7EC4D8" stroke={LN} strokeWidth={5} /><path d={`M${-26 + Math.sin(f / 15 + i) * 6} -48 q14 -7 30 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; };
const Sen: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[-34, -10, 14, 38].map((a, i) => <g key={a} transform={`rotate(${a} 0 -70)`}><P d={`M0 -70 V${-190 - (i % 2) * 36}`} s="#4E8A48" w={7} /><g transform={`translate(0 ${-196 - (i % 2) * 36})`}>{[-50, 50, -24, 24, 0].map((k) => <path key={k} transform={`rotate(${k})`} d="M0 14 Q-20 -20 0 -54 Q20 -20 0 14Z" fill={k ? "#F59AB6" : "#FFC6D6"} stroke={LN} strokeWidth={3} />)}</g></g>)}<P d="M-30 -84 H30 L22 -64 Q52 -36 32 0 H-32 Q-52 -36 -22 -64Z" f="#3E78B8" w={5} /><P d="M-38 -34 Q0 -18 38 -34" s="#E8F0F8" w={6} /></g>
);
const Qua: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[[-34, -34, "#F08A2C"], [34, -34, "#F2C03A"], [0, -38, "#D8402E"], [-17, -70, "#F2C03A"], [17, -70, "#F08A2C"]].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={24} fill={c as string} stroke={LN} strokeWidth={4} />)}<P d="M-70 -18 H70 L44 6 H-44Z M-14 6 H14 L24 26 H-24Z" f={VG} w={4} /></g>;

/** ĐIỆN nhìn dọc án thờ. Thanh đồng, người đọc sớ quay mặt sang TRÁI (flip) vào ban, đứng/ngồi x≈0,6 y≈1650 */
export const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid();
  const xua = has("xua"), dem = has("dem") || has("hau") || has("vang"), hau = has("hau"), vang = has("vang");
  return (
    <g transform={has("gan") ? "translate(-60 -250) scale(1.2)" : undefined}>
      <defs><linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={VOI2} /><stop offset="100%" stopColor="#C68C80" /></linearGradient><linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#DDB0A2" /><stop offset="100%" stopColor={VOI} /></linearGradient></defs>
      <rect x={-60} y={-60} width={W + 120} height={H + 120} fill={`url(#${id}b)`} />
      {/* trần gỗ */}
      <path d="M-60 -60 H1140 V250 H430 L-60 -220Z" fill={GO2} stroke={LN} strokeWidth={6} />{[0.15, 0.45, 0.75].map((u) => <path key={u} d={`M${-40 + 470 * u} ${-200 + 450 * u} H1140`} stroke={LN} strokeWidth={34 - u * 20} />)}{[0.15, 0.45, 0.75].map((u) => <path key={u} d={`M${-40 + 470 * u} ${-200 + 450 * u} H1140`} stroke={GO} strokeWidth={22 - u * 12} />)}
      {/* vách sau: cửa bức bàn mở ra sân */}
      <R x={600} y={500} w={250} h={730} f={dem ? "#141C38" : "#CFE8EE"} k={8} />
      {dem ? <g>{[[640, 560], [720, 620], [800, 560], [690, 700]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#E8F0FF" opacity={0.6 + 0.4 * Math.sin(f / 12 + i)} />)}<circle cx={780} cy={650} r={30} fill="#FFF3C8" /><path d="M604 1000 Q660 930 740 970 T846 940 V1226 H604Z" fill="#0E1428" /></g> : <g><circle cx={640} cy={860} r={92} fill="#7DB866" /><circle cx={760} cy={890} r={106} fill="#5F9E50" /><path d="M604 1000 H846 V1226 H604Z" fill="#E6D3A4" /></g>}
      {[[520, 1], [850, 1]].map(([x]) => <g key={x}><R x={x} y={494} w={80} h={736} f={GO} k={7} />{[0, 1, 2].map((i) => <path key={i} d={`M${x + 20 + i * 20} 520 V800`} stroke="#D89A5E" strokeWidth={7} />)}<R x={x + 14} y={840} w={52} h={350} f="#74431F" k={5} /></g>)}
      <R x={508} y={452} w={434} h={48} f={GO2} k={7} />
      {!has("phong") && <g><R x={560} y={318} w={330} h={104} f="#8E1F2E" k={7} r={8} /><rect x={572} y={330} width={306} height={80} fill="none" stroke={VG} strokeWidth={5} /><Chu x={725} y={388} s={50} b={900} c="#F6D060" a="middle" w={260}>CỬU TỈNH</Chu></g>}
      {has("phong") && <g><P d="M470 262 H1100 V470 H470Z" f="#F7F1E4" w={7} /><path d="M470 262 H1100 V292 H470Z" fill={HG} /><Chu x={785} y={372} s={64} b={900} c="#B81E3E" a="middle" w={560}>300 SUẤT AN LÀNH</Chu><Chu x={785} y={436} s={40} b={700} c="#3A4A6A" a="middle" w={470}>Cầu an cho hộ nghèo</Chu></g>}
      {/* sàn, chiếu */}
      <g><path d="M430 1230 H1140 V1980 H-60 V1720Z" fill={dem ? "#9A5E4A" : "#C98468"} stroke={LN} strokeWidth={6} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${470 + i * 62} 1230 L${-300 + i * 190} 1980`} stroke="#000" strokeOpacity={0.13} strokeWidth={5} />)}{[1280, 1350, 1450, 1590, 1770].map((y) => <path key={y} d={`M${430 - (y - 1230)} ${y} H1140`} stroke="#000" strokeOpacity={0.13} strokeWidth={5} />)}</g>
      <P d={M([0.1, 0, 400], [0.86, 0, 400], [0.86, 0, 1050], [0.1, 0, 1050])} f="#E8D08E" /><P d={M([0.14, 0, 440], [0.82, 0, 440], [0.82, 0, 1010], [0.14, 0, 1010])} s={HG2} w={13} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={M([0.1, 0, 450 + i * 50], [0.86, 0, 450 + i * 50])} stroke="#B8985A" strokeWidth={3.5} opacity={0.7} />)}
      {/* vách trái, xà */}
      <path d="M-60 -220 L430 250 V1230 L-60 1720Z" fill={`url(#${id}a)`} stroke={LN} strokeWidth={6} />
      {/* khám: mành hồng, trong tối */}
      <P d={M([0.2, 640, 150], [0.95, 640, 150], [0.95, 1400, 150], [0.2, 1400, 150])} f="#4A1A2C" /><Quang x={330} y={650} r={300} k={dem ? 1.1 : 0.5} c="#FFB080" />
      {/* trong khám: nón, áo hồng treo giá, quạt: tượng trưng */}
      <g transform="translate(322 850)"><P d="M-76 0 Q-66 -170 -34 -196 H34 Q66 -170 76 0Z" f={HG} w={5} /><P d="M0 -196 V0 M-60 -56 q30 18 60 0 q30 -18 60 0" s={VG} w={6} /><P d="M-92 -196 Q0 -330 92 -196 Q0 -160 -92 -196Z" f="#F2DCA0" w={5} /><P d="M-60 -206 Q0 -290 60 -206" s={HG2} w={5} /><g transform="translate(0 -96)"><P d="M0 26 L-50 -20 Q0 -64 50 -20Z" f="#FFD6E0" w={4} /><P d="M-42 -20 Q0 -56 42 -20" s={HG2} w={5} /></g></g>
      <P d={`M${Q(0.2, 1400, 156).join(" ")} Q${Q(0.4, 1100, 156).join(" ")} ${Q(0.22, 640, 156).join(" ")} L${Q(0.2, 640, 156).join(" ")}Z`} f={HG} w={5} /><P d={`M${Q(0.95, 1400, 156).join(" ")} Q${Q(0.74, 1060, 156).join(" ")} ${Q(0.92, 640, 156).join(" ")} L${Q(0.95, 640, 156).join(" ")}Z`} f={HG} w={5} />
      <P d={`M${Q(0.18, 1440, 160).join(" ")} L${Q(0.97, 1440, 160).join(" ")} L${Q(0.97, 1290, 160).join(" ")} ${[0.8, 0.62, 0.42, 0.18].map((u) => `Q${Q(u + 0.09, 1190, 160).join(" ")} ${Q(u, 1290, 160).join(" ")}`).join(" ")}Z`} f={HG2} w={6} /><path d={`M${Q(0.18, 1400, 162).join(" ")} L${Q(0.97, 1400, 162).join(" ")}`} stroke={VG} strokeWidth={9} />
      {/* án: hai cấp */}
      <P d={M([0.18, 520, 0], [0.18, 640, 0], [0.18, 640, 180], [0.18, 520, 180])} f={GO2} /><P d={M([0.18, 520, 180], [0.96, 520, 180], [0.96, 640, 180], [0.18, 640, 180])} f="#8E1F2E" /><P d={M([0.18, 640, 0], [0.96, 640, 0], [0.96, 640, 180], [0.18, 640, 180])} f={VG} />
      <P d={M([0.18, 0, -10], [0.18, 520, -10], [0.18, 520, 330], [0.18, 0, 330])} f={GO} /><P d={M([0.18, 60, 30], [0.18, 440, 30], [0.18, 440, 290], [0.18, 60, 290])} f="#A2683C" s="#4E2C16" w={6} /><P d="M150 1270 q70 -60 70 40 q0 90 -70 60 q-60 -30 -20 -80" s={VG} w={9} />
      <P d={M([0.18, 0, 330], [0.96, 0, 330], [0.96, 520, 330], [0.18, 520, 330])} f="#7A4526" />{[0.36, 0.56, 0.76].map((u) => <path key={u} d={M([u, 20, 332], [u, 480, 332])} stroke="#4E2C16" strokeWidth={7} />)}{[0.27, 0.46, 0.66, 0.86].map((u) => { const [x, y] = Q(u, 250, 334); return <P key={u} d={`M${x} ${y - 70 * sc(u)} q${22 * sc(u)} ${70 * sc(u)} 0 ${140 * sc(u)} q${-22 * sc(u)} ${-70 * sc(u)} 0 ${-140 * sc(u)}`} f={VG} w={4} />; })}
      <P d={M([0.15, 520, -10], [0.98, 520, -10], [0.98, 520, 352], [0.15, 520, 352])} f="#B5764A" /><P d={M([0.15, 480, 352], [0.98, 480, 352], [0.98, 520, 352], [0.15, 520, 352])} f={HG} w={5} /><P d={M([0.15, 480, -10], [0.15, 520, -10], [0.15, 520, 352], [0.15, 480, 352])} f={HG} w={5} />
      {/* đồ thờ: từ xa tới gần */}
      <Sen x={Q(0.88, 640, 90)[0]} y={Q(0.88, 640, 90)[1]} s={0.6} />{!xua && <Sen x={Q(0.26, 640, 80)[0]} y={Q(0.26, 640, 80)[1]} s={0.92} />}
      {[0.84, 0.3].map((u) => <Qua key={u} x={Q(u, 530, 236)[0] - (u < 0.5 ? 60 : 20)} y={Q(u, 530, 236)[1]} s={sc(u) * 0.95} />)}
      {(() => { const [x, y] = Q(0.56, 530, 226), k = 0.74; return <g><g transform={`translate(${x} ${y}) scale(${k})`}><P d="M-56 -76 H56 Q68 -20 36 0 H-36 Q-68 -20 -56 -76Z" f="#F6F8FA" /><P d="M-52 -44 Q0 -26 52 -44" s={HG2} w={8} />{[-20, 0, 20].map((a) => <g key={a}><path d={`M${a} -76 L${a * 1.5} -176`} stroke="#B8402E" strokeWidth={6} /><circle cx={a * 1.5} cy={-178} r={6} fill="#FF8A3C" /></g>)}</g><Khoi x={x} y={y - 140} h={520} o={0.3} /></g>; })()}
      {Array.from({ length: 9 }).map((_, i) => { const u = 0.92 - i * 0.088, [x, y] = Q(u, 520, 312); return <Bat key={i} x={x} y={y} s={sc(u) * 0.62} i={i} />; })}
      {(dem || xua) && [0.93, 0.2].map((u) => { const [x, y] = Q(u, 640, 140); return <Nen key={u} x={x} y={y} h={96 * sc(u)} q={dem ? 260 : 120} c="#F6EFD8" />; })}
      {/* cột + loa */}
      {!xua && <g><R x={960} y={190} w={74} h={1090} f={GO} k={7} /><rect x={972} y={190} width={14} height={1086} fill="#fff" opacity={0.16} /><P d="M948 1256 H1046 L1058 1296 H936Z" f="#A8A29A" />{!has("chuaLoa") && <g><Loa x={962} y={620} s={0.72} r={8} lat keu={has("keu")} /><P d="M996 640 Q1010 900 1000 1270" s={LN} w={5} /></g>}</g>}
      {/* khách ngồi sát vách sau */}
      {hau && <g>{[["k3", 690, 1330], ["k4", 800, 1322], ["k1", 1010, 1336]].map(([w, x, y], i) => <Ng key={w} who={w as string} x={x as number} y={y as number} size={400} p="sit" flip seed={i * 4} />)}<Ng who="cv" x={905} y={1424} size={440} p="sit" flip seed={7} /></g>}
      {hau && <Quang x={420} y={900} r={900} k={0.7} c="#FFA860" />}
      {has("dang") && <g><Ng who="hd1" x={470} y={1490} size={520} p="kneel" seed={2} /><Ng who="hd2" x={860} y={1800} size={680} p="kneel" flip seed={5} /></g>}
      {!dem && <g><path d="M604 500 H846 L560 1980 H-60 V1640Z" fill="#FFF4D0" opacity={0.17} /><Bui n={16} /></g>}
      {vang && <g><rect x={-60} y={-60} width={W + 120} height={H + 120} fill="#120A22" opacity={0.5} /><Quang x={Q(0.56, 640, 200)[0]} y={1000} r={520} k={0.8} /><Quang x={650} y={1340} r={660} k={0.9} c="#FFC070" /></g>}
    </g>
  );
};

/** CHIẾU KHÁCH: nhìn từ ban xuống. Cột có loa bên phải x≈880, cửa bên trái. Người chính đứng/ngồi x 0,3–0,62 y≈1650–1750 */
export const Khach: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid();
  const keu = has("keu"), nhin = has("nhin") || keu;
  const e = (i: number): Expression => (nhin ? "surprised" : has("buon") ? "sad" : i % 3 ? "neutral" : "happy");
  const hang: [string, number, number, number][] = [["k7", 330, 1240, 350], ["k5", 440, 1232, 340], ["k8", 552, 1240, 350], ["k6", 664, 1232, 340], ["k2", 1010, 1250, 360], ["k3", 90, 1420, 470], ["k4", 252, 1408, 460], ["k1", 736, 1412, 460], ["k8", 980, 1430, 470]];
  return (
    <g transform={has("gan") ? "translate(-250 -190) scale(1.3)" : has("canLoa") ? "translate(-620 60) scale(1.42)" : undefined}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#A86A60" /><stop offset="100%" stopColor={VOI} /></linearGradient></defs>
      <rect x={-100} y={-100} width={1400} height={1300} fill={`url(#${id})`} />
      <path d="M-100 -100 H1300 V190 H-100Z" fill={GO2} stroke={LN} strokeWidth={7} />{[60, 300, 540, 780, 1020].map((x) => <path key={x} d={`M${x} -100 L${540 + (x - 540) * 0.86} 190`} stroke="#3E2212" strokeWidth={20} />)}<P d="M-100 178 H1300 V218 H-100Z" f={GO} />
      {/* cửa bên trái, sân đêm */}
      <R x={56} y={430} w={300} h={730} f="#141C38" k={9} /><circle cx={280} cy={560} r={40} fill="#FFF3C8" />{[[100, 500], [160, 600], [220, 480], [130, 700]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#E8F0FF" opacity={0.6 + 0.4 * Math.sin(f / 11 + i)} />)}<path d="M62 960 Q140 880 230 930 T350 900 V1156 H62Z" fill="#0C1226" />
      {[-30, 356].map((x) => <g key={x}><R x={x} y={424} w={86} h={740} f={GO} k={7} />{[0, 1, 2].map((i) => <path key={i} d={`M${x + 22 + i * 21} 450 V740`} stroke="#D89A5E" strokeWidth={8} />)}<R x={x + 16} y={780} w={54} h={340} f="#74431F" k={5} /></g>)}<R x={-40} y={380} w={492} h={50} f={GO2} k={7} />
      {/* phông tài trợ, tranh chín giếng */}
      <g transform="translate(0 370)"><P d="M480 300 H800 V560 H480Z" f="#F7F1E4" w={7} /><path d="M480 300 H800 V326 H480Z" fill={HG} /><Chu x={640} y={410} s={70} b={900} c="#B81E3E" a="middle" w={270}>300 SUẤT</Chu><Chu x={640} y={478} s={60} b={900} c="#B81E3E" a="middle" w={240}>AN LÀNH</Chu><Chu x={640} y={530} s={30} b={700} c="#3A4A6A" a="middle" w={270}>Cầu an cho hộ nghèo</Chu></g>
      {/* cột loa */}
      <R x={846} y={190} w={92} h={1010} f="#96602F" k={8} /><rect x={860} y={190} width={16} height={1006} fill="#fff" opacity={0.18} /><P d="M832 1170 H952 L966 1214 H818Z" f="#A8A29A" /><P d="M892 560 Q910 860 896 1190" w={6} />
      {/* đèn */}
      {[[150, 300], [1000, 330]].map(([x, y], i) => <g key={x}><path d={`M${x} 200 V${y - 60}`} stroke={LN} strokeWidth={5} /><g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 30 + i) * 2})`}><P d="M-42 -56 Q-72 0 -42 56 H42 Q72 0 42 -56Z" f="#F6A0B8" w={5} /><P d="M-16 -56 Q-28 0 -16 56 M16 -56 Q28 0 16 56" s={HG2} w={4} /><P d="M0 56 v46 M-10 56 v36 M10 56 v36" s={VG} w={5} /></g><Quang x={x} y={y} r={330} k={0.8} c="#FFB890" /></g>)}
      {/* sàn, chiếu */}
      <g transform="translate(0 0)">{san(1160, 2100, "#A8674E", 8, 540)}</g><P d="M200 1200 H890 L1180 2060 H-120Z" f="#E8D08E" /><P d="M226 1222 H866 L1120 2060 H-60Z" s={HG2} w={14} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${246 + i * 50} 1230 L${20 + i * 86} 2060`} stroke="#B8985A" strokeWidth={4} opacity={0.65} />)}
      {!has("vang") && hang.map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y} size={s} p="sit" e={e(i)} flip={x > 540 ? !keu : keu ? false : false} seed={i * 4} />)}
      <Loa x={880} y={470} s={1.06} r={10} lat keu={keu} />
      <Quang x={540} y={1100} r={1000} k={0.5} c="#FFB070" />
      {has("bia") && <g><rect x={-100} y={-100} width={1400} height={2200} fill="#1A0A18" opacity={0.3} /><Quang x={540} y={760} r={620} k={0.8} /><Ng who="can" x={540} y={1900} size={1560} p="hug" e="sad" /><AoLen x={540} y={1160} s={1.02} cuon={false} /><g transform="translate(540 1130)">{[-1, 1].map((k) => <g key={k}><P d={`M${k * 190} -150 Q${k * 190} 60 ${k * 40} ${40 + k * 20}`} w={100} /><P d={`M${k * 190} -150 Q${k * 190} 60 ${k * 40} ${40 + k * 20}`} s="#C2B8AA" w={84} /><circle cx={k * 10} cy={40 + k * 24} r={42} fill="#C99670" stroke={LN} strokeWidth={8} /></g>)}</g></g>}
    </g>
  );
};

/** GIAN SAU để hòm sớ. Hòm ở giữa y≈1500; người đứng hai bên x 0,18 / 0,84 y≈1700 */
export const Sau: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const muc = has("it") ? 0.25 : has("nua") ? 0.55 : has("rong") ? 0 : 1, mo = has("dong") ? 0 : has("dung") ? 0.6 * 0.6 : 1, ngay = has("ngay");
  return (
    <g>
      <rect width={W} height={1330} fill={ngay ? "#A98262" : "#5C4038"} />{Array.from({ length: 12 }).map((_, i) => <g key={i}><path d={`M${i * 96} 0 V1330`} stroke="#2E1C18" strokeWidth={6} opacity={0.6} /><path d={`M${i * 96 + 40} ${200 + r01(i, 2) * 600} q18 60 0 120 q-16 40 4 90`} stroke="#2E1C18" strokeWidth={4} opacity={0.4} fill="none" /></g>)}
      <R x={-20} y={0} w={1120} h={110} f={GO2} k={7} />{[180, 560, 940].map((x) => <path key={x} d={`M${x} 0 V110`} stroke="#3A2010" strokeWidth={24} />)}
      {/* khe cửa sổ, trăng hoặc nắng */}
      <R x={90} y={260} w={230} h={280} f={ngay ? "#D6ECF0" : "#1A2648"} k={10} />{!ngay && <circle cx={240} cy={350} r={36} fill="#F4F0D0" />}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${136 + i * 46} 260 V540`} stroke={GO2} strokeWidth={14} />)}<path d="M96 540 H314 L700 1920 H200Z" fill={ngay ? "#FFF2C8" : "#A8C0F0"} opacity={0.13} />
      {/* giá đồ: đồ mã, khăn áo cũ, nón, lư, chổi */}
      <R x={420} y={420} w={420} h={26} f={GO} /><R x={420} y={660} w={420} h={26} f={GO} />{[440, 800].map((x) => <R key={x} x={x} y={300} w={20} h={620} f={GO2} k={5} />)}
      <Chong x={560} y={404} n={5} s={0.62} /><g transform="translate(710 416)"><P d="M-54 0 Q-66 -70 -30 -86 H30 Q66 -70 54 0Z" f="#4E7AA8" w={5} /><P d="M-50 -40 Q0 -24 50 -40" s="#E8F0F8" w={6} /></g><g transform="translate(540 652)"><P d="M-70 0 V-60 H70 V0Z M-54 -60 V-104 H54 V-60" f={HG} w={5} /><P d="M-70 -30 H70 M-54 -82 H54" s={VG} w={6} /></g><P d="M650 650 Q730 520 810 650 Q730 676 650 650Z" f="#E8D49A" w={5} /><g transform="translate(470 912)"><P d="M-30 0 L-18 -150 H18 L30 0Z" f="#C8963E" w={5} /></g>
      {/* cửa ra điện bên phải: sáng */}
      <R x={880} y={330} w={260} h={1010} f="#F0B878" k={10} /><Quang x={990} y={820} r={420} k={0.8} c="#FFC080" /><P d="M880 330 Q930 700 890 1100 H880Z" f={HG2} w={6} />
      {has("nguoi") && <g><Ng who="k4" x={1010} y={1330} size={620} e="sad" flip loc="brightness(0.72)" /><Ng who="k1" x={930} y={1370} size={620} e="sad" flip loc="brightness(0.8)" seed={3} /></g>}
      <g>{san(1330, H + 20, ngay ? "#9A6A4C" : "#4E3630", 7, 560)}<path d="M0 1330 H1080" stroke={LN} strokeWidth={7} /></g>
      <g transform="translate(150 1360)"><P d="M-60 0 Q-86 -110 -56 -170 H56 Q86 -110 60 0Z" f="#6E4A38" /><ellipse cy={-170} rx={56} ry={16} fill="#2E1C18" stroke={LN} strokeWidth={6} /></g>
      <Quang x={540} y={1180} r={760} k={ngay ? 0.3 : 0.75} c="#FFC070" />
      {has("chong") && <g><Chong x={150} y={1640} n={9} s={0.9} /><Chong x={940} y={1600} n={12} s={0.8} /></g>}
      {!has("khongHom") && <Hom x={540} y={has("ngoi") ? 1560 : 1530} s={has("to") ? 1.1 : 0.86} muc={muc} mo={mo} chat={has("chat")} toi={!ngay} />}
      {has("tung") && <g>{Array.from({ length: 26 }).map((_, i) => { const u = Math.min(1, Math.max(0, (f - i * 1.4) / 26)), a = r01(i, 3) * 6.28, d = 260 + r01(i, 4) * 420, x = 540 + Math.cos(a) * d * u, y = 1300 + (Math.sin(a) * 0.36 + 0.75) * d * u * 0.8 - Math.sin(u * 3.14) * 360; return <g key={i} transform={`translate(${x} ${y}) rotate(${r01(i, 5) * 200 * u}) scale(0.42)`}><rect x={-100} y={-120} width={200} height={240} fill={i % 2 ? "#F2D680" : "#E8C468"} stroke={LN} strokeWidth={8} /><path d="M-76 -80 H76 M-70 -40 q20 -12 40 0 t40 0 t40 0 M-70 0 q20 -12 40 0 t40 0 t40 0 M-70 40 q20 -12 40 0 t40 0" stroke="#4A5A8E" strokeWidth={7} fill="none" /></g>; })}</g>}
      {!ngay && <rect width={W} height={H} fill="#0C0818" opacity={has("dem") ? 0.34 : 0.1} />}
      {has("dem") && <Quang x={has("denTrai") ? 260 : 540} y={1180} r={560} k={1} c="#FFB050" />}
      {has("bong") && Array.from({ length: 9 }).map((_, i) => { const x = 80 + i * 116, y = 1290 + (i % 2) * 30, o = Math.min(0.62, Math.max(0, (f - i * 7) / 40)); return <g key={i} opacity={o}><path d={`M${x - 62} ${y} Q${x - 58} ${y - 180} ${x} ${y - 190} Q${x + 58} ${y - 180} ${x + 62} ${y}Z`} fill="#1E1428" /><circle cx={x} cy={y - 226} r={50} fill="#1E1428" /><rect x={x - 26} y={y - 120} width={52} height={66} fill="#F2D680" /></g>; })}
    </g>
  );
};

/** GÓC BÀN GIẤY của bà Cúc: người ngồi SAU bàn vẽ sẵn. cuc / haiNguoi / dem */
export const Ban: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={1500} fill={dem ? "#8A5E5C" : VOI} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M0 ${1010 + i * 10} H1080`} stroke="#B87A70" strokeWidth={3} opacity={i ? 0 : 1} />)}<rect y={1010} width={W} height={490} fill={dem ? "#6E4A4C" : "#D8A698"} /><path d="M0 1010 H1080" stroke={LN} strokeWidth={5} />
      <R x={90} y={330} w={330} h={420} f={dem ? "#182244" : "#CFE8EE"} k={11} />{!dem ? <g><path d="M96 690 A84 84 0 0 1 264 690Z" fill="#7DB866" /><path d="M96 690 H414 V744 H96Z" fill="#5F9E50" /></g> : <circle cx={330} cy={440} r={34} fill="#FFF3C8" />}<P d="M255 330 V750 M90 540 H420" s={GO} w={14} />
      <g><R x={640} y={250} w={350} h={620} f={GO} k={9} /><path d="M640 450 H990 M640 660 H990" stroke={LN} strokeWidth={16} /><path d="M640 450 H990 M640 660 H990" stroke="#B5764A" strokeWidth={8} /><Chong x={740} y={436} n={7} s={0.58} /><g transform="translate(910 440)"><P d="M-30 0 V-80 H30 V0Z" f="#D8E4EA" w={5} /><P d="M-20 -80 q20 -40 40 0" w={5} /></g>{["#C8402E", "#3E78B8", "#4E9A5E", "#E3B04A", "#8E5AA0", "#C8402E"].map((c, i) => <R key={i} x={664 + i * 34} y={530} w={30} h={120} f={c} k={4} />)}<R x={890} y={570} w={80} h={80} f="#F0E2C0" k={4} /><g transform="translate(740 850)"><P d="M-50 0 Q-60 -60 -30 -90 H30 Q60 -60 50 0Z" f="#F4F6F8" w={5} /><P d="M-44 -44 Q0 -30 44 -44" s="#3E78B8" w={6} /></g><Chong x={890} y={850} n={8} s={0.5} /></g>
      <g transform="translate(530 330)"><R x={-50} y={0} w={110} h={140} f="#fff" k={5} /><rect x={-48} y={2} width={106} height={42} fill="#C8322A" /><Chu x={5} y={114} s={64} b={900} c="#C8322A" a="middle">9</Chu></g>
      {(has("cuc") || has("haiNguoi")) && <Ng who="cucKinh" x={has("haiNguoi") ? 300 : 520} y={has("haiNguoi") ? 1700 : 1790} size={has("haiNguoi") ? 940 : 1100} p="hold" e={has("lo") ? "sad" : "neutral"} />}
      {has("lo") && <g><P d="M640 1100 Q720 1240 700 1420" w={92} /><P d="M640 1100 Q720 1240 700 1420" s="#2F6A5A" w={76} /><P d="M546 986 L668 1120" w={24} /><P d="M546 986 L668 1120" s="#2A5EA8" w={14} /><circle cx={634} cy={1086} r={38} fill="#E6BC98" stroke={LN} strokeWidth={7} /></g>}
      {has("haiNguoi") && <Ng who="toan" x={790} y={1700} size={960} p="point" e="happy" flip seed={4} />}
      <P d="M-20 1400 H1100 V1500 H-20Z" f="#B5764A" w={9} /><path d={`M-20 1500 H1100 V${H + 20} H-20Z`} fill={GO} stroke={LN} strokeWidth={9} />{[1610, 1740].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={GO2} strokeWidth={6} />)}
      <g transform="translate(540 1440) scale(1 0.36)"><rect x={-150} y={-120} width={300} height={220} fill="#fff" stroke={LN} strokeWidth={8} transform="rotate(-4)" />{[-70, -30, 10, 50].map((y) => <path key={y} d={`M-110 ${y} H100`} stroke="#8A94A8" strokeWidth={9} />)}</g>
      {has("haiNguoi") && <g transform="translate(560 1392)"><circle r={0} /><P d="M-20 0 h44 v-50 h-44Z M24 -40 q22 4 0 28" f="#F4F6F8" w={5} /></g>}<g transform="translate(910 1404)"><P d="M-54 0 Q-66 -70 -30 -90 H30 Q66 -70 54 0Z M54 -60 l40 -26 M-54 -20 q-44 -10 -20 -56" f="#8A4A30" w={6} /></g>
      {dem && <g><g transform="translate(180 1404)"><P d="M-40 0 H40 L26 -30 H-26Z M-8 -30 V-150" f="#3E6A5A" w={6} /><P d="M-80 -150 Q0 -250 80 -150Z" f="#4E9A7E" w={7} /></g><Quang x={190} y={1270} r={640} k={1.1} c="#FFD080" /><rect width={W} height={H} fill="#0E0A20" opacity={0.2 + 0.01 * Math.sin(f / 9)} /></g>}
    </g>
  );
};

/** GÓC BÀN LOA: tăng âm, micro, ổ điện; anh Toản đứng sau bàn vẽ sẵn (rut: tay cầm phích đã rút) */
export const AmThanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), rut = has("rut");
  return (
    <g>
      <rect width={W} height={H} fill="#9A5E58" /><path d="M0 0 H1080 V170 H0Z" fill={GO2} stroke={LN} strokeWidth={7} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${100 + i * 180} 0 V170`} stroke="#3E2212" strokeWidth={18} />)}
      <R x={60} y={300} w={300} h={640} f="#141C38" k={10} /><circle cx={260} cy={420} r={34} fill="#FFF3C8" /><P d="M210 300 V940" s={GO} w={12} />
      <R x={830} y={170} w={110} h={1200} f="#96602F" k={8} /><rect x={848} y={170} width={18} height={1190} fill="#fff" opacity={0.16} /><Loa x={860} y={420} s={1.15} r={14} lat keu={has("keu")} />
      <P d={`M880 480 Q900 900 800 1180 Q760 1300 ${rut ? "700 1330" : "560 1340"}`} w={12} /><P d={`M880 480 Q900 900 800 1180 Q760 1300 ${rut ? "700 1330" : "560 1340"}`} s="#3A3E48" w={6} />
      <Quang x={300} y={760} r={700} k={0.6} c="#FFB890" />
      <Ng who={rut ? "toanPhich" : "toan"} x={rut ? 590 : 430} y={1790} size={1180} p={rut ? "point" : "hold"} e="surprised" flip={rut} />
      <P d="M-20 1390 H1100 V1490 H-20Z" f="#8E1F2E" w={9} /><path d={`M-20 1490 H1100 V${H + 20} H-20Z`} fill="#6E1826" stroke={LN} strokeWidth={9} /><path d="M-20 1476 q45 50 90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0" fill="none" stroke={VG} strokeWidth={9} />
      <g transform={`translate(${rut ? 880 : 720} 1392)`}><R x={-150} y={-170} w={300} h={170} f="#2A2E3A" k={8} r={10} />{[0, 1, 2, 3].map((i) => <g key={i}><circle cx={-105 + i * 60} cy={-60} r={20} fill="#7A8494" stroke={LN} strokeWidth={5} /><path d={`M${-105 + i * 60} -60 v-16`} stroke="#fff" strokeWidth={5} /></g>)}<rect x={-126} y={-146} width={180} height={40} fill="#12161E" />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-120 + i * 19} y={-140} width={14} height={28} fill={rut ? "#2E3440" : i < 5 + Math.sin(f / 4) * 3 ? "#6EE08A" : "#2E3440"} />)}<circle cx={100} cy={-126} r={13} fill={rut ? "#4A2A2A" : "#FF4A3A"} stroke={LN} strokeWidth={4} /></g>
      <g transform={`translate(${rut ? 70 : 150} 1392)`}><P d="M-50 0 H50 L36 -20 H-36Z M0 -20 V-120 L40 -190" w={11} /><g transform="translate(52 -208) rotate(28)"><R x={-26} y={-56} w={52} h={92} f="#9AA4B0" k={6} r={24} /><path d="M-24 -26 H24 M-24 -6 H24" stroke={LN} strokeWidth={4} /></g></g>
    </g>
  );
};

/** CỬA ĐIỆN nhìn từ trong ra (người dâng sớ đứng nép cửa). baCan: bà cụ nón che kín mặt · nhan: ngày nay, chỗ nhận sớ */
export const Cua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  return (
    <g>
      <rect width={W} height={H} fill="#9A6458" /><rect width={W} height={210} fill={GO2} stroke={LN} strokeWidth={7} />
      <R x={300} y={330} w={500} h={1150} f="#D8EEF0" k={12} /><circle cx={420} cy={860} r={120} fill="#8CC474" /><circle cx={640} cy={880} r={140} fill="#6EAE5A" /><path d="M306 1010 H794 V1474 H306Z" fill="#EBDCB2" /><path d="M306 1010 H794 V1040 H306Z" fill="#D8A27A" stroke={LN} strokeWidth={5} />{[340, 440, 560, 660, 760].map((x) => <path key={x} d={`M${x} 1010 v-70 h30 v70`} fill="#E8C098" stroke={LN} strokeWidth={5} />)}
      {[60, 800].map((x) => <g key={x}><R x={x} y={320} w={240} h={1170} f={GO} k={9} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x + 40 + i * 40} 360 V800`} stroke="#D89A5E" strokeWidth={13} />)}<R x={x + 30} y={860} w={180} h={560} f="#74431F" k={6} /><P d={`M${x + 120} 960 q60 90 0 180 q-60 -90 0 -180 M${x + 120} 1180 v150`} s={VG} w={9} /></g>)}<R x={20} y={270} w={1040} h={64} f={GO2} k={8} />
      <g>{san(1480, H + 20, "#B8745A", 6, 540)}<P d="M270 1478 H830 V1520 H270Z" f={GO2} /></g><path d="M306 340 H794 L1000 1920 H100Z" fill="#FFF6D8" opacity={0.2} />
      {has("nhan") && <g transform="translate(900 1700)"><R x={-130} y={-200} w={260} h={200} f={GO2} k={8} /><P d="M-150 -230 H150 V-196 H-150Z" f="#B5764A" w={7} /><Chong x={0} y={-240} n={has("du") ? 9 : 5} s={0.8} /><g transform="translate(0 -96)"><R x={-90} y={-62} w={180} h={104} f="#FFF8E8" k={5} /><Chu x={0} y={-14} s={38} b={900} c="#B81E3E" a="middle">9 LÁ</Chu><Chu x={0} y={26} s={30} b={700} c="#3A4A6A" a="middle" w={140}>MỘT NGÀY</Chu></g></g>}
      <Bui n={14} />
    </g>
  );
};

export const DIEN_BG: Record<string, BgTap> = {
  toSoDien: { label: "Điện bà Cúc thờ Chầu Chín, nhìn dọc án thờ vách trái: chín bát nước giếng, mành hồng, nón quạt (không tượng), cửa và cột loa phía sau. Người quay mặt vào ban: flip, x≈0,6 y≈1650", variants: { xua: "ngày trước, ban ngày, chưa có loa", chuaLoa: "bỏ loa trên cột (đêm hầu hồi chưa mắc loa)", hau: "đêm hầu, nến, khách ngồi sát vách, cung văn", dang: "hai hầu dâng hai bên", vang: "đêm vắng, một ngọn đèn", dem: "đêm", phong: "phông 300 suất an lành", keu: "loa đang phát", gan: "máy lại gần" }, render: (v) => <Dien variant={v} /> },
  toSoKhach: { label: "Chiếu khách điện bà Cúc nhìn từ ban xuống: cột treo loa bên phải, phông tài trợ, tranh chín giếng, khách ngồi. Người chính x 0,3–0,62 y≈1650–1750", variants: { keu: "loa phát, khách ngẩng lên", nhin: "khách ngạc nhiên", buon: "khách lặng", vang: "không khách", gan: "máy lại gần", canLoa: "cận cột loa", bia: "ảnh bìa: bà Cần ôm áo len" }, render: (v) => <Khach variant={v} /> },
  toSoSau: { label: "Gian sau để hòm sớ: vách ván, giá đồ cũ, khe trăng, cửa sáng ra điện. Hòm giữa y≈1530, người hai bên x≈0,16 / 0,84 y≈1700", variants: { it: "hòm mới có ít sớ", nua: "nửa hòm", dong: "hòm đóng", dung: "nắp kênh, sớ thò ra", ngoi: "hòm hạ thấp để ngồi lên", chat: "sớ xếp kín", rong: "hòm rỗng", tung: "sớ tung ra sàn", chong: "chồng sớ hai bên", nguoi: "khách đứng ngoài cửa", bong: "bóng người cầm sớ chờ", dem: "đêm, đèn", denTrai: "đèn bên trái", ngay: "ban ngày", to: "hòm to", khongHom: "không hòm" }, render: (v) => <Sau variant={v} /> },
  toSoBan: { label: "Góc bàn giấy điện bà Cúc: cửa sổ, tủ sớ, lịch tờ, ấm chén; người ngồi sau bàn vẽ sẵn", variants: { cuc: "bà Cúc một mình", haiNguoi: "bà Cúc và anh Toản", lo: "bà Cúc lo", dem: "đêm, đèn bàn" }, render: (v) => <Ban variant={v} /> },
  toSoAmThanh: { label: "Góc bàn loa: tăng âm, micro, cột loa, anh Toản sau bàn vẽ sẵn", variants: { rut: "tay cầm phích đã rút, máy tắt đèn", keu: "loa phát tiếng" }, render: (v) => <AmThanh variant={v} /> },
  toSoCua: { label: "Cửa điện nhìn từ trong ra sân nắng, cánh cửa gỗ, ngưỡng cửa. Người đứng ở cửa x≈0,36–0,64 y≈1640", variants: { nhan: "bàn nhận sớ, biển 9 lá một ngày", du: "đã đủ chín lá" }, render: (v) => <Cua variant={v} /> },
};
void Hom;
