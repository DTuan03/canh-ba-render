import React from "react";
import { useCurrentFrame } from "remotion";
import { BoMoi, Chieu, Chu, DaiToi, Nen, Nen1, Oi, PhongBi, Quang, R, r01, Troi, useHas } from "./NhaMaChung";
import { L, vach } from "./KhaiTruongNguoi";

/* Đồ vật dùng chung tập "Thầy chọn ngày khai trương, quán phở mẹ tôi đóng cửa ba tháng chờ ngày đẹp". Gốc tọa độ ghi ở từng món.
 * NỒI NHÔM to ninh nước dùng, BÁT PHỞ (bánh trắng, thịt bò, hành lá, lát gừng nướng), ĐÔI ĐŨA tre (hướng đầu đũa là điềm), BÀN INOX, GHẾ NHỰA đỏ,
 * CỬA CUỐN tôn kẽm (kéo kín, hé khe, mở), BIỂN "PHỞ BÀ SẮN" đỏ chữ vàng, BIỂN "PHỞ NAM ĐỊNH" xanh ngọc, LẴNG HOA KHAI TRƯƠNG (tươi đỏ / khô nâu) có dải băng,
 * BAN CHẦU nhỏ góc quán (tranh Chầu Bảy áo tím, không vẽ rõ mặt, đèn thờ đỏ), TỜ PHIẾU xé từ sổ ghi lễ, ĐIỆN THOẠI, XE MÁY, LỊCH TỜ, CỦ GỪNG NƯỚNG.
 * Bảng màu tập: quán bà Sắn vàng kem, đỏ biển, inox sáng; quán bên kia xanh ngọc, hoa đỏ; điện thầy Phước gụ nâu đen, đèn led đỏ, áo tím giá Chầu. */
export { BoMoi, Chieu, Chu, DaiToi, Nen, Nen1, Oi, PhongBi, Quang, R, r01, Troi, useHas };

