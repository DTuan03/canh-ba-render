import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { BaCuDi, BaCuLung, BatNuoc, CocTien, FONT_NT, GAM, GAM_D, LN, MatBaCu, Net, Non, VANG, clampNT, ntId } from "./NoiTrungDo";
import { NOI_TRUNG_CAN, NoiTrungCan } from "./SceneryNoiTrungCan";

/* "Cô đồng nói trúng cả chuyện chỉ hai vợ chồng biết" · loạt Buôn thần bán thánh · 15/12/2026. Mọi khóa có tiền tố noiTrung.
 * Vật chứng: vách ván cũ (khe sáng) thành tường gạch, bát nước, tấm ảnh bé răng sún, nón lá quai đỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/** hình chữ nhật có viền */
export const B: React.FC<{ x: number; y: number; w: number; h: number; c: string; r?: number; sw?: number; op?: number; rot?: number }> = ({ x, y, w, h, c, r = 0, sw = 5, op, rot }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={c} stroke={sw ? LN : "none"} strokeWidth={sw} opacity={op} transform={rot ? `rotate(${rot} ${x + w / 2} ${y + h / 2})` : undefined} />
);
export const T: React.FC<{ x: number; y: number; s: number; c?: string; w?: number; len?: number; a?: "start" | "middle"; rot?: number; children: React.ReactNode }> = ({ x, y, s, c = LN, w = 800, len, a = "middle", rot, children }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontFamily={FONT_NT} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} {...(len ? { textLength: len, lengthAdjust: "spacingAndGlyphs" as const } : {})}>{children}</text>
);
/** quầng sáng màu tùy ý */
export const Sang: React.FC<{ x: number; y: number; r: number; c?: string; k?: number; nhay?: boolean }> = ({ x, y, r, c = "#FFC46A", k = 0.6, nhay }) => {
  const f = useCurrentFrame();
  const id = ntId("sg", `${Math.round(x)}_${Math.round(y)}_${Math.round(r)}_${c}`);
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs><radialGradient id={id}><stop offset="0%" stopColor={c} stopOpacity={k} /><stop offset="35%" stopColor={c} stopOpacity={k * 0.45} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
      <circle cx={x} cy={y} r={r * (nhay ? 1 + Math.sin(f / 3.1) * 0.04 + Math.sin(f / 7) * 0.04 : 1)} fill={`url(#${id})`} />
    </g>
  );
};
export const Doc: React.FC<{ id: string; c: string[] }> = ({ id, c }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={`${(i * 100) / (c.length - 1)}%`} stopColor={k} />)}</linearGradient>
);
export const MuaNT: React.FC<{ n?: number; c?: string; op?: number }> = ({ n = 90, c = "#C2D6EA", op = 0.5 }) => {
  const f = useCurrentFrame();
  return <g opacity={op}>{Array.from({ length: n }).map((_, i) => { const y = ((f * (40 + (i % 5) * 7) + i * 223) % 2100) - 120; const x = ((i * 139 + f * 3) % 1180) - 40; return <line key={i} x1={x} y1={y} x2={x - 16} y2={y + 74 + (i % 3) * 20} stroke={c} strokeWidth={2.5 + (i % 3)} strokeLinecap="round" opacity={0.35 + (i % 4) * 0.2} />; })}</g>;
};
const Bui: React.FC<{ n?: number; c?: string; y0?: number; y1?: number }> = ({ n = 22, c = "#FFE9B8", y0 = 300, y1 = 1500 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={(i * 197 + Math.sin(f / 40 + i) * 40 + 1080) % 1080} cy={y0 + ((i * 331 - f * (0.5 + (i % 3) * 0.3) + 90000) % (y1 - y0))} r={2 + (i % 3)} fill={c} opacity={0.25 + 0.2 * Math.sin(f / 18 + i)} />)}</g>;
};

/** ngọn nến: gốc = chân nến; ngả: độ nghiêng lửa */
const Nen: React.FC<{ x: number; y: number; h?: number; nga?: number; i?: number }> = ({ x, y, h = 90, nga = 0, i = 0 }) => {
  const f = useCurrentFrame() + i * 13;
  const fl = 1 + Math.sin(f / 2.4) * 0.12 + Math.sin(f / 5.3) * 0.08;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-26 0 h52 l-8 -14 h-36Z" fill="#B98A34" stroke={LN} strokeWidth={4} />
      <rect x={-12} y={-14 - h} width={24} height={h} fill="#C83A34" stroke={LN} strokeWidth={4} />
      <path d={`M-12 ${-14 - h} q4 20 8 4 q4 26 8 2 q4 12 8 -6Z`} fill="#F0857A" />
      <g transform={`translate(0 ${-14 - h}) rotate(${nga + Math.sin(f / 4) * 3})`}>
        <path d={`M0 0 Q-17 ${-22 * fl} 0 ${-64 * fl} Q17 ${-22 * fl} 0 0Z`} fill="#FFB23E" />
        <path d={`M0 -2 Q-8 ${-14 * fl} 0 ${-34 * fl} Q8 ${-14 * fl} 0 -2Z`} fill="#FFF3B8" />
      </g>
      <Sang x={0} y={-50 - h} r={150} k={0.42} nhay />
    </g>
  );
};

/** mâm tiền lễ */
export const MamTien: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={40} rx={230} ry={40} fill="#000" opacity={0.4} />
    {[[-86, -34, "#8FB48A"], [86, -32, "#C98A86"], [0, -46, "#7FA6C4"], [-48, -92, "#C98A86"], [54, -94, "#8FB48A"], [2, -146, "#D4B36A"]].map(([cx, cy, c], i) => <CocTien key={i} x={cx as number} y={cy as number} s={0.8} rot={(i % 2 ? 4 : -5)} c={c as string} />)}
    <path d="M-230 0 Q0 60 230 0 L190 46 Q0 88 -190 46Z" fill="#C8952E" stroke={LN} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-212 14 Q0 70 212 14" stroke="#F4D684" strokeWidth={7} fill="none" />
  </g>
);

/* ================= A. ĐIỆN CÔ LỆ ================= */
const Dien: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const toi = has("toi");
  const le = has("le");
  const id = ntId("dien", variant);
  const nga = has("nga") ? interpolate(f, [8, 34], [0, -58], clampNT) : has("ngaSan") ? -58 : 0;
  const bong = has("bong") ? interpolate(f, [20, 66], [0, 1], clampNT) : has("bongSan") ? 1 : 0;
  return (
    <g>
      <defs>
        <Doc id={`${id}t`} c={toi ? ["#150A1A", "#1E1024", "#100812"] : ["#3A0A1C", "#6E1428", "#4A0E22"]} />
        <Doc id={`${id}s`} c={toi ? ["#1A1018", "#0C070C"] : ["#7A2A1E", "#3A100E"]} />
        <Doc id={`${id}r`} c={toi ? ["#2A1634", "#180C1E"] : [GAM, GAM_D]} />
      </defs>
      <rect width={W} height={H} fill={`url(#${id}t)`} />
      {/* giấy dán tường hoa sen chìm */}
      {Array.from({ length: 40 }).map((_, i) => { const x = 60 + (i % 5) * 240 + (Math.floor(i / 5) % 2) * 120; const y = 300 + Math.floor(i / 5) * 125; return <path key={i} d={`M${x} ${y} q-26 -14 -20 -38 q16 6 20 24 q4 -18 20 -24 q6 24 -20 38Z`} fill="none" stroke={toi ? "#3A2440" : "#A83A44"} strokeWidth={3} opacity={0.45} />; })}
      {/* trần căng vải xếp nếp, chùm đèn quả nhót đỏ */}
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M540 -40 L${-60 + i * 86} 250 L${26 + i * 86} 250Z`} fill={i % 2 ? (toi ? "#2A0F1C" : "#A01C26") : (toi ? "#200A16" : "#7C121E")} stroke={LN} strokeWidth={3} />)}
      <path d={`M-20 250 ${Array.from({ length: 10 }).map((_, i) => `q55 70 110 0`).join(" ")} V210 H-20Z`} fill={toi ? "#32141E" : "#B8242C"} stroke={LN} strokeWidth={5} />
      {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${-20 + i * 110} 252 v34 m-7 0 h14 l4 26 h-22Z`} fill={toi ? "#5A4420" : VANG} stroke={LN} strokeWidth={3} />)}
      {/* khám thờ: gương đồng phủ khăn đỏ, không tượng */}
      <path d="M268 420 Q540 320 812 420 L812 470 L268 470Z" fill={toi ? "#3A2414" : "#A8742A"} stroke={LN} strokeWidth={6} />
      <B x={290} y={460} w={500} h={560} c={toi ? "#1E0E12" : "#5A1418"} sw={7} />
      <B x={322} y={492} w={436} h={500} c={toi ? "#140A10" : "#2E0A12"} sw={5} />
      {[300, 752].map((x) => <g key={x}><B x={x - 10} y={460} w={46} h={560} c={toi ? "#4A3418" : "#C08A30"} />{[520, 620, 720, 820, 920].map((y) => <path key={y} d={`M${x + 12} ${y - 30} q-20 24 0 46 q20 -22 0 -46Z`} fill={toi ? "#2E1E0E" : "#8A1A1E"} stroke={LN} strokeWidth={3} />)}</g>)}
      <B x={372} y={352} w={336} h={78} c={toi ? "#2A1210" : "#8A1218"} r={6} sw={6} /><T x={540} y={410} s={52} c={toi ? "#7A6030" : "#F6D68A"} w={900}>LINH ỨNG</T>
      <circle cx={540} cy={660} r={124} fill={toi ? "#5A4A30" : "#B88A3E"} stroke={LN} strokeWidth={7} /><circle cx={540} cy={660} r={100} fill={toi ? "#4A4438" : "#E8CE8A"} stroke={toi ? "#2E2818" : "#8A6224"} strokeWidth={8} />
      <path d="M470 610 Q500 580 548 580" stroke="#fff" strokeWidth={12} opacity={toi ? 0.15 : 0.6} fill="none" strokeLinecap="round" />
      <path d="M400 560 Q540 500 680 560 Q690 640 660 690 Q640 600 540 590 Q440 600 420 690 Q390 640 400 560Z" fill={toi ? "#4A1218" : "#D2302C"} stroke={LN} strokeWidth={5} />
      {!toi && <Sang x={540} y={660} r={360} c="#FFB25A" k={0.5} nhay />}
      {[386, 694].map((x, i) => <g key={x}><path d={`M${x - 22} 880 q-18 -50 8 -80 h28 q26 30 8 80Z`} fill={toi ? "#2E3A5A" : "#4A6EB4"} stroke={LN} strokeWidth={5} />{[-34, 0, 34].map((d, k) => <path key={d} d={`M${x} 800 Q${x + d * 0.4} 760 ${x + d} ${728 - (k % 2) * 34}`} stroke={toi ? "#2A4030" : "#4E8A58"} strokeWidth={6} fill="none" />)}{[-34, 0, 34].map((d, k) => <ellipse key={d} cx={x + d} cy={720 - (k % 2) * 34} rx={20} ry={26} fill={toi ? "#6A4A58" : ["#F59AB0", "#FFE0E6", "#F07A98"][(k + i) % 3]} stroke={LN} strokeWidth={4} />)}</g>)}
      {/* màn gấm hai bên khám */}
      {[-1, 1].map((k) => <g key={k} transform={k > 0 ? "translate(1080 0) scale(-1 1)" : undefined}>
        <path d="M228 300 Q330 420 306 720 Q300 900 240 1210 L150 1210 L160 300Z" fill={`url(#${id}r)`} stroke={LN} strokeWidth={6} />
        <path d="M196 310 Q240 620 190 1200 M262 360 Q290 620 222 1000" stroke={toi ? "#3E2650" : "#8A4AA4"} strokeWidth={6} fill="none" opacity={0.8} />
        <path d="M152 860 Q220 892 284 846 L280 884 Q220 926 152 896Z" fill={toi ? "#6A5228" : VANG} stroke={LN} strokeWidth={5} /><path d="M222 900 v54 m-10 0 h20 l6 60 h-32Z" fill={toi ? "#6A5228" : VANG} stroke={LN} strokeWidth={4} />
      </g>)}
      {/* kệ lễ bên trái: hộp bánh, thùng bia, trà, phong bì */}
      <B x={-20} y={640} w={196} h={14} c="#5A3418" /><B x={-20} y={860} w={196} h={14} c="#5A3418" /><B x={-20} y={1080} w={196} h={14} c="#5A3418" />
      {[[4, 560, 84, 80, "#D83A34"], [92, 580, 70, 60, "#E8A93A"], [0, 770, 104, 90, "#2E7A4E"], [108, 800, 56, 60, "#D83A34"], [14, 990, 130, 90, "#C8A04A"]].map(([x, y, w, h, c], i) => <g key={i} opacity={toi ? 0.45 : 1}><B x={x as number} y={y as number} w={w as number} h={h as number} c={c as string} sw={4} /><path d={`M${(x as number) + 8} ${(y as number) + (h as number) / 2} h${(w as number) - 16}`} stroke="#FFF1C8" strokeWidth={7} opacity={0.7} /></g>)}
      {/* cửa hông bên phải, rèm hạt */}
      <B x={878} y={560} w={190} h={650} c={toi ? "#0E0A14" : "#16202E"} sw={8} />
      {!toi && <g><circle cx={990} cy={660} r={30} fill="#E8EEF4" opacity={0.8} /><path d="M886 1000 q50 -80 90 -20 q40 -60 84 0 V1200 H886Z" fill="#0E1A18" /></g>}
      {Array.from({ length: 11 }).map((_, i) => { const x = 890 + i * 17; const dx = Math.sin(f / 16 + i * 0.5) * 5 + (has("nga") || has("ngaSan") ? -16 : 0); return <path key={i} d={`M${x} 566 Q${x + dx * 0.4} 780 ${x + dx} ${980 + (i % 3) * 30}`} stroke={["#C84A5A", "#E5B64C", "#6AA0B8"][i % 3]} strokeWidth={7} strokeDasharray="2 13" strokeLinecap="round" fill="none" opacity={toi ? 0.3 : 0.9} />; })}
      {/* bóng bà cụ đội nón hắt lên khám (không phải bóng cô Lệ) */}
      {bong > 0 && (
        <g opacity={bong * 0.74} transform={`translate(${738 + Math.sin(f / 22) * 7} 1216) scale(2.05)`} style={{ filter: "blur(3px)" }}>
          <path d="M-130 0 Q-134 -96 -74 -150 Q-40 -214 14 -206 Q74 -190 96 -110 Q112 -50 116 0Z" fill="#0A0410" />
          <ellipse cx={-30} cy={-214} rx={40} ry={46} fill="#0A0410" /><path d="M-40 -330 L72 -208 Q-40 -186 -150 -226Z" fill="#0A0410" transform="rotate(-8 -40 -240)" />
        </g>
      )}
      {/* đèn nhót đỏ */}
      {!toi && [110, 320, 760, 970].map((x, i) => <g key={x}><path d={`M${x} 286 v30`} stroke={LN} strokeWidth={5} /><path d={`M${x} 316 q-22 26 0 60 q22 -34 0 -60Z`} fill="#FF6A4A" stroke={LN} strokeWidth={4} /><Sang x={x} y={350} r={170} c="#FF5A3A" k={0.4 + 0.06 * Math.sin(f / 7 + i)} /></g>)}
      {/* bục ngồi trải nhung, nền chiếu hoa */}
      <rect y={1208} width={W} height={140} fill={toi ? "#2A1020" : "#8E1A2C"} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 100 - 10} 1216 L${i * 108 - 50} 1340`} stroke={toi ? "#3A1A2C" : "#B43A44"} strokeWidth={4} opacity={0.6} />)}
      <rect y={1342} width={W} height={60} fill={toi ? "#3A2412" : "#8A5422"} stroke={LN} strokeWidth={6} /><path d={`M0 1372 H${W}`} stroke={toi ? "#5A4020" : VANG} strokeWidth={6} strokeDasharray="34 14" />
      <rect y={1400} width={W} height={520} fill={`url(#${id}s)`} />
      <path d="M-40 1920 L130 1430 H950 L1120 1920Z" fill={toi ? "#3A3024" : "#C7A060"} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={160 + i * 63} y1={1430} x2={i * 94 - 20} y2={1920} stroke={toi ? "#2A2218" : "#A07A3E"} strokeWidth={4} />)}
      <path d="M30 1880 L176 1456 H904 L1050 1880" fill="none" stroke={toi ? "#4A2020" : "#B8342E"} strokeWidth={12} />
      {/* nến hai bên bục */}
      {(le ? [[196, 1336, 130], [268, 1330, 96], [336, 1338, 70], [748, 1338, 70], [816, 1330, 96], [886, 1336, 130]] : toi ? [] : [[248, 1334, 80], [836, 1334, 80]]).map(([x, y, h], i) => <Nen key={i} x={x} y={y} h={h} nga={nga} i={i} />)}
      {/* ghế nhỏ kê bát, bát nước */}
      <path d="M430 1508 H650 L634 1560 H446Z" fill={toi ? "#2E1A10" : "#6A3018"} stroke={LN} strokeWidth={6} /><path d="M452 1560 L440 1640 M628 1560 L640 1640" stroke={LN} strokeWidth={22} /><path d="M452 1560 L440 1640 M628 1560 L640 1640" stroke={toi ? "#2E1A10" : "#6A3018"} strokeWidth={12} />
      {has("up") ? (
        <g transform="translate(540 1500) scale(0.62 -0.62) translate(0 -228)"><path d="M-76 186 L76 186 L66 222 L-66 222Z" fill="#8A8890" stroke={LN} strokeWidth={7} /><path d="M-204 0 Q-190 140 -76 190 L76 190 Q190 140 204 0Z" fill="#A8A6AE" stroke={LN} strokeWidth={8} /><path d="M-190 52 Q0 108 190 52" stroke="#3C5FA8" strokeWidth={6} fill="none" /></g>
      ) : <BatNuoc x={540} y={1378} s={0.62} rung={has("rung") || has("soi") ? 1 : 0} soi={has("soi")} can={has("can")} sang={has("soi") ? 2.4 : 1} />}
      {has("soi") && <Sang x={540} y={1370} r={520} c="#7FE6F6" k={0.42} nhay />}
      {le && <MamTien x={236} y={1520} s={0.72} />}
      {le && <g><path d="M770 1470 L900 1470 L886 1530 H784Z" fill="#C8952E" stroke={LN} strokeWidth={5} />{[[796, 1452], [836, 1444], [876, 1452], [816, 1418], [856, 1418]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={24} fill={["#E8862E", "#D83A34", "#E8B83A"][i % 3]} stroke={LN} strokeWidth={4} />)}</g>}
      {/* khói trầm */}
      {!toi && Array.from({ length: 6 }).map((_, i) => { const t = ((f + i * 34) % 200) / 200; return <ellipse key={i} cx={540 + Math.sin(f / 26 + i * 2) * 120 + nga * t * 4} cy={880 - t * 640} rx={50 + t * 130} ry={18 + t * 40} fill="#F0D8D0" opacity={0.1 * (1 - t)} />; })}
      {toi && <g><path d="M878 560 L1068 560 L760 1920 L240 1920Z" fill="#8FB0E0" opacity={0.1} /><Bui c="#B8C8F0" /></g>}
      {toi && <rect width={W} height={H} fill="#05030A" opacity={0.22} />}
    </g>
  );
};

