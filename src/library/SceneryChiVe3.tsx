import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Chị tôi về ăn giỗ" PHẦN 3 (Hà Nam Ninh 1987): vách đất in bóng bố mẹ, giường tre ba chỗ nằm, cổng ngõ sau đêm sương,
 * và các cận cảnh: cúc áo trong tro, ngón tay thầy chạm bậc cửa ẩm, hai bàn tay ướt đặt lên ngực, bố ôm áo cánh xanh,
 * mặt nước ngang cằm. Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn (đèn dầu, trăng), chuyển động nhỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

const VachDat: React.FC<{ c: string; y1?: number }> = ({ c, y1 = 1440 }) => (
  <g>
    <rect x={0} y={0} width={W} height={y1} fill={c} />
    {Array.from({ length: 16 }).map((_, i) => (
      <ellipse key={i} cx={(i * 263) % 1080} cy={200 + ((i * 197) % (y1 - 300))} rx={50 + (i % 4) * 30} ry={26 + (i % 3) * 18} fill="#000" opacity={0.12} />
    ))}
    {Array.from({ length: 36 }).map((_, i) => (
      <line key={`r${i}`} x1={(i * 131) % 1080} y1={160 + ((i * 89) % (y1 - 200))} x2={((i * 131) % 1080) + 18} y2={165 + ((i * 89) % (y1 - 200))} stroke="#C8AC70" strokeWidth={2} opacity={0.3} />
    ))}
  </g>
);

/* ---------- Vách đất giữa hai buồng nhìn từ buồng Lan: đèn dầu bên kia hắt sáng qua kẽ vách, in BÓNG bố mẹ ----------
 * Giường Lan ở tiền cảnh (người nằm: lie x≈0.3 y≈1560 size 470).
 * variants: me (bóng mẹ đứng cầm bọc giấy) · bo (bóng bố ngồi bên bàn) · slam (bố đập tay xuống bàn, bóng đèn nảy) */
