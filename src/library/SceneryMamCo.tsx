import React from "react";
import { useCurrentFrame } from "remotion";
import { CLOSEUP_MC_LABELS, CloseupMC } from "./MamCoCan";
import { Character } from "./Character";
import { CAST, CastContext } from "./cast";
import { CoNgoi, DA, di, Duoc, em, Ghe, GO, GO_D, GO_L, KhoiBay, L, MamCoLon, May, mocs, NguaTrang, NuiTan, Quang, rnd, RomNgoi, SanDa, Troi, VAI, Vong, type Gio } from "./MamCoDo";
import { Guom } from "./MamCoNguoi";
/* Bối cảnh tập "Mâm cỗ bẫy Thánh" (Đức Thánh Tản, loạt Tích hiển linh, 15/12/2026). Khóa mamCo…, số "c<khung>" trong variant = mốc hình khớp tiếng. */
const co = (v: string | undefined, k: string) => (v ?? "").split(/\s+/).includes(k);

/** Người vẽ sẵn trong cảnh (bìa không có diễn viên) */
const Nguoi: React.FC<{ who: string; x: number; y: number; size: number; expr?: any; pose?: any; flip?: boolean; back?: boolean; toi?: number; seed?: number }> = ({ who, x, y, size, expr = "neutral", pose = "idle", flip, back, toi = 0, seed = 3 }) => {
  const C = React.useContext(CastContext) ?? CAST; const look = C[who] ?? CAST[who]; if (!look) return null;
  return <g><g style={toi ? { filter: `brightness(${1 - toi})` } : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} style={{ overflow: "visible" }}><Character look={look} expression={expr} pose={pose} flip={flip} back={back} seed={seed} /></svg></g></g>;
};
const Giao: React.FC<{ x: number; y: number; h?: number; r?: number }> = ({ x, y, h = 300, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={L} strokeWidth={3}><rect x={-4} y={-h} width={8} height={h} fill="#6A4630" /><path d={`M0 ${-h - 62} L15 ${-h - 18} L0 ${-h + 4} L-15 ${-h - 18}Z`} fill="#C9D3DC" /><path d={`M-9 ${-h + 4} h18 l5 26 h-28Z`} fill="#8A2E3A" /></g>;
const Co: React.FC<{ x: number; y: number; h?: number; s?: number; i?: number }> = ({ x, y, h = 330, s = 1, i = 0 }) => { const f = useCurrentFrame() / 9 + i, w = Math.sin(f) * 12; return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={L} strokeWidth={4} strokeLinejoin="round"><path d={`M0 0 V${-h}`} stroke={L} strokeWidth={10} /><path d={`M0 0 V${-h}`} stroke="#8A6A4A" strokeWidth={5} /><path d={`M4 ${-h} Q60 ${-h + w} 120 ${-h - w * 0.6} L${104 + w} ${-h + 66} L122 ${-h + 132 + w} Q60 ${-h + 120 - w} 4 ${-h + 130}Z`} fill="#6A3A86" /><circle cx={56} cy={-h + 66} r={26} fill="none" stroke="#D9A93C" strokeWidth={5} /><path d={`M38 ${-h + 66} q18 -22 36 0 q-18 22 -36 0`} fill="none" stroke="#D9A93C" strokeWidth={4} /></g>; };
const Thong: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string }> = ({ x, y, s = 1, c = "#141B34", c2 = "#1E2848" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-12 0 L-6 -300 H6 L14 0Z" fill={c} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M0 ${-360 + k * 22} Q${-50 - k * 20} ${-270 + k * 48} ${-86 - k * 22} ${-240 + k * 50} Q0 ${-262 + k * 50} ${86 + k * 22} ${-240 + k * 50} Q${50 + k * 20} ${-270 + k * 48} 0 ${-360 + k * 22}Z`} fill={k % 2 ? c : c2} />)}</g>;

/* ---------- 1. Sân đá trên núi: vòng mười bảy ghế ---------- */
const San: React.FC<{ v?: string }> = ({ v }) => {
  const f = useCurrentFrame(), m = mocs(v, [0, 40, 90]);
  const rapT = co(v, "rap") ? em(di(f, m[0], m[0] + 12)) : 0, rap = rapT * (0.92 + Math.sin(f / 5) * 0.05), sangM = co(v, "sangMay"), g: Gio = sangM ? "thieng" : "dem";
  const cung = co(v, "cung"), cay = co(v, "cay"), tre = cay ? em(di(f, 6, m[0] + 30)) : 0, nang = cay ? em(di(f, (m[1] ?? 90) - 14, (m[1] ?? 90) + 40)) : 0;
  const muc = (i: number) => !cung ? 0 : i === 0 ? 1 : i <= 2 ? 1 : i === 3 ? di(f, m[0], m[0] + 12) : i === 4 ? di(f, m[1], m[1] + 12) : di(f, m[2] + (i - 5) * 3, m[2] + (i - 5) * 3 + 14);
  const dichQ = co(v, "bia") ? 60 : (f % 400) * 0.35;
  const mo = sangM ? (co(v, "rap") ? di(f, m[0], (m[1] ?? 180) + 60, 0.1, 1) : 1) : 0;
  return (
    <g>
      <Troi g={sangM && mo < 0.999 ? "dem" : g} h={1000} />{sangM && mo < 0.999 && <g opacity={mo}><Troi g="thieng" h={1000} /></g>}
      <NuiTan g={sangM ? "thieng" : "dem"} y={800} s={1.02} />
      {sangM && <g opacity={mo}><Quang x={560} y={200} r={620} c="#DDE9FF" o={0.95} ry={380} />{Array.from({ length: 9 }).map((_, k) => { const a = f / 60 + k * 0.7, r = 120 + k * 34; return <May key={k} x={560 + Math.cos(a) * r * 1.5} y={210 + Math.sin(a) * r * 0.45} s={0.5 + k * 0.06} c={k % 2 ? "#F4F8FF" : "#C2D2F6"} o={0.85} v={0} i={k} />; })}</g>}
      {!sangM && <May x={200} y={250} s={1} c="#4A5488" o={0.6} />}
      {[-20, 90, 190, 900, 1000, 1100].map((x, i) => <Thong key={x} x={x} y={862} s={0.72 + rnd(i) * 0.3} />)}
      <SanDa y0={820} />
      <Quang x={540} y={1230} r={640} ry={420} o={sangM ? 0.18 : 0.42} c={sangM ? "#BCD0FF" : "#FF9A3C"} />
      {/* vành đá khắc quanh vòng ghế */}
      <ellipse cx={540} cy={1232} rx={532} ry={420} fill="none" stroke="#1E2440" strokeWidth={10} opacity={0.6} /><ellipse cx={540} cy={1232} rx={300} ry={222} fill="none" stroke="#8A7A5A" strokeWidth={5} opacity={0.5} strokeDasharray="34 18" />
      {/* lính phía sau */}
      {!cay && [60, 226, 850, 1012].map((x, i) => <g key={x}><Giao x={x + 44} y={930} h={250} r={cung ? (i % 2 ? 7 : -7) : 0} /><Nguoi who="linh" x={x} y={936} size={300} toi={0.28} flip={i > 1} seed={i} expr={cung || rapT ? "surprised" : "neutral"} /></g>)}
      {cay && [[90, 960, 70], [250, 930, 84], [880, 950, -78], [1000, 1020, -60]].map(([x, y, r], i) => <Giao key={i} x={x} y={y} r={r} h={230} />)}
      {[[140, 900], [330, 872], [750, 872], [940, 900]].map(([x, y], i) => <Duoc key={i} x={x} y={y} s={0.62} i={i} rap={rap} />)}
      <Vong giua={<g transform="translate(540 1200)">{co(v, "huong") || co(v, "co") ? <MamCoLon s={0.92} huong={cay ? 0 : co(v, "rap") || cung ? 0.28 : 0.95} tro={cay ? 1 : 0} /> : <MamCoLon s={0.92} huong={0.95} />}</g>}
        ve={(i, p) => co(v, "rom") ? <RomNgoi i={i} sau={p.sau} /> : (
          <g>{cay && !p.sau && <CayNon t={tre} n={nang} i={i} />}<CoNgoi i={i} sau={p.sau} nhin={cay ? 0 : p.nhin * 0.8} k={muc(i)} khoa={cay ? -1 : 1} ghe={!cay || tre < 0.5} tre={tre} nangLen={nang * 1.3} vui={cay && nang > 0.6} />{cay && p.sau && <CayNon t={tre} n={nang} i={i} />}</g>)} />
      {co(v, "quan") && !cung && <Nguoi who="caoBien" x={930 - dichQ} y={1500} size={640} expr="determined" flip />}
      {co(v, "quan") && cung && <Nguoi who="caoBienGuom" x={540 + Math.sin(f / 16) * 60} y={1390} size={430} expr="surprised" pose="wave" flip={Math.sin(f / 16) > 0} />}
      {[[18, 1560], [1062, 1540]].map(([x, y], i) => <Duoc key={i} x={x} y={y} s={1.1} i={i + 5} rap={rap} cao={380} />)}
      {sangM && <rect width={1080} height={1920} fill="#9AB6FF" opacity={0.12 * mo} />}
      {cay && <g>{Array.from({ length: 22 }).map((_, i) => <path key={i} d="M0 0 q9 -12 20 0 q-10 11 -20 0Z" fill={i % 2 ? "#9ADB7A" : "#D6F0A0"} transform={`translate(${rnd(i) * 1080 + Math.sin(f / 18 + i) * 30} ${900 + ((rnd(i + 8) * 800 - f * 1.6 + 1600) % 800)}) rotate(${f * 2 + i * 40})`} />)}</g>}
    </g>
  );
};
/** cây non mọc từ ghế: rễ bám đá, thân sau lưng, tán lá */
const CayNon: React.FC<{ t: number; n: number; i: number }> = ({ t, n, i }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 20 + i) * 4, h = 300 * t + 60 * n;
  return t < 0.02 ? null : (
    <g strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((k) => <g key={k}>{[[60, 4, 100, 22], [56, 6, 74, 40], [40, 4, 20, 34]].map(([a, b, c, d], j) => <g key={j} fill="none"><path d={`M${k * a} ${-b * 5} Q${k * a} ${b} ${k * (a + (c - a) * t)} ${d * t}`} stroke={L} strokeWidth={17 - j * 3} /><path d={`M${k * a} ${-b * 5} Q${k * a} ${b} ${k * (a + (c - a) * t)} ${d * t}`} stroke="#7A5636" strokeWidth={10 - j * 2} /></g>)}
        <path d={`M${k * 62} 0 Q${k * 74} ${-h * 0.5} ${k * (58 + w)} ${-h}`} stroke={L} strokeWidth={22} fill="none" /><path d={`M${k * 62} 0 Q${k * 74} ${-h * 0.5} ${k * (58 + w)} ${-h}`} stroke="#7A5636" strokeWidth={14} fill="none" />
        {[0.45, 0.62, 0.8, 0.95].map((q, j) => <g key={j} transform={`translate(${k * (68 + (j % 2) * 4)} ${-h * q}) rotate(${k * (j % 2 ? 60 : 110)}) scale(${t * (0.7 + j * 0.12)})`}><path d="M0 0 Q18 -30 0 -62 Q-18 -30 0 0Z" fill={j % 2 ? "#8CD06A" : "#6AB85A"} stroke={L} strokeWidth={3.5} /></g>)}</g>)}
      {t > 0.5 && <g transform={`translate(${w} ${-h - 34}) scale(${(t - 0.5) * 2})`} stroke={L} strokeWidth={4}>{[[-70, 8, 44], [70, 10, 42], [-30, -30, 48], [34, -28, 46], [0, 6, 46]].map(([x, y, r], j) => <circle key={j} cx={x} cy={y} r={r * 0.82} fill={["#5AA850", "#4E9A4A", "#7CC862", "#6AB85A", "#86D06C"][j]} />)}</g>}
      {n > 0 && <path d="M-70 -116 H70" stroke="#7A5636" strokeWidth={16} transform={`translate(0 ${-64 * n})`} />}
    </g>
  );
};

/* ---------- 2. Ngửa mặt nhìn trời: vệt trắng lướt qua mây, dưới là đầu hình nhân và đuốc ---------- */
const TroiDem: React.FC<{ v?: string }> = ({ v }) => {
  const f = useCurrentFrame(), m = mocs(v, [200, 260, 300]);
  const x = f < m[0] ? -400 : f < m[1] ? di(f, m[0], m[1], -300, 560) : f < m[2] ? 560 + (f - m[1]) * 0.5 : di(f, m[2], m[2] + 28, 570, 1700), hien = f >= m[0];
  return (
    <g><Troi g="dem" /><circle cx={820} cy={240} r={84} fill="#F6EFC8" /><Quang x={820} y={240} r={260} c="#F6EFC8" o={0.5} />
      <NuiTan g="dem" y={1300} s={1.25} />
      {[[120, 300, 1.3], [760, 420, 1.5], [420, 170, 1.2], [960, 640, 1.2], [160, 660, 1.4]].map(([a, b, s], i) => <May key={i} x={a + ((f * (0.5 + i * 0.2)) % 60)} y={b} s={s} c={i % 2 ? "#5A66A0" : "#6E7AB4"} o={0.8} i={i} v={1} />)}
      {hien && <g transform={`translate(${x} ${470 - Math.sin(x / 300) * 40})`}>
        <Quang x={0} y={0} r={360} c="#E4EEFF" o={0.9} />
        <path d="M-760 60 Q-420 -10 -120 -10 L-100 60 Q-420 60 -760 60Z" fill="#F4F8FF" opacity={0.55} /><path d="M-560 120 Q-300 60 -90 50 L-100 84 Q-300 96 -560 120Z" fill="#F4F8FF" opacity={0.4} />
        {/* bóng ngựa chỉ là vệt sáng nhòe */}
        <g style={{ filter: "blur(9px)" }} opacity={0.96}><path d="M-190 20 Q-150 -50 -30 -40 Q70 -56 120 -130 L176 -150 L200 -110 L170 -80 Q150 10 60 50 Q120 80 170 60 L176 84 Q80 120 30 70 Q-60 90 -120 60 Q-200 110 -280 96 L-276 74 Q-200 70 -190 20Z" fill="#FFFFFF" /><ellipse cx={-10} cy={-110} rx={44} ry={84} fill="#FFF6D8" /></g></g>}
      {hien && <May x={x > 560 ? 720 : 300} y={590} s={1.5} c="#8A96CC" o={0.85} />}
      {/* dưới đất: hình nhân rơm quay lưng, phu ngửa mặt */}
      <path d="M0 1620 Q300 1560 540 1580 Q820 1560 1080 1630 V1920 H0Z" fill="#20274A" />
      <Duoc x={96} y={1800} s={1.1} i={1} /><Duoc x={990} y={1800} s={1.1} i={2} />
      {[230, 420, 660, 850].map((a, i) => <g key={a} transform={`translate(${a} ${1920 + (i % 2) * 30}) scale(1.02)`}><RomNgoi i={i} sau /></g>)}
      <Nguoi who="thac" x={540} y={2060} size={560} back expr="surprised" />
    </g>
  );
};

/* ---------- 3. Ngựa trắng bước ra khỏi mây ---------- */
const TroiThieng: React.FC = () => { const f = useCurrentFrame(); return <g><Troi g="thieng" /><Quang x={560} y={520} r={900} c="#E6EEFF" o={0.9} />{Array.from({ length: 16 }).map((_, k) => { const a = k / 16 * Math.PI * 2 + f / 500; return <path key={k} d={`M${560 + Math.cos(a) * 200} ${520 + Math.sin(a) * 200} L${560 + Math.cos(a - 0.05) * 1500} ${520 + Math.sin(a - 0.05) * 1500} L${560 + Math.cos(a + 0.05) * 1500} ${520 + Math.sin(a + 0.05) * 1500}Z`} fill="#FFFFFF" opacity={0.1} />; })}</g>; };
const Ngua: React.FC<{ v?: string }> = ({ v }) => {
  const f = useCurrentFrame(), m = mocs(v, [30]);
  if (co(v, "gan")) return (
    <g><TroiThieng /><g transform={`translate(-210 ${300 + Math.sin(f / 22) * 10}) scale(1.36)`}><NguaTrang dau={2} /></g>
      {[[80, 1480, 1.9], [620, 1560, 2.2], [1040, 1440, 1.8], [300, 1720, 2.4], [900, 1760, 2.4]].map(([x, y, s], i) => <May key={i} x={x} y={y} s={s} c={i % 2 ? "#FFFFFF" : "#D6E2FC"} o={0.96} i={i} v={1.2} />)}</g>
  );
  if (co(v, "nhin")) return (
    <g><TroiThieng /><NuiTan g="thieng" y={1130} s={1} />
      <g transform={`translate(170 ${190 + Math.sin(f / 24) * 8}) scale(.76)`}><NguaTrang dau={-13} /></g>
      {[[120, 840, 1.3], [760, 900, 1.6], [1010, 820, 1.2], [420, 930, 1.3]].map(([x, y, s], i) => <May key={i} x={x} y={y} s={s} c="#EAF1FF" o={0.94} i={i} />)}
      <SanDa y0={1080} c="#4A5688" d="#313B66" l="#7482B8" /><Quang x={540} y={1300} r={620} ry={260} c="#DCE8FF" o={0.75} />
      <g transform="translate(540 1270)"><MamCoLon s={1.02} huong={0.2} /></g>
      <Nguoi who="caoBienMam" x={900} y={1440} size={480} pose="kneel" expr="surprised" flip />
      {/* hàng các cô nắm tay nhau, quay lưng về phía người xem, ngước nhìn */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} transform={`translate(${36 + i * 168} ${1740 + Math.abs(i - 3) * -14}) scale(.98)`}><CoNgoi i={i === 6 ? 16 : i} sau namTay />{i < 6 && <g><path d="M52 -214 Q86 -150 120 -214" transform="translate(0 20)" fill="none" stroke={L} strokeWidth={29} strokeLinecap="round" /><path d="M52 -194 Q86 -130 120 -194" fill="none" stroke={VAI} strokeWidth={22} strokeLinecap="round" /><circle cx={86} cy={-160} r={14} fill={DA[i % 4]} stroke={L} strokeWidth={4} /></g>}</g>)}</g>
  );
  if (co(v, "xa")) { const t = di(f, 0, 120); return (
    <g><TroiThieng /><NuiTan g="thieng" y={1060} s={1.05} />
      <g transform={`translate(${360 + t * 160} ${170 - t * 60}) scale(${0.42 - t * 0.14})`} opacity={1 - t * 0.35}><NguaTrang /></g>
      {[[240, 470, 1.4], [760, 520, 1.5], [520, 590 - t * 60, 1.7], [980, 420, 1.1], [80, 340 + t * 40, 1.2]].map(([x, y, s], i) => <May key={i} x={x} y={y} s={s} c={i % 2 ? "#FFFFFF" : "#DCE6FC"} o={0.6 + t * 0.38} i={i} />)}
      <SanDa y0={1000} c="#46527E" d="#2E3860" l="#6C7AAC" />
      <Vong cy={1330} rx={440} ry={280} giua={<g transform="translate(540 1290)"><MamCoLon s={0.7} huong={0} tro={1} /></g>} ve={(i, p) => <g><CayNon t={1} n={1} i={i} /></g>} />
      {[[200, 1180, 74], [330, 1560, -70], [820, 1600, 80]].map(([x, y, r], i) => <Giao key={i} x={x} y={y} r={r} h={240} />)}</g>
  ); }
  const t = em(di(f, 0, m[0] + 50)), s = 0.62 + t * 0.4;
  return (
    <g><TroiThieng /><NuiTan g="thieng" y={1420} s={1.15} may={false} />
      {[[540, 560, 2.6], [160, 700, 2], [940, 680, 2]].map(([x, y, k], i) => <May key={i} x={x} y={y - 120} s={k} c="#C8D8FA" o={0.9} i={i} />)}
      <g transform={`translate(${540 - 500 * s} ${180 + t * 110 + Math.sin(f / 20) * 8}) scale(${s})`} opacity={di(f, 0, 14)}><NguaTrang dau={-4} /></g>
      {/* mây rẽ hai bên */}
      {[[-40, 430, 2], [1120, 470, 2], [60, 1090, 1.7], [520, 1180, 2], [1000, 1100, 1.8]].map(([x, y, k], i) => <May key={i} x={x + (i === 0 ? -t * 90 : i === 1 ? t * 90 : 0)} y={y} s={k} c={i % 2 ? "#FFFFFF" : "#DCE6FC"} o={0.95} i={i + 3} v={1} />)}
      {/* sân và vòng người bé xíu bên dưới để thấy ngựa to như mỏm núi */}
      <path d="M0 1540 Q260 1430 540 1440 Q820 1430 1080 1540 V1920 H0Z" fill="#2E3860" stroke={L} strokeWidth={6} /><Quang x={540} y={1570} r={480} ry={130} c="#E2ECFF" o={0.8} />
      <Vong cy={1580} rx={250} ry={88} s0={0.24} s1={0.31} giua={<g transform="translate(540 1566)"><MamCoLon s={0.32} huong={0.2} /></g>} ve={(i, p) => <CoNgoi i={i} sau={p.sau} nhin={0} />} />
      {[120, 210, 880, 970].map((x, i) => <Duoc key={x} x={x} y={1580 + (i % 2) * 40} s={0.34} rap={x < 540 ? -0.9 : 0.9} i={i} />)}
      <Nguoi who="caoBien" x={760} y={1720} size={150} expr="surprised" back /></g>
  );
};

