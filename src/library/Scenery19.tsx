import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Bg, DenDau, Glow } from "./Scenery12";

/* "Cái tráp của bà" (truyện đơn, Thanh Hà, Hải Dương 1996): buồng thờ nhà ngói có cái tráp sơn son,
 * gian giữa nhìn vào cửa buồng hắt sáng, vườn vải ven sông, hàng đồ cổ Hà Nội, xe khách, và các cận cảnh tráp, chuông, khăn.
 * Luật hình mục 02: ba lớp, nhiều đồ đúng thời, ánh sáng có nguồn (đèn dầu, nến, nắng xiên), chuyển động nhỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const SON = "#9A2A1E"; // sơn son
const THEP = "#C89A3A"; // thếp vàng

/* Lớp đêm: nhuộm lam, vẫn nhìn rõ đồ */
const Dem: React.FC<{ k?: number; c?: string }> = ({ k = 0.12, c = "#6E7EB4" }) => (
  <g>
    <rect width={W} height={H} fill={c} style={{ mixBlendMode: "multiply" }} />
    <rect width={W} height={H} fill="#040814" opacity={k} />
  </g>
);

/* Tường vôi vàng nhà ngói, loang ẩm, chân tường rêu */
const TuongVoi: React.FC<{ y0?: number; y1?: number; c?: string }> = ({ y0 = 140, y1 = 1260, c = "#D8C48A" }) => (
  <g>
    <rect x={0} y={y0} width={W} height={y1 - y0} fill={c} />
    {Array.from({ length: 12 }).map((_, i) => (
      <ellipse key={i} cx={(i * 283) % 1080} cy={y0 + 60 + ((i * 211) % (y1 - y0 - 100))} rx={70 + (i % 3) * 40} ry={40 + (i % 4) * 20} fill="#B09A62" opacity={0.28} />
    ))}
    <rect x={0} y={y1 - 90} width={W} height={90} fill="#7A7A4A" opacity={0.35} />
    <path d={`M160 ${y0 + 300} l14 50 l-10 40 l18 60`} stroke="#8A7646" strokeWidth={3} fill="none" opacity={0.6} />
  </g>
);

/* Xà, kèo gỗ và mái ngói nhìn từ trong */
const XaGo: React.FC = () => (
  <g>
    <rect x={0} y={0} width={W} height={150} fill="#3E2A1C" />
    {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={i * 80} y={0} width={14} height={150} fill="#5A3E28" />)}
    {Array.from({ length: 5 }).map((_, i) => <rect key={`n${i}`} x={0} y={i * 30} width={W} height={4} fill="#2A1C12" />)}
    <rect x={0} y={130} width={W} height={34} fill="#6A4628" stroke={LINE} strokeWidth={4} />
  </g>
);

/* Nền gạch đỏ vuông, sứt mẻ */
const NenGach: React.FC<{ y?: number; c?: string }> = ({ y = 1260, c = "#9A5A3E" }) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill={c} />
    {Array.from({ length: 8 }).map((_, r) => {
      const yy = y + r * r * 14 + r * 30;
      return <line key={r} x1={0} y1={yy} x2={W} y2={yy} stroke="#6A3A26" strokeWidth={3} />;
    })}
    {Array.from({ length: 13 }).map((_, i) => {
      const x = -180 + i * 120;
      return <line key={`v${i}`} x1={540 + (x - 540) * 0.45} y1={y} x2={x} y2={H} stroke="#6A3A26" strokeWidth={3} />;
    })}
    {[[300, 1500], [760, 1700], [180, 1820]].map(([cx, cy], i) => <path key={i} d={`M${cx} ${cy} l30 -10 l20 16 l-34 8Z`} fill="#7A4430" />)}
  </g>
);

/* Chiếu cói hoa đỏ trải nền (hình thang phối cảnh) */
const Chieu: React.FC<{ x0: number; x1: number; y0: number; y1: number; id: string; spread?: number }> = ({ x0, x1, y0, y1, id, spread = 90 }) => (
  <g>
    <defs>
      <pattern id={id} width="30" height="30" patternUnits="userSpaceOnUse">
        <rect width="30" height="30" fill="#CDB57A" />
        <path d="M0 7 H30 M0 22 H30" stroke="#AE9658" strokeWidth={4} />
      </pattern>
    </defs>
    <path d={`M${x0} ${y0} L${x1} ${y0} L${x1 + spread} ${y1} L${x0 - spread} ${y1}Z`} fill={`url(#${id})`} stroke={LINE} strokeWidth={4} />
    <path d={`M${x0 + 30} ${y0 + 24} L${x1 - 30} ${y0 + 24} M${x0 - spread + 40} ${y1 - 26} L${x1 + spread - 40} ${y1 - 26}`} stroke="#B03A2A" strokeWidth={8} opacity={0.75} />
    <path d={`M${(x0 + x1) / 2 - 60} ${(y0 + y1) / 2} l60 -30 l60 30 l-60 30Z`} fill="none" stroke="#B03A2A" strokeWidth={5} opacity={0.6} />
  </g>
);

/* Cái tráp gỗ sơn son thếp vàng, sơn bong; open: nắp dựng, lộ khăn áo màu; empty: mở mà trống */
export const Trap: React.FC<{ x: number; y: number; s?: number; open?: boolean; empty?: boolean }> = ({ x, y, s = 1, open, empty }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={70} rx={180} ry={18} fill="#000" opacity={0.35} />
    {open && (
      <g>
        <path d="M-150 -40 L-136 -190 L136 -190 L150 -40Z" fill="#7A2018" stroke={LINE} strokeWidth={4} />
        <path d="M-124 -60 L-114 -170 L114 -170 L124 -60Z" fill="#5A1610" />
        <path d="M-90 -120 q90 -40 180 0" stroke={THEP} strokeWidth={4} fill="none" opacity={0.7} />
      </g>
    )}
    {/* thân tráp */}
    <path d="M-160 -40 L160 -40 L160 66 L-160 66Z" fill={SON} stroke={LINE} strokeWidth={4} />
    <rect x={-160} y={-40} width={320} height={14} fill="#7A2018" />
    <path d="M-140 0 h280 M-140 44 h280" stroke={THEP} strokeWidth={4} opacity={0.75} />
    {[-90, 0, 90].map((cx) => <path key={cx} d={`M${cx - 30} 22 q30 -26 60 0 q-30 26 -60 0`} stroke={THEP} strokeWidth={3} fill="none" opacity={0.8} />)}
    {/* sơn bong lộ gỗ */}
    <path d="M100 30 l20 -8 l14 14 l-8 18 l-22 0Z" fill="#8A6A44" />
    <path d="M-150 50 l18 -6 l10 10 l-24 6Z" fill="#8A6A44" />
    <rect x={-14} y={-10} width={28} height={22} rx={3} fill="#B8923A" stroke={LINE} strokeWidth={2.5} />
    {!open && (
      <g>
        <path d="M-170 -40 L-160 -80 L160 -80 L170 -40Z" fill="#A83224" stroke={LINE} strokeWidth={4} />
        <path d="M-120 -60 h240" stroke={THEP} strokeWidth={4} opacity={0.7} />
        <path d="M60 -72 l24 -2 l6 12 l-26 4Z" fill="#8A6A44" />
      </g>
    )}
    {open && !empty && (
      <g>
        {[["#C83A2A", -10], ["#2E8A5A", -26], ["#E8B83A", -40], ["#3A6AB0", -54]].map(([c, dy], i) => (
          <path key={i} d={`M-140 ${-36 + +dy} q70 -14 140 -4 q70 -12 140 4 L140 ${-30 + +dy} L-140 ${-30 + +dy}Z`} fill={c as string} stroke={LINE} strokeWidth={2.5} />
        ))}
        <path d="M60 -96 l40 -40 l8 6 l-38 44Z" fill="#E8D8B0" stroke={LINE} strokeWidth={2} />
        <path d="M-120 -80 q20 -24 40 -12" stroke={THEP} strokeWidth={3} fill="none" />
      </g>
    )}
    {open && empty && <path d="M-140 -34 L140 -34" stroke="#3A0C08" strokeWidth={10} />}
  </g>
);

