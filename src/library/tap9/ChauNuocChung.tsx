import React from "react";
import { useCurrentFrame } from "remotion";
import { QuanTuanTranh } from "../SceneryQuanTranh";
import { Chu, Quang, R, r01 } from "./ToSoChung";
import { L, useUid, vach } from "./ChauNuocNguoi";

/* Đồ vật dùng chung tập "Chồng tôi trục vong bằng chậu nước". Gốc tọa độ ghi ở từng món.
 * CHẬU ĐỒNG (giống nhau suốt tập): đồng vàng cam, vành dày cuộn mép, hai quai vòng, đáy có vòng tròn đồng tâm.
 * HỘP KIM CHỈ bằng sắt: hộp tròn sơn lam đậm, viền ren trắng, hoa văn bông tuyết trắng giữa nắp (không chữ, không nhãn).
 * GÓI BỘT: gói giấy báo nhỏ gấp chéo, ngả vàng, không ghi chữ gì. */
export const DONG = "#D08A3A", DONG_D = "#8A4E1E", DONG_S = "#FFD898", HOP = "#24508E", HOP_D = "#163460";

/* ---------- chậu đồng ---------- */
export type Nuoc = "trong" | "den" | "loang" | "rong" | "up" | "hanh";
/** gốc = tâm miệng chậu, rộng 400 (s = 1). k: độ loang mực 0..1 (nuoc = loang). ngan: rung (0..1). tayX: chỗ tay nhúng (loang tỏa ra từ đó) */
export const ChauDong: React.FC<{ x: number; y: number; s?: number; nuoc?: Nuoc; k?: number; ngan?: number; tayX?: number; bong?: boolean }> = ({ x, y, s = 1, nuoc = "trong", k = 1, ngan = 0, tayX = 0, bong = true }) => {
  const f = useCurrentFrame(), id = useUid(), rung = ngan ? Math.sin(f * 2.4) * 2.2 * ngan : 0;
  if (nuoc === "up") return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={124} rx={214} ry={30} fill="#000" opacity={0.25} /><path d="M-206 116 Q-196 -20 -110 -40 H110 Q196 -20 206 116Z" fill={DONG} stroke={L} strokeWidth={9} /><ellipse cy={116} rx={206} ry={22} fill={DONG_D} stroke={L} strokeWidth={8} /><ellipse cy={-40} rx={110} ry={20} fill="#E8A858" stroke={L} strokeWidth={7} /><path d="M-170 70 Q-150 -6 -90 -22" stroke={DONG_S} strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />{[-1, 1].map((q) => <circle key={q} cx={q * 214} cy={40} r={24} fill="none" stroke={L} strokeWidth={12} />)}{[-1, 1].map((q) => <circle key={q} cx={q * 214} cy={40} r={24} fill="none" stroke={DONG} strokeWidth={6} />)}{vach(5).map((_, i) => <circle key={i} cx={-150 + i * 70} cy={90 + (i % 2) * 8} r={6} fill="#6AA04A" opacity={0.6} />)}</g>;
  return (
    <g transform={`translate(${x + rung} ${y}) scale(${s})`} strokeLinejoin="round">
      {bong && <ellipse cy={150} rx={230} ry={36} fill="#000" opacity={0.28} />}
      {[-1, 1].map((q) => <g key={q}><circle cx={q * 214} cy={34} r={26} fill="none" stroke={L} strokeWidth={13} /><circle cx={q * 214} cy={34} r={26} fill="none" stroke={DONG} strokeWidth={7} /></g>)}
      <path d="M-200 0 Q-196 120 -110 142 H110 Q196 120 200 0Z" fill={DONG} stroke={L} strokeWidth={9} />
      <path d="M-180 26 Q-170 104 -104 124" stroke={DONG_S} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} /><path d="M150 30 Q144 100 96 128" stroke={DONG_D} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.5} />
      <path d="M-196 40 Q0 80 196 40" stroke={DONG_D} strokeWidth={5} fill="none" opacity={0.6} />
      <ellipse rx={206} ry={60} fill="#E8A858" stroke={L} strokeWidth={9} />
      <defs><clipPath id={id}><ellipse cy={6} rx={180} ry={48} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <ellipse cy={6} rx={180} ry={48} fill={nuoc === "rong" ? "#B8702E" : "#C07A34"} />
        {[34, 22, 10].map((r) => <ellipse key={r} cy={12} rx={r * 3} ry={r * 0.8} fill="none" stroke={DONG_D} strokeWidth={3} opacity={0.6} />)}
        {nuoc === "hanh" && <g><ellipse cy={6} rx={180} ry={48} fill="#5A3A26" />{vach(14).map((_, i) => <circle key={i} cx={-150 + r01(i, 3) * 300} cy={-14 + r01(i, 5) * 40} r={7} fill="#3E2618" />)}</g>}
        {(nuoc === "trong" || nuoc === "loang") && <g><ellipse cy={6} rx={180} ry={48} fill="#BFE8F0" opacity={0.42} />{vach(3).map((_, i) => <path key={i} d={`M${-120 + i * 70 + Math.sin(f / 15 + i) * 10} ${-10 + i * 14} q30 -8 60 0`} stroke="#FFF" strokeWidth={5} opacity={0.6} fill="none" strokeLinecap="round" />)}</g>}
        {nuoc === "loang" && vach(9).map((_, i) => { const a = r01(i, 4) * 6.28, d = r01(i, 7) * 120 * k, r = (20 + r01(i, 9) * 50) * Math.min(1, k * 1.6); return <ellipse key={i} cx={tayX + Math.cos(a) * d} cy={10 + Math.sin(a) * d * 0.28} rx={r * 1.6 + 6} ry={r * 0.45 + 2} fill="#140E1E" opacity={0.25 + 0.75 * Math.min(1, k * 1.3)} />; })}
        {nuoc === "loang" && k > 0.6 && <ellipse cy={6} rx={180} ry={48} fill="#140E1E" opacity={(k - 0.6) * 2.4} />}
        {nuoc === "den" && <g><ellipse cy={6} rx={180} ry={48} fill="#120C18" /><path d={`M-90 ${-8 + Math.sin(f / 20) * 3} q40 -8 90 0`} stroke="#5A5070" strokeWidth={5} opacity={0.5} fill="none" strokeLinecap="round" /></g>}
        {ngan > 0 && vach(4).map((_, i) => { const u = ((f / 26 + i / 4) % 1); return <ellipse key={i} cy={8} rx={20 + u * 170} ry={6 + u * 44} fill="none" stroke="#FFFFFF" strokeWidth={4 - u * 3} opacity={(1 - u) * 0.8 * ngan} />; })}
      </g>
      <ellipse rx={206} ry={60} fill="none" stroke={DONG_D} strokeWidth={4} opacity={0.5} /><path d="M-150 -42 Q-60 -64 40 -60" stroke={DONG_S} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.9} />
      {nuoc === "hanh" && vach(11).map((_, i) => { const bx = -140 + i * 28, h = 120 + r01(i, 2) * 90, w = Math.sin(f / 22 + i) * 5; return <path key={i} d={`M${bx} ${10 + (i % 3) * 6} Q${bx + w - 6} ${-h * 0.5} ${bx + w + (i % 2 ? 14 : -10)} ${-h}`} stroke={i % 2 ? "#4AA84E" : "#6CC45A"} strokeWidth={9} fill="none" strokeLinecap="round" />; })}
      {ngan > 0 && <g stroke="#FFF6C8" strokeWidth={8} strokeLinecap="round" opacity={0.4 + 0.5 * ngan * Math.abs(Math.sin(f / 4))}>{[-1, 1].map((q) => [0, 1, 2].map((j) => <path key={`${q}${j}`} d={`M${q * (240 + j * 40)} ${-20 - j * 30} q${q * 20} -10 ${q * 30} -30`} fill="none" />))}</g>}
    </g>
  );
};

