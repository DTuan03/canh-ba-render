import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Đêm Cô Sáu dẫn lối qua rừng Sơn Trang" (12/12/2026). Rừng núi đá vùng Hữu Lũng, Lạng Sơn.
 * Cô Sáu Sơn Trang vẽ riêng theo 2B-2: cô gái Nùng trẻ, áo chàm dài viền xanh lá (màu Nhạc phủ), khăn vấn chàm,
 * vòng bạc, giỏ thuốc sau lưng, cầm đèn; hào quang xanh lá dịu. Nguồn: luatduonggia.vn (tiên nữ chữa bệnh cứu người,
 * đền Chín Từ, Hữu Lũng), USC Dornsife (Cô là người Nùng, đồng hầu mặc đồ dân tộc). Không vũ khí, không giận dữ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const CHAM = "#26305C";
const CHAM_D = "#161C3A";
const XANH = "#4FB878";
const BAC = "#E4E8EE";
const DEN = "#D8FFE4";

/* ---------- CÔ SÁU SƠN TRANG ----------
 * (x, y) = gấu áo (chân tan trong sương). s=1 cao ~1080px. lamp: cầm đèn tay phải. stone: tượng đồng trong động (không hào quang). */
export const CoSauSonTrang: React.FC<{ x: number; y: number; s?: number; fade?: number; flip?: boolean; lamp?: boolean; stone?: boolean; raise?: boolean; appear?: boolean }> = ({
  x,
  y,
  s = 1,
  fade = 1,
  flip = false,
  lamp = true,
  stone = false,
  raise = false,
  appear = false,
}) => {
  const f = useCurrentFrame();
  const a = stone || !appear ? fade : interpolate(f, [0, 50], [0, 1], { extrapolateRight: "clamp" }) * fade;
  const wave = stone ? 0 : Math.sin(f / 26) * 7;
  const breathe = 1 + Math.sin(f / 32) * 0.02;
  const ao = stone ? "#8A6A30" : CHAM;
  const aoD = stone ? "#5E4620" : CHAM_D;
  const vien = stone ? "#C89A40" : XANH;
  const da = stone ? "#B08440" : "#F6E3D2";
  const toc = stone ? "#6A4E20" : "#1F1A24";
  const lampY = raise ? -900 : -560;
  const lampX = raise ? 250 : 270;
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="csGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#F4FFF0" stopOpacity={0.95} />
          <stop offset="45%" stopColor="#A8E8BC" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#5AB880" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="csLamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={1} />
          <stop offset="35%" stopColor={DEN} stopOpacity={0.8} />
          <stop offset="100%" stopColor="#7AE0A0" stopOpacity={0} />
        </radialGradient>
      </defs>
      {!stone && <ellipse cx={x} cy={y - 520 * s} rx={500 * s * breathe} ry={760 * s * breathe} fill="url(#csGlow)" />}
      <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
        {!stone && (
          <>
            <circle cx={0} cy={-880} r={170} fill="#F0FFF0" opacity={0.28} />
            <circle cx={0} cy={-880} r={170} fill="none" stroke="#9AE8B0" strokeWidth={6} opacity={0.8} />
            <circle cx={0} cy={-880} r={192} fill="none" stroke="#E8FFE8" strokeWidth={2} opacity={0.5} strokeDasharray="6 12" />
          </>
        )}
        {/* giỏ thuốc sau lưng: nhô ra sau vai trái, có lá thò ra */}
        <g transform="translate(-150 -760)">
          <path d="M-70 -40 L70 -40 L56 120 Q0 140 -56 120Z" fill={stone ? "#7A5A28" : "#A8804A"} stroke={LINE} strokeWidth={4} />
          {[-20, 20, 60, 100].map((yy) => <path key={yy} d={`M-64 ${yy} Q0 ${yy + 10} 64 ${yy}`} stroke={stone ? "#5E4620" : "#7A5A30"} strokeWidth={3} fill="none" />)}
          {!stone &&
            [-40, -10, 24, 50].map((lx, i) => (
              <path key={lx} d={`M${lx} -40 q${-14 + i * 8} -50 ${4 + i * 4} -80 q16 34 -4 80Z`} fill={i % 2 ? "#3E9A5A" : "#5CC07A"} stroke={LINE} strokeWidth={2} />
            ))}
        </g>
        {/* váy/áo dài chàm, gấu tan vào sương */}
        <path d={`M-120 -640 Q-200 -330 ${-240 + wave} 0 Q0 ${36 + wave * 0.4} ${240 + wave} 0 Q200 -330 120 -640 Q0 -670 -120 -640Z`} fill={ao} stroke={LINE} strokeWidth={5} />
        {/* viền thổ cẩm xanh lá ở gấu, hai hàng hoa văn */}
        <path d={`M${-240 + wave} 0 Q0 ${36 + wave * 0.4} ${240 + wave} 0`} stroke={vien} strokeWidth={18} fill="none" />
        <path d={`M${-226 + wave} -40 Q0 ${-6 + wave * 0.4} ${226 + wave} -40`} stroke={stone ? "#C89A40" : "#E8C860"} strokeWidth={6} fill="none" strokeDasharray="14 10" />
        {/* xẻ nách áo năm thân, hàng cúc bạc chéo bên phải */}
        <path d="M-70 -660 Q40 -620 110 -560 L110 -300" stroke={vien} strokeWidth={10} fill="none" />
        {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={40 + k * 16} cy={-628 + k * 22} r={7} fill={BAC} stroke={LINE} strokeWidth={2} />)}
        {/* thắt lưng vải xanh lá, tua */}
        <path d="M-136 -420 Q0 -396 136 -420 L136 -378 Q0 -356 -136 -378Z" fill={vien} stroke={LINE} strokeWidth={4} />
        {[-30, 10].map((dx) => <path key={dx} d={`M${dx} -372 L${dx + Math.sin(f / 30 + dx) * 5} -250`} stroke={vien} strokeWidth={10} strokeLinecap="round" />)}
        {/* thân trên */}
        <path d="M-120 -640 Q-140 -760 -96 -800 Q0 -820 96 -800 Q140 -760 120 -640Z" fill={ao} stroke={LINE} strokeWidth={5} />
        {/* quai giỏ chéo ngực */}
        <path d="M-100 -790 L90 -560" stroke={stone ? "#5E4620" : "#7A5A30"} strokeWidth={12} />
        {/* tay trái buông, hơi đưa ra như dẫn đường */}
        <path d="M-110 -780 Q-220 -640 -230 -470 L-160 -460 Q-150 -600 -96 -690Z" fill={ao} stroke={LINE} strokeWidth={5} />
        <path d="M-232 -476 L-158 -466" stroke={vien} strokeWidth={12} />
        <ellipse cx={-196} cy={-446} rx={28} ry={24} fill={da} stroke={LINE} strokeWidth={4} />
        {/* tay phải cầm đèn */}
        {raise ? (
          <path d="M100 -780 Q200 -860 250 -960 L200 -990 Q150 -890 90 -700Z" fill={ao} stroke={LINE} strokeWidth={5} />
        ) : (
          <path d="M110 -780 Q220 -660 260 -560 L196 -530 Q160 -620 96 -690Z" fill={ao} stroke={LINE} strokeWidth={5} />
        )}
        <ellipse cx={raise ? 226 : 236} cy={raise ? -980 : -540} rx={28} ry={24} fill={da} stroke={LINE} strokeWidth={4} />
        {lamp && (
          <g transform={`translate(${lampX} ${lampY + (raise ? -40 : 30)})`}>
            {!stone && <circle cx={0} cy={60} r={170 + Math.sin(f / 7) * 8} fill="url(#csLamp)" />}
            <path d="M0 -30 L0 10" stroke={LINE} strokeWidth={4} />
            <path d="M-34 10 L34 10 L28 110 L-28 110Z" fill={stone ? "#C89A40" : "#F4FFF0"} stroke={LINE} strokeWidth={4} />
            <rect x={-40} y={4} width={80} height={14} rx={4} fill={stone ? "#7A5A28" : "#5A4630"} stroke={LINE} strokeWidth={3} />
            <rect x={-36} y={104} width={72} height={14} rx={4} fill={stone ? "#7A5A28" : "#5A4630"} stroke={LINE} strokeWidth={3} />
            {!stone && <ellipse cx={0} cy={62} rx={12} ry={22 + Math.sin(f / 4) * 3} fill="#7AF0A8" />}
          </g>
        )}
        {/* cổ, vòng bạc nhiều tầng */}
        <rect x={-22} y={-850} width={44} height={50} fill={da} stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((k) => <path key={k} d={`M${-60 - k * 10} ${-808 + k * 14} Q0 ${-770 + k * 20} ${60 + k * 10} ${-808 + k * 14}`} stroke={stone ? "#E0B860" : BAC} strokeWidth={8} fill="none" />)}
        {/* mặt: trẻ, hiền, đẹp, nhìn xuống người trước mặt */}
        <ellipse cx={0} cy={-900} rx={70} ry={84} fill={da} stroke={LINE} strokeWidth={5} />
        <path d="M-70 -900 Q-74 -966 -40 -980 L40 -980 Q74 -966 70 -900 Q60 -950 0 -958 Q-60 -950 -70 -900Z" fill={toc} />
        <path d="M-42 -896 q15 8 30 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M12 -896 q15 8 30 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M-46 -922 q18 -8 34 -4" stroke="#4A3A2E" strokeWidth={3} fill="none" />
        <path d="M12 -926 q18 -4 34 4" stroke="#4A3A2E" strokeWidth={3} fill="none" />
        <path d="M-2 -890 q4 16 0 22" stroke={stone ? "#8A6A30" : "#C8A088"} strokeWidth={3} fill="none" />
        <path d="M-16 -848 q16 9 32 0" stroke={stone ? "#8A6A30" : "#B85A5A"} strokeWidth={5} fill="none" strokeLinecap="round" />
        {!stone && <circle cx={-44} cy={-866} r={11} fill="#F2B8B0" opacity={0.5} />}
        {!stone && <circle cx={44} cy={-866} r={11} fill="#F2B8B0" opacity={0.5} />}
        {/* khăn vấn chàm quấn nhiều vòng, đầu khăn thêu xanh lá thả bên */}
        <path d="M-84 -950 Q-94 -1030 -40 -1052 Q0 -1060 40 -1052 Q94 -1030 84 -950 Q0 -984 -84 -950Z" fill={ao} stroke={LINE} strokeWidth={5} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${-86 + i * 4} ${-966 - i * 24} Q0 ${-996 - i * 24} ${86 - i * 4} ${-966 - i * 24}`} stroke={aoD} strokeWidth={4} fill="none" />)}
        <path d="M-84 -950 Q0 -984 84 -950" stroke={vien} strokeWidth={6} fill="none" />
        <path d={`M76 -1000 Q${130 + wave} -960 ${120 + wave * 1.4} -860`} stroke={ao} strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d={`M${112 + wave * 1.4} -880 L${128 + wave * 1.4} -850`} stroke={vien} strokeWidth={10} strokeLinecap="round" />
        {/* hoa tai bạc */}
        <circle cx={-72} cy={-880} r={8} fill={stone ? "#E0B860" : BAC} stroke={LINE} strokeWidth={2} />
        <circle cx={72} cy={-880} r={8} fill={stone ? "#E0B860" : BAC} stroke={LINE} strokeWidth={2} />
      </g>
      {/* sương quanh gấu (chân không chạm đất) */}
      {!stone && <ellipse cx={x} cy={y - 10 * s} rx={300 * s} ry={50 * s} fill="#E8FFF0" opacity={0.45} />}
    </g>
  );
};

/* ---------- phần dùng chung ---------- */
const Mua: React.FC<{ k?: number }> = ({ k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.5 * k}>
      {Array.from({ length: 70 }).map((_, i) => {
        const x = (i * 97 + f * 6) % 1200 - 60;
        const y = (i * 151 + f * 38) % 2000 - 60;
        return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 46} stroke="#C8D8E0" strokeWidth={3} />;
      })}
    </g>
  );
};

const Cay: React.FC<{ x: number; y: number; s?: number; c: string; c2: string }> = ({ x, y, s = 1, c, c2 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-14 0 L-10 -260 L10 -260 L14 0Z" fill="#2A2420" />
    <circle cx={0} cy={-300} r={120} fill={c} />
    <circle cx={-80} cy={-240} r={90} fill={c2} />
    <circle cx={80} cy={-250} r={95} fill={c} />
    <circle cx={10} cy={-390} r={90} fill={c2} />
  </g>
);

const DuongXi: React.FC<{ x: number; y: number; s?: number; flip?: boolean; c: string }> = ({ x, y, s = 1, flip, c }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    {[-60, -30, 0, 30, 60].map((r, i) => (
      <g key={i} transform={`rotate(${r})`}>
        <path d="M0 0 Q20 -120 0 -240" stroke={c} strokeWidth={8} fill="none" />
        {Array.from({ length: 8 }).map((_, k) => (
          <path key={k} d={`M${2 + k * 1} ${-30 - k * 26} l34 -14 M${2 + k * 1} ${-30 - k * 26} l-34 -14`} stroke={c} strokeWidth={8} strokeLinecap="round" />
        ))}
      </g>
    ))}
  </g>
);

/* bóng người đàn bà cõng con, quay lưng (đi vào sâu) */
const CongCon: React.FC<{ x: number; y: number; s?: number; lit?: boolean }> = ({ x, y, s = 1, lit }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 8)) * 6;
  const ao = lit ? "#3A4A58" : "#1C242C";
  return (
    <g transform={`translate(${x} ${y - b}) scale(${s})`}>
      <ellipse cx={0} cy={8} rx={90} ry={14} fill="#000" opacity={0.25} />
      <path d="M-40 0 L-34 -200 L34 -200 L40 0Z" fill="#1A1A22" />
      <path d="M-70 -200 Q-80 -380 -40 -420 L40 -420 Q80 -380 70 -200Z" fill={ao} stroke={LINE} strokeWidth={4} />
      {/* đứa con trên lưng, địu bằng tấm vải */}
      <ellipse cx={0} cy={-330} rx={58} ry={70} fill={lit ? "#5A6A50" : "#2A3228"} stroke={LINE} strokeWidth={3} />
      <path d="M-70 -300 L70 -260 M-70 -250 L70 -290" stroke={lit ? "#8A5A3A" : "#3A2A22"} strokeWidth={14} />
      <circle cx={0} cy={-470} r={46} fill="#1F1A24" />
      {/* đầu đứa con gục trên vai mẹ */}
      <circle cx={52} cy={-438} r={32} fill={lit ? "#2A2430" : "#18141C"} stroke={LINE} strokeWidth={3} />
      <path d="M-50 -490 Q0 -530 50 -490 L44 -470 Q0 -500 -44 -470Z" fill={lit ? "#2A3460" : "#141830"} />
    </g>
  );
};

/* lợn rừng: thân đen, nanh trắng, mắt đỏ; cui: cúi đầu */
const LonRung: React.FC<{ x: number; y: number; s?: number; flip?: boolean; cui?: boolean }> = ({ x, y, s = 1, flip, cui }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <ellipse cx={0} cy={-70} rx={120} ry={66} fill="#1E1A1A" stroke={LINE} strokeWidth={4} />
    {[-70, -30, 40, 80].map((lx) => <rect key={lx} x={lx - 10} y={-20} width={20} height={34} fill="#141010" />)}
    <g transform={cui ? "rotate(28 -100 -80)" : ""}>
      <path d="M-100 -110 Q-190 -100 -210 -60 Q-190 -30 -110 -40Z" fill="#241E1E" stroke={LINE} strokeWidth={4} />
      <path d="M-196 -56 q-14 -24 2 -40" stroke="#F4F1EA" strokeWidth={7} fill="none" strokeLinecap="round" />
      <circle cx={-150} cy={-86} r={cui ? 4 : 8} fill="#E8302A" />
      <path d="M-110 -116 l-14 -30 l24 18Z" fill="#241E1E" />
    </g>
    <path d="M-40 -130 Q20 -150 90 -126" stroke="#3A3030" strokeWidth={10} fill="none" />
  </g>
);

const Duoc: React.FC<{ x: number; y: number; on: boolean; f: number; s?: number }> = ({ x, y, on, f, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={-120} stroke="#4A3626" strokeWidth={10} />
    {on ? (
      <>
        <circle cx={0} cy={-150} r={90} fill="#FFB050" opacity={0.18} />
        <path d={`M-22 -120 Q-26 ${-170 - Math.sin(f / 3) * 10} 0 ${-200 - Math.sin(f / 4) * 14} Q26 -170 22 -120Z`} fill="#FFB040" />
        <path d="M-10 -122 Q0 -160 10 -122Z" fill="#FFF0A0" />
      </>
    ) : (
      <path d={`M0 -124 Q${10 + Math.sin(f / 9) * 8} -180 ${-4 + Math.sin(f / 7) * 10} -240`} stroke="#9A9A9A" strokeWidth={6} fill="none" opacity={0.5} />
    )}
  </g>
);

/* ---------- RỪNG SƠN TRANG: động đá thờ Cô (phải), cây nghiến cổ thụ trước động (trái giữa), lối mòn giữa, dương xỉ tiền cảnh.
 * Người đứng lối mòn y≈1760 size 600; quỳ trước gốc kneel x≈0.36 y≈1780.
 * variants: day · dawn · (mặc định đêm) · rain · goc (cây đã bị cưa, nhựa đỏ) · chot (gốc đâm chồi non, rêu) · do (cây đang đổ, đuốc, đêm)
 * · go (đống gỗ xẻ cạnh động) · re (rễ trồi lên cuốn chặt đống gỗ, đất rung) · huong (ba nén hương khói đứng thẳng ở gốc)
 * · duoc (ba bó đuốc xa đi vòng) · duocTat (đuốc tắt, khói) · den (đốm đèn xanh xa) · co (Cô đứng giữa lối, cầm đèn)
 * · coGoc (Cô đứng trên gốc cây, giơ đèn, chim rừng bay quanh) · coGan (Cô gần, to) · cong (bóng mẹ cõng con quay lưng ở lối)
 * · suong (sương rẽ thành lối trắng) · tuong (tượng Cô trong động sáng đèn) · denTat (không có đèn trong động) */
export const RungSonTrang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  const dawn = has("dawn");
  const night = !day && !dawn;
  const vision = has("co") || has("coGoc") || has("coGan");
  const rain = has("rain");
  const goc = has("goc") || has("chot") || has("re") || has("coGoc");
  const a = has("hien") ? interpolate(f, [0, 60], [0, 1], { extrapolateRight: "clamp" }) : 1;
  const shake = has("re") ? Math.sin(f * 1.7) * 5 : 0;
  const sky = day ? ["#B8D2C4", "#E4EED8"] : dawn ? ["#5E6E80", "#D8C4AC"] : vision ? ["#162A28", "#2E4C44"] : ["#121C22", "#2A3A40"];
  const rock = day ? ["#8C948A", "#6E766C", "#5A6258"] : dawn ? ["#5A6066", "#464C52", "#383E44"] : ["#343E42", "#283236", "#1E262A"];
  const leaf = day ? ["#3E7048", "#5A8A50"] : night ? ["#14241C", "#1C3024"] : ["#2A4A38", "#3A5A44"];
  const ground = day ? "#6A6040" : dawn ? "#4A4436" : "#23201A";
  const doAngle = has("do") ? interpolate(f, [20, 70], [0, 78], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const reK = !has("reMoc") ? 1 : interpolate(f, [10, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g transform={`translate(${shake} 0)`}>
      <defs>
        <linearGradient id="rstSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
        <radialGradient id="rstCave" cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor={has("denTat") ? "#1A1A18" : "#6A8A60"} />
          <stop offset="100%" stopColor="#0A0C0A" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#rstSky)" />
      {night && !vision && <circle cx={260} cy={260} r={56} fill="#E8ECE0" opacity={rain ? 0.15 : 0.55} />}
      {/* núi đá vôi xa */}
      <path d="M-20 760 L80 470 L170 600 L260 380 L380 620 L470 520 L560 700 L640 430 L760 640 L860 500 L960 680 L1100 560 L1100 900 L-20 900Z" fill={rock[2]} opacity={0.75} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={i * 120} cy={820 + (i % 3) * 20} r={100} fill={leaf[0]} opacity={0.85} />)}
      {/* đất rừng */}
      <path d="M0 1240 Q300 1200 540 1220 Q800 1240 1080 1200 L1080 1920 L0 1920Z" fill={ground} />
      {/* lối mòn giữa vào sâu */}
      <path d="M360 1920 Q470 1600 520 1380 Q540 1290 560 1240 L600 1240 Q630 1300 680 1400 Q760 1620 760 1920Z" fill={day ? "#8A7A56" : dawn ? "#5E5644" : "#3A342A"} />
      {/* động đá bên phải: khối đá, cửa động, bậc đá */}
      <path d="M640 1300 Q620 1000 700 820 Q780 640 900 600 Q1020 580 1100 620 L1100 1420 Q900 1440 640 1300Z" fill={rock[0]} stroke={LINE} strokeWidth={5} />
      {[
        [760, 900, 90],
        [980, 760, 110],
        [1000, 1200, 90],
        [720, 1180, 70],
      ].map(([x, y, w], i) => (
        <path key={i} d={`M${x - w / 2} ${y} q${w / 2} -26 ${w} 0`} stroke="#000" strokeWidth={5} opacity={0.25} fill="none" />
      ))}
      <path d="M760 1300 Q740 1080 860 990 Q960 960 1010 1080 Q1040 1200 1010 1310Z" fill="url(#rstCave)" stroke={LINE} strokeWidth={5} />
      {/* ban đá + tượng Cô trong động */}
      <rect x={826} y={1238} width={120} height={50} fill={rock[1]} stroke={LINE} strokeWidth={4} />
      {(has("tuong") || !has("denTat")) && <CoSauSonTrang x={886} y={1238} s={0.17} stone lamp />}
      {!has("denTat") && <Glow x={926} y={1150} r={has("tuong") ? 170 : 110} k={has("tuong") ? 0.8 : 0.5} />}
      {/* bậc đá từ động xuống lối */}
      {[0, 1, 2].map((k) => <path key={k} d={`M${760 - k * 40} ${1310 + k * 40} L${1000 - k * 20} ${1320 + k * 40} L${990 - k * 20} ${1346 + k * 40} L${750 - k * 40} ${1338 + k * 40}Z`} fill={rock[1]} stroke={LINE} strokeWidth={3} />)}
      {/* dây leo, cây trên vách */}
      <Cay x={920} y={640} s={0.9} c={leaf[0]} c2={leaf[1]} />
      {[700, 780, 1040].map((x, i) => <path key={x} d={`M${x} 760 Q${x + Math.sin(f / 36 + i) * 12} 900 ${x - 10} 1060`} stroke={leaf[1]} strokeWidth={6} fill="none" />)}
      {/* cây rừng bên trái xa */}
      <Cay x={90} y={1240} s={1.1} c={leaf[0]} c2={leaf[1]} />
      {/* CÂY NGHIẾN trước động */}
      {!goc && (
        <g transform={`rotate(${-doAngle} 300 1380)`}>
          <path d="M240 1390 Q250 1100 270 900 L330 900 Q350 1100 380 1390Z" fill={day ? "#5A4636" : "#2E241E"} stroke={LINE} strokeWidth={5} />
          <path d="M270 900 Q200 760 150 640 M320 900 Q380 760 440 620 M300 900 L300 560" stroke={day ? "#5A4636" : "#2E241E"} strokeWidth={34} fill="none" strokeLinecap="round" />
          {[
            [300, 480, 220],
            [150, 600, 170],
            [460, 580, 180],
            [230, 380, 150],
            [400, 380, 150],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? leaf[1] : leaf[0]} stroke={LINE} strokeWidth={3} />
          ))}
        </g>
      )}
      {/* rễ ôm đá ở gốc */}
      <path d="M220 1400 Q260 1360 280 1330 M400 1400 Q360 1360 340 1330 M300 1410 L300 1350" stroke={day ? "#4A3A2C" : "#2A221C"} strokeWidth={22} strokeLinecap="round" />
      {goc && (
        <g>
          <path d="M240 1390 L250 1280 L370 1280 L380 1390Z" fill={day ? "#5A4636" : "#2E241E"} stroke={LINE} strokeWidth={5} />
          <ellipse cx={310} cy={1280} rx={60} ry={18} fill="#B86A4A" stroke={LINE} strokeWidth={4} />
          {[0, 1, 2].map((k) => <ellipse key={k} cx={310} cy={1280} rx={44 - k * 14} ry={12 - k * 4} fill="none" stroke="#7A3A28" strokeWidth={2} />)}
          {/* nhựa đỏ rỉ xuống */}
          {!has("chot") && (
            <g>
              <path d="M270 1290 Q264 1340 272 1400 Q280 1460 300 1520" stroke="#8A1E18" strokeWidth={10} fill="none" opacity={0.85} />
              <path d="M350 1292 Q356 1350 346 1410" stroke="#8A1E18" strokeWidth={8} fill="none" opacity={0.8} />
              <circle cx={300} cy={1520 + ((f * 2) % 40)} r={7} fill="#8A1E18" opacity={0.8} />
            </g>
          )}
          {has("chot") && (
            <g>
              <path d="M250 1300 Q300 1320 370 1300" stroke="#4A7A3A" strokeWidth={10} opacity={0.8} />
              <path d={`M312 1280 Q${316 + Math.sin(f / 30) * 4} 1220 308 1170`} stroke="#5CB060" strokeWidth={8} fill="none" />
              <path d="M310 1200 q-40 -10 -50 -40 q36 0 50 30Z M310 1180 q40 -14 46 -46 q-36 6 -46 36Z" fill="#7AD070" stroke={LINE} strokeWidth={2} />
            </g>
          )}
        </g>
      )}
      {/* đống gỗ xẻ cạnh động */}
      {(has("go") || has("re")) && (
        <g transform="translate(560 1450)">
          {[
            [0, 0],
            [120, 0],
            [60, -60],
            [-60, -60 + 60],
          ].map(([gx, gy], i) => (
            <g key={i}>
              <rect x={gx - 60} y={gy - 50} width={240} height={56} rx={26} fill="#8A3E2A" stroke={LINE} strokeWidth={4} />
              <ellipse cx={gx + 180} cy={gy - 22} rx={22} ry={28} fill="#C87A5A" stroke={LINE} strokeWidth={3} />
            </g>
          ))}
          {has("re") &&
            [0, 1, 2, 3].map((k) => (
              <path
                key={k}
                d={`M${-120 + k * 30} 40 Q${-20 + k * 40} ${-140 - k * 10} ${120 + k * 30} -40 Q${200 + k * 10} ${20} ${150 + k * 20} 60`}
                stroke="#4A3626"
                strokeWidth={18 - k * 2}
                fill="none"
                strokeLinecap="round"
                strokeDasharray={700}
                strokeDashoffset={700 * (1 - reK)}
              />
            ))}
        </g>
      )}
      {has("re") && [0, 1, 2, 3, 4].map((k) => <circle key={k} cx={200 + k * 170} cy={1500 + (k % 2) * 60} r={6 + (f % 7)} fill="#8A7A5A" opacity={0.4} />)}
      {/* ba nén hương khói đứng thẳng */}
      {has("huong") && (
        <g transform="translate(330 1420)">
          {[-18, 0, 18].map((dx) => (
            <g key={dx}>
              <line x1={dx} y1={0} x2={dx} y2={-70} stroke="#8A2A20" strokeWidth={5} />
              <circle cx={dx} cy={-70} r={5} fill="#FF7030" />
              <line x1={dx} y1={-76} x2={dx} y2={-560} stroke="#E8E8E0" strokeWidth={4} opacity={0.55} />
            </g>
          ))}
          <Glow x={0} y={-70} r={60} k={0.6} />
        </g>
      )}
      {/* đuốc xa đi vòng */}
      {(has("duoc") || has("duocTat") || has("do")) &&
        [0, 1, 2].map((k) => {
          const t = f / 50 + k * 2.1;
          const dx = has("do") ? 120 + k * 80 : 260 + Math.cos(t) * 200;
          const dy = has("do") ? 1400 + k * 20 : 1250 + Math.sin(t) * 40;
          return <Duoc key={k} x={dx} y={dy} on={!has("duocTat")} f={f + k * 7} s={has("do") ? 0.9 : 0.6} />;
        })}
      {/* sương rẽ thành lối trắng */}
      {has("suong") && (
        <g opacity={a}>
          <path d="M0 1300 Q200 1240 470 1270 L440 1920 L0 1920Z" fill="#E8F2EC" opacity={0.35} />
          <path d="M1080 1300 Q880 1240 650 1270 L700 1920 L1080 1920Z" fill="#E8F2EC" opacity={0.35} />
          <path d="M480 1920 Q530 1500 570 1250 L600 1250 Q640 1500 680 1920Z" fill="#F4FFF4" opacity={0.25} />
        </g>
      )}
      {/* đốm đèn xanh xa */}
      {has("den") && (
        <g opacity={a}>
          <circle cx={580} cy={1180 + Math.sin(f / 20) * 10} r={80} fill={DEN} opacity={0.25} />
          <circle cx={580} cy={1180 + Math.sin(f / 20) * 10} r={18} fill="#F4FFF4" />
        </g>
      )}
      {has("co") && <CoSauSonTrang x={580} y={1300} s={0.42} appear={has("hien")} />}
      {has("coGoc") && <CoSauSonTrang x={310} y={1290} s={0.62} raise appear={has("hien")} />}
      {has("coGoc") &&
        [0, 1, 2, 3, 4].map((k) => {
          const t = f / 40 + k * 1.25;
          const cx = 310 + Math.cos(t) * (220 + k * 20);
          const cy = 760 + Math.sin(t) * 140;
          const w = Math.sin(f / 4 + k) * 16;
          return <path key={k} d={`M${cx - 24} ${cy + w} Q${cx - 10} ${cy - 6} ${cx} ${cy} Q${cx + 10} ${cy - 6} ${cx + 24} ${cy + w}`} stroke="#F2F0D8" strokeWidth={6} fill="none" opacity={a} />;
        })}
      {has("coGan") && <CoSauSonTrang x={540} y={2060} s={1.2} />}
      {has("cong") && <CongCon x={has("co") ? 470 : 540} y={1820} s={0.9} lit={vision || has("den")} />}
      {/* tiền cảnh dương xỉ */}
      <DuongXi x={60} y={1940} s={1.3} c={night ? "#1A3222" : "#3A6A3A"} />
      <DuongXi x={1040} y={1950} s={1.4} flip c={night ? "#16301E" : "#346034"} />
      {rain && <Mua k={1} />}
      {night && !vision && <rect width={W} height={H} fill="#0A1418" opacity={0.15} />}
    </g>
  );
};

/* ---------- SUỐI RỪNG: suối chảy ngang giữa khung, bờ gần dưới (người đứng y≈1780), bờ xa trên (y≈1080).
 * variants: lu (lũ gầm, bọt trắng) · rut (nước rút trơ hàng đá như bậc cầu) · co (Cô đứng bờ xa giơ đèn) · cong (mẹ cõng con quay lưng bờ gần)
 * · lon (bầy lợn rừng chặn bờ xa) · lonCui (lợn cúi đầu lùi vào rừng) · rain · nga3 (ngã ba đá: không suối, hai lối rẽ) */
export const SuoiRung: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const rut = has("rut");
  const a = interpolate(f, [0, 60], [0, 1], { extrapolateRight: "clamp" });
  const vision = has("co");
  const lvl = rut ? interpolate(f, [0, 90], [1, 0.25], { extrapolateRight: "clamp" }) : 1;
  const retreat = has("lonCui") ? interpolate(f, [40, 140], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <g>
      <defs>
        <linearGradient id="srSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={vision ? "#162A28" : "#10181E"} />
          <stop offset="100%" stopColor={vision ? "#2E4C44" : "#26343A"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#srSky)" />
      <path d="M-20 700 L100 420 L220 600 L330 360 L450 580 L560 450 L680 640 L800 400 L920 600 L1100 480 L1100 900 L-20 900Z" fill="#1E262A" opacity={0.8} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={i * 120} cy={880 + (i % 3) * 30} r={130} fill={i % 2 ? "#14241C" : "#1A2C22"} />)}
      {/* bờ xa */}
      <path d="M0 1000 Q540 960 1080 1000 L1080 1140 Q540 1110 0 1140Z" fill="#2A2620" />
      {has("nga3") ? (
        <g>
          <path d="M0 1140 Q540 1110 1080 1140 L1080 1920 L0 1920Z" fill="#26221C" />
          <path d="M420 1920 Q500 1500 540 1300 Q420 1180 200 1120 L260 1100 Q460 1150 560 1240 Q660 1150 860 1100 L920 1120 Q700 1180 600 1300 Q620 1500 680 1920Z" fill="#3A342A" />
          {[
            [540, 1280, 70],
            [220, 1400, 120],
            [880, 1380, 130],
          ].map(([x, y, r], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={r} ry={r * 0.55} fill="#3A4440" stroke={LINE} strokeWidth={4} />
              <ellipse cx={x - r * 0.2} cy={y - r * 0.2} rx={r * 0.6} ry={r * 0.2} fill="#26402E" opacity={0.8} />
            </g>
          ))}
        </g>
      ) : (
        <g>
          {/* lòng suối */}
          <path d="M0 1140 Q540 1110 1080 1140 L1080 1520 Q540 1490 0 1520Z" fill="#2E2A22" />
          {/* hàng đá bậc cầu (lộ khi rút) */}
          {[100, 250, 400, 540, 680, 830, 980].map((x, i) => (
            <ellipse key={x} cx={x} cy={1300 + (i % 2) * 40} rx={70} ry={28} fill="#4A4E48" stroke={LINE} strokeWidth={4} />
          ))}
          <g>
            <path d={`M0 ${1150 + (1 - lvl) * 200} Q540 ${1120 + (1 - lvl) * 200} 1080 ${1150 + (1 - lvl) * 200} L1080 1500 Q540 1470 0 1500Z`} fill={rut ? "#5A7070" : "#6A5A44"} opacity={0.4 + lvl * 0.5} />
            {Array.from({ length: 22 }).map((_, i) => {
              const x = ((i * 113 + f * (9 + (i % 4) * 3)) % 1300) - 100;
              const y = 1170 + (1 - lvl) * 200 + (i % 7) * 46 * lvl;
              return <path key={i} d={`M${x} ${y} q40 -18 80 0 q30 12 60 0`} stroke="#E8E4D8" strokeWidth={has("lu") ? 8 : 4} fill="none" opacity={lvl * 0.8} />;
            })}
          </g>
          {/* bờ gần */}
          <path d="M0 1500 Q540 1470 1080 1500 L1080 1920 L0 1920Z" fill="#26221C" />
          {[
            [160, 1600, 110],
            [920, 1620, 130],
          ].map(([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.45} fill="#343C3A" stroke={LINE} strokeWidth={4} />
          ))}
        </g>
      )}
      {(has("lon") || has("lonCui")) && (
        <g transform={`translate(${retreat * 60} ${-retreat * 60})`} opacity={1 - retreat * 0.8}>
          <LonRung x={340} y={1100} s={0.9} cui={has("lonCui")} flip />
          <LonRung x={560} y={1080} s={1.0} cui={has("lonCui")} />
          <LonRung x={780} y={1110} s={0.85} cui={has("lonCui")} />
          <LonRung x={180} y={1060} s={0.7} cui={has("lonCui")} flip />
        </g>
      )}
      {has("co") && <CoSauSonTrang x={has("lon") || has("lonCui") ? 900 : 560} y={1080} s={0.42} raise={rut || has("lonCui")} />}
      {has("cong") && <CongCon x={500} y={1820} s={0.85} lit={vision} />}
      <DuongXi x={50} y={1940} s={1.2} c="#1A3222" />
      <DuongXi x={1040} y={1950} s={1.3} flip c="#16301E" />
      {has("rain") && <Mua k={1} />}
      {!vision && <rect width={W} height={H} fill="#0A1418" opacity={0.12} />}
      {vision && <rect width={W} height={H} fill="#A8E8BC" opacity={0.04 * a} />}
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

const LaThuoc: React.FC = () => {
  const f = useCurrentFrame();
  const dat = 1;
  return (
    <g>
      <NenCan c="#14241E" />
      <Glow x={760} y={500} r={600} k={0.6} />
      {/* má đứa trẻ áp lưng mẹ, mắt nhắm */}
      <ellipse cx={500} cy={1080} rx={330} ry={380} fill="#E8B894" stroke={LINE} strokeWidth={6} />
      <path d="M180 980 Q220 680 500 660 Q780 680 820 980 Q700 820 500 820 Q300 820 180 980Z" fill="#1F1A24" />
      <path d="M330 1100 q40 20 80 0 M590 1100 q40 20 80 0" stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M460 1270 q40 14 80 0" stroke="#A04A40" strokeWidth={7} fill="none" strokeLinecap="round" />
      <circle cx={330} cy={1200} r={46} fill="#E87A6A" opacity={0.4 * (1 - dat)} />
      <circle cx={680} cy={1200} r={46} fill="#E87A6A" opacity={0.4 * (1 - dat)} />
      {/* lá thuốc vò nát đắp trán */}
      <g opacity={dat}>
        {[
          [400, 900, -20],
          [500, 880, 10],
          [600, 905, 30],
        ].map(([x, y, r], i) => (
          <path key={i} transform={`rotate(${r} ${x} ${y})`} d={`M${x - 70} ${y} Q${x} ${y - 60} ${x + 70} ${y} Q${x} ${y + 50} ${x - 70} ${y}Z`} fill={i % 2 ? "#3E9A5A" : "#5CC07A"} stroke={LINE} strokeWidth={3} />
        ))}
      </g>
      {/* bàn tay Cô (ống tay chàm viền xanh) từ trên xuống */}
      <g transform={`translate(${Math.sin(f / 40) * 6} ${Math.sin(f / 30) * 8})`}>
        <path d="M700 0 Q680 400 600 760 L730 780 Q820 420 880 0Z" fill={CHAM} stroke={LINE} strokeWidth={6} />
        <path d="M596 750 L734 772" stroke={XANH} strokeWidth={18} />
        <path d="M560 800 Q600 760 700 790 Q740 840 690 880 Q600 900 540 870Z" fill="#F6E3D2" stroke={LINE} strokeWidth={5} />
      </g>
      {/* sương mát toả */}
      {[0, 1, 2, 3, 4].map((k) => (
        <circle key={k} cx={360 + k * 70} cy={860 - ((f * 1.2 + k * 40) % 220)} r={10 + k * 2} fill="#E8FFF0" opacity={0.4 * dat} />
      ))}
    </g>
  );
};

const CuaGay: React.FC = () => {
  const f = useCurrentFrame();
  const gay = interpolate(f, [30, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#121A1E" />
      <Glow x={540} y={960} r={400} k={0.3} />
      {/* lưỡi cưa thép răng to, gãy đôi */}
      <g transform={`rotate(${-gay * 18} 540 960)`}>
        <rect x={80} y={900} width={460} height={120} fill="#9AA0A4" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${90 + i * 45} 1020 l22 40 l22 -40`} fill="#9AA0A4" stroke={LINE} strokeWidth={4} />)}
        <rect x={40} y={880} width={80} height={160} rx={20} fill="#6A4A2A" stroke={LINE} strokeWidth={6} />
      </g>
      <g transform={`rotate(${gay * 22} 540 960) translate(${gay * 30} ${gay * 40})`}>
        <rect x={540} y={900} width={460} height={120} fill="#9AA0A4" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${550 + i * 45} 1020 l22 40 l22 -40`} fill="#9AA0A4" stroke={LINE} strokeWidth={4} />)}
        <rect x={960} y={880} width={80} height={160} rx={20} fill="#6A4A2A" stroke={LINE} strokeWidth={6} />
      </g>
      {gay > 0.5 && [0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={540} y1={960} x2={540 + Math.cos(k) * 160} y2={960 + Math.sin(k * 1.3) * 160} stroke="#FFF4C8" strokeWidth={5} opacity={Math.max(0, 1 - (f - 40) / 20)} />)}
    </g>
  );
};

const TuongCo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#0E1210" />
      {/* vòm động */}
      <path d="M0 0 L1080 0 L1080 1920 L0 1920Z M140 1920 Q80 900 540 500 Q1000 900 940 1920Z" fill="#2A302C" fillRule="evenodd" />
      <Glow x={600} y={900} r={560} k={0.6} />
      {/* ban đá */}
      <rect x={200} y={1480} width={680} height={180} fill="#4A504A" stroke={LINE} strokeWidth={6} />
      <rect x={180} y={1460} width={720} height={40} fill="#5A605A" stroke={LINE} strokeWidth={5} />
      <CoSauSonTrang x={540} y={1460} s={0.82} stone lamp />
      {/* mấy lá thuốc tươi dưới chân tượng */}
      {[
        [420, 1452, -30],
        [480, 1458, 10],
        [640, 1450, 25],
      ].map(([x, y, r], i) => (
        <path key={i} transform={`rotate(${r} ${x} ${y})`} d={`M${x - 46} ${y} Q${x} ${y - 36} ${x + 46} ${y} Q${x} ${y + 30} ${x - 46} ${y}Z`} fill={i % 2 ? "#3E9A5A" : "#5CC07A"} stroke={LINE} strokeWidth={3} />
      ))}
      {/* bát hương, khói */}
      <path d="M340 1460 L360 1400 L440 1400 L460 1460Z" fill="#8A6A3A" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${390 + k * 10} 1400 Q${380 + Math.sin(f / 20 + k) * 20} 1250 ${400 + k * 10} 1100`} stroke="#E8E8E0" strokeWidth={4} fill="none" opacity={0.4} />)}
      <Glow x={760} y={1020} r={200} k={0.6} />
    </g>
  );
};

const CLOSEUP_CS_LIST: Record<string, [string, React.FC]> = {
  laThuoc: ["lá thuốc vò nát đắp lên trán đứa trẻ, bàn tay áo chàm viền xanh (Cô Sáu), sương mát", LaThuoc],
  cuaGay: ["lưỡi cưa thép gãy đôi, tia chớp", CuaGay],
  tuongCo: ["tượng Cô trong động đá cầm đèn, dưới chân mấy lá thuốc tươi, bát hương", TuongCo],
};
export const CLOSEUP_CS = Object.keys(CLOSEUP_CS_LIST);
export const CLOSEUP_CS_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_CS_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCS: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_CS_LIST[item]?.[1];
  return C ? <C /> : null;
};
