import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "../Character";
import { clamp, FONT, Quang, r01, useHas, useUid } from "../SceneryVotVong";

/* "Lễ hàn gắn ba mươi triệu" (Hưng Hà, Thái Bình, dựng): điện cô Quý. Tường vôi xanh rêu, mái ngói dột, khám màn vàng (Địa phủ). Không vẽ mặt Thánh: trong khám chỉ có áo, khăn, kiếm. */

/* ---------- người vẽ sẵn trong nền ---------- */
const HO: CharacterLook[] = [
  { hair: "short", hairColor: "#2A2428", shirt: "#4E6A86", pants: "#2F2A33", skin: "#CE9A70" }, { hair: "bun", hairColor: "#241E24", shirt: "#9A5A7A", pants: "#2F2A33" },
  { hair: "greyBun", hairColor: "#C9C6C2", shirt: "#6A5A4A", pants: "#2F2A33", wrinkles: true }, { hair: "short", hairColor: "#8A8684", shirt: "#7A8A6A", pants: "#3A3A40", skin: "#D8AA80", wrinkles: true },
  { hair: "bun", hairColor: "#1F1A24", shirt: "#C07A4A", pants: "#2F2A33", skin: "#E0B48E" }, { hair: "short", hairColor: "#1F1A24", shirt: "#8A8FA6", pants: "#2F2A33", build: "stout" },
  { hair: "long", hairColor: "#2A2024", shirt: "#5E8A86", pants: "#2F2A33" }, { hair: "greyBun", hairColor: "#ECE8E0", shirt: "#8A4A4A", pants: "#2F2A33", wrinkles: true },
];
export const LOOK: Record<string, CharacterLook> = {
  dang: { hair: "bun", hairColor: "#1F1A24", shirt: "#3E7A8A", robe: "#3E7A8A", pants: "#F0EADC", headwear: "khanVan", hatColor: "#2E5A6A", trim: "#D8B24A" },
  ngan: { hair: "long", hairColor: "#1F1A24", shirt: "#A9C6DE", pants: "#3B3540", tap: "hanGanAoKin" },
  nganCoc: { hair: "long", hairColor: "#1F1A24", shirt: "#F2B45E", pants: "#3E4A66" },
  quy: { hair: "bun", hairColor: "#3A3238", skin: "#EBC6A6", shirt: "#8C6488", pants: "#33303A", tap: "hanGanTai" },
  quyTre: { hair: "braid", hairColor: "#1F1A24", skin: "#EBC6A6", shirt: "#8FB08A", pants: "#33303A", tap: "hanGanTai", tie: "#C8584A" },
  quyChau: { hair: "bun", hairColor: "#3A3238", skin: "#EBC6A6", shirt: "#F0B92E", robe: "#F0B92E", pants: "#1E1A20", belt: "#B8281E", thread: "#B8281E", hauDong: true, tap: "hanGanSauLung hanGanKhanVanh hanGanTai", prop: "tap:hanGanCo", propL: "tap:hanGanKiem" },
  bong: { hair: "bun", hairColor: "#C9BFA8", shirt: "#C9BFA8", pants: "#C9BFA8", skin: "#C9BFA8" },
};
export const Nguoi: React.FC<{ look: CharacterLook; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; mo?: number; loc?: string }> = ({ look, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, mo = 1, loc }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={look} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg>
);
/** Ngân áo cộc tay, ngồi: cẳng tay trần vẽ đè đúng góc tay dáng "sit" (seed 0) */
export const NganCocTay: React.FC<{ x: number; y: number; size: number; e?: Expression }> = ({ x, y, size, e = "happy" }) => {
  const f = useCurrentFrame(), sw = Math.sin(f / 16) * 3, bob = Math.sin(f / 9) * 2.2;
  return (
    <svg x={x - size / 4} y={y - size} width={size / 2} height={size} viewBox="0 0 200 400" overflow="visible">
      <Character look={LOOK.nganCoc} expression={e} pose="sit" />
      <g transform={`translate(0 ${bob + 76})`}>
        {[[130, 14 + sw, 138], [50, -14 - sw, 62]].map(([rx, a, px]) => <g key={rx} transform={`rotate(${a} ${px} 146)`}><rect x={rx} y={182} width={20} height={58} rx={8} fill="#F3D7BE" stroke={LINE} strokeWidth={3} /><rect x={rx - 3} y={172} width={26} height={16} rx={4} fill="#F2B45E" stroke={LINE} strokeWidth={3} /><circle cx={rx + 10} cy={244} r={10} fill="#F3D7BE" stroke={LINE} strokeWidth={2.5} /></g>)}
      </g>
    </svg>
  );
};

/** hàng người hai họ ngồi hai bên chiếu. nhin: "" | len (ngẩng, ngạc nhiên) | ne (quay lưng, nhìn xuống) */
export const HaiHo: React.FC<{ nhin?: string; y?: number }> = ({ nhin = "", y = 1500 }) => (
  <g>
    {[[70, 0, 0], [210, -34, 1], [58, 150, 2], [1010, 0, 3], [872, -34, 4], [1024, 150, 5]].map(([x, dy, i]) => (
      <Nguoi key={i} look={{ ...HO[i], ...(nhin === "ne" ? { ngoeo: x < 540 ? -13 : 13 } : {}) }} x={x} y={y + dy} size={400 + (dy > 100 ? 60 : 0)} p="sit" seed={i + 3} e={nhin === "len" ? "surprised" : nhin === "ne" ? "sad" : i % 3 === 1 ? "happy" : "neutral"} back={nhin === "ne" && (i === 1 || i === 5)} />
    ))}
  </g>
);
/** đầu người xem nhìn từ sau, mép dưới khung */
const DauKhach: React.FC<{ y?: number }> = ({ y = 1890 }) => <g>{[40, 215, 860, 1030].map((x, i) => <g key={x} transform={`translate(${x} ${y + (i % 2) * 26})`}><path d="M-120 140 Q-110 10 0 4 Q110 10 120 140Z" fill={["#3A3240", "#4A3A34", "#2E3A40", "#40303A"][i]} stroke={LINE} strokeWidth={5} /><circle cy={-52} r={72} fill={["#1C171C", "#2A2226", "#151216", "#5A5452"][i]} stroke={LINE} strokeWidth={5} />{i % 2 === 0 && <circle cy={-120} r={26} fill="#1C171C" stroke={LINE} strokeWidth={5} />}</g>)}</g>;

