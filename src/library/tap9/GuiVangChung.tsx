import React from "react";
import { useCurrentFrame } from "remotion";
import { Chu, Quang, R, r01 } from "./ToSoChung";
import { L, len, useUid, vach } from "./GuiVangNguoi";

/* Đồ vật dùng chung tập "Bà tôi gửi vàng lên ban cho Bà Chúa Kho giữ". Gốc tọa độ ghi ở từng món.
 * BÀN TÍNH gỗ của bà Nhuận: khung gỗ nâu bóng, 9 cột, mỗi cột 1 hạt trên, 4 hạt dưới (hạt gỗ sẫm). "so": số gẩy lên (12 = hàng chục 1, hàng đơn vị 2).
 * VỞ HỌC TRÒ bìa xanh lơ, gáy dán băng dính nâu · TRANG VỞ kẻ cột như sổ kho, chữ tay mực tím.
 * NHẪN tròn vàng trơn, lòng khắc "Nhuận" · HỘP THIẾC hộp bánh cũ màu xanh lá, nắp in hoa đã tróc.
 * HÒM SƠN SON trên ban Bà: hòm gỗ đỏ son viền vàng, khóa đồng · SỔ CÔNG ĐỨC bìa cứng đỏ đô.
 * Tên người trong hình (dựng): Lê Thị Gái, Ngô Thị Hoè, Đặng Thị Lụa, Phạm Văn Mão, Trần Thị Sen, Vũ Văn Hựu, Nguyễn Thị Thoa, Bùi Thị Nhàn,
 *   Hoàng Văn Tích, Đỗ Thị Vân, Lương Thị Hảo, Nguyễn Thị Nhuận; thầy ký "Uẩn"; người nhận cọc Nguyễn Thị Huyên. */
export const FONT = "Be Vietnam Pro, sans-serif";
export const VANG = "#F2C24A", VANG_D = "#B8862A", SON = "#B8141C", SON_D = "#6E0A10", GO = "#7A4A2A", GO_D = "#4A2A16", MUC_TIM = "#4A3A8A";

/* ---------- bàn tính ---------- */
/** gốc = tâm khung, rộng 620 (s = 1). so: số gẩy lên ở hai cột phải (null = tất cả hạt nằm yên); gay: 0..1 hạt đang trượt lên; bui: phủ bụi */
export const BanTinh: React.FC<{ x: number; y: number; s?: number; r?: number; so?: number | null; gay?: number; bui?: boolean; sang?: boolean }> = ({ x, y, s = 1, r = 0, so = null, gay = 1, bui, sang }) => {
  const n = 9, w = 620, h = 300, ox = -w / 2 + 50, dx = (w - 100) / (n - 1), beam = -h / 2 + 90;
  const len_ = (col: number) => { if (so == null) return 0; const chuc = Math.floor(so / 10), dv = so % 10; return col === n - 2 ? chuc : col === n - 1 ? dv : 0; };
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={14} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={GO} stroke={L} strokeWidth={8} />
      <rect x={-w / 2 + 22} y={-h / 2 + 22} width={w - 44} height={h - 44} fill="#2A1A10" stroke={L} strokeWidth={4} />
      {vach(n).map((_, i) => <path key={i} d={`M${ox + i * dx} ${-h / 2 + 22} V${h / 2 - 22}`} stroke="#C8A878" strokeWidth={4} />)}
      <rect x={-w / 2 + 22} y={beam - 7} width={w - 44} height={14} fill={GO} stroke={L} strokeWidth={4} />
      {vach(n).map((_, i) => { const k = len_(i); return <g key={i}>
        {/* hạt trên */}<ellipse cx={ox + i * dx} cy={-h / 2 + 48} rx={26} ry={16} fill="#5A2E16" stroke={L} strokeWidth={3} /><ellipse cx={ox + i * dx - 8} cy={-h / 2 + 43} rx={8} ry={4} fill="#A8683A" opacity={0.7} />
        {/* bốn hạt dưới: k hạt gẩy sát xà */}{vach(4).map((_, j) => { const len0 = h / 2 - 40 - (3 - j) * 30, tren = beam + 24 + j * 30, lenOn = j < k, yy = lenOn ? len0 + (tren - len0) * gay : len0; return <g key={j}><ellipse cx={ox + i * dx} cy={yy} rx={26} ry={14} fill={lenOn && sang ? "#8A4A22" : "#5A2E16"} stroke={L} strokeWidth={3} /><ellipse cx={ox + i * dx - 8} cy={yy - 5} rx={8} ry={4} fill="#A8683A" opacity={0.7} /></g>; })}
      </g>; })}
      {bui && vach(30).map((_, i) => <circle key={i} cx={-w / 2 + r01(i, 3) * w} cy={-h / 2 + r01(i, 4) * h} r={2 + r01(i, 5) * 3} fill="#D8CCB8" opacity={0.35} />)}
      <path d={`M${-w / 2 + 20} ${-h / 2 + 8} H${w / 2 - 40}`} stroke="#B8784A" strokeWidth={5} opacity={0.6} />
    </g>
  );
};

