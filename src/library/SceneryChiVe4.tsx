import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Chị tôi về ăn giỗ" PHẦN 4 (Hà Nam Ninh 1987, và những năm sau): đám tang ngoài đồng, lớp học cấp một,
 * và các cận cảnh: bàn tay bố túm cổ áo dưới nước, hai bàn tay nhỏ tuột khỏi cổ chị, hai vệt chân ngược chiều,
 * hàng vết chân con gái trên bậc đá lúc tảng sáng. Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/* Một vết chân trần: thon (con gái) hoặc tròn (trẻ con) */
const Chan: React.FC<{ x: number; y: number; a: number; s?: number; c: string; slim?: boolean; o?: number }> = ({ x, y, a, s = 1, c, slim, o = 0.85 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <path d={slim ? "M0 -30 Q12 -30 12 -6 Q12 18 6 34 Q0 42 -6 34 Q-12 18 -10 -6 Q-10 -30 0 -30Z" : "M0 -24 Q15 -24 14 0 Q13 22 0 26 Q-13 22 -14 0 Q-15 -24 0 -24Z"} fill={c} />
    {(slim ? [[-8, -40, 4.5], [-1, -43, 3.4], [5, -41, 3], [10, -37, 2.6]] : [[-9, -32, 4.5], [-2, -35, 3.6], [5, -34, 3.2], [11, -30, 3]]).map(([tx, ty, r], k) => (
      <circle key={k} cx={tx} cy={ty} r={r} fill={c} />
    ))}
  </g>
);

/* ---------- Đám tang ngoài đồng: ruộng rạ sau gặt, gò mộ, cờ phướn trắng, nấm mộ mới đắp (người đứng: y≈1620) ----------
 * variants: mo (chỉ còn nấm mộ mới, hương khói, người về dần xa xa) */
export const DongTang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={900} fill="#C8CCC8" />
      <ellipse cx={540} cy={260} rx={600} ry={180} fill="#E0E2DC" opacity={0.7} />
      <path d="M0 780 Q140 700 280 760 Q420 690 560 750 Q700 690 840 760 Q960 710 1080 750 L1080 900 L0 900Z" fill="#5A6A4A" />
      {/* đồng rạ */}
      <rect x={0} y={880} width={W} height={1040} fill="#A89A6A" />
      {Array.from({ length: 22 }).map((_, r) => (
        <g key={r}>
          {Array.from({ length: 14 }).map((_, i) => (
            <path key={i} d={`M${(i * 80 + r * 37) % 1120 - 20} ${900 + r * 46} l4 -${8 + r} m6 ${8 + r} l2 -${6 + r}`} stroke="#7A6A40" strokeWidth={2 + r * 0.12} />
          ))}
        </g>
      ))}
      {/* bờ ruộng, gò mộ cũ */}
      <path d="M0 1120 Q540 1080 1080 1130" stroke="#6A7A4A" strokeWidth={20} fill="none" />
      {[[180, 1000, 70], [880, 990, 60], [760, 1030, 40]].map(([x, y, r], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.5} fill="#7A8A5A" stroke={LINE} strokeWidth={3} />
          <rect x={x - 8} y={y - r * 0.5 - 30} width={16} height={34} fill="#B8B4A8" stroke={LINE} strokeWidth={2} />
        </g>
      ))}
      {/* nấm mộ mới đắp đất nâu, vòng hoa giấy, bát hương, hương khói */}
      <g transform="translate(540 1300)">
        <ellipse cx={0} cy={40} rx={260} ry={40} fill="#000" opacity={0.2} />
        <path d="M-240 40 Q-200 -110 0 -120 Q200 -110 240 40Z" fill="#7A5A3A" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={-180 + i * 32} cy={-20 - Math.sin((i / 11) * Math.PI) * 70} rx={18} ry={10} fill="#5A4028" />)}
        <circle cx={-150} cy={-30} r={46} fill="none" stroke="#E8E4DC" strokeWidth={14} />
        <circle cx={-150} cy={-30} r={46} fill="none" stroke="#C83A2A" strokeWidth={4} strokeDasharray="10 14" />
        <path d="M-20 30 Q-18 -6 0 -8 Q18 -6 20 30Z" fill="#C8C0A8" stroke={LINE} strokeWidth={3} />
        {[-6, 0, 6].map((x) => <line key={x} x1={x} y1={-6} x2={x * 1.4} y2={-60} stroke="#B03A2A" strokeWidth={3} />)}
        {[0, 1].map((k) => <path key={k} d={`M${k * 8} -64 q${12 + Math.sin(f / 15 + k) * 10} -60 -6 -130 q-16 -60 ${8 + Math.sin(f / 19 + k) * 12} -140`} stroke="#E8E4DC" strokeWidth={5} fill="none" opacity={0.45} />)}
      </g>
      {/* cờ phướn trắng cắm hai bên */}
      {[200, 880].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={1280} x2={x} y2={720} stroke="#6A5A3A" strokeWidth={8} />
          <path d={`M${x} 730 Q${x + 30 + Math.sin(f / 9 + i) * 14} 860 ${x + 10} 1020 L${x - 14} 1000 Q${x + 10 + Math.sin(f / 9 + i) * 10} 860 ${x} 760Z`} fill="#F4F2EC" stroke={LINE} strokeWidth={2} />
        </g>
      ))}
      {/* người về dần (xa) */}
      {has("mo") &&
        [[300, 940], [340, 950], [700, 930], [740, 945], [770, 940]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x - f * 0.15 * (i % 2 ? 1 : -1)} ${y})`}>
            <ellipse cx={0} cy={-34} rx={9} ry={10} fill="#E8E4DC" />
            <path d="M-12 -24 L12 -24 L14 10 L-14 10Z" fill="#E8E4DC" stroke="#5A5A50" strokeWidth={1.5} />
          </g>
        ))}
      <rect width={W} height={H} fill="#D8DCE0" opacity={0.1} />
    </g>
  );
};

/* ---------- Lớp học cấp một những năm 1990: bảng đen chữ phấn, bàn gỗ dài, học trò ngồi quay lưng, cửa sổ nắng
 * (cô giáo đứng cạnh bảng: x≈0.74 y≈1300 size 640) ---------- */
export const LopHoc: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#5A4A3A" />
      <rect x={0} y={0} width={W} height={1320} fill="#E0D4A0" />
      {Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={(i * 263) % 1080} cy={200 + ((i * 197) % 900)} rx={70} ry={30} fill="#C8B880" opacity={0.35} />)}
      {/* ảnh Bác, khẩu hiệu */}
      <rect x={440} y={110} width={200} height={50} fill="#C83A2A" />
      <text x={540} y={146} textAnchor="middle" fontSize={26} fontWeight={800} fill="#F4E8C0" fontFamily="sans-serif">HỌC TỐT</text>
      {/* bảng đen */}
      <rect x={120} y={260} width={700} height={460} fill="#2E3E34" stroke="#6A4A2A" strokeWidth={18} />
      <text x={170} y={360} fontSize={54} fill="#F4F2E8" fontFamily="serif" fontStyle="italic">Thứ hai, ngày 5 tháng 9</text>
      <text x={170} y={460} fontSize={60} fill="#F4F2E8" fontFamily="serif" fontStyle="italic">Tập đọc</text>
      <path d="M170 560 q40 -40 80 0 t80 0 t80 0 t80 0 M170 640 q40 -30 80 0 t80 0 t80 0" stroke="#E8E8E0" strokeWidth={5} fill="none" opacity={0.7} />
      <rect x={140} y={720} width={660} height={16} fill="#6A4A2A" />
      {[220, 260].map((x) => <rect key={x} x={x} y={704} width={24} height={14} rx={4} fill="#F4F2EC" />)}
      {/* cửa sổ nắng */}
      <rect x={900} y={300} width={150} height={420} fill="#E8F0D8" stroke="#4A6A7A" strokeWidth={8} />
      {[0, 1, 2].map((k) => <line key={k} x1={900} y1={400 + k * 100} x2={1050} y2={400 + k * 100} stroke="#4A6A7A" strokeWidth={6} />)}
      <path d="M900 720 L1050 720 L760 1600 L420 1600Z" fill="#FFF4C8" opacity={0.2} />
      {/* nền gạch */}
      <rect x={0} y={1320} width={W} height={600} fill="#B86A4A" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1340 + i * 72} x2={1080} y2={1340 + i * 72} stroke="#8A4A34" strokeWidth={3} />)}
      {/* hai dãy bàn ghế gỗ, học trò quay lưng (áo trắng, khăn quàng đỏ) */}
      {[0, 1].map((row) => (
        <g key={row}>
          <rect x={-20} y={1480 + row * 220} width={760} height={40} fill="#8A6A40" stroke={LINE} strokeWidth={4} />
          {[0, 1, 2, 3].map((i) => {
            const x = 70 + i * 180 + row * 30;
            const y = 1440 + row * 220;
            const bob = Math.sin(f / 14 + i + row) * 2;
            return (
              <g key={i} transform={`translate(${x} ${y + bob})`}>
                <path d="M-56 120 Q-60 20 -40 0 L40 0 Q60 20 56 120Z" fill="#F4F2EC" stroke={LINE} strokeWidth={3} />
                <path d="M-30 4 L0 30 L30 4" stroke="#C83A2A" strokeWidth={10} fill="none" />
                <ellipse cx={0} cy={-40} rx={40} ry={44} fill="#2A2224" stroke={LINE} strokeWidth={3} />
              </g>
            );
          })}
        </g>
      ))}
      <rect width={W} height={H} fill="#FFF0C8" opacity={0.06} />
    </g>
  );
};

/* ================= Cận cảnh ================= */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

/* Dưới nước: bàn tay đàn ông to, thô, có vết sẹo ở kẽ tay, thọc xuống túm lấy cổ áo hoa của đứa trẻ; bọt khí, trăng vỡ trên mặt nước */
const CTayTumCo: React.FC = () => {
  const f = useCurrentFrame();
  const dn = Math.min(1, f / 24);
  return (
    <g>
      <NenCan c="#0A1620" />
      <rect x={0} y={0} width={W} height={260} fill="#1E3444" />
      {Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={540 + Math.sin(f / 8 + i) * 60} cy={120 + i * 18} rx={70 - i * 7} ry={6} fill="#C8D8D0" opacity={0.5 - i * 0.05} />)}
      {[0, 1, 2].map((k) => <path key={k} d={`M${300 + k * 220} 260 L${200 + k * 260} 1920`} stroke="#4A7088" strokeWidth={60} opacity={0.08} />)}
      {/* cổ áo hoa nhí của đứa trẻ (dưới khung) */}
      <g transform="translate(540 1380)">
        <path d="M-420 540 L-360 40 Q-180 -40 0 80 Q180 -40 360 40 L420 540Z" fill="#B8AEA4" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 16 }).map((_, i) => {
          const x = -300 + ((i * 113) % 600);
          const y = 120 + ((i * 89) % 380);
          return <circle key={i} cx={x} cy={y} r={14} fill="#9A6A72" opacity={0.85} />;
        })}
        <path d="M-200 0 Q0 160 200 0" fill="none" stroke="#8A8078" strokeWidth={10} />
        {/* tóc bết trôi */}
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-160 + i * 40} -10 q${Math.sin(f / 10 + i) * 30} -120 ${-20 + i * 4} -260`} stroke="#0A0A0C" strokeWidth={10} fill="none" />)}
      </g>
      {/* bàn tay túm cổ áo */}
      <g transform={`translate(560 ${600 + dn * 640})`}>
        <path d="M-120 -800 L-90 -120 L90 -120 L130 -800Z" fill="#8A6448" stroke={LINE} strokeWidth={5} />
        <path d="M-150 -140 Q-170 40 -120 120 Q-40 170 60 150 Q170 120 180 30 Q170 -110 120 -150Z" fill="#A87A58" stroke={LINE} strokeWidth={5} />
        {[-110, -50, 10, 70].map((x) => <path key={x} d={`M${x} 60 q10 60 28 70`} stroke={LINE} strokeWidth={4} fill="none" />)}
        {/* sẹo ở kẽ tay */}
        <path d="M-40 -60 L30 -20" stroke="#E8B8A8" strokeWidth={10} strokeLinecap="round" />
        <path d="M-40 -60 L30 -20" stroke="#8A3A2A" strokeWidth={3} strokeDasharray="6 6" />
      </g>
      {/* bọt khí */}
      {Array.from({ length: 12 }).map((_, i) => {
        const t = ((f * 1.4 + i * 37) % 160) / 160;
        return <circle key={i} cx={200 + ((i * 131) % 700) + Math.sin(f / 6 + i) * 10} cy={1800 - t * 1600} r={6 + (i % 4) * 4} fill="none" stroke="#C8E0E8" strokeWidth={3} opacity={0.7 * (1 - t)} />;
      })}
      <rect width={W} height={H} fill="#1E4A5A" opacity={0.3} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/* Hồi ức: hai bàn tay nhỏ của đứa trẻ níu cổ áo cánh xanh dưới nước, rồi tuột ra; mặt nước khép lại */