const Nen: React.FC<{ x: number; y: number; i?: number; h?: number }> = ({ x, y, i = 0, h = 70 }) => {
  const f = useCurrentFrame() + i * 11;
  return <g transform={`translate(${x} ${y})`}><rect x={-9} y={-h} width={18} height={h} fill="#D8402E" stroke={LINE} strokeWidth={3} /><path d={`M0 ${-h - 40 + Math.sin(f / 4) * 3} Q14 ${-h - 14} 0 ${-h - 2} Q-14 ${-h - 14} 0 ${-h - 40}Z`} fill="#FFC04A" /><path d={`M0 ${-h - 24} Q6 ${-h - 10} 0 ${-h - 4} Q-6 ${-h - 10} 0 ${-h - 24}Z`} fill="#FFF3C0" /></g>;
};
export const Khoi: React.FC<{ x: number; y: number; h?: number; k?: number; n?: number; w?: number }> = ({ x, y, h = 700, k = 0.4, n = 3, w = 30 }) => {
  const f = useCurrentFrame();
  return <g fill="none" stroke="#F4EEDC" strokeLinecap="round">{Array.from({ length: n }).map((_, i) => { const s = Math.sin(f / 26 + i * 2), c = Math.cos(f / 31 + i); return <path key={i} d={`M${x + (i - n / 2) * 12} ${y} C${x + s * 46} ${y - h * 0.3} ${x - 60 * c + i * 14} ${y - h * 0.55} ${x + s * 90 + (i - 1) * 40} ${y - h}`} strokeWidth={w * (0.5 + i * 0.28)} opacity={k * (0.6 - i * 0.13)} />; })}</g>;
};
export const Oi: React.FC<{ k?: number }> = ({ k = 0.5 }) => { const id = useUid(); return <g><defs><radialGradient id={id} cx="50%" cy="46%" r="72%"><stop offset="45%" stopColor="#0A0508" stopOpacity={0} /><stop offset="100%" stopColor="#0A0508" stopOpacity={k} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></g>; };

