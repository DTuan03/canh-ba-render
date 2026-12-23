import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { Character } from "./Character";
import type { CharacterLook } from "./Character";
import { FONT } from "./Overlays";
import { AoHau, BongTuong, DO, DO_D, Khoi, LA, LA_D, LN, MamLe, MAU_AO, NamXoi, OngHoangDoi, Quang, rnd, VANG, VANG_D, VANG_L, XANH, XANH_L, XANH_N } from "./HoangDoiDo";

/* Bối cảnh tập "Vay trăm triệu hầu cho bằng bạn, Ông Hoàng Đôi chỉ lấy nắm xôi nguội" (15/12/2026), phần 1:
 * điện nhà chị Phượng (hai góc máy + nhìn từ bếp), bếp sau điện, con đường áo đi trong sương. */

export const useHas = (variant = "") => (k: string) => variant.split(/\s+/).includes(k);
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/** Người vẽ trong nền: (x, y) = chân, size = cao */
export const Nguoi: React.FC<{ x: number; y: number; size: number; look: Partial<CharacterLook>; expression?: React.ComponentProps<typeof Character>["expression"]; pose?: React.ComponentProps<typeof Character>["pose"]; flip?: boolean; back?: boolean; seed?: number }> = ({ x, y, size, look, expression = "neutral", pose = "idle", flip, back, seed = 0 }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} viewBox="0 0 200 400" overflow="visible">
    <Character look={{ hair: "short", hairColor: "#1C181C", shirt: "#6A7088", pants: "#2E2C36", ...look } as CharacterLook} expression={expression} pose={pose} flip={flip} back={back} seed={seed} />
  </svg>
);

