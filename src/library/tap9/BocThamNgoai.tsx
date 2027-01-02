import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, CanhDao, CanhRoi, CayDa, Chu, DayDen, DenLang, DenLong, DenPin, gioOf, Khoi, len, LN, Oi, P, Quang, R, r01, ThungKinh, ThungXoi, Tien, toiOf, Troi, TuongGach, useHas, vach, XeMay, XomXa, DaiToi, type Gio } from "./BocThamChung";
import { KhanMat, Ng, Roi, useNoi } from "./BocThamNguoi";

/* CỔNG ĐỀN (bocThamCong): cổng gạch trần mái nhỏ, hai trụ, cây đa sau trái, cây đào nở bên phải, đường đất lát gạch nghiêng vào cổng.
 * SÂN SAU KHUYA (bocThamToi): sân gạch tối, gian sau đền (nhà gạch nhỏ, cửa sáng vàng) bên phải, hiên cột gỗ tiền cảnh trái, xe giải giữa sân.
 * ĐƯỜNG DỐC LÀNG (bocThamDuong): đường đất dốc lên, lũy tre, mái nhà xa, cột điện. */

/** CỔNG TAM QUAN NHỎ: (x,y) = giữa chân cổng */
const Cong: React.FC<{ x: number; y: number; s?: number; g: Gio; mo?: boolean }> = ({ x, y, s = 1, g, mo = true }) => { const toi = toiOf(g), mai = toi ? "#3A2030" : "#8A4A34"; return <g transform={`translate(${x} ${y}) scale(${s})`}>
  {[-1, 1].map((k) => <g key={k}><TuongGach x={k < 0 ? -460 : 190} y={-260} w={270} h={260} g={g} /><P d={`M${k < 0 ? -470 : 180} -260 H${k < 0 ? -180 : 470} V-286 H${k < 0 ? -470 : 180}Z`} f={toi ? "#4A3A44" : "#C8B8A8"} w={5} /></g>)}
  {/* hai trụ biểu */}{[-200, 200].map((c) => <g key={c}><R x={c - 34} y={-520} w={68} h={520} f={toi ? "#5A3A44" : "#C88A6A"} k={6} /><P d={`M${c - 46} -520 H${c + 46} L${c + 30} -560 H${c - 30}Z`} f={mai} w={5} /><P d={`M${c - 14} -560 Q${c} -600 ${c + 14} -560Z`} f="#E0B04A" w={4} />{[-460, -380, -300].map((v) => <path key={v} d={`M${c - 24} ${v} H${c + 24}`} stroke={toi ? "#3A2A30" : "#A06A52"} strokeWidth={3} />)}</g>)}
  {/* mái cổng */}<P d="M-190 -430 H190 L230 -400 Q250 -420 262 -446 Q220 -440 200 -460 H-200 Q-220 -440 -262 -446 Q-250 -420 -230 -400Z" f={mai} w={6} /><R x={-150} y={-400} w={300} h={40} f={toi ? "#4A1A22" : "#9A2A2A"} k={5} r={4} /><path d="M-130 -380 q16 -12 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0" stroke="#E0B04A" strokeWidth={3} fill="none" />
  {/* lối vào */}{mo ? <R x={-140} y={-360} w={280} h={360} f={toi ? "#1A0E1A" : "#5A3A3A"} k={5} /> : <g><R x={-140} y={-360} w={280} h={360} f={toi ? "#4A1A22" : "#A02A2A"} k={5} /><path d="M0 -360 V0" stroke={LN} strokeWidth={4} /></g>}
  <P d="M-170 0 H170 L190 24 H-190Z" f={toi ? "#4A3A44" : "#B8A898"} w={5} />
</g>; };
/** đường gạch nghiêng vào cổng + vỉa cỏ */
const DuongVao: React.FC<{ y: number; g: Gio }> = ({ y, g }) => { const toi = toiOf(g); return <g><rect x={-400} y={y} width={1880} height={1400} fill={toi ? "#2A2230" : g === "som" ? "#9A8A7A" : "#A89070"} /><P d={`M380 ${y} H700 L1100 2300 H-20Z`} f={toi ? "#3A2E36" : g === "som" ? "#B8A090" : "#C8A684"} w={6} />{vach(10).map((_, i) => { const u = (i + 1) / 11, yy = y + (2300 - y) * u * u; return <path key={i} d={`M${380 - 400 * u * u} ${yy} H${700 + 400 * u * u}`} stroke={toi ? "#2A2028" : "#A88A6A"} strokeWidth={4} />; })}{vach(22).map((_, i) => <path key={i} d={`M${r01(i, 81) * 1080} ${y + 40 + r01(i, 82) * 700} l-6 -24 M${r01(i, 81) * 1080 + 8} ${y + 40 + r01(i, 82) * 700} l6 -20`} stroke={toi ? "#2A3A2E" : "#6A9A4A"} strokeWidth={5} strokeLinecap="round" />)}</g>; };
/** cây đào nhỏ trồng cạnh cổng (cả cây) */
const CayDao: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-14 0 Q-6 -120 -20 -220 M6 0 Q0 -100 30 -200" w={12} s={toi ? "#2A1A20" : "#4A2E22"} /><CanhDao x={-10} y={-190} s={1} r={-40} toi={toi} /><CanhDao x={10} y={-190} s={1} r={-130} toi={toi} /><CanhDao x={0} y={-150} s={0.8} r={-90} toi={toi} /></g>;
/** BẢNG ĐỎ bán phiếu (chữ đọc được) */
const BangDo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-160 0 V140 M160 0 V140" stroke="#4A2A1E" strokeWidth={10} /><R x={-190} y={-150} w={380} h={170} f="#C8202A" k={7} r={8} /><R x={-176} y={-136} w={352} h={142} f="none" s="#F2C14E" k={4} r={6} /><Chu x={0} y={-96} s={34} a="middle" c="#FFE8A0" b={800}>BỐC THĂM LỘC CÔ</Chu><Chu x={0} y={-52} s={30} a="middle" c="#FFFFFF" b={800}>200.000Đ / PHIẾU</Chu><Chu x={0} y={-12} s={26} a="middle" c="#FFE8A0" b={700}>GIẢI NHẤT: XE MÁY</Chu></g>;
/** CON GÀ trống trên tường (bóng) */
const Ga: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), gay = f % 90 < 30; return <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-40 0 Q-50 -50 -10 -60 Q0 -90 20 -86 Q34 -80 30 -64 L44 -58 L30 -52 Q40 -20 20 0Z" f="#3A2418" w={4} /><P d="M-40 -10 Q-90 -60 -70 -100 Q-60 -60 -30 -40" f="#4A6A3A" w={4} /><P d="M14 -88 q4 -14 10 -6 q4 -10 8 2" f="#D8262E" w={3} />{gay && <path d="M50 -60 q20 -10 40 -4 M50 -52 q22 0 38 10" stroke="#FFF2D0" strokeWidth={4} fill="none" opacity={0.8} />}<path d="M-6 0 V20 M10 0 V20" stroke={LN} strokeWidth={4} /></g>; };