/** khám màn vàng: áo ngự và khăn đặt trên ngai, kiếm thờ trước ngai, không có mặt tượng */
const Kham: React.FC<{ dem: boolean }> = ({ dem }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={270} y={300} width={540} height={640} fill="#7A2A1C" stroke={LINE} strokeWidth={6} /><rect x={304} y={352} width={472} height={588} fill={dem ? "#3A1810" : "#4A2216"} stroke={LINE} strokeWidth={5} />
      <path d="M232 318 Q540 214 848 318 L820 262 Q700 176 540 166 Q380 176 260 262Z" fill="#C98E24" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><path d="M280 280 Q540 200 800 280" stroke="#FFE08A" strokeWidth={7} fill="none" strokeDasharray="22 12" />
      <rect x={392} y={226} width={296} height={72} rx={6} fill="#8E1E16" stroke="#F0C04A" strokeWidth={5} /><text x={540} y={274} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill="#FFE08A" textLength={250}>CHẦU BÁT NÀN</text>
      {/* ngai, áo vàng, khăn */}
      <path d="M420 900 V560 Q420 470 540 452 Q660 470 660 560 V900Z" fill="#9A3A22" stroke={LINE} strokeWidth={5} /><path d="M446 880 V580 Q452 506 540 490 Q628 506 634 580 V880Z" fill="#5E2014" />
      <path d="M470 900 L482 650 Q496 610 540 606 Q584 610 598 650 L610 900Z" fill="#F0B92E" stroke={LINE} strokeWidth={5} /><path d="M482 660 L430 800 L472 816 L500 730 M598 660 L650 800 L608 816 L580 730" fill="#F0B92E" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
      <path d="M516 610 L540 662 L564 610" fill="none" stroke="#B8281E" strokeWidth={9} /><rect x={478} y={752} width={124} height={20} fill="#B8281E" stroke={LINE} strokeWidth={3} /><path d="M500 850 q14 -20 28 0 q12 20 26 0 q14 -20 28 0" stroke="#B87A12" strokeWidth={5} fill="none" />
      <path d="M488 604 Q484 540 540 536 Q596 540 592 604 Q540 580 488 604Z" fill="#F7CE58" stroke={LINE} strokeWidth={5} /><circle cx={540} cy={562} r={9} fill="#B8281E" stroke={LINE} strokeWidth={3} />
      {/* màn vàng vén hai bên */}
      {[-1, 1].map((k) => <g key={k} transform={`translate(540 0) scale(${k} 1)`}><path d={`M20 356 L236 356 L236 930 L${190 + Math.sin(f / 30) * 3} 930 Q214 760 176 690 Q190 520 20 356Z`} fill="#D9A02A" stroke={LINE} strokeWidth={5} /><path d="M80 366 Q196 500 192 690 M140 362 Q214 500 210 700 M190 360 Q226 520 224 900" stroke="#A8741A" strokeWidth={5} fill="none" /><rect x={166} y={676} width={62} height={22} rx={8} fill="#B8281E" stroke={LINE} strokeWidth={4} /></g>)}
      <path d="M304 352 H776 V384 Q752 412 728 384 Q704 412 680 384 Q656 412 632 384 Q608 412 584 384 Q560 412 540 384 Q516 412 492 384 Q468 412 444 384 Q420 412 396 384 Q372 412 348 384 Q326 412 304 384Z" fill="#B8281E" stroke={LINE} strokeWidth={4} />
      {/* hương án */}
      <path d="M200 924 H880 L904 1240 H176Z" fill="#8E2E1C" stroke={LINE} strokeWidth={6} /><rect x={184} y={906} width={712} height={34} rx={6} fill="#B0442A" stroke={LINE} strokeWidth={5} />
      <path d="M250 940 H830 L812 1150 Q540 1196 268 1150Z" fill="#E9B43A" stroke={LINE} strokeWidth={5} /><path d="M268 1128 Q540 1172 812 1128" stroke="#B8281E" strokeWidth={9} fill="none" /><g transform="translate(540 1046)"><circle r={48} fill="#B8281E" stroke={LINE} strokeWidth={4} /><path d="M0 -34 L9 -9 L34 0 L9 9 L0 34 L-9 9 L-34 0 L-9 -9Z" fill="#FFE08A" /></g>{[-1, 1].map((k) => <path key={k} d={`M${540 + k * 110} 1046 q${k * 30} -40 ${k * 62} -6 q${k * 24} 30 ${k * -4} 44 q${k * 40} 6 ${k * 62} -30`} stroke="#B87A12" strokeWidth={8} fill="none" strokeLinecap="round" />)}
      {/* bát hương, quả, hoa, kiếm thờ */}
      <path d="M486 906 Q480 838 500 832 H580 Q600 838 594 906Z" fill="#E8EEF0" stroke={LINE} strokeWidth={5} /><path d="M498 868 q14 -14 28 0 t28 0 t28 0" stroke="#3E6E9A" strokeWidth={5} fill="none" />{[-24, -8, 8, 24].map((d) => <path key={d} d={`M${540 + d} 834 L${540 + d * 1.5} 752`} stroke="#A8482E" strokeWidth={5} />)}
      {[[300, "#E08A2E"], [340, "#E9C63A"], [320, "#D8503A"]].map(([x, c], i) => <circle key={i} cx={x as number} cy={i === 2 ? 852 : 882} r={24} fill={c as string} stroke={LINE} strokeWidth={4} />)}
      <g transform="translate(760 906)"><path d="M-22 0 L-28 -66 H28 L22 0Z" fill="#3E7A8A" stroke={LINE} strokeWidth={4} />{[-40, -14, 14, 40].map((d, i) => <g key={d}><path d={`M0 -60 L${d} ${-130 - (i % 2) * 24}`} stroke="#4E8A3E" strokeWidth={5} /><circle cx={d} cy={-136 - (i % 2) * 24} r={19} fill="#F6D24A" stroke={LINE} strokeWidth={4} /></g>)}</g>
      <Nen x={240} y={906} i={1} /><Nen x={846} y={906} i={2} /><Nen x={420} y={906} i={3} h={50} /><Nen x={664} y={906} i={4} h={50} />
      {dem && <><Quang x={240} y={810} r={230} /><Quang x={846} y={810} r={230} /><Quang x={540} y={760} r={420} k={0.55} /></>}
    </g>
  );
};

