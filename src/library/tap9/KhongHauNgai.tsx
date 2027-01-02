import React from "react";
import { useCurrentFrame } from "remotion";
import { Quang, r01 } from "./KieuDungChung";
import { L, useUid, vach } from "./KhongHauNguoi";

/* VẬT CHỨNG tập "Người có căn không ra hầu": CÁI NGAI GỖ MÍT tạc dở, THIẾU HAI TAY RỒNG.
 * Phải y nhau ở mọi cảnh: mặt rồng giữa đỉnh lưng ngai, hai trụ lưng mình rồng có vảy, tấm lưng chạm mặt nhật mây cuộn, diềm trước chạm vảy, bốn chân quỳ.
 * Hai chỗ tay: ở góc trước mặt ngai là HAI KHÚC GỖ TRẦN VÀNG TƯƠI còn vết đục, ở trụ lưng là hai MỘNG VUÔNG trần. Xưởng → rước → bệ thờ đều thế.
 * kieu: moc (gỗ mít vàng nâu, xưởng) · son (sơn son thếp vàng, hai chỗ tay vẫn trần) · cu (ngai cũ của đền 1976: son bạc, có đủ hai tay, một chân mọt ăn).
 * Gốc = mặt đất giữa hai chân trước; s = 1: rộng ~480, cao ~690. Người s = 1.6 thì ngai s ≈ .62 là cao ngang ngực. */
export const TRAN = "#FFDC6E", TRAN_S = "#FFF0AE", TRAN_D = "#C88E2A";
type Mau = { go: string; goS: string; goD: string; cham: string; chamD: string; nen: string };
const MAU: Record<string, Mau> = {
  moc: { go: "#D49A48", goS: "#ECBE6C", goD: "#96602A", cham: "#E2AE5A", chamD: "#8A5522", nen: "#B87C36" },
  son: { go: "#B2261C", goS: "#D8483A", goD: "#741410", cham: "#E9BB40", chamD: "#94681A", nen: "#8C1A14" },
  cu: { go: "#7E3A2C", goS: "#9C5442", goD: "#4C2018", cham: "#A88848", chamD: "#5E4822", nen: "#5E2A20" },
};
/** khúc gỗ trần để dành cho tay rồng: đứng ở góc trước mặt ngai, đầu vát, vết đục, thớ gỗ; q = bên (−1 trái, 1 phải); lua = sáng thêm khi nắng rọi */
const KhucTran: React.FC<{ q: number; lua: number }> = ({ q, lua }) => <g transform={`translate(${q * 208} -262) scale(${q} 1)`} strokeLinejoin="round">
  {lua > 0 && <Quang x={0} y={-40} r={150} k={lua} c="#FFE27A" />}
  <path d="M-30 6 L-32 -74 L-12 -92 L10 -84 L30 -96 L34 4Z" fill={TRAN} stroke={L} strokeWidth={5} />
  <path d="M-32 -74 L-12 -92 L10 -84 L30 -96 L24 -76 L4 -68 L-14 -72Z" fill={TRAN_S} stroke={L} strokeWidth={3} />
  {/* vết đục: những nhát khum xiên */}{[[-20, -50], [-2, -56], [16, -52], [-14, -28], [6, -32], [20, -24]].map(([a, b], i) => <path key={i} d={`M${a - 7} ${b} q7 -8 14 0`} stroke={TRAN_D} strokeWidth={3} fill="none" />)}
  <path d="M-26 -8 Q0 -14 28 -8 M-24 -60 V-12 M26 -70 V-14" stroke={TRAN_D} strokeWidth={2} fill="none" opacity={0.6} />
</g>;
/** mộng vuông trần ở trụ lưng (đầu kia của tay rồng) */
const MongTran: React.FC<{ q: number }> = ({ q }) => <g transform={`translate(${q * 176} -424) scale(${q} 1)`} strokeLinejoin="round"><path d="M-14 -26 L26 -22 L28 20 L-14 26Z" fill={TRAN} stroke={L} strokeWidth={4} /><path d="M-8 -10 q8 -6 14 0 M4 8 q8 -6 14 0" stroke={TRAN_D} strokeWidth={2.6} fill="none" /></g>;
/** tay rồng đủ (chỉ ngai cũ và ngai tạc năm ba mươi) */
const TayRong: React.FC<{ q: number; m: Mau }> = ({ q, m }) => <g transform={`scale(${q} 1)`} strokeLinejoin="round" strokeLinecap="round">
  <path d="M168 -430 Q236 -440 232 -350" stroke={L} strokeWidth={44} fill="none" /><path d="M168 -430 Q236 -440 232 -350" stroke={m.cham} strokeWidth={34} fill="none" />{[0, 1, 2].map((i) => <path key={i} d={`M${186 + i * 18} ${-446 + i * 10} q8 12 -2 24`} stroke={m.chamD} strokeWidth={3} fill="none" />)}
  <path d="M196 -262 V-330 H222 V-262Z" fill={m.go} stroke={L} strokeWidth={4} />
  <path d="M198 -352 Q196 -392 226 -394 Q262 -394 266 -356 L276 -340 L262 -326 L232 -322 Q202 -322 198 -352Z" fill={m.cham} stroke={L} strokeWidth={5} /><circle cx={240} cy={-364} r={6} fill="#FFF" stroke={L} strokeWidth={3} /><path d="M250 -334 L272 -340 M206 -386 Q196 -410 210 -420" stroke={m.chamD} strokeWidth={4} fill="none" />