/* Chuông đồng nhỏ cầm tay */
export const Chuong: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <rect x={-7} y={-90} width={14} height={50} rx={5} fill="#5A3A22" stroke={LINE} strokeWidth={2.5} />
    <path d="M-36 20 Q-38 -40 0 -44 Q38 -40 36 20 Q0 28 -36 20Z" fill="#B8862E" stroke={LINE} strokeWidth={3} />
    <path d="M-26 -10 q6 -24 18 -26" stroke="#F0CC70" strokeWidth={5} fill="none" opacity={0.8} />
    <path d="M-36 14 Q0 24 36 14" stroke="#8A5A1A" strokeWidth={3} fill="none" />
    <circle cx={0} cy={28} r={7} fill="#7A5218" stroke={LINE} strokeWidth={2} />
  </g>
);

/* Ảnh thờ bà cụ khăn vấn, khung gỗ */
const AnhBa: React.FC<{ x: number; y: number; s?: number; blank?: boolean }> = ({ x, y, s = 1, blank }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-64} y={-86} width={128} height={172} fill="#4A2A18" stroke={LINE} strokeWidth={4} />
    <rect x={-52} y={-74} width={104} height={148} fill="#D6CEBE" />
    {!blank && (
      <g>
        <path d="M-44 74 Q-40 20 0 14 Q40 20 44 74Z" fill="#5A5048" />
        <ellipse cx={0} cy={-14} rx={24} ry={30} fill="#B8AE9E" />
        <path d="M-30 -30 Q-28 -58 0 -60 Q28 -58 30 -30 Q20 -44 0 -44 Q-20 -44 -30 -30Z" fill="#2A2422" />
        <path d="M-32 -34 Q0 -50 32 -34 L30 -26 Q0 -40 -30 -26Z" fill="#3A3230" />
        <path d="M-12 -2 h8 M4 -2 h8 M-8 14 q8 4 16 0" stroke="#6A6058" strokeWidth={2} />
      </g>
    )}
    <path d="M-64 -86 L-40 -104 L40 -104 L64 -86" fill="none" stroke="#2A2424" strokeWidth={5} />
  </g>
);

/* Bát hương sứ có chân hương, khói */
const BatHuong: React.FC<{ x: number; y: number; s?: number; lit?: boolean }> = ({ x, y, s = 1, lit = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-40 0 Q-36 -46 0 -48 Q36 -46 40 0Z" fill="#D8CCAA" stroke={LINE} strokeWidth={3} />
      <path d="M-30 -20 q30 10 60 0" stroke="#3A5A8A" strokeWidth={3} fill="none" />
      {[-16, -8, 0, 8, 16, 22].map((cx, i) => <line key={i} x1={cx} y1={-46} x2={cx * 1.2} y2={-80 - (i % 3) * 10} stroke="#C8423A" strokeWidth={2.5} />)}
      {lit && [-8, 6].map((cx, k) => (
        <g key={k}>
          <line x1={cx} y1={-46} x2={cx * 1.4} y2={-130} stroke="#8A2A20" strokeWidth={3} />
          <circle cx={cx * 1.4} cy={-131} r={3} fill="#FFB040" />
          <path d={`M${cx * 1.4} -134 q${10 + Math.sin(f / 14 + k) * 10} -40 -6 -90 q-14 -40 ${8 + Math.sin(f / 19 + k) * 10} -100`} stroke="#D8D4CC" strokeWidth={4} fill="none" opacity={0.35} />
        </g>
      ))}
    </g>
  );
};

/* ---------- BUỒNG THỜ CỦA BÀ: ban thờ gỗ, ảnh bà, hoành phi nhỏ, cửa sổ song gỗ, chiếu, CÁI TRÁP giữa chiếu ----------
 * Người ngồi trước tráp, quay lưng: sit back x≈0.5 y≈1640 size 560. Người ngồi cạnh tráp: sit x≈0.3 / 0.7, y 1600.
 * variants: night (đêm, đèn dầu) · open (tráp mở) · empty (buồng trống, nắng xiên, không bàn thờ) · day · out (đèn tắt) · items (khăn áo bày quanh tráp) */
