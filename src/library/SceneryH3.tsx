import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { FONT } from "./Overlays";
import { Glow } from "./Scenery12";

/* H3 "Đồng nữ mười bảy tuổi phát trực tiếp hầu đồng": thị trấn ven sông Hưng Yên, BÂY GIỜ.
 * Phòng điện dựng trên tầng hai nhà ống để phát trực tiếp: hoành phi, màn che đỏ thêu, ban thờ sơn son ba cấp,
 * nến điện, đèn nháy, hoa giả, mã chuyển khoản dán tường, cửa sổ kính tối, chiếu hoa; đèn vòng, điện thoại trên chân đứng, laptop.
 * Lớp tiền cảnh: khung điện thoại + giao diện phát trực tiếp TỰ VẼ (không logo, không tên nền tảng nào).
 * Mọi tên cảnh, tên món có tiền tố h3 để không đụng các đề khác. Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/* quầng sáng màu tùy ý (đèn vòng trắng lạnh, laptop xanh, nến đỏ) */
const Halo: React.FC<{ x: number; y: number; r: number; c: string; k?: number; id: string }> = ({ x, y, r, c, k = 1, id }) => (
  <g style={{ mixBlendMode: "screen" }}>
    <defs>
      <radialGradient id={id}>
        <stop offset="0%" stopColor={c} stopOpacity={0.55 * k} />
        <stop offset="35%" stopColor={c} stopOpacity={0.2 * k} />
        <stop offset="100%" stopColor={c} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);

/* nến điện: thân đỏ, ngọn bóng đèn nhấp nháy nhẹ */
const NenDien: React.FC<{ x: number; y: number; s?: number; i?: number }> = ({ x, y, s = 1, i = 0 }) => {
  const f = useCurrentFrame();
  const fl = 0.85 + Math.sin(f / 5 + i * 1.7) * 0.1 + Math.sin(f / 2.3 + i) * 0.05;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-14} y={-120} width={28} height={120} rx={4} fill="#B02424" stroke={LINE} strokeWidth={3} />
      <rect x={-20} y={-6} width={40} height={10} rx={3} fill="#C8A040" stroke={LINE} strokeWidth={2} />
      <path d="M0 -150 Q-10 -132 0 -122 Q10 -132 0 -150Z" fill="#FFC860" opacity={fl} />
      <circle cx={0} cy={-136} r={30} fill="#FF7040" opacity={0.18 * fl} />
    </g>
  );
};

/* lọ hoa giả (lay ơn đỏ, sen hồng) */
const HoaGia: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-30, -8, 14, 34].map((dx, k) => (
      <g key={k}>
        <path d={`M0 -60 Q${dx * 0.6} -160 ${dx} -260`} stroke="#4E7A3A" strokeWidth={5} fill="none" />
        {[0, 1, 2, 3].map((j) => (
          <ellipse key={j} cx={dx - j * dx * 0.08} cy={-260 + j * 34} rx={16} ry={12} fill={k % 2 ? "#E8607A" : "#D02838"} stroke={LINE} strokeWidth={2} />
        ))}
      </g>
    ))}
    <path d="M-36 -70 Q-46 0 -24 0 H24 Q46 0 36 -70Z" fill="#E8E0C8" stroke={LINE} strokeWidth={3} />
    <path d="M-30 -40 H30" stroke="#3A6AA8" strokeWidth={6} />
  </g>
);

