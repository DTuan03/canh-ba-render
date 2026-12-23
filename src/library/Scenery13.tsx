import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Bg, Dem, DenDau, Glow, LuyTre, NhaTranh } from "./Scenery12";

/* Bối cảnh tập "Rồng rắn lên mây" (ngoại truyện đồng dao, làng ven đê ngày xưa). Luật hình docs/DINH-HUONG-KENH.md mục 02:
 * ba lớp, đồ vật đúng thời (đình mái cong, nhà ngói năm gian, cổng gạch, cây cau, lưới đánh cá, bùa giấy, nồi thuốc đất, quả núc nác),
 * ánh sáng có nguồn (hoàng hôn đỏ tím ngược sáng → đoàn trẻ thành bóng đen; đèn dầu; trăng).
 * Đoàn rồng rắn ở sân đình vẽ thành BÓNG NGƯỢC SÁNG trong nền (đếm được từng đứa), đứa thứ chín nhạt, tái. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const PALE = "#C9D3DA"; // da đứa trẻ đã mất: tái, không máu
const NAU = "#6E5A42"; // áo cánh nâu

/* ---------- Cây núc nác: thân cao gầy, tán lưa thưa trên ngọn, quả dài dẹt cong như lưỡi kiếm rủ xuống ---------- */
export const NucNac: React.FC<{ x: number; base: number; h?: number; s?: number; dark?: boolean; sil?: string }> = ({ x, base, h = 700, s = 1, dark, sil }) => {
  const f = useCurrentFrame();
  const trunk = sil ?? (dark ? "#2A2620" : "#6A5A44");
  const leaf = sil ?? (dark ? "#1E2A1A" : "#4E6A36");
  const pod = sil ?? (dark ? "#241C14" : "#5A4430");
  const top = base - h;
  return (
    <g transform={`translate(${x} ${base}) scale(${s}) translate(${-x} ${-base})`}>
      <path d={`M${x - 16} ${base} Q${x - 6} ${base - h * 0.5} ${x - 10} ${top + 60} L${x + 10} ${top + 60} Q${x + 8} ${base - h * 0.5} ${x + 18} ${base}Z`} fill={trunk} stroke={sil ? "none" : LINE} strokeWidth={3} />
      {/* cành ngắn */}
      {[[-1, 0.18], [1, 0.12], [-1, 0.02], [1, -0.04]].map(([d, p], i) => (
        <path key={i} d={`M${x} ${top + h * p + 120} Q${x + d * 60} ${top + h * p + 80} ${x + d * 120} ${top + h * p + 40}`} stroke={trunk} strokeWidth={9} fill="none" />
      ))}
      {/* tán lá kép lưa thưa */}
      {Array.from({ length: 9 }).map((_, i) => {
        const a = (i / 9) * Math.PI * 2;
        const cx = x + Math.cos(a) * 130 + Math.sin(f / 40 + i) * 4;
        const cy = top + 40 + Math.sin(a) * 60;
        return <ellipse key={i} cx={cx} cy={cy} rx={90} ry={44} fill={leaf} opacity={sil ? 1 : 0.95} transform={`rotate(${(i * 37) % 60 - 30} ${cx} ${cy})`} />;
      })}
      {/* quả núc nác dài rủ xuống */}
      {Array.from({ length: 11 }).map((_, i) => {
        const px = x - 150 + i * 30 + (i % 3) * 6;
        const py = top + 70 + (i % 4) * 14;
        const len = 150 + ((i * 41) % 90);
        const sw = Math.sin(f / 26 + i * 1.3) * 5;
        return <path key={i} d={`M${px} ${py} q${8 + sw} ${len * 0.5} ${-6 + sw * 2} ${len} l12 0 q${-4 + sw} ${-len * 0.5} ${2} ${-len}Z`} fill={pod} stroke={sil ? "none" : LINE} strokeWidth={2} />;
      })}
    </g>
  );
};

/* ---------- Bóng một đứa trẻ trong đoàn rồng rắn (nhìn nghiêng, đi sang trái, tay trước nắm vạt áo đứa đằng trước) ---------- */
const KidSil: React.FC<{ x: number; y: number; s?: number; fill: string; rim?: string; i?: number; head?: boolean; spread?: boolean; still?: boolean; flip?: boolean }> = ({ x, y, s = 1, fill, rim, i = 0, head, spread, still, flip }) => {
  const f = useCurrentFrame();
  const step = still ? 0 : Math.sin(f / 5 + i * 0.9) * 10;
  const bob = still ? 0 : Math.abs(Math.sin(f / 5 + i * 0.9)) * -4;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={36} ry={7} fill="#000" opacity={0.25} />
      {/* chân */}
      <path d={`M-6 -70 L${-14 + step} 0 M6 -70 L${12 - step} 0`} stroke={fill} strokeWidth={14} strokeLinecap="round" />
      {/* áo, thân */}
      <path d="M-26 -74 Q-30 -130 -12 -150 L14 -150 Q30 -130 24 -74Z" fill={fill} />
      {/* đầu, tóc */}
      <circle cx={-2} cy={-176} r={30} fill={fill} />
      <path d="M-30 -186 Q-20 -214 6 -210 Q26 -204 28 -184 Q10 -196 -30 -186Z" fill={fill} />
      {rim && <path d="M22 -200 Q34 -178 22 -156 M20 -146 Q30 -120 24 -78" stroke={rim} strokeWidth={4} fill="none" opacity={0.55} />}
      {/* tay */}
      {spread ? (
        <path d="M-12 -140 L-74 -150 M12 -140 L70 -150" stroke={fill} strokeWidth={12} strokeLinecap="round" />
      ) : head ? (
        <path d="M-14 -138 L-50 -170 M10 -138 L-30 -126" stroke={fill} strokeWidth={12} strokeLinecap="round" />
      ) : (
        <path d="M-16 -136 L-58 -110 M8 -136 L-50 -104" stroke={fill} strokeWidth={12} strokeLinecap="round" />
      )}
    </g>
  );
};

