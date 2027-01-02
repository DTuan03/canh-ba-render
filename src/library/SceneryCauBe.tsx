import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Mẹ đem sổ đỏ đi cắt căn cho con" (14/12/2026, dựng). Thanh Liêm, Hà Nam, bờ sông Đáy.
 * Cậu Bé Đồi Ngang vẽ theo nguồn (docs/DINH-HUONG-KENH.md mục 4): cậu bé mặt tròn, mắt lanh lợi (theo tượng ở phủ Đồi Ngang),
 * áo cánh xanh lá, khăn đầu rìu, xà cạp, hài thêu hoa, cầm ĐÔI HÈO (gậy nhỏ Cậu mang khi ngự đồng); hào quang xanh lá.
 * Nguồn: baophapluat.vn "Ly kỳ chuyện Phủ Đồi Ngang", luatduonggia.vn "Cậu Bé Đồi Ngang là ai", luatminhkhue.vn (đồ lễ có đôi hèo).
 * Đền bà Mến (đền nhỏ ven sông Đáy) dùng lại được cho mọi tập có bà Mến. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const XL = "#4FA65A"; // xanh lá áo Cậu
const XL_D = "#2E7A3C";
const XL_N = "#A8E8A8";
const CHI = "#D02030";
const SON = "#A8261C"; // sơn son
const VANG = "#E3B23C";
const DA = "#F6DCC4";

/* ---------- ĐÔI HÈO: hai thanh gậy nhỏ sơn đỏ, đầu bịt vàng, tua chỉ ngũ sắc. (0,0) = giữa thanh, dài 260*s, nằm ngang (rot xoay) ---------- */
export const Heo: React.FC<{ s?: number; rot?: number; cu?: boolean }> = ({ s = 1, rot = 0, cu }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-130} y={-11} width={260} height={22} rx={10} fill={cu ? "#7A3A2A" : "#C0302A"} stroke={LINE} strokeWidth={4} />
    <rect x={-40} y={-11} width={56} height={22} fill={cu ? "#9A7A5A" : "#D88A6A"} opacity={0.75} />
    <rect x={-138} y={-14} width={22} height={28} rx={6} fill={cu ? "#8A7A4A" : VANG} stroke={LINE} strokeWidth={3} />
    <rect x={116} y={-14} width={22} height={28} rx={6} fill={cu ? "#8A7A4A" : VANG} stroke={LINE} strokeWidth={3} />
    {["#D02030", "#E8C030", "#3A9A4A", "#3A6AC8", "#F4F0E8"].map((c, i) => (
      <path key={c} d={`M138 0 q${14 + i * 4} ${8 + i * 6} ${8 + i * 3} ${30 + i * 6}`} stroke={cu ? "#8A7A6A" : c} strokeWidth={4} fill="none" />
    ))}
  </g>
);
const DoiHeo: React.FC<{ x: number; y: number; s?: number; cu?: boolean; lech?: boolean }> = ({ x, y, s = 1, cu, lech }) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform="translate(0 -14)">
      <Heo s={s} cu={cu} rot={lech ? -9 : 0} />
    </g>
    <g transform={`translate(${lech ? 30 * s : 0} ${14 * s})`}>
      <Heo s={s} cu={cu} rot={lech ? 14 : 0} />
    </g>
  </g>
);

/* ---------- CẬU BÉ ĐỒI NGANG ----------
 * (x, y) = gót chân. s=1 cao ~980px. pose: "dung" (hai tay cầm đôi hèo chéo trước ngực) · "go" (tay phải giơ hèo gõ xuống) ·
 * "chan" (dang hai tay, hèo chắn ngang) · "ngoi" (ngồi xếp bằng, hèo đặt trên gối; y = mặt đất). appear: hiện dần. dim: mờ như bóng */
export const CauBe: React.FC<{ x: number; y: number; s?: number; flip?: boolean; pose?: "dung" | "go" | "chan" | "ngoi"; appear?: boolean; dim?: number }> = ({
  x,
  y,
  s = 1,
  flip = false,
  pose = "dung",
  appear = false,
  dim = 1,
}) => {
  const f = useCurrentFrame();
  const a = (appear ? interpolate(f, [0, 50], [0, 1], { extrapolateRight: "clamp" }) : 1) * dim;
  const breathe = 1 + Math.sin(f / 26) * 0.03;
  const ngoi = pose === "ngoi";
  const goA = pose === "go" ? interpolate(f, [0, 14, 20], [-70, -70, 10], { extrapolateRight: "clamp" }) : 0;
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="cauGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#F2FFF2" stopOpacity={0.85} />
          <stop offset="45%" stopColor={XL_N} stopOpacity={0.42} />
          <stop offset="100%" stopColor={XL} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="cauAo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6CC070" />
          <stop offset="100%" stopColor={XL_D} />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - (ngoi ? 380 : 500) * s} rx={440 * s * breathe} ry={(ngoi ? 520 : 660) * s * breathe} fill="url(#cauGlow)" />
      <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
        {/* hào quang sau đầu */}
        <circle cx={0} cy={ngoi ? -700 : -860} r={150} fill="#F2FFF2" opacity={0.2} />
        <circle cx={0} cy={ngoi ? -700 : -860} r={150} fill="none" stroke={XL} strokeWidth={6} opacity={0.9} />
        {/* lá bay quanh */}
        {Array.from({ length: 8 }).map((_, i) => {
          const t = (f * 0.012 + i / 8) * Math.PI * 2;
          const cx = Math.cos(t) * 300;
          const cy = (ngoi ? -380 : -480) + Math.sin(t * 1.3) * 360;
          return <ellipse key={i} cx={cx} cy={cy} rx={16} ry={6} fill={i % 3 ? XL_N : "#F8E890"} opacity={0.85} transform={`rotate(${f * 2 + i * 45} ${cx} ${cy})`} />;
        })}
        <g transform={ngoi ? "translate(0 160)" : ""}>
          {/* chân: quần trắng, xà cạp xanh quấn, hài thêu hoa */}
          {ngoi ? (
            <g>
              <path d="M-200 -170 Q-200 -250 -80 -260 L80 -260 Q200 -250 200 -170 Q120 -130 0 -140 Q-120 -130 -200 -170Z" fill="#F0EEE6" stroke={LINE} strokeWidth={5} />
              <path d="M-190 -180 Q-100 -200 -20 -190 M20 -190 Q100 -200 190 -180" stroke="#2E5A3A" strokeWidth={22} fill="none" />
              <path d="M-210 -150 Q-240 -120 -190 -110 L-140 -130Z M210 -150 Q240 -120 190 -110 L140 -130Z" fill={XL} stroke={LINE} strokeWidth={4} />
            </g>
          ) : (
            <g>
              <path d="M-90 -440 L-110 -60 L-30 -60 L-10 -440Z M90 -440 L110 -60 L30 -60 L10 -440Z" fill="#F0EEE6" stroke={LINE} strokeWidth={5} />
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i}>
                  <path d={`M-108 ${-260 + i * 40} L-28 ${-248 + i * 40}`} stroke="#2E5A3A" strokeWidth={16} />
                  <path d={`M108 ${-260 + i * 40} L28 ${-248 + i * 40}`} stroke="#2E5A3A" strokeWidth={16} />
                </g>
              ))}
              <path d="M-112 -64 Q-150 -20 -126 0 L-26 0 L-30 -64Z M112 -64 Q150 -20 126 0 L26 0 L30 -64Z" fill={XL} stroke={LINE} strokeWidth={4} />
              {[-80, 80].map((cx) => (
                <g key={cx} transform={`translate(${cx} -28)`}>
                  {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-6} rx={4} ry={7} fill="#F08A9A" transform={`rotate(${r})`} />)}
                  <circle r={3} fill={VANG} />
                </g>
              ))}
            </g>
          )}
          {/* áo cánh xanh lá: ngắn, cổ tròn, hàng khuy giữa, đai vàng */}
          <path d="M-120 -760 Q-140 -620 -130 -430 L130 -430 Q140 -620 120 -760 Q0 -792 -120 -760Z" fill="url(#cauAo)" stroke={LINE} strokeWidth={5} />
          <path d="M-36 -770 Q0 -740 36 -770" stroke="#F4E8C0" strokeWidth={8} fill="none" />
          <line x1={0} y1={-752} x2={0} y2={-440} stroke={XL_D} strokeWidth={4} />
          {[-700, -640, -580, -520].map((cy) => <circle key={cy} cx={0} cy={cy} r={8} fill={VANG} stroke={LINE} strokeWidth={2} />)}
          <path d="M-130 -470 L130 -470" stroke={VANG} strokeWidth={22} />
          <path d="M-120 -470 q-20 50 -6 90 M-104 -470 q-6 50 10 84" stroke={VANG} strokeWidth={7} fill="none" />
          {/* tay + hèo */}
          {pose === "dung" && (
            <g>
              <path d="M-110 -740 Q-190 -620 -100 -560 L-70 -600 Q-120 -640 -80 -700Z" fill="url(#cauAo)" stroke={LINE} strokeWidth={5} />
              <path d="M110 -740 Q190 -620 100 -560 L70 -600 Q120 -640 80 -700Z" fill="url(#cauAo)" stroke={LINE} strokeWidth={5} />
              <g transform="translate(0 -600)">
                <Heo s={0.95} rot={-30} />
                <Heo s={0.95} rot={30} />
              </g>
              <ellipse cx={-80} cy={-580} rx={24} ry={22} fill={DA} stroke={LINE} strokeWidth={4} />
              <ellipse cx={80} cy={-580} rx={24} ry={22} fill={DA} stroke={LINE} strokeWidth={4} />
            </g>
          )}
          {pose === "ngoi" && (
            <g>
              <path d="M-110 -740 Q-200 -560 -150 -470 L-100 -480 Q-130 -600 -80 -700Z" fill="url(#cauAo)" stroke={LINE} strokeWidth={5} />
              <path d="M110 -740 Q200 -560 150 -470 L100 -480 Q130 -600 80 -700Z" fill="url(#cauAo)" stroke={LINE} strokeWidth={5} />
              <g transform="translate(0 -440)">
                <DoiHeo x={0} y={0} s={1.15} />
              </g>
              <ellipse cx={-130} cy={-450} rx={24} ry={22} fill={DA} stroke={LINE} strokeWidth={4} />
              <ellipse cx={130} cy={-450} rx={24} ry={22} fill={DA} stroke={LINE} strokeWidth={4} />
            </g>
          )}
          {pose === "chan" && (
            <g>
              <path d="M-110 -740 Q-260 -720 -360 -680 L-350 -630 Q-250 -670 -100 -680Z" fill="url(#cauAo)" stroke={LINE} strokeWidth={5} />
              <path d="M110 -740 Q260 -720 360 -680 L350 -630 Q250 -670 100 -680Z" fill="url(#cauAo)" stroke={LINE} strokeWidth={5} />
              <g transform="translate(-380 -650)">
                <Heo s={0.95} rot={90} />
              </g>
              <g transform="translate(380 -650)">
                <Heo s={0.95} rot={90} />
              </g>
              <ellipse cx={-376} cy={-652} rx={24} ry={22} fill={DA} stroke={LINE} strokeWidth={4} />
              <ellipse cx={376} cy={-652} rx={24} ry={22} fill={DA} stroke={LINE} strokeWidth={4} />
            </g>
          )}
          {pose === "go" && (
            <g>
              <path d="M-110 -740 Q-190 -620 -110 -540 L-80 -580 Q-130 -640 -80 -700Z" fill="url(#cauAo)" stroke={LINE} strokeWidth={5} />
              <g transform="translate(-100 -560)">
                <Heo s={0.95} rot={70} />
              </g>
              <ellipse cx={-100} cy={-560} rx={24} ry={22} fill={DA} stroke={LINE} strokeWidth={4} />
              <g transform={`rotate(${goA} 110 -740)`}>
                <path d="M100 -750 Q240 -760 320 -720 L300 -670 Q220 -710 100 -700Z" fill="url(#cauAo)" stroke={LINE} strokeWidth={5} />
                <g transform="translate(320 -700)">
                  <Heo s={0.95} rot={80} />
                </g>
                <ellipse cx={320} cy={-700} rx={24} ry={22} fill={DA} stroke={LINE} strokeWidth={4} />
              </g>
            </g>
          )}
          {/* cổ, mặt tròn, mắt lanh lợi */}
          <rect x={-22} y={-810} width={44} height={50} fill={DA} stroke={LINE} strokeWidth={4} />
          <circle cx={0} cy={-866} r={76} fill="#F8E2CE" stroke={LINE} strokeWidth={5} />
          <ellipse cx={-28} cy={-862} rx={11} ry={13} fill="#1F1A24" />
          <ellipse cx={28} cy={-862} rx={11} ry={13} fill="#1F1A24" />
          <circle cx={-24} cy={-867} r={4} fill="#FFFFFF" />
          <circle cx={32} cy={-867} r={4} fill="#FFFFFF" />
          <path d="M-48 -890 q20 -8 38 -2 M10 -892 q20 -6 38 2" stroke="#2A2020" strokeWidth={5} fill="none" strokeLinecap="round" />
          <ellipse cx={-46} cy={-834} rx={14} ry={8} fill="#F4A0A0" opacity={0.55} />
          <ellipse cx={46} cy={-834} rx={14} ry={8} fill="#F4A0A0" opacity={0.55} />
          <path d="M-14 -826 Q0 -818 14 -826" stroke="#A04A4A" strokeWidth={5} fill="none" strokeLinecap="round" />
          {/* tóc, khăn đầu rìu (khăn xanh quấn trán, đầu khăn dựng phía trước như lưỡi rìu) */}
          <path d="M-76 -880 Q-78 -950 0 -956 Q78 -950 76 -880 Q50 -912 0 -910 Q-50 -912 -76 -880Z" fill="#1A1418" />
          <path d="M-82 -906 Q0 -950 82 -906 L80 -878 Q0 -920 -80 -878Z" fill={XL_D} stroke={LINE} strokeWidth={4} />
          <path d="M-20 -926 Q-40 -1010 10 -1030 Q40 -1000 30 -930Z" fill={XL} stroke={LINE} strokeWidth={4} />
          <path d="M-8 -940 Q0 -990 16 -1010" stroke={VANG} strokeWidth={4} fill="none" />
          <circle cx={4} cy={-930} r={9} fill={VANG} stroke={LINE} strokeWidth={2} />
        </g>
      </g>
    </g>
  );
};

