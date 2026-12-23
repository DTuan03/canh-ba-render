import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, Chu, clamp, Dia, DiaXu, FONT, H, Khoi, LINE, LoHoa, MamQua, Nen, Nhan, Quang, r01, Tay, useHien, useUid, W, Xu, type Mat } from "./DongXuChung";

/* Ảnh cận tập "Hai đồng xu không bao giờ sai": đĩa, xu, ngăn kéo, sổ, tin nhắn, giấy tờ. Vật chính nằm trên y < 1580 (phụ đề ở dưới, captionTop 1640). */

type Mau = "do" | "nau" | "dem";
/** mặt bàn: do = án thư sơn son đêm đàn · nau = bàn gỗ mộc (đền nhỏ) · dem = điện vắng một ngọn nến */
const Ban: React.FC<{ m?: Mau; nen?: boolean }> = ({ m = "do", nen = true }) => {
  const id = useUid();
  const c = { do: ["#C23A2A", "#7E1C16", "#5A1410"], nau: ["#A9784A", "#7C5230", "#5A3A22"], dem: ["#4A2430", "#22141E", "#120C14"] }[m];
  return (
    <g>
      <defs><radialGradient id={id} cx="50%" cy="46%" r="72%"><stop offset="0%" stopColor={c[0]} /><stop offset="62%" stopColor={c[1]} /><stop offset="100%" stopColor={c[2]} /></radialGradient></defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
      {m === "nau" ? Array.from({ length: 9 }).map((_, i) => <g key={i}><path d={`M-20 ${i * 230 + 20} H1100`} stroke="#4A2E1A" strokeWidth={7} opacity={0.6} /><path d={`M${r01(i, 3) * 400} ${i * 230 + 90} q160 -34 330 0 t340 6`} stroke="#6A4426" strokeWidth={5} fill="none" opacity={0.6} /></g>)
        : <g opacity={m === "dem" ? 0.35 : 1}><path d="M-20 250 H1100 M-20 1720 H1100" stroke="#E3B04A" strokeWidth={14} /><path d="M-20 282 H1100 M-20 1688 H1100" stroke="#E3B04A" strokeWidth={5} />{Array.from({ length: 10 }).map((_, i) => <g key={i} fill="none" stroke="#E3B04A" strokeWidth={6}>{[190, 1788].map((y) => <path key={y} d={`M${i * 116 - 10} ${y} q18 -40 50 -20 q26 24 0 38 q-20 2 -18 -16 M${i * 116 + 40} ${y + 6} q30 20 58 -4`} />)}</g>)}</g>}
      {nen && m === "do" && <g><Nen x={80} y={420} h={190} q={420} /><Nen x={1000} y={420} h={190} q={420} /></g>}
      {nen && m === "dem" && <Nen x={930} y={470} h={210} q={640} />}
      {m === "nau" && <path d="M0 0 H520 L1080 1100 V1700 L0 300Z" fill="#FFF2C8" opacity={0.16} />}
    </g>
  );
};
const QuangDia: React.FC<{ m: Mau }> = ({ m }) => <Quang x={540} y={860} r={760} k={m === "dem" ? 0.5 : 0.8} c={m === "nau" ? "#FFE8B0" : "#FFB860"} />;

/** gieo xu: tung lên, lật, rơi, nằm yên. a, b = hai mặt [trên, dưới] của từng đồng; ra = mặt hiện ra khi nằm */
const Gieo: React.FC<{ m?: Mau; a: [Mat, Mat]; b: [Mat, Mat]; ra: [Mat, Mat]; tay?: string; daTay?: string; lap?: number; nhan?: boolean; lau?: boolean }> = ({ m = "do", a, b, ra, tay = "#B8281E", daTay, lap = 0, nhan = true, lau }) => {
  const f0 = useCurrentFrame();
  const f = lap ? f0 % lap : f0;
  const roi = lau ? 40 : 30, yen = lau ? 120 : 46;   // khung chạm đĩa, khung nằm im
  const xu = (cap: [Mat, Mat], cuoi: Mat, x1: number, y1: number, k: number) => {
    const t = interpolate(f, [6, roi + k * 3], [0, 1], clamp), x = interpolate(t, [0, 1], [k ? 40 : -20, x1]), y = interpolate(t, [0, 1], [-560, y1]) - Math.sin(t * Math.PI) * 260;
    if (f >= yen) return <Xu x={x1} y={y1} r={128} a={cuoi} xoay={k ? 22 : -14} />;
    if (t >= 1 && lau) {          // dựng cạnh, xoay tít rồi đổ
      const u = (f - roi - k * 3) / (yen - roi), g = u * u, sx = Math.cos(f * (1.15 - u * 0.75)), ngu = u > 0.82;
      const mat = ngu ? cuoi : sx > 0 ? cap[0] : cap[1];
      return <g transform={`translate(${x1 + Math.sin(f / 5 + k) * 26 * (1 - u)} ${y1})`}><ellipse cy={30} rx={120} ry={34 + g * 56} fill="#20304A" opacity={0.2} /><g transform={`scale(${ngu ? 1 : Math.max(0.12, Math.abs(sx))} 1)`}><Xu x={0} y={-50 * (1 - g)} r={128} a={mat} nghieng={1 - g * 0.28} bong={false} /></g></g>;
    }
    if (t >= 1) { const u = (f - roi - k * 3) / Math.max(1, yen - roi - k * 3); return <Xu x={x1} y={y1 - Math.abs(Math.sin(u * 6.28)) * 50 * (1 - u)} r={128} a={cuoi} xoay={(k ? 22 : -14) + (1 - u) * 60} />; }
    return <Xu x={x} y={y} r={128} a={cap[0]} b={cap[1]} goc={f * (k ? 41 : 34)} bong={false} />;
  };
  const tx = interpolate(f, [0, 8, 22, 44], [0, 0, 60, 760], clamp), o = interpolate(f, [yen + 4, yen + 12], [0, 1], clamp);
  return (
    <g>
      <Ban m={m} /><QuangDia m={m} />
      <Dia x={540} y={960} rx={490}>{xu(a, ra[0], -138, -34, 0)}{xu(b, ra[1], 142, 26, 1)}{nhan && o > 0 && <g><Nhan x={-138} y={94} m={ra[0]} s={1.05} o={o} /><Nhan x={142} y={154} m={ra[1]} s={1.05} o={o} /></g>}</Dia>
      <g transform={`translate(${tx} ${-tx * 0.5})`}><Tay x={600} y={330} r={-28} s={0.95} ao={tay} da={daTay} vien={m === "nau" ? undefined : "#E9B949"} kieu="nam" /></g>
      {f > yen && ra[0] === ra[1] && lau && <g opacity={0.5}><Quang x={400} y={930} r={260} k={0.6} c="#90A8FF" /><Quang x={690} y={990} r={260} k={0.6} c="#90A8FF" /></g>}
    </g>
  );
};

