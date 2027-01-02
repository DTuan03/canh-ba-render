import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Bg, DenDau, Glow } from "./Scenery12";
import { DenBao } from "./SceneryChiVe4";

/* "Chị tôi về ăn giỗ" (series 2, Hà Nam Ninh 1987): nhà tranh vách đất, gian giữa có bàn thờ chị Hằng,
 * buồng Lan nhìn ra bậc cửa, ao đình cây gạo, bàn viết thư năm 2026, và các cận cảnh "nước".
 * Luật hình mục 02: ba lớp, nhiều đồ đúng thời, ánh sáng có nguồn (đèn dầu, trăng), chuyển động nhỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/* Mái rạ nhìn từ trong: kèo tre, lớp rạ */
const MaiRa: React.FC<{ y?: number }> = ({ y = 0 }) => (
  <g>
    <rect x={0} y={y} width={W} height={150} fill="#6A5232" />
    {Array.from({ length: 60 }).map((_, i) => (
      <line key={i} x1={(i * 19) % W} y1={y} x2={((i * 19) % W) + 14} y2={y + 150} stroke="#8A6E42" strokeWidth={3} opacity={0.6} />
    ))}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={0} y={y + 30 + k * 34} width={W} height={10} fill="#4E3A22" opacity={0.7} />)}
    <rect x={0} y={y + 146} width={W} height={26} fill="#4A3420" stroke={LINE} strokeWidth={4} />
  </g>
);

/* Vách đất trát rơm, loang, nứt */
const VachDat: React.FC<{ y0?: number; y1?: number; c?: string }> = ({ y0 = 160, y1 = 1320, c = "#9A7E58" }) => (
  <g>
    <rect x={0} y={y0} width={W} height={y1 - y0} fill={c} />
    {Array.from({ length: 16 }).map((_, i) => (
      <ellipse key={i} cx={(i * 263) % 1080} cy={y0 + 80 + ((i * 197) % (y1 - y0 - 120))} rx={50 + (i % 4) * 30} ry={26 + (i % 3) * 18} fill="#7A6244" opacity={0.35} />
    ))}
    {Array.from({ length: 40 }).map((_, i) => (
      <line key={`r${i}`} x1={(i * 131) % 1080} y1={y0 + ((i * 89) % (y1 - y0))} x2={((i * 131) % 1080) + 18} y2={y0 + ((i * 89) % (y1 - y0)) + 5} stroke="#C8AC70" strokeWidth={2} opacity={0.45} />
    ))}
    <path d={`M780 ${y0 + 200} l20 60 l-14 50 l26 70`} stroke="#5A4630" strokeWidth={3} fill="none" opacity={0.6} />
  </g>
);

/* Nền đất nện */
const NenDat: React.FC<{ y?: number; c?: string }> = ({ y = 1320, c = "#5A4634" }) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill={c} />
    {Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={(i * 151) % 1080} cy={y + 30 + ((i * 89) % (H - y - 40))} r={3 + (i % 3)} fill="#3E3024" />)}
  </g>
);

/* Ảnh thờ cô gái tóc dài (ảnh đen trắng, khung gỗ) */
const AnhTho: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-96} width={140} height={190} fill="#5A3420" stroke={LINE} strokeWidth={4} />
    <rect x={-56} y={-82} width={112} height={162} fill="#D8D2C4" />
    <path d="M-40 80 Q-44 -10 -30 -40 L30 -40 Q44 -10 40 80Z" fill="#2A2624" />
    <ellipse cx={0} cy={-26} rx={24} ry={30} fill="#BDB4A4" />
    <path d="M-26 -30 Q-24 -60 0 -60 Q24 -60 26 -30 Q14 -48 0 -46 Q-14 -48 -26 -30Z" fill="#2A2624" />
    <path d="M-36 80 Q0 20 36 80Z" fill="#8A8A86" />
    <path d="M-60 -90 L-40 -100 M60 -90 L40 -100" stroke="#2A2624" strokeWidth={6} />
  </g>
);

/* Ảnh thờ người lớn (đen trắng, khung gỗ): man = đàn ông tóc ngắn, áo quân phục; old = bà, khăn mỏ quạ */
const AnhNguoi: React.FC<{ x: number; y: number; s?: number; kind: "man" | "old" }> = ({ x, y, s = 1, kind }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-96} width={140} height={190} fill="#5A3420" stroke={LINE} strokeWidth={4} />
    <rect x={-56} y={-82} width={112} height={162} fill="#D8D2C4" />
    <path d="M-46 80 Q-44 20 -20 6 L20 6 Q44 20 46 80Z" fill={kind === "man" ? "#6E6E62" : "#4A4642"} />
    {kind === "man" && <path d="M-14 8 L0 30 L14 8" stroke="#3A3A34" strokeWidth={4} fill="none" />}
    <ellipse cx={0} cy={-24} rx={26} ry={32} fill="#BDB4A4" />
    {kind === "man" ? (
      <path d="M-26 -30 Q-26 -60 0 -60 Q26 -60 26 -30 Q14 -46 0 -44 Q-14 -46 -26 -30Z" fill="#2A2624" />
    ) : (
      <path d="M-34 -24 Q-30 -66 0 -66 Q30 -66 34 -24 L24 -40 Q0 -52 -24 -40Z" fill="#2A2624" />
    )}
    <path d="M-60 -90 L-40 -100 M60 -90 L40 -100" stroke="#2A2624" strokeWidth={6} />
  </g>
);

