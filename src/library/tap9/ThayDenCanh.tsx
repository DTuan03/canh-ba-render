import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { FLOOR_Y, H, W } from "../Backgrounds";
import { FONT } from "../Overlays";
import { Character, type CharacterLook } from "../Character";
import { AmChe, CHE_THAT, ChenChe } from "../DoChe";

/** Bối cảnh, ảnh cận riêng của tập "Ban thờ mẹ, tôi thay đèn dầu bằng đèn điện" (`den-dau-ban-tho`, loạt 10 tập 28/12/2026, C97). Khóa bắt đầu bằng "thayDen".
 *  Dựng theo khung kênh mẫu: nền phẳng ít đồ (mẫu `PhangCanh.tsx`), người đứng y≈1660, cỡ 560–680. Script dựng: scripts/build-den-dau-ban-tho.py
 *  Cái đèn dầu thủy tinh (cốt truyện) lấy đúng `DenDauThuyTinh` của DoAff.tsx ở mọi cảnh: bầu tròn, cổ đồng, bóng loe. Đèn cũ của mẹ thì ám khói (`cu`), đèn mới bóng trong. */
const LINE = "#2B2233"; // chép từ Character.tsx (tránh vòng lặp import)
const S = { stroke: LINE, strokeWidth: 5, strokeLinejoin: "round" as const };
const Chu: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number }> = ({ x, y, s, c = LINE, children, w = 800 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={w} fontSize={s} fill={c}>{children}</text>
);
const Toi: React.FC<{ o?: number; c?: string }> = ({ o = 0.55, c = "#0B0A1A" }) => <rect width={W} height={H} fill={c} opacity={o} />;

/* ---------- chép nguyên hai món của DoAff.tsx (không import được: DoAff lấy LINE của Character ở cấp module, vòng lặp qua tap9) ---------- */
/** Đèn dầu thủy tinh cổ (bầu dầu tròn, cổ đồng, bóng loe): gốc (0,0) = đáy đế; cao ~170 ở s=1. Giống hệt DoAff.DenDauThuyTinh */
const DenDauThuyTinh: React.FC<{ x?: number; y?: number; s?: number; f?: number; chay?: boolean; lean?: number }> = ({ x = 0, y = 0, s = 1, f = 0, chay = true, lean = 0 }) => {
  const lay = Math.sin(f / 5) * 3 + Math.sin(f / 2.3) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {chay && <ellipse cx={0} cy={-110} rx={120} ry={130} fill="#FFC56A" opacity={0.16} />}
      <path d="M-34 0 L34 0 L26 -14 L-26 -14Z" fill="#B88A3E" stroke={LINE} strokeWidth={2.5} />
      <path d="M-20 -14 L20 -14 L14 -30 L-14 -30Z" fill="#8A6230" stroke={LINE} strokeWidth={2.5} />
      <path d="M-14 -30 Q-46 -46 -44 -72 Q-40 -96 0 -98 Q40 -96 44 -72 Q46 -46 14 -30Z" fill="#DCEAF2" opacity={0.92} stroke={LINE} strokeWidth={2.5} />
      <path d="M-38 -66 Q-36 -50 -12 -36 L12 -36 Q36 -50 38 -66Z" fill="#E8B04C" opacity={0.7} />
      <path d="M-30 -84 q6 -8 14 -8" stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d="M-12 -98 L12 -98 L10 -112 L-10 -112Z" fill="#B88A3E" stroke={LINE} strokeWidth={2.5} />
      <circle cx={18} cy={-104} r={5} fill="#8A6230" stroke={LINE} strokeWidth={2} />
      <path d="M-11 -112 Q-16 -130 -24 -150 Q-26 -170 -14 -178 L14 -178 Q26 -170 24 -150 Q16 -130 11 -112Z" fill="#EAF2F6" opacity={0.55} stroke={LINE} strokeWidth={2.5} />
      {chay && (
        <g transform={`translate(${lay * 0.3} 0) translate(0 -116) skewX(${-lean * 30}) translate(0 116)`}>
          <path d={`M0 -116 Q${8 + lay} -128 ${2 + lay * 0.5} -146 Q${-6 + lay} -130 0 -116Z`} fill="#F6B53C" />
          <path d={`M0 -118 Q${4 + lay * 0.5} -126 ${1 + lay * 0.3} -136 Q${-3 + lay * 0.5} -127 0 -118Z`} fill="#FFF0B0" />
        </g>
      )}
    </g>
  );
};
/** Bộ ấm chén sứ trắng vẽ hoa xanh trên khay gỗ: gốc = mặt khay giữa; rộng ~220 ở s=1. Giống hệt DoAff.BoAmChen */
const BoAmChen: React.FC<{ x?: number; y?: number; s?: number; f?: number; khoi?: boolean }> = ({ x = 0, y = 0, s = 1, f = 0, khoi = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 -10 L110 -10 L98 12 L-98 12Z" fill="#8A4A24" stroke={LINE} strokeWidth={2.5} />
    <path d="M-104 -6 L104 -6" stroke="#5A2E14" strokeWidth={2} />
    <AmChe x={-40} y={-10} s={1.05} />
    <g transform="translate(-40 -36)" fill="#4A78B8">
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-7} rx={3} ry={6} transform={`rotate(${a})`} />)}
    </g>
    <ChenChe x={40} y={-10} s={0.78} c={CHE_THAT} />
    <ChenChe x={78} y={-10} s={0.78} c={CHE_THAT} trong />
    <ChenChe x={60} y={-30} s={0.72} c={CHE_THAT} trong />
    {khoi && (
      <g opacity={0.55}>
        {[0, 1].map((i) => (
          <path key={i} d={`M${40 + i * 6} -44 q${6 + Math.sin(f / 9 + i) * 6} -16 0 -32 q${-6 + Math.cos(f / 11 + i) * 6} -14 0 -28`} stroke="#FFFFFF" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.5 + Math.sin(f / 13 + i) * 0.2} />
        ))}
      </g>
    )}
  </g>
);

/* ---------- người vẽ sẵn trong nền (cùng màu áo với CAST ở script dựng) ---------- */
const KIET: CharacterLook = { hair: "short", hairColor: "#1F1A24", shirt: "#3E6A8C", pants: "#3A3A40", collar: "quanPhuc" };
const ME: CharacterLook = { hair: "greyBun", hairColor: "#DDD9D2", shirt: "#A2674A", pants: "#4A4044", wrinkles: true, hunch: true };
const NAM: CharacterLook = { hair: "bun", hairColor: "#1F1A24", shirt: "#F2A7B8", pants: "#3B3540", ribbon: "#D94C4C", child: true };
/** Người đứng chân ở (x,y), cao size (khung 1080x1920); tọa độ trong người: 200x400, tay dáng hold ở (100,232) */
const Ng: React.FC<{ look: CharacterLook; x: number; y: number; size: number; e?: React.ComponentProps<typeof Character>["expression"]; p?: React.ComponentProps<typeof Character>["pose"]; flip?: boolean; talk?: boolean; back?: boolean; mo?: number }> = ({ look, x, y, size, e = "neutral", p = "idle", flip, talk, back, mo = 1 }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo}><Character look={look} expression={e} pose={p} flip={flip} talk={talk} back={back} /></svg>
);