/* mã chuyển khoản in dán tường (ô vuông giả, không phải mã thật) */
const MaChuyenKhoan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const cells: React.ReactNode[] = [];
  let seed = 7;
  for (let r = 0; r < 13; r++)
    for (let c = 0; c < 13; c++) {
      seed = (seed * 37 + 11) % 101;
      const corner = (r < 3 && c < 3) || (r < 3 && c > 9) || (r > 9 && c < 3);
      if (corner ? !(r % 2 === 1 && c % 2 === 1 && (r === 1 || r === 11) && (c === 1 || c === 11)) : seed % 3 === 0)
        cells.push(<rect key={`${r}-${c}`} x={-78 + c * 12} y={-62 + r * 12} width={12} height={12} fill="#1A1418" />);
    }
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(2)`}>
      <rect x={-100} y={-130} width={200} height={260} fill="#F4F0E6" stroke={LINE} strokeWidth={4} />
      <rect x={-100} y={-130} width={200} height={50} fill="#C02828" />
      <text x={0} y={-96} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#FFE8A0">GỬI LỘC</text>
      {cells}
      <text x={0} y={112} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={18} fill="#3A2A2A">quét mã · xin lộc Cô</text>
      <circle cx={0} cy={-136} r={7} fill="#8A8A8A" stroke={LINE} strokeWidth={2} />
    </g>
  );
};

/* đèn vòng trên chân đứng (nhìn từ sau lưng / chéo) */
const DenVong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 L-90 260 M0 0 L90 260 M0 0 L0 270" stroke="#2A2630" strokeWidth={10} />
    <rect x={-8} y={-420} width={16} height={420} fill="#3A3640" stroke={LINE} strokeWidth={3} />
    <circle cx={0} cy={-560} r={150} fill="none" stroke="#2A2630" strokeWidth={36} />
    <circle cx={0} cy={-560} r={150} fill="none" stroke="#F4F8FF" strokeWidth={18} opacity={0.95} />
    <rect x={-60} y={-610} width={120} height={200} rx={16} fill="#1A1820" stroke={LINE} strokeWidth={4} />
  </g>
);

/* điện thoại kẹp trên chân đứng, màn hình sáng (nhìn từ sau) */
const DienThoaiChan: React.FC<{ x: number; y: number; s?: number; live?: boolean }> = ({ x, y, s = 1, live = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 L-70 240 M0 0 L70 240 M0 0 L0 250" stroke="#2A2630" strokeWidth={8} />
      <rect x={-6} y={-300} width={12} height={300} fill="#3A3640" />
      <rect x={-60} y={-430} width={120} height={150} rx={10} fill="#2A2A32" stroke={LINE} strokeWidth={4} />
      <rect x={-70} y={-376} width={140} height={34} rx={6} fill="#3A3640" stroke={LINE} strokeWidth={3} />
      <circle cx={-30} cy={-404} r={12} fill="#101014" stroke="#5A5A66" strokeWidth={3} />
      {live && <circle cx={36} cy={-412} r={8} fill="#FF2A2A" opacity={0.6 + 0.4 * Math.sin(f / 6)} />}
    </g>
  );
};

/* laptop trên ghế đẩu, màn hình xanh hắt mặt */
const Laptop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-110} y={0} width={220} height={26} fill="#6A4A34" stroke={LINE} strokeWidth={4} />
      <path d="M-90 26 L-100 220 M90 26 L100 220" stroke="#5A3A28" strokeWidth={12} />
      <path d="M-120 0 L120 0 L100 -16 L-100 -16Z" fill="#9AA0AA" stroke={LINE} strokeWidth={3} />
      <path d="M-96 -16 L-110 -170 L110 -170 L96 -16Z" fill="#20242C" stroke={LINE} strokeWidth={4} />
      <path d="M-88 -26 L-100 -160 L100 -160 L88 -26Z" fill="#3A6AC8" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={-84} y={-146 + ((i * 20 + f * 1.2) % 116)} width={110 - (i % 3) * 30} height={8} fill="#CFE0FF" opacity={0.7} />
      ))}
    </g>
  );
};

/* ---------- Phòng điện tầng hai nhà ống (bây giờ) ----------
 * Đứng / múa giữa chiếu: x≈0.5 y≈1720 size 600–680 · quỳ: y≈1760 · ngồi chiếu (cung văn, người xem): sit y≈1700.
 * variants:
 *   pov     nhìn qua điện thoại đang phát (ẩn đèn vòng, chân máy, laptop ở tiền cảnh)
 *   kinh    tấm kính cửa sổ phản chiếu HAI người áo đỏ, một người đứng yên tóc ướt (cảnh rợn)
 *   wet     vũng nước loang trên chiếu
 *   dark    đêm sâu (bộ chung tự phủ)
 *   empty   một năm sau: không đèn vòng, không mã chuyển khoản, ban thờ gọn, chỉ một điện thoại
 *   crowd   chiếu kín người ngồi xem hai bên (vấn thứ 31) */
export const PhongDienH3: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const pov = has("pov");
  const empty = has("empty");
  const kinh = has("kinh");
  const wet = has("wet");
  const ledColors = ["#FF3A3A", "#FFD040", "#3AE0FF", "#7AFF6A", "#FF6AE0"];
  return (
    <g>
      <defs>
        <linearGradient id="h3Wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A0C10" />
          <stop offset="55%" stopColor="#5A1A20" />
          <stop offset="100%" stopColor="#3A1014" />
        </linearGradient>
        <linearGradient id="h3Floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5A3A2C" />
          <stop offset="100%" stopColor="#2A1A14" />
        </linearGradient>
        <linearGradient id="h3Glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A1424" />
          <stop offset="100%" stopColor="#141E30" />
        </linearGradient>
        <pattern id="h3Chieu" width="80" height="40" patternUnits="userSpaceOnUse">
          <rect width="80" height="40" fill="#A8282C" />
          <path d="M0 20 L20 8 L40 20 L60 8 L80 20" stroke="#E8B848" strokeWidth={3} fill="none" />
          <path d="M0 34 H80" stroke="#7A1A1E" strokeWidth={4} />
          <circle cx={40} cy={30} r={4} fill="#3A7A4A" />
        </pattern>
      </defs>
      {/* tường, trần, sàn gạch */}
      <rect width={W} height={H} fill="url(#h3Wall)" />
      <rect y={0} width={W} height={170} fill="#1A0A0C" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <line key={i} x1={i * 180} y1={0} x2={i * 180 + 20} y2={170} stroke="#2A1416" strokeWidth={4} />)}
      <path d="M0 1240 L1080 1240 L1080 1920 L0 1920Z" fill="url(#h3Floor)" />
      {Array.from({ length: 8 }).map((_, i) => <line key={`fl${i}`} x1={540 + (i - 4) * 140} y1={1240} x2={540 + (i - 4) * 420} y2={1920} stroke="#1E120E" strokeWidth={3} />)}
      {[1320, 1440, 1600, 1800].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#1E120E" strokeWidth={3} />)}

      {/* dây đèn nháy chạy quanh tường (đổi màu theo khung hình) */}
      {!empty &&
        Array.from({ length: 22 }).map((_, i) => {
          const x = 40 + i * 48;
          const y = 200 + Math.sin(i / 1.6) * 18;
          return <circle key={`led${i}`} cx={x} cy={y} r={7} fill={ledColors[(i + Math.floor(f / 6)) % ledColors.length]} opacity={0.9} />;
        })}

      {/* cửa sổ kính khung nhôm, bên trái (cảnh "kinh": phóng to để thấy rõ phản chiếu) */}
      <g transform={kinh ? "translate(10 260) scale(1.3) translate(-40 -330)" : undefined}>
        <rect x={40} y={330} width={260} height={560} fill="#9AA0A8" stroke={LINE} strokeWidth={6} />
        <rect x={56} y={346} width={228} height={528} fill="url(#h3Glass)" />
        <line x1={170} y1={346} x2={170} y2={874} stroke="#9AA0A8" strokeWidth={10} />
        {/* đèn phố, nhà bên kia sông */}
        {[[90, 760], [130, 790], [214, 770], [250, 800]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#FFD080" opacity={0.6} />)}
        <path d="M56 820 H284" stroke="#1E2A40" strokeWidth={30} />
        {/* bóng phòng phản chiếu: đèn vòng, chấm nến */}
        <circle cx={120} cy={520} r={34} fill="none" stroke="#DDE8FF" strokeWidth={6} opacity={0.35} />
        {[200, 230, 260].map((x) => <circle key={x} cx={x} cy={640} r={5} fill="#FF8050" opacity={0.5} />)}
        {kinh && (
          <g>
            {/* người thứ nhất: Ngân đang múa (mờ) */}
            <g opacity={0.55} transform={`translate(232 ${600 + Math.sin(f / 6) * 6})`}>
              <path d="M-30 0 Q-44 120 -50 220 H50 Q44 120 30 0Z" fill="#E03030" />
              <circle cx={0} cy={-24} r={26} fill="#F0C8A8" />
              <path d="M-30 -40 Q0 -70 30 -40 L26 -30 H-26Z" fill="#E03030" />
              <path d={`M30 30 L${80 + Math.sin(f / 5) * 20} ${-10 + Math.cos(f / 5) * 10}`} stroke="#E03030" strokeWidth={16} strokeLinecap="round" />
            </g>
            {/* người thứ hai: đứng yên, tóc ướt rủ che mặt, không có ở trong phòng */}
            <g opacity={0.72 + Math.sin(f / 14) * 0.08} transform="translate(104 610)">
              <path d="M-30 0 Q-40 120 -44 230 H44 Q40 120 30 0Z" fill="#B01E26" />
              <path d="M-30 6 L-44 180 M30 6 L44 180" stroke="#B01E26" strokeWidth={14} strokeLinecap="round" />
              <circle cx={0} cy={-26} r={25} fill="#C8D0D8" />
              <path d="M-26 -46 Q0 -64 26 -46 L30 60 Q20 40 14 64 Q6 40 0 70 Q-8 42 -14 64 Q-20 40 -30 60Z" fill="#0A0A10" />
              {[-16, 2, 18].map((dx, i) => (
                <circle key={i} cx={dx} cy={70 + ((f * 2 + i * 30) % 120)} r={3} fill="#9AB0D0" opacity={0.7} />
              ))}
            </g>
          </g>
        )}
        {/* vệt sáng phản trên kính */}
        <path d="M70 360 L130 360 L70 520Z" fill="#FFFFFF" opacity={0.06} />
      </g>

      {/* hoành phi */}
      <g transform="translate(540 300)">
        <rect x={-260} y={-60} width={520} height={120} rx={10} fill="#8A1A1A" stroke="#E8B848" strokeWidth={8} />
        <rect x={-244} y={-46} width={488} height={92} rx={6} fill="none" stroke="#C8962E" strokeWidth={3} />
        <text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill="#F8D870" letterSpacing={6}>MẪU NGHI THIÊN HẠ</text>
      </g>

      {/* màn che đỏ thêu kim tuyến (khép), sau ban thờ */}
      <g>
        <rect x={340} y={380} width={400} height={420} fill="#9A1C22" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${350 + i * 50} 384 Q${364 + i * 50} 590 ${350 + i * 50} 796`} stroke="#7A1218" strokeWidth={6} fill="none" />)}
        <path d="M380 470 Q540 400 700 470 M400 720 Q540 650 680 720" stroke="#E8B848" strokeWidth={6} fill="none" />
        <circle cx={540} cy={590} r={70} fill="none" stroke="#E8B848" strokeWidth={6} />
        <path d="M540 530 Q590 590 540 650 Q490 590 540 530Z" fill="#E8B848" opacity={0.8} />
        <rect x={330} y={370} width={420} height={30} fill="#C8962E" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${340 + i * 29} 400 v24`} stroke="#E8B848" strokeWidth={4} />)}
      </g>

      {/* ban thờ sơn son ba cấp */}
      <g>
        <rect x={300} y={800} width={480} height={90} fill="#A0262A" stroke={LINE} strokeWidth={5} />
        <rect x={250} y={890} width={580} height={110} fill="#8A1E22" stroke={LINE} strokeWidth={5} />
        <rect x={200} y={1000} width={680} height={240} fill="#7A1A1E" stroke={LINE} strokeWidth={5} />
        {[820, 912, 1022].map((y) => <path key={y} d={`M${y === 820 ? 310 : y === 912 ? 262 : 214} ${y} H${y === 820 ? 770 : y === 912 ? 818 : 866}`} stroke="#E8B848" strokeWidth={5} />)}
        {[260, 400, 540, 680, 820].map((x) => <circle key={x} cx={x} cy={1120} r={30} fill="none" stroke="#C8962E" strokeWidth={5} />)}
        {/* bát hương, mâm quả, nến, hoa */}
        <g transform="translate(540 800)">
          <path d="M-46 0 Q-50 -54 0 -60 Q50 -54 46 0Z" fill="#E8E0C8" stroke={LINE} strokeWidth={4} />
          <path d="M-36 -34 H36" stroke="#3A6AA8" strokeWidth={6} />
          {[-16, 0, 16].map((dx) => <line key={dx} x1={dx} y1={-60} x2={dx * 1.3} y2={-150} stroke="#C84030" strokeWidth={4} />)}
          {[-16, 0, 16].map((dx, i) => (
            <path key={`k${i}`} d={`M${dx * 1.3} -150 q${10 + Math.sin(f / 15 + i) * 14} -50 ${-4} -110`} stroke="#E8E0D8" strokeWidth={4} fill="none" opacity={0.4} />
          ))}
        </g>
        <g transform="translate(400 890)">
          <ellipse cx={0} cy={0} rx={70} ry={14} fill="#C8962E" stroke={LINE} strokeWidth={3} />
          {[[-34, -22, "#F0C030"], [0, -34, "#E86030"], [34, -22, "#7AB040"], [-14, -50, "#F0D060"], [16, -52, "#D84040"]].map(([x, y, c], i) => (
            <circle key={i} cx={x as number} cy={y as number} r={22} fill={c as string} stroke={LINE} strokeWidth={3} />
          ))}
        </g>
        <g transform="translate(680 890)">
          <ellipse cx={0} cy={0} rx={70} ry={14} fill="#C8962E" stroke={LINE} strokeWidth={3} />
          <path d="M-50 -6 Q-40 -60 0 -64 Q40 -60 50 -6Z" fill="#E8D050" stroke={LINE} strokeWidth={3} />
          <path d="M-30 -30 Q0 -80 30 -30" stroke="#5A8A3A" strokeWidth={8} fill="none" />
        </g>
        {!empty && [330, 750].map((x, i) => <NenDien key={x} x={x} y={1000} s={1.1} i={i} />)}
        {[290, 790].map((x, i) => <HoaGia key={x} x={x} y={890} s={0.9} flip={i === 1} />)}
        {!empty && [310, 770].map((x) => <Glow key={x} x={x} y={850} r={260} k={0.75} />)}
      </g>

      {/* mã chuyển khoản, loa thùng bên phải */}
      {!empty && <MaChuyenKhoan x={930} y={520} s={1.05} />}
      <g transform="translate(960 1120)">
        <rect x={-70} y={-220} width={140} height={220} rx={10} fill="#1E1C22" stroke={LINE} strokeWidth={5} />
        <circle cx={0} cy={-140} r={40} fill="#2E2C34" stroke="#4A4850" strokeWidth={6} />
        <circle cx={0} cy={-56} r={26} fill="#2E2C34" stroke="#4A4850" strokeWidth={5} />
        <circle cx={0} cy={-140} r={14 + Math.sin(f / 2) * 2} fill="#141218" />
      </g>

      {/* chiếu hoa đỏ giữa phòng (phối cảnh) */}
      <path d="M300 1300 L780 1300 L960 1880 L120 1880Z" fill="url(#h3Chieu)" stroke={LINE} strokeWidth={5} />
      <path d="M300 1300 L780 1300 L790 1330 L290 1330Z" fill="#7A1A1E" opacity={0.5} />
      {wet && (
        <g>
          <ellipse cx={540} cy={1800} rx={230} ry={46} fill="#1A2838" opacity={0.65} />
          <ellipse cx={500} cy={1790} rx={120} ry={18} fill="#9AB8D8" opacity={0.25} />
          {[0, 1, 2].map((i) => {
            const t = ((f + i * 20) % 60) / 60;
            return <ellipse key={i} cx={560 - i * 50} cy={1800} rx={20 + t * 70} ry={4 + t * 14} fill="none" stroke="#B8D0E8" strokeWidth={3} opacity={0.6 * (1 - t)} />;
          })}
        </g>
      )}

      {/* người xem ngồi kín hai bên (vấn lớn) */}
      {has("crowd") &&
        [[110, 1500], [200, 1560], [70, 1660], [900, 1500], [980, 1580], [880, 1650]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M-46 80 Q-50 0 0 -6 Q50 0 46 80Z" fill={["#3A3448", "#5A4438", "#2E3E4E", "#4A2E3A", "#3E4A3A", "#5A3A4A"][i]} stroke={LINE} strokeWidth={3} />
            <circle cx={0} cy={-36} r={30} fill="#D8A888" stroke={LINE} strokeWidth={3} />
            <path d="M-30 -44 Q0 -76 30 -44" fill="#1A1418" />
            <rect x={-12} y={10} width={24} height={36} rx={4} fill="#101218" />
            <rect x={-9} y={13} width={18} height={28} fill="#7AA8E8" opacity={0.8} />
          </g>
        ))}

      {/* tiền cảnh máy móc (ẩn khi nhìn qua điện thoại) */}
      {!pov && !empty && (
        <g>
          <DenVong x={130} y={1640} s={1} />
          <Halo id="h3ring" x={130} y={1080} r={520} c="#E8F0FF" k={0.8} />
          <DienThoaiChan x={900} y={1640} s={1.1} />
          <Laptop x={830} y={1500} s={0.75} />
          <Halo id="h3lap" x={830} y={1400} r={200} c="#4A80FF" k={0.6} />
          <path d="M130 1900 Q400 1860 600 1910 T 1000 1880" stroke="#141218" strokeWidth={8} fill="none" />
        </g>
      )}
      {empty && <DienThoaiChan x={880} y={1660} s={1} />}
      {/* ánh đèn vòng phủ lên giữa chiếu */}
      {!empty && <Halo id="h3front" x={540} y={1500} r={640} c="#F0F4FF" k={pov ? 0.45 : 0.3} />}
    </g>
  );
};

/* ---------- Cận: tai nghe màu da rơi trên chiếu, còn rè tiếng người nhắc bài ---------- */
export const TaiNgheH3: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <pattern id="h3ChieuCan" width="240" height="120" patternUnits="userSpaceOnUse">
          <rect width="240" height="120" fill="#9A2226" />
          <path d="M0 60 L60 24 L120 60 L180 24 L240 60" stroke="#E0AE40" strokeWidth={8} fill="none" />
          <path d="M0 104 H240" stroke="#6A1418" strokeWidth={12} />
          <circle cx={120} cy={90} r={12} fill="#3A7A4A" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#h3ChieuCan)" />
      {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={i * 27} y1={0} x2={i * 27} y2={H} stroke="#5A1014" strokeWidth={2} opacity={0.4} />)}
      {/* vạt áo đỏ, tua vàng mép trên */}
      <path d="M0 0 H1080 V380 Q800 470 540 400 Q260 330 0 430Z" fill="#C02428" stroke={LINE} strokeWidth={6} />
      <path d="M0 410 Q260 310 540 380 Q800 450 1080 360" stroke="#E8B848" strokeWidth={14} fill="none" />
      {Array.from({ length: 22 }).map((_, i) => (
        <path key={i} d={`M${i * 50 + 10} ${400 - Math.sin(i / 3) * 40} v${60 + Math.sin(f / 9 + i) * 6}`} stroke="#E8B848" strokeWidth={6} />
      ))}
      {/* giọt nước rơi từ tà áo */}
      {[0, 1].map((i) => {
        const t = ((f + i * 25) % 50) / 50;
        return <ellipse key={i} cx={420 + i * 260} cy={460 + t * 700} rx={10} ry={16} fill="#B8D0E8" opacity={0.8 * (1 - t * 0.6)} />;
      })}
      <ellipse cx={560} cy={1210} rx={300} ry={70} fill="#1A2838" opacity={0.45} />
      {/* cái quạt rơi */}
      <g transform="translate(250 1500) rotate(-24)">
        <path d="M0 0 L-220 -200 A300 300 0 0 1 220 -200Z" fill="#F4E8C8" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={0} x2={-220 + i * 55} y2={-205 - Math.sin((i / 8) * Math.PI) * 80} stroke="#B89050" strokeWidth={4} />)}
        <path d="M-150 -230 Q0 -300 150 -230" stroke="#C02428" strokeWidth={10} fill="none" />
      </g>
      {/* tai nghe không dây màu da: thân tròn, núm silicon, cuống ngắn */}
      <g transform={`translate(600 1100) rotate(${-24 + Math.sin(f / 3) * 1.5}) scale(1.25)`}>
        <ellipse cx={8} cy={70} rx={110} ry={26} fill="#000" opacity={0.3} />
        <path d="M-20 -10 L-30 150 Q-28 176 -4 176 Q20 176 22 150 L30 10Z" fill="#E2B898" stroke={LINE} strokeWidth={6} />
        <circle cx={10} cy={-20} r={78} fill="#E8C2A4" stroke={LINE} strokeWidth={6} />
        <ellipse cx={-14} cy={-46} rx={36} ry={20} fill="#F8E0CC" opacity={0.8} />
        <ellipse cx={-66} cy={-6} rx={40} ry={46} fill="#D8A888" stroke={LINE} strokeWidth={5} />
        <ellipse cx={-80} cy={-6} rx={14} ry={20} fill="#3A2A28" />
        <circle cx={46} cy={20} r={8} fill={f % 20 < 10 ? "#40FF60" : "#1A6A2A"} />
      </g>
      {/* sóng rè */}
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 10) % 30) / 30;
        return <path key={i} d={`M${460 - t * 120} ${1040 - t * 60} q${-30 - t * 40} 60 0 ${120 + t * 80}`} stroke="#F8F0E0" strokeWidth={6} fill="none" opacity={0.8 * (1 - t)} />;
      })}
    </g>
  );
};

/* ---------- Cận: cổ áo ngự đỏ cũ, đường thêu chỉ bạc (variant "ro" = đọc rõ chữ "Thắm") ---------- */
export const CoAoH3: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const ro = variant.includes("ro");
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#3A2A20" />
      <path d="M-40 300 Q540 200 1120 300 V1700 Q540 1800 -40 1700Z" fill="#B42428" stroke={LINE} strokeWidth={8} />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M-40 ${340 + i * 46} Q540 ${250 + i * 46} 1120 ${340 + i * 46}`} stroke="#9A1C20" strokeWidth={3} fill="none" opacity={0.6} />)}
      <path d="M200 300 L540 1000 L880 300" stroke="#E8B848" strokeWidth={60} fill="none" />
      <path d="M200 300 L540 1000 L880 300" stroke="#C8962E" strokeWidth={10} fill="none" strokeDasharray="20 14" />
      <g transform="translate(540 1260)">
        <rect x={-260} y={-90} width={520} height={180} rx={20} fill="#C42C30" stroke="#8A1A1E" strokeWidth={4} />
        {ro ? (
          <text x={0} y={36} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={110} fill="none" stroke="#D8DCE4" strokeWidth={5} opacity={0.95}>
            Thắm
          </text>
        ) : (
          /* chưa lộ: chỉ bạc sờn, đứt đoạn, KHÔNG đọc ra chữ (điều giấu đến cảnh 45) */
          <g stroke="#D8DCE4" strokeWidth={4} fill="none" opacity={0.4} strokeLinecap="round">
            <path d="M-170 20 q20 -50 40 -10" strokeDasharray="10 16" />
            <path d="M-90 30 q10 -30 30 -20" strokeDasharray="6 18" />
            <path d="M-20 10 q26 30 50 -6" strokeDasharray="12 20" />
            <path d="M70 26 q20 -40 44 -4" strokeDasharray="5 22" />
            <path d="M140 14 l30 10" strokeDasharray="8 14" />
            <path d="M-120 -30 l14 -8 M40 -34 l10 6" />
          </g>
        )}
      </g>
      {/* đôi tay già lật cổ áo (chỉ khi đọc rõ) */}
      {ro && (
        <g>
          <path d="M-40 1500 Q160 1420 300 1500 Q340 1540 300 1580 Q160 1600 -40 1640Z" fill="#C89470" stroke={LINE} strokeWidth={6} />
          <path d="M1120 1500 Q920 1420 780 1500 Q740 1540 780 1580 Q920 1600 1120 1640Z" fill="#C89470" stroke={LINE} strokeWidth={6} />
          {[1460, 1490].map((y) => <path key={y} d={`M60 ${y + 20} q60 -10 120 0 M900 ${y + 20} q60 -10 120 0`} stroke="#8A5A40" strokeWidth={3} fill="none" />)}
        </g>
      )}
      <rect width={W} height={H} fill="#FFE0B0" opacity={0.04 + Math.sin(f / 20) * 0.02} />
    </g>
  );
};

