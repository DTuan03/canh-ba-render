import React from "react";
import { useCurrentFrame } from "remotion";
import { Candle, FLOOR_Y, H, W, WoodFloor } from "./Backgrounds";
import { LINE } from "./Character";

/* Bối cảnh tập "Chiếc đài của mẹ" (Thái Bình 1994, kiểu K1): gian giữa nhà ngói có ban thờ mới và cái đài,
 * vườn chuối, đường đê, hàng nước chè đầu chợ, cảnh cận đồ vật. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/** Cái đài bán dẫn vỏ gỗ (kiểu National đời 80–90). on = đèn đỏ sáng, kim rung; open = nắp pin mở, ngăn trống. */
export const Radio: React.FC<{ x: number; y: number; s?: number; on?: boolean; open?: boolean; rot?: number; knobZero?: boolean }> = ({ x, y, s = 1, on, open, rot = 0, knobZero }) => {
  const f = useCurrentFrame();
  const glow = on ? 0.75 + Math.sin(f / 4) * 0.2 : 0;
  const jitter = on ? Math.sin(f * 1.7) * 3 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* ăng-ten */}
      <line x1={120} y1={-120} x2={190} y2={-320} stroke="#BFC3C6" strokeWidth={6} strokeLinecap="round" />
      <circle cx={190} cy={-320} r={7} fill="#BFC3C6" stroke={LINE} strokeWidth={2} />
      {/* quai xách */}
      <path d="M-120 -120 Q-120 -175 -60 -175 L60 -175 Q120 -175 120 -120" stroke="#2A2420" strokeWidth={14} fill="none" />
      {/* thân gỗ */}
      <rect x={-170} y={-120} width={340} height={200} rx={20} fill="#8A5A36" stroke={LINE} strokeWidth={6} />
      <rect x={-150} y={-100} width={170} height={160} rx={10} fill="#3A2E26" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1={-140} x2={10} y1={-86 + i * 19} y2={-86 + i * 19} stroke="#5A4A3E" strokeWidth={5} />
      ))}
      {/* mặt dò sóng */}
      <rect x={34} y={-100} width={118} height={56} rx={6} fill="#E9DFC4" stroke={LINE} strokeWidth={3} />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={44 + i * 12} x2={44 + i * 12} y1={-90} y2={i % 2 ? -80 : -74} stroke="#5A4A3E" strokeWidth={2} />
      ))}
      <line x1={90 + jitter} x2={90 + jitter} y1={-96} y2={-48} stroke="#C0392B" strokeWidth={3} />
      {/* núm */}
      <g transform="translate(62 20)">
        <circle r={24} fill="#D9CDB2" stroke={LINE} strokeWidth={3} />
        <line x1={0} y1={0} x2={knobZero ? -16 : 14} y2={knobZero ? 12 : -16} stroke={LINE} strokeWidth={4} />
      </g>
      <circle cx={124} cy={20} r={20} fill="#D9CDB2" stroke={LINE} strokeWidth={3} />
      {/* đèn tín hiệu */}
      <circle cx={140} cy={-26} r={9} fill={on ? "#FF4A3A" : "#5A2A24"} stroke={LINE} strokeWidth={2} />
      {on && <circle cx={140} cy={-26} r={34} fill="#FF4A3A" opacity={0.25 * glow} />}
      {/* ngăn pin */}
      {open && (
        <g>
          {/* ngăn pin trống (khoét ở dưới thân) + nắp rời nằm bên cạnh */}
          <rect x={-150} y={66} width={170} height={10} fill="#1E1A18" />
          <rect x={-146} y={20} width={150} height={52} rx={4} fill="#1E1A18" stroke={LINE} strokeWidth={3} />
          {[-110, -40].map((cx) => <rect key={cx} x={cx - 26} y={30} width={52} height={32} rx={3} fill="none" stroke="#5A5046" strokeWidth={2} strokeDasharray="6 5" />)}
          <rect x={-80} y={110} width={150} height={40} rx={4} fill="#7A4E30" stroke={LINE} strokeWidth={3} transform="rotate(10 -5 130)" />
        </g>
      )}
    </g>
  );
};

