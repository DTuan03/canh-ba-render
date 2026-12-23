import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* Hai tập kinh dị viết tự do (09/12/2026):
 *  · "Đêm canh xác bà" (Hải Dương 1997): gian giữa đám tang có quan tài quàn, con mèo mướp, ba đêm canh.
 *  · "Hình nhân thế mạng" (Nam Định 2004): buồng kho có hình nhân giấy mặc áo thật, ao đầu xóm đêm rằm.
 * Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn (nến, đèn dầu, trăng), chuyển động nhỏ, điểm nhấn đỏ/xanh ở cảnh rợn. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------- đồ dùng chung ---------- */

/** Nến trắng cao trên đế đồng; fallen: đổ nghiêng, tắt; out: tắt */
const Nen: React.FC<{ x: number; y: number; s?: number; fallen?: boolean; out?: boolean; h?: number }> = ({ x, y, s = 1, fallen, out, h = 220 }) => {
  const f = useCurrentFrame();
  const lit = !fallen && !out;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-50 0 L50 0 L30 -30 L-30 -30Z" fill="#9A7A3A" stroke={LINE} strokeWidth={4} />
      <rect x={-8} y={-120} width={16} height={92} fill="#8A6A30" stroke={LINE} strokeWidth={3} />
      <ellipse cx={0} cy={-122} rx={36} ry={10} fill="#B08A40" stroke={LINE} strokeWidth={3} />
      <g transform={fallen ? "translate(0 -122) rotate(78)" : "translate(0 -122)"}>
        <rect x={-18} y={-h} width={36} height={h} fill="#F2EEE2" stroke={LINE} strokeWidth={3} />
        <path d={`M-18 ${-h + 10} q8 30 2 60 q-4 20 4 40`} stroke="#E0D8C4" strokeWidth={6} fill="none" />
        {lit && <path d={`M0 ${-h - 8} q${-12 + Math.sin(f / 3) * 4} -26 0 -${54 + Math.sin(f / 2.6) * 6} q${12 + Math.cos(f / 4) * 4} 24 0 ${54}`} fill="#FFB040" />}
        {lit && <path d={`M0 ${-h - 8} q-5 -12 0 -26 q5 10 0 26`} fill="#FFF0C0" />}
        {!lit && <path d={`M0 ${-h} q${10 + Math.sin(f / 12) * 6} -60 -6 -140`} stroke="#C8C4BC" strokeWidth={5} fill="none" opacity={0.4} />}
      </g>
      {lit && <Glow x={0} y={-122 - h - 30} r={520} k={1.1} />}
    </g>
  );
};

/** Mèo mướp già ngồi; walk: dáng đi; eyes: mắt phát sáng xanh; look: -1 nhìn trái, 1 nhìn phải */
const Meo: React.FC<{ x: number; y: number; s?: number; walk?: boolean; eyes?: boolean; look?: number; flip?: boolean }> = ({ x, y, s = 1, walk, eyes = true, look = 0, flip }) => {
  const f = useCurrentFrame();
  const tail = Math.sin(f / 14) * 12;
  const fur = "#7A6A54", dark = "#3E3428";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={walk ? 120 : 80} ry={12} fill="#000" opacity={0.35} />
      {walk ? (
        <g>
          <path d={`M-90 -40 Q-150 ${-110 + tail} -120 ${-170 + tail}`} stroke={fur} strokeWidth={18} fill="none" strokeLinecap="round" />
          <ellipse cx={-10} cy={-70} rx={100} ry={44} fill={fur} stroke={LINE} strokeWidth={4} />
          {[-60, -25, 10, 45].map((xx) => <path key={xx} d={`M${xx} -110 q8 30 0 70`} stroke={dark} strokeWidth={8} fill="none" />)}
          {[-70, -40, 40, 70].map((xx, i) => <rect key={xx} x={xx - 9} y={-40 + Math.sin(f / 4 + i * 1.6) * 6} width={18} height={44} rx={8} fill={fur} stroke={LINE} strokeWidth={3} />)}
          <g transform="translate(95 -95)">
            <circle r={40} fill={fur} stroke={LINE} strokeWidth={4} />
            <path d="M-30 -24 L-22 -64 L-4 -36Z M30 -24 L22 -64 L4 -36Z" fill={fur} stroke={LINE} strokeWidth={4} />
            {eyes && <g>{[-14, 16].map((ex) => <ellipse key={ex} cx={ex} cy={-4} rx={8} ry={10} fill="#9CFF60" />)}</g>}
          </g>
        </g>
      ) : (
        <g>
          <path d={`M50 -10 Q120 ${-10 + tail} 110 ${-80 + tail}`} stroke={fur} strokeWidth={18} fill="none" strokeLinecap="round" />
          <path d="M-60 0 Q-70 -120 0 -150 Q70 -120 60 0Z" fill={fur} stroke={LINE} strokeWidth={5} />
          {[-34, 0, 34].map((xx) => <path key={xx} d={`M${xx} -130 q-10 50 0 110`} stroke={dark} strokeWidth={9} fill="none" />)}
          <g transform={`translate(${look * 10} -185)`}>
            <circle r={52} fill={fur} stroke={LINE} strokeWidth={5} />
            <path d="M-42 -26 L-34 -84 L-8 -44Z M42 -26 L34 -84 L8 -44Z" fill={fur} stroke={LINE} strokeWidth={5} />
            <path d="M-20 -44 l6 20 M0 -48 l0 22 M20 -44 l-6 20" stroke={dark} strokeWidth={6} />
            {/* vệt sẹo mắt trái */}
            <path d="M-34 -24 L-10 10" stroke="#C89A88" strokeWidth={4} />
            {[-20, 20].map((ex) => (
              <g key={ex}>
                <ellipse cx={ex + look * 6} cy={0} rx={12} ry={14} fill={eyes ? "#9CFF60" : "#C8B040"} />
                <ellipse cx={ex + look * 9} cy={0} rx={3} ry={12} fill="#101010" />
              </g>
            ))}
            {eyes && [-20, 20].map((ex) => <circle key={ex} cx={ex} cy={0} r={34} fill="#9CFF60" opacity={0.18} />)}
            <path d="M-6 18 L6 18 L0 26Z" fill="#C88A80" />
            {[-1, 1].map((d) => <path key={d} d={`M${d * 14} 24 l${d * 50} -8 M${d * 14} 28 l${d * 52} 6`} stroke="#E8E0D0" strokeWidth={2} />)}
          </g>
        </g>
      )}
    </g>
  );
};

/** Lớp tối phủ (đêm sâu) */
const Toi: React.FC<{ k: number; c?: string }> = ({ k, c = "#05060C" }) => <rect width={W} height={H} fill={c} opacity={k} />;

/* ================= 1. GIAN GIỮA ĐÁM TANG (Hải Dương 1997) =================
 * Vách đất, xà gỗ, ban thờ có ảnh bà, rèm trắng, đồng hồ quả lắc, cửa sổ chấn song; QUAN TÀI gỗ mộc trên hai ghế dài,
 * đầu quan tài phía TRÁI (bà ngồi dậy ở trái, quay đầu sang PHẢI về góc chú Tư); hai cây nến hai đầu; bát cơm quả trứng cắm đũa;
 * bát nước dưới gầm; chiếu, chai rượu, chén. Người canh ngồi chiếu: sit y≈1700 size≈560 (trái x≈.15, góc phải x≈.86).
 * variants: day (ban ngày, người viếng) · night (đèn điện vàng + nến) · candles (mất điện, chỉ nến) · dark (tối sâu)
 *   lid (nắp hé thêm) · open (nắp kéo ra nửa, thấy vải trắng phủ mặt) · face (vải tuột, lộ mặt) · slide (nắp trượt dần)
 *   cat (mèo ngồi trên nắp nhìn phải) · beam (mèo trên xà) · walk (mèo đi dọc nắp rồi nhảy) · fallen (một nến đổ tắt)
 *   rise (xác ngồi dậy, bóng in vách, đầu quay sang phải) · dawn (sáng xám) */
