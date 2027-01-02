import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, DenDau, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { CHI_VANG, DO_KHAN, DO_KHAN_D, DO_KHAN_S, L, vach } from "./KhanPhuNguoi";

/* Đồ vật dùng chung tập "Khăn phủ diện của bà" (khan-phu-dien-cua-ba). Gốc tọa độ ghi ở từng món.
 * KHĂN GẤP TƯ đỏ điều viền chỉ vàng (vật chứng, phải nhận ra ở mọi cảnh) · RƯƠNG GỖ NÂU có ổ khóa đồng, trong có áo hầu gấp vuông và khăn gấp tư trên cùng
 * BAN THỜ NHỎ treo tường (bát hương, hai nến, lọ hoa) · BÓNG ĐÈN SỢI ĐỐT treo dây (buồng bà đèn vàng) · GIƯỜNG GỖ chiếu cói, gối hoa · LỌ DẦU GIÓ xanh nắp vàng
 * ĐIỆN THOẠI cầm tay (màn: tắt, quay, trắng xóa, tin nhắn) · MÀN HÌNH ĐIỆN THOẠI TOÀN KHUNG tự vẽ, KHÔNG LOGO (clip, số lượt xem, bình luận cuộn, lưới clip trend)
 * CÂY GẠO bờ ao, CHÕNG TRE, ẢNH THỜ, LỌ HOA CÚC. Bảng màu tập: buồng bà nâu gỗ + vàng đèn (khăn đỏ là điểm nhấn) · phòng trọ xanh tím ánh màn hình · bờ ao chiều vàng cam · đền bà Mến đỏ nến. */
export { Chieu, Chu, DaiToi, DenDau, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas, vach };
export const FONT = "Be Vietnam Pro, sans-serif";
export const GO = "#5A3420", GO_S = "#8A5A36", GO_D = "#3A2010", VOI = "#D8C8A0", DEN_VANG = "#FFC46A";

/* ---------- KHĂN GẤP TƯ: gốc = tâm đáy, rộng ~180·s ---------- */
export const KhanGap: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={100} ry={14} fill="#000" opacity={0.18} />
    <path d="M-90 0 L-80 -22 H90 L80 0Z" fill={DO_KHAN_D} stroke={L} strokeWidth={4} />
    <path d="M-84 -22 L-74 -46 H84 L76 -22Z" fill={DO_KHAN} stroke={L} strokeWidth={4} />
    <path d="M-76 -46 L-66 -70 H76 L84 -46Z" fill={DO_KHAN_S} stroke={L} strokeWidth={4} />
    <path d="M-60 -60 H60" stroke={CHI_VANG} strokeWidth={4} strokeLinecap="round" /><path d="M-70 -34 H72" stroke={CHI_VANG} strokeWidth={3} opacity={0.8} />
    <path d="M-86 -12 H84 M-80 -36 H80" stroke={DO_KHAN_D} strokeWidth={2} opacity={0.7} />
  </g>
);
/** khăn đỏ mở ra, trải trên đùi hoặc hai tay: gốc = giữa, rộng ~300·s; lay: mép khăn rung */
export const KhanMo: React.FC<{ x: number; y: number; s?: number; r?: number; lay?: boolean }> = ({ x, y, s = 1, r = 0, lay }) => {
  const f = useCurrentFrame(), w = lay ? Math.sin(f / 9) * 6 : 0;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d={`M-150 -40 Q-80 -70 0 -56 Q80 -70 150 -40 L${160 + w} 50 Q0 70 ${-160 - w} 50Z`} fill={DO_KHAN} stroke={L} strokeWidth={4} />
    <path d="M-120 -30 Q-40 -46 20 -36 M-100 10 Q0 24 110 6" stroke={DO_KHAN_D} strokeWidth={3} fill="none" /><path d="M-60 -50 Q-20 -58 20 -52" stroke={DO_KHAN_S} strokeWidth={4} fill="none" opacity={0.7} />
    <path d={`M${-156 - w} 44 Q0 62 ${156 + w} 44`} stroke={CHI_VANG} strokeWidth={4} fill="none" />
  </g>;
};

