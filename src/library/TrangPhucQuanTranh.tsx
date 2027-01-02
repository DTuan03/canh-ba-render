import React from "react";

/* Trang phục tập "Một canh hầu, hai người cùng xưng là Quan" (15/12/2026), vẽ ĐÈ lên khung nhân vật 200x400 của Character.tsx.
 * look.quanTranh: aoRong (áo ngự lam thêu rồng, hổ phù, đai lam, khăn xếp lam) · aoRongRach (áo ấy rách toạc sau khi thuồng luồng thoát ra)
 *   · aoMua (áo mưa nilon lam rách, chân đất lấm bùn) · dayChuyen (dây chuyền vàng, ví da) · choi (chổi tre quét sân)
 * look.nhap: quan (mắt sáng lam, uy) · ta (mắt đục, con ngươi dọc, taCuoi: mép kéo tới mang tai, tay áo nhỏ nước) · look.ngoeo: độ ngoẹo cổ.
 * Không import từ Character.tsx (tránh vòng). */
const LINE = "#2B2233";
export const LAM = "#1F56B4";
export const LAM_D = "#12326F";
export const LAM_L = "#4C8BE6";
export const VANG = "#F0C252";
export const VANG_D = "#A8761E";
export const VANG_L = "#FFF0B4";
export type QuanTranhKieu = "aoRong" | "aoRongRach" | "aoMua" | "dayChuyen" | "choi";

