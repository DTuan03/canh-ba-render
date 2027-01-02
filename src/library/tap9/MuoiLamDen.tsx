import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import type { CharacterLook, Expression, Pose } from "../Character";
import { Bui, Cay, Chieu, Cot, Cung, DomDom, Gach, HopMuc, Khoi, KIM, len, LN, Long, LUC, Ng, Nui, Oi, P, Quang, R, ToGan, Troi, useHas, useUid, Vach, W } from "./MuoiLamChung";

/* ĐỀN CÔ BÉ THƯỢNG NGÀN trong rừng (dựng, không gắn đền thật): lưng đền là VÁCH ĐÁ rêu, cung Cô là cửa hang vòm buông rèm lụa xanh, chùm chuông con treo ở đỉnh cửa; cột gỗ mật ong, nền gạch nung, chiếu viền lục.
 * muoiLamDien = nhìn vào cung · muoiLamRa = từ cung nhìn ra rừng đêm.
 * Đoàn thầy Phát ngồi hai dãy: ĐÚNG MƯỜI LĂM (trái 7, phải 8), giữa là bà Chắt. */
type Nguoi = { who: string; x: number; y: number; s: number; trai: boolean; i: number };
const TRAI = ["e1", "e2", "e3", "e4", "ty", "e5", "beo"], PHAI = ["e6", "e7", "e8", "e9", "e10", "e11", "e12", "xoan"];
export const HAI: Nguoi[] = [...TRAI.map((who, i) => ({ who, i: i * 2, k: i / 6, trai: true })), ...PHAI.map((who, i) => ({ who, i: i * 2 + 1, k: i / 7, trai: false }))].map(({ who, i, k, trai }) => ({ who, i, trai, x: trai ? 305 - k * 215 : 775 + k * 215, y: 1190 + k ** 1.15 * 440, s: 330 + k * 300 })).sort((a, b) => a.y - b.y);
/** hai dãy người. roi(i) = 0 ngồi, 1 ngã. im = nằm im (thôi run) */
const HaiDay: React.FC<{ roi?: (n: Nguoi) => number; im?: boolean; e?: Expression; bo?: string[]; mo?: boolean; day?: boolean }> = ({ roi, im, e, bo = [], mo, day }) => { return <g>{HAI.filter((n) => !bo.includes(n.who)).map((n) => {
  const u = roi ? roi(n) : 0, g = 1 - (1 - u) ** 2, h = n.trai ? 1 : -1, w = day && n.who === "beo" ? "beoThuong" : n.who, them: Partial<CharacterLook> | undefined = im && !(mo && n.i % 3 === 0) ? { ngu: true } : undefined;
  return <Ng key={n.who} who={w} x={n.x - h * g * n.s * 0.42} y={n.y - g * n.s * 0.06} size={n.s} r={h * g * (66 + (n.i % 4) * 5)} run={u > 0.9 && !im ? 3.4 : 0} p={u > 0.3 ? (im ? "idle" : "flail") : "sit"} flip={!n.trai} seed={n.i} e={e ?? (u > 0.3 && !im ? (n.i % 3 === 1 ? "cry" : "surprised") : im && mo && n.i % 3 === 0 ? "surprised" : "neutral")} them={them} />;
})}</g>; };

/** người chỉ tay: đứng run, tay chỉ về phía bà Chắt */
type Chi = [string, number, number, number, number, Pose, Expression];
const CHI1: Chi[] = [["e1", 95, 1130, 430, -5, "point", "cry"], ["e2", 250, 1120, 430, 6, "point", "surprised"], ["e3", 385, 1130, 420, -4, "point", "cry"], ["e4", 705, 1130, 420, 5, "point", "surprised"], ["e5", 840, 1120, 430, -5, "point", "cry"], ["e6", 990, 1130, 430, 6, "point", "surprised"],
  ["e7", 75, 1350, 540, 7, "point", "surprised"], ["xoan", 255, 1370, 560, 10, "point", "cry"], ["ty", 830, 1370, 550, -10, "point", "sad"], ["e8", 1010, 1350, 540, -7, "point", "surprised"],
  ["e9", 180, 1540, 560, 16, "point", "cry"], ["e11", 905, 1540, 560, -16, "point", "surprised"], ["e12", 985, 1680, 600, -10, "point", "cry"]];
