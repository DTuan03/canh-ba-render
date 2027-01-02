import React from "react";
import type { BgTap } from "./kieu";
import { AnhSang, CayDai, CuaDen, DaiToi, DenDau, DienThoai, L, Loe, Nen, Oi, Quang, SanGach, TayNai, Troi, useHas, XeMay } from "./MeConSongChung";
import { DO_D, Hon, KIM, len, Mat, Roi, useNhip, vach } from "./MeConSongNguoi";

/* ĐỀN MẪU đầu làng (dựng): meConSongDen. Cửa son hai cánh, đèn dầu treo hiên phải, gốc đại bên trái, sân gạch. Đêm chàm, trong đền đỏ. */
const San: React.FC<{ g: "chieu" | "dem" | "som"; mo?: number; den?: number; s?: number; x?: number; y?: number; trong?: React.ReactNode; dai?: boolean; vung?: boolean }> = ({ g, mo, den, s = 1, x = 560, y = 1180, trong, dai = true, vung = true }) => <g><Troi g={g} y={1300} mx={180} my={250} /><path d="M-300 1130 Q0 1040 300 1120 T900 1100 T1380 1130 V1300 H-300Z" fill={g === "dem" ? "#1E2A3E" : "#6E8E62"} stroke={L} strokeWidth={5} /><SanGach y={y + 130 * s} c="#A8745A" d="#7C5040" /><CuaDen x={x} y={y} s={s} mo={mo} den={den} trong={trong} />{vung && (mo ?? 0) > 0 && <g style={{ mixBlendMode: "screen" }}><path d={`M${x - 170 * s} ${y + 130 * s} L${x - 520 * s} 2300 H${x + 520 * s} L${x + 170 * s} ${y + 130 * s}Z`} fill="#FF4A2A" opacity={0.32 * (mo ?? 0)} /></g>}{dai && <CayDai x={90} y={y + 300 * s} s={0.92 * s} />}</g>;
/** nền đỏ trong đền cho cận Mẫu */
const NenDo: React.FC = () => <g><Nen c={["#5E0E0C", "#B42A1A", "#E8743A"]} y={2300} />{[-1, 1].map((q) => <rect key={q} x={540 + q * 440 - 46} y={-300} width={92} height={2600} fill={DO_D} stroke={L} strokeWidth={7} />)}{[-1, 1].map((q) => <g key={q}>{vach(7).map((_, i) => <path key={i} d={`M${540 + q * 440 - 46} ${100 + i * 260} q46 -60 92 0`} stroke={KIM} strokeWidth={9} fill="none" />)}</g>)}<Quang x={540} y={760} r={720} k={0.8} c="#FFE0A0" /><circle cx={540} cy={760} r={430} fill="none" stroke={KIM} strokeWidth={9} opacity={0.7} /><circle cx={540} cy={760} r={462} fill="none" stroke={KIM} strokeWidth={4} opacity={0.5} strokeDasharray="8 16" /></g>;
/** nền đêm sân đền cho cận mặt */
const NenDem: React.FC<{ do_?: boolean }> = ({ do_ }) => <g><Nen c={["#0E1230", "#1E2448", "#2E2A4A"]} y={2300} /><g opacity={0.85}><CuaDen x={do_ ? 900 : 200} y={1500} s={1.5} mo={do_ ? 1 : 0} den={do_ ? 0.6 : 1} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#0E0C22" opacity={0.45} /></g>;

const DenBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), { f, o, m1, mc } = useNhip("Den", variant), bay = Math.sin(f / 26) * 8;
  const mau = (x: number, y: number, s: number, k: object = {}) => <Roi who="csMau" x={x} y={y} s={s} e="neutral" mieng="neutral" t={[x - 26 * s, y - 175 * s]} p={[x + 26 * s, y - 175 * s]} {...k} />;
  // 4: đêm cuối: cửa đền đỏ, Tuấn quỳ quay lưng, vạt áo đỏ thêu vàng bước ra
  if (has("quyLung")) return <g><San g="dem" mo={1} den={1} trong={mau(0, 10, 1.12)} /><AnhSang a="dem" x={560} y={980} r={1250} k={0.5} /><Roi who="csTuan" x={560} y={1800} s={2} quy lung cui={4} /><Oi k={0.5} /></g>;
  // 4b: cận mặt Tuấn quỳ, ánh đỏ hắt
  if (has("matDo")) return <g><NenDem do_ /><Mat who="csTuan" x={480} y={940} R={285} e="cry" mieng="sad" mat="uot" nhin={4} nhinY={-3} run={0.6} /><rect x={-300} y={-300} width={1680} height={2600} fill="#FF3A1A" opacity={0.2} style={{ mixBlendMode: "multiply" }} /><Loe x={1000} y={700} r={760} k={0.5} c="#FF6A3A" /><Oi k={0.5} /></g>;
  // 5: chiều: mẹ khêu đèn, Tuấn ngồi xe máy chờ
  if (has("thap")) return <g><San g="chieu" den={len(f, 30, 60, 0.2, 1)} /><Roi who="csMe" x={740} y={1300} s={1.62} e="neutral" mieng="happy" mat="mo" nhinY={-3} p={[790, 830]} t={[700, 1090]} /><XeMay x={330} y={1660} s={0.92} /><Roi who="csTuan" x={300} y={1640} s={1.75} ghe e="angry" mieng="neutral" mat="mo" nhin={5} p={[425, 1370]} /><AnhSang a="chieu" x={620} y={900} r={1400} k={0.6} /><Oi k={0.3} /></g>;
  // 5b: cận mẹ bên ngọn đèn
  if (has("meDen")) return <g><Nen c={["#C86A4A", "#E8A468", "#8A4A3A"]} y={2300} /><DenDau x={800} y={300} s={2.1} k={len(f, 8, 30, 0.4, 1.1)} /><Mat who="csMe" x={400} y={960} R={255} e="neutral" mieng="happy" mat="mo" nhin={5} nhinY={-2} /><AnhSang a="den" x={760} y={700} r={1200} k={0.7} /><Loe x={800} y={620} r={460} k={0.4} /><Oi k={0.4} /></g>;
  // cảnh mời theo dõi: đền chiều muộn, đèn chưa thắp
  if (has("moi")) return <g><San g="chieu" den={0} /><AnhSang a="chieu" x={540} y={800} r={1300} k={0.85} /><Oi k={0.45} /></g>;
  // 27: mẹ đứng dưới đèn trước cửa đóng, áo bông nâu, tay nải, chân không chạm đất; Tuấn nấp gốc đại
  if (has("goCua")) return <g><San g="dem" den={1.05} s={1.12} y={1160} x={600} dai={false} /><g><Hon who="csMeBong" x={610} y={1330 + bay} s={1.75} e="neutral" mieng="neutral" mat="mo" nhinY={-1} o={o} khongT khongP cui={4} /><TayNai x={706} y={1010 + bay} s={0.62} /><Hon who="csMeBong" x={610} y={1330 + bay} s={1.75} chiTay t={[592, 1040 + bay]} p={[634, 1040 + bay]} /><ellipse cx={610} cy={1420} rx={90} ry={14} fill="#000" opacity={0.28} /></g><AnhSang a="dem" x={700} y={900} r={1000} k={0.7} /><Mat who="csTuan" x={225} y={1290} R={112} e="surprised" mieng="sad" mat="to" nhin={6} /><CayDai x={10} y={1760} s={1.5} lat /><Oi k={0.5} /></g>;
  // 27b: cận mặt mẹ dưới ngọn đèn, lễ phép xin
  if (has("xin")) return <g><Nen c={["#12143A", "#2A2450", "#3A2440"]} y={2300} /><rect x={-300} y={-300} width={620} height={2600} fill={DO_D} stroke={L} strokeWidth={9} /><path d="M40 -300 V2300 M250 -300 V2300" stroke="#B8362A" strokeWidth={12} /><DenDau x={880} y={170} s={1.7} k={1.1} /><Mat who="csMeBong" x={520} y={940} R={285} e="neutral" mieng="neutral" mat="uot" nhinY={-3} o={o} t={[440, 1560]} p={[600, 1560]} /><Loe x={880} y={430} r={560} k={0.4} /><AnhSang a="dem" x={680} y={760} r={1100} k={0.55} /><Oi k={0.45} /></g>;
  // 27c: Tuấn nấp sau gốc đại, nghe mẹ xin
  if (has("nap")) return <g><San g="dem" den={1} s={0.86} x={760} y={1120} dai={false} /><Hon who="csMeBong" x={760} y={1190 + bay * 0.6} s={1.25} lung t={[744, 1000]} p={[776, 1000]} /><AnhSang a="dem" x={820} y={860} r={900} k={0.8} /><Mat who="csTuan" x={410} y={1130} R={235} e="surprised" mieng="sad" mat="uot" nhin={6} run={0.8} /><CayDai x={20} y={2060} s={2.4} lat /><Oi k={0.5} /></g>;
  // 28: mặt Tuấn vỡ ra; 28c: khóc
  if (has("vo1")) return <g><NenDem /><Mat who="csTuan" x={540} y={900} R={320} e="surprised" mieng="sad" mat="uot" nhin={-2} run={1} /><AnhSang a="dem" x={300} y={760} r={1150} k={0.6} /><Oi k={0.5} /></g>;
  if (has("vo2")) return <g><NenDem /><Mat who="csTuan" x={540} y={880} R={370} e="cry" mieng="cry" mat="khoc" run={1.4} dau={-3} /><AnhSang a="dem" x={300} y={760} r={1150} k={0.55} /><Oi k={0.5} /></g>;
  // 29: cửa mở, ánh đỏ, Mẫu đứng trên bậc
  if (has("moCua")) { const k = len(f, 0, 40, 0, 1); return <g><San g="dem" mo={k} den={1} s={1.16} x={540} y={1200} dai={false} trong={<g opacity={len(f, 16, 46, 0, 1)}>{mau(0, 6, 1.3, { o })}</g>} /><AnhSang a="dem" x={540} y={950} r={1150} k={0.35} /><Loe x={540} y={900} r={620} k={0.42 * k} c="#FF7A4A" /><Hon who="csMeBong" x={300} y={1760 + bay} s={1.7} lung cui={6} t={[280, 1470]} p={[320, 1470]} /><Oi k={0.48} /></g>; }
  // 29b: Mẫu trung cảnh
  if (has("mauGiua")) return <g><NenDo />{mau(540, 1960, 3.5, { o, mat: "mo", nhinY: 2 })}<Oi k={0.35} c="#2A0408" /></g>;
  // 29c, 31: cận mặt Mẫu
  if (has("mauGan")) return <g><NenDo /><Mat who="csMau" x={540} y={820} R={270} e="neutral" mieng="neutral" mat="mo" nhinY={2} o={o} /><Oi k={0.35} c="#2A0408" /></g>;
  if (has("mauHoi")) return <g><NenDo /><Mat who="csMau" x={540} y={830} R={325} e="neutral" mieng="neutral" mat="mo" o={o} /><Oi k={0.45} c="#2A0408" /></g>;
  // 30: mẹ cúi đầu, xoắn quai tay nải, bênh con
  if (has("bao")) return <g><NenDem do_ /><Mat who="csMeBong" x={500} y={930} R={260} e="sad" mieng="sad" mat={f % 70 > 26 ? "xuong" : "mo"} nhin={5} dau={6} o={o} khongT khongP /><TayNai x={510} y={1690} s={1.7} /><Roi who="csMeBong" x={500} y={930 + 1560} s={5.2} chiTay t={[430, 1530 + Math.sin(f / 7) * 8]} p={[590, 1530 - Math.sin(f / 7) * 8]} /><Loe x={940} y={760} r={640} k={0.35} c="#FF6A3A" /><Oi k={0.45} /></g>;
  // 31b: Tuấn bước ra, khuỵu xuống; Mẫu trong cửa sau lưng
  if (has("khuyu")) { const k = len(f, 0, 22, 0, 1); return <g><San g="dem" mo={1} den={1} s={1} x={620} y={1080} dai={false} trong={mau(0, 6, 1.16, { o })} /><AnhSang a="dem" x={620} y={900} r={1100} k={0.4} /><Hon who="csMeBong" x={880} y={1500 + bay} s={1.5} e="sad" mieng="sad" mat="mo" nhin={-4} /><Roi who="csTuan" x={360} y={1900} s={2.7} quy={k > 0.5} e="cry" mieng="sad" mat={f > 40 ? "nham" : "uot"} cui={k * 14} dau={k * 6} run={0.8} /><Oi k={0.45} /></g>; }
  // 32: Tuấn cúi mặt, không ngẩng được
  if (has("cuiMat")) return <g><NenDem do_ /><Mat who="csTuan" x={520} y={1000} R={300} e="sad" mieng="sad" mat="xuong" dau={8} run={0.5} /><rect x={-300} y={-300} width={1680} height={2600} fill="#FF3A1A" opacity={0.14} style={{ mixBlendMode: "multiply" }} /><Oi k={0.55} /></g>;
  // 33: mẹ quay lại tươi cười xua tay; cửa vẫn mở sau lưng
  if (has("xuaTay")) return <g><San g="dem" mo={1} den={1} s={1.3} x={620} y={1240} dai={false} trong={mau(0, 6, 1.3, { mat: "mo", nhin: -3 })} /><AnhSang a="dem" x={560} y={950} r={1150} k={0.35} /><Hon who="csMeBong" x={350} y={1860 + bay} s={2.7} e="neutral" mieng="happy" mat="cuoi" o={o} hien p={[520 + Math.sin(f / 5) * 26, 1330 + bay]} dau={4} /><Oi k={0.42} /></g>;
  // 33c: mặt Tuấn: chỉ cần im là xong
  if (has("giangCo")) return <g><NenDem do_ /><Mat who="csTuan" x={540} y={900} R={330} e="sad" mieng="sad" mat="to" nhin={Math.sin(f / 13) * 5} hoi run={0.9} /><rect x={-300} y={-300} width={1680} height={2600} fill="#FF3A1A" opacity={0.14} style={{ mixBlendMode: "multiply" }} /><Oi k={0.5} /></g>;
  // 34: Tuấn lao lên bậc, ôm mẹ, gào
  if (has("omMe")) { const k = len(f, 0, 14, 0, 1); return <g><San g="dem" mo={1} den={1.2} s={1.5} x={400} y={1330} dai={false} trong={mau(0, 0, 1.22, { mat: "mo", mieng: "happy" })} /><AnhSang a="dem" x={560} y={950} r={1200} k={0.3} /><Roi who="csMeBong" x={760} y={1720} s={2.45} e="surprised" mieng="sad" mat="uot" nhin={-5} /><Roi who="csTuan" x={400 + k * 80} y={1900} s={2.7} quy e="cry" mieng="cry" mat="khoc" nhin={4} nhinY={-3} o={o * 1.3} run={1.6} p={[720, 1500]} t={[610, 1610]} /><Oi k={0.4} /></g>; }
  // 34c: hai mẹ con dưới đèn sáng bùng
  if (has("haiMe")) return <g><Nen c={["#3A1218", "#7A2A1E", "#C8643A"]} y={2300} /><DenDau x={540} y={40} s={1.5} k={1.2 + 0.2 * Math.sin(f / 9)} /><Mat who="csMeBong" x={740} y={900} R={220} e="sad" mieng="happy" mat="uot" nhin={-5} nhinY={1} run={1.6} /><Mat who="csTuan" x={300} y={1080} R={225} e="cry" mieng="cry" mat="khoc" nhin={5} dau={6} run={0.8} /><Loe x={540} y={280} r={820} k={0.5} /><Oi k={0.4} /></g>;
  // 35: đèn tắt, sân trống, Tuấn quỳ một mình, tay nắm khoảng không; điện thoại sáng
  if (has("tat")) return <g><San g="dem" mo={0} den={0} s={1} x={620} y={1080} /><AnhSang a="trang" x={360} y={900} r={1200} k={0.7} /><Roi who="csTuan" x={560} y={1830} s={2.7} quy e="surprised" mieng="sad" mat="uot" nhin={f > 20 ? -5 : 2} khongT p={[730, 1420]} /><g><DienThoai x={372} y={1290} s={1.7} r={8} sang /><Roi who="csTuan" x={560} y={1830} s={2.7} quy chiTay khongP t={[384, 1340]} /></g><Oi k={0.5} /></g>;
  // 44: gà gáy, rạng sáng, ngọn đèn cửa đền
  if (has("ga")) return <g><San g="som" den={1} s={0.92} x={560} y={1500} /><AnhSang a="som" x={760} y={760} r={1500} k={0.55} /><DaiToi y={260} h={620} k={0.55} /><Oi k={0.35} /></g>;
  void [m1, mc];
  return <g><San g="dem" den={1} /></g>;
};
export const DEN: Record<string, BgTap> = {
  meConSongDen: { label: "Đền Mẫu đầu làng (dựng): cửa son, đèn dầu treo hiên, gốc đại; chiều, đêm, cửa mở ánh đỏ có Thánh Mẫu áo đỏ thêu vàng", variants: { noi: "người nói mở miệng theo giọng", quyLung: "Tuấn quỳ quay lưng trước Mẫu", matDo: "cận Tuấn ánh đỏ", thap: "mẹ khêu đèn chiều", meDen: "cận mẹ bên đèn", moi: "đền chiều, đèn chưa thắp", goCua: "mẹ xin vào", xin: "cận mẹ xin", nap: "Tuấn nấp gốc đại", vo1: "mặt Tuấn sững", vo2: "mặt Tuấn khóc", moCua: "cửa mở, Mẫu hiện", mauGiua: "Mẫu trung cảnh", mauGan: "cận Mẫu", mauHoi: "Mẫu nhìn thẳng hỏi", bao: "mẹ bênh con", khuyu: "Tuấn khuỵu xuống", cuiMat: "Tuấn cúi mặt", xuaTay: "mẹ xua tay", giangCo: "Tuấn giằng co", omMe: "Tuấn ôm mẹ gào", haiMe: "hai mẹ con dưới đèn", tat: "đèn tắt, một mình", ga: "rạng sáng" }, render: (v) => <DenBg variant={v} /> },
};