const QUAN_Y = 1040;
export const GianTang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day") || has("dawn");
  const candles = has("candles") || has("rise") || has("walk") || has("slide");
  const dark = has("dark") || has("rise");
  const lidOpen = has("slide") ? interpolate(f, [12, 70], [0.04, 0.5], clamp) : has("rise") ? 0.5 : has("open") || has("face") ? 0.42 : has("lid") ? 0.12 : 0.03;
  const fallen = has("fallen") || has("rise") || (has("slide") && f > 60);
  const wall = day ? "#8A7458" : "#4A3A2C";
  const flick = has("night") && !candles ? (Math.sin(f / 1.3) > 0.93 ? 0.6 : 1) : 1;
  return (
    <g>
      {/* hậu cảnh: vách đất trát rơm */}
      <rect width={W} height={H} fill={wall} />
      {Array.from({ length: 40 }).map((_, i) => (
        <path key={i} d={`M${(i * 137) % W} ${(i * 211) % 1300 + 160} l${16 + (i % 5) * 6} ${4 - (i % 3) * 4}`} stroke={day ? "#A89070" : "#5E4C3A"} strokeWidth={3} />
      ))}
      {[[180, 900, 150], [880, 640, 120], [560, 300, 90]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.5} fill={day ? "#7A6448" : "#3C2E22"} opacity={0.6} />)}
      {/* xà, rui */}
      <rect x={0} y={0} width={W} height={150} fill={day ? "#5A4030" : "#21180F"} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 100} y1={0} x2={i * 100 + 30} y2={150} stroke="#2E2216" strokeWidth={10} />)}
      <rect x={0} y={140} width={W} height={46} fill="#5E4026" stroke={LINE} strokeWidth={5} />
      
      {/* cửa sổ chấn song trái */}
      <g transform="translate(40 400)">
        <rect x={0} y={0} width={220} height={300} fill={day ? "#C8CCC4" : "#141C34"} stroke={LINE} strokeWidth={6} />
        {!day && <circle cx={150} cy={80} r={26} fill="#E8E4D0" opacity={0.8} />}
        {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={20 + i * 44} y={0} width={14} height={300} fill="#3A2A1C" stroke={LINE} strokeWidth={3} />)}
      </g>
      {has("beam") && <Meo x={150} y={712} s={0.62} look={1} />}
      {/* đồng hồ quả lắc phải */}
      <g transform="translate(900 360)">
        <rect x={-70} y={-90} width={140} height={300} rx={14} fill="#5A3620" stroke={LINE} strokeWidth={5} />
        <circle cx={0} cy={-20} r={56} fill="#EAE0C8" stroke={LINE} strokeWidth={4} />
        <line x1={0} y1={-20} x2={0} y2={-64} stroke={LINE} strokeWidth={5} />
        <line x1={0} y1={-20} x2={28} y2={-36} stroke={LINE} strokeWidth={7} />
        <g transform={`translate(0 60) rotate(${Math.sin(f / 9) * 14})`}>
          <line x1={0} y1={0} x2={0} y2={100} stroke="#C8A040" strokeWidth={4} />
          <circle cx={0} cy={110} r={18} fill="#D8B040" stroke={LINE} strokeWidth={3} />
        </g>
      </g>
      {/* rèm trắng tang buông hai bên ban thờ */}
      {[300, 780].map((x, i) => (
        <path key={x} d={`M${x - 70} 186 L${x + 70} 186 L${x + 70 + Math.sin(f / 30 + i) * 8} 820 Q${x} 860 ${x - 70 + Math.sin(f / 34 + i) * 8} 820Z`} fill="#ECE8DC" opacity={day ? 0.9 : 0.55} stroke="#B8B4A8" strokeWidth={3} />
      ))}
      {/* ban thờ + ảnh thờ bà */}
      <g transform="translate(540 600)">
        <rect x={-130} y={-260} width={260} height={320} fill="#1A1410" stroke={LINE} strokeWidth={8} />
        <rect x={-108} y={-238} width={216} height={276} fill={day ? "#B8B0A0" : "#6E685E"} />
        <circle cx={0} cy={-120} r={58} fill={day ? "#D8D0C0" : "#8A8478"} />
        <path d="M-50 -150 Q0 -200 50 -150 Q40 -180 0 -184 Q-40 -180 -50 -150Z" fill="#3A3434" />
        <path d="M-90 38 Q0 -60 90 38Z" fill="#4A4440" />
        <path d="M-24 -126 l12 0 M12 -126 l12 0 M-14 -90 q14 8 28 0" stroke="#2A2626" strokeWidth={4} />
        <path d="M-130 -260 L-60 -200 M130 -260 L60 -200" stroke="#1A1410" strokeWidth={22} />
        <rect x={-300} y={70} width={600} height={50} fill="#6A3A22" stroke={LINE} strokeWidth={6} />
        <rect x={-280} y={120} width={30} height={170} fill="#4A2A18" /><rect x={250} y={120} width={30} height={170} fill="#4A2A18" />
        <path d="M-40 70 L40 70 L30 10 L-30 10Z" fill="#8A7050" stroke={LINE} strokeWidth={4} />
        {[-14, 0, 14].map((xx, i) => <line key={xx} x1={xx} y1={10} x2={xx + (i - 1) * 6} y2={-80} stroke="#8A3A2A" strokeWidth={4} />)}
        {[-14, 0, 14].map((xx, i) => <path key={xx} d={`M${xx + (i - 1) * 6} -80 q${10 + Math.sin(f / 15 + i) * 14} -60 ${-6} -140`} stroke="#D8D0C4" strokeWidth={4} fill="none" opacity={0.4} />)}
        <circle cx={-170} cy={50} r={26} fill="#E8B030" stroke={LINE} strokeWidth={3} /><circle cx={-140} cy={56} r={22} fill="#8AA040" stroke={LINE} strokeWidth={3} />
        <rect x={160} y={-20} width={40} height={90} rx={10} fill="#E8E4DC" stroke={LINE} strokeWidth={3} />
      </g>
      {/* bóng đèn điện vàng treo (không khi mất điện) */}
      {!candles && !day && (
        <g>
          <line x1={540} y1={186} x2={540} y2={260} stroke={LINE} strokeWidth={3} />
          <circle cx={540} cy={280} r={22} fill="#FFE8A0" opacity={flick} />
          <Glow x={540} y={300} r={700} k={0.8 * flick} />
        </g>
      )}
      {/* nền nhà đất nện + gạch */}
      <path d={`M0 1330 L${W} 1330 L${W} ${H} L0 ${H}Z`} fill={day ? "#7A6248" : "#3A2C20"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1380 + i * 90} x2={W} y2={1380 + i * 90} stroke={day ? "#6A5440" : "#2E2218"} strokeWidth={4} />)}
      {/* bóng người ngồi dậy in vách (vẽ trước quan tài) */}
      {has("rise") && <BongVach f={f} />}
      {/* ghế dài kê quan tài */}
      {[230, 850].map((x) => (
        <g key={x}>
          <rect x={x - 110} y={QUAN_Y + 210} width={220} height={26} fill="#6A4A2E" stroke={LINE} strokeWidth={4} />
          <rect x={x - 100} y={QUAN_Y + 236} width={18} height={140} fill="#5A3E26" stroke={LINE} strokeWidth={3} />
          <rect x={x + 82} y={QUAN_Y + 236} width={18} height={140} fill="#5A3E26" stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      {/* bát nước dưới gầm */}
      <ellipse cx={540} cy={QUAN_Y + 360} rx={60} ry={18} fill="#B8C0C4" stroke={LINE} strokeWidth={3} />
      <ellipse cx={540} cy={QUAN_Y + 356} rx={44} ry={10} fill="#5A6E7A" />
      {/* QUAN TÀI gỗ mộc */}
      <QuanTai f={f} lidOpen={lidOpen} face={has("face")} rise={has("rise")} day={day} />
      {/* nến hai đầu */}
      <Nen x={70} y={QUAN_Y + 210} s={1} fallen={fallen} />
      <Nen x={1010} y={QUAN_Y + 210} s={1} out={has("dawn")} />
      {/* mèo */}
      {has("cat") && <Meo x={640} y={QUAN_Y - 18} s={1} look={1} />}
      {has("walk") && <MeoDi f={f} />}
      {/* tiền cảnh: chiếu, chai rượu, chén, mép cột */}
      <path d="M0 1640 L1080 1600 L1080 1920 L0 1920Z" fill={day ? "#C8B078" : "#6E5A38"} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={1660 + i * 28} x2={W} y2={1620 + i * 28} stroke={day ? "#A89058" : "#56462C"} strokeWidth={3} />)}
      <g transform="translate(980 1760)">
        <rect x={-26} y={-150} width={52} height={150} rx={14} fill="#C8D8C0" opacity={0.8} stroke={LINE} strokeWidth={3} />
        <rect x={-14} y={-190} width={28} height={44} fill="#C8D8C0" opacity={0.8} stroke={LINE} strokeWidth={3} />
        <rect x={-26} y={-70} width={52} height={70} rx={10} fill="#D8E0C8" opacity={0.5} />
        <path d="M-90 0 L-50 0 L-56 -30 L-84 -30Z" fill="#E8E4D8" stroke={LINE} strokeWidth={3} />
      </g>
      <rect x={-20} y={0} width={70} height={H} fill="#1A120A" />
      {/* ánh sáng */}
      {dark && <Toi k={0.35} />}
      {!day && !dark && <Toi k={candles ? 0.28 : 0.12} />}
      {has("dawn") && <path d={`M0 0 L420 0 L700 ${H} L0 ${H}Z`} fill="#C8D4E0" opacity={0.12} />}
      {has("rise") && <rect width={W} height={H} fill="#4060A0" opacity={0.12 + Math.sin(f / 5) * 0.03} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

/** quan tài: thân trước + nắp trượt sang phải theo lidOpen (0..1) */
const QuanTai: React.FC<{ f: number; lidOpen: number; face?: boolean; rise?: boolean; day?: boolean }> = ({ lidOpen, face, rise, day, f }) => {
  const x0 = 110, x1 = 970, top = QUAN_Y, bot = QUAN_Y + 210;
  const shift = lidOpen * 520;
  const wood = day ? "#A8804E" : "#7A5A38";
  return (
    <g>
      {/* lòng quan tài (thấy khi nắp mở) */}
      <path d={`M${x0 + 20} ${top - 50} L${x1 - 20} ${top - 50} L${x1} ${top} L${x0} ${top}Z`} fill="#1A120C" />
      <path d={`M${x0 + 40} ${top - 44} L${x0 + 520} ${top - 44} L${x0 + 520} ${top - 6} L${x0 + 30} ${top - 6}Z`} fill="#E8E4D8" />
      {(face || rise) && !rise && (
        <g transform={`translate(${x0 + 120} ${top - 30})`}>
          <ellipse rx={58} ry={34} fill="#B8B4A8" stroke={LINE} strokeWidth={3} />
          <path d="M-58 -6 Q-40 -40 0 -40 Q30 -40 50 -20" fill="#8A8A88" />
          <path d="M-26 -4 q10 -6 20 0 M10 -6 q10 -6 20 0" stroke="#3A3A3A" strokeWidth={4} fill="none" />
          <ellipse cx={-16} cy={-2} rx={6} ry={3} fill="#D8D8D0" /><ellipse cx={20} cy={-4} rx={6} ry={3} fill="#D8D8D0" />
        </g>
      )}
      {/* thân trước */}
      <path d={`M${x0} ${top} L${x1} ${top} L${x1 - 20} ${bot} L${x0 + 20} ${bot}Z`} fill={wood} stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${x0 + 20} ${top + 30 + i * 36} Q540 ${top + 40 + i * 36} ${x1 - 20} ${top + 28 + i * 36}`} stroke="#5A3E24" strokeWidth={3} fill="none" opacity={0.6} />)}
      <rect x={x0 + 60} y={top + 70} width={110} height={70} fill="none" stroke="#3A2A18" strokeWidth={4} />
      <text x={x0 + 115} y={top + 122} fontSize={46} textAnchor="middle" fill="#C8A040" fontFamily="serif">壽</text>
      {/* nắp */}
      <g transform={`translate(${shift} ${-lidOpen * 24})`}>
        <path d={`M${x0 - 10} ${top + 4} L${x1 + 10} ${top + 4} L${x1 - 14} ${top - 56} L${x0 + 14} ${top - 56}Z`} fill={day ? "#B48A58" : "#86643E"} stroke={LINE} strokeWidth={6} />
        <path d={`M${x0 + 30} ${top - 26} L${x1 - 30} ${top - 26}`} stroke="#5A3E24" strokeWidth={3} />
        {/* bát cơm quả trứng cắm đũa ở đầu nắp */}
        <g transform={`translate(${x0 + 90} ${top - 40})`}>
          <path d="M-40 0 L40 0 L28 -36 L-28 -36Z" fill="#E8E4DC" stroke={LINE} strokeWidth={3} />
          <ellipse cx={0} cy={-40} rx={34} ry={14} fill="#F4F0E8" />
          <ellipse cx={0} cy={-56} rx={14} ry={18} fill="#F8F4EC" stroke={LINE} strokeWidth={2} />
          <line x1={-6} y1={-70} x2={-12} y2={-140} stroke="#C8A060" strokeWidth={5} />
          <line x1={6} y1={-70} x2={12} y2={-140} stroke="#C8A060" strokeWidth={5} />
        </g>
      </g>
      {rise && <XacNgoi f={f} />}
    </g>
  );
};

/** xác bà ngồi dậy ở đầu trái quan tài: nhô lên (0–40), đầu quay sang phải (50–110) */
const XacNgoi: React.FC<{ f: number }> = ({ f }) => {
  const up = interpolate(f, [6, 44], [180, 0], clamp);
  const turn = interpolate(f, [56, 110], [0, 1], clamp);
  return (
    <g transform={`translate(230 ${QUAN_Y - 40 + up})`}>
      {/* áo liệm trắng */}
      <path d="M-120 60 Q-110 -150 0 -170 Q110 -150 120 60Z" fill="#D8D4C8" stroke={LINE} strokeWidth={5} />
      <path d="M-30 -160 L0 -100 L30 -160" stroke="#B8B4A8" strokeWidth={4} fill="none" />
      {/* vải trắng tuột vắt vai */}
      <path d="M40 -150 Q140 -100 130 40 L90 50 Q100 -60 20 -120Z" fill="#EEEAE0" opacity={0.9} stroke="#B8B4A8" strokeWidth={3} />
      {/* tay bám thành */}
      <path d="M-120 40 Q-150 60 -140 90" stroke="#8E978C" strokeWidth={26} strokeLinecap="round" fill="none" />
      <g transform="translate(0 -250)">
        {/* tóc bạc xõa dài, bết */}
        <path d="M-92 -20 Q-96 -110 0 -112 Q96 -110 92 -20 L110 200 L70 150 L60 230 L30 170 L-40 180 L-70 240 L-80 150 L-116 210Z" fill="#C8C6BE" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-84 + i * 18} -90 q${-6 + (i % 3) * 4} 140 ${-10 + (i % 4) * 6} 290`} stroke="#9A9890" strokeWidth={3} fill="none" />)}
        {/* mặt xám xanh, quay dần sang phải */}
        <g transform={`translate(${turn * 30} 0)`}>
          <ellipse rx={70} ry={92} fill="#8E978C" stroke={LINE} strokeWidth={5} />
          <path d="M-70 -10 Q-40 -70 0 -76 Q40 -70 70 -10 Q50 -46 0 -50 Q-50 -46 -70 -10Z" fill="#C8C6BE" />
          {/* hốc mắt đen sâu, con ngươi trắng nhỏ nhìn sang phải */}
          {[-26, 26].map((ex) => (
            <g key={ex}>
              <ellipse cx={ex} cy={0} rx={22} ry={18} fill="#050404" />
              <circle cx={ex + 6 + turn * 8} cy={0} r={4} fill="#F4F4E8" />
            </g>
          ))}
          <path d="M-50 -24 l18 10 M50 -24 l-18 10" stroke="#3A3E38" strokeWidth={4} />
          <path d="M0 10 l-5 22 l8 0" stroke="#4E564C" strokeWidth={4} fill="none" />
          {/* miệng há đen */}
          <ellipse cx={0} cy={56} rx={18} ry={26} fill="#0A0606" stroke="#3A2A2A" strokeWidth={3} />
          <path d="M-48 30 q8 40 26 56 M48 30 q-8 40 -26 56 M-30 -60 q10 20 0 40" stroke="#5E665C" strokeWidth={3} fill="none" />
          {/* ánh nến hắt từ dưới */}
          <ellipse cx={0} cy={70} rx={70} ry={40} fill="#FFB060" opacity={0.18} />
        </g>
      </g>
    </g>
  );
};

