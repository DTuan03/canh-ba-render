import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";
import { Tuong } from "./SceneryDienThoMe";
import { MauLieuHanh } from "./SceneryLieuHanh";

/* H1 "Thầy bảo con gái tôi có căn, lễ mở phủ ba trăm triệu" (Gia Lộc, Hải Dương, 2019; hồi ức 1999).
 * Tên cảnh tiền tố h1 (tránh đụng các phiên H2, H3). Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ.
 * Mẫu dùng lại MauLieuHanh (2B-2, có nguồn), chỉ hiện trong giấc mơ, một lần. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GOLD = "#E3B23C";
const GOLD_D = "#B8862A";
const DO = "#B8241E";
const DO_D = "#7E1612";

/* ---------- đồ dùng chung ---------- */

/** Xấp tiền polymer buộc chun (500k xanh, 200k hồng): (x, y) = giữa đáy */
export const XapTien: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = "#3E9AA8", r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={-70 + (i % 2) * 3} y={-10 - i * 7} width={140} height={10} rx={2} fill={i % 2 ? c : "#4FB2BE"} stroke={LINE} strokeWidth={1.5} />
    ))}
    <rect x={-70} y={-48} width={140} height={10} rx={2} fill={c} stroke={LINE} strokeWidth={2} />
    <circle cx={-34} cy={-43} r={4} fill="#F4F0E0" opacity={0.7} />
    <rect x={-8} y={-52} width={16} height={46} fill="#E8C040" opacity={0.9} />
  </g>
);

/** Điện thoại dựng trên chân ba càng, màn hình đang phát trực tiếp */
const DienThoaiLive: React.FC<{ x: number; y: number; s?: number; n?: string }> = ({ x, y, s = 1, n = "3,2K" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 L-60 220 M0 0 L60 220 M0 0 L0 230" stroke="#2A2A30" strokeWidth={8} />
      <rect x={-8} y={-30} width={16} height={34} fill="#2A2A30" />
      <rect x={-56} y={-150} width={112} height={124} rx={12} fill="#14141A" stroke={LINE} strokeWidth={4} />
      <rect x={-48} y={-142} width={96} height={108} rx={6} fill="#3A2420" />
      <path d="M-48 -60 Q0 -96 48 -60 L48 -34 L-48 -34Z" fill="#8A2A20" opacity={0.8} />
      <rect x={-44} y={-138} width={44} height={20} rx={4} fill={f % 30 < 18 ? "#E62E2E" : "#B01E1E"} />
      <text x={-22} y={-123} fontSize={14} fontWeight={800} textAnchor="middle" fill="#fff" fontFamily="sans-serif">LIVE</text>
      <text x={24} y={-123} fontSize={13} fontWeight={700} textAnchor="middle" fill="#fff" fontFamily="sans-serif">👁 {n}</text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={30 + i * 6} cy={-60 - ((f * 2 + i * 20) % 60)} r={5} fill={["#FF5A7A", "#FFC040", "#5AB0FF"][i]} opacity={0.85} />
      ))}
    </g>
  );
};

/** Dải đèn led chạy viền (đặc trưng điện tư gia bây giờ) */
export const LedChay: React.FC<{ d: [number, number][]; n?: number }> = ({ d, n = 40 }) => {
  const f = useCurrentFrame();
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * (d.length - 1);
    const k = Math.floor(t);
    const u = t - k;
    const a = d[k];
    const b = d[Math.min(k + 1, d.length - 1)];
    pts.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
  }
  const cols = ["#FF3A3A", "#FFD040", "#3AE070", "#40A0FF", "#E040E0"];
  return (
    <g>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={7} fill={cols[(i + Math.floor(f / 3)) % cols.length]} opacity={0.95} />
      ))}
    </g>
  );
};

/** Ghế thầy (ngai đồng thầy) sơn đỏ chạm vàng, nhìn chính diện: (x, y) = giữa chân */
export const GheThay: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-120 -560 Q-130 -640 0 -660 Q130 -640 120 -560 L120 -260 L-120 -260Z" fill={DO} stroke={LINE} strokeWidth={6} />
    <path d="M-96 -560 Q-100 -620 0 -630 Q100 -620 96 -560 L96 -280 L-96 -280Z" fill="none" stroke={GOLD} strokeWidth={6} />
    <circle cx={0} cy={-470} r={44} fill="none" stroke={GOLD} strokeWidth={6} />
    <path d="M-26 -470 Q0 -506 26 -470 Q0 -434 -26 -470Z" fill={GOLD} />
    <path d="M-150 -300 L-150 -200 L150 -200 L150 -300 Q0 -320 -150 -300Z" fill={DO_D} stroke={LINE} strokeWidth={5} />
    <rect x={-160} y={-210} width={320} height={34} fill={GOLD} stroke={LINE} strokeWidth={4} />
    <path d="M-140 -176 L-130 0 M140 -176 L130 0" stroke={GOLD_D} strokeWidth={22} />
    <path d="M-150 -380 Q-190 -340 -150 -300 M150 -380 Q190 -340 150 -300" stroke={GOLD} strokeWidth={14} fill="none" />
  </g>
);

/** Mâm bồng chất tiền lễ */
const MamTien: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 0 L40 0 L24 -60 L-24 -60Z" fill={GOLD_D} stroke={LINE} strokeWidth={4} />
    <ellipse cx={0} cy={-62} rx={130} ry={22} fill={GOLD} stroke={LINE} strokeWidth={4} />
    <XapTien x={-50} y={-66} s={0.8} r={-4} />
    <XapTien x={50} y={-66} s={0.8} c="#C85A8A" r={3} />
    <XapTien x={0} y={-104} s={0.8} r={1} />
    <XapTien x={-20} y={-142} s={0.7} c="#C85A8A" r={-6} />
  </g>
);

