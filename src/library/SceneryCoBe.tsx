import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Bảy năm hầu nhầm điện" (13/12/2026). Thị trấn trung du và một bản ở Yên Bái, 2016–2023 (dựng).
 * Cô Bé Thượng Ngàn vẽ theo 2B-2: bé gái 12–13 tuổi, áo xanh lục, hài xanh, gùi hoa, bó mồi lửa xanh, hào quang xanh lá
 * (luatduonggia.vn: Cô Bé Thượng Ngàn ngự đồng "mặc áo xanh lục, đi hài xanh và đeo gùi hoa"; các tiên cô Thượng Ngàn múa mồi).
 * Con tà: cái bóng thân dài, tay dài quá gối, cổ quấn chằng chịt chỉ đỏ, không có mặt. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const LUC = "#3E9A5A";
const LUC_D = "#2A7040";
const LUC_N = "#9AE0A8";
const CHI = "#D02030";

/* bó mồi: tâm tay cầm (0,0), lửa phía trên. xanh: lửa xanh không khói · do: lửa đỏ đục, khói đen */
export const BoMoi: React.FC<{ s?: number; xanh?: boolean; khoi?: boolean }> = ({ s = 1, xanh, khoi }) => {
  const f = useCurrentFrame();
  const c1 = xanh ? "#7AF0A0" : "#C83A1A";
  const c2 = xanh ? "#E0FFE8" : "#E8802A";
  return (
    <g transform={`scale(${s})`}>
      {khoi &&
        [0, 1, 2].map((i) => {
          const t = ((f * 1.2 + i * 40) % 120) / 120;
          return <ellipse key={i} cx={Math.sin(f / 10 + i) * 30} cy={-200 - t * 520} rx={50 + t * 80} ry={40 + t * 40} fill="#14100E" opacity={0.55 * (1 - t)} />;
        })}
      <rect x={-22} y={-110} width={44} height={140} rx={10} fill="#C8A868" stroke={LINE} strokeWidth={4} />
      <path d="M-22 -60 L22 -60 M-22 -10 L22 -10" stroke={CHI} strokeWidth={5} />
      {[-14, 0, 14].map((dx, i) => (
        <path key={i} d={`M${dx} -110 Q${dx - 20 + Math.sin(f / 3 + i) * 10} -170 ${dx + Math.sin(f / 4 + i) * 12} ${-220 - Math.abs(Math.sin(f / 5 + i)) * 50} Q${dx + 24} -170 ${dx} -110Z`} fill={c1} />
      ))}
      <ellipse cx={0} cy={-140} rx={18} ry={30} fill={c2} opacity={0.9} />
      <Glow x={0} y={-150} r={xanh ? 220 : 160} k={xanh ? 0.7 : 0.4} />
    </g>
  );
};

/* ---------- CÔ BÉ THƯỢNG NGÀN ----------
 * (x, y) = gót chân. s=1 cao ~1000px. pose: "moi" (tay phải giơ bó mồi) · "nem" (vung tay ném) · "dung" (đứng, bó mồi trước ngực). appear: hiện dần. */