/** bóng khổng lồ người ngồi dậy in lên vách, run theo ngọn nến */
const BongVach: React.FC<{ f: number }> = ({ f }) => {
  const up = interpolate(f, [6, 44], [400, 0], clamp);
  const turn = interpolate(f, [56, 110], [0, 1], clamp);
  return (
    <g opacity={0.75} transform={`translate(${380 + Math.sin(f / 2.5) * 8} ${520 + up}) scale(2.3)`} style={{ filter: "blur(5px)" }}>
      <path d="M-120 200 Q-110 -40 0 -60 Q110 -40 120 200Z" fill="#0A0604" />
      <ellipse cx={turn * 30} cy={-150} rx={80} ry={94} fill="#0A0604" />
      <circle cx={-50 - turn * 20} cy={-230} r={34} fill="#0A0604" />
    </g>
  );
};

/** mèo đi dọc nắp quan tài từ trái sang phải rồi nhảy qua */
const MeoDi: React.FC<{ f: number }> = ({ f }) => {
  const x = interpolate(f, [0, 70], [170, 860], clamp);
  const jump = interpolate(f, [70, 84, 100], [0, -220, 120], clamp);
  const jx = interpolate(f, [70, 100], [0, 200], clamp);
  return <Meo x={x + jx} y={QUAN_Y - 50 + jump} s={0.9} walk eyes />;
};

/* ================= 2. BUỒNG KHO CÓ HÌNH NHÂN (Nam Định 2004) =================
 * Buồng kho vách đất, cửa sổ con có song; giường tre giữa; nến trên ghế đẩu; chum, bao tải, nong nia, bó nan tre, giấy bản.
 * Hình nhân giấy cỡ trẻ mười tuổi ngồi trên giường (x≈540, y≈1180): áo hoa đỏ thật, tóc thật, mặt giấy vẽ mực.
 * Người: mẹ ngồi cạnh sit x≈.25 y≈1560 size 560 · đứng cửa x≈.82 y≈1720 size 620.
 * variants: peek (nhìn qua khe cửa, hình nhân quay lưng) · turn (đầu giấy quay lại) · front (hình nhân nhìn thẳng, mâm lễ) · empty (giường trống)
 *   day · old (bây giờ: người đàn bà tóc bạc ngồi quay mặt vào tường) · oldTurn (đầu quay lại chậm, tắt tối trước khi thấy mặt) */
export const BuongKhoHN: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const old = has("old") || has("oldTurn");
  const day = has("day") || old;
  const peek = has("peek") || (has("turn") && !has("open"));
  const back = has("peek");
  const turn = has("turn") ? interpolate(f, [18, 60], [0, 1], clamp) : has("front") || has("open") ? 1 : 0;
  return (
    <g>
      <rect width={W} height={H} fill={day ? "#7A6A56" : "#3A2E24"} />
      {Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M${(i * 151) % W} ${(i * 197) % 1200 + 120} l${18 + (i % 4) * 5} ${3 - (i % 3) * 3}`} stroke={day ? "#8E7C66" : "#4A3C2E"} strokeWidth={3} />)}
      <rect x={0} y={0} width={W} height={120} fill="#1E160E" />
      {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={i * 110} y1={0} x2={i * 110 + 26} y2={120} stroke="#120C06" strokeWidth={9} />)}
      {/* cửa sổ con song tre */}
      <g transform="translate(700 300)">
        <rect width={200} height={200} fill={day ? "#B8C0C0" : "#101830"} stroke={LINE} strokeWidth={5} />
        {[30, 80, 130, 170].map((x) => <rect key={x} x={x} y={0} width={12} height={200} fill="#4A3826" />)}
      </g>
      {day && <path d="M700 500 L900 500 L1000 1500 L560 1500Z" fill="#D8E0E8" opacity={0.12} />}
      {/* nong nia, bó nan tre, giấy bản cuộn dựng vách */}
      <circle cx={150} cy={620} r={150} fill="#B89A60" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={150} cy={620} r={20 + i * 17} fill="none" stroke="#8A6E40" strokeWidth={3} />)}
      <g transform="translate(330 1100) rotate(-8)">
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 9} y={-620} width={6} height={620} fill="#C8A868" stroke="#8A6E40" strokeWidth={1} />)}
        <rect x={-6} y={-400} width={90} height={14} fill="#6A4A2A" />
      </g>
      <g transform="translate(960 1180)">
        <rect x={-40} y={-260} width={80} height={260} fill="#EDE6D2" stroke={LINE} strokeWidth={4} />
        <rect x={-36} y={-330} width={72} height={80} fill="#E0D8C0" stroke={LINE} strokeWidth={3} transform="rotate(10)" />
      </g>
      {/* nền */}
      <path d={`M0 1260 L${W} 1260 L${W} ${H} L0 ${H}Z`} fill={day ? "#6A5A46" : "#2A2018"} />
      {/* chum, bao tải */}
      <g transform="translate(120 1480)">
        <ellipse cx={0} cy={0} rx={110} ry={22} fill="#000" opacity={0.3} />
        <path d="M-80 0 Q-130 -150 -60 -230 L60 -230 Q130 -150 80 0Z" fill="#6A4A34" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-232} rx={64} ry={16} fill="#3A2A1C" stroke={LINE} strokeWidth={4} />
      </g>
      <path d="M840 1500 Q820 1360 880 1320 Q960 1300 1010 1340 Q1060 1400 1040 1500Z" fill="#A08A62" stroke={LINE} strokeWidth={5} />
      {/* giường tre */}
      <g>
        <rect x={250} y={1200} width={580} height={40} fill="#A88850" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={258 + i * 48} y1={1202} x2={258 + i * 48} y2={1238} stroke="#7A6038" strokeWidth={3} />)}
        {[262, 800].map((x) => <rect key={x} x={x} y={1240} width={22} height={170} fill="#8A6A3A" stroke={LINE} strokeWidth={3} />)}
      </g>
      {/* mâm lễ trước hình nhân */}
      {!old && !back && !has("empty") && (
        <g transform="translate(540 1600)">
          <ellipse cx={0} cy={40} rx={260} ry={30} fill="#000" opacity={0.3} />
          <path d="M-60 30 L60 30 L46 -20 L-46 -20Z" fill="#8A7050" stroke={LINE} strokeWidth={4} />
          {[-12, 0, 12].map((xx, i) => <g key={xx}><line x1={xx} y1={-20} x2={xx + (i - 1) * 5} y2={-110} stroke="#8A3A2A" strokeWidth={4} /><path d={`M${xx + (i - 1) * 5} -110 q${10 + Math.sin(f / 14 + i) * 12} -50 -6 -110`} stroke="#D8D0C4" strokeWidth={3} fill="none" opacity={0.4} /></g>)}
          <ellipse cx={150} cy={20} rx={60} ry={16} fill="#E8E4DC" stroke={LINE} strokeWidth={3} />
          {[[-16, 0], [8, 6], [24, -4], [-4, 10]].map(([x, y], i) => <path key={i} d={`M${150 + x} ${18 + y} q6 -6 12 0`} stroke="#E0C8B0" strokeWidth={4} fill="none" />)}
          <rect x={-250} y={-4} width={140} height={40} fill="#E8D890" stroke={LINE} strokeWidth={3} transform="rotate(-6)" />
          {[0, 1, 2].map((i) => <line key={i} x1={-240} y1={8 + i * 10} x2={-130} y2={0 + i * 10} stroke="#8A2A1A" strokeWidth={2} />)}
          <path d="M200 -10 l50 50 M250 -10 l-50 50" stroke="#8A8A90" strokeWidth={6} />
        </g>
      )}
      {/* hình nhân / người đàn bà */}
      {!old && !has("empty") && <HinhNhan x={540} y={1210} s={1} turn={turn} back={back && !has("turn")} />}
      {old && <BaGia f={f} turning={has("oldTurn")} />}
      {/* nến trên ghế đẩu */}
      {!day && (
        <g transform={`translate(${peek ? 640 : 830} 1500)`}>
          <rect x={-60} y={-20} width={120} height={20} fill="#6A4A2A" stroke={LINE} strokeWidth={3} />
          {[-50, 40].map((x) => <rect key={x} x={x} y={0} width={12} height={110} fill="#5A3E22" />)}
          <Nen x={0} y={-20} s={0.7} h={140} />
        </g>
      )}
      {!day && <Toi k={0.2} />}
      {/* khe cửa: hai cánh cửa gỗ đen che hai bên */}
      {peek && (
        <g>
          <rect x={0} y={0} width={360} height={H} fill="#0C0806" />
          <rect x={720} y={0} width={360} height={H} fill="#0C0806" />
          {[340, 720].map((x) => <rect key={x} x={x} y={0} width={20} height={H} fill="#2A1E14" />)}
          <rect x={360} y={0} width={360} height={H} fill="none" stroke="#000" strokeWidth={40} style={{ filter: "blur(16px)" }} />
        </g>
      )}
      {has("oldTurn") && <rect width={W} height={H} fill="#000" opacity={interpolate(f, [70, 86], [0, 1], clamp)} />}
    </g>
  );
};

/** hình nhân giấy: turn 0 = quay lưng (thấy tóc), 1 = nhìn thẳng */
const HinhNhan: React.FC<{ x: number; y: number; s?: number; turn: number; back?: boolean }> = ({ x, y, s = 1, turn }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 40) * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`}>
      {/* chân giấy, nan tre lộ */}
      <rect x={-70} y={-20} width={50} height={120} fill="#EDE3C8" stroke={LINE} strokeWidth={3} />
      <rect x={20} y={-20} width={50} height={120} fill="#EDE3C8" stroke={LINE} strokeWidth={3} />
      <line x1={-45} y1={-20} x2={-45} y2={110} stroke="#A8884A" strokeWidth={3} />
      <line x1={45} y1={-20} x2={45} y2={110} stroke="#A8884A" strokeWidth={3} />
      {/* áo hoa đỏ thật */}
      <path d="M-110 0 L-90 -250 Q0 -290 90 -250 L110 0Z" fill="#B8242A" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={-80 + (i % 6) * 32} cy={-230 + Math.floor(i / 6) * 70 + (i % 2) * 18} r={7} fill="#F4E8E0" />)}
      {/* tay giấy cứng đơ */}
      <path d="M-92 -240 L-150 -60 L-120 -50 L-74 -200" fill="#B8242A" stroke={LINE} strokeWidth={4} />
      <path d="M92 -240 L150 -60 L120 -50 L74 -200" fill="#B8242A" stroke={LINE} strokeWidth={4} />
      <ellipse cx={-136} cy={-46} rx={18} ry={22} fill="#EDE3C8" stroke={LINE} strokeWidth={3} />
      <ellipse cx={136} cy={-46} rx={18} ry={22} fill="#EDE3C8" stroke={LINE} strokeWidth={3} />
      {/* đầu */}
      <g transform="translate(0 -360)">
        <ellipse rx={86} ry={100} fill="#EDE3C8" stroke={LINE} strokeWidth={5} />
        {/* mặt vẽ mực hiện theo turn */}
        <g opacity={turn}>
          <circle cx={-32} cy={-6} r={18} fill="#0A0A0A" />
          <circle cx={32} cy={-6} r={18} fill="#0A0A0A" />
          <circle cx={-28} cy={-12} r={4} fill="#FFFFFF" />
          <circle cx={36} cy={-12} r={4} fill="#FFFFFF" />
          <path d="M-50 -34 q18 -10 36 0 M14 -34 q18 -10 36 0" stroke="#0A0A0A" strokeWidth={6} fill="none" />
          <circle cx={-52} cy={30} r={14} fill="#E89090" opacity={0.7} />
          <circle cx={52} cy={30} r={14} fill="#E89090" opacity={0.7} />
          <path d="M-20 50 Q0 66 20 50 Q0 58 -20 50Z" fill="#D01020" stroke="#8A0A10" strokeWidth={3} />
        </g>
        {/* tóc thật: phủ cả đầu khi quay lưng, rẽ ngôi khi nhìn thẳng */}
        <path d={`M-92 10 Q-100 -110 0 -112 Q100 -110 92 10 L96 220 L60 230 L50 40 Q${turn ? 40 : 0} ${turn ? -60 : 60} 0 ${turn ? -80 : 70} Q${turn ? -40 : 0} ${turn ? -60 : 60} -50 40 L-40 120 L-96 110Z`} fill="#141012" stroke={LINE} strokeWidth={3} opacity={1} />
        {/* chỗ tóc bị cắt cụt (bên phải) */}
        <path d="M60 230 L96 220 L94 140 L70 150Z" fill="#B8242A" />
        <path d="M70 150 l6 -8 l6 6 l6 -8 l6 6" stroke="#141012" strokeWidth={4} fill="none" />
      </g>
    </g>
  );
};

