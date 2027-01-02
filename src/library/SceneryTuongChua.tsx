import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Pho tượng chùa làng" (nhân quả báo ứng · đề G): một làng lúa chiêm trũng ở Ứng Hòa, Hà Tây, 1995 → 2006; làng Sơn Đồng (Hoài Đức).
 * Làng và chùa không có tên. KHÔNG vẽ Phật hiện hình: pho tượng chỉ là đồ thờ bằng gỗ (mắt khép, không động, không mắt sáng).
 * Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GO = "#D8B070"; // gỗ mít mộc
const SON = "#8A2418"; // sơn son
const VANG = "#E0B040"; // thếp vàng

/* ---------- Pho tượng Phật Bà ngồi tòa sen (đồ thờ) ----------
 * kind: old (sơn son thếp vàng đã sờn) · new (mới thếp, sáng) · raw (gỗ mít mộc, chưa sơn) · rough (mới đẽo phôi) */
export const TuongPhatBa: React.FC<{ x: number; y: number; s?: number; kind?: "old" | "new" | "raw" | "rough" }> = ({ x, y, s = 1, kind = "old" }) => {
  const raw = kind === "raw" || kind === "rough";
  const robe = raw ? GO : kind === "new" ? "#E8B840" : "#B8862E";
  const robe2 = raw ? "#C49A58" : kind === "new" ? "#C89020" : "#8A5A22";
  const skin = raw ? "#E2BC80" : kind === "new" ? "#F0C850" : "#C8983A";
  const base = raw ? "#C8A060" : SON;
  const ln = raw ? "#7A5A30" : LINE;
  if (kind === "rough")
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-150 0 L-140 -170 Q-120 -260 -60 -280 L-50 -360 Q0 -420 50 -360 L60 -280 Q120 -260 140 -170 L150 0Z" fill={GO} stroke={ln} strokeWidth={5} />
        <ellipse cx={0} cy={-340} rx={46} ry={56} fill="#E2BC80" stroke={ln} strokeWidth={4} />
        {[-100, -40, 30, 90].map((dx, i) => <path key={i} d={`M${dx} -${60 + i * 30} l30 -16`} stroke="#B08848" strokeWidth={4} />)}
        <rect x={-170} y={0} width={340} height={60} fill="#C8A060" stroke={ln} strokeWidth={5} />
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* tòa sen */}
      <ellipse cx={0} cy={20} rx={190} ry={40} fill={base} stroke={ln} strokeWidth={5} />
      {[-150, -100, -50, 0, 50, 100, 150].map((dx, i) => (
        <path key={i} d={`M${dx - 30} 10 Q${dx} -40 ${dx + 30} 10Z`} fill={raw ? "#D8B070" : i % 2 ? VANG : "#C83A2A"} stroke={ln} strokeWidth={3} />
      ))}
      {/* thân ngồi, áo phủ */}
      <path d="M-160 -10 Q-170 -120 -110 -190 Q-80 -250 -50 -270 L50 -270 Q80 -250 110 -190 Q170 -120 160 -10Z" fill={robe} stroke={ln} strokeWidth={5} />
      <path d="M-50 -270 Q0 -200 50 -270" fill="none" stroke={robe2} strokeWidth={6} />
      {[-120, -70, 70, 120].map((dx, i) => <path key={i} d={`M${dx} -30 Q${dx * 0.8} -110 ${dx * 0.55} -200`} stroke={robe2} strokeWidth={4} fill="none" />)}
      {/* hai tay kết ấn trên lòng */}
      <ellipse cx={0} cy={-70} rx={70} ry={30} fill={skin} stroke={ln} strokeWidth={4} />
      <path d="M-30 -80 Q0 -110 30 -80" stroke={ln} strokeWidth={3} fill="none" />
      {/* cổ, mặt */}
      <rect x={-22} y={-300} width={44} height={40} fill={skin} stroke={ln} strokeWidth={4} />
      <ellipse cx={0} cy={-350} rx={62} ry={74} fill={skin} stroke={ln} strokeWidth={5} />
      {/* tai dài */}
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 60} -370 q${sd * 18} 20 ${sd * 6} 70`} stroke={ln} strokeWidth={4} fill={skin} />)}
      {/* mắt khép, mày cong, mũi, môi mỉm */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M${sd * 14} -362 q${sd * 18} 8 ${sd * 36} 0`} stroke={ln} strokeWidth={4} fill="none" />
          <path d={`M${sd * 10} -382 q${sd * 22} -12 ${sd * 44} -2`} stroke={ln} strokeWidth={3} fill="none" />
        </g>
      ))}
      <path d="M0 -360 L-6 -330 L6 -330" stroke={ln} strokeWidth={3} fill="none" />
      <path d="M-16 -312 Q0 -302 16 -312" stroke={raw ? ln : "#A0302A"} strokeWidth={4} fill="none" />
      <circle cx={0} cy={-388} r={5} fill={raw ? ln : "#C83A2A"} />
      {/* búi tóc, mũ hoa */}
      <path d="M-62 -380 Q-60 -440 0 -446 Q60 -440 62 -380 Q30 -410 0 -404 Q-30 -410 -62 -380Z" fill={raw ? "#B08848" : "#3A2A28"} stroke={ln} strokeWidth={4} />
      <path d="M-40 -440 L-30 -500 L0 -470 L30 -500 L40 -440Z" fill={raw ? GO : VANG} stroke={ln} strokeWidth={4} />
      <ellipse cx={0} cy={-500} rx={24} ry={30} fill={raw ? "#B08848" : "#3A2A28"} stroke={ln} strokeWidth={4} />
      {/* vàng sờn (pho cũ) */}
      {kind === "old" &&
        [[-90, -150], [60, -110], [110, -40], [-40, -220], [20, -340], [-120, -60]].map(([dx, dy], i) => (
          <ellipse key={i} cx={dx} cy={dy} rx={14 + (i % 3) * 6} ry={8} fill={SON} opacity={0.75} />
        ))}
      {kind === "new" && <path d="M-120 -200 Q-80 -240 -40 -250" stroke="#FFF4C0" strokeWidth={8} fill="none" opacity={0.6} />}
    </g>
  );
};

/* Bàn tay phải gầy, năm ngón khum như đang ôm một vật tròn; open = duỗi thẳng */
export const TayKhum: React.FC<{ x: number; y: number; s?: number; r?: number; open?: boolean; thin?: number; c?: string }> = ({ x, y, s = 1, r = 0, open, thin = 1, c = "#C8946A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {/* cẳng tay */}
    <path d={`M${-50 * thin} 420 L${-38 * thin} 60 Q-40 20 -30 0 L40 0 Q50 20 ${40 * thin} 60 L${54 * thin} 420Z`} fill={c} stroke={LINE} strokeWidth={5} />
    {thin < 0.8 && <path d="M-6 380 Q-14 220 -4 80 M16 360 Q10 220 18 90" stroke="#8A5A3A" strokeWidth={3} fill="none" opacity={0.7} />}
    {/* lòng bàn tay */}
    <path d="M-60 0 Q-70 -70 -40 -110 L50 -110 Q74 -70 62 0Z" fill={c} stroke={LINE} strokeWidth={5} />
    {open
      ? [-44, -16, 14, 42].map((dx, i) => <path key={i} d={`M${dx - 12} -104 L${dx - 10} ${-210 - (i === 1 || i === 2 ? 20 : 0)} Q${dx} ${-224 - (i === 1 || i === 2 ? 20 : 0)} ${dx + 10} ${-210 - (i === 1 || i === 2 ? 20 : 0)} L${dx + 12} -104`} fill={c} stroke={LINE} strokeWidth={4} />)
      : [-44, -16, 14, 42].map((dx, i) => (
          <path key={i} d={`M${dx - 12} -104 Q${dx - 20} -190 ${dx + 30} -200 Q${dx + 64} -190 ${dx + 50} -150 Q${dx + 30} -170 ${dx + 14} -160 Q${dx + 8} -130 ${dx + 12} -104Z`} fill={c} stroke={LINE} strokeWidth={4} />
        ))}
    {/* ngón cái */}
    <path d={open ? "M-60 -40 Q-120 -80 -130 -130 Q-120 -146 -100 -130 Q-80 -90 -48 -70" : "M-60 -40 Q-110 -70 -100 -130 Q-80 -150 -64 -128 Q-66 -96 -46 -76"} fill={c} stroke={LINE} strokeWidth={4} />
    {/* đốt ngón, gân */}
    <path d="M-30 -60 q20 8 40 0 M-20 -30 q20 6 40 0" stroke="#8A5A3A" strokeWidth={2.5} fill="none" />
  </g>
);

/* Khói hương bay thẳng */
const Khoi: React.FC<{ x: number; y: number; n?: number; s?: number }> = ({ x, y, n = 3, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: n }).map((_, k) => (
        <g key={k}>
          <line x1={(k - (n - 1) / 2) * 10} y1={0} x2={(k - (n - 1) / 2) * 14} y2={-80} stroke="#B03A2A" strokeWidth={4} />
          <circle cx={(k - (n - 1) / 2) * 14} cy={-82} r={4} fill="#FF7A3A" />
          <path d={`M${(k - (n - 1) / 2) * 14} -86 q${8 + Math.sin(f / 15 + k) * 9} -60 -4 -130 q-12 -60 ${6 + Math.sin(f / 19 + k) * 9} -140`} stroke="#F2F0EA" strokeWidth={4} fill="none" opacity={0.42} />
        </g>
      ))}
    </g>
  );
};

