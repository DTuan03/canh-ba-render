import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";
import { MauLieuHanh } from "./SceneryLieuHanh";

/* "Tôi bán điện thờ của mẹ" (nhân quả báo ứng, đề E · Mẫu Liễu Hạnh): Ý Yên, Nam Định, 1992 → 2008, kể lại 2026.
 * Gian điện tư gia của mẹ (đủ đồ năm 1992 / trống sau khi bán / ánh đỏ Mẫu hiện), sân cổng nhà Lâm (đám tang, xe thồ buộc ngai,
 * xe máy buộc ti vi), gian nhà ở (mẹ ốm, đêm đèn tuýp, nhà trống), làng chiêm trũng (ngày, sáng sương, rước), hiên nhà bà Tuyết,
 * xưởng hàn Hà Nội, kho đồ thờ cũ và cửa hàng đồ thờ, đền Mẫu nhỏ làng bên, và các cận cảnh.
 * Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ. Mẫu dùng lại MauLieuHanh (luật 2B-2, có nguồn). */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GOLD = "#E3B23C";
const GOLD_D = "#B8862A";
const DO = "#B8241E";
const DO_D = "#7E1612";
const XANH = "#3E7A4E";
const TRANG = "#EDEFF2";

/* ---------- đồ dùng chung ---------- */

/** Pho tượng Mẫu ngồi (tượng gỗ sơn son thếp vàng): (x, y) = giữa đáy bệ. c = màu áo (đỏ / xanh / trắng). */
export const Tuong: React.FC<{ x: number; y: number; s?: number; c?: string; dust?: boolean }> = ({ x, y, s = 1, c = DO, dust }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* bệ */}
    <path d="M-80 0 L80 0 L70 -26 L-70 -26Z" fill={GOLD_D} stroke={LINE} strokeWidth={3} />
    <rect x={-66} y={-34} width={132} height={10} fill={GOLD} stroke={LINE} strokeWidth={2} />
    {/* vạt áo ngồi */}
    <path d="M-72 -34 Q-74 -80 -48 -104 L48 -104 Q74 -80 72 -34Z" fill={c} stroke={LINE} strokeWidth={3} />
    <path d="M-72 -36 Q0 -26 72 -36" stroke={GOLD} strokeWidth={5} fill="none" />
    {/* thân */}
    <path d="M-34 -176 Q-52 -140 -54 -104 L54 -104 Q52 -140 34 -176 Q0 -184 -34 -176Z" fill={c} stroke={LINE} strokeWidth={3} />
    <path d="M-26 -178 L0 -136 L26 -178" stroke={GOLD} strokeWidth={6} fill="none" />
    <path d="M-30 -176 Q-6 -140 40 -106" stroke={GOLD} strokeWidth={7} fill="none" opacity={0.9} />
    {/* tay bắt ấn trên gối */}
    <ellipse cx={-30} cy={-102} rx={13} ry={9} fill="#F3DCC8" stroke={LINE} strokeWidth={2} />
    <ellipse cx={30} cy={-102} rx={13} ry={9} fill="#F3DCC8" stroke={LINE} strokeWidth={2} />
    {/* mặt */}
    <rect x={-8} y={-192} width={16} height={16} fill="#F3DCC8" stroke={LINE} strokeWidth={2} />
    <ellipse cx={0} cy={-214} rx={24} ry={28} fill="#F6E3D2" stroke={LINE} strokeWidth={3} />
    <path d="M-12 -214 q5 3 9 0 M3 -214 q5 3 9 0" stroke={LINE} strokeWidth={2.2} fill="none" />
    <path d="M-5 -198 q5 3 10 0" stroke="#C0453A" strokeWidth={2.4} fill="none" />
    {/* mũ vàng: ngọn lửa giữa, hai cánh */}
    <path d="M-30 -232 Q-30 -258 0 -262 Q30 -258 30 -232Z" fill={GOLD} stroke={LINE} strokeWidth={3} />
    <path d="M-8 -260 Q0 -290 8 -260Z" fill={GOLD} stroke={LINE} strokeWidth={2} />
    <path d="M-30 -246 L-52 -258 L-40 -236Z M30 -246 L52 -258 L40 -236Z" fill={GOLD} stroke={LINE} strokeWidth={2} />
    <path d="M-28 -232 L-30 -200 M28 -232 L30 -200" stroke={GOLD} strokeWidth={3} />
    {dust && <rect x={-80} y={-290} width={160} height={290} fill="#9A9488" opacity={0.28} />}
  </g>
);

/** Cái ngai thờ sơn son thếp vàng (nhìn chính diện): (x, y) = giữa chân ngai. */
export const Ngai: React.FC<{ x: number; y: number; s?: number; dust?: boolean; tilt?: number }> = ({ x, y, s = 1, dust, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    {/* chân */}
    <path d="M-70 0 L-62 -60 M70 0 L62 -60" stroke={GOLD_D} strokeWidth={12} />
    <path d="M-78 0 L-56 0 M56 0 L78 0" stroke={LINE} strokeWidth={4} />
    {/* mặt ngồi + đệm đỏ */}
    <rect x={-80} y={-84} width={160} height={28} fill={DO} stroke={LINE} strokeWidth={3} />
    <rect x={-84} y={-60} width={168} height={14} fill={GOLD} stroke={LINE} strokeWidth={3} />
    {/* tay ngai: đầu rồng cuộn */}
    {[-1, 1].map((k) => (
      <g key={k}>
        <path d={`M${k * 80} -84 L${k * 80} -150 Q${k * 106} -170 ${k * 96} -190 Q${k * 70} -196 ${k * 72} -170`} stroke={GOLD} strokeWidth={14} fill="none" strokeLinecap="round" />
        <circle cx={k * 94} cy={-186} r={10} fill={GOLD} stroke={LINE} strokeWidth={2} />
      </g>
    ))}
    {/* lưng ngai chạm hoa văn, đỉnh cong */}
    <path d="M-64 -84 L-64 -250 Q-70 -290 -30 -300 Q0 -326 30 -300 Q70 -290 64 -250 L64 -84Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
    <path d="M-48 -100 L-48 -244 Q0 -280 48 -244 L48 -100Z" fill={DO} stroke={LINE} strokeWidth={3} />
    <circle cx={0} cy={-180} r={30} fill="none" stroke={GOLD} strokeWidth={5} />
    <path d="M-20 -180 Q0 -206 20 -180 Q0 -154 -20 -180Z" fill={GOLD} />
    {[-30, 30].map((dx) => <path key={dx} d={`M${dx} -130 q-10 -14 0 -26 q10 12 0 26Z`} fill={GOLD} />)}
    {dust && <rect x={-110} y={-330} width={220} height={330} fill="#9A9488" opacity={0.3} />}
  </g>
);

/** Bát hương sứ, ba chân hương (lit: hương đang cháy, có khói). */
const BatHuong: React.FC<{ x: number; y: number; s?: number; lit?: boolean; tan?: boolean }> = ({ x, y, s = 1, lit, tan }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-14, 0, 14].map((dx, k) => (
        <g key={dx}>
          <line x1={dx} y1={-40} x2={dx + (k - 1) * 3} y2={tan ? -66 : -120} stroke={tan ? "#8A3A2A" : "#B03A2A"} strokeWidth={4} />
          {lit && <circle cx={dx + (k - 1) * 3} cy={-122} r={4} fill="#FF7A3A" />}
          {lit && <path d={`M${dx + (k - 1) * 3} -126 q${8 + Math.sin(f / 14 + k) * 8} -50 -4 -110 q-12 -50 ${6 + Math.sin(f / 18 + k) * 8} -110`} stroke="#EEE" strokeWidth={4} fill="none" opacity={0.4} />}
        </g>
      ))}
      <path d="M-56 -44 Q-56 10 0 12 Q56 10 56 -44Z" fill="#E8E0CC" stroke={LINE} strokeWidth={3} />
      <ellipse cx={0} cy={-44} rx={56} ry={12} fill="#D8CCB0" stroke={LINE} strokeWidth={3} />
      <ellipse cx={0} cy={-44} rx={46} ry={8} fill="#A8987A" />
      <path d="M-40 -20 q20 10 40 0 q20 -10 40 0" stroke="#4A6AA8" strokeWidth={3} fill="none" />
    </g>
  );
};

/** Đèn dầu lạc nhỏ trên ban. */
const DenDau: React.FC<{ x: number; y: number; s?: number; lit?: boolean }> = ({ x, y, s = 1, lit = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-22 0 L22 0 L14 -18 L-14 -18Z" fill={GOLD_D} stroke={LINE} strokeWidth={2} />
      <rect x={-4} y={-70} width={8} height={52} fill={GOLD} stroke={LINE} strokeWidth={2} />
      <path d="M-26 -70 Q0 -90 26 -70Z" fill={GOLD} stroke={LINE} strokeWidth={2} />
      {lit && <path d={`M0 -80 q${-6 + Math.sin(f / 4) * 3} -12 0 -28 q6 14 0 28Z`} fill="#FFC860" />}
    </g>
  );
};

/** Cái khánh đồng nhỏ treo dây đỏ (swing: đung đưa). */
const Khanh: React.FC<{ x: number; y: number; s?: number; swing?: number }> = ({ x, y, s = 1, swing = 0 }) => {
  const f = useCurrentFrame();
  const r = swing ? Math.sin(f / 9) * swing : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 L-40 80 M0 0 L40 80" stroke={DO} strokeWidth={4} />
      <path d="M-80 90 Q0 60 80 90 L70 120 Q0 100 -70 120Z" fill="#C89A3A" stroke={LINE} strokeWidth={3} />
      <path d="M-60 98 Q0 82 60 98" stroke="#F0D080" strokeWidth={3} fill="none" opacity={0.8} />
      <circle cx={0} cy={96} r={6} fill="#8A6A2A" />
    </g>
  );
};

/** Hương thắp (đứng riêng). */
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