/* ---------- 4. Nhìn thẳng từ trên xuống: gươm quay không biết chĩa vào đâu ---------- */
const Tren: React.FC = () => {
  const f = useCurrentFrame(), CX = 540, CY = 820, R = 400;
  const goc = [20, 150, -70, 100, 230, 40, 190], b = Math.min(goc.length - 2, Math.floor(f / 17)), t = em(di(f % 17, 0, 9)), q = goc[b] + (goc[b + 1] - goc[b]) * (f / 17 > goc.length - 1 ? 1 : t);
  return (
    <g><rect width={1080} height={1920} fill="#2A3152" />
      {Array.from({ length: 11 }).map((_, r) => Array.from({ length: 7 }).map((_, k) => <rect key={`${r}-${k}`} x={k * 180 - (r % 2) * 90} y={r * 180} width={170} height={170} rx={8} fill={rnd(r * 9 + k) > 0.5 ? "#39415F" : "#323A5A"} stroke="#1E2440" strokeWidth={6} />))}
      <Quang x={CX} y={CY} r={760} o={0.5} /><circle cx={CX} cy={CY} r={530} fill="none" stroke="#1A2038" strokeWidth={12} opacity={0.6} /><circle cx={CX} cy={CY} r={262} fill="none" stroke="#B89A5A" strokeWidth={6} strokeDasharray="40 20" opacity={0.6} />
      {[[90, 200], [990, 200], [80, 1440], [1000, 1440]].map(([x, y], i) => <g key={i}><Quang x={x} y={y} r={260} o={0.8} /><circle cx={x} cy={y} r={34} fill="#4A4048" stroke={L} strokeWidth={6} /><g transform={`translate(${x} ${y}) rotate(${f * 3 + i * 50})`}><path d="M0 -40 Q30 -16 26 10 Q8 36 -18 24 Q-40 4 0 -40Z" fill="#FFA63A" stroke="#E8541E" strokeWidth={7} /><circle r={10} fill="#FFF0B8" /></g></g>)}
      {/* mâm nhìn từ trên */}
      <g stroke={L} strokeWidth={5}><circle cx={CX} cy={CY} r={96} fill="#B8382E" /><circle cx={CX} cy={CY} r={78} fill="#8A2A24" />{[["#E0602E", -34, -20], ["#E8B250", 26, -34], ["#4E8A48", 34, 24], ["#E8F0EE", -26, 32], ["#E0B030", -2, 50]].map(([c, x, y], i) => <circle key={i} cx={CX + +x} cy={CY + +y} r={i === 3 ? 13 : 24} fill={c as string} />)}<circle cx={CX} cy={CY} r={12} fill="#FFB44A" /></g>
      {Array.from({ length: 17 }).map((_, i) => { const a = -90 + (i * 360) / 17, w = Math.sin(f / 7 + i * 1.9), hd = [26, -34, 14, -20, 38][i % 5] + w * 14; return (
        <g key={i} transform={`translate(${CX + R * Math.cos((a * Math.PI) / 180)} ${CY + R * Math.sin((a * Math.PI) / 180)}) rotate(${a - 90})`} stroke={L} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
          <rect x={-52} y={-52} width={104} height={92} rx={8} fill={GO_D} /><rect x={-56} y={-66} width={112} height={18} rx={6} fill={GO} />
          <path d="M-46 30 Q-40 78 0 80 Q40 78 46 30Z" fill={VAI} />
          {[-1, 1].map((k) => { const up = (i + (k > 0 ? 1 : 0)) % 2 === 0, tx = k * (64 + w * 10), ty = up ? 50 + w * 18 : 18; return <g key={k}><path d={`M${k * 34} -6 Q${k * 66} ${4} ${tx} ${ty}`} stroke={L} strokeWidth={32} fill="none" /><path d={`M${k * 34} -6 Q${k * 66} ${4} ${tx} ${ty}`} stroke={VAI} strokeWidth={23} fill="none" /><circle cx={tx} cy={ty + 10} r={12} fill={DA[i % 4]} /></g>; })}
          <ellipse rx={54} ry={32} fill={VAI} /><g transform={`rotate(${hd})`}><path d="M-12 34 Q0 46 12 34" fill={DA[i % 4]} /><circle cy={4} r={34} fill="#1E1820" /><path d="M0 -28 V30" stroke="#4A3E4E" strokeWidth={4} />{i === 0 ? <path d="M-33 2 Q0 -12 33 2 L32 14 Q0 2 -32 14Z" fill="#2E6A92" /> : i === 16 ? <circle cx={16} cy={-6} r={9} fill="#FFFDF4" /> : i % 3 === 1 ? <g fill="#1E1820"><circle cx={-26} cy={-14} r={13} /><circle cx={26} cy={-14} r={13} /></g> : <circle cy={-18} r={15} fill="#1E1820" />}</g>
        </g>); })}
      {/* Cao Biền nhìn từ trên, xoay quanh mâm */}
      <g transform={`translate(${CX + Math.cos((q * Math.PI) / 180) * 150} ${CY + Math.sin((q * Math.PI) / 180) * 150}) rotate(${q - 90})`} stroke={L} strokeWidth={6} strokeLinejoin="round">
        <ellipse cx={8} cy={14} rx={112} ry={84} fill="#000" opacity={0.35} stroke="none" /><path d="M-96 -40 Q0 -86 96 -40 Q124 30 70 52 Q0 70 -70 52 Q-124 30 -96 -40Z" fill="#56306E" /><path d="M-70 -44 Q0 -70 70 -44" stroke="#D9A93C" fill="none" />
        <path d="M70 10 Q96 60 60 96" stroke={L} strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M70 10 Q96 60 60 96" stroke="#6A3E86" strokeWidth={34} fill="none" strokeLinecap="round" /><circle cx={56} cy={104} r={17} fill="#E9D6C2" /><g transform="translate(56 104) rotate(180)"><Guom dai={250} /></g>
        <ellipse cy={0} rx={46} ry={48} fill="#1C1822" /><ellipse cx={-16} cy={-12} rx={18} ry={22} fill="#2E2838" /><ellipse cx={16} cy={-12} rx={18} ry={22} fill="#2E2838" /><path d="M-44 4 Q-86 10 -92 40 M44 4 Q86 10 92 40" stroke="#1C1822" strokeWidth={16} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

/* ---------- 5. Góc gần trên sân (cho cảnh có diễn viên) ---------- */
const Gan: React.FC<{ v?: string }> = ({ v }) => {
  const f = useCurrentFrame(), ng: Gio = co(v, "sang") ? "sang" : co(v, "chieu") ? "chieu" : co(v, "anhSang") ? "thieng" : "dem", toi = ng === "dem", rom = co(v, "rom"), trong = co(v, "vang");
  const san = ng === "dem" ? ["#39415F", "#252B46", "#59618A"] : ng === "thieng" ? ["#4A5688", "#313B66", "#7482B8"] : ng === "sang" ? ["#8A86A0", "#6A6884", "#B8A8B4"] : ["#9A7A7E", "#75586A", "#C49A88"];
  const thap = co(v, "thap");
  const g = (i: number, x: number, y: number, s: number) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{trong ? <g><ellipse cy={4} rx={90} ry={16} fill="#000" opacity={0.25} /><Ghe khoa={0} /></g> : rom ? <RomNgoi i={i} /> : <CoNgoi i={i} nhin={x < 540 ? 0.8 : -0.8} />}</g>;
  if (thap) return ( // nhìn từ dưới lên: trời, lưỡi gươm, đuốc chụm
    <g><Troi g="dem" /><Quang x={540} y={1500} r={1000} o={0.55} c="#FF7A2E" /><NuiTan g="dem" y={1500} s={1.5} />
      {Array.from({ length: 10 }).map((_, k) => <path key={k} d={`M540 900 L${-400 + k * 210} -100 L${-320 + k * 210} -100Z`} fill="#FF9A4A" opacity={0.07 + 0.03 * Math.sin(f / 6 + k)} />)}
      <Duoc x={70} y={1960} s={1.9} i={1} cao={420} /><Duoc x={1010} y={1960} s={1.9} i={2} cao={420} /></g>
  );
  return (
    <g><Troi g={ng} h={1100} />{ng === "sang" && <Quang x={860} y={560} r={420} c="#FFE2A0" o={0.9} />}{ng === "thieng" && <Quang x={120} y={120} r={900} c="#F0F5FF" o={1} />}
      <NuiTan g={ng} x={co(v, "lung") ? 240 : 620} y={900} s={0.98} />
      {[-10, 110, 970, 1080].map((x, i) => <Thong key={x} x={x} y={960} s={0.9 + rnd(i) * 0.3} c={toi ? "#141B34" : ng === "thieng" ? "#22305A" : "#4A4A5E"} c2={toi ? "#1E2848" : ng === "thieng" ? "#2E4072" : "#5E6072"} />)}
      <SanDa y0={930} c={san[0]} d={san[1]} l={san[2]} />{toi && <Quang x={540} y={1250} r={760} ry={460} o={0.38} />}
      {/* cung ghế phía xa */}
      {!co(v, "lung") && Array.from({ length: 8 }).map((_, i) => g(i + 2, 40 + i * 143, 1150 - Math.abs(i - 3.5) * -9 - 26, 0.62))}
      {!trong && !co(v, "phu") && !co(v, "lung") && <g transform={`translate(${co(v, "lung") ? 880 : 420} 1290)`}><MamCoLon s={0.8} huong={co(v, "huong") ? 0 : 0.6} /></g>}
      {(toi || ng === "thieng") && [[70, 1130], [310, 1010], [770, 1010], [1010, 1130]].map(([x, y], i) => <Duoc key={i} x={x} y={y} s={0.72} i={i} rap={ng === "thieng" ? 0.95 : 0} />)}
      {ng === "sang" && [[70, 1130], [1010, 1130]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(.72)`}><path d="M-9 0 L-6 -330 H6 L9 0Z" fill={GO_D} stroke={L} strokeWidth={4} /><path d="M-30 -356 L-18 -306 H18 L30 -356Z" fill="#4A4048" stroke={L} strokeWidth={4} /><KhoiBay x={0} y={-356} h={240} /></g>)}
      {trong && <g>{g(20, 130, 1640, 1.5)}{g(21, 940, 1700, 1.6)}{co(v, "linh") && [[110, 1180], [250, 1150], [960, 1170]].map(([x, y], i) => <g key={i}><Giao x={x + 60} y={y} h={330} /><Nguoi who="linh" x={x} y={y} size={400} flip={i > 1} seed={i} /></g>)}
        {!co(v, "linh") && <g transform="translate(830 1330)" stroke={L} strokeWidth={6}><rect x={-60} y={-30} width={120} height={56} rx={8} fill={GO} /><path d="M50 0 L160 34" strokeWidth={26} /><path d="M50 0 L160 34" stroke={GO_L} strokeWidth={15} /></g>}</g>}
      {co(v, "lung") && <g>{[-70, 1150].map((x, i) => <g key={x} transform={`translate(${x} 1990) scale(3.5)`}><CoNgoi i={i + 1} nhin={i ? -0.9 : 0.9} /></g>)}<g transform="translate(540 2150) scale(4.1)"><Ghe khoa={-1} /></g></g>}
      {co(v, "huong") && <g transform="translate(250 1700) scale(2.3)"><MamCoLon s={1} huong={1.25} chan={false} /></g>}
      {co(v, "phu") && <g stroke={L} strokeWidth={8}><g transform="translate(540 2080) scale(2.6)"><CoNgoi i={0} sau /></g></g>}
      {co(v, "anhSang") && Array.from({ length: 7 }).map((_, k) => <path key={k} d={`M-60 -40 L${240 + k * 190} 1920 L${330 + k * 190} 1920Z`} fill="#fff" opacity={0.09} />)}
      {co(v, "romDo") && <g transform="translate(300 1700)">{/* hình nhân đổ, rơm bung */}
        <ellipse cy={20} rx={330} ry={44} fill="#000" opacity={0.28} /><g transform="rotate(-78) scale(1.7)"><RomNgoi i={0} /></g>
        {Array.from({ length: 46 }).map((_, i) => { const a = rnd(i) * 6.28, r = 60 + rnd(i + 9) * 300; return <path key={i} d={`M${Math.cos(a) * r} ${Math.sin(a) * r * 0.34 + 10} l${(rnd(i + 3) - 0.5) * 120} ${(rnd(i + 4) - 0.5) * 36}`} stroke={i % 3 ? "#DDB75E" : "#A07A30"} strokeWidth={7} strokeLinecap="round" />; })}
        {Array.from({ length: 12 }).map((_, i) => { const t = di(f, 0, 50 + i * 4); return <path key={i} d="M0 0 l34 -8" stroke="#E8C878" strokeWidth={6} strokeLinecap="round" transform={`translate(${60 + rnd(i) * 420 * t} ${-80 - Math.sin(t * 3.14) * (160 + rnd(i + 2) * 220) + t * 90}) rotate(${f * 7 + i * 40})`} />; })}</g>}
    </g>
  );
};

/* ---------- 6. Chân núi Tản ban ngày ---------- */
const Nui: React.FC<{ v?: string }> = ({ v }) => {
  const f = useCurrentFrame(), tà = co(v, "chieuTa"), g: Gio = tà ? "chieuTa" : "ngay", chan = co(v, "chan");
  const dat = tà ? ["#6A4450", "#4E3040", "#8E5A58"] : ["#8CB070", "#5E8A56", "#B4C87E"];
  const quan = (y: number, s: number, n: number, x0: number, lui?: boolean) => Array.from({ length: n }).map((_, i) => { const x = x0 + i * 92 * s + (lui ? 1 : -1) * (f * 0.5 % 92) * s, b = Math.abs(Math.sin(f / 7 + i)) * 5 * s; return <g key={`${y}-${i}`} transform={`translate(${x} ${y - b}) scale(${s})`}><rect x={-16} y={-70} width={32} height={62} rx={8} fill="#5A2E3A" stroke={L} strokeWidth={4} /><circle cy={-88} r={20} fill="#CFA07A" stroke={L} strokeWidth={4} /><path d="M-22 -90 Q0 -128 22 -90Z" fill="#4E444A" stroke={L} strokeWidth={4} /><path d="M24 -4 V-170" stroke={L} strokeWidth={6} /><path d="M24 -196 l8 22 h-16Z" fill="#C9D3DC" stroke={L} strokeWidth={3} /></g>; });
  return (
    <g><Troi g={g} h={1300} />{!tà ? <Quang x={880} y={260} r={380} c="#FFF6D0" o={0.9} /> : <g><Quang x={170} y={820} r={460} c="#FFC070" o={0.9} /><circle cx={170} cy={820} r={80} fill="#FFD890" /></g>}
      <May x={220} y={240} s={1} o={0.8} c={tà ? "#E89A8A" : "#fff"} i={7} /><NuiTan g={g} x={chan ? 680 : 540} y={tà ? 1010 : 1060} s={chan ? 1.3 : tà ? 0.95 : 1.18} />
      <path d="M0 1080 Q240 1010 520 1050 Q820 1000 1080 1070 V1400 H0Z" fill={dat[1]} stroke={L} strokeWidth={5} />
      {[60, 170, 260, 840, 930, 1040].map((x, i) => <g key={x} transform={`translate(${x} ${1090 + (i % 3) * 14})`}><path d="M-8 0 Q-4 -80 -12 -150 M4 0 Q10 -90 22 -160" stroke={tà ? "#4A3040" : "#5A7A44"} strokeWidth={9} fill="none" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-12 + k * 10} -150 q${-40 + k * 26} -60 ${-70 + k * 46} ${-20 - (k % 2) * 40} q40 -10 ${70 - k * 46} ${20 + (k % 2) * 40}Z`} fill={tà ? "#5E4050" : k % 2 ? "#6E9A50" : "#86B05E"} stroke={L} strokeWidth={3} />)}</g>)}
      {co(v, "quan") && <g>{[120, 420, 720, 1000].map((x, i) => <Co key={x} x={x} y={1200} s={0.62} i={i} h={360} />)}{quan(1216, 0.62, 20, -20)}</g>}
      <path d="M0 1230 Q300 1180 600 1216 Q860 1190 1080 1240 V1920 H0Z" fill={dat[0]} stroke={L} strokeWidth={5} /><path d={tà ? "M500 1216 Q600 1400 330 1600 Q200 1740 260 1920 H900 Q820 1700 760 1560 Q640 1380 590 1212Z" : "M430 1200 Q520 1400 300 1600 Q180 1740 200 1920 H700 Q640 1720 640 1560 Q600 1380 520 1206Z"} fill={tà ? "#A87466" : "#D8C08A"} stroke={L} strokeWidth={4} />
      {Array.from({ length: 40 }).map((_, i) => { const y = 1280 + rnd(i) * 600, x = rnd(i + 40) * 1080; return <path key={i} d={`M${x} ${y} q-6 -24 -14 -32 M${x} ${y} q2 -28 0 -40 M${x} ${y} q8 -22 16 -30`} stroke={i % 2 ? dat[2] : dat[1]} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      {chan && <g>{[70, 250, 930].map((x, i) => <Co key={x} x={x} y={1540 + i * 20} s={1.25} i={i} h={460} />)}{quan(1420, 1, 5, 60)}
        {/* bàn bày bùa trấn, cọc đã đóng ở chân núi */}<g transform="translate(210 1800)" stroke={L} strokeWidth={5}><path d="M-120 0 V-110 H120 V0 M-120 -110 H120" fill="none" strokeWidth={14} /><rect x={-140} y={-130} width={280} height={26} fill={GO} /><path d="M-100 -130 v-54 h60 v54Z" fill="#E8C95A" /><path d="M-92 -172 q22 14 44 0 M-92 -156 q22 14 44 0 M-70 -178 v42" stroke="#B82A22" strokeWidth={5} fill="none" /><path d="M10 -130 q-6 -40 20 -46 q30 6 22 46Z" fill="#8A9A8A" /><path d="M80 -130 v-70 M96 -130 v-60" stroke="#A8482E" strokeWidth={7} /></g></g>}
      {co(v, "xuong") && <g>{quan(1330, 0.8, 6, 420, true)}{quan(1520, 1.15, 3, 60, true)}<g transform="translate(905 1560) rotate(70)"><Co x={0} y={0} s={1} h={360} /></g></g>}
      {!chan && !tà && <g><g transform="translate(850 1700)" stroke={L} strokeWidth={5}><path d="M-90 0 V-120 H90 V0" fill="#A8805A" /><path d="M-130 -110 L0 -220 L130 -110Z" fill="#C9A35A" /><rect x={-26} y={-80} width={52} height={80} fill="#4A3426" /><KhoiBay x={20} y={-200} h={200} /></g></g>}
    </g>
  );
};

/* ---------- 7. Xưởng mộc ---------- */
const Xuong: React.FC<{ v?: string }> = ({ v }) => {
  const f = useCurrentFrame(), cua = co(v, "cua"), ban = co(v, "ban");
  const GheX = (x: number, y: number, s: number, r = 0, k = 0) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Ghe khoa={k} /></g>;
  return (
    <g><rect width={1080} height={1920} fill="#7A5638" />
      {/* vách nan, khung cửa nhìn ra núi Tản */}
      {Array.from({ length: 24 }).map((_, i) => <g key={i}><rect x={i * 46} y={240} width={42} height={1120} fill={i % 2 ? "#8E6844" : "#80593A"} stroke="#5E4028" strokeWidth={3} /></g>)}{[420, 760, 1100].map((y) => <rect key={y} y={y} width={1080} height={22} fill="#6A4A30" stroke={L} strokeWidth={4} />)}
      <g><clipPath id={`mcCua${cua ? 1 : 0}`}><rect x={cua ? 90 : 560} y={cua ? 400 : 420} width={cua ? 620 : 400} height={cua ? 900 : 620} /></clipPath><g clipPath={`url(#mcCua${cua ? 1 : 0})`}><Troi g="ngay" h={1300} /><NuiTan g="ngay" x={cua ? 400 : 760} y={cua ? 1120 : 980} s={cua ? 0.8 : 0.62} /><path d="M0 1080 Q400 1020 1080 1090 V1400 H0Z" fill="#8CB070" /></g><rect x={cua ? 90 : 560} y={cua ? 400 : 420} width={cua ? 620 : 400} height={cua ? 900 : 620} fill="none" stroke={L} strokeWidth={30} /><rect x={cua ? 90 : 560} y={cua ? 400 : 420} width={cua ? 620 : 400} height={cua ? 900 : 620} fill="none" stroke={GO} strokeWidth={20} /></g>
      {/* mái tranh */}
      <path d="M-20 0 H1100 V230 Q1040 300 980 240 Q920 310 850 244 Q780 312 710 246 Q640 310 570 246 Q500 312 430 246 Q360 308 290 244 Q220 310 150 244 Q80 300 -20 236Z" fill="#B8924E" stroke={L} strokeWidth={6} />{Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${i * 28} ${20 + rnd(i) * 60} l${(rnd(i + 3) - 0.5) * 20} 150`} stroke="#8E6A30" strokeWidth={5} />)}<rect y={196} width={1080} height={30} fill={GO_D} stroke={L} strokeWidth={5} />
      {/* đồ nghề treo */}
      <g transform={`translate(${cua ? 780 : 60} 480)`} stroke={L} strokeWidth={5} strokeLinejoin="round"><path d="M-10 0 H460" stroke={GO_D} strokeWidth={14} /><path d="M30 8 v40 M20 48 h20 l60 150 h-70Z" fill="#B9C4CC" /><path d="M22 26 h16 v26 h-16Z" fill={GO_L} /><g transform="translate(150 8)"><path d="M0 0 V150" strokeWidth={16} /><path d="M0 0 V150" stroke={GO_L} strokeWidth={9} /><path d="M-38 140 H38 V186 H-38Z" fill={GO} /></g><g transform="translate(220 8)"><rect x={-9} y={0} width={18} height={70} fill={GO_L} /><path d="M-10 70 h20 v80 l-20 -14Z" fill="#B9C4CC" /></g></g>
      {/* nắng xiên, bụi gỗ */}
      <path d={cua ? "M110 420 L700 420 L1000 1640 L300 1640Z" : "M580 440 L950 440 L760 1600 L180 1600Z"} fill="#FFE9B0" opacity={0.2} />{Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={240 + rnd(i) * 660 + Math.sin(f / 30 + i) * 20} cy={(500 + rnd(i + 7) * 1000 + f * 0.6) % 1560} r={2.5 + rnd(i) * 3} fill="#FFF0C0" opacity={0.6} />)}
      <path d="M0 1340 H1080 V1920 H0Z" fill="#A67C50" stroke={L} strokeWidth={5} />{[1420, 1540, 1700].map((y) => <path key={y} d={`M0 ${y} Q540 ${y - 18} 1080 ${y}`} stroke="#8A6440" strokeWidth={6} fill="none" />)}
      {/* ghế xếp hàng */}
      {!cua && [[90, 1330, 0.86], [230, 1350, 0.9], [960, 1330, 0.92]].map(([x, y, s], i) => <g key={i}>{GheX(x, y, s)}</g>)}{cua && <g>{GheX(850, 1400, 1.05)}{GheX(1010, 1440, 1.1)}</g>}{!cua && !ban && GheX(630, 1380, 0.94)}
      {/* ván dựng góc */}<g transform={`translate(${cua ? 60 : 1010} 1370) rotate(${cua ? -6 : 6})`} stroke={L} strokeWidth={5}>{[0, 1, 2].map((k) => <rect key={k} x={-50 + k * 34} y={-760 + k * 70} width={30} height={760 - k * 70} fill={[GO_L, "#C9985E", GO][k]} />)}</g>
      {ban ? <g transform="translate(620 1720)" stroke={L} strokeWidth={6}>{/* bàn thợ, ghế lật ngược, nêm ở gầm */}
        <path d="M-230 -230 V80 M230 -230 V80" strokeWidth={34} /><path d="M-230 -230 V80 M230 -230 V80" stroke={GO_D} strokeWidth={24} /><rect x={-290} y={-266} width={580} height={46} fill={GO} /><g transform="translate(20 -590) rotate(180) scale(1.15)"><Ghe khoa={1} /></g><g transform="translate(20 -428)"><circle r={54} fill="none" stroke="#FFE08A" strokeWidth={7} strokeDasharray="18 12" transform={`rotate(${f * 1.4})`} /><path d="M-13 -34 H13 L9 34 H-9Z" fill="#F0CC80" /></g><path d="M-210 -266 q-10 -60 40 -66 q60 4 46 66Z" fill="#8A6A4A" /></g>
        : <g transform={`translate(${cua ? 300 : 330} 1660)`} stroke={L} strokeWidth={6}><rect x={-170} y={-70} width={340} height={40} fill={GO} /><path d="M-130 -30 V60 M130 -30 V60" strokeWidth={24} /><path d="M-130 -30 V60 M130 -30 V60" stroke={GO_D} strokeWidth={15} />{!cua && <path d="M-110 -70 H120 V-100 H-110Z" fill="#D8AE78" />}</g>}
      {/* phoi bào */}
      {Array.from({ length: 34 }).map((_, i) => { const x = rnd(i) * 1080, y = 1480 + rnd(i + 11) * 400, s = 0.7 + rnd(i + 4) * 0.9; return <path key={i} d="M0 0 q20 -26 38 -4 q8 20 -14 20 q-16 -4 -6 -16" transform={`translate(${x} ${y}) scale(${s}) rotate(${rnd(i) * 180})`} fill="none" stroke={i % 2 ? "#F0D09A" : "#DDB070"} strokeWidth={8} strokeLinecap="round" />; })}
      {cua && <g transform="translate(900 1760) scale(1.7)"><Ghe khoa={0} /></g>}
    </g>
  );
};

/* ---------- 8. Đường lên núi, chiều: đoàn áo trắng giữa hai hàng lính ---------- */
const Duong: React.FC<{ v?: string }> = () => {
  const f = useCurrentFrame();
  const P = (t: number) => { const pts: [number, number, number][] = [[270, 1650, 1], [520, 1430, 0.72], [770, 1280, 0.54], [620, 1140, 0.4], [400, 1050, 0.3], [500, 970, 0.22], [600, 915, 0.16]], u = Math.max(0, Math.min(0.9999, t)) * (pts.length - 1), k = Math.floor(u), e = u - k, a = pts[k], b = pts[k + 1]; return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e]; };
  return (
    <g><Troi g="chieu" h={1100} /><Quang x={260} y={620} r={460} c="#FFE0A0" o={0.9} /><circle cx={260} cy={620} r={74} fill="#FFF0C4" /><NuiTan g="chieu" x={620} y={940} s={1.2} />
      <path d="M0 1010 Q300 900 620 890 Q900 880 1080 960 V1920 H0Z" fill="#6A4E6A" stroke={L} strokeWidth={5} /><path d="M0 1200 Q360 1090 720 1120 Q940 1100 1080 1160 V1920 H0Z" fill="#7C5A66" /><path d="M0 1480 Q360 1340 800 1420 Q960 1420 1080 1400 V1920 H0Z" fill="#8E6A64" />
      <path d="M90 1920 Q150 1720 330 1560 Q560 1400 730 1290 Q800 1240 640 1170 Q420 1100 350 1060 Q340 1020 480 975 L590 900 L620 905 Q560 960 440 1024 Q420 1050 620 1110 Q900 1190 850 1290 Q760 1420 620 1540 Q520 1680 560 1920Z" fill="#E8BE8A" stroke={L} strokeWidth={5} />
      {[[60, 1260, 0.8], [980, 1180, 0.8], [900, 1010, 0.46], [200, 1060, 0.5], [1040, 1620, 1.5], [840, 1500, 0.9]].map(([x, y, s], i) => <Thong key={i} x={x} y={y} s={s} c="#3E3350" c2="#54446A" />)}
      {/* từ xa tới gần; cô cuối hàng (gần nhất) là Nhài */}
      {Array.from({ length: 17 }).map((_, i) => 16 - i).map((i) => { const [x, y, s] = P(i / 17.4 + (f % 600) * 0.00022), h = 560 * s, b = Math.abs(Math.sin(f / 8 + i)) * 8 * s; return <g key={i}>{i % 2 === 0 && i > 0 && <g><Giao x={x - 92 * s} y={y - 6} h={420 * s} /><Nguoi who="linh" x={x - 130 * s} y={y - 8 * s - b} size={h} back seed={i} /></g>}{i % 2 === 1 && <Nguoi who="linh" x={x + 150 * s} y={y + 6 * s - b} size={h} back seed={i} />}<Nguoi who={i === 0 ? "nhai" : i === 16 ? "dau" : "nhai"} x={x} y={y - b} size={h * (i === 0 ? 1.06 : 1)} back={i !== 0} expr="sad" seed={i} /></g>; })}
      {Array.from({ length: 24 }).map((_, i) => { const x = rnd(i) * 1080, y = 1600 + rnd(i + 4) * 300; return <path key={i} d={`M${x} ${y} q-8 -40 -20 -54 M${x} ${y} q2 -44 0 -62 M${x} ${y} q10 -36 24 -48`} stroke={i % 2 ? "#5A4258" : "#B08878"} strokeWidth={7} fill="none" strokeLinecap="round" />; })}
    </g>
  );
};

/* ---------- 9. Nhà hương trưởng Quý ---------- */
const NhaQuy: React.FC<{ v?: string }> = ({ v }) => {
  const f = useCurrentFrame(), dem = co(v, "dem"), m = mocs(v, [150]), ngoi = co(v, "ngoi"), com = co(v, "com");
  const tuong = dem ? "#3A3A58" : "#B07A4A", cot = dem ? "#4A2A34" : "#8A3A2A";
  return (
    <g><rect width={1080} height={1920} fill={tuong} />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 120} y={260} width={114} height={1040} fill={i % 2 ? (dem ? "#343452" : "#A87244") : tuong} stroke={dem ? "#26263E" : "#7E5230"} strokeWidth={4} />)}
      <rect width={1080} height={250} fill={dem ? "#22223A" : "#5E3826"} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 96} 0 L${i * 96 - 30} 240`} stroke={dem ? "#34344E" : "#7A4C32"} strokeWidth={22} />)}<rect y={226} width={1080} height={46} fill={cot} stroke={L} strokeWidth={5} /><path d="M0 250 H1080" stroke="#D9A93C" strokeWidth={5} opacity={dem ? 0.4 : 1} />
      {/* cửa buồng có rèm */}
      <g transform="translate(900 0)"><rect x={-130} y={470} width={280} height={860} fill={dem ? "#1A1A30" : "#4A2E22"} stroke={L} strokeWidth={8} />{co(v, "so") && <Quang x={10} y={900} r={240} o={0.4} />}<path d={`M-130 470 H150 V560 H-130Z`} fill="#A83A3A" stroke={L} strokeWidth={5} />{!com && !ngoi && <path d={`M-130 560 Q-60 ${820} -100 1200 H-130Z M150 560 Q110 820 130 1200 H150Z`} fill="#C04A44" stroke={L} strokeWidth={5} />}{(com || ngoi) && <path d="M-130 560 H150 V1200 Q110 1180 80 1200 Q40 1180 10 1200 Q-30 1180 -60 1200 Q-100 1180 -130 1200Z" fill="#C04A44" stroke={L} strokeWidth={5} />}</g>
      {/* tủ, vại, tranh, giá ống bút */}
      <g transform="translate(220 0)" stroke={L} strokeWidth={5}><rect x={-160} y={860} width={330} height={440} fill={dem ? "#4E3038" : "#7A4226"} /><path d="M-160 1010 H170 M-160 1150 H170 M5 860 V1300" fill="none" />{[-90, 80].map((x) => [940, 1080, 1220].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r={11} fill="#D9A93C" />))}<path d="M-120 860 q-20 -90 30 -110 q0 -30 30 -30 q30 0 30 30 q50 20 30 110Z" fill={dem ? "#5E6E8A" : "#5E8AA0"} /><path d="M40 860 v-70 h60 v70Z" fill="#B98450" /><path d="M54 790 l-10 -80 M70 790 l2 -96 M86 790 l14 -78" strokeWidth={8} /></g>
      <g transform="translate(560 560)" stroke={L} strokeWidth={6}><rect x={-130} y={-120} width={260} height={320} fill={dem ? "#A8A0A8" : "#F0E2C0"} /><path d="M-90 130 Q-40 -60 0 20 Q50 -90 96 130Z" fill={dem ? "#5E6A80" : "#7AA08A"} /><circle cx={60} cy={-60} r={24} fill="#D86A4A" /></g>
      {dem && <g><path d="M380 330 L640 330 L820 1500 L420 1500Z" fill="#9AB0E8" opacity={0.14} /><Quang x={860} y={420} r={420} c="#9AB4FF" o={0.35} /></g>}
      <path d="M0 1300 H1080 V1920 H0Z" fill={dem ? "#4A4660" : "#B98A58"} stroke={L} strokeWidth={5} />{Array.from({ length: 7 }).map((_, r) => <path key={r} d={`M0 ${1340 + r * r * 14} H1080`} stroke={dem ? "#34324C" : "#8E6438"} strokeWidth={5} />)}{Array.from({ length: 9 }).map((_, k) => <path key={k} d={`M${k * 135} 1300 L${(k - 4) * 190 + 540} 1920`} stroke={dem ? "#34324C" : "#8E6438"} strokeWidth={4} opacity={0.6} />)}
      {/* cột */}
      {(co(v, "cot") ? [60, 560] : [40, 1050]).map((x) => <g key={x}><rect x={x - 42} y={240} width={84} height={1160} fill={cot} stroke={L} strokeWidth={6} /><rect x={x - 24} y={240} width={14} height={1150} fill="#fff" opacity={0.14} /><path d={`M${x - 64} 1450 Q${x} 1474 ${x + 64} 1450 L${x + 50} 1390 H${x - 50}Z`} fill="#8A8A96" stroke={L} strokeWidth={5} /></g>)}
      {co(v, "so") && <g transform="translate(470 1830)" stroke={L} strokeWidth={6}><rect x={-340} y={-190} width={680} height={50} fill={GO} /><path d="M-300 -140 V80 M300 -140 V80" strokeWidth={34} /><path d="M-300 -140 V80 M300 -140 V80" stroke={GO_D} strokeWidth={24} /><path d="M-210 -190 L-170 -240 H120 L150 -190Z" fill="#F4E8CC" />{[0, 1, 2].map((k) => <path key={k} d={`M${-150 + k * 4} ${-228 + k * 13} h${230}`} strokeWidth={4} stroke="#4A4048" />)}<rect x={200} y={-222} width={80} height={32} rx={6} fill="#2A2630" /></g>}
      {ngoi && <g><g transform="translate(540 1690) scale(1.7)"><Ghe khoa={-1} /></g><g transform={`translate(540 1690) scale(1.7)`} opacity={di(f, m[0], m[0] + 4)}><g stroke="#BFD8FF" strokeWidth={4}><rect x={-76} y={-48} width={152} height={15} fill="#6E8AC8" opacity={0.85} /><rect x={-76} y={-26} width={152} height={15} fill="#6E8AC8" opacity={0.85} /></g><Quang x={0} y={-30} r={130} c="#9AC0FF" o={0.7} /></g></g>}
      {com && <g><g transform="translate(540 1770)"><ellipse rx={390} ry={96} fill="#D8B878" stroke={L} strokeWidth={6} /><ellipse cy={-18} rx={230} ry={58} fill="#8A2A24" stroke={L} strokeWidth={6} /><ellipse cy={-26} rx={200} ry={46} fill="#B8382E" stroke={L} strokeWidth={4} />{[[-110, -34, "#E8F0EE"], [-20, -50, "#E8B250"], [70, -30, "#7AB05A"], [130, -38, "#E8F0EE"], [10, -10, "#D8743A"]].map(([x, y, c], i) => <g key={i} stroke={L} strokeWidth={4}><path d={`M${+x - 36} ${y} Q${x} ${+y + 46} ${+x + 36} ${y}Z`} fill="#F4F0E6" /><ellipse cx={+x} cy={+y} rx={36} ry={12} fill={c as string} /></g>)}<KhoiBay x={-20} y={-70} h={150} /></g></g>}
    </g>
  );
};