/** Cờ ngũ hành dài treo dọc */
const CoNguHanh: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 560 }) => {
  const f = useCurrentFrame();
  const cols = ["#C0302A", "#E8C040", "#3A8A4A", "#F0F0F0", "#2A5AA0"];
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-4} y={-20} width={8} height={h + 40} fill="#5A3A20" />
      {cols.map((c, i) => (
        <path
          key={i}
          d={`M4 ${(i * h) / 5} l${46 + Math.sin(f / 18 + i) * 4} 0 l${Math.sin(f / 18 + i) * 6} ${h / 5} l-${46} 0Z`}
          fill={c}
          stroke={LINE}
          strokeWidth={2}
        />
      ))}
    </g>
  );
};

/* ---------- h1DienThay: điện phủ tư gia của thầy Khải (2019) ----------
 * Tường đỏ son, khám Tam tòa (ba pho), viền led chạy, hoành phi, ban thờ, ghế thầy giữa phải, mâm bồng tiền,
 * điện thoại trên chân ba càng đang LIVE, cờ ngũ hành, loa thùng, quạt cây, chiếu đỏ.
 * (thầy ngồi ghế: sit x≈0.64 y≈1500 size 520 · người quỳ trước mâm: kneel x≈0.3 y≈1800 size 600)
 * variants: dong (hàng người ngồi chờ phía trước, bóng lưng) · mophu (cung văn bên trái, mâm lễ tầng tầng, khói nhiều)
 *           vang (ban ngày vắng) · noLive (bỏ điện thoại phát trực tiếp, dùng cho chuyện năm 2004) */
