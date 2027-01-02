import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Cái bát mẻ trên bàn thờ" (nhân quả báo ứng, đề B): Vũ Thư, Thái Bình, 1998–1999 (và bây giờ, 2026).
 * Gian giữa nhà ngói ba gian (bàn thờ có cái bát mẻ), bếp rơm mái rạ (chõng tre, mâm nhôm nhỏ),
 * sân gạch và hiên, làng lúa, bờ ao vườn sau, và các cận cái bát mẻ.
 * Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GOLD = "#E3B23C";
const GOLD_D = "#B8862A";
const LAM = "#2E5E9E"; // men lam vẽ hoa trên bát

/* ---------- CÁI BÁT MẺ: bát sứ trắng hoa cúc lam, miệng mẻ một miếng hình răng khuyết (bên phải miệng)
 * up = úp sấp · wet = ướt, nhỏ nước, dính bèo tấm · dua = đôi đũa gác ngang miệng, che chỗ mẻ · rice = có cơm ---------- */
export const BatMe: React.FC<{ x: number; y: number; s?: number; up?: boolean; wet?: boolean; dua?: boolean; rice?: boolean; chip?: boolean }> = ({
  x,
  y,
  s = 1,
  up,
  wet,
  dua,
  rice,
  chip = true,
}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={120} ry={18} fill="#000" opacity={0.25} />
      {up ? (
        <g>
          {/* úp: đáy (chân bát) ở trên */}
          <path d="M-110 0 Q-104 -96 0 -104 Q104 -96 110 0Z" fill="#F2EEE4" stroke={LINE} strokeWidth={5} />
          <rect x={-40} y={-122} width={80} height={20} rx={4} fill="#E4DED0" stroke={LINE} strokeWidth={4} />
          <path d="M-86 -40 q86 26 172 0" stroke={LAM} strokeWidth={5} fill="none" />
          {[-50, 0, 50].map((xx) => (
            <g key={xx} transform={`translate(${xx} -64)`}>
              {[0, 60, 120, 180, 240, 300].map((d) => <ellipse key={d} cx={0} cy={-8} rx={5} ry={9} fill="none" stroke={LAM} strokeWidth={2.5} transform={`rotate(${d})`} />)}
            </g>
          ))}
          {/* chỗ mẻ ở mép dưới (miệng bát) */}
          {chip && <path d="M54 2 L62 -16 L74 -12 L80 2Z" fill="#C8C0B0" stroke={LINE} strokeWidth={3} />}
          <path d="M-96 -30 Q-90 -80 -40 -92" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.6} />
        </g>
      ) : (
        <g>
          {/* ngửa */}
          <path d="M-110 -60 Q-100 30 0 36 Q100 30 110 -60Z" fill="#F2EEE4" stroke={LINE} strokeWidth={5} />
          <rect x={-38} y={32} width={76} height={16} rx={4} fill="#E4DED0" stroke={LINE} strokeWidth={4} />
          <ellipse cx={0} cy={-60} rx={110} ry={26} fill={rice ? "#F8F6EE" : "#D8D2C4"} stroke={LINE} strokeWidth={5} />
          {rice && (
            <g>
              <ellipse cx={0} cy={-66} rx={92} ry={30} fill="#FFFFFA" />
              {Array.from({ length: 16 }).map((_, i) => (
                <ellipse key={i} cx={-70 + ((i * 37) % 140)} cy={-74 + ((i * 13) % 22)} rx={6} ry={3} fill="#EDE8DA" />
              ))}
            </g>
          )}
          <path d="M-88 -10 q88 26 176 0" stroke={LAM} strokeWidth={5} fill="none" />
          {[-50, 0, 50].map((xx) => (
            <g key={xx} transform={`translate(${xx} 6)`}>
              {[0, 60, 120, 180, 240, 300].map((d) => <ellipse key={d} cx={0} cy={-8} rx={5} ry={9} fill="none" stroke={LAM} strokeWidth={2.5} transform={`rotate(${d})`} />)}
            </g>
          ))}
          {chip && <path d="M58 -82 L66 -62 L80 -64 L88 -78Z" fill="#B8B0A0" stroke={LINE} strokeWidth={3} />}
          <path d="M-98 -44 Q-92 4 -50 22" stroke="#FFFFFF" strokeWidth={7} fill="none" opacity={0.55} />
          {dua && (
            <g>
              {/* đôi đũa tre gác ngang miệng bát, che đúng chỗ mẻ */}
              <line x1={-150} y1={-58} x2={140} y2={-80} stroke="#C8A060" strokeWidth={9} strokeLinecap="round" />
              <line x1={-146} y1={-46} x2={144} y2={-70} stroke="#B8904E" strokeWidth={9} strokeLinecap="round" />
            </g>
          )}
        </g>
      )}
      {wet && (
        <g>
          {/* bèo tấm dính, giọt nước nhỏ xuống */}
          {[
            [-70, -60],
            [-30, -84],
            [20, -50],
            [60, -78],
            [-90, -20],
            [84, -30],
            [0, -96],
            [40, -20],
          ].map(([bx, by], i) => (
            <ellipse key={i} cx={bx} cy={by} rx={7} ry={5} fill="#6AA03A" stroke="#3A6A1E" strokeWidth={1.5} />
          ))}
          {[-80, 10, 90].map((dx, k) => {
            const t = ((f + k * 17) % 45) / 45;
            return <ellipse key={dx} cx={dx} cy={6 + t * 60} rx={5} ry={8} fill="#BFD8E8" opacity={1 - t} />;
          })}
          <ellipse cx={0} cy={14} rx={140} ry={14} fill="#7A98A8" opacity={0.35} />
        </g>
      )}
    </g>
  );
};

/* bát hương sứ có ba nén hương */
const BatHuong: React.FC<{ x: number; y: number; s?: number; khoi?: boolean }> = ({ x, y, s = 1, khoi = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-60 0 Q-56 -70 0 -76 Q56 -70 60 0Z" fill="#E8E0CC" stroke={LINE} strokeWidth={4} />
      <path d="M-40 -40 q40 14 80 0" stroke={LAM} strokeWidth={5} fill="none" />
      <rect x={-50} y={0} width={100} height={12} fill="#7A2A1E" stroke={LINE} strokeWidth={3} />
      {khoi &&
        [-12, 0, 12].map((xx, k) => (
          <g key={xx}>
            <line x1={xx} y1={-70} x2={xx * 1.3} y2={-170} stroke="#B03A2A" strokeWidth={4} />
            <circle cx={xx * 1.3} cy={-172} r={4} fill="#FF7A3A" />
            <path d={`M${xx * 1.3} -176 q${6 + Math.sin(f / 20 + k) * 4} -70 -2 -150 q-8 -70 ${4 + Math.sin(f / 24 + k) * 4} -150`} stroke="#F4F2EC" strokeWidth={4} fill="none" opacity={0.45} />
          </g>
        ))}
    </g>
  );
};

/* ảnh thờ: khung gỗ, người trong ảnh (ông: áo the; bà: khăn vấn) */
const AnhTho: React.FC<{ x: number; y: number; s?: number; ba?: boolean; tang?: boolean }> = ({ x, y, s = 1, ba, tang }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-62} y={-84} width={124} height={164} fill="#5A3420" stroke={LINE} strokeWidth={5} />
    <rect x={-50} y={-72} width={100} height={140} fill="#D8D0BC" />
    <circle cx={0} cy={-20} r={24} fill="#9A9080" />
    {ba ? <path d="M-28 -36 Q0 -58 28 -36 L26 -28 Q0 -40 -26 -28Z" fill="#4A3A30" /> : <path d="M-24 -40 Q0 -54 24 -40Z" fill="#3A3434" />}
    <path d="M-40 66 Q0 4 40 66Z" fill={ba ? "#5A4A3E" : "#2E3440"} />
    {tang && <path d="M-62 -84 L-20 -84 L-62 -40Z" fill="#1E1A1A" />}
  </g>
);

