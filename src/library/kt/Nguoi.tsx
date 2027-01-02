import React from "react";
import { useCurrentFrame } from "remotion";

/** Dàn nhân vật kênh kiến thức: ông Tư, bà Sáu, con Mướp. Vẽ riêng, không dùng nhân vật Canh Ba.
 *  Tay chân có khớp: chỉ cần cho biết bàn tay, bàn chân ở đâu. Gốc (0,0) = giữa hai bàn chân, cao khoảng 650 khi s = 1. */
export const N = "#2A1F2D";
export type P = [number, number];
export type Mieng = "cuoi" | "toe" | "ngac" | "meu" | "thang" | "nhech" | "nghien";
export type Mat = "thuong" | "to" | "nhay" | "hip" | "lim";
export type Mat2 = { mat?: Mat; mieng?: Mieng; may?: number; nhin?: P; tai?: boolean; mo?: number };

const S = { stroke: N, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** khớp giữa của hai đoạn dài l1, l2 nối a → b; dau = ±1 chọn phía gập */
const khop = (a: P, b: P, l1: number, l2: number, dau: number): [P, P] => {
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
  const m = l1 + l2 - 2;
  if (d > m) { dx *= m / d; dy *= m / d; d = m; }
  const c = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - c * c));
  return [[a[0] + (dx * c) / d - (dau * h * dy) / d, a[1] + (dy * c) / d + (dau * h * dx) / d], [a[0] + dx, a[1] + dy]];
};
/** tay: tự chọn khuỷu thõng xuống, hơi chĩa ra ngoài; giơ quá vai thì khuỷu chĩa ra ngoài. ngoai = −1 tay trái, 1 tay phải */
const khuyu = (v: P, b: P, ngoai: number): [P, P] => {
  const diem = ([k]: [P, P]) => (b[1] < -430 ? k[0] * ngoai * 2 : k[1]) + k[0] * ngoai * 0.8;
  const p = khop(v, b, 112, 108, 1), q = khop(v, b, 112, 108, -1);
  return diem(p) >= diem(q) ? p : q;
};
const Ong: React.FC<{ p: P[]; w: number; c: string }> = ({ p, w, c }) => {
  const d = `M${p.map((q) => q.join(" ")).join(" L")}`;
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={N} strokeWidth={w + 13} /><path d={d} stroke={c} strokeWidth={w} /></g>;
};

export const MAU = {
  tu: { da: "#E9B98F", daToi: "#D79F74", ao: "#F4F1E8", gile: "#8A5A36", quan: "#5B6B84", rong: 62, dep: "#7A4A2C" },
  sau: { da: "#F3C9A5", daToi: "#E3AE86", ao: "#C93C78", gile: "", quan: "#C93C78", rong: 88, dep: "#2F9BB0" },
};