/* Mưa phùn */
const MuaPhun: React.FC<{ k?: number }> = ({ k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.35 * k}>
      {Array.from({ length: 90 }).map((_, i) => {
        const x = (i * 137) % 1180 - 50;
        const y = ((i * 211 + f * 14) % 2000) - 80;
        return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 34} stroke="#E8EEF2" strokeWidth={2} />;
      })}
    </g>
  );
};

/* Lũy tre */
const Tre: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#4E6A3E" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-40, -10, 20, 50].map((dx, i) => (
        <path key={i} d={`M${dx} 0 Q${dx + 10} -200 ${dx + 40 + Math.sin(f / 40 + i) * 6} -380`} stroke="#6A7A44" strokeWidth={8} fill="none" />
      ))}
      <ellipse cx={20} cy={-300} rx={130} ry={110} fill={c} />
      <ellipse cx={-50} cy={-220} rx={90} ry={80} fill={c} opacity={0.9} />
      <ellipse cx={90} cy={-200} rx={90} ry={70} fill={c} opacity={0.9} />
    </g>
  );
};

/* Mái chùa nhô (cổng tam quan, mái cong) */
const MaiChua: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-120} y={-80} width={240} height={80} fill="#C8B490" stroke={LINE} strokeWidth={3} />
    <path d="M-170 -80 Q-150 -96 -140 -130 L140 -130 Q150 -96 170 -80Z" fill="#6A4A3A" stroke={LINE} strokeWidth={3} />
    <path d="M-170 -80 q-14 -8 -20 -26 M170 -80 q14 -8 20 -26" stroke="#6A4A3A" strokeWidth={8} fill="none" />
    <path d="M-80 -130 Q-70 -146 -60 -170 L60 -170 Q70 -146 80 -130Z" fill="#5A3E30" stroke={LINE} strokeWidth={3} />
    <rect x={-30} y={-60} width={60} height={60} fill="#3A2A22" />
  </g>
);

/* ---------- Làng lúa chiêm trũng Ứng Hòa 1995: ruộng nước, bờ, lũy tre, mái chùa nhô trên lũy tre, mái ngói xa
 * (đứng bờ ruộng: y≈1640 size 560; cấy dưới ruộng: kneel/bow y≈1760)
 * variants: rain (mưa phùn, mạ non, cấy) · dusk (chiều vàng) ---------- */
export const LangChiem: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const rain = has("rain");
  const dusk = has("dusk");
  const sky = rain ? ["#9AA4AC", "#D2D6D4"] : dusk ? ["#7A6A8A", "#F4C088"] : ["#8EC0E0", "#F0EED8"];
  return (
    <g>
      <defs>
        <linearGradient id="tcLcSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id="tcLcWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={rain ? "#A8B0AE" : dusk ? "#E8B888" : "#C8DCE4"} />
          <stop offset="100%" stopColor={rain ? "#6A7468" : dusk ? "#8A6A58" : "#7A9A88"} />
        </linearGradient>
      </defs>
      <rect width={W} height={900} fill="url(#tcLcSky)" />
      {dusk && <circle cx={820} cy={640} r={70} fill="#FFD8A0" opacity={0.9} />}
      {!rain &&
        [0, 1, 2].map((i) => (
          <ellipse key={i} cx={((i * 380 + f * 0.3) % 1400) - 160} cy={220 + i * 70} rx={150} ry={34} fill="#FFFFFF" opacity={0.55} />
        ))}
      {/* làng xa: lũy tre, mái ngói, mái chùa nhô */}
      <path d="M0 860 Q200 780 420 820 Q640 770 860 812 Q980 790 1080 806 L1080 900 L0 900Z" fill={rain ? "#5A6A54" : "#4E6E40"} />
      <Tre x={90} y={880} s={0.8} c={rain ? "#5A6A50" : "#3E5E36"} />
      <Tre x={330} y={870} s={0.7} c={rain ? "#56664C" : "#44663A"} />
      <MaiChua x={560} y={820} s={0.9} op={rain ? 0.7 : 1} />
      <Tre x={760} y={880} s={0.85} c={rain ? "#5A6A50" : "#3E5E36"} />
      <Tre x={1000} y={870} s={0.7} c={rain ? "#56664C" : "#44663A"} />
      {[[220, 838], [900, 842]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x={-60} y={-40} width={120} height={40} fill="#E8DCC0" stroke={LINE} strokeWidth={2} />
          <path d="M-74 -40 L0 -80 L74 -40Z" fill="#A85A3A" stroke={LINE} strokeWidth={2} />
        </g>
      ))}
      {/* ruộng nước, bờ chéo */}
      <rect x={0} y={890} width={W} height={1030} fill="url(#tcLcWater)" />
      {[[0, 1080, 980, 1040], [0, 1080, 1180, 1260], [0, 1080, 1480, 1580]].map(([x0, x1, y0, y1], i) => (
        <path key={i} d={`M${x0} ${y0} L${x1} ${y1} L${x1} ${y1 + 26} L${x0} ${y0 + 26}Z`} fill={rain ? "#6A6A4E" : "#7A8A4E"} stroke={LINE} strokeWidth={2} opacity={0.9} />
      ))}
      {/* mạ / lúa */}
      {Array.from({ length: 70 }).map((_, i) => {
        const x = (i * 97) % 1080;
        const row = Math.floor(i / 14);
        const y = 940 + row * 200 + ((i * 31) % 60);
        const sw = Math.sin(f / 30 + i) * 3;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            {[-8, 0, 8].map((dx) => <path key={dx} d={`M${dx} 0 q${dx + sw} -20 ${dx * 2 + sw} -${34 + row * 8}`} stroke={rain ? "#7A9A58" : "#6AA04A"} strokeWidth={3 + row * 0.6} fill="none" />)}
          </g>
        );
      })}
      {/* gợn nước */}
      {Array.from({ length: 10 }).map((_, i) => {
        const x = ((i * 211 + f * 0.6) % 1300) - 120;
        return <path key={i} d={`M${x} ${1100 + i * 76} q30 -6 60 0`} stroke="#EEF4F2" strokeWidth={3} fill="none" opacity={0.35} />;
      })}
      {/* tiền cảnh: bờ cỏ, mấy bó mạ */}
      <path d="M0 1800 Q300 1760 600 1790 Q860 1770 1080 1786 L1080 1920 L0 1920Z" fill={rain ? "#5A6044" : "#5E7440"} />
      {[140, 300, 920].map((x) => (
        <g key={x} transform={`translate(${x} 1800)`}>
          <path d="M-30 0 Q0 -90 30 0Z" fill="#7AA058" stroke={LINE} strokeWidth={3} />
          <rect x={-26} y={-30} width={52} height={10} fill="#C8A860" />
        </g>
      ))}
      {rain && <MuaPhun />}
      {rain && <rect width={W} height={H} fill="#AEB8BC" opacity={0.12} />}
    </g>
  );
};

/* ---------- Nhà Khải: sân đất nện, nhà cấp bốn mái ngói, hiên có chõng tre (ấm trà, điếu cày), chuồng lợn trái, cổng tre phải
 * (đứng sân: y≈1720 size 600; ngồi chõng hiên: sit x≈0.36 y≈1500 size 520; ngồi xổm trước chuồng: sit x≈0.24 y≈1720)
 * variants: pig (lợn trong chuồng) · cub (xe Cub giữa sân) · empty (sân trống, vệt bánh xe, cổng cài then) · dream (xe Dream ngoài ngõ) · dusk ---------- */
