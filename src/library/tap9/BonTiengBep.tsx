import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BatHuong, BepGa, CuaPho, Noi, Quang, TuLanh, useHas, vach, VIT, VIT_D } from "./BonTiengChung";
import { tay } from "./BonTiengHau";
import { L, len, Roi, useNoi } from "./BonTiengNguoi";

/* BẾP CHUNG CƯ SÀI GÒN: gạch ốp trắng, tủ xanh cổ vịt, cửa sổ nhìn cao ốc, bếp ga hai lò, tủ lạnh sát tường trái, sau tủ lạnh là kệ gỗ nhỏ có bát hương */
const Gach: React.FC<{ y1: number; toi?: boolean }> = ({ y1, toi }) => <g><rect x={-400} y={-400} width={1900} height={y1 + 400} fill={toi ? "#4A5A78" : "#F1F4F0"} /><path d={vach(24).map((_, i) => `M-400 ${-320 + i * 74} H1500`).join(" ") + vach(17).map((_, i) => ` M${-350 + i * 110} -400 V${y1}`).join("")} stroke={toi ? "#3C4A66" : "#D8DED8"} strokeWidth={4} /></g>;
const Ke: React.FC<{ x: number; y: number; w: number; toi?: boolean }> = ({ x, y, w, toi }) => <g strokeLinejoin="round"><path d={`M${x + 20} ${y + 16} l0 ${w * 0.18} l${w * 0.16} ${-w * 0.18} M${x + w - 20} ${y + 16} l0 ${w * 0.18} l${-w * 0.16} ${-w * 0.18}`} fill={toi ? "#4A342C" : "#8A5A36"} stroke={L} strokeWidth={5} /><rect x={x} y={y} width={w} height={18} fill={toi ? "#5A4034" : "#A87244"} stroke={L} strokeWidth={5} /></g>;
type P = { toi?: boolean; lua?: number; noi?: boolean; num?: number; bat?: React.ReactNode; children?: React.ReactNode; bepX?: number };
export const Bep: React.FC<P> = ({ toi, lua = 0, noi, num = 0, bat, children, bepX = 600 }) => <g>
  <Gach y1={1300} toi={toi} /><CuaPho x={500} y={420} w={430} h={440} g={toi ? "dem" : "sang"} />{!toi && <Quang x={715} y={640} r={760} k={0.5} c="#FFF2C0" />}
  <rect x={-400} y={-400} width={1900} height={680} fill={toi ? VIT_D : VIT} stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <g key={i}><rect x={-370 + i * 230} y={-380} width={206} height={636} fill="none" stroke={toi ? "#123F42" : VIT_D} strokeWidth={5} /><circle cx={-190 + i * 230} cy={216} r={9} fill="#F2E2B0" stroke={L} strokeWidth={3} /></g>)}
  <rect x={-400} y={1296} width={1900} height={420} fill={toi ? VIT_D : VIT} stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <g key={i}><rect x={-360 + i * 290} y={1326} width={262} height={360} fill="none" stroke={toi ? "#123F42" : VIT_D} strokeWidth={5} /><path d={`M${-270 + i * 290} 1352 h84`} stroke="#F2E2B0" strokeWidth={9} strokeLinecap="round" /></g>)}
  <path d="M-400 1240 H1500 V1300 H-400Z" fill={toi ? "#7E8696" : "#E6E0D2"} stroke={L} strokeWidth={6} /><rect x={-400} y={1712} width={1900} height={500} fill={toi ? "#5A5466" : "#D8C2A0"} stroke={L} strokeWidth={6} /><path d={vach(9).map((_, i) => `M${-300 + i * 220} 1712 L${-560 + i * 270} 2212`).join(" ")} stroke="#000" strokeOpacity={0.14} strokeWidth={5} />
  <BepGa x={bepX} y={1262} s={0.86} lua={lua} num={num} />{noi && <Noi x={bepX + 95} y={1214} s={0.72} />}
  <TuLanh x={-90} y={1722} s={1.04} toi={toi} /><Ke x={236} y={880} w={210} toi={toi} />{bat ?? <BatHuong x={340} y={880} s={0.86} />}
  {children}{toi && <rect x={-400} y={-400} width={1900} height={2700} fill="#141C3C" opacity={0.26} />}