export const H3_BACKGROUNDS = {
  h3PhongDien: {
    label: "H3: phòng điện tầng hai phát trực tiếp (hoành phi, màn che, ban thờ, nến điện, đèn nháy, mã chuyển khoản, cửa kính trái, chiếu hoa; múa x≈0.5 y≈1720 size≈640)",
    variants: { pov: "nhìn qua điện thoại (ẩn máy móc tiền cảnh)", kinh: "kính cửa sổ phản chiếu hai người áo đỏ", wet: "vũng nước trên chiếu", empty: "một năm sau, gọn, một điện thoại", crowd: "người xem ngồi hai bên" },
    render: (v?: string) => <PhongDienH3 variant={v} />,
  },
  h3TaiNghe: { label: "H3 cận: tai nghe màu da rơi trên chiếu, quạt rơi, nước nhỏ từ tà áo", render: (v?: string) => <TaiNgheH3 variant={v} /> },
  h3CoAo: { label: "H3 cận: cổ áo ngự đỏ, đường thêu chỉ bạc (ro: đọc rõ 'Thắm', tay già lật cổ áo)", variants: { ro: "đọc rõ chữ" }, render: (v?: string) => <CoAoH3 variant={v} /> },
};

/* ================= LỚP TIỀN CẢNH: khung điện thoại + giao diện phát trực tiếp (front "h3phone h3live@N" / "h3replay") ================= */
type Cmt = [string, string, string?]; // tên, lời, màu tên
const LIVE: Record<number, { viewers: number[]; clock: string; cmts: Cmt[]; gifts: boolean; flash?: number }> = {
  1: { viewers: [18402, 20117], clock: "02:41", gifts: true, cmts: [["Hoa Mai", "Cô về rồi kìa cả nhà ơi 🙏"], ["Tuấn Ng", "xin Cô ban lộc cho con"], ["Bích Ngọc", "múa đẹp quá"], ["Lan Phạm", "Cô phán cho con với ạ"], ["Hùng 85", "con gửi lộc Cô"], ["Thủy Tiên", "con lạy Cô"], ["Mạnh", "đông thế"], ["Hà Vy", "giọng hát hay ghê"]] },
  2: { viewers: [298, 312], clock: "21:14", gifts: false, cmts: [["Minh", "ai đây"], ["Thơm Lê", "đẹp"], ["Tú", "trẻ thế"]] },
  3: { viewers: [2980, 3046], clock: "23:52", gifts: true, cmts: [["Thu Bắc Ninh", "TRỜI ƠI ĐÚNG RỒI 😭😭"], ["Nga", "sao Cô biết hay vậy"], ["Phương", "nổi da gà"], ["Đức", "Cô linh quá"], ["Liên", "con xin Cô xem cho con"], ["Hằng", "đúng thật kìa"]] },
  4: { viewers: [4120, 4188], clock: "03:00", gifts: true, flash: 4, cmts: [["Ngọc Ánh", "Cô ơi con xin lộc"], ["Hải", "múa đẹp"], ["Vân", "con lạy Cô"], ["T.", "Áo đẹp đấy.", "#9AB0D0"], ["Sơn", "ai đấy"]] },
  5: { viewers: [20108, 20114], clock: "03:00", gifts: false, flash: 4, cmts: [["Mai", "sao dừng lại vậy"], ["Lâm", "ơ"], ["Quế", "Cô sao thế"], ["T.", "Anh Bính. Áo của em, anh cho ai mặc thế?", "#9AB0D0"]] },
  6: { viewers: [20114, 20390], clock: "03:01", gifts: false, cmts: [["Hòa", "BÍNH LÀ AI???"], ["Kiên", "TAI NGHE KÌA mọi người ơi"], ["Ly", "lừa đảo à"], ["Trang", "trời ơi giọng ai thế"], ["Dũng", "quay lại đi"], ["Yến", "sợ quá"], ["Phúc", "TAI NGHE"], ["Hạnh", "báo công an đi"]] },
  7: { viewers: [1180, 1204], clock: "20:30", gifts: false, flash: 3, cmts: [["Nhung", "hát văn nghe hay thật"], ["Khoa", "lần đầu nghe hát văn"], ["Bà Tư", "giọng trong quá con ạ"], ["T.", "Hát hay đấy.", "#9AB0D0"]] },
};

