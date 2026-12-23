import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AoLen, Bui, Chong, Chu, clamp, H, Hom, LaSo, LN, Loa, Lua, MayTroi, Ng, P, Quang, R, r01, Tan, useHas, useUid, W } from "./ToSoChung";

/* NGOÀI ĐIỆN: cổng điện, chợ có loa, đường đê, nhà bà Cần, lò hóa sớ, xóm nhà quê, xã, giàn khăn áo, sân phơi hòm. Bỉm Sơn: núi đá vôi thấp, đồi thông xa. */
const GO = "#8A5430", GO2 = "#643A20", HG = "#E8688E", HG2 = "#C23C66", VG = "#E3B04A";
type Gio = "ngay" | "chieu" | "dem";
const gioOf = (has: (k: string) => boolean): Gio => (has("dem") ? "dem" : has("chieu") ? "chieu" : "ngay");
const TROI: Record<Gio, string[]> = { ngay: ["#7CC4E8", "#DDF0EC"], chieu: ["#7A5A8E", "#F6B27A"], dem: ["#0C1230", "#33406A"] };
const Troi: React.FC<{ g: Gio; y: number; nui?: boolean }> = ({ g, y, nui = true }) => {
  const id = useUid(), f = useCurrentFrame(), c = g === "dem" ? ["#1C2748", "#141C38"] : g === "chieu" ? ["#8E6480", "#6A4A68"] : ["#A8CCC4", "#86B4A4"];
  return (
    <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={TROI[g][0]} /><stop offset="100%" stopColor={TROI[g][1]} /></linearGradient></defs><rect width={W} height={y + 20} fill={`url(#${id})`} /><rect y={y - 4} width={W} height={420} fill={c[1]} />
      {g === "dem" ? <g>{Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={r01(i, 1) * W} cy={r01(i, 2) * y * 0.7} r={2 + r01(i, 3) * 3} fill="#EAF0FF" opacity={0.5 + 0.5 * Math.sin(f / 13 + i)} />)}<circle cx={860} cy={250} r={58} fill="#FFF3C8" /></g> : <MayTroi y={g === "chieu" ? 360 : 240} c={g === "chieu" ? "#FFD8B8" : "#FFFFFF"} />}
      {g === "chieu" && <g><Quang x={260} y={y - 190} r={420} k={1.2} c="#FFC070" /><circle cx={260} cy={y - 190} r={70} fill="#FFE2A0" /></g>}
      {nui && <g><path d={`M-20 ${y} V${y - 150} Q40 ${y - 300} 120 ${y - 280} Q190 ${y - 270} 220 ${y - 130} Q300 ${y - 230} 380 ${y - 210} Q450 ${y - 190} 480 ${y - 90} Q600 ${y - 130} 660 ${y - 100} Q720 ${y - 330} 820 ${y - 320} Q920 ${y - 310} 950 ${y - 150} Q1020 ${y - 220} 1100 ${y - 200} V${y}Z`} fill={c[0]} /><path d={`M-20 ${y} V${y - 60} Q160 ${y - 140} 360 ${y - 60} T760 ${y - 70} T1100 ${y - 80} V${y}Z`} fill={c[1]} /></g>}
    </g>
  );
};
const San: React.FC<{ y: number; c: string }> = ({ y, c }) => <g><rect y={y} width={W} height={H - y + 20} fill={c} /><path d={`M0 ${y} H1080`} stroke={LN} strokeWidth={6} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 130} ${y} L${540 + (i - 5) * 340} ${H}`} stroke="#000" strokeOpacity={0.1} strokeWidth={5} />)}{[60, 150, 280, 460].map((k) => <path key={k} d={`M0 ${y + k} H1080`} stroke="#000" strokeOpacity={0.1} strokeWidth={5} />)}</g>;
const Cay: React.FC<{ x: number; y: number; s?: number; dem?: boolean }> = ({ x, y, s = 1, dem }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-26 0 Q-10 -200 -30 -360 H26 Q14 -200 32 0Z" f={dem ? "#2A2430" : "#7A5638"} /><g transform={`rotate(${Math.sin(f / 40) * 0.8})`}>{[[0, -470, 130], [-110, -400, 96], [112, -410, 100], [-50, -560, 92], [70, -550, 88]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={dem ? "#1E3036" : ["#5F9E50", "#6EAE5A", "#549048"][i % 3]} stroke={LN} strokeWidth={6} />)}{[[0, -470, 118], [-110, -400, 84], [112, -410, 88]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={dem ? "#1E3036" : "#6EAE5A"} />)}</g></g>; };
/** xe máy dựng */
const Xe: React.FC<{ x: number; y: number; s?: number; c: string; lat?: boolean }> = ({ x, y, s = 1, c, lat }) => <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`}>{[-90, 96].map((k) => <g key={k}><circle cx={k} cy={-40} r={42} fill="#2A2630" stroke={LN} strokeWidth={6} /><circle cx={k} cy={-40} r={19} fill="#A8B0B8" /></g>)}<P d="M-110 -96 Q-60 -130 -10 -120 L10 -70 H56 L84 -168 L104 -160 L80 -52 H-90Z" f={c} /><P d="M-118 -104 Q-60 -134 0 -124 L-6 -106 H-110Z" f="#2A2630" w={5} /><P d="M78 -168 L62 -196 M90 -166 L116 -190" w={9} /></g>;