/* ---------- Mũ bảo hiểm nửa đầu, vừa đầu bán kính 92, tâm (0,0) là tâm đầu ---------- */
export type Quai = "lanh" | "cat" | "khau" | "deo" | "khong";
export const Mu: React.FC<{ mau?: string; quai?: Quai; xuoc?: boolean; bong?: number; ngua?: boolean; mo?: boolean; /** đội trên đầu người: quai vòng xuống tận cằm (Nguoi tự đặt) */ cam?: boolean }> = ({ mau = "#E0342B", quai = "lanh", xuoc, bong, mo, cam }) => {
  const id = `ktmu${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <g>
      {(quai === "lanh" || quai === "cat" || quai === "khau") && (
        <g fill="none" strokeLinecap="round">
          <path d="M-84 14 Q-80 70 -44 96" stroke={N} strokeWidth={17} /><path d="M-84 14 Q-80 70 -44 96" stroke="#3B4252" strokeWidth={9} />
          {quai === "cat"
            ? <g><path d="M84 14 L76 44" stroke={N} strokeWidth={17} strokeLinecap="butt" /><path d="M84 14 L77 40" stroke="#3B4252" strokeWidth={9} strokeLinecap="butt" /></g>
            : <g><path d="M84 14 Q80 70 44 96" stroke={N} strokeWidth={17} /><path d="M84 14 Q80 70 44 96" stroke="#3B4252" strokeWidth={9} /></g>}
          <rect x={-58} y={86} width={30} height={22} rx={5} fill="#D9DEE6" stroke={N} strokeWidth={5} />
        </g>
      )}
      {quai === "khau" && <g stroke="#FF5FA8" strokeWidth={6} strokeLinecap="round"><path d="M64 44 L92 54 M62 56 L88 68 M58 68 L82 80" /><path d="M88 46 q22 -4 26 14" fill="none" strokeWidth={4} /></g>}
      {quai === "deo" && <g fill="none"><path d={cam ? "M-82 14 Q-94 142 0 150 Q94 142 82 14" : "M-80 14 Q-66 84 0 100 Q66 84 80 14"} stroke={N} strokeWidth={15} /><path d={cam ? "M-82 14 Q-94 142 0 150 Q94 142 82 14" : "M-80 14 Q-66 84 0 100 Q66 84 80 14"} stroke="#3B4252" strokeWidth={8} /></g>}
      <defs><clipPath id={id}><path d="M-104 16 Q-112 -112 0 -116 Q112 -112 104 16 Q0 -10 -104 16Z" /></clipPath></defs>
      <path d="M-104 16 Q-112 -112 0 -116 Q112 -112 104 16 Q0 -10 -104 16Z" fill={mau} {...S} />
      <g clipPath={`url(#${id})`}>
        <path d="M40 -120 Q130 -80 120 30 L70 20 Q96 -60 40 -120Z" fill="#000" opacity={0.17} />
        <path d="M-14 -120 L14 -120 L20 20 L-20 20Z" fill="#fff" opacity={mo ? 0 : 0.85} />
        <path d="M-78 -26 Q-76 -78 -38 -94" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.85} />
        {bong != null && <path d={`M${-190 + bong * 380} -130 l46 0 l-70 170 l-46 0Z`} fill="#fff" opacity={0.75} />}
      </g>
      <path d="M-108 14 Q0 -16 108 14 Q124 30 104 34 Q0 6 -104 34 Q-124 30 -108 14Z" fill="#33303F" {...S} strokeWidth={6} />
      {xuoc && <path d="M52 -66 l22 16 M60 -76 l20 14 M50 -52 l14 10" stroke="#FBEDE4" strokeWidth={5} strokeLinecap="round" />}
    </g>
  );
};