/* ---------- RƯƠNG GỖ: gốc = giữa mép dưới mặt trước; rộng 440·s, cao 240·s. mo: nắp mở (0..1) · khoa: ổ khóa đồng đóng · trong: có khăn gấp tư trên cùng (false = khăn đã lấy đi) ---------- */
export const Ruong: React.FC<{ x: number; y: number; s?: number; mo?: number; khoa?: boolean; trong?: boolean; toi?: boolean }> = ({ x, y, s = 1, mo = 0, khoa = true, trong = true, toi }) => {
  const g = toi ? "#4A2A16" : GO, gs = toi ? "#6A4228" : GO_S;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={240} ry={16} fill="#000" opacity={0.25} />
    {/* thân: ván ngang, đai sắt */}
    <rect x={-220} y={-200} width={440} height={200} fill={g} stroke={L} strokeWidth={6} />
    {[-160, -110, -60].map((v) => <path key={v} d={`M-214 ${v} H214`} stroke={GO_D} strokeWidth={4} opacity={0.7} />)}
    {[-170, 170].map((c) => <rect key={c} x={c - 14} y={-200} width={28} height={200} fill="#3A3A3E" stroke={L} strokeWidth={3} />)}
    <rect x={-220} y={-204} width={440} height={16} fill={gs} stroke={L} strokeWidth={4} />
    {/* lòng rương (khi mở): áo hầu gấp vuông, khăn gấp tư trên */}
    {mo > 0.05 && <g><rect x={-210} y={-196} width={420} height={60} fill="#2A1408" />
      <path d="M-170 -150 H170 L160 -196 H-160Z" fill="#B8862E" stroke={L} strokeWidth={3} /><path d="M-150 -170 H150" stroke="#E8C85A" strokeWidth={4} />
      <path d="M-140 -196 H140 L130 -230 H-130Z" fill="#8A2A24" stroke={L} strokeWidth={3} /><path d="M-100 -214 H100" stroke="#E8C85A" strokeWidth={3} />
      {trong && <KhanGap x={0} y={-230} s={0.9} />}</g>}
    {/* nắp cong: xoay quanh mép sau */}
    <g transform={`translate(0 -204) rotate(${-mo * 100})`}>
      <path d="M-226 0 Q-230 -70 -180 -80 H180 Q230 -70 226 0Z" fill={gs} stroke={L} strokeWidth={6} />
      <path d="M-200 -30 H200 M-190 -56 H190" stroke={GO_D} strokeWidth={4} opacity={0.6} />{[-170, 170].map((c) => <path key={c} d={`M${c - 14} 0 V-66 H${c + 14} V0`} fill="#3A3A3E" stroke={L} strokeWidth={3} />)}
      <path d="M-30 -2 H30 V-16 H-30Z" fill="#C8923A" stroke={L} strokeWidth={3} />
    </g>
    {/* ổ khóa đồng treo ở khóa móc */}
    {khoa && mo < 0.05 && <g transform="translate(0 -192)"><path d="M-14 0 Q-14 -34 0 -34 Q14 -34 14 0" stroke="#C8923A" strokeWidth={6} fill="none" /><rect x={-26} y={0} width={52} height={44} rx={6} fill="#D8A040" stroke={L} strokeWidth={3} /><circle cy={20} r={6} fill={L} /><path d="M0 20 V32" stroke={L} strokeWidth={4} /></g>}
    {!khoa && mo < 0.05 && <g transform="translate(0 -192)"><path d="M-30 0 H30 V22 H-30Z" fill="#C8923A" stroke={L} strokeWidth={3} /></g>}
  </g>;
};

/* ---------- BAN THỜ NHỎ treo tường: gốc = giữa mép dưới tấm ván; rộng 420·s ---------- */
export const BanThoNho: React.FC<{ x: number; y: number; s?: number; sang?: boolean }> = ({ x, y, s = 1, sang = true }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-210} y={-20} width={420} height={26} fill="#8A3A20" stroke={L} strokeWidth={5} /><path d="M-210 6 L-190 60 M210 6 L190 60" stroke="#8A3A20" strokeWidth={10} />
    <rect x={-190} y={-280} width={380} height={260} fill="#6A1E14" stroke={L} strokeWidth={5} /><path d="M-200 -280 Q0 -330 200 -280" fill="#C89A3A" stroke={L} strokeWidth={4} />
    <rect x={-150} y={-250} width={300} height={200} fill="#2A1A10" stroke="#E8C060" strokeWidth={4} />
    {/* bài vị, ảnh mờ, bát hương, hai nến, lọ hoa nhỏ, đĩa quả */}
    <rect x={-40} y={-230} width={80} height={120} fill="#C8A040" stroke={L} strokeWidth={3} /><path d="M-24 -210 H24 M-24 -186 H24 M-24 -162 H24 M-24 -138 H24" stroke="#8A6A1E" strokeWidth={4} />
    <g transform="translate(0 -60)"><path d="M-40 0 Q-46 -44 0 -46 Q46 -44 40 0Z" fill="#B8862E" stroke={L} strokeWidth={3} />{[-12, 0, 12].map((c, i) => <g key={c}><path d={`M${c} -46 V-100`} stroke="#B8282A" strokeWidth={3} /><circle cx={c} cy={-102} r={3} fill="#FF6A3A" /><path d={`M${c} -106 q${Math.sin(f / 14 + i) * 10} -30 ${Math.sin(f / 20 + i) * 6} -70`} stroke="#E8ECF0" strokeWidth={3} fill="none" opacity={0.3} /></g>)}</g>
    {[-110, 110].map((c) => <g key={c} transform={`translate(${c} -24)`}><path d="M-18 0 H18 L12 -16 H-12Z" fill="#C8923A" stroke={L} strokeWidth={3} /><rect x={-7} y={-72} width={14} height={56} fill="#C8282E" stroke={L} strokeWidth={3} />{sang && <g><path d={`M0 -74 q${-6 + Math.sin(f / 3 + c) * 3} -16 0 -32 q${6 - Math.sin(f / 3 + c) * 3} 16 0 32Z`} fill="#FFD27A" /><Quang x={0} y={-90} r={110} k={0.7} c="#FFB060" /></g>}</g>)}
    <g transform="translate(-150 -30)"><path d="M-16 0 H16 L12 -50 Q0 -60 -12 -50Z" fill="#4A7A9A" stroke={L} strokeWidth={3} />{[-10, 0, 10].map((c) => <g key={c}><path d={`M${c} -56 V-90`} stroke="#3E6A3A" strokeWidth={3} /><circle cx={c * 1.4} cy={-96} r={9} fill="#F2D23A" stroke={L} strokeWidth={2} /></g>)}</g>
    <g transform="translate(150 -30)"><ellipse rx={40} ry={12} fill="#E8C040" stroke={L} strokeWidth={3} />{[-16, 0, 16].map((c) => <circle key={c} cx={c} cy={-14} r={12} fill="#F0A030" stroke={L} strokeWidth={2} />)}</g>
  </g>;
};