export const VachBong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const slamT = has("slam") ? Math.max(0, f - 24) : -1;
  const hit = slamT >= 0 && slamT < 10;
  const jump = hit ? Math.sin(slamT) * 18 : 0;
  const handY = has("slam") ? (f < 24 ? -150 : 0) : -40;
  const flick = 1 + Math.sin(f / 3) * 0.05 + (hit ? Math.sin(slamT * 2) * 0.2 : 0);
  const showMe = has("me") || has("slam") || !has("bo");
  const showBo = has("bo") || has("slam") || !has("me");
  return (
    <g>
      <rect width={W} height={H} fill="#1A1620" />
      <VachDat c="#3A2E2A" />
      {/* vùng vách hắt sáng ấm từ đèn dầu bên kia (vách mỏng, kẽ trát rơm) */}
      <ellipse cx={560} cy={820} rx={460 * flick} ry={420 * flick} fill="#E8A050" opacity={0.42} />
      <ellipse cx={560} cy={860} rx={260 * flick} ry={240 * flick} fill="#FFD08A" opacity={0.35} />
      {/* kẽ vách sáng */}
      {[[200, 500, 40], [860, 640, 30], [420, 1180, 50], [740, 300, 26]].map(([x, y, l], i) => (
        <path key={i} d={`M${x} ${y} l${l * 0.3} ${l} l-${l * 0.2} ${l * 0.8}`} stroke="#FFC870" strokeWidth={4} opacity={0.7} fill="none" />
      ))}
      {/* khe hở dưới mái: sáng */}
      <rect x={0} y={130} width={W} height={26} fill="#E8A050" opacity={0.55} />
      <rect x={0} y={0} width={W} height={130} fill="#2A2018" />
      {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={(i * 29) % W} y1={0} x2={((i * 29) % W) + 14} y2={130} stroke="#4A3826" strokeWidth={3} />)}
      {/* BÓNG in trên vách (mềm, nhòe) */}
      <g fill="#140A06" opacity={0.78} style={{ filter: "blur(5px)" }}>
        {/* bóng cây đèn dầu và mép bàn */}
        <g transform={`translate(0 ${-Math.abs(jump)})`}>
          <path d="M540 1000 L580 1000 L572 930 Q600 900 560 860 Q520 900 548 930Z" />
          <rect x={548} y={790} width={24} height={70} rx={10} />
        </g>
        <rect x={300} y={1000} width={600} height={34} />
        {showBo && (
          <g transform={`translate(760 0)`}>
            {/* bố ngồi, vai gầy, tóc bờm xờm */}
            <ellipse cx={0} cy={720} rx={58} ry={70} />
            {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-50 + i * 16} 668 l${(i % 2 ? 8 : -8)} -26`} stroke="#140A06" strokeWidth={10} />)}
            <path d="M-110 1000 Q-120 830 -60 790 L60 790 Q120 830 110 1000Z" />
            {/* cánh tay: giơ lên rồi đập xuống bàn */}
            <path d={`M-70 820 Q-170 ${900 + handY} -210 ${990 + handY}`} stroke="#140A06" strokeWidth={46} strokeLinecap="round" fill="none" />
          </g>
        )}
        {showMe && (
          <g transform={`translate(330 0)`}>
            {/* mẹ đứng, khăn mỏ quạ, tay ôm bọc giấy */}
            <path d="M-56 640 Q0 560 56 640 L48 700 L-48 700Z" />
            <ellipse cx={0} cy={690} rx={50} ry={58} />
            <path d="M-100 1200 Q-110 900 -70 760 L70 760 Q110 900 100 1200Z" />
            <ellipse cx={70} cy={880} rx={70} ry={50} />
          </g>
        )}
      </g>
      {/* giường tre của Lan, màn tuyn, tiền cảnh */}
      <g>
        <rect x={0} y={1440} width={760} height={46} fill="#5A4A30" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 18 }).map((_, i) => <line key={i} x1={i * 42} y1={1440} x2={i * 42} y2={1486} stroke="#3E3220" strokeWidth={3} />)}
        <rect x={720} y={1486} width={28} height={260} fill="#4A3C26" stroke={LINE} strokeWidth={3} />
        <rect x={40} y={1404} width={150} height={44} rx={16} fill="#7A7468" stroke={LINE} strokeWidth={3} />
        <rect x={0} y={1120} width={760} height={330} fill="#C8C4BA" opacity={0.12} />
        {Array.from({ length: 30 }).map((_, i) => <line key={`m${i}`} x1={i * 26} y1={1120} x2={i * 26} y2={1450} stroke="#E8E4DA" strokeWidth={1.5} opacity={0.22} />)}
        <path d="M0 1120 L760 1120 L760 1450" stroke="#D8D4CA" strokeWidth={4} fill="none" opacity={0.35} />
      </g>
      <rect x={0} y={1746} width={W} height={174} fill="#18141A" />
      <Glow x={560} y={820} r={700 * flick} k={0.5} />
      <rect width={W} height={H} fill="#28305A" opacity={0.18} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/* ---------- Giường tre ba chỗ nằm, nhìn chéo từ phía ngoài: chỗ trong cùng sát vách để trống ----------
 * Người nằm: mẹ phía ngoài lie x≈0.48 y≈1640 size 560 · Lan giữa lie x≈0.48 y≈1500 size 470 (chỗ trống trong cùng ở y≈1340).
 * variants: day (sáng) · keo (cái kéo ló dưới gối) · seep (chỗ trống thẫm nước dần) · wet (vệt ướt hình người + sợi tóc dài)
 *           · cold (hơi lạnh xanh phía trong) · empty (chiếu cuộn, không chăn gối: sáng hôm sau) */
export const GiuongTre: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  const seep = has("seep") ? Math.min(1, f / 200) : has("wet") ? 1 : 0;
  return (
    <g>
      <rect width={W} height={H} fill={day ? "#7A6448" : "#1E1A22"} />
      <VachDat c={day ? "#9A7E58" : "#3E343A"} y1={1300} />
      <rect x={0} y={0} width={W} height={120} fill={day ? "#6A5232" : "#2A2018"} />
      {/* cửa sổ con song tre: trăng hoặc nắng sớm */}
      <rect x={760} y={300} width={200} height={240} fill={day ? "#E8E8D0" : "#2A3860"} stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={776 + i * 38} y={300} width={10} height={240} fill="#5A4432" />)}
      {/* nón, áo treo vách */}
      <path d="M140 420 L220 340 L300 420Z" fill="#B8985A" stroke={LINE} strokeWidth={4} />
      <path d="M380 360 L470 360 L460 560 L390 560Z" fill="#6A4C38" stroke={LINE} strokeWidth={3} />
      {/* màn tuyn buông */}
      <rect x={40} y={620} width={1000} height={700} fill="#E8E4DA" opacity={0.1} />
      {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={40 + i * 25} y1={620} x2={40 + i * 25} y2={1300} stroke="#F4F1EA" strokeWidth={1.4} opacity={0.2} />)}
      <path d="M40 620 L1040 620" stroke="#E8E4DA" strokeWidth={4} opacity={0.4} />
      {/* mặt giường: chiếu cói kẻ sọc, nhìn chéo (trong cùng hẹp, ngoài rộng) */}
      <path d="M90 1280 L990 1280 L1060 1700 L20 1700Z" fill={day ? "#C8B070" : "#6A5E44"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 14 }).map((_, i) => {
        const y = 1290 + i * 30;
        const t = (y - 1280) / 420;
        return <line key={i} x1={90 - 70 * t} y1={y} x2={990 + 70 * t} y2={y} stroke={day ? "#A88A50" : "#4E4432"} strokeWidth={3} opacity={0.6} />;
      })}
      {[0.2, 0.5, 0.8].map((k) => <line key={k} x1={90 + 900 * k} y1={1280} x2={20 + 1040 * k} y2={1700} stroke="#8A3A2A" strokeWidth={4} opacity={0.4} />)}
      {/* thành giường, chân giường */}
      <path d="M20 1700 L1060 1700 L1060 1750 L20 1750Z" fill="#7A6438" stroke={LINE} strokeWidth={4} />
      {[40, 1020].map((x) => <rect key={x} x={x} y={1750} width={26} height={170} fill="#5A4628" />)}
      {/* chỗ trống trong cùng: thẫm nước dần thành hình người */}
      {seep > 0 && (
        <g opacity={seep}>
          <path d="M260 1330 Q300 1300 360 1310 Q420 1290 520 1312 L760 1318 Q860 1320 900 1350 Q860 1370 760 1366 L520 1370 Q420 1380 360 1366 Q290 1372 260 1350Z" fill="#141014" opacity={0.7} />
          <ellipse cx={300} cy={1336} rx={46} ry={26} fill="#141014" opacity={0.65} />
          <path d="M310 1330 Q500 1340 700 1326 Q800 1320 860 1300" stroke="#060406" strokeWidth={3} fill="none" opacity={has("wet") ? 0.9 : 0} />
          <ellipse cx={520} cy={1330} rx={180} ry={10} fill="#A8C0D0" opacity={0.18} />
        </g>
      )}
      {has("seep") && [0, 1].map((k) => {
        const t = ((f + k * 37) % 70) / 70;
        return <circle key={k} cx={420 + k * 160} cy={1330 + t * 20} r={6 * (1 - t)} fill="#BFD8E8" opacity={0.6} />;
      })}
      {/* gối (đầu giường bên trái), cái kéo ló dưới gối giữa */}
      {!has("empty") && (
        <g>
          <rect x={110} y={1330} width={150} height={44} rx={16} fill={day ? "#D8D0C0" : "#8A8478"} stroke={LINE} strokeWidth={3} />
          <rect x={80} y={1470} width={170} height={50} rx={18} fill={day ? "#D8D0C0" : "#8A8478"} stroke={LINE} strokeWidth={3} />
          <rect x={50} y={1610} width={190} height={56} rx={18} fill={day ? "#D8D0C0" : "#8A8478"} stroke={LINE} strokeWidth={3} />
          {has("keo") && (
            <g transform="translate(250 1505) rotate(-12)">
              <circle cx={0} cy={0} r={16} fill="none" stroke="#2A2A2E" strokeWidth={7} />
              <circle cx={10} cy={22} r={16} fill="none" stroke="#2A2A2E" strokeWidth={7} />
              <path d="M14 6 L90 -6 L16 16Z" fill="#B8BCC4" stroke={LINE} strokeWidth={2} />
            </g>
          )}
        </g>
      )}
      {has("empty") && <path d="M40 1600 Q560 1560 1040 1600 L1040 1660 Q560 1630 40 1660Z" fill="#B89A5A" stroke={LINE} strokeWidth={3} />}
      {!day && (
        <g>
          <path d="M760 540 L960 540 L700 1300 L380 1300Z" fill="#9AB0E0" opacity={0.12} />
          <rect width={W} height={H} fill="#6878B0" style={{ mixBlendMode: "multiply" }} />
          <rect width={W} height={H} fill="#040814" opacity={0.12} />
        </g>
      )}
      {has("cold") && <ellipse cx={560} cy={1330} rx={520} ry={120} fill="#8AB0D8" opacity={0.07 + 0.03 * Math.sin(f / 9)} />}
      {day && <rect width={W} height={H} fill="#FFF0D0" opacity={0.08} />}
    </g>
  );
};

/* ---------- Sân sau và cổng ngõ sau đêm sương: cổng tre nhỏ trong rào tre, lối đất dẫn ra phía ao đình (cây gạo, trăng mờ) ----------
 * Người đứng chắn cổng: x≈0.5 y≈1380 size 600 · người giữa sân: y≈1760 size 480.
 * variants: fog (sương dày) · lamp (đèn trong nhà vừa bật, ánh vàng hắt từ trái) */
export const NgoSau: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#141C2C" />
      <rect x={0} y={0} width={W} height={1000} fill="#1E2A44" />
      <circle cx={760} cy={300} r={60} fill="#E8E4CC" opacity={0.55} />
      <circle cx={760} cy={300} r={130} fill="#C8D0E0" opacity={0.12} />
      {/* ngoài ngõ: cây gạo xa, mái đình, lũy tre đen */}
      <path d="M0 960 Q140 860 280 930 Q420 840 560 920 Q700 860 840 930 Q960 880 1080 920 L1080 1060 L0 1060Z" fill="#0E1420" />
      <path d="M820 960 L828 620 M828 700 L760 620 M828 680 L900 600 M828 640 L800 560" stroke="#0A0E16" strokeWidth={14} fill="none" />
      {[[760, 610, 40], [900, 590, 36], [800, 550, 30]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#0A0E16" />)}
      {/* lối đất ra ao */}
      <path d="M470 1060 L610 1060 L760 1920 L320 1920Z" fill="#3A3630" />
      <rect x={0} y={1060} width={W} height={860} fill="#2A2824" opacity={0.85} />
      <path d="M470 1060 L610 1060 L800 1920 L280 1920Z" fill="#3E3A32" />
      {/* rào tre hai bên */}
      {[[0, 400], [680, 1080]].map(([a, b], k) => (
        <g key={k}>
          {Array.from({ length: Math.floor((b - a) / 26) }).map((_, i) => (
            <rect key={i} x={a + i * 26} y={960 + (i % 3) * 14} width={14} height={300} fill="#3A4430" stroke="#0A0C08" strokeWidth={2} />
          ))}
          {[1040, 1140].map((y) => <rect key={y} x={a} y={y} width={b - a} height={10} fill="#4A5238" />)}
        </g>
      ))}
      {/* cổng tre: hai cột, một cánh mở hé */}
      <rect x={396} y={880} width={22} height={400} fill="#6A5A3A" stroke={LINE} strokeWidth={4} />
      <rect x={662} y={880} width={22} height={400} fill="#6A5A3A" stroke={LINE} strokeWidth={4} />
      <rect x={384} y={870} width={312} height={20} fill="#6A5A3A" stroke={LINE} strokeWidth={4} />
      <path d="M418 940 L480 960 L480 1270 L418 1262Z" fill="#7A6A44" stroke={LINE} strokeWidth={3} />
      {/* sân: chum nước trái, bụi chuối phải */}
      <g transform="translate(160 1560)">
        <ellipse cx={0} cy={110} rx={120} ry={24} fill="#000" opacity={0.35} />
        <path d="M-100 -60 Q-140 40 -80 110 L80 110 Q140 40 100 -60Z" fill="#5A4636" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-60} rx={100} ry={22} fill="#2A2420" stroke={LINE} strokeWidth={4} />
        <path d="M60 -70 Q90 -110 120 -100" stroke="#8A7A5A" strokeWidth={8} fill="none" />
      </g>
      {[[960, 1460, -30], [1010, 1400, 20], [930, 1380, -60]].map(([x, y, a], i) => (
        <path key={i} d={`M${x} ${y + 300} Q${x} ${y} ${x + Math.sin((a * Math.PI) / 180) * 260} ${y - 220 + Math.sin(f / 30 + i) * 6}`} stroke="#22301E" strokeWidth={46} fill="none" strokeLinecap="round" />
      ))}
      {/* sương trôi */}
      {Array.from({ length: has("fog") ? 6 : 3 }).map((_, i) => (
        <ellipse key={i} cx={((f * (0.6 + i * 0.2) + i * 300) % 1600) - 260} cy={1080 + i * 120} rx={420} ry={60} fill="#C8D0DC" opacity={has("fog") ? 0.16 : 0.09} />
      ))}
      <rect width={W} height={H} fill="#5868A0" style={{ mixBlendMode: "multiply" }} opacity={0.5} />
      {has("lamp") && <Glow x={0} y={1400} r={900} k={0.8} />}
    </g>
  );
};

/* ================= Cận cảnh ================= */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

/* Đống tro bếp rơm còn âm ấm, que tre bới; bàn tay trẻ con nhặt lên một cái cúc áo nhựa trắng bốn lỗ */
const CCucAo: React.FC = () => {
  const f = useCurrentFrame();
  const lift = Math.min(1, f / 60);
  return (
    <g>
      <NenCan c="#2A2420" />
      <path d="M0 900 Q540 820 1080 900 L1080 1920 L0 1920Z" fill="#4A4038" />
      {/* đống tro */}
      <path d="M80 1500 Q300 1060 560 1080 Q820 1060 1000 1500Z" fill="#8A8680" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={160 + ((i * 97) % 760)} cy={1180 + ((i * 53) % 300)} r={4 + (i % 4)} fill={i % 5 ? "#6E6A64" : "#B8B4AC"} />)}
      {[[420, 1380], [640, 1320], [520, 1440]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={16} ry={8} fill="#E8642A" opacity={0.5 + 0.3 * Math.sin(f / 6 + i)} />)}
      {/* mẩu rơm cháy dở */}
      {[0, 1, 2, 3].map((k) => <line key={k} x1={200 + k * 180} y1={1460 - k * 20} x2={260 + k * 180} y2={1420 - k * 30} stroke="#2A2018" strokeWidth={6} />)}
      {/* que tre */}
      <line x1={880} y1={1700} x2={600} y2={1300} stroke="#A8884A" strokeWidth={14} strokeLinecap="round" />
      {/* bàn tay trẻ con nhặt cúc */}
      <g transform={`translate(420 ${1360 - lift * 260})`}>
        <path d="M-260 340 Q-200 140 -80 80 L40 40 Q90 30 96 70 Q60 100 20 110 L70 100 Q110 100 104 140 L-10 170 Q-120 230 -150 340Z" fill="#E0B694" stroke={LINE} strokeWidth={5} />
        <path d="M30 40 Q70 0 90 30" fill="#E0B694" stroke={LINE} strokeWidth={4} />
        {/* cúc áo */}
        <g transform="translate(70 24)">
          <circle r={30} fill="#F4F2EC" stroke={LINE} strokeWidth={4} />
          <circle r={20} fill="none" stroke="#D8D4CA" strokeWidth={3} />
          {[[-7, -7], [7, -7], [-7, 7], [7, 7]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill="#5A5650" />)}
          <path d="M-24 10 Q-10 26 14 22" stroke="#8A8680" strokeWidth={4} fill="none" />
        </g>
      </g>
      <Glow x={540} y={1350} r={600} k={0.5} />
      <rect width={W} height={H} fill="#FFC890" opacity={0.06} />
    </g>
  );
};

/* Bậc cửa đất nện; ngón tay già chạm vào khoảng đất ẩm sẫm màu, rồi nhấc lên */
const CNgonTayAm: React.FC = () => {
  const f = useCurrentFrame();
  const up = f > 70 ? Math.min(1, (f - 70) / 30) : 0;
  return (
    <g>
      <NenCan c="#5A4634" />
      <rect x={0} y={0} width={W} height={760} fill="#2A1E16" />
      <path d="M0 760 L1080 760 L1080 1100 L0 1100Z" fill="#7A6248" stroke={LINE} strokeWidth={5} />
      <rect x={0} y={1100} width={W} height={820} fill="#6A5440" />
      {Array.from({ length: 28 }).map((_, i) => <circle key={i} cx={(i * 151) % 1080} cy={800 + ((i * 89) % 1100)} r={4} fill="#4A3828" />)}
      {/* khoảng đất ẩm */}
      <path d="M200 1240 Q400 1120 700 1180 Q920 1220 880 1380 Q700 1500 420 1460 Q160 1420 200 1240Z" fill="#3A2A20" opacity={0.85} />
      <path d="M300 1260 Q500 1200 700 1240" stroke="#8AA0A8" strokeWidth={4} fill="none" opacity={0.35} />
      {/* ngón tay (bàn tay già nhăn) */}
      <g transform={`translate(560 ${1270 - up * 220})`}>
        <path d="M-40 0 Q-50 -300 -30 -700 L120 -700 Q100 -320 40 -10 Q0 20 -40 0Z" fill="#C49A78" stroke={LINE} strokeWidth={5} />
        <path d="M-36 -8 Q0 10 36 -8 Q30 -40 0 -44 Q-30 -40 -36 -8Z" fill="#D8B898" stroke={LINE} strokeWidth={3} />
        {[-160, -260, -380].map((y) => <path key={y} d={`M-36 ${y} q40 -10 80 0`} stroke="#8A6A50" strokeWidth={4} fill="none" />)}
        {up > 0 && <path d="M-30 -2 Q0 18 30 -2" stroke="#2A1E16" strokeWidth={10} fill="none" opacity={0.7} />}
      </g>
      <rect width={W} height={H} fill="#FFE0B0" opacity={0.07} />
    </g>
  );
};

/* Ngực áo cộc hoa nhí của đứa trẻ; hai bàn tay tái xanh ướt sũng áp vào, nước thấm loang áo, rồi đẩy */
const CTayDay: React.FC = () => {
  const f = useCurrentFrame();
  const push = f > 90 ? Math.min(1, (f - 90) / 12) : 0;
  return (
    <g>
      <NenCan c="#10141C" />
      <g transform={`translate(${-push * 40} 0)`}>
        <path d="M120 0 L960 0 L1000 1920 L80 1920Z" fill="#B8AEA4" />
        {Array.from({ length: 40 }).map((_, i) => {
          const x = 160 + ((i * 113) % 780);
          const y = 80 + ((i * 197) % 1760);
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 12} cy={Math.sin((a * Math.PI) / 180) * 12} r={9} fill="#9A6A72" />)}
              <circle r={6} fill="#C8B050" />
            </g>
          );
        })}
        {[400, 900, 1400].map((y) => <circle key={y} cx={540} cy={y} r={20} fill="#E8E4DA" stroke={LINE} strokeWidth={3} />)}
        <path d="M540 0 L540 1920" stroke="#8A8078" strokeWidth={4} />
        {/* nước thấm loang áo */}
        <ellipse cx={540} cy={960} rx={340 + Math.min(80, f / 2)} ry={420 + Math.min(80, f / 2)} fill="#2A3A44" opacity={0.35} />
      </g>
      {/* hai bàn tay tái xanh */}
      {[[-1, 330], [1, 750]].map(([s, x]) => (
        <g key={x} transform={`translate(${x - push * 30} 940) scale(${s} 1)`}>
          <path d="M-150 520 Q-160 220 -120 40 L-110 -200 Q-100 -230 -80 -200 L-70 -40 L-50 -260 Q-36 -290 -20 -260 L-14 -50 L10 -260 Q24 -290 40 -260 L40 -40 L70 -220 Q84 -250 98 -220 L90 40 Q140 -40 170 0 Q140 100 100 200 Q80 380 60 520Z" fill="#8FA49C" stroke={LINE} strokeWidth={5} />
          {[-80, -20, 40].map((xx) => <path key={xx} d={`M${xx} 60 q10 80 -4 200`} stroke="#5A6E6A" strokeWidth={4} fill="none" opacity={0.6} />)}
          <path d="M-60 -200 l4 14 M0 -230 l4 14 M58 -190 l4 14" stroke="#3A4A40" strokeWidth={6} />
        </g>
      ))}
      {/* nước nhỏ từ ngón tay */}
      {[0, 1, 2, 3].map((k) => {
        const t = ((f + k * 13) % 40) / 40;
        return <path key={k} d={`M${300 + k * 160} ${1460 + t * 400} q-8 16 0 22 q8 -6 0 -22Z`} fill="#BFD8E8" opacity={1 - t} />;
      })}
      <rect width={W} height={H} fill="#304868" opacity={0.3} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/* Đôi bàn tay đàn ông thô ráp ôm chặt cái áo cánh xanh cũ, nước mắt rơi xuống vải; đèn dầu vặn nhỏ */
const CAoCanhXanh: React.FC = () => {
  const f = useCurrentFrame();
  const sh = Math.sin(f / 2.2) * 3;
  return (
    <g>
      <NenCan c="#1E1610" />
      <Glow x={880} y={500} r={900} k={0.9} />
      <g transform={`translate(540 ${1040 + sh})`}>
        {/* áo cánh xanh vò lại */}
        <path d="M-360 -200 Q-200 -320 0 -280 Q200 -330 360 -200 Q420 60 320 260 Q0 340 -320 260 Q-420 60 -360 -200Z" fill="#4E8A9A" stroke={LINE} strokeWidth={6} />
        {[[-200, -160, 120], [60, -200, 160], [-120, 80, 200], [160, 60, 140]].map(([x, y, l], i) => <path key={i} d={`M${x} ${y} q${l / 2} 40 ${l} 0`} stroke="#2E6A7A" strokeWidth={8} fill="none" />)}
        {[-60, 40, 140].map((y) => <circle key={y} cx={-20} cy={y} r={14} fill="#E8E4DA" stroke={LINE} strokeWidth={3} />)}
        <path d="M-120 -280 Q-20 -200 80 -290" stroke="#2E6A7A" strokeWidth={10} fill="none" />
        {/* hai bàn tay ôm hai bên */}
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(${s} 1)`}>
            <path d="M-520 120 Q-420 -40 -330 -80 Q-260 -110 -240 -60 L-300 0 L-230 -20 Q-200 0 -230 30 L-300 50 L-230 60 Q-210 90 -240 110 L-320 120 L-250 140 Q-240 170 -270 180 L-380 200 Q-460 240 -520 260Z" fill="#A87A58" stroke={LINE} strokeWidth={5} />
            {[-300, -260].map((x) => <path key={x} d={`M${x} -40 q10 20 0 40`} stroke="#6A4A34" strokeWidth={4} fill="none" />)}
          </g>
        ))}
      </g>
      {/* nước mắt rơi */}
      {[0, 1].map((k) => {
        const t = ((f + k * 33) % 66) / 66;
        return <path key={k} d={`M${500 + k * 90} ${300 + t * 700} q-9 18 0 26 q9 -8 0 -26Z`} fill="#D8E8F0" opacity={0.9 - t * 0.5} />;
      })}
      <rect width={W} height={H} fill="#FF9A40" opacity={0.08} />
    </g>
  );
};

