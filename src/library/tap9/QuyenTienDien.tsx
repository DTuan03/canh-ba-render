import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BatAnh, BongDen, Bui, Chieu, Chu, Cot, DoLe, Kham, Khoi, LN, LoHue, Oi, P, Quang, R, r01, Troi, useHas } from "./QuyenTienChung";
import { Ng } from "./QuyenTienNguoi";

/* ĐIỆN ĐỀN VẠN THỦY. Ba bối cảnh:
 *  quyenTienDien  = đứng cuối điện nhìn thẳng lên ba ban (khám Tam Tòa giữa, ban Cô trái, BAN QUAN ĐỆ TAM phải phủ trướng trắng bạc), chiếu đỏ giữa, cột son hai bên.
 *  quyenTienNgang = nhìn ngang điện về phía CỬA LỚN mở: ngoài sân treo tấm bạt ảnh trao quà dưới đèn. Cột son bên trái.
 *  quyenTienBan   = cận ba ban thờ (ban Cô, khám Tam Tòa, ban Quan); lọ huệ trên ban Quan đổi theo biến thể heo / nua / tuoi. */
const TUONG = (toi: boolean) => (toi ? "#6A4E36" : "#D8B070");
const SAN = (toi: boolean) => (toi ? "#4A2A26" : "#8A5A44");
const DienPhone: React.FC<{ x: number; y: number; i: number }> = ({ x, y, i }) => { const f = useCurrentFrame(), a = Math.sin(f / 20 + i) * 4; return <g transform={`translate(${x} ${y + a})`}><Quang x={0} y={0} r={70} k={0.7} c="#C8E0FF" /><rect x={-14} y={-24} width={28} height={46} rx={5} fill="#16181E" stroke={LN} strokeWidth={3} /><rect x={-10} y={-20} width={20} height={36} rx={2} fill="#D8E8FF" />{i % 3 === 0 && <circle cx={-5} cy={-15} r={3} fill="#FF2A2A" />}</g>; };
/** hàng người ngồi hai bên, có người giơ điện thoại */
const Dam: React.FC<{ toi: boolean; dt?: boolean; ngac?: boolean }> = ({ dt, ngac }) => { const ai = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"]; const T: [number, number, number][] = [[60, 1280, 380], [150, 1340, 420], [40, 1450, 480], [170, 1520, 520]]; const Pp: [number, number, number][] = [[1020, 1280, 380], [930, 1340, 420], [1040, 1450, 480], [910, 1520, 520]];
  return <g>{/* hàng đứng xa sau cùng */}{[[230, 1180, 320], [300, 1170, 300], [780, 1170, 300], [850, 1180, 320]].map(([x, y, s], i) => <Ng key={`d${i}`} who={ai[(i + 3) % 8]} x={x} y={y} size={s} e={ngac ? "surprised" : "neutral"} p={dt && i % 2 === 0 ? "hold" : "idle"} flip={x > 540} seed={i * 7} them={dt && i % 2 === 0 ? { prop: "phone" } : undefined} />)}
    {T.map(([x, y, s], i) => <Ng key={`t${i}`} who={ai[i]} x={x} y={y} size={s} p="sit" e={ngac ? "surprised" : "neutral"} seed={i * 3} />)}{Pp.map(([x, y, s], i) => <Ng key={`p${i}`} who={ai[i + 4]} x={x} y={y} size={s} p="sit" flip e={ngac ? "surprised" : "neutral"} seed={i * 5} />)}
    {dt && [[110, 1060], [240, 1010], [330, 1040], [760, 1030], [880, 1000], [990, 1070], [60, 1190], [1010, 1200]].map(([x, y], i) => <DienPhone key={i} x={x} y={y} i={i} />)}</g>; };