/* ---------- BÓNG ĐÈN SỢI ĐỐT treo dây từ trần: gốc = điểm treo; dai = dây dài ---------- */
export const DenVang: React.FC<{ x: number; y: number; dai?: number; s?: number; k?: number }> = ({ x, y, dai = 300, s = 1, k = 1 }) => {
  const f = useCurrentFrame(), lac = Math.sin(f / 40) * 1.2;
  return <g transform={`translate(${x} ${y}) rotate(${lac})`} strokeLinejoin="round">
    <path d={`M0 0 V${dai}`} stroke="#2A2420" strokeWidth={4} />
    <g transform={`translate(0 ${dai}) scale(${s})`}><Quang x={0} y={60} r={520} k={0.75 * k} c="#FFB84A" /><rect x={-16} y={0} width={32} height={30} fill="#8A8A90" stroke={L} strokeWidth={3} /><path d="M-18 30 Q-50 70 -36 110 Q-20 140 0 142 Q20 140 36 110 Q50 70 18 30Z" fill="#FFE6A0" stroke="#D8A84A" strokeWidth={3} /><path d="M-8 44 q8 30 0 60 M8 44 q-8 30 0 60" stroke="#FFB040" strokeWidth={3} fill="none" opacity={0.8} /></g>
  </g>;
};

