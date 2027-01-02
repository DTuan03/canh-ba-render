import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";
import { Cay, DuongXi, MauThuongNgan, Mua, Nui, Suong } from "./SceneryThuongNgan";

/* "Mẫu cho lá để cứu trẻ con, đem bán ba triệu một gói" (loạt người trong giới, Mẫu Thượng Ngàn; Lương Sơn, Hòa Bình, dựng).
 * Vườn sau nhà có BỤI LÁ (rào lưới thép, camera; lá xanh → vàng → đen; Mẫu hiện ngoài rào, lá bay theo như bướm),
 * mặt tiền nhà "phòng khám" hai tầng, phòng khám tầng hai, gian nhà gỗ, ngõ có cây ổi đầu ngõ, và các cận cảnh tay, lá.
 * Luật hình: ba lớp, ≥ 8 đồ vật, ánh sáng có nguồn, chuyển động nhỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GOLD = "#E3B23C";
const RED = "#B0201E";

/* quầng sáng xanh của Mẫu */
const GlowXanh: React.FC<{ x: number; y: number; r?: number; k?: number }> = ({ x, y, r = 420, k = 1 }) => {
  const f = useCurrentFrame();
  const fl = 1 + Math.sin(f / 20) * 0.05;
  const id = `llGx${Math.round(x)}${Math.round(y)}${Math.round(r)}`;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor="#D8FFD8" stopOpacity={0.7 * k} />
          <stop offset="30%" stopColor="#7AE0A0" stopOpacity={0.35 * k} />
          <stop offset="100%" stopColor="#2A8A5A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * fl} fill={`url(#${id})`} />
    </g>
  );
};

/* ---------- BỤI LÁ: cây thuốc lá bầu dục mọc thành bụi.
 * state: xanh · vang (vàng từ lõi ra) · den (héo đen, quăn) · tru (cành trụi, gần sáng) · giam (trâu giẫm nát) ---------- */
const BuiLa: React.FC<{ x: number; y: number; s?: number; state?: string; night?: boolean }> = ({ x, y, s = 1, state = "xanh", night }) => {
  const f = useCurrentFrame();
  const sway = state === "den" || state === "tru" ? 0 : Math.sin(f / 30) * 3;
  const stems = [-150, -100, -55, -15, 25, 70, 115, 160];
  const leaves = Array.from({ length: 64 }).map((_, i) => {
    const a = (i * 137.5) % 360;
    const rr = 40 + ((i * 53) % 150);
    return [Math.cos((a * Math.PI) / 180) * rr * 1.2, -170 - Math.sin((a * Math.PI) / 180) * rr * 0.75 - (i % 5) * 8, a, i] as const;
  });
  const leafColor = (i: number, lx: number, ly: number) => {
    if (state === "den") return i % 3 ? "#3A3026" : "#4E3E2C";
    if (state === "vang") {
      const core = Math.hypot(lx, ly + 170) < 110;
      return core ? (i % 2 ? "#C8A030" : "#A88A2A") : i % 3 ? "#7A9A3A" : "#B8A040";
    }
    return night ? (i % 2 ? "#1E3A26" : "#28482E") : i % 2 ? "#3E8A44" : "#5AA650";
  };
  const show = state === "tru" ? leaves.filter((l) => l[3] % 9 === 0) : state === "giam" ? [] : leaves;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={10} rx={230} ry={40} fill="#000" opacity={0.25} />
      {state === "giam" ? (
        <g>
          {stems.map((sx, i) => (
            <path key={i} d={`M${sx * 0.4} 0 L${sx * 0.6} -50 L${sx * 1.4} ${-20 + (i % 3) * 10}`} stroke="#5A4A2A" strokeWidth={8} fill="none" />
          ))}
          {Array.from({ length: 30 }).map((_, i) => (
            <ellipse key={i} cx={-220 + ((i * 71) % 440)} cy={-10 + ((i * 13) % 40)} rx={22} ry={9} transform={`rotate(${(i * 47) % 180} ${-220 + ((i * 71) % 440)} ${-10 + ((i * 13) % 40)})`} fill={i % 2 ? "#4A7A3A" : "#6A8A3A"} stroke={LINE} strokeWidth={2} />
          ))}
        </g>
      ) : (
        <g transform={`rotate(${sway * 0.3})`}>
          {stems.map((sx, i) => (
            <path key={i} d={`M${sx * 0.2} 0 Q${sx * 0.6} -120 ${sx} ${-240 - (i % 3) * 40}`} stroke={state === "den" ? "#3A2E22" : "#5A4A2A"} strokeWidth={7} fill="none" />
          ))}
          {show.map(([lx, ly, a, i]) => {
            const droop = state === "den" ? 70 : 0;
            const rx = state === "den" ? 16 : 26;
            return (
              <g key={i} transform={`translate(${lx + sway} ${ly}) rotate(${(a % 120) - 60 + droop})`}>
                <path d={`M0 0 Q${rx} ${-rx * 0.9} ${rx * 2.4} 0 Q${rx} ${rx * 0.9} 0 0Z`} fill={leafColor(i, lx, ly)} stroke={LINE} strokeWidth={2.5} />
                {state !== "den" && <path d={`M2 0 L${rx * 2.1} 0`} stroke="#000" strokeWidth={1.5} opacity={0.25} />}
              </g>
            );
          })}
        </g>
      )}
      {state === "den" &&
        Array.from({ length: 10 }).map((_, i) => {
          const t = ((f * 0.8 + i * 23) % 120) / 120;
          return <ellipse key={i} cx={-160 + i * 34 + Math.sin(f / 10 + i) * 10} cy={-260 + t * 270} rx={9} ry={4} fill="#1A1410" opacity={1 - t} />;
        })}
    </g>
  );
};

/* lá bay như bướm xanh, từ bụi lá về phía (tx, ty) */
const LaBay: React.FC<{ x0: number; y0: number; tx: number; ty: number; n?: number }> = ({ x0, y0, tx, ty, n = 26 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f * 0.9 + i * 17) % 150) / 150;
        const sx = x0 - 150 + ((i * 61) % 300);
        const sy = y0 - ((i * 37) % 200);
        const px = sx + (tx - sx) * t + Math.sin(t * 9 + i) * 40;
        const py = sy + (ty - sy) * t - Math.sin(t * Math.PI) * 160;
        const flap = Math.abs(Math.sin(f / 3 + i));
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${(i * 40) % 360})`} opacity={t < 0.1 ? t * 10 : 1 - t * 0.6}>
            <ellipse cx={-10 * flap} cy={0} rx={14 * flap + 3} ry={9} fill="#9AF0A8" stroke="#2A6A3A" strokeWidth={2} />
            <ellipse cx={10 * flap} cy={0} rx={14 * flap + 3} ry={9} fill="#7AE08A" stroke="#2A6A3A" strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};

/* Mẫu Thượng Ngàn quay lưng đi vào rừng (cùng hình tượng MauThuongNgan: áo xanh, miện vàng, dải lụa xanh) */
const MauLung: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 40], [0, 1], { extrapolateRight: "clamp" });
  const walk = interpolate(f, [0, 300], [0, -60], { extrapolateRight: "clamp" });
  const wave = Math.sin(f / 22) * 10;
  return (
    <g transform={`translate(${x} ${y + walk}) scale(${s * (1 - Math.min(f, 300) / 1500)})`} opacity={a}>
      <GlowXanh x={0} y={-500} r={520} k={0.9} />
      <path d={`M-150 0 Q-170 -300 -110 -560 Q0 -620 110 -560 Q170 -300 150 0 Q${wave} 30 -150 0Z`} fill="#3E9A5A" stroke={LINE} strokeWidth={5} />
      <path d={`M-150 -6 Q${wave} 24 150 -6`} stroke={GOLD} strokeWidth={10} fill="none" />
      {[-90, -30, 30, 90].map((dx, i) => (
        <path key={i} d={`M${dx} -520 Q${dx + wave * 0.5} -260 ${dx * 1.2} -20`} stroke="#2A7040" strokeWidth={4} fill="none" opacity={0.6} />
      ))}
      {/* dải lụa xanh từ miện rủ sau lưng */}
      {[-1, 1].map((k) => (
        <path key={k} d={`M${k * 78} -740 Q${k * 120 + wave} -440 ${k * 96 + wave * 1.6} -130 L${k * 62 + wave * 1.6} -136 Q${k * 84 + wave} -440 ${k * 54} -730Z`} fill="#6ACB84" opacity={0.9} stroke={LINE} strokeWidth={3} />
      ))}
      {/* tóc đen búi, miện vàng nhìn từ sau */}
      <path d="M-74 -740 Q-84 -640 -46 -590 L46 -590 Q84 -640 74 -740 Q0 -800 -74 -740Z" fill="#17120F" stroke={LINE} strokeWidth={4} />
      {[-44, -22, 0, 22, 44].map((dx) => <path key={dx} d={`M${dx} -750 Q${dx * 1.25} -670 ${dx * 0.7} -596`} stroke="#3A2E28" strokeWidth={4} fill="none" />)}
      {/* tóc buông xuống lưng, buộc dải vàng */}
      <path d="M-44 -596 Q-54 -470 -24 -350 Q0 -320 24 -350 Q54 -470 44 -596Z" fill="#17120F" stroke={LINE} strokeWidth={4} />
      <path d="M-18 -590 Q-24 -470 -8 -356 M18 -590 Q24 -470 8 -356" stroke="#3A2E28" strokeWidth={4} fill="none" />
      <rect x={-52} y={-604} width={104} height={20} rx={8} fill={GOLD} stroke={LINE} strokeWidth={3} />
      <path d="M-86 -760 Q0 -800 86 -760 L80 -800 Q0 -846 -80 -800Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
      <path d="M0 -930 Q-28 -880 -20 -834 Q0 -852 20 -834 Q28 -880 0 -930Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
      <path d="M-86 -780 Q-160 -820 -150 -750 Q-116 -770 -86 -762Z" fill={GOLD} stroke={LINE} strokeWidth={3} />
      <path d="M86 -780 Q160 -820 150 -750 Q116 -770 86 -762Z" fill={GOLD} stroke={LINE} strokeWidth={3} />
      {/* tay áo */}
      <path d="M-110 -540 Q-200 -380 -170 -260 L-130 -270 Q-140 -380 -90 -500Z" fill="#348A4E" stroke={LINE} strokeWidth={4} />
      <path d="M110 -540 Q200 -380 170 -260 L130 -270 Q140 -380 90 -500Z" fill="#348A4E" stroke={LINE} strokeWidth={4} />
    </g>
  );
};

/* rào lưới thép (khung chữ nhật phối cảnh). side: "back" vẽ cạnh sau, "front" cạnh trước + xích khóa */
const Rao: React.FC<{ side: "back" | "front"; night?: boolean }> = ({ side, night }) => {
  const post = night ? "#4A5058" : "#8A9098";
  const mesh = night ? "#6A7480" : "#B8C0C8";
  const L = 300, R = 790, YB = 1000, YF = 1440, HB = 300, HF = 420;
  const meshRect = (x0: number, x1: number, yTop0: number, yBot0: number, yTop1: number, yBot1: number, n: number) => (
    <g opacity={0.8}>
      {Array.from({ length: n + 1 }).map((_, i) => {
        const t = i / n;
        const xx = x0 + (x1 - x0) * t;
        const yt = yTop0 + (yTop1 - yTop0) * t;
        const yb = yBot0 + (yBot1 - yBot0) * t;
        return (
          <g key={i}>
            <line x1={xx} y1={yt} x2={Math.min(x1, xx + (x1 - x0) / n)} y2={yb} stroke={mesh} strokeWidth={2} />
            <line x1={xx} y1={yb} x2={Math.min(x1, xx + (x1 - x0) / n)} y2={yt} stroke={mesh} strokeWidth={2} />
          </g>
        );
      })}
      <line x1={x0} y1={yTop0} x2={x1} y2={yTop1} stroke={post} strokeWidth={6} />
      <line x1={x0} y1={yBot0} x2={x1} y2={yBot1} stroke={post} strokeWidth={5} />
    </g>
  );
  if (side === "back")
    return (
      <g>
        {meshRect(L + 60, R - 60, YB - HB, YB, YB - HB, YB, 14)}
        {meshRect(L, L + 60, YF - HF, YF, YB - HB, YB, 3)}
        {meshRect(R - 60, R, YB - HB, YB, YF - HF, YF, 3)}
        {[L + 60, R - 60].map((x) => <rect key={x} x={x - 6} y={YB - HB - 10} width={12} height={HB + 10} fill={post} stroke={LINE} strokeWidth={2} />)}
      </g>
    );
  return (
    <g>
      {meshRect(L, R, YF - HF, YF, YF - HF, YF, 18)}
      {[L, (L + R) / 2, R].map((x) => <rect key={x} x={x - 9} y={YF - HF - 14} width={18} height={HF + 14} fill={post} stroke={LINE} strokeWidth={3} />)}
      {/* xích và khóa ở cửa rào */}
      <g transform={`translate(${(L + R) / 2 + 20} ${YF - 200})`}>
        {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={i * 12} cy={i * 8} rx={9} ry={6} fill="none" stroke="#C8C8C8" strokeWidth={4} />)}
        <rect x={60} y={44} width={34} height={40} rx={6} fill="#C8A040" stroke={LINE} strokeWidth={3} />
        <path d="M66 46 Q77 22 88 46" stroke="#C8C8C8" strokeWidth={5} fill="none" />
      </g>
    </g>
  );
};

/* trâu (dắt đi, nhìn nghiêng) */
const Trau: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const step = Math.sin(f / 8) * 8;
  return (
    <g transform={`translate(${x + f * 0.3} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={170} ry={20} fill="#000" opacity={0.25} />
      {[-110, -70, 70, 110].map((dx, i) => <rect key={dx} x={dx - 12 + (i % 2 ? step : -step)} y={-110} width={24} height={110} fill="#3A3634" stroke={LINE} strokeWidth={3} />)}
      <ellipse cx={0} cy={-150} rx={160} ry={70} fill="#4A4442" stroke={LINE} strokeWidth={4} />
      <ellipse cx={170} cy={-170} rx={50} ry={40} fill="#4A4442" stroke={LINE} strokeWidth={4} />
      <path d="M150 -200 Q120 -260 180 -250 M190 -205 Q230 -260 250 -220" stroke="#D8D0C0" strokeWidth={9} fill="none" strokeLinecap="round" />
      <circle cx={186} cy={-176} r={4} fill="#000" />
      <path d="M-160 -160 Q-190 -120 -180 -90" stroke="#3A3634" strokeWidth={6} fill="none" />
      <path d="M210 -160 Q300 -140 340 -60" stroke="#8A6A3A" strokeWidth={3} fill="none" />
    </g>
  );
};