/* tráp sơn son, khóa đồng hình con dơi. (x,y) = đáy giữa. open: nắp bật; spill: đổ sổ đỏ */
export const TrapDoi: React.FC<{ x: number; y: number; s?: number; open?: boolean }> = ({ x, y, s = 1, open }) => {
  const f = useCurrentFrame();
  const lid = open ? interpolate(f, [0, 10], [0, -62], { extrapolateRight: "clamp" }) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={170} ry={18} fill="#000" opacity={0.35} />
      <rect x={-150} y={-110} width={300} height={110} rx={8} fill={SON} stroke={LINE} strokeWidth={5} />
      <path d="M-140 -80 Q0 -60 140 -80 M-140 -30 Q0 -10 140 -30" stroke={VANG} strokeWidth={4} fill="none" opacity={0.7} />
      {[-120, 120].map((cx) => <circle key={cx} cx={cx} cy={-55} r={10} fill={VANG} stroke={LINE} strokeWidth={2} />)}
      <g transform={`rotate(${lid} -150 -110)`}>
        <path d="M-160 -110 Q-160 -160 -120 -164 L120 -164 Q160 -160 160 -110Z" fill="#C0342A" stroke={LINE} strokeWidth={5} />
        <path d="M-120 -140 Q0 -128 120 -140" stroke={VANG} strokeWidth={4} fill="none" />
      </g>
      {/* khóa con dơi */}
      {!open && (
        <g transform="translate(0 -104)">
          <path d="M0 -8 Q-16 -28 -46 -22 Q-36 -10 -40 4 Q-24 -2 -14 10 Q-6 4 0 12 Q6 4 14 10 Q24 -2 40 4 Q36 -10 46 -22 Q16 -28 0 -8Z" fill="#C8A040" stroke={LINE} strokeWidth={3} />
          <circle cx={-5} cy={-6} r={2.5} fill={LINE} />
          <circle cx={5} cy={-6} r={2.5} fill={LINE} />
          <rect x={-8} y={10} width={16} height={22} rx={3} fill="#A88030" stroke={LINE} strokeWidth={2} />
        </g>
      )}
      {open && (
        <g>
          <rect x={-130} y={-104} width={260} height={16} fill="#2A0A08" />
          <g transform="translate(-60 -116) rotate(-50)">
            <path d="M0 -8 Q-16 -28 -46 -22 Q-36 -10 -40 4 Q-24 -2 -14 10 Q-6 4 0 12 Q6 4 14 10 Q24 -2 40 4 Q36 -10 46 -22 Q16 -28 0 -8Z" fill="#C8A040" stroke={LINE} strokeWidth={3} />
          </g>
        </g>
      )}
    </g>
  );
};

/* sổ đỏ: (x,y) giữa, rot */
const SoDo: React.FC<{ x: number; y: number; s?: number; rot?: number; cu?: boolean }> = ({ x, y, s = 1, rot = 0, cu }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-48} width={140} height={96} rx={4} fill={cu ? "#C8A890" : "#D8505A"} stroke={LINE} strokeWidth={3} />
    <rect x={-60} y={-38} width={120} height={76} fill="none" stroke={cu ? "#8A6A50" : "#F4D080"} strokeWidth={2} />
    <circle cx={0} cy={-8} r={14} fill="none" stroke={cu ? "#8A6A50" : "#F4D080"} strokeWidth={3} />
    <rect x={-40} y={16} width={80} height={6} fill={cu ? "#8A6A50" : "#F4D080"} />
  </g>
);

/* hình nhân thế mạng giấy: (x,y) = chân. burn 0..1 */
const HinhNhan: React.FC<{ x: number; y: number; s?: number; burn?: number; tat?: boolean }> = ({ x, y, s = 1, burn = 0, tat }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={80} ry={14} fill="#000" opacity={0.35} />
      <g opacity={1 - burn * 0.6}>
        <path d="M-50 0 L-40 -160 L-80 -170 L-80 -200 L-36 -210 L-30 -250 L30 -250 L36 -210 L80 -200 L80 -170 L40 -160 L50 0Z" fill="#F0E4C8" stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={-280} r={36} fill="#F4EAD0" stroke={LINE} strokeWidth={4} />
        <path d="M-12 -286 h8 M6 -286 h8 M-8 -266 q8 6 16 0" stroke="#C02020" strokeWidth={4} fill="none" />
        <path d="M-40 -140 L40 -140 M-36 -100 L36 -100" stroke="#C02020" strokeWidth={4} />
        <text x={0} y={-50} textAnchor="middle" fontSize={34} fill="#C02020" fontFamily="serif">
          thế
        </text>
      </g>
      {burn > 0 && !tat &&
        [-40, -10, 20, 44].map((dx, i) => (
          <g key={dx}>
            <path d={`M${dx - 24} ${-40 * burn} Q${dx + Math.sin(f / 3 + i) * 14} ${-150 - 120 * burn - Math.abs(Math.sin(f / 4 + i)) * 60} ${dx + 24} ${-40 * burn}Z`} fill="#F08A20" />
            <path d={`M${dx - 10} ${-40 * burn} Q${dx} ${-110 - 60 * burn} ${dx + 10} ${-40 * burn}Z`} fill="#FFE890" />
          </g>
        ))}
      {burn > 0 && !tat && <Glow x={0} y={-160} r={340} k={0.8} />}
      {tat && <path d={`M0 -150 q${10 + Math.sin(f / 9) * 6} -60 0 -120 q-10 -40 6 -90`} stroke="#8A8A90" strokeWidth={6} fill="none" opacity={0.55} />}
    </g>
  );
};

