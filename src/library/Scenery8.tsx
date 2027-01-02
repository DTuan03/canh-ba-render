import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Candle, H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { TrongDenDem } from "./Scenery7";

/* Bối cảnh tập "Ghế đồng thầy" (Nam Định 1993). Theo luật hình docs/DINH-HUONG-KENH.md mục 02:
 * ba lớp (tiền cảnh · trung cảnh · hậu cảnh), nhiều đồ vật đúng thời, ánh sáng có nguồn, chuyển động nhỏ. */

const FONT = "-apple-system, Helvetica, Arial";
const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/** Quạt trần quay. */
const CeilingFan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const a = (f * 22) % 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1={0} y1={-y / s} x2={0} y2={0} stroke="#3A3530" strokeWidth={5} />
      <ellipse cx={0} cy={6} rx={34} ry={14} fill="#6E7A70" stroke={LINE} strokeWidth={3} />
      {[0, 120, 240].map((d) => (
        <ellipse key={d} cx={0} cy={0} rx={150} ry={16} fill="#8A948A" opacity={0.55} transform={`rotate(${a + d}) translate(80 0)`} />
      ))}
    </g>
  );
};

/** Bụi lơ lửng trong vệt nắng. */
const Dust: React.FC<{ x0: number; x1: number; y0: number; y1: number; n?: number; c?: string }> = ({ x0, x1, y0, y1, n = 26, c = "#FFF4D0" }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + ((i * 97 + f * (0.3 + (i % 3) * 0.2)) % (x1 - x0));
        const y = y0 + ((i * 61 + Math.sin(f / 30 + i) * 20) % (y1 - y0));
        return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill={c} opacity={0.35 + (i % 4) * 0.1} />;
      })}
    </g>
  );
};

/** Ảnh cưới khung gỗ (đôi uyên ương kiểu ảnh viện những năm 90, nền xanh mây). */
const WeddingPhoto: React.FC<{ x: number; y: number; w: number; h: number; tint?: string }> = ({ x, y, w, h, tint = "#9FC3D8" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-8} y={-8} width={w + 16} height={h + 16} fill="#7A4E2C" stroke={LINE} strokeWidth={4} />
    <rect width={w} height={h} fill={tint} />
    <ellipse cx={w * 0.3} cy={h * 0.3} rx={w * 0.25} ry={h * 0.08} fill="#E8F2F6" opacity={0.7} />
    {/* chú rể áo vest, cô dâu váy trắng có voan */}
    <circle cx={w * 0.4} cy={h * 0.42} r={w * 0.09} fill="#E6BE96" />
    <path d={`M${w * 0.26} ${h} L${w * 0.3} ${h * 0.55} Q${w * 0.4} ${h * 0.5} ${w * 0.5} ${h * 0.55} L${w * 0.54} ${h}Z`} fill="#2E3446" />
    <circle cx={w * 0.62} cy={h * 0.46} r={w * 0.085} fill="#EFCBA6" />
    <path d={`M${w * 0.5} ${h * 0.38} Q${w * 0.62} ${h * 0.32} ${w * 0.74} ${h * 0.4} L${w * 0.86} ${h} L${w * 0.44} ${h}Z`} fill="#FBFBF6" opacity={0.92} />
    <circle cx={w * 0.58} cy={h * 0.78} r={w * 0.05} fill="#E05A6A" />
  </g>
);

/** Máy ảnh Zenit trên chân ba càng. */
const Tripod: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-90, 0, 90].map((dx) => <line key={dx} x1={0} y1={0} x2={dx} y2={420} stroke="#2E2A28" strokeWidth={10} />)}
    <rect x={-80} y={-90} width={160} height={90} rx={10} fill="#2A2A2E" stroke={LINE} strokeWidth={4} />
    <rect x={-80} y={-90} width={160} height={24} fill="#B9B9B4" />
    <circle cx={0} cy={-40} r={36} fill="#1A1A1E" stroke="#8A8A8A" strokeWidth={6} />
    <circle cx={0} cy={-40} r={16} fill="#3E5A7A" />
    <rect x={40} y={-110} width={26} height={22} fill="#B9B9B4" stroke={LINE} strokeWidth={2} />
    <text x={-60} y={-72} fontFamily={FONT} fontWeight={900} fontSize={14} fill="#2A2A2E">ZENIT</text>
  </g>
);