/* Đứa thứ chín: tái, áo nâu vá vai, tóc bết. pose: back (quay lưng) · side (quay nghiêng, tóc che mặt) · spread (đứng đầu hàng dang tay) */
const KidMa: React.FC<{ x: number; y: number; s?: number; pose: "back" | "side" | "spread"; k?: number; flip?: boolean }> = ({ x, y, s = 1, pose, k = 0.7, flip }) => {
  const f = useCurrentFrame();
  const flick = 0.85 + Math.sin(f / 9) * 0.1 + (f % 47 < 2 ? -0.3 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={k * flick}>
      <ellipse cx={0} cy={4} rx={40} ry={8} fill="#000" opacity={0.15} />
      <path d="M-6 -70 L-12 0 M6 -70 L10 0" stroke={PALE} strokeWidth={13} strokeLinecap="round" />
      <path d="M-28 -74 Q-32 -132 -12 -152 L14 -152 Q32 -132 26 -74Z" fill={NAU} stroke={LINE} strokeWidth={3} />
      {/* miếng vá vai */}
      <rect x={pose === "back" ? 2 : -18} y={-150} width={20} height={16} fill="#8A7458" stroke={LINE} strokeWidth={2} transform="rotate(-8)" />
      {pose === "spread" ? (
        <path d="M-14 -140 L-80 -148 M14 -140 L80 -148" stroke={PALE} strokeWidth={12} strokeLinecap="round" />
      ) : (
        <path d="M-14 -136 L-20 -84 M12 -136 L16 -84" stroke={PALE} strokeWidth={12} strokeLinecap="round" />
      )}
      {/* đầu */}
      <circle cx={0} cy={-178} r={30} fill={pose === "back" ? "#141014" : PALE} stroke={LINE} strokeWidth={3} />
      {/* tóc bết: quay lưng phủ kín, quay nghiêng rủ che mặt */}
      <path d="M-32 -184 Q-28 -216 2 -214 Q30 -210 32 -182 Q20 -196 -32 -184Z" fill="#141014" />
      {pose !== "back" && [-22, -8, 6, 18].map((dx, j) => <path key={j} d={`M${dx} -204 Q${dx - 6} -176 ${dx + (j % 2 ? 4 : -4)} -150`} stroke="#141014" strokeWidth={7} fill="none" strokeLinecap="round" />)}
      {pose === "back" && <path d="M-30 -180 Q-30 -150 -20 -146 L20 -146 Q30 -150 30 -180Z" fill="#141014" />}
    </g>
  );
};

/* ---------- Sân đình làng xưa ----------
 * dusk (mặc định): hoàng hôn đỏ tím ngược sáng · day: chiều nắng vàng · night: đêm
 * chain8: đoàn tám đứa (bóng) · chain9: thêm đứa thứ chín quay lưng ở cuối · side: đứa thứ chín quay nghiêng · head: đứa thừa ở ĐẦU hàng dang tay
 * scatter: sân trống, một chiếc dép văng · empty: không có đoàn */