/** Ban thờ mới: ảnh thờ, bát hương, đèn dầu nhỏ, cái đài. */
const Altar: React.FC<{ radio?: "on" | "off" | "none"; feast?: boolean; lampOut?: boolean }> = ({ radio = "off", feast, lampOut }) => (
  <g>
    <rect x={240} y={760} width={600} height={30} fill="#7A2E24" stroke={LINE} strokeWidth={5} />
    <rect x={260} y={790} width={560} height={300} fill="#8E3B2E" stroke={LINE} strokeWidth={5} />
    <rect x={290} y={820} width={500} height={240} fill="#7A2E24" stroke="#E3B23C" strokeWidth={4} />
    {/* ảnh thờ */}
    <g transform="translate(540 560)">
      <rect x={-90} y={-130} width={180} height={220} fill="#3A2E26" stroke={LINE} strokeWidth={5} />
      <rect x={-72} y={-112} width={144} height={184} fill="#D9D2C2" />
      <ellipse cx={0} cy={-30} rx={44} ry={54} fill="#B9B0A0" />
      <path d="M-60 72 Q0 10 60 72Z" fill="#8E8778" />
      <path d="M-46 -64 Q0 -100 46 -64 Q30 -86 0 -88 Q-30 -86 -46 -64Z" fill="#6E6A66" />
      <rect x={-90} y={-130} width={180} height={18} fill="#1E1A18" />
    </g>
    {/* bát hương */}
    <g transform="translate(540 740)">
      <path d="M-50 -30 L50 -30 L40 20 L-40 20Z" fill="#D8CBB0" stroke={LINE} strokeWidth={4} />
      {[-14, 0, 14].map((x) => <line key={x} x1={x} y1={-30} x2={x * 1.2} y2={-120} stroke="#B8322C" strokeWidth={4} />)}
    </g>
    {!lampOut && <Candle x={330} y={758} seed={2} smoke={false} />}
    {feast && (
      <g>
        <ellipse cx={420} cy={752} rx={70} ry={18} fill="#E9C46A" stroke={LINE} strokeWidth={3} />
        <circle cx={420} cy={736} r={26} fill="#F2E6C8" stroke={LINE} strokeWidth={3} />
        <ellipse cx={680} cy={752} rx={60} ry={16} fill="#C9A26B" stroke={LINE} strokeWidth={3} />
        <path d="M640 750 Q680 700 720 750Z" fill="#E0612C" stroke={LINE} strokeWidth={3} />
      </g>
    )}
    {radio !== "none" && <Radio x={720} y={720} s={0.5} on={radio === "on"} />}
  </g>
);

/** Gian giữa nhà ngói (Thái Bình 1994): tường vôi, cửa bức bàn, ban thờ mới.
 *  variant: night (đêm, đèn dầu) · radioOn (đài sáng đèn) · noRadio (đài không ở ban thờ: rơi xuống nền) · radioFloor (đài nằm dưới nền, nắp pin bật)
 *  · lampOut (đèn tắt, tối đen, chỉ còn đèn đỏ của đài) · feast (mâm cỗ giỗ) · clock (đồng hồ treo tường 8 giờ) */
