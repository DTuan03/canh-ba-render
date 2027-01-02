import React from "react";
import { useCurrentFrame } from "remotion";
import { BoMoi, Chieu, Chu, DaiToi, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas } from "./NhaMaChung";
import { XeBanTai } from "./BangNgheChung";
import { XeMay } from "./DoiTienChung";
import { DayDen, DenLong } from "./NuocGiengChung";
import { L, useUid, vach, XANH_CN, XANH_CN_D, type P2 } from "./CuoiAmNguoi";

/* Đồ vật dùng chung tập "Em gái mất năm hai mươi tuổi, thầy bảo em đòi lấy chồng, nhà tôi làm đám cưới âm". Gốc tọa độ ghi ở từng món.
 * ẢNH NGẤN (ảnh màu thẻ phóng to: cô gái tóc buộc cười, áo khoác xanh) · ẢNH THẠO (trai tóc húi cua, áo sơ mi trắng, mặt hiền) · ÁO KHOÁC CÔNG NHÂN XANH gấp vuông.
 * HÌNH NHÂN GIẤY cô dâu (áo dài đỏ, khăn vấn đỏ) và chú rể (áo dài xanh lam, khăn xếp), đứng trên đế giấy hồng, mặt vẽ hiền, không que cắm, không chỉ.
 * MÂM CƯỚI đồng: cơi trầu cau, đĩa bánh phu thê xanh, đôi nến đỏ. HOA GIẤY ĐÔI CHIM đỏ cắt dán vách (không chữ Hán).
 * ĐIỆN THOẠI giao diện nhắn tin tự vẽ (thanh xanh, bong bóng trắng, không logo). MŨ BẢO HIỂM CŨ nửa đầu. BÁT NƯỚC sứ trắng.
 * Bảng màu tập: nhà Xuyên xanh rêu tường vôi, đèn thờ đỏ trong đêm lam; điện thầy đá xám, vàng đồng; đêm cưới đỏ đèn lồng, vàng nến, áo vàng nhạt giữa. */
export { BoMoi, Chieu, Chu, DaiToi, DayDen, DenLong, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas, XeBanTai, XeMay };
export const FONT = "Be Vietnam Pro, sans-serif";