/* ================= B. CỬA HÔNG (Hằng đứng nép) ================= */
const CuaHong: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><Doc id="nt-ch1" c={["#3A0A1C", "#7A1A2E", "#3A0E1E"]} /><Doc id="nt-ch2" c={["#0E1A34", "#26406A", "#12202E"]} /></defs>
      <rect width={W} height={H} fill="url(#nt-ch1)" />
      <B x={190} y={150} w={700} h={1560} c="#5A2E18" sw={9} /><rect x={240} y={200} width={600} height={1510} fill="url(#nt-ch2)" stroke={LN} strokeWidth={7} />
      {/* sân đêm: trăng, dây phơi, xe máy khách */}
      <circle cx={680} cy={400} r={72} fill="#F2EFDC" /><Sang x={680} y={400} r={330} c="#BFD6FF" k={0.5} />
      <path d="M240 900 q90 -130 170 -30 q60 -90 140 0 q70 -110 150 -20 q60 -70 140 10 V1200 H240Z" fill="#0E1C24" />
      <path d="M240 700 Q540 770 840 690" stroke="#0A1018" strokeWidth={6} fill="none" />{[330, 450, 600, 730].map((x, i) => <path key={x} d={`M${x} ${722 + (i % 2) * 14} h70 l${6 + Math.sin(f / 14 + i) * 5} 110 h-80Z`} fill={["#2E4058", "#4A3A58", "#22384A", "#3A4A5A"][i]} stroke="#0A1018" strokeWidth={4} />)}
      <rect x={240} y={1190} width={600} height={520} fill="#2A3444" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M240 ${1230 + i * 96} H840`} stroke="#1C2432" strokeWidth={5} />)}
      {/* rèm hạt vén hai bên */}
      {Array.from({ length: 22 }).map((_, i) => { const t = i / 21; const goc = 250 + t * 580; const het = i < 11 ? 244 + i * 9 : 836 - (21 - i) * 9; const sw = Math.sin(f / 15 + i * 0.6) * 9 - 12; return <path key={i} d={`M${goc} 206 Q${(goc + het) / 2 + sw} 700 ${het + sw} ${1180 + (i % 4) * 50}`} stroke={["#E2586A", VANG, "#6FB0CC"][i % 3]} strokeWidth={13} strokeDasharray="3 22" strokeLinecap="round" fill="none" />; })}
      <B x={190} y={150} w={700} h={56} c="#7A4220" sw={7} /><path d="M420 120 h240 l-20 90 h-200Z" fill="#C0281E" stroke={LN} strokeWidth={6} /><T x={540} y={186} s={52} c="#FBE29A" w={900}>PHÚC</T>
      {/* tường gấm, bóng nến ngả */}
      <path d="M0 0 H150 Q196 700 110 1710 H0Z" fill={GAM} stroke={LN} strokeWidth={7} /><path d="M60 0 Q96 800 40 1700 M112 0 Q146 760 84 1700" stroke="#8A4AA4" strokeWidth={7} fill="none" />
      <rect y={1700} width={W} height={220} fill="#5A1A1A" stroke={LN} strokeWidth={7} /><path d="M0 1760 H1080 M0 1840 H1080" stroke="#7A2A26" strokeWidth={6} />
      <B x={910} y={1150} w={170} h={30} c="#8A5422" />{[950, 1020].map((x, i) => <Nen key={x} x={x} y={1150} h={120} nga={-50} i={i} />)}
      <B x={930} y={420} w={120} h={170} c="#E8DCC0" /><path d="M948 460 h84 M948 490 h70 M948 520 h84 M948 550 h50" stroke="#8A1A1E" strokeWidth={7} />
      <Sang x={980} y={1000} r={620} c="#FF9A4A" k={0.4} nhay />
    </g>
  );
};

/* ================= C. NHÀ HAI VỢ CHỒNG, nhìn ngoài ================= */
const NhaNgoai: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const chieu = has("chieu");
  return (
    <g>
      <defs><Doc id={ntId("nn", variant)} c={chieu ? ["#F2A66A", "#F8D8A0"] : ["#6FB6DE", "#D9F0F0"]} /></defs>
      <rect width={W} height={1200} fill={`url(#${ntId("nn", variant)})`} />
      {[[160, 240, 1], [720, 170, 1.3], [480, 330, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${((x + f * 0.35) % 1300) - 100} ${y}) scale(${s})`} fill="#fff" opacity={0.85}><ellipse rx={110} ry={34} /><ellipse cx={-46} cy={-22} rx={52} ry={34} /><ellipse cx={34} cy={-32} rx={62} ry={42} /></g>)}
      {/* núi đá vôi Ninh Bình xa xa */}
      <path d="M0 820 Q40 600 120 610 Q170 470 250 640 Q320 560 360 760 L420 800 Q470 590 540 620 Q610 500 680 700 Q760 620 800 780 Q880 560 960 640 Q1040 590 1080 740 V1000 H0Z" fill={chieu ? "#B07A78" : "#7FA8A8"} opacity={0.8} />
      <path d="M0 900 q120 -60 260 -20 q160 -60 300 0 q180 -50 520 -10 V1200 H0Z" fill={chieu ? "#8A7A4A" : "#6FA25E"} />
      {/* cột điện, dây */}
      <path d="M930 300 V1200" stroke={LN} strokeWidth={30} /><path d="M930 300 V1200" stroke="#A8A49C" strokeWidth={20} /><path d="M860 360 H1000 M0 420 Q460 520 890 366 M970 366 Q1030 400 1080 400 M0 470 Q460 560 890 376" stroke={LN} strokeWidth={6} fill="none" />
      {/* nhà mái bằng */}
      <B x={150} y={640} w={740} h={580} c="#F0D89A" sw={8} />
      <path d="M760 644 L886 644 V1216 H820Z" fill="#000" opacity={0.08} />
      <B x={120} y={590} w={800} h={60} c="#C8584A" sw={8} /><path d="M130 620 H910" stroke="#F0A08C" strokeWidth={8} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${166 + i * 64} 590 v-58 q16 -18 32 0 v58`} fill="#FBF3DC" stroke={LN} strokeWidth={5} />)}<B x={140} y={512} w={760} h={26} c="#FBF3DC" />
      <path d="M700 512 v-90 h130 v90" fill="#9CC4D4" stroke={LN} strokeWidth={6} /><path d="M690 424 h150" stroke={LN} strokeWidth={14} />
      {/* nửa trái: gian chữa xe */}
      <B x={190} y={770} w={320} h={450} c="#3E4650" sw={7} /><B x={180} y={700} w={340} h={80} c="#2E6EA8" r={8} sw={6} /><T x={350} y={758} s={54} c="#FFF6D8" w={900}>SỬA XE</T>
      <B x={212} y={810} w={120} h={14} c="#8A8F98" sw={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${226 + i * 28} 826 v${40 + (i % 2) * 22}`} stroke="#C8CED6" strokeWidth={9} strokeLinecap="round" />)}
      {[[450, 880], [462, 960]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={44} fill="#22242A" stroke={LN} strokeWidth={5} /><circle cx={x} cy={y} r={20} fill="#5A626C" stroke={LN} strokeWidth={4} /></g>)}
      <g transform="translate(330 1190)"><circle cx={-88} cy={0} r={46} fill="none" stroke={LN} strokeWidth={20} /><circle cx={96} cy={0} r={46} fill="none" stroke={LN} strokeWidth={20} /><circle cx={-88} cy={0} r={46} fill="none" stroke="#5A5E66" strokeWidth={8} /><circle cx={96} cy={0} r={46} fill="none" stroke="#5A5E66" strokeWidth={8} /><path d="M-88 0 L-40 -80 H40 L96 0 L10 -8Z" fill="#C83A34" stroke={LN} strokeWidth={6} /><path d="M-70 -92 Q-20 -112 34 -88" stroke={LN} strokeWidth={20} strokeLinecap="round" /><path d="M54 -80 L74 -140 L50 -150" stroke={LN} strokeWidth={10} fill="none" /></g>
      {/* nửa phải: cửa, cửa sổ hoa sắt, sạp rau */}
      <B x={560} y={790} w={130} h={430} c="#7A4E2E" sw={7} /><B x={574} y={806} w={102} h={180} c="#9A6A3E" sw={4} /><circle cx={672} cy={1020} r={9} fill={VANG} stroke={LN} strokeWidth={3} />
      <B x={724} y={800} w={140} h={170} c="#4A7A8A" sw={7} />{[744, 772, 800, 828, 856].map((x) => <path key={x} d={`M${x - 6} 800 v170`} stroke="#F4F0E4" strokeWidth={6} />)}<path d="M724 884 h140" stroke="#F4F0E4" strokeWidth={6} />
      <path d="M690 1010 L900 1010 L930 1070 H660Z" fill="#E86A4A" stroke={LN} strokeWidth={6} />{[0, 1, 2].map((i) => <path key={i} d={`M${716 + i * 74} 1010 l-14 60 h40 l8 -60Z`} fill="#FFF3DC" />)}
      <B x={676} y={1140} w={240} h={26} c="#9A6A3E" /><path d="M694 1166 V1220 M898 1166 V1220" stroke={LN} strokeWidth={14} />
      {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={694 + i * 19} cy={1126 - (i % 3) * 12} rx={22} ry={26} fill={["#5FA84A", "#8AC45A", "#3E8A46", "#E8683A"][i % 4]} stroke={LN} strokeWidth={4} transform={`rotate(${(i % 3) * 18 - 18} ${694 + i * 19} ${1126})`} />)}
      {/* cây mít, bụi hoa giấy */}
      <path d="M44 1220 Q60 900 40 620 L86 620 Q100 900 112 1220Z" fill="#6A4A30" stroke={LN} strokeWidth={6} />
      {[[0, 560, 110], [90, 480, 120], [40, 640, 90], [150, 590, 76]].map(([x, y, r], i) => <circle key={i} cx={x + Math.sin(f / 30 + i) * 4} cy={y} r={r} fill={["#3E7A44", "#4E9450", "#356A3C", "#5CA458"][i]} stroke={LN} strokeWidth={6} />)}
      <ellipse cx={92} cy={800} rx={30} ry={44} fill="#9AA84A" stroke={LN} strokeWidth={5} />
      {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={900 + ((i * 53) % 190)} cy={1040 + ((i * 37) % 170)} r={22} fill={i % 3 ? "#E0508A" : "#4E9450"} stroke={LN} strokeWidth={3} />)}
      {/* sân gạch đỏ */}
      <rect y={1214} width={W} height={706} fill={chieu ? "#B8684A" : "#C87A5C"} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 ${1250 + i * i * 9 + i * 20} H1080`} stroke="#9A5238" strokeWidth={5} />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 96} 1218 L${540 + (i - 5) * 250} 1920`} stroke="#9A5238" strokeWidth={4} opacity={0.7} />)}
      <g transform="translate(930 1720)"><circle r={92} fill="#24262C" stroke={LN} strokeWidth={8} /><circle r={48} fill="#C87A5C" stroke={LN} strokeWidth={7} />{Array.from({ length: 14 }).map((_, i) => <path key={i} d="M-8 -84 l16 18" stroke="#4A4E58" strokeWidth={7} transform={`rotate(${i * 25.7})`} />)}</g>
      <path d="M40 1840 q50 -70 110 -20 q-10 50 -70 54Z" fill="#5FA84A" stroke={LN} strokeWidth={5} />
      <path d={`M1080 200 L500 1920 H1080Z`} fill="#FFF3C0" opacity={0.16} />
    </g>
  );
};

/* ================= D. TRONG NHÀ: bức tường gạch quét vôi xanh ================= */
const NhaTrong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const id = ntId("nt", variant);
  return (
    <g>
      <defs><Doc id={id} c={dem ? ["#24384A", "#3E5A66", "#2E4450"] : ["#9FC4E4", "#C2DCF0", "#86AED0"]} /></defs>
      <rect width={W} height={1280} fill={`url(#${id})`} />
      <path d="M0 0 H1080 V120 H0Z" fill={dem ? "#1E2E3A" : "#EEF3F6"} stroke={LN} strokeWidth={6} />
      {/* vôi bong, mạch gạch lấp ló */}
      {[[610, 420], [250, 1010], [820, 980]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y} q40 -34 90 -8 q50 10 34 60 q-20 50 -80 40 q-60 -20 -44 -92Z`} fill={dem ? "#6A4238" : "#C4705A"} stroke={dem ? "#1E2E3A" : "#6F98BC"} strokeWidth={5} /><path d={`M${x + 4} ${y + 28} h110 M${x + 50} ${y - 8} v36 M${x + 24} ${y + 28} v40`} stroke={dem ? "#A89A90" : "#EBD8C4"} strokeWidth={6} /></g>)}
      {/* đèn tuýp, quạt trần */}
      <B x={390} y={150} w={320} h={24} c={dem ? "#8A9AA0" : "#FFFFFF"} r={10} sw={4} />{!dem && <Sang x={550} y={164} r={440} c="#FFFFE8" k={0.4} />}
      {/* ảnh cưới, lịch, đồng hồ */}
      <g transform="rotate(-2 270 420)"><B x={130} y={290} w={290} h={230} c="#C8963E" r={6} sw={7} /><B x={152} y={312} w={246} h={186} c="#F6E6DA" sw={4} /><circle cx={230} cy={380} r={32} fill="#D8A47C" stroke={LN} strokeWidth={4} /><circle cx={314} cy={384} r={30} fill="#F0CCA8" stroke={LN} strokeWidth={4} /><path d="M198 376 q4 -40 34 -40 q32 2 32 40 q-30 -20 -66 0Z M284 384 q-4 -44 30 -46 q36 2 30 46 q-10 -26 -30 -26 q-22 0 -30 26Z" fill="#241A1E" stroke={LN} strokeWidth={3} /><path d="M178 496 q6 -76 52 -76 q46 4 52 76Z" fill="#2E3A5A" stroke={LN} strokeWidth={4} /><path d="M262 496 q10 -74 52 -74 q44 4 54 74Z" fill="#FFFFFF" stroke={LN} strokeWidth={4} /></g>
      <B x={480} y={300} w={116} h={170} c="#FFF9EC" sw={5} /><B x={480} y={300} w={116} h={44} c="#D2382E" sw={5} /><T x={538} y={424} s={68} w={900} c="#D2382E">{has("ngay9") ? "20" : "11"}</T>
      {/* buồng Hằng: rèm hoa hồng, ánh hồng hắt ra */}
      <B x={760} y={420} w={250} h={860} c="#6A4228" sw={8} /><rect x={786} y={446} width={198} height={834} fill={has("trong") ? "#141A26" : "#B8406E"} stroke={LN} strokeWidth={5} />
      {!has("trong") && <g><path d={`M786 446 H984 Q${972 + Math.sin(f / 20) * 8} 860 ${958 + Math.sin(f / 24) * 10} 1270 H812 Q796 860 786 446Z`} fill="#F08AAE" stroke={LN} strokeWidth={5} />{Array.from({ length: 18 }).map((_, i) => <g key={i} transform={`translate(${816 + (i % 3) * 56 + (Math.floor(i / 3) % 2) * 18} ${510 + Math.floor(i / 3) * 126})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-11} rx={8} ry={11} fill="#FFE6EE" transform={`rotate(${r})`} />)}<circle r={6} fill="#F4C84A" /></g>)}</g>}
      {!has("trong") && <Sang x={885} y={860} r={460} c="#FF6AA0" k={dem ? 0.42 : 0.14} />}
      {/* tủ, tivi, phích, cốc */}
      <B x={60} y={1030} w={420} h={230} c={dem ? "#4A3424" : "#A8743E"} sw={7} /><path d="M270 1036 V1256 M90 1146 h150 M300 1146 h150" stroke={LN} strokeWidth={5} /><circle cx={252} cy={1146} r={8} fill={VANG} /><circle cx={290} cy={1146} r={8} fill={VANG} />
      <B x={110} y={830} w={300} h={186} c="#22242C" r={10} sw={7} /><B x={128} y={848} w={264} h={150} c={dem ? "#1A2430" : "#4A6A7A"} r={4} sw={3} /><path d="M140 980 L220 856 M170 984 L250 860" stroke="#fff" strokeWidth={8} opacity={0.18} />
      <path d="M426 1030 v-104 q0 -22 24 -22 q24 0 24 22 v104Z" fill="#D2382E" stroke={LN} strokeWidth={5} /><path d="M430 920 h40 M450 904 v-16" stroke={LN} strokeWidth={7} /><circle cx={450} cy={970} r={14} fill="#F6D860" />
      {/* nền gạch men hoa */}
      <rect y={1270} width={W} height={650} fill={dem ? "#3A4A58" : "#D8C8B0"} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M0 ${1300 + i * i * 10 + i * 24} H1080`} stroke={dem ? "#2A3644" : "#B09A7C"} strokeWidth={5} />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 110} 1274 L${540 + (i - 5) * 260} 1920`} stroke={dem ? "#2A3644" : "#B09A7C"} strokeWidth={4} />)}
      {/* bàn gỗ (anh Vinh đập tay) hoặc mâm cơm ba người */}
      {has("ban") && <g><path d="M250 1500 H850 L900 1570 H200Z" fill="#8A5630" stroke={LN} strokeWidth={8} strokeLinejoin="round" /><B x={200} y={1568} w={700} h={40} c="#6E4224" sw={7} />{[240, 840].map((x) => <B key={x} x={x} y={1606} w={30} h={230} c="#6E4224" sw={6} />)}
        {(() => { const n = f > 12 && f < 40 ? Math.abs(Math.sin((f - 12) / 5)) * 46 * (1 - (f - 12) / 28) : 0; return <g transform={`translate(0 ${-n})`}><g transform={`rotate(${n * 0.5} 720 1500)`}><path d="M680 1440 h80 l-8 84 h-64Z" fill="#F4F0E4" stroke={LN} strokeWidth={6} /><path d="M756 1460 q36 0 26 34 q-8 14 -30 10" stroke={LN} strokeWidth={8} fill="none" /></g><path d={`M700 1430 q20 ${-40 - n} 44 -8`} stroke="#A86A3A" strokeWidth={n > 4 ? 12 : 0} fill="none" strokeLinecap="round" /></g>; })()}
        <path d="M330 1520 h150 l-12 34 h-126Z" fill="#FBF6E6" stroke={LN} strokeWidth={5} /></g>}
      {has("com") && <g transform="translate(0 -44)"><ellipse cx={540} cy={1690} rx={330} ry={92} fill="#000" opacity={0.25} /><ellipse cx={540} cy={1660} rx={320} ry={88} fill="#C8CED2" stroke={LN} strokeWidth={8} /><ellipse cx={540} cy={1650} rx={284} ry={70} fill="#E4E8EA" stroke="#9AA2A8" strokeWidth={4} />
        {[[420, 1640, "#5FA84A"], [560, 1616, "#C8843A"], [668, 1660, "#E8C86A"], [520, 1684, "#D8584A"]].map(([x, y, c], i) => <g key={i}><ellipse cx={x as number} cy={y as number} rx={66} ry={22} fill="#FFFDF6" stroke={LN} strokeWidth={5} /><ellipse cx={x as number} cy={(y as number) - 6} rx={46} ry={14} fill={c as string} stroke={LN} strokeWidth={3} /></g>)}
        {[0, 1, 2].map((i) => { const t = ((f + i * 30) % 90) / 90; return <path key={i} d={`M${520 + i * 34} ${1590 - t * 80} q14 -22 0 -44`} stroke="#fff" strokeWidth={8} opacity={0.4 * (1 - t)} fill="none" strokeLinecap="round" />; })}</g>}
      {dem && <g><path d="M0 300 L560 1920 H0Z" fill="#9CC0F0" opacity={0.07} /><rect width={W} height={H} fill="#060A18" opacity={0.24} /></g>}
    </g>
  );
};

