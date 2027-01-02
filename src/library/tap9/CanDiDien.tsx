import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { useHas } from "../SceneryVotVong";
import { BanOng, Chieu, Chu, gioOf, Lich, LN, NoiCom, Oi, P, PhuToi, Quang, QuatTran, R, r01, SanHoa, toiOf, TuiDo, vach, type Den, type Gio } from "./CanDiChung";
import { Ng } from "./CanDiNguoi";

/* ĐIỆN THẦY LÝ (canDiDien): gian điện nhỏ sau nhà, tường vôi hồng đất, cột xanh lá mạ, sàn gạch hoa đỏ, quạt trần, cửa sổ hướng Đông bên trái.
 *   rong    = nhìn thẳng vào ban Ông Mười giữa gian, chiếu trước ban; người ngồi chiếu y≈1650–1750
 *   nghieng = ban bên trái khung (cắt mép), cửa ra sân bên phải; người đứng y≈1720
 *   cua     = đứng ngoài sân nhìn qua khung cửa vào ban
 * Giờ: ngay (đèn tuýp + nắng), sang (nắng sớm xiên), dem (chỉ đèn dầu), khuya (tối hơn, đèn dầu nhỏ). */
const TUONG: Record<Gio, [string, string]> = { ngay: ["#D89A88", "#C08070"], trua: ["#D89A88", "#C08070"], chieu: ["#C88A7A", "#A86A5E"], dem: ["#4E2E40", "#3E2234"], khuya: ["#3A2234", "#2C1828"], som: ["#E0A890", "#C88A74"] };
const denOf = (g: Gio): Den => (toiOf(g) ? "dau" : "ngay");
/** ảnh khung treo: thầy Lý hầu giá áo vàng (ảnh chụp cũ, mờ) */
const AnhHau: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><R x={-90} y={-120} w={180} h={240} f="#8A5A2A" k={6} /><R x={-74} y={-104} w={148} h={208} f="#E8D8B8" k={3} /><P d="M-40 100 Q-50 10 -28 -10 H28 Q50 10 40 100Z" f="#F4BE2E" w={3} /><circle cx={0} cy={-36} r={24} fill="#DDAE86" stroke={LN} strokeWidth={3} /><P d="M-26 -50 Q0 -80 26 -50 Q0 -60 -26 -50Z" f="#F4BE2E" w={3} /><path d="M20 30 l40 -40" stroke="#C8281E" strokeWidth={6} /></g>;
/** cửa sổ song sắt hướng Đông, nắng xiên */
const CuaSo: React.FC<{ x: number; y: number; g: Gio }> = ({ x, y, g }) => { const f = useCurrentFrame(), toi = toiOf(g); return <g><R x={x} y={y} w={200} h={300} f={toi ? "#140E2A" : g === "som" ? "#FFE8B0" : "#E8F4FA"} k={7} />{vach(5).map((_, i) => <path key={i} d={`M${x + 34 + i * 34} ${y} V${y + 300}`} stroke={LN} strokeWidth={5} />)}<P d={`M${x - 20} ${y - 30} H${x + 220} L${x + 240} ${y} H${x - 40}Z`} f="#3E6A52" w={5} />
  {!toi && <path d={`M${x + 200} ${y} L${x + 820} ${y + 1100} L${x + 520} ${y + 1180} L${x + 200} ${y + 300}Z`} fill="#FFF2C0" opacity={(g === "som" ? 0.32 : 0.16) + 0.03 * Math.sin(f / 30)} />}</g>; };