/* ---------- VƯỜN SAU NHÀ CÓ BỤI LÁ (chính giữa), tường sau nhà bên trái, đồi rừng phía sau.
 * (người quỳ trước bụi lá: kneel x≈0.28 y≈1820 size 520 · đứng cạnh rào: x≈0.18 y≈1760 · người canh ngồi ghế: sit x≈0.84 y≈1600)
 * variants: night · rain · dawn · goc (bụi lá chưa rào) · trau (trâu giẫm nát) · rao (rào lưới thép, camera, khóa xích)
 *           vang (lá vàng từ lõi) · den (bụi lá héo đen) · tru (cành trụi) · denpin (đèn pin lăn dưới đất)
 *           sang (quầng sáng xanh ngoài rào) · mau (Mẫu Thượng Ngàn hiện ngoài rào, mỗi tập một lần) · lung (Mẫu quay lưng vào rừng, lá bay theo như bướm) ---------- */
export const VuonLa: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const dawn = has("dawn");
  const rao = has("rao") || has("vang") || has("den") || has("tru") || has("mau") || has("lung") || has("sang");
  const state = has("den") ? "den" : has("tru") ? "tru" : has("vang") ? "vang" : has("trau") ? "giam" : "xanh";
  const sky = night ? ["#0A1218", "#1A2830"] : dawn ? ["#5A6A7A", "#C8BCA8"] : ["#A8C8D8", "#E8EADA"];
  const leafC = night ? ["#101C14", "#16241A"] : ["#3A6A44", "#4E7E4A"];
  const vision = has("sang") || has("mau") || has("lung");
  return (
    <g>
      <defs>
        <linearGradient id="vlSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#vlSky)" />
      <Nui y={720} c={night ? "#1A2226" : dawn ? "#6A7478" : "#7E9488"} o={0.7} seed={5} />
      {/* bìa rừng sau vườn */}
      {Array.from({ length: 11 }).map((_, i) => (
        <circle key={i} cx={i * 110 - 30} cy={860 + (i % 3) * 30} r={120} fill={leafC[i % 2]} />
      ))}
      <Cay x={960} y={1120} s={1.3} c={leafC[0]} c2={leafC[1]} dark={night} />
      {/* đất vườn */}
      <path d="M0 1040 Q540 1000 1080 1040 L1080 1920 L0 1920Z" fill={night ? "#1E1C16" : dawn ? "#6A6050" : "#8A7A54"} />
      {/* rào tre thấp cuối vườn */}
      {Array.from({ length: 24 }).map((_, i) => <line key={i} x1={260 + i * 34} y1={1050} x2={262 + i * 34} y2={960} stroke={night ? "#3A3424" : "#A08850"} strokeWidth={6} />)}
      <line x1={250} y1={990} x2={1080} y2={986} stroke={night ? "#3A3424" : "#A08850"} strokeWidth={6} />
      {/* tường sau nhà (trái), cửa sau, mái tôn */}
      <g>
        <rect x={-10} y={520} width={270} height={760} fill={night ? "#3A3630" : "#C8BCA0"} stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-10} y1={560 + i * 52} x2={260} y2={560 + i * 52} stroke="#000" strokeWidth={1.5} opacity={0.1} />)}
        <path d="M-20 500 L300 470 L300 520 L-20 540Z" fill={night ? "#3A4048" : "#8A949A"} stroke={LINE} strokeWidth={4} />
        <rect x={60} y={880} width={150} height={400} fill={night ? "#E8A04A" : "#3A2A1E"} stroke={LINE} strokeWidth={5} />
        {night && <rect x={70} y={890} width={130} height={380} fill="#FFD08A" opacity={0.5 + Math.sin(f / 5) * 0.05} />}
        {/* chum, cuốc, xô */}
        <path d="M200 1290 Q180 1180 220 1150 L300 1150 Q340 1180 320 1290Z" fill="#7A5A3A" stroke={LINE} strokeWidth={4} />
        <ellipse cx={260} cy={1150} rx={42} ry={10} fill="#2A1E16" />
        <line x1={30} y1={1290} x2={70} y2={980} stroke="#8A6A3A" strokeWidth={8} />
        <path d="M60 990 L100 960 L106 990Z" fill="#9A9A9A" stroke={LINE} strokeWidth={3} />
        <path d="M110 1300 L118 1220 L178 1220 L186 1300Z" fill="#2A7AC8" stroke={LINE} strokeWidth={3} />
        {/* dây phơi */}
        <path d="M250 760 Q520 800 860 760" stroke="#555" strokeWidth={3} fill="none" />
        {[380, 470, 640].map((x, i) => (
          <path key={x} d={`M${x} ${782 + (i === 1 ? 6 : 0)} l60 0 l${6 + Math.sin(f / 14 + i) * 4} 90 l-72 0Z`} fill={["#D85A4A", "#E8E0C8", "#4A6A9A"][i]} stroke={LINE} strokeWidth={3} opacity={night ? 0.5 : 1} />
        ))}
        <line x1={860} y1={760} x2={866} y2={1060} stroke="#6A5A3A" strokeWidth={8} />
      </g>
      {/* đống củi và luống rau phải */}
      <g transform="translate(900 1300)">
        {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-80 + (i % 4) * 40} y={-30 - Math.floor(i / 4) * 30} width={120} height={22} rx={10} fill="#7A5A36" stroke={LINE} strokeWidth={2} transform={`rotate(${(i % 3) * 4 - 4})`} />)}
      </g>
      {Array.from({ length: 3 }).map((_, r) => (
        <g key={r}>
          <path d={`M${720 + r * 30} ${1620 + r * 90} L1080 ${1600 + r * 90} L1080 ${1660 + r * 90} L${720 + r * 30} ${1680 + r * 90}Z`} fill={night ? "#2A2418" : "#6A5A3A"} />
          {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={760 + r * 30 + i * 56} cy={1630 + r * 90} r={18} fill={night ? "#1E3022" : "#5AA04A"} stroke={LINE} strokeWidth={2} />)}
        </g>
      ))}
      {/* vision sáng xanh ngoài rào */}
      {vision && !has("lung") && <GlowXanh x={880} y={1000} r={has("mau") ? 620 : 420} k={has("mau") ? 1 : 0.8} />}
      {has("lung") && <GlowXanh x={900} y={760} r={460} k={0.8} />}
      {/* rào sau */}
      {rao && <Rao side="back" night={night} />}
      {/* bụi lá */}
      <BuiLa x={545} y={1300} s={1.05} state={state} night={night} />
      {/* Mẫu ngoài rào (phải sau) */}
      {/* rào trước, camera, ghế canh */}
      {rao && <Rao side="front" night={night} />}
      {rao && (
        <g>
          <line x1={262} y1={720} x2={240} y2={720} stroke="#6A6A6A" strokeWidth={8} />
          <g transform="translate(330 720) scale(-1 1)">
            <rect x={-70} y={-24} width={90} height={44} rx={8} fill="#E8E8E8" stroke={LINE} strokeWidth={3} />
            <rect x={-86} y={-14} width={20} height={24} fill="#2A2A2A" />
            <circle cx={8} cy={-8} r={5} fill="#FF3030" opacity={Math.floor(f / 15) % 2 ? 1 : 0.2} />
          </g>
          {!night && !dawn && (
            <g transform="translate(900 1560)">
              <path d="M-50 0 L-40 -70 L40 -70 L50 0" stroke="#C83030" strokeWidth={8} fill="none" />
              <rect x={-48} y={-82} width={96} height={16} fill="#D83A3A" stroke={LINE} strokeWidth={2} />
            </g>
          )}
        </g>
      )}
      {has("mau") && <MauThuongNgan x={850} y={1380} s={0.58} />}
      {has("lung") && <MauLung x={880} y={1150} s={0.52} />}
      {has("lung") && <LaBay x0={545} y0={1140} tx={880} ty={640} />}
      {has("trau") && <Trau x={760} y={1500} s={0.9} />}
      {has("denpin") && (
        <g transform="translate(250 1840) rotate(-20)">
          <path d="M40 0 L700 -200 L700 120Z" fill="#FFF4C0" opacity={0.18} />
          <rect x={-60} y={-18} width={100} height={36} rx={8} fill="#2A2A2A" stroke={LINE} strokeWidth={3} />
          <rect x={36} y={-24} width={18} height={48} fill="#9A9A9A" />
        </g>
      )}
      {night && !vision && <Glow x={135} y={1080} r={420} k={0.7} />}
      {has("denpin") && <Glow x={560} y={1420} r={520} k={0.75} />}
      {/* tiền cảnh */}
      <DuongXi x={30} y={1960} s={1.1} c={night ? "#14261A" : "#3A6A3A"} />
      <DuongXi x={1060} y={1960} s={0.9} flip c={night ? "#14261A" : "#3A6A3A"} />
      {has("rain") && <Mua k={1} n={80} />}
      {night && <rect width={W} height={H} fill="#06101A" opacity={vision ? 0.08 : 0.14} />}
      {dawn && <Suong y0={900} y1={1400} k={0.8} />}
    </g>
  );
};

/* ---------- MẶT TIỀN NHÀ "PHÒNG KHÁM" HAI TẦNG: biển đỏ "LỘC MẪU THƯỢNG NGÀN", cổng sắt, tầng hai rèm xanh
 * (người đứng trước cổng: y≈1760 · trong cổng: x≈0.5 y≈1640 size 460)
 * variants: hang (rạng sáng, hàng người bế con xếp từ cổng ra đường, đèn pin) · mua (đêm mưa, bóng đàn bà sau rèm tầng hai)
 *           thao (biển bị tháo nằm dưới đất) · day ---------- */