export const CoBe: React.FC<{ x: number; y: number; s?: number; flip?: boolean; pose?: "moi" | "nem" | "dung"; appear?: boolean }> = ({
  x,
  y,
  s = 1,
  flip = false,
  pose = "moi",
  appear = false,
}) => {
  const f = useCurrentFrame();
  const a = appear ? interpolate(f, [0, 45], [0, 1], { extrapolateRight: "clamp" }) : 1;
  const sway = Math.sin(f / 18) * 8;
  const breathe = 1 + Math.sin(f / 26) * 0.03;
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="cbtGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#F0FFF4" stopOpacity={0.9} />
          <stop offset="45%" stopColor={LUC_N} stopOpacity={0.45} />
          <stop offset="100%" stopColor={LUC} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="cbtAo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5AB870" />
          <stop offset="100%" stopColor={LUC_D} />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 500 * s} rx={460 * s * breathe} ry={680 * s * breathe} fill="url(#cbtGlow)" />
      <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
        <circle cx={0} cy={-880} r={160} fill="#F0FFF4" opacity={0.22} />
        <circle cx={0} cy={-880} r={160} fill="none" stroke={LUC} strokeWidth={6} opacity={0.9} />
        {/* hoa, lá bay quanh */}
        {Array.from({ length: 8 }).map((_, i) => {
          const t = (f * 0.013 + i / 8) * Math.PI * 2;
          const cx = Math.cos(t) * 300;
          const cy = -480 + Math.sin(t * 1.3) * 380;
          return i % 2 ? (
            <ellipse key={i} cx={cx} cy={cy} rx={14} ry={6} fill={LUC_N} opacity={0.85} transform={`rotate(${f * 2 + i * 45} ${cx} ${cy})`} />
          ) : (
            <g key={i} transform={`translate(${cx} ${cy})`}>
              {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-8} rx={5} ry={9} fill="#F8E070" transform={`rotate(${r})`} />)}
            </g>
          );
        })}
        {/* gùi hoa sau lưng (nhô hai bên vai) */}
        <g transform="translate(0 -700)">
          <path d="M-150 -60 L150 -60 L120 200 L-120 200Z" fill="#B88A48" stroke={LINE} strokeWidth={5} />
          {[0, 1, 2, 3].map((i) => <line key={i} x1={-140 + i * 4} y1={-10 + i * 55} x2={140 - i * 4} y2={-10 + i * 55} stroke="#7A5A28" strokeWidth={4} />)}
          {[-110, -50, 10, 70, 120].map((dx, i) => (
            <g key={dx} transform={`translate(${dx} ${-70 - (i % 2) * 24})`}>
              {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-12} rx={9} ry={15} fill={["#F07090", "#F8E070", "#FFFFFF"][i % 3]} transform={`rotate(${r})`} />)}
              <circle r={6} fill="#E8A020" />
            </g>
          ))}
        </g>
        {/* váy */}
        <path d={`M-110 -520 Q-150 -260 ${-170 + sway} -60 Q0 ${-40 + sway * 0.5} ${170 + sway} -60 Q150 -260 110 -520Z`} fill="#1E3A2A" stroke={LINE} strokeWidth={5} />
        <path d={`M${-166 + sway} -90 Q0 ${-70 + sway * 0.5} ${166 + sway} -90`} stroke={LUC_N} strokeWidth={10} fill="none" />
        {/* hài xanh */}
        <path d="M-70 -60 Q-110 -20 -90 0 L-20 0 L-30 -60Z M70 -60 Q110 -20 90 0 L20 0 L30 -60Z" fill={LUC} stroke={LINE} strokeWidth={4} />
        {/* áo xanh lục */}
        <path d="M-110 -760 Q-130 -620 -120 -480 L120 -480 Q130 -620 110 -760 Q0 -790 -110 -760Z" fill="url(#cbtAo)" stroke={LINE} strokeWidth={5} />
        <path d="M-40 -770 L0 -690 L40 -770" stroke="#F4E8C0" strokeWidth={8} fill="none" />
        <rect x={-120} y={-500} width={240} height={26} rx={8} fill="#E8B030" stroke={LINE} strokeWidth={3} />
        {/* quai gùi */}
        <path d="M-70 -760 L-50 -520 M70 -760 L50 -520" stroke="#7A5A28" strokeWidth={10} />
        {/* tay trái */}
        <path d="M-100 -740 Q-200 -600 -180 -460 L-120 -460 Q-130 -580 -80 -660Z" fill="url(#cbtAo)" stroke={LINE} strokeWidth={5} />
        <ellipse cx={-150} cy={-442} rx={22} ry={20} fill="#F4DCC8" stroke={LINE} strokeWidth={4} />
        {/* tay phải + bó mồi */}
        {pose === "moi" && (
          <g>
            <path d="M100 -740 Q170 -860 200 -980 L140 -1000 Q120 -880 80 -680Z" fill="url(#cbtAo)" stroke={LINE} strokeWidth={5} />
            <g transform={`translate(172 -1000) rotate(${Math.sin(f / 8) * 14})`}>
              <BoMoi s={0.9} xanh />
            </g>
            <ellipse cx={172} cy={-996} rx={22} ry={20} fill="#F4DCC8" stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {pose === "nem" && (
          <g>
            <path d="M100 -740 Q250 -760 340 -820 L310 -880 Q230 -820 90 -800Z" fill="url(#cbtAo)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={336} cy={-852} rx={22} ry={20} fill="#F4DCC8" stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {pose === "dung" && (
          <g>
            <path d="M100 -740 Q180 -640 100 -560 L60 -600 Q110 -650 80 -680Z" fill="url(#cbtAo)" stroke={LINE} strokeWidth={5} />
            <g transform="translate(80 -580)">
              <BoMoi s={0.7} xanh />
            </g>
            <ellipse cx={80} cy={-576} rx={22} ry={20} fill="#F4DCC8" stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {/* cổ, mặt: bé gái xinh, nghiêm, mắt sáng */}
        <rect x={-20} y={-820} width={40} height={50} fill="#F4DCC8" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-880} rx={64} ry={74} fill="#F8E4D2" stroke={LINE} strokeWidth={5} />
        <ellipse cx={-26} cy={-876} rx={9} ry={11} fill="#1F1A24" />
        <ellipse cx={26} cy={-876} rx={9} ry={11} fill="#1F1A24" />
        <circle cx={-23} cy={-880} r={3} fill="#FFFFFF" />
        <circle cx={29} cy={-880} r={3} fill="#FFFFFF" />
        <path d="M-44 -902 q18 -6 34 0 M10 -902 q18 -6 34 0" stroke="#2A2020" strokeWidth={4} fill="none" strokeLinecap="round" />
        <ellipse cx={-38} cy={-850} rx={12} ry={7} fill="#F4A0B0" opacity={0.55} />
        <ellipse cx={38} cy={-850} rx={12} ry={7} fill="#F4A0B0" opacity={0.55} />
        <path d="M-14 -840 L14 -840" stroke="#B04A5A" strokeWidth={5} strokeLinecap="round" />
        {/* tóc hai búi, khăn xanh */}
        <path d="M-66 -890 Q-74 -960 0 -966 Q74 -960 66 -890 Q40 -930 0 -926 Q-40 -930 -66 -890Z" fill="#1A1418" />
        <circle cx={-70} cy={-950} r={30} fill="#1A1418" />
        <circle cx={70} cy={-950} r={30} fill="#1A1418" />
        <path d="M-80 -958 Q0 -1000 80 -958" stroke={LUC} strokeWidth={16} fill="none" strokeLinecap="round" />
        <circle cx={-70} cy={-950} r={10} fill="#F07090" />
        <circle cx={70} cy={-950} r={10} fill="#F8E070" />
      </g>
    </g>
  );
};

/* ---------- CON TÀ (cổ quấn chỉ đỏ) ---------- (x, y) = chân / đầu khi bò. mode: "bo" (bò ra, thấp) · "dung" (đứng dậy) · "chay" (cháy theo chỉ) */
export const TaChi: React.FC<{ x: number; y: number; s?: number; mode?: "bo" | "dung" | "chay" }> = ({ x, y, s = 1, mode = "bo" }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 7) * 14;
  const burn = mode === "chay" ? Math.min(1, f / 60) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - burn * 0.85}>
      <ellipse cx={0} cy={-300} rx={420} ry={360} fill="#000" opacity={0.25} />
      {mode === "bo" ? (
        <g>
          <path d="M-320 0 Q-200 -170 0 -200 Q200 -170 300 -40 Q160 -80 0 -60 Q-180 -40 -320 0Z" fill="#0A0808" />
          <path d={`M-260 -40 Q-420 ${-80 + w} -500 ${20 + w}`} stroke="#0A0808" strokeWidth={30} fill="none" strokeLinecap="round" />
          <path d={`M200 -60 Q380 ${-120 - w} 480 ${10 - w}`} stroke="#0A0808" strokeWidth={30} fill="none" strokeLinecap="round" />
          <ellipse cx={-20} cy={-250} rx={90} ry={80} fill="#0A0808" />
          {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-20} cy={-196 + i * 8} rx={70 - i * 4} ry={14} fill="none" stroke={CHI} strokeWidth={6} />)}
        </g>
      ) : (
        <g>
          <path d="M-90 0 Q-130 -400 -70 -820 Q0 -870 70 -820 Q130 -400 90 0Z" fill="#0A0808" />
          <path d={`M-70 -760 Q-260 ${-560 + w} -300 ${-220 + w}`} stroke="#0A0808" strokeWidth={34} fill="none" strokeLinecap="round" />
          <path d={`M70 -760 Q260 ${-560 - w} 300 ${-220 - w}`} stroke="#0A0808" strokeWidth={34} fill="none" strokeLinecap="round" />
          <ellipse cx={0} cy={-930} rx={90} ry={110} fill="#0A0808" />
          {Array.from({ length: 7 }).map((_, i) => (
            <ellipse key={i} cx={0} cy={-850 + i * 16} rx={80 - i * 2} ry={16} fill="none" stroke={mode === "chay" && i < burn * 8 ? "#9AF0B0" : CHI} strokeWidth={7} />
          ))}
          {mode === "chay" && <Glow x={0} y={-500} r={500} k={0.9} />}
          {mode === "chay" &&
            Array.from({ length: 10 }).map((_, i) => (
              <path key={i} d={`M${-80 + i * 18} ${-100 - i * 70} q${Math.sin(f / 3 + i) * 20} -60 0 -120`} stroke={i % 2 ? "#7AF0A0" : "#E0FFE8"} strokeWidth={18} strokeLinecap="round" fill="none" opacity={burn} />
            ))}
        </g>
      )}
    </g>
  );
};

