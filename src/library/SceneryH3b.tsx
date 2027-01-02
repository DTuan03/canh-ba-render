import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { FONT } from "./Overlays";
import { Glow } from "./Scenery12";

/* H3 (tiếp): thị trấn ven sông Hưng Yên bây giờ. Phố nhà ống, phòng khách nhà Ngân, buồng Ngân, bến sông có quán nước chè.
 * Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ. Không biển hiệu thương hiệu có thật. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/* một căn nhà ống mặt tiền: tầng 1 cửa cuốn / cửa kính, tầng 2–3 ban công lan can sắt */
const NhaOng: React.FC<{ x: number; w: number; h: number; c: string; sign?: string; night?: boolean; open?: boolean; i: number }> = ({ x, w, h, c, sign, night, open, i }) => {
  const top = 1400 - h;
  return (
    <g>
      <rect x={x} y={top} width={w} height={h} fill={c} stroke={LINE} strokeWidth={5} />
      <rect x={x - 6} y={top - 20} width={w + 12} height={24} fill="#5A4A44" stroke={LINE} strokeWidth={4} />
      {[0, 1].map((k) => {
        const y = top + 60 + k * 300;
        if (y > 1050) return null;
        return (
          <g key={k}>
            <rect x={x + 24} y={y} width={w - 48} height={170} fill={night ? (i % 2 === k % 2 ? "#F8D888" : "#2A3040") : "#9AB8C8"} stroke={LINE} strokeWidth={4} />
            <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + 170} stroke={LINE} strokeWidth={4} />
            <rect x={x + 10} y={y + 170} width={w - 20} height={16} fill="#6A6A70" stroke={LINE} strokeWidth={3} />
            {Array.from({ length: Math.floor((w - 20) / 22) }).map((_, j) => <line key={j} x1={x + 16 + j * 22} y1={y + 170} x2={x + 16 + j * 22} y2={y + 230} stroke="#3A3A40" strokeWidth={4} />)}
            <path d={`M${x + 10} ${y + 230} H${x + w - 10}`} stroke="#3A3A40" strokeWidth={6} />
            {k === 0 && <path d={`M${x + 30} ${y + 236} q20 30 40 0 q20 30 40 0`} stroke="#4E8A3A" strokeWidth={10} fill="none" />}
          </g>
        );
      })}
      {/* tầng 1 */}
      <rect x={x + 16} y={1160} width={w - 32} height={240} fill={open ? (night ? "#F0C878" : "#3A3034") : "#8A8A90"} stroke={LINE} strokeWidth={5} />
      {!open && Array.from({ length: 11 }).map((_, j) => <line key={j} x1={x + 16} y1={1172 + j * 22} x2={x + w - 16} y2={1172 + j * 22} stroke="#6A6A70" strokeWidth={3} />)}
      {sign && (
        <g>
          <rect x={x + 10} y={1090} width={w - 20} height={60} fill="#1E4E8A" stroke={LINE} strokeWidth={4} />
          <text x={x + w / 2} y={1132} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#FFF">{sign}</text>
        </g>
      )}
    </g>
  );
};

/* xe máy dựng chân chống */
const XeMay: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#B83030" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-80} cy={0} r={42} fill="#1A1A1E" stroke={LINE} strokeWidth={4} />
    <circle cx={80} cy={0} r={42} fill="#1A1A1E" stroke={LINE} strokeWidth={4} />
    <circle cx={-80} cy={0} r={16} fill="#8A8A90" />
    <circle cx={80} cy={0} r={16} fill="#8A8A90" />
    <path d="M-110 -40 Q-60 -90 20 -80 L60 -50 L100 -70 L110 -30 L-120 -20Z" fill={c} stroke={LINE} strokeWidth={4} />
    <rect x={-60} y={-110} width={110} height={30} rx={12} fill="#1E1A1E" stroke={LINE} strokeWidth={4} />
    <path d="M70 -70 L90 -140 L120 -146" stroke="#3A3A40" strokeWidth={8} fill="none" />
  </g>
);

/* ---------- Phố thị trấn: dãy nhà ống, cột điện dây chằng chịt, vỉa hè, xe máy, quán nước vỉa hè ----------
 * Đi trên vỉa hè: y≈1720 · variants: car (ô tô đen đỗ trước cửa) · hien (cận hiên nhà ông Tám: ghế nhựa, ấm chè, cây đàn) · night */