/** người đàn bà tóc bạc ngồi thẳng lưng quay mặt vào tường (bây giờ); turning: đầu quay chậm sang trái */
const BaGia: React.FC<{ f: number; turning?: boolean }> = ({ f, turning }) => {
  const t = turning ? interpolate(f, [10, 80], [0, 0.6], clamp) : 0;
  return (
    <g transform="translate(540 1210)">
      <ellipse cx={0} cy={10} rx={160} ry={20} fill="#000" opacity={0.3} />
      <path d="M-130 0 Q-130 -260 0 -280 Q130 -260 130 0Z" fill="#5A4636" stroke={LINE} strokeWidth={5} />
      <path d="M-60 -10 L-50 -150 M60 -10 L50 -150" stroke="#4A3828" strokeWidth={6} />
      <g transform={`translate(${-t * 40} -360) rotate(${-t * 14})`}>
        <ellipse rx={78} ry={90} fill="#8A7A6A" stroke={LINE} strokeWidth={5} />
        <path d="M-82 10 Q-90 -96 0 -98 Q90 -96 82 10 Q60 -40 0 -44 Q-60 -40 -82 10Z" fill="#C8C4BC" stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={-40} r={40} fill="#C8C4BC" stroke={LINE} strokeWidth={4} />
        {/* mép má lộ ra khi quay */}
        <path d={`M${-78} 0 Q${-78 - t * 20} 60 ${-40} 86`} stroke="#B89C84" strokeWidth={t * 30} fill="none" opacity={t > 0.1 ? 1 : 0} />
      </g>
      {/* hai tay đặt trên đùi */}
      <ellipse cx={-50} cy={-30} rx={30} ry={18} fill="#C8A488" stroke={LINE} strokeWidth={3} />
      <ellipse cx={50} cy={-30} rx={30} ry={18} fill="#C8A488" stroke={LINE} strokeWidth={3} />
    </g>
  );
};

/* ================= 3. AO ĐẦU XÓM ĐÊM (Nam Định 2004) =================
 * Ao lớn phủ bèo, cây gạo già bên trái, lũy tre phải, mái nhà xa có cửa sổ sáng; bờ cỏ, lau sậy tiền cảnh.
 * Người đứng bờ: x≈.2–.8, y≈1800, size≈560. variants: red (trăng rằm đỏ quạch) · na (bé gái đứng dưới nước đến gối, quay lưng)
 *   two (hai đứa bé nước đến ngực cầm tay nhau; mặt nước chỉ in một bóng) · day (ban ngày âm u) */
export const AoXom: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  const moonC = has("red") ? "#E07A4A" : "#F0ECD0";
  return (
    <g>
      <defs>
        <linearGradient id="aoxom-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={day ? "#8A9AA4" : has("red") ? "#2A1014" : "#0A1024"} />
          <stop offset="100%" stopColor={day ? "#B8C0C0" : has("red") ? "#5A2A20" : "#24304A"} />
        </linearGradient>
      </defs>
      <rect width={W} height={900} fill="url(#aoxom-sky)" />
      {!day && <circle cx={760} cy={260} r={110} fill={moonC} />}
      {!day && <circle cx={760} cy={260} r={220} fill={moonC} opacity={0.12} />}
      {/* mái nhà xa, cửa sổ sáng */}
      <path d="M380 860 L480 780 L620 780 L700 860Z" fill="#0E0E14" />
      <rect x={400} y={860} width={280} height={60} fill="#14141C" />
      <rect x={520} y={870} width={30} height={30} fill="#FFC060" opacity={0.85} />
      {/* lũy tre phải */}
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${860 + i * 26} 920 Q${880 + i * 26 + Math.sin(f / 30 + i) * 10} 600 ${820 + i * 30} ${380 + (i % 3) * 40}`} stroke="#0A0E0A" strokeWidth={14} fill="none" />
      ))}
      <ellipse cx={980} cy={560} rx={200} ry={260} fill="#0A0E0A" />
      {/* cây gạo già trái */}
      <path d="M90 940 L130 420 Q100 300 40 220 M130 420 Q200 300 300 260 M120 600 Q40 540 -20 560" stroke="#0E0A08" strokeWidth={46} fill="none" strokeLinecap="round" />
      {[[40, 220], [300, 260], [200, 330], [-10, 560]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={70} fill="#120E0C" />)}
      {[[60, 200], [290, 240], [210, 310]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill="#B02020" opacity={0.8} />)}
      {/* mặt ao */}
      <rect x={0} y={900} width={W} height={850} fill={day ? "#4A5A52" : has("red") ? "#2A1A1A" : "#101A26"} />
      {!day && <rect x={700} y={920} width={120} height={700} fill={moonC} opacity={0.12} style={{ filter: "blur(10px)" }} />}
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M${(i * 173) % W - 60} ${960 + i * 46} q60 ${-6 + Math.sin(f / 18 + i) * 6} 120 0`} stroke={day ? "#6A7A72" : "#3A4A5A"} strokeWidth={3} fill="none" opacity={0.7} />
      ))}
      {[[120, 1000, 140], [380, 1080, 90], [880, 1040, 160], [240, 1300, 120], [960, 1420, 110]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x + Math.sin(f / 50 + i) * 6} cy={y} rx={r} ry={r * 0.22} fill={day ? "#4E7040" : "#1A2E1E"} />
      ))}
      {has("na") && <BeDuoiNuoc x={600} y={1420} s={0.9} shirt="#D8D4C8" deep={0.22} />}
      {has("two") && (
        <g>
          <BeDuoiNuoc x={470} y={1520} s={1.25} shirt="#D8D4C8" deep={0.5} />
          <BeDuoiNuoc x={700} y={1520} s={1.25} shirt="#B8242A" deep={0.5} paper />
          <path d="M540 1340 L630 1340" stroke="#D8C8A8" strokeWidth={18} strokeLinecap="round" />
          {/* bóng nước chỉ in một đứa */}
          <g opacity={0.3} transform="translate(470 1540) scale(1.25 -0.7)"><path d="M-80 0 L-66 -150 Q0 -180 66 -150 L80 0Z" fill="#D8D4C8" /><ellipse cx={0} cy={-230} rx={62} ry={72} fill="#1A1412" /></g>
        </g>
      )}
      {/* bờ cỏ, lau tiền cảnh */}
      <path d={`M0 1720 Q300 1680 600 1720 Q860 1750 ${W} 1700 L${W} ${H} L0 ${H}Z`} fill={day ? "#3E4E30" : "#0C140C"} />
      {Array.from({ length: 22 }).map((_, i) => (
        <path key={i} d={`M${i * 52} ${H} Q${i * 52 + 10 + Math.sin(f / 22 + i) * 12} ${1700 - (i % 4) * 60} ${i * 52 + 24} ${1580 - (i % 5) * 50}`} stroke={day ? "#2E3A22" : "#060A06"} strokeWidth={8} fill="none" />
      ))}
      {!day && <Toi k={0.12} />}
    </g>
  );
};