export const NhaKhai: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dusk = has("dusk");
  return (
    <g>
      <defs>
        <linearGradient id="tcNkSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dusk ? "#8A6A7A" : "#A8CCE4"} />
          <stop offset="100%" stopColor={dusk ? "#F4C090" : "#F4F0DC"} />
        </linearGradient>
      </defs>
      <rect width={W} height={700} fill="url(#tcNkSky)" />
      <Tre x={980} y={720} s={1.1} />
      <Tre x={60} y={700} s={0.9} />
      {/* cây cau */}
      <g transform="translate(820 1300)">
        <path d={`M0 0 Q10 -500 ${Math.sin(f / 50) * 8} -980`} stroke="#9A9070" strokeWidth={22} fill="none" />
        {[-60, -20, 20, 60, 100].map((d, i) => (
          <path key={i} d={`M${Math.sin(f / 50) * 8} -980 q${Math.cos(((d + Math.sin(f / 40 + i) * 4) * Math.PI) / 180) * 180} ${Math.sin(((d - 90) * Math.PI) / 180) * 60 + 80} ${Math.cos((d * Math.PI) / 180) * 240} 160`} stroke="#5E8A44" strokeWidth={14} fill="none" />
        ))}
      </g>
      {/* nhà cấp bốn: mái ngói, tường vôi vàng, hiên cột */}
      <path d="M40 700 L1040 700 L1000 560 L80 560Z" fill="#A8523A" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 24 }).map((_, i) => <line key={i} x1={60 + i * 42} y1={566} x2={50 + i * 42} y2={698} stroke="#8A3E2A" strokeWidth={3} />)}
      <rect x={70} y={700} width={940} height={520} fill={dusk ? "#D8B880" : "#E8D49A"} stroke={LINE} strokeWidth={5} />
      <rect x={70} y={700} width={940} height={40} fill="#6A4A3A" opacity={0.35} />
      {[200, 440, 680, 920].map((x) => <rect key={x} x={x - 14} y={720} width={28} height={500} fill="#8A6040" stroke={LINE} strokeWidth={3} />)}
      <rect x={470} y={800} width={180} height={400} fill="#3A2A22" stroke={LINE} strokeWidth={5} />
      <rect x={480} y={810} width={78} height={380} fill="#7A5030" />
      <rect x={250} y={860} width={140} height={140} fill="#3A2A22" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={275 + i * 30} y1={860} x2={275 + i * 30} y2={1000} stroke="#8A6040" strokeWidth={6} />)}
      {/* lịch bloc, nón treo */}
      <rect x={730} y={860} width={80} height={110} fill="#F4F0E8" stroke={LINE} strokeWidth={3} />
      <rect x={730} y={860} width={80} height={30} fill="#C83A2A" />
      <path d="M840 900 L900 960 L780 960Z" fill="#E8D8A0" stroke={LINE} strokeWidth={3} />
      {/* thềm, chõng tre, ấm trà, điếu cày */}
      <rect x={40} y={1220} width={1000} height={50} fill="#B8A88A" stroke={LINE} strokeWidth={4} />
      <g transform="translate(330 1290)">
        <rect x={-150} y={-30} width={300} height={24} fill="#C8A860" stroke={LINE} strokeWidth={3} />
        {[-130, 130].map((x) => <rect key={x} x={x - 6} y={-6} width={12} height={70} fill="#A88848" />)}
        <ellipse cx={-60} cy={-44} rx={30} ry={20} fill="#E8E4D8" stroke={LINE} strokeWidth={3} />
        <rect x={20} y={-50} width={14} height={20} fill="#F0ECE0" stroke={LINE} strokeWidth={2} />
        <path d="M80 -30 L110 -170" stroke="#8A6A3A" strokeWidth={14} />
        <path d="M84 -50 l-30 -10" stroke="#6A5030" strokeWidth={8} />
      </g>
      {/* chuồng lợn bên trái */}
      <g transform="translate(150 1460)">
        <path d="M-160 -200 L180 -200 L200 -250 L-180 -250Z" fill="#B89A5A" stroke={LINE} strokeWidth={4} />
        <rect x={-160} y={-200} width={340} height={240} fill="#8A7A64" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-150 + i * 46} y1={-200} x2={-150 + i * 46} y2={40} stroke="#5A4A3A" strokeWidth={6} />)}
        <rect x={-130} y={10} width={280} height={24} fill="#6A6058" stroke={LINE} strokeWidth={3} />
        {has("pig") &&
          [[-70, -30], [60, -20]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y + Math.sin(f / 12 + i) * 2})`}>
              <ellipse cx={0} cy={0} rx={56} ry={36} fill="#E8B8A8" stroke={LINE} strokeWidth={3} />
              <ellipse cx={50} cy={-6} rx={18} ry={14} fill="#F0C4B4" stroke={LINE} strokeWidth={3} />
            </g>
          ))}
      </g>
      {/* sân đất nện, chum nước */}
      <rect x={0} y={1500} width={W} height={420} fill={dusk ? "#A88A6A" : "#C8AA82"} />
      {Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={(i * 173) % 1080} cy={1540 + ((i * 89) % 360)} rx={30} ry={8} fill="#A88A64" opacity={0.5} />)}
      <g transform="translate(980 1560)">
        <ellipse cx={0} cy={0} rx={70} ry={24} fill="#6A4A30" stroke={LINE} strokeWidth={3} />
        <path d="M-70 0 Q-90 110 -40 160 L40 160 Q90 110 70 0Z" fill="#8A5A38" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={0} rx={56} ry={16} fill="#3A4A5A" />
      </g>
      {/* xe Cub cánh gián */}
      {has("cub") && (
        <g transform="translate(560 1700)">
          <circle cx={-150} cy={60} r={62} fill="#2A2A2E" stroke={LINE} strokeWidth={4} />
          <circle cx={150} cy={60} r={62} fill="#2A2A2E" stroke={LINE} strokeWidth={4} />
          <circle cx={-150} cy={60} r={22} fill="#A8A8B0" />
          <circle cx={150} cy={60} r={22} fill="#A8A8B0" />
          <path d="M-190 10 Q-170 -80 -80 -90 L40 -40 L120 -40 Q170 -80 180 10Z" fill="#8A4A2A" stroke={LINE} strokeWidth={4} />
          <rect x={-120} y={-130} width={150} height={30} rx={14} fill="#2A2224" stroke={LINE} strokeWidth={3} />
          <path d="M140 -40 L170 -170 L210 -180" stroke="#C8C8D0" strokeWidth={10} fill="none" />
          <circle cx={190} cy={-210} r={20} fill="#D8E0E8" stroke={LINE} strokeWidth={3} />
          <ellipse cx={170} cy={-100} rx={30} ry={22} fill="#E8E0C0" stroke={LINE} strokeWidth={3} />
        </g>
      )}
      {/* sân trống: vệt bánh xe */}
      {has("empty") && <path d="M380 1760 Q560 1720 760 1770 M380 1790 Q560 1750 760 1800" stroke="#8A6A48" strokeWidth={8} fill="none" opacity={0.7} strokeDasharray="22 12" />}
      {/* cổng tre bên phải: then cài, ổ khóa */}
      <g transform="translate(930 1420)">
        <rect x={-10} y={-260} width={24} height={300} fill="#8A7A4A" stroke={LINE} strokeWidth={3} />
        <rect x={130} y={-260} width={24} height={300} fill="#8A7A4A" stroke={LINE} strokeWidth={3} />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={20 + i * 18} y={-230} width={12} height={250} fill="#B8A060" stroke={LINE} strokeWidth={2} />)}
        <rect x={0} y={-140} width={150} height={14} fill="#7A5A30" stroke={LINE} strokeWidth={2} />
        {has("empty") && (
          <g>
            <rect x={60} y={-150} width={36} height={34} rx={6} fill="#C8A030" stroke={LINE} strokeWidth={3} />
            <path d="M68 -150 q10 -26 20 0" stroke="#A8A8B0" strokeWidth={5} fill="none" />
          </g>
        )}
      </g>
      {/* xe Dream ngoài ngõ (qua cổng) */}
      {has("dream") && (
        <g transform="translate(1040 1280) scale(0.6)">
          <circle cx={-110} cy={40} r={50} fill="#2A2A2E" />
          <circle cx={110} cy={40} r={50} fill="#2A2A2E" />
          <path d="M-150 0 Q-130 -70 -50 -70 L60 -40 L120 -40 Q150 -60 160 0Z" fill="#B82A2A" stroke={LINE} strokeWidth={4} />
        </g>
      )}
      {dusk && <rect width={W} height={H} fill="#F0A060" opacity={0.1} />}
    </g>
  );
};

/* ---------- Buồng ngủ nhà cấp bốn: vách vôi, giường gỗ mắc màn (trái), gầm giường tối, bàn nhỏ có đồng hồ con gà, đèn dầu, cửa buồng phải
 * (nằm giường: lie x≈0.34 y≈1240 size 480; ngồi mép giường: sit x≈0.4 y≈1500 size 520; quỳ nền: kneel x≈0.5 y≈1760 size 420)
 * variants: lamp (đèn dầu sáng) · torch (đèn pin rọi xuống gầm, mặt tượng trong bao) · bag (bao tải dưới gầm, tối) · dawn (tờ mờ) ---------- */
export const BuongKhai: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const lamp = has("lamp");
  const torch = has("torch");
  const bag = has("bag") || torch;
  const dark = !has("dawn") && !lamp;
  return (
    <g>
      <rect width={W} height={H} fill={lamp ? "#7A6648" : has("dawn") ? "#6A7080" : "#2A2C3A"} />
      {/* vách vôi, vết ố */}
      {Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={(i * 263) % 1080} cy={300 + ((i * 177) % 600)} rx={90} ry={32} fill="#000" opacity={0.08} />)}
      {/* cửa sổ song gỗ, trăng/tờ mờ */}
      <g transform="translate(700 520)">
        <rect x={-150} y={-160} width={300} height={300} fill={has("dawn") ? "#9AA8C0" : "#1A2440"} stroke={LINE} strokeWidth={6} />
        {[-90, -30, 30, 90].map((x) => <rect key={x} x={x - 8} y={-160} width={16} height={300} fill="#5A3A22" />)}
        {!lamp && <path d="M-150 140 L150 140 L260 700 L-60 700Z" fill="#B8C8F0" opacity={0.08} />}
      </g>
      {/* ảnh cưới nhỏ, nón treo */}
      <rect x={880} y={360} width={110} height={150} fill="#E8E0D0" stroke="#A88040" strokeWidth={8} />
      <path d="M940 560 L1000 620 L880 620Z" fill="#D8C890" stroke={LINE} strokeWidth={3} />
      {/* giường gỗ, màn */}
      <g>
        <rect x={-20} y={1100} width={640} height={60} fill="#6A4428" stroke={LINE} strokeWidth={5} />
        <rect x={-20} y={1160} width={640} height={30} fill="#5A3820" />
        {[20, 580].map((x) => <rect key={x} x={x} y={1190} width={30} height={230} fill="#4A2E1A" stroke={LINE} strokeWidth={3} />)}
        <path d="M0 640 L600 640 L600 1100 L0 1100Z" fill="#F4F1EA" opacity={0.16} />
        <path d="M0 640 L600 640" stroke="#E8E4DA" strokeWidth={6} opacity={0.5} />
        <rect x={40} y={1060} width={240} height={50} rx={20} fill="#C8B8A0" />
        <path d="M300 1060 Q440 1040 580 1070 L580 1100 L300 1100Z" fill="#7A5A8A" opacity={0.8} />
        {/* gầm giường tối */}
        <rect x={50} y={1190} width={530} height={230} fill="#0E0C12" opacity={0.85} />
      </g>
      {/* bao tải dứa dưới gầm */}
      {bag && (
        <g transform="translate(320 1340)">
          <path d="M-200 60 Q-220 -40 -120 -70 L140 -76 Q220 -40 200 60Z" fill="#D8D4C4" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={-190 + i * 40} y1={-66} x2={-200 + i * 40} y2={58} stroke="#A8A498" strokeWidth={2} />)}
          <path d="M-190 -10 L190 -10" stroke="#4A6AA8" strokeWidth={6} />
          {torch && (
            <g>
              <path d="M-120 -70 Q-40 -130 40 -76" fill="#2A2420" />
              <g transform="translate(-40 -40) scale(0.3)">
                <TuongPhatBa x={0} y={300} kind="old" />
              </g>
            </g>
          )}
        </g>
      )}
      {/* vệt đèn pin */}
      {torch && (
        <g style={{ mixBlendMode: "screen" }}>
          <path d="M880 1500 L250 1240 L300 1440Z" fill="#FFE8A0" opacity={0.28 + Math.sin(f / 5) * 0.03} />
          <ellipse cx={290} cy={1330} rx={160} ry={110} fill="#FFE8A0" opacity={0.35} />
        </g>
      )}
      {/* bàn nhỏ: đồng hồ con gà, đèn dầu, phích */}
      <g transform="translate(860 1180)">
        <rect x={-150} y={0} width={300} height={24} fill="#6A4428" stroke={LINE} strokeWidth={4} />
        {[-130, 130].map((x) => <rect key={x} x={x - 8} y={24} width={16} height={220} fill="#5A3820" />)}
        <g transform="translate(-70 -90)">
          <circle cx={0} cy={0} r={70} fill="#E8E4D8" stroke="#C83A2A" strokeWidth={10} />
          <line x1={0} y1={0} x2={0} y2={-46} stroke={LINE} strokeWidth={6} />
          <line x1={0} y1={0} x2={34} y2={-20} stroke={LINE} strokeWidth={6} />
          <path d={`M-18 30 l10 -16 l10 ${16 + Math.sin(f / 4) * 2}`} stroke="#C83A2A" strokeWidth={4} fill="#E8A030" />
          <rect x={-60} y={70} width={120} height={20} fill="#C83A2A" />
        </g>
        <g transform="translate(80 -10)">
          <path d="M-30 0 Q-36 -40 0 -46 Q36 -40 30 0Z" fill="#B8C4C8" stroke={LINE} strokeWidth={3} />
          <path d="M-14 -46 L-10 -120 L10 -120 L14 -46Z" fill="#E8EEF0" opacity={0.6} stroke={LINE} strokeWidth={2} />
          {lamp && <ellipse cx={0} cy={-86} rx={7} ry={16 + Math.sin(f / 3) * 2} fill="#FFB040" />}
        </g>
        <rect x={110} y={-130} width={40} height={130} rx={10} fill="#3A6A9A" stroke={LINE} strokeWidth={3} />
      </g>
      {lamp && <Glow x={940} y={1090} r={560} k={1} />}
      {/* cửa buồng (rèm) bên phải */}
      <rect x={1010} y={700} width={70} height={800} fill={lamp ? "#3A2A22" : "#121018"} />
      {/* nền đất */}
      <rect x={0} y={1420} width={W} height={500} fill={lamp ? "#6A5440" : "#2A2630"} />
      {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={(i * 197) % 1080} cy={1500 + i * 60} rx={60} ry={10} fill="#000" opacity={0.12} />)}
      {/* dép dưới gầm */}
      <ellipse cx={720} cy={1500} rx={50} ry={14} fill="#3A6A4A" />
      <ellipse cx={790} cy={1510} rx={50} ry={14} fill="#3A6A4A" />
      {dark && <rect width={W} height={H} fill="#06081A" opacity={torch ? 0.35 : 0.3} />}
    </g>
  );
};

/* ---------- Đầu ngõ tờ mờ sáng: lũy tre hai bên, ngõ đất, xe khách nhỏ đỗ, hai bóng người khiêng bao tải lên xe ---------- */
export const DauNgo: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 90], [0, 60], { extrapolateRight: "clamp" });
  return (
    <g>
      <defs>
        <linearGradient id="tcDnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A3050" />
          <stop offset="100%" stopColor="#8A8AA0" />
        </linearGradient>
      </defs>
      <rect width={W} height={1000} fill="url(#tcDnSky)" />
      <Tre x={80} y={1100} s={1.4} c="#1E2A26" />
      <Tre x={1000} y={1100} s={1.5} c="#1E2A26" />
      <path d="M360 1920 L480 980 L600 980 L760 1920Z" fill="#5A5460" />
      <rect x={0} y={1000} width={W} height={920} fill="#2A2834" opacity={0.6} />
      {/* xe khách nhỏ */}
      <g transform="translate(540 1060)">
        <rect x={-260} y={-220} width={520} height={220} rx={24} fill="#C8C0A8" stroke={LINE} strokeWidth={5} />
        <rect x={-260} y={-60} width={520} height={30} fill="#A83A2A" />
        {[-200, -110, -20, 70, 160].map((dx) => <rect key={dx} x={dx} y={-190} width={70} height={90} fill="#3A4458" stroke={LINE} strokeWidth={3} />)}
        <rect x={180} y={-190} width={60} height={180} fill="#2A2A34" stroke={LINE} strokeWidth={3} />
        {[-180, 180].map((dx) => <circle key={dx} cx={dx} cy={10} r={44} fill="#1A1A1E" />)}
        <ellipse cx={-250} cy={-40} rx={18} ry={12} fill="#FFE8A0" opacity={0.8} />
      </g>
      {/* hai bóng người khiêng bao */}
      <g transform={`translate(${380 + x} 1240)`}>
        {[-70, 70].map((dx) => (
          <g key={dx} transform={`translate(${dx} 0)`}>
            <circle cx={0} cy={-150} r={26} fill="#14121A" />
            <path d="M-30 -120 L30 -120 L36 40 L-36 40Z" fill="#14121A" />
          </g>
        ))}
        <path d="M-60 -90 Q0 -130 60 -90 Q70 -40 0 -36 Q-70 -40 -60 -90Z" fill="#B8B4A4" stroke={LINE} strokeWidth={3} />
      </g>
      <rect width={W} height={H} fill="#1A2040" opacity={0.2} />
    </g>
  );
};

/* ---------- Trong chùa làng: cột gỗ, hoành phi, gian thượng điện; bệ gỗ giữa (trống in bụi hoặc tượng mới), hàng tượng hai bên mờ,
 * hương án có mõ, chuông, nến (ngồi gõ mõ: sit x≈0.36 y≈1720 size 480; quỳ: kneel x≈0.5 y≈1760 size 460; đứng cạnh: x≈0.78 y≈1700)
 * variants: empty (bệ trống in bụi hình đáy tượng) · new (pho tượng mới thếp vàng) · old (pho tượng cũ, hồi ức) · dusk (chiều, ánh nến) ---------- */
export const ChuaTrong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dusk = has("dusk");
  return (
    <g>
      <rect width={W} height={H} fill={dusk ? "#3A2620" : "#4A3226"} />
      {/* ánh sáng xiên từ cửa */}
      <path d="M0 400 L260 400 L700 1920 L0 1920Z" fill="#FFE8B0" opacity={dusk ? 0.05 : 0.1} />
      {/* hoành phi */}
      <rect x={300} y={150} width={480} height={110} fill="#2A1A12" stroke={VANG} strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={350 + i * 105} y={175} width={70} height={60} fill={VANG} opacity={0.75} rx={6} />)}
      {/* cột gỗ hai bên, câu đối */}
      {[90, 990].map((x) => (
        <g key={x}>
          <rect x={x - 40} y={0} width={80} height={1600} fill="#6A2A1A" stroke={LINE} strokeWidth={5} />
          <rect x={x - 26} y={320} width={52} height={700} fill="#2A1A12" stroke={VANG} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={x - 14} y={360 + i * 130} width={28} height={80} fill={VANG} opacity={0.6} />)}
        </g>
      ))}
      {/* hàng tượng hai bên, mờ trong tối */}
      {[230, 850].map((x, i) => (
        <g key={x} opacity={0.5}>
          <rect x={x - 90} y={820} width={180} height={140} fill={SON} stroke={LINE} strokeWidth={3} />
          <TuongPhatBa x={x} y={810} s={0.42} kind="old" />
        </g>
      ))}
      {/* bệ giữa */}
      <g transform="translate(540 1040)">
        <rect x={-230} y={0} width={460} height={190} fill={SON} stroke={LINE} strokeWidth={6} />
        <rect x={-250} y={-20} width={500} height={30} fill="#6A1A10" stroke={LINE} strokeWidth={5} />
        {[-160, 0, 160].map((dx) => <path key={dx} d={`M${dx - 50} 60 q50 -40 100 0 q-50 60 -100 0Z`} fill={VANG} opacity={0.7} />)}
        {has("empty") && (
          <g>
            <ellipse cx={0} cy={-8} rx={190} ry={24} fill="#8A6A50" opacity={0.25} />
            <ellipse cx={0} cy={-8} rx={170} ry={18} fill="#2A1810" opacity={0.6} />
            {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-200 + i * 30} cy={-8 + ((i * 7) % 10) - 5} r={3} fill="#C8B89A" opacity={0.5} />)}
          </g>
        )}
        {(has("new") || has("old")) && <TuongPhatBa x={0} y={-30} s={1.05} kind={has("new") ? "new" : "old"} />}
      </g>
      {has("new") && <Glow x={540} y={720} r={420} k={0.7} />}
      {/* hương án: bát hương, nến, mõ, chuông */}
      <g transform="translate(540 1380)">
        <rect x={-380} y={0} width={760} height={60} fill="#6A2A1A" stroke={LINE} strokeWidth={5} />
        <rect x={-360} y={60} width={720} height={200} fill="#5A2216" stroke={LINE} strokeWidth={4} />
        <path d="M-60 0 Q-56 -70 0 -76 Q56 -70 60 0Z" fill="#B88A40" stroke={LINE} strokeWidth={4} />
        <Khoi x={0} y={-70} n={3} />
        {[-260, 260].map((x) => (
          <g key={x}>
            <rect x={x - 12} y={-100} width={24} height={100} fill="#E8C040" stroke={LINE} strokeWidth={2} />
            <ellipse cx={x} cy={-108 + Math.sin(f / 4 + x) * 1.5} rx={9} ry={15} fill="#FFA040" />
          </g>
        ))}
        {/* mõ đỏ */}
        <g transform="translate(-170 -40)">
          <ellipse cx={0} cy={0} rx={60} ry={44} fill="#A82A1A" stroke={LINE} strokeWidth={4} />
          <path d="M-46 4 Q0 24 46 4" stroke="#5A1A10" strokeWidth={6} fill="none" />
        </g>
        {/* chuông đồng (bát) */}
        <g transform="translate(170 -30)">
          <path d="M-56 -30 Q-50 30 0 34 Q50 30 56 -30Z" fill="#B8903A" stroke={LINE} strokeWidth={4} />
          <ellipse cx={0} cy={-30} rx={56} ry={12} fill="#8A6A28" />
        </g>
      </g>
      {[300, 780].map((x) => <Glow key={x} x={x} y={1290} r={260} k={0.9} />)}
      {/* bụi bay trong vệt nắng */}
      {!dusk &&
        Array.from({ length: 18 }).map((_, i) => {
          const x = (i * 59 + f * 0.6) % 600;
          const y = 500 + ((i * 97 + f * 0.8) % 1200);
          return <circle key={i} cx={x + y * 0.2} cy={y} r={2.5} fill="#FFF4D0" opacity={0.6} />;
        })}
      {/* nền gạch */}
      <rect x={0} y={1640} width={W} height={280} fill="#7A5A48" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={1660 + i * 56} x2={W} y2={1660 + i * 56} stroke="#5A4034" strokeWidth={3} />)}
      {Array.from({ length: 10 }).map((_, i) => <line key={`v${i}`} x1={i * 120} y1={1640} x2={i * 120 - 30} y2={1920} stroke="#5A4034" strokeWidth={3} />)}
      {/* tiền cảnh: chiếu, khánh treo mép phải */}
      <rect x={300} y={1700} width={480} height={200} fill="#C8A860" opacity={0.85} />
      <g transform={`translate(1000 300) rotate(${Math.sin(f / 40) * 1.5})`}>
        <line x1={0} y1={-300} x2={0} y2={0} stroke="#3A2A20" strokeWidth={6} />
        <path d="M-90 0 Q0 -30 90 0 L70 50 Q0 30 -70 50Z" fill="#7A8A6A" stroke={LINE} strokeWidth={4} />
      </g>
    </g>
  );
};

/* ---------- Sân chùa: cổng tam quan sau lưng người xem nhìn vào tòa chùa mái cong, sân gạch, cây đại, gác chuông nhỏ
 * (đứng sân: y≈1740 size 560; đứng bậc thềm: x≈0.5 y≈1380 size 520; ngồi hiên: sit x≈0.2 y≈1420 size 460; cuối sân sát cổng: x≈0.86 y≈1820 size 640)
 * variants: crowd (đông người, bóng đứng) · ruoc (kiệu phủ đỏ có tượng mới, cờ phướn, đông người) · morning ---------- */
export const SanChua: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ruoc = has("ruoc");
  return (
    <g>
      <defs>
        <linearGradient id="tcScSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9CC4E0" />
          <stop offset="100%" stopColor="#F2EEDC" />
        </linearGradient>
      </defs>
      <rect width={W} height={800} fill="url(#tcScSky)" />
      <Tre x={60} y={760} s={1} />
      <Tre x={1020} y={760} s={1} />
      {/* tòa chùa mái cong */}
      <g transform="translate(540 980)">
        <path d="M-470 -260 Q-440 -280 -420 -330 L420 -330 Q440 -280 470 -260Z" fill="#6A4A3A" stroke={LINE} strokeWidth={5} />
        <path d="M-470 -260 q-30 -14 -40 -60 M470 -260 q30 -14 40 -60" stroke="#6A4A3A" strokeWidth={14} fill="none" />
        {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={-420 + i * 44} y1={-326} x2={-440 + i * 46} y2={-264} stroke="#4E3428" strokeWidth={3} />)}
        <path d="M-260 -330 Q-240 -360 -220 -400 L220 -400 Q240 -360 260 -330Z" fill="#5A3E30" stroke={LINE} strokeWidth={4} />
        <path d="M-40 -400 Q0 -440 40 -400" fill="#C8A040" stroke={LINE} strokeWidth={3} />
        <rect x={-430} y={-260} width={860} height={300} fill="#D8C8A8" stroke={LINE} strokeWidth={5} />
        {[-330, -110, 110, 330].map((x) => <rect key={x} x={x - 70} y={-200} width={140} height={240} fill="#3A2218" stroke={LINE} strokeWidth={4} />)}
        {[-430, -220, 0, 220, 430].map((x) => <rect key={x} x={x - 16} y={-260} width={32} height={300} fill="#7A2A1A" stroke={LINE} strokeWidth={3} />)}
        <rect x={-460} y={40} width={920} height={60} fill="#A89A80" stroke={LINE} strokeWidth={4} />
        <rect x={-380} y={100} width={760} height={40} fill="#B8AA90" stroke={LINE} strokeWidth={3} />
      </g>
      {/* gác chuông nhỏ trái, cây đại phải */}
      <g transform="translate(130 1180)">
        <rect x={-70} y={-260} width={140} height={260} fill="#D8C8A8" stroke={LINE} strokeWidth={4} />
        <path d="M-100 -260 L0 -340 L100 -260Z" fill="#6A4A3A" stroke={LINE} strokeWidth={4} />
        <path d={`M-30 -230 Q-34 -150 0 -146 Q34 -150 30 -230Z`} fill="#8A7A4A" stroke={LINE} strokeWidth={3} transform={`rotate(${Math.sin(f / 30) * 2} 0 -230)`} />
      </g>
      <g transform="translate(940 1300)">
        <path d="M0 0 Q-10 -160 20 -260 M20 -200 Q80 -260 120 -280 M10 -160 Q-60 -220 -110 -230" stroke="#7A6A5A" strokeWidth={18} fill="none" />
        {[[-110, -250], [10, -300], [120, -300], [60, -230]].map(([x, y], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={70} ry={40} fill="#5E8A44" />
            {[0, 1, 2].map((k) => <circle key={k} cx={x - 30 + k * 30} cy={y - 26 + Math.sin(f / 20 + i + k) * 2} r={10} fill="#FFF6E8" stroke="#E8C860" strokeWidth={3} />)}
          </g>
        ))}
      </g>
      {/* sân gạch */}
      <rect x={0} y={1120} width={W} height={800} fill="#B88E70" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={1150 + i * 88} x2={W} y2={1150 + i * 88} stroke="#9A7258" strokeWidth={3} />)}
      {Array.from({ length: 14 }).map((_, i) => <line key={`v${i}`} x1={540 + (i - 7) * 60} y1={1120} x2={540 + (i - 7) * 200} y2={1920} stroke="#9A7258" strokeWidth={3} />)}
      {/* lư hương đá giữa sân */}
      <g transform="translate(540 1300)">
        <rect x={-40} y={-20} width={80} height={90} fill="#8A8A82" stroke={LINE} strokeWidth={4} />
        <path d="M-80 -20 Q-70 -90 0 -96 Q70 -90 80 -20Z" fill="#9A9A90" stroke={LINE} strokeWidth={4} />
        <Khoi x={0} y={-90} n={5} s={0.9} />
      </g>
      {/* đám đông (bóng) */}
      {(has("crowd") || ruoc) &&
        Array.from({ length: 14 }).map((_, i) => {
          const x = 60 + i * 74 + (i % 2) * 20;
          const y = 1240 + (i % 3) * 24;
          const c = ["#5E5446", "#6A4E5A", "#4E5A6A", "#7A5A3A"][i % 4];
          return (
            <g key={i} transform={`translate(${x} ${y + Math.sin(f / 25 + i) * 1.5}) scale(0.8)`} opacity={0.92}>
              <path d="M-34 40 L-36 -60 Q-34 -98 0 -100 Q34 -98 36 -60 L34 40Z" fill={c} stroke={LINE} strokeWidth={2.5} />
              <path d="M-36 -60 Q-44 -20 -40 10 M36 -60 Q44 -20 40 10" stroke={c} strokeWidth={14} fill="none" />
              <circle cx={0} cy={-124} r={26} fill="#D8AA84" stroke={LINE} strokeWidth={2.5} />
              {i % 3 === 0 ? (
                <path d="M-46 -128 L0 -176 L46 -128Z" fill="#E8D8A0" stroke={LINE} strokeWidth={2} />
              ) : i % 3 === 1 ? (
                <path d="M-26 -132 Q0 -160 26 -132 Q20 -146 0 -150 Q-20 -146 -26 -132Z" fill="#2A2224" />
              ) : (
                <path d="M-28 -128 Q0 -164 28 -128 L24 -138 Q0 -156 -24 -138Z" fill={i % 2 ? "#8A8682" : "#2A2224"} />
              )}
            </g>
          );
        })}
      {/* kiệu, cờ phướn */}
      {ruoc && (
        <g>
          {[160, 360, 720, 920].map((x, i) => (
            <g key={x} transform={`translate(${x} 1200)`}>
              <line x1={0} y1={0} x2={0} y2={-420} stroke="#6A4A2A" strokeWidth={8} />
              <path d={`M0 -410 L${70 + Math.sin(f / 10 + i) * 10} -390 L${60 + Math.sin(f / 10 + i) * 14} -240 L0 -260Z`} fill={["#D83A2A", "#E8C040", "#3A7A4A", "#2A5A9A"][i]} stroke={LINE} strokeWidth={2} />
            </g>
          ))}
          <g transform="translate(540 1520)">
            <rect x={-260} y={-20} width={520} height={40} fill="#A82A1A" stroke={LINE} strokeWidth={4} />
            <path d="M-300 20 L300 20 L280 120 L-280 120Z" fill="#C83A2A" stroke={LINE} strokeWidth={4} />
            {[-240, 240].map((x) => <rect key={x} x={x - 14} y={-300} width={28} height={300} fill="#C8A040" stroke={LINE} strokeWidth={3} />)}
            <path d="M-270 -300 Q0 -380 270 -300 L250 -270 Q0 -340 -250 -270Z" fill="#C83A2A" stroke={LINE} strokeWidth={4} />
            <TuongPhatBa x={0} y={-30} s={0.62} kind="new" />
            {[-180, -60, 60, 180].map((x) => <path key={x} d={`M${x} 120 l20 30 l20 -30Z`} fill={VANG} />)}
          </g>
          <Glow x={540} y={1300} r={300} k={0.5} />
        </g>
      )}
      {/* tiền cảnh: mép cổng tam quan */}
      <rect x={-20} y={0} width={70} height={1920} fill="#5A3A2A" stroke={LINE} strokeWidth={4} />
      <rect x={1030} y={0} width={70} height={1920} fill="#5A3A2A" stroke={LINE} strokeWidth={4} />
      <path d="M-20 0 L1100 0 L1100 70 Q540 120 -20 70Z" fill="#4A2E22" />
    </g>
  );
};

/* ---------- Ngõ làng nghề Sơn Đồng 1997: nhà thấp mái ngói, xưởng mái tôn, khúc gỗ mít vàng chất dọc ngõ, hàng tượng mộc chưa sơn, phoi bay
 * (đứng ngõ: y≈1720 size 600) ---------- */
export const SonDong: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="tcSdSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A8C8DC" />
          <stop offset="100%" stopColor="#F4EAD0" />
        </linearGradient>
      </defs>
      <rect width={W} height={1200} fill="url(#tcSdSky)" />
      {/* cuối ngõ: nhà xa, cây */}
      <ellipse cx={540} cy={980} rx={200} ry={110} fill="#6A8A5A" />
      <rect x={430} y={980} width={220} height={200} fill="#D8C8A8" stroke={LINE} strokeWidth={3} />
      <path d="M410 990 L540 920 L670 990Z" fill="#A85A3A" stroke={LINE} strokeWidth={3} />
      <rect x={510} y={1080} width={60} height={100} fill="#3A2A22" />
      {/* hai dãy nhà hai bên ngõ, hội tụ */}
      <path d="M0 300 L420 780 L420 1180 L0 1500Z" fill="#D8C8A0" stroke={LINE} strokeWidth={4} />
      <path d="M0 260 L440 760 L420 780 L0 300Z" fill="#A85A3A" />
      <path d="M1080 340 L660 780 L660 1180 L1080 1500Z" fill="#C8C0B0" stroke={LINE} strokeWidth={4} />
      <path d="M1080 300 L640 760 L660 780 L1080 340Z" fill="#8A8A90" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={60 + i * 110} y={760 + i * 90} width={70} height={240 - i * 40} fill="#3A2A22" transform={`skewY(${-8})`} opacity={0.8} />
      ))}
      {/* biển hiệu */}
      <rect x={720} y={640} width={260} height={70} fill="#C83A2A" stroke={LINE} strokeWidth={3} transform="skewY(-10)" />
      <text x={850} y={830} textAnchor="middle" fontSize={34} fontWeight={800} fill="#F4E0A0" fontFamily="sans-serif" transform="skewY(-10)">TƯỢNG GỖ</text>
      {/* ngõ */}
      <path d="M420 1180 L660 1180 L1080 1920 L0 1920Z" fill="#B8A888" />
      {/* khúc gỗ mít chất bên trái */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${120 + (i % 3) * 120} ${1500 + Math.floor(i / 3) * -90})`}>
          <rect x={-90} y={-50} width={200} height={100} fill="#C8963A" stroke={LINE} strokeWidth={4} />
          <ellipse cx={110} cy={0} rx={30} ry={50} fill="#E8C070" stroke={LINE} strokeWidth={4} />
          {[0, 1, 2].map((k) => <ellipse key={k} cx={110} cy={0} rx={8 + k * 8} ry={14 + k * 12} fill="none" stroke="#B88838" strokeWidth={2} />)}
        </g>
      ))}
      {/* hàng tượng mộc bên phải */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${720 + i * 90} ${1320 + i * 80}) scale(${0.36 + i * 0.06})`}>
          <TuongPhatBa x={0} y={0} kind="raw" />
        </g>
      ))}
      {/* phoi gỗ bay */}
      {Array.from({ length: 16 }).map((_, i) => {
        const x = (i * 113 + f * 1.2) % 1080;
        const y = 1100 + ((i * 71 + f * 2) % 700);
        return <path key={i} d={`M${x} ${y} q8 -6 16 0`} stroke="#E8C880" strokeWidth={4} fill="none" opacity={0.8} />;
      })}
      {/* tiền cảnh: phoi gỗ chất */}
      <path d="M0 1920 Q120 1820 260 1860 Q380 1800 520 1920Z" fill="#E8C880" stroke="#B89048" strokeWidth={3} />
    </g>
  );
};

/* ---------- Xưởng tạc của cụ Bảy: mái tôn, nắng xiên qua khe, giá đục, vồ, bàn mài, nồi sơn, tượng mộc dở, phoi gỗ đầy nền
 * (ngồi tạc: sit x≈0.36 y≈1660 size 520, pose carve; đứng sau: x≈0.74 y≈1640 size 560)
 * variants: khuc (khúc gỗ mít lớn dựng giữa) · rough (pho tượng đang đẽo phôi) · new (pho tượng mới thếp vàng xong) · home (xưởng nhỏ ở nhà, hôm nay, tượng nhỏ) · mai (bàn mài tiền cảnh, nước đỏ) ---------- */
export const XuongTac: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const home = has("home");
  return (
    <g>
      <rect width={W} height={H} fill={home ? "#6A5444" : "#5A4636"} />
      {/* mái tôn, khe nắng */}
      <path d="M0 0 L1080 0 L1080 220 L0 320Z" fill="#7A7A80" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 80} y1={0} x2={i * 80} y2={320 - i * 7} stroke="#5A5A60" strokeWidth={4} />)}
      {[260, 720].map((x, i) => (
        <path key={x} d={`M${x} 300 L${x + 40} 290 L${x + 420} 1920 L${x + 220} 1920Z`} fill="#FFE8B0" opacity={0.12 + Math.sin(f / 30 + i) * 0.02} />
      ))}
      {/* tường gạch không trát */}
      {Array.from({ length: 16 }).map((_, r) => Array.from({ length: 10 }).map((_, c) => (
        <rect key={`${r}-${c}`} x={c * 112 - (r % 2) * 56} y={320 + r * 50} width={108} height={46} fill={(r + c) % 3 ? "#9A6A4A" : "#8A5A3E"} opacity={0.6} />
      )))}
      {/* giá đục trên tường */}
      <g transform="translate(220 640)">
        <rect x={-160} y={0} width={320} height={20} fill="#6A4428" stroke={LINE} strokeWidth={3} />
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={i} transform={`translate(${-140 + i * 35} 10)`}>
            <rect x={-6} y={-90} width={12} height={70} fill="#C8A060" stroke={LINE} strokeWidth={2} />
            <rect x={-3} y={-20} width={6} height={50} fill="#A8A8B0" />
          </g>
        ))}
      </g>
      {/* ảnh thờ tổ nghề nhỏ, lịch */}
      <rect x={820} y={560} width={120} height={150} fill="#E8E0D0" stroke="#A88040" strokeWidth={8} />
      <rect x={830} y={760} width={90} height={120} fill="#F4F0E8" stroke={LINE} strokeWidth={3} />
      <rect x={830} y={760} width={90} height={34} fill="#C83A2A" />
      {/* tượng mộc dở trên kệ phải */}
      {!home &&
        [0, 1].map((i) => (
          <g key={i} transform={`translate(${880 + i * 120} ${1180}) scale(0.32)`}>
            <TuongPhatBa x={0} y={0} kind={i ? "rough" : "raw"} />
          </g>
        ))}
      {!home && <rect x={780} y={1190} width={300} height={24} fill="#6A4428" stroke={LINE} strokeWidth={3} />}
      {/* khúc gỗ mít / tượng giữa xưởng */}
      {has("khuc") && (
        <g transform="translate(560 1520)">
          <rect x={-120} y={-460} width={240} height={460} rx={30} fill="#C8963A" stroke={LINE} strokeWidth={5} />
          <ellipse cx={0} cy={-460} rx={120} ry={34} fill="#E8C070" stroke={LINE} strokeWidth={4} />
          {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={0} cy={-460} rx={20 + k * 26} ry={6 + k * 7} fill="none" stroke="#B88838" strokeWidth={2} />)}
          {[-80, -20, 50].map((dx, i) => <path key={i} d={`M${dx} -${380 - i * 90} q20 30 0 70`} stroke="#A87A30" strokeWidth={3} fill="none" />)}
        </g>
      )}
      {has("rough") && <TuongPhatBa x={560} y={1500} s={0.9} kind="rough" />}
      {has("new") && (
        <g>
          <TuongPhatBa x={560} y={1500} s={0.95} kind="new" />
          <Glow x={560} y={1200} r={380} k={0.6} />
        </g>
      )}
      {home && (
        <g>
          <rect x={620} y={1420} width={300} height={30} fill="#6A4428" stroke={LINE} strokeWidth={3} />
          <TuongPhatBa x={770} y={1400} s={0.42} kind="raw" />
          <rect x={60} y={700} width={240} height={280} fill="#9AB8C8" stroke={LINE} strokeWidth={6} />
          <path d="M60 980 L300 980 L420 1600 L0 1600Z" fill="#FFF4D0" opacity={0.12} />
        </g>
      )}
      {/* nồi sơn ta, lá vàng quỳ trên bàn trái */}
      {!home && (
        <g transform="translate(150 1360)">
          <rect x={-130} y={0} width={260} height={24} fill="#6A4428" stroke={LINE} strokeWidth={3} />
          {[-110, 110].map((x) => <rect key={x} x={x - 8} y={24} width={16} height={200} fill="#5A3820" />)}
          <ellipse cx={-50} cy={-30} rx={56} ry={20} fill="#2A1A14" stroke={LINE} strokeWidth={3} />
          <path d="M-106 -30 L-96 0 L-4 0 L6 -30" fill="#4A3A30" stroke={LINE} strokeWidth={3} />
          <ellipse cx={-50} cy={-30} rx={44} ry={14} fill="#8A1E12" />
          <rect x={30} y={-20} width={80} height={18} fill="#E8C040" stroke={LINE} strokeWidth={2} />
          <rect x={40} y={-34} width={70} height={14} fill="#F0D060" stroke={LINE} strokeWidth={2} />
        </g>
      )}
      {/* nền phoi gỗ */}
      <rect x={0} y={1600} width={W} height={320} fill="#8A6A4A" />
      {Array.from({ length: 60 }).map((_, i) => (
        <path key={i} d={`M${(i * 71) % 1080} ${1620 + ((i * 53) % 290)} q10 -8 22 0`} stroke="#E8C880" strokeWidth={4} fill="none" opacity={0.75} />
      ))}
      {/* tiền cảnh: bàn mài */}
      {has("mai") && (
        <g transform="translate(560 1860)">
          <rect x={-300} y={-80} width={600} height={120} fill="#6A6A6A" stroke={LINE} strokeWidth={4} />
          <rect x={-260} y={-110} width={520} height={40} fill="#8A8A86" stroke={LINE} strokeWidth={3} />
          <ellipse cx={0} cy={-96} rx={200} ry={10} fill="#A84A3A" opacity={0.6 + Math.sin(f / 10) * 0.1} />
        </g>
      )}
      {/* phoi bay trong nắng */}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 300 + ((i * 97 + f * 0.8) % 500);
        const y = 400 + ((i * 131 + f * 1.4) % 1200);
        return <circle key={i} cx={x} cy={y} r={2.5} fill="#FFF0C8" opacity={0.7} />;
      })}
    </g>
  );
};

/* ---------- Cận cảnh ---------- */
const NenCan: React.FC<{ c: string; id: string }> = ({ c, id }) => (
  <>
    <defs>
      <radialGradient id={`tcCan${id}`} cx="50%" cy="50%" r="62%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#tcCan${id})`} />
  </>
);