export const GianGiua: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night") || has("lampOut");
  const radioState = has("noRadio") || has("radioFloor") ? "none" : has("radioOn") ? "on" : "off";
  return (
    <g>
      <rect width={W} height={H} fill="#E6DCC6" />
      <rect width={W} height={120} fill="#5E4230" />
      <rect y={120} width={W} height={26} fill="#7A5638" stroke={LINE} strokeWidth={4} />
      {/* cửa bức bàn hai bên */}
      {[30, 870].map((x) => (
        <g key={x}>
          <rect x={x} y={300} width={180} height={960} fill="#7A5638" stroke={LINE} strokeWidth={5} />
          {[0, 1, 2].map((i) => <rect key={i} x={x + 20} y={330 + i * 300} width={140} height={260} fill="#6A4A30" stroke={LINE} strokeWidth={3} />)}
        </g>
      ))}
      {/* đồng hồ treo tường */}
      {has("clock") && (
        <g transform="translate(540 230)">
          <circle r={62} fill="#F4EEE2" stroke={LINE} strokeWidth={5} />
          <line x1={0} y1={0} x2={0} y2={-44} stroke={LINE} strokeWidth={5} />
          <line x1={0} y1={0} x2={-34} y2={18} stroke={LINE} strokeWidth={6} />
        </g>
      )}
      <Altar radio={radioState} feast={has("feast")} lampOut={has("lampOut")} />
      <WoodFloor y={FLOOR_Y} color="#9A8A70" line="#887A62" />
      {/* chiếu */}
      <path d="M200 1500 L880 1500 L960 1800 L120 1800Z" fill="#D9C48E" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={190 + i * 72} y1={1500} x2={130 + i * 86} y2={1800} stroke="#BFA870" strokeWidth={3} />)}
      {has("radioFloor") && <Radio x={640} y={1420} s={0.6} rot={-14} open on={has("radioOn")} />}
      {night && !has("lampOut") && (
        <>
          <rect width={W} height={H} fill="#0E1638" opacity={0.5} />
          <defs>
            <radialGradient id="ggLamp">
              <stop offset="0%" stopColor="#FFC979" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#FFB25A" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={330} cy={720} r={380 * (1 + Math.sin(f / 3) * 0.05)} fill="url(#ggLamp)" />
        </>
      )}
      {has("lampOut") && <rect width={W} height={H} fill="#03040A" opacity={0.86} />}
      {has("lampOut") && radioState === "on" && <circle cx={790} cy={707} r={60} fill="#FF4A3A" opacity={0.35} />}
      {has("lampOut") && has("radioFloor") && has("radioOn") && <circle cx={690} cy={1390} r={70} fill="#FF4A3A" opacity={0.35} />}
    </g>
  );
};

/** Vườn chuối sau nhà. variant: fallen (rổ rau đổ, cái đài nằm trên cỏ còn đang hát) · measure (cọc, thước dây đo đất) · night */
export const VuonChuoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#DCE4C8" />
      <rect y={1100} width={W} height={H - 1100} fill="#7E9A5A" />
      {[80, 300, 560, 820, 1000].map((x, i) => {
        const sway = Math.sin(f / 25 + i) * 6;
        return (
          <g key={x} transform={`translate(${x} ${1150 - (i % 2) * 40})`}>
            <rect x={-18} y={-520} width={36} height={520} fill="#9AA86A" stroke={LINE} strokeWidth={4} />
            {[-1, 1].map((d) =>
              [0, 1, 2].map((k) => (
                <path key={`${d}-${k}`} d={`M0 ${-500 + k * 60} Q${d * (160 + sway)} ${-620 + k * 50} ${d * (300 + sway)} ${-520 + k * 70}`} stroke="#5E8A3E" strokeWidth={40 - k * 8} fill="none" strokeLinecap="round" />
              )),
            )}
          </g>
        );
      })}
      {/* luống rau */}
      {[1250, 1380, 1510].map((y) => (
        <g key={y}>
          <rect x={60} y={y} width={960} height={70} rx={30} fill="#6E5A3E" />
          {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={100 + i * 80} cy={y + 20} rx={26} ry={18} fill="#5E9A4E" stroke={LINE} strokeWidth={2} />)}
        </g>
      ))}
      {has("fallen") && (
        <g>
          <ellipse cx={420} cy={1720} rx={130} ry={40} fill="#B8935E" stroke={LINE} strokeWidth={4} />
          {[360, 410, 460, 510].map((x, i) => <ellipse key={x} cx={x} cy={1690 - (i % 2) * 14} rx={30} ry={18} fill="#5E9A4E" stroke={LINE} strokeWidth={2} />)}
          <Radio x={720} y={1720} s={0.55} rot={8} on />
        </g>
      )}
      {has("measure") && (
        <g>
          {[160, 920].map((x) => <rect key={x} x={x} y={1180} width={14} height={120} fill="#8A5A36" stroke={LINE} strokeWidth={3} />)}
          <line x1={167} y1={1200} x2={927} y2={1200} stroke="#E3B23C" strokeWidth={5} />
        </g>
      )}
      {has("night") && <rect width={W} height={H} fill="#0E1638" opacity={0.6} />}
    </g>
  );
};

