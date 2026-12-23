import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Chị tôi về ăn giỗ" PHẦN 2 (Hà Nam Ninh 1987): trường làng, ngõ nhà bà Thìn, lò gạch đầu làng, buồng mẹ có hòm gỗ,
 * và các cận cảnh: then cửa liếp, bàn tay bà Thìn, mảng tóc nổi dưới trăng, lá thư tay, hai cái bóng ở bậc ao,
 * đáy hòm có bọc giấy báo, bộ áo hoa cháy sém, bàn tay bố quấn giẻ. Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/* Lũy tre xa: dải xanh có ngọn tre */
const LuyTreXa: React.FC<{ y: number; c?: string }> = ({ y, c = "#4E6A44" }) => (
  <g>
    <path d={`M0 ${y} ${Array.from({ length: 12 }).map((_, i) => `Q${i * 95 + 45} ${y - 90 - (i % 3) * 30} ${i * 95 + 95} ${y - 10}`).join(" ")} L1080 ${y + 120} L0 ${y + 120}Z`} fill={c} />
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i * 70 + 20} ${y} q10 -80 30 -130`} stroke="#3E5A36" strokeWidth={5} fill="none" />)}
  </g>
);

/* Mái rạ ngoài trời (nhà tranh nhìn ngang) */
const NhaRa: React.FC<{ x: number; y: number; w: number; s?: number }> = ({ x, y, w, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-30 0 L${w / 2} -150 L${w + 30} 0Z`} fill="#C8A866" stroke={LINE} strokeWidth={5} />
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={(i * w) / 10} y1={-10} x2={(i * w) / 10 + 20} y2={-120 + Math.abs(i - 5) * 20} stroke="#A88A4A" strokeWidth={3} />)}
    <rect x={0} y={0} width={w} height={160} fill="#A8885E" stroke={LINE} strokeWidth={5} />
    <rect x={w * 0.4} y={40} width={w * 0.22} height={120} fill="#3A2A1E" stroke={LINE} strokeWidth={4} />
  </g>
);

/* ---------- Trường làng: dãy lớp mái ngói, cột cờ, cây bàng, sân đất (người đứng: y≈1500) ---------- */
export const TruongLang: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={900} fill="#BCD4E0" />
      <ellipse cx={300} cy={200} rx={160} ry={50} fill="#F4F4EC" opacity={0.8} />
      <LuyTreXa y={720} />
      {/* dãy lớp học mái ngói đỏ, tường vôi vàng, cửa xanh */}
      <g>
        <path d="M60 700 L1020 700 L1060 820 L20 820Z" fill="#A8442E" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={40 + i * 46} y1={706} x2={30 + i * 46} y2={816} stroke="#7E3020" strokeWidth={3} />)}
        <rect x={60} y={820} width={960} height={300} fill="#E8D48A" stroke={LINE} strokeWidth={5} />
        {[140, 380, 620, 860].map((x) => (
          <g key={x}>
            <rect x={x} y={880} width={110} height={170} fill="#4A7A7A" stroke={LINE} strokeWidth={4} />
            {[0, 1, 2].map((k) => <line key={k} x1={x + 10} y1={910 + k * 50} x2={x + 100} y2={910 + k * 50} stroke="#2E5A5A" strokeWidth={4} />)}
          </g>
        ))}
        <rect x={60} y={1110} width={960} height={30} fill="#9A8A6A" stroke={LINE} strokeWidth={4} />
        <rect x={420} y={760} width={240} height={50} fill="#F4ECD0" stroke={LINE} strokeWidth={3} />
        <text x={540} y={796} textAnchor="middle" fontSize={28} fontWeight={800} fill="#A82A1E" fontFamily="sans-serif">TRƯỜNG CẤP I</text>
      </g>
      {/* cột cờ */}
      <rect x={960} y={420} width={12} height={720} fill="#8A8A8A" stroke={LINE} strokeWidth={2} />
      <path d={`M972 430 Q${1030 + Math.sin(f / 8) * 10} ${450 + Math.sin(f / 6) * 6} 1060 440 L1060 520 Q${1030 + Math.sin(f / 8) * 10} ${530 + Math.sin(f / 6) * 6} 972 510Z`} fill="#D8281E" stroke={LINE} strokeWidth={3} />
      <path d="M1010 465 l6 14 l15 0 l-12 9 l5 15 l-14 -9 l-14 9 l5 -15 l-12 -9 l15 0Z" fill="#F4D030" />
      {/* sân đất, cây bàng tán rộng trái */}
      <rect x={0} y={1140} width={W} height={780} fill="#B89A70" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 151) % 1080} cy={1180 + ((i * 97) % 700)} r={4} fill="#9A7E58" />)}
      <path d="M150 1700 Q170 1300 140 1100 L210 1100 Q200 1300 230 1700Z" fill="#5A4430" stroke={LINE} strokeWidth={5} />
      {[[60, 900, 150], [200, 840, 170], [320, 930, 130], [120, 1020, 120]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill={i % 2 ? "#4E7A3A" : "#5E8A44"} stroke={LINE} strokeWidth={3} />)}
      {[[60, 960], [280, 900], [180, 1040]].map(([x, y], i) => <ellipse key={`l${i}`} cx={x} cy={y} rx={22} ry={14} fill="#C8642A" />)}
      {/* trống trường treo hiên */}
      <g transform="translate(560 1040)">
        <rect x={-46} y={-40} width={92} height={80} rx={20} fill="#A8442E" stroke={LINE} strokeWidth={4} />
        <ellipse cx={-46} cy={0} rx={12} ry={40} fill="#E8D4A8" stroke={LINE} strokeWidth={3} />
      </g>
      <rect width={W} height={H} fill="#FFF4D8" opacity={0.08} />
    </g>
  );
};

