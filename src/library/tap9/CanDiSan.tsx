import React from "react";
import { useCurrentFrame } from "remotion";
import type { Expression } from "../Character";
import type { BgTap } from "./kieu";
import { useHas } from "../SceneryVotVong";
import { BanOng, Chieu, DayDen, HangVali, KhayLoc, Khoi, len, LN, Oi, P, PhuToi, Quang, R, r01, Troi, Vali, vach, XeKhach } from "./CanDiChung";
import { Ng, QuatKhep, QuatMo, Roi, useNoi } from "./CanDiNguoi";

/* SÂN ĐIỆN THẦY LÝ, ĐÊM TIỄN ĐOÀN (canDiSan). Ba góc máy:
 *   vao   = đứng ở cổng nhìn vào: mái tôn che sân, đèn dây vàng cam, ba mươi vali năm hàng giữa sân, điện mở toang cửa ở hậu cảnh
 *   gan   = trong điện, ngang tầm người ngồi chiếu: giá Ông Mười ngồi giữa chiếu trước ban, hầu dâng hai bên, cung văn bên phải, vali sát mép chiếu
 *   nguoc = sau lưng giá Ông nhìn ra sân: lưng áo vàng, khăn xếp vàng, quạt; ngoài sân đám đông, vali, xe khách bật pha ở cuối ngõ */
const KHACH: [string, number, number, number, boolean][] = [["k1", 60, 1400, 520, false], ["k3", 170, 1330, 440, false], ["k5", 250, 1270, 380, false], ["k7", 860, 1270, 380, true], ["k4", 940, 1330, 440, true], ["k8", 1040, 1400, 520, true], ["k2", -10, 1520, 620, false], ["k6", 1100, 1520, 620, true]];
/** mặt tiền điện: mái ngói cong, tường vôi hồng đất, cột xanh lá mạ, cửa giữa mở thấy ban sáng vàng */
const DienMat: React.FC<{ y: number; s?: number; trong?: "phu" | "gia" | "guc" | "trong" }> = ({ y, s = 1, trong = "trong" }) => <g transform={`translate(540 ${y}) scale(${s}) translate(-540 0)`} strokeLinejoin="round">
  <P d="M40 -520 Q20 -560 -20 -580 Q300 -600 540 -640 Q780 -600 1100 -580 Q1060 -560 1040 -520Z" f="#4A1E2A" w={8} /><P d="M60 -520 H1020 V-470 H60Z" f="#6A2A34" w={7} />{vach(14).map((_, i) => <path key={i} d={`M${90 + i * 68} -575 V-520`} stroke="#2E1018" strokeWidth={5} />)}<P d="M-20 -580 q-30 -40 -10 -70 M1100 -580 q30 -40 10 -70" w={10} />
  <R x={90} y={-470} w={900} h={480} f="#6E4658" k={8} />{[150, 330, 750, 930].map((x) => <g key={x}><R x={x - 22} y={-470} w={44} h={480} f="#3E6A52" k={6} /></g>)}
  <R x={360} y={-420} w={360} h={430} f="#3A0E12" k={8} /><Quang x={540} y={-200} r={360} k={0.95} c="#FFC860" />
  <g transform="translate(540 0) scale(0.36) translate(-540 0)"><BanOng x={540} y={-20} den="hau" /></g>
  <Chieu q={[380, 700, -60, 300, 780, 20]} />
  {trong === "phu" && <Ng who="lyPhu" x={540} y={4} size={200} p="sit" />}{trong === "gia" && <Ng who="gia" x={540} y={4} size={200} p="sit" />}{trong === "guc" && <Ng who="giaTrong" x={540} y={8} size={190} p="bow" />}
  {trong !== "trong" && <g><Ng who="hd1" x={440} y={6} size={160} p="sit" /><Ng who="hd2" x={640} y={6} size={160} p="sit" flip /><Ng who="cv" x={740} y={14} size={170} p="sit" flip /></g>}
  {[[190, -330], [890, -330]].map(([x, yy], i) => <g key={i}><Quang x={x} y={yy} r={90} k={0.7} c="#FF6A4A" /><ellipse cx={x} cy={yy} rx={32} ry={40} fill="#E8322A" stroke={LN} strokeWidth={5} /></g>)}
  <P d="M40 10 H1040 V60 H40Z" f="#5A4A5E" w={7} /></g>;

