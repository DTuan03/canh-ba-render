import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, FONT, Nen, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { DanNguyet } from "./DatGiaChung";
import { DienThoai } from "./TranVuChung";
import { MayQuay } from "./TungLocChung";
import { BAC, DO, DO_D, L, LAM, len, NHU, NHU_D, NHU_S, TRANG, TRANG_D, useUid, vach, type P2 } from "./BangNgheNguoi";

/* Đồ vật dùng chung tập "Bằng nghệ nhân hầu đồng, năm mươi triệu một tấm". Gốc tọa độ ghi ở từng món.
 * TẤM BẰNG (phôi in ở xưởng Huấn): nền kem, viền đỏ rồi viền nhũ vàng, chữ "HỘI BẢO TỒN HẦU ĐỒNG BẠCH NGỌC" (hội dựng), "NGHỆ NHÂN HẦU ĐỒNG",
 *   dòng tên viết tay bút nhũ, DẤU ĐỎ TRÒN IN PHẲNG (offset: màu đều, viền sắc, không thấm), góc dưới trái HOA VĂN SÓNG giấu SỐ THỨ TỰ li ti.
 *   Không quốc huy, không tên tổ chức thật. · BAN CHẦU (điện mẹ, Thoải phủ): toàn đồ trắng: khăn ban trắng viền sóng lam, lọ hoa sứ trắng, đèn sứ trắng,
 *   bát hương sứ trắng men lam; khám rèm trắng (không vẽ tượng). · QUẠT TRẮNG của giá Chầu: quạt giấy, xòe tròn trọn vòng. */
export { Chieu, Chu, DaiToi, DanNguyet, DienThoai, FONT, MayQuay, Nen, Oi, Quang, R, r01, Troi, useHas };

/* ---------- dấu đỏ ---------- */
/** dấu tròn của hội: gốc = tâm, bán kính 58·s. tay = dấu đóng tay (mực loang, viền nhòe, chỗ đậm chỗ nhạt) · mặc định = in offset phẳng lì, sắc */
export const DauDo: React.FC<{ x: number; y: number; s?: number; tay?: boolean; o?: number }> = ({ x, y, s = 1, tay, o = 1 }) => {
  const id = useUid(), c = tay ? "#C2302A" : "#D0281E";
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <defs><path id={`${id}cung`} d="M-39.5 6 A40 40 0 1 1 39.5 6" /><path id={`${id}day`} d="M-42 8 A42 42 0 0 0 42 8" /></defs>
    {tay && <g>{vach(9).map((_, i) => <circle key={i} cx={Math.cos(i * 0.7) * 52} cy={Math.sin(i * 0.7) * 52} r={6 + r01(i, 2) * 8} fill={c} opacity={0.25} />)}<circle r={64} fill={c} opacity={0.12} /></g>}
    <circle r={56} fill="none" stroke={c} strokeWidth={tay ? 7 : 6} opacity={tay ? 0.75 : 1} /><circle r={46} fill="none" stroke={c} strokeWidth={2.4} opacity={tay ? 0.6 : 1} />
    <text fontFamily={FONT} fontWeight={800} fontSize={9} fill={c} opacity={tay ? 0.7 : 1}><textPath href={`#${id}cung`} startOffset="50%" textAnchor="middle">HỘI BẢO TỒN HẦU ĐỒNG</textPath></text>
    <text fontFamily={FONT} fontWeight={800} fontSize={12} fill={c} opacity={tay ? 0.7 : 1}><textPath href={`#${id}day`} startOffset="50%" textAnchor="middle">BẠCH NGỌC</textPath></text>
    <g fill="none" stroke={c} strokeWidth={2.6} opacity={tay ? 0.65 : 1} strokeLinejoin="round">{/* hoa sen ba cánh trên làn sóng (không dùng sao, không mô phỏng dấu cơ quan nào) */}<path d="M0 -20 Q9 -8 0 6 Q-9 -8 0 -20Z" /><path d="M-3 6 Q-18 0 -19 -12 Q-8 -10 -2 -2" /><path d="M3 6 Q18 0 19 -12 Q8 -10 2 -2" /><path d="M-18 13 q6 -5 12 0 t12 0 t12 0" /></g>
    {tay && <g fill="#F6EEDA">{vach(7).map((_, i) => <circle key={i} cx={-40 + r01(i, 5) * 80} cy={-40 + r01(i, 6) * 80} r={2 + r01(i, 7) * 4} opacity={0.7} />)}</g>}
  </g>;
};

/* ---------- tấm bằng ---------- */
/** sóng nước in chìm ở góc (ba hàng vảy sóng). gốc = góc trong; so = số thứ tự in giấu (li ti), sang = vệt sáng soi số */
export const GocSong: React.FC<{ so?: string; s?: number; sang?: number }> = ({ so, s = 1, sang = 0 }) => (
  <g transform={`scale(${s})`}>
    {vach(3).map((_, k) => vach(5 - k).map((__, i) => <path key={`${k}-${i}`} d={`M${i * 26 + k * 13} ${-k * 18} a13 13 0 0 1 26 0`} stroke={k === 1 ? NHU_D : DO} strokeWidth={2.4} fill="none" opacity={0.85} />))}
    {vach(3).map((_, k) => vach(5 - k).map((__, i) => <path key={`n${k}-${i}`} d={`M${i * 26 + k * 13 + 6} ${-k * 18} a7 7 0 0 1 14 0`} stroke={k === 1 ? DO : NHU_D} strokeWidth={1.4} fill="none" opacity={0.7} />))}
    {sang > 0 && <circle cx={58} cy={-6} r={18} fill="#FFF6C0" opacity={0.6 * sang} />}
    {so && <text x={58} y={-2} fontFamily={FONT} fontWeight={800} fontSize={7.5} fill={DO_D} textAnchor="middle" opacity={0.9}>{so}</text>}
  </g>
);
/** tấm bằng nằm ngang, gốc = tâm, 560×400 ở s = 1. ten: tên viết bút nhũ (rỗng = dòng chấm) · khung: khung kính viền nhũ · up: úp mặt (thấy lưng bìa)
 *  so: số giấu ở góc sóng · dauTay: dấu đóng tay thay dấu in (để so) */
