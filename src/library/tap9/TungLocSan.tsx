import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AO_BONG, AO_VUOT, CHANH, Chu, Cot, DA_VUOT, DenQuay, Dong, Gach, Gian, Heo, HomQuy, Khoi, KH, len, LN, Lung, Mat, MayQuay, MuaTien, Ng, NhomGiu, Oi, P, Quang, R, r01, San, TL, ToNho, Troi, useHas, useUid, W } from "./TungLocChung";

/* ĐÊM TUNG LỘC: năm góc nhìn của cùng một sân điện chưa có mái.
 * tungLocSan nhìn chếch lên thềm · tungLocHau nhìn ngang dọc theo ban thờ bậc · tungLocTroi ngửa mặt nhìn lên xương mái · tungLocCao từ trên giàn giáo nhìn thẳng xuống · tungLocCong từ trong sân nhìn ra cổng. */
const TIM = "#4A3A78", GACH = "#8E5070", GV = "#5E3050", BT = "#7C82A4";
/** dây đèn nháy */
const Day: React.FC<{ d: [number, number, number, number]; vo?: number; n?: number; tat?: boolean }> = ({ d: [x0, y0, x1, y1], vo = 90, n = 11, tat }) => { const f = useCurrentFrame(); return <g><path d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + vo * 2} ${x1} ${y1}`} stroke={LN} strokeWidth={5} fill="none" />{Array.from({ length: n }).map((_, i) => { const u = (i + 0.5) / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + vo * 4 * u * (1 - u); return <circle key={i} cx={x} cy={y + 12} r={12} fill={tat ? "#5A5680" : ["#FFD25A", "#FF7A9A", "#7ADCC8"][i % 3]} opacity={tat ? 1 : 0.7 + 0.3 * Math.sin(f / 7 + i * 2)} stroke={LN} strokeWidth={4} />; })}</g>; };
/** ban Cậu ba bậc nhìn chếch: gốc = góc trái đáy; rộng ~460, cao ~520, lùi về phải */
const BanCau: React.FC<{ x: number; y: number; s?: number; heo?: boolean; tat?: boolean }> = ({ x, y, s = 1, heo = true, tat }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {[[0, 0, 460, 170, "#2F7F4A"], [50, -170, 400, 130, "#3E9A4E"], [110, -300, 330, 110, "#58B83E"]].map(([a, b, w, h, c], i) => <g key={i}><P d={`M${a} ${(b as number) - (h as number)} L${(a as number) + 60} ${(b as number) - (h as number) - 46} H${(a as number) + (w as number) + 60} L${(a as number) + (w as number)} ${(b as number) - (h as number)}Z`} f="#E8D27A" w={8} /><R x={a as number} y={(b as number) - (h as number)} w={w as number} h={h as number} f={c as string} k={9} /><P d={`M${(a as number) + (w as number)} ${b} l60 -46 v${-(h as number)} l-60 46Z`} f="#1F5A34" w={8} /><path d={`M${a} ${(b as number) - (h as number) + 26} ${Array.from({ length: Math.floor((w as number) / 46) }).map(() => "q23 30 46 0").join(" ")}`} stroke="#F4C430" strokeWidth={8} fill="none" /></g>)}
  {/* khám nhỏ rèm xanh buông kín, không vẽ tượng */}<g transform="translate(330 -455)"><P d="M-120 0 V-200 L-150 -210 L0 -300 L150 -210 L120 -200 V0Z" f="#C8322A" w={9} /><P d="M-90 0 V-180 H90 V0Z" f="#7FD65A" w={7} />{[-60, -30, 0, 30, 60].map((a) => <path key={a} d={`M${a} -176 q8 88 0 172`} stroke="#3E9A3A" strokeWidth={6} fill="none" />)}<R x={-76} y={-226} w={152} h={46} f="#7A1E1A" k={6} /><Chu x={0} y={-192} s={32} b={900} a="middle" c="#FFE08A" w={120}>CẬU ĐÔI</Chu></g>
  {/* bát hương, nến, hoa quả */}<g transform="translate(230 -318)"><P d="M-36 0 Q-48 -40 -40 -52 H40 Q48 -40 36 0Z" f="#E8ECF4" w={6} />{[-14, 0, 14].map((a) => <path key={a} d={`M${a * 0.6} -52 L${a} -120`} stroke="#C83A2A" strokeWidth={5} />)}<Khoi x={0} y={-126} h={260} /></g>
  {[[100, -330], [30, -194], [420, -194]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}>{!tat && <Quang x={0} y={-80} r={130} k={1} c="#FFC050" />}<rect x={-9} y={-58} width={18} height={58} fill="#D8322A" stroke={LN} strokeWidth={4} /><path d="M0 -58 Q-12 -78 0 -102 Q12 -78 0 -58Z" fill="#FFD860" /></g>)}
  {[[130, -196], [330, -196]].map(([a, b], k) => <g key={k} transform={`translate(${a} ${b})`}><P d="M-50 0 L-38 -16 H38 L50 0Z" f="#fff" w={5} />{[[-24, -30], [0, -30], [24, -30], [-12, -52], [12, -52]].map(([p, q], i) => <circle key={i} cx={p} cy={q} r={15} fill={(i + k) % 2 ? "#F2A02A" : "#D8453A"} stroke={LN} strokeWidth={4} />)}</g>)}
  {heo && <g>{[0, 1].map((i) => <g key={i} transform={`translate(${220 + i * 26} ${-26 - i * 34}) rotate(${88 + i * 4})`}><Heo L={130} w={15} /></g>)}</g>}</g>;

/* ---------- 1. Sân nhìn chếch lên thềm (thềm lệch phải, đèn quay bên trái) ---------- */
const SanDien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), tat = has("tat"), gan = has("gan"), quayHom = has("hom");
  return (
    <g><g transform={gan ? "translate(-560 -420) scale(1.5)" : quayHom ? "translate(60 -640) scale(1.45)" : undefined}><Troi g="dem" y={1150} mx={has("khongTrang") ? -1 : 170} my={300} /><g fill="#1E1646"><path d="M-200 1130 V860 H-60 V800 H40 V900 H150 V1130Z" /></g>
      {/* thềm + tường gạch lùi về trái */}<Gach x={380} y={560} w={760} h={520} c={GACH} v={GV} /><P d="M380 560 L250 640 V1090 L380 1080Z" f="#5E3450" w={9} /><path d="M380 640 L250 712 M380 720 L250 786 M380 800 L250 858 M380 880 L250 932 M380 960 L250 1006" stroke={GV} strokeWidth={7} />
      <BanCau x={560} y={1080} s={0.94} heo={!has("matHeo")} tat={tat} />
      {[262, 470, 1060].map((x, i) => <Cot key={x} x={x} y={i === 0 ? 1110 : 1090} h={i === 0 ? 640 : 610} w={64} c={BT} />)}
      {/* xương mái chéo */}<g strokeLinejoin="round" fill="none">{[LN, "#A87A68"].map((c, i) => <path key={c} d="M170 500 L700 250 L1260 470 M170 500 H1260 M430 378 V500 M700 250 V500 M970 356 V500 M262 456 L430 500 M430 378 L700 500 L970 356 M90 560 L170 500 M600 212 L700 250" stroke={c} strokeWidth={i ? 16 : 29} />)}</g>
      <Day d={[262, 520, 1100, 500]} tat={tat} /><Day d={[-80, 420, 262, 500]} vo={60} n={6} tat={tat} />
      <San y={1150} c={tat ? "#3A3260" : TIM} vx={760} /><P d="M210 1090 H1280 V1150 H180Z" f="#9A92B4" w={9} /><P d="M150 1150 H1280 V1206 H120Z" f="#7A7298" w={9} />
      {/* chiếu ngự trên thềm */}<P d="M420 1092 H980 L1010 1146 H380Z" f="#E8C878" w={7} />
      <Gian x={-70} y={1200} w={210} h={700} bat />
      {!tat && <Quang x={720} y={860} r={820} k={0.7} c="#FF8AC0" />}
      {!has("khongDen") && <g><DenQuay x={150} y={1420} s={0.86} bat={!tat} c="#FFE0F0" />{!has("motDen") && <DenQuay x={1010} y={1330} s={0.62} bat={!tat} lat c="#FFE0F0" />}<MayQuay x={330} y={1430} s={0.62} den={!tat} /></g>}
      {(quayHom || has("homGoc")) && <g><HomQuy x={240} y={1440} s={0.62} muc={0} mo /></g>}
      {has("cung") && <g><Ng who="hd1" x={455} y={1190} size={350} p="sit" /><Ng who="hd2" x={955} y={1190} size={350} p="sit" flip seed={4} /></g>}
      {has("dam") && <g><Lung y={1640} size={520} n={6} gio seed={2} loc="brightness(0.72) saturate(0.9)" /><Lung y={1860} size={640} n={5} seed={5} gio loc="brightness(0.5) saturate(0.85)" x0={-60} x1={1150} /></g>}
      {has("im") && <Lung y={1900} size={600} n={5} seed={3} loc="brightness(0.5) saturate(0.85)" x0={-60} x1={1150} />}
      {has("mayKhach") && <Lung y={1930} size={660} n={5} seed={1} gio loc="brightness(0.55) saturate(0.85)" x0={-60} x1={1150} />}
      {has("tien") && <MuaTien n={has("day") ? 70 : 34} s0={0.4} s1={1.25} seed={3} />}
      {tat && <rect x={-200} y={-200} width={W + 400} height={2400} fill="#0E0A30" opacity={0.26} />}
      {has("roi") && f > 0 && <MuaTien n={12} s0={0.3} s1={0.7} seed={8} mo={0.8} />}
      </g><Oi k={0.45} /></g>
  );
};

/* ---------- 2. Nhìn ngang dọc theo ban thờ: chiếu trải ngang, khách xem ở bên trái ngoài hàng cột ---------- */
const Hau: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), gan = has("gan"), loa = has("loa"), xem: ("happy" | "surprised" | "neutral")[] = has("lang") ? ["surprised", "neutral", "surprised"] : ["happy", "neutral", "happy"];
  return (
    <g><g transform={gan ? "translate(-250 -360) scale(1.46)" : undefined}><Troi g="dem" y={1180} mx={300} my={260} /><rect x={-200} y={1090} width={W + 400} height={260} fill="#2A2050" /><g fill="#1E1646"><path d="M-200 1100 V760 H0 V820 H160 V700 H300 V1100Z" /></g>
      {/* khách ngoài hàng cột */}<Mat y={1180} size={440} n={7} seed={1} e={xem} may x0={-60} x1={800} loc="brightness(0.74) saturate(0.9)" /><Mat y={1240} size={480} n={6} seed={4} e={xem} x0={-90} x1={760} loc="brightness(0.86) saturate(0.95)" />
      {/* hàng cột lùi dần, đòn tay chéo ra xa */}{[LN, "#A87A68"].map((c, i) => <path key={c} d="M-200 330 L1280 90 M-200 470 L1280 330 M20 296 V440 M330 246 V420 M640 196 V396 M930 150 V368" stroke={c} strokeWidth={i ? 20 : 34} fill="none" />)}
      {[60, 420, 760].map((x, i) => <Cot key={x} x={x} y={1270 + i * 6} h={830 + i * 34} w={58 + i * 6} c={BT} />)}<Day d={[60, 470, 760, 420]} vo={70} />
      {/* tường gạch bên phải và ban thờ bậc nhìn nghiêng */}<Gach x={840} y={420} w={440} h={900} c={GACH} v={GV} />
      <g>{[[720, 1130, 560, 200, "#2F7F4A"], [800, 960, 480, 170, "#3E9A4E"], [880, 810, 400, 150, "#58B83E"]].map(([x, y, w, h, c], i) => <g key={i}><R x={x as number} y={y as number} w={w as number} h={h as number} f={c as string} k={9} /><path d={`M${x} ${(y as number) + 34} ${Array.from({ length: Math.ceil((w as number) / 52) }).map(() => "q26 34 52 0").join(" ")}`} stroke="#F4C430" strokeWidth={9} fill="none" /><P d={`M${(x as number) - 14} ${(y as number) - 12} h${(w as number) + 20} v18 h${-(w as number) - 20}Z`} f="#E8D27A" w={6} /></g>)}
        <g transform="translate(990 800)"><P d="M-80 0 V-210 L-116 -218 L30 -330 L240 -230 V0Z" f="#C8322A" w={9} /><P d="M-46 0 V-186 H200 V0Z" f="#7FD65A" w={7} />{[-10, 26, 62].map((a) => <path key={a} d={`M${a} -180 q10 90 0 176`} stroke="#3E9A3A" strokeWidth={7} fill="none" />)}</g>
        <g transform="translate(850 950)"><P d="M-32 0 Q-44 -36 -36 -48 H36 Q44 -36 32 0Z" f="#E8ECF4" w={6} />{[-12, 0, 12].map((a) => <path key={a} d={`M${a * 0.6} -48 L${a} -112`} stroke="#C83A2A" strokeWidth={5} />)}<Khoi x={0} y={-118} h={300} /></g>{[[760, 1118], [950, 798], [990, 948]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><Quang x={0} y={-90} r={160} k={1.1} c="#FFC050" /><rect x={-10} y={-66} width={20} height={66} fill="#D8322A" stroke={LN} strokeWidth={4} /><path d="M0 -66 Q-13 -88 0 -114 Q13 -88 0 -66Z" fill="#FFD860" /></g>)}</g>
      <San y={1290} c="#57467E" vx={200} /><P d="M-200 1360 H900 L980 1640 H-200Z" f="#E8C878" w={9} /><path d="M-200 1386 H878 L944 1614 H-200" fill="none" stroke="#3E9A4E" strokeWidth={13} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-200 ${1424 + i * 34} H${900 + i * 8}`} stroke="#B8924A" strokeWidth={4} opacity={0.6} />)}
      <Quang x={420} y={1080} r={900} k={0.65} c="#FF9AC8" />
      {!has("trong") && <g><Ng who="hd1" x={92} y={1470} size={470} p="sit" e={has("lang") ? "surprised" : "neutral"} /><Ng who="hd2" x={830} y={1490} size={480} p="sit" flip seed={4} e={has("lang") ? "surprised" : "neutral"} /></g>}
      {has("cv") && <Ng who="cv" x={940} y={1800} size={620} p="sit" flip seed={6} e={has("lang") ? "surprised" : "neutral"} />}
      {loa && <g>{/* loa thùng cao bên trái, vòng tiếng */}<g transform="translate(150 1720)"><R x={-130} y={-620} w={260} h={620} f="#23232E" k={11} r={12} /><circle cy={-430} r={92} fill="#4A4E60" stroke={LN} strokeWidth={9} /><circle cy={-430} r={36} fill="#8A90A8" stroke={LN} strokeWidth={7} /><circle cy={-190} r={112} fill="#4A4E60" stroke={LN} strokeWidth={9} /><circle cy={-190} r={46} fill="#8A90A8" stroke={LN} strokeWidth={7} /><circle cx={92} cy={-582} r={12} fill="#FF3A2E" /><Vong x={0} y={-310} /></g></g>}
      </g><Oi k={0.45} /></g>
  );
};
const Vong: React.FC<{ x: number; y: number; c?: string; r?: number }> = ({ x, y, c = "#FFE08A", r = 420 }) => { const f = useCurrentFrame(); return <g>{[0, 1, 2].map((i) => { const u = ((f + i * 14) % 42) / 42; return <circle key={i} cx={x} cy={y} r={130 + u * (r - 130)} fill="none" stroke={c} strokeWidth={13 - u * 8} opacity={(1 - u) * 0.8} />; })}</g>; };

