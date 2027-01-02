import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, FONT, Nen, Oi, PhongBi, Quang, r01, Troi, useHas } from "./KieuDungChung";
import { DanNguyet } from "./DatGiaChung";
import { DienThoai } from "./TranVuChung";
import { DO_ONG, DO_ONG_D, KIM, L, len, useUid, vach, type P2 } from "./ThangDamNguoi";

/* Đồ vật dùng chung tập "Cầu thang đâm ban thờ". Gốc tọa độ ghi ở từng món.
 * NHÀ ỐNG HAI TẦNG Ý YÊN (mặt cắt, khung 1080×1920): sàn tầng hai y 840, sàn tầng một y 1640, trần tầng hai y 170.
 *   CẦU THANG CŨ: một vế thẳng mười sáu bậc từ chân trái (x 40) lên phải, đầu thang ra sàn tầng hai ở x ~712 chĩa thẳng vào BAN THỜ BỐ (x 760–1040 trên sàn tầng hai).
 *   CẦU THANG MỚI (quay ngược): vế một từ chân trái (x 110) lên phải tới CHIẾU NGHỈ (y 1240, x 640–1010); vế hai từ chiếu nghỉ quay lên trái, ra sàn tầng hai ở x ~170 (quay lưng lại ban thờ).
 *   Lần một: láng xi măng xám, tay vịn gỗ lim, 8 + 8 bậc. Lần hai: ốp ĐÁ XÁM MUỐI TIÊU bóng, 9 + 8 bậc (thêm một bậc ở chân).
 * BÀN TAY cái Tẹt in xi măng ở góc chiếu nghỉ, cạnh dòng ngày tháng viết bằng mũi bay "28-11-2026". */
export { Chieu, Chu, DaiToi, DanNguyet, DienThoai, FONT, Nen, Oi, PhongBi, Quang, r01, Troi, useHas };

/* ---------- màu ---------- */
export const TUONG = "#EAD9A8", TUONG_D = "#C9B47E", XM = "#A9A69E", XM_D = "#7E7B74", XM_S = "#C8C5BC", XM_UOT = "#6E6A64", LIM = "#6A3820", LIM_D = "#40200E", LIM_S = "#9A5A32";
export const DA = "#D6D6D2", DA_D = "#A8A8A4", DA_S = "#F4F4F0", GACH = "#F2EEE4", GACH_D = "#D8D2C4", BAT = "#2E6AB0", BAT_D = "#1E4A86";
export const SAN2 = 840, SAN1 = 1640, TRAN = 170, CHIEU_Y = 1240;
/** đá muối tiêu: chấm đen trắng lấm tấm trong một ô (x,y,w,h) */
export const MuoiTieu: React.FC<{ x: number; y: number; w: number; h: number; n?: number; i?: number }> = ({ x, y, w, h, n = 10, i = 0 }) => <g>{vach(n).map((_, k) => <circle key={k} cx={x + r01(k + i * 13, 2) * w} cy={y + r01(k + i * 13, 3) * h} r={1.4 + r01(k + i * 13, 4) * 2.2} fill={k % 3 ? "#5A5A5E" : "#2A2A2E"} opacity={0.55} />)}</g>;