/* ---------- cái đèn dầu của mẹ: ám khói (cu), vỡ một mảnh bóng (vo) ---------- */
const DenMe: React.FC<{ x: number; y: number; s: number; f: number; chay?: boolean; cu?: boolean; vo?: boolean; nen?: string; lean?: number }> = ({ x, y, s, f, chay = true, cu = true, vo, nen = "#0B0A14", lean = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <DenDauThuyTinh f={f} chay={chay} lean={lean} />
    {cu && <path d="M-11 -112 Q-16 -130 -24 -150 Q-26 -170 -14 -178 L14 -178 Q26 -170 24 -150 Q16 -130 11 -112Z" fill="#3A2A1E" opacity={0.42} />}
    {cu && <path d="M-38 -66 Q-36 -50 -12 -36 L12 -36 Q36 -50 38 -66Z" fill="#3A2A1E" opacity={0.22} />}
    {vo && <g><path d="M4 -178 L26 -166 L22 -150 L14 -158 L10 -146 L0 -160Z" fill={nen} /><path d="M4 -178 L14 -158 L10 -146 L0 -160" stroke={LINE} strokeWidth={2.5} fill="none" /></g>}
  </g>
);
/** đèn điện hình ngọn nến (nhỏ, trắng xanh): gốc = đáy */
const DenNen: React.FC<{ x: number; y: number; s?: number; sang?: boolean }> = ({ x, y, s = 1, sang = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {sang && <ellipse cx={0} cy={-120} rx={150} ry={150} fill="#FFFFFF" opacity={0.5} />}
    <path d="M-30 0 L30 0 L22 -12 L-22 -12Z" fill="#C9A24A" stroke={LINE} strokeWidth={2.5} />
    <rect x={-14} y={-110} width={28} height={98} rx={4} fill="#F4F1EA" stroke={LINE} strokeWidth={2.5} />
    <path d="M0 -112 Q14 -130 0 -156 Q-14 -130 0 -112Z" fill={sang ? "#F6FBFF" : "#C8CCD0"} stroke={LINE} strokeWidth={2} />
    <path d="M-28 0 L28 0 L22 -3 L-22 -3Z" fill="#8A6230" />
    <path d="M30 -4 q30 0 44 10 q20 14 24 44" stroke={LINE} strokeWidth={3} fill="none" />
  </g>
);
/** đèn led to (bóng tròn trắng trên đế, chói): gốc = đáy */
const DenTo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-150} rx={330} ry={300} fill="#FFFFFF" opacity={0.62} />
    <ellipse cx={0} cy={-150} rx={180} ry={170} fill="#FFFFFF" opacity={0.7} />
    <path d="M-44 0 L44 0 L34 -16 L-34 -16Z" fill="#B8C0C8" stroke={LINE} strokeWidth={2.5} />
    <rect x={-10} y={-70} width={20} height={56} fill="#9AA4AC" stroke={LINE} strokeWidth={2.5} />
    <circle cx={0} cy={-140} r={74} fill="#FFFFFF" stroke="#C8D4DC" strokeWidth={5} />
    <circle cx={0} cy={-140} r={46} fill="#F4FBFF" />
  </g>
);

