import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Ban, Bat, Bui, Chu, CuaSo, Dem, DenHoc, GianCau, H, LN, Mam, Ng, Oi, P, Quang, R, r01, Rem, San, TiengLac, Tom, Tuong, useChay, useHas, useUid, W } from "./RuocCauChung";

/* NHÀ anh Lập, chị Dung (gian chính, bếp, buồng ngủ), nhà bà ngoại, phòng khám dinh dưỡng. Tập "Rước Cậu về nuôi". */
const Quat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 V-230" stroke={LN} strokeWidth={14} /><ellipse rx={62} ry={14} fill="#4A6A8A" stroke={LN} strokeWidth={6} /><circle cy={-290} r={72} fill="#E4EEF2" stroke={LN} strokeWidth={7} />{[0, 120, 240].map((a) => <path key={a} d="M0 0 Q34 -46 0 -60 Q-30 -46 0 0Z" transform={`translate(0 -290) rotate(${a + f * 17})`} fill="#6AB0C8" />)}<circle cy={-290} r={12} fill={LN} /></g>; };
/** bọc hàng quần áo trẻ con ế, buộc dây */
const Boc: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#6AA0D0" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-110 0 Q-140 -100 -80 -150 Q0 -180 86 -148 Q136 -96 108 0Z" f={c} w={7} /><path d="M-20 -164 Q-10 -80 -24 0 M-126 -70 Q0 -50 124 -72" stroke="#F4F0E0" strokeWidth={8} fill="none" /><P d="M-40 -160 L-66 -204 L-10 -180 L24 -210 L34 -162Z" f={c} w={6} /></g>;