const DenTho: React.FC<{ x: number; y: number; on?: boolean }> = ({ x, y, on = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-12} y={-110} width={24} height={110} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
      <ellipse cx={0} cy={0} rx={30} ry={8} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
      {on && <ellipse cx={0} cy={-124} rx={9} ry={16 + Math.sin(f / 4) * 2} fill="#FF8A3A" />}
      {on && <ellipse cx={0} cy={-120} rx={4} ry={8} fill="#FFE8A0" />}
    </g>
  );
};

/* đĩa quả ngũ quả nhỏ */
const DiaQua: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-60 0 L60 0 L40 20 L-40 20Z" fill={GOLD_D} stroke={LINE} strokeWidth={3} />
    <circle cx={-26} cy={-20} r={22} fill="#E8B030" stroke={LINE} strokeWidth={3} />
    <circle cx={20} cy={-22} r={24} fill="#D84A2A" stroke={LINE} strokeWidth={3} />
    <path d="M-10 -44 q20 -40 40 -10 q-20 10 -40 10Z" fill="#7AA03A" stroke={LINE} strokeWidth={3} />
  </g>
);

/* mâm cỗ: mâm gỗ tròn, bát đĩa */
const MamCo: React.FC<{ x: number; y: number; s?: number; spill?: boolean; batGiua?: boolean }> = ({ x, y, s = 1, spill, batGiua }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={230} ry={56} fill="#6A3A1E" />
    <ellipse cx={0} cy={0} rx={230} ry={56} fill="#9A5A2E" stroke={LINE} strokeWidth={4} />
    {/* đĩa giò, gà, xôi, nem; bát canh */}
    <ellipse cx={-120} cy={-6} rx={46} ry={16} fill="#F2EEE4" stroke={LINE} strokeWidth={2} />
    {[-140, -120, -100].map((xx) => <circle key={xx} cx={xx} cy={-12} r={10} fill="#E8DCC0" stroke="#A89870" strokeWidth={2} />)}
    <ellipse cx={-30} cy={-20} rx={48} ry={16} fill="#F2EEE4" stroke={LINE} strokeWidth={2} />
    <path d="M-60 -24 Q-30 -54 0 -24Z" fill="#E8B04A" stroke={LINE} strokeWidth={2} />
    <ellipse cx={70} cy={-14} rx={44} ry={15} fill="#F2EEE4" stroke={LINE} strokeWidth={2} />
    <path d="M40 -18 Q70 -48 100 -18Z" fill="#F0E0A0" stroke={LINE} strokeWidth={2} />
    <ellipse cx={150} cy={6} rx={40} ry={14} fill="#F2EEE4" stroke={LINE} strokeWidth={2} />
    {[130, 150, 170].map((xx) => <rect key={xx} x={xx - 8} y={-6} width={16} height={10} rx={3} fill="#C8803A" />)}
    {!batGiua && <ellipse cx={20} cy={26} rx={40} ry={13} fill="#5A7A3A" stroke={LINE} strokeWidth={2} />}
    {spill && (
      <g>
        {/* canh cua rau đay đổ tràn ra mâm */}
        <path d="M-10 26 q-60 20 -110 10 q-40 -8 -20 18 q40 18 120 8 q50 -4 70 -16 q-20 -26 -60 -20Z" fill="#6A8A3A" opacity={0.85} />
        <path d="M-80 30 q20 8 40 0 M0 34 q20 6 40 -2" stroke="#3A5A1E" strokeWidth={3} fill="none" />
      </g>
    )}
    {batGiua && <BatMe x={0} y={30} s={0.55} rice />}
  </g>
);

/* ---------- GIAN GIỮA NHÀ NGÓI BA GIAN (Thái Bình 1998): bàn thờ gỗ (ảnh ông, sau có ảnh bà), cửa bức bàn, câu đối,
 * lịch bloc, quạt tai voi, ti vi màu cũ trên tủ, chiếu, bóng điện tròn
 * (ngồi mâm: sit y≈1640 · đứng: y≈1740 · quỳ trước bàn thờ: kneel back x≈0.5 y≈1640)
 * variants: night (đêm, bóng điện vàng) · gio (giỗ ông: chiếu, ba mâm cỗ) · spill (canh đổ tràn mâm trên) · anhBa (đã có ảnh bà, khăn tang)
 *           batMe (bát mẻ úp cạnh bát hương) · batUot (bát mẻ ướt, dính bèo) · batNgua (bát mẻ ngửa trên bàn thờ) · meal (mâm cơm giữa nhà)
 *           gioDau (giỗ đầu: bát mẻ giữa mâm trên, đơm đầy) · nay (bây giờ 2026: ti vi phẳng, quạt điện, tường sơn) · dawn (sáng sớm xanh nhạt) ---------- */