/** Khói trầm mỏng lơ lửng. */
const KhoiTram: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.35 * k}>
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${x + i * 40} ${y} q${40 + Math.sin(f / 20 + i) * 30} -120 ${-20} -240 q${-50 + Math.sin(f / 24 + i) * 30} -120 ${30} -260`}
          stroke="#E8E4F0"
          strokeWidth={10 - i * 2}
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
};

/** Xe máy (Dream / Wave) nhìn nghiêng; load: "thong" (thùng gỗ thồ, ngai, bao tải) · "tivi" (ti vi, tủ lạnh) · "" */
const XeMay: React.FC<{ x: number; y: number; s?: number; load?: string; flip?: boolean; c?: string }> = ({ x, y, s = 1, load = "", flip, c = "#5A2A2A" }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-150, 150].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={-60} r={60} fill="#1A1A1E" stroke={LINE} strokeWidth={4} />
        <circle cx={cx} cy={-60} r={30} fill="#8A8A90" stroke={LINE} strokeWidth={3} />
      </g>
    ))}
    <path d="M-150 -60 L-60 -150 L80 -150 L150 -60" stroke="#3A3A40" strokeWidth={10} fill="none" />
    <path d="M-110 -140 Q-40 -210 60 -170 L90 -130 L-60 -120Z" fill={c} stroke={LINE} strokeWidth={4} />
    <path d="M-60 -175 Q20 -200 90 -178 L90 -160 L-60 -158Z" fill="#1E1A1A" stroke={LINE} strokeWidth={3} />
    <path d="M130 -150 L150 -240 L190 -250" stroke="#3A3A40" strokeWidth={8} fill="none" />
    <circle cx={168} cy={-210} r={16} fill="#F0E8C0" stroke={LINE} strokeWidth={3} />
    <rect x={-40} y={-110} width={70} height={36} fill="#8A8A90" stroke={LINE} strokeWidth={3} />
    {load === "thong" && (
      <g>
        <rect x={-200} y={-230} width={170} height={70} fill="#8A6A4A" stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((k) => <line key={k} x1={-200} y1={-214 + k * 22} x2={-30} y2={-214 + k * 22} stroke="#6A4A2A" strokeWidth={3} />)}
        <Ngai x={-110} y={-230} s={0.62} tilt={-6} />
        {/* bao tải quấn tượng */}
        <path d="M-210 -230 Q-240 -330 -190 -380 Q-140 -360 -150 -230Z" fill="#C8B488" stroke={LINE} strokeWidth={3} />
        <path d="M-30 -230 Q-20 -320 10 -350 Q50 -320 30 -230Z" fill="#C8B488" stroke={LINE} strokeWidth={3} />
        {[-200, -160, -10].map((dx) => <path key={dx} d={`M${dx - 20} ${-300} l50 20`} stroke="#9A8A60" strokeWidth={3} />)}
        <path d="M-230 -300 Q-110 -260 40 -300" stroke="#D2342A" strokeWidth={5} fill="none" />
        <path d="M-230 -260 Q-110 -220 40 -260" stroke="#D2342A" strokeWidth={5} fill="none" />
      </g>
    )}
    {load === "tivi" && (
      <g>
        <rect x={-220} y={-330} width={190} height={160} rx={10} fill="#2A2A30" stroke={LINE} strokeWidth={4} />
        <rect x={-206} y={-316} width={140} height={120} rx={14} fill="#4A5A6A" stroke={LINE} strokeWidth={3} />
        {[0, 1].map((k) => <circle key={k} cx={-50} cy={-300 + k * 30} r={7} fill="#8A8A90" />)}
        <rect x={-220} y={-170} width={190} height={10} fill="#3A3A40" />
        <path d="M-230 -250 L-20 -200 M-230 -200 L-20 -250" stroke="#D2342A" strokeWidth={5} />
      </g>
    )}
  </g>
);

/** Nền cận cảnh (gradient tròn). */
const NenCan: React.FC<{ c: string }> = ({ c }) => (
  <>
    <defs>
      <radialGradient id={`cgdt${c.slice(1)}`} cx="50%" cy="50%" r="62%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#cgdt${c.slice(1)})`} />
  </>
);

/* ---------- GIAN ĐIỆN của mẹ (gian bên nhà ba gian): ban Công Đồng giữa, khám ba pho Tam tòa (áo đỏ giữa), ngai, bát hương,
 * đôi đèn dầu lạc, mâm bồng, hai ban nhỏ hai bên, hoành phi, khánh treo trái, hòm khăn áo dưới nền phải, song cửa trái.
 * (đứng trong gian: y≈1760 size 620; ngồi/quỳ chiếu: sit/kneel y≈1720; ở cửa bên phải: x≈0.82)
 * variants: (mặc định = đủ đồ, đèn dầu ấm) · day (ban ngày) · evening (nắng chiều đỏ hắt vào) · night lamp (đêm, đèn dầu, mẹ thắp hương)
 *           empty (đã bán: vệt sơn chỗ khám, chỉ còn bát hương) · empty night (trăng qua song) · torch (đèn pin) · empty day
 *           glow / vat / mau / fade (Mẫu hiện, chỉ trên gian trống) · khac (điện nhà bà đồng Thái Bình, hòm áo mở) ---------- */
export const DienTho: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const empty = has("empty") || has("glow") || has("vat") || has("mau") || has("fade");
  const khac = has("khac");
  // bán dần (bản 2): bHom = hòm áo + khánh đã đi · bNgai = thêm ngai, đôi đèn, mâm bồng đã đi (tượng còn)
  const noNgai = has("bNgai");
  const noHom = has("bHom") || noNgai;
  const day = has("day");
  const evening = has("evening");
  const torch = has("torch");
  const red = has("glow") || has("vat") || has("mau");
  const fade = has("fade") ? interpolate(f, [0, 80], [1, 0], { extrapolateRight: "clamp" }) : 1;
  const grow = has("glow") ? interpolate(f, [0, 70], [0.15, 1], { extrapolateRight: "clamp" }) : 1;
  const dark = empty && !day; // gian trống ban đêm
  const wall = khac ? "#9AA6A0" : dark ? "#2A2A3A" : evening ? "#C88A5A" : day ? "#D8C49A" : "#8A5A3A";
  const wallD = khac ? "#7A8680" : dark ? "#1E1E2C" : evening ? "#A86A44" : day ? "#BFA676" : "#6A4028";
  return (
    <g>
      <defs>
        <linearGradient id="dtWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={wallD} />
          <stop offset="100%" stopColor={wall} />
        </linearGradient>
        <linearGradient id="dtFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dark ? "#2A2228" : "#7A4A32"} />
          <stop offset="100%" stopColor={dark ? "#141018" : "#4A2A1E"} />
        </linearGradient>
        <radialGradient id="dtRed" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="#FFB070" stopOpacity={0.8} />
          <stop offset="45%" stopColor="#E0502C" stopOpacity={0.38} />
          <stop offset="100%" stopColor="#B02010" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#dtWall)" />
      {/* xà ngang, kèo gỗ */}
      <rect x={0} y={0} width={W} height={70} fill={dark ? "#1A1416" : "#3A2418"} />
      {[120, 540, 960].map((x) => <rect key={x} x={x - 14} y={0} width={28} height={120} fill={dark ? "#1A1416" : "#4A2E1E"} stroke={LINE} strokeWidth={3} />)}
      {/* song cửa sổ trái, ánh trăng / nắng */}
      <g transform="translate(110 620)">
        <rect x={-80} y={-160} width={160} height={320} fill={dark ? "#1A2A48" : evening ? "#F0A860" : "#C8D8E0"} stroke={LINE} strokeWidth={6} />
        {[-48, -16, 16, 48].map((x) => <rect key={x} x={x - 6} y={-160} width={12} height={320} fill="#4A2E1E" />)}
      </g>
      {dark && !red && <path d="M40 460 L190 460 L640 1900 L80 1900Z" fill="#B4C8FF" opacity={0.1 + Math.sin(f / 40) * 0.02} />}
      {evening && <path d="M30 460 L200 460 L900 1900 L200 1900Z" fill="#FF9A4A" opacity={0.18} />}
      {day && !dark && <path d="M30 460 L200 460 L760 1900 L140 1900Z" fill="#FFF4D8" opacity={0.15} />}

      {/* hoành phi (đủ đồ) hoặc vệt sơn còn lại */}
      {!empty ? (
        <g transform="translate(540 300)">
          <rect x={-260} y={-70} width={520} height={130} rx={10} fill={khac ? "#2A4A3A" : DO} stroke={LINE} strokeWidth={5} />
          <rect x={-244} y={-56} width={488} height={102} rx={6} fill="none" stroke={GOLD} strokeWidth={5} />
          {[-150, -50, 50, 150].map((dx) => (
            <g key={dx} transform={`translate(${dx} -6)`}>
              <circle r={26} fill="none" stroke={GOLD} strokeWidth={5} />
              <path d="M-14 0 Q0 -22 14 0 Q0 22 -14 0Z" fill={GOLD} />
            </g>
          ))}
        </g>
      ) : (
        <rect x={280} y={230} width={520} height={130} rx={10} fill="#000" opacity={dark ? 0.18 : 0.1} />
      )}

      {/* khám thờ, cửa võng, ba pho Tam tòa */}
      {!empty ? (
        <g>
          <rect x={260} y={420} width={560} height={500} fill={DO_D} stroke={LINE} strokeWidth={6} />
          <rect x={280} y={440} width={520} height={460} fill="#5A0E0C" />
          {/* bậc ba tầng */}
          <rect x={290} y={860} width={500} height={40} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
          <rect x={440} y={820} width={200} height={40} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
          <Tuong x={380} y={862} s={0.95} c={khac ? "#E3B23C" : XANH} />
          <Tuong x={700} y={862} s={0.95} c={TRANG} />
          <Tuong x={540} y={822} s={1.12} c={DO} />
          {!dark && <Glow x={540} y={680} r={360} k={0.6} />}
          {/* cửa võng chạm vàng */}
          <path d="M260 420 L820 420 L820 520 Q680 470 540 560 Q400 470 260 520Z" fill={GOLD} stroke={LINE} strokeWidth={5} />
          {[330, 430, 650, 750].map((x) => (
            <g key={x} transform={`translate(${x} 470)`}>
              <path d="M-26 0 Q0 -30 26 0 Q0 30 -26 0Z" fill={GOLD_D} />
              <circle r={8} fill={DO} />
            </g>
          ))}
          <path d="M260 420 L260 920 M820 420 L820 920" stroke={GOLD} strokeWidth={14} />
          {/* rèm đỏ buộc hai bên */}
          <path d="M270 440 Q250 640 300 900 L320 900 Q290 640 330 440Z" fill="#C8302A" stroke={LINE} strokeWidth={3} />
          <path d="M810 440 Q830 640 780 900 L760 900 Q790 640 750 440Z" fill="#C8302A" stroke={LINE} strokeWidth={3} />
        </g>
      ) : (
        <g>
          {/* vệt sơn sáng hình cái khám đã gỡ, lỗ đinh */}
          <rect x={260} y={420} width={560} height={500} fill={dark ? "#3A3A4C" : "#E8D8B0"} opacity={dark ? 0.6 : 0.55} />
          {[[280, 440], [800, 440], [280, 900], [800, 900], [540, 430]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#1A1410" />)}
        </g>
      )}

      {/* ban Công Đồng */}
      <g>
        <rect x={210} y={1030} width={660} height={30} fill={dark ? "#3A2420" : "#6A3A22"} stroke={LINE} strokeWidth={4} />
        {!empty ? (
          <g>
            <rect x={200} y={1060} width={680} height={300} fill={khac ? "#C8B040" : DO} stroke={LINE} strokeWidth={5} />
            <rect x={200} y={1060} width={680} height={36} fill={GOLD} stroke={LINE} strokeWidth={3} />
            {[300, 440, 640, 780].map((x) => (
              <g key={x} transform={`translate(${x} 1220)`}>
                <circle r={40} fill="none" stroke={GOLD} strokeWidth={5} />
                <path d="M-24 0 Q0 -34 24 0 Q0 34 -24 0Z" fill={GOLD} />
              </g>
            ))}
            <rect x={200} y={1330} width={680} height={30} fill={GOLD} stroke={LINE} strokeWidth={3} />
          </g>
        ) : (
          <g>
            <rect x={220} y={1060} width={640} height={300} fill={dark ? "#2A1C1A" : "#5A3420"} stroke={LINE} strokeWidth={5} />
            {[0, 1, 2, 3].map((k) => <line key={k} x1={220} y1={1110 + k * 60} x2={860} y2={1110 + k * 60} stroke={dark ? "#1A1210" : "#4A2818"} strokeWidth={3} />)}
          </g>
        )}
        {/* ngai + bát hương + đèn, mâm bồng */}
        {!empty && !noNgai && <Ngai x={540} y={1030} s={0.7} />}
        <BatHuong x={empty ? 540 : 540} y={empty ? 1030 : 1040} s={empty ? 1.1 : 0.9} lit={!empty || torch || has("lit")} tan={empty && !torch && !has("lit")} />
        {!empty && !noNgai && (
          <g>
            <DenDau x={330} y={1030} lit />
            <DenDau x={750} y={1030} lit />
            {[[270, 1030], [810, 1030]].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <path d="M-40 0 L40 0 L30 -20 L-30 -20Z" fill={GOLD_D} stroke={LINE} strokeWidth={2} />
                <ellipse cx={0} cy={-24} rx={46} ry={10} fill={GOLD} stroke={LINE} strokeWidth={2} />
                {[[-20, -44, "#E8A030"], [8, -48, "#C83A2A"], [26, -36, "#7AA03A"], [-4, -64, "#E8C040"]].map(([cx, cy, c], k) => <circle key={k} cx={cx as number} cy={cy as number} r={16} fill={c as string} stroke={LINE} strokeWidth={2} />)}
              </g>
            ))}
            <Glow x={330} y={960} r={240} k={0.8} />
            <Glow x={750} y={960} r={240} k={0.8} />
          </g>
        )}
      </g>

      {/* hai ban nhỏ hai bên */}
      {[[60, 1200], [1020, 1200]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 90} y={y} width={180} height={190} fill={empty ? (dark ? "#2A1C1A" : "#5A3420") : DO} stroke={LINE} strokeWidth={4} />
          <rect x={x - 100} y={y - 16} width={200} height={20} fill={dark ? "#3A2420" : "#6A3A22"} stroke={LINE} strokeWidth={3} />
          {!empty && <BatHuong x={x} y={y - 16} s={0.6} lit />}
          {!empty && <rect x={x - 50} y={y - 220} width={100} height={150} fill={i ? "#4A6A3A" : "#3A3A6A"} stroke={GOLD} strokeWidth={5} />}
        </g>
      ))}

      {/* khánh treo trái (đủ đồ) / móc với sợi dây đứt (trống) */}
      <line x1={210} y1={70} x2={210} y2={empty || noHom ? 260 : 760} stroke={DO} strokeWidth={4} />
      {!empty && !noHom && <Khanh x={210} y={760} s={0.8} swing={has("night") ? 4 : 1.5} />}
      {(empty || noHom) && <path d="M210 260 l-6 16 M210 260 l6 18" stroke={DO} strokeWidth={4} />}

      {/* nền gạch, chiếu */}
      <rect x={0} y={1390} width={W} height={530} fill="url(#dtFloor)" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1420 + i * i * 9} x2={W} y2={1420 + i * i * 9} stroke="#1A0E0C" strokeWidth={3} opacity={0.5} />)}
      {Array.from({ length: 12 }).map((_, i) => <line key={`v${i}`} x1={300 + i * 44} y1={1390} x2={-260 + i * 150} y2={H} stroke="#1A0E0C" strokeWidth={3} opacity={0.4} />)}
      {!empty && (
        <g>
          <path d="M260 1480 L820 1480 L920 1880 L160 1880Z" fill="#C8A060" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={280 + i * 44} y1={1484} x2={180 + i * 57} y2={1876} stroke="#9A7A40" strokeWidth={2} />)}
          <path d="M260 1480 L820 1480" stroke={DO} strokeWidth={10} />
        </g>
      )}

      {/* hòm gỗ khăn áo (đủ đồ, góc phải) */}
      {!empty && !khac && !noHom && (
        <g transform="translate(930 1560)">
          <rect x={-120} y={-90} width={240} height={150} fill="#6A3A22" stroke={LINE} strokeWidth={5} />
          <rect x={-128} y={-104} width={256} height={26} fill="#7A4A2A" stroke={LINE} strokeWidth={4} />
          <rect x={-14} y={-70} width={28} height={30} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
          {[-80, 80].map((dx) => <path key={dx} d={`M${dx - 20} -30 q20 -16 40 0`} stroke={GOLD} strokeWidth={4} fill="none" />)}
        </g>
      )}
      {/* điện bà đồng Thái Bình: hòm áo mở trước mặt */}
      {khac && (
        <g transform="translate(540 1640)">
          <rect x={-200} y={-80} width={400} height={170} fill="#6A3A22" stroke={LINE} strokeWidth={5} />
          <path d="M-210 -80 L-180 -240 L180 -240 L210 -80Z" fill="#7A4A2A" stroke={LINE} strokeWidth={4} />
          {[DO, XANH, TRANG, GOLD, "#6A4AA8"].map((c, k) => (
            <path key={k} d={`M${-180 + k * 72} -80 Q${-150 + k * 72} -130 ${-110 + k * 72} -80`} fill={c} stroke={LINE} strokeWidth={3} />
          ))}
          {Array.from({ length: 10 }).map((_, k) => <circle key={k} cx={-170 + k * 38} cy={-96 + (k % 2) * 6} r={3} fill="#FFF2B0" opacity={0.5 + Math.sin(f / 5 + k) * 0.4} />)}
        </g>
      )}

      {/* hương khói / trầm */}
      {!empty && <KhoiTram x={520} y={900} k={day ? 0.7 : 1} />}
      {(torch || has("lit")) && <KhoiTram x={520} y={940} k={0.9} />}
      {!empty && !day && !evening && <rect width={W} height={H} fill="#1A0804" opacity={has("night") ? 0.3 : 0.12} />}

      {/* đèn pin: luồng sáng từ cửa phải */}
      {torch && (
        <g>
          <path d="M1080 1500 L1080 1640 L520 1120 L560 960Z" fill="#FFF8D8" opacity={0.22} />
          <ellipse cx={540} cy={1040} rx={170} ry={140} fill="#FFF8D8" opacity={0.16} />
        </g>
      )}

      {/* ánh đỏ Mẫu: từ chỗ xưa đặt ngai chảy xuống nền */}
      {red && (
        <g opacity={fade}>
          <ellipse cx={540} cy={900} rx={420 * grow} ry={520 * grow} fill="url(#dtRed)" style={{ mixBlendMode: "screen" }} />
          <path d={`M300 1390 L780 1390 L${780 + 360 * grow} ${1390 + 530 * grow} L${300 - 360 * grow} ${1390 + 530 * grow}Z`} fill="url(#dtRed)" style={{ mixBlendMode: "screen" }} />
          <Glow x={540} y={1000} r={520} k={0.9 * grow} />
        </g>
      )}
      {has("vat") && (
        <g transform={`translate(${interpolate(f, [0, 120], [700, 560], { extrapolateRight: "clamp" })} 1030)`}>
          <path d="M-220 0 Q-170 -190 -30 -250 L100 -250 Q170 -160 200 0 Q0 26 -220 0Z" fill="#C8302A" stroke={LINE} strokeWidth={4} />
          <path d="M-220 0 Q0 26 200 0" stroke={GOLD} strokeWidth={12} fill="none" />
          {[-120, -10, 90].map((cx, k) => (
            <path key={cx} d={`M${cx} ${-50 - k * 26} q-4 -22 16 -20 q8 -18 26 -4 q20 -6 20 14 q12 10 -4 16Z`} fill="none" stroke={GOLD} strokeWidth={4} />
          ))}
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={-180 + k * 90 + Math.sin(f / 6 + k) * 6} cy={-100 - (k % 2) * 50} r={4} fill="#FFF2B0" opacity={0.6 + Math.sin(f / 5 + k) * 0.4} />)}
        </g>
      )}
      {has("mau") && <MauLieuHanh x={540} y={1050} s={0.6} reach={false} />}
      {has("fade") && <rect width={W} height={H} fill="#C8D0E0" opacity={0.25 * (1 - fade)} />}
      {/* tiền cảnh: mép cột và rèm đỏ góc trên */}
      <rect x={1030} y={0} width={60} height={H} fill={dark ? "#140E10" : "#3A2016"} stroke={LINE} strokeWidth={4} />
      {!empty && <path d="M0 0 L220 0 Q150 60 120 200 Q60 120 0 160Z" fill="#9A2420" stroke={LINE} strokeWidth={4} />}
      {dark && <rect width={W} height={H} fill="#06081A" opacity={red ? 0.15 : 0.32} />}
    </g>
  );
};