/** GIAN CHÍNH */
const Nha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = has("dem"), som = has("som"), tet = has("cuaSo") || has("bua"), id = useUid();
  return (
    <g><Tuong y={1300} a={dem ? "#A88E78" : "#F6DCA4"} b={dem ? "#7A6A70" : "#E6B878"} chan={dem ? "#4E7478" : "#7FB0A4"} /><San y={1300} c={dem ? "#8A5E50" : "#C88A62"} />
      <path d="M-120 60 H1200" stroke="#8A5A3A" strokeWidth={40} /><path d="M-120 82 H1200" stroke={LN} strokeWidth={6} />
      <CuaSo x={60} y={300} w={330} h={390} g={dem ? "dem" : som ? "som" : tet ? "tet" : "ngay"} />
      {som && <path d="M60 300 H390 L900 1740 H380Z" fill="#FFF2B8" opacity={0.28} />}{tet && <path d="M60 300 H390 L820 1700 H300Z" fill="#FFF6D0" opacity={0.2} />}
      <Rem x={tet ? 470 : 440} y={470} w={210} h={830} toi={dem} />
      {/* ảnh gia đình ba người, đồng hồ */}
      <R x={452} y={190} w={190} h={160} f="#8A5A34" k={7} /><rect x={468} y={206} width={158} height={128} fill="#CFE8E4" /><svg x={468} y={206} width={158} height={128}><Ng who="lap" x={42} y={226} size={210} /><Ng who="dung" x={116} y={226} size={204} e="happy" /><Ng who="oc" x={79} y={210} size={170} e="happy" /></svg>
      <g transform="translate(830 270)"><circle r={74} fill="#fff" stroke={LN} strokeWidth={9} />{[0, 90, 180, 270].map((a) => <path key={a} d="M0 -60 V-46" stroke={LN} strokeWidth={8} transform={`rotate(${a})`} />)}<path d={dem ? "M0 0 L8 -34 M0 0 L48 14" : "M0 0 L-24 -26 M0 0 V-52"} stroke={LN} strokeWidth={8} strokeLinecap="round" /></g>
      {!tet && <g><GianCau x={836} y={1050} w={440} moi={has("moi")} mam={has("khongMam") ? "khong" : has("voi") ? "voi" : "day"} can={has("voi")} thia={has("voi") ? "trai" : "phai"} dui={has("dui")} /><Boc x={90} y={1290} s={0.9} c="#6AA0D0" /><Boc x={250} y={1310} s={0.74} c="#E88AA0" /></g>}
      {has("vo") && <g transform="translate(560 1400)">{[["#4EA06A", 0], ["#E8A83A", 1], ["#5A8CD8", 2]].map(([c, i]) => <g key={i} transform={`translate(${(i as number) * 14 - 10} ${-(i as number) * 24}) rotate(${(i as number) * 5 - 6})`}><P d="M-80 0 L-60 -30 H76 L90 0 V14 H-80Z" f={c as string} w={6} /></g>)}</g>}
      {tet && <g>{has("cuaSo") && <g><Ng who="oc" x={250} y={1420} size={800} p="sit" e="happy" them={{ shirt: "#E8483A" }} /></g>}<Ban x={240} y={1100} w={480} h={230} /><DenHoc x={70} y={1100} s={0.9} />{has("cuaSo") && <g><P d="M150 1092 L176 1050 H330 L360 1092Z" f="#FDFBF2" w={6} /><path d="M252 1052 V1090 M190 1066 h46 M184 1078 h50 M270 1066 h46" stroke="#5A7AB0" strokeWidth={5} /></g>}{[["#4EA06A", 0], ["#E8A83A", 1], ["#5A8CD8", 2], ["#E88AA0", 3]].map(([c, i]) => <R key={i} x={390 + (i as number) * 22} y={984 - ((i as number) % 2) * 14} w={24} h={104 + ((i as number) % 2) * 14} f={c as string} k={5} />)}
        {/* chỗ cũ của gian thờ: tủ quần áo, chậu đào, bánh chưng */}
        <R x={740} y={600} w={330} h={700} f="#C88A50" k={9} /><path d="M905 604 V1296 M770 640 H880 V1260 H770Z M930 640 H1040 V1260 H930Z" stroke="#7E4A22" strokeWidth={7} fill="none" />{[888, 922].map((x) => <circle key={x} cx={x} cy={950} r={9} fill="#F2C23A" stroke={LN} strokeWidth={4} />)}
        <g transform="translate(905 600)">{[-70, 50].map((x) => <g key={x} transform={`translate(${x} 0)`}><R x={-46} y={-84} w={92} h={84} f="#4E8A3E" k={6} /><path d="M-46 -42 H46 M0 -84 V0" stroke="#F6EBC0" strokeWidth={6} /></g>)}</g></g>}
      {has("bua") && <g><Ng who="lap" x={300} y={1610} size={900} p="sit" e="happy" /><Ng who="dung" x={790} y={1610} size={880} p="sit" e="happy" flip seed={4} /><Ng who="oc" x={545} y={1520} size={720} p="sit" e="happy" seed={2} them={{ shirt: "#E8483A" }} /><g transform="translate(545 1560)"><ellipse cy={18} rx={300} ry={84} fill="#000" opacity={0.2} /><ellipse rx={292} ry={80} fill="#B8C4CC" stroke={LN} strokeWidth={8} /><ellipse cy={-6} rx={262} ry={64} fill="#DDE6EC" stroke={LN} strokeWidth={5} /><g transform="translate(0 -14)"><ellipse rx={86} ry={26} fill="#F6F9FC" stroke={LN} strokeWidth={5} />{[-40, 0, 40].map((a) => <Tom key={a} x={a} y={-14} s={0.5} />)}</g><g transform="translate(-10 34)"><ellipse rx={70} ry={20} fill="#F6F9FC" stroke={LN} strokeWidth={5} />{[-36, -10, 18, 40].map((a, i) => <path key={a} d={`M${a - 14} 0 q10 -26 26 -8`} stroke={i % 2 ? "#4E9A4A" : "#6EB85A"} strokeWidth={13} fill="none" strokeLinecap="round" />)}</g><Bat x={-186} y={30} s={0.66} /><Bat x={186} y={30} s={0.66} /><Bat x={150} y={-30} s={0.5} /></g></g>}
      {/* điện thoại gắn giá, chĩa vào gian thờ */}
      {has("quay") && <g transform="translate(470 1620)"><path d="M0 -300 V-40 M0 -80 L-90 60 M0 -80 L96 60 M0 -80 V74" stroke={LN} strokeWidth={20} strokeLinecap="round" /><path d="M0 -300 V-40 M0 -80 L-90 60 M0 -80 L96 60 M0 -80 V74" stroke="#5A6470" strokeWidth={9} strokeLinecap="round" /><g transform="rotate(8 0 -400)"><R x={-74} y={-540} w={148} h={270} f="#17131A" k={8} r={22} /><rect x={-60} y={-522} width={120} height={234} rx={12} fill="#1E4A5A" /><svg x={-60} y={-522} width={120} height={234} viewBox="560 560 560 1092"><GianCau x={836} y={1250} w={440} /></svg><circle cx={-38} cy={-500} r={9 + Math.sin(f / 8) * 2} fill="#FF3A30" /></g></g>}
      <g transform="translate(610 82)"><path d="M0 0 V60" stroke={LN} strokeWidth={6} /><circle cy={82} r={26} fill={dem ? "#C8B890" : "#FFF6D0"} stroke={LN} strokeWidth={6} /></g>
      {dem && <g><Dem k={0.42} /><Quang x={926} y={860} r={520} k={0.7} c="#FFC870" /></g>}{!dem && <Bui n={14} />}<Oi k={dem ? 0.42 : 0.14} /><defs><linearGradient id={id}><stop /></linearGradient></defs></g>
  );
};