/* ---------- GIAN THỜ TẦNG BA ---------- */
type Mode = "led" | "dau" | "tat" | "nguoi" | "cuoi";
const BanTho: React.FC<{ mode: Mode; v: string[]; f: number }> = ({ mode, v, f }) => {
  const to = v.includes("to"), huongTat = v.includes("huongTat") || mode === "led";
  const go = mode === "led" ? "#8A5A42" : "#6E3F2A", goSang = mode === "led" ? "#A87A5C" : "#8A5434";
  const lean = mode === "tat" && v.includes("nghieng") ? interpolate(f, [10, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <g>
      {/* tủ thờ */}
      <path d="M250 900 L830 900 L830 1330 L250 1330Z" fill={go} {...S} />
      <path d="M300 820 L780 820 L830 900 L250 900Z" fill={goSang} {...S} />
      <path d="M250 1000 H830 M250 1120 H830" stroke="#3A2214" strokeWidth={4} opacity={0.5} />
      <rect x={300} y={1020} width={100} height={70} rx={6} fill="none" stroke="#3A2214" strokeWidth={3} opacity={0.5} />
      <rect x={680} y={1020} width={100} height={70} rx={6} fill="none" stroke="#3A2214" strokeWidth={3} opacity={0.5} />
      {/* ảnh thờ bà */}
      <g transform="translate(540 690)">
        <path d="M-70 170 L-80 200 L80 200 L70 170Z" fill="#4A2A18" {...S} strokeWidth={3} />
        <rect x={-72} y={-10} width={144} height={178} fill="#4A2A18" {...S} />
        <rect x={-58} y={4} width={116} height={150} fill="#9A9690" />
        <path d="M-40 154 Q-34 86 0 86 Q34 86 40 154Z" fill="#5A4A48" />
        <circle cx={0} cy={60} r={30} fill="#D9D3CA" />
        <path d="M-30 58 Q-26 22 0 22 Q26 22 30 58 Q0 44 -30 58Z" fill="#E8E4DC" />
        <rect x={-58} y={118} width={116} height={14} fill="#3A2214" opacity={0.6} />
      </g>
      {/* mâm quả, lọ hoa */}
      <g transform="translate(420 850)"><ellipse rx={54} ry={14} fill="#C9A24A" {...S} strokeWidth={3} />{[-26, 0, 26].map((x) => <circle key={x} cx={x} cy={-18} r={18} fill="#E8903A" {...S} strokeWidth={2.5} />)}<circle cx={-12} cy={-40} r={16} fill="#E8903A" {...S} strokeWidth={2.5} /></g>
      <g transform="translate(660 850)"><path d="M-14 0 L14 0 L18 -60 L10 -80 L-10 -80 L-18 -60Z" fill="#6E9CB4" {...S} strokeWidth={3} />{[-18, 0, 18].map((x, i) => <g key={x}><path d={`M0 -80 Q${x} -120 ${x * 1.4} -150`} stroke="#4E8A50" strokeWidth={4} fill="none" /><circle cx={x * 1.4} cy={-152} r={13} fill={i % 2 ? "#E9C34A" : "#E86A5A"} {...S} strokeWidth={2.5} /></g>)}</g>
      {/* bát hương */}
      <g transform="translate(540 870)">
        <path d="M-50 -40 Q-56 10 -34 24 L34 24 Q56 10 50 -40Z" fill="#B98550" {...S} strokeWidth={3} />
        <ellipse rx={50} ry={12} cy={-40} fill="#8A5A2A" {...S} strokeWidth={3} />
        {[-14, 0, 14].map((x, i) => (
          <g key={x}>
            <path d={`M${x} -40 L${x + (huongTat ? i * 6 - 6 : 0)} -150`} stroke="#8E5A34" strokeWidth={4} />
            <circle cx={x + (huongTat ? i * 6 - 6 : 0)} cy={-150} r={4} fill={huongTat ? "#2A2424" : "#E8503A"} />
            {!huongTat && <path d={`M${x} -154 q${Math.sin(f / 12 + i) * 10} -40 ${Math.sin(f / 9 + i) * 14} -90`} stroke="#DDD" strokeWidth={3} fill="none" opacity={0.55} />}
          </g>
        ))}
      </g>
      {/* ba chén nước */}
      {[470, 540, 610].map((x) => <g key={x} transform={`translate(${x} 896)`}><path d="M-16 0 L16 0 L20 -26 L-20 -26Z" fill="#F6F2E6" {...S} strokeWidth={2.5} /><ellipse rx={20} ry={5} cy={-26} fill="#D8E8EC" {...S} strokeWidth={2} /></g>)}
      {/* đèn hai bên */}
      {mode === "dau" && <><DenMe x={330} y={868} s={1.5} f={f} cu /><DenMe x={750} y={868} s={1.5} f={f + 9} cu /></>}
      {mode === "nguoi" && <><DenMe x={330} y={868} s={1.5} f={f} cu chay={false} /><DenMe x={750} y={868} s={1.5} f={f} cu chay={false} /></>}
      {mode === "led" && !to && <DenNen x={750} y={868} s={1.2} />}
      {mode === "led" && to && <DenTo x={750} y={868} s={1.15} />}
      {mode === "tat" && (
        <g transform="translate(640 868)">
          <ellipse cx={lean * 90} cy={-200} rx={220 + lean * 60} ry={230} fill="#FFC56A" opacity={0.22} />
          <DenMe x={0} y={0} s={1.7} f={f} cu={false} lean={lean} />
        </g>
      )}
      {mode === "cuoi" && <><DenNen x={320} y={868} s={0.9} /><DenMe x={750} y={868} s={1.5} f={f} cu={false} /></>}
      {v.includes("hai") && mode === "cuoi" && <DenMe x={330} y={868} s={1.5} f={f + 7} cu={false} />}
      {/* ổ hẹn giờ ở chân tủ (lap) */}
      {v.includes("lap") && <g transform="translate(850 1250)"><rect x={-26} y={-40} width={52} height={60} rx={6} fill="#F4F1EA" {...S} strokeWidth={3} /><circle r={14} cy={-14} fill="#E8E2D4" stroke={LINE} strokeWidth={2.5} /><path d={`M0 -14 L${Math.cos(f / 20) * 9} ${-14 + Math.sin(f / 20) * 9}`} stroke="#C8402C" strokeWidth={3} /><path d="M-10 20 v30 M10 20 v30" stroke={LINE} strokeWidth={4} /></g>}
    </g>
  );
};
const Tho: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const mode: Mode = v.includes("dau") ? "dau" : v.includes("tat") ? "tat" : v.includes("nguoi") ? "nguoi" : v.includes("cuoi") ? "cuoi" : "led";
  const to = v.includes("to");
  const tuong = mode === "led" ? (to ? "#F4F7F8" : "#E6ECEF") : mode === "nguoi" ? "#D9CFBF" : mode === "tat" ? "#141220" : "#4A2E22";
  const san = mode === "led" ? "#C4CBCF" : mode === "nguoi" ? "#B9AE98" : mode === "tat" ? "#0E0C16" : "#5A3A2C";
  const cuaToi = mode === "tat" ? "#201C2C" : mode === "led" ? "#2A2630" : "#1A1420";
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill={tuong} />
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill={san} />
      {mode === "led" && [0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1320 + i * 150} y2={1320 + i * 150} stroke="#A8B2B8" strokeWidth={4} />)}
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      {/* ánh sáng: led trắng chói lạnh / đèn dầu ấm / tối */}
      {mode === "led" && <ellipse cx={750} cy={700} rx={to ? 700 : 420} ry={to ? 760 : 460} fill="#FFFFFF" opacity={to ? 0.75 : 0.5} />}
      {mode === "led" && to && <g><rect x={240} y={210} width={600} height={26} rx={8} fill="#FFFFFF" stroke="#C8D4DC" strokeWidth={4} /><ellipse cx={540} cy={224} rx={520} ry={90} fill="#FFFFFF" opacity={0.6} /></g>}
      {mode === "led" && <path d="M250 1330 L830 1330 L870 1420 L210 1420Z" fill="#8E9AA2" opacity={0.6} />}
      {mode === "dau" && <ellipse cx={540} cy={800} rx={520} ry={420} fill="#FFC56A" opacity={0.2} />}
      {mode === "cuoi" && <ellipse cx={700} cy={800} rx={420} ry={360} fill="#FFC56A" opacity={0.2} />}
      {/* đầu cầu thang bên trái */}
      <g {...S}>
        <path d="M0 1260 L200 1260 L200 1200 L140 1200 L140 1140 L80 1140 L80 1080 L0 1080Z" fill={mode === "led" ? "#8E6A52" : "#4A2E22"} />
        <path d="M200 1200 V760 M20 1060 L200 760" strokeWidth={10} stroke={mode === "led" ? "#5A3A28" : "#2A1A14"} />
        {[60, 110, 160].map((x, i) => <path key={x} d={`M${x} ${1130 - i * 70} V${830 - i * 60 + 20}`} strokeWidth={6} stroke={mode === "led" ? "#5A3A28" : "#2A1A14"} />)}
      </g>
      {/* cửa buồng bên phải (mẹ hiện ở ngưỡng cửa này) */}
      <g {...S}>
        <rect x={866} y={400} width={214} height={880} fill="#4A2A18" />
        <rect x={892} y={430} width={188} height={850} fill={cuaToi} stroke="none" />
        {mode === "tat" && <rect x={892} y={430} width={188} height={850} fill="#FFC56A" opacity={0.08 + Math.sin(f / 11) * 0.03} stroke="none" />}
        {v.includes("me") && <ellipse cx={960} cy={1100} rx={230} ry={520} fill="#FFC56A" opacity={0.22} stroke="none" />}
      </g>
      <BanTho mode={mode} v={v} f={f} />
      {/* Kiệt ôm cái đèn của mẹ, nói (cảnh 1: vỡ; cảnh 18: nguyên) */}
      {v.includes("kietOm") && (
        <g>
          <Ng look={KIET} x={540} y={1700} size={760} e="angry" p="hold" talk />
          <DenMe x={540} y={1700 - 760 + 236 * 1.9} s={1.05} f={f} cu vo={v.includes("vo")} nen={tuong} chay={false} />
        </g>
      )}
      {mode === "tat" && <Toi o={0.18} />}
    </g>
  );
};