/* ---------- ảnh thờ ---------- */
/** ẢNH NGẤN: gốc = tâm khung, cao ~240·s. Khung gỗ nâu viền vàng, ảnh màu: tóc buộc, áo khoác xanh, cười. den: dải băng đen chéo góc (ảnh thờ) */
export const AnhNgan: React.FC<{ x: number; y: number; s?: number; r?: number; den?: boolean }> = ({ x, y, s = 1, r = 0, den = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-90} y={-120} width={180} height={240} rx={6} fill="#6A3A1E" stroke={L} strokeWidth={5} /><rect x={-76} y={-106} width={152} height={212} fill="#BFD4E4" stroke="#C8A050" strokeWidth={4} />
    <path d="M-60 106 Q-58 40 0 34 Q58 40 60 106Z" fill={XANH_CN} stroke={L} strokeWidth={3} /><path d="M-14 38 L0 58 L14 38" stroke={XANH_CN_D} strokeWidth={4} fill="none" /><rect x={14} y={62} width={16} height={11} fill="#F2F4F6" />
    <path d="M22 -66 Q60 -54 52 6 Q48 16 40 20 Q46 -20 30 -52Z" fill="#2A1E1E" stroke={L} strokeWidth={2.5} />
    <rect x={-10} y={14} width={20} height={20} fill="#EAC2A0" /><ellipse cx={0} cy={-18} rx={38} ry={42} fill="#EAC2A0" stroke={L} strokeWidth={3} />
    <path d="M-40 -16 Q-44 -64 0 -64 Q44 -64 40 -16 Q30 -44 0 -46 Q-30 -44 -40 -16Z" fill="#2A1E1E" stroke={L} strokeWidth={2.5} /><circle cx={22} cy={-60} r={6} fill="#E84A6A" />
    <path d="M-20 -22 Q-14 -28 -8 -22 M8 -22 Q14 -28 20 -22" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" /><path d="M-14 0 Q0 12 14 0" stroke={L} strokeWidth={3} fill="#C8505A" /><ellipse cx={-24} cy={-6} rx={7} ry={4} fill="#F2A0A0" opacity={0.5} /><ellipse cx={24} cy={-6} rx={7} ry={4} fill="#F2A0A0" opacity={0.5} />
    {den && <path d="M40 -120 L90 -120 L90 -70Z" fill="#1A1A1E" />}
  </g>
);
/** ẢNH THẠO: gốc = tâm khung, cao ~240·s. Trai hai mươi ba, tóc húi cua, áo sơ mi trắng, mặt hiền, mỉm cười nhẹ */
export const AnhThao: React.FC<{ x: number; y: number; s?: number; r?: number; den?: boolean }> = ({ x, y, s = 1, r = 0, den = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-90} y={-120} width={180} height={240} rx={6} fill="#4A2A16" stroke={L} strokeWidth={5} /><rect x={-76} y={-106} width={152} height={212} fill="#D8DCE4" stroke="#C8A050" strokeWidth={4} />
    <path d="M-64 106 Q-62 40 0 34 Q62 40 64 106Z" fill="#F4F4F0" stroke={L} strokeWidth={3} /><path d="M-16 38 L0 62 L16 38" stroke="#C8C8C0" strokeWidth={4} fill="none" />
    <rect x={-11} y={14} width={22} height={22} fill="#C8946C" /><ellipse cx={0} cy={-16} rx={40} ry={44} fill="#C8946C" stroke={L} strokeWidth={3} />
    <path d="M-40 -26 Q-42 -62 0 -62 Q42 -62 40 -26 Q36 -48 0 -50 Q-36 -48 -40 -26Z" fill="#1A1618" stroke={L} strokeWidth={2.5} />{vach(9).map((_, i) => <path key={i} d={`M${-32 + i * 8} -54 v-6`} stroke="#3A3438" strokeWidth={2} />)}
    <path d="M-22 -24 H-8 M8 -24 H22" stroke={L} strokeWidth={3} strokeLinecap="round" /><circle cx={-15} cy={-16} r={3.4} fill={L} /><circle cx={15} cy={-16} r={3.4} fill={L} /><path d="M-12 8 Q0 14 12 8" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" />
    {den && <path d="M40 -120 L90 -120 L90 -70Z" fill="#1A1A1E" />}
  </g>
);
/** áo khoác công nhân xanh GẤP VUÔNG: gốc = giữa đáy, rộng ~200·s */
export const AoGap: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-100 0 V-60 Q-100 -74 -86 -74 H86 Q100 -74 100 -60 V0Z" fill={XANH_CN} stroke={L} strokeWidth={4} /><path d="M-100 -30 H100" stroke={XANH_CN_D} strokeWidth={3} />
    <path d="M-30 -74 L0 -52 L30 -74" fill={XANH_CN_D} stroke={L} strokeWidth={3} /><path d="M0 -52 V0" stroke="#D8E0E8" strokeWidth={3} /><rect x={30} y={-46} width={22} height={14} fill="#F2F4F6" stroke={L} strokeWidth={1.6} />
  </g>
);
/** áo khoác đắp trên vai người ngồi gục (điềm 1): gốc = giữa vai, rộng ~260·s; vẽ đè lên người */
export const AoDap: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-130 10 Q-120 -40 -40 -50 Q0 -60 40 -50 Q120 -40 130 10 L150 150 Q60 172 0 160 Q-60 172 -150 150Z" fill={XANH_CN} stroke={L} strokeWidth={5} />
    <path d="M-40 -50 Q0 -20 40 -50" stroke={XANH_CN_D} strokeWidth={6} fill="none" /><path d="M-128 20 Q-140 90 -146 146 M128 20 Q140 90 146 146" stroke={XANH_CN_D} strokeWidth={5} fill="none" />
    <rect x={50} y={0} width={30} height={20} rx={2} fill="#F2F4F6" stroke={L} strokeWidth={2} /><path d="M-90 110 Q0 126 90 110" stroke={XANH_CN_D} strokeWidth={4} fill="none" />
  </g>
);