export const TamBang: React.FC<{ x: number; y: number; s?: number; r?: number; ten?: string; viet?: number; khung?: boolean; up?: boolean; so?: string; sang?: number; sx?: number }> = ({ x, y, s = 1, r = 0, ten, viet = 1, khung, up, so = "", sang = 0, sx = 1 }) => {
  const id = useUid(), f = useCurrentFrame();
  const tenHien = ten ? ten.slice(0, Math.round(ten.length * viet)) : "";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`} strokeLinejoin="round">
      <defs><linearGradient id={`${id}n`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={NHU_D} /><stop offset="0.35" stopColor={NHU} /><stop offset="0.5" stopColor={NHU_S} /><stop offset="0.65" stopColor={NHU} /><stop offset="1" stopColor={NHU_D} /></linearGradient>
        <clipPath id={`${id}k`}><rect x={-284} y={-204} width={568} height={408} /></clipPath></defs>
      <rect x={khung ? -316 : -286} y={khung ? -232 : -206} width={khung ? 632 : 572} height={khung ? 464 : 412} fill="#000" opacity={0.22} transform="translate(10 12)" />
      {up ? <g>
        {khung && <rect x={-316} y={-232} width={632} height={464} rx={6} fill={`url(#${id}n)`} stroke={L} strokeWidth={7} />}
        <rect x={-286} y={-206} width={572} height={412} fill="#9A7A52" stroke={L} strokeWidth={6} />{vach(9).map((_, i) => <path key={i} d={`M-280 ${-190 + i * 46} H280`} stroke="#8A6A44" strokeWidth={3} />)}
        {khung && [[-250, -170], [250, -170], [-250, 170], [250, 170]].map(([a, b], i) => <path key={i} d={`M${a} ${b} l${a < 0 ? 26 : -26} 0`} stroke="#5A5A60" strokeWidth={8} strokeLinecap="round" />)}
        <rect x={-60} y={-120} width={120} height={36} fill="#E8E2D0" stroke={L} strokeWidth={3} />
      </g> : <g>
        {khung && <g><rect x={-316} y={-232} width={632} height={464} rx={6} fill={`url(#${id}n)`} stroke={L} strokeWidth={7} />{vach(14).map((_, i) => <circle key={i} cx={-300 + i * 46} cy={-218} r={4} fill={NHU_S} opacity={0.7} />)}{vach(14).map((_, i) => <circle key={`d${i}`} cx={-300 + i * 46} cy={218} r={4} fill={NHU_S} opacity={0.7} />)}</g>}
        <rect x={-284} y={-204} width={568} height={408} fill="#F6EEDA" stroke={L} strokeWidth={4} />
        <rect x={-266} y={-186} width={532} height={372} fill="none" stroke={DO} strokeWidth={12} /><rect x={-248} y={-168} width={496} height={336} fill="none" stroke={`url(#${id}n)`} strokeWidth={5} />
        {[[-248, -168, 1, 1], [248, -168, -1, 1], [248, 168, -1, -1]].map(([a, b, kx, ky], i) => <path key={i} d={`M${a} ${b} q${18 * kx} ${4 * ky} ${30 * kx} ${30 * ky} q${4 * kx} ${-18 * ky} ${30 * kx} ${-30 * ky}`} stroke={NHU_D} strokeWidth={3} fill="none" />)}
        <g transform="translate(-240 160)"><GocSong so={so} sang={sang} /></g>
        <Chu x={0} y={-128} s={19} c={DO} a="middle" b={800} w={380}>HỘI BẢO TỒN HẦU ĐỒNG BẠCH NGỌC</Chu>
        <path d="M-110 -112 H110" stroke={NHU_D} strokeWidth={2} />
        <Chu x={0} y={-76} s={22} c="#4A3A2A" a="middle" b={700}>CHỨNG NHẬN</Chu>
        <Chu x={0} y={-22} s={46} c={DO} a="middle" b={900} w={440}>NGHỆ NHÂN HẦU ĐỒNG</Chu>
        <Chu x={-190} y={40} s={20} c="#4A3A2A" b={600}>Trao cho:</Chu>
        {tenHien ? <text x={-90} y={44} fontFamily={FONT} fontStyle="italic" fontWeight={800} fontSize={34} fill={NHU_D} stroke={NHU_S} strokeWidth={0.6}>{tenHien}</text> : <path d="M-92 44 H200" stroke="#A89A7A" strokeWidth={2.4} strokeDasharray="3 7" />}
        {ten && viet < 1 && viet > 0 && <circle cx={-90 + tenHien.length * 17} cy={38} r={6} fill={NHU_S} opacity={0.6 + 0.4 * Math.sin(f)} />}
        <Chu x={-190} y={96} s={17} c="#6A5A4A" b={500}>Đã có công giữ gìn tín ngưỡng thờ Mẫu</Chu>
        <path d="M100 98 q16 -26 30 -4 q12 18 26 -10 q8 -14 22 4" stroke="#3A3040" strokeWidth={2.4} fill="none" />
        <DauDo x={150} y={112} s={0.9} />
        <Chu x={150} y={182} s={13} c="#6A5A4A" a="middle" b={600}>TRƯỞNG HỘI</Chu>
        {khung && <g clipPath={`url(#${id}k)`}><path d={`M${-400 + ((f * 6) % 1100)} -240 l120 0 l-260 480 l-120 0Z`} fill="#FFF" opacity={0.18} /><path d="M-284 -204 L-120 -204 L-284 60Z" fill="#FFF" opacity={0.12} /></g>}
      </g>}
    </g>
  );
};
/** chồng bằng: gốc = giữa đáy, n tờ; thấy mép viền nhũ, tờ trên cùng nằm ngửa nghiêng */
export const ChongBang: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 12 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={300} ry={22} fill="#000" opacity={0.25} />
    {vach(n).map((_, i) => <g key={i}><path d={`M-280 ${-i * 7} L-220 ${-40 - i * 7} H280 L220 ${-i * 7}Z`} fill={i % 3 === 0 ? "#EFE4CA" : "#F6EEDA"} stroke={L} strokeWidth={2} /><path d={`M-276 ${-i * 7 - 2} H218`} stroke={i % 2 ? NHU : DO} strokeWidth={2} /></g>)}
    <g transform={`translate(0 ${-n * 7 - 22}) scale(0.92 0.18)`}><TamBang x={0} y={0} s={1} /></g>
  </g>
);
/** hộp đựng bằng (bìa cứng xám, nắp rời): gốc = giữa đáy, rộng 420·s; mo = mở nắp, thấy mép bằng; rong = hộp rỗng */
export const HopBang: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean; rong?: boolean; n?: number }> = ({ x, y, s = 1, r = 0, mo, rong, n = 6 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-210 0 L-210 -150 L210 -150 L210 0Z" fill="#8A8478" stroke={L} strokeWidth={7} />
    {mo ? <g><path d="M-210 -150 L-160 -200 H260 L210 -150Z" fill="#3A342E" stroke={L} strokeWidth={6} />{!rong && vach(n).map((_, i) => <path key={i} d={`M${-196 + i * 4} ${-154 - i * 4} L${-150 + i * 4} ${-194 + i * 1} H${246 - i * 4} L${200 - i * 4} ${-154 - i * 4}Z`} fill="#F6EEDA" stroke={L} strokeWidth={2} />)}{!rong && <path d="M-170 -176 H230" stroke={NHU} strokeWidth={4} />}{rong && <path d="M-180 -160 L-140 -192 H240" stroke="#2A241E" strokeWidth={6} />}</g>
      : <g><path d="M-224 -150 L-174 -206 H274 L224 -150Z" fill="#9A9488" stroke={L} strokeWidth={7} /><path d="M-224 -150 H224 V-124 H-224Z" fill="#7A7468" stroke={L} strokeWidth={6} /></g>}
    <path d="M210 0 L260 -50 V-200 L210 -150Z" fill="#6E685E" stroke={L} strokeWidth={6} />
    <rect x={-120} y={-110} width={240} height={56} fill="#F2EEE2" stroke={L} strokeWidth={3} /><Chu x={0} y={-72} s={24} c={DO} a="middle" b={800}>BẰNG · 50 TẤM</Chu>
  </g>
);

/* ---------- quạt trắng ---------- */
/** quạt giấy trắng của giá Chầu. gốc = đinh quạt (tâm). xoe 0 = gập (que dài chỉ lên, dài 260·s), 1 = xòe tròn trọn vòng (bán kính 230·s). sang = ánh trắng */
export const QuatTrang: React.FC<{ x: number; y: number; s?: number; r?: number; xoe?: number; sang?: number; nam?: number }> = ({ x, y, s = 1, r = 0, xoe = 1, sang = 0, nam = 1 }) => {
  const g = Math.max(0.02, Math.min(1, xoe)) * 360, n = Math.max(3, Math.round(32 * xoe)), R0 = 230, R1 = 60;
  const pt = (a: number, rr: number): P2 => [Math.sin((a * Math.PI) / 180) * rr, -Math.cos((a * Math.PI) / 180) * rr];
  const a0 = -g / 2, a1 = g / 2;
  const cung = (rr: number, d: 0 | 1) => { const [p, q] = [pt(d ? a1 : a0, rr), pt(d ? a0 : a1, rr)]; return `${p.join(" ")} A${rr} ${rr} 0 ${g > 180 ? 1 : 0} ${d ? 0 : 1} ${q.join(" ")}`; };
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * nam})`} strokeLinejoin="round">
      {sang > 0 && <Quang x={0} y={0} r={420} k={sang} c="#EAF4FF" />}
      {xoe < 0.06 ? <g><path d="M-14 30 L-10 -250 Q0 -262 10 -250 L14 30 Q0 40 -14 30Z" fill={TRANG} stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M${-8 + i * 4} 20 L${-6 + i * 3} -240`} stroke={TRANG_D} strokeWidth={1.6} />)}<circle cy={18} r={7} fill={BAC} stroke={L} strokeWidth={3} /></g>
        : <g>
          {g >= 359 ? <g><circle r={R0} fill={TRANG} stroke={L} strokeWidth={6} /><circle r={R1} fill="#E6E8EC" stroke={L} strokeWidth={3} /></g>
            : <path d={`M${pt(a0, R1).join(" ")} L${cung(R0, 0)} L${cung(R1, 1)}Z`} fill={TRANG} stroke={L} strokeWidth={6} />}
          {vach(n).map((_, i) => { const a = a0 + (i / (g >= 359 ? n : n - 1)) * g, [p, q] = [pt(a, R1 * 0.4), pt(a, R0 - 4)]; return <path key={i} d={`M${p.join(" ")} L${q.join(" ")}`} stroke={i % 2 ? TRANG_D : "#E2E0D8"} strokeWidth={2.4} />; })}
          {/* sóng bạc lam in mờ trên mặt quạt */}{vach(Math.max(2, Math.round(10 * xoe))).map((_, i) => { const a = a0 + ((i + 0.5) / Math.max(2, Math.round(10 * xoe))) * g, [p, q] = [pt(a - 8, 170), pt(a + 8, 170)]; return <path key={`s${i}`} d={`M${p.join(" ")} Q${pt(a, 190).join(" ")} ${q.join(" ")}`} stroke={LAM} strokeWidth={3} fill="none" opacity={0.55} />; })}
          <circle r={R0 - 14} fill="none" stroke={BAC} strokeWidth={3} strokeDasharray={g >= 359 ? undefined : "1 0"} opacity={0.6} />
          <circle r={12} fill={BAC} stroke={L} strokeWidth={3} />
        </g>}
    </g>
  );
};