/* ---------- ĐIỆN BÀ QUẾ (thị trấn): điện ba gian to, đèn led quanh ban thờ, ban cao, gầm ban tối.
 * Người hầu giữa chiếu: sit x≈0.5 y≈1560 size 520 · múa: pose dance x≈0.5 y≈1720 size 560 · khách quỳ kneel y≈1860 back · đứng y≈1800.
 * variants: toi (đêm hầu, đèn mờ) · moiDo (bó mồi đỏ đục, khói đen, trần ám) · moiXanh (lửa mồi đổi xanh) · ta (con tà bò ra) · taDung · coBe · hien · nem (Cô ném mồi) · chay (tà cháy) · tro (tro xanh bay ra cửa) · chi (chỉ đỏ trên không đứt)
 *   · gam (gầm ban tối om, hai đốm đỏ rất mờ) · vang (điện vắng ban đêm) · dong (ngoài: cửa khóa, led tắt, ban ngày) · chum (chum sành kéo ra giữa sân điện) · mo (cửa bật tung, gió) */
export const DienQue: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("dong"))
    return (
      <g>
        <rect width={W} height={H} fill="#B8C0C4" />
        <rect x={100} y={560} width={880} height={820} fill="#C8B8A0" stroke={LINE} strokeWidth={6} />
        <path d="M60 580 L540 360 L1020 580Z" fill="#7A4A3A" stroke={LINE} strokeWidth={6} />
        <rect x={360} y={820} width={360} height={560} fill="#6A4A30" stroke={LINE} strokeWidth={5} />
        <line x1={540} y1={820} x2={540} y2={1380} stroke={LINE} strokeWidth={5} />
        <rect x={510} y={1080} width={60} height={70} rx={8} fill="#8A8A90" stroke={LINE} strokeWidth={4} />
        <path d="M520 1080 q20 -50 40 0" stroke="#8A8A90" strokeWidth={8} fill="none" />
        {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={130 + i * 48} cy={600 - Math.sin((i / 17) * Math.PI) * 120} r={7} fill="#5A5A60" />)}
        <rect x={0} y={1380} width={W} height={540} fill="#8A8A86" />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={200 + i * 300} cy={1500 + i * 60} rx={60} ry={14} fill="#6A5A40" opacity={0.6} />)}
      </g>
    );
  const toi = has("toi") || has("vang") || has("gam");
  const ta = has("ta") || has("taDung") || has("chay");
  return (
    <g>
      <rect width={W} height={H} fill={toi ? "#1A0E10" : "#3A1E1E"} />
      <rect x={0} y={0} width={W} height={380} fill={has("moiDo") || ta ? "#0A0606" : toi ? "#140A0A" : "#2A1414"} />
      {[80, 200, 320].map((y) => <rect key={y} x={0} y={y} width={W} height={24} fill="#2A1612" />)}
      {/* ban thờ cao, khám vàng */}
      <rect x={180} y={440} width={720} height={720} fill="#6A1410" stroke={LINE} strokeWidth={5} />
      <path d="M160 440 Q540 340 920 440" fill="#C89030" stroke={LINE} strokeWidth={5} />
      <rect x={380} y={520} width={320} height={360} fill="#3A0806" stroke="#E8B830" strokeWidth={6} />
      {[460, 540, 620].map((cx, i) => (
        <g key={cx}>
          <path d={`M${cx - 30} 860 Q${cx - 34} 740 ${cx} 700 Q${cx + 34} 740 ${cx + 30} 860Z`} fill={["#3A8A50", "#C83A30", "#E8E0D0"][i]} opacity={0.85} stroke={LINE} strokeWidth={3} />
          <circle cx={cx} cy={685} r={22} fill="#E8C8A8" opacity={0.85} stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      <rect x={220} y={940} width={640} height={60} fill="#B88A30" stroke={LINE} strokeWidth={4} />
      {/* mâm lễ chồng cao */}
      {[300, 780].map((cx) => (
        <g key={cx}>
          {[0, 1, 2].map((k) => <rect key={k} x={cx - 60 + k * 10} y={880 - k * 40} width={120 - k * 20} height={40} fill={["#E8C040", "#E86040", "#F4E8D0"][k]} stroke={LINE} strokeWidth={3} />)}
        </g>
      ))}
      {/* gầm ban */}
      <rect x={240} y={1000} width={600} height={160} fill="#050304" />
      {(has("gam") || has("vang")) && [500, 580].map((cx) => <circle key={cx} cx={cx} cy={1080} r={6} fill="#C02020" opacity={0.25 + 0.2 * Math.sin(f / 9)} />)}
      {/* đèn led */}
      {Array.from({ length: 22 }).map((_, i) => (
        <circle key={i} cx={190 + i * 33} cy={440 - Math.sin((i / 21) * Math.PI) * 100} r={8} fill={toi && !has("toi") ? "#3A3A3A" : ["#FF4040", "#40FF60", "#4080FF", "#FFE040"][(i + Math.floor(f / 5)) % 4]} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx={180} cy={460 + i * 60} r={7} fill={["#FF40C0", "#40E0FF"][(i + Math.floor(f / 6)) % 2]} opacity={toi ? 0.4 : 1} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx={900} cy={460 + i * 60} r={7} fill={["#40E0FF", "#FF40C0"][(i + Math.floor(f / 6)) % 2]} opacity={toi ? 0.4 : 1} />
      ))}
      {/* vách hai bên, cửa phải */}
      <rect x={0} y={380} width={180} height={900} fill="#2A1616" />
      <rect x={900} y={380} width={180} height={900} fill="#2A1616" />
      <rect x={930} y={640} width={130} height={600} fill={has("mo") || has("coBe") || has("tro") ? "#2A4A3A" : "#0A0606"} stroke={LINE} strokeWidth={4} />
      {/* sàn, chiếu hoa */}
      <rect x={0} y={1160} width={W} height={760} fill="#2A1A14" />
      <path d="M120 1220 L960 1220 L1040 1900 L40 1900Z" fill="#B04A3A" opacity={0.7} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={80 + i * 0} x2={1000} y1={1300 + i * 110} y2={1300 + i * 110} stroke="#E8C060" strokeWidth={3} opacity={0.4} />)}
      {/* khói đen ám trần */}
      {has("moiDo") &&
        [0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={260 + i * 200 + Math.sin(f / 20 + i) * 30} cy={200 + (i % 2) * 60} rx={220} ry={90} fill="#0A0606" opacity={0.6} />
        ))}
      {/* bó mồi trong tay người múa */}
      {(has("moiDo") || has("moiXanh")) && (
        <g transform={`translate(${722 + Math.sin(f / 9) * 6} ${1330 + Math.cos(f / 9) * 4}) rotate(${Math.sin(f / 9) * 10})`}>
          <BoMoi s={0.9} xanh={has("moiXanh")} khoi={has("moiDo")} />
        </g>
      )}
      {has("moiXanh") && <Glow x={722} y={1180} r={500} k={0.6} />}
      {/* gió, cửa bật */}
      {(has("mo") || has("coBe")) &&
        [0, 1, 2, 3].map((i) => <path key={i} d={`M${1080 - ((f * 16 + i * 280) % 1300)} ${700 + i * 160} q-90 -30 -180 0`} stroke={LUC_N} strokeWidth={6} fill="none" opacity={0.45} />)}
      {/* con tà */}
      {has("ta") && <TaChi x={420 + interpolate(f, [0, 60], [0, -120], { extrapolateRight: "clamp" })} y={1640} s={0.8} mode="bo" />}
      {has("taDung") && <TaChi x={300} y={1720} s={0.85} mode="dung" />}
      {has("chay") && <TaChi x={300} y={1720} s={0.85} mode="chay" />}
      {/* Cô Bé */}
      {(has("coBe") || has("nem")) && <CoBe x={720} y={1780} s={0.85} flip pose={has("nem") ? "nem" : "moi"} appear={has("hien")} />}
      {has("nem") && (
        <g transform={`translate(${interpolate(f, [0, 20], [480, 300], { extrapolateRight: "clamp" })} ${interpolate(f, [0, 20], [1000, 900], { extrapolateRight: "clamp" })}) rotate(${-f * 12})`}>
          <BoMoi s={0.6} xanh />
        </g>
      )}
      {has("tro") &&
        Array.from({ length: 24 }).map((_, i) => {
          const t = ((f * 1.4 + i * 21) % 120) / 120;
          return <circle key={i} cx={320 + t * 680 + Math.sin(i) * 40} cy={1200 - t * 420 + Math.sin(f / 6 + i) * 24} r={6 + (i % 3) * 3} fill={i % 2 ? "#9AF0B0" : "#3A5A44"} opacity={1 - t} />;
        })}
      {has("chi") &&
        Array.from({ length: 10 }).map((_, i) => {
          const t = Math.min(1, Math.max(0, (f - i * 4) / 30));
          return (
            <g key={i} opacity={1 - t}>
              <path d={`M${100 + i * 90} ${300 + (i % 3) * 120} q30 ${40 + t * 60} 60 ${-10 + t * 120}`} stroke={CHI} strokeWidth={6} fill="none" />
              <path d={`M${180 + i * 90} ${300 + (i % 3) * 120} q30 ${-40 - t * 60} 60 ${t * -80}`} stroke={CHI} strokeWidth={6} fill="none" />
            </g>
          );
        })}
      {has("chum") && (
        <g transform="translate(540 1500)">
          <path d="M-150 0 Q-190 -180 -110 -280 L110 -280 Q190 -180 150 0 Q0 40 -150 0Z" fill="#6A4A30" stroke={LINE} strokeWidth={6} />
          <ellipse cx={0} cy={-280} rx={110} ry={30} fill="#1A0E08" stroke={LINE} strokeWidth={5} />
          {Array.from({ length: 9 }).map((_, i) => (
            <g key={i} transform={`translate(${-80 + i * 20} ${-290 - (i % 3) * 10})`}>
              <path d={`M0 0 q${-10 + (i % 2) * 20} -30 0 -50`} stroke="#1A1418" strokeWidth={8} fill="none" strokeLinecap="round" />
              <line x1={-6} y1={-20} x2={6} y2={-20} stroke={CHI} strokeWidth={4} />
            </g>
          ))}
        </g>
      )}
      {toi && <rect width={W} height={H} fill="#000" opacity={0.25} />}
    </g>
  );
};