/* ---------- vở bìa xanh ---------- */
/** gốc = tâm, rộng 340 (s = 1), vở đóng */
export const VoXanh: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-162} y={-226} width={340} height={470} rx={8} fill="#000" opacity={0.28} />
    <rect x={-170} y={-235} width={340} height={470} rx={8} fill="#7FB4D8" stroke={L} strokeWidth={7} />
    <rect x={-170} y={-235} width={44} height={470} fill="#A8742E" stroke={L} strokeWidth={5} /><path d="M-160 -200 H-136 M-160 -60 H-136 M-160 90 H-136" stroke="#8A5A1E" strokeWidth={4} />
    <rect x={-90} y={-150} width={220} height={130} rx={10} fill="#F6F2E6" stroke={L} strokeWidth={5} />
    <Chu x={20} y={-108} s={30} c="#2A5A8A" a="middle" b={900}>VỞ</Chu>
    <path d="M-70 -76 H110 M-70 -44 H110" stroke="#9AB0C8" strokeWidth={3} />
    <text x={20} y={-50} fontFamily={FONT} fontSize={24} fill={MUC_TIM} textAnchor="middle" fontStyle="italic">Nhuận</text>
    {vach(5).map((_, i) => <path key={i} d={`M${-100 + i * 50} 120 q20 -30 40 0`} stroke="#5A8AB8" strokeWidth={4} fill="none" opacity={0.6} />)}
  </g>
);