/** Đèn chụp (dù phản quang) trên chân. */
const StudioLight: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={520} stroke="#2E2A28" strokeWidth={8} />
    {[-70, 70].map((dx) => <line key={dx} x1={0} y1={500} x2={dx} y2={560} stroke="#2E2A28" strokeWidth={8} />)}
    <path d="M-150 -60 Q0 -190 150 -60 L0 30Z" fill="#E8E6E0" stroke={LINE} strokeWidth={4} />
    {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={30} x2={-150 + i * 50} y2={-60 - Math.sin((i / 6) * Math.PI) * 80} stroke="#B9B6AE" strokeWidth={2} />)}
    {on && <ellipse cx={0} cy={60} rx={260} ry={200} fill="#FFF6D8" opacity={0.18} />}
  </g>
);

/** Tiệm ảnh ở chợ Rồng (1993): phông mây xanh, ảnh cưới treo kín tường, đèn chụp, máy Zenit, tủ kính, quầy gỗ, cửa nhìn ra chợ.
 *  variant: night (đêm, đèn dầu) · envelope (phong bì trên quầy) · gold (hai chỉ vàng gói giấy hồng) */
export const TiemAnh: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const flick = 0.85 + Math.sin(f / 3) * 0.08 + Math.sin(f / 7) * 0.05;
  return (
    <g>
      {/* tường vôi vàng, chân tường xanh */}
      <rect width={W} height={H} fill="#E6CF96" />
      <rect y={1060} width={W} height={260} fill="#6E9A8A" />
      <rect y={1052} width={W} height={10} fill="#4E7A6A" />
      {/* cửa ra chợ bên trái: nắng, người qua lại */}
      <rect x={0} y={330} width={250} height={990} fill={night ? "#1A2440" : "#FFF1C8"} stroke={LINE} strokeWidth={6} />
      {!night && (
        <g>
          <rect x={0} y={900} width={250} height={420} fill="#C9B07A" />
          {[40, 150].map((x, i) => (
            <g key={x} transform={`translate(${x + ((f * (i ? -1.2 : 1)) % 300)} 960)`} opacity={0.75}>
              <path d="M-38 -40 L0 -70 L38 -40Z" fill="#E8D9A0" stroke={LINE} strokeWidth={3} />
              <rect x={-18} y={-40} width={36} height={110} fill={i ? "#8A6A9A" : "#5E7A9A"} />
            </g>
          ))}
          <path d="M250 330 L560 1320 L250 1320Z" fill="#FFF4D0" opacity={0.28} />
          <Dust x0={250} x1={560} y0={500} y1={1300} />
        </g>
      )}
      {[330, 660, 990].map((y) => <rect key={y} x={0} y={y} width={250} height={8} fill="#7A4E2C" opacity={0.6} />)}
      {/* biển hiệu chữ đỏ treo trên cửa */}
      <rect x={20} y={240} width={420} height={80} fill="#B8322C" stroke={LINE} strokeWidth={4} />
      <text x={230} y={294} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#FFE9A8">ẢNH DUY · ẢNH CƯỚI</text>
      {/* phông chụp mây xanh, cuộn trên cao */}
      <rect x={560} y={210} width={500} height={850} fill="#7FA8C9" />
      {[[700, 380, 120], [900, 520, 140], [680, 720, 110], [960, 860, 120]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.45} fill="#E8F2F8" opacity={0.65} />
      ))}
      <rect x={540} y={190} width={540} height={34} rx={14} fill="#8A6A4A" stroke={LINE} strokeWidth={4} />
      {/* ảnh cưới treo kín tường */}
      <WeddingPhoto x={290} y={380} w={220} h={290} />
      <WeddingPhoto x={300} y={720} w={180} h={230} tint="#E8C8D8" />
      {/* lịch tờ 1993 */}
      <g transform="translate(300 990)">
        <rect width={140} height={50} fill="#B8322C" stroke={LINE} strokeWidth={3} />
        <rect y={50} width={140} height={120} fill="#FBF6EA" stroke={LINE} strokeWidth={3} />
        <text x={70} y={36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#FFE9A8">1993</text>
        <text x={70} y={140} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={76} fill="#B8322C">12</text>
      </g>
      {/* đèn chụp hai bên, máy ảnh trên chân */}
      <StudioLight x={980} y={560} s={0.8} on={!night} />
      <Tripod x={760} y={1040} s={0.75} />
      {/* ghế đẩu chụp ảnh trước phông */}
      <rect x={830} y={1180} width={140} height={26} fill="#7A4E2C" stroke={LINE} strokeWidth={3} />
      {[845, 945].map((x) => <rect key={x} x={x} y={1206} width={14} height={110} fill="#5A3A22" />)}
      {/* sàn gạch hoa */}
      <rect y={1320} width={W} height={H - 1320} fill="#C9A57A" />
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={i}>
          <line x1={0} y1={1320 + i * 62} x2={W} y2={1320 + i * 62} stroke="#A9855A" strokeWidth={3} />
          <line x1={i * 120} y1={1320} x2={i * 120 - 60} y2={H} stroke="#A9855A" strokeWidth={3} />
        </g>
      ))}
      {/* tiền cảnh: quầy gỗ có tủ kính, máy ảnh, cuộn phim, sổ */}
      <rect x={-20} y={1420} width={760} height={500} fill="#7A4E2C" stroke={LINE} strokeWidth={6} />
      <rect x={20} y={1470} width={680} height={190} fill="#BFD8E0" opacity={0.55} stroke={LINE} strokeWidth={4} />
      {[80, 220, 360, 500].map((x, i) => (
        <g key={x} transform={`translate(${x} 1560)`}>
          <rect width={90} height={56} rx={6} fill={["#2A2A2E", "#B9B9B4", "#2A2A2E", "#C9A23C"][i]} stroke={LINE} strokeWidth={3} />
          <circle cx={45} cy={28} r={16} fill="#1A1A1E" />
        </g>
      ))}
      <rect x={-20} y={1380} width={780} height={46} fill="#5A3A22" stroke={LINE} strokeWidth={5} />
      {[[540, 1340, "#E8B23C"], [600, 1344, "#3E7A4E"]].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect width={40} height={40} rx={6} fill={c as string} stroke={LINE} strokeWidth={3} />
          <rect x={6} y={6} width={28} height={10} fill="#2A2A2E" />
        </g>
      ))}
      {has("envelope") && (
        <g transform="translate(200 1316) rotate(-6)">
          <rect width={170} height={70} fill="#F4EAD0" stroke={LINE} strokeWidth={4} />
          <path d="M0 0 L85 42 L170 0" fill="none" stroke={LINE} strokeWidth={3} />
          <rect x={20} y={-30} width={160} height={66} fill="#F8EFD8" stroke={LINE} strokeWidth={3} transform="rotate(10)" />
        </g>
      )}
      {has("gold") && (
        <g transform="translate(250 1320)">
          {[0, 80].map((dx) => (
            <g key={dx} transform={`translate(${dx} 0)`}>
              <rect width={66} height={46} rx={4} fill="#F2A0B4" stroke={LINE} strokeWidth={3} />
              <rect x={14} y={10} width={38} height={22} fill="#E9C24A" stroke="#B8862E" strokeWidth={3} />
            </g>
          ))}
          <ellipse cx={70} cy={20} rx={110} ry={50} fill="#FFE9A8" opacity={0.2} />
        </g>
      )}
      <CeilingFan x={420} y={150} s={0.9} />
      {/* rèm cửa tiền cảnh bên phải */}
      <path d="M1000 0 Q1060 400 1020 900 Q1060 1300 1000 1920 L1080 1920 L1080 0Z" fill="#9A3A3A" opacity={0.88} />
      {night && (
        <g>
          <rect width={W} height={H} fill="#05070F" opacity={0.58} />
          <g transform="translate(640 1330)">
            <path d="M-20 0 L20 0 L14 -50 L-14 -50Z" fill="#C9A23C" stroke={LINE} strokeWidth={3} />
            <ellipse cx={0} cy={-70} rx={10} ry={22} fill="#FFD27A" opacity={flick} />
          </g>
          <ellipse cx={640} cy={1260} rx={420} ry={360} fill="#FFB860" opacity={0.16 * flick} />
        </g>
      )}
    </g>
  );
};