/** bé gái đứng dưới nước quay lưng: deep = phần ngập (0..1); paper: đứa giấy, tóc đen dày, mép giấy sáng */
const BeDuoiNuoc: React.FC<{ x: number; y: number; s?: number; shirt: string; deep: number; paper?: boolean }> = ({ x, y, s = 1, shirt, deep, paper }) => {
  const f = useCurrentFrame();
  const cut = 300 * (1 - deep);
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 20) * 3}) scale(${s})`}>
      <defs><clipPath id={`clip-be-${x}`}><rect x={-200} y={-600} width={400} height={600 - 300 + cut} /></clipPath></defs>
      <g clipPath={`url(#clip-be-${x})`}>
        <rect x={-50} y={-160} width={36} height={160} fill={paper ? "#EDE3C8" : "#D8B898"} />
        <rect x={14} y={-160} width={36} height={160} fill={paper ? "#EDE3C8" : "#D8B898"} />
        <path d="M-80 -150 L-66 -340 Q0 -370 66 -340 L80 -150Z" fill={shirt} stroke={LINE} strokeWidth={4} />
        {paper && Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-50 + (i % 5) * 25} cy={-320 + Math.floor(i / 5) * 70} r={6} fill="#F4E8E0" />)}
        <ellipse cx={0} cy={-420} rx={62} ry={72} fill="#141012" />
        <path d="M-64 -420 L-70 -240 L-30 -250 L-20 -360 M64 -420 L70 -260 L30 -260" fill="#141012" />
      </g>
      <ellipse cx={0} cy={-300 + cut} rx={110} ry={16} fill="none" stroke="#8A9AAA" strokeWidth={3} opacity={0.6} />
    </g>
  );
};

/* ================= 4. CẬN CẢNH (bg "kdCan", variant = tên) ================= */
const Nn: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

/** bàn tay người chết bám mép quan tài; trong khoảng tối phía trên, hai đốm mắt; nến đổ */
const TayBam: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [4, 30], [160, 0], clamp);
  const grip = interpolate(f, [20, 40], [0, 1], clamp);
  const eye = interpolate(f, [30, 60], [0, 1], clamp);
  return (
    <g>
      <Nn c="#0A0604" />
      <Glow x={980} y={1500} r={900} k={0.9} />
      {/* đôi mắt trong lòng quan tài tối */}
      <g opacity={eye * 0.9}>
        {[400, 640].map((x) => <g key={x}><ellipse cx={x} cy={560} rx={34} ry={14} fill="#C8CCB8" /><circle cx={x + 8} cy={560} r={8} fill="#1A1A14" /></g>)}
      </g>
      {/* thành quan tài */}
      <path d="M0 1180 L1080 1060 L1080 1920 L0 1920Z" fill="#6A4A2E" stroke={LINE} strokeWidth={8} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${1250 + i * 120} Q540 ${1200 + i * 110} 1080 ${1130 + i * 110}`} stroke="#4A321E" strokeWidth={5} fill="none" />)}
      <path d="M0 1180 L1080 1060 L1080 990 L0 1110Z" fill="#86643E" stroke={LINE} strokeWidth={6} />
      {/* bàn tay xám, móng dài tím, các ngón quặp vào mép gỗ */}
      <g transform={`translate(520 ${1060 + up}) scale(1.7)`}>
        <path d="M-120 -420 Q-110 -200 -96 -40 L70 -40 Q70 -200 60 -420Z" fill="#D8D4C8" opacity={0.95} />
        <path d="M-110 -60 Q-104 -30 -96 -10 L70 -12 Q78 -40 70 -60Z" fill="#B8B4A8" />
        <path d="M-104 -10 Q-130 20 -116 50 L90 50 Q104 10 80 -12Z" fill="#9C988E" stroke={LINE} strokeWidth={4} />
        {[-100, -52, -4, 44].map((x, i) => (
          <g key={i}>
            <path d={`M${x} 40 q8 ${30 + grip * 20} 4 ${60 + grip * 20}`} stroke="#9C988E" strokeWidth={28} strokeLinecap="round" fill="none" />
            <path d={`M${x + 4} ${96 + grip * 40} l4 ${16 + grip * 6}`} stroke="#3A2A4A" strokeWidth={14} strokeLinecap="round" />
            <path d={`M${x - 8} 70 q8 4 16 0`} stroke="#6A665E" strokeWidth={3} fill="none" />
          </g>
        ))}
        <path d="M80 0 Q120 30 108 70" stroke="#9C988E" strokeWidth={26} strokeLinecap="round" fill="none" />
        <path d="M-90 10 q40 -16 80 0 M-60 -20 q30 -10 60 0" stroke="#7A766E" strokeWidth={3} fill="none" />
        {/* vết cào trên mép gỗ */}
        {[-90, -40, 10, 60].map((x) => <path key={x} d={`M${x} 60 l-6 50`} stroke="#3A2414" strokeWidth={4} opacity={grip} />)}
      </g>
      <g transform="translate(860 1500) rotate(72)">
        <rect x={-20} y={-280} width={40} height={280} fill="#F2EEE2" stroke={LINE} strokeWidth={4} />
        <path d={`M0 -280 q${10 + Math.sin(f / 10) * 6} -60 -6 -160`} stroke="#C8C4BC" strokeWidth={5} fill="none" opacity={0.5} />
      </g>
      <rect width={W} height={H} fill="#203060" opacity={0.14} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/** mặt bà trong quan tài, mắt hé nhìn nghiêng */
const MatHe: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [10, 50], [0.3, 1], clamp);
  return (
    <g>
      <Nn c="#E8E4D8" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${i * 170} Q540 ${i * 170 + 40} 1080 ${i * 170}`} stroke="#D0CCC0" strokeWidth={6} fill="none" />)}
      <g transform="translate(540 980)">
        <ellipse rx={380} ry={470} fill="#B6B2A8" stroke={LINE} strokeWidth={8} />
        <path d="M-380 -60 Q-380 -470 0 -480 Q380 -470 380 -60 Q300 -320 0 -330 Q-300 -320 -380 -60Z" fill="#A8A6A2" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-300 + i * 60} -380 q30 60 20 140`} stroke="#8E8C88" strokeWidth={3} fill="none" />)}
        {[-150, 150].map((ex) => (
          <g key={ex} transform={`translate(${ex} -20)`}>
            <ellipse rx={90} ry={44 * open} fill="#D8D8CE" stroke={LINE} strokeWidth={6} />
            <circle cx={40} cy={4} r={34 * open} fill="#8A8E90" />
            <circle cx={40} cy={4} r={14 * open} fill="#3A3E40" />
            <path d={`M-96 ${-30 * open} Q0 ${-70 * open} 96 ${-30 * open}`} stroke="#6A6660" strokeWidth={10} fill="none" />
          </g>
        ))}
        <path d="M-260 -120 l120 -20 M140 -140 l120 20" stroke="#6A6660" strokeWidth={10} />
        <path d="M0 40 l-30 130 l50 0" stroke="#7A7670" strokeWidth={8} fill="none" />
        <path d="M-110 280 Q0 250 110 280" stroke="#4A3A3A" strokeWidth={12} fill="none" />
        {[-1, 1].map((d) => <path key={d} d={`M${d * 220} 120 q${-d * 20} 120 ${-d * 80} 200`} stroke="#8A8680" strokeWidth={5} fill="none" />)}
      </g>
      <path d="M0 1500 Q540 1380 1080 1500 L1080 1920 L0 1920Z" fill="#F0ECE2" stroke="#C8C4B8" strokeWidth={5} />
      <rect width={W} height={H} fill="#3A5070" opacity={0.15} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/** gối vải nâu cũ, đường khâu chỉ đen mới */
const GoiChiDen: React.FC<{ torn?: boolean }> = ({ torn }) => (
  <g>
    <Nn c="#2A1E14" />
    <Glow x={300} y={500} r={900} k={0.7} />
    <path d="M0 1500 L1080 1400 L1080 1920 L0 1920Z" fill="#7A5A38" />
    <g transform="translate(540 1000) rotate(-6)">
      <rect x={-420} y={-260} width={840} height={520} rx={120} fill="#8A6A4A" stroke={LINE} strokeWidth={8} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-380 ${-200 + i * 50} Q0 ${-180 + i * 50} 380 ${-200 + i * 50}`} stroke="#7A5A3A" strokeWidth={4} fill="none" />)}
      {[[-200, -80], [120, 60], [-40, 160]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={70} ry={30} fill="#6E5236" opacity={0.6} />)}
      {/* đường khâu chỉ cũ nâu nhạt */}
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-400 + i * 30} y1={-250} x2={-386 + i * 30} y2={-250} stroke="#B8A080" strokeWidth={5} />)}
      {/* đường khâu chỉ đen mới, vụng */}
      {!torn && Array.from({ length: 12 }).map((_, i) => <line key={i} x1={400} y1={-180 + i * 32} x2={388 + (i % 2) * 18} y2={-166 + i * 32} stroke="#0A0A0A" strokeWidth={7} strokeLinecap="round" />)}
      {torn && (
        <g>
          <path d="M392 -200 Q420 0 392 200 L330 160 Q360 0 330 -160Z" fill="#1A120C" />
          {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={360 + Math.sin(i) * 30} cy={-150 + i * 34} r={20} fill="#E8E4DC" opacity={0.85} />)}
          {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M400 ${-160 + i * 70} l30 -14`} stroke="#0A0A0A" strokeWidth={4} />)}
        </g>
      )}
    </g>
  </g>
);

/** bàn tay đàn ông quấn băng gạc thấm vàng, ló ba vệt cào; cạnh chén rượu */
const TayBang: React.FC = () => (
  <g>
    <Nn c="#2A2018" />
    <Glow x={300} y={500} r={900} k={0.8} />
    <path d="M0 1300 L1080 1240 L1080 1920 L0 1920Z" fill="#6E5A38" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1340 + i * 76} x2={W} y2={1290 + i * 76} stroke="#56462C" strokeWidth={4} />)}
    <g transform="translate(860 1420)"><path d="M-70 0 L70 0 L56 -80 L-56 -80Z" fill="#E8E4D8" stroke={LINE} strokeWidth={4} /><ellipse cx={0} cy={-80} rx={56} ry={12} fill="#C8B870" /></g>
    <g transform="translate(470 1000) rotate(-20) scale(1.25)">
      {/* cẳng tay áo ca rô */}
      <path d="M-120 520 L-90 120 L110 120 L140 520Z" fill="#3A5A8A" stroke={LINE} strokeWidth={6} />
      {[0, 1, 2].map((i) => <line key={i} x1={-100 + i * 80} y1={140} x2={-90 + i * 80} y2={510} stroke="#C83A3A" strokeWidth={8} />)}
      {/* bàn tay + ngón */}
      <path d="M-100 130 Q-120 -60 -60 -140 L80 -140 Q130 -60 110 130Z" fill="#C8986E" stroke={LINE} strokeWidth={6} />
      {[-60, -14, 32, 76].map((x, i) => <rect key={i} x={x - 20} y={-300 + Math.abs(i - 1.5) * 24} width={40} height={180} rx={20} fill="#C8986E" stroke={LINE} strokeWidth={5} />)}
      <path d="M-100 40 Q-190 -20 -170 -110" stroke="#C8986E" strokeWidth={44} strokeLinecap="round" fill="none" />
      {/* băng gạc quấn quanh lòng bàn tay */}
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-112 ${-110 + i * 46} Q0 ${-90 + i * 46} 118 ${-120 + i * 46}`} stroke="#ECE6D2" strokeWidth={44} fill="none" />)}
      <ellipse cx={10} cy={-20} rx={70} ry={50} fill="#C8A848" opacity={0.55} />
      <ellipse cx={-30} cy={30} rx={40} ry={26} fill="#A83A2A" opacity={0.45} />
      {/* ba vệt cào ló ra ở mu tay, trên mép băng */}
      {[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 50} -150 l${30} ${-90}`} stroke="#8A1A18" strokeWidth={12} strokeLinecap="round" />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 50} -150 l${30} ${-90}`} stroke="#E07070" strokeWidth={3} strokeLinecap="round" />)}
    </g>
  </g>
);

