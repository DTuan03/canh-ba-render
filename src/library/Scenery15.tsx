import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Bg, Dem, DenDau, Glow } from "./Scenery12";
import { HomGo } from "./Scenery14";

/* "Cái hòm khóa trong buồng" PHẦN 2: buồng bà Lành (hòm mở, nhìn qua khe cửa), giấc mơ bậc cửa buồng,
 * cận cảnh nôi tre tự đu đưa, chăn lõm, gối lõm, chậu nhôm có sợi tóc. Luật hình mục 02. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const useKnock = (on: boolean) => {
  const f = useCurrentFrame();
  if (!on) return 0;
  const t = (f % 150) / 30;
  return [0.05, 1.0, 1.95].reduce((m, s0) => Math.max(m, t >= s0 ? Math.exp(-(t - s0) * 14) : 0), 0);
};

/* Chùm chìa khóa đồng */
const ChumChia: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={22} fill="none" stroke="#C89A3A" strokeWidth={6} />
    {[-30, 10, 45].map((a, i) => (
      <g key={i} transform={`rotate(${a})`}>
        <rect x={-5} y={18} width={10} height={60} fill="#D8AA44" stroke={LINE} strokeWidth={2} />
        <rect x={5} y={60} width={14} height={8} fill="#D8AA44" stroke={LINE} strokeWidth={2} />
      </g>
    ))}
  </g>
);

/* ---------- Buồng bà Lành ban đêm: phản gỗ, bàn thờ treo nhỏ, cái hòm đặt giữa nền đất, đèn dầu dưới đất ----------
 * variants: open (nắp hòm mở) · knock (hòm rung ba tiếng, đèn chao) · door (nhìn qua khe cửa khép hờ) · dark (đèn tắt) */
export const BuongBaLanh: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const knock = useKnock(has("knock"));
  const flick = 1 + Math.sin(f / 3) * 0.06 + knock * 0.5;
  return (
    <g>
      <Bg c="#5A4636" light="#FFB860" lx={560} ly={1500} k={0} />
      {/* vách đất trát vôi cũ, loang */}
      <rect x={0} y={0} width={W} height={1320} fill="#8A7458" />
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={(i * 263) % 1080} cy={200 + ((i * 197) % 1000)} rx={60 + (i % 4) * 30} ry={30 + (i % 3) * 20} fill="#6E5A44" opacity={0.35} />)}
      <rect x={0} y={60} width={W} height={40} fill="#4A3020" stroke={LINE} strokeWidth={4} />
      {[120, 960].map((x) => <rect key={x} x={x} y={0} width={36} height={1320} fill="#5A3A26" stroke={LINE} strokeWidth={4} />)}
      {/* bàn thờ treo nhỏ trên vách: bát hương gia tiên, không ảnh */}
      <g transform="translate(560 640)">
        <rect x={-150} y={0} width={300} height={24} fill="#6A2A1A" stroke={LINE} strokeWidth={4} />
        <path d="M-130 24 L-110 80 M130 24 L110 80" stroke="#5A2416" strokeWidth={10} />
        <path d="M-40 0 Q-36 -50 0 -52 Q36 -50 40 0Z" fill="#C8B890" stroke={LINE} strokeWidth={4} />
        {[-14, 0, 14].map((x) => <line key={x} x1={x} y1={-50} x2={x} y2={-130} stroke="#B03A2A" strokeWidth={4} />)}
      </g>
      {/* nón lá, áo treo trên vách */}
      <path d="M800 380 L880 300 L960 380Z" fill="#C8A86A" stroke={LINE} strokeWidth={4} />
      <path d="M230 420 L330 420 L350 720 L210 720Z" fill="#5E4030" stroke={LINE} strokeWidth={4} />
      {/* nền đất nện */}
      <path d="M0 1320 L1080 1320 L1080 1920 L0 1920Z" fill="#4E3E30" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 151) % 1080} cy={1360 + ((i * 89) % 540)} r={3 + (i % 3)} fill="#3A2E24" />)}
      {/* phản gỗ bên trái */}
      <path d="M0 1240 L300 1240 L320 1290 L0 1290Z" fill="#7A5434" stroke={LINE} strokeWidth={4} />
      <rect x={0} y={1290} width={320} height={50} fill="#5A3A22" stroke={LINE} strokeWidth={4} />
      <rect x={260} y={1340} width={26} height={110} fill="#4A2E1A" stroke={LINE} strokeWidth={3} />
      {/* cái hòm giữa buồng */}
      <HomGo x={520} y={1560} s={1.25} lift={has("open") ? 1 : 0} knock={knock} />
      {has("open") && (
        <g>
          {/* nắp dựng ngược ra sau, lòng hòm tối */}
          <path d="M510 1270 L890 1270 L880 1130 L520 1130Z" fill="#6A3A22" stroke={LINE} strokeWidth={5} />
          <rect x={526} y={1272} width={364} height={30} fill="#0A0604" />
          <path d="M560 1280 Q650 1270 730 1290" stroke="#8A2020" strokeWidth={10} opacity={0.7} />
        </g>
      )}
      {/* đèn dầu dưới nền, chùm chìa khóa */}
      <DenDau x={940} y={1660} s={0.9} oil={0.4} flame={has("dark") ? 0 : flick} />
      <ChumChia x={330} y={1660} s={0.9} />
      {has("dark") ? <Dem deep /> : <rect width={W} height={H} fill="#1A1020" opacity={0.35} />}
      {!has("dark") && <Glow x={940} y={1540} r={820 * flick} k={1} />}
      {has("open") && !has("dark") && <Glow x={705} y={1290} r={260} k={0.35} />}
      {/* khe cửa khép hờ: hai cánh cửa gỗ tối che hai bên */}
      {has("door") && (
        <g>
          <rect x={0} y={0} width={340} height={H} fill="#140C08" />
          <rect x={740} y={0} width={340} height={H} fill="#140C08" />
          {[0, 1].map((k) => <rect key={k} x={k ? 740 : 300} y={0} width={40} height={H} fill="#2A1A10" stroke="#000" strokeWidth={4} />)}
          {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i < 3 ? 40 + i * 90 : 780 + (i - 3) * 90} y1={0} x2={i < 3 ? 40 + i * 90 : 780 + (i - 3) * 90} y2={H} stroke="#000" strokeWidth={3} opacity={0.5} />)}
        </g>
      )}
    </g>
  );
};

