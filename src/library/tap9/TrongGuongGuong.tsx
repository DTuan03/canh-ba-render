import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanTay, Bui, DaiToi, DauMoi, DenTuong, GheSau, GheTruoc, GuongTron, KIM, NetSon, Oi, Quang, ThoiSon, TayCam, TUONG, TUONG_D, GU, GU_D, GU_S, Nen, r01, useHas, L } from "./TrongGuongChung";
import { clampX, DA_GIANG, DA_NHUAN, NAU, Roi, SON_DO, SON_NHAT, tron, useNoi, vach, type P2, type RoiP } from "./TrongGuongNguoi";

/* BỘ GƯƠNG (cảnh 11–22, 1, 28): phòng nhỏ cạnh sân phủ, máy quay đứng SAU LƯNG người ngồi, nhìn thẳng vào gương tròn đặt trên bàn.
 * LUẬT KHỚP PHÍA: gương phẳng nhìn thẳng thì trái khung vẫn là trái khung. Ngoài gương (tiền cảnh, quay lưng): Hân mép TRÁI, bà Nhuần trái giữa, GHẾ TRỐNG bên PHẢI.
 *   Trong gương (quay mặt ra, nhỏ hơn vì xa gương gấp đôi): Hân trái, bà Nhuần giữa trái, ghế bên PHẢI, thấy mặt trước của ghế. Ghế ngoài luôn trống.
 *   Túi áo có thỏi son: trong gương ở bên PHẢI thân bà (nhuanG); nhìn thẳng mặt bà ngoài đời thì bên TRÁI (nhuan).
 *   Cảnh nhìn NGƯỢC từ phía gương ra phòng (trongGuongPhong) = lật ngang của hình trong gương.
 * Tâm gương (540,670) bán kính 430. Môi Giáng khi đứng: MOI_DUNG; vệt son bà để lại trên kính nằm đúng điểm ấy, cảnh 28 vẫn còn. */
export const CX = 540, CY = 670, RR = 430;
/** chỗ đứng trong gương */
const NH = { x: 392, y: 1000, s: 1.58 }, HANG = { x: 205, y: 905, s: 1.32 }, GHE = { x: 736, y: 985, s: 1.1 }, GNGOI = { x: 736, y: 988, s: 1.26 }, GDUNG = { x: 590, y: 876, s: 1.42 };
export const MOI_DUNG: P2 = [GDUNG.x, GDUNG.y - (384 - 112) * GDUNG.s];

/** phía sau phòng (thấy trong gương, hoặc lật ngang khi nhìn ngược): tường vàng nghệ, chân tường ốp gỗ, cửa mở ra sân phủ có đèn, giá treo áo hầu, nền gạch; tường–sàn y≈850 */
export const PhongSau: React.FC<{ toi?: number }> = ({ toi = 0 }) => { const f = useCurrentFrame(); return <g strokeLinejoin="round">
  <rect x={-700} y={-400} width={2500} height={1260} fill="#CDAF74" />{vach(8).map((_, i) => <ellipse key={i} cx={r01(i, 81) * 1300 - 100} cy={r01(i, 82) * 600} rx={90} ry={50} fill="#B4955A" opacity={0.3} />)}
  <rect x={-700} y={690} width={2500} height={170} fill="#6E4630" stroke={L} strokeWidth={4} />{vach(22).map((_, i) => <path key={i} d={`M${-680 + i * 112} 694 V856`} stroke="#4E2E1E" strokeWidth={4} />)}
  <rect x={-700} y={858} width={2500} height={900} fill="#9A5A40" />{vach(6).map((_, i) => <path key={i} d={`M-700 ${880 + i * i * 14} H1800`} stroke="#7A4430" strokeWidth={3} />)}{vach(16).map((_, i) => <path key={i} d={`M${100 + i * 60} 860 L${-900 + i * 190} 1700`} stroke="#7A4430" strokeWidth={2.4} opacity={0.6} />)}
  {/* cửa mở ra sân phủ chạng vạng */}<g><rect x={500} y={330} width={150} height={530} fill="#51507E" /><rect x={500} y={640} width={150} height={220} fill="#8A7C8A" /><path d="M500 560 Q575 536 650 560 V640 H500Z" fill="#7E8EB4" /><Quang x={600} y={480} r={120} k={0.9} c="#FF9A50" /><ellipse cx={600} cy={480} rx={20} ry={26} fill="#E24A2A" stroke={L} strokeWidth={3} /><path d="M600 330 V454" stroke={L} strokeWidth={3} /><path d="M488 862 V318 H662 V862" fill="none" stroke="#4E2E1E" strokeWidth={22} /><path d="M476 862 V306 H674 V862" fill="none" stroke={L} strokeWidth={3} /></g>
  {/* giá treo áo hầu */}<g transform="translate(860 400)"><path d="M-150 0 H200 M-130 0 V470 M180 0 V470" stroke={L} strokeWidth={13} /><path d="M-150 0 H200 M-130 0 V470 M180 0 V470" stroke={GU_S} strokeWidth={7} />{([["#B8261E", KIM], ["#3E8A5E", KIM], ["#F493AC", "#FFF"], ["#F2EEE2", "#B8C4D0"]] as const).map(([c, k], i) => <g key={i} transform={`translate(${-96 + i * 72} 8) rotate(${Math.sin(f / 34 + i) * 0.8})`}><path d="M-34 20 Q0 0 34 20 L48 110 L34 116 L36 330 H-36 L-34 116 L-48 110Z" fill={c} stroke={L} strokeWidth={4} /><path d="M-24 34 Q0 58 24 34 M-34 300 H34" stroke={k} strokeWidth={5} fill="none" /></g>)}</g>
  {/* quạt nan, nón treo tường trái */}<g transform="translate(330 440)"><ellipse rx={62} ry={58} fill="#E1C68A" stroke={L} strokeWidth={4} /><ellipse rx={38} ry={35} fill="none" stroke="#B4955A" strokeWidth={3} /><circle r={10} fill="#B4955A" /></g>
  <g transform="translate(86 470)"><rect x={-60} y={-90} width={120} height={160} fill="#F6F0E0" stroke={L} strokeWidth={4} /><rect x={-60} y={-90} width={120} height={36} fill="#B02A20" /><path d="M-40 -30 H40 M-40 -8 H40 M-40 14 H40 M-40 36 H20" stroke="#8A8070" strokeWidth={5} /></g>
  <Quang x={540} y={300} r={760} k={0.45} c="#FFD98A" />{toi > 0 && <rect x={-700} y={-400} width={2500} height={2200} fill="#0E0A22" opacity={toi} />}
</g>; };