/** GIAN ĐIỆN nhìn vào khám */
export const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const dem = has("dem"), toi = has("toi");
  const wid = useUid();
  const giot = (f % 34) / 34;
  const goc = has("goc1") ? "translate(-6 -640) scale(1.7)" : has("goc2") ? "translate(-752 -640) scale(1.7)" : undefined; // máy đứng gần, lệch trái / lệch phải
  return (
    <g transform={goc}>
      <defs><linearGradient id={wid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dem ? "#3C4438" : "#8FA891"} /><stop offset="100%" stopColor={dem ? "#6A6A4A" : "#B9C8AE"} /></linearGradient></defs>
      <rect width={W} height={1260} fill={`url(#${wid})`} />
      {/* vết loang dột trên tường vôi */}
      {[[60, 210, 150], [900, 180, 190], [980, 760, 90]].map(([x, y, r], i) => <path key={i} d={`M${x} ${y - r} q${r} ${r * 0.2} ${r * 0.7} ${r} q${-r * 0.1} ${r * 0.9} ${-r * 0.6} ${r * 1.3} q${-r * 0.6} ${-r * 0.4} ${-r * 0.7} ${-r * 1.2}Z`} fill={dem ? "#2E3428" : "#7A9280"} opacity={0.5} />)}
      {/* mái ngói, xà gỗ */}
      <path d="M0 0 H1080 V120 L540 40 L0 120Z" fill="#4A2A1C" /><path d="M0 128 L540 44 L1080 128 V160 L540 76 L0 160Z" fill="#6E4226" stroke={LINE} strokeWidth={5} />{[90, 250, 830, 990].map((x) => <path key={x} d={`M${x} 0 V${130 - Math.abs(540 - x) * -0.02}`} stroke="#2E1A12" strokeWidth={10} />)}
      {has("dot") && <g><path d="M886 60 l40 -26 l34 30 l-14 34 l-46 -4Z" fill={dem ? "#1A2438" : "#CFE4EC"} stroke={LINE} strokeWidth={5} /><path d={`M922 ${110 + giot * giot * 1370} q-10 22 0 28 q10 -6 0 -28Z`} fill="#A8D4EA" stroke={LINE} strokeWidth={2} /></g>}
      {/* cột */}
      {[150, 930].map((x) => <g key={x}><rect x={x - 26} y={120} width={52} height={1140} fill="#7A4A2A" stroke={LINE} strokeWidth={5} /><path d={`M${x - 10} 140 V1240 M${x + 8} 180 V1200`} stroke="#5A3218" strokeWidth={4} /><rect x={x - 36} y={1216} width={72} height={44} fill="#8A8A80" stroke={LINE} strokeWidth={5} /></g>)}
      {/* cửa sổ trái, giá áo hầu phải */}
      <g><rect x={6} y={480} width={104} height={300} fill={dem ? "#16203A" : "#BEE0EA"} stroke={LINE} strokeWidth={6} />{!dem && <path d="M6 700 Q50 640 110 690 V780 H6Z" fill="#7FAE62" />}{[32, 58, 84].map((x) => <path key={x} d={`M${x} 480 V780`} stroke="#5A3A22" strokeWidth={8} />)}</g>
      <g><path d="M968 560 H1080" stroke="#5A3218" strokeWidth={12} />{[["#C8382A", 992], ["#3E7A8A", 1040], ["#F0B92E", 1078]].map(([c, x]) => <g key={x as number}><path d={`M${(x as number) - 22} 572 Q${x} 552 ${(x as number) + 22} 572 L${(x as number) + 30} ${900 + ((x as number) % 3) * 16} H${(x as number) - 30}Z`} fill={c as string} stroke={LINE} strokeWidth={4} /><path d={`M${x} 566 V880`} stroke="#FFE08A" strokeWidth={4} strokeDasharray="10 8" /></g>)}</g>
      <Kham dem={dem} />
      {/* nền gạch, chiếu */}
      <rect y={1240} width={W} height={680} fill={dem ? "#5E2F22" : "#A85F46"} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M0 ${1262 + i * i * 14 + i * 22} H1080`} stroke={LINE} strokeWidth={3} opacity={0.35} />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 110} 1240 L${540 + (i - 5) * 210} 1920`} stroke={LINE} strokeWidth={3} opacity={0.3} />)}
      <path d="M236 1284 H844 L1010 1920 H70Z" fill={dem ? "#B88A48" : "#DDBE7A"} stroke={LINE} strokeWidth={5} /><path d="M258 1302 H822 L972 1896 H108Z" fill="none" stroke="#B8382A" strokeWidth={12} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${300 + i * 60} 1306 L${200 + i * 85} 1900`} stroke={dem ? "#9A7034" : "#C0A05C"} strokeWidth={3} />)}
      {has("dot") && <g transform="translate(922 1500)"><ellipse cy={36} rx={92} ry={20} fill="#000" opacity={0.25} /><path d="M-86 -20 H86 L66 40 H-66Z" fill="#D85A48" stroke={LINE} strokeWidth={5} /><ellipse cy={-20} rx={86} ry={20} fill="#8FC4DC" stroke={LINE} strokeWidth={5} /><ellipse cy={-20} rx={16 + giot * 60} ry={(16 + giot * 60) * 0.22} fill="none" stroke="#FFF" strokeWidth={4} opacity={1 - giot} /></g>}
      {/* bóng cô Quý cầm kiếm đổ trên tường: cao dần */}
      {has("bong") && (() => { const t = interpolate(f, [10, 110], [0.72, 1], clamp); return <g transform={`translate(540 1270) scale(${t})`} fill="#120608" opacity={0.6}><path d="M-250 0 Q-240 -420 -150 -640 Q-110 -720 -60 -740 H60 Q110 -720 150 -640 Q240 -420 250 0Z" /><ellipse cy={-850} rx={112} ry={122} /><path d="M-124 -880 Q-110 -1010 0 -1010 Q110 -1010 124 -880Z" /><path d="M-150 -620 L-300 -800 L-270 -834 L-110 -690Z M-306 -780 L-326 -1210 L-306 -1250 L-286 -1210 L-270 -790Z M-360 -800 H-216 V-776 H-360Z" /><path d="M150 -620 L300 -780 L270 -820 L110 -690Z M284 -640 L290 -1240 H304 L308 -640Z M302 -1220 L470 -1180 L416 -1120 L466 -1060 L302 -1040Z" /></g>; })()}
      {has("muoiMot") && <g>{Array.from({ length: 11 }).map((_, i) => { const h = i < 5 ? 0 : 1, x = h ? 90 + (i - 5) * 180 : 180 + i * 180, y = h ? 1800 : 1530; const o = interpolate(f, [i * 7, i * 7 + 18], [0, 0.82], clamp); return <Nguoi key={i} look={{ ...LOOK.bong, hair: (["bun", "long", "braid"] as const)[i % 3], shirt: ["#B8C0C4", "#C4B8B0", "#AEBCB0"][i % 3] }} x={x} y={y} size={h ? 480 : 420} p="kneel" back seed={i} mo={o} />; })}</g>}
      {has("hau") && <g>{[[330, 0], [750, 1]].map(([x, i]) => <Nguoi key={i} look={LOOK.dang} x={x} y={1400} size={390} p="sit" seed={i + 11} e={has("len") ? "surprised" : "neutral"} />)}<HaiHo nhin={has("len") ? "len" : has("ne") ? "ne" : ""} y={1560} /></g>}
      {has("khach") && <DauKhach />}
      {(has("khoi") || has("hau")) && <g><Khoi x={540} y={760} h={800} k={has("khoi") ? 0.55 : 0.3} n={has("khoi") ? 5 : 3} w={has("khoi") ? 46 : 26} /></g>}
      {has("khoi") && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 330 + f * 1.6) % 1500) - 200} cy={620 + i * 210} rx={360} ry={70} fill="#F4E6C4" opacity={0.13} style={{ filter: "blur(26px)" }} />)}
      {toi && <rect width={W} height={H} fill="#0C0610" opacity={0.45} />}
      {dem && <Oi k={0.6} />}
    </g>
  );
};

/** PHÍA CỬA ĐIỆN nhìn từ trong ra */
export const Cua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), f = useCurrentFrame(), id = useUid();
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dem ? "#0E1630" : "#8FD0EC"} /><stop offset="100%" stopColor={dem ? "#2C3A5A" : "#FFF3CE"} /></linearGradient></defs>
      <rect width={W} height={1330} fill={dem ? "#5A5E44" : "#A9BDA2"} /><path d="M0 0 H1080 V110 H0Z" fill="#4A2A1C" stroke={LINE} strokeWidth={5} />{[120, 400, 680, 960].map((x) => <rect key={x} x={x - 16} y={0} width={32} height={150} fill="#6E4226" stroke={LINE} strokeWidth={4} />)}
      {/* ngoài sân */}
      <rect x={250} y={330} width={580} height={1000} fill={`url(#${id})`} />
      {dem ? <g><circle cx={690} cy={480} r={46} fill="#F6EFCB" />{[[330, 420], [420, 520], [560, 430], [770, 600]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#FFF" opacity={0.5 + 0.4 * Math.sin(f / 12 + i * 2)} />)}</g> : <circle cx={670} cy={470} r={64} fill="#FFF6C8" />}
      <path d="M250 960 Q340 880 440 930 Q560 860 680 930 Q770 890 830 940 V1100 H250Z" fill={dem ? "#16223A" : "#7FB062"} /><path d="M250 1080 H830 V1330 H250Z" fill={dem ? "#3A3440" : "#D8A482"} /><g><rect x={270} y={980} width={40} height={190} fill={dem ? "#4A4450" : "#C8B498"} stroke={LINE} strokeWidth={4} /><rect x={770} y={980} width={40} height={190} fill={dem ? "#4A4450" : "#C8B498"} stroke={LINE} strokeWidth={4} /></g>
      {/* khung, cánh cửa gỗ */}
      <path d="M222 1330 V300 H858 V1330 H820 V338 H260 V1330Z" fill="#7A4A2A" stroke={LINE} strokeWidth={6} />
      {[-1, 1].map((k) => <g key={k} transform={`translate(540 0) scale(${k} 1)`}><path d="M318 300 L498 340 V1390 L318 1330Z" fill="#8E5A34" stroke={LINE} strokeWidth={6} /><path d="M346 380 L470 404 V780 L346 760Z M346 830 L470 856 V1290 L346 1250Z" fill="none" stroke="#5E3818" strokeWidth={7} /><circle cx={334} cy={840} r={13} fill="#C8A040" stroke={LINE} strokeWidth={4} /></g>)}
      {!has("bia") && <g><rect x={300} y={196} width={480} height={84} rx={8} fill="#8E1E16" stroke="#E9B43A" strokeWidth={6} /><text x={540} y={254} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={37} fill="#FFE08A" textLength={420}>TÂM SÁNG NHƯ ĐÈN</text></g>}
      <rect y={1330} width={W} height={590} fill={dem ? "#5E2F22" : "#A85F46"} />{[1380, 1450, 1545, 1670, 1820].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.35} />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 116} 1330 L${540 + (i - 5) * 210} 1920`} stroke={LINE} strokeWidth={3} opacity={0.3} />)}
      <rect x={236} y={1318} width={608} height={34} fill="#6E4226" stroke={LINE} strokeWidth={5} />
      {!dem && <path d="M262 1352 L820 1352 L960 1700 L330 1700Z" fill="#FFF0B8" opacity={0.3} />}
      {/* dép khách để ở bậu cửa */}
      {(has("dep") ? [[150, 1450], [210, 1440], [880, 1450], [946, 1460], [90, 1480]] : [[900, 1450]]).map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 14 - 20})`}><ellipse rx={15} ry={30} fill={["#3E6E9A", "#C8584A", "#6A5A4A", "#4E8A6A", "#8A5A8A"][i]} stroke={LINE} strokeWidth={3} /><ellipse cx={36} rx={15} ry={30} fill={["#3E6E9A", "#C8584A", "#6A5A4A", "#4E8A6A", "#8A5A8A"][i]} stroke={LINE} strokeWidth={3} /></g>)}
      {dem && <><Nen x={120} y={1330} h={90} /><Nen x={960} y={1330} h={90} i={3} /><Quang x={120} y={1200} r={300} /><Quang x={960} y={1200} r={300} /></>}
      {has("hau") && <HaiHo y={1700} nhin={has("len") ? "len" : ""} />}
      {has("khach") && <DauKhach />}
      {has("bia") && <><Nguoi look={LOOK.ngan} x={250} y={1400} size={800} e="cry" /><Nguoi look={LOOK.quyChau} x={540} y={1690} size={1120} e="determined" p="spread" /></>}
      {dem && <Oi k={0.5} />}
    </g>
  );
};