/** Rồng thêu vàng: thân uốn, vảy, vây lưng, bờm, râu, móng. Tâm (0,0), rộng ~120. */
export const RongTheu: React.FC<{ s?: number; flip?: boolean }> = ({ s = 1, flip }) => {
  const d = "M-52 34 C-34 6 -14 2 -2 20 C12 40 38 36 42 12 C46 -10 24 -20 8 -12 C-8 -4 -24 -14 -20 -32";
  return (
    <g transform={`scale(${flip ? -s : s} ${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={VANG_D} strokeWidth={14} />
      <path d={d} stroke={VANG} strokeWidth={10} />
      <path d={d} stroke={VANG_L} strokeWidth={5} strokeDasharray="1 5" />
      {/* vây lưng */}
      {[[-40, 12], [-26, 2], [-8, 8], [4, 26], [22, 36], [40, 28], [48, 8], [36, -14], [18, -20]].map(([x, y], i) => (
        <path key={i} d={`M${x - 3} ${y} l${3 + (i % 3)} -9 l5 8`} fill={VANG_L} stroke={VANG_D} strokeWidth={1.2} />
      ))}
      {/* đuôi lửa */}
      <path d="M-52 34 q-14 2 -18 14 q10 -4 14 0 q-2 8 -10 12 q18 2 22 -16Z" fill={VANG} stroke={VANG_D} strokeWidth={1.5} />
      {/* chân, móng */}
      {[[-16, 12, -1], [30, 30, 1]].map(([x, y, k], i) => (
        <path key={i} d={`M${x} ${y} l${4 * k} 14 m0 0 l-7 5 m7 -5 l0 8 m0 -8 l7 5`} stroke={VANG} strokeWidth={3} />
      ))}
      {/* đầu: bờm, sừng, hàm, râu, mắt */}
      <path d="M-20 -30 q-20 -2 -24 14 q8 -6 12 -2 q-8 6 -6 14 q8 -8 16 -6Z" fill={VANG_L} stroke={VANG_D} strokeWidth={1.4} />
      <path d="M-32 -30 Q-34 -48 -16 -50 Q2 -50 8 -40 L20 -38 Q22 -32 12 -31 L2 -30 Q10 -26 4 -22 Q-16 -18 -32 -30Z" fill={VANG} stroke={VANG_D} strokeWidth={2} />
      <path d="M-20 -49 q-6 -14 -18 -14 M-12 -50 q-2 -14 -12 -18" stroke={VANG_L} strokeWidth={3} />
      <path d="M18 -36 q12 4 14 16 M16 -34 q4 8 2 16" stroke={VANG_L} strokeWidth={2} />
      <circle cx={-6} cy={-41} r={3.2} fill="#C0392B" stroke={VANG_L} strokeWidth={1.2} />
    </g>
  );
};

/** Hổ phù: mặt hổ thêu trước ngực (bán kính ~20) */
export const HoPhu: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <circle r={23} fill="#B02A22" stroke={VANG} strokeWidth={3} />
    <circle r={23} fill="none" stroke={VANG_L} strokeWidth={1} strokeDasharray="2 3" />
    <path d="M-17 -7 Q-19 -19 -9 -15 Q0 -20 9 -15 Q19 -19 17 -7 Q20 9 0 18 Q-20 9 -17 -7Z" fill={VANG} stroke={VANG_D} strokeWidth={1.6} />
    <path d="M-13 -8 q6 -5 10 1 M13 -8 q-6 -5 -10 1" stroke={LINE} strokeWidth={2.4} fill="none" />
    <circle cx={-7} cy={-3} r={2.6} fill="#fff" stroke={LINE} strokeWidth={1.2} />
    <circle cx={7} cy={-3} r={2.6} fill="#fff" stroke={LINE} strokeWidth={1.2} />
    <path d="M-4 3 L4 3 L0 7Z" fill={LINE} />
    <path d="M-10 9 Q0 14 10 9 M-6 10 l1 5 M6 10 l-1 5" stroke={LINE} strokeWidth={1.8} fill="#fff" />
    <path d="M-3 -15 h6 M-4 -12 h8 M0 -16 v6" stroke="#7A1E18" strokeWidth={1.8} />
  </g>
);

const May: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <path d={`M${x - 12 * k} ${y} q-2 -9 7 -9 q3 -8 11 -2 q9 -3 9 6 q5 4 -2 7 h-22 Z`} fill="none" stroke={VANG} strokeWidth={1.8} opacity={0.85} />
);

/** Thân áo ngự: thay cả thân và tà áo (vẽ đè). */
export const AoRong: React.FC<{ kneel: boolean; frame: number; rach?: boolean; uot?: boolean; id: string }> = ({ kneel, frame, rach, uot, id }) => {
  const sw = Math.sin(frame / 14) * 3;
  const b = kneel ? 302 : 368;
  const ta = kneel ? `M50 206 L150 206 L184 ${b - 6} Q100 ${b + 16} 16 ${b - 6}Z` : `M50 206 L150 206 Q170 290 ${182 + sw} ${b - 4} Q100 ${b + 14} ${18 + sw} ${b - 4} Q30 290 50 206Z`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={LAM_L} />
          <stop offset="38%" stopColor={LAM} />
          <stop offset="100%" stopColor={uot ? "#0A1F48" : LAM_D} />
        </linearGradient>
        <clipPath id={`${id}c`}><path d={ta} /></clipPath>
      </defs>
      <path d={ta} fill={`url(#${id}r)`} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
      <g clipPath={`url(#${id}c)`}>
        <g transform={`translate(${kneel ? 100 : 100 + sw * 0.4} ${kneel ? 262 : 288})`}><RongTheu s={kneel ? 0.82 : 1.02} /></g>
        <May x={44} y={kneel ? 284 : 330} /><May x={152} y={kneel ? 244 : 250} k={0.9} /><May x={50} y={240} k={0.7} /><May x={158} y={kneel ? 286 : 326} />
        {/* sóng thủy ba ở gấu: năm màu */}
        {[["#F4F1EA", 0], [VANG, 6], ["#58B0D8", 12], ["#C0392B", 18]].map(([c, dy], i) => (
          <path key={i} d={Array.from({ length: 9 }).map((_, k) => `M${4 + k * 24} ${b + 4 - (18 - Number(dy))} q12 -16 24 0`).join(" ")} stroke={c as string} strokeWidth={4} fill="none" />
        ))}
        {/* nếp vải */}
        <path d={`M70 224 Q62 290 ${56 + sw} ${b} M132 224 Q142 290 ${146 + sw} ${b}`} stroke="#0A1F4A" strokeWidth={2.5} fill="none" opacity={0.45} />
        {uot && <path d={`M16 ${b - 60} Q60 ${b - 80} 100 ${b - 56} T184 ${b - 64} L190 ${b + 20} L10 ${b + 20}Z`} fill="#061430" opacity={0.5} />}
      </g>
      {/* thân trên */}
      <path d="M56 138 Q100 122 144 138 L152 214 L48 214Z" fill={`url(#${id}r)`} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
      {/* vân kiên vai: cánh sen viền vàng */}
      <path d="M50 142 Q54 170 76 168 Q86 180 100 178 Q114 180 124 168 Q146 170 150 142 Q100 120 50 142Z" fill={LAM_D} stroke={VANG} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M60 148 q8 14 18 12 M140 148 q-8 14 -18 12" stroke={VANG_L} strokeWidth={1.8} fill="none" />
      {[62, 74, 126, 138].map((x) => <circle key={x} cx={x} cy={152} r={2.2} fill={VANG_L} />)}
      {/* cổ giao lĩnh trắng, viền vàng */}
      <path d="M82 128 L100 152 L118 128" fill="#F8F4EA" stroke={VANG} strokeWidth={5} strokeLinejoin="round" />
      <g transform="translate(100 184)"><HoPhu s={0.92} /></g>
      {/* đai lam thêu, mặt ngọc, dải tua */}
      <rect x={47} y={207} width={106} height={17} rx={4} fill="#163C86" stroke={VANG} strokeWidth={2.6} />
      <path d="M54 215.5 h92" stroke={VANG_L} strokeWidth={2} strokeDasharray="4 5" />
      <rect x={88} y={204} width={24} height={23} rx={5} fill="#58D0C0" stroke={VANG} strokeWidth={3} />
      {[78, 122].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 224 Q${x + sw * (i ? -1 : 1)} 250 ${x + (i ? 5 : -5) + sw} ${kneel ? 270 : 286}`} stroke="#2E6FD2" strokeWidth={8} fill="none" />
          <path d={`M${x} 224 Q${x + sw * (i ? -1 : 1)} 250 ${x + (i ? 5 : -5) + sw} ${kneel ? 270 : 286}`} stroke={VANG} strokeWidth={1.5} fill="none" strokeDasharray="3 4" />
          <path d={`M${x + (i ? 5 : -5) + sw} ${kneel ? 270 : 286} l-5 12 m5 -12 l0 14 m0 -14 l5 12`} stroke={VANG} strokeWidth={2} />
        </g>
      ))}
      {rach && (
        <g>
          {/* rách toạc giữa lưng/ngực: lộ áo lót trắng, chỉ vàng đứt */}
          <path d="M84 136 L92 160 L82 182 L96 204 L84 236 L98 268 L90 320 L116 320 L110 270 L122 240 L108 206 L120 180 L108 158 L116 136Z" fill="#E8E4DA" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M92 160 l-12 -4 M82 182 l-12 6 M120 180 l12 -4 M122 240 l14 4 M84 236 l-12 8" stroke={VANG} strokeWidth={2} />
        </g>
      )}
    </g>
  );
};

/** Tay áo thụng: x = mép trái của cánh tay (rect 20 rộng, 140→240) */
export const TayAoRong: React.FC<{ x: number; uot?: boolean; frame: number }> = ({ x, uot, frame }) => (
  <g>
    <path d={`M${x} 142 Q${x + 10} 136 ${x + 20} 142 L${x + 36} 236 Q${x + 10} 246 ${x - 16} 236Z`} fill={LAM} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
    <path d={`M${x - 13} 222 Q${x + 10} 232 ${x + 33} 222 L${x + 36} 236 Q${x + 10} 246 ${x - 16} 236Z`} fill={VANG} stroke={LINE} strokeWidth={1.8} />
    <path d={`M${x - 10} 230 q6 -6 11 0 t11 0 t11 0 t11 0`} stroke="#B02A22" strokeWidth={2} fill="none" />
    <path d={`M${x + 4} 168 q8 -8 12 0 q4 10 -6 12 q-10 4 -6 14 q6 8 14 2`} stroke={VANG} strokeWidth={2.6} fill="none" strokeLinecap="round" />
    <path d={`M${x + 3} 150 L${x - 4} 214`} stroke="#0A1F4A" strokeWidth={2} opacity={0.4} />
    {uot && [0, 1, 2, 3].map((k) => {
      const t = ((frame * 1.3 + k * 11) % 34) / 34;
      return <path key={k} d={`M${x - 10 + k * 13} ${240 + t * 110} q-3.5 8 0 10 q3.5 -2 0 -10Z`} fill="#9FD8E8" stroke="#1E4050" strokeWidth={1} opacity={1 - t * 0.7} />;
    })}
    {uot && <path d={`M${x - 14} 232 Q${x + 10} 244 ${x + 34} 232 L${x + 34} 240 Q${x + 10} 250 ${x - 14} 240Z`} fill="#0A2030" opacity={0.6} />}
  </g>
);

/** Khăn xếp lam nhiều nếp, trang sức vàng giữa trán */
export const KhanLam: React.FC = () => (
  <g>
    <path d="M44 76 Q36 22 70 14 Q100 4 130 14 Q164 22 156 76 Q100 48 44 76Z" fill={LAM} stroke={LINE} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${46 + i * 4} ${62 - i * 11} Q100 ${38 - i * 10} ${154 - i * 4} ${62 - i * 11}`} stroke={i % 2 ? LAM_L : LAM_D} strokeWidth={3} fill="none" />)}
    <path d="M45 73 Q100 46 155 73" stroke={VANG} strokeWidth={5} fill="none" />
    <path d="M100 22 L108 38 L100 52 L92 38Z" fill={VANG} stroke={LINE} strokeWidth={1.8} />
    <circle cx={100} cy={40} r={4} fill="#C0392B" />
    <path d="M86 46 q-12 -2 -16 -12 M114 46 q12 -2 16 -12" stroke={VANG} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M150 68 Q170 96 162 134 M154 66 Q178 92 172 124" stroke={LAM_L} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M162 134 l-4 12 M162 134 l4 12 M172 124 l0 12" stroke={VANG} strokeWidth={2} />
  </g>
);

/** Mắt lúc nhập. quan: lam sáng, nghiêm; ta: to, vàng đục, con ngươi dọc, không chớp. */
export const MatNhap: React.FC<{ kind: "quan" | "ta" | "taCuoi"; frame: number }> = ({ kind, frame }) => {
  if (kind === "quan")
    return (
      <g>
        {[84, 116].map((cx, i) => (
          <g key={cx}>
            <ellipse cx={cx} cy={87} rx={17 + Math.sin(frame / 7) * 1.5} ry={11} fill="#7CC8FF" opacity={0.28} />
            <path d={i ? `M${cx - 11} 89 Q${cx} 77 ${cx + 12} 82 Q${cx + 4} 96 ${cx - 11} 89Z` : `M${cx + 11} 89 Q${cx} 77 ${cx - 12} 82 Q${cx - 4} 96 ${cx + 11} 89Z`} fill="#F2FBFF" stroke={LINE} strokeWidth={2.4} />
            <circle cx={cx} cy={86.5} r={4.6} fill="#1E7CE0" /><circle cx={cx} cy={86.5} r={2} fill="#E8FAFF" />
          </g>
        ))}
        <path d="M68 68 L94 77 M132 68 L106 77" stroke={LINE} strokeWidth={5.5} strokeLinecap="round" />
      </g>
    );
  const cuoi = kind === "taCuoi";
  return (
    <g>
      <path d="M64 98 Q84 108 96 98 M136 98 Q116 108 104 98" stroke="#2E4A48" strokeWidth={4} fill="none" opacity={0.5} />
      {[83, 117].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy={86} rx={12.5} ry={11.5} fill="#D6DC74" stroke={LINE} strokeWidth={2.6} />
          <ellipse cx={cx} cy={86} rx={12.5} ry={11.5} fill="#5A7A30" opacity={0.25} />
          <ellipse cx={cx + Math.sin(frame / 23) * 1.5} cy={86} rx={2.4} ry={9.6} fill="#0A0C08" />
          <circle cx={cx - 4} cy={81} r={1.8} fill="#fff" opacity={0.9} />
        </g>
      ))}
      {/* mép kéo rộng quá mang tai, răng nhọn */}
      {cuoi && (() => { const m = 5 + Math.abs(Math.sin(frame / 4)) * 7; return <g><path d={`M46 96 Q72 ${112} 100 112 Q128 112 154 96 Q140 ${118 + m} 100 ${119 + m} Q60 ${118 + m} 46 96Z`} fill="#12080C" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />{[62, 72, 82, 92, 102, 112, 122, 132].map((x) => { const y = 112 - Math.pow((x + 4 - 100) / 54, 2) * 15; return <path key={x} d={`M${x} ${y} l4 ${5 + m * 0.4} l4 -${5 + m * 0.4}Z`} fill="#EEF2E0" stroke={LINE} strokeWidth={0.9} />; })}<path d="M44 92 q-3 4 2 7 M156 92 q3 4 -2 7" stroke={LINE} strokeWidth={2.6} fill="none" /></g>; })()}
      <path d="M56 66 q4 20 0 34 M146 60 q-5 22 -1 40" stroke="#3E6A70" strokeWidth={2.4} fill="none" opacity={0.6} />
    </g>
  );
};