/* ---------- hình nhân giấy ---------- */
/** HÌNH NHÂN GIẤY đứng trên đế giấy hồng: gốc = giữa đáy đế, cao ~330·s. re: chú rể (áo dài lam, khăn xếp) · không: cô dâu (áo dài đỏ, khăn vấn đỏ) */
export const HinhNhan: React.FC<{ x: number; y: number; s?: number; re?: boolean; r?: number }> = ({ x, y, s = 1, re, r = 0 }) => {
  const ao = re ? "#3A62A8" : "#D0282E", aoD = re ? "#28467A" : "#961A1E", khan = re ? "#2A4A8A" : "#C8202A";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <path d="M-70 0 L-60 -30 H60 L70 0Z" fill="#F2A8B8" stroke={L} strokeWidth={4} /><path d="M-60 -16 H60" stroke="#E0789A" strokeWidth={3} />
      <path d="M-56 -30 L-40 -200 Q0 -214 40 -200 L56 -30Z" fill={ao} stroke={L} strokeWidth={4} /><path d="M0 -200 V-30" stroke={aoD} strokeWidth={4} />
      <path d="M-40 -200 Q-80 -150 -74 -90 L-56 -92 Q-58 -140 -34 -176Z M40 -200 Q80 -150 74 -90 L56 -92 Q58 -140 34 -176Z" fill={ao} stroke={L} strokeWidth={3.4} />
      {vach(4).map((_, i) => <g key={i} transform={`translate(${-24 + (i % 2) * 48} ${-150 + Math.floor(i / 2) * 60})`}><circle r={7} fill="#F2C84A" stroke={L} strokeWidth={1.4} /><circle r={2.6} fill={aoD} /></g>)}
      <path d="M-26 -30 V-40 H26 V-30" fill="#F4F0E4" stroke={L} strokeWidth={3} />
      <rect x={-8} y={-224} width={16} height={22} fill="#F6E6D2" stroke={L} strokeWidth={2.4} /><ellipse cx={0} cy={-258} rx={30} ry={34} fill="#F6E6D2" stroke={L} strokeWidth={3} />
      <path d="M-14 -262 Q-9 -266 -4 -262 M4 -262 Q9 -266 14 -262" stroke={L} strokeWidth={2.4} fill="none" strokeLinecap="round" /><path d="M-6 -242 Q0 -238 6 -242" stroke="#C8323A" strokeWidth={3} fill="none" strokeLinecap="round" /><ellipse cx={-17} cy={-250} rx={6} ry={3.4} fill="#F4A0A8" opacity={0.7} /><ellipse cx={17} cy={-250} rx={6} ry={3.4} fill="#F4A0A8" opacity={0.7} />
      {re ? <g><path d="M-32 -270 Q-34 -300 0 -302 Q34 -300 32 -270 Q0 -284 -32 -270Z" fill={khan} stroke={L} strokeWidth={3} />{[0, 1, 2].map((i) => <path key={i} d={`M-30 ${-276 - i * 8} Q0 ${-290 - i * 8} 30 ${-276 - i * 8}`} stroke="#4A6AAA" strokeWidth={2.4} fill="none" />)}</g>
        : <g><path d="M-36 -266 Q-40 -306 0 -308 Q40 -306 36 -266 Q0 -286 -36 -266Z" fill={khan} stroke={L} strokeWidth={3} />{[0, 1].map((i) => <path key={i} d={`M-34 ${-276 - i * 10} Q0 ${-294 - i * 10} 34 ${-276 - i * 10}`} stroke="#F2C84A" strokeWidth={2.6} fill="none" />)}<path d="M-30 -232 Q-36 -260 -30 -270 M30 -232 Q36 -260 30 -270" stroke="#2A1E1E" strokeWidth={5} fill="none" /></g>}
    </g>
  );
};

/* ---------- mâm cưới ---------- */
/** MÂM CƯỚI ĐỒNG (nhìn chếch từ trên): gốc = tâm mâm, rộng ~640·s. Hai ảnh dựng cạnh nhau ở sau, hai hình nhân hai bên, cơi trầu, bánh phu thê, đôi nến đỏ.
 *  anh: hiện hai ảnh · hinh: hiện hai hình nhân · nen: nến cháy */
