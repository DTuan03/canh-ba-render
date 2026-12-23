import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Bố tôi nợ người chết" (nhân quả báo ứng · đề A): làng ven đê Lý Nhân, Hà Nam, 1989–1995.
 * Nhà đang xây / nhà ba gian ngói mới, buồng có HÒM GỖ góc tường và VẾT NỨT, hiên nhà tạm có chõng tre và điếu cày,
 * chuồng lợn, ruộng lúa chiêm đổ rạp, và các cận cảnh. Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/* Khói thuốc lào lẩn trong bóng tối */
const KhoiThuoc: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.35 * k}>
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${x + i * 20} ${y} q${20 + Math.sin(f / 20 + i) * 30} -80 ${-10 + Math.sin(f / 26 + i) * 20} -170 q${-30 + Math.cos(f / 30 + i) * 20} -90 ${20} -190`}
          stroke="#D8D4CC"
          strokeWidth={10 - i * 2}
          fill="none"
          strokeLinecap="round"
          style={{ filter: "blur(6px)" }}
        />
      ))}
    </g>
  );
};

/* Điếu cày tre dựng nghiêng */
const DieuCay: React.FC<{ x: number; y: number; s?: number; r?: number; smoke?: boolean }> = ({ x, y, s = 1, r = -8, smoke }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-16} y={-300} width={32} height={300} rx={10} fill="#C8A060" stroke={LINE} strokeWidth={4} />
    {[-240, -160, -80].map((yy) => <line key={yy} x1={-16} y1={yy} x2={16} y2={yy} stroke="#8A6A38" strokeWidth={4} />)}
    <path d="M16 -120 L46 -150 L56 -140 L26 -110Z" fill="#8A6A38" stroke={LINE} strokeWidth={3} />
    <ellipse cx={51} cy={-150} rx={10} ry={6} fill="#3A2A20" />
    {smoke && <KhoiThuoc x={50} y={-160} k={0.8} />}
  </g>
);

/* Hòm gỗ to (đựng thóc, giấy tờ) */
const Hom: React.FC<{ x: number; y: number; s?: number; old?: boolean }> = ({ x, y, s = 1, old }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={230} ry={22} fill="#000" opacity={0.3} />
    <rect x={-210} y={-200} width={420} height={200} fill={old ? "#5E4430" : "#7A5234"} stroke={LINE} strokeWidth={6} />
    <rect x={-220} y={-250} width={440} height={56} rx={6} fill={old ? "#6A4C36" : "#8A6040"} stroke={LINE} strokeWidth={6} />
    {[-140, 0, 140].map((xx) => <line key={xx} x1={xx} y1={-196} x2={xx} y2={-4} stroke="#5A3A24" strokeWidth={4} />)}
    <rect x={-22} y={-206} width={44} height={40} fill="#C8A040" stroke={LINE} strokeWidth={3} />
    <circle cx={0} cy={-184} r={6} fill="#3A2A18" />
    {[-180, 180].map((xx) => <rect key={xx} x={xx - 20} y={-120} width={40} height={14} rx={6} fill="#5A3A24" stroke={LINE} strokeWidth={3} />)}
  </g>
);

/* Đèn dầu hoa kỳ */
const DenDau: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-10} rx={40} ry={12} fill="#8A7A58" stroke={LINE} strokeWidth={3} />
      <path d="M-34 -10 Q-40 -60 0 -70 Q40 -60 34 -10Z" fill="#B8C8C0" opacity={0.85} stroke={LINE} strokeWidth={3} />
      <path d="M-14 -70 L-18 -140 Q0 -156 18 -140 L14 -70Z" fill="#E8F0EC" opacity={0.5} stroke={LINE} strokeWidth={3} />
      {on && <path d={`M0 -84 q${-8 + Math.sin(f / 4) * 3} -20 0 -${36 + Math.sin(f / 3) * 4} q${8 + Math.cos(f / 5) * 3} 16 0 ${36}`} fill="#FFB040" />}
      {on && <Glow x={0} y={-100} r={360} k={0.9} />}
    </g>
  );
};

/* ---------- Buồng nhà ngói mới (1989): tường vôi vàng, xà gỗ, giường tre mắc màn trái, HÒM GỖ góc phải, song cửa sổ,
 * bàn con có đèn dầu, nón và áo treo, chiếu cuộn.  (nằm giường: lie x≈0.26 y≈1340 size 480 · đứng soi đèn: x≈0.56 y≈1680)
 * variants: night (trăng qua song) · lamp (đèn dầu thắp) · crack (vết nứt sau hòm) · crack2 (nứt dài, đường cũ) · smoke (khói thuốc lào góc buồng)
 *           empty (hòm đã bê đi, còn vết kê) · day (nắng) · old (năm 2026: hòm sờn, vôi bong, vết nứt vẫn còn) ---------- */
export const BuongHom: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night") || has("lamp");
  const old = has("old");
  const crack = has("crack") || has("crack2") || old;
  const grow = has("crack2") || old ? 1 : interpolate(f, [10, 90], [0.35, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const wall = old ? "#C8B890" : night ? "#6A6050" : "#E4D29A";
  return (
    <g>
      <rect width={W} height={H} fill={wall} />
      {/* mảng vôi loang, chân tường ẩm */}
      <rect x={0} y={1180} width={W} height={120} fill={night ? "#4E4638" : "#C8B47A"} opacity={0.6} />
      {old && [[160, 420], [820, 300], [600, 900]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={70} ry={40} fill="#A89870" opacity={0.6} />)}
      {/* trần: xà gỗ, rui mè, ngói */}
      <rect x={0} y={0} width={W} height={180} fill={night ? "#2A2018" : "#7A5A3A"} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 96} y1={0} x2={i * 96 + 40} y2={180} stroke="#4A3424" strokeWidth={8} />)}
      <rect x={0} y={170} width={W} height={36} fill="#5A3E28" stroke={LINE} strokeWidth={4} />
      {/* song cửa sổ (trái giữa) */}
      <g transform="translate(330 360)">
        <rect x={0} y={0} width={300} height={300} fill={night ? "#1A2440" : "#BCD8E8"} stroke={LINE} strokeWidth={6} />
        {night && <circle cx={220} cy={80} r={36} fill="#F4ECC8" />}
        {!night && <path d="M0 210 Q80 180 150 200 Q220 175 300 200 L300 300 L0 300Z" fill="#6E9A5A" />}
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={30 + i * 44} y={0} width={14} height={300} fill="#5A3E28" stroke={LINE} strokeWidth={3} />)}
        <rect x={-14} y={-14} width={328} height={22} fill="#6A4A30" stroke={LINE} strokeWidth={4} />
      </g>
      {/* vệt trăng / nắng từ song xuống nền */}
      <path d="M330 660 L630 660 L760 1500 L330 1500Z" fill={night ? "#B4C8FF" : "#FFF0C0"} opacity={night ? 0.1 : 0.22} />
      {/* lịch tờ, nón treo, dây phơi áo */}
      <g transform="translate(720 360)">
        <rect x={0} y={0} width={120} height={160} fill="#F4EEE0" stroke={LINE} strokeWidth={4} />
        <rect x={0} y={0} width={120} height={40} fill="#B83A2A" />
        <text x={60} y={120} fontSize={64} textAnchor="middle" fill="#2A2420" fontFamily="serif">{old ? "8" : "15"}</text>
      </g>
      <g transform="translate(150 320)">
        <path d="M-80 60 L0 -10 L80 60Z" fill="#D8C080" stroke={LINE} strokeWidth={4} />
        <line x1={0} y1={-10} x2={0} y2={-40} stroke={LINE} strokeWidth={3} />
      </g>
      <line x1={0} y1={250} x2={300} y2={270} stroke="#4A3A2A" strokeWidth={4} />
      <path d={`M60 254 l60 0 l${10 + Math.sin(f / 40) * 4} 140 l-80 0Z`} fill="#4A5A6A" stroke={LINE} strokeWidth={3} />
      <path d={`M180 262 l70 2 l${-6 + Math.sin(f / 36) * 4} 160 l-70 0Z`} fill="#7A5A44" stroke={LINE} strokeWidth={3} />
      {/* vết nứt chân chim sau hòm */}
      {crack && (
        <g transform="translate(830 1170) scale(1.5)" stroke="#2A2018" strokeWidth={6} fill="none" strokeLinecap="round">
          <path d={`M0 0 L-20 -60 L10 -120 L-14 -190 L20 -260 L0 -330`} strokeDasharray={420} strokeDashoffset={420 * (1 - grow)} />
          <path d={`M10 -120 L60 -150 L80 -200`} strokeDasharray={140} strokeDashoffset={140 * (1 - grow)} strokeWidth={4} />
          <path d={`M-14 -190 L-70 -220`} strokeDasharray={80} strokeDashoffset={80 * (1 - grow)} strokeWidth={4} />
          {has("crack2") && <path d="M-30 -10 L-60 -40" stroke="#B8A880" strokeWidth={14} opacity={0.6} />}
        </g>
      )}
      {/* giường tre mắc màn (trái) */}
      <g>
        <rect x={0} y={1180} width={470} height={40} fill="#B89050" stroke={LINE} strokeWidth={5} />
        {[20, 440].map((x) => <rect key={x} x={x} y={1210} width={24} height={200} fill="#9A7440" stroke={LINE} strokeWidth={4} />)}
        <rect x={0} y={1150} width={460} height={36} fill="#C8B488" stroke={LINE} strokeWidth={3} />
        <path d={`M0 560 L460 560 L${460 + Math.sin(f / 50) * 6} 1160 L0 1160Z`} fill="#E8E8E0" opacity={night ? 0.18 : 0.3} stroke="#B8B8B0" strokeWidth={3} />
        <rect x={20} y={1110} width={160} height={50} rx={20} fill="#C83A3A" stroke={LINE} strokeWidth={3} />
      </g>
      {/* bàn con có đèn dầu, phích, ấm */}
      <g transform="translate(560 1260)">
        <rect x={-90} y={-20} width={180} height={20} fill="#8A6040" stroke={LINE} strokeWidth={4} />
        {[-80, 70].map((x) => <rect key={x} x={x} y={0} width={14} height={140} fill="#6A4A30" stroke={LINE} strokeWidth={3} />)}
        <rect x={40} y={-110} width={36} height={90} rx={12} fill="#C83A3A" stroke={LINE} strokeWidth={3} />
        <DenDau x={-30} y={-20} s={0.9} on={has("lamp")} />
      </g>
      {/* hòm gỗ góc phải */}
      {!has("empty") ? (
        <Hom x={820} y={1440} s={1.05} old={old} />
      ) : (
        <g transform="translate(830 1420)">
          {[-180, 180].map((x) => <rect key={x} x={x - 30} y={-10} width={60} height={16} fill="#5A4A38" opacity={0.6} />)}
        </g>
      )}
      {/* khói thuốc lào */}
      {has("smoke") && <KhoiThuoc x={820} y={1150} k={1.4} />}
      {/* nền đất nện, chiếu cuộn, dép */}
      <rect x={0} y={1440} width={W} height={H - 1440} fill={night ? "#3A3026" : "#9A8060"} />
      <rect x={60} y={1500} width={260} height={60} rx={30} fill="#C8A868" stroke={LINE} strokeWidth={4} />
      <path d="M700 1560 l60 0 l0 20 l-60 0Z M780 1570 l60 0 l0 20 l-60 0Z" fill="#3A3A3A" />
      {/* tiền cảnh: mép khung cửa buồng gỗ (trái) */}
      <rect x={0} y={0} width={56} height={H} fill="#4A3020" stroke={LINE} strokeWidth={6} />
      {night && <rect width={W} height={H} fill="#0A1028" opacity={has("lamp") ? 0.35 : 0.5} />}
      {has("lamp") && <Glow x={530} y={1140} r={560} k={1} />}
      {night && !has("lamp") && <path d="M330 660 L630 660 L760 1500 L330 1500Z" fill="#B4C8FF" opacity={0.12} />}
    </g>
  );
};

/* ---------- Nhà đang xây (đầu năm 1989): tường gạch mộc ba gian chưa mái, giàn tre, đống cát, xô vữa, rặng tre, ao bèo
 * (đứng sân: y≈1700 size 560; đứng trên giàn: x≈0.5 y≈1060 size 420)
 * variants: roof (nhà đã lợp ngói đỏ, xong) · dusk (chiều) ---------- */
export const NhaXay: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const roof = has("roof");
  const dusk = has("dusk");
  return (
    <g>
      <defs>
        <linearGradient id="nxSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dusk ? "#6A5A7A" : "#A8CCE4"} />
          <stop offset="100%" stopColor={dusk ? "#F0B078" : "#EEF2E4"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#nxSky)" />
      {/* rặng tre sau nhà */}
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${i * 130 - 20} 900 Q${i * 130 + 10 + Math.sin(f / 40 + i) * 10} 560 ${i * 130 + 60 + Math.sin(f / 30 + i) * 14} 420`} stroke="#4E7A44" strokeWidth={26} fill="none" />
      ))}
      <path d="M0 640 Q200 500 400 600 Q600 480 800 590 Q960 520 1080 600 L1080 920 L0 920Z" fill="#5E8A4E" />
      {/* nhà */}
      <g transform="translate(540 1300)">
        {roof ? (
          <g>
            <path d="M-470 -560 L470 -560 L520 -420 L-520 -420Z" fill="#B8442E" stroke={LINE} strokeWidth={6} />
            {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={-470 + i * 44} y1={-560} x2={-520 + i * 47.6} y2={-420} stroke="#8A2E1E" strokeWidth={4} />)}
            <rect x={-480} y={-580} width={960} height={26} fill="#9A3A26" stroke={LINE} strokeWidth={4} />
          </g>
        ) : (
          <g>
            {[-440, -150, 150, 440].map((x) => <rect key={x} x={x - 12} y={-560} width={24} height={600} fill="#B8A070" stroke={LINE} strokeWidth={4} />)}
            {[-500, -260, 0, 260, 500].map((x) => <line key={x} x1={x} y1={-520} x2={x} y2={40} stroke="#B8A070" strokeWidth={10} />)}
            {[-460, -260, -60].map((y) => <line key={y} x1={-520} y1={y} x2={520} y2={y} stroke="#B8A070" strokeWidth={10} />)}
          </g>
        )}
        <rect x={-460} y={-420} width={920} height={420} fill={roof ? "#E4D29A" : "#B86A48"} stroke={LINE} strokeWidth={6} />
        {!roof && Array.from({ length: 14 }).map((_, r) => <line key={r} x1={-460} y1={-420 + r * 30} x2={460} y2={-420 + r * 30} stroke="#8A4A30" strokeWidth={3} />)}
        {[-300, 0, 300].map((x) => <rect key={x} x={x - 80} y={-300} width={160} height={300} fill={roof ? "#6A4A30" : "#3A2A20"} stroke={LINE} strokeWidth={5} />)}
        {roof && [-300, 0, 300].map((x) => <line key={x} x1={x} y1={-300} x2={x} y2={0} stroke="#3A2A18" strokeWidth={4} />)}
        <rect x={-500} y={0} width={1000} height={40} fill="#8A7A68" stroke={LINE} strokeWidth={5} />
      </g>
      {/* sân đất, đống cát, gạch xếp, xô vữa, cuốc */}
      <rect x={0} y={1340} width={W} height={H - 1340} fill={dusk ? "#8A7058" : "#B89A70"} />
      {!roof && (
        <g>
          <path d="M60 1560 Q160 1440 280 1560Z" fill="#D8C08A" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 5 - r }).map((__, c) => <rect key={`${r}${c}`} x={760 + c * 52 + r * 26} y={1600 - r * 26} width={50} height={24} fill="#B8603E" stroke={LINE} strokeWidth={2} />))}
          <path d="M380 1640 L450 1640 L440 1700 L390 1700Z" fill="#6A6A6A" stroke={LINE} strokeWidth={3} />
          <line x1={300} y1={1720} x2={420} y2={1580} stroke="#8A6A40" strokeWidth={8} />
        </g>
      )}
      {roof && (
        <g>
          <rect x={80} y={1500} width={90} height={110} rx={30} fill="#8A5A3A" stroke={LINE} strokeWidth={4} />
          <path d="M880 1440 L1000 1440 L1000 1560Z" fill="#E8C880" opacity={0.0} />
          {[0, 1, 2].map((i) => <ellipse key={i} cx={880 + i * 50} cy={1600 + Math.sin(f / 10 + i) * 3} rx={22} ry={14} fill="#E8E0D0" stroke={LINE} strokeWidth={2} />)}
        </g>
      )}
      {/* tiền cảnh: bụi chuối trái */}
      {[0, 1].map((i) => <path key={i} d={`M${-40 + i * 60} ${H} Q${40 + i * 30} 1600 ${120 + i * 40 + Math.sin(f / 30 + i) * 10} 1460`} stroke="#3E6A38" strokeWidth={60} fill="none" />)}
    </g>
  );
};