/* ---------- Ngõ nhỏ có cổng tre nhà bà Thìn: rào râm bụt, cây cau, ngõ đất, chiều (người ngồi cổng: sit x≈0.3 y≈1560) ---------- */
export const CongTre: React.FC<{ variant?: string }> = () => (
  <g>
    <rect width={W} height={900} fill="#E8C49A" />
    <circle cx={860} cy={380} r={70} fill="#FFE0A0" opacity={0.9} />
    <LuyTreXa y={760} c="#5A6A3E" />
    <NhaRa x={520} y={940} w={420} s={0.9} />
    {/* cây cau */}
    <path d="M420 1300 Q430 900 410 560" stroke="#7A6A4A" strokeWidth={18} fill="none" />
    {[-60, -20, 20, 60, 100].map((a, i) => <path key={i} d={`M410 560 q${a} -60 ${a * 2.2} 20`} stroke="#4E7A3A" strokeWidth={14} fill="none" strokeLinecap="round" />)}
    {/* ngõ đất */}
    <path d="M0 1180 L1080 1180 L1080 1920 L0 1920Z" fill="#A8885E" />
    <path d="M380 1180 L700 1180 L1000 1920 L120 1920Z" fill="#B8986A" />
    {/* rào râm bụt hai bên có hoa đỏ */}
    {[[0, 330], [760, 1080]].map(([a, b], k) => (
      <g key={k}>
        <rect x={a} y={1040} width={b - a} height={200} fill="#3E6A34" stroke={LINE} strokeWidth={4} rx={40} />
        {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={a + 20 + ((i * 53) % (b - a - 40))} cy={1060 + ((i * 37) % 160)} r={12} fill="#D8302A" />)}
      </g>
    ))}
    {/* cổng tre hai cánh mở, khung tre */}
    <g>
      <rect x={330} y={900} width={22} height={360} fill="#A8884A" stroke={LINE} strokeWidth={4} />
      <rect x={740} y={900} width={22} height={360} fill="#A8884A" stroke={LINE} strokeWidth={4} />
      <rect x={316} y={892} width={460} height={22} fill="#A8884A" stroke={LINE} strokeWidth={4} />
      <path d="M352 960 L470 990 L470 1250 L352 1240Z" fill="#C8A866" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={370 + i * 28} y1={965 + i * 7} x2={370 + i * 28} y2={1242} stroke="#8A6E3A" strokeWidth={3} />)}
    </g>
    {/* cái ghế con, cơi trầu */}
    <rect x={240} y={1500} width={120} height={20} fill="#7A5A3A" stroke={LINE} strokeWidth={3} />
    <g transform="translate(420 1560)">
      <ellipse cx={0} cy={0} rx={50} ry={16} fill="#8A3A2A" stroke={LINE} strokeWidth={3} />
      <ellipse cx={-14} cy={-6} rx={14} ry={6} fill="#4E8A3A" />
      <ellipse cx={18} cy={-6} rx={10} ry={5} fill="#E8E0C8" />
    </g>
    <rect width={W} height={H} fill="#FFB060" opacity={0.08} />
  </g>
);