/* Bát cơm có đôi đũa; full: 1 = đầy, 0.5 = vơi một nửa */
export const BatCom: React.FC<{ x: number; y: number; s?: number; full?: number }> = ({ x, y, s = 1, full = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={36} rx={44} ry={8} fill="#000" opacity={0.25} />
    <path d="M-50 0 Q-46 36 0 40 Q46 36 50 0Z" fill="#E8E4D8" stroke={LINE} strokeWidth={3} />
    <path d="M-44 10 Q0 18 44 10" stroke="#3A6A9A" strokeWidth={3} fill="none" />
    {full > 0.7 ? (
      <path d="M-48 0 Q-40 -34 0 -38 Q40 -34 48 0Z" fill="#F8F6EE" stroke={LINE} strokeWidth={2.5} />
    ) : (
      <g>
        <ellipse cx={0} cy={0} rx={48} ry={9} fill="#F8F6EE" stroke={LINE} strokeWidth={2.5} />
        <path d="M-30 -2 Q-20 -12 -6 -6 Q4 -14 18 -4" stroke="#DCD8CC" strokeWidth={3} fill="none" />
      </g>
    )}
    <rect x={-62} y={-14 - (full > 0.7 ? 26 : 4)} width={124} height={5} rx={2} fill="#C89A5A" stroke={LINE} strokeWidth={1.5} transform="rotate(-4)" />
    <rect x={-60} y={-6 - (full > 0.7 ? 26 : 4)} width={122} height={5} rx={2} fill="#C89A5A" stroke={LINE} strokeWidth={1.5} transform="rotate(-2)" />
  </g>
);

/* Vũng nước loang trên nền đất (lan dần) */
/* Lớp đêm nhẹ cho nhà tranh: vẫn ra màu đêm nhưng nhìn rõ đồ vật, nhân vật */
const DemNhe: React.FC<{ deep?: boolean }> = ({ deep }) => (
  <g>
    <rect width={W} height={H} fill="#7484B8" style={{ mixBlendMode: "multiply" }} />
    <rect width={W} height={H} fill="#040814" opacity={deep ? 0.2 : 0.08} />
  </g>
);

const VungNuoc: React.FC<{ x: number; y: number; s?: number; grow?: boolean }> = ({ x, y, s = 1, grow }) => {
  const f = useCurrentFrame();
  const g = grow ? Math.min(1, 0.6 + f / 300) : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * g})`}>
      <path d="M-120 0 Q-110 -26 -40 -28 Q20 -40 80 -22 Q140 -10 118 10 Q90 30 10 26 Q-90 30 -120 0Z" fill="#1C2228" stroke="#8AA0B0" strokeWidth={3} opacity={0.92} />
      <path d="M-80 -12 Q-20 -24 40 -14" stroke="#C8DCE8" strokeWidth={5} fill="none" opacity={0.7} />
      <ellipse cx={30} cy={-4} rx={22} ry={5} fill="#F0D890" opacity={0.55 + 0.15 * Math.sin(f / 7)} />
      <ellipse cx={-50} cy={8} rx={10} ry={3} fill="#E8F0F4" opacity={0.4} />
    </g>
  );
};

/* Vệt chân trần ướt trên nền đất, đi theo hướng (dx,dy) */
const VetChan: React.FC<{ x0: number; y0: number; x1: number; y1: number; n?: number; s?: number; c?: string }> = ({ x0, y0, x1, y1, n = 7, s = 1, c = "#2A2424" }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const t = i / (n - 1);
      const x = x0 + (x1 - x0) * t + (i % 2 ? 18 : -18) * s * (1 - t * 0.5);
      const y = y0 + (y1 - y0) * t;
      const sc = s * (1 - t * 0.55);
      const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI + 90;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${ang}) scale(${sc})`} opacity={0.85 - t * 0.35}>
          <ellipse cx={0} cy={0} rx={13} ry={24} fill={c} />
          {[-9, -3, 3, 9].map((tx, k) => <circle key={k} cx={tx} cy={-30 + Math.abs(tx) * 0.4} r={k === 0 ? 4.5 : 3.2} fill={c} />)}
        </g>
      );
    })}
  </g>
);

/* ---------- Gian giữa nhà tranh: bàn thờ chị Hằng, cửa buồng bên phải ----------
 * variants: night (đêm, đèn dầu trên bàn thờ) · dim (đèn vặn nhỏ, tối hơn) · full (bát cơm đầy) · half (bát cơm vơi nửa)
 *           · puddle (vũng nước dưới chân bàn thờ) · tray (mâm cơm giỗ trên bàn) · day (ban ngày) */