/* ---------- đồ trong điện ---------- */
const DenLong: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = DO }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 26 + x) * 2.4}) scale(${s})`}>
      <path d="M0 -120 V0" stroke={LN} strokeWidth={5} /><circle cy={62} r={120} fill="#FF9A50" opacity={0.16} />
      <rect x={-30} y={-6} width={60} height={16} rx={4} fill={VANG} stroke={LN} strokeWidth={4} />
      <ellipse cy={62} rx={70} ry={56} fill={c} stroke={LN} strokeWidth={5} /><path d="M-38 16 Q-56 62 -38 108 M0 8 V116 M38 16 Q56 62 38 108" stroke="#FFB070" strokeWidth={4} fill="none" opacity={0.8} />
      <ellipse cy={62} rx={30} ry={40} fill="#FFE0A0" opacity={0.5} />
      <rect x={-28} y={112} width={56} height={14} rx={4} fill={VANG} stroke={LN} strokeWidth={4} />{[-14, 0, 14].map((a) => <path key={a} d={`M${a} 126 v54`} stroke={VANG} strokeWidth={5} />)}
    </g>
  );
};
const Nen: React.FC<{ x: number; y: number; h?: number; rap?: boolean; c?: string }> = ({ x, y, h = 70, rap, c = "#C8281E" }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 3 + x) * 4 + (rap ? 22 + Math.sin(f / 5) * 8 : 0);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-16 0 H16 L10 -14 H-10Z" fill={VANG} stroke={LN} strokeWidth={3} /><rect x={-7} y={-14 - h} width={14} height={h} fill={c} stroke={LN} strokeWidth={3} />
      <circle cy={-h - 34} r={44} fill="#FFC860" opacity={0.2} /><path d={`M-8 ${-h - 14} Q${-12 + w * 0.5} ${-h - 36} ${w} ${-h - (rap ? 42 : 62)} Q${12 + w * 0.5} ${-h - 34} 8 ${-h - 14}Z`} fill="#FFD860" stroke="#E07A20" strokeWidth={3} />
    </g>
  );
};
const BinhHoa: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#F25A84" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 15 }).map((_, i) => { const a = -Math.PI / 2 + (i - 7) * 0.19, r = 110 + (i % 3) * 34; const px = Math.cos(a) * r, py = -90 + Math.sin(a) * r; return <g key={i}><path d={`M0 -80 Q${px * 0.4} ${py * 0.7} ${px} ${py}`} stroke={LA_D} strokeWidth={5} fill="none" />{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} cx={px} cy={py - 12} rx={9} ry={15} fill={i % 4 === 0 ? "#FFF0E0" : c} stroke={LN} strokeWidth={2} transform={`rotate(${q} ${px} ${py})`} />)}<circle cx={px} cy={py} r={6} fill={VANG} /></g>; })}
    <path d="M-34 0 Q-62 -50 -28 -84 L-36 -104 H36 L28 -84 Q62 -50 34 0Z" fill="#F2EFE6" stroke={LN} strokeWidth={5} /><path d="M-46 -46 Q0 -26 46 -46 M-30 -22 q15 -14 30 0 q15 14 30 0" stroke="#2E62B4" strokeWidth={5} fill="none" />
  </g>
);

const BanTho: React.FC<{ tat?: boolean; rap?: boolean }> = ({ tat, rap }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {/* cửa võng, hoành phi */}
      <rect x={300} y={236} width={480} height={96} rx={8} fill={DO_D} stroke={VANG} strokeWidth={9} />
      <text x={540} y={304} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill={VANG} letterSpacing={1}>PHƯỢNG LINH ĐIỆN</text>
      <path d="M262 340 H818 V420 Q760 352 700 420 Q640 360 540 430 Q440 360 380 420 Q320 352 262 420Z" fill={VANG} stroke={LN} strokeWidth={5} />
      <path d="M284 356 H796 M300 376 q20 -16 40 0 q20 16 40 0 M700 376 q20 -16 40 0 q20 16 40 0 M460 372 q40 -18 80 0 q40 18 80 0" stroke={DO} strokeWidth={6} fill="none" />
      {[244, 806].map((x) => <g key={x}><rect x={x - 22} y={236} width={58} height={800} fill={DO} stroke={LN} strokeWidth={5} /><rect x={x - 8} y={360} width={30} height={560} fill={DO_D} stroke={VANG} strokeWidth={4} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x + 7} ${400 + i * 104} l12 22 l-12 22 l-12 -22Z`} fill={VANG} />)}</g>)}
      {/* hậu cung đỏ sẫm, ngai và tượng mờ */}
      <rect x={282} y={420} width={504} height={420} fill="#4A0E10" />
      <Quang x={536} y={600} r={330} c="#FFB050" o={0.65} id="hdbt" />
      {[[536, 800, 1], [388, 812, 0.72], [684, 812, 0.72]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-92 0 V-170 Q-92 -270 0 -292 Q92 -270 92 -170 V0Z" fill={VANG_D} stroke={LN} strokeWidth={5} /><path d="M-74 0 V-164 Q-74 -250 0 -268 Q74 -250 74 -164 V0Z" fill={DO_D} />
          <path d="M-58 0 Q-64 -110 -36 -136 Q0 -152 36 -136 Q64 -110 58 0Z" fill={["#C22A22", "#2F8E50", "#3064B4"][i]} stroke={LN} strokeWidth={4} /><path d="M-36 -132 L0 -80 L36 -132" stroke={VANG} strokeWidth={7} fill="none" />
          <circle cy={-168} r={30} fill="#F0CFA8" stroke={LN} strokeWidth={4} /><path d="M-12 -170 h8 M4 -170 h8 M-6 -156 q6 4 12 0" stroke={LN} strokeWidth={3} /><path d="M-38 -182 Q-34 -226 0 -230 Q34 -226 38 -182 Q0 -204 -38 -182Z" fill={VANG} stroke={LN} strokeWidth={4} />
          <ellipse cy={-60} rx={26} ry={15} fill="#F0CFA8" stroke={LN} strokeWidth={3} />
        </g>
      ))}
      {/* bàn ba tầng */}
      {[[270, 800, 540, 76], [236, 872, 608, 92], [200, 960, 680, 120]].map(([x, y, w, h], i) => (
        <g key={i}><rect x={x} y={y} width={w} height={h} fill={i % 2 ? "#8E1A16" : DO} stroke={LN} strokeWidth={5} /><rect x={x} y={y} width={w} height={14} fill={VANG} stroke={LN} strokeWidth={3} />{Array.from({ length: Math.floor(w / 62) }).map((_, k) => <path key={k} d={`M${x + 20 + k * 62} ${y + h - 14} q15 -38 30 0 q15 -38 -2 0`} stroke={VANG} strokeWidth={5} fill="none" />)}</g>
      ))}
      <BinhHoa x={330} y={876} s={0.62} /><BinhHoa x={750} y={876} s={0.62} c="#F0B030" />
      {[410, 470, 610, 670].map((x) => <Nen key={x} x={x} y={876} h={52} rap={rap} />)}
      {[290, 790].map((x) => <Nen key={x} x={x} y={964} h={86} rap={rap} />)}
      <g transform="translate(540 966)"><path d="M-64 -70 H64 Q70 -24 40 0 H-40 Q-70 -24 -64 -70Z" fill="#E8EDF2" stroke={LN} strokeWidth={5} /><path d="M-56 -46 q28 -16 56 0 q28 16 56 0" stroke="#2E62B4" strokeWidth={6} fill="none" /><ellipse cy={-70} rx={64} ry={12} fill="#B8A888" stroke={LN} strokeWidth={4} />{[-30, -15, 0, 15, 30].map((x, i) => <g key={x}><line x1={x * 0.6} y1={-72} x2={x} y2={-158 - (i % 2) * 12} stroke="#A82A24" strokeWidth={5} /><circle cx={x} cy={-160 - (i % 2) * 12} r={tat ? 4 : 6} fill={tat ? "#555" : "#FF6A20"} /></g>)}</g>
      {!tat && <Khoi x={540} y={800} h={360} w={30} n={3} o={0.34} />}
      <g opacity={0.9}>{[0, 1, 2].map((i) => { const t = (Math.sin(f / 9 + i * 2) + 1) / 2; return <circle key={i} cx={420 + i * 120} cy={470} r={10 + t * 5} fill={["#FFE070", "#FF7A60", "#80F0A0"][i]} opacity={0.5 + t * 0.5} />; })}</g>
    </g>
  );
};