export const MamCuoi: React.FC<{ x: number; y: number; s?: number; anh?: boolean; hinh?: boolean; nen?: boolean }> = ({ x, y, s = 1, anh = true, hinh = true, nen = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cx={0} cy={30} rx={330} ry={84} fill="#000" opacity={0.28} />
      <ellipse rx={320} ry={92} fill="#C8962E" stroke={L} strokeWidth={6} /><ellipse rx={290} ry={78} fill="#E0B048" stroke="#A8761E" strokeWidth={3} /><path d="M-320 0 Q-320 24 -300 34 Q0 120 300 34 Q320 24 320 0" fill="#A8761E" stroke={L} strokeWidth={5} />
      {anh && <g><AnhNgan x={-80} y={-150} s={0.72} r={-3} /><AnhThao x={80} y={-150} s={0.72} r={3} /></g>}
      {hinh && <g><HinhNhan x={-230} y={10} s={0.62} /><HinhNhan x={230} y={10} s={0.62} re /></g>}
      {/* cơi trầu cau */}<g transform="translate(-110 20)"><ellipse rx={56} ry={18} fill="#B8742E" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <ellipse key={i} cx={-30 + i * 14} cy={-8 - (i % 2) * 6} rx={16} ry={9} fill="#3E7A3A" stroke={L} strokeWidth={2} />)}{[-12, 10].map((c) => <circle key={c} cx={c} cy={-20} r={10} fill="#7A9A3A" stroke={L} strokeWidth={2} />)}</g>
      {/* bánh phu thê xanh lá dong buộc lạt đỏ */}<g transform="translate(110 20)">{[[-26, 0], [26, 0], [0, -22]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><rect x={-22} y={-22} width={44} height={36} rx={6} fill="#4A8A3A" stroke={L} strokeWidth={2.4} /><path d="M0 -22 V14 M-22 -4 H22" stroke="#D8282A" strokeWidth={3} /></g>)}</g>
      {/* đôi nến đỏ */}{[-170, 170].map((c, i) => <g key={c} transform={`translate(${c} -20)`}><rect x={-10} y={-80} width={20} height={80} fill="#D8202A" stroke={L} strokeWidth={3} /><rect x={-16} y={-4} width={32} height={10} fill="#C8962E" stroke={L} strokeWidth={2} />{nen && <g><Quang x={0} y={-96} r={70} k={0.8} c="#FFD27A" /><path d={`M0 -82 Q${-8 + Math.sin(f / 4 + i) * 2} -96 0 -116 Q8 -96 0 -82Z`} fill="#FFC040" /></g>}</g>)}
    </g>
  );
};
/** HOA GIẤY ĐÔI CHIM đỏ cắt dán vách (thay chữ song hỷ, không chữ Hán): gốc = tâm, rộng ~260·s */
export const HoaGiay: React.FC<{ x: number; y: number; s?: number; mo?: number }> = ({ x, y, s = 1, mo = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={mo} strokeLinejoin="round">
    <circle r={124} fill="#D8202A" stroke="#8A1014" strokeWidth={4} /><circle r={104} fill="none" stroke="#F4D8A8" strokeWidth={4} strokeDasharray="10 8" />
    {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><path d="M10 40 Q30 -10 70 -20 Q60 -50 30 -60 Q70 -70 86 -30 Q100 0 80 30 Q60 50 10 40Z" fill="#F6E2B8" /><circle cx={62} cy={-28} r={5} fill="#D8202A" /><path d="M20 56 Q40 70 60 60" stroke="#F6E2B8" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
    <path d="M0 -6 C-14 -26 -36 -10 0 22 C36 -10 14 -26 0 -6Z" fill="#F6E2B8" />
    {vach(12).map((_, i) => <circle key={i} cx={Math.cos((i / 12) * Math.PI * 2) * 116} cy={Math.sin((i / 12) * Math.PI * 2) * 116} r={7} fill="#F6E2B8" />)}
  </g>
);

/* ---------- điện thoại, tin nhắn ---------- */
/** khung điện thoại (dọc): gốc = tâm, màn 300×560·s. children vẽ trong màn (gốc = góc trên trái màn, 300×560) */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; vo?: string; children?: React.ReactNode; sang?: number }> = ({ x, y, s = 1, r = 0, vo = "#1E2026", children, sang = 0.5 }) => {
  const id = useUid();
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <Quang x={0} y={0} r={420} k={sang} c="#CFE4FF" />
      <rect x={-168} y={-318} width={336} height={636} rx={40} fill={vo} stroke={L} strokeWidth={6} />
      <defs><clipPath id={id}><rect x={-150} y={-280} width={300} height={560} rx={8} /></clipPath></defs>
      <g clipPath={`url(#${id})`}><rect x={-150} y={-280} width={300} height={560} fill="#EEF2F6" /><g transform="translate(-150 -280)">{children}</g></g>
      <rect x={-40} y={-304} width={80} height={12} rx={6} fill="#0E1014" />
    </g>
  );
};
/** màn hình nhắn tin (300×560): thanh xanh tên "Thầy Triển", bong bóng tin dài. gai: bản gửi nhà gái ("Nhà trai…") hay nhà trai ("Nhà gái…"). sang: tô vàng chữ "không nấy đồng nào" */
export const TinNhan: React.FC<{ gai?: boolean; sang?: number; gio?: string }> = ({ gai = true, sang = 0, gio = "21:47" }) => {
  const dong: string[] = ["Chào cháu, thầy Triển đây.", "Lễ cưới cho hai cháu thầy lo", "chu đáo rồi; cháu yên tâm.", `${gai ? "Nhà trai" : "Nhà gái"} người ta thương cháu,`, "không nấy đồng nào, nhà mình", "chỉ lo lễ; ba mươi triệu, cháu", "mang lên điện trước rằm."];
  return (
    <g>
      <rect width={300} height={70} fill="#2A7AD8" /><path d="M18 44 l12 -12 m-12 12 l12 12" stroke="#FFF" strokeWidth={4} strokeLinecap="round" fill="none" />
      <circle cx={62} cy={36} r={18} fill="#E8D8B8" stroke="#FFF" strokeWidth={2} /><path d="M50 46 Q62 30 74 46" fill="#5A4A3A" /><Chu x={90} y={34} s={19} c="#FFF" b={800} w={190}>Thầy Triển</Chu><Chu x={90} y={56} s={13} c="#D8E8FA">Truy cập 5 phút trước</Chu>
      <Chu x={150} y={100} s={13} c="#8A94A4" a="middle">{gio}</Chu>
      <rect x={14} y={114} width={262} height={dong.length * 30 + 28} rx={14} fill="#FFF" stroke="#D0D8E2" strokeWidth={2} />
      {sang > 0 && <g><rect x={22} y={240} width={168} height={26} rx={4} fill="#FFE04A" opacity={sang * 0.8} /><ellipse cx={106} cy={253} rx={96} ry={22} fill="none" stroke="#E0282A" strokeWidth={3.5} /></g>}
      {dong.map((t, i) => <Chu key={i} x={26} y={138 + i * 30} s={16} c="#1E2430" w={250}>{t}</Chu>)}
      <rect x={0} y={500} width={300} height={60} fill="#FFF" /><rect x={14} y={512} width={230} height={36} rx={18} fill="#EEF2F6" /><Chu x={30} y={536} s={14} c="#9AA4B2">Tin nhắn</Chu><circle cx={270} cy={530} r={16} fill="#2A7AD8" />
    </g>
  );
};
/** màn gọi video: mặt Ngấn cười, áo khoác xanh, nền cổng khu công nghiệp chiều; khung nhỏ góc là mặt mẹ. chu: dòng phụ đề nhỏ */
export const GoiVideo: React.FC = () => {
  const f = useCurrentFrame(), cuoi = Math.sin(f / 10) > -0.2;
  return (
    <g>
      <rect width={300} height={560} fill="#F2B878" /><rect y={300} width={300} height={260} fill="#8A8A86" /><rect x={20} y={150} width={260} height={150} fill="#D8D2C4" stroke={L} strokeWidth={3} />{vach(6).map((_, i) => <path key={i} d={`M${40 + i * 40} 160 V300`} stroke="#A8A294" strokeWidth={3} />)}
      <g transform="translate(150 520) scale(1.5)"><path d="M-80 30 Q-78 -50 0 -60 Q78 -50 80 30Z" fill={XANH_CN} stroke={L} strokeWidth={3} /><path d="M-20 -58 L0 -36 L20 -58" stroke={XANH_CN_D} strokeWidth={4} fill="none" />
        <path d="M30 -200 Q70 -186 60 -120 Q56 -110 48 -104 Q52 -150 38 -184Z" fill="#2A1E1E" stroke={L} strokeWidth={2.5} /><rect x={-12} y={-90} width={24} height={30} fill="#EAC2A0" /><ellipse cx={0} cy={-130} rx={46} ry={52} fill="#EAC2A0" stroke={L} strokeWidth={3} />
        <path d="M-48 -126 Q-52 -186 0 -186 Q52 -186 48 -126 Q36 -160 0 -162 Q-36 -160 -48 -126Z" fill="#2A1E1E" stroke={L} strokeWidth={2.5} /><circle cx={30} cy={-180} r={7} fill="#E84A6A" />
        <path d="M-26 -134 Q-18 -142 -10 -134 M10 -134 Q18 -142 26 -134" stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" />{cuoi ? <path d="M-16 -110 Q0 -94 16 -110Z" fill="#C8505A" stroke={L} strokeWidth={2.6} /> : <ellipse cx={0} cy={-106} rx={10} ry={7} fill="#7A2A30" stroke={L} strokeWidth={2.6} />}<ellipse cx={-30} cy={-114} rx={8} ry={5} fill="#F2A0A0" opacity={0.5} /><ellipse cx={30} cy={-114} rx={8} ry={5} fill="#F2A0A0" opacity={0.5} /></g>
      <rect x={200} y={20} width={84} height={120} rx={10} fill="#3A3A44" stroke="#FFF" strokeWidth={3} /><ellipse cx={242} cy={74} rx={22} ry={26} fill="#D6A47E" /><path d="M220 70 Q222 44 242 44 Q262 44 264 70 Q252 56 242 56 Q232 56 220 70Z" fill="#4A4448" /><path d="M214 140 Q242 100 270 140Z" fill="#7A8A66" />
      <Chu x={20} y={46} s={18} c="#FFF" b={800}>Ngấn</Chu><Chu x={20} y={70} s={14} c="#FFF">03:12</Chu>
      {[[70, "#E84A4A"], [150, "#FFFFFF"], [230, "#4A5A6A"]].map(([c, m], i) => <circle key={i} cx={c as number} cy={490} r={24} fill={m as string} opacity={0.85} stroke={L} strokeWidth={2} />)}
    </g>
  );
};

