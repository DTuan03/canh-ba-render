import React from "react";
import { useCurrentFrame } from "remotion";
import type { Expression, Pose } from "../Character";
import type { BgTap } from "./kieu";
import { Chu, DenQuay, Dep, H, KhoiMay, LN, Ng, Oi, P, Quang, R, r01, Tien, useHas, useUid, W } from "./KhocThueChung";

/* ĐIỆN CẬU TƯỜNG (Khoái Châu, dựng): nhà cấp bốn cải lên, trong sơn tím than, đèn tím quay, máy khói. Chính là chỗ đáng ngờ: đêm nào cũng rao "Cô Bảy về".
 * khocThueDien = nhìn vào ban · khocThueChieu = đứng ở ban nhìn xuống chiếu (thấy mặt người dự) · khocThueBac = bậc cửa, sân điện. Không vẽ mặt tượng. */
const Tuong: React.FC<{ y: number }> = ({ y }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1E1244" /><stop offset="60%" stopColor="#43247C" /><stop offset="100%" stopColor="#6E3AA0" /></linearGradient></defs><rect x={-120} y={-120} width={W + 240} height={y + 130} fill={`url(#${id})`} />{Array.from({ length: 48 }).map((_, i) => <path key={i} d="M0 -22 Q16 -6 0 14 Q-16 -6 0 -22Z" transform={`translate(${(i % 8) * 154 + (Math.floor(i / 8) % 2) * 76 - 20} ${80 + Math.floor(i / 8) * 190})`} fill="#B98AF0" opacity={0.16} />)}</g>; };
const Chieu: React.FC<{ y: number; hep?: number }> = ({ y, hep = 0 }) => <g><rect x={-120} y={y} width={W + 240} height={H - y + 140} fill="#2E1C44" /><path d={`M-120 ${y} H1200`} stroke={LN} strokeWidth={8} /><path d={`M${40 + hep} ${y + 34} H${1040 - hep} L1170 ${H + 120} H-90Z`} fill="#C9A24E" stroke={LN} strokeWidth={8} /><path d={`M${92 + hep} ${y + 64} H${988 - hep} L1090 ${H + 120} H-10Z`} fill="none" stroke="#8E3AA8" strokeWidth={13} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${70 + hep + i * (78 - hep / 6)} ${y + 38} L${-60 + i * 100} ${H + 120}`} stroke="#8A6424" strokeWidth={4} opacity={0.45} />)}</g>;
const Led: React.FC<{ d: string; c?: string }> = ({ d, c = "#D79BFF" }) => { const f = useCurrentFrame(); return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={46} opacity={0.16 + 0.05 * Math.sin(f / 9)} /><path d={d} stroke={c} strokeWidth={24} opacity={0.35} /><path d={d} stroke="#FBF0FF" strokeWidth={9} /></g>; };
const Oan: React.FC<{ x: number; y: number; k?: number; s?: number }> = ({ x, y, k = 0, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-54 0 L-42 -16 H42 L54 0Z" f="#C8CCD8" w={5} />{k % 2 ? [[-26, -32], [0, -32], [26, -32], [-13, -58], [13, -58], [0, -84]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={16} fill={["#8E4AC8", "#B87AE8"][i % 2]} stroke={LN} strokeWidth={4} />) : [[-28, -16], [0, -16], [28, -16], [-14, -46], [14, -46], [0, -76]].map(([a, b], i) => <path key={i} d={`M${a - 14} ${b} L${a - 9} ${b - 30} H${a + 9} L${a + 14} ${b}Z`} fill={["#F2A0C0", "#B8A0F0", "#F8E27A"][i % 3]} stroke={LN} strokeWidth={4} />)}</g>;
/** đĩa tiền trên giá thấp: muc 0–1 */
export const Dia: React.FC<{ x: number; y: number; s?: number; muc?: number }> = ({ x, y, s = 1, muc = 0.5 }) => { const n = Math.round(muc * 22); return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={26} rx={250} ry={44} fill="#000" opacity={0.3} /><path d="M-240 0 Q-200 60 -90 64 H90 Q200 60 240 0Z" fill="#B8862E" stroke={LN} strokeWidth={9} /><ellipse rx={240} ry={54} fill="#F2C74E" stroke={LN} strokeWidth={9} /><ellipse cy={4} rx={196} ry={38} fill="#C9942E" />{Array.from({ length: n }).map((_, i) => { const t = i / 22; return <g key={i} transform={`translate(${(r01(i, 2) - 0.5) * (300 - t * 190)} ${-t * 150 + 4}) scale(1 .62)`}><Tien x={0} y={0} r={(r01(i, 5) - 0.5) * 90} s={0.52} c={["#8CC79A", "#7FC0D8", "#E8A890"][i % 3]} so={["100", "500", "200"][i % 3]} /></g>; })}</g>; };

/** NHÌN VÀO BAN: khám vòng tròn như trăng, viền đèn tím, tòa phủ khăn chàm */
const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), gan = has("gan"), tiec = has("tiec");
  return (
    <g><g transform={gan ? "translate(-250 -290) scale(1.46)" : undefined}><Tuong y={1240} />
      <DenQuay o={tiec ? 0.26 : 0.14} />
      {/* khám tròn */}
      <circle cx={540} cy={570} r={372} fill="#2A1656" stroke={LN} strokeWidth={12} /><circle cx={540} cy={570} r={300} fill="#160C34" stroke={LN} strokeWidth={8} /><Led d="M240 570 A300 300 0 1 1 840 570 A300 300 0 1 1 240 570" />
      <Quang x={540} y={560} r={340} k={0.8} c="#C890FF" />
      <P d="M430 770 Q412 600 480 520 H600 Q668 600 650 770Z" f="#2C3C80" w={8} /><path d="M452 700 Q540 740 628 700 M490 530 L540 620 L590 530" stroke="#C8D0F8" strokeWidth={8} fill="none" /><P d="M470 500 Q466 396 540 384 Q614 396 610 500 Q594 548 540 550 Q486 548 470 500Z" f="#8E54C8" w={8} /><path d="M484 440 Q540 410 596 440 M478 484 Q540 456 602 484" stroke="#E8D0FF" strokeWidth={6} fill="none" />
      <path d="M252 470 Q330 560 268 760 M828 470 Q750 560 812 760" stroke="#6E3AB0" strokeWidth={46} fill="none" />{[200, 880].map((x) => <g key={x} transform={`translate(${x} 770)`}><P d="M-44 60 Q-60 -20 -34 -40 H34 Q60 -20 44 60Z" f="#E8E6F4" w={7} />{[-30, 0, 30].map((a, i) => <g key={a} transform={`translate(0 -40) rotate(${a})`}><path d="M0 0 V-90" stroke="#4E8A4A" strokeWidth={8} /><path d="M-24 -88 Q-30 -130 0 -140 Q30 -130 24 -88 Q0 -76 -24 -88Z" fill={["#C890FF", "#F2B8E8", "#C890FF"][i]} stroke={LN} strokeWidth={5} /></g>)}</g>)}
      <R x={232} y={112} w={616} h={106} f="#1A0E3A" k={9} r={14} /><Led d="M246 126 H834 V204 H246Z" c="#8EB0FF" /><Chu x={540} y={186} s={58} b={900} a="middle" c="#FBE9FF" w={540}>CÔ BẢY KIM GIAO</Chu>
      {/* loa, máy khói */}
      {[60, 1020].map((x) => <g key={x}><R x={x - 84} y={760} w={168} h={420} f="#1C1A26" k={8} r={8} />{[850, 1040].map((y, i) => <g key={y}><circle cx={x} cy={y} r={i ? 66 : 44} fill="#3A3648" stroke={LN} strokeWidth={7} /><circle cx={x} cy={y} r={i ? 26 : 16} fill="#0E0C14" /></g>)}</g>)}
      {/* ban */}
      <P d="M180 860 H900 V1120 H180Z" f="#3A2A78" w={9} /><P d="M150 830 H930 V880 H150Z" f="#8E54C8" w={9} />{[230, 360, 720, 850].map((x, i) => <Oan key={x} x={x} y={832} k={i} s={1.05} />)}<path d="M190 910 q36 46 72 0 t72 0 t72 0 t72 0 t72 0 t72 0 t72 0 t72 0 t72 0 t40 0" stroke="#D8C8F8" strokeWidth={9} fill="none" /><g transform="translate(540 830)"><P d="M-50 0 Q-66 -56 -56 -70 H56 Q66 -56 50 0Z" f="#E8E6F4" w={7} />{[-20, 0, 20].map((a) => <g key={a}><path d={`M${a * 0.6} -72 L${a} -150`} stroke="#C83A2A" strokeWidth={6} /><circle cx={a} cy={-152} r={6} fill="#FFB84A" /></g>)}</g>
      <Chieu y={1230} hep={70} /><Dia x={250} y={1330} s={0.5} muc={tiec ? 1 : 0.35} />
      {!gan && <g><Ng who="cv" x={880} y={1590} size={520} p="sit" flip /><Ng who="cv2" x={950} y={1770} size={580} p="sit" flip seed={4} /><Ng who="hd1" x={150} y={1590} size={540} p="kneel" /></g>}{!gan && <Ng who="hd2" x={770} y={1440} size={440} p="kneel" flip seed={2} />}
      <g transform="translate(110 1230)"><R x={-60} y={-60} w={130} h={64} f="#22202C" k={7} r={8} /><circle cx={78} cy={-28} r={14} fill="#8A90A0" stroke={LN} strokeWidth={5} /></g>
      </g>
      <KhoiMay y={1290} o={tiec ? 0.42 : 0.24} n={tiec ? 11 : 6} />{tiec && <KhoiMay y={1000} o={0.2} n={6} />}
      {has("lung") && <g>{[["t7", -10], ["g4", 210], ["go", 870], ["t5", 1090]].map(([k, x], i) => <Ng key={k} who={k as string} x={x as number} y={2030 + (i % 2) * 30} size={820} back p="sit" seed={i * 3} />)}</g>}
      <Oi k={0.42} /></g>
  );
};

/* chỗ ngồi CỐ ĐỊNH: [ai, x, y, cao]. Bảy người khóc thuê: bac, hoa, t3, t4, t5, t6, t7. go = người gõ lưng */
type Cho = [string, number, number, number];
const GHE: Cho[] = [["g2", 60, 1150, 320], ["g3", 190, 1146, 320], ["g5", 320, 1152, 320], ["g1", 440, 1146, 320], ["t7", 566, 1150, 330], ["g6", 690, 1148, 320], ["g4", 820, 1150, 320], ["g2", 940, 1148, 320], ["g3", 1050, 1152, 320],
  ["g4", 120, 1262, 420], ["t5", 300, 1258, 420], ["g2", 470, 1264, 420], ["g6", 640, 1260, 420], ["t6", 812, 1258, 420], ["g1", 980, 1262, 420],
  ["g1", 40, 1398, 520], ["t3", 224, 1392, 520], ["g5", 420, 1400, 520], ["g3", 640, 1396, 520], ["t4", 850, 1392, 520], ["g6", 1050, 1400, 520],
  ["bac", 96, 1560, 640], ["g4", 330, 1566, 640], ["go", 560, 1556, 650], ["g2", 770, 1566, 640], ["hoa", 984, 1558, 640]];
const BAY = ["bac", "hoa", "t4", "t3", "t6", "t5", "t7"];
/** NHÌN XUỐNG CHIẾU: người dự hầu ngồi kín, cửa mở ra sân đêm */
const Chieu_: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), it = has("it"), dong = has("dong"), lay = has("lay"), sung = has("sung"), chi = has("chi"), dung = has("dung7"), gan = has("gan");
  const mat = (k: string, i: number): [Expression, Pose] => {
    if (dung && BAY.includes(k)) return ["sad", "hold"];
    if (chi && (k === "bac" || k === "hoa")) return ["sad", "bow"];
    if (sung) return [k === "go" ? "angry" : i % 5 === 2 ? "neutral" : "surprised", "sit"];
    if (lay) return [i % 3 === 0 ? "cry" : "sad", i % 4 === 3 ? "sit" : "kneel"];
    return [k === "go" ? "determined" : BAY.includes(k) ? "sad" : "neutral", "sit"];
  };
  return (
    <g><g transform={gan ? "translate(-330 -760) scale(1.6)" : undefined}><g><Tuong y={960} />
      <R x={330} y={330} w={420} h={600} f="#0E1230" k={14} /><rect x={337} y={760} width={406} height={164} fill="#23264A" />{Array.from({ length: 9 }).map((_, i) => <g key={i}><circle cx={350 + i * 48} cy={420 + Math.sin(i * 0.8) * 26} r={9} fill={["#FFD27A", "#FF9AD8", "#9AC8FF"][i % 3]} opacity={0.6 + 0.4 * Math.sin(f / 9 + i)} /></g>)}<circle cx={640} cy={520} r={34} fill="#FBF0CC" /><P d="M360 770 Q420 640 470 770 Q520 690 560 770Z" f="#1A2040" w={5} /><P d="M750 330 H812 V940 H750Z M268 330 H330 V940 H268Z" f="#5A3A2A" w={9} /><Led d="M300 292 H780" />
      {!gan && <g transform="translate(26 0)"><R x={36} y={360} w={200} h={250} f="#F6ECFF" k={8} /><Chu x={136} y={430} s={36} b={900} a="middle" c="#7A2EB0" w={170}>LỊCH LỄ</Chu><Chu x={136} y={500} s={31} b={800} a="middle" w={170}>Cô Bảy về</Chu><Chu x={136} y={560} s={32} b={900} a="middle" c="#C8281E" w={170}>hằng đêm</Chu></g>}<g transform="translate(940 480)" opacity={gan ? 0 : 1}><circle r={92} fill="#E8E6F0" stroke={LN} strokeWidth={8} /><g transform={`rotate(${f * 17})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 0 Q44 -26 74 0 Q40 26 0 0Z" fill="#7A9AD8" stroke={LN} strokeWidth={5} transform={`rotate(${a})`} />)}</g><path d="M-92 0 H92 M0 -92 V92" stroke={LN} strokeWidth={3} opacity={0.5} /><circle r={14} fill={LN} /><path d="M0 92 V160" stroke={LN} strokeWidth={14} /></g>
      <DenQuay o={0.16} /><Chieu y={930} hep={0} />
      {dong && Array.from({ length: 11 }).map((_, i) => <Ng key={i} who={["g5", "g1", "g4", "g6"][(i * 3) % 4]} x={20 + i * 104} y={1062 + (i % 2) * 14} size={250} p="sit" e={sung ? "surprised" : lay ? "sad" : "neutral"} seed={i * 2} loc="brightness(.6)" />)}
      {GHE.map(([k, x, y, s], i) => {
        if (k === "go" && has("vanggo")) return null;
        if (it && k.startsWith("g") && k !== "go" && i % 2 === 0) return null;
        const t = dung ? BAY.indexOf(k) : -1, len = t >= 0 && f > t * 16 - 6, [e, p] = mat(k, i), to = chi && !["bac", "hoa", "go"].includes(k);
        return <Ng key={i} who={k} x={x} y={y + (len ? 30 : 0)} size={s * (len ? 1.02 : 1)} e={t >= 0 && !len ? "neutral" : e} p={t >= 0 && !len ? "sit" : p} seed={i * 3 + 1} them={len ? { prop: "tap:khocThueTien" } : undefined} loc={to ? "brightness(.45) saturate(.7)" : t < 0 && dung ? "brightness(.62) saturate(.75)" : y < 1200 ? "brightness(.82)" : undefined} />;
      })}
      {dung && [[250, 1700, -14], [470, 1740, 8], [820, 1700, 20]].map(([x, y, r], i) => f > 20 + i * 26 ? <g key={i} transform={`translate(${x} ${y}) scale(1 .55)`}>{[-14, 0, 14].map((a, j) => <Tien key={a} x={j * 16} y={j * 8} r={r + a} s={0.56} />)}</g> : null)}
      </g></g>
      {!gan && <KhoiMay y={1120} o={dong ? 0.22 : 0.12} n={6} />}
      {has("nhoe") && <rect x={-120} y={-120} width={W + 240} height={H + 240} fill="#1A0E34" opacity={0.46} />}
      <Quang x={540} y={1500} r={800} k={0.3} c="#D8A0FF" /><Oi k={0.44} /></g>
  );
};
/** chiếu bị nhòe: cả đám đông mờ đi, chỉ còn người ở tiền cảnh */
const Chieu2: React.FC<{ variant?: string }> = ({ variant }) => (useHas(variant)("nhoe") ? <g style={{ filter: "blur(9px)" }}><Chieu_ variant={variant} /></g> : <Chieu_ variant={variant} />);