export const SanDinhXua: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  const night = has("night");
  const dusk = !day && !night;
  const sky = day ? ["#E8C890", "#F6E8C0"] : night ? ["#1E2A4C", "#4A5A84"] : ["#2A2048", "#B04E66", "#F09A66"];
  const sil = dusk ? "#1C1424" : night ? "#0E1018" : undefined;
  const kids = has("chain8") || has("chain9") || has("side") || has("head") ? 8 : 0;
  return (
    <g>
      <defs>
        <linearGradient id="sdx-sky" x1="0" y1="0" x2="0" y2="1">
          {sky.map((c, i) => <stop key={i} offset={`${(i / (sky.length - 1)) * 100}%`} stopColor={c} />)}
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sdx-sky)" />
      {dusk && <circle cx={760} cy={980} r={120} fill="#FFD0A0" opacity={0.55} />}
      {dusk && <circle cx={760} cy={980} r={330} fill="#FFB080" opacity={0.12} />}
      {night && <circle cx={820} cy={320} r={60} fill="#E8E4C8" />}
      {night && <circle cx={820} cy={320} r={260} fill="#E8E4C8" opacity={0.08} />}
      {/* mây dải hoàng hôn */}
      {dusk && [[180, 640, 300], [700, 560, 380], [420, 820, 260]].map(([x, y, w], i) => <ellipse key={i} cx={x + Math.sin(f / 80 + i) * 10} cy={y} rx={w} ry={22} fill="#7A3A5A" opacity={0.5} />)}
      {/* lũy tre xa */}
      <LuyTre top={900} bottom={1120} dark={!day} />
      {/* núc nác cuối làng, xa */}
      <NucNac x={960} base={1130} h={520} s={0.8} dark={!day} sil={sil ? "#241A2A" : undefined} />
      {/* đình: mái cong hai tầng, đầu đao vút */}
      <g transform="translate(70 1180)">
        <path d="M-40 0 L560 0 L560 -40 L-40 -40Z" fill={day ? "#8A7A62" : "#3A3040"} stroke={LINE} strokeWidth={4} />
        {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={10 + k * 96} y={-250} width={26} height={212} fill={day ? "#7A3E22" : "#2E2026"} stroke={LINE} strokeWidth={3} />)}
        <rect x={40} y={-236} width={440} height={196} fill={day ? "#4A2A1A" : "#18121A"} opacity={0.85} />
        <path d="M-90 -250 Q-120 -268 -140 -300 Q-60 -280 0 -330 L520 -330 Q580 -280 660 -300 Q640 -268 610 -250Z" fill={day ? "#6A3A2A" : "#2A1C26"} stroke={LINE} strokeWidth={5} />
        <path d="M-10 -330 Q-30 -350 -50 -380 Q20 -366 60 -420 L460 -420 Q500 -366 570 -380 Q550 -350 530 -330Z" fill={day ? "#7A4430" : "#30202A"} stroke={LINE} strokeWidth={5} />
        <path d="M60 -420 L460 -420" stroke={day ? "#4A2A1E" : "#1A1218"} strokeWidth={14} />
        {/* rồng chầu nóc */}
        <path d="M200 -424 q20 -30 60 -20 q40 10 60 -10 q20 20 0 34" stroke={day ? "#4A2A1E" : "#1A1218"} strokeWidth={8} fill="none" />
        {Array.from({ length: 20 }).map((_, k) => <line key={k} x1={-60 + k * 34} y1={-256} x2={-50 + k * 34} y2={-322} stroke={day ? "#5A3022" : "#22161E"} strokeWidth={3} opacity={0.7} />)}
      </g>
      {/* cây đa góc trái */}
      <g>
        <path d="M-40 1300 Q20 1100 0 900 L80 900 Q80 1100 140 1300Z" fill={sil ?? "#5A4A3A"} stroke={sil ? "none" : LINE} strokeWidth={4} />
        {Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={-20 + (i % 4) * 90} cy={700 + Math.floor(i / 4) * 140 + Math.sin(f / 50 + i) * 4} rx={150} ry={110} fill={sil ?? (i % 2 ? "#3E5A2A" : "#4A6A32")} />)}
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${10 + i * 22} 880 q${Math.sin(f / 30 + i) * 6} 140 ${-4 + Math.sin(f / 30 + i) * 10} 280`} stroke={sil ?? "#4A3A2A"} strokeWidth={3} fill="none" />)}
      </g>
      {/* sân gạch phối cảnh */}
      <path d="M0 1200 L1080 1200 L1080 1920 L0 1920Z" fill={day ? "#B88A62" : dusk ? "#5A3A44" : "#4A4A60"} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={540 + (i - 4) * 70} y1={1200} x2={540 + (i - 4) * 300} y2={1920} stroke={day ? "#9A6E4A" : "#3A2834"} strokeWidth={3} />)}
      {[1260, 1340, 1450, 1600, 1790].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke={day ? "#9A6E4A" : "#3A2834"} strokeWidth={3} />)}
      {/* ánh hoàng hôn loang trên sân */}
      {dusk && <ellipse cx={720} cy={1400} rx={520} ry={130} fill="#E07A5A" opacity={0.18} />}
      {/* đoàn rồng rắn, phối cảnh chéo: mặc định đầu hàng ở xa bên trái, khúc đuôi sát máy quay bên phải;
          biến thể head: đảo lại (đầu hàng sát máy quay) để thấy đứa thừa đứng đầu dang tay */}
      {(() => {
        const rev = has("head");
        const n = kids + (has("chain9") || has("side") || has("head") ? 1 : 0);
        const pos = (i: number) => {
          const t = rev ? 1 - i / 8 : i / 8; // 0 = xa, 1 = gần
          return { x: rev ? 960 - (1 - t) * 760 : 120 + t * 760, y: 1380 + t * 380, s: 0.8 + t * 0.9 };
        };
        const order = Array.from({ length: n }, (_, i) => i).sort((p, q) => pos(p).y - pos(q).y);
        return order.map((i) => {
          const { x, y, s: sc } = pos(rev ? i : i);
          const ghost = (has("chain9") || has("side")) && i === 8 ? (has("side") ? "side" : "back") : rev && i === 0 ? "spread" : null;
          const k = rev ? i - 1 : i; // chỉ số đứa thật
          if (ghost) return <KidMa key={i} x={x} y={y} s={sc} pose={ghost as "back" | "side" | "spread"} k={ghost === "back" ? 0.6 : 0.75} flip={rev} />;
          if (rev && k < 0) return null;
          return <KidSil key={i} x={x} y={y} s={sc} i={i} fill={sil ?? "#4A3A30"} rim={dusk ? "#F0906A" : night ? "#8090C0" : undefined} head={rev ? i === 1 : i === 0} still={has("still")} flip={rev} />;
        });
      })()}
      {has("scatter") && (
        <g transform="translate(600 1700) rotate(-24)">
          <path d="M-40 0 Q-46 -24 -10 -26 L40 -22 Q52 -10 40 4 L-30 8Z" fill="#6A5038" stroke={LINE} strokeWidth={3} />
          <path d="M-8 -24 Q4 -40 18 -22" stroke="#3A2A1C" strokeWidth={5} fill="none" />
        </g>
      )}
      {night && <rect width={W} height={H} fill="#3A4680" opacity={0.55} style={{ mixBlendMode: "multiply" }} />}
      {night && <ellipse cx={600} cy={1600} rx={600} ry={220} fill="#B8C4E8" opacity={0.08} style={{ mixBlendMode: "screen" }} />}
      {/* tối mép cho hoàng hôn */}
      {dusk && <rect width={W} height={H} fill="#1A1030" opacity={0.18} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

/* ---------- Nhà ông phó lý: sân gạch, nhà ngói năm gian, cổng gạch, gốc cau ----------
 * night · moon · funeral (khói hương, cửa mở, bàn thờ sáng) · shut (cửa đóng then cài, lò đốt vàng giữa sân, khói mù) · lit (cửa hắt sáng đèn)
 * sandals (đôi dép nhỏ lăn lóc) · smoke (khói vàng bay lên) */
export const NhaPhoLy: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night") || has("moon");
  const sky = night ? ["#1A2038", "#343C5A"] : ["#B8C4C8", "#EAE2CC"];
  const doorFill = has("funeral") || has("lit") ? "#E8A050" : "#3A2418";
  return (
    <g>
      <defs>
        <linearGradient id="npl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#npl-sky)" />
      {has("moon") && <circle cx={300} cy={330} r={66} fill="#F0EAC8" />}
      {has("moon") && <circle cx={300} cy={330} r={210} fill="#F0EAC8" opacity={0.07} />}
      <LuyTre top={640} bottom={900} dark={night} />
      {/* nhà ngói năm gian */}
      <g transform="translate(40 1180)">
        <rect x={0} y={-330} width={1000} height={330} fill="#C8B490" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((k) => (
          <g key={k}>
            <rect x={30 + k * 196} y={-290} width={150} height={290} fill={k === 2 ? doorFill : "#5A3A24"} stroke={LINE} strokeWidth={4} />
            {(!has("funeral") || k !== 2) && Array.from({ length: 5 }).map((_, j) => <line key={j} x1={30 + k * 196 + 15 + j * 30} y1={-288} x2={30 + k * 196 + 15 + j * 30} y2={-2} stroke="#3A2416" strokeWidth={3} />)}
            <rect x={30 + k * 196 - 22} y={-330} width={22} height={330} fill="#6A3A22" stroke={LINE} strokeWidth={3} />
          </g>
        ))}
        {/* bàn thờ trong gian giữa khi cửa mở */}
        {has("funeral") && (
          <g transform="translate(497 -60)">
            <rect x={-60} y={-90} width={120} height={90} fill="#7A2A1A" stroke={LINE} strokeWidth={3} />
            <rect x={-26} y={-150} width={52} height={60} fill="#F0ECE0" stroke={LINE} strokeWidth={3} />
            {[-40, 40].map((dx) => <rect key={dx} x={dx - 5} y={-130} width={10} height={40} fill="#E8D070" />)}
          </g>
        )}
        {/* mái ngói */}
        <path d="M-80 -320 L1080 -320 L990 -520 L10 -520Z" fill="#8A3A2A" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 30 }).map((_, k) => <line key={k} x1={-60 + k * 38} y1={-324} x2={20 + k * 33} y2={-516} stroke="#6A2A1E" strokeWidth={3} />)}
        {[-370, -420, -470].map((y) => <path key={y} d={`M${-40 + (y + 320) * -0.3} ${y} L${1040 + (y + 320) * 0.3} ${y}`} stroke="#6A2A1E" strokeWidth={3} />)}
        <path d="M10 -520 L990 -520" stroke="#4A1E16" strokeWidth={16} />
        <path d="M-80 -320 Q-110 -330 -120 -360 M1080 -320 Q1110 -330 1120 -360" stroke="#4A1E16" strokeWidth={10} fill="none" />
      </g>
      {/* sân gạch */}
      <path d="M0 1180 L1080 1180 L1080 1920 L0 1920Z" fill={night ? "#4A3A3A" : "#B07858"} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 100 - 40} y1={1180} x2={i * 150 - 280} y2={1920} stroke={night ? "#3A2C2C" : "#946048"} strokeWidth={3} />)}
      {[1240, 1320, 1430, 1580, 1770].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke={night ? "#3A2C2C" : "#946048"} strokeWidth={3} />)}
      {/* cổng gạch bên phải */}
      <g transform="translate(900 1260)">
        <rect x={0} y={-430} width={70} height={430} fill="#8A6A5A" stroke={LINE} strokeWidth={4} />
        <path d="M-20 -430 L90 -430 L70 -470 L0 -470Z" fill="#6A2A1E" stroke={LINE} strokeWidth={4} />
        <rect x={70} y={-380} width={120} height={380} fill="#5A3A24" stroke={LINE} strokeWidth={4} />
      </g>
      {/* cây cau bên trái */}
      <g>
        <path d={`M150 1500 Q${140 + Math.sin(f / 60) * 6} 1000 ${170 + Math.sin(f / 60) * 12} 560`} stroke="#8A8270" strokeWidth={26} fill="none" />
        {Array.from({ length: 16 }).map((_, k) => <line key={k} x1={136} y1={1480 - k * 56} x2={166} y2={1480 - k * 56} stroke="#6A6454" strokeWidth={3} />)}
        <g transform={`translate(${170 + Math.sin(f / 60) * 12} 560)`}>
          {[-150, -110, -60, -20, 20, 70, 120, 160].map((a, k) => <path key={k} d="M0 0 Q90 -40 200 30" stroke={night ? "#1E2A1A" : "#4A6A30"} strokeWidth={16} fill="none" transform={`rotate(${a + Math.sin(f / 40 + k) * 4})`} />)}
          <ellipse cx={0} cy={30} rx={30} ry={40} fill={night ? "#2A3420" : "#5A7A32"} />
        </g>
      </g>
      {/* lò đốt vàng giữa sân */}
      {has("shut") && (
        <g transform="translate(560 1440)">
          <path d="M-70 0 L70 0 L56 -80 L-56 -80Z" fill="#5A5048" stroke={LINE} strokeWidth={4} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${-30 + k * 30} -84 q${10 + Math.sin(f / 4 + k) * 8} -40 0 -70 q-8 -20 6 -40`} fill="none" stroke="#FF9A3D" strokeWidth={10} opacity={0.9} />)}
        </g>
      )}
      {(has("shut") || has("smoke") || has("funeral")) && Array.from({ length: 6 }).map((_, k) => {
        const y = 1300 - ((f * 1.6 + k * 140) % 900);
        return <ellipse key={k} cx={560 + Math.sin(f / 30 + k) * 60 + (1300 - y) * 0.1} cy={y} rx={90 + (1300 - y) * 0.15} ry={50 + (1300 - y) * 0.06} fill="#B8B0A8" opacity={0.18} />;
      })}
      {has("sandals") && (
        <g>
          {[[380, 1640, -18], [470, 1690, 32]].map(([x, y, r], k) => (
            <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}>
              <path d="M-36 0 Q-42 -20 -8 -22 L36 -18 Q46 -8 36 4 L-28 8Z" fill="#7A5A3A" stroke={LINE} strokeWidth={3} />
              <path d="M-6 -20 Q4 -34 16 -18" stroke="#3A2A1C" strokeWidth={5} fill="none" />
            </g>
          ))}
        </g>
      )}
      {night && <Dem />}
      {(has("funeral") || has("lit")) && night && <Glow x={537} y={1040} r={520} k={0.8} />}
      {has("shut") && night && <Glow x={560} y={1380} r={480} k={0.7} />}
      {has("moon") && <ellipse cx={300} cy={1500} rx={500} ry={200} fill="#C8D0E8" opacity={0.08} style={{ mixBlendMode: "screen" }} />}
    </g>
  );
};