export const NhaTranh: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const night = has("night") || has("dim");
  const f = useCurrentFrame();
  const flick = 1 + Math.sin(f / 3) * 0.06;
  return (
    <g>
      <Bg c="#5A4636" light="#FFB860" lx={520} ly={900} k={0} />
      <VachDat />
      <MaiRa />
      {/* cột tre, xà */}
      {[60, 1000].map((x) => <rect key={x} x={x} y={150} width={34} height={1180} fill="#8A7040" stroke={LINE} strokeWidth={4} />)}
      {[400, 700, 1000].map((y) => [60, 1000].map((x) => <rect key={`${x}${y}`} x={x - 2} y={y} width={38} height={8} fill="#5A4426" />))}
      {/* cửa sổ con song tre bên trái, ngoài trời */}
      <g>
        <rect x={150} y={360} width={200} height={260} fill={night ? "#1A2440" : "#C8D8C0"} stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={170 + i * 38} y={360} width={10} height={260} fill="#6A5432" stroke={LINE} strokeWidth={2} />)}
      </g>
      {/* lịch tờ, nón treo, áo treo */}
      <rect x={420} y={340} width={90} height={130} fill="#E8E0CC" stroke={LINE} strokeWidth={3} />
      <rect x={420} y={340} width={90} height={30} fill="#B03A2A" />
      <path d="M860 420 L930 350 L1000 420Z" fill="#C8A86A" stroke={LINE} strokeWidth={4} transform="translate(-60 0)" />
      {/* cửa buồng bên phải: khung tre, tấm rèm vải xanh vén một bên, bậc cửa đất */}
      <g>
        <rect x={810} y={520} width={180} height={800} fill="#140E0A" stroke={LINE} strokeWidth={5} />
        <path d="M810 520 L900 520 Q880 800 840 1000 L810 1000Z" fill="#3E5A5E" stroke={LINE} strokeWidth={3} opacity={0.95} />
        <rect x={790} y={1300} width={220} height={40} rx={6} fill="#6A5440" stroke={LINE} strokeWidth={4} />
      </g>
      <NenDat />
      {/* bàn thờ: bàn gỗ mộc kê sát vách */}
      <g>
        <rect x={210} y={1000} width={540} height={34} fill="#6A3E22" stroke={LINE} strokeWidth={4} />
        {[230, 710].map((x) => <rect key={x} x={x} y={1034} width={26} height={300} fill="#5A3420" stroke={LINE} strokeWidth={3} />)}
        <rect x={230} y={1220} width={506} height={16} fill="#5A3420" stroke={LINE} strokeWidth={3} />
        <AnhTho x={has("anhBo") ? 400 : 480} y={860} s={has("anhBo") ? 0.92 : 1.05} />
        {has("anhBo") && <AnhNguoi x={570} y={860} s={0.92} kind="man" />}
        {has("anhMe") && <AnhNguoi x={260} y={880} s={0.8} kind="old" />}
        {/* bát hương sứ, ba nén hương, khói */}
        <g transform="translate(480 994)">
          <path d="M-34 0 Q-30 -40 0 -42 Q30 -40 34 0Z" fill="#D8D0B8" stroke={LINE} strokeWidth={3} />
          {[-10, 0, 10].map((x) => <line key={x} x1={x} y1={-40} x2={x * 1.4} y2={-120} stroke="#B03A2A" strokeWidth={3} />)}
          {[-10, 0, 10].map((x) => <circle key={`e${x}`} cx={x * 1.4} cy={-121} r={2.5} fill="#F6B53C" />)}
          {[0, 1].map((k) => <path key={k} d={`M${k * 10 - 4} -124 q${10 + Math.sin(f / 15 + k) * 8} -40 ${-6} -90 q-14 -40 ${6 + Math.sin(f / 19 + k) * 10} -100`} stroke="#D8D4CC" strokeWidth={4} fill="none" opacity={0.35} />)}
        </g>
        {/* mâm cơm giỗ */}
        {has("tray") && (
          <g transform="translate(330 990)">
            <ellipse cx={0} cy={0} rx={96} ry={18} fill="#8A5A30" stroke={LINE} strokeWidth={3} />
            <ellipse cx={-36} cy={-12} rx={26} ry={10} fill="#E8E0C8" stroke={LINE} strokeWidth={2} />
            <ellipse cx={-36} cy={-14} rx={20} ry={6} fill="#C88A4A" />
            <ellipse cx={30} cy={-10} rx={32} ry={10} fill="#E8E0C8" stroke={LINE} strokeWidth={2} />
            <path d="M8 -14 Q30 -26 52 -14" fill="#6A9A4A" />
          </g>
        )}
        {(has("full") || has("half")) && <BatCom x={620} y={975} s={0.9} full={has("half") ? 0.5 : 1} />}
        <DenDau x={690} y={998} s={0.62} oil={0.5} flame={night ? (has("dim") ? 0.55 : 1) * flick : 0} />
      </g>
      {/* lễ tiễn vong: mâm cỗ (gà luộc, xôi, chén rượu), hai cây nến, hương cắm kín bát, chiếu trải giữa nhà */}
      {has("le") && (
        <g>
          <g transform="translate(350 988)">
            <ellipse cx={0} cy={0} rx={110} ry={20} fill="#8A5A30" stroke={LINE} strokeWidth={3} />
            <path d="M-80 -6 Q-70 -60 -20 -60 Q10 -64 20 -30 Q30 -10 -10 -4Z" fill="#E8B850" stroke={LINE} strokeWidth={3} />
            <path d="M-20 -60 q10 -20 24 -14" stroke="#C83A2A" strokeWidth={6} fill="none" />
            <path d="M24 -4 Q30 -44 64 -44 Q96 -40 96 -4Z" fill="#F0E8C8" stroke={LINE} strokeWidth={3} />
            {[0, 1, 2].map((k) => <path key={k} d={`M${-96 + k * 22} 8 l8 -16 l8 16Z`} fill="#E8E0CC" stroke={LINE} strokeWidth={1.5} />)}
          </g>
          {[260, 700].map((x) => (
            <g key={x} transform={`translate(${x} 996)`}>
              <rect x={-10} y={-70} width={20} height={70} fill="#D83A2A" stroke={LINE} strokeWidth={2} />
              <path d={`M0 -72 q-8 -14 0 -${26 + Math.sin(f / 3 + x) * 4} q8 12 0 ${26 + Math.sin(f / 3 + x) * 4}Z`} fill="#FFD060" />
            </g>
          ))}
          <g transform="translate(480 950)">
            {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={(i - 6) * 4} y1={0} x2={(i - 6) * 9} y2={-90 - (i % 3) * 10} stroke="#B03A2A" strokeWidth={2.5} />)}
            {Array.from({ length: 13 }).map((_, i) => <circle key={`e${i}`} cx={(i - 6) * 9} cy={-91 - (i % 3) * 10} r={2.5} fill="#F6B53C" />)}
          </g>
          {Array.from({ length: 5 }).map((_, k) => <path key={k} d={`M${470 + k * 6} 850 q${20 + Math.sin(f / 13 + k) * 16} -80 ${-20} -180 q-30 -80 ${10 + Math.sin(f / 17 + k) * 20} -200`} stroke="#E0DCD4" strokeWidth={7} fill="none" opacity={0.3} />)}
          <path d="M120 1560 L960 1560 L1040 1800 L40 1800Z" fill="#B89A5A" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={110 - i * 10} y1={1580 + i * 28} x2={970 + i * 10} y2={1580 + i * 28} stroke="#8A3A2A" strokeWidth={3} opacity={0.4} />)}
        </g>
      )}
      {has("puddle") && <VungNuoc x={470} y={1420} s={1.4} grow />}
      {/* chõng tre, cái điếu cày dựa cột */}
      <rect x={40} y={1500} width={300} height={24} fill="#B89A5A" stroke={LINE} strokeWidth={3} />
      {[60, 310].map((x) => <rect key={x} x={x} y={1524} width={14} height={120} fill="#8A7040" />)}
      <rect x={1010} y={1180} width={18} height={160} fill="#A08850" stroke={LINE} strokeWidth={2} transform="rotate(-8 1019 1260)" />
      {night ? (
        <>
          <DemNhe deep={has("dim")} />
          <Glow x={690} y={930} r={(has("dim") ? 520 : 760) * flick} k={has("dim") ? 0.75 : 1} />
        </>
      ) : (
        <rect width={W} height={H} fill="#FFF0D0" opacity={0.06} />
      )}
      {/* khói hương đặc lại, cuộn về góc trái (sau cột) */}
      {has("smoke") &&
        Array.from({ length: 9 }).map((_, i) => {
          const t = ((f * 0.7 + i * 40) % 360) / 360;
          return <ellipse key={i} cx={480 - t * 330 + Math.sin(f / 20 + i) * 30} cy={880 - t * 260 + i * 30} rx={120 + t * 120} ry={70 + t * 60} fill="#D8D4CC" opacity={0.22 * (1 - t * 0.4)} />;
        })}
      {/* đèn tắt phụt: chỉ còn đầu hương đỏ và hai ngọn nến tàn */}
      {has("out") && (
        <g>
          <rect width={W} height={H} fill="#030306" opacity={0.93} />
          {Array.from({ length: 13 }).map((_, i) => <circle key={i} cx={480 + (i - 6) * 9} cy={859 - (i % 3) * 10} r={4} fill="#FF7A2A" opacity={0.7 + 0.3 * Math.sin(f / 5 + i)} />)}
          {[480, 493, 467].map((x) => <circle key={x} cx={x} cy={873} r={3} fill="#FF7A2A" />)}
        </g>
      )}
    </g>
  );
};