/* ---------- 3. Ngửa mặt nhìn lên: xương mái chụm về giữa trời, tiền rơi thẳng vào mặt ---------- */
const NgTroi: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), cx = 540, cy = 720, tat = has("vang"), rad = [[-200, -200], [120, -200], [960, -200], [1280, -200], [1280, 560], [1280, 1300], [-200, 1300], [-200, 560]];
  return (
    <g><Troi g="dem" y={2000} mx={620} my={620} sao={90} />
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">{[LN, "#A87A68"].map((c, i) => <g key={c} stroke={c}>{rad.map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y} L${cx + (x - cx) * 0.17} ${cy + (y - cy) * 0.17}`} strokeWidth={i ? 34 : 54} />)}{[0.2, 0.42, 0.74].map((k, j) => <path key={k} d={`M${rad.map(([x, y]) => `${cx + (x - cx) * k} ${cy + (y - cy) * k}`).join(" L")}Z`} strokeWidth={(i ? 14 : 28) + j * 9} />)}</g>)}</g>
      {/* cột bê tông chọc từ bốn góc vào */}{[[-60, 1960, 250, 1240], [1140, 1960, 830, 1240]].map(([a, b, c, d], i) => <g key={i}><path d={`M${a - 130} ${b} L${c - 40} ${d} H${c + 40} L${a + 130} ${b}Z`} fill={BT} stroke={LN} strokeWidth={11} /><path d={`M${c - 24} ${d} l${i ? -14 : 14} -90 M${c + 14} ${d} l${i ? -12 : 12} -110`} stroke="#B86A4A" strokeWidth={11} /></g>)}
      {!tat && <g opacity={0.17} fill="#FFD8EC"><path d="M-200 2000 L420 -200 H760 L160 2000Z" /><path d="M1280 2000 L460 -200 H200 L900 2000Z" /></g>}
      {!tat && <MuaTien n={has("it") ? 26 : 64} s0={0.45} s1={3.1} seed={has("it") ? 6 : 1} v={1.3} />}
      {has("tay") && <g strokeLinecap="round">{Array.from({ length: 9 }).map((_, i) => { const k = TL[KH[i % 8]], x = 40 + i * 126, y = 1500 + r01(i, 3) * 190 + Math.sin(f / 6 + i * 2) * 24, r = (540 - x) * 0.035; return <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 700 V80" stroke={LN} strokeWidth={104} /><path d="M0 700 V170" stroke={k.shirt} strokeWidth={84} /><path d="M0 150 V70" stroke={k.skin} strokeWidth={74} />{[[-34, -4], [-12, -34], [12, -36], [34, -10], [52, 50]].map(([a, b], j) => <g key={j}><path d={`M${a * 0.75} 60 L${a * 1.3} ${b}`} stroke={LN} strokeWidth={34} /></g>)}<circle cy={70} r={46} fill={k.skin} stroke={LN} strokeWidth={9} />{[[-34, -4], [-12, -34], [12, -36], [34, -10], [52, 50]].map(([a, b], j) => <path key={j} d={`M${a * 0.75} 60 L${a * 1.3} ${b}`} stroke={k.skin} strokeWidth={20} />)}</g>; })}</g>}
      <Oi k={tat ? 0.3 : 0.4} /></g>
  );
};

/* ---------- 4. Từ trên giàn giáo nhìn thẳng xuống sân ---------- */
const Dau: React.FC<{ x: number; y: number; s?: number; k: string; r?: number; gio?: boolean; i?: number }> = ({ x, y, s = 1, k, r = 0, gio, i = 0 }) => { const f = useCurrentFrame(), L = TL[k], a = gio ? Math.sin(f / 5 + i) * 9 : 0; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinecap="round"><ellipse cx={8} cy={12} rx={78} ry={52} fill="#000" opacity={0.3} />{gio && [-1, 1].map((q) => <g key={q} transform={`rotate(${q * a})`}><path d={`M${q * 50} 0 Q${q * 74} -50 ${q * 44} -92`} stroke={LN} strokeWidth={34} fill="none" /><path d={`M${q * 50} 0 Q${q * 74} -50 ${q * 44} -92`} stroke={L.shirt} strokeWidth={22} fill="none" /><circle cx={q * 42} cy={-96} r={16} fill={L.skin} stroke={LN} strokeWidth={6} /></g>)}<ellipse rx={74} ry={42} fill={L.shirt} stroke={LN} strokeWidth={8} /><circle r={40} cy={-4} fill={L.hairColor} stroke={LN} strokeWidth={8} /><path d="M-20 -20 Q0 -34 22 -18" stroke="#fff" strokeOpacity={0.25} strokeWidth={6} fill="none" /></g>; };
const Cao: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), ba = has("ba"), vx = 560, vy = 1010;
  // tờ tiền của bà: ba lần tung lên lượn một vòng, ba lần về đúng chân bà
  const vong = 78, L = Math.min(2, Math.floor(f / vong)), u = Math.min(1, (f - L * vong) / (vong - 12)), xa = [[-330, -420], [360, -330], [-120, 480]][L], g = Math.sin(u * Math.PI), tx = vx + 20 + xa[0] * g + Math.sin(u * 9) * 60 * (1 - u), ty = vy + 130 + xa[1] * g + Math.cos(u * 7) * 40 * (1 - u) * g, cx = 1 + g * 1.5;
  return (
    <g><rect x={-200} y={-200} width={W + 400} height={2400} fill="#6A5A98" /><g stroke="#4A3C74" strokeWidth={7}>{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-200 + i * 124} -200 V2200`} />)}{Array.from({ length: 21 }).map((_, i) => <path key={i} d={`M-200 ${-200 + i * 124} H1280`} />)}</g>
      <Quang x={540} y={980} r={1050} k={1} c="#FF9AC8" /><g opacity={0.2} fill="#FFE8C0"><ellipse cx={240} cy={620} rx={420} ry={300} /><ellipse cx={860} cy={1380} rx={440} ry={320} /></g>
      {/* đám đông vòng ngoài */}{Array.from({ length: 62 }).map((_, i) => { const x = 20 + (i % 8) * 150 + (Math.floor(i / 8) % 2) * 70, y = 60 + Math.floor(i / 8) * 236 + r01(i, 3) * 60; return Math.hypot((x - vx) * 1.05, y - vy) < (ba ? 330 : 250) ? null : <Dau key={i} x={x + r01(i, 6) * 40} y={y} s={1.02} k={KH[(i * 5) % 8]} r={(Math.atan2(vy - y, vx - x) * 180) / Math.PI + 90 + (r01(i, 9) - 0.5) * 90} gio={i % 4 !== 1} i={i} />; })}
      {/* dép rơi */}{has("dep") && [[420, 1240, 30], [700, 800, -60], [470, 860, 110]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><P d="M-22 -52 Q0 -70 22 -52 Q30 0 18 50 Q0 66 -18 50 Q-30 0 -22 -52Z" f="#E8E2F0" w={7} /><path d="M-20 -20 Q0 -44 20 -20" stroke="#3E6EB0" strokeWidth={13} fill="none" /></g>)}
      {/* bà Vượt áo phản quang, bé Bống mũ xanh bạc hà */}{has("vuot") && <g transform={`translate(${vx} ${vy}) scale(1.3) translate(${-vx} ${-vy})`}>{ba && <Quang x={vx} y={vy} r={330} k={1.3} c="#FFF0B0" />}<g transform={`translate(${vx + 122} ${vy + 26}) scale(.86)`}><ellipse cx={6} cy={10} rx={66} ry={46} fill="#000" opacity={0.3} /><ellipse rx={60} ry={36} fill={AO_BONG} stroke={LN} strokeWidth={8} /><circle r={42} cy={-4} fill="#6FD0B4" stroke={LN} strokeWidth={8} /><circle r={17} cy={-6} fill="#FFFDF4" stroke={LN} strokeWidth={6} /></g>
        <g transform={`translate(${vx} ${vy}) scale(1.25)`}><ellipse cx={8} cy={12} rx={80} ry={54} fill="#000" opacity={0.3} /><path d="M54 6 Q84 40 60 84" stroke={LN} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M54 6 Q84 40 60 84" stroke={AO_VUOT} strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={60} cy={86} r={15} fill={DA_VUOT} stroke={LN} strokeWidth={6} /><path d="M66 -90 L58 170" stroke={LN} strokeWidth={16} /><path d="M66 -90 L58 170" stroke="#D8A85A" strokeWidth={8} /><ellipse rx={76} ry={44} fill={AO_VUOT} stroke={LN} strokeWidth={8} /><path d="M-52 -28 V28 M52 -28 V28" stroke={LN} strokeWidth={20} /><path d="M-52 -28 V28 M52 -28 V28" stroke={CHANH} strokeWidth={12} /><circle r={41} cy={-4} fill="#8C878C" stroke={LN} strokeWidth={8} /><circle r={17} cy={14} fill="#A8A2A8" stroke={LN} strokeWidth={6} /></g></g>}
      {ba ? <g>{Array.from({ length: 26 }).map((_, i) => <g key={i} transform={`translate(${r01(i, 1) * 1080} ${r01(i, 2) * 1920}) rotate(${r01(i, 3) * 360}) scale(.8)`} opacity={0.9}><ToNho k={[1, 2, 3, 0][i % 4]} /></g>)}
        <g transform={`translate(${tx + 18 * cx} ${ty + 34 * cx}) rotate(${f * 4}) scale(${cx} ${cx * 0.6})`} opacity={0.25}><rect x={-50} y={-24} width={100} height={48} fill="#000" /></g><Quang x={tx} y={ty} r={150} k={1.2} c="#FFD0E0" /><g transform={`translate(${tx} ${ty}) rotate(${u >= 1 ? 8 : f * 5}) scale(${cx * 1.15} ${cx * 1.15 * (u >= 1 ? 1 : 0.45 + 0.55 * Math.abs(Math.cos(f / 6)))})`}><ToNho viet /></g></g>
        : <MuaTien n={56} s0={0.6} s1={2.2} seed={12} v={0.9} />}
      <Oi k={0.4} /></g>
  );
};

/* ---------- 5. Từ trong sân nhìn ra cổng: chỉ có một cửa ---------- */
const Cong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), khep = has("khep"), chieu = has("chieu"), gan = has("gan"), dong = has("dong") ? len(f, 6, 70, 0, 1) : khep ? 1 : 0, tuong = chieu ? "#B88A98" : "#6E6A98", w0 = 400, w1 = 680, xT = w0 + 200 * dong, id = useUid();
  return (
    <g><g transform={gan ? "translate(-290 -430) scale(1.52)" : undefined}><Troi g={chieu ? "som" : "dem"} y={1100} mx={chieu ? 900 : 880} my={240} /><g fill={chieu ? "#B0789A" : "#1E1646"}><path d="M-200 1000 V720 H-20 V640 H140 V760 H300 V1000Z M720 1000 V700 H880 V640 H1010 V740 H1280 V1000Z" /></g>{!chieu && [[60, 700], [100, 700], [930, 690], [970, 780], [1100, 800]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width={26} height={34} fill="#FFD070" opacity={0.8} />)}
      {/* phố ngoài cổng */}<svg x={w0 - 20} y={560} width={w1 - w0 + 40} height={640} viewBox={`${w0 - 20} 560 ${w1 - w0 + 40} 640`}><rect x={300} y={960} width={480} height={300} fill={chieu ? "#A8889A" : "#3A4468"} /><path d="M640 1080 V700 q0 -40 -50 -40" stroke={LN} strokeWidth={14} fill="none" /><path d="M590 668 L500 1090 H700Z" fill="#FFC060" opacity={0.2} /><Quang x={588} y={670} r={150} k={1.2} /></svg>
      {/* tường bao gạch block */}<Gach x={-200} y={760} w={w0 + 200} h={480} c={tuong} v={chieu ? "#8E6478" : "#4A4676"} cao={56} /><Gach x={w1} y={760} w={620} h={480} c={tuong} v={chieu ? "#8E6478" : "#4A4676"} cao={56} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-190 + i * 116 + (i > 5 ? 0 : 0)} 760 l12 -34 l14 24 l12 -34 l10 44Z`} fill="#8AD0C0" stroke={LN} strokeWidth={5} opacity={-190 + i * 116 > w0 - 40 && -190 + i * 116 < w1 ? 0 : 0.9} />)}
      {[w0 - 30, w1 + 30].map((x) => <g key={x}><rect x={x - 46} y={640} width={92} height={610} fill={chieu ? "#C8B0B0" : BT} stroke={LN} strokeWidth={10} /><P d={`M${x - 62} 640 h124 v-34 h-124Z`} f="#A8322A" w={8} /></g>)}
      {!has("khongBien") && <g><R x={w0 - 76} y={470} w={w1 - w0 + 152} h={104} f="#7A1E1A" k={10} r={8} /><Chu x={540} y={540} s={56} b={900} a="middle" c="#FFE08A" w={290}>LINH ĐIỆN</Chu><path d={`M${w0 - 30} 574 V610 M${w1 + 30} 574 V610`} stroke={LN} strokeWidth={14} /></g>}
      <San y={1200} c={chieu ? "#C89C94" : TIM} />
      {/* cánh cổng sắt: kéo từ trái sang, chừa khe bên phải */}{[LN, "#5AA8A0"].map((c, i) => <g key={c} stroke={c} strokeWidth={i ? 13 : 26} fill="none"><path d={`M${xT - 200} 690 H${xT} V1226 H${xT - 200}Z M${xT - 200} 860 H${xT} M${xT - 200} 1040 H${xT}`} />{[40, 80, 120, 160].map((a) => <path key={a} d={`M${xT - 200 + a} 690 V1226`} strokeWidth={i ? 7 : 17} />)}</g>)}
      {has("giay") && <g transform={`translate(${khep ? xT - 100 : 210} 930) rotate(-3)`}><To1 /></g>}
      <Day d={[-60, 640, 370, 650]} vo={50} n={7} tat={has("tatDen") || chieu} /><Day d={[710, 650, 1140, 620]} vo={50} n={7} tat={has("tatDen") || chieu} />
      {has("vs") && <g><Ng who="vs1" x={khep ? 330 : 290} y={1420} size={760} e="determined" p={has("bao") ? "hold" : "idle"} seed={2} /><Ng who="vs2" x={khep ? 830 : 800} y={1430} size={750} e="determined" flip p={has("bao") ? "hold" : "idle"} seed={5} />{has("bao") && [[350, 1390], [812, 1400]].map(([x, y], i) => <Bao key={i} x={x} y={y} s={0.72} />)}</g>}
      {has("hang") && <g><Lung y={1720} size={640} n={4} seed={2} loc="brightness(0.72) saturate(0.85)" x0={60} x1={1020} /><Lung y={1960} size={760} n={4} seed={6} loc="brightness(0.55) saturate(0.85)" x0={-60} x1={1140} /></g>}
      {has("dam") && <g><Mat y={1330} size={520} n={6} seed={2} e={has("nhin") ? ["surprised", "neutral"] : ["sad", "neutral", "sad"]} x0={-50} x1={1130} loc="brightness(0.74) saturate(0.9)" /><Mat y={1420} size={580} n={5} seed={5} e={has("nhin") ? ["surprised", "sad"] : ["sad", "neutral"]} x0={-40} x1={1120} loc="brightness(0.9)" may={has("may")} /></g>}
      {has("cui") && <g><Mat y={1400} size={600} n={4} seed={1} e={["sad"]} p="bow" x0={0} x1={1080} loc="brightness(0.72) saturate(0.85)" /><Mat y={1640} size={760} n={3} seed={5} e={["sad"]} p="bow" x0={-20} x1={1100} /></g>}
      {has("den") && <g><defs><radialGradient id={id}><stop offset="0%" stopColor="#FFF6D0" stopOpacity={0.55} /><stop offset="100%" stopColor="#FFF6D0" stopOpacity={0} /></radialGradient></defs><ellipse cx={540} cy={1150} rx={560} ry={560} fill={`url(#${id})`} /></g>}
      </g><Oi k={chieu ? 0.25 : 0.45} /></g>
  );
};
/** tờ giấy HOÀN LỘC, gốc = giữa, 260 × 330 */
const To1: React.FC = () => <g><R x={-130} y={-165} w={260} h={330} f="#FFF2C0" k={9} /><rect x={-114} y={-149} width={228} height={298} fill="none" stroke="#C8281E" strokeWidth={6} /><Chu x={0} y={-62} s={62} b={900} a="middle" c="#C8281E" w={196}>HOÀN LỘC</Chu><Chu x={0} y={4} s={29} b={700} a="middle" w={196}>Lộc Thánh gửi lại</Chu><Chu x={0} y={46} s={29} b={700} a="middle" w={196}>để làm việc Thánh</Chu><path d="M-70 100 H70" stroke="#C8281E" strokeWidth={6} /></g>;
/** bao tải đựng tiền: gốc = giữa đáy, rộng ~300 cao ~300 */
export const Bao: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g transform="translate(0 -262)"><Dong x={0} y={20} w={230} h={60} n={12} s={0.8} /></g><P d="M-140 -262 Q-176 -120 -150 0 H150 Q176 -120 140 -262 Q70 -232 0 -238 Q-70 -232 -140 -262Z" f="#C8B48A" w={10} /><path d="M-140 -262 Q-70 -232 0 -238 Q70 -232 140 -262" stroke="#8A7448" strokeWidth={8} fill="none" /><path d="M-110 -180 Q-120 -90 -104 -20 M100 -190 Q116 -90 100 -20" stroke="#8A7448" strokeWidth={7} fill="none" /></g>;

