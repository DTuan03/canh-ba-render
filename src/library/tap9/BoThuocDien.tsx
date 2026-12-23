import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bong, Bui, Chieu, Dong, Gach, H, HaBan, Khoi, len, LN, NenCoc, Ng, Oi, P, Quang, R, r01, San, Thit, Trung, Tui, BatHuong, useHas, W } from "./BoThuocChung";

/* ĐIỆN THẦY HOẠCH, bốn góc máy: thẳng <Dien>, từ bên hông <Ngang>, từ sau hạ ban nhìn ra <Nguoc>, sát gầm <Gam>.
 * Tường gạch trần, động đá xanh rêu, tranh năm hổ. Không ngai, không tượng: ban trên chỉ hé bệ và rèm. */
const Gan: React.FC<{ k: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ k, cx = 540, cy = 1000, children }) => <g transform={`translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`}>{children}</g>;
const GACH: Record<string, [string, string, string]> = { dem: ["#B85C40", "#A64E36", "#7A3424"], sang: ["#E29A78", "#D88A68", "#B06A4C"], toi: ["#7A4238", "#6C3830", "#4A241E"] };
/** ban trên: bệ gỗ sơn then, ba khám khép rèm, chỉ thấy phần dưới. Gốc = giữa mặt bệ */
const BanTren: React.FC<{ x: number; y: number; tat?: boolean }> = ({ x, y, tat }) => <g transform={`translate(${x} ${y})`}>{[[-250, "#2E8A5A"], [0, "#C8281E"], [250, "#EDE8DA"]].map(([a, c]) => <g key={a}><P d={`M${(a as number) - 104} 0 V-420 H${(a as number) + 104} V0Z`} f="#5A2A18" w={8} /><P d={`M${(a as number) - 84} -4 V-420 H${a} Q${(a as number) - 8} -120 ${(a as number) - 40} -4Z M${(a as number) + 84} -4 V-420 H${a} Q${(a as number) + 8} -120 ${(a as number) + 40} -4Z`} f={c as string} w={6} /><path d={`M${(a as number) - 58} -20 V-400 M${(a as number) + 58} -20 V-400`} stroke="#000" strokeOpacity={0.2} strokeWidth={9} /></g>)}
  {[-376, -124, 124, 376].map((a, i) => <NenCoc key={a} x={a} y={0} s={0.9} i={i} tat={tat} />)}<BatHuong x={0} y={4} s={0.6} n={5} />{[-190, 190].map((a) => <g key={a} transform={`translate(${a} 2)`}><P d="M-20 -58 Q-36 -16 -18 0 H18 Q36 -16 20 -58Z" f="#3E74B0" w={5} />{[[-22, -88, "#F6C83A"], [20, -92, "#F6C83A"], [0, -112, "#E8606A"]].map(([p, q, c]) => <circle key={p} cx={p as number} cy={q as number} r={20} fill={c as string} stroke={LN} strokeWidth={5} />)}</g>)}
  <P d="M-460 0 H460 V44 H-460Z" f="#5A2A18" w={9} /><path d="M-446 22 H446" stroke="#E2A92C" strokeWidth={8} /><P d="M-440 44 H440 V84 Q400 124 360 84 Q320 124 280 84 Q240 124 200 84 Q160 124 120 84 Q80 124 40 84 Q0 124 -40 84 Q-80 124 -120 84 Q-160 124 -200 84 Q-240 124 -280 84 Q-320 124 -360 84 Q-400 124 -440 84Z" f="#C8281E" w={7} /></g>;