/* mặt pho Phật Bà trong miệng bao tải dứa, dưới ánh đèn pin (khung đẹp nhất, ảnh bìa) */
const MatTuong: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [0, 40], [0, 1], { extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#2A2420" id="mt" />
      <g transform="translate(540 1060)">
        {/* bao tải */}
        <path d="M-480 520 Q-520 -100 -380 -300 L380 -300 Q520 -100 480 520Z" fill="#D8D4C4" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={-460 + i * 44} y1={-290} x2={-480 + i * 44} y2={520} stroke="#A8A498" strokeWidth={3} />)}
        <path d="M-470 200 L470 200" stroke="#4A6AA8" strokeWidth={10} />
        <g transform={`translate(0 ${(1 - open) * 60})`}>
          <TuongPhatBa x={0} y={480} s={1.45} kind="old" />
        </g>
        {/* mép bao vén */}
        <path d={`M-380 -300 Q-200 ${-420 + open * 120} 0 -300 Q200 ${-420 + open * 120} 380 -300 Q200 -200 0 -230 Q-200 -200 -380 -300Z`} fill="#C8C4B4" stroke={LINE} strokeWidth={5} />
      </g>
      {/* bàn tay phụ nữ trẻ vén mép bao */}
      <g transform="translate(860 700) rotate(-30)">
        <path d="M-50 200 L-40 0 Q-40 -30 -20 -40 L40 -40 Q60 -30 56 0 L66 200Z" fill="#E8C4A4" stroke={LINE} strokeWidth={4} />
        {[-30, -8, 14, 36].map((dx, i) => <path key={i} d={`M${dx} -36 q-4 -50 6 -60 q12 2 10 60`} fill="#E8C4A4" stroke={LINE} strokeWidth={3} />)}
      </g>
      {/* đèn pin */}
      <g style={{ mixBlendMode: "screen" }}>
        <ellipse cx={540} cy={780} rx={360} ry={420} fill="#FFE8A0" opacity={0.28 + Math.sin(f / 6) * 0.03} />
      </g>
      <rect width={W} height={H} fill="#06081A" opacity={0.12} />
    </g>
  );
};