/** CỔNG ĐIỆN bà Cúc: nhà cấp bốn quét vôi hồng, hiên gỗ, giàn hoa giấy (không mái cong) */
const Cong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), dem = g === "dem", dong = has("dong");
  const v = dem ? "#9A6474" : g === "chieu" ? "#E8A898" : "#F0C0B4";
  return (
    <g>
      <Troi g={g} y={1080} /><Cay x={990} y={1230} s={1.05} dem={dem} />
      <P d="M60 1240 V700 H860 V1240Z" f={v} w={8} /><path d="M60 1120 H860 V1240 H60Z" fill={dem ? "#6A4450" : "#C88A80"} stroke={LN} strokeWidth={6} />
      <P d="M0 730 L110 500 H810 L920 730Z" f={dem ? "#5A2E38" : "#B8543E"} w={8} />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${120 + i * 46} 510 L${20 + i * 59} 726`} stroke="#000" strokeOpacity={0.2} strokeWidth={6} />)}<P d="M90 500 H830" w={24} /><P d="M90 500 H830" s={dem ? "#7A4450" : "#D8785A"} w={12} /><P d="M0 730 H920 V758 H0Z" f={GO2} />
      <R x={300} y={850} w={320} h={390} f={dong ? "#74431F" : dem ? "#F6B45A" : "#5A2A24"} k={9} />
      {dong ? <g>{[300, 460].map((x) => <g key={x}><R x={x} y={850} w={160} h={390} f={GO} k={7} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x + 28 + i * 34} 870 V1220`} stroke={GO2} strokeWidth={7} />)}</g>)}<circle cx={446} cy={1050} r={12} fill={VG} stroke={LN} strokeWidth={4} /><circle cx={474} cy={1050} r={12} fill={VG} stroke={LN} strokeWidth={4} /><g transform="translate(460 960) rotate(-2)"><R x={-140} y={-50} w={280} h={100} f="#FFF8E8" k={6} /><Chu x={0} y={16} s={44} b={900} c="#B81E3E" a="middle" w={236}>KHÔNG NHẬN LỄ</Chu></g></g> : <g>{[210, 620].map((x) => <R key={x} x={x} y={850} w={90} h={390} f={GO} k={7} />)}<Quang x={460} y={1040} r={dem ? 520 : 220} k={dem ? 1.2 : 0.7} c="#FFC070" /><P d="M400 1236 V1100 Q460 1040 520 1100 V1236Z" f={HG2} w={5} /></g>}
      <R x={280} y={774} w={360} h={70} f="#8E1F2E" k={7} r={6} /><Chu x={460} y={826} s={46} b={900} c="#F6D060" a="middle" w={310}>ĐIỆN CHẦU CHÍN</Chu>
      {[90, 720].map((x) => <g key={x}><R x={x} y={890} w={100} h={150} f={dem ? "#F0A850" : "#9ACBD8"} k={7} />{[0, 1, 2].map((i) => <path key={i} d={`M${x + 26 + i * 25} 890 V1040`} stroke={GO2} strokeWidth={7} />)}</g>)}
      {/* giàn hoa giấy */}
      <g>{Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={-10 + r01(i, 1) * 250} cy={620 + r01(i, 2) * 200} r={20 + r01(i, 3) * 14} fill={i % 4 === 0 ? (dem ? "#2A4038" : "#5F9E50") : dem ? "#8E3A62" : ["#F06A98", "#E8508A", "#F88AB0"][i % 3]} stroke={LN} strokeWidth={3} />)}<P d="M30 1240 Q60 980 40 800" s={dem ? "#2A2430" : "#7A5638"} w={16} /></g>
      <San y={1240} c={dem ? "#3A3448" : g === "chieu" ? "#C88E74" : "#E0C49A"} />
      {/* giếng nhỏ trước sân */}
      <g transform="translate(860 1400)"><P d="M-110 0 V70 Q0 128 110 70 V0" f={dem ? "#5A5666" : "#C0B4A0"} w={8} /><ellipse rx={110} ry={42} fill={dem ? "#6A6678" : "#D8CCB8"} stroke={LN} strokeWidth={8} /><ellipse rx={80} ry={28} fill={dem ? "#24406A" : "#5AAAC4"} stroke={LN} strokeWidth={6} /></g>
      {has("hang") && <g><Xe x={150} y={1420} s={0.9} c="#D8402E" /><Xe x={330} y={1370} s={0.72} c="#3E78B8" lat />{[["k3", 470, 1290, 420], ["k2", 560, 1330, 450], ["k5", 640, 1380, 490], ["k7", 700, 1450, 540], ["k1", 740, 1540, 600], ["k6", 690, 1650, 660], ["k8", 560, 1760, 730]].map(([w, x, y, s], i) => <g key={w}><Ng who={w as string} x={x as number} y={y as number} size={s as number} back={i < 3} flip={i > 2} e={i % 2 ? "neutral" : "happy"} p="hold" seed={i * 3} /><g transform={`translate(${x} ${(y as number) - (s as number) * 0.42}) scale(${(s as number) / 1500})`}>{i > 2 && <LaSo x={0} y={0} r={-4} />}</g></g>)}</g>}
      {dem && <g><path d="M320 1240 H600 L760 1920 H160Z" fill="#FFC070" opacity={0.18} /></g>}
      {g === "ngay" && <Bui n={10} />}
    </g>
  );
};