/* ---------- trang vở (sổ kho của bà) ---------- */
export const DONG: [string, string, string, string, string, string][] = [
  ["Lê Thị Gái", "Đông", "3 chỉ", "02/3/2019", "11/9/2019", "10/2019"],
  ["Ngô Thị Hoè", "Đông", "5 chỉ", "18/6/2019", "04/1/2020", "02/2020"],
  ["Đặng Thị Lụa", "Đình", "2 chỉ", "09/9/2019", "27/7/2020", "8/2020"],
  ["Phạm Văn Mão", "Giữa", "4 chỉ", "15/1/2020", "03/3/2021", "4/2021"],
  ["Trần Thị Sen", "Đông", "6 chỉ", "21/5/2020", "16/10/2021", "11/2021"],
  ["Vũ Văn Hựu", "Đình", "3 chỉ", "07/2/2021", "29/5/2022", "6/2022"],
  ["Nguyễn Thị Thoa", "Giữa", "5 chỉ", "12/8/2021", "20/12/2022", "1/2023"],
  ["Bùi Thị Nhàn", "Đông", "2 chỉ", "30/3/2022", "08/6/2023", "7/2023"],
  ["Hoàng Văn Tích", "Đình", "4 chỉ", "17/10/2022", "14/11/2023", "12/2023"],
  ["Đỗ Thị Vân", "Giữa", "3 chỉ", "05/4/2023", "22/2/2024", "3/2024"],
  ["Lương Thị Hảo", "Đông", "5 chỉ", "26/9/2023", "13/7/2024", "8/2024"],
];
const Viet: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; a?: "start" | "middle" | "end"; c?: string; b?: number }> = ({ x, y, s, children, a = "start", c = MUC_TIM, b = 500 }) => <text x={x} y={y} fontFamily={FONT} fontSize={s} fontWeight={b} fill={c} textAnchor={a} fontStyle="italic">{children}</text>;
/** gốc = góc trái trên trang, rộng 1000. hang: số dòng hiện (1..12); sang: tô vàng dòng thứ sang (1..12); ngon: ngón tay dò ở dòng (0 = không) */
export const TrangVo: React.FC<{ x: number; y: number; s?: number; r?: number; hang?: number; sang?: number; ngon?: number; da?: string }> = ({ x, y, s = 1, r = 0, hang = 12, sang = 0, ngon = 0, da = "#C99A72" }) => {
  const COT = [0, 400, 520, 640, 820, 1030], top = 150, h = 78, W = 1420;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <rect x={14} y={18} width={W} height={1340} fill="#000" opacity={0.25} />
      <rect x={0} y={0} width={W} height={1340} fill="#F6F0DE" stroke={L} strokeWidth={6} />
      {vach(15).map((_, i) => <path key={i} d={`M0 ${top + i * h} H${W}`} stroke="#A8C4DC" strokeWidth={2.4} />)}
      <path d="M60 0 V1260" stroke="#E08A8A" strokeWidth={3} />
      {COT.slice(1).map((c) => <path key={c} d={`M${c + 40} ${top - h} V${top + 13 * h}`} stroke={MUC_TIM} strokeWidth={2.6} opacity={0.75} />)}
      {[["Tên", 0], ["Xóm", 1], ["Số", 2], ["Ngày gửi", 3], ["Ngày mất", 4], ["Thầy mang đi nấu ở ô. Kiêm", 5]].map(([t, i]) => <Viet key={i as number} x={(COT[i as number] as number) + 74} y={top - 22} s={i === 5 ? 22 : 30} b={800}>{t}</Viet>)}
      {sang > 0 && <rect x={62} y={top + (sang - 1) * h + 4} width={W - 64} height={h - 6} fill="#FFE27A" opacity={0.5} />}
      {DONG.slice(0, Math.min(hang, 11)).map((d, i) => <g key={i}>{d.map((t, j) => <Viet key={j} x={COT[j] + 74} y={top + i * h + 54} s={j === 0 ? 31 : 29}>{j === 0 ? `${i + 1}. ${t}` : t}</Viet>)}</g>)}
      {hang >= 12 && <g><Viet x={74} y={top + 11 * h + 54} s={31} c="#2A2A6A" b={700}>12. Nguyễn Thị Nhuận</Viet><Viet x={COT[1] + 74} y={top + 11 * h + 54} s={29} c="#2A2A6A">Đông</Viet><Viet x={COT[2] + 74} y={top + 11 * h + 54} s={29} c="#2A2A6A" b={700}>10 chỉ</Viet><Viet x={COT[3] + 74} y={top + 11 * h + 54} s={29} c="#2A2A6A">15/8/2024</Viet>
        <Viet x={74} y={top + 12 * h + 50} s={30} c="#2A2A6A">Mười nhẫn khắc tên.</Viet><Viet x={74} y={top + 13 * h + 46} s={30} c="#2A2A6A">Gửi để con cháu tôi có cái mà đòi.</Viet><Viet x={74} y={top + 14 * h + 42} s={30} c="#2A2A6A" b={700}>Đòi cho cả mười hai nhà.</Viet></g>}
      <Viet x={W - 60} y={70} s={28} a="end">Sổ kho</Viet>
      {ngon > 0 && <g transform={`translate(${COT[1] - 40} ${top + (ngon - 1) * h + 40})`}><path d="M0 0 Q-40 -14 -120 -6 L-420 40 L-430 120 L-100 80 Q-20 60 0 0Z" fill={da} stroke={L} strokeWidth={6} /><path d="M-6 -4 Q-24 -14 -44 -8" stroke="#F2E0D0" strokeWidth={6} fill="none" strokeLinecap="round" /></g>}
    </g>
  );
};

/* ---------- nhẫn ---------- */
/** gốc = tâm, đường kính 100 (s = 1). nghieng: 0 = nhìn thẳng mặt, 1 = nằm nghiêng (elip); chu: thấy chữ khắc lòng nhẫn */
export const Nhan: React.FC<{ x: number; y: number; s?: number; r?: number; nghieng?: number; chu?: boolean; sang?: boolean }> = ({ x, y, s = 1, r = 0, nghieng = 0.6, chu, sang = true }) => {
  const f = useCurrentFrame(), ry = 50 * (1 - nghieng * 0.62);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx={4} cy={ry + 10} rx={54} ry={ry * 0.5 + 6} fill="#000" opacity={0.25} />
      <ellipse rx={52} ry={ry} fill="none" stroke={L} strokeWidth={22} />
      <ellipse rx={52} ry={ry} fill="none" stroke={VANG_D} strokeWidth={16} />
      <ellipse rx={52} ry={ry} fill="none" stroke={VANG} strokeWidth={9} />
      <path d={`M-40 ${-ry * 0.7} Q0 ${-ry - 6} 40 ${-ry * 0.7}`} stroke="#FFF4C0" strokeWidth={4} fill="none" opacity={0.85} />
      {chu && <text x={0} y={ry * 0.62} fontFamily={FONT} fontSize={20} fontStyle="italic" fontWeight={700} fill="#7A5214" textAnchor="middle">Nhuận</text>}
      {sang && <path d={`M${30 + Math.sin(f / 20) * 6} ${-ry * 0.5} l6 -14 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6Z`} fill="#FFF8D8" opacity={0.6 + 0.4 * Math.sin(f / 9)} transform="scale(0.7)" />}
    </g>
  );
};