/* nến cao trên chân đồng. tat: lửa tạt ngược (nghiêng ngược chiều gió) */
const Nen: React.FC<{ x: number; y: number; s?: number; tat?: boolean; i?: number }> = ({ x, y, s = 1, tat, i = 0 }) => {
  const f = useCurrentFrame();
  const lean = tat ? 160 : Math.sin(f / 9 + i) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 0 L30 0 L18 -20 L-18 -20Z" fill="#B8902E" stroke={LINE} strokeWidth={3} />
      <rect x={-12} y={-130} width={24} height={110} fill="#E8322A" stroke={LINE} strokeWidth={3} />
      <g transform={`rotate(${lean} 0 -132)`}>
        <path d={`M0 ${-190 - Math.sin(f / 3 + i) * 6} Q-14 -150 0 -132 Q14 -150 0 ${-190 - Math.sin(f / 3 + i) * 6}Z`} fill="#FF9A3D" />
        <path d="M0 -168 Q-6 -148 0 -136 Q6 -148 0 -168Z" fill="#FFF4B8" />
      </g>
    </g>
  );
};

/* ---------- ĐIỆN ÔNG KHANG (bên kia sông, ngày nay): ban thờ đỏ rực, tượng mạ vàng chất kín ba tầng, đèn lồng đỏ, tiền lễ chất đống;
 * sập gụ bên phải (ông Khang ngồi: sit x≈0.8 y≈1440 size 480), TRÁP sơn son khóa con dơi trên sập (x≈650 y≈1330);
 * chiếu giữa: người ngồi trong vòng chỉ sit x≈0.42 y≈1640 size 420; người quỳ kneel x≈0.62 y≈1820 size 560; hình nhân bên trái.
 * variants: le (lễ cắt căn: vòng chỉ đỏ quanh chỗ ngồi giữa, hình nhân cháy) · nenTat (nến tạt ngược, khói đứng thẳng) · cauBe (Cậu Bé đứng sau người ngồi giữa)
 *   · hien (Cậu hiện dần) · go (Cậu gõ hèo: chỉ đứt, tráp bật, sổ đỏ đổ) · tung (sau đó: tráp mở, sổ đỏ rải chiếu, chỉ đứt, hình nhân tắt) · ngay (ban ngày, chưa lễ) */
