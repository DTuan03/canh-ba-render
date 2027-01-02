import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";

/* Kênh mới "NHÀ NGƯỜI TA" (10/12/2026): cận cảnh đồ vật cho chuyện gia đình thời nay. Tiền tố nnt. */

const HAND = "'Times New Roman', Georgia, serif";

/** Mặt bàn gỗ ép bóng, có vân và quầng đèn trần */
const MatBan: React.FC<{ id: string }> = ({ id }) => (
  <>
    <defs>
      <radialGradient id={id} cx="50%" cy="42%" r="70%">
        <stop offset="0%" stopColor="#8A5A36" />
        <stop offset="70%" stopColor="#4E301C" />
        <stop offset="100%" stopColor="#1A0E08" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    {Array.from({ length: 14 }).map((_, i) => (
      <path key={i} d={`M-20 ${140 + i * 130} Q300 ${110 + i * 130} 560 ${150 + i * 130} T1100 ${130 + i * 130}`} stroke="#2E1A0E" strokeWidth={3} fill="none" opacity={0.35} />
    ))}
  </>
);

/** Kính lão gọng nâu */
const KinhLao: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = -14 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <ellipse cx={-80} cy={0} rx={70} ry={52} fill="#DDE8F0" opacity={0.35} stroke="#3A2416" strokeWidth={9} />
    <ellipse cx={80} cy={0} rx={70} ry={52} fill="#DDE8F0" opacity={0.35} stroke="#3A2416" strokeWidth={9} />
    <path d="M-12 -6 Q0 -22 12 -6" stroke="#3A2416" strokeWidth={8} fill="none" />
    <path d="M-150 -10 L-250 -40 M150 -10 L250 -40" stroke="#3A2416" strokeWidth={7} />
    <ellipse cx={-100} cy={-18} rx={22} ry={8} fill="#FFFFFF" opacity={0.6} />
  </g>
);

/** Tờ di chúc công chứng: tiêu đề, các dòng chữ, đoạn gạch chân "căn nhà… cho bà Nguyễn Thị Hoa", chữ ký, dấu đỏ */
const DiChuc: React.FC = () => {
  const f = useCurrentFrame();
  const glint = 0.5 + 0.5 * Math.sin(f / 18);
  return (
    <g>
      <MatBan id="nntBan1" />
      {/* hồ sơ bìa xanh bên dưới */}
      <path d="M150 420 L980 380 L1010 1640 L120 1680Z" fill="#2E4E6E" stroke={LINE} strokeWidth={5} />
      <g transform="translate(540 1020) rotate(-3)">
        <rect x={-380} y={-560} width={760} height={1080} fill="#F6F1E4" stroke={LINE} strokeWidth={5} />
        <text x={0} y={-470} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#2A2A3A" fontWeight={700}>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</text>
        <text x={0} y={-430} textAnchor="middle" fontFamily={HAND} fontSize={26} fill="#2A2A3A">Độc lập – Tự do – Hạnh phúc</text>
        <line x1={-120} y1={-418} x2={120} y2={-418} stroke="#2A2A3A" strokeWidth={2} />
        <text x={0} y={-330} textAnchor="middle" fontFamily={HAND} fontSize={76} fill="#1A1A2A" fontWeight={700} letterSpacing={8}>DI CHÚC</text>
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x={-320} y={-260 + i * 52} width={i % 3 === 2 ? 440 : 640} height={12} rx={6} fill="#8A8A98" opacity={0.55} />
        ))}
        {/* đoạn quan trọng */}
        <rect x={-334} y={120} width={668} height={150} fill="#F8E27A" opacity={0.55} />
        <text x={-320} y={170} fontFamily={HAND} fontSize={36} fill="#1A1A2A">Tôi để lại toàn bộ căn nhà</text>
        <text x={-320} y={220} fontFamily={HAND} fontSize={36} fill="#1A1A2A">ba tầng số 27 phố Chợ cho</text>
        <text x={-320} y={262} fontFamily={HAND} fontSize={36} fill="#1A1A2A" fontWeight={700}>bà Nguyễn Thị Hoa.</text>
        {Array.from({ length: 3 }).map((_, i) => (
          <rect key={i} x={-320} y={300 + i * 48} width={i === 2 ? 300 : 620} height={12} rx={6} fill="#8A8A98" opacity={0.55} />
        ))}
        {/* chữ ký run */}
        <text x={150} y={440} textAnchor="middle" fontFamily={HAND} fontSize={28} fill="#2A2A3A">Người lập di chúc</text>
        <path d="M60 490 q20 -40 40 0 t40 -10 q30 -30 50 10 t60 -20" stroke="#1E2A6A" strokeWidth={5} fill="none" />
        {/* dấu đỏ */}
        <g transform="translate(-170 420) rotate(-12)" opacity={0.85}>
          <circle r={92} fill="none" stroke="#C0201A" strokeWidth={9} />
          <circle r={70} fill="none" stroke="#C0201A" strokeWidth={4} />
          <text x={0} y={-22} textAnchor="middle" fontFamily={HAND} fontSize={20} fill="#C0201A" fontWeight={700}>VĂN PHÒNG</text>
          <text x={0} y={4} textAnchor="middle" fontFamily={HAND} fontSize={20} fill="#C0201A" fontWeight={700}>CÔNG CHỨNG</text>
          <path d="M-34 30 L-10 22 L0 38 L10 22 L34 30 L18 46 L-18 46Z" fill="#C0201A" />
        </g>
      </g>
      <KinhLao x={820} y={1700} />
      {/* bút bi */}
      <g transform="translate(200 1600) rotate(32)">
        <rect x={-12} y={-220} width={24} height={240} rx={8} fill="#2A4A8A" stroke={LINE} strokeWidth={3} />
        <path d="M-12 20 L0 56 L12 20Z" fill="#C8C8D0" stroke={LINE} strokeWidth={2} />
      </g>
      <ellipse cx={420} cy={520} rx={260} ry={40} fill="#FFFFFF" opacity={0.08 * glint} />
    </g>
  );
};