</g>;
/** MẶT RỒNG nhìn thẳng (đỉnh lưng ngai): sừng, bờm lửa, mắt lồi, mũi sư tử, râu; gốc = giữa mặt, rộng ~200·s */
export const MatRong: React.FC<{ x: number; y: number; s?: number; m?: Mau }> = ({ x, y, s = 1, m = MAU.moc }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
  {[-1, 1].map((q) => <g key={q}><path d={`M${q * 44} -44 Q${q * 66} -92 ${q * 104} -98 Q${q * 84} -80 ${q * 74} -34Z`} fill={m.cham} stroke={L} strokeWidth={5} />{[[70, -20, 118, -46], [78, 2, 128, -6], [72, 26, 116, 40]].map(([a, b, c, d], i) => <path key={i} d={`M${q * a} ${b - 14} Q${q * (a + 24)} ${b - 20} ${q * c} ${d} Q${q * (a + 20)} ${b + 4} ${q * (a - 4)} ${b + 14}Z`} fill={i % 2 ? m.goS : m.cham} stroke={L} strokeWidth={4} />)}</g>)}
  <path d="M-76 -10 Q-80 -66 0 -70 Q80 -66 76 -10 Q74 44 40 58 Q0 74 -40 58 Q-74 44 -76 -10Z" fill={m.cham} stroke={L} strokeWidth={6} />
  <path d="M-14 -66 Q0 -92 14 -66 Q8 -48 0 -44 Q-8 -48 -14 -66Z" fill={m.goS} stroke={L} strokeWidth={4} />
  {[-1, 1].map((q) => <g key={q}><path d={`M${q * 14} -34 Q${q * 36} -54 ${q * 62} -34`} stroke={m.chamD} strokeWidth={8} fill="none" /><circle cx={q * 36} cy={-16} r={15} fill="#FFF8E4" stroke={L} strokeWidth={4} /><circle cx={q * 34} cy={-14} r={6.5} fill={L} /><path d={`M${q * 26} 32 Q${q * 70} 20 ${q * 92} 58`} stroke={L} strokeWidth={9} fill="none" /><path d={`M${q * 26} 32 Q${q * 70} 20 ${q * 92} 58`} stroke={m.goS} strokeWidth={4} fill="none" /></g>)}
  <path d="M-26 12 Q-30 -8 0 -8 Q30 -8 26 12 Q14 24 0 20 Q-14 24 -26 12Z" fill={m.goS} stroke={L} strokeWidth={4} /><circle cx={-10} cy={10} r={4} fill={L} /><circle cx={10} cy={10} r={4} fill={L} />
  <path d="M-42 34 Q0 56 42 34 Q34 58 0 60 Q-34 58 -42 34Z" fill="#5A1A14" stroke={L} strokeWidth={4} />{[-26, -9, 9, 26].map((c) => <path key={c} d={`M${c - 6} ${42 - Math.abs(c) * 0.12} L${c} ${54 - Math.abs(c) * 0.1} L${c + 6} ${42 - Math.abs(c) * 0.12}Z`} fill="#FFF8E4" stroke={L} strokeWidth={1.6} />)}
</g>;
/** vảy rồng xếp hàng trong hình chữ nhật (x,y,w,h) */
const Vay: React.FC<{ x: number; y: number; w: number; h: number; c: string; d: string; r?: number }> = ({ x, y, w, h, c, d, r = 13 }) => { const nx = Math.ceil(w / (r * 2)) + 1, ny = Math.ceil(h / r); return <g>{vach(ny).map((_, j) => vach(nx).map((__, i) => <path key={`${j}-${i}`} d={`M${x + i * r * 2 - (j % 2 ? r : 0)} ${y + j * r} a${r} ${r} 0 0 0 ${r * 2} 0Z`} fill={c} stroke={d} strokeWidth={2.4} />))}</g>; };
export type NgaiP = { x: number; y: number; s?: number; kieu?: "moc" | "son" | "cu"; tay?: "thieu" | "co"; mot?: boolean; sang?: number; tranSang?: number; r?: number; bong?: boolean };
export const Ngai: React.FC<NgaiP> = ({ x, y, s = 1, kieu = "moc", tay = "thieu", mot, sang = 0, tranSang = 0, r = 0, bong = true }) => {
  const id = useUid(), m = MAU[kieu], f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <defs><clipPath id={`${id}tl`}><rect x={-190} y={-566} width={44} height={300} /></clipPath><clipPath id={`${id}tr`}><rect x={146} y={-566} width={44} height={300} /></clipPath><clipPath id={`${id}d`}><path d="M-204 -186 H204 V-112 Q100 -88 0 -112 Q-100 -88 -204 -112Z" /></clipPath></defs>
    {bong && <ellipse cy={6} rx={270} ry={22} fill="#000" opacity={0.28} />}{sang > 0 && <Quang x={0} y={-340} r={520} k={sang} c="#FFD070" />}
    {/* chân sau */}{[-140, 140].map((c) => <rect key={c} x={c - 20} y={-120} width={40} height={96} fill={m.goD} stroke={L} strokeWidth={5} />)}
    {/* tấm lưng: khung, ô giữa mặt nhật mây cuộn, hai ô chấn song */}
    <path d="M-160 -266 V-548 Q0 -576 160 -548 V-266Z" fill={m.go} stroke={L} strokeWidth={6} /><path d="M-92 -284 V-530 Q0 -546 92 -530 V-284Z" fill={m.nen} stroke={L} strokeWidth={4} />
    {[-128, 128].map((c) => <g key={c}><rect x={c - 24} y={-520} width={48} height={236} fill={m.nen} stroke={L} strokeWidth={3} />{[-460, -400, -340].map((v) => <path key={v} d={`M${c - 14} ${v} q14 -26 28 0 q-14 26 -28 0Z`} fill={m.cham} stroke={m.chamD} strokeWidth={3} />)}</g>)}
    {vach(12).map((_, i) => <path key={i} d="M0 -56 L7 -80 L-7 -80Z" transform={`translate(0 -424) rotate(${i * 30})`} fill={m.cham} stroke={m.chamD} strokeWidth={2} />)}<circle cy={-424} r={50} fill={m.cham} stroke={L} strokeWidth={5} /><path d="M-22 -424 a22 22 0 1 1 22 22 a14 14 0 1 1 -8 -26" stroke={m.chamD} strokeWidth={6} fill="none" />
    {[-1, 1].map((q) => <path key={q} d={`M${q * 8} -312 q${q * 26} -34 ${q * 52} -8 q${q * 18} 20 ${q * -8} 26 q${q * -18} -2 ${q * -10} -16`} stroke={m.cham} strokeWidth={8} fill="none" />)}
    {/* hai trụ lưng = mình rồng có vảy, đuôi xoắn ra ngoài ở vai */}
    {[-1, 1].map((q) => <g key={q}><path d={`M${q * 168} -556 Q${q * 178} -606 ${q * 214} -606 Q${q * 244} -604 ${q * 238} -576 Q${q * 228} -560 ${q * 214} -574`} stroke={L} strokeWidth={30} fill="none" /><path d={`M${q * 168} -556 Q${q * 178} -606 ${q * 214} -606 Q${q * 244} -604 ${q * 238} -576 Q${q * 228} -560 ${q * 214} -574`} stroke={m.cham} strokeWidth={20} fill="none" />
      <rect x={q * 168 - 22} y={-566} width={44} height={300} rx={8} fill={m.cham} stroke={L} strokeWidth={6} /><g clipPath={`url(#${id}${q < 0 ? "tl" : "tr"})`}><Vay x={q * 168 - 24} y={-562} w={50} h={296} c={m.cham} d={m.chamD} r={12} /></g><rect x={q * 168 - 22} y={-566} width={44} height={300} rx={8} fill="none" stroke={L} strokeWidth={6} /></g>)}
    {/* đỉnh lưng: vai cong nối mặt rồng */}<path d="M-168 -550 Q-150 -604 -70 -604 H70 Q150 -604 168 -550 Q80 -566 0 -566 Q-80 -566 -168 -550Z" fill={m.go} stroke={L} strokeWidth={6} /><path d="M-140 -572 Q0 -596 140 -572" stroke={m.cham} strokeWidth={6} fill="none" />
    <MatRong x={0} y={-612} s={0.92} m={m} />
    {tay === "co" ? [-1, 1].map((q) => <TayRong key={q} q={q} m={m} />) : [-1, 1].map((q) => <MongTran key={q} q={q} />)}
    {/* mặt ngai */}<path d="M-240 -226 H240 L186 -270 H-186Z" fill={m.goS} stroke={L} strokeWidth={6} /><path d="M-200 -238 H200 M-190 -252 H188" stroke={m.goD} strokeWidth={2.4} opacity={0.5} /><path d="M-244 -228 H244 V-190 H-244Z" fill={m.go} stroke={L} strokeWidth={6} /><path d="M-230 -209 H230" stroke={m.cham} strokeWidth={7} />{vach(11).map((_, i) => <circle key={i} cx={-200 + i * 40} cy={-209} r={6} fill={m.goS} stroke={m.chamD} strokeWidth={2} />)}
    {/* diềm trước chạm vảy, hoa giữa */}<path d="M-204 -190 H204 V-112 Q100 -88 0 -112 Q-100 -88 -204 -112Z" fill={m.nen} stroke={L} strokeWidth={5} /><g clipPath={`url(#${id}d)`}><Vay x={-210} y={-184} w={420} h={96} c={m.cham} d={m.chamD} r={15} /></g><path d="M-204 -190 H204 V-112 Q100 -88 0 -112 Q-100 -88 -204 -112Z" fill="none" stroke={L} strokeWidth={5} /><path d="M-46 -150 Q-24 -184 0 -166 Q24 -184 46 -150 Q24 -112 0 -128 Q-24 -112 -46 -150Z" fill={m.goS} stroke={L} strokeWidth={4} /><circle cy={-148} r={9} fill={m.cham} stroke={L} strokeWidth={3} />
    {/* hai chân quỳ trước; mot: chân trái mọt ăn gần hết */}
    {[-1, 1].map((q) => mot && q < 0 ? <g key={q}><path d="M-244 -190 H-196 V-120 L-204 -92 L-212 -110 L-220 -70 L-230 -96 L-240 -84Z" fill={m.go} stroke={L} strokeWidth={5} />{vach(9).map((_, i) => <circle key={i} cx={-236 + r01(i, 2) * 34} cy={-184 + r01(i, 3) * 84} r={3 + r01(i, 4) * 2.4} fill="#1E100C" />)}<rect x={-250} y={-66} width={56} height={66} fill="#8A8478" stroke={L} strokeWidth={5} /><path d="M-250 -34 H-194" stroke="#5E5A50" strokeWidth={3} />{vach(8).map((_, i) => <circle key={`b${i}`} cx={-262 + i * 11} cy={4 + (i % 2) * 5} r={3} fill="#C8A070" />)}</g>
      : <g key={q}><path d={`M${q * 246} -190 H${q * 196} V-118 Q${q * 204} -60 ${q * 188} -34 Q${q * 184} 0 ${q * 214} 0 H${q * 252} Q${q * 266} -10 ${q * 250} -40 Q${q * 238} -80 ${q * 246} -190Z`} fill={m.go} stroke={L} strokeWidth={6} /><path d={`M${q * 222} -176 V-96 Q${q * 224} -50 ${q * 214} -26`} stroke={m.cham} strokeWidth={6} fill="none" /></g>)}
    {tay !== "co" && [-1, 1].map((q) => <KhucTran key={q} q={q} lua={tranSang * (0.86 + 0.14 * Math.sin(f / 22 + q))} />)}
  </g>;
};
/** VẢI ĐIỀU phủ kín ngai (cùng gốc, s với Ngai): lộ dáng đỉnh rồng và hai góc; ven = 0..1 vén lên từ bên trái; bay = mép vải bay khi rước */
export const VaiDieu: React.FC<{ x: number; y: number; s?: number; bay?: boolean }> = ({ x, y, s = 1, bay }) => { const f = useCurrentFrame(), w = bay ? Math.sin(f / 7) * 12 : Math.sin(f / 30) * 2; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d={`M-104 -664 Q-60 -716 0 -712 Q60 -716 104 -664 Q196 -650 226 -600 Q250 -480 262 -340 Q${282 + w} -200 ${290 + w} -64 Q240 -44 190 -66 Q140 -44 90 -66 Q40 -44 0 -64 Q-50 -44 -96 -66 Q-150 -44 -196 -66 Q-240 -44 ${-290 + w} -64 Q${-282 + w * 0.6} -200 -262 -340 Q-250 -480 -226 -600 Q-196 -650 -104 -664Z`} fill="#CE2C22" stroke={L} strokeWidth={6} />
  <path d={`M-96 -650 Q-150 -420 -190 -80 M96 -650 Q150 -420 ${190 + w} -80 M-20 -690 Q-40 -400 -60 -76 M40 -690 Q56 -400 ${64 + w * 0.6} -76 M-226 -590 Q-250 -330 -256 -90`} stroke="#8E1812" strokeWidth={6} fill="none" opacity={0.75} /><path d="M-70 -676 Q0 -706 60 -680 M196 -600 Q224 -480 234 -340" stroke="#F06A54" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
  <path d={`M${-288 + w} -84 Q0 -62 ${288 + w} -84`} stroke="#EAC24A" strokeWidth={8} fill="none" />
</g>; };
