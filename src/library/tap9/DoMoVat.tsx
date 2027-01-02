import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { FONT } from "../Overlays";
import { Character, type CharacterLook } from "../Character";

/* Đồ vật, người vẽ sẵn dùng chung của tập `ban-do-trong-mo` (C103): vòng đồng, gương đồng, hũ sành (ba món, chỉ vẽ ở đây, cảnh nào cũng gọi lại),
 * gốc gạo cháy, cụ tổ áo the khăn xếp, gia phả bọc vải đỏ, bàn tay. Bối cảnh ở DoMoNgoai / DoMoTrong / DoMoCan, đăng ký ở DoMoCanh. */
export const LN = "#2B2233";
export const S = { stroke: LN, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const DA_BAN = "#E2B48E", AO_BAN = "#6F7D4C", DA_NHU = "#F3D7BE", AO_NHU = "#C9657A", AO_ME = "#66788A", DA_ME = "#E2B48E", AO_TAM = "#4A4552", DA_TAM = "#C89470";

export const Chu: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number; o?: number }> = ({ x, y, s, c = LN, children, w = 800, o = 1 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} opacity={o}>{children}</text>
);
export const Toi: React.FC<{ o?: number; c?: string }> = ({ o = 0.5, c = "#0B0A1A" }) => <rect x={-120} y={-120} width={W + 240} height={H + 240} fill={c} opacity={o} />;
/** quầng sáng mềm (radialGradient, id theo tọa độ) */
export const Quang: React.FC<{ x: number; y: number; r: number; c?: string; o?: number }> = ({ x, y, r, c = "#FFC56A", o = 0.4 }) => {
  const id = `doMoQ-${Math.round(x)}-${Math.round(y)}-${Math.round(r)}-${c.slice(1)}`;
  return <g><defs><radialGradient id={id}><stop offset="0%" stopColor={c} stopOpacity={o} /><stop offset="55%" stopColor={c} stopOpacity={o * 0.4} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>;
};
export const Suong: React.FC<{ y: number; k?: number; o?: number; c?: string }> = ({ y, k = 0, o = 0.3, c = "#B9C4DA" }) => {
  const f = useCurrentFrame();
  return <ellipse cx={540 + Math.sin(f / 80 + k * 2) * 150 + (k % 2 ? 240 : -220)} cy={y} rx={520} ry={44} fill={c} opacity={o} />;
};

/* ---------- BA MÓN TRONG MỘ (cùng một hình suốt tập) ---------- */
/** Vòng đồng xanh gỉ, bốn núm nhỏ; tâm (0,0), bán kính ngoài 66 ở s=1. det = nhìn nghiêng */
export const VongDong: React.FC<{ x?: number; y?: number; s?: number; r?: number; det?: number }> = ({ x = 0, y = 0, s = 1, r = 0, det = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * det})`}>
    <circle r={58} fill="none" stroke={LN} strokeWidth={25} />
    <circle r={58} fill="none" stroke="#6C8F72" strokeWidth={17} />
    <path d="M-52 -26 A58 58 0 0 1 22 -54" stroke="#A9C6A2" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M50 30 A58 58 0 0 1 -8 57" stroke="#A8783A" strokeWidth={9} fill="none" strokeLinecap="round" />
    {[45, 135, 225, 315].map((a) => <circle key={a} cx={58 * Math.cos((a * Math.PI) / 180)} cy={58 * Math.sin((a * Math.PI) / 180)} r={14} fill="#83A67F" stroke={LN} strokeWidth={4} />)}
  </g>
);
/** Gương đồng cổ (mặt lưng): tròn, hai vành, tám cánh hoa, núm giữa; bán kính 80 ở s=1 */
export const GuongDong: React.FC<{ x?: number; y?: number; s?: number; r?: number; det?: number }> = ({ x = 0, y = 0, s = 1, r = 0, det = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * det})`}>
    <circle r={80} fill="#8A7A44" stroke={LN} strokeWidth={5} />
    <circle r={66} fill="#6C8F72" stroke="#4A6650" strokeWidth={4} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <ellipse key={a} cx={0} cy={-38} rx={11} ry={20} fill="#9DB88C" stroke="#4A6650" strokeWidth={3} transform={`rotate(${a})`} />)}
    <circle r={17} fill="#A8783A" stroke={LN} strokeWidth={4} />
    <path d="M-70 -22 A74 74 0 0 1 -18 -71" stroke="#D9C98A" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M40 50 q14 -4 20 -18" stroke="#3E7A66" strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);