/* ---------- Buồng trong nhà phó lý: vách gỗ, phản, cửa sổ chấn song, đèn dầu ----------
 * night · luoi (lưới đánh cá treo ngang cửa, bùa giấy vàng) · lamp · pot (nồi thuốc sắc bốc hơi bên phản) · altar (khói vàng, mâm lễ) */
export const BuongNa: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  return (
    <g>
      <rect width={W} height={H} fill="#5A4030" />
      {/* vách ván gỗ */}
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 92} y={0} width={90} height={1280} fill={i % 2 ? "#6A4A34" : "#634430"} stroke="#3A2618" strokeWidth={3} />)}
      {/* cửa sổ chấn song */}
      <g transform="translate(160 420)">
        <rect x={0} y={0} width={300} height={260} fill={night ? "#1A2440" : "#C8D8E0"} stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={20 + i * 46} y={0} width={14} height={260} fill="#4A3020" stroke={LINE} strokeWidth={2} />)}
      </g>
      {/* cửa buồng bên phải */}
      <g transform="translate(700 260)">
        <rect x={0} y={0} width={300} height={1020} fill="#2A1A10" stroke={LINE} strokeWidth={6} />
        <rect x={0} y={0} width={300} height={1020} fill={has("lit") ? "#E8A050" : "#120A06"} opacity={0.6} />
        {has("luoi") && (
          <g>
            <defs>
              <pattern id="bn-net" width="44" height="48" patternUnits="userSpaceOnUse">
                <path d="M0 0 L44 0 M0 0 L0 48" stroke="#B8B098" strokeWidth={3} fill="none" />
              </pattern>
            </defs>
            <rect x={-20} y={-10} width={340} height={1040} fill="url(#bn-net)" opacity={0.85} transform={`skewX(${Math.sin(f / 40) * 1.5})`} />
            <rect x={-30} y={-16} width={360} height={12} fill="#6A5A40" />
            {/* bùa giấy vàng */}
            {[[60, 180, -4], [210, 300, 5], [120, 560, -2]].map(([x, y, r], k) => (
              <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}>
                <rect x={-26} y={0} width={52} height={150} fill="#E8C850" stroke={LINE} strokeWidth={3} />
                <path d="M-12 20 q12 10 0 22 q-12 12 0 24 q14 12 0 26 M-14 110 h28 M-10 126 h20" stroke="#B02A1A" strokeWidth={4} fill="none" />
              </g>
            ))}
          </g>
        )}
      </g>
      {/* sàn */}
      <path d="M0 1280 L1080 1280 L1080 1920 L0 1920Z" fill="#3E2A1E" />
      {[1340, 1440, 1580, 1760].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#2E1E14" strokeWidth={4} />)}
      {/* phản gỗ, chiếu */}
      <g transform="translate(60 1440)">
        <path d="M0 0 L620 0 L660 80 L-30 80Z" fill="#C8B47A" stroke={LINE} strokeWidth={5} />
        <path d="M-30 80 L660 80 L660 120 L-30 120Z" fill="#6A4A2A" stroke={LINE} strokeWidth={5} />
        {[0, 600].map((x) => <rect key={x} x={x - 10} y={120} width={30} height={110} fill="#5A3A20" stroke={LINE} strokeWidth={4} />)}
        <rect x={20} y={-30} width={150} height={40} rx={14} fill="#D8CCB0" stroke={LINE} strokeWidth={4} />
      </g>
      {/* nồi thuốc sắc trên bếp ba hòn đá */}
      {has("pot") && (
        <g transform="translate(860 1700)">
          {[-60, 0, 60].map((dx) => <ellipse key={dx} cx={dx} cy={10} rx={30} ry={20} fill="#6A6460" stroke={LINE} strokeWidth={3} />)}
          {[0, 1].map((k) => <path key={k} d={`M${-30 + k * 30} 0 q${10 + Math.sin(f / 3 + k) * 6} -20 0 -36`} stroke="#FF9A3D" strokeWidth={9} fill="none" />)}
          <path d="M-80 -40 Q-90 -150 0 -160 Q90 -150 80 -40Z" fill="#8A5A3A" stroke={LINE} strokeWidth={4} />
          <ellipse cx={0} cy={-156} rx={70} ry={14} fill="#5A3A24" stroke={LINE} strokeWidth={3} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${-20 + k * 20} -170 q${16 + Math.sin(f / 12 + k) * 12} -60 0 -120 q-14 -40 6 -80`} stroke="#E8E4DA" strokeWidth={5} fill="none" opacity={0.45} />)}
        </g>
      )}
      {/* đèn dầu trên bàn nhỏ */}
      {has("lamp") && <DenDau x={600} y={1400} s={0.8} oil={0.5} />}
      {has("altar") && Array.from({ length: 5 }).map((_, k) => {
        const y = 1100 - ((f * 1.2 + k * 160) % 900);
        return <ellipse key={k} cx={420 + Math.sin(f / 30 + k) * 50} cy={y} rx={120} ry={50} fill="#C8C0B0" opacity={0.15} />;
      })}
      {night && <Dem />}
      {has("lamp") && <Glow x={600} y={1300} r={620} />}
      {has("pot") && <Glow x={860} y={1690} r={320} k={0.6} />}
      {has("lit") && <Glow x={850} y={800} r={600} k={0.5} />}
    </g>
  );
};

/* ---------- Nhà ông lang dưới gốc núc nác cuối làng ----------
 * night · lamp (ông lang cầm đèn, cửa hắt sáng) · road (đường làng đêm dẫn tới gốc núc nác, xa) · moon */
export const NhaLang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night") || has("road") || has("moon");
  const sky = night ? ["#141C34", "#2E3656"] : ["#C8D4C8", "#F0E8CC"];
  if (has("road")) {
    return (
      <g>
        <defs>
          <linearGradient id="nl-sky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={sky[0]} />
            <stop offset="100%" stopColor={sky[1]} />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#nl-sky2)" />
        <circle cx={780} cy={330} r={64} fill="#F0EAC8" />
        <circle cx={780} cy={330} r={220} fill="#F0EAC8" opacity={0.07} />
        <LuyTre top={900} bottom={1150} dark />
        <NucNac x={540} base={1150} h={620} s={0.9} dark />
        <NhaTranh x={430} y={1150} w={240} s={0.6} lit />
        {/* ruộng hai bên, đường đất vào xa */}
        <path d="M0 1140 L1080 1140 L1080 1920 L0 1920Z" fill="#2A3424" />
        <path d="M500 1150 L580 1150 L900 1920 L180 1920Z" fill="#6A5A44" />
        {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={540 + ((i * 97) % 300) - 150} cy={1300 + i * 80} rx={30 + i * 6} ry={8 + i} fill="#3A3024" opacity={0.6} />)}
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${(i * 79) % 1080} ${1240 + ((i * 53) % 600)} q8 -40 4 -70 M${(i * 79) % 1080 + 14} ${1240 + ((i * 53) % 600)} q-6 -36 -10 -60`} stroke="#3E4E30" strokeWidth={4} fill="none" />)}
        <Dem />
        <Glow x={502} y={1080} r={240} k={0.7} />
        <rect width={W} height={H} fill="#C8D0E8" opacity={0.05} style={{ mixBlendMode: "screen" }} />
      </g>
    );
  }
  return (
    <g>
      <defs>
        <linearGradient id="nl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#nl-sky)" />
      {has("moon") && <circle cx={200} cy={300} r={60} fill="#F0EAC8" />}
      <LuyTre top={980} bottom={1180} dark={night} />
      {/* cây núc nác lớn trùm lên nhà */}
      <NucNac x={760} base={1300} h={1150} s={1} dark={night} />
      {/* nhà tranh nhỏ */}
      <NhaTranh x={180} y={1420} w={520} s={1} lit={has("lamp")} door={has("lamp") ? "open" : "shut"} />
      {/* phên phơi lá thuốc */}
      <g transform="translate(60 1500)">
        <path d="M0 0 L300 -30 L320 40 L20 70Z" fill="#B89A60" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={30 + (i % 8) * 34} cy={10 + Math.floor(i / 8) * 30 - (i % 8) * 3} rx={16} ry={8} fill={i % 3 ? "#5A6A34" : "#7A6A3A"} transform={`rotate(${(i * 47) % 90})`} />)}
        {[30, 290].map((x) => <line key={x} x1={x} y1={60} x2={x} y2={160} stroke="#5A4028" strokeWidth={8} />)}
      </g>
      {/* cối giã thuốc */}
      <g transform="translate(860 1640)">
        <path d="M-60 0 L60 0 L48 -90 L-48 -90Z" fill="#7A7268" stroke={LINE} strokeWidth={4} />
        <line x1={10} y1={-100} x2={60} y2={-260} stroke="#7A5A3A" strokeWidth={14} />
      </g>
      <path d="M0 1420 L1080 1420 L1080 1920 L0 1920Z" fill={night ? "#3A3428" : "#A08A62"} opacity={0.9} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${(i * 113) % 1080} ${1500 + ((i * 71) % 380)} q8 -30 4 -50`} stroke={night ? "#2A3420" : "#6A7A40"} strokeWidth={4} fill="none" />)}
      {night && <Dem />}
      {has("lamp") && <Glow x={440} y={1330} r={560} />}
      {/* lá rụng nhẹ ban ngày */}
      {!night && Array.from({ length: 4 }).map((_, k) => <ellipse key={k} cx={(k * 260 + f * 1.4) % 1080} cy={(k * 330 + f * 2.2) % 1400 + 200} rx={10} ry={5} fill="#7A8A40" opacity={0.7} />)}
    </g>
  );
};

/* ---------- Cận ---------- */

/** Bàn tay trẻ con nắm chặt vạt áo nâu của đứa đằng trước (đoàn rồng rắn), ngược sáng hoàng hôn. */
const TayAo: React.FC = () => {
  const f = useCurrentFrame();
  const tug = Math.sin(f / 5) * 10;
  return (
    <g>
      <Bg c="#3A2440" light="#F09A66" lx={820} ly={300} k={0.35} />
      {/* lưng đứa đằng trước */}
      <g transform={`translate(0 ${tug * 0.4})`}>
        <path d="M150 -40 L930 -40 Q960 500 900 1120 Q540 1180 180 1120 Q120 500 150 -40Z" fill="#6E5A42" stroke={LINE} strokeWidth={7} />
        <path d="M540 -40 L540 1150" stroke="#5A4834" strokeWidth={6} />
        <rect x={640} y={240} width={150} height={120} fill="#8A7458" stroke={LINE} strokeWidth={5} transform="rotate(-6 715 300)" />
        <path d="M650 252 l130 12 M652 346 l126 8" stroke="#5A4630" strokeWidth={4} strokeDasharray="10 10" />
        <path d="M180 1120 Q540 1180 900 1120" stroke="#3E3226" strokeWidth={10} fill="none" />
        {/* vạt áo bị túm, nếp nhăn tỏa ra */}
        {[-150, -80, 0, 80, 150].map((dx, k) => <path key={k} d={`M${540 + dx * 2.2} ${880 + Math.abs(dx)} Q${540 + dx} 1040 ${540 + dx * 0.3} 1130`} stroke="#4E3E2C" strokeWidth={5} fill="none" />)}
        <rect x={0} y={0} width={W} height={1100} fill="#F09A66" opacity={0.08} />
      </g>
      {/* nắm tay */}
      <g transform={`translate(540 ${1170 + tug})`}>
        <path d="M-90 40 L-120 820 L120 820 L100 40Z" fill="#D8B08C" stroke={LINE} strokeWidth={7} />
        <path d="M-120 -40 Q-130 -110 -40 -120 L60 -118 Q140 -110 130 -30 Q130 60 40 80 L-60 80 Q-130 70 -120 -40Z" fill="#E2BC98" stroke={LINE} strokeWidth={7} />
        {[-80, -30, 20, 70].map((dx) => <path key={dx} d={`M${dx} -116 Q${dx + 26} -80 ${dx + 6} -40`} stroke={LINE} strokeWidth={5} fill="none" />)}
        <path d="M-120 -10 Q-60 10 -20 -20" stroke={LINE} strokeWidth={5} fill="none" />
      </g>
      {/* vai áo đứa nắm (mờ, sát máy) */}
      <path d="M-60 1920 Q0 1560 300 1500 L780 1500 Q1080 1560 1140 1920Z" fill="#4E4436" opacity={0.85} />
      <rect width={W} height={H} fill="#2A1A3A" opacity={0.22} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/** Quả núc nác dẹt, dài như lưỡi kiếm rủ dưới tán lá kép, trời chiều tím. */
const QuaNucNac: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="qnn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A2448" />
          <stop offset="60%" stopColor="#9A4A66" />
          <stop offset="100%" stopColor="#E8906A" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#qnn-sky)" />
      <circle cx={760} cy={1500} r={160} fill="#FFD0A0" opacity={0.4} />
      {/* cành ngang */}
      <path d="M-40 260 Q400 200 1120 300" stroke="#2A2018" strokeWidth={30} fill="none" />
      <path d="M300 230 Q420 120 600 80" stroke="#2A2018" strokeWidth={16} fill="none" />
      {/* lá kép: từng cặp lá chét */}
      {Array.from({ length: 7 }).map((_, i) => {
        const x0 = 40 + i * 160, y0 = 230 + (i % 2) * 30;
        return (
          <g key={i} transform={`translate(${x0} ${y0}) rotate(${-30 + (i % 3) * 25 + Math.sin(f / 40 + i) * 3})`}>
            <line x1={0} y1={0} x2={0} y2={-260} stroke="#1E2A1A" strokeWidth={5} />
            {[0, 1, 2, 3].map((k) => [-1, 1].map((d) => <ellipse key={`${k}${d}`} cx={d * 46} cy={-50 - k * 56} rx={44} ry={20} fill="#1E2E1C" transform={`rotate(${d * 20} ${d * 46} ${-50 - k * 56})`} />))}
          </g>
        );
      })}
      {/* quả */}
      {Array.from({ length: 8 }).map((_, i) => {
        const x = 70 + i * 130 + (i % 2) * 20;
        const top = 270 + (i % 3) * 10;
        const len = 620 + ((i * 173) % 380);
        const sw = Math.sin(f / 30 + i * 1.3) * 14;
        return (
          <g key={i}>
            <line x1={x} y1={top - 20} x2={x + sw * 0.2} y2={top + 30} stroke="#2A2018" strokeWidth={7} />
            <path d={`M${x - 22} ${top + 30} Q${x - 18 + sw} ${top + len * 0.55} ${x - 6 + sw * 2} ${top + len} Q${x + 14 + sw * 2} ${top + len + 20} ${x + 26 + sw * 2} ${top + len - 10} Q${x + 28 + sw} ${top + len * 0.5} ${x + 22} ${top + 30}Z`} fill="#4A3624" stroke={LINE} strokeWidth={4} />
            <path d={`M${x} ${top + 50} Q${x + 4 + sw} ${top + len * 0.55} ${x + 8 + sw * 2} ${top + len - 20}`} stroke="#6A5038" strokeWidth={3} fill="none" />
          </g>
        );
      })}
    </g>
  );
};

/** Chiều thứ ba: tay thằng Cu vồ tới chạm phải một bàn tay trắng nhợt chắn ngang trước con Na. */
const TayLanh: React.FC = () => {
  const f = useCurrentFrame();
  const reach = Math.min(1, f / 30);
  return (
    <g>
      <Bg c="#1E1828" light="#B05A6A" lx={540} ly={700} k={0.22} />
      <g transform="translate(540 1000) scale(1.55) translate(-540 -1000)">
      {/* vai áo nâu con Na mờ phía sau */}
      <path d="M200 1920 Q220 1300 540 1240 Q860 1300 880 1920Z" fill="#5E5040" opacity={0.6} />
      {/* bàn tay tái từ phải chắn ngang, xòe */}
      <g transform="translate(1100 990)">
        <path d="M0 -40 L-420 -60 L-420 60 L0 50Z" fill="#6E5A42" stroke={LINE} strokeWidth={6} />
        <path d="M-410 -64 Q-520 -90 -600 -70 Q-640 -40 -620 0 Q-640 40 -600 60 Q-520 80 -410 64Z" fill={PALE} stroke={LINE} strokeWidth={6} />
        {[-70, -36, 0, 34].map((y, k) => <path key={k} d={`M-600 ${y} Q-690 ${y - 8} -720 ${y + 4} Q-700 ${y + 22} -600 ${y + 20}`} fill={PALE} stroke={LINE} strokeWidth={5} />)}
        <path d="M-520 64 Q-560 120 -600 130 Q-610 110 -560 60" fill={PALE} stroke={LINE} strokeWidth={5} />
        {/* hơi lạnh */}
        {[0, 1, 2].map((k) => <path key={k} d={`M${-640 - k * 30} ${-110 - ((f + k * 15) % 45) * 2} q20 -20 0 -40`} stroke="#E0ECF4" strokeWidth={4} fill="none" opacity={0.4} />)}
      </g>
      {/* tay thằng Cu từ trái vồ tới */}
      <g transform={`translate(${-60 + reach * 120} 1060)`}>
        <path d="M-200 -40 L180 -30 L180 40 L-200 50Z" fill="#8DA0B8" stroke={LINE} strokeWidth={6} />
        <ellipse cx={230} cy={4} rx={70} ry={52} fill="#E2BC98" stroke={LINE} strokeWidth={5} />
        {[-28, -6, 16, 36].map((y) => <path key={y} d={`M270 ${y} q30 2 36 14`} stroke={LINE} strokeWidth={4} fill="none" />)}
      </g>
      </g>
      <rect width={W} height={H} fill="#1A2440" opacity={0.3} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/** Nửa mặt dưới đứa thứ chín: cằm gầy, môi tái đang hát, tóc bết rủ, cổ áo nâu vá. */
const MoiTai: React.FC = () => {
  const f = useCurrentFrame();
  const sing = Math.abs(Math.sin(f / 5)) * 18;
  return (
    <g>
      <Bg c="#16121C" light="#9A4A5A" lx={540} ly={400} k={0.2} />
      <g transform="translate(540 820)">
        <path d="M-280 -400 Q-300 160 -110 300 Q0 350 110 300 Q300 160 280 -400Z" fill={PALE} stroke={LINE} strokeWidth={6} />
        <path d={`M-90 120 Q0 ${100 - sing / 3} 90 120 Q0 ${150 + sing} -90 120Z`} fill="#8A8098" stroke={LINE} strokeWidth={5} />
        <path d={`M-80 120 Q0 ${128 + sing / 2} 80 120`} stroke="#3A3040" strokeWidth={4 + sing / 3} fill="none" />
        {/* tóc bết rủ hai bên, che phần trên */}
        <path d="M-360 -120 Q-380 -700 0 -720 Q380 -700 360 -120 Q300 -40 260 60 Q200 -170 0 -180 Q-200 -170 -260 60 Q-300 -40 -360 -120Z" fill="#141014" />
        {[-260, -170, -80, 60, 160, 250].map((x, i) => <path key={i} d={`M${x} -200 Q${x + (i % 2 ? 14 : -14)} 0 ${x + (i % 2 ? 30 : -30)} ${120 + (i % 3) * 40}`} stroke="#141014" strokeWidth={22} fill="none" strokeLinecap="round" />)}
      </g>
      {/* cổ áo nâu, miếng vá */}
      <path d="M140 1920 Q160 1300 400 1220 L680 1220 Q920 1300 940 1920Z" fill={NAU} stroke={LINE} strokeWidth={6} />
      <rect x={720} y={1340} width={120} height={90} fill="#8A7458" stroke={LINE} strokeWidth={4} transform="rotate(-6 780 1385)" />
      <path d="M730 1350 l100 10 M732 1420 l96 6" stroke="#5A4630" strokeWidth={3} strokeDasharray="8 8" />
      <rect width={W} height={H} fill="#1A1A3A" opacity={0.35} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/** Lần lộ mặt duy nhất: thằng Tí dưới gốc cau, ánh trăng, mặt tái, ướt mồ hôi sốt, mắt nhìn thẳng. Không máu, không méo. */
const MatTi: React.FC = () => {
  const f = useCurrentFrame();
  const come = Math.min(1, f / 60);
  return (
    <g>
      <Bg c="#0A0E18" light="#8A9AC8" lx={300} ly={300} k={0.2} />
      <g transform={`translate(540 ${900}) scale(${0.92 + come * 0.08})`}>
        {/* tai */}
        <ellipse cx={-300} cy={20} rx={40} ry={70} fill={PALE} stroke={LINE} strokeWidth={5} />
        <ellipse cx={300} cy={20} rx={40} ry={70} fill={PALE} stroke={LINE} strokeWidth={5} />
        {/* mặt trẻ con tròn */}
        <path d="M-290 -160 Q-300 240 -110 350 Q0 390 110 350 Q300 240 290 -160 Q250 -330 0 -340 Q-250 -330 -290 -160Z" fill={PALE} stroke={LINE} strokeWidth={6} />
        {/* tóc ngắn bết mồ hôi, lọn dính trán */}
        <path d="M-310 -120 Q-330 -440 0 -450 Q330 -440 310 -120 Q280 -300 0 -300 Q-280 -300 -310 -120Z" fill="#141014" stroke={LINE} strokeWidth={5} />
        {[-180, -60, 70, 190].map((x, i) => <path key={i} d={`M${x} -300 Q${x - 24} -230 ${x + (i % 2 ? 20 : -18)} -170`} stroke="#141014" strokeWidth={10} fill="none" strokeLinecap="round" />)}
        {/* quầng mắt */}
        {[-120, 120].map((x) => <ellipse key={x} cx={x} cy={0} rx={84} ry={64} fill="#A4AEBC" opacity={0.55} />)}
        {/* mắt mở to, nhìn thẳng ống kính */}
        {[-120, 120].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={0} rx={60} ry={42} fill="#E6EAE8" stroke={LINE} strokeWidth={5} />
            <circle cx={x} cy={2} r={28} fill="#2A2A30" />
            <circle cx={x} cy={2} r={14} fill="#060608" />
            <circle cx={x + 9} cy={-8} r={6} fill="#FFFFFF" opacity={0.8} />
          </g>
        ))}
        <path d="M-180 -90 Q-120 -102 -60 -88 M60 -88 Q120 -102 180 -90" stroke="#1A1618" strokeWidth={11} fill="none" strokeLinecap="round" />
        <path d="M0 20 L-12 110 Q0 120 16 112" stroke="#9AA4AC" strokeWidth={5} fill="none" />
        {/* môi tái khép */}
        <path d="M-60 200 Q0 190 60 200 Q0 218 -60 200Z" fill="#8A8098" stroke={LINE} strokeWidth={4} />
        {/* mồ hôi sốt */}
        {[[-210, -120], [200, -150], [-240, 120], [230, 90], [-20, -250]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y + ((f * 0.5 + i * 13) % 40)} rx={8} ry={12} fill="#D4E0EA" opacity={0.75} />)}
      </g>
      {/* cổ áo nâu vá */}
      <path d="M150 1920 Q170 1440 400 1340 L680 1340 Q910 1440 930 1920Z" fill={NAU} stroke={LINE} strokeWidth={6} />
      <rect x={230} y={1500} width={110} height={84} fill="#8A7458" stroke={LINE} strokeWidth={4} transform="rotate(8 285 1542)" />
      {/* lá cau đen phía trên */}
      {[-30, 10, 50].map((a, k) => <path key={k} d="M0 0 Q300 -60 700 60" stroke="#0E140C" strokeWidth={30} fill="none" transform={`translate(${-100 + k * 60} 120) rotate(${a + Math.sin(f / 40 + k) * 3})`} />)}
      <rect width={W} height={H} fill="#2A3A6A" opacity={0.3} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/** Cửa buồng treo lưới đánh cá, bùa giấy vàng; ánh đèn lọt khe; có tiếng ho bên trong. */
const LuoiCua: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#20160E" light="#E8A050" lx={540} ly={1000} k={0.18} />
      <rect x={180} y={200} width={720} height={1600} fill="#2A1A10" stroke={LINE} strokeWidth={8} />
      <rect x={520} y={200} width={40} height={1600} fill="#E8A050" opacity={0.5} />
      {Array.from({ length: 14 }).map((_, i) => <path key={`a${i}`} d={`M${150 + i * 60} 160 Q${160 + i * 60 + Math.sin(f / 30 + i) * 8} 1000 ${150 + i * 60} 1840`} stroke="#C0B8A0" strokeWidth={4} fill="none" />)}
      {Array.from({ length: 28 }).map((_, j) => <path key={`b${j}`} d={`M140 ${180 + j * 60} Q540 ${200 + j * 60 + Math.sin(f / 30 + j) * 6} 940 ${180 + j * 60}`} stroke="#C0B8A0" strokeWidth={4} fill="none" />)}
      <path d="M120 170 L960 170" stroke="#6A5A40" strokeWidth={20} />
      {[[330, 420], [700, 600], [450, 1050], [760, 1250]].map(([x, y], k) => (
        <g key={k} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 22 + k) * 5})`}>
          <rect x={-50} y={0} width={100} height={300} fill="#E8C850" stroke={LINE} strokeWidth={4} />
          <path d="M-24 40 q24 20 0 44 q-24 24 0 48 q28 24 0 52 M-28 220 h56 M-20 252 h40" stroke="#B02A1A" strokeWidth={7} fill="none" />
        </g>
      ))}
      <Glow x={540} y={1000} r={500} k={0.4} />
    </g>
  );
};