</g>;
/** cận hốc sau tủ lạnh: cạnh tủ bên trái, kệ gỗ, bát hương; bx = chỗ đặt bát */
export const Hoc: React.FC<{ toi?: boolean; children?: React.ReactNode; bat?: React.ReactNode; bx?: number; tu?: number }> = ({ toi, children, bat, bx = 620, tu = 270 }) => <g>
  <Gach y1={2300} toi={toi} /><g transform="translate(0 40)"><rect x={bx - 116} y={350} width={232} height={300} fill={toi ? "#6A2A2A" : "#C23A30"} stroke={L} strokeWidth={7} /><rect x={bx - 98} y={368} width={196} height={264} fill="none" stroke="#E2B84A" strokeWidth={6} />{[-60, 60, -30, 30, 0].map((q) => <path key={q} d="M0 40 Q-34 -20 0 -84 Q34 -20 0 40Z" fill="#E2B84A" stroke={L} strokeWidth={4} transform={`translate(${bx} 516) rotate(${q} 0 40)`} />)}</g>
  <rect x={-400} y={-400} width={400 + tu} height={2700} fill={toi ? "#5E6E86" : "#DCE3E8"} stroke={L} strokeWidth={8} /><path d={`M${tu - 40} -400 V2300`} stroke="#000" strokeOpacity={0.13} strokeWidth={40} /><path d={`M-400 620 H${tu}`} stroke={L} strokeWidth={8} />
  <Ke x={bx - 250} y={1290} w={620} toi={toi} />{bat ?? <BatHuong x={bx} y={1290} s={2.3} />}
  <g transform={`translate(${bx + 220} 1290)`} strokeLinejoin="round"><path d="M-44 -74 L-36 0 H36 L44 -74Z" fill="#E8F2F6" stroke={L} strokeWidth={6} /><ellipse cy={-74} rx={44} ry={11} fill="#BFE0EE" stroke={L} strokeWidth={5} /></g>
  {children}{toi && <rect x={-400} y={-400} width={1900} height={2700} fill="#141C3C" opacity={0.2} />}
</g>;

const BepBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Bep", variant);
  // sáng nào cũng vậy: Nhu cầm nồi chờ, Vỹ vặn bếp, lửa xanh
  if (has("sang")) { const k = len(f, 34, 48, 0, 1), n = tay(330, 1700, 1.95), v = tay(850, 1700, 2), h: [number, number] = [534, 1282]; return <Bep lua={k} num={k * 80} bepX={620}><Roi who="nhuBep" x={330} y={1700} s={1.95} nhin={5} e="neutral" khongT khongP /><Noi x={n(8, -118)[0]} y={n(8, -118)[1] + 40} s={0.95} /><Roi who="nhuBep" x={330} y={1700} s={1.95} chiTay t={n(-42, -128)} p={n(58, -128)} vong="p" /><Roi who="vy" x={850} y={1700} s={2} nhin={-5} them={{ feet: "dep" }} t={[h[0] + 24, h[1] + 4]} p={v(50, -128)} gt={-1} dai={76} /></Bep>; }
  // hốc sau tủ lạnh, bát hương nhỏ
  if (has("tu")) return <Hoc />;
  // đêm: Vỹ đứng cầm cốc nước nhìn; Nhu đi ngang, chắp tay, đi tiếp
  if (has("dem")) { const x = len(f, 0, 150, 700, 470), b = Math.abs(Math.sin(f / 7)) * 5, n = tay(x, 1700 - b, 1.85), v = tay(900, 1700, 1.95), p = v(-62, -158); return <Bep toi bat={<BatHuong x={340} y={880} s={0.86} chay={1} khoi={0.5} />}><Roi who="nhu" x={x} y={1700 - b} s={1.85} nhin={-6} mat={f > 45 && f < 110 ? "nham" : "mo"} them={{ shirt: "#8FA0C8", pants: "#5A6890", tap: "bonTiengNotRuoi" }} t={n(-6, -166)} p={n(6, -166)} vong="p" /><Roi who="vyNgu" x={900} y={1700} s={1.95} nhin={-6} mat="to" e="surprised" mieng="neutral" khongT p={v(52, -130)} /><g transform={`translate(${p[0]} ${p[1] + 6})`}><path d="M-32 -84 L-25 16 H25 L32 -84Z" fill="#E4F2FA" stroke={L} strokeWidth={6} /><path d="M-29 -52 L-24 12 H24 L29 -52Z" fill="#9CCBE4" /></g><Roi who="vyNgu" x={900} y={1700} s={1.95} chiTay khongP t={p} gt={-1} /></Bep>; }
  // "có khi": Nhu ở gần nhìn Vỹ bật bếp, cười nhẹ
  if (has("coKhi")) { const n = tay(330, 1900, 2.75), v = tay(820, 1700, 1.95); return <Bep lua={1} num={80} bepX={560}><Roi who="vy" x={820} y={1700} s={1.95} nhin={-5} mat="xuong" e="happy" them={{ feet: "dep" }} t={[500, 1284]} p={v(50, -128)} gt={-1} dai={90} /><Roi who="nhuBep" x={330} y={1900} s={2.75} nhin={6} dau={4} e="happy" mat="mo" t={n(-20, -120)} p={n(20, -120)} vong="p" /></Bep>; }
  // sáng đầu tiên sau canh hầu: Nhu tự vặn bếp, Vỹ đứng ở cửa bếp
  if (has("tuBat")) { const k = len(f, 24, 38, 0, 1), n = tay(330, 1700, 2), v = tay(880, 1700, 1.95); return <Bep lua={k} num={k * 80} noi bepX={640}><Roi who="vy" x={880} y={1700} s={1.95} nhin={-6} e="surprised" mieng="neutral" them={{ feet: "dep" }} t={v(-52, -128)} p={v(52, -128)} /><Roi who="nhuBep" x={330} y={1700} s={2} nhin={5} mat="mo" e="happy" t={n(-48, -128)} p={[546, 1286]} gp={1} dai={76} vong="p" /></Bep>; }
  // Nhu nhìn chồng, cười; tay Vỹ còn khựng giữa chừng
  if (has("nhin")) { const n = tay(310, 1900, 2.7), v = tay(800, 1900, 2.7); return <Bep lua={1} num={80} bepX={560}><Roi who="nhuBep" x={310} y={1900} s={2.7} nhin={6} dau={4} e="happy" mat="cuoi" t={n(-24, -120)} p={n(24, -116)} vong="p" /><Roi who="vy" x={800} y={1900} s={2.7} nhin={-6} e="surprised" mieng="neutral" t={v(-82, -150)} p={v(50, -120)} gt={-1} /></Bep>; }
  // Vỹ thắp hương ở hốc sau tủ lạnh
  if (has("thap")) { const v = tay(740, 1880, 2.65), k = f > 60; return <Hoc bx={330} tu={60} bat={<BatHuong x={330} y={1290} s={1.75} n={k ? 5 : 4} nen={k} />}><Roi who="vy" x={740} y={1880} s={2.65} nhin={-5} mat="xuong" e="happy" them={{ feet: "dep" }} cui={Math.sin(f / 22) * 3} t={v(k ? -10 : -66, -150)} p={v(k ? 10 : -44, k ? -150 : -142)} gt={k ? 1 : -1} />{!k && <g><path d={`M${v(-62, 0)[0]} ${v(0, -150)[1]} L${v(-92, 0)[0]} ${v(0, -222)[1]}`} stroke={L} strokeWidth={14} strokeLinecap="round" /><path d={`M${v(-62, 0)[0]} ${v(0, -150)[1]} L${v(-92, 0)[0]} ${v(0, -222)[1]}`} stroke="#C8A050" strokeWidth={8} strokeLinecap="round" /><circle cx={v(-92, 0)[0]} cy={v(0, -224)[1]} r={9} fill="#FF6A2A" stroke={L} strokeWidth={3} /></g>}</Hoc>; }
  // Bắp nói; bố mẹ phía sau
  if (has("bap")) { const b = tay(690, 1900, 3), n = tay(240, 1700, 1.75); return <Bep lua={1} noi num={80} bepX={360}><Roi who="nhuBep" x={240} y={1700} s={1.75} nhin={5} e="happy" mat="mo" t={n(-30, -128)} p={n(30, -128)} vong="p" /><Roi who="bap" x={690} y={1900} s={3} o={noi} nhin={-4} dau={-3} e="happy" them={{ feet: "dep" }} t={b(-52, -110)} p={b(52, -110)} /></Bep>; }
  // cả nhà trong bếp; Vỹ "Ừ."
  if (has("caNha")) { const n = tay(250, 1700, 1.9), v = tay(560, 1710, 2.05), b = tay(870, 1700, 1.8); return <Bep lua={1} noi num={80} bepX={410}><Roi who="nhuBep" x={250} y={1700} s={1.9} nhin={5} e="happy" mat="mo" t={n(-30, -128)} p={n(30, -128)} vong="p" /><Roi who="bap" x={870} y={1700} s={1.8} nhin={-5} e="happy" mat="cuoi" them={{ feet: "dep" }} t={b(-52, -130)} p={b(52, -130)} /><Roi who="vy" x={560} y={1710} s={2.05} o={noi} nhin={3} e="happy" mat="mo" them={{ feet: "dep" }} t={v(-52, -130)} p={v(52, -130)} /></Bep>; }
  return <Bep />;
};
export const BEP: Record<string, BgTap> = {
  bonTiengBep: {
    label: "Bếp chung cư Sài Gòn: gạch trắng, tủ xanh cổ vịt, cửa sổ nhìn cao ốc, bếp ga hai lò, tủ lạnh trái, kệ bát hương sau tủ lạnh (đứng y≈1700, s 1.95)",
    variants: { sang: "Vỹ bật bếp hộ vợ", tu: "cận hốc sau tủ lạnh, bát hương nhỏ", dem: "đêm, Nhu đi ngang chắp tay", coKhi: "Nhu nhìn chồng bật bếp", tuBat: "Nhu tự bật bếp", nhin: "hai vợ chồng nhìn nhau", thap: "Vỹ thắp hương", bap: "Bắp nói", caNha: "cả nhà trong bếp", noi: "mở miệng theo giọng" },
    render: (v) => <BepBg variant={v} />,
  },
};