/* ---------- SÂN CỔNG nhà Lâm (2006) nhìn từ hiên ra: sân gạch đỏ, cổng sắt hai cánh mở, tường rào, cây cau, chum, dây phơi,
 * ngõ và nhà đối diện. (ngoài/đúng cổng: x≈0.5 y≈1380 size 480; giữa sân: y≈1760 size 620; ngồi bậc thềm: sit x≈0.3 y≈1840)
 * variants: day (mặc định) · evening (chiều đỏ) · tang (rạp tang, khăn trắng, mâm) · thong (xe thồ buộc ngai, bao tải tượng)
 *           tivi (xe máy buộc ti vi, tủ lạnh) · gate (xe Wave dựng ở cổng) · night ---------- */
export const SanCong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ev = has("evening");
  return (
    <g>
      <defs>
        <linearGradient id="scSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={ev ? "#C8603A" : "#8AB4D8"} />
          <stop offset="100%" stopColor={ev ? "#F0B070" : "#E0ECEC"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#scSky)" />
      {/* nhà đối diện bên kia ngõ, mái ngói, tre */}
      {[[-40, 760, 360], [700, 780, 420]].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={300} fill={ev ? "#C89A70" : "#E0D2B0"} stroke={LINE} strokeWidth={4} />
          <path d={`M${x - 30} ${y} L${x + w / 2} ${y - 130} L${x + w + 30} ${y}Z`} fill="#8A3A2A" stroke={LINE} strokeWidth={4} />
          <rect x={x + w * 0.4} y={y + 120} width={70} height={180} fill="#4A3A2A" />
        </g>
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${330 + i * 40} 1060 q${-10 + Math.sin(f / 30 + i) * 8} -200 ${20} -360`} stroke="#4A6A3A" strokeWidth={10} fill="none" />
      ))}
      {/* ngõ */}
      <rect x={0} y={1060} width={W} height={120} fill={ev ? "#A88060" : "#B8A888"} />
      {/* tường rào gạch, cổng sắt mở */}
      <rect x={0} y={980} width={360} height={260} fill="#B85A3A" stroke={LINE} strokeWidth={4} />
      <rect x={720} y={980} width={360} height={260} fill="#B85A3A" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1010 + i * 40} x2={360} y2={1010 + i * 40} stroke="#8A3A22" strokeWidth={2} />)}
      {Array.from({ length: 6 }).map((_, i) => <line key={`r${i}`} x1={720} y1={1010 + i * 40} x2={W} y2={1010 + i * 40} stroke="#8A3A22" strokeWidth={2} />)}
      {[340, 720].map((x) => <rect key={x} x={x} y={900} width={40} height={340} fill="#C8C0B0" stroke={LINE} strokeWidth={4} />)}
      {/* cánh cổng sắt mở vào trong */}
      <path d="M380 940 L300 1000 L300 1290 L380 1240Z" fill="#3A5A7A" stroke={LINE} strokeWidth={4} />
      <path d="M720 940 L800 1000 L800 1290 L720 1240Z" fill="#3A5A7A" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${300 + k * 26} ${1000 - k * 20} L${300 + k * 26} ${1290 - k * 16}`} stroke="#2A3A4A" strokeWidth={4} />)}
      {/* cây cau phải, chum trái, dây phơi */}
      <path d="M940 1500 Q960 900 990 500" stroke="#8A7A5A" strokeWidth={24} fill="none" />
      {Array.from({ length: 7 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 1.1 + Math.PI * 0.95 + Math.sin(f / 40) * 0.05;
        return <path key={i} d={`M990 500 Q${990 + Math.cos(a) * 160} ${500 + Math.sin(a) * 60 - 60} ${990 + Math.cos(a) * 260} ${500 + Math.sin(a) * 140}`} stroke="#4A7A3A" strokeWidth={18} fill="none" />;
      })}
      <g transform="translate(110 1500)">
        <ellipse cx={0} cy={0} rx={90} ry={110} fill="#6A4A3A" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-100} rx={70} ry={18} fill="#3A2A22" stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-104} rx={60} ry={12} fill="#7AA0C0" opacity={0.7} />
      </g>
      <path d="M0 820 Q540 880 1080 800" stroke="#4A4A4A" strokeWidth={3} fill="none" />
      {[[200, 850, "#4A6AA8"], [420, 868, "#E8E0D0"], [640, 862, "#C8604A"]].map(([x, y, c], i) => (
        <path key={i} d={`M${x} ${y} l70 0 l${6 + Math.sin(f / 12 + i) * 4} 110 l-82 0Z`} fill={c as string} stroke={LINE} strokeWidth={3} />
      ))}
      {/* sân gạch đỏ phối cảnh */}
      <path d="M0 1240 L1080 1240 L1080 1920 L0 1920Z" fill={ev ? "#A8503A" : "#B8604A"} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={1260 + i * i * 9} x2={W} y2={1260 + i * i * 9} stroke="#8A3A2A" strokeWidth={3} opacity={0.6} />)}
      {Array.from({ length: 14 }).map((_, i) => <line key={`v${i}`} x1={230 + i * 50} y1={1240} x2={-460 + i * 150} y2={H} stroke="#8A3A2A" strokeWidth={3} opacity={0.5} />)}
      {/* đám tang */}
      {has("tang") && (
        <g>
          <path d="M-20 500 L1100 500 L1080 620 L0 620Z" fill="#3A6AA8" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 140} y={500} width={70} height={120} fill="#F4F0E8" opacity={0.85} />)}
          {[80, 1000].map((x) => <line key={x} x1={x} y1={620} x2={x} y2={1500} stroke="#9A9A9A" strokeWidth={10} />)}
          <g transform="translate(540 1300)">
            <rect x={-170} y={-40} width={340} height={120} fill="#F4F0E8" stroke={LINE} strokeWidth={4} />
            <rect x={-40} y={-190} width={80} height={110} fill="#F4F0E8" stroke={LINE} strokeWidth={3} />
            <rect x={-30} y={-180} width={60} height={86} fill="#6A6A6A" />
            <DenDau x={-120} y={-40} />
            <DenDau x={120} y={-40} />
            <Huong x={0} y={-40} n={3} s={0.8} />
          </g>
          <path d="M140 640 L140 900 M940 640 L940 900" stroke="#F4F0E8" strokeWidth={30} />
        </g>
      )}
      {(has("thong") || has("tivi") || has("gate")) && (
        <XeMay x={560} y={1290} s={has("gate") ? 0.75 : 0.9} load={has("thong") ? "thong" : has("tivi") ? "tivi" : ""} c={has("gate") ? "#2A4A8A" : "#5A2A2A"} />
      )}
      {has("tivi") && (
        <g>
          {/* tủ lạnh nhỏ dựng ở sân chờ buộc */}
          <rect x={760} y={1200} width={130} height={240} rx={10} fill="#ECEAE4" stroke={LINE} strokeWidth={4} />
          <line x1={760} y1={1290} x2={890} y2={1290} stroke={LINE} strokeWidth={3} />
          <rect x={870} y={1230} width={8} height={40} fill="#8A8A90" />
        </g>
      )}
      {/* tiền cảnh: cột hiên trái, mép mái, bậc thềm */}
      <rect x={-10} y={0} width={70} height={1920} fill="#5A3A28" stroke={LINE} strokeWidth={5} />
      <path d="M-20 0 L1100 0 L1100 90 Q540 150 -20 120Z" fill="#6A2E22" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 96} 100 q48 26 96 0`} stroke="#4A1E16" strokeWidth={6} fill="none" />)}
      <rect x={0} y={1860} width={W} height={60} fill="#8A8278" stroke={LINE} strokeWidth={4} />
      {ev && <rect width={W} height={H} fill="#FF7A3A" opacity={0.1} />}
    </g>
  );
};

/* ---------- GIAN NHÀ Ở nhà Lâm (2006): tường vôi xanh nhạt, tủ gỗ có ti vi, lịch treo, đồng hồ treo tường, quạt cây,
 * giường tre trái có màn, phích, bàn nước. (nằm giường: lie x≈0.24 y≈1320 size 520; ngồi mép giường: sit x≈0.3 y≈1560; ngồi bàn: sit x≈0.66 y≈1640)
 * variants: (ngày) · om (chiều tối mờ, mẹ ốm) · night (đèn tuýp) · lich (đêm, tờ lịch có phép cộng trên bàn) · empty (đồ đã bị khuân:
 *           vệt bụi chỗ tủ, ti vi) · dawn (trời rạng qua cửa sổ) ---------- */
export const NhaLam: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night") || has("lich");
  const empty = has("empty");
  const om = has("om");
  const dawn = has("dawn");
  const wall = night ? "#5A6A6A" : om ? "#8A9A92" : "#B8CCC2";
  return (
    <g>
      <rect width={W} height={H} fill={wall} />
      {[[180, 380, 110, 60], [760, 1100, 140, 70]].map(([x, y, w, h], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={h} fill="#000" opacity={0.06} />)}
      {/* cửa sổ phải */}
      <g transform="translate(860 520)">
        <rect x={-120} y={-150} width={240} height={300} fill={night ? "#0E1626" : dawn ? "#E8C8A8" : om ? "#C89A70" : "#C8DCE8"} stroke={LINE} strokeWidth={6} />
        {[-80, -40, 0, 40, 80].map((x) => <rect key={x} x={x - 5} y={-150} width={10} height={300} fill="#5A5A5A" />)}
      </g>
      {/* đồng hồ treo tường */}
      <g transform="translate(540 300)">
        <rect x={-60} y={-80} width={120} height={200} rx={14} fill="#6A3A22" stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={-20} r={44} fill="#F4F0E4" stroke={LINE} strokeWidth={3} />
        <line x1={0} y1={-20} x2={0} y2={-52} stroke={LINE} strokeWidth={4} />
        <line x1={0} y1={-20} x2={24} y2={-10} stroke={LINE} strokeWidth={4} />
        <line x1={0} y1={40} x2={Math.sin(f / 10) * 20} y2={100} stroke={GOLD_D} strokeWidth={4} />
        <circle cx={Math.sin(f / 10) * 20} cy={100} r={10} fill={GOLD} />
      </g>
      {/* lịch treo */}
      <g transform="translate(300 420)">
        <rect x={-80} y={-110} width={160} height={220} fill="#F4F0E4" stroke={LINE} strokeWidth={3} />
        <rect x={-80} y={-110} width={160} height={50} fill="#C8302A" />
        <rect x={-50} y={-40} width={100} height={70} fill="#E8E0D0" />
      </g>
      {/* tủ gỗ + ti vi / vệt bụi */}
      {!empty ? (
        <g transform="translate(560 1100)">
          <rect x={-200} y={-120} width={400} height={330} fill="#7A4A2A" stroke={LINE} strokeWidth={5} />
          {[-100, 100].map((dx) => <rect key={dx} x={dx - 90} y={-100} width={180} height={290} fill="#6A3A22" stroke={LINE} strokeWidth={3} />)}
          <rect x={-150} y={-330} width={300} height={210} rx={12} fill="#2A2A30" stroke={LINE} strokeWidth={4} />
          <rect x={-132} y={-312} width={220} height={170} rx={16} fill={night ? "#5A7A9A" : "#3A4A5A"} stroke={LINE} strokeWidth={3} />
          {night && <rect x={-132} y={-312} width={220} height={170} rx={16} fill="#A8D0F0" opacity={0.15 + Math.sin(f / 4) * 0.05} />}
        </g>
      ) : (
        <g>
          <rect x={360} y={770} width={400} height={540} fill="#000" opacity={0.08} />
          <rect x={410} y={770} width={300} height={210} fill="#000" opacity={0.06} />
          <path d="M600 980 Q640 1040 700 1050" stroke="#1A1A1A" strokeWidth={3} fill="none" opacity={0.4} />
        </g>
      )}
      {/* quạt cây */}
      {!empty && (
        <g transform="translate(900 1300)">
          <line x1={0} y1={0} x2={0} y2={-300} stroke="#8A8A90" strokeWidth={10} />
          <circle cx={0} cy={-330} r={70} fill="none" stroke="#5A6A8A" strokeWidth={5} />
          {[0, 120, 240].map((d) => <ellipse key={d} cx={0} cy={-360} rx={14} ry={32} fill="#7AA0D0" opacity={0.7} transform={`rotate(${d + (night ? f * 18 : 0)} 0 -330)`} />)}
          <ellipse cx={0} cy={0} rx={70} ry={16} fill="#5A5A60" />
        </g>
      )}
      {/* giường tre trái + màn */}
      <g>
        <rect x={-20} y={1180} width={420} height={60} fill="#B89A5A" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={-10 + i * 42} y1={1182} x2={-10 + i * 42} y2={1238} stroke="#8A7040" strokeWidth={3} />)}
        <rect x={-20} y={1240} width={420} height={140} fill="#9A7A44" stroke={LINE} strokeWidth={5} />
        <rect x={380} y={800} width={20} height={580} fill="#9A7A44" stroke={LINE} strokeWidth={3} />
        {!empty && <path d="M0 800 L390 800 L400 1180 L-10 1180Z" fill="#F4F4F0" opacity={om || night ? 0.18 : 0.12} stroke="#D8D8D0" strokeWidth={2} />}
        <path d="M30 1160 Q140 1120 260 1164 L250 1186 L30 1186Z" fill={empty ? "#8A8A7A" : "#C86A5A"} stroke={LINE} strokeWidth={3} />
      </g>
      {/* nền + bàn nước + phích */}
      <rect x={0} y={1380} width={W} height={540} fill={night ? "#3A3A36" : "#8A8478"} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1410 + i * i * 10} x2={W} y2={1410 + i * i * 10} stroke="#5A5650" strokeWidth={3} />)}
      {!empty && (
        <g transform="translate(700 1560)">
          <rect x={-150} y={0} width={300} height={22} fill="#6A3A22" stroke={LINE} strokeWidth={3} />
          {[-130, 130].map((x) => <line key={x} x1={x} y1={22} x2={x} y2={200} stroke="#5A3020" strokeWidth={10} />)}
          <ellipse cx={-60} cy={-10} rx={50} ry={14} fill="#E8E0D0" stroke={LINE} strokeWidth={2} />
          {[-80, -40].map((x) => <rect key={x} x={x - 10} y={-34} width={20} height={24} fill="#F4F0E4" stroke={LINE} strokeWidth={2} />)}
          {has("lich") && (
            <g transform="translate(60 -8) rotate(-8)">
              <rect x={-50} y={-40} width={100} height={70} fill="#F4F0E4" stroke={LINE} strokeWidth={2} />
              {[0, 1, 2, 3].map((k) => <line key={k} x1={-38} y1={-26 + k * 14} x2={30 - (k % 2) * 20} y2={-26 + k * 14} stroke="#2A3A8A" strokeWidth={3} />)}
              <line x1={-40} y1={24} x2={40} y2={24} stroke="#2A3A8A" strokeWidth={3} />
            </g>
          )}
        </g>
      )}
      <g transform={`translate(${empty ? 520 : 960} 1520)`}>
        <rect x={-24} y={-110} width={48} height={110} rx={10} fill="#D84A3A" stroke={LINE} strokeWidth={3} />
        <rect x={-28} y={-122} width={56} height={16} fill="#9A9A9A" stroke={LINE} strokeWidth={2} />
      </g>
      {/* đèn tuýp */}
      <rect x={380} y={130} width={320} height={20} rx={10} fill={night ? "#F8FFF4" : "#E8E8E0"} stroke={LINE} strokeWidth={3} />
      {night && <ellipse cx={540} cy={200} rx={540} ry={300} fill="#F0FFF0" opacity={0.1 + Math.sin(f / 3) * 0.01} />}
      {night && <rect width={W} height={H} fill="#0A1420" opacity={0.25} />}
      {om && <rect width={W} height={H} fill="#2A1A10" opacity={0.2} />}
      {dawn && <ellipse cx={860} cy={520} rx={500} ry={420} fill="#FFE0B0" opacity={0.18} />}
    </g>
  );
};

/* ---------- LÀNG CHIÊM TRŨNG Ý Yên: ruộng nước, ao, rặng tre, nhà ngói thâm, đường làng bê tông chạy vào xa, cột điện.
 * (đứng đường: y≈1760 size 560; đi xa: y≈1420 size 300)
 * variants: day · dawn (sáng sớm sương) · ruoc (cờ ngũ sắc dọc đường, đoàn rước kiệu phủ khăn đỏ ở xa) ---------- */
export const LangChiem: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dawn = has("dawn");
  return (
    <g>
      <defs>
        <linearGradient id="lcSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dawn ? "#8A9AB8" : "#7AACD8"} />
          <stop offset="100%" stopColor={dawn ? "#F0D8C0" : "#E8F0EC"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#lcSky)" />
      {dawn && <circle cx={820} cy={700} r={70} fill="#FFE0A8" opacity={0.8} />}
      {/* rặng tre xa + mái nhà */}
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M${i * 72} 900 q${-10 + Math.sin(f / 40 + i) * 6} -140 ${20} -${220 + (i % 3) * 40}`} stroke={dawn ? "#5A6A5A" : "#3A6A3A"} strokeWidth={14} fill="none" />
      ))}
      {[[80, 880, 220], [420, 900, 180], [760, 870, 260]].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={60} fill={dawn ? "#B8A898" : "#E0D0B0"} />
          <path d={`M${x - 20} ${y} L${x + w / 2} ${y - 70} L${x + w + 20} ${y}Z`} fill={dawn ? "#5A3A32" : "#7A3A2A"} />
        </g>
      ))}
      {/* ruộng nước chiêm, ao */}
      <rect x={0} y={940} width={W} height={980} fill={dawn ? "#8A9A8A" : "#7AA05A"} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={960 + i * i * 9} x2={W} y2={960 + i * i * 9} stroke={dawn ? "#A8B8B0" : "#9AC0D0"} strokeWidth={4} opacity={0.6} />)}
      {Array.from({ length: 40 }).map((_, i) => (
        <path key={i} d={`M${(i * 97) % 1080} ${1000 + ((i * 53) % 500)} l-6 -24 M${(i * 97) % 1080} ${1000 + ((i * 53) % 500)} l6 -22`} stroke={dawn ? "#6A7A6A" : "#4A7A2A"} strokeWidth={3} />
      ))}
      {/* cột điện */}
      {[160, 900].map((x, i) => (
        <g key={x}>
          <rect x={x - 8} y={560 + i * 60} width={16} height={460 - i * 60} fill="#8A8A8A" />
          <line x1={x - 50} y1={590 + i * 60} x2={x + 50} y2={590 + i * 60} stroke="#6A6A6A" strokeWidth={6} />
        </g>
      ))}
      <path d="M160 600 Q540 660 900 650" stroke="#3A3A3A" strokeWidth={2} fill="none" />
      {/* đường làng bê tông */}
      <path d="M470 960 L610 960 L1000 1920 L80 1920Z" fill={dawn ? "#B8B0A8" : "#C8C0B0"} stroke={LINE} strokeWidth={3} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={540 - 70 - i * i * 6} y1={980 + i * i * 15} x2={540 + 70 + i * i * 6} y2={980 + i * i * 15} stroke="#9A9288" strokeWidth={3} />)}
      {has("ruoc") && (
        <g>
          {[[380, 1100, 1], [700, 1100, 1], [260, 1420, 1.5], [830, 1420, 1.5]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <line x1={0} y1={0} x2={0} y2={-260} stroke="#6A4A2A" strokeWidth={5} />
              {["#C8302A", "#E3B23C", "#3E7A4E", "#3A5AA8", "#F4F0E8"].map((c, k) => (
                <path key={k} d={`M0 ${-250 + k * 18} q${40 + Math.sin(f / 8 + k + i) * 8} 8 ${80} ${0} l0 18 q-40 -8 -80 0Z`} fill={c} />
              ))}
            </g>
          ))}
          {/* đoàn rước nhỏ ở xa: kiệu phủ khăn đỏ */}
          <g transform="translate(540 1060)">
            {[-60, -20, 20, 60].map((dx) => <rect key={dx} x={dx - 8} y={-40} width={16} height={50} fill="#3A3440" />)}
            <rect x={-80} y={-70} width={160} height={14} fill="#7A3A22" />
            <path d="M-46 -70 Q0 -130 46 -70Z" fill={DO} stroke={LINE} strokeWidth={2} />
            <path d="M-60 -72 L-60 -96 L60 -96 L60 -72" stroke={GOLD} strokeWidth={4} fill="none" />
          </g>
        </g>
      )}
      {dawn && <rect x={0} y={760} width={W} height={500} fill="#F4F0EC" opacity={0.35} />}
      {/* tiền cảnh: bụi chuối/cỏ mép đường */}
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d={`M${i * 30} 1920 q${10 + Math.sin(f / 30 + i) * 6} -120 ${-20} -220`} stroke={dawn ? "#4A5A4A" : "#3A6A2A"} strokeWidth={10} fill="none" />
      ))}
    </g>
  );
};