const CTayTuot: React.FC = () => {
  const f = useCurrentFrame();
  const slip = f > 60 ? Math.min(1, (f - 60) / 40) : 0;
  const close = f > 100 ? Math.min(1, (f - 100) / 40) : 0;
  return (
    <g>
      <NenCan c="#14222A" />
      <rect x={0} y={0} width={W} height={700} fill="#24343C" />
      {/* mép bậc đá rêu */}
      <path d="M0 700 L1080 640 L1080 760 L0 820Z" fill="#5A6458" stroke={LINE} strokeWidth={5} />
      <path d="M0 708 Q540 660 1080 648" stroke="#3E6A3A" strokeWidth={14} fill="none" />
      {/* áo cánh xanh chìm dần */}
      <g transform={`translate(540 ${1300 + slip * 260})`} opacity={1 - close * 0.8}>
        <path d="M-300 -160 Q-160 -240 0 -200 Q160 -240 300 -160 L320 400 L-320 400Z" fill="#3E6E7E" stroke={LINE} strokeWidth={5} />
        <path d="M-120 -210 Q0 -100 120 -210" stroke="#2E5662" strokeWidth={14} fill="none" />
        {[-60, 60, 180].map((y) => <circle key={y} cx={0} cy={y} r={14} fill="#E8E4DA" />)}
      </g>
      {/* hai bàn tay nhỏ, níu rồi tuột */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${540 + s * (110 + slip * 120)} ${1120 - slip * 220}) scale(${s} 1) rotate(${slip * 20})`}>
          <path d="M-60 -500 L-30 -40 L60 -40 L80 -500Z" fill="#D8AE8C" stroke={LINE} strokeWidth={4} />
          <path d="M-60 -50 Q-90 40 -50 110 Q0 140 50 110 Q90 50 70 -50Z" fill="#E0B694" stroke={LINE} strokeWidth={4} />
          {[-30, 0, 30].map((x) => <path key={x} d={`M${x} 60 q4 30 0 56`} stroke={LINE} strokeWidth={3} fill="none" />)}
        </g>
      ))}
      {/* mặt nước khép lại: gợn và lớp nước tối phủ */}
      <rect x={0} y={820} width={W} height={1100} fill="#0C1820" opacity={0.35 + close * 0.55} />
      {[0, 1, 2].map((k) => {
        const r = ((f * 3 + k * 120) % 360);
        return <ellipse key={k} cx={540} cy={900} rx={r} ry={r * 0.25} fill="none" stroke="#9AB4C0" strokeWidth={4} opacity={0.5 * (1 - r / 360)} />;
      })}
      <rect width={W} height={H} fill="#304868" opacity={0.25} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/* Nền nhà đất: vệt chân ướt (bàn chân con gái thon) từ ngõ sau đi vào bậc cửa,
 * chồng lên vệt chân bùn nhỏ (trẻ con) từ buồng đi ra ngõ sau — hai vệt ngược chiều */
const CHaiVetChan: React.FC = () => {
  const f = useCurrentFrame();
  const n = 8;
  return (
    <g>
      <NenCan c="#5A4634" />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 151) % 1080} cy={(i * 197) % 1920} r={4 + (i % 3)} fill="#3E3024" />)}
      {/* bậc cửa (trên) và cửa ngõ sau (dưới, sáng) */}
      <path d="M180 0 L900 0 L940 150 L140 150Z" fill="#7A6248" stroke={LINE} strokeWidth={5} />
      <rect x={340} y={1820} width={400} height={100} fill="#C8D0C0" opacity={0.6} />
      {Array.from({ length: n }).map((_, i) => {
        const t = i / (n - 1);
        const show = Math.min(1, 0.55 + Math.max(0, f / 8 - i) * 0.45);
        return (
          <g key={i}>
            {/* vệt bùn nhỏ đi xuống (ra ngõ sau) */}
            <Chan x={420 + (i % 2 ? 26 : -26)} y={250 + t * 1500} a={180} s={1.3} c="#22140A" o={0.9 * show} />
            {/* vệt ướt thon đi lên (vào bậc cửa) */}
            <Chan x={640 + (i % 2 ? 30 : -30)} y={1750 - t * 1500} a={0} s={1.3} c="#141418" slim o={0.75 * show} />
          </g>
        );
      })}
      {/* nước còn đọng ánh sáng ở vệt ướt */}
      {Array.from({ length: 4 }).map((_, i) => <ellipse key={i} cx={640 + (i % 2 ? 30 : -30)} cy={1750 - i * 430} rx={8} ry={3} fill="#9AB0C0" opacity={0.6} />)}
      <rect width={W} height={H} fill="#FFF0D0" opacity={0.06} />
    </g>
  );
};

/* Bậc đá rêu lúc tảng sáng, sương: hàng vết chân trần ướt, bàn chân con gái thon dài, từ mép nước đi lên */
const CVetChanCon: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#A8B0B0" />
      <rect x={0} y={0} width={W} height={500} fill="#C8D0D0" />
      {/* bốn bậc đá nhìn từ trên xuống, mép nước dưới cùng */}
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <rect x={60} y={420 + k * 330} width={960} height={300} fill={k === 3 ? "#5E6A5E" : "#8A8478"} stroke={LINE} strokeWidth={5} />
          <path d={`M60 ${430 + k * 330} Q540 ${410 + k * 330} 1020 ${432 + k * 330}`} stroke="#4E7A3E" strokeWidth={14} opacity={0.7} fill="none" />
          {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={120 + ((i * 173 + k * 61) % 840)} cy={470 + k * 330 + ((i * 37) % 200)} rx={30} ry={10} fill="#5E7A4E" opacity={0.4} />)}
        </g>
      ))}
      <rect x={0} y={1680} width={W} height={240} fill="#3E5A5A" />
      {[0, 1, 2].map((k) => <line key={k} x1={100 + k * 300 + Math.sin(f / 20 + k) * 20} y1={1740 + k * 50} x2={260 + k * 300} y2={1740 + k * 50} stroke="#8AA8A0" strokeWidth={3} opacity={0.5} />)}
      {/* hàng vết chân thon đi lên */}
      {Array.from({ length: 8 }).map((_, i) => (
        <Chan key={i} x={520 + (i % 2 ? 40 : -40)} y={1600 - i * 170} a={-4 + (i % 2) * 8} s={1.9} c="#2A2E30" slim o={0.8 - i * 0.04} />
      ))}
      {/* giọt nước còn đọng */}
      {[0, 1, 2].map((k) => <ellipse key={k} cx={480 + k * 50} cy={1500 - k * 340} rx={10} ry={4} fill="#E8F0F4" opacity={0.7} />)}
      {/* sương */}
      {[0, 1, 2].map((k) => <ellipse key={k} cx={((f * (0.8 + k * 0.3) + k * 400) % 1600) - 260} cy={500 + k * 400} rx={480} ry={80} fill="#F0F2F4" opacity={0.22} />)}
    </g>
  );
};

const CLOSEUP_CV4_LIST: Record<string, [string, React.FC]> = {
  tayTumCo: ["dưới nước: bàn tay đàn ông to có sẹo kẽ tay túm cổ áo hoa của đứa trẻ, bọt khí", CTayTumCo],
  tayTuot: ["hai bàn tay nhỏ níu cổ áo cánh xanh dưới nước rồi tuột ra, mặt nước khép lại", CTayTuot],
  haiVetChan: ["nền nhà đất: vệt chân bùn nhỏ đi ra ngõ sau chồng lên vệt chân ướt thon đi vào bậc cửa, ngược chiều", CHaiVetChan],
  vetChanCon: ["bậc đá rêu tảng sáng: hàng vết chân trần ướt, bàn chân con gái thon, từ mép nước đi lên", CVetChanCon],
};
export const CLOSEUP_CV4 = Object.keys(CLOSEUP_CV4_LIST);
export const CLOSEUP_CV4_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_CV4_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCV4: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_CV4_LIST[item]?.[1];
  return C ? <C /> : null;
};

/* Đèn bão, ánh đuốc dùng cho ao đình đêm có người mò (vẽ trong AoDinh variant "lamp") */
export const DenBao: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <Glow x={0} y={0} r={260 + Math.sin(f / 4 + x) * 12} k={0.9} />
      <path d="M-20 -40 L20 -40 L26 20 L-26 20Z" fill="#FFD890" stroke={LINE} strokeWidth={3} />
      <path d="M-24 -40 Q0 -70 24 -40" stroke={LINE} strokeWidth={4} fill="none" />
      <rect x={-28} y={20} width={56} height={14} fill="#5A4A30" stroke={LINE} strokeWidth={2} />
    </g>
  );
};
