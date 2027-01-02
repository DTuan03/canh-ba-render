import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Co, Cua, DenLong, KhucGo, KhucTram, LN, ManhTram, MAU, mieng, Ng, NGU_SAC, NuiNgocTran, Oi, P, Quang, R, SON, SON_D, Song, ThuyenRong, Troi, useHas, vach, VANG, VANG_D } from "./TramMauChung";

/* TRÊN ÁN nhà thầy Thân: nhìn dọc sàn thuyền vào ban thờ trong mui (khám phủ vải đỏ, đôi nến, bát hương, mâm trầu). Không vẽ Mẫu.
 * Đêm: lễ khai trầm ở bến nhà (đèn lồng, chiếu hoa) · Ngày: đoàn rước trên sông Hương. */
const Chieu: React.FC<{ y0: number; y1: number }> = ({ y0, y1 }) => <g><P d={`M300 ${y0} H780 L980 ${y1} H100Z`} f="#D8B870" w={6} />{vach(10).map((_, i) => <path key={i} d={`M${300 + i * 53} ${y0} L${100 + i * 98} ${y1}`} stroke="#B8944E" strokeWidth={3} />)}<P d={`M300 ${y0} H780 L980 ${y1} H100Z`} s={SON} w={14} o={0.8} /><path d={`M250 ${(y0 + y1) / 2} H830`} stroke={SON} strokeWidth={5} opacity={0.6} /></g>;

/** người hầu đồng trùm khăn đỏ phủ diện, cúi rạp sát chiếu (nhìn nghiêng, mặt về bên trái); gốc = đầu gối trên chiếu */
const CuiRap: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
  <ellipse cx={0} cy={6} rx={260} ry={22} fill="#000" opacity={0.18} />
  {/* vạt áo sau, gót chân */}
  <P d="M120 0 Q200 -10 210 -60 Q200 -100 150 -110 L90 -20Z" f="#B01E1A" w={7} /><P d="M196 -6 Q230 -4 236 -24 Q220 -40 196 -34Z" f="#C8946C" w={5} />
  {/* lưng cong */}
  <P d="M170 -40 Q170 -230 10 -230 Q-110 -228 -150 -120 L-120 -20 Q20 -6 170 -40Z" f={SON} w={8} />
  <path d="M150 -60 Q140 -200 10 -205 Q-90 -204 -128 -120" stroke={VANG} strokeWidth={6} fill="none" />
  {vach(5).map((_, i) => <circle key={i} cx={-60 + i * 50} cy={-150 + Math.abs(i - 2) * 14} r={10} fill={VANG} stroke={LN} strokeWidth={3} />)}
  {/* hai tay áo đặt sát chiếu */}
  <P d="M-40 -90 Q-140 -60 -250 -24 L-246 4 Q-130 -8 -20 -30Z" f="#B01E1A" w={7} /><P d="M-250 -24 Q-290 -26 -298 -6 Q-290 8 -246 4Z" f="#C8946C" w={5} />
  {/* đầu trùm khăn đỏ, khăn rủ chạm chiếu */}
  <P d="M-150 -170 Q-220 -180 -236 -110 Q-246 -40 -230 0 H-120 Q-110 -60 -112 -120 Q-118 -165 -150 -170Z" f="#C8281E" w={8} />
  <path d="M-226 -96 Q-180 -86 -120 -100" stroke={VANG} strokeWidth={6} fill="none" /><path d="M-232 -6 H-120" stroke={VANG} strokeWidth={8} />{vach(6).map((_, i) => <path key={i} d={`M${-226 + i * 20} -2 v20`} stroke={VANG} strokeWidth={4} />)}
</g>;