export const BuongTho: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const empty = has("empty");
  const lit = night && !has("out");
  const fl = 1 + Math.sin(f / 3) * 0.06;
  return (
    <g>
      <Bg c="#3A2A20" light="#FFB860" lx={540} ly={900} k={0} />
      <TuongVoi c={night ? "#A08A5E" : "#D8C48A"} />
      <XaGo />
      {/* cửa sổ song gỗ bên phải */}
      <g>
        <rect x={810} y={400} width={180} height={300} fill={night ? "#16203A" : "#E8EED8"} stroke={LINE} strokeWidth={5} />
        {night && <circle cx={940} cy={460} r={18} fill="#E8E4C8" opacity={0.7} />}
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={826 + i * 34} y={400} width={11} height={300} fill="#5A3A22" stroke={LINE} strokeWidth={2} />)}
        <rect x={796} y={700} width={208} height={18} fill="#5A3A22" stroke={LINE} strokeWidth={3} />
      </g>
      {/* cái nón, cái quạt nan treo vách trái */}
      <path d="M70 520 L150 440 L230 520Z" fill="#D2B47A" stroke={LINE} strokeWidth={4} />
      <path d="M100 640 q40 -70 90 -10 l-40 60Z" fill="#C8A060" stroke={LINE} strokeWidth={3} />
      {!empty ? (
        <g>
          {/* hoành phi nhỏ sơn đỏ chữ vàng */}
          <rect x={370} y={230} width={340} height={96} rx={8} fill={SON} stroke={LINE} strokeWidth={4} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${420 + k * 100} 256 q20 10 6 30 q24 -6 30 14 M${436 + k * 100} 300 q-10 -14 14 -20`} stroke={THEP} strokeWidth={5} fill="none" />)}
          {/* ban thờ gỗ: mặt bàn, yếm chạm, chân quỳ */}
          <rect x={250} y={880} width={580} height={36} fill="#5A2E18" stroke={LINE} strokeWidth={4} />
          <path d="M270 916 L810 916 L790 990 L290 990Z" fill="#6A3820" stroke={LINE} strokeWidth={3} />
          {[340, 460, 580, 700].map((cx) => <path key={cx} d={`M${cx} 950 q20 -24 40 0 q-20 24 -40 0`} stroke={THEP} strokeWidth={3} fill="none" opacity={0.7} />)}
          {[290, 770].map((x) => <path key={x} d={`M${x} 990 L${x + 20} 990 L${x + 26} 1260 L${x - 6} 1260Z`} fill="#4A2614" stroke={LINE} strokeWidth={3} />)}
          {/* khăn phủ đỏ rủ xuống mép bàn */}
          <path d="M380 880 L700 880 L690 940 Q540 962 390 940Z" fill="#B02A22" stroke={LINE} strokeWidth={3} opacity={0.95} />
          <AnhBa x={540} y={740} s={1.1} />
          <BatHuong x={540} y={878} s={1} lit={!has("out")} />
          {/* lọ hoa cúc, đĩa quả, chén nước */}
          <g transform="translate(350 878)">
            <path d="M-18 0 L-24 -60 L24 -60 L18 0Z" fill="#3A6A8A" stroke={LINE} strokeWidth={3} />
            {[-30, -10, 12, 30].map((cx, i) => <circle key={i} cx={cx} cy={-80 - (i % 2) * 18} r={14} fill="#E8C83A" stroke={LINE} strokeWidth={2} />)}
          </g>
          <g transform="translate(640 870)">
            <ellipse cx={0} cy={0} rx={46} ry={10} fill="#D8D0B8" stroke={LINE} strokeWidth={2} />
            {[-20, 0, 20, -10, 10].map((cx, i) => <circle key={i} cx={cx} cy={i < 3 ? -12 : -28} r={14} fill="#B8402A" stroke={LINE} strokeWidth={2} />)}
          </g>
          <DenDau x={740} y={878} s={0.6} oil={0.55} flame={lit ? fl : 0} />
        </g>
      ) : (
        <g>
          {/* buồng trống: vệt tường sạch hơn chỗ ban thờ cũ, vết đinh treo hoành phi */}
          <rect x={250} y={230} width={580} height={760} fill="#E4D29A" opacity={0.6} />
          <circle cx={400} cy={240} r={5} fill="#3A2A1A" />
          <circle cx={680} cy={240} r={5} fill="#3A2A1A" />
        </g>
      )}
      <NenGach />
      <Chieu x0={250} x1={830} y0={1330} y1={1800} id="ct19buong" />
      {!empty && <Trap x={540} y={1470} s={1.05} open={has("open")} />}
      {!empty && <Chuong x={790} y={1520} s={0.9} rot={-70} />}
      {has("items") && (
        <g>
          {[["#C83A2A", 300, 1560], ["#2E8A5A", 320, 1640], ["#E8B83A", 760, 1640], ["#3A6AB0", 740, 1720]].map(([c, x, y], i) => (
            <rect key={i} x={+x - 70} y={+y - 18} width={140} height={34} rx={6} fill={c as string} stroke={LINE} strokeWidth={3} />
          ))}
          <path d="M420 1700 l60 -50 l10 8 l-56 54Z" fill="#E8D8B0" stroke={LINE} strokeWidth={2} />
        </g>
      )}
      {night ? (
        <>
          <Dem k={lit ? 0.34 : 0.55} c="#5A6AA8" />
          {lit && <Glow x={740} y={820} r={900 * fl} k={1.15} />}
          {lit && <Glow x={540} y={1440} r={380} k={0.35} />}
        </>
      ) : (
        <g>
          {/* nắng xiên qua song cửa sổ */}
          <path d="M820 420 L990 420 L620 1800 L240 1800Z" fill="#FFF0C0" opacity={empty ? 0.24 : 0.14} />
          {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={500 + ((i * 97 + f) % 400)} cy={700 + ((i * 131 + f * 0.6) % 900)} r={3} fill="#FFF8E0" opacity={0.6} />)}
        </g>
      )}
    </g>
  );
};

/* ---------- GIAN GIỮA NHÌN VÀO CỬA BUỒNG THỜ: hai cánh cửa gỗ đóng, khe sáng, chiếu nằm ở tiền cảnh ----------
 * Người nằm trên chiếu: lie x≈0.4 y≈1640 size 520. Đứng trước cửa: x≈0.5 y≈1500 size 600.
 * variants: crack (khe sáng vàng) · cold (khe sáng lạnh, xanh) · out (khe tối) · khan (khăn đỏ trên chiếu) · open (cửa mở, thấy tráp mở) · day · tray (mâm lễ trình đồng) */
export const CuaBuong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  const open = has("open");
  const crack = has("crack") || has("cold");
  const cold = has("cold");
  const sway = 1 + Math.sin(f / 4) * 0.12 + (f % 70 < 10 ? -0.4 : 0);
  const lc = cold ? "#B8D8FF" : "#FFD070";
  return (
    <g>
      <Bg c={day ? "#7A6448" : "#1A1418"} light="#FFB860" lx={540} ly={900} k={0} />
      <TuongVoi c={day ? "#D8C48A" : "#5A4E3E"} />
      <XaGo />
      {/* khung cửa buồng gỗ lim */}
      <rect x={300} y={430} width={480} height={880} fill="#3A2214" stroke={LINE} strokeWidth={6} />
      {open ? (
        <g>
          {/* trong buồng: tường vàng sáng đèn, ban thờ, tráp mở */}
          <rect x={330} y={460} width={420} height={850} fill={day ? "#E0CC92" : "#8A6A3A"} />
          <rect x={380} y={760} width={320} height={22} fill="#5A2E18" />
          <AnhBa x={540} y={660} s={0.7} />
          <DenDau x={660} y={760} s={0.42} oil={0.5} flame={day ? 0 : 1} />
          <path d="M330 1180 L750 1180 L750 1310 L330 1310Z" fill="#9A5A3E" />
          <Trap x={540} y={1230} s={0.6} open />
          {/* hai cánh cửa mở hắt vào trong */}
          <path d="M330 460 L250 400 L250 1360 L330 1310Z" fill="#5A3420" stroke={LINE} strokeWidth={4} />
          <path d="M750 460 L830 400 L830 1360 L750 1310Z" fill="#5A3420" stroke={LINE} strokeWidth={4} />
        </g>
      ) : (
        <g>
          {[330, 545].map((x) => (
            <g key={x}>
              <rect x={x} y={460} width={205} height={850} fill="#5A3420" stroke={LINE} strokeWidth={4} />
              {[0, 1, 2].map((k) => <rect key={k} x={x + 26} y={500 + k * 270} width={153} height={220} fill="#4A2A18" stroke={LINE} strokeWidth={3} />)}
              {[0, 1, 2].map((k) => <path key={`c${k}`} d={`M${x + 60} ${610 + k * 270} q42 -40 84 0 q-42 40 -84 0`} stroke="#6A4028" strokeWidth={4} fill="none" />)}
            </g>
          ))}
          {/* then cài, khóa đồng */}
          <rect x={520} y={860} width={40} height={14} rx={3} fill="#B88A3A" stroke={LINE} strokeWidth={2} />
          {crack && (
            <g style={{ mixBlendMode: "screen" }}>
              <rect x={534} y={460} width={12} height={850} fill={lc} opacity={0.85 * sway} />
              <path d={`M534 1310 L546 1310 L${700 + 40 * sway} 1900 L${380 - 40 * sway} 1900Z`} fill={lc} opacity={0.22 * sway} />
              <rect x={300} y={1300} width={480} height={14} fill={lc} opacity={0.5 * sway} />
            </g>
          )}
        </g>
      )}
      {/* bên trái: tủ chè, phích nước, ấm chén; bên phải: cột, lịch treo, áo treo */}
      <g>
        <rect x={20} y={900} width={240} height={380} fill="#4A2A18" stroke={LINE} strokeWidth={4} />
        <rect x={36} y={930} width={208} height={150} fill="#2A1A10" stroke={LINE} strokeWidth={2} />
        {[60, 120, 180].map((x) => <path key={x} d={`M${x} 1060 l0 -60 q16 -10 32 0 l0 60Z`} fill="#D8D0C0" stroke={LINE} strokeWidth={2} />)}
        <rect x={180} y={790} width={44} height={110} rx={10} fill="#C83A3A" stroke={LINE} strokeWidth={3} />
        <ellipse cx={90} cy={890} rx={40} ry={10} fill="#D8D0B8" stroke={LINE} strokeWidth={2} />
        <path d="M70 888 q20 -40 40 0" fill="#E8E0CC" stroke={LINE} strokeWidth={2} />
      </g>
      <rect x={880} y={150} width={46} height={1160} fill="#5A3A22" stroke={LINE} strokeWidth={4} />
      <rect x={950} y={420} width={100} height={140} fill="#EDE4CE" stroke={LINE} strokeWidth={3} />
      <rect x={950} y={420} width={100} height={34} fill="#B03A2A" />
      <path d="M940 640 L1060 640 L1050 900 L950 900Z" fill="#4A5A6A" stroke={LINE} strokeWidth={3} />
      <NenGach c={day ? "#9A5A3E" : "#5A3A2C"} />
      {/* chiếu nằm, gối, chăn bông vỏ hoa */}
      <Chieu x0={110} x1={760} y0={1500} y1={1880} id="ct19cua" spread={110} />
      <rect x={130} y={1530} width={150} height={60} rx={20} fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
      {has("khan") && (
        <g>
          <path d="M440 1700 L700 1690 L730 1820 L420 1830Z" fill="#B8241E" stroke={LINE} strokeWidth={4} />
          <path d="M440 1700 L700 1690" stroke={THEP} strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={430 + k * 58} y1={1830} x2={426 + k * 58} y2={1856} stroke="#B8241E" strokeWidth={4} />)}
        </g>
      )}
      {has("tray") && (
        <g transform="translate(560 1560)">
          {/* mâm đồng lễ trình đồng: hoa quả, oản, rượu, trầu cau, hương, khăn đỏ gấp */}
          <ellipse cx={0} cy={0} rx={250} ry={50} fill="#B8862E" stroke={LINE} strokeWidth={4} />
          <ellipse cx={0} cy={-6} rx={226} ry={40} fill="#C89A3A" />
          {[-150, -100, -60].map((cx, i) => <circle key={i} cx={cx} cy={-30 - (i % 2) * 14} r={22} fill={["#E8A030", "#C83A2A", "#7AA03A"][i]} stroke={LINE} strokeWidth={2} />)}
          {[30, 70].map((cx) => <path key={cx} d={`M${cx - 20} -10 L${cx - 16} -46 Q${cx} -60 ${cx + 16} -46 L${cx + 20} -10Z`} fill="#F0ECE0" stroke={LINE} strokeWidth={2} />)}
          <rect x={120} y={-90} width={30} height={80} rx={6} fill="#D8E8E0" stroke={LINE} strokeWidth={2} opacity={0.9} />
          <rect x={-40} y={-40} width={70} height={26} fill="#B8241E" stroke={LINE} strokeWidth={2} />
          {[-10, 0, 10].map((x) => <line key={x} x1={180 + x} y1={-10} x2={186 + x * 1.5} y2={-110} stroke="#8A2A20" strokeWidth={3} />)}
          {[0, 1].map((k) => <path key={k} d={`M${186 + k * 10} -112 q${12 + Math.sin(f / 13 + k) * 10} -60 -8 -120 q-14 -50 ${10 + Math.sin(f / 17) * 10} -110`} stroke="#E0DCD4" strokeWidth={5} fill="none" opacity={0.4} />)}
        </g>
      )}
      {day ? (
        <rect width={W} height={H} fill="#FFF0D0" opacity={0.06} />
      ) : (
        <>
          <Dem k={crack || open ? 0.3 : 0.5} />
          {crack && <Glow x={540} y={1300} r={720 * sway} k={cold ? 0.55 : 1.1} />}
          {crack && <Glow x={540} y={880} r={360 * sway} k={cold ? 0.3 : 0.6} />}
          {open && <Glow x={540} y={900} r={760} k={1} />}
        </>
      )}
    </g>
  );
};

/* Cây vải: tán thấp, xòe rộng, lá xanh sẫm, thân sù sì */
const CayVai: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#2E4A2A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-20 0 Q-30 -80 -60 -130 M10 0 Q20 -90 70 -140 M-4 0 L-6 -160" stroke="#3A2A1E" strokeWidth={26} fill="none" strokeLinecap="round" />
    <path d="M-20 0 Q-30 -80 -60 -130 M10 0 Q20 -90 70 -140" stroke={LINE} strokeWidth={4} fill="none" />
    {[[-140, -170, 110], [-40, -240, 130], [80, -200, 120], [150, -140, 90], [-180, -110, 80], [10, -150, 110]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill={c} stroke={LINE} strokeWidth={4} />
    ))}
    {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={-160 + ((i * 47) % 320)} cy={-260 + ((i * 59) % 180)} rx={20} ry={8} fill="#4A6A3A" opacity={0.7} transform={`rotate(${(i * 37) % 180} ${-160 + ((i * 47) % 320)} ${-260 + ((i * 59) % 180)})`} />)}
  </g>
);

/* ---------- VƯỜN VẢI VEN SÔNG (Thanh Hà, mùa đông): sông, bãi, vườn vải tán thấp, mái ngói sau vườn, bờ cỏ tiền cảnh ----------
 * Ngồi trên bờ quay lưng: sit back x≈0.45 y≈1560 size 580. Đứng: y≈1700.
 * variants: dusk (chập tối, trời tím cam) · fog (sương sớm) */
export const VuonVai: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dusk = has("dusk");
  const fog = has("fog");
  return (
    <g>
      <defs>
        <linearGradient id="vv19sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dusk ? "#3A3058" : "#9AA4AC"} />
          <stop offset="100%" stopColor={dusk ? "#D88A5A" : "#D8D8CC"} />
        </linearGradient>
      </defs>
      <rect width={W} height={760} fill="url(#vv19sky)" />
      {dusk && <circle cx={240} cy={640} r={50} fill="#F0B070" opacity={0.85} />}
      {/* bờ bên kia: rặng tre, mái ngói xa */}
      <path d="M0 700 Q120 640 260 690 Q420 630 560 680 Q720 620 880 676 Q980 650 1080 680 L1080 780 L0 780Z" fill={dusk ? "#3A3A44" : "#6A7A68"} />
      {/* mặt sông */}
      <rect x={0} y={770} width={W} height={300} fill={dusk ? "#7A5A62" : "#9AA8A4"} />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={((i * 173 + f * 0.8) % 1200) - 100} y1={800 + i * 30} x2={((i * 173 + f * 0.8) % 1200) - 20} y2={800 + i * 30} stroke={dusk ? "#E8A87A" : "#E0E8E4"} strokeWidth={3} opacity={0.6} />
      ))}
      {/* thuyền nan */}
      <g transform={`translate(${700 + Math.sin(f / 40) * 6} 880)`}>
        <path d="M-80 0 Q0 30 80 0 L70 -10 L-70 -10Z" fill="#3A2A20" stroke={LINE} strokeWidth={3} />
        <path d="M-10 -10 L-10 -70 L20 -10" fill="none" stroke="#3A2A20" strokeWidth={4} />
      </g>
      {/* bãi bồi, bờ đất gần */}
      <path d="M0 1060 Q300 1020 560 1070 Q820 1110 1080 1050 L1080 1920 L0 1920Z" fill={dusk ? "#3E4430" : "#5A6A3A"} />
      {/* mái ngói nhà sau vườn */}
      <g transform="translate(760 1010)">
        <path d="M-160 0 L-120 -80 L130 -80 L170 0Z" fill={dusk ? "#5A3028" : "#8A4A34"} stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-140 + i * 36} y1={0} x2={-112 + i * 30} y2={-80} stroke="#5A2A1E" strokeWidth={2} />)}
        <rect x={-140} y={0} width={290} height={60} fill="#C8B488" stroke={LINE} strokeWidth={3} />
        {dusk && <rect x={20} y={14} width={40} height={36} fill="#FFC060" opacity={0.85} />}
      </g>
      <CayVai x={180} y={1200} s={1.15} c={dusk ? "#22321E" : "#2E4A2A"} />
      <CayVai x={980} y={1260} s={1.3} c={dusk ? "#1E2E1C" : "#2A4426"} />
      {/* ngõ gạch nghiêng */}
      <path d="M380 1920 L560 1180 L640 1180 L760 1920Z" fill={dusk ? "#5A3A30" : "#9A5A42"} opacity={0.9} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={560 - i * 18} y1={1200 + i * 72} x2={640 + i * 12} y2={1200 + i * 72} stroke="#5A3020" strokeWidth={3} />)}
      {/* cỏ tiền cảnh */}
      {Array.from({ length: 40 }).map((_, i) => (
        <path key={i} d={`M${(i * 29) % 1080} 1920 q${4 + Math.sin(f / 20 + i) * 6} -50 ${10} -${70 + (i % 4) * 20}`} stroke={dusk ? "#2A3420" : "#4A6A30"} strokeWidth={5} fill="none" />
      ))}
      {fog && <rect y={600} width={W} height={700} fill="#E8ECEC" opacity={0.35} />}
      {dusk && <rect width={W} height={H} fill="#3A2A5A" opacity={0.18} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

/* ---------- HÀNG ĐỒ CỔ HÀ NỘI 1996: giá gỗ chất tượng, lư đồng, bình gốm, quầy kính bên trái, cửa sắt kéo ----------
 * Ông chủ đứng: x≈0.72 y≈1500 size 620. Khách: x≈0.3. variants: khan (vành khăn đặt trên quầy) */
export const HangDoCo: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#2A2018" light="#FFD890" lx={560} ly={420} k={0.18} />
      <rect x={0} y={140} width={W} height={1180} fill="#6A5038" />
      {/* giá gỗ ba tầng */}
      {[360, 640, 920].map((y) => <rect key={y} x={0} y={y} width={W} height={22} fill="#3A2414" stroke={LINE} strokeWidth={3} />)}
      {/* tượng gỗ, lư đồng, bình gốm, đĩa men lam */}
      {[60, 220, 380, 560, 740, 900].map((x, i) => (
        <g key={x}>
          {i % 3 === 0 && <path d={`M${x} 360 L${x + 10} 270 Q${x + 40} 240 ${x + 70} 270 L${x + 80} 360Z`} fill="#7A4A26" stroke={LINE} strokeWidth={3} />}
          {i % 3 === 1 && <g><path d={`M${x} 360 Q${x - 10} 300 ${x + 40} 290 Q${x + 90} 300 ${x + 80} 360Z`} fill="#8A6A2A" stroke={LINE} strokeWidth={3} /><path d={`M${x + 10} 290 l-10 -20 M${x + 70} 290 l10 -20`} stroke="#8A6A2A" strokeWidth={6} /></g>}
          {i % 3 === 2 && <g><path d={`M${x + 20} 360 Q${x - 10} 280 ${x + 30} 250 L${x + 30} 220 L${x + 50} 220 L${x + 50} 250 Q${x + 90} 280 ${x + 60} 360Z`} fill="#D8D4C4" stroke={LINE} strokeWidth={3} /><path d={`M${x + 16} 300 q24 14 48 0`} stroke="#3A5A9A" strokeWidth={4} fill="none" /></g>}
        </g>
      ))}
      {[100, 300, 500, 700, 880].map((x, i) => (
        <g key={x}>
          <circle cx={x + 40} cy={580} r={52} fill={i % 2 ? "#D8D4C4" : "#B8862E"} stroke={LINE} strokeWidth={3} />
          <circle cx={x + 40} cy={580} r={30} fill="none" stroke={i % 2 ? "#3A5A9A" : "#7A5218"} strokeWidth={4} />
        </g>
      ))}
      {[40, 260, 480, 700, 900].map((x, i) => (
        <path key={x} d={`M${x} 920 L${x + 20} ${800 - (i % 2) * 40} Q${x + 60} ${770 - (i % 2) * 40} ${x + 100} ${800 - (i % 2) * 40} L${x + 120} 920Z`} fill={["#5A3A22", "#8A6A2A", "#4A3A3A"][i % 3]} stroke={LINE} strokeWidth={3} />
      ))}
      {/* bóng đèn tròn treo dây */}
      <line x1={560} y1={140} x2={560} y2={300} stroke="#1A1410" strokeWidth={3} />
      <circle cx={560} cy={316} r={18} fill="#FFF0B0" />
      <Glow x={560} y={316} r={500} k={0.8} />
      {/* nền xi măng */}
      <rect x={0} y={1320} width={W} height={600} fill="#5A5248" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1360 + i * 90} x2={W} y2={1360 + i * 90} stroke="#4A4238" strokeWidth={2} />)}
      {/* quầy kính bên trái */}
      <g>
        <rect x={40} y={1180} width={470} height={40} fill="#3A2414" stroke={LINE} strokeWidth={4} />
        <rect x={60} y={1220} width={430} height={300} fill="#8AA0A0" opacity={0.35} stroke={LINE} strokeWidth={4} />
        <path d="M80 1240 L160 1240 L120 1500" stroke="#E8F0F0" strokeWidth={4} opacity={0.5} fill="none" />
        {[120, 260, 400].map((x) => <circle key={x} cx={x} cy={1420} r={30} fill="#B8862E" opacity={0.7} />)}
        {has("khan") && (
          <g transform="translate(275 1176)">
            <ellipse cx={0} cy={0} rx={130} ry={30} fill="#E8DCC0" stroke={LINE} strokeWidth={2} />
            <ellipse cx={0} cy={-14} rx={96} ry={30} fill="#1E1A22" stroke={LINE} strokeWidth={4} />
            <ellipse cx={0} cy={-18} rx={62} ry={16} fill="#E8DCC0" />
            {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={Math.cos((i / 10) * Math.PI * 2) * 80} cy={-14 + Math.sin((i / 10) * Math.PI * 2) * 22} r={5} fill="#A08848" />)}
          </g>
        )}
      </g>
      {/* cửa sắt kéo phía phải, phố ngoài */}
      <rect x={1000} y={300} width={80} height={1020} fill="#8AA0B0" opacity={0.6} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${1000 + i * 14} 300 l14 40 l-14 40 l14 40 l-14 40 l14 40 l-14 40 l14 40 l-14 40 l14 40`} stroke="#3A3A3A" strokeWidth={3} fill="none" />)}
      <rect x={0} y={0} width={W} height={H} fill="#2A1A10" opacity={0.05 + Math.sin(f / 50) * 0.01} />
    </g>
  );
};