/** Hũ sành nhỏ: hai tai, men nâu chảy; đáy (0,0), cao 170 ở s=1 */
export const HuSanh: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S}>
    <path d="M-46 0 Q-92 -56 -70 -108 Q-58 -132 -36 -138 L-40 -160 H40 L36 -138 Q58 -132 70 -108 Q92 -56 46 0Z" fill="#9A6A44" />
    <path d="M-72 -100 Q-58 -130 -36 -138 H36 Q58 -130 72 -100 Q58 -78 44 -92 Q30 -62 12 -86 Q-8 -52 -26 -88 Q-46 -70 -72 -100Z" fill="#5E3B26" strokeWidth={3} />
    <ellipse cy={-160} rx={40} ry={11} fill="#3A2418" />
    <path d="M-66 -118 q-20 4 -14 26 M66 -118 q20 4 14 26" fill="none" strokeWidth={7} />
    <path d="M-52 -40 q-8 -18 -6 -34" stroke="#D9AE82" strokeWidth={7} fill="none" />
  </g>
);

/* ---------- gương soi treo tường (đồ mới mua), hũ gạo, gia phả ---------- */
/** Gương soi khung đỏ, dây treo; tâm mặt gương (0,0), cao 210 ở s=1. day = vẽ dây lên đinh ở (0,-170) */
export const GuongSoi: React.FC<{ x?: number; y?: number; s?: number; r?: number; day?: boolean }> = ({ x = 0, y = 0, s = 1, r = 0, day = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S} strokeWidth={4}>
    {day && <g><path d="M-46 -104 L0 -168 L46 -104" fill="none" stroke="#E8DCC0" strokeWidth={4} /><circle cy={-170} r={7} fill="#5A5A60" /></g>}
    <rect x={-76} y={-108} width={152} height={216} rx={18} fill="#C8402E" />
    <rect x={-60} y={-92} width={120} height={184} rx={8} fill="#C9DDE2" />
    <path d="M-44 -30 L10 -86 M-44 10 L46 -82" stroke="#F4FBFC" strokeWidth={7} />
  </g>
);
/** Cuốn gia phả bọc vải đỏ, đóng: tâm (0,0), rộng 200 cao 60 (nằm) ở s=1 */
export const GiaPha: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S} strokeWidth={4}>
    <rect x={-100} y={-30} width={200} height={60} rx={6} fill="#B02E28" />
    <path d="M-96 6 h192" stroke="#EADBB4" strokeWidth={10} />
    <path d="M-40 -30 v60 M44 -30 v60" stroke="#8A1E1E" strokeWidth={5} />
    <path d="M-88 -20 l16 8 M70 -22 l14 10 M-60 22 l10 -8" stroke="#D9675A" strokeWidth={3} />
  </g>
);