/** NGOÀI ĐIỆN: nhà ngói cũ, sân gạch, gian bên phải */
export const Ngoai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), rang = has("rang"), id = useUid(), f = useCurrentFrame();
  const sky = dem ? ["#0C1428", "#26345A"] : rang ? ["#3E4A78", "#F2A87A"] : ["#7EC4E6", "#F4F0D0"];
  const den = dem || rang;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sky[0]} /><stop offset="100%" stopColor={sky[1]} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
      {dem && Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={r01(i) * 1080} cy={r01(i, 2) * 560} r={2 + r01(i, 3) * 3} fill="#FFF" opacity={0.35 + 0.4 * Math.sin(f / 14 + i)} />)}
      {rang && <circle cx={840} cy={660} r={90} fill="#FFE0A0" opacity={0.9} />}
      <g transform={rang ? "translate(0 170)" : undefined}><path d="M0 900 Q90 720 200 800 Q300 660 420 790 Q560 690 700 800 Q840 680 1080 820 V1200 H0Z" fill={dem ? "#131C30" : rang ? "#4A4A5E" : "#6FA25A"} />
      {/* nhà điện */}
      <rect x={90} y={820} width={640} height={520} fill={den ? "#7E7A58" : "#C6CDAE"} stroke={LINE} strokeWidth={6} /><path d="M40 840 L140 560 H690 L790 840Z" fill={den ? "#5E3026" : "#A8543A"} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />{[610, 660, 710, 760, 806].map((y, j) => <path key={y} d={`M${122 - j * 17} ${y} H${706 + j * 18}`} stroke={LINE} strokeWidth={4} opacity={0.4} />)}
      <path d="M470 640 L610 636 L640 740 L486 748Z" fill="#4E86B0" stroke={LINE} strokeWidth={4} /><circle cx={490} cy={650} r={9} fill="#8A8A80" stroke={LINE} strokeWidth={3} /><circle cx={620} cy={728} r={9} fill="#8A8A80" stroke={LINE} strokeWidth={3} />
      <rect x={260} y={860} width={300} height={64} rx={6} fill="#8E1E16" stroke="#E9B43A" strokeWidth={5} /><text x={410} y={906} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#FFE08A" textLength={256}>ĐIỆN CHẦU BÁT</text>
      <rect x={310} y={950} width={200} height={390} fill={den ? "#FFC860" : "#5A3420"} stroke={LINE} strokeWidth={6} />{den && <g><path d="M352 1200 H468 L478 1340 H342Z" fill="#B8442A" /><rect x={372} y={1040} width={76} height={120} fill="#C98E24" stroke="#7A2A1C" strokeWidth={6} /><Nen x={350} y={1200} h={36} /><Nen x={470} y={1200} h={36} i={2} /></g>}
      {[-1, 1].map((k) => <path key={k} d={`M${410 + k * 100} 950 L${410 + k * 176} 974 V1366 L${410 + k * 100} 1340Z`} fill="#8E5A34" stroke={LINE} strokeWidth={5} />)}
      {/* gian bên */}
      <rect x={730} y={920} width={330} height={420} fill={den ? "#8A7A62" : "#DCCBA6"} stroke={LINE} strokeWidth={6} /><path d="M712 930 L760 780 H1040 L1090 930Z" fill={den ? "#4A3A3A" : "#8A6A5A"} stroke={LINE} strokeWidth={6} /><rect x={800} y={1010} width={190} height={150} fill={den ? "#FFD27A" : "#8FB6C4"} stroke={LINE} strokeWidth={6} /><path d="M895 1010 V1160 M800 1085 H990" stroke={LINE} strokeWidth={6} />{den && <path d="M806 1016 H880 Q850 1090 806 1154Z M984 1016 H910 Q940 1090 984 1154Z" fill="#E88A8A" opacity={0.8} />}
      {/* sân gạch */}
      <path d="M0 1340 H1080 V1920 H0Z" fill={dem ? "#4A3438" : rang ? "#9A6A5A" : "#C98662"} />{[1390, 1455, 1540, 1650, 1790].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.3} />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 120} 1340 L${540 + (i - 5) * 220} 1920`} stroke={LINE} strokeWidth={3} opacity={0.25} />)}
      {den && <><path d="M310 1340 H510 L640 1800 H180Z" fill="#FFC860" opacity={0.4} /><Quang x={410} y={1140} r={460} k={0.9} /><Quang x={895} y={1090} r={250} k={0.6} /></>}
      {/* chum nước, cây khế */}
      <g transform="translate(80 1400)"><path d="M-60 -110 Q-84 -20 -46 40 H46 Q84 -20 60 -110Z" fill="#8A5A3A" stroke={LINE} strokeWidth={5} /><ellipse cy={-110} rx={60} ry={16} fill="#4E7A8A" stroke={LINE} strokeWidth={5} /></g>
      <g><path d="M1000 1500 Q1010 1200 960 1000 Q940 820 1030 640" stroke={LINE} strokeWidth={50} fill="none" /><path d="M1000 1500 Q1010 1200 960 1000 Q940 820 1030 640" stroke={dem ? "#3A2A26" : "#7A5638"} strokeWidth={40} fill="none" />{Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={840 + r01(i, 5) * 260} cy={470 + r01(i, 6) * 280 + Math.sin(f / 22 + i) * 4} rx={84} ry={54} fill={dem ? (i % 2 ? "#1C3028" : "#24402E") : rang ? (i % 2 ? "#4E6A4A" : "#5E7A50") : i % 2 ? "#5E9A48" : "#78B258"} stroke={LINE} strokeWidth={3} />)}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${860 + i * 46} ${640 + (i % 2) * 50} l12 -20 l12 20 l-4 34 h-16Z`} fill="#F0D040" stroke={LINE} strokeWidth={3} />)}</g>
      </g>
      {dem && <Oi k={0.55} />}
    </g>
  );
};