/** ỐC NẰM NGỦ trên chiếu, đầu bên trái, đắp chăn. dap = chăn kéo lên dần */
export const OcNam: React.FC<{ x: number; y: number; s?: number; dap?: number }> = ({ x, y, s = 1, dap = 1 }) => { const f = useCurrentFrame(), th = Math.sin(f / 20) * 5; return <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-420 70 H440 L520 190 H-480Z" f="#E8CC8A" w={8} /><path d="M-400 92 H456 M-430 130 H480 M-456 164 H506" stroke="#C0483A" strokeWidth={7} opacity={0.6} /><P d="M-390 60 Q-420 -10 -330 -20 H-170 Q-120 -10 -140 70 Q-260 100 -390 60Z" f="#F6F0E0" w={7} /><g transform="translate(-250 24) rotate(-78) scale(1.22) translate(-100 -84)"><g><path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill="#CFE0F6" stroke={LN} strokeWidth={3} /></g><Ng who="ocNgu" x={100} y={358} size={400} e="neutral" them={{ ngu: true, build: undefined }} /></g><g transform={`translate(${(1 - dap) * 230} 0)`}><P d={`M-130 96 Q-150 ${-60 - th} -40 ${-82 - th} Q160 ${-120 - th} 330 ${-40} Q440 -20 450 96 Q160 140 -130 96Z`} f="#E88AA0" w={8} /><path d={`M-128 40 Q-60 ${-20 - th} -20 ${-80 - th}`} stroke="#FFF2E0" strokeWidth={22} fill="none" />{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-20 + (i % 5) * 90 + (i > 4 ? 40 : 0)} cy={i > 4 ? 60 : -14 - Math.sin((i / 4) * 3.14) * 40} r={15} fill="#F8C8D0" />)}</g></g>; };

/** BẾP */
const Bep: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), l = useChay(), dem = has("dem");
  return (
    <g><rect x={-120} y={-120} width={W + 240} height={1440} fill={dem ? "#5E7480" : "#BFD8CC"} />{Array.from({ length: 7 }).map((_, r) => Array.from({ length: 12 }).map((_, i) => <rect key={`${r}-${i}`} x={-100 + i * 110} y={620 + r * 98} width={104} height={92} fill={dem ? (r + i) % 5 ? "#6A8490" : "#4E7080" : (r + i) % 5 ? "#E8F2EC" : "#9ACABA"} stroke="#6A8A88" strokeWidth={3} />))}<path d="M-120 614 H1200" stroke={LN} strokeWidth={6} />
      <San y={1300} c={dem ? "#6A5450" : "#B8846A"} />
      <CuaSo x={620} y={190} w={300} h={300} g={dem ? "dem" : "ngay"} />
      {/* giá bát, xoong treo */}
      <P d="M60 330 H470 V360 H60Z" f="#A86A3A" w={7} />{[[110, "#F6F9FC"], [210, "#F6F9FC"], [310, "#5A8CD8"], [410, "#E8604A"]].map(([x, c], i) => <P key={i} d={`M${(x as number) - 42} 328 L${(x as number) - 34} ${i > 1 ? 250 : 286} H${(x as number) + 34} L${(x as number) + 42} 328Z`} f={c as string} w={6} />)}{[130, 260, 390].map((x, i) => <g key={x} transform={`rotate(${Math.sin(f / 24 + i) * 2} ${x} 362)`}><path d={`M${x} 362 V420`} stroke={LN} strokeWidth={7} /><ellipse cx={x} cy={462} rx={46} ry={48} fill={["#8A98A4", "#4A5460", "#C8A060"][i]} stroke={LN} strokeWidth={6} /></g>)}
      {/* bếp ga */}
      <R x={620} y={960} w={560} h={350} f="#E8ECEE" k={9} /><path d="M900 966 V1306 M640 1000 H880 V1280 H640Z M920 1000 H1160" stroke="#8A98A4" strokeWidth={6} fill="none" /><P d="M600 930 H1200 V966 H600Z" f="#6A7280" w={7} /><R x={680} y={884} w={330} h={46} f="#3A424A" k={6} r={8} /><g transform="translate(770 882)"><P d="M-74 0 V-96 H74 V0Z" f="#C8D2D8" w={7} /><path d="M-92 -70 h18 M74 -70 h18 M-80 -100 h160 M0 -106 v-16" stroke={LN} strokeWidth={10} strokeLinecap="round" /></g><g transform="translate(930 882)"><P d="M-50 0 Q-66 -76 0 -80 Q66 -76 50 0Z" f="#E8604A" w={6} /><path d="M50 -50 q30 -10 26 -34" stroke={LN} strokeWidth={9} fill="none" /></g>
      {!dem && <g transform="translate(1040 926)"><P d="M-40 0 V-120 H20 V0Z" f="#E8A83A" w={6} /><Chu x={-10} y={-56} s={24} b={900} a="middle">MẮM</Chu></g>}
      <Rem x={30} y={560} w={230} h={740} toi={dem} />
      {/* thùng gạo */}
      {!has("ngu") && <g transform="translate(420 1560)"><ellipse cy={8} rx={190} ry={26} fill="#000" opacity={0.22} />{has("viet") && <Ng who="oc" x={-6} y={70} size={820} p="sit" e="sad" />}<P d="M-168 0 L-156 -290 H156 L168 0Z" f="#3E8AC0" w={9} /><P d="M-176 -290 H176 V-326 H-176Z" f="#6AB0DC" w={8} /><path d="M-158 -200 H158 M-162 -90 H162" stroke="#2A6A9A" strokeWidth={8} /><R x={-76} y={-190} w={152} h={74} f="#FDFBF2" k={6} /><Chu x={0} y={-136} s={52} b={900} a="middle" c="#2A5A8A">GẠO</Chu>
        {has("viet") && <g transform="translate(-6 -322)"><P d="M-120 -4 L-96 -50 H96 L120 -4Z" f="#FDFBF2" w={6} /><path d="M0 -48 V-6 M-84 -36 h64 M-88 -22 h66 M20 -36 h60" stroke="#5A7AB0" strokeWidth={5} /><path d={`M${40 + Math.sin(f / 5) * 16} -20 l34 -60`} stroke={LN} strokeWidth={13} strokeLinecap="round" /><path d={`M${42 + Math.sin(f / 5) * 16} -24 l30 -54`} stroke="#F2A83A" strokeWidth={7} strokeLinecap="round" /></g>}
        {has("an") && <g><Ng who="oc" x={0} y={-226} size={760} p="sit" e="sad" /><Bat x={0} y={-330} s={0.86} k="nguoi" men="#8A98A8" />{[-58, 58].map((a) => <circle key={a} cx={a} cy={-366} r={21} fill="#F0CDAC" stroke={LN} strokeWidth={5} />)}<P d="M-60 -226 q-6 80 -4 110 h44 l6 -110Z M60 -226 q6 80 4 110 h-44 l-6 -110Z" f="#4A5A8A" w={7} /><ellipse cx={-44} cy={-108} rx={36} ry={17} fill="#5B3A29" stroke={LN} strokeWidth={5} /><ellipse cx={44} cy={-108} rx={36} ry={17} fill="#5B3A29" stroke={LN} strokeWidth={5} /></g>}</g>}
      {/* rổ rau, chai lọ góc phải */}
      <g transform="translate(930 1500)"><ellipse cy={6} rx={130} ry={20} fill="#000" opacity={0.2} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-60 + i * 30} -70 q${-20 + i * 10} -70 ${-30 + i * 15} -100`} stroke={i % 2 ? "#4E9A4A" : "#76B85A"} strokeWidth={24} fill="none" strokeLinecap="round" />)}<P d="M-120 -80 H120 L90 0 H-90Z" f="#D8A050" w={8} /><path d="M-108 -50 H108 M-98 -24 H98 M-60 -78 L-46 0 M0 -78 V0 M60 -78 L46 0" stroke="#8A5A24" strokeWidth={5} /></g>
      {has("ngu") && <g><R x={760} y={1150} w={210} h={170} f="#3E8AC0" k={8} /><P d="M748 1118 H982 V1152 H748Z" f="#6AB0DC" w={7} /></g>}
      {dem && <Dem k={0.4} />}
      {has("ngu") && <g><Quang x={420} y={1430} r={520} k={0.4} c="#A8C8FF" /><OcNam x={500} y={1470} s={0.96} dap={has("dap") ? l(20, 80, 0.15, 1) : has("daDap") ? 1 : 0.2} />{!has("im") && <TiengLac x={470} y={1290} s={0.9} />}</g>}
      <Oi k={dem ? 0.46 : 0.16} /></g>
  );
};

/** BUỒNG NGỦ: giường nhìn từ chân giường, chăn hoa */
const Buong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), l = useChay(), ba = has("ba"), id = useUid(), day = has("day") ? l(0, 24, 0, 1) : 0, th = Math.sin(f / 22) * 4;
  return (
    <g><rect x={-120} y={-120} width={W + 240} height={H + 240} fill={ba ? "#8A7AA8" : "#5A6488"} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 130 - 60} -120 V1100`} stroke="#fff" strokeWidth={26} opacity={0.06} />)}
      <CuaSo x={680} y={150} w={330} h={400} g={ba ? "som" : "dem"} />
      {ba ? <g><P d="M660 130 Q700 380 670 600 H640 V130Z M1030 130 Q990 380 1020 600 H1056 V130Z" f="#F6B8A8" w={6} /></g> : <P d="M660 130 Q700 380 670 600 H630 V130Z" f="#8A6A9A" w={6} />}
      <R x={90} y={230} w={210} h={250} f="#8A5A34" k={8} /><rect x={108} y={248} width={174} height={214} fill="#CFE0D8" /><path d="M108 420 Q160 340 200 400 T282 390 V462 H108Z" fill="#6AA88A" /><circle cx={230} cy={300} r={24} fill="#FFE08A" />
      <g transform={ba ? "translate(0 130)" : undefined}>{/* tủ nhỏ, đèn ngủ */}
      <R x={-40} y={900} w={190} h={330} f="#A8703E" k={8} /><g transform="translate(60 896)">{ba && <Quang x={0} y={-90} r={280} k={0.7} c="#FFD890" />}<path d="M0 0 V-60" stroke={LN} strokeWidth={12} /><P d="M-60 -56 L-36 -140 H36 L60 -56Z" f={ba ? "#FFE8B0" : "#8A8AA0"} w={7} /></g>
      {/* đầu giường, gối */}
      <P d="M150 1240 V760 Q180 640 330 660 Q540 560 760 660 Q910 640 940 760 V1240Z" f="#9A6034" w={11} /><path d="M200 1200 V780 Q230 700 340 716 Q540 630 750 716 Q860 700 890 780 V1200" stroke="#6E4020" strokeWidth={9} fill="none" />
      {(ba ? [310, 545, 780] : [350, 740]).map((x) => <P key={x} d={`M${x - 150} 1070 Q${x - 170} 910 ${x - 60} 900 H${x + 60} Q${x + 170} 910 ${x + 150} 1070Z`} f="#F4EFE4" w={8} />)}
      {!ba && <g><g transform={`translate(0 ${-day * 170})`}><Ng who="lap" x={350} y={1720} size={1020} e={has("day") ? "happy" : "surprised"} p="idle" /></g><Ng who="dung" x={740} y={1720} size={1000} e={has("day") ? "neutral" : "surprised"} p="idle" flip seed={3} /></g>}
      {ba && <g><Ng who="lap" x={790} y={1720} size={1020} e="neutral" them={{ ngu: true }} /><Ng who="ocNgu" x={545} y={1640} size={860} e="happy" them={{ ngu: true, child: false }} /><Ng who="dung" x={290} y={1720} size={1000} e="happy" talk={has("noi")} /></g>}
      {/* chăn */}
      <P d={`M60 ${1236 + th} Q300 ${1190 + th} 540 ${1226 + th} Q780 ${1190 + th} 1020 ${1236 + th} L1130 2040 H-50Z`} f={ba ? "#F2A86A" : "#4E7AA8"} w={10} /><path d={`M58 ${1262 + th} Q300 ${1216 + th} 540 ${1252 + th} Q780 ${1216 + th} 1024 ${1262 + th}`} stroke="#FFF6E4" strokeWidth={44} fill="none" />{Array.from({ length: 24 }).map((_, i) => <g key={i} transform={`translate(${70 + (i % 6) * 190 + (Math.floor(i / 6) % 2) * 80} ${1390 + Math.floor(i / 6) * 150}) scale(1.5)`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos(a / 57.3) * 13} cy={Math.sin(a / 57.3) * 13} r={9} fill={ba ? "#FFE4B0" : "#8AB4DC"} />)}<circle r={7} fill={ba ? "#E8604A" : "#F2D47A"} /></g>)}
      <R x={40} y={1130} w={36} h={560} f="#8A5230" k={8} /><R x={1010} y={1130} w={36} h={560} f="#8A5230" k={8} /></g>
      {!ba && <g><Dem k={0.3} /><TiengLac x={940} y={760} s={0.8} /></g>}{ba && <g opacity={l(60, 220, 0.9, 0.25)}><TiengLac x={l(30, 230, 830, 900)} y={l(30, 230, 400, 230)} s={l(30, 230, 0.75, 0.3)} c="#FFFFFF" /></g>}
      {has("dai") && <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A1430" stopOpacity={0} /><stop offset="26%" stopColor="#1A1430" stopOpacity={0.72} /><stop offset="74%" stopColor="#1A1430" stopOpacity={0.72} /><stop offset="100%" stopColor="#1A1430" stopOpacity={0} /></linearGradient></defs><rect x={-120} y={360} width={W + 240} height={560} fill={`url(#${id})`} /></g>}
      <Oi k={0.3} /></g>
  );
};