export const DienKhang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const le = has("le") || has("nenTat") || has("cauBe") || has("go");
  const go = has("go");
  const tung = has("tung") || go;
  const tat = has("nenTat") || has("cauBe") || go || has("tung");
  const xanh = has("cauBe") || go;
  const tF = go ? Math.min(1, Math.max(0, (f - 20) / 30)) : 1;
  return (
    <g>
      <rect width={W} height={H} fill="#2A0A0A" />
      {/* trần gỗ, xà */}
      <rect x={0} y={0} width={W} height={300} fill="#1A0606" />
      {[60, 150, 240].map((y) => <rect key={y} x={0} y={y} width={W} height={26} fill="#3A1410" />)}
      {/* tường đỏ, hoành phi */}
      <rect x={0} y={300} width={W} height={860} fill="#5A1410" />
      <rect x={300} y={320} width={480} height={90} fill="#2A0806" stroke={VANG} strokeWidth={5} />
      <text x={540} y={384} textAnchor="middle" fontSize={54} fontWeight={800} fill={VANG} fontFamily="serif">
        PHỦ THỜ
      </text>
      {/* ban thờ ba tầng, tượng mạ vàng chất kín */}
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={120 + k * 40} y={460 + k * 200} width={840 - k * 80} height={30} fill="#C89030" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 7 - k }).map((_, i) => {
            const cx = 190 + k * 40 + i * ((700 - k * 80) / (6 - k));
            const yb = 460 + k * 200;
            return (
              <g key={i}>
                <path d={`M${cx - 34} ${yb} Q${cx - 40} ${yb - 100} ${cx} ${yb - 130} Q${cx + 40} ${yb - 100} ${cx + 34} ${yb}Z`} fill={["#E8B830", "#D8A028", "#F0C848"][(i + k) % 3]} stroke={LINE} strokeWidth={3} />
                <circle cx={cx} cy={yb - 146} r={22} fill="#F0C848" stroke={LINE} strokeWidth={3} />
                <path d={`M${cx - 24} ${yb - 160} Q${cx} ${yb - 196} ${cx + 24} ${yb - 160}`} fill="#C02020" stroke={LINE} strokeWidth={2} />
              </g>
            );
          })}
        </g>
      ))}
      <rect x={200} y={860} width={680} height={300} fill="#7A1A12" stroke={LINE} strokeWidth={5} />
      <path d="M220 900 L860 900" stroke={VANG} strokeWidth={6} />
      {/* tiền lễ, mâm bồng chất đống trên án */}
      {[280, 420, 660, 800].map((cx, i) => (
        <g key={cx}>
          <path d={`M${cx - 50} 860 L${cx + 50} 860 L${cx + 30} 830 L${cx - 30} 830Z`} fill={VANG} stroke={LINE} strokeWidth={3} />
          {[0, 1, 2, 3].map((r) => <rect key={r} x={cx - 40 + r * 4} y={800 - r * 26} width={80 - r * 8} height={26} fill={["#5AA870", "#E86060", "#4A90D0", "#E8C040"][(r + i) % 4]} stroke={LINE} strokeWidth={2} />)}
        </g>
      ))}
      <rect x={490} y={760} width={100} height={100} fill="#3A2A1A" stroke={LINE} strokeWidth={3} />
      {[0, 1, 2].map((i) => <line key={i} x1={520 + i * 20} y1={760} x2={520 + i * 20 + Math.sin(f / 10 + i) * 10} y2={640} stroke="#C8C0B0" strokeWidth={3} opacity={tat ? 0.9 : 0.5} />)}
      {/* nến hai bên án */}
      {[240, 360, 720, 840].map((cx, i) => (
        <Nen key={cx} x={cx} y={1000} s={1.1} tat={tat} i={i} />
      ))}
      {!xanh && [240, 840].map((cx) => <Glow key={cx} x={cx} y={820} r={300} k={0.55} />)}
      {/* đèn lồng đỏ treo */}
      {[90, 990].map((cx, i) => (
        <g key={cx} transform={`rotate(${Math.sin(f / 20 + i) * 3} ${cx} 300)`}>
          <line x1={cx} y1={300} x2={cx} y2={420} stroke={LINE} strokeWidth={4} />
          <ellipse cx={cx} cy={490} rx={60} ry={74} fill="#E0302A" stroke={LINE} strokeWidth={4} />
          <path d={`M${cx - 60} 490 L${cx + 60} 490 M${cx} 416 L${cx} 564`} stroke={VANG} strokeWidth={3} />
          <path d={`M${cx - 8} 564 L${cx - 10} 620 M${cx + 8} 564 L${cx + 10} 620`} stroke={VANG} strokeWidth={4} />
          <Glow x={cx} y={490} r={220} k={xanh ? 0.2 : 0.7} />
        </g>
      ))}
      {/* sàn gạch, chiếu */}
      <rect x={0} y={1160} width={W} height={760} fill="#3A1A12" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1240 + i * 120} x2={W} y2={1240 + i * 120} stroke="#2A100A" strokeWidth={3} />)}
      <path d="M60 1480 L760 1480 L840 1920 L-20 1920Z" fill="#C89A5A" opacity={0.75} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={60 + i * 100} y1={1480} x2={-20 + i * 120} y2={1920} stroke="#9A7038" strokeWidth={3} opacity={0.6} />)}
      {/* sập gụ phải */}
      <rect x={600} y={1330} width={480} height={60} fill="#4A2414" stroke={LINE} strokeWidth={5} />
      <rect x={620} y={1390} width={40} height={180} fill="#3A1A0E" stroke={LINE} strokeWidth={4} />
      <rect x={1020} y={1390} width={40} height={180} fill="#3A1A0E" stroke={LINE} strokeWidth={4} />
      <path d="M640 1390 Q840 1450 1040 1390" stroke="#6A3A20" strokeWidth={8} fill="none" />
      {/* ấm chén, ống nhổ, điện thoại trên sập */}
      <g transform="translate(1000 1330)">
        <ellipse cx={0} cy={-26} rx={30} ry={26} fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
        <path d="M28 -30 q22 -4 20 14" stroke={LINE} strokeWidth={4} fill="none" />
      </g>
      {/* tráp con dơi */}
      <g>
        {!tung && <TrapDoi x={690} y={1330} s={0.55} />}
        {tung && <TrapDoi x={690} y={1330} s={0.55} open />}
        {tung &&
          Array.from({ length: 9 }).map((_, i) => {
            const tx = 690 - 60 - i * 55 + (i % 2) * 30;
            const ty = 1330 + (i % 3) * 50 + 60;
            const k = go ? Math.min(1, Math.max(0, (f - 18 - i * 2) / 14)) : 1;
            return <SoDo key={i} x={690 + (tx - 690) * k} y={1300 + (ty - 1300) * k} s={0.55} rot={(i * 37) % 70 - 35} cu={i === 4} />;
          })}
      </g>
      {/* vòng chỉ đỏ quanh chỗ ngồi giữa (x≈454) */}
      {le && (
        <g opacity={go ? 1 - tF : tung ? 0 : 1}>
          {[0, 1, 2].map((i) => <ellipse key={i} cx={454} cy={1660 + i * 6} rx={200 - i * 14} ry={52 - i * 3} fill="none" stroke={CHI} strokeWidth={5} />)}
          {[[260, 1650], [650, 1650], [454, 1600], [454, 1716]].map(([cx, cy], i) => (
            <g key={i}>
              <rect x={cx - 6} y={cy - 40} width={12} height={46} fill="#6A4A2A" stroke={LINE} strokeWidth={2} />
            </g>
          ))}
        </g>
      )}
      {(go || has("tung")) &&
        Array.from({ length: 10 }).map((_, i) => {
          const t = has("tung") ? 1 : tF;
          return <path key={i} d={`M${280 + i * 36} ${1650 + (i % 2) * 20} q${10 + t * 30} ${-20 - t * 50} ${30 + t * 40} ${-10 + t * 30}`} stroke={CHI} strokeWidth={4} fill="none" opacity={has("tung") ? 0.7 : 1} />;
        })}
      {/* hình nhân thế mạng (trái) */}
      {(le || has("tung")) && <HinhNhan x={150} y={1640} s={0.85} burn={has("le") ? Math.min(1, f / 60) : 0.4} tat={tat} />}
      {/* khói đứng thẳng khi nến tạt */}
      {tat &&
        [300, 540, 780].map((cx, i) => <path key={cx} d={`M${cx} 760 L${cx + Math.sin(i) * 4} 330`} stroke="#D8D0C0" strokeWidth={8} opacity={0.35} />)}
      {/* Cậu Bé */}
      {xanh && (
        <g>
          <rect width={W} height={H} fill="#0A2A14" opacity={0.35} style={{ mixBlendMode: "multiply" }} />
          <CauBe x={454} y={1600} s={0.84} pose={go ? "go" : "dung"} appear={has("hien")} />
        </g>
      )}
      {go && (
        <g opacity={interpolate(f, [18, 22, 50], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <circle cx={454} cy={1660} r={60 + (f - 18) * 14} fill="none" stroke={XL_N} strokeWidth={14} />
          <rect width={W} height={H} fill="#E0FFE8" opacity={0.25} />
        </g>
      )}
      {/* tiền cảnh: cột đỏ trái, rèm đỏ trên */}
      <rect x={-20} y={0} width={70} height={H} fill="#6A1410" stroke={LINE} strokeWidth={5} />
      <path d="M0 0 L1080 0 L1080 70 Q800 120 540 90 Q280 120 0 70Z" fill="#8A1A14" stroke={LINE} strokeWidth={4} />
      {!xanh && <rect width={W} height={H} fill="#600808" opacity={0.12} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

/* ---------- ĐỀN BÀ MẾN (trong): đền nhỏ ven sông Đáy, gỗ cũ, mái rêu; khám Mẫu nhỏ buông rèm (giữa sau), BAN CẬU bên phải có ĐÔI HÈO đỏ,
 * cửa trái mở nhìn ra sông Đáy và bến đò; chuông treo, chiếu cói, cột gỗ tiền cảnh. Dùng cho mọi tập có bà Mến.
 * Chỗ đứng: đứng y≈1760 size 600 · ngồi chiếu sit y≈1720 · nằm trước ban Cậu lie x≈0.56 y≈1600 size 420 · quỳ kneel y≈1780.
 * variants: dem (đêm, nến) · trong (ban Cậu không còn đôi hèo) · heoChieu (đôi hèo nằm trên chiếu, x≈430 y≈1640) · hai (hai đôi hèo: đỏ của đền + đôi cũ) · lech (với hai: đôi cũ đặt lệch) · sang (sáng sớm) */
export const DenBaMen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  return (
    <g>
      <rect width={W} height={H} fill={dem ? "#1A120C" : "#4A3424"} />
      {/* mái, xà gỗ */}
      <rect x={0} y={0} width={W} height={260} fill={dem ? "#100A06" : "#2E2016"} />
      {[40, 130, 220].map((y) => <rect key={y} x={0} y={y} width={W} height={22} fill={dem ? "#22160E" : "#4A3420"} />)}
      {/* tường vôi cũ loang */}
      <rect x={0} y={260} width={W} height={940} fill={dem ? "#3A3024" : "#C8B898"} />
      {[[200, 500], [760, 380], [880, 900]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={120} ry={70} fill={dem ? "#2A2218" : "#A89878"} opacity={0.5} />)}
      {/* cửa trái mở ra sông */}
      <rect x={60} y={480} width={260} height={700} fill={dem ? "#0C1626" : has("sang") ? "#E8D8B8" : "#B8C8D0"} stroke={LINE} strokeWidth={6} />
      <path d={`M60 900 Q190 ${880 + Math.sin(f / 20) * 6} 320 900 L320 1180 L60 1180Z`} fill={dem ? "#1A2A44" : "#7A9AA8"} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${80 + ((f * 0.8 + i * 80) % 220)} ${960 + i * 40} q20 -6 40 0`} stroke={dem ? "#4A6A9A" : "#C8E0E8"} strokeWidth={3} fill="none" />)}
      {/* núi đá xa, đò */}
      <path d="M60 860 L120 760 L170 820 L230 720 L320 840 L320 900 L60 900Z" fill={dem ? "#16202E" : "#8A9A90"} />
      <path d="M150 1000 Q190 1020 240 1000 L230 1012 L160 1012Z" fill="#3A2A1A" />
      {dem && <circle cx={260} cy={600} r={34} fill="#F4F0DC" opacity={0.9} />}
      <rect x={40} y={460} width={300} height={30} fill="#5A3A22" stroke={LINE} strokeWidth={4} />
      <rect x={320} y={480} width={30} height={700} fill="#5A3A22" stroke={LINE} strokeWidth={4} />
      {/* khám Mẫu nhỏ giữa sau, rèm đỏ buông */}
      <rect x={420} y={420} width={320} height={460} fill="#6A1A10" stroke={LINE} strokeWidth={5} />
      <path d="M400 420 Q580 340 760 420" fill="#C89030" stroke={LINE} strokeWidth={5} />
      <path d="M440 450 L720 450 L720 860 Q580 820 440 860Z" fill="#B02A20" stroke={LINE} strokeWidth={3} />
      {[480, 540, 600, 660].map((x) => <path key={x} d={`M${x} 450 L${x + Math.sin(f / 30 + x) * 4} 840`} stroke="#8A1A14" strokeWidth={4} />)}
      <rect x={400} y={880} width={360} height={40} fill="#8A5A2A" stroke={LINE} strokeWidth={4} />
      {/* bát hương, đôi nến, lọ hoa trên ban Mẫu */}
      <path d="M545 880 L615 880 L605 840 L555 840Z" fill="#8A6A4A" stroke={LINE} strokeWidth={3} />
      {[0, 1, 2].map((i) => <line key={i} x1={570 + i * 10} y1={840} x2={570 + i * 10 + Math.sin(f / 12 + i) * 6} y2={760} stroke="#D8C8A8" strokeWidth={2} opacity={0.6} />)}
      <Nen x={460} y={880} s={0.7} />
      <Nen x={700} y={880} s={0.7} i={2} />
      {/* ban Cậu bên phải */}
      <rect x={700} y={980} width={320} height={50} fill="#7A4A24" stroke={LINE} strokeWidth={5} />
      <rect x={720} y={1030} width={30} height={200} fill="#5A3418" stroke={LINE} strokeWidth={4} />
      <rect x={970} y={1030} width={30} height={200} fill="#5A3418" stroke={LINE} strokeWidth={4} />
      <rect x={780} y={760} width={170} height={220} fill="#2E6A36" stroke={VANG} strokeWidth={4} />
      <text x={865} y={890} textAnchor="middle" fontSize={44} fontWeight={800} fill={VANG} fontFamily="serif">
        CẬU
      </text>
      {/* giá đỡ hèo */}
      <path d="M760 980 L760 950 M980 980 L980 950" stroke="#3A2010" strokeWidth={8} />
      {!has("trong") && !has("hai") && <DoiHeo x={870} y={952} s={0.82} />}
      {has("hai") && (
        <g>
          <DoiHeo x={850} y={940} s={0.8} />
          <DoiHeo x={880} y={966} s={0.74} cu lech={has("lech")} />
        </g>
      )}
      {has("trong") && <rect x={770} y={946} width={200} height={20} fill="#000" opacity={0.15} />}
      {/* (vẽ sau sàn) */}
      <Nen x={740} y={980} s={0.55} i={3} />
      {/* chuông đồng treo trái khám */}
      <g transform={`rotate(${Math.sin(f / 25) * 2} 380 260)`}>
        <line x1={380} y1={260} x2={380} y2={560} stroke={LINE} strokeWidth={4} />
        <path d="M340 640 Q340 560 380 556 Q420 560 420 640Z" fill="#B88A40" stroke={LINE} strokeWidth={4} />
      </g>
      {/* sàn gạch đỏ cũ, chiếu cói */}
      <rect x={0} y={1200} width={W} height={720} fill={dem ? "#2A1A12" : "#8A4A32"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1260 + i * 110} x2={W} y2={1260 + i * 110} stroke={dem ? "#1A100A" : "#6A3A24"} strokeWidth={3} />)}
      <path d="M140 1420 L940 1420 L1020 1920 L60 1920Z" fill={dem ? "#6A5A3A" : "#D8C08A"} opacity={0.85} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={140 + i * 89} y1={1420} x2={60 + i * 107} y2={1920} stroke={dem ? "#4A3E28" : "#B89A60"} strokeWidth={3} opacity={0.6} />)}
      {/* quạt nan, ấm tích, cơi trầu trên chiếu góc trái */}
      <g transform="translate(220 1560)">
        <path d="M0 0 L-60 -90 Q0 -120 60 -90Z" fill="#C8A060" stroke={LINE} strokeWidth={3} />
        <line x1={0} y1={0} x2={0} y2={40} stroke="#8A6A3A" strokeWidth={6} />
      </g>
      <g transform="translate(320 1600)">
        <ellipse cx={0} cy={0} rx={50} ry={14} fill="#6A4A2A" stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-40} rx={34} ry={36} fill="#C8A870" stroke={LINE} strokeWidth={3} />
      </g>
      {has("heoChieu") && <DoiHeo x={430} y={1640} s={0.62} />}
      {dem && <rect width={W} height={H} fill="#06040C" opacity={0.35} />}
      {dem && <Glow x={580} y={760} r={460} k={0.75} />}
      {dem && <Glow x={740} y={830} r={260} k={0.6} />}
      {has("sang") && <path d="M320 500 L700 1500 L1000 1500 L320 480Z" fill="#FFF4D0" opacity={0.18} />}
      {/* cột gỗ tiền cảnh phải */}
      <rect x={1010} y={0} width={90} height={H} fill="#3A2416" stroke={LINE} strokeWidth={6} />
      <rect x={1000} y={1780} width={110} height={140} fill="#6A6A60" stroke={LINE} strokeWidth={5} />
    </g>
  );
};

/* ---------- ĐỀN BÀ MẾN (ngoài): đền nhỏ mái ngói rêu, hiên gạch, cây gạo già trái, bến đò sông Đáy, núi đá vôi xa.
 * bà Mến ngồi hiên sit x≈0.62 y≈1560 size 520 · đứng sân y≈1780 size 600 · đi ở cổng x≈0.2 y≈1700.
 * variants: chieu (chạng vạng, mặc định) · sang (sáng sớm sương) · dem (đêm trăng, đèn trong đền) */
export const DenBaMenNgoai: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const sang = has("sang");
  const sky = dem ? ["#0A1430", "#1E2A50"] : sang ? ["#C8D8E0", "#F0E8D0"] : ["#E89A5A", "#F4D090"];
  return (
    <g>
      <defs>
        <linearGradient id={`bmSky${dem ? "D" : sang ? "S" : "C"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#bmSky${dem ? "D" : sang ? "S" : "C"})`} />
      {dem ? <circle cx={820} cy={260} r={70} fill="#F4F0DC" /> : <circle cx={820} cy={560} r={90} fill={sang ? "#FFF8E0" : "#F8C060"} opacity={0.9} />}
      {/* núi đá vôi xa */}
      <path d="M0 720 L80 560 L150 640 L240 470 L330 620 L420 560 L520 700 L620 520 L720 640 L840 500 L960 650 L1080 560 L1080 820 L0 820Z" fill={dem ? "#16203A" : sang ? "#9AAAB0" : "#9A7A6A"} />
      {/* sông Đáy */}
      <rect x={0} y={800} width={W} height={260} fill={dem ? "#1A2A48" : sang ? "#B8C8C8" : "#D8A070"} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${((f * 0.7 + i * 230) % 1300) - 150} ${840 + i * 40} q40 -8 80 0`} stroke={dem ? "#3A5A8A" : "#F4E0C0"} strokeWidth={4} fill="none" opacity={0.6} />)}
      {/* đò ở bến */}
      <path d={`M120 ${990 + Math.sin(f / 16) * 4} Q260 ${1030 + Math.sin(f / 16) * 4} 400 ${990 + Math.sin(f / 16) * 4} L380 ${1010 + Math.sin(f / 16) * 4} L140 ${1010 + Math.sin(f / 16) * 4}Z`} fill="#4A3020" stroke={LINE} strokeWidth={4} />
      <line x1={330} y1={1000} x2={420} y2={860} stroke="#6A4A2A" strokeWidth={6} />
      {/* bờ, bậc đá xuống bến */}
      <path d="M0 1040 Q540 1000 1080 1060 L1080 1920 L0 1920Z" fill={dem ? "#2A2A24" : sang ? "#9A9A80" : "#8A7050"} />
      {[0, 1, 2].map((i) => <rect key={i} x={160 + i * 20} y={1050 + i * 40} width={200 - i * 40} height={36} fill="#8A8478" stroke={LINE} strokeWidth={3} />)}
      {/* đền nhỏ mái ngói rêu (phải) */}
      <rect x={440} y={1000} width={600} height={380} fill={dem ? "#3A3024" : "#C8B090"} stroke={LINE} strokeWidth={6} />
      <path d="M400 1010 Q420 930 460 900 L1020 900 Q1060 930 1080 1010Z" fill={dem ? "#3A2A22" : "#8A4A32"} stroke={LINE} strokeWidth={6} />
      <path d="M400 1010 Q380 980 360 990 M1080 1010 Q1090 980 1080 970" stroke={LINE} strokeWidth={6} fill="none" />
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={480 + i * 120} cy={920} rx={50} ry={14} fill="#5A7A4A" opacity={0.75} />)}
      <rect x={520} y={1080} width={160} height={300} fill={dem ? "#E8A050" : "#3A2414"} stroke={LINE} strokeWidth={5} />
      <rect x={760} y={1080} width={160} height={300} fill={dem ? "#E8A050" : "#3A2414"} stroke={LINE} strokeWidth={5} />
      {dem && <Glow x={720} y={1230} r={420} k={0.8} />}
      {[460, 700, 980].map((x) => <rect key={x} x={x} y={1010} width={36} height={380} fill="#5A3420" stroke={LINE} strokeWidth={4} />)}
      <rect x={600} y={940} width={300} height={56} fill="#2A0806" stroke={VANG} strokeWidth={4} />
      <text x={750} y={982} textAnchor="middle" fontSize={34} fontWeight={800} fill={VANG} fontFamily="serif">
        ĐỀN MẪU
      </text>
      {/* hiên, bậc */}
      <rect x={420} y={1380} width={660} height={60} fill="#8A8478" stroke={LINE} strokeWidth={4} />
      <rect x={400} y={1440} width={680} height={50} fill="#7A746A" stroke={LINE} strokeWidth={4} />
      {/* lư hương đá giữa sân */}
      <g transform="translate(300 1640)">
        <rect x={-40} y={-120} width={80} height={120} fill="#8A8478" stroke={LINE} strokeWidth={4} />
        <path d="M-70 -120 L70 -120 L50 -170 L-50 -170Z" fill="#9A948A" stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${-10 + i * 10} -170 q${Math.sin(f / 10 + i) * 10} -40 0 -90`} stroke="#E8E0D0" strokeWidth={3} fill="none" opacity={0.6} />)}
      </g>
      {/* cây gạo già trái tiền cảnh */}
      <path d="M-40 1920 L60 1920 Q80 1400 110 900 Q140 640 80 380 L30 380 Q70 640 20 900 Q-20 1400 -40 1920Z" fill="#4A3424" stroke={LINE} strokeWidth={6} />
      <path d="M90 700 Q260 560 360 420 M60 520 Q-20 400 -60 300 M100 880 Q220 820 300 760" stroke="#4A3424" strokeWidth={22} fill="none" strokeLinecap="round" />
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={[360, 300, 240, 160, 60, -20, 300, 220, 120, 40, 340, 260, 180, 100][i]} cy={[420, 380, 460, 330, 300, 340, 760, 700, 600, 480, 520, 560, 620, 420][i]} r={14} fill={sang ? "#D83A2A" : "#C8302A"} opacity={dem ? 0.5 : 0.95} />
      ))}
      {/* hoa gạo rơi */}
      {[0, 1, 2].map((i) => {
        const t = ((f * 0.6 + i * 50) % 160) / 160;
        return <circle key={i} cx={200 + i * 60 + Math.sin(f / 10 + i) * 30} cy={500 + t * 1200} r={12} fill="#C8302A" opacity={1 - t * 0.6} />;
      })}
      {/* cỏ tiền cảnh */}
      {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${i * 64} 1920 q${8 + Math.sin(f / 14 + i) * 6} -70 ${-6 + (i % 3) * 10} -130`} stroke={dem ? "#1E2A1A" : "#5A6A3A"} strokeWidth={8} fill="none" />)}
      {dem && <rect width={W} height={H} fill="#040818" opacity={0.3} />}
      {sang && [0, 1].map((i) => <ellipse key={i} cx={(i * 600 + f) % 1500 - 200} cy={880 + i * 70} rx={420} ry={50} fill="#FFFFFF" opacity={0.3} />)}
    </g>
  );
};

/* ---------- BÃI SÔNG ĐÁY (đêm trăng): bãi cát ven sông, mấy cọc lều mục ở mép nước (x≈560 y≈1380), lau sậy, trăng; đê và làng xa.
 * người đứng mép nước quay lưng: x≈0.46 y≈1420 size 380 back · người chạy tới: x≈0.2 y≈1780 size 600.
 * variants: duoc (người làng cầm đuốc tìm dọc bờ, chạng vạng tối) · leu (hồi tưởng: lều tạm trên bãi, mưa dột, trời xám) · cauBe (Cậu Bé đứng chắn giữa người và dòng nước) · hien (Cậu hiện) · mat (Cậu đã biến, chỉ còn đốm lá xanh) */
export const BaiSongDay: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const leu = has("leu");
  const duoc = has("duoc");
  return (
    <g>
      <defs>
        <linearGradient id={`bsdSky${leu ? "L" : duoc ? "D" : "N"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={leu ? "#6A7078" : duoc ? "#1E1A34" : "#0A1228"} />
          <stop offset="100%" stopColor={leu ? "#9AA0A0" : duoc ? "#5A3A48" : "#26365A"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#bsdSky${leu ? "L" : duoc ? "D" : "N"})`} />
      {!leu && <circle cx={760} cy={300} r={80} fill="#F4F0DC" />}
      {!leu && <circle cx={760} cy={300} r={140} fill="#F4F0DC" opacity={0.12} />}
      {/* bờ bên kia: đê, làng, núi */}
      <path d="M0 700 L140 600 L230 660 L330 560 L460 680 L1080 640 L1080 760 L0 760Z" fill={leu ? "#7A8080" : "#141C30"} />
      <rect x={0} y={740} width={W} height={30} fill={leu ? "#6A7060" : "#1A2236"} />
      {[120, 260, 480, 700, 900].map((x, i) => <rect key={x} x={x} y={712 - (i % 2) * 10} width={60} height={30} fill={leu ? "#5A5A50" : "#0E1420"} />)}
      {/* sông */}
      <rect x={0} y={770} width={W} height={560} fill={leu ? "#7A8A8A" : "#1A2A4A"} />
      {!leu && <path d={`M720 780 L800 780 L860 1320 L660 1320Z`} fill="#F4F0DC" opacity={0.15} />}
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${((f * 0.9 + i * 170) % 1400) - 200} ${820 + i * 60} q50 -10 100 0`} stroke={leu ? "#B8C8C8" : "#5A7AAA"} strokeWidth={4} fill="none" opacity={0.6} />)}
      {/* bãi cát */}
      <path d="M0 1300 Q300 1260 540 1340 Q800 1400 1080 1330 L1080 1920 L0 1920Z" fill={leu ? "#9A8E78" : "#3A3A40"} />
      <path d="M0 1300 Q300 1260 540 1340 Q800 1400 1080 1330" stroke={leu ? "#C8C0B0" : "#6A7AA0"} strokeWidth={6} fill="none" opacity={0.6} />
      {/* cọc lều mục / lều tạm */}
      {leu ? (
        <g>
          <path d="M360 1500 L560 1240 L760 1500Z" fill="#7A6A4A" stroke={LINE} strokeWidth={6} />
          <path d="M380 1500 L560 1270 L740 1500" fill="#5A4A30" />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={400 + i * 80} y1={1500} x2={560} y2={1250} stroke="#4A3A24" strokeWidth={3} />)}
          <rect x={500} y={1380} width={120} height={120} fill="#1A140E" />
          <path d="M420 1340 L700 1330" stroke="#3A6A8A" strokeWidth={10} opacity={0.7} />
          {[0, 1, 2].map((i) => <line key={i} x1={520 + i * 40} y1={1380} x2={520 + i * 40} y2={1380 + ((f * 6 + i * 30) % 100)} stroke="#B8C8D8" strokeWidth={3} opacity={0.6} />)}
          <ellipse cx={560} cy={1510} rx={260} ry={22} fill="#5A6A70" opacity={0.6} />
        </g>
      ) : (
        <g>
          {[[480, 1390, -8], [540, 1370, 4], [610, 1385, 12], [660, 1400, -4]].map(([x, y, r], i) => (
            <rect key={i} x={x - 9} y={y - 90} width={18} height={100} fill="#3A2A1A" stroke={LINE} strokeWidth={3} transform={`rotate(${r} ${x} ${y})`} />
          ))}
          <path d="M470 1310 L650 1300" stroke="#3A2A1A" strokeWidth={8} opacity={0.6} />
        </g>
      )}
      {/* lau sậy hai bên */}
      {Array.from({ length: 16 }).map((_, i) => {
        const x = i < 8 ? i * 40 - 20 : 780 + (i - 8) * 42;
        const sw = Math.sin(f / 16 + i) * 10;
        return (
          <g key={i}>
            <path d={`M${x} 1920 Q${x + sw} 1560 ${x + sw * 2} ${1260 + (i % 3) * 40}`} stroke={leu ? "#6A6A50" : "#1E2620"} strokeWidth={7} fill="none" />
            <ellipse cx={x + sw * 2} cy={1250 + (i % 3) * 40} rx={10} ry={40} fill={leu ? "#C8C0A0" : "#5A6070"} transform={`rotate(${sw} ${x + sw * 2} ${1250 + (i % 3) * 40})`} />
          </g>
        );
      })}
      {/* mưa (lều) */}
      {leu &&
        Array.from({ length: 50 }).map((_, i) => {
          const x = (i * 157 + f * 10) % 1300 - 100;
          const y = (i * 263 + f * 40) % 2000 - 80;
          return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 56} stroke="#D8E0E8" strokeWidth={3} opacity={0.4} />;
        })}
      {/* đuốc người làng tìm */}
      {duoc &&
        [[160, 1220], [330, 1180], [880, 1240], [980, 1200]].map(([x, y], i) => (
          <g key={i}>
            <line x1={x} y1={y + 40} x2={x} y2={y + 160} stroke="#4A3020" strokeWidth={8} />
            <path d={`M${x - 16} ${y + 40} Q${x + Math.sin(f / 3 + i) * 10} ${y - 30} ${x + 16} ${y + 40}Z`} fill="#F08A20" />
            <path d={`M${x - 8} ${y + 40} Q${x} ${y} ${x + 8} ${y + 40}Z`} fill="#FFE890" />
            <g fill="#0A0A10">
              <circle cx={x + 30} cy={y + 110} r={26} />
              <path d={`M${x + 4} ${y + 140} L${x + 56} ${y + 140} L${x + 64} ${y + 260} L${x - 4} ${y + 260}Z`} />
              <path d={`M${x + 8} ${y + 260} L${x + 12} ${y + 340} L${x + 26} ${y + 340} L${x + 30} ${y + 260} M${x + 34} ${y + 260} L${x + 40} ${y + 340} L${x + 54} ${y + 340} L${x + 56} ${y + 260}`} />
              <path d={`M${x + 8} ${y + 150} L${x - 2} ${y + 100} L${x + 8} ${y + 96} L${x + 22} ${y + 150}Z`} />
              <path d={`M${x - 30} ${y + 120} Q${x + 30} ${y + 100} ${x + 90} ${y + 124} L${x + 30} ${y + 90}Z`} opacity={0.9} />
            </g>
            <Glow x={x} y={y + 20} r={260} k={0.85} />
          </g>
        ))}
      {/* Cậu Bé chắn giữa người và dòng nước */}
      {has("cauBe") && (
        <g>
          <CauBe x={650} y={1400} s={0.42} pose="chan" appear={has("hien")} />
        </g>
      )}
      {has("mat") &&
        Array.from({ length: 10 }).map((_, i) => {
          const t = ((f * 0.8 + i * 13) % 100) / 100;
          return <ellipse key={i} cx={650 + Math.sin(i * 2) * 120} cy={1300 - t * 400} rx={12} ry={5} fill={XL_N} opacity={1 - t} />;
        })}
      {!leu && <rect width={W} height={H} fill="#0A1430" opacity={0.18} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

/* ---------- GIẤC MƠ: QUẢ ĐỒI NẰM NGANG dưới trăng, cậu bé áo xanh ngồi trên đồi, đôi hèo trên gối; sương, cỏ lau, đom đóm.
 * variants: xa (Cậu nhỏ, mặt không rõ, mặc định) · gan (Cậu to hơn, rõ) */
export const DoiNgang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const gan = has("gan");
  return (
    <g>
      <defs>
        <linearGradient id="dnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0C1830" />
          <stop offset="70%" stopColor="#2A4A5A" />
          <stop offset="100%" stopColor="#4A6A60" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#dnSky)" />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 97) % 700} r={2 + (i % 3)} fill="#F4F0DC" opacity={0.4 + 0.4 * Math.sin(f / 10 + i)} />)}
      <circle cx={540} cy={420} r={150} fill="#F8F4E0" />
      <circle cx={540} cy={420} r={260} fill="#F8F4E0" opacity={0.1} />
      {/* đồi xa */}
      <path d="M0 1020 Q200 880 420 980 Q700 860 1080 960 L1080 1200 L0 1200Z" fill="#1E3436" />
      {/* QUẢ ĐỒI NẰM NGANG */}
      <path d="M-60 1360 Q80 1080 540 1060 Q1000 1080 1140 1360Z" fill="#2E5A44" stroke="#1A3428" strokeWidth={6} />
      <path d="M80 1200 Q540 1100 1000 1200" stroke="#4A7A5A" strokeWidth={8} fill="none" opacity={0.6} />
      {/* cây nhỏ trên đồi */}
      {[180, 900].map((x, i) => (
        <g key={x}>
          <rect x={x - 8} y={1100 + i * 10} width={16} height={100} fill="#1A2A20" />
          <circle cx={x} cy={1090 + i * 10} r={50} fill="#24402E" />
        </g>
      ))}
      <CauBe x={540} y={gan ? 1260 : 1180} s={gan ? 0.56 : 0.42} pose="ngoi" dim={0.95} />
      {/* sương */}
      {[0, 1, 2].map((i) => <ellipse key={i} cx={((i * 500 + f * 1.2) % 1600) - 260} cy={1300 + i * 80} rx={460} ry={60} fill="#C8E0D8" opacity={0.22} />)}
      {/* cánh đồng cỏ lau tiền cảnh */}
      <rect x={0} y={1360} width={W} height={560} fill="#1A2A24" />
      {Array.from({ length: 22 }).map((_, i) => {
        const x = i * 52;
        const sw = Math.sin(f / 15 + i) * 12;
        return (
          <g key={i}>
            <path d={`M${x} 1920 Q${x + sw} 1640 ${x + sw * 2} ${1420 + (i % 4) * 30}`} stroke="#2A3A30" strokeWidth={7} fill="none" />
            <ellipse cx={x + sw * 2} cy={1410 + (i % 4) * 30} rx={10} ry={42} fill="#8A9A90" opacity={0.8} />
          </g>
        );
      })}
      {/* đom đóm */}
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={(i * 173 + Math.sin(f / 20 + i) * 60) % W} cy={1200 + (i * 61) % 500 + Math.cos(f / 17 + i) * 40} r={5} fill="#D8FFB0" opacity={0.5 + 0.5 * Math.sin(f / 6 + i)} />
      ))}
      <rect width={W} height={H} fill="#081020" opacity={0.15} />
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;
const GoBan: React.FC<{ y: number; c?: string }> = ({ y, c = "#6A4428" }) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill={c} />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M0 ${y + 40 + i * 90} Q540 ${y + 20 + i * 90} 1080 ${y + 50 + i * 90}`} stroke="#000" strokeWidth={3} opacity={0.15} fill="none" />)}
  </g>
);