/* ---------- Giấc mơ: bậc cửa buồng dưới trăng, người đàn bà tóc dài áo đỏ ngồi quay lưng, đung đưa ----------
 * variants: drip (nước sẫm nhỏ tong tong xuống bậc) · still (ngừng đung đưa) */
export const MoBacCua: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sway = has("still") ? 0 : Math.sin(f / 22) * 4;
  return (
    <g>
      <rect width={W} height={H} fill="#141A2C" />
      {/* khung cửa buồng, ánh trăng hắt vào từ phía sau người ngồi */}
      <rect x={250} y={260} width={580} height={1180} fill="#2E3E66" stroke="#0A0A14" strokeWidth={10} />
      <rect x={250} y={260} width={580} height={1180} fill="#B8C8F0" opacity={0.18} />
      <rect x={210} y={220} width={660} height={50} fill="#1E1A20" />
      {[210, 830].map((x) => <rect key={x} x={x} y={220} width={40} height={1240} fill="#1E1A20" />)}
      {/* bậc gạch */}
      <path d="M150 1440 L930 1440 L980 1540 L100 1540Z" fill="#5A3A30" stroke="#0A0A14" strokeWidth={5} />
      <path d="M100 1540 L980 1540 L1080 1920 L0 1920Z" fill="#3A2622" />
      {/* người đàn bà ngồi quay lưng */}
      <g transform={`rotate(${sway} 540 1440)`}>
        <path d="M400 1440 Q390 1180 450 1060 L630 1060 Q690 1180 680 1440Z" fill="#9A1E1E" stroke="#0A0A14" strokeWidth={5} />
        <ellipse cx={540} cy={930} rx={95} ry={110} fill="#14100E" />
        {/* tóc xõa đến thắt lưng */}
        <path d="M445 920 Q430 1100 455 1330 Q540 1360 625 1330 Q650 1100 635 920 Q540 860 445 920Z" fill="#100C0C" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${470 + i * 28} 960 q${i % 2 ? 8 : -8} 180 ${i % 2 ? -4 : 4} 360`} stroke="#2A2224" strokeWidth={3} fill="none" />)}
      </g>
      {/* nước sẫm nhỏ xuống bậc */}
      {has("drip") && (
        <g>
          <ellipse cx={560} cy={1500} rx={90 + Math.min(60, f / 6)} ry={18 + Math.min(10, f / 30)} fill="#2A0A0A" opacity={0.85} />
          {[0, 1].map((k) => {
            const t = ((f + k * 22) % 44) / 44;
            return <ellipse key={k} cx={540 + k * 30} cy={1380 + t * 110} rx={6} ry={10} fill="#3A0A0A" opacity={1 - t * 0.3} />;
          })}
        </g>
      )}
      <rect width={W} height={H} fill="#6A7AB0" opacity={0.08} style={{ mixBlendMode: "screen" }} />
      <Glow x={540} y={700} r={600} k={0.25} />
    </g>
  );
};

/* ---------- Cận cảnh ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

/* Nôi tre đóng dở dưới hiên, sáng sớm sương, tự đu đưa; cây cau ngoài sân đứng im */
const CNoiTre: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 18) * 7;
  return (
    <g>
      <NenCan c="#B8BCB4" />
      {/* sân, cây cau đứng im trong sương */}
      <rect x={0} y={1100} width={W} height={820} fill="#9A6A50" />
      <rect x={820} y={160} width={26} height={940} fill="#6A6450" />
      {[-60, -20, 20, 60].map((r, i) => <path key={i} d={`M833 170 q${r * 2} ${-40 + Math.abs(r)} ${r * 4} ${60 + Math.abs(r)}`} stroke="#5A6A4A" strokeWidth={14} fill="none" />)}
      {/* hiên: cột, mái */}
      <rect x={0} y={0} width={W} height={120} fill="#5A3A26" />
      <rect x={60} y={120} width={40} height={1000} fill="#6A4630" stroke={LINE} strokeWidth={4} />
      {/* cái nôi treo dây, đu đưa */}
      <g transform={`rotate(${a} 520 200)`}>
        {[400, 640].map((x) => <line key={x} x1={520} y1={200} x2={x} y2={1020} stroke="#7A6A50" strokeWidth={5} />)}
        <path d="M330 1020 Q520 1180 710 1020 L700 1060 Q520 1220 340 1060Z" fill="#C8A060" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={350 + i * 42} y1={1030 + Math.sin((i / 8) * Math.PI) * 90} x2={355 + i * 42} y2={1070 + Math.sin((i / 8) * Math.PI) * 100} stroke="#8A6A3A" strokeWidth={4} />)}
        <path d="M330 1020 L710 1020" stroke="#8A6A3A" strokeWidth={8} />
      </g>
      {/* mấy thanh gỗ, cái bào để dưới đất */}
      <rect x={150} y={1500} width={400} height={30} fill="#C8A060" stroke={LINE} strokeWidth={4} transform="rotate(-6 350 1515)" />
      <rect x={640} y={1560} width={140} height={50} rx={8} fill="#7A5434" stroke={LINE} strokeWidth={4} />
      {/* sương */}
      <rect width={W} height={H} fill="#E8ECE8" opacity={0.28} />
    </g>
  );
};

/* Mặt chăn hoa đỏ khô ráo, một chỗ lõm dần xuống như có người vừa ngồi */
const CChanLom: React.FC = () => {
  const f = useCurrentFrame();
  const d = Math.min(1, Math.max(0, (f - 20) / 60));
  return (
    <g>
      <NenCan c="#B02A24" />
      {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={90 + (i % 4) * 300} cy={260 + Math.floor(i / 4) * 440} r={34} fill="#F0B040" opacity={0.7} />)}
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${60 + (i % 4) * 300} ${300 + Math.floor(i / 4) * 440} q30 -60 60 0 q30 60 60 0`} stroke="#E8604A" strokeWidth={6} fill="none" />)}
      {/* chỗ lõm: bóng tối hình bầu dục + nếp nhăn tỏa ra */}
      <ellipse cx={560} cy={1080} rx={260 * (0.6 + d * 0.4)} ry={150 * (0.6 + d * 0.4)} fill="#4A0A08" opacity={0.55 * d} />
      {Array.from({ length: 10 }).map((_, i) => {
        const ang = (i / 10) * Math.PI * 2;
        return <path key={i} d={`M${560 + Math.cos(ang) * 240} ${1080 + Math.sin(ang) * 140} L${560 + Math.cos(ang) * 420} ${1080 + Math.sin(ang) * 300}`} stroke="#6A1410" strokeWidth={6} opacity={0.6 * d} />;
      })}
      <rect width={W} height={H} fill="#FFE0B0" opacity={0.08} />
    </g>
  );
};