export const NhaCuong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const dawn = has("dawn");
  const nay = has("nay");
  const wall = nay ? "#E8DCC0" : night ? "#5A5040" : dawn ? "#B8BCB4" : "#E2CFA4";
  const floorC = nay ? "#C89A70" : night ? "#5E4630" : dawn ? "#8A7868" : "#B4744E";
  const anhBa = has("anhBa") || has("batMe") || has("batUot") || has("batNgua") || has("gioDau") || nay;
  return (
    <g>
      <rect width={W} height={H} fill={wall} />
      {/* xà gỗ, kèo, mái ngói lộ trên */}
      <rect x={0} y={0} width={W} height={120} fill={night ? "#2E2218" : "#6A4428"} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 130 - 10} y={0} width={20} height={120} fill={night ? "#1E160E" : "#4A2E18"} />)}
      <rect x={0} y={110} width={W} height={26} fill={night ? "#3A2A1A" : "#7A5030"} stroke={LINE} strokeWidth={3} />
      {/* vết ố tường */}
      {!nay && <path d="M40 300 q30 60 10 140 q-20 40 8 90" stroke="#8A7A5A" strokeWidth={30} opacity={0.12} fill="none" />}
      {/* cửa bức bàn bên trái hé, ánh ngoài sân */}
      <g transform="translate(0 260)">
        <rect x={0} y={0} width={190} height={900} fill={dawn ? "#9AB0C0" : night ? "#121820" : "#F4E2B0"} />
        <rect x={110} y={0} width={80} height={900} fill="#7A4A26" stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((k) => <rect key={k} x={124} y={40 + k * 280} width={52} height={220} fill="none" stroke="#5A3418" strokeWidth={4} />)}
        {!night && <path d="M0 900 L190 900 L420 1180 L0 1180Z" fill={dawn ? "#C8D8E0" : "#FFF0C0"} opacity={0.18} />}
      </g>
      {/* câu đối đỏ hai bên bàn thờ */}
      {[300, 820].map((x) => (
        <g key={x}>
          <rect x={x - 34} y={230} width={68} height={560} fill="#A8241E" stroke={GOLD_D} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={x - 16} y={270 + k * 100} width={32} height={40} fill={GOLD} opacity={0.8} />)}
        </g>
      ))}
      {/* bàn thờ */}
      <g transform="translate(560 820)">
        {/* hoành phi */}
        <rect x={-220} y={-610} width={440} height={80} fill="#5A2014" stroke={GOLD} strokeWidth={5} />
        <text x={0} y={-556} textAnchor="middle" fontSize={40} fill={GOLD} fontFamily="serif" fontWeight={700}>
          TỔ TIÊN
        </text>
        <rect x={-250} y={-70} width={500} height={70} fill="#6A2A1A" stroke={LINE} strokeWidth={5} />
        <rect x={-230} y={0} width={460} height={340} fill="#4E2014" stroke={LINE} strokeWidth={4} />
        <rect x={-200} y={40} width={180} height={260} fill="none" stroke="#7A3A24" strokeWidth={5} />
        <rect x={20} y={40} width={180} height={260} fill="none" stroke="#7A3A24" strokeWidth={5} />
        <rect x={-260} y={-90} width={520} height={22} fill="#7A3A24" stroke={LINE} strokeWidth={3} />
        <AnhTho x={anhBa ? -90 : 0} y={-260} s={1.05} />
        {anhBa && <AnhTho x={90} y={-260} s={1.05} ba tang={!nay} />}
        <BatHuong x={0} y={-90} s={0.95} />
        <DenTho x={-210} y={-90} />
        <DenTho x={210} y={-90} />
        <DiaQua x={-130} y={-96} />
        {/* lọ hoa cúc */}
        <g transform="translate(130 -90)">
          <path d="M-20 0 L-26 -60 L26 -60 L20 0Z" fill="#E8E0CC" stroke={LINE} strokeWidth={3} />
          {[-24, 0, 22, -10, 14].map((dx, k) => (
            <g key={k}>
              <line x1={0} y1={-60} x2={dx} y2={-130 - (k % 2) * 30} stroke="#4A7A2A" strokeWidth={4} />
              <circle cx={dx} cy={-134 - (k % 2) * 30} r={16} fill="#F0C030" stroke={LINE} strokeWidth={2} />
            </g>
          ))}
        </g>
        {(has("batMe") || has("batUot")) && <BatMe x={72} y={-96} s={0.42} up wet={has("batUot")} />}
        {has("batNgua") && <BatMe x={72} y={-100} s={0.42} />}
      </g>
      <Glow x={350} y={700} r={220} k={night ? 0.7 : 0.3} />
      <Glow x={770} y={700} r={220} k={night ? 0.7 : 0.3} />
      {/* lịch bloc, quạt tai voi trên tường phải */}
      <g transform="translate(960 420)">
        <rect x={-62} y={-80} width={124} height={160} fill="#F4F0E4" stroke={LINE} strokeWidth={3} />
        <rect x={-62} y={-80} width={124} height={40} fill="#C83A2A" />
        <text x={0} y={36} textAnchor="middle" fontSize={56} fontWeight={800} fill="#C83A2A" fontFamily="sans-serif">
          {nay ? "8" : "23"}
        </text>
      </g>
      <g transform="translate(960 700)">
        <circle cx={0} cy={0} r={74} fill={nay ? "#DADADA" : "#4A6A8A"} stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((k) => <ellipse key={k} cx={0} cy={0} rx={62} ry={16} fill={nay ? "#9AB8D0" : "#8AA8C0"} transform={`rotate(${f * 10 + k * 60})`} />)}
        <circle cx={0} cy={0} r={12} fill="#2A2A2A" />
      </g>
      {/* bóng điện tròn treo dây */}
      <line x1={560} y1={130} x2={560} y2={210} stroke="#2A2A2A" strokeWidth={3} />
      <circle cx={560} cy={222} r={16} fill={night ? "#FFE8A0" : "#F4F0E0"} stroke={LINE} strokeWidth={2} />
      {night && <Glow x={560} y={222} r={520} k={0.75} />}
      {/* nền gạch đỏ */}
      <rect x={0} y={1180} width={W} height={H - 1180} fill={floorC} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={1180 + i * 84} x2={W} y2={1180 + i * 84} stroke="#000" strokeWidth={2} opacity={0.12} />)}
      {Array.from({ length: 12 }).map((_, i) => <line key={`v${i}`} x1={i * 100} y1={1180} x2={i * 100 - 160} y2={H} stroke="#000" strokeWidth={2} opacity={0.08} />)}
      {/* tủ ti vi góc trái */}
      <g transform="translate(250 1180)">
        <rect x={-120} y={-150} width={240} height={150} fill="#6A3E22" stroke={LINE} strokeWidth={4} />
        {nay ? (
          <rect x={-150} y={-330} width={300} height={176} rx={6} fill="#141418" stroke={LINE} strokeWidth={4} />
        ) : (
          <g>
            <rect x={-96} y={-300} width={192} height={150} rx={14} fill="#3A3A3E" stroke={LINE} strokeWidth={4} />
            <rect x={-80} y={-286} width={130} height={110} rx={10} fill={night ? "#7A9ABA" : "#4A525A"} opacity={night ? 0.7 + Math.sin(f / 5) * 0.1 : 1} />
            <circle cx={70} cy={-256} r={8} fill="#8A8A8A" />
            <line x1={-20} y1={-300} x2={-60} y2={-360} stroke="#8A8A8A" strokeWidth={4} />
            <line x1={20} y1={-300} x2={60} y2={-360} stroke="#8A8A8A" strokeWidth={4} />
          </g>
        )}
      </g>
      {/* chiếu cói giữa nhà */}
      {(has("gio") || has("gioDau") || has("meal") || nay) && (
        <g>
          <path d="M60 1420 L1020 1420 L1080 1900 L0 1900Z" fill="#D8C080" stroke="#A88A4A" strokeWidth={4} />
          {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={60 + i * 45} y1={1420} x2={i * 50} y2={1900} stroke="#B89A5A" strokeWidth={3} opacity={0.5} />)}
          <path d="M60 1540 L1040 1540 M30 1700 L1060 1700" stroke="#B83A2A" strokeWidth={10} opacity={0.5} />
        </g>
      )}
      {has("gio") && (
        <g>
          <MamCo x={300} y={1560} s={0.95} spill={has("spill")} />
          <MamCo x={800} y={1600} s={0.95} />
          <MamCo x={540} y={1820} s={1.1} />
          {/* chai rượu, chén */}
          <rect x={470} y={1480} width={26} height={80} rx={6} fill="#E8EEF0" opacity={0.85} stroke={LINE} strokeWidth={2} />
        </g>
      )}
      {has("gioDau") && (
        <g>
          <MamCo x={540} y={1470} s={1} batGiua />
          <MamCo x={240} y={1820} s={0.9} />
          <MamCo x={840} y={1820} s={0.9} />
        </g>
      )}
      {(has("meal") || nay) && !has("gio") && !has("gioDau") && (
        <g transform="translate(540 1640)">
          <ellipse cx={0} cy={10} rx={260} ry={64} fill="#6A3A1E" />
          <ellipse cx={0} cy={0} rx={260} ry={64} fill="#A86A3A" stroke={LINE} strokeWidth={4} />
          <ellipse cx={-130} cy={-8} rx={44} ry={16} fill="#F2EEE4" stroke={LINE} strokeWidth={2} />
          <ellipse cx={-40} cy={-14} rx={40} ry={14} fill="#5A8A3A" stroke={LINE} strokeWidth={2} />
          <ellipse cx={60} cy={-10} rx={44} ry={15} fill="#C8803A" stroke={LINE} strokeWidth={2} />
          <ellipse cx={150} cy={-4} rx={36} ry={13} fill="#E8E0C8" stroke={LINE} strokeWidth={2} />
          <path d={`M60 -24 q${10 + Math.sin(f / 18) * 4} -40 -4 -80`} stroke="#EEE" strokeWidth={5} fill="none" opacity={0.4} />
        </g>
      )}
      {night && <rect width={W} height={H} fill="#141820" opacity={0.28} />}
      {dawn && <rect width={W} height={H} fill="#5A7A9A" opacity={0.18} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

/* lửa rơm trong kiềng */
const LuaBep: React.FC<{ x: number; y: number; k?: number; tan?: boolean }> = ({ x, y, k = 1, tan }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      {tan ? (
        <g>
          {[-30, -6, 20, 36].map((dx, i) => <ellipse key={i} cx={dx} cy={-6} rx={18} ry={8} fill="#C83A1A" opacity={0.6 + Math.sin(f / 9 + i) * 0.25} />)}
          <Glow x={0} y={-10} r={160} k={0.35} />
        </g>
      ) : (
        <g>
          {[-40, -14, 12, 38].map((dx, i) => {
            const h = (70 + Math.sin(f / 3 + i * 1.7) * 18) * k;
            return (
              <g key={i}>
                <path d={`M${dx - 22} 0 Q${dx - 14} ${-h * 0.6} ${dx + Math.sin(f / 4 + i) * 6} ${-h} Q${dx + 16} ${-h * 0.5} ${dx + 22} 0Z`} fill="#FF7A2A" opacity={0.9} />
                <path d={`M${dx - 10} 0 Q${dx - 6} ${-h * 0.4} ${dx + Math.sin(f / 4 + i) * 4} ${-h * 0.6} Q${dx + 8} ${-h * 0.3} ${dx + 10} 0Z`} fill="#FFE07A" />
              </g>
            );
          })}
          <Glow x={0} y={-40} r={420 * k} k={1} />
        </g>
      )}
    </g>
  );
};