const DamChi: React.FC = () => <g>{CHI1.slice(0, 6).map(([w, x, y, s, r, p, e], i) => <Ng key={w} who={w} x={x} y={y} size={s} r={r} run={2.6} p={p} e={e} flip={x > 540} seed={i * 3} />)}</g>;
/** thầy Phát đứng giữa hô, bà Chắt ngồi trước: cảnh 1 và bìa */
const Canh1: React.FC<{ bia?: boolean }> = ({ bia }) => <g><DamChi />
  <Ng who="phat" x={540} y={1240} size={800} p="wave" e="angry" them={{ tap: "muoiLamKhanDo muoiLamGam muoiLamRia muoiLamM1" }} />
  {CHI1.slice(6, 10).map(([w, x, y, s, r, p, e], i) => <Ng key={w} who={w} x={x} y={y} size={s} r={r} run={2.8} p={p} e={e} flip={x > 540} seed={20 + i * 3} />)}
  <Quang x={540} y={1200} r={420} k={0.8} c="#FFF0C0" /><Ng who="chat" x={540} y={1470} size={700} p="sit" e="neutral" them={{ tap: "muoiLamHoa muoiLamOmCap" }} seed={2} />
  {CHI1.slice(10).map(([w, x, y, s, r, p, e], i) => <Ng key={w} who={w} x={x} y={y} size={s} r={r} run={3} p={p} e={e} flip={x > 540} seed={40 + i * 3} />)}
  <Ng who="beo" x={-30} y={1690} size={600} r={74} run={3} p="flail" e="surprised" seed={7} />{!bia && <Ng who="e10" x={640} y={1790} size={430} r={-60} run={3} p="flail" e="cry" seed={12} flip />}{bia && <Ng who="e10" x={640} y={1790} size={430} r={-60} p="flail" e="cry" seed={12} flip />}</g>;

const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), ngay = has("ngay"), gan = has("gan"), lech = has("lech"), cx = lech ? 310 : 540, sang = has("sang"), im = has("im");
  const n23 = has("roi1"), n23b = has("roi2");
  const roi = has("nam") ? () => 1 : n23 ? (n: Nguoi) => (n.who === "beo" ? len(f, 74, 92, 0, 1) : 0) : n23b ? (n: Nguoi) => (n.who === "beo" ? 1 : n.who === "xoan" ? len(f, 4, 20, 0, 1) : len(f, 38 + n.i * 4, 54 + n.i * 4, 0, 1)) : undefined;
  return <g><g transform={gan ? `translate(540 800) scale(1.3) translate(${-cx} -800)` : undefined}><Vach y={1140} toi={!ngay} />
    <Cung x={cx} y={1136} s={0.94} rung={has("rung")} sang={sang} />
    {[70, 1010].map((x) => <Cot key={x} x={x} y={1190} />)}<path d="M-200 -200 H1280 V150 H-200Z" fill="#6E4426" stroke={LN} strokeWidth={10} /><path d="M-200 100 H1280" stroke={KIM} strokeWidth={9} /><path d={`M-200 150 H1280 V190 ${Array.from({ length: 13 }).map((_, i) => `Q${1220 - i * 120} ${262 + Math.sin(f / 22 + i) * 6} ${1160 - i * 120} 190`).join(" ")}Z`} fill={LUC} stroke={LN} strokeWidth={8} />
    {!lech && <g><Long x={205} y={250} s={0.86} /><Long x={875} y={250} s={0.86} /></g>}{lech && <Long x={820} y={300} s={1.1} />}</g>
    <Gach y={gan ? 1238 : 1136} toi={!ngay} /><Chieu y0={gan ? 1400 : 1200} y1={2060} a={gan ? 760 : 560} b={gan ? 1300 : 1240} toi={!ngay} />
    <Quang x={cx} y={820} r={900} k={ngay ? 0.4 : 0.8} c={sang ? "#B8FFC8" : "#FFC860"} />
    {has("hau") && <g><Ng who="hd1" x={lech ? 560 : 330} y={1290} size={470} p="sit" seed={3} /><Ng who="hd2" x={lech ? 760 : 750} y={1290} size={470} p="sit" flip seed={7} /></g>}
    {has("cv") && <g><Ng who="cvTrong" x={870} y={1420} size={540} p="sit" flip seed={5} /><Ng who="cv" x={985} y={1590} size={600} p="sit" flip seed={2} /></g>}
    {has("canh1") && <Canh1 />}{has("bia") && <Canh1 bia />}
    {(has("doan") || roi) && <HaiDay roi={roi} im={im} mo={has("moMat")} bo={["ty", "beo", "xoan"].filter((k) => has(`bo-${k}`))} day={has("day")} e={has("cui") ? "sad" : undefined} />}
    {has("giay") && <g><R x={400} y={1462} w={280} h={26} f="#8E3A2E" k={7} /><P d="M392 1462 H688 L724 1560 H356Z" f="#C8503A" w={9} /><ToGan x={490} y={1512} s={0.2} det={0.62} r={-3} /><HopMuc x={640} y={1512} s={0.46} /></g>}
    <Khoi x={cx} y={820} h={420} o={0.3} /><Bui n={14} c={sang ? "#D8FFB8" : "#FFF0C0"} /><Oi k={ngay ? 0.26 : 0.5} c="#04140E" /></g>;
};

