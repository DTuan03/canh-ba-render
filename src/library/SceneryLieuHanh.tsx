import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Năm tôi ba tuổi, mẹ bán khoán tôi cho Mẫu" (Tam tòa Thánh Mẫu · đề A, Mẫu Liễu Hạnh): Vụ Bản, Nam Định, 1996–2005.
 * Phủ Dầy (cổng ngày hội, trong cung đốt sớ, hiên phủ đêm có đèn lồng đỏ, nơi Mẫu hiện trong giấc mơ),
 * nhà cấp bốn (gian giữa, cổng tre đêm sương), đường đê sương, và các cận cảnh (đôi giày vải đỏ, sớ, hũ sành…).
 * Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GOLD = "#E3B23C";
const GOLD_D = "#B8862A";
const DO = "#B8241E";
const DO_D = "#7E1612";

/* ---------- MẪU LIỄU HẠNH (vẽ riêng, luật 2B-2) ----------
 * Hình tượng theo nguồn (ghi ở stories/mau-lieu-hanh-ban-khoan/loi.md):
 * - Phủ Tây Hồ (lý lịch di tích 1994, dẫn trong vanhoanghethuat.vn): tượng Mẫu Liễu Hạnh mặc áo đỏ, ngồi giữa, khám sơn son thếp vàng;
 *   mô tả du lịch: áo đỏ, khăn vàng vắt qua người, ngồi xếp bằng.
 * - Pho tượng Phủ Nấp (báo Nam Định): người phụ nữ phúc hậu, ngồi trên ngai, một tay ấn quyết, áo đỏ, vương miện lộng lẫy.
 * - Điện Mẫu: chim phượng tượng trưng thiên chức làm mẹ → phượng trên vương miện.
 * Ngồi xếp bằng trên hiên cạnh đứa trẻ (thị kiến trong giấc mơ, không phải buổi hầu), một tay vươn ra vuốt tóc, một tay bắt ấn trên gối.
 * (x, y) = giữa đáy vạt áo khi ngồi. reach: tay trái vươn sang trái (về phía đứa trẻ) và đung đưa nhẹ như đang vuốt tóc. */
export const MauLieuHanh: React.FC<{ x: number; y: number; s?: number; reach?: boolean; fade?: number }> = ({ x, y, s = 1, reach = true, fade = 1 }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 50], [0, 1], { extrapolateRight: "clamp" }) * fade;
  const breathe = 1 + Math.sin(f / 30) * 0.02;
  const stroke = reach ? Math.sin(f / 22) * 14 : 0;
  const cloud = (cx: number, cy: number, k = 1) => (
    <path
      key={`${cx}-${cy}`}
      d={`M${cx - 26 * k} ${cy} q${-4 * k} ${-22 * k} ${16 * k} ${-20 * k} q${8 * k} ${-18 * k} ${26 * k} ${-4 * k} q${20 * k} ${-6 * k} ${20 * k} ${14 * k} q${12 * k} ${10 * k} ${-4 * k} ${16 * k} Z`}
      fill="none"
      stroke={GOLD}
      strokeWidth={4}
      opacity={0.9}
    />
  );
  const hoa = (cx: number, cy: number, r = 11) => (
    <g key={`h${cx}-${cy}`} transform={`translate(${cx} ${cy})`}>
      {[0, 72, 144, 216, 288].map((d) => (
        <ellipse key={d} cx={0} cy={-r * 0.7} rx={r * 0.42} ry={r * 0.7} fill={GOLD} transform={`rotate(${d})`} />
      ))}
      <circle r={r * 0.32} fill="#F6D27A" />
    </g>
  );
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="mlhGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFF2D6" stopOpacity={0.95} />
          <stop offset="40%" stopColor="#FFC890" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#E06040" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="mlhRobe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D2342A" />
          <stop offset="100%" stopColor={DO} />
        </linearGradient>
        <linearGradient id="mlhSash" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F6D27A" />
          <stop offset="100%" stopColor={GOLD_D} />
        </linearGradient>
      </defs>
      {/* quầng sáng ấm sau lưng */}
      <ellipse cx={x} cy={y - 520 * s} rx={560 * s * breathe} ry={720 * s * breathe} fill="url(#mlhGlow)" />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {/* hào quang sau đầu */}
        <circle cx={0} cy={-820} r={200} fill="#FFF2D0" opacity={0.32} />
        <circle cx={0} cy={-820} r={200} fill="none" stroke={GOLD} strokeWidth={7} opacity={0.85} />
        <circle cx={0} cy={-820} r={222} fill="none" stroke={GOLD} strokeWidth={2} opacity={0.5} strokeDasharray="6 12" />
        {/* vạt áo xòe khi ngồi xếp bằng */}
        <path d="M-330 0 Q-340 -150 -220 -250 L220 -250 Q340 -150 330 0 Q0 40 -330 0Z" fill="url(#mlhRobe)" stroke={LINE} strokeWidth={5} />
        <path d="M-330 0 Q0 40 330 0" stroke={GOLD} strokeWidth={14} fill="none" />
        {[-220, -80, 80, 220].map((cx, i) => cloud(cx, -60 - (i % 2) * 40, 1.1))}
        {/* thân áo */}
        <path d="M-130 -640 Q-200 -440 -220 -250 L220 -250 Q200 -440 130 -640 Q0 -668 -130 -640Z" fill="url(#mlhRobe)" stroke={LINE} strokeWidth={5} />
        {[[-120, -420], [110, -360], [-60, -310], [140, -500]].map(([cx, cy]) => hoa(cx, cy))}
        {cloud(-40, -500, 0.9)}
        {/* cổ áo giao lĩnh viền vàng */}
        <path d="M-104 -650 L0 -450 L104 -650" stroke={GOLD} strokeWidth={22} fill="none" strokeLinejoin="round" />
        {/* khăn vàng vắt qua người (vai trái xuống hông phải) */}
        <path d="M-120 -640 Q-30 -470 150 -260 L196 -280 Q20 -500 -76 -664Z" fill="url(#mlhSash)" stroke={LINE} strokeWidth={4} />
        <path d="M150 -260 Q210 -180 250 -40 L280 -60 Q250 -190 196 -280Z" fill="url(#mlhSash)" stroke={LINE} strokeWidth={3} />
        {/* chuỗi ngọc */}
        {Array.from({ length: 13 }).map((_, i) => {
          const t = (i - 6) / 6;
          return <circle key={i} cx={t * 88} cy={-614 + (1 - t * t) * 74} r={7} fill="#FFF6E0" stroke="#C9A860" strokeWidth={2} />;
        })}
        {/* tay phải (bên phải khung) đặt trên gối, bắt ấn */}
        <path d="M120 -600 Q250 -440 210 -250 L140 -250 Q170 -400 100 -500Z" fill="url(#mlhRobe)" stroke={LINE} strokeWidth={5} />
        <path d="M212 -256 L138 -256" stroke={GOLD} strokeWidth={10} />
        <path d="M150 -250 L160 -330 Q164 -346 176 -344 L180 -290 L186 -352 Q192 -366 204 -360 L204 -280 Q206 -250 186 -236Z" fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
        <circle cx={168} cy={-276} r={8} fill="#F3DCC8" stroke={LINE} strokeWidth={3} />
        {/* tay trái: vươn sang trái, hạ xuống vuốt tóc đứa trẻ */}
        {reach ? (
          <g transform={`rotate(${stroke * 0.08} -120 -600)`}>
            <path d={`M-120 -600 Q-300 -560 ${-420 + stroke} -440 L${-400 + stroke} -380 Q-280 -480 -110 -500Z`} fill="url(#mlhRobe)" stroke={LINE} strokeWidth={5} />
            <path d={`M${-430 + stroke} -446 L${-396 + stroke} -374`} stroke={GOLD} strokeWidth={10} />
            <path d={`M${-414 + stroke} -420 Q${-470 + stroke} -400 ${-500 + stroke} -350 Q${-500 + stroke} -330 ${-480 + stroke} -334 Q${-450 + stroke} -370 ${-404 + stroke} -380Z`} fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
          </g>
        ) : (
          <>
            <path d="M-120 -600 Q-250 -440 -210 -250 L-140 -250 Q-170 -400 -100 -500Z" fill="url(#mlhRobe)" stroke={LINE} strokeWidth={5} />
            <path d="M-212 -256 L-138 -256" stroke={GOLD} strokeWidth={10} />
            <ellipse cx={-170} cy={-240} rx={34} ry={22} fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
          </>
        )}
        {/* cổ, mặt hiền, mắt nhìn xuống về phía đứa trẻ */}
        <rect x={-22} y={-700} width={44} height={56} fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-790} rx={76} ry={92} fill="#F6E3D2" stroke={LINE} strokeWidth={5} />
        <path d="M-76 -796 Q-80 -864 -50 -880 L50 -880 Q80 -864 76 -796 Q66 -848 0 -858 Q-66 -848 -76 -796Z" fill="#1F1A24" />
        <path d="M-48 -782 q16 10 32 2" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M10 -780 q16 10 32 2" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M-50 -812 q20 -10 38 -4" stroke="#5A4636" strokeWidth={3} fill="none" />
        <path d="M10 -816 q20 -6 38 4" stroke="#5A4636" strokeWidth={3} fill="none" />
        <circle cx={0} cy={-826} r={5} fill="#C0453A" />
        <path d="M-13 -738 q13 8 26 0" stroke="#C0453A" strokeWidth={4} fill="none" strokeLinecap="round" />
        <ellipse cx={-44} cy={-756} rx={14} ry={8} fill="#F2B8A8" opacity={0.45} />
        <ellipse cx={44} cy={-756} rx={14} ry={8} fill="#F2B8A8" opacity={0.45} />
        {[-76, 76].map((ex) => <circle key={ex} cx={ex} cy={-760} r={7} fill={GOLD} stroke={LINE} strokeWidth={2} />)}
        {/* vương miện vàng: vành, thân vảy, ngọn lửa giữa, hai cánh phượng, tua rủ */}
        <path d="M-108 -866 Q0 -900 108 -866 L100 -898 Q0 -934 -100 -898Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
        <path d="M-96 -900 Q-84 -1000 0 -1012 Q84 -1000 96 -900 Q0 -934 -96 -900Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 6 - (r % 2) }).map((__, i) => (
            <path key={`${r}-${i}`} d={`M${-72 + i * 29 + (r % 2) * 14} ${-912 - r * 17} q7 -8 14 0`} stroke={GOLD_D} strokeWidth={3} fill="none" />
          )),
        )}
        <circle cx={0} cy={-944} r={12} fill="#D8402C" stroke={LINE} strokeWidth={3} />
        <path d="M0 -1002 Q-42 -1052 -22 -1104 Q-6 -1072 0 -1136 Q6 -1072 22 -1104 Q42 -1052 0 -1002Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={-1040} r={8} fill="#D8402C" stroke={LINE} strokeWidth={2} />
        {[-1, 1].map((d) => (
          <g key={d}>
            {/* cánh phượng: thân cong, đuôi ba lông */}
            <path d={`M${d * 90} -940 Q${d * 150} -990 ${d * 200} -1000 Q${d * 176} -980 ${d * 186} -960 Q${d * 150} -960 ${d * 96} -914Z`} fill={GOLD} stroke={LINE} strokeWidth={4} />
            <path d={`M${d * 196} -998 q${d * 30} -6 ${d * 46} -40 M${d * 192} -990 q${d * 40} 6 ${d * 62} -14 M${d * 186} -978 q${d * 36} 18 ${d * 58} 12`} stroke={GOLD} strokeWidth={6} fill="none" strokeLinecap="round" />
            <circle cx={d * 200} cy={-1004} r={6} fill="#D8402C" />
            <line x1={d * 104} y1={-880} x2={d * 108} y2={-756} stroke={GOLD} strokeWidth={4} />
            <circle cx={d * 108} cy={-750} r={9} fill="#D8402C" stroke={LINE} strokeWidth={2} />
            <path d={`M${d * 108} -741 l${d * -8} 32 M${d * 108} -741 l0 36 M${d * 108} -741 l${d * 8} 32`} stroke={GOLD} strokeWidth={3} />
          </g>
        ))}
      </g>
    </g>
  );
};