/* ---------- CHÂN CẦU THANG nhìn từ buồng: bậc gỗ lên tầng, gầm tối om bên trái ---------- */
const CauThang: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), sang = v.includes("sang"), led = v.includes("trangLed"), me = v.includes("meLeo");
  const tuong = sang ? "#EEF1EF" : led ? "#D8E0E4" : me ? "#5A3A2C" : "#D9CFBF";
  const san = sang ? "#C8CDD0" : me ? "#4A2E22" : "#B9AE98";
  const go = me ? "#8A5434" : "#9A6B47", goToi = me ? "#5A3420" : "#6E4A30";
  const buoc = Array.from({ length: 9 }).map((_, k) => ({ x: 1000 - k * 82, y: 1260 - k * 60 }));
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill={tuong} />
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill={san} />
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      {led && <path d="M80 0 L560 0 L820 1260 L360 1260Z" fill="#FFFFFF" opacity={0.5} />}
      {sang && <ellipse cx={540} cy={240} rx={420} ry={260} fill="#FFFFFF" opacity={0.6} />}
      {me && <ellipse cx={640} cy={900} rx={420} ry={360} fill="#FFC56A" opacity={0.25} />}
      {/* gầm cầu thang: tối om dù bật hết đèn */}
      <path d={`M${buoc[8].x} ${buoc[8].y + 70} L${buoc[0].x} ${buoc[0].y} L${buoc[8].x} ${buoc[0].y}Z`} fill="#07060C" />
      <path d={`M${buoc[8].x} ${buoc[8].y + 70} L${buoc[0].x} ${buoc[0].y}`} stroke={LINE} strokeWidth={5} />
      {/* bậc thang */}
      {buoc.map((b, k) => (
        <g key={k} {...S}>
          <path d={`M${b.x} ${b.y} L${b.x + 82} ${b.y} L${b.x + 82} ${b.y + 70} L${b.x} ${b.y + 70}Z`} fill={goToi} />
          <path d={`M${b.x - 82} ${b.y - 60} L${b.x + 82 - 82} ${b.y - 60} L${b.x + 82} ${b.y} L${b.x} ${b.y}Z`} fill={go} />
        </g>
      ))}
      {/* tay vịn */}
      <path d={`M${buoc[0].x + 60} ${buoc[0].y - 150} L${buoc[8].x + 20} ${buoc[8].y - 150}`} stroke={go} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${buoc[0].x + 60} ${buoc[0].y - 150} L${buoc[8].x + 20} ${buoc[8].y - 150}`} stroke={LINE} strokeWidth={4} fill="none" />
      {buoc.filter((_, k) => k % 2 === 0).map((b, k) => <path key={k} d={`M${b.x + 40} ${b.y - 20} V${b.y - 150}`} stroke={goToi} strokeWidth={10} />)}
      {/* mẹ xách đèn leo lên (hồi ức) */}
      {me && (
        <g>
          <ellipse cx={buoc[4].x + 40} cy={buoc[4].y - 230} rx={200} ry={210} fill="#FFC56A" opacity={0.3} />
          <Ng look={ME} x={buoc[4].x + 40} y={buoc[4].y + 6} size={540} p="hold" flip />
          <DenMe x={buoc[4].x + 40} y={buoc[4].y + 6 - 540 + 236 * 1.35} s={0.78} f={f} cu nen={tuong} />
        </g>
      )}
      {dem && <Toi o={me ? 0.3 : 0.62} />}
      {me && <Toi o={0.2} c="#1A0E08" />}
    </g>
  );
};

/* ---------- BUỒNG KHÁCH nhà ống: bàn nước, ghế, cửa ra ngõ ---------- */
const Khach: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const chieu = v.includes("chieu"), dem = v.includes("dem"), co = v.includes("co");
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill="#E3D6BC" />
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#B9A98C" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1330 + i * 150} y2={1330 + i * 150} stroke="#9E8E70" strokeWidth={4} />)}
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      {/* cửa ra ngõ */}
      <g {...S}>
        <rect x={760} y={400} width={240} height={860} fill="#6E3F2A" />
        <rect x={784} y={426} width={192} height={834} fill={dem ? "#1C2850" : chieu ? "#F2C57A" : "#CFE6EE"} stroke="none" />
        {!dem && <path d="M784 1260 L976 1260 L1080 1500 L700 1500Z" fill={chieu ? "#F2C57A" : "#E6F0F2"} opacity={0.45} stroke="none" />}
      </g>
      {/* lịch, ảnh treo */}
      <g {...S} strokeWidth={3}><rect x={120} y={430} width={120} height={170} fill="#F4F1EA" /><rect x={120} y={430} width={120} height={40} fill="#C8402C" /><Chu x={180} y={560} s={64} w={900}>{co ? "10" : "12"}</Chu></g>
      {/* bàn nước, ghế */}
      <g {...S}>
        <rect x={120} y={1080} width={460} height={34} fill="#8A5434" />
        <path d="M150 1114 V1300 M550 1114 V1300" strokeWidth={22} stroke="#6E4128" />
        <rect x={60} y={1010} width={60} height={290} rx={10} fill="#6E4128" />
        <rect x={580} y={1010} width={60} height={290} rx={10} fill="#6E4128" />
      </g>
      {co ? (
        <g transform="translate(350 1080)">
          <ellipse rx={190} ry={30} fill="#C9A24A" {...S} strokeWidth={3} />
          {[-120, -40, 40, 120].map((x, i) => <g key={x}><ellipse cx={x} cy={-14} rx={34} ry={14} fill="#F6F2E6" {...S} strokeWidth={2.5} /><ellipse cx={x} cy={-18} rx={24} ry={8} fill={["#E8903A", "#8DB85A", "#D9A441", "#C8402C"][i]} /></g>)}
          <path d="M-60 -40 L60 -40 L52 -92 L-52 -92Z" fill="#F6F2E6" {...S} strokeWidth={2.5} />
          {[0, 1].map((i) => <path key={i} d={`M${-20 + i * 40} -96 q${Math.sin(f / 10 + i) * 8} -30 0 -60`} stroke="#FFF" strokeWidth={3} fill="none" opacity={0.5} />)}
        </g>
      ) : (
        <BoAmChen x={350} y={1080} s={1.1} f={f} khoi={false} />
      )}
      {dem && <Toi o={0.5} />}
    </g>
  );
};

/* ---------- NGÕ PHỐ HUYỆN: nhà ống ba tầng, nhà ông Giảng bên cạnh cháy xém góc mái ---------- */
const Ngo: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), chieu = v.includes("chieu"), som = v.includes("sang");
  const troi = dem ? "#141C3C" : chieu ? "#F2B274" : som ? "#D9E4EA" : "#D6E6EE";
  const cuaSoSang = dem || som || v.includes("ledSang");
  return (
    <g>
      <rect width={W} height={H} fill={troi} />
      {dem && <circle cx={880} cy={260} r={60} fill="#EADFB6" opacity={0.85} />}
      {chieu && <circle cx={160} cy={360} r={80} fill="#F8D08A" />}
      <rect y={1240} width={W} height={700} fill={dem ? "#2A2A36" : "#9A9A92"} />
      <path d="M0 1240 H1080" stroke={LINE} strokeWidth={5} />
      {/* nhà ống ba tầng của Kiệt */}
      <g {...S}>
        <rect x={180} y={220} width={440} height={1020} fill={dem ? "#5A5664" : "#E8DDC4"} />
        <rect x={170} y={200} width={460} height={34} fill={dem ? "#3A3642" : "#B8322C"} />
        <rect x={180} y={560} width={440} height={12} fill="#9C8E78" stroke="none" />
        <rect x={180} y={900} width={440} height={12} fill="#9C8E78" stroke="none" />
        {/* cửa sổ tầng ba: sáng trắng đèn led */}
        <rect x={330} y={300} width={140} height={190} fill={cuaSoSang ? "#FFFFFF" : dem ? "#2A2A3C" : "#9CC2D2"} />
        {cuaSoSang && <ellipse cx={400} cy={395} rx={190} ry={200} fill="#FFFFFF" opacity={0.35} stroke="none" />}
        <rect x={330} y={640} width={140} height={190} fill={dem ? "#4A3A2A" : "#9CC2D2"} />
        <rect x={300} y={980} width={200} height={260} fill="#6E3F2A" />
        <rect x={210} y={1000} width={70} height={60} fill="#8A5434" stroke="none" />
      </g>
      {/* nhà ông Giảng: hai tầng, góc mái ám đen, giàn hoa giấy cháy xém */}
      <g {...S}>
        <rect x={660} y={560} width={360} height={680} fill={dem ? "#4A4652" : "#DCCFB4"} />
        <path d="M640 580 L1040 580 L1040 540 L640 540Z" fill="#8A5434" />
        <path d="M640 540 L760 540 L760 760 L700 760 L660 700 Z" fill="#1E1A1C" opacity={0.85} stroke="none" />
        <path d="M640 540 L780 540 Q760 640 700 700" stroke="#2A2424" strokeWidth={22} fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${680 + i * 26} ${640 + i * 20} q-20 -40 10 -60`} stroke="#3A2A2A" strokeWidth={5} fill="none" />)}
        <rect x={730} y={660} width={120} height={150} fill={dem ? "#2A2A3C" : "#9CC2D2"} />
        <rect x={760} y={1000} width={160} height={240} fill="#4A3A2A" />
      </g>
      {/* đèn đường */}
      <g {...S}><path d="M60 1240 V560" strokeWidth={12} stroke="#3A3A44" /><rect x={30} y={520} width={80} height={44} rx={10} fill="#3A3A44" />{dem && <ellipse cx={70} cy={620} rx={120} ry={160} fill="#F2C14E" opacity={0.25 + Math.sin(f / 9) * 0.03} stroke="none" />}</g>
      {dem && <Toi o={0.42} />}
    </g>
  );
};