/* ================= E. MẶT CẮT HAI BUỒNG: bức tường ở giữa ================= */
const MatCat: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = ntId("mc", variant);
  const cai = has("cai"); // bên trái đang cãi nhau, đèn sáng
  return (
    <g>
      <defs><Doc id={`${id}l`} c={cai ? ["#C89A5A", "#8A5E38"] : ["#1C2C42", "#101A2A"]} /><Doc id={`${id}r`} c={["#E8638E", "#8A2C5C"]} /><clipPath id={`${id}c`}><rect x={566} y={330} width={474} height={1190} /></clipPath></defs>
      <rect width={W} height={H} fill="#0C0E18" />
      {/* mái bằng, móng, trời đêm, đất */}
      {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={(i * 151) % 1080} cy={30 + ((i * 67) % 200)} r={2 + (i % 2)} fill="#DCE6FF" opacity={0.4 + 0.3 * Math.sin(f / 14 + i)} />)}
      <B x={10} y={262} w={1060} h={68} c="#7A4238" sw={8} /><path d="M24 296 H1056" stroke="#A8685A" strokeWidth={8} />
      <B x={40} y={330} w={1000} h={1190} c="#20242E" sw={8} />
      {/* buồng trái */}
      <rect x={48} y={338} width={440} height={1174} fill={`url(#${id}l)`} />
      <path d={`M268 338 V${470}`} stroke={LN} strokeWidth={7} /><path d="M222 520 Q226 466 268 464 Q310 466 314 520Z" fill={cai ? "#F4E4B0" : "#3A4454"} stroke={LN} strokeWidth={6} />{cai && <Sang x={268} y={530} r={420} c="#FFD88A" k={0.65} nhay />}
      <B x={86} y={640} w={120} h={150} c={cai ? "#5A7A8A" : "#2A4058"} sw={6} /><path d="M146 640 v150 M86 714 h120" stroke={LN} strokeWidth={6} />{!cai && <Sang x={146} y={715} r={240} c="#9CC4FF" k={0.45} />}
      <B x={330} y={650} w={110} h={130} c={cai ? "#F6E6DA" : "#4A5464"} sw={6} rot={cai ? 0 : 7} />
      <path d="M78 1330 H440 V1372 H78Z M100 1372 V1500 M418 1372 V1500" fill={cai ? "#7A4A28" : "#2A2E3A"} stroke={LN} strokeWidth={9} /><path d="M180 1330 h40 v-46 h-40Z M300 1330 q0 -60 34 -60 q34 0 34 60Z" fill={cai ? "#E8E0D0" : "#4A5464"} stroke={LN} strokeWidth={5} />
      {/* bức tường gạch cắt ngang */}
      <rect x={488} y={330} width={80} height={1190} fill="#B45A44" stroke={LN} strokeWidth={8} />
      {Array.from({ length: 24 }).map((_, i) => <g key={i}><path d={`M492 ${380 + i * 48} h72`} stroke="#E8D4C0" strokeWidth={7} /><path d={`M${i % 2 ? 516 : 540} ${336 + i * 48} v42`} stroke="#E8D4C0" strokeWidth={6} /></g>)}
      <path d="M484 330 V1516 M572 330 V1516" stroke="#CFE4D8" strokeWidth={10} />
      {/* buồng Hằng */}
      <g clipPath={`url(#${id}c)`}>
        <rect x={572} y={338} width={468} height={1174} fill={`url(#${id}r)`} />
        {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${604 + (i % 5) * 92} ${400 + Math.floor(i / 5) * 150} q-14 -22 0 -30 q14 8 0 30Z`} fill="#FFC2D6" opacity={0.28} />)}
        <path d={`M576 372 ${Array.from({ length: 7 }).map(() => `q33 40 66 0`).join(" ")}`} stroke="#FFE9A8" strokeWidth={4} fill="none" />{Array.from({ length: 14 }).map((_, i) => <g key={i}><circle cx={592 + i * 33} cy={392 - (i % 2) * 14} r={8} fill={["#FFE58A", "#8AE6FF", "#FFA0D0"][i % 3]} opacity={0.6 + 0.4 * Math.sin(f / 8 + i * 1.7)} /></g>)}
        {/* gương tròn, áp phích, kệ lọ sơn */}
        <circle cx={920} cy={640} r={92} fill="#F4DDE8" stroke={LN} strokeWidth={8} /><circle cx={920} cy={640} r={74} fill="#B8D4E4" stroke="#E5B64C" strokeWidth={7} /><path d="M878 620 L920 580 M890 660 L956 594" stroke="#fff" strokeWidth={9} opacity={0.7} />
        <B x={760} y={820} w={270} h={16} c="#FBE8EE" sw={5} />{["#E8386E", "#8A4AC8", "#F07A3A", "#3AA8C8", "#E8386E"].map((c, i) => <g key={i}><B x={780 + i * 48} y={786} w={30} h={34} c={c} r={6} sw={4} /><B x={787 + i * 48} y={758} w={16} h={30} c="#241A24" r={3} sw={3} /></g>)}
        {/* giường nệm, gấu bông */}
        <path d="M640 1290 H1060 V1420 H640Z" fill="#F7B4CC" stroke={LN} strokeWidth={8} /><path d="M640 1330 q40 40 80 0 t80 0 t80 0 t80 0 t80 0 V1440 H640Z" fill="#FBE0EA" stroke={LN} strokeWidth={6} /><B x={660} y={1440} w={30} h={76} c="#8A5A4A" /><path d="M960 1290 q0 -60 60 -60 q50 0 50 60Z" fill="#fff" stroke={LN} strokeWidth={6} />
        <Sang x={800} y={700} r={640} c="#FF86B8" k={0.4} />
      </g>
      <B x={10} y={1516} w={1060} h={50} c="#5A5450" sw={8} />
      <rect y={1566} width={W} height={354} fill="#231A18" />{Array.from({ length: 26 }).map((_, i) => <ellipse key={i} cx={(i * 173) % 1080} cy={1610 + ((i * 71) % 280)} rx={16 + (i % 4) * 8} ry={9} fill="#3A2C26" />)}
      {/* tiếng xuyên qua tường */}
      {[0, 1, 2].map((i) => { const t = ((f + i * 14) % 42) / 42; const goc = cai ? 440 : 640; const huong = cai ? 1 : -1; return <path key={i} d={`M${goc + huong * (20 + t * 150)} ${900 - t * 66} q${huong * (26 + t * 14)} ${66 + t * 0} 0 ${132 + t * 132}`} stroke={cai ? "#FFE2A0" : "#FFD0E4"} strokeWidth={9} fill="none" strokeLinecap="round" opacity={(1 - t) * 0.85} />; })}
    </g>
  );
};

/* ================= F. NHÀ VÁCH VÁN TÁM NĂM TRƯỚC ================= */
/** mảng vách ván: khe hở lọt sáng. mauKhe: màu ánh sáng lọt qua */
export const VachVan: React.FC<{ x: number; y: number; w: number; h: number; n?: number; mauKhe?: string; toi?: boolean; id: string }> = ({ x, y, w, h, n = 9, mauKhe = "#FFC86A", toi, id }) => {
  const bw = w / n;
  return (
    <g>
      <defs><linearGradient id={`${id}vv`} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={toi ? "#1E1410" : "#6E4A2E"} /><stop offset="50%" stopColor={toi ? "#33221A" : "#97693F"} /><stop offset="100%" stopColor={toi ? "#1A110E" : "#654228"} /></linearGradient></defs>
      <rect x={x} y={y} width={w} height={h} fill={mauKhe} />
      {Array.from({ length: n }).map((_, i) => {
        const x0 = x + i * bw + 4 + (i % 3);
        const ww = bw - 9 - (i % 3) * 3;
        return (
          <g key={i}>
            <path d={`M${x0} ${y} L${x0 + ww} ${y} L${x0 + ww - (i % 2) * 5} ${y + h * 0.5} L${x0 + ww} ${y + h} L${x0 + (i % 2) * 3} ${y + h} L${x0 + 3} ${y + h * 0.4}Z`} fill={`url(#${id}vv)`} stroke={LN} strokeWidth={4} />
            <path d={`M${x0 + ww * 0.3} ${y} q10 ${h * 0.3} -4 ${h * 0.55} T${x0 + ww * 0.34} ${y + h} M${x0 + ww * 0.7} ${y} q-12 ${h * 0.35} 4 ${h * 0.6} T${x0 + ww * 0.66} ${y + h}`} stroke={toi ? "#0E0908" : "#4E321E"} strokeWidth={3.5} fill="none" opacity={0.7} />
            <ellipse cx={x0 + ww * 0.5} cy={y + h * (0.2 + ((i * 37) % 60) / 100)} rx={ww * 0.16} ry={ww * 0.26} fill="none" stroke={toi ? "#0E0908" : "#4E321E"} strokeWidth={4} opacity={0.8} />
            {[0.06, 0.94].map((t) => <circle key={t} cx={x0 + ww * 0.5} cy={y + h * t} r={4} fill="#1A1210" />)}
          </g>
        );
      })}
    </g>
  );
};
const NhaVan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = ntId("nv", variant);
  return (
    <g>
      <rect width={W} height={H} fill="#2A1A12" />
      <VachVan x={0} y={330} w={W} h={970} n={10} id={id} mauKhe="#1A2A44" />
      {/* khe ván bên phải lọt ánh đèn buồng bên (gieo trước) */}
      {[716, 826].map((x, i) => <g key={x}><path d={`M${x} 340 v950`} stroke="#FFD27A" strokeWidth={7} opacity={0.75 + 0.15 * Math.sin(f / 11 + i)} /></g>)}
      {has("bongKhe") && <path d={`M${716} ${800 + interpolate(f, [30, 60], [0, 8], clampNT)} v150`} stroke="#1A1210" strokeWidth={9} />}
      {/* mái phi-bờ-rô dột, xà tre, bóng đèn tròn */}
      <path d="M0 0 H1080 V340 L540 190 L0 340Z" fill="#4A4A4C" stroke={LN} strokeWidth={7} />{Array.from({ length: 17 }).map((_, i) => <path key={i} d={`M540 ${-60} L${i * 68 - 8} ${340 - Math.abs(540 - i * 68) * -0.02}`} stroke="#33343A" strokeWidth={7} opacity={0.7} />)}
      <path d="M-10 344 L540 190 L1090 344" stroke={LN} strokeWidth={40} fill="none" /><path d="M-10 344 L540 190 L1090 344" stroke="#9A7A42" strokeWidth={28} fill="none" /><path d="M0 352 H1080" stroke={LN} strokeWidth={34} /><path d="M0 352 H1080" stroke="#8A6A38" strokeWidth={24} />
      <path d={`M470 350 q${Math.sin(f / 30) * 4} 60 0 120`} stroke={LN} strokeWidth={5} fill="none" /><path d="M456 470 h28 v22 h-28Z" fill="#2A2420" stroke={LN} strokeWidth={4} /><circle cx={470} cy={520} r={32} fill="#FFE9A8" stroke={LN} strokeWidth={4} /><Sang x={470} y={520} r={760} c="#FFB84E" k={0.72} nhay />
      {/* dột: giọt rơi xuống chậu */}
      {[0, 1].map((i) => { const t = ((f + i * 22) % 44) / 44; return <path key={i} d={`M930 ${360 + t * t * 1180} q-7 14 0 19 q7 -5 0 -19Z`} fill="#A8D0E8" opacity={0.9} />; })}
      {/* ảnh lịch cũ dán vách, nón, quần áo treo đinh */}
      <B x={90} y={560} w={150} h={200} c="#D8C090" sw={4} rot={-3} /><B x={104} y={576} w={120} h={100} c="#B86A4A" sw={3} rot={-3} /><path d="M112 704 h104 M112 726 h80" stroke="#6A4A30" strokeWidth={6} />
      <path d="M290 560 v22 l-40 150 h90 l-30 -150" fill="#6A7A8A" stroke={LN} strokeWidth={5} /><path d="M936 600 l-44 34 l16 150 h64 l14 -150Z" fill="#A86A6A" stroke={LN} strokeWidth={5} />
      {/* nền đất nện */}
      <rect y={1290} width={W} height={630} fill="#6A4A34" stroke={LN} strokeWidth={6} />{Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={(i * 211) % 1080} cy={1330 + ((i * 97) % 560)} rx={30 + (i % 4) * 14} ry={7} fill="#553A28" opacity={0.7} />)}
      <path d="M870 1560 h130 l-18 70 h-94Z" fill="#4A8AC0" stroke={LN} strokeWidth={6} /><ellipse cx={935} cy={1560} rx={65} ry={14} fill="#A8D0E8" stroke={LN} strokeWidth={5} />
      {/* giường tre trải chiếu, túi vải mở, cọc tiền */}
      <path d="M130 1380 H800 L860 1500 H70Z" fill="#D2B070" stroke={LN} strokeWidth={8} strokeLinejoin="round" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${170 + i * 76} 1384 L${124 + i * 86} 1496`} stroke="#B08E50" strokeWidth={5} />)}<B x={70} y={1500} w={790} h={36} c="#8A6236" sw={7} />{[96, 800].map((x) => <B key={x} x={x} y={1534} w={34} h={150} c="#7A5430" sw={6} />)}
      {!has("khongTien") && <g><path d="M392 1400 Q380 1330 440 1320 L540 1326 Q590 1340 574 1410Z" fill="#6E7A5A" stroke={LN} strokeWidth={6} /><path d="M410 1330 Q480 1370 560 1336" stroke="#4A5440" strokeWidth={7} fill="none" /><CocTien x={430} y={1438} s={0.5} rot={-8} /><CocTien x={540} y={1450} s={0.5} rot={6} c="#C98A86" /><CocTien x={484} y={1410} s={0.5} rot={2} c="#7FA6C4" /></g>}
      {/* đứa bé nằm đất trên mảnh chiếu */}
      {has("con") && (
        <g>
          <path d="M170 1760 H860 L930 1872 H110Z" fill="#C8A868" stroke={LN} strokeWidth={7} /><path d="M130 1840 H900 M150 1800 H880" stroke="#A8884A" strokeWidth={5} />
          <path d="M400 1800 Q420 1690 600 1694 Q800 1700 846 1790 L830 1830 H410Z" fill="#8A5A6A" stroke={LN} strokeWidth={7} /><path d="M470 1730 l50 88 M590 1700 l30 124 M710 1712 l14 112" stroke="#B88494" strokeWidth={9} opacity={0.7} />
          <path d="M240 1818 q-8 -56 70 -58 h90 q36 8 28 60Z" fill="#E8DCC4" stroke={LN} strokeWidth={6} />
          <g transform={`translate(0 ${Math.sin(f / 18) * 2})`}><circle cx={352} cy={1738} r={58} fill="#EBC09A" stroke={LN} strokeWidth={6} /><path d="M296 1730 Q300 1672 362 1678 Q414 1688 410 1744 Q390 1712 350 1712 Q316 1712 296 1730Z" fill="#241A1E" stroke={LN} strokeWidth={5} /><path d="M322 1748 q12 8 24 0 M362 1750 q12 8 24 0" stroke={LN} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M346 1772 q8 -6 16 0" stroke={LN} strokeWidth={5} fill="none" /></g>
          <Sang x={420} y={1740} r={380} c="#FFC46A" k={0.4} />
        </g>
      )}
      <MuaNT n={26} op={0.12} />
      <path d="M0 0 H1080 V1920 H0Z" fill="#1A0C04" opacity={0.12} />
    </g>
  );
};

/* ---------- G. Bên kia vách: con Hằng mười sáu tuổi nằm quay mặt, chưa ngủ ---------- */
const BenKiaVach: React.FC = () => {
  const f = useCurrentFrame();
  const bongX = Math.sin(f / 26) * 22;
  const mo = interpolate(f, [88, 98], [0.05, 1], clampNT);
  return (
    <g>
      <rect width={W} height={H} fill="#0C0A10" />
      <VachVan x={0} y={0} w={W} h={1300} n={8} toi id="nt-bkv" mauKhe="#FFC25A" />
      {/* bóng hai vợ chồng cúi đếm tiền, chỉ thấy qua khe (nằm sau ván) */}
      <defs><clipPath id="nt-bkc">{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 135 - 6} y={0} width={14} height={1300} />)}</clipPath></defs>
      <g clipPath="url(#nt-bkc)"><rect width={W} height={1300} fill="#FFCE70" /><path d={`M${250 + bongX} 1300 Q${230 + bongX} 760 ${360 + bongX} 690 A90 90 0 1 1 ${440 + bongX} 690 Q${560 + bongX} 780 560 1300Z`} fill="#3A1E0E" /><path d={`M${600 - bongX} 1300 Q${610 - bongX} 820 ${680 - bongX} 760 A84 84 0 1 1 ${780 - bongX} 760 Q${880 - bongX} 840 880 1300Z`} fill="#3A1E0E" /></g>
      {/* vệt sáng qua khe quét xuống người nó */}
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${i * 135 - 4} 1290 h10 L${i * 160 - 40} 1920 h-46Z`} fill="#FFC25A" opacity={0.2 + 0.05 * Math.sin(f / 9 + i)} />)}
      <path d="M-20 1300 H1100 V1920 H-20Z" fill="#1C1410" opacity={0.75} stroke={LN} strokeWidth={8} />
      <path d="M-20 1560 H1100 V1920 H-20Z" fill="#3A2C20" />{[1600, 1660, 1730, 1810].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#2A1E16" strokeWidth={6} />)}
      {/* chăn, gối, con bé nằm nghiêng quay ra phía mình */}
      <path d="M470 1640 Q520 1330 820 1330 Q1040 1340 1110 1460 V1700 H470Z" fill="#3E4A6E" stroke={LN} strokeWidth={9} /><path d="M640 1370 Q620 1520 660 1690 M840 1336 Q840 1520 870 1700 M1000 1380 Q1010 1520 1040 1690" stroke="#5E6C96" strokeWidth={12} fill="none" opacity={0.7} />
      <path d="M60 1660 Q40 1500 170 1490 H450 Q540 1510 520 1660Z" fill="#B8AE98" stroke={LN} strokeWidth={8} />
      <g transform="translate(330 1430) rotate(-12)">
        <path d="M-176 60 Q-210 -170 10 -180 Q210 -160 190 70 Q240 140 180 190 Q140 120 150 40 Z" fill="#1A1218" stroke={LN} strokeWidth={8} />
        <path d="M-140 -10 Q-140 150 4 156 Q146 150 146 -10 Q100 -120 0 -116 Q-104 -116 -140 -10Z" fill="#B98E72" stroke={LN} strokeWidth={8} />
        <path d="M-146 4 Q-130 -130 10 -134 Q150 -128 150 10 Q96 -60 20 -70 Q-70 -70 -146 4Z" fill="#1A1218" stroke={LN} strokeWidth={6} />
        {[-60, 62].map((cx) => <g key={cx}><path d={`M${cx - 34} 34 Q${cx} ${34 - 38 * mo} ${cx + 34} 34 Q${cx} ${34 + 26 * mo} ${cx - 34} 34Z`} fill="#F6EFD8" stroke={LN} strokeWidth={6} />{mo > 0.4 && <g><circle cx={cx + 4} cy={30} r={15} fill="#2A1A14" /><circle cx={cx + 10} cy={24} r={6} fill="#FFD27A" /></g>}</g>)}
        <path d="M-92 -8 Q-60 -24 -30 -10 M92 -8 Q60 -24 30 -10" stroke="#1A1218" strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M-12 104 h26" stroke="#6A2E2A" strokeWidth={8} strokeLinecap="round" /><path d="M-4 48 q-10 24 4 28" stroke="#7A5440" strokeWidth={6} fill="none" />
        <path d="M-40 -116 L-6 -114 L10 156 L-24 154Z M96 -60 L124 -40 L128 92 L104 120Z" fill="#FFC86A" opacity={0.5} style={{ mixBlendMode: "screen" }} />
      </g>
      {/* ba ngón tay bấu mép chăn */}
      <Net doan={[["M520 1586 L512 1532", 36], ["M560 1582 L556 1522", 36], ["M600 1584 L600 1530", 34]]} c="#B98E72" />
      <rect width={W} height={H} fill="#06040E" opacity={0.16} />
    </g>
  );
};