const CCong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "ngay"), toi = toiOf(g), noi = useNoi("Cong", variant);
  const gan = has("xoiGan") || has("tra") || has("ban");
  return <g>
    <Troi g={g} y={1000} mx={has("som") || has("ga") ? 300 : 820} my={300} trang={toi} /><XomXa g={g} y={990} />
    <g transform={gan ? "translate(540 1150) scale(1.35) translate(-540 -1150)" : undefined}>
      <DenLang x={560} y={900} s={0.45} g={g} mo={!has("khoa")} />
      <CayDa x={170} y={1120} s={0.85} g={g} />
      <DuongVao y={1100} g={g} />
      <Cong x={540} y={1160} s={0.9} g={g} />
      <CayDao x={930} y={1160} s={1.1} toi={toi} />
      {!toi && [[340, 800, 0], [740, 800, 1]].map(([x, y, i]) => <DenLong key={i} x={x} y={y} s={0.55} i={i} day={40} tat />)}
      {toi && <g><DayDen a={[150, 720]} b={[930, 720]} v={40} n={10} />{[[340, 800, 0], [740, 800, 1]].map(([x, y, i]) => <DenLong key={i} x={x} y={y} s={0.55} i={i} day={40} />)}</g>}
    </g>
    {/* đi vào: bà Mến và tôi quay lưng */}
    {has("xa") && <g><Ng who="baMen" x={470} y={1640} size={560} back seed={2} /><Ng who="toi" x={600} y={1660} size={580} back seed={4} />{[["k3", 420, 1300, 280], ["k5", 620, 1290, 270], ["b1", 520, 1300, 200]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} back seed={i * 3} />)}</g>}
    {/* gánh xôi ở cổng */}
    {has("xoi") && <g><Ng who="manKhan" x={130} y={1760} size={760} p="sit" seed={3} /><R x={210} y={1560} w={260} h={36} f="#8A6A4A" k={5} /><path d="M236 1596 V1680 M444 1596 V1680" stroke={LN} strokeWidth={8} /><ThungXoi x={340} y={1550} s={1.2} /><Ng who="se" x={470} y={1800} size={600} p="sit" e="happy" seed={5} />
      <Ng who="baMen" x={790} y={1760} size={720} flip seed={2} /><Ng who="toi" x={970} y={1790} size={740} flip seed={4} /></g>}
    {has("xoiGan") && <g><R x={-40} y={1500} w={260} h={40} f="#8A6A4A" k={5} /><ThungXoi x={80} y={1490} s={1.2} /><Ng who="manKhan" x={-40} y={1820} size={900} p="sit" e="happy" seed={3} /></g>}
    {/* bàn bán phiếu */}
    {has("ban") && <g><BangDo x={290} y={1010} s={1.15} /><R x={420} y={1440} w={560} h={36} f="#6A3420" k={6} /><P d="M410 1442 H990 L980 1520 H420Z" f="#E86A90" w={5} /><ThungKinh x={840} y={1436} s={0.75} n={40} /><Ng who="kham" x={640} y={1440} size={520} e="happy" seed={6} />
      {vach(5).map((_, i) => <g key={i} transform={`translate(${540 + i * 34} ${1430 - (i % 2) * 6}) rotate(${-10 + i * 6})`}><R x={-20} y={-8} w={40} h={14} f="#FBF6EC" k={2.4} /></g>)}
      {[["k1", 180, 1840, 600], ["k7", 40, 1900, 660], ["k4", 330, 1960, 700], ["k2", 990, 1920, 720]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} e="happy" p={i === 0 ? "hold" : "idle"} flip={(x as number) > 540} seed={i * 4 + 1} />)}</g>}
    {/* cậu Tú dắt xe ra nộp xã */}
    {has("nop") && <g><XeMay x={560} y={1640} s={0.8} no={false} /><Roi who="tu" x={360} y={1700} s={1.2} e="sad" dau={10} cui={6} t={[420, 1440]} p={[700, 1420]} gt={1} gp={-1} /><Ng who="xa" x={880} y={1640} size={560} e="neutral" flip seed={2} />{[["k3", 80, 1820, 700], ["k6", 1020, 1860, 720], ["k5", 220, 1880, 740]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} e="neutral" flip={(x as number) > 540} seed={i * 4} />)}</g>}
    {/* sáng sớm: chị Mận trả nợ, thầy áo cũ */}
    {has("tra") && <g><Roi who="khamCu" x={720} y={1820} s={1.6} e="sad" nhin={-5} dau={6} t={[560, 1440]} p={[800, 1560]} gt={1} gp={-1} /><Roi who="manKhan" x={330} y={1840} s={1.55} e="determined" nhin={5} t={[300, 1600]} p={[540, 1450]} gt={1} gp={1} /><g transform="translate(548 1446) rotate(-8)"><R x={-56} y={-40} w={112} h={80} f="#3A5A8A" k={4} r={4} /><R x={-48} y={-32} w={96} h={64} f="#FBF4E2" k={2} /></g><Tien x={520} y={1400} s={0.8} r={-12} /><ThungXoi x={140} y={1820} s={0.8} /></g>}
    {/* gà gáy: trẻ con chơi bịt mắt bắt dê, Sẻ ngồi bậc cổng nhìn */}
    {has("ga") && <g><Ga x={830} y={1000} s={1.2} /><Roi who="b2" x={640} y={1640} s={1.0} mat="bit" them={{ tap: "bocThamKhanMat" }} t={[560, 1420]} p={[720, 1410]} gt={1} gp={-1} /><Ng who="b1" x={820} y={1660} size={400} e="happy" p="wave" flip seed={2} /><Ng who="b3" x={420} y={1680} size={400} e="happy" p="wave" seed={4} /><Ng who="se" x={210} y={1500} size={420} p="sit" e="neutral" seed={6} /><CanhRoi n={10} /><DaiToi y={300} h={700} k={0.7} /></g>}
    {has("chieu") && <CanhRoi n={8} />}
    {!toi && <Bui n={10} c="#FFF6E8" o={0.3} />}
    <Oi k={toi ? 0.45 : 0.2} />
    {noi > 2 && null}
  </g>;
};