/* ---------- XE KHÁCH CŨ: hàng ghế, cửa sổ bên trái nhìn ra quốc lộ bụi đỏ chạy lùi, giá để đồ, bao tải ----------
 * Hai người ngồi hàng ghế gần: sit x≈0.42 và 0.62, y≈1600, size 560. */
export const XeKhach: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  const bump = Math.sin(f / 3) * 3 + (f % 47 < 3 ? 6 : 0);
  return (
    <g transform={`translate(0 ${bump})`}>
      <rect x={0} y={-20} width={W} height={H + 40} fill="#4A4A3E" />
      {/* trần xe, giá đồ */}
      <rect x={0} y={-20} width={W} height={260} fill="#B8B0A0" />
      <rect x={0} y={230} width={W} height={20} fill="#6A6458" stroke={LINE} strokeWidth={3} />
      {[[60, "#4A6A4A"], [260, "#8A6A4A"], [520, "#D8C8A8"], [800, "#5A4A6A"]].map(([x, c], i) => (
        <path key={i} d={`M${x} 230 q10 -70 90 -70 q80 0 90 70Z`} fill={c as string} stroke={LINE} strokeWidth={3} />
      ))}
      {/* cửa sổ: quốc lộ, cây, cột điện chạy lùi */}
      {[0, 1].map((k) => (
        <g key={k}>
          <rect x={40 + k * 500} y={320} width={460} height={420} rx={20} fill="#C8B8A0" stroke={LINE} strokeWidth={6} />
          <rect x={40 + k * 500} y={540} width={460} height={200} fill="#B8603A" opacity={0.8} />
          {[0, 1, 2].map((t) => {
            const x = ((t * 260 - f * 9) % 780 + 780) % 780 - 100;
            return x > -20 && x < 440 ? (
              <g key={t}>
                <rect x={40 + k * 500 + x} y={380} width={14} height={200} fill="#4A3A2A" />
                <circle cx={40 + k * 500 + x + 60} cy={460} r={60} fill="#4A6A3A" opacity={0.8} />
              </g>
            ) : null;
          })}
          <rect x={40 + k * 500} y={540} width={460} height={200} fill="#D8A070" opacity={0.25} />
          <rect x={40 + k * 500} y={320} width={460} height={420} rx={20} fill="none" stroke="#2A2A24" strokeWidth={10} />
          <line x1={270 + k * 500} y1={320} x2={270 + k * 500} y2={740} stroke="#2A2A24" strokeWidth={8} />
        </g>
      ))}
      {/* bụi trong nắng */}
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={(i * 97 + f * 2) % 1080} cy={500 + ((i * 61) % 400)} r={3} fill="#F0D8B0" opacity={0.5} />)}
      {/* hàng ghế trước, lưng ghế bọc giả da */}
      {[0, 1].map((k) => (
        <g key={k}>
          <rect x={60 + k * 520} y={1000} width={440} height={260} rx={30} fill="#7A3A2A" stroke={LINE} strokeWidth={5} />
          <rect x={80 + k * 520} y={1020} width={400} height={30} rx={10} fill="#9A4A36" />
          <path d={`M${200 + k * 520} 1100 l40 30 M${300 + k * 520} 1180 l30 -20`} stroke="#5A2A1E" strokeWidth={4} />
        </g>
      ))}
      <rect x={0} y={1260} width={W} height={700} fill="#3A3A32" />
      {/* bao tải, lồng gà dưới chân */}
      <path d="M760 1880 Q740 1700 840 1690 Q960 1700 940 1880Z" fill="#C8B888" stroke={LINE} strokeWidth={4} />
      <rect x={60} y={1720} width={180} height={140} fill="none" stroke="#8A6A3A" strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={90 + i * 40} y1={1720} x2={90 + i * 40} y2={1860} stroke="#8A6A3A" strokeWidth={4} />)}
      <rect width={W} height={H} fill="#FFE0B0" opacity={0.06} />
    </g>
  );
};

