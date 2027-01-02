import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, DenDau, FONT, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { DEN, DEN_D, DEN_S, DONG, DONG_D, DONG_S, L, Roi, useUid, vach, type P2 } from "./TranVuNguoi";

/* Đồ vật dùng chung tập "Thầy mở giá Trấn Vũ, bán kiếm trấn tà ba mươi triệu một thanh". Gốc tọa độ ghi ở từng món.
 * KIẾM BÁN: đồng mạ bóng vàng chóe, RẮN QUẤN CHUÔI ngóc đầu trên núm, ĐẾ RÙA GỖ chạm (trên mạng 420.000đ).
 * TƯỢNG ĐỨC THÁNH TRẤN VŨ (theo tượng đền Quán Thánh, vi.wikipedia "Đền Quán Thánh"): ngồi, đồng đen, tóc xõa không mũ, râu dài, áo đạo sĩ,
 *   chân trần; tay trái bắt ấn, tay phải đặt trên đốc kiếm; mũi kiếm chống lưng rùa, rắn quấn quanh LƯỠI kiếm. Trang nghiêm, không vẽ mặt hài.
 * Bảng màu tập: vàng đồng chóe (đồ giả) đối với đồng đen trầm (tượng thật); nhà Khuyên tôn xanh xám, đèn tuýp lạnh; điện thầy Sâm đỏ đèn led. */
export { Chieu, Chu, DaiToi, DenDau, FONT, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas };

/* ---------- kiếm bán ---------- */
/** thanh kiếm đồng rắn quấn chuôi. gốc = MŨI KIẾM; r = 0: lưỡi dựng đứng, chuôi ở trên (dài cả chuôi ~720·s).
 *  r = -90: nằm ngang, mũi chỉ sang PHẢI · r = 90: mũi chỉ sang trái. bong: vệt sáng chạy dọc lưỡi */