/* bàn tay phải gầy, năm ngón khum, trên chiếu, đèn dầu */
const TayKhumCan: React.FC = () => (
  <g>
    <NenCan c="#6A5440" id="tk" />
    <rect x={0} y={1300} width={W} height={620} fill="#B89A60" opacity={0.5} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={1320 + i * 50} x2={W} y2={1320 + i * 50} stroke="#8A7040" strokeWidth={3} opacity={0.5} />)}
    <TayKhum x={540} y={1100} s={2} r={-8} thin={0.62} c="#B8845A" />
    <Glow x={900} y={500} r={500} k={0.6} />
  </g>
);

/* đồng hồ con gà chỉ hai giờ, trong bóng tối */
const DongHo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#2A2C40" id="dh" />
      <rect x={0} y={1400} width={W} height={520} fill="#3A2A20" />
      <g transform="translate(540 960)">
        <circle cx={0} cy={0} r={330} fill="#E8E4D8" stroke="#C83A2A" strokeWidth={36} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return <text key={i} x={Math.sin(a) * 250} y={-Math.cos(a) * 250 + 22} textAnchor="middle" fontSize={60} fontWeight={800} fill="#2A2A30" fontFamily="sans-serif">{i === 0 ? 12 : i}</text>;
        })}
        <line x1={0} y1={0} x2={0} y2={-230} stroke={LINE} strokeWidth={14} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.sin((60 * Math.PI) / 180) * 150} y2={-Math.cos((60 * Math.PI) / 180) * 150} stroke={LINE} strokeWidth={20} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.sin((f * 6 * Math.PI) / 180 / 30) * 260} y2={-Math.cos((f * 6 * Math.PI) / 180 / 30) * 260} stroke="#C83A2A" strokeWidth={5} />
        <circle cx={0} cy={0} r={20} fill={LINE} />
        {/* con gà mổ thóc */}
        <g transform={`translate(0 130) rotate(${Math.sin(f / 4) * 12} 0 0)`}>
          <ellipse cx={0} cy={0} rx={60} ry={40} fill="#E8A030" stroke={LINE} strokeWidth={4} />
          <circle cx={50} cy={-30} r={26} fill="#E8A030" stroke={LINE} strokeWidth={4} />
          <path d="M70 -26 L96 -18 L70 -12Z" fill="#E8C040" />
          <path d="M40 -56 q10 -20 24 -4" fill="#D83A2A" />
        </g>
      </g>
      <rect width={W} height={H} fill="#06081A" opacity={0.25} />
    </g>
  );
};

