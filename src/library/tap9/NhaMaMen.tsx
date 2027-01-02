import React from "react";
import { useCurrentFrame } from "remotion";
import { DenMenSan } from "../SceneryBaMen";
import type { BgTap } from "./kieu";
import { ChiaKhoa, Oi, Quang, useHas } from "./NhaMaChung";
import { L, Roi, useNoi, vach } from "./NhaMaNguoi";

/* ĐỀN BÀ MẾN ven sông Đáy (bản chuẩn denMenSan, không vẽ đền mới): sân chiều (Lượm chở vàng hoa xuống, bà chỉ lấy một nửa) và gian thờ (Lượm kể hết, chìa khóa kho
 * đặt trên chiếu). Người vẽ sẵn bằng rối Roi đè lên nền denMenSan. */
/** bọc vàng hoa (vàng mã giấy đỏ vàng xếp tệp, túi nilon hồng buộc): gốc = đáy bọc, rộng ~200·s */
const BocVang: React.FC<{ x: number; y: number; s?: number; nua?: boolean }> = ({ x, y, s = 1, nua }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {vach(nua ? 3 : 6).map((_, i) => <g key={i}><rect x={-90 + (i % 2) * 8} y={-30 - i * 26} width={180} height={28} fill={["#F2C84A", "#D8302A", "#E8A030"][i % 3]} stroke={L} strokeWidth={3} /><circle cx={(i % 2) * 8} cy={-16 - i * 26} r={8} fill="#B8242A" /></g>)}
    <path d={`M-104 4 Q-110 ${nua ? -110 : -190} -60 ${nua ? -100 : -180} M104 4 Q110 ${nua ? -110 : -190} 60 ${nua ? -100 : -180}`} stroke="#F4A8C0" strokeWidth={6} fill="none" opacity={0.8} />
    <path d="M-104 4 H104" stroke="#F4A8C0" strokeWidth={6} opacity={0.8} />
  </g>
);

const MenBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Men", variant);
  return (
    <g>
      {/* 5 · sân đền chiều: Lượm bê bọc vàng hoa xuống; bà Mến lấy một nửa, đẩy trả nửa kia */}
      {has("san") && <g><DenMenSan variant="chieu" />
        <Roi who="luom" x={330} y={1780} s={1.6} e="surprised" mieng="neutral" nhin={6} t={[300, 1380]} p={[430, 1380]} />
        <BocVang x={370} y={1400} s={0.9} nua />
        <Roi who="luom" x={330} y={1780} s={1.6} chiTay t={[300, 1380]} p={[430, 1380]} />
        <Roi who="baMen" x={720} y={1780} s={1.62} flip e="neutral" mieng="neutral" nhin={-5} t={[560, 1400]} p={[690, 1420]} gt={1} />
        <BocVang x={600} y={1420} s={0.8} nua />
        <Roi who="baMen" x={720} y={1780} s={1.62} flip chiTay t={[560, 1400]} p={[690, 1420]} gt={1} />
        <Oi k={0.3} /></g>}
      {/* 5b · cận bà Mến hiền mà nghiêm; Lượm ôm nửa bọc quay đi */}
      {has("cau") && <g><g transform="translate(-300 -560) scale(1.55)"><DenMenSan variant="chieu" /></g>
        <Roi who="luom" x={880} y={2120} s={2.6} lung p={[1060, 1620]} /><BocVang x={1060} y={1660} s={1.0} nua />
        <Roi who="baMen" x={380} y={2380} s={4.2} e="neutral" mieng="neutral" nhin={5} /><Oi k={0.35} /></g>}
      {/* 21 · gian thờ đền bà Mến chiều: Lượm ngồi trước bà, chìa khóa kho đặt trên chiếu giữa hai người */}
      {has("trong") && <g><DenMenSan variant="trong" />
        <Roi who="baMen" x={300} y={1760} s={1.55} quy e="neutral" mieng="neutral" nhin={5} />
        <Roi who="luom" x={780} y={1780} s={1.6} quy flip e="sad" mat="xuong" mieng="neutral" nhin={-4} />
        <ChiaKhoa x={540} y={1720} s={0.7} r={-30} /><Quang x={540} y={1720} r={120} k={0.2} c="#FFF0C0" />
        <Oi k={0.35} /></g>}
      {/* 21b · cận bà Mến hỏi, chậm, không gắt */}
      {has("noi") && !has("chia") && <g><g transform="translate(-200 -700) scale(1.5)"><DenMenSan variant="trong" /></g>
        <Roi who="baMen" x={520} y={2600} s={5.2} e="neutral" mieng="neutral" o={noi * 0.3} nhin={4} /><Oi k={0.4} /></g>}
      {/* 21c · bà Mến nhìn chìa khóa trên chiếu, nói tiếp; Lượm quay lưng tiền cảnh */}
      {has("chia") && <g><g transform="translate(-300 -800) scale(1.5)"><DenMenSan variant="trong" /></g>
        <Roi who="baMen" x={400} y={1620} s={2.5} quy e="neutral" mat="xuong" mieng="neutral" o={noi * 0.3} nhin={3} />
        <ChiaKhoa x={620} y={1500} s={1.0} r={-30} /><Quang x={620} y={1500} r={140} k={0.25} c="#FFF0C0" />
        <Roi who="luom" x={900} y={2000} s={2.5} quy lung />
        <Oi k={0.4} /></g>}
    </g>
  );
};

export const MEN_BG: Record<string, BgTap> = {
  nhaMaMen: {
    label: "Đền bà Mến (nền denMenSan) cho tập nhà mã: sân chiều người con bê bọc vàng hoa, bà chỉ lấy một nửa; gian thờ người con ngồi kể, chìa khóa kho trên chiếu; người vẽ sẵn",
    variants: { san: "sân chiều, trả lại nửa bọc vàng hoa", cau: "cận bà Mến, người con ôm nửa bọc quay đi", trong: "gian thờ, ngồi trước bà, chìa khóa trên chiếu", noi: "cận bà Mến nói", chia: "(với noi) bà nhìn chìa khóa nói tiếp" },
    outdoor: true,
    render: (v) => <MenBg variant={v} />,
  },
};