/* ---------- hộp kim chỉ bằng sắt ---------- */
/** gốc = giữa đáy, rộng 280 (s = 1). mo: nắp mở (nắp dựng sau lưng hộp); goi: trong hộp có xấp gói giấy báo (chỉ dùng từ cảnh lật) */
export const HopKimChi: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean; goi?: boolean; toi?: boolean }> = ({ x, y, s = 1, r = 0, mo, goi, toi }) => {
  const Bong = ({ cx, cy, k = 1 }: { cx: number; cy: number; k?: number }) => <g transform={`translate(${cx} ${cy}) scale(${k} ${k * 0.32})`} stroke="#F4F6FA" strokeWidth={5} strokeLinecap="round">{[0, 60, 120].map((a) => <path key={a} d="M-40 0 H40 M28 -10 L40 0 L28 10 M-28 -10 L-40 0 L-28 10" transform={`rotate(${a})`} />)}<circle r={9} fill="#F4F6FA" /></g>;
  const ren = (cy: number, rx: number, ry: number, n: number) => vach(n).map((_, i) => { const a = (i / n) * Math.PI; return <circle key={i} cx={Math.cos(a) * rx} cy={cy + Math.sin(a) * ry} r={5} fill="#F4F6FA" />; });
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={8} rx={150} ry={26} fill="#000" opacity={0.25} />
      {mo && <g transform="translate(40 -120) rotate(-14)"><ellipse rx={150} ry={150} fill={HOP} stroke={L} strokeWidth={8} /><ellipse rx={126} ry={126} fill="none" stroke="#F4F6FA" strokeWidth={5} strokeDasharray="4 10" /><g transform="scale(1 3.1)"><Bong cx={0} cy={0} k={1.4} /></g></g>}
      <path d="M-140 -90 V-6 Q0 34 140 -6 V-90Z" fill={HOP} stroke={L} strokeWidth={8} />
      <g>{ren(-14, 134, 22, 16)}</g><path d="M-140 -60 Q0 -24 140 -60" stroke="#F4F6FA" strokeWidth={4} fill="none" strokeDasharray="10 8" />
      <path d="M-120 -76 V-20" stroke="#5A86C8" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
      {!mo ? <g><ellipse cy={-96} rx={146} ry={36} fill={HOP} stroke={L} strokeWidth={8} /><path d="M-146 -96 V-80 Q0 -42 146 -80 V-96" fill={HOP_D} stroke={L} strokeWidth={6} /><ellipse cy={-98} rx={118} ry={26} fill="none" stroke="#F4F6FA" strokeWidth={4} strokeDasharray="4 8" /><Bong cx={0} cy={-98} k={1.2} /><path d="M-100 -112 Q-40 -126 20 -122" stroke="#7AA4E0" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        : <g><ellipse cy={-90} rx={140} ry={34} fill="#C8CED8" stroke={L} strokeWidth={8} /><ellipse cy={-86} rx={124} ry={26} fill="#8E96A4" />
          {goi ? <g>{[[-70, -96, -12], [-20, -104, 8], [36, -98, -6], [84, -92, 14], [-40, -82, 4], [20, -84, -14], [60, -110, 3], [-90, -84, 18]].map(([a, b, q], i) => <GoiGiay key={i} x={a} y={b} r={q} s={0.66} />)}</g>
            : <g>{[["#E8483A", -70, -96], ["#F6C22E", -20, -100], ["#46B06A", 40, -94], ["#F4F6FA", 86, -90]].map(([c, a, b], i) => <g key={i}><ellipse cx={a as number} cy={b as number} rx={24} ry={12} fill={c as string} stroke={L} strokeWidth={4} /><ellipse cx={a as number} cy={(b as number) - 3} rx={8} ry={4} fill="#C89A5A" /></g>)}<path d="M-40 -78 L30 -84 M-30 -72 L50 -76" stroke="#E8ECF0" strokeWidth={3} /><path d="M-110 -82 q30 -14 60 4 t60 -4" stroke="#E8483A" strokeWidth={3} fill="none" /></g>}</g>}
      {toi && <path d="M-146 -130 H146 V20 H-146Z" fill="#000" opacity={0.25} />}
    </g>
  );
};
/** gói giấy báo gấp chéo, ngả vàng. gốc = tâm, 120 × 80 */
export const GoiGiay: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-60 -36 H60 V36 H-60Z" fill="#E4D6A8" stroke={L} strokeWidth={5} /><path d="M-52 -22 H10 M-52 -10 H30 M-52 2 H-4 M18 2 H48 M-52 14 H22 M-52 26 H40" stroke="#8A8068" strokeWidth={3} opacity={0.7} /><path d="M-60 -36 L0 6 L60 -36" fill="#EEE2B8" stroke={L} strokeWidth={4} /><path d="M-6 -6 H6" stroke="#B8A880" strokeWidth={3} /><path d="M-60 36 L-40 22" stroke="#C8B488" strokeWidth={3} /></g>;