/** ĐẦU CHỢ: cột điện treo loa bên phải x≈860; sạp rau, mái bạt. Người bán rau ngồi x≈0,34 y≈1640 */
const Cho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), f = useCurrentFrame(), ch = g === "chieu";
  return (
    <g transform={has("canLoa") ? "translate(-560 60) scale(1.4)" : undefined}>
      <Troi g={g} y={1000} />
      {/* dãy nhà phố xa */}
      {[[0, 640, 190, "#E8C48A"], [180, 570, 170, "#9CC4C0"], [340, 690, 200, "#E0A08C"], [530, 610, 160, "#C8B8D8"]].map(([x, y, w, c], i) => <g key={i}><R x={x as number} y={y as number} w={w as number} h={520} f={ch ? ["#C89470", "#8A7E94", "#B87268", "#9A7E9C"][i] : (c as string)} />{[0, 1].map((k) => <R key={k} x={(x as number) + 26 + k * 72} y={(y as number) + 50} w={48} h={76} f={ch ? "#FFD890" : "#6A8AA0"} k={5} />)}<P d={`M${(x as number) - 8} ${y} h${(w as number) + 16}`} w={16} /></g>)}
      {/* mái bạt sạp */}
      {[[20, 930, "#D8503E", "#F6EAD0"], [380, 900, "#3E8A9A", "#F6EAD0"]].map(([x, y, a, b], k) => <g key={k}><path d={`M${(x as number) + 20} ${y} V1240 M${(x as number) + 320} ${y} V1240`} stroke={GO2} strokeWidth={13} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${(x as number) + 20 + i * 44} ${(y as number) - 90} h44 l8 100 q-26 34 -52 0Z`} fill={(i % 2 ? b : a) as string} stroke={LN} strokeWidth={5} />)}<R x={(x as number) + 20} y={1130} w={310} h={110} f={GO} />{Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={(x as number) + 52 + i * 50} cy={1118} r={25} fill={(k ? ["#F2C03A", "#F08A2C"] : ["#D8402E", "#8CBC4A"])[i % 2]} stroke={LN} strokeWidth={5} />)}</g>)}
      <Ng who="k6" x={190} y={1330} size={440} e="happy" seed={3} /><Ng who="k2" x={520} y={1320} size={430} flip seed={6} />
      <San y={1240} c={ch ? "#B07E66" : "#D8C09A"} />
      {/* cột điện, dây, loa */}
      <path d="M-20 380 Q420 470 880 330 Q1000 320 1100 350 M-20 420 Q420 510 880 366" stroke={LN} strokeWidth={5} fill="none" /><P d="M846 1500 L862 230 H916 L932 1500Z" f={ch ? "#9A8A84" : "#C0BCB2"} w={8} /><P d="M790 330 H990 V354 H790Z" f={GO2} w={6} />
      <Loa x={872} y={520} s={1.06} r={6} lat keu={has("keu")} /><Loa x={906} y={640} s={0.7} r={8} keu={has("keu")} /><P d="M880 580 Q960 900 890 1300" w={6} />
      <P d="M810 1500 Q890 1470 970 1500 V1530 H810Z" f="#8A8278" />
      {has("mac") && <g><P d="M640 1540 L800 480 M730 1550 L880 500" s={LN} w={24} /><P d="M640 1540 L800 480 M730 1550 L880 500" s="#C8965A" w={14} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${654 + i * 17.6} ${1440 - i * 117} l88 8`} stroke={LN} strokeWidth={13} />)}<Ng who="tho" x={742} y={960} size={560} p="point" back seed={2} /></g>}
      {has("rau") && <g transform="translate(690 1690) scale(1.05)"><ellipse cy={6} rx={250} ry={40} fill="#000" opacity={0.2} /><P d="M-230 -70 H230 L190 10 H-190Z" f="#C8965A" w={8} /><P d="M-220 -40 H216 M-208 -14 H204" s="#8A5E30" w={6} />{Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${-184 + i * 46} -74) rotate(${-24 + i * 6})`}><P d="M0 10 Q-40 -40 -16 -96 Q0 -120 16 -96 Q40 -40 0 10Z" f={i % 2 ? "#5FA048" : "#7CBC5A"} w={5} /><path d="M0 0 V-86 M0 -30 l-14 -16 M0 -50 l14 -16" stroke="#D8F0B0" strokeWidth={4} /></g>)}</g>}
      {ch && <rect width={W} height={H} fill="#FF9A50" opacity={0.07 + 0.01 * Math.sin(f / 20)} />}
    </g>
  );
};

/** ĐƯỜNG ĐẤT ven đồng, hàng cột loa xa dần. Người đi x≈0,5 y≈1650 */
const Duong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), ch = g === "chieu", f = useCurrentFrame();
  return (
    <g>
      <Troi g={g} y={960} />
      <rect y={950} width={W} height={H} fill={ch ? "#7A8448" : "#8CBC58"} /><path d="M0 952 H1080" stroke={LN} strokeWidth={5} />{Array.from({ length: 60 }).map((_, i) => { const t = r01(i, 1), y = 980 + t * t * 900, x = r01(i, 2) * W; return <path key={i} d={`M${x} ${y} q${-6 + Math.sin(f / 16 + i) * 4} -${20 + t * 40} ${-10 - t * 10} -${30 + t * 50} M${x} ${y} q8 -${20 + t * 40} ${12 + t * 10} -${26 + t * 46}`} stroke={ch ? "#5A6634" : "#5F9438"} strokeWidth={4 + t * 5} fill="none" />; })}
      <path d="M470 952 H560 Q640 1240 1010 1940 H-40 Q360 1300 470 952Z" fill={ch ? "#C8946A" : "#E8CC98"} stroke={LN} strokeWidth={7} /><path d="M510 960 Q500 1300 330 1920 M530 960 Q590 1300 700 1920" stroke="#000" strokeOpacity={0.1} strokeWidth={14} fill="none" />
      {[[640, 1010, 0.34], [730, 1120, 0.56], [900, 1360, 0.96]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><P d="M-18 0 L-12 -860 H14 L22 0Z" f={ch ? "#7A5A50" : "#A8784E"} w={8} />{has("loa") && <Loa x={0} y={-760} s={0.9} r={8} lat keu={has("keu")} />}<path d="M0 -840 q-160 90 -300 60" stroke={LN} strokeWidth={5} fill="none" /></g>)}
      <g transform="translate(60 1010)"><P d="M0 0 V-120 L90 -190 L180 -120 V0Z" f={ch ? "#D89A78" : "#F0DCB0"} w={6} /><P d="M-20 -110 L90 -200 L200 -110" s="#B8543E" w={18} /><R x={70} y={-70} w={40} h={70} f={GO2} k={5} /></g><Cay x={70} y={1300} s={0.8} dem={false} />
      {ch && <rect width={W} height={H} fill="#FF8A50" opacity={0.1} />}
    </g>
  );
};

/** NHÀ BÀ CẦN: gian nhỏ, gương, giường chiếu, rương xanh. Người đứng trước gương x≈0,5 y≈1690 */
const NhaCan: React.FC = () => (
  <g>
    <rect width={W} height={1300} fill="#B8C4A8" /><rect y={960} width={W} height={340} fill="#98A88C" /><path d="M0 960 H1080" stroke={LN} strokeWidth={4} />{[[140, 420], [520, 300], [900, 520], [700, 860]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l30 40 l-14 34 l26 40`} stroke="#8A9A80" strokeWidth={5} fill="none" />)}
    <path d="M0 0 H1080 V120 H0Z" fill={GO2} stroke={LN} strokeWidth={7} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 96} 0 V120`} stroke="#3E2212" strokeWidth={8} />)}
    <R x={740} y={300} w={270} h={330} f="#F6C890" k={11} /><circle cx={880} cy={560} r={48} fill="#FFE8A8" /><P d="M875 300 V630 M740 460 H1010" s={GO} w={12} /><path d="M746 620 H1004 L700 1920 H180Z" fill="#FFD8A0" opacity={0.2} />
    <g transform="translate(330 560)"><R x={-150} y={-200} w={300} h={390} f={GO} k={9} r={12} /><rect x={-122} y={-172} width={244} height={334} fill="#D8E8EC" stroke={LN} strokeWidth={5} /><path d="M-96 100 L60 -150 M-50 130 L104 -110" stroke="#fff" strokeWidth={13} opacity={0.7} /><P d="M-60 -200 Q0 -250 60 -200" w={6} /></g>
    <g transform="translate(620 420)"><R x={-52} y={-60} w={104} h={140} f="#fff" k={5} /><rect x={-50} y={-58} width={100} height={42} fill="#3E8A5A" /><Chu x={0} y={58} s={58} b={900} c="#3E8A5A" a="middle">6</Chu></g>
    <P d="M560 700 H1080" w={7} />{["#8A7A66", "#C8B8A0", "#6A7A8A"].map((c, i) => <P key={i} d={`M${620 + i * 130} 704 l-46 40 l20 26 l14 -10 v120 h72 v-120 l14 10 l20 -26 l-46 -40Z`} f={c} w={5} />)}
    <San y={1300} c="#A88468" />
    <g><P d="M620 1220 H1120 V1420 H620Z" f={GO} w={8} /><P d="M590 1160 H1120 V1230 H590Z" f="#E8D49A" w={7} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${620 + i * 46} 1164 V1226`} stroke="#B8985A" strokeWidth={4} />)}<P d="M900 1160 Q900 1096 960 1096 H1100 V1160Z" f="#D8788A" w={6} /></g>
    <g transform="translate(150 1420)"><P d="M-110 0 V-130 H130 V0Z" f="#4E8A7A" w={8} /><P d="M-118 -130 Q10 -180 138 -130Z" f="#3E7466" w={8} /><R x={-14} y={-126} w={44} h={40} f={VG} k={5} /></g>
    <g transform="translate(900 1560)"><P d="M-60 0 Q-76 -80 -44 -100 H44 Q76 -80 60 0Z M-44 -100 Q0 -170 44 -100" f="#C8452E" w={6} /></g><Bui n={16} c="#FFE0A0" />
  </g>
);