/* Gối cạnh đầu Thu lõm xuống một vệt, đêm */
const CGoiLom: React.FC = () => {
  const f = useCurrentFrame();
  const d = Math.min(1, Math.max(0, (f - 30) / 70));
  return (
    <g>
      <NenCan c="#3A3C52" />
      <rect x={0} y={1000} width={W} height={920} fill="#9A2420" />
      {/* hai cái gối */}
      <rect x={60} y={700} width={460} height={300} rx={90} fill="#C8C4BC" stroke={LINE} strokeWidth={6} />
      <rect x={560} y={700} width={460} height={300} rx={90} fill="#C8C4BC" stroke={LINE} strokeWidth={6} />
      {/* tóc Thu xõa trên gối trái, sau gáy */}
      <path d="M100 1000 Q120 760 300 740 Q480 760 500 1000Z" fill="#14100E" />
      {/* vệt lõm trên gối phải */}
      <ellipse cx={790} cy={860} rx={150} ry={80} fill="#5A5864" opacity={0.6 * d} />
      <path d={`M650 860 Q790 ${860 + 40 * d} 930 860`} stroke="#4A4854" strokeWidth={6} fill="none" opacity={d} />
      <rect width={W} height={H} fill="#2A3460" opacity={0.35} style={{ mixBlendMode: "multiply" }} />
      <Glow x={800} y={700} r={600} k={0.35} />
    </g>
  );
};