/* ---------- gốc gạo cháy ---------- */
/** Gốc gạo bị sét đánh: cụt ngọn, cháy đen, rễ bạnh; chân (0,0), cao ~360 ở s=1. xua = độ hiện của cây gạo ngày xưa (0..1), hoa đỏ */
export const GocGao: React.FC<{ x: number; y: number; s?: number; xua?: number; mau?: string }> = ({ x, y, s = 1, xua = 0, mau = "#2C2528" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {xua > 0 && (
      <g opacity={xua}>
        <path d="M-60 -260 Q-52 -560 -30 -900 H30 Q52 -560 60 -260Z" fill="#8E8474" stroke={LN} strokeWidth={5} />
        {[[-1, -470, 270], [1, -540, 290], [-1, -660, 240], [1, -740, 230], [-1, -840, 150], [1, -880, 130]].map(([k, yy, l], i) => (
          <g key={i}>{[LN, "#8E8474"].map((c, m) => <path key={m} d={`M${k * 20} ${yy} q${k * l * 0.6} -20 ${k * l} -90 M${k * l * 0.55} ${yy - 28} q${k * 40} -40 ${k * 50} -96`} stroke={c} strokeWidth={m ? 17 : 27} fill="none" strokeLinecap="round" />)}
            {[[0.3, 34], [0.5, -34], [0.72, 16], [0.86, -40], [1.02, 6], [0.74, -92]].map(([t, dy], j) => <g key={j} transform={`translate(${k * (20 + l * t)} ${yy - 18 - 74 * t * t + dy}) rotate(${j * 31 + i * 17}) scale(1.2)`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-14} rx={9} ry={16} fill="#D8402E" stroke="#8E1E1A" strokeWidth={2} transform={`rotate(${a})`} />)}<circle r={6} fill="#F2C14E" /></g>)}</g>
        ))}
      </g>
    )}
    <path d="M-150 6 Q-96 -14 -84 -90 Q-78 -190 -70 -270 L-92 -330 L-50 -300 L-34 -368 L-6 -306 L20 -350 L34 -290 L74 -322 L66 -250 Q74 -170 86 -84 Q98 -14 152 6 Q96 14 58 2 Q0 18 -60 2 Q-100 14 -150 6Z" fill={mau} {...S} />
    <path d="M70 -210 q60 -20 92 -76 l12 10 q-20 74 -96 104Z" fill={mau} {...S} strokeWidth={4} />
    <path d="M-46 -20 Q-40 -150 -44 -270 M-10 -14 Q0 -120 -8 -290 M34 -20 Q28 -140 36 -270" stroke="#574A4A" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M-24 -120 q20 -34 38 0 q4 50 -18 56 q-24 -8 -20 -56Z" fill="#120E12" />
    <path d="M60 -240 q8 60 14 130" stroke="#8A7466" strokeWidth={5} fill="none" opacity={0.7} />
  </g>
);