/* khói bếp bốc lên */
const Khoi: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.35 * k}>
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 40) % 120) / 120;
        return <circle key={i} cx={x + Math.sin(f / 20 + i) * 30 + t * 40} cy={y - t * 420} r={40 + t * 90} fill="#D8D4CC" opacity={1 - t} />;
      })}
    </g>
  );
};

/* ---------- BẾP RƠM MÁI RẠ (chái nhà): vách đất ám khói, gác bếp, ổ rơm, kiềng ba chân và nồi gang, chum nước, chạn bát tre,
 * cái chõng tre với mâm nhôm nhỏ (chỗ bà ăn), cửa bếp nhìn ra sân
 * (ngồi chõng: sit x≈0.62 y≈1600 size 600 · ngồi ổ rơm / tựa cột: sit x≈0.3 y≈1640 · đứng cửa bếp: x≈0.86 y≈1700)
 * variants: night (đêm, lửa rơm) · cold (đêm rét tháng Chạp, than tàn, sương lùa cửa) · bat (bát mẻ có cơm trên mâm nhôm)
 *           dua (bát mẻ còn nửa cơm, đôi đũa gác ngang) · day (ban ngày, nắng qua cửa) · tv (tiếng ti vi trên nhà: cửa sáng xanh) ---------- */