/* ---------- Hiên nhà tạm, chiều: cột tre, chõng tre, rổ lạc, điếu cày, ấm tích, sân đất có gà, đống rơm
 * (ngồi chõng: sit x≈0.3 y≈1600 size 520 · ngồi bậc: sit x≈0.68 y≈1700)
 * variants: dusk (chiều muộn) · night (đêm, cửa hắt sáng) · smoke (điếu có khói) · spill (điếu đổ, nước tràn) ---------- */
export const HienTam: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const dusk = has("dusk");
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#141A28" : dusk ? "#E0A878" : "#F0DCB0"} />
      {/* tường vách, cửa */}
      <rect x={0} y={260} width={W} height={1100} fill={night ? "#3A342C" : "#C8A878"} />
      <rect x={640} y={520} width={300} height={840} fill={night ? "#E8B868" : "#4A3424"} stroke={LINE} strokeWidth={6} />
      {night && <Glow x={790} y={900} r={460} k={0.9} />}
      {night && <path d="M640 1360 L940 1360 L1080 1920 L480 1920Z" fill="#FFD890" opacity={0.16} />}
      {/* lịch, cái nón, bồ cào treo vách */}
      <g transform="translate(200 520)">
        <path d="M-80 60 L0 -10 L80 60Z" fill="#D8C080" stroke={LINE} strokeWidth={4} />
      </g>
      <rect x={340} y={480} width={110} height={150} fill="#F4EEE0" stroke={LINE} strokeWidth={4} />
      <rect x={340} y={480} width={110} height={36} fill="#B83A2A" />
      {/* mái hiên rạ, cột tre */}
      <path d="M-40 300 L1120 300 L1120 180 L-40 180Z" fill={night ? "#3A3020" : "#A88A50"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 26 }).map((_, i) => <line key={i} x1={i * 44} y1={300} x2={i * 44 - 10} y2={318} stroke="#7A6030" strokeWidth={4} />)}
      {[40, 560].map((x) => <rect key={x} x={x} y={300} width={38} height={1100} fill="#B89A58" stroke={LINE} strokeWidth={4} />)}
      {/* chõng tre */}
      <g transform="translate(320 1500)">
        <rect x={-260} y={-30} width={520} height={30} fill="#C8A860" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-250 + i * 44} y1={-28} x2={-250 + i * 44} y2={-2} stroke="#9A7A40" strokeWidth={3} />)}
        {[-240, 220].map((x) => <rect key={x} x={x} y={0} width={20} height={130} fill="#9A7A40" stroke={LINE} strokeWidth={3} />)}
        {/* ấm tích, chén */}
        <ellipse cx={140} cy={-60} rx={46} ry={34} fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
        <path d="M184 -70 q30 -10 34 -30" stroke={LINE} strokeWidth={6} fill="none" />
        {[60, 210].map((x) => <rect key={x} x={x} y={-52} width={26} height={22} fill="#F4F0E8" stroke={LINE} strokeWidth={2} />)}
      </g>
      {/* rổ lạc + vỏ lạc */}
      <g transform="translate(720 1720)">
        <ellipse cx={0} cy={0} rx={110} ry={40} fill="#B88A50" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={-70 + (i % 6) * 28} cy={-14 + Math.floor(i / 6) * 14} rx={14} ry={8} fill="#D8B888" stroke={LINE} strokeWidth={2} />)}
      </g>
      {/* điếu cày */}
      {has("spill") ? (
        <g>
          <g transform="translate(520 1640) rotate(-80)">
            <rect x={-16} y={-300} width={32} height={300} rx={10} fill="#C8A060" stroke={LINE} strokeWidth={4} />
          </g>
          <ellipse cx={600} cy={1680} rx={140} ry={24} fill="#6A5A48" opacity={0.7} />
        </g>
      ) : (
        <DieuCay x={520} y={1640} smoke={has("smoke")} />
      )}
      {/* sân đất, gà */}
      <rect x={0} y={1830} width={W} height={90} fill={night ? "#1E1E26" : "#B89A70"} />
      {!night && [0, 1].map((i) => (
        <g key={i} transform={`translate(${880 + i * 90 + Math.sin(f / 20 + i) * 12} 1870)`}>
          <ellipse cx={0} cy={0} rx={30} ry={20} fill={i ? "#C8642E" : "#E8DCC8"} stroke={LINE} strokeWidth={3} />
          <circle cx={26} cy={-18} r={10} fill={i ? "#C8642E" : "#E8DCC8"} stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      {dusk && <rect width={W} height={H} fill="#F08040" opacity={0.08} />}
      {night && <rect width={W} height={H} fill="#0A1028" opacity={0.25} />}
    </g>
  );
};

/* ---------- Chuồng lợn gạch sau nhà: máng đá, rơm, lợn nái nằm ---------- variants: dead (lợn nằm cứng, ruồi, mẹ ngồi thụp) */
export const ChuongLon: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#D8C8A0" />
      <path d="M0 300 L1080 300 L1080 180 L0 180Z" fill="#A88A50" stroke={LINE} strokeWidth={5} />
      <rect x={0} y={300} width={W} height={900} fill="#B07050" />
      {Array.from({ length: 30 }).map((_, r) => <line key={r} x1={0} y1={300 + r * 30} x2={W} y2={300 + r * 30} stroke="#8A5034" strokeWidth={2} />)}
      <rect x={0} y={1200} width={W} height={H - 1200} fill="#8A7A5A" />
      {/* rơm */}
      {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={(i * 37) % 1080} y1={1260 + (i % 7) * 40} x2={(i * 37) % 1080 + 60} y2={1250 + (i % 5) * 44} stroke="#D8B868" strokeWidth={4} />)}
      {/* máng đá */}
      <rect x={640} y={1180} width={360} height={90} fill="#8A8A82" stroke={LINE} strokeWidth={5} />
      {/* lợn nái */}
      <g transform="translate(400 1420)">
        <ellipse cx={0} cy={0} rx={260} ry={110} fill="#E8B8A8" stroke={LINE} strokeWidth={6} />
        <ellipse cx={-240} cy={-20} rx={80} ry={66} fill="#E8B8A8" stroke={LINE} strokeWidth={6} />
        <ellipse cx={-300} cy={-10} rx={26} ry={20} fill="#D89888" stroke={LINE} strokeWidth={4} />
        <path d="M-230 -80 l30 -40 l20 46Z" fill="#D89888" stroke={LINE} strokeWidth={4} />
        {has("dead") ? <path d="M-250 -40 l20 10 M-230 -40 l-20 10" stroke={LINE} strokeWidth={4} /> : <circle cx={-240} cy={-34} r={6} fill={LINE} />}
        {[-120, -40, 60, 140].map((x, i) => <rect key={x} x={x} y={has("dead") ? 80 : 90} width={30} height={has("dead") ? 80 : 40} fill="#D89888" stroke={LINE} strokeWidth={4} transform={has("dead") ? `rotate(${-20 + i * 4} ${x} 80)` : undefined} />)}
        {!has("dead") && <ellipse cx={0} cy={0} rx={260} ry={110 + Math.sin(f / 12) * 3} fill="none" />}
      </g>
      {has("dead") &&
        Array.from({ length: 5 }).map((_, i) => (
          <circle key={i} cx={420 + Math.sin(f / 5 + i * 2) * 80} cy={1300 + Math.cos(f / 6 + i) * 50} r={5} fill="#1A1A1A" />
        ))}
      {/* tiền cảnh: cột chuồng gỗ */}
      {[0, 980].map((x) => <rect key={x} x={x} y={0} width={100} height={H} fill="#5A4030" stroke={LINE} strokeWidth={6} />)}
      <rect x={0} y={1100} width={W} height={40} fill="#6A4A34" stroke={LINE} strokeWidth={5} />
    </g>
  );
};