/** nắm tay xám siết chặt trên vải liệm, mảnh vải ca rô thò ra kẽ tay */
const NamTayVai: React.FC = () => (
  <g>
    <Nn c="#E4E0D4" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${i * 170} Q540 ${i * 170 + 40} 1080 ${i * 170}`} stroke="#CCC8BC" strokeWidth={6} fill="none" />)}
    <g transform="translate(480 1000) scale(1.5)">
      {/* cổ tay áo liệm */}
      <path d="M-420 60 L-150 -20 L-130 120 L-420 200Z" fill="#F0ECE2" stroke={LINE} strokeWidth={5} />
      {/* mu bàn tay */}
      <path d="M-150 -40 Q-60 -120 80 -110 L120 110 Q-40 150 -140 120Z" fill="#A8A49A" stroke={LINE} strokeWidth={6} />
      {/* bốn ngón quặp, đốt tay */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${70 + i * 8} ${-100 + i * 54})`}>
          <path d="M0 0 Q90 -10 110 30 Q110 56 70 54 L0 50Z" fill="#9C988E" stroke={LINE} strokeWidth={5} />
          <path d="M84 50 q16 -4 20 -20" stroke="#4A3A5A" strokeWidth={8} strokeLinecap="round" />
          <path d="M20 8 q6 18 0 36" stroke="#7A766E" strokeWidth={3} fill="none" />
        </g>
      ))}
      <path d="M-60 -100 Q20 -150 60 -90" stroke="#9C988E" strokeWidth={30} strokeLinecap="round" fill="none" />
      {/* mảnh vải ca rô thò ra giữa các ngón */}
      <g transform="translate(160 20) rotate(14)">
        <path d="M0 -40 L200 -70 L240 50 L190 70 L220 120 L30 90Z" fill="#3A5A8A" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={40 + i * 50} y1={-64} x2={56 + i * 50} y2={100} stroke="#C83A3A" strokeWidth={8} />)}
        {[0, 1, 2].map((i) => <line key={i} x1={0} y1={-10 + i * 40} x2={234} y2={-36 + i * 40} stroke="#E8E4D8" strokeWidth={5} />)}
        <path d="M190 70 l14 22 l10 -8 l12 20" stroke="#1A2A4A" strokeWidth={4} fill="none" />
      </g>
      {[-60, 0, 60].map((x) => <path key={x} d={`M${x} -60 q10 40 0 80`} stroke="#8A8680" strokeWidth={3} fill="none" />)}
    </g>
  </g>
);

/** đồng hồ quả lắc chỉ hai giờ */
const DongHo2h: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nn c="#3A2C20" />
      <Glow x={300} y={1200} r={800} k={0.6} />
      <g transform="translate(540 820)">
        <rect x={-260} y={-360} width={520} height={1060} rx={30} fill="#5A3620" stroke={LINE} strokeWidth={8} />
        <circle cx={0} cy={-80} r={220} fill="#EAE0C8" stroke={LINE} strokeWidth={8} />
        {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * 186} y1={-80 - Math.cos(a) * 186} x2={Math.sin(a) * 204} y2={-80 - Math.cos(a) * 204} stroke={LINE} strokeWidth={7} />; })}
        <line x1={0} y1={-80} x2={0} y2={-250} stroke={LINE} strokeWidth={10} strokeLinecap="round" />
        <line x1={0} y1={-80} x2={95} y2={-135} stroke={LINE} strokeWidth={16} strokeLinecap="round" />
        <circle cx={0} cy={-80} r={16} fill="#B8862A" />
        <rect x={-180} y={190} width={360} height={440} fill="#1E120A" stroke={LINE} strokeWidth={5} />
        <g transform={`translate(0 200) rotate(${Math.sin(f / 9) * 14})`}>
          <line x1={0} y1={0} x2={0} y2={320} stroke="#C8A040" strokeWidth={8} />
          <circle cx={0} cy={340} r={54} fill="#D8B040" stroke={LINE} strokeWidth={5} />
        </g>
      </g>
    </g>
  );
};