const TranNha: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M0 0 H1080 V150 L820 236 H260 L0 150Z" fill="#5A1A16" /><path d="M0 150 L260 236 H820 L1080 150" stroke={VANG} strokeWidth={9} fill="none" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 270} 0 L${260 + i * 140} 236`} stroke="#34100E" strokeWidth={16} />)}
      {/* dây đèn nháy */}
      <path d="M0 190 Q270 330 540 230 Q810 330 1080 190" stroke="#1C3A22" strokeWidth={5} fill="none" />
      {Array.from({ length: 23 }).map((_, i) => { const t = i / 22, x = t * 1080, k = (t * 2) % 1, y = 190 + (t < 0.5 ? t * 80 : (1 - t) * 80) + Math.sin(k * Math.PI) * 62; const on = (Math.floor(f / 9) + i) % 3; return <g key={i}><circle cx={x} cy={y + 8} r={22} fill={["#FF5A5A", "#60E080", "#60A0FF", "#FFE060"][i % 4]} opacity={on ? 0.08 : 0.34} /><circle cx={x} cy={y + 8} r={8} fill={["#FF5A5A", "#60E080", "#60A0FF", "#FFE060"][i % 4]} opacity={on ? 0.5 : 1} /></g>; })}
    </g>
  );
};
const SanDien: React.FC = () => (
  <g>
    <rect y={1040} width={W} height={880} fill="#8A5A38" />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 ${1060 + i * i * 12} H1080`} stroke="#5E3820" strokeWidth={3} opacity={0.5} />)}
    {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${540 + (i - 6) * 60} 1040 L${540 + (i - 6) * 230} 1920`} stroke="#5E3820" strokeWidth={3} opacity={0.45} />)}
    <path d="M400 1044 H680 L900 1920 H180Z" fill="#A8201C" stroke={LN} strokeWidth={5} /><path d="M414 1044 L214 1920 M666 1044 L866 1920" stroke={VANG} strokeWidth={12} />
    {[0, 1, 2, 3, 4].map((i) => { const k = 0.4 + i * 0.22, y = 1110 + i * i * 38 + i * 40; return <g key={i} transform={`translate(540 ${y}) scale(${k} ${k * 0.4})`}><circle r={110} fill="none" stroke={VANG} strokeWidth={10} opacity={0.75} />{[0, 60, 120, 180, 240, 300].map((r) => <path key={r} d="M0 -96 q34 46 0 80 q-34 -34 0 -80" fill={VANG} opacity={0.5} transform={`rotate(${r})`} />)}</g>; })}
  </g>
);

/** Hai hàng mâm: i = 0 (gần) .. 5 (xa); s cao dần cho mâm chạm trần */
export const MAM: [number, number, number][] = [[68, 1850, 1.62], [128, 1560, 1.24], [182, 1370, 1.0], [222, 1240, 0.8], [252, 1150, 0.65], [276, 1086, 0.54]];
export const HaiHangMam: React.FC<{ huong?: number; bung?: (i: number) => number; tu?: number }> = ({ huong, bung, tu = 0 }) => (
  <g>
    {[...MAM.keys()].reverse().filter((i) => i >= tu).map((i) => {
      const [x, y, s] = MAM[i];
      return [-1, 1].map((m) => (
        <g key={`${i}${m}`} transform={`translate(${m < 0 ? x : W - x} ${y}) scale(1 1.16)`}><MamLe s={s} v={i * 2 + (m > 0 ? 1 : 0)} huong={huong} bung={bung ? bung(i * 2 + (m > 0 ? 1 : 0)) : 0} giay={!!bung} /></g>
      ));
    })}
  </g>
);