/* Mặt ao đêm nhìn ngang tầm cằm: trăng và cành gạo phía trên, nước đen phía dưới, bóng trăng vỡ lăn tăn; không thấy gì dưới nước */
const CNuocNgangCam: React.FC = () => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 14) * 16;
  return (
    <g>
      <NenCan c="#0A1018" />
      <rect x={0} y={0} width={W} height={980 + bob} fill="#182438" />
      <circle cx={640} cy={300} r={70} fill="#EEEAD0" />
      <circle cx={640} cy={300} r={150} fill="#C8D0E0" opacity={0.12} />
      {/* cành gạo trơ */}
      <path d="M1080 120 Q860 160 700 120 M860 150 Q820 60 760 40 M940 140 Q960 240 1000 280 M760 132 Q700 200 640 210" stroke="#06080C" strokeWidth={16} fill="none" strokeLinecap="round" />
      {[[760, 40], [640, 210], [1000, 280]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill="#7A1A1A" />)}
      {/* mép ao xa, bậc đá */}
      <path d={`M0 ${960 + bob} Q300 ${930 + bob} 540 ${950 + bob} Q800 ${930 + bob} 1080 ${960 + bob}`} stroke="#0A0E14" strokeWidth={30} fill="none" />
      {/* mặt nước sát mắt */}
      <rect x={0} y={980 + bob} width={W} height={1000} fill="#0C1620" />
      {Array.from({ length: 12 }).map((_, i) => {
        const y = 1000 + bob + i * 30 + i * i * 3;
        return <path key={i} d={`M${-40 + Math.sin(f / 9 + i) * 30} ${y} q270 ${-8 - i} 540 0 t540 0 t540 0`} stroke="#4A6478" strokeWidth={2 + i * 0.5} fill="none" opacity={0.5 - i * 0.03} />;
      })}
      {/* bóng trăng vỡ */}
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse key={i} cx={640 + Math.sin(f / 7 + i * 1.7) * (20 + i * 6)} cy={1010 + bob + i * 22} rx={60 - i * 5} ry={4} fill="#E8E4C8" opacity={0.7 - i * 0.07} />
      ))}
      {/* nước tràn mép khung (sát mặt) */}
      <path d={`M0 ${1700 + bob * 2} Q540 ${1640 + bob * 2} 1080 ${1700 + bob * 2} L1080 1920 L0 1920Z`} fill="#060A0E" opacity={0.9} />
      <rect width={W} height={H} fill="#203048" opacity={0.25} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

const CLOSEUP_CV3_LIST: Record<string, [string, React.FC]> = {
  cucAo: ["đống tro bếp rơm còn đỏ than, bàn tay trẻ con nhặt lên cái cúc áo nhựa trắng", CCucAo],
  ngonTayAm: ["ngón tay già chạm khoảng đất ẩm ở bậc cửa rồi nhấc lên", CNgonTayAm],
  tayDay: ["hai bàn tay tái xanh ướt áp lên ngực áo hoa trẻ con, nước loang, rồi đẩy", CTayDay],
  aoCanhXanh: ["đôi tay đàn ông thô ráp ôm chặt áo cánh xanh, nước mắt rơi, đèn dầu", CAoCanhXanh],
  nuocNgangCam: ["mặt ao đêm ngang tầm cằm: trăng, cành gạo, bóng trăng vỡ, không thấy gì dưới nước", CNuocNgangCam],
};
export const CLOSEUP_CV3 = Object.keys(CLOSEUP_CV3_LIST);
export const CLOSEUP_CV3_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_CV3_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCV3: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_CV3_LIST[item]?.[1];
  return C ? <C /> : null;
};