export const NhaKham: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const mua = has("mua");
  const hang = has("hang");
  const dark = mua || hang;
  const sky = mua ? ["#080E16", "#18222C"] : hang ? ["#141C34", "#4A4A64"] : ["#A8C4D8", "#E8E4D4"];
  const led = Math.floor(f / 8) % 2;
  return (
    <g>
      <defs>
        <linearGradient id="nkSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#nkSky)" />
      <Nui y={640} c={dark ? "#1A2028" : "#8A9A90"} o={0.7} seed={3} />
      {/* nhà bên trái, cột điện, dây */}
      <rect x={-20} y={900} width={200} height={640} fill={dark ? "#2A2A30" : "#D8C8A8"} stroke={LINE} strokeWidth={4} />
      <path d="M-30 900 L100 820 L200 900Z" fill={dark ? "#3A2E2A" : "#A0584A"} stroke={LINE} strokeWidth={4} />
      <line x1={960} y1={1640} x2={960} y2={520} stroke="#5A5A5A" strokeWidth={14} />
      <path d="M0 600 Q480 680 960 560 Q1020 560 1080 600" stroke="#222" strokeWidth={3} fill="none" />
      {/* nhà hai tầng */}
      <g>
        <rect x={220} y={560} width={640} height={980} fill={dark ? "#3A4A44" : "#E8E0C8"} stroke={LINE} strokeWidth={6} />
        <path d="M200 570 L540 430 L880 570Z" fill={dark ? "#4A2A24" : "#B8402E"} stroke={LINE} strokeWidth={6} />
        {/* tầng hai: ban công, hai cửa sổ rèm xanh */}
        {[300, 600].map((x, i) => (
          <g key={x}>
            <rect x={x} y={640} width={180} height={240} fill={mua && i === 1 ? "#F0B860" : dark ? "#1A2228" : "#9AC0D0"} stroke={LINE} strokeWidth={5} />
            <path d={`M${x} 640 Q${x + 40} 760 ${x + 30} 880 L${x} 880Z`} fill="#3E8A5A" stroke={LINE} strokeWidth={3} />
            <path d={`M${x + 180} 640 Q${x + 140} 760 ${x + 150} 880 L${x + 180} 880Z`} fill="#3E8A5A" stroke={LINE} strokeWidth={3} />
            {mua && i === 1 && (
              <g opacity={0.85}>
                <ellipse cx={x + 90} cy={720} rx={28} ry={34} fill="#2A1A14" />
                <path d={`M${x + 50} 880 Q${x + 50} 770 ${x + 90} 756 Q${x + 130} 770 ${x + 130} 880Z`} fill="#2A1A14" />
              </g>
            )}
          </g>
        ))}
        <rect x={240} y={880} width={600} height={20} fill="#9A9AA0" stroke={LINE} strokeWidth={3} />
        {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={250 + i * 38} y1={900} x2={250 + i * 38} y2={950} stroke="#9A9AA0" strokeWidth={5} />)}
        {/* cục nóng điều hòa */}
        <rect x={720} y={900} width={110} height={70} fill="#E8E8E8" stroke={LINE} strokeWidth={3} />
        <circle cx={760} cy={935} r={24} fill="none" stroke="#888" strokeWidth={4} />
        {/* biển đỏ */}
        {!has("thao") ? (
          <g>
            <rect x={240} y={980} width={600} height={120} fill={RED} stroke={GOLD} strokeWidth={6} />
            <text x={540} y={1058} textAnchor="middle" fontSize={46} fontWeight={900} fill="#FFD860" textLength={540} lengthAdjust="spacingAndGlyphs" fontFamily="Be Vietnam Pro, sans-serif">LỘC MẪU THƯỢNG NGÀN</text>
            {Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={250 + i * 30.5} cy={984} r={5} fill={(i + led) % 2 ? "#FF4040" : "#40FF60"} opacity={dark ? 1 : 0.6} />)}
          </g>
        ) : (
          <rect x={240} y={980} width={600} height={120} fill={dark ? "#4A5A54" : "#F4EEDC"} stroke="#9A9080" strokeWidth={3} strokeDasharray="12 8" />
        )}
        {/* tầng một: cửa kéo, bảng nhỏ */}
        <rect x={290} y={1140} width={500} height={400} fill={mua ? "#5A4A30" : dark ? "#2A2A2A" : "#7A7A80"} stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={290} y1={1160 + i * 28} x2={790} y2={1160 + i * 28} stroke="#000" strokeWidth={2} opacity={0.3} />)}
        <rect x={240} y={1180} width={40} height={140} fill="#FFFFFF" stroke={LINE} strokeWidth={2} />
        <text x={260} y={1260} textAnchor="middle" fontSize={16} fontWeight={800} fill={RED} fontFamily="Be Vietnam Pro, sans-serif" transform="rotate(-90 260 1250)">KHÁM THEO LỊCH</text>
      </g>
      {/* cổng sắt, tường rào thấp */}
      <rect x={0} y={1540} width={1080} height={110} fill={dark ? "#2E2E30" : "#C8C0B0"} stroke={LINE} strokeWidth={4} />
      <g>
        <rect x={380} y={1440} width={320} height={210} fill="none" stroke="#2A2A2A" strokeWidth={8} />
        {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={390 + i * 30} y1={1446} x2={390 + i * 30} y2={1646} stroke="#3A3A3A" strokeWidth={6} />)}
        <circle cx={380} cy={1420} r={18} fill={dark ? "#FFE8A0" : "#E8E8E8"} stroke={LINE} strokeWidth={3} />
      </g>
      {dark && <Glow x={380} y={1420} r={380} k={0.9} />}
      {/* xe máy dựng phải */}
      {[760, 860].map((x, i) => (
        <g key={x} transform={`translate(${x} 1620)`}>
          <circle cx={-40} cy={0} r={26} fill="#1A1A1A" stroke={LINE} strokeWidth={3} />
          <circle cx={50} cy={0} r={26} fill="#1A1A1A" stroke={LINE} strokeWidth={3} />
          <path d="M-40 0 L-10 -50 L40 -50 L50 0" fill={["#B83030", "#2A4A8A"][i]} stroke={LINE} strokeWidth={3} />
          <path d="M40 -50 L56 -86" stroke="#222" strokeWidth={5} />
        </g>
      ))}
      {/* đường */}
      <rect x={0} y={1650} width={1080} height={270} fill={dark ? "#24262A" : "#7A7468"} />
      {mua && Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={120 + i * 170} cy={1760 + (i % 2) * 60} rx={70} ry={12} fill="#6A7A8A" opacity={0.4 + Math.sin(f / 8 + i) * 0.1} />)}
      {/* hàng người xếp hàng (bóng), đèn pin */}
      {hang && (
        <g>
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 420 + i * 70 - (i > 6 ? 0 : 0);
            const y = 1700 + (i % 2) * 14 + (i > 6 ? 60 : 0);
            const xx = i > 6 ? 1080 - (i - 7) * 90 : x;
            return (
              <g key={i} transform={`translate(${xx} ${y}) scale(${i > 6 ? 1.15 : 0.95})`}>
                <ellipse cx={0} cy={-150} rx={22} ry={26} fill="#121418" />
                <path d="M-36 0 L-30 -120 Q0 -136 30 -120 L36 0Z" fill="#161A20" />
                {i % 2 === 0 && <ellipse cx={14} cy={-96} rx={22} ry={18} fill="#1E2228" />}
                {i % 3 === 0 && <circle cx={-30} cy={-80} r={6} fill="#FFF2B0" opacity={0.6 + Math.sin(f / 6 + i) * 0.3} />}
              </g>
            );
          })}
        </g>
      )}
      {has("thao") && (
        <g transform="translate(560 1760) rotate(-8)">
          <rect x={-300} y={-60} width={600} height={120} fill={RED} stroke={GOLD} strokeWidth={6} />
          <text x={0} y={18} textAnchor="middle" fontSize={46} fontWeight={900} fill="#FFD860" textLength={540} lengthAdjust="spacingAndGlyphs" fontFamily="Be Vietnam Pro, sans-serif">LỘC MẪU THƯỢNG NGÀN</text>
          <path d="M-120 -60 L-60 60 M180 -60 L140 60" stroke="#2A1A14" strokeWidth={5} />
        </g>
      )}
      {mua && <Mua k={1.1} n={90} />}
      {dark && <rect width={W} height={H} fill="#060A14" opacity={0.25} />}
    </g>
  );
};

/* ---------- PHÒNG KHÁM TẦNG HAI: tường sơn xanh, ban thờ Mẫu trên cao, GHẾ GỖ CHẠM giữa, bàn túi gấm đỏ (trái), tủ kính / giường gỗ (phải)
 * (người ngồi ghế chạm: sit x≈0.5 y≈1500 size 520 · khách quỳ: kneel back x≈0.3 y≈1840 · trẻ nằm giường (giuong): lie x≈0.78 y≈1520 size 380)
 * variants: night (đêm, đèn vàng) · giuong (giường gỗ phải thay tủ kính) · tien (xấp tiền dày trên bàn) ---------- */