/* hai cánh tay đặt cạnh nhau trên chiếu: trái khỏe, phải teo như que củi */
const TayTeo: React.FC = () => (
  <g>
    <NenCan c="#7A6448" id="tt" />
    <rect x={0} y={0} width={W} height={H} fill="#B89A60" opacity={0.3} />
    {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={0} y1={i * 66} x2={W} y2={i * 66} stroke="#8A7040" strokeWidth={3} opacity={0.4} />)}
    <TayKhum x={330} y={1200} s={1.7} r={-4} open thin={1.25} c="#B8845A" />
    <TayKhum x={760} y={1220} s={1.7} r={4} thin={0.55} c="#B8845A" />
  </g>
);

/* bát vỡ trên chiếu, cơm vãi, bàn tay khum */
const BatVo: React.FC = () => (
  <g>
    <NenCan c="#7A6448" id="bv" />
    <rect x={0} y={900} width={W} height={1020} fill="#C8A860" opacity={0.6} />
    {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={0} y1={920 + i * 64} x2={W} y2={920 + i * 64} stroke="#8A7040" strokeWidth={3} opacity={0.5} />)}
    {/* mâm, đĩa rau */}
    <ellipse cx={540} cy={760} rx={420} ry={120} fill="#C8A060" stroke={LINE} strokeWidth={5} />
    <ellipse cx={420} cy={740} rx={100} ry={34} fill="#F4F4F0" stroke={LINE} strokeWidth={3} />
    <ellipse cx={420} cy={734} rx={80} ry={24} fill="#6AA04A" />
    {/* mảnh bát */}
    {[[-120, 0, -20], [40, 30, 30], [140, -20, 70]].map(([dx, dy, r], i) => (
      <path key={i} d="M-70 0 Q-60 60 0 66 Q50 60 60 10 L20 -10 L-10 14Z" fill="#F0F0EC" stroke={LINE} strokeWidth={4} transform={`translate(${540 + dx} ${1200 + dy}) rotate(${r})`} />
    ))}
    <path d="M440 1200 q20 -10 40 0" stroke="#3A6AB0" strokeWidth={5} fill="none" />
    {Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={400 + ((i * 37) % 320)} cy={1250 + ((i * 53) % 140)} rx={6} ry={3.5} fill="#FAFAF6" />)}
    <TayKhum x={860} y={1400} s={1.3} r={-30} thin={0.6} c="#B8845A" />
  </g>
);