const An: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), ngay = has("ngay"), g = ngay ? "ngay" : "dem";
  const lay = has("lay") || has("run") || has("che") || has("xin") || has("dat"), run = has("run") ? Math.sin(f / 1.6) * 3 : 0;
  return <g>
    {/* ngoài mui: trời, sông */}
    <Troi g={g} y={900} mx={ngay ? 860 : 200} my={ngay ? 260 : 220} />
    {ngay ? <g><NuiNgocTran x={820} y={900} h={340} w={760} g={g} s={0.45} /><Song g={g} y={900} sang={300} /><ThuyenRong x={150} y={980} s={0.3} mau="#2E7A5A" lac={0.4} /></g> : <Song g={g} y={900} sang={800} />}
    {/* khung mui: mái, cột, rèm */}
    <P d="M-120 -40 H1200 V210 Q540 300 -120 210Z" f={ngay ? SON : "#5A1612"} w={8} />{vach(16).map((_, i) => <path key={i} d={`M${-80 + i * 82} 0 V${200 + Math.sin(i * 0.4) * 20}`} stroke={SON_D} strokeWidth={6} />)}
    <path d="M-120 210 Q540 300 1200 210" stroke={VANG} strokeWidth={14} fill="none" /><path d="M-120 230 Q540 320 1200 230" stroke={LN} strokeWidth={5} fill="none" />
    {[40, 1040].map((x) => <g key={x}><R x={x - 26} y={240} w={52} h={1000} f={SON} k={7} /><path d={`M${x - 10} 260 V1220`} stroke="#E8604A" strokeWidth={6} /></g>)}
    {!ngay && [180, 540, 900].map((x) => <DenLong key={x} x={x} y={250} s={1.1} />)}
    {ngay && [160, 920].map((x, i) => <Co key={x} x={x} y={900} h={600} c={NGU_SAC[i + 1]} />)}
    {/* ban thờ: khám phủ vải đỏ, nến, bát hương, mâm trầu */}
    <R x={300} y={820} w={480} h={210} f={SON} k={7} /><path d="M300 860 H780" stroke={VANG} strokeWidth={8} /><path d="M330 900 Q540 930 750 900" stroke={VANG_D} strokeWidth={5} fill="none" />
    <P d="M400 820 V560 Q540 470 680 560 V820Z" f="#C8201A" w={7} /><path d="M400 600 Q540 530 680 600 M410 680 Q540 630 670 680 M410 760 Q540 720 670 760" stroke="#E8604A" strokeWidth={6} fill="none" /><path d="M540 520 V820" stroke="#E8604A" strokeWidth={4} opacity={0.5} />
    <P d="M480 820 L494 776 H586 L600 820Z" f={VANG} w={5} />{vach(5).map((_, i) => <path key={i} d={`M${508 + i * 16} 776 V740`} stroke="#B83A2A" strokeWidth={4} />)}
    {[340, 740].map((x) => <g key={x}><R x={x - 12} y={736} w={24} h={84} f="#F6EED8" k={4} /><path d={`M${x} 732 q-9 -18 0 -32 q9 14 0 32`} fill="#FFD060" /><Quang x={x} y={710} r={ngay ? 60 : 200} k={0.9} c="#FFC060" /></g>)}
    <g transform="translate(690 812)"><ellipse rx={60} ry={14} fill={VANG} stroke={LN} strokeWidth={4} />{[-30, -10, 12, 32].map((k) => <path key={k} d={`M${k} -4 q8 -22 16 0`} fill="#4E8A3E" stroke={LN} strokeWidth={2} />)}</g>
    <g transform="translate(380 812)">{[-20, 0, 20].map((k) => <circle key={k} cx={k} cy={-18} r={16} fill={["#E8C040", "#F08A3A", "#E8C040"][(k + 20) / 20]} stroke={LN} strokeWidth={3} />)}</g>
    {!ngay && <Quang x={540} y={700} r={560} k={0.5} c="#FF9A50" />}
    {/* sàn gỗ */}
    <P d="M-120 1020 H1200 V2100 H-120Z" f={ngay ? "#8A5A34" : "#4A2A20"} w={7} />{vach(12).map((_, i) => <path key={i} d={`M${540 + (i - 6) * 40} 1020 L${540 + (i - 6) * 220} 2100`} stroke={LN} strokeOpacity={0.3} strokeWidth={4} />)}
    <Chieu y0={1060} y1={1760} />
    {/* thầy Thân */}
    {ngay ? (has("nhin") ? null : <Ng who="than" x={540} y={1240} size={540} p="sit" o={{ shirt: "#2A2A36", robe: "#2A2A36", headwear: "khanDong", hatColor: "#1E1E2A", pants: "#2A2A36" }} />)
      : lay ? <CuiRap x={540 + run} y={1270} s={has("dat") || has("che") || has("xin") ? 0.9 : 1} />
        : <Ng who="thanHau" x={540} y={1250} size={560} p="kneel" />}
    {/* đêm: khúc dự phòng, cái cưa, cung văn */}
    {!ngay && !has("dat") && <g><KhucGo x={540} y={1380} s={0.62} uot /><Cua x={790} y={1430} s={0.55} r={-8} /></g>}
    {!ngay && <Ng who="cv" x={940} y={1300} size={520} p="sit" flip e={lay ? "surprised" : "neutral"} />}
    {has("ngoi") && !ngay && <g>{[["k1", 140], ["k3", 300], ["k5", 780]].map(([w, x], i) => <Ng key={w} who={w as string} x={x as number} y={1900} size={640} p="kneel" back seed={i} />)}<Ng who="dien" x={940} y={1880} size={620} p="hold" o={{ prop: "tap:tramMauPhongBi" }} flip e="sad" /></g>}
    {(has("lay") || has("run")) && <g>{[["k2", 130], ["k4", 320], ["k6", 780]].map(([w, x], i) => <Ng key={w} who={w as string} x={x as number} y={1900} size={640} p="kneel" back seed={i} />)}</g>}
    {/* 25 · bà Mến xin mảnh trầm, cầm dao cau trên mâm trầu */}
    {has("che") && <g><Ng who="k6" x={250} y={1660} size={580} p="hold" e="sad" o={{ prop: "tap:tramMauManh" }} /><Ng who="men" x={760} y={1640} size={640} p="hold" e="determined" flip o={{ prop: "tap:tramMauDao" }} /></g>}
    {/* 26 · Cau đứng trước bảy khách */}
    {has("xin") && <g><Ng who="cauDau" x={540} y={1560} size={760} e="sad" p={has("cui") ? "bow" : "idle"} o={mieng("cauDau")} />{[["k1", 110], ["k3", 260], ["k5", 820], ["k7", 970]].map(([w, x], i) => <Ng key={w} who={w as string} x={x as number} y={1930} size={600} p="kneel" back seed={i} />)}</g>}
    {/* 27 · bà Mến đặt hai nửa mảnh gỗ trắng lên chiếu trước mặt thầy */}
    {has("dat") && <g><ManhTram x={540} y={1430} s={0.7} tach={1} />{has("gan") ? <Ng who="men" x={720} y={2250} size={1250} e="sad" p="idle" flip o={mieng("men")} /> : <Ng who="men" x={800} y={1700} size={640} e="sad" p="kneel" flip o={mieng("men")} />}</g>}
    {/* ngày rước: khách ngồi hai bên, cung văn, bà Mến, chị Diên, tôi */}
    {ngay && has("ngoi") && <g><Ng who="cv" x={170} y={1300} size={500} p="sit" /><Ng who="cv2" x={330} y={1320} size={480} p="sit" seed={3} />{[["k1", 760, 1330], ["k2", 900, 1350]].map(([w, x, y], i) => <Ng key={w} who={w as string} x={x as number} y={y as number} size={480} p="sit" flip seed={i} />)}
      <Ng who="men" x={200} y={1760} size={620} p="sit" e="neutral" /><Ng who="dien" x={540} y={1820} size={640} p="sit" e="happy" /><Ng who="toi" x={880} y={1800} size={640} p="sit" flip e="neutral" /></g>}
    {/* 15c · thầy quỳ ôm khúc gỗ (quay lưng), bà Mến cuối án nhìn thầy */}
    {ngay && has("nhin") && <g>{[["k2", 700, 1260], ["k4", 860, 1280], ["k7", 1000, 1270]].map(([w, x, y], i) => <Ng key={w} who={w as string} x={x as number} y={y as number} size={470} p="bow" seed={i} e="happy" />)}<Ng who="men" x={300} y={1300} size={520} p="sit" e="neutral" /><Ng who="than" x={560} y={1900} size={820} p="kneel" back /><KhucTram x={640} y={1660} s={0.62} r={-6} chu={0} /></g>}
    <Oi k={ngay ? 0.3 : 0.5} /></g>;
};