/** SÂN, BẬC CỬA ĐIỆN ban đêm */
const Bac: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid(), ca = has("congan");
  const nhay = Math.floor(f / 8) % 2;
  return (
    <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0B1030" /><stop offset="100%" stopColor="#3A3468" /></linearGradient></defs><rect x={-120} y={-120} width={W + 240} height={1400} fill={`url(#${id})`} />{Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={r01(i, 1) * W} cy={r01(i, 2) * 330} r={2 + r01(i, 3) * 3} fill="#EAF0FF" opacity={0.4 + 0.4 * Math.sin(f / 13 + i)} />)}
      <P d="M-140 420 L120 250 H960 L1220 420Z" f="#5A3A78" w={10} />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${140 + i * 58} 256 L${-90 + i * 90} 416`} stroke="#3E2658" strokeWidth={7} />)}
      <rect x={-120} y={420} width={W + 240} height={1000} fill="#7A5CA8" /><path d="M-120 420 H1200" stroke={LN} strokeWidth={9} />
      <R x={210} y={450} w={660} h={116} f="#1A0E3A" k={9} r={12} /><Led d="M226 466 H854 V550 H226Z" c="#FF9AE8" /><Chu x={540} y={530} s={60} b={900} a="middle" c="#FBE9FF" w={560}>ĐIỆN CÔ BẢY</Chu>
      {/* cửa, ánh tím trong điện */}
      <R x={270} y={610} w={540} h={640} f="#2A1656" k={14} /><Quang x={540} y={900} r={420} k={1} c="#C070FF" /><circle cx={540} cy={820} r={120} fill="#160C34" stroke="#D79BFF" strokeWidth={13} /><P d="M500 910 Q496 830 540 800 Q584 830 580 910Z" f="#2C3C80" w={5} /><P d="M400 960 H680 V1250 H400Z" f="#3A2A78" w={7} /><P d="M270 610 H346 L330 1250 H270Z M810 610 H734 L750 1250 H810Z" f="#5A3A2A" w={8} />
      {[110, 970].map((x) => <g key={x}><path d={`M${x} 430 V520`} stroke={LN} strokeWidth={6} /><Quang x={x} y={600} r={190} k={0.8} c="#FF9AE0" /><ellipse cx={x} cy={600} rx={58} ry={76} fill="#C85AD8" stroke={LN} strokeWidth={8} /><path d={`M${x - 24} 532 Q${x - 44} 600 ${x - 24} 668 M${x + 24} 532 Q${x + 44} 600 ${x + 24} 668`} stroke="#FFD0F8" strokeWidth={5} fill="none" /><path d={`M${x} 676 V740`} stroke="#F6C23A" strokeWidth={9} /></g>)}
      <g transform="translate(90 1250)"><P d="M-60 0 Q-74 -90 -50 -110 H50 Q74 -90 60 0Z" f="#4E7AA8" w={8} />{[-50, -20, 14, 46].map((a, i) => <path key={a} d={`M0 -108 Q${a} -190 ${a * 1.8} ${-230 - (i % 2) * 40}`} stroke={["#4E9A58", "#3A7E48"][i % 2]} strokeWidth={22} fill="none" strokeLinecap="round" />)}</g>
      {/* ba bậc */}
      {[0, 1, 2].map((i) => <P key={i} d={`M${120 - i * 60} ${1250 + i * 84} H${960 + i * 60} V${1334 + i * 84} H${120 - i * 60}Z`} f={["#C8B8D8", "#A898C0", "#8A7AA6"][i]} w={8} />)}<P d="M-130 1502 H1210 V2060 H-130Z" f="#4A4468" w={8} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-100 + i * 200} 1502 L${-300 + i * 280} 2060`} stroke="#2E2A48" strokeWidth={6} />)}<path d="M-120 1660 H1200 M-120 1860 H1200" stroke="#2E2A48" strokeWidth={6} />
      {!ca && <g>{[[180, 1560, 10, "#C8322A"], [890, 1580, -14, "#3E8AC0"], [990, 1550, 24, "#4E9A5A"]].map(([x, y, r, c], i) => <Dep key={i} x={x as number} y={y as number} r={r as number} s={0.8} c={c as string} />)}{has("trong") ? null : <g><Ng who="nu" x={350} y={1560} size={920} p="ngoiOm" e="happy" them={{ prop: "tap:khocThueBanh" }} /><Ng who="loan" x={730} y={1560} size={920} p="ngoiOm" e="sad" flip seed={5} them={{ prop: "tap:khocThueBanh" }} /></g>}</g>}
      {ca && <g><Quang x={nhay ? 120 : 960} y={1180} r={560} k={0.9} c={nhay ? "#5A8CFF" : "#FF5A5A"} /><P d="M-60 1560 V1330 Q-60 1290 -10 1284 L60 1170 Q74 1150 110 1150 H330 Q360 1150 372 1176 L410 1290 V1560Z" f="#F2F4F6" w={10} /><P d="M80 1284 L120 1186 H214 V1284Z M240 1186 H330 L360 1284 H240Z" f="#8AB4CC" w={7} /><path d="M-60 1400 H410" stroke="#2E7A4A" strokeWidth={30} /><Chu x={176} y={1412} s={34} b={900} a="middle" c="#fff">CÔNG AN</Chu><R x={150} y={1116} w={130} h={36} f={nhay ? "#4A7CF8" : "#F84A4A"} k={7} r={8} />{[60, 300].map((x) => <g key={x}><circle cx={x} cy={1560} r={56} fill="#22202A" stroke={LN} strokeWidth={8} /><circle cx={x} cy={1560} r={24} fill="#A8B0B8" stroke={LN} strokeWidth={5} /></g>)}
        {[["g1", 470], ["t6", 590], ["g4", 1000], ["t3", 1090]].map(([k, x], i) => <Ng key={k} who={k as string} x={x as number} y={1460} size={520} e={i % 2 ? "sad" : "surprised"} seed={i * 3} flip={i > 1} />)}</g>}
      <Oi k={0.4} /></g>
  );
};