/* ---------- giấy gửi nấu vàng ---------- */
/** gốc = tâm, rộng 520 (s = 1) */
export const GiayNau: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-250} y={-330} width={520} height={680} fill="#000" opacity={0.25} />
    <rect x={-260} y={-340} width={520} height={680} fill="#F4EEDC" stroke={L} strokeWidth={6} />
    <path d="M-260 -120 H260 M-260 100 H260" stroke="#E0D6BC" strokeWidth={3} />
    <Chu x={0} y={-270} s={34} c="#2A2A34" a="middle" b={900}>GIẤY GỬI NẤU VÀNG</Chu>
    {["Người gửi: Uẩn (điện xóm Đông)", "Gửi: vàng nhẫn cũ, 10 chỉ", "Nấu lại thành vàng miếng", "Ngày gửi: 08/01/2026"].map((t, i) => <Chu key={i} x={-220} y={-190 + i * 58} s={27} c="#3A3440" b={600}>{t}</Chu>)}
    {vach(4).map((_, i) => <path key={i} d={`M-220 ${60 + i * 44} H${200 - i * 40}`} stroke="#B8AE98" strokeWidth={3} strokeDasharray="5 9" />)}
    <Chu x={120} y={250} s={24} c="#5A5260" a="middle" b={600}>Người gửi ký</Chu>
    <path d="M40 300 q20 -40 40 -6 q14 24 30 -16 q10 -26 24 4 q12 22 50 -10 M30 312 H200" stroke="#1E3A8A" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/* ---------- hộp thiếc ---------- */
/** gốc = tâm đáy hộp, rộng 420 (s = 1). mo: nắp mở dựng phía sau; nhan: số nhẫn bên trong; giay: có tờ giấy gấp */
export const HopThiec: React.FC<{ x: number; y: number; s?: number; mo?: boolean; nhan?: number; giay?: boolean }> = ({ x, y, s = 1, mo, nhan = 10, giay }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={14} rx={240} ry={30} fill="#000" opacity={0.28} />
    {mo && <g><path d="M-210 -150 L-190 -330 H190 L210 -150Z" fill="#2E7A4E" stroke={L} strokeWidth={7} /><path d="M-170 -300 H170 L184 -180 H-184Z" fill="#3E9A62" /><circle cx={0} cy={-240} r={44} fill="#E8C84A" opacity={0.5} />{vach(6).map((_, i) => <circle key={i} cx={-120 + i * 48} cy={-170} r={8} fill="#C8A040" opacity={0.6} />)}</g>}
    <path d="M-210 -150 V0 H210 V-150Z" fill="#2E7A4E" stroke={L} strokeWidth={8} /><path d="M-210 -110 H210 M-210 -36 H210" stroke="#1E5A36" strokeWidth={5} /><path d="M-190 -140 V-10" stroke="#7AC898" strokeWidth={8} opacity={0.5} />
    {vach(5).map((_, i) => <circle key={i} cx={-150 + i * 75} cy={-72} r={12} fill="#E8C84A" opacity={0.55} />)}
    {mo ? <g><path d="M-196 -150 H196 L186 -176 H-186Z" fill="#C8202A" stroke={L} strokeWidth={5} />{vach(nhan).map((_, i) => <Nhan key={i} x={-150 + (i % 5) * 75} y={-200 + Math.floor(i / 5) * 40} s={0.5} nghieng={0.85} sang={i % 3 === 0} />)}{giay && <g transform="translate(120 -230) rotate(-12)"><rect x={-80} y={-50} width={160} height={100} fill="#F4EEDC" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <path key={i} d={`M-60 ${-28 + i * 20} H60`} stroke="#8A8494" strokeWidth={4} />)}</g>}</g>
      : <path d="M-214 -150 H214 V-176 H-214Z" fill="#2E7A4E" stroke={L} strokeWidth={6} />}
  </g>
);