/* ---------- Buồng Lan: giường tre mắc màn bên trái, cửa buồng mở ra gian ngoài, BẬC CỬA ở giữa khung ----------
 * Người ngồi ở bậc cửa: actor sit back, x≈0.62, y≈1560, size≈600. Người nằm trên giường: lie, x≈0.24, y≈1300, size 520.
 * variants: moon (trăng hắt vào gian ngoài) · wet (bậc cửa ướt một khoảng) · trail (vệt chân ướt từ bậc cửa đi ra, phía ao)
 *           · drip (giọt nước rơi giữa khung) · dark (tối hẳn) · day (sáng sớm) */
export const BuongTranh: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  return (
    <g>
      <rect width={W} height={H} fill={day ? "#8A7458" : "#2A2230"} />
      <VachDat c={day ? "#9A7E58" : "#4A3E44"} />
      <MaiRa />
      {/* khung cửa buồng, nhìn ra gian ngoài: thấy cột, cửa ngõ sau mở, trăng ngoài sân */}
      <g>
        <rect x={470} y={420} width={400} height={900} fill={day ? "#C8B48A" : "#18203A"} stroke={LINE} strokeWidth={6} />
        {/* gian ngoài: nền, khung cửa ngõ sau mở ra vườn chuối, trăng */}
        <rect x={470} y={1050} width={400} height={270} fill={day ? "#8A7050" : "#1E2232"} />
        <rect x={600} y={620} width={150} height={430} fill={day ? "#D8E0C8" : "#2E3C66"} stroke={LINE} strokeWidth={4} />
        {!day && <circle cx={700} cy={700} r={34} fill="#F4EED4" opacity={0.9} />}
        <path d="M600 1000 Q640 900 620 820 M720 1000 Q700 880 750 800" stroke={day ? "#4A6A3A" : "#141C2E"} strokeWidth={22} fill="none" />
        {/* vệt trăng đổ từ cửa ngõ sau xuống nền gian ngoài, tới bậc cửa */}
        {(has("moon") || !day) && <path d="M600 1050 L750 1050 L800 1320 L560 1320Z" fill="#B8C8F0" opacity={has("moon") ? 0.28 : 0.12} />}
        <rect x={470} y={420} width={400} height={18} fill="#2A1A10" />
      </g>
      {/* cửa liếp tre đóng kín khung cửa, then gỗ cài ngang */}
      {has("liep") && (
        <g>
          {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={470 + i * 40} y={420} width={38} height={900} fill={day ? "#9A8458" : "#4A3E30"} stroke={LINE} strokeWidth={2} />)}
          <rect x={480} y={840} width={380} height={30} rx={8} fill={day ? "#7A5A34" : "#5A4428"} stroke={LINE} strokeWidth={4} transform={`translate(${f % 60 < 5 ? Math.sin(f) * 5 : 0} 0)`} />
        </g>
      )}
      {/* bậc cửa đất ngay trước khung cửa */}
      <path d="M430 1320 L910 1320 L960 1420 L380 1420Z" fill={day ? "#7A6248" : "#4A3C38"} stroke={LINE} strokeWidth={5} />
      {has("wet") && <ellipse cx={680} cy={1380} rx={150} ry={26} fill="#1A1416" opacity={0.85} />}
      {has("wet") && <ellipse cx={650} cy={1374} rx={60} ry={6} fill="#9FB4C4" opacity={0.35} />}
      <NenDat y={1420} c={day ? "#5A4634" : "#2E2628"} />
      {has("bedwet") && <VungNuoc x={300} y={1520} s={1.5} />}
      {has("trail") && <VetChan x0={700} y0={1300} x1={690} y1={1080} n={6} s={0.7} c={day ? "#3A2E28" : "#141012"} />}
      {/* giường tre mắc màn tuyn bên trái */}
      <g>
        <rect x={0} y={1180} width={420} height={40} fill="#A08850" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 42} y1={1180} x2={i * 42} y2={1220} stroke="#7A6438" strokeWidth={3} />)}
        <rect x={380} y={1220} width={26} height={220} fill="#7A6438" stroke={LINE} strokeWidth={3} />
        <rect x={0} y={560} width={420} height={640} fill="#E8E4DA" opacity={0.22} />
        {Array.from({ length: 18 }).map((_, i) => <line key={`m${i}`} x1={i * 24} y1={560} x2={i * 24} y2={1200} stroke="#F4F1EA" strokeWidth={1.5} opacity={0.35} />)}
        <path d="M0 560 L420 560 L420 1200" stroke="#E8E4DA" strokeWidth={4} fill="none" opacity={0.5} />
        <rect x={20} y={1150} width={140} height={40} rx={14} fill="#B8B0A0" stroke={LINE} strokeWidth={3} />
      </g>
      {/* cái hòm gỗ nhỏ, chum nước góc phải */}
      <rect x={930} y={1240} width={150} height={110} fill="#6A4A2A" stroke={LINE} strokeWidth={4} />
      <ellipse cx={1000} cy={1560} rx={70} ry={20} fill="#000" opacity={0.25} />
      {/* giọt nước rơi giữa khung (lạnh gáy) */}
      {has("drip") &&
        [0, 1, 2].map((k) => {
          const t = ((f + k * 17) % 50) / 50;
          return <path key={k} d={`M${520 + k * 30} ${380 + t * 900} q-7 14 0 19 q7 -5 0 -19Z`} fill="#BFD8E8" stroke={LINE} strokeWidth={1.5} opacity={1 - t * 0.4} />;
        })}
      {!day && <DemNhe deep={has("dark")} />}
      {!day && <rect x={470} y={420} width={400} height={1000} fill="#9AB0E0" opacity={has("moon") ? 0.12 : 0.05} style={{ mixBlendMode: "screen" }} />}
      {day && <rect width={W} height={H} fill="#FFF0D0" opacity={0.08} />}
    </g>
  );
};

