import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { DenLong, DoCon, KhucGo, KhucTram, LN, MAU, Ng, NGU_SAC, Co, Oi, P, Quang, R, r01, SON, Song, ThuyenRong, Troi, useHas, vach, VANG, Xua } from "./TramMauChung";

/* CHÂN ĐIỆN HÒN CHÉN nhìn từ bến (núi Ngọc Trản): bậc đá dốc thẳng lên cổng điện giữa cây rừng; chỉ vẽ từ ngoài, không vẽ trong điện.
 * Ngày rước: đoàn lên lễ, thầy ngồi lại dưới án · Đêm: điện hầu bóng sáng đèn, thầy lên bậc bằng đầu gối, khách đứng dưới bến.
 * XƯA (1986): đêm mưa, cái miếu nhỏ ven sông của vạn đò, cậu trai mười bảy tuổi cạy cửa, ôm khúc gỗ chạy ra đò. */

/** bậc đá lên điện: từ (540, y0) lên tới (540, y1), rộng dần xuống dưới */
const Bac: React.FC<{ y0: number; y1: number; dem?: boolean }> = ({ y0, y1, dem }) => { const n = 22; return <g><P d={`M${540 - 380} ${y0} L${540 - 110} ${y1} H${540 + 110} L${540 + 380} ${y0}Z`} f={dem ? "#4E4E66" : "#BEB4A0"} w={7} />{vach(n).map((_, i) => { const t = i / n, y = y0 - (y0 - y1) * t, w = 380 - 270 * t; return <g key={i}><path d={`M${540 - w} ${y} H${540 + w}`} stroke={LN} strokeWidth={5 - t * 3} opacity={0.6} /><path d={`M${540 - w} ${y - 6} H${540 + w}`} stroke={dem ? "#6E6E86" : "#DED6C4"} strokeWidth={4 - t * 2} /></g>; })}
  {/* lan can đá, trụ đèn hai bên */}
  {[-1, 1].map((k) => <g key={k}><P d={`M${540 + k * 400} ${y0} L${540 + k * 122} ${y1}`} w={22} /><P d={`M${540 + k * 400} ${y0} L${540 + k * 122} ${y1}`} s={dem ? "#7A7A92" : "#D8CEBC"} w={13} />{[0.15, 0.45, 0.75].map((t) => <R key={t} x={540 + k * (400 - 278 * t) - 14} y={y0 - (y0 - y1) * t - 60} w={28} h={60} f={dem ? "#7A7A92" : "#D8CEBC"} k={4} />)}</g>)}</g>; };

const CongDien: React.FC<{ y: number; dem?: boolean }> = ({ y, dem }) => <g strokeLinejoin="round">
  <R x={340} y={y - 200} w={400} h={200} f={dem ? "#7A6048" : "#E8D2A0"} k={7} />{[380, 500, 620].map((x, i) => <R key={x} x={x} y={y - 160} w={80} h={160} f={dem ? "#FFB850" : i === 1 ? "#6A2418" : "#8E3A24"} k={6} r={i === 1 ? 36 : 0} />)}
  <P d={`M300 ${y - 200} Q360 ${y - 220} 380 ${y - 260} H700 Q720 ${y - 220} 780 ${y - 200}Z`} f={dem ? "#6E3434" : "#A8402A"} w={7} /><P d={`M420 ${y - 260} Q460 ${y - 290} 470 ${y - 320} H610 Q620 ${y - 290} 660 ${y - 260}Z`} f={dem ? "#6E3434" : "#A8402A"} w={6} />
  <P d={`M300 ${y - 200} q-18 -10 -16 -34 M780 ${y - 200} q18 -10 16 -34`} w={7} /><circle cx={540} cy={y - 320} r={14} fill={VANG} stroke={LN} strokeWidth={4} />
  {dem && <g><Quang x={540} y={y - 120} r={420} k={1.1} c="#FFB050" />{[360, 720].map((x) => <DenLong key={x} x={x} y={y - 200} s={0.8} />)}</g>}
</g>;