/* ================= CẬN CẢNH ================= */
const Nen: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

/* bàn tay: x,y cổ tay; ang góc; old = tay già; pale = tay người đã khuất */
const Tay: React.FC<{ x: number; y: number; ang?: number; s?: number; c?: string; sleeve?: string }> = ({ x, y, ang = 0, s = 1, c = "#D8A882", sleeve = "#5A3A2A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s})`}>
    <path d="M-260 -60 L0 -46 L0 46 L-260 60Z" fill={sleeve} stroke={LINE} strokeWidth={6} />
    <path d="M0 -44 Q80 -60 130 -40 Q150 0 130 40 Q80 56 0 44Z" fill={c} stroke={LINE} strokeWidth={5} />
    {[-34, -12, 10, 30].map((yy, k) => <path key={k} d={`M120 ${yy - 8} Q190 ${yy - 12} 210 ${yy + 2} Q194 ${yy + 16} 120 ${yy + 12}`} fill={c} stroke={LINE} strokeWidth={4} />)}
    <path d="M40 -44 Q60 -90 100 -96 Q112 -84 80 -40" fill={c} stroke={LINE} strokeWidth={4} />
    <path d="M30 -10 q30 6 60 0 M34 16 q24 4 50 0" stroke="#8A6A5A" strokeWidth={2} opacity={0.6} />
  </g>
);

/* Hai bà cháu gấp khăn áo vào tráp, ánh đèn dầu */
const CTrapGap: React.FC = () => {
  const f = useCurrentFrame();
  const d = Math.sin(f / 18) * 10;
  return (
    <g>
      <Nen c="#2A1A12" />
      <Chieu x0={-100} x1={1180} y0={980} y1={1920} id="ct19gap" spread={200} />
      <Trap x={540} y={1240} s={2.4} open />
      <Tay x={-40} y={1060 + d} ang={14} s={1.3} c="#C89A78" sleeve="#4A3428" />
      <Tay x={1120} y={1140 - d} ang={168} s={1.05} c="#E8C0A0" sleeve="#7A6A8A" />
      <path d={`M360 ${980 + d} l180 -10 l10 50 l-180 10Z`} fill="#2E8A5A" stroke={LINE} strokeWidth={4} />
      <DenDau x={900} y={760} s={1} oil={0.6} flame={1} />
      <Glow x={900} y={660} r={1000} k={0.9} />
      <rect width={W} height={H} fill="#FFB060" opacity={0.08} style={{ mixBlendMode: "screen" }} />
    </g>
  );
};

/* Vành khăn cũ trong tờ giấy bản: nhung đen, chỉ kim tuyến xỉn */
const VanhKhan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={200} ry={70} fill="#16121A" stroke={LINE} strokeWidth={5} />
    <ellipse cx={0} cy={-10} rx={130} ry={40} fill="#E2D6B6" />
    <path d="M-190 -4 Q0 -70 190 -4" stroke="#2A2430" strokeWidth={20} fill="none" />
    {Array.from({ length: 16 }).map((_, i) => {
      const a = (i / 16) * Math.PI * 2;
      return <path key={i} d={`M${Math.cos(a) * 166 - 10} ${Math.sin(a) * 56} q10 -12 20 0 q-10 12 -20 0`} stroke="#9A8448" strokeWidth={4} fill="none" />;
    })}
    {Array.from({ length: 8 }).map((_, i) => <circle key={`d${i}`} cx={Math.cos((i / 8) * Math.PI * 2 + 0.2) * 150} cy={Math.sin((i / 8) * Math.PI * 2 + 0.2) * 50} r={6} fill="#B8A060" />)}
  </g>
);