/** mái tôn che sân (tiền cảnh trên) + hai cột sắt */
const MaiTon: React.FC = () => <g><P d="M-300 -300 H1380 V150 Q540 210 -300 150Z" f="#2A2444" w={8} />{vach(30).map((_, i) => <path key={i} d={`M${-280 + i * 60} 150 Q${-260 + i * 60} 175 ${-280 + i * 60} ${178 - Math.abs(i - 14) * 1.2}`} stroke="#3E3660" strokeWidth={6} fill="none" />)}{[-20, 1100].map((x) => <g key={x}><R x={x - 22} y={150} w={44} h={1900} f="#3A3450" k={7} /><path d={`M${x - 10} 160 V2040`} stroke="#6A6090" strokeWidth={6} opacity={0.5} /></g>)}</g>;

const CSan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("San", variant);
  /* ---------- VÀO: từ cổng nhìn vào ---------- */
  if (has("vao")) {
    const trong = has("phu") ? "phu" : has("gia") ? "gia" : has("guc") ? "guc" : "trong";
    return <g><Troi g="dem" y={700} mx={880} my={230} />
      {/* nhà hàng xóm hai bên */}<P d="M-200 720 V420 L-60 340 L80 420 V720Z" f="#241E3E" w={6} /><R x={-150} y={520} w={70} h={80} f="#E8B860" k={4} o={0.8} /><P d="M1000 720 V380 H1300 V720Z" f="#241E3E" w={6} /><R x={1040} y={460} w={60} h={70} f="#E8B860" k={4} o={0.7} />
      <DienMat y={1180} s={1} trong={trong} />
      {/* sân xi măng */}<rect x={-300} y={1240} width={1680} height={1200} fill="#3E3858" /><path d="M-300 1240 H1380" stroke={LN} strokeWidth={8} />{vach(8).map((_, i) => <path key={i} d={`M${-300 + i * 240} 1240 L${-900 + i * 480} 2400`} stroke="#332E4C" strokeWidth={5} />)}
      <Quang x={540} y={1400} r={700} k={0.55} c="#FFB347" />
      {has("xe") && <g><path d={`M1400 1180 L200 ${1330 + Math.sin(f / 30) * 10} L200 ${1560 + Math.sin(f / 30) * 10} L1400 1420Z`} fill="#E8F0FF" opacity={0.16} /><path d={`M1400 1240 L-100 ${1450 + Math.sin(f / 30) * 10} L-100 ${1640 + Math.sin(f / 30) * 10} L1400 1360Z`} fill="#E8F0FF" opacity={0.1} /></g>}
      {has("dam") && KHACH.slice(0, 6).map(([w, x, y, s, fl], i) => <Ng key={i} who={w} x={x} y={y} size={s} e={has("trang") ? "surprised" : "neutral"} p={has("trang") && i % 2 ? "point" : "idle"} flip={fl} seed={i * 5} />)}
      <HangVali y0={1780} s0={0.95} k={0.84} dx={170} dy={95} />
      {has("trang") && <g><Ng who="k5" x={300} y={1600} size={560} e="surprised" p="idle" flip seed={3} /><Ng who="k1" x={790} y={1610} size={580} e="surprised" p="idle" seed={6} /><Roi who="trang" x={560} y={1700} s={1.45} e="sad" o={noi} p={[700, 1060]} gp={1} t={[470, 1380]} /><g transform="translate(700 1050) rotate(-8)"><Quang x={0} y={0} r={160} k={0.8} c="#BFE4FF" /><R x={-36} y={-66} w={72} h={132} f="#1A1C24" k={5} r={10} /><R x={-28} y={-56} w={56} h={110} f="#DCEEFF" k={0} r={4} />{vach(6).map((_, i) => <path key={i} d={`M-22 ${-44 + i * 16} H22`} stroke="#5A7A9A" strokeWidth={4} />)}</g></g>}
      {has("thin") && <g><Roi who="thin" x={180} y={1880} s={1.4} quy e="sad" mat="nham" dau={6} cui={14} t={[110, 1760]} p={[260, 1770]} gt={-1} gp={1} /><Vali x={330} y={1890} s={1.2} i={1} /></g>}
      {has("sau") && <g><Ng who="hoa" x={170} y={2010} size={820} back seed={2} /><Ng who="t5" x={-10} y={2040} size={780} back seed={4} /></g>}
      <MaiTon /><DayDen y={190} vong={50} /><DayDen y={430} x0={-60} x1={1140} n={12} vong={40} />
      <PhuToi k={0.12} /><Oi k={0.5} c="#060418" /></g>;
  }
  /* ---------- NGƯỢC: sau lưng giá Ông nhìn ra sân ---------- */
  if (has("nguoc")) return <g><Troi g="dem" y={760} mx={220} my={240} />
    {/* ngõ, xe khách bật pha ở cuối */}<P d="M-300 760 H1380 V900 H-300Z" f="#1E1A36" w={0} /><P d="M-300 820 V560 L-120 480 L60 560 V820Z" f="#241E3E" w={6} /><P d="M1020 820 V520 H1320 V820Z" f="#241E3E" w={6} />
    {has("xe") && <g transform="translate(560 900) scale(0.55)"><XeKhach x={0} y={0} s={1} pha={false} /><Quang x={-150} y={-83} r={260} k={1} c="#F2F6FF" /><Quang x={70} y={-83} r={260} k={1} c="#F2F6FF" /></g>}
    <rect x={-300} y={900} width={1680} height={700} fill="#3E3858" /><path d="M-300 900 H1380" stroke={LN} strokeWidth={6} /><Quang x={540} y={1150} r={640} k={0.5} c="#FFB347" />
    {/* đám đông đứng nhìn vào, giữa là vali */}{vach(14).map((_, i) => { const x = 40 + i * 76 + (i % 2) * 20, y = 1080 + (i % 3) * 30; return <Ng key={i} who={["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8", "t1", "t2", "t3", "t4", "t5", "t6"][i]} x={x} y={y} size={260 + (i % 3) * 20} e={has("guc") ? "surprised" : "neutral"} seed={i * 3} flip={i > 6} />; })}
    <g transform="translate(540 0)"><HangVali cx={0} y0={1420} s0={0.62} k={0.86} dx={150} dy={60} /></g>
    {vach(6).map((_, i) => <Ng key={i} who={["thin", "hoa", "trang", "k3", "k6", "k2"][i]} x={[160, 280, 400, 690, 820, 940][i]} y={1480 + (i % 2) * 20} size={400} p="sit" e={has("guc") ? "surprised" : "neutral"} seed={i * 7} flip={i > 2} />)}
    <MaiTon /><DayDen y={200} vong={40} />
    {/* hiên, chiếu, lưng giá */}<P d="M-300 1580 H1380 V2400 H-300Z" f="#5A4A5E" w={8} /><Chieu q={[-100, 1180, 1600, -300, 1380, 2300]} />
    {has("guc") ? <g><Ng who="giaTrong" x={540} y={2080} size={900} back p="bow" seed={3} /></g> : <g><Ng who="gia" x={520} y={2260} size={1160} back p="sit" seed={3} /><g transform={`translate(830 ${1360 + Math.sin(f / 20) * 6})`}><QuatMo s={1.5} r={28} /></g></g>}
    <Oi k={0.5} c="#060418" /></g>;
  /* ---------- GẦN: giá Ông Mười ngồi chiếu trước ban ---------- */
  const mo = has("mo2") ? len(f, 20, 60, 0, 1) : 1, guc = has("guc"), khep = has("khep");
  const e: Expression = guc ? "sad" : "determined";
  return <g><R x={-300} y={-300} w={1680} h={2600} f="#4A2A3A" k={0} />{vach(9).map((_, i) => <path key={i} d={`M${-120 + i * 160} -300 V1300`} stroke="#3E2232" strokeWidth={6} />)}
    <Quang x={540} y={700} r={760} k={0.9} c="#FFC860" />
    <BanOng x={540} y={1300} s={0.92} den="hau" quat={false} />
    {[[110, 500], [970, 500]].map(([x, y], i) => <g key={i}><Quang x={x} y={y} r={110} k={0.8} c="#FF6A4A" /><ellipse cx={x} cy={y} rx={40} ry={50} fill="#E8322A" stroke={LN} strokeWidth={5} /><path d={`M${x} ${y + 50} v40`} stroke="#F2C24A" strokeWidth={6} /></g>)}
    <P d="M-300 1300 H1380 V2400 H-300Z" f="#5A3A3E" w={8} /><Chieu q={[-60, 1140, 1310, -300, 1380, 2100]} />
    <Ng who="hd1" x={150} y={1600} size={560} p="sit" seed={5} e={guc ? "surprised" : "neutral"} /><Ng who="hd2" x={930} y={1600} size={560} p="sit" flip seed={7} e={guc ? "surprised" : "neutral"} />
    {guc ? <g><Roi who="giaTrong" x={540} y={1700} s={1.9} quy e="sad" mat="khoc" o={noi} dau={14} cui={60} t={[420, 1620]} p={[690, 1520]} gt={-1} gp={1} /><g transform="translate(330 1660) rotate(-16)"><P d="M-70 0 Q-74 -60 0 -66 Q74 -60 70 0 Q0 -24 -70 0Z" f="#F4BE2E" w={5} /><circle cx={0} cy={-40} r={14} fill="#FBE08A" stroke="#C8281E" strokeWidth={3} /></g></g>
      : <g><Roi who="gia" x={540} y={1720} s={2.0} quy e={e} o={noi} t={[400, 1560]} p={[720, 1380]} gt={-1} gp={1} />
        <g transform={`translate(728 ${1372 + Math.sin(f / 22) * 4})`}>{khep ? <QuatKhep s={1.5} r={-12} /> : <QuatMo s={1.45} r={24} mo={mo} />}</g></g>}
    {has("khay") && <KhayLoc x={250} y={1820} s={0.66} />}
    {/* vali sát mép chiếu, đầu khách quay lưng ở mép dưới */}{[[60, 2080, 2], [1010, 2060, 5], [880, 2110, 8]].map(([x, y, i]) => <Vali key={i} x={x} y={y} s={1.5} i={i} />)}
    <Ng who="k2" x={480} y={2400} size={760} back seed={2} /><Ng who="k6" x={760} y={2420} size={760} back seed={6} />
    <Khoi x={540} y={760} h={500} o={0.18} />{vach(10).map((_, i) => { const u = (r01(i, 5) + f / 300) % 1; return <circle key={i} cx={r01(i, 6) * 1080} cy={1500 - u * 1200} r={3 + r01(i, 7) * 4} fill="#FFE8A8" opacity={0.5 * Math.sin(u * 3.14)} />; })}
    <Oi k={0.45} c="#100612" /></g>;
};