/* ---------- HIÊN NHÀ BÀ TUYẾT (sáng): mái ngói cũ, cột gỗ, chõng tre trái, bậc thềm, sân gạch, cây cau, chum, rổ rá phơi.
 * (bà ngồi chõng: sit x≈0.3 y≈1600 size 560; ngồi bậc thềm: sit x≈0.68 y≈1800 size 600) ---------- */
export const HienCau: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#DCE6E8" />
      {/* sân sáng, cây cau, chum ở xa */}
      <rect x={0} y={1100} width={W} height={820} fill="#C8785A" />
      <path d="M820 1300 Q840 700 870 300" stroke="#8A7A5A" strokeWidth={22} fill="none" />
      {Array.from({ length: 7 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 1.1 + Math.PI * 0.95 + Math.sin(f / 40) * 0.05;
        return <path key={i} d={`M870 300 Q${870 + Math.cos(a) * 160} ${300 + Math.sin(a) * 60 - 60} ${870 + Math.cos(a) * 250} ${300 + Math.sin(a) * 140}`} stroke="#4A7A3A" strokeWidth={16} fill="none" />;
      })}
      {[[700, 1240], [960, 1260]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx={0} cy={0} rx={70} ry={86} fill="#6A4A3A" stroke={LINE} strokeWidth={4} />
          <ellipse cx={0} cy={-78} rx={56} ry={14} fill="#3A2A22" />
        </g>
      ))}
      {[[620, 1180], [520, 1200]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={70} ry={20} fill="#C8A060" stroke={LINE} strokeWidth={3} />)}
      {/* tường nhà trái, cửa gỗ */}
      <rect x={0} y={260} width={460} height={1200} fill="#D8C49A" stroke={LINE} strokeWidth={4} />
      <rect x={120} y={560} width={220} height={620} fill="#5A3A22" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={120} y1={640 + k * 150} x2={340} y2={640 + k * 150} stroke="#3A2414" strokeWidth={4} />)}
      {/* mái hiên + cột */}
      <path d="M-20 0 L1100 0 L1100 220 Q540 300 -20 260Z" fill="#6A2E22" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 96} 250 q48 26 96 0`} stroke="#4A1E16" strokeWidth={6} fill="none" />)}
      {[470, 1010].map((x) => <rect key={x} x={x - 22} y={220} width={44} height={1240} fill="#6A4028" stroke={LINE} strokeWidth={4} />)}
      {/* nền hiên + bậc thềm */}
      <rect x={0} y={1460} width={W} height={140} fill="#A8A096" stroke={LINE} strokeWidth={4} />
      <rect x={0} y={1600} width={W} height={60} fill="#8A8278" stroke={LINE} strokeWidth={4} />
      <rect x={0} y={1660} width={W} height={260} fill="#B8705A" />
      {/* chõng tre trái */}
      <g transform="translate(320 1600)">
        <rect x={-240} y={-90} width={480} height={30} fill="#C8A860" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-230 + i * 40} y1={-88} x2={-230 + i * 40} y2={-62} stroke="#9A8040" strokeWidth={3} />)}
        {[-220, 220].map((x) => <line key={x} x1={x} y1={-60} x2={x} y2={60} stroke="#9A8048" strokeWidth={12} />)}
        <g transform="translate(160 -96)">
          <ellipse cx={0} cy={0} rx={40} ry={10} fill="#E8E0D0" stroke={LINE} strokeWidth={2} />
          <path d="M-20 -6 Q-20 -40 0 -44 Q20 -40 20 -6Z" fill="#6A8AA8" stroke={LINE} strokeWidth={2} />
        </g>
      </g>
      {/* nắng sớm */}
      <path d="M600 0 L1080 0 L1080 1920 L300 1920Z" fill="#FFF4D8" opacity={0.08} />
    </g>
  );
};

/* ---------- XƯỞNG HÀN cửa sắt ở Hà Nội (2007): cửa sắt hoa dở dựng, máy hàn, bình gas, dây điện, mặt nạ hàn treo,
 * cửa cuốn mở ra phố xe máy. Tia lửa hàn bắn ở giữa khung. (thợ đứng: x≈0.46 y≈1780 size 620) ---------- */
export const XuongHan: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  const flash = (f % 22) < 12;
  return (
    <g>
      <rect width={W} height={H} fill="#3A3A40" />
      {/* cửa cuốn mở ra phố */}
      <rect x={560} y={260} width={520} height={980} fill="#C8D0D8" />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={600 + k * 120} y={600} width={90} height={500} fill={["#D8C8A8", "#B8C8D8", "#E0D0B8", "#C8B898"][k]} stroke="#8A8A8A" strokeWidth={2} />)}
      <g transform="translate(820 1180)">
        <circle cx={-60} cy={0} r={34} fill="#1A1A1E" />
        <circle cx={60} cy={0} r={34} fill="#1A1A1E" />
        <path d="M-80 -40 Q0 -90 80 -40Z" fill="#A82A2A" />
      </g>
      <rect x={560} y={200} width={520} height={80} fill="#6A6A70" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={560} y1={212 + i * 18} x2={W} y2={212 + i * 18} stroke="#4A4A50" strokeWidth={3} />)}
      {/* tường xưởng trái: mặt nạ hàn, cuộn dây, thanh sắt */}
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={40 + k * 70} y={300} width={22} height={900} fill="#5A5A60" stroke={LINE} strokeWidth={2} />)}
      <g transform="translate(400 520)">
        <rect x={-50} y={-60} width={100} height={120} rx={20} fill="#2A2A2A" stroke={LINE} strokeWidth={3} />
        <rect x={-30} y={-20} width={60} height={24} fill="#3A5A3A" />
      </g>
      <circle cx={180} cy={760} r={80} fill="none" stroke="#1A1A1A" strokeWidth={14} />
      {/* nền xi măng */}
      <rect x={0} y={1240} width={W} height={680} fill="#5A5A58" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 131) % 1080} cy={1300 + ((i * 71) % 600)} r={4} fill="#3A3A38" />)}
      {/* cửa sắt hoa đang hàn, dựng nghiêng */}
      <g transform="translate(300 1500)">
        <rect x={-220} y={-360} width={440} height={360} fill="none" stroke="#2A2A30" strokeWidth={14} />
        {[-140, -60, 20, 100, 180].map((x) => <line key={x} x1={x} y1={-360} x2={x} y2={0} stroke="#2A2A30" strokeWidth={8} />)}
        {[-260, -170].map((y) => <path key={y} d={`M-220 ${y} q55 -50 110 0 q55 50 110 0 q55 -50 110 0 q55 50 110 0`} stroke="#2A2A30" strokeWidth={7} fill="none" />)}
      </g>
      {/* máy hàn + bình gas */}
      <rect x={40} y={1580} width={170} height={130} fill="#C8A020" stroke={LINE} strokeWidth={4} />
      <rect x={900} y={1440} width={110} height={300} rx={40} fill="#3A6AA8" stroke={LINE} strokeWidth={4} />
      <path d="M210 1640 Q400 1760 520 1560" stroke="#1A1A1A" strokeWidth={8} fill="none" />
      {/* tia lửa hàn */}
      <g transform="translate(540 1480)">
        {flash && <circle r={28} fill="#E8F4FF" />}
        <Glow x={0} y={0} r={flash ? 360 : 220} k={flash ? 1.3 : 0.7} />
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2 + f * 0.3;
          const r = 30 + ((f * 9 + i * 23) % 140);
          return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r * 0.7} x2={Math.cos(a) * (r + 18)} y2={Math.sin(a) * (r + 18) * 0.7 + 6} stroke="#FFD070" strokeWidth={4} opacity={1 - r / 180} />;
        })}
      </g>
    </g>
  );
};

/* ---------- KHO ĐỒ THỜ CŨ / CỬA HÀNG ĐỒ THỜ.
 * kho (mặc định): kho tối nhà ông Thịnh, ánh cửa, đồ thờ chất đống (lư đồng, hoành phi, câu đối, mâm bồng), góc có cái ngai và hai pho
 *   áo xanh, áo trắng phủ bụi. (người đứng: y≈1780 size 600)
 * shop: cửa hàng đồ thờ Hà Nội, kệ gỗ nhiều tầng tượng, pho áo đỏ ở tầng cao giữa (sáng), đèn tuýp, cửa kính.
 *   (người đứng dưới nhìn lên: x≈0.5 y≈1820 size 620, back) ---------- */
export const KhoTuong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("shop"))
    return (
      <g>
        <rect width={W} height={H} fill="#D8CCB0" />
        <rect x={0} y={0} width={W} height={120} fill="#6A3A22" />
        <rect x={360} y={40} width={360} height={20} rx={10} fill="#F8FFF4" stroke={LINE} strokeWidth={3} />
        <ellipse cx={540} cy={120} rx={500} ry={200} fill="#FFFFF0" opacity={0.12} />
        {/* kệ năm tầng */}
        {[0, 1, 2, 3, 4].map((t) => {
          const y = 520 + t * 260;
          return (
            <g key={t}>
              <rect x={40} y={y} width={1000} height={24} fill="#7A4A2A" stroke={LINE} strokeWidth={4} />
              {Array.from({ length: t === 0 ? 0 : 6 }).map((_, k) => {
                const x = 120 + k * 165;
                const c = ["#C8302A", "#3E7A4E", "#EDEFF2", "#E3B23C", "#6A4AA8", "#8A5A3A"][(k + t) % 6];
                return <Tuong key={k} x={x} y={y} s={0.6} c={c} />;
              })}
            </g>
          );
        })}
        {/* tầng cao nhất: pho áo đỏ giữa (pho của mẹ), hai bên lư đồng, hoành phi nhỏ */}
        <Tuong x={540} y={520} s={1} c={DO} />
        <Glow x={540} y={400} r={280} k={0.6} />
        {[200, 880].map((x) => (
          <g key={x} transform={`translate(${x} 520)`}>
            <path d="M-50 0 L50 0 L40 -60 Q0 -90 -40 -60Z" fill={GOLD_D} stroke={LINE} strokeWidth={3} />
            <path d="M-56 -60 L56 -60" stroke={GOLD} strokeWidth={6} />
          </g>
        ))}
        <rect x={20} y={120} width={40} height={1800} fill="#6A3A22" stroke={LINE} strokeWidth={3} />
        <rect x={1020} y={120} width={40} height={1800} fill="#6A3A22" stroke={LINE} strokeWidth={3} />
        <rect x={0} y={1700} width={W} height={220} fill="#9A8A70" />
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1720 + i * 36} x2={W} y2={1720 + i * 36} stroke="#7A6A50" strokeWidth={3} />)}
      </g>
    );
  return (
    <g>
      <rect width={W} height={H} fill="#2A2420" />
      {/* cửa kho sáng bên phải */}
      <path d="M760 300 L1080 260 L1080 1500 L760 1460Z" fill="#E8D8B0" />
      <path d="M760 300 L1080 260 L1080 1500 L200 1920 L-100 1920Z" fill="#FFF0C8" opacity={0.1} />
      {/* bụi bay trong luồng sáng */}
      {Array.from({ length: 22 }).map((_, i) => (
        <circle key={i} cx={500 + ((i * 89 + f * 0.6) % 500)} cy={500 + ((i * 131 + f * 0.3) % 1000)} r={3} fill="#FFF4D0" opacity={0.35} />
      ))}
      {/* đồ thờ chất đống */}
      {[[140, 900, 220, 140], [80, 1100, 300, 200]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#5A3A22" stroke={LINE} strokeWidth={4} />)}
      <g transform="translate(250 900)">
        <rect x={-180} y={-160} width={360} height={110} fill={DO_D} stroke={LINE} strokeWidth={4} />
        <rect x={-166} y={-146} width={332} height={82} fill="none" stroke={GOLD_D} strokeWidth={4} />
      </g>
      {[[90, 700], [400, 760]].map(([x, y], i) => <rect key={i} x={x} y={y} width={40} height={420} fill={DO_D} stroke={GOLD_D} strokeWidth={4} transform={`rotate(${i ? 6 : -4} ${x} ${y})`} />)}
      {[[200, 1100], [380, 1100]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M-50 0 L50 0 L40 -70 Q0 -100 -40 -70Z" fill="#8A6A2A" stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      {/* cái ngai và hai pho phủ bụi, mảnh vải trùm hờ */}
      <Ngai x={560} y={1560} s={1.05} dust />
      <Tuong x={420} y={1600} s={1.2} c={XANH} dust />
      <Tuong x={720} y={1600} s={1.2} c={TRANG} dust />
      <path d="M320 1300 Q420 1240 520 1320 L500 1420 Q420 1380 340 1420Z" fill="#B8B0A0" opacity={0.75} stroke={LINE} strokeWidth={2} />
      {/* nền đất */}
      <rect x={0} y={1600} width={W} height={320} fill="#3A3028" />
      <path d="M760 1460 L1080 1500 L1080 1920 L300 1920Z" fill="#FFF0C8" opacity={0.08} />
    </g>
  );
};

/* ---------- ĐỀN MẪU NHỎ LÀNG BÊN (ven sông): gian giữa đền, cột son, cửa võng vàng, khám có ba pho Tam tòa (của mẹ, đã rước về),
 * ngai trước khám, ban thờ có bát hương của mẹ, đôi nến, hoa; cửa bên nhìn ra sông. (quỳ trước ban: kneel x≈0.5 y≈1760 size 600)
 * variants: (2008, ngày lễ rước, khói hương) · nay (bây giờ: đèn điện, nhiều hoa) ---------- */
export const DenLang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const nay = has("nay");
  return (
    <g>
      <rect width={W} height={H} fill={nay ? "#7A3A26" : "#5A2A1C"} />
      {/* cửa bên phải nhìn ra sông */}
      <g>
        <rect x={880} y={600} width={200} height={740} fill="#A8C8D8" />
        <rect x={880} y={1060} width={200} height={280} fill="#6A9AB0" />
        {[0, 1, 2].map((k) => <path key={k} d={`M${890 + k * 30} ${1100 + k * 60} q40 -10 80 0`} stroke="#E8F4F8" strokeWidth={3} fill="none" opacity={0.5 + Math.sin(f / 10 + k) * 0.3} />)}
        <rect x={880} y={600} width={200} height={740} fill="none" stroke={LINE} strokeWidth={6} />
      </g>
      {/* hoành phi, cửa võng */}
      <rect x={250} y={180} width={580} height={140} rx={10} fill={DO} stroke={LINE} strokeWidth={5} />
      <rect x={266} y={196} width={548} height={108} rx={6} fill="none" stroke={GOLD} strokeWidth={5} />
      <rect x={220} y={380} width={640} height={620} fill={DO_D} stroke={LINE} strokeWidth={6} />
      <rect x={240} y={400} width={600} height={580} fill="#4A0A08" />
      <rect x={260} y={900} width={560} height={40} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
      <Tuong x={380} y={900} s={1.1} c={XANH} />
      <Tuong x={700} y={900} s={1.1} c={TRANG} />
      <Tuong x={540} y={860} s={1.28} c={DO} />
      <rect x={440} y={860} width={200} height={40} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
      <Glow x={540} y={680} r={380} k={nay ? 0.8 : 0.6} />
      <path d="M220 380 L860 380 L860 500 Q700 440 540 540 Q380 440 220 500Z" fill={GOLD} stroke={LINE} strokeWidth={5} />
      {/* ngai + ban, bát hương của mẹ */}
      <rect x={180} y={1100} width={720} height={300} fill={DO} stroke={LINE} strokeWidth={5} />
      <rect x={180} y={1100} width={720} height={36} fill={GOLD} stroke={LINE} strokeWidth={3} />
      <rect x={170} y={1080} width={740} height={26} fill="#6A3A22" stroke={LINE} strokeWidth={3} />
      <Ngai x={540} y={1080} s={0.72} />
      <BatHuong x={540} y={1086} s={0.95} lit />
      {[300, 780].map((x) => (
        <g key={x} transform={`translate(${x} 1080)`}>
          <rect x={-10} y={-110} width={20} height={110} fill="#F4E8D8" stroke={LINE} strokeWidth={2} />
          <path d={`M0 -114 q${-6 + Math.sin(f / 4 + x) * 3} -14 0 -30 q6 16 0 30Z`} fill="#FFC860" />
          <Glow x={0} y={-130} r={180} k={0.7} />
        </g>
      ))}
      {[230, 850].map((x) => (
        <g key={x} transform={`translate(${x} 1080)`}>
          <path d="M-24 0 L24 0 L16 -80 L-16 -80Z" fill="#E8E0D0" stroke={LINE} strokeWidth={2} />
          {Array.from({ length: nay ? 8 : 5 }).map((_, k) => <circle key={k} cx={-30 + (k % 4) * 20} cy={-100 - Math.floor(k / 4) * 24 - (k % 2) * 8} r={13} fill={nay ? "#F0C040" : "#F4F0E0"} stroke={LINE} strokeWidth={2} />)}
        </g>
      ))}
      {/* cột son hai bên (tiền cảnh) */}
      {[60, 1020].map((x) => (
        <g key={x}>
          <rect x={x - 46} y={0} width={92} height={1920} fill="#8A2018" stroke={LINE} strokeWidth={5} />
          <rect x={x - 46} y={0} width={26} height={1920} fill="#000" opacity={0.15} />
        </g>
      ))}
      {/* nền gạch Bát Tràng, chiếu */}
      <rect x={106} y={1400} width={868} height={520} fill="#9A5A3A" />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={106} y1={1430 + i * i * 10} x2={974} y2={1430 + i * i * 10} stroke="#6A3A22" strokeWidth={3} />)}
      <path d="M280 1520 L800 1520 L880 1900 L200 1900Z" fill="#C8A060" stroke={LINE} strokeWidth={4} />
      <KhoiTram x={520} y={1000} k={nay ? 0.6 : 1} />
      {nay && <rect x={400} y={60} width={280} height={18} rx={9} fill="#F8FFF4" stroke={LINE} strokeWidth={2} />}
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */

const KhanhCan: React.FC = () => (
  <g>
    <NenCan c="#3A3448" />
    <line x1={540} y1={0} x2={540} y2={700} stroke={DO} strokeWidth={8} />
    <Khanh x={540} y={700} s={3.2} swing={7} />
    <path d="M40 700 L240 700 L520 1920 L0 1920Z" fill="#B4C8FF" opacity={0.08} />
  </g>
);

const HomAo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#5A3020" />
      <Glow x={300} y={500} r={600} k={0.7} />
      <g transform="translate(540 1300)">
        <path d="M-480 -200 L-420 -700 L420 -700 L480 -200Z" fill="#7A4A2A" stroke={LINE} strokeWidth={8} />
        <rect x={-480} y={-200} width={960} height={520} fill="#6A3A22" stroke={LINE} strokeWidth={8} />
        {/* các lớp khăn áo gấp */}
        {[XANH, TRANG, GOLD, "#6A4AA8", DO].map((c, k) => (
          <g key={k}>
            <path d={`M-440 ${-180 - k * 50} Q0 ${-230 - k * 50} 440 ${-180 - k * 50} L440 ${-140 - k * 50} Q0 ${-190 - k * 50} -440 ${-140 - k * 50}Z`} fill={c} stroke={LINE} strokeWidth={4} />
            <path d={`M-440 ${-150 - k * 50} Q0 ${-200 - k * 50} 440 ${-150 - k * 50}`} stroke={GOLD} strokeWidth={4} fill="none" opacity={0.8} />
          </g>
        ))}
        {/* khăn phủ diện đỏ trên cùng, tua vàng */}
        <path d="M-300 -460 Q0 -520 300 -460 L300 -400 Q0 -450 -300 -400Z" fill="#C8302A" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 14 }).map((_, k) => <line key={k} x1={-280 + k * 43} y1={-404 + Math.abs(k - 7) * 2} x2={-280 + k * 43} y2={-370} stroke={GOLD} strokeWidth={5} />)}
        {Array.from({ length: 14 }).map((_, k) => <circle key={`s${k}`} cx={-400 + k * 62} cy={-300 - (k % 3) * 60} r={5} fill="#FFF2B0" opacity={0.5 + Math.sin(f / 5 + k) * 0.4} />)}
      </g>
    </g>
  );
};

/** Cận đầu trùm khăn đỏ, nếp gấp chéo trước trán. mit: đầu trẻ con nhỏ, khăn bông đỏ trơn, bàn tay nhỏ. */
const KhanCheo: React.FC<{ mit?: boolean }> = ({ mit }) => {
  const f = useCurrentFrame();
  const s = mit ? 0.82 : 1;
  const khan = mit ? "#D8443A" : "#C8302A";
  return (
    <g>
      <NenCan c={mit ? "#4A4A58" : "#6A2A1A"} />
      {!mit && <Glow x={540} y={700} r={600} k={0.9} />}
      <g transform={`translate(540 ${mit ? 1080 : 1020}) scale(${s})`}>
        {/* khăn trùm kín đầu */}
        <path d="M-420 260 Q-460 -420 0 -480 Q460 -420 420 260 L470 900 Q0 980 -470 900Z" fill={khan} stroke={LINE} strokeWidth={8} />
        <path d="M-300 -260 Q0 -360 300 -260" stroke={shade(khan)} strokeWidth={10} fill="none" />
        {/* nếp gấp chéo trước trán */}
        <path d="M-260 -160 L120 -310 L260 -120 L-120 20Z" fill={shade(khan, 0.12)} stroke={LINE} strokeWidth={6} />
        <path d="M-260 -160 L260 -120" stroke={LINE} strokeWidth={4} opacity={0.4} />
        {!mit && <path d="M-470 890 Q0 970 470 890" stroke={GOLD} strokeWidth={16} fill="none" />}
        {!mit && Array.from({ length: 16 }).map((_, k) => <line key={k} x1={-440 + k * 58} y1={900 + Math.abs(k - 8) * 3} x2={-440 + k * 58} y2={980} stroke={GOLD} strokeWidth={6} />)}
        {/* bàn tay gấp nếp */}
        <g transform={`translate(${-40 + Math.sin(f / 18) * 10} -200) rotate(-20)`}>
          <path d="M-90 60 Q-110 -30 -50 -60 L70 -60 Q110 -40 100 30 Q60 90 -40 90Z" fill={mit ? "#F0CCAC" : "#D8A47A"} stroke={LINE} strokeWidth={5} />
          {[-40, -6, 28, 62].map((dx) => <path key={dx} d={`M${dx} -56 q-6 -46 8 -56 q14 6 10 56`} fill={mit ? "#F0CCAC" : "#D8A47A"} stroke={LINE} strokeWidth={4} />)}
          {!mit && <path d="M-80 70 q40 -14 80 0 M-60 20 q30 -6 60 4" stroke="#A8784A" strokeWidth={3} fill="none" />}
        </g>
      </g>
    </g>
  );
};
const KhanMe: React.FC = () => <KhanCheo />;
const KhanMit: React.FC = () => <KhanCheo mit />;
function shade(c: string, k = -0.2) {
  const n = parseInt(c.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + (k > 0 ? (255 - v) * k : v * k))));
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, "0")).join("")}`;
}