const Nen: React.FC<{ g: Gio }> = ({ g }) => { const [t, t2] = TUONG[g]; return <g><R x={-300} y={-300} w={1680} h={2600} f={t} k={0} />{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 150} 200 V1300`} stroke={t2} strokeWidth={3} opacity={0.4} />)}<R x={-300} y={-300} w={1680} h={420} f={t2} k={0} /><path d="M-300 120 H1380" stroke={LN} strokeWidth={7} />{vach(8).map((_, i) => <path key={i} d={`M${-200 + i * 190} -300 V120`} stroke="#5A3A2A" strokeWidth={14} opacity={0.6} />)}</g>; };

const CDien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "ngay"), toi = toiOf(g), den = denOf(g);
  /* ---------- CỬA: ngoài sân nhìn vào ---------- */
  if (has("cua")) return <g><R x={-300} y={-300} w={1680} h={2600} f={toi ? "#3A2234" : "#D89A88"} k={0} />
    <g transform="translate(540 1200) scale(0.62) translate(-540 -1300)"><Nen g={g} /><BanOng x={540} y={1300} den={den} hoSo={has("hoSo")} /><SanHoa y={1300} c={toi ? "#5A3038" : "#C8705A"} v={toi ? "#3E2028" : "#9A4E3E"} /><Chieu q={[180, 900, 1330, 60, 1020, 1700]} />
      {has("ly") && <Ng who="lyNhaQuat" x={720} y={1640} size={620} p="hold" e="sad" flip seed={2} />}{has("trong") && null}</g>
    {/* tường ngoài tối, khung cửa gỗ */}<P d="M-300 -300 H1380 V2400 H-300Z M250 520 V1640 H830 V520Z" f={toi ? "#1E1430" : "#B87A6A"} w={0} /><R x={236} y={506} w={608} h={1148} f="none" k={14} /><R x={220} y={490} w={640} h={1180} f="none" s="#3E6A52" k={16} />
    <P d="M250 520 L120 380 V1780 L250 1640Z" f="#5A3A2A" w={8} /><P d="M830 520 L960 380 V1780 L830 1640Z" f="#5A3A2A" w={8} />
    <P d="M-300 1640 H1380 V2400 H-300Z" f={toi ? "#2A2240" : "#D8B47A"} w={8} />
    {has("hoa") && <Ng who="hoa" x={430} y={2150} size={1000} back seed={3} />}{toi && <PhuToi k={0.18} />}<Oi k={toi ? 0.55 : 0.25} c="#0A0612" /></g>;
  /* ---------- NGHIÊNG: ban bên trái, cửa bên phải ---------- */
  if (has("nghieng")) return <g><Nen g={g} />
    {/* cửa ra sân bên phải */}<R x={640} y={420} w={380} h={940} f={toi ? "#120C26" : "#F4F0E0"} k={9} />{!toi && <g><R x={640} y={1000} w={380} h={360} f="#D8B47A" k={0} /><circle cx={900} cy={760} r={130} fill="#5E9A4A" stroke={LN} strokeWidth={6} /><path d="M900 890 V1000" stroke="#6A4A2A" strokeWidth={14} /></g>}{toi && vach(8).map((_, i) => <circle key={i} cx={680 + r01(i, 2) * 300} cy={460 + r01(i, 3) * 300} r={2.5} fill="#F0E8FF" opacity={0.6} />)}
    <P d="M640 420 L560 340 V1440 L640 1360Z" f="#5A3A2A" w={7} /><R x={620} y={400} w={420} h={30} f="#3E6A52" k={6} />
    <R x={540} y={140} w={60} h={1220} f="#3E6A52" k={7} />
    <g transform="translate(-40 0)"><BanOng x={0} y={1380} s={1.08} den={den} hoSo={has("hoSo")} lat={has("lat")} quat={!has("khongQuat")} /></g>
    <Lich x={860} y={260} s={0.6} ngay={has("lich") ? "14" : "6"} thu={has("lich") ? "THỨ SÁU" : "THỨ HAI"} />
    <SanHoa y={1360} c={toi ? "#5A3038" : "#C8705A"} v={toi ? "#3E2028" : "#9A4E3E"} vx={300} /><Chieu q={[-200, 560, 1400, -300, 760, 1900]} />
    {has("nam2") && <g><NoiCom x={170} y={1560} s={0.8} /><TuiDo x={420} y={1600} s={0.7} /></g>}
    {has("chay") && <g transform={`translate(${830 + (f % 60) * 1.5} 1350)`}><Ng who="hoa" x={0} y={0} size={420} p="scared" e="surprised" seed={2} /></g>}
    {!toi && <QuatTran x={760} y={200} s={0.8} />}{toi && <g><PhuToi k={0.22} /><Quang x={170} y={980} r={560} k={0.55} c="#FFB050" /></g>}<Oi k={toi ? 0.55 : 0.25} c="#0A0612" /></g>;
  /* ---------- RỘNG: thẳng vào ban ---------- */
  return <g><Nen g={g} />
    <CuaSo x={-60} y={380} g={g} />
    <AnhHau x={170} y={360} s={0.8} /><Lich x={940} y={420} s={0.7} /><R x={880} y={640} w={160} h={90} f="#C8281E" k={5} /><Chu x={960} y={698} s={34} c="#F6D06A" a="middle" b={800}>CÔNG ĐỨC</Chu>
    {[150, 930].map((x) => <R key={x} x={x - 26} y={120} w={52} h={1240} f="#3E6A52" k={7} />)}
    <BanOng x={540} y={1360} s={0.8} den={den} hoSo={has("hoSo")} lat={has("lat")} do={has("do")} quat={!has("khongQuat") && !has("do")} />
    {has("do") && <g transform="translate(540 896)"><P d="M-90 0 Q-100 -150 -40 -180 Q0 -200 40 -180 Q100 -150 90 0Z" f="#F4BE2E" w={6} /><path d="M-60 -120 Q0 -100 60 -120 M-80 -60 Q0 -40 80 -60" stroke="#C8962A" strokeWidth={5} fill="none" /><path d="M-10 -184 q10 -30 30 -10" stroke="#C8281E" strokeWidth={8} fill="none" /></g>}
    <SanHoa y={1360} c={toi ? "#5A3038" : "#C8705A"} v={toi ? "#3E2028" : "#9A4E3E"} /><Chieu q={[160, 920, 1390, 20, 1060, 1860]} />
    {/* chậu cây, ghế nhựa, chum */}<g transform="translate(-10 1560)"><P d="M-60 0 Q-70 -80 -40 -110 H40 Q70 -80 60 0Z" f="#8A5A3A" w={6} />{vach(6).map((_, i) => <path key={i} d={`M0 -110 Q${(i - 2.5) * 40} -220 ${(i - 2.5) * 70} ${-260 + (i % 2) * 30}`} stroke="#3E8A4A" strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>
    {!has("do") && <g transform="translate(1030 1600)"><P d="M-70 0 L-60 -120 H60 L70 0 M-60 -120 L-70 -240 H70 L60 -120" f="#2E6AB8" w={6} /></g>}
    {has("nam") && <g><Ng who="lyNha" x={760} y={1590} size={640} p="hug" e="sad" r={-82} seed={2} them={{ ngu: true }} /><P d="M600 1540 Q760 1500 940 1550 Q940 1600 760 1610 Q640 1600 600 1540Z" f="#2A2C40" w={5} o={0.95} /><NoiCom x={190} y={1420} s={0.6} /><TuiDo x={1000} y={1720} s={0.6} /></g>}
    {has("ngoi") && <g><Ng who="lyNha" x={560} y={1820} size={700} p="sit" e="sad" seed={3} /><NoiCom x={860} y={1600} s={0.6} /><TuiDo x={210} y={1620} s={0.55} /></g>}
    {toi ? <g><PhuToi k={0.25} /><Quang x={420} y={1000} r={640} k={0.5} c="#FFB050" /></g> : <QuatTran x={540} y={180} s={1} />}
    <Oi k={toi ? 0.55 : 0.22} c="#0A0612" /></g>;
};

export const DIEN_BG: Record<string, BgTap> = {
  canDiDien: { label: "Điện thầy Lý (gian nhỏ sau nhà): ban Ông Hoàng Mười sơn son, cửa võng vòm mây vàng, tường hồng đất, chiếu trước ban; người ngồi chiếu y≈1700",
    variants: { rong: "nhìn thẳng ban (mặc định)", nghieng: "ban bên trái, cửa ra sân bên phải", cua: "ngoài sân nhìn qua khung cửa", ngay: "ngày", som: "sáng sớm nắng xiên", dem: "đêm, đèn dầu", khuya: "khuya, tối hơn", hoSo: "chồng ba mươi bộ hồ sơ trên ban", lat: "tờ hồ sơ trên cùng khẽ lật", khongQuat: "không có quạt trên ban", do: "ban đã dỡ, tượng gói vải vàng", nam: "(rong) thầy Lý nằm co trên chiếu, nồi cơm điện, túi quần áo", ngoi: "(rong) thầy ngồi quay lưng nhìn ban", nam2: "(nghieng) nồi cơm, túi quần áo trên chiếu", chay: "(nghieng) Hòa bỏ chạy ra cửa", lich: "(nghieng) lịch thứ Sáu", ly: "(cua) thầy cầm quạt trong điện", hoa: "(cua) Hòa đứng quay lưng ở cửa" }, render: (v) => <CDien variant={v} /> },
};
