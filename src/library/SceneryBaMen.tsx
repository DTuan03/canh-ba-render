import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";
import { CoBoCua, CoBoHau, CoBoMua } from "./SceneryCoBo";

/* ĐỀN BÀ MẾN (14/12/2026): ngôi đền nhỏ ven sông Đáy của bà Mến, người kể cố định loạt "người trong giới" (scripts/ba_men.py).
 * Vẽ lần đầu cho tập "Thầy trên mạng bảo tôi có căn"; các tập sau dùng chung.
 * Ngoài: sân gạch, đền ba gian mái ngói cong bên trái, cây gạo già bên phải, bến đá xuống sông Đáy, bờ bên kia lũy tre.
 * Trong: gian thờ nhỏ, ban Cô (áo voan xanh lá gấp, vành khăn xanh, giỏ hoa), nến, cửa nhìn ra sông. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/* bóng bà cụ trong mơ (không rõ mặt): (x, y) = mặt đất, ngồi hoặc đứng, quạt nan phe phẩy */
const BongBaCu: React.FC<{ x: number; y: number; dung?: boolean; lac?: boolean }> = ({ x, y, dung, lac }) => {
  const f = useCurrentFrame();
  const q = dung ? 0 : Math.sin(f / 6) * 18;
  const lacDau = lac ? Math.sin(f / 14) * 9 : 0;
  const c = "#2E3E40";
  return (
    <g transform={`translate(${x} ${y})`} opacity={0.82}>
      {dung ? (
        <g>
          <path d="M-60 0 L-50 -260 Q0 -290 50 -260 L60 0Z" fill={c} />
          <path d="M-50 -250 Q-80 -150 -70 -60 L-40 -60 Z M50 -250 Q80 -150 70 -60 L40 -60Z" fill={c} />
        </g>
      ) : (
        <g>
          <path d="M-90 0 Q-100 -60 -60 -90 L-50 -200 Q0 -230 50 -200 L60 -90 Q100 -60 90 0Z" fill={c} />
          <g transform={`translate(70 -150) rotate(${q})`}>
            <path d="M0 0 L-10 -70 Q30 -90 60 -50Z" fill="#5A6A60" stroke={c} strokeWidth={3} />
            {[0, 1, 2].map((i) => <line key={i} x1={0} y1={0} x2={-4 + i * 22} y2={-74 + i * 10} stroke={c} strokeWidth={2} />)}
          </g>
        </g>
      )}
      <g transform={`translate(0 ${dung ? -290 : -230}) rotate(${lacDau})`}>
        <ellipse cx={0} cy={-36} rx={38} ry={44} fill={c} />
        <path d="M-42 -54 Q0 -96 42 -54 Q0 -70 -42 -54Z" fill="#3A2A20" />
      </g>
    </g>
  );
};