/* ---------- 6. Nhóm giữ tay ở cổng (vẽ sẵn người để ảnh bìa có người) ---------- */
const Giu: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), gan = has("gan");
  return gan ? <g><g transform="translate(-160 -290) scale(1.3)"><Cong variant="khep" /></g><Quang x={540} y={760} r={760} k={0.7} c="#FFD0A0" /><NhomGiu x={450} y={1960} size={1190} noi={has("noi")} /><Oi k={0.35} /></g>
    : <g><Cong variant="khep dam nhin" /><NhomGiu x={500} y={1660} size={830} noi={has("noi")} buong={has("buong")} />{has("be") && <g transform={`translate(${Math.sin(f / 4) * 3} 0)`}><Ng who="bong" x={880} y={1760} size={640} p="hug" e="cry" flip seed={2} /></g>}<Oi k={0.3} /></g>;
};

export const SAN_BG: Record<string, BgTap> = {
  tungLocSan: { label: "Sân điện đêm tung lộc nhìn chếch lên thềm: ban Cậu Đôi ba bậc xanh, xương mái chưa ngói, đèn quay phim; người trên thềm x≈0.65 y≈1210, dưới sân y≈1720", variants: { dam: "đám đông quay lưng giơ máy", im: "hàng khách quay lưng đứng im", mayKhach: "khách giơ điện thoại quay", cung: "hai hầu dâng ngồi hai bên", tien: "mưa tiền", day: "tiền dày", roi: "vài tờ lác đác", tat: "đèn quay đã tắt", khongDen: "không có đèn quay", motDen: "chỉ một đèn", homGoc: "hòm quỹ rỗng mở nắp ở góc trái", hom: "áp vào hòm quỹ rỗng", gan: "áp vào thềm và ban thờ", matHeo: "ban không có đôi hèo", khongTrang: "không trăng" }, render: (v) => <SanDien variant={v} /> },
  tungLocHau: { label: "Chiếu ngự nhìn ngang dọc ban thờ bậc, khách đứng ngoài hàng cột; thanh đồng x≈0.45 y≈1610", variants: { cv: "cung văn ngồi cạnh chiếu", lang: "mọi người ngơ ngác", loa: "loa thùng bên trái đang phát to", trong: "không hầu dâng", gan: "áp gần" }, render: (v) => <Hau variant={v} /> },
  tungLocTroi: { label: "Ngửa mặt nhìn lên xương mái chưa ngói, trời sao", variants: { tay: "rừng tay giơ lên", it: "ít tiền", vang: "không tiền, chỉ trời với sao" }, render: (v) => <NgTroi variant={v} /> },
  tungLocCao: { label: "Từ trên cao nhìn thẳng xuống sân đông người, tiền bay", variants: { vuot: "có bà Vượt và bé Bống ở giữa", ba: "tờ tiền của bà lượn ba vòng, ba lần về chân bà", dep: "dép rơi" }, render: (v) => <Cao variant={v} /> },
  tungLocCong: { label: "Từ trong sân nhìn ra cổng, chỉ có một cửa; người đứng y≈1720", variants: { chieu: "lúc hừng đông, trước đêm hầu", khep: "cánh sắt đã khép, chừa một khe", dong: "cánh sắt đang kéo lại", giay: "tờ giấy HOÀN LỘC", vs: "hai bảo vệ hai bên", bao: "bảo vệ cầm bao tiền", hang: "hàng người quay lưng chờ ra", dam: "đám đông quay mặt về phía mình", nhin: "đám đông sững sờ", may: "đám đông giơ máy", cui: "người ta cúi mặt", den: "quầng đèn pin", tatDen: "dây đèn tắt", khongBien: "không biển", gan: "áp gần" }, render: (v) => <Cong variant={v} /> },
  tungLocGiu: { label: "Bà Vượt giơ tờ tiền, hai bảo vệ giữ hai bên (người vẽ sẵn)", variants: { gan: "cận nửa người", noi: "bà đang gào", be: "bé Bống khóc bên cạnh", buong: "hai người đã buông tay" }, render: (v) => <Giu variant={v} /> },
};
export { Day, Vong };