/* Đèn lồng đỏ treo, đung đưa nhẹ */
const DenLong: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 1 }) => {
  const f = useCurrentFrame();
  const r = Math.sin(f / 26 + x) * 3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <line x1={0} y1={-140} x2={0} y2={-58} stroke="#3A2A22" strokeWidth={4} />
      <rect x={-24} y={-62} width={48} height={14} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
      <ellipse cx={0} cy={0} rx={56} ry={62} fill={lit ? "#E0402C" : "#7A2A22"} stroke={LINE} strokeWidth={4} />
      {[-30, 0, 30].map((dx) => <path key={dx} d={`M${dx} -60 Q${dx * 1.5} 0 ${dx} 60`} stroke={DO_D} strokeWidth={3} fill="none" />)}
      <rect x={-24} y={52} width={48} height={14} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
      <path d="M-10 66 L-14 110 M0 66 L0 116 M10 66 L14 110" stroke={GOLD} strokeWidth={4} />
      {lit ? <ellipse cx={0} cy={0} rx={30} ry={36} fill="#FFD08A" opacity={0.35} /> : null}
    </g>
  );
};

/* Hương cắm, khói bay */
const Huong: React.FC<{ x: number; y: number; n?: number; s?: number }> = ({ x, y, n = 3, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: n }).map((_, k) => (
        <g key={k} transform={`translate(${(k - (n - 1) / 2) * 12} 0)`}>
          <line x1={0} y1={0} x2={(k - 1) * 4} y2={-90} stroke="#B03A2A" strokeWidth={4} />
          <circle cx={(k - 1) * 4} cy={-92} r={4} fill="#FF7A3A" />
          <path d={`M${(k - 1) * 4} -96 q${8 + Math.sin(f / 14 + k) * 8} -50 -4 -110 q-12 -50 ${6 + Math.sin(f / 18 + k) * 8} -110`} stroke="#EEE" strokeWidth={4} fill="none" opacity={0.4} />
        </g>
      ))}
    </g>
  );
};

/* Sương trôi thành dải mờ (không thành lớp phẳng) */
const Suong: React.FC<{ y0: number; y1: number; k?: number; c?: string }> = ({ y0, y1, k = 1, c = "#EEF0F0" }) => {
  // sương là một khối mờ liền (nền dải mờ dần hai mép + các đám lớn chồng nhau trôi chậm), không thành vạch ngang
  const f = useCurrentFrame();
  const h = y1 - y0;
  const id = `lhSuong${Math.round(y0)}`;
  const puffs = [[160, 0.15], [640, 0.35], [980, 0.6], [380, 0.8], [820, 0.98]];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c} stopOpacity={0} />
          <stop offset="0.4" stopColor={c} stopOpacity={0.34 * k} />
          <stop offset="0.75" stopColor={c} stopOpacity={0.3 * k} />
          <stop offset="1" stopColor={c} stopOpacity={0} />
        </linearGradient>
        <filter id={id} x="-50%" y="-100%" width="200%" height="300%">
          <feGaussianBlur stdDeviation={70} />
        </filter>
      </defs>
      <rect x={-100} y={y0 - h * 0.25} width={1280} height={h * 1.5} fill={`url(#${id}g)`} />
      <g filter={`url(#${id})`}>
        {puffs.map(([cx, t], i) => {
          const dx = Math.sin(f / 90 + i * 2.1) * 120 + ((f * 0.35 + i * 230) % 1400) - 700;
          return <ellipse key={i} cx={cx + dx * 0.4} cy={y0 + h * t} rx={520} ry={h * 0.32 + 60} fill={c} opacity={0.22 * k} />;
        })}
      </g>
    </g>
  );
};

/* Mái đền phủ Bắc Bộ: mái cong ngói mũi hài, đầu đao */
const MaiDen: React.FC<{ x: number; y: number; w: number; h?: number; c?: string; o?: number }> = ({ x, y, w, h = 120, c = "#5A3A32", o = 1 }) => (
  <g opacity={o}>
    <path d={`M${x - w / 2 - 40} ${y + h} Q${x - w / 2} ${y + h - 10} ${x - w / 2 + 30} ${y + 10} L${x + w / 2 - 30} ${y + 10} Q${x + w / 2} ${y + h - 10} ${x + w / 2 + 40} ${y + h} Q${x} ${y + h - 26} ${x - w / 2 - 40} ${y + h}Z`} fill={c} stroke={LINE} strokeWidth={4} />
    {Array.from({ length: Math.floor(w / 30) }).map((_, i) => (
      <line key={i} x1={x - w / 2 + 20 + i * 30} y1={y + 16} x2={x - w / 2 + 10 + i * 30.6} y2={y + h - 14} stroke="#3A2420" strokeWidth={2} opacity={0.5} />
    ))}
    <path d={`M${x - w / 2 - 40} ${y + h} q-18 -30 -6 -58`} stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d={`M${x + w / 2 + 40} ${y + h} q18 -30 6 -58`} stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" />
    <rect x={x - w / 2 + 30} y={y} width={w - 60} height={14} fill="#7A5A48" stroke={LINE} strokeWidth={3} />
    <path d={`M${x - 40} ${y} q40 -40 80 0`} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
  </g>
);

/* Người trong đám đông (bóng, nền xa) */
const Dong: React.FC<{ y: number; n: number; s?: number; seed?: number; c?: string[] }> = ({ y, n, s = 1, seed = 1, c = ["#3A3440", "#5A3A3A", "#2E3A4A", "#6A5A48", "#7A2A2A"] }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = ((i * 137 + seed * 53) % 1180) - 50;
        const h = (90 + ((i * 31) % 40)) * s;
        const bob = Math.sin(f / 9 + i) * 3;
        const col = c[(i + seed) % c.length];
        return (
          <g key={i} transform={`translate(${x} ${y + ((i * 17) % 30) * s + bob})`}>
            <path d={`M${-26 * s} 0 Q${-28 * s} ${-h * 0.6} 0 ${-h * 0.66} Q${28 * s} ${-h * 0.6} ${26 * s} 0Z`} fill={col} />
            <circle cx={0} cy={-h * 0.8} r={17 * s} fill="#2A2228" />
            {i % 4 === 0 && <path d={`M${-30 * s} ${-h * 0.86} L0 ${-h * 1.02} L${30 * s} ${-h * 0.86}Z`} fill="#D8C090" />}
          </g>
        );
      })}
    </g>
  );
};