export const PhongKham: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const wall = night ? "#2A443A" : "#5E9474";
  return (
    <g>
      <rect width={W} height={H} fill={wall} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={0} y={i * 140} width={W} height={2} fill="#000" opacity={0.05} />)}
      {/* sàn gạch men */}
      <path d="M0 1380 L1080 1380 L1080 1920 L0 1920Z" fill={night ? "#5A5246" : "#D8CCB4"} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={540 + (i - 4) * 70} y1={1380} x2={540 + (i - 4) * 260} y2={1920} stroke="#000" strokeWidth={2} opacity={0.12} />)}
      {[1450, 1560, 1720].map((y) => <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#000" strokeWidth={2} opacity={0.12} />)}
      <rect x={0} y={1360} width={1080} height={24} fill={night ? "#1E2E28" : "#3E6A52"} />
      {/* cửa sổ trái, rèm */}
      <rect x={40} y={460} width={220} height={360} fill={night ? "#0E1620" : "#C8E0E8"} stroke={LINE} strokeWidth={5} />
      <path d="M40 460 Q90 640 70 820 L40 820Z M260 460 Q210 640 230 820 L260 820Z" fill="#A82A2A" stroke={LINE} strokeWidth={3} />
      {/* điều hòa, đồng hồ */}
      <rect x={300} y={300} width={240} height={70} rx={10} fill="#F2F2F2" stroke={LINE} strokeWidth={3} />
      <circle cx={880} cy={340} r={46} fill="#F4F0E4" stroke={LINE} strokeWidth={4} />
      <line x1={880} y1={340} x2={880} y2={308} stroke={LINE} strokeWidth={4} />
      <line x1={880} y1={340} x2={880 + Math.cos(f / 30) * 30} y2={340 + Math.sin(f / 30) * 30} stroke={RED} strokeWidth={3} />
      {/* ban thờ Mẫu trên cao, vải đỏ */}
      <g transform="translate(540 760)">
        <rect x={-200} y={60} width={400} height={40} fill="#6A3A1E" stroke={LINE} strokeWidth={4} />
        <path d="M-200 100 L200 100 L180 200 L-180 200Z" fill={RED} stroke={LINE} strokeWidth={3} />
        <text x={0} y={170} textAnchor="middle" fontSize={40} fontWeight={800} fill={GOLD} fontFamily="Be Vietnam Pro, sans-serif">PHÚC</text>
        {/* tượng Mẫu nhỏ áo xanh */}
        <path d="M-50 60 Q-56 -40 0 -70 Q56 -40 50 60Z" fill="#3E9A5A" stroke={LINE} strokeWidth={3} />
        <circle cx={0} cy={-92} r={26} fill="#F2D0B0" stroke={LINE} strokeWidth={3} />
        <path d="M-30 -110 Q0 -136 30 -110 L26 -124 Q0 -150 -26 -124Z" fill={GOLD} stroke={LINE} strokeWidth={2} />
        <path d="M-120 60 Q-116 20 -90 16 Q-64 20 -60 60Z" fill="#E8E0CC" stroke={LINE} strokeWidth={3} />
        {[-100, -90, -80].map((x, k) => <line key={x} x1={x} y1={18} x2={x} y2={-40} stroke="#B03A2A" strokeWidth={3} />)}
        <circle cx={140} cy={30} r={30} fill="#E85A2A" stroke={LINE} strokeWidth={3} />
        <circle cx={120} cy={40} r={24} fill="#F0B030" stroke={LINE} strokeWidth={3} />
        <rect x={-200} y={-170} width={400} height={20} fill={Math.floor(f / 10) % 2 ? "#FF3A3A" : "#FF8A3A"} opacity={0.8} />
      </g>
      <GlowXanh x={540} y={700} r={260} k={night ? 0.5 : 0.25} />
      {/* bảng giá trên tường phải */}
      <g transform="translate(780 560)">
        <rect x={0} y={0} width={240} height={300} fill="#F8F2E0" stroke={GOLD} strokeWidth={6} />
        <text x={120} y={50} textAnchor="middle" fontSize={26} fontWeight={900} fill={RED} fontFamily="Be Vietnam Pro, sans-serif">BẢNG LỄ</text>
        <text x={20} y={120} fontSize={22} fontWeight={700} fill="#2A2A2A" fontFamily="Be Vietnam Pro, sans-serif">Lộc gói</text>
        <text x={220} y={160} textAnchor="end" fontSize={24} fontWeight={900} fill={RED} fontFamily="Be Vietnam Pro, sans-serif">3.000.000</text>
        <text x={20} y={210} fontSize={22} fontWeight={700} fill="#2A2A2A" fontFamily="Be Vietnam Pro, sans-serif">Giải vong</text>
        <text x={220} y={250} textAnchor="end" fontSize={24} fontWeight={900} fill={RED} fontFamily="Be Vietnam Pro, sans-serif">10.000.000</text>
      </g>
      {/* ghế gỗ chạm giữa */}
      <g transform="translate(540 1500)">
        <path d="M-180 -40 L-170 -440 Q0 -520 170 -440 L180 -40Z" fill="#6A3A1E" stroke={LINE} strokeWidth={6} />
        <path d="M-130 -100 L-124 -400 Q0 -460 124 -400 L130 -100Z" fill="#8A4E28" stroke={LINE} strokeWidth={3} />
        <circle cx={0} cy={-300} r={60} fill="none" stroke={GOLD} strokeWidth={6} />
        <path d="M-40 -300 Q0 -360 40 -300 Q0 -240 -40 -300Z" fill={GOLD} opacity={0.8} />
        <rect x={-220} y={-60} width={440} height={50} fill="#5A3018" stroke={LINE} strokeWidth={5} />
        <rect x={-230} y={-200} width={40} height={180} fill="#6A3A1E" stroke={LINE} strokeWidth={4} />
        <rect x={190} y={-200} width={40} height={180} fill="#6A3A1E" stroke={LINE} strokeWidth={4} />
      </g>
      {/* bàn trái: túi gấm đỏ, tiền */}
      <g transform="translate(200 1460)">
        <rect x={-180} y={0} width={340} height={30} fill="#7A4626" stroke={LINE} strokeWidth={4} />
        <rect x={-160} y={30} width={24} height={200} fill="#6A3A1E" />
        <rect x={116} y={30} width={24} height={200} fill="#6A3A1E" />
        {Array.from({ length: 7 }).map((_, i) => (
          <g key={i} transform={`translate(${-140 + (i % 4) * 66} ${-40 - Math.floor(i / 4) * 50})`}>
            <path d="M0 40 L6 0 L50 0 L56 40Z" fill={RED} stroke={LINE} strokeWidth={3} />
            <path d="M10 2 Q28 -16 46 2" stroke={GOLD} strokeWidth={4} fill="none" />
            <circle cx={28} cy={22} r={7} fill={GOLD} />
          </g>
        ))}
        {has("tien") && (
          <g transform="translate(60 -30)">
            {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={0} y={-i * 8} width={110} height={50} fill="#4AA8C8" stroke={LINE} strokeWidth={2} />)}
            <rect x={44} y={-40} width={20} height={58} fill="#E8E0C8" />
          </g>
        )}
      </g>
      {/* phải: tủ kính túi gấm hoặc giường gỗ */}
      {has("giuong") ? (
        <g transform="translate(840 1560)">
          <rect x={-220} y={-40} width={440} height={60} fill="#7A4626" stroke={LINE} strokeWidth={5} />
          <rect x={-220} y={-160} width={40} height={180} fill="#6A3A1E" stroke={LINE} strokeWidth={4} />
          <rect x={-210} y={20} width={24} height={120} fill="#6A3A1E" />
          <rect x={186} y={20} width={24} height={120} fill="#6A3A1E" />
          <rect x={-200} y={-60} width={400} height={24} fill="#E8E0D0" stroke={LINE} strokeWidth={2} />
          <ellipse cx={-150} cy={-70} rx={50} ry={20} fill="#F2EEE4" stroke={LINE} strokeWidth={2} />
        </g>
      ) : (
        <g transform="translate(900 1100)">
          <rect x={-140} y={0} width={280} height={280} fill="#9AB8C0" opacity={0.5} stroke={LINE} strokeWidth={5} />
          {[60, 140, 220].map((y) => <line key={y} x1={-140} y1={y} x2={140} y2={y} stroke="#6A4A2A" strokeWidth={5} />)}
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-120 + (i % 4) * 64} ${50 + Math.floor(i / 4) * 80} l4 -36 l36 0 l4 36Z`} fill={RED} stroke={LINE} strokeWidth={2} />)}
        </g>
      )}
      {/* camera góc trần */}
      <g transform="translate(1040 220)">
        <rect x={-70} y={-16} width={70} height={32} rx={6} fill="#F0F0F0" stroke={LINE} strokeWidth={3} />
        <circle cx={-60} cy={0} r={6} fill="#FF3030" opacity={Math.floor(f / 15) % 2 ? 1 : 0.2} />
      </g>
      {/* đèn trần */}
      <ellipse cx={540} cy={180} rx={120} ry={24} fill="#FFF2C8" stroke={LINE} strokeWidth={3} />
      {night ? <Glow x={540} y={500} r={900} k={0.8} /> : <Glow x={540} y={300} r={700} k={0.35} />}
      {night && <rect width={W} height={H} fill="#100A06" opacity={0.25} />}
    </g>
  );
};

/* ---------- GIAN NHÀ GỖ (mười năm trước): vách ván, cột gỗ, đèn dầu, chõng, chiếu; cửa phải nhìn ra sân
 * (ngồi chiếu: sit x≈0.4 y≈1640 size 520 · đứng: y≈1720 · ngồi hiên trước cửa: sit x≈0.8 y≈1660)
 * variants: night (đêm, đèn dầu) · lu (đêm lũ: mưa trắng xóa ngoài cửa, nước tràn bậc) · hien (ban ngày, rổ lá trên chiếu, nải chuối) ---------- */
export const NhaGo: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const lu = has("lu");
  const night = has("night") || lu;
  const fl = 0.85 + Math.sin(f / 3) * 0.08 + Math.sin(f / 7) * 0.05;
  const wood = night ? "#4A3420" : "#9A7448";
  return (
    <g>
      <rect width={W} height={H} fill={wood} />
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={i * 50} y={0} width={4} height={1400} fill="#000" opacity={0.18} />)}
      {/* xà, mái */}
      <rect x={0} y={260} width={W} height={50} fill="#3A2614" stroke={LINE} strokeWidth={4} />
      {/* cửa phải nhìn ra ngoài */}
      <g>
        <rect x={700} y={520} width={320} height={880} fill={lu ? "#1A2632" : night ? "#0C1418" : "#B8D8A8"} stroke={LINE} strokeWidth={6} />
        {!night && (
          <g>
            <circle cx={800} cy={760} r={110} fill="#4E8A44" />
            <circle cx={940} cy={720} r={120} fill="#3E7A3E" />
            <rect x={700} y={1000} width={320} height={400} fill="#A89060" />
          </g>
        )}
        {lu && (
          <g>
            <rect x={700} y={1180} width={320} height={220} fill="#5A4A30" />
            {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${700 + ((f * 3 + i * 60) % 320)} ${1220 + i * 30} q30 -10 60 0`} stroke="#9A8A6A" strokeWidth={4} fill="none" />)}
            {Array.from({ length: 30 }).map((_, i) => {
              const y = ((i * 131 + f * 40) % 900) + 520;
              const x = 700 + ((i * 53) % 320);
              return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 60} stroke="#C8D6DE" strokeWidth={3} opacity={0.6} />;
            })}
          </g>
        )}
        <rect x={680} y={500} width={30} height={920} fill="#3A2614" stroke={LINE} strokeWidth={4} />
      </g>
      {/* cột gỗ giữa */}
      <rect x={300} y={300} width={50} height={1150} fill="#5A3A20" stroke={LINE} strokeWidth={4} />
      {/* kệ: bát hương nhỏ, lịch, nón treo, gùi */}
      <rect x={60} y={560} width={200} height={20} fill="#3A2614" />
      <path d="M120 560 Q122 520 160 516 Q198 520 200 560Z" fill="#E8E0CC" stroke={LINE} strokeWidth={3} />
      <rect x={420} y={460} width={120} height={160} fill="#F4EEDC" stroke={LINE} strokeWidth={3} />
      <rect x={420} y={460} width={120} height={40} fill={RED} />
      <text x={480} y={580} textAnchor="middle" fontSize={56} fontWeight={800} fill="#2A2A2A" fontFamily="Be Vietnam Pro, sans-serif">15</text>
      <path d="M560 720 L640 720 L600 640Z" fill="#E0C88A" stroke={LINE} strokeWidth={3} />
      <path d="M80 760 L180 760 L166 900 L94 900Z" fill="#8A6A3A" stroke={LINE} strokeWidth={3} />
      {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={84 + i * 2} y1={790 + i * 30} x2={176 - i * 2} y2={790 + i * 30} stroke="#5A4426" strokeWidth={3} />)}
      {/* sàn, chiếu */}
      <path d="M0 1400 L1080 1400 L1080 1920 L0 1920Z" fill={night ? "#3A2A1A" : "#7A5A36"} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1420 + i * 64} x2={1080} y2={1420 + i * 64} stroke="#000" strokeWidth={2} opacity={0.15} />)}
      <path d="M140 1560 L700 1560 L760 1800 L80 1800Z" fill={night ? "#8A7A4A" : "#D8C890"} stroke={LINE} strokeWidth={3} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={140 + i * 56} y1={1560} x2={80 + i * 68} y2={1800} stroke="#9A8A5A" strokeWidth={2} />)}
      {/* chõng, mâm ấm chén, phích */}
      <g transform="translate(140 1440)">
        <rect x={-100} y={0} width={220} height={24} fill="#A08850" stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-6} rx={80} ry={14} fill="#B8B8B8" stroke={LINE} strokeWidth={2} />
        <path d="M-30 -10 Q-30 -50 0 -54 Q30 -50 30 -10Z" fill="#E8E0CC" stroke={LINE} strokeWidth={2} />
        <rect x={60} y={-100} width={36} height={96} rx={8} fill="#D84A3A" stroke={LINE} strokeWidth={2} />
      </g>
      {/* bao tải ngô góc */}
      <path d="M560 1420 Q540 1300 580 1280 L660 1280 Q690 1300 670 1420Z" fill="#C8B888" stroke={LINE} strokeWidth={3} />
      {/* đèn dầu */}
      <g transform="translate(560 1560)">
        <path d="M-20 0 L-24 -40 Q0 -54 24 -40 L20 0Z" fill="#C8B070" stroke={LINE} strokeWidth={2} />
        <path d="M-12 -40 Q-16 -90 0 -104 Q16 -90 12 -40Z" fill="#F4F4F0" opacity={0.6} stroke={LINE} strokeWidth={2} />
        {night && <path d={`M-6 -60 Q0 ${-60 - 30 * fl} 6 -60Z`} fill="#FFD060" />}
      </g>
      {has("hien") && (
        <g>
          <ellipse cx={420} cy={1690} rx={90} ry={30} fill="#B89A58" stroke={LINE} strokeWidth={3} />
          {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={360 + (i % 6) * 24} cy={1680 - Math.floor(i / 6) * 12} rx={16} ry={7} fill={i % 2 ? "#4E9A4A" : "#3E8A44"} stroke={LINE} strokeWidth={1.5} />)}
          <path d="M620 1700 Q660 1650 700 1660 Q680 1690 640 1710Z" fill="#E8C840" stroke={LINE} strokeWidth={3} />
          <path d="M630 1710 Q676 1676 716 1690 Q690 1720 650 1724Z" fill="#E0BC30" stroke={LINE} strokeWidth={3} />
        </g>
      )}
      {night && <Glow x={560} y={1500} r={700} k={fl} />}
      {night && <rect width={W} height={H} fill="#0A0806" opacity={0.25} />}
      {!night && <rect width={W} height={H} fill="#FFF2D0" opacity={0.06} />}
    </g>
  );
};