export const KiemRan: React.FC<{ x: number; y: number; s?: number; r?: number; bong?: number }> = ({ x, y, s = 1, r = 0, bong = 0 }) => {
  const f = useCurrentFrame(), id = useUid(), sv = ((f * 9) % 900) - 120;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <defs><linearGradient id={`${id}l`} x1="0" x2="1"><stop offset="0" stopColor={DONG_D} /><stop offset="0.45" stopColor={DONG_S} /><stop offset="0.6" stopColor={DONG} /><stop offset="1" stopColor={DONG_D} /></linearGradient>
        <clipPath id={`${id}c`}><path d="M0 0 L-15 -44 L-18 -520 H18 L15 -44Z" /></clipPath></defs>
      {/* lưỡi */}<path d="M0 0 L-15 -44 L-18 -520 H18 L15 -44Z" fill={`url(#${id}l)`} stroke={L} strokeWidth={5} /><path d="M0 -24 V-510" stroke={DONG_D} strokeWidth={3} opacity={0.7} />
      {bong > 0 && <g clipPath={`url(#${id}c)`}><rect x={-30} y={-sv - 60} width={60} height={60} fill="#FFFDF0" opacity={bong * 0.8} transform="skewY(-30)" /></g>}
      {/* đốc chắn, chuôi, núm */}<path d="M-64 -520 Q-70 -536 -56 -544 H56 Q70 -536 64 -520 Z" fill={DONG} stroke={L} strokeWidth={5} /><circle cx={-66} cy={-530} r={9} fill={DONG} stroke={L} strokeWidth={4} /><circle cx={66} cy={-530} r={9} fill={DONG} stroke={L} strokeWidth={4} />
      <rect x={-13} y={-664} width={26} height={122} rx={6} fill={DONG_D} stroke={L} strokeWidth={4} /><circle cy={-680} r={19} fill={DONG} stroke={L} strokeWidth={4} /><circle cx={-6} cy={-686} r={6} fill={DONG_S} />
      {/* rắn quấn ba vòng quanh chuôi, đầu ngóc lên trên núm */}
      {[-560, -600, -640].map((yy, i) => <path key={i} d={`M-22 ${yy + 10} Q0 ${yy - 14} 22 ${yy - 2}`} stroke={L} strokeWidth={17} fill="none" />)}
      {[-560, -600, -640].map((yy, i) => <path key={`r${i}`} d={`M-22 ${yy + 10} Q0 ${yy - 14} 22 ${yy - 2}`} stroke="#B88A2A" strokeWidth={10} fill="none" />)}
      {[-560, -600, -640].map((yy, i) => <circle key={`v${i}`} cx={0} cy={yy - 5} r={2.4} fill="#6A4A12" />)}
      <path d="M20 -652 Q46 -690 30 -726" stroke={L} strokeWidth={17} fill="none" /><path d="M20 -652 Q46 -690 30 -726" stroke="#B88A2A" strokeWidth={10} fill="none" />
      <g transform="translate(28 -738) rotate(-20)"><ellipse rx={20} ry={13} fill="#C89A32" stroke={L} strokeWidth={4} /><circle cx={7} cy={-4} r={3.4} fill="#C8281E" /><path d="M18 2 l14 -2 m-14 2 l12 6" stroke="#C8281E" strokeWidth={2.4} /></g>
      {/* ánh mạ bóng */}<path d="M-8 -60 V-500" stroke="#FFFBE6" strokeWidth={4} opacity={0.55} />
    </g>
  );
};
/** kiếm cầm tay: gốc = giữa chuôi (chỗ bàn tay); r = hướng lưỡi: 0 mũi chúc thẳng xuống, 90 mũi sang trái, -90 mũi sang phải, 180 mũi chỉ lên */
export const KiemCam: React.FC<{ hx: number; hy: number; s?: number; r?: number; bong?: number }> = ({ hx, hy, s = 1, r = 0, bong }) => { const a = (r * Math.PI) / 180; return <KiemRan x={hx - 600 * s * Math.sin(a)} y={hy + 600 * s * Math.cos(a)} s={s} r={r} bong={bong} />; };
/** con rùa gỗ chạm làm đế, nhìn nghiêng, đầu quay sang PHẢI. gốc = giữa đáy; mai cao ~130·s, rộng ~330·s. Lỗ cắm kiếm giữa lưng ở (0, -128·s) */
export const RuaGo: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={6} rx={190} ry={16} fill="#000" opacity={0.25} />
    {[[-110, 1], [90, 1], [-70, 0], [120, 0]].map(([c, tr], i) => <path key={i} d={`M${c - 22} -30 Q${c - 30} 0 ${c - 18} 4 H${c + 22} Q${c + 26} -10 ${c + 18} -30Z`} fill={tr ? "#6A4024" : "#8A5A32"} stroke={L} strokeWidth={5} />)}
    <path d="M150 -44 Q196 -70 230 -58 Q252 -46 238 -30 Q214 -18 160 -24Z" fill="#9A6A3C" stroke={L} strokeWidth={5} /><circle cx={222} cy={-48} r={5} fill={L} /><path d="M232 -36 q-8 4 -18 2" stroke={L} strokeWidth={3} fill="none" />
    <path d="M-166 -24 L-196 -12 L-162 -10Z" fill="#8A5A32" stroke={L} strokeWidth={4} />
    <path d="M-170 -20 Q-168 -128 0 -134 Q168 -128 170 -20 Q0 -4 -170 -20Z" fill="#9A6A3C" stroke={L} strokeWidth={6} />
    <path d="M-170 -20 Q0 -4 170 -20 Q0 -30 -170 -20Z" fill="#6A4024" />
    {/* vân mai lục giác chạm */}<g stroke="#5A3820" strokeWidth={4} fill="none"><path d="M-40 -112 L40 -112 L60 -72 L40 -34 L-40 -34 L-60 -72Z" /><path d="M-60 -72 L-120 -80 M60 -72 L120 -80 M-40 -112 L-70 -124 M40 -112 L70 -124 M-40 -34 L-80 -22 M40 -34 L80 -22" /><path d="M-120 -80 Q-150 -60 -150 -30 M120 -80 Q150 -60 150 -30" /></g>
    <path d="M-120 -110 Q-40 -132 40 -126" stroke="#C8925A" strokeWidth={5} fill="none" opacity={0.7} />
    <ellipse cy={-126} rx={14} ry={6} fill="#3A2012" stroke={L} strokeWidth={3} />
  </g>
);
/** kiếm dựng trên lưng rùa: gốc = đáy rùa; ng = góc nghiêng của kiếm (độ, quanh mũi) */
export const KiemTrenRua: React.FC<{ x: number; y: number; s?: number; ng?: number; bong?: number; flip?: boolean }> = ({ x, y, s = 1, ng = 0, bong, flip }) => (
  <g><RuaGo x={x} y={y} s={s} flip={flip} /><KiemRan x={x} y={y - 126 * s} s={s} r={ng} bong={bong} /></g>
);
/** giá gỗ dựng chín thanh kiếm, mỗi thanh trên một con rùa gỗ nhỏ: gốc = giữa chân giá, rộng ~760·s */
export const GiaKiem: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 9 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-380, 380].map((c) => <g key={c}><rect x={c - 18} y={-700} width={36} height={700} fill="#6A3E22" stroke={L} strokeWidth={6} /></g>)}
    <rect x={-400} y={-90} width={800} height={36} fill="#7A4A2A" stroke={L} strokeWidth={6} /><rect x={-400} y={-560} width={800} height={28} fill="#7A4A2A" stroke={L} strokeWidth={6} />
    {vach(n).map((_, i) => { const c = -330 + (i * 660) / (n - 1); return <g key={i}><RuaGo x={c} y={-90} s={0.24} /><KiemRan x={c} y={-120} s={0.62} bong={i === 4 ? 0.6 : 0} /></g>; })}
    <rect x={-400} y={-560} width={800} height={14} fill="#9A6A3E" opacity={0.6} />
  </g>
);