/** GÓC BÀN NƯỚC trong điện (nhìn vào vách bên): rèm hoa sang gian bên, quạt cây, lịch, kệ oản, vết dột */
export const Vach: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), t = (f % 34) / 34;
  return (
    <g>
      <rect width={W} height={1300} fill="#B4C6AC" /><path d="M0 0 H1080 V96 H0Z" fill="#4A2A1C" stroke={LINE} strokeWidth={5} />{[110, 370, 630, 890].map((x) => <rect key={x} x={x - 16} width={32} height={138} fill="#6E4226" stroke={LINE} strokeWidth={4} />)}
      <path d="M470 96 q70 160 30 330 q-30 130 20 250 q-90 -110 -84 -270 q-60 -160 34 -310Z M880 96 q110 40 100 200 q-20 90 30 190 q-120 -90 -130 -390Z" fill="#8FA78E" opacity={0.7} />
      {/* rèm hoa sang gian bên */}
      <rect x={60} y={330} width={330} height={970} fill="#5E3A28" stroke={LINE} strokeWidth={7} /><path d={`M80 352 H372 L${376 + Math.sin(f / 24) * 6} 1230 Q${300 + Math.sin(f / 20) * 8} 1252 226 1230 Q150 1252 ${76 + Math.sin(f / 22) * 6} 1230Z`} fill="#E8A9A0" stroke={LINE} strokeWidth={5} />{[140, 220, 300].map((x) => <path key={x} d={`M${x} 356 Q${x + 14 + Math.sin(f / 22) * 5} 800 ${x} 1234`} stroke="#C97E78" strokeWidth={6} fill="none" />)}{Array.from({ length: 15 }).map((_, i) => <circle key={i} cx={112 + (i % 3) * 104 + (Math.floor(i / 3) % 2) * 26} cy={440 + Math.floor(i / 3) * 160} r={16} fill={i % 2 ? "#FFF3E4" : "#C8485A"} />)}
      {/* kệ oản, lịch */}
      <path d="M560 560 H1010 V586 H560Z" fill="#8E5A34" stroke={LINE} strokeWidth={5} />{[610, 720, 830, 940].map((x, i) => <g key={x}><path d={`M${x - 38} 560 L${x} ${430 - (i % 2) * 24} L${x + 38} 560Z`} fill={["#D8402E", "#F0B92E", "#3E8A6A", "#F0B92E"][i]} stroke={LINE} strokeWidth={5} /><path d={`M${x - 26} 520 H${x + 26} M${x - 15} 482 H${x + 15}`} stroke="#FFF3C0" strokeWidth={5} /></g>)}
      <g><rect x={690} y={660} width={200} height={250} fill="#FFFDF2" stroke={LINE} strokeWidth={5} /><rect x={690} y={660} width={200} height={62} fill="#C8382A" stroke={LINE} strokeWidth={5} /><text x={790} y={706} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill="#FFF">THÁNG 6</text><text x={790} y={852} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={110} fill="#2B2233">18</text></g>
      <rect y={1300} width={W} height={620} fill="#A85F46" />{[1330, 1400, 1500, 1630, 1790].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.35} />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 116} 1300 L${540 + (i - 5) * 210} 1920`} stroke={LINE} strokeWidth={3} opacity={0.3} />)}<path d="M150 1420 H950 L1080 1920 H0Z" fill="#DDBE7A" stroke={LINE} strokeWidth={5} /><path d="M172 1438 H930 L1050 1900 H40Z" fill="none" stroke="#B8382A" strokeWidth={11} />
      {/* quạt cây */}
      <g transform="translate(480 1000)"><path d="M0 60 V330" stroke={LINE} strokeWidth={18} /><path d="M-70 334 H70" stroke={LINE} strokeWidth={26} strokeLinecap="round" /><circle r={108} fill="#DCEBEA" stroke={LINE} strokeWidth={7} /><g transform={`rotate(${(f * 37) % 360})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 0 Q50 -26 44 -88 Q-6 -92 0 0Z" fill="#6AA8B8" transform={`rotate(${a})`} />)}</g>{[34, 62, 88].map((r) => <circle key={r} r={r} fill="none" stroke="#8A9A9C" strokeWidth={4} />)}<circle r={18} fill="#3E6E7A" stroke={LINE} strokeWidth={5} /></g>
      {/* bàn nước */}
      <g transform="translate(870 1290)"><path d="M-150 -90 H150 V-60 H-150Z M-120 -60 V60 M120 -60 V60" fill="#8E5A34" stroke={LINE} strokeWidth={12} /><path d="M-60 -92 Q-70 -160 -10 -164 Q50 -160 40 -92Z M40 -140 L78 -156 M-62 -140 q-34 6 -10 40" fill="#A8482E" stroke={LINE} strokeWidth={6} /><path d="M84 -92 L78 -124 H122 L116 -92Z" fill="#FFF" stroke={LINE} strokeWidth={5} /></g>
      {has("dot") && <g><path d={`M610 ${100 + t * t * 1380} q-10 24 0 32 q12 -8 0 -32Z`} fill="#A8D4EA" stroke={LINE} strokeWidth={3} /><path d="M520 1500 H700 L676 1570 H544Z" fill="#D85A48" stroke={LINE} strokeWidth={5} /><ellipse cx={610} cy={1500} rx={90} ry={20} fill="#8FC4DC" stroke={LINE} strokeWidth={5} /><ellipse cx={610} cy={1500} rx={16 + t * 60} ry={4 + t * 13} fill="none" stroke="#FFF" strokeWidth={4} opacity={1 - t} /></g>}
      <Oi k={0.2} />
    </g>
  );
};