/* ---------- NGÕ ĐẤT ven đồi: nhà gỗ trái, CÂY ỔI GIÀ đầu ngõ (phải trước), đồi rừng sau, cột điện
 * (người đứng ngõ: y≈1740 · dưới gốc ổi: x≈0.72 y≈1760)
 * variants: night · ngap (đêm lũ: nước đục chảy xiết ngập ngõ, cầu tràn chìm xa, mưa) · dom (đêm, đốm sáng xanh nhỏ trên đồi)
 *           xe (rạng sáng, xe khách đỗ đầu ngõ) ---------- */
export const NgoNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ngap = has("ngap");
  const night = has("night") || ngap || has("dom");
  const dawn = has("xe");
  const sky = night ? ["#08101A", "#1A2632"] : dawn ? ["#6A7A8E", "#E0CCAA"] : ["#A8C8D8", "#ECE8D8"];
  const leafC = night ? ["#101C14", "#16241A"] : ["#3A6A44", "#4E7E4A"];
  return (
    <g>
      <defs>
        <linearGradient id="nnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#nnSky)" />
      <Nui y={700} c={night ? "#18202A" : "#7E9488"} o={0.75} seed={9} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={i * 120} cy={860 + (i % 3) * 26} r={110} fill={leafC[i % 2]} />)}
      {has("dom") && (
        <g>
          <GlowXanh x={700} y={760} r={70} k={1} />
          <circle cx={700} cy={760} r={6} fill="#C8FFD0" />
        </g>
      )}
      {/* đất */}
      <path d="M0 1060 L1080 1040 L1080 1920 L0 1920Z" fill={night ? "#1E1C16" : "#8A7A54"} />
      {/* ngõ chạy vào giữa */}
      <path d="M380 1060 L620 1060 L900 1920 L120 1920Z" fill={night ? "#2A261E" : "#B8A47A"} />
      {/* nhà gỗ trái */}
      <g>
        <rect x={-20} y={820} width={300} height={420} fill={night ? "#3A2A1C" : "#9A7448"} stroke={LINE} strokeWidth={5} />
        <path d="M-40 830 L130 700 L310 830Z" fill={night ? "#2A2620" : "#6A6A60"} stroke={LINE} strokeWidth={5} />
        <rect x={140} y={980} width={100} height={260} fill={night ? "#E8A04A" : "#3A2A1E"} stroke={LINE} strokeWidth={4} />
        {night && <Glow x={190} y={1080} r={360} k={0.8} />}
      </g>
      {/* rào tre hai bên ngõ */}
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={300 + i * 8} y1={1240 - i * 18} x2={302 + i * 8} y2={1160 - i * 18} stroke={night ? "#3A3424" : "#A08850"} strokeWidth={6} />)}
      {/* cột điện */}
      <line x1={640} y1={1100} x2={640} y2={640} stroke="#5A5A5A" strokeWidth={10} />
      <path d="M0 700 Q320 760 640 660 Q860 600 1080 660" stroke="#222" strokeWidth={3} fill="none" />
      {/* cầu tràn xa (khi ngập) */}
      {ngap && (
        <g>
          <rect x={420} y={1080} width={200} height={20} fill="#6A6A62" />
          <path d="M0 1120 Q540 1080 1080 1120 L1080 1920 L0 1920Z" fill="#5A4A30" opacity={0.95} />
          {Array.from({ length: 18 }).map((_, i) => (
            <path key={i} d={`M${((f * 6 + i * 130) % 1300) - 100} ${1180 + i * 40} q40 -14 80 0 q40 14 80 0`} stroke="#9A8A64" strokeWidth={5} fill="none" opacity={0.7} />
          ))}
          {[[200, 1500], [760, 1700], [480, 1300]].map(([x, y], i) => <path key={i} d={`M${x + ((f * 4) % 300)} ${y} l60 -10 l20 14 l-70 8Z`} fill="#3A2A1A" />)}
        </g>
      )}
      {/* xe khách đầu ngõ */}
      {dawn && (
        <g transform="translate(560 1300)">
          <rect x={-300} y={-260} width={600} height={240} rx={30} fill="#E8E0C8" stroke={LINE} strokeWidth={5} />
          <rect x={-300} y={-100} width={600} height={30} fill="#2A6AA8" />
          {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-270 + i * 90} y={-230} width={76} height={90} fill="#5A6A7A" stroke={LINE} strokeWidth={3} />)}
          {[-190, 190].map((x) => <circle key={x} cx={x} cy={-10} r={40} fill="#1A1A1A" stroke={LINE} strokeWidth={4} />)}
          <path d={`M300 -60 q${30 + Math.sin(f / 10) * 10} -10 60 -40`} stroke="#AAA" strokeWidth={10} fill="none" opacity={0.4} />
        </g>
      )}
      {/* CÂY ỔI GIÀ đầu ngõ (phải trước): thân vỏ loang, tán lá tròn */}
      <g transform="translate(900 1820)">
        <path d="M-40 0 Q-60 -200 -20 -360 Q-60 -480 -140 -560 M-20 -360 Q40 -480 120 -560" stroke={night ? "#2A2620" : "#9A8060"} strokeWidth={60} fill="none" strokeLinecap="round" />
        {[[-40, -120], [10, -260], [-30, -330]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={22} ry={12} fill={night ? "#3A342A" : "#C8B08A"} />)}
        {Array.from({ length: 40 }).map((_, i) => {
          const a = (i * 137.5 * Math.PI) / 180;
          const r = 60 + ((i * 41) % 220);
          return (
            <ellipse key={i} cx={Math.cos(a) * r * 1.2 - 10 + Math.sin(f / 30 + i) * 3} cy={-620 + Math.sin(a) * r * 0.55} rx={34} ry={22} transform={`rotate(${(i * 33) % 180} ${Math.cos(a) * r * 1.2 - 10} ${-620 + Math.sin(a) * r * 0.55})`} fill={night ? (i % 2 ? "#14261A" : "#1A2E1E") : i % 2 ? "#4E8A44" : "#5E9A4E"} stroke={LINE} strokeWidth={2} />
          );
        })}
      </g>
      <DuongXi x={40} y={1960} s={1.0} c={night ? "#14261A" : "#3A6A3A"} />
      {(ngap || has("rain")) && <Mua k={1.1} n={90} />}
      {night && <rect width={W} height={H} fill="#06101A" opacity={0.12} />}
      {dawn && <Suong y0={900} y1={1300} k={0.7} />}
    </g>
  );
};

/* ---------- NHÀ CHỜ XE ĐẦU DỐC (Lương Sơn, dựng): trạm chờ mái ngói ven quốc lộ, đường nhựa đổ dốc xuống thung lũng, cột cây số
 * (đứng trước nhà chờ y≈1760 · ngồi ghế: sit x≈0.5 y≈1560 · bà cụ và gánh lá vẽ sẵn trong góc phải x≈0.84)
 * variants: nang (trưa nắng gắt, hơi nóng) · xe (xe khách cũ dừng bên trái, cửa mở, phụ xe) · bui (xe vừa đi, bụi) · ba (bà cụ áo xanh ngồi ngược nắng cạnh gánh lá)
 *           nhanh (nhánh cây có rễ trên ghế) · suong (sáng sớm) · night (đêm, trăng) · rain (mưa) ---------- */
const BaCuGanhLa: React.FC<{ x: number; y: number; s?: number; night?: boolean }> = ({ x, y, s = 1, night }) => {
  const f = useCurrentFrame();
  const br = Math.sin(f / 28) * 2;
  const ao = night ? "#1E4A38" : "#2F7A52";
  const ao2 = night ? "#163A2C" : "#245F40";
  const gio = (gx: number) => (
    <g transform={`translate(${gx} 0)`}>
      <path d="M0 -330 L-70 -120 M0 -330 L70 -120" stroke={night ? "#4A3E2A" : "#8A6E40"} strokeWidth={5} />
      {Array.from({ length: 18 }).map((_, i) => (
        <path key={i} d="M0 0 Q18 -20 46 0 Q18 20 0 0Z" transform={`translate(${-62 + ((i * 37) % 110)} ${-122 - ((i * 23) % 62)}) rotate(${(i * 67) % 360})`} fill={night ? (i % 2 ? "#24503A" : "#2E6246") : i % 2 ? "#4E9A48" : "#77B85A"} stroke={LINE} strokeWidth={2} />
      ))}
      <path d="M-84 -124 L84 -124 L62 0 L-62 0Z" fill={night ? "#4A3C26" : "#B08A4E"} stroke={LINE} strokeWidth={4} />
      {[-90, -60, -30].map((yy) => <path key={yy} d={`M${-78 - yy / 12} ${yy} L${78 + yy / 12} ${yy}`} stroke="#000" strokeWidth={2} opacity={0.25} />)}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={-60} cy={6} rx={250} ry={22} fill="#000" opacity={0.28} />
      {gio(-210)}
      {/* bà ngồi nghiêng, mặt quay ra chỗ nắng, khuất trong khăn */}
      <g transform={`translate(0 ${br})`}>
        <path d="M-70 0 Q-96 -90 -60 -150 L70 -150 Q116 -80 96 0Z" fill={night ? "#16181C" : "#2A2A30"} stroke={LINE} strokeWidth={5} />
        <path d="M-74 -130 Q-92 -280 -34 -352 Q20 -380 66 -346 Q114 -260 96 -126 Q10 -100 -74 -130Z" fill={ao} stroke={LINE} strokeWidth={5} />
        <path d="M6 -350 Q-20 -240 -8 -116" stroke={ao2} strokeWidth={5} fill="none" />
        <path d="M44 -320 Q88 -220 24 -160 L-50 -152 L-54 -186 L6 -204 Q30 -250 14 -306Z" fill={ao2} stroke={LINE} strokeWidth={4} />
        <path d="M-50 -188 Q-86 -184 -84 -164 Q-70 -148 -48 -152Z" fill={night ? "#6A5646" : "#C89A78"} stroke={LINE} strokeWidth={3} />
        {/* đầu trùm khăn xanh, chỉ thấy bóng mặt */}
        <path d="M-40 -344 Q-58 -440 10 -466 Q84 -466 88 -390 Q86 -340 60 -330 Q10 -318 -40 -344Z" fill={night ? "#2A6A4C" : "#4AA06C"} stroke={LINE} strokeWidth={5} />
        <path d="M-38 -352 Q-54 -420 -8 -440 Q12 -400 -2 -346Z" fill={night ? "#1A1A1C" : "#5A4234"} />
        <path d="M60 -338 Q104 -300 84 -236 Q62 -270 40 -330Z" fill={night ? "#245C42" : "#3E8E5E"} stroke={LINE} strokeWidth={4} />
      </g>
      {gio(230)}
      <path d="M150 0 L196 -520" stroke={night ? "#5A4A2E" : "#A88448"} strokeWidth={13} strokeLinecap="round" />
    </g>
  );
};

