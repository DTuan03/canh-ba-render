import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { ChieuCoi } from "./ChauNuocChung";
import { DanNguyet } from "./DatGiaChung";
import { L, len, Ng, Roi, useNoi, vach, type P2 } from "./GuiVangNguoi";
import { DenLong, GiayNau, GoiVai, HomSon, HopThiec, Nhan, SoCongDuc, VANG, VoXanh } from "./GuiVangChung";

/* ĐIỆN THẦY UẨN (xóm Đông, Gia Bình, dựng): gian điện tường XANH RÊU sẫm, cột son đỏ thẫm, cửa võng gỗ thếp vàng, hai đèn lồng giấy vàng.
 * Chính giữa là BAN THỜ VỌNG BÀ CHÚA KHO: khám nhỏ sơn son, rèm vàng KHÉP KÍN (không tượng, không hiện Bà), bảng đỏ chữ vàng "BÀ CHÚA KHO";
 * trên ban (mặt ban y ≈ 820) là CÁI HÒM SƠN SON khóa đồng, vàng mã, mâm quả. Chiếu hầu đỏ giữa gian, chiếu cói phía dưới.
 * Bảng màu: xanh rêu + son đỏ + vàng đồng; đêm canh hầu thì đèn đỏ hắt (khác điện vàng nghệ le-bao-do, điện tím neon dat-gia-ong-bay). */