export const PhoH3: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  return (
    <g>
      <defs>
        <linearGradient id="h3PhoSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={night ? "#0A1020" : "#A8C8E0"} />
          <stop offset="100%" stopColor={night ? "#1E2438" : "#F0E4C8"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#h3PhoSky)" />
      {night && <circle cx={860} cy={200} r={44} fill="#F4EAC8" opacity={0.9} />}
      {/* dãy nhà ống phía sau */}
      {[[-20, 230, 1000, "#E8D8B8", "TẠP HÓA"], [210, 200, 880, "#D8B8A8", ""], [410, 260, 1120, "#C8D0B8", "VẬT LIỆU XÂY DỰNG"], [670, 220, 960, "#E0C8C0", ""], [890, 220, 1060, "#D0C0D8", "SỬA XE"]].map(([x, w, h, c, sign], i) => (
        <NhaOng key={i} x={x as number} w={w as number} h={h as number} c={night ? "#4A4450" : (c as string)} sign={(sign as string) || undefined} night={night} open={i % 2 === 0} i={i} />
      ))}
      {/* cột điện, dây */}
      <rect x={600} y={300} width={22} height={1120} fill="#8A8A88" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((k) => (
        <path key={k} d={`M-20 ${360 + k * 26} Q300 ${460 + k * 30 + Math.sin(f / 30 + k) * 4} 611 ${380 + k * 20} Q860 ${470 + k * 26} 1100 ${400 + k * 28}`} stroke="#1E1E22" strokeWidth={3} fill="none" />
      ))}
      <path d="M560 430 q20 60 40 10 q10 50 30 -10" stroke="#1E1E22" strokeWidth={4} fill="none" />
      {/* vỉa hè, lòng đường */}
      <rect y={1400} width={W} height={180} fill={night ? "#4A4A50" : "#B8B0A0"} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 100} y1={1400} x2={i * 100 - 40} y2={1580} stroke="#8A8478" strokeWidth={3} />)}
      <rect y={1580} width={W} height={340} fill={night ? "#2A2A30" : "#5A5A60"} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 300 + 40} y={1740} width={160} height={16} fill="#E8E0C8" opacity={0.7} />)}
      <XeMay x={160} y={1500} s={0.9} />
      <XeMay x={880} y={1510} s={0.85} c="#2A4A8A" />
      {night && [[220, 1160], [700, 1200]].map(([x, y], i) => <Glow key={i} x={x} y={y} r={300} k={0.7} />)}
      {has("car") && (
        <g transform="translate(560 1690)">
          <ellipse cx={0} cy={60} rx={430} ry={30} fill="#000" opacity={0.3} />
          <path d="M-420 40 L-420 -60 Q-400 -100 -300 -110 L-200 -200 Q-150 -230 100 -230 Q220 -230 300 -120 L400 -100 Q430 -90 430 -40 L430 40Z" fill="#16161C" stroke={LINE} strokeWidth={6} />
          <path d="M-180 -190 L-160 -120 H60 V-212 Q-100 -214 -180 -190Z M90 -212 V-120 H270 Q220 -200 90 -212Z" fill="#5A6A80" opacity={0.8} />
          <path d="M-170 -180 L-120 -180 L-150 -130Z" fill="#FFF" opacity={0.25} />
          {[-260, 260].map((x) => <g key={x}><circle cx={x} cy={40} r={62} fill="#0A0A0E" stroke={LINE} strokeWidth={5} /><circle cx={x} cy={40} r={28} fill="#9A9AA2" /></g>)}
          <rect x={360} y={-70} width={60} height={22} rx={6} fill="#F8E8A8" />
          <rect x={-70} y={-30} width={140} height={40} rx={4} fill="#E8E8E8" stroke={LINE} strokeWidth={2} />
        </g>
      )}
      {has("hien") && (
        <g>
          {/* hiên nhà ông Tám: mái tôn, ghế nhựa đỏ, bàn con, ấm chè, điếu cày, cây đàn nguyệt treo */}
          <path d="M-20 820 H1100 V900 H-20Z" fill="#7A8A8A" stroke={LINE} strokeWidth={5} />
          {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={i * 52} y1={822} x2={i * 52} y2={898} stroke="#5A6A6A" strokeWidth={4} />)}
          {[60, 1000].map((x) => <rect key={x} x={x} y={900} width={20} height={700} fill="#6A6A70" />)}
          <g transform="translate(560 1640)">
            <rect x={-120} y={-80} width={240} height={20} fill="#8A6A48" stroke={LINE} strokeWidth={4} />
            <path d="M-100 -60 V60 M100 -60 V60" stroke="#6A4A30" strokeWidth={10} />
            <ellipse cx={-40} cy={-100} rx={40} ry={30} fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
            {[20, 60].map((x) => <rect key={x} x={x} y={-120} width={26} height={36} rx={4} fill="#F4F0E8" stroke={LINE} strokeWidth={3} />)}
            <path d={`M-40 -134 q${8 + Math.sin(f / 12) * 8} -40 0 -80`} stroke="#F0ECE4" strokeWidth={5} fill="none" opacity={0.5} />
          </g>
          {[[300, 1700], [820, 1700]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x={-60} y={-90} width={120} height={20} rx={6} fill="#D82A2A" stroke={LINE} strokeWidth={4} />
              <path d="M-50 -70 L-60 40 M50 -70 L60 40" stroke="#B82020" strokeWidth={10} />
            </g>
          ))}
          <g transform="translate(940 1240) rotate(8)">
            <circle cx={0} cy={0} r={70} fill="#B8783A" stroke={LINE} strokeWidth={5} />
            <rect x={-12} y={-300} width={24} height={240} fill="#8A5A2A" stroke={LINE} strokeWidth={4} />
            <circle cx={0} cy={0} r={14} fill="#3A2A1A" />
          </g>
        </g>
      )}
    </g>
  );
};