/* ---------- H. Vách ván thành tường gạch (gạch xây lên từng hàng) ---------- */
const VachThanhTuong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  const xong = variant.includes("xong");
  const hang = xong ? 99 : interpolate(f, [26, 84], [0, 17], clampNT);
  return (
    <g>
      <defs><Doc id={ntId("vt", variant)} c={xong ? ["#24384A", "#3E5A66", "#2E4450"] : ["#E8C890", "#F6E6C0"]} /></defs>
      <rect width={W} height={H} fill={`url(#${ntId("vt", variant)})`} />
      {!xong && <g><VachVan x={60} y={250} w={960} h={1100} n={9} id="nt-vtt" mauKhe="#FFF0C0" />
        {Array.from({ length: 17 }).map((_, r) => r < hang && (
          <g key={r} transform={`translate(0 ${r > hang - 1 ? (1 - (hang - r)) * -60 : 0})`} opacity={r > hang - 1 ? hang - r : 1}>
            <rect x={56} y={1286 - r * 65} width={968} height={66} fill="#E6D6C2" />
            {Array.from({ length: 9 }).map((_, k) => { const x = 60 + k * 120 - (r % 2) * 60; const x0 = Math.max(58, x); const x1 = Math.min(1022, x + 110); return x1 > x0 ? <B key={k} x={x0} y={1291 - r * 65} w={x1 - x0} h={54} c={["#C4604A", "#B8543F", "#CE6E54", "#AE4C3A"][(r * 3 + k) % 4]} r={4} sw={4} /> : null; })}
          </g>
        ))}
        {[40, 1040].map((x) => <g key={x}><path d={`M${x} 160 V1440`} stroke={LN} strokeWidth={34} /><path d={`M${x} 160 V1440`} stroke="#B8985A" strokeWidth={22} /></g>)}
        <rect y={1350} width={W} height={570} fill="#B08A5C" stroke={LN} strokeWidth={7} />
        {/* xô vữa, bay, chồng gạch, bao xi măng */}
        {[0, 1, 2, 3, 4, 5].map((i) => <B key={i} x={90 + (i % 3) * 122 + (i > 2 ? 24 : 0)} y={1500 - (i > 2 ? 56 : 0)} w={116} h={54} c={i % 2 ? "#C4604A" : "#B8543F"} r={4} sw={5} />)}
        <path d="M640 1460 h190 l-22 150 h-146Z" fill="#6E7680" stroke={LN} strokeWidth={7} /><ellipse cx={735} cy={1460} rx={95} ry={22} fill="#A8A49A" stroke={LN} strokeWidth={6} /><path d="M646 1460 q90 -120 178 0" stroke={LN} strokeWidth={7} fill="none" />
        <g transform="rotate(-24 900 1560)"><path d="M860 1540 L990 1530 L950 1600Z" fill="#C8CED4" stroke={LN} strokeWidth={6} /><path d="M860 1552 l-70 12" stroke="#7A4A28" strokeWidth={26} strokeLinecap="round" /></g>
        <path d="M0 250 L1080 1200 V250Z" fill="#FFF6D0" opacity={0.2} /><Bui n={30} c="#FFFFFF" /></g>}
      {xong && <g>
        <path d="M0 0 H1080 V110 H0Z" fill="#1E2E3A" stroke={LN} strokeWidth={6} />
        {[[200, 900], [720, 560]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y} q60 -50 130 -12 q70 14 48 88 q-28 74 -116 58 q-88 -30 -62 -134Z`} fill="#6A4238" stroke="#1E2E3A" strokeWidth={5} /><path d={`M${x + 6} ${y + 40} h160 M${x + 72} ${y - 10} v50 M${x + 30} ${y + 40} v60 M${x + 110} ${y + 40} v60`} stroke="#A89A90" strokeWidth={7} /></g>)}
        <B x={420} y={420} w={180} h={250} c="#8A98A8" sw={6} /><B x={420} y={420} w={180} h={64} c="#7A2E34" sw={6} /><T x={510} y={606} s={104} w={900} c="#4A2A38">8</T>
        <path d="M700 0 L1080 0 L620 1920 L120 1920Z" fill="#A8C8F4" opacity={0.12} /><path d="M690 130 L980 130 L760 1180 L420 1180Z" fill="#CFE2FF" opacity={0.12} />
        <rect y={1300} width={W} height={620} fill="#2E3C4A" stroke={LN} strokeWidth={7} />{[1350, 1430, 1540, 1690].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#22303C" strokeWidth={6} />)}
        <B x={120} y={1180} w={300} h={130} c="#3A2A20" sw={7} /><path d="M180 1180 v-70 q0 -20 22 -20 q22 0 22 20 v70Z M290 1180 h70 v-44 h-70Z" fill="#5A6A7A" stroke={LN} strokeWidth={5} /><Bui c="#C8DCFF" /></g>}
    </g>
  );
};

/* ================= I. BUỒNG HẰNG ================= */
const BuongHang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const tr = has("trong");
  const id = ntId("bh", variant);
  return (
    <g>
      <defs><Doc id={id} c={tr ? ["#8E8A94", "#A8A2A8", "#7A7682"] : ["#C84A80", "#F08AAE", "#B83E72"]} /></defs>
      <rect width={W} height={1330} fill={`url(#${id})`} />
      {Array.from({ length: 36 }).map((_, i) => <path key={i} d={`M${60 + (i % 6) * 192 + (Math.floor(i / 6) % 2) * 96} ${240 + Math.floor(i / 6) * 180} c-22 -30 -50 0 0 34 c50 -34 22 -64 0 -34Z`} fill={tr ? "#9A949C" : "#FFC0D6"} opacity={0.4} />)}
      {/* dây đèn nháy */}
      {!tr && <g><path d={`M-20 150 ${Array.from({ length: 8 }).map(() => "q70 80 140 0").join(" ")}`} stroke="#5A2040" strokeWidth={5} fill="none" />{Array.from({ length: 24 }).map((_, i) => { const t = (i % 3) / 2; const k = Math.floor(i / 3); const x = -20 + k * 140 + 24 + t * 92; const y = 150 + 4 * 40 * ((x + 20 - k * 140) / 140) * (1 - (x + 20 - k * 140) / 140) + 12; return <g key={i}><circle cx={x} cy={y} r={14} fill={["#FFE58A", "#8AE6FF", "#FFD0EA"][i % 3]} stroke={LN} strokeWidth={3} opacity={0.65 + 0.35 * Math.sin(f / 7 + i * 1.4)} /></g>; })}</g>}
      {/* bàn trang điểm, gương bóng đèn */}
      <B x={640} y={420} w={360} h={430} c={tr ? "#B8B2B0" : "#FFF2F6"} r={26} sw={8} /><B x={684} y={464} w={272} h={342} c={tr ? "#8A9AA4" : "#A8D0E0"} r={14} sw={6} /><path d="M710 700 L850 480 M760 770 L930 510" stroke="#fff" strokeWidth={14} opacity={0.4} />
      {[470, 570, 670, 770].map((y) => [662, 978].map((x) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={15} fill={tr ? "#7A7678" : "#FFF3B8"} stroke={LN} strokeWidth={4} />{!tr && <Sang x={x} y={y} r={90} c="#FFF0B0" k={0.4} />}</g>))}
      <B x={590} y={900} w={460} h={44} c={tr ? "#A89E98" : "#FBE0EA"} sw={7} /><B x={620} y={944} w={190} h={130} c={tr ? "#978D88" : "#F4B8CE"} sw={6} /><path d="M1010 944 V1330 M626 1074 V1330" stroke={LN} strokeWidth={20} />
      {(tr ? [[860, "#E8386E"]] : [[690, "#8A4AC8"], [740, "#F07A3A"], [790, "#3AA8C8"], [860, "#E8386E"], [920, "#F4C84A"]]).map(([x, c], i) => <g key={i}><B x={(x as number) - 18} y={856} w={36} h={44} c={c as string} r={8} sw={5} /><B x={(x as number) - 10} y={816} w={20} h={42} c="#241A24" r={4} sw={4} /></g>)}
      {/* bảng áp phích, quạt treo, móc áo */}
      {!tr && <g><B x={90} y={400} w={230} h={320} c="#F6E6C0" sw={6} rot={-3} /><circle cx={204} cy={520} r={58} fill="#8A5AC0" stroke={LN} strokeWidth={5} /><path d="M120 690 q80 -120 170 -6Z" fill="#3AA8C8" stroke={LN} strokeWidth={5} transform="rotate(-3 205 560)" /><path d="M400 400 h180" stroke={LN} strokeWidth={12} />{[430, 490, 550].map((x, i) => <path key={x} d={`M${x} 400 l-34 44 l10 ${210 + (i % 2) * 40} h48 l10 -${210 + (i % 2) * 40}Z`} fill={["#FFE27A", "#FFFFFF", "#7AC0E0"][i]} stroke={LN} strokeWidth={5} />)}</g>}
      {tr && <g><path d="M400 400 h180" stroke={LN} strokeWidth={12} />{[430, 500, 560].map((x) => <path key={x} d={`M${x} 400 q0 26 14 30 l34 24 h-96 l34 -24`} fill="none" stroke={LN} strokeWidth={6} />)}<B x={100} y={410} w={210} h={300} c="#B4AEB4" sw={0} op={0.6} />{[[104, 412], [304, 410]].map(([x, y]) => <path key={x} d={`M${x - 14} ${y} l26 -8 l6 22Z`} fill="#E8DCB0" stroke={LN} strokeWidth={3} />)}</g>}
      {/* giường */}
      <rect y={1324} width={W} height={596} fill={tr ? "#6E6870" : "#A85078"} stroke={LN} strokeWidth={7} />{[1380, 1460, 1570, 1710].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={tr ? "#5A555E" : "#8E3E64"} strokeWidth={6} />)}
      <path d="M-20 1180 H800 Q840 1190 840 1230 V1560 H-20Z" fill={tr ? "#C8C0B4" : "#FBD6E2"} stroke={LN} strokeWidth={9} />{tr ? <path d="M20 1250 H830 M20 1330 H830 M20 1410 H830 M140 1184 V1556 M340 1184 V1556 M540 1184 V1556 M720 1184 V1556" stroke="#A89E92" strokeWidth={6} /> : <g><path d="M-20 1300 q70 60 140 0 t140 0 t140 0 t140 0 t140 0 t140 0 V1600 H-20Z" fill="#FF9FC0" stroke={LN} strokeWidth={8} />{[60, 230, 400, 570, 740].map((x, i) => <circle key={x} cx={x} cy={1440 + (i % 2) * 60} r={24} fill="#FFE3EC" />)}<path d="M30 1190 q-10 -110 110 -108 q120 4 110 112Z" fill="#fff" stroke={LN} strokeWidth={7} /><g transform="translate(330 1140)"><circle cx={-34} cy={-50} r={20} fill="#B98050" stroke={LN} strokeWidth={5} /><circle cx={34} cy={-50} r={20} fill="#B98050" stroke={LN} strokeWidth={5} /><circle r={56} fill="#C89060" stroke={LN} strokeWidth={6} /><circle cx={-18} cy={-8} r={6} fill={LN} /><circle cx={18} cy={-8} r={6} fill={LN} /><ellipse cy={16} rx={20} ry={14} fill="#F0D0A8" stroke={LN} strokeWidth={4} /></g></g>}
      {/* hộp điện thoại vứt dưới sàn (gieo trước) */}
      {has("hop") && <g transform="rotate(-9 930 1640)"><B x={850} y={1580} w={190} h={110} c="#FFFFFF" r={6} sw={6} /><B x={850} y={1560} w={190} h={40} c="#F2F2F6" r={6} sw={6} /><rect x={912} y={1608} width={66} height={60} rx={10} fill="#E86AA0" /><T x={945} y={1650} s={30} c="#fff" w={900}>MỚI</T></g>}
      {tr && <g><path d="M0 0 L1080 700 V0Z" fill="#FFF" opacity={0.1} /><Bui c="#FFFFFF" n={34} /></g>}
      {!tr && <Sang x={820} y={640} r={700} c="#FFB0D0" k={0.35} />}
    </g>
  );
};

/* ================= J. BẾP ĐÊM, nồi cơm cháy ================= */
const Bep: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  const id = ntId("bp", variant);
  return (
    <g>
      <defs><Doc id={id} c={["#3A4A3E", "#6A7A58", "#4A5844"]} /></defs>
      <rect width={W} height={1380} fill={`url(#${id})`} />
      {/* gạch men trắng ố */}
      {Array.from({ length: 48 }).map((_, i) => <rect key={i} x={(i % 8) * 136 - 4} y={760 + Math.floor(i / 8) * 92} width={130} height={86} fill={i % 7 === 3 ? "#A8A888" : "#C2C4A8"} stroke="#7A8068" strokeWidth={4} />)}
      {/* cửa sổ đêm */}
      <B x={400} y={260} w={280} h={300} c="#12203A" sw={9} /><circle cx={600} cy={340} r={30} fill="#F2EFDC" /><path d="M540 260 v300 M400 410 h280" stroke={LN} strokeWidth={10} /><path d="M540 260 v300 M400 410 h280" stroke="#8A6238" strokeWidth={4} />
      {/* giá bát, xoong treo, chạn */}
      <B x={40} y={420} w={300} h={26} c="#7A5230" />{[70, 130, 190, 250].map((x, i) => <path key={x} d={`M${x - 14} 420 q0 -70 30 -70 q30 0 30 70Z`} fill={i % 2 ? "#E4E0D0" : "#B8CCD4"} stroke={LN} strokeWidth={5} />)}<path d="M60 446 v50 m90 -50 v70 m90 -70 v44" stroke={LN} strokeWidth={5} /><circle cx={60} cy={540} r={44} fill="#8A929A" stroke={LN} strokeWidth={6} /><circle cx={150} cy={566} r={50} fill="#6A727A" stroke={LN} strokeWidth={6} /><path d="M228 490 h24 l8 120 q-20 20 -40 0Z" fill="#A8885A" stroke={LN} strokeWidth={5} />
      <B x={770} y={330} w={280} h={340} c="#7A5230" sw={8} /><path d="M910 334 v332 M790 500 h240" stroke={LN} strokeWidth={6} />{[820, 860, 950, 990].map((x) => <path key={x} d={`M${x} 350 v130 M${x} 520 v130`} stroke="#9A7248" strokeWidth={7} />)}
      {/* bóng đèn */}
      <path d="M250 0 v180" stroke={LN} strokeWidth={5} /><circle cx={250} cy={206} r={30} fill="#FFEFB0" stroke={LN} strokeWidth={4} /><Sang x={250} y={206} r={760} c="#FFC86A" k={0.6} nhay />
      {/* bệ bếp, bếp ga, nồi cháy khói đen */}
      <B x={-10} y={1170} w={1100} h={46} c="#8A8E88" sw={8} /><B x={-10} y={1216} w={1100} h={200} c="#5E6A5A" sw={7} />{[180, 400, 680, 900].map((x) => <path key={x} d={`M${x} 1222 V1410`} stroke={LN} strokeWidth={5} />)}
      <B x={400} y={1118} w={280} h={54} c="#2E323A" r={8} sw={7} /><circle cx={450} cy={1148} r={12} fill="#C8CED4" stroke={LN} strokeWidth={4} /><circle cx={630} cy={1148} r={12} fill="#C8CED4" stroke={LN} strokeWidth={4} />
      {[-40, -14, 14, 40].map((d, i) => <path key={d} d={`M${540 + d} 1116 q-10 ${-20 - Math.sin(f / 3 + i) * 5} 0 -34 q10 14 0 34Z`} fill="#5AB4FF" />)}
      <path d="M430 970 H650 L636 1086 H444Z" fill="#3A3E46" stroke={LN} strokeWidth={8} strokeLinejoin="round" /><path d="M410 990 h24 M646 990 h24" stroke={LN} strokeWidth={18} strokeLinecap="round" /><ellipse cx={540} cy={968} rx={112} ry={22} fill="#1A1414" stroke={LN} strokeWidth={7} /><ellipse cx={540} cy={968} rx={84} ry={13} fill="#4A2A18" />
      <path d="M444 1060 L636 1060 L634 1084 H446Z" fill="#0E0C10" opacity={0.7} />
      <g style={{ filter: "blur(9px)" }}>{Array.from({ length: 11 }).map((_, i) => { const t = ((f * 1.3 + i * 15) % 165) / 165; return <ellipse key={i} cx={540 + Math.sin(f / 22 + i * 1.8) * (30 + t * 90)} cy={940 - t * 820} rx={36 + t * 130} ry={30 + t * 76} fill={i % 2 ? "#1E1A1C" : "#4A4444"} opacity={0.5 * (1 - t)} />; })}</g>
      {/* nền, mớ rau nhặt dở, dao thớt */}
      <rect y={1410} width={W} height={510} fill="#6A5A4A" stroke={LN} strokeWidth={7} />{[1470, 1550, 1660, 1800].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#544638" strokeWidth={6} />)}{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${540 + i * 180} 1414 L${540 + i * 330} 1920`} stroke="#544638" strokeWidth={5} />)}
      <ellipse cx={540} cy={1740} rx={120} ry={36} fill="#B89A5A" stroke={LN} strokeWidth={7} />{[-60, -20, 24, 60].map((d, i) => <path key={d} d={`M${540 + d} 1740 q-30 -60 ${i * 6} -84 q36 30 10 84Z`} fill={i % 2 ? "#5FA84A" : "#86C05A"} stroke={LN} strokeWidth={5} />)}
      <rect width={W} height={H} fill="#0A0A14" opacity={0.2} />
    </g>
  );
};

/* ================= K. NGÕ MƯA: ra khỏi nhà (nha) · cổng nhà ngoại (ngoai) ================= */
const Ngo: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ng = has("ngoai");
  const id = ntId("ngo", variant);
  return (
    <g>
      <defs><Doc id={`${id}t`} c={ng ? ["#6A7C8C", "#A8B4B4"] : ["#0C1428", "#263A58"]} /><Doc id={`${id}d`} c={ng ? ["#8A8278", "#5E564E"] : ["#2A3446", "#12182A"]} /></defs>
      <rect width={W} height={1200} fill={`url(#${id}t)`} />
      {ng ? (
        <g>
          {/* nhà ngoại: mái ngói thấp sau hàng rào dâm bụt, rơm */}
          <path d="M0 820 q200 -90 420 -40 q300 -90 660 10 V1200 H0Z" fill="#6E8274" opacity={0.7} />
          <path d="M140 860 L330 660 H800 L980 860Z" fill="#9A5440" stroke={LN} strokeWidth={8} strokeLinejoin="round" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${350 + i * 40} 668 L${190 + i * 66} 856`} stroke="#7A3E30" strokeWidth={5} />)}
          <B x={200} y={856} w={720} h={300} c="#D8C8A0" sw={8} /><B x={490} y={910} w={130} h={246} c="#4A3020" sw={7} /><Sang x={555} y={1010} r={260} c="#FFC46A" k={0.6} nhay /><B x={290} y={920} w={120} h={110} c="#5A4030" sw={6} /><B x={710} y={920} w={120} h={110} c="#5A4030" sw={6} />
          <path d="M930 1180 Q910 930 1000 880 Q1100 930 1090 1180Z" fill="#C8A450" stroke={LN} strokeWidth={8} />{[940, 990, 1040].map((x) => <path key={x} d={`M${x} 960 q-14 100 -10 210`} stroke="#A0803A" strokeWidth={6} fill="none" />)}
          {/* cổng tre hai trụ, hàng rào */}
          {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={(i * 38) % 1100} cy={1170 + (i % 3) * 26} rx={42} ry={54} fill={["#3E6A46", "#4E7E50", "#345A3E"][i % 3]} stroke={LN} strokeWidth={4} opacity={i * 38 % 1100 > 380 && i * 38 % 1100 < 720 ? 0 : 1} />)}
          {[90, 210, 320, 780, 900, 1020].map((x, i) => <circle key={x} cx={x} cy={1140 + (i % 2) * 40} r={20} fill="#D8483E" stroke={LN} strokeWidth={4} />)}
          {[372, 708].map((x) => <g key={x}><path d={`M${x} 820 V1260`} stroke={LN} strokeWidth={44} /><path d={`M${x} 820 V1260`} stroke="#A88A4E" strokeWidth={32} /><path d={`M${x - 16} 920 h32 M${x - 16} 1040 h32 M${x - 16} 1160 h32`} stroke="#7A6030" strokeWidth={6} /></g>)}<path d="M330 850 H750" stroke={LN} strokeWidth={34} /><path d="M330 850 H750" stroke="#A88A4E" strokeWidth={22} />
        </g>
      ) : (
        <g>
          {/* nhìn lại nhà mình: khung cửa sáng đèn, bóng người đàn ông đứng trong */}
          <path d="M0 900 q160 -120 300 -40 q200 -100 400 -10 q160 -90 380 10 V1200 H0Z" fill="#0C1626" />
          <B x={300} y={600} w={500} h={560} c="#3A4254" sw={8} /><B x={276} y={560} w={548} h={50} c="#4A2E34" sw={8} />
          <B x={410} y={760} w={170} h={400} c="#FFD88A" sw={8} /><path d="M452 1156 V980 Q452 930 480 922 A34 34 0 1 1 512 922 Q540 930 540 980 V1156Z" fill="#2A1E1A" /><B x={640} y={780} w={110} h={130} c="#FFC86A" sw={7} /><path d="M695 780 v130 M640 845 h110" stroke={LN} strokeWidth={6} />
          <path d="M410 1160 H580 L760 1920 H180Z" fill="#FFCF7A" opacity={0.24} /><Sang x={495} y={960} r={560} c="#FFBE5E" k={0.55} nhay />
          {/* tường ngõ hai bên, cột điện */}
          <path d="M0 700 L190 820 V1240 L0 1500Z" fill="#2E3648" stroke={LN} strokeWidth={8} /><path d="M1080 660 L900 810 V1240 L1080 1520Z" fill="#2A3244" stroke={LN} strokeWidth={8} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${820 + i * 150} L190 ${880 + i * 86} M1080 ${790 + i * 160} L900 ${880 + i * 88}`} stroke="#1C2434" strokeWidth={6} />)}
          <path d="M970 120 V1400" stroke={LN} strokeWidth={34} /><path d="M970 120 V1400" stroke="#5A6070" strokeWidth={22} /><path d="M970 180 q-60 -30 -110 10" stroke={LN} strokeWidth={12} fill="none" /><path d="M824 190 h70 l-12 34 h-46Z" fill="#8A92A0" stroke={LN} strokeWidth={5} /><path d="M830 224 h58 L1010 1500 H640Z" fill="#CFE0FF" opacity={0.13} />
        </g>
      )}
      <path d="M0 1500 L200 1200 H880 L1080 1500 V1920 H0Z" fill={`url(#${id}d)`} stroke={LN} strokeWidth={7} /><rect y={1490} width={W} height={430} fill={`url(#${id}d)`} />
      {[[300, 1560, 150], [760, 1640, 190], [460, 1820, 230], [880, 1860, 130]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.17} fill={ng ? "#A8B8BE" : "#4A6288"} opacity={0.7} />{[0, 1].map((k) => { const t = ((f + k * 18 + i * 9) % 36) / 36; return <ellipse key={k} cx={x + (k ? -40 : 30)} cy={y} rx={t * 60} ry={t * 11} fill="none" stroke="#E8F2FF" strokeWidth={4} opacity={1 - t} />; })}</g>)}
      <MuaNT n={ng ? 80 : 120} op={ng ? 0.5 : 0.6} />
      {!ng && <rect width={W} height={H} fill="#060A1C" opacity={0.18} />}
    </g>
  );
};