const Dau: React.FC<{ ai: "tu" | "sau"; mat: Mat2; mu?: React.ReactNode; tai?: boolean }> = ({ ai, mat: m, mu, tai }) => {
  const f = useCurrentFrame();
  const c = MAU[ai];
  const da = tai ? "#DDE3D6" : c.da;
  const [nx, ny] = m.nhin ?? [0, 0];
  const gx = 12 + nx * 9, gy = ny * 7; // cả nét mặt trôi theo hướng nhìn
  const chop = (f + (ai === "tu" ? 40 : 0)) % 96 < 4;
  const kieu = m.mat ?? "thuong";
  const ry = chop && kieu !== "to" ? 2 : kieu === "to" ? 25 : kieu === "hip" ? 8 : 18;
  const may = m.may ?? 0; // + nhướng, − cau
  const mo = m.mo ?? 0;
  const mieng = m.mieng ?? "thang";
  const mauMay = ai === "tu" ? "#8F8A86" : "#3A2A2A";
  return (
    <g>
      {ai === "sau" && <g fill="#3E2C34" {...S}>{[[-84, -36, 42], [-94, 18, 36], [-78, 60, 28], [84, -36, 42], [94, 18, 36], [78, 60, 28]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>}
      {ai === "tu" && <g fill="#BDB8B2" {...S}><path d="M-78 -30 Q-116 -20 -104 30 Q-96 50 -76 40Z" /><path d="M78 -30 Q116 -20 104 30 Q96 50 76 40Z" /></g>}
      <ellipse cx={-90} cy={14} rx={16} ry={22} fill={da} {...S} /><ellipse cx={90} cy={14} rx={16} ry={22} fill={da} {...S} />
      {ai === "tu" ? <path d="M-88 -10 Q-90 -98 0 -100 Q90 -98 88 -10 Q86 60 46 88 Q0 108 -46 88 Q-86 60 -88 -10Z" fill={da} {...S} />
        : <path d="M-92 -6 Q-92 -94 0 -96 Q92 -94 92 -6 Q96 70 52 90 Q0 104 -52 90 Q-96 70 -92 -6Z" fill={da} {...S} />}
      {ai === "sau" && <g><circle cx={-94} cy={46} r={8} fill="#F4C542" {...S} strokeWidth={4} /><circle cx={94} cy={46} r={8} fill="#F4C542" {...S} strokeWidth={4} /></g>}
      <g transform={`translate(${gx} ${gy})`}>
        <ellipse cx={-52} cy={36} rx={19} ry={12} fill={ai === "tu" ? "#DB8F6A" : "#F08C8C"} opacity={tai ? 0 : 0.55} /><ellipse cx={50} cy={36} rx={19} ry={12} fill={ai === "tu" ? "#DB8F6A" : "#F08C8C"} opacity={tai ? 0 : 0.55} />
        {[-34, 34].map((x) => kieu === "nhay" || kieu === "lim"
          ? <path key={x} d={kieu === "nhay" ? `M${x - 19} 6 Q${x} -16 ${x + 19} 6` : `M${x - 19} -2 Q${x} 12 ${x + 19} -2`} fill="none" {...S} strokeWidth={8} />
          : <g key={x}>
              <ellipse cx={x} cy={0} rx={kieu === "to" ? 24 : 20} ry={ry} fill="#fff" {...S} strokeWidth={5.5} />
              {ry > 4 && <circle cx={x + nx * 9} cy={ny * 7} r={kieu === "to" ? 7 : kieu === "hip" ? 7 : 9.5} fill={N} />}
              {ry > 10 && <circle cx={x + nx * 9 + 3} cy={ny * 7 - 4} r={3} fill="#fff" />}
              {ai === "sau" && ry > 4 && <path d={`M${x + (x > 0 ? 16 : -16)} -10 l${x > 0 ? 13 : -13} -8`} {...S} strokeWidth={5} />}
            </g>)}
        {[-1, 1].map((k) => <path key={k} d={`M${k * 56} ${-32 - may * 10 + (may < 0 ? -8 : 4)} Q${k * 36} ${-42 - may * 14} ${k * 15} ${-32 - may * 10 + (may < 0 ? 10 : 0)}`} fill="none" stroke={mauMay} strokeWidth={ai === "tu" ? 14 : 8} strokeLinecap="round" />)}
        <path d={ai === "tu" ? "M-6 6 Q-22 40 0 42 Q22 42 14 26" : "M-2 10 Q-14 32 2 34 Q12 34 10 26"} fill={tai ? da : c.daToi} {...S} strokeWidth={5.5} />
        {mo > 0.05
          ? <g><path d={`M-28 58 Q0 ${50 - mo * 4} 28 58 Q${26} ${66 + mo * 34} 0 ${68 + mo * 36} Q-26 ${66 + mo * 34} -28 58Z`} fill="#6B1F2B" {...S} strokeWidth={5.5} /><path d="M-19 58 Q0 53 19 58 L17 64 Q0 60 -17 64Z" fill="#fff" />{mo > 0.5 && <ellipse cx={0} cy={64 + mo * 26} rx={12} ry={6} fill="#E8737C" />}</g>
          : mieng === "ngac" ? <ellipse cx={0} cy={70} rx={14} ry={18} fill="#6B1F2B" {...S} strokeWidth={5.5} />
          : mieng === "toe" ? <path d="M-36 54 Q0 64 36 54 Q30 92 0 92 Q-30 92 -36 54Z" fill="#fff" {...S} strokeWidth={5.5} />
          : mieng === "nghien" ? <g><rect x={-28} y={56} width={56} height={22} rx={8} fill="#fff" {...S} strokeWidth={5.5} /><path d="M-14 56 v22 M0 56 v22 M14 56 v22" stroke={N} strokeWidth={3} /></g>
          : <path d={{ cuoi: "M-30 60 Q0 86 30 60", meu: "M-24 76 Q0 54 24 76", thang: "M-20 66 L20 66", nhech: "M-20 70 Q8 72 28 56" }[mieng as "cuoi"]} fill="none" {...S} strokeWidth={7} />}
        {ai === "sau" && mo <= 0.05 && (mieng === "thang" || mieng === "meu") && <path d={mieng === "meu" ? "M-16 72 Q0 58 16 72" : "M-14 66 L14 66"} fill="none" stroke="#C8324B" strokeWidth={6} strokeLinecap="round" />}
        {ai === "sau" && <circle cx={38} cy={56} r={4.5} fill={N} />}
        {ai === "tu" && <path d="M0 44 Q-20 36 -46 54 Q-26 60 0 54 Q26 60 46 54 Q20 36 0 44Z" fill="#D8D3CC" {...S} strokeWidth={5} />}
      </g>
      {ai === "sau" && !mu && <g fill="#3E2C34" {...S}>{[[-66, -72, 34], [-24, -94, 38], [26, -94, 38], [68, -72, 34]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}<path d="M-20 -106 q14 -10 26 4 M28 -106 q14 -8 24 6" stroke="#8A6C78" strokeWidth={5} fill="none" /></g>}
      {ai === "tu" && !mu && <path d="M-26 -98 q-6 -22 10 -26 M0 -100 q0 -24 14 -24 M20 -98 q8 -16 20 -14" fill="none" stroke="#A7A29C" strokeWidth={6} strokeLinecap="round" />}
      {mu && <g transform="translate(0 -46)">{React.isValidElement<{ cam?: boolean }>(mu) ? React.cloneElement(mu, { cam: true }) : mu}</g>}
    </g>
  );
};

const HOA: P[] = [[-50, -300], [10, -330], [54, -286], [-20, -262], [38, -236], [-60, -236], [0, -206]];
export const Nguoi: React.FC<{
  ai: "tu" | "sau"; x: number; y: number; s?: number; flip?: boolean; mat?: Mat2;
  /** bàn tay trái, phải (theo hình), toạ độ riêng của người: vai ở khoảng (±60, -375) */
  tayT?: P; tayP?: P;
  camT?: React.ReactNode; camP?: React.ReactNode;
  /** bàn chân trái, phải */
  chanT?: P; chanP?: P; gapChan?: number; hong?: number;
  nghieng?: number; dau?: number; mu?: React.ReactNode; tai?: boolean; sau?: boolean; o?: number;
}> = ({ ai, x, y, s = 1, flip, mat = {}, tayT = [-92, -200], tayP = [92, -200], camT, camP, chanT = [-34, 0], chanP = [34, 0], gapChan = -1, hong = 0, nghieng = 0, dau = 0, mu, tai, o }) => {
  const f = useCurrentFrame();
  const c = MAU[ai];
  const r = c.rong;
  const tho = Math.sin(f / 17 + (ai === "tu" ? 1 : 0)) * 2.5;
  const H: P = [0, -205 + hong];
  const [g1, c1] = khop([-r * 0.42, H[1]], chanT, 106, 106, gapChan), [g2, c2] = khop([r * 0.42, H[1]], chanP, 106, 106, gapChan);
  const vT: P = [-r * 0.86, -372], vP: P = [r * 0.86, -372];
  const [kT, bT] = khuyu(vT, tayT, -1), [kP, bP] = khuyu(vP, tayP, 1);
  const Dep: React.FC<{ p: P }> = ({ p }) => <g transform={`translate(${p[0]} ${p[1]})`}><path d="M-24 -4 Q-24 -26 2 -24 Q42 -20 44 -4Z" fill={c.da} {...S} /><path d="M-28 -4 L48 -4 L46 10 L-26 10Z" fill={c.dep} {...S} /><path d="M6 -24 Q22 -26 30 -6" fill="none" stroke={c.dep} strokeWidth={13} /></g>;
  const Tay: React.FC<{ v: P; k: P; b: P; cam?: React.ReactNode }> = ({ v, k, b, cam }) => {
    const g: P = [tron(k[0], b[0], 0.55), tron(k[1], b[1], 0.55)];
    return <g>
      <Ong p={[v, k, b]} w={30} c={c.da} />
      <Ong p={ai === "tu" ? [v, k, [tron(k[0], b[0], 0.35), tron(k[1], b[1], 0.35)]] : [v, k, g]} w={ai === "tu" ? 40 : 46} c={c.ao} />
      {cam && <g transform={`translate(${b[0]} ${b[1]})`}>{cam}</g>}
      <circle cx={b[0]} cy={b[1]} r={25} fill={c.da} {...S} />
      <path d={`M${b[0] - 9} ${b[1] + 8} v10 M${b[0] + 2} ${b[1] + 10} v11`} stroke={N} strokeWidth={4} strokeLinecap="round" />
    </g>;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      <Ong p={[[-r * 0.42, H[1]], g1, c1]} w={ai === "tu" ? 44 : 58} c={c.quan} /><Dep p={c1} />
      <Ong p={[[r * 0.42, H[1]], g2, c2]} w={ai === "tu" ? 44 : 58} c={c.quan} /><Dep p={c2} />
      <g transform={`translate(0 ${hong}) rotate(${nghieng} 0 -205)`}>
        <g transform={`translate(0 ${tho})`}>
          <rect x={-24} y={-430} width={48} height={60} fill={c.daToi} {...S} />
          {ai === "tu"
            ? <g>
                <path d="M-72 -384 Q-40 -404 0 -402 Q40 -404 72 -384 L66 -188 Q0 -176 -66 -188Z" fill={c.ao} {...S} />
                <path d="M-70 -378 L-30 -400 L-2 -312 L-2 -182 Q-40 -180 -68 -188Z" fill={c.gile} {...S} /><path d="M70 -378 L30 -400 L2 -312 L2 -182 Q40 -180 68 -188Z" fill={c.gile} {...S} />
                {[-290, -255, -220].map((q) => <circle key={q} cx={10} cy={q} r={5} fill="#F1D9A0" />)}
                <path d="M-56 -240 h34 v30 h-34Z M22 -240 h34 v30 h-34Z" fill="none" stroke="#5F3B21" strokeWidth={5} />
              </g>
            : <g>
                <path d="M-88 -376 Q-50 -404 0 -402 Q50 -404 88 -376 Q112 -270 98 -180 Q0 -160 -98 -180 Q-112 -270 -88 -376Z" fill={c.ao} {...S} />
                {HOA.map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}>{[0, 72, 144, 216, 288].map((q) => <circle key={q} cx={9 * Math.cos((q * Math.PI) / 180)} cy={9 * Math.sin((q * Math.PI) / 180)} r={7} fill={i % 2 ? "#FFD9E8" : "#FFE27A"} />)}<circle r={5} fill="#8C1F50" /></g>)}
                <path d="M-34 -401 Q0 -352 34 -401" fill={c.da} {...S} />
              </g>}
        </g>
        <Tay v={vT} k={kT} b={bT} cam={camT} />
        <g transform={`translate(0 ${-486 + tho * 1.4}) rotate(${dau} 0 60)`}><Dau ai={ai} mat={mat} mu={mu} tai={tai} /></g>
        <Tay v={vP} k={kP} b={bP} cam={camP} />
      </g>
    </g>
  );
};
const tron = (a: number, b: number, t: number) => a + (b - a) * t;
/** bàn chân lúc đi, chạy: t = pha */
export const buoc = (t: number, dai: number, cao: number): { chanT: P; chanP: P } => {
  const b = (q: number): P => [Math.cos(q) * dai, -Math.max(0, Math.sin(q)) * cao];
  return { chanT: b(-t), chanP: b(-t + Math.PI) };
};

/* ---------- Con Mướp ---------- */
const LONG = "#B9A58A", SOC = "#6E5A48", BUNG = "#F2E8D8";
const DauMeo: React.FC<{ mat: "mo" | "ngu" | "liec" | "to" }> = ({ mat }) => (
  <g>
    <path d="M-62 -20 L-60 -78 L-22 -52Z" fill={LONG} {...S} /><path d="M62 -20 L60 -78 L22 -52Z" fill={LONG} {...S} />
    <path d="M-52 -38 L-52 -62 L-34 -50Z M52 -38 L52 -62 L34 -50Z" fill="#E9A9A0" />
    <ellipse rx={72} ry={58} fill={LONG} {...S} />
    <path d="M-12 -56 L-10 -30 M4 -57 L4 -28 M20 -54 L17 -32 M-70 0 L-46 2 M-68 18 L-46 14 M70 0 L46 2 M68 18 L46 14" stroke={SOC} strokeWidth={9} strokeLinecap="round" />
    <ellipse cy={24} rx={34} ry={24} fill={BUNG} />
    {mat === "ngu" ? <path d="M-42 -4 Q-28 8 -14 -4 M14 -4 Q28 8 42 -4" fill="none" {...S} /> : [-28, 28].map((x) => <g key={x}><ellipse cx={x} cy={-4} rx={17} ry={mat === "to" ? 20 : mat === "liec" ? 10 : 15} fill="#F5DE6B" {...S} strokeWidth={5} /><ellipse cx={x + (mat === "liec" ? 9 : 0)} cy={-4} rx={5} ry={mat === "to" ? 14 : 9} fill={N} /></g>)}
    <path d="M-8 12 L8 12 L0 21Z" fill="#E07A7A" {...S} strokeWidth={4} /><path d="M0 21 Q-8 34 -18 28 M0 21 Q8 34 18 28" fill="none" {...S} strokeWidth={5} />
    <path d="M-34 20 L-84 12 M-34 27 L-82 32 M34 20 L84 12 M34 27 L82 32" stroke={N} strokeWidth={3} strokeLinecap="round" />
  </g>
);
/** dang: ngoi (ngồi), nam (cuộn tròn: đặt trong mũ úp ngược), chay (chạy ngang sang phải) */
export const Meo: React.FC<{ x: number; y: number; s?: number; dang?: "ngoi" | "nam" | "chay"; mat?: "mo" | "ngu" | "liec" | "to"; flip?: boolean; quay?: number; bong?: boolean }> = ({ x, y, s = 1, dang = "ngoi", mat = "mo", flip, quay = 0, bong }) => {
  const f = useCurrentFrame();
  const duoi = Math.sin(f / 9) * 18;
  const a = f * 0.9;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} style={bong ? { filter: "brightness(0.12)" } : undefined}>
      {dang === "ngoi" && <g>
        <path d={`M60 -20 Q130 -10 ${120 + duoi} -90`} fill="none" stroke={N} strokeWidth={34} strokeLinecap="round" /><path d={`M60 -20 Q130 -10 ${120 + duoi} -90`} fill="none" stroke={LONG} strokeWidth={21} strokeLinecap="round" />
        <path d="M-70 0 Q-84 -110 -30 -150 L30 -150 Q84 -110 70 0Z" fill={LONG} {...S} /><path d="M-26 0 Q-34 -80 0 -110 Q34 -80 26 0Z" fill={BUNG} />
        <path d="M-68 -60 L-46 -58 M-66 -36 L-46 -36 M68 -60 L46 -58 M66 -36 L46 -36" stroke={SOC} strokeWidth={9} strokeLinecap="round" />
        <ellipse cx={-26} cy={0} rx={24} ry={14} fill={BUNG} {...S} /><ellipse cx={26} cy={0} rx={24} ry={14} fill={BUNG} {...S} />
        <g transform={`translate(${quay * 20} -180) rotate(${quay * 12}) scale(${1 - Math.abs(quay) * 0.12} 1)`}><DauMeo mat={mat} /></g>
      </g>}
      {dang === "nam" && <g transform={`scale(1 ${1 + Math.sin(f / 16) * 0.018})`}>
        <path d="M-150 0 Q-150 -112 0 -116 Q150 -112 150 0 Q100 40 0 40 Q-100 40 -150 0Z" fill={LONG} {...S} />
        <path d="M20 -112 Q34 -80 26 -56 M62 -100 Q78 -70 68 -44 M102 -78 Q116 -52 104 -30" fill="none" stroke={SOC} strokeWidth={11} strokeLinecap="round" />
        <path d="M140 -20 Q120 34 20 24" fill="none" stroke={N} strokeWidth={36} strokeLinecap="round" /><path d="M140 -20 Q120 34 20 24" fill="none" stroke={LONG} strokeWidth={23} strokeLinecap="round" />
        <g transform={`translate(${-66 + quay * 60} ${-46 - Math.abs(quay) * 24}) rotate(${-10 + quay * 20})`}><DauMeo mat={mat} /></g>
      </g>}
      {dang === "chay" && <g transform={`translate(0 ${-Math.abs(Math.sin(a / 2)) * 22})`}>
        <path d="M-120 -90 Q-190 -110 -210 -170" fill="none" stroke={N} strokeWidth={32} strokeLinecap="round" /><path d="M-120 -90 Q-190 -110 -210 -170" fill="none" stroke={LONG} strokeWidth={20} strokeLinecap="round" />
        {[-96, -70, 74, 100].map((q, i) => { const d = Math.sin(a / 2 + (i < 2 ? 0 : Math.PI)) * 60; return <Ong key={q} p={[[q, -60], [q + d, -8]]} w={22} c={LONG} />; })}
        <path d="M-130 -96 Q-120 -142 0 -132 Q110 -140 128 -90 Q110 -42 0 -48 Q-120 -40 -130 -96Z" fill={LONG} {...S} />
        <path d="M-60 -130 v32 M-20 -130 v32 M20 -130 v32 M60 -132 v32" stroke={SOC} strokeWidth={11} strokeLinecap="round" />
        <g transform="translate(142 -138) scale(0.85)"><DauMeo mat={mat} /></g>
      </g>}
    </g>
  );
};