/* ---------- GIƯỜNG GỖ: gốc = góc dưới trái mặt giường (sát sàn); w rộng, h cao thành; goi: gối hoa ở đầu (trái) · chan: chăn gấp cuối giường · khan: khăn gấp tư trên gối ---------- */
export const Giuong: React.FC<{ x: number; y: number; w?: number; s?: number; goi?: boolean; chan?: boolean; khan?: boolean; toi?: boolean }> = ({ x, y, w = 700, s = 1, goi = true, chan = true, khan, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {/* chân, thành đầu giường cao bên trái */}
    <rect x={0} y={-300} width={30} height={300} fill={toi ? "#3A2414" : GO} stroke={L} strokeWidth={4} /><rect x={w - 30} y={-220} width={30} height={220} fill={toi ? "#3A2414" : GO} stroke={L} strokeWidth={4} />
    <path d={`M0 -300 Q30 -330 60 -300 H140 V-150 H0Z`} fill={toi ? "#4A2E1C" : GO_S} stroke={L} strokeWidth={4} /><path d="M20 -280 H120 M20 -250 H120 M20 -220 H120" stroke={GO_D} strokeWidth={3} opacity={0.5} />
    {/* mặt giường: ván + chiếu cói */}
    <rect x={0} y={-150} width={w} height={40} fill={toi ? "#3A2414" : GO} stroke={L} strokeWidth={5} />
    <path d={`M10 -150 H${w - 10} V-166 H10Z`} fill={toi ? "#9A8A60" : "#D8BE84"} stroke={L} strokeWidth={4} />{vach(Math.floor(w / 40)).map((_, i) => <path key={i} d={`M${20 + i * 40} -166 V-150`} stroke={toi ? "#7A6A48" : "#B89C62"} strokeWidth={2} />)}
    {goi && <g transform="translate(130 -168)"><path d="M-70 0 Q-80 -40 -50 -46 H60 Q90 -40 80 0Z" fill={toi ? "#B8B0A0" : "#F2ECE0"} stroke={L} strokeWidth={4} />{[-30, 0, 30].map((c) => <circle key={c} cx={c} cy={-22} r={6} fill={toi ? "#8A6A80" : "#E890A8"} />)}</g>}
    {khan && <KhanGap x={130} y={-170} s={0.6} />}
    {chan && <g transform={`translate(${w - 150} -168)`}><path d="M-100 0 L-90 -40 H90 L100 0Z" fill="#8A3A4A" stroke={L} strokeWidth={4} /><path d="M-94 -24 H94" stroke="#B85A6A" strokeWidth={4} /><path d="M-96 -12 H96" stroke="#6A2A3A" strokeWidth={2} /></g>}
  </g>
);

/* ---------- LỌ DẦU GIÓ xanh lá nắp vàng: gốc = đáy, cao 110·s ---------- */
export const LoDauGio: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean }> = ({ x, y, s = 1, r = 0, mo }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-26 0 H26 V-60 Q26 -72 14 -74 H-14 Q-26 -72 -26 -60Z" fill="#2E8A4A" stroke={L} strokeWidth={4} /><path d="M-20 -8 V-58" stroke="#8AF0A8" strokeWidth={5} opacity={0.5} />
    <rect x={-18} y={-50} width={36} height={32} fill="#F2E8C8" stroke={L} strokeWidth={2} /><path d="M-10 -40 H10 M-12 -30 H12" stroke="#2E6A3A" strokeWidth={3} />
    <rect x={-14} y={-96} width={28} height={24} rx={3} fill="#E8C24A" stroke={L} strokeWidth={3} transform={mo ? "translate(40 -20) rotate(30)" : undefined} />
    {mo && <path d="M-6 -74 V-110" stroke="#2E8A4A" strokeWidth={4} />}
  </g>
);

/* ---------- ĐIỆN THOẠI cầm tay: gốc = giữa; cao 400·s. man: toi | quay (khung ngắm, chấm đỏ REC) | trang (trắng xóa) | tin (tin nhắn mẹ) | clip (clip bờ ao nhỏ) | goi ---------- */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; man?: "toi" | "quay" | "trang" | "tin" | "clip" | "goi" | "sang" }> = ({ x, y, s = 1, r = 0, man = "toi" }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-100} y={-200} width={200} height={400} rx={26} fill="#1A1C22" stroke={L} strokeWidth={6} />
    <rect x={-86} y={-178} width={172} height={356} rx={10} fill={man === "toi" ? "#14161C" : man === "trang" ? "#FFFFFF" : man === "tin" ? "#0E1018" : "#2A2420"} />
    {man === "toi" && <path d="M-70 -160 L40 20 M-20 60 L60 160" stroke="#FFF" strokeOpacity={0.08} strokeWidth={10} />}
    {man === "sang" && <g><rect x={-86} y={-178} width={172} height={356} rx={10} fill="#F2EEE8" /><Quang x={0} y={0} r={260} k={0.5} c="#DCE8FF" /></g>}
    {man === "trang" && <Quang x={0} y={0} r={320} k={0.9} c="#FFFFFF" />}
    {man === "quay" && <g><ClipBuong x={0} y={10} s={0.3} /><circle cx={-58} cy={-150} r={8} fill={Math.floor(f / 15) % 2 ? "#FF2A2A" : "#8A1A1A"} /><Chu x={-42} y={-143} s={16} c="#FFF" b={800}>REC</Chu><Chu x={60} y={-143} s={16} c="#FFF" b={700} a="end">00:{String(Math.floor(f / 30) % 60).padStart(2, "0")}</Chu><circle cy={150} r={22} fill="none" stroke="#FFF" strokeWidth={3} /><circle cy={150} r={14} fill="#FF3A2A" /></g>}
    {man === "clip" && <g><ClipAo x={0} y={0} s={0.3} /><Chu x={-70} y={150} s={16} c="#FFF" b={700}>1,8 Tr</Chu></g>}
    {man === "tin" && <g><Chu x={0} y={-130} s={16} c="#8A8A96" b={600} a="middle">23:52</Chu><rect x={-74} y={-100} width={148} height={88} rx={14} fill="#2A2E3A" /><Chu x={-62} y={-70} s={18} c="#C8CCD8" b={800}>Mẹ</Chu><Chu x={-62} y={-40} s={20} c="#FFF" b={700}>Về ngay. Bà.</Chu><Quang x={0} y={0} r={240} k={0.35} c="#7A8AC8" /></g>}
    {man === "goi" && <g><circle cy={-60} r={40} fill="#8A9AAA" /><Chu x={0} y={10} s={22} c="#FFF" a="middle" b={700}>Bà ngoại</Chu><Chu x={0} y={40} s={15} c="#C8D8E8" a="middle" b={500}>00:{String(12 + Math.floor(f / 30) % 48).padStart(2, "0")}</Chu><circle cy={130} r={24} fill="#E83A2A" /></g>}
  </g>;
};