/* ================= L. ĐƯỜNG CÁI ================= */
const Duong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const mua = has("mua"), nang = has("nang"), non = has("non"), suong = has("suong");
  const id = ntId("dg", variant);
  const c = mua ? { t: ["#0A1226", "#22344E"], co: "#142420", d: "#262E3C", v: "#8A94A4", n: "#101C28" } : suong ? { t: ["#8FA6C4", "#F4D6C0", "#FBEBDA"], co: "#8FA68C", d: "#8A8C96", v: "#F6F2E6", n: "#A8B4C4" } : { t: ["#F2C25A", "#FCECC0"], co: "#B8A850", d: "#8E8880", v: "#FFF8E0", n: "#C8B07A" };
  const di = interpolate(f, [0, 190], [0, 1], clampNT); // bà cụ xa dần
  return (
    <g>
      <defs><Doc id={id} c={c.t} /></defs>
      <rect width={W} height={900} fill={`url(#${id})`} />
      {nang && <g><circle cx={800} cy={250} r={96} fill="#FFFDF0" /><Sang x={800} y={250} r={620} c="#FFF3B0" k={0.9} /></g>}
      {suong && <g><circle cx={540} cy={700} r={120} fill="#FFF0DC" opacity={0.9} /><Sang x={540} y={700} r={620} c="#FFE2C0" k={0.8} /></g>}
      {/* núi đá vôi, đồng */}
      <path d="M0 800 Q60 640 150 670 Q210 560 290 730 Q340 660 400 790 H700 Q760 620 830 680 Q910 560 980 720 Q1030 690 1080 770 V900 H0Z" fill={c.n} opacity={suong ? 0.6 : 0.9} />
      <rect y={790} width={W} height={1130} fill={c.co} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 ${830 + i * i * 12} H1080`} stroke={mua ? "#0E1A18" : "#00000018"} strokeWidth={5} />)}
      {/* mặt đường hút về xa */}
      <path d="M500 790 H580 L1180 1920 H-100Z" fill={c.d} stroke={LN} strokeWidth={7} /><path d="M510 800 L-30 1860 M570 800 L1110 1860" stroke={c.v} strokeWidth={10} opacity={0.75} />
      {Array.from({ length: 8 }).map((_, i) => { const a = Math.pow((i + 0.2) / 8, 2); const b = Math.pow((i + 0.65) / 8, 2); return <path key={i} d={`M${540 - 3 - a * 14} ${800 + a * 1120} L${540 + 3 + a * 14} ${800 + a * 1120} L${540 + 3 + b * 14} ${800 + b * 1120} L${540 - 3 - b * 14} ${800 + b * 1120}Z`} fill={c.v} />; })}
      {/* hàng cột điện, cây bạch đàn hai bên, cột cây số */}
      {[0, 1, 2, 3].map((i) => { const k = Math.pow(0.56, i); const x = 540 - 560 * k; const y = 800 + 620 * k; return <g key={i}><path d={`M${x} ${y} V${y - 900 * k}`} stroke={LN} strokeWidth={30 * k} /><path d={`M${x} ${y} V${y - 900 * k}`} stroke={mua ? "#4A5260" : "#A8A49A"} strokeWidth={19 * k} /><path d={`M${x - 80 * k} ${y - 840 * k} H${x + 80 * k}`} stroke={LN} strokeWidth={15 * k} />{i < 3 && <path d={`M${x + 70 * k} ${y - 846 * k} Q${x + 190 * k} ${y - 760 * k} ${540 - 560 * k * 0.56 - 30 * k} ${800 + 620 * k * 0.56 - 846 * k * 0.56}`} stroke={LN} strokeWidth={5 * k} fill="none" />}</g>; })}
      {[0, 1, 2, 3].map((i) => { const k = Math.pow(0.58, i); const x = 540 + 590 * k; const y = 800 + 560 * k; return <g key={i}><path d={`M${x} ${y} Q${x - 10 * k} ${y - 360 * k} ${x + 14 * k} ${y - 700 * k}`} stroke={LN} strokeWidth={44 * k} fill="none" /><path d={`M${x} ${y} Q${x - 10 * k} ${y - 360 * k} ${x + 14 * k} ${y - 700 * k}`} stroke={mua ? "#2A3230" : suong ? "#A89A90" : "#C0A888"} strokeWidth={31 * k} fill="none" />{[[-90, -560], [60, -640], [-20, -760], [90, -500], [-60, -680]].map(([a, b], j) => <ellipse key={j} cx={x + (a + Math.sin(f / 24 + j) * 6) * k} cy={y + b * k} rx={110 * k} ry={66 * k} fill={mua ? "#15281F" : suong ? "#7E9C88" : ["#8A9A3E", "#A8AE4A"][j % 2]} stroke={LN} strokeWidth={5 * k} />)}</g>; })}
      <g transform="translate(196 1500)"><path d="M-64 120 V-50 Q-64 -112 0 -112 Q64 -112 64 -50 V120Z" fill="#FBF6E6" stroke={LN} strokeWidth={8} /><path d="M-60 -46 Q-60 -108 0 -108 Q60 -108 60 -46Z" fill="#D2382E" /><T x={0} y={-58} s={34} c="#fff" w={900}>QL</T><T x={0} y={34} s={44} w={900}>NINH</T><T x={0} y={80} s={44} w={900}>BÌNH</T></g>
      {/* ---- đêm mưa, đèn xe rọi vào cái túi ---- */}
      {mua && <g><path d="M1200 1760 L560 1500 L420 1660 L1200 2050Z" fill="#FFF0B8" opacity={0.36} /><Sang x={560} y={1590} r={420} c="#FFE9A0" k={0.55} />
        {!has("khongTui") && <g transform="translate(530 1590)"><ellipse cx={0} cy={56} rx={140} ry={22} fill="#000" opacity={0.5} /><path d="M-110 50 Q-130 -50 -50 -70 L60 -66 Q130 -40 112 50 Q0 80 -110 50Z" fill="#7A8660" stroke={LN} strokeWidth={8} /><path d="M-64 -64 Q-30 -136 10 -80 M8 -78 Q50 -130 66 -62" stroke={LN} strokeWidth={14} fill="none" /><path d="M-64 -64 Q-30 -136 10 -80 M8 -78 Q50 -130 66 -62" stroke="#56603F" strokeWidth={6} fill="none" /><path d="M-90 -10 Q0 20 96 -12" stroke="#56603F" strokeWidth={7} fill="none" /></g>}
        {[0, 1, 2, 3, 4, 5].map((i) => { const t = ((f + i * 7) % 30) / 30; return <ellipse key={i} cx={180 + i * 150} cy={1700 + (i % 3) * 70} rx={t * 54} ry={t * 10} fill="none" stroke="#DCE8F8" strokeWidth={4} opacity={1 - t} />; })}<MuaNT n={130} op={0.6} /></g>}
      {/* ---- trưa nắng, bà cụ cúi tìm ---- */}
      {has("ba") && <g><BaCuDi x={interpolate(f, [0, 240], [420, 600])} y={1640} s={1.9} cui />{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M0 ${930 + i * 60} ${Array.from({ length: 10 }).map((__, j) => `q27 ${Math.sin(f / 7 + i + j) * 9} 54 0 t54 0`).join(" ")}`} stroke="#FFF8D8" strokeWidth={7} fill="none" opacity={0.32} />)}</g>}
      {has("xe") && (() => { const t = ((f + 20) % 130) / 130; const k = 0.12 + t * t * 1.6; return <g transform={`translate(${560 + t * t * 620} ${830 + t * t * 700}) scale(${k})`}><B x={-170} y={-330} w={340} h={330} c="#3E7EB0" r={20} sw={9} /><B x={-140} y={-300} w={280} h={140} c="#BFE0EC" r={10} sw={7} /><circle cx={-110} cy={-60} r={30} fill="#FFF3B0" stroke={LN} strokeWidth={7} /><circle cx={110} cy={-60} r={30} fill="#FFF3B0" stroke={LN} strokeWidth={7} /><path d="M-150 0 v40 h60 v-40 M90 0 v40 h60 v-40" fill="#22242C" stroke={LN} strokeWidth={7} /></g>; })()}
      {/* ---- chỉ còn cái nón bên vệ đường ---- */}
      {non && <g transform="translate(0 -70)"><ellipse cx={560} cy={1640} rx={300} ry={40} fill="#000" opacity={0.22} /><Non x={540} y={1580} s={2} rot={-17} /><path d="M800 1660 L1000 1600" stroke={LN} strokeWidth={26} strokeLinecap="round" /><path d="M800 1660 L1000 1600" stroke="#8A6238" strokeWidth={15} strokeLinecap="round" />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${250 + i * 44} 1700 q${-8 + Math.sin(f / 12 + i) * 8} -46 ${6 - (i % 3) * 8} -${60 + (i % 4) * 16}`} stroke={i % 2 ? "#8A8E3A" : "#A8A44A"} strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>}
      {/* ---- sương sớm: bà cụ đi xa dần, thẳng lưng; quán nước ---- */}
      {suong && <g>
        <g transform="translate(850 1430)"><path d="M-170 -260 L0 -340 L200 -250Z" fill="#A88A5A" stroke={LN} strokeWidth={8} /><path d="M-130 -256 V60 M160 -244 V60" stroke={LN} strokeWidth={16} /><B x={-140} y={-80} w={310} h={28} c="#8A6038" sw={6} /><path d="M-100 -84 v-50 h44 v50Z M-30 -84 q0 -60 34 -60 q34 0 34 60Z M70 -84 v-70 h30 v70Z" fill="#D8E0D8" stroke={LN} strokeWidth={5} /><circle cx={-4} cy={-170} r={22} fill="#FFE9A8" /><Sang x={-4} y={-170} r={240} c="#FFD890" k={0.6} nhay /></g>
        {has("baDi") && <BaCuLung x={540 - (1 - di) * 70} y={1560 - di * 620} s={1.7 - di * 1.35} op={interpolate(f, [130, 200], [1, 0.25], clampNT)} />}
        <g style={{ filter: "blur(24px)" }}>{Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={((i * 260 + f * (0.8 + (i % 3) * 0.3)) % 1500) - 200} cy={840 + i * 120} rx={380} ry={54} fill="#FFF8F0" opacity={0.42} />)}</g></g>}
      {nang && <rect width={W} height={H} fill="#FFB030" opacity={0.07} />}
    </g>
  );
};

/* ================= M. NHÀ ANH LỘC ================= */
const NhaLoc: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("trong")) return (
    <g>
      <defs><Doc id="nt-lt" c={["#8A9478", "#B4B894", "#8E9478"]} /></defs>
      <rect width={W} height={1290} fill="url(#nt-lt)" />
      <path d="M0 0 H1080 V190 H0Z" fill="#7A7E80" stroke={LN} strokeWidth={7} />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${i * 57} 0 V186`} stroke="#5E6264" strokeWidth={8} />)}
      {[[0, 1060], [700, 1120], [420, 1190]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q90 -60 200 0 q90 40 160 0 V1290 H${x}Z`} fill="#6E7660" opacity={0.5} />)}
      {/* bàn thờ treo, ảnh bà cụ */}
      <B x={330} y={690} w={420} h={40} c="#7A4020" sw={7} /><path d="M360 730 l20 70 M720 730 l-20 70" stroke={LN} strokeWidth={14} />
      <B x={428} y={390} w={224} h={290} c="#5A3018" r={4} sw={8} /><rect x={448} y={410} width={184} height={250} fill="#D8D6D0" stroke={LN} strokeWidth={5} /><svg x={448} y={410} width={184} height={250} viewBox="-240 -250 480 652" preserveAspectRatio="xMidYMid slice"><rect x={-260} y={-260} width={520} height={680} fill="#CFCDC6" /><MatBaCu xam /></svg>
      <path d="M680 690 q-6 -44 -36 -44 h-0 M380 690 h60 l-8 -44 h-44Z" fill="#C8B894" stroke={LN} strokeWidth={5} />{[396, 410, 424].map((x, i) => <g key={x}><path d={`M${x} 646 L${x + (i - 1) * 8} 560`} stroke="#A8302A" strokeWidth={5} /><circle cx={x + (i - 1) * 8} cy={558} r={5} fill="#FF9A3A" /></g>)}<path d={`M410 548 q${14 + Math.sin(f / 16) * 10} -60 0 -120 q-18 -50 6 -110`} stroke="#F4F4EE" strokeWidth={9} fill="none" opacity={0.35} />
      <Non x={860} y={560} s={1.1} rot={8} />
      <ellipse cx={700} cy={668} rx={40} ry={12} fill="#FBF6E6" stroke={LN} strokeWidth={5} />{[684, 704, 718].map((x, i) => <circle key={x} cx={x} cy={650 - (i % 2) * 8} r={16} fill="#E8A93A" stroke={LN} strokeWidth={4} />)}
      <Sang x={540} y={560} r={420} c="#FFC878" k={0.42} nhay />
      {/* cửa sổ, rèm, sổ trả nợ treo, giấy khen của con bé */}
      <B x={60} y={420} w={200} h={240} c="#BFD8DC" sw={8} /><path d="M160 420 v240 M60 540 h200" stroke={LN} strokeWidth={8} /><path d="M50 400 q70 130 20 280 h-30Z" fill="#8A6A7A" stroke={LN} strokeWidth={5} /><Sang x={160} y={540} r={420} c="#E8F4FF" k={0.4} />
      <B x={820} y={760} w={200} h={140} c="#FFF6DC" sw={6} /><T x={920} y={806} s={26} c="#B8302A" w={900}>GIẤY KHEN</T><path d="M844 834 h152 M844 860 h120" stroke="#8A7A5A" strokeWidth={6} />
      <B x={60} y={760} w={150} h={540} c="#4A3A30" sw={7} /><path d={`M66 766 H204 Q${196 + Math.sin(f / 24) * 6} 1040 190 1290 H76Z`} fill="#7A8AA0" stroke={LN} strokeWidth={5} /><path d="M100 770 V1288 M140 770 V1288 M174 770 V1288" stroke="#5E6E84" strokeWidth={7} />
      <rect y={1280} width={W} height={640} fill="#8A7A68" stroke={LN} strokeWidth={7} />{[1340, 1420, 1530, 1670].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#6E6052" strokeWidth={6} />)}
      {/* bàn gỗ, túi vải cũ và tiền */}
      <path d="M270 1470 H810 L860 1540 H220Z" fill="#A8743E" stroke={LN} strokeWidth={8} strokeLinejoin="round" /><B x={220} y={1538} w={640} h={34} c="#8A5A2E" sw={7} />{[256, 800].map((x) => <B key={x} x={x} y={1570} w={28} h={210} c="#8A5A2E" sw={6} />)}
      <path d="M440 1490 Q424 1390 500 1376 L600 1380 Q660 1396 644 1490 Q540 1514 440 1490Z" fill="#7A8660" stroke={LN} strokeWidth={7} /><path d="M478 1384 Q516 1310 544 1372 M544 1374 Q590 1312 606 1384" stroke="#56603F" strokeWidth={10} fill="none" /><CocTien x={460} y={1494} s={0.44} rot={-7} /><CocTien x={620} y={1496} s={0.44} rot={5} c="#C98A86" /><CocTien x={540} y={1506} s={0.44} c="#7FA6C4" />
      {has("moi") && <g><path d="M720 1500 h60 l-6 -40 h-48Z" fill="#E8E4D8" stroke={LN} strokeWidth={5} /></g>}
    </g>
  );
  return (
    <g>
      <defs><Doc id="nt-ln" c={["#B8C4CC", "#E4DCC8"]} /></defs>
      <rect width={W} height={1100} fill="url(#nt-ln)" />
      {/* dãy nhà trọ lợp tôn chen nhau, dây điện */}
      {[[-40, 520, 300, "#A89A8A"], [230, 460, 260, "#8E98A0"], [760, 440, 380, "#B0A290"]].map(([x, y, w, c], i) => <g key={i}><B x={x as number} y={y as number} w={w as number} h={640} c={c as string} sw={7} /><path d={`M${(x as number) - 20} ${y} L${(x as number) + (w as number) + 20} ${(y as number) - 40} v46 L${(x as number) - 20} ${(y as number) + 46}Z`} fill="#6E767C" stroke={LN} strokeWidth={6} /><B x={(x as number) + 60} y={(y as number) + 120} w={80} h={90} c="#3E4A54" sw={6} /></g>)}
      <path d="M0 260 Q500 380 1080 230 M0 300 Q560 420 1080 280 M0 350 Q480 440 1080 340" stroke={LN} strokeWidth={6} fill="none" />
      {/* nhà anh Lộc: thấp, cửa xanh mở, bàn thờ trong nhà */}
      <B x={150} y={640} w={780} h={640} c="#C2BC9C" sw={8} />{[[190, 1000], [760, 1060]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q60 -40 120 0 q30 60 -10 110 q-70 40 -120 0 q-30 -60 10 -110Z`} fill="#9A9478" opacity={0.8} />)}
      <path d="M100 660 L170 560 H910 L980 660Z" fill="#8A9298" stroke={LN} strokeWidth={8} strokeLinejoin="round" />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${190 + i * 46} 566 L${134 + i * 54} 656`} stroke="#6A7278" strokeWidth={7} />)}<ellipse cx={420} cy={590} rx={60} ry={22} fill="#3A3E44" stroke={LN} strokeWidth={5} /><ellipse cx={420} cy={590} rx={30} ry={10} fill="#8A9298" />
      <B x={400} y={760} w={280} h={520} c="#3A2A22" sw={9} />
      <B x={470} y={850} w={140} h={14} c="#8A5028" sw={4} /><B x={502} y={776} w={76} h={74} c="#D8D6D0" sw={5} /><svg x={505} y={779} width={70} height={68} viewBox="-240 -250 480 470" preserveAspectRatio="xMidYMid slice"><rect x={-260} y={-260} width={520} height={680} fill="#CFCDC6" /><MatBaCu xam /></svg><circle cx={488} cy={838} r={8} fill="#FF8A3A" /><circle cx={594} cy={838} r={8} fill="#FF8A3A" /><Sang x={540} y={830} r={230} c="#FFAE5A" k={0.65} nhay />
      <path d="M400 764 L300 800 V1290 L400 1276Z" fill="#3E7EA0" stroke={LN} strokeWidth={8} /><path d="M680 764 L780 800 V1290 L680 1276Z" fill="#3E7EA0" stroke={LN} strokeWidth={8} /><path d="M326 850 L376 834 V1000 L326 1010Z M754 850 L704 834 V1000 L754 1010Z" fill="#2E627E" stroke={LN} strokeWidth={5} />
      {/* xe thồ cũ, thùng hàng, dây phơi, chậu cây */}
      <g transform="translate(880 1330)"><circle cx={-80} r={52} fill="none" stroke={LN} strokeWidth={20} /><circle cx={100} r={52} fill="none" stroke={LN} strokeWidth={20} /><circle cx={-80} r={52} fill="none" stroke="#6A6E76" strokeWidth={7} /><circle cx={100} r={52} fill="none" stroke="#6A6E76" strokeWidth={7} /><path d="M-80 0 L-30 -80 H50 L100 0 L10 -6Z" fill="#5A6A58" stroke={LN} strokeWidth={6} /><path d="M60 -80 L84 -150 L54 -160" stroke={LN} strokeWidth={11} fill="none" /><B x={-150} y={-180} w={150} h={100} c="#B88A50" sw={6} /><path d="M-150 -130 h150 M-76 -180 v100" stroke="#8A6234" strokeWidth={7} /></g>
      <path d="M0 900 Q80 930 150 890" stroke={LN} strokeWidth={5} fill="none" />{[20, 84].map((x, i) => <path key={x} d={`M${x} 912 h50 l${4 + Math.sin(f / 15 + i) * 5} 120 h-58Z`} fill={i ? "#F4F0E4" : "#8A96A8"} stroke={LN} strokeWidth={5} />)}
      {[60, 180].map((x, i) => <g key={x}><path d={`M${x - 40} 1280 h80 l-12 76 h-56Z`} fill="#B8604A" stroke={LN} strokeWidth={6} />{[-26, 0, 26].map((d) => <path key={d} d={`M${x} 1282 q${d} -50 ${d * 1.6} -${84 + i * 20}`} stroke="#4E8A50" strokeWidth={13} fill="none" strokeLinecap="round" />)}</g>)}
      <path d="M0 1280 H1080 V1920 H0Z" fill="#9A9288" stroke={LN} strokeWidth={7} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M0 ${1330 + i * i * 12 + i * 16} H1080`} stroke="#7E766C" strokeWidth={6} />)}<path d="M0 1410 Q300 1380 560 1430 T1080 1400" stroke="#6E675E" strokeWidth={12} fill="none" />
      <path d="M0 0 L1080 0 L700 1920 H260Z" fill="#FFF3D8" opacity={0.14} />
    </g>
  );
};