/* ---------- ĐIỆN BÀ LẢ (nhà lá trong bản, Yên Bái): ban thờ gỗ mộc, đèn dầu, cốm xanh, hoa rừng, vách nứa có cửa sổ.
 * Người hầu: sit x≈0.5 y≈1560 size 520 · múa: pose dance x≈0.5 y≈1720 size 560 · khách ngồi sit x≈0.2 y≈1760 · cung văn sit x≈0.86 y≈1760 flip.
 * variants: moi (bó mồi xanh không khói trong tay người múa) · chim (chim rừng ngoài cửa sổ) · nho (hồi ức mờ điện bà Quế: khói đen, lửa đỏ, tay trái) · ngoai (ngoài: nhà sàn, nương ngô; đứng y≈1780) · sang (sáng sớm, với ngoai) */
export const DienLa: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("ngoai")) {
    const sang = has("sang");
    return (
      <g>
        <rect width={W} height={H} fill={sang ? "#D8E4D0" : "#E0C8A0"} />
        <path d="M0 760 L180 420 L360 620 L540 360 L760 600 L940 420 L1080 560 L1080 1000 L0 1000Z" fill="#7A9A7A" />
        <path d="M0 900 L1080 860 L1080 1100 L0 1100Z" fill="#8AAA5A" />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${40 + i * 76} 1000 l0 -80 l-16 -20 M${40 + i * 76} 960 l16 -20`} stroke="#5A8A3A" strokeWidth={6} fill="none" />)}
        {[260, 420, 580, 740, 860].map((x) => <rect key={x} x={x} y={1080} width={22} height={280} fill="#4A3020" stroke={LINE} strokeWidth={3} />)}
        <rect x={220} y={800} width={680} height={290} fill="#7A5A38" stroke={LINE} strokeWidth={5} />
        <path d="M160 820 L560 540 L960 820Z" fill="#9A8A5A" stroke={LINE} strokeWidth={5} />
        <rect x={480} y={880} width={150} height={210} fill="#2A1A10" stroke={LINE} strokeWidth={4} />
        <rect x={200} y={1080} width={720} height={22} fill="#5A3A20" stroke={LINE} strokeWidth={3} />
        <rect x={0} y={1360} width={W} height={560} fill="#8A7A5A" />
        {sang && [0, 1, 2].map((i) => <ellipse key={i} cx={(i * 400 + f) % 1400 - 160} cy={900 + i * 90} rx={380} ry={50} fill="#FFFFFF" opacity={0.3} />)}
      </g>
    );
  }
  return (
    <g>
      <rect width={W} height={H} fill="#1E1610" />
      {/* vách nứa */}
      <rect x={0} y={0} width={W} height={1240} fill="#3A2C1C" />
      {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={i * 52} y1={0} x2={i * 52} y2={1240} stroke="#2A1E12" strokeWidth={4} />)}
      {/* cửa sổ trái */}
      <rect x={60} y={420} width={220} height={260} fill="#0C1418" stroke={LINE} strokeWidth={5} />
      {has("chim") &&
        [0, 1, 2].map((i) => (
          <path key={i} d={`M${100 + i * 60 + ((f * 2) % 40)} ${500 + i * 40} q14 -14 28 0 q14 -14 28 0`} stroke="#9AE0A8" strokeWidth={5} fill="none" />
        ))}
      {/* ban thờ gỗ mộc */}
      <rect x={320} y={520} width={440} height={560} fill="#6A4A2A" stroke={LINE} strokeWidth={5} />
      <rect x={400} y={580} width={280} height={300} fill="#3A2A18" stroke="#A88A50" strokeWidth={4} />
      <path d="M500 860 Q490 720 540 680 Q590 720 580 860Z" fill={LUC} opacity={0.8} stroke={LINE} strokeWidth={3} />
      <circle cx={540} cy={664} r={24} fill="#E8C8A8" opacity={0.85} stroke={LINE} strokeWidth={3} />
      <rect x={340} y={940} width={400} height={50} fill="#8A6A3A" stroke={LINE} strokeWidth={4} />
      {/* cốm xanh, hoa rừng */}
      <g transform="translate(440 930)">
        <ellipse cx={0} cy={0} rx={60} ry={14} fill="#C8A868" stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-14} rx={46} ry={20} fill="#8AC85A" />
      </g>
      <g transform="translate(640 930)">
        <rect x={-14} y={-60} width={28} height={60} fill="#7A9AA8" stroke={LINE} strokeWidth={3} />
        {[-30, 0, 30].map((dx, i) => (
          <g key={dx} transform={`translate(${dx} ${-80 - (i % 2) * 16})`}>
            {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-8} rx={6} ry={10} fill={["#F07090", "#F8E070", "#FFFFFF"][i]} transform={`rotate(${r})`} />)}
          </g>
        ))}
      </g>
      {/* đèn dầu */}
      {[360, 720].map((cx) => (
        <g key={cx}>
          <path d={`M${cx - 18} 940 L${cx - 12} 880 L${cx + 12} 880 L${cx + 18} 940Z`} fill="#C8D8D0" opacity={0.6} stroke={LINE} strokeWidth={3} />
          <path d={`M${cx} 900 Q${cx - 8} 890 ${cx} ${872 - Math.sin(f / 3 + cx) * 5} Q${cx + 8} 890 ${cx} 900Z`} fill="#FFB040" />
          <Glow x={cx} y={890} r={260} k={0.6} />
        </g>
      ))}
      {/* sàn, chiếu */}
      <rect x={0} y={1240} width={W} height={680} fill="#2A1E14" />
      <path d="M120 1290 L960 1290 L1040 1900 L40 1900Z" fill="#B8A060" opacity={0.7} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={120 + i * 105} y1={1290} x2={40 + i * 125} y2={1900} stroke="#8A7A40" strokeWidth={3} opacity={0.5} />)}
      {has("moi") && (
        <g>
          <g transform={`translate(${722 + Math.sin(f / 9) * 6} ${1330 + Math.cos(f / 9) * 4}) rotate(${Math.sin(f / 9) * 10})`}>
            <BoMoi s={0.9} xanh />
          </g>
          <Glow x={722} y={1180} r={520} k={0.6} />
        </g>
      )}
      {has("nho") && (
        <g opacity={0.35}>
          {[0, 1, 2].map((i) => <ellipse key={i} cx={300 + i * 240 + Math.sin(f / 20 + i) * 30} cy={260 + (i % 2) * 60} rx={220} ry={90} fill="#000" />)}
          <g transform="translate(820 600)">
            <BoMoi s={1.2} khoi />
          </g>
          <path d="M120 820 Q220 760 300 800 L300 840 Q220 820 140 860Z" fill="#E0B898" />
        </g>
      )}
      <rect width={W} height={H} fill="#0A0604" opacity={0.15} />
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;
const DA = "#F2D0B8";
const DA_GIA = "#C8A080";

/* cổ tay bé: ngang giữa khung, bàn tay phải */
const CoTayBe: React.FC<{ vong: number; bam?: boolean; y?: number }> = ({ vong, bam, y = 960 }) => (
  <g>
    <path d={`M-40 ${y - 70} Q400 ${y - 90} 720 ${y - 70} L720 ${y + 70} Q400 ${y + 90} -40 ${y + 70}Z`} fill={DA} stroke={LINE} strokeWidth={6} />
    <ellipse cx={790} cy={y} rx={110} ry={96} fill={DA} stroke={LINE} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${840 + i * 4} ${y - 70 + i * 40} q60 -4 100 ${6 + i * 4}`} stroke={DA} strokeWidth={34} strokeLinecap="round" />)}
    {bam && <rect x={460} y={y - 84} width={60 + vong * 14} height={168} rx={20} fill="#6A3A8A" opacity={0.55} />}
    {Array.from({ length: vong }).map((_, i) => (
      <path key={i} d={`M${480 + i * 14} ${y - 82} Q${470 + i * 14} ${y} ${480 + i * 14} ${y + 82}`} stroke={CHI} strokeWidth={8} fill="none" />
    ))}
  </g>
);