/* sổ đỏ rơi vào lòng tráp sơn son, khóa con dơi */
const SoVaoTrap: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [10, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#2A0A0A" />
      <Glow x={540} y={900} r={620} k={0.55} />
      <GoBan y={1300} c="#4A2414" />
      {/* tráp to, mở nắp */}
      <g transform="translate(540 1500) scale(2.6)">
        <rect x={-150} y={-110} width={300} height={110} rx={8} fill={SON} stroke={LINE} strokeWidth={3} />
        <path d="M-140 -80 Q0 -60 140 -80 M-140 -30 Q0 -10 140 -30" stroke={VANG} strokeWidth={3} fill="none" opacity={0.7} />
        <rect x={-136} y={-110} width={272} height={20} fill="#1A0404" />
        <g transform="translate(0 -104)">
          <path d="M0 -8 Q-16 -28 -46 -22 Q-36 -10 -40 4 Q-24 -2 -14 10 Q-6 4 0 12 Q6 4 14 10 Q24 -2 40 4 Q36 -10 46 -22 Q16 -28 0 -8Z" fill="#C8A040" stroke={LINE} strokeWidth={2} transform="translate(0 70)" />
        </g>
        <path d="M-160 -110 Q-160 -170 -120 -260 L120 -260 Q160 -170 160 -110" fill="#C0342A" stroke={LINE} strokeWidth={3} opacity={0.9} />
      </g>
      {/* sổ đỏ rơi */}
      <g transform={`translate(${540 + (1 - t) * 60} ${700 + t * 500}) rotate(${-20 + t * 20})`}>
        <SoDo x={0} y={0} s={2.4} />
      </g>
      {/* tay người đàn bà buông */}
      <path d={`M-40 ${520 - t * 40} Q260 ${560 - t * 40} 420 ${640 - t * 30} L460 ${720 - t * 30} Q260 ${680 - t * 40} -40 ${700 - t * 40}Z`} fill="#E0B898" stroke={LINE} strokeWidth={6} />
      {/* tay già đeo nhẫn vàng đỡ */}
      <path d={`M1120 ${980} Q900 ${1000} ${760 + t * 20} ${1060 + t * 120} L${800 + t * 20} ${1140 + t * 120} Q960 1100 1120 1120Z`} fill="#C89A78" stroke={LINE} strokeWidth={6} />
      <rect x={880} y={1050} width={40} height={30} rx={10} fill={VANG} stroke={LINE} strokeWidth={3} />
    </g>
  );
};