/* ---------- hòm sơn son ---------- */
/** gốc = tâm đáy hòm, rộng 380 (s = 1). mo: nắp mở; trong: goi (gói vải đỏ) · rong (vài mảnh giấy niêm đỏ) · day (nhiều gói vải) */
export const HomSon: React.FC<{ x: number; y: number; s?: number; mo?: number; trong?: "goi" | "rong" | "day"; khoa?: boolean }> = ({ x, y, s = 1, mo = 0, trong = "rong", khoa = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={12} rx={220} ry={26} fill="#000" opacity={0.3} />
      {mo > 0 && <g><path d={`M-190 -200 L-190 ${-200 - 160 * mo} H190 L190 -200Z`} fill={SON_D} stroke={L} strokeWidth={7} /><path d={`M-170 ${-210 - 140 * mo} H170`} stroke={VANG} strokeWidth={5} opacity={mo} /></g>}
      <path d="M-190 -200 V0 H190 V-200Z" fill={SON} stroke={L} strokeWidth={8} />
      <path d="M-170 -180 H170 V-20 H-170Z" fill="none" stroke={VANG} strokeWidth={5} />
      <path d="M-130 -100 q30 -40 60 0 t60 0 t60 0 t60 0" stroke={VANG} strokeWidth={4} fill="none" opacity={0.8} />
      {[-160, 160].map((cx) => <rect key={cx} x={cx - 14} y={-24} width={28} height={24} fill={VANG_D} stroke={L} strokeWidth={3} />)}
      <path d="M-170 -190 V-30" stroke="#E8505A" strokeWidth={8} opacity={0.4} />
      {mo > 0 ? <g><path d="M-180 -200 H180 L170 -186 H-170Z" fill="#3A0A0C" />
        {trong === "goi" && <GoiVai x={0} y={-206} s={0.9} />}
        {trong === "day" && <g><GoiVai x={-90} y={-206} s={0.7} r={-8} /><GoiVai x={60} y={-210} s={0.75} r={6} /><GoiVai x={-10} y={-230} s={0.65} r={2} /></g>}
        {trong === "rong" && vach(4).map((_, i) => <rect key={i} x={-120 + i * 70 + Math.sin(f / 30 + i) * 2} y={-204 - (i % 2) * 6} width={60} height={14} rx={2} fill="#E8402E" stroke={L} strokeWidth={2.4} transform={`rotate(${r01(i, 4) * 40 - 20} ${-90 + i * 70} -198)`} />)}</g>
        : <path d="M-200 -200 H200 V-232 H-200Z" fill={SON} stroke={L} strokeWidth={7} />}
      {khoa && mo === 0 && <g><rect x={-30} y={-210} width={60} height={56} rx={8} fill="#D8A84A" stroke={L} strokeWidth={5} /><path d="M-18 -210 V-236 Q0 -256 18 -236 V-210" stroke="#B88A2A" strokeWidth={8} fill="none" /><circle cx={0} cy={-186} r={8} fill="#5A3A10" /><path d="M0 -186 V-168" stroke="#5A3A10" strokeWidth={5} /></g>}
    </g>
  );
};
/** gói vải đỏ thắt nút: gốc = đáy giữa, rộng 200 (s = 1) */
export const GoiVai: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-100 0 Q-110 -70 -40 -84 L0 -100 L40 -84 Q110 -70 100 0Z" fill="#D0282E" stroke={L} strokeWidth={6} /><path d="M-30 -86 Q0 -130 30 -86 M-10 -100 L-40 -140 M10 -100 L40 -136" stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M-30 -86 Q0 -130 30 -86 M-10 -100 L-40 -140 M10 -100 L40 -136" stroke="#E8484E" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-70 -40 q30 10 60 0" stroke="#FF8A8A" strokeWidth={5} fill="none" opacity={0.5} /></g>;

/* ---------- sổ công đức ---------- */
/** gốc = tâm, rộng 300 (s = 1). mo: mở hai trang */
export const SoCongDuc: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean }> = ({ x, y, s = 1, r = 0, mo }) => mo ? (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-310 -190 H310 V200 H-310Z" fill="#6A0E16" stroke={L} strokeWidth={7} />
    <path d="M-290 -176 Q-150 -196 0 -170 V186 Q-150 160 -290 180Z" fill="#F4ECD6" stroke={L} strokeWidth={5} /><path d="M290 -176 Q150 -196 0 -170 V186 Q150 160 290 180Z" fill="#EFE6CC" stroke={L} strokeWidth={5} />
    {vach(8).map((_, i) => <g key={i}><path d={`M-260 ${-130 + i * 38} H${-60 - (i % 3) * 20}`} stroke="#3A3440" strokeWidth={5} opacity={0.7} /><path d={`M40 ${-130 + i * 38} H${240 - (i % 2) * 40}`} stroke="#3A3440" strokeWidth={5} opacity={0.7} /></g>)}
  </g>
) : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-142} y={-192} width={300} height={400} rx={10} fill="#000" opacity={0.28} />
    <rect x={-150} y={-200} width={300} height={400} rx={10} fill="#8A1420" stroke={L} strokeWidth={7} /><rect x={-150} y={-200} width={30} height={400} fill="#5A0A12" stroke={L} strokeWidth={4} />
    <rect x={-90} y={-130} width={200} height={110} rx={6} fill="none" stroke={VANG} strokeWidth={5} />
    <Chu x={10} y={-88} s={30} c={VANG} a="middle" b={900}>SỔ</Chu><Chu x={10} y={-44} s={26} c={VANG} a="middle" b={800}>CÔNG ĐỨC</Chu>
  </g>
);

