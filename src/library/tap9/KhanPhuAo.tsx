import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { CayGao, DienThoai, Oi, Quang, Troi, useHas, vach } from "./KhanPhuChung";
import { KhanHoMat, L, Roi } from "./KhanPhuNguoi";

/* BỜ AO LÀNG lúc chiều (dựng): ao bèo tấm, bờ cỏ, CÂY GẠO già nghiêng trên bờ, bụi chuối, cầu ao gỗ, rặng tre xa, mái nhà xa, trời chiều vàng cam.
 * Nhi trùm khăn đỏ HỞ HAI MẮT đứng trên bờ xoay người, hai tay dang; Khương ngồi xổm cầm điện thoại quay. Bảng màu: vàng cam chiều, xanh bèo, khăn đỏ. */
const Nen: React.FC<{ g?: "chieu" | "toi" }> = ({ g = "chieu" }) => {
  const f = useCurrentFrame(), toi = g === "toi";
  return <g strokeLinejoin="round">
    <Troi g={toi ? "toi" : "chieu"} y={1100} mx={760} my={420} />
    {/* rặng tre, mái nhà xa */}
    <path d={`M-300 1000 ${vach(20).map((_, i) => `Q${i * 80 - 260} ${880 - (i % 3) * 50} ${i * 80 - 220} 1000`).join(" ")} L1380 1000 V1060 H-300Z`} fill={toi ? "#1E2A20" : "#3E6A3A"} />
    {[[100, 980], [700, 990]].map(([x, y], i) => <g key={i}><path d={`M${x - 70} ${y + 60} V${y} L${x} ${y - 40} L${x + 70} ${y} V${y + 60}Z`} fill={toi ? "#3A3034" : "#A8604A"} stroke={L} strokeWidth={3} /></g>)}
    {/* bờ cỏ xa, ao */}
    <rect x={-300} y={1040} width={1680} height={120} fill={toi ? "#2A3A28" : "#6A8A48"} />
    <path d="M-300 1150 Q300 1120 700 1160 T1380 1150 V1700 Q800 1740 300 1700 T-300 1720Z" fill={toi ? "#1E2E40" : "#7AA0B0"} />
    <path d="M-300 1150 Q300 1120 700 1160 T1380 1150 V1260 H-300Z" fill={toi ? "#2A3A50" : "#A8C0C0"} opacity={0.6} />
    {!toi && <path d="M560 1200 Q700 1250 760 1420 Q700 1500 560 1380 Q520 1300 560 1200Z" fill="#F2C878" opacity={0.35} />}
    {vach(7).map((_, i) => <path key={i} d={`M${((i * 190 + f * 1.2) % 1500) - 200} ${1240 + (i % 4) * 90} q50 -10 100 0`} stroke="#F4F8F8" strokeWidth={4} opacity={0.5} fill="none" />)}
    {/* bèo tấm từng mảng */}{vach(26).map((_, i) => <ellipse key={i} cx={((i * 137) % 1300) - 100 + Math.sin(f / 40 + i) * 6} cy={1220 + ((i * 73) % 420)} rx={22 + (i % 4) * 8} ry={7 + (i % 3) * 2} fill={toi ? "#2E4A30" : "#5AA048"} opacity={0.85} />)}
    {/* bờ cỏ gần, bụi chuối trái, cầu ao phải */}
    <path d="M-300 1700 Q200 1660 600 1720 T1380 1700 V2300 H-300Z" fill={toi ? "#2A3A28" : "#6A8A48"} />{vach(30).map((_, i) => <path key={i} d={`M${((i * 61) % 1300) - 100} ${1710 + (i % 5) * 40} q6 -40 ${8 + (i % 3) * 6} -60`} stroke={toi ? "#3A4A38" : "#4E7A3E"} strokeWidth={4} fill="none" />)}
    <g transform="translate(-40 1700)">{[-60, 0, 60, 120].map((c, i) => <path key={c} d={`M${c} 0 Q${c - 120 + i * 40} -300 ${c - 200 + i * 60} -560 Q${c - 160 + i * 60} -520 ${c - 100 + i * 50} -300 Q${c - 40 + i * 20} -100 ${c + 30} 0Z`} fill={toi ? "#2A3A2A" : ["#3E8A3E", "#4E9A48", "#3A7A3A", "#5AA050"][i]} stroke={L} strokeWidth={4} />)}</g>
    <g transform="translate(900 1560)"><path d="M-120 0 H240 V30 H-120Z" fill="#8A6A3A" stroke={L} strokeWidth={4} />{[-80, 20, 120, 220].map((c) => <path key={c} d={`M${c} 30 V160`} stroke="#6A4A2A" strokeWidth={14} />)}{[-100, 0, 100, 200].map((c) => <path key={c} d={`M${c} 0 V30`} stroke="#5A3A20" strokeWidth={3} />)}</g>
    <CayGao x={900} y={1700} s={0.95} toi={toi} />
    {/* chuồn chuồn */}{!toi && vach(3).map((_, i) => <g key={i} transform={`translate(${300 + i * 200 + Math.sin(f / 15 + i) * 60} ${900 + Math.cos(f / 12 + i) * 30})`}><path d="M-30 0 H30" stroke="#8A3A2A" strokeWidth={3} /><ellipse cx={-10} cy={-4} rx={16} ry={5} fill="#F4F8FF" opacity={0.7} /><ellipse cx={10} cy={-4} rx={16} ry={5} fill="#F4F8FF" opacity={0.7} /></g>)}
    {!toi && <Quang x={760} y={420} r={900} k={0.3} c="#FFD080" />}
  </g>;
};

const AoBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const xoay = Math.sin(f / 12) * 10;
  return (
    <g>
      {/* 6 · Nhi trùm khăn hở hai mắt đứng trên bờ cỏ dang tay xoay; Khương ngồi xổm cầm điện thoại quay (tiền cảnh trái) */}
      {has("quay") && <g><Nen />
        <Roi who="nhi" x={600} y={1700} s={1.55} e="happy" mieng="neutral" mat="mo" nhin={xoay * 0.3} dau={xoay * 0.4} t={[430, 1400 + xoay * 2]} p={[770, 1390 - xoay * 2]} gt={-1} gp={1} />
        <KhanHoMat x={600} y={1700} s={1.55} xoay={xoay * 0.4} />
        <Roi who="khuong" x={200} y={1960} s={1.9} quy e="neutral" mieng="neutral" mat="mo" nhin={8} dau={-6} t={[300, 1560]} p={[360, 1540]} /><DienThoai x={330} y={1540} s={0.5} r={-8} man="quay" /><Roi who="khuong" x={200} y={1960} s={1.9} quy chiTay t={[300, 1560]} p={[360, 1540]} />
        <Oi k={0.35} /></g>}
      {/* 6b · cận Nhi trùm khăn đỏ hở hai mắt, mắt cười, đang xoay; viền khung ngắm của máy quay (bốn góc) */}
      {has("xoay") && <g><g transform="translate(-300 -700) scale(1.6)"><Nen /></g>
        <Roi who="nhi" x={540} y={2200} s={3.2} e="happy" mieng="neutral" mat="cuoi" nhin={xoay * 0.4} dau={xoay * 0.5} t={[200, 1600 + xoay * 3]} p={[880, 1580 - xoay * 3]} gt={-1} gp={1} />
        <KhanHoMat x={540} y={2200} s={3.2} xoay={xoay * 0.5} />
        {[[80, 300], [1000, 300], [80, 1700], [1000, 1700]].map(([x, y], i) => <path key={i} d={`M${x} ${y + (i < 2 ? 60 : -60)} V${y} H${x + (i % 2 ? -60 : 60)}`} stroke="#FFF" strokeWidth={6} fill="none" opacity={0.85} />)}
        <circle cx={140} cy={240} r={12} fill={Math.floor(f / 15) % 2 ? "#FF2A2A" : "#8A1A1A"} />
        <Oi k={0.35} /></g>}
      {/* lời mời · bờ ao chạng vạng, vắng người */}
      {has("vang") && <g><Nen g="toi" /><Oi k={0.45} /></g>}
    </g>
  );
};

export const AO_BG: Record<string, BgTap> = {
  khanPhuAo: {
    label: "Bờ ao làng chiều (dựng): ao bèo, cây gạo già bên phải, bụi chuối trái, cầu ao, trời chiều vàng cam (người đứng bờ cỏ y≈1700)",
    outdoor: true,
    variants: { quay: "Nhi trùm khăn hở mắt xoay, Khương ngồi xổm quay", xoay: "cận Nhi khăn hở hai mắt, khung ngắm", vang: "chạng vạng vắng người (lời mời)" },
    render: (v) => <AoBg variant={v} />,
  },
};