/** GÓC CUNG VĂN cạnh chiếu hầu: tường bên, trống, phách, cửa sổ, mép khám */
export const Goc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={1280} fill={dem ? "#5E5E42" : "#A3B89E"} /><path d="M0 0 H1080 V90 H0Z" fill="#4A2A1C" stroke={LINE} strokeWidth={5} /><path d="M160 90 Q240 300 190 560 Q150 700 200 860 Q120 700 110 400Z" fill={dem ? "#454830" : "#8AA088"} opacity={0.6} />
      {/* mép khám màn vàng bên trái */}
      <path d="M0 200 H150 L120 1280 H0Z" fill="#8E2E1C" stroke={LINE} strokeWidth={6} /><path d="M0 250 H116 Q150 500 96 700 Q130 900 104 1100 H0Z" fill="#D9A02A" stroke={LINE} strokeWidth={5} /><path d="M40 260 Q90 500 44 700 M84 260 Q120 500 76 700" stroke="#A8741A" strokeWidth={6} fill="none" /><rect x={0} y={690} width={118} height={26} rx={8} fill="#B8281E" stroke={LINE} strokeWidth={4} />
      {/* cửa sổ chấn song */}
      <rect x={400} y={260} width={380} height={420} fill={dem ? "#121C34" : "#C4E4EC"} stroke={LINE} strokeWidth={8} />{dem ? <circle cx={690} cy={350} r={36} fill="#F6EFCB" /> : <path d="M400 560 Q500 470 600 540 Q700 470 780 540 V680 H400Z" fill="#7FB062" />}{[460, 525, 590, 655, 720].map((x) => <rect key={x} x={x - 7} y={260} width={14} height={420} fill="#6E4226" stroke={LINE} strokeWidth={3} />)}
      {/* ảnh đàn cũ, phướn */}
      <g transform={`rotate(${Math.sin(f / 30) * 1.4} 920 200)`}><rect x={874} y={190} width={92} height={480} fill="#E9B43A" stroke={LINE} strokeWidth={5} />{[260, 360, 460, 560].map((y) => <path key={y} d={`M920 ${y - 34} l26 34 l-26 34 l-26 -34Z`} fill="#B8281E" />)}<path d="M874 670 l46 50 l46 -50" fill="#E9B43A" stroke={LINE} strokeWidth={5} /></g>
      <rect y={1280} width={W} height={640} fill={dem ? "#5E2F22" : "#A85F46"} /><path d="M0 1330 H1080 V1920 H0Z" fill={dem ? "#B88A48" : "#DDBE7A"} /><path d="M0 1330 H1080 M0 1352 H1080" stroke="#B8382A" strokeWidth={11} />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 84} 1364 L${i * 96 - 80} 1920`} stroke={dem ? "#9A7034" : "#C0A05C"} strokeWidth={3} />)}
      {/* trống cái, thanh la */}
      <g transform="translate(934 1330)"><path d="M-96 -190 Q-124 -90 -96 10 H96 Q124 -90 96 -190Z" fill="#B0382A" stroke={LINE} strokeWidth={6} /><ellipse cy={-190} rx={96} ry={30} fill="#EAD8B0" stroke={LINE} strokeWidth={6} /><path d="M-104 -150 H104 M-104 -30 H104" stroke="#E9B43A" strokeWidth={8} strokeDasharray="4 16" strokeLinecap="round" /><path d="M-30 -206 L70 -250" stroke="#C99A5B" strokeWidth={11} strokeLinecap="round" /></g>
      {dem && <><Nen x={190} y={1290} h={90} /><Quang x={190} y={1160} r={360} /><Quang x={560} y={980} r={460} k={0.45} /><Oi k={0.55} /></>}
      {has("khoi") && <Khoi x={150} y={1200} h={1000} k={0.5} n={4} w={50} />}
    </g>
  );
};

/** đoạn văn không ai hát: khói hương tạo hình người con gái đứng thẳng, gươm chĩa quanh không cúi. Không có mặt. */
export const VanKhoi: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame(), id = useUid(), k = interpolate(f, [0, 40], [0, 1], clamp);
  return (
    <g>
      <defs><radialGradient id={id} cx="50%" cy="52%" r="70%"><stop offset="0%" stopColor="#8A5A20" /><stop offset="55%" stopColor="#3E2214" /><stop offset="100%" stopColor="#140A0A" /></radialGradient><filter id={`${id}m`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={3} /></filter></defs>
      <rect width={W} height={H} fill={`url(#${id})`} /><Quang x={540} y={900} r={640} k={0.7} />
      <Khoi x={540} y={1640} h={1500} k={0.4} n={6} w={70} />
      <g filter={`url(#${id}m)`} opacity={k * 0.92} fill="#F6E8C4" transform={`translate(${Math.sin(f / 30) * 6} 0)`}>
        <path d="M400 1520 Q440 1200 470 960 Q476 880 540 872 Q604 880 610 960 Q640 1200 680 1520 Q600 1580 540 1560 Q470 1590 400 1520Z" /><ellipse cx={540} cy={790} rx={62} ry={74} /><path d="M472 790 Q462 684 540 680 Q618 684 608 790 Q640 920 634 1090 Q604 1100 596 1040 Q604 900 588 800 Q540 730 492 800 Q476 900 484 1040 Q476 1100 446 1090 Q440 920 472 790Z" fill="#C9A668" />
        <path d="M480 930 Q420 1040 452 1160 L486 1150 Q470 1050 510 970Z M600 930 Q660 1040 628 1160 L594 1150 Q610 1050 570 970Z" fill="#E9D4A0" />
      </g>
      {/* gươm giặc chĩa vào, dừng lại */}
      {[[-60, 700, 14], [-90, 1000, -2], [-60, 1300, -16], [1140, 700, 166], [1170, 1000, 182], [1140, 1300, 196]].map(([x, y, a], i) => <g key={i} opacity={k} transform={`translate(${x + (x < 0 ? 1 : -1) * (interpolate(f, [16, 60], [0, 150], clamp) + Math.sin(f / 3 + i) * 2)} ${y}) rotate(${a})`}><path d="M0 -16 H280 L330 0 L280 16 H0Z" fill="#2A1A1C" stroke="#C8553A" strokeWidth={5} /><rect x={-22} y={-40} width={22} height={80} fill="#5A2018" stroke="#C8553A" strokeWidth={5} /></g>)}
      <Oi k={0.6} />
    </g>
  );
};
export { Nen };