/* ---------- Phòng khách nhà Ngân: bộ bàn ghế gỗ, ti vi, bàn thờ gia tiên treo (ảnh bố), lịch treo, cầu thang lên tầng hai ----------
 * ngồi ghế: sit y≈1640 · đứng: y≈1740 · variants: night (đèn tuýp tắt, chỉ đèn bàn thờ) · stair (nhìn từ chân cầu thang, ánh đỏ phòng điện hắt xuống) */
export const PhongKhachH3: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const stair = has("stair");
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#3A3A44" : "#E8DCC0"} />
      <rect y={1320} width={W} height={600} fill={night ? "#4A4038" : "#C8A880"} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1320 + i * 100} x2={W} y2={1320 + i * 100} stroke={night ? "#3A302A" : "#A88860"} strokeWidth={3} />)}
      {Array.from({ length: 9 }).map((_, i) => <line key={`v${i}`} x1={i * 140} y1={1320} x2={i * 140 - 60} y2={1920} stroke={night ? "#3A302A" : "#A88860"} strokeWidth={3} />)}
      {/* bàn thờ gia tiên treo, ảnh bố */}
      <g transform="translate(300 520)">
        <rect x={-180} y={0} width={360} height={40} fill="#8A2A20" stroke={LINE} strokeWidth={5} />
        <path d="M-150 40 L-120 120 H120 L150 40" fill="#6A2018" stroke={LINE} strokeWidth={4} />
        <rect x={-60} y={-200} width={120} height={160} fill="#2A2420" stroke="#C8962E" strokeWidth={8} />
        <circle cx={0} cy={-140} r={30} fill="#9A9088" />
        <path d="M-40 -60 Q0 -110 40 -60Z" fill="#5A5A60" />
        <path d="M-50 -10 Q-56 -40 0 -44 Q56 -40 50 -10Z" fill="#D8CFC0" stroke={LINE} strokeWidth={3} />
        {[-110, 110].map((x) => <g key={x}><rect x={x - 8} y={-60} width={16} height={60} fill="#D02424" /><circle cx={x} cy={-66} r={10} fill="#FF6040" opacity={0.8} /></g>)}
        {[-14, 0, 14].map((dx, i) => <path key={i} d={`M${dx} -44 q${6 + Math.sin(f / 14 + i) * 8} -50 0 -100`} stroke="#E8E0D8" strokeWidth={3} fill="none" opacity={0.35} />)}
        <Glow x={0} y={-40} r={night ? 380 : 200} k={night ? 0.8 : 0.4} />
      </g>
      {/* lịch treo tường, đồng hồ */}
      <g transform="translate(620 360)">
        <rect x={-70} y={0} width={140} height={190} fill="#F4F0E8" stroke={LINE} strokeWidth={4} />
        <rect x={-70} y={0} width={140} height={50} fill="#C82020" />
        <text x={0} y={130} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={70} fill="#C82020">18</text>
      </g>
      <circle cx={800} cy={300} r={50} fill="#F4F0E8" stroke={LINE} strokeWidth={5} />
      <path d="M800 300 V266 M800 300 L824 312" stroke={LINE} strokeWidth={5} />
      {/* kệ ti vi */}
      <g transform="translate(300 1250)">
        <rect x={-220} y={-20} width={440} height={110} fill="#6A4A34" stroke={LINE} strokeWidth={5} />
        <rect x={-180} y={-300} width={360} height={220} rx={8} fill="#141418" stroke={LINE} strokeWidth={6} />
        <rect x={-166} y={-286} width={332} height={192} fill={night ? "#2A4A7A" : "#1E2228"} opacity={night ? 0.7 : 1} />
        <rect x={-30} y={-80} width={60} height={60} fill="#2A2A2E" />
      </g>
      {/* cầu thang lên tầng hai (bên phải) */}
      <g>
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={760 + i * 30} y={1320 - i * 110} width={360} height={110} fill={night ? "#5A4A40" : "#B89878"} stroke={LINE} strokeWidth={4} />
        ))}
        <path d="M740 1320 L1010 330" stroke="#3A2A20" strokeWidth={14} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={760 + i * 30} y1={1300 - i * 110} x2={760 + i * 30} y2={1200 - i * 110} stroke="#3A2A20" strokeWidth={6} />)}
        {stair && (
          <g style={{ mixBlendMode: "screen" }}>
            <path d="M880 0 L1080 0 L1080 700 L900 500Z" fill="#E03030" opacity={0.25 + Math.sin(f / 8) * 0.06} />
          </g>
        )}
      </g>
      {/* bộ bàn ghế gỗ, ấm chén, xấp giấy nợ */}
      <g transform="translate(520 1600)">
        <rect x={-260} y={-40} width={520} height={30} fill="#7A5234" stroke={LINE} strokeWidth={5} />
        <path d="M-230 -10 V120 M230 -10 V120" stroke="#5A3A24" strokeWidth={14} />
        <ellipse cx={-120} cy={-56} rx={36} ry={24} fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
        {[-40, 0].map((x) => <rect key={x} x={x} y={-70} width={24} height={28} rx={3} fill="#F4F0E8" stroke={LINE} strokeWidth={2} />)}
        {[0, 1, 2].map((k) => <rect key={k} x={80 + k * 6} y={-52 - k * 6} width={130} height={14} fill="#F8F4EA" stroke="#8A8478" strokeWidth={2} transform={`rotate(${-4 + k * 3} 140 -50)`} />)}
      </g>
      {night && <rect width={W} height={H} fill="#0A0C18" opacity={0.35} />}
    </g>
  );
};

