import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { LINE } from "../Character";
import { FONT, Quang, r01, useHas } from "../SceneryVotVong";
import { Chieu3, Khoi, Nen, useId2, Vien } from "./AoKhauDen";
import { AoBe, Ng, Roi, VitCon, X } from "./AoKhauNguoi";

/* ĐỀN LÀNG của cụ Hợi (nhỏ, vách gỗ, mái cọ). CHỖ NÉP: mép PHẢI khung cửa. Thằng bé chăn vịt (Khang) và thằng cu cuối truyện đứng đúng một chỗ, cùng một khung hình. */

const Mua: React.FC<{ n?: number; x0?: number; x1?: number; y0?: number; y1?: number }> = ({ n = 46, x0 = -40, x1 = 1120, y0 = 0, y1 = 1500 }) => { const f = useCurrentFrame(); return <g stroke="#DCEAF0" strokeWidth={4} strokeLinecap="round" opacity={0.62}>{Array.from({ length: n }).map((_, i) => { const t = (f / (13 + r01(i) * 8) + r01(i, 2)) % 1, x = x0 + r01(i, 3) * (x1 - x0), y = y0 + t * (y1 - y0); return <path key={i} d={`M${x} ${y} l-9 46`} />; })}</g>; };
const Cau: React.FC<{ x: number; y: number; s?: number; i?: number; c?: string }> = ({ x, y, s = 1, i = 0, c = "#5E9A5A" }) => { const f = useCurrentFrame(), a = Math.sin(f / 26 + i) * 2; return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a * 0.4})`}><path d="M-11 0 Q4 -260 -4 -520 H10 Q16 -260 13 0Z" fill="#A89A80" stroke={LINE} strokeWidth={4} />{[90, 190, 290, 390].map((k) => <path key={k} d={`M-8 ${-k} h20`} stroke="#7A6C56" strokeWidth={4} />)}{[-78, -46, -16, 16, 46, 78].map((g) => <path key={g} transform={`translate(3 -520) rotate(${g + a})`} d="M0 0 Q-26 -90 0 -190 Q26 -90 0 0Z" fill={c} stroke={LINE} strokeWidth={3.4} />)}</g>; };

/** thằng bé nép mép cửa: nửa người khuất sau cánh cửa */
const Nep: React.FC<{ w: "be" | "beMoi"; mua?: boolean; vay?: boolean }> = ({ w, mua, vay }) => { const f = useCurrentFrame(), b = Math.sin(f / 9); return <Roi w={w} x={716} y={1340} s={1.62} ng={-5} dau={-9} e="happy" mat="to" nhin={-7} t={vay ? [640, 1130] : [676, 1226]} gt={vay ? -1 : 1} chan={[b * 13, -b * 13]} them={mua ? { hairColor: "#1A1416", wet: true } : undefined} />; };

/** TRONG ĐỀN LÀNG nhìn ra cửa. */
export const Cua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useId2("cua"), mua = has("mua"), dem = has("dem"), gan = has("gan"), rang = has("rang");
  const sky = dem ? ["#141C34", "#2E3A58"] : mua ? ["#7E929A", "#B4C0BC"] : rang ? ["#F2B88A", "#FFF0CC"] : ["#A8D4D8", "#FFF6DA"];
  return (
    <g transform={gan ? "translate(-640 -760) scale(1.72)" : undefined}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sky[0]} /><stop offset="100%" stopColor={sky[1]} /></linearGradient></defs>
      <rect width={W} height={1360} fill={dem ? "#4A3226" : "#9A7048"} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${i * 108} 200 V1340`} stroke={dem ? "#33211A" : "#7A5434"} strokeWidth={7} />)}
      {/* ngoài cửa: sân, ao vịt, đồi quế xa */}
      <rect x={300} y={330} width={480} height={1000} fill={`url(#${id})`} />
      <path d="M300 800 Q400 690 520 760 Q640 660 780 770 V1000 H300Z" fill={dem ? "#1E2C34" : mua ? "#6E8A80" : "#86AE80"} /><path d="M300 900 H780 V1040 H300Z" fill={dem ? "#26384A" : mua ? "#8EA4A6" : "#A8CED0"} />{[930, 970, 1010].map((y, i) => <path key={y} d={`M${330 + ((f + i * 90) % 300)} ${y} q30 -8 60 0`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.6} />)}
      <Cau x={360} y={1010} s={0.9} c={mua ? "#5A7E68" : dem ? "#2E4A3E" : undefined} /><path d="M300 1030 H780 V1330 H300Z" fill={dem ? "#3A3436" : mua ? "#8E7A62" : "#CDAE80"} /><path d="M300 1030 Q540 1010 780 1030" stroke={dem ? "#2A4A34" : "#6E9A5A"} strokeWidth={16} fill="none" />
      {has("vit") && [0, 1, 2].map((i) => <VitCon key={i} x={400 + i * 74 + ((f * 0.5) % 40)} y={1190 + (i % 2) * 24} s={0.72} i={i} k={-1} />)}
      {mua && <g><clipPath id={`${id}c`}><rect x={300} y={330} width={480} height={1000} /></clipPath><g clipPath={`url(#${id}c)`}><Mua x0={280} x1={800} y0={300} y1={1300} n={40} />{[380, 470, 590].map((x, i) => <ellipse key={x} cx={x} cy={1240 + i * 20} rx={10 + ((f + i * 9) % 24) * 1.6} ry={3 + ((f + i * 9) % 24) * 0.4} fill="none" stroke="#E4EEF0" strokeWidth={3} opacity={0.6} />)}</g></g>}
      {has("be") && <Nep w="be" mua={mua} />}{has("beMoi") && <Nep w="beMoi" vay={has("vao")} />}
      {has("dep") && <g transform="translate(640 1300)">{[-26, 26].map((x) => <g key={x} transform={`translate(${x} 0)`}><ellipse rx={19} ry={11} fill="#3E86C8" stroke={LINE} strokeWidth={4} /><path d="M-12 -3 Q0 -20 12 -3" stroke="#F2C94C" strokeWidth={6} fill="none" /></g>)}</g>}
      {/* khung cửa, cánh cửa: cánh PHẢI che nửa người đứng nép */}
      <path d="M262 1350 V292 H818 V1350 H780 V332 H300 V1350Z" fill={dem ? "#5A3A28" : "#7E4C2A"} stroke={LINE} strokeWidth={6} />
      <path d="M300 330 L176 372 V1410 L300 1336Z" fill={dem ? "#5E3E2A" : "#8E5A34"} stroke={LINE} strokeWidth={6} /><path d="M278 420 L200 446 V840 L278 812Z M278 880 L200 910 V1300 L278 1262Z" fill="none" stroke="#5A361E" strokeWidth={6} />
      <path d="M736 330 L904 372 V1410 L736 1336Z" fill={dem ? "#5E3E2A" : "#8E5A34"} stroke={LINE} strokeWidth={6} /><path d="M762 420 L878 446 V840 L762 812Z M762 880 L878 910 V1300 L762 1262Z" fill="none" stroke="#5A361E" strokeWidth={6} /><circle cx={762} cy={846} r={11} fill="#C8A040" stroke={LINE} strokeWidth={4} />
      {/* ngón tay bé bám mép cánh cửa */}
      {(has("be") || (has("beMoi") && !has("vao"))) && <g>{[0, 1, 2].map((i) => <ellipse key={i} cx={738} cy={1118 + i * 17} rx={15} ry={9} fill={has("be") ? "#C08A60" : "#D8A67E"} stroke={LINE} strokeWidth={3} />)}</g>}
      {/* mái cọ, xà, bảng chữ, nón, chổi, trống */}
      <path d="M0 0 H1080 V210 H0Z" fill={dem ? "#33241C" : "#6A4A30"} stroke={LINE} strokeWidth={5} />{Array.from({ length: 28 }).map((_, i) => <path key={i} d={`M${i * 40} 0 l-10 200`} stroke={dem ? "#4A3626" : "#8A6844"} strokeWidth={9} />)}<rect x={-10} y={196} width={1100} height={40} fill="#5E3A22" stroke={LINE} strokeWidth={5} />
      <g transform="translate(94 620)"><circle r={66} fill="#E8D6A8" stroke={LINE} strokeWidth={5} /><circle r={44} fill="none" stroke="#B89A66" strokeWidth={4} /><circle r={22} fill="none" stroke="#B89A66" strokeWidth={4} /></g>
      <g transform="translate(990 700)"><path d="M0 -240 V0" stroke="#5E3A22" strokeWidth={9} /><path d="M-60 0 Q-80 80 -60 160 H60 Q80 80 60 0Z" fill="#B8402C" stroke={LINE} strokeWidth={5} /><ellipse rx={60} ry={16} fill="#F0DCB0" stroke={LINE} strokeWidth={5} /><path d="M-66 40 H66 M-66 120 H66" stroke={X.vang} strokeWidth={6} /></g>
      <rect x={380} y={236} width={320} height={64} rx={6} fill="#7E1A14" stroke="#D8A848" strokeWidth={5} /><text x={540} y={282} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill="#FFE08A" textLength={262}>ĐỀN LÀNG QUẾ</text>
      {/* nền đất nện, chiếu */}
      <path d="M0 1350 H1080 V1960 H0Z" fill={dem ? "#4E382C" : "#B88C60"} stroke={LINE} strokeWidth={5} />{!dem && <path d={`M300 1350 H780 L${900} 1960 H180Z`} fill={mua ? "#DCE6E0" : "#FFF2C0"} opacity={0.34} />}
      {!has("khau") && <Chieu3 y0={1420} y1={1990} x0={200} x1={-20} toi={dem} />}
      {has("hoi") && <g><Roi w="hoiTreAo" x={330} y={1790} s={2.5} ng={Math.sin(f / 30) * 2} e="happy" mat={has("liec") ? "diu" : "nham"} nhin={has("liec") ? 11 : 0} dau={has("liec") ? 9 : Math.sin(f / 30) * 4} t={[120, 1290 + Math.sin(f / 22) * 30]} gt={-1} p={[560, 1180 - Math.sin(f / 22) * 30]} gp={1} gau={Math.sin(f / 30) * 14} dai={60} /></g>}
      {has("khau") && <g><Chieu3 y0={1420} y1={1990} x0={120} x1={-120} toi /><Khau /></g>}
      <Khoi x={960} y={1500} h={1100} k={0.22} />
      {mua && <rect width={W} height={H} fill="#24363E" opacity={0.16} />}{dem && <Vien k={0.6} />}<Vien k={0.36} />
    </g>
  );
};
/** đêm, cụ ngồi khâu áo bé dưới đèn dầu */
const Khau: React.FC = () => { const f = useCurrentFrame(), k = Math.sin(f / 11); return <g><Quang x={860} y={1430} r={620} k={1.1} /><g transform="translate(870 1600)"><rect x={-90} y={0} width={180} height={150} fill="#7A4A2A" stroke={LINE} strokeWidth={6} /><path d="M-40 0 Q-46 -50 0 -56 Q46 -50 40 0Z" fill="#5E8A9A" stroke={LINE} strokeWidth={5} /><path d="M-24 -56 Q-52 -120 -18 -186 H18 Q52 -120 24 -56Z" fill="#FFF4D0" opacity={0.75} stroke={LINE} strokeWidth={4} /><path d={`M0 ${-150 + Math.sin(f / 4) * 3} Q18 -96 0 -70 Q-18 -96 0 -150Z`} fill="#FFB03A" /></g>
  <Roi w="hoiTre" x={440} y={1810} s={2.7} quy e="happy" mat="diu" nhin={5} dau={8} cui={8} t={[330, 1610]} gt={0.8} p={[590 + k * 30, 1500 - k * 34]} gp={1} dai={60} boc={null} /><AoBe x={438} y={1540} s={1.28} r={-6} /><circle cx={334} cy={1622} r={25} fill="#EBC6A2" stroke={LINE} strokeWidth={5} /><path d={`M516 1590 Q560 ${1560 - k * 10} ${596 + k * 30} ${1494 - k * 34}`} stroke={X.kem} strokeWidth={5} fill="none" /><path d={`M${596 + k * 30} ${1494 - k * 34} l24 -26`} stroke="#E4ECF0" strokeWidth={7} strokeLinecap="round" /></g>; };

