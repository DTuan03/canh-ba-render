import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BeDa, Chu, DaiToi, DenLong, DoCon, gioOf, LN, MAU, mieng, NhaVan, Ng, Oi, P, Quang, R, r01, SON, Song, ThuyenRong, Troi, useHas, vach, VANG } from "./TramMauChung";

/* XÓM ĐÒ BÃI DÂU (dựng), Huế: nhà ván sát sông, đò con, bệ đá rêu (nền cũ miếu Mẫu vạn đò); bên kia sông là ĐIỆN NHÀ thầy Thân, hai tầng, mái ngói đỏ, án đậu ở bến. */

/** điện nhà thầy Thân: gốc = giữa chân nhà ở mặt đất */
export const DienNha: React.FC<{ x: number; y: number; s?: number; dem?: boolean; ban?: boolean }> = ({ x, y, s = 1, dem, ban }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <R x={-260} y={-300} w={520} h={300} f={dem ? "#8A7262" : "#EEDDB8"} k={8} />{[-200, -60, 80].map((k, i) => <R key={k} x={k} y={-230} w={110} h={230} f={dem ? "#FFB850" : i === 1 ? "#7A2418" : "#8E3A24"} k={7} />)}
    {dem && <Quang x={0} y={-140} r={440} k={1} c="#FFB050" />}
    <P d="M-300 -300 Q-250 -320 -240 -350 H240 Q250 -320 300 -300Z" f={dem ? "#7A3A34" : "#B8482E"} w={7} />
    <R x={-210} y={-560} w={420} h={210} f={dem ? "#806A5C" : "#E8D6AE"} k={8} />{[-170, -50, 70].map((k) => <R key={k} x={k} y={-520} w={100} h={130} f={dem ? "#FFC060" : "#5A2A20"} k={6} />)}
    <P d="M-280 -556 Q-200 -580 -170 -630 H170 Q200 -580 280 -556Z" f={dem ? "#7A3A34" : "#B8482E"} w={8} /><P d="M-280 -556 q-26 -8 -30 -36 M280 -556 q26 -8 30 -36" w={8} />
    {vach(10).map((_, i) => <path key={i} d={`M${-150 + i * 34} -626 L${-190 + i * 42} -562`} stroke="#7A2418" strokeWidth={5} />)}
    <R x={-120} y={-350} w={240} h={46} f="#8E211A" s={VANG} k={6} /><path d="M-90 -327 H90 M-60 -318 H60" stroke="#F6D060" strokeWidth={5} /><circle cx={0} cy={-327} r={9} fill="#F6D060" />
    {dem && [-230, 230].map((k) => <DenLong key={k} x={k} y={-300} s={0.85} />)}
    {ban && <g transform="translate(150 -120) rotate(-3)"><R x={-120} y={-60} w={240} h={110} f="#FFFDF2" k={7} /><Chu x={0} y={2} s={46} b={900} c="#C8201A" a="middle">BÁN NHÀ</Chu><Chu x={0} y={38} s={22} b={700} c={LN} a="middle">LH: 09xx xxx xxx</Chu></g>}
  </g>
);