/* ---------- CLIP NHỎ (vẽ bên trong màn hình, tỉ lệ dọc 9:16 rộng 540·s, gốc = tâm) ---------- */
/** clip bờ ao: chiều vàng, cây gạo, cô gái trùm khăn đỏ HỞ HAI MẮT đang xoay (quay theo khung) */
export const ClipAo: React.FC<{ x: number; y: number; s?: number; xoay?: boolean }> = ({ x, y, s = 1, xoay = true }) => {
  const f = useCurrentFrame(), g = xoay ? Math.sin(f / 10) * 14 : 0;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-270} y={-480} width={540} height={960} fill="#E89A5A" /><rect x={-270} y={-480} width={540} height={420} fill="#F6C27A" /><circle cx={120} cy={-300} r={70} fill="#FFE2A0" />
    <rect x={-270} y={60} width={540} height={420} fill="#7A9A6A" /><path d="M-270 160 Q0 120 270 170 V480 H-270Z" fill="#6A8AA8" /><path d="M-200 220 q40 -8 80 0 M20 300 q40 -8 80 0 M-120 380 q40 -8 80 0" stroke="#F4F8F8" strokeWidth={4} fill="none" opacity={0.6} />
    <path d="M160 160 Q170 -100 150 -300 L210 -300 Q220 -100 240 160Z" fill="#5A4636" /><path d="M170 -200 Q80 -260 20 -240 M200 -260 Q260 -340 300 -330" stroke="#5A4636" strokeWidth={16} fill="none" strokeLinecap="round" />{vach(9).map((_, i) => <ellipse key={i} cx={40 + ((i * 67) % 240)} cy={-400 + ((i * 41) % 180)} rx={34} ry={20} fill="#5E8A4A" opacity={0.9} />)}
    {/* cô gái trùm khăn đỏ hở mắt, tay dang, xoay */}
    <g transform={`translate(-40 220) rotate(${g}) scale(${1 + Math.abs(Math.sin(f / 10)) * 0.04})`}><path d="M-60 0 L-50 -170 Q0 -190 50 -170 L60 0Z" fill="#C8788A" stroke={L} strokeWidth={3} /><path d="M-50 -160 L-120 -90 M50 -160 L120 -100" stroke="#C8788A" strokeWidth={16} strokeLinecap="round" /><path d="M-50 -160 L-120 -90 M50 -160 L120 -100" stroke={L} strokeWidth={3} fill="none" opacity={0} />
      <path d="M-46 -176 Q-44 -262 0 -266 Q44 -262 46 -176 Q0 -168 -46 -176Z" fill={DO_KHAN} stroke={L} strokeWidth={3} /><path d="M-40 -212 Q0 -206 40 -212 L40 -224 Q0 -230 -40 -224Z" fill="#F0C8A8" /><ellipse cx={-14} cy={-218} rx={5} ry={4} fill={L} /><ellipse cx={14} cy={-218} rx={5} ry={4} fill={L} /><path d="M-46 -176 Q-50 -120 -70 -60 Q0 -40 70 -60 Q50 -120 46 -176 Q0 -166 -46 -176Z" fill={DO_KHAN} stroke={L} strokeWidth={3} /><path d="M-62 -66 Q0 -50 62 -66" stroke={CHI_VANG} strokeWidth={3} fill="none" /></g>
  </g>;
};
/** clip buồng bà (clip thứ hai): đèn vàng, bà ngồi mép giường MẶT NGHIÊNG KHUẤT (bà dặn đừng quay mặt), cháu quỳ, hai tay bà đặt khăn lên đầu cháu; trang: 0..1 trắng xóa */
export const ClipBuong: React.FC<{ x: number; y: number; s?: number; trang?: number; khan?: "tren" | "dau" }> = ({ x, y, s = 1, trang = 0, khan = "tren" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-270} y={-480} width={540} height={960} fill="#6A4A2A" /><rect x={-270} y={-480} width={540} height={620} fill="#9A7A48" /><Quang x={0} y={-300} r={420} k={0.8} c="#FFC46A" /><path d="M0 -480 V-400" stroke="#2A2420" strokeWidth={4} /><path d="M-14 -400 Q-30 -350 0 -340 Q30 -350 14 -400Z" fill="#FFE6A0" stroke="#D8A84A" strokeWidth={2} />
    <rect x={-270} y={140} width={540} height={60} fill={GO} /><rect x={-260} y={126} width={520} height={16} fill="#D8BE84" />
    {/* bà: ngồi mép giường bên trái, đầu nghiêng cúi, chỉ thấy tóc bạc và một bên má */}
    <g transform="translate(-130 100)"><path d="M-70 0 L-60 -170 Q0 -200 60 -170 L70 0Z" fill="#6E4A32" stroke={L} strokeWidth={3} /><g transform="rotate(18)"><circle cx={0} cy={-230} r={46} fill="#D8AC88" stroke={L} strokeWidth={3} /><path d="M-48 -236 Q-44 -290 0 -290 Q44 -290 48 -236 Q0 -250 -48 -236Z" fill="#D8D4CE" stroke={L} strokeWidth={3} /><circle cx={-30} cy={-246} r={20} fill="#D8D4CE" stroke={L} strokeWidth={3} /></g>
      <path d="M50 -150 Q120 -170 170 -120 M50 -150 Q110 -120 170 -110" stroke={L} strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M50 -150 Q120 -170 170 -120 M50 -150 Q110 -120 170 -110" stroke="#6E4A32" strokeWidth={16} fill="none" strokeLinecap="round" /></g>
    {/* cháu quỳ bên phải, tóc nâu, khăn đỏ trên đầu (tren: hai tay bà đang đặt xuống; dau: đã phủ) */}
    <g transform="translate(60 220)"><path d="M-60 0 L-50 -150 Q0 -170 50 -150 L60 0Z" fill="#C8788A" stroke={L} strokeWidth={3} /><circle cy={-200} r={44} fill="#F0C8A8" stroke={L} strokeWidth={3} /><path d="M-46 -208 Q-40 -290 46 -250 L48 -150 Q40 -180 20 -200 Q-40 -200 -46 -208Z" fill="#7A4A2A" stroke={L} strokeWidth={3} />
      <path d={khan === "dau" ? "M-56 -200 Q-54 -270 0 -272 Q54 -270 56 -200 Q64 -140 70 -100 Q0 -84 -70 -100 Q-64 -140 -56 -200Z" : "M-56 -250 Q-50 -300 0 -302 Q50 -300 56 -250 Q30 -236 0 -240 Q-30 -236 -56 -250Z"} fill={DO_KHAN} stroke={L} strokeWidth={3} /></g>
    {trang > 0 && <rect x={-272} y={-482} width={544} height={964} fill="#FFFFFF" opacity={trang} />}
  </g>
);