/* ---------- ban Chầu, điện của mẹ ---------- */
/** bát hương sứ trắng men lam, ba nén hương khói mảnh: gốc = giữa đáy */
export const BatHuongSu: React.FC<{ x: number; y: number; s?: number; khoi?: boolean }> = ({ x, y, s = 1, khoi = true }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-62 0 Q-70 -70 0 -74 Q70 -70 62 0Z" fill="#F2F4F6" stroke={L} strokeWidth={6} /><path d="M-64 -34 Q0 -22 64 -34" stroke={LAM} strokeWidth={8} fill="none" />{vach(4).map((_, i) => <path key={i} d={`M${-46 + i * 28} -34 q7 -9 14 0`} stroke="#F2F4F6" strokeWidth={2.4} fill="none" />)}
    <ellipse cy={-72} rx={60} ry={13} fill="#C8C2B4" stroke={L} strokeWidth={5} />
    {[-16, 0, 16].map((c, i) => <g key={c}><path d={`M${c} -72 V-150`} stroke="#B8282A" strokeWidth={4} /><circle cx={c} cy={-151} r={4} fill="#FF9A3A" />{khoi && <path d={`M${c} -156 q${Math.sin(f / 15 + i) * 14} -50 ${Math.sin(f / 20 + i) * 6} -110`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} />}</g>)}
  </g>;
};
/** lọ hoa sứ trắng cắm hoa huệ trắng: gốc = đáy */
export const LoHoa: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-30 0 Q-46 -60 -22 -100 L-18 -130 H18 L22 -100 Q46 -60 30 0Z" fill="#F4F6F8" stroke={L} strokeWidth={5} /><path d="M-36 -54 Q0 -44 36 -54" stroke={LAM} strokeWidth={5} fill="none" />
    {vach(5).map((_, i) => { const a = -40 + i * 20; return <g key={i}><path d={`M0 -128 Q${a * 0.6} -190 ${a * 1.6} -250`} stroke="#4A7A3A" strokeWidth={5} fill="none" /><g transform={`translate(${a * 1.6} -252) rotate(${a})`}>{[0, 72, 144, 216, 288].map((b) => <ellipse key={b} cx={0} cy={-12} rx={7} ry={15} fill="#FBFBF6" stroke={L} strokeWidth={2} transform={`rotate(${b})`} />)}<circle r={4} fill="#E8D870" /></g></g>; })}
  </g>
);
/** đèn sứ trắng (chân cao, chụp tròn, ngọn nến): gốc = đáy */
export const DenSu: React.FC<{ x: number; y: number; s?: number; tat?: boolean }> = ({ x, y, s = 1, tat }) => {
  const f = useCurrentFrame(), a = Math.sin(f / 3 + x) * 2;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{!tat && <Quang x={0} y={-150} r={170} k={0.7} c="#FFD898" />}
    <path d="M-30 0 H30 L16 -20 V-90 H-16 V-20Z" fill="#F2F4F6" stroke={L} strokeWidth={4} /><ellipse cy={-96} rx={34} ry={9} fill="#E2E6EA" stroke={L} strokeWidth={4} />
    <rect x={-10} y={-150} width={20} height={54} fill="#FBFBF6" stroke={L} strokeWidth={3} />{!tat && <path d={`M0 -150 Q${-8 + a} -170 0 ${-186} Q${8 + a} -170 0 -150Z`} fill="#FFC650" stroke="#E87A2A" strokeWidth={2} />}</g>;
};
type BanP = { x: number; y: number; s?: number; trong?: "lo" | "trong" | "quat" | "bang" | "up"; khoi?: boolean; lau?: number; quat?: number; sang?: number };
/** ban Chầu Đệ Tam ở điện Bến Ngang: gốc = giữa mép trước mặt ban (khăn ban rủ xuống dưới y 260·s), rộng ~760·s. Sau ban là khám rèm trắng.
 *  trong: "lo" lọ hoa đứng giữa trước bát hương · "trong" lọ dời sang trái, khoảng trống lau sáng · "quat" quạt trắng xòe tròn ở khoảng trống
 *  · "bang" tấm bằng khung kính dựng ở khoảng trống · lau: vệt khăn lau (0..1) · quat: độ xòe khi "quat" */