const Xom: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "chieu"), dem = g === "dem";
  /* ---------- 23c · điện nhà về đêm, đèn sáng ---------- */
  if (has("dienChieu")) return <g><Troi g="chieu" y={1100} mx={200} my={640} /><DienNha x={600} y={1160} s={1.3} /><P d="M-200 1160 H1300 V2100 H-200Z" f={MAU.chieu.dat[0]} w={6} />{vach(14).map((_, i) => <path key={i} d={`M${r01(i, 2) * 1080} ${1220 + r01(i, 3) * 600} q-10 -30 -20 -40 m20 40 q6 -30 4 -50`} stroke={MAU.chieu.la[i % 3]} strokeWidth={6} fill="none" />)}
    <Ng who="khe" x={260} y={1640} size={700} p="hold" back o={{ prop: "tap:tramMauGay" }} /><Oi k={0.35} /></g>;
  if (has("dienDem")) return <g><Troi g="dem" y={1100} mx={860} my={220} /><DienNha x={540} y={1160} s={1.3} dem /><P d="M-200 1160 H1300 V1300 H-200Z" f="#3A3A52" w={6} /><Song g="dem" y={1290} sang={540} />
    <ThuyenRong x={540} y={1560} s={0.8} den lac={0.4} /><Oi k={0.55} /></g>;
  /* ---------- 30 · bán điện, bán án: bảng BÁN NHÀ, án nằm trên bờ, thầy đếm tiền vào phong bì ---------- */
  if (has("ban")) return <g><Troi g="ngay" y={1000} mx={200} my={240} /><DienNha x={600} y={1080} s={1.15} ban /><P d="M-200 1080 H1300 V2100 H-200Z" f="#C9B48C" w={6} />{vach(14).map((_, i) => <path key={i} d={`M${r01(i, 2) * 1080} ${1120 + r01(i, 3) * 700} q-10 -30 -20 -40 m20 40 q6 -30 4 -50`} stroke="#6E8A4A" strokeWidth={6} fill="none" />)}
    {/* án nằm trên bờ, kê gỗ */}
    <g transform="rotate(-2 300 1280)"><ThuyenRong x={260} y={1300} s={0.5} lac={0} tren mui={false} /><P d="M80 1310 L60 1360 M420 1310 L440 1360" w={14} /></g>
    {/* bàn đếm tiền */}
    <Ng who="than" x={700} y={1560} size={660} e="sad" p="sit" /><R x={530} y={1480} w={360} h={34} f="#7A4A2A" k={6} /><P d="M560 1514 V1640 M860 1514 V1640" w={12} />
    {vach(7).map((_, i) => <g key={i} transform={`translate(${590 + (i % 4) * 70} ${1466 - Math.floor(i / 4) * 14}) rotate(${(i % 3) * 4 - 4})`}><R x={-30} y={-18} w={60} h={36} f="#F6F0DC" k={3} /><path d="M-30 -18 L0 2 L30 -18" stroke={LN} strokeWidth={2} fill="none" /></g>)}
    <Oi k={0.25} /></g>;
  /* ---------- 30b · cổng một nhà, phong bì bị đẩy trả qua khe cổng ---------- */
  if (has("tra")) { const day = Math.min(1, Math.max(0, (f - 20) / 40)); return <g><Troi g="ngay" y={700} /><R x={-100} y={420} w={1280} h={1300} f="#E0D2B4" k={8} />{vach(8).map((_, i) => <path key={i} d={`M-100 ${480 + i * 150} H1180`} stroke={LN} strokeOpacity={0.15} strokeWidth={5} />)}
    <R x={180} y={560} w={720} h={1160} f="#3A5A6E" k={9} />{vach(9).map((_, i) => <R key={i} x={210 + i * 76} y={600} w={50} h={1080} f="#4E7488" k={5} />)}<path d="M180 900 H900 M180 1300 H900" stroke={LN} strokeWidth={9} />
    <R x={-20} y={1100} w={120} h={160} f="#C8C0A8" k={6} /><path d="M10 1140 H70 M10 1170 H70" stroke={LN} strokeWidth={3} />
    <Ng who="than" x={1000} y={1760} size={820} e="sad" p="bow" flip />
    {/* phong bì qua khe cổng, đẩy ra */}
    <g transform={`translate(${560 + day * 240} 1180) rotate(${-6 + day * 10})`}><R x={-70} y={-44} w={140} h={88} f="#F6F0DC" k={5} /><path d="M-70 -44 L0 8 L70 -44" stroke={LN} strokeWidth={4} fill="none" /><path d="M-40 24 H20" stroke="#B8281E" strokeWidth={5} /></g>
    <g transform={`translate(${440 + day * 220} 1200)`}><P d="M-140 -20 Q-60 -40 0 -26 Q20 -10 0 10 Q-60 24 -140 20Z" f="#D8A880" w={6} /><path d="M-30 -26 Q-10 -44 10 -30 M-24 10 Q0 26 16 10" stroke={LN} strokeWidth={5} fill="none" /></g>
    <Oi k={0.3} /></g>; }

  /* ---------- bến xóm đò chiều ---------- */
  const Y = 1100, qua = has("qua"), be = has("be") || has("ket") || has("cau") || has("khe") || has("ga");
  if (qua) return <g><Troi g={g} y={900} mx={880} my={300} /><DienNha x={640} y={960} s={0.72} /><ThuyenRong x={300} y={1010} s={0.34} lac={0.3} /><P d="M-200 960 H1300 V1000 H-200Z" f={MAU[g].dat[1]} w={5} />{vach(8).map((_, i) => <circle key={i} cx={940 + i * 40} cy={930 - r01(i, 2) * 30} r={34} fill={MAU[g].la[i % 3]} stroke={LN} strokeWidth={3} />)}
    <Song g={g} y={990} sang={880} />
    <DoCon x={540} y={1500} s={1.5} lat trong={<g><Ng who="men" x={-180} y={-80} size={340} p="sit" /><Ng who="dien" x={-90} y={-80} size={330} p="sit" e="sad" seed={2} /><Ng who="toi" x={0} y={-80} size={330} p="sit" seed={3} /><Ng who="cau" x={200} y={-80} size={420} p="cheo" o={{ prop: "cheo" }} flip /></g>} />
    <Oi k={0.35} /></g>;
  return <g><Troi g={g} y={Y - 140} mx={has("ga") ? 300 : 820} my={has("ga") ? 700 : 320} />
    {/* bờ bên kia xa */}
    <P d={`M-200 ${Y - 140} Q540 ${Y - 180} 1300 ${Y - 140} V${Y - 110} H-200Z`} f={MAU[g].dat[1]} w={5} />{vach(16).map((_, i) => <circle key={i} cx={-60 + i * 80} cy={Y - 160 - r01(i, 3) * 40} r={28 + r01(i, 4) * 20} fill={MAU[g].la[i % 3]} stroke={LN} strokeWidth={3} />)}
    <g transform={`translate(${be ? 820 : 760} ${Y - 130}) scale(0.32)`}><DienNha x={0} y={0} /></g>
    <Song g={g} y={Y - 120} sang={has("ga") ? 300 : 820} />
    {/* nhà ván sát sông bên trái, đò con */}
    <NhaVan x={be ? -60 : 150} y={Y + 40} s={be ? 1.1 : 1.25} g={g} />
    {!be && <NhaVan x={-150} y={Y - 20} s={0.8} g={g} c="#7A6A52" />}
    {[[700, Y + 70, 0.5], [930, Y + 20, 0.4], [430, Y + 150, 0.55]].map(([x, y, s], i) => <DoCon key={i} x={x} y={y} s={s} lac={0.5} mui={i === 1} />)}
    {has("ket") || has("ga") ? <DoCon x={640} y={Y - 30} s={0.5} trong={<g><Ng who="cau" x={100} y={-80} size={380} p="cheo" o={{ prop: "cheo" }} flip /><Ng who="dan1" x={-100} y={-80} size={300} p="sit" /></g>} /> : null}
    {/* bến đất, bậc */}
    <P d={`M-200 ${Y + 130} Q300 ${Y + 90} 640 ${Y + 160} Q900 ${Y + 220} 1300 ${Y + 200} V2100 H-200Z`} f={MAU[g].dat[0]} w={7} />
    {vach(18).map((_, i) => <path key={i} d={`M${r01(i, 5) * 1080} ${Y + 260 + r01(i, 6) * 600} q-10 -36 -22 -48 m22 48 q4 -36 2 -58 m-2 58 q14 -30 26 -42`} stroke={MAU[g].la[i % 3]} strokeWidth={7} fill="none" strokeLinecap="round" />)}
    {be ? <g>
      <BeDa x={has("khe") ? 640 : 590} y={Y + 520} s={has("cau") || has("khe") ? 1.5 : 1.15} g={g} />
      {(has("be") || has("ket") || has("ga")) && <g><Ng who="khe" x={300} y={Y + 560} size={600} e="sad" p="hold" o={{ prop: "tap:tramMauNhang" }} />{has("be") && <Ng who="cau" x={830} y={Y + 600} size={470} p="sit" e="neutral" flip />}</g>}
      {(has("ket") || has("ga")) && <Ng who="than" x={820} y={Y + 600} size={520} e="sad" p="sit" flip />}
      {has("cau") && <g><Ng who="cau" x={300} y={Y + 760} size={760} e="neutral" p="sit" o={mieng("cau")} /><Ng who="khe" x={900} y={Y + 700} size={620} p="hold" e="sad" flip o={{ prop: "tap:tramMauNhang" }} /></g>}
      {has("khe") && <g><Ng who="khe" x={380} y={Y + 860} size={1050} e="sad" p="idle" o={mieng("khe")} /></g>}
    </g> : <g>
      {/* 4 · ba người đứng trên bến, túi xách dưới chân */}
      <Ng who="men" x={330} y={Y + 560} size={640} p="idle" e="neutral" /><Ng who="dien" x={560} y={Y + 570} size={620} p="hold" e="sad" o={{ prop: "tui" }} /><Ng who="toi" x={790} y={Y + 560} size={640} p="idle" flip />
      {[[450, Y + 560], [690, Y + 572]].map(([x, y], i) => <g key={i}><R x={x - 50} y={y - 70} w={100} h={70} f={i ? "#3A5A7A" : "#8A4A3A"} k={6} r={10} /><path d={`M${x - 28} ${y - 70} Q${x} ${y - 110} ${x + 28} ${y - 70}`} stroke={LN} strokeWidth={6} fill="none" /></g>)}
    </g>}
    {has("ga") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A1A30" opacity={0.2} /><DaiToi y={380} h={720} k={0.75} /></g>}
    <Oi k={0.3} /></g>;
};