/* Cờ ngũ sắc trên dây chéo */
const CoNguSac: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => {
  const f = useCurrentFrame();
  const cs = ["#D8402C", "#E3B23C", "#3E7A4E", "#2E6A9A", "#F4F1EA"];
  const n = 12;
  return (
    <g>
      <path d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 60} ${x1} ${y1}`} stroke="#3A2A22" strokeWidth={3} fill="none" />
      {Array.from({ length: n }).map((_, i) => {
        const t = (i + 0.5) / n;
        const x = x0 + (x1 - x0) * t;
        const y = y0 + (y1 - y0) * t + 240 * t * (1 - t);
        const sw = Math.sin(f / 10 + i) * 6;
        return <path key={i} d={`M${x - 18} ${y} L${x + 18} ${y} L${x + sw} ${y + 46}Z`} fill={cs[i % 5]} stroke={LINE} strokeWidth={2} />;
      })}
    </g>
  );
};

/* ---------- Phủ Dầy nhìn từ sân: nghi môn / cổng phủ mái cong, cột trụ, sân gạch, cây đại, lư hương đá
 * (người đứng ở sân: y≈1720 size 560; đứng bên cột cổng: x≈0.2 y≈1640)
 * variants: day (sáng) · festival (hội: cờ ngũ sắc, đám đông, khói hương, kiệu xa) · dusk (chiều tối, đèn lồng đỏ, người vãn) ---------- */
export const PhuDay: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const fest = has("festival");
  const dusk = has("dusk");
  const sky = dusk ? ["#3A3A62", "#C87A5A"] : ["#BCD4E2", "#F4EAD2"];
  return (
    <g>
      <defs>
        <linearGradient id="pdSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id="pdSan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dusk ? "#6A4A40" : "#B88A6A"} />
          <stop offset="100%" stopColor={dusk ? "#3A2A2A" : "#8A5E48"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#pdSky)" />
      {/* cây cổ thụ hai bên nền */}
      {[[90, 620, 230], [990, 600, 250], [520, 520, 300]].map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill={dusk ? "#2A3A34" : "#4E6E48"} />
          <circle cx={cx + 60} cy={cy - 50} r={r * 0.7} fill={dusk ? "#22302C" : "#5E7E54"} />
        </g>
      ))}
      {/* tòa phủ phía sau */}
      <MaiDen x={540} y={640} w={760} h={150} c={dusk ? "#3A2626" : "#6A4238"} />
      <rect x={200} y={790} width={680} height={260} fill={dusk ? "#5A2A24" : "#9A4A36"} stroke={LINE} strokeWidth={4} />
      {[240, 360, 480, 600, 720, 840].map((cx) => <rect key={cx} x={cx - 14} y={790} width={28} height={260} fill={dusk ? "#7A2A22" : "#B8382A"} stroke={LINE} strokeWidth={3} />)}
      {[300, 420, 540, 660, 780].map((cx, i) => (
        <rect key={cx} x={cx - 44} y={850} width={88} height={200} fill={i === 2 ? "#3A1A14" : dusk ? "#4A2018" : "#7A3022"} stroke={LINE} strokeWidth={3} />
      ))}
      {dusk && <Glow x={540} y={950} r={260} k={0.9} />}
      {/* nghi môn (cổng phủ) phía trước: bốn trụ, mái cong giữa */}
      <g>
        {[150, 380, 700, 930].map((cx, i) => (
          <g key={cx}>
            <rect x={cx - 34} y={i === 1 || i === 2 ? 760 : 880} width={68} height={i === 1 || i === 2 ? 640 : 520} fill={dusk ? "#8A7A6A" : "#D8CCB4"} stroke={LINE} strokeWidth={5} />
            <path d={`M${cx - 44} ${i === 1 || i === 2 ? 760 : 880} L${cx} ${i === 1 || i === 2 ? 690 : 820} L${cx + 44} ${i === 1 || i === 2 ? 760 : 880}Z`} fill={dusk ? "#6A5A4A" : "#B8A888"} stroke={LINE} strokeWidth={4} />
            <circle cx={cx} cy={i === 1 || i === 2 ? 676 : 806} r={18} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
            <rect x={cx - 20} y={i === 1 || i === 2 ? 820 : 940} width={40} height={320} fill={dusk ? "#7A6A5A" : "#C8BCA0"} />
          </g>
        ))}
        <MaiDen x={540} y={700} w={280} h={90} c={dusk ? "#4A2A26" : "#7A4A3C"} />
        <rect x={420} y={800} width={240} height={50} fill={DO} stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((k) => <rect key={k} x={448 + k * 70} y={812} width={44} height={26} fill={GOLD} opacity={0.85} />)}
      </g>
      {/* sân gạch */}
      <path d={`M0 1360 L${W} 1360 L${W} ${H} L0 ${H}Z`} fill="url(#pdSan)" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={0} y1={1380 + i * i * 4.6} x2={W} y2={1380 + i * i * 4.6} stroke={dusk ? "#2A1E1E" : "#6A4434"} strokeWidth={2} opacity={0.6} />
      ))}
      {Array.from({ length: 15 }).map((_, i) => (
        <line key={`v${i}`} x1={540 + (i - 7) * 60} y1={1360} x2={540 + (i - 7) * 190} y2={H} stroke={dusk ? "#2A1E1E" : "#6A4434"} strokeWidth={2} opacity={0.5} />
      ))}
      {/* cây đại trái, lư hương đá giữa sân */}
      <g>
        <path d="M60 1500 Q40 1200 90 980 Q120 1100 110 1500Z" fill="#5A4A3A" stroke={LINE} strokeWidth={4} />
        <circle cx={60} cy={960} r={140} fill={dusk ? "#2A3A30" : "#5E8A50"} />
        {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={10 + (i % 4) * 34} cy={900 + Math.floor(i / 4) * 60} r={10} fill="#F8F2E4" />)}
      </g>
      <g transform="translate(540 1420)">
        <rect x={-70} y={-20} width={140} height={90} fill="#8A8478" stroke={LINE} strokeWidth={4} />
        <path d="M-110 -20 Q-100 -110 0 -116 Q100 -110 110 -20Z" fill="#6A6458" stroke={LINE} strokeWidth={4} />
        <Huong x={0} y={-110} n={5} s={1.1} />
      </g>
      {fest && (
        <g>
          <CoNguSac x0={-20} y0={700} x1={560} y1={760} />
          <CoNguSac x0={520} y0={760} x1={1100} y1={690} />
          {/* kiệu đỏ xa */}
          <g transform="translate(820 1280)">
            <rect x={-60} y={-110} width={120} height={90} fill={DO} stroke={LINE} strokeWidth={4} />
            <path d="M-80 -110 Q0 -170 80 -110Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
            <line x1={-150} y1={-20} x2={150} y2={-20} stroke="#7A4A2A" strokeWidth={10} />
          </g>
          <Dong y={1420} n={14} s={0.85} seed={2} />
          <Dong y={1520} n={12} s={1.05} seed={5} />
          {/* khói hương mờ lan */}
          <ellipse cx={540 + Math.sin(f / 40) * 30} cy={1200} rx={420} ry={90} fill="#F4F0E8" opacity={0.18} />
        </g>
      )}
      {dusk && (
        <g>
          {[230, 420, 660, 850].map((x) => <DenLong key={x} x={x} y={990} s={0.8} />)}
          <Dong y={1500} n={3} s={0.9} seed={7} />
          <rect width={W} height={H} fill="#1A1430" opacity={0.18} />
        </g>
      )}
    </g>
  );
};

/* ---------- Trong cung phủ: khám thờ sơn son thếp vàng buông rèm đỏ (không vẽ tượng), ban thờ, nến, lư đồng đốt sớ
 * (ông từ / người quỳ trước ban: kneel y≈1720; đứng: y≈1700)
 * variants: burn (tờ sớ hồng đang cháy trong lư) · dawn (ánh sáng sớm từ cửa) ---------- */
export const CungPhu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#2A140E" />
      {/* tường gỗ, hoành phi */}
      <rect x={0} y={0} width={W} height={1300} fill="#4A2418" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 135} y1={0} x2={i * 135} y2={1300} stroke="#3A1A10" strokeWidth={4} />)}
      <rect x={300} y={120} width={480} height={110} fill={DO_D} stroke={GOLD} strokeWidth={8} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={340 + k * 110} y={145} width={70} height={60} fill={GOLD} opacity={0.75} />)}
      {/* khám thờ giữa: sơn son thếp vàng, rèm đỏ buông */}
      <g transform="translate(540 760)">
        <rect x={-260} y={-420} width={520} height={600} fill={DO_D} stroke={GOLD} strokeWidth={12} />
        <path d="M-280 -420 Q0 -520 280 -420 L260 -390 Q0 -480 -260 -390Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
        <path d={`M-236 -390 Q0 -340 236 -390 L236 ${160 + Math.sin(f / 30) * 4} L-236 160Z`} fill="#C8302A" />
        {Array.from({ length: 10 }).map((_, k) => <line key={k} x1={-210 + k * 46} y1={-370} x2={-210 + k * 46} y2={160} stroke="#000" strokeWidth={2} opacity={0.14} />)}
        <path d="M-236 -330 Q0 -260 236 -330" stroke={GOLD} strokeWidth={10} fill="none" />
        {/* hai khám nhỏ hai bên */}
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 400} 60)`}>
            <rect x={-110} y={-300} width={220} height={420} fill="#5A1A12" stroke={GOLD} strokeWidth={8} />
            <path d="M-96 -286 Q0 -250 96 -286 L96 120 L-96 120Z" fill={d < 0 ? "#2E6A5A" : "#E8EAEC"} opacity={0.9} />
          </g>
        ))}
      </g>
      {/* ban thờ */}
      <rect x={120} y={1000} width={840} height={70} fill="#7A2A1E" stroke={LINE} strokeWidth={5} />
      <rect x={150} y={1070} width={780} height={300} fill="#5A1E14" stroke={LINE} strokeWidth={5} />
      <path d="M150 1100 L930 1100" stroke={GOLD} strokeWidth={8} />
      {/* nến và lư */}
      {[230, 850].map((x) => (
        <g key={x}>
          <rect x={x - 14} y={900} width={28} height={100} fill="#E8D8B0" stroke={LINE} strokeWidth={3} />
          <path d={`M${x} 896 q${-10 + Math.sin(f / 5 + x) * 3} -20 0 -42 q${10 + Math.sin(f / 6) * 3} 20 0 42Z`} fill="#FFC860" />
          <Glow x={x} y={870} r={220} k={0.9} />
        </g>
      ))}
      <g transform="translate(540 1000)">
        <path d="M-90 0 Q-90 -90 0 -96 Q90 -90 90 0Z" fill="#B8863A" stroke={LINE} strokeWidth={4} />
        <path d="M-110 0 L110 0" stroke="#8A6028" strokeWidth={12} />
        {has("burn") ? (
          <g>
            <path d={`M-30 -80 L30 -84 L26 ${-150 - Math.sin(f / 4) * 6} L-24 -146Z`} fill="#F2A0A8" stroke={LINE} strokeWidth={3} />
            {[-20, 0, 18].map((dx, k) => (
              <path key={dx} d={`M${dx - 22} -84 Q${dx - 10 + Math.sin(f / 3 + k) * 8} ${-150 - k * 20} ${dx} ${-190 - k * 14 - Math.sin(f / 4 + k) * 16} Q${dx + 12} -150 ${dx + 22} -84Z`} fill={k === 1 ? "#FFD060" : "#FF8A3A"} opacity={0.9} />
            ))}
            {[0, 1, 2].map((k) => (
              <rect key={k} x={-10 + Math.sin(f / 9 + k) * 30} y={-210 - ((f * 2 + k * 40) % 220)} width={10} height={6} fill="#3A3030" opacity={0.6} transform={`rotate(${f * 3 + k * 50})`} />
            ))}
            <Glow x={0} y={-140} r={240} k={1} />
          </g>
        ) : (
          <Huong x={0} y={-90} n={3} s={1} />
        )}
      </g>
      {/* nền gạch */}
      <rect x={0} y={1370} width={W} height={550} fill="#6A3A2A" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1400 + i * i * 9} x2={W} y2={1400 + i * i * 9} stroke="#4A2418" strokeWidth={3} />)}
      {/* chiếu cói trước ban */}
      <path d="M220 1560 L860 1560 L940 1900 L140 1900Z" fill="#C8A870" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={240 + i * 46} y1={1564} x2={170 + i * 56} y2={1896} stroke="#A8884C" strokeWidth={2} />)}
      {has("dawn") && <path d="M1080 600 L1080 1100 L600 1920 L1080 1920Z" fill="#FFF0C8" opacity={0.12} />}
    </g>
  );
};