/* ---------- ban thờ Quan, tranh, nhang ---------- */
/** tranh Quan Lớn Tuần Tranh in mua ở chợ, khung gỗ sơn đỏ chỉ vàng. gốc = giữa đáy, rộng w, cao 1,36w */
export const TranhQuan: React.FC<{ x: number; y: number; w?: number; cuon?: boolean }> = ({ x, y, w = 300, cuon }) => {
  const id = useUid(), h = w * 1.36;
  if (cuon) return <g transform={`translate(${x} ${y})`}><path d={`M${-w / 2} -30 H${w / 2} V30 H${-w / 2}Z`} fill="#F2E6C8" stroke={L} strokeWidth={7} /><ellipse cx={-w / 2} rx={16} ry={30} fill="#C8382E" stroke={L} strokeWidth={6} /><ellipse cx={w / 2} rx={16} ry={30} fill="#C8382E" stroke={L} strokeWidth={6} /><path d={`M${-w / 2 + 30} -30 V30 M${-w / 2 + 70} -30 V30`} stroke={L} strokeWidth={3} opacity={0.4} /><path d={`M${-w * 0.2} -32 H${w * 0.2}`} stroke="#1F56B4" strokeWidth={8} /></g>;
  return (
    <g transform={`translate(${x - w / 2} ${y - h})`} strokeLinejoin="round">
      <rect x={10} y={14} width={w} height={h} fill="#000" opacity={0.3} />
      <R x={0} y={0} w={w} h={h} f="#B0281E" k={8} /><R x={w * 0.06} y={w * 0.06} w={w * 0.88} h={h - w * 0.12} f="#F0C252" k={4} />
      <defs><clipPath id={id}><rect x={w * 0.09} y={w * 0.09} width={w * 0.82} height={h - w * 0.18} /></clipPath><linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8F0F8" /><stop offset="0.55" stopColor="#8CC0EC" /><stop offset="1" stopColor="#1F4E8E" /></linearGradient></defs>
      <g clipPath={`url(#${id})`}><rect x={0} y={0} width={w} height={h} fill={`url(#${id}g)`} /><Quang x={w / 2} y={h * 0.32} r={w * 0.5} k={0.9} c="#FFF2C0" />
        <g transform={`translate(${w / 2} ${h * 0.94})`}><QuanTuanTranh x={0} y={0} s={(h * 0.78) / 1180} /></g>
        {vach(5).map((_, i) => <path key={i} d={`M${-20 + i * w * 0.26} ${h * 0.93} q${w * 0.06} ${-w * 0.07} ${w * 0.13} 0 t${w * 0.13} 0`} stroke="#E8F4FF" strokeWidth={w * 0.016} fill="none" />)}</g>
    </g>
  );
};
/** bát hương sứ lam + ba nén nhang. gốc = giữa đáy bát, rộng 130. tat = khung nhang tắt (khói đứt, đầu nhang tàn) */
export const BatHuong: React.FC<{ x: number; y: number; s?: number; tat?: number; khongNhang?: boolean }> = ({ x, y, s = 1, tat, khongNhang }) => {
  const f = useCurrentFrame(), da = tat != null && f >= tat, u = tat != null ? Math.max(0, f - tat) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {!khongNhang && [-22, 0, 22].map((a, i) => { const tx = a * 2.2, ty = -250 - Math.abs(a) * 0.4; return <g key={i}><path d={`M${a * 0.6} -60 L${tx} ${ty}`} stroke={L} strokeWidth={9} /><path d={`M${a * 0.6} -60 L${tx} ${ty}`} stroke="#C8382E" strokeWidth={4.5} /><path d={`M${a * 0.6} -60 L${a * 0.9} -110`} stroke="#E84A3A" strokeWidth={6} />
        {!da ? <g><circle cx={tx} cy={ty} r={7} fill="#FF7A2A" /><circle cx={tx} cy={ty} r={14} fill="#FFB060" opacity={0.35 + 0.2 * Math.sin(f / 3 + i)} /><path d={`M${tx} ${ty - 4} q${14 + Math.sin(f / 9 + i) * 10} -60 0 -120 t${Math.sin(f / 11 + i) * 18} -130`} stroke="#F4F0EA" strokeWidth={6} fill="none" opacity={0.75} /></g>
          : <g><circle cx={tx} cy={ty} r={6} fill="#5A5050" /><path d={`M${tx} ${ty - 30 - u * 3} q${14} -50 ${Math.sin(i) * 10} -100`} stroke="#F4F0EA" strokeWidth={6} fill="none" opacity={Math.max(0, 0.75 - u / 40)} /><path d={`M${tx - 8} ${ty - 8} l16 -4`} stroke="#F4F0EA" strokeWidth={3} opacity={Math.max(0, 0.6 - u / 20)} /></g>}</g>; })}
      <path d="M-66 -70 H66 Q62 -10 34 0 H-34 Q-62 -10 -66 -70Z" fill="#F2F4F8" stroke={L} strokeWidth={7} /><path d="M-62 -52 H62 M-56 -30 H56" stroke="#2F62B8" strokeWidth={5} /><ellipse cy={-70} rx={66} ry={12} fill="#D8CDB4" stroke={L} strokeWidth={6} />
    </g>
  );
};
/** ban thờ Quan trong nhà Tuyên: bàn gỗ hai tầng sơn đỏ, tranh Quan, bát hương, hai lọ hoa cúc, đĩa quả, đèn thờ đỏ, kiếm gỗ. gốc = giữa mép trên mặt bàn chính, rộng ~560 */
export const BanTho: React.FC<{ x: number; y: number; s?: number; tat?: number; khongTranh?: boolean; phongBi?: boolean }> = ({ x, y, s = 1, tat, khongTranh, phongBi }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {!khongTranh && <g><Quang x={0} y={-300} r={360} k={0.6} c="#9CCBFF" /><TranhQuan x={0} y={-150} w={300} /></g>}
      <path d="M-230 -150 H230 V-110 H-230Z" fill="#9A2A22" stroke={L} strokeWidth={8} /><path d="M-210 -110 V0 M210 -110 V0" stroke={L} strokeWidth={22} /><path d="M-210 -110 V0 M210 -110 V0" stroke="#B83A2A" strokeWidth={12} />
      <BatHuong x={0} y={-150} s={0.8} tat={tat} />
      {[-160, 160].map((q) => <g key={q} transform={`translate(${q} -150)`}><path d="M-24 0 Q-34 -40 -18 -70 H18 Q34 -40 24 0Z" fill="#F2F4F8" stroke={L} strokeWidth={6} /><path d="M-26 -34 H26" stroke="#2F62B8" strokeWidth={5} />{vach(5).map((_, i) => <g key={i}><path d={`M0 -70 L${(i - 2) * 22} ${-140 - (i % 2) * 20}`} stroke="#3E8A3A" strokeWidth={5} /><circle cx={(i - 2) * 22} cy={-140 - (i % 2) * 20} r={14} fill="#F6C22E" stroke={L} strokeWidth={4} /></g>)}</g>)}
      <g transform="translate(-96 -150)"><ellipse rx={44} ry={10} fill="#E8E4D8" stroke={L} strokeWidth={5} />{[[-18, -16, "#F2A62E"], [16, -16, "#E8483A"], [0, -38, "#A8D04A"]].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={17} fill={c as string} stroke={L} strokeWidth={4} />)}</g>
      <g transform="translate(100 -150)"><path d="M-14 0 V-46 H14 V0Z" fill="#C8382E" stroke={L} strokeWidth={5} /><ellipse cy={-58} rx={20} ry={16} fill="#FFDA6A" stroke={L} strokeWidth={4} /><circle cy={-58} r={30} fill="#FFC860" opacity={0.25 + 0.1 * Math.sin(f / 7)} /></g>
      {phongBi && <PhongBi x={-150} y={-176} s={0.36} r={-6} day />}
      <path d="M-270 0 H270 V44 H-270Z" fill="#B83A2A" stroke={L} strokeWidth={9} /><path d="M-250 44 H250 V290 H-250Z" fill="#8E2A22" stroke={L} strokeWidth={9} /><path d="M-230 70 H230 M-230 90 H230" stroke="#F0C252" strokeWidth={5} /><path d="M-90 130 H90 V250 H-90Z" fill="#7A2018" stroke="#F0C252" strokeWidth={5} /><circle cy={190} r={22} fill="none" stroke="#F0C252" strokeWidth={5} />
    </g>
  );
};