/* ---------- người vẽ sẵn trong nền ---------- */
type CP = React.ComponentProps<typeof Character>;
/** Người vẽ trong nền, chân ở (x,y), cao size; con = đồ vẽ đè lên, tọa độ 200x400 của nhân vật */
export const Ng: React.FC<{ look: CharacterLook; x: number; y: number; size: number; e?: CP["expression"]; p?: CP["pose"]; flip?: boolean; back?: boolean; mo?: number; con?: React.ReactNode; r?: number }> = ({ look, x, y, size, e = "neutral", p = "idle", flip, back, mo = 1, con, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={mo}>
    <svg x={-size / 4} y={-size} width={size / 2} height={size} viewBox="0 0 200 400" overflow="visible">
      <svg width={200} height={400} overflow="visible"><Character look={look} expression={e} pose={p} flip={flip} back={back} /></svg>
      {con}
    </svg>
  </g>
);
export const BAN: CharacterLook = { hair: "short", hairColor: "#1F1A24", shirt: AO_BAN, pants: "#4A4238", skin: DA_BAN };
export const BAN_NOI: CharacterLook = { ...BAN, tap: "cheThayMiengMo" };
export const ME: CharacterLook = { hair: "greyBun", hairColor: "#B9B4B0", shirt: AO_ME, pants: "#2F2A33", headwear: "moQua", hatColor: "#2B2733", skin: DA_ME, wrinkles: true };
export const NHU: CharacterLook = { hair: "braid", hairColor: "#1F1A24", shirt: AO_NHU, pants: "#3B3540", pattern: "hoa", patternColor: "#F4D9C8" };
/** hai bàn tay nắm hai bên một vật ở giữa (tọa độ nhân vật quỳ): đặt đè lên vật */
export const HaiTayOm: React.FC<{ y?: number; r?: number; da?: string }> = ({ y = 268, r = 34, da = DA_BAN }) => (
  <g>{[-1, 1].map((k) => <g key={k} transform={`translate(${100 + k * r} ${y})`}><ellipse rx={10} ry={13} fill={da} stroke={LN} strokeWidth={2.5} /><path d={`M${-k * 9} -5 h${-k * 7} M${-k * 9} 2 h${-k * 7}`} stroke={LN} strokeWidth={2.2} strokeLinecap="round" /></g>)}</g>
);

/** CỤ TỔ: áo the đen, khăn xếp, ngồi xếp bằng, mặt hiền. Chỗ ngồi (0,0), cao ~250 ở s=1 (đầu cùng cỡ nhân vật size 400).
 *  dang: gat = gật một cái rồi ngẩng (khung 30–70) · lac = lắc đầu chậm · nhin = quay nhìn sang trái, xuống thấp */
export const CuTo: React.FC<{ x: number; y: number; s?: number; mo?: number; dang?: "gat" | "lac" | "nhin" | "nhinP" | ""; khuat?: boolean }> = ({ x, y, s = 1, mo = 1, dang = "", khuat }) => {
  const f = useCurrentFrame();
  const g = dang === "gat" ? Math.sin(Math.min(1, Math.max(0, (f - 26) / 46)) * Math.PI) : 0;
  const l = dang === "lac" ? Math.sin(f / 13) * Math.min(1, f / 12) : dang === "nhin" || dang === "nhinP" ? (dang === "nhin" ? -1 : 1) * Math.min(1, f / 30) * 0.9 : 0;
  const cui = dang.startsWith("nhin") ? Math.min(1, f / 30) * 5 : g * 15;
  const X = l * 11;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={mo} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={112} ry={14} fill="#0A0A18" opacity={0.35} />
      <path d="M-44 -122 Q-104 -84 -104 -26 Q-106 2 -60 4 H60 Q106 2 104 -26 Q104 -84 44 -122Z" fill="#23263C" stroke={LN} strokeWidth={4} />
      <path d="M-98 -16 Q-40 -44 6 -18 Q46 -44 98 -16 Q92 6 58 4 H-58 Q-92 6 -98 -16Z" fill="#ECE6D6" stroke={LN} strokeWidth={3.5} />
      <path d="M-42 -124 Q0 -134 42 -124 L52 -34 Q0 -14 -52 -34Z" fill="#2D3150" stroke={LN} strokeWidth={4} />
      <path d="M-16 -130 L0 -104 L16 -130" fill="#F4F0E4" stroke={LN} strokeWidth={3} />
      <path d="M0 -104 Q22 -92 30 -40" stroke="#5A6088" strokeWidth={2.5} fill="none" />
      {[-86, -62].map((yy, i) => <circle key={yy} cx={18 + i * 6} cy={yy} r={3} fill="#C9A25A" />)}
      <path d="M-40 -116 Q-70 -70 -30 -40 M40 -116 Q70 -70 30 -40" stroke={LN} strokeWidth={24} fill="none" /><path d="M-40 -116 Q-70 -70 -30 -40 M40 -116 Q70 -70 30 -40" stroke="#2D3150" strokeWidth={17} fill="none" />
      <ellipse cx={-12} cy={-36} rx={18} ry={11} fill="#E8CDB0" stroke={LN} strokeWidth={3} /><ellipse cx={12} cy={-33} rx={18} ry={11} fill="#E8CDB0" stroke={LN} strokeWidth={3} />
      <g transform={`translate(0 ${cui}) rotate(${l * 2.4} 0 -130)`}>
        <rect x={-9} y={-146} width={18} height={20} fill="#E8CDB0" stroke={LN} strokeWidth={3} />
        <circle cy={-184} r={50} fill="#E8CDB0" stroke={LN} strokeWidth={4} />
        {!khuat && (
          <g transform={`translate(${X} ${cui * 0.5})`}>
            <path d="M-28 -190 q8 7 16 0 M12 -190 q8 7 16 0" stroke={LN} strokeWidth={3.6} fill="none" />
            <path d="M-32 -204 q12 -7 22 -1 M10 -205 q12 -6 22 1" stroke="#EDEAE4" strokeWidth={6} fill="none" />
            <path d="M-3 -180 q5 5 8 1" stroke="#A67E5E" strokeWidth={2.6} fill="none" />
            <path d="M-12 -163 Q0 -153 12 -163" stroke={LN} strokeWidth={3.2} fill="none" />
            <path d="M-36 -178 q3 8 0 14 M36 -178 q-3 8 0 14" stroke="#B98F6E" strokeWidth={2.4} fill="none" />
            <path d="M-13 -169 q6 -5 13 -1 q7 -4 13 1" stroke="#EDEAE4" strokeWidth={4.5} fill="none" />
            <path d="M-8 -146 Q-6 -116 0 -108 Q6 -116 8 -146" fill="#EDEAE4" stroke="#8E8A88" strokeWidth={2} />
          </g>
        )}
        <path d="M-52 -196 Q-50 -240 0 -242 Q50 -240 52 -196 Q0 -226 -52 -196Z" fill="#1E1B2C" stroke={LN} strokeWidth={4} />
        <path d="M-47 -208 Q0 -238 47 -208 M-42 -219 Q0 -246 42 -219" stroke="#4A4766" strokeWidth={3.4} fill="none" />
      </g>
    </g>
  );
};