/* ---------- Hiên phủ ban đêm, nhìn dọc hiên: tường gỗ và cửa cung (trái giữa) hắt sáng, cột son, đèn lồng đỏ, nền gạch Bát Tràng,
 * bên phải là sân tối có người trải chiếu nằm xa. (ngồi bó gối ở hiên: sit x≈0.28 y≈1720 size 420)
 * variants: night (mặc định) · glow (ánh đỏ ấm từ cửa cung chảy dài trên nền tới chân) · vat (vạt áo đỏ kim tuyến lướt qua)
 *           mau (Mẫu Liễu Hạnh ngồi xếp bằng cạnh đứa trẻ, vuốt tóc — mỗi tập một lần) · fade (ánh đỏ nhạt thành đêm xanh)
 *           dawn (tảng sáng, sương, đèn lồng tắt) ---------- */
export const HienPhu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dawn = has("dawn");
  const red = has("glow") || has("vat") || has("mau");
  const fade = has("fade") ? interpolate(f, [0, 70], [1, 0], { extrapolateRight: "clamp" }) : 1;
  const grow = has("glow") ? interpolate(f, [0, 70], [0.2, 1], { extrapolateRight: "clamp" }) : 1;
  return (
    <g>
      <defs>
        <linearGradient id="hpSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dawn ? "#7A8AA8" : "#0E1428"} />
          <stop offset="100%" stopColor={dawn ? "#D8D4CC" : "#2A2848"} />
        </linearGradient>
        <linearGradient id="hpFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dawn ? "#8A6A5A" : "#4A2A26"} />
          <stop offset="100%" stopColor={dawn ? "#6A4A3E" : "#2A1614"} />
        </linearGradient>
        <radialGradient id="hpRed" cx="30%" cy="10%" r="90%">
          <stop offset="0%" stopColor="#FFB070" stopOpacity={0.75} />
          <stop offset="45%" stopColor="#E0502C" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#B02010" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#hpSky)" />
      {/* sân và trời bên phải (ngoài hiên) */}
      {!dawn && Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={760 + ((i * 97) % 320)} cy={120 + ((i * 61) % 600)} r={2} fill="#FFF" opacity={0.5} />)}
      <rect x={700} y={1080} width={380} height={300} fill={dawn ? "#9A8A7A" : "#1E1A26"} />
      {/* người nằm chiếu ngoài sân xa */}
      {[[790, 1180], [930, 1230], [850, 1300]].map(([x, y], i) => (
        <g key={i} opacity={dawn ? 0.7 : 0.85}>
          <rect x={x - 70} y={y - 10} width={140} height={30} fill={dawn ? "#B8A070" : "#4A4030"} />
          <ellipse cx={x} cy={y - 8} rx={56} ry={16} fill={dawn ? "#5A4A48" : "#2A2430"} />
        </g>
      ))}
      {/* mái hiên */}
      <path d="M-40 0 L1120 0 L1120 160 Q700 230 -40 420Z" fill={dawn ? "#4A3028" : "#1E1210"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 80} y1={0} x2={i * 70 - 40} y2={200 + (1080 - i * 80) * 0.2} stroke="#3A2218" strokeWidth={6} />)}
      {/* tường gỗ cung bên trái, cửa cung mở */}
      <path d="M0 300 L700 170 L700 1380 L0 1500Z" fill={dawn ? "#6A3A2A" : "#3A1C14"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={i * 100} y1={300 - i * 19} x2={i * 100} y2={1500 - i * 17} stroke="#2A120C" strokeWidth={4} />)}
      <path d="M180 470 L480 420 L480 1330 L180 1390Z" fill={red ? "#E86A3A" : dawn ? "#5A2A1E" : "#C86A30"} stroke={LINE} strokeWidth={5} />
      <path d="M200 490 L460 446 L460 1310 L200 1368Z" fill={red ? "#FFB070" : dawn ? "#7A3A26" : "#E89040"} opacity={red ? 0.9 * fade : 0.6} />
      {/* bóng khám thờ mờ trong cửa (không vẽ tượng) */}
      <path d="M260 700 L400 676 L400 1000 L260 1024Z" fill="#8A1A12" opacity={0.55} />
      <path d="M250 690 Q330 650 410 666" stroke={GOLD} strokeWidth={8} fill="none" opacity={0.7} />
      {/* cánh cửa mở */}
      <path d="M180 470 L90 500 L90 1420 L180 1390Z" fill="#5A2018" stroke={LINE} strokeWidth={4} />
      <path d="M480 420 L560 410 L560 1340 L480 1330Z" fill="#5A2018" stroke={LINE} strokeWidth={4} />
      {!dawn && <Glow x={330} y={900} r={red ? 520 : 380} k={red ? 1.2 * fade : 0.9} />}
      {/* cột son */}
      {[[640, 160, 1420, 60], [1000, 120, 1920, 90]].map(([cx, y0, y1, w], i) => (
        <g key={i}>
          <rect x={cx - w / 2} y={y0} width={w} height={y1 - y0} fill={dawn ? "#8A3022" : "#5A1810"} stroke={LINE} strokeWidth={5} />
          <rect x={cx - w / 2} y={y0} width={w * 0.3} height={y1 - y0} fill="#000" opacity={0.15} />
          <rect x={cx - w / 2 - 10} y={y1 - 50} width={w + 20} height={50} fill="#6A6458" stroke={LINE} strokeWidth={4} />
        </g>
      ))}
      {/* đèn lồng */}
      {[[300, 380, 0.9], [640, 300, 0.75], [880, 280, 1.1]].map(([x, y, s], i) => (
        <g key={i}>
          <DenLong x={x} y={y} s={s} lit={dawn ? 0 : 1} />
          {!dawn && <Glow x={x} y={y} r={200 * s} k={0.6} />}
        </g>
      ))}
      {/* nền gạch hiên phối cảnh */}
      <path d="M0 1500 L700 1380 L1080 1380 L1080 1920 L0 1920Z" fill="url(#hpFloor)" />
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 1400 + i * i * 7;
        return <line key={i} x1={0} y1={y + 120 * (1 - i / 9)} x2={W} y2={y} stroke="#1A0E0C" strokeWidth={3} opacity={0.6} />;
      })}
      {Array.from({ length: 12 }).map((_, i) => <line key={`v${i}`} x1={500 + i * 50} y1={1390} x2={-300 + i * 150} y2={H} stroke="#1A0E0C" strokeWidth={3} opacity={0.5} />)}
      {/* ánh đỏ chảy từ cửa cung trên nền tới chân */}
      {red && (
        <g opacity={fade}>
          <path d={`M180 1390 L480 1330 L${480 + 500 * grow} ${1380 + 540 * grow} L${-200 * grow} ${1390 + 530 * grow}Z`} fill="url(#hpRed)" style={{ mixBlendMode: "screen" }} />
          <Glow x={330} y={1500 + 200 * grow} r={420} k={0.8 * grow} />
        </g>
      )}
      {/* vạt áo đỏ chỉ kim tuyến lướt ngang nền (chỉ thấy gấu áo) */}
      {has("vat") && (
        <g transform={`translate(${interpolate(f, [0, 120], [980, 560], { extrapolateRight: "clamp" })} 1640)`}>
          <path d="M-260 0 Q-200 -230 -40 -300 L120 -300 Q200 -200 240 0 Q0 30 -260 0Z" fill="#C8302A" stroke={LINE} strokeWidth={4} />
          <path d="M-260 0 Q0 30 240 0" stroke={GOLD} strokeWidth={14} fill="none" />
          {[-150, -30, 90].map((cx, k) => (
            <path key={cx} d={`M${cx} ${-60 - k * 30} q-4 -22 16 -20 q8 -18 26 -4 q20 -6 20 14 q12 10 -4 16Z`} fill="none" stroke={GOLD} strokeWidth={4} />
          ))}
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={-200 + k * 100 + Math.sin(f / 6 + k) * 6} cy={-120 - (k % 2) * 60} r={4} fill="#FFF2B0" opacity={0.6 + Math.sin(f / 5 + k) * 0.4} />)}
          <Glow x={0} y={-150} r={300} k={0.7} />
        </g>
      )}
      {has("mau") && <MauLieuHanh x={600} y={1790} s={0.82} />}
      {dawn && <Suong y0={1000} y1={1500} k={0.9} />}
      {dawn && <rect width={W} height={H} fill="#E8ECF0" opacity={0.1} />}
      {has("fade") && <rect width={W} height={H} fill="#0A1230" opacity={0.35 * (1 - fade)} />}
    </g>
  );
};