const Heart: React.FC<{ x: number; y: number; s: number; c: string; o: number }> = ({ x, y, s, c, o }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 12 C-30 -10 -18 -34 0 -20 C18 -34 30 -10 0 12Z" fill={c} opacity={o} />
);
const LiXi: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-22} y={-30} width={44} height={60} rx={6} fill="#D8242C" stroke="#F8D060" strokeWidth={3} />
    <circle cx={0} cy={-6} r={10} fill="#F8D060" />
  </g>
);

export const LiveUI: React.FC<{ n: number }> = ({ n }) => {
  const f = useCurrentFrame();
  const L = LIVE[n] ?? LIVE[1];
  const viewers = Math.round(L.viewers[0] + (L.viewers[1] - L.viewers[0]) * Math.min(1, f / 60));
  const fmt = viewers.toLocaleString("de-DE");
  // bình luận trôi lên: hiện tối đa 5 dòng, mỗi 22 khung thêm một dòng
  const shown = Math.min(L.cmts.length, 3 + Math.floor(f / 22));
  const list = L.cmts.slice(Math.max(0, shown - 5), shown);
  const flashOn = L.flash != null && shown - 1 >= L.flash;
  return (
    <g fontFamily={FONT}>
      {/* trên cùng: ảnh đại diện + tên, TRỰC TIẾP, số người xem */}
      <g transform="translate(96 250)">
        <rect x={0} y={0} width={330} height={84} rx={42} fill="#000" opacity={0.45} />
        <circle cx={42} cy={42} r={32} fill="#C02428" stroke="#F8D060" strokeWidth={4} />
        <text x={42} y={54} textAnchor="middle" fontSize={32} fontWeight={800} fill="#FFF">N</text>
        <text x={88} y={38} fontSize={28} fontWeight={800} fill="#FFF">Đồng Ngân</text>
        <text x={88} y={70} fontSize={22} fill="#E8E0D8">hầu đồng trực tiếp</text>
      </g>
      <g transform="translate(590 262)">
        <rect x={0} y={0} width={226} height={60} rx={10} fill="#E8202A" />
        <circle cx={26} cy={30} r={9} fill="#FFF" opacity={0.6 + 0.4 * Math.sin(f / 5)} />
        <text x={44} y={41} fontSize={28} fontWeight={800} fill="#FFF">TRỰC TIẾP</text>
        <rect x={236} y={0} width={168} height={60} rx={10} fill="#000" opacity={0.5} />
        <path d="M248 30 Q264 14 280 30 Q264 46 248 30Z" fill="none" stroke="#FFF" strokeWidth={3} />
        <circle cx={264} cy={30} r={5} fill="#FFF" />
        <text x={288} y={41} fontSize={28} fontWeight={800} fill="#FFF">{fmt}</text>
      </g>
      {/* bình luận góc dưới trái */}
      <g>
        {list.map(([name, text, color], i) => {
          const y = 1500 + i * 70 - (list.length - 1) * 70 + 210;
          const isT = name === "T.";
          const len = Math.min(760, 30 + name.length * 17 + text.length * 14);
          return (
            <g key={`${name}${i}`} transform={`translate(96 ${y})`} opacity={isT && flashOn ? 0.75 + 0.25 * Math.sin(f / 3) : 1}>
              <rect x={0} y={-34} width={len + 80} height={58} rx={29} fill={isT ? "#0A1424" : "#000"} opacity={isT ? 0.85 : 0.45} stroke={isT ? "#9AB0D0" : "none"} strokeWidth={2} />
              <circle cx={30} cy={-5} r={20} fill={isT ? "#2A3040" : ["#E89040", "#40A0E8", "#A060E0", "#E05080", "#50B870"][i % 5]} />
              <text x={62} y={4} fontSize={26} fontWeight={800} fill={color ?? "#FFD870"}>{name}</text>
              <text x={74 + name.length * 17} y={4} fontSize={26} fill="#FFFFFF">{text}</text>
            </g>
          );
        })}
      </g>
      {/* tim và lì xì bay lên bên phải */}
      {L.gifts &&
        Array.from({ length: 10 }).map((_, i) => {
          const t = ((f + i * 13) % 90) / 90;
          const x = 930 + Math.sin(t * 6 + i) * 40;
          const y = 1700 - t * 700;
          return i % 3 === 0 ? <LiXi key={i} x={x} y={y} s={1} o={1 - t} /> : <Heart key={i} x={x} y={y} s={1.4} c={["#FF4060", "#FF8040", "#FF60C0"][i % 3]} o={1 - t} />;
        })}
      {/* thanh dưới */}
      <g transform="translate(96 1780)">
        <rect x={0} y={0} width={620} height={70} rx={35} fill="#000" opacity={0.45} />
        <text x={32} y={46} fontSize={28} fill="#C8C0B8">Viết bình luận…</text>
        <circle cx={700} cy={35} r={35} fill="#000" opacity={0.45} />
        <Heart x={700} y={40} s={1} c="#FF4060" o={1} />
        <circle cx={800} cy={35} r={35} fill="#000" opacity={0.45} />
        <LiXi x={800} y={35} s={0.7} o={1} />
      </g>
      {/* giờ trên thanh trạng thái */}
      <text x={190} y={176} fontSize={30} fontWeight={800} fill="#FFF">{L.clock}</text>
    </g>
  );
};

