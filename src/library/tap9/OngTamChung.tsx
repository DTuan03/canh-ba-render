import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas, CayNhan } from "./KieuDungChung";
import { Trau } from "./NoThanhNgoai";
import { DienThoai, Ruong, Suong, XomXa } from "./XayMoChung";
import { BAC, BAC_S, L, len, TRANG, TRANG_D, useUid, vach, type P2 } from "./OngTamNguoi";

/* Đồ vật dùng chung tập "Ông Tám cày ruộng hầu Quan lớn" (ong-tam-cay-ruong). Gốc tọa độ ghi ở từng món.
 * KIẾM GỖ tập múa: lưỡi gỗ xoan nhạt có vân, chuôi quấn vải đỏ bạc màu, tua vải cũ; không ánh thép (vật chứng: rơi ở sân → cắm bờ ruộng → thành cái cày trên chiếu).
 * CÁI CÀY chìa vôi: lưỡi sắt đen, thân gỗ cong, tay cầm (nạng cày), bắp cày dài tới ách trâu. CON TRÂU lấy từ NoThanhNgoai.
 * RUỘNG THÁNH: ba sào sát chân tường đền, bờ cỏ, bùn lật đen bóng (luống cày), các mùa: cày ải, lúa xanh, lúa chín, gốc rạ, lụt.
 * ĐỀN LÀNG Thái Bình (dựng): tường vôi trắng ngà rêu chân, mái ngói ta xám rêu, cột gỗ sẫm, cổng hai trụ vôi; ban Quan Đệ Tam màu trắng bạc (Thoải phủ), chóe nước, nến.
 * ĐÀN NGUYỆT, PHÁCH TRE, THÚNG GẠO, NẮM GẠO, ĐÈN PIN, ĐIỆN THOẠI (màn hình clip "ông Tám múa võ", không logo).
 * Bảng màu tập: bùn đen bóng, lúa xanh non / vàng chín, trời Thái Bình xanh xám nhạt; đền trắng ngà + ngói rêu + gỗ sẫm; áo trắng thêu rồng bạc là điểm nhấn; đêm trăng xanh lạnh, canh hầu nến vàng ấm. */
export { Chieu, Chu, DaiToi, DienThoai, Nen, Nen1, Oi, Quang, R, r01, Ruong, Suong, Trau, Troi, useHas, XomXa, CayNhan };
export const FONT = "Be Vietnam Pro, sans-serif";
export const VOI = "#EFE9DA", VOI_D = "#D4CCB8", REU = "#7A8A66", NGOI = "#6E6A62", NGOI_D = "#4A4740", GO = "#4A2E1E", GO_S = "#6E4A32", GACH = "#B8705A", GACH_D = "#8E5240", BUN = "#4A3A30", BUN_S = "#5A4A3E", LUA = "#5E9A3A", LUA_S = "#9ACB5A", CHIN = "#D8B040";
const WW = 1080, HH = 1920;

/* ---------- kiếm gỗ ---------- */
/** KIẾM GỖ tập múa: gốc = chuôi (chỗ tay cầm), mũi hướng xuống khi r = 0; dài lưỡi 520 (s = 1). bun: mũi dính bùn (0..1 phần lưỡi) · uot: lưỡi ướt bóng */
export const KiemGo: React.FC<{ x: number; y: number; s?: number; r?: number; bun?: number; uot?: boolean }> = ({ x, y, s = 1, r = 0, bun = 0, uot }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-15 40 L0 560 L15 40Z" fill="#C8A26C" stroke={L} strokeWidth={5} /><path d="M-5 60 Q-2 300 0 530 M6 70 Q8 300 4 500" stroke="#A8825A" strokeWidth={2.4} fill="none" opacity={0.8} />
    {uot && <path d="M-3 70 L-1 500" stroke="#FFF" strokeWidth={3} opacity={0.5} />}
    {bun > 0 && <path d={`M${-15 + 14 * (1 - bun)} ${560 - 520 * bun} L0 560 L${15 - 14 * (1 - bun)} ${560 - 520 * bun}Z`} fill="#2E2420" stroke={L} strokeWidth={3} />}
    <path d="M-44 28 H44 L36 46 H-36Z" fill="#8A6A3A" stroke={L} strokeWidth={5} /><rect x={-11} y={-70} width={22} height={98} rx={6} fill="#A83A2E" stroke={L} strokeWidth={4} />{[-58, -40, -22, -4, 14].map((yy) => <path key={yy} d={`M-11 ${yy} l22 8`} stroke="#6A1E18" strokeWidth={2.4} />)}
    <circle cy={-78} r={13} fill="#8A6A3A" stroke={L} strokeWidth={4} /><path d={`M0 -70 q${-14 + Math.sin(f / 6) * 5} 40 ${-5 + Math.sin(f / 6) * 8} 80`} stroke="#B8484A" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />
  </g>;
};