/* Giấy bản gấp, mở ra */
const GiayBan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-300 -150 L300 -170 L320 160 L-310 170Z" fill="#E2D6B6" stroke={LINE} strokeWidth={4} />
    <path d="M0 -160 L6 166 M-306 4 L316 -4" stroke="#B8A880" strokeWidth={3} />
    {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={-280 + ((i * 41) % 560)} y1={-140 + ((i * 67) % 280)} x2={-270 + ((i * 41) % 560)} y2={-138 + ((i * 67) % 280)} stroke="#B8A880" strokeWidth={2} />)}
  </g>
);

const CVanhKhan: React.FC = () => (
  <g>
    <Nen c="#3A0E0A" />
    <rect x={60} y={300} width={960} height={1320} fill="#5A1610" stroke={LINE} strokeWidth={8} />
    <GiayBan x={540} y={980} s={1.4} />
    <VanhKhan x={540} y={960} s={1.6} />
    <Glow x={820} y={500} r={1100} k={0.8} />
    <rect width={W} height={H} fill="#2A1A10" opacity={0.12} />
  </g>
);

/* Tay bà cầm chuông lắc ba tiếng, mắt nhắm (chỉ thấy nửa mặt dưới mờ) */
const CTayChuong: React.FC = () => {
  const f = useCurrentFrame();
  const t = f % 40;
  const shake = t < 12 ? Math.sin(t * 1.6) * 14 : 0;
  return (
    <g>
      <Bg c="#2A1C14" light="#FFB860" lx={700} ly={700} k={0.25} />
      <g opacity={0.55}>
        <ellipse cx={420} cy={560} rx={230} ry={270} fill="#B8906E" />
        <path d="M300 520 q40 14 80 0 M460 520 q40 14 80 0" stroke="#3A2A20" strokeWidth={6} fill="none" />
        <path d="M380 700 q40 10 80 0" stroke="#6A3A2A" strokeWidth={6} fill="none" />
        <path d="M180 440 Q200 240 420 240 Q640 240 660 440 Q560 330 420 340 Q280 330 180 440Z" fill="#1E1A1A" />
      </g>
      <g transform={`rotate(${shake} 640 1150)`}>
        <Chuong x={640} y={1260} s={3.6} />
        <Tay x={420} y={1000} ang={-8} s={1.25} c="#C8A080" sleeve="#4A3428" />
      </g>
      {t < 14 && [0, 1, 2].map((k) => <path key={k} d={`M${860 + k * 40} ${1260 - k * 10} q30 60 0 120`} stroke="#F0D890" strokeWidth={6} fill="none" opacity={0.7 - k * 0.2} />)}
      <Glow x={640} y={1260} r={600} k={0.5} />
    </g>
  );
};