const XeKhach: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  const rung = Math.sin(f / 2) * 1.6;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={10} rx={560} ry={34} fill="#000" opacity={0.3} />
      <g transform={`translate(0 ${rung})`}>
        {/* đồ buộc nóc */}
        {[[-330, 130, "#8A6A3A"], [-180, 170, "#3A6A8A"], [10, 150, "#A8925A"]].map(([bx, bw, c], i) => <rect key={i} x={bx as number} y={-850} width={bw as number} height={76} rx={16} fill={c as string} stroke={LINE} strokeWidth={4} />)}
        <path d="M-540 -776 L440 -776 Q500 -776 510 -690 L530 -380 L530 -90 L-540 -90Z" fill="#E6DCC0" stroke={LINE} strokeWidth={7} />
        <rect x={-540} y={-380} width={1070} height={90} fill="#B8402E" />
        <rect x={-540} y={-280} width={1070} height={16} fill="#B8402E" />
        {[-500, -330, -160].map((wx, i) => (
          <g key={wx}>
            <rect x={wx} y={-690} width={146} height={210} rx={14} fill="#7E98A4" stroke={LINE} strokeWidth={5} />
            <path d={`M${wx + 20} -500 L${wx + 90} -680`} stroke="#fff" strokeWidth={12} opacity={0.25} />
            <circle cx={wx + 74} cy={-560} r={34} fill="#3A3230" opacity={0.75} />
            <path d={`M${wx + 24} -482 Q${wx + 74} -550 ${wx + 124} -482Z`} fill={["#4A5A6A", "#6A4A4A", "#4A5A3E"][i]} opacity={0.8} />
          </g>
        ))}
        {/* cửa xe mở */}
        <rect x={40} y={-700} width={220} height={610} fill="#2A2420" stroke={LINE} strokeWidth={6} />
        <rect x={40} y={-190} width={220} height={40} fill="#6A6058" />
        <rect x={40} y={-120} width={220} height={30} fill="#8A8078" />
        <line x1={64} y1={-660} x2={64} y2={-210} stroke="#C8C8C8" strokeWidth={9} />
        {/* phụ xe khoát tay */}
        <g transform="translate(150 -192)">
          <rect x={-36} y={-150} width={30} height={150} fill="#2A3040" /><rect x={4} y={-150} width={30} height={150} fill="#2A3040" />
          <path d="M-56 -150 L-50 -320 Q0 -346 50 -320 L56 -150Z" fill="#5A7A9A" stroke={LINE} strokeWidth={4} />
          <g transform={`rotate(${Math.sin(f / 7) * 12} 40 -300)`}>
            <path d="M34 -318 L130 -270 L122 -244 L30 -280Z" fill="#5A7A9A" stroke={LINE} strokeWidth={4} />
            <ellipse cx={138} cy={-254} rx={20} ry={15} fill="#B8865E" stroke={LINE} strokeWidth={3} />
          </g>
          <circle cx={0} cy={-378} r={48} fill="#B8865E" stroke={LINE} strokeWidth={4} />
          <path d="M-52 -384 Q-44 -436 2 -434 Q48 -432 54 -386 L84 -380 L50 -374Z" fill="#3A4A3A" stroke={LINE} strokeWidth={4} />
          <circle cx={16} cy={-370} r={5} /><path d="M6 -386 L26 -380" stroke={LINE} strokeWidth={4} /><path d="M6 -348 Q18 -356 30 -348" stroke={LINE} strokeWidth={4} fill="none" />
        </g>
        {/* kính lái, đèn */}
        <path d="M300 -700 L440 -700 Q470 -690 478 -640 L490 -480 L300 -480Z" fill="#8EA8B4" stroke={LINE} strokeWidth={5} />
        <circle cx={504} cy={-200} r={26} fill="#FFE8A8" stroke={LINE} strokeWidth={4} />
      </g>
      {[-360, 390].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-72} r={84} fill="#1A1A1A" stroke={LINE} strokeWidth={5} />
          <circle cx={wx} cy={-72} r={38} fill="#8A8A86" stroke={LINE} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

export const NhaCho: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const suong = has("suong");
  const nang = !night && !suong;
  const sky = night ? ["#0B1424", "#2A3A4E"] : suong ? ["#8A9AA4", "#E6DCC8"] : ["#5FB0DC", "#FBE9B4"];
  const tuong = night ? "#3A4048" : suong ? "#B8B09A" : "#E8D9AC";
  const tuong2 = night ? "#2A3038" : suong ? "#8E8A7C" : "#B89F6C";
  const ngoi = night ? "#33282A" : suong ? "#8A5A48" : "#B4583A";
  const nhua = night ? "#1A1E26" : suong ? "#6E7274" : "#7C7A76";
  return (
    <g>
      <defs>
        <linearGradient id={`ncSky${night ? "n" : suong ? "s" : "t"}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sky[0]} /><stop offset="60%" stopColor={sky[1]} /></linearGradient>
        <radialGradient id="ncSun"><stop offset="0%" stopColor="#FFFDE8" /><stop offset="25%" stopColor="#FFF2B0" stopOpacity={0.8} /><stop offset="100%" stopColor="#FFE890" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#ncSky${night ? "n" : suong ? "s" : "t"})`} />
      {nang && <circle cx={250} cy={330} r={330 + Math.sin(f / 18) * 10} fill="url(#ncSun)" />}
      {night && !has("rain") && <g><circle cx={240} cy={360} r={62} fill="#EDEBD6" /><circle cx={240} cy={360} r={170} fill="#C8D4E8" opacity={0.12} /></g>}
      <Nui y={760} c={night ? "#1C2836" : suong ? "#9AA4A4" : "#7FA89A"} o={0.8} seed={12} />
      <Nui y={900} c={night ? "#16212A" : suong ? "#7E8E86" : "#5E9468"} o={0.9} seed={4} />
      {/* thung lũng, ruộng bậc, mái nhà xa */}
      <path d="M0 960 Q300 900 620 980 L1080 960 L1080 1300 L0 1300Z" fill={night ? "#15201C" : suong ? "#76866C" : "#86AE54"} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${1010 + i * 34} Q240 ${970 + i * 36} 560 ${1030 + i * 30}`} stroke={night ? "#22302A" : "#5E8A3E"} strokeWidth={5} fill="none" opacity={0.7} />)}
      {[[70, 990], [150, 1010], [300, 985]].map(([hx, hy], i) => <g key={i}><rect x={hx} y={hy} width={50} height={26} fill={night ? "#2A2620" : "#C8B48A"} /><path d={`M${hx - 8} ${hy} l33 -22 l33 22Z`} fill={ngoi} />{night && <rect x={hx + 18} y={hy + 8} width={12} height={12} fill="#FFC870" />}</g>)}
      {/* mặt đường đổ dốc về trái xa */}
      <path d="M170 1120 Q250 1110 300 1130 Q260 1250 620 1400 L1080 1500 L1080 1920 L0 1920 L0 1420 Q120 1260 170 1120Z" fill={nhua} />
      <path d="M232 1130 Q210 1300 420 1500 Q560 1640 700 1920" stroke={night ? "#6A6A5E" : "#EDE6CC"} strokeWidth={14} strokeDasharray="70 56" fill="none" opacity={0.75} />
      {/* cột cây số */}
      <g transform="translate(70 1430)"><path d="M-36 0 L-36 -86 Q0 -130 36 -86 L36 0Z" fill={night ? "#7A7A74" : "#F2EEE0"} stroke={LINE} strokeWidth={4} /><path d="M-36 -70 L-36 -86 Q0 -130 36 -86 L36 -70Z" fill={night ? "#6A2A24" : "#C8392B"} /><text x={0} y={-28} fontSize={30} fontWeight={700} textAnchor="middle" fill="#222" fontFamily="Be Vietnam Pro, sans-serif">QL6</text></g>
      {/* NHÀ CHỜ: nền, tường lửng, hai cửa trống sáng, ghế, cột, mái ngói */}
      <path d="M400 1440 L1080 1440 L1080 1600 L360 1560Z" fill={night ? "#2E3238" : suong ? "#A09A8A" : "#CDBB90"} stroke={LINE} strokeWidth={5} />
      <rect x={440} y={1130} width={660} height={310} fill={tuong} stroke={LINE} strokeWidth={5} />
      <rect x={440} y={1330} width={660} height={110} fill={tuong2} opacity={0.7} />
      {[[500, 1200, 60], [700, 1180, 44], [980, 1230, 70]].map(([px, py, pw], i) => <path key={i} d={`M${px} ${py} q${pw / 2} -22 ${pw} 4 q-10 34 -${pw / 2} 28 q-40 4 -${pw / 2} -32Z`} fill={tuong2} opacity={0.5} />)}
      <text x={600} y={1250} fontSize={34} fontWeight={700} fill={night ? "#59616B" : "#9A6A4A"} opacity={0.8} fontFamily="Be Vietnam Pro, sans-serif" transform="rotate(-2 600 1250)">ĐIỂM ĐÓN TRẢ KHÁCH</text>
      {/* ghế xi măng dài */}
      <rect x={470} y={1370} width={630} height={36} fill={night ? "#4A4F56" : "#D8CCAA"} stroke={LINE} strokeWidth={4} />
      {[520, 760, 1000].map((bx) => <rect key={bx} x={bx} y={1406} width={50} height={70} fill={tuong2} stroke={LINE} strokeWidth={3} />)}
      {/* cột */}
      {[430, 1040].map((cx) => <rect key={cx} x={cx} y={790} width={44} height={720} fill={tuong} stroke={LINE} strokeWidth={5} />)}
      {/* mái */}
      <path d="M350 830 L500 640 L1100 620 L1100 830Z" fill={ngoi} stroke={LINE} strokeWidth={7} />
      {[0, 1, 2, 3].map((r) => <path key={r} d={Array.from({ length: 17 }).map((_, i) => `M${360 + (3 - r) * 34 + i * 48} ${680 + r * 42} q24 22 48 0`).join(" ")} stroke="#000" strokeWidth={4} fill="none" opacity={0.25} />)}
      <rect x={350} y={822} width={750} height={26} fill={night ? "#241C18" : "#7A5638"} stroke={LINE} strokeWidth={4} />
      {/* bóng mái đổ trong nhà chờ */}
      {nang && <path d="M474 848 L1080 848 L1080 1560 L620 1540 L474 1180Z" fill="#3A2A4A" opacity={0.16} />}
      {nang && <path d="M484 850 L1038 850 L1038 1128 L484 1128Z" fill="#FFF6C8" opacity={0.35} />}
      {/* bà cụ ngược nắng */}
      {has("ba") && nang && <g style={{ mixBlendMode: "screen" }}><ellipse cx={830} cy={1170} rx={250} ry={330} fill="#FFF3B8" opacity={0.35 + Math.sin(f / 24) * 0.05} /></g>}
      {has("ba") && <BaCuGanhLa x={800} y={1500} s={0.84} night={night} />}
      {has("nhanh") && (
        <g transform="translate(850 1372) rotate(-8)">
          <path d="M-120 0 Q0 -26 110 -10" stroke="#5A4A2A" strokeWidth={10} fill="none" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M108 -10 q${26 + i * 6} ${-24 + i * 12} ${50 + i * 4} ${-30 + i * 16}`} stroke="#8A6A44" strokeWidth={4} fill="none" />)}
          {Array.from({ length: 10 }).map((_, i) => <path key={i} d="M0 0 Q20 -22 52 0 Q20 22 0 0Z" transform={`translate(${-120 + i * 20} ${-6 - (i % 3) * 5}) rotate(${i % 2 ? -60 - i * 6 : 50 + i * 5})`} fill={i % 2 ? "#4E9A48" : "#77B85A"} stroke={LINE} strokeWidth={3} />)}
          <ellipse cx={0} cy={-20} rx={170} ry={90} fill="#FFF8C8" opacity={0.2 + Math.sin(f / 14) * 0.08} />
        </g>
      )}
      {has("xe") && <XeKhach x={290} y={1600} />}
      {has("bui") && Array.from({ length: 14 }).map((_, i) => {
        const t = ((f + i * 19) % 170) / 170;
        return <circle key={i} cx={420 - ((i * 47) % 330) - t * 90} cy={1500 - ((i * 31) % 150) - t * 110} r={50 + t * 90} fill="#E8D8AE" opacity={0.34 * (1 - t)} />;
      })}
      {/* hơi nóng trên mặt đường */}
      {nang && [0, 1, 2, 3].map((i) => <path key={i} d={`M${60 + i * 40} ${1300 + i * 40} q40 ${Math.sin(f / 6 + i) * 12} 80 0 t80 0 t80 0 t80 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.22} />)}
      {/* cỏ ven đường */}
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i * 72} 1920 q${-10 + Math.sin(f / 20 + i) * 4} -50 -18 -84 M${i * 72 + 8} 1920 q8 -44 22 -70`} stroke={night ? "#1C2C20" : suong ? "#5E6E4A" : "#8A9A3E"} strokeWidth={9} fill="none" strokeLinecap="round" />)}
      {suong && <Suong y0={860} y1={1440} k={1} />}
      {has("rain") && <Mua k={1} n={90} />}
      {night && <rect width={W} height={H} fill="#06101E" opacity={has("ba") ? 0.2 : 0.12} />}
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenCan: React.FC<{ c: string; id: string }> = ({ c, id }) => (
  <g>
    <defs>
      <radialGradient id={id} cx="50%" cy="45%" r="70%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#100C0A" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </g>
);
const DA = "#E2B896";

