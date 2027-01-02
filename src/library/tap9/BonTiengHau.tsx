import React from "react";
import { useCurrentFrame } from "remotion";
import { BanDen, BoMoi, Chen, ChieuHau, Cheo, CotThen, CuaSong, DanNguyet, KiemGo, LongDen, NenHoa, Oi, Phach, Quang, QuatHong, ToTien, TranDen, TuongDen, VienKeo } from "./BonTiengChung";
import { Roi, vach, type P2, type RoiP } from "./BonTiengNguoi";

/* Khung dùng lại trong đền bà Khuê (tập Bốn tiếng ngồi xem vợ hầu):
 * SanBan = nhìn VÀO BAN · SanRa = từ ban nhìn RA CỬA SÔNG (cột góc trái là chỗ Vỹ, Bắp ngồi) · SanGoc = GÓC ĐỀN, cột then, cửa sổ sông
 * Gia = Nhu ở từng giá, đúng màu áo, đồ cầm; hai tay giơ sang hai bên đầu, không vắt ngang mặt. Nhac = ông Đằng (đàn nguyệt) và người đánh phách */

/** điểm bàn tay theo đơn vị rối, tính từ giữa hai bàn chân */
export const tay = (x: number, y: number, s: number) => (dx: number, dy: number): P2 => [x + dx * s, y + dy * s];

export const SanBan: React.FC<{ children?: React.ReactNode; choe?: boolean; sang?: number; toi?: number; bien?: boolean }> = ({ children, choe = false, sang = 1, toi = 0.5, bien }) => <g>
  <TuongDen y1={1064} /><BanDen x={540} y={1066} s={0.82} choe={choe} bien={bien} /><TranDen y={150} />
  <CotThen x={-6} y={1130} w={96} h={1100} /><CotThen x={1086} y={1130} w={96} h={1100} /><LongDen x={96} y={140} s={0.8} /><LongDen x={984} y={140} s={0.8} />
  <NenHoa y0={1064} /><ChieuHau y0={1112} y1={1712} a={350} b={620} /><Quang x={540} y={980} r={820} k={0.34 * sang} c="#FFB050" />
  {children}<Oi k={toi} />
</g>;
/** khách ngồi dự: nhỏ, dọc hai bên, chừa lối giữa nhìn ra cửa */
export const KHACH: [string, number, number, number][] = [["k4", 300, 1118, 0.56], ["k5", 770, 1112, 0.56], ["k2", 880, 1130, 0.6], ["k3", 1000, 1150, 0.64], ["k7", 950, 1230, 0.76], ["k6", 1070, 1260, 0.8]];
export const KhachRa: React.FC<{ vui?: boolean; bot?: string[] }> = ({ vui, bot = [] }) => <g>{KHACH.filter(([w]) => !bot.includes(w)).map(([w, x, y, s], i) => { const h = tay(x, y, s); return <Roi key={w} who={w} x={x} y={y} s={s} xep nhin={x > 540 ? -4 : 4} e={vui ? "happy" : "neutral"} mat={vui && i % 2 ? "cuoi" : "mo"} t={h(-8, -128)} p={h(8, -128)} />; })}</g>;
export const GocXa: React.FC<{ dung?: boolean; vui?: boolean; trong?: boolean }> = ({ vui, trong }) => { const a = tay(148, 1240, 0.8), b = tay(290, 1262, 0.74); return <g><CotThen x={120} y={1200} w={92} h={1200} />{!trong && <Roi who="vy" x={150} y={1240} s={0.8} xep nhin={5} e={vui ? "happy" : "neutral"} mieng="neutral" t={a(-66, -46)} p={a(66, -46)} />}<Roi who="bap" x={296} y={1262} s={0.74} xep nhin={5} e={vui ? "happy" : "neutral"} mat={vui ? "cuoi" : "mo"} t={b(-66, -46)} p={b(66, -46)} /></g>; };
export const SanRa: React.FC<{ children?: React.ReactNode; vui?: boolean; khach?: React.ReactNode; goc?: React.ReactNode; sang?: number; mau?: string }> = ({ children, vui, khach, goc, sang = 1, mau = "#FFA850" }) => <g>
  <TuongDen y1={1040} /><CuaSong x={392} y={300} w={296} h={744} /><TranDen y={150} /><LongDen x={250} y={140} s={0.75} /><LongDen x={830} y={140} s={0.75} />
  <NenHoa y0={1040} /><CotThen x={948} y={1100} w={80} h={1100} /><ChieuHau y0={1090} y1={1720} a={330} b={640} /><Quang x={540} y={1240} r={860} k={0.4 * sang} c={mau} />
  {khach ?? <KhachRa vui={vui} />}{goc ?? <GocXa vui={vui} />}{children}<Oi k={0.5} />