const TayNam: React.FC = () => (
  <g>
    <NenCan c="#3A2E28" />
    <Glow x={540} y={900} r={700} k={0.7} />
    {/* chăn bông đỏ hoa, gối, chiếu */}
    <path d="M0 760 Q540 700 1080 780 L1080 1920 L0 1920Z" fill="#B85A4A" stroke={LINE} strokeWidth={6} />
    {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={120 + k * 170} cy={1500 + (k % 2) * 160} r={34} fill="none" stroke="#E0A080" strokeWidth={6} opacity={0.7} />)}
    <path d="M0 1700 Q540 1640 1080 1720" stroke="#8A3A30" strokeWidth={8} fill="none" opacity={0.6} />
    <g transform="translate(540 1080) scale(1.7)">
      {/* tay áo con (xanh) từ phải, bàn tay ngửa */}
      <path d="M380 -120 Q220 -60 90 10 L120 90 Q250 30 400 -20Z" fill="#4A5A6A" stroke={LINE} strokeWidth={4} />
      <path d="M100 0 Q0 -10 -60 30 Q-80 70 -40 90 Q40 110 120 90Z" fill="#B87A54" stroke={LINE} strokeWidth={4} />
      {/* tay áo mẹ (nâu) từ trái, cổ tay gầy */}
      <path d="M-400 140 Q-260 70 -150 30 L-130 90 Q-250 140 -400 210Z" fill="#7A5A44" stroke={LINE} strokeWidth={4} />
      <path d="M-160 40 Q-110 20 -70 30 L-60 80 Q-110 90 -140 92Z" fill="#E2C4A4" stroke={LINE} strokeWidth={4} />
      {/* bàn tay mẹ đặt lên, ngón gầy ôm lấy tay con */}
      <path d="M-80 20 Q0 -30 70 -10 Q90 30 60 70 Q0 100 -70 84Z" fill="#E2C4A4" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${40 - k * 26} ${-8 + k * 4} q34 24 22 70`} stroke="#E2C4A4" strokeWidth={15} strokeLinecap="round" fill="none" />)}
      {[0, 1, 2, 3].map((k) => <path key={`l${k}`} d={`M${40 - k * 26} ${-8 + k * 4} q34 24 22 70`} stroke={LINE} strokeWidth={2} fill="none" opacity={0.55} />)}
      {/* gân, nếp nhăn mu bàn tay mẹ */}
      {[0, 1, 2].map((k) => <path key={`n${k}`} d={`M${-60 + k * 30} ${40 + k * 4} q12 -14 26 -2`} stroke="#9A7A60" strokeWidth={2.5} fill="none" />)}
      <path d="M-120 60 q20 -6 40 0" stroke="#9A7A60" strokeWidth={2.5} fill="none" />
    </g>
  </g>
);

const TuongBao: React.FC = () => (
  <g>
    <NenCan c="#7A5A3A" />
    <Glow x={540} y={700} r={500} k={0.5} />
    <g transform="translate(540 1700)">
      <Tuong x={0} y={0} s={4} c={DO} />
      {/* bao tải quấn từ dưới lên, che gần hết, chỉ hở mặt và mũ */}
      <path d="M-380 40 Q-420 -500 -220 -660 L220 -660 Q420 -500 380 40Z" fill="#C8B488" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 18 }).map((_, i) => <line key={i} x1={-360 + i * 42} y1={-640} x2={-380 + i * 44} y2={20} stroke="#A8946A" strokeWidth={3} />)}
      {Array.from({ length: 14 }).map((_, i) => <line key={`h${i}`} x1={-380} y1={-620 + i * 46} x2={380} y2={-620 + i * 46} stroke="#A8946A" strokeWidth={3} />)}
      <path d="M-300 -660 Q0 -560 300 -660" stroke="#D2342A" strokeWidth={14} fill="none" />
      <path d="M-370 -300 Q0 -200 370 -300" stroke="#D2342A" strokeWidth={14} fill="none" />
    </g>
  </g>
);

const XapTien: React.FC = () => (
  <g>
    <NenCan c="#4A4030" />
    <Glow x={540} y={900} r={500} k={0.4} />
    {[0, 1, 2, 3, 4, 5].map((k) => (
      <g key={k} transform={`translate(${540 + (k - 3) * 30} ${1000 + k * 22}) rotate(${-14 + k * 6})`}>
        <rect x={-340} y={-150} width={680} height={300} rx={14} fill={k % 2 ? "#C8E0C0" : "#F0C8D8"} stroke={LINE} strokeWidth={5} />
        <circle cx={-200} cy={0} r={70} fill="none" stroke={k % 2 ? "#4A8A5A" : "#B04A7A"} strokeWidth={8} />
        <rect x={0} y={-60} width={260} height={30} fill={k % 2 ? "#4A8A5A" : "#B04A7A"} opacity={0.6} />
        <rect x={40} y={10} width={200} height={20} fill={k % 2 ? "#4A8A5A" : "#B04A7A"} opacity={0.4} />
      </g>
    ))}
    {/* bàn tay đếm */}
    <path d="M1100 1400 Q900 1300 760 1220 L700 1300 Q860 1400 1100 1500Z" fill="#B87A54" stroke={LINE} strokeWidth={6} />
    <path d="M760 1220 q-60 -40 -40 -90 q40 -10 90 40Z" fill="#B87A54" stroke={LINE} strokeWidth={5} />
  </g>
);

const ToDe: React.FC = () => (
  <g>
    <NenCan c="#3A3A30" />
    <rect x={120} y={500} width={840} height={1040} fill="#8A6A4A" stroke={LINE} strokeWidth={6} />
    <g transform="translate(540 980) rotate(-6)">
      <rect x={-320} y={-420} width={640} height={820} fill="#F4F0E4" stroke={LINE} strokeWidth={5} />
      <rect x={-320} y={-420} width={640} height={90} fill="#C8302A" />
      {Array.from({ length: 10 }).map((_, k) => (
        <g key={k}>
          <rect x={-280} y={-300 + k * 68} width={120} height={40} fill="#E0D8C8" />
          {[0, 1, 2, 3].map((j) => <rect key={j} x={-130 + j * 100} y={-296 + k * 68} width={70} height={32} fill="#3A3A3A" opacity={0.75} />)}
        </g>
      ))}
    </g>
    {/* tờ ghi đề vò nhàu */}
    <g transform="translate(700 1440) rotate(18)">
      <path d="M-200 -130 L180 -150 L210 120 L-190 140Z" fill="#E8E0C8" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2].map((k) => <path key={k} d={`M-150 ${-70 + k * 60} q60 -14 120 0 q60 14 120 -4`} stroke="#2A3A8A" strokeWidth={6} fill="none" />)}
      <path d="M-200 -130 L-20 0 L180 -150 M-190 140 L0 20 L210 120" stroke="#B8A880" strokeWidth={3} fill="none" />
    </g>
  </g>
);

const ToLich: React.FC = () => (
  <g>
    <NenCan c="#3A4048" />
    <Glow x={540} y={300} r={700} k={0.5} />
    <rect x={60} y={700} width={960} height={900} fill="#6A3A22" stroke={LINE} strokeWidth={6} />
    <g transform="translate(540 1120) rotate(-5)">
      <rect x={-340} y={-360} width={680} height={720} fill="#F4F0E4" stroke={LINE} strokeWidth={5} />
      <rect x={-340} y={-360} width={680} height={120} fill="#C8302A" />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={-260} y1={-160 + k * 90} x2={120 - (k % 2) * 80} y2={-160 + k * 90} stroke="#2A3A8A" strokeWidth={9} />)}
      <line x1={-280} y1={210} x2={240} y2={210} stroke="#2A3A8A" strokeWidth={8} />
      <line x1={-280} y1={250} x2={200} y2={250} stroke="#2A3A8A" strokeWidth={12} />
      <path d="M160 -180 l40 0 M180 -200 l0 40" stroke="#2A3A8A" strokeWidth={8} />
    </g>
    <path d="M820 1500 L960 1240" stroke="#3A5AA8" strokeWidth={22} strokeLinecap="round" />
  </g>
);

const TiviBuoc: React.FC = () => (
  <g>
    <NenCan c="#8A9AA8" />
    <rect x={0} y={1300} width={W} height={620} fill="#B8604A" />
    {/* yên xe + ti vi buộc chun */}
    <path d="M60 1400 Q540 1300 1020 1400 L1020 1480 Q540 1400 60 1480Z" fill="#1E1A1A" stroke={LINE} strokeWidth={6} />
    <g transform="translate(540 1000)">
      <rect x={-380} y={-340} width={760} height={600} rx={30} fill="#2A2A30" stroke={LINE} strokeWidth={8} />
      <rect x={-340} y={-300} width={560} height={480} rx={40} fill="#4A5A6A" stroke={LINE} strokeWidth={6} />
      <path d="M-300 -250 Q-200 -280 -120 -240" stroke="#8AA0B8" strokeWidth={10} fill="none" />
      {[0, 1, 2].map((k) => <circle key={k} cx={290} cy={-220 + k * 80} r={22} fill="#8A8A90" stroke={LINE} strokeWidth={3} />)}
      {/* dây chun đỏ chéo */}
      <path d="M-420 -360 L420 300 M420 -360 L-420 300" stroke="#D2342A" strokeWidth={22} />
      <path d="M-420 -100 L420 -60" stroke="#D2342A" strokeWidth={22} />
    </g>
  </g>
);

const NenHuong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#2A2030" />
      <Glow x={540} y={760} r={520} k={1.1} />
      <g transform={`translate(${540 + Math.sin(f / 3) * 4} 1100)`}>
        <line x1={0} y1={0} x2={0} y2={-560} stroke="#B03A2A" strokeWidth={12} />
        <circle cx={0} cy={-566} r={12} fill="#FF7A3A" />
        <path d={`M0 -580 q${30 + Math.sin(f / 14) * 30} -160 -14 -340 q-40 -160 ${24 + Math.sin(f / 18) * 30} -330`} stroke="#EEE" strokeWidth={8} fill="none" opacity={0.45} />
        {/* hai bàn tay chắp, run */}
        <path d="M-180 520 Q-200 200 -40 40 L40 40 Q200 200 180 520Z" fill="#B87A54" stroke={LINE} strokeWidth={6} />
        <path d="M0 60 L0 500" stroke={LINE} strokeWidth={4} opacity={0.5} />
        {[-1, 1].map((k) => <path key={k} d={`M${k * 40} 60 q${k * 20} -60 ${k * 6} -100`} stroke="#B87A54" strokeWidth={26} strokeLinecap="round" fill="none" />)}
      </g>
    </g>
  );
};

const SoNo: React.FC = () => (
  <g>
    <NenCan c="#4A4A40" />
    <Glow x={540} y={500} r={600} k={0.5} />
    <g transform="translate(540 1040) rotate(-4)">
      <rect x={-420} y={-520} width={840} height={1040} fill="#F2ECDA" stroke={LINE} strokeWidth={6} />
      <line x1={0} y1={-520} x2={0} y2={520} stroke="#B8A880" strokeWidth={6} />
      {Array.from({ length: 11 }).map((_, k) => (
        <g key={k}>
          <line x1={-380} y1={-430 + k * 84} x2={380} y2={-430 + k * 84} stroke="#A8B8D0" strokeWidth={3} />
          <rect x={-360} y={-470 + k * 84} width={120} height={30} fill="#2A3A8A" opacity={0.7} />
          <rect x={-200} y={-470 + k * 84} width={150} height={30} fill="#2A3A8A" opacity={0.5} />
          <path d={`M60 ${-462 + k * 84} l20 20 l40 -40`} stroke="#B8302A" strokeWidth={7} fill="none" />
        </g>
      ))}
    </g>
  </g>
);

/** Bản 2: khăn phủ diện đỏ mở nếp chéo trên chiếu, trong nếp là cuộn tiền buộc chun và mảnh giấy gấp tư (giay: cận mảnh giấy chữ viết tay) */
const KhanTien: React.FC<{ giay?: boolean }> = ({ giay }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 60], [0, 1], { extrapolateRight: "clamp" });
  if (giay)
    return (
      <g>
        <NenCan c="#6A4A30" />
        <Glow x={540} y={900} r={600} k={0.6} />
        <path d="M0 1500 Q540 1440 1080 1500 L1080 1920 L0 1920Z" fill="#C8302A" stroke={LINE} strokeWidth={6} />
        <g transform={`translate(540 960) rotate(${-3 + Math.sin(f / 30)})`}>
          <rect x={-380} y={-460} width={760} height={920} fill="#F2ECD8" stroke={LINE} strokeWidth={6} />
          <line x1={0} y1={-460} x2={0} y2={460} stroke="#D8D0B8" strokeWidth={4} />
          <line x1={-380} y1={0} x2={380} y2={0} stroke="#D8D0B8" strokeWidth={4} />
          {Array.from({ length: 13 }).map((_, k) => <line key={k} x1={-350} y1={-380 + k * 64} x2={350} y2={-380 + k * 64} stroke="#A8B8D0" strokeWidth={2} />)}
          <line x1={-300} y1={-440} x2={-300} y2={440} stroke="#D89090" strokeWidth={3} />
          {/* nét chữ viết tay run, mực tím */}
          {Array.from({ length: 6 }).map((_, k) => {
            const len = [560, 600, 520, 590, 480, 300][k];
            const show = interpolate(f, [k * 12, k * 12 + 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const d = Array.from({ length: 14 }).map((__, i) => `${i ? "L" : "M"}${-280 + (i * len) / 13} ${-396 + k * 128 + Math.sin(i * 1.7 + k) * 10}`).join(" ");
            return <path key={k} d={d} stroke="#4A3A8A" strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={len * 1.2} strokeDashoffset={len * 1.2 * (1 - show)} />;
          })}
        </g>
      </g>
    );
  return (
    <g>
      <NenCan c="#5A3A2A" />
      <Glow x={540} y={1000} r={600} k={0.7} />
      {/* chiếu */}
      <path d="M0 700 L1080 700 L1080 1920 L0 1920Z" fill="#C8A060" />
      {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={i * 52} y1={700} x2={i * 52} y2={1920} stroke="#9A7A40" strokeWidth={3} />)}
      {/* khăn đỏ trải, hai vạt nếp chéo đang mở ra */}
      <g transform="translate(540 1200)">
        <path d="M-460 -380 L460 -380 L500 400 L-500 400Z" fill="#C8302A" stroke={LINE} strokeWidth={7} />
        <path d="M-500 400 L500 400" stroke={GOLD} strokeWidth={16} />
        {Array.from({ length: 16 }).map((_, k) => <line key={k} x1={-470 + k * 62} y1={404} x2={-470 + k * 62} y2={470} stroke={GOLD} strokeWidth={6} />)}
        {/* vạt nếp gấp lật ra hai bên */}
        <path d={`M-40 -330 L${-40 - 300 * t} ${-330 + 60 * t} L${-40 - 300 * t} ${250 - 40 * t} L-40 250Z`} fill="#A82420" stroke={LINE} strokeWidth={5} />
        <path d={`M40 -330 L${40 + 300 * t} ${-330 + 60 * t} L${40 + 300 * t} ${250 - 40 * t} L40 250Z`} fill="#A82420" stroke={LINE} strokeWidth={5} />
        {/* cuộn tiền polymer buộc chun */}
        <g transform="translate(-60 -20)" opacity={t}>
          {[0, 1, 2].map((k) => (
            <g key={k} transform={`translate(${k * 70 - 70} ${k * 26 - 30}) rotate(${k * 6 - 6})`}>
              <rect x={-60} y={-150} width={120} height={300} rx={40} fill={k === 1 ? "#B8664A" : "#3A8AB0"} stroke={LINE} strokeWidth={5} />
              <path d="M-60 -60 q60 18 120 0 M-60 40 q60 18 120 0" stroke="#FFFFFF" strokeWidth={4} opacity={0.4} fill="none" />
              <rect x={-64} y={-12} width={128} height={20} fill="#D8B040" stroke={LINE} strokeWidth={3} />
            </g>
          ))}
        </g>
        {/* mảnh giấy học trò gấp tư */}
        <g transform="translate(230 120) rotate(14)" opacity={t}>
          <rect x={-110} y={-80} width={220} height={160} fill="#F2ECD8" stroke={LINE} strokeWidth={5} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M-90 ${-50 + k * 32} q40 -8 80 0 q40 8 90 -2`} stroke="#4A3A8A" strokeWidth={4} fill="none" />)}
        </g>
      </g>
      {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={300 + k * 120 + Math.sin(f / 6 + k) * 8} cy={900 - (k % 2) * 40} r={4} fill="#FFF2B0" opacity={0.5 + Math.sin(f / 5 + k) * 0.4} />)}
    </g>
  );
};