/* ---------- Ao đình: bậc đá rêu xuống nước, cây gạo đầu ao, mái đình xa (ngoài trời, "night" để thành đêm trăng) ----------
 * variants: ripple (mặt nước gợn vòng giữa ao không có gió) · still (lặng phẳng) */
export const AoDinh: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      {/* trời */}
      <rect width={W} height={900} fill="#C8D4D0" />
      <ellipse cx={760} cy={300} rx={500} ry={200} fill="#E8E8D8" opacity={0.6} />
      {/* lũy tre và mái đình xa bên kia ao */}
      <path d="M0 760 Q60 640 140 700 Q200 600 290 690 Q360 610 430 700 L430 900 L0 900Z" fill="#4E6A44" />
      <path d="M760 720 Q820 620 900 690 Q980 610 1080 680 L1080 900 L760 900Z" fill="#4E6A44" />
      <g transform="translate(600 760)">
        <path d="M-190 40 Q-120 -10 -150 -40 L150 -40 Q120 -10 190 40Z" fill="#5A3A2E" stroke={LINE} strokeWidth={4} />
        <path d="M-160 -40 Q-100 -90 -170 -110 Q-40 -70 0 -110 Q40 -70 170 -110 Q100 -90 160 -40Z" fill="#6A443A" stroke={LINE} strokeWidth={4} />
        <rect x={-140} y={40} width={280} height={80} fill="#A88A6A" stroke={LINE} strokeWidth={4} />
        {[-100, -40, 20, 80].map((x) => <rect key={x} x={x} y={50} width={30} height={70} fill="#4A2E24" />)}
      </g>
      {/* mặt ao */}
      <rect x={0} y={880} width={W} height={1040} fill="#3E5A5A" />
      <rect x={0} y={880} width={W} height={60} fill="#5A7A72" opacity={0.6} />
      {/* bóng đình, bóng tre in nước */}
      <path d="M410 900 L790 900 L760 1060 L440 1060Z" fill="#2E3E3E" opacity={0.6} />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={40 + i * 110 + Math.sin(f / 30 + i) * 10} y1={960 + i * 70} x2={120 + i * 110 + Math.sin(f / 30 + i) * 10} y2={960 + i * 70} stroke="#8AA8A0" strokeWidth={3} opacity={0.35} />
      ))}
      {has("ripple") &&
        [0, 1, 2].map((k) => {
          const r = ((f * 2.2 + k * 110) % 330);
          return <ellipse key={k} cx={560} cy={1240} rx={r} ry={r * 0.28} fill="none" stroke="#C8DCD8" strokeWidth={4} opacity={0.5 * (1 - r / 330)} />;
        })}
      {/* bèo tây sát bờ */}
      {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={60 + (i % 3) * 60} cy={1100 + Math.floor(i / 3) * 50} rx={30} ry={12} fill="#4E7A3E" stroke={LINE} strokeWidth={2} />)}
      {/* cây gạo đầu ao bên trái: thân xù xì, cành khẳng khiu, vài bông đỏ */}
      <g>
        <path d="M120 1500 Q150 1100 130 700 Q120 500 160 300 L230 300 Q200 520 220 720 Q250 1100 250 1500Z" fill="#5A4A3A" stroke={LINE} strokeWidth={5} />
        {[[180, 420, -200, 300], [190, 360, 140, 120], [200, 560, 380, 440], [170, 300, -60, 80]].map(([x, y, dx, dy], i) => (
          <path key={i} d={`M${x} ${y} q${dx / 2} ${-dy / 3} ${dx} ${-dy}`} stroke="#4A3C30" strokeWidth={22 - i * 3} fill="none" strokeLinecap="round" />
        ))}
        {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={40 + ((i * 97) % 520)} cy={140 + ((i * 61) % 300)} r={10} fill="#C83A2A" opacity={0.85} />)}
        {Array.from({ length: 8 }).map((_, i) => <circle key={`l${i}`} cx={60 + ((i * 131) % 480)} cy={180 + ((i * 83) % 260)} r={26} fill="#4E6A3E" opacity={0.7} />)}
      </g>
      {/* bậc đá rêu xuống nước ở tiền cảnh phải (actor đứng ngập: x≈0.62, y≈1640, wade) */}
      <g>
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <path d={`M${560 + k * 40} ${1500 + k * 110} L1080 ${1500 + k * 110} L1080 ${1560 + k * 110} L${540 + k * 40} ${1560 + k * 110}Z`} fill={k < 2 ? "#8A8478" : "#5E6A5E"} stroke={LINE} strokeWidth={4} />
            <path d={`M${580 + k * 40} ${1508 + k * 110} Q${760 + k * 40} ${1500 + k * 110} 1060 ${1512 + k * 110}`} stroke="#4E7A3E" strokeWidth={8} opacity={0.75} fill="none" />
          </g>
        ))}
        <rect x={500} y={1720} width={580} height={200} fill="#3E5A5A" opacity={0.75} />
      </g>
      <rect x={0} y={1480} width={540} height={440} fill="#5A4A34" opacity={0.0} />
      {/* đêm có người cầm đèn bão, đuốc ra mò ao (tự vẽ màn đêm, không dùng "night") */}
      {has("lamp") && (
        <g>
          <rect width={W} height={H} fill="#28345A" style={{ mixBlendMode: "multiply" }} />
          <rect width={W} height={H} fill="#060A18" opacity={0.35} />
          <DenBao x={700} y={1470} />
          <DenBao x={980} y={1460} />
          <DenBao x={360} y={1180} />
          {[0, 1, 2].map((k) => <ellipse key={k} cx={[700, 980, 360][k]} cy={[1600, 1590, 1300][k]} rx={90} ry={14} fill="#FFC870" opacity={0.25 + 0.1 * Math.sin(f / 5 + k)} />)}
        </g>
      )}
      {/* tảng sáng: sương trắng phủ mặt ao, trời nhạt */}
      {has("dawn") && (
        <g>
          <rect width={W} height={H} fill="#B8C4D0" opacity={0.25} />
          {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={((f * (0.5 + k * 0.2) + k * 360) % 1700) - 300} cy={900 + k * 180} rx={520} ry={70} fill="#EEF0F2" opacity={0.3} />)}
        </g>
      )}
    </g>
  );
};