/* ---------- Buồng Ngân: giường đơn, bàn học (sách ôn thi, đèn bàn), móc áo treo ÁO NGỰ ĐỎ, cửa sổ ra sông ----------
 * ngồi giường: sit x≈0.5 y≈1600 · nằm: lie x≈0.5 y≈1360 · variants: night · phone (màn hình điện thoại hắt xanh) · wet (áo ướt sũng, vũng nước, sáng sớm) */
export const BuongNganH3: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const wet = has("wet");
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#262A3A" : "#D8E0E4"} />
      <rect y={1360} width={W} height={560} fill={night ? "#3A3430" : "#B8A08A"} />
      {/* cửa sổ ra sông */}
      <g>
        <rect x={380} y={300} width={320} height={420} fill="#E8E8E8" stroke={LINE} strokeWidth={6} />
        <rect x={396} y={316} width={288} height={388} fill={night ? "#0A1424" : wet ? "#C8D4DC" : "#A8C8E0"} />
        {night && <circle cx={620} cy={400} r={26} fill="#F4EAC8" />}
        <path d="M396 600 Q540 580 684 610 V704 H396Z" fill={night ? "#142030" : "#8AA0B0"} />
        <line x1={540} y1={316} x2={540} y2={704} stroke="#E8E8E8" strokeWidth={10} />
        {wet && Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${420 + i * 46} 320 v380`} stroke="#FFF" strokeWidth={2} opacity={0.2} />)}
      </g>
      {/* móc áo, áo ngự đỏ */}
      <g transform={`translate(860 380) rotate(${Math.sin(f / 30) * 1.5})`}>
        <path d="M0 -40 Q0 -70 20 -70" stroke="#8A8A90" strokeWidth={5} fill="none" />
        <path d="M-90 20 L0 -30 L90 20" stroke="#8A8A90" strokeWidth={6} fill="none" />
        <path d="M-90 20 L-130 160 L-100 170 L-80 110 L-90 560 H90 L80 110 L100 170 L130 160 L90 20 Q0 70 -90 20Z" fill={wet ? "#8A1820" : "#C02428"} stroke={LINE} strokeWidth={5} />
        <path d="M-40 20 L0 140 L40 20" stroke="#E8B848" strokeWidth={14} fill="none" />
        <path d="M-90 300 H90" stroke="#E8B848" strokeWidth={10} />
        {wet && [-60, -10, 40, 70].map((x, i) => {
          const t = ((f + i * 12) % 40) / 40;
          return <ellipse key={i} cx={x} cy={560 + t * 820} rx={7} ry={12} fill="#9AB8D8" opacity={0.85 * (1 - t * 0.5)} />;
        })}
      </g>
      {wet && (
        <g>
          <ellipse cx={860} cy={1820} rx={190} ry={40} fill="#3A4A5A" opacity={0.6} />
          <path d="M760 1820 q60 -14 200 4" stroke="#6A5A3A" strokeWidth={8} fill="none" opacity={0.6} />
        </g>
      )}
      {/* bàn học, sách, đèn bàn */}
      <g transform="translate(200 1300)">
        <rect x={-200} y={-30} width={400} height={30} fill="#C8A070" stroke={LINE} strokeWidth={5} />
        <path d="M-180 0 V300 M180 0 V300" stroke="#8A6A48" strokeWidth={14} />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-160} y={-60 - k * 26} width={150 - k * 8} height={24} fill={["#3A6AA8", "#C84A3A", "#4A8A5A", "#E8C848"][k]} stroke={LINE} strokeWidth={3} />)}
        <text x={-90} y={-145} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill="#3A2A2A">ÔN THI</text>
        <path d="M80 -30 L110 -180 L170 -200" stroke="#3A3A40" strokeWidth={8} fill="none" />
        <path d="M140 -220 L210 -190 L170 -160Z" fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
        {night && <Glow x={190} y={-170} r={220} k={0.5} />}
      </g>
      {/* giường đơn, chăn hoa */}
      <g>
        <rect x={300} y={1340} width={620} height={110} fill="#8A6A4A" stroke={LINE} strokeWidth={5} />
        <rect x={300} y={1280} width={620} height={70} rx={20} fill="#F0D8E0" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={330 + i * 60} cy={1314} r={10} fill="#E8809A" />)}
        <rect x={300} y={1450} width={24} height={120} fill="#6A4A30" />
        <rect x={896} y={1450} width={24} height={120} fill="#6A4A30" />
        <rect x={320} y={1240} width={120} height={50} rx={20} fill="#F8F4EC" stroke={LINE} strokeWidth={3} />
      </g>
      {has("phone") && (
        <g style={{ mixBlendMode: "screen" }}>
          <circle cx={540} cy={1440} r={360} fill="#5A90FF" opacity={0.18 + Math.sin(f / 9) * 0.03} />
        </g>
      )}
      {night && <rect width={W} height={H} fill="#060814" opacity={0.3} />}
    </g>
  );
};

/* ---------- Bến sông có quán nước chè lá cọ, cầu bê tông xa xa ----------
 * ngồi ghế quán: sit x≈0.28 y≈1700 · đứng: y≈1720 */
export const BenSongH3: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="h3BenSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8C8A0" />
          <stop offset="100%" stopColor="#F4E8D0" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#h3BenSky)" />
      {/* bờ bên kia, cầu bê tông */}
      <path d="M0 760 Q300 720 600 750 T1080 740 V820 H0Z" fill="#7A9A6A" />
      <path d="M-20 640 H1100" stroke="#A8A8A0" strokeWidth={26} />
      {[100, 360, 620, 880].map((x) => <rect key={x} x={x} y={650} width={28} height={140} fill="#9A9A92" />)}
      {/* sông */}
      <rect y={800} width={W} height={500} fill="#8AA0A0" />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${((i * 140 + f * 1.5) % 1240) - 120} ${860 + (i % 5) * 80} q40 -10 80 0`} stroke="#C8D8D4" strokeWidth={4} fill="none" opacity={0.7} />)}
      {/* bậc bến */}
      {[0, 1, 2].map((i) => <rect key={i} x={460 - i * 40} y={1200 + i * 50} width={300 + i * 80} height={50} fill="#9A9488" stroke={LINE} strokeWidth={4} />)}
      <rect y={1350} width={W} height={570} fill="#B8A888" />
      {/* quán nước chè lá cọ */}
      <g>
        <path d="M-20 900 L560 860 L600 1000 L-20 1040Z" fill="#B89A58" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 44} y1={880 - i * 2} x2={i * 44 + 10} y2={1030} stroke="#8A6A38" strokeWidth={3} />)}
        {[40, 520].map((x) => <rect key={x} x={x} y={990} width={18} height={620} fill="#7A5A30" />)}
        <g transform="translate(300 1560)">
          <rect x={-170} y={-60} width={340} height={22} fill="#7A5A3A" stroke={LINE} strokeWidth={4} />
          <path d="M-150 -40 V90 M150 -40 V90" stroke="#5A3A24" strokeWidth={10} />
          <ellipse cx={-80} cy={-86} rx={44} ry={32} fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
          {[0, 40, 80].map((x) => <rect key={x} x={x} y={-100} width={26} height={36} rx={4} fill="#F4F0E8" stroke={LINE} strokeWidth={3} />)}
          <rect x={110} y={-130} width={50} height={70} fill="#E8D8A0" stroke={LINE} strokeWidth={3} />
          <path d={`M-80 -120 q${8 + Math.sin(f / 12) * 8} -40 0 -80`} stroke="#F0ECE4" strokeWidth={5} fill="none" opacity={0.5} />
        </g>
        {/* bát hương nhỏ ở gốc cột bến */}
        <g transform="translate(760 1230)">
          <rect x={-30} y={-50} width={60} height={50} fill="#9A8A70" stroke={LINE} strokeWidth={3} />
          <path d="M-22 -50 Q-24 -80 0 -82 Q24 -80 22 -50Z" fill="#E8E0C8" stroke={LINE} strokeWidth={3} />
          {[-8, 8].map((dx) => <line key={dx} x1={dx} y1={-82} x2={dx} y2={-130} stroke="#C84030" strokeWidth={3} />)}
        </g>
      </g>
    </g>
  );
};