/** mâm lộc ông Hàm: mâm đồng, chồng hộp bánh, lon nước, bọc giấy bóng kính lấp lánh */
export const MamLoc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={10} rx={170} ry={34} fill="#000" opacity={0.25} /><ellipse cx={0} cy={0} rx={160} ry={32} fill="#C8962A" stroke={LN} strokeWidth={6} />{[[-90, "#D8262A"], [-30, "#E8B83A"], [30, "#3A8AC8"], [90, "#D8262A"]].map(([a, c], i) => <R key={i} x={(a as number) - 28} y={-90 - (i % 2) * 30} w={56} h={86 + (i % 2) * 30} f={c as string} k={4} />)}<R x={-50} y={-160} w={100} h={50} f="#F2D24A" k={4} /><P d="M-150 -6 Q-160 -150 -60 -200 Q0 -230 60 -200 Q160 -150 150 -6Z" f="#E8F4FF" w={4} o={0.4} /><path d="M-60 -200 Q0 -250 60 -200 L30 -230 Q0 -250 -30 -230Z" fill="#D8262A" stroke={LN} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-110 + i * 60} ${-150 + (i % 2) * 40} l14 -20`} stroke="#FFFFFF" strokeWidth={6} opacity={0.4 + 0.4 * Math.sin(f / 8 + i)} strokeLinecap="round" />)}</g>; };

export const CDien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), toi = !has("sang"), tuong = TUONG(toi);
  return <g><R x={-300} y={-300} w={1680} h={2600} f={toi ? "#140E1E" : "#3A2A22"} k={0} />
    {/* tường hậu, xà, hoành phi */}<R x={-300} y={200} w={1680} h={940} f={tuong} k={0} /><R x={-300} y={-300} w={1680} h={520} f={toi ? "#2A1A16" : "#5A3A26"} k={0} />{[60, 170].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#1A0E0C" : "#3A2416"} strokeWidth={22} />)}
    <g transform="translate(540 300)"><R x={-260} y={-50} w={520} h={100} f="#1E1410" k={7} r={8} /><R x={-246} y={-38} w={492} h={76} f="none" s="#D8A83A" k={4} r={6} /><Chu x={0} y={18} s={50} c="#F2C84A" a="middle" b={800} w={430}>VẠN THỦY ĐIỆN</Chu></g>
    {/* trướng đỏ ngang trên ba ban */}<P d="M-40 400 Q540 470 1120 400 V450 Q540 520 -40 450Z" f="#B8181E" w={6} /><path d="M-40 440 Q540 510 1120 440" stroke="#F2C84A" strokeWidth={6} fill="none" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-20 + i * 96} ${452 + Math.sin(i / 11 * 3.14) * 60} v40`} stroke="#F2C84A" strokeWidth={5} />)}
    {/* ban Cô trái */}<Kham x={170} y={1000} s={0.62} ao={["#F08AB0"]} toi={toi} /><R x={30} y={1000} w={280} h={110} f="#7A2A1E" k={6} /><LoHue x={250} y={990} s={0.5} kieu="tuoi" />
    {/* khám Tam Tòa giữa */}<Kham x={540} y={960} s={1.05} ao={["#2E9A5A", "#D8262A", "#F4F4F0"]} toi={toi} /><R x={330} y={960} w={420} h={150} f="#8A2A1E" k={6} /><path d="M340 1000 H740" stroke="#F2C84A" strokeWidth={6} /><DoLe x={500} y={958} s={0.9} toi={toi} />
    {/* BAN QUAN ĐỆ TAM phải: trướng trắng bạc thêu sóng */}<g><P d="M770 560 H1080 V1000 H770Z" f={toi ? "#B8C0CC" : "#EEF2F6"} w={6} />{[640, 720, 800].map((y) => <path key={y} d={`M780 ${y} q25 -16 50 0 q25 16 50 0 q25 -16 50 0 q25 16 50 0 q25 -16 50 0 q25 16 50 0`} stroke="#9AAEC4" strokeWidth={4} fill="none" />)}<Kham x={925} y={1000} s={0.6} ao={["#F8F8F4"]} toi={toi} /><R x={780} y={1000} w={290} h={110} f="#E4E8EE" k={6} /><path d="M790 1030 H1060" stroke="#9AAEC4" strokeWidth={5} /><LoHue x={1010} y={990} s={0.5} kieu={has("heo") ? "heo" : "tuoi"} /></g>
    {[[250, 520], [540, 560], [830, 520]].map(([x, y], i) => <BongDen key={i} x={x} y={y} day={120} i={i} />)}
    {/* cột xa */}{[255, 825].map((x) => <Cot key={x} x={x} y0={220} y1={1140} w={64} toi={toi} />)}
    {/* nền gạch, chiếu */}<R x={-300} y={1120} w={1680} h={1200} f={SAN(toi)} k={7} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-200 + i * 170} 1120 L${-900 + i * 360} 2240`} stroke={toi ? "#3A201C" : "#6E4434"} strokeWidth={4} />)}{[1200, 1320, 1480, 1700, 1980].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#3A201C" : "#6E4434"} strokeWidth={4} />)}
    <Chieu x={540} y={1160} w={640} h={560} toi={toi} />
    {has("hau") && <g><Ng who="hd1" x={330} y={1300} size={420} p="sit" seed={5} /><Ng who="hd2" x={750} y={1300} size={420} p="sit" flip seed={7} /><Ng who="cv" x={140} y={1640} size={520} p="sit" seed={9} /></g>}
    {has("mam") && <MamLoc x={540} y={1430} s={has("hau") ? 0.9 : 1} />}
    {has("dam") && <Dam toi={toi} dt={has("dt")} ngac={has("ngac")} />}
    {/* cột gần hai bên khung */}{[-10, 1090].map((x) => <Cot key={x} x={x} y0={-300} y1={1960} w={130} toi={toi} />)}
    <Khoi x={540} y={900} h={420} o={0.25} />{toi && <Bui n={12} c="#FFE0A0" o={0.35} />}<Oi k={toi ? 0.5 : 0.25} />{f < 0 && null}</g>;
};

/* NHÌN NGANG ĐIỆN VỀ CỬA LỚN: cửa bức bàn mở, ngoài sân là tấm bạt ảnh dưới đèn; cột son trái (Lộc nép cột: actor x≈0.2), người ngồi chiếu sát mép dưới */
const CNgang: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), toi = !has("sang"), tuong = TUONG(toi);
  return <g><R x={-300} y={-300} w={1680} h={2600} f="#140E1E" k={0} />
    {/* ngoài cửa: sân đêm, bạt ảnh */}<g><Troi g={toi ? "dem" : "ngay"} y={900} mx={940} my={240} /><R x={300} y={900} w={1100} h={400} f={toi ? "#3A3448" : "#B8A890"} k={0} /><BatAnh x={760} y={600} s={0.56} toi={false} /><Quang x={760} y={720} r={320} k={0.5} c="#FFE0A0" />{has("dong") && [[420, 1060], [560, 1080], [1000, 1070]].map(([x, y], i) => <Ng key={i} who={["k6", "k4", "k2"][i]} x={x} y={y} size={260} seed={i * 4} back mo={0.85} them={{ shirt: "#3A3450" }} />)}</g>
    {/* tường, khung cửa bức bàn mở */}<P d="M-300 -300 H1380 V180 H420 V1120 H-300Z" f={tuong} w={0} /><R x={-300} y={-300} w={1680} h={300} f={toi ? "#2A1A16" : "#5A3A26"} k={0} /><path d="M-300 60 H1380" stroke="#1A0E0C" strokeWidth={22} />
    {[[420, 180, 1120], [1240, 180, 1120]].map(([x, a, b], i) => <R key={i} x={x - 14} y={a} w={28} h={b - a} f="#5A2A1A" k={5} />)}<R x={406} y={170} w={848} h={30} f="#5A2A1A" k={5} />
    {/* cánh cửa mở nghiêng */}<P d="M420 200 L340 160 L340 1150 L420 1120Z" f="#7A3A22" w={5} />{[300, 520, 760, 980].map((y) => <path key={y} d={`M346 ${y - 20} L414 ${y}`} stroke="#5A2A1A" strokeWidth={4} />)}
    {/* tường trái: ảnh thờ, câu đối, bóng đèn */}<g><R x={-40} y={360} w={220} h={300} f="#1E1410" k={6} r={6} /><R x={-24} y={376} w={188} h={268} f={toi ? "#5A4A3A" : "#C8B898"} k={3} />{[420, 470, 520, 570].map((y) => <path key={y} d={`M10 ${y} H130`} stroke="#3A2A22" strokeWidth={6} opacity={0.6} />)}</g><BongDen x={260} y={320} day={200} i={2} />
    <Cot x={130} y0={-300} y1={1900} w={150} toi={toi} />
    {/* sàn, chiếu dài khách mời */}<R x={-300} y={1110} w={1680} h={1200} f={SAN(toi)} k={7} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${100 + i * 160} 1110 L${-500 + i * 300} 2240`} stroke={toi ? "#3A201C" : "#6E4434"} strokeWidth={4} />)}
    <Chieu x={700} y={1230} w={900} h={260} toi={toi} />
    {has("dt") && <g transform="translate(640 1620)"><ellipse rx={60} ry={14} fill="#000" opacity={0.3} /><g transform="scale(1 0.42)"><rect x={-40} y={-74} width={80} height={140} rx={12} fill="#16181E" stroke={LN} strokeWidth={5} /><rect x={-32} y={-64} width={64} height={118} rx={4} fill="#D8E8FF" /><circle cx={-18} cy={-50} r={6} fill={f % 30 < 18 ? "#FF2A2A" : "#7A1A1A"} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-26} y={-30 + ((i * 22 + f * 2) % 80)} width={44} height={8} rx={4} fill="#7A9AC8" />)}</g><Quang x={0} y={-120} r={220} k={0.7} c="#C8DCFF" /><path d="M-30 -20 L-80 -500 M30 -20 L80 -500" stroke="#C8DCFF" strokeWidth={3} opacity={0.15} /></g>}
    {/* hàng người ngồi quay lưng ở tiền cảnh */}{has("dong") && <g>{[[320, 1980, "k3"], [560, 2010, "k5"], [820, 1990, "k1"], [1040, 2000, "k7"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={620} p="sit" back seed={i * 3} e={has("ngac") ? "surprised" : "neutral"} />)}</g>}
    <Khoi x={240} y={1100} h={500} o={0.18} />{toi && <Bui n={10} c="#FFE0A0" o={0.3} />}<Oi k={toi ? 0.45 : 0.22} />{r01(0) < 0 && null}</g>;
};