/* ---------- Bàn viết thư năm 2026: đèn bàn, giấy viết tay, cặp kính, cốc trà, cửa sổ đêm (người ngồi: actor sit x≈0.5 y≈1420 size 760) ---------- */
export const BanThu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  const has = useHas(variant);
  return (
    <g>
      <rect width={W} height={H} fill="#2A2834" />
      <rect x={0} y={0} width={W} height={1300} fill="#3E3C4A" />
      {/* cửa sổ khung nhôm, đêm thị xã, đèn đường */}
      <rect x={560} y={200} width={420} height={520} fill="#141C30" stroke="#8A8A90" strokeWidth={10} />
      <line x1={770} y1={200} x2={770} y2={720} stroke="#8A8A90" strokeWidth={8} />
      {[[620, 560], [700, 600], [860, 540], [920, 620]].map(([x, y], i) => <rect key={i} x={x} y={y} width={30} height={40} fill="#E8C870" opacity={0.6} />)}
      {/* giá sách, ảnh cưới, tờ lịch */}
      <rect x={80} y={260} width={360} height={24} fill="#6A4A30" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={100 + i * 44} y={160} width={34} height={100} fill={["#8A3A2A", "#2E4A6A", "#C8A050", "#4A6A3A", "#6A2A4A", "#3A3A5A", "#A86A3A"][i]} stroke={LINE} strokeWidth={2} />)}
      <rect x={120} y={420} width={160} height={210} fill="#C8B080" stroke={LINE} strokeWidth={4} />
      <rect x={136} y={436} width={128} height={178} fill="#8A8A90" />
      {/* bàn gỗ */}
      <rect x={0} y={1400} width={W} height={60} fill="#7A5236" stroke={LINE} strokeWidth={4} />
      <rect x={0} y={1460} width={W} height={460} fill="#4A3424" />
      {/* giấy viết thư, bút, kính, cốc trà */}
      <g transform="translate(540 1430) rotate(-4)">
        <path d="M-200 -40 L200 -40 L230 40 L-230 40Z" fill="#F4F0E4" stroke={LINE} strokeWidth={3} />
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-180 + i * 6} y1={-26 + i * 11} x2={190 + i * 6} y2={-26 + i * 11} stroke="#4A5A8A" strokeWidth={2} opacity={0.55} />)}
      </g>
      <rect x={700} y={1408} width={150} height={10} rx={5} fill="#2E4A8A" transform="rotate(-18 775 1413)" />
      <g transform="translate(250 1410)">
        <path d="M-30 -60 L30 -60 L24 0 L-24 0Z" fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
        {[0, 1].map((k) => <path key={k} d={`M${k * 14 - 6} -70 q10 -30 -4 -60`} stroke="#E8E4DC" strokeWidth={4} fill="none" opacity={0.3 + 0.2 * Math.sin(f / 20 + k)} />)}
      </g>
      {/* đèn bàn */}
      <g transform="translate(880 1400)">
        <rect x={-50} y={-10} width={100} height={14} rx={5} fill="#3A3A40" />
        <path d="M0 -10 L-40 -260 L60 -330" stroke="#3A3A40" strokeWidth={12} fill="none" />
        <path d="M30 -360 L140 -300 L100 -260 L-10 -320Z" fill="#2E2E34" stroke={LINE} strokeWidth={3} />
      </g>
      {/* ảnh màu cô con gái 16 tuổi tóc dài, khung đứng trên bàn */}
      {has("anhCon") && (
        <g transform="translate(110 1260) rotate(-4)">
          <rect x={-70} y={-150} width={140} height={190} fill="#E8E0D0" stroke={LINE} strokeWidth={4} />
          <rect x={-58} y={-138} width={116} height={160} fill="#9AC0D8" />
          <path d="M-40 22 Q-46 -60 -30 -96 L30 -96 Q46 -60 40 22Z" fill="#1E1A1C" />
          <ellipse cx={0} cy={-86} rx={24} ry={30} fill="#F0D0B4" />
          <path d="M-26 -92 Q-24 -124 0 -124 Q24 -124 26 -92 Q12 -110 0 -108 Q-12 -110 -26 -92Z" fill="#1E1A1C" />
          <path d="M-36 22 Q0 -40 36 22Z" fill="#F4F4F4" />
          <path d="M-8 -78 q8 6 16 0" stroke="#C86A6A" strokeWidth={3} fill="none" />
          <rect x={-20} y={40} width={40} height={60} fill="#C8B080" transform="rotate(20)" />
        </g>
      )}
      <path d="M940 1100 L560 1400 L1080 1400 L1080 1240Z" fill="#FFE8B0" opacity={0.18} />
      <Glow x={780} y={1300} r={700} k={0.7} />
    </g>
  );
};

/* ---------- Cận cảnh ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

/* Bát cơm cúng trước ảnh trong bóng tối, đôi đũa khẽ rung; bát đầy hoặc vơi */
const CBatComDem: React.FC<{ half?: boolean }> = ({ half }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#120C0A" />
      <rect x={0} y={1100} width={W} height={820} fill="#3A2214" />
      <rect x={0} y={1100} width={W} height={20} fill="#5A3420" />
      <g opacity={0.7}>
        <AnhTho x={540} y={640} s={2.4} />
      </g>
      <g transform={`translate(0 ${half ? 0 : Math.sin(f / 2) * (f % 60 < 6 ? 2 : 0)})`}>
        <BatCom x={540} y={1150} s={4} full={half ? 0.5 : 1} />
      </g>
      <Glow x={860} y={1020} r={1100} k={0.95} />
      <rect width={W} height={H} fill="#FFB060" opacity={0.08} style={{ mixBlendMode: "screen" }} />
      <rect width={W} height={H} fill="#2A1A10" opacity={0.18} />
    </g>
  );
};