/** LÒ HÓA SỚ sau điện: lò gạch bên phải x≈0,72; người đứng trái x 0,2–0,45 y≈1680. chay / tro / manh / tan */
const Lo: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), chay = has("chay"), f = useCurrentFrame();
  return (
    <g>
      <Troi g="dem" y={1000} /><Cay x={80} y={1240} s={1.1} dem />
      <P d="M-20 900 H560 V1240 H-20Z" f="#6E4654" w={7} />{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M0 ${950 + i * 60} H560`} stroke="#4A2C3A" strokeWidth={4} />)}<P d="M-20 880 H580 V912 H-20Z" f="#8A5A62" w={6} />
      <R x={200} y={980} w={120} h={150} f="#F0A850" k={7} /><path d="M260 980 V1130" stroke={GO2} strokeWidth={8} />
      <San y={1240} c="#463A46" />
      <g transform="translate(790 1500)"><ellipse cy={10} rx={260} ry={46} fill="#000" opacity={0.35} />
        <P d="M-210 0 L-184 -420 H184 L210 0Z" f="#A4553C" w={9} />{Array.from({ length: 7 }).map((_, i) => <g key={i}><path d={`M${-206 + i * 4} ${-60 * i - 8} H${206 - i * 4}`} stroke="#6E3422" strokeWidth={6} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-150 + k * 100 + (i % 2) * 46} ${-60 * i - 8} v-56`} stroke="#6E3422" strokeWidth={6} />)}</g>)}
        <P d="M-240 -420 L-140 -560 H140 L240 -420Z" f="#7A3A3A" w={9} /><P d="M-50 -560 V-650 H50 V-560" f="#8E4A3A" w={8} /><R x={-68} y={-520} w={136} h={62} f="#8E1F2E" k={5} /><Chu x={0} y={-476} s={36} b={900} c="#F6D060" a="middle" w={112}>HÓA SỚ</Chu>
        <P d="M-130 -20 V-240 Q0 -370 130 -240 V-20Z" f="#1A0E12" w={9} />
        {chay && <g><Lua x={0} y={-24} s={1.05} /><Quang x={0} y={-160} r={900} k={0.7} c="#FF8A3A" /></g>}
        {!chay && <g><P d="M-112 -22 Q-60 -80 0 -70 Q70 -84 112 -22Z" f="#8A8488" w={5} />{[-60, 10, 60].map((x, i) => <circle key={x} cx={x} cy={-46 - i * 6} r={9} fill="#FF7A2C" opacity={0.6 + 0.4 * Math.sin(f / 6 + i)} />)}</g>}
        {has("manh") && <g transform="translate(0 -76) rotate(-6)"><Quang x={0} y={0} r={190} k={1.1} c="#FF5A4A" /><R x={-84} y={-30} w={168} h={60} f="#D8322A" k={6} /><Chu x={0} y={14} s={32} b={900} c="#FFE8B0" a="middle" w={148}>Lê Thị Xoan</Chu></g>}
      </g>
      {has("tan") && <Tan x={790} y={1000} n={34} h={900} w={420} />}{chay && !has("tan") && <Tan x={790} y={930} n={12} h={620} w={240} />}
      {chay && <g><rect width={W} height={H} fill="#FF7A2C" opacity={0.05 + 0.02 * Math.sin(f / 4)} /></g>}
    </g>
  );
};