/* Khăn đỏ trải phẳng trên chiếu, mép chăn, nắng sớm */
const CKhanChieu: React.FC = () => (
  <g>
    <Nen c="#8A7A58" />
    <Chieu x0={-60} x1={1140} y0={0} y1={1920} id="ct19kc" spread={0} />
    <path d="M-40 1500 Q300 1440 520 1560 Q760 1680 1120 1600 L1120 1960 L-40 1960Z" fill="#6A7A9A" stroke={LINE} strokeWidth={6} />
    {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={60 + i * 140} cy={1760 + (i % 2) * 60} r={18} fill="#E8C0C8" opacity={0.7} />)}
    <path d="M200 520 L880 480 L940 1200 L160 1250Z" fill="#B8241E" stroke={LINE} strokeWidth={6} />
    <path d="M200 520 L880 480 M160 1250 L940 1200" stroke={THEP} strokeWidth={8} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={170 + i * 66} y1={1250 - i * 4} x2={166 + i * 66} y2={1310 - i * 4} stroke="#B8241E" strokeWidth={6} />)}
    <path d="M300 700 q80 -40 160 0 q80 40 160 0" stroke="#D84A3A" strokeWidth={6} fill="none" opacity={0.6} />
    <rect width={W} height={H} fill="#DCE4F4" opacity={0.12} />
  </g>
);