/** Ghế gỗ chạm (ghế đồng thầy) đặt trong đền đêm, có khăn đỏ vắt trên tay ghế. */
const MasterChair: React.FC<{ x: number; y: number; s?: number; scarf?: boolean }> = ({ x, y, s = 1, scarf }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-130 -420 Q-130 -470 -80 -480 L80 -480 Q130 -470 130 -420 L120 -150 L-120 -150Z" fill="#6E2E1E" stroke={LINE} strokeWidth={6} />
    <path d="M-90 -440 Q0 -470 90 -440 L84 -190 L-84 -190Z" fill="#8A3A24" stroke="#C99A3E" strokeWidth={4} />
    <circle cx={0} cy={-320} r={42} fill="none" stroke="#C99A3E" strokeWidth={6} />
    <path d="M-20 -320 Q0 -350 20 -320 Q0 -290 -20 -320" fill="#C99A3E" />
    <rect x={-170} y={-170} width={340} height={50} rx={10} fill="#7A3422" stroke={LINE} strokeWidth={5} />
    {[-180, 180].map((dx) => <path key={dx} d={`M${dx} -280 Q${dx * 1.05} -300 ${dx * 0.85} -300 L${dx * 0.85} -170 L${dx} -170Z`} fill="#6E2E1E" stroke={LINE} strokeWidth={4} />)}
    {[-150, 150].map((dx) => <rect key={dx} x={dx - 14} y={-120} width={28} height={120} fill="#5A2618" stroke={LINE} strokeWidth={4} />)}
    {scarf && (
      <path d="M150 -300 Q210 -280 200 -170 Q230 -90 190 -20 L150 -30 Q170 -110 140 -170Z" fill="#C0241E" stroke={LINE} strokeWidth={4} />
    )}
  </g>
);

