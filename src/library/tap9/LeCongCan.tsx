import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BuongChuoi, Chieu, GanhChuoi, HonDa, LanLe, Nen, Oi, QuaChuoi, Quang, SoGach, TruCong, useHas } from "./LeCongChung";
import { NenCong, NenDoc } from "./LeCongNgoai";
import { L, len, Roi, vach } from "./LeCongNguoi";

/* ẢNH CẬN tập "Lên đền phải mua lễ năm triệu ở cổng": làn lễ nhà làm, sổ gạch, làn để chân cổng, gánh chuối, quả chuối bóc, sổ hai trăm mười hai gạch. */
const Can: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 4c · làn mây chị Xinh: đĩa xôi nếp nương, con gà trống luộc, cút rượu ngô; nền bậc đá, sương */}
      {has("lan") && <g><g transform="translate(-900 -1500) scale(2.4)"><NenDoc g="som" /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#E8ECEA" opacity={0.25} /><LanLe x={540} y={1560} s={2.6} /><Oi k={0.35} /></g>}
      {/* 7 · cận trang sổ của anh Mừng kín những nét gạch, năm nét bó một; nền vạt áo bông xanh rêu */}
      {has("so") && <g><Nen c={["#4E5A3A", "#3E4A2E"]} />{vach(9).map((_, i) => <path key={i} d={`M-300 ${200 + i * 200} Q540 ${230 + i * 200} 1380 ${200 + i * 200}`} stroke="#2E3A22" strokeWidth={5} fill="none" />)}<SoGach x={540} y={900} s={1.9} r={-4} n={len(f, 0, 90, 150, 152)} /><g transform="translate(860 1240) rotate(-30)"><rect x={-12} y={-150} width={24} height={200} fill="#1E4A9A" stroke={L} strokeWidth={4} /><path d="M-12 50 L0 80 L12 50Z" fill="#E8D8B0" stroke={L} strokeWidth={3} /></g><Oi k={0.4} /></g>}
      {/* 7b · làn lễ nhà làm để tạm chân trụ cổng, chân người đi lễ lướt qua */}
      {has("lanCong") && <g><Nen c={["#B8B2A4", "#A8A294"]} /><TruCong x={300} y={1600} h={1900} w={300} /><path d="M-300 1600 H1380 V2300 H-300Z" fill="#B8B2A4" stroke={L} strokeWidth={6} /><LanLe x={560} y={1640} s={1.9} />{[0, 1].map((i) => { const x = ((f * 8 + i * 600) % 1600) - 300; return <g key={i}><rect x={x} y={1100} width={70} height={500} fill="#2A2A34" stroke={L} strokeWidth={5} /><rect x={x - 6} y={1580} width={90} height={34} rx={14} fill="#1E1A1E" stroke={L} strokeWidth={4} /></g>; })}<Oi k={0.35} /></g>}
      {/* 8b · cận gánh: buồng chuối tây xanh đầu trước, hòn đá đầu sau, đòn tre trên vai bà cụ */}
      {has("ganh") && <g><g transform="translate(-600 -1100) scale(2)"><NenDoc g="som" /></g><GanhChuoi a={[150, 1650]} b={[990, 1635]} d={170} s={1.4} /><Roi who="thoang" x={560} y={2400} s={3.2} e="neutral" mieng="neutral" mat="xuong" cong={4} t={[330, 1660]} p={[800, 1650]} /><Oi k={0.35} /></g>}
      {/* 13b · bà cụ móc quả chuối chín trong túi áo, bóc cho thằng Nghé */}
      {has("boc") && (() => { const b = f > 50; return <g><g transform="translate(-1000 -1000) scale(2.1)"><NenCong g="ngay" chuoi="dung" /></g><Roi who="thoang" x={340} y={2200} s={3.2} ngoi e="happy" mieng="neutral" mat="xuong" nhin={5} t={[420, 1830]} p={[570, 1810]} /><QuaChuoi x={575} y={1810} s={2.2} r={-30} chin boc={b} /><Roi who="nghe" x={820} y={2100} s={2.6} quy e="happy" mieng="neutral" nhin={-6} /><Oi k={0.3} /></g>; })()}
      {/* 27c · sổ mở trên chiếu dưới ánh nến: hai trang kín gạch, góc trang ghi 212 */}
      {has("so212") && <g><Nen c={["#2A1E16", "#3A2A1E"]} /><Chieu q={[[-300, 300], [1380, 300], [1380, 2300], [-300, 2300]]} n={18} v="#2E7A4A" c="#C8A868" /><Quang x={540} y={900} r={700} k={0.5} c="#FFB860" /><SoGach x={540} y={980} s={2.0} n={212} so="212" /><Oi k={0.45} /></g>}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  leCongCan: {
    label: "Ảnh cận tập lễ cổng đền: làn lễ nhà làm (xôi, gà, rượu), sổ con kín nét gạch, làn để chân trụ cổng, gánh chuối trên vai, quả chuối bóc, sổ ghi 212",
    variants: { lan: "làn lễ nhà làm", so: "trang sổ kín nét gạch", lanCong: "làn để chân trụ cổng, chân người qua", ganh: "cận gánh chuối, hòn đá", boc: "bóc quả chuối chín cho đứa bé", so212: "sổ mở trên chiếu, 212 gạch" },
    render: (v) => <Can variant={v} />,
  },
};
export { BuongChuoi, HonDa };