/** luật xin đài: đĩa lớn, dấu được hoặc không */
const Luat: React.FC<{ duoc?: boolean }> = ({ duoc }) => {
  const o = useHien();
  return (
    <g>
      <Ban m="nau" /><QuangDia m="nau" />
      <DiaXu x={540} y={860} rx={480} m={duoc ? ["s", "n"] : ["s", "s"]} nhan />
      <g transform={`translate(540 ${1370}) scale(${0.6 + 0.4 * o(14)})`} opacity={o(14)}><rect x={-330} y={-92} width={660} height={184} rx={28} fill={duoc ? "#2E7D4A" : "#9A2018"} stroke="#FFF8E8" strokeWidth={10} /><Chu x={0} y={34} s={96} b={900} c="#FFFFFF" a="middle">{duoc ? "ĐƯỢC" : "KHÔNG"}</Chu></g>
      <Chu x={540} y={400} s={64} b={800} c="#FFF3D8" a="middle">{duoc ? "Một sấp, một ngửa" : "Hai mặt sấp"}</Chu>
    </g>
  );
};
/** nhiều đĩa nhỏ, đĩa nào cũng hai sấp */
const NhieuDia: React.FC<{ n: number; m?: Mau; nhip?: number }> = ({ n, m = "do", nhip = 9 }) => {
  const o = useHien();
  const cot = n === 4 ? 2 : 3, r = n === 4 ? 215 : 150, hang = Math.ceil(n / cot), dy = n === 4 ? 480 : 420, y0 = 880 - ((hang - 1) * dy) / 2;
  return (
    <g>
      <Ban m={m} nen={false} /><Quang x={540} y={860} r={900} k={0.9} c="#FFB860" />
      {Array.from({ length: n }).map((_, i) => { const h = Math.floor(i / cot), sl = Math.min(cot, n - h * cot), x = 540 + ((i % cot) - (sl - 1) / 2) * (n === 4 ? 500 : 345), y = y0 + h * dy, k = o(4 + i * nhip, 6);
        return <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * -60})`}><DiaXu x={x} y={y} rx={r} m={["s", "s"]} /><circle cx={x} cy={y + r * 0.68 + 62} r={40} fill="#FFF3D8" stroke={LINE} strokeWidth={5} /><Chu x={x} y={y + r * 0.68 + 79} s={48} b={900} c="#9A2018" a="middle">{i + 1}</Chu></g>; })}
    </g>
  );
};

/** lật một đồng xu giả trên đầu ngón tay: mặt nào cũng như nhau */
const LatXu: React.FC<{ x: Mat; m?: Mau }> = ({ x, m = "dem" }) => {
  const f = useCurrentFrame(), o = useHien();
  const g = f < 20 ? 0 : f < 40 ? interpolate(f, [20, 40], [0, 180], clamp) : f < 72 ? 180 : interpolate(f, [72, 92], [180, 360], clamp);
  const c = Math.cos((g * Math.PI) / 180);
  return (
    <g>
      <Ban m={m} /><Quang x={540} y={760} r={620} k={1} c="#FFD890" />
      <Tay x={700} y={800} r={16} s={1.12} ao={m === "dem" ? "#8E3A5A" : "#B8281E"} kieu="cam" />
      <g transform={`translate(500 720) scale(${Math.max(0.06, Math.abs(c))} 1)`}><Xu x={0} y={0} r={270} a={x} nghieng={1} bong={false} /></g>
      <Tay x={748} y={860} r={16} s={0.001} />
      <g opacity={o(6)}><Nhan x={500} y={1130} m={x} s={1.5} /></g>
      {[["mặt này", 6, 270], ["mặt kia", 38, 730]].map(([t, a, px]) => <g key={t as string} opacity={o(a as number)} transform={`translate(${px} 1370)`}><rect x={-205} y={-94} width={410} height={188} rx={22} fill="#FFF3D8" stroke={LINE} strokeWidth={7} /><Xu x={-120} y={0} r={66} a={x} nghieng={1} bong={false} /><Chu x={-36} y={-10} s={42} c="#5A4A3A">{t}</Chu><Chu x={-36} y={48} s={50} b={900} c={x === "s" ? "#27304F" : "#B8281E"}>{x === "s" ? "SẤP" : "NGỬA"}</Chu></g>)}
    </g>
  );
};
/** hai đồng xu giả, mỗi đồng bày cả hai mặt */
const XuGia: React.FC = () => {
  const o = useHien();
  const hang = (y: number, x: Mat, t: string, a: number) => (
    <g opacity={o(a)} transform={`translate(0 ${y})`}><rect x={70} y={-200} width={940} height={400} rx={30} fill="#FFF3D8" stroke={LINE} strokeWidth={9} />
      <Xu x={235} y={-26} r={128} a={x} nghieng={1} bong={false} /><Xu x={575} y={-26} r={128} a={x} nghieng={1} bong={false} /><path d="M382 -46 Q405 -88 430 -46 M432 -6 Q405 36 380 -6" stroke="#7A5A3A" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M418 -50 h28 v-26Z M394 -2 h-28 v26Z" fill="#7A5A3A" />
      <Chu x={235} y={168} s={38} c="#5A4A3A" a="middle">mặt này</Chu><Chu x={575} y={168} s={38} c="#5A4A3A" a="middle">mặt kia</Chu>
      <Chu x={850} y={-20} s={36} c="#5A4A3A" a="middle">{t}</Chu><Chu x={864} y={46} s={62} b={900} c={x === "s" ? "#27304F" : "#C8281E"} a="middle">{x === "s" ? "SẤP" : "NGỬA"}</Chu></g>);
  return (
    <g><Ban m="dem" nen={false} /><Quang x={540} y={800} r={900} k={0.7} c="#FFB860" />
      {hang(480, "s", "mặt nào cũng", 0)}{hang(930, "n", "mặt nào cũng", 8)}
      <g opacity={o(24)}><rect x={70} y={1200} width={940} height={330} rx={30} fill="#2E7D4A" stroke="#FFF8E8" strokeWidth={9} /><Xu x={215} y={1365} r={96} a="s" nghieng={1} bong={false} /><Chu x={345} y={1390} s={80} b={900} c="#fff" a="middle">+</Chu><Xu x={475} y={1365} r={96} a="n" nghieng={1} bong={false} /><Chu x={790} y={1345} s={54} c="#fff" a="middle">gieo kiểu gì</Chu><Chu x={790} y={1425} s={68} b={900} c="#FFE08A" a="middle">cũng ĐƯỢC</Chu></g>
    </g>
  );
};
/** điều vô lý: đồng hai mặt ngửa mà nằm sấp */
const VoLy: React.FC = () => {
  const o = useHien(), f = useCurrentFrame();
  return (
    <g><Ban m="dem" /><Quang x={540} y={560} r={640} k={0.8} c="#90A8FF" />
      <DiaXu x={540} y={590} rx={410} m={["s", "s"]} /><ellipse cx={672} cy={615} rx={150 + Math.sin(f / 7) * 6} ry={114 + Math.sin(f / 7) * 5} fill="none" stroke="#FF5A3C" strokeWidth={14} opacity={o(8)} />
      <path d="M690 740 Q720 900 650 1010" stroke="#FF5A3C" strokeWidth={12} fill="none" strokeDasharray="26 20" opacity={o(16)} />
      <g opacity={o(18)} transform="translate(540 1230)"><rect x={-430} y={-200} width={860} height={400} rx={30} fill="#FFF3D8" stroke={LINE} strokeWidth={9} /><Xu x={-265} y={-34} r={120} a="n" nghieng={1} bong={false} /><Xu x={15} y={-34} r={120} a="n" nghieng={1} bong={false} /><Chu x={-265} y={160} s={44} b={900} c="#C8281E" a="middle">NGỬA</Chu><Chu x={15} y={160} s={44} b={900} c="#C8281E" a="middle">NGỬA</Chu><Chu x={285} y={-10} s={48} c="#5A4A3A" a="middle">mặt SẤP</Chu><Chu x={285} y={90} s={86} b={900} c="#27304F" a="middle">đâu?</Chu></g>
    </g>
  );
};
/** đền kia hai sấp, đây một lần được luôn */
const SoSanh: React.FC = () => (
  <g><Ban m="nau" nen={false} /><path d="M-10 900 L1090 800 V1930 H-10Z" fill="#8E211A" /><path d="M-10 900 L1090 800" stroke="#E3B04A" strokeWidth={16} /><Nen x={960} y={1010} h={120} q={300} />
    <DiaXu x={440} y={500} rx={340} m={["s", "s"]} nhan /><DiaXu x={620} y={1290} rx={380} m={["s", "n"]} nhan />
    <g transform="translate(842 700) rotate(-5)"><rect x={-180} y={-54} width={360} height={108} rx={16} fill="#FFF3D8" stroke={LINE} strokeWidth={6} /><Chu x={0} y={18} s={50} b={800} c="#5A3A22" a="middle">đền bà Mến</Chu></g><g transform="translate(236 1040) rotate(-5)"><rect x={-180} y={-54} width={360} height={108} rx={16} fill="#FFE08A" stroke={LINE} strokeWidth={6} /><Chu x={0} y={18} s={50} b={800} c="#8A1A12" a="middle">điện cô Nga</Chu></g>
  </g>
);

/** đồng thầy trao hai đồng xu và đĩa sứ */
const Trao: React.FC = () => {
  const f = useCurrentFrame(), t = interpolate(f, [0, 40], [-70, 0], clamp);
  return (
    <g><Ban m="nau" /><Quang x={540} y={800} r={700} k={0.9} c="#FFE8B0" /><LoHoa x={150} y={440} s={1.5} c="#F6F2E6" /><Khoi x={900} y={420} />
      <Dia x={500} y={1180} rx={400}><Xu x={0} y={-10} r={1} a="s" bong={false} /></Dia>
      <g transform={`translate(${t} 0)`}><Tay x={470} y={880} r={186} s={1} lat da="#D9AE86" ao="#4A3A30" vien="#C9A25A" kieu="xoe" /><Xu x={380} y={860} r={92} a="s" /><Xu x={560} y={890} r={92} a="n" /></g>
      <Tay x={760} y={1150} r={-14} s={0.95} ao="#D8C8E0" kieu="xoe" />
      <Nhan x={330} y={690} m="s" /><Nhan x={620} y={690} m="n" />
    </g>
  );
};
/** Tới nhấc đĩa cũ, đặt đĩa mới, tay áo che */
const TraoDia: React.FC = () => {
  const f = useCurrentFrame(), t = interpolate(f, [10, 46], [0, 1], clamp);
  return (
    <g><Ban m="do" /><QuangDia m="do" />
      <g transform={`translate(${-t * 640} ${t * 60})`}><DiaXu x={500} y={1010} rx={390} m={["s", "s"]} /></g>
      <g transform={`translate(${(1 - t) * 720} ${(1 - t) * 90})`}><Dia x={560} y={1000} rx={390}><Xu x={-120} y={-20} r={118} a="s" /><Xu x={120} y={24} r={118} a="n" /></Dia>
        <path d="M430 700 Q700 620 1300 560 V1330 Q980 1190 760 1170 Q520 1080 430 700Z" fill="#23304E" stroke={LINE} strokeWidth={12} strokeLinejoin="round" /><path d="M560 760 Q800 760 1240 800 M700 980 Q900 980 1240 1080" stroke="#141E36" strokeWidth={12} fill="none" /><path d="M430 700 Q520 1080 760 1170" stroke="#E9B949" strokeWidth={16} fill="none" /><path d="M820 640 q60 -60 120 -20 q40 60 -30 90 q-60 0 -40 -50" stroke="#3E5080" strokeWidth={10} fill="none" /></g>
      <Tay x={150 - t * 640} y={1040 + t * 60} r={176} s={0.85} da="#E0B48A" ao="#23304E" vien="#E9B949" kieu="cam" />
    </g>
  );
};
/** hai đồng xu trong lòng bàn tay */
const LongTay: React.FC<{ m?: Mau; ao?: string; da?: string; run?: boolean }> = ({ m = "do", ao = "#B8281E", da, run }) => {
  const f = useCurrentFrame(), r = run ? Math.sin(f / 1.7) * 7 : 0;
  return (
    <g><Ban m={m} /><Quang x={480} y={880} r={640} k={0.9} c="#FFD890" />
      <g transform={`translate(${r} ${r * 0.6})`}><Tay x={470} y={920} r={-10} s={1.55} ao={ao} da={da} vien="#E9B949" kieu="xoe" /><Xu x={470} y={880} r={122} a="s" xoay={12} /><Xu x={680} y={920} r={122} a="n" xoay={-16} /></g>
      <Nhan x={420} y={600} m="s" s={1.1} /><Nhan x={720} y={640} m="n" s={1.1} />
      {run && [0, 1, 2].map((i) => { const u = ((f + i * 24) % 72) / 72; return <path key={i} d={`M${330 + i * 190} ${1140 + u * 280} q-13 26 0 34 q13 -8 0 -34Z`} fill="#BFE0F4" stroke={LINE} strokeWidth={4} opacity={1 - u} />; })}
    </g>
  );
};
/** vơ cặp xu trên đĩa trước bát hương đêm */
const VoXu: React.FC = () => {
  const f = useCurrentFrame(), t = interpolate(f, [14, 40, 60, 90], [420, 0, 0, 260], clamp);
  return (
    <g><Ban m="dem" /><g transform="translate(300 640)"><path d="M-130 -150 H130 Q160 -40 90 30 H-90 Q-160 -40 -130 -150Z" fill="#3E68B4" stroke={LINE} strokeWidth={10} /><path d="M-124 -120 H124 M-96 0 H96" stroke="#E8EEF6" strokeWidth={10} /><path d="M-40 -70 q40 -40 80 0 q-40 40 -80 0Z" fill="#E8EEF6" />{[-40, 0, 38].map((x, i) => <g key={x}><path d={`M${x} -150 L${x * 1.3} -420`} stroke="#B8402E" strokeWidth={9} /><circle cx={x * 1.3} cy={-424} r={9} fill="#FF8A3C" /><Khoi x={x * 1.3} y={-430 + i * 6} h={260} o={0.3} /></g>)}</g>
      <Dia x={560} y={1100} rx={400}>{f < 52 && <g><Xu x={-60} y={-20} r={112} a="s" /><Xu x={140} y={24} r={112} a="n" /></g>}</Dia>
      <g transform={`translate(${t} ${-t * 0.6})`}><Tay x={560} y={1040} r={-22} s={1.1} ao="#8E3A5A" kieu="nam" /></g>
    </g>
  );
};
/** ngăn kéo tủ: mo = đặt hộp gỗ có cặp xu thật · khoa = đóng, xoay chìa · mo2 = mở lại sau nhiều năm */
const NganKeo: React.FC<{ k: "mo" | "khoa" | "dem" }> = ({ k }) => {
  const f = useCurrentFrame(), dem = k === "dem";
  const vao = interpolate(f, [16, 60], [0, 1], clamp);
  return (
    <g><rect width={W} height={H} fill={dem ? "#241A22" : "#5A3A22"} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 200 + 40} 0 q40 ${H / 2} -10 ${H}`} stroke="#000" strokeOpacity={0.16} strokeWidth={9} fill="none" />)}
      <rect x={60} y={150} width={960} height={400} rx={14} fill="#7A4A2A" stroke={LINE} strokeWidth={11} /><rect x={100} y={190} width={880} height={320} rx={10} fill="#8C5832" stroke="#5A341C" strokeWidth={8} /><path d="M200 350 q80 -90 160 0 t160 0 t160 0 t160 0" stroke="#C99A5A" strokeWidth={12} fill="none" /><circle cx={540} cy={350} r={34} fill="#E3B04A" stroke={LINE} strokeWidth={8} />
      {k === "mo" ? (
        <g><path d="M90 640 H990 L1040 1290 H40Z" fill="#2E1C12" stroke={LINE} strokeWidth={11} /><path d="M120 680 H960 L1000 1240 H80Z" fill="#4A2E1C" />
          <rect x={20} y={1290} width={1040} height={260} rx={14} fill="#8C5832" stroke={LINE} strokeWidth={11} /><circle cx={540} cy={1410} r={36} fill="#E3B04A" stroke={LINE} strokeWidth={8} />
          <g transform={`translate(0 ${-(1 - vao) * 190})`}><path d="M300 780 H780 L810 1130 H270Z" fill="#A8703E" stroke={LINE} strokeWidth={10} /><path d="M330 810 H750 L772 1090 H308Z" fill="#8E1F1A" /><Xu x={435} y={950} r={92} a="s" /><Xu x={645} y={960} r={92} a="n" /><path d="M300 780 L330 640 H750 L780 780Z" fill="#B8804A" stroke={LINE} strokeWidth={10} /><path d="M400 712 q70 -50 140 0 t140 0" stroke="#7A4A2A" strokeWidth={9} fill="none" /><Tay x={800} y={1000} r={10} s={0.85} ao="#8E3A5A" kieu="cam" /></g>
          <Chu x={540} y={1240} s={40} b={800} c="#F4DDB0" a="middle">cặp xu của đồng thầy</Chu></g>
      ) : (
        <g><rect x={60} y={640} width={960} height={420} rx={14} fill="#7A4A2A" stroke={LINE} strokeWidth={11} /><rect x={100} y={680} width={880} height={340} rx={10} fill="#8C5832" stroke="#5A341C" strokeWidth={8} /><path d="M170 760 q60 -60 120 0 M790 760 q60 -60 120 0 M170 950 q60 60 120 0 M790 950 q60 60 120 0" stroke="#C99A5A" strokeWidth={12} fill="none" />
          <path d="M470 770 H610 Q640 850 540 940 Q440 850 470 770Z" fill="#E3B04A" stroke={LINE} strokeWidth={9} /><circle cx={540} cy={832} r={15} fill={LINE} /><path d="M532 836 h16 l7 46 h-30Z" fill={LINE} />
          <rect x={60} y={1150} width={960} height={420} rx={14} fill="#7A4A2A" stroke={LINE} strokeWidth={11} /><rect x={100} y={1190} width={880} height={340} rx={10} fill="#8C5832" stroke="#5A341C" strokeWidth={8} /><circle cx={540} cy={1360} r={34} fill="#E3B04A" stroke={LINE} strokeWidth={8} />
          {dem ? <g><rect width={W} height={H} fill="#0E0A1C" opacity={0.5} /><Quang x={860} y={760} r={680} k={1} /><g transform={`translate(${Math.sin(f / 3) * 5} ${Math.sin(f / 15) * 12})`}><Tay x={700} y={880} r={-12} s={1.05} ao="#8E3A5A" kieu="xoe" /></g></g>
            : <g transform={`translate(540 850) rotate(${interpolate(f, [20, 44], [-30, 30], clamp)})`}><path d="M0 -8 V130" stroke={LINE} strokeWidth={30} /><path d="M0 -8 V130" stroke="#D8D4C8" strokeWidth={16} /><circle cy={176} r={48} fill="none" stroke={LINE} strokeWidth={34} /><circle cy={176} r={48} fill="none" stroke="#D8D4C8" strokeWidth={18} /><Tay x={20} y={196} r={34} s={0.95} ao="#8E3A5A" kieu="cam" /></g>}</g>
      )}
    </g>
  );
};
/** sáu năm sau: mở hộp gỗ cũ */
const MoHop: React.FC = () => {
  const o = useHien(), k = o(14, 26);
  return (
    <g><Ban m="nau" /><Quang x={540} y={880} r={800} k={0.5 + k * 0.6} c="#FFE8B0" />
      <path d="M230 780 H850 L910 1300 H170Z" fill="#A8703E" stroke={LINE} strokeWidth={12} /><path d="M270 820 H810 L856 1236 H222Z" fill="#7A2A24" /><Xu x={410} y={1030} r={122} a="s" xoay={-10} /><Xu x={670} y={1040} r={122} a="n" xoay={16} /><path d="M170 1300 H910 V1420 H170Z" fill="#8E5C30" stroke={LINE} strokeWidth={12} />
      <g transform={`translate(0 ${780 - k * 0}) scale(1 ${1 - k * 1.62})`}><path d="M230 0 H850 L910 520 H170Z" fill="#B8804A" stroke={LINE} strokeWidth={12} /><path d="M330 200 q105 -90 210 0 t210 0" stroke="#7A4A2A" strokeWidth={12} fill="none" /></g>
      <Tay x={900} y={1250} r={24} s={0.85} da="#DDB48E" ao="#7A5A44" kieu="cam" /><Bui c="#FFF6DC" n={20} />
    </g>
  );
};