export const BepRom: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const cold = has("cold");
  const night = has("night") || cold;
  const wall = night ? "#3A2C22" : "#8A6A4A";
  return (
    <g>
      <rect width={W} height={H} fill={wall} />
      {/* vách đất, vết ám khói */}
      <path d="M0 0 L1080 0 L1080 600 Q700 520 380 640 Q160 700 0 600Z" fill="#1E1610" opacity={0.55} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${(i * 83) % 1080} ${300 + ((i * 137) % 700)} q20 6 40 0`} stroke="#5A4430" strokeWidth={4} opacity={0.4} fill="none" />)}
      {/* mái rạ, gác bếp tre có ngô treo */}
      <path d="M0 0 L1080 0 L1080 160 L0 220Z" fill={night ? "#2A1E12" : "#6A5230"} />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={i * 38} y1={0} x2={i * 38 - 20} y2={200 - (i * 38) / 18} stroke="#8A7040" strokeWidth={3} opacity={0.45} />)}
      <rect x={60} y={300} width={620} height={18} fill="#5A3E20" stroke={LINE} strokeWidth={3} />
      {[100, 180, 260, 340, 420, 500, 580].map((x) => <line key={x} x1={x} y1={300} x2={x} y2={320} stroke={LINE} strokeWidth={3} />)}
      {[160, 230, 440].map((x, i) => (
        <g key={x} transform={`translate(${x} 318) rotate(${Math.sin(f / 50 + i) * 2})`}>
          <line x1={0} y1={0} x2={0} y2={40} stroke="#5A3E20" strokeWidth={3} />
          <ellipse cx={0} cy={90} rx={20} ry={52} fill="#D8A83A" stroke={LINE} strokeWidth={3} />
          <path d="M-20 50 q-30 -10 -20 -40 M20 50 q30 -10 20 -40" stroke="#B8A070" strokeWidth={4} fill="none" />
        </g>
      ))}
      {/* cửa bếp bên phải nhìn ra sân */}
      <g transform="translate(820 360)">
        <rect x={0} y={0} width={260} height={880} fill={cold ? "#7A8A98" : night ? (has("tv") ? "#2A3A5A" : "#141820") : "#F4E4B4"} />
        {cold && <rect x={0} y={0} width={260} height={880} fill="#E8EEF4" opacity={0.35 + Math.sin(f / 30) * 0.08} />}
        {!night && <path d="M0 880 L260 880 L120 1300 L-200 1300Z" fill="#FFF0C0" opacity={0.2} />}
        {has("tv") && <rect x={0} y={0} width={260} height={880} fill="#6A9AE0" opacity={0.18 + Math.sin(f / 3) * 0.06} />}
        <rect x={-16} y={-10} width={24} height={900} fill="#4A3018" stroke={LINE} strokeWidth={3} />
      </g>
      {/* chạn bát tre trên tường trái */}
      <g transform="translate(120 560)">
        <rect x={-80} y={0} width={220} height={260} fill="#7A5A30" stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((k) => <line key={k} x1={-80} y1={80 + k * 80} x2={140} y2={80 + k * 80} stroke={LINE} strokeWidth={3} />)}
        {[-50, -10, 30, 70, 110].map((x, k) => <ellipse key={x} cx={x} cy={70} rx={20} ry={8} fill="#E8E2D4" stroke={LINE} strokeWidth={2} transform={`translate(0 ${(k % 2) * 4})`} />)}
        {[-40, 20, 80].map((x) => <path key={x} d={`M${x - 26} 156 Q${x} 128 ${x + 26} 156Z`} fill="#F2EEE4" stroke={LINE} strokeWidth={2} />)}
        {[-60, -54, -48, 100, 106].map((x) => <line key={x} x1={x} y1={190} x2={x + 6} y2={236} stroke="#C8A060" strokeWidth={4} />)}
      </g>
      {/* nền đất nện */}
      <rect x={0} y={1180} width={W} height={H - 1180} fill={night ? "#3A2C1E" : "#7A5A3A"} />
      {Array.from({ length: 18 }).map((_, i) => <ellipse key={i} cx={(i * 211) % 1080} cy={1240 + ((i * 97) % 600)} rx={30} ry={6} fill="#000" opacity={0.08} />)}
      {/* ổ rơm, kiềng ba chân, nồi gang ở trái */}
      <g>
        <path d="M0 1500 Q60 1340 220 1360 Q320 1380 340 1520 Q200 1580 0 1560Z" fill={night ? "#8A6A2A" : "#D8B040"} stroke="#8A6A2A" strokeWidth={3} />
        {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={20 + i * 14} y1={1380 + (i % 5) * 20} x2={40 + i * 14} y2={1520} stroke="#A88A3A" strokeWidth={3} opacity={0.6} />)}
        <g transform="translate(330 1400)">
          {[-70, 0, 70].map((dx) => <rect key={dx} x={dx - 16} y={-40} width={32} height={80} fill="#5A4A3E" stroke={LINE} strokeWidth={3} />)}
          <LuaBep x={0} y={30} k={0.8} tan={cold || has("day")} />
          <path d="M-90 -40 Q-90 -150 0 -156 Q90 -150 90 -40Z" fill="#2A2420" stroke={LINE} strokeWidth={4} />
          <ellipse cx={0} cy={-150} rx={92} ry={18} fill="#3A322C" stroke={LINE} strokeWidth={4} />
          {!cold && <Khoi x={0} y={-170} k={night ? 0.6 : 1} />}
        </g>
      </g>
      {/* chum nước, gáo dừa */}
      <g transform="translate(620 1280)">
        <path d="M-80 0 Q-110 -120 -60 -170 L60 -170 Q110 -120 80 0Z" fill="#7A4A2A" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-170} rx={62} ry={14} fill="#2A3A44" stroke={LINE} strokeWidth={3} />
        <path d="M30 -180 q30 -10 60 10" stroke="#6A4A2A" strokeWidth={10} fill="none" />
      </g>
      {/* chõng tre và mâm nhôm nhỏ */}
      <g transform="translate(640 1540)">
        <rect x={-230} y={-20} width={460} height={34} fill="#C8A060" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-226 + i * 40} y1={-18} x2={-226 + i * 40} y2={12} stroke="#8A6A3A" strokeWidth={3} />)}
        {[-210, 210].map((x) => <rect key={x} x={x - 10} y={14} width={20} height={130} fill="#A8803E" stroke={LINE} strokeWidth={3} />)}
        <g transform="translate(-60 -24)">
          <ellipse cx={0} cy={4} rx={130} ry={30} fill="#9AA0A4" stroke={LINE} strokeWidth={4} />
          <ellipse cx={0} cy={0} rx={116} ry={24} fill="#C8CED2" />
          {(has("bat") || has("dua")) && <BatMe x={-30} y={-6} s={0.36} rice dua={has("dua")} />}
          {(has("bat") || has("dua")) && <ellipse cx={60} cy={-4} rx={34} ry={11} fill="#7AA03A" stroke={LINE} strokeWidth={2} />}
        </g>
      </g>
      {/* tiền cảnh: bó rơm, que cời */}
      <path d="M-20 1920 Q40 1760 160 1790 Q220 1820 200 1920Z" fill={night ? "#6A5020" : "#C8A038"} opacity={0.95} />
      <line x1={880} y1={1920} x2={1000} y2={1700} stroke="#3A2A1A" strokeWidth={14} />
      {night && <rect width={W} height={H} fill="#0A0C14" opacity={cold ? 0.18 : 0.28} />}
      {cold && (
        <g opacity={0.5}>
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={1000 - ((f * 1.2 + i * 200) % 700)} cy={1240 + i * 70} rx={260} ry={60} fill="#E8EEF4" opacity={0.12} />
          ))}
        </g>
      )}
    </g>
  );
};

/* ---------- SÂN GẠCH NHÀ NGÓI BA GIAN: hiên cột gỗ, bậc thềm, cây cau, chum tương, dây phơi, xe đạp, chái bếp mái rạ bên phải
 * (đứng sân: y≈1720 · ngồi chõng hiên: sit x≈0.3 y≈1560 · đứng hiên: y≈1520)
 * variants: summer (nắng hè, xe đạp chở bao gạo) · tang (đám tang: rạp bạt, khăn trắng, vòng hoa) · dusk (nhá nhem) · night ---------- */
export const SanNgoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dusk = has("dusk");
  const tang = has("tang");
  return (
    <g>
      <defs>
        <linearGradient id="bmSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dusk ? "#5A4A6A" : tang ? "#B8BCC0" : "#9ACCE8"} />
          <stop offset="100%" stopColor={dusk ? "#E89A6A" : tang ? "#E0E0DA" : "#F4ECCC"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bmSky)" />
      {/* tre xa */}
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${i * 130} 640 q${20 + Math.sin(f / 30 + i) * 6} -200 ${-10} -380`} stroke="#4A7A3A" strokeWidth={10} fill="none" opacity={0.6} />
      ))}
      <path d="M0 520 Q200 380 420 470 Q640 360 860 460 Q980 400 1080 450 L1080 700 L0 700Z" fill="#4E7A3E" opacity={0.75} />
      {/* nhà ngói ba gian bên trái: mái đỏ, hiên cột */}
      <g>
        <path d="M-40 560 L720 560 L660 420 L20 420Z" fill="#B8503A" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={i * 46} y1={430} x2={i * 46 - 10} y2={560} stroke="#8A3424" strokeWidth={3} />)}
        <rect x={0} y={560} width={680} height={560} fill="#E8D8B0" stroke={LINE} strokeWidth={4} />
        <rect x={0} y={560} width={680} height={60} fill="#000" opacity={0.15} />
        {[40, 260, 460, 660].map((x) => <rect key={x} x={x - 14} y={560} width={28} height={560} fill="#7A4A26" stroke={LINE} strokeWidth={3} />)}
        {[150, 360, 560].map((x) => (
          <g key={x}>
            <rect x={x - 70} y={680} width={140} height={440} fill={dusk ? "#E8A050" : "#3A2A1E"} stroke="#5A3418" strokeWidth={5} />
            {[0, 1, 2].map((k) => <rect key={k} x={x - 56} y={700 + k * 140} width={112} height={110} fill="none" stroke="#5A3418" strokeWidth={4} />)}
          </g>
        ))}
        {/* bậc thềm */}
        <rect x={-20} y={1120} width={720} height={40} fill="#A89A88" stroke={LINE} strokeWidth={3} />
        <rect x={-20} y={1160} width={740} height={40} fill="#988A78" stroke={LINE} strokeWidth={3} />
      </g>
      {/* chái bếp mái rạ bên phải, khói */}
      <g transform="translate(760 620)">
        <path d="M-40 140 L360 140 L320 -20 L0 -20Z" fill="#9A7A40" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 32} y1={-16} x2={i * 32 - 20} y2={138} stroke="#7A5A28" strokeWidth={3} />)}
        <rect x={0} y={140} width={320} height={420} fill="#7A5A3A" stroke={LINE} strokeWidth={4} />
        <rect x={40} y={220} width={130} height={340} fill="#1A120C" />
        <Khoi x={240} y={-20} k={0.8} />
      </g>
      {/* sân gạch đỏ */}
      <rect x={0} y={1200} width={W} height={H - 1200} fill="#B8683E" />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={1200 + i * 76} x2={W} y2={1200 + i * 76} stroke="#7A3A1E" strokeWidth={3} opacity={0.3} />)}
      {Array.from({ length: 14 }).map((_, i) => <line key={`v${i}`} x1={i * 90} y1={1200} x2={i * 90 - 200} y2={H} stroke="#7A3A1E" strokeWidth={3} opacity={0.2} />)}
      {/* cây cau, chum tương, dây phơi */}
      <g transform="translate(1000 1260)">
        <rect x={-14} y={-1100} width={28} height={1100} fill="#9A9078" stroke={LINE} strokeWidth={3} />
        {[-60, -20, 20, 60].map((d, k) => <path key={k} d={`M0 -1100 q${d * 3} ${-30 + Math.sin(f / 25 + k) * 8} ${d * 5} 90`} stroke="#4A7A2A" strokeWidth={14} fill="none" />)}
      </g>
      {[860, 930].map((x, k) => (
        <g key={x} transform={`translate(${x} ${1280 + k * 20})`}>
          <path d="M-46 0 Q-62 -70 -30 -100 L30 -100 Q62 -70 46 0Z" fill="#6A3A20" stroke={LINE} strokeWidth={3} />
          <ellipse cx={0} cy={-100} rx={34} ry={10} fill="#5A5248" stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      <line x1={0} y1={980} x2={740} y2={900} stroke="#3A3A3A" strokeWidth={3} />
      {!tang && [120, 300].map((x, i) => (
        <path key={x} d={`M${x} ${966 - x / 10} l${90} -8 l-6 ${110 + Math.sin(f / 20 + i) * 4} l-80 6Z`} fill={i ? "#8A9AB0" : "#C8B8A0"} stroke={LINE} strokeWidth={2} />
      ))}
      {has("summer") && (
        <g transform="translate(250 1640)">
          {/* xe đạp chở bao gạo */}
          {[-110, 110].map((dx) => (
            <g key={dx}>
              <circle cx={dx} cy={0} r={74} fill="none" stroke="#2A2A2A" strokeWidth={8} />
              <circle cx={dx} cy={0} r={8} fill="#2A2A2A" />
            </g>
          ))}
          <path d="M-110 0 L-20 -100 L110 0 M-20 -100 L80 -100 L110 0 M80 -100 L70 -150 M-30 -116 L-10 -116" stroke="#2A3A5A" strokeWidth={9} fill="none" />
          <path d="M-160 -150 Q-110 -200 -50 -150 L-40 -90 L-170 -90Z" fill="#E8E0C8" stroke={LINE} strokeWidth={4} />
          <Glow x={540} y={1300} r={700} k={0.2} />
        </g>
      )}
      {tang && (
        <g>
          {/* rạp bạt, khăn trắng, vòng hoa */}
          <path d="M-20 980 L1100 900 L1100 960 L-20 1050Z" fill="#3A5A8A" opacity={0.85} />
          {[80, 540, 1000].map((x) => <line key={x} x1={x} y1={1020 - x / 14} x2={x} y2={1500} stroke="#6A4A2A" strokeWidth={10} />)}
          <g transform="translate(860 1440)">
            <circle cx={0} cy={0} r={96} fill="none" stroke="#F4F4F0" strokeWidth={34} />
            <circle cx={0} cy={0} r={96} fill="none" stroke="#C8D8E8" strokeWidth={8} strokeDasharray="14 18" />
            <rect x={-20} y={100} width={40} height={180} fill="#4A4A4A" />
          </g>
          <rect x={300} y={1360} width={380} height={150} fill="#5A2A1E" stroke={LINE} strokeWidth={5} />
          <path d="M280 1360 L700 1360 L660 1320 L320 1320Z" fill="#7A3A24" stroke={LINE} strokeWidth={4} />
        </g>
      )}
      {(has("night") || dusk) && <rect width={W} height={H} fill="#1A1830" opacity={dusk ? 0.22 : 0.45} />}
    </g>
  );
};

/* ---------- LÀNG LÚA VŨ THƯ (1998): ruộng lúa, đường làng gạch nghiêng, rặng tre, nhà ngói xen nhà mái rạ, cột điện dây võng
 * (đứng đường làng: y≈1720) variants: dawn (rạng sáng, gà gáy) · spring (mạ xanh tháng Ba) ---------- */
export const LangVuThu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dawn = has("dawn");
  return (
    <g>
      <defs>
        <linearGradient id="lvtSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dawn ? "#4A5A8A" : "#8CC4E8"} />
          <stop offset="70%" stopColor={dawn ? "#F0A878" : "#E8F2EC"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#lvtSky)" />
      {dawn && <circle cx={760} cy={760} r={70} fill="#FFD8A0" opacity={0.9} />}
      {/* mây trôi */}
      {[0, 1].map((i) => (
        <ellipse key={i} cx={((f * 0.6 + i * 520) % 1400) - 160} cy={240 + i * 120} rx={150} ry={34} fill="#FFFFFF" opacity={dawn ? 0.25 : 0.6} />
      ))}
      {/* rặng tre và mái nhà xa */}
      <path d="M0 820 Q120 640 260 760 Q380 620 520 740 Q660 640 800 750 Q940 660 1080 760 L1080 900 L0 900Z" fill={dawn ? "#2E3E3A" : "#3E6A3A"} />
      {[150, 420, 700].map((x, i) => (
        <g key={x} transform={`translate(${x} 860)`}>
          <path d={`M-80 0 L80 0 L60 -60 L-60 -60Z`} fill={i === 1 ? "#9A7A40" : "#A8503A"} stroke={LINE} strokeWidth={3} />
          <rect x={-70} y={0} width={140} height={60} fill="#D8C8A0" stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      {/* cột điện, dây võng */}
      {[220, 860].map((x) => (
        <g key={x}>
          <rect x={x - 8} y={560} width={16} height={420} fill="#8A8A88" stroke={LINE} strokeWidth={2} />
          <rect x={x - 50} y={580} width={100} height={10} fill="#6A6A68" />
        </g>
      ))}
      <path d="M180 585 Q540 680 820 585 M260 585 Q540 700 900 585" stroke="#2A2A2A" strokeWidth={3} fill="none" />
      {/* ruộng lúa */}
      <rect x={0} y={900} width={W} height={1020} fill={dawn ? "#4A6A3A" : "#7AB04A"} />
      {Array.from({ length: 26 }).map((_, r) =>
        Array.from({ length: 16 }).map((_, c) => {
          const y = 930 + r * r * 1.3 + r * 12;
          if (y > 1920) return null;
          const x = (c * 80 + (r % 2) * 40) * (1 + r * 0.02) - r * 6;
          const sway = Math.sin(f / 22 + c * 0.6 + r * 0.3) * (2 + r * 0.25);
          return <path key={`${r}-${c}`} d={`M${x} ${y} q${sway} ${-12 - r} ${sway * 2} ${-22 - r * 1.6}`} stroke={dawn ? "#6A8A4A" : "#5A9A2E"} strokeWidth={2 + r * 0.25} fill="none" />;
        }),
      )}
      {/* bờ ruộng, đường làng gạch nghiêng */}
      <path d="M380 1920 Q480 1300 560 920 L620 920 Q640 1300 820 1920Z" fill="#B8784A" />
      {Array.from({ length: 16 }).map((_, i) => {
        const y = 940 + i * i * 4.2;
        const w = 60 + i * 26;
        return <line key={i} x1={590 - w / 2} y1={y} x2={590 + w / 2} y2={y} stroke="#8A4E2A" strokeWidth={2 + i * 0.3} opacity={0.5} />;
      })}
      {/* tiền cảnh: bụi cỏ */}
      <path d="M0 1920 Q40 1780 120 1800 Q160 1700 230 1790 Q300 1760 320 1920Z" fill="#3E6A2A" />
      {dawn && <rect width={W} height={H} fill="#F0A070" opacity={0.1} style={{ mixBlendMode: "screen" }} />}
    </g>
  );
};

/* ---------- VƯỜN SAU VÀ AO BÈO: bờ ao, bụi chuối, đống rác cuối vườn (vỏ trấu, lá chuối khô), cầu ao gỗ
 * (đứng bờ ao: x≈0.3 y≈1500) variants: night (đêm trăng) · rac (ban ngày, đống rác có cái bát mẻ) · splash (vòng nước loang giữa ao) ---------- */
export const AoVuon: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#1A2234" : "#A8CCE0"} />
      {night && <circle cx={860} cy={260} r={60} fill="#F4F0D8" />}
      {night && <Glow x={860} y={260} r={200} k={0.3} />}
      {/* tre, chuối xa */}
      <path d="M0 700 Q180 520 360 640 Q540 500 720 620 Q900 520 1080 620 L1080 820 L0 820Z" fill={night ? "#0E1A14" : "#3E6A34"} />
      {[120, 900].map((x, i) => (
        <g key={x} transform={`translate(${x} 900)`}>
          <rect x={-12} y={-260} width={24} height={260} fill={night ? "#1E2A1A" : "#6A8A3A"} />
          {[-1, 1].map((s) => (
            <path key={s} d={`M0 -240 q${s * 140} ${-40 + Math.sin(f / 30 + i) * 6} ${s * 220} 60 q${-s * 90} -10 ${-s * 220} -40Z`} fill={night ? "#1A3020" : "#5A9A3A"} stroke={LINE} strokeWidth={2} />
          ))}
        </g>
      ))}
      {/* mặt ao bèo */}
      <path d="M0 980 Q540 900 1080 980 L1080 1500 Q540 1560 0 1500Z" fill={night ? "#1E3440" : "#5A8A6A"} />
      {Array.from({ length: 70 }).map((_, i) => (
        <ellipse key={i} cx={(i * 157) % 1080} cy={1000 + ((i * 89) % 480)} rx={10 + (i % 4) * 3} ry={5} fill={night ? "#2E5A3A" : "#8AC04A"} opacity={0.85} />
      ))}
      {night && <path d="M760 1040 q100 16 200 0" stroke="#E8E4C8" strokeWidth={6} opacity={0.4 + Math.sin(f / 10) * 0.1} />}
      {has("splash") &&
        [0, 1, 2].map((k) => {
          const t = ((f + k * 20) % 60) / 60;
          return <ellipse key={k} cx={620} cy={1200} rx={30 + t * 200} ry={8 + t * 50} fill="none" stroke="#E8F0F4" strokeWidth={4} opacity={1 - t} />;
        })}
      {/* vot: thằng bé tám tuổi lội giữa ao đêm, nước đến ngực, giơ cái bát mẻ lên khỏi mặt nước (bóng tối, ánh trăng viền) */}
      {has("vot") && (
        <g transform={`translate(600 ${1210 + Math.sin(f / 14) * 4})`}>
          {/* tay phải giơ bát */}
          <path d="M34 -120 Q70 -200 90 -300" stroke="#1A1E24" strokeWidth={26} strokeLinecap="round" fill="none" />
          <g transform="translate(96 -330)">
            <BatMe x={0} y={0} s={0.34} wet />
          </g>
          {/* tay trái vịn mặt nước */}
          <path d="M-34 -110 Q-80 -60 -110 -10" stroke="#1A1E24" strokeWidth={24} strokeLinecap="round" fill="none" />
          {/* thân, đầu */}
          <path d="M-48 10 Q-52 -120 0 -140 Q52 -120 48 10Z" fill="#1A1E24" />
          <circle cx={0} cy={-190} r={50} fill="#1A1E24" />
          <path d="M-46 -200 Q0 -250 46 -200" stroke="#C8D4E0" strokeWidth={4} fill="none" opacity={0.6} />
          <path d="M40 -130 Q50 -60 46 0" stroke="#C8D4E0" strokeWidth={3} fill="none" opacity={0.45} />
          {/* mặt nước che ngang ngực, vòng sóng */}
          <path d="M-260 0 Q0 -14 260 0 L260 160 L-260 160Z" fill="#1E3440" />
          {[0, 1].map((k) => {
            const t = ((f + k * 30) % 60) / 60;
            return <ellipse key={k} cx={0} cy={0} rx={70 + t * 160} ry={10 + t * 26} fill="none" stroke="#C8D8E4" strokeWidth={3} opacity={0.7 * (1 - t)} />;
          })}
          {Array.from({ length: 9 }).map((_, i) => (
            <ellipse key={i} cx={-220 + i * 55} cy={20 + (i % 3) * 18} rx={12} ry={5} fill="#2E5A3A" />
          ))}
        </g>
      )}
      {/* cầu ao gỗ */}
      <g transform="translate(180 1440)">
        <rect x={0} y={-30} width={300} height={36} fill="#7A5A3A" stroke={LINE} strokeWidth={3} />
        {[20, 270].map((x) => <rect key={x} x={x} y={0} width={16} height={120} fill="#5A3E28" />)}
      </g>
      {/* bờ đất, đống rác cuối vườn bên phải */}
      <path d="M0 1500 Q540 1560 1080 1500 L1080 1920 L0 1920Z" fill={night ? "#2A2418" : "#8A6A40"} />
      <g transform="translate(820 1700)">
        <path d="M-200 60 Q-150 -100 0 -120 Q160 -100 200 60Z" fill={night ? "#3A3020" : "#A88A50"} stroke={LINE} strokeWidth={3} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-150 + i * 26} ${-20 + (i % 3) * 20} q14 -30 30 0`} stroke={night ? "#5A4A2A" : "#7A6A30"} strokeWidth={6} fill="none" />)}
        <path d="M-120 -40 q60 -60 140 -20 q-60 10 -140 20Z" fill={night ? "#4A4020" : "#B89A4A"} />
        {has("rac") && <BatMe x={20} y={-70} s={0.4} />}
      </g>
      {/* tiền cảnh: lá chuối mép trái */}
      <path d={`M-40 1920 Q60 1600 ${180 + Math.sin(f / 26) * 8} 1460 Q120 1700 120 1920Z`} fill={night ? "#0E1A10" : "#4A8A2E"} />
      {night && <rect width={W} height={H} fill="#0A1020" opacity={0.25} />}
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenCan: React.FC<{ c: string; id: string }> = ({ c, id }) => (
  <g>
    <defs>
      <radialGradient id={`bmCan${id}`} cx="50%" cy="45%" r="70%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#120E0C" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#bmCan${id})`} />
  </g>
);

/* mặt gỗ bàn thờ sơn đỏ, vân gỗ */
const MatBanTho: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill="#6A2418" />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M0 ${y + 30 + i * 60} q540 ${-14 + (i % 3) * 10} 1080 0`} stroke="#4A1810" strokeWidth={4} fill="none" opacity={0.5} />)}
    <rect x={0} y={y} width={W} height={14} fill="#8A3424" />
  </g>
);

/* bát mẻ úp trên bàn thờ, cạnh chân bát hương (ướt nếu "wet") */
const BatUpBanTho: React.FC<{ wet?: boolean }> = ({ wet }) => (
  <g>
    <NenCan c="#5A3A2A" id="up" />
    <MatBanTho y={1180} />
    {/* chân bát hương to, mép ảnh thờ mờ phía sau */}
    <g opacity={0.85}>
      <rect x={60} y={260} width={300} height={400} fill="#5A3420" stroke={LINE} strokeWidth={6} />
      <rect x={84} y={284} width={252} height={352} fill="#C8C0AC" />
      <circle cx={210} cy={420} r={60} fill="#8A8070" />
      <path d="M130 636 Q210 520 290 636Z" fill="#5A4A3E" />
    </g>
    <BatHuong x={230} y={1180} s={1.6} />
    <BatMe x={680} y={1180} s={2} up wet={wet} />
    <Glow x={980} y={800} r={300} k={0.5} />
  </g>
);

/* cận miệng bát: chỗ mẻ hình răng khuyết */
const MiengBat: React.FC = () => (
  <g>
    <NenCan c="#6A4A34" id="mieng" />
    <MatBanTho y={1300} />
    <BatMe x={540} y={1320} s={3.6} />
    <Glow x={760} y={900} r={260} k={0.4} />
  </g>
);

/* sáng sau giỗ đầu: đôi đũa gác ngang miệng bát mẻ, che đúng chỗ mẻ, khói hương mỏng */
const DuaGac: React.FC<{ mam?: boolean }> = ({ mam }) => {
  const f = useCurrentFrame();
  if (mam)
    return (
      <g>
        {/* dưới bếp: mâm nhôm nhỏ trên chõng tre, ánh lửa rơm */}
        <NenCan c="#5A3A22" id="duaMam" />
        <rect x={0} y={1200} width={W} height={720} fill="#B8904E" />
        {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 80} y1={1200} x2={i * 80 - 60} y2={1920} stroke="#8A6A3A" strokeWidth={6} />)}
        <ellipse cx={540} cy={1330} rx={500} ry={130} fill="#8A9094" stroke={LINE} strokeWidth={6} />
        <ellipse cx={540} cy={1310} rx={460} ry={104} fill="#C8CED2" />
        <BatMe x={480} y={1330} s={2.4} rice dua />
        <ellipse cx={880} cy={1300} rx={90} ry={30} fill="#7AA03A" stroke={LINE} strokeWidth={3} />
        <Glow x={120} y={1100} r={500} k={0.8} />
      </g>
    );
  return (
    <g>
      <NenCan c="#7A6250" id="dua" />
      <MatBanTho y={1240} />
      <BatMe x={540} y={1260} s={3} rice dua />
      {[0, 1].map((k) => (
        <path key={k} d={`M${200 + k * 60} 1240 q${20 + Math.sin(f / 20 + k) * 10} -300 -10 -600 q-30 -300 ${10 + Math.sin(f / 26) * 10} -500`} stroke="#F4F2EC" strokeWidth={6} fill="none" opacity={0.3} />
      ))}
      <rect width={W} height={H} fill="#9AB0C8" opacity={0.12} />
    </g>
  );
};

/* canh cua đổ tràn mâm cỗ, cái bát lăn ra mép mâm */
const CanhDo: React.FC = () => (
  <g>
    <NenCan c="#8A5A34" id="canh" />
    <rect x={0} y={1000} width={W} height={920} fill="#D8C080" />
    {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={i * 60} y1={1000} x2={i * 60 - 120} y2={1920} stroke="#B89A5A" strokeWidth={4} opacity={0.5} />)}
    <g transform="translate(540 1260) scale(2.2)">
      <MamCo x={0} y={0} spill />
    </g>
    <BatMe x={860} y={1640} s={1.3} />
    <Glow x={540} y={700} r={500} k={0.35} />
  </g>
);

/* chồng bát mới trong chạn, cái nào cũng mẻ một miếng ở đúng chỗ ấy */
const ChongBatMe: React.FC = () => (
  <g>
    <NenCan c="#6A5A40" id="chong" />
    <rect x={0} y={1100} width={W} height={820} fill="#7A5A30" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 150} y1={1100} x2={i * 150} y2={1920} stroke="#5A3E20" strokeWidth={6} />)}
    <BatMe x={300} y={1080} s={1.4} />
    <BatMe x={760} y={1080} s={1.4} />
    <BatMe x={530} y={1560} s={1.8} />
    <BatMe x={170} y={1600} s={1.1} />
    <BatMe x={900} y={1600} s={1.1} />
    <Glow x={540} y={600} r={400} k={0.4} />
  </g>
);

/* mảnh bát vỡ trên nền gạch, cơm vãi */
const ManhVo: React.FC = () => (
  <g>
    <NenCan c="#7A4A30" id="vo" />
    <rect x={0} y={700} width={W} height={1220} fill="#A8603A" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={760 + i * 150} x2={W} y2={760 + i * 150} stroke="#6A3018" strokeWidth={4} opacity={0.4} />)}
    {[
      [420, 1200, -20],
      [620, 1260, 30],
      [520, 1420, 80],
      [340, 1380, 140],
      [700, 1460, -60],
    ].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
        <path d="M-70 0 Q-60 -50 0 -56 L50 -20 L20 30Z" fill="#F2EEE4" stroke={LINE} strokeWidth={4} />
        <path d="M-50 -24 q30 10 60 0" stroke={LAM} strokeWidth={4} fill="none" />
      </g>
    ))}
    {Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={300 + ((i * 53) % 520)} cy={1150 + ((i * 71) % 420)} rx={7} ry={4} fill="#FAF8F0" />)}
    {/* đôi đũa trẻ con nằm lăn lóc */}
    <line x1={760} y1={1600} x2={980} y2={1500} stroke="#C8A060" strokeWidth={10} strokeLinecap="round" />
    <line x1={740} y1={1640} x2={990} y2={1560} stroke="#B8904E" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/* bàn tay già run cầm cái bát mẻ (old) / bàn tay trẻ con run (child) */
const TayRun: React.FC<{ child?: boolean }> = ({ child }) => {
  const f = useCurrentFrame();
  const sh = Math.sin(f * 1.9) * 5 + Math.sin(f * 3.1) * 3;
  const skin = child ? "#F0CCA8" : "#C89A74";
  return (
    <g>
      <NenCan c={child ? "#7A6A50" : "#4A3424"} id={child ? "tayBe" : "tayGia"} />
      <g transform={`translate(${540 + sh} 1100) scale(${child ? 1.9 : 2.2})`}>
        <BatMe x={0} y={0} rice chip={!child} />
        {/* hai bàn tay ôm bát */}
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(${s} 1)`}>
            <path d="M-150 220 Q-150 120 -124 40 Q-116 -6 -96 -2 Q-84 4 -92 40 Q-96 70 -98 90 Q-80 70 -62 82 Q-70 110 -96 140 Q-112 180 -112 220Z" fill={skin} stroke={LINE} strokeWidth={4} />
            {!child && <path d="M-130 80 q10 -10 20 0 M-136 110 q10 -10 22 0" stroke="#8A6A4A" strokeWidth={2} fill="none" />}
          </g>
        ))}
      </g>
      {/* hạt cơm rơi */}
      {[0, 1, 2].map((k) => {
        const t = ((f + k * 15) % 40) / 40;
        return <ellipse key={k} cx={460 + k * 70} cy={1260 + t * 400} rx={8} ry={4} fill="#FAF8F0" opacity={1 - t} />;
      })}
    </g>
  );
};