/* tờ tranh vẽ quả đồi và cậu bé áo xanh, bị xé đôi */
const TranhXe: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [20, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const Tranh: React.FC = () => (
    <g>
      <rect x={180} y={480} width={720} height={900} fill="#F4F0E4" stroke="#8A7A6A" strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={200} y1={540 + i * 70} x2={880} y2={540 + i * 70} stroke="#B8C8E0" strokeWidth={2} />)}
      <circle cx={700} cy={640} r={60} fill="none" stroke="#C8A020" strokeWidth={6} />
      <path d="M200 1120 Q360 900 540 890 Q720 900 880 1120" fill="#9ACA8A" stroke="#3A6A3A" strokeWidth={6} />
      <g transform="translate(540 900)">
        <circle cx={0} cy={-90} r={30} fill="#F4DCC4" stroke="#3A3A3A" strokeWidth={4} />
        <path d="M-30 -60 L30 -60 L40 0 L-40 0Z" fill={XL} stroke="#3A3A3A" strokeWidth={4} />
        <path d="M-60 -40 L60 -40 M-60 -30 L60 -30" stroke="#C0302A" strokeWidth={6} />
        <path d="M-24 -118 Q0 -150 20 -118" stroke={XL_D} strokeWidth={8} fill="none" />
      </g>
      <text x={540} y={1300} textAnchor="middle" fontSize={44} fill="#3A4A8A" fontFamily="sans-serif">
        Tùng vẽ
      </text>
    </g>
  );
  return (
    <g>
      <NenCan c="#5A4632" />
      <GoBan y={0} c="#7A5434" />
      <Glow x={540} y={700} r={700} k={0.35} />
      {/* sách vở, bút chì, hộp màu */}
      <rect x={40} y={200} width={260} height={180} fill="#3A6AA8" stroke={LINE} strokeWidth={4} transform="rotate(-8 170 290)" />
      <rect x={820} y={1500} width={200} height={40} fill="#E8C040" stroke={LINE} strokeWidth={3} transform="rotate(20 920 1520)" />
      <g>
        <clipPath id="xeL">
          <path d="M0 0 L560 0 L520 500 L580 900 L530 1400 L0 1400Z" />
        </clipPath>
        <clipPath id="xeR">
          <path d="M560 0 L1080 0 L1080 1400 L530 1400 L580 900 L520 500Z" />
        </clipPath>
        <g clipPath="url(#xeL)" transform={`translate(${-t * 140} ${t * 40}) rotate(${-t * 10} 540 900)`}>
          <Tranh />
        </g>
        <g clipPath="url(#xeR)" transform={`translate(${t * 140} ${t * 60}) rotate(${t * 12} 540 900)`}>
          <Tranh />
        </g>
      </g>
      {/* hai bàn tay người lớn xé */}
      <path d={`M${-40 - t * 140} 820 Q${200 - t * 140} 800 ${260 - t * 140} 900 L${240 - t * 140} 980 Q${120 - t * 140} 960 -40 980Z`} fill="#E0B898" stroke={LINE} strokeWidth={6} />
      <path d={`M${1120 + t * 140} 820 Q${880 + t * 140} 800 ${820 + t * 140} 900 L${840 + t * 140} 980 Q${960 + t * 140} 960 1120 980Z`} fill="#E0B898" stroke={LINE} strokeWidth={6} />
    </g>
  );
};