/* ---------- Ruộng lúa chiêm chín bị gió quật đổ rạp, trời giông xám (đứng giữa ruộng: y≈1720 size 520)
 * variants: glean (ruộng đã gặt, gốc rạ, người mót lúa) ---------- */
export const RuongDo: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const glean = has("glean");
  return (
    <g>
      <defs>
        <linearGradient id="rdSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={glean ? "#C8DCE8" : "#4A5060"} />
          <stop offset="100%" stopColor={glean ? "#F6EAC8" : "#9A9A8A"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#rdSky)" />
      {!glean && [0, 1, 2].map((i) => <ellipse key={i} cx={200 + i * 340 + ((f * 0.8) % 200)} cy={260 + i * 60} rx={260} ry={70} fill="#3A3E4A" opacity={0.6} />)}
      {/* đê xa, lũy tre */}
      <path d="M0 760 Q300 720 600 750 Q860 730 1080 750 L1080 820 L0 820Z" fill="#5A6E4A" />
      {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={60 + i * 140} cy={740} rx={60} ry={30} fill="#3E5A3A" />)}
      {/* ruộng */}
      <rect x={0} y={800} width={W} height={H - 800} fill={glean ? "#B8A070" : "#C8A848"} />
      {glean
        ? Array.from({ length: 140 }).map((_, i) => <line key={i} x1={(i * 53) % 1080} y1={840 + Math.floor(i / 20) * 150} x2={(i * 53) % 1080 + 4} y2={820 + Math.floor(i / 20) * 150} stroke="#8A7040" strokeWidth={5} />)
        : Array.from({ length: 70 }).map((_, i) => {
            const x = (i * 97) % 1100;
            const y = 860 + Math.floor(i / 10) * 150;
            const w = Math.sin(f / 8 + i) * 6;
            return <path key={i} d={`M${x} ${y} Q${x + 60} ${y - 20 + w} ${x + 140} ${y + 10}`} stroke="#B89030" strokeWidth={10} fill="none" />;
          })}
      {/* nước ruộng lấp loáng */}
      {!glean && Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${(i * 140 + f) % 1100} ${1000 + i * 110} q30 -6 60 0`} stroke="#D8DCD8" strokeWidth={3} fill="none" opacity={0.5} />)}
      {/* mưa xiên */}
      {!glean &&
        Array.from({ length: 50 }).map((_, i) => {
          const x = (i * 71 + f * 14) % 1200 - 60;
          const y = (i * 131 + f * 30) % 1920;
          return <line key={i} x1={x} y1={y} x2={x - 24} y2={y + 70} stroke="#E8ECF0" strokeWidth={2} opacity={0.5} />;
        })}
      {/* tiền cảnh: bờ ruộng cỏ */}
      <path d="M0 1840 Q300 1800 600 1830 Q860 1810 1080 1840 L1080 1920 L0 1920Z" fill="#4E6A3A" />
    </g>
  );
};

/* ===================== CẬN CẢNH ===================== */
const Bg: React.FC<{ c?: string; wood?: boolean }> = ({ c = "#5A4030", wood }) => (
  <g>
    <rect width={W} height={H} fill={c} />
    {wood && Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M0 ${i * 100 + 30} Q540 ${i * 100 + 60} 1080 ${i * 100 + 20}`} stroke="#3A2818" strokeWidth={3} fill="none" opacity={0.5} />)}
  </g>
);