/* ---------- BẾP: bếp ga, nồi cháo, lửa xanh ---------- */
const Lua: React.FC<{ x: number; y: number; f: number; s?: number }> = ({ x, y, f, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-28, -14, 0, 14, 28].map((dx, i) => <path key={dx} d={`M${dx} 0 Q${dx + 5} ${-22 - Math.abs(Math.sin(f / 3 + i)) * 10} ${dx} ${-34 - Math.abs(Math.sin(f / 4 + i * 2)) * 14} Q${dx - 5} ${-22} ${dx} 0Z`} fill={i % 2 ? "#5AB8FF" : "#2F7FE8"} opacity={0.9} />)}
  </g>
);
const Bep: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill="#D7E0D8" />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} x2={W} y1={300 + i * 160} y2={300 + i * 160} stroke="#BFCAC2" strokeWidth={3} />)}
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#9A9A92" />
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      <ellipse cx={540} cy={560} rx={420} ry={240} fill="#FFFFFF" opacity={0.35} />
      {/* bệ bếp, bếp ga */}
      <g {...S}>
        <rect x={260} y={1000} width={560} height={300} fill="#8A5434" />
        <rect x={240} y={980} width={600} height={40} fill="#C8CDD0" />
        <rect x={340} y={930} width={400} height={56} rx={10} fill="#2A2A30" />
        <circle cx={430} cy={1010} r={14} fill="#4A4A52" /><circle cx={650} cy={1010} r={14} fill="#4A4A52" />
      </g>
      {/* nồi cháo trên lửa xanh */}
      <Lua x={440} y={936} f={f} s={1.5} />
      <g transform="translate(440 896)" {...S}>
        <path d="M-80 0 L80 0 L70 -120 L-70 -120Z" fill="#B8BEC4" />
        <path d="M-78 -120 L78 -120 L70 -140 L-70 -140Z" fill="#9AA4AC" />
        <circle cy={-150} r={10} fill="#4A4A52" />
        <path d="M-100 -90 h22 M78 -90 h22" strokeWidth={12} />
      </g>
      {/* bát cháo không hơi */}
      <g transform="translate(680 960)" {...S} strokeWidth={3}><path d="M-44 0 Q-40 -46 0 -46 Q40 -46 44 0Z" fill="#F6F2E6" transform="scale(1 -1)" /><ellipse rx={44} ry={10} fill="#F6F2E6" /><ellipse rx={34} ry={7} fill="#E8DEC2" /></g>
      {v.includes("ghe") && <g {...S}><rect x={60} y={1120} width={150} height={30} fill="#6E4128" /><path d="M80 1150 V1300 M190 1150 V1300 M80 1120 V980 H200" strokeWidth={16} stroke="#6E4128" /></g>}
    </g>
  );
};