/* ---------- giấy nhận cọc ---------- */
/** gốc = tâm, rộng 700 (s = 1); nhau: nếp gấp nhàu */
export const GiayCoc: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-336} y={-430} width={700} height={880} fill="#000" opacity={0.3} />
    <path d="M-350 -440 H350 L344 440 H-346Z" fill="#FBF8EE" stroke={L} strokeWidth={7} />
    <path d="M-350 -10 L350 10" stroke="#DCD4C0" strokeWidth={4} />
    <Chu x={0} y={-370} s={28} c="#3A3440" a="middle" b={800}>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</Chu>
    <path d="M-120 -350 H120" stroke="#3A3440" strokeWidth={3} />
    <Chu x={0} y={-290} s={40} c="#1A1A24" a="middle" b={900}>GIẤY NHẬN TIỀN ĐẶT CỌC</Chu>
    {["Bên bán: Nguyễn Thị Huyên", "Bán: nửa thửa đất vườn, xóm Đông", "Bên mua: Trần Văn Lực"].map((t, i) => <Chu key={i} x={-300} y={-210 + i * 56} s={28} c="#3A3440" b={600}>{t}</Chu>)}
    <rect x={-310} y={-46} width={620} height={74} rx={8} fill="#FFE6A0" opacity={0.8} />
    <Chu x={-290} y={6} s={34} c="#B01818" b={900}>Nhận cọc 200.000.000 đ</Chu>
    <rect x={-310} y={50} width={620} height={74} rx={8} fill="#FFE6A0" opacity={0.6} />
    <Chu x={-290} y={100} s={30} c="#1A1A24" b={800}>Công chứng ngày 20 tháng Chạp</Chu>
    {vach(3).map((_, i) => <path key={i} d={`M-300 ${180 + i * 44} H${260 - i * 60}`} stroke="#B8AE98" strokeWidth={3} strokeDasharray="5 9" />)}
    <Chu x={-180} y={360} s={24} c="#5A5260" a="middle" b={600}>Bên bán</Chu><Chu x={180} y={360} s={24} c="#5A5260" a="middle" b={600}>Bên mua</Chu>
    <path d="M-250 410 q20 -30 40 -4 q16 22 40 -10 q14 -16 30 4" stroke="#1E3A8A" strokeWidth={4} fill="none" /><path d="M130 410 q30 -36 50 -4 q20 26 46 -14" stroke="#1E3A8A" strokeWidth={4} fill="none" />
  </g>
);

