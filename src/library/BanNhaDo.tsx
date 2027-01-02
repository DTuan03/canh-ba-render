import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "./Character";
import { CHU_KY, ChoiDot, nhatChoi } from "./ChoiDot";

/* Đồ vật và người vẽ sẵn của tập "Mẹ bán nhà chữa bệnh cho con theo lời thầy" (Hà Nam, dựng; 15/12/2026). */
export const FF = "Be Vietnam Pro, sans-serif";
export const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
export const co = (v?: string) => (k: string) => (v ?? "").split(/\s+/).includes(k);
export { LINE };

/* màu nhận diện căn nhà: tường vàng kem, cửa và lan can xanh cổ vịt, gạch bông */
export const TUONG = "#EBC67C";
export const XANH = "#2E8086";
export const XANH_D = "#1D5A60";
export const TRONG = "#F1E4C2";

export const Quang: React.FC<{ id: string; x: number; y: number; r: number; c?: string; k?: number; dep?: number }> = ({ id, x, y, r, c = "#FFC872", k = 1, dep = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={c} stopOpacity={0.75 * k} />
          <stop offset="40%" stopColor={c} stopOpacity={0.3 * k} />
          <stop offset="100%" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={r * (1 + Math.sin(f / 17) * 0.03)} ry={r * dep * (1 + Math.sin(f / 17) * 0.03)} fill={`url(#${id})`} stroke="none" />
    </g>
  );
};
/** phủ giờ trong ngày lên cả cảnh (nhân màu) */
export const Gio: React.FC<{ c: string; k?: number }> = ({ c, k = 1 }) => <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={c} opacity={k} style={{ mixBlendMode: "multiply" }} />;

/* ---------- người có sẵn trong nền ---------- */
export const NHUNG: CharacterLook = { hair: "bun", hairColor: "#1F1A24", shirt: "#C9788A", pants: "#37405A", skin: "#EBC8A8" };
export const DOAN: CharacterLook = { hair: "short", hairColor: "#57504E", beard: "#57504E", wrinkles: true, skin: "#E8C6A2", shirt: "#F6F2E6", pants: "#F0EBDC", trim: "#D9CFB4" };
export const DOAN_NGU: CharacterLook = { ...DOAN, shirt: "#7FA6D8", pants: "#7FA6D8", trim: "#F4F1EA" };
export const LOAN: CharacterLook = { hair: "long", hairColor: "#7A3322", shirt: "#B0287A", pants: "#2A2430", skin: "#F6DCC4" };
export const LOAN_NGU: CharacterLook = { ...LOAN, shirt: "#F29AC0", pants: "#F29AC0", trim: "#FFF" };
export const BIN: CharacterLook = { hair: "short", hairColor: "#1F1A24", child: true, build: "thin", shirt: "#F0B93A", pants: "#3E6A8A", skin: "#F2DCC8", tham: true };
export const TOAN: CharacterLook = { hair: "short", hairColor: "#1F1A24", shirt: "#4E7A58", pants: "#4A4A42", skin: "#B98A62", stubble: "#3A302A" };

export const Nguoi: React.FC<{ l: CharacterLook; x: number; y: number; size: number; e?: Expression; p?: Pose; seed?: number; flip?: boolean; talk?: boolean; back?: boolean; children?: React.ReactNode }> = ({ l, x, y, size, e = "neutral", p = "idle", seed = 0, flip, talk, back, children }) => {
  const f = useCurrentFrame() + seed * 17;
  const ngoi = p === "sit" || p === "kneel";
  const dy = Math.sin(f / 9) * 2.2 + (ngoi ? 76 : l.child ? 42 : 0);
  return (
    <g>
      <svg x={x - size / 4} y={y - size} width={size / 2} height={size} style={{ overflow: "visible" }}><Character look={l} expression={e} pose={p} seed={seed} flip={flip} talk={talk} back={back} /></svg>
      {children && (
        // vẽ đè lên mặt (kính râm, mặt nạ thở), tọa độ đầu nhân vật 200×400
        <g transform={`translate(${x - size / 4} ${y - size}) scale(${size / 400})${flip ? " translate(200 0) scale(-1 1)" : ""}${l.build === "thin" ? " translate(16 0) scale(0.84 1)" : ""} translate(0 ${dy})`}>{children}</g>
      )}
    </g>
  );
};
export const KinhRam: React.FC = () => (
  <g stroke={LINE} strokeWidth={3}>
    <path d="M62 78 H138 L134 98 Q126 108 112 106 Q102 104 100 90 Q98 104 88 106 Q74 108 66 98Z" fill="#18141C" strokeLinejoin="round" />
    <path d="M72 84 L82 98 M108 84 L118 98" stroke="#7A6A8A" strokeWidth={3} />
  </g>
);
export const MatNaTho: React.FC = () => {
  const f = useCurrentFrame();
  const h = Math.max(0, Math.sin(f / 14));
  return (
    <g>
      <path d="M78 98 Q100 84 122 98 Q130 124 100 130 Q70 124 78 98Z" fill="#CFEAF2" opacity={0.82} stroke={LINE} strokeWidth={2.5} />
      <ellipse cx={100} cy={112} rx={13} ry={8} fill="#FFF" opacity={0.75 * h} />
      <path d="M78 100 L52 92 M122 100 L148 92" stroke="#7FB0C0" strokeWidth={3} />
      <path d="M100 128 Q104 170 150 186 Q196 200 214 250" stroke="#A8D4E0" strokeWidth={6} fill="none" />
    </g>
  );
};