/* ---------- Lò gạch đầu làng: lò đất hình tháp có ống khói, hàng gạch mộc phơi, khuôn gạch (người đứng: y≈1560) ---------- */
export const LoGach: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={900} fill="#D8C8A8" />
      <LuyTreXa y={800} c="#6A7A4E" />
      {/* lò gạch: khối đất nung hình thang, cửa lò đỏ lửa, ống khói */}
      <g>
        <path d="M520 1180 L620 560 L920 560 L1020 1180Z" fill="#9A5A3A" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={560 + i * 4} y1={600 + i * 48} x2={980 - i * 4} y2={600 + i * 48} stroke="#7A4428" strokeWidth={3} opacity={0.6} />)}
        <rect x={720} y={380} width={90} height={200} fill="#7A4428" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2].map((k) => {
          const t = ((f + k * 30) % 90) / 90;
          return <circle key={k} cx={765 + Math.sin(t * 6 + k) * 30} cy={360 - t * 300} r={40 + t * 50} fill="#6A6464" opacity={0.45 * (1 - t)} />;
        })}
        <path d="M700 1180 L700 1040 Q770 980 840 1040 L840 1180Z" fill="#2A1A14" stroke={LINE} strokeWidth={5} />
        <path d="M720 1180 L720 1080 Q770 1040 820 1080 L820 1180Z" fill="#E8642A" opacity={0.8 + 0.2 * Math.sin(f / 4)} />
      </g>
      <Glow x={770} y={1120} r={260} k={0.6} />
      {/* nền bãi đất, hàng gạch mộc xếp phơi */}
      <rect x={0} y={1180} width={W} height={740} fill="#A8805A" />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x={20 + i * 58 + row * 10} y={1240 + row * 46} width={50} height={36} fill={row === 2 ? "#B86A44" : "#C89A70"} stroke={LINE} strokeWidth={3} />
          ))}
        </g>
      ))}
      {/* khuôn gạch gỗ, xe cút kít */}
      <rect x={760} y={1500} width={160} height={50} fill="none" stroke="#6A4A2A" strokeWidth={10} />
      <g transform="translate(180 1640)">
        <path d="M0 0 L240 0 L210 -70 L20 -70Z" fill="#6A6A6A" stroke={LINE} strokeWidth={4} />
        <circle cx={250} cy={20} r={30} fill="#3A3A3A" stroke={LINE} strokeWidth={4} />
        <line x1={0} y1={-20} x2={-80} y2={-60} stroke="#7A5A3A" strokeWidth={10} />
      </g>
      <rect width={W} height={H} fill="#FFD8A0" opacity={0.08} />
    </g>
  );
};

/* ---------- Buồng mẹ: vách đất, giường tre, HÒM GỖ cũ có khóa ở góc phải (người ngồi bên hòm: sit x≈0.62 y≈1560) ----------
 * variants: open (nắp hòm mở, quần áo vắt mép) · day (mặc định sáng) */