export const BanChau: React.FC<BanP> = ({ x, y, s = 1, trong = "lo", khoi = true, lau = 0, quat = 1, sang = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {/* khám: khung gỗ sơn trắng ngà viền bạc, rèm trắng rủ thêu sóng lam, cửa võng */}
      <rect x={-330} y={-720} width={660} height={560} fill="#EEEAE0" stroke={L} strokeWidth={8} />
      <path d="M-330 -720 Q0 -800 330 -720 L350 -740 Q0 -830 -350 -740Z" fill="#D8D4C8" stroke={L} strokeWidth={6} />
      <path d="M-300 -690 H300 V-180 H-300Z" fill="#DDE4EA" />
      {vach(12).map((_, i) => <path key={i} d={`M${-290 + i * 50} -690 Q${-280 + i * 50 + Math.sin(f / 40 + i) * 4} -430 ${-290 + i * 50} -190`} stroke="#C2CCD6" strokeWidth={10} fill="none" />)}
      <path d="M-300 -690 Q-150 -600 0 -640 Q150 -600 300 -690 V-660 Q150 -570 0 -610 Q-150 -570 -300 -660Z" fill="#F6F8FA" stroke={L} strokeWidth={4} />
      {vach(6).map((_, i) => <path key={i} d={`M${-270 + i * 100} -240 q25 -24 50 0 q25 24 50 0`} stroke={LAM} strokeWidth={5} fill="none" opacity={0.7} />)}
      <Quang x={0} y={-430} r={300} k={0.25 + sang} c="#EAF4FF" />
      {/* mặt ban, khăn ban trắng viền sóng lam, tua bạc */}
      <path d="M-380 -160 H380 L396 0 H-396Z" fill="#F4F2EA" stroke={L} strokeWidth={7} />
      <path d="M-396 0 H396 V230 Q0 262 -396 230Z" fill="#F6F6F2" stroke={L} strokeWidth={6} />
      {vach(9).map((_, i) => <path key={i} d={`M${-380 + i * 90} 170 q22 -26 44 0 q22 26 44 0`} stroke={LAM} strokeWidth={6} fill="none" />)}
      {vach(26).map((_, i) => <path key={`t${i}`} d={`M${-386 + i * 30} ${236 + Math.sin(i) * 4} v26`} stroke={BAC} strokeWidth={4} />)}
      {/* đồ trên ban */}
      <DenSu x={-300} y={-150} /><DenSu x={300} y={-150} />
      <BatHuongSu x={0} y={-150} khoi={khoi} />
      <g transform="translate(170 -150)"><ellipse cy={-6} rx={56} ry={12} fill="#F2F4F6" stroke={L} strokeWidth={4} />{vach(3).map((_, i) => <path key={i} d={`M${-30 + i * 30} -14 q0 -26 10 -40`} stroke="#4A8A3A" strokeWidth={10} strokeLinecap="round" />)}</g>
      <g transform="translate(-170 -150)"><path d="M-22 0 L-18 -40 H18 L22 0Z" fill="#F4F6F8" stroke={L} strokeWidth={4} /><ellipse cy={-40} rx={18} ry={5} fill="#BFD8E4" stroke={L} strokeWidth={3} /></g>
      {/* khoảng trống trước bát hương: chỗ lau sáng hơn */}
      {trong !== "lo" && <ellipse cx={0} cy={-60} rx={150} ry={34} fill="#FFFFFF" opacity={0.55} />}
      {lau > 0 && <path d={`M-140 -60 Q${-140 + 280 * lau} ${-80} ${-140 + 280 * lau} -40`} stroke="#FFF" strokeWidth={14} fill="none" opacity={0.6} />}
      {trong === "lo" && <LoHoa x={0} y={-24} s={1} />}
      {trong !== "lo" && <LoHoa x={-250} y={-120} s={0.86} />}
      {trong === "quat" && <g transform="translate(0 -70)"><QuatTrang x={0} y={0} s={0.5} xoe={quat} nam={0.45} sang={0.3} /></g>}
      {(trong === "bang" || trong === "up") && <g><path d="M-60 -32 L-90 0 M60 -32 L90 0" stroke="#5A4A3A" strokeWidth={8} /><TamBang x={0} y={-150} s={0.38} khung up={trong === "up"} /></g>}
    </g>
  );
};
/** hòm gỗ đựng áo hầu, khóa đồng: gốc = giữa đáy, rộng 380·s */
export const HomAo: React.FC<{ x: number; y: number; s?: number; sang?: number }> = ({ x, y, s = 1, sang = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={210} ry={18} fill="#000" opacity={0.25} />
    <rect x={-190} y={-200} width={380} height={200} fill="#6A3E22" stroke={L} strokeWidth={7} /><path d="M-196 -200 Q0 -250 196 -200 V-170 H-196Z" fill="#7A4A2A" stroke={L} strokeWidth={6} />
    {[-150, 150].map((c) => <rect key={c} x={c - 10} y={-214} width={20} height={214} fill="#B8862E" stroke={L} strokeWidth={4} />)}
    <path d="M-190 -170 H190" stroke="#4A2A14" strokeWidth={6} /><path d="M-170 -100 q40 -30 80 0 t80 0 t80 0 t80 0" stroke="#4A2A14" strokeWidth={4} fill="none" />
    {sang > 0 && <Quang x={0} y={-150} r={140} k={sang} c="#FFE08A" />}
    <rect x={-28} y={-178} width={56} height={46} rx={6} fill="#C8962E" stroke={L} strokeWidth={5} /><path d="M-16 -178 V-200 Q0 -216 16 -200 V-178" stroke="#C8962E" strokeWidth={8} fill="none" /><path d="M-16 -178 V-200 Q0 -216 16 -200 V-178" stroke={L} strokeWidth={2.4} fill="none" /><circle cy={-160} r={6} fill={L} /><path d="M0 -158 v12" stroke={L} strokeWidth={4} />
  </g>
);
/** chiếu trắng viền lam trải điện mẹ */
export const ChieuTrang: React.FC<{ q: [P2, P2, P2, P2] }> = ({ q }) => <Chieu q={q} n={14} v={LAM} c="#E8E2CC" />;
/** khăn phủ diện đỏ rời (lúc khai khăn vắt trên vai/đặt cạnh): gốc = tâm */
export const KhanDo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-90 -20 Q-40 -40 0 -24 Q50 -40 90 -16 L80 30 Q0 46 -80 30Z" fill="#B03028" stroke={L} strokeWidth={5} /><path d="M-80 30 Q0 46 80 30" stroke="#E9B949" strokeWidth={5} fill="none" />{vach(8).map((_, i) => <path key={i} d={`M${-70 + i * 20} ${34 + (i % 2) * 3} v14`} stroke="#E9B949" strokeWidth={3} />)}</g>
);