export const H1DienThay: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dong = has("dong") || has("mophu");
  return (
    <g>
      <defs>
        <linearGradient id="h1dtWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5A0E0C" />
          <stop offset="100%" stopColor="#9A2A1E" />
        </linearGradient>
        <linearGradient id="h1dtFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8A2A20" />
          <stop offset="100%" stopColor="#4A120E" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#h1dtWall)" />
      {/* hoa văn tường: rồng mây vàng nhạt */}
      {[[150, 420], [930, 420], [150, 900], [930, 900]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} opacity={0.22}>
          <path d="M-70 0 Q-35 -40 0 0 Q35 40 70 0" stroke={GOLD} strokeWidth={8} fill="none" />
          <path d="M-50 30 Q-25 0 0 30 Q25 60 50 30" stroke={GOLD} strokeWidth={6} fill="none" />
        </g>
      ))}
      {/* hoành phi */}
      <g transform="translate(540 210)">
        <rect x={-300} y={-70} width={600} height={130} rx={10} fill={DO} stroke={LINE} strokeWidth={5} />
        <rect x={-284} y={-56} width={568} height={102} rx={6} fill="none" stroke={GOLD} strokeWidth={5} />
        {[-180, -60, 60, 180].map((dx) => (
          <g key={dx} transform={`translate(${dx} -6)`}>
            <circle r={28} fill="none" stroke={GOLD} strokeWidth={5} />
            <path d="M-15 0 Q0 -24 15 0 Q0 24 -15 0Z" fill={GOLD} />
          </g>
        ))}
      </g>
      {/* khám Tam tòa */}
      <g>
        <rect x={240} y={330} width={600} height={470} fill={DO_D} stroke={LINE} strokeWidth={6} />
        <rect x={260} y={350} width={560} height={430} fill="#4A0A08" />
        <rect x={270} y={740} width={540} height={40} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
        <rect x={440} y={700} width={200} height={40} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
        <Tuong x={370} y={742} s={0.85} c="#3E7A4E" />
        <Tuong x={710} y={742} s={0.85} c="#EDEFF2" />
        <Tuong x={540} y={702} s={1} c={DO} />
        <Glow x={540} y={580} r={340} k={0.7} />
        <path d="M240 330 L840 330 L840 430 Q690 380 540 470 Q390 380 240 430Z" fill={GOLD} stroke={LINE} strokeWidth={5} />
        <path d="M240 330 L240 800 M840 330 L840 800" stroke={GOLD} strokeWidth={14} />
        <LedChay d={[[232, 800], [232, 322], [848, 322], [848, 800]]} n={46} />
      </g>
      {/* ban thờ dưới khám: đỏ, đôi đèn, bát hương, lọ hoa */}
      <g>
        <rect x={180} y={820} width={720} height={260} fill={DO} stroke={LINE} strokeWidth={5} />
        <rect x={180} y={820} width={720} height={34} fill={GOLD} stroke={LINE} strokeWidth={3} />
        {[300, 780].map((x) => (
          <g key={x} transform={`translate(${x} 820)`}>
            <rect x={-10} y={-120} width={20} height={120} fill={GOLD} stroke={LINE} strokeWidth={3} />
            <path d={`M0 -126 q${-6 + Math.sin(f / 4 + x) * 2} -16 0 -30 q6 12 0 30`} fill="#FFC040" />
            <Glow x={0} y={-140} r={180} k={0.5} />
          </g>
        ))}
        <path d="M500 820 L580 820 L570 770 L510 770Z" fill="#C8A060" stroke={LINE} strokeWidth={3} />
        {[520, 540, 560].map((x, i) => <line key={x} x1={x} y1={770} x2={x + (i - 1) * 4} y2={690} stroke="#8A3A2A" strokeWidth={3} />)}
        {[400, 680].map((x) => (
          <g key={x} transform={`translate(${x} 820)`}>
            <path d="M-20 0 L20 0 L14 -50 L-14 -50Z" fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
            {[-26, 0, 26].map((dx) => <circle key={dx} cx={dx} cy={-70 - Math.abs(dx) / 3} r={16} fill="#E85A6A" stroke={LINE} strokeWidth={2} />)}
          </g>
        ))}
      </g>
      {/* khói hương bò ngang */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${540 + i * 10} 690 q${40 + Math.sin(f / 24 + i) * 30} -120 ${-20} -240 q${-40} -100 ${30} -220`}
          stroke="#E8DCD0"
          strokeWidth={14 - i * 3}
          fill="none"
          opacity={has("mophu") ? 0.35 : 0.2}
          style={{ filter: "blur(8px)" }}
        />
      ))}
      {/* cờ ngũ hành hai bên */}
      <CoNguHanh x={90} y={330} />
      <CoNguHanh x={990} y={330} />
      {/* sàn chiếu đỏ */}
      <rect x={0} y={1080} width={W} height={H - 1080} fill="url(#h1dtFloor)" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={1120 + i * 90} x2={W} y2={1120 + i * 90} stroke="#6A1A14" strokeWidth={3} opacity={0.6} />)}
      {/* loa thùng trái, quạt cây phải */}
      <g transform="translate(70 1120)">
        <rect x={-50} y={-180} width={100} height={180} rx={6} fill="#1E1E24" stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={-120} r={30} fill="#3A3A44" stroke={LINE} strokeWidth={3} />
        <circle cx={0} cy={-50} r={20} fill="#3A3A44" stroke={LINE} strokeWidth={3} />
      </g>
      <g transform="translate(1010 1140)">
        <line x1={0} y1={0} x2={0} y2={-260} stroke="#C8C8CC" strokeWidth={10} />
        <ellipse cx={0} cy={0} rx={50} ry={12} fill="#9A9AA0" />
        <circle cx={0} cy={-300} r={60} fill="#E0E8F0" stroke={LINE} strokeWidth={4} opacity={0.9} />
        <g transform={`translate(0 -300) rotate(${f * 24})`}>
          {[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-28} rx={14} ry={28} fill="#7AA8D0" transform={`rotate(${a})`} />)}
        </g>
      </g>
      {/* ghế thầy và mâm tiền */}
      <GheThay x={690} y={1520} s={0.9} />
      <MamTien x={430} y={1480} s={1.1} />
      {/* điện thoại phát trực tiếp */}
      {!has("noLive") && <DienThoaiLive x={880} y={1250} s={1} n={dong ? "3,2K" : "214"} />}
      {has("mophu") && (
        <g>
          {/* mâm lễ tầng tầng hai bên */}
          {[180, 900].map((x) => (
            <g key={x} transform={`translate(${x} 1260)`}>
              <rect x={-90} y={0} width={180} height={20} fill={GOLD} stroke={LINE} strokeWidth={3} />
              {[0, 1, 2].map((k) => (
                <g key={k}>
                  <rect x={-70 + k * 14} y={-40 - k * 40} width={140 - k * 28} height={40} fill={["#E85A2A", "#F0C040", "#C83060"][k]} stroke={LINE} strokeWidth={3} />
                </g>
              ))}
            </g>
          ))}
        </g>
      )}
      {/* hàng người ngồi chờ, bóng lưng, tiền cảnh */}
      {dong && (
        <g>
          {[[90, 1880], [250, 1900], [410, 1870], [690, 1900], [860, 1880], [1010, 1900]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`} opacity={0.92}>
              <ellipse cx={0} cy={-150} rx={52} ry={58} fill={["#1E1416", "#2A1A1C", "#1A1214"][i % 3]} />
              <path d="M-110 60 Q-100 -90 0 -96 Q100 -90 110 60Z" fill={["#3A2A3A", "#2A3A4A", "#4A2A2A", "#3A3A2A"][i % 4]} />
              {i % 2 === 0 && <rect x={18} y={-130} width={26} height={46} rx={4} fill="#14141A" stroke="#6A8AFF" strokeWidth={2} />}
            </g>
          ))}
        </g>
      )}
      <rect width={W} height={H} fill="#FF4020" opacity={0.05 + Math.sin(f / 12) * 0.015} style={{ mixBlendMode: "screen" }} />
    </g>
  );
};

/* ---------- h1VienPhoi: phòng bệnh viện Phổi tỉnh, sáu giường (2019) ----------
 * Tường xanh nhạt lở vôi, đèn tuýp, đèn trực xanh, cửa sổ chấn song, giường sắt sơn trắng chăn sọc xanh,
 * cây truyền dịch, tủ đầu giường (cặp lồng, phích), ghế nhựa đỏ. Giường chính ở tiền cảnh trái.
 * (nằm giường chính: lie x≈0.34 y≈1420 size 600 · ngồi ghế nhựa: sit x≈0.78 y≈1700 size 560 · ngồi cuối giường: sit x≈0.62 y≈1500 size 380)
 * variants: night (đèn trực xanh, giường xa có người nằm) · day · dent (đệm cuối giường lõm một chỗ tròn) */