/** Trong đền đêm (TrongDenDem) + ghế đồng thầy. variant: chair (ghế trống) · scarf (khăn đỏ vắt ghế) · mo (cảnh mở phủ: thêm nến, khói hương) · shadows · lamp */
export const DenGheThay: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <TrongDenDem variant={variant} />
      <MasterChair x={300} y={1520} s={0.9} scarf={has("scarf")} />
      {has("mo") && (
        <g>
          {[120, 470, 620].map((x, i) => <Candle key={x} x={x} y={1560} seed={i + 7} />)}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${560 + i * 20} 1500 q${Math.sin(f / 20 + i) * 30} -200 ${-10 + i * 10} -420`} stroke="#E8E2D6" strokeWidth={5} fill="none" opacity={0.25} />
          ))}
        </g>
      )}
    </g>
  );
};

/** Phòng bệnh viện tỉnh (1993): giường sắt sơn trắng, màn buộc túm, chân tường xanh, cửa sổ chớp, quạt trần, phích, cặp lồng, bình truyền.
 *  variant: night (đèn tuýp chập chờn) */
export const VienTinh: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const flick = night ? (f % 113 < 4 ? 0.5 : 1) : 1;
  return (
    <g>
      <rect width={W} height={H} fill="#E8E8D8" />
      <rect y={820} width={W} height={500} fill="#7EA89A" />
      <rect y={814} width={W} height={10} fill="#5E8A7A" />
      {/* cửa sổ chớp có song sắt, ngoài trời */}
      <rect x={620} y={280} width={380} height={460} fill={night ? "#1A2440" : "#CFE6F2"} stroke={LINE} strokeWidth={6} />
      {!night && <ellipse cx={800} cy={420} rx={160} ry={60} fill="#FFFFFF" opacity={0.6} />}
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={650 + i * 50} y1={280} x2={650 + i * 50} y2={740} stroke="#5A5A5A" strokeWidth={5} />)}
      {[560, 1000].map((x) => <rect key={x} x={x} y={270} width={60} height={480} fill="#6E8A9A" stroke={LINE} strokeWidth={4} />)}
      {/* đèn tuýp */}
      <rect x={160} y={200} width={340} height={22} rx={10} fill="#F4F8F4" stroke={LINE} strokeWidth={3} opacity={flick} />
      <ellipse cx={330} cy={300} rx={420} ry={240} fill="#F4FFF4" opacity={0.12 * flick} />
      {/* giường sau (xa) */}
      <g transform="translate(130 980)" opacity={0.8}>
        <rect width={360} height={30} fill="#F4F4F0" stroke={LINE} strokeWidth={4} />
        <rect x={-10} y={-160} width={18} height={330} fill="#D8D8D0" stroke={LINE} strokeWidth={3} />
        <rect x={350} y={-120} width={18} height={290} fill="#D8D8D0" stroke={LINE} strokeWidth={3} />
        <path d="M-10 -160 Q180 -260 360 -150 L330 -40 Q180 -80 20 -40Z" fill="#FBFBF6" opacity={0.6} />
      </g>
      {/* lịch, phích, cặp lồng trên tủ đầu giường */}
      <g transform="translate(760 1060)">
        <rect width={200} height={170} fill="#C9A57A" stroke={LINE} strokeWidth={4} />
        <rect x={20} y={-120} width={50} height={120} rx={8} fill="#C0392B" stroke={LINE} strokeWidth={3} />
        <rect x={24} y={-140} width={42} height={22} fill="#E9E4D8" stroke={LINE} strokeWidth={3} />
        <rect x={100} y={-70} width={70} height={70} rx={8} fill="#B9BEC2" stroke={LINE} strokeWidth={3} />
        <rect x={100} y={-90} width={70} height={22} rx={6} fill="#A0A6AA" stroke={LINE} strokeWidth={3} />
      </g>
      <rect y={1320} width={W} height={H - 1320} fill="#B8B4A6" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1320 + i * 80} x2={W} y2={1320 + i * 80} stroke="#A09A8A" strokeWidth={3} />)}
      {/* giường gần: bình truyền */}
      <line x1={180} y1={760} x2={180} y2={1500} stroke="#8A8F96" strokeWidth={10} />
      <rect x={140} y={780} width={80} height={130} rx={14} fill="#E9F2F6" stroke={LINE} strokeWidth={4} />
      <rect x={146} y={830} width={68} height={70} rx={10} fill="#CFE6F2" opacity={0.7} />
      <path d="M180 910 Q220 1120 360 1240" stroke="#9FB2C2" strokeWidth={4} fill="none" />
      <rect x={140} y={1240} width={760} height={70} fill="#F8F8F4" stroke={LINE} strokeWidth={5} />
      <rect x={120} y={1310} width={800} height={24} fill="#D8D8D0" stroke={LINE} strokeWidth={4} />
      {[130, 890].map((x) => <rect key={x} x={x} y={1334} width={20} height={190} fill="#D8D8D0" stroke={LINE} strokeWidth={3} />)}
      <rect x={880} y={1020} width={26} height={320} fill="#D8D8D0" stroke={LINE} strokeWidth={4} />
      {/* màn buộc túm trên đầu giường */}
      <path d="M520 0 Q560 300 520 620 Q500 700 560 760 Q620 700 600 620 Q560 300 600 0Z" fill="#FBFBF6" opacity={0.7} />
      <CeilingFan x={360} y={110} s={0.8} />
      {night && <rect width={W} height={H} fill="#06101A" opacity={0.5} />}
    </g>
  );
};

/* ---------- Cảnh cận đồ vật (luôn có hậu cảnh: mặt gỗ, vải, ánh sáng) ---------- */

const Wood: React.FC<{ c?: string; light?: string }> = ({ c = "#6E4A30", light = "#FFD9A0" }) => (
  <g>
    <rect width={W} height={H} fill={c} />
    {Array.from({ length: 16 }).map((_, i) => (
      <path key={i} d={`M0 ${i * 130 + 40} Q${W / 2} ${i * 130 + 10 + (i % 3) * 20} ${W} ${i * 130 + 50}`} stroke="#000" strokeWidth={3} opacity={0.12} fill="none" />
    ))}
    <ellipse cx={W * 0.55} cy={H * 0.5} rx={700} ry={600} fill={light} opacity={0.18} />
    <rect width={W} height={H} fill="url(#v8vig)" />
    <defs>
      <radialGradient id="v8vig" cx="50%" cy="50%" r="70%">
        <stop offset="55%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.75} />
      </radialGradient>
    </defs>
  </g>
);

/** Sổ sớ cũ mở, chữ viết tay của bà Nhàn; dòng về Thơm có đèn dầu soi. */
const Ledger: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.85 + Math.sin(f / 4) * 0.08;
  return (
    <g>
      <Wood c="#4A3424" />
      <g transform="translate(540 1000) rotate(-3)">
        <path d="M-470 -360 L0 -320 L470 -360 L470 380 L0 420 L-470 380Z" fill="#E8D6A8" stroke={LINE} strokeWidth={7} />
        <line x1={0} y1={-320} x2={0} y2={420} stroke="#8A6A3A" strokeWidth={6} />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={-430} y1={-270 + i * 70} x2={-40} y2={-250 + i * 70} stroke="#6A5A3A" strokeWidth={4} strokeDasharray={`${40 + (i * 13) % 50} 10 ${30 + (i * 7) % 40} 14`} opacity={0.7} />
        ))}
        <rect x={30} y={-140} width={420} height={260} fill="#FFE9A8" opacity={0.25 * glow} />
        <text x={50} y={-70} fontFamily={FONT} fontWeight={700} fontSize={38} fill="#2A2A6A">Cháu Thơm, 13 tuổi</text>
        <text x={50} y={-15} fontFamily={FONT} fontWeight={700} fontSize={34} fill="#2A2A6A">yếu bóng vía,</text>
        <text x={50} y={40} fontFamily={FONT} fontWeight={800} fontSize={40} fill="#8A1E1E">không phải căn.</text>
        <text x={50} y={100} fontFamily={FONT} fontWeight={700} fontSize={34} fill="#2A2A6A">Chớ trình đồng.</text>
        <path d="M50 120 Q200 135 360 118" stroke="#8A1E1E" strokeWidth={4} fill="none" />
      </g>
      <g transform="translate(900 360)">
        <path d="M-30 0 L30 0 L22 -70 L-22 -70Z" fill="#C9A23C" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-100} rx={14} ry={30} fill="#FFD27A" opacity={glow} />
        <ellipse cx={0} cy={-100} rx={260} ry={260} fill="#FFB860" opacity={0.12 * glow} />
      </g>
    </g>
  );
};

/** Hai chỉ vàng gói giấy hồng trên quầy gỗ, ánh đèn. */
const GoldOnCounter: React.FC = () => (
  <g>
    <Wood c="#5A3A22" light="#FFE9A8" />
    <g transform="translate(540 1000)">
      {[-150, 150].map((dx, i) => (
        <g key={dx} transform={`translate(${dx} ${i * 20}) rotate(${i ? 8 : -6})`}>
          <path d="M-150 -90 L150 -90 L170 90 L-170 90Z" fill="#F2A0B4" stroke={LINE} strokeWidth={6} />
          <path d="M-150 -90 L0 10 L150 -90" fill="none" stroke="#C97088" strokeWidth={4} />
          <rect x={-80} y={-30} width={160} height={80} fill="#E9C24A" stroke="#B8862E" strokeWidth={6} />
          <text x={0} y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#8A5A1A">1 CHỈ</text>
          <ellipse cx={-30} cy={-10} rx={30} ry={8} fill="#FFF4C0" opacity={0.7} />
        </g>
      ))}
    </g>
  </g>
);

/** Hai bàn tay run dưới tà khăn đỏ, chiếu cói, ánh nến. */
const HandsUnderScarf: React.FC = () => {
  const f = useCurrentFrame();
  const sh = Math.sin(f * 1.7) * 4;
  return (
    <g>
      <rect width={W} height={H} fill="#2A1A12" />
      <path d="M0 1200 L1080 1200 L1080 1920 L0 1920Z" fill="#B8A26A" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 100} y1={1200} x2={i * 110 - 40} y2={1920} stroke="#9A8450" strokeWidth={4} />)}
      <ellipse cx={540} cy={900} rx={600} ry={500} fill="#FFB860" opacity={0.15} />
      <path d={`M120 ${300 + sh} Q540 ${180 + sh} 960 ${300 + sh} L1040 1320 Q540 1420 40 1320Z`} fill="#B8241E" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${160 + i * 95} ${310 + sh} q${10 - i * 2} 500 ${-20 + i * 4} 1000`} stroke="#8A1A16" strokeWidth={4} fill="none" opacity={0.6} />)}
      <path d="M80 1300 Q540 1380 1000 1300 L1000 1330 Q540 1410 80 1330Z" fill="#E9B949" />
      {[380, 700].map((x, i) => (
        <g key={x} transform={`translate(${x + (i ? -sh : sh)} 1420)`}>
          <path d="M-90 0 Q-100 -70 -40 -80 L60 -80 Q110 -60 90 0 Q60 40 0 40 Q-60 40 -90 0Z" fill="#E6BE96" stroke={LINE} strokeWidth={5} />
          {[-50, -15, 20, 55].map((dx) => <line key={dx} x1={dx} y1={-78} x2={dx + 4} y2={-30} stroke={LINE} strokeWidth={3} />)}
        </g>
      ))}
    </g>
  );
};