/* ---------- Gian giữa nhà cấp bốn Vụ Bản (1996–2005): tường vôi vàng, ban thờ treo, cửa sổ song gỗ, giường gỗ trái, hòm gỗ,
 * chõng tre phải, đèn tuýp. (ngồi chiếu/mâm: sit y≈1660; nằm giường trái: lie x≈0.26 y≈1380; đứng: y≈1760)
 * variants: night (đèn tuýp) · lamp (mất điện, đèn dầu) · meal (mâm cơm gỗ dưới đất) · le (mâm lễ xôi gà trầu cau trên chõng)
 *           day (mặc định, sáng) · scatter (cơm vãi trên chiếu) ---------- */
export const NhaVB: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night") || has("lamp");
  const lamp = has("lamp");
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#3A3222" : "#D8C08A"} />
      {/* tường vôi vàng, mảng bong */}
      <rect x={0} y={0} width={W} height={1380} fill={night ? (lamp ? "#5A4428" : "#7A7A5A") : "#E6CC8E"} />
      {[[140, 300, 90, 50], [820, 980, 120, 60], [460, 1180, 80, 40]].map(([x, y, w, h], i) => (
        <ellipse key={i} cx={x} cy={y} rx={w} ry={h} fill={night ? "#4A3A24" : "#CFB27A"} opacity={0.6} />
      ))}
      {/* ban thờ treo, ảnh, bát hương */}
      <g transform="translate(540 560)">
        <rect x={-220} y={0} width={440} height={40} fill="#6A3A22" stroke={LINE} strokeWidth={4} />
        <path d="M-200 40 L-170 110 M200 40 L170 110" stroke="#5A3020" strokeWidth={10} />
        <rect x={-60} y={-150} width={120} height={150} fill="#F4EEE0" stroke={LINE} strokeWidth={4} />
        <rect x={-46} y={-136} width={92} height={122} fill="#7A7070" />
        <path d="M-150 0 Q-150 -40 -110 -44 Q-70 -40 -70 0Z" fill="#B8863A" stroke={LINE} strokeWidth={3} />
        <Huong x={-110} y={-40} n={3} s={0.7} />
        <rect x={110} y={-70} width={50} height={70} fill="#C8302A" stroke={LINE} strokeWidth={3} />
        <rect x={-260} y={-260} width={520} height={60} fill={DO} stroke={LINE} strokeWidth={4} />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-220 + k * 120} y={-250} width={80} height={40} fill={GOLD} opacity={0.7} />)}
      </g>
      {/* cửa sổ song gỗ phải */}
      <g transform="translate(860 520)">
        <rect x={-110} y={-140} width={220} height={280} fill={night ? "#121828" : "#A8C8D8"} stroke={LINE} strokeWidth={6} />
        {[-70, -25, 20, 65].map((x) => <rect key={x} x={x - 6} y={-140} width={14} height={280} fill="#5A3A22" />)}
      </g>
      {/* đèn tuýp */}
      {!lamp && (
        <g>
          <rect x={360} y={200} width={360} height={22} rx={10} fill={night ? "#F8FFF4" : "#E8E8E0"} stroke={LINE} strokeWidth={3} />
          {night && <ellipse cx={540} cy={260} rx={520} ry={260} fill="#F0FFF0" opacity={0.12 + Math.sin(f / 3) * 0.01} />}
        </g>
      )}
      {/* giường gỗ trái, chiếu, chăn */}
      <g>
        <rect x={-20} y={1200} width={430} height={60} fill="#7A4A2A" stroke={LINE} strokeWidth={5} />
        <rect x={-20} y={1260} width={430} height={140} fill="#5A3420" stroke={LINE} strokeWidth={5} />
        <rect x={380} y={1080} width={30} height={320} fill="#6A3E24" stroke={LINE} strokeWidth={4} />
        <path d="M0 1190 L390 1190 L400 1210 L-10 1210Z" fill="#D8B878" />
        <path d="M40 1170 Q120 1140 200 1176 L190 1200 L40 1200Z" fill="#6A7AA8" stroke={LINE} strokeWidth={3} />
      </g>
      {/* hòm gỗ dưới cửa sổ */}
      <rect x={760} y={1180} width={240} height={150} fill="#6A3A22" stroke={LINE} strokeWidth={5} />
      <rect x={760} y={1170} width={240} height={26} fill="#7A4A2A" stroke={LINE} strokeWidth={4} />
      <rect x={866} y={1220} width={28} height={30} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
      {/* nền xi măng / gạch */}
      <rect x={0} y={1380} width={W} height={540} fill={night ? "#3A3228" : "#B89870"} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1410 + i * i * 10} x2={W} y2={1410 + i * i * 10} stroke={night ? "#2A2418" : "#9A7A58"} strokeWidth={3} />)}
      {/* chiếu */}
      <path d="M220 1560 L860 1560 L960 1900 L120 1900Z" fill={night ? "#8A7A50" : "#D8BC80"} stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={240 + i * 46} y1={1564} x2={150 + i * 58} y2={1896} stroke={night ? "#6A5A38" : "#B89A5A"} strokeWidth={2} />)}
      {/* phích, chõng tre phải */}
      <g transform="translate(980 1500)">
        <rect x={-90} y={0} width={200} height={24} fill="#B8A060" stroke={LINE} strokeWidth={3} />
        {[-80, 90].map((x) => <line key={x} x1={x} y1={24} x2={x} y2={200} stroke="#9A8048" strokeWidth={10} />)}
        <rect x={-60} y={-110} width={46} height={110} rx={10} fill="#D84A3A" stroke={LINE} strokeWidth={3} />
        <rect x={-64} y={-122} width={54} height={16} fill="#9A9A9A" stroke={LINE} strokeWidth={2} />
      </g>
      {has("meal") && (
        <g transform="translate(540 1720)">
          <ellipse cx={0} cy={20} rx={240} ry={56} fill="#6A3A22" stroke={LINE} strokeWidth={5} />
          <ellipse cx={0} cy={6} rx={230} ry={50} fill="#8A5A34" />
          <ellipse cx={-80} cy={0} rx={60} ry={20} fill="#F4F0E4" stroke={LINE} strokeWidth={3} />
          <ellipse cx={60} cy={-6} rx={70} ry={22} fill="#7AA05A" stroke={LINE} strokeWidth={3} />
          <ellipse cx={130} cy={20} rx={44} ry={16} fill="#C89060" stroke={LINE} strokeWidth={3} />
          <rect x={-20} y={-10} width={40} height={24} fill="#C8C0B0" stroke={LINE} strokeWidth={2} />
        </g>
      )}
      {has("scatter") && Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={420 + ((i * 53) % 260)} cy={1700 + ((i * 37) % 120)} rx={6} ry={3} fill="#F8F4E8" />)}
      {has("le") && (
        <g transform="translate(980 1480)">
          <ellipse cx={0} cy={0} rx={130} ry={30} fill={DO} stroke={LINE} strokeWidth={4} />
          <ellipse cx={-40} cy={-24} rx={56} ry={30} fill="#F2E8C8" stroke={LINE} strokeWidth={3} />
          <path d="M20 -20 Q30 -80 80 -70 Q110 -50 90 -20Z" fill="#E8B060" stroke={LINE} strokeWidth={3} />
          <rect x={-120} y={-30} width={40} height={20} fill="#5A8A3A" stroke={LINE} strokeWidth={2} />
          {[0, 1, 2].map((k) => <rect key={k} x={-30 + k * 36} y={-90 - k * 4} width={26} height={44} fill="#F0A0B0" stroke={LINE} strokeWidth={2} transform={`rotate(${-8 + k * 8} ${-17 + k * 36} -70)`} />)}
        </g>
      )}
      {lamp && (
        <g>
          <g transform="translate(540 1500)">
            <path d="M-26 0 L26 0 L20 -60 L-20 -60Z" fill="#C8B888" stroke={LINE} strokeWidth={3} />
            <path d="M-18 -60 Q-26 -120 0 -140 Q26 -120 18 -60Z" fill="#F4F0E0" opacity={0.6} stroke={LINE} strokeWidth={2} />
            <path d={`M0 -80 q${-8 + Math.sin(f / 4) * 3} -16 0 -34 q${8} 16 0 34Z`} fill="#FFC860" />
          </g>
          <Glow x={540} y={1420} r={620} k={1.1} />
          <rect width={W} height={H} fill="#0A0604" opacity={0.25} />
        </g>
      )}
      {night && !lamp && <rect width={W} height={H} fill="#102030" opacity={0.12} />}
    </g>
  );
};

/* ---------- Cổng tre nhà cấp bốn nhìn từ sân ra ngõ: hai cánh cổng tre, rào râm bụt, cây cau, ngoài là đường đê mờ
 * (đứng ngoài cổng: x≈0.5 y≈1380 size 520; đứng trong sân: y≈1780 size 640)
 * variants: night (mặc định: đêm sương) · open (cánh cổng hé, người vừa đi ra) · dawn (sáng sớm sương, ra Tết: câu đối đỏ) · day ---------- */