/* ---------- MÀN HÌNH TOÀN KHUNG: khung điện thoại đen bo tròn ở mép, màn 900×1720 trong (x 90..990, y 100..1820). KHÔNG LOGO. ---------- */
export const KhungMan: React.FC<{ toi?: boolean; children?: React.ReactNode }> = ({ toi = true, children }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0A10" />
    <rect x={40} y={40} width={1000} height={1840} rx={70} fill="#1A1C22" stroke="#3A3C46" strokeWidth={6} />
    <rect x={90} y={100} width={900} height={1720} rx={30} fill={toi ? "#101218" : "#F4F2EE"} />
    <g clipPath="url(#khanPhuManClip)"><defs><clipPath id="khanPhuManClip"><rect x={90} y={100} width={900} height={1720} rx={30} /></clipPath></defs>{children}</g>
    <rect x={440} y={116} width={200} height={34} rx={17} fill="#0A0A10" />
  </g>
);
/** thanh trên: giờ, pin; sáng/tối */
export const ThanhTren: React.FC<{ gio?: string; sang?: boolean }> = ({ gio = "21:47", sang }) => <g><Chu x={130} y={190} s={30} c={sang ? "#1A1A22" : "#FFF"} b={700}>{gio}</Chu><rect x={880} y={166} width={60} height={28} rx={7} fill="none" stroke={sang ? "#1A1A22" : "#FFF"} strokeWidth={4} /><rect x={886} y={172} width={34} height={16} rx={3} fill={sang ? "#1A1A22" : "#FFF"} /><path d="M790 190 l8 -24 M810 190 l8 -24 M830 190 l8 -24" stroke={sang ? "#1A1A22" : "#FFF"} strokeWidth={5} /></g>;
/** số lượt xem định dạng "1,8 Tr", "208 N", "12.400" */
export const soLuot = (n: number) => n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(".", ",").replace(",0", "")} Tr` : n >= 1e3 ? `${Math.round(n / 1e3)} N` : `${n}`;
/** cột nút bên phải clip: tim, bình luận, chia sẻ, với số; gốc = tâm cột */
export const CotNut: React.FC<{ x: number; y: number; tim: string; bl: string; cs: string; s?: number }> = ({ x, y, tim, bl, cs, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#FFF" stroke="none">
    <path d="M0 -20 Q-40 -70 -70 -30 Q-80 10 0 60 Q80 10 70 -30 Q40 -70 0 -20Z" fill="#FF3A5A" /><Chu x={0} y={100} s={28} c="#FFF" b={800} a="middle">{tim}</Chu>
    <g transform="translate(0 190)"><path d="M-60 -40 Q-60 -70 -30 -70 H30 Q60 -70 60 -40 V0 Q60 30 30 30 H-10 L-40 56 V30 Q-60 30 -60 0Z" fill="#FFF" /><Chu x={0} y={94} s={28} c="#FFF" b={800} a="middle">{bl}</Chu></g>
    <g transform="translate(0 380)"><path d="M-60 20 Q-50 -40 20 -40 V-70 L70 -10 L20 50 V20 Q-30 20 -60 50Z" fill="#FFF" /><Chu x={0} y={94} s={28} c="#FFF" b={800} a="middle">{cs}</Chu></g>
  </g>
);
export type BL = [string, string, string];
/** danh sách bình luận cuộn lên (avatar tròn, tên đậm, lời); gốc = góc trên trái; w rộng; toc = px/khung; chui: lời cần tô (câu chửi) đỏ nhạt */
export const BinhLuan: React.FC<{ x: number; y: number; w?: number; ds: BL[]; toc?: number; sang?: boolean; batDau?: number; cao?: number; nhan?: (t: string) => boolean }> = ({ x, y, w = 760, ds, toc = 1.2, sang, batDau = 0, cao = 1200, nhan }) => {
  const f = useCurrentFrame(), H = 118, dy = (f * toc + (batDau || cao - H)) % (ds.length * H), cid = `khanPhuBl${x}${y}`;
  const mau = sang ? "#1A1A22" : "#F2F2F6", phu = sang ? "#6A6A76" : "#B0B0BC";
  return <g transform={`translate(${x} ${y})`}><defs><clipPath id={cid}><rect x={0} y={0} width={w} height={cao} /></clipPath></defs>
    <g clipPath={`url(#${cid})`}>{[...ds, ...ds].map(([ten, loi, mauAv], i) => { const yy = cao - dy + i * H; if (yy < -H || yy > cao + H) return null; const chui = nhan?.(loi); return <g key={i} transform={`translate(0 ${yy})`}>
      <circle cx={34} cy={34} r={30} fill={mauAv} /><circle cx={34} cy={26} r={11} fill="#FFF" opacity={0.6} /><path d="M12 56 Q34 36 56 56" fill="#FFF" opacity={0.6} />
      <Chu x={84} y={30} s={26} c={phu} b={800}>{ten}</Chu><Chu x={84} y={70} s={30} c={chui ? "#FF6A5A" : mau} b={600} w={loi.length > 30 ? w - 100 : undefined}>{loi}</Chu>
    </g>; })}</g>
  </g>;
};