/* cổng tre cài then, ổ khóa nguyên, sân trống có vệt bánh xe */
const CongThen: React.FC = () => (
  <g>
    <NenCan c="#A89070" id="ct" />
    <rect x={0} y={1300} width={W} height={620} fill="#C8AA82" />
    <path d="M100 1700 Q540 1620 1000 1720 M100 1760 Q540 1680 1000 1780" stroke="#8A6A48" strokeWidth={12} fill="none" strokeDasharray="34 18" opacity={0.7} />
    <g transform="translate(540 900)">
      {[-420, 380].map((x) => <rect key={x} x={x} y={-500} width={60} height={900} fill="#8A7A4A" stroke={LINE} strokeWidth={5} />)}
      {Array.from({ length: 13 }).map((_, i) => <rect key={i} x={-350 + i * 56} y={-460} width={40} height={820} fill="#B8A060" stroke={LINE} strokeWidth={3} />)}
      <rect x={-380} y={-40} width={760} height={60} fill="#7A5A30" stroke={LINE} strokeWidth={4} />
      <rect x={-50} y={-70} width={100} height={110} rx={14} fill="#C8A030" stroke={LINE} strokeWidth={5} />
      <path d="M-26 -70 q26 -70 52 0" stroke="#A8A8B0" strokeWidth={14} fill="none" />
      <circle cx={0} cy={-10} r={10} fill={LINE} />
    </g>
  </g>
);