/** NHÀ BÀ NGOẠI: sân gạch, hiên ngói, giàn mướp. cong = nhìn từ ngõ qua cổng */
const NhaNgoai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), chieu = has("cong"), id = useUid();
  return (
    <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={chieu ? "#6A7AB8" : "#8AD0E8"} /><stop offset="100%" stopColor={chieu ? "#FFC490" : "#F6F6DC"} /></linearGradient></defs><rect x={-120} y={-120} width={W + 240} height={1300} fill={`url(#${id})`} />
      <path d="M-120 900 Q60 700 240 840 Q420 660 620 830 Q860 640 1200 860 V1200 H-120Z" fill={chieu ? "#4E6A6E" : "#7ABA74"} stroke={LN} strokeWidth={6} />{[60, 980].map((x) => <g key={x}><path d={`M${x} 1200 Q${x + 14} 900 ${x} 640`} stroke="#8A6A44" strokeWidth={26} fill="none" />{[-70, -34, 0, 34, 70].map((a) => <path key={a} d="M0 0 Q90 -60 170 10 Q90 -20 0 0Z" transform={`translate(${x} 640) rotate(${a * 2.4 - 90 + Math.sin(f / 20) * 3})`} fill="#4E9A54" stroke={LN} strokeWidth={5} />)}</g>)}
      {/* nhà ba gian ngói đỏ */}
      <P d="M120 720 L230 520 H870 L980 720Z" f="#C8583A" w={10} />{Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M${212 - i * 26} ${560 + i * 44} H${868 + i * 26}`} stroke="#8A3420" strokeWidth={7} />)}<R x={170} y={720} w={760} h={480} f="#F6E4B8" k={9} />{[[230, 160], [460, 180], [700, 160]].map(([x, w], i) => <g key={x}><R x={x} y={800} w={w} h={i === 1 ? 400 : 230} f={i === 1 ? "#5A3420" : "#8A5A34"} k={8} />{i !== 1 && [40, 80, 120].map((a) => <path key={a} d={`M${x + a} 806 V1024`} stroke={LN} strokeWidth={8} />)}</g>)}<P d="M150 716 H950 V750 H150Z" f="#A8703E" w={7} />{[186, 440, 660, 914].map((x) => <R key={x} x={x - 14} y={750} w={28} h={460} f="#C89A5A" k={6} />)}
      <P d="M-120 1190 H1200 V2060 H-120Z" f={chieu ? "#A8705A" : "#D08E6A"} w={8} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-120 ${1240 + i * 60 + i * i * 14} H1200`} stroke="#7A4030" strokeWidth={5} opacity={0.4} />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 120} 1190 L${540 + (i - 5) * 280} 2060`} stroke="#7A4030" strokeWidth={5} opacity={0.4} />)}
      {/* chum nước, gà con */}
      <g transform="translate(900 1330)"><ellipse cy={6} rx={92} ry={16} fill="#000" opacity={0.2} /><P d="M-56 0 Q-104 -90 -62 -170 H62 Q104 -90 56 0Z" f="#8A5038" w={8} /><ellipse cy={-170} rx={66} ry={17} fill="#6AB0C8" stroke={LN} strokeWidth={7} /></g>
      {has("hien") && <g>{[[140, 1300], [210, 1330], [90, 1350]].map(([x, y], i) => <g key={i} transform={`translate(${x + Math.sin(f / 18 + i) * 12} ${y - Math.abs(Math.sin(f / 6 + i)) * 8})`}><circle r={24} fill="#FFD84A" stroke={LN} strokeWidth={5} /><circle cx={16} cy={-24} r={16} fill="#FFD84A" stroke={LN} strokeWidth={5} /><path d="M30 -24 l14 5 l-14 5Z" fill="#F08A2A" /><circle cx={19} cy={-28} r={3} fill={LN} /></g>)}<P d="M130 1450 H950 L1040 1740 H40Z" f="#E8CC8A" w={9} /><path d="M150 1480 H930 L1004 1712 H76Z" stroke="#C0483A" strokeWidth={10} fill="none" /><path d="M0 0" /></g>}
      {has("mam") && <g><Ng who="oc" x={350} y={1590} size={820} p="sit" e={has("hoi") ? "sad" : "neutral"} /><Ng who="dung" x={770} y={1620} size={960} p="sit" e="sad" flip seed={3} /><g transform="translate(556 1575)"><Bat x={-60} y={20} s={0.86} /><g transform="translate(76 10)"><ellipse rx={78} ry={22} fill="#EEF4F8" stroke={LN} strokeWidth={6} />{[-32, 0, 32].map((a) => <Tom key={a} x={a} y={-14} s={0.5} />)}</g></g></g>}
      {chieu && <g><Ng who="ngoai" x={530} y={1390} size={560} back /><Ng who="oc" x={400} y={1396} size={410} back seed={2} /><path d="M436 1254 L488 1262" stroke={LN} strokeWidth={22} strokeLinecap="round" /><path d="M436 1254 L488 1262" stroke="#F0CDAC" strokeWidth={13} strokeLinecap="round" />
        {/* cổng, tường rào phía trước */}
        <P d="M-120 1400 H190 V2060 H-120Z M890 1400 H1200 V2060 H890Z" f="#E8D0A0" w={9} /><P d="M150 1240 H240 V2060 H150Z M840 1240 H930 V2060 H840Z" f="#C8A070" w={9} /><P d="M130 1210 H260 V1246 H130Z M820 1210 H950 V1246 H820Z" f="#C8583A" w={8} />{[0, 1].map((k) => <g key={k} transform={k ? "translate(1080 0) scale(-1 1)" : undefined}><P d="M240 1330 L330 1390 V1960 L240 2040Z" f="none" s="#2E6A5A" w={16} />{[268, 298].map((x) => <path key={x} d={`M${x} 1350 V2000`} stroke="#2E6A5A" strokeWidth={10} />)}</g>)}</g>}
      <Oi k={0.2} /></g>
  );
};

/** PHÒNG KHÁM DINH DƯỠNG: Ốc đứng trên cân, bác sĩ, bà ngoại (vẽ sẵn) */
const Kham: React.FC = () => { const f = useCurrentFrame(); return <g><rect x={-120} y={-120} width={W + 240} height={1440} fill="#E4F2F6" /><rect x={-120} y={930} width={W + 240} height={390} fill="#A8D4DC" /><path d="M-120 930 H1200" stroke={LN} strokeWidth={6} />
  <R x={170} y={130} w={740} h={110} f="#2E7A9A" k={8} r={8} /><Chu x={540} y={206} s={58} b={900} c="#fff" a="middle" w={640}>KHÁM DINH DƯỠNG</Chu>
  <R x={70} y={320} w={300} h={400} f="#FFFDF4" k={9} /><Chu x={220} y={376} s={34} b={900} a="middle" c="#C8483A">THÁP THỨC ĂN</Chu>{[["#F2C23A", 60], ["#E8604A", 100], ["#6EB85A", 140], ["#D8A060", 180]].map(([c, w], i) => <P key={i} d={`M${220 - (w as number) / 1.55} ${470 + i * 62} L${220 - (w as number) / 2 + 16} ${416 + i * 62} H${220 + (w as number) / 2 - 16} L${220 + (w as number) / 1.55} ${470 + i * 62}Z`} f={c as string} w={5} />)}
  {/* thước đo hình hươu cao cổ */}<g transform="translate(560 1330)"><P d="M-44 0 V-860 Q-30 -930 40 -930 H96 Q110 -890 70 -876 L44 -870 V0Z" f="#F6CE5A" w={8} />{Array.from({ length: 9 }).map((_, i) => <g key={i}><path d={`M-44 ${-80 - i * 84} h${i % 2 ? 24 : 42}`} stroke={LN} strokeWidth={6} /><ellipse cx={16} cy={-120 - i * 84} rx={15} ry={20} fill="#C8803A" /></g>)}<circle cx={36} cy={-906} r={7} fill={LN} /><path d="M-10 -930 v-34 M14 -930 v-34" stroke={LN} strokeWidth={8} strokeLinecap="round" /></g>
  <R x={800} y={330} w={260} h={420} f="#CFE8F4" k={12} /><path d="M930 336 V744 M806 540 H1054" stroke={LN} strokeWidth={8} /><rect x={-120} y={1310} width={W + 240} height={760} fill="#C0D0D4" /><path d="M-120 1310 H1200" stroke={LN} strokeWidth={8} />{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-120 ${1370 + i * 70 + i * i * 14} H1200`} stroke="#8AA4AC" strokeWidth={5} />)}
  <Ng who="ngoai" x={210} y={1610} size={940} p="hold" e="sad" /><Ng who="bs" x={880} y={1620} size={980} p="point" e="sad" flip seed={3} />
  {/* cân bàn có mặt số */}<g transform="translate(540 1600)"><ellipse cy={10} rx={170} ry={24} fill="#000" opacity={0.2} /><P d="M-150 0 L-130 -40 H130 L150 0Z" f="#4A7A9A" w={8} /></g><Ng who="oc" x={540} y={1572} size={740} e="neutral" /><g transform="translate(700 1520)"><path d="M0 60 V-240" stroke={LN} strokeWidth={20} /><path d="M0 60 V-240" stroke="#8A98A4" strokeWidth={10} /><circle cy={-300} r={78} fill="#fff" stroke={LN} strokeWidth={9} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d="M0 -66 V-52" stroke={LN} strokeWidth={5} transform={`translate(0 -300) rotate(${i * 30 - 120})`} />)}<path d="M0 0 V-50" stroke="#D8322A" strokeWidth={8} strokeLinecap="round" transform={`translate(0 -300) rotate(${-74 + Math.sin(f / 7) * 5 * Math.max(0, 1 - f / 60)})`} /><circle cy={-300} r={10} fill="#D8322A" /><Chu x={0} y={-254} s={30} b={900} a="middle">kg</Chu></g><Oi k={0.12} /></g>; };