</g>;
export const SanGoc: React.FC<{ children?: React.ReactNode; anh?: string; k?: number; cot?: boolean }> = ({ children, anh = "#FFB050", k = 0.4, cot = true }) => <g>
  <TuongDen y1={1230} /><CuaSong x={742} y={380} w={250} h={470} song /><TranDen y={150} /><LongDen x={150} y={140} s={0.95} d={170} />
  <g transform="translate(150 700)"><rect x={-62} y={-150} width={124} height={420} fill="#221C26" stroke="#E2B84A" strokeWidth={7} />{["TÂM", "SÁNG"].map((c, i) => <text key={c} x={0} y={-10 + i * 120} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={36} fill="#E2B84A" textAnchor="middle">{c}</text>)}<path d="M-30 -100 q15 -16 30 0 q15 16 30 0 M-30 210 q15 -16 30 0 q15 16 30 0" stroke="#A87C22" strokeWidth={5} fill="none" /></g>
  <NenHoa y0={1230} vx={440} /><Quang x={1250} y={1000} r={1150} k={k} c={anh} />{cot && <CotThen x={430} y={1520} w={168} h={1800} />}
  {children}<Oi k={0.5} />
</g>;

/** cung văn: ông Đằng ôm đàn nguyệt, người trẻ gõ phách; gốc = chỗ ông Đằng */
export const Dang: React.FC<{ x: number; y: number; s: number; o?: number; gay?: boolean; nhin?: number; p?: P2; mat?: RoiP["mat"]; dau?: number; flip?: boolean }> = ({ x, y, s, o, gay = true, nhin = -4, p, mat = "mo", dau = 0 }) => { const f = useCurrentFrame(), h = tay(x, y, s), g = gay ? Math.sin(f / 2.3) * 5 : 0; return <g>
  <Roi who="dang" x={x} y={y} s={s} xep nhin={nhin} mat={mat} o={o} dau={dau} khongT khongP />
  <DanNguyet x={x + 12 * s} y={y - 66 * s} s={s * 0.46} r={-58} rung={gay} />
  <Roi who="dang" x={x} y={y} s={s} xep chiTay t={h(-78, -118)} p={p ?? h(24, -64 + g)} gt={1} gp={p ? 1 : -1} />
</g>; };
export const GoPhach: React.FC<{ x: number; y: number; s: number; nhin?: number }> = ({ x, y, s, nhin = -4 }) => { const f = useCurrentFrame(), h = tay(x, y, s), g = Math.max(0, Math.sin(f / 4)) * 14; return <g><Roi who="cv2" x={x} y={y} s={s} xep nhin={nhin} khongT khongP /><Phach x={x} y={y - 34 * s} s={s * 0.42} go={Math.max(0, Math.sin(f / 4))} /><Roi who="cv2" x={x} y={y} s={s} xep chiTay t={h(-34, -52)} p={h(46, -78 + g)} /></g>; };
/** hai hầu dâng quỳ hai bên chiếu, tay chắp gọn trước bụng */
export const HauDang: React.FC<{ s?: number; y?: number; xa?: number; bot?: "mien" | "hau2" }> = ({ s = 1.2, y = 1530, xa = 400, bot }) => <g>{([["mien", -1], ["hau2", 1]] as const).filter(([w]) => w !== bot).map(([w, q]) => { const x = 540 + q * xa, h = tay(x, y, s); return <Roi key={w} who={w} x={x} y={y} s={s} quy nhin={-q * 5} mat="mo" t={h(-9, -92)} p={h(9, -92)} />; })}</g>;