export const CongNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dawn = has("dawn");
  const day = has("day");
  const night = !dawn && !day;
  const open = has("open") ? interpolate(f, [0, 50], [0, 1], { extrapolateRight: "clamp" }) : 0;
  return (
    <g>
      <defs>
        <linearGradient id="cnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={night ? "#141A30" : dawn ? "#9AAAC0" : "#B8D0E0"} />
          <stop offset="100%" stopColor={night ? "#3A4058" : dawn ? "#E8E2D8" : "#EEF0E0"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#cnSky)" />
      {night && <circle cx={820} cy={300} r={46} fill="#F2EED8" opacity={0.6} />}
      {/* đường đê xa, ruộng */}
      <path d="M0 980 Q300 940 540 960 Q800 930 1080 950 L1080 1060 L0 1060Z" fill={night ? "#2A3040" : "#8A9A7A"} />
      <path d="M0 1060 L1080 1060 L1080 1200 L0 1200Z" fill={night ? "#222838" : "#7A9A5A"} />
      {/* cây cau */}
      {[[150, 500], [930, 560]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} 1300 Q${x + 10} 900 ${x + 6} ${y}`} stroke={night ? "#2A2A30" : "#7A7468"} strokeWidth={22} fill="none" />
          {[-60, -20, 20, 60, 100, -100].map((a, k) => (
            <path key={k} d={`M${x + 6} ${y} q${Math.cos((a * Math.PI) / 180) * 100} ${Math.sin(((a - 90) * Math.PI) / 180) * 30 + 40} ${Math.cos((a * Math.PI) / 180) * 180 + Math.sin(f / 30 + k) * 6} ${80}`} stroke={night ? "#1E2A24" : "#4E7A3A"} strokeWidth={12} fill="none" />
          ))}
        </g>
      ))}
      {/* rào râm bụt */}
      {[[0, 330], [750, 1080]].map(([a, b], i) => (
        <g key={i}>
          <rect x={a} y={1100} width={b - a} height={240} fill={night ? "#1A2620" : "#3E6A38"} />
          {Array.from({ length: 10 }).map((_, k) => <circle key={k} cx={a + 20 + k * ((b - a) / 10)} cy={1110 + (k % 3) * 30} r={40} fill={night ? "#1E2C24" : "#4E7A42"} />)}
          {!night && Array.from({ length: 6 }).map((_, k) => <circle key={`h${k}`} cx={a + 40 + k * ((b - a) / 6)} cy={1160 + (k % 2) * 50} r={9} fill="#D8402C" />)}
        </g>
      ))}
      {/* trụ cổng và hai cánh cổng tre */}
      {[340, 740].map((x) => <rect key={x} x={x - 22} y={950} width={44} height={420} fill={night ? "#4A4038" : "#8A7A68"} stroke={LINE} strokeWidth={4} />)}
      {[-1, 1].map((d) => {
        const hx = d < 0 ? 362 : 718;
        const w = 178 * (1 - open * 0.55);
        return (
          <g key={d}>
            <path d={`M${hx} 1000 L${hx - d * w} ${1000 + open * 20} L${hx - d * w} ${1340 - open * 10} L${hx} 1340Z`} fill={night ? "#5A4A34" : "#B89A60"} stroke={LINE} strokeWidth={4} />
            {Array.from({ length: 7 }).map((_, k) => (
              <line key={k} x1={hx - d * (k + 0.5) * (w / 7)} y1={1004} x2={hx - d * (k + 0.5) * (w / 7)} y2={1336} stroke={night ? "#3A3024" : "#8A7040"} strokeWidth={4} />
            ))}
            <line x1={hx} y1={1100} x2={hx - d * w} y2={1100} stroke={night ? "#3A3024" : "#7A6038"} strokeWidth={8} />
            <line x1={hx} y1={1260} x2={hx - d * w} y2={1260} stroke={night ? "#3A3024" : "#7A6038"} strokeWidth={8} />
          </g>
        );
      })}
      {dawn && [340, 740].map((x) => <rect key={`cd${x}`} x={x - 18} y={1000} width={36} height={300} fill="#C8302A" stroke={LINE} strokeWidth={3} />)}
      {/* sân gạch trong nhà */}
      <path d="M0 1340 L1080 1340 L1080 1920 L0 1920Z" fill={night ? "#2E2A2A" : dawn ? "#9A7A6A" : "#B07A5A"} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1360 + i * i * 9} x2={W} y2={1360 + i * i * 9} stroke={night ? "#201C1C" : "#7A5240"} strokeWidth={3} />)}
      {Array.from({ length: 12 }).map((_, i) => <line key={`v${i}`} x1={540 + (i - 6) * 70} y1={1340} x2={540 + (i - 6) * 200} y2={H} stroke={night ? "#201C1C" : "#7A5240"} strokeWidth={3} />)}
      {(night || dawn) && <Suong y0={900} y1={1400} k={night ? 1 : 0.8} c={night ? "#C8D0DC" : "#F2F2EE"} />}
      {night && <rect width={W} height={H} fill="#081020" opacity={0.25} />}
    </g>
  );
};

/* ---------- Đường đê đồng bằng chạy vào xa, ruộng hai bên, bụi cây đầu đê bên trái; xa xa mái phủ giữa cây (ngày)
 * (đi trên đê: y≈1500 size 420, xa dần; nấp sau bụi cây đầu đê: x≈0.16 y≈1820 size 520)
 * variants: fog (đêm sương trắng) · far (bóng đàn bà áo nâu đi xa trên đê) · gone (bóng tan, chỉ còn sương) · day (ruộng lúa xuân, thấy mái Phủ xa) ---------- */
export const DeSuong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  const far = has("far");
  const gone = has("gone");
  const walk = far ? interpolate(f, [0, 150], [0, 1], { extrapolateRight: "clamp" }) : 0;
  const ghostA = far ? interpolate(f, [60, 150], [1, 0.15], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <g>
      <defs>
        <linearGradient id="dsSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={day ? "#A8C8E0" : "#101628"} />
          <stop offset="100%" stopColor={day ? "#F0ECD8" : "#5A6070"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#dsSky)" />
      {day && (
        <g>
          <circle cx={540} cy={820} r={160} fill="#4E6E48" />
          <circle cx={700} cy={840} r={120} fill="#5E7E54" />
          <MaiDen x={600} y={780} w={240} h={70} c="#6A4238" o={0.9} />
          <circle cx={380} cy={850} r={110} fill="#4E6E48" />
        </g>
      )}
      {/* ruộng */}
      <path d="M0 900 L1080 900 L1080 1920 L0 1920Z" fill={day ? "#7AA858" : "#1E2630"} />
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M${-200 + i * 90} 1920 L${470 + i * 9} 900`} stroke={day ? "#5E8A44" : "#18202A"} strokeWidth={3} opacity={0.6} />
      ))}
      {day && Array.from({ length: 40 }).map((_, i) => <path key={`l${i}`} d={`M${(i * 97) % 1080} ${980 + ((i * 53) % 900)} l-6 -26 M${(i * 97) % 1080} ${980 + ((i * 53) % 900)} l6 -24`} stroke="#9AC870" strokeWidth={4} />)}
      {/* mặt đê chạy vào xa */}
      <path d={`M380 1920 L700 1920 L560 900 L520 900Z`} fill={day ? "#C8B08A" : "#4A4A52"} stroke={LINE} strokeWidth={4} />
      <path d={`M380 1920 L520 900`} stroke={day ? "#8A7A5A" : "#2A2A32"} strokeWidth={6} />
      <path d={`M700 1920 L560 900`} stroke={day ? "#8A7A5A" : "#2A2A32"} strokeWidth={6} />
      {/* bụi cây đầu đê bên trái */}
      <g>
        {[[80, 1720, 170], [200, 1780, 140], [30, 1840, 150]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={day ? "#4E7A3A" : "#141C18"} />)}
      </g>
      {/* bóng đàn bà áo nâu, khăn vấn, đi xa dần trên đê, rồi tan vào sương */}
      {far && (
        <g opacity={ghostA} transform={`translate(${560 - walk * 18} ${1500 - walk * 460}) scale(${1 - walk * 0.62})`}>
          <path d="M-46 0 Q-50 -160 -30 -230 L30 -230 Q50 -160 46 0Z" fill="#5A4030" />
          <rect x={-40} y={0} width={30} height={60} fill="#2A2224" />
          <rect x={10} y={0} width={30} height={60} fill="#2A2224" />
          <circle cx={0} cy={-270} r={40} fill="#3A2A24" />
          <ellipse cx={0} cy={-296} rx={46} ry={20} fill="#1E1A1C" />
          <path d="M40 -150 L80 -90 L120 -90 L110 -60 L70 -60Z" fill="#8A6A3A" />
        </g>
      )}
      {!day && <Suong y0={800} y1={1700} k={gone ? 1.5 : 1.25} c="#E8ECEE" />}
      {!day && <rect width={W} height={H} fill="#DDE2E6" opacity={gone ? 0.22 : 0.12} />}
      {!day && <rect width={W} height={H} fill="#081020" opacity={0.2} />}
    </g>
  );
};

/* ---------- Cận cảnh ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => (
  <>
    <defs>
      <radialGradient id={`cglh${c.slice(1)}`} cx="50%" cy="50%" r="62%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#cglh${c.slice(1)})`} />
  </>
);

/* Một chiếc giày vải đỏ trẻ con có quai cài (nhìn nghiêng) */
const Giay: React.FC<{ x: number; y: number; s?: number; r?: number; flip?: boolean; old?: boolean }> = ({ x, y, s = 1, r = 0, flip, old }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-150 30 Q-160 -40 -110 -70 Q-40 -96 40 -80 Q130 -70 160 0 Q170 40 130 50 L-130 50 Q-150 46 -150 30Z" fill={old ? "#A83A30" : "#D2342A"} stroke={LINE} strokeWidth={6} />
    <path d="M-150 36 Q0 62 150 36 L150 56 Q0 82 -150 56Z" fill="#F2ECDC" stroke={LINE} strokeWidth={5} />
    <path d="M-60 -76 Q-30 -150 40 -84" fill="none" stroke={old ? "#8A2A24" : "#B8241E"} strokeWidth={18} />
    <circle cx={44} cy={-80} r={10} fill={GOLD} stroke={LINE} strokeWidth={3} />
    {[-90, -50, -10, 30, 70, 110].map((dx) => <line key={dx} x1={dx} y1={44} x2={dx + 14} y2={52} stroke="#C8B898" strokeWidth={3} />)}
    {old && <path d="M-110 -20 q30 10 60 -6 M20 -40 q30 6 50 -10" stroke="#7A2420" strokeWidth={4} fill="none" opacity={0.7} />}
    <path d="M60 -50 q30 -8 60 16" stroke="#F06A5A" strokeWidth={6} fill="none" opacity={0.5} />
  </g>
);