/* ---------- đồ của hội ---------- */
/** phông bạt đỏ chữ vàng của hội: gốc = góc trên trái, rộng w, cao h; cuon: đang cuộn (0..1 phần đã thả) */
export const PhongBat: React.FC<{ x: number; y: number; w: number; h: number; r?: number; cuon?: number; nep?: boolean }> = ({ x, y, w, h, r = 0, cuon = 1, nep = true }) => {
  const f = useCurrentFrame(), hh = h * cuon, k = w / 900;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
      <rect width={w} height={hh} fill={DO} stroke={L} strokeWidth={6} />
      {nep && vach(6).map((_, i) => <path key={i} d={`M${(i + 0.5) * (w / 6)} 0 Q${(i + 0.5) * (w / 6) + Math.sin(f / 30 + i) * 6} ${hh / 2} ${(i + 0.5) * (w / 6)} ${hh}`} stroke={DO_D} strokeWidth={6} fill="none" opacity={0.5} />)}
      <rect x={14} y={14} width={w - 28} height={Math.max(0, hh - 28)} fill="none" stroke={NHU} strokeWidth={5} />
      <g opacity={cuon > 0.5 ? 1 : 0}>
        <Chu x={w / 2} y={h * 0.3} s={58 * k} c={NHU} a="middle" b={900} w={w * 0.8}>LỄ TRAO BẰNG NGHỆ NHÂN</Chu>
        <Chu x={w / 2} y={h * 0.52} s={40 * k} c="#FFF2C0" a="middle" b={800} w={w * 0.82}>HỘI BẢO TỒN HẦU ĐỒNG BẠCH NGỌC</Chu>
        <Chu x={w / 2} y={h * 0.7} s={30 * k} c={NHU} a="middle" b={700}>Rằm tháng Chạp</Chu>
        <g transform={`translate(${w * 0.12} ${h * 0.5})`}><circle r={60 * k} fill="none" stroke={NHU} strokeWidth={6 * k} /><path d={`M0 ${-34 * k} L${10 * k} ${-10 * k} L${34 * k} ${-10 * k} L${14 * k} ${6 * k} L${22 * k} ${30 * k} L0 ${16 * k} L${-22 * k} ${30 * k} L${-14 * k} ${6 * k} L${-34 * k} ${-10 * k} L${-10 * k} ${-10 * k}Z`} fill={NHU} /></g>
        <g transform={`translate(${w * 0.88} ${h * 0.5})`}><circle r={60 * k} fill="none" stroke={NHU} strokeWidth={6 * k} /><path d={`M0 ${-34 * k} L${10 * k} ${-10 * k} L${34 * k} ${-10 * k} L${14 * k} ${6 * k} L${22 * k} ${30 * k} L0 ${16 * k} L${-22 * k} ${30 * k} L${-14 * k} ${6 * k} L${-34 * k} ${-10 * k} L${-10 * k} ${-10 * k}Z`} fill={NHU} /></g>
      </g>
      {cuon < 1 && <rect x={-10} y={hh - 24} width={w + 20} height={48} rx={24} fill={DO_D} stroke={L} strokeWidth={5} />}
    </g>
  );
};
/** loa thùng đen của hội (phát bản văn thu sẵn): gốc = giữa đáy; keu = vòng sóng */
export const LoaThung: React.FC<{ x: number; y: number; s?: number; keu?: boolean }> = ({ x, y, s = 1, keu }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-90} y={-300} width={180} height={300} rx={14} fill="#1E2026" stroke={L} strokeWidth={6} /><circle cy={-200} r={56} fill="#2E3038" stroke="#4A4E58" strokeWidth={6} /><circle cy={-200} r={20} fill="#16181C" /><circle cy={-80} r={34} fill="#2E3038" stroke="#4A4E58" strokeWidth={5} /><circle cx={60} cy={-280} r={6} fill={f % 30 < 15 ? "#3AE07A" : "#1A6A3A"} />
    {keu && vach(3).map((_, i) => { const u = ((f + i * 12) % 36) / 36; return <path key={i} d={`M${100 + u * 90} ${-260 + u * -20} Q${140 + u * 120} -200 ${100 + u * 90} ${-140 + u * 20}`} stroke="#E8D8A0" strokeWidth={8 - u * 4} fill="none" opacity={1 - u} strokeLinecap="round" />; })}</g>;
};
/** micro cầm tay: gốc = tay cầm */
export const Micro: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-9} y={-10} width={18} height={90} rx={8} fill="#1E1E24" stroke={L} strokeWidth={3} /><circle cy={-26} r={22} fill="#8A8E96" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <path key={i} d={`M-18 ${-38 + i * 8} H18`} stroke="#5A5E66" strokeWidth={2} />)}</g>;
/** bút nhũ vàng: gốc = ngòi */
export const ButNhu: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 30 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 L-6 -22 H6Z" fill={NHU} stroke={L} strokeWidth={2} /><rect x={-9} y={-150} width={18} height={128} rx={5} fill="#1E1E24" stroke={L} strokeWidth={3} /><rect x={-9} y={-150} width={18} height={30} fill={NHU} stroke={L} strokeWidth={2} /></g>;