/** Phong bì cũ đã bóc + lá thư tay chữ run của bố; dòng "Hoa là con gái bố." đọc rõ; ảnh đen trắng cũ năm 1983 thò ra */
const ThuBo: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f * 0.9) * 1.2;
  return (
    <g>
      <MatBan id="nntBan2" />
      {/* phong bì */}
      <g transform="translate(300 560) rotate(-9)">
        <rect x={-260} y={-160} width={520} height={330} fill="#E4D2A8" stroke={LINE} strokeWidth={5} />
        <path d="M-260 -160 L0 40 L260 -160" fill="#D6C090" stroke={LINE} strokeWidth={4} />
        <text x={-200} y={120} fontFamily={HAND} fontStyle="italic" fontSize={34} fill="#2A2A4A">Chỉ mở khi có người kiện</text>
      </g>
      {/* ảnh đen trắng cũ */}
      <g transform="translate(820 540) rotate(11)">
        <rect x={-150} y={-190} width={300} height={380} fill="#F2EEE2" stroke={LINE} strokeWidth={4} />
        <rect x={-126} y={-166} width={252} height={290} fill="#7A7670" />
        <circle cx={-46} cy={-80} r={34} fill="#3A3834" />
        <path d="M-96 120 Q-46 -30 4 120Z" fill="#3A3834" />
        <circle cx={46} cy={-64} r={30} fill="#4A4844" />
        <path d="M6 120 Q46 0 92 120Z" fill="#5A5854" />
        <path d="M30 -96 Q60 -60 50 -20" stroke="#2A2826" strokeWidth={14} fill="none" />
        <text x={0} y={170} textAnchor="middle" fontFamily={HAND} fontStyle="italic" fontSize={28} fill="#3A3A3A">1983</text>
      </g>
      {/* lá thư */}
      <g transform={`translate(${540 + shake} 1180) rotate(2)`}>
        <rect x={-400} y={-420} width={800} height={860} fill="#F4EEDD" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={i} x1={-370} y1={-330 + i * 60} x2={370} y2={-330 + i * 60} stroke="#A8B8D0" strokeWidth={2} />
        ))}
        <text x={-360} y={-350} fontFamily={HAND} fontStyle="italic" fontSize={40} fill="#1E2A5A">Các con,</text>
        {[[-290, 560], [-230, 620], [-170, 480]].map(([y, w], i) => (
          <path key={i} d={`M-360 ${y - 14} q${w / 8} -14 ${w / 4} 0 t${w / 4} 0 t${w / 4} 0 t${w / 4} 0`} stroke="#3A4A7A" strokeWidth={4} fill="none" opacity={0.7} />
        ))}
        <text x={-360} y={-62} fontFamily={HAND} fontStyle="italic" fontWeight={700} fontSize={62} fill="#14204A">Hoa là con gái bố.</text>
        <path d="M-360 -44 Q-40 -56 300 -40" stroke="#B81E1A" strokeWidth={5} fill="none" />
        {[[50, 600], [110, 520], [170, 640], [230, 400]].map(([y, w], i) => (
          <path key={i} d={`M-360 ${y - 14} q${w / 8} -14 ${w / 4} 0 t${w / 4} 0 t${w / 4} 0 t${w / 4} 0`} stroke="#3A4A7A" strokeWidth={4} fill="none" opacity={0.7} />
        ))}
        {/* vết nước mắt / mực nhòe */}
        <circle cx={160} cy={150} r={38} fill="#6A7AA8" opacity={0.18} />
        <circle cx={-80} cy={290} r={26} fill="#6A7AA8" opacity={0.15} />
        <text x={360} y={380} textAnchor="end" fontFamily={HAND} fontStyle="italic" fontSize={38} fill="#1E2A5A">Bố</text>
      </g>
    </g>
  );
};

const CLOSEUP_NNT_LIST: Record<string, [string, React.FC]> = {
  nntDiChuc: ["NNT · Tờ di chúc công chứng: 'để lại toàn bộ căn nhà… cho bà Nguyễn Thị Hoa', dấu đỏ, kính lão, bút", DiChuc],
  nntThuBo: ["NNT · Phong bì 'Chỉ mở khi có người kiện', thư tay bố 'Hoa là con gái bố.', ảnh đen trắng 1983", ThuBo],
};
export const CLOSEUP_NNT = Object.keys(CLOSEUP_NNT_LIST);
export const CLOSEUP_NNT_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_NNT_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupNNT: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_NNT_LIST[item]?.[1];
  return C ? <C /> : null;
};