export const AN_BG: Record<string, BgTap> = {
  tramMauAn: {
    label: "Trên án thuyền rồng nhà thầy Thân: sàn gỗ, chiếu hoa, ban thờ Mẫu trong mui (khám phủ vải đỏ, đôi nến, bát hương, mâm trầu; không vẽ Mẫu); đêm có đèn lồng (lễ khai trầm), ngày thấy sông Hương và núi Ngọc Trản",
    variants: { cui: "Cau cúi đầu (thêm với xin)", gan: "cận (thêm với dat)", ngay: "ban ngày, đoàn rước", nhin: "thầy quỳ quay lưng, bà Mến ngồi nhìn (thêm với ngay)", ngoi: "đêm: thầy trùm khăn đỏ ngồi, khúc dự phòng và cái cưa trên chiếu, khách quỳ quay lưng", lay: "thầy cúi rạp xuống chiếu", run: "cúi rạp, vai run", che: "bà Mến cầm dao cau, ông khách cầm mảnh trầm", xin: "Cau đứng nói trước khách", "xin cui": "Cau cúi đầu xin lỗi", dat: "bà Mến quỳ đặt hai nửa gỗ trắng trước thầy, nói", "dat gan": "cận bà Mến nói", "ngay ngoi": "ngày rước: khách, cung văn, bà Mến, chị Diên, tôi ngồi trên án", "ngay nhin": "thầy quỳ ôm khúc gỗ quay lưng, bà Mến ngồi nhìn" },
    outdoor: true,
    render: (v) => <An variant={v} />,
  },
};