/* Chậu nhôm nước giếng, một sợi tóc rất dài cuộn tròn nổi trên mặt nước */
const CChauToc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#8A6A50" />
      <ellipse cx={540} cy={960} rx={500} ry={380} fill="#A8ACB0" stroke={LINE} strokeWidth={8} />
      <ellipse cx={540} cy={960} rx={440} ry={320} fill="#5E7078" />
      <ellipse cx={540} cy={960} rx={440} ry={320} fill="#B8D0D8" opacity={0.25} />
      {[0, 1, 2].map((k) => <ellipse key={k} cx={540} cy={960} rx={60 + ((f * 2 + k * 90) % 300)} ry={(60 + ((f * 2 + k * 90) % 300)) * 0.72} fill="none" stroke="#D8E8EC" strokeWidth={3} opacity={0.35 * (1 - ((f * 2 + k * 90) % 300) / 300)} />)}
      {/* sợi tóc cuộn nhiều vòng */}
      <path d="M260 980 C260 760 820 760 820 960 C820 1160 340 1160 360 980 C380 820 720 820 720 960 C720 1080 450 1080 460 960 C470 880 620 880 610 960 C600 1010 520 1000 530 960 M820 960 C860 1080 900 1180 1000 1240" stroke="#0A0808" strokeWidth={4} fill="none" />
      <rect width={W} height={H} fill="#FFF0D0" opacity={0.06} />
    </g>
  );
};

const CLOSEUP15_LIST: Record<string, [string, React.FC]> = {
  noiTre: ["nôi tre đóng dở dưới hiên tự đu đưa lúc lặng gió, sương sớm", CNoiTre],
  chanLom: ["mặt chăn hoa đỏ khô ráo lõm dần xuống như có người ngồi", CChanLom],
  goiLom: ["gối bên cạnh đầu người nằm lõm xuống một vệt, đêm", CGoiLom],
  chauToc: ["chậu nhôm nước giếng, sợi tóc rất dài cuộn tròn trên mặt nước", CChauToc],
};
export const CLOSEUP15 = Object.keys(CLOSEUP15_LIST);
export const CLOSEUP15_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP15_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup15: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP15_LIST[item]?.[1];
  return C ? <C /> : null;
};