/* Vũng nước dưới chân bàn thờ, nền đất, chân bàn gỗ */
const CVungNuoc: React.FC = () => (
  <g>
    <NenCan c="#4A3828" />
    {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 151) % 1080} cy={(i * 233) % 1920} r={3 + (i % 3)} fill="#3A2C20" />)}
    <rect x={140} y={0} width={70} height={1100} fill="#5A3420" stroke={LINE} strokeWidth={5} />
    <rect x={860} y={0} width={70} height={1100} fill="#5A3420" stroke={LINE} strokeWidth={5} />
    <VungNuoc x={540} y={1180} s={3.6} grow />
    <rect width={W} height={H} fill="#FFE0B0" opacity={0.05} />
  </g>
);

/* Đuôi tóc ướt rủ xuống bậc đất, nước nhỏ từng giọt, vết ướt loang dần */
const CTocNhoNuoc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#161A26" />
      <path d="M0 1380 L1080 1380 L1080 1920 L0 1920Z" fill="#3A302E" />
      <ellipse cx={560} cy={1500} rx={120 + Math.min(120, f / 3)} ry={26 + Math.min(18, f / 12)} fill="#141012" opacity={0.85} />
      {/* lưng áo cánh xanh và tóc */}
      <path d="M250 0 L830 0 L860 900 L220 900Z" fill="#3E6A7A" />
      <path d="M320 0 Q300 500 380 1200 Q560 1260 740 1200 Q820 500 780 0Z" fill="#0C0A0C" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${370 + i * 45} 0 q${i % 2 ? 14 : -14} 600 ${i % 2 ? -10 : 10} 1200`} stroke="#2A2830" strokeWidth={4} fill="none" />)}
      {[0, 1, 2].map((k) => {
        const t = ((f + k * 15) % 45) / 45;
        return <path key={k} d={`M${500 + k * 50} ${1210 + t * 280} q-10 20 0 27 q10 -7 0 -27Z`} fill="#A8C8DC" stroke={LINE} strokeWidth={1.5} opacity={1 - t * 0.3} />;
      })}
      <rect width={W} height={H} fill="#6A7AB0" opacity={0.1} style={{ mixBlendMode: "screen" }} />
    </g>
  );
};

/* Vệt chân ướt trên nền đất từ cửa ngõ sau đi vào, sáng sớm */
const CVetChanUot: React.FC = () => (
  <g>
    <NenCan c="#6A5440" />
    {Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={(i * 151) % 1080} cy={(i * 233) % 1920} r={3 + (i % 3)} fill="#54402E" />)}
    {/* khung cửa ngõ sau ở xa, ra vườn, ao */}
    <rect x={380} y={0} width={320} height={420} fill="#C8D4C0" stroke={LINE} strokeWidth={8} />
    <path d="M380 420 L700 420 L760 520 L320 520Z" fill="#7A6248" stroke={LINE} strokeWidth={5} />
    <VetChan x0={540} y0={1820} x1={540} y1={560} n={8} s={2.2} c="#2E2420" />
    <rect width={W} height={H} fill="#FFF0D0" opacity={0.08} />
  </g>
);

/* Bàn chân trẻ con lấm bùn ao đặt cạnh chum nước, gáo dừa */
const CChanBun: React.FC = () => (
  <g>
    <NenCan c="#8A7A64" />
    <ellipse cx={860} cy={500} rx={260} ry={420} fill="#7A5A3A" stroke={LINE} strokeWidth={8} />
    <ellipse cx={860} cy={120} rx={220} ry={50} fill="#3E5A6A" stroke={LINE} strokeWidth={6} />
    {[360, 600].map((x, i) => (
      <g key={x} transform={`translate(${x} 1300) rotate(${i ? 8 : -6})`}>
        <path d="M-70 -400 L70 -400 L80 120 Q0 200 -90 140Z" fill="#E8C4A0" stroke={LINE} strokeWidth={6} />
        <path d="M-80 -60 L80 -60 L84 130 Q0 200 -90 140Z" fill="#4A3424" opacity={0.85} />
        {[-50, -20, 10, 40].map((tx, k) => <ellipse key={k} cx={tx} cy={170 - Math.abs(tx) * 0.3} rx={k === 0 ? 20 : 15} ry={18} fill="#4A3424" stroke={LINE} strokeWidth={3} />)}
        <path d="M-60 -40 q30 20 60 0" stroke="#4E7A3E" strokeWidth={6} fill="none" />
      </g>
    ))}
    <rect width={W} height={H} fill="#FFF0D0" opacity={0.07} />
  </g>
);

/* Bím tóc tết gọn buộc sợi chun đỏ trên gối */
const CBimToc: React.FC = () => (
  <g>
    <NenCan c="#C8C0B0" />
    <rect x={0} y={1200} width={W} height={720} fill="#8A9AA8" />
    <rect x={120} y={700} width={840} height={520} rx={140} fill="#E8E4DA" stroke={LINE} strokeWidth={8} />
    <g transform="translate(540 380) rotate(18)">
      {Array.from({ length: 9 }).map((_, i) => (
        <ellipse key={i} cx={(i % 2 ? 14 : -14)} cy={i * 110} rx={70 - i * 3} ry={72} fill="#141012" stroke={LINE} strokeWidth={5} />
      ))}
      <rect x={-34} y={980} width={68} height={40} rx={12} fill="#C83A3A" stroke={LINE} strokeWidth={5} />
      <path d="M-20 1020 L-30 1120 L30 1120 L20 1020Z" fill="#141012" stroke={LINE} strokeWidth={4} />
    </g>
    <rect width={W} height={H} fill="#FFF0D0" opacity={0.08} />
  </g>
);

/* Chén rượu hạt mít vỡ trong bàn tay đàn ông, rượu và máu rỉ kẽ tay */
const CChenVo: React.FC = () => (
  <g>
    <NenCan c="#5A4636" />
    <g transform="translate(540 1000)">
      <path d="M-300 160 Q-320 -60 -200 -140 Q-60 -220 120 -160 Q300 -100 300 100 Q260 240 0 260 Q-240 260 -300 160Z" fill="#C89A72" stroke={LINE} strokeWidth={8} />
      {[-180, -80, 20, 120].map((x, i) => <path key={i} d={`M${x} -150 Q${x + 20} -260 ${x + 60} -230 Q${x + 80} -160 ${x + 70} -110`} fill="#C89A72" stroke={LINE} strokeWidth={6} />)}
      {[[-40, -40], [60, -10], [-10, 60]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l40 -20 l10 40 l-30 20Z`} fill="#E8E0CC" stroke={LINE} strokeWidth={4} opacity={0.9} />)}
      <path d="M100 200 q6 60 -4 120" stroke="#8A1E1E" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M-120 210 q10 40 0 80" stroke="#8A1E1E" strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
    <rect width={W} height={H} fill="#1A1020" opacity={0.25} />
  </g>
);