type GiangP = { dang: "ngoi" | "dung"; son?: string; o?: number; op?: number; them?: Partial<RoiP> };
/** người và ghế TRONG GƯƠNG (vẽ theo thứ tự xa → gần) */
const TrongGuong: React.FC<{ giang?: GiangP; han?: Partial<RoiP> | false; nhuan?: Partial<RoiP> | false; phong?: React.ReactNode; tay?: React.ReactNode; truoc?: React.ReactNode }> = ({ giang, han, nhuan, phong, tay, truoc }) => { const f = useCurrentFrame(), lo = Math.sin(f / 38) * 3; return <g>
  {phong ?? <PhongSau />}
  <GheTruoc x={GHE.x} y={GHE.y} s={GHE.s} />
  {giang?.dang === "ngoi" && <g opacity={giang.op ?? 1}><Quang x={GNGOI.x} y={GNGOI.y - 200} r={250} k={0.5} c="#D8D0FF" />
    {/* cẳng chân thả trước mặt ghế */}{[-36, 36].map((c) => <rect key={c} x={GNGOI.x + c - 18} y={GNGOI.y - 14} width={36} height={170} rx={9} fill="#4A4A5E" stroke={L} strokeWidth={3} />)}
    <Roi who="giang" x={GNGOI.x} y={GNGOI.y} s={GNGOI.s} quy e="neutral" t={[GNGOI.x - 32, GNGOI.y - 60]} p={[GNGOI.x + 32, GNGOI.y - 60]} gt={1} gp={-1} dai={50} son={giang.son ?? SON_NHAT} o={giang.o} {...giang.them} /></g>}
  {han !== false && <Roi who="han" {...HANG} e="neutral" mat="xuong" nhin={6} dau={5} {...han} />}
  {giang?.dang === "dung" && <g opacity={giang.op ?? 1}><Quang x={GDUNG.x} y={GDUNG.y - 380} r={300} k={0.5} c="#D8D0FF" /><Roi who="giang" x={GDUNG.x} y={GDUNG.y + lo * 0.4} s={GDUNG.s} e="neutral" khongT p={[GDUNG.x + 62, GDUNG.y - 180]} gp={-1} son={giang.son ?? SON_NHAT} o={giang.o} {...giang.them} /></g>}
  {nhuan !== false && <g><GheTruoc x={NH.x + 6} y={NH.y + 58} s={1.3} phan="tua" /><GheTruoc x={NH.x + 6} y={NH.y - 4} s={1.14} phan="mat" />{[-46, 46].map((c) => <rect key={c} x={NH.x + c - 22} y={NH.y - 18} width={44} height={200} rx={10} fill="#3A3034" stroke={L} strokeWidth={3} />)}
    {giang?.dang === "dung" && tay}
    <Roi who="nhuanG" {...NH} quy e="neutral" mat="mo" t={[NH.x - 32, NH.y - 88]} p={[NH.x + 32, NH.y - 88]} {...nhuan} />{truoc}</g>}
  </g>; };