/* bàn học buổi sáng, đôi hèo đỏ tróc sơn nằm sẵn */
const HeoBanHoc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#C8B898" />
      {/* cửa sổ sáng sớm */}
      <rect x={560} y={120} width={440} height={560} fill="#F4ECD0" stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={620 + i * 100} y1={120} x2={620 + i * 100} y2={680} stroke="#5A4A3A" strokeWidth={10} />)}
      <path d="M560 680 L200 1500 L900 1500 L1000 680Z" fill="#FFF4D0" opacity={0.25} />
      {/* thời khóa biểu, lịch trên tường */}
      <rect x={100} y={200} width={320} height={260} fill="#F4F4F0" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={110} y1={240 + i * 36} x2={410} y2={240 + i * 36} stroke="#8AA0C8" strokeWidth={3} />)}
      <GoBan y={860} c="#8A5A34" />
      {/* đèn bàn, chồng sách, cặp, cốc bút */}
      <g transform="translate(160 1000)">
        <ellipse cx={0} cy={0} rx={70} ry={16} fill="#3A3A40" />
        <line x1={0} y1={0} x2={30} y2={-220} stroke="#3A3A40" strokeWidth={12} />
        <path d="M-20 -230 L120 -260 L130 -180 L0 -170Z" fill="#3A8A6A" stroke={LINE} strokeWidth={4} />
      </g>
      {[0, 1, 2].map((i) => <rect key={i} x={760 - i * 6} y={940 - i * 34} width={240} height={34} fill={["#C83A3A", "#3A6AA8", "#E8C040"][i]} stroke={LINE} strokeWidth={3} />)}
      <rect x={330} y={900} width={70} height={110} fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
      {[0, 1, 2].map((i) => <line key={i} x1={345 + i * 20} y1={900} x2={340 + i * 24} y2={850} stroke={["#C83A3A", "#3A6AA8", "#2A2A2A"][i]} strokeWidth={8} />)}
      {/* vở mở */}
      <path d="M260 1240 L540 1200 L820 1240 L820 1560 L540 1520 L260 1560Z" fill="#F4F4F0" stroke={LINE} strokeWidth={4} />
      <line x1={540} y1={1200} x2={540} y2={1520} stroke={LINE} strokeWidth={3} />
      {/* đôi hèo đặt trên vở */}
      <g transform={`translate(560 ${1300 + Math.sin(f / 30) * 2})`}>
        <DoiHeo x={0} y={0} s={2.1} />
      </g>
      <Glow x={560} y={1300} r={420} k={0.25} />
    </g>
  );
};