/* ---------- tượng Đức Thánh Trấn Vũ (ngồi) ---------- */
/** gốc = giữa đáy bệ, cao ~1000·s. mau "den": đồng đen (Quán Thánh) · "dong": đồng vàng (pho tượng nhỏ trên ban thầy Sâm) */
export const TuongTranVu: React.FC<{ x: number; y: number; s?: number; mau?: "den" | "dong"; sang?: number }> = ({ x, y, s = 1, mau = "den", sang = 0 }) => {
  const id = useUid(), den = mau === "den";
  const A = den ? DEN : "#A8782A", Ad = den ? DEN_D : "#6A4614", As = den ? DEN_S : "#E8C070";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <defs><linearGradient id={`${id}a`} x1="0" x2="1"><stop offset="0" stopColor={Ad} /><stop offset="0.4" stopColor={A} /><stop offset="0.55" stopColor={As} stopOpacity={0.9} /><stop offset="0.7" stopColor={A} /><stop offset="1" stopColor={Ad} /></linearGradient></defs>
      {sang > 0 && <Quang x={0} y={-560} r={620} k={sang} c={den ? "#FFD890" : "#FFB860"} />}
      {/* bệ đá */}<path d="M-300 0 V-150 H300 V0Z" fill={den ? "#4A3E34" : "#6A2A1E"} stroke={L} strokeWidth={8} /><path d="M-320 -150 H320 V-186 H-320Z" fill={den ? "#5E5044" : "#8A3424"} stroke={L} strokeWidth={7} /><path d="M-250 -110 H250 M-250 -44 H250" stroke={den ? "#2E2620" : "#4A1A12"} strokeWidth={5} />
      {vach(5).map((_, i) => <path key={i} d={`M${-200 + i * 100} -100 q20 -20 40 0 q-20 20 -40 0`} stroke={den ? "#6E6052" : "#C89050"} strokeWidth={4} fill="none" />)}
      {/* tóc xõa sau lưng */}<path d="M-120 -880 Q-170 -700 -160 -560 L-90 -600 Q-100 -720 -80 -820Z M120 -880 Q170 -700 160 -560 L90 -600 Q100 -720 80 -820Z" fill={Ad} stroke={L} strokeWidth={6} />
      {/* thân ngồi, áo đạo sĩ rủ qua gối */}<path d="M-160 -760 Q-200 -560 -230 -350 Q-250 -230 -200 -196 H210 Q250 -230 230 -350 Q200 -560 160 -760 Q0 -800 -160 -760Z" fill={`url(#${id}a)`} stroke={L} strokeWidth={7} />
      <path d="M-230 -350 Q0 -290 230 -350" stroke={Ad} strokeWidth={10} fill="none" /><path d="M-190 -300 Q-120 -240 -20 -260 M40 -262 Q130 -240 200 -300" stroke={As} strokeWidth={4} fill="none" opacity={0.6} />
      <path d="M-60 -770 L0 -640 L60 -770" stroke={Ad} strokeWidth={14} fill="none" /><path d="M-40 -770 L0 -680 L40 -770" fill={Ad} />
      <path d="M-170 -470 Q0 -440 170 -470" stroke={Ad} strokeWidth={12} fill="none" />{vach(6).map((_, i) => <path key={i} d={`M${-150 + i * 60} -440 Q${-140 + i * 60} -330 ${-160 + i * 64} -220`} stroke={Ad} strokeWidth={4} fill="none" opacity={0.7} />)}
      {/* chân trần thò dưới gấu áo */}{[-90, 70].map((c) => <g key={c}><path d={`M${c - 34} -198 Q${c - 40} -170 ${c - 30} -160 H${c + 40} Q${c + 48} -172 ${c + 34} -198Z`} fill={A} stroke={L} strokeWidth={5} />{vach(4).map((_, k) => <circle key={k} cx={c - 22 + k * 16} cy={-162} r={6} fill={A} stroke={L} strokeWidth={3} />)}</g>)}
      {/* rùa dưới chân, kiếm chống lưng rùa, rắn quấn lưỡi */}
      <g transform="translate(-130 -186) scale(0.62)"><path d="M-170 -20 Q-168 -128 0 -134 Q168 -128 170 -20 Q0 -4 -170 -20Z" fill={A} stroke={L} strokeWidth={8} /><path d="M-40 -112 L40 -112 L60 -72 L40 -34 L-40 -34 L-60 -72Z" stroke={Ad} strokeWidth={6} fill="none" /><path d="M150 -44 Q196 -70 230 -58 Q252 -46 238 -30 Q214 -18 160 -24Z" fill={A} stroke={L} strokeWidth={6} /><circle cx={222} cy={-48} r={6} fill={L} /></g>
      <g transform="translate(-130 -265)"><path d="M0 0 L-13 -40 L-15 -330 H15 L13 -40Z" fill={A} stroke={L} strokeWidth={5} /><path d="M0 -20 V-320" stroke={As} strokeWidth={3} opacity={0.7} /><path d="M-52 -330 H52 L44 -346 H-44Z" fill={A} stroke={L} strokeWidth={5} /><rect x={-11} y={-420} width={22} height={76} fill={Ad} stroke={L} strokeWidth={4} /><circle cy={-432} r={16} fill={A} stroke={L} strokeWidth={4} />
        {/* rắn quấn lưỡi kiếm */}{[-70, -130, -190, -250].map((yy, i) => <path key={i} d={`M-26 ${yy + 14} Q0 ${yy - 16} 26 ${yy}`} stroke={L} strokeWidth={17} fill="none" />)}{[-70, -130, -190, -250].map((yy, i) => <path key={`r${i}`} d={`M-26 ${yy + 14} Q0 ${yy - 16} 26 ${yy}`} stroke={As} strokeWidth={9} fill="none" opacity={0.9} />)}
        <path d="M22 -258 Q48 -290 34 -318" stroke={L} strokeWidth={16} fill="none" /><path d="M22 -258 Q48 -290 34 -318" stroke={As} strokeWidth={8} fill="none" /><ellipse cx={30} cy={-326} rx={16} ry={11} fill={A} stroke={L} strokeWidth={4} transform="rotate(-24 30 -326)" /></g>
      {/* tay phải (bên trái khung) đặt trên đốc kiếm */}<path d="M-150 -720 Q-210 -620 -160 -540 Q-150 -520 -130 -520" stroke={L} strokeWidth={64} fill="none" /><path d="M-150 -720 Q-210 -620 -160 -540 Q-150 -520 -130 -520" stroke={A} strokeWidth={52} fill="none" />
      <path d="M-168 -716 Q-200 -640 -176 -580" stroke={As} strokeWidth={5} fill="none" opacity={0.6} /><ellipse cx={-130} cy={-708} rx={36} ry={30} fill={A} stroke={L} strokeWidth={5} /><path d="M-150 -712 q10 -12 22 -4 m4 -2 q10 -8 18 2" stroke={Ad} strokeWidth={3} fill="none" />
      {/* tay trái (bên phải khung) bắt ấn trước ngực: ngón trỏ, ngón út dựng */}<path d="M150 -720 Q210 -640 170 -600 Q130 -580 96 -600" stroke={L} strokeWidth={60} fill="none" /><path d="M150 -720 Q210 -640 170 -600 Q130 -580 96 -600" stroke={A} strokeWidth={48} fill="none" />
      <g transform="translate(86 -612)"><ellipse rx={30} ry={24} fill={A} stroke={L} strokeWidth={5} /><path d="M-14 -18 V-62 M16 -16 V-48" stroke={L} strokeWidth={14} /><path d="M-14 -18 V-62 M16 -16 V-48" stroke={A} strokeWidth={8} /></g>
      {/* cổ, đầu: mặt hiền mà uy, mắt khép hờ, râu dài rủ ngực, tóc xõa không mũ */}
      <rect x={-34} y={-820} width={68} height={60} fill={A} stroke={L} strokeWidth={5} />
      <ellipse cx={0} cy={-900} rx={82} ry={96} fill={A} stroke={L} strokeWidth={7} /><path d="M-46 -960 Q-20 -980 10 -976" stroke={As} strokeWidth={6} fill="none" opacity={0.7} />
      {[-86, 86].map((c) => <ellipse key={c} cx={c} cy={-892} rx={14} ry={30} fill={A} stroke={L} strokeWidth={5} />)}
      <path d="M-84 -930 Q-90 -1010 0 -1012 Q90 -1010 84 -930 Q70 -976 30 -982 Q0 -970 -30 -982 Q-70 -976 -84 -930Z" fill={Ad} stroke={L} strokeWidth={6} /><path d="M0 -1008 V-978" stroke={As} strokeWidth={3} opacity={0.5} />
      <path d="M-84 -930 Q-104 -860 -96 -800 L-74 -812 Q-82 -870 -70 -920Z M84 -930 Q104 -860 96 -800 L74 -812 Q82 -870 70 -920Z" fill={Ad} stroke={L} strokeWidth={5} />
      <path d="M-50 -926 Q-32 -938 -14 -928 M14 -928 Q32 -938 50 -926" stroke={L} strokeWidth={6} fill="none" />
      <path d="M-46 -906 Q-32 -898 -18 -906 M18 -906 Q32 -898 46 -906" stroke={L} strokeWidth={5} fill="none" /><path d="M0 -900 L-8 -866 H8" stroke={L} strokeWidth={4} fill="none" />
      <path d="M-40 -846 Q-20 -858 0 -850 Q20 -858 40 -846" stroke={L} strokeWidth={6} fill="none" />
      <path d="M-44 -846 Q-60 -760 -20 -680 Q0 -660 20 -680 Q60 -760 44 -846 Q0 -830 -44 -846Z" fill={Ad} stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M${-28 + i * 14} -840 Q${-30 + i * 15} -760 ${-14 + i * 7} -690`} stroke={As} strokeWidth={2.4} fill="none" opacity={0.5} />)}
    </g>
  );
};

/* ---------- điện thoại và màn hình tự vẽ (không logo, không tên ngân hàng thật) ---------- */
/** điện thoại cầm dọc: gốc = tâm; màn hình 300×580 (tọa độ trong màn: 0..300, 0..580) */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; sang?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, sang = 0.25, children }) => {
  const id = useUid();
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      {sang > 0 && <Quang x={0} y={0} r={360} k={sang} c="#CDE6FF" />}
      <rect x={-172} y={-332} width={344} height={664} rx={40} fill="#16181E" stroke={L} strokeWidth={8} /><rect x={-160} y={-320} width={320} height={640} rx={32} fill="#24262E" />
      <defs><clipPath id={`${id}m`}><rect x={-150} y={-290} width={300} height={580} rx={14} /></clipPath></defs>
      <rect x={-150} y={-290} width={300} height={580} rx={14} fill="#F6F8FA" />
      <g clipPath={`url(#${id}m)`}><g transform="translate(-150 -290)">{children}</g></g>
      <rect x={-34} y={-310} width={68} height={12} rx={6} fill="#0A0A0E" />
    </g>
  );
};
const XANH = "#1E7A8A", XANH_D = "#125866";
const DauApp: React.FC<{ tieuDe: string }> = ({ tieuDe }) => <g><rect width={300} height={78} fill={XANH} /><path d="M18 46 l12 -12 m-12 12 l12 12" stroke="#FFF" strokeWidth={4} strokeLinecap="round" fill="none" /><Chu x={150} y={54} s={24} c="#FFF" a="middle" b={700}>{tieuDe}</Chu><Chu x={20} y={22} s={13} c="#D8F0F4" b={600}>21:47</Chu></g>;
/** màn ứng dụng chuyển tiền (tự vẽ): "luu" = vừa chuyển 500.000đ lễ xem, đang gõ tên lưu "Cô Doan xem" · "go" = đang gõ số tài khoản 0139, hiện dòng người nhận đã lưu */
export const ManApp: React.FC<{ kieu: "luu" | "go"; go?: number; nhay?: number }> = ({ kieu, go = 1, nhay = 1 }) => {
  const f = useCurrentFrame(), con = Math.floor(f / 15) % 2 === 0;
  if (kieu === "luu") {
    const ten = "Cô Doan xem".slice(0, Math.max(0, Math.round(go * 11)));
    return <g><rect width={300} height={580} fill="#EEF3F5" /><DauApp tieuDe="Chuyển tiền" />
      <circle cx={150} cy={140} r={34} fill="#2EAA6A" stroke={L} strokeWidth={3} /><path d="M134 140 l11 11 l21 -22" stroke="#FFF" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Chu x={150} y={204} s={19} c="#2A3A44" a="middle" b={700}>Chuyển tiền thành công</Chu><Chu x={150} y={248} s={34} c={XANH_D} a="middle" b={800}>500.000 đ</Chu><Chu x={150} y={276} s={15} c="#6A7A84" a="middle" b={500}>Nội dung: Lễ xem</Chu>
      <rect x={18} y={302} width={264} height={156} rx={14} fill="#FFF" stroke="#C8D4DA" strokeWidth={2} /><Chu x={36} y={334} s={17} c="#4A5A64" b={700}>Lưu người nhận</Chu>
      <rect x={34} y={350} width={232} height={54} rx={10} fill="#F4FAFB" stroke={XANH} strokeWidth={3} /><Chu x={48} y={386} s={24} c="#1A2A34" b={700}>{ten}</Chu>{con && <rect x={48 + ten.length * 11.8} y={364} width={3} height={28} fill={XANH} />}
      <rect x={160} y={414} width={106} height={34} rx={17} fill={XANH} /><Chu x={213} y={437} s={16} c="#FFF" a="middle" b={700}>Lưu</Chu>
      <rect y={470} width={300} height={110} fill="#D6DCE0" />{vach(3).map((_, k) => vach(10 - k).map((__, i) => <rect key={`${k}-${i}`} x={8 + k * 14 + i * 29} y={480 + k * 32} width={24} height={26} rx={4} fill="#FFF" />))}
    </g>;
  }
  const so = "0139".slice(0, Math.max(1, Math.round(go * 4)));
  return <g><rect width={300} height={580} fill="#EEF3F5" /><DauApp tieuDe="Chuyển tiền" />
    <Chu x={20} y={116} s={16} c="#6A7A84" b={600}>Đến tài khoản</Chu>
    <rect x={18} y={128} width={264} height={60} rx={10} fill="#FFF" stroke={XANH} strokeWidth={3} /><Chu x={34} y={168} s={28} c="#1A2A34" b={800}>{so}</Chu>{con && <rect x={34 + so.length * 18} y={142} width={3} height={32} fill={XANH} />}
    <g opacity={nhay}><rect x={10} y={200} width={280} height={124} rx={14} fill="#FFF4C2" stroke="#E8B820" strokeWidth={4} /><Chu x={26} y={232} s={17} c="#7A5A10" b={700}>Người nhận đã lưu:</Chu>
      <circle cx={56} cy={282} r={28} fill="#C8706A" stroke={L} strokeWidth={2} /><Chu x={56} y={291} s={22} c="#FFF" a="middle" b={800}>CD</Chu><Chu x={94} y={292} s={27} c="#1A1A22" b={800}>Cô Doan xem</Chu></g>
    <Chu x={20} y={358} s={16} c="#6A7A84" b={600}>Số tiền</Chu><rect x={18} y={370} width={264} height={56} rx={10} fill="#FFF" stroke="#C8D4DA" strokeWidth={2} /><Chu x={34} y={406} s={22} c="#A8B4BA" b={600}>Nhập số tiền</Chu>
    <rect y={450} width={300} height={130} fill="#D6DCE0" />{vach(4).map((_, k) => vach(3).map((__, i) => <g key={`${k}-${i}`}><rect x={12 + i * 94} y={458 + k * 30} width={88} height={26} rx={5} fill="#FFF" /><Chu x={56 + i * 94} y={478 + k * 30} s={18} c="#2A2A30" a="middle" b={600}>{k === 3 ? (i === 1 ? "0" : "") : String(k * 3 + i + 1)}</Chu></g>))}
  </g>;
};
/** trang bán hàng trên mạng (tự vẽ, không logo): đúng mẫu kiếm rắn quấn, đế rùa, 420.000đ */
export const ManShop: React.FC = () => (
  <g><rect width={300} height={580} fill="#FFF" /><rect width={300} height={58} fill="#F06A2A" /><rect x={16} y={12} width={236} height={34} rx={17} fill="#FFF" /><Chu x={30} y={35} s={14} c="#8A8A90" b={500}>kiếm trấn trạch rắn quấn</Chu><circle cx={274} cy={29} r={12} fill="none" stroke="#FFF" strokeWidth={3} />
    <rect y={58} width={300} height={250} fill="#F4EEE4" /><g transform="translate(150 290)"><RuaGo x={0} y={0} s={0.42} /><KiemRan x={0} y={-53} s={0.3} /></g><rect x={226} y={70} width={62} height={26} rx={6} fill="#E8302A" /><Chu x={257} y={89} s={14} c="#FFF" a="middle" b={800}>-38%</Chu>
    <Chu x={14} y={340} s={17} c="#1A1A22" b={700}>Kiếm Trấn Vũ đồng, rắn quấn</Chu><Chu x={14} y={362} s={17} c="#1A1A22" b={700}>chuôi, đế rùa gỗ, trấn trạch</Chu>
    <Chu x={14} y={410} s={40} c="#E8302A" b={800}>420.000đ</Chu><Chu x={200} y={404} s={15} c="#9A9AA0" b={500}>680.000đ</Chu><path d="M198 399 H278" stroke="#9A9AA0" strokeWidth={2} />
    {vach(5).map((_, i) => <path key={i} transform={`translate(${22 + i * 22} 438)`} d="M0 -9 L3 -3 L9 -2 L4 2 L6 9 L0 5 L-6 9 L-4 2 L-9 -2 L-3 -3Z" fill="#F2B820" />)}<Chu x={136} y={444} s={14} c="#6A6A70" b={500}>Đã bán 1,2k</Chu>
    <rect x={14} y={458} width={176} height={30} rx={6} fill="#E4F6EA" stroke="#2EAA6A" strokeWidth={2} /><Chu x={26} y={479} s={15} c="#1E8A4A" b={700}>Miễn phí giao hàng</Chu>
    <rect y={510} width={300} height={70} fill="#FFF" /><rect x={150} y={518} width={140} height={54} rx={8} fill="#F06A2A" /><Chu x={220} y={552} s={19} c="#FFF" a="middle" b={800}>Mua ngay</Chu><rect x={10} y={518} width={130} height={54} rx={8} fill="#FFE8DA" /><Chu x={75} y={552} s={16} c="#F06A2A" a="middle" b={700}>Thêm vào giỏ</Chu>
  </g>
);
/** màn gọi video: bố đội mũ bảo hộ ở công trường bên Hàn (không chữ), ô nhỏ góc là mẹ. noi: miệng bố mấp máy · im: mặt bố trầm, nhìn xuống */
export const ManVideo: React.FC<{ im?: boolean; o?: number }> = ({ im, o = 0 }) => (
  <g><rect width={300} height={580} fill="#9AC4E4" /><rect y={300} width={300} height={280} fill="#C8B490" />
    {vach(5).map((_, i) => <path key={i} d={`M${i * 70 - 10} 80 V420`} stroke="#E8A020" strokeWidth={8} />)}{vach(5).map((_, i) => <path key={`n${i}`} d={`M-10 ${100 + i * 70} H310`} stroke="#E8A020" strokeWidth={6} />)}<rect x={180} y={60} width={140} height={260} fill="#B8C4CC" stroke={L} strokeWidth={3} />{vach(6).map((_, i) => <rect key={`w${i}`} x={196 + (i % 2) * 60} y={80 + Math.floor(i / 2) * 76} width={40} height={50} fill="#7A9AB0" />)}
    <Roi who="bo" x={150} y={900} s={1.9} e={im ? "sad" : "neutral"} mat={im ? "xuong" : "mo"} mieng={im ? "sad" : "neutral"} o={o} khongT khongP />
    <rect x={204} y={16} width={84} height={120} rx={10} fill="#2A2A30" stroke="#FFF" strokeWidth={3} /><g transform="translate(246 150)"><Roi who="me" x={0} y={0} s={0.34} e="sad" mieng="sad" khongT khongP /></g>
    <rect y={510} width={300} height={70} fill="#000" opacity={0.25} /><circle cx={150} cy={545} r={26} fill="#E8302A" /><path d="M138 545 Q150 535 162 545" stroke="#FFF" strokeWidth={5} fill="none" /><circle cx={70} cy={545} r={20} fill="#FFF" opacity={0.85} /><circle cx={230} cy={545} r={20} fill="#FFF" opacity={0.85} />
  </g>
);
/** màn đang gọi (không video): tên lưu + đồng hồ cuộc gọi */
export const ManGoi: React.FC<{ ten: string }> = ({ ten }) => {
  const f = useCurrentFrame(), gs = Math.floor(f / 30);
  return <g><rect width={300} height={580} fill="#2A3A44" /><circle cx={150} cy={190} r={60} fill="#5A7A8A" /><path d="M150 160 a22 22 0 1 0 0.1 0 M110 250 Q150 210 190 250" fill="#2A3A44" stroke="none" /><Chu x={150} y={300} s={26} c="#FFF" a="middle" b={700}>{ten}</Chu><Chu x={150} y={334} s={18} c="#B8C8D0" a="middle" b={500}>{`00:${String(12 + gs).padStart(2, "0")}`}</Chu><circle cx={150} cy={500} r={34} fill="#E8302A" /></g>;
};