/** XÓM QUÊ: nhà ngói nhỏ, cổng rào. mo: cổng mở, chủ nhà cười · duoi: chủ nhà xua · dong: cổng đóng kín */
const Xom: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), dong = has("dong") || has("duoi");
  return (
    <g>
      <Troi g={g} y={960} /><Cay x={900} y={1180} s={1.15} />
      <P d="M330 1160 V800 H960 V1160Z" f="#F0DCA8" w={8} /><P d="M270 820 L390 620 H900 L1020 820Z" f="#B8543E" w={8} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${400 + i * 41} 628 L${292 + i * 58} 816`} stroke="#000" strokeOpacity={0.2} strokeWidth={6} />)}<R x={570} y={890} w={150} h={270} f={GO2} k={8} /><R x={400} y={900} w={110} h={120} f="#7EB4C4" k={7} /><R x={790} y={900} w={110} h={120} f="#7EB4C4" k={7} />
      <g transform="translate(250 1160)"><ellipse cy={-150} rx={96} ry={110} fill="#E0B860" stroke={LN} strokeWidth={7} /><P d="M-96 -140 L-70 0 H70 L96 -140" f="#D0A44E" w={7} /><P d="M0 -260 V-300" w={11} /></g>
      <San y={1160} c={g === "chieu" ? "#C8946A" : "#E0C49A"} />
      {/* rào, cổng */}
      {[[-20, 330], [750, 1100]].map(([a, b]) => <g key={a}>{Array.from({ length: Math.floor((b - a) / 44) }).map((_, i) => <P key={i} d={`M${a + i * 44} 1450 V1130 l17 -24 l17 24 V1450Z`} f="#C8965A" w={5} />)}<P d={`M${a} 1210 H${b} V1232 H${a}Z M${a} 1370 H${b} V1392 H${a}Z`} f="#A8743E" w={5} /></g>)}
      {[320, 720].map((x) => <g key={x}><R x={x} y={1040} w={64} h={420} f="#D8B48A" k={8} /><P d={`M${x - 14} 1040 H${x + 78} V1010 H${x - 14}Z`} f="#B8543E" w={7} /></g>)}
      {dong && <g>{has("duoi") && <Ng who="nha2" x={552} y={1480} size={760} p="wave" e="angry" />}<g>{[384, 552].map((x) => <g key={x}><R x={x} y={1180} w={168} h={270} f="#8A9A8E" k={8} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x + 26 + i * 38} 1186 V1444`} stroke="#5E7066" strokeWidth={9} />)}</g>)}<R x={526} y={1300} w={52} h={34} f={VG} k={6} /></g></g>}
      {has("mo") && <g><Ng who="nha1" x={560} y={1500} size={700} e="happy" p="wave" seed={3} /></g>}
      {has("ngheo") && <g><Ng who="k7" x={730} y={1580} size={760} e="happy" p="wave" flip seed={3} /><P d="M150 1560 h180 l-20 60 h-140Z" f="#C8965A" w={7} />{[180, 230, 280].map((x) => <circle key={x} cx={x} cy={1550} r={26} fill="#D8A05A" stroke={LN} strokeWidth={5} />)}</g>}
      <g transform="translate(90 1700)"><P d="M-60 0 q-10 -60 -40 -90 M-40 0 q0 -70 10 -110 M-20 0 q20 -50 50 -80" s="#5F9438" w={12} /></g><Bui n={10} />
    </g>
  );
};