export const H3B_BACKGROUNDS = {
  h3Pho: {
    label: "H3: phố thị trấn ven sông bây giờ: dãy nhà ống, cột điện dây chằng chịt, vỉa hè, xe máy (đi vỉa hè y≈1720)",
    variants: { car: "ô tô đen đỗ trước cửa", hien: "hiên nhà ông Tám: ghế nhựa, ấm chè, đàn nguyệt treo", night: "đêm" },
    render: (v?: string) => <PhoH3 variant={v} />,
  },
  h3PhongKhach: {
    label: "H3: phòng khách nhà ống: bàn thờ gia tiên treo (ảnh bố), ti vi, lịch, cầu thang lên tầng hai, bàn ghế gỗ có xấp giấy nợ (ngồi sit y≈1640; đứng y≈1740)",
    variants: { night: "đêm, chỉ đèn bàn thờ", stair: "ánh đỏ phòng điện hắt xuống cầu thang" },
    render: (v?: string) => <PhongKhachH3 variant={v} />,
  },
  h3BuongNgan: {
    label: "H3: buồng Ngân: giường đơn chăn hoa, bàn học sách ôn thi, cửa sổ ra sông, áo ngự đỏ treo móc (ngồi giường sit y≈1600; nằm lie y≈1360)",
    variants: { night: "đêm", phone: "màn hình điện thoại hắt xanh", wet: "áo ướt sũng nhỏ nước, vũng nước" },
    render: (v?: string) => <BuongNganH3 variant={v} />,
  },
  h3BenSong: { label: "H3: bến sông có quán nước chè lá cọ, bậc bến, bát hương nhỏ, cầu bê tông xa (ngồi quán sit x≈0.28 y≈1700)", outdoor: true, render: (v?: string) => <BenSongH3 variant={v} /> },
};