/** Lò đốt vàng mã cháy rừng rực, khói mù, sau là cánh cửa đóng then. */
const VangChay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#1A100A" light="#FF9A3D" lx={540} ly={1400} k={0.3} />
      <rect x={140} y={100} width={800} height={1000} fill="#3A2416" stroke={LINE} strokeWidth={8} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={190 + i * 100} y1={110} x2={190 + i * 100} y2={1090} stroke="#24160C" strokeWidth={6} />)}
      <rect x={100} y={560} width={880} height={50} fill="#5A3A22" stroke={LINE} strokeWidth={5} />
      <g transform="translate(540 1700)">
        <path d="M-260 0 L260 0 L220 -260 L-220 -260Z" fill="#5A5048" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 7 }).map((_, k) => {
          const h = 260 + Math.sin(f / 3 + k * 1.7) * 60;
          return <path key={k} d={`M${-180 + k * 60} -260 q${30 + Math.sin(f / 4 + k) * 20} ${-h / 2} 0 ${-h} q-20 ${h * 0.3} ${-20} ${h}Z`} fill={k % 2 ? "#FF9A3D" : "#FFC860"} opacity={0.9} />;
        })}
        {/* giấy vàng bay */}
        {Array.from({ length: 6 }).map((_, k) => {
          const t = (f * 2 + k * 60) % 300;
          return <rect key={k} x={-120 + k * 50 + Math.sin(t / 30) * 40} y={-300 - t * 2} width={40} height={40} fill="#E8C850" opacity={1 - t / 300} transform={`rotate(${t * 2} ${-100 + k * 50} ${-300 - t * 2})`} />;
        })}
      </g>
      {Array.from({ length: 6 }).map((_, k) => {
        const y = 1400 - ((f * 2 + k * 170) % 1300);
        return <ellipse key={k} cx={540 + Math.sin(f / 25 + k) * 120} cy={y} rx={200} ry={90} fill="#8A8078" opacity={0.2} />;
      })}
      <Glow x={540} y={1500} r={700} k={0.8} />
    </g>
  );
};