/** NGOÀI ĐỀN LÀNG. be = thằng bé đứng nép nhìn từ sau lưng · duoi = bị đuổi */
export const Ngoai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useId2("ngoai"), mua = has("mua"), rang = has("rang");
  const chay = (f * 5) % 900;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={mua ? "#6E828C" : rang ? "#E89A78" : "#7EC0CC"} /><stop offset="100%" stopColor={mua ? "#B8C2BC" : "#FFF2D0"} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${id})`} /><path d="M0 700 Q160 500 320 640 Q480 470 660 620 Q860 480 1080 660 V1100 H0Z" fill={mua ? "#5E7A74" : "#7EA67E"} />{Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={i * 76} cy={760 + (i % 3) * 22} rx={52} ry={70} fill={i % 4 === 1 ? "#A8704E" : i % 2 ? "#4E8A56" : "#5E9A5E"} stroke={LINE} strokeWidth={3} />)}
      <Cau x={96} y={1230} s={1.4} /><Cau x={190} y={1200} s={1.15} i={3} /><Cau x={1010} y={1220} s={1.5} i={5} />
      {/* đền mái cọ */}
      <rect x={250} y={760} width={640} height={560} fill="#9A7048" stroke={LINE} strokeWidth={6} />{[330, 810].map((x) => <rect key={x} x={x - 20} y={760} width={40} height={560} fill="#6E4628" stroke={LINE} strokeWidth={5} />)}<path d="M170 800 L340 460 H800 L970 800 Q900 770 830 806 Q760 772 690 806 Q620 772 570 806 Q500 772 430 806 Q360 772 300 806 Q230 776 170 800Z" fill="#8A6844" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />{Array.from({ length: 17 }).map((_, i) => <path key={i} d={`M${352 + i * 27.5} 470 L${200 + i * 46} 790`} stroke="#5E4428" strokeWidth={5} />)}
      <rect x={410} y={820} width={320} height={60} rx={6} fill="#7E1A14" stroke="#D8A848" strokeWidth={5} /><text x={570} y={863} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#FFE08A" textLength={260}>ĐỀN LÀNG QUẾ</text>
      <rect x={430} y={900} width={280} height={420} fill="#3E1E12" stroke={LINE} strokeWidth={6} /><Quang x={570} y={1080} r={270} k={0.95} /><path d="M480 1180 H660 L672 1316 H468Z" fill="#A8482A" stroke={LINE} strokeWidth={4} /><Nen x={500} y={1180} h={40} /><Nen x={640} y={1180} h={40} i={3} />
      {has("hau") && <Ng w="hoiTreAo" x={570} y={1310} size={330} p="dance" e="happy" />}
      <path d="M430 900 L346 930 V1366 L430 1320Z M710 900 L794 930 V1366 L710 1320Z" fill="#8E5A34" stroke={LINE} strokeWidth={5} />
      <path d="M0 1310 H1080 V1960 H0Z" fill={mua ? "#8A7256" : "#D0AE7E"} stroke={LINE} strokeWidth={5} /><path d="M430 1320 H710 L900 1960 H240Z" fill={mua ? "#9A8468" : "#E4C898"} />{Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${r01(i) * 1080} ${1360 + r01(i, 2) * 540} l8 -26 l8 26 M${r01(i) * 1080 + 12} ${1360 + r01(i, 2) * 540} l10 -18`} stroke="#5E8A4A" strokeWidth={5} fill="none" />)}
      {has("ao") && <g><ellipse cx={140} cy={1560} rx={260} ry={86} fill="#8EB8BC" stroke={LINE} strokeWidth={5} /><path d={`M${40 + (f % 60)} 1550 q30 -8 60 0`} stroke="#FFF" strokeWidth={5} fill="none" /><VitCon x={120} y={1530} s={0.8} /><VitCon x={220} y={1560} s={0.8} i={2} /></g>}
      {has("be") && <g><Ng w="be" x={800} y={1420} size={620} back p="idle" them={mua ? { wet: true } : undefined} /><VitCon x={930} y={1400} s={1} k={1} /><VitCon x={1000} y={1420} s={0.9} i={3} /></g>}
      {has("duoi") && <g><Ng w="d4" x={360} y={1560} size={760} e="angry" p="wave" />{(() => { const x = 560 + Math.min(chay, 300); return <g><Roi w="be" x={x} y={1640} s={1.75} ng={13} e="surprised" mat="to" nhin={-6} dau={-12} t={[x - 120, 1420]} p={[x + 110, 1400]} gt={-1} gp={1} chan={[Math.sin(f / 3) * 24, -Math.sin(f / 3) * 24]} /><VitCon x={x + 170} y={1650} s={1.1} k={-1} /><VitCon x={x + 240} y={1690} s={1.1} i={4} k={-1} /></g>; })()}</g>}
      {mua && <g><Mua n={70} y1={1960} /><rect width={W} height={H} fill="#24363E" opacity={0.16} /></g>}
      <Vien k={0.34} />
    </g>
  );
};
/** ĐỒNG: thằng bé chăn vịt thuê */
export const Dong: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(), id = useId2("dong"); return (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E8A878" /><stop offset="100%" stopColor="#FFF0C8" /></linearGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /><circle cx={250} cy={440} r={90} fill="#FFF6D8" /><path d="M0 760 Q180 560 380 700 Q560 540 760 690 Q920 590 1080 700 V1000 H0Z" fill="#8E9A86" />
    <g transform="translate(820 800) scale(0.42)"><rect x={-250} y={-200} width={500} height={330} fill="#9A7048" stroke={LINE} strokeWidth={10} /><path d="M-330 -170 L-190 -440 H190 L330 -170Z" fill="#8A6844" stroke={LINE} strokeWidth={10} /><rect x={-80} y={-90} width={160} height={220} fill="#FFC060" stroke={LINE} strokeWidth={8} /></g>
    <path d="M0 850 Q540 800 1080 850 V1960 H0Z" fill="#A8B45E" stroke={LINE} strokeWidth={5} />{Array.from({ length: 60 }).map((_, i) => { const y = 880 + (i % 10) * 34; return <path key={i} d={`M${(i * 173) % 1080} ${y} l-6 -30 M${(i * 173) % 1080 + 6} ${y} l6 -34`} stroke="#7A8A3A" strokeWidth={5} />; })}
    {!has("di") ? <g><path d="M-20 1260 Q300 1180 620 1240 Q900 1290 1100 1230 V1960 H-20Z" fill="#9CC0BA" stroke={LINE} strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${((i * 210 + f) % 1200) - 80} ${1330 + i * 84} q50 -12 100 0`} stroke="#F4FFF4" strokeWidth={7} fill="none" opacity={0.7} />)}{[[120, 1420], [240, 1480], [170, 1570], [840, 1400], [950, 1470], [880, 1590], [330, 1640]].map(([x, y], i) => <VitCon key={i} x={x + Math.sin(f / 30 + i) * 20} y={y} s={1.25} i={i} k={i > 2 && i < 6 ? 1 : -1} trang={i % 3 === 0} />)}<ellipse cx={550} cy={1700} rx={170} ry={34} fill="#8A7A4E" stroke={LINE} strokeWidth={5} /><Roi w="be" x={550} y={1700} s={2.4} e="sad" mat="mo" nhin={5} dau={5} p={[720, 1330]} gp={1} /><path d="M722 1700 L716 1080" stroke={LINE} strokeWidth={17} strokeLinecap="round" /><path d="M722 1700 L716 1080" stroke="#B8904E" strokeWidth={10} strokeLinecap="round" /><circle cx={720} cy={1334} r={26} fill="#C08A60" stroke={LINE} strokeWidth={6} /></g>
      : <g><path d="M430 860 H620 L900 1960 H160Z" fill="#D8B684" stroke={LINE} strokeWidth={5} />{(() => { const k = 1 - Math.min(f, 150) * 0.0022; return <g transform={`translate(540 1500) scale(${k}) rotate(${Math.sin(f / 8)})`}><Ng w="d1" x={0} y={-60} size={900} back /><path d="M-210 -330 Q0 -300 210 -330" stroke={LINE} strokeWidth={20} fill="none" /><g><circle cy={60} r={130} fill="none" stroke={LINE} strokeWidth={26} transform="scale(0.34 1)" /><path d="M-66 -90 H66 V-60 H-66Z" fill="#5A6270" stroke={LINE} strokeWidth={6} /></g><Ng w="be" x={0} y={30} size={640} e="sad" p="sit" /><g transform="translate(0 -96)"><path d="M-66 -40 Q0 -80 66 -40 Q90 40 0 56 Q-90 40 -66 -40Z" fill="#8A6A9A" stroke={LINE} strokeWidth={6} /><path d="M-20 -58 l20 -26 l20 26" fill="#8A6A9A" stroke={LINE} strokeWidth={6} /></g></g>; })()}<VitCon x={250} y={1740} s={1.5} /><VitCon x={380} y={1800} s={1.5} i={3} /></g>}
    <Vien k={0.36} /></g>); };