export const H1VienPhoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const wall = night ? "#2E4A4C" : "#B8D4CC";
  const wallD = night ? "#1E3436" : "#9ABCB2";
  const flick = night ? 0.9 + (f % 97 < 3 ? -0.4 : 0) : 1;
  return (
    <g>
      <defs>
        <linearGradient id="h1vpWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={wallD} />
          <stop offset="100%" stopColor={wall} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#h1vpWall)" />
      {/* chân tường sơn xanh đậm */}
      <rect x={0} y={880} width={W} height={160} fill={night ? "#1A2E30" : "#7AA89A"} />
      {/* vôi lở */}
      {[[200, 380], [860, 560], [520, 300]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={60} ry={30} fill={night ? "#3A5A5A" : "#D8E8E0"} opacity={0.6} />)}
      {/* cửa sổ chấn song, đêm: đèn đường vàng */}
      <g transform="translate(700 250)">
        <rect x={0} y={0} width={300} height={380} fill={night ? "#101C30" : "#D8ECF4"} stroke={LINE} strokeWidth={6} />
        {night && <circle cx={220} cy={90} r={40} fill="#F0C060" opacity={0.6} />}
        {night && <Glow x={220} y={90} r={200} k={0.4} />}
        {!night && <path d="M0 260 Q100 220 300 250 L300 380 L0 380Z" fill="#8AB07A" />}
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={20 + i * 50} y={0} width={10} height={380} fill="#5A6A6A" />)}
        <rect x={0} y={180} width={300} height={10} fill="#5A6A6A" />
      </g>
      {/* đèn tuýp trên trần */}
      <rect x={260} y={110} width={360} height={26} rx={12} fill={night ? "#5A7A7A" : "#F8FFFF"} stroke={LINE} strokeWidth={3} />
      {/* đèn trực xanh trên cửa */}
      {night && (
        <g>
          <rect x={90} y={200} width={90} height={40} rx={6} fill="#40E0A0" opacity={flick} />
          <circle cx={135} cy={220} r={260} fill="#40E0A0" opacity={0.08 * flick} />
        </g>
      )}
      {/* giường xa (hàng trong): hai giường, người nằm trùm chăn */}
      {[[230, 930], [560, 930]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(0.55)`}>
          <rect x={-200} y={-40} width={400} height={60} fill="#DDE4E4" stroke={LINE} strokeWidth={6} />
          <rect x={-200} y={-80} width={400} height={50} fill={i ? "#4A6A9A" : "#6A8AB0"} stroke={LINE} strokeWidth={5} />
          {night && <path d="M-160 -80 Q-60 -150 80 -90 L80 -80Z" fill={i ? "#3A5A8A" : "#5A7AA0"} stroke={LINE} strokeWidth={4} />}
          <path d="M-200 20 L-200 160 M200 20 L200 160" stroke="#E8ECEC" strokeWidth={12} />
          <path d="M-210 -40 L-210 -170 L-170 -170 L-170 -40" stroke="#E8ECEC" strokeWidth={10} fill="none" />
        </g>
      ))}
      {/* sàn gạch hoa */}
      <rect x={0} y={1040} width={W} height={H - 1040} fill={night ? "#2A3436" : "#C8C8BC"} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1080 + i * 110} x2={W} y2={1080 + i * 110} stroke={night ? "#1E2628" : "#A8A89C"} strokeWidth={3} />)}
      {Array.from({ length: 7 }).map((_, i) => <line key={`v${i}`} x1={i * 180} y1={1040} x2={i * 220 - 120} y2={H} stroke={night ? "#1E2628" : "#A8A89C"} strokeWidth={3} />)}
      {/* cây truyền dịch */}
      <g transform="translate(110 1500)">
        <line x1={0} y1={0} x2={0} y2={-760} stroke="#C8CCCC" strokeWidth={8} />
        <path d="M-50 -740 L50 -740" stroke="#C8CCCC" strokeWidth={6} />
        <rect x={10} y={-730} width={50} height={90} rx={10} fill="#E8F4FF" opacity={0.8} stroke={LINE} strokeWidth={3} />
        <path d="M35 -640 Q40 -400 140 -230" stroke="#E8F4FF" strokeWidth={3} fill="none" opacity={0.7} />
        <path d="M-40 0 L40 0" stroke="#8A8A8A" strokeWidth={8} />
      </g>
      {/* giường chính tiền cảnh: khung sắt trắng, đệm, chăn sọc */}
      <g transform="translate(400 1500)">
        <path d="M-330 -330 L-330 60 M330 -200 L330 60" stroke="#E8ECEC" strokeWidth={18} />
        <path d="M-330 -330 Q-330 -380 -280 -380 L-250 -380 Q-200 -380 -200 -330 L-200 -180" stroke="#E8ECEC" strokeWidth={14} fill="none" />
        <rect x={-340} y={-190} width={680} height={70} fill="#E8EEEE" stroke={LINE} strokeWidth={6} />
        <rect x={-330} y={-240} width={660} height={60} rx={10} fill="#F0F2F0" stroke={LINE} strokeWidth={5} />
        {has("dent") && (
          <g>
            <ellipse cx={210} cy={-236} rx={70} ry={14} fill="#B8C0C0" />
            <ellipse cx={210} cy={-240} rx={50} ry={8} fill="#98A2A2" />
          </g>
        )}
        <rect x={-310} y={-120} width={620} height={20} fill="#C8D0D0" />
        <rect x={-320} y={-100} width={20} height={150} fill="#C8D0D0" />
        <rect x={300} y={-100} width={20} height={150} fill="#C8D0D0" />
        {/* gối */}
        <rect x={-320} y={-290} width={150} height={56} rx={24} fill="#F4F4EE" stroke={LINE} strokeWidth={4} />
      </g>
      {/* tủ đầu giường: cặp lồng, phích, cốc */}
      <g transform="translate(940 1580)">
        <rect x={-90} y={-260} width={180} height={260} fill="#C8D0CC" stroke={LINE} strokeWidth={5} />
        <rect x={-80} y={-170} width={160} height={70} fill="#B0BAB6" stroke={LINE} strokeWidth={3} />
        <rect x={-60} y={-340} width={46} height={80} rx={8} fill="#C83A3A" stroke={LINE} strokeWidth={3} />
        <g transform="translate(30 -260)">
          <rect x={-26} y={-70} width={52} height={70} rx={6} fill="#C8CCD0" stroke={LINE} strokeWidth={3} />
          <rect x={-26} y={-90} width={52} height={20} rx={4} fill="#A8ACB0" stroke={LINE} strokeWidth={3} />
          <path d="M-20 -90 Q0 -120 20 -90" stroke={LINE} strokeWidth={4} fill="none" />
        </g>
      </g>
      {/* ghế nhựa đỏ cạnh giường (người ngồi gục: sit x≈0.8 y≈1720) */}
      <g transform="translate(860 1730)">
        <path d="M-80 -250 Q-80 -300 0 -300 Q80 -300 80 -250 L76 -140 L-76 -140Z" fill="#C8302A" stroke={LINE} strokeWidth={5} />
        <rect x={-96} y={-150} width={192} height={30} rx={8} fill="#D8382E" stroke={LINE} strokeWidth={5} />
        <path d="M-86 -120 L-100 0 M86 -120 L100 0 M-60 -120 L-50 0 M60 -120 L50 0" stroke="#A82820" strokeWidth={12} />
      </g>
      {night && <rect width={W} height={H} fill="#0A2A3A" opacity={0.28} />}
    </g>
  );
};

/* ---------- h1DenLang: đền Mẫu nhỏ của làng ----------
 * Mái ngói rêu, khám nhỏ ba pho, ban thờ gỗ, cây đại ngoài hiên.
 * variants: day (chiều thường, bà Tâm quét sân) · mo (giấc mơ: gian đền rực ánh nến đỏ, khói hương dày, Mẫu Liễu Hạnh ngồi giữa,
 *           cửa sau mở ra vùng sáng trắng; người cúi lạy giữa gian: kneel x≈0.5 y≈1780 size 380, quay lưng) */
export const H1DenLang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const mo = has("mo");
  const appear = mo ? interpolate(f, [0, 45], [0.6, 1], { extrapolateRight: "clamp" }) : 0;
  const he = has("he"); // hé: đền chưa ai thắp nến mà khám hắt ánh đỏ, khói trầm mỏng (Mẫu báo trước, bản 2 cảnh 30)
  const heA = he ? interpolate(f, [10, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <g>
      <defs>
        <radialGradient id="h1dlMo" cx="50%" cy="45%" r="70%">
          <stop offset="0%" stopColor="#FFD8A0" stopOpacity={0.9} />
          <stop offset="35%" stopColor="#E86A3A" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#3A0A08" stopOpacity={1} />
        </radialGradient>
        <radialGradient id="h1dlDoor" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#FFF4D8" />
          <stop offset="100%" stopColor="#FFE0A0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={mo ? "url(#h1dlMo)" : "#C8A880"} />
      {/* kèo gỗ, câu đầu */}
      <rect x={0} y={0} width={W} height={120} fill={mo ? "#2A0A08" : "#5A3A24"} />
      {[100, 540, 980].map((x) => <rect key={x} x={x - 20} y={0} width={40} height={1100} fill={mo ? "#5A140E" : "#6A2A1A"} stroke={LINE} strokeWidth={4} />)}
      <rect x={0} y={120} width={W} height={40} fill={mo ? "#4A100C" : "#7A3A22"} stroke={LINE} strokeWidth={4} />
      {/* cửa sau mở ra vùng sáng (chỉ trong mơ) */}
      {mo && (
        <g opacity={appear}>
          <rect x={720} y={420} width={200} height={620} fill="url(#h1dlDoor)" />
          <circle cx={820} cy={730} r={300} fill="#FFF4D8" opacity={0.18} />
        </g>
      )}
      {/* khám nhỏ (thường) hoặc Mẫu ngồi giữa (mơ) */}
      {!mo ? (
        <g>
          <rect x={330} y={420} width={420} height={380} fill={DO_D} stroke={LINE} strokeWidth={5} />
          <rect x={346} y={436} width={388} height={350} fill="#4A0A08" />
          <Tuong x={430} y={760} s={0.7} c="#3E7A4E" />
          <Tuong x={650} y={760} s={0.7} c="#EDEFF2" />
          <Tuong x={540} y={760} s={0.82} c={DO} />
          <path d="M330 420 L750 420 L750 490 Q645 455 540 520 Q435 455 330 490Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
          {he && (
            <g opacity={heA}>
              <rect x={0} y={0} width={W} height={H} fill="#3A0806" opacity={0.35} />
              <Glow x={540} y={620} r={700} k={1} />
              <Glow x={540} y={1300} r={520} k={0.6 + Math.sin(f / 18) * 0.1} />
              <rect x={330} y={420} width={420} height={380} fill="#FF3A1A" opacity={0.45} />
              {[0, 1, 2].map((i) => (
                <ellipse key={i} cx={540 + Math.sin(f / 26 + i * 2) * 60} cy={560 - ((f * 0.8 + i * 90) % 300)} rx={120} ry={34}
                  fill="#F4D8C8" opacity={0.12} style={{ filter: "blur(14px)" }} />
              ))}
            </g>
          )}
        </g>
      ) : (
        <g opacity={appear}>
          <Glow x={540} y={900} r={620} k={0.9} />
          <MauLieuHanh x={520} y={1330} s={0.78} reach={false} />
        </g>
      )}
      {/* ban thờ gỗ, đôi nến (mơ: không có ban, chỉ hai cây nến lớn hai bên Mẫu) */}
      <g>
        {!mo && <rect x={250} y={1100} width={580} height={40} fill="#6A3A22" stroke={LINE} strokeWidth={4} />}
        {!mo && <rect x={270} y={1140} width={540} height={200} fill={DO} stroke={LINE} strokeWidth={4} />}
        {(mo ? [170, 870] : [300, 780]).map((x) => (
          <g key={x} transform={`translate(${x} ${mo ? 1340 : 1100})`}>
            {mo && <rect x={-14} y={-200} width={28} height={200} fill={GOLD_D} stroke={LINE} strokeWidth={3} />}
            <rect x={-8} y={mo ? -290 : -90} width={16} height={90} fill={mo ? "#F4ECD8" : GOLD} stroke={LINE} strokeWidth={3} />
            {!he && <path d={`M0 ${mo ? -296 : -96} q${-5 + Math.sin(f / 4 + x) * 2} -14 0 -26 q5 10 0 26`} fill="#FFC040" />}
            {!he && <Glow x={0} y={mo ? -308 : -108} r={mo ? 260 : 140} k={0.6} />}
          </g>
        ))}
      </g>
      {/* khói hương dày (mơ) */}
      {mo &&
        [0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx={200 + i * 180 + Math.sin(f / 30 + i) * 30}
            cy={1500 - i * 40}
            rx={260}
            ry={70}
            fill="#F4D8C8"
            opacity={0.14}
            style={{ filter: "blur(18px)" }}
          />
        ))}
      {/* nền gạch đỏ */}
      <rect x={0} y={1340} width={W} height={H - 1340} fill={mo ? "#3A0E0A" : "#9A5A3A"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1400 + i * 100} x2={W} y2={1400 + i * 100} stroke={mo ? "#2A0806" : "#7A4228"} strokeWidth={3} />)}
      {/* hoa đại rơi */}
      {mo &&
        Array.from({ length: 8 }).map((_, i) => {
          const y = ((f * (1.6 + (i % 3) * 0.4) + i * 240) % 1900) - 40;
          return <circle key={i} cx={120 + i * 120 + Math.sin(f / 20 + i) * 30} cy={y} r={9} fill="#FFF8EC" opacity={0.75} />;
        })}
    </g>
  );
};


/* ---------- h1Bep: bếp nhà mái bằng 2019 ----------
 * Bếp ga hai lò, chạn bát gỗ có lưới, trên NÓC CHẠN một bát hương nhỏ không ảnh, không tên; xoong nồi treo, cửa sổ nhỏ.
 * (đứng thắp hương trước chạn: x≈0.5 y≈1760 size 620, back) · variants: night (bóng đèn vàng, hương cháy) */
export const H1Bep: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#3A3228" : "#C8B898"} />
      <rect x={0} y={0} width={W} height={1180} fill={night ? "#4A3E30" : "#D8C8A4"} />
      {/* vết ám khói */}
      <ellipse cx={240} cy={500} rx={260} ry={200} fill="#2A2018" opacity={0.25} />
      {/* cửa sổ nhỏ */}
      <g transform="translate(110 300)">
        <rect width={180} height={220} fill={night ? "#101828" : "#C8E0E8"} stroke={LINE} strokeWidth={5} />
        {[45, 90, 135].map((x) => <rect key={x} x={x - 5} y={0} width={10} height={220} fill="#5A4A3A" />)}
      </g>
      {/* bóng đèn treo */}
      <line x1={540} y1={0} x2={540} y2={160} stroke="#2A2420" strokeWidth={4} />
      <circle cx={540} cy={180} r={26} fill={night ? "#FFE8A0" : "#F0F0E8"} stroke={LINE} strokeWidth={3} />
      {night && <Glow x={540} y={200} r={620} k={0.7} />}
      {/* bếp ga trên bệ gạch men */}
      <rect x={40} y={980} width={420} height={200} fill="#E8E4DC" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={40 + i * 84} y1={980} x2={40 + i * 84} y2={1180} stroke="#B8B4AC" strokeWidth={3} />)}
      <rect x={90} y={940} width={320} height={40} rx={6} fill="#2A2A30" stroke={LINE} strokeWidth={4} />
      <ellipse cx={170} cy={930} rx={60} ry={14} fill="#4A4A50" />
      <path d="M200 900 L300 900 L290 830 L210 830Z" fill="#9A9AA0" stroke={LINE} strokeWidth={4} />
      {/* xoong treo tường */}
      {[[120, 700], [220, 720], [330, 690]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={44 - i * 6} fill="#A8A8B0" stroke={LINE} strokeWidth={4} />
          <line x1={x} y1={y - 44 + i * 6} x2={x} y2={y - 90} stroke="#5A5A60" strokeWidth={6} />
        </g>
      ))}
      {/* chạn bát gỗ (giữa phải) */}
      <g transform="translate(700 1180)">
        <rect x={-200} y={-620} width={400} height={620} fill="#7A5232" stroke={LINE} strokeWidth={6} />
        <rect x={-180} y={-600} width={360} height={260} fill="#3A2A1E" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-180 + i * 45} y1={-600} x2={-180 + i * 45} y2={-340} stroke="#9A8A6A" strokeWidth={2} opacity={0.7} />)}
        {Array.from({ length: 6 }).map((_, i) => <line key={`h${i}`} x1={-180} y1={-600 + i * 52} x2={180} y2={-600 + i * 52} stroke="#9A8A6A" strokeWidth={2} opacity={0.7} />)}
        <rect x={-180} y={-320} width={360} height={290} fill="#6A4628" stroke={LINE} strokeWidth={4} />
        <circle cx={-20} cy={-175} r={8} fill={GOLD} />
        <circle cx={20} cy={-175} r={8} fill={GOLD} />
        {/* nóc chạn: bát hương nhỏ không ảnh */}
        <rect x={-210} y={-640} width={420} height={24} fill="#5A3A22" stroke={LINE} strokeWidth={4} />
        <g transform="translate(0 -640)">
          <path d="M-46 0 L46 0 L38 -56 L-38 -56Z" fill="#E8E0CC" stroke={LINE} strokeWidth={4} />
          <path d="M-30 -28 Q0 -40 30 -28" stroke="#3A6AA0" strokeWidth={4} fill="none" />
          {[-12, 0, 12].map((dx) => (
            <g key={dx}>
              <line x1={dx} y1={-56} x2={dx + dx / 3} y2={night ? -150 : -110} stroke="#B84A2A" strokeWidth={4} />
              {night && <circle cx={dx + dx / 3} cy={-152} r={4} fill="#FF6A2A" />}
            </g>
          ))}
          {night && (
            <path d={`M0 -150 q${20 + Math.sin(f / 20) * 20} -80 -10 -180 q-30 -80 20 -160`} stroke="#E8DCD0" strokeWidth={8} fill="none" opacity={0.35} style={{ filter: "blur(5px)" }} />
          )}
        </g>
      </g>
      {/* nền gạch đỏ */}
      <rect x={0} y={1180} width={W} height={H - 1180} fill={night ? "#4A2A20" : "#A85A3A"} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1240 + i * 100} x2={W} y2={1240 + i * 100} stroke="#6A3A24" strokeWidth={3} />)}
      {night && <rect width={W} height={H} fill="#1A1008" opacity={0.25} />}
    </g>
  );
};

/* ---------- h1CongLanh: cổng gạch nhà chị Lành ở làng cũ, cánh cổng sắt khép, khóa ----------
 * Trụ gạch, mái ngói nhỏ trên cổng, cánh sắt sơn xanh có khe nhìn vào, bụi râm bụt, đường bê tông nắng.
 * (quỳ ngoài cổng: kneel x≈0.5 y≈1820 size 600, back · người sau khe cổng: actor nhỏ x≈0.5 y≈1250 size 420 — vẽ trước cánh cổng nên bị che, chỉ lộ đầu qua khe) */
export const H1CongLanh: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#BFD8E8" />
      <ellipse cx={860} cy={180} rx={100} ry={100} fill="#FFF4C8" opacity={0.7} />
      {/* nhà ngói phía sau */}
      <path d="M80 700 L540 520 L1000 700Z" fill="#A8402A" stroke={LINE} strokeWidth={5} />
      <rect x={140} y={700} width={800} height={360} fill="#E8D8A8" stroke={LINE} strokeWidth={5} />
      {/* tường rào */}
      <rect x={0} y={900} width={W} height={380} fill="#B8A890" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 90} y1={900} x2={i * 90} y2={1280} stroke="#9A8A70" strokeWidth={2} />)}
      {/* râm bụt */}
      {[[60, 880], [140, 860], [960, 870], [1040, 890]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={70} fill="#3A7A3A" />
          <circle cx={x + 20} cy={y - 20} r={10} fill="#E0302A" />
          <circle cx={x - 30} cy={y + 10} r={9} fill="#E0302A" />
        </g>
      ))}
      {/* trụ cổng + mái ngói */}
      <rect x={250} y={700} width={90} height={600} fill="#A86A4A" stroke={LINE} strokeWidth={5} />
      <rect x={740} y={700} width={90} height={600} fill="#A86A4A" stroke={LINE} strokeWidth={5} />
      <path d="M220 700 L540 600 L860 700 L860 740 L220 740Z" fill="#9A3A24" stroke={LINE} strokeWidth={5} />
      {/* cánh cổng sắt xanh khép, khe giữa */}
      <rect x={340} y={760} width={196} height={540} fill="#3A6A6A" stroke={LINE} strokeWidth={5} />
      <rect x={544} y={760} width={196} height={540} fill="#3A6A6A" stroke={LINE} strokeWidth={5} />
      <rect x={536} y={760} width={8} height={540} fill="#101810" />
      {[820, 960, 1100, 1240].map((y) => (
        <g key={y}>
          <line x1={340} y1={y} x2={536} y2={y} stroke="#2A5050" strokeWidth={6} />
          <line x1={544} y1={y} x2={740} y2={y} stroke="#2A5050" strokeWidth={6} />
        </g>
      ))}
      {/* ổ khóa */}
      <rect x={520} y={1020} width={40} height={50} rx={6} fill="#C8A040" stroke={LINE} strokeWidth={3} />
      <path d="M528 1020 Q540 990 552 1020" stroke="#8A8A8A" strokeWidth={6} fill="none" />
      {/* đường bê tông nắng */}
      <rect x={0} y={1300} width={W} height={H - 1300} fill="#C8C0B0" />
      <path d="M0 1300 L1080 1300" stroke="#9A9284" strokeWidth={6} />
      <rect width={W} height={H} fill="#FFE0A0" opacity={0.06 + Math.sin(f / 40) * 0.01} />
    </g>
  );
};

/* ---------- h1CongAn: trụ sở công an huyện ----------
 * Nhà hai tầng sơn vàng, biển "CÔNG AN HUYỆN", quốc huy đỏ sao vàng, cột cờ, sân xi măng, xe ô tô biển xanh.
 * (đứng sân: y≈1760 size 560) */
export const H1CongAn: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#C8DCEA" />
      <rect x={80} y={520} width={920} height={720} fill="#E8C860" stroke={LINE} strokeWidth={6} />
      <path d="M60 520 L1020 520 L1000 470 L80 470Z" fill="#B8402A" stroke={LINE} strokeWidth={5} />
      <rect x={220} y={560} width={640} height={90} fill="#B8241E" stroke={LINE} strokeWidth={4} />
      <text x={540} y={622} fontSize={52} fontWeight={800} textAnchor="middle" fill="#F8E080" fontFamily="sans-serif">CÔNG AN HUYỆN</text>
      <circle cx={540} cy={420} r={54} fill="#C8241E" stroke={GOLD} strokeWidth={8} />
      <path d="M540 384 L551 410 L578 410 L556 426 L564 452 L540 436 L516 452 L524 426 L502 410 L529 410Z" fill="#F8E040" />
      {[0, 1].map((r) => [0, 1, 2, 3].map((c) => (
        <rect key={`${r}${c}`} x={150 + c * 220} y={700 + r * 260} width={120} height={160} fill="#7A9AB0" stroke={LINE} strokeWidth={4} />
      )))}
      <rect x={480} y={1000} width={120} height={240} fill="#5A4030" stroke={LINE} strokeWidth={4} />
      {/* cột cờ */}
      <line x1={980} y1={1300} x2={980} y2={240} stroke="#9A9A9A" strokeWidth={10} />
      <path d={`M980 250 l${150 + Math.sin(f / 10) * 8} ${10 + Math.sin(f / 8) * 6} l${-4} 90 l-${146} -10Z`} fill="#D8241E" />
      <path d="M1040 286 l6 14 l15 0 l-12 9 l5 15 l-14 -9 l-14 9 l5 -15 l-12 -9 l15 0Z" fill="#F8E040" />
      <rect x={0} y={1240} width={W} height={H - 1240} fill="#B8B4AC" />
      {/* xe ô tô */}
      <g transform="translate(220 1420)">
        <rect x={-150} y={-90} width={300} height={90} rx={20} fill="#E8ECEC" stroke={LINE} strokeWidth={5} />
        <path d="M-90 -90 L-60 -150 L60 -150 L90 -90Z" fill="#A8C8E0" stroke={LINE} strokeWidth={5} />
        <circle cx={-90} cy={0} r={30} fill="#2A2A30" />
        <circle cx={90} cy={0} r={30} fill="#2A2A30" />
        <rect x={-36} y={-40} width={72} height={24} fill="#3A6AC0" />
      </g>
    </g>
  );
};

/** Chậu men trắng, vệt đỏ */
const ChauMau: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#8A9AA0" />
    <rect x={0} y={1100} width={W} height={H - 1100} fill="#6A7A80" />
    <g transform="translate(540 1100)">
      <ellipse cx={0} cy={0} rx={420} ry={150} fill="#F0F0EA" stroke={LINE} strokeWidth={8} />
      <ellipse cx={0} cy={10} rx={360} ry={110} fill="#C8D8DC" />
      <ellipse cx={0} cy={10} rx={360} ry={110} fill="#B8C8CC" opacity={0.5} />
      <path d="M-120 -10 Q-60 30 20 10 Q80 -6 120 30" stroke="#A81818" strokeWidth={14} fill="none" opacity={0.85} />
      <circle cx={60} cy={50} r={14} fill="#A81818" opacity={0.8} />
      <circle cx={-80} cy={40} r={8} fill="#A81818" opacity={0.7} />
      <path d="M-420 0 Q-420 140 0 160 Q420 140 420 0" fill="#E8E8E0" stroke={LINE} strokeWidth={6} />
      <path d="M-400 30 Q0 90 400 30" stroke="#2A5A9A" strokeWidth={8} fill="none" />
    </g>
  </g>
);

/* ---------- cận cảnh ---------- */
/** Áo cộc xanh in hình con vịt vàng (áo thằng Cún) */
const AoConVit: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#1A2628" />
    <Glow x={540} y={900} r={700} k={0.35} />
    <g transform="translate(540 980) scale(2.2)">
      <path d="M-120 -160 L-60 -190 Q0 -170 60 -190 L120 -160 L160 -90 L110 -70 L100 -100 L100 150 L-100 150 L-100 -100 L-110 -70 L-160 -90Z" fill="#4A8AC0" stroke={LINE} strokeWidth={4} />
      <path d="M-60 -190 Q0 -150 60 -190" stroke="#2A5A8A" strokeWidth={5} fill="none" />
      <ellipse cx={0} cy={20} rx={46} ry={34} fill="#F0C830" stroke={LINE} strokeWidth={3} />
      <circle cx={30} cy={-18} r={24} fill="#F0C830" stroke={LINE} strokeWidth={3} />
      <path d="M50 -18 L72 -12 L50 -6Z" fill="#E87A20" stroke={LINE} strokeWidth={2} />
      <circle cx={36} cy={-24} r={4} fill={LINE} />
    </g>
  </g>
);

const CLOSEUP_H1_LIST: Record<string, [string, React.FC]> = {
  h1AoConVit: ["áo cộc xanh in con vịt vàng", AoConVit],
  h1ChauMau: ["chậu men trắng có vệt máu đỏ", ChauMau],
};
export const CLOSEUP_H1 = Object.keys(CLOSEUP_H1_LIST);
export const CLOSEUP_H1_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_H1_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupH1: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_H1_LIST[item]?.[1];
  return C ? <C /> : null;
};