/** Bàn tay + ống tay: gốc = cổ tay, cánh tay kéo xuống; rot quanh cổ tay; ngua = ngửa lòng bàn tay; nhan: "vet" = vệt trắng chỗ đeo nhẫn, "co" = có nhẫn */
export const Tay: React.FC<{ x: number; y: number; ao: string; da: string; rot?: number; dai?: number; s?: number; ngua?: boolean; lat?: boolean; nhan?: "vet" | "co"; chi?: boolean }> = ({ x, y, ao, da, rot = 0, dai = 900, s = 1, ngua, lat, nhan, chi }) => {
  // bốn ngón: út, áp út, giữa, trỏ (từ trái sang), ngón cái bên phải
  const ngon: [number, number, number, number][] = [[-57, -96, 104, -10], [-20, -122, 132, -3], [19, -128, 138, 3], [56, -110, 120, 9]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${lat ? -s : s} ${s})`} {...S}>
      <path d={`M-66 70 L-104 ${dai} H104 L66 70Z`} fill={ao} />
      <path d="M-40 84 V20 H40 V84Z" fill={da} />
      <rect x={-78} y={66} width={156} height={44} rx={18} fill={ao} />
      {ngon.map(([nx, ny, l, r], i) => chi && i < 3
        ? <rect key={i} x={nx - 17} y={-88} width={34} height={64} rx={17} fill={da} transform={`rotate(${r} ${nx} -40)`} />
        : <g key={i} transform={`rotate(${r} ${nx} -30)`}><rect x={nx - 17} y={ny - 50} width={34} height={l + 40} rx={17} fill={da} />{!ngua && <rect x={nx - 9} y={ny - 44} width={18} height={22} rx={8} fill="#F8E6DA" strokeWidth={2.5} />}{ngua && <path d={`M${nx - 10} ${ny + 6} h20`} stroke="#B98560" strokeWidth={3} />}
          {i === 1 && nhan === "vet" && <rect x={nx - 15} y={-72} width={30} height={20} rx={4} fill="#FFF8EE" stroke="#D9A98A" strokeWidth={2.5} />}
          {i === 1 && nhan === "co" && <rect x={nx - 20} y={-70} width={40} height={16} rx={7} fill="#F2C14E" strokeWidth={3.5} />}</g>)}
      <path d="M-76 -34 Q-84 30 -46 58 H46 Q82 30 78 -30 Q40 -52 0 -48 Q-42 -52 -76 -34Z" fill={da} />
      <path d="M-68 -34 Q-40 -46 0 -43 Q40 -46 70 -32" stroke={da} strokeWidth={9} fill="none" />
      <path d="M52 40 Q104 28 128 -40 Q132 -68 112 -68 Q98 -66 92 -40 Q84 -14 62 -10" fill={da} />
      {ngua && <path d="M-50 -8 Q-10 14 40 -18 M-46 18 Q0 34 30 10" stroke="#B98560" strokeWidth={3.5} fill="none" />}
    </g>
  );
};