/* ---------- BUỒNG NGỦ: cửa buồng bên trái mở ra chân cầu thang tối, giường bên phải ---------- */
const Buong: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), sang = v.includes("sang");
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill={sang ? "#EEF1EF" : "#E6D2A6"} />
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill={sang ? "#C8CDD0" : "#9A6B47"} />
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      {!sang && dem && <ellipse cx={820} cy={760} rx={300} ry={300} fill="#FFC56A" opacity={0.3} />}
      {/* cửa buồng mở: ngoài là chân cầu thang, gầm tối om */}
      <g {...S}>
        <rect x={40} y={360} width={300} height={900} fill="#6E3F2A" />
        <rect x={64} y={386} width={252} height={874} fill="#07060C" stroke="none" />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M${316 - k * 50} ${1260 - k * 70} L${316} ${1260 - k * 70} L${316} ${1260 - k * 70 - 70}`} stroke="#3A2A24" strokeWidth={4} fill="#2A1E1A" opacity={0.9} />)}
        {sang && <rect x={64} y={386} width={252} height={300} fill="#FFFFFF" opacity={0.25} stroke="none" />}
      </g>
      {/* đèn ngủ, giường */}
      {dem && !sang && <g {...S} strokeWidth={3}><rect x={880} y={700} width={60} height={70} rx={8} fill="#F6E7C8" /><path d="M910 770 V880" strokeWidth={8} stroke="#6E4128" /><ellipse cx={910} cy={735} rx={70} ry={60} fill="#FFC56A" opacity={0.35 + Math.sin(f / 10) * 0.05} stroke="none" /></g>}
      <g {...S}>
        <rect x={520} y={1330} width={520} height={70} rx={10} fill="#8A5A3A" />
        <rect x={536} y={1290} width={488} height={52} rx={14} fill="#F6F1E4" />
        <rect x={860} y={1240} width={150} height={66} rx={26} fill="#FFFFFF" />
        <rect x={542} y={1400} width={34} height={180} fill="#6E4128" /><rect x={1000} y={1400} width={34} height={180} fill="#6E4128" />
        <path d="M560 1300 Q700 1250 1000 1290" stroke="#B5605E" strokeWidth={30} fill="none" />
      </g>
      {dem && !sang && <Toi o={0.42} />}
    </g>
  );
};

/* ---------- CỬA HÀNG ĐIỆN: kệ đèn, cái đèn led to chói ---------- */
const Tiem: React.FC = () => (
  <g>
    <rect width={W} height={FLOOR_Y + 100} fill="#EEF1F3" />
    <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#C4CBCF" />
    <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
    <g {...S}>
      <rect x={120} y={360} width={840} height={24} fill="#8A5434" /><rect x={120} y={640} width={840} height={24} fill="#8A5434" /><rect x={120} y={920} width={840} height={24} fill="#8A5434" />
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={160 + i * 140} y={290} width={60} height={70} rx={8} fill={["#F4F1EA", "#F2C14E", "#F4F1EA", "#9CC2D2", "#F4F1EA", "#F2C14E"][i]} /><rect x={160 + i * 140} y={570} width={60} height={70} rx={8} fill={["#9CC2D2", "#F4F1EA", "#F2C14E", "#F4F1EA", "#9CC2D2", "#F4F1EA"][i]} /></g>)}
    </g>
    {[200, 340, 480].map((x) => <DenNen key={x} x={x + 30} y={918} s={0.7} sang={false} />)}
    <DenTo x={760} y={918} s={1.0} />
    <path d="M130 1050 h820" stroke="#8A5434" strokeWidth={18} />
  </g>
);

/* ---------- BÃI RÁC ĐẦU PHỐ ---------- */
const Bai: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem");
  return (
    <g>
      <rect width={W} height={H} fill={dem ? "#141C3C" : "#C9D2D6"} />
      <rect y={1100} width={W} height={900} fill={dem ? "#2A2A2E" : "#8A8276"} />
      <path d="M0 1100 H1080" stroke={LINE} strokeWidth={5} />
      <g {...S}>
        <path d="M60 1100 Q200 900 360 980 Q460 1020 560 940 Q700 860 840 980 Q960 1060 1080 1000 V1100Z" fill={dem ? "#3A3A44" : "#7A7468"} />
        {[[120, 1060, "#5A5A66"], [300, 1040, "#3E5E8C"], [460, 1030, "#8A5434"], [640, 1020, "#6E6E78"], [820, 1050, "#4A5A48"], [960, 1070, "#8E8A80"]].map(([x, y, c], i) => <path key={i} d={`M${Number(x) - 70} ${y} Q${Number(x) - 60} ${Number(y) - 110} ${x} ${Number(y) - 120} Q${Number(x) + 60} ${Number(y) - 110} ${Number(x) + 70} ${y}Z`} fill={String(c)} opacity={dem ? 0.8 : 1} />)}
        <rect x={700} y={930} width={140} height={100} fill="#A88A5A" />
        <rect x={720} y={840} width={100} height={90} fill="#A88A5A" />
      </g>
      {dem && <g><path d="M40 1100 V500" stroke="#3A3A44" strokeWidth={12} /><ellipse cx={60} cy={640} rx={160} ry={220} fill="#F2C14E" opacity={0.2 + Math.sin(f / 9) * 0.03} /></g>}
      {!dem && <ellipse cx={880} cy={260} rx={70} ry={70} fill="#E8E4D8" opacity={0.6} />}
      {dem && <Toi o={0.35} />}
    </g>
  );
};

/* ---------- BỆNH VIỆN (không giường): tường xanh nhạt, cửa, chữ thập ---------- */
const Vien: React.FC = () => (
  <g>
    <rect width={W} height={FLOOR_Y + 100} fill="#DCE8E2" /><rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#B4C6C0" /><line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
    <g {...S}><rect x={700} y={360} width={260} height={900} fill="#9FB2B4" /><rect x={724} y={386} width={212} height={874} fill="#E6F2F6" stroke="none" /></g>
    <rect x={130} y={380} width={150} height={150} fill="#fff" {...S} /><path d="M205 410 v90 M160 455 h90" stroke="#C44232" strokeWidth={26} />
    <g {...S}><rect x={80} y={1080} width={360} height={34} fill="#9FB2B4" /><path d="M110 1114 V1300 M410 1114 V1300" strokeWidth={18} stroke="#7E9294" /></g>
  </g>
);

/* ---------- CẬN ĐỒ VẬT ---------- */
const NenBan: React.FC<{ c?: string; y?: number; tren?: string }> = ({ c = "#6E3F2A", y = 1060, tren = "#2A1C16" }) => (
  <g><rect width={W} height={H} fill={tren} /><rect y={y} width={W} height={H - y} fill={c} />{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} x2={W} y1={y + 60 + i * 140} y2={y + 66 + i * 140} stroke="#000" strokeOpacity={0.18} strokeWidth={6} />)}<path d={`M0 ${y} H${W}`} stroke={LINE} strokeWidth={6} /></g>
);
/** bàn tay: gốc = cổ tay, ngón hướng lên; da màu da */
const BanTay: React.FC<{ x: number; y: number; s?: number; da?: string; r?: number; ao?: string }> = ({ x, y, s = 1, da = "#F3D7BE", r = 0, ao }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S} strokeWidth={4}>
    {ao && <rect x={-70} y={0} width={140} height={160} rx={20} fill={ao} />}
    <path d="M-60 20 Q-70 -70 -40 -100 Q0 -120 40 -100 Q70 -70 60 20Z" fill={da} />
    {[-40, -14, 14, 40].map((k, i) => <rect key={k} x={k - 13} y={-170 - (i % 3) * 10} width={26} height={90} rx={13} fill={da} />)}
    <path d="M54 -40 Q96 -62 90 -100 Q66 -106 48 -70Z" fill={da} />
  </g>
);
const VAT: Record<string, React.FC> = {
  // điềm 1: ấm trà còn đầy nguội ngắt, chén nước trong không khói, cái phích bên cạnh nóng hổi (có khói)
  amTra: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <NenBan c="#8A5434" y={1040} tren="#3A2A20" />
        <ellipse cx={520} cy={1480} rx={420} ry={60} fill="#000" opacity={0.2} />
        <BoAmChen x={500} y={1450} s={3.0} f={f} khoi={false} />
        <g transform="translate(900 1420)" {...S}>
          <path d="M-80 0 L80 0 L74 -300 L-74 -300Z" fill="#C8402C" />
          <path d="M-74 -300 L74 -300 L60 -340 L-60 -340Z" fill="#8A2A20" />
          <rect x={-40} y={-380} width={80} height={40} rx={8} fill="#F4F1EA" />
          <path d="M80 -220 q60 20 60 90 q0 60 -60 70" strokeWidth={14} fill="none" stroke="#8A2A20" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${-30 + i * 30} -380 q${Math.sin(f / 9 + i) * 14} -40 ${Math.cos(f / 11 + i) * 10} -90`} stroke="#FFF" strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />)}
        </g>
      </g>
    );
  },
  // điềm 2: ba chén nước đầy tràn phẳng lì, que hương châm đỏ rồi tắt
  chenHuong: () => {
    const f = useCurrentFrame();
    const do_ = f < 28 ? 1 : interpolate(f, [28, 46], [1, 0], { extrapolateRight: "clamp" });
    return (
      <g>
        <rect width={W} height={H} fill="#F4F7F8" />
        <ellipse cx={540} cy={600} rx={620} ry={520} fill="#FFFFFF" opacity={0.8} />
        <NenBan c="#8A5A42" y={1100} tren="#F4F7F8" />
        <path d="M0 1100 H1080" stroke={LINE} strokeWidth={6} />
        {[260, 540, 820].map((x) => <g key={x} transform={`translate(${x} 1440) scale(0.8)`} {...S}><path d="M-110 0 L110 0 L136 -200 L-136 -200Z" fill="#F6F2E6" /><ellipse rx={136} ry={34} cy={-200} fill="#DCEAF2" /><ellipse rx={126} ry={26} cy={-202} fill="#E8F2F6" /><ellipse cx={-50} cy={-208} rx={20} ry={5} fill="#FFF" opacity={0.8} /></g>)}
        <g transform="translate(540 1120)">
          <path d="M-130 -60 Q-140 60 -90 90 L90 90 Q140 60 130 -60Z" fill="#B98550" {...S} />
          <ellipse rx={130} ry={30} cy={-60} fill="#8A5A2A" {...S} />
          <path d="M-20 -70 L-10 -420" stroke="#8E5A34" strokeWidth={9} />
          <circle cx={-10} cy={-420} r={10} fill="#2A2424" />
          <circle cx={-10} cy={-420} r={10} fill="#FF5A3A" opacity={do_} />
          <circle cx={-10} cy={-420} r={26} fill="#FF8A5A" opacity={do_ * 0.35} />
          <path d="M30 -70 L50 -380 M-60 -70 L-80 -360" stroke="#8E5A34" strokeWidth={8} /><circle cx={50} cy={-380} r={9} fill="#2A2424" /><circle cx={-80} cy={-360} r={9} fill="#2A2424" />
        </g>
      </g>
    );
  },
  // điềm 3: nồi cháo trên lửa xanh đang cháy, bát cháo múc ra không hơi
  chao: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <rect width={W} height={H} fill="#1C1A22" />
        <rect y={1180} width={W} height={740} fill="#2A2A30" />
        <path d="M0 1180 H1080" stroke={LINE} strokeWidth={6} />
        <ellipse cx={420} cy={1100} rx={360} ry={160} fill="#2F7FE8" opacity={0.18} />
        <path d="M200 1180 L640 1180 L600 1120 L240 1120Z" fill="#2A2A30" {...S} strokeWidth={6} />
        <Lua x={420} y={1124} f={f} s={3.4} />
        <g transform="translate(420 1090)" {...S} strokeWidth={6}>
          <path d="M-220 0 L220 0 L190 -330 L-190 -330Z" fill="#B8BEC4" />
          <path d="M-214 -330 L214 -330 L190 -380 L-190 -380Z" fill="#9AA4AC" />
          <circle cy={-400} r={24} fill="#4A4A52" />
          <path d="M-270 -250 h48 M220 -250 h48" strokeWidth={26} />
        </g>
        <g transform="translate(840 1360)" {...S} strokeWidth={5}>
          <ellipse cx={0} cy={30} rx={200} ry={40} fill="#000" opacity={0.25} stroke="none" />
          <path d="M-150 0 Q-140 150 0 150 Q140 150 150 0Z" fill="#F6F2E6" />
          <ellipse rx={150} ry={34} fill="#F6F2E6" /><ellipse rx={118} ry={24} fill="#E8DEC2" />
        </g>
      </g>
    );
  },
  // bàn tay con bé trắng bệch nằm trong bàn tay Diệu (viện)
  tayLanh: () => (
    <g>
      <rect width={W} height={H} fill="#DCE8E2" />
      <rect y={1200} width={W} height={720} fill="#EDF3F1" />
      <path d="M0 1200 H1080" stroke={LINE} strokeWidth={6} />
      <BanTay x={540} y={1560} s={3.6} r={-96} ao="#4F8F8A" />
      <BanTay x={560} y={1360} s={2.0} da="#E8E6E2" r={-70} />
    </g>
  ),
  // bàn tay con bé đặt lên tay bố, ánh đèn dầu ấm (cảnh cuối)
  tayAm: () => (
    <g>
      <rect width={W} height={H} fill="#2A1A12" />
      <ellipse cx={540} cy={1200} rx={620} ry={560} fill="#FFC56A" opacity={0.3} />
      <rect y={1240} width={W} height={680} fill="#6E3F2A" />
      <path d="M0 1240 H1080" stroke={LINE} strokeWidth={6} />
      <BanTay x={560} y={1600} s={3.6} r={-100} da="#E2BE9C" ao="#3E6A8C" />
      <BanTay x={520} y={1380} s={2.0} da="#F3D7BE" r={-64} />
    </g>
  ),
  // hai bàn tay Kiệt cầm cái đèn ám khói, nền trắng chói
  denTay: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <rect width={W} height={H} fill="#F4F7F8" />
        <ellipse cx={540} cy={500} rx={600} ry={460} fill="#FFFFFF" opacity={0.85} />
        <BanTay x={400} y={1760} s={3.2} r={34} da="#E2BE9C" ao="#3E6A8C" />
        <BanTay x={680} y={1760} s={3.2} r={-34} da="#E2BE9C" ao="#3E6A8C" />
        <DenMe x={540} y={1470} s={3.4} f={f} cu chay={false} nen="#F4F7F8" />
      </g>
    );
  },
  // cái đèn cất vào góc tủ
  denTu: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <rect width={W} height={H} fill="#1A120E" />
        <path d="M120 300 L960 300 L960 1700 L120 1700Z" fill="#3A2418" {...S} strokeWidth={6} />
        <path d="M120 300 L60 240 L900 240 L960 300" fill="#2A1A10" {...S} strokeWidth={6} />
        <rect x={160} y={340} width={760} height={1320} fill="#2A1A12" />
        <path d="M160 780 H920 M160 1220 H920" stroke={LINE} strokeWidth={6} />
        <ellipse cx={540} cy={1230} rx={200} ry={30} fill="#000" opacity={0.3} />
        <DenMe x={540} y={1215} s={2.4} f={f} cu chay={false} nen="#2A1A12" />
        <path d="M160 340 L160 1660 L420 1660 L420 340Z" fill="#0E0A08" opacity={0.6} />
        <path d="M600 1215 L880 1215 L880 1100 L600 1100Z" fill="#5A4A3A" {...S} strokeWidth={4} opacity={0.8} />
      </g>
    );
  },
  // mảnh bóng thủy tinh ám khói trong bùn bãi rác
  manhVo: () => (
    <g>
      <rect width={W} height={H} fill="#5A5248" />
      <ellipse cx={540} cy={1100} rx={600} ry={520} fill="#3A342C" opacity={0.6} />
      {[[200, 700], [860, 640], [300, 1500], [780, 1540], [540, 400]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={120} ry={50} fill="#2E2A24" opacity={0.6} />)}
      <BanTay x={540} y={1700} s={3.8} r={6} da="#B99472" ao="#3E6A8C" />
      <path d="M470 1120 Q400 980 470 860 Q560 820 620 900 Q640 1040 560 1140Z" fill="#D8E8F0" opacity={0.9} {...S} strokeWidth={5} />
      <path d="M470 1120 Q400 980 470 860 Q520 840 560 880 Q540 1020 560 1140Z" fill="#3A2A1E" opacity={0.5} />
      <path d="M500 880 q20 -10 40 0" stroke="#FFF" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
    </g>
  ),
};