const TayCam: React.FC = () => (
  <g>
    <NenCan c="#140E0A" />
    <Glow x={540} y={900} r={520} k={0.4} />
    <CoTayBe vong={7} bam />
    {/* bàn tay già giữ trên */}
    <path d="M1100 520 Q800 600 640 820 L720 880 Q880 700 1100 680Z" fill={DA_GIA} stroke={LINE} strokeWidth={6} />
    <path d="M640 820 Q560 880 600 960 Q660 980 700 900" fill={DA_GIA} stroke={LINE} strokeWidth={6} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 50} ${740 - i * 30} q-20 20 -10 40`} stroke="#8A6A4A" strokeWidth={3} fill="none" />)}
  </g>
);

const BuocChi: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(1, f / 50);
  return (
    <g>
      <NenCan c="#2A1414" />
      <Glow x={540} y={900} r={520} k={0.35} />
      <CoTayBe vong={0} />
      <path d={`M480 878 Q470 960 480 1042`} stroke={CHI} strokeWidth={8} fill="none" strokeDasharray="200" strokeDashoffset={200 * (1 - k)} />
      {/* bàn tay trái người lớn từ trên xuống (ngón cái bên phải) */}
      <path d="M-40 420 Q260 520 400 780 L480 740 Q360 480 -40 300Z" fill="#E0B898" stroke={LINE} strokeWidth={6} />
      <ellipse cx={450} cy={790} rx={70} ry={52} fill="#E0B898" stroke={LINE} strokeWidth={6} />
      <path d="M500 760 q50 0 60 40" stroke="#E0B898" strokeWidth={30} strokeLinecap="round" />
      <path d="M560 790 L560 860" stroke={CHI} strokeWidth={6} />
      <text x={540} y={1500} textAnchor="middle" fontSize={64} fontWeight={800} fill="#F4E0A0" fontFamily="sans-serif" opacity={0.85}>
        TAY TRÁI
      </text>
    </g>
  );
};

const BayVong: React.FC = () => (
  <g>
    <NenCan c="#1A1214" />
    <Glow x={540} y={960} r={520} k={0.3} />
    <CoTayBe vong={7} bam />
  </g>
);

const ChiToc: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(1, f / 60);
  return (
    <g>
      <NenCan c="#0C1410" />
      <CoTayBe vong={Math.round(7 * (1 - k))} bam />
      <g transform="translate(500 1420)">
        <BoMoi s={2.2} xanh />
      </g>
      {/* tóc rối bung ra, quằn quại, cháy */}
      {Array.from({ length: 12 }).map((_, i) => {
        const t = Math.min(1, Math.max(0, (f - i * 4) / 40));
        return (
          <path
            key={i}
            d={`M${470 + (i % 7) * 14} ${960 + (i % 2 ? -60 : 60)} q${-60 + Math.sin(f / 3 + i) * 40} ${-80 - t * 200} ${-20 + i * 12} ${-200 - t * 300}`}
            stroke="#1A1418"
            strokeWidth={6}
            fill="none"
            opacity={t * (1 - Math.max(0, (f - 90 - i * 3) / 40))}
          />
        );
      })}
    </g>
  );
};

const LocCom: React.FC = () => (
  <g>
    <NenCan c="#1E1610" />
    <Glow x={540} y={1000} r={520} k={0.45} />
    {/* lòng bàn tay bé ngửa */}
    <path d="M-40 1300 Q300 1240 520 1180 L560 1300 Q300 1380 -40 1440Z" fill={DA} stroke={LINE} strokeWidth={6} />
    <ellipse cx={620} cy={1220} rx={150} ry={90} fill={DA} stroke={LINE} strokeWidth={6} />
    <ellipse cx={630} cy={1190} rx={90} ry={36} fill="#8AC85A" />
    {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={570 + (i * 37) % 120} cy={1170 + (i * 13) % 40} rx={10} ry={6} fill="#A8E070" />)}
    {/* tay phải già từ trên */}
    <path d="M1100 400 Q860 600 720 960 L800 1000 Q920 680 1100 560Z" fill={DA_GIA} stroke={LINE} strokeWidth={6} />
    <ellipse cx={750} cy={1010} rx={70} ry={56} fill={DA_GIA} stroke={LINE} strokeWidth={6} />
    <text x={540} y={1640} textAnchor="middle" fontSize={64} fontWeight={800} fill="#C8F0A8" fontFamily="sans-serif" opacity={0.9}>
      TAY PHẢI
    </text>
  </g>
);

const LichNam: React.FC = () => {
  const f = useCurrentFrame();
  const yr = 2016 + Math.min(7, Math.floor(f / 12));
  return (
    <g>
      <NenCan c="#3A2E24" />
      <Glow x={540} y={800} r={480} k={0.4} />
      <rect x={260} y={420} width={560} height={640} fill="#F4ECDC" stroke={LINE} strokeWidth={6} />
      <rect x={260} y={420} width={560} height={130} fill="#C82A20" />
      <text x={540} y={510} textAnchor="middle" fontSize={64} fontWeight={800} fill="#F4E0A0" fontFamily="sans-serif">
        NĂM
      </text>
      <text x={540} y={860} textAnchor="middle" fontSize={210} fontWeight={800} fill="#2A2020" fontFamily="sans-serif">
        {yr}
      </text>
      {[0, 1, 2].map((i) => <rect key={i} x={300 + i * 20} y={1120 + i * 70} width={480 - i * 40} height={60} fill={["#E8C040", "#E86040", "#F4E8D0"][i]} stroke={LINE} strokeWidth={3} />)}
    </g>
  );
};

const ChumToc: React.FC = () => (
  <g>
    <NenCan c="#1A120E" />
    <Glow x={540} y={900} r={500} k={0.3} />
    <ellipse cx={540} cy={760} rx={420} ry={110} fill="#4A3020" stroke={LINE} strokeWidth={8} />
    <ellipse cx={540} cy={780} rx={370} ry={86} fill="#0A0604" />
    {Array.from({ length: 26 }).map((_, i) => {
      const x = 220 + (i * 53) % 640;
      const y = 760 + ((i * 29) % 60) - 20;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 37) % 60 - 30})`}>
          {[-8, 0, 8].map((d) => <path key={d} d={`M${d} 0 q${-10 + d} -40 ${d * 2} -80`} stroke="#1A1418" strokeWidth={5} fill="none" />)}
          <rect x={-12} y={-12} width={24} height={10} fill={CHI} />
          <rect x={10} y={-6} width={30} height={20} fill="#F4ECDC" stroke="#8A7A6A" strokeWidth={2} transform="rotate(12)" />
        </g>
      );
    })}
    <path d="M120 760 Q80 1300 260 1700 L820 1700 Q1000 1300 960 760" fill="#5A3A24" stroke={LINE} strokeWidth={8} />
    <path d="M180 1000 Q540 1060 900 1000" stroke="#3A2414" strokeWidth={8} fill="none" />
  </g>
);