/** Đôi dép nhỏ nằm lăn lóc giữa sân gạch, khói vàng bay qua. (Cái chết của thằng Tí chỉ gợi bằng đôi dép.) */
const DepNho: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#8A5A44" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={i * 260} x2={W} y2={i * 260 + 60} stroke="#6A4434" strokeWidth={6} />)}
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 220} y1={0} x2={i * 220 - 120} y2={H} stroke="#6A4434" strokeWidth={6} />)}
      {[[400, 980, -24], [700, 1180, 38]].map(([x, y, r], k) => (
        <g key={k} transform={`translate(${x} ${y}) rotate(${r}) scale(3)`}>
          <ellipse cx={0} cy={10} rx={46} ry={10} fill="#000" opacity={0.25} />
          <path d="M-40 0 Q-46 -24 -10 -26 L40 -22 Q52 -10 40 4 L-30 8Z" fill="#7A5A3A" stroke={LINE} strokeWidth={2} />
          <path d="M-8 -24 Q4 -40 18 -22" stroke="#3A2A1C" strokeWidth={4} fill="none" />
        </g>
      ))}
      {Array.from({ length: 5 }).map((_, k) => {
        const x = ((f * 3 + k * 260) % 1500) - 200;
        return <ellipse key={k} cx={x} cy={500 + k * 260} rx={320} ry={110} fill="#C8C0B8" opacity={0.16} />;
      })}
      <rect width={W} height={H} fill="#2A1A2A" opacity={0.35} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/** Nồi thuốc sắc trên bếp ba hòn đá, hơi bốc, lửa hồng (cận). */