/* ---------- mâm cỗ giỗ ---------- */
/** gốc = tâm mâm, rộng 600 (s = 1). nguoi: cỗ nguội (không khói); song: bát canh sóng sánh */
export const MamCo: React.FC<{ x: number; y: number; s?: number; nguoi?: boolean; song?: boolean }> = ({ x, y, s = 1, nguoi, song }) => {
  const f = useCurrentFrame(), w = song ? Math.sin(f / 2) * 6 * Math.max(0, 1 - f / 60) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={30} rx={310} ry={86} fill="#000" opacity={0.25} /><ellipse rx={300} ry={80} fill="#D89A3A" stroke={L} strokeWidth={7} /><ellipse rx={270} ry={66} fill="#B87A2A" />
      {/* đĩa gà luộc */}<g transform="translate(-150 -10)"><ellipse rx={90} ry={26} fill="#F2F2EE" stroke={L} strokeWidth={5} /><path d="M-60 -6 Q-50 -60 10 -56 Q60 -50 60 -10 Q0 10 -60 -6Z" fill="#F2C060" stroke={L} strokeWidth={5} /><path d="M50 -40 q20 -20 14 -40" stroke={L} strokeWidth={8} fill="none" /><path d="M50 -40 q20 -20 14 -40" stroke="#F2C060" strokeWidth={4} fill="none" /></g>
      {/* đĩa xôi gấc */}<g transform="translate(20 -30)"><ellipse rx={74} ry={22} fill="#F2F2EE" stroke={L} strokeWidth={5} /><path d="M-56 -4 Q0 -60 56 -4Z" fill="#E0402A" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <circle key={i} cx={-30 + i * 15} cy={-18 - (i % 2) * 8} r={3} fill="#FF8A6A" />)}</g>
      {/* bát canh */}<g transform="translate(160 -6)"><path d="M-62 0 Q-56 52 0 56 Q56 52 62 0Z" fill="#F4F2EA" stroke={L} strokeWidth={5} /><path d="M-58 16 Q0 30 58 16" stroke="#3E6AAE" strokeWidth={5} fill="none" /><ellipse rx={62} ry={16} fill="#C8B05A" stroke={L} strokeWidth={5} /><path d={`M-40 ${w * 0.4} q20 ${-6 + w} 40 0 t40 0`} stroke="#E8D88A" strokeWidth={5} fill="none" />{song && <g fill="#C8B05A" stroke={L} strokeWidth={2}><circle cx={70} cy={-14 - Math.abs(w) * 2} r={5} /><circle cx={-72} cy={-8 - Math.abs(w) * 1.5} r={4} /></g>}</g>
      {/* đĩa giò, chén rượu, bát đũa */}<g transform="translate(-20 34)"><ellipse rx={64} ry={18} fill="#F2F2EE" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <ellipse key={i} cx={-30 + i * 20} cy={-6} rx={14} ry={9} fill="#E8D8C0" stroke={L} strokeWidth={2} />)}</g>
      <g transform="translate(250 30)"><path d="M-16 0 L-10 -22 H10 L16 0Z" fill="#F4F2EA" stroke={L} strokeWidth={3} /></g>
      {[[-260, 20], [-210, 50]].map(([a, b], i) => <path key={i} d={`M${a} ${b} l90 -20`} stroke="#C8A060" strokeWidth={5} strokeLinecap="round" />)}
      {!nguoi && <g fill="none" stroke="#FFF" strokeLinecap="round" opacity={0.35}>{[-150, 160].map((d, i) => <path key={d} d={`M${d} -60 q${12 + Math.sin(f / 9 + i) * 8} -50 0 -100`} strokeWidth={10} />)}</g>}
    </g>
  );
};

/* ---------- ảnh thờ bà Nhuận ---------- */
/** gốc = tâm khung, rộng 220 (s = 1): ảnh nâu cũ, bà cụ khăn mỏ quạ, khung gỗ, dải băng đen góc (để tang năm đầu) */
export const AnhBa: React.FC<{ x: number; y: number; s?: number; tang?: boolean }> = ({ x, y, s = 1, tang = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-110} y={-140} width={220} height={280} fill={GO_D} stroke={L} strokeWidth={6} /><rect x={-90} y={-120} width={180} height={240} fill="#D8C4A0" />
    <rect x={-90} y={-120} width={180} height={240} fill="#8A6A4A" opacity={0.25} />
    <path d="M-80 120 Q-80 40 0 30 Q80 40 80 120Z" fill="#4A5868" /><path d="M-14 26 H14 V44 H-14Z" fill="#D8B494" />
    <circle cy={-14} r={48} fill="#D8B494" stroke="#5A4434" strokeWidth={3} />
    <path d="M-52 -24 Q-58 -76 0 -80 Q58 -76 52 -24 Q30 -40 0 -40 Q-30 -40 -52 -24Z" fill="#2A2228" /><path d="M0 -80 L-8 -94 L8 -94Z" fill="#2A2228" />
    <path d="M-20 -14 q6 -4 12 0 M8 -14 q6 -4 12 0" stroke="#3A2A20" strokeWidth={3} fill="none" /><path d="M-14 14 Q0 22 14 14" stroke="#7A4A3A" strokeWidth={3} fill="none" /><path d="M-30 -2 l-6 -3 M30 -2 l6 -3 M-18 26 q-6 -6 -6 -14" stroke="#7A5A4A" strokeWidth={2} fill="none" />
    {tang && <path d="M50 -140 L110 -140 L110 -80Z" fill="#1A1A1E" />}
  </g>
);