/* ---------- 10. Nhà ông Thạc, không có ghế ---------- */
const NhaThac: React.FC<{ v?: string }> = ({ v }) => {
  const f = useCurrentFrame();
  return (
    <g><rect width={1080} height={1920} fill="#9A7248" />{Array.from({ length: 60 }).map((_, i) => <path key={i} d={`M${rnd(i) * 1080} ${300 + rnd(i + 5) * 900} q30 ${-8 + rnd(i) * 16} 60 0`} stroke={i % 2 ? "#7E5A36" : "#B68C5C"} strokeWidth={6} fill="none" />)}
      <path d="M-20 0 H1100 V250 L540 130 L-20 250Z" fill="#B8924E" stroke={L} strokeWidth={6} />{Array.from({ length: 36 }).map((_, i) => <path key={i} d={`M${i * 31} 0 l${(i - 18) * 1.4} ${150 + rnd(i) * 40}`} stroke="#8E6A30" strokeWidth={5} />)}<path d="M0 262 L540 142 L1080 262" stroke={L} strokeWidth={34} fill="none" /><path d="M0 262 L540 142 L1080 262" stroke={GO} strokeWidth={22} fill="none" />
      <clipPath id="mcCuaThac"><path d="M330 440 H750 V1230 H330Z" /></clipPath><g clipPath="url(#mcCuaThac)"><Troi g="chieu" h={1240} /><Quang x={640} y={900} r={300} c="#FFE0A0" o={0.9} /><NuiTan g="chieu" x={540} y={1120} s={0.62} /><path d="M300 1100 Q540 1050 800 1110 V1300 H300Z" fill="#7C6A5A" /></g><path d="M330 440 H750 V1230 H330Z" fill="none" stroke={L} strokeWidth={32} /><path d="M330 440 H750 V1230 H330Z" fill="none" stroke={GO_D} strokeWidth={22} />
      <path d="M350 1230 L730 1230 L900 1800 L180 1800Z" fill="#FFD08A" opacity={0.22} />
      {/* bàn thờ nhỏ của mẹ Nhài, nón, dụng cụ, giỏ phoi */}
      <g transform="translate(170 700)" stroke={L} strokeWidth={5}><rect x={-130} y={0} width={260} height={26} fill={GO} /><path d="M-110 26 l20 60 M110 26 l-20 60" /><path d="M-26 0 q-10 -44 26 -46 q36 2 26 46Z" fill="#8AA8B4" /><path d="M-8 -46 v-50 M8 -46 v-58" stroke="#A8482E" strokeWidth={6} /><KhoiBay x={8} y={-106} h={160} w={6} /><circle cx={-82} cy={-22} r={20} fill="#E8862E" /><circle cx={82} cy={-22} r={20} fill="#E0B030" /></g>
      <g transform="translate(910 560)" stroke={L} strokeWidth={5}><path d="M-100 60 L0 -50 L100 60 Q0 96 -100 60Z" fill="#E8D09A" /><path d="M-66 40 Q0 64 66 40 M-34 10 Q0 24 34 10" fill="none" stroke="#B89A5A" /></g><g transform="translate(900 760)" stroke={L} strokeWidth={5}><path d="M-110 0 H110" strokeWidth={14} stroke={GO_D} /><path d="M-70 6 v30 h18 l36 120 h-62Z" fill="#B9C4CC" /><path d="M30 6 V120" strokeWidth={15} /><path d="M30 6 V120" stroke={GO_L} strokeWidth={8} /><rect x={-4} y={116} width={68} height={40} fill={GO} /></g>
      <path d="M0 1230 H1080 V1920 H0Z" fill="#A87E54" stroke={L} strokeWidth={5} />
      {/* những thứ ông đóng bây giờ: giường nôi, chõng, đòn gánh, hòm; không cái ghế nào */}
      <g transform="translate(960 1290)" stroke={L} strokeWidth={5}><path d="M-90 -110 H90 L70 0 H-70Z" fill={GO_L} /><path d="M-96 6 Q0 50 96 6" fill="none" strokeWidth={14} /><path d="M-60 -104 v100 M-20 -104 v104 M20 -104 v104 M60 -104 v100" fill="none" /></g><g transform="translate(110 1300)" stroke={L} strokeWidth={5}><rect x={-100} y={-150} width={190} height={150} fill={GO} /><path d="M-100 -100 H90" /><rect x={-18} y={-116} width={30} height={34} fill="#D9A93C" /></g>
      {/* chiếu, mâm cơm */}
      <path d="M170 1480 H910 L1010 1800 H70Z" fill="#E0C07A" stroke={L} strokeWidth={6} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${160 - i * 9} ${1506 + i * 28} H${920 + i * 9}`} stroke="#B8923E" strokeWidth={5} opacity={0.7} />)}<path d="M200 1496 H884 M96 1776 H984" stroke="#B83A2E" strokeWidth={12} />
      {!co(v, "can") && <g transform="translate(540 1660)"><ellipse cy={14} rx={170} ry={44} fill="#000" opacity={0.25} /><ellipse rx={160} ry={42} fill="#C9A468" stroke={L} strokeWidth={6} />{[[-80, -8, "#FBF8EE"], [80, -8, "#FBF8EE"], [0, -20, "#7AB05A"], [-10, 14, "#C8743A"]].map(([x, y, c], i) => <g key={i} stroke={L} strokeWidth={4}><path d={`M${+x - 34} ${y} Q${x} ${+y + 44} ${+x + 34} ${y}Z`} fill="#8A9AA4" /><ellipse cx={+x} cy={+y} rx={34} ry={11} fill={c as string} /></g>)}<KhoiBay x={-80} y={-26} h={130} /><KhoiBay x={80} y={-26} h={130} i={2} /></g>}
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={360 + rnd(i) * 420 + Math.sin(f / 26 + i) * 18} cy={(560 + rnd(i + 3) * 900 + f * 0.5) % 1500} r={3} fill="#FFE8B0" opacity={0.6} />)}
    </g>
  );
};

/* ---------- 11. Vòng mười bảy cây cổ thụ ---------- */
const Rung: React.FC<{ v?: string }> = ({ v }) => {
  const f = useCurrentFrame(), dem = co(v, "dem"), m = mocs(v, [50, 100]);
  const lay = (i: number) => dem ? (i === 8 ? Math.sin((f - m[0]) / 5) * 7 * di(f, m[0], m[0] + 8) : Math.sin((f - m[1] - i * 2) / 5) * 6 * di(f, m[1] + i * 1.5, m[1] + i * 1.5 + 10)) : 0;
  const la = dem ? ["#2E5A62", "#3A6E70", "#244852", "#4A8480"] : ["#4E9A4A", "#6AB85A", "#3E8444", "#8ACC6A"];
  const Cay: React.FC<{ i: number }> = ({ i }) => { const r = lay(i); return (
    <g strokeLinejoin="round"><ellipse cy={6} rx={110} ry={22} fill="#000" opacity={0.28} />
      <path d="M-40 0 Q-84 20 -120 24 M40 0 Q84 18 116 26 M-12 6 Q-20 26 -44 40 M16 6 Q24 26 50 38" stroke={L} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M-40 0 Q-84 20 -120 24 M40 0 Q84 18 116 26 M-12 6 Q-20 26 -44 40 M16 6 Q24 26 50 38" stroke={dem ? "#4A4456" : "#7A5A40"} strokeWidth={17} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${r * 0.5})`}><path d="M-52 8 Q-34 -120 -46 -240 L-90 -330 L-60 -340 L-14 -270 L0 -350 L24 -350 L26 -266 L80 -340 L104 -324 L46 -236 Q36 -110 54 8Z" fill={dem ? "#4A4456" : "#7A5A40"} stroke={L} strokeWidth={6} />
        {/* vết tích thanh ghế cũ kẹt trong thân */}<path d="M-46 -62 H46 M-44 -86 H44" stroke={dem ? "#7A748A" : "#B98450"} strokeWidth={9} strokeLinecap="round" />
        <g transform={`rotate(${r} 0 -330)`} stroke={L} strokeWidth={6}>{[[-120, -350, 84], [120, -354, 82], [-60, -430, 96], [70, -430, 92], [0, -360, 92], [0, -490, 76]].map(([x, y, q], j) => <circle key={j} cx={x} cy={y} r={q} fill={la[(j + i) % 4]} />)}<path d="M-100 -400 q20 -22 44 -8 M30 -480 q22 -20 44 -4 M60 -390 q20 -18 40 -4" stroke={dem ? "#7AB4AC" : "#B8E88A"} strokeWidth={8} fill="none" strokeLinecap="round" /></g></g>
      {dem && Math.abs(r) > 1 && [0, 1, 2].map((k) => { const t = ((f + k * 11 + i * 5) % 40) / 40; return <path key={k} d="M0 0 q9 -12 20 0 q-10 11 -20 0Z" fill="#9ADBC8" opacity={1 - t} transform={`translate(${(rnd(i + k) - 0.5) * 240} ${-330 + t * 300}) rotate(${f * 6})`} />; })}</g>); };
  return (
    <g><Troi g={dem ? "dem" : "ngay"} h={1100} />{dem && <g><circle cx={230} cy={260} r={70} fill="#F6EFC8" /><Quang x={230} y={260} r={260} c="#F6EFC8" o={0.5} /></g>}<NuiTan g={dem ? "dem" : "ngay"} x={560} y={850} s={0.92} may={false} />
      {/* mây trắng hình ngựa trên đỉnh */}
      <g transform={`translate(${330 + f * 0.12} 150) scale(.36)`} opacity={dem ? 0.5 : 0.96} fill="#fff">{[[260, 130, 70], [190, 210, 56], [120, 270, 44], [330, 200, 72], [370, 300, 84], [460, 380, 108], [580, 390, 112], [700, 390, 112], [800, 420, 96], [330, 420, 70], [280, 540, 40], [230, 600, 34], [420, 540, 44], [430, 640, 34], [760, 560, 50], [780, 660, 38], [850, 560, 44], [880, 660, 36], [900, 400, 52], [970, 460, 46], [1010, 540, 40]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y + Math.sin(f / 30 + i) * 4} rx={r * 1.12} ry={r * 0.92} />)}<path d="M270 70 L290 -6 L320 72Z" /></g>
      <path d="M0 870 Q300 800 560 822 Q840 800 1080 880 V1920 H0Z" fill={dem ? "#24405A" : "#7EAE62"} stroke={L} strokeWidth={5} />{[40, 180, 930, 1050].map((x, i) => <Thong key={x} x={x} y={900 + i * 6} s={0.66} c={dem ? "#16283E" : "#3E7048"} c2={dem ? "#1E3650" : "#4E8654"} />)}
      <ellipse cx={540} cy={1290} rx={300} ry={190} fill={dem ? "#34587A" : "#C6DC8C"} /><Quang x={540} y={1290} r={360} ry={230} c={dem ? "#9AC4FF" : "#FFF6C0"} o={0.6} />
      {Array.from({ length: 34 }).map((_, i) => { const x = rnd(i) * 1080, y = 940 + rnd(i + 4) * 940; return <path key={i} d={`M${x} ${y} q-6 -24 -14 -32 M${x} ${y} q2 -28 0 -40 M${x} ${y} q8 -22 16 -30`} stroke={dem ? "#3E6A84" : "#A8CC72"} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      <Vong cy={1270} rx={430} ry={300} s0={0.4} s1={0.62} ve={(i) => <Cay i={i} />} giua={<g transform="translate(540 1290)"><ellipse rx={60} ry={16} fill={dem ? "#22384E" : "#8EAA62"} /><path d="M-20 -4 l10 -10 h22 l10 10Z" fill="#A8A0A8" stroke={L} strokeWidth={4} /></g>} />
    </g>
  );
};

export const MAM_CO_BACKGROUNDS: Record<string, { label: string; variants?: Record<string, string>; render: (v?: string) => React.ReactNode }> = {
  mamCoSan: { label: "Sân đá trên núi Tản ban đêm: vòng 17 ghế quanh mâm cỗ, đuốc, lính (vẽ sẵn người; phụ đề đặt captionTop≈1640)", variants: { co: "mười bảy cô gái áo trắng ngồi ghế", rom: "mười bảy hình nhân rơm ngồi ghế", huong: "cây hương to cháy cao giữa mâm", quan: "có Cao Biền (cần cast caoBien, caoBienGuom)", bia: "dùng làm ảnh bìa", cung: "lần lượt cả vòng cùng động (3 mốc c)", rap: "đuốc rạp xuống một phía (mốc c)", sangMay: "mây đỉnh núi xoáy sáng", cay: "ghế mọc rễ thành cây non nâng các cô lên (2 mốc c), mâm đã thành tro" }, render: (v) => <San v={v} /> },
  mamCoTroi: { label: "Ngửa nhìn trời đêm núi Tản: vệt trắng hình ngựa lướt qua mây, dưới là hình nhân rơm quay lưng (3 mốc c)", variants: { vet: "có vệt trắng" }, render: (v) => <TroiDem v={v} /> },
  mamCoNgua: { label: "Đức Thánh Tản: khối sáng không rõ mặt trên ngựa trắng khổng lồ", variants: { ra: "ngựa bước ra khỏi mây, sân và người bé xíu bên dưới", gan: "gần, nửa người ngựa giữa mây", nhin: "ngựa cúi nhìn mâm cỗ, các cô nắm tay nhau quay lưng", xa: "ngựa xa dần vào mây, sân còn vòng cây non; người đứng giữa y≈1500" }, render: (v) => <Ngua v={v} /> },
  mamCoTren: { label: "Vòng 17 ghế nhìn thẳng từ trên xuống, quan áo tía xoay gươm giữa vòng", variants: { xoay: "gươm xoay hết hướng này sang hướng khác" }, render: () => <Tren /> },
  mamCoGan: { label: "Góc gần trên sân đá núi Tản, đặt diễn viên y≈1840 (người to 800–1000)", variants: { co: "cung ghế xa có các cô", rom: "cung ghế xa là hình nhân rơm", vang: "ghế trống", chieu: "chiều", sang: "rạng sáng, đuốc tắt", romDo: "hình nhân đổ, rơm bung (bên trái)", linh: "có lính đứng sau", lung: "lưng ghế to sau người ngồi giữa", huong: "mâm và cây hương to sát ống kính bên trái", phu: "lưng một cô ngồi ghế sát ống kính", thap: "nhìn từ dưới đất lên trời, hai đuốc", anhSang: "ánh sáng trắng từ trời bên trái đổ xuống" }, render: (v) => <Gan v={v} /> },
  mamCoNui: { label: "Chân núi Tản ba đỉnh (đỉnh giữa xòe như tán), đứng y≈1790", variants: { ngay: "ban ngày", quan: "đoàn quân cờ tía kéo tới phía xa", chan: "sát chân núi, trại quân, bàn bùa", chieuTa: "chiều tà", xuong: "quân lặng lẽ rút, cờ đổ" }, render: (v) => <Nui v={v} /> },
  mamCoXuong: { label: "Xưởng mộc thời xưa dưới chân núi: ghế, ván, đồ nghề, phoi bào; đứng y≈1600–1830", variants: { ngay: "ban ngày", ban: "bàn thợ có ghế lật ngược, khoanh cái nêm", cua: "góc cửa lớn nhìn ra núi" }, render: (v) => <Xuong v={v} /> },
  mamCoDuong: { label: "Đường núi chiều: đoàn con gái áo trắng giữa hai hàng lính (cần cast nhai, dau, linh)", variants: { chieu: "chiều" }, render: (v) => <Duong v={v} /> },
  mamCoNhaQuy: { label: "Nhà gỗ hương trưởng: cột sơn, cửa buồng rèm đỏ bên phải; đứng y≈1700", variants: { ngay: "ban ngày", dem: "đêm trăng", so: "bàn có tờ danh sách trước mặt", ngoi: "ghế giữa nhà, chốt ma kẹp chân (mốc c)", com: "mâm cơm trên chiếu, đứng sau mâm y≈1540", cot: "cột giữa nhà để dựa" }, render: (v) => <NhaQuy v={v} /> },
  mamCoNhaThac: { label: "Nhà tranh thợ mộc, chiếu trải giữa nền, không có ghế; ngồi y≈1640", variants: { chieu: "nắng chiều", khach: "có khách", can: "cận, bỏ mâm cơm" }, render: (v) => <NhaThac v={v} /> },
  mamCoRung: { label: "Vòng mười bảy cây cổ thụ trên sườn núi Tản, mây hình ngựa", variants: { ngay: "ban ngày", dem: "đêm trăng: một cây động rồi cả vòng động theo (2 mốc c)" }, render: (v) => <Rung v={v} /> },
  mamCoCan: { label: "Ảnh cận tập Mâm cỗ bẫy Thánh", variants: CLOSEUP_MC_LABELS, render: (v) => <CloseupMC v={v} /> },
};