/* ================= N. NGOÀI ĐIỆN CÔ LỆ: đóng cửa ================= */
const DienDong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><Doc id="nt-dd" c={["#5A6478", "#A8A8A8"]} /></defs>
      <rect width={W} height={H} fill="url(#nt-dd)" />
      <B x={70} y={300} w={940} h={1100} c="#B8A088" sw={9} /><path d="M20 320 L120 190 H960 L1060 320Z" fill="#7A2A2A" stroke={LN} strokeWidth={9} strokeLinejoin="round" />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${140 + i * 58} 196 L${70 + i * 67} 314`} stroke="#5A1E20" strokeWidth={7} />)}
      <B x={220} y={360} w={640} h={150} c="#6A1A1E" r={8} sw={8} /><B x={242} y={380} w={596} h={110} c="#7A2024" sw={4} /><T x={540} y={458} s={64} c="#B89A5A" w={900} len={520}>ĐIỆN CÔ LỆ</T>
      {/* đèn lồng tắt, một chiếc rách */}
      {[160, 920].map((x, i) => <g key={x} transform={`rotate(${Math.sin(f / 20 + i) * 4} ${x} 360)`}><path d={`M${x} 330 v60`} stroke={LN} strokeWidth={6} /><ellipse cx={x} cy={460} rx={60} ry={76} fill="#8A3A36" stroke={LN} strokeWidth={7} /><path d={`M${x} 386 v148 M${x - 34} 400 q-16 60 0 120 M${x + 34} 400 q16 60 0 120`} stroke="#5E2424" strokeWidth={5} fill="none" />{i === 1 && <path d={`M${x - 10} 430 l40 20 l-10 50 l-34 -16Z`} fill="#2A1A1C" stroke={LN} strokeWidth={4} />}<path d={`M${x} 536 v50`} stroke="#8A7038" strokeWidth={12} /></g>)}
      {/* cửa xếp sắt khép, xích, tờ giấy */}
      <B x={250} y={580} w={580} h={820} c="#5E6672" sw={9} />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${272 + i * 41} 586 V1394`} stroke={i % 2 ? "#48505C" : "#7E8896"} strokeWidth={12} />)}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M256 ${660 + i * 160} L826 ${720 + i * 160} M256 ${720 + i * 160} L826 ${660 + i * 160}`} stroke="#3E4650" strokeWidth={5} opacity={0.7} />)}
      <path d="M440 1010 q100 50 200 0" stroke={LN} strokeWidth={24} fill="none" /><path d="M440 1010 q100 50 200 0" stroke="#B8BEC6" strokeWidth={13} fill="none" strokeDasharray="22 8" /><B x={508} y={1034} w={64} h={70} c="#C89A3A" r={10} sw={7} /><path d="M520 1034 v-20 q20 -26 40 0 v20" stroke={LN} strokeWidth={9} fill="none" />
      <g transform={`rotate(${-3 + Math.sin(f / 12) * 1.2} 540 720)`}><B x={390} y={690} w={300} h={220} c="#FBF6E6" sw={6} /><T x={540} y={778} s={56} c="#B8241E" w={900}>ĐÃ ĐÓNG</T><T x={540} y={850} s={36} w={800}>Không xem nữa</T><path d="M372 700 l60 -24 l10 26 l-60 24Z M650 690 l58 22 l-10 26 l-58 -22Z" fill="#D8C890" opacity={0.9} stroke={LN} strokeWidth={3} /></g>
      {/* lá khô, chậu hoa héo, ghế nhựa úp */}
      <rect y={1394} width={W} height={526} fill="#8E8478" stroke={LN} strokeWidth={8} />{[1450, 1530, 1650, 1800].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#746B60" strokeWidth={6} />)}
      {[140, 940].map((x) => <g key={x}><path d={`M${x - 60} 1380 h120 l-18 110 h-84Z`} fill="#A85A48" stroke={LN} strokeWidth={7} />{[-40, -10, 24, 48].map((d, i) => <path key={d} d={`M${x} 1384 q${d * 0.6} -90 ${d * 1.8} -${60 - i * 14}`} stroke="#8A7A4A" strokeWidth={11} fill="none" strokeLinecap="round" />)}</g>)}
      <g transform="translate(250 1560)"><path d="M-70 60 L-54 -60 H54 L70 60Z" fill="#C8443A" stroke={LN} strokeWidth={7} /><path d="M-60 -60 h120 v-22 h-120Z" fill="#D85A4E" stroke={LN} strokeWidth={6} /></g>
      {Array.from({ length: 9 }).map((_, i) => { const t = ((f * 1.2 + i * 60) % 420) / 420; return <path key={i} d="M-18 0 Q0 -16 18 0 Q0 12 -18 0Z" fill={i % 2 ? "#B8863A" : "#9A6A2E"} stroke={LN} strokeWidth={3} transform={`translate(${t * 1300 - 100} ${1500 + (i % 4) * 90 - Math.abs(Math.sin(t * 16 + i)) * 40}) rotate(${t * 700 + i * 40})`} />; })}
      <rect width={W} height={H} fill="#1A2034" opacity={0.18} />
    </g>
  );
};

/* ================= ĐĂNG KÝ ================= */
type Def = { label: string; outdoor?: boolean; variants?: Record<string, string>; render: (v?: string) => React.ReactNode };
export const NOI_TRUNG_BACKGROUNDS: Record<string, Def> = {
  noiTrungDien: {
    label: "Điện tư gia của cô đồng giả (ngày nay): tường đỏ sẫm, màn gấm tím, khám thờ có gương đồng phủ khăn đỏ (không tượng), kệ lễ trái, cửa hông rèm hạt phải, bục ngồi, BÁT NƯỚC trên ghế con giữa chiếu (người soi ngồi trên bục sit x≈0.5 y≈1310 size 620; khách quỳ quay lưng y≈1900)",
    variants: { le: "đêm làm lễ: sáu cây nến, mâm tiền trái, đĩa quả phải", rung: "nước trong bát rung", soi: "nước sôi lăn tăn, ánh lam hắt lên", can: "bát cạn khô, nứt đôi", nga: "lửa nến ngả dần hết về một phía", ngaSan: "lửa nến ngả sẵn", bong: "bóng bà cụ đội nón hắt dần lên tường", bongSan: "bóng bà cụ có sẵn", toi: "đóng cửa, tối, ánh trăng qua cửa hông", up: "bát nước úp" },
    render: (v) => <Dien variant={v} />,
  },
  noiTrungCuaHong: { label: "Cửa hông của điện, nhìn từ trong ra: rèm hạt vén, sân đêm có trăng, nến ngả (đứng nép x≈0.5 y≈1800 size 1000)", render: () => <CuaHong /> },
  noiTrungNhaNgoai: { label: "Nhà mái bằng ở quê Ninh Bình: gian sửa xe trái, sạp rau phải, cây mít, núi đá vôi xa (đứng sân y≈1780 size 620)", outdoor: true, variants: { chieu: "nắng chiều" }, render: (v) => <NhaNgoai variant={v} /> },
  noiTrungNhaTrong: { label: "Gian giữa nhà gạch quét vôi xanh lơ: ảnh cưới, lịch, tivi, tủ, buồng em chồng rèm hoa hồng bên phải (đứng y≈1740 size 620)", variants: { dem: "đêm, tắt đèn", ban: "bàn gỗ giữa nhà, cái cốc nảy lên khi đập bàn (người đứng sau y≈1500)", com: "mâm cơm ba người dưới chiếu", trong: "buồng em chồng trống, tối", ngay9: "tờ lịch sang ngày 20" }, render: (v) => <NhaTrong variant={v} /> },
  noiTrungMatCat: { label: "Mặt cắt hai buồng đêm: bức tường gạch ở giữa, buồng trái của anh chị, buồng phải màu hồng của em chồng, sóng tiếng xuyên tường (người trái x≈0.25, phải x≈0.75, y≈1500 size 520)", variants: { cai: "buồng trái sáng đèn, đang cãi nhau, tiếng sang phải" }, render: (v) => <MatCat variant={v} /> },
  noiTrungNhaVan: { label: "Nhà vách ván tám năm trước, đêm mưa: mái phi-bờ-rô dột, bóng đèn tròn, giường tre có túi vải và cọc tiền, hai khe ván bên phải lọt đèn (ngồi giường sit x≈0.2/0.72 y≈1480 size 560)", variants: { con: "đứa bé nằm đất trên mảnh chiếu ở tiền cảnh", khongTien: "không có túi tiền", bongKhe: "ánh sáng ở khe ván bị ai che mất một khúc" }, render: (v) => <NhaVan variant={v} /> },
  noiTrungBenKia: { label: "Bên kia vách ván: khe ván lọt sáng, bóng hai người đếm tiền, con bé mười sáu tuổi nằm mở mắt, vệt sáng vắt qua mặt (vẽ sẵn người)", render: () => <BenKiaVach /> },
  noiTrungVachTuong: { label: "Vách ván thành tường gạch: gạch xây lên từng hàng, xô vữa, bay (không có người)", variants: { xong: "tường đã quét vôi, đêm trăng, tờ lịch" }, render: (v) => <VachThanhTuong variant={v} /> },
  noiTrungBuong: { label: "Buồng con gái màu hồng: đèn nháy, gương trang điểm, lọ sơn móng tay, giường, gấu bông (ngồi giường sit x≈0.4 y≈1420 size 620)", variants: { hop: "hộp điện thoại mới vứt dưới sàn", trong: "buồng trống: đệm trần, móc áo không, còn một lọ sơn đỏ" }, render: (v) => <BuongHang variant={v} /> },
  noiTrungBep: { label: "Bếp đêm, nồi cơm cháy khói đen ở giữa, hai người đứng hai đầu (x≈0.15 / 0.85 y≈1760 size 640)", render: (v) => <Bep variant={v} /> },
  noiTrungNgo: { label: "Ngõ mưa", variants: { nha: "đêm, nhìn lại khung cửa sáng có bóng người (đứng y≈1780)", ngoai: "ngày mưa xám, cổng tre nhà ngoại, mái ngói, đống rơm (quỳ giữa cổng x≈0.5 y≈1700)" }, render: (v) => <Ngo variant={v} /> },
  noiTrungDuong: { label: "Đường cái dài hút về chân núi đá vôi, cột điện, bạch đàn, cột cây số NINH BÌNH", variants: { mua: "đêm mưa, đèn xe rọi vào cái túi bên đường", khongTui: "(với mua) không vẽ túi", nang: "trưa nắng gắt", ba: "(với nang) bà cụ chống gậy cúi tìm", xe: "xe khách chạy qua", non: "(với nang) chỉ còn cái nón quai đỏ và cây gậy bên vệ đường", suong: "sương sớm, quán nước", baDi: "(với suong) bà cụ đi xa dần, thẳng lưng" }, render: (v) => <Duong variant={v} /> },
  noiTrungNhaLoc: { label: "Nhà cấp bốn mái tôn ở xóm lao động, cửa xanh mở, trong nhà thấy ảnh thờ bà cụ (đứng cửa x≈0.5 y≈1330 size 480; khách đứng ngoài y≈1860)", variants: { trong: "trong nhà: bàn thờ treo, nón lá quai đỏ, giấy khen, bàn gỗ có túi tiền (ngồi hai bên x≈0.2/0.85 y≈1700)" }, render: (v) => <NhaLoc variant={v} /> },
  noiTrungDienDong: { label: "Mặt tiền điện cô đồng đã đóng: cửa xếp khóa xích, giấy ĐÃ ĐÓNG, đèn lồng rách, lá khô bay (khách đứng x≈0.7 y≈1780)", render: () => <DienDong /> },
  noiTrungCan: { label: "(Cô đồng nói trúng) Cận vật chứng; phụ đề đặt thấp ~1560", variants: NOI_TRUNG_CAN, render: (v) => <NoiTrungCan variant={v} /> },
};