/* gói giấy bản, hai miếng vàng mỏng trong bàn tay già */
const VangGiayBan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#6A5038" wood />
      <Glow x={540} y={960} r={600} k={0.7} />
      <g transform="translate(540 1000)">
        <path d="M-380 160 Q-300 -40 -80 -60 L300 -40 Q420 40 380 200 Q200 260 -200 240Z" fill="#C89A78" stroke={LINE} strokeWidth={6} />
        {[-200, -100, 0, 100].map((x) => <path key={x} d={`M${x} -50 q20 -80 60 -100`} stroke="#A87A58" strokeWidth={6} fill="none" />)}
        <path d="M-200 0 L200 -20 L240 160 L-180 180Z" fill="#EDE4CC" stroke={LINE} strokeWidth={4} />
        {[[-70, 70], [70, 60]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i ? 8 : -6})`}>
            <rect x={-70} y={-40} width={140} height={80} rx={6} fill="#E8B830" stroke="#8A6010" strokeWidth={4} />
            <rect x={-50} y={-24} width={100} height={48} fill="none" stroke="#B88A20" strokeWidth={3} />
            <path d={`M${-60 + ((f * 3) % 160)} -40 l30 0 l-40 80 l-30 0Z`} fill="#FFF4C0" opacity={0.5} />
          </g>
        ))}
      </g>
    </g>
  );
};

/* con mắt trẻ con sau khe cửa buồng tối */
const MatKheCua: React.FC = () => {
  const f = useCurrentFrame();
  const blink = f % 120 > 114 ? 0.15 : 1;
  return (
    <g>
      <rect width={W} height={H} fill="#1A140E" />
      <rect x={0} y={0} width={470} height={H} fill="#5A3E28" stroke={LINE} strokeWidth={8} />
      <rect x={610} y={0} width={470} height={H} fill="#5A3E28" stroke={LINE} strokeWidth={8} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={i * 200} x2={470} y2={i * 200 + 20} stroke="#3A2818" strokeWidth={4} />)}
      <Glow x={900} y={900} r={500} k={0.6} />
      <g transform="translate(540 900)">
        <ellipse cx={0} cy={0} rx={60} ry={34 * blink} fill="#F4ECE0" />
        <circle cx={6} cy={0} r={24 * blink} fill="#4A2E1E" />
        <circle cx={6} cy={0} r={12 * blink} fill="#0E0A08" />
        <circle cx={14} cy={-8} r={5 * blink} fill="#FFF" />
        <path d="M-64 -6 Q0 -50 64 -6" stroke="#1A1210" strokeWidth={5} fill="none" />
      </g>
    </g>
  );
};

/* vết nứt chân chim trên tường vôi, bóng hòm dưới */
const VetNut: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [0, 80], [0.2, 1], { extrapolateRight: "clamp" });
  return (
    <g>
      <rect width={W} height={H} fill="#D8C48A" />
      {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={(i * 211) % 1080} cy={(i * 317) % 1500} rx={120} ry={60} fill="#C8B47A" opacity={0.5} />)}
      <g transform="translate(540 1500)" stroke="#2A2018" strokeLinecap="round" fill="none">
        <path d="M0 0 L-40 -180 L30 -360 L-30 -560 L50 -760 L0 -980 L40 -1200" strokeWidth={12} strokeDasharray={1300} strokeDashoffset={1300 * (1 - g)} />
        <path d="M30 -360 L160 -440 L210 -560" strokeWidth={7} strokeDasharray={330} strokeDashoffset={330 * (1 - g)} />
        <path d="M-30 -560 L-190 -640" strokeWidth={7} strokeDasharray={200} strokeDashoffset={200 * (1 - g)} />
        <path d="M50 -760 L180 -800" strokeWidth={6} strokeDasharray={160} strokeDashoffset={160 * (1 - g)} />
      </g>
      {Array.from({ length: 6 }).map((_, i) => (
        <circle key={i} cx={540 + Math.sin(i * 3) * 40} cy={(f * 3 + i * 260) % 1500} r={4} fill="#B8A880" />
      ))}
      <rect x={0} y={1500} width={W} height={420} fill="#6A4630" stroke={LINE} strokeWidth={8} />
      <rect x={0} y={1500} width={W} height={60} fill="#7A5234" stroke={LINE} strokeWidth={6} />
    </g>
  );
};

/* cuốn sổ chi tiêu bìa xanh mở, bút chì, đèn dầu */
const SoChiTieu: React.FC = () => (
  <g>
    <Bg c="#4A3424" wood />
    <Glow x={820} y={560} r={560} k={0.9} />
    <g transform="translate(540 1040) rotate(-4)">
      <rect x={-400} y={-300} width={800} height={600} fill="#2E5A7A" stroke={LINE} strokeWidth={6} />
      <rect x={-390} y={-290} width={385} height={580} fill="#F2ECDA" stroke={LINE} strokeWidth={3} />
      <rect x={5} y={-290} width={385} height={580} fill="#F2ECDA" stroke={LINE} strokeWidth={3} />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i}>
          <line x1={-370} y1={-240 + i * 44} x2={-30} y2={-240 + i * 44} stroke="#B8C0D0" strokeWidth={2} />
          <line x1={25} y1={-240 + i * 44} x2={370} y2={-240 + i * 44} stroke="#B8C0D0" strokeWidth={2} />
        </g>
      ))}
      {["Lợn nái", "Lúa chiêm", "Xe đạp", "…"].map((t, i) => (
        <text key={i} x={-350} y={-200 + i * 88} fontSize={40} fill="#2A2A4A" fontFamily="'Patrick Hand', cursive">{t}</text>
      ))}
      <text x={60} y={-110} fontSize={44} fill="#2A2A4A" fontFamily="'Patrick Hand', cursive">cộng: ≈ 2 chỉ</text>
      <line x1={50} y1={-90} x2={330} y2={-90} stroke="#B03A2A" strokeWidth={4} />
      <g transform="translate(220 160) rotate(30)">
        <rect x={-10} y={-200} width={20} height={300} fill="#E8B830" stroke={LINE} strokeWidth={3} />
        <path d="M-10 100 L0 140 L10 100Z" fill="#E8C8A0" stroke={LINE} strokeWidth={2} />
      </g>
    </g>
    <DenDau x={860} y={700} s={1.1} />
  </g>
);

/* đồng hồ treo tường quả lắc chỉ 3 giờ */
const DongHo3h: React.FC = () => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 9) * 14;
  return (
    <g>
      <rect width={W} height={H} fill="#D8C48A" />
      <Glow x={300} y={500} r={600} k={0.5} />
      <g transform="translate(540 760)">
        <rect x={-240} y={-320} width={480} height={980} rx={30} fill="#6A3E24" stroke={LINE} strokeWidth={8} />
        <circle cx={0} cy={-60} r={200} fill="#F4ECD8" stroke={LINE} strokeWidth={8} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={Math.sin(a) * 170} y1={-60 - Math.cos(a) * 170} x2={Math.sin(a) * 186} y2={-60 - Math.cos(a) * 186} stroke={LINE} strokeWidth={6} />;
        })}
        <line x1={0} y1={-60} x2={0} y2={-210} stroke={LINE} strokeWidth={10} strokeLinecap="round" />
        <line x1={0} y1={-60} x2={110} y2={-60} stroke={LINE} strokeWidth={14} strokeLinecap="round" />
        <circle cx={0} cy={-60} r={14} fill="#B8862A" />
        <rect x={-160} y={180} width={320} height={420} fill="#2A1A10" stroke={LINE} strokeWidth={5} />
        <g transform={`translate(0 190) rotate(${sw})`}>
          <line x1={0} y1={0} x2={0} y2={300} stroke="#C8A040" strokeWidth={8} />
          <circle cx={0} cy={320} r={50} fill="#D8B040" stroke={LINE} strokeWidth={5} />
        </g>
      </g>
    </g>
  );
};

/* nhúm bã thuốc lào nâu trên bậu cửa gỗ, còn một sợi khói */
const BaThuocLao: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#C8D4DC" />
    <rect x={0} y={0} width={W} height={1000} fill="#D8CCA8" />
    {[[400, 300], [820, 600], [600, 120]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={160} ry={70} fill="#C8B890" opacity={0.6} />)}
    <rect x={180} y={0} width={60} height={1040} fill="#6A4A30" stroke={LINE} strokeWidth={6} />
    <rect x={980} y={0} width={60} height={1040} fill="#6A4A30" stroke={LINE} strokeWidth={6} />
    <path d="M0 1000 L1080 1000 L1080 1920 L0 1920Z" fill="#7A6E62" />
    <Glow x={800} y={400} r={700} k={0.4} />
    {/* bậu cửa gỗ */}
    <rect x={0} y={1040} width={W} height={260} fill="#7A5234" stroke={LINE} strokeWidth={8} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${1070 + i * 38} Q540 ${1090 + i * 38} 1080 ${1066 + i * 38}`} stroke="#5A3A22" strokeWidth={3} fill="none" />)}
    <g transform="translate(560 1100)">
      {Array.from({ length: 26 }).map((_, i) => (
        <ellipse key={i} cx={Math.sin(i * 7) * 70} cy={Math.cos(i * 5) * 16} rx={12 + (i % 3) * 4} ry={6} fill={i % 2 ? "#4A3018" : "#6A4420"} />
      ))}
      <KhoiThuoc x={0} y={-10} k={0.9} />
    </g>
    {/* cánh cửa hé (trái) */}
    <rect x={0} y={0} width={180} height={1040} fill="#5A3E28" stroke={LINE} strokeWidth={6} />
  </g>
);