/** Đường đê ven sông, nhà ngói xa. variant: day (mặc định) · funeral (cổng có khăn, vòng hoa) · night */
export const DeSong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  return (
    <g>
      <rect width={W} height={H} fill="#E6D9B8" />
      <rect y={760} width={W} height={260} fill="#7E9AA8" />
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${i * 240 - 40} ${800 + i * 40} q60 -14 120 0`} stroke="#A9C4CE" strokeWidth={5} fill="none" />)}
      {/* đê */}
      <path d="M0 1080 Q540 1000 1080 1080 L1080 1240 L0 1240Z" fill="#9CAF6E" stroke={LINE} strokeWidth={5} />
      <rect y={1120} width={W} height={60} fill="#C9B48A" />
      <rect y={1240} width={W} height={H - 1240} fill="#8E9E5E" />
      {/* nhà ngói */}
      <g transform="translate(700 1460)">
        <path d="M-260 -160 L0 -300 L260 -160Z" fill="#B85A3E" stroke={LINE} strokeWidth={5} />
        <rect x={-240} y={-160} width={480} height={220} fill="#E9DFC8" stroke={LINE} strokeWidth={5} />
        {[-150, 0, 150].map((x) => <rect key={x} x={x - 50} y={-120} width={100} height={180} fill="#7A5638" stroke={LINE} strokeWidth={4} />)}
      </g>
      {/* cổng ngõ */}
      <g transform="translate(240 1500)">
        <rect x={-110} y={-200} width={24} height={220} fill="#9A8A70" stroke={LINE} strokeWidth={3} />
        <rect x={86} y={-200} width={24} height={220} fill="#9A8A70" stroke={LINE} strokeWidth={3} />
        {has("funeral") && (
          <g>
            <path d="M-100 -190 Q0 -150 100 -190" stroke="#F4F1EA" strokeWidth={14} fill="none" />
            <circle cx={-98} cy={-120} r={40} fill="none" stroke="#F4F1EA" strokeWidth={12} />
            <circle cx={-98} cy={-120} r={40} fill="none" stroke="#D96A6A" strokeWidth={3} strokeDasharray="10 12" />
          </g>
        )}
      </g>
      {has("night") && <rect width={W} height={H} fill="#0E1638" opacity={0.6} />}
    </g>
  );
};

/** Hàng nước chè đầu chợ xã: phản gỗ, ấm tích, chén, lọ kẹo lạc, mái lá. variant: money (tiền đặt trên phản) */
export const HangNuocChe: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  return (
    <g>
      <rect width={W} height={H} fill="#E6D9B8" />
      <rect y={1100} width={W} height={H - 1100} fill="#B9A47E" />
      {/* gốc cây, mái lá */}
      <rect x={60} y={300} width={70} height={820} fill="#6E5040" stroke={LINE} strokeWidth={5} />
      <circle cx={95} cy={300} r={220} fill="#5E7A4E" stroke={LINE} strokeWidth={5} />
      <path d="M200 620 L1040 560 L1040 640 L200 700Z" fill="#B89A5A" stroke={LINE} strokeWidth={5} />
      {[260, 980].map((x) => <rect key={x} x={x} y={640} width={18} height={560} fill="#8A6A44" stroke={LINE} strokeWidth={3} />)}
      {/* phản */}
      <rect x={300} y={1180} width={620} height={46} fill="#8A5A36" stroke={LINE} strokeWidth={5} />
      {[320, 880].map((x) => <rect key={x} x={x} y={1226} width={26} height={180} fill="#6E4A30" stroke={LINE} strokeWidth={3} />)}
      {/* ấm tích, chén, lọ kẹo */}
      <g transform="translate(470 1180)">
        <ellipse cx={0} cy={-60} rx={60} ry={54} fill="#E9E1C8" stroke={LINE} strokeWidth={4} />
        <path d="M54 -70 Q100 -90 104 -110" stroke={LINE} strokeWidth={8} fill="none" />
        <path d="M-40 -112 Q0 -150 40 -112" stroke="#6E4A30" strokeWidth={8} fill="none" />
      </g>
      {[580, 640, 700].map((x) => <path key={x} d={`M${x - 20} 1150 L${x + 20} 1150 L${x + 14} 1180 L${x - 14} 1180Z`} fill="#F4EEE2" stroke={LINE} strokeWidth={3} />)}
      <rect x={760} y={1080} width={80} height={100} rx={10} fill="#DDEBF2" stroke={LINE} strokeWidth={4} opacity={0.85} />
      {has("money") && (
        <g transform="translate(600 1170)">
          {[0, 1, 2].map((i) => <rect key={i} x={-60 + i * 8} y={-12 - i * 4} width={120} height={56} rx={4} fill="#9CC28A" stroke={LINE} strokeWidth={3} transform={`rotate(${-6 + i * 5})`} />)}
        </g>
      )}
    </g>
  );
};

/* ---------- Cận cảnh ---------- */
const Bg: React.FC<{ c: string }> = ({ c }) => (
  <>
    <defs>
      <radialGradient id={`cg6${c.slice(1)}`} cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#cg6${c.slice(1)})`} />
  </>
);