/** bàn tay Giáng cỡ thật theo người trong gương (rộng ~32, dài ~42 = 1/3 bề rộng đầu): gốc = cổ tay, ngón về +y; bốn ngón sơn, ngón TRỎ (cạnh ngón cái) chưa. Ảnh cận thì dùng BanTay */
const TayNho: React.FC<{ x: number; y: number; r?: number; dang?: "tha" | "chi" }> = ({ x, y, r = 0, dang = "tha" }) => {
  const Ng = (cx: number, cy: number, h: number, g: number, son: boolean, w = 8.4) => <g transform={`translate(${cx} ${cy}) rotate(${g})`}><rect x={-w / 2} y={-5} width={w} height={h + 5} rx={w / 2} fill={DA_GIANG} stroke={L} strokeWidth={2.2} /><rect x={-2.5} y={h - 7.6} width={5} height={6} rx={2.4} fill={son ? SON_DO : "#F8EAE2"} stroke={L} strokeWidth={0.9} /></g>;
  return <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
    {Ng(12, 8, 17, dang === "chi" ? 24 : -20, true)}
    <path d="M-10 -2 Q-17 8 -16 20 Q0 26 16 20 Q17 8 10 -2Z" fill={DA_GIANG} stroke={L} strokeWidth={2.4} />
    {dang === "tha" ? <g>{Ng(-11.6, 20, 15, 4, true)}{Ng(-3.9, 21, 18, 1, true)}{Ng(3.9, 21, 18, -1, true)}{Ng(11.6, 20, 16, -4, false)}</g>
      : <g>{Ng(-11.4, 16, 11, 3, true)}{Ng(-3.8, 17, 12, 0, true)}{Ng(3.8, 17, 12, 0, true)}{Ng(11.6, 18, 25, -2, false)}</g>}
    <path d="M-14 -9 H14 V3 Q0 6 -14 3Z" fill="#8A7CB0" stroke={L} strokeWidth={2.4} />
  </g>; };
/** cánh tay áo len: vai → khuỷu → cổ tay (cùng cỡ nét với tay Roi ở s = 1.42) */
const OngTay: React.FC<{ vai: P2; khuyu: P2; co: P2 }> = ({ vai, khuyu, co }) => { const d = `M${vai} L${khuyu} L${co}`; return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={d} stroke={L} strokeWidth={35} /><path d={d} stroke="#B4A8D4" strokeWidth={27} /></g>; };
const VAI: P2 = [GDUNG.x - 38 * GDUNG.s * 0.9, GDUNG.y - 236 * GDUNG.s];
/** tay Giáng đặt trên thành ghế bà Nhuần: khuỷu sát thân, ngón gác lên mặt thành ghế */
const TayVin: React.FC = () => <g><OngTay vai={VAI} khuyu={[507, 598]} co={[490, 634]} /><TayNho x={487} y={644} r={6} /></g>;
/** tay Giáng: k 0→1 nhấc từ thành ghế, giơ ngón trỏ lên cạnh vai */
const TayGio: React.FC<{ k: number }> = ({ k }) => { const kh: P2 = [505, 612], g = ((115 + k * 145) * Math.PI) / 180, l = 40 - Math.sin(k * Math.PI) * 8, c: P2 = [kh[0] + Math.cos(g) * l, kh[1] + Math.sin(g) * l]; return <g><OngTay vai={VAI} khuyu={kh} co={c} /><TayNho x={c[0] + Math.cos(g) * 9} y={c[1] + Math.sin(g) * 9} r={(g * 180) / Math.PI - 90} dang="chi" /></g>; };
/** Giáng nghiêng người xuống sau vai bà, ngón trỏ chỉ thẳng xuống túi áo (tay không kéo dài: vai tới bàn tay ~115 đơn vị Roi) */
const NGHIENG = { x: GDUNG.x - 14, y: GDUNG.y + 44, ng: -7 };
const TayChi: React.FC = () => { const a = (NGHIENG.ng * Math.PI) / 180, dx = VAI[0] - GDUNG.x, dy = VAI[1] - GDUNG.y, v: P2 = [NGHIENG.x + dx * Math.cos(a) - dy * Math.sin(a), NGHIENG.y + dx * Math.sin(a) + dy * Math.cos(a)], c: P2 = [v[0] - 22, v[1] + 132], g = Math.atan2(TUI[1] - c[1], TUI[0] - c[0]); return <g><OngTay vai={v} khuyu={[v[0] + 6, v[1] + 70]} co={c} /><TayNho x={c[0] + Math.cos(g) * 9} y={c[1] + Math.sin(g) * 9} r={(g * 180) / Math.PI - 90} dang="chi" /></g>; };
const TUI: P2 = [NH.x + 40, NH.y - 88 * 1.58];