/* CẬN BA BAN THỜ: ban Cô (trái), khám Tam Tòa (giữa), BAN QUAN ĐỆ TAM (phải, trướng trắng bạc). Lọ huệ ban Quan: heo / nua / tuoi; hai ban kia luôn tươi. Người đứng trước ban x≈0.55 y≈1760 size 760 */
const CBan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), toi = has("dem"), sang = has("sang"), hue = has("heo") ? "heo" : has("nua") ? "nua" : "tuoi";
  return <g><R x={-300} y={-300} w={1680} h={2600} f={TUONG(toi)} k={0} />{sang && <g><Quang x={-60} y={500} r={700} k={0.8} c="#FFF2C8" /><path d="M-300 300 L300 1500 L600 1500 L-300 0Z" fill="#FFF6D8" opacity={0.18} /></g>}{has("trua") && <Quang x={540} y={0} r={900} k={0.7} c="#FFE8A0" />}
    <R x={-300} y={-300} w={1680} h={400} f={toi ? "#2A1A16" : "#5A3A26"} k={0} /><P d="M-60 100 Q540 200 1140 100 V170 Q540 270 -60 170Z" f="#B8181E" w={6} />
    {/* ban Cô */}<Kham x={90} y={1040} s={0.9} ao={["#F08AB0"]} toi={toi} /><R x={-120} y={1040} w={400} h={170} f="#7A2A1E" k={7} /><LoHue x={220} y={1030} s={0.82} kieu="tuoi" />
    {/* khám Tam Tòa */}<Kham x={500} y={980} s={1.2} ao={["#2E9A5A", "#D8262A", "#F4F4F0"]} toi={toi} /><R x={300} y={980} w={420} h={230} f="#8A2A1E" k={7} /><LoHue x={640} y={970} s={0.82} kieu="tuoi" /><DoLe x={420} y={975} s={1.1} toi={toi} />
    {/* ban Quan */}<P d="M740 260 H1300 V1050 H740Z" f={toi ? "#B8C0CC" : "#EEF2F6"} w={7} />{[380, 500, 620, 740].map((y) => <path key={y} d={`M750 ${y} q30 -20 60 0 q30 20 60 0 q30 -20 60 0 q30 20 60 0 q30 -20 60 0`} stroke="#9AAEC4" strokeWidth={5} fill="none" />)}<Kham x={950} y={1050} s={0.8} ao={["#F8F8F4"]} toi={toi} /><R x={760} y={1050} w={420} h={170} f="#E4E8EE" k={7} /><path d="M770 1090 H1170" stroke="#9AAEC4" strokeWidth={6} />
    <LoHue x={880} y={1040} s={1.5} kieu={hue} />{hue !== "tuoi" && <g>{[0, 1, 2].map((i) => <path key={i} d={`M${830 + i * 30} 1050 q6 6 2 14`} stroke="#C8BC90" strokeWidth={6} fill="none" />)}</g>}{toi && hue === "tuoi" && <Quang x={860} y={850} r={260} k={0.45} c="#F4F8FF" />}
    <R x={-300} y={1210} w={1680} h={1100} f={SAN(toi)} k={7} />{[1300, 1450, 1650, 1900].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#3A201C" : "#6E4434"} strokeWidth={4} />)}
    <Khoi x={420} y={900} h={420} o={0.3} />{toi && <BongDen x={700} y={60} day={60} />}<Oi k={toi ? 0.5 : 0.22} /></g>;
};