type Gio = "dem" | "ngay";
/** zoom quanh điểm (cx, cy) với hệ số k, đặt điểm ấy ở (tx, ty) của khung */
const Z = (cx: number, cy: number, k: number, tx = 540, ty = 900) => `translate(${tx - cx * k} ${ty - cy * k}) scale(${k})`;
const VangMa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{vach(5).map((_, i) => <g key={i} transform={`translate(${(i % 3) * 40 - 40} ${-Math.floor(i / 3) * 26})`}><path d="M-22 0 L-16 -20 H16 L22 0Z" fill={VANG} stroke={L} strokeWidth={3} /><path d="M-12 -10 H12" stroke="#B8862A" strokeWidth={3} /></g>)}</g>;
const Gian: React.FC<{ g: Gio; hom?: { mo?: number; trong?: "goi" | "rong" | "day" } | null }> = ({ g, hom = {} }) => {
  const f = useCurrentFrame(), dem = g === "dem";
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={1360} fill={dem ? "#1C3028" : "#3A5A4A"} />
      {vach(30).map((_, i) => <path key={i} d={`M${(i % 6) * 210 - 60} ${330 + Math.floor(i / 6) * 150} q40 -30 80 0 t80 0`} stroke={dem ? "#2A4438" : "#4A6E5A"} strokeWidth={6} fill="none" opacity={0.6} />)}
      {/* xà, cửa võng thếp vàng */}<path d="M-300 0 H1380 V120 H-300Z" fill="#3A1A10" stroke={L} strokeWidth={8} /><path d="M80 150 H1000 V210 Q880 196 840 270 Q700 230 540 250 Q380 230 240 270 Q200 196 80 210Z" fill="#8A1A16" stroke={L} strokeWidth={7} strokeLinejoin="round" />{vach(9).map((_, i) => <path key={i} d={`M${120 + i * 100} 170 q25 30 50 0`} stroke={VANG} strokeWidth={5} fill="none" />)}<path d="M96 160 H984" stroke={VANG} strokeWidth={5} />
      {/* cột son */}{[70, 1010].map((x) => <g key={x}><rect x={x - 36} y={100} width={72} height={960} fill="#7A1A16" stroke={L} strokeWidth={8} /><path d={`M${x - 18} 120 V1050`} stroke="#B8302A" strokeWidth={10} opacity={0.6} /><path d={`M${x - 36} 300 h72 M${x - 36} 900 h72`} stroke={VANG} strokeWidth={6} /></g>)}
      {/* khám Bà Chúa Kho: rèm vàng khép kín */}<g>
        <rect x={330} y={300} width={420} height={500} fill="#6A0E10" stroke={L} strokeWidth={9} /><path d="M330 300 Q540 240 750 300" fill="#A81A1A" stroke={L} strokeWidth={7} /><Quang x={540} y={560} r={300} k={dem ? 0.7 : 0.4} c="#FFC060" />
        <rect x={380} y={330} width={320} height={70} rx={8} fill="#B8141C" stroke={L} strokeWidth={5} /><Chu x={540} y={378} s={40} c={VANG} a="middle" b={900} w={280}>BÀ CHÚA KHO</Chu>
        {[0, 1].map((i) => <path key={i} d={i ? `M540 410 Q600 ${560 + Math.sin(f / 40) * 6} 560 790 H730 V410Z` : `M540 410 Q480 ${560 + Math.sin(f / 40) * 6} 520 790 H350 V410Z`} fill="#E8B83A" stroke={L} strokeWidth={5} strokeLinejoin="round" />)}
        {vach(6).map((_, i) => <path key={i} d={`M${370 + i * 60 + (i > 2 ? 40 : 0)} 420 V780`} stroke="#C89020" strokeWidth={4} opacity={0.6} />)}<path d="M350 410 H730" stroke="#C82020" strokeWidth={10} />
      </g>
      {/* ban thờ: mặt ban y 820, yếm đỏ thêu vàng */}<g><path d="M230 820 H850 V860 H230Z" fill="#5A1A10" stroke={L} strokeWidth={8} /><path d="M246 860 H834 V1050 H246Z" fill="#9A1A1E" stroke={L} strokeWidth={8} /><path d="M270 890 H810 M270 1020 H810" stroke={VANG} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M${300 + i * 120} 960 q30 -30 60 0 q-30 30 -60 0`} stroke={VANG} strokeWidth={4} fill="none" />)}
        {/* bát hương, nến, vàng mã, mâm quả */}{[300, 780].map((x, i) => <g key={x}><path d={`M${x - 30} 820 Q${x - 30} 780 ${x} 780 Q${x + 30} 780 ${x + 30} 820Z`} fill="#E8DCC0" stroke={L} strokeWidth={4} />{[-10, 0, 10].map((d) => <path key={d} d={`M${x + d} 782 V740`} stroke="#C8302A" strokeWidth={3} />)}<path d={`M${x} 740 q${8 + Math.sin(f / 7 + i) * 8} -40 0 -80 t${Math.sin(f / 9 + i) * 10} -60`} stroke="#F4F0E6" strokeWidth={4} fill="none" opacity={0.45} /></g>)}
        {[260, 820].map((x) => <g key={x}><rect x={x - 8} y={740} width={16} height={80} fill="#F2E8D0" stroke={L} strokeWidth={3} /><ellipse cx={x} cy={732} rx={7} ry={11} fill="#FFB040" /><Quang x={x} y={730} r={60} k={0.7} c="#FFA040" /></g>)}
        <VangMa x={380} y={818} s={0.7} /><VangMa x={700} y={818} s={0.7} />
      </g>
      {hom && <HomSon x={540} y={820} s={0.6} mo={hom.mo ?? 0} trong={hom.trong ?? "rong"} />}
      {/* kệ đồ hầu bên phải, trống chầu bên trái */}<g><rect x={870} y={560} width={110} height={300} fill="#5A2A16" stroke={L} strokeWidth={6} />{vach(3).map((_, i) => <path key={i} d={`M870 ${640 + i * 80} H980`} stroke={L} strokeWidth={5} />)}{[["#C21E24", 610], ["#E8B83A", 690], ["#2A6AAE", 770]].map(([c, y]) => <path key={y as number} d={`M884 ${y} q42 -24 84 0 v20 h-84Z`} fill={c as string} stroke={L} strokeWidth={3} />)}<g transform="translate(160 900)"><ellipse rx={70} ry={20} fill="#C8A878" stroke={L} strokeWidth={5} /><path d="M-70 0 V110 Q0 130 70 110 V0" fill="#8A2A1A" stroke={L} strokeWidth={6} /><ellipse cy={0} rx={60} ry={14} fill="#E8D8B0" /></g></g>
      <DenLong x={190} y={430} s={0.9} /><DenLong x={890} y={430} s={0.9} />
      {/* nền gạch nâu đỏ, chiếu hầu đỏ, chiếu cói */}<rect x={-300} y={1050} width={1680} height={1100} fill="#5A3428" /><path d="M-300 1050 H1380" stroke={L} strokeWidth={8} />{vach(9).map((_, i) => <path key={i} d={`M${-420 + i * 230} 2000 L${110 + i * 105} 1050`} stroke="#4A2820" strokeWidth={4} />)}
      <ChieuCoi q={[[40, 1440], [1040, 1440], [1260, 2000], [-180, 2000]]} v="#3A6A4A" c="#DCC080" n={10} />
      <path d="M240 1110 H840 L900 1440 H180Z" fill="#B8141C" stroke={L} strokeWidth={8} strokeLinejoin="round" /><path d="M262 1130 H818 L868 1420 H212Z" fill="none" stroke={VANG} strokeWidth={5} />
      {dem ? <g><rect x={-300} y={-300} width={1680} height={2600} fill="#14040A" opacity={0.3} /><Quang x={540} y={700} r={760} k={0.45} c="#FF5A3A" /></g> : <Quang x={540} y={600} r={800} k={0.3} c="#FFF0C8" />}
    </g>
  );
};

/* ---------- người ---------- */
/** thanh đồng ngồi trên chiếu hầu (cô Huyên): kieu ong = giá Ông Hoàng Cả ngự (nghiêm, thẳng) · trang = áo trắng chờ hầu · gục = giá thăng · tinh = tỉnh, run */
type HP = { x?: number; y?: number; s?: number; kieu?: "ong" | "trang" | "guc" | "tinh"; o?: number; nhin?: number; dau?: number; t?: P2; p?: P2 };
const Huyen: React.FC<HP> = ({ x = 540, y = 1400, s = 2.0, kieu = "ong", o, nhin = 0, dau = 0, t, p }) => {
  const goi: [P2, P2] = [[x - 70 * s / 2, y - 60 * s / 2], [x + 70 * s / 2, y - 60 * s / 2]];
  if (kieu === "guc") return <Roi who="huyenUot" x={x} y={y} s={s} quy e="sad" mat="nham" mieng="neutral" cui={24} dau={dau || -14} ng={10} t={t ?? [x - 40 * s, y - 20 * s]} p={p ?? [x + 50 * s, y - 14 * s]} />;
  if (kieu === "tinh") return <Roi who="huyenUot" x={x} y={y} s={s} quy e="cry" mat="khoc" mieng="sad" o={o} nhin={nhin} dau={dau} cui={6} t={t ?? goi[0]} p={p ?? goi[1]} />;
  if (kieu === "trang") return <Roi who="huyenTrang" x={x} y={y} s={s} quy e="neutral" mat="mo" mieng="neutral" o={o} nhin={nhin} dau={dau} t={t ?? goi[0]} p={p ?? goi[1]} />;
  return <Roi who="huyenOng" x={x} y={y} s={s} quy e="determined" mat="mo" mieng="neutral" o={o} nhin={nhin} dau={dau} t={t ?? goi[0]} p={p ?? goi[1]} />;
};
const HauDang: React.FC<{ quay?: boolean }> = ({ quay }) => <g><Ng who="hd1" x={250} y={1350} size={430} p="kneel" seed={2} e={quay ? "surprised" : "neutral"} /><Ng who="hd2" x={830} y={1350} size={430} p="kneel" flip seed={8} e={quay ? "surprised" : "neutral"} /></g>;
const CungVan: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 120, y = 1600, s = 1.6 }) => { const k = s / 2; return <g><Roi who="cv" x={x} y={y} s={s} quy e="neutral" mat="mo" mieng="neutral" nhin={6} dau={4} t={[x + 40 * k, y - 330 * k]} p={[x + 10 * k, y - 190 * k]} /><DanNguyet x={x + 10 * k} y={y - 170 * k} s={0.8 * k} r={50} rung /><Roi who="cv" x={x} y={y} s={s} quy chiTay t={[x + 40 * k, y - 330 * k]} p={[x + 10 * k, y - 190 * k]} /></g>; };
const Uan: React.FC<{ x: number; y: number; s: number; e?: "neutral" | "happy" | "surprised" | "sad" | "determined"; mat?: "mo" | "to" | "nham"; o?: number; nhin?: number; t?: P2; p?: P2; quy?: boolean; cui?: number; dau?: number; ng?: number }> = ({ x, y, s, e = "neutral", mat = "mo", o, nhin = -5, t, p, quy = true, cui = 0, dau = 0, ng = 0 }) =>
  <Roi who="uan" x={x} y={y} s={s} quy={quy} e={e} mat={mat} mieng={e === "happy" ? "happy" : "neutral"} o={o} nhin={nhin} t={t} p={p} cui={cui} dau={dau} ng={ng} />;
/** hàng người ngồi dưới chiếu, quay lưng (nhìn lên ban). dung: số người đã đứng dậy (theo thứ tự) */
const DUOI: [string, number, number, number][] = [["k1", 160, 1560, 1], ["k2", 330, 1590, 2], ["k3", 520, 1610, 3], ["k4", 720, 1590, 4], ["k5", 900, 1570, 5], ["k6", 60, 1740, 6], ["k7", 250, 1780, 7], ["k8", 450, 1800, 8], ["k9", 660, 1790, 9], ["k10", 860, 1770, 10], ["k11", 1020, 1760, 11]];
const Duoi: React.FC<{ dung?: number; bot?: number }> = ({ dung = 0, bot = 0 }) => <g>{DUOI.slice(0, DUOI.length - bot).map(([w, x, y, i]) => i <= dung ? <Ng key={`d${i}`} who={w} x={x} y={y + 10} size={520} back seed={i} /> : <Ng key={`k${i}`} who={w} x={x} y={y} size={400} p="kneel" back seed={i} />)}</g>;

const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g: Gio = has("ngay") ? "ngay" : "dem", noi = useNoi("Dien", variant);
  const homMo = has("gui") ? 1 : has("mo") ? len(f, 10, 40, 0, 1) : 0;
  const tr = has("ban") ? Z(540, 640, 1.55) : has("gui") && has("gan") ? Z(700, 820, 1.6, 540, 820) : has("gui") ? Z(540, 900, 1.25) : has("mat") ? Z(540, 960, 2.7, 540, 780) : has("ngoiThang") ? Z(560, 1180, 1.75) : has("giaHuyen") ? Z(540, 1180, 1.45) : has("huyenNgoi") ? Z(540, 1180, 1.55) : has("so") ? Z(640, 1200, 1.45) : has("hoi") ? Z(700, 1200, 1.5) : has("thang") ? Z(640, 1180, 1.45) : has("kiem") ? Z(560, 1320, 1.4) : has("chiEm") ? Z(520, 1180, 2.0) : has("anh") ? Z(560, 1260, 1.7) : has("goi") ? Z(560, 1200, 1.5) : has("giaCu") ? Z(560, 1180, 1.4) : has("hauTa") ? Z(540, 1200, 1.2) : has("bienBan") ? Z(560, 1250, 1.35) : has("dong") ? Z(540, 1250, 1.12) : has("dung") ? Z(540, 1250, 1.1) : has("giaXa") ? Z(540, 1150, 1.05) : undefined;
  return (
    <g>
      <g transform={tr}>
        <Gian g={g} hom={has("kiem") || has("chiEm") || has("anh") ? null : { mo: homMo, trong: has("gui") ? "goi" : "rong" }} />
        {/* 2c · nhìn từ cuối điện: giá Ông Hoàng Cả ngự trên cô Huyên, người dưới chiếu quay lưng */}
        {has("giaXa") && <g><HauDang /><Huyen kieu="ong" /><CungVan /><Uan x={930} y={1520} s={1.8} /><Duoi /></g>}
        {/* 7c · hai năm trước: thầy Uẩn cầm tay bà cụ, đặt gói vải đỏ vào hòm */}
        {has("gui") && <g><Roi who="cu" x={360} y={1440} s={2.0} e="neutral" mat="mo" mieng="neutral" nhin={7} dau={6} t={[320, 1060]} p={[560, 1030]} /><Uan x={820} y={1450} s={2.2} quy={false} e="happy" o={has("noi") ? noi : 0} nhin={-7} dau={-6} t={[640, 1030]} p={[900, 1150]} /><Roi who="cu" x={360} y={1440} s={2.0} chiTay khongT p={[560, 1030]} /><GoiVai x={600} y={1010} s={0.6} /></g>}
        {/* 9 · cuối năm, canh hầu tạ: thầy Uẩn ngồi đọc tên trong sổ công đức, con nhang chắp tay dưới chiếu */}
        {has("hauTa") && <g><HauDang /><Uan x={540} y={1420} s={2.0} e="neutral" mat="mo" o={0} nhin={0} cui={10} t={[470, 1270]} p={[610, 1270]} /><SoCongDuc x={540} y={1290} s={0.36} mo /><CungVan /><Duoi /></g>}
        {/* 9b · giá Ông Hoàng Cả các năm trước (một con nhang nam hầu), thầy ngồi cạnh cầm sổ */}
        {has("giaCu") && <g><HauDang /><Roi who="namOng" x={500} y={1400} s={2.0} quy e="determined" mat="mo" mieng="neutral" t={[430, 1340]} p={[570, 1340]} /><Uan x={800} y={1460} s={1.9} e="happy" nhin={-6} t={[720, 1330]} p={[860, 1340]} /><SoCongDuc x={780} y={1330} s={0.3} r={-10} /><CungVan /></g>}
        {/* 21b · tối mười tám tháng Chạp: điện đông kín; bố ôm vở, ông Kiêm ôm hộp thiếc ở tiền cảnh */}
        {has("dong") && <g><HauDang /><Huyen kieu="trang" s={1.8} /><CungVan /><Uan x={930} y={1520} s={1.8} /><Duoi /><Roi who="bo" x={190} y={2000} s={2.3} e="sad" mat="mo" mieng="neutral" nhin={5} dau={-6} t={[150, 1660]} p={[260, 1650]} /><VoXanh x={205} y={1650} s={0.3} r={8} /><Roi who="bo" x={190} y={2000} s={2.3} chiTay t={[150, 1660]} p={[260, 1650]} /><Roi who="kiem" x={900} y={2010} s={2.3} e="sad" mat="mo" mieng="neutral" nhin={-5} t={[830, 1680]} p={[960, 1680]} /><HopThiec x={895} y={1700} s={0.34} /><Roi who="kiem" x={900} y={2010} s={2.3} chiTay t={[830, 1680]} p={[960, 1680]} /></g>}
        {/* 21c · cô Huyên áo trắng ngồi chiếu hầu, chờ lên giá */}
        {has("huyenNgoi") && <g><HauDang /><Huyen kieu="trang" /><CungVan /></g>}
        {/* 22 · cô Huyên áo đỏ thêu rồng, khăn xếp, hầu giá Ông Hoàng Cả */}
        {has("giaHuyen") && <g><HauDang /><Huyen kieu="ong" t={[460, 1180]} p={[620, 1180]} /><CungVan /><Uan x={910} y={1500} s={1.8} /></g>}
        {/* 22b · thầy Uẩn đặt cuốn sổ công đức trước mặt cô */}
        {has("so") && <g><HauDang /><Huyen kieu="ong" nhin={0} /><Uan x={820} y={1470} s={2.0} ng={-10} dau={-10} nhin={-7} e="happy" t={[640, 1390]} p={[900, 1330]} /><SoCongDuc x={630} y={1395} s={0.26} r={-6} /></g>}
        {/* 22c · cô không mở sổ, ngồi thẳng, hai bàn tay úp lên gối; bà Mến khẽ chắp tay */}
        {has("ngoiThang") && <g><HauDang /><Huyen kieu="ong" y={1400 - len(f, 0, 30, 0, 10)} t={[470, 1360]} p={[610, 1360]} /><SoCongDuc x={540} y={1412} s={0.24} /><Roi who="baMen" x={880} y={1760} s={2.2} quy e="neutral" mat="mo" mieng="neutral" nhin={-6} dau={-4} t={[836, 1430]} p={[856, 1426]} /></g>}
        {/* 23 · cận mặt cô Huyên: mắt khác hẳn, nghiêm, xa (giá Ông nói) */}
        {has("mat") && <g><Huyen kieu="ong" o={noi} /></g>}
        {/* 24 · dưới chiếu từng người đứng dậy; thầy Uẩn ngồi cứng như tượng */}
        {has("dung") && <g><HauDang /><Huyen kieu="ong" s={1.8} /><CungVan /><Uan x={930} y={1520} s={1.8} e="surprised" mat="to" nhin={-2} /><Duoi dung={Math.floor(len(f, 5, 150, 0, 11))} /></g>}
        {/* 24b · tên thứ mười hai: cô gọi tên mẹ mình; bố ở tiền cảnh, nước mắt */}
        {has("goi") && <g><HauDang /><Huyen kieu="ong" o={0} /><Roi who="bo" x={260} y={1960} s={2.4} e="cry" mat="khoc" mieng="sad" nhin={5} dau={-8} t={[220, 1620]} p={[330, 1610]} /><VoXanh x={280} y={1610} s={0.3} r={-10} /><Roi who="bo" x={260} y={1960} s={2.4} chiTay t={[220, 1620]} p={[330, 1610]} /></g>}
        {/* 25 · giá Ông quay sang thầy Uẩn hỏi */}
        {has("hoi") && <g><Ng who="hd1" x={250} y={1350} size={430} p="kneel" seed={2} /><Huyen kieu="ong" x={520} o={noi} nhin={8} dau={10} /><Uan x={880} y={1480} s={2.0} e="surprised" mat="to" nhin={-7} t={[820, 1360]} p={[960, 1360]} /></g>}
        {/* 26 · Ông thăng: cô gục xuống chiếu; thầy không đứng dậy được, tay bám mép ban */}
        {has("thang") && <g><HauDang quay /><Huyen kieu="guc" /><Uan x={870} y={1330} s={1.9} e="surprised" mat="to" nhin={-4} t={[800, 1050]} p={[930, 1250]} /></g>}
        {/* 27 · ông Kiêm đặt hộp nhẫn và tờ giấy có chữ ký thầy lên chiếu */}
        {has("kiem") && <g><HomSon x={540} y={820} s={0.6} /><Huyen kieu="guc" x={400} /><Roi who="kiem" x={720} y={1520} s={2.0} quy e="sad" mat="mo" mieng="neutral" nhin={-7} ng={-8} dau={-8} t={[600, 1410]} p={[700, 1420]} /><HopThiec x={590} y={1430} s={0.3} mo nhan={10} /><GiayNau x={710} y={1428} s={0.14} r={8} /><Uan x={940} y={1440} s={1.7} e="surprised" mat="to" nhin={-6} /></g>}
        {/* 28 · cô Huyên tỉnh, cầm chiếc nhẫn khắc tên mẹ, nhìn bố (nói) */}
        {has("chiEm") && <g><Huyen kieu="tinh" x={470} o={noi} nhin={6} dau={6} t={[480, 1250]} p={[560, 1250]} /><Nhan x={520} y={1236} s={0.4} nghieng={0.3} /><HopThiec x={560} y={1440} s={0.3} mo nhan={9} /></g>}
        {/* 28b · bố đáp (nghẹn), cô Huyên bên cạnh */}
        {has("anh") && <g><Huyen kieu="tinh" x={380} nhin={6} dau={6} /><Roi who="bo" x={760} y={1500} s={2.2} quy e="cry" mat="khoc" mieng="sad" o={noi} nhin={-6} dau={-6} t={[690, 1380]} p={[820, 1380]} /><VoXanh x={760} y={1380} s={0.26} r={4} /></g>}
        {/* 29 · ban ngày: công an xã lập biên bản ở điện, thầy Uẩn ngồi cúi đầu */}
        {has("bienBan") && <g><Uan x={720} y={1420} s={2.0} e="sad" mat="nham" cui={16} dau={-6} /><Roi who="ca1" x={380} y={1440} s={2.0} quy e="determined" mat="mo" mieng="neutral" nhin={4} cui={8} t={[400, 1300]} p={[500, 1300]} /><g transform="translate(450 1310) rotate(-6)"><rect x={-90} y={-60} width={180} height={120} fill="#F8F6EE" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M-70 ${-40 + i * 20} h${120 - (i % 2) * 30}`} stroke="#3A3440" strokeWidth={4} />)}</g><Roi who="ca1" x={380} y={1440} s={2.0} quy chiTay t={[400, 1300]} p={[500, 1300]} /></g>}
      </g>
      <Oi k={g === "dem" ? 0.5 : 0.3} c="#08040A" />
    </g>
  );
};