export const DIEN_BG: Record<string, BgTap> = {
  khocThueDien: { label: "ĐIỆN CẬU TƯỜNG nhìn vào ban: khám tròn viền đèn tím, tòa phủ khăn chàm, biển CÔ BẢY KIM GIAO, loa, máy khói, đĩa tiền, cung văn phải, hầu dâng hai bên (người hầu x≈0,48 y≈1700 size 900)", variants: { tiec: "tiệc lớn: khói dày, đĩa tiền đầy", gan: "máy gần", lung: "tiền cảnh lưng người dự" }, render: (v) => <Dien variant={v} /> },
  khocThueChieu: {
    label: "CHIẾU HẦU nhìn từ ban xuống: người dự ngồi kín bốn hàng, có bảy người khóc thuê ngồi cố định (bác tóc bạc trái, chị áo hoa phải), người gõ lưng áo tím than đeo tai nghe ngồi giữa; cửa mở ra sân đêm (nhân vật tiền cảnh y≈1830 size 900, x≈0,3–0,7)",
    variants: { it: "thưa người", dong: "thêm người đứng ngồi phía sau", lay: "ai cũng rưng rưng, quỳ chắp tay", sung: "ai cũng sững sờ", chi: "chỉ sáng người gõ lưng, bác tóc bạc, chị áo hoa", dung7: "bảy người khóc thuê lần lượt đứng dậy trả tiền", vanggo: "(với gan, dong) bỏ người gõ lưng vẽ sẵn, khi người ấy là nhân vật", nhoe: "đám đông nhòe, tối", gan: "máy gần, thấy rõ mặt hàng đầu" },
    render: (v) => <Chieu2 variant={v} />,
  },
  khocThueBac: { label: "BẬC CỬA điện cậu Tường ban đêm: biển đèn hồng, đèn lồng tím, ba bậc xi măng; Loan và chị Nụ ngồi ăn chung bánh mì (vẽ sẵn)", variants: { trong: "không có người", congan: "xe công an nháy đèn, người đứng xem (nhân vật x≈0,45–0,85 y≈1780 size 880)" }, render: (v) => <Bac variant={v} /> },
};