/** bồ thóc tre, dây thép vẫn buộc chặt miệng, bên trong trống */
const BoTrong: React.FC = () => (
  <g>
    <Nn c="#9AA0A4" />
    <rect x={0} y={1200} width={W} height={720} fill="#8A7A64" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1240 + i * 90} x2={W} y2={1240 + i * 90} stroke="#7A6A54" strokeWidth={4} />)}
    <g transform="translate(540 1400)">
      <ellipse cx={0} cy={20} rx={380} ry={50} fill="#000" opacity={0.3} />
      <path d="M-330 0 Q-380 -500 -260 -800 L260 -800 Q380 -500 330 0Z" fill="#B89A5A" stroke={LINE} strokeWidth={7} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M-340 ${-40 - i * 55} Q0 ${-20 - i * 55} 340 ${-40 - i * 55}`} stroke="#8A6E3A" strokeWidth={4} fill="none" />)}
      <path d="M-260 -800 Q0 -860 260 -800 Q160 -700 0 -690 Q-160 -700 -260 -800Z" fill="#1A120A" stroke={LINE} strokeWidth={5} />
      {/* dây thép quấn nhiều vòng */}
      {[0, 1, 2].map((i) => <path key={i} d={`M-250 ${-760 + i * 14} Q0 ${-700 + i * 14} 250 ${-760 + i * 14}`} stroke="#8A8E92" strokeWidth={6} fill="none" />)}
      <path d="M240 -750 l40 -20 l-14 40 l40 -10" stroke="#8A8E92" strokeWidth={6} fill="none" />
      {/* vệt cào ở mép */}
      {[0, 1, 2].map((i) => <path key={i} d={`M-120 ${-640 + i * 22} l90 -10`} stroke="#5A3A1A" strokeWidth={5} />)}
    </g>
  </g>
);

/** tờ điện báo bưu điện */
const DienBao: React.FC = () => (
  <g>
    <Nn c="#4A3C2C" />
    <Glow x={540} y={700} r={900} k={0.5} />
    <g transform="translate(540 960) rotate(-4)">
      <rect x={-400} y={-520} width={800} height={1040} fill="#EAE2C8" stroke={LINE} strokeWidth={6} />
      <rect x={-400} y={-520} width={800} height={120} fill="#C8B890" />
      <text x={0} y={-440} fontSize={56} textAnchor="middle" fill="#3A2A1A" fontFamily="serif" fontWeight={700}>ĐIỆN BÁO</text>
      {["TÀU HỎNG Ở THANH HÓA", "VỀ MUỘN MỘT NGÀY", "ĐỪNG ĐÓNG NẮP", "CHỜ CON. ÚT"].map((t, i) => (
        <text key={i} x={-340} y={-240 + i * 130} fontSize={56} fill="#1A1A2A" fontFamily="monospace">{t}</text>
      ))}
      <circle cx={240} cy={380} r={90} fill="none" stroke="#B03A3A" strokeWidth={8} opacity={0.7} />
      <text x={240} y={396} fontSize={30} textAnchor="middle" fill="#B03A3A" opacity={0.7}>BƯU ĐIỆN</text>
    </g>
  </g>
);

/** mắt mèo xanh lè trong bóng tối */
const MatMeo: React.FC = () => {
  const f = useCurrentFrame();
  const blink = f % 70 > 66 ? 0.1 : 1;
  return (
    <g>
      <Nn c="#030303" />
      {[-210, 210].map((ex) => (
        <g key={ex} transform={`translate(${540 + ex} 900)`}>
          <circle r={240} fill="#9CFF60" opacity={0.08} />
          <ellipse rx={150} ry={130 * blink} fill="#9CFF60" />
          <ellipse rx={150} ry={130 * blink} fill="none" stroke="#E8FFC0" strokeWidth={6} opacity={0.5} />
          <ellipse rx={26} ry={120 * blink} fill="#050505" />
          <circle cx={-50} cy={-50} r={18} fill="#FFFFFF" opacity={0.8 * blink} />
        </g>
      ))}
    </g>
  );
};

/** cận mặt hình nhân: giấy, mắt mực, môi đỏ, tóc thật */
const MatGiay: React.FC<{ smile?: boolean; wet?: boolean }> = ({ smile, wet }) => {
  const f = useCurrentFrame();
  const grin = smile ? interpolate(f, [10, 40], [0, 1], clamp) : 0;
  return (
    <g>
      <Nn c={wet ? "#0A1018" : "#1E140C"} />
      {!wet && <Glow x={850} y={1400} r={900} k={0.9} />}
      {wet && <rect x={0} y={1500} width={W} height={420} fill="#101C28" />}
      <g transform="translate(540 900)">
        <path d="M-420 -40 Q-440 -520 0 -540 Q440 -520 420 -40 L460 900 L-460 900Z" fill="#100C0E" />
        <ellipse rx={330} ry={400} fill={wet ? "#C8C0A8" : "#EDE3C8"} stroke={LINE} strokeWidth={8} />
        {wet && Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-260 + i * 70} ${-200 + (i % 3) * 80} q10 120 -6 260`} stroke="#A8A088" strokeWidth={6} fill="none" />)}
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-300 + i * 110} -380 q20 400 0 760`} stroke="#D8CCAC" strokeWidth={3} fill="none" opacity={0.6} />)}
        {[-130, 130].map((ex) => (
          <g key={ex}>
            <circle cx={ex} cy={-40} r={84} fill="#060606" />
            <circle cx={ex + (ex < 0 ? 22 : -22)} cy={-52} r={9} fill="#E8E0D0" />
            <path d={ex < 0 ? `M${ex - 100} -170 L${ex + 90} -120` : `M${ex + 100} -170 L${ex - 90} -120`} stroke="#060606" strokeWidth={22} strokeLinecap="round" />
            {/* mực loang chảy xuống má */}
            <path d={`M${ex - 20} 30 q-6 ${80 + (ex < 0 ? 40 : 0)} 4 ${150 + (ex < 0 ? 60 : 0)}`} stroke="#0A0A0A" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.85} />
            <path d={`M${ex + 30} 34 q4 50 -2 90`} stroke="#0A0A0A" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} />
          </g>
        ))}
        <circle cx={-210} cy={130} r={56} fill="#D86A6A" opacity={0.55} />
        <circle cx={210} cy={130} r={56} fill="#D86A6A" opacity={0.55} />
        {[[-80, -260, 60], [200, -200, 40], [-240, 240, 50]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#C8B488" opacity={0.5} />)}
        <path d={`M-100 ${200 - grin * 10} Q0 ${250 + grin * 90} 100 ${200 - grin * 10} Q0 ${226 + grin * 30} -100 ${200 - grin * 10}Z`} fill="#D01020" stroke="#7A0810" strokeWidth={5} />
        {grin > 0.5 && <path d="M-60 238 L60 238" stroke="#2A0004" strokeWidth={6} opacity={grin} />}
        <path d="M-340 -60 Q-340 -420 0 -430 Q340 -420 340 -60 Q260 -300 0 -310 Q-260 -300 -340 -60Z" fill="#100C0E" />
        <path d="M0 -430 L0 -310" stroke="#2A2424" strokeWidth={6} />
      </g>
      <rect width={W} height={H} fill="url(#kd-vig)" />
      <defs>
        <radialGradient id="kd-vig" cx="50%" cy="45%" r="70%">
          <stop offset="55%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.85} />
        </radialGradient>
        <linearGradient id="kd-under" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={wet ? "#2040A0" : "#C02010"} stopOpacity={0.45} />
          <stop offset="60%" stopColor={wet ? "#2040A0" : "#C02010"} stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#kd-under)" style={{ mixBlendMode: "multiply" }} />
      {!wet && (
        <g transform="translate(540 1720)">
          <path d="M-420 200 L-380 -120 Q0 -180 380 -120 L420 200Z" fill="#B8242A" stroke={LINE} strokeWidth={6} />
          {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-330 + (i % 6) * 130} cy={-80 + Math.floor(i / 6) * 100} r={14} fill="#F4E8E0" />)}
        </g>
      )}
    </g>
  );
};

/** tấm lưng giấy ghi tên (me: cháy, tên Na gạch, tên mẹ viết đè) */
const LungTen: React.FC<{ me?: boolean }> = ({ me }) => {
  const f = useCurrentFrame();
  const burn = me ? interpolate(f, [0, 90], [0, 1], clamp) : 0;
  return (
    <g>
      <Nn c={me ? "#1A0A04" : "#24180E"} />
      <Glow x={540} y={me ? 1500 : 400} r={1000} k={me ? 1.4 : 0.7} />
      <g transform="translate(540 940)">
        <path d="M-380 -560 L380 -560 L400 600 L-400 600Z" fill="#EDE3C8" stroke={LINE} strokeWidth={8} />
        {[-260, 0, 260].map((x) => <line key={x} x1={x} y1={-560} x2={x} y2={600} stroke="#C8B488" strokeWidth={6} />)}
        <path d="M-380 -560 Q0 -620 380 -560" stroke="#A8884A" strokeWidth={10} fill="none" />
        <text x={0} y={-120} fontSize={96} textAnchor="middle" fill="#1A1A50" fontFamily="'Patrick Hand', cursive" transform="rotate(-3)">PHẠM THỊ NA</text>
        <text x={0} y={40} fontSize={80} textAnchor="middle" fill="#1A1A50" fontFamily="'Patrick Hand', cursive" transform="rotate(-3)">GIÁP TUẤT</text>
        {me && (
          <g>
            {[-150, -100, -50].map((y, i) => <path key={i} d={`M-300 ${y + 20} L300 ${y - 10}`} stroke="#0A0A0A" strokeWidth={22} opacity={0.9} />)}
            {[10, 50].map((y, i) => <path key={i} d={`M-260 ${y + 10} L260 ${y - 10}`} stroke="#0A0A0A" strokeWidth={20} />)}
            <text x={0} y={240} fontSize={86} textAnchor="middle" fill="#0A0A20" fontFamily="'Patrick Hand', cursive" transform="rotate(-2)">NGUYỄN THỊ LAN</text>
            <text x={0} y={360} fontSize={74} textAnchor="middle" fill="#0A0A20" fontFamily="'Patrick Hand', cursive" transform="rotate(-2)">NHÂM DẦN</text>
            {/* lửa ăn từ dưới lên */}
            <path d={`M-420 620 L420 620 L420 ${600 - burn * 700} ${Array.from({ length: 9 }).map((_, i) => `L${420 - i * 105} ${600 - burn * 700 + Math.sin(f / 3 + i) * 40 + (i % 2) * 40}`).join(" ")} L-420 ${600 - burn * 700}Z`} fill="#1A0A04" />
            <path d={`M-420 ${600 - burn * 700} ${Array.from({ length: 9 }).map((_, i) => `L${-420 + i * 105} ${600 - burn * 700 + Math.sin(f / 3 + i) * 40 - 30}`).join(" ")}`} stroke="#FF8A20" strokeWidth={26} fill="none" opacity={0.9} />
            {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-380 + i * 84} ${600 - burn * 700} q${Math.sin(f / 4 + i) * 30} -120 0 -${160 + Math.sin(f / 3 + i) * 50}`} stroke="#FFB040" strokeWidth={30} fill="none" strokeLinecap="round" opacity={0.75} />)}
          </g>
        )}
      </g>
    </g>
  );
};

/** đĩa móng tay vụn, bát hương, tờ sớ dưới nến */
const DiaMong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nn c="#1E1610" />
      <Glow x={850} y={500} r={900} k={1} />
      <path d="M0 900 L1080 820 L1080 1920 L0 1920Z" fill="#6A4E30" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M0 ${960 + i * 120} L1080 ${880 + i * 120}`} stroke="#5A3E24" strokeWidth={5} />)}
      <g transform="translate(560 1300)">
        <ellipse rx={320} ry={90} fill="#E8E4DC" stroke={LINE} strokeWidth={6} />
        <ellipse rx={250} ry={62} fill="#F4F0E8" />
        {[[-120, -10, 10], [-40, 20, -20], [40, -16, 30], [110, 14, 0], [-80, 30, 50], [10, -30, -40], [70, 30, 70]].map(([x, y, r], i) => (
          <path key={i} d={`M${x - 30} ${y} q30 -24 60 0`} stroke="#E8C8B0" strokeWidth={14} fill="none" strokeLinecap="round" transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </g>
      <g transform="translate(260 1000)">
        <path d="M-90 60 L90 60 L70 -40 L-70 -40Z" fill="#8A7050" stroke={LINE} strokeWidth={5} />
        {[-24, 0, 24].map((xx, i) => <g key={xx}><line x1={xx} y1={-40} x2={xx + (i - 1) * 10} y2={-300} stroke="#8A3A2A" strokeWidth={6} /><circle cx={xx + (i - 1) * 10} cy={-302} r={7} fill="#FF6A2A" /><path d={`M${xx + (i - 1) * 10} -310 q${16 + Math.sin(f / 12 + i) * 20} -80 -10 -200`} stroke="#D8D0C4" strokeWidth={5} fill="none" opacity={0.45} /></g>)}
      </g>
      <g transform="translate(700 1660) rotate(-8)">
        <rect x={-300} y={-80} width={600} height={160} fill="#E8D890" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={-270} y1={-50 + i * 34} x2={270} y2={-50 + i * 34} stroke="#8A2A1A" strokeWidth={4} />)}
      </g>
    </g>
  );
};

/** sau gáy bé gái đang ngủ trên gối, một mảng tóc bị cắt sát chân, lởm chởm; mấy sợi tóc rơi trên gối */
const GayToc: React.FC = () => (
  <g>
    <Nn c="#2A2420" />
    <Glow x={900} y={300} r={900} k={0.6} />
    {/* gối hoa, chiếu */}
    <rect x={0} y={1300} width={W} height={620} fill="#B8A070" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1330 + i * 76} x2={W} y2={1320 + i * 76} stroke="#9A8458" strokeWidth={4} />)}
    <rect x={60} y={1080} width={960} height={360} rx={120} fill="#E8D8D0" stroke={LINE} strokeWidth={6} />
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={140 + i * 90} cy={1200 + (i % 2) * 90} r={18} fill="#D88A9A" opacity={0.6} />)}
    {/* đầu nhìn từ sau: tóc dài xõa trên gối */}
    <g transform="translate(540 900)">
      <path d="M-330 -10 Q-330 -420 0 -430 Q330 -420 330 -10 Q360 300 260 520 L-260 520 Q-360 300 -330 -10Z" fill="#141012" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-300 + i * 40} -380 Q${-310 + i * 42} 40 ${-280 + i * 38} 500`} stroke="#2E2628" strokeWidth={4} fill="none" />)}
      {/* mảng cắt cụt sau gáy: lộ da đầu, chân tóc lởm chởm */}
      <path d="M40 -40 Q150 -60 230 20 L250 200 Q150 240 60 210Z" fill="#D8B494" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={60 + (i % 10) * 19} y1={-20 + Math.floor(i / 10) * 70 + (i % 3) * 8} x2={64 + (i % 10) * 19} y2={-2 + Math.floor(i / 10) * 70} stroke="#141012" strokeWidth={5} />)}
      <path d="M40 -40 l20 26 l16 -22 l20 28 l18 -26 l20 30 l18 -24 l22 28 l18 -26 l20 30" stroke="#141012" strokeWidth={8} fill="none" />
      <path d="M60 210 l18 -24 l20 26 l20 -22 l22 26 l20 -26 l22 24 l22 -26" stroke="#141012" strokeWidth={8} fill="none" />
      {/* vết kéo cứa đỏ */}
      <path d="M120 90 q30 -10 60 6" stroke="#B02020" strokeWidth={6} fill="none" />
    </g>
    {/* mấy sợi tóc đứt trên gối */}
    {[[200, 1380, 30], [760, 1400, -20], [880, 1360, 10]].map(([x, y, r], i) => <path key={i} d={`M${x} ${y} q60 -20 120 10 q40 10 80 -6`} stroke="#141012" strokeWidth={4} fill="none" transform={`rotate(${r} ${x} ${y})`} />)}
  </g>
);