/* ---------- đồ trong nhà ---------- */
/** chiếu hoa trải nền: gốc theo tứ giác */
export { Chieu as ChieuHoa };
/** mâm lễ đồng: hoa cúc, chuối, phong bì đỏ tiền lễ đặt công khai trên mâm. gốc = giữa đáy mâm, rộng ~340·s */
export const MamLe: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={0} rx={176} ry={44} fill="#B8862E" stroke={L} strokeWidth={6} /><ellipse cy={-8} rx={160} ry={36} fill="#D8A84A" stroke={L} strokeWidth={4} />
    <g transform="translate(-70 -30)">{vach(5).map((_, i) => <path key={i} d={`M${-40 + i * 16} 10 Q${-50 + i * 18} -50 ${-20 + i * 14} -80`} stroke={L} strokeWidth={14} fill="none" strokeLinecap="round" />)}{vach(5).map((_, i) => <path key={`c${i}`} d={`M${-40 + i * 16} 10 Q${-50 + i * 18} -50 ${-20 + i * 14} -80`} stroke="#F2D23A" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>
    <g transform="translate(20 -44)">{vach(5).map((_, i) => <circle key={i} cx={-30 + i * 16} cy={-10 - (i % 2) * 14} r={18} fill={["#F2D23A", "#F6E070", "#E8C030"][i % 3]} stroke={L} strokeWidth={4} />)}</g>
    <g transform="translate(110 -28) rotate(-8)"><rect x={-40} y={-26} width={80} height={44} rx={4} fill="#D8282A" stroke={L} strokeWidth={4} /><path d="M-40 -26 L0 0 L40 -26" stroke="#F2C23C" strokeWidth={3} fill="none" /></g>
  </g>
);
/** đĩa gạo, quẻ bói (ba đồng xu) trên bàn cô Doan: gốc = tâm đĩa */
export const DiaGao: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={110} ry={30} fill="#F4F2EA" stroke={L} strokeWidth={5} /><ellipse cy={-10} rx={80} ry={22} fill="#EEE6D0" />{vach(16).map((_, i) => <ellipse key={i} cx={-60 + r01(i, 2) * 120} cy={-14 + r01(i, 3) * 12} rx={4} ry={2} fill="#D8CCAA" />)}
    {[[-150, 20], [160, 10], [190, 34]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={20} fill="#C8962E" stroke={L} strokeWidth={4} /><rect x={a - 6} y={b - 6} width={12} height={12} fill="#6A4A12" /></g>)}</g>
);
/** đồng hồ treo tường tròn: gốc = tâm; h, m = giờ, phút */
export const DongHo: React.FC<{ x: number; y: number; s?: number; h?: number; m?: number }> = ({ x, y, s = 1, h = 2, m = 55 }) => {
  const f = useCurrentFrame(), ag = (m / 60) * 360 + f * 0.02, ah = ((h % 12) / 12) * 360 + (m / 60) * 30;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round"><circle r={70} fill="#F6F2E6" stroke={L} strokeWidth={8} />{vach(12).map((_, i) => <path key={i} d={`M0 -58 V-48`} stroke={L} strokeWidth={5} transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-34" stroke={L} strokeWidth={8} transform={`rotate(${ah})`} /><path d="M0 0 V-52" stroke={L} strokeWidth={5} transform={`rotate(${ag})`} /><circle r={6} fill="#C8282E" /></g>;
};
/** tờ giấy vàng đang cháy, tro bay: gốc = tay cầm */
export const GiayChay: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame(), a = Math.sin(f / 3) * 4;
  return <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={-60} r={160} k={0.8} c="#FFB050" /><path d="M-30 0 L-24 -80 L30 -76 L26 0Z" fill="#F2D060" stroke={L} strokeWidth={4} /><path d={`M-24 -80 Q${-16 + a} -130 0 -160 Q${18 - a} -126 30 -76Z`} fill="#FF9A2A" /><path d={`M-10 -84 Q${-4 + a} -114 6 -130 Q${12 - a} -108 16 -84Z`} fill="#FFE27A" />{vach(5).map((_, i) => { const t = ((f / 40 + i / 5) % 1); return <rect key={i} x={-20 + i * 10 + Math.sin(f / 8 + i) * 20} y={-150 - t * 220} width={8} height={6} fill="#4A3A34" opacity={1 - t} />; })}</g>;
};
/** cái chậu nhôm hứng nước dột, giọt rơi: gốc = đáy chậu */
export const ChauDot: React.FC<{ x: number; y: number; s?: number; tu?: number }> = ({ x, y, s = 1, tu = 600 }) => {
  const f = useCurrentFrame(), t = (f % 24) / 24;
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-90 -60 H90 L70 0 H-70Z" fill="#B8C4CC" stroke={L} strokeWidth={5} /><ellipse cy={-60} rx={90} ry={16} fill="#8AA4B4" stroke={L} strokeWidth={4} /><ellipse cy={-60} rx={70 * t} ry={12 * t} fill="none" stroke="#DDEEF6" strokeWidth={3} opacity={1 - t} /><ellipse cx={0} cy={-tu + t * (tu - 60)} rx={6} ry={10} fill="#BFE0F0" stroke={L} strokeWidth={2} /></g>;
};
/** phong bì tiền bố gửi (trắng, có xấp tiền polyme xanh thò ra): gốc = tâm, rộng 260·s */
export const PhongBiTien: React.FC<{ x: number; y: number; s?: number; r?: number; tien?: boolean }> = ({ x, y, s = 1, r = 0, tien = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    {tien && vach(4).map((_, i) => <rect key={i} x={-100 + i * 6} y={-100 - i * 8} width={200} height={96} rx={6} fill={i % 2 ? "#3E9AB0" : "#4AA8BE"} stroke={L} strokeWidth={4} />)}
    <rect x={-130} y={-70} width={260} height={150} rx={8} fill="#F6F2E4" stroke={L} strokeWidth={6} /><path d="M-130 -70 L0 10 L130 -70" fill="none" stroke="#C8BC9E" strokeWidth={5} />
  </g>
);
/** xấp tiền polyme cầm tay: gốc = tâm */
export const XapTien: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{vach(5).map((_, i) => <rect key={i} x={-90 + i * 3} y={-40 - i * 5} width={180} height={80} rx={6} fill={i % 2 ? "#3E9AB0" : "#4AA8BE"} stroke={L} strokeWidth={4} />)}<circle cx={-40} cy={-20} r={16} fill="#2A7A8E" /></g>
);
/** mái tôn nhìn từ trong (xà gỗ, tấm tôn sóng xanh xám), vài lỗ thủng sáng: phủ từ y0 lên trên */
export const MaiTon: React.FC<{ y0: number; toi?: boolean; thung?: P2[] }> = ({ y0, toi, thung = [] }) => (
  <g strokeLinejoin="round"><path d={`M-300 -300 H1380 V${y0} H-300Z`} fill={toi ? "#2A3036" : "#7A8A94"} />{vach(30).map((_, i) => <path key={i} d={`M${-300 + i * 60} -300 V${y0}`} stroke={toi ? "#1E2428" : "#5E6E78"} strokeWidth={14} />)}
    {[y0 - 40, y0 - 260, y0 - 480].map((yy) => <path key={yy} d={`M-300 ${yy} H1380`} stroke={L} strokeWidth={34} />)}{[y0 - 40, y0 - 260, y0 - 480].map((yy) => <path key={`g${yy}`} d={`M-300 ${yy} H1380`} stroke={toi ? "#3A2A20" : "#6A4A30"} strokeWidth={24} />)}
    {thung.map(([a, b], i) => <g key={i}><Quang x={a} y={b} r={90} k={toi ? 0.4 : 0.8} c={toi ? "#8AA4C8" : "#FFF6D0"} /><path d={`M${a - 16} ${b - 10} L${a + 12} ${b - 14} L${a + 18} ${b + 8} L${a - 8} ${b + 14}Z`} fill={toi ? "#5A6A84" : "#FFF8E0"} stroke={L} strokeWidth={3} /></g>)}</g>
);
/** đèn tuýp trên vách: gốc = giữa; bat: sáng */
export const DenTuyp: React.FC<{ x: number; y: number; bat?: boolean; k?: number }> = ({ x, y, bat = true, k = 0.6 }) => (
  <g><rect x={x - 160} y={y - 14} width={320} height={28} rx={14} fill={bat ? "#F6FAFF" : "#9AA0A8"} stroke={L} strokeWidth={5} />{bat && <Quang x={x} y={y + 60} r={820} k={k} c="#E6F2FF" />}</g>
);