/* điếu cày đổ, nước điếu loang trên hiên gạch */
const DieuDo: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#8A7A68" />
    {Array.from({ length: 12 }).map((_, r) => Array.from({ length: 6 }).map((__, c) => <rect key={`${r}${c}`} x={c * 180 + (r % 2) * 90 - 90} y={r * 160} width={180} height={160} fill="none" stroke="#6A5A48" strokeWidth={4} />))}
    <ellipse cx={600} cy={1150} rx={360} ry={90} fill="#4A3E30" opacity={0.75} />
    <g transform="translate(420 1100) rotate(-72)">
      <rect x={-30} y={-560} width={60} height={560} rx={18} fill="#C8A060" stroke={LINE} strokeWidth={6} />
      {[-440, -300, -160].map((y) => <line key={y} x1={-30} y1={y} x2={30} y2={y} stroke="#8A6A38" strokeWidth={6} />)}
      <path d="M30 -220 L90 -280 L110 -260 L50 -200Z" fill="#8A6A38" stroke={LINE} strokeWidth={4} />
    </g>
  </g>
);

const CLOSEUP_NNC_LIST: Record<string, [string, React.FC]> = {
  vangGiayBan: ["gói giấy bản có hai miếng vàng mỏng trong bàn tay già", VangGiayBan],
  matKheCua: ["con mắt trẻ con sau khe cửa buồng tối", MatKheCua],
  vetNut: ["vết nứt chân chim dài ra trên tường vôi", VetNut],
  soChiTieu: ["sổ chi tiêu bìa xanh mở, bút chì, đèn dầu", SoChiTieu],
  dongHo3h: ["đồng hồ quả lắc chỉ ba giờ", DongHo3h],
  baThuocLao: ["nhúm bã thuốc lào còn khói trên bậu cửa", BaThuocLao],
  dieuDo: ["điếu cày đổ, nước điếu loang trên hiên", DieuDo],
};
export const CLOSEUP_NNC = Object.keys(CLOSEUP_NNC_LIST);
export const CLOSEUP_NNC_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_NNC_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupNNC: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_NNC_LIST[item]?.[1];
  return C ? <C /> : null;
};