export const DIEN_BG: Record<string, BgTap> = {
  guiVangDien: {
    label: "Điện thầy Uẩn (dựng): tường xanh rêu, cột son, khám Bà Chúa Kho rèm vàng khép kín, bảng BÀ CHÚA KHO, hòm sơn son khóa đồng trên ban (mặt ban y≈820), chiếu hầu đỏ (thanh đồng ngồi x≈540 y≈1400), chiếu cói dưới (người vẽ sẵn)",
    variants: { ngay: "ban ngày (mặc định là đêm canh hầu)", ban: "cận ban thờ vọng và cái hòm, không người", giaXa: "nhìn từ cuối điện: giá Ông Hoàng Cả ngự trên cô Huyên", gui: "thầy Uẩn cầm tay bà cụ đặt gói vải đỏ vào hòm", gan: "(với gui) phóng gần thầy", hauTa: "thầy ngồi đọc tên trong sổ công đức", giaCu: "giá Ông Hoàng Cả các năm trước (con nhang nam)", dong: "điện đông kín, bố ôm vở, ông Kiêm ôm hộp thiếc", huyenNgoi: "cô Huyên áo trắng ngồi chiếu hầu", giaHuyen: "cô Huyên hầu giá Ông Hoàng Cả", so: "thầy đặt sổ công đức trước mặt cô", ngoiThang: "cô ngồi thẳng, tay úp gối; bà Mến chắp tay", mat: "cận mặt giá Ông", dung: "dưới chiếu từng người đứng dậy", goi: "tên thứ mười hai, bố khóc ở tiền cảnh", hoi: "giá Ông quay sang hỏi thầy", thang: "giá thăng, thầy bám mép ban", kiem: "ông Kiêm đặt hộp nhẫn, giấy gửi nấu lên chiếu", chiEm: "cô Huyên tỉnh cầm nhẫn", anh: "bố đáp, cô bên cạnh", bienBan: "công an xã lập biên bản", mo: "hòm mở dần", noi: "người vẽ sẵn mở miệng theo giọng cảnh" },
    render: (v) => <Dien variant={v} />,
  },
};