/** Khăn đỏ trôi ngược dòng trên mặt sông đêm, trăng phản chiếu. */
const ScarfOnRiver: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 90], [700, 1250], { extrapolateRight: "clamp" });
  const sink = interpolate(f, [70, 110], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <rect width={W} height={H} fill="#0A1426" />
      {Array.from({ length: 22 }).map((_, i) => (
        <path key={i} d={`M${-60 + ((i * 53 + f) % 120)} ${120 + i * 82} q270 ${-20 + (i % 3) * 10} 540 0 t540 0`} stroke="#2A4466" strokeWidth={4} fill="none" opacity={0.6} />
      ))}
      <ellipse cx={720} cy={520} rx={60} ry={300} fill="#E8EED8" opacity={0.18} />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={680 + Math.sin(f / 8 + i) * 20} y={300 + i * 50} width={80 - i * 4} height={6} fill="#E8EED8" opacity={0.45} />
      ))}
      <g transform={`translate(${480 + Math.sin(f / 12) * 30} ${y}) rotate(${Math.sin(f / 15) * 12})`} opacity={sink}>
        <path d="M-160 -30 Q-60 -80 40 -40 Q140 -10 180 30 Q80 70 -20 40 Q-120 20 -160 -30Z" fill="#C0241E" stroke={LINE} strokeWidth={5} />
        <path d="M-100 -20 Q0 -30 120 20" stroke="#E9B949" strokeWidth={5} fill="none" />
      </g>
      <ellipse cx={540} cy={1700} rx={700} ry={260} fill="#000" opacity={0.4} />
      {/* bàn chân trần đứng mép nước (tiền cảnh) */}
      <g transform="translate(540 1780)">
        {[-70, 70].map((dx) => <path key={dx} d={`M${dx - 40} 0 Q${dx - 44} -70 ${dx} -80 Q${dx + 44} -70 ${dx + 40} 0Z`} fill="#C9A07A" stroke={LINE} strokeWidth={4} />)}
      </g>
    </g>
  );
};