/* ---------- cái cày, trâu ---------- */
/** CÁI CÀY chìa vôi, trâu kéo về bên PHẢI: gốc = lưỡi cày chạm đất. Tay cầm (nạng cày) ở (-190,-330), bắp cày chạy lên tới ách ở (460,-330). lat: trâu kéo về bên trái */
export const CaiCay: React.FC<{ x: number; y: number; s?: number; lat?: boolean; bun?: boolean }> = ({ x, y, s = 1, lat, bun }) => (
  <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    {bun && <path d="M-60 0 Q-120 -40 -200 -10 Q-130 20 -60 0Z" fill={BUN} stroke={L} strokeWidth={4} />}
    {/* bắp cày dài */}<path d="M-20 -200 Q300 -300 820 -250" stroke={L} strokeWidth={22} fill="none" /><path d="M-20 -200 Q300 -300 820 -250" stroke="#7A5634" strokeWidth={13} fill="none" />
    {/* thân cày cong lên tay cầm */}<path d="M0 0 Q-40 -120 -100 -220 Q-150 -290 -190 -330" stroke={L} strokeWidth={30} fill="none" /><path d="M0 0 Q-40 -120 -100 -220 Q-150 -290 -190 -330" stroke="#8A6238" strokeWidth={20} fill="none" />
    {/* nạng cày (tay cầm ngang) */}<path d="M-230 -336 L-150 -330" stroke={L} strokeWidth={22} /><path d="M-230 -336 L-150 -330" stroke="#A8784A" strokeWidth={13} />
    {/* diệp + lưỡi cày sắt */}<path d="M-16 -8 Q40 -70 110 -60 Q60 -20 30 2Z" fill="#3A3A3E" stroke={L} strokeWidth={5} /><path d="M-30 4 L70 -2 L40 14 H-20Z" fill="#2A2A2E" stroke={L} strokeWidth={5} /><path d="M-6 -40 Q30 -60 80 -56" stroke="#8A8A90" strokeWidth={3} fill="none" />
    {/* then chốt */}<path d="M-30 -160 L-70 -180" stroke={L} strokeWidth={10} />
  </g>
);
/** ÁCH trâu trên cổ: gốc = giữa cổ trâu */
export const Ach: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round"><path d="M-70 10 Q0 -60 70 10" stroke={L} strokeWidth={20} fill="none" /><path d="M-70 10 Q0 -60 70 10" stroke="#9A7A4A" strokeWidth={12} fill="none" /><path d="M-70 10 v40 M70 10 v40" stroke="#6A4A2A" strokeWidth={8} /></g>;
/** TRÂU + CÀY + chỗ tay người cày: trâu đi về bên phải (lat: bên trái). Gốc = đất dưới lưỡi cày. Trả về bằng children. tay: toạ độ nạng cày (khung) để đặt tay rối */
export const TrauCay: React.FC<{ x: number; y: number; s?: number; lat?: boolean; di?: boolean; bun?: boolean }> = ({ x, y, s = 1, lat, di, bun }) => {
  const k = lat ? -1 : 1;
  return <g>
    <Trau x={x + k * 600 * s} y={y - 20 * s} s={0.68 * s} lat={lat} di={di} />
    <Ach x={x + k * 824 * s} y={y - 240 * s} s={s * 0.9} />
    <CaiCay x={x} y={y} s={s} lat={lat} bun={bun} />
  </g>;
};
/** điểm tay cầm nạng cày của TrauCay (khung) */
export const tayCay = (x: number, y: number, s = 1, lat?: boolean): [P2, P2] => { const k = lat ? -1 : 1; return [[x - k * 225 * s, y - 336 * s], [x - k * 160 * s, y - 330 * s]]; };