export const XOM_BG: Record<string, BgTap> = {
  tramMauXom: {
    label: "Xóm đò Bãi Dâu (dựng), Huế, chiều: nhà ván sát sông, đò con, bệ đá rêu (nền miếu Mẫu vạn đò cũ); bên kia sông là điện nhà thầy Thân hai tầng mái ngói đỏ. Có thêm: điện nhà ban đêm, treo bảng bán nhà, cổng đẩy trả phong bì",
    variants: { den: "bà Mến, chị Diên, tôi đứng trên bến (y≈1660)", qua: "Cau chèo đò chở ba người qua sông, điện nhà bên kia", be: "mệ Khế cắm nhang ở bệ đá, Cau ngồi", cau: "cận Cau ngồi hỏi, mệ cầm nhang", khe: "cận mệ Khế nói", ket: "mệ cắm nhang, thầy ngồi cách một sải tay, Cau chèo đò", ga: "như ket, thêm dải tối cho chữ gà gáy", dienDem: "điện nhà ban đêm đèn sáng", dienChieu: "điện nhà lúc chiều, mệ Khế chống gậy quay lưng đi ra bến", ban: "bảng BÁN NHÀ, án nằm trên bờ, thầy đếm phong bì", tra: "phong bì bị đẩy trả qua khe cổng" },
    outdoor: true,
    render: (v) => <Xom variant={v} />,
  },
};