export const BuongMe: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  return (
    <g>
      <rect width={W} height={H} fill="#7A6248" />
      <rect x={0} y={0} width={W} height={1320} fill="#9A7E58" />
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={(i * 263) % 1080} cy={240 + ((i * 197) % 1000)} rx={60 + (i % 4) * 30} ry={30 + (i % 3) * 18} fill="#7A6244" opacity={0.35} />)}
      <rect x={0} y={0} width={W} height={150} fill="#6A5232" />
      {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={(i * 29) % W} y1={0} x2={((i * 29) % W) + 14} y2={150} stroke="#8A6E42" strokeWidth={3} opacity={0.6} />)}
      {/* cửa sổ con có nắng xiên */}
      <rect x={140} y={380} width={180} height={220} fill="#E8E4C8" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={160 + i * 42} y={380} width={10} height={220} fill="#6A5432" />)}
      <path d="M140 600 L320 600 L620 1500 L300 1500Z" fill="#FFF0C0" opacity={0.18} />
      {/* quần áo treo sào tre, nón */}
      <line x1={420} y1={420} x2={1000} y2={400} stroke="#8A7040" strokeWidth={10} />
      <path d="M480 420 L580 420 L570 640 L490 640Z" fill="#6A4C38" stroke={LINE} strokeWidth={4} />
      <path d="M640 416 L760 414 L750 600 L650 602Z" fill="#4E8A9A" stroke={LINE} strokeWidth={4} />
      <path d="M820 470 L890 400 L960 470Z" fill="#C8A86A" stroke={LINE} strokeWidth={4} />
      {/* nền đất */}
      <rect x={0} y={1320} width={W} height={600} fill="#5A4634" />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={(i * 151) % 1080} cy={1350 + ((i * 89) % 560)} r={4} fill="#3E3024" />)}
      {/* giường tre bên trái */}
      <rect x={0} y={1200} width={360} height={36} fill="#A08850" stroke={LINE} strokeWidth={4} />
      <rect x={320} y={1236} width={24} height={200} fill="#7A6438" />
      <rect x={20} y={1160} width={160} height={44} rx={16} fill="#8A5A4A" stroke={LINE} strokeWidth={3} />
      {/* hòm gỗ cũ góc phải */}
      <g transform="translate(560 1260)">
        <ellipse cx={210} cy={240} rx={260} ry={26} fill="#000" opacity={0.25} />
        <rect x={0} y={60} width={420} height={180} fill="#6A4226" stroke={LINE} strokeWidth={6} />
        {[0, 1].map((k) => <rect key={k} x={0} y={110 + k * 70} width={420} height={6} fill="#4A2E18" />)}
        {[20, 380].map((x) => <rect key={x} x={x} y={60} width={20} height={180} fill="#3E2A1A" />)}
        {has("open") ? (
          <g>
            <path d="M0 60 L420 60 L400 -120 L20 -120Z" fill="#7A4E2E" stroke={LINE} strokeWidth={6} />
            <rect x={14} y={48} width={392} height={20} fill="#2A1A10" />
            <path d="M40 60 Q80 20 140 56 Q200 30 260 58" fill="#C8B080" stroke={LINE} strokeWidth={3} />
            <path d="M300 58 Q330 0 380 40 L370 120 L330 110Z" fill="#7A5A6A" stroke={LINE} strokeWidth={3} />
          </g>
        ) : (
          <g>
            <path d="M-10 60 L430 60 L420 10 L0 10Z" fill="#7A4E2E" stroke={LINE} strokeWidth={6} />
            <rect x={190} y={56} width={40} height={40} rx={4} fill="#C8A040" stroke={LINE} strokeWidth={3} />
          </g>
        )}
      </g>
      <rect width={W} height={H} fill="#FFF0D0" opacity={0.06} />
    </g>
  );
};

/* ================= Cận cảnh ================= */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