/* bàn tay người lớn (mu bàn tay, ngón chụm), góc xoay tùy chỗ */
const BanTay: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string }> = ({ x, y, r = 0, s = 1, c = DA }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 -500 L-80 0 Q-60 60 0 70 Q80 60 90 0 L70 -500Z" fill="#6A5A3A" stroke={LINE} strokeWidth={5} />
    <path d="M-90 0 Q-110 120 -60 200 L80 200 Q120 120 100 0Z" fill={c} stroke={LINE} strokeWidth={5} />
    {[-50, -10, 30, 70].map((dx, i) => <path key={i} d={`M${dx - 18} 190 Q${dx - 20} ${290 - Math.abs(i - 1.5) * 20} ${dx} ${300 - Math.abs(i - 1.5) * 20} Q${dx + 20} ${290 - Math.abs(i - 1.5) * 20} ${dx + 18} 190Z`} fill={c} stroke={LINE} strokeWidth={4} />)}
  </g>
);

/* tay đắp lá vò lên trán đứa bé (đêm lũ, đèn dầu) */
const TayDap: React.FC = () => {
  const f = useCurrentFrame();
  const press = Math.sin(f / 20) * 6;
  return (
    <g>
      <NenCan c="#6A4A2A" id="llTd" />
      <Glow x={200} y={300} r={700} k={0.9} />
      {/* chiếu, gối */}
      <rect x={0} y={1300} width={W} height={620} fill="#B8A068" />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 80} y1={1300} x2={i * 80 - 40} y2={1920} stroke="#8A7448" strokeWidth={3} />)}
      {/* mặt đứa bé ngủ, nhắm mắt */}
      <g transform="translate(540 1280)">
        <ellipse cx={0} cy={0} rx={300} ry={340} fill="#F0CCB0" stroke={LINE} strokeWidth={6} />
        <path d="M-300 -60 Q-260 -360 0 -360 Q260 -360 300 -60 Q200 -220 0 -230 Q-200 -220 -300 -60Z" fill="#1A1418" stroke={LINE} strokeWidth={5} />
        <path d="M-150 60 Q-110 80 -70 60 M70 60 Q110 80 150 60" stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" />
        <ellipse cx={-170} cy={140} rx={50} ry={26} fill="#F08A7A" opacity={0.5} />
        <ellipse cx={170} cy={140} rx={50} ry={26} fill="#F08A7A" opacity={0.5} />
        <path d="M-40 220 Q0 240 40 220" stroke={LINE} strokeWidth={6} fill="none" />
        {/* nắm lá vò trên trán */}
        <ellipse cx={0} cy={-120 + press} rx={140} ry={50} fill="#3E7A34" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={-110 + i * 24} cy={-130 + (i % 3) * 10 + press} rx={20} ry={9} fill={i % 2 ? "#5AA650" : "#2E6A2E"} stroke={LINE} strokeWidth={2} transform={`rotate(${i * 30} ${-110 + i * 24} ${-130 + press})`} />)}
      </g>
      <BanTay x={640} y={640 + press} r={-12} s={1.2} />
    </g>
  );
};

/* bàn tay ngửa, lá đen vụn rơi qua kẽ (ngoài vườn đêm mưa · kho: trong nhà, đèn vàng) */
const TayTro: React.FC<{ kho?: boolean }> = ({ kho }) => {
  const f = useCurrentFrame();
  const rot = interpolate(f, [0, 200], [0, 1], { extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c={kho ? "#6A4A2A" : "#1E2E3A"} id={kho ? "llTtk" : "llTt"} />
      {kho ? <Glow x={300} y={500} r={800} k={0.8} /> : <rect width={W} height={H} fill="#0A141E" opacity={0.2} />}
      {/* lòng bàn tay ngửa */}
      <g transform="translate(540 1180)">
        <path d="M-260 400 L-200 60 Q-280 -40 -250 -160 Q-200 -200 -150 -120 L-120 -40 L-110 -360 Q-90 -400 -60 -360 L-40 -60 L-20 -420 Q0 -460 30 -420 L40 -60 L70 -390 Q96 -420 120 -380 L110 -40 L150 -300 Q176 -330 200 -290 L180 40 Q200 200 160 400Z" fill={DA} stroke={LINE} strokeWidth={6} />
        <path d="M-120 60 Q0 120 120 40 M-100 160 Q20 200 130 140" stroke="#B8886A" strokeWidth={5} fill="none" />
        {/* lá đen quăn trong lòng tay */}
        {Array.from({ length: 16 }).map((_, i) => {
          const x = -110 + ((i * 47) % 230);
          const y = -20 + ((i * 29) % 150);
          return <path key={i} d={`M${x} ${y} q20 -18 40 -4 q-6 22 -40 4Z`} fill={i % 2 ? "#1A1410" : "#2A2016"} stroke="#000" strokeWidth={2} transform={`rotate(${(i * 50) % 360 + rot * 20} ${x} ${y})`} />;
        })}
      </g>
      {/* vụn tro rơi */}
      {Array.from({ length: 30 }).map((_, i) => {
        const t = ((f * 1.2 + i * 13) % 100) / 100;
        return <circle key={i} cx={420 + ((i * 37) % 260) + Math.sin(t * 6 + i) * 20} cy={1300 + t * 620} r={4 + (i % 3) * 2} fill="#1A1410" opacity={1 - t} />;
      })}
      {!kho && <Mua k={1} n={60} />}
    </g>
  );
};

/* lễ tùy tâm ở góc hiên: nải chuối, bó rau, rổ trứng, chai mật ong, bát hương nhỏ */
const LeVat: React.FC = () => (
  <g>
    <NenCan c="#B8945A" id="llLv" />
    <rect x={0} y={1100} width={W} height={820} fill="#8A6A40" />
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={1140 + i * 80} x2={W} y2={1140 + i * 80} stroke="#000" strokeWidth={2} opacity={0.15} />)}
    {/* vách ván sau */}
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 92} y={0} width={4} height={1100} fill="#000" opacity={0.15} />)}
    <g transform="translate(540 760)">
      <path d="M-60 0 Q-56 -70 0 -76 Q56 -70 60 0Z" fill="#E8E0CC" stroke={LINE} strokeWidth={4} />
      {[-12, 0, 12].map((x) => <line key={x} x1={x} y1={-70} x2={x * 1.3} y2={-170} stroke="#B03A2A" strokeWidth={4} />)}
      <rect x={-80} y={0} width={160} height={16} fill="#5A3A20" />
    </g>
    {/* nải chuối */}
    <g transform="translate(260 1260)">
      {[-80, -40, 0, 40, 80].map((x, i) => <path key={x} d={`M${x} 0 Q${x - 30} -160 ${x + 20} -220 Q${x + 10} -120 ${x + 30} 0Z`} fill={i % 2 ? "#E8C840" : "#DCBA30"} stroke={LINE} strokeWidth={4} />)}
      <rect x={-20} y={-250} width={40} height={50} fill="#6A8A3A" stroke={LINE} strokeWidth={3} />
    </g>
    {/* rổ trứng */}
    <g transform="translate(560 1360)">
      <ellipse cx={0} cy={0} rx={170} ry={60} fill="#B89A58" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={-110 + (i % 5) * 55} cy={-20 - Math.floor(i / 5) * 30} rx={30} ry={38} fill="#F4E8D0" stroke={LINE} strokeWidth={3} />)}
    </g>
    {/* bó rau cải */}
    <g transform="translate(830 1300)">
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-20 + i * 6} 80 Q${-80 + i * 25} -80 ${-60 + i * 22} -200 Q${-20 + i * 14} -100 ${-6 + i * 6} 80Z`} fill={i % 2 ? "#4E9A4A" : "#6AB05A"} stroke={LINE} strokeWidth={3} />)}
      <rect x={-20} y={40} width={50} height={20} fill="#C83030" />
    </g>
    {/* chai mật ong */}
    <g transform="translate(700 1560)">
      <rect x={-40} y={-200} width={80} height={200} rx={16} fill="#D8901A" opacity={0.9} stroke={LINE} strokeWidth={4} />
      <rect x={-20} y={-250} width={40} height={50} fill="#E8E0C8" stroke={LINE} strokeWidth={3} />
    </g>
    <Glow x={300} y={300} r={900} k={0.4} />
  </g>
);

/* túi gấm đỏ chồng đống + bảng giá */
const GoiGam: React.FC = () => (
  <g>
    <NenCan c="#3E6A52" id="llGg" />
    <rect x={0} y={1200} width={W} height={720} fill="#6A3A1E" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M0 ${1240 + i * 90} Q540 ${1220 + i * 90} 1080 ${1250 + i * 90}`} stroke="#4A2410" strokeWidth={3} fill="none" opacity={0.5} />)}
    <g transform="translate(540 420)">
      <rect x={-330} y={0} width={660} height={500} fill="#F8F2E0" stroke={GOLD} strokeWidth={10} />
      <text x={0} y={90} textAnchor="middle" fontSize={56} fontWeight={900} fill={RED} fontFamily="Be Vietnam Pro, sans-serif">BẢNG LỄ</text>
      <text x={-290} y={220} fontSize={46} fontWeight={800} fill="#2A2A2A" fontFamily="Be Vietnam Pro, sans-serif">Lộc gói</text>
      <text x={290} y={290} textAnchor="end" fontSize={60} fontWeight={900} fill={RED} fontFamily="Be Vietnam Pro, sans-serif">3.000.000đ</text>
      <text x={-290} y={380} fontSize={46} fontWeight={800} fill="#2A2A2A" fontFamily="Be Vietnam Pro, sans-serif">Gói giải vong</text>
      <text x={290} y={450} textAnchor="end" fontSize={60} fontWeight={900} fill={RED} fontFamily="Be Vietnam Pro, sans-serif">10.000.000đ</text>
    </g>
    {Array.from({ length: 11 }).map((_, i) => {
      const row = i < 5 ? 0 : i < 9 ? 1 : 2;
      const k = i < 5 ? i : i < 9 ? i - 5 : i - 9;
      const x = 540 + (k - (row === 0 ? 2 : row === 1 ? 1.5 : 0.5)) * 190;
      const y = 1640 - row * 180;
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M-80 0 L-66 -170 L66 -170 L80 0Z" fill={RED} stroke={LINE} strokeWidth={5} />
          <path d="M-60 -166 Q0 -230 60 -166" stroke={GOLD} strokeWidth={8} fill="none" />
          <circle cx={0} cy={-84} r={34} fill="none" stroke={GOLD} strokeWidth={6} />
          <text x={0} y={-75} textAnchor="middle" fontSize={26} fontWeight={900} fill={GOLD} fontFamily="Be Vietnam Pro, sans-serif">LỘC</text>
        </g>
      );
    })}
    <Glow x={540} y={300} r={800} k={0.35} />
  </g>
);