export const DIEN_BG: Record<string, BgTap> = {
  quyenTienDien: { label: "Điện đền Vạn Thủy nhìn thẳng lên ba ban (Quan Đệ Tam bên phải, trướng trắng); chiếu đỏ giữa, cột son hai mép. Người trên chiếu y≈1560 size 800; người nép cột phải x≈0.82", variants: { sang: "ban ngày (mặc định đêm)", dam: "khách ngồi hai bên", dt: "(với dam) người giơ điện thoại quay", ngac: "(với dam) khách sững sờ", hau: "hầu dâng hai bên chiếu, cung văn trái", mam: "mâm lộc bọc giấy bóng giữa chiếu", heo: "huệ ban Quan héo" }, render: (v) => <CDien variant={v} /> },
  quyenTienNgang: { label: "Nhìn ngang điện về cửa lớn mở, ngoài sân là bạt ảnh trao quà dưới đèn; cột son bên trái (người nép cột x≈0.2 y≈1700)", variants: { sang: "ban ngày", dong: "người ngồi chiếu tiền cảnh, người ngoài sân", ngac: "(với dong) sững sờ", dt: "điện thoại livestream nằm ngửa trên chiếu, màn sáng" }, render: (v) => <CNgang variant={v} /> },
  quyenTienBan: { label: "Cận ba ban thờ: ban Cô, khám Tam Tòa, BAN QUAN ĐỆ TAM (trướng trắng bạc) với lọ huệ trắng; người đứng trước ban x≈0.55 y≈1760", variants: { sang: "sáng sớm, nắng xiên", trua: "trưa", dem: "đêm", heo: "huệ ban Quan héo", nua: "nửa bó tươi lại", tuoi: "tươi cả bó" }, render: (v) => <CBan variant={v} /> },
};