const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string }> = ({ x, y, r = 0, s = 1, c = "#D8A47A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 120 L-50 0 Q-50 -30 -30 -40 L40 -40 Q60 -30 60 0 L70 120Z" fill={c} stroke={LINE} strokeWidth={4} />
    {[-36, -12, 12, 36].map((dx, i) => <path key={i} d={`M${dx} -36 q-4 -50 6 -60 q12 2 10 60`} fill={c} stroke={LINE} strokeWidth={3} />)}
  </g>
);

const GiayDoi: React.FC = () => (
  <g>
    <NenCan c="#8A7458" />
    <rect x={0} y={1180} width={W} height={740} fill="#7A6044" opacity={0.6} />
    <Giay x={380} y={1100} s={1.5} r={-4} />
    <Giay x={720} y={1160} s={1.5} r={6} flip />
    <Glow x={540} y={900} r={520} k={0.5} />
  </g>
);

const GiayMot: React.FC = () => (
  <g>
    <NenCan c="#5A4430" />
    {/* lòng hòm gỗ, áo cũ gấp */}
    <rect x={80} y={560} width={920} height={900} fill="#4A2E1E" stroke={LINE} strokeWidth={8} />
    <path d="M120 640 L960 640 L960 900 L120 900Z" fill="#7A8A9A" stroke={LINE} strokeWidth={4} />
    <path d="M120 900 L960 900 L960 1120 L120 1120Z" fill="#B89A7A" stroke={LINE} strokeWidth={4} />
    <path d="M120 1120 L960 1120 L960 1420 L120 1420Z" fill="#5A6A5A" stroke={LINE} strokeWidth={4} />
    {[700, 980, 1240].map((y) => <path key={y} d={`M140 ${y} q400 30 800 0`} stroke="#000" strokeWidth={3} opacity={0.15} fill="none" />)}
    <Giay x={560} y={1060} s={1.4} r={-10} old />
    <Glow x={560} y={980} r={380} k={0.45} />
  </g>
);

const GiayTay: React.FC = () => {
  const f = useCurrentFrame();
  const run = Math.sin(f / 2.2) * 2;
  return (
    <g>
      <NenCan c="#6A5A60" />
      <g transform={`translate(0 ${run})`}>
        <Tay x={300} y={1260} r={30} s={1.9} c="#D8A47A" />
        <Tay x={790} y={1260} r={-30} s={1.9} c="#D8A47A" />
        <Giay x={540} y={1080} s={1.6} r={-6} old />
      </g>
      <Glow x={540} y={960} r={420} k={0.5} />
    </g>
  );
};

const SoChay: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 120], [0, 1], { extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#5A2A1E" />
      <g transform="translate(540 980) rotate(-6)">
        <rect x={-260} y={-380 + 640 * t} width={520} height={Math.max(0, 640 - 640 * t)} fill="#F2A8B0" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 6 }).map((_, k) => (
          <g key={k} opacity={k * 90 + 40 < 640 * (1 - t) ? 1 : 0}>
            {Array.from({ length: 8 }).map((__, i) => <rect key={i} x={180 - k * 80} y={-340 + i * 70 + 640 * t} width={30} height={40} fill="#3A2A2A" opacity={0.7} />)}
          </g>
        ))}
        {/* mép lửa */}
        <path d={`M-270 ${-380 + 640 * t} Q-180 ${-420 + 640 * t - Math.sin(f / 3) * 20} -90 ${-380 + 640 * t} Q0 ${-440 + 640 * t - Math.sin(f / 4) * 24} 90 ${-380 + 640 * t} Q180 ${-420 + 640 * t} 270 ${-380 + 640 * t}`} stroke="#FF8A3A" strokeWidth={22} fill="none" />
        {[-180, -60, 60, 180].map((dx, k) => (
          <path key={dx} d={`M${dx - 40} ${-380 + 640 * t} Q${dx + Math.sin(f / 3 + k) * 14} ${-520 + 640 * t - k * 10} ${dx} ${-560 + 640 * t - Math.sin(f / 4 + k) * 30} Q${dx + 20} ${-470 + 640 * t} ${dx + 40} ${-380 + 640 * t}Z`} fill={k % 2 ? "#FFD060" : "#FF7A2A"} opacity={0.9} />
        ))}
      </g>
      <Glow x={540} y={700 + 640 * t} r={520} k={1.1} />
    </g>
  );
};

const MamLe: React.FC = () => (
  <g>
    <NenCan c="#7A3A22" />
    <g transform="translate(540 1080)">
      <ellipse cx={0} cy={60} rx={420} ry={120} fill={DO} stroke={LINE} strokeWidth={6} />
      <ellipse cx={0} cy={40} rx={390} ry={100} fill="#D8A030" />
      {/* đĩa xôi */}
      <ellipse cx={-160} cy={10} rx={150} ry={50} fill="#F4F0E4" stroke={LINE} strokeWidth={4} />
      <ellipse cx={-160} cy={-10} rx={120} ry={60} fill="#F2E2A8" stroke={LINE} strokeWidth={3} />
      {/* gà luộc */}
      <ellipse cx={120} cy={10} rx={160} ry={52} fill="#F4F0E4" stroke={LINE} strokeWidth={4} />
      <path d="M20 0 Q30 -120 140 -110 Q230 -90 220 0Z" fill="#E8B060" stroke={LINE} strokeWidth={4} />
      <path d="M150 -110 q20 -40 50 -30 q-10 20 -20 40" fill="#C83A2A" stroke={LINE} strokeWidth={3} />
      {/* cơi trầu */}
      <ellipse cx={0} cy={-70} rx={70} ry={24} fill="#B8863A" stroke={LINE} strokeWidth={3} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${-40 + k * 30} -80 q10 -40 24 0Z`} fill="#4E8A3A" stroke={LINE} strokeWidth={2} />)}
      <rect x={-200} y={-150} width={110} height={70} fill="#F2A8B0" stroke={LINE} strokeWidth={3} transform="rotate(-8 -145 -115)" />
    </g>
    <Glow x={540} y={900} r={520} k={0.6} />
  </g>
);

const NoiBat: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#4A3A30" />
      {/* lửa bếp rơm */}
      {[-120, -40, 40, 120].map((dx, k) => (
        <path key={dx} d={`M${540 + dx - 50} 1500 Q${540 + dx + Math.sin(f / 3 + k) * 16} ${1360 - k * 10} ${540 + dx} ${1320 - Math.sin(f / 4 + k) * 30} Q${540 + dx + 26} 1420 ${540 + dx + 50} 1500Z`} fill={k % 2 ? "#FFD060" : "#FF7A2A"} />
      ))}
      <Glow x={540} y={1440} r={420} k={1} />
      {/* nồi nhôm to */}
      <path d="M200 900 L880 900 L840 1340 Q540 1400 240 1340Z" fill="#9AA0A8" stroke={LINE} strokeWidth={6} />
      <ellipse cx={540} cy={900} rx={340} ry={70} fill="#6A7078" stroke={LINE} strokeWidth={6} />
      <ellipse cx={540} cy={906} rx={310} ry={56} fill="#C8D0D4" />
      {/* bát đũa lộn trong nước sôi */}
      {[[420, 900, -20], [600, 892, 15], [520, 912, 40]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y + Math.sin(f / 5 + i) * 6}) rotate(${r + Math.sin(f / 7 + i) * 8})`}>
          <path d="M-60 -10 Q0 50 60 -10Z" fill="#F4F2EC" stroke={LINE} strokeWidth={4} />
          <path d="M-56 -6 L56 -6" stroke="#3A6AA8" strokeWidth={5} />
        </g>
      ))}
      {[[460, 880, 30], [640, 880, -25]].map(([x, y, r], i) => <line key={i} x1={x - 90} y1={y} x2={x + 90} y2={y} stroke="#C8A070" strokeWidth={8} transform={`rotate(${r + Math.sin(f / 6 + i) * 6} ${x} ${y})`} />)}
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={300 + ((i * 71 + f * 3) % 480)} cy={890 + Math.sin(f / 3 + i) * 12} r={8} fill="none" stroke="#FFF" strokeWidth={3} opacity={0.7} />)}
      {Array.from({ length: 5 }).map((_, i) => (
        <path key={`k${i}`} d={`M${340 + i * 100} 860 q${20 + Math.sin(f / 12 + i) * 16} -120 -10 -240 q-26 -110 ${10 + Math.sin(f / 15 + i) * 16} -220`} stroke="#F4F4F4" strokeWidth={14} fill="none" opacity={0.22} />
      ))}
    </g>
  );
};