/** Mảnh giấy gấp tư chữ mẹ. */
const Note: React.FC = () => (
  <g transform="translate(540 980) rotate(-4)">
    <rect x={-400} y={-300} width={800} height={600} fill="#F2ECDC" stroke={LINE} strokeWidth={6} />
    <line x1={0} y1={-300} x2={0} y2={300} stroke="#D8D0BC" strokeWidth={4} />
    <line x1={-400} y1={0} x2={400} y2={0} stroke="#D8D0BC" strokeWidth={4} />
    {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-370} x2={370} y1={-240 + i * 60} y2={-240 + i * 60} stroke="#C9D6E6" strokeWidth={2} />)}
    <text x={-350} y={-150} fontFamily="'Patrick Hand', 'Comic Sans MS', cursive" fontSize={52} fill="#2E3A8C">Nợ bà Tư chè</text>
    <text x={-350} y={-60} fontFamily="'Patrick Hand', 'Comic Sans MS', cursive" fontSize={52} fill="#2E3A8C">năm mươi nghìn.</text>
    <text x={-350} y={40} fontFamily="'Patrick Hand', 'Comic Sans MS', cursive" fontSize={46} fill="#2E3A8C">Tháng Chạp năm ngoái,</text>
    <text x={-350} y={120} fontFamily="'Patrick Hand', 'Comic Sans MS', cursive" fontSize={46} fill="#2E3A8C">đưa cái Mai đi viện.</text>
  </g>
);

/** Đôi dép nhựa ở bậc cửa, mũi quay vào nhà. */
const Slippers: React.FC = () => (
  <g>
    <rect x={0} y={900} width={W} height={200} fill="#A8A090" stroke={LINE} strokeWidth={6} />
    <rect x={0} y={0} width={W} height={900} fill="#2A2018" />
    <rect x={0} y={1100} width={W} height={820} fill="#8A7A5E" />
    {[380, 640].map((x, i) => (
      <g key={x} transform={`translate(${x} 1000) rotate(${i ? 6 : -6})`}>
        <path d="M-60 -10 Q-70 -150 0 -170 Q70 -150 60 -10 Q40 40 0 44 Q-40 40 -60 -10Z" fill="#6E8BA8" stroke={LINE} strokeWidth={5} />
        <path d="M-50 -110 Q0 -60 50 -110" stroke="#3E5A78" strokeWidth={18} fill="none" />
      </g>
    ))}
    <path d="M540 1300 L540 1180" stroke="#F4EEE2" strokeWidth={6} strokeDasharray="14 12" opacity={0.6} />
    <path d="M510 1210 L540 1170 L570 1210" stroke="#F4EEE2" strokeWidth={6} fill="none" opacity={0.6} />
  </g>
);