/** Mâm lễ tạ: một mâm hoa quả, một nén hương, ánh nến. */
const OfferingTray: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Wood c="#4A2A1C" light="#FFB860" />
      <g transform="translate(540 1150)">
        <ellipse cx={0} cy={60} rx={380} ry={80} fill="#B8322C" stroke={LINE} strokeWidth={6} />
        <ellipse cx={0} cy={40} rx={340} ry={60} fill="#C99A3E" stroke={LINE} strokeWidth={5} />
        {[[-150, -10, "#E3B23C", 70], [-40, -40, "#7DB35A", 80], [80, -20, "#E0612C", 70], [180, 10, "#E3B23C", 60], [0, 20, "#C0392B", 55]].map(([x, y, c, r], i) => (
          <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} stroke={LINE} strokeWidth={4} />
        ))}
      </g>
      <g transform="translate(820 1180)">
        <rect x={-50} y={-10} width={100} height={70} rx={10} fill="#C9A23C" stroke={LINE} strokeWidth={4} />
        <line x1={0} y1={-10} x2={0} y2={-420} stroke="#8A3A22" strokeWidth={6} />
        <circle cx={0} cy={-424} r={8} fill="#FF7A3D" />
        {[0, 1].map((i) => (
          <path key={i} d={`M${i * 6} -430 q${Math.sin(f / 18 + i) * 30} -200 ${-20 + i * 20} -480`} stroke="#E8E2D6" strokeWidth={5} fill="none" opacity={0.4} />
        ))}
      </g>
    </g>
  );
};

const CLOSEUP8_LIST: Record<string, [string, React.FC]> = {
  soSo: ["sổ sớ cũ của bà Nhàn: 'Cháu Thơm… không phải căn. Chớ trình đồng.'", Ledger],
  vangGiay: ["hai chỉ vàng gói giấy hồng trên quầy gỗ", GoldOnCounter],
  tayDuoiKhan: ["hai bàn tay run dưới tà khăn đỏ, chiếu cói, ánh nến", HandsUnderScarf],
  khanTroi: ["khăn đỏ trôi ngược dòng trên mặt sông đêm rồi chìm", ScarfOnRiver],
  mamTa: ["mâm lễ tạ: một mâm hoa quả, một nén hương", OfferingTray],
};
export const CLOSEUP8 = Object.keys(CLOSEUP8_LIST);
export const CLOSEUP8_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP8_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup8: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP8_LIST[item]?.[1];
  return C ? <C /> : null;
};