/* ---------- cầu thang trong mặt cắt ---------- */
export type ThangKieu = "cu" | "dap" | "khung" | "xm" | "bat" | "da";
/** các điểm mũi bậc của một vế: từ (x0,y0) đi n bậc tới (x1,y1) */
const mui = (x0: number, y0: number, x1: number, y1: number, n: number): P2[] => vach(n + 1).map((_, i) => [x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n]);
/** đường bậc răng cưa: lên thẳng rồi ngang */
const rang = (p: P2[]) => p.slice(1).map((q, i) => `L${p[i][0]} ${q[1]} L${q[0]} ${q[1]}`).join(" ");
/** tay vịn gỗ lim chạy dọc các mũi bậc p, cao h; con tiện ở mỗi bậc */
const TayVin: React.FC<{ p: P2[]; h?: number; toi?: boolean; sang?: number }> = ({ p, h = 120, toi, sang = 0 }) => {
  const a = p[0], b = p[p.length - 1];
  return <g strokeLinecap="round">
    {p.slice(0, -1).map((q, i) => { const m: P2 = [(q[0] + p[i + 1][0]) / 2, p[i + 1][1]]; return <g key={i}><path d={`M${m[0]} ${m[1]} V${m[1] - h + 6}`} stroke={L} strokeWidth={12} /><path d={`M${m[0]} ${m[1]} V${m[1] - h + 6}`} stroke={toi ? LIM_D : LIM_S} strokeWidth={6} /><ellipse cx={m[0]} cy={m[1] - h * 0.5} rx={7} ry={11} fill={toi ? LIM_D : LIM} stroke={L} strokeWidth={2.4} /></g>; })}
    <path d={`M${a[0]} ${a[1] - h} L${b[0]} ${b[1] - h}`} stroke={L} strokeWidth={24} /><path d={`M${a[0]} ${a[1] - h} L${b[0]} ${b[1] - h}`} stroke={toi ? LIM_D : LIM} strokeWidth={16} /><path d={`M${a[0]} ${a[1] - h - 4} L${b[0]} ${b[1] - h - 4}`} stroke={LIM_S} strokeWidth={4} opacity={0.6 + sang} />
    {[a, b].map((q, i) => <g key={i}><rect x={q[0] - 14} y={q[1] - h - 20} width={28} height={h + 20} fill={toi ? LIM_D : LIM} stroke={L} strokeWidth={4} /><circle cx={q[0]} cy={q[1] - h - 28} r={14} fill={LIM_S} stroke={L} strokeWidth={4} /></g>)}
  </g>;
};
/** một vế thang: p = mũi bậc (từ chân lên), mau = mặt bậc, canh = má bậc; da = ốp đá (vân, bóng); xa = vế phía sau (tối hơn) */
const Ve: React.FC<{ p: P2[]; day: number; mat: string; ma: string; da?: boolean; xa?: boolean; toi?: boolean }> = ({ p, day, mat, ma, da, xa, toi }) => {
  const a = p[0], b = p[p.length - 1], dir = Math.sign(b[0] - a[0]);
  const d = `M${a[0]} ${a[1]} ${rang(p)} L${b[0]} ${b[1] + day} L${a[0] + dir * 30} ${a[1]}Z`;
  return <g strokeLinejoin="round" opacity={xa ? 0.92 : 1}>
    <path d={d} fill={ma} stroke={L} strokeWidth={6} />
    {p.slice(1).map((q, i) => { const x0 = p[i][0], x1 = q[0], y = q[1], hh = Math.abs(q[1] - p[i][1]); return <g key={i}>
      <path d={`M${x0} ${y} L${x1} ${y} L${x1 - dir * 4} ${y + 9} L${x0} ${y + 9}Z`} fill={mat} />
      <path d={`M${x0} ${y + 9} V${y + hh}`} stroke="#000" strokeOpacity={0.14} strokeWidth={4} />
      {da && <g><MuoiTieu x={Math.min(x0, x1)} y={y + 10} w={Math.abs(x1 - x0)} h={hh - 12} n={6} i={i} /><path d={`M${Math.min(x0, x1) + 6} ${y + 3} H${Math.max(x0, x1) - 6}`} stroke={DA_S} strokeWidth={3} opacity={toi ? 0.4 : 0.9} /></g>}
    </g>; })}
    <path d={`M${a[0]} ${a[1]} ${rang(p)}`} fill="none" stroke={L} strokeWidth={6} />
    {xa && <path d={d} fill="#000" opacity={0.12} />}
  </g>;
};
/** CẦU THANG trong mặt cắt. kieu: cu | dap | khung | xm | bat | da · toi: đêm · sang: bóng đá */
export const CauThang: React.FC<{ kieu: ThangKieu; toi?: boolean; bat?: number; tay?: boolean }> = ({ kieu, toi, bat = 1, tay = true }) => {
  const f = useCurrentFrame();
  if (kieu === "cu" || kieu === "dap") {
    const p = mui(40, SAN1, 712, SAN2, 16), q = kieu === "dap" ? p.slice(0, 7) : p;
    return <g strokeLinejoin="round">
      <Ve p={q} day={70} mat="#C8B890" ma="#B8A47A" toi={toi} />
      {kieu === "dap" && <g>{/* vế thang gãy: mép răng cưa, sắt cong chĩa ra */}<path d={`M${q[6][0]} ${q[6][1]} L${q[6][0] + 40} ${q[6][1] - 30} L${q[6][0] + 70} ${q[6][1] + 10} L${q[6][0] + 50} ${q[6][1] + 70} L${q[6][0]} ${q[6][1] + 60}Z`} fill="#9A8A62" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M${q[6][0] + 20 + i * 10} ${q[6][1] + 10 + i * 8} q${30 + i * 6} -${20 + i * 10} ${50 + i * 8} -${60 - i * 6}`} stroke="#6A3A2A" strokeWidth={4} fill="none" />)}
        <path d={`M712 ${SAN2} L560 ${SAN2 + 190} L520 ${SAN2 + 150} L470 ${SAN2 + 60} L420 ${SAN2 + 40}`} fill="none" stroke={L} strokeWidth={6} strokeDasharray="14 10" opacity={0.5} /></g>}
      {kieu === "cu" && tay && <g>{/* lan can sắt tạm sơn xanh */}<path d={`M60 ${SAN1 - 120} L700 ${SAN2 - 120}`} stroke={L} strokeWidth={12} /><path d={`M60 ${SAN1 - 120} L700 ${SAN2 - 120}`} stroke="#3E7A6E" strokeWidth={6} />{vach(9).map((_, i) => { const x = 70 + i * 78, y = SAN1 - (x - 40) * (800 / 672); return <path key={i} d={`M${x} ${y} V${y - 120}`} stroke="#3E7A6E" strokeWidth={5} />; })}</g>}
    </g>;
  }
  const n1 = kieu === "da" || kieu === "bat" ? 9 : 8, p1 = mui(110, SAN1, 640, CHIEU_Y, n1), p2 = mui(640, CHIEU_Y, 170, SAN2, 8);
  const da = kieu === "da" || kieu === "bat", mat = da ? DA_S : kieu === "khung" ? XM_UOT : XM_S, ma = da ? DA : kieu === "khung" ? "#8A847A" : XM;
  const chieu = <g><path d={`M600 ${CHIEU_Y} H1010 V${CHIEU_Y + 46} H600Z`} fill={ma} stroke={L} strokeWidth={6} /><path d={`M600 ${CHIEU_Y} H1010 V${CHIEU_Y + 10} H600Z`} fill={mat} />{da && <g><MuoiTieu x={604} y={CHIEU_Y + 12} w={400} h={30} n={16} i={40} />{vach(4).map((_, i) => <path key={i} d={`M${700 + i * 100} ${CHIEU_Y} V${CHIEU_Y + 46}`} stroke={DA_D} strokeWidth={3} />)}</g>}<path d={`M960 ${CHIEU_Y + 46} V${SAN1}`} stroke={L} strokeWidth={0} /></g>;
  return <g strokeLinejoin="round">
    {/* bóng vế hai trên tường */}<path d={`M640 ${CHIEU_Y + 46} L170 ${SAN2 + 60} L170 ${SAN2 + 120} L640 ${CHIEU_Y + 110}Z`} fill="#000" opacity={0.08} />
    <Ve p={p2} day={60} mat={mat} ma={ma} da={da} xa toi={toi} />
    {kieu !== "khung" && <TayVin p={p2} h={115} toi={toi} />}
    {chieu}
    {/* cột đỡ chiếu nghỉ, gầm thang để trống */}<path d={`M990 ${CHIEU_Y + 46} V${SAN1} H1030 V${CHIEU_Y + 46}Z`} fill={kieu === "khung" ? "#8A847A" : TUONG_D} stroke={L} strokeWidth={5} />
    <Ve p={p1} day={64} mat={mat} ma={ma} da={da} toi={toi} />
    {kieu !== "khung" && <TayVin p={p1} h={120} toi={toi} />}
    {kieu === "khung" && <g>{/* ván khuôn, cột chống tre, sắt chờ */}{vach(6).map((_, i) => { const x = 180 + i * 86, y = SAN1 - (x - 110) * (400 / 530) + 64; return <path key={i} d={`M${x} ${y} V${SAN1}`} stroke="#B89A5A" strokeWidth={12} />; })}{vach(4).map((_, i) => <path key={`c${i}`} d={`M${680 + i * 90} ${CHIEU_Y + 46} V${SAN1}`} stroke="#B89A5A" strokeWidth={12} />)}<path d={`M600 ${CHIEU_Y + 46} H1010 V${CHIEU_Y + 70} H600Z`} fill="#C8A86A" stroke={L} strokeWidth={4} />{vach(8).map((_, i) => <path key={`s${i}`} d={`M${620 + i * 50} ${CHIEU_Y} q8 -40 -4 -70`} stroke="#6A3A2A" strokeWidth={4} fill="none" />)}{/* mặt chiếu nghỉ còn ướt, ánh nước */}<path d={`M610 ${CHIEU_Y + 3} H1000`} stroke="#E8ECEC" strokeWidth={3} opacity={0.5 + 0.3 * Math.sin(f / 10)} /></g>}
    {kieu === "bat" && <g opacity={bat}>{/* bạt xanh quây kín cả hai vế */}<path d={`M60 ${SAN1} L60 ${SAN1 - 200} L600 ${CHIEU_Y - 220} L620 ${SAN2 - 60} L150 ${SAN2 - 60} L150 ${SAN2 + 40} L1040 ${SAN2 + 40} L1040 ${SAN1}Z`} fill={BAT} stroke={L} strokeWidth={7} />{vach(10).map((_, i) => <path key={i} d={`M${100 + i * 96} ${SAN1} Q${110 + i * 96 + Math.sin(f / 30 + i) * 8} ${SAN1 - 300} ${100 + i * 96} ${Math.max(SAN2 + 40, SAN1 - 200 - i * 70)}`} stroke={BAT_D} strokeWidth={8} fill="none" opacity={0.6} />)}{vach(12).map((_, i) => <circle key={`k${i}`} cx={80 + i * 82} cy={SAN2 + 60} r={6} fill="#D8D8D0" stroke={L} strokeWidth={2} />)}</g>}
  </g>;
};

/* ---------- ban thờ ---------- */
/** đèn thờ điện đỏ (búp sen nhựa đỏ có bóng): gốc = đáy */
export const DenTho: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><Quang x={0} y={-70} r={170} k={0.55 * k * (0.92 + 0.08 * Math.sin(f / 9))} c="#FF4A3A" /><path d="M-16 0 H16 L10 -34 H-10Z" fill="#C8A040" stroke={L} strokeWidth={3} /><path d="M0 -34 Q-26 -60 -16 -86 Q0 -104 16 -86 Q26 -60 0 -34Z" fill="#E8302A" stroke={L} strokeWidth={3} /><path d="M-6 -60 Q0 -84 8 -60" stroke="#FFB0A0" strokeWidth={3} fill="none" /></g>; };
/** bát hương sứ men lam vẽ rồng, n nén; do = nén còn đỏ đầu; khoi: "len" bay lên | "xuong" chảy xuống | "" không */
export const BatHuong: React.FC<{ x: number; y: number; s?: number; n?: number; tan?: boolean; do1?: boolean; khoi?: "len" | "xuong" | "" }> = ({ x, y, s = 1, n = 5, tan, do1, khoi = "len" }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-54 0 Q-62 -54 0 -58 Q62 -54 54 0Z" fill="#E8ECF0" stroke={L} strokeWidth={5} /><path d="M-56 -28 Q0 -16 56 -28" stroke="#3A5A9A" strokeWidth={6} fill="none" /><path d="M-36 -40 q12 -10 24 0 q12 10 24 0" stroke="#3A5A9A" strokeWidth={3} fill="none" />
    <ellipse cy={-56} rx={52} ry={11} fill="#C8C0B0" stroke={L} strokeWidth={4} />
    {vach(n).map((_, i) => { const c = -28 + (i * 56) / Math.max(1, n - 1), h = tan ? 20 + (i % 3) * 6 : 90, cn = do1 && i === Math.floor(n / 2); return <g key={i}><path d={`M${c} -56 V${-56 - (cn ? 74 : h)}`} stroke="#B8282A" strokeWidth={3.5} />{(!tan || cn) && <circle cx={c} cy={-56 - (cn ? 74 : h)} r={4.5} fill="#FF8A2A" opacity={0.7 + 0.3 * Math.sin(f / 4 + i)} />}{tan && !cn && <path d={`M${c} ${-56 - h} v-5`} stroke="#8A8A86" strokeWidth={3} />}
      {khoi === "len" && !tan && <path d={`M${c} ${-62 - h} q${Math.sin(f / 15 + i) * 14} -50 ${Math.sin(f / 20 + i) * 6} -110`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} />}</g>; })}
    {khoi === "xuong" && do1 && <g>{/* khói của nén đỏ không bay lên mà cong xuống, trườn qua mép bát */}<path d={`M0 -134 Q${20 + Math.sin(f / 12) * 6} -150 40 -120 Q70 -70 ${80 + Math.sin(f / 14) * 6} 0 Q90 60 120 110`} stroke="#EEF0F4" strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" /><path d={`M0 -134 Q${20 + Math.sin(f / 12) * 6} -150 40 -120 Q70 -70 ${80 + Math.sin(f / 14) * 6} 0 Q90 60 120 110`} stroke="#FFFFFF" strokeWidth={2.4} fill="none" opacity={0.5} /></g>}
  </g>;
};
/** BAN THỜ BỐ: tủ thờ gỗ gụ hai tầng, ảnh bố khung gỗ, bát hương, hai đèn thờ đỏ, lọ hoa cúc vàng, mâm bồng hoa quả. gốc = giữa chân tủ, rộng 300·s */
export const BanThoBo: React.FC<{ x: number; y: number; s?: number; toi?: boolean; khoi?: "len" | "xuong" | ""; do1?: boolean; tan?: boolean; moi?: boolean }> = ({ x, y, s = 1, toi, khoi = "len", do1, tan, moi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-150 0 V-300 H150 V0Z" fill="#5A2A1A" stroke={L} strokeWidth={6} />{[-150, 0].map((c) => <g key={c}><rect x={c + 12} y={-150} width={126} height={130} fill="#4A2214" stroke={L} strokeWidth={4} /><path d={`M${c + 40} -86 q35 -30 70 0`} stroke="#C8962E" strokeWidth={4} fill="none" /><circle cx={c + 75} cy={-60} r={5} fill="#C8962E" /></g>)}
    <path d="M-170 -300 H170 V-320 H-170Z" fill="#6A3220" stroke={L} strokeWidth={5} /><path d="M-170 -320 H170 V-330 H-170Z" fill={moi ? "#F2EEE4" : "#D8302A"} />
    <path d="M-160 -320 Q0 -300 160 -320 L156 -250 Q0 -232 -156 -250Z" fill="#C82A26" stroke={L} strokeWidth={4} /><path d="M-150 -258 Q0 -240 150 -258" stroke={KIM} strokeWidth={4} fill="none" />{vach(14).map((_, i) => <path key={i} d={`M${-150 + i * 23} ${-252 + Math.abs(i - 6.5) * 1.2} v14`} stroke={KIM} strokeWidth={3} />)}
    {/* ảnh bố */}<g transform="translate(0 -520)"><rect x={-64} y={-84} width={128} height={168} fill="#7A4A26" stroke={L} strokeWidth={6} /><rect x={-50} y={-70} width={100} height={140} fill="#D8D2C2" stroke={L} strokeWidth={3} /><path d="M-36 70 Q-36 20 0 16 Q36 20 36 70Z" fill="#3A3A44" /><circle cy={-12} r={28} fill="#C89A78" stroke={L} strokeWidth={2.4} /><path d="M-28 -24 Q0 -50 28 -24 Q20 -36 0 -38 Q-20 -36 -28 -24Z" fill="#2A2428" /><path d="M-10 -10 H-4 M4 -10 H10 M-8 4 H8" stroke={L} strokeWidth={2.4} /><path d="M-64 -84 L64 -84 L50 -70 L-50 -70Z" fill="#000" opacity={0.15} />{/* dải băng đen góc ảnh */}<path d="M30 -84 L64 -50 V-30 L10 -84Z" fill="#1A1A1E" /></g>
    <DenTho x={-120} y={-330} s={0.9} k={toi ? 1.5 : 0.8} /><DenTho x={120} y={-330} s={0.9} k={toi ? 1.5 : 0.8} />
    <BatHuong x={0} y={-330} s={0.9} n={5} khoi={khoi} do1={do1} tan={tan} />
    <g transform="translate(-74 -330)"><path d="M-14 0 L-18 -50 H18 L14 0Z" fill="#E8E2D0" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <g key={i}><path d={`M0 -50 Q${-20 + i * 10} -80 ${-24 + i * 12} -100`} stroke="#4A7A3A" strokeWidth={3} fill="none" /><circle cx={-24 + i * 12} cy={-102} r={9} fill="#F2C230" stroke={L} strokeWidth={2} /></g>)}</g>
    <g transform="translate(74 -330)"><path d="M-30 0 H30 L20 -20 H-20Z" fill="#C8A040" stroke={L} strokeWidth={3} />{[[-14, -32, "#E8A030"], [12, -30, "#F2D24A"], [0, -48, "#E85A2A"], [-4, -26, "#6AA03A"]].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={14} fill={c as string} stroke={L} strokeWidth={2.4} />)}</g>
    {toi && <Quang x={0} y={-420} r={300} k={0.35} c="#FF4A3A" />}
  </g>
);
/** BAN ÔNG HOÀNG CẢ nhỏ: kệ gỗ treo tường sơn son, khăn ĐỎ phủ, bát hương nhỏ, mũ? không; một khám nhỏ rèm đỏ (không vẽ tượng), cờ đuôi nheo đỏ nhỏ. gốc = giữa chân kệ, rộng 200·s */
export const BanOng: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-110 0 L-90 30 H90 L110 0Z" fill="#8A2A1E" stroke={L} strokeWidth={5} />
    <path d="M-80 0 V-170 Q0 -210 80 -170 V0Z" fill="#A8241E" stroke={L} strokeWidth={6} /><path d="M-64 -10 V-156 Q0 -186 64 -156 V-10Z" fill="#3A0A0A" />
    {vach(5).map((_, i) => <path key={i} d={`M${-56 + i * 28} -150 Q${-54 + i * 28 + Math.sin(f / 30 + i) * 2} -80 ${-56 + i * 28} -12`} stroke="#C8302A" strokeWidth={12} fill="none" />)}
    <path d="M-64 -150 Q-32 -120 0 -140 Q32 -120 64 -150 V-126 Q32 -100 0 -118 Q-32 -100 -64 -126Z" fill={KIM} stroke={L} strokeWidth={3} />
    <path d="M-120 0 H120 V60 Q0 74 -120 60Z" fill={DO_ONG} stroke={L} strokeWidth={5} /><path d="M-112 50 Q0 64 112 50" stroke={KIM} strokeWidth={4} fill="none" />{vach(9).map((_, i) => <path key={i} d={`M${-108 + i * 27} ${58 + Math.sin(i) * 2} v16`} stroke={KIM} strokeWidth={3} />)}
    <BatHuong x={0} y={0} s={0.5} n={3} khoi="len" />
    <g transform="translate(96 -10)"><path d="M0 0 V-120" stroke={L} strokeWidth={5} /><path d={`M2 -118 Q30 ${-110 + Math.sin(f / 10) * 4} 52 -100 L2 -84Z`} fill={DO_ONG} stroke={L} strokeWidth={3} /></g>
    {toi && <Quang x={0} y={-80} r={180} k={0.3} c="#FF5A3A" />}
  </g>;
};

/* ---------- thước Lỗ Ban ---------- */
/** thước cuộn thép Lỗ Ban: hộp cuộn đỏ, lưỡi thép vàng dài dai·s, hàng trên ô đỏ đen chữ (cung tốt đỏ, cung xấu đen). gốc = hộp; r = góc lưỡi (độ) */
export const ThuocLoBan: React.FC<{ x: number; y: number; s?: number; r?: number; dai?: number; chu?: boolean }> = ({ x, y, s = 1, r = 0, dai = 300, chu }) => {
  const n = Math.max(1, Math.floor(dai / 38));
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d={`M20 -16 H${dai} V16 H20Z`} fill="#F2D24A" stroke={L} strokeWidth={3} />
    {vach(n).map((_, i) => <g key={i}><rect x={24 + i * 38} y={-14} width={34} height={14} fill={[0, 1, 4, 5].includes(i % 8) ? "#D8282A" : "#1E1E22"} />{chu && <text x={41 + i * 38} y={-3} fontFamily={FONT} fontWeight={800} fontSize={9} fill="#FFF" textAnchor="middle">{["TÀI", "NGHĨA", "LY", "BỆNH", "QUAN", "BẢN", "KIẾP", "HẠI"][i % 8]}</text>}<path d={`M${24 + i * 38} 2 v12 M${43 + i * 38} 8 v6`} stroke={L} strokeWidth={2} /></g>)}
    <rect x={-46} y={-40} width={76} height={80} rx={14} fill="#C8282A" stroke={L} strokeWidth={5} /><circle cx={-8} cy={0} r={20} fill="#E8E4DA" stroke={L} strokeWidth={4} /><path d="M-8 -12 V12 M-20 0 H4" stroke={L} strokeWidth={3} />
  </g>;
};

/* ---------- bàn tay trong xi măng ---------- */
/** dấu bàn tay trẻ con lõm trong ô xi măng, dòng ngày tháng viết bằng mũi bay. gốc = tâm lòng bàn tay, cao ~150·s.
 *  uot: xi măng còn ướt (sẫm, bóng) · ngay: phần chữ đã viết (0..1) · khoi: lớp khói phủ (0..1) */
export const BanTay: React.FC<{ x: number; y: number; s?: number; r?: number; uot?: boolean; ngay?: number; khoi?: number; mo?: number }> = ({ x, y, s = 1, r = 0, uot, ngay = 1, khoi = 0, mo = 1 }) => {
  const f = useCurrentFrame(), id = useUid(), chu = "28-11-2026", hien = chu.slice(0, Math.round(chu.length * ngay));
  const ngon: [number, number, number, number][] = [[-38, -40, -46, -96], [-14, -50, -16, -118], [10, -50, 14, -122], [32, -42, 42, -104], [44, 8, 84, -20]];
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={mo}>
    <defs><radialGradient id={`${id}k`}><stop offset="0" stopColor="#FFFFFF" stopOpacity={0.85} /><stop offset="0.7" stopColor="#E8ECF0" stopOpacity={0.5} /><stop offset="1" stopColor="#E8ECF0" stopOpacity={0} /></radialGradient></defs>
    {/* lòng bàn tay lõm: viền sáng trên, bóng tối dưới */}
    <g strokeLinecap="round">
      {ngon.map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} L${c} ${d}`} stroke={uot ? "#4A4844" : "#6A6760"} strokeWidth={i === 4 ? 26 : 24} />)}
      <ellipse cx={0} cy={0} rx={52} ry={58} fill={uot ? "#4A4844" : "#6A6760"} />
      {ngon.map(([a, b, c, d], i) => <path key={`s${i}`} d={`M${a + 4} ${b + 4} L${c + 4} ${d + 6}`} stroke={uot ? "#3A3834" : "#55524C"} strokeWidth={i === 4 ? 16 : 14} />)}
      <ellipse cx={4} cy={6} rx={40} ry={46} fill={uot ? "#3A3834" : "#55524C"} />
      {ngon.map(([, , c, d], i) => <path key={`v${i}`} d={`M${c - 10} ${d - 2} q10 -10 20 0`} stroke={uot ? "#8A8880" : "#C8C4BA"} strokeWidth={4} fill="none" />)}
      <path d="M-50 -10 Q-56 40 -20 58" stroke={uot ? "#8A8880" : "#C8C4BA"} strokeWidth={4} fill="none" />
    </g>
    {/* ngày tháng viết bằng mũi bay: nét khắc lõm */}
    <text x={-40} y={120} fontFamily={FONT} fontWeight={700} fontStyle="italic" fontSize={34} fill={uot ? "#3A3834" : "#55524C"} stroke={uot ? "#8A8880" : "#C8C4BA"} strokeWidth={1.2} transform="rotate(-6 -40 120)">{hien}</text>
    {uot && <path d={`M-60 -70 Q0 -90 60 -70`} stroke="#FFF" strokeWidth={4} opacity={0.25 + 0.15 * Math.sin(f / 8)} fill="none" />}
    {khoi > 0 && <g opacity={khoi}><ellipse cx={0} cy={0} rx={170} ry={150} fill={`url(#${id}k)`} />{vach(5).map((_, i) => <path key={i} d={`M${-150 + i * 20} ${-40 + i * 24} Q${-40 + Math.sin(f / 20 + i) * 30} ${-70 + i * 30} ${140 - i * 16} ${-30 + i * 22}`} stroke="#FFF" strokeWidth={6} opacity={0.4} fill="none" strokeLinecap="round" />)}</g>}
  </g>;
};