const NoiThuoc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#1E140C" light="#FF9A3D" lx={540} ly={1500} k={0.3} />
      <g transform="translate(540 1500) scale(2.6)">
        {[-70, 0, 70].map((dx) => <ellipse key={dx} cx={dx} cy={20} rx={34} ry={22} fill="#6A6460" stroke={LINE} strokeWidth={2} />)}
        {[0, 1, 2].map((k) => <path key={k} d={`M${-40 + k * 40} 10 q${12 + Math.sin(f / 3 + k) * 8} -26 0 -46`} stroke="#FF9A3D" strokeWidth={10} fill="none" />)}
        <path d="M-90 -30 Q-100 -150 0 -160 Q100 -150 90 -30Z" fill="#8A5A3A" stroke={LINE} strokeWidth={2.5} />
        <ellipse cx={0} cy={-156} rx={78} ry={16} fill="#3A2416" stroke={LINE} strokeWidth={2} />
        <path d="M-60 -100 Q0 -90 60 -100" stroke="#6A4028" strokeWidth={3} fill="none" />
      </g>
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${440 + k * 60} 1080 q${40 + Math.sin(f / 12 + k) * 30} -200 0 -400 q-30 -140 20 -300`} stroke="#E8E4DA" strokeWidth={10} fill="none" opacity={0.35} />)}
      <Glow x={540} y={1560} r={520} k={0.7} />
    </g>
  );
};

const CLOSEUP13_LIST: Record<string, [string, React.FC]> = {
  tayAo: ["những bàn tay nhỏ nắm chặt vạt áo nâu của nhau, ngược sáng hoàng hôn", TayAo],
  quaNucNac: ["quả núc nác dài như lưỡi kiếm rủ dưới tán, trời chiều tím", QuaNucNac],
  tayLanh: ["tay thằng Cu vồ tới chạm phải bàn tay trắng nhợt chắn ngang, hơi lạnh", TayLanh],
  moiTai: ["nửa mặt dưới đứa thứ chín: môi tái đang hát, tóc bết, cổ áo nâu vá", MoiTai],
  matTi: ["lộ mặt (một lần): thằng Tí dưới gốc cau, mặt tái ướt mồ hôi, mắt nhìn thẳng", MatTi],
  luoiCua: ["cửa buồng treo lưới đánh cá, bùa giấy vàng, ánh đèn lọt khe", LuoiCua],
  vangChay: ["lò đốt vàng mã cháy rừng rực, khói, sau là cửa đóng then", VangChay],
  depNho: ["đôi dép nhỏ lăn lóc giữa sân gạch, khói vàng bay qua", DepNho],
  noiThuoc: ["nồi thuốc sắc trên bếp ba hòn đá, hơi bốc, lửa hồng", NoiThuoc],
};
export const CLOSEUP13 = Object.keys(CLOSEUP13_LIST);
export const CLOSEUP13_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP13_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup13: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP13_LIST[item]?.[1];
  return C ? <C /> : null;
};