/* khung điện thoại: viền đen bo góc, tai thỏ; ngoài khung là bóng tối */
const PhoneFrame: React.FC = () => (
  <g>
    <path d={`M-10 -10 H${W + 10} V${H + 10} H-10Z M80 130 Q60 130 60 160 V1870 Q60 1900 90 1900 H990 Q1020 1900 1020 1870 V160 Q1020 130 990 130Z`} fillRule="evenodd" fill="#08080C" />
    <rect x={60} y={130} width={960} height={1770} rx={40} fill="none" stroke="#2A2A34" strokeWidth={14} />
    <rect x={460} y={146} width={160} height={36} rx={18} fill="#08080C" />
    <g fontFamily={FONT}>
      <rect x={900} y={156} width={48} height={22} rx={5} fill="none" stroke="#FFF" strokeWidth={3} />
      <rect x={904} y={160} width={30} height={14} fill="#FFF" />
    </g>
  </g>
);

/* thanh xem lại video */
const ReplayUI: React.FC = () => {
  const f = useCurrentFrame();
  const p = 0.38 + f / 3000;
  return (
    <g fontFamily={FONT}>
      <rect x={96} y={250} width={170} height={56} rx={10} fill="#000" opacity={0.5} />
      <text x={120} y={288} fontSize={28} fontWeight={800} fill="#FFF">XEM LẠI</text>
      <rect x={96} y={1760} width={888} height={10} rx={5} fill="#FFFFFF" opacity={0.35} />
      <rect x={96} y={1760} width={888 * p} height={10} rx={5} fill="#E8202A" />
      <circle cx={96 + 888 * p} cy={1765} r={16} fill="#E8202A" />
      <text x={96} y={1830} fontSize={28} fill="#FFF">1:12:08 / 3:04:51</text>
      <path d="M520 1800 v44 M540 1800 v44" stroke="#FFF" strokeWidth={10} />
    </g>
  );
};

/** dùng trong Foreground.tsx: trả về phần vẽ cho món h3…, không phải món h3 thì null */
export const h3Front = (k: string, v: number | undefined, key: number): React.ReactNode => {
  switch (k) {
    case "h3phone":
      return <PhoneFrame key={key} />;
    case "h3live":
      return <LiveUI key={key} n={v ?? 1} />;
    case "h3replay":
      return <ReplayUI key={key} />;
    default:
      return null;
  }
};