/* ---------- ẢNH BÌA: gầm cầu thang tối có con bé ngước nhìn, gian thờ sáng trắng ---------- */
const Bia: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#0E0C16" />
      {/* gian thờ sáng trắng ở nửa trên phải */}
      <path d="M560 0 L1080 0 L1080 1140 L560 1140Z" fill="#E6ECEF" />
      <ellipse cx={860} cy={560} rx={420} ry={460} fill="#FFFFFF" opacity={0.6} />
      <g transform="translate(300 260) scale(0.78)"><BanTho mode="led" v={["led", "to"]} f={f} /></g>
      {/* ranh sáng tối: mép tường */}
      <path d="M560 0 V1140" stroke={LINE} strokeWidth={6} />
      {/* gầm cầu thang tối: bậc thang chéo xuống bên trái */}
      <path d="M0 0 L560 0 L560 1140 L0 1140Z" fill="#14121E" />
      {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${560 - k * 94} ${260 + k * 110} L${560 - k * 94 + 94} ${260 + k * 110} L${560 - k * 94 + 94} ${260 + k * 110 + 90} L${560 - k * 94} ${260 + k * 110 + 90}Z`} fill="#3A2A22" {...S} />)}
      <path d="M0 1140 L560 440 L560 1140Z" fill="#06050B" />
      <ellipse cx={560} cy={700} rx={300} ry={420} fill="#FFFFFF" opacity={0.12} />
      <Ng look={NAM} x={250} y={1090} size={420} e="surprised" p="idle" />
      <rect y={1100} width={W} height={820} fill="#1A1620" />
      <defs><linearGradient id="thayDenBiaMo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1620" stopOpacity={0} /><stop offset="1" stopColor="#1A1620" stopOpacity={1} /></linearGradient></defs>
      <rect y={820} width={W} height={300} fill="url(#thayDenBiaMo)" />
    </g>
  );
};

const BG: React.FC<{ variant?: string }> = ({ variant = "tho led" }) => {
  const v = variant.split(/\s+/);
  switch (v[0]) {
    case "tho": return <Tho v={v} />;
    case "cauThang": return <CauThang v={v} />;
    case "khach": return <Khach v={v} />;
    case "ngo": return <Ngo v={v} />;
    case "bep": return <Bep v={v} />;
    case "buong": return <Buong v={v} />;
    case "tiem": return <Tiem />;
    case "bai": return <Bai v={v} />;
    case "vien": return <Vien />;
    case "bia": return <Bia />;
    case "vat": { const O = VAT[v[1]]; if (!O) throw new Error("thayDen vat: " + variant); return <O />; }
    default: throw new Error("thayDen: " + variant);
  }
};

export const CANH: Record<string, BgTap> = {
  thayDen: {
    label: "Tập Ban thờ mẹ thay đèn dầu bằng đèn điện (nền phẳng, người đứng y≈1660, cỡ 560–680): gian thờ tầng ba (led trắng chói / đèn dầu ấm / tắt điện / cuối), chân cầu thang gầm tối, buồng khách, ngõ phố huyện, bếp ga, buồng ngủ, cửa hàng điện, bãi rác, bệnh viện, cận đồ vật, bìa",
    // chữ đầu = nơi chốn, chữ sau = kiểu. Vd "tho led to", "tho dau", "tho tat nghieng", "cauThang dem", "vat amTra"
    variants: {
      tho: "gian thờ tầng ba: tủ thờ giữa, ảnh bà, bát hương, ba chén nước, cửa buồng bên phải (x≈.9, mẹ hiện ở đây), đầu cầu thang bên trái", led: "(tho) đèn led trắng chói, hương không bén", huongTat: "(tho) hương cắm nghiêng, đầu đen, không khói", to: "(tho led) đèn led to gấp ba, sáng như phòng khám", lap: "(tho led) có ổ hẹn giờ ở chân tủ",
      dau: "(tho) hồi ức: hai ngọn đèn dầu ấm hai bên bát hương", nguoi: "(tho) ban ngày, đèn dầu cũ chưa thắp", tat: "(tho) tắt hết điện, một ngọn đèn dầu mới bóng trong", nghieng: "(tho tat) ngọn lửa nghiêng dần về cửa buồng", me: "(tho tat) quầng ấm ở ngưỡng cửa buồng (mẹ là actor meHon x≈.88)", cuoi: "(tho) đêm cuối: đèn điện nhỏ góc ban + đèn dầu mới", hai: "(tho cuoi) hai đèn dầu",
      kietOm: "(tho) Kiệt vẽ sẵn giữa khung, ôm cái đèn của mẹ, mở miệng nói", vo: "(kietOm) bóng đèn vỡ một mảnh",
      cauThang: "chân cầu thang gỗ lên tầng, gầm tối om bên trái (bậc k: x≈1000−82k, y≈1260−60k)", dem: "ban đêm", sang: "bật hết đèn, sáng trưng, gầm vẫn tối", trangLed: "ánh trắng led rọi từ trên xuống", meLeo: "(cauThang) hồi ức: mẹ xách đèn dầu leo lên, ấm",
      khach: "buồng khách nhà ống: bàn nước có ấm chén, ghế, cửa ra ngõ", chieu: "(khach, ngo) nắng chiều", co: "(khach) mâm cỗ giỗ trên bàn",
      ngo: "ngõ phố huyện: nhà ống ba tầng (cửa sổ tầng ba y≈300–490), nhà ông Giảng cháy xém góc mái bên phải", ledSang: "(ngo) cửa sổ tầng ba sáng trắng ban ngày",
      bep: "bếp ga: nồi cháo trên lửa xanh, bát cháo không hơi", ghe: "(bep) có ghế bên trái",
      buong: "buồng ngủ: cửa buồng bên trái mở ra gầm cầu thang tối (x≈.18), giường bên phải (người ở x≈.6–.7)", tiem: "cửa hàng điện: kệ đèn, đèn led to", bai: "bãi rác đầu phố (dem/sáng)", vien: "bệnh viện không giường", bia: "ảnh bìa: con bé trong gầm cầu thang tối ngước nhìn gian thờ sáng trắng",
      vat: "cận đồ vật, chữ sau là tên", ...Object.fromEntries(Object.keys(VAT).map((k) => [k, "cận: " + k])),
    },
    render: (variant) => <BG variant={variant} />,
  },
};