/* ---------- SÂN SAU KHUYA ---------- */
/** gian sau đền: nhà gạch nhỏ, cửa mở sáng vàng; bong = bóng hai người trong cửa */
const GianNgoai: React.FC<{ x: number; y: number; s?: number; bong?: boolean }> = ({ x, y, s = 1, bong }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><TuongGach x={-300} y={-380} w={600} h={380} g="dem" /><P d="M-340 -370 H340 L300 -470 H-300Z" f="#2A1624" w={6} /><R x={-110} y={-300} w={200} h={300} f="#FFD98A" k={6} /><Quang x={-10} y={-150} r={360} k={0.8} c="#FFC860" />{bong && <g fill="#3A2418" opacity={0.85}><path d={`M-80 0 V-170 Q-80 -210 -50 -220 Q-30 -260 -50 -280 Q-20 -300 0 -270 Q10 -240 -10 -220 Q20 -210 20 -170 V0Z`} /><path d={`M30 0 V-160 Q30 -190 50 -200 Q40 -240 60 -256 Q90 -260 92 -230 Q94 -204 76 -196 Q90 -186 90 -160 V0Z`} transform={`rotate(${Math.sin(f / 20) * 2} 60 -100)`} /></g>}<R x={150} y={-280} w={100} h={100} f="#FFD98A" k={5} /><path d="M200 -280 V-180 M150 -230 H250" stroke={LN} strokeWidth={5} /></g>; };
/** cột hiên gỗ tiền cảnh */
const CotHien: React.FC<{ x: number; s?: number }> = ({ x, s = 1 }) => <g><R x={x - 60 * s} y={-400} w={120 * s} h={2800} f="#2A1820" k={8} /><path d={`M${x - 30 * s} -400 V2400`} stroke="#4A2E36" strokeWidth={10 * s} /><R x={x - 80 * s} y={1700} w={160 * s} h={60} f="#3A2A30" k={6} /></g>;
const CToi: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const chay = has("chay"), cot = has("cot"), bit = has("bitMieng"), yen = has("yen");
  return <g>
    <Troi g="dem" y={900} mx={260} my={220} /><XomXa g="dem" y={900} />
    <g transform={bit ? "translate(540 1100) scale(1.4) translate(-540 -1100)" : undefined}>
      <DenLang x={260} y={1000} s={0.55} g="dem" mo={false} />
      <rect x={-400} y={1000} width={1880} height={1400} fill="#2A1C2C" /><g stroke="#1E1420" strokeWidth={5}>{[30, 80, 150, 250, 380, 560, 800].map((k) => <path key={k} d={`M-400 ${1000 + k} H1480`} />)}</g>
      <GianNgoai x={800} y={1180} s={0.9} bong={cot || bit} />
      {/* xe giải phủ bạt? không: xe giải thắt nơ đỗ giữa sân, tối */}
      {!yen && <XeMay x={420} y={1360} s={0.55} toi />}
      <DayDen a={[-60, 520]} b={[1140, 480]} v={60} n={14} tat />
    </g>
    {chay && <g><Roi who="se" x={len(f, 0, 150, 1000, 200)} y={1790 + Math.abs(Math.sin(f / 4)) * -20} s={1.7} e="happy" mat="cuoi" ng={-6} t={[len(f, 0, 150, 1000, 200) - 130, 1420 + Math.sin(f / 4) * 50]} p={[len(f, 0, 150, 1000, 200) + 120, 1420 - Math.sin(f / 4) * 50]} gt={1} gp={-1} lat /><Quang x={len(f, 0, 150, 1000, 200)} y={1300} r={240} k={0.4} c="#FFE0A0" /></g>}
    {cot && <g><Roi who="se" x={250} y={1800} s={1.3} e="surprised" mat="to" nhin={6} t={[250, 1500]} p={[230, 1440]} gt={1} gp={1} /><CotHien x={170} s={1.2} /><g transform="translate(150 1780) rotate(-10)"><P d="M-30 0 Q-30 -16 0 -18 Q30 -16 30 0Z M40 6 Q40 -10 70 -12 Q100 -10 100 6Z" f="#C88A5A" w={3} /></g></g>}
    {bit && <g><Roi who="se" x={560} y={2100} s={2.4} e="surprised" mat="to" nhin={5} t={[520, 1470]} p={[600, 1470]} gt={1} gp={-1} /><CotHien x={160} s={2} /></g>}
    {yen && <g><g transform="translate(560 1640)"><XeMay x={0} y={0} s={1.3} lat={len(f, 0, 24, 0, 58)} tho toi /></g><Roi who="se" x={250} y={1720} s={1.45} e="neutral" mat="to" nhin={6} t={[250, 1460]} p={[440, 1300]} gt={1} gp={1} /><g transform="translate(250 1460)"><R x={-16} y={-30} w={32} h={58} f="#2A2A32" k={4} r={6} /></g><DenPin x={260} y={1440} r={-34} dai={520} k={0.6} /><Quang x={430} y={1340} r={160} k={0.4} c="#FFF6DC" /></g>}
    <Oi k={0.55} />
  </g>;
};