/* ---------- đồ trong nhà ---------- */
/** phong bì trắng, gốc = tâm, 360 × 220. day = dày cộp */
export const PhongBi: React.FC<{ x: number; y: number; s?: number; r?: number; day?: boolean }> = ({ x, y, s = 1, r = 0, day }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{day && <path d="M-180 -110 L-170 -128 H190 L180 -110 V110 L190 92 V-128" fill="#E8E0CC" stroke={L} strokeWidth={6} />}<rect x={-180} y={-110} width={360} height={220} rx={8} fill="#FFFAEE" stroke={L} strokeWidth={8} /><path d="M-176 -104 L0 20 L176 -104" fill="none" stroke={L} strokeWidth={7} />{day && <path d="M-140 80 H140" stroke="#4AB4D8" strokeWidth={10} opacity={0.6} />}</g>;
/** chai rượu thủy tinh nút lá chuối, gốc = giữa đáy, cao 300. nap: còn nguyên nắp nhựa đỏ */
export const ChaiRuou: React.FC<{ x: number; y: number; s?: number; r?: number; muc?: number; nap?: boolean }> = ({ x, y, s = 1, r = 0, muc = 0.5, nap }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-50 0 V-170 Q-50 -200 -20 -214 V-280 H20 V-214 Q50 -200 50 -170 V0Z" fill="#D8EEF0" fillOpacity={0.75} stroke={L} strokeWidth={7} /><path d={`M-46 -4 V${-170 * muc} H46 V-4Z`} fill="#F4F0C8" opacity={0.7} /><path d="M-30 -150 V-30" stroke="#FFF" strokeWidth={9} opacity={0.7} strokeLinecap="round" />{nap ? <rect x={-24} y={-306} width={48} height={30} rx={6} fill="#D8382E" stroke={L} strokeWidth={6} /> : <path d="M-20 -280 Q0 -320 22 -290" fill="#7AA83A" stroke={L} strokeWidth={6} />}</g>;
/** phích nước Rạng Đông hoa (không chữ), gốc = giữa đáy, cao 360. vo = vỡ tung */
export const Phich: React.FC<{ x: number; y: number; s?: number; r?: number; vo?: boolean }> = ({ x, y, s = 1, r = 0, vo }) => vo ? <g transform={`translate(${x} ${y}) scale(${s})`}>{[[-120, -10, 30], [-40, 6, -20], [60, -4, 60], [140, 10, -40], [10, -30, 10], [-80, 20, 80]].map(([a, b, q], i) => <path key={i} transform={`translate(${a} ${b}) rotate(${q})`} d="M-26 -10 L10 -24 L28 6 L-6 20Z" fill={i % 2 ? "#E8F0F4" : "#C8D4DC"} stroke={L} strokeWidth={5} />)}<path d="M-180 26 Q0 50 200 22" stroke="#BFE4F0" strokeWidth={14} opacity={0.6} fill="none" /><g transform="translate(150 -30) rotate(70)"><path d="M-60 -70 H60 V70 H-60Z" fill="#E84A6A" stroke={L} strokeWidth={6} /><circle r={26} fill="#F6C22E" stroke={L} strokeWidth={4} /></g></g>
  : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-60 0 V-280 Q-60 -310 -40 -316 H40 Q60 -310 60 -280 V0Z" fill="#E84A6A" stroke={L} strokeWidth={7} /><circle cy={-150} r={34} fill="#F6C22E" stroke={L} strokeWidth={5} />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={Math.cos((a * Math.PI) / 180) * 34} cy={-150 + Math.sin((a * Math.PI) / 180) * 34} rx={14} ry={9} fill="#FFF" stroke={L} strokeWidth={3} />)}<path d="M-40 -316 V-350 H40 V-316" fill="#C8C8D0" stroke={L} strokeWidth={6} /><path d="M60 -250 Q100 -230 60 -110" stroke={L} strokeWidth={9} fill="none" /><path d="M-62 -40 H62 M-62 -260 H62" stroke="#B8283E" strokeWidth={8} /></g>;
/** bóng đèn tròn treo dây, gốc = bóng */
export const BongDen: React.FC<{ x: number; y: number; r?: number; c?: string; tat?: boolean }> = ({ x, y, r = 700, c = "#FFD890", tat }) => { const f = useCurrentFrame(); return <g><path d={`M${x} -200 V${y - 30}`} stroke={L} strokeWidth={6} /><path d={`M${x - 16} ${y - 34} H${x + 16} V${y - 14} H${x - 16}Z`} fill="#8A8A90" stroke={L} strokeWidth={4} />{!tat && <Quang x={x} y={y + 30} r={r} k={0.85 + 0.04 * Math.sin(f / 5)} c={c} />}<circle cx={x} cy={y + 8} r={28} fill={tat ? "#C8C8C0" : "#FFF8D8"} stroke={L} strokeWidth={5} /></g>; };
/** xe lăn nhìn nghiêng (bánh lớn bên phải khung khi lat = false). gốc = giữa đáy, rộng ~300 */
export const XeLan: React.FC<{ x: number; y: number; s?: number; lat?: boolean; quay?: number }> = ({ x, y, s = 1, lat, quay = 0 }) => <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round"><ellipse cy={4} rx={170} ry={14} fill="#000" opacity={0.25} /><path d="M-110 -170 V-310 M-110 -310 L-140 -330" stroke={L} strokeWidth={14} fill="none" /><path d="M-110 -170 V-310" stroke="#9AA4B0" strokeWidth={7} /><path d="M-120 -170 H90 L120 -90 M60 -170 L100 -20 M110 -90 H150" stroke={L} strokeWidth={12} fill="none" /><path d="M-120 -170 H90" stroke="#3E6FA0" strokeWidth={20} /><g transform={`translate(-30 -110) rotate(${quay})`}><circle r={108} fill="none" stroke={L} strokeWidth={16} /><circle r={96} fill="none" stroke="#C8D2DC" strokeWidth={5} />{[0, 45, 90, 135].map((a) => <path key={a} d="M0 -96 V96" transform={`rotate(${a})`} stroke="#C8D2DC" strokeWidth={3} />)}<circle r={10} fill="#8A94A4" stroke={L} strokeWidth={3} /></g><circle cx={110} cy={-24} r={24} fill="#3A3E4E" stroke={L} strokeWidth={6} /></g>;
/** chiếu cói (hình thang phối cảnh): q = bốn góc trên trái, trên phải, dưới phải, dưới trái */
export type Q4 = [[number, number], [number, number], [number, number], [number, number]];
export const ChieuCoi: React.FC<{ q: Q4; v?: string; c?: string; n?: number }> = ({ q, v = "#C8382E", c = "#EAD08A", n = 12 }) => { const [a, b, g, d] = q; const at = (u: number, w: number) => [a[0] + (b[0] - a[0]) * u + ((d[0] + (g[0] - d[0]) * u) - (a[0] + (b[0] - a[0]) * u)) * w, a[1] + (b[1] - a[1]) * u + ((d[1] + (g[1] - d[1]) * u) - (a[1] + (b[1] - a[1]) * u)) * w]; const k = (u0: number, w0: number, u1: number, w1: number) => `M${at(u0, w0).join(" ")} L${at(u1, w0).join(" ")} L${at(u1, w1).join(" ")} L${at(u0, w1).join(" ")}Z`;
  return <g strokeLinejoin="round"><path d={k(0, 0, 1, 1)} fill={c} stroke={L} strokeWidth={8} />{vach(n).map((_, i) => <path key={i} d={`M${at(0, (i + 0.5) / n).join(" ")} L${at(1, (i + 0.5) / n).join(" ")}`} stroke="#C8A458" strokeWidth={3} opacity={0.7} />)}<path d={k(0.05, 0.08, 0.95, 0.92)} fill="none" stroke={v} strokeWidth={10} /><path d={k(0.12, 0.2, 0.88, 0.8)} fill="none" stroke="#2E7A5A" strokeWidth={6} /></g>; };
/** điện thoại cầm tay, màn hình tự vẽ (không logo): clip một ông thầy, tay nhúng chậu nước đen. gốc = tâm máy, 300 × 600 */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => { const f = useCurrentFrame(), id = useUid(), k = ((f % 120) / 120); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-150} y={-300} width={300} height={600} rx={40} fill="#1E2230" stroke={L} strokeWidth={10} /><defs><clipPath id={id}><rect x={-130} y={-260} width={260} height={520} rx={14} /></clipPath></defs><g clipPath={`url(#${id})`}><rect x={-130} y={-260} width={260} height={520} fill="#2A1E3A" /><Quang x={0} y={-120} r={240} k={0.6} c="#FFB050" /><path d="M-130 -60 H130 V60 H-130Z" fill="#7A2A2A" /><g transform="translate(0 -40)"><circle cy={-120} r={40} fill="#E0B088" stroke={L} strokeWidth={4} /><path d="M-40 -150 Q0 -190 40 -150 Q0 -160 -40 -150Z" fill="#E8C030" /><path d="M-60 -76 Q0 -100 60 -76 L70 20 H-70Z" fill="#E8C030" stroke={L} strokeWidth={4} /></g><ChauDong x={0} y={70} s={0.42} nuoc="loang" k={k} tayX={20} /><path d={`M120 ${-10 + k * 30} L30 ${50 + k * 20}`} stroke="#D8A07A" strokeWidth={18} strokeLinecap="round" /><rect x={-130} y={170} width={260} height={90} fill="#000" opacity={0.6} /><path d="M-110 196 H60 M-110 226 H20" stroke="#FFF" strokeWidth={9} strokeLinecap="round" /><circle cx={100} cy={210} r={18} fill="#E8483A" /><path d="M-130 166 H130" stroke="#E8483A" strokeWidth={5} /><rect x={-130} y={166} width={260 * k} height={5} fill="#FFF" /></g><rect x={-40} y={-288} width={80} height={12} rx={6} fill="#0E1018" /></g>; };
/** mâm nhậu inox: đĩa lạc, đĩa lòng, chén, chai. gốc = tâm mâm */
export const MamNhau: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={20} rx={300} ry={84} fill="#000" opacity={0.25} /><ellipse rx={296} ry={82} fill="#C8D2DE" stroke={L} strokeWidth={10} /><ellipse rx={260} ry={66} fill="#EAF0F6" stroke="#9AA8B8" strokeWidth={5} /><g transform="translate(-130 -6)"><ellipse rx={70} ry={22} fill="#FFF" stroke={L} strokeWidth={6} />{vach(12).map((_, i) => <ellipse key={i} cx={-40 + r01(i, 2) * 80} cy={-10 + r01(i, 3) * 16} rx={9} ry={6} fill="#C8783A" />)}</g><g transform="translate(60 -20)"><ellipse rx={80} ry={24} fill="#FFF" stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${-50 + i * 20} 0 q10 -16 20 0`} stroke="#B85A4A" strokeWidth={9} fill="none" />)}</g><g transform="translate(-10 34)"><ellipse rx={56} ry={18} fill="#FFF" stroke={L} strokeWidth={6} /><ellipse rx={36} ry={10} fill="#58B848" /></g>{[[-230, 10], [200, 24], [150, -40]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><path d="M-16 -30 H16 L12 0 H-12Z" fill="#E8F4F8" stroke={L} strokeWidth={4} /></g>)}<ChaiRuou x={230} y={-20} s={0.5} muc={0.3} /></g>;
/** rãnh, lá chuối, gạch vỡ… nền sân gạch đỏ phối cảnh, từ y xuống. vo = gạch vỡ */
export const SanGach: React.FC<{ y: number; c?: string; v?: string; vo?: boolean; toi?: number }> = ({ y, c = "#C8705A", v = "#8E4A3A", vo = true, toi = 0 }) => <g><rect x={-300} y={y} width={1680} height={2400 - y} fill={c} /><path d={`M-300 ${y} H1380`} stroke={L} strokeWidth={9} /><g stroke={v} strokeWidth={5} opacity={0.75}>{[0.05, 0.13, 0.25, 0.42, 0.66, 1].map((u) => <path key={u} d={`M-300 ${y + u * 760} H1380`} />)}{vach(17).map((_, i) => <path key={i} d={`M${540 + (i - 8) * 96} ${y} L${540 + (i - 8) * 330} 2400`} />)}</g>{vo && vach(7).map((_, i) => { const a = r01(i, 3) * 1080, b = y + 60 + r01(i, 5) * 700; return <path key={i} d={`M${a} ${b} l${30} ${18} l-12 ${24} l40 10`} stroke={L} strokeWidth={4} fill="none" opacity={0.55} />; })}{toi > 0 && <rect x={-300} y={y} width={1680} height={2400 - y} fill="#0A0A20" opacity={toi} />}</g>;
/** thanh long đao (giá Quan), gốc = điểm tay cầm, cán dài 520·s, nghiêng r độ (0 = dựng đứng lưỡi lên) */
export const Dao: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-9} y={-260} width={18} height={560} rx={7} fill="#A8261E" stroke={L} strokeWidth={5} />{[-180, -60, 60, 180].map((k) => <rect key={k} x={-12} y={k} width={24} height={14} rx={3} fill="#F0C252" stroke={L} strokeWidth={3} />)}<path d="M-26 -262 Q-38 -294 -14 -312 H22 Q40 -292 26 -262Z" fill="#F0C252" stroke={L} strokeWidth={5} /><path d="M-18 -310 Q-38 -430 -12 -510 Q6 -566 64 -590 Q42 -546 46 -508 Q88 -420 22 -310Z" fill="#E6F4FC" stroke="#1E5AA8" strokeWidth={6} /><path d="M0 -320 Q-14 -420 6 -500" stroke="#6CC4FF" strokeWidth={8} fill="none" /><path d="M-14 -256 q-30 40 -22 90 M2 -256 q-12 46 -2 96" stroke="#C0392B" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
export const Chu2 = Chu;