/* bàn tay phải khum có cán vồ buộc dây gai vào lòng bàn tay */
const VoBuoc: React.FC = () => {
  const f = useCurrentFrame();
  const hit = Math.abs(Math.sin(f / 8));
  return (
    <g>
      <NenCan c="#8A6A4A" id="vb" />
      <rect x={0} y={1400} width={W} height={520} fill="#8A6A4A" />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${(i * 71) % 1080} ${1440 + ((i * 53) % 440)} q10 -8 22 0`} stroke="#E8C880" strokeWidth={4} fill="none" />)}
      <g transform={`rotate(${-20 + hit * 14} 640 1100)`}>
        <TayKhum x={640} y={1100} s={1.6} r={-70} thin={0.66} c="#B8845A" />
        {/* cán vồ + đầu vồ */}
        <rect x={420} y={880} width={36} height={300} fill="#A87A40" stroke={LINE} strokeWidth={4} transform="rotate(-70 438 1030)" />
        <rect x={160} y={960} width={180} height={120} rx={20} fill="#7A5030" stroke={LINE} strokeWidth={5} />
        {/* dây buộc */}
        {[0, 1, 2].map((k) => <path key={k} d={`M${540 + k * 18} 1000 q-30 60 10 110`} stroke="#D8C890" strokeWidth={8} fill="none" />)}
      </g>
    </g>
  );
};

/* nhát đục đầu tiên vào khúc gỗ mít */
const NhatDuc: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f % 30) / 30;
  const fly = interpolate(f % 30, [0, 30], [0, 1]);
  return (
    <g>
      <NenCan c="#B88A4A" id="nd" />
      <rect x={160} y={300} width={760} height={1500} rx={60} fill="#C8963A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${220 + i * 60} 320 Q${240 + i * 60 + Math.sin(i) * 30} 1000 ${210 + i * 60} 1780`} stroke="#B88838" strokeWidth={3} fill="none" />)}
      {/* vết đục mới, gỗ vàng tươi */}
      <path d="M420 900 Q540 860 640 920 L620 960 Q540 920 440 950Z" fill="#F0D080" stroke="#A87A30" strokeWidth={3} />
      {/* đục */}
      <g transform={`translate(${560 + (t < 0.2 ? 6 : 0)} 860) rotate(-40)`}>
        <rect x={-14} y={-360} width={28} height={220} fill="#C8A060" stroke={LINE} strokeWidth={4} />
        <path d="M-12 -140 L12 -140 L10 0 L-10 0Z" fill="#B8B8C0" stroke={LINE} strokeWidth={3} />
      </g>
      {/* phoi bắn */}
      {[0, 1, 2, 3].map((k) => (
        <path key={k} d={`M${600 + fly * (60 + k * 30)} ${900 - fly * (80 + k * 40) + fly * fly * 200} q10 -8 22 0`} stroke="#F4D890" strokeWidth={5} fill="none" opacity={1 - fly} />
      ))}
      <TayKhum x={820} y={1500} s={1.1} r={-60} thin={0.75} c="#B8845A" />
    </g>
  );
};

/* mặt pho tượng mới sơn son thếp vàng, ánh nến */
const MatTuongMoi: React.FC = () => (
  <g>
    <NenCan c="#7A3A22" id="mm" />
    <TuongPhatBa x={540} y={2050} s={2.6} kind="new" />
    <Glow x={200} y={1300} r={420} k={0.9} />
    <Glow x={880} y={1300} r={420} k={0.9} />
  </g>
);

/* năm ngón tay phải duỗi thẳng trên chiếu trong nắng sớm qua song cửa */
const TayDuoi: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [10, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#C8A870" id="td" />
      {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={0} y1={i * 100} x2={W} y2={i * 100} stroke="#8A7040" strokeWidth={3} opacity={0.4} />)}
      {/* vệt nắng song cửa */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${200 + i * 170} 0 L${300 + i * 170} 0 L${500 + i * 170} 1920 L${400 + i * 170} 1920Z`} fill="#FFF4D0" opacity={0.18} />)}
      <g opacity={1 - t}>
        <TayKhum x={540} y={1180} s={1.9} r={-6} thin={0.7} c="#B8845A" />
      </g>
      <g opacity={t}>
        <TayKhum x={540} y={1180} s={1.9} r={-6} open thin={0.75} c="#B8845A" />
      </g>
    </g>
  );
};

const CLOSEUP_TC_LIST: Record<string, [string, React.FC]> = {
  matTuong: ["mặt pho Phật Bà gỗ sơn son thếp vàng sờn trong miệng bao tải dứa, bàn tay vén mép, ánh đèn pin (ảnh bìa)", MatTuong],
  tayKhum: ["bàn tay phải gầy, năm ngón khum như đang ôm vật tròn, trên chiếu", TayKhumCan],
  dongHo2h: ["đồng hồ con gà mổ thóc chỉ hai giờ, trong bóng tối", DongHo],
  tayTeo: ["hai cánh tay cạnh nhau trên chiếu: trái khỏe, phải teo như que củi", TayTeo],
  batVo: ["bát vỡ trên chiếu, cơm vãi, bàn tay khum bên cạnh", BatVo],
  congThen: ["cổng tre cài then, ổ khóa nguyên, sân trống có vệt bánh xe", CongThen],
  voBuoc: ["cán vồ buộc dây vào bàn tay phải khum, gõ", VoBuoc],
  nhatDuc: ["nhát đục đầu tiên vào khúc gỗ mít, phoi bắn", NhatDuc],
  matTuongMoi: ["mặt pho tượng mới sơn son thếp vàng dưới ánh nến", MatTuongMoi],
  tayDuoi: ["năm ngón tay phải từ khum duỗi thẳng ra trong nắng sớm qua song cửa", TayDuoi],
};
export const CLOSEUP_TC = Object.keys(CLOSEUP_TC_LIST);
export const CLOSEUP_TC_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_TC_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupTC: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_TC_LIST[item]?.[1];
  return C ? <C /> : null;
};