/* ---------- ĐƯỜNG DỐC LÀNG ---------- */
const XeDay: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle cx={-80} cy={-30} r={30} fill="#2A2628" stroke={LN} strokeWidth={5} /><circle cx={80} cy={-30} r={30} fill="#2A2628" stroke={LN} strokeWidth={5} /><P d="M-130 -60 H130 V-150 H-130Z" f="#4A8A9A" w={6} /><P d="M-120 -150 H120 V-170 H-120Z" f="#3A6A7A" w={5} /><ThungXoi x={-40} y={-170} s={0.8} /><ThungXoi x={60} y={-170} s={0.7} /><path d="M-130 -110 L-230 -150" stroke={LN} strokeWidth={9} strokeLinecap="round" /></g>;
const CDuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "som"), toi = toiOf(g), day = has("day");
  return <g>
    <Troi g={g} y={1100} mx={800} my={360} />
    <XomXa g={g} y={1000} />
    {/* lũy tre trái */}{vach(9).map((_, i) => <path key={i} d={`M${-60 + i * 30} 1500 Q${-40 + i * 34 + Math.sin(f / 30 + i) * 6} 900 ${60 + i * 40} ${520 + r01(i, 3) * 120}`} stroke={toi ? "#1A2A22" : "#4E7A4A"} strokeWidth={10} fill="none" />)}
    {vach(30).map((_, i) => <ellipse key={i} cx={-40 + r01(i, 91) * 380} cy={560 + r01(i, 92) * 600} rx={30} ry={10} transform={`rotate(${-30 + r01(i, 93) * 60} ${-40 + r01(i, 91) * 380} ${560 + r01(i, 92) * 600})`} fill={toi ? "#22362C" : "#6E9A5A"} />)}
    {/* nhà xa phải, cột điện */}<g transform="translate(860 1080)"><TuongGach x={-140} y={-160} w={280} h={160} g={g} /><P d="M-170 -160 L0 -260 L170 -160Z" f={toi ? "#2A1624" : "#8A4A34"} w={6} /><R x={-30} y={-110} w={60} h={110} f={toi ? "#FFD98A" : "#4A3A3A"} k={5} /></g>
    <path d="M700 1500 V500 M640 560 H760" stroke={LN} strokeWidth={10} /><path d="M640 560 Q300 640 -100 600 M760 560 Q1000 620 1300 580" stroke={LN} strokeWidth={3} fill="none" />{toi && <g><circle cx={700} cy={600} r={14} fill="#FFE8A0" /><Quang x={700} y={620} r={360} k={0.6} c="#FFD27A" /></g>}
    {/* dốc */}<P d="M-400 2400 L-400 1700 Q300 1460 1480 1180 V2400Z" f={toi ? "#2A2230" : g === "som" ? "#B09A86" : "#B8986E"} w={7} /><path d="M-400 1800 Q300 1560 1480 1260 M-400 1960 Q300 1700 1480 1380" stroke={toi ? "#22182A" : "#9A7C5E"} strokeWidth={4} fill="none" />
    {vach(16).map((_, i) => <circle key={i} cx={r01(i, 95) * 1080} cy={1500 + r01(i, 96) * 600} r={4 + r01(i, 97) * 6} fill={toi ? "#3A2E3E" : "#8A7058"} />)}
    {day && <g><XeDay x={620} y={1530} s={1.1} r={-14} /><Roi who="manKhan" x={300} y={1740} s={1.4} e="determined" mat="mo" nhin={6} ng={-12} t={[370, 1430]} p={[400, 1420]} gt={-1} gp={-1} /><Khoi x={600} y={1300} h={200} o={0.2} /></g>}
    {has("dem") && <XeDay x={560} y={1640} s={1.15} r={-12} />}
    {has("chieu") && <g>{[[300, 1380, 0], [520, 1320, 1], [740, 1260, 2]].map(([x, y, i]) => <DenLong key={i} x={x} y={y} s={0.6} i={i} day={120} />)}<CanhRoi n={8} /></g>}
    {g === "som" && <rect x={-400} y={900} width={1880} height={700} fill="#FFFFFF" opacity={0.18} />}
    <Oi k={toi ? 0.5 : 0.22} />
  </g>;
};