/* hòm gỗ mở: giấy bán nhà ố vàng điểm chỉ, ảnh đen trắng người đàn ông mặc áo hầu, khăn đầu rìu */
const AnhOngNgoai: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#1A120C" />
      <Glow x={540} y={900} r={560} k={0.45} />
      {/* hòm gỗ */}
      <rect x={60} y={700} width={960} height={1000} fill="#5A3A22" stroke={LINE} strokeWidth={8} />
      <rect x={100} y={740} width={880} height={920} fill="#2A1A10" />
      <path d="M60 700 L120 420 L960 420 L1020 700Z" fill="#6A4428" stroke={LINE} strokeWidth={8} />
      {/* vải gói, giấy tờ */}
      <path d="M140 1300 Q540 1200 940 1320 L940 1640 L140 1640Z" fill="#7A5A8A" opacity={0.7} />
      {/* giấy bán nhà */}
      <g transform="rotate(-5 360 1180)">
        <rect x={140} y={900} width={460} height={600} fill="#E0CC9A" stroke="#8A7A5A" strokeWidth={4} />
        <text x={370} y={980} textAnchor="middle" fontSize={40} fontWeight={800} fill="#3A2A1A" fontFamily="serif">
          GIẤY BÁN NHÀ
        </text>
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={170} y1={1030 + i * 44} x2={570} y2={1030 + i * 44} stroke="#6A5A4A" strokeWidth={3} opacity={0.6} />)}
        <ellipse cx={500} cy={1430} rx={26} ry={34} fill="#C02020" opacity={0.75} />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={500} cy={1430} rx={8 + i * 7} ry={11 + i * 9} fill="none" stroke="#8A1010" strokeWidth={2} opacity={0.6} />)}
        <ellipse cx={240} cy={1250} rx={90} ry={60} fill="#B8A070" opacity={0.4} />
      </g>
      {/* ảnh đen trắng */}
      <g transform={`rotate(${6 + Math.sin(f / 40)} 760 1050)`}>
        <rect x={580} y={780} width={360} height={480} fill="#F0ECE0" stroke="#8A8A80" strokeWidth={4} />
        <rect x={610} y={810} width={300} height={380} fill="#8A8A84" />
        <path d="M640 1190 Q660 1020 760 1000 Q860 1020 880 1190Z" fill="#4A4A48" />
        <path d="M700 1010 L760 1100 L820 1010" stroke="#C8C8C0" strokeWidth={6} fill="none" />
        <circle cx={760} cy={940} r={56} fill="#C8C4B8" />
        <circle cx={742} cy={936} r={5} fill="#2A2A2A" />
        <circle cx={778} cy={936} r={5} fill="#2A2A2A" />
        <path d="M746 966 Q760 972 774 966" stroke="#2A2A2A" strokeWidth={4} fill="none" />
        <path d="M700 910 Q760 870 820 910 L818 930 Q760 896 702 930Z" fill="#3A3A38" />
        <path d="M750 896 Q736 840 770 820 Q790 846 776 894Z" fill="#5A5A56" />
        <path d="M640 1060 L880 1080" stroke="#6A6A66" strokeWidth={14} />
        <rect x={610} y={810} width={300} height={380} fill="#E8D8B0" opacity={0.25} />
      </g>
    </g>
  );
};

/* tờ giấy bán nhà, ngón tay già chỉ vào dòng người làm chứng: Khang */
const GiayKhang: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [10, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#2A0A0A" />
      <Glow x={540} y={900} r={620} k={0.5} />
      <g transform="rotate(-3 540 960)">
        <rect x={110} y={300} width={860} height={1320} fill="#E0CC9A" stroke="#8A7A5A" strokeWidth={5} />
        <ellipse cx={300} cy={600} rx={160} ry={90} fill="#B8A070" opacity={0.35} />
        <ellipse cx={820} cy={1400} rx={140} ry={80} fill="#B8A070" opacity={0.35} />
        <text x={540} y={430} textAnchor="middle" fontSize={64} fontWeight={800} fill="#3A2A1A" fontFamily="serif">
          GIẤY BÁN NHÀ
        </text>
        {[
          "Người bán: Nguyễn Văn Thuận",
          "Nhà ba gian, bãi sông Đáy",
          "Bán đứt cho chủ mới",
          "để làm lễ mở phủ",
        ].map((s, i) => (
          <text key={s} x={170} y={560 + i * 90} fontSize={46} fill="#2A2A4A" fontFamily="serif" fontStyle="italic">
            {s}
          </text>
        ))}
        <text x={170} y={1080} fontSize={46} fill="#2A2A4A" fontFamily="serif" fontStyle="italic">
          Người làm chứng:
        </text>
        <text x={560} y={1084} fontSize={84} fontWeight={800} fill="#1A1A3A" fontFamily="serif" fontStyle="italic">
          Khang
        </text>
        <ellipse cx={680} cy={1056} rx={200} ry={80} fill="none" stroke="#C02020" strokeWidth={8} opacity={t} strokeDasharray="1300" strokeDashoffset={1300 * (1 - t)} />
        <ellipse cx={300} cy={1340} rx={36} ry={46} fill="#C02020" opacity={0.7} />
        <text x={300} y={1450} textAnchor="middle" fontSize={34} fill="#3A2A1A" fontFamily="serif">
          điểm chỉ
        </text>
      </g>
      {/* ngón tay già chỉ */}
      <path d={`M1140 ${1500 - t * 220} Q960 ${1360 - t * 220} 880 ${1200 - t * 160} L930 ${1170 - t * 160} Q1010 ${1300 - t * 220} 1140 ${1380 - t * 220}Z`} fill="#C8A080" stroke={LINE} strokeWidth={6} />
    </g>
  );
};

const CauBeGan: React.FC = () => (
  <g>
    <NenCan c="#0C2014" />
    <Glow x={540} y={1100} r={760} k={0.3} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${200 + i * 340} 0 L${280 + i * 300} 1920`} stroke="#3A1010" strokeWidth={30} opacity={0.4} />)}
    <CauBe x={540} y={2380} s={2.15} pose="dung" />
  </g>
);

/* tay mẹ đặt đôi hèo cũ vào tay con */
const TraoHeo: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [5, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#3A1A10" />
      <Glow x={540} y={960} r={620} k={0.55} />
      <rect x={0} y={1300} width={W} height={620} fill="#C89A5A" opacity={0.5} />
      {/* hai bàn tay con ngửa (dưới) */}
      <path d="M-40 1320 Q300 1260 500 1220 L540 1330 Q300 1400 -40 1460Z" fill="#F2D0B8" stroke={LINE} strokeWidth={6} />
      <ellipse cx={600} cy={1260} rx={150} ry={80} fill="#F2D0B8" stroke={LINE} strokeWidth={6} />
      {/* đôi hèo cũ hạ xuống */}
      <g transform={`translate(600 ${900 + t * 330}) rotate(${-10 + t * 10})`}>
        <DoiHeo x={0} y={0} s={2} cu />
      </g>
      {/* hai bàn tay mẹ (trên) */}
      <path d={`M1120 ${560 + t * 300} Q900 ${640 + t * 300} 760 ${820 + t * 300} L820 ${880 + t * 300} Q960 ${740 + t * 300} 1120 ${720 + t * 300}Z`} fill="#E0B898" stroke={LINE} strokeWidth={6} />
      <path d={`M-40 ${600 + t * 300} Q200 ${660 + t * 300} 400 ${840 + t * 300} L350 ${900 + t * 300} Q180 ${760 + t * 300} -40 ${760 + t * 300}Z`} fill="#E0B898" stroke={LINE} strokeWidth={6} />
    </g>
  );
};

/* hai đôi hèo trên ban Cậu: lech (đôi cũ đặt lệch, đêm rằm) / ngay (sáng ra nằm ngay ngắn sát nhau) */
const HaiDoiHeo: React.FC<{ ngay?: boolean }> = ({ ngay }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c={ngay ? "#6A4A30" : "#1A100A"} />
      {/* khám Cậu xanh phía sau */}
      <rect x={260} y={160} width={560} height={720} fill="#2E6A36" stroke={VANG} strokeWidth={8} />
      <text x={540} y={560} textAnchor="middle" fontSize={130} fontWeight={800} fill={VANG} fontFamily="serif">
        CẬU
      </text>
      <GoBan y={1000} c="#7A4A24" />
      {/* bát hương, nến */}
      <path d="M440 1100 L640 1100 L610 980 L470 980Z" fill="#8A6A4A" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2].map((i) => <line key={i} x1={510 + i * 30} y1={980} x2={510 + i * 30 + Math.sin(f / 12 + i) * 10} y2={720} stroke="#D8C8A8" strokeWidth={4} opacity={0.6} />)}
      <Nen x={160} y={1100} s={1.6} />
      <Nen x={920} y={1100} s={1.6} i={2} />
      {!ngay && <rect width={W} height={H} fill="#06040C" opacity={0.25} />}
      <Glow x={160} y={820} r={420} k={ngay ? 0.3 : 0.7} />
      <Glow x={920} y={820} r={420} k={ngay ? 0.3 : 0.7} />
      {ngay && <path d="M0 200 L1080 1000 L1080 1400 L0 600Z" fill="#FFF4D0" opacity={0.18} />}
      {/* hai đôi hèo */}
      <DoiHeo x={540} y={1300} s={2.6} />
      {ngay ? <DoiHeo x={540} y={1420} s={2.5} cu /> : <DoiHeo x={600} y={1460} s={2.5} cu lech />}
    </g>
  );
};

const CLOSEUP_CBE_LIST: Record<string, [string, React.FC]> = {
  soVaoTrap: ["cuốn sổ đỏ rời tay người đàn bà, rơi vào lòng cái tráp sơn son khóa con dơi; tay già đeo nhẫn vàng đỡ", SoVaoTrap],
  tranhXe: ["tờ tranh trẻ con vẽ quả đồi và cậu bé áo xanh, hai bàn tay người lớn xé đôi", TranhXe],
  heoBanHoc: ["bàn học buổi sáng, đôi hèo đỏ tróc sơn nằm sẵn trên vở", HeoBanHoc],
  anhOngNgoai: ["hòm gỗ mở: giấy bán nhà ố vàng có điểm chỉ, ảnh đen trắng người đàn ông áo hầu khăn đầu rìu", AnhOngNgoai],
  giayKhang: ["giấy bán nhà cũ, ngón tay già chỉ dòng 'Người làm chứng: Khang', vòng đỏ", GiayKhang],
  cauBeGan: ["cận Cậu Bé Đồi Ngang: mặt tròn, khăn đầu rìu xanh, áo cánh xanh lá, đôi hèo chéo", CauBeGan],
  traoHeo: ["tay mẹ đặt đôi hèo cũ vào hai bàn tay con", TraoHeo],
  haiHeoLech: ["ban Cậu đêm rằm: đôi hèo đỏ của đền và đôi hèo cũ đặt lệch", () => <HaiDoiHeo />],
  haiHeoNgay: ["ban Cậu sáng ra: hai đôi hèo nằm ngay ngắn sát nhau", () => <HaiDoiHeo ngay />],
};
export const CLOSEUP_CBE = Object.keys(CLOSEUP_CBE_LIST);
export const CLOSEUP_CBE_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_CBE_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCBE: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_CBE_LIST[item]?.[1];
  return C ? <C /> : null;
};