/** Hai quả pin Con Thỏ trong ngăn kéo. */
const Batteries: React.FC = () => (
  <g>
    <rect x={120} y={800} width={840} height={420} fill="#6E4A30" stroke={LINE} strokeWidth={6} />
    <rect x={150} y={830} width={780} height={360} fill="#4E3422" />
    {[380, 640].map((x, i) => (
      <g key={x} transform={`translate(${x} 1010) rotate(${i ? 8 : -4})`}>
        <rect x={-60} y={-150} width={120} height={300} rx={14} fill="#E0612C" stroke={LINE} strokeWidth={5} />
        <rect x={-60} y={-40} width={120} height={80} fill="#F4EEE2" />
        <path d="M-20 0 Q-30 -40 -10 -36 Q0 -60 10 -36 Q30 -40 20 0 Q0 20 -20 0Z" fill="#9A9A9A" />
        <rect x={-20} y={-168} width={40} height={20} fill="#BFC3C6" stroke={LINE} strokeWidth={3} />
      </g>
    ))}
  </g>
);

/** Tay rút ăng-ten. */
const Antenna: React.FC = () => {
  const f = useCurrentFrame();
  const pull = Math.min(1, f / 40);
  return (
    <g>
      <Radio x={540} y={1300} s={1.6} on />
      {/* bàn tay nắm đầu ăng-ten, kéo dần ra */}
      <g transform={`translate(${844 + pull * 30} ${788 - pull * 50})`}>
        <path d="M-40 -10 Q-46 -60 0 -64 Q46 -60 40 -10 Q30 30 0 34 Q-30 30 -40 -10Z" fill="#B88A6A" stroke={LINE} strokeWidth={5} />
        <path d="M30 20 Q120 120 200 160" stroke="#5D7C8F" strokeWidth={70} strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
};

const TONE6: Record<string, string> = {
  daiBat: "#2A1E1A",
  daiPinTrong: "#3A3430",
  daiNum: "#5A5046",
  giayNo: "#4A4436",
  depQuay: "#2A2420",
  pinNganKeo: "#4A3A2A",
  daiAngTen: "#1E1A18",
};
export const CLOSEUP6 = Object.keys(TONE6);
export const CLOSEUP6_LABELS: Record<string, string> = {
  daiBat: "cái đài vỏ gỗ trong bóng tối, đèn đỏ sáng, kim rung",
  daiPinTrong: "ngăn pin của cái đài mở, trống trơn",
  daiNum: "núm âm lượng vặn về số 0",
  giayNo: "mảnh giấy gấp tư chữ mẹ: Nợ bà Tư chè năm mươi nghìn…",
  depQuay: "đôi dép nhựa ở bậc cửa, mũi quay vào nhà",
  pinNganKeo: "hai quả pin Con Thỏ trong ngăn kéo",
  daiAngTen: "cái đài đang bật, tay rút ăng-ten",
};

export const Closeup6: React.FC<{ item: string }> = ({ item }) => (
  <g>
    <Bg c={TONE6[item]} />
    {item === "daiBat" && <Radio x={540} y={1080} s={2} on />}
    {item === "daiPinTrong" && <Radio x={540} y={1240} s={2} open />}
    {item === "daiNum" && <Radio x={420} y={900} s={2.6} knobZero />}
    {item === "giayNo" && <Note />}
    {item === "depQuay" && <Slippers />}
    {item === "pinNganKeo" && <Batteries />}
    {item === "daiAngTen" && <Antenna />}
  </g>
);