/** BÀN TRANG ĐIỂM và tường quanh gương */
const Ban: React.FC<{ nha?: boolean; children?: React.ReactNode }> = ({ nha, children }) => { const f = useCurrentFrame(); return <g strokeLinejoin="round">
  {nha ? <g><Nen c={["#3E4A6A", "#4E5A78", "#5A6078"]} /><Quang x={540} y={500} r={900} k={0.35} c="#FFD9A0" /></g> : <g><rect x={-300} y={-300} width={1680} height={1700} fill={TUONG} />{vach(9).map((_, i) => <path key={i} d={`M${-240 + i * 190} -300 V1200`} stroke={TUONG_D} strokeWidth={3} opacity={0.5} />)}{vach(7).map((_, i) => <g key={i} opacity={0.35} transform={`translate(${-60 + i * 200} ${i % 2 ? 120 : 1010})`}><path d="M0 -26 Q22 0 0 26 Q-22 0 0 -26 M-26 0 Q0 -22 26 0 Q0 22 -26 0" fill="none" stroke={TUONG_D} strokeWidth={5} /></g>)}</g>}
  {children}
  {/* mặt bàn gụ */}<path d="M-300 1150 H1380 V1240 H-300Z" fill={GU_S} stroke={L} strokeWidth={6} /><rect x={-300} y={1240} width={1680} height={1000} fill={GU} />{vach(4).map((_, i) => <g key={i}><rect x={-120 + i * 340} y={1290} width={300} height={220} fill={GU_D} stroke={L} strokeWidth={5} opacity={0.75} /><circle cx={30 + i * 340} cy={1400} r={16} fill={KIM} stroke={L} strokeWidth={4} /></g>)}<path d="M-300 1168 H1380" stroke="#FFF" strokeOpacity={0.18} strokeWidth={6} />
  {/* chân đế gương */}<path d="M400 1160 L440 1110 H640 L680 1160Z" fill={GU_D} stroke={L} strokeWidth={6} />
  {!nha && <g><g transform="translate(120 1160)">{vach(5).map((_, i) => <g key={i} transform={`rotate(${-22 + i * 11})`}><path d="M-4 -20 V-150 H4 V-20Z" fill="#8A5A34" stroke={L} strokeWidth={3} /><path d="M-9 -150 Q-15 -196 0 -204 Q15 -196 9 -150Z" fill={["#D8B08A", "#8A5A44", "#F0D8C8", "#C86A7A", "#E8C0A0"][i]} stroke={L} strokeWidth={3} /></g>)}<path d="M-46 0 L-52 -96 H52 L46 0Z" fill="#EDF2F4" stroke={L} strokeWidth={5} /><path d="M-50 -70 Q0 -56 50 -70" stroke="#3E6FA0" strokeWidth={6} fill="none" /></g>
    <g transform="translate(262 1172)"><ellipse rx={60} ry={20} fill="#26222A" stroke={L} strokeWidth={5} /><ellipse cy={-10} rx={60} ry={20} fill="#F2DCC8" stroke={L} strokeWidth={5} /></g>
    <g transform="translate(960 1164)"><path d="M-40 0 Q-54 -60 -20 -100 H20 Q54 -60 40 0Z" fill="#DCE8F2" stroke={L} strokeWidth={5} /><path d="M-38 -40 q18 -14 38 0 t38 0" stroke="#3E6FA0" strokeWidth={5} fill="none" />{[[-26, -168], [22, -186], [0, -130]].map(([a, b], i) => <g key={i}><path d={`M0 -96 L${a} ${b}`} stroke="#4E8A4A" strokeWidth={6} /><circle cx={a} cy={b} r={27} fill="#FBF9F2" stroke={L} strokeWidth={4} /><path d={`M${a - 12} ${b} q12 -16 24 0 q-6 12 -16 4`} stroke="#C9C2B0" strokeWidth={4} fill="none" /></g>)}</g></g>}
  {nha && <g><DenDauBan x={910} y={1160} /><g transform="translate(170 1160)"><rect x={-70} y={-190} width={140} height={186} rx={4} fill={KIM} stroke={L} strokeWidth={5} /><rect x={-54} y={-174} width={108} height={154} fill="#CFE0EC" stroke={L} strokeWidth={3} /><path d="M-32 -106 Q-36 -160 0 -162 Q36 -160 32 -106 L36 -56 H-36Z" fill="#241A1C" stroke={L} strokeWidth={3} /><path d="M-40 -22 Q-36 -74 0 -76 Q36 -74 40 -22Z" fill="#F2D27A" stroke={L} strokeWidth={3} /><circle cy={-104} r={27} fill="#F2CFB4" stroke={L} strokeWidth={3} /><path d="M-27 -108 Q0 -132 27 -108 Q24 -138 0 -138 Q-24 -138 -27 -108Z" fill="#241A1C" /><circle cx={-9} cy={-104} r={2.6} fill={L} /><circle cx={9} cy={-104} r={2.6} fill={L} /><path d="M-10 -92 Q0 -84 10 -92 Q0 -96 -10 -92Z" fill={SON_DO} stroke={L} strokeWidth={1.6} /></g></g>}
  <g opacity={0}>{f}</g>
</g>; };
const DenDauBan: React.FC<{ x: number; y: number }> = ({ x, y }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><Quang x={0} y={-190} r={520} k={0.95 + 0.05 * Math.sin(f / 6)} c="#FFC870" /><path d="M-50 0 H50 L30 -24 H-30Z M-8 -24 H8 V-120 H-8Z" fill="#B8862E" stroke={L} strokeWidth={5} /><path d="M-90 -120 L-54 -240 H54 L90 -120Z" fill="#FFE2A0" stroke={L} strokeWidth={5} /></g>; };