/* ---------- xưởng in ---------- */
/** máy in offset hai trục (thân xanh rêu, trục đồng quay, bàn nạp giấy, khay ra giấy). gốc = giữa đáy, rộng ~760·s. chay: trục quay, tờ chạy */
export const MayIn: React.FC<{ x: number; y: number; s?: number; chay?: boolean; ra?: number; toi?: boolean }> = ({ x, y, s = 1, chay = true, ra = 8, toi }) => {
  const f = useCurrentFrame(), q = chay ? f * 14 : 0, t = chay ? (f % 18) / 18 : 0, rung = chay ? Math.sin(f * 2.2) * 1.2 : 0;
  const XR = toi ? "#2E443E" : "#4A6E62", XR_D = toi ? "#1E2E2A" : "#2E4A42";
  return (
    <g transform={`translate(${x} ${y + rung}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={8} rx={420} ry={28} fill="#000" opacity={0.3} />
      <path d="M-360 0 V-300 Q-360 -340 -320 -340 H300 Q340 -340 340 -300 V0Z" fill={XR} stroke={L} strokeWidth={8} />
      <path d="M-300 -340 L-260 -470 H240 L280 -340Z" fill={XR_D} stroke={L} strokeWidth={7} />
      {/* trục in */}{[[-150, -250, 70], [20, -250, 70], [170, -260, 50]].map(([a, b, r], i) => <g key={i} transform={`translate(${a} ${b})`}><circle r={r} fill="#B88A4A" stroke={L} strokeWidth={6} /><g transform={`rotate(${q * (i % 2 ? -1 : 1)})`}>{vach(6).map((_, k) => <path key={k} d={`M0 0 L${r - 8} 0`} stroke="#7A5A2A" strokeWidth={4} transform={`rotate(${k * 60})`} />)}</g><circle r={12} fill={L} /></g>)}
      {/* khay mực đỏ */}<path d="M-120 -340 L-100 -400 H120 L140 -340Z" fill={DO} stroke={L} strokeWidth={5} /><path d="M-90 -370 H110" stroke="#E85A4A" strokeWidth={6} />
      {/* bàn nạp giấy trái */}<path d="M-360 -230 L-520 -270 V-250 L-360 -200Z" fill="#8A9A94" stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <path key={i} d={`M-370 ${-236 - i * 6} L-510 ${-276 - i * 6}`} stroke="#F6EEDA" strokeWidth={5} />)}
      {/* tờ đang chạy ra khay phải */}{chay && <g transform={`translate(${340 + t * 120} ${-200 + t * 40}) scale(0.24 0.08)`}><TamBang x={0} y={0} /></g>}
      <path d="M340 -150 L560 -120 V-90 L340 -110Z" fill="#8A9A94" stroke={L} strokeWidth={6} />
      <g transform="translate(450 -120) scale(0.4)"><ChongBang x={0} y={0} n={ra} /></g>
      {/* bảng điều khiển, đèn */}<rect x={-330} y={-130} width={170} height={90} rx={8} fill="#26302E" stroke={L} strokeWidth={5} />{[0, 1, 2].map((i) => <circle key={i} cx={-300 + i * 50} cy={-100} r={10} fill={["#E84A3A", "#F2C23C", "#3AE07A"][i]} opacity={chay || i === 0 ? 1 : 0.4} />)}<Chu x={-245} y={-56} s={18} c="#9AE0B0" a="middle" b={700}>{chay ? String(1 + (Math.floor(f / 18) % 300)).padStart(3, "0") : "000"}</Chu>
      <path d="M-360 -40 H340" stroke={XR_D} strokeWidth={8} />
    </g>
  );
};
/** bóng đèn sợi đốt treo dây, chụp nhôm: gốc = điểm treo trên trần */
export const DenTreo: React.FC<{ x: number; y: number; dai?: number; k?: number; s?: number }> = ({ x, y, dai = 200, k = 0.6, s = 1 }) => {
  const f = useCurrentFrame(), l = Math.sin(f / 40 + x) * 3;
  return <g transform={`translate(${x} ${y}) rotate(${l}) scale(${s})`}><path d={`M0 0 V${dai}`} stroke={L} strokeWidth={4} /><Quang x={0} y={dai + 60} r={520} k={k} c="#FFC870" /><path d={`M-60 ${dai + 40} Q0 ${dai - 10} 60 ${dai + 40}Z`} fill="#8A949A" stroke={L} strokeWidth={4} /><circle cy={dai + 54} r={18} fill="#FFF2C0" stroke={L} strokeWidth={3} /></g>;
};
/** chồng thiệp cưới đỏ, lịch Tết in dở: gốc = giữa đáy; kieu "thiep" | "lich" */
export const ChongGiay: React.FC<{ x: number; y: number; s?: number; kieu?: "thiep" | "lich" | "trang"; n?: number }> = ({ x, y, s = 1, kieu = "thiep", n = 10 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{vach(n).map((_, i) => <rect key={i} x={-110 + (i % 2) * 4} y={-(i + 1) * 16} width={220} height={16} fill={kieu === "thiep" ? (i % 2 ? "#C83A3A" : "#D84A44") : kieu === "lich" ? (i % 2 ? "#F2E6C8" : "#E8D6A8") : "#F4F2EA"} stroke={L} strokeWidth={2.4} />)}
    {kieu === "thiep" && <g transform={`translate(0 ${-n * 16 - 2})`}><path d="M-80 0 L-60 -24 H80 L60 0Z" fill="#E8C24A" stroke={L} strokeWidth={2} /><Chu x={10} y={-6} s={14} c={DO_D} a="middle" b={800}>VU QUY</Chu></g>}
    {kieu === "lich" && <g transform={`translate(0 ${-n * 16 - 2})`}><path d="M-80 0 L-60 -24 H80 L60 0Z" fill="#F6EEDA" stroke={L} strokeWidth={2} /><Chu x={10} y={-6} s={14} c={DO} a="middle" b={800}>XUÂN</Chu></g>}</g>
);
/** kính lúp cầm tay: gốc = tâm kính, bán kính 110·s; tay cầm chéo xuống phải */
export const KinhLup: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => {
  const id = useUid();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><defs><clipPath id={`${id}c`}><circle r={104} /></clipPath></defs>
    <path d="M70 70 L190 190" stroke={L} strokeWidth={40} strokeLinecap="round" /><path d="M70 70 L190 190" stroke="#3A2A20" strokeWidth={30} strokeLinecap="round" />
    <circle r={112} fill="#F6EEDA" stroke={L} strokeWidth={8} /><g clipPath={`url(#${id}c)`}>{children}</g><circle r={104} fill="none" stroke="#B8B8C0" strokeWidth={10} /><path d="M-70 -50 Q-40 -86 0 -90" stroke="#FFF" strokeWidth={8} fill="none" opacity={0.6} /></g>;
};

/* ---------- sông, đò ---------- */
/** cọc tre buộc đò cắm mép nước, đầu dây thừng bị cắt cụt: gốc = chân cọc ở mặt nước, cao 520·s */
export const CocDo: React.FC<{ x: number; y: number; s?: number; day?: boolean }> = ({ x, y, s = 1, day = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={6} rx={60} ry={12} fill="none" stroke="#DDE8EE" strokeWidth={3} opacity={0.6} />
    <path d="M-18 40 L-14 -520 Q0 -534 14 -520 L18 40Z" fill="#A88A52" stroke={L} strokeWidth={6} />{[-420, -300, -180, -60].map((yy) => <path key={yy} d={`M-16 ${yy} H16`} stroke="#6A5430" strokeWidth={6} />)}
    {day && <g><path d="M-18 -260 Q0 -248 18 -260 Q0 -238 -18 -260Z" fill="#8A6A3A" stroke={L} strokeWidth={4} /><path d="M18 -254 Q50 -240 64 -210" stroke={L} strokeWidth={14} fill="none" /><path d="M18 -254 Q50 -240 64 -210" stroke="#B89A62" strokeWidth={8} fill="none" />{/* đầu dây cắt cụt, tưa sợi */}<path d="M64 -210 l8 10 M64 -210 l-4 12 M64 -210 l10 2" stroke="#B89A62" strokeWidth={3} /></g>}
  </g>
);
/** con đò gỗ cũ mũi cong, sơn nâu bạc màu, mắt đò: gốc = giữa đáy (mặt nước), dài 640·s; flip: mũi sang trái */
export const DoGo: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <path d="M-320 -60 Q-300 10 0 14 Q300 10 330 -90 L280 -70 Q0 -40 -280 -60Z" fill="#6A4A2E" stroke={L} strokeWidth={7} /><path d="M-300 -50 Q0 -24 300 -70" stroke="#8A6A44" strokeWidth={8} fill="none" /><path d="M-300 -20 Q0 6 300 -40" stroke="#5A3A20" strokeWidth={5} fill="none" />
    <g transform="translate(260 -56)"><ellipse rx={14} ry={10} fill="#F2EEE0" stroke={L} strokeWidth={3} /><circle r={5} fill="#C8282A" /></g>
    <path d="M-60 -50 Q0 -150 60 -50" fill="#4A3A2A" stroke={L} strokeWidth={6} /><path d="M-40 -60 Q0 -120 40 -60" stroke="#6A5A3E" strokeWidth={4} fill="none" />
  </g>
);
/** thuyền chở cát (sà lan sắt, đống cát vàng, cabin trắng): gốc = giữa đáy, dài 900·s; flip: mũi sang trái */
export const ThuyenCat: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <path d="M-450 -80 L-420 10 H420 L460 -100 L400 -90 H-450Z" fill="#3A3E44" stroke={L} strokeWidth={8} /><path d="M-440 -60 H440" stroke="#C83A2A" strokeWidth={10} />
    <path d="M-380 -90 Q-160 -260 120 -90Z" fill="#D8B26A" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <circle key={i} cx={-300 + i * 50} cy={-120 - Math.sin(i) * 30} r={4} fill="#B8924A" />)}
    <rect x={180} y={-260} width={200} height={170} fill="#E8E8E4" stroke={L} strokeWidth={6} /><rect x={210} y={-230} width={60} height={50} fill="#4A6A8A" stroke={L} strokeWidth={4} /><rect x={290} y={-230} width={60} height={50} fill="#4A6A8A" stroke={L} strokeWidth={4} />
    <rect x={330} y={-330} width={26} height={74} fill="#2A2A30" stroke={L} strokeWidth={4} />{vach(3).map((_, i) => { const u = ((f / 50 + i / 3) % 1); return <circle key={i} cx={343 - u * 80} cy={-340 - u * 120} r={14 + u * 26} fill="#8A8A90" opacity={0.5 * (1 - u)} />; })}
  </g>;
};
/** mặt sông (Ninh Cơ): dải nước từ y0 xuống, sóng lăn tăn; g: giờ */
export const MatSong: React.FC<{ y0: number; g?: "chieu" | "dem" | "som" | "ngay" | "toi" }> = ({ y0, g = "chieu" }) => {
  const f = useCurrentFrame(), C: Record<string, string[]> = { chieu: ["#D89A6A", "#8A6A62", "#4A4A5E"], dem: ["#1E2A44", "#141E34", "#0C1424"], som: ["#B8C4CC", "#8AA0B0", "#5E7A8E"], ngay: ["#8AB8D0", "#6A98B4", "#4A7894"], toi: ["#8A5A6A", "#4A3E5A", "#2A2A44"] };
  const id = useUid(), c = C[g];
  return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={`${(i / (c.length - 1)) * 100}%`} stopColor={k} />)}</linearGradient></defs><rect x={-300} y={y0} width={1680} height={2400 - y0} fill={`url(#${id})`} />
    {vach(16).map((_, i) => <path key={i} d={`M${-200 + ((r01(i, 2) * 1400 + f * (0.6 + r01(i, 3))) % 1500)} ${y0 + 30 + r01(i, 4) * 700} h${60 + r01(i, 5) * 120}`} stroke={g === "dem" ? "#5A7AA8" : "#F6E2C0"} strokeWidth={4} opacity={0.35} strokeLinecap="round" />)}</g>;
};
/** dải đê xa, bãi ngô, rặng tre bên kia sông: gốc theo y */
export const BoXa: React.FC<{ y: number; toi?: boolean }> = ({ y, toi }) => (
  <g><path d={`M-300 ${y} Q100 ${y - 40} 540 ${y - 20} T1380 ${y - 10} V${y + 60} H-300Z`} fill={toi ? "#2A2E3A" : "#6A7A5A"} />{vach(18).map((_, i) => <path key={i} d={`M${-200 + i * 80} ${y - 10} q20 -${60 + r01(i, 2) * 50} 40 0`} fill={toi ? "#1E222C" : "#4E6A42"} />)}</g>
);