/* bậc cửa gạch buổi sớm: đôi dép nhựa trẻ con ướt, dính bèo tấm, vũng nước nhỏ */
const DepBeo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#5A6470" id="depBeo" />
      {/* tường vôi và khung cửa gỗ phía sau */}
      <rect x={0} y={0} width={W} height={1000} fill="#B8B0A0" opacity={0.55} />
      <rect x={640} y={0} width={360} height={1000} fill="#5A3E28" stroke={LINE} strokeWidth={4} />
      <rect x={660} y={20} width={320} height={980} fill="#2A2018" />
      {/* bậc gạch */}
      <rect x={0} y={1000} width={W} height={180} fill="#A0503A" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 190} y1={1000} x2={i * 190} y2={1180} stroke="#6A3020" strokeWidth={4} />)}
      <rect x={0} y={1180} width={W} height={H - 1180} fill="#8A4632" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={1260 + i * 150} x2={W} y2={1260 + i * 150} stroke="#6A3020" strokeWidth={4} />)}
      {/* vũng nước */}
      <ellipse cx={540} cy={1420} rx={330} ry={70} fill="#6A7A88" opacity={0.55} />
      {/* đôi dép nhựa xanh trẻ con */}
      {[[400, 1380, -14], [640, 1400, 10]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M-60 -150 Q-74 -40 -56 60 Q0 96 56 60 Q74 -40 60 -150 Q0 -190 -60 -150Z" fill="#3A8AB0" stroke={LINE} strokeWidth={5} />
          <path d="M-46 -60 Q0 -110 46 -60" stroke="#1E5A7A" strokeWidth={16} fill="none" />
          {Array.from({ length: 6 }).map((_, k) => <ellipse key={k} cx={-36 + ((k * 23) % 70)} cy={-120 + k * 30} rx={10} ry={5} fill="#7AB04A" stroke="#3A6A2A" strokeWidth={2} />)}
        </g>
      ))}
      {/* giọt nước nhỏ từ quai dép */}
      {[0, 1].map((k) => {
        const t = ((f + k * 22) % 44) / 44;
        return <ellipse key={k} cx={420 + k * 230} cy={1300 + t * 90} rx={6} ry={9} fill="#C8D8E4" opacity={1 - t} />;
      })}
      {/* bèo vương trên bậc */}
      {Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={160 + ((i * 97) % 760)} cy={1100 + ((i * 53) % 420)} rx={9} ry={5} fill="#7AB04A" />)}
      <rect width={W} height={H} fill="#A8C0D8" opacity={0.12} />
    </g>
  );
};