/* Hai bàn tay gầy tái lật vạt khăn xanh trong tráp, ánh đèn dầu, run */
const CTayLucTrap: React.FC = () => {
  const f = useCurrentFrame();
  const tr = Math.sin(f / 1.6) * 2;
  const lift = Math.min(1, f / 40) * 60;
  return (
    <g>
      <Nen c="#140C0A" />
      <Trap x={540} y={1420} s={2.8} open />
      <g transform={`translate(${tr} ${-lift})`}>
        <path d="M300 1120 Q540 1060 780 1120 L800 1200 Q540 1160 280 1200Z" fill="#3A6AB0" stroke={LINE} strokeWidth={5} />
        <Tay x={60} y={1150} ang={-6} s={1.15} c="#B8B4A8" sleeve="#3A2A22" />
        <Tay x={1020} y={1170} ang={186} s={1.15} c="#B8B4A8" sleeve="#3A2A22" />
      </g>
      <DenDau x={880} y={700} s={0.9} oil={0.5} flame={1 + Math.sin(f / 2) * 0.15} />
      <Glow x={880} y={600} r={1100} k={0.85} />
      <rect width={W} height={H} fill="#1A2A44" opacity={0.22} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/* Đáy tráp trống, tờ giấy bản gấp, bên trong rỗng; nắng ngày */
const CDayTrap: React.FC = () => (
  <g>
    <Nen c="#2A0A08" />
    <rect x={40} y={200} width={1000} height={1520} fill="#5A1610" stroke={LINE} strokeWidth={10} />
    <rect x={80} y={240} width={920} height={1440} fill="#4A120C" />
    <GiayBan x={540} y={1000} s={1.35} />
    <ellipse cx={540} cy={980} rx={240} ry={80} fill="none" stroke="#C8B890" strokeWidth={4} strokeDasharray="14 12" opacity={0.6} />
    <path d="M80 240 L520 240 L260 1680 L80 1680Z" fill="#FFF0C0" opacity={0.1} />
  </g>
);

/* Nắp tráp đóng lại trong đền, ánh nến, vành khăn trong đáy */
const CNapTrap: React.FC = () => {
  const f = useCurrentFrame();
  const close = Math.min(1, f / 70);
  return (
    <g>
      <Bg c="#2A1410" light="#FFB050" lx={540} ly={800} k={0.25} />
      {[200, 880].map((x) => (
        <g key={x}>
          <rect x={x - 14} y={560} width={28} height={180} fill="#E8D8B8" stroke={LINE} strokeWidth={3} />
          <path d={`M${x} 556 q-14 -30 0 -60 q14 30 0 60`} fill="#FFC040" />
          <Glow x={x} y={530} r={340} k={0.9} />
        </g>
      ))}
      <rect x={0} y={1100} width={W} height={820} fill="#4A1E14" />
      <rect x={140} y={1140} width={800} height={420} fill={SON} stroke={LINE} strokeWidth={8} />
      <rect x={180} y={1170} width={720} height={360} fill="#3A0E0A" />
      <VanhKhan x={540} y={1350} s={1.5} />
      {/* nắp đang hạ */}
      <g transform={`translate(540 1140) scale(1 ${1 - close * 0.9}) translate(-540 -1140)`}>
        <path d={`M120 ${1140 - 520 * (1 - close)} L960 ${1140 - 520 * (1 - close)} L960 1140 L120 1140Z`} fill="#A83224" stroke={LINE} strokeWidth={8} opacity={0.97} />
      </g>
      {close > 0.98 && <path d="M120 1140 L960 1140" stroke={THEP} strokeWidth={10} />}
      <Tay x={-60} y={1100} ang={-8} s={1.3} c="#E8C0A0" sleeve="#7A6A8A" />
    </g>
  );
};

/* Khe cửa buồng sáng, vệt sáng lay như có người đi ngang ngọn đèn */
const CKheCua: React.FC = () => {
  const f = useCurrentFrame();
  const pass = f % 90 > 50 && f % 90 < 64 ? 0.25 : 1;
  const sway = (1 + Math.sin(f / 4) * 0.1) * pass;
  return (
    <g>
      <Nen c="#140E0C" />
      <rect x={0} y={0} width={530} height={1500} fill="#3A2214" stroke={LINE} strokeWidth={6} />
      <rect x={550} y={0} width={530} height={1500} fill="#3A2214" stroke={LINE} strokeWidth={6} />
      {[0, 550].map((x) => <rect key={x} x={x + 60} y={200} width={410} height={900} fill="#2E1A10" stroke={LINE} strokeWidth={4} />)}
      <rect x={520} y={820} width={70} height={30} rx={4} fill="#8A6A2A" stroke={LINE} strokeWidth={3} />
      <rect x={1080 / 2 - 14} y={0} width={28} height={1500} fill="#FFD070" opacity={0.9 * sway} />
      <rect x={0} y={1500} width={W} height={420} fill="#3A2820" />
      <path d={`M526 1500 L554 1500 L${820 + 60 * sway} 1920 L${260 - 60 * sway} 1920Z`} fill="#FFD070" opacity={0.35 * sway} />
      <Glow x={540} y={1500} r={700 * sway} k={0.8} />
      <rect width={W} height={H} fill="#22305A" opacity={0.25} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/* Tối đen: chỉ còn một đốm đèn dầu xa, rồi tắt */
const CToiDen: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.max(0, 1 - f / 45);
  return (
    <g>
      <Nen c="#050304" />
      <circle cx={540} cy={820} r={10} fill="#FFC060" opacity={k} />
      <Glow x={540} y={820} r={220} k={0.5 * k} />
    </g>
  );
};

const CLOSEUP19_LIST: Record<string, [string, React.FC]> = {
  trapGap: ["hai bàn tay già và trẻ gấp khăn áo màu vào cái tráp sơn son mở nắp, đèn dầu", CTrapGap],
  vanhKhan: ["vành khăn nhung đen cũ, chỉ kim tuyến xỉn, nằm trong tờ giấy bản ở đáy tráp", CVanhKhan],
  tayChuong: ["tay bà cầm cái chuông đồng nhỏ lắc ba tiếng, mặt bà nhắm mắt mờ phía sau", CTayChuong],
  khanChieu: ["tấm khăn đỏ trải phẳng trên chiếu ngay chỗ chân nằm, mép chăn hoa, sáng sớm", CKhanChieu],
  tayLucTrap: ["hai bàn tay gầy tái lật vạt khăn xanh trong tráp, run, ánh đèn dầu", CTayLucTrap],
  dayTrap: ["đáy tráp trống, tờ giấy bản gấp còn đó, bên trong không có gì", CDayTrap],
  napTrap: ["nắp tráp hạ xuống trong đền, ánh nến, vành khăn nằm dưới đáy", CNapTrap],
  kheCua: ["khe cửa buồng gỗ hắt vệt sáng đèn dầu, vệt sáng lay như có người đi ngang", CKheCua],
  toiDen: ["màn hình tối đen, đốm đèn xa tắt dần", CToiDen],
};
export const CLOSEUP19 = Object.keys(CLOSEUP19_LIST);
export const CLOSEUP19_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP19_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup19: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP19_LIST[item]?.[1];
  return C ? <C /> : null;
};