const ChieuChay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#5A5048" />
      <g transform="translate(540 1200) rotate(-10)">
        <rect x={-380} y={-120} width={760} height={220} fill="#B8985A" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 24 }).map((_, i) => <line key={i} x1={-370 + i * 32} y1={-116} x2={-370 + i * 32} y2={96} stroke="#8A7038" strokeWidth={3} />)}
        <path d="M-380 -120 Q-200 -40 -40 -130 Q120 -60 380 -120 L380 100 L-380 100Z" fill="#1E1A18" opacity={0.7} />
      </g>
      {[-260, -120, 20, 160, 280].map((dx, k) => (
        <path key={dx} d={`M${540 + dx - 60} 1200 Q${540 + dx + Math.sin(f / 3 + k) * 18} ${1020 - k * 14} ${540 + dx} ${960 - Math.sin(f / 4 + k) * 40} Q${540 + dx + 30} 1080 ${540 + dx + 60} 1200Z`} fill={k % 2 ? "#FFC050" : "#FF6A2A"} opacity={0.9} />
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <path key={`k${i}`} d={`M${360 + i * 90} 900 q${30 + Math.sin(f / 12 + i) * 20} -160 -10 -320 q-30 -150 ${16 + Math.sin(f / 15 + i) * 20} -300`} stroke="#2A2828" strokeWidth={30} fill="none" opacity={0.35} />
      ))}
      <Glow x={540} y={1100} r={520} k={1.1} />
    </g>
  );
};

const HuSanh: React.FC = () => (
  <g>
    <NenCan c="#7A6A48" />
    {/* thóc quanh hũ */}
    {Array.from({ length: 160 }).map((_, i) => <ellipse key={i} cx={(i * 67) % 1080} cy={1240 + ((i * 41) % 680)} rx={10} ry={5} fill={i % 3 ? "#D8B060" : "#C89A48"} transform={`rotate(${(i * 37) % 180} ${(i * 67) % 1080} ${1240 + ((i * 41) % 680)})`} />)}
    <g transform="translate(540 1100)">
      <path d="M-200 -260 Q-280 -60 -220 160 Q0 220 220 160 Q280 -60 200 -260Z" fill="#8A6A48" stroke={LINE} strokeWidth={6} />
      <ellipse cx={0} cy={-260} rx={200} ry={40} fill="#5A4430" stroke={LINE} strokeWidth={5} />
      <ellipse cx={0} cy={-260} rx={170} ry={30} fill="#2A1E16" />
      <path d="M-200 -160 Q0 -120 200 -160" stroke="#6A4E34" strokeWidth={6} fill="none" />
      {/* cuộn tiền buộc chun */}
      {[[-80, -290, -20], [10, -300, 10], [90, -284, 30], [-30, -320, 70]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect x={-70} y={-24} width={140} height={48} rx={22} fill={i % 2 ? "#A8C8A0" : "#D8C8A0"} stroke={LINE} strokeWidth={3} />
          <rect x={-8} y={-26} width={16} height={52} fill="#C83A3A" />
        </g>
      ))}
    </g>
    <Glow x={540} y={820} r={300} k={0.4} />
  </g>
);

const OngQuan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#6A6A72" />
      {/* hai ống quần đen ướt sương, đôi dép nhựa trên nền gạch */}
      <rect x={0} y={1500} width={W} height={420} fill="#7A5A48" />
      {[[400, -4], [660, 4]].map(([x, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} 1500)`}>
          <path d={`M${x - 90} 300 L${x + 90} 300 L${x + 100} 1460 L${x - 100} 1460Z`} fill="#2A2630" stroke={LINE} strokeWidth={5} />
          <path d={`M${x - 100} 1000 L${x + 100} 1000 L${x + 100} 1460 L${x - 100} 1460Z`} fill="#1A1822" opacity={0.85} />
          {Array.from({ length: 6 }).map((_, k) => <circle key={k} cx={x - 70 + k * 28} cy={1006 + ((k * 13) % 30)} r={6} fill="#C8D4E0" opacity={0.6} />)}
          <circle cx={x - 40 + i * 30} cy={1470 + ((f * 4 + i * 30) % 60)} r={7} fill="#C8D4E0" opacity={0.7} />
          <path d={`M${x - 70} 1460 Q${x} 1440 ${x + 70} 1460 L${x + 80} 1540 L${x - 80} 1540Z`} fill="#D8B898" stroke={LINE} strokeWidth={4} />
          <path d={`M${x - 100} 1530 L${x + 100} 1530 L${x + 110} 1580 L${x - 110} 1580Z`} fill="#3A6A9A" stroke={LINE} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

const MatKhan: React.FC = () => {
  const f = useCurrentFrame();
  const blink = f % 110 > 104 ? 0.2 : 1;
  return (
    <g>
      <NenCan c="#9AA0A8" />
      <g transform="translate(540 1000)">
        <ellipse cx={0} cy={0} rx={380} ry={460} fill="#E8C8A8" stroke={LINE} strokeWidth={6} />
        <path d="M-380 -60 Q-380 -440 0 -470 Q380 -440 380 -60 Q300 -320 0 -340 Q-300 -320 -380 -60Z" fill="#1E1A20" />
        {/* mắt đỏ hoe */}
        {[-1, 1].map((d) => (
          <g key={d}>
            <ellipse cx={d * 150} cy={-60} rx={80} ry={40 * blink} fill="#F8F0EC" stroke={LINE} strokeWidth={5} />
            <circle cx={d * 150} cy={-60} r={28 * blink} fill="#2A1E1A" />
            <path d={`M${d * 150 - 80} -40 q80 30 160 0`} stroke="#D86A6A" strokeWidth={6} fill="none" opacity={0.7} />
            <path d={`M${d * 210} -110 q-50 -30 -120 -10`} stroke="#3A2A24" strokeWidth={8} fill="none" />
          </g>
        ))}
        <path d="M150 -10 q6 40 -4 70" stroke="#9AC8E8" strokeWidth={6} fill="none" opacity={0.8} />
        {/* khăn mặt quàng che ngang miệng */}
        <path d="M-420 30 Q0 -10 420 30 L400 420 Q0 470 -400 420Z" fill="#E8E4DA" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-380} y1={70 + i * 44} x2={380} y2={70 + i * 44} stroke="#C8C0B0" strokeWidth={3} />)}
        <path d="M-420 360 Q0 400 420 360" stroke="#5A8AC8" strokeWidth={12} fill="none" />
      </g>
    </g>
  );
};

const TayToc: React.FC = () => {
  const f = useCurrentFrame();
  const s = Math.sin(f / 22) * 30;
  return (
    <g>
      <NenCan c="#7A2A1E" />
      <Glow x={540} y={760} r={640} k={1} />
      {/* đỉnh đầu đứa trẻ, tóc ngắn */}
      <ellipse cx={540} cy={1400} rx={330} ry={300} fill="#1E1A20" />
      {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${300 + i * 26} ${1210 + Math.abs(i - 9) * 10} q12 30 4 60`} stroke="#3A3440" strokeWidth={5} fill="none" />)}
      {/* bàn tay và tay áo đỏ kim tuyến */}
      <g transform={`translate(${s} 0)`}>
        <path d="M-60 520 Q260 700 560 1060 L700 980 Q420 620 40 420Z" fill="#C8302A" stroke={LINE} strokeWidth={6} />
        <path d="M560 1060 L700 980" stroke={GOLD} strokeWidth={22} />
        {[[180, 640], [330, 760], [440, 880]].map(([cx, cy], k) => (
          <path key={k} d={`M${cx} ${cy} q-4 -22 16 -20 q8 -18 26 -4 q20 -6 20 14 q12 10 -4 16Z`} fill="none" stroke={GOLD} strokeWidth={4} />
        ))}
        <path d="M600 1040 Q560 1120 620 1200 Q700 1240 800 1200 Q860 1130 820 1060 Q740 990 660 1000Z" fill="#F3DCC8" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M${640 + k * 46} 1190 q10 40 -6 70`} stroke="#F3DCC8" strokeWidth={30} strokeLinecap="round" fill="none" />)}
        {[0, 1, 2, 3].map((k) => <path key={`l${k}`} d={`M${640 + k * 46} 1190 q10 40 -6 70`} stroke={LINE} strokeWidth={3} fill="none" opacity={0.4} />)}
      </g>
      {Array.from({ length: 8 }).map((_, k) => <circle key={k} cx={200 + k * 100 + Math.sin(f / 7 + k) * 10} cy={500 + (k % 3) * 120 + Math.cos(f / 9 + k) * 10} r={5} fill="#FFF2B0" opacity={0.5 + Math.sin(f / 5 + k) * 0.4} />)}
    </g>
  );
};

const CLOSEUP_LH_LIST: Record<string, [string, React.FC]> = {
  giayDoi: ["đôi giày vải đỏ trẻ con, quai cài, đế trắng", GiayDoi],
  giayMot: ["một chiếc giày vải đỏ cũ lẫn trong áo gấp trong hòm gỗ", GiayMot],
  giayTay: ["hai bàn tay trẻ con run run cầm một chiếc giày vải đỏ cũ", GiayTay],
  soChay: ["tờ sớ giấy hồng cháy dần trong lư đồng", SoChay],
  mamLe: ["mâm lễ: đĩa xôi, con gà luộc, cơi trầu, sớ hồng", MamLe],
  noiBat: ["nồi nhôm to sôi trên bếp rơm, bát đũa lộn trong nước", NoiBat],
  chieuChay: ["cái chiếu cói cuộn bị đốt, lửa và khói đen", ChieuChay],
  huSanh: ["hũ sành vùi trong bồ thóc, cuộn tiền lẻ buộc chun đỏ", HuSanh],
  ongQuan: ["hai ống quần đen ướt sương đến đầu gối, dép nhựa trên nền gạch", OngQuan],
  matKhan: ["đôi mắt đỏ hoe của người mẹ trên mép khăn mặt che miệng", MatKhan],
  tayToc: ["bàn tay trong tay áo đỏ thêu kim tuyến vuốt tóc đứa trẻ, ánh đỏ ấm", TayToc],
};
export const CLOSEUP_LH = Object.keys(CLOSEUP_LH_LIST);
export const CLOSEUP_LH_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_LH_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupLH: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_LH_LIST[item]?.[1];
  return C ? <C /> : null;
};