/** Vạt áo mưa bay phía sau (vẽ TRƯỚC thân): lúc Quan mượn miệng thì bay rộng như áo bào. */
export const AoMuaSau: React.FC<{ frame: number; bay?: boolean; kneel: boolean }> = ({ frame, bay, kneel }) => {
  const w = Math.sin(frame / 7) * 8, w2 = Math.sin(frame / 5 + 1) * 6;
  if (kneel) return null;
  return bay ? (
    <g>
      <path d={`M60 140 Q${-10 + w} 190 ${-44 + w} ${310 + w2} L${-26 + w} ${300} L${-22 + w} ${334 + w2} L${0 + w} ${312} L${14} ${346 + w2} L40 322 L58 350 L142 350 L160 322 L${186} ${346 - w2} L${200 - w} 312 L${222 - w} ${334 - w2} L${226 - w} 300 L${244 - w} ${310 - w2} Q${210 - w} 190 140 140Z`} fill="#3E7A9E" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M60 150 Q${14 + w} 220 ${-14 + w} 300 M140 150 Q${186 - w} 220 ${214 - w} 300 M66 160 Q40 250 32 326 M134 160 Q160 250 168 326`} stroke="#A8E0F8" strokeWidth={3} fill="none" opacity={0.55} />
    </g>
  ) : null;
};

/** Áo mưa nilon lam rách + chân đất. */
export const AoMua: React.FC<{ kneel: boolean; legH: number; skin: string; frame: number; quan?: boolean }> = ({ kneel, legH, skin, frame, quan }) => {
  const sw = Math.sin(frame / 11) * 2;
  const b = kneel ? 296 : 322;
  const fy = 246 + legH;
  return (
    <g>
      {kneel ? (
        <g fill={skin} stroke={LINE} strokeWidth={2.5}><ellipse cx={44} cy={300} rx={19} ry={9} /><ellipse cx={156} cy={300} rx={19} ry={9} /></g>
      ) : (
        [80, 118].map((x, i) => (
          <g key={x}>
            {/* ống chân trần lấm bùn */}
            <path d={`M${x - 9} 306 L${x + 11} 306 L${x + 10} ${fy} L${x - 8} ${fy}Z`} fill={skin} stroke={LINE} strokeWidth={2.8} />
            <path d={`M${x - 12} ${fy + 8} Q${x - 14} ${fy - 8} ${x - 2} ${fy - 8} L${x + 11} ${fy - 8} Q${x + 18} ${fy + 2} ${x + 16} ${fy + 8}Z`} fill={skin} stroke={LINE} strokeWidth={2.8} transform={i ? undefined : `translate(${2 * x} 0) scale(-1 1)`} />
            <path d={`M${x - 8} ${fy - 16} q8 6 18 -2 l0 14 l-18 0Z M${x - 5} 322 q6 8 10 0 q0 12 -8 10Z`} fill="#5A4028" opacity={0.75} />
            {[0, 1, 2].map((k) => <path key={k} d={`M${x - 7 + k * 6} ${fy + 7} l0 -4`} stroke={LINE} strokeWidth={1.6} />)}
          </g>
        ))
      )}
      {/* thân áo mưa: rộng, gấu rách răng cưa */}
      <path
        d={`M54 138 Q100 124 146 138 L${kneel ? 164 : 160 + sw} ${b - 12} L152 ${b - 4} L146 ${b - 26} L136 ${b + 2} L124 ${b - 12} L116 ${b - 2} L106 ${b - 34} L96 ${b} L84 ${b - 10} L74 ${b + 4} L64 ${b - 22} L56 ${b - 2} L${kneel ? 36 : 40 + sw} ${b - 10}Z`}
        fill={quan ? "#4E90B4" : "#6E9DB4"} stroke={LINE} strokeWidth={3} strokeLinejoin="round"
      />
      <path d={`M142 138 L${158 + sw} ${b - 14} L130 ${b - 14} Q138 210 122 134Z`} fill="#123248" opacity={0.18} />
      {/* ánh nilon */}
      <path d={`M66 150 Q58 210 ${54 + sw} ${b - 24} M78 160 Q74 200 76 236 M134 154 Q142 200 ${146 + sw} ${b - 40} M112 226 Q116 256 112 ${b - 20}`} stroke="#DDF2FA" strokeWidth={2.6} fill="none" opacity={0.75} strokeLinecap="round" />
      {/* vết rách lộ áo may ô, miếng vá băng dính, bùn */}
      <path d="M112 172 L130 180 L120 188 L134 200 L114 198 L106 186Z" fill="#C8BCA8" stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
      <path d="M66 214 l22 -8 l4 11 l-22 8Z" fill="#D8C88C" stroke="#8A7A4A" strokeWidth={1.5} opacity={0.9} />
      <path d={`M60 ${b - 44} q10 -6 18 2 q4 12 -10 12 q-12 -2 -8 -14Z M128 ${b - 60} q8 2 6 12 q-10 4 -12 -4Z`} fill="#6A4A2E" opacity={0.6} />
      {/* mũ áo mưa hất sau gáy, khuy bấm */}
      <path d="M60 138 Q66 118 100 134 Q134 118 140 138 Q120 152 100 146 Q80 152 60 138Z" fill="#5A8AA4" stroke={LINE} strokeWidth={2.6} />
      <path d={`M100 146 L98 ${b - 36}`} stroke={LINE} strokeWidth={1.8} opacity={0.6} />
      {[166, 204, 242].map((y) => <circle key={y} cx={99} cy={y} r={2.8} fill="#EAF6FA" stroke={LINE} strokeWidth={1.3} />)}
    </g>
  );
};
export const TayAoMua: React.FC<{ x: number; skin: string; quan?: boolean }> = ({ x, skin, quan }) => (
  <g>
    <rect x={x + 2} y={196} width={16} height={44} rx={7} fill={skin} stroke={LINE} strokeWidth={2.6} />
    <path d={`M${x - 2} 142 Q${x + 10} 136 ${x + 22} 142 L${x + 26} 206 L${x + 19} 200 L${x + 13} 214 L${x + 6} 202 L${x - 5} 210Z`} fill={quan ? "#4E90B4" : "#6E9DB4"} stroke={LINE} strokeWidth={2.8} strokeLinejoin="round" />
    <path d={`M${x + 4} 150 L${x + 2} 192`} stroke="#DDF2FA" strokeWidth={2.4} opacity={0.75} />
  </g>
);

export const DayChuyen: React.FC = () => (
  <g>
    <path d="M78 132 Q84 172 100 174 Q116 172 122 132" stroke="#8A6414" strokeWidth={6} fill="none" />
    <path d="M78 132 Q84 172 100 174 Q116 172 122 132" stroke="#F2C84A" strokeWidth={3.6} fill="none" strokeDasharray="4 2" />
    <circle cx={100} cy={178} r={6.5} fill="#F2C84A" stroke="#8A6414" strokeWidth={2} />
    {/* sơ mi: hàng cúc, túi, điếu bút */}
    <path d="M100 186 L100 258" stroke="#2A0C14" strokeWidth={1.8} opacity={0.7} />
    {[198, 216, 234, 252].map((y) => <circle key={y} cx={104} cy={y} r={2} fill="#F4E8D8" />)}
    <path d="M114 180 h20 v20 q-10 6 -20 0Z" fill="none" stroke="#2A0C14" strokeWidth={2} opacity={0.7} />
    <rect x={54} y={250} width={92} height={9} fill="#17120E" stroke={LINE} strokeWidth={1.8} /><rect x={92} y={248} width={16} height={13} rx={2} fill="#F2C84A" stroke={LINE} strokeWidth={1.8} />
  </g>
);

/** Đạo cụ: giấy có dấu đỏ · long đao sơn son (dựng đứng) · chổi tre */
export const GiayDau: React.FC = () => (
  <g transform="translate(0 -22) rotate(-5)">
    <path d="M-26 -38 L24 -40 L27 26 L-23 30Z" fill="#F7F0DC" stroke={LINE} strokeWidth={2.2} />
    {[-28, -20, -12, -4, 4].map((y, i) => <path key={y} d={`M-18 ${y} h${i === 4 ? 18 : 34}`} stroke="#5A5464" strokeWidth={2} />)}
    <ellipse cx={14} cy={15} rx={6.5} ry={8.5} fill="#C8281E" /><path d="M10 13 q4 -5 8 0 M10 17 q4 -5 8 0" stroke="#F7B0A0" strokeWidth={1} fill="none" />
  </g>
);
export const LongDaoNho: React.FC<{ sang?: boolean }> = ({ sang }) => (
  <g transform="translate(0 6)">
    {sang && <ellipse cx={-2} cy={-150} rx={46} ry={96} fill="#6CC4FF" opacity={0.35} />}
    <rect x={-4} y={-112} width={8} height={214} rx={3} fill="#B02A22" stroke={LINE} strokeWidth={2.4} />
    {[-70, -30, 10, 50, 84].map((y) => <rect key={y} x={-5} y={y} width={10} height={6} fill={VANG} stroke={LINE} strokeWidth={1} />)}
    <path d="M-12 -112 Q0 -124 12 -112 L9 -102 L-9 -102Z" fill={VANG} stroke={LINE} strokeWidth={2} />
    <path d="M-8 -120 Q-12 -172 -2 -206 Q6 -226 26 -232 Q16 -214 18 -196 Q34 -160 10 -120Z" fill={sang ? "#E8F8FF" : "#D8DDE0"} stroke={sang ? "#3A9CF0" : LINE} strokeWidth={2.6} strokeLinejoin="round" />
    <path d="M-2 -128 Q-5 -172 6 -206" stroke={sang ? "#6CC4FF" : "#8A949C"} strokeWidth={3} fill="none" />
    <path d="M-8 -150 l-10 -8 l9 -2Z" fill={VANG} stroke={LINE} strokeWidth={1.4} />
    <path d="M-10 -104 q-14 10 -10 28 M-8 -102 q-6 14 0 26" stroke="#C0392B" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);
export const ChoiTre: React.FC = () => (
  <g transform="translate(0 0) rotate(10)">
    <rect x={-3.5} y={-96} width={7} height={170} rx={3} fill="#C8A45A" stroke={LINE} strokeWidth={2} />
    {[-60, -20, 20].map((y) => <path key={y} d={`M-3 ${y} h6`} stroke="#8A6A34" strokeWidth={2} />)}
    <path d="M-6 70 L6 70 L24 122 Q0 132 -24 122Z" fill="#A8894A" stroke={LINE} strokeWidth={2.2} />
    {[-14, -7, 0, 7, 14].map((x) => <path key={x} d={`M${x * 0.3} 76 L${x} 124`} stroke="#6A5226" strokeWidth={1.8} />)}
  </g>
);