/** dưới nước: bàn tay giấy ướt nhũn túm cổ chân */
const TayGiay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nn c="#061018" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${100 + i * 180} 0 L${60 + i * 180 + Math.sin(f / 30 + i) * 30} 1920`} stroke="#3A5A6A" strokeWidth={40} opacity={0.08} />)}
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={(i * 263) % W} cy={((i * 397 - f * 6) % 1900 + 1900) % 1900} r={6 + (i % 4) * 4} fill="none" stroke="#8AAABA" strokeWidth={3} opacity={0.5} />)}
      {/* cẳng chân */}
      <g transform={`translate(600 ${700 + Math.sin(f / 6) * 14})`}>
        <path d="M-70 -760 L70 -760 L60 160 L-60 160Z" fill="#B89C88" stroke={LINE} strokeWidth={6} />
        <path d="M-60 160 Q-80 260 40 280 L120 260 Q140 200 60 160Z" fill="#B89C88" stroke={LINE} strokeWidth={6} />
      </g>
      {/* bàn tay giấy nhũn */}
      <g transform={`translate(560 ${760 + Math.sin(f / 6) * 14})`}>
        <path d="M-420 260 Q-260 140 -120 60 L-80 -30 L130 -40 L150 50 Q60 110 -40 120 Q-200 220 -420 340Z" fill="#C8C0A0" stroke={LINE} strokeWidth={6} />
        {[-60, 0, 60, 110].map((x, i) => <path key={i} d={`M${x} -40 Q${x + 60} -140 ${x + 130} -60 Q${x + 120} 10 ${x + 40} 0`} fill="#C8C0A0" stroke={LINE} strokeWidth={5} />)}
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-360 + i * 60} ${280 - i * 34} q20 -20 40 -10`} stroke="#A8A080" strokeWidth={4} fill="none" />)}
        <path d="M-260 200 L-200 120 M-150 160 L-100 100" stroke="#8A6A3A" strokeWidth={5} />
        <path d="M-300 230 q30 40 60 10" stroke="#B8242A" strokeWidth={22} opacity={0.8} fill="none" />
      </g>
      <rect width={W} height={H} fill="#0A2030" opacity={0.25} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/** giường viện trống, kim truyền còn cắm trên chăn, dây đung đưa */
const GiuongTrong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nn c="#7A8A8A" />
      <rect x={0} y={0} width={W} height={1100} fill="#B8C4BC" />
      <rect x={0} y={1100} width={W} height={820} fill="#8A8A80" />
      <rect x={120} y={160} width={300} height={400} fill="#1A2030" stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={120} y={170 + i * 80} width={300} height={20} fill="#6A7A70" />)}
      <rect x={480} y={0} width={40} height={14} fill="#E8F0E8" opacity={Math.sin(f / 1.7) > 0.8 ? 0.3 : 1} />
      <g transform="translate(540 1300)">
        <rect x={-460} y={-80} width={920} height={70} fill="#E8E4DC" stroke={LINE} strokeWidth={5} />
        <path d="M-440 -100 Q-200 -160 100 -110 Q300 -80 440 -110 L440 -80 L-440 -80Z" fill="#B8C8D8" stroke={LINE} strokeWidth={4} />
        <rect x={-460} y={-10} width={920} height={40} fill="#6A7A88" stroke={LINE} strokeWidth={5} />
        {[-440, 420].map((x) => <rect key={x} x={x} y={30} width={20} height={300} fill="#6A7A88" />)}
      </g>
      <g transform="translate(860 300)">
        <line x1={0} y1={0} x2={0} y2={1000} stroke="#8A9AA8" strokeWidth={10} />
        <path d="M-40 60 L40 60 L36 260 Q0 290 -36 260Z" fill="#E8F4F8" opacity={0.8} stroke={LINE} strokeWidth={4} />
        <path d={`M0 290 Q${-120 + Math.sin(f / 12) * 60} 700 ${-260 + Math.sin(f / 12) * 40} 900`} stroke="#E8F0F4" strokeWidth={6} fill="none" />
      </g>
      <g transform={`translate(${600 + Math.sin(f / 12) * 40} 1190)`}><rect x={-20} y={-6} width={40} height={12} fill="#E8E8E0" stroke={LINE} strokeWidth={2} /><line x1={20} y1={0} x2={60} y2={0} stroke="#C8C8C8" strokeWidth={3} /></g>
    </g>
  );
};

/** cuộn tiền buộc chun + gói giấy đỏ hai chỉ vàng trên chiếu */
const TienGoi: React.FC = () => (
  <g>
    <Nn c="#2A1E14" />
    <Glow x={540} y={700} r={900} k={0.8} />
    <path d="M0 800 L1080 760 L1080 1920 L0 1920Z" fill="#8A7048" />
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} y1={840 + i * 80} x2={W} y2={800 + i * 80} stroke="#6E5836" strokeWidth={4} />)}
    <g transform="translate(440 1220) rotate(-12)">
      <rect x={-220} y={-90} width={440} height={180} rx={80} fill="#7A9A6A" stroke={LINE} strokeWidth={6} />
      {[-160, -80, 0, 80, 160].map((x) => <line key={x} x1={x} y1={-86} x2={x} y2={86} stroke="#5A7A4A" strokeWidth={4} />)}
      <rect x={-12} y={-96} width={24} height={192} fill="#C83A3A" />
    </g>
    <g transform="translate(760 1460) rotate(10)">
      <rect x={-130} y={-80} width={260} height={160} fill="#C82A2A" stroke={LINE} strokeWidth={5} />
      <rect x={-80} y={-30} width={70} height={60} fill="#E8C040" stroke={LINE} strokeWidth={3} />
      <rect x={10} y={-30} width={70} height={60} fill="#E8C040" stroke={LINE} strokeWidth={3} />
    </g>
  </g>
);

const CAN_LIST: Record<string, [string, React.FC]> = {
  tayBam: ["bàn tay người chết bám mép quan tài, nến đổ", TayBam],
  matHe: ["mặt bà trong quan tài, mắt hé mở nhìn nghiêng", MatHe],
  goiChiDen: ["gối vải nâu cũ có đường khâu chỉ đen mới", () => <GoiChiDen />],
  goiRach: ["gối bị rạch, ruột bông trống rỗng", () => <GoiChiDen torn />],
  tayBang: ["bàn tay quấn băng, ló ba vệt cào", TayBang],
  namTayVai: ["nắm tay xám, mảnh vải ca rô thò ra", NamTayVai],
  dongHo2h: ["đồng hồ quả lắc chỉ hai giờ", DongHo2h],
  boTrong: ["bồ thóc dây thép buộc chặt, bên trong trống", BoTrong],
  dienBao: ["tờ điện báo: tàu hỏng, về muộn", DienBao],
  matMeo: ["mắt mèo xanh lè trong bóng tối", MatMeo],
  matGiay: ["mặt hình nhân giấy: mắt mực, môi đỏ, tóc thật, áo hoa", () => <MatGiay />],
  matGiayCuoi: ["mặt giấy ướt trên mặt ao, nhoẻn cười", () => <MatGiay smile wet />],
  lungTenNa: ["lưng hình nhân: PHẠM THỊ NA · GIÁP TUẤT", () => <LungTen />],
  lungTenMe: ["lưng hình nhân đang cháy: tên Na gạch, tên mẹ viết đè", () => <LungTen me />],
  diaMong: ["đĩa móng tay vụn, bát hương, tờ sớ", DiaMong],
  gayToc: ["gáy bé gái, một lọn tóc bị cắt sát", GayToc],
  tayGiay: ["dưới nước: bàn tay giấy nhũn túm cổ chân", TayGiay],
  giuongTrong: ["giường viện trống, dây truyền đung đưa", GiuongTrong],
  tienGoi: ["cuộn tiền buộc chun, gói giấy đỏ hai chỉ vàng", TienGoi],
};

export const KD_BACKGROUNDS = {
  gianTang: {
    label: "Gian giữa đám tang 1997: vách đất, ban thờ ảnh bà, rèm trắng, đồng hồ, QUAN TÀI gỗ mộc trên ghế dài (đầu trái), nến hai đầu, bát cơm trứng cắm đũa (người canh ngồi chiếu sit y≈1700 size≈560; góc phải x≈.86)",
    variants: { day: "ban ngày", night: "đêm, bóng điện vàng + nến", candles: "mất điện, chỉ nến", dark: "tối sâu", lid: "nắp hé", open: "nắp kéo nửa, vải phủ mặt", face: "vải tuột, lộ mặt", slide: "nắp trượt dần", cat: "mèo ngồi trên nắp", beam: "mèo trên xà", walk: "mèo đi dọc nắp rồi nhảy qua", fallen: "nến đổ", rise: "xác ngồi dậy, quay đầu sang phải", dawn: "sáng xám" },
    render: (v?: string) => <GianTang variant={v} />,
  },
  buongKhoHN: {
    label: "Buồng kho 2004 có hình nhân giấy mặc áo hoa đỏ trên giường tre (mẹ ngồi sit x≈.25 y≈1560 size 560; đứng cửa x≈.82 y≈1720)",
    variants: { peek: "nhìn qua khe cửa, hình nhân quay lưng", turn: "đầu giấy quay lại", front: "nhìn thẳng, mâm lễ", empty: "giường trống", day: "ban ngày", old: "bây giờ: bà tóc bạc ngồi quay vào tường", oldTurn: "đầu quay lại, tắt tối" },
    render: (v?: string) => <BuongKhoHN variant={v} />,
  },
  aoXom: {
    label: "Ao đầu xóm đêm: bèo, cây gạo, lũy tre, nhà xa (người đứng bờ y≈1800 size≈560)",
    variants: { night: "đêm trăng (mặc định)", red: "trăng rằm đỏ", na: "bé gái đứng dưới nước đến gối", two: "hai đứa bé nước đến ngực, một đứa giấy", day: "ban ngày âm u" },
    render: (v?: string) => <AoXom variant={v} />,
  },
  kdCan: {
    label: "Cận cảnh hai tập kinh dị (variant = tên đồ vật)",
    variants: Object.fromEntries(Object.entries(CAN_LIST).map(([k, v]) => [k, v[0]])),
    render: (v?: string) => {
      const C = CAN_LIST[(v ?? "").split(/\s+/)[0]]?.[1];
      return C ? <C /> : null;
    },
  },
};