/* ---------- đồ lẻ ---------- */
/** MŨ BẢO HIỂM CŨ nửa đầu màu đỏ bạc, quai đen thõng: gốc = chỗ tay cầm (quai), rộng ~120·s */
export const MuBaoHiem: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-6 0 Q-20 40 -40 56 M6 0 Q20 40 40 56" stroke="#1A1A1E" strokeWidth={5} fill="none" />
    <path d="M-62 60 Q-64 0 0 -6 Q64 0 62 60Z" fill="#B8403A" stroke={L} strokeWidth={4} /><path d="M-62 60 H62" stroke="#1A1A1E" strokeWidth={7} /><path d="M-40 18 Q-10 6 20 12" stroke="#E8A8A0" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
    <path d="M10 30 l14 -6 M-30 40 l10 -12" stroke="#7A2A26" strokeWidth={3} />
  </g>
);
/** BÁT NƯỚC sứ trắng viền xanh: gốc = đáy bát, rộng ~120·s. khoi: bó mồi vừa nhúng, khói trắng mỏng bốc lên */
export const BatNuoc: React.FC<{ x: number; y: number; s?: number; khoi?: number }> = ({ x, y, s = 1, khoi = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-60 -40 Q-56 0 -20 4 H20 Q56 0 60 -40Z" fill="#F4F4F0" stroke={L} strokeWidth={4} /><ellipse cx={0} cy={-40} rx={60} ry={14} fill="#9AC0D8" stroke={L} strokeWidth={4} /><path d="M-56 -30 Q0 -18 56 -30" stroke="#3A6AA8" strokeWidth={3} fill="none" />
      {khoi > 0 && vach(4).map((_, i) => <path key={i} d={`M${-20 + i * 14} -44 q${Math.sin(f / 9 + i) * 18} -70 ${Math.sin(f / 13 + i) * 10} -160`} stroke="#F0F0F4" strokeWidth={6} fill="none" opacity={khoi * 0.5} strokeLinecap="round" />)}
    </g>
  );
};
/** bó mồi đã tắt (que đen, khói mảnh): gốc = tay cầm, cán đi xuống */
export const MoiTat: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-8 0 L-10 -90 M0 0 V-96 M8 0 L10 -90" stroke="#3A2A1E" strokeWidth={6} strokeLinecap="round" /><path d="M-14 -88 Q0 -110 14 -88" stroke="#1A1414" strokeWidth={10} fill="none" />{vach(3).map((_, i) => <path key={i} d={`M${-6 + i * 6} -104 q${Math.sin(f / 10 + i) * 14} -60 ${Math.sin(f / 14 + i) * 6} -140`} stroke="#E8E8EC" strokeWidth={4} fill="none" opacity={0.35} />)}<path d="M-12 0 H12 V60 H-12Z" fill="#C8A060" stroke={L} strokeWidth={3} /></g>;
};
/** phong bì tiền dày (trắng, mép lộ tiền polymer xanh hồng): gốc = tâm, rộng 220·s */
export const PhongBiTien: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean }> = ({ x, y, s = 1, r = 0, mo }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    {mo && vach(5).map((_, i) => <rect key={i} x={-92 + i * 6} y={-62 - i * 4} width={170} height={84} rx={4} fill={i % 2 ? "#3AA0B8" : "#E07AA0"} stroke={L} strokeWidth={2} />)}
    <rect x={-110} y={-60} width={220} height={120} rx={6} fill="#F6F2E8" stroke={L} strokeWidth={4} /><path d="M-110 -60 L0 4 L110 -60" stroke="#C8C0B0" strokeWidth={3} fill="none" />
  </g>
);
/** xấp tiền polymer (đang đếm): gốc = tâm, rộng 170·s */
export const XapTien: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 6 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{vach(n).map((_, i) => <g key={i} transform={`translate(${i * 3} ${-i * 3}) rotate(${(r01(i, 3) - 0.5) * 8})`}><rect x={-85} y={-40} width={170} height={80} rx={4} fill={i % 2 ? "#3AA0B8" : "#E07AA0"} stroke={L} strokeWidth={2.4} /><circle cx={40} cy={0} r={18} fill="#FFF" opacity={0.35} /><path d="M-70 -26 H0" stroke="#FFF" strokeWidth={3} opacity={0.5} /></g>)}</g>
);
/** xe đạp điện của Ngấn (nhìn ngang, đầu xe phải): gốc = giữa hai bánh trên đất, dài ~420·s */
export const XeDien: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    {[-150, 150].map((c) => <g key={c}><circle cx={c} cy={-60} r={60} fill="#1A1A1E" stroke={L} strokeWidth={5} /><circle cx={c} cy={-60} r={40} fill="#C8CCD2" stroke={L} strokeWidth={3} /><circle cx={c} cy={-60} r={8} fill="#3A3A40" /></g>)}
    <path d="M-150 -60 L-60 -150 H80 L150 -60" stroke={L} strokeWidth={12} fill="none" /><path d="M-170 -160 Q-60 -200 60 -170 L70 -130 Q-60 -120 -170 -130Z" fill="#E86A8A" stroke={L} strokeWidth={4} />
    <path d="M90 -170 L120 -280 L170 -290" stroke={L} strokeWidth={10} fill="none" /><rect x={-140} y={-196} width={120} height={20} rx={8} fill="#2A2A30" stroke={L} strokeWidth={3} /><rect x={110} y={-250} width={60} height={50} rx={6} fill="#5A3A2A" stroke={L} strokeWidth={3} />
  </g>
);
/** đôi hài giấy đỏ: gốc = giữa, rộng ~150·s */
export const HaiGiay: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{[-40, 40].map((c) => <g key={c} transform={`translate(${c} 0)`}><path d="M-30 0 Q-34 -26 -10 -30 Q30 -34 34 0Z" fill="#D8202A" stroke={L} strokeWidth={3} /><path d="M-20 -12 Q0 -22 22 -12" stroke="#F2C84A" strokeWidth={3} fill="none" /></g>)}</g>;
/** thỏi son (nắp vàng, son đỏ) + gương tròn nhỏ: gốc = giữa, rộng ~200·s */
export const SonGuong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <g transform="translate(-50 0) rotate(-20)"><rect x={-10} y={-40} width={20} height={40} fill="#E0B048" stroke={L} strokeWidth={3} /><path d="M-8 -40 V-58 Q0 -66 8 -54 V-40Z" fill="#D8202A" stroke={L} strokeWidth={3} /></g>
    <g transform="translate(50 -20)"><circle r={44} fill="#C8A060" stroke={L} strokeWidth={4} /><circle r={34} fill="#C8DCE8" /><path d="M-20 -14 L6 -24" stroke="#FFF" strokeWidth={5} strokeLinecap="round" opacity={0.7} /></g>
  </g>
);
/** áo cưới giấy đỏ trải phẳng (áo dài mã): gốc = tâm, cao ~420·s */
export const AoGiay: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-60 -200 L-150 -120 L-120 -80 L-70 -120 L-80 200 H80 L70 -120 L120 -80 L150 -120 L60 -200 Q0 -170 -60 -200Z" fill="#D0282E" stroke={L} strokeWidth={5} />
    <path d="M0 -180 V200" stroke="#961A1E" strokeWidth={4} /><path d="M-60 -200 Q0 -150 60 -200" stroke="#F2C84A" strokeWidth={5} fill="none" />
    {vach(6).map((_, i) => <g key={i} transform={`translate(${(i % 2 ? 40 : -40)} ${-100 + Math.floor(i / 2) * 90})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-8} rx={5} ry={9} fill="#F2C84A" transform={`rotate(${a})`} />)}<circle r={4} fill="#961A1E" /></g>)}
    <path d="M-80 200 H80" stroke="#F2C84A" strokeWidth={6} />
  </g>
);
/** túi ni lông đen mở miệng (trên nóc tủ), trống không: gốc = đáy, rộng ~180·s */
export const TuiNilon: React.FC<{ x: number; y: number; s?: number; trong?: boolean }> = ({ x, y, s = 1, trong = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d={trong ? "M-90 0 Q-100 -40 -80 -60 Q-60 -40 -40 -66 Q0 -30 40 -70 Q60 -40 84 -58 Q100 -30 90 0Z" : "M-90 0 Q-110 -90 -60 -130 Q0 -150 60 -130 Q110 -90 90 0Z"} fill="#2A2A30" stroke={L} strokeWidth={4} />
    <path d="M-60 -20 Q-30 -40 0 -24 M20 -30 Q50 -44 70 -24" stroke="#5A5A66" strokeWidth={3} fill="none" />{trong && <path d="M-80 -60 Q-90 -90 -70 -100 M84 -58 Q100 -86 86 -100" stroke="#2A2A30" strokeWidth={8} fill="none" strokeLinecap="round" />}
  </g>
);
/** gói chè (giấy báo gói, buộc dây) : gốc = tâm, rộng ~110·s */
export const GoiChe: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-55} y={-40} width={110} height={80} rx={6} fill="#4A7A3A" stroke={L} strokeWidth={3} /><rect x={-40} y={-20} width={80} height={40} fill="#F2E8C8" stroke={L} strokeWidth={2} /><Chu x={0} y={7} s={18} c="#3A5A2A" a="middle" b={800}>CHÈ THÁI</Chu><path d="M0 -40 V40" stroke="#C83A2A" strokeWidth={3} /></g>;
/** sớ đỏ cuộn mở (thầy đọc): gốc = tâm, rộng ~260·s */
export const SoDo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-130} y={-80} width={260} height={160} fill="#E8D08A" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M${-110 + i * 40} -62 V62`} stroke="#8A2A1E" strokeWidth={5} strokeDasharray="10 8" />)}{[-140, 140].map((c) => <rect key={c} x={c - 10} y={-90} width={20} height={180} rx={8} fill="#B8242A" stroke={L} strokeWidth={3} />)}</g>;
/** đàn nguyệt cung văn ôm: gốc = tâm bầu đàn */
export const DanNguyet: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><circle r={60} fill="#B8742E" stroke={L} strokeWidth={5} /><circle r={14} fill="#3A2210" /><rect x={-10} y={-260} width={20} height={210} fill="#6A3A1A" stroke={L} strokeWidth={4} /><path d="M-4 -250 V40 M4 -250 V40" stroke="#E8E2D2" strokeWidth={1.6} /></g>;
/** sàn gạch hoa (nhà ống, điện thầy): từ y xuống, mau/vach màu */
export const SanGach: React.FC<{ y: number; mau: string; vach_?: string; nghieng?: number }> = ({ y, mau, vach_ = "#000", nghieng = 300 }) => (
  <g><path d={`M-300 ${y} H1380 V2400 H-300Z`} fill={mau} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${y + 30 + i * i * 8} H1380`} stroke={vach_} strokeOpacity={0.14} strokeWidth={4} />)}{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 130} ${y} L${-300 + (i - 7) * nghieng + 540 + 300} 2400`} stroke={vach_} strokeOpacity={0.12} strokeWidth={4} />)}</g>
);
/** đèn tuýp trắng gắn tường: gốc = tâm, sang = độ sáng */
export const DenTuyp: React.FC<{ x: number; y: number; s?: number; sang?: number }> = ({ x, y, s = 1, sang = 0.6 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={30} r={520} k={sang} c="#E8F4FF" /><rect x={-130} y={-10} width={260} height={20} rx={10} fill="#F6FAFF" stroke={L} strokeWidth={4} /><rect x={-140} y={-16} width={280} height={10} fill="#C8CCD2" stroke={L} strokeWidth={3} /></g>;
export type { P2 };
