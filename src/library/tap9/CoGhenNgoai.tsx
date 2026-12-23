import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, BuiChe, Chu, DaiToi, DenSap, DoiHoang, DoiXa, gioOf, Khoi, Lau, len, LN, NhaOng, Oi, P, Quang, R, r01, Suong, Troi, useHas, XeKhach, XeMay, type Gio } from "./CoGhenChung";
import { AnhBuoi, Ng, Rn, useNoi } from "./CoGhenNguoi";

const vach = (n: number) => Array.from({ length: n });
/** đường nhựa, vỉa hè */
const Duong: React.FC<{ y: number; g: Gio }> = ({ y, g }) => { const toi = g === "dem" || g === "som"; return <g><R x={-300} y={y} w={1680} h={90} f={toi ? "#3A3A44" : "#B8B0A4"} k={6} />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 180} ${y} v90`} stroke={toi ? "#2A2A34" : "#9A9288"} strokeWidth={3} />)}<P d={`M-300 ${y + 90} H1380 V2300 H-300Z`} f={toi ? "#22242C" : "#5E5E66"} w={6} />{vach(5).map((_, i) => <R key={i} x={-200 + i * 320} y={y + 520} w={160} h={22} f={toi ? "#6A6A70" : "#E8E8E0"} k={0} />)}</g>; };
/** cột điện bê tông, dây chằng chịt */
const CotDien: React.FC<{ x: number; y: number; toi?: boolean }> = ({ x, y, toi }) => <g><R x={x - 16} y={y - 900} w={32} h={900} f={toi ? "#4A4A52" : "#A8A8A0"} k={6} /><R x={x - 70} y={y - 860} w={140} h={14} f={toi ? "#3A3A40" : "#8A8A84"} k={4} /><path d={`M${x - 600} ${y - 850} Q${x} ${y - 780} ${x + 600} ${y - 860} M${x - 600} ${y - 810} Q${x} ${y - 730} ${x + 600} ${y - 820}`} stroke={LN} strokeWidth={3} fill="none" /></g>;

/* ---------- PHỐ THỊ TRẤN (coGhenPho) ---------- */
const CPho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "ngay"), toi = g === "dem" || g === "som";
  return <g><Troi g={g} y={700} mx={880} my={200} /><DoiXa g={g} y={640} />{/* đồi chè xa sau phố */}{vach(8).map((_, i) => <BuiChe key={i} x={-100 + i * 170} y={760 + (i % 2) * 20} s={0.3} g={g} k={i} />)}
    <NhaOng x={540} y={1320} s={0.92} g={g} dong={has("dong")} den={has("dem") || has("som")} /><CotDien x={980} y={1340} toi={toi} /><Duong y={1320} g={g} />
    {has("som") && <g><Suong y={1100} n={6} o={0.45} c="#B8B0C8" /><g transform={`translate(${len(f, 0, 200, 200, 900)} 0)`}><XeMay x={0} y={1640} s={1.1} den /><Ng who="khac" x={-10} y={1560} size={420} p="sit" seed={2} them={{ shirt: "#3A4A5A" }} /></g><Ng who="tham" x={150} y={1880} size={760} p="idle" back seed={5} them={{ shirt: "#5A3A3A" }} /></g>}
    {has("xe") && <g><XeMay x={300} y={1560} s={0.8} /><XeMay x={760} y={1580} s={0.8} flip /></g>}
    {has("doan") && <g><Quang x={540} y={1200} r={360} k={0.6} c="#FF3A4A" />{/* giá Cô ôm khung ảnh đi ra, đoàn người cầm đèn pin theo */}
      <g transform={`translate(${len(f, 0, 240, 0, 120)} 0)`}><Ng who="khacGiaKhung" x={560} y={1640} size={640} p="idle" seed={1} /><Quang x={560} y={1200} r={160} k={0.4} c="#C8FFD0" /></g>
      {[[250, 1620, "k1"], [120, 1700, "k5"], [360, 1760, "k3"], [20, 1820, "k6"], [880, 1680, "baMen"], [990, 1760, "k8"]].map(([x, y, w], i) => <g key={i} transform={`translate(${len(f, 0, 240, 0, 90)} 0)`}><Ng who={w as string} x={x as number} y={y as number} size={(y as number) / 3} p="hold" seed={i * 3} flip={(x as number) > 700} them={{ prop: "tap:coGhenDen" }} /></g>)}</g>}
    {has("dong") && <g><Ng who="khac" x={420} y={1500} size={520} p="sit" seed={3} e="sad" them={{ prop: "tap:coGhenPB" }} />{vach(7).map((_, i) => <g key={i} transform={`translate(${560 + i * 46} ${1440 - (i % 2) * 6}) rotate(${-6 + i * 3})`}><R x={-20} y={-14} w={40} h={28} f="#F6F0E0" k={3} /><path d="M-14 -4 h26" stroke="#3A3A4A" strokeWidth={2} /></g>)}</g>}
    {toi && <Bui n={8} c="#FFE0C8" o={0.3} />}<Oi k={toi ? 0.45 : 0.2} /></g>;
};

/* ---------- CHÂN ĐỒI: điểm dừng xe khách (coGhenXe) ---------- */
const CXe: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), g = gioOf(has, "chieu"); return <g><Troi g={g} y={820} mx={260} my={300} /><DoiXa g={g} y={760} />
  <path d="M-300 1000 Q300 880 700 960 Q1000 1010 1400 930 V1300 H-300Z" fill="#6E8A58" stroke={LN} strokeWidth={6} />{vach(10).map((_, i) => <BuiChe key={i} x={-120 + i * 140} y={1030 + (i % 3) * 40} s={0.4} g={g} k={i} />)}
  {/* quán nước lá ven đường */}<g transform="translate(140 1300)"><P d="M-200 -260 L0 -330 L200 -260Z" f="#B8964A" w={6} /><R x={-180} y={-260} w={360} h={260} f="#5A4A3A" k={6} /><R x={-160} y={-120} w={320} h={60} f="#8A6A4A" k={5} />{[-100, 0, 100].map((a, i) => <R key={a} x={a - 20} y={-180} w={40} h={60} f={["#E8A24A", "#5AB0D8", "#E86A6A"][i]} k={4} />)}<R x={-120} y={-312} w={240} h={40} f="#E8DCC0" k={4} /><Chu x={0} y={-284} s={24} c="#8A2A1A" a="middle" b={800} w={210}>NƯỚC CHÈ · BÁNH</Chu></g>
  <Duong y={1320} g={g} /><g transform="translate(690 1460)"><XeKhach x={0} y={0} s={1.1} c="#F2EEE0" /><R x={-200} y={-186} w={250} h={30} f="#2A6AC8" k={4} /><Chu x={-75} y={-163} s={22} c="#FFF" a="middle" b={800} w={230}>THANH SƠN – YÊN LẬP</Chu></g>
  {/* biển điểm dừng */}<g transform="translate(980 1560)"><path d="M0 0 V-320" stroke={LN} strokeWidth={10} /><path d="M0 0 V-320" stroke="#C8CCD4" strokeWidth={5} /><R x={-60} y={-400} w={120} h={90} f="#2A6AC8" k={5} r={8} /><Chu x={0} y={-362} s={26} c="#FFF" a="middle" b={800}>ĐIỂM</Chu><Chu x={0} y={-330} s={26} c="#FFF" a="middle" b={800}>DỪNG</Chu></g><Oi k={0.2} /></g>; };

/* ---------- ĐỀN MẪU DƯỚI XUÔI, xưởng may đi lễ đầu xuân (coGhenDenMau): cổng tam quan, ba xe khách ---------- */
const CDenMau: React.FC = () => { const f = useCurrentFrame(); return <g><Troi g="ngay" y={760} /><DoiXa g="ngay" y={720} />
  {/* cổng tam quan: tường vàng, mái đỏ hai tầng */}<g transform="translate(540 1220)"><R x={-420} y={-440} w={840} h={440} f="#E8C870" k={7} /><P d="M-470 -430 Q-430 -450 -400 -500 H400 Q430 -450 470 -430Z" f="#B83A2A" w={7} /><P d="M-280 -500 Q-250 -520 -230 -580 H230 Q250 -520 280 -500Z" f="#B83A2A" w={7} />{[-280, 0, 280].map((a, i) => <P key={a} d={`M${a - (i === 1 ? 110 : 70)} 0 V${i === 1 ? -280 : -200} Q${a} ${i === 1 ? -360 : -260} ${a + (i === 1 ? 110 : 70)} ${i === 1 ? -280 : -200} V0Z`} f="#3A2A22" w={6} />)}<R x={-130} y={-440} w={260} h={60} f="#C8281E" k={5} /><Chu x={0} y={-400} s={30} c="#FFE27A" a="middle" b={800} w={230}>ĐỀN MẪU</Chu>
    {[[-380, -540], [380, -540]].map(([a, b], i) => <g key={i}><path d={`M${a} ${b} V-430`} stroke={LN} strokeWidth={6} /><P d={`M${a} ${b} h60 l-10 26 l10 26 h-60Z`} f={["#E82A2A", "#F2C84A"][i]} w={4} t={`rotate(${Math.sin(f / 10 + i) * 4} ${a} ${b})`} /></g>)}</g>
  <P d="M-300 1220 H1380 V2300 H-300Z" f="#C8B49A" w={7} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1260 + i * 120} H1380`} stroke="#A89478" strokeWidth={4} />)}
  {/* ba xe khách đỗ, băng rôn xưởng */}<XeKhach x={-60} y={1290} s={0.8} c="#F2EEE0" /><XeKhach x={1130} y={1290} s={0.8} c="#E8F0F4" /><XeKhach x={900} y={1250} s={0.6} c="#F4E8D8" />
  <g transform="translate(540 1340)"><R x={-260} y={-40} w={520} h={60} f="#C8281E" k={5} r={6} /><Chu x={0} y={-2} s={28} c="#FFE27A" a="middle" b={800} w={480}>XƯỞNG MAY ĐI LỄ ĐẦU XUÂN</Chu></g>
  {/* công nhân đồng phục */}{[[120, 1600, 440], [300, 1560, 400], [800, 1560, 400], [960, 1620, 460], [60, 1760, 560]].map(([x, y, s], i) => <Ng key={i} who={["k5", "k2", "k1", "k5", "k2"][i]} x={x} y={y} size={s} p={i % 2 ? "wave" : "idle"} e="happy" seed={i * 5} flip={x > 540} them={{ shirt: "#9CC8E8", pants: "#3A4A6A", tap: "coGhenDP" }} />)}<Oi k={0.15} /></g>; };