/* ---------- CÂY GẠO: gốc = gốc cây, cao ~1100·s; hoa: hoa đỏ (tháng Ba); truiLa: cành trụi ---------- */
export const CayGao: React.FC<{ x: number; y: number; s?: number; toi?: boolean; hoa?: boolean }> = ({ x, y, s = 1, toi, hoa }) => {
  const f = useCurrentFrame(), than = toi ? "#2A2018" : "#5A4636";
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-90 0 Q-70 -300 -50 -600 Q-40 -900 -80 -1100 L60 -1120 Q80 -900 70 -600 Q80 -300 110 0Z" fill={than} stroke={L} strokeWidth={6} />
    <path d="M-40 -700 Q-200 -820 -340 -860 M-10 -900 Q-120 -1060 -180 -1180 M40 -940 Q180 -1080 260 -1120 M60 -760 Q220 -800 320 -720" stroke={than} strokeWidth={28} fill="none" strokeLinecap="round" />
    {[-500, -350, -200].map((v) => <path key={v} d={`M-60 ${v} q40 16 80 0`} stroke="#3A2A1E" strokeWidth={4} fill="none" />)}{[-560, -420, -280, -140].map((v) => <path key={v} d={`M-70 ${v} l-16 -6 l16 -6 M80 ${v + 40} l16 -6 l-16 -6`} fill="#3A2A1E" />)}
    {vach(18).map((_, i) => { const cx = -380 + ((i * 97) % 720), cy = -1200 + ((i * 53) % 420); return hoa ? <g key={i} transform={`translate(${cx} ${cy})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-12} rx={9} ry={15} fill="#D82A20" stroke="#7A1410" strokeWidth={1.5} transform={`rotate(${r})`} />)}<circle r={5} fill="#F8D040" /></g> : <ellipse key={i} cx={cx + Math.sin(f / 30 + i) * 4} cy={cy} rx={50} ry={28} fill={toi ? "#1E2A20" : ["#5E8A4A", "#4E7A3E", "#6A9A52"][i % 3]} opacity={0.92} />; })}
  </g>;
};
/* ---------- CHÕNG TRE: gốc = giữa chân, rộng 520·s ---------- */
export const ChongTre: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-230, 230].map((c) => <path key={c} d={`M${c} 0 V-160 M${c + 30} -10 V-150`} stroke="#A89050" strokeWidth={14} strokeLinecap="round" />)}
    <rect x={-270} y={-190} width={540} height={34} rx={8} fill="#C8B070" stroke={L} strokeWidth={5} />{vach(14).map((_, i) => <path key={i} d={`M${-250 + i * 38} -190 V-156`} stroke="#9A8448" strokeWidth={3} />)}
  </g>
);
/* ---------- ẢNH THỜ: khung gỗ, ảnh bà cụ mờ (không rõ nét mặt), dải băng đen chéo; gốc = giữa đáy ---------- */
export const AnhTho: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-110} y={-280} width={220} height={280} fill="#3A2414" stroke={L} strokeWidth={5} /><rect x={-92} y={-262} width={184} height={244} fill="#C8C0B0" />
    <g opacity={0.75}><path d="M-60 -18 Q-62 -110 0 -118 Q62 -110 60 -18Z" fill="#5A4A40" /><circle cy={-170} r={42} fill="#B89A80" /><path d="M-46 -178 Q-40 -232 0 -232 Q40 -232 46 -178 Q0 -190 -46 -178Z" fill="#D8D4CE" /><path d="M-30 -160 Q0 -150 30 -160" stroke="#8A6A58" strokeWidth={3} fill="none" opacity={0.5} /></g>
    <path d="M60 -262 L92 -230 M92 -262 L60 -230" stroke="#1A1A1E" strokeWidth={14} />
  </g>
);
/* ---------- LỌ HOA CÚC VÀNG, TRẮNG: gốc = đáy lọ ---------- */
export const HoaCuc: React.FC<{ x: number; y: number; s?: number; trang?: boolean }> = ({ x, y, s = 1, trang }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-30 0 H30 L24 -90 Q0 -100 -24 -90Z" fill="#6A7A9A" stroke={L} strokeWidth={4} />
    {[-28, -10, 8, 26, 0].map((c, i) => <g key={c}><path d={`M${c * 0.4} -96 Q${c} -140 ${c * 1.2} -170`} stroke="#3E6A3A" strokeWidth={4} fill="none" /><g transform={`translate(${c * 1.2} ${-176 - (i % 2) * 10})`}>{vach(8).map((_, k) => <ellipse key={k} cx={0} cy={-12} rx={5} ry={13} fill={trang ? "#F6F4EC" : "#F2C838"} stroke={trang ? "#C8C4B8" : "#C8961E"} strokeWidth={1} transform={`rotate(${k * 45})`} />)}<circle r={6} fill={trang ? "#E8D060" : "#B86A1E"} /></g></g>)}
  </g>
);
/* ---------- CỬA SỔ PHÒNG TRỌ đêm Hà Nội: khung nhôm, ngoài là tường nhà bên, dây điện, đèn phố; gốc = góc trên trái, rộng w cao h ---------- */
export const CuaSoTro: React.FC<{ x: number; y: number; w?: number; h?: number; g?: "dem" | "toi" | "sang" }> = ({ x, y, w = 360, h = 420, g = "dem" }) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <rect x={0} y={0} width={w} height={h} fill={g === "sang" ? "#C8DCE8" : g === "toi" ? "#2A2E48" : "#141A30"} stroke={L} strokeWidth={6} />
    {g !== "sang" && <g><rect x={20} y={h * 0.35} width={w - 40} height={h * 0.65} fill="#1E2238" /><rect x={60} y={h * 0.5} width={50} height={60} fill="#F2C860" opacity={0.8} /><rect x={w - 120} y={h * 0.44} width={46} height={56} fill="#E8B050" opacity={0.6} /><path d={`M0 ${h * 0.2} Q${w / 2} ${h * 0.3} ${w} ${h * 0.18}`} stroke="#0A0A14" strokeWidth={4} fill="none" /><circle cx={w * 0.78} cy={h * 0.3} r={16} fill="#FFE0A0" opacity={0.9} /><Quang x={w * 0.78} y={h * 0.3} r={120} k={0.5} c="#FFD080" /></g>}
    {g === "sang" && <g><rect x={20} y={h * 0.4} width={w - 40} height={h * 0.6} fill="#9AA8B0" /><rect x={60} y={h * 0.52} width={50} height={60} fill="#5A6A80" /></g>}
    <path d={`M${w / 2} 0 V${h} M0 ${h / 2} H${w}`} stroke="#8A8A92" strokeWidth={10} /><rect x={0} y={0} width={w} height={h} fill="none" stroke="#9A9AA2" strokeWidth={14} />
  </g>
);