const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  /* ---------- 23b · hồi tưởng 1986: đêm mưa, miếu nhỏ ven sông, cậu trai ôm khúc gỗ chạy ra đò ---------- */
  if (has("xua")) {
    return <g><Troi g="dem" y={900} mx={900} my={160} may={false} /><Song g="dem" y={880} sang={300} />
      <P d="M-200 1000 Q300 960 700 1040 T1300 1020 V2100 H-200Z" f="#3A3A4A" w={7} />
      {/* miếu nhỏ của vạn đò */}
      <g transform="translate(700 1200)"><P d="M-200 0 L-186 -40 H186 L200 0Z" f="#6A6878" w={6} /><R x={-150} y={-300} w={300} h={260} f="#8A7A6A" k={7} /><R x={-50} y={-230} w={100} h={190} f="#FFB850" k={6} /><Quang x={0} y={-140} r={260} k={0.9} c="#FFB050" />
        <g transform="rotate(-24 50 -230)"><R x={50} y={-230} w={70} h={190} f="#5A3020" k={6} /></g>
        <P d="M-200 -300 Q-150 -320 -130 -360 H130 Q150 -320 200 -300Z" f="#7A3A34" w={7} /><P d="M-200 -300 q-16 -8 -16 -30 M200 -300 q16 -8 16 -30" w={7} /></g>
      {/* cậu trai ôm khúc gỗ chạy ra đò */}
      <DoCon x={190} y={1120} s={0.7} dem />
      <g transform="rotate(-8 380 1500)"><Ng who="thanTre" x={380} y={1500} size={640} e="surprised" p="hold" flip /></g><KhucGo x={350} y={1320} s={0.5} r={-10} />
      {/* mưa */}
      {vach(90).map((_, i) => { const x = (r01(i, 2) * 1300 + f * 4) % 1300 - 100, y = (r01(i, 3) * 2000 + f * 30) % 2000 - 60; return <path key={i} d={`M${x} ${y} l-12 40`} stroke="#A8C0E8" strokeWidth={3} opacity={0.5} />; })}
      <Xua k={0.9} /></g>;
  }
  const dem = has("dem"), g = dem ? "dem" : "ngay", gan = has("gan");
  return <g><Troi g={g} y={600} mx={dem ? 860 : 220} my={200} />
    {/* núi Ngọc Trản: sườn cây hai bên bậc */}
    <P d="M-200 1400 Q-60 700 300 420 Q540 300 780 420 Q1140 700 1300 1400Z" f={MAU[g].nui[0]} w={7} />
    {vach(40).map((_, i) => { const x = r01(i, 2) * 1300 - 100, y = 460 + r01(i, 3) * 900; return Math.abs(x - 540) > 160 + (1400 - y) * 0.08 && <circle key={i} cx={x} cy={y} r={40 + r01(i, 4) * 40} fill={MAU[g].la[i % 3]} stroke={LN} strokeWidth={4} />; })}
    <CongDien y={gan ? 300 : 600} dem={dem} />
    <Bac y0={1440} y1={gan ? 300 : 600} dem={dem} />
    {/* bến dưới chân bậc */}
    <Song g={g} y={1440} sang={540} n={20} />
    <P d="M-200 1440 H1300 V1480 H-200Z" f={dem ? "#3A3A52" : "#A8A094"} w={6} />
    {!dem && <g>
      {/* 16 · cả đoàn lên lễ; thầy Thân ngồi lại trên án, tay đè vải đỏ phủ khúc gỗ */}
      {vach(9).map((_, i) => { const t = 0.15 + i * 0.08; return <Ng key={i} who={["k1", "k2", "k3", "k4", "k5", "k6", "k7", "men", "dien"][i]} x={540 + ((i % 3) - 1) * (200 - t * 160)} y={1440 - 840 * t} size={360 - t * 260} p="idle" back seed={i} />; })}
      {[200, 880].map((x, i) => <Co key={x} x={x} y={1440} h={500} c={NGU_SAC[i]} />)}
      <ThuyenRong x={460} y={1720} s={0.9} lac={0.4} coDo trong={<g><Ng who="than" x={-200} y={-82} size={330} e="sad" p="sit" /><P d="M-150 -96 Q-100 -150 -40 -120 Q-20 -96 -60 -86Z" f={SON} w={5} /></g>} />
      {has("noi") && <g><Ng who="men" x={760} y={1640} size={560} p="idle" flip /><Ng who="cau" x={930} y={1660} size={520} e="sad" p="point" flip /></g>}
    </g>}
    {dem && <g>
      {/* 29 · thầy lên bậc bằng đầu gối, khúc trầm ôm trước ngực; khách đứng dưới bến */}
      <KhucTram x={540} y={gan ? 1010 : 920} s={gan ? 0.78 : 0.43} r={-4} chu={0} uot={false} />
      <Ng who="than" x={540} y={gan ? 1280 : 1060} size={gan ? 760 : 420} e="cry" p="kneel" back />
      {!gan && vach(8).map((_, i) => <Ng key={i} who={["k1", "k2", "k3", "k4", "k5", "k6", "k7", "men"][i]} x={120 + i * 120} y={1600 + (i % 2) * 30} size={440} p="idle" back seed={i} />)}
      <DoCon x={gan ? 860 : 180} y={1540} s={0.6} dem />
    </g>}
    <Oi k={dem ? 0.5 : 0.25} /></g>;
};

export const DIEN_BG: Record<string, BgTap> = {
  tramMauDien: {
    label: "Chân điện Hòn Chén (núi Ngọc Trản) nhìn từ bến: bậc đá dốc lên cổng điện giữa cây; ngày rước đoàn lên lễ (thầy ngồi lại dưới án), đêm điện sáng đèn, thầy lên bậc bằng đầu gối. Có biến thể hồi tưởng 1986: miếu nhỏ ven sông đêm mưa",
    variants: { gan: "cận (thêm với ngay hoặc dem)", noi: "Cau, bà Mến ở chân bậc (thêm với ngay)", ngay: "ngày rước: đoàn lên bậc, thầy ngồi lại trên án", "ngay noi": "thêm Cau chỉ lên bậc nói với bà Mến", dem: "đêm: thầy quỳ lên bậc, khách đứng dưới bến (xa)", "dem gan": "đêm: cận thầy quỳ trên bậc (quay lưng)", xua: "hồi tưởng 1986: cậu trai ôm khúc gỗ từ miếu chạy ra đò, mưa" },
    outdoor: true,
    render: (v) => <Dien variant={v} />,
  },
};