const CLOSEUP_BM_LIST: Record<string, [string, React.FC]> = {
  depBeo: ["bậc cửa gạch buổi sớm: đôi dép nhựa trẻ con ướt, dính bèo tấm, nước nhỏ giọt", DepBeo],
  batUp: ["bàn thờ: cái bát mẻ trắng hoa lam ÚP SẤP cạnh bát hương, mép ảnh thờ phía sau", () => <BatUpBanTho />],
  batUpUot: ["bàn thờ: cái bát mẻ úp sấp, CÒN ƯỚT, dính bèo tấm, nước nhỏ xuống mặt gỗ", () => <BatUpBanTho wet />],
  miengBat: ["cận miệng cái bát mẻ: chỗ mẻ hình răng khuyết", MiengBat],
  duaGacMam: ["dưới bếp: mâm nhôm trên chõng tre, bát mẻ ăn xong, đôi đũa gác ngang che chỗ mẻ (tật của bà)", () => <DuaGac mam />],
  duaGac: ["bàn thờ buổi sớm: đôi đũa gác ngang miệng bát mẻ (có cơm), che đúng chỗ mẻ, khói hương mỏng", () => <DuaGac />],
  canhDo: ["mâm cỗ giỗ: canh cua rau đay đổ tràn, cái bát lăn ra mép mâm, mẻ miệng", CanhDo],
  chongBatMe: ["chạn bát: mấy cái bát mới, cái nào cũng mẻ một miếng đúng chỗ ấy", ChongBatMe],
  manhVo: ["mảnh bát vỡ trên nền gạch, cơm vãi, đôi đũa trẻ con", ManhVo],
  tayGiaRun: ["bàn tay già run run ôm cái bát mẻ có cơm, hạt cơm rơi", () => <TayRun />],
  tayBeRun: ["bàn tay trẻ con run run ôm cái bát có cơm, hạt cơm rơi", () => <TayRun child />],
};
export const CLOSEUP_BM = Object.keys(CLOSEUP_BM_LIST);
export const CLOSEUP_BM_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_BM_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupBM: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_BM_LIST[item]?.[1];
  return C ? <C /> : null;
};