export type LoaiGia = "quan" | "chau" | "muoi" | "bo" | "chin" | "cau";
/** Nhu hầu từng giá. (x,y) giữa hai bàn chân, s cỡ. vong: còn vòng bạc ở cổ tay. them: đổi mặt */
export const Gia: React.FC<{ k: LoaiGia; x: number; y: number; s: number; lung?: boolean; vong?: boolean; khoc?: boolean; cham?: number; phat?: boolean }> = ({ k, x, y, s, lung, vong, khoc, cham = 1, phat }) => {
  const f = useCurrentFrame() / cham, h = tay(x, y, s);
  if (k === "quan") { const a = Math.sin(f / 13), b = Math.cos(f / 13), t = h(-96 - 6 * b, -238 - 34 * a), p = h(96 + 6 * b, -250 + 34 * a), q: Omit<RoiP, "who"> = { x, y, s, ng: a * 2.4, t, p, gt: -1, gp: 1, dai: 60, lung, vong: vong ? "p" : undefined }; return <g>
    <Roi who="nhuQuan" {...q} khongT khongP /><KiemGo x={t[0]} y={t[1]} s={s * 0.52} r={-22 + a * 13} /><KiemGo x={p[0]} y={p[1]} s={s * 0.52} r={34 + a * 22} /><Roi who="nhuQuan" {...q} chiTay /></g>; }
  if (k === "chau") { const a = f / 9, t = h(-90 + 9 * Math.cos(a), -246 - 26 * Math.sin(a)), p = h(90 + 9 * Math.cos(a), -246 + 26 * Math.sin(a)), q: Omit<RoiP, "who"> = { x, y, s, ng: Math.sin(a) * 3, t, p, gt: -1, gp: 1, dai: 60, lung, vong: vong ? "p" : undefined }; return <g>
    <Quang x={x} y={y - 300 * s} r={330 * s} k={0.55} c="#FFB050" /><Roi who="nhuChau" {...q} khongT khongP /><BoMoi x={t[0]} y={t[1]} s={s * 0.42} r={-15 + Math.cos(a) * 9} i={0} /><BoMoi x={p[0]} y={p[1]} s={s * 0.42} r={15 + Math.cos(a) * 9} i={1} /><Roi who="nhuChau" {...q} chiTay /></g>; }
  if (k === "muoi") { const g = Math.max(0, Math.sin(f / 13)) * 7, t = phat ? h(-88, -132) : h(-80, -152), p = phat ? h(88, -120 + g) : h(64, -50); return <g>
    <Roi who="nhuMuoi" x={x} y={y} s={s} xep cui={g} dau={g * 0.4} mat="mo" khongT khongP lung={lung} />{phat ? <g><ToTien x={t[0] - 20 * s} y={t[1] - 12 * s} s={s * 0.42} r={-14} /><ToTien x={p[0] + 20 * s} y={p[1] - 12 * s} s={s * 0.42} r={14} c="#7CBF8A" /></g> : <Chen x={t[0]} y={t[1] - 9 * s} s={s * 0.8} />}<Roi who="nhuMuoi" x={x} y={y} s={s} xep chiTay t={t} p={p} gt={-1} gp={phat ? 1 : -1} vong={vong ? "p" : undefined} /></g>; }
  if (k === "bo") { const a = Math.sin(f / 22), m = h(0 + a * 14, -172 + a * 6), r = 58 + a * 9, v = (d: number): P2 => [m[0] + Math.sin(r / 57.3) * d * s, m[1] - Math.cos(r / 57.3) * d * s], t = v(-46), p = v(48); return <g>
    <Roi who="nhuBo" x={x} y={y} s={s} ng={a * 2.6} mat={khoc ? "xuong" : "mo"} nuocMat={khoc} e={khoc ? "sad" : "neutral"} mieng="neutral" khongT khongP lung={lung} /><Cheo x={m[0]} y={m[1]} s={s * 0.5} r={r} /><Roi who="nhuBo" x={x} y={y} s={s} ng={a * 2.6} chiTay t={t} p={p} vong={vong ? "p" : undefined} /></g>; }
  if (k === "chin") { const a = Math.sin(f / 11), b = Math.cos(f / 11), t = h(-98 - 5 * b, -206 - 22 * a), p = h(98 + 5 * b, -206 + 22 * a), q: Omit<RoiP, "who"> = { x, y, s, ng: a * 5, t, p, gt: -1, gp: 1, dai: 60, lung }; return <g>
    <Roi who="nhuChin" {...q} e="happy" mat="mo" khongT khongP /><QuatHong x={t[0]} y={t[1]} s={s * 0.42} r={-66 + a * 10} /><QuatHong x={p[0]} y={p[1]} s={s * 0.42} r={66 + a * 10} /><Roi who="nhuChin" {...q} chiTay /></g>; }
  const nh = Math.abs(Math.sin(f / 8)) * 34 * s * 0.6, Y = y - nh, H = tay(x, Y, s), w = Math.sin(f / 5) * 10, t = H(-86, -190), p = H(94 + w, -300 - w); return <g>
    <ellipse cx={x} cy={y} rx={56 * s * (1 - nh / 200)} ry={8 * s} fill="#000" opacity={0.25} /><Roi who="nhuCau" x={x} y={Y} s={s} ng={Math.sin(f / 8) * 5} t={t} p={p} gt={-1} gp={1} e="happy" mat="cuoi" cuoiTo lung={lung} />{vach(3).map((_, i) => <VienKeo key={i} x={p[0] - 14 + i * 14} y={p[1] - 16 - (i % 2) * 14} s={0.36 * s * 0.5} r={i * 60} c={["#F2425A", "#4EB0E8", "#6AC04E"][i]} />)}</g>;
};
/** kẹo bay từ a tới b theo vòng cung, lặp */
export const KeoBay: React.FC<{ a: P2; b: P2; n?: number; cao?: number; s?: number; chu?: number }> = ({ a, b, n = 8, cao = 260, s = 0.8, chu = 46 }) => { const f = useCurrentFrame(); return <g>{vach(n).map((_, i) => { const t = ((f + i * (chu / n) * 1.3) % chu) / chu, lx = ((i * 37) % 90) - 45, x = a[0] + (b[0] + lx * 2 - a[0]) * t, y = a[1] + (b[1] + lx - a[1]) * t - Math.sin(t * Math.PI) * (cao + lx); return <VienKeo key={i} x={x} y={y} s={s} r={f * 6 + i * 50} c={["#F2425A", "#4EB0E8", "#6AC04E", "#F6B62E"][i % 4]} />; })}</g>; };