const AO_KHACH = ["#7A4A58", "#4A6A7A", "#8A6A3A", "#5A4A7A", "#3E6E58", "#A05A4A", "#6A6A72", "#8A3E4E"];
/** Khách quay lưng ngồi dưới, giơ điện thoại quay phim (ha: máy hạ lần lượt) */
export const KhachMay: React.FC<{ y?: number; ha?: boolean; quay?: boolean; n?: number }> = ({ y = 1920, ha, quay, n = 8 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = (i + 0.5) * (W / n) + (rnd(i, 7) - 0.5) * 40, yy = y - (i % 2) * 60;
        const h = ha ? interpolate(f, [20 + i * 9, 44 + i * 9], [0, 190], clamp) : 0;
        const tay = i % 3 !== 2;
        return (
          <g key={i}>
            {tay && (
              <g transform={`translate(${x + 44} ${yy - 340 + h + Math.sin(f / 15 + i) * 4})`} opacity={ha ? interpolate(h, [120, 190], [1, 0], clamp) : 1}>
                <path d="M-22 180 L-8 60 L22 60 L30 180Z" fill={AO_KHACH[i % 8]} stroke={LN} strokeWidth={4} />
                <rect x={-40} y={-64} width={80} height={132} rx={12} fill="#15161C" stroke={LN} strokeWidth={5} /><rect x={-32} y={-54} width={64} height={108} rx={5} fill="#F2B868" />
                <path d="M-32 54 V8 L-8 -14 L10 10 L32 -8 V54Z" fill={DO} /><circle cy={-18} r={11} fill={VANG_L} /><circle cx={20} cy={-42} r={5} fill="#FF3030" opacity={f % 30 < 18 ? 1 : 0.2} />
                <ellipse cx={-4} cy={62} rx={30} ry={14} fill="#E2B48E" stroke={LN} strokeWidth={4} />
              </g>
            )}
            <path d={`M${x - 92} ${yy + 60} Q${x - 96} ${yy - 86} ${x - 34} ${yy - 108} H${x + 34} Q${x + 96} ${yy - 86} ${x + 92} ${yy + 60}Z`} fill={AO_KHACH[i % 8]} stroke={LN} strokeWidth={5} />
            <circle cx={x} cy={yy - 160} r={58} fill={quay ? "#E6BC96" : ["#1E1A1E", "#2A2022", "#4A4244"][i % 3]} stroke={LN} strokeWidth={5} />
            {i % 2 === 0 ? <circle cx={x} cy={yy - 214} r={22} fill={["#1E1A1E", "#2A2022", "#4A4244"][i % 3]} stroke={LN} strokeWidth={4} /> : <path d={`M${x - 36} ${yy - 140} q36 24 72 0`} stroke="#000" strokeWidth={4} fill="none" opacity={0.35} />}
            <path d={`M${x - 44} ${yy - 190} Q${x} ${yy - 222} ${x + 44} ${yy - 190}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.14} />
          </g>
        );
      })}
    </g>
  );
};

/** Bức vách cuối điện có cửa bếp tối, giá áo thuê hai bên */
const VachBep: React.FC<{ khoi?: boolean; moc?: boolean }> = ({ khoi, moc }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect y={150} width={W} height={900} fill="#A84A30" /><rect y={150} width={W} height={900} fill="url(#hdvach)" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 94 + 20} 170 V1040`} stroke="#7E2E1C" strokeWidth={4} opacity={0.5} />)}
      <rect y={720} width={W} height={18} fill={VANG_D} /><rect y={1016} width={W} height={34} fill={DO_D} stroke={LN} strokeWidth={4} />
      {/* bằng khen, tranh, quạt treo */}
      {[[176, 330], [904, 330]].map(([x, y], i) => <g key={i}><rect x={x - 96} y={y - 70} width={192} height={150} fill="#F6E8C0" stroke={VANG} strokeWidth={12} /><path d={i ? `M${x - 60} ${y + 40} q30 -70 60 -20 q30 -60 60 20` : `M${x - 64} ${y + 46} Q${x} ${y - 70} ${x + 64} ${y + 46}Z`} fill={i ? "#5AA070" : "#E05A3A"} stroke={LN} strokeWidth={4} /><circle cx={x + 40} cy={y - 34} r={14} fill={DO} /></g>)}
      <rect x={330} y={336} width={420} height={84} rx={8} fill={DO_D} stroke={VANG} strokeWidth={8} /><text x={540} y={392} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill={VANG}>TÂM SÁNG LỄ ĐẦY</text>
      {/* giá treo áo thuê */}
      {[0, 1].map((m) => (
        <g key={m}>
          <path d={`M${m ? 720 : 60} 560 H${m ? 1020 : 360}`} stroke="#C8CCD2" strokeWidth={12} /><path d={`M${m ? 730 : 70} 560 V1040 M${m ? 1010 : 350} 560 V1040`} stroke="#8A8E96" strokeWidth={9} />
          {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${(m ? 752 : 92) + i * 47} 1000)`}>{moc ? <path d="M0 -440 q0 -18 12 -18 q10 2 8 12 M-40 -404 Q0 -440 40 -404Z" stroke="#E0E4EA" strokeWidth={5} fill="none" /> : <AoHau v={m * 6 + i} s={0.58} moc lay={0.5} id={`vb${m}${i}`} />}</g>)}
        </g>
      ))}
      {/* cửa bếp */}
      <rect x={410} y={470} width={260} height={570} fill="#0B0D12" stroke={LN} strokeWidth={6} />
      <path d="M410 1040 V470 H670 V1040" stroke="#5A2A1A" strokeWidth={26} fill="none" />
      <path d="M450 1040 V620 L520 590 V1040Z" fill="#1A1E22" /><rect x={560} y={760} width={90} height={280} fill="#14181C" /><circle cx={604} cy={720} r={34} fill="#1C2024" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${430 + i * 37} 484 Q${430 + i * 37 + Math.sin(f / 20 + i) * 9} 560 ${428 + i * 37 + Math.sin(f / 20 + i) * 14} 640`} stroke={i % 2 ? "#B8463A" : "#E0B050"} strokeWidth={11} strokeLinecap="round" />)}
      {khoi && <g><Quang x={540} y={860} r={420} c="#7AF0A8" o={0.7} id="hdkb" /><Khoi x={540} y={980} h={760} w={110} n={6} c="#C8F8D8" o={0.6} /><rect x={424} y={820} width={232} height={220} fill="#7AF0A8" opacity={0.12} /></g>}
    </g>
  );
};

/** Hàng áo không người: hai hàng sáu bộ nhìn chính diện, đứng như quân. chi: giơ tay lần lượt về bên phải · quay: quay lưng trôi đi */
const HangAo: React.FC<{ chi?: boolean; hien?: boolean }> = ({ chi, hien }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1].map((h) => (chi ? [5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5]).map((i) => {
        const k = h * 6 + i, s = h ? 0.82 : 0.6, x = chi ? (h ? 70 + i * 116 : 150 + i * 106) : h ? 96 + i * 178 : 150 + i * 156, y = h ? 1600 : 1310;
        const t0 = hien ? 56 + k * 9 : -100;
        const o = interpolate(f, [t0, t0 + 14], [0, 1], clamp), dy = interpolate(f, [t0, t0 + 20], [-90, 0], clamp);
        const g = chi ? interpolate(f, [168 + ((i * 5 + h * 3) % 12) * 9, 190 + ((i * 5 + h * 3) % 12) * 9], [0, 1.14], clamp) : 0;
        return <g key={k} opacity={o} transform={`translate(${x} ${y + dy})`}><AoHau v={k} s={s} gio={g} khan lay={0.35} id={`ha${k}`} /></g>;
      }))}
    </g>
  );
};

/** Giấy bóng, mảnh vàng bay lên */
const GiayBay: React.FC<{ t0?: number }> = ({ t0 = 24 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 80 }).map((_, i) => {
        const t = Math.max(0, f - t0) / 60, a = rnd(i) * 6.28, v = 300 + rnd(i, 2) * 640;
        if (f < t0) return null;
        const x = (i % 2 ? 130 : 950) + Math.cos(a) * v * Math.min(1.6, t) * 0.8, y = 1200 - rnd(i, 4) * 700 - Math.sin(t * 1.5) * 260 + t * t * 120;
        return <path key={i} d="M-22 -12 L20 -18 L26 14 L-16 18Z" transform={`translate(${x} ${y}) rotate(${f * (2 + rnd(i, 5) * 6) + i * 40}) scale(${0.6 + rnd(i, 6)})`} fill={["#E8F6FF", VANG_L, "#FFC0D0", "#C8F0D8"][i % 4]} opacity={0.75 * interpolate(t, [2.6, 4], [1, 0], clamp)} stroke="#fff" strokeWidth={2} />;
      })}
    </g>
  );
};