export const NGOAI_BG: Record<string, BgTap> = {
  bocThamCong: { label: "Cổng đền làng (cổng gạch trần mái nhỏ, hai trụ, cây đa, cây đào nở), đường gạch vào cổng; người đứng y≈1600–1800", outdoor: true,
    variants: { ngay: "ngày (mặc định)", som: "sáng sớm", chieu: "chiều tà (đèn lồng)", dem: "đêm", xa: "bà Mến và tôi đi vào (quay lưng)", xoi: "chị Mận bán xôi, Sẻ gói, bà Mến và tôi mua", xoiGan: "gần: chị Mận ngồi bên thúng xôi (chừa chỗ Sẻ ở giữa)", ban: "bàn bán phiếu, bảng đỏ BỐC THĂM LỘC CÔ, thầy Khảm, khách", nop: "cậu Tú dắt xe ra nộp, cán bộ xã chờ", tra: "sáng sớm: chị Mận đưa tiền, sổ nợ cho thầy áo cũ", ga: "gà gáy: trẻ con chơi bịt mắt bắt dê, Sẻ ngồi bậc cổng (dải tối chữ)", khoa: "đền đóng cửa" }, render: (v) => <CCong variant={v} /> },
  bocThamToi: { label: "Sân sau đền lúc khuya: sân gạch tối, gian sau cửa sáng vàng, xe giải giữa sân, cột hiên tiền cảnh", outdoor: true,
    variants: { chay: "Sẻ chạy qua sân, mặt rạng rỡ", cot: "Sẻ nép sau cột nghe trộm, bóng hai người trong cửa", bitMieng: "gần: Sẻ bịt miệng sau cột", yen: "Sẻ lật yên xe soi đèn điện thoại" }, render: (v) => <CToi variant={v} /> },
  bocThamDuong: { label: "Đường dốc làng: lũy tre, cột điện, nhà xa", outdoor: true,
    variants: { som: "sáng sớm sương (mặc định)", dem: "đêm, đèn đường", chieu: "chiều tà, đèn lồng giăng", day: "chị Mận đẩy xe xôi lên dốc" }, render: (v) => <CDuong variant={v} /> },
};