/** phóng quanh điểm (px,py) của khung chuẩn, đưa về (540, qy) */
const Can: React.FC<{ p: P2; k: number; qy?: number; children: React.ReactNode }> = ({ p, k, qy = 800, children }) => <g transform={`translate(540 ${qy}) scale(${k}) translate(${-p[0]} ${-p[1]})`}>{children}</g>;

const GuongBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Guong", variant), sat = Math.sin(f / 7) * 8;
  const toan = (trong: React.ReactNode, o: { hanTruoc?: boolean; nhuanTruoc?: boolean; ghe?: boolean; nghi?: boolean; vai?: boolean; kinh?: React.ReactNode; nha?: boolean } = {}) => <g>
    <Ban nha={o.nha}><GuongTron x={CX} y={CY} r={RR} kinh={o.kinh}>{trong}</GuongTron></Ban>
    {!o.nha && <g><DenTuong x={96} y={236} s={0.8} /><DenTuong x={984} y={236} s={0.8} /></g>}
    {o.nhuanTruoc !== false && <g><Roi who="nhuan" x={330} y={1720} s={2.3} lung /><GheSau x={330} y={2040} s={1.18} /></g>}
    {o.ghe !== false && <GheSau x={872} y={2060} s={1.34} />}
    {o.hanTruoc !== false && <Roi who="han" x={52} y={1870} s={2.3} lung p={o.nghi ? undefined : o.vai ? [240, 1190] : [210, 1270]} gp={o.nghi ? -1 : 1} />}
  </g>;
  const danh: Partial<RoiP> = { p: [NH.x - 74, 676 + sat] };
  const phan = (qx: number) => <g transform={`translate(${qx} ${672 + sat}) rotate(64)`}><path d="M-4 0 V60 H4 V0Z" fill="#8A5A34" stroke={L} strokeWidth={2.6} /><path d="M-9 0 Q-15 -32 0 -40 Q15 -32 9 0Z" fill="#D8B08A" stroke={L} strokeWidth={2.6} /></g>;
  const tat = <g>{phan(NH.x - 66)}</g>;
  // ---- 1, bìa: Giáng ngồi ghế trong gương, ngoài ghế trống
  if (has("mo") || has("bia")) return <g>{toan(<g><TrongGuong giang={{ dang: "ngoi", o: noi }} han={danh} nhuan={{ mat: "xuong" }} />{tat}</g>)}<Bui /><Oi k={0.55} />{has("mo") && <DaiToi y={1010} h={680} k={0.55} />}</g>;
  // ---- 11: chưa có ai, ghế trống cả trong lẫn ngoài
  if (has("gioi")) return <g>{toan(<g><TrongGuong han={danh} nhuan={{ mat: "xuong" }} />{tat}</g>)}<Bui /><Oi k={0.42} /></g>;
  if (has("tang")) return <g><Can p={[NH.x, 700]} k={2.1} qy={860}>{toan(<TrongGuong han={false} nhuan={{ mat: "mo", e: "sad", mieng: "neutral" }} />, { nhuanTruoc: false, hanTruoc: false, ghe: false })}</Can><Bui /><Oi k={0.5} /></g>;
  // ---- 2, 13: Hân ngẩng lên nhìn vào gương (mắt Hân trong gương)
  if (has("nhinLen")) { const k = interpolate(f, [18, 30], [0, 1], clampX); return <g><Can p={[HANG.x + 60, 560]} k={2.3} qy={780}>{toan(<TrongGuong han={{ mat: k > 0.5 ? "to" : "xuong", dau: 5 - k * 6, nhin: k * 7, e: k > 0.5 ? "surprised" : "neutral", mieng: "neutral" }} nhuan={{ mat: "xuong" }} />, { nhuanTruoc: false, hanTruoc: false, ghe: false })}</Can><Bui /><Oi k={0.5} /></g>; }
  // ---- 13: Giáng hiện dần trên ghế
  if (has("ngoi")) { const op = interpolate(f, [12, 60], [0, 1], clampX); return <g>{toan(<TrongGuong giang={{ dang: "ngoi", op }} han={{ mat: "to", nhin: 7, dau: 0 }} nhuan={{ mat: "xuong" }} />, { nghi: true })}<Bui /><Oi k={0.55} /></g>; }
  if (has("ngoiGan")) return <g><Can p={[GNGOI.x, 830]} k={2.5} qy={900}>{toan(<TrongGuong giang={{ dang: "ngoi" }} han={false} nhuan={{ mat: "xuong" }} />, { nhuanTruoc: false, hanTruoc: false, ghe: false })}</Can><Bui c="#E4DCFF" /><Oi k={0.55} /></g>;
  // ---- 14: đã đứng sau lưng bà Nhuần, tay vịn thành ghế; ghế trong gương trống
  if (has("dung")) return <g>{toan(<TrongGuong giang={{ dang: "dung", op: interpolate(f, [0, 16], [0.2, 1], clampX) }} han={{ mat: "to", nhin: 7, dau: 0 }} nhuan={{ mat: "xuong" }} tay={<TayVin />} />, { nghi: true })}<Bui /><Oi k={0.55} /></g>;
  // ---- 14b: cận bàn tay trên thành ghế: bốn ngón sơn, ngón trỏ chưa
  if (has("tayVin")) return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#8E7448" /><Can p={[NH.x + 92, 700]} k={5} qy={760}><g opacity={0.9}><PhongSau toi={0.25} /></g><Roi who="giang" x={GDUNG.x} y={GDUNG.y} s={GDUNG.s} khongT khongP /><GheTruoc x={NH.x + 6} y={NH.y + 58} s={1.3} phan="tua" /><Roi who="nhuanG" {...NH} quy khongT khongP /></Can><BanTay x={548} y={430} s={2.1} duoi={1.6} r={5} /><Oi k={0.55} /></g>;
  // ---- 15: cận môi hồng nhạt đang nói
  if (has("moi")) return <g><Can p={[GDUNG.x, MOI_DUNG[1] - 28]} k={5.2} qy={820}>{toan(<TrongGuong giang={{ dang: "dung", o: noi, them: { e: "sad", nhin: -2, khongT: false } }} han={false} nhuan={false} />, { nhuanTruoc: false, hanTruoc: false, ghe: false })}</Can><Oi k={0.5} /></g>;
  // ---- 16: Hân hỏi khẽ, mắt nhìn vào gương (Giáng mờ phía sau bên phải)
  if (has("hoi")) return <g><Can p={[HANG.x + 110, 560]} k={2.1} qy={800}>{toan(<TrongGuong giang={{ dang: "dung" }} han={{ mat: "mo", nhin: 7, dau: 3, e: "sad", mieng: "neutral", o: noi }} nhuan={{ mat: "xuong" }} tay={<TayVin />} />, { nhuanTruoc: false, hanTruoc: false, ghe: false })}</Can><Oi k={0.5} /></g>;
  // ---- 16: bà Nhuần nhìn Hân qua gương, hỏi (nói)
  if (has("saoThe")) return <g>{toan(<TrongGuong giang={{ dang: "dung" }} han={{ mat: "to", nhin: 7, e: "surprised", mieng: "neutral", khongP: true }} nhuan={{ nhin: -7, dau: -4, o: noi }} truoc={<Roi who="han" {...HANG} chiTay khongT p={[326, 722]} />} tay={<TayVin />} />, { vai: true })}<Bui /><Oi k={0.5} /></g>;
  // ---- 17: giơ tay, chỉ xuống túi áo
  if (has("gio") || has("chi")) { const k = interpolate(f, [26, 56], [0, 1], clampX), t = <TrongGuong truoc={has("chi") ? <TayChi /> : <TayGio k={k} />} giang={{ dang: "dung", them: has("chi") ? { mat: "xuong", nhin: -5, dau: -3, p: undefined, ...NGHIENG } : { mat: "mo", nhin: -4, dau: -3 } }} han={{ mat: "to", nhin: 7, e: "surprised", mieng: "neutral" }} nhuan={{ mat: "mo" }} />; return has("chi") ? <g><Can p={[NH.x + 80, 690]} k={2.4} qy={800}>{toan(t, { nhuanTruoc: false, hanTruoc: false, ghe: false })}</Can><Oi k={0.5} /></g> : <g>{toan(t, { nghi: true })}<Oi k={0.5} /></g>; }
  // ---- 20: cúi đầu, vai rung, nói nghẹn
  if (has("cui")) return <g>{toan(<TrongGuong giang={{ dang: "dung", o: noi, them: { mat: "khoc", e: "cry", cui: 8, dau: -7, run: 2.4 } }} han={{ mat: "mo", nhin: 8, e: "sad" }} nhuan={{ mat: "xuong", e: "sad" }} tay={<TayVin />} />, { nghi: true })}<Oi k={0.55} /></g>;
  if (has("nghen")) return <g><Can p={[GDUNG.x - 20, 500]} k={2.9} qy={800}>{toan(<TrongGuong giang={{ dang: "dung", o: noi, them: { mat: "khoc", e: "cry", dau: 5, run: 1.6 } }} han={false} nhuan={{ mat: "xuong", e: "sad" }} tay={<TayVin />} />, { nhuanTruoc: false, hanTruoc: false, ghe: false })}</Can><Oi k={0.5} /></g>;
  // ---- 21: mắt bà Nhuần: trong gương chỉ có mình bà, sau lưng là cái ghế trống
  if (has("motMinh")) return <g>{toan(<TrongGuong han={false} nhuan={{ mat: "mo", nhin: 6, e: "sad" }} />, { hanTruoc: false })}<Bui /><Oi k={0.5} /></g>;
  // ---- 22: bà nhìn Hân rồi nhìn vào gương, tay cầm thỏi son
  if (has("cam")) { const q = interpolate(f, [40, 56], [-8, 6], clampX); return <g><Can p={[NH.x + 60, 690]} k={1.55} qy={820}>{toan(<TrongGuong giang={{ dang: "dung", them: { e: "sad", mat: "mo", nhin: -5 } }} han={{ mat: "mo", nhin: 7, e: "sad", mieng: "neutral" }} nhuan={{ nhin: q, dau: q / 3, mat: "mo", e: "sad", mieng: "neutral", p: [NH.x + 66, 880], gp: -1 }} tay={<TayVin />} />, { nhuanTruoc: false, hanTruoc: false, ghe: false })}<ThoiSon x={NH.x + 70} y={884} s={0.34} r={-8} mau={SON_DO} /></Can><Oi k={0.5} /></g>; }
  // ---- 22b: bàn tay thật của bà đưa thỏi son lên mặt kính, tô vào khoảng trống sau vai; môi trong gương đỏ dần. "toGan" cận hẳn đôi môi
  if (has("to") || has("toGan")) { const gan = has("toGan"), dai = gan ? 130 : 230, k = interpolate(f, [gan ? 0 : 50, dai], [gan ? 0.45 : 0, 1], clampX), mau = tron(SON_NHAT, SON_DO, k), qx = Math.sin(f / 15) * 15, qy2 = Math.cos(f / 15) * 3, [mx, my] = MOI_DUNG, K = gan ? 5.4 : 2.1, tay = interpolate(f, [0, 26], [gan ? 0 : 1, 0], clampX);
    return <g><Can p={gan ? [mx, my - 12] : [mx - 60, my + 60]} k={K} qy={gan ? 780 : 800}>{toan(<TrongGuong giang={{ dang: "dung", son: mau, them: { e: k > 0.8 ? "neutral" : "sad", mat: "mo", nhin: -2 } }} han={gan ? false : { mat: "mo", nhin: 8, e: "sad", mieng: "neutral" }} nhuan={gan ? false : { nhin: 7, dau: 5, mat: "khoc", e: "sad", mieng: "neutral" }} tay={<TayVin />} />, { nhuanTruoc: false, hanTruoc: false, ghe: false })}
      {/* vệt son thật nằm trên mặt kính, đúng chỗ môi */}<DauMoi x={mx} y={my + 2} s={0.29} o={k * 0.35} />
      <g transform={`translate(${mx + 8 + qx + tay * 90} ${my + 8 + qy2 + tay * 260})`}><g transform="rotate(8)"><g transform="translate(0 72)"><TayCam x={-14} y={-14} s={0.36} r={6} da={DA_NHUAN} ao={NAU} lop="sau" /><ThoiSon x={0} y={0} s={0.34} mau={SON_DO} tu /><TayCam x={-14} y={-14} s={0.36} r={6} da={DA_NHUAN} ao={NAU} lop="truoc" /></g></g></g>
    </Can><Oi k={0.48} /></g>; }
  // ---- 22d: môi đỏ cam, hai mẹ con trong gương; bà nói "Đẹp. Con mẹ đẹp lắm"
  if (has("dep")) return <g><Can p={[NH.x + 105, 610]} k={1.7} qy={800}>{toan(<TrongGuong giang={{ dang: "dung", son: SON_DO, them: { e: "happy", mat: "mo", nhin: -4, dau: -4 } }} han={false} nhuan={{ mat: "khoc", nhin: 6, dau: 5, e: "sad", o: noi }} tay={<TayVin />} />, { nhuanTruoc: false, hanTruoc: false, ghe: false, kinh: <DauMoi x={MOI_DUNG[0]} y={MOI_DUNG[1] + 2} s={0.29} o={0.3} /> })}</Can><Bui c="#FFE8C0" /><Oi k={0.42} c="#3A1408" /></g>;
  // ---- 28: nhà bà Nhuần, gương mang về, vệt son mờ còn trên kính; ghế trống phía sau
  if (has("nha") || has("nhaGan") || has("nhaTrong")) { const phong = <g><rect x={-400} y={-300} width={1900} height={1170} fill="#4A5674" /><rect x={-400} y={860} width={1900} height={900} fill="#5E4436" /><g transform="translate(125 -10)"><rect x={560} y={360} width={230} height={300} fill="#141C36" stroke={L} strokeWidth={4} /><circle cx={720} cy={430} r={26} fill="#FFF3CE" /><path d="M675 360 V660 M560 510 H790" stroke="#2E2018" strokeWidth={12} /><rect x={554} y={354} width={242} height={312} fill="none" stroke="#2E2018" strokeWidth={14} /></g><rect x={180} y={420} width={150} height={440} fill="#3E2A20" stroke={L} strokeWidth={4} /><path d="M255 420 V860" stroke={L} strokeWidth={3} /><Quang x={540} y={900} r={700} k={0.35} c="#FFC870" /></g>, kinh = <g><DauMoi x={MOI_DUNG[0]} y={MOI_DUNG[1] + 2} s={0.72} r={-6} o={0.88} /><NetSon x={MOI_DUNG[0] + 20} y={MOI_DUNG[1] + 14} s={0.13} r={-10} mau={SON_DO} o={0.55} /></g>;
    const c = toan(<TrongGuong phong={phong} han={false} nhuan={has("nhaGan") || has("nhaTrong") ? false : { who: "nhuan0", mat: "mo", nhin: 6, dau: 4, e: "neutral" } as Partial<RoiP>} />, { nha: true, hanTruoc: false, nhuanTruoc: !has("nhaGan") && !has("nhaTrong"), ghe: !has("nhaGan"), kinh });
    return <g>{has("nhaGan") ? <Can p={[MOI_DUNG[0], MOI_DUNG[1] + 40]} k={3} qy={820}>{c}</Can> : c}<Oi k={0.5} /></g>; }
  return <g>{toan(<TrongGuong />)}<Oi /></g>;
};
export const GUONG: Record<string, BgTap> = {
  trongGuongGuong: {
    label: "Phòng trang điểm cạnh sân phủ (dựng), nhìn thẳng vào gương tròn từ sau lưng người ngồi: trong gương thấy bà Nhuần, Hân, cái ghế; ngoài là lưng hai người và ghế trống bên phải",
    variants: { mo: "Giáng ngồi trong gương, nói (cảnh 1)", bia: "như cảnh 1, không dải tối", gioi: "chưa có ai, ghế trống cả hai phía", tang: "cận mặt bà Nhuần hốc hác trong gương", nhinLen: "cận Hân ngẩng lên nhìn gương", ngoi: "Giáng hiện dần trên ghế trong gương", ngoiGan: "cận Giáng ngồi, hai tay trên gối", dung: "Giáng đứng sau bà Nhuần, tay vịn thành ghế", tayVin: "cận bàn tay bốn ngón sơn, ngón trỏ chưa", moi: "cận môi hồng nhạt nói", saoThe: "bà Nhuần nhìn Hân qua gương, hỏi", hoi: "cận Hân hỏi khẽ", gio: "Giáng giơ tay", chi: "cận ngón trỏ chưa sơn chỉ xuống túi áo", cui: "Giáng cúi đầu, vai rung", nghen: "cận Giáng khóc nói", motMinh: "mắt bà Nhuần: chỉ có mình bà và ghế trống", cam: "bà nhìn Hân rồi nhìn gương, cầm thỏi son", to: "bà tô son lên mặt kính, môi trong gương đỏ dần", toGan: "cận môi đỏ dần", dep: "môi đỏ cam, hai mẹ con trong gương", nha: "nhà bà Nhuần đêm, vệt son trên kính, ghế trống", nhaGan: "cận vệt son trên kính", nhaTrong: "như nha, chưa có bà ngồi", hai: "bản lặp (dùng lại góc, vd ngoi hai)", noi: "mở miệng theo giọng" },
    render: (v) => <GuongBg variant={v} />,
  },
};