const VongSang: React.FC<{ x: number; y: number; t0?: number }> = ({ x, y, t0 = 24 }) => {
  const f = useCurrentFrame();
  return <g>{[0, 10, 20].map((d) => { const t = interpolate(f, [t0 + d, t0 + d + 44], [0, 1], clamp); return t > 0 && t < 1 ? <ellipse key={d} cx={x} cy={y} rx={80 + t * 900} ry={26 + t * 290} fill="none" stroke={d ? XANH_L : "#fff"} strokeWidth={22 * (1 - t) + 3} opacity={1 - t} /> : null; })}</g>;
};

/* ================= ĐIỆN NHÀ CHỊ PHƯỢNG ================= */
export const HoangDoiDien: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const tuBep = has("tuBep");
  const bung = has("bung") ? (i: number) => interpolate(f, [86 + i * 2, 128 + i * 2], [0, 1], clamp) : has("bungXong") ? () => 1 : undefined;
  const trong = (
    <g>
      <defs><linearGradient id="hdvach" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A0608" stopOpacity={0.75} /><stop offset="45%" stopColor="#1A0608" stopOpacity={0.1} /><stop offset="100%" stopColor="#1A0608" stopOpacity={0.5} /></linearGradient></defs>
      <rect width={W} height={H} fill="#B03A28" />
      {has("sau") ? <VachBep khoi={has("khoi")} moc={has("moc")} /> : (
        <g>
          <rect y={150} width={W} height={900} fill="#B8442C" /><rect y={150} width={W} height={900} fill="url(#hdvach)" />
          <BanTho tat={has("tat")} rap={has("rap")} />
        </g>
      )}
      <TranNha /><SanDien />
      <DenLong x={120} y={236} s={0.9} /><DenLong x={960} y={236} s={0.9} />
      {has("bong") && <g transform={`translate(${has("sau") ? 560 : 560} 1046) scale(${interpolate(f, [6, 70, 320, 392], [0.3, 0.5, 0.52, 0.74], clamp)} ${interpolate(f, [6, 70, 320, 392], [0.3, 0.54, 0.56, 0.84], clamp)})`}><BongTuong o={0.78} /></g>}
      {has("bong") && <g><Nen x={420} y={1120} h={50} rap /><Nen x={660} y={1120} h={50} rap /></g>}
      {!has("trongMam") && <HaiHangMam huong={has("tat") ? 0 : 1} bung={bung} tu={has("it") ? 1 : 0} />}
      {has("nhac") && (
        <g>
          {/* cung văn cúi trên đàn nguyệt, trống */}
          <Nguoi x={196} y={1500} size={430} look={{ shirt: "#1E2A4A", headwear: "khanDong", hatColor: "#1E2A4A", prop: "dan" }} pose="sit" expression="neutral" seed={3} />
          <g transform="translate(70 1500)"><ellipse cy={-70} rx={54} ry={18} fill="#F0DDB8" stroke={LN} strokeWidth={4} /><path d="M-54 -70 Q-66 -34 -54 0 H54 Q66 -34 54 -70" fill={DO} stroke={LN} strokeWidth={4} /></g>
        </g>
      )}
      {has("ong") && <g><Quang x={540} y={900} r={760} c="#9CF0B0" o={0.5} id="hdong" /><OngHoangDoi x={540} y={1500} s={0.98} pose={has("chiHeo") ? "chi" : "go"} goAt={10} id="odien" /><VongSang x={310} y={1500} t0={10} /></g>}
      {has("ongSau") && <g><OngHoangDoi x={540} y={1120} s={0.72} pose={has("chi") ? "chi" : "go"} goAt={10} id="osau" /></g>}
      {has("ao") && <HangAo hien={has("hien")} />}
      {has("chi") && <HangAo chi />}
      {has("bung") && <GiayBay t0={88} />}
      <Quang x={540} y={620} r={900} c="#FFC870" o={0.34} id="hddien" />
      {has("toi") && <rect width={W} height={H} fill="#0A1020" opacity={0.42} />}
      {has("khach") && <KhachMay ha={has("ha")} quay={has("quay")} />}
    </g>
  );
  if (!tuBep) return trong;
  // nhìn từ trong bếp tối ra: khung cửa, điện sáng rực phía sau
  return (
    <g>
      <defs><clipPath id="hdcua"><rect x={120} y={250} width={840} height={1300} /></clipPath></defs>
      <rect width={W} height={H} fill="#241A18" />
      <g clipPath="url(#hdcua)"><g transform="translate(64 190) scale(0.88 0.78)">{trong}</g>
        {/* người chen ở cửa, giơ máy */}
        {[[200, 1], [880, 2], [330, 3], [756, 4]].map(([x, k]) => <Nguoi key={k} x={x} y={1560 + (k % 2) * 30} size={560} look={{ shirt: AO_KHACH[k], hair: k % 2 ? "bun" : "long", prop: "phone" }} pose={k < 3 ? "hold" : "idle"} expression="surprised" seed={k} flip={x > 540} />)}
      </g>
      <path d="M120 1550 V250 H960 V1550" stroke="#5A3020" strokeWidth={52} fill="none" /><path d="M146 1550 V276 H934 V1550" stroke="#8A5030" strokeWidth={8} fill="none" />
      <rect y={1540} width={W} height={380} fill="#3E3430" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${1580 + i * i * 26 + i * 30} H1080`} stroke="#261E1C" strokeWidth={5} />)}{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M${540 + i * 130} 1540 L${540 + i * 260} 1920`} stroke="#261E1C" strokeWidth={5} />)}
      <path d="M160 1552 H920 L1040 1920 H40Z" fill="#FFC870" opacity={0.18} />
      {/* bếp tối hai bên: kệ nồi, rổ treo */}
      {[0, 1].map((m) => <g key={m} transform={m ? "translate(1080 0) scale(-1 1)" : undefined}><rect y={1220} width={88} height={14} fill="#6A4228" />{[30, 70].map((x) => <path key={x} d={`M${x - 24} 1220 v-46 h48 v46Z`} fill="#7A8088" stroke={LN} strokeWidth={4} />)}<ellipse cx={40} cy={980} rx={48} ry={54} fill="#A87E48" stroke={LN} strokeWidth={5} /><path d="M-6 960 h92 M-6 990 h92 M10 940 v84 M40 928 v104 M70 940 v84" stroke="#6E4E26" strokeWidth={4} /></g>)}
      <Quang x={540} y={800} r={820} c="#FFD890" o={0.36} id="hdcuaq" />
    </g>
  );
};