/* ---------- nồi, bát, đũa ---------- */
/** nồi nhôm to: gốc = giữa đáy, rộng ~300·s. khoi: hơi bốc; nap: có nắp */
export const NoiNhom: React.FC<{ x: number; y: number; s?: number; khoi?: number; nap?: boolean }> = ({ x, y, s = 1, khoi = 1, nap }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-150 0 L-160 -260 H160 L150 0Z" fill="#C8CCD0" stroke={L} strokeWidth={6} /><path d="M-160 -260 H160" stroke="#E8ECF0" strokeWidth={10} />
    <path d="M-120 -20 L-128 -240" stroke="#F4F6F8" strokeWidth={22} opacity={0.6} /><path d="M100 -20 L108 -240" stroke="#9AA0A6" strokeWidth={30} opacity={0.4} />
    {[-1, 1].map((k) => <path key={k} d={`M${k * 160} -220 q${k * 40} 0 ${k * 40} 30 q0 20 ${-k * 40} 20`} stroke="#8A9096" strokeWidth={12} fill="none" />)}
    <ellipse cy={-262} rx={160} ry={30} fill={nap ? "#B8BCC0" : "#7A4A24"} stroke={L} strokeWidth={5} />{!nap && <ellipse cy={-258} rx={140} ry={22} fill="#A8622A" opacity={0.8} />}{nap && <circle cy={-292} r={16} fill="#2A2A2E" stroke={L} strokeWidth={4} />}
    {khoi > 0 && vach(4).map((_, i) => { const t = (f / 50 + i / 4) % 1; return <path key={i} d={`M${-80 + i * 50} -290 q${Math.sin(f / 15 + i) * 30} -60 0 -120 q${-Math.sin(f / 18 + i) * 30} -60 0 -120`} stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={(1 - t) * 0.35 * khoi} transform={`translate(0 ${-t * 60})`} strokeLinecap="round" />; })}
  </g>;
};
/** đôi đũa tre: gốc = giữa đôi, g = góc (độ, 0: đầu đũa chỉ sang phải), dai = chiều dài */
export const Dua: React.FC<{ x: number; y: number; g?: number; dai?: number; w?: number }> = ({ x, y, g = 0, dai = 220, w = 7 }) => <g transform={`translate(${x} ${y}) rotate(${g})`} strokeLinecap="round">{[-w, w].map((d, i) => <g key={i}><path d={`M${-dai / 2} ${d * 1.2} L${dai / 2} ${d * 0.5}`} stroke={L} strokeWidth={w + 4} /><path d={`M${-dai / 2} ${d * 1.2} L${dai / 2} ${d * 0.5}`} stroke="#E8C88A" strokeWidth={w} /><path d={`M${-dai / 2} ${d * 1.2} L${-dai / 2 + dai * 0.28} ${d * 1.0}`} stroke="#B8823A" strokeWidth={w} /></g>)}</g>;
/** bát phở nhìn nghiêng trên: gốc = giữa miệng bát, rộng ~240·s. day: còn phở · trong: bát đã húp cạn · khoi: hơi */
export const BatPho: React.FC<{ x: number; y: number; s?: number; day?: boolean; khoi?: number; gung?: boolean }> = ({ x, y, s = 1, day = true, khoi = 0, gung = true }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-120 0 Q-110 110 -40 130 H40 Q110 110 120 0Z" fill="#F4F2EC" stroke={L} strokeWidth={5} /><path d="M-114 30 Q0 50 114 30" stroke="#3A7AB8" strokeWidth={6} fill="none" /><path d="M-40 130 L-34 146 H34 L40 130" fill="#E8E6DE" stroke={L} strokeWidth={4} />
    <ellipse rx={120} ry={30} fill="#F8F6F0" stroke={L} strokeWidth={5} />
    {day ? <g><ellipse rx={104} ry={22} fill="#D8A050" /><path d="M-90 -2 Q-50 -16 -10 -4 Q30 -16 80 -4 M-80 6 Q-30 -6 20 6 Q60 -4 90 4" stroke="#F8F2E0" strokeWidth={8} fill="none" />{[[-40, -6], [10, 2], [52, -6]].map(([a, b], i) => <path key={i} d={`M${a - 26} ${b} q26 -12 52 0 q-26 10 -52 0Z`} fill="#8A4A36" stroke={L} strokeWidth={2} />)}{vach(9).map((_, i) => <circle key={i} cx={-70 + r01(i, 2) * 140} cy={-10 + r01(i, 3) * 20} r={4} fill="#4AA040" />)}{gung && <ellipse cx={-70} cy={4} rx={16} ry={8} fill="#C89A4A" stroke="#6A3A1A" strokeWidth={2.4} />}</g>
      : <g><ellipse rx={104} ry={22} fill="#EDE8DC" /><ellipse cx={10} cy={4} rx={40} ry={8} fill="#D8B070" opacity={0.5} /></g>}
    {khoi > 0 && vach(3).map((_, i) => <path key={i} d={`M${-40 + i * 40} -20 q${Math.sin(f / 12 + i) * 18} -50 0 -100`} stroke="#FFF" strokeWidth={10} fill="none" opacity={0.3 * khoi} strokeLinecap="round" />)}
  </g>;
};
/** củ gừng nướng (vỏ cháy sém, ruột vàng): gốc = giữa */
export const CuGung: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-70 10 Q-80 -30 -40 -30 Q-30 -60 0 -50 Q20 -70 40 -46 Q80 -40 70 0 Q72 30 30 30 Q0 44 -30 30 Q-66 36 -70 10Z" fill="#8A5A2E" stroke={L} strokeWidth={4} /><path d="M-40 -10 Q-20 -30 10 -16 Q40 -30 50 0" stroke="#2A1A0E" strokeWidth={8} fill="none" opacity={0.6} /><path d="M-10 6 Q10 -4 30 8" stroke="#E8C060" strokeWidth={6} fill="none" /><circle cx={-50} cy={0} r={6} fill="#2A1A0E" opacity={0.5} /></g>;