/* ---------- đồ xây ---------- */
/** đống gạch vụn, vữa vỡ: gốc = giữa chân, rộng 400·s */
export const GachVun: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 22 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-220 0 Q-160 -130 -40 -170 Q60 -190 140 -120 Q200 -70 230 0Z" fill="#9A8A72" stroke={L} strokeWidth={6} />
    {vach(n).map((_, i) => { const a = -190 + r01(i, 2) * 380, b = -10 - r01(i, 3) * (150 - Math.abs(a) * 0.5); return <path key={i} d={`M${a} ${b} l${16 + r01(i, 4) * 22} ${-6 + r01(i, 5) * 10} l${-4 + r01(i, 6) * 6} ${14 + r01(i, 7) * 10} l${-20 - r01(i, 8) * 16} ${2}Z`} fill={i % 3 === 0 ? "#B8543A" : i % 3 === 1 ? "#C8C2B4" : "#8A8478"} stroke={L} strokeWidth={3} />; })}
    {vach(3).map((_, i) => <path key={`s${i}`} d={`M${-120 + i * 110} -60 q20 -60 50 -90`} stroke="#5A3A2A" strokeWidth={4} fill="none" />)}
  </g>
);
/** bụi vữa trắng bốc mù: quanh (x,y), bán kính r; k = độ đặc */
export const Bui: React.FC<{ x: number; y: number; r?: number; k?: number }> = ({ x, y, r = 300, k = 0.5 }) => { const f = useCurrentFrame(); return <g fill="#EEEAE0">{vach(9).map((_, i) => <circle key={i} cx={x + Math.cos(i * 1.7 + f / 40) * r * (0.3 + r01(i, 2) * 0.6)} cy={y - ((f * (0.6 + r01(i, 3)) + i * 40) % (r * 1.2)) + r * 0.4} r={r * (0.25 + r01(i, 4) * 0.3)} opacity={k * (0.5 + 0.5 * r01(i, 5))} />)}</g>; };
/** búa tạ cán gỗ: gốc = chỗ hai tay cầm (giữa cán), r = góc cán (0 = đầu búa lên trên) */
export const BuaTa: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-8 120 L-6 -170 H6 L8 120Z" fill="#B88A52" stroke={L} strokeWidth={5} /><rect x={-50} y={-210} width={100} height={52} rx={8} fill="#4A4E56" stroke={L} strokeWidth={6} /><path d="M-44 -200 H40" stroke="#8A9098" strokeWidth={5} /></g>;
/** cái bay thợ nề: gốc = cán (tay cầm), lưỡi trỏ theo r (0 = lưỡi xuống) */
export const CaiBay: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-10} y={-60} width={20} height={56} rx={8} fill="#8A5A32" stroke={L} strokeWidth={4} /><path d="M0 -4 V14" stroke="#5A5A60" strokeWidth={6} /><path d="M-34 14 L34 14 L0 96Z" fill="#B8BCC4" stroke={L} strokeWidth={4} /><path d="M-20 22 L0 70" stroke="#E8ECF0" strokeWidth={3} /></g>;
/** xô vữa, bao xi măng, chồng gạch: đồ công trình rải ở chân thang. gốc = sàn */
export const DoXay: React.FC<{ x: number; y: number; s?: number; kieu: "bao" | "xo" | "gach" | "cat" }> = ({ x, y, s = 1, kieu }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {kieu === "bao" && <g>{vach(3).map((_, i) => <g key={i} transform={`translate(${(i % 2) * 20} ${-i * 44})`}><path d="M-80 0 Q-90 -40 -70 -46 H70 Q90 -40 80 0Z" fill="#E8E0C8" stroke={L} strokeWidth={4} /><rect x={-40} y={-36} width={80} height={24} fill="#2A6A9A" /><Chu x={0} y={-18} s={14} c="#FFF" a="middle" b={800}>XI MĂNG</Chu></g>)}</g>}
    {kieu === "xo" && <g><path d="M-50 0 L-60 -90 H60 L50 0Z" fill="#2A2A2E" stroke={L} strokeWidth={4} /><ellipse cy={-90} rx={60} ry={12} fill="#8A8680" stroke={L} strokeWidth={3} /><path d="M-60 -90 Q0 -160 60 -90" stroke={L} strokeWidth={4} fill="none" /></g>}
    {kieu === "gach" && <g>{vach(5).map((_, j) => vach(3).map((__, i) => <rect key={`${j}${i}`} x={-90 + i * 60 + (j % 2) * 10} y={-30 - j * 30} width={58} height={28} fill="#C8543A" stroke={L} strokeWidth={3} />))}</g>}
    {kieu === "cat" && <path d="M-150 0 Q-60 -110 0 -112 Q70 -108 150 0Z" fill="#D8B878" stroke={L} strokeWidth={4} />}
  </g>
);