/* ================= BẾP SAU ĐIỆN ================= */
export const HoangDoiBep: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ong = has("ong");
  const lac = Math.sin(f / 30) * 3;
  return (
    <g>
      <defs><linearGradient id="hdbep" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#8E7A5C" /><stop offset="100%" stopColor="#4E4238" /></linearGradient></defs>
      <rect width={W} height={1180} fill="url(#hdbep)" />
      {Array.from({ length: 10 }).map((_, r) => <path key={r} d={`M0 ${660 + r * 52} H1080`} stroke="#3E342C" strokeWidth={3} opacity={0.45} />)}
      {Array.from({ length: 14 }).map((_, c) => <path key={c} d={`M${c * 84} 660 V1180`} stroke="#3E342C" strokeWidth={3} opacity={0.45} />)}
      <path d="M60 80 Q100 300 40 500 M980 120 Q1010 260 1040 420" stroke="#2A221E" strokeWidth={46} opacity={0.22} fill="none" />
      <rect y={1180} width={W} height={740} fill="#6A5E54" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${1210 + i * i * 24 + i * 34} H1080`} stroke="#443A34" strokeWidth={4} />)}{[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${540 + i * 120} 1180 L${540 + i * 250} 1920`} stroke="#443A34" strokeWidth={4} />)}
      {/* vệt nước trên nền */}<ellipse cx={720} cy={1640} rx={200} ry={30} fill="#A8B8C0" opacity={0.22} />
      {/* cửa lên điện: ánh đỏ vàng, mâm cao phía xa */}
      <g>
        <rect x={360} y={300} width={360} height={880} fill="#C2502C" /><clipPath id="hdbepc"><rect x={360} y={300} width={360} height={880} /></clipPath>
        <g clipPath="url(#hdbepc)"><Quang x={540} y={640} r={420} c="#FFD880" o={0.9} id="hdbepq" />
          {[[410, 1150, 0.72, 0], [672, 1150, 0.72, 3], [468, 1060, 0.5, 2], [612, 1060, 0.5, 5]].map(([x, y, s, v]) => <g key={v} transform={`translate(${x} ${y})`}><MamLe s={s} v={v} huong={0} /></g>)}
          {has("cua") && [[420, 1], [650, 2], [536, 4]].map(([x, k]) => { const h = has("ha"); return <Nguoi key={k} x={x} y={1196} size={430} look={{ shirt: AO_KHACH[k], hair: k === 2 ? "short" : "bun", prop: "phone" }} pose={h && f > 96 + k * 18 ? "idle" : "hold"} expression={h ? "sad" : "surprised"} seed={k} flip={x > 560} />; })}
        </g>
        <path d="M360 1180 V300 H720 V1180" stroke="#4A2A1C" strokeWidth={30} fill="none" />
        <path d="M376 1182 H704 L860 1920 H220Z" fill="#FFB060" opacity={0.16} />
      </g>
      {/* trái: bếp ga, chõ xôi bốc hơi, kệ bát */}
      <g>
        <rect x={-10} y={930} width={330} height={290} fill="#7A4E30" stroke={LN} strokeWidth={6} /><rect x={-10} y={918} width={344} height={28} fill="#A06C42" stroke={LN} strokeWidth={5} /><path d="M150 946 V1220" stroke={LN} strokeWidth={5} /><circle cx={130} cy={1080} r={8} fill={VANG} /><circle cx={170} cy={1080} r={8} fill={VANG} />
        <path d="M50 918 V820 H230 V918Z" fill="#A8B0B8" stroke={LN} strokeWidth={6} /><path d="M62 820 V724 H218 V820Z" fill="#C0C8D0" stroke={LN} strokeWidth={6} /><path d="M56 724 H224 Q210 680 140 676 Q70 680 56 724Z" fill="#D8DEE4" stroke={LN} strokeWidth={6} /><circle cx={140} cy={668} r={12} fill={LN} /><path d="M78 740 V806" stroke="#fff" strokeWidth={9} opacity={0.6} /><Khoi x={140} y={680} h={300} w={50} n={3} o={0.4} />
        <rect x={10} y={470} width={290} height={16} fill="#8A5A34" stroke={LN} strokeWidth={4} /><rect x={10} y={340} width={290} height={16} fill="#8A5A34" stroke={LN} strokeWidth={4} />
        {[40, 92, 144].map((x) => <g key={x}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x - 24} ${466 - k * 13} q24 22 48 0Z`} fill="#F0EEE6" stroke={LN} strokeWidth={3} />)}</g>)}
        {[206, 252].map((x, k) => <g key={x}><path d={`M${x - 18} 470 V412 Q${x - 18} 398 ${x - 8} 392 V376 H${x + 8} V392 Q${x + 18} 398 ${x + 18} 412 V470Z`} fill={k ? "#7A3A1C" : "#D8A830"} stroke={LN} strokeWidth={4} /></g>)}
        {[60, 130, 200, 262].map((x, k) => <path key={x} d={`M${x - 26} 340 v-40 h52 v40Z`} fill={["#C85040", "#E0C060", "#6A9A70", "#B0B8C0"][k]} stroke={LN} strokeWidth={4} />)}
      </g>
      {/* phải: chồng mâm đồng, két nước ngọt, bao gạo, buồng chuối, bó lá chuối */}
      <g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}><ellipse cx={936} cy={1180 - i * 26} rx={134} ry={24} fill={i % 2 ? VANG : VANG_D} stroke={LN} strokeWidth={5} /></g>)}
        <ellipse cx={936} cy={1018} rx={104} ry={15} fill="none" stroke={VANG_L} strokeWidth={4} />
        <path d="M850 560 V300" stroke="#6A4A2A" strokeWidth={8} /><g transform="translate(850 560)">{[0, 1, 2].map((r) => Array.from({ length: 6 }).map((_, i) => <path key={`${r}${i}`} d={`M${-50 + i * 20} ${r * 54} q-16 40 4 58 q16 -10 12 -56Z`} fill={i % 3 ? "#A8C050" : "#D8C848"} stroke={LN} strokeWidth={3} />))}</g>
        {[960, 1010, 1060].map((x, i) => <path key={x} d={`M${x} 1000 Q${x + 30} 700 ${x - 40 + i * 20} 480 Q${x - 70} 700 ${x - 20} 1000Z`} fill={i % 2 ? LA : LA_D} stroke={LN} strokeWidth={4} />)}
      </g>
      {/* bóng đèn tròn */}
      <g transform={`rotate(${lac} 800 0)`}><path d="M800 0 V210" stroke={LN} strokeWidth={6} /><path d="M782 206 H818 V234 H782Z" fill="#3A3A40" /><circle cx={800} cy={266} r={34} fill="#FFF4C0" stroke={LN} strokeWidth={4} /></g>
      <Quang x={800} y={266} r={620} c="#FFDC90" o={0.62} id="hdbepd" />
      {/* két nước ngọt cho Đức ngồi */}
      {!has("khongKet") && (
        <g transform="translate(800 1500)">
          {[0, 1].map((k) => <g key={k} transform={`translate(0 ${-k * 92})`}><rect x={-140} y={-92} width={280} height={92} rx={8} fill={k ? "#D8322A" : "#C02A24"} stroke={LN} strokeWidth={6} />{[-92, -30, 32, 94].map((x) => <rect key={x} x={x - 24} y={-70} width={48} height={40} rx={6} fill="#6E1410" />)}</g>)}
          <g transform="translate(-630 -30)"><path d="M-60 0 Q-78 -120 -40 -150 Q0 -166 40 -150 Q78 -120 60 0Z" fill="#E4DCC6" stroke={LN} strokeWidth={5} /><path d="M-30 -152 q30 -30 60 0" stroke="#A8925A" strokeWidth={9} fill="none" /><text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#A03028">GẠO NẾP</text></g>
        </g>
      )}
      {has("xoi") && <g transform="translate(560 1500)"><path d="M-90 0 V-70 H90 V0" fill="#8A5A34" stroke={LN} strokeWidth={6} /><rect x={-104} y={-86} width={208} height={20} fill="#A87446" stroke={LN} strokeWidth={5} /><g transform="translate(0 -86)"><NamXoi s={0.5} /></g></g>}
      {has("heo") && <g>{[[330, 1720, 78], [520, 1790, 100]].map(([x, y, r], i) => { const g = interpolate(f, [4 + i * 6, 22 + i * 6], [r - 70, r], clamp), dy = interpolate(f, [4 + i * 6, 18 + i * 6, 24 + i * 6, 32 + i * 6], [-520, 0, -34, 0], clamp); return <g key={i} transform={`translate(${x} ${y + dy}) rotate(${g})`}><rect x={-11} y={-190} width={22} height={380} rx={10} fill={DO} stroke={LN} strokeWidth={5} />{[-180, -90, 90, 180].map((k) => <rect key={k} x={-15} y={k - 12} width={30} height={24} rx={6} fill={VANG} stroke={LN} strokeWidth={4} />)}{["#D82A2A", "#F0C830", "#35A050", "#3A70D8"].map((c, k) => <path key={c} d={`M0 -190 q${k * 14 - 20} -26 ${k * 22 - 34} 20`} stroke={c} strokeWidth={8} fill="none" />)}</g>; })}</g>}
      {ong && (
        <g>
          <rect width={W} height={H} fill="#06180E" opacity={0.5} />
          <Quang x={540} y={760} r={900} c="#A8F8C0" o={0.6} id="hdbepo" />
          <path d="M470 1480 Q380 900 240 300 H840 Q700 900 610 1480Z" fill="#C8FFD8" opacity={0.16 + Math.sin(f / 8) * 0.03} style={{ filter: "blur(18px)" }} />
          <OngHoangDoi x={540} y={1600} s={0.94} pose="dung" hien={has("hien")} khoiChan id="obep" />
          <Khoi x={540} y={1640} h={700} w={210} n={8} c={XANH_N} o={0.55} />
          <g transform="translate(540 1690)"><NamXoi s={0.62} khoi /></g>
        </g>
      )}
      {!ong && <rect width={W} height={H} fill="#140C10" opacity={0.16} />}
    </g>
  );
};

/* ================= ÁO ĐI TRONG SƯƠNG ================= */
export const HoangDoiDuong: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="hdd1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0C1426" /><stop offset="60%" stopColor="#2A3E56" /><stop offset="100%" stopColor="#4E6A78" /></linearGradient>
        <linearGradient id="hdd2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#56707C" /><stop offset="100%" stopColor="#1C2A34" /></linearGradient>
      </defs>
      <rect width={W} height={1100} fill="url(#hdd1)" />
      <circle cx={760} cy={260} r={250} fill="#DCE8F4" opacity={0.08} /><circle cx={760} cy={260} r={78} fill="#EAF2F8" /><circle cx={738} cy={244} r={13} fill="#C0D0DC" /><circle cx={786} cy={284} r={9} fill="#C0D0DC" />
      {/* dãy nhà thấp, cột điện, hàng cau xa */}
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><path d={`M${i * 200 - 40} 760 V${640 + (i % 3) * 22} L${i * 200 + 50} ${596 + (i % 3) * 22} L${i * 200 + 140} ${640 + (i % 3) * 22} V760Z`} fill="#16202E" />{i % 2 === 0 && <rect x={i * 200 + 24} y={680} width={26} height={30} fill="#E8B860" opacity={0.7} />}</g>)}
      <path d="M0 740 H1080 V1920 H0Z" fill="#24343A" />
      {[[150, 760, 1], [300, 748, 0.55], [920, 770, 1.15]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-7 0 V-520 H7 V0Z" fill="#0E161E" /><path d="M-70 -490 H70 M-50 -456 H50" stroke="#0E161E" strokeWidth={11} />{i !== 1 && <g><path d="M0 -430 Q60 -450 90 -410" stroke="#0E161E" strokeWidth={8} fill="none" /><ellipse cx={92} cy={-402} rx={20} ry={9} fill="#FFE0A0" /><path d="M76 -398 L0 0 H190 L108 -398Z" fill="#FFE0A0" opacity={0.1} /></g>}</g>)}
      <path d="M150 270 Q230 330 300 300 Q600 400 920 210" stroke="#0E161E" strokeWidth={4} fill="none" />
      {/* con đường uốn */}
      <path d="M470 742 Q420 880 560 1010 Q760 1180 560 1420 Q420 1600 250 1920 H1030 Q1010 1600 980 1430 Q960 1190 760 1010 Q590 880 600 742Z" fill="url(#hdd2)" />
      <path d="M470 742 Q420 880 560 1010 Q760 1180 560 1420 Q420 1600 250 1920 M600 742 Q590 880 760 1010 Q960 1190 980 1430 Q1010 1600 1030 1920" stroke="#8AA0A8" strokeWidth={7} fill="none" opacity={0.5} />
      {/* cỏ bờ rào, cổng sắt mở bên trái gần */}
      {Array.from({ length: 26 }).map((_, i) => { const x = i < 13 ? i * 24 : 1080 - (i - 13) * 8, y = i < 13 ? 1700 + (i % 4) * 50 : 1560 + (i % 5) * 70; return <path key={i} d={`M${x} ${y} q${-10 + Math.sin(f / 18 + i) * 6} -60 ${-18 + Math.sin(f / 18 + i) * 10} -96 M${x + 8} ${y} q8 -50 ${20 + Math.sin(f / 16 + i) * 8} -80`} stroke="#4E7058" strokeWidth={5} fill="none" />; })}
      {/* mười hai bộ áo quay lưng trôi đi, xa dần theo đường */}
      {Array.from({ length: 12 }).map((_, k) => {
        const t = (11 - k) / 11; // 0 = xa nhất vẽ trước? k=0 gần nhất
        const u = Math.min(1, Math.max(0, 1 - t + f / 1500));
        return { k, u: 1 - u };
      }).map(({ u }, i) => {
        const q = Math.min(0.98, 0.02 + u);
        const y = 770 + Math.pow(1 - q, 1.6) * 0 + Math.pow(q, 1.7) * 960, s = 0.1 + Math.pow(q, 1.5) * 0.6;
        const px = [[0, 534], [0.16, 500], [0.34, 620], [0.5, 800], [0.64, 880], [0.76, 800], [0.88, 560], [1, 330]];
        const j = Math.max(1, px.findIndex((p) => p[0] >= q)), [a, xa] = px[j - 1], [b, xb] = px[j];
        const x = xa + ((q - a) / (b - a)) * (xb - xa);
        return { x, y, s, i };
      }).sort((a, b) => a.y - b.y).map(({ x, y, s, i }) => (
        <g key={i} transform={`translate(${x} ${y + Math.sin(f / 14 + i) * 8 * s})`}><AoHau v={i} s={s} khan bay lung lay={1.4} id={`di${i}`} flip /></g>
      ))}
      {/* sương trôi */}
      <g style={{ filter: "blur(26px)" }}>{Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={((i * 260 + f * (0.8 + (i % 3) * 0.5)) % 1500) - 200} cy={780 + i * 92} rx={300} ry={46 + (i % 3) * 18} fill="#D0E2EA" opacity={0.2} />)}</g>
      {Array.from({ length: 16 }).map((_, i) => { const t = ((f * 0.5 + i * 25) % 300) / 300; return <circle key={i} cx={420 + rnd(i) * 500} cy={1700 - t * 900} r={4 + rnd(i, 2) * 5} fill={XANH_N} opacity={Math.sin(t * 3.14) * 0.8} />; })}
    </g>
  );
};
export { XANH, MAU_AO };

