import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bat, CayDa, CongDen, DaiToi, DenNgoai, DinhDa, Doi, Mua, MuBaoHiem, O, Oi, Quang, Troi, useHas, Xe16, XeTruoc16, type Gio } from "./MuoiNguoiChung";
import { L, len, Roi, useUid, vach } from "./MuoiNguoiNguoi";

/* SÂN ĐỀN CHÂN ĐỒI (dựng): nhìn từ cổng vào, đền ở trên (mái rêu, hiên hai cột, ba cửa), đồi cây sau, cây đa trái, đỉnh đá giữa sân, xe mười sáu chỗ đỗ ở sân dưới.
 * Đêm mưa: đèn lồng đỏ, đèn pha xe. Ban ngày: nắng, vôi vàng xám. Sớm (gà gáy): trời xanh xám. Người đứng ở sân y≈1500–1700 s≈1.3; ở hiên y≈1000 s≈0.9. */
/** chổi tre trong tay: gốc = tay cầm, quét sân */
const Choi: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0 L40 300" stroke="#B89A60" strokeWidth={9} strokeLinecap="round" /><path d="M40 300 L-20 330 L-30 420 L110 420 L80 330Z" fill="#C8A860" stroke={L} strokeWidth={4} strokeLinejoin="round" />{vach(7).map((_, i) => <path key={i} d={`M${-20 + i * 20} 340 l${-2 + (i % 3)} 76`} stroke="#8A6A30" strokeWidth={2.4} />)}</g>;
/** toàn sân: đền, đồi, cây đa, đỉnh đá; g giờ; mo cửa giữa */
const San: React.FC<{ g?: Gio; mo?: boolean; hien?: number; mua?: number }> = ({ g = "dem", mo = true, hien = 0, mua = 0 }) => { const toi = g === "dem"; return <g>
  <Troi g={toi ? "dem" : g} y={900} mx={820} my={200} />{toi && <rect x={-300} y={-300} width={1680} height={1300} fill="#0A0E1C" opacity={0.45} />}
  <Doi y={760} g={g} />
  <rect x={-300} y={960} width={1680} height={1400} fill={toi ? "#2A2E34" : g === "som" ? "#7A7E80" : "#8A8478"} />{vach(9).map((_, i) => <path key={i} d={`M-300 ${1000 + i * 150} Q540 ${1010 + i * 150} 1380 ${1000 + i * 150}`} stroke="#000" strokeOpacity={0.12} strokeWidth={3} fill="none" />)}
  {toi && <path d="M100 1000 L-200 2300 H1300 L1000 1000Z" fill="#3A4048" opacity={0.5} />}
  <DenNgoai x0={40} y0={-80} s={1} g={g} mo={mo} hien={hien} />
  <CayDa x={-150} y={980} s={1.1} g={g} />
  <DinhDa x={540} y={1180} s={0.8} khoi={toi ? 0 : 0.6} />
  {mua > 0 && <g><Mua k={mua} o={0.3} /><Bat y={1200} n={16} /></g>}
</g>; };
/** chín người dưới hiên: (x, dáng) · áo mưa, ô cụp; ngoi = ngồi bệt ở hiên */
const CHIN: [number, string, number, "dung" | "ngoi"][] = [[150, "gaiMua", 0.86, "ngoi"], [250, "thauMua", 0.92, "dung"], [340, "meMua", 0.86, "ngoi"], [410, "cauMua", 0.84, "dung"], [520, "chi", 0.88, "dung"], [620, "benhMua", 0.86, "ngoi"], [700, "voMua", 0.84, "dung"], [800, "baCuMua", 0.82, "ngoi"], [900, "cong", 0.9, "dung"]];

const SanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid();
  const muaDan = len(f, 0, 240, 0.7, 0.2);
  return (
    <g>
      {/* 2 · đêm mưa, xe mười sáu chỗ đậu ở sân đèn sáng, chín người ngồi đợi dưới hiên, ai cũng nhìn vào cửa cung (nhìn từ cổng) */}
      {has("xe") && <g><San g="dem" mua={0.8} hien={1} />
        {CHIN.map(([x, w, s, d], i) => <Roi key={i} who={w} x={x + 40} y={d === "ngoi" ? 1000 : 1000} s={s * 0.78} ngoi={d === "ngoi"} e="neutral" mieng="neutral" mat="mo" nhin={x < 540 ? 6 : -6} dau={x < 540 ? 4 : -4} />)}
        <Xe16 x={560} y={1640} s={0.58} den={1} trong={0.6} uot />
        <Mua k={0.4} o={0.25} /><Oi k={0.55} /></g>}
      {/* 4 · ban ngày, đền chân đồi mái rêu; cô Quỳnh áo nâu quét sân */}
      {has("ngay") && <g><San g="ngay" mua={0} />
        <Roi who="quynh" x={760} y={1560} s={1.35} e="neutral" mieng="neutral" mat="xuong" nhin={-6} cui={8} t={[690, 1330]} p={[760, 1300]} gt={-1} gp={-1} dai={60} /><Choi x={690} y={1330} s={0.9} r={-24 + Math.sin(f / 12) * 10} /><Roi who="quynh" x={760} y={1560} s={1.35} chiTay cui={8} t={[690, 1330]} p={[760, 1300]} gt={-1} gp={-1} dai={60} />
        {vach(8).map((_, i) => <path key={i} d={`M${600 + r01x(i) * 200} ${1540 + i * 8} q10 -4 20 0`} stroke="#6A5A3A" strokeWidth={3} fill="none" opacity={0.4} />)}
        <Oi k={0.3} /></g>}
      {/* 5d · "Họ kéo lên thật": đêm mưa, nhìn từ cổng đền xuống dốc, đèn pha xe đang lên */}
      {has("denXa") && <g><Troi g="dem" y={900} /><rect x={-300} y={-300} width={1680} height={1300} fill="#0A0E1C" opacity={0.5} /><Doi y={900} g="dem" />
        <rect x={-300} y={880} width={1680} height={1520} fill="#2A2E34" /><path d="M300 1100 L-200 2300 H1300 L800 1100Z" fill="#3A4048" />{vach(6).map((_, i) => <path key={i} d={`M${300 - i * 80} ${1100 + i * 200} L${800 + i * 80} ${1100 + i * 200}`} stroke="#000" strokeOpacity={0.12} strokeWidth={3} />)}
        <XeTruoc16 x={540 + len(f, 0, 200, 60, 0)} y={1150 + len(f, 0, 200, 0, 260)} s={0.22 + len(f, 0, 200, 0, 0.2)} den={1} gat />
        <CongDen x={540} y={1800} s={1.3} g="dem" />
        <Mua k={0.8} o={0.3} /><Bat y={1700} n={14} /><Oi k={0.6} /></g>}
      {/* 6 · đêm mưa, xe đỗ ở sân, cửa trượt mở, người lục tục xuống áo mưa, ô; anh xe ôm ngồi lại trong xe thấy qua kính lái */}
      {has("xuong") && <g><San g="dem" mua={0.6} hien={1} />
        <Xe16 x={540} y={1760} s={0.82} den={1} cua={1} trong={1} uot />
        <defs><clipPath id={`${id}kl`}><path d="M908 1276 L999 1334 L1091 1462 L926 1462Z" /></clipPath></defs>
        <g clipPath={`url(#${id}kl)`}><Roi who="sam" x={1000} y={1560} s={0.62} e="neutral" mieng="neutral" mat="mo" nhin={-6} /><path d="M908 1276 L999 1334 L1091 1462 L926 1462Z" fill="#8AA0C8" opacity={0.22} /></g>
        <Roi who="thauMua" x={700} y={1800} s={1.2} e="neutral" mieng="neutral" mat="xuong" nhin={-6} lung />
        <Roi who="gaiMua" x={420} y={1860} s={1.22} e="sad" mieng="sad" mat="xuong" nhin={-8} t={[376, 1440]} gt={-1} dai={60} /><O x={376} y={1440} s={1} r={-6} c="#8A2A6A" />
        <Roi who="meMua" x={200} y={1900} s={1.26} e="neutral" mieng="neutral" mat="mo" nhin={-8} lung />
        <Mua k={0.35} o={0.25} /><Oi k={0.55} /></g>}
      {/* 6b · cận anh Sâm ngồi trong xe, hai tay trên vô lăng, mưa chảy trên kính lái, nhìn về phía đền */}
      {has("trongXe") && <g><San g="dem" mua={0.4} hien={1} />
        <defs><clipPath id={`${id}kl2`}><path d="M-98 1300 L-76 500 Q-54 400 56 390 H1024 Q1134 400 1156 500 L1178 1300Z" /></clipPath></defs>
        <g clipPath={`url(#${id}kl2)`}><rect x={-300} y={300} width={1680} height={1100} fill="#1A2030" /><Quang x={540} y={800} r={600} k={0.3} c="#8AA0C8" />
          <Roi who="sam" x={540} y={1560} s={2.2} e="sad" mieng="neutral" mat="mo" nhin={6} dau={-3} t={[340, 1250]} p={[740, 1250]} gt={-1} gp={1} dai={64} />
          <ellipse cx={540} cy={1270} rx={250} ry={76} fill="none" stroke="#2A2A30" strokeWidth={32} /><ellipse cx={540} cy={1270} rx={250} ry={76} fill="none" stroke="#4A4A52" strokeWidth={18} />
          <Roi who="sam" x={540} y={1560} s={2.2} chiTay t={[340, 1250]} p={[740, 1250]} gt={-1} gp={1} dai={64} />
          <rect x={-300} y={300} width={1680} height={1100} fill="#9AB0D0" opacity={0.14} />
          {vach(26).map((_, i) => { const x = -60 + r01x(i) * 1200, t = ((f * 3 + i * 97) % 800); return <g key={i}><path d={`M${x} ${400 + t} q6 ${30} 0 ${60}`} stroke="#C8DCF0" strokeWidth={4} fill="none" opacity={0.55} /><circle cx={x} cy={400 + t + 60} r={6} fill="#C8DCF0" opacity={0.6} /></g>; })}
          {vach(40).map((_, i) => <circle key={i} cx={-60 + r01x(i * 3) * 1200} cy={380 + r01x(i * 7) * 900} r={3 + r01x(i * 5) * 5} fill="#C8DCF0" opacity={0.35} />)}
        </g>
        <path d="M-98 1300 L-76 500 Q-54 400 56 390 H1024 Q1134 400 1156 500 L1178 1300Z" fill="none" stroke={L} strokeWidth={14} /><path d="M-300 1300 H1380 V2300 H-300Z" fill="#D0D4D8" stroke={L} strokeWidth={8} /><path d="M-300 1380 H1380 V1450 H-300Z" fill="#8A3A3A" opacity={0.85} />
        {[-110, 90].map((c) => <path key={c} d={`M${540 + c * 2.5} 1300 l${(-40 + Math.sin(f / 9) * 34) * 2.5} -500`} stroke="#1A1A1E" strokeWidth={16} strokeLinecap="round" opacity={0.9} />)}
        <rect x={-300} y={1450} width={1680} height={1000} fill="#B8BEC6" /><rect x={100} y={1540} width={880} height={260} rx={20} fill="#3A3A40" stroke={L} strokeWidth={6} />{vach(5).map((_, i) => <path key={i} d={`M140 ${1580 + i * 44} H940`} stroke="#6A6A70" strokeWidth={10} />)}
        <Oi k={0.5} /></g>}
      {/* 6c · chín người dưới hiên áo mưa, ô cụp, nhìn từ sân lên (gần) */}
      {has("hien") && <g><Troi g="dem" y={800} /><rect x={-300} y={-300} width={1680} height={1300} fill="#0A0E1C" opacity={0.45} /><Doi y={600} g="dem" />
        <DenNgoai x0={-210} y0={-590} s={1.5} g="dem" hien={1} />
        <rect x={-300} y={1030} width={1680} height={1400} fill="#2A2E34" />{vach(6).map((_, i) => <path key={i} d={`M-300 ${1100 + i * 160} Q540 ${1110 + i * 160} 1380 ${1100 + i * 160}`} stroke="#000" strokeOpacity={0.12} strokeWidth={3} fill="none" />)}
        {[[60, "gaiMua", 1.1, true], [220, "thauMua", 1.2, false], [360, "meMua", 1.1, true], [470, "cauMua", 1.08, false], [600, "chi", 1.12, false], [720, "benhMua", 1.1, true], [830, "voMua", 1.06, false], [930, "baCuMua", 1.04, true], [1000, "cong", 1.14, false]].map(([x, w, s, ng], i) => <Roi key={i} who={w as string} x={x as number} y={1000} s={s as number} ngoi={ng as boolean} e={i === 5 ? "sad" : "neutral"} mieng={i === 5 ? "sad" : "neutral"} mat={i % 3 === 1 ? "xuong" : "mo"} nhin={(x as number) < 540 ? 7 : -7} dau={(x as number) < 540 ? 5 : -5} />)}
        <O x={150} y={1040} s={0.7} r={70} c="#8A2A6A" /><O x={880} y={1040} s={0.7} r={-70} c="#2A4A6A" />
        <Xe16 x={540} y={2180} s={0.8} den={0} trong={0.3} uot />
        <Mua k={0.6} o={0.3} /><Bat y={1100} n={12} /><Oi k={0.55} /></g>}
      {/* 13 · mưa nhỏ dần, chín người lên xe, mỗi người một vẻ; ông chủ thầu đứng ở cửa xe quay về phía đền, tay chỉ vào đền */}
      {has("ve") && <g><San g="dem" mua={muaDan} hien={1} />
        <Xe16 x={540} y={1760} s={0.82} den={1} cua={1} trong={1} uot no />
        <Roi who="gaiMua" x={680} y={1700} s={1.1} e="sad" mieng="sad" mat="xuong" lung />
        <Roi who="thauMua" x={900} y={1860} s={1.3} e="angry" mieng="angry" mat="mo" nhin={-9} dau={-6} t={[600, 1230]} gt={-1} dai={64} />
        <Roi who="benhMua" x={300} y={1880} s={1.22} e="sad" mieng="sad" mat="xuong" nhin={6} /><Roi who="voMua" x={440} y={1900} s={1.2} e="neutral" mieng="neutral" mat="xuong" nhin={6} t={[376, 1650]} gt={-1} dai={60} />
        <Roi who="meMua" x={120} y={1860} s={1.24} e="neutral" mieng="neutral" mat="mo" nhin={8} /><Roi who="cauMua" x={95} y={1800} s={1.1} e="sad" mieng="sad" mat="xuong" cui={8} lung />
        <Mua k={muaDan * 0.5} o={0.22} /><Oi k={0.55} /></g>}
      {/* 13b · cận ông chủ thầu ở cửa xe, tay chỉ về đền (sau vai), mặt khó chịu nói */}
      {has("thauChi") && <g><San g="dem" mua={0.3} hien={1} />
        <g transform="translate(-1400 -1700) scale(2.6)"><Xe16 x={540} y={1760} s={0.82} den={0} cua={1} trong={1} uot /></g>
        <Roi who="thauMua" x={620} y={2260} s={3.2} e="angry" mieng="angry" mat="mo" nhin={-8} dau={-5} t={[300, 1100]} gt={-1} dai={76} />
        <Mua k={0.3} o={0.22} /><Oi k={0.5} /></g>}
      {/* 13c · cụ Lẫm đứng ở cửa cung dưới đèn lồng, nghe, không nói lại */}
      {has("lamNghe") && <g><Troi g="dem" y={800} /><rect x={-300} y={-300} width={1680} height={1300} fill="#0A0E1C" opacity={0.45} /><Doi y={600} g="dem" />
        <DenNgoai x0={-210} y0={-590} s={1.5} g="dem" hien={1} />
        <rect x={-300} y={1030} width={1680} height={1400} fill="#2A2E34" />{vach(6).map((_, i) => <path key={i} d={`M-300 ${1100 + i * 160} Q540 ${1110 + i * 160} 1380 ${1100 + i * 160}`} stroke="#000" strokeOpacity={0.12} strokeWidth={3} fill="none" />)}
        <Roi who="lam" x={540} y={1000} s={1.35} e="sad" mieng="neutral" mat="mo" nhin={0} dau={-2} />
        <Quang x={540} y={700} r={500} k={0.4} c="#FFB060" />
        <Mua k={0.3} o={0.25} /><Bat y={1100} n={10} /><Oi k={0.55} /></g>}
      {/* mời · sân đền đêm, mưa nhỏ, đèn lồng, xe còn đỗ; không người */}
      {has("moi") && <g><San g="dem" mua={0.25} hien={1} /><Xe16 x={560} y={1640} s={0.58} den={0} trong={0.4} uot /><Oi k={0.55} /></g>}
      {/* 21 · mưa tạnh, xe nổ máy; anh Sâm đứng ở cửa xe quay lại nhìn cửa cung; cụ Lẫm đứng ở bậc (nhìn từ cổng) */}
      {has("ve2") && <g><San g="dem" mua={0} hien={1} />
        <Roi who="lam" x={580} y={990} s={0.9} e="neutral" mieng="neutral" mat="mo" nhin={0} />
        <Xe16 x={540} y={1760} s={0.82} den={1} cua={0.6} trong={1} uot no />
        <Roi who="samUot" x={760} y={1760} s={1.22} lung /><MuBaoHiem x={680} y={1640} s={0.6} r={-20} />
        <Oi k={0.55} /></g>}
      {/* gà gáy · sân đền sáng dần, trời xanh xám, xe đã đi, sân còn ướt */}
      {has("ga") && <g><San g="som" mua={0} hien={0} />
        <path d="M-300 1000 H1380 V2300 H-300Z" fill="#9AB0C8" opacity={0.12} />
        <Quang x={540} y={880} r={500} k={0.25} c="#FFD8A0" /><Oi k={0.4} /><DaiToi y={560} h={820} k={0.55} /></g>}
    </g>
  );
};
const r01x = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const SAN_BG: Record<string, BgTap> = {
  muoiNguoiSan: {
    label: "Sân đền chân đồi (dựng): đền mái rêu, hiên hai cột, đồi cây, cây đa, xe mười sáu chỗ ở sân (người ở sân y≈1700 s≈1.2; ở hiên y≈1000 s≈0.85)",
    variants: { xe: "đêm mưa, xe đèn sáng, chín người đợi dưới hiên", ngay: "ban ngày, cô Quỳnh quét sân", denXa: "đêm mưa, nhìn xuống dốc, đèn pha xe đang lên", xuong: "người xuống xe, anh xe ôm ngồi lại trong xe", trongXe: "cận anh Sâm trong xe, mưa trên kính", hien: "chín người dưới hiên (gần)", ve: "mưa nhỏ dần, chín người lên xe, chủ thầu chỉ tay", thauChi: "cận chủ thầu ở cửa xe chỉ tay", lamNghe: "cụ đứng ở cửa cung nghe", moi: "lời mời: sân đền đêm mưa nhỏ", ve2: "mưa tạnh, xe nổ máy, anh quay lại nhìn, cụ ở bậc", ga: "gà gáy: sân sáng dần, dải tối cho chữ" },
    outdoor: true,
    render: (v) => <SanBg variant={v} />,
  },
};