/* ---------- Từ cung nhìn ra: hiên gỗ mở, rừng đêm, trăng ---------- */
const KHACH: [string, number, number, number][] = [["k1", 210, 1150, 380], ["k4", 350, 1140, 370], ["k2", 730, 1140, 370], ["k5", 870, 1150, 380], ["k3", 990, 1170, 390]];
const Ra: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), gan = has("gan"), id = useUid();
  return <g><g transform={gan ? "translate(540 900) scale(1.28) translate(-540 -900)" : undefined}><Troi g={has("chieu") ? "chieu" : "dem"} y={900} mx={640} my={380} /><Nui y={960} c={has("chieu") ? ["#A8849A", "#7E6A86", "#4E5E6E"] : ["#2E4A6A", "#24405A", "#1C3A48"]} />{[[170, 1.05], [430, 0.8], [700, 0.86], [930, 1.1]].map(([x, s], i) => <Cay key={i} x={x} y={1090} s={s} c={["#1E4A40", "#2E6A50"]} than="#3E3A3A" />)}<rect x={-200} y={1060} width={W + 400} height={120} fill="#24463C" /><DomDom y0={560} h={520} />
    {/* mái hiên, cột */}<path d="M-200 -200 H1280 V200 Q900 250 540 250 Q180 250 -200 200Z" fill="#6E4426" stroke={LN} strokeWidth={10} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-100 + i * 140} -200 L${-60 + i * 132} 228`} stroke="#4E2E1A" strokeWidth={9} />)}<path d="M-200 196 Q180 246 540 246 Q900 246 1280 196" stroke={KIM} strokeWidth={8} fill="none" />{[40, 1040].map((x) => <Cot key={x} x={x} y={1180} h={1100} />)}<Long x={260} y={300} /><Long x={820} y={300} /></g>
    <Gach y={gan ? 1240 : 1130} toi /><Chieu y0={gan ? 1300 : 1180} y1={2060} a={gan ? 880 : 760} b={1360} toi /><defs><radialGradient id={id}><stop offset="0%" stopColor="#FFC860" stopOpacity={0.5} /><stop offset="100%" stopColor="#FFC860" stopOpacity={0} /></radialGradient></defs><ellipse cx={540} cy={1700} rx={800} ry={560} fill={`url(#${id})`} />
    {has("khach") && KHACH.map(([w, x, y, s], i) => <Ng key={w} who={w} x={x} y={y + (has("dat") ? 0 : 20)} size={s + 60} p={has("dat") ? "scared" : "sit"} e={has("dat") || has("ngac") ? "surprised" : "neutral"} flip={x > 540} seed={i * 4} />)}
    {has("vay") && [["k1", 90, 1480, 640], ["k2", 260, 1400, 600], ["k3", 430, 1330, 560], ["k5", 690, 1330, 560], ["k4", 840, 1400, 600], ["e2", 1000, 1480, 640]].map(([w, x, y, s], i) => <Ng key={w} who={w as string} x={x as number} y={y as number} size={s as number} e="angry" p={i % 2 ? "point" : "idle"} flip={(x as number) > 540} seed={i * 5} />)}
    {/* cảnh 24: cả mười lăm run, chỉ vào bà Chắt */}{has("nga") && <g>{([["e1", 60, 1270, 440, -4], ["e2", 185, 1250, 430, 5], ["e3", 660, 1250, 430, -4], ["e4", 790, 1240, 430, 5], ["e5", 910, 1250, 440, -5], ["e6", 1030, 1270, 440, 4], ["e7", 40, 1430, 520, 8], ["e8", 700, 1400, 520, -8], ["e9", 860, 1420, 530, -10], ["e11", 1010, 1430, 540, -6]] as [string, number, number, number, number][]).map(([w, x, y, s, r], i) => <Ng key={w} who={w} x={x} y={y} size={s} r={r} run={2.8} p="point" e={i % 2 ? "surprised" : "cry"} flip={x > 420} seed={i * 3} />)}
      <Quang x={420} y={1200} r={360} k={0.8} c="#FFF0C0" /><Ng who="chat" x={420} y={1440} size={600} p="sit" them={{ tap: "muoiLamHoa muoiLamTui" }} seed={2} />
      {([["ty", 170, 1560, 560, 12, "point"], ["xoan", 640, 1560, 540, -14, "point"], ["e10", 60, 1650, 600, 10, "point"], ["beo", 190, 1740, 560, 72, "flail"], ["e12", 940, 1640, 600, -14, "point"]] as [string, number, number, number, number, Pose][]).map(([w, x, y, s, r, p], i) => <Ng key={w} who={w} x={x} y={y} size={s} r={r} run={3} p={p} e={w === "ty" ? "sad" : i % 2 ? "cry" : "surprised"} flip={x > 420} seed={30 + i * 3} />)}</g>}
    {has("doan") && [...HAI].map((n) => <Ng key={n.who} who={has("day") && n.who === "beo" ? "beoThuong" : n.who} x={n.x} y={n.y} size={n.s} p="sit" flip={!n.trai} seed={n.i} e={has("cui") ? "sad" : "neutral"} />)}
    <Oi k={0.5} c="#04140E" /></g>;
};
/* ---------- Cận: những ngón tay chỉ vào một người ---------- */
const Ngon: React.FC<{ x: number; y: number; r: number; da: string; ao: string; s?: number; i: number }> = ({ x, y, r, da, ao, s = 1, i }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(f * 1.1 + i * 2) * 2}) scale(${s})`} strokeLinejoin="round"><path d="M250 -88 L960 -130 V140 L250 92Z" fill={ao} stroke={LN} strokeWidth={10} /><path d="M60 -72 Q170 -100 266 -72 V78 Q170 104 70 80 Q30 0 60 -72Z" fill={da} stroke={LN} strokeWidth={10} /><path d="M100 -48 H-110" stroke={LN} strokeWidth={56} strokeLinecap="round" /><path d="M110 -48 H-110" stroke={da} strokeWidth={38} strokeLinecap="round" />{[4, 40, 72].map((v) => <g key={v}><path d={`M150 ${v} H64`} stroke={LN} strokeWidth={42} strokeLinecap="round" /><path d={`M160 ${v} H66`} stroke={da} strokeWidth={26} strokeLinecap="round" /></g>)}</g>; };
const ChiTay: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), ng = has("ngay"); return <g><Vach y={2100} toi={!ng} />{ng && <g><Cung x={540} y={1330} s={1.3} ban={false} /></g>}<Quang x={540} y={900} r={760} k={1} c="#FFF0B0" />
  <Ngon i={0} x={215} y={560} r={208} da="#E8BE98" ao="#E8804A" s={0.7} /><Ngon i={1} x={865} y={520} r={-30} da="#D29A70" ao="#F0B83A" s={0.72} /><Ngon i={2} x={170} y={980} r={178} da="#F2CDB0" ao="#EE5F8E" s={0.74} /><Ngon i={3} x={915} y={960} r={2} da="#C08A62" ao="#5E8AA8" s={0.74} /><Ngon i={4} x={215} y={1390} r={146} da="#CE9C78" ao="#7A4E86" s={0.74} /><Ngon i={5} x={870} y={1390} r={34} da="#B98058" ao="#B8483A" s={0.74} /><Oi k={0.44} c="#04140E" /></g>; };

export const DEN_BG: Record<string, BgTap> = {
  muoiLamDien: { label: "Đền Cô Bé tựa vách đá: cung là cửa hang vòm buông rèm lụa xanh, chùm chuông con treo đỉnh cửa; người đứng y≈1560, ngồi y≈1500", variants: { ngay: "ban ngày", gan: "gần", lech: "cung lệch trái", hau: "hầu dâng hai bên", cv: "cung văn bên phải chiếu", doan: "đoàn 15 người ngồi hai dãy", roi1: "ông béo ngã trước", roi2: "cả hai dãy đổ xuống", nam: "cả đoàn nằm", im: "nằm im, thôi run", "bo-ty": "không có bà Tý trong hàng", "bo-beo": "không có ông béo trong hàng", moMat: "vài người hé mắt", cui: "cúi mặt", day: "ông béo đã tháo khăn đỏ", giay: "tờ gán đất và hộp mực giữa chiếu", rung: "chùm chuông kêu", sang: "ánh xanh dịu trong cung", canh1: "mười lăm người chỉ vào bà Chắt, thầy Phát hô", bia: "như canh1, dùng cho bìa" }, render: (v) => <Dien variant={v} /> },
  muoiLamRa: { label: "Từ cung nhìn ra: hiên gỗ mở, rừng đêm có trăng, đèn lồng giấy; người đứng gần y≈1990", variants: { gan: "gần", khach: "khách ngồi cuối chiếu", dat: "khách sợ, dạt ra", ngac: "khách sửng sốt", nga: "mười lăm người run, chỉ vào bà Chắt", vay: "khách vây quanh", doan: "đoàn ngồi hai dãy", cui: "cúi mặt", chieu: "chiều" }, render: (v) => <Ra variant={v} /> },
  muoiLamChi: { label: "Cận: sáu bàn tay từ hai mép chỉ vào người ở giữa (người cận y≈2050)", variants: { ngay: "ban ngày" }, render: (v) => <ChiTay variant={v} /> },
};