/* nồi nước lá sôi đen như mực trên bếp */
const NuocDen: React.FC = () => {
  const f = useCurrentFrame();
  const fl = 0.85 + Math.sin(f / 3) * 0.1;
  return (
    <g>
      <NenCan c="#3A2A1E" id="llNd" />
      <Glow x={540} y={1700} r={700} k={fl} />
      {/* bếp lửa */}
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${380 + i * 80} 1920 Q${400 + i * 80} ${1700 - 100 * fl} ${420 + i * 80} 1920Z`} fill={i % 2 ? "#FF9A3A" : "#FFC860"} />)}
      {/* nồi nhôm */}
      <path d="M200 900 L880 900 L840 1580 Q540 1660 240 1580Z" fill="#A8A8AC" stroke={LINE} strokeWidth={8} />
      <path d="M150 880 L930 880 L930 930 L150 930Z" fill="#C0C0C4" stroke={LINE} strokeWidth={6} />
      <ellipse cx={540} cy={905} rx={380} ry={60} fill="#0A0806" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => {
        const t = ((f * 2 + i * 23) % 60) / 60;
        return <circle key={i} cx={260 + ((i * 53) % 560)} cy={905 + Math.sin(i) * 20} r={8 + t * 20} fill="none" stroke="#2A2620" strokeWidth={4} opacity={1 - t} />;
      })}
      {/* hơi xám */}
      {Array.from({ length: 5 }).map((_, i) => (
        <path key={i} d={`M${340 + i * 90} 860 q${20 + Math.sin(f / 18 + i) * 16} -200 -10 -400 q-30 -180 ${10 + Math.sin(f / 22 + i) * 12} -360`} stroke="#6A6A66" strokeWidth={26} fill="none" opacity={0.25} strokeLinecap="round" />
      ))}
    </g>
  );
};

/* hai bàn tay ngửa, lấm bùn và tro lá, ánh sáng xám sớm */
const TayNgua: React.FC = () => {
  const f = useCurrentFrame();
  const tremble = Math.sin(f / 2) * 2;
  const hand = (x: number, flip: boolean) => (
    <g transform={`translate(${x + tremble} 1200) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-200 500 L-170 60 Q-230 -20 -210 -120 Q-170 -150 -130 -90 L-100 -20 L-90 -300 Q-74 -330 -50 -300 L-34 -40 L-16 -350 Q0 -380 24 -350 L34 -40 L60 -320 Q80 -346 100 -316 L94 -30 L126 -240 Q146 -262 166 -232 L150 40 Q160 220 130 500Z" fill={DA} stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={-100 + ((i * 41) % 200)} cy={-10 + ((i * 37) % 160)} rx={22} ry={12} fill={i % 2 ? "#4A3A28" : "#1A1410"} opacity={0.85} />)}
      <path d="M-90 80 Q0 130 100 60" stroke="#B8886A" strokeWidth={5} fill="none" />
    </g>
  );
  return (
    <g>
      <NenCan c="#5A6470" id="llTn" />
      {hand(320, true)}
      {hand(760, false)}
      <Suong y0={1400} y1={1900} k={0.6} c="#C8D0D8" />
    </g>
  );
};

/* bà cụ áo xanh ôm bàn tay chị Hiên, đặt nắm lá vào (nắng trưa) */
const TayTrao: React.FC = () => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 24) * 5;
  const GIA = "#C99A78";
  return (
    <g>
      <NenCan c="#F0CF86" id="llTr" />
      <g style={{ mixBlendMode: "screen" }}>
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-80 + i * 190} 0 L${40 + i * 190} 0 L${560 + i * 190} 1920 L${330 + i * 190} 1920Z`} fill="#FFF2B8" opacity={0.12 + Math.sin(f / 22 + i) * 0.04} />)}
      </g>
      {/* vạt áo chị Hiên (dưới), vạt áo xanh bà cụ (trên phải) */}
      <path d="M0 1500 Q300 1420 620 1560 L760 1920 L0 1920Z" fill="#7A6850" stroke={LINE} strokeWidth={6} />
      <path d="M1080 250 Q780 330 720 640 L1080 900Z" fill="#2F7A52" stroke={LINE} strokeWidth={6} />
      <path d="M1080 360 Q880 440 820 690 M1080 520 Q960 580 910 760" stroke="#245F40" strokeWidth={7} fill="none" />
      <g transform={`translate(0 ${b})`}>
        {/* cánh tay và lòng bàn tay chị Hiên ngửa */}
        <path d="M60 1640 Q170 1420 330 1310 L470 1430 Q330 1560 250 1720Z" fill="#7A6850" stroke={LINE} strokeWidth={6} />
        <path d="M330 1330 Q360 1180 500 1130 L760 1090 Q800 1094 796 1130 L690 1166 L830 1160 Q862 1176 846 1206 L700 1228 L812 1246 Q834 1270 806 1290 L660 1300 L740 1330 Q752 1362 716 1370 L560 1382 Q460 1440 400 1420Z" fill={DA} stroke={LINE} strokeWidth={7} />
        {/* nắm lá */}
        {Array.from({ length: 22 }).map((_, i) => (
          <path key={i} d="M0 0 Q34 -38 92 0 Q34 38 0 0Z M4 0 L80 0" transform={`translate(${500 + ((i * 43) % 190)} ${1150 - ((i * 29) % 110)}) rotate(${(i * 71) % 360})`} fill={i % 3 === 0 ? "#8CCB62" : i % 2 ? "#4E9A48" : "#68B052"} stroke={LINE} strokeWidth={3} />
        ))}
        {/* tay bà cụ úp lên: ống tay xanh, da đồi mồi */}
        <path d="M1080 560 Q900 640 800 800 L960 960 Q1030 880 1080 860Z" fill="#2F7A52" stroke={LINE} strokeWidth={6} />
        <path d="M810 806 Q720 850 650 930 L500 1010 Q470 1036 496 1060 L640 1020 L520 1096 Q506 1128 540 1134 L690 1060 L600 1146 Q594 1178 630 1174 L760 1090 L706 1170 Q708 1200 740 1190 L860 1070 Q940 1020 946 950Z" fill={GIA} stroke={LINE} strokeWidth={7} />
        {[[740, 930], [790, 980], [840, 930], [770, 1030]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={13} ry={9} fill="#9A6A4A" opacity={0.5} />)}
        <path d="M700 930 Q760 960 800 1030 M760 880 Q820 910 860 980" stroke="#9A6A4A" strokeWidth={4} fill="none" opacity={0.7} />
        {/* tay kia đỡ dưới */}
        <path d="M1080 1180 Q960 1200 880 1290 L940 1440 Q1010 1400 1080 1400Z" fill="#2F7A52" stroke={LINE} strokeWidth={6} />
        <path d="M890 1296 Q800 1330 700 1372 L520 1410 Q480 1430 506 1460 L690 1470 Q840 1490 936 1424Z" fill={GIA} stroke={LINE} strokeWidth={7} />
        <path d="M530 1436 L680 1420 M600 1462 L720 1444" stroke="#9A6A4A" strokeWidth={4} fill="none" opacity={0.6} />
      </g>
      <ellipse cx={600} cy={1110} rx={430} ry={300} fill="#FFF8C8" opacity={0.14 + Math.sin(f / 18) * 0.05} />
    </g>
  );
};

const CLOSEUP_LL_LIST: Record<string, [string, React.FC]> = {
  tayDap: ["(Lộc lá) tay vò lá đắp lên trán đứa bé ngủ, đèn dầu", TayDap],
  tayTrao: ["(Lộc lá) bà cụ áo xanh ôm bàn tay người mẹ, đặt nắm lá vào, nắng trưa", TayTrao],
  tayTro: ["(Lộc lá) bàn tay ngửa, lá đen vụn như tro rơi qua kẽ, đêm mưa", () => <TayTro />],
  tayTroKho: ["(Lộc lá) bàn tay ngửa, lá đen vụn như tro, trong nhà đèn vàng", () => <TayTro kho />],
  leVat: ["(Lộc lá) lễ tùy tâm góc hiên: nải chuối, rổ trứng, bó rau, mật ong, bát hương nhỏ", LeVat],
  goiGam: ["(Lộc lá) túi gấm đỏ chữ Lộc chồng đống + bảng lễ 3.000.000đ / 10.000.000đ", GoiGam],
  nuocDen: ["(Lộc lá) nồi nước lá sôi đen như mực trên bếp lửa", NuocDen],
  tayNgua: ["(Lộc lá) hai bàn tay ngửa run, lấm bùn và tro lá, sáng sớm xám", TayNgua],
};
export const CLOSEUP_LL = Object.keys(CLOSEUP_LL_LIST);
export const CLOSEUP_LL_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_LL_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupLL: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_LL_LIST[item]?.[1];
  return C ? <C /> : null;
};

/* Đăng ký bối cảnh (registry.tsx trải vào BACKGROUNDS) */
type LLDef = { label: string; variants?: Record<string, string>; outdoor?: boolean; render: (v?: string) => React.ReactNode };
export const LL_BACKGROUNDS: Record<string, LLDef> = {
  vuonLa: {
    label: "(Lộc lá) Vườn sau nhà có BỤI LÁ thuốc giữa vườn, tường sau nhà trái (cửa sau, chum, cuốc), dây phơi, đống củi, luống rau, bìa rừng sau (quỳ trước bụi lá: kneel x≈0.28 y≈1820 size 520; đứng cạnh rào x≈0.18 y≈1760; người canh ngồi ghế sit x≈0.84 y≈1600)",
    variants: { night: "đêm (đèn cửa sau)", rain: "mưa", dawn: "gần sáng, sương", goc: "bụi lá chưa rào (những năm đầu)", trau: "trâu giẫm nát bụi lá, trâu được dắt đi", rao: "rào lưới thép, khóa xích, camera, ghế người canh", vang: "lá vàng từ lõi bụi ra (có rào)", den: "bụi lá héo đen, vụn rơi (có rào)", tru: "cành trụi (có rào)", denpin: "đèn pin lăn dưới đất rọi ngang", sang: "quầng sáng xanh ngoài rào (phải)", mau: "Mẫu Thượng Ngàn hiện ngoài rào, áo xanh miện vàng — mỗi tập một lần", lung: "Mẫu quay lưng đi vào rừng, lá bứt khỏi bụi bay theo như bướm xanh" },
    render: (v) => <VuonLa variant={v} />,
  },
  nhaCho: {
    label: "(Lộc lá) Nhà chờ xe đầu dốc ven quốc lộ miền núi: mái ngói, ghế xi măng, cột cây số, đường đổ dốc xuống thung lũng (đứng y≈1760; ngồi ghế sit x≈0.5 y≈1560)",
    variants: { nang: "trưa nắng gắt", xe: "xe khách cũ dừng bên trái, cửa mở, phụ xe khoát tay", bui: "xe vừa đi, bụi", ba: "bà cụ áo xanh ngồi ngược nắng cạnh gánh lá (góc phải)", nhanh: "nhánh cây có rễ trên ghế", suong: "sáng sớm mù sương", night: "đêm trăng", rain: "mưa" },
    render: (v) => <NhaCho variant={v} />,
  },
  nhaKham: {
    label: "(Lộc lá) Mặt tiền nhà hai tầng 'phòng khám tâm linh': biển đỏ LỘC MẪU THƯỢNG NGÀN, cổng sắt, tầng hai rèm xanh, xe máy, cột điện (đứng trước cổng y≈1760; trong cổng x≈0.5 y≈1640 size 460)",
    variants: { hang: "rạng sáng: hàng người bế con xếp từ cổng ra đường, đèn pin", mua: "đêm mưa: cửa sổ tầng hai sáng, bóng đàn bà sau rèm", thao: "biển bị tháo nằm dưới đất" },
    render: (v) => <NhaKham variant={v} />,
  },
  phongKham: {
    label: "(Lộc lá) Phòng khám tầng hai: tường sơn xanh, ban thờ Mẫu trên cao, ghế gỗ chạm giữa, bàn túi gấm đỏ trái, tủ kính phải, bảng lễ, camera (ngồi ghế chạm sit x≈0.5 y≈1500 size 520; khách quỳ kneel back x≈0.3 y≈1840; trẻ nằm giường: lie x≈0.78 y≈1520 size 380)",
    variants: { night: "đêm, đèn vàng", giuong: "giường gỗ phải (thay tủ kính)", tien: "xấp tiền dày trên bàn" },
    render: (v) => <PhongKham variant={v} />,
  },
  nhaGo: {
    label: "(Lộc lá) Gian nhà gỗ miền núi nghèo: vách ván, cột gỗ, chõng ấm chén phích, lịch, nón, gùi, bao ngô, chiếu, đèn dầu; cửa phải nhìn ra sân (ngồi chiếu sit x≈0.4 y≈1640 size 520; đứng y≈1720)",
    variants: { night: "đêm, đèn dầu", lu: "đêm lũ: mưa trắng xóa ngoài cửa, nước tràn", hien: "ban ngày, rổ lá thuốc trên chiếu, nải chuối" },
    render: (v) => <NhaGo variant={v} />,
  },
  ngoNha: {
    label: "(Lộc lá) Ngõ đất ven đồi: nhà gỗ trái, CÂY ỔI GIÀ đầu ngõ phải, rào tre, cột điện, đồi rừng sau (đứng ngõ y≈1740; dưới gốc ổi x≈0.72 y≈1760)",
    outdoor: false,
    variants: { night: "đêm", ngap: "đêm lũ: nước đục chảy xiết ngập ngõ, cầu tràn chìm xa, mưa", dom: "đêm, đốm sáng xanh nhỏ trên đồi", xe: "rạng sáng, xe khách đỗ đầu ngõ", rain: "mưa" },
    render: (v) => <NgoNha variant={v} />,
  },
};