const DenLong: React.FC<{ x: number; y: number; s?: number; tat?: boolean }> = ({ x, y, s = 1, tat }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 26 + x) * 2.4}) scale(${s})`}><path d="M0 0 V70" stroke={LN} strokeWidth={6} />{!tat && <Quang x={0} y={130} r={230} k={0.9} />}<P d="M-46 76 Q-74 130 -46 186 H46 Q74 130 46 76Z" f={tat ? "#A84A3A" : "#F0523A"} w={7} /><path d="M-20 78 Q-34 130 -20 184 M20 78 Q34 130 20 184" stroke="#8E1F16" strokeWidth={5} fill="none" /><path d="M-40 76 H40 M-40 186 H40 M0 190 V244" stroke="#F4C22C" strokeWidth={10} /></g>; };

/** GÓC THẲNG. Người đứng trước ban y≈1760; ban ở giữa, hơi lệch phải */
const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), sang = has("sang"), khuya = has("khuya"), tat = khuya || has("tat"), g = GACH[sang ? "sang" : khuya ? "toi" : "dem"];
  return <g><Gan k={has("gan") ? 1.36 : has("thap") ? 1.2 : 1} cx={600} cy={has("thap") ? 1500 : 1010}>
    <Gach h={1560} c={g} /><rect x={-240} y={-240} width={W + 480} height={1560} fill="#3A0E08" opacity={sang ? 0 : 0.12} />
    {/* cột gỗ, xà, ảnh tròn, mẹt */}<R x={-60} y={-240} w={110} h={1560} f={sang ? "#8E5A34" : "#6A3A22"} k={9} /><path d="M-30 -200 V1300 M14 -200 V1300" stroke={LN} strokeWidth={4} opacity={0.35} /><R x={1090} y={-240} w={110} h={1560} f="#6A3A22" k={9} />
    <DenLong x={96} y={150} s={0.8} tat={sang || khuya} /><DenLong x={1046} y={150} s={0.8} tat={sang || khuya} />
    <BanTren x={575} y={300} tat={tat} /><San y={1310} c={sang ? ["#D8A878", "#B88656"] : ["#8E5A44", "#643C30"]} v={sang ? "#96683E" : "#4A2A22"} />
    {sang && <P d="M-240 1310 L-240 700 L620 1920 H-240Z" f="#FFF0B8" s="none" o={0.25} />}
    <HaBan x={575} y={1020} he={has("mo") ? 0.72 : 0.12} vi={has("vi")} toi={khuya} tat={tat} />
    {!sang && !khuya && <Quang x={575} y={760} r={760} k={0.55} c="#FFB84A" />}<Khoi x={575} y={840} h={460} o={0.24} />
    <Chieu d="M250 1420 H900 L1010 1810 H140Z" c={khuya ? "#9A8A5E" : "#D8C27A"} k="M276 1440 H876 L972 1786 H180Z" />
    {has("dong") && <Dong x={has("giua") ? 575 : 770} y={1660} s={has("nhieu") ? 1.5 : 1.15} n={45} />}
    {has("hau") && <g><Ng who="hd1" x={150} y={1640} size={620} p="sit" seed={1} e={has("lang") ? "surprised" : "neutral"} /><Ng who="hd2" x={970} y={1640} size={620} p="sit" seed={2} flip e={has("lang") ? "surprised" : "neutral"} /></g>}
  </Gan><Bui n={14} /><Oi k={sang ? 0.3 : khuya ? 0.7 : 0.52} /></g>;
};

/** GÓC BÊN HÔNG: hạ ban trên tường trái nhìn chéo, khách ngồi bên phải quay về ban, cửa mở ra đêm */
const Ngang: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), ngay = has("ngay"), hot = has("hot"), f = useCurrentFrame(), g = GACH[ngay ? "sang" : "dem"], e = hot ? "surprised" as const : "neutral" as const;
  const cheo = "matrix(.62 -.2 0 1 40 1120)";
  return <g><rect x={280} y={-240} width={1100} height={1560} fill={ngay ? "#F0CE8A" : "#C88E4A"} /><path d="M280 860 H1320" stroke={LN} strokeWidth={6} /><rect x={280} y={860} width={1100} height={450} fill={ngay ? "#B4664A" : "#8A4430"} />
    {/* cửa hai cánh mở */}<R x={600} y={480} w={330} h={830} f={ngay ? "#CFEAF0" : "#1C2448"} k={14} />{ngay ? <g><path d="M607 1000 Q760 900 923 980 V1310 H607Z" fill="#8EB85A" /></g> : <g><circle cx={850} cy={590} r={34} fill="#FBF2C8" />{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={620 + r01(i, 1) * 290} cy={510 + r01(i, 2) * 300} r={3} fill="#fff" />)}<path d="M607 1080 q80 -60 160 -20 t156 -20 V1310 H607Z" fill="#121A34" /></g>}
    <P d="M600 480 L500 520 V1370 L600 1310Z M930 480 L1030 520 V1370 L930 1310Z" f="#8E3A22" w={9} /><path d="M520 700 L584 690 M520 960 L584 940 M1010 700 L946 690 M1010 960 L946 940" stroke="#5E2214" strokeWidth={9} /><P d="M560 380 H970 V462 H560Z" f="#8E1F1E" w={8} /><path d="M596 420 q20 -24 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#F0C24A" strokeWidth={9} fill="none" />
    {/* xà, đèn lồng, quạt treo */}<P d="M280 180 H1320 V250 H280Z" f="#6A3A22" w={9} />{[420, 700, 980].map((x) => <DenLong key={x} x={x} y={250} s={0.66} tat={ngay} />)}<g transform="translate(410 720)"><circle r={74} fill="#E8EEF0" stroke={LN} strokeWidth={7} /><g transform={`rotate(${f * 23})`}>{[0, 120, 240].map((a) => <ellipse key={a} transform={`rotate(${a})`} cx={0} cy={-34} rx={18} ry={32} fill="#5E9AB8" />)}</g><circle r={13} fill="#D8402E" stroke={LN} strokeWidth={4} /><path d="M-74 0 H74 M0 -74 V74" stroke={LN} strokeWidth={3} /></g>
    <San y={1310} c={ngay ? ["#D8A878", "#B88656"] : ["#8E5A44", "#643C30"]} v={ngay ? "#96683E" : "#4A2A22"} />
    {/* tường trái, ban chéo */}<svg x={-240} y={-240} width={540} height={2000} viewBox="-240 -240 540 2000"><g transform={cheo}><Gach x={-700} y={-1600} w={1120} h={1900} c={g} /></g></svg><path d="M300 -240 V1310 L-240 1484" stroke={LN} strokeWidth={9} fill="none" /><g transform={cheo}><BanTren x={0} y={-720} tat={ngay} /><HaBan x={0} y={0} tat={ngay} he={has("mo") ? 0.6 : 0.12} /></g>
    {!ngay && <Quang x={60} y={900} r={760} k={0.7} c="#FFB84A" />}
    <Chieu d="M330 1390 H1320 V1880 H150Z" k="M364 1412 H1320 M364 1412 L206 1850 H1320" />
    {has("khach") && <g>{[["b6", 420, 1440], ["b7", 560, 1430], ["b4", 700, 1440], ["b3", 850, 1430], ["b2", 1000, 1440]].map(([w, x, y], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={440} p="sit" flip seed={i} e={e} them={{ prop: "tap:boThuocGoi" }} />)}</g>}
    {has("truoc") && <g>{!hot && <g><Ng who="hd1" x={470} y={1540} size={520} p="sit" seed={11} /><Ng who="hd2" x={120} y={1800} size={620} p="sit" seed={12} /></g>}<Ng who="cv" x={1000} y={1720} size={620} p="sit" flip seed={8} e={e} />{[["b1", 640, 1630], ["b5", 820, 1640]].map(([w, x, y], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={600} p="sit" flip seed={i + 4} e={e} them={{ prop: "tap:boThuocGoi" }} />)}</g>}
    {has("thayNgoi") && <Ng who="hoach" x={330} y={1800} size={780} p="sit" seed={3} />}
    {has("bong") && (() => { const u = len(f, 26, 96, 0, 1); return <Bong x={720 - 430 * u} y={1700 - 190 * u - Math.abs(Math.sin(u * 9)) * 40 * (1 - u)} s={0.95 - 0.22 * u} r={-u * 620} />; })()}
    <Bui n={12} /><Oi k={ngay ? 0.3 : 0.5} /></g>;
};

/** TỪ SAU HẠ BAN NHÌN RA: trứng, bát hương ở tiền cảnh, khách ngồi quay mặt vào ban, cửa giữa mở */
const Nguoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), ngay = has("ngay"), f = useCurrentFrame(), u = (f % 150) / 150;
  const hang: [string, number, number, number][] = [["b6", 150, 1090, 380], ["b3", 300, 1080, 380], ["b7", 790, 1080, 380], ["b4", 940, 1090, 380], ["b2", 90, 1240, 480], ["b5", 280, 1250, 480], ["b1", 800, 1250, 480], ["b3", 1000, 1240, 480]];
  return <g><rect x={-240} y={-240} width={W + 480} height={1240} fill={ngay ? "#F0CE8A" : "#C08440"} /><P d="M-240 -240 H1320 L1010 210 H70Z" f="#5A3020" w={8} />{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M${540 + i * 132} 210 L${540 + i * 260} -240`} stroke="#7E4A2C" strokeWidth={22} />)}<rect x={-240} y={680} width={W + 480} height={290} fill="#8A4430" /><path d="M-240 680 H1320" stroke={LN} strokeWidth={6} />
    <R x={350} y={360} w={380} h={610} f={ngay ? "#CFEAF0" : "#1C2448"} k={14} />{ngay ? <path d="M357 760 Q540 690 723 770 V963 H357Z" fill="#8EB85A" /> : <g><circle cx={640} cy={470} r={36} fill="#FBF2C8" /><path d="M357 800 q90 -70 180 -20 t186 -10 V963 H357Z" fill="#121A34" />{has("mua") && Array.from({ length: 26 }).map((_, i) => { const y = 370 + ((r01(i, 1) * 580 + f * 22) % 560); return <path key={i} d={`M${370 + r01(i, 2) * 340} ${y} l-6 34`} stroke="#A8C0E8" strokeWidth={4} opacity={0.6} />; })}</g>}<P d="M350 360 L262 400 V1000 L350 970Z M730 360 L818 400 V1000 L730 970Z" f="#8E3A22" w={9} />
    {[130, 950].map((x) => <DenLong key={x} x={x} y={170} s={0.8} tat={ngay} />)}<R x={40} y={450} w={150} h={190} f="#FFF6DC" k={7} /><path d="M62 490 H168 M62 524 H150 M62 558 H168 M62 592 H130" stroke="#A8782E" strokeWidth={9} /><R x={890} y={450} w={150} h={190} f="#E8D2A0" k={7} /><circle cx={965} cy={530} r={44} fill="#8EB88A" stroke={LN} strokeWidth={5} /><path d="M928 610 h74" stroke={LN} strokeWidth={8} />
    <San y={970} c={ngay ? ["#D8A878", "#B88656"] : ["#96604A", "#5E382C"]} v={ngay ? "#96683E" : "#4A2A22"} /><Chieu d="M200 1010 H880 L1240 1560 H-160Z" k="M222 1026 H858 L1180 1530 H-100Z" />
    {has("khach") && <g>{hang.map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y} size={s} p="sit" seed={i} e={has("lang") ? "sad" : "neutral"} them={{ prop: has("chuyen") ? undefined : "tap:boThuocGoi" }} />)}{has("chuyen") && <g>{[["b9", 430, 1090, 380], ["mat2", 650, 1090, 380], ["cu", 460, 1262, 490], ["b8", 630, 1262, 490]].map(([w, x, y, s], i) => <Ng key={i} who={w === "mat2" ? "b6" : (w as string)} x={x as number} y={y as number} size={s as number} p="sit" seed={i + 9} e="sad" />)}</g>}{has("chuyen") && <Tui x={300 + u * 480} y={1200 - Math.sin(u * 3.14) * 40} s={0.34} r={Math.sin(f / 10) * 8} />}</g>}
    {has("ve") && <g>{[[0, "b5", "b1"], [70, "b3", "cu"], [150, "b2", "b4"]].map(([d, a, b], i) => { const k = len(f, -70 + (d as number), 210 + (d as number), 0, 1), s = 640 - k * 260, x = 540 + (i - 1) * 190 * (1 - k), y = 1420 - k * 420; return <g key={i} opacity={k > 0.98 ? 0 : 1}><Ng who={a as string} x={x - s * 0.13} y={y} size={s} back seed={i} /><Ng who={b as string} x={x + s * 0.13} y={y + 6} size={s} back seed={i + 3} /></g>; })}</g>}
    {!ngay && <Quang x={540} y={1300} r={820} k={0.45} c="#FFB84A" />}
    {/* tiền cảnh: mặt sau hạ ban */}<P d="M-240 1560 H1320 V1640 H-240Z" f="#8A4A22" w={10} /><path d="M-240 1600 H1320" stroke="#E2A92C" strokeWidth={9} strokeDasharray="40 18" /><rect x={-240} y={1640} width={W + 480} height={520} fill="#6E1512" />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-200 + i * 112} 1650 q16 200 0 460`} stroke="#4A0C0A" strokeWidth={14} fill="none" />)}
    <Trung x={190} y={1552} s={1.25} /><Thit x={900} y={1552} s={1.15} /><BatHuong x={has("lech") ? 660 : 540} y={1566} s={0.82} />{[-10, 380, 716, 1086].map((x, i) => <NenCoc key={x} x={x} y={1564} s={1.15} i={i} tat={ngay} />)}<Oi k={ngay ? 0.35 : 0.55} /></g>;
};

/** SÁT GẦM HẠ BAN. vao = nhìn vào tối (Tôm quay lưng đặt ở x≈0,3) · ra = từ trong gầm nhìn ra mặt Tôm */
const Gam: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  if (has("ra")) { const tho = Math.sin(f / 24); return <g><rect x={-240} y={-240} width={W + 480} height={H + 480} fill="#C88E4A" /><San y={1180} c={["#E0B47A", "#A8743E"]} v="#8A5A34" /><Quang x={600} y={800} r={760} k={1} c="#FFD890" />{[[140, "#5E8A72"], [330, "#C8687A"], [900, "#4E6E92"], [1050, "#7A6A9A"]].map(([x, c]) => <g key={x}><P d={`M${(x as number) - 80} 1230 V420 H${(x as number) + 80} V1230Z`} f={c as string} w={9} /><P d={`M${(x as number) - 88} 1262 q0 -50 60 -50 h20 v50Z M${(x as number) + 6} 1262 v-50 h20 q60 0 60 50Z`} f="#E0B088" w={7} /></g>)}
    <Ng who="tom" x={600} y={1960} size={1560} e="surprised" p="kneel" r={-7} />
    <P d="M-300 1500 H1400 V2200 H-300Z" f="#1E1014" w={0} s="none" /><path d="M160 1500 H980 L1180 2200 H-100Z" fill="#6A3E2A" opacity={0.55} />
    {[-1, 1].map((k) => { const a = 540 + k * (410 + tho * 20); return <g key={k}><P d={`M${a} 300 Q${a - k * (60 + tho * 26)} 1000 ${a - k * (18 + tho * 40)} 1560 H${540 + k * 900} V300Z`} f="#4E100E" w={11} />{[60, 150, 240].map((d) => <path key={d} d={`M${a + k * d} 340 Q${a + k * (d - 30)} 1000 ${a + k * (d + 10)} 1550`} stroke="#2E0808" strokeWidth={18} fill="none" />)}</g>; })}
    <P d="M-300 -300 H1400 V430 H-300Z" f="#1C0E10" w={11} /><path d="M-240 390 H1320 M-240 250 H1320" stroke="#4A2A1A" strokeWidth={14} /><Bong x={300} y={1610} s={1.5} r={20} /><path d="M210 1690 q100 30 190 0" stroke="#000" strokeWidth={14} opacity={0.4} fill="none" />{[0, 1, 2].map((i) => { const u = ((f + i * 34) % 100) / 100; return <path key={i} d={`M${330 + i * 200} ${1500 - u * 380} q40 -40 0 -90 t10 -90`} stroke="#FFE8C0" strokeWidth={16} opacity={0.26 * Math.sin(u * 3.14)} fill="none" strokeLinecap="round" />; })}<Oi k={0.6} /></g>; }
  /* nhìn vào */
  const mat = has("mat") ? (f < 20 ? len(f, 6, 18, 0, 1) : f < 62 ? 1 : f < 76 ? len(f, 62, 70, 1, 0) : len(f, 78, 96, 0, 1)) : 0, day = has("day"), k = len(f, 34, 84, 0, 1), rong = has("rong");
  return <g><Gach h={1500} c={GACH.dem} /><San y={1180} c={["#96604A", "#5E382C"]} v="#4A2A22" /><HaBan x={540} y={510} s={2.3} he={rong ? 0.86 : 0.66} mat={day ? len(f, 6, 26, 0, 1) : mat} />
    {has("mat") && !day && <Bong x={720} y={1080} s={0.95} />}
    {rong && <g><path d="M120 620 H960 V1170 H120Z" fill="#3A2A2A" opacity={0.85} /><path d="M400 1150 q-6 -230 10 -330 h260 q16 110 6 330Z" fill="#5E4A44" stroke="#8A7468" strokeWidth={7} strokeDasharray="16 12" />{Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={150 + r01(i, 1) * 780} cy={940 + r01(i, 2) * 210} r={3 + r01(i, 3) * 6} fill="#A89488" opacity={0.6} />)}<path d="M150 640 L260 720 M150 700 L210 640 M930 640 L830 720" stroke="#B8A8A0" strokeWidth={4} opacity={0.6} /></g>}
    {day && <g><ellipse cx={540} cy={1130 + k * 330} rx={170 + k * 90} ry={24 + k * 12} fill="#000" opacity={0.35} /><Tui x={540} y={1130 + k * 330} s={0.86 + k * 0.6} r={-4 + k * 4} /></g>}
    <Oi k={0.66} /></g>;
};
export const DIEN_BG: Record<string, BgTap> = {
  boThuocDien: { label: "Điện gạch trần, hạ ban Ngũ Hổ thấp dưới ban trên: động đá xanh rêu, tranh năm ông hổ, năm quả trứng, năm miếng thịt khía. Đứng trước ban y≈1760, x≈0,25 hoặc 0,8", variants: { sang: "buổi sáng", khuya: "khuya, nến tắt", tat: "nến tắt", gan: "lại gần tranh", thap: "máy thấp, gần chiếu", mo: "vải gầm vén", vi: "có vỉ thuốc giữa trứng", hau: "hầu dâng hai bên", lang: "(với hau) sững sờ", dong: "đống gói giấy đỏ bên phải", giua: "(với dong) ở giữa", nhieu: "(với dong) cao hơn" }, render: (v) => <Dien variant={v} /> },
  boThuocNgang: { label: "Điện hổ nhìn từ bên hông: ban chéo trên tường trái, cửa mở, chiếu rộng bên phải. Đứng y≈1800, x≈0,45–0,85", variants: { ngay: "ban ngày", khach: "hàng khách ngồi sau, tay cầm gói đỏ", truoc: "thêm cung văn và khách hàng trước", hot: "(với khach) hốt hoảng", thayNgoi: "thầy Hoạch ngồi cạnh ban", bong: "quả bóng lăn vào gầm", mo: "vải gầm vén" }, render: (v) => <Ngang variant={v} /> },
  boThuocNguoc: { label: "Điện hổ nhìn từ sau hạ ban ra cửa: trứng, nến ở tiền cảnh, khách quay mặt lại. Người đứng giữa x≈0,5 y≈1480", variants: { ngay: "ban ngày", khach: "hai hàng khách cầm gói đỏ", chuyen: "(với khach) chuyền tay túi thuốc", lang: "mặt buồn", mua: "mưa ngoài cửa", ve: "từng cặp dìu nhau ra cửa", lech: "bát hương lệch phải" }, render: (v) => <Nguoc variant={v} /> },
  boThuocGam: { label: "Sát gầm hạ ban, vải đỏ vén. Tôm quay lưng quỳ x≈0,3 y≈1900", variants: { ra: "từ trong gầm nhìn ra mặt bé Tôm", mat: "hai đốm vàng khép mở", rong: "gầm trống, dấu bụi hình cái túi", day: "hai đốm vàng, túi thuốc trôi ra" }, render: (v) => <Gam variant={v} /> },
};