/** PHÒNG TIẾP DÂN XÃ: bà Cúc và cán bộ ngồi SAU bàn vẽ sẵn */
const Xa: React.FC = () => (
  <g>
    <rect width={W} height={1500} fill="#E8E2C8" /><rect y={860} width={W} height={640} fill="#8EB49C" /><path d="M0 860 H1080" stroke={LN} strokeWidth={5} />
    <R x={200} y={200} w={680} h={130} f="#C8322A" k={8} /><Chu x={540} y={286} s={58} b={900} c="#FFE27A" a="middle" w={600}>PHÒNG TIẾP CÔNG DÂN</Chu>
    <R x={90} y={420} w={260} h={340} f="#CFE8EE" k={10} /><P d="M220 420 V760 M90 590 H350" s="#F6F8FA" w={12} /><g transform="translate(860 520)"><circle r={86} fill="#fff" stroke={LN} strokeWidth={9} /><P d="M0 -54 V0 L36 24" w={9} />{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -72 v14" stroke={LN} strokeWidth={7} />)}</g>
    <g><R x={790} y={760} w={230} h={640} f="#7A8C98" k={8} />{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M790 ${920 + i * 150} H1020`} stroke={LN} strokeWidth={6} /><P d={`M880 ${840 + i * 150} h50`} w={11} /></g>)}</g><g transform="translate(560 600)"><R x={-90} y={-130} w={180} h={250} f="#F6F2E2" k={6} />{[-90, -50, -10, 30, 70].map((y) => <path key={y} d={`M-64 ${y} H60`} stroke="#8A94A8" strokeWidth={7} />)}</g>
    <Ng who="cuc" x={310} y={1720} size={900} p="hold" e="sad" /><Ng who="ca" x={740} y={1720} size={930} p="hold" e="neutral" flip seed={4} />
    <P d="M-20 1410 H1100 V1500 H-20Z" f="#C89058" w={9} /><path d={`M-20 1500 H1100 V${H + 20} H-20Z`} fill="#A06C3C" stroke={LN} strokeWidth={9} />
    <g transform="translate(500 1450) scale(1 0.4)"><rect x={-170} y={-120} width={320} height={230} fill="#fff" stroke={LN} strokeWidth={8} transform="rotate(-5)" />{[-70, -30, 10, 50].map((y) => <path key={y} d={`M-120 ${y} H90`} stroke="#8A94A8" strokeWidth={9} />)}</g><Chong x={880} y={1418} n={6} s={0.7} /><g transform="translate(150 1420)">{[0, 1, 2].map((i) => <g key={i}><R x={-70 + i * 6} y={-34 - i * 30} w={150} h={30} f={i % 2 ? "#E0A0B0" : "#7FA8D8"} k={5} /><R x={-10 + i * 6} y={-34 - i * 30} w={26} h={30} f="#F6E8B0" k={4} /></g>)}</g>
  </g>
);

/** GIÀN KHĂN ÁO HẦU bán lại: sào treo áo các màu, khăn, quạt; vài móc đã trống */
const KhanAo: React.FC = () => {
  const f = useCurrentFrame();
  const ao = (x: number, c: string, v: string, k: number) => <g key={x} transform={`translate(${x} 560) rotate(${Math.sin(f / 26 + k) * 1.2})`}><P d="M0 -40 Q20 -66 0 -76 M-70 0 L0 -40 L70 0" w={8} /><P d="M-46 -16 L-130 90 L-150 330 L-92 340 L-78 160 L-96 600 H96 L78 160 L92 340 L150 330 L130 90 L46 -16 Q0 20 -46 -16Z" f={c} w={7} /><P d="M-46 -14 L0 60 L46 -14 M0 60 V590 M-94 560 H94 M-148 306 L-94 316 M148 306 L94 316" s={v} w={9} />{[[-44, 230], [44, 230], [-46, 420], [46, 420]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={26} fill="none" stroke={v} strokeWidth={6} /><path d={`M${a - 14} ${b} q14 -18 28 0`} stroke={v} strokeWidth={5} fill="none" /></g>)}</g>;
  return (
    <g>
      <rect width={W} height={1330} fill="#D8B0A4" /><rect y={0} width={W} height={150} fill={GO2} stroke={LN} strokeWidth={7} />{Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i % 6) * 210 + 30} cy={300 + Math.floor(i / 6) * 220} r={13} fill="#C89084" />)}
      <P d="M20 470 H1060" w={26} /><P d="M20 470 H1060" s="#C8965A" w={15} />{ao(190, HG, "#FFF0D0", 0)}{ao(890, "#3E8A5A", "#F6E8B0", 3)}
      {[440, 640].map((x) => <g key={x}><P d={`M${x} 520 Q${x + 20} 494 ${x} 484 M${x - 70} 560 L${x} 520 L${x + 70} 560Z`} w={8} /></g>)}
      <San y={1330} c="#A8705A" /><g transform="translate(850 1620)"><R x={-190} y={-150} w={380} h={160} f="#C8965A" k={8} /><P d="M-190 -150 L-230 -220 M190 -150 L230 -220" w={8} /><P d="M-170 -150 Q-120 -230 -30 -190 Q40 -240 90 -186 Q150 -200 170 -150Z" f="#C8322A" w={6} /><P d="M-60 -170 Q0 -260 70 -170Z" f={VG} w={6} /></g><path d="M400 0 H760 L1080 1920 H200Z" fill="#FFF4D8" opacity={0.13} /><Bui n={14} />
    </g>
  );
};

/** SÂN SAU ĐIỆN: hòm rỗng mở nắp phơi nắng. ga: gà trống gáy trên mái, trời hửng */
const SanPhoi: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), ga = has("ga"), id = useUid(), g = interpolate(Math.sin(f / 9), [-1, 1], [0, 1], clamp);
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={ga ? "#6A7EB8" : "#7CC4E8"} /><stop offset="100%" stopColor={ga ? "#FFD2A0" : "#E6F4EC"} /></linearGradient></defs><rect width={W} height={1200} fill={`url(#${id})`} /><MayTroi y={ga ? 480 : 260} c={ga ? "#FFE4CC" : "#FFFFFF"} />{ga && <g><Quang x={820} y={760} r={480} k={1.3} c="#FFC070" /><circle cx={820} cy={760} r={80} fill="#FFF0B8" /></g>}
      <path d="M-20 1100 V900 Q200 780 420 880 T900 860 T1100 820 V1200 H-20Z" fill={ga ? "#8E8AA0" : "#8CBC9A"} />
      <P d="M-20 1220 V760 H620 V1220Z" f="#F0C0B4" w={8} /><P d="M-60 780 L-20 540 H560 L700 780Z" f="#B8543E" w={8} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${10 + i * 44} 546 L${-40 + i * 58} 776`} stroke="#000" strokeOpacity={0.2} strokeWidth={6} />)}<P d="M-20 540 H566" w={22} /><P d="M-20 540 H566" s="#D8785A" w={11} />
      <R x={330} y={870} w={190} h={350} f="#5A2A24" k={8} /><R x={260} y={870} w={70} h={350} f={GO} k={7} /><R x={520} y={870} w={70} h={350} f={GO} k={7} /><R x={60} y={890} w={140} h={150} f="#9ACBD8" k={7} />
      <Cay x={960} y={1230} s={0.95} /><San y={1220} c={ga ? "#D0A890" : "#EED6A6"} />
      <P d="M640 1000 V1220 M1060 940 V1220 M640 1010 Q850 1060 1060 950" w={7} />{[[720, "#F6E8C8"], [840, "#F0A8BC"], [950, "#C8DCE8"]].map(([x, c], i) => <P key={i} d={`M${x} ${1036 - i * 12} q${Math.sin(f / 16 + i) * 8} 60 0 130 h80 q${Math.sin(f / 16 + i) * 8} -70 0 -136Z`} f={c as string} w={5} />)}
      <g transform="translate(540 1640) rotate(-2)"><ellipse cx={60} cy={16} rx={440} ry={50} fill="#5A3A4A" opacity={0.3} /><Hom x={0} y={0} s={0.98} muc={0} mo={1} /></g>
      <path d="M700 0 H1080 V500 L620 1920 H60Z" fill="#FFF6D0" opacity={ga ? 0.08 : 0.22} /><Bui n={26} c="#FFF6D0" o={0.8} />
      {ga && <g><defs><linearGradient id={`${id}t`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1E1838" stopOpacity={0} /><stop offset="30%" stopColor="#1E1838" stopOpacity={0.66} /><stop offset="75%" stopColor="#1E1838" stopOpacity={0.66} /><stop offset="100%" stopColor="#1E1838" stopOpacity={0} /></linearGradient></defs><rect y={440} width={W} height={580} fill={`url(#${id}t)`} /></g>}
      {ga && <g transform={`translate(420 528) rotate(${-g * 6})`}><P d="M-6 0 V-34 M22 0 V-34" s="#E0A030" w={8} /><P d="M-90 -120 Q-150 -170 -130 -210 Q-96 -170 -70 -150 Q-110 -210 -70 -232 Q-50 -170 -30 -130Z" f="#2E5A6A" w={6} /><P d={`M-76 -120 Q-60 -30 10 -34 Q76 -44 74 -120 Q80 -190 ${92 + g * 6} -214 Q60 -236 44 -200 Q26 -140 -76 -120Z`} f="#D8602E" w={6} /><P d="M-40 -104 Q0 -120 36 -96 Q14 -56 -30 -66Z" f="#8E2E22" w={5} /><P d="M54 -226 q-4 -34 16 -26 q6 -26 22 -8 q18 -10 14 20 L96 -212Z" f="#D8221E" w={5} /><P d={`M94 -212 L${126 + g * 6} ${-222 - g * 12} L102 -200 L${122 + g * 4} ${-196 + g * 4} L92 -192Z`} f="#F2B83A" w={5} /><circle cx={78} cy={-212} r={5} fill={LN} /></g>}
    </g>
  );
};

/** MỘ CÔ XOAN: chỉ thấy hai tay bà Cần khoác áo len đã đủ hai tay lên bia; không ghi ngày, không ảnh */
export const Mo: React.FC = () => {
  const f = useCurrentFrame(), u = interpolate(f, [0, 34], [-120, 0], clamp);
  return (
    <g>
      <Troi g="chieu" y={760} /><rect y={740} width={W} height={H} fill="#7E9250" /><path d="M0 742 H1080" stroke={LN} strokeWidth={5} />{Array.from({ length: 80 }).map((_, i) => { const t = r01(i, 1), y = 790 + t * 1100, x = r01(i, 2) * W; return <path key={i} d={`M${x} ${y} q${Math.sin(f / 16 + i) * 5 - 4} -30 -10 -52 M${x} ${y} q8 -26 12 -46`} stroke="#5A6E34" strokeWidth={5 + t * 4} fill="none" />; })}
      <P d="M120 1500 Q160 1240 540 1220 Q920 1240 960 1500 Q540 1580 120 1500Z" f="#8EA458" w={8} /><P d="M330 1330 V760 Q540 600 750 760 V1330Z" f="#D8D4CC" w={10} /><P d="M366 1310 V784 Q540 654 714 784 V1310" s="#A8A298" w={7} /><P d="M280 1326 H800 V1390 H280Z" f="#B8B2A6" w={9} />
      <g transform={`translate(0 ${u})`}><AoLen x={540} y={930} s={1.12} xong={1} cuon={false} /></g>
      <g transform={`translate(0 ${u})`}>{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 176} 800) scale(${k} 1)`}><P d="M30 40 Q150 -20 420 180 V20 Q200 -150 20 -60Z" f="#C2B8AA" w={9} /><P d="M46 46 Q-40 50 -52 10 Q-60 -40 -10 -54 L60 -62Z" f="#C99670" w={8} /><P d="M-50 6 q-30 6 -34 26 M-44 24 q-24 14 -20 34 M-26 40 q-12 20 0 34" s={LN} w={20} /><P d="M-50 6 q-30 6 -34 26 M-44 24 q-24 14 -20 34 M-26 40 q-12 20 0 34" s="#C99670" w={11} /></g>)}</g>
      <g transform="translate(250 1420)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 26 - 26} ${-i * 8})`}><path d="M0 0 V-90" stroke="#5A8A3E" strokeWidth={7} />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-104} rx={10} ry={17} transform={`rotate(${a} 0 -90)`} fill="#FFFFFF" stroke={LN} strokeWidth={3} />)}<circle cy={-90} r={8} fill="#F0C030" /></g>)}</g>
      <Tan x={840} y={1500} n={10} h={1100} w={260} />
    </g>
  );
};
void HG2;
export const NGOAI_BG: Record<string, BgTap> = {
  toSoCong: { label: "Cổng điện bà Cúc: nhà vôi hồng, giàn hoa giấy, giếng nhỏ trước sân. Người x≈0,5 y≈1680", outdoor: true, variants: { hang: "người xếp hàng ra tận đường (vẽ sẵn)", chieu: "chiều", dem: "đêm hầu, cửa sáng", dong: "cửa đóng, biển KHÔNG NHẬN LỄ" }, render: (v) => <Cong variant={v} /> },
  toSoCho: { label: "Đầu chợ: sạp mái bạt, cột điện treo loa bên phải. Người bán rau sit x≈0,36 y≈1560", outdoor: true, variants: { chieu: "chiều", mac: "thợ đang mắc loa trên thang", keu: "loa phát", rau: "sạp rau trước mặt", canLoa: "cận loa" }, render: (v) => <Cho variant={v} /> },
  toSoDuong: { label: "Đường đất ven đồng, hàng cột loa. Người đi x≈0,5 y≈1650", outdoor: true, variants: { chieu: "hoàng hôn", loa: "cột có loa", keu: "loa phát" }, render: (v) => <Duong variant={v} /> },
  toSoNhaCan: { label: "Nhà bà Cần: gương, giường chiếu, rương xanh, quần áo phơi dây. Người trước gương x≈0,5 y≈1690", render: () => <NhaCan /> },
  toSoLo: { label: "Lò hóa sớ sau điện, đêm; lò gạch bên phải. Người x 0,2–0,45 y≈1680", variants: { chay: "đang cháy", manh: "mảnh giấy đỏ không cháy", tan: "tàn bay đầy trời" }, render: (v) => <Lo variant={v} /> },
  toSoXom: { label: "Xóm quê: nhà ngói, đống rơm, rào gỗ, cổng. Người ngoài cổng x≈0,3 y≈1720", outdoor: true, variants: { mo: "cổng mở, chủ nhà cười", duoi: "chủ nhà xua sau cổng", dong: "cổng đóng", ngheo: "người nhà nghèo xua tay cười", chieu: "chiều" }, render: (v) => <Xom variant={v} /> },
  toSoXa: { label: "Phòng tiếp công dân xã: bà Cúc và cán bộ sau bàn (vẽ sẵn)", render: () => <Xa /> },
  toSoKhanAo: { label: "Sào treo khăn áo hầu bán lại, hai móc trống. Người x≈0,42 y≈1720", render: () => <KhanAo /> },
  toSoSan: { label: "Sân sau điện: hòm gỗ rỗng mở nắp phơi nắng", variants: { ga: "trời hửng, gà trống gáy trên mái" }, render: (v) => <SanPhoi variant={v} /> },
  toSoMo: { label: "Mộ cô Xoan: hai tay bà Cần khoác áo len xanh đã đan đủ lên bia", render: () => <Mo /> },
};