/* ---------- xe bán tải ---------- */
/** xe bán tải trắng (nhìn nghiêng, đầu sang PHẢI): gốc = giữa đáy bánh, dài 820·s. bat: phông bạt cuộn trong thùng. chay: bánh quay */
export const XeBanTai: React.FC<{ x: number; y: number; s?: number; bat?: boolean; chay?: boolean; flip?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, bat = true, chay, flip, children }) => {
  const f = useCurrentFrame(), q = chay ? f * 12 : 0, rung = chay ? Math.sin(f * 1.7) * 2 : 0;
  return <g transform={`translate(${x} ${y + rung}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={430} ry={22} fill="#000" opacity={0.3} />
    <path d="M-410 -70 V-200 H40 L60 -330 H260 L330 -210 Q410 -200 410 -150 V-70Z" fill="#E8EAEC" stroke={L} strokeWidth={8} />
    <path d="M80 -310 H240 L290 -220 H70Z" fill="#6A8AA4" stroke={L} strokeWidth={5} /><path d="M160 -310 V-220" stroke={L} strokeWidth={5} />
    <path d="M-410 -200 H40" stroke="#B8BCC0" strokeWidth={10} /><path d="M-410 -140 H410" stroke="#C8302A" strokeWidth={6} />
    {bat && <g>{[[-330, -230], [-210, -236], [-90, -228]].map(([a, b], i) => <g key={i}><rect x={a - 40} y={b - 40} width={110} height={80} rx={36} fill={DO} stroke={L} strokeWidth={5} /><ellipse cx={a + 70} cy={b} rx={14} ry={36} fill={DO_D} stroke={L} strokeWidth={4} /></g>)}</g>}
    {children}
    {[-260, 250].map((c) => <g key={c} transform={`translate(${c} -60)`}><circle r={64} fill="#1E1E22" stroke={L} strokeWidth={6} /><circle r={34} fill="#8A8E94" /><g transform={`rotate(${q})`}>{vach(5).map((_, k) => <path key={k} d="M0 0 L30 0" stroke="#5A5E66" strokeWidth={6} transform={`rotate(${k * 72})`} />)}</g></g>)}
    <rect x={380} y={-150} width={30} height={22} rx={4} fill="#FFE8A0" stroke={L} strokeWidth={3} />
  </g>;
};

/* ---------- màn hình điện thoại tự vẽ (không logo) ---------- */
const XANH = "#7A1E1A";
const DauTrang: React.FC<{ tieuDe: string; nen?: string }> = ({ tieuDe, nen = XANH }) => <g><rect width={300} height={72} fill={nen} /><path d="M18 44 l12 -12 m-12 12 l12 12" stroke="#FFF" strokeWidth={4} strokeLinecap="round" fill="none" /><Chu x={156} y={50} s={20} c="#FFF" a="middle" b={800} w={220}>{tieuDe}</Chu><Chu x={20} y={20} s={12} c="#F2D8C8" b={600}>20:14</Chu></g>;
/** người áo dài cầm bằng, nhỏ, cười (ảnh trên trang hội) */
const NguoiAnh: React.FC<{ x: number; y: number; c: string; s?: number }> = ({ x, y, c, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-18 60 L-14 0 Q0 -8 14 0 L18 60Z" fill={c} /><circle cy={-14} r={13} fill="#E8B898" /><path d="M-13 -18 Q0 -34 13 -18" fill="#2A2228" /><path d="M-5 -10 Q0 -6 5 -10" stroke="#5A2A2A" strokeWidth={1.6} fill="none" /><rect x={-22} y={14} width={44} height={30} fill="#F6EEDA" stroke={NHU} strokeWidth={3} /><circle cx={12} cy={34} r={4} fill={DO} /></g>;
/** trang của hội: ảnh người cầm bằng cười, nút "Điện có nghệ nhân" */
export const ManHoi: React.FC = () => (
  <g><rect width={300} height={580} fill="#FBF4E8" /><DauTrang tieuDe="Hội BT Hầu đồng Bạch Ngọc" />
    <rect x={12} y={84} width={276} height={160} rx={8} fill="#E8C878" /><rect x={12} y={84} width={276} height={40} fill={DO} /><Chu x={150} y={112} s={17} c="#FFF2C0" a="middle" b={800}>LỄ TRAO BẰNG NGHỆ NHÂN</Chu>
    {[["#C8302A", 50], ["#2E7A5A", 105], ["#F2F2EE", 160], ["#2A5A9A", 215], ["#C8302A", 260]].map(([c, x], i) => <NguoiAnh key={i} x={x as number} y={182} c={c as string} s={0.9} />)}
    <Chu x={16} y={274} s={15} c="#2A2A30" b={700}>32 điện đã được công nhận nghệ nhân</Chu><Chu x={16} y={296} s={13} c="#8A7A6A" b={500}>❤ 2,4k  · 318 bình luận</Chu>
    {vach(2).map((_, i) => <g key={i}><rect x={12 + i * 142} y={312} width={134} height={110} rx={8} fill="#E2D2B8" /><NguoiAnh x={50 + i * 142} y={366} c={i ? "#2E7A5A" : "#C8302A"} s={0.8} /><NguoiAnh x={100 + i * 142} y={366} c="#F2F2EE" s={0.8} /></g>)}
    <rect x={12} y={440} width={276} height={60} rx={30} fill={DO} /><circle cx={50} cy={470} r={16} fill="#FFF" /><path d="M50 460 a8 8 0 1 1 0.1 0 M50 470 L50 482" stroke={DO} strokeWidth={4} /><Chu x={160} y={479} s={20} c="#FFF" a="middle" b={800}>Điện có nghệ nhân</Chu>
    <rect y={520} width={300} height={60} fill="#FFF" />{vach(4).map((_, i) => <circle key={i} cx={40 + i * 74} cy={550} r={12} fill="#C8BCAA" />)}
  </g>
);
/** bản đồ "Điện có nghệ nhân": chấm đỏ là điện có bằng, chấm xám là điện không bằng; con sông chạy ngang */
export const ManBanDo: React.FC<{ chop?: boolean }> = ({ chop = true }) => {
  const f = useCurrentFrame(), D_ = [[60, 160], [120, 220], [210, 150], [240, 280], [90, 330], [170, 360], [250, 420], [60, 440], [140, 470]], X = [[200, 230], [110, 280]];
  return <g><rect width={300} height={580} fill="#E8EEE2" /><DauTrang tieuDe="Điện có nghệ nhân" />
    {vach(8).map((_, i) => <path key={i} d={`M0 ${100 + i * 60} Q150 ${90 + i * 60 + (i % 2) * 20} 300 ${110 + i * 60}`} stroke="#F6F8F2" strokeWidth={6} fill="none" />)}
    <path d="M-10 300 Q80 250 150 300 T310 290" stroke="#9AC4E0" strokeWidth={26} fill="none" /><Chu x={30} y={320} s={12} c="#4A7A9A" b={700}>S. Ninh Cơ</Chu>
    {X.map(([a, b], i) => <g key={`x${i}`}><circle cx={a} cy={b} r={9} fill="#A8A8A8" stroke="#FFF" strokeWidth={3} /></g>)}
    {D_.map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><circle r={chop && (f / 8 + i) % 6 < 3 ? 16 : 12} fill={DO} opacity={0.3} /><path d="M0 0 Q-12 -14 -12 -22 A12 12 0 1 1 12 -22 Q12 -14 0 0Z" fill={DO} stroke="#FFF" strokeWidth={2} /><circle cy={-22} r={4} fill="#FFF" /></g>)}
    <rect x={12} y={500} width={276} height={64} rx={10} fill="#FFF" stroke="#D8D0C0" strokeWidth={2} /><circle cx={40} cy={524} r={8} fill={DO} /><Chu x={56} y={530} s={14} c="#2A2A30" b={700}>Điện có bằng nghệ nhân</Chu><circle cx={40} cy={550} r={8} fill="#A8A8A8" /><Chu x={56} y={556} s={14} c="#6A6A70" b={600}>Chưa công nhận</Chu>
  </g>;
};
/** tin nhắn đặt hàng của ông Đắc (Huấn còn giữ) */
export const ManTin: React.FC<{ hien?: number }> = ({ hien = 1 }) => (
  <g><rect width={300} height={580} fill="#EEF2F4" /><DauTrang tieuDe="Ô. Đắc (Hội BT)" nen="#2A4A6A" />
    <Chu x={150} y={100} s={12} c="#8A9AA4" a="middle" b={600}>12/11 · 21:06</Chu>
    <g opacity={hien}><rect x={12} y={112} width={232} height={116} rx={16} fill="#FFF" stroke="#C8D4DA" strokeWidth={2} /><Chu x={26} y={146} s={20} c="#1A2A34" b={800}>300 phôi bằng,</Chu><Chu x={26} y={176} s={20} c="#1A2A34" b={800}>300k/tấm,</Chu><Chu x={26} y={206} s={20} c={DO} b={800}>in kèm dấu</Chu></g>
    <rect x={12} y={242} width={200} height={70} rx={16} fill="#FFF" stroke="#C8D4DA" strokeWidth={2} /><Chu x={26} y={272} s={16} c="#1A2A34" b={600}>Mẫu dấu tôi gửi</Chu><Chu x={26} y={296} s={16} c="#1A2A34" b={600}>kèm. Làm gấp nhé</Chu>
    <rect x={120} y={326} width={168} height={50} rx={16} fill="#BFE0FF" /><Chu x={134} y={358} s={17} c="#1A2A34" b={600}>Vâng, anh ạ.</Chu>
    <rect x={12} y={390} width={120} height={120} rx={12} fill="#F6EEDA" stroke="#C8D4DA" strokeWidth={2} /><g transform="translate(72 450) scale(0.7)"><DauDo x={0} y={0} /></g>
    <rect y={520} width={300} height={60} fill="#FFF" /><rect x={12} y={532} width={230} height={36} rx={18} fill="#EEF2F4" />
  </g>
);
/** màn khóa máy ông Đắc: "128 cuộc gọi nhỡ" */
export const ManGoiNho: React.FC<{ n?: number }> = ({ n = 128 }) => (
  <g><rect width={300} height={580} fill="#1E2430" /><Chu x={150} y={130} s={64} c="#FFF" a="middle" b={300}>06:12</Chu><Chu x={150} y={162} s={16} c="#C8D0DC" a="middle" b={500}>Thứ Hai, rằm tháng Chạp</Chu>
    <rect x={14} y={200} width={272} height={96} rx={16} fill="#FFF" opacity={0.92} /><circle cx={48} cy={232} r={16} fill="#E8302A" /><path d="M41 226 q7 14 14 12" stroke="#FFF" strokeWidth={4} fill="none" /><Chu x={74} y={238} s={18} c="#1A1A22" b={800}>{`${n} cuộc gọi nhỡ`}</Chu><Chu x={30} y={276} s={14} c="#5A5A66" b={500}>Số lạ, chị Hảo, bà Thoa…</Chu>
    {vach(3).map((_, i) => <g key={i}><rect x={14} y={308 + i * 72} width={272} height={62} rx={14} fill="#FFF" opacity={0.85} /><Chu x={30} y={346 + i * 72} s={15} c="#1A1A22" b={700}>{["Trả tiền cho tôi!", "Bằng giả à ông Đắc?", "Tôi báo công an đấy"][i]}</Chu></g>)}
  </g>
);