const Ngoai: React.FC<{ variant: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const mo = has("mo") || has("moDung");
  const chieu = has("chieu");
  const dem = has("dem");
  const ram = has("ram"); // (với dem) đêm rằm: sân sáng trăng, không phủ tối
  const xuan = has("xuan");
  const sky = mo ? ["#9EC8C0", "#D8EEE6"] : dem ? ram ? ["#16305E", "#4E7AA8"] : ["#0E1830", "#24365A"] : chieu ? ["#E8905A", "#F6D49A"] : ["#9CC8E8", "#EAF2F0"];
  const gid = `bm-sky-${ram ? "r" : mo ? "m" : dem ? "d" : chieu ? "c" : "s"}`;
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${gid})`} />
      {dem && !has("mua") && <circle cx={820} cy={260} r={70} fill="#F4F0D8" />}
      {chieu && <circle cx={760} cy={620} r={110} fill="#FFE4A0" opacity={0.85} />}
      {/* hậu cảnh: sông Đáy, bờ bên kia lũy tre */}
      <rect x={0} y={760} width={W} height={330} fill={mo ? "#A8CCC4" : ram ? "#3A6488" : dem ? "#1A2A44" : chieu ? "#D89A6A" : "#8AB4C4"} />
      {Array.from({ length: 7 }).map((_, i) => (
        <path key={i} d={`M${((i * 170 + f * 1.4) % 1300) - 120} ${820 + (i % 3) * 70} q40 -8 80 0`} stroke="#F4F8F8" strokeWidth={4} opacity={0.5} fill="none" />
      ))}
      <path d={`M0 770 ${Array.from({ length: 28 }).map((_, i) => `Q${i * 40 + 20} ${700 - (i % 3) * 26} ${i * 40 + 40} 770`).join(" ")} L${W} 790 L0 790Z`} fill={mo ? "#7AA898" : ram ? "#24485A" : dem ? "#0C1626" : "#4A6A40"} />
      {/* đò nhỏ neo bến */}
      <g transform={`translate(700 ${1010 + Math.sin(f / 20) * 4})`}>
        <path d="M-120 0 Q0 40 120 0 L100 -20 L-100 -20Z" fill="#5A3A22" stroke={LINE} strokeWidth={4} />
        <path d="M-40 -20 Q0 -70 40 -20" fill="#8A7A5A" stroke={LINE} strokeWidth={3} />
        <line x1={110} y1={-10} x2={180} y2={-120} stroke="#6A4A2A" strokeWidth={5} />
      </g>
      {/* bến đá: bậc đá xuống nước bên phải */}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${640 + i * 20} ${1090 + i * 60} L1080 ${1090 + i * 60} L1080 ${1150 + i * 60} L${620 + i * 20} ${1150 + i * 60}Z`} fill={mo ? "#B8C8C0" : "#9A9488"} stroke={LINE} strokeWidth={4} />
      ))}
      {/* sân gạch */}
      <path d="M0 1080 L640 1080 L600 1330 L1080 1330 L1080 1920 L0 1920Z" fill={mo ? "#C8D0C4" : ram ? "#8A6A62" : dem ? "#3A3430" : "#B8705A"} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={1120 + i * 82} x2={W} y2={1120 + i * 82} stroke="#00000022" strokeWidth={3} />)}
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 130} y1={1080} x2={i * 130 - 80} y2={1920} stroke="#00000018" strokeWidth={3} />)}
      {/* đền ba gian bên trái */}
      <g>
        <rect x={20} y={620} width={520} height={460} fill={mo ? "#D0D4C4" : ram ? "#9A8468" : dem ? "#4A3A30" : "#D8C49A"} stroke={LINE} strokeWidth={5} />
        <path d="M-30 650 Q20 600 40 520 L520 520 Q540 600 590 650 Q560 640 540 600 L20 600 Q0 640 -30 650Z" fill={mo ? "#7A8A80" : "#7A3A2A"} stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={40 + i * 46} y1={530} x2={34 + i * 46} y2={596} stroke="#4A2018" strokeWidth={3} />)}
        <path d="M30 520 Q20 480 0 470 M530 520 Q540 480 560 470" stroke={LINE} strokeWidth={6} fill="none" />
        {[60, 220, 360, 500].map((x) => <rect key={x} x={x - 14} y={620} width={28} height={460} fill={mo ? "#A89A88" : "#9A3A28"} stroke={LINE} strokeWidth={3} />)}
        <rect x={190} y={630} width={180} height={50} fill="#2A1A10" stroke="#C8A040" strokeWidth={4} />
        {[230, 280, 330].map((x) => <path key={x} d={`M${x - 14} 646 h28 M${x} 640 v32 M${x - 12} 664 q12 8 24 0`} stroke="#E8C060" strokeWidth={4} fill="none" />)}
        {/* cửa giữa mở, ánh nến */}
        <rect x={230} y={740} width={110} height={340} fill={dem ? "#E8A040" : "#3A2414"} stroke={LINE} strokeWidth={4} />
        {!mo && <Glow x={285} y={900} r={dem ? 260 : 140} k={dem ? 0.8 : 0.35} />}
        <rect x={90} y={760} width={100} height={200} fill="#5A3A22" stroke={LINE} strokeWidth={3} />
        <rect x={390} y={760} width={100} height={200} fill="#5A3A22" stroke={LINE} strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={100 + i * 26} y1={760} x2={100 + i * 26} y2={960} stroke="#2A1A10" strokeWidth={4} />)}
        {[0, 1, 2, 3].map((i) => <line key={i} x1={400 + i * 26} y1={760} x2={400 + i * 26} y2={960} stroke="#2A1A10" strokeWidth={4} />)}
        {/* đèn lồng hiên */}
        {[140, 440].map((x) => (
          <g key={x} transform={`translate(${x} ${640 + Math.sin(f / 22 + x) * 4})`}>
            <line x1={0} y1={-20} x2={0} y2={0} stroke={LINE} strokeWidth={3} />
            <ellipse cx={0} cy={26} rx={22} ry={28} fill="#C83A2A" stroke={LINE} strokeWidth={3} />
            {(dem || chieu) && <Glow x={0} y={26} r={90} k={0.6} />}
          </g>
        ))}
        {/* bậc thềm */}
        <rect x={0} y={1080} width={560} height={40} fill="#8A847A" stroke={LINE} strokeWidth={4} />
      </g>
      {/* lư hương đá giữa sân, khói */}
      <g transform="translate(470 1330)">
        <rect x={-40} y={-30} width={80} height={110} fill="#8A8A80" stroke={LINE} strokeWidth={4} />
        <path d="M-70 -30 L70 -30 L56 -90 L-56 -90Z" fill="#9A9A90" stroke={LINE} strokeWidth={4} />
        {[0, 1].map((i) => {
          const t = ((f + i * 45) % 90) / 90;
          return <ellipse key={i} cx={Math.sin(f / 12 + i) * 20} cy={-110 - t * 260} rx={14 + t * 30} ry={20 + t * 20} fill="#F0F0EA" opacity={0.4 * (1 - t)} />;
        })}
        {[-12, 0, 12].map((x) => <line key={x} x1={x} y1={-90} x2={x * 1.3} y2={-140} stroke="#B8322C" strokeWidth={4} />)}
      </g>
      {/* chum nước, chổi tre dựng góc đền */}
      <ellipse cx={90} cy={1250} rx={70} ry={90} fill="#7A4A2A" stroke={LINE} strokeWidth={5} />
      <ellipse cx={90} cy={1170} rx={56} ry={16} fill="#3A2A1A" stroke={LINE} strokeWidth={4} />
      <line x1={200} y1={1080} x2={180} y2={1300} stroke="#8A6A3A" strokeWidth={8} />
      <path d="M160 1290 L220 1290 L240 1380 L140 1380Z" fill="#B89A5A" stroke={LINE} strokeWidth={4} />
      {/* cây gạo già bên phải, tiền cảnh */}
      <g>
        <path d="M860 1920 Q880 1500 900 1200 Q910 900 870 640 L960 620 Q1000 900 1000 1200 Q1010 1600 1060 1920Z" fill={mo ? "#5A6A62" : ram ? "#4A3A34" : dem ? "#1A1410" : "#5A4636"} stroke={LINE} strokeWidth={6} />
        <path d="M900 900 Q760 760 620 720 M930 700 Q900 520 780 420 M960 660 Q1060 520 1080 420 M920 800 Q1040 760 1080 700" stroke={mo ? "#5A6A62" : ram ? "#4A3A34" : dem ? "#1A1410" : "#5A4636"} strokeWidth={26} fill="none" strokeLinecap="round" />
        {[1100, 1300, 1500, 1700].map((y) => <path key={y} d={`M${880 + (y - 1100) * 0.03} ${y} q30 20 60 0`} stroke="#3A2A1E" strokeWidth={4} fill="none" />)}
        {/* gai gạo */}
        {[1000, 1200, 1400, 1600].map((y) => <path key={y} d={`M${900} ${y} l-14 -6 l14 -6`} fill="#3A2A1E" />)}
        {/* tán lá thưa hoặc hoa gạo */}
        {Array.from({ length: 22 }).map((_, i) => {
          const cx = 640 + ((i * 97) % 440);
          const cy = 380 + ((i * 53) % 360);
          return xuan ? (
            <g key={i} transform={`translate(${cx} ${cy})`}>
              {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-12} rx={8} ry={14} fill="#D82A20" stroke="#7A1410" strokeWidth={1.5} transform={`rotate(${r})`} />)}
              <circle r={5} fill="#F8D040" />
            </g>
          ) : (
            <ellipse key={i} cx={cx} cy={cy} rx={44} ry={26} fill={mo ? "#8AB8A8" : ram ? "#3E6A50" : dem ? "#1E2A20" : "#5E8A4A"} opacity={0.9} />
          );
        })}
        {/* bát hương dưới gốc gạo */}
        <rect x={800} y={1500} width={90} height={60} fill="#C8B890" stroke={LINE} strokeWidth={4} />
        <path d="M810 1500 Q845 1470 880 1500" fill="#D8C8A0" stroke={LINE} strokeWidth={3} />
        {[830, 845, 860].map((x) => <line key={x} x1={x} y1={1486} x2={x} y2={1440} stroke="#B8322C" strokeWidth={3} />)}
      </g>
      {/* hoa gạo rơi */}
      {xuan &&
        Array.from({ length: 6 }).map((_, i) => {
          const t = ((f * 0.8 + i * 60) % 360) / 360;
          return <circle key={i} cx={700 + i * 60 + Math.sin(f / 15 + i) * 30} cy={500 + t * 1300} r={10} fill="#D82A20" opacity={1 - t * 0.6} />;
        })}
      {/* lá vàng rơi (mặc định) */}
      {!xuan &&
        Array.from({ length: 4 }).map((_, i) => {
          const t = ((f * 0.6 + i * 90) % 360) / 360;
          return <ellipse key={i} cx={760 + i * 70 + Math.sin(f / 14 + i) * 40} cy={480 + t * 1300} rx={12} ry={6} fill="#C8A040" transform={`rotate(${f * 3 + i * 40})`} opacity={0.8} />;
        })}
      {/* giấc mơ: bóng bà cụ trên bậc đá, sương xanh */}
      {has("mo") && <BongBaCu x={760} y={1150} />}
      {has("moDung") && <BongBaCu x={760} y={1150} dung lac />}
      {mo &&
        Array.from({ length: 6 }).map((_, i) => (
          <ellipse key={i} cx={((i * 260 + f * 1.2) % 1500) - 200} cy={900 + i * 160} rx={420} ry={90} fill="#E8F8F0" opacity={0.28} />
        ))}
      {dem && !ram && <rect width={W} height={H} fill="#081020" opacity={0.25} />}
      {/* mưa đêm (biến thể mua) */}
      {has("mua") &&
        Array.from({ length: 90 }).map((_, i) => {
          const y = ((f * (34 + (i % 4) * 8) + i * 211) % 2080) - 120;
          const x = (i * 137.5) % W;
          return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 80} stroke="#B8D0E6" strokeWidth={3} strokeLinecap="round" opacity={0.25 + (i % 4) * 0.12} />;
        })}
    </g>
  );
};