const GiayTen: React.FC = () => (
  <g>
    <NenCan c="#120C0A" />
    <Glow x={540} y={900} r={520} k={0.35} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${300 + i * 40} 1500 q-30 -260 ${40 - i * 20} -560`} stroke="#1A1418" strokeWidth={14} fill="none" opacity={0.8} />)}
    <rect x={380} y={1380} width={240} height={40} fill={CHI} />
    <g transform="rotate(-6 540 820)">
      <rect x={200} y={540} width={680} height={560} fill="#F0E6D0" stroke="#8A7A6A" strokeWidth={4} />
      <text x={540} y={760} textAnchor="middle" fontSize={140} fontWeight={800} fill="#A01818" fontFamily="serif">
        NA
      </text>
      <text x={540} y={920} textAnchor="middle" fontSize={56} fill="#A01818" fontFamily="serif">
        mở phủ · rằm tháng Tám
      </text>
      <path d="M260 1000 L820 1000" stroke="#A01818" strokeWidth={4} />
    </g>
  </g>
);

const CoBeGan: React.FC = () => (
  <g>
    <NenCan c="#0C1A12" />
    <Glow x={540} y={1300} r={700} k={0.35} />
    <CoBe x={540} y={2460} s={2.2} pose="dung" />
  </g>
);

const CLOSEUP_CBT_LIST: Record<string, [string, React.FC]> = {
  tayCam: ["bàn tay bà cụ đồng giữ cổ tay bé, bảy vòng chỉ đỏ, da bầm tím", TayCam],
  buocChi: ["tay TRÁI người lớn buộc sợi chỉ đỏ vào cổ tay bé", BuocChi],
  bayVong: ["cổ tay bé, bảy vòng chỉ đỏ chồng nhau, da thâm tím", BayVong],
  chiToc: ["cổ tay trên lửa mồi xanh, chỉ đỏ bung ra thành tóc rối rồi cháy", ChiToc],
  locCom: ["tay PHẢI già đặt nắm cốm xanh vào lòng bàn tay bé", LocCom],
  lichNam: ["tờ lịch lật năm 2016 → 2023, mâm lễ mỗi năm một cao", LichNam],
  chumToc: ["chum sành mở nắp: hàng trăm nhúm tóc trẻ con buộc chỉ đỏ, kèm giấy tên", ChumToc],
  giayTen: ["mẩu giấy trên cùng ghi tên NA, ngày mở phủ, chữ đỏ", GiayTen],
  coBeGan: ["cận Cô Bé Thượng Ngàn: bé gái áo xanh lục, hai búi tóc, bó mồi xanh", CoBeGan],
};
export const CLOSEUP_CBT = Object.keys(CLOSEUP_CBT_LIST);
export const CLOSEUP_CBT_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_CBT_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCBT: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_CBT_LIST[item]?.[1];
  return C ? <C /> : null;
};