/* ---------- BÀ NỘI: lưng còng gập, đầu chúi trước, miệng móm, tóc bạc búi nhỏ, áo nâu xắn tay, tạp dề bán xôi, quần đen, dép nhựa.
 * Gốc (x, y) = bàn chân; s = 1 ≈ người lớn size 400. Mặc định quay phải. ma = về sau khi mất: có quầng ấm, chân mờ dần, không bóng đổ. ---------- */
export const BaNoi: React.FC<{ x: number; y: number; s?: number; trai?: boolean; quet?: boolean; go?: number; ma?: boolean; noi?: boolean; mat?: "hien" | "nghiem"; khongChoi?: boolean; id?: string; bong?: boolean }> = ({ x, y, s = 1, trai, quet, go, ma, noi, mat = "hien", khongChoi, id = "bn", bong }) => {
  const f = useCurrentFrame();
  const n = nhatChoi(f);
  const bob = Math.sin(f / 13) * 1.5 + (quet ? n.goc * 2 : 0);
  // gõ chổi hai cái vào bậu cửa: go = khung bắt đầu
  const g = go == null ? 0 : [0, 16].reduce((a, d) => { const u = f - go - d; return u > -7 && u < 5 ? Math.max(a, u < 0 ? (u + 7) / 7 : 1 - u / 5) : a; }, 0);
  const r = quet ? -20 - n.goc * 17 : -14 - g * 22;
  const mieng = noi ? Math.max(0, Math.sin(f / 2.8)) * (0.6 + 0.4 * Math.sin(f / 8)) : 0;
  const ao = "#7B4B2C";
  const C = (c: string) => (bong ? "#17131F" : c);
  const LN = bong ? "#17131F" : LINE;
  const tay = (d: string, k: number) => (
    <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={LN} strokeWidth={27} /><path d={d} stroke={C(ao)} strokeWidth={21} />
    </g>
  );
  const hx = 112 + (quet ? n.goc * 9 : 0), hy = -138 - (quet ? n.nhac * 8 : g * 10);
  return (
    <g transform={`translate(${x} ${y}) scale(${trai ? -s : s} ${s})`}>
      {ma && <Quang id={`${id}q`} x={30} y={-160} r={330} c="#FFCB7A" k={0.85} />}
      {ma && (
        <defs>
          <linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1="0" y1="-78" x2="0" y2="6"><stop offset="0%" stopColor="#fff" /><stop offset="100%" stopColor="#fff" stopOpacity={0} /></linearGradient>
          <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={-200} y={-420} width={520} height={460}><rect x={-200} y={-420} width={520} height={460} fill={`url(#${id}g)`} /></mask>
        </defs>
      )}
      {!ma && !bong && <ellipse cx={14} cy={2} rx={72} ry={10} fill="#000" opacity={0.2} />}
      <g mask={ma ? `url(#${id}m)` : undefined}>
        {/* dép, quần đen ống rộng, đầu gối hơi khuỵu */}
        {[[-30, 0], [12, 0]].map(([a]) => <path key={a} d={`M${a - 12} -2 Q${a - 12} -16 ${a + 8} -16 Q${a + 32} -14 ${a + 32} -2Z`} fill={C("#6E9AB8")} stroke={LN} strokeWidth={3} />)}
        <path d="M-46 -128 L-38 -14 L-4 -14 L0 -92 L6 -14 L42 -14 L46 -124Z" fill={C("#2B2630")} stroke={LN} strokeWidth={3} strokeLinejoin="round" />
        <g transform={`translate(0 ${bob})`}>
          {tay(`M48 -196 Q66 -158 ${hx - 10} ${hy + 34}`, 0)}
          <circle cx={hx - 6} cy={hy + 34} r={11} fill={C("#DDB892")} stroke={LN} strokeWidth={3} />
          {/* thân: lưng gù */}
          <path d="M-50 -110 Q-76 -196 -8 -244 Q40 -268 74 -234 Q88 -206 66 -170 Q50 -138 50 -108Z" fill={C(ao)} stroke={LN} strokeWidth={3.5} strokeLinejoin="round" />
          {!bong && <path d="M-40 -116 Q-60 -190 -4 -232" stroke="#5E3720" strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" />}
          {!bong && <path d="M-22 -190 h26 v24 h-26z" fill="#8D5C3A" stroke="#5E3720" strokeWidth={2.5} strokeDasharray="5 4" />}
          {/* tạp dề */}
          {!bong && <g><path d="M58 -184 Q18 -168 4 -104 L6 -62 Q30 -54 54 -62 L54 -118 Q60 -150 68 -170Z" fill="#8FA9A4" stroke={LINE} strokeWidth={3} strokeLinejoin="round" /><path d="M18 -100 h28 v22 h-28z" fill="none" stroke="#5F7A76" strokeWidth={2.5} /><path d="M4 -110 Q-30 -112 -50 -120" stroke="#8FA9A4" strokeWidth={8} fill="none" /></g>}
          {/* đầu chúi về trước */}
          <g transform={`translate(96 -232) rotate(${mat === "nghiem" ? 2 : 7})`}>
            <circle cx={-46} cy={-20} r={17} fill={C("#DAD6D0")} stroke={LN} strokeWidth={3} />
            <circle r={48} fill={C("#E6C4A2")} stroke={LN} strokeWidth={3.5} />
            <path d="M-47 12 Q-56 -50 0 -50 Q44 -50 46 -8 Q30 -32 2 -30 Q-28 -26 -32 2 Q-36 16 -47 12Z" fill={C("#E9E6E0")} stroke={LN} strokeWidth={3} strokeLinejoin="round" />
            {!bong && (
              <g stroke={LINE} fill="none" strokeLinecap="round">
                <path d="M-40 -14 Q-20 -40 8 -42 M-44 0 Q-34 -26 -12 -36" stroke="#B8B3AC" strokeWidth={2.5} />
                <path d="M-40 4 q-7 8 0 16" strokeWidth={3} fill="#E6C4A2" />
                {mat === "hien" ? <path d="M-4 0 q8 -8 16 0 M24 0 q7 -7 14 0" strokeWidth={4} /> : <g><path d="M-7 1 Q3 -5 13 -3 M23 -3 Q33 -5 42 1" strokeWidth={3.6} /><circle cx={5} cy={5} r={4} fill={LINE} stroke="none" /><circle cx={31} cy={5} r={4} fill={LINE} stroke="none" /><path d="M-8 -14 Q4 -18 14 -12 M24 -12 Q34 -18 42 -13" stroke="#C9C4BC" strokeWidth={4.5} /></g>}
                <path d="M-8 10 l-8 4 M-8 14 l-7 7 M-12 -20 Q6 -27 30 -20" strokeWidth={2} opacity={0.5} />
                <path d="M2 16 Q-2 26 4 34 M40 16 Q42 24 37 32" strokeWidth={2.2} opacity={0.55} />
                <ellipse cx={-6} cy={18} rx={9} ry={6} fill="#E08F7C" stroke="none" opacity={0.45} />
              </g>
            )}
            {/* miệng móm: môi lẹm vào, nếp tỏa quanh, cằm nhô */}
            {!bong && (mieng > 0.08
              ? <path d={`M12 24 Q21 ${20 - mieng * 3} 30 24 Q21 ${26 + mieng * 14} 12 24Z`} fill="#5A242A" stroke={LINE} strokeWidth={2.6} />
              : <path d={mat === "hien" ? "M11 23 Q21 31 31 22" : "M12 25 Q21 27 30 25"} stroke={LINE} strokeWidth={3.2} fill="none" strokeLinecap="round" />)}
            {!bong && <path d="M8 20 l-4 -3 M8 29 l-5 3 M34 19 l4 -3 M34 28 l4 3 M14 39 Q22 44 30 38" stroke={LINE} strokeWidth={2} opacity={0.6} fill="none" strokeLinecap="round" />}
          </g>
          {!khongChoi && <ChoiDot x={hx + 2} y={hy - 26} r={r} s={0.56} cong={quet ? n.goc * -24 : 0} />}
          {tay(`M30 -200 Q44 -150 ${hx - 6} ${hy + 8}`, 1)}
          <circle cx={hx} cy={hy + 6} r={11.5} fill={C("#E6C4A2")} stroke={LN} strokeWidth={3} />
        </g>
      </g>
    </g>
  );
};

/** bụi hất lên theo nhát chổi; gốc = đầu chổi chạm đất, huong = 1 sang phải */
export const BuiQuet: React.FC<{ x: number; y: number; s?: number; huong?: number; c?: string }> = ({ x, y, s = 1, huong = 1, c = "#E9D8B0" }) => {
  const f = useCurrentFrame();
  const n = nhatChoi(f);
  const t = n.day ? n.t * 0.4 : 0.4 + n.t * 0.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * huong} ${s})`} opacity={Math.sin(Math.min(1, t * 1.1) * Math.PI) * 0.75}>
      {Array.from({ length: 11 }).map((_, i) => <circle key={i} cx={20 + t * (70 + i * 13)} cy={-Math.sin(t * Math.PI) * (12 + ((i * 37) % 46)) - (i % 3) * 5} r={4 + (i % 4) * 2.4} fill={c} />)}
    </g>
  );
};

/* ---------- CHIẾC GIƯỜNG: giường đôi gỗ chạm, chăn con công đỏ. Gốc = giữa chân giường trước, rộng 740. cu = giường gỗ mộc của nhà chị Nhung ---------- */
const ChanCong: React.FC<{ id: string }> = ({ id }) => (
  <pattern id={id} width={180} height={150} patternUnits="userSpaceOnUse">
    <rect width={180} height={150} fill="#B3202C" />
    <g fill="none" strokeLinecap="round">
      {[-60, -36, -12, 12, 36, 60].map((a) => <g key={a} transform={`translate(62 104) rotate(${a})`}><path d="M0 0 V-58" stroke="#2E8A6A" strokeWidth={4} /><ellipse cy={-64} rx={9} ry={12} fill="#3FB08A" stroke="none" /><circle cy={-65} r={5} fill="#F3C23A" stroke="none" /><circle cy={-65} r={2.4} fill="#1E3E8A" stroke="none" /></g>)}
      <path d="M62 112 Q54 92 66 78 Q74 70 70 62" stroke="#2456A8" strokeWidth={11} /><circle cx={70} cy={60} r={7} fill="#2456A8" stroke="none" /><path d="M77 60 l7 2" stroke="#F3C23A" strokeWidth={4} />
    </g>
    {[[146, 40], [150, 116]].map(([a, b]) => <g key={b} transform={`translate(${a} ${b})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-12} rx={9} ry={12} fill="#F48AA8" transform={`rotate(${r})`} />)}<circle r={6} fill="#F8D648" /></g>)}
  </pattern>
);
export const Giuong: React.FC<{ x: number; y: number; s?: number; cu?: boolean; id?: string; trum?: boolean; nghieng?: number; children?: React.ReactNode; bong?: boolean }> = ({ x, y, s = 1, cu, id = "g", trum, nghieng = 0, children, bong = true }) => {
  const f = useCurrentFrame();
  const run = Math.sin(f / 1.6) * 3;
  const go = cu ? "#B98A52" : "#7A3B22", go2 = cu ? "#D8AE74" : "#A2552F";
  const w = cu ? 300 : 370;
  const chan = cu ? "#7FB2C8" : `url(#${id}c)`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${nghieng})`}>
      <defs><ChanCong id={`${id}c`} /></defs>
      {bong && <ellipse cx={0} cy={4} rx={w + 30} ry={26} fill="#000" opacity={0.32} />}
      {/* đầu giường */}
      {cu ? (
        <g stroke={LINE} strokeWidth={4}><rect x={-w} y={-310} width={w * 2} height={190} rx={8} fill={go} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-w + 34 + i * 112} y={-286} width={84} height={140} rx={4} fill={go2} strokeWidth={3} />)}</g>
      ) : (
        <g stroke={LINE} strokeWidth={4.5} strokeLinejoin="round">
          <path d={`M${-w} -110 V-330 Q${-w} -372 -318 -366 Q-240 -352 -190 -404 Q-110 -470 0 -474 Q110 -470 190 -404 Q240 -352 318 -366 Q${w} -372 ${w} -330 V-110Z`} fill={go} />
          <path d="M-322 -120 V-318 Q-230 -316 -166 -372 Q-92 -426 0 -430 Q92 -426 166 -372 Q230 -316 322 -318 V-120Z" fill={go2} strokeWidth={3} />
          <g fill="#E3B457" strokeWidth={2.5}><circle cx={0} cy={-392} r={17} />{[-1, 1].map((k) => <path key={k} d={`M${k * 24} -392 q${k * 34} -22 ${k * 64} 8 q${k * -26} 4 ${k * -36} 20 q${k * -10} -20 ${k * -28} -28Z`} />)}</g>
          {[-1, 1].map((k) => <g key={k}><rect x={k * (w - 14) - 17} y={-392} width={34} height={392} rx={6} fill={go} /><circle cx={k * (w - 14)} cy={-404} r={22} fill="#E3B457" /></g>)}
        </g>
      )}
      {/* gối, nệm */}
      {[-1, 1].map((k) => <path key={k} d={`M${k * 160 - 112} -184 Q${k * 160 - 122} -262 ${k * 160 - 84} -262 H${k * 160 + 84} Q${k * 160 + 122} -262 ${k * 160 + 112} -184Z`} fill={cu ? "#F6F1E4" : "#F9D7DF"} stroke={LINE} strokeWidth={4} />)}
      <rect x={-w + 12} y={-200} width={(w - 12) * 2} height={86} rx={16} fill="#F4EEDF" stroke={LINE} strokeWidth={4} />
      {children}
      {trum && (
        // người đàn bà trùm chăn kín, run, chỉ hở chỏm tóc và hai con mắt
        <g transform={`translate(${152 + run * 0.6} 0)`}>
          <path d="M-128 -150 Q-128 -396 0 -404 Q128 -396 128 -150Z" fill={chan} stroke={LINE} strokeWidth={4.5} />
          <path d="M-40 -376 Q-30 -420 2 -418 Q36 -420 42 -376 Q0 -394 -40 -376Z" fill={LOAN.hairColor} stroke={LINE} strokeWidth={3.5} />
          <path d="M-66 -318 Q0 -354 66 -318 Q62 -270 0 -268 Q-62 -270 -66 -318Z" fill="#3A1016" stroke={LINE} strokeWidth={3.5} />
          {[-26, 26].map((a) => <g key={a}><ellipse cx={a} cy={-306} rx={17} ry={19} fill="#FFF" stroke={LINE} strokeWidth={3} /><circle cx={a - 4} cy={-304} r={6} fill={LINE} /></g>)}
          <path d="M-80 -200 Q-60 -240 -76 -290 M84 -190 Q64 -240 78 -290" stroke="#7A1420" strokeWidth={4} fill="none" />
        </g>
      )}
      {/* chăn phủ trước */}
      <path d={`M${-w + 4} -194 Q${-w * 0.6} -226 ${-w * 0.25} -206 Q0 -190 ${w * 0.3} -210 Q${w * 0.7} -228 ${w - 4} -194 L${w + 2} -96 Q${w * 0.6} -78 ${w * 0.3} -94 Q0 -110 ${-w * 0.35} -92 Q${-w * 0.7} -76 ${-w - 2} -96Z`} fill={chan} stroke={LINE} strokeWidth={4.5} strokeLinejoin="round" />
      {cu && Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${-w + 50 + i * 64} ${-150 + (i % 2) * 24})`}><circle r={9} fill="#FFF" /><circle r={4} fill="#F3C23A" /></g>)}
      <path d={`M${-w * 0.5} -200 Q${-w * 0.46} -140 ${-w * 0.52} -92 M${w * 0.42} -206 Q${w * 0.38} -150 ${w * 0.44} -96`} stroke="#000" strokeWidth={4} fill="none" opacity={0.25} />
      {/* thành giường, chân */}
      {[-1, 1].map((k) => <path key={k} d={`M${k * (w - 40) - 26} -40 L${k * (w - 40) - 18} 0 H${k * (w - 40) + 18} L${k * (w - 40) + 26} -40Z`} fill={go} stroke={LINE} strokeWidth={4} />)}
      <rect x={-w} y={-92} width={w * 2} height={58} rx={8} fill={go} stroke={LINE} strokeWidth={4.5} />
      {!cu && <g fill="none" stroke="#E3B457" strokeWidth={4}>{[-240, -120, 0, 120, 240].map((a) => <path key={a} d={`M${a - 34} -62 q17 -20 34 0 q17 20 34 0`} />)}</g>}
    </g>
  );
};
/** giường có hai vợ chồng thầy ngồi ôm nhau */
export const GiuongHai: React.FC<{ x: number; y: number; s?: number; id?: string; e?: Expression; nghieng?: number; bong?: boolean; mo?: boolean }> = ({ x, y, s = 1, id, e = "surprised", nghieng, bong, mo }) => (
  <Giuong x={x} y={y} s={s} id={id} nghieng={nghieng} bong={bong}>
    <Nguoi l={{ ...LOAN_NGU, tham: !mo }} x={62} y={-120} size={460} e={e} p="sit" seed={3} />
    <Nguoi l={{ ...DOAN_NGU, tham: !mo }} x={-62} y={-124} size={470} e={e} p={mo ? "sit" : "sit"} seed={1} />
  </Giuong>
);