/** BÌA: giá Ông Mười áo vàng mở quạt nhìn thẳng ra, ban sáng sau lưng; dưới là hàng vali (vật chính ở trên y≈1130) */
const CBia: React.FC = () => <g><R x={-300} y={-300} w={1680} h={2600} f="#4A2A3A" k={0} /><Quang x={540} y={460} r={700} k={0.95} c="#FFC860" />
  <BanOng x={540} y={920} s={0.62} den="hau" quat={false} />
  <P d="M-300 920 H1380 V2400 H-300Z" f="#5A3A3E" w={8} /><Chieu q={[-60, 1140, 930, -300, 1380, 1500]} />
  <Roi who="gia" x={540} y={1260} s={1.6} quy e="determined" t={[430, 1120]} p={[690, 980]} gt={-1} gp={1} /><g transform="translate(700 972)"><QuatMo s={1.25} r={24} /></g>
  <Ng who="hd1" x={170} y={1150} size={420} p="sit" seed={5} /><Ng who="hd2" x={910} y={1150} size={420} p="sit" flip seed={7} />
  <g transform="translate(540 0)"><HangVali cx={0} y0={1900} s0={1.05} k={0.86} dx={170} dy={90} /></g><Oi k={0.4} c="#100612" /></g>;

export const SAN_BG: Record<string, BgTap> = {
  canDiSan: { label: "Sân điện thầy Lý đêm tiễn đoàn: 30 vali, đèn dây, điện mở cửa; ba góc vao/gan/nguoc. Người đứng sân y≈1700", outdoor: true,
    variants: { vao: "từ cổng nhìn vào điện", phu: "(vao) thầy trùm khăn phủ trong điện", gia: "(vao) giá áo vàng trong điện", guc: "thầy gục (vao/nguoc/gan)", dam: "(vao) khách đứng hai bên", xe: "đèn pha xe khách rọi vào", trang: "(vao) chị Thu Trang giơ điện thoại giữa sân (noi: nói)", thin: "(vao) ông Thìn ngồi sụp cạnh vali", sau: "(vao) ông Thìn, Hòa đứng quay lưng tiền cảnh",
      nguoc: "sau lưng giá Ông nhìn ra sân, đám đông, vali", gan: "giá Ông Mười ngồi chiếu trước ban (mặc định)", mo2: "(gan) quạt đang xòe ra", khep: "(gan) cầm quạt mới chưa mở", khay: "(gan) khay phong bì lộc đi xa để nguyên", noi: "người vẽ sẵn nói theo giọng cảnh", mo: "quạt xòe", lap: "(gan) lặp lại cảnh mở đầu" }, render: (v) => <CSan variant={v} /> },
  canDiBia: { label: "Bìa: giá Ông Mười áo vàng mở quạt trước ban, ba mươi vali dưới", outdoor: true, render: () => <CBia /> },
};