const CLOSEUP_DTM_LIST: Record<string, [string, React.FC]> = {
  khanTien: ["khăn phủ diện đỏ mở nếp chéo: cuộn tiền buộc chun và mảnh giấy gấp tư", () => <KhanTien />],
  giayMe: ["mảnh giấy học trò, nét chữ viết tay run của mẹ, mực tím, đặt trên khăn đỏ", () => <KhanTien giay />],
  khanhDong: ["cái khánh đồng nhỏ trên dây đỏ đung đưa trong bóng tối", KhanhCan],
  homAo: ["hòm gỗ mở: khăn chầu áo ngự nhiều màu kim tuyến, khăn phủ diện đỏ tua vàng trên cùng", HomAo],
  khanMe: ["bàn tay người mẹ gấp nếp chéo khăn phủ diện đỏ trước trán", KhanMe],
  khanMit: ["đầu bé gái trùm khăn đỏ, bàn tay nhỏ gấp nếp chéo trước trán", KhanMit],
  tayNam: ["bàn tay già gầy của mẹ nắm tay con trên chăn", TayNam],
  tuongBao: ["pho tượng Mẫu áo đỏ bị quấn bao tải, buộc dây chun đỏ", TuongBao],
  xapTien: ["xấp tiền polymer trong tay người đếm", XapTien],
  toDe: ["tờ kết quả xổ số và tờ ghi đề vò nhàu", ToDe],
  toLich: ["tờ lịch bóc có phép cộng bút bi, cái bút bi", ToLich],
  tiviBuoc: ["ti vi buộc dây chun đỏ trên yên xe máy", TiviBuoc],
  nenHuong: ["nén hương trong hai bàn tay chắp run trong tối", NenHuong],
  soTraGop: ["cuốn sổ ghi nợ trả góp, mỗi tháng một dấu tích", SoNo],
};
export const CLOSEUP_DTM = Object.keys(CLOSEUP_DTM_LIST);
export const CLOSEUP_DTM_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_DTM_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupDTM: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_DTM_LIST[item]?.[1];
  return C ? <C /> : null;
};