/* Cửa liếp tre khép, thanh then gỗ cài ngang; đêm, then khẽ giật từng chút (bị kéo từ phía ngoài) */
const CThenCua: React.FC = () => {
  const f = useCurrentFrame();
  const jerk = f % 50 < 6 ? Math.sin(f) * 6 : 0;
  return (
    <g>
      <NenCan c="#1E1A24" />
      <rect x={140} y={0} width={800} height={1920} fill="#6A5634" />
      {Array.from({ length: 20 }).map((_, i) => <rect key={i} x={140 + i * 40} y={0} width={34} height={1920} fill={i % 2 ? "#7A6440" : "#6E5A38"} stroke={LINE} strokeWidth={2} />)}
      {[400, 1300].map((y) => <rect key={y} x={140} y={y} width={800} height={22} fill="#5A4426" stroke={LINE} strokeWidth={3} />)}
      {/* khe sáng trăng dưới chân cửa */}
      <rect x={140} y={1760} width={800} height={10} fill="#9AB0E0" opacity={0.5} />
      {/* bát then gỗ + thanh then */}
      {[300, 760].map((x) => <rect key={x} x={x - 30} y={820} width={60} height={110} fill="#4A3420" stroke={LINE} strokeWidth={4} />)}
      <g transform={`translate(${jerk} 0)`}>
        <rect x={180} y={850} width={720} height={50} rx={10} fill="#8A6A3E" stroke={LINE} strokeWidth={5} />
        <rect x={180} y={850} width={720} height={10} fill="#A8885A" />
      </g>
      <rect width={W} height={H} fill="#304070" opacity={0.35} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/* Bàn tay nhăn nheo của bà già đặt trên đầu gối, ngón run; bếp tối, ánh lửa rơm */
const CTayBaThin: React.FC = () => {
  const f = useCurrentFrame();
  const tr = Math.sin(f / 1.6) * 1.5;
  return (
    <g>
      <NenCan c="#2A1C14" />
      <Glow x={180} y={1500} r={700} k={0.8} />
      <path d="M0 1100 Q540 980 1080 1120 L1080 1920 L0 1920Z" fill="#4A3A2E" stroke={LINE} strokeWidth={6} />
      <g transform={`translate(${540 + tr} 1140)`}>
        <path d="M-260 60 Q-200 -40 -60 -50 L140 -60 Q200 -60 190 -20 L80 -10 L200 -6 Q250 0 230 30 L80 30 L210 44 Q250 54 220 80 L80 76 L180 94 Q210 110 180 126 L-60 130 Q-200 140 -260 60Z" fill="#B88A68" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-200 + i * 30} ${20 + (i % 3) * 20} q10 -6 20 0`} stroke="#7A5A44" strokeWidth={3} fill="none" />)}
        {[-120, -40, 40].map((x) => <path key={x} d={`M${x} -40 q12 40 0 160`} stroke="#6A7A8A" strokeWidth={4} fill="none" opacity={0.5} />)}
      </g>
      <rect width={W} height={H} fill="#FF8A30" opacity={0.08} />
    </g>
  );
};

/* Mặt ao đêm trăng sát bậc đá rêu: một mảng tóc đen nổi lên, xòe ra trên mặt nước, rồi chìm */
const CTocNoi: React.FC = () => {
  const f = useCurrentFrame();
  const up = f < 150 ? Math.min(1, 0.45 + f / 50) : Math.max(0.15, 1 - (f - 150) / 80);
  return (
    <g>
      <NenCan c="#14202A" />
      <rect x={0} y={0} width={W} height={1920} fill="#1E3036" />
      {Array.from({ length: 18 }).map((_, i) => <line key={i} x1={40 + ((i * 131) % 1000) + Math.sin(f / 20 + i) * 10} y1={200 + i * 90} x2={140 + ((i * 131) % 1000)} y2={200 + i * 90} stroke="#6A8A9A" strokeWidth={3} opacity={0.3} />)}
      <ellipse cx={720} cy={520} rx={90} ry={26} fill="#D8E4E8" opacity={0.5} />
      {/* bậc đá rêu dưới cùng */}
      <path d="M0 1500 L1080 1440 L1080 1920 L0 1920Z" fill="#5A6458" stroke={LINE} strokeWidth={6} />
      <path d="M0 1510 Q540 1460 1080 1450" stroke="#3E6A3A" strokeWidth={16} fill="none" />
      {/* vòng gợn */}
      {[0, 1, 2].map((k) => {
        const r = (f * 3 + k * 120) % 360;
        return <ellipse key={k} cx={540} cy={1180} rx={r} ry={r * 0.3} fill="none" stroke="#9AB4C0" strokeWidth={4} opacity={0.5 * (1 - r / 360)} />;
      })}
      {/* mảng tóc xòe */}
      <g opacity={up} transform={`translate(540 1180) scale(${0.6 + up * 0.5})`}>
        {Array.from({ length: 26 }).map((_, i) => {
          const a = (i / 26) * Math.PI * 2;
          const l = 140 + (i % 4) * 50;
          return <path key={i} d={`M0 0 Q${Math.cos(a) * l * 0.5 + Math.sin(f / 10 + i) * 14} ${Math.sin(a) * l * 0.18} ${Math.cos(a) * l} ${Math.sin(a) * l * 0.32}`} stroke="#0A0A0C" strokeWidth={10 - (i % 3) * 2} fill="none" strokeLinecap="round" />;
        })}
        <ellipse cx={0} cy={0} rx={70} ry={24} fill="#0A0A0C" />
      </g>
      <rect width={W} height={H} fill="#304868" opacity={0.25} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/* Lá thư tay giấy học trò gấp tư, nét chữ con gái nghiêng (chữ không đọc được rõ), trong bàn tay đen sạm */
const CLaThu: React.FC = () => (
  <g>
    <NenCan c="#A8805A" />
    {Array.from({ length: 20 }).map((_, i) => <rect key={i} x={(i * 97) % 1080} y={(i * 211) % 1920} width={60} height={40} fill="#B88A60" opacity={0.4} />)}
    <g transform="translate(540 940) rotate(-5)">
      <rect x={-330} y={-440} width={660} height={880} fill="#F0ECDC" stroke={LINE} strokeWidth={5} />
      <line x1={0} y1={-440} x2={0} y2={440} stroke="#D8D0B8" strokeWidth={4} />
      <line x1={-330} y1={0} x2={330} y2={0} stroke="#D8D0B8" strokeWidth={4} />
      <line x1={-250} y1={-440} x2={-250} y2={440} stroke="#E0A0A0" strokeWidth={3} />
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i}>
          <line x1={-330} y1={-380 + i * 50} x2={330} y2={-380 + i * 50} stroke="#A8C0E0" strokeWidth={2} />
          {i < 13 && <path d={`M-230 ${-392 + i * 50} ${Array.from({ length: 14 }).map((_, k) => `q12 -${10 + (k * i) % 8} 22 0 t${14 + ((k + i) % 4) * 4} 0`).join(" ")}`} stroke="#2A3A8A" strokeWidth={3} fill="none" opacity={0.75} />}
        </g>
      ))}
    </g>
    <path d="M760 1500 Q860 1380 1080 1400 L1080 1920 L700 1920Z" fill="#7A5438" stroke={LINE} strokeWidth={5} />
    <path d="M700 1480 Q740 1430 800 1440 L790 1520Z" fill="#7A5438" stroke={LINE} strokeWidth={4} />
  </g>
);

/* Hồi ức mờ, đêm trăng: ở bậc ao có hai cái bóng đen, một lớn, một nhỏ (ngược sáng) */
const CHaiBong: React.FC = () => {
  const f = useCurrentFrame();
  const gone = f > 110;
  return (
    <g>
      <NenCan c="#1A2230" />
      <circle cx={760} cy={380} r={90} fill="#E8E8D0" opacity={0.85} />
      <path d="M0 980 Q200 880 400 960 Q620 860 820 950 Q960 880 1080 940 L1080 1100 L0 1100Z" fill="#141C24" />
      <rect x={0} y={1100} width={W} height={820} fill="#24343C" />
      <path d="M300 1100 L760 1100 L700 1240 L260 1240Z" fill="#3A3E3A" stroke="#0E1014" strokeWidth={4} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={100 + i * 120} y1={1300 + i * 60} x2={180 + i * 120} y2={1300 + i * 60} stroke="#8AA0A8" strokeWidth={3} opacity={0.3} />)}
      <g transform="translate(515 1100) scale(2.6) translate(-515 -1100)">
      {!gone && (
        <g fill="#06080C">
          <ellipse cx={470} cy={930} rx={36} ry={42} />
          <path d="M430 960 L510 960 L530 1100 L410 1100Z" />
          <path d="M470 900 Q520 980 500 1080" stroke="#06080C" strokeWidth={22} fill="none" />
        </g>
      )}
      <g fill="#06080C" transform={gone ? `translate(${Math.min(160, (f - 110) * 3)} 0)` : undefined}>
        <ellipse cx={560} cy={1010} rx={26} ry={30} />
        <path d="M534 1030 L586 1030 L596 1100 L524 1100Z" />
      </g>
      {f > 100 && f < 120 && <ellipse cx={470} cy={1150} rx={(f - 100) * 10} ry={(f - 100) * 3} fill="none" stroke="#C8DCE0" strokeWidth={5} opacity={0.6} />}
      </g>
      <rect width={W} height={H} fill="#808898" opacity={0.25} style={{ mixBlendMode: "screen" }} />
    </g>
  );
};

/* Đáy hòm gỗ: dưới mấy lớp quần áo là một bọc giấy báo cũ buộc dây chuối */
const CDayHom: React.FC = () => (
  <g>
    <NenCan c="#3A2414" />
    <rect x={80} y={300} width={920} height={1320} fill="#4A2E18" stroke={LINE} strokeWidth={8} />
    <rect x={110} y={330} width={860} height={1260} fill="#2A1A0E" />
    <path d="M110 330 Q300 500 200 760 L110 760Z" fill="#6A4C38" stroke={LINE} strokeWidth={4} />
    <path d="M970 330 Q760 460 880 700 L970 720Z" fill="#7A5A6A" stroke={LINE} strokeWidth={4} />
    <path d="M140 1500 Q300 1380 520 1480 L500 1590 L140 1590Z" fill="#4E6A8A" stroke={LINE} strokeWidth={4} />
    {/* bọc giấy báo */}
    <g transform="translate(560 1100) rotate(-6)">
      <path d="M-280 -170 Q-300 0 -260 170 L270 180 Q300 0 270 -180Z" fill="#D8CCAA" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={-240} y1={-140 + i * 28} x2={i % 3 === 0 ? 0 : 230} y2={-140 + i * 28} stroke="#7A7060" strokeWidth={5} opacity={0.6} />)}
      <rect x={-240} y={-160} width={210} height={36} fill="#5A5248" opacity={0.7} />
      <path d="M-290 0 Q0 30 290 -10" stroke="#8A9A5A" strokeWidth={14} fill="none" />
      <path d="M-20 -190 Q10 0 -10 190" stroke="#8A9A5A" strokeWidth={14} fill="none" />
    </g>
    <rect width={W} height={H} fill="#FFE0A0" opacity={0.06} />
  </g>
);

/* Bộ áo hoa trẻ con cháy sém một bên, bùn ao khô cứng, một sợi rong mắc ở cổ áo, trên giấy báo mở */
const CAoChay: React.FC = () => (
  <g>
    <NenCan c="#2E2018" />
    <path d="M60 300 L1020 260 L1040 1640 L40 1680Z" fill="#D0C4A4" stroke={LINE} strokeWidth={5} />
    {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={100} y1={340 + i * 44} x2={i % 4 === 0 ? 500 : 980} y2={330 + i * 44} stroke="#8A8070" strokeWidth={4} opacity={0.45} />)}
    {/* áo cộc tay */}
    <g transform="translate(540 900)">
      <path d="M-300 -260 L-120 -320 Q0 -270 120 -320 L300 -260 L380 -80 L250 -20 L230 360 L-230 360 L-250 -20 L-380 -80Z" fill="#E4D6C8" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 26 }).map((_, i) => {
        const x = -200 + ((i * 73) % 400);
        const y = -220 + ((i * 97) % 560);
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 9} cy={Math.sin((a * Math.PI) / 180) * 9} r={7} fill="#C87A86" />)}
            <circle r={5} fill="#F2D060" />
          </g>
        );
      })}
      {/* cháy sém bên phải: mép rách đen, loang nâu */}
      <path d="M120 -320 L300 -260 L380 -80 L250 -20 L230 360 L60 360 Q140 200 60 60 Q160 -40 80 -200Z" fill="#3A2416" opacity={0.85} />
      <path d="M60 360 Q140 200 60 60 Q160 -40 80 -200 L120 -320" stroke="#140A06" strokeWidth={14} fill="none" />
      <path d="M40 -260 Q120 -120 20 0 Q100 140 0 360" stroke="#7A4A26" strokeWidth={40} fill="none" opacity={0.35} />
      {/* bùn khô */}
      {[[-150, 250, 90], [-60, 300, 70], [-200, 120, 50], [20, 220, 60]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#3A3424" opacity={0.75} />)}
      {/* sợi rong ở cổ áo */}
      <path d="M-60 -290 q30 40 0 80 q-30 40 10 90 q30 30 -10 70" stroke="#3E6A3A" strokeWidth={10} fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((k) => <ellipse key={k} cx={-50 + (k % 2) * 20} cy={-240 + k * 60} rx={14} ry={6} fill="#4E7A3A" transform={`rotate(${30 * k} ${-50 + (k % 2) * 20} ${-240 + k * 60})`} />)}
    </g>
    <rect width={W} height={H} fill="#FFD8A0" opacity={0.06} />
  </g>
);

/* Bàn tay đàn ông to, thô, đốt ngón sần, quấn mảnh giẻ bẩn; cầm chén rượu trên mặt chõng tre */
const CTayBoGie: React.FC = () => (
  <g>
    <NenCan c="#6A5440" />
    <rect x={0} y={1200} width={W} height={720} fill="#B89A5A" />
    {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={i * 70} y1={1200} x2={i * 70} y2={1920} stroke="#8A7040" strokeWidth={4} />)}
    <g transform="translate(560 1040)">
      <path d="M-420 160 Q-300 40 -120 20 L120 -10 Q220 -20 230 60 L240 200 Q200 260 100 250 L-120 240 Q-300 260 -420 240Z" fill="#B08260" stroke={LINE} strokeWidth={6} />
      {[-40, 40, 120].map((x) => <path key={x} d={`M${x} 0 q20 60 0 110`} stroke="#7A5A40" strokeWidth={6} fill="none" />)}
      {/* giẻ quấn quanh lòng bàn tay */}
      <path d="M-160 20 L60 0 L80 240 L-150 250Z" fill="#C8BCA4" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2].map((k) => <path key={k} d={`M-160 ${70 + k * 60} Q-40 ${54 + k * 60} 70 ${60 + k * 60}`} stroke="#9A8A70" strokeWidth={5} fill="none" />)}
      <ellipse cx={-40} cy={150} rx={40} ry={24} fill="#7A3A2A" opacity={0.6} />
    </g>
    {/* chén hạt mít */}
    <g transform="translate(860 1240)">
      <path d="M-50 -40 L50 -40 L36 20 L-36 20Z" fill="#E8E0CC" stroke={LINE} strokeWidth={4} />
      <ellipse cx={0} cy={-40} rx={50} ry={10} fill="#C8B070" stroke={LINE} strokeWidth={3} />
    </g>
    <rect width={W} height={H} fill="#FFE8C0" opacity={0.06} />
  </g>
);

const CLOSEUP_CV2_LIST: Record<string, [string, React.FC]> = {
  thenCua: ["cửa liếp tre khép, thanh then gỗ cài ngang khẽ giật như bị kéo từ ngoài, đêm", CThenCua],
  tayBaThin: ["bàn tay nhăn nheo của bà già đặt trên đầu gối, run, ánh lửa bếp rơm", CTayBaThin],
  tocNoi: ["mặt ao đêm trăng sát bậc đá rêu, mảng tóc đen nổi lên xòe ra rồi chìm", CTocNoi],
  laThu: ["lá thư tay giấy học trò gấp tư, nét chữ con gái nghiêng, bàn tay đàn ông đen sạm", CLaThu],
  haiBong: ["hồi ức đêm trăng: hai cái bóng ở bậc ao, một lớn một nhỏ; tiếng tùm, còn bóng nhỏ chạy đi", CHaiBong],
  dayHom: ["đáy hòm gỗ: bọc giấy báo cũ buộc dây chuối dưới mấy lớp quần áo", CDayHom],
  aoChay: ["bộ áo hoa trẻ con cháy sém một bên, bùn ao khô, sợi rong ở cổ áo", CAoChay],
  tayBoGie: ["bàn tay đàn ông to thô quấn mảnh giẻ, chén rượu trên chõng tre", CTayBoGie],
};
export const CLOSEUP_CV2 = Object.keys(CLOSEUP_CV2_LIST);
export const CLOSEUP_CV2_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_CV2_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCV2: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_CV2_LIST[item]?.[1];
  return C ? <C /> : null;
};