/* ---------- tiền, túi ---------- */
/** tờ tiền polymer (tự vẽ, không mô phỏng chi tiết thật): menh 50 hồng tím, 20 xanh lam, 10 vàng nâu, 5 xanh lục; gốc = tâm, 260×124·s */
export const To: React.FC<{ x: number; y: number; s?: number; r?: number; menh?: 5 | 10 | 20 | 50 }> = ({ x, y, s = 1, r = 0, menh = 20 }) => {
  const c = { 5: ["#8AB8A2", "#4A7A62"], 10: ["#D8B872", "#8A6A2E"], 20: ["#7AA4D8", "#2E5A9A"], 50: ["#D88AB4", "#8A3A6A"] }[menh];
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-130} y={-62} width={260} height={124} rx={8} fill={c[0]} stroke={L} strokeWidth={4} /><rect x={-118} y={-50} width={236} height={100} rx={6} fill="none" stroke={c[1]} strokeWidth={2.4} /><circle cx={-60} cy={0} r={34} fill={c[1]} opacity={0.35} /><rect x={30} y={-30} width={40} height={60} rx={6} fill="#FFF" opacity={0.4} /><text x={96} y={-22} fontFamily={FONT} fontWeight={900} fontSize={30} fill={c[1]} textAnchor="end">{menh}</text></g>;
};
/** túi nilon chợ màu hồng, quai buộc: gốc = đáy; mo = miệng túi mở, tờ lẻ thò ra */
export const TuiNilon: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean }> = ({ x, y, s = 1, r = 0, mo }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-90 0 Q-110 -90 -80 -150 L-40 -170 L-30 -210 L-10 -170 H10 L30 -210 L40 -170 L80 -150 Q110 -90 90 0Z" fill="#F0A0B8" stroke={L} strokeWidth={5} opacity={0.92} /><path d="M-60 -120 Q-40 -60 -50 -10 M40 -130 Q60 -70 50 -20" stroke="#FFF" strokeWidth={4} opacity={0.5} fill="none" />{mo && <g><To x={-10} y={-170} s={0.5} r={-20} menh={10} /><To x={20} y={-160} s={0.5} r={15} menh={20} /></g>}</g>;

/* ---------- chợ ---------- */
/** sạp hàng khô ở chợ huyện: bệ gạch ốp gạch men, mái tôn xanh, rổ nấm hương, măng khô, bó miến, mộc nhĩ, chùm tỏi, cân đồng hồ; biển số sạp.
 *  gốc = giữa mép trước bệ, rộng 820·s · trong: sạp trống (đã sang) · khach: người khác đang bán (đồ bày khác: bánh kẹo) */
export const SapKho: React.FC<{ x: number; y: number; s?: number; trong?: boolean; khac?: boolean; bien?: string }> = ({ x, y, s = 1, trong, khac, bien = "SẠP 31" }) => {
  const f = useCurrentFrame();
  const Ro: React.FC<{ a: number; c: string; d: string; k: "nam" | "mang" | "mien" | "nhi" | "keo" }> = ({ a, c, d, k }) => <g transform={`translate(${a} -110)`}><path d="M-80 0 L-70 60 H70 L80 0Z" fill="#C8A05A" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M${-72 + i * 36} 4 L${-64 + i * 32} 58`} stroke="#9A7A3A" strokeWidth={3} />)}
    {k === "nam" && vach(9).map((_, i) => <ellipse key={i} cx={-60 + (i % 5) * 30} cy={-8 - Math.floor(i / 5) * 16} rx={16} ry={9} fill={c} stroke={L} strokeWidth={2} />)}
    {k === "mang" && vach(7).map((_, i) => <path key={i} d={`M${-66 + i * 20} 0 q6 -40 14 -30 q-2 20 -6 30Z`} fill={c} stroke={L} strokeWidth={2} />)}
    {k === "mien" && vach(4).map((_, i) => <g key={i}><rect x={-70 + i * 36} y={-38} width={30} height={40} rx={8} fill={c} stroke={L} strokeWidth={2} /><path d={`M${-70 + i * 36} -20 h30`} stroke="#C8302A" strokeWidth={3} /></g>)}
    {k === "nhi" && <path d="M-70 0 Q-60 -40 -20 -30 Q0 -50 30 -30 Q60 -44 70 0Z" fill={c} stroke={L} strokeWidth={3} />}
    {k === "keo" && vach(6).map((_, i) => <rect key={i} x={-70 + (i % 3) * 46} y={-30 - Math.floor(i / 3) * 26} width={42} height={24} rx={4} fill={["#E8483A", "#F2C230", "#3A8AD8"][i % 3]} stroke={L} strokeWidth={2} />)}
    <path d="M-80 0 Q0 -14 80 0" stroke={d} strokeWidth={3} fill="none" /></g>;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {/* cột, mái tôn */}{[-400, 400].map((c) => <rect key={c} x={c - 12} y={-560} width={24} height={560} fill="#7A8088" stroke={L} strokeWidth={4} />)}
    <path d="M-470 -560 L470 -560 L440 -620 H-440Z" fill="#3E7A9A" stroke={L} strokeWidth={6} />{vach(16).map((_, i) => <path key={i} d={`M${-440 + i * 56} -620 L${-460 + i * 58} -560`} stroke="#2A5A7A" strokeWidth={4} />)}
    <rect x={-150} y={-540} width={300} height={56} rx={6} fill="#F6F0DC" stroke={L} strokeWidth={4} /><Chu x={0} y={-502} s={30} c="#8A1E1E" a="middle" b={900}>{bien}</Chu>
    {!trong && <g>{/* hàng treo: chùm tỏi, túi bóng hành khô */}{[-300, -200, 220, 320].map((c, i) => <g key={c} transform={`translate(${c} -480)`}><path d={`M0 0 V${40 + Math.sin(f / 30 + i) * 2}`} stroke={L} strokeWidth={3} />{vach(5).map((_, k) => <circle key={k} cx={-14 + (k % 3) * 14} cy={52 + Math.floor(k / 3) * 18} r={12} fill={i % 2 ? "#F2EEE0" : "#C88A5A"} stroke={L} strokeWidth={2} />)}</g>)}</g>}
    {/* bệ sạp */}<path d="M-420 0 V-110 H420 V0Z" fill="#D8D2C4" stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <path key={i} d={`M${-420 + i * 120} -110 V0`} stroke="#B8B2A4" strokeWidth={3} />)}<path d="M-430 -110 H430 V-124 H-430Z" fill="#8A6A44" stroke={L} strokeWidth={4} />
    {!trong && (khac ? <g><Ro a={-300} c="" d="#8A6A2E" k="keo" /><Ro a={-100} c="" d="#8A6A2E" k="keo" /><Ro a={110} c="" d="#8A6A2E" k="keo" /><Ro a={310} c="" d="#8A6A2E" k="keo" /></g>
      : <g><Ro a={-300} c="#7A4A2A" d="#5A3418" k="nam" /><Ro a={-100} c="#C8A260" d="#8A6A2E" k="mang" /><Ro a={110} c="#F2EEE6" d="#B8B2A4" k="mien" /><Ro a={310} c="#2A1E1A" d="#1A1210" k="nhi" />
        {/* cân đồng hồ */}<g transform="translate(-420 -124)"><rect x={-40} y={-80} width={80} height={80} rx={8} fill="#C8302A" stroke={L} strokeWidth={4} /><circle cy={-44} r={26} fill="#F6F2E4" stroke={L} strokeWidth={3} /><path d="M0 -44 L14 -58" stroke={L} strokeWidth={3} /><rect x={-50} y={-100} width={100} height={18} rx={4} fill="#B8BCC4" stroke={L} strokeWidth={3} /></g></g>)}
    {trong && <g><rect x={-200} y={-300} width={400} height={150} fill="#F6F2E4" stroke={L} strokeWidth={5} /><Chu x={0} y={-236} s={44} c="#C8302A" a="middle" b={900}>SANG NHƯỢNG</Chu><Chu x={0} y={-182} s={24} c="#3A3A44" a="middle" b={600}>liên hệ: 09xx xxx xxx</Chu></g>}
  </g>;
};
/** dãy sạp chợ xa phía sau, mái tôn, bạt: lớp hậu cảnh. y = chân sạp */
export const ChoXa: React.FC<{ y: number; toi?: boolean }> = ({ y, toi }) => (
  <g opacity={0.9}>{vach(6).map((_, i) => { const x = -200 + i * 260; return <g key={i} strokeLinejoin="round"><path d={`M${x} ${y - 300} L${x + 240} ${y - 300} L${x + 220} ${y - 340} H${x + 20}Z`} fill={["#3E7A9A", "#D8743A", "#3E8A5A"][i % 3]} stroke={L} strokeWidth={4} /><rect x={x + 20} y={y - 300} width={200} height={300} fill={toi ? "#3A3440" : "#8A7A6A"} /><rect x={x + 30} y={y - 120} width={180} height={120} fill={toi ? "#2A2430" : "#C8B89A"} stroke={L} strokeWidth={3} />{vach(4).map((_, k) => <circle key={k} cx={x + 60 + k * 40} cy={y - 140} r={16} fill={["#E8483A", "#F2C230", "#8AB84A", "#F2EEE0"][(k + i) % 4]} stroke={L} strokeWidth={2} />)}</g>; })}</g>
);

/* ---------- xe ---------- */
/** xe ba gác máy chở gạch vụn: gốc = giữa đáy bánh, dài 560·s, đầu xe bên PHẢI. day: 0 rỗng … 1 đầy ngọn */
export const BaGac: React.FC<{ x: number; y: number; s?: number; day?: number; chay?: boolean; flip?: boolean }> = ({ x, y, s = 1, day = 1, chay, flip }) => {
  const f = useCurrentFrame(), q = chay ? f * 10 : 0;
  return <g transform={`translate(${x} ${y + (chay ? Math.sin(f * 1.6) * 2 : 0)}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={300} ry={18} fill="#000" opacity={0.25} />
    {day > 0 && <g transform={`translate(-90 -120) scale(${0.7} ${0.25 + 0.55 * day})`}><GachVun x={0} y={0} s={1} n={14} /></g>}
    <path d="M-280 -120 H90 V-40 H-280Z" fill="#3E6A8A" stroke={L} strokeWidth={6} /><path d="M-280 -90 H90" stroke="#2A4A6A" strokeWidth={4} />
    <path d="M90 -60 L160 -60 L200 -150 L240 -150" stroke={L} strokeWidth={14} fill="none" /><path d="M90 -60 L160 -60 L200 -150 L240 -150" stroke="#4A4E56" strokeWidth={8} fill="none" /><path d="M200 -150 L250 -170 M200 -150 L190 -176" stroke={L} strokeWidth={8} />
    <rect x={120} y={-110} width={70} height={40} rx={10} fill="#2A2A30" stroke={L} strokeWidth={4} />
    {[-200, 0, 220].map((c, i) => <g key={c} transform={`translate(${c} -36)`}><circle r={i === 2 ? 36 : 40} fill="#1E1E22" stroke={L} strokeWidth={5} /><circle r={16} fill="#8A8E94" /><g transform={`rotate(${q})`}><path d="M-14 0 H14 M0 -14 V14" stroke="#5A5E66" strokeWidth={4} /></g></g>)}
  </g>;
};
/** xe container (đầu kéo xanh, thùng 40 feet đỏ nâu), nhìn nghiêng đầu sang PHẢI: gốc = giữa đáy bánh, dài 1500·s; den: đèn pha đêm; tai = người lái trong ca bin */
export const Container: React.FC<{ x: number; y: number; s?: number; den?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, den, children }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={8} rx={780} ry={26} fill="#000" opacity={0.3} />
    <rect x={-760} y={-560} width={1100} height={460} fill="#8A3A2A" stroke={L} strokeWidth={8} />{vach(22).map((_, i) => <path key={i} d={`M${-740 + i * 50} -550 V-110`} stroke="#6A2A1E" strokeWidth={6} />)}
    <path d="M360 -110 V-480 Q360 -520 400 -520 H560 Q640 -520 680 -420 L720 -300 V-110Z" fill="#2E6A9A" stroke={L} strokeWidth={8} />
    <path d="M420 -490 H560 Q620 -490 650 -410 L660 -380 H420Z" fill="#9ABCD8" stroke={L} strokeWidth={5} />
    {children}
    <path d="M380 -350 H700" stroke="#1E4A6E" strokeWidth={6} /><rect x={680} y={-260} width={50} height={40} rx={6} fill={den ? "#FFF6C8" : "#E8E0C0"} stroke={L} strokeWidth={4} />
    {den && <path d="M730 -240 L1200 -340 L1200 -60Z" fill="#FFF6C8" opacity={0.25} />}
    {[-640, -520, -140, -20, 460, 620].map((c) => <g key={c} transform={`translate(${c} -60)`}><circle r={60} fill="#1E1E22" stroke={L} strokeWidth={6} /><circle r={26} fill="#8A8E94" /><g transform={`rotate(${f * 8})`}><path d="M-22 0 H22 M0 -22 V22" stroke="#5A5E66" strokeWidth={5} /></g></g>)}
  </g>;
};

/* ---------- nhà ống nhìn từ ngõ ---------- */
/** nhà ống hai tầng mặt tiền 4 m sơn vàng kem: ban công lan can inox, cửa sắt xếp tầng một, cửa sổ nhôm kính; tum trên mái tôn đỏ.
 *  gốc = giữa chân nhà, rộng 520·s. tho: mới trát vữa xám (chưa sơn) · den: đèn trong nhà sáng (đêm) */
export const NhaOng: React.FC<{ x: number; y: number; s?: number; tho?: boolean; den?: boolean; mau?: string; cua?: boolean }> = ({ x, y, s = 1, tho, den, mau = TUONG, cua = true }) => {
  const c = tho ? "#B8B4AA" : mau;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-260 0 V-1120 H260 V0Z" fill={c} stroke={L} strokeWidth={7} />
    {tho && vach(14).map((_, i) => <ellipse key={i} cx={-200 + r01(i, 2) * 400} cy={-100 - r01(i, 3) * 1000} rx={30 + r01(i, 4) * 50} ry={10} fill="#9A968C" opacity={0.5} />)}
    <path d="M-200 -1120 V-1300 H200 V-1120Z" fill={c} stroke={L} strokeWidth={6} /><path d="M-230 -1300 L0 -1380 L230 -1300Z" fill="#B8402E" stroke={L} strokeWidth={6} />
    {/* ban công tầng hai */}<path d="M-280 -560 H280 V-530 H-280Z" fill="#E8E4DA" stroke={L} strokeWidth={5} /><rect x={-200} y={-1000} width={400} height={400} fill={den ? "#F6D488" : "#7A9AB4"} stroke={L} strokeWidth={6} />{den && <Quang x={0} y={-800} r={300} k={0.4} c="#FFD88A" />}<path d="M0 -1000 V-600 M-200 -800 H200" stroke={L} strokeWidth={5} />
    {!tho && <g><path d="M-270 -620 H270" stroke="#C8CCD4" strokeWidth={8} />{vach(14).map((_, i) => <path key={i} d={`M${-260 + i * 40} -620 V-560`} stroke="#C8CCD4" strokeWidth={4} />)}</g>}
    {/* tầng một: cửa sắt xếp */}<rect x={-230} y={-480} width={460} height={480} fill={den ? "#F2C878" : "#3A3A40"} stroke={L} strokeWidth={6} />{den && <Quang x={0} y={-240} r={360} k={0.45} c="#FFD88A" />}
    {cua && vach(12).map((_, i) => <path key={i} d={`M${-220 + i * 40} -470 V0`} stroke={den ? "#8A6A3A" : "#5A5A62"} strokeWidth={5} />)}
    <path d="M-230 -480 H230" stroke={L} strokeWidth={6} /><rect x={-60} y={-560} width={120} height={50} fill="#F6F2E4" stroke={L} strokeWidth={3} /><Chu x={0} y={-526} s={22} c="#8A1E1E" a="middle" b={800}>Số 18</Chu>
  </g>;
};
/** khung nhà ba tầng bỏ dở của thầy Điển: cột bê tông trơ sắt râu, sàn đổ dở, cỏ mọc; gốc = giữa chân, rộng 600·s */
export const KhungNha: React.FC<{ x: number; y: number; s?: number; ban?: boolean }> = ({ x, y, s = 1, ban }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-280, -90, 90, 280].map((c) => <g key={c}><rect x={c - 22} y={-1260} width={44} height={1260} fill="#A8A49A" stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <path key={i} d={`M${c - 12 + i * 8} -1260 q${-6 + i * 4} -40 ${-10 + i * 6} -70`} stroke="#6A3A2A" strokeWidth={4} fill="none" />)}</g>)}
    {[-420, -840].map((h) => <path key={h} d={`M-310 ${h} H310 V${h + 40} H-310Z`} fill="#B8B4AA" stroke={L} strokeWidth={5} />)}
    <path d="M-310 -1260 H120 V-1230 H-310Z" fill="#B8B4AA" stroke={L} strokeWidth={5} />
    {vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 64} 0 q6 -40 ${-4 + (i % 3) * 6} -70 M${-290 + i * 64} 0 q-10 -30 -20 -50`} stroke="#5A8A3A" strokeWidth={5} fill="none" />)}
    {ban && <g transform="translate(0 -260)"><rect x={-20} y={0} width={40} height={260} fill="#7A5A3A" stroke={L} strokeWidth={4} /><rect x={-200} y={-120} width={400} height={150} fill="#F6F2E4" stroke={L} strokeWidth={6} /><Chu x={0} y={-50} s={56} c="#C8302A" a="middle" b={900}>BÁN ĐẤT</Chu><Chu x={0} y={6} s={24} c="#3A3A44" a="middle" b={600}>chính chủ · 09xx xxx xxx</Chu></g>}
  </g>
);
/** lịch bloc treo tường: tờ ngày có số, dòng âm lịch. gốc = góc trên giữa */
export const Lich: React.FC<{ x: number; y: number; s?: number; so?: string; am?: string; khoanh?: boolean }> = ({ x, y, s = 1, so = "23", am = "16 tháng Chạp", khoanh }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M0 -20 V0" stroke={L} strokeWidth={3} /><rect x={-90} y={0} width={180} height={60} fill="#C8302A" stroke={L} strokeWidth={4} /><Chu x={0} y={42} s={26} c={KIM} a="middle" b={900}>XUÂN</Chu><rect x={-80} y={60} width={160} height={170} fill="#F6F2E4" stroke={L} strokeWidth={4} /><Chu x={0} y={170} s={90} c="#C8302A" a="middle" b={900}>{so}</Chu><Chu x={0} y={214} s={18} c="#3A3A44" a="middle" b={700}>{am}</Chu>{khoanh && <ellipse cx={0} cy={140} rx={70} ry={66} fill="none" stroke="#1E3A8A" strokeWidth={6} opacity={0.8} />}</g>
);
/** đèn tuýp trắng gắn tường: gốc = tâm; bat = bật */
export const DenTuyp: React.FC<{ x: number; y: number; s?: number; bat?: boolean }> = ({ x, y, s = 1, bat = true }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{bat && <Quang x={0} y={60} r={420} k={0.35} c="#E8F4FF" />}<rect x={-120} y={-10} width={240} height={20} rx={10} fill={bat ? "#F6FAFF" : "#B8BCC4"} stroke={L} strokeWidth={4} /><rect x={-130} y={-16} width={260} height={10} fill="#D8D8D4" stroke={L} strokeWidth={3} /></g>;
/** quạt treo tường cánh xanh: gốc = tâm cánh */
export const QuatTuong: React.FC<{ x: number; y: number; s?: number; quay?: boolean }> = ({ x, y, s = 1, quay }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-14} y={-130} width={28} height={70} fill="#E8E4DA" stroke={L} strokeWidth={3} /><circle r={70} fill="#DDE6EE" stroke={L} strokeWidth={4} opacity={0.6} /><g transform={`rotate(${quay ? f * 30 : 20})`}>{[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-36} rx={18} ry={34} fill="#5A9AC8" stroke={L} strokeWidth={2} transform={`rotate(${a})`} />)}</g><circle r={14} fill="#E8E4DA" stroke={L} strokeWidth={3} /></g>; };
/** mâm lễ nhập trạch: mâm đồng, gà luộc, xôi gấc, hoa quả, chai rượu: gốc = giữa mâm */
export const MamLe: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={150} ry={36} fill="#C8962E" stroke={L} strokeWidth={5} /><ellipse cy={-4} rx={136} ry={28} fill="#E0B048" />
    <path d="M-110 -10 Q-110 -60 -60 -60 Q-20 -60 -20 -10Z" fill="#D8302A" stroke={L} strokeWidth={3} /><path d="M10 -10 Q0 -70 50 -72 Q90 -64 90 -10Z" fill="#F2C860" stroke={L} strokeWidth={3} /><path d="M80 -60 q16 -20 30 -10" stroke={L} strokeWidth={3} fill="none" />
    {[[-60, -70, "#E8A030"], [-40, -84, "#6AA03A"], [-80, -82, "#F2D24A"]].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={14} fill={c as string} stroke={L} strokeWidth={2} />)}
    <rect x={100} y={-110} width={22} height={90} rx={6} fill="#E8EEF0" stroke={L} strokeWidth={3} opacity={0.9} /></g>
);
/** khói hương chảy xuống theo một đường: d = đường (SVG path) từ bát hương xuống; t = phần đã chảy (0..1) */
export const KhoiChay: React.FC<{ d: string; t: number; w?: number; k?: number }> = ({ d, t, w = 16, k = 0.6 }) => {
  const f = useCurrentFrame();
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} pathLength={1} strokeDasharray={`${t} 1`} stroke="#E8ECF4" strokeWidth={w * 2.2} opacity={k * 0.25} />
    <path d={d} pathLength={1} strokeDasharray={`${t} 1`} stroke="#F2F4FA" strokeWidth={w} opacity={k * (0.75 + 0.15 * Math.sin(f / 7))} />
    <path d={d} pathLength={1} strokeDasharray={`${t} 1`} stroke="#FFFFFF" strokeWidth={w * 0.3} opacity={k * 0.7} />
  </g>;
};
/** tấm bạt nilon trải vỉa hè: gốc = tâm, rộng 600·s; hang: mấy rổ hàng khô bày trên bạt */
export const BatVia: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-300 -60 L300 -70 L340 60 L-330 70Z" fill={BAT} stroke={L} strokeWidth={5} /><path d="M-300 -60 L-330 70 M300 -70 L340 60" stroke={BAT_D} strokeWidth={3} />
    {[[-180, 0, "#7A4A2A"], [-20, -10, "#C8A260"], [140, 0, "#F2EEE6"]].map(([a, b, c], i) => <g key={i} transform={`translate(${a} ${b})`}><ellipse rx={80} ry={26} fill="#C8A05A" stroke={L} strokeWidth={3} />{vach(6).map((_, k) => <ellipse key={k} cx={-46 + (k % 3) * 46} cy={-12 - Math.floor(k / 3) * 12} rx={22} ry={10} fill={c as string} stroke={L} strokeWidth={2} />)}</g>)}</g>
);