const Trong: React.FC<{ variant: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const lay = has("lay");
  const sway = lay ? Math.sin(f / 10) * 14 : 0;
  return (
    <g>
      <rect width={W} height={H} fill="#5A3A26" />
      {/* tường vôi cũ, xà gỗ */}
      <rect x={0} y={0} width={W} height={1260} fill="#C8B48A" />
      {[0, 1, 2].map((i) => <rect key={i} x={0} y={60 + i * 120} width={W} height={34} fill="#5A3A22" stroke={LINE} strokeWidth={3} />)}
      {[30, 1050].map((x) => <rect key={x} x={x - 30} y={0} width={60} height={1260} fill="#7A3A26" stroke={LINE} strokeWidth={4} />)}
      {/* cửa sổ trái nhìn ra sông và cây gạo */}
      <rect x={80} y={520} width={220} height={320} fill="#9CC8D8" stroke={LINE} strokeWidth={6} />
      <rect x={80} y={700} width={220} height={140} fill="#8AB4C4" />
      <path d="M200 840 L210 560 M210 600 Q160 560 120 560 M210 620 Q260 580 300 570" stroke="#5A4636" strokeWidth={12} fill="none" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={80 + i * 55} y1={520} x2={80 + i * 55} y2={840} stroke="#3A2414" strokeWidth={8} />)}
      <Glow x={190} y={680} r={260} k={0.25} />
      {/* khám Cô: khung gỗ đỏ son, rèm xanh vén */}
      <rect x={400} y={360} width={520} height={560} fill="#6A1E14" stroke={LINE} strokeWidth={6} />
      <path d="M380 360 Q660 270 940 360" fill="#C89A3A" stroke={LINE} strokeWidth={5} />
      <rect x={440} y={410} width={440} height={470} fill="#2A2014" stroke="#E8C060" strokeWidth={5} />
      <path d={`M440 410 Q470 600 ${470 + sway} 880 L440 880Z`} fill="#4A9A6A" opacity={0.9} />
      <path d={`M880 410 Q850 600 ${850 + sway} 880 L880 880Z`} fill="#4A9A6A" opacity={0.9} />
      {/* áo voan xanh lá nhạt gấp, vành khăn xanh */}
      <g transform={`translate(660 700) rotate(${sway * 0.2})`}>
        <path d="M-150 0 L150 0 L170 120 L-170 120Z" fill="#B8E8B0" stroke={LINE} strokeWidth={4} opacity={0.95} />
        <path d="M-150 30 L150 30 M-160 70 L160 70" stroke="#E8F8E0" strokeWidth={6} />
        <path d={`M-170 120 Q${-190 + sway} 170 -160 200`} stroke="#B8E8B0" strokeWidth={10} fill="none" opacity={0.8} />
        <ellipse cx={0} cy={-60} rx={110} ry={40} fill="none" stroke="#3E8A4A" strokeWidth={22} />
        <ellipse cx={0} cy={-60} rx={110} ry={40} fill="none" stroke="#7AC888" strokeWidth={6} />
      </g>
      {/* giỏ hoa nhỏ */}
      <g transform="translate(800 850)">
        <path d="M-60 -20 L60 -20 L46 40 L-46 40Z" fill="#B88A48" stroke={LINE} strokeWidth={4} />
        <path d="M-50 -20 Q0 -100 50 -20" stroke="#7A5A28" strokeWidth={6} fill="none" />
        {[-34, -6, 22, 44].map((dx, i) => (
          <g key={dx} transform={`translate(${dx} ${-30 - (i % 2) * 14})`}>
            {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-8} rx={6} ry={10} fill={["#F07090", "#F8E070", "#FFFFFF"][i % 3]} transform={`rotate(${r})`} />)}
          </g>
        ))}
      </g>
      {/* ban thờ: bát hương, nến, đĩa quả, lọ hoa */}
      <rect x={340} y={920} width={640} height={70} fill="#8A3A20" stroke={LINE} strokeWidth={5} />
      <rect x={380} y={990} width={560} height={270} fill="#5A2414" stroke={LINE} strokeWidth={5} />
      <rect x={610} y={850} width={100} height={70} fill="#D8C8A0" stroke={LINE} strokeWidth={4} />
      {[630, 660, 690].map((x) => <line key={x} x1={x} y1={850} x2={x} y2={790} stroke="#B8322C" strokeWidth={3} />)}
      {[460, 880].map((x) => (
        <g key={x}>
          <rect x={x - 12} y={840} width={24} height={80} fill="#E8D8B0" stroke={LINE} strokeWidth={3} />
          <path d={`M${x} 840 q${-8 + Math.sin(f / 4 + x) * 4} -20 0 -36 q8 16 0 36`} fill="#F6B53C" />
          <Glow x={x} y={820} r={150} k={0.7} />
        </g>
      ))}
      <ellipse cx={530} cy={900} rx={50} ry={18} fill="#E8C040" stroke={LINE} strokeWidth={3} />
      {[510, 530, 550].map((x) => <circle key={x} cx={x} cy={884} r={14} fill="#F0A030" stroke={LINE} strokeWidth={2} />)}
      {/* khói hương */}
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 40) % 120) / 120;
        return <ellipse key={i} cx={660 + Math.sin(f / 14 + i) * 24} cy={780 - t * 420} rx={12 + t * 30} ry={18 + t * 20} fill="#F0F0EA" opacity={0.35 * (1 - t)} />;
      })}
      {/* ánh xanh lá dịu (khi Cô "về") */}
      {lay && (
        <g style={{ mixBlendMode: "screen" }}>
          <defs>
            <radialGradient id="bmXanh">
              <stop offset="0%" stopColor="#C8FFD8" stopOpacity={0.45} />
              <stop offset="50%" stopColor="#7AF0A0" stopOpacity={0.18} />
              <stop offset="100%" stopColor="#7AF0A0" stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={660} cy={640} rx={560} ry={620} fill="url(#bmXanh)" opacity={0.8 + 0.2 * Math.sin(f / 9)} />
        </g>
      )}
      {/* sàn, chiếu */}
      <rect x={0} y={1260} width={W} height={660} fill="#6A4A30" />
      <path d="M60 1380 L1020 1380 L1080 1920 L0 1920Z" fill="#C8A86A" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={60 + i * 80} y1={1380} x2={i * 90} y2={1920} stroke="#A8884A" strokeWidth={3} />)}
      {/* tiền cảnh: mép cột trái, quạt nan đặt trên chiếu */}
      <rect x={-20} y={0} width={70} height={1920} fill="#3A1A10" />
      <path d="M880 1780 L820 1700 Q880 1660 940 1700Z" fill="#D8B878" stroke={LINE} strokeWidth={3} />
    </g>
  );
};

/* (variant) mặc định: sân đền sáng sớm · chieu · dem · xuan (hoa gạo đỏ) · mo / moDung (giấc mơ: sương xanh, bóng bà cụ quạt / đứng lắc đầu) · trong (gian thờ Cô) [+ lay] */
export const DenMenSan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  // góc vẽ thêm cho tập "Giỗ chồng ba năm, Cô Bơ bảo: chưa chết" (15/12/2026): gian đền đêm hầu, cửa đền đêm mưa
  if (has("coBoHau")) return <CoBoHau variant={variant} />;
  if (has("coBoMua")) return <CoBoMua variant={variant} />;
  if (has("coBoCua")) return <CoBoCua variant={variant} />;
  return has("trong") ? <Trong variant={variant} /> : <Ngoai variant={variant} />;
};