/* ---------- đèn ---------- */
/** đèn thờ điện đỏ hình búp sen: gốc = đáy */
export const DenTho: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={-70} r={120} k={0.7 + 0.1 * Math.sin(f / 6 + x)} c="#FF3A2A" /><path d="M-18 0 L-12 -30 H12 L18 0Z" fill="#C8A040" stroke={L} strokeWidth={4} /><path d="M0 -30 Q-30 -60 0 -100 Q30 -60 0 -30Z" fill="#FF4A3A" stroke={L} strokeWidth={4} /><path d="M0 -40 Q-12 -60 0 -84" stroke="#FFC0A0" strokeWidth={4} fill="none" /></g>; };
/** bóng đèn tròn treo dây: gốc = bóng */
export const BongDen: React.FC<{ x: number; y: number; r?: number; c?: string; k?: number }> = ({ x, y, r = 520, c = "#FFD890", k = 1 }) => { const f = useCurrentFrame(); return <g><path d={`M${x} -200 V${y - 30}`} stroke={L} strokeWidth={6} /><Quang x={x} y={y} r={r} k={k * (0.92 + 0.08 * Math.sin(f / 5 + x))} c={c} /><path d={`M${x - 22} ${y - 30} H${x + 22} V${y - 12} H${x - 22}Z`} fill="#4A4A50" stroke={L} strokeWidth={4} /><circle cx={x} cy={y + 14} r={28} fill="#FFF6D0" stroke={L} strokeWidth={5} /></g>; };
/** đèn tuýp trắng trên tường: gốc = giữa */
export const DenTuyp: React.FC<{ x: number; y: number; w?: number; k?: number }> = ({ x, y, w = 260, k = 1 }) => <g><Quang x={x} y={y + 60} r={w * 1.6} k={0.45 * k} c="#E8F4FF" /><rect x={x - w / 2} y={y - 12} width={w} height={24} rx={12} fill="#F8FCFF" stroke={L} strokeWidth={5} /><rect x={x - w / 2 - 10} y={y - 16} width={20} height={32} fill="#C8CCD4" stroke={L} strokeWidth={4} /><rect x={x + w / 2 - 10} y={y - 16} width={20} height={32} fill="#C8CCD4" stroke={L} strokeWidth={4} /></g>;
/** đèn lồng giấy vàng tròn treo: gốc = tâm */
export const DenLong: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#F2B83A" }) => { const f = useCurrentFrame(), a = Math.sin(f / 30 + x) * 3; return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 -400 V-80" stroke={L} strokeWidth={5} /><Quang x={0} y={0} r={200} k={0.55} c={c} /><ellipse rx={70} ry={84} fill={c} stroke={L} strokeWidth={5} />{[-40, 0, 40].map((d) => <path key={d} d={`M${d} -80 Q${d * 1.6} 0 ${d} 80`} stroke="#C8862A" strokeWidth={3} fill="none" />)}<rect x={-30} y={-96} width={60} height={16} fill="#C8202A" stroke={L} strokeWidth={3} /><rect x={-30} y={80} width={60} height={16} fill="#C8202A" stroke={L} strokeWidth={3} /><path d="M0 96 V150" stroke="#C8202A" strokeWidth={6} /></g>; };

/* ---------- hiệu ứng ---------- */
/** mưa phùn: vạch mảnh xiên */
export const MuaPhun: React.FC<{ n?: number; o?: number }> = ({ n = 90, o = 0.35 }) => { const f = useCurrentFrame(); return <g stroke="#D8E4EE" strokeWidth={2.4} opacity={o} strokeLinecap="round">{vach(n).map((_, i) => { const yy = ((r01(i, 2) * 2000 + f * (14 + r01(i, 3) * 6)) % 2100) - 100, xx = r01(i, 4) * 1200 - 60; return <path key={i} d={`M${xx} ${yy} l-6 26`} />; })}</g>; };
/** chữ "lách cách" nhỏ trôi (âm thanh không vẽ chữ: dùng gợn sóng nhỏ quanh vật) */
export const Gon: React.FC<{ x: number; y: number; k?: number; c?: string }> = ({ x, y, k = 1, c = "#BFE0FF" }) => { const f = useCurrentFrame(); return <g fill="none" stroke={c} strokeLinecap="round">{[0, 1, 2].map((i) => { const t = ((f / 24 + i / 3) % 1); return <path key={i} d={`M${x - 120 - t * 80} ${y - 40 - t * 30} q-20 40 0 80 M${x + 120 + t * 80} ${y - 40 - t * 30} q20 40 0 80`} strokeWidth={6 * (1 - t)} opacity={(1 - t) * 0.7 * k} />; })}</g>; };
export { len, R };