/* ---------- Giấy tờ, sổ, điện thoại ---------- */
const To: React.FC<{ x?: number; y: number; w: number; h: number; r?: number; c?: string; children: React.ReactNode }> = ({ x = 540, y, w, h, r = 0, c = "#FFFBEE", children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-w / 2 + 14} y={18} width={w} height={h} fill="#000" opacity={0.3} /><rect x={-w / 2} y={0} width={w} height={h} rx={6} fill={c} stroke={LINE} strokeWidth={8} />{children}</g>
);
const GiayVay: React.FC<{ thu?: boolean }> = ({ thu }) => {
  const o = useHien();
  return (
    <g><Ban m="nau" nen={false} /><rect width={W} height={H} fill="#22303E" opacity={0.35} />
      <To y={270} w={860} h={1240} r={-2}><Chu x={0} y={110} s={52} b={900} c="#1E4A80" a="middle">NGÂN HÀNG</Chu><Chu x={0} y={190} s={56} b={900} a="middle">HỢP ĐỒNG VAY VỐN</Chu><path d="M-360 230 H360" stroke="#1E4A80" strokeWidth={7} />
        <Chu x={-360} y={320} s={42} c="#4A4A52">Người vay: Trần Thị Nga</Chu><Chu x={-360} y={400} s={42} c="#4A4A52">Mục đích: xây điện thờ</Chu><Chu x={-360} y={500} s={44}>Số tiền vay</Chu><Chu x={0} y={610} s={100} b={900} c="#B8281E" a="middle" w={740}>900.000.000 đ</Chu>
        <Chu x={-360} y={720} s={44}>Trả lãi hằng tháng</Chu><g opacity={o(16)}><rect x={-370} y={750} width={740} height={150} rx={16} fill="#FFE9A8" /><Chu x={0} y={856} s={88} b={900} c="#8A1A12" a="middle">14.250.000 đ</Chu></g>
        {[960, 1010, 1060].map((y, i) => <path key={y} d={`M-360 ${y} H${[340, 260, 60][i]}`} stroke="#B8B4A8" strokeWidth={12} />)}<g transform="translate(220 1120) rotate(-10)"><circle r={86} fill="none" stroke="#C8281E" strokeWidth={9} /><circle r={64} fill="none" stroke="#C8281E" strokeWidth={5} /><path d="M0 -44 L12 -14 L44 -14 L18 6 L28 38 L0 18 L-28 38 L-18 6 L-44 -14 L-12 -14Z" fill="#C8281E" /></g></To>
      {thu && <g transform="translate(540 1330) rotate(-7)" opacity={o(10)}><rect x={-400} y={-104} width={800} height={208} rx={18} fill="#FFFBEE" stroke="#2E7D4A" strokeWidth={14} /><Chu x={0} y={-14} s={56} b={900} c="#2E7D4A" a="middle">ĐÃ TRẢ LÃI</Chu><Chu x={0} y={66} s={56} b={800} c="#2E7D4A" a="middle">lấy từ tiền chị Hiền</Chu></g>}
    </g>
  );
};
const BaoGia: React.FC = () => (
  <g><Ban m="do" nen={false} /><Quang x={540} y={800} r={800} k={0.8} /><LoHoa x={150} y={430} s={1.6} c="#F6D060" /><MamQua x={900} y={400} s={1.9} />
    <To y={520} w={820} h={860} r={2} c="#FFF6DC"><rect x={-380} y={30} width={760} height={800} fill="none" stroke="#C8281E" strokeWidth={8} /><Chu x={0} y={150} s={66} b={900} c="#8A1A12" a="middle">LỄ MỞ PHỦ</Chu><path d="M-240 190 H240" stroke="#E3B04A" strokeWidth={8} /><Chu x={0} y={280} s={46} a="middle">Tín chủ: Vũ Thị Hiền</Chu>
      <Chu x={-320} y={390} s={42} c="#5A4A3A">Vàng mã, bốn tòa</Chu><Chu x={-320} y={460} s={42} c="#5A4A3A">Lễ mặn, lễ ngọt</Chu><Chu x={-320} y={530} s={42} c="#5A4A3A">Cung văn, hầu dâng</Chu><path d="M170 376 H320 M170 446 H320 M200 516 H320" stroke="#B8A888" strokeWidth={8} strokeDasharray="4 16" strokeLinecap="round" />
      <rect x={-340} y={590} width={680} height={180} rx={18} fill="#C8281E" stroke={LINE} strokeWidth={7} /><Chu x={0} y={714} s={98} b={900} c="#FFE08A" a="middle" w={600}>68.000.000 đ</Chu></To>
  </g>
);
const BatChao: React.FC = () => (
  <g><rect width={W} height={H} fill="#3E7E8E" />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 90 - 40} 0 V${H} M0 ${i * 150} H${W}`} stroke="#5E9EAC" strokeWidth={6} />)}<Quang x={540} y={700} r={760} k={0.5} />
    <g transform="translate(500 800)"><ellipse cy={190} rx={360} ry={70} fill="#000" opacity={0.25} /><path d="M-360 -40 Q-330 190 -150 210 H150 Q330 190 360 -40Z" fill="#F4F6F8" stroke={LINE} strokeWidth={11} /><ellipse cy={-40} rx={360} ry={120} fill="#E4E8EC" stroke={LINE} strokeWidth={11} /><ellipse cy={-30} rx={318} ry={94} fill="#F6EBCB" />{[[-120, -50], [40, -70], [150, -20], [-30, 10], [-200, -20]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={14} fill="#5E9E48" /><circle cx={x + 34} cy={y + 16} r={10} fill="#C8783A" /></g>)}<path d="M-300 70 Q0 150 300 70" stroke="#3E68B4" strokeWidth={14} fill="none" /><Khoi x={-90} y={-90} h={440} o={0.6} w={16} /><Khoi x={90} y={-80} h={380} o={0.5} w={16} /></g>
    <g transform="translate(600 1290) rotate(-7)"><rect x={-330} y={-130} width={660} height={270} rx={12} fill="#7FA8D8" stroke={LINE} strokeWidth={9} /><rect x={-300} y={-100} width={600} height={210} fill="none" stroke="#3E6AA0" strokeWidth={6} /><circle cx={200} cy={4} r={64} fill="#A8C8EC" stroke="#3E6AA0" strokeWidth={6} /><Chu x={-90} y={34} s={96} b={900} c="#1E3E70" a="middle">5.000 đ</Chu></g>
    <g transform="translate(260 1470) rotate(-4)"><rect x={-190} y={-44} width={380} height={88} rx={14} fill="#FFF3D8" stroke={LINE} strokeWidth={6} /><Chu x={0} y={16} s={44} b={800} a="middle">lãi một bát</Chu></g>
  </g>
);
const SoDo: React.FC<{ tra?: boolean }> = ({ tra }) => {
  const o = useHien();
  return (
    <g><Ban m="nau" nen={false} /><rect width={W} height={H} fill="#14202E" opacity={0.35} /><Quang x={540} y={820} r={720} k={0.7} c="#FFE0A0" />
      <To y={420} w={760} h={980} r={-4} c="#D8354A"><rect x={-340} y={40} width={680} height={900} fill="none" stroke="#FFD060" strokeWidth={8} /><g transform="translate(0 240)"><circle r={96} fill="none" stroke="#FFD060" strokeWidth={9} /><path d="M0 -60 L17 -20 L60 -20 L25 8 L38 50 L0 24 L-38 50 L-25 8 L-60 -20 L-17 -20Z" fill="#FFD060" /></g><Chu x={0} y={460} s={58} b={900} c="#FFE9A8" a="middle">GIẤY CHỨNG NHẬN</Chu><Chu x={0} y={540} s={42} b={800} c="#FFE9A8" a="middle">QUYỀN SỬ DỤNG ĐẤT</Chu><path d="M-220 590 H220" stroke="#FFD060" strokeWidth={6} /><Chu x={0} y={690} s={44} c="#FFF3D8" a="middle">Ông Phạm Văn Lực</Chu><Chu x={0} y={760} s={44} c="#FFF3D8" a="middle">Bà Vũ Thị Hiền</Chu></To>
      <Tay x={820} y={1230} r={30} s={0.85} da="#D8A47C" ao="#5E8A6A" kieu="cam" />{tra && <g opacity={o(4)} />}
    </g>
  );
};
export const KHACH7 = [["Bác Tám", "đau đầu", 52], ["Cô Lý", "hiếm muộn", 45], ["Chị Nhàn", "chồng mất", 60], ["Ông Phúc", "đau khớp", 38], ["Bà Hợi", "bán vườn", 90], ["Cô Thắm", "mất ngủ", 48], ["Anh Dũng", "vỡ nợ", 52]] as const;
const TrangSo: React.FC<{ y?: number; h?: number; children: React.ReactNode; c?: string; bia?: string }> = ({ y = 230, h = 1330, children, c = "#FFFBEE", bia = "#8E211A" }) => (
  <g><rect x={74} y={y - 24} width={932} height={h + 50} rx={18} fill={bia} stroke={LINE} strokeWidth={10} /><rect x={100} y={y} width={880} height={h} rx={6} fill={c} stroke={LINE} strokeWidth={6} />{Array.from({ length: Math.floor((h - 150) / 74) }).map((_, i) => <path key={i} d={`M120 ${y + 200 + i * 74} H960`} stroke="#B8CCE0" strokeWidth={4} />)}<path d={`M190 ${y} V${y + h}`} stroke="#F0A0A0" strokeWidth={4} />{Array.from({ length: 11 }).map((_, i) => <circle key={i} cx={126} cy={y + 70 + (i * (h - 130)) / 10} r={13} fill="#8A8478" />)}{children}</g>
);
/** sổ khách của cô Nga: bảy người, tiền đàn; lat = tay Ngọc lật bên mâm cơm */
const SoKhach: React.FC<{ lat?: boolean }> = ({ lat }) => {
  const o = useHien();
  return (
    <g><Ban m={lat ? "nau" : "do"} nen={false} />
      <TrangSo><Chu x={220} y={350} s={62} b={900} c="#8A1A12">Khách mở phủ</Chu>
        {KHACH7.map(([t, b, n], i) => <g key={t} opacity={lat ? 1 : o(i * 8)}><Chu x={214} y={480 + i * 148} s={56} b={800} c="#22386E">{`${i + 1}. ${t}`}</Chu><Chu x={262} y={532 + i * 148} s={40} b={600} c="#6A6458" nghieng>{b}</Chu><Chu x={940} y={484 + i * 148} s={56} b={900} c="#B8281E" a="end">{`${n} triệu`}</Chu></g>)}</TrangSo>
      {lat && <g><Tay x={760} y={1370} r={22} s={0.75} ao="#6E9AC0" kieu="cam" /><g transform="translate(180 1560)"><path d="M-130 -60 Q-110 70 0 76 Q110 70 130 -60Z" fill="#F4F6F8" stroke={LINE} strokeWidth={9} /><ellipse cy={-60} rx={130} ry={44} fill="#FFFFFF" stroke={LINE} strokeWidth={9} /><path d="M-90 -62 Q-40 -130 20 -100 Q80 -110 92 -60 Q0 -30 -90 -62Z" fill="#FBF6E6" stroke="#C8BFA8" strokeWidth={5} /></g></g>}
    </g>
  );
};
const NGOC_TRA = [["300", "500"], ["200", "300"], ["500", "300"], ["300"], ["500", "200", "500"], ["300", "200"], ["200", "300"]];
/** cuốn sổ con của Ngọc: bảy tên, dưới là những khoản nhỏ. gan = nhìn sát · tiep = cô Nga ghi tiếp · het = gạch hết */
const SoNgoc: React.FC<{ k?: "du" | "gan" | "tiep" | "het" }> = ({ k = "du" }) => {
  const o = useHien(), f = useCurrentFrame(), het = k === "het", tiep = k === "tiep";
  const ten = (i: number, x: number, y: number, s: number) => (
    <g key={i} opacity={k === "du" ? o(i * 7) : 1}><Chu x={x} y={y} s={52 * s} b={900} c="#22386E">{KHACH7[i][0]}</Chu>
      {NGOC_TRA[i].map((t, j) => <g key={j}><Chu x={x + 14} y={y + (60 + j * 56) * s} s={44 * s} b={600} c="#4A4A6A">{`${t}.000 đ`}</Chu><path d={`M${x + 258 * s} ${y + (46 + j * 56) * s} l${12 * s} ${14 * s} l${24 * s} ${-32 * s}`} stroke="#2E7D4A" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
      {(tiep || het) && <g opacity={tiep ? o(8 + i * 5) : 1}><Chu x={x + 14} y={y + (60 + NGOC_TRA[i].length * 56) * s} s={46 * s} b={800} c="#B8281E">{["1.200", "900", "1.500", "1.000", "2.000", "800", "1.100"][i] + ".000 đ"}</Chu></g>}
      {het && <g opacity={o(4 + i * 6)}><path d={`M${x - 14} ${y - 18 * s} l${246 * s} ${-6 * s}`} stroke="#B8281E" strokeWidth={11} strokeLinecap="round" /><path d={`M${x + 250} ${y - 22} l16 20 l34 -46`} stroke="#2E7D4A" strokeWidth={13} fill="none" strokeLinecap="round" /></g>}</g>);
  return (
    <g><Ban m={tiep || het ? "nau" : "do"} nen={false} /><rect width={W} height={H} fill="#1A1420" opacity={0.25} />
      {k === "gan" ? (
        <g transform={`translate(-50 ${70 - f * 0.3}) scale(1.06) rotate(-2 540 900)`}><TrangSo bia="#4E7AA8" y={120} h={1560}>{ten(0, 220, 330, 1.75)}{ten(4, 220, 760, 1.75)}{ten(1, 220, 1290, 1.75)}</TrangSo></g>
      ) : (
        <TrangSo bia="#4E7AA8"><Chu x={214} y={346} s={52} b={900} c="#1E4A80">{tiep || het ? "Trả các bác, các cô" : "Tiền phải trả"}</Chu>{[0, 1, 2, 3].map((i) => ten(i, 214, [450, 740, 1030, 1320][i], 1))}{[4, 5, 6].map((i) => ten(i, 606, [450, 800, 1090][i - 4], 1))}</TrangSo>
      )}
      {tiep && <g><Tay x={690} y={1390} r={26} s={0.85} da="#E0B892" ao="#7A6A8A" kieu="cam" /><path d="M700 1400 L640 1500 l-10 40 l34 -24 L740 1420Z" fill="#2E68B0" stroke={LINE} strokeWidth={6} /></g>}
    </g>
  );
};
/** màn hình điện thoại vẽ trơn, không thương hiệu */
const DienThoai: React.FC<{ ten: string; tin: [string[], number, boolean?][]; ao?: string; m?: Mau }> = ({ ten, tin, ao = "#8E3A5A", m = "do" }) => {
  const o = useHien();
  let y = 520;
  return (
    <g><Ban m={m} /><Quang x={540} y={900} r={780} k={0.6} c="#BFD8FF" />
      <rect x={176} y={230} width={728} height={1370} rx={70} fill="#17181E" stroke={LINE} strokeWidth={8} /><rect x={204} y={262} width={672} height={1306} rx={48} fill="#EAF0F6" /><path d="M204 420 V310 Q204 262 252 262 H828 Q876 262 876 310 V420Z" fill="#3E5E8E" /><circle cx={278} cy={348} r={40} fill="#C9D6EC" /><circle cx={278} cy={336} r={15} fill="#3E5E8E" /><path d="M250 372 Q278 344 306 372Z" fill="#3E5E8E" /><Chu x={342} y={366} s={50} b={800} c="#fff">{ten}</Chu>
      {tin.map(([d, a, phai], i) => { const h = d.length * 62 + 46, yy = y; y += h + 34; return <g key={i} opacity={o(a)}><rect x={phai ? 300 : 232} y={yy} width={548} height={h} rx={34} fill={phai ? "#A8D0FF" : "#FFFFFF"} stroke="#B8C4D4" strokeWidth={4} />{d.map((t, j) => <Chu key={j} x={(phai ? 300 : 232) + 32} y={yy + 66 + j * 62} s={43} b={600} c="#23283A">{t}</Chu>)}</g>; })}
      <path d="M-20 1650 Q120 1360 250 1330 Q330 1330 300 1420 Q250 1560 330 1700 V1940 H-20Z" fill={ao} stroke={LINE} strokeWidth={10} /><path d="M176 1240 Q110 1290 130 1400 Q180 1440 236 1370 L252 1290 Q240 1220 176 1240Z" fill="#F0CDAE" stroke={LINE} strokeWidth={9} />
    </g>
  );
};
/** ảnh hai đứa con trong ví chị Hiền */
const ViAnh: React.FC = () => (
  <g><Ban m="do" /><g transform="translate(520 860) rotate(-5)"><rect x={-430} y={-330} width={860} height={700} rx={40} fill="#6E4A32" stroke={LINE} strokeWidth={12} /><path d="M0 -330 V370" stroke="#4A2E1E" strokeWidth={12} /><rect x={-404} y={-304} width={808} height={648} rx={28} fill="none" stroke="#B08A5E" strokeWidth={6} strokeDasharray="24 16" />
    <rect x={-380} y={-250} width={350} height={500} rx={10} fill="#CFE6D8" stroke={LINE} strokeWidth={8} /><rect x={-380} y={60} width={350} height={190} fill="#8CBC7A" />
    {[[-268, 20, "#5AA0C8", false], [-142, 60, "#F0A0B0", true]].map(([x, y, c, g], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-60 190 V90 Q0 40 60 90 V190Z" fill={c as string} stroke={LINE} strokeWidth={7} />{g && [-1, 1].map((k) => <path key={k} d={`M${k * 56} -10 q${k * 44} 20 ${k * 26} 76 q${k * -34} -14 ${k * -26} -76Z`} fill="#1F1A24" stroke={LINE} strokeWidth={5} />)}<circle r={66} fill="#F3D7BE" stroke={LINE} strokeWidth={7} /><path d="M-66 4 Q-70 -72 0 -72 Q70 -72 66 4 Q40 -36 0 -34 Q-40 -36 -66 4Z" fill="#1F1A24" stroke={LINE} strokeWidth={5} /><path d="M-32 10 q9 -11 18 0 M14 10 q9 -11 18 0 M-14 32 Q0 46 14 32" stroke={LINE} strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
    <path d="M50 -220 H370 V-60 H50Z M50 -20 H370 V150 H50Z" fill="#7E563A" stroke="#4A2E1E" strokeWidth={8} /><rect x={90} y={-256} width={200} height={90} fill="#7FA8D8" stroke={LINE} strokeWidth={6} /></g><Tay x={860} y={1180} r={34} s={0.85} da="#D8A47C" ao="#5E8A6A" kieu="cam" /></g>
);
const LeMon: React.FC = () => (
  <g><Ban m="nau" /><Quang x={540} y={800} r={760} k={0.7} c="#FFE8B0" />
    <g transform="translate(330 960)"><ellipse cy={40} rx={250} ry={90} fill="#F4F6F8" stroke={LINE} strokeWidth={10} /><ellipse cy={24} rx={200} ry={62} fill="#E0E8F0" />{[[-110, 0], [0, -20], [110, 4], [-56, -64], [60, -62], [0, 36]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 24})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} transform={`rotate(${r})`} cy={-34} rx={26} ry={38} fill={i % 2 ? "#FFFFFF" : "#F6E8F0"} stroke={LINE} strokeWidth={5} />)}<circle r={20} fill="#F6C83A" stroke={LINE} strokeWidth={4} /></g>)}</g>
    <g transform="translate(760 1100)"><ellipse cy={90} rx={240} ry={60} fill="#000" opacity={0.25} />{[-190, -120, -46, 32, 106, 170].map((x, i) => <path key={x} d={`M${x * 0.3} -190 Q${x * 1.3 - 40} -90 ${x} 90 Q${x + 52} 100 ${x + 58} 60 Q${x * 1.3 + 50} -80 ${x * 0.3 + 40} -190Z`} fill={i % 2 ? "#E8C83A" : "#D2C040"} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />)}<path d="M-30 -180 H60 L40 -260 H-6Z" fill="#8A9A3A" stroke={LINE} strokeWidth={8} /></g>
    <Nen x={540} y={600} h={150} q={360} /><Khoi x={560} y={420} /></g>
);
const TuiVang: React.FC = () => {
  const o = useHien();
  return (
    <g><rect width={W} height={H} fill="#B88A4A" />{Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${i * 48} 0 V${H}`} stroke="#9A7036" strokeWidth={7} />)}<path d="M0 260 H1080 M0 330 H1080" stroke="#A8281E" strokeWidth={26} /><Quang x={540} y={900} r={820} k={0.7} />
      {[[190, 520, "#F08A2C"], [870, 470, "#D8402E"], [940, 610, "#F2C03A"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={56} fill={c as string} stroke={LINE} strokeWidth={8} />)}
      <g transform="translate(300 830) rotate(-22)"><path d="M-210 -140 H210 L240 220 Q0 270 -240 220Z" fill="#3E6A8E" stroke={LINE} strokeWidth={11} /><path d="M-150 -140 Q-120 -340 0 -340 Q120 -340 150 -140" stroke={LINE} strokeWidth={32} fill="none" /><path d="M-150 -140 Q-120 -340 0 -340 Q120 -340 150 -140" stroke="#2E5270" strokeWidth={16} fill="none" /><rect x={-110} y={-20} width={220} height={150} rx={16} fill="#4E7EA4" stroke={LINE} strokeWidth={8} /></g>
      {[[700, 760, 14], [860, 960, -12], [600, 1420, 8], [300, 1330, -16]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${0.7 + 0.3 * o(i * 5)})`}><rect x={-170} y={-100} width={340} height={200} rx={8} fill="#F6F2E4" stroke={LINE} strokeWidth={8} /><path d="M-170 -100 L0 20 L170 -100" fill="none" stroke={LINE} strokeWidth={7} /><Chu x={0} y={76} s={42} b={800} c="#22386E" a="middle">{["Bác Tám", "Cô Lý", "Bà Hợi", "Ông Phúc"][i]}</Chu></g>)}
      <g transform={`translate(640 1150) rotate(-9)`}><rect x={-220} y={-160} width={440} height={320} rx={14} fill="#4E7AA8" stroke={LINE} strokeWidth={11} /><rect x={-190} y={-134} width={380} height={268} fill="#5E8ABA" /><rect x={-130} y={-70} width={260} height={110} rx={8} fill="#FFFBEE" stroke={LINE} strokeWidth={6} /><Chu x={0} y={4} s={54} b={900} c="#22386E" a="middle">Sổ trả</Chu></g>
    </g>
  );
};
const TienLe: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g><Ban m="nau" nen={false} /><rect width={W} height={H} fill="#16203A" opacity={0.5} /><Quang x={560} y={760} r={760} k={0.9} />
      <g transform="translate(540 1180) rotate(-4)"><rect x={-360} y={-190} width={720} height={420} rx={12} fill="#F6F2E4" stroke={LINE} strokeWidth={11} /><path d="M-360 -190 L-300 -400 H300 L360 -190Z" fill="#E4DCC4" stroke={LINE} strokeWidth={11} /></g>
      {[["#7FA8D8", "5.000"], ["#E8A08A", "10.000"], ["#8AB8C8", "20.000"], ["#E0A0B0", "50.000"], ["#B0C88A", "100.000"]].map(([c, t], i) => { const u = ((f + i * 34) % 170) / 170, y = 420 + Math.min(1, u * 1.5) * 560; return <g key={t} transform={`translate(${430 + i * 60} ${y}) rotate(${-18 + i * 8 + Math.sin(f / 14 + i) * 5})`} opacity={u > 0.72 ? 0 : 1}><rect x={-150} y={-66} width={300} height={132} rx={8} fill={c} stroke={LINE} strokeWidth={7} /><circle cx={92} r={34} fill="#fff" opacity={0.4} /><Chu x={-34} y={16} s={46} b={900} c="#2A3A5A" a="middle">{t}</Chu></g>; })}
      <g transform="translate(540 1180) rotate(-4)"><path d="M-360 -190 L0 60 L360 -190 V230 H-360Z" fill="#F6F2E4" stroke={LINE} strokeWidth={11} strokeLinejoin="round" /><Chu x={0} y={170} s={66} b={900} c="#22386E" a="middle">Chị Nhàn</Chu></g>
      <Tay x={860} y={1290} r={24} s={0.85} da="#F0CDAE" ao="#6E9AC0" kieu="cam" />
    </g>
  );
};

const S: [Mat, Mat] = ["s", "s"], N: [Mat, Mat] = ["n", "n"], T: [Mat, Mat] = ["s", "n"], T2: [Mat, Mat] = ["n", "s"];
const CAN: Record<string, [string, React.FC]> = {
  haiSap: ["đĩa sứ, hai xu cùng sấp, có nhãn", () => <g><Ban m="do" /><QuangDia m="do" /><DiaXu x={540} y={960} rx={490} m={S} nhan /></g>],
  gieoMai: ["xu giả gieo đi gieo lại, lần nào cũng một sấp một ngửa", () => <Gieo a={S} b={N} ra={["s", "n"]} lap={64} />],
  gieoGia: ["xu giả rơi: một sấp một ngửa", () => <Gieo a={S} b={N} ra={["s", "n"]} />], gieoSap: ["xu rơi: hai sấp (đêm đàn)", () => <Gieo a={S} b={N} ra={S} />],
  gieoThatSap: ["xu thật của đồng thầy, bàn sơn son: hai sấp", () => <Gieo a={T} b={T2} ra={S} lap={80} />], gieoThat: ["xu thật, bàn gỗ mộc: một sấp một ngửa", () => <Gieo m="nau" a={T} b={T2} ra={["s", "n"]} tay="#D8C8E0" />],
  gieoMen: ["bà Mến gieo trên bàn gỗ: hai sấp", () => <Gieo m="nau" a={T} b={T2} ra={S} tay="#7A5234" daTay="#E0BC98" />], gieoCuoi: ["sáu năm sau, xu cũ: hai sấp", () => <Gieo m="nau" a={T2} b={T} ra={S} tay="#7A5A44" daTay="#E0B892" />],
  gieoDem: ["đêm vắng: xu giả xoay tít rồi nằm hai sấp", () => <Gieo m="dem" a={S} b={N} ra={S} tay="#8E3A5A" lau />],
  duoc: ["luật xin đài: một sấp một ngửa, ĐƯỢC", () => <Luat duoc />], khong: ["luật xin đài: hai sấp, KHÔNG", () => <Luat />],
  chin: ["chín đĩa, đĩa nào cũng hai sấp", () => <NhieuDia n={9} />], bon: ["bốn đĩa hai sấp", () => <NhieuDia n={4} nhip={14} />], tam: ["tám đĩa hai sấp, bàn gỗ", () => <NhieuDia n={8} m="nau" nhip={7} />],
  latSap: ["lật đồng xu giả: hai mặt đều sấp", () => <LatXu x="s" />], latNgua: ["lật đồng xu giả: hai mặt đều ngửa", () => <LatXu x="n" />], xuGia: ["bảng hai đồng xu giả, mỗi đồng bày cả hai mặt", XuGia], voLy: ["đồng hai mặt ngửa mà nằm sấp", VoLy], soSanh: ["hai đĩa: đền bà Mến hai sấp, điện cô Nga được luôn", SoSanh],
  trao: ["đồng thầy trao hai xu cổ", Trao], traoDia: ["Tới thay đĩa, tay áo che", TraoDia], longTay: ["hai xu khác trong lòng bàn tay cô Nga", () => <LongTay />], longTayToi: ["Tới soi hai đồng xu, tay run, mồ hôi", () => <LongTay ao="#23304E" da="#E0B48A" run />], voXu: ["vơ cặp xu trên đĩa trước bát hương", VoXu],
  keoMo: ["ngăn kéo mở: hộp gỗ đựng cặp xu thật", () => <NganKeo k="mo" />], keoKhoa: ["ngăn kéo đóng, xoay chìa", () => <NganKeo k="khoa" />], keoDem: ["đêm: tay ngập ngừng trước ngăn kéo khóa", () => <NganKeo k="dem" />], moHop: ["mở hộp gỗ, cặp xu cũ", MoHop],
  giayVay: ["hợp đồng vay 900 triệu, lãi tháng", () => <GiayVay />], giayVayThu: ["hợp đồng vay, dấu đã trả lãi", () => <GiayVay thu />], baoGia: ["giấy lễ mở phủ 68 triệu", BaoGia], batChao: ["bát cháo, lãi năm nghìn", BatChao], soDo: ["sổ đỏ trong tay chị Hiền", () => <SoDo />],
  soKhach: ["sổ khách mở phủ: bảy người", () => <SoKhach />], soKhachLat: ["tay Ngọc lật sổ khách cạnh bát cơm", () => <SoKhach lat />], soNgoc: ["sổ trả nợ của Ngọc: bảy tên", () => <SoNgoc />], soNgocGan: ["sổ của Ngọc, nhìn sát các khoản nhỏ", () => <SoNgoc k="gan" />], soTiep: ["cô Nga ghi tiếp vào sổ", () => <SoNgoc k="tiep" />], soHet: ["sổ gạch hết bảy tên", () => <SoNgoc k="het" />],
  tinToi: ["tin nhắn Tới mớm chuyện khách", () => <DienThoai ten="Tới" tin={[[["Áo tím ngoài cổng:", "đau đầu cả tháng"], 4], [["Chị tóc dài:", "mới mất chồng"], 22], [["Cô cứ thế mà nói nhé"], 40], [["Ừ"], 54, true]]} />],
  tinHien: ["tin nhắn Tới kể chuyện chị Hiền", () => <DienThoai ten="Tới" tin={[[["Sắp có chị Hiền vào", "bán cháo chợ huyện"], 2], [["Chồng mất nửa năm", "hai con còn nhỏ"], 16], [["Đêm nào cũng thức"], 30], [["Có sổ đỏ"], 42]]} />],
  viAnh: ["ví chị Hiền có ảnh hai đứa con", ViAnh], leMon: ["đĩa hoa, nải chuối", LeMon], tuiVang: ["túi Ngọc đổ ra: sổ con, phong bì", TuiVang], tienLe: ["tiền lẻ bỏ vào phong bì", TienLe],
};
void FONT;
export const CAN_BG: Record<string, BgTap> = {
  dongXuCan: { label: "(Hai đồng xu) Ảnh cận: đĩa, xu sấp ngửa, xu giả, ngăn kéo, sổ, tin nhắn, giấy tờ (không đặt thêm người; captionTop 1640)", variants: Object.fromEntries(Object.entries(CAN).map(([k, v]) => [k, v[0]])), render: (v) => { const C = CAN[(v ?? "haiSap").split(" ")[0]]?.[1] ?? CAN.haiSap[1]; return <C />; } },
};