/* Rá gạo đổ tung trên sân đất, gà mổ */
const CRaGao: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#A8845E" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 151) % 1080} cy={(i * 233) % 1920} r={4} fill="#8A6A48" />)}
      <ellipse cx={360} cy={1000} rx={260} ry={110} fill="#C8A060" stroke={LINE} strokeWidth={7} transform="rotate(-20 360 1000)" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={160 + i * 34} y1={930 + (i % 2) * 20} x2={190 + i * 34} y2={1080} stroke="#8A6A3A" strokeWidth={4} transform="rotate(-20 360 1000)" />)}
      {Array.from({ length: 160 }).map((_, i) => <ellipse key={`g${i}`} cx={480 + ((i * 37) % 520)} cy={980 + ((i * 53) % 520)} rx={7} ry={3.5} fill="#F8F4E8" transform={`rotate(${(i * 47) % 180} ${480 + ((i * 37) % 520)} ${980 + ((i * 53) % 520)})`} />)}
      {[0, 1].map((k) => {
        const peck = Math.abs(Math.sin(f / 6 + k * 2)) * 30;
        return (
          <g key={k} transform={`translate(${720 + k * 200} ${1300 + k * 160})`}>
            <ellipse cx={0} cy={0} rx={110} ry={80} fill={k ? "#C8642A" : "#E8D8B8"} stroke={LINE} strokeWidth={6} />
            <path d="M-100 -20 L-160 -100 L-100 -60Z" fill="#2A3A2A" stroke={LINE} strokeWidth={4} />
            <g transform={`translate(80 ${-60 + peck}) rotate(${peck})`}>
              <circle cx={0} cy={0} r={40} fill={k ? "#C8642A" : "#E8D8B8"} stroke={LINE} strokeWidth={5} />
              <path d="M30 0 L64 10 L30 18Z" fill="#E8B030" stroke={LINE} strokeWidth={3} />
              <path d="M-10 -36 q10 -24 24 -6 q10 -20 20 4" fill="#C82A2A" stroke={LINE} strokeWidth={3} />
              <circle cx={12} cy={-6} r={5} fill={LINE} />
            </g>
            {[-30, 30].map((x) => <path key={x} d={`M${x} 70 L${x} 130 M${x} 130 l-16 12 M${x} 130 l16 12`} stroke="#C89030" strokeWidth={6} />)}
          </g>
        );
      })}
      <rect width={W} height={H} fill="#FFF0C0" opacity={0.08} />
    </g>
  );
};

/* Dây phơi trống một khoảng giữa hai bộ quần áo cũ */
const CDayPhoi: React.FC = () => (
  <g>
    <NenCan c="#B8C4C0" />
    <rect x={0} y={1300} width={W} height={620} fill="#9A7A5A" />
    <path d="M0 500 Q540 580 1080 500" stroke="#5A4A3A" strokeWidth={6} fill="none" />
    <path d="M60 515 L260 545 L250 980 L70 960Z" fill="#6A5A4A" stroke={LINE} strokeWidth={5} />
    <path d="M800 545 L1010 515 L1000 920 L810 950Z" fill="#3E5A6A" stroke={LINE} strokeWidth={5} />
    {[440, 640].map((x) => <rect key={x} x={x - 8} y={540} width={16} height={34} fill="#C8A060" stroke={LINE} strokeWidth={3} />)}
    <rect width={W} height={H} fill="#FFF0D0" opacity={0.08} />
  </g>
);

const CLOSEUP18_LIST: Record<string, [string, React.FC]> = {
  batComDem: ["bát cơm cúng đầy, đôi đũa ngang miệng bát, ảnh thờ mờ phía sau, đêm", () => <CBatComDem />],
  batComVoi: ["bát cơm cúng vơi một nửa, đôi đũa vẫn đặt ngay ngắn, ảnh thờ mờ, đêm", () => <CBatComDem half />],
  vungNuoc: ["vũng nước loang trên nền đất giữa hai chân bàn thờ", CVungNuoc],
  tocNhoNuoc: ["đuôi tóc dài ướt sau lưng áo cánh xanh, nước nhỏ từng giọt xuống bậc đất, vết ướt loang", CTocNhoNuoc],
  vetChanUot: ["vệt chân trần ướt trên nền đất, từ cửa ngõ sau đi vào nhà", CVetChanUot],
  chanBun: ["hai bàn chân trẻ con lấm bùn ao, cạnh chum nước", CChanBun],
  bimToc: ["bím tóc tết gọn buộc sợi chun đỏ trên gối", CBimToc],
  chenVo: ["chén rượu vỡ trong bàn tay đàn ông, máu rỉ kẽ tay", CChenVo],
  raGao: ["rá gạo rơi, gạo đổ tung trên sân đất, hai con gà mổ", CRaGao],
  dayPhoi: ["dây phơi trống một khoảng giữa hai bộ quần áo", CDayPhoi],
};
export const CLOSEUP18 = Object.keys(CLOSEUP18_LIST);
export const CLOSEUP18_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP18_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup18: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP18_LIST[item]?.[1];
  return C ? <C /> : null;
};