/* ---------- đồ của vợ chồng thầy ---------- */
/** bộ bàn ghế gỗ lim chạm: trường kỷ, bàn, hai ghế. Gốc = giữa chân trước, rộng ~760 */
export const BoGoLim: React.FC<{ x: number; y: number; s?: number; am?: boolean }> = ({ x, y, s = 1, am = true }) => {
  const g = "#6E3018", g2 = "#97491F", v = "#DDA94A";
  const ghe = (k: number) => (
    <g transform={`translate(${k * 300} 6) scale(${k} 1)`} stroke={LINE} strokeWidth={4} strokeLinejoin="round">
      <path d="M36 -250 Q60 -282 96 -262 L92 0 H70 L66 -110 H-34 L-40 0 H-62 L-58 -140 H62Z" fill={g} />
      <path d="M-58 -140 H66 V-108 H-58Z" fill={g2} /><path d="M-50 -140 V-196 Q-10 -210 30 -190" fill="none" stroke={LINE} strokeWidth={16} /><path d="M-50 -140 V-196 Q-10 -210 30 -190" fill="none" stroke={g2} strokeWidth={9} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={8} rx={400} ry={26} fill="#000" opacity={0.28} />
      <g stroke={LINE} strokeWidth={4} strokeLinejoin="round">
        <path d="M-250 -60 V-330 Q-250 -372 -206 -366 Q-120 -356 -84 -392 Q0 -440 84 -392 Q120 -356 206 -366 Q250 -372 250 -330 V-60Z" fill={g} />
        <path d="M-218 -190 V-328 Q-110 -326 -66 -362 Q0 -398 66 -362 Q110 -326 218 -328 V-190Z" fill={g2} />
        <circle cx={0} cy={-304} r={46} fill="#E9D9BE" /><path d="M-30 -290 q14 -30 26 -8 q12 -34 34 6" fill="none" stroke="#7A6A5A" strokeWidth={4} />
        {[-1, 1].map((k) => <path key={k} d={`M${k * 74} -262 q${k * 50} -50 ${k * 112} -14 q${k * -40} 8 ${k * -60} 34 q${k * -20} -26 ${k * -52} -20Z`} fill={v} strokeWidth={2.5} />)}
        <rect x={-262} y={-190} width={524} height={40} rx={8} fill={g2} />
      </g>
      {ghe(-1)}{ghe(1)}
      <g stroke={LINE} strokeWidth={4}>
        <path d="M-150 -116 H150 L138 -84 H-138Z" fill={g2} /><path d="M-128 -84 L-140 4 H-112 L-100 -84Z M128 -84 L140 4 H112 L100 -84Z" fill={g} /><path d="M-100 -84 Q0 -50 100 -84Z" fill={g} />
        {am && <g><path d="M-28 -120 Q-34 -160 0 -162 Q34 -160 28 -120Z" fill="#F4EFE2" /><path d="M28 -146 l22 -12" strokeWidth={8} /><circle cy={-168} r={6} fill="#F4EFE2" />{[-84, 74].map((a) => <path key={a} d={`M${a - 14} -138 h28 l-5 20 h-18z`} fill="#F4EFE2" />)}</g>}
      </g>
    </g>
  );
};
export const TiVi: React.FC<{ x: number; y: number; s?: number; r?: number; ke?: boolean }> = ({ x, y, s = 1, r = 0, ke }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`} stroke={LINE} strokeWidth={4}>
    <path d="M-30 0 L-12 -24 H12 L30 0Z" fill="#33333B" /><rect x={-150} y={-204} width={300} height={182} rx={8} fill="#1C1C24" /><rect x={-138} y={-192} width={276} height={156} fill="#2E4A66" strokeWidth={2} />
    <path d="M-138 -80 L-40 -192 H0 L-100 -36 H-138Z" fill="#FFF" opacity={0.13} stroke="none" />{ke && <rect x={-190} y={0} width={380} height={44} rx={5} fill="#7A3B22" />}
  </g>
);

/* ---------- giày dép (nhìn từ trên xuống, mũi quay xuống dưới khung = ra đường). Gốc = giữa đôi ---------- */
export const DoiGiay: React.FC<{ x: number; y: number; s?: number; k: "da" | "caoGot" | "theThao" | "le" | "boot" | "sapo" }> = ({ x, y, s = 1, k }) => {
  const mot = (i: number) => {
    const t = `translate(${i * 37} 0) scale(${i} 1)`;
    const S = { stroke: LINE, strokeWidth: 3.5, strokeLinejoin: "round" as const };
    if (k === "da") return <g key={i} transform={t} {...S}><path d="M-22 -62 Q0 -78 22 -60 Q28 -10 24 34 Q20 66 0 68 Q-22 64 -25 32 Q-30 -12 -22 -62Z" fill="#3A2016" /><path d="M-13 -54 Q0 -62 13 -54 L12 -14 Q0 -6 -12 -14Z" fill="#150C0A" /><path d="M-20 26 Q0 14 20 26" fill="none" stroke="#8A5A40" /><path d="M-10 48 Q0 58 12 46" fill="none" stroke="#A87A5A" strokeWidth={4} /></g>;
    if (k === "caoGot") return <g key={i} transform={t} {...S}><path d="M-17 -60 Q0 -74 17 -60 Q20 -20 20 14 Q12 52 2 72 Q-12 52 -20 14 Q-20 -20 -17 -60Z" fill="#D0203A" /><path d="M-11 -52 Q0 -60 11 -52 Q14 -14 10 14 Q0 26 -11 14 Q-14 -14 -11 -52Z" fill="#F3C9A8" /><circle cy={34} r={5} fill="#F6D668" strokeWidth={2} /></g>;
    if (k === "theThao") return <g key={i} transform={t} {...S}><path d="M-23 -60 Q0 -76 23 -60 Q30 -8 26 38 Q16 68 -2 68 Q-24 62 -27 32 Q-31 -12 -23 -60Z" fill="#F2F4F6" /><path d="M-13 -54 Q0 -62 13 -54 L11 -20 H-11Z" fill="#4A78C8" />{[-12, 0, 12].map((a) => <path key={a} d={`M-12 ${a} H12`} stroke="#4A78C8" strokeWidth={5} />)}<path d="M-25 20 Q-10 44 -20 52 M25 20 Q12 44 20 52" fill="none" stroke="#4A78C8" strokeWidth={5} /></g>;
    if (k === "le") return <g key={i} transform={t} {...S}><path d="M-22 -60 Q0 -76 22 -60 Q22 -10 27 32 Q20 66 0 66 Q-22 64 -27 32 Q-22 -10 -22 -60Z" fill="#F2A0BE" /><path d="M-29 0 Q0 -22 29 0 L27 42 Q0 24 -27 42Z" fill="#E86A98" /><circle cy={18} r={9} fill="#FFF3B0" strokeWidth={2} /></g>;
    if (k === "boot") return <g key={i} transform={t} {...S}><path d="M-25 -84 H25 L26 30 Q20 68 0 70 Q-22 66 -27 30Z" fill="#6A4A34" /><ellipse cy={-82} rx={25} ry={13} fill="#1E1512" /><path d="M-20 -40 L20 -28 M20 -40 L-20 -28 M-20 -16 L20 -4 M20 -16 L-20 -4" stroke="#E8D8B0" /></g>;
    return <g key={i} transform={t} {...S}><path d="M-21 -60 Q0 -74 21 -60 Q20 -10 25 32 Q18 64 0 64 Q-20 62 -25 32 Q-20 -10 -21 -60Z" fill="#4E8A74" /><path d="M0 34 L-19 -4 M0 34 L19 -4" stroke="#F4F1EA" strokeWidth={8} /></g>;
  };
  return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={10} rx={78} ry={70} fill="#000" opacity={0.18} />{[-1, 1].map(mot)}</g>;
};

/** ảnh thờ bà nội; gốc = giữa mép dưới khung */
export const AnhBa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-58} y={-150} width={116} height={148} rx={4} fill="#5A3018" stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-46} y={-138} width={92} height={124} fill="#C9DDE2" stroke={LINE} strokeWidth={2.5} />
    <path d="M-42 -14 Q-40 -56 4 -58 Q42 -54 44 -14Z" fill="#7B4B2C" stroke={LINE} strokeWidth={2.5} />
    <circle cx={4} cy={-84} r={26} fill="#E6C4A2" stroke={LINE} strokeWidth={2.5} /><circle cx={-16} cy={-112} r={8} fill="#DAD6D0" stroke={LINE} strokeWidth={2} />
    <path d="M-22 -80 Q-26 -114 4 -114 Q32 -114 30 -84 Q18 -100 4 -98 Q-12 -98 -22 -80Z" fill="#E9E6E0" stroke={LINE} strokeWidth={2} />
    <path d="M-7 -84 q4 -5 9 0 M8 -84 q4 -5 9 0 M0 -70 q5 5 11 -1" stroke={LINE} strokeWidth={2.4} fill="none" strokeLinecap="round" />
  </g>
);
/* giấy mua nhà: khổ dọc, tên nhà, dòng chữ, con dấu */
export const GiayNha: React.FC<{ x: number; y: number; r?: number; s?: number; ten: string; gia: string; ngay: string; o?: number }> = ({ x, y, r = 0, s = 1, ten, gia, ngay, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-146} y={-196} width={300} height={400} fill="#000" opacity={0.25} />
    <rect x={-152} y={-204} width={304} height={404} rx={4} fill="#FBF6E6" stroke={LINE} strokeWidth={4} />
    <text y={-152} textAnchor="middle" fontSize={27} fontWeight={900} fontFamily={FF} fill="#26202C">GIẤY BÁN NHÀ</text>
    <path d="M-100 -132 H100" stroke="#26202C" strokeWidth={2.5} />
    <text x={0} y={-90} textAnchor="middle" fontSize={25} fontWeight={800} fontFamily={FF} fill="#7A1E1E">{ten}</text>
    {[0, 1, 2].map((i) => <path key={i} d={`M-120 ${-58 + i * 25} H${[118, 96, 112][i]}`} stroke="#A49C90" strokeWidth={5} strokeLinecap="round" />)}
    <text y={44} textAnchor="middle" fontSize={26} fontWeight={800} fontFamily={FF} fill="#26202C">{gia}</text>
    <rect x={-110} y={62} width={220} height={42} rx={8} fill="#FFE38A" /><text y={92} textAnchor="middle" fontSize={25} fontWeight={800} fontFamily={FF} fill="#B3202C">{ngay}</text>
    <path d="M-110 154 q14 -30 26 -4 q10 22 24 -14 q8 18 34 4" stroke="#2A4EA8" strokeWidth={4.5} fill="none" strokeLinecap="round" />
    <circle cx={78} cy={148} r={33} fill="none" stroke="#C8322A" strokeWidth={5} /><path d="M78 128 l6 13 14 1 -11 9 4 14 -13 -8 -13 8 4 -14 -11 -9 14 -1Z" fill="#C8322A" />
  </g>
);
export { CHU_KY, ChoiDot, nhatChoi };