/* ---------- luống cày, bờ ruộng ---------- */
/** LUỐNG CÀY bùn lật đen bóng nhìn gần: các gờ bùn chạy chéo, ánh ướt. y0 = chân trời ruộng, dem: đêm trăng (ánh lạnh) */
export const LuongCay: React.FC<{ y0: number; y1?: number; dem?: boolean; n?: number; nghieng?: number }> = ({ y0, y1 = 2300, dem, n = 11, nghieng = 0 }) => (
  <g strokeLinejoin="round">
    <path d={`M-300 ${y0} H1380 V${y1} H-300Z`} fill={dem ? "#2C2C3A" : BUN} />
    {vach(n).map((_, i) => { const u = Math.pow((i + 1) / n, 1.6), yy = y0 + u * (y1 - y0), h = 10 + u * 90, c = dem ? ["#2A2A36", "#3E3E4E"] : [BUN_S, "#6E5A48"]; return <g key={i}><path d={`M-300 ${yy + nghieng * (i - n / 2)} Q200 ${yy - h * 0.5} 540 ${yy} Q900 ${yy + h * 0.4} 1380 ${yy - 8}`} stroke={c[0]} strokeWidth={h} fill="none" opacity={0.9} /><path d={`M-300 ${yy - h * 0.3 + nghieng * (i - n / 2)} Q200 ${yy - h * 0.8} 540 ${yy - h * 0.3} Q900 ${yy + h * 0.1} 1380 ${yy - h * 0.35}`} stroke={dem ? "#8A9ABC" : "#8E7A66"} strokeWidth={Math.max(2, h * 0.14)} fill="none" opacity={dem ? 0.5 : 0.55} /></g>; })}
    {vach(24).map((_, i) => { const t = r01(i, 7), yy = y0 + Math.pow(t, 1.6) * (y1 - y0); return <ellipse key={i} cx={r01(i, 8) * 1500 - 200} cy={yy} rx={12 + t * 50} ry={3 + t * 10} fill={dem ? "#C8D8F0" : "#FFF"} opacity={(dem ? 0.28 : 0.16) * (0.5 + t)} />; })}
  </g>
);
/** BỜ RUỘNG cỏ: dải cỏ nằm ngang ở y, bề dày h */
export const BoRuong: React.FC<{ y: number; h?: number; dem?: boolean; x0?: number; x1?: number }> = ({ y, h = 60, dem, x0 = -300, x1 = 1380 }) => { const f = useCurrentFrame(); return <g strokeLinejoin="round"><path d={`M${x0} ${y} Q${(x0 + x1) / 2} ${y - 14} ${x1} ${y + 6} V${y + h} H${x0}Z`} fill={dem ? "#2A3A2A" : "#6A8A3A"} stroke={L} strokeWidth={5} />{vach(40).map((_, i) => { const x = x0 + ((i / 40) * (x1 - x0)) + r01(i, 2) * 30, l = Math.sin(f / 18 + i) * 4; return <path key={i} d={`M${x} ${y + 4} q${l} -14 ${l * 2} -${18 + r01(i, 3) * 22}`} stroke={dem ? "#3E5A3A" : "#8AB84A"} strokeWidth={3} fill="none" />; })}</g>; };
/** NƯỚC LỤT ngập ruộng: mặt nước đục, gợn, cỏ dại ló; y0 chân trời */
export const Lut: React.FC<{ y0: number; y1?: number; co?: boolean }> = ({ y0, y1 = 2300, co = true }) => { const f = useCurrentFrame(), id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A8A74" /><stop offset="1" stopColor="#5E5A48" /></linearGradient></defs><path d={`M-300 ${y0} H1380 V${y1} H-300Z`} fill={`url(#${id})`} />{vach(18).map((_, i) => { const t = r01(i, 4), yy = y0 + Math.pow(t, 1.5) * (y1 - y0); return <path key={i} d={`M${r01(i, 5) * 1400 - 300 + Math.sin(f / 20 + i) * 10} ${yy} q40 -6 80 0 q40 6 80 0`} stroke="#C8C8B0" strokeWidth={2 + t * 3} fill="none" opacity={0.5} />; })}{co && vach(14).map((_, i) => { const t = r01(i, 6), yy = y0 + Math.pow(t, 1.5) * (y1 - y0), x = r01(i, 9) * 1400 - 300; return <path key={i} d={`M${x} ${yy} q-6 -${20 + t * 40} -2 -${30 + t * 60} M${x + 10} ${yy} q6 -${20 + t * 30} 2 -${26 + t * 50}`} stroke="#5A6A3A" strokeWidth={3 + t * 2} fill="none" />; })}</g>; };

/* ---------- đền làng ---------- */
/** CỔNG ĐỀN LÀNG: hai trụ vôi trắng ngà rêu chân, mái ngói nhỏ xám rêu trên trụ, cánh cửa gỗ sẫm. gốc = giữa chân cổng, rộng ~520·s. mo: cửa mở (0..1) · dem */
export const CongDen: React.FC<{ x: number; y: number; s?: number; mo?: number; dem?: boolean; khoa?: boolean }> = ({ x, y, s = 1, mo = 0, dem, khoa }) => {
  const voi = dem ? "#5A5868" : VOI, voiD = dem ? "#3E3C4C" : VOI_D, ngoi = dem ? "#44445A" : NGOI;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((q) => <g key={q}><rect x={q * 260 - 56} y={-620} width={112} height={620} fill={voi} stroke={L} strokeWidth={7} /><path d={`M${q * 260 - 56} -80 H${q * 260 + 56} V0 H${q * 260 - 56}Z`} fill={REU} opacity={0.5} /><rect x={q * 260 - 40} y={-560} width={80} height={380} fill="none" stroke={voiD} strokeWidth={5} /><path d={`M${q * 260 - 74} -620 H${q * 260 + 74} L${q * 260 + 60} -690 H${q * 260 - 60}Z`} fill={ngoi} stroke={L} strokeWidth={6} /><path d={`M${q * 260 - 74} -620 q-14 -14 -10 -40 M${q * 260 + 74} -620 q14 -14 10 -40`} stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" /><path d={`M${q * 260} -690 l0 -30`} stroke={L} strokeWidth={8} strokeLinecap="round" /></g>)}
    {/* mái ngang trên cổng */}<path d="M-330 -600 Q0 -640 330 -600 L340 -560 Q0 -600 -340 -560Z" fill={ngoi} stroke={L} strokeWidth={6} />{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 55} -600 l-4 36`} stroke={NGOI_D} strokeWidth={3} />)}
    {/* cánh cửa gỗ sẫm */}{[-1, 1].map((q) => <path key={q} d={`M${q * 204} 0 V-540 L${q * (204 - 190 * (1 - mo) - 20 * mo)} ${-540 + 30 * mo} V${-10 * mo}Z`} fill={dem ? "#3E3028" : GO} stroke={L} strokeWidth={6} />)}
    {mo < 0.1 && <g>{vach(5).map((_, i) => <path key={i} d={`M-180 ${-480 + i * 100} H180`} stroke={GO_S} strokeWidth={4} opacity={0.6} />)}<circle cx={-40} cy={-270} r={12} fill="#8A7A3A" stroke={L} strokeWidth={3} /><circle cx={40} cy={-270} r={12} fill="#8A7A3A" stroke={L} strokeWidth={3} />{khoa && <g><path d="M-40 -270 H40" stroke="#5A5A60" strokeWidth={8} /><rect x={-14} y={-262} width={28} height={30} rx={4} fill="#8A8A90" stroke={L} strokeWidth={3} /></g>}</g>}
    {mo >= 0.1 && <path d="M-180 0 V-540 H180 V0Z" fill={dem ? "#3A2E24" : "#C8B890"} opacity={0.55} />}
  </g>;
};
/** TƯỜNG ĐỀN vôi trắng ngà rêu chân chạy ngang, mái đền ló sau tường, cây nhãn: y = chân tường, h cao, x0..x1 */
export const TuongDen: React.FC<{ y: number; h?: number; x0?: number; x1?: number; dem?: boolean; mai?: boolean }> = ({ y, h = 260, x0 = -300, x1 = 1380, dem, mai = true }) => <g strokeLinejoin="round">
  {mai && <g><rect x={x0} y={y - h - 46} width={x1 - x0} height={50} fill={dem ? "#3A3A4C" : NGOI_D} /><path d={`M${x0 + 200} ${y - h - 40} Q${(x0 + x1) / 2} ${y - h - 90} ${x1 - 200} ${y - h - 40} L${x1 - 260} ${y - h - 250} Q${(x0 + x1) / 2} ${y - h - 300} ${x0 + 260} ${y - h - 250}Z`} fill={dem ? "#44445A" : NGOI} stroke={L} strokeWidth={6} />{vach(16).map((_, i) => <path key={i} d={`M${x0 + 280 + i * ((x1 - x0 - 560) / 16)} ${y - h - 250} L${x0 + 220 + i * ((x1 - x0 - 440) / 16)} ${y - h - 48}`} stroke={NGOI_D} strokeWidth={4} opacity={0.7} />)}<path d={`M${x0 + 200} ${y - h - 40} q-20 -14 -18 -46 M${x1 - 200} ${y - h - 40} q20 -14 18 -46`} stroke={L} strokeWidth={12} fill="none" strokeLinecap="round" /><path d={`M${x0 + 260} ${y - h - 250} Q${(x0 + x1) / 2} ${y - h - 300} ${x1 - 260} ${y - h - 250}`} stroke={dem ? "#3A3A44" : "#8A8A80"} strokeWidth={10} fill="none" /></g>}
  <rect x={x0} y={y - h} width={x1 - x0} height={h} fill={dem ? "#6A6878" : VOI} stroke={L} strokeWidth={6} />
  <path d={`M${x0} ${y - h} H${x1} V${y - h + 30} H${x0}Z`} fill={dem ? "#44445A" : NGOI} stroke={L} strokeWidth={4} />
  <path d={`M${x0} ${y - 70} Q${(x0 + x1) / 2} ${y - 110} ${x1} ${y - 60} V${y} H${x0}Z`} fill={REU} opacity={dem ? 0.3 : 0.55} />
  {vach(12).map((_, i) => <ellipse key={i} cx={x0 + r01(i, 3) * (x1 - x0)} cy={y - 30 - r01(i, 4) * 120} rx={20 + r01(i, 5) * 40} ry={8 + r01(i, 6) * 16} fill={REU} opacity={0.35} />)}
  {vach(5).map((_, i) => <path key={i} d={`M${x0 + 100 + i * ((x1 - x0) / 5)} ${y - h + 40} l${10 + r01(i, 2) * 30} ${60 + r01(i, 3) * 80}`} stroke={VOI_D} strokeWidth={3} opacity={0.6} />)}
</g>;
/** ĐỀN NHÌN TỪ SÂN: ba gian, cột gỗ sẫm, tường vôi trắng ngà, mái ngói xám rêu cong, hiên gạch; x0 = mép trái, s = cỡ, rộng 1000. g = giờ; den: đèn nến sáng bên trong; cuaMo: cửa mở */
export const DenNgoai: React.FC<{ x0?: number; y0?: number; s?: number; g?: "ngay" | "chieu" | "toi" | "dem" | "som"; cuaMo?: boolean; den?: boolean }> = ({ x0 = 0, y0 = 0, s = 1, g = "ngay", cuaMo = true, den }) => {
  const dem = g === "dem" || g === "toi", voi = dem ? "#5A5868" : VOI, ngoi = dem ? "#44445A" : NGOI;
  return <g transform={`translate(${x0} ${y0}) scale(${s})`} strokeLinejoin="round">
    <rect x={0} y={420} width={1000} height={540} fill={voi} stroke={L} strokeWidth={6} /><path d="M0 900 Q500 870 1000 900 V960 H0Z" fill={REU} opacity={0.4} />
    {/* mái cong */}<path d="M-90 440 Q500 400 1090 440 L980 240 Q500 200 20 240Z" fill={ngoi} stroke={L} strokeWidth={6} />{vach(16).map((_, i) => <path key={i} d={`M${50 + i * 58} 244 L${-50 + i * 72} 430`} stroke={NGOI_D} strokeWidth={4} opacity={0.7} />)}<path d="M-90 440 q-26 -20 -30 -60 M1090 440 q26 -20 30 -60" stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M20 240 Q500 210 980 240" stroke={dem ? "#3A3A44" : "#8E8E84"} strokeWidth={10} fill="none" /><path d="M460 206 Q500 170 540 206Z" fill={dem ? "#3A3A44" : "#8E8E84"} stroke={L} strokeWidth={5} />
    {/* cột, cửa ba gian */}{[40, 330, 640, 930].map((c) => <rect key={c} x={c} y={420} width={34} height={540} fill={dem ? "#1E1612" : GO} stroke={L} strokeWidth={5} />)}
    {[110, 400, 710].map((c, i) => <g key={c}>{cuaMo ? <g><rect x={c} y={560} width={190} height={400} fill={den ? "#E8A860" : dem ? "#1A1416" : "#5A4A3A"} stroke={L} strokeWidth={5} />{den && <Quang x={c + 95} y={760} r={240} k={0.5} c="#FFB050" />}{i === 1 && <g><path d={`M${c + 30} 700 H${c + 160} V740 H${c + 30}Z`} fill="#8A3A2E" stroke={L} strokeWidth={3} /><path d={`M${c + 60} 660 V700 M${c + 95} 650 V700 M${c + 130} 660 V700`} stroke="#E8E4DA" strokeWidth={6} />{den && <Nen1 x={c + 95} y={700} s={0.5} />}</g>}{[0, 1].map((q) => <path key={q} d={`M${c + q * 190} 560 L${c + q * 190 + (q ? 40 : -40)} 540 V940 L${c + q * 190} 960Z`} fill={dem ? "#2A1E18" : GO} stroke={L} strokeWidth={4} />)}</g> : <g><rect x={c} y={560} width={190} height={400} fill={dem ? "#2A1E18" : GO} stroke={L} strokeWidth={5} />{vach(4).map((_, k) => <path key={k} d={`M${c + 10} ${600 + k * 90} H${c + 180}`} stroke={GO_S} strokeWidth={3} opacity={0.6} />)}</g>}</g>)}
    {/* hiên gạch, bậc */}<rect x={-40} y={960} width={1080} height={44} fill={dem ? "#3A2E2A" : GACH} stroke={L} strokeWidth={5} /><rect x={-60} y={1004} width={1120} height={30} fill={dem ? "#2E2622" : GACH_D} stroke={L} strokeWidth={4} />{vach(10).map((_, i) => <path key={i} d={`M${60 + i * 100} 960 V1004`} stroke={L} strokeOpacity={0.25} strokeWidth={3} />)}
  </g>;
};
/** SÂN GẠCH đền: nền gạch đỏ bạc màu nghiêng, mạch vữa, rêu; y = mép trên sân (sau hiên) */
export const SanGach: React.FC<{ y: number; dem?: boolean; x0?: number; x1?: number }> = ({ y, dem, x0 = -300, x1 = 1380 }) => <g><rect x={x0} y={y} width={x1 - x0} height={2400 - y} fill={dem ? "#3A2E2C" : "#C8907A"} />{vach(13).map((_, i) => { const yy = y + Math.pow(i / 12, 1.7) * (2400 - y); return <path key={i} d={`M${x0} ${yy} H${x1}`} stroke={dem ? "#2A2220" : "#A06E58"} strokeWidth={3 + i * 0.5} opacity={0.8} />; })}{vach(9).map((_, i) => { const t = (i + 0.5) / 9; return <path key={`v${i}`} d={`M${540 + (t - 0.5) * 900} ${y} L${540 + (t - 0.5) * 2200} 2400`} stroke={dem ? "#2A2220" : "#A06E58"} strokeWidth={3} opacity={0.6} />; })}{vach(10).map((_, i) => <ellipse key={`r${i}`} cx={r01(i, 11) * 1300 - 100} cy={y + 60 + r01(i, 12) * 900} rx={30 + r01(i, 13) * 60} ry={8 + r01(i, 14) * 12} fill={REU} opacity={dem ? 0.2 : 0.35} />)}</g>;

/* ---------- trong đền ---------- */
/** BAN QUAN ĐỆ TAM (Thoải phủ): ban gỗ sẫm, khám son, tranh Quan áo trắng khăn xếp trắng (mặt nhỏ không rõ nét), hai chóe nước, nến đỏ, bát hương, thúng gạo lộc. gốc = giữa mép trước mặt ban, rộng ~900·s */
export const BanQuan: React.FC<{ x: number; y: number; s?: number; gao?: boolean }> = ({ x, y, s = 1, gao }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-460} y={-900} width={920} height={900} fill={GO} stroke={L} strokeWidth={6} />{vach(9).map((_, i) => <path key={i} d={`M${-440 + i * 110} -880 V-20`} stroke="#3A2214" strokeWidth={6} />)}
    {/* khám son, tranh Quan áo trắng */}
    <g transform="translate(0 -380)"><path d="M-210 0 V-430 Q0 -510 210 -430 V0Z" fill="#8A1E16" stroke={L} strokeWidth={6} /><rect x={-160} y={-410} width={320} height={390} fill="#1E2E4A" stroke="#C8A040" strokeWidth={6} /><ellipse cx={0} cy={-260} rx={110} ry={120} fill="#B8D0E8" opacity={0.25} />
      {vach(4).map((_, i) => <path key={i} d={`M-140 ${-60 + i * 12} q20 -10 40 0 q20 -10 40 0 q20 -10 40 0 q20 -10 40 0 q20 -10 40 0 q20 -10 40 0`} stroke={BAC_S} strokeWidth={2.4} fill="none" opacity={0.5} />)}
      <path d="M-100 -30 Q-104 -150 -56 -180 Q0 -206 56 -180 Q104 -150 100 -30Z" fill={TRANG} stroke={L} strokeWidth={3} /><path d="M-56 -180 Q0 -140 56 -180" stroke={BAC} strokeWidth={4} fill="none" /><path d="M-30 -60 Q-10 -110 20 -100 Q40 -90 30 -130" stroke={BAC} strokeWidth={4} fill="none" /><circle cx={0} cy={-222} r={34} fill="#E2B892" stroke={L} strokeWidth={2.4} /><path d="M-38 -236 Q-36 -276 0 -278 Q36 -276 38 -236 Q0 -252 -38 -236Z" fill={TRANG} stroke={L} strokeWidth={2.4} /><path d="M-36 -248 Q0 -262 36 -248" stroke={TRANG_D} strokeWidth={2.4} fill="none" /></g>
    <path d="M-500 -60 H500 L480 0 H-480Z" fill="#8A1E16" stroke={L} strokeWidth={6} /><rect x={-500} y={-110} width={1000} height={50} fill="#C8A040" stroke={L} strokeWidth={5} />
    {/* bát hương, khói */}<g transform="translate(0 -110)"><path d="M-60 0 Q-66 -70 0 -72 Q66 -70 60 0Z" fill="#B8862E" stroke={L} strokeWidth={4} />{[-16, 0, 16].map((c, i) => <g key={c}><path d={`M${c} -72 V-150`} stroke="#B8282A" strokeWidth={4} /><circle cx={c} cy={-152} r={4} fill="#FF6A3A" /><path d={`M${c} -156 q${Math.sin(f / 14 + i) * 16} -50 ${Math.sin(f / 20 + i) * 8} -110`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} /></g>)}</g>
    {/* hai chóe nước men trắng xanh */}{[-380, 380].map((c) => <g key={c} transform={`translate(${c} -110)`}><path d="M-50 0 Q-70 -60 -56 -130 Q-40 -200 0 -210 Q40 -200 56 -130 Q70 -60 50 0Z" fill="#E8F0F4" stroke={L} strokeWidth={4} /><path d="M-40 -150 q20 -8 40 0 q20 -8 40 0 M-44 -100 q22 -8 44 0 q22 -8 44 0" stroke="#3A6AA8" strokeWidth={3} fill="none" /><path d="M-30 -210 H30 V-224 H-30Z" fill="#3A6AA8" stroke={L} strokeWidth={3} /></g>)}
    {[-220, 220].map((c) => <Nen1 key={c} x={c} y={-110} s={0.9} />)}
    {gao && <ThungGao x={0} y={-6} s={0.6} />}
    <Quang x={0} y={-500} r={700} k={0.3} c="#FFC070" />
  </g>;
};
/** GIAN ĐỀN nhìn thẳng ban: tường vôi trắng ngà, cột gỗ sẫm, hoành phi gỗ trơn, ban Quan, chiếu cói, nền gạch đỏ; toi: tối */
export const GianDen: React.FC<{ toi?: boolean; gao?: boolean; chieu?: boolean }> = ({ toi, gao, chieu = true }) => <g strokeLinejoin="round">
  <rect x={-300} y={-300} width={1680} height={1700} fill={toi ? "#5A5450" : VOI} />{[-200, 1280].map((c) => <rect key={c} x={c - 30} y={-300} width={60} height={1500} fill={GO} stroke={L} strokeWidth={5} />)}
  {[60, 1020].map((c) => <rect key={c} x={c - 26} y={100} width={52} height={1100} fill={GO} stroke={L} strokeWidth={5} />)}
  <path d="M-300 -60 H1380" stroke={GO} strokeWidth={40} /><rect x={200} y={0} width={680} height={110} rx={8} fill="#5A2E1A" stroke="#C8A040" strokeWidth={6} /><path d="M240 30 H840 M240 80 H840" stroke="#C8A040" strokeWidth={3} opacity={0.5} />
  {[[-40, 300], [1060, 300]].map(([c, yy]) => <g key={c}><path d={`M${c} ${yy} V${yy + 500}`} stroke="#B8282A" strokeWidth={60} /><path d={`M${c} ${yy} V${yy + 500}`} stroke="#C8A040" strokeWidth={6} strokeDasharray="30 60" /></g>)}
  <BanQuan x={540} y={1150} s={0.82} gao={gao} />
  <path d="M-300 1150 H1380 V2300 H-300Z" fill="#9A5A3A" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1180 + i * i * 10} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
  {chieu && <Chieu q={[[220, 1190], [860, 1190], [1100, 1720], [-20, 1720]]} n={16} v="#B8302A" c="#E2C884" />}
  <Quang x={540} y={900} r={900} k={0.25} c="#FFB060" />
</g>;

/* ---------- đồ nhỏ ---------- */
/** đàn nguyệt: gốc = tâm bầu */
export const DanNguyet: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><circle r={60} fill="#B8742E" stroke={L} strokeWidth={5} /><circle r={14} fill="#3A2210" /><rect x={-10} y={-260} width={20} height={210} fill="#6A3A1A" stroke={L} strokeWidth={4} /><path d="M-4 -250 V40 M4 -250 V40" stroke="#E8E2D2" strokeWidth={1.6} />{[-240, -220].map((yy) => <path key={yy} d={`M-18 ${yy} H18`} stroke="#E8C24A" strokeWidth={4} />)}</g>;
/** phách tre + hai dùi: gốc = tâm bản phách */
export const Phach: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-90} y={-14} width={180} height={28} rx={8} fill="#C8A86A" stroke={L} strokeWidth={4} /><path d="M-70 0 H70" stroke="#8A6A3A" strokeWidth={2} /><path d="M-30 -20 L30 -70 M10 -20 L60 -72" stroke="#6A4A2A" strokeWidth={8} strokeLinecap="round" /></g>;
/** thúng gạo đầy: gốc = đáy thúng, rộng 320·s */
export const ThungGao: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-160 -120 L-130 0 H130 L160 -120Z" fill="#C8A86A" stroke={L} strokeWidth={5} />{vach(6).map((_, i) => <path key={i} d={`M${-150 + i * 4} ${-100 + i * 18} H${150 - i * 4}`} stroke="#9A7A4A" strokeWidth={3} opacity={0.6} />)}<ellipse cy={-120} rx={160} ry={40} fill="#A8884A" stroke={L} strokeWidth={5} /><ellipse cy={-128} rx={140} ry={30} fill="#F6F2E8" stroke="#D8D0C0" strokeWidth={3} />{vach(30).map((_, i) => <ellipse key={i} cx={(r01(i, 2) - 0.5) * 240} cy={-128 + (r01(i, 3) - 0.5) * 40} rx={4} ry={2} fill="#FFF" opacity={0.8} />)}</g>;
/** nắm gạo trắng trong lòng bàn tay mở (nhìn từ trên): gốc = giữa lòng bàn tay */
export const NamGao: React.FC<{ x: number; y: number; s?: number; r?: number; da: string; ao?: string; it?: boolean }> = ({ x, y, s = 1, r = 0, da, ao = "#5A4A5E", it }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-90 180 L-110 500 H110 L90 180Z" fill={ao} stroke={L} strokeWidth={7} /><path d="M-90 30 Q-110 -60 -60 -120 Q-30 -170 0 -150 Q30 -170 60 -120 Q110 -60 90 30 Q100 150 0 190 Q-100 150 -90 30Z" fill={da} stroke={L} strokeWidth={7} />{[-66, -30, 6, 42].map((c, i) => <path key={c} d={`M${c} -100 Q${c + 8} -60 ${c + 16} -30`} stroke="#000" strokeOpacity={0.18} strokeWidth={5} fill="none" />)}<path d="M-100 20 Q-150 -20 -130 -70 Q-110 -90 -90 -60" fill={da} stroke={L} strokeWidth={7} />{!it && <ellipse cy={20} rx={64} ry={48} fill="#F6F2E8" stroke="#D8D0C0" strokeWidth={3} />}{vach(it ? 10 : 36).map((_, i) => <ellipse key={i} cx={(r01(i, 2) - 0.5) * (it ? 60 : 120)} cy={20 + (r01(i, 3) - 0.5) * (it ? 40 : 80)} rx={5} ry={2.6} fill="#FFF" stroke="#D8D0C0" strokeWidth={1} transform={`rotate(${r01(i, 4) * 180} ${(r01(i, 2) - 0.5) * 120} ${20 + (r01(i, 3) - 0.5) * 80})`} />)}</g>;
/** đèn pin cầm tay: gốc = đuôi đèn, r = hướng chiếu (0 = sang phải), có luồng sáng */
export const DenPin: React.FC<{ x: number; y: number; s?: number; r?: number; dai?: number }> = ({ x, y, s = 1, r = 0, dai = 900 }) => { const id = useUid(); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFF4C8" stopOpacity={0.55} /><stop offset="1" stopColor="#FFF4C8" stopOpacity={0} /></linearGradient></defs><path d={`M80 -26 L${dai} ${-dai * 0.22} V${dai * 0.22} L80 26Z`} fill={`url(#${id})`} /><rect x={-10} y={-18} width={80} height={36} rx={8} fill="#3A4A5A" stroke={L} strokeWidth={4} /><path d="M70 -26 H92 V26 H70Z" fill="#8A9AA8" stroke={L} strokeWidth={4} /><circle cx={92} cy={0} r={16} fill="#FFF8D0" /></g>; };
/** màn hình điện thoại đang quay / xem clip "ông Tám múa võ": vẽ bên trong DienThoai (hệ tọa độ màn hình -160..160 × -330..330). quay: đang quay (chấm đỏ); xem: xem lại (nút play, lượt xem, bình luận) */
export const ManClip: React.FC<{ quay?: boolean; xem?: boolean; luot?: string; children?: React.ReactNode }> = ({ quay, xem, luot = "2,4N lượt xem", children }) => { const f = useCurrentFrame(); return <g>
  <rect x={-160} y={-330} width={320} height={660} rx={20} fill="#C8A080" />{/* sân đền trong clip */}<rect x={-160} y={-330} width={320} height={300} fill="#DCD4C0" /><rect x={-160} y={-40} width={320} height={370} fill="#B8705A" />{vach(6).map((_, i) => <path key={i} d={`M-160 ${-20 + i * 60} H160`} stroke="#9A5A48" strokeWidth={2} />)}
  <g>{children}</g>
  {quay && <g><circle cx={-120} cy={-290} r={10} fill="#E8302A" opacity={0.5 + 0.5 * Math.sin(f / 8)} /><text x={-100} y={-283} fontFamily={FONT} fontSize={20} fontWeight={800} fill="#FFF">REC</text><text x={140} y={-283} fontFamily={FONT} fontSize={20} fontWeight={700} fill="#FFF" textAnchor="end">00:{String(12 + Math.floor(f / 30)).padStart(2, "0")}</text><rect x={-150} y={-320} width={300} height={640} rx={16} fill="none" stroke="#FFF" strokeWidth={2} opacity={0.5} /></g>}
  {xem && <g><rect x={-160} y={120} width={320} height={210} fill="#111" opacity={0.75} /><text x={-140} y={160} fontFamily={FONT} fontSize={22} fontWeight={800} fill="#FFF">ông Tám múa võ 😂</text><text x={-140} y={192} fontFamily={FONT} fontSize={18} fontWeight={600} fill="#CCC">{luot} · 3 tháng trước</text><path d="M-140 220 H140" stroke="#444" strokeWidth={2} /><text x={-140} y={250} fontFamily={FONT} fontSize={17} fontWeight={600} fill="#DDD">cả đền im rồi mới hiểu</text><text x={-140} y={280} fontFamily={FONT} fontSize={17} fontWeight={600} fill="#DDD">ba mươi năm cày ruộng Thánh 🙏</text><text x={-140} y={310} fontFamily={FONT} fontSize={17} fontWeight={600} fill="#DDD">không ai cười nữa</text><circle cx={0} cy={-80} r={40} fill="#000" opacity={0.5} /><path d="M-12 -104 L24 -80 L-12 -56Z" fill="#FFF" /></g>}
</g>; };
/** lọc màu HỒI ỨC (ngả bạc, mờ viền): đè lên cả cảnh */
export const HoiUc: React.FC<{ k?: number }> = ({ k = 0.45 }) => <g><rect x={-300} y={-300} width={1680} height={2600} fill="#B8B4AC" opacity={k} /><Oi k={0.6} c="#2A2420" /></g>;
/** lọc màu GIẤC MƠ trắng đục: sương trắng phủ, viền mờ */
export const Mo: React.FC<{ k?: number }> = ({ k = 0.5 }) => { const f = useCurrentFrame(), id = useUid(); return <g><defs><radialGradient id={id} cx="50%" cy="50%" r="70%"><stop offset="20%" stopColor="#FFF" stopOpacity={k * 0.3} /><stop offset="100%" stopColor="#FFF" stopOpacity={k * 1.3} /></radialGradient></defs><rect x={-300} y={-300} width={1680} height={2600} fill={`url(#${id})`} />{vach(8).map((_, i) => <ellipse key={i} cx={((i * 260 + f * (0.4 + i * 0.1)) % 1800) - 360} cy={200 + i * 230} rx={520} ry={90} fill="#FFF" opacity={0.22} />)}</g>; };
/** đám đông người xem chắp tay / giơ điện thoại: dùng trong Den; vẽ ở từng cảnh */
export const Bong: React.FC<{ x: number; y: number; rx?: number }> = ({ x, y, rx = 70 }) => <ellipse cx={x} cy={y} rx={rx} ry={10} fill="#000" opacity={0.2} />;
export const GioVN = { ngay: "ngay", chieu: "chieu", som: "som", dem: "dem", toi: "toi" } as const;
export const W = WW, H = HH;
export { len, BAC, BAC_S, TRANG, TRANG_D };