/* ---------- đồ quán ---------- */
/** bàn inox chữ nhật nhìn chéo: gốc = giữa mặt bàn trước, rộng w */
export const BanInox: React.FC<{ x: number; y: number; w?: number; s?: number; lo?: boolean }> = ({ x, y, w = 300, s = 1, lo = true }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  {[-w / 2 + 14, w / 2 - 14].map((c) => <path key={c} d={`M${c} 0 V150`} stroke="#9AA0A8" strokeWidth={10} />)}{[-w / 2 + 34, w / 2 - 34].map((c) => <path key={c} d={`M${c} -40 V110`} stroke="#7A8088" strokeWidth={8} />)}
  <path d={`M${-w / 2} 0 L${-w / 2 + 30} -46 H${w / 2 - 30} L${w / 2} 0Z`} fill="#DCE2E8" stroke={L} strokeWidth={4} /><rect x={-w / 2} y={0} width={w} height={14} fill="#B8C0C8" stroke={L} strokeWidth={3} />
  {lo && <g><rect x={-w / 2 + 40} y={-40} width={40} height={30} fill="#E83A2A" stroke={L} strokeWidth={2} /><rect x={-w / 2 + 88} y={-36} width={22} height={26} fill="#F2D23A" stroke={L} strokeWidth={2} /><path d={`M${w / 2 - 80} -40 v30 M${w / 2 - 70} -42 v32 M${w / 2 - 60} -40 v30`} stroke="#E8C88A" strokeWidth={4} /><rect x={w / 2 - 92} y={-14} width={44} height={10} fill="#5A7A9A" /></g>}
</g>;
/** ghế nhựa đỏ thấp: gốc = giữa chân */
export const GheNhua: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#D8302A" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-40 0 L-34 -70 H34 L40 0" stroke={c} strokeWidth={10} fill="none" /><path d="M-46 -70 H46 L40 -86 H-40Z" fill={c} stroke={L} strokeWidth={3} /><path d="M-30 -40 H30" stroke={c} strokeWidth={6} /></g>;
/** cửa cuốn tôn kẽm: x,y = góc trên trái ô cửa, w×h; mo = phần kéo lên (0 kín … 1 mở hẳn); toi: trong tối */
export const CuaCuon: React.FC<{ x: number; y: number; w: number; h: number; mo?: number; mau?: string; trong?: string }> = ({ x, y, w, h, mo = 0, mau = "#A8B0B8", trong = "#2A2622" }) => { const hh = h * (1 - mo); return <g strokeLinejoin="round"><rect x={x} y={y} width={w} height={h} fill={trong} />{hh > 4 && <g><rect x={x} y={y} width={w} height={hh} fill={mau} stroke={L} strokeWidth={5} />{vach(Math.floor(hh / 26)).map((_, i) => <path key={i} d={`M${x} ${y + 13 + i * 26} H${x + w}`} stroke="#7A828A" strokeWidth={4} />)}<rect x={x + w / 2 - 40} y={y + hh - 26} width={80} height={14} rx={6} fill="#5A6066" />{vach(3).map((_, i) => <path key={`s${i}`} d={`M${x + 30 + i * (w / 3)} ${y} V${y + hh}`} stroke="#FFF" strokeOpacity={0.12} strokeWidth={20} />)}</g>}<rect x={x - 14} y={y - 30} width={w + 28} height={36} fill="#7A828A" stroke={L} strokeWidth={4} /></g>; };
/** biển quán hộp đèn: gốc = góc trên trái, w×h. loai "san": đỏ chữ vàng "PHỞ BÀ SẮN" · "nd": xanh ngọc chữ trắng "PHỞ NAM ĐỊNH" */
export const BienQuan: React.FC<{ x: number; y: number; w: number; h: number; loai: "san" | "nd"; toi?: boolean }> = ({ x, y, w, h, loai, toi }) => { const san = loai === "san"; return <g strokeLinejoin="round"><rect x={x} y={y} width={w} height={h} fill={san ? (toi ? "#6A1A16" : "#C8241E") : toi ? "#1A4A44" : "#1E8A7E"} stroke={L} strokeWidth={6} /><rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill="none" stroke={san ? "#F2C84A" : "#F4F2E8"} strokeWidth={3} /><Chu x={x + w / 2} y={y + h * 0.56} s={h * 0.42} c={san ? "#F8D860" : "#FFFFFF"} a="middle" b={900} w={w * 0.82}>{san ? "PHỞ BÀ SẮN" : "PHỞ NAM ĐỊNH"}</Chu><Chu x={x + w / 2} y={y + h * 0.86} s={h * 0.16} c={san ? "#FCE6A0" : "#D8F2EC"} a="middle" b={700} w={w * 0.6}>{san ? "PHỞ BÒ · PHỞ GÀ · CƠM RANG" : "PHỞ BÒ TÁI LĂN · PHỞ GÀ"}</Chu></g>; };
/** lẵng hoa khai trương trên chân tre: gốc = chân giữa; kho: hoa khô nâu héo; bang: dải băng đỏ rủ có chữ nhũ vàng */
export const LangHoa: React.FC<{ x: number; y: number; s?: number; kho?: boolean; bang?: boolean; chu?: boolean }> = ({ x, y, s = 1, kho, bang = true, chu }) => {
  const f = useCurrentFrame(), hoa = kho ? ["#8A5A3A", "#7A4A30", "#A07050", "#6A4A34"] : ["#E8283A", "#F24A5A", "#F2C83A", "#E8283A"];
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-60 0 L0 -300 L60 0 M-30 0 L0 -300 L30 0" stroke="#B8945A" strokeWidth={8} fill="none" />
    <circle cy={-420} r={130} fill={kho ? "#5A4A30" : "#2E6A34"} stroke={L} strokeWidth={4} />{vach(18).map((_, i) => { const a = (i / 18) * Math.PI * 2, rr = 80 + (i % 3) * 18; return <g key={i} transform={`translate(${Math.cos(a) * rr} ${-420 + Math.sin(a) * rr})`}>{kho ? <path d="M-14 0 q4 -16 14 -12 q10 -4 12 10 q-12 12 -26 2Z" fill={hoa[i % 4]} stroke={L} strokeWidth={2} /> : <g><circle r={22} fill={hoa[i % 4]} stroke={L} strokeWidth={2} /><circle r={8} fill="#FFE27A" /></g>}</g>; })}
    <circle cy={-420} r={44} fill={kho ? "#7A5A3A" : "#F2C83A"} stroke={L} strokeWidth={3} />
    {bang && <g><path d={`M-20 -330 Q${-40 + Math.sin(f / 30) * 4} -180 -30 0 L10 0 Q0 -180 10 -330Z`} fill={kho ? "#A8302A" : "#D8202A"} stroke={L} strokeWidth={3} /><path d={`M20 -330 Q${40 + Math.sin(f / 30) * 4} -180 50 -10 L86 -16 Q60 -180 50 -330Z`} fill={kho ? "#A8302A" : "#D8202A"} stroke={L} strokeWidth={3} />
      {chu && vach(6).map((_, i) => <path key={i} d={`M${-18 + (i % 2) * 2} ${-300 + i * 46} h18`} stroke="#F2D05A" strokeWidth={5} />)}</g>}
  </g>;
};
/** xe máy số dựng chân chống, nhìn ngang: gốc = giữa hai bánh dưới đất */
export const XeMay: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean }> = ({ x, y, s = 1, c = "#C8282A", flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">{[-110, 110].map((k) => <g key={k}><circle cx={k} cy={-46} r={46} fill="#1E1E22" stroke={L} strokeWidth={4} /><circle cx={k} cy={-46} r={20} fill="#9AA0A6" /></g>)}<path d="M-110 -46 L-40 -110 H50 L110 -46" stroke="#5A5A60" strokeWidth={12} fill="none" /><path d="M-70 -120 Q-60 -150 10 -150 H40 L60 -120Z" fill="#1E1E22" stroke={L} strokeWidth={4} /><path d="M40 -120 L90 -190 L120 -186" stroke="#4A4A50" strokeWidth={10} fill="none" /><path d="M70 -150 Q120 -150 130 -110 L100 -90 Q70 -110 60 -120Z" fill={c} stroke={L} strokeWidth={4} /><path d="M-50 -108 Q-80 -90 -130 -96 L-120 -118 Q-80 -120 -60 -128Z" fill={c} stroke={L} strokeWidth={4} /><circle cx={128} cy={-176} r={12} fill="#F2E6A0" stroke={L} strokeWidth={3} /></g>;
/** điện thoại cầm tay: gốc = giữa, man: màn hình ("goi" đang gọi, "anh" ảnh dải băng, "nhatky" danh sách cuộc gọi đi) */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; man?: "goi" | "anh" | "nhatky" | "toi" }> = ({ x, y, s = 1, r = 0, man = "toi" }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-90} y={-180} width={180} height={360} rx={24} fill="#16181E" stroke={L} strokeWidth={6} /><rect x={-78} y={-160} width={156} height={318} rx={8} fill={man === "toi" ? "#1E2430" : "#F4F2EC"} />
  {man === "goi" && <g><rect x={-78} y={-160} width={156} height={318} rx={8} fill="#2A3A4A" /><circle cy={-70} r={34} fill="#8A9AAA" /><Chu x={0} y={-10} s={20} c="#FFF" a="middle" b={700}>Thầy Phước</Chu><Chu x={0} y={16} s={14} c="#C8D8E8" a="middle" b={500}>Đang gọi…</Chu><circle cy={110} r={24} fill="#E83A2A" opacity={0.6 + 0.4 * Math.sin(f / 4)} /></g>}
  {man === "anh" && <g><rect x={-70} y={-150} width={140} height={250} fill="#3A6A3A" /><circle cx={0} cy={-90} r={50} fill="#7A5A3A" />{vach(6).map((_, i) => <circle key={i} cx={Math.cos(i) * 36} cy={-90 + Math.sin(i) * 36} r={10} fill="#9A6A44" />)}<path d="M-20 -50 Q-30 20 -24 96 L4 96 Q-4 20 6 -50Z" fill="#C8302A" /><path d="M-16 -30 h12 M-16 -4 h12 M-14 22 h12 M-14 48 h12" stroke="#F2D05A" strokeWidth={4} /><rect x={-60} y={112} width={120} height={30} rx={6} fill="#E8E6E0" /></g>}
  {man === "nhatky" && <g>{vach(6).map((_, i) => <g key={i}><path d={`M-62 ${-130 + i * 46} l10 -10 m-10 10 l10 0`} stroke="#3AA04A" strokeWidth={3} /><Chu x={-44} y={-124 + i * 46} s={15} c="#1E1E22" b={700}>Thầy Phước</Chu><Chu x={66} y={-124 + i * 46} s={12} c="#8A8A8A" a="end" b={500}>{`${6 + Math.floor(i / 2)}:${["05", "21", "40", "02", "33", "58"][i]}`}</Chu><path d={`M-70 ${-114 + i * 46} H70`} stroke="#E0DCD2" strokeWidth={2} /></g>)}</g>}
</g>; };
/** tờ phiếu xé từ sổ ghi lễ (giấy trắng kẻ ô, mép răng cưa trên), chữ bút bi xanh; gốc = giữa, rộng ~420·s */
export const Phieu: React.FC<{ x: number; y: number; s?: number; r?: number; bang?: boolean }> = ({ x, y, s = 1, r = 0, bang = true }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <path d={`M-210 -270 ${vach(21).map((_, i) => `L${-200 + i * 20} ${-270 + (i % 2 ? -8 : 0)}`).join(" ")} L210 -270 V270 H-210Z`} fill="#F6F4EC" stroke={L} strokeWidth={4} />{vach(11).map((_, i) => <path key={i} d={`M-200 ${-200 + i * 44} H200`} stroke="#B8CCE0" strokeWidth={2} />)}<path d="M-160 -270 V270" stroke="#E8A0A0" strokeWidth={2} />
  <Chu x={-150} y={-160} s={36} c="#1E3A8A" b={600} n>Khai trương:</Chu><Chu x={-150} y={-110} s={38} c="#1E3A8A" b={700} n>giờ Thìn, 8/10</Chu>
  <Chu x={-150} y={-30} s={38} c="#1E3A8A" b={700} n>Kiêng 1/8:</Chu><Chu x={-150} y={20} s={36} c="#1E3A8A" b={600} n>ngày sát chủ</Chu><path d="M-156 30 Q0 40 140 26" stroke="#C8201C" strokeWidth={4} fill="none" />
  <Chu x={-150} y={100} s={32} c="#1E3A8A" b={600} n>Lễ giữ ngày:</Chu><Chu x={-150} y={146} s={32} c="#1E3A8A" b={600} n>rằm, mùng một</Chu>
  <Chu x={120} y={226} s={40} c="#1E3A8A" a="end" b={700} n>Phước</Chu><path d="M20 236 q30 14 60 -4 q20 -12 50 6" stroke="#1E3A8A" strokeWidth={4} fill="none" />
  {bang && <g>{[-1, 1].map((k) => <rect key={k} x={k * 150 - 40} y={-292} width={80} height={36} fill="#F2EAC8" opacity={0.75} transform={`rotate(${k * 8} ${k * 150} -274)`} />)}</g>}
</g>;
/** lịch tờ treo tường, ô ngày khoanh đỏ; gốc = móc treo, so = số to */
export const LichTo: React.FC<{ x: number; y: number; s?: number; so?: string; khoanh?: boolean; am?: string }> = ({ x, y, s = 1, so = "8", khoanh, am }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><circle r={6} fill="#5A5A5A" /><R x={-90} y={10} w={180} h={230} f="#F6F2E6" k={4} /><rect x={-90} y={10} width={180} height={44} fill="#C8282E" /><Chu x={0} y={42} s={24} c="#FFF" a="middle" b={800}>{am ?? "THÁNG MƯỜI"}</Chu><Chu x={0} y={180} s={110} c="#C8282E" a="middle" b={900}>{so}</Chu>{khoanh && <ellipse cx={0} cy={146} rx={74} ry={66} fill="none" stroke="#E0201C" strokeWidth={8} transform="rotate(-6)" />}<Chu x={0} y={226} s={20} c="#5A5A5A" a="middle" b={600}>âm lịch</Chu></g>;

/* ---------- ban Chầu nhỏ góc quán ---------- */
/** tranh thờ Chầu Bảy: khung gỗ, nền đỏ, bóng người áo tím khăn tím ngồi, mặt nhỏ không rõ nét; gốc = giữa đáy khung */
export const TranhChau: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-110} y={-300} width={220} height={300} fill="#6A3A1E" stroke={L} strokeWidth={5} /><rect x={-92} y={-282} width={184} height={264} fill="#A82A22" /><ellipse cx={0} cy={-190} rx={70} ry={80} fill="#E8B84A" opacity={0.35} /><path d="M-70 -30 Q-74 -120 -40 -140 Q0 -160 40 -140 Q74 -120 70 -30Z" fill="#6E3E92" stroke={L} strokeWidth={3} /><path d="M-40 -140 Q0 -110 40 -140" stroke="#E8C85A" strokeWidth={4} fill="none" /><circle cx={0} cy={-176} r={26} fill="#E8C4A0" stroke={L} strokeWidth={2.4} /><path d="M-30 -186 Q-30 -216 0 -218 Q30 -216 30 -186 Q0 -200 -30 -186Z" fill="#6E3E92" stroke={L} strokeWidth={2.4} /><path d="M-60 -60 Q0 -40 60 -60" stroke="#E8C85A" strokeWidth={3} fill="none" /><path d="M-92 -40 Q0 -20 92 -40 V-18 H-92Z" fill="#3E6A3A" /></g>;
/** ban Chầu treo vách: gốc = giữa mép trước mặt ban, rộng ~360·s. dua: góc đôi đũa (0 quay vào tường/sang phải = "trong"; "ra" chỉ ra cửa); den: độ sáng đèn thờ đỏ */
export const BanChau: React.FC<{ x: number; y: number; s?: number; dua?: "trong" | "ra" | "none"; den?: number; bat?: boolean; khoi?: number }> = ({ x, y, s = 1, dua = "trong", den = 0.6, bat = true, khoi = 0 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <Quang x={0} y={-200} r={420} k={0.55 * den} c="#FF3A2A" />
    <TranhChau x={0} y={-120} s={0.95} />
    {[-140, 140].map((c) => <g key={c} transform={`translate(${c} -150)`}><rect x={-14} y={-60} width={28} height={60} rx={8} fill="#E8302A" stroke={L} strokeWidth={3} opacity={0.6 + 0.4 * den} /><Quang x={0} y={-30} r={60} k={0.8 * den} c="#FF5A3A" /></g>)}
    <path d="M-180 0 H180 L170 22 H-170Z" fill="#7A2A18" stroke={L} strokeWidth={5} /><path d="M-160 22 L-120 80 M160 22 L120 80" stroke="#5A1E10" strokeWidth={10} />
    <g transform="translate(-110 -4)"><path d="M-34 0 Q-38 -40 0 -42 Q38 -40 34 0Z" fill="#E8E6DE" stroke={L} strokeWidth={3} />{[-8, 6].map((c, i) => <g key={c}><path d={`M${c} -42 V-90`} stroke="#B8282A" strokeWidth={3} /><path d={`M${c} -92 q${Math.sin(f / 14 + i) * 12} -40 ${Math.sin(f / 20 + i) * 6} -90`} stroke="#E8ECF0" strokeWidth={3} fill="none" opacity={0.3} /></g>)}</g>
    <g transform="translate(120 -10)">{vach(5).map((_, k) => <circle key={k} cx={-20 + (k % 3) * 20} cy={-14 - Math.floor(k / 3) * 22} r={13} fill={["#E8A020", "#5AA040", "#F2D23A", "#E04A6A", "#F4F0E0"][k]} stroke={L} strokeWidth={2} />)}</g>
    {bat && <BatPho x={10} y={-34} s={0.5} khoi={khoi} />}
    {bat && dua !== "none" && <Dua x={dua === "trong" ? 30 : 0} y={-16} g={dua === "trong" ? -8 : 172} dai={150} w={5} />}
  </g>;
};