/* ---------- ĐỒI BÊN KIA SUỐI (coGhenDoi) ---------- */
/** suối cạn: đá cuội, nước nông */
const Suoi: React.FC<{ y: number; g: Gio }> = ({ y, g }) => { const f = useCurrentFrame(), toi = g === "dem"; return <g><path d={`M-300 ${y} Q300 ${y - 40} 700 ${y + 10} Q1000 ${y + 40} 1400 ${y - 10} V${y + 260} Q800 ${y + 300} 300 ${y + 240} Q0 ${y + 220} -300 ${y + 260}Z`} fill={toi ? "#1E2A3A" : "#7A9AA8"} stroke={LN} strokeWidth={6} />{vach(4).map((_, i) => <path key={i} d={`M${-200 + ((i * 400 + f * 2) % 1600)} ${y + 80 + i * 40} q40 -10 80 0`} stroke={toi ? "#5A7AA0" : "#E8F4F8"} strokeWidth={4} fill="none" opacity={0.7} />)}{vach(9).map((_, i) => <ellipse key={i} cx={-100 + i * 150 + r01(i, 61) * 60} cy={y + 60 + r01(i, 62) * 170} rx={50 + r01(i, 63) * 30} ry={22} fill={toi ? "#4A4E5A" : "#B8B4AA"} stroke={LN} strokeWidth={4} />)}</g>; };
const CDoi: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "som"), toi = g === "dem", noi = useNoi("Doi", variant);
  const denPin = (x: number, y: number, a: number) => <path d={`M${x} ${y} L${x + Math.cos(a) * 500 - 60} ${y + Math.sin(a) * 500} L${x + Math.cos(a) * 500 + 60} ${y + Math.sin(a) * 500}Z`} fill="#FFF6D0" opacity={0.18} />;
  /* toàn cảnh qua suối */
  if (has("suoi")) return <g><Troi g={g} y={900} mx={800} my={240} /><DoiXa g={g} y={800} /><DoiHoang g={g} y={980} mon vet={!toi} /><Suoi y={1380} g={g} /><path d="M-300 1640 Q300 1600 700 1630 Q1000 1650 1400 1620 V2300 H-300Z" fill={toi ? "#1A2420" : "#6A5A3A"} stroke={LN} strokeWidth={6} />{vach(8).map((_, i) => <Lau key={i} x={-80 + i * 170} y={1700 + (i % 3) * 30} s={0.8} k={i + 2} c={toi ? "#8A8EA0" : "#E8E0D0"} />)}
    {!toi ? <g>{[["baMen", 480, 1640, 520], ["tham", 600, 1700, 560], ["toi", 720, 1780, 600]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={(x as number) + len(f, 0, 240, 0, -40)} y={(y as number) - len(f, 0, 240, 0, 60)} size={s as number} back seed={i * 4} p="idle" them={w === "baMen" ? { hairColor: "#8A847E" } : undefined} />)}<Suong y={1100} n={6} o={0.55} c="#C8C0D8" /></g>
      : <g>{/* đêm: dải đèn pin theo giá Cô lên đồi */}{vach(9).map((_, i) => { const t = (i / 9 + f / 900) % 1, x = 160 + t * 520 + Math.sin(i * 2.3) * 110, y = 1950 - t * 950; return <g key={i}>{denPin(x, y - 40, -1.3 + Math.sin(i) * 0.3)}<Ng who={["k1", "k3", "k5", "k6", "baMen", "k8", "toi", "k2", "k4"][i]} x={x} y={y} size={300 + (1 - t) * 300} back seed={i * 3} p="hold" them={{ prop: "tap:coGhenDen", ...(i === 4 ? { hairColor: "#8A847E" } : {}) }} /></g>; })}<Ng who="khacGiaKhung" x={700} y={1020} size={260} back seed={1} /><Quang x={700} y={900} r={120} k={0.5} c="#C8FFD0" /></g>}
    <Oi k={toi ? 0.55 : 0.3} /></g>;
  /* TRONG ĐỀN nhìn ra: ban đá nứt ở tiền cảnh, thầy quỳ sau ban quay mặt về phía ta, cửa vòm sau lưng thấy đồi; mái phải sập thấy trời */
  if (has("trong")) { const xx = has("men") ? 460 : 540; return <g><Troi g={g} y={1100} mx={900} my={300} /><DoiXa g={g} y={1000} /><DoiHoang g={g} y={1150} />
    {toi && <g>{[[300, 1250, -1.9], [760, 1240, -1.3], [540, 1300, -1.6]].map(([x, y, a], i) => <g key={i}>{denPin(x, y, a + 3.14)}</g>)}</g>}
    {/* tường gạch hai bên, vòm cửa, mái trái còn, mái phải trơ rui */}<P d="M-300 -300 H330 V1500 H-300Z M750 -300 H1380 V1500 H750Z" f={toi ? "#3A2026" : g === "som" ? "#6A3A3A" : "#8A4636"} w={8} />{vach(30).map((_, i) => <path key={i} d={`M${i < 15 ? -300 : 750} ${-200 + (i % 15) * 110} H${i < 15 ? 330 : 1380}`} stroke={toi ? "#2A1418" : "#6A2E24"} strokeWidth={4} />)}
    <P d="M330 1500 V500 Q540 300 750 500 V1500" f="none" w={10} /><P d="M-300 -300 L540 -300 L330 320 L-300 520Z" f={toi ? "#1E1E24" : "#5A5650"} w={8} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${560 + i * 90} -300 L${640 + i * 120} 320`} stroke="#4A3226" strokeWidth={16} strokeLinecap="round" />)}<path d="M500 -200 L1380 160" stroke="#4A3226" strokeWidth={18} strokeLinecap="round" />
    <path d="M-300 480 Q-120 520 0 470 Q120 540 330 500" stroke={toi ? "#1E2A22" : "#4E6A3A"} strokeWidth={30} fill="none" opacity={0.6} />{/* chè lút cửa */}{[220, 870].map((x, i) => <BuiChe key={i} x={x} y={1520} s={0.9} g={g} k={i + 5} />)}
    {/* người quỳ sau ban (vẽ trước ban): s=2, vai ở y≈1380, đầu y≈1250 */}
    {has("quy") && <g><Rn ai="khac" x={xx} y={1700} s={2} quy e="sad" t={[380, 1545]} p={[640, 1300]} gt={-1} gp={1} cui={10} /><g transform="translate(646 1270)"><R x={-30} y={-50} w={60} h={100} f="#4A4E58" k={4} r={8} /><R x={-23} y={-41} w={46} h={50} f="#BFE0A8" k={0} r={2} /><Quang x={0} y={-16} r={70} k={0.5} c="#CFFFB8" /></g></g>}
    {has("quyRap") && <g><Rn ai="khac" x={xx} y={1700} s={2} quy e="cry" mat="nham" t={[512, 1306 + Math.sin(f / 2.4) * 3]} p={[568, 1306 + Math.sin(f / 2.4) * 3]} gt={-1} gp={1} cui={40} dau={Math.sin(f / 2.2) * 2} /><R x={520} y={1262} w={40} h={64} f="#4A4E58" k={3} r={6} /></g>}
    {has("khep") && <g><Quang x={xx} y={1260} r={320} k={0.5} c="#C8FFD0" /><Rn ai="khacGia" x={xx} y={1700} s={2} quy e="sad" mat="nham" t={[528, 1430]} p={[552, 1430]} gt={-1} gp={1} dau={-4} /></g>}
    {has("tinh") && <Rn ai="khacGia" x={xx} y={1700} s={2} quy e="surprised" mat="to" t={[400, 1545]} p={[680, 1545]} gt={-1} gp={1} />}
    {has("men") && <g><Rn ai="khacGia" x={xx} y={1700} s={1.95} quy e="cry" mat="khoc" t={[380, 1545]} p={[520, 1530]} gt={-1} gp={1} cui={12} /><Rn ai="baMen" x={790} y={1760} s={2} e="sad" o={noi} ng={-10} t={[560, 1390]} p={[760, 1545]} gt={1} gp={-1} dau={-10} nhin={-4} flip /></g>}
    {/* BAN ĐÁ nứt ở tiền cảnh */}<P d="M140 1560 H940 L960 1640 H120Z" f={toi ? "#5A5A62" : "#9A968E"} w={8} /><P d="M150 1640 H930 V2300 H150Z" f={toi ? "#4A4A52" : "#86827A"} w={8} /><path d="M480 1560 l20 60 l-18 80 l30 120 l-10 140" stroke={LN} strokeWidth={6} fill="none" /><path d="M150 1720 Q300 1700 400 1760" stroke={toi ? "#2A3A2A" : "#5A7A4A"} strokeWidth={18} fill="none" opacity={0.6} />
    {has("quy") && <g><g transform="translate(370 1556) rotate(-4)"><R x={-70} y={-40} w={140} h={46} f="#C8281E" k={5} r={4} /><path d="M-70 -40 L0 -6 L70 -40" stroke="#8A1810" strokeWidth={4} fill="none" /></g><P d="M700 1556 H780 L772 1520 H708Z" f="#8A8478" w={5} /><path d="M730 1520 V1470 M748 1520 V1474" stroke="#C83A2A" strokeWidth={4} /><Khoi x={740} y={1470} h={300} o={0.3} /></g>}
    {(has("tinh") || has("men") || has("khep")) && <g transform="translate(560 1500)"><AnhBuoi w={110} h={140} /><Quang x={0} y={0} r={140} k={0.35} c="#FFF2C8" /></g>}
    {toi && <Bui n={8} c="#E0E8FF" o={0.3} />}{!toi && <Suong y={1150} n={4} o={0.35} c="#C8C0D8" />}<Oi k={toi ? 0.55 : 0.35} /></g>; }
  /* đền sập toàn cảnh / gần */
  const gan = has("gan"), lop = has("lop");
  return <g><Troi g={g} y={900} mx={260} my={has("sang") ? 760 : 240} /><DoiXa g={g} y={820} />
    <g transform={gan ? "translate(540 1300) scale(1.55) translate(-540 -1300)" : undefined}>
      <path d="M-300 1300 Q300 1250 700 1290 Q1100 1310 1400 1270 V2300 H-300Z" fill={g === "dem" ? "#141E22" : lop ? "#5E8A4E" : "#3E5A44"} stroke={LN} strokeWidth={6} />
      <DenSap x={540} y={1340} s={0.9} g={g} lop={lop ? 1 : 0} ban={has("ban")} />
      {lop && <g>{/* thầy trên mái lợp ngói */}<Ng who="khac" x={660} y={846} size={300} p="hold" seed={2} them={{ shirt: "#5A6A7A" }} /><path d="M540 1340 L700 840" stroke="#8A6A3A" strokeWidth={10} /><path d="M560 1340 L720 840" stroke="#8A6A3A" strokeWidth={10} />{vach(6).map((_, i) => <path key={i} d={`M${546 + i * 26} ${1320 - i * 80} h22`} stroke="#8A6A3A" strokeWidth={8} />)}</g>}
    </g>
    {has("bui") && <g>{/* sau bụi chè: Thắm bịt miệng, bà Mến nhắm mắt */}<BuiChe x={140} y={2200} s={1.7} g={g} k={1} /><BuiChe x={980} y={2240} s={1.8} g={g} k={2} /><Rn ai="tham" x={380} y={2120} s={1.9} e="cry" mat="to" t={[420, 1890]} p={[460, 1896]} gt={-1} gp={1} nhin={3} /><Rn ai="baMen" x={760} y={2130} s={1.9} e="sad" mat="nham" t={[690, 1980]} p={[810, 1980]} flip /><BuiChe x={560} y={2360} s={1.5} g={g} k={3} /></g>}
    {!toi && <Suong y={has("bui") ? 1300 : 1240} n={5} o={has("sang") || lop ? 0.15 : 0.45} c="#C8C0D8" />}{toi && <Bui n={8} c="#E0E8FF" o={0.3} />}<Oi k={toi ? 0.55 : 0.28} /></g>;
};

/* ---------- BẾN XE sáng sớm (coGhenBen) và đền nhỏ gần khu trọ (biến thể den, cảnh gà gáy) ---------- */
const CBen: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame();
  if (has("den")) return <g><Troi g="sang" y={900} mx={820} my={420} /><DoiXa g="sang" y={860} />{/* khu trọ, đền nhỏ mái cong, cây đa */}
    <g transform="translate(900 1280)"><R x={-160} y={-360} w={320} h={360} f="#E8D8C0" k={6} />{[0, 1].map((r) => [0, 1, 2].map((c) => <R key={`${r}${c}`} x={-140 + c * 100} y={-330 + r * 150} w={70} h={90} f="#9AB8C8" k={4} />))}</g>
    <g transform="translate(400 1300)"><R x={-200} y={-260} w={400} h={260} f="#E8C878" k={6} /><P d="M-250 -250 Q-210 -270 -190 -320 H190 Q210 -270 250 -250Z" f="#B8402A" w={6} /><P d="M-70 0 V-170 Q0 -230 70 -170 V0Z" f="#3A2A22" w={5} /><Quang x={0} y={-90} r={150} k={0.6} c="#FFE0A0" /><Khoi x={0} y={-80} h={200} o={0.3} /></g>
    <path d="M-300 1300 H1380 V2300 H-300Z" fill="#C8B49A" stroke={LN} strokeWidth={6} /><DaiToi y={440} h={640} k={0.85} /><Ng who="tham" x={330} y={1880} size={760} e="happy" p="idle" back seed={2} /><Ng who="bonKhoe" x={520} y={1890} size={460} e="happy" p="idle" back seed={3} />
    <Quang x={820} y={420} r={500} k={0.6} c="#FFD8A0" /><Bui n={12} c="#FFF2C8" o={0.4} /><Oi k={0.2} /></g>;
  return <g><Troi g="sang" y={800} mx={200} my={520} /><DoiXa g="sang" y={760} /><R x={-300} y={900} w={1680} h={60} f="#8A8E98" k={6} />{/* mái che bến */}<P d="M-300 700 H1380 V760 H-300Z" f="#3A6A8A" w={6} />{[100, 540, 980].map((a) => <R key={a} x={a - 12} y={760} w={24} h={560} f="#8A8E98" k={5} />)}
    <P d="M-300 1300 H1380 V2300 H-300Z" f="#A8A49A" w={6} />{vach(6).map((_, i) => <path key={i} d={`M-300 ${1340 + i * 140} H1380`} stroke="#8A867C" strokeWidth={4} />)}
    <g transform="translate(560 1560)"><XeKhach x={0} y={0} s={1.5} c="#F2EEE0" /><R x={-300} y={-290} w={330} h={40} f="#2A6AC8" k={4} /><Chu x={-135} y={-260} s={28} c="#FFF" a="middle" b={800} w={300}>YÊN LẬP – BẮC NINH</Chu></g>
    {/* Thắm dắt Bon lên xe, túi đồ */}<Ng who="tham" x={260} y={1880} size={760} e="happy" p="hold" seed={2} them={{ prop: "tui" }} /><Ng who="bonKhoe" x={430} y={1900} size={480} e="happy" p="wave" seed={4} /><g transform="translate(120 1880)"><P d="M-80 0 V-140 H80 V0Z" f="#C89A5A" w={6} /><path d="M-80 -70 H80" stroke="#E8D8A8" strokeWidth={12} opacity={0.6} /></g>
    <Bui n={10} c="#FFF2C8" o={0.35} />{f < 0 && null}<Oi k={0.18} /></g>; };

export const NGOAI_BG: Record<string, BgTap> = {
  coGhenPho: { label: "Phố thị trấn Yên Lập: nhà ống ba tầng của thầy Khắc (tầng hai là điện, cửa sổ hắt đỏ), tạp hóa, cột điện, đồi chè xa; người đứng y≈1800", outdoor: true,
    variants: { ngay: "ngày (mặc định)", som: "bốn giờ sáng, sương, thầy đi xe máy, Thắm chờ đầu dốc", dem: "đêm", xe: "xe máy đỗ", doan: "(đêm) giá Cô ôm khung ảnh đi ra, đoàn người cầm đèn pin theo", dong: "cửa đóng dán giấy trả lại tiền lễ tạ, thầy ngồi bậc đếm phong bì" }, render: (v) => <CPho variant={v} /> },
  coGhenXe: { label: "Chân đồi chè: điểm dừng xe khách Thanh Sơn – Yên Lập, quán nước lá; người đứng y≈1800", outdoor: true, variants: { chieu: "chiều (mặc định)", ngay: "ngày" }, render: (v) => <CXe variant={v} /> },
  coGhenDenMau: { label: "Đền Mẫu dưới xuôi: cổng tam quan vàng mái đỏ, ba xe khách, băng rôn xưởng may đi lễ đầu xuân, công nhân đồng phục; người đứng y≈1780", outdoor: true, render: () => <CDenMau /> },
  coGhenDoi: { label: "Đồi bên kia suối: chè bỏ hoang lút đầu người, đất đỏ, sương tím; đền cụ Bưởi gạch đỏ sập nửa mái, ban đá nứt", outdoor: true,
    variants: { som: "tờ mờ sáng (mặc định)", sang: "sáng", ngay: "ngày", dem: "đêm", suoi: "toàn cảnh qua suối (ngày: ba người lội theo vết bánh xe; đêm: dải đèn pin theo giá Cô)", gan: "đền gần", ban: "thấy ban đá nứt trong cửa", trong: "trong đền nhìn ra: ban đá nứt tiền cảnh, người quỳ sau ban", quy: "(trong) thầy quỳ, đặt phong bì, cầm điện thoại cũ", quyRap: "(trong) thầy cúi rạp áp điện thoại vào trán", bui: "tiền cảnh bụi chè: Thắm bịt miệng, bà Mến nhắm mắt", khep: "(trong, đêm) giá Cô quỳ khép tay trước ảnh cụ trên ban đá", tinh: "(trong, đêm) thầy áo giá tỉnh dậy quỳ trước ban mẹ, ảnh cụ trên ban", men: "(trong, đêm) bà Mến cúi xuống cạnh thầy", lop: "mái đã lợp lại, thầy trên mái", noi: "người vẽ sẵn nói" }, render: (v) => <CDoi variant={v} /> },
  coGhenBen: { label: "Bến xe sáng sớm: xe khách Yên Lập – Bắc Ninh, Thắm dắt Bon (vẽ sẵn); biến thể den: đền nhỏ gần khu trọ lúc bình minh, hai mẹ con trước đền", outdoor: true, variants: { den: "đền nhỏ gần khu trọ, bình minh" }, render: (v) => <CBen variant={v} /> },
};