export const NHA_BG: Record<string, BgTap> = {
  ruocCauNha: {
    label: "GIAN CHÍNH nhà anh Lập: tường vàng, chân tường xanh, cửa sổ trái, rèm hoa cửa bếp, gian thờ búp bê kê trên bàn học bên phải (đứng x≈0,25–0,45 y≈1740 size 900)",
    variants: { ngay: "ban ngày", som: "sáng sớm nắng xiên", dem: "đêm, đèn nháy", moi: "búp bê áo mới, ngai, mâm cao", voi: "bát cơm vơi, cốc sữa cạn, thìa đổi bên", dui: "mâm thêm đùi gà", khongMam: "chưa có mâm", vo: "chồng sách vở bị dọn xuống sàn", quay: "điện thoại gắn giá chĩa vào gian thờ", cuaSo: "Tết: bàn học trả về cửa sổ, Ốc ngồi viết", bua: "Tết: ba người ngồi một mâm (vẽ sẵn)" },
    render: (v) => <Nha variant={v} />,
  },
  ruocCauBep: {
    label: "BẾP nhà anh Lập: tường gạch men, giá bát, bếp ga phải, rèm hoa trái, thùng gạo xanh giữa trái (người đứng x≈0,75 y≈1740 size 900)",
    variants: { viet: "Ốc kê vở lên thùng gạo viết", an: "Ốc ngồi trên thùng gạo ăn cơm nguội chan mắm", dem: "đêm", ngu: "Ốc ngủ trên chiếu, có tiếng lục lạc", dap: "chăn kéo lên dần", daDap: "chăn đã đắp", im: "không có tiếng lục lạc" },
    render: (v) => <Bep variant={v} />,
  },
  ruocCauBuong: { label: "BUỒNG NGỦ: giường nhìn từ chân giường, chăn hoa (người vẽ sẵn)", variants: { hai: "đêm: hai vợ chồng nằm nghe tiếng lục lạc", day: "anh Lập nhổm dậy cười", ba: "rạng sáng: Ốc ngủ giữa bố mẹ, chị Dung thức mỉm cười, tiếng lục lạc xa dần", dai: "dải tối sau chữ tên kênh", noi: "chị Dung nhép miệng" }, render: (v) => <Buong variant={v} /> },
  ruocCauNgoai: { label: "NHÀ BÀ NGOẠI: sân gạch, nhà ngói ba gian, chum nước", outdoor: true, variants: { cong: "chiều, nhìn từ ngõ qua cổng: bà dắt Ốc vào nhà (chị Dung đứng ngoài cổng, quay lưng x≈0,5 y≈1780)", hien: "sáng, chiếu trải sân, gà con", mam: "Ốc và chị Dung ngồi ăn (vẽ sẵn)", hoi: "Ốc ngước lên hỏi" }, render: (v) => <NhaNgoai variant={v} /> },
  ruocCauKham: { label: "PHÒNG KHÁM DINH DƯỠNG: Ốc đứng cân, bác sĩ, bà ngoại (vẽ sẵn)", render: () => <Kham /> },
};
