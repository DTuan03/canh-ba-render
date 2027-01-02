import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "../Character";
import { clamp, FONT, Quang, r01, useHas, useUid as uid0 } from "../SceneryVotVong";
import { Bui, Chu, Khoi, Tay } from "./DongXuChung";

/* Tập "Ghế mười bảy" (22/12/2026): đồ dùng chung của các file GheBay*.tsx. Nhà xe, biển số, điện thầy Lộc là dựng. */
export { Bui, Chu, clamp, FONT, H, interpolate, Khoi, LINE, Quang, r01, Tay, useCurrentFrame, useHas, W };
export const useUid = () => `gheBay-${uid0()}-`;

/* ---------- dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-ghe-muoi-bay.py) ---------- */
const Q = "#2F2A33";
export const GB: Record<string, CharacterLook> = {
  dung: { hair: "short", hairColor: "#1E1A20", skin: "#D6A47C", shirt: "#3F7486", pants: "#2B2D38", stubble: "#4A3A34", tap: "gheBayAoLai", prop: "none" },
  dungTre: { hair: "short", hairColor: "#17131A", skin: "#DDAE86", shirt: "#B8503A", pants: "#2B2D38", tap: "gheBayAoGio", prop: "none" },
  me: { hair: "greyBun", hairColor: "#DAD6D0", skin: "#E2B892", shirt: "#4A6A8E", pants: "#2A2830", wrinkles: true, tap: "gheBayAoBong gheBayKhanLen", prop: "none" },
  loc: { hair: "short", hairColor: "#141014", skin: "#EBC09A", shirt: "#F2B92C", robe: "#F2B92C", pants: "#F2B92C", belt: "#C8281E", build: "stout", hauDong: true, tap: "gheBayKhanLoc gheBayRia", prop: "none" },
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", wrinkles: true, headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", prop: "none" },
  toi: { hair: "short", hairColor: "#1F1A24", shirt: "#5E7A6A", pants: "#3A3632", glasses: true, prop: "none" },
  g3: { hair: "bun", hairColor: "#3A3036", shirt: "#D8738E", pants: Q, tap: "gheBayHoaAo" },
  g8: { hair: "short", hairColor: "#4A4246", shirt: "#4E9A78", pants: Q, skin: "#E0B48E", wrinkles: true, tap: "gheBayHoaAo" },
  k1: { hair: "greyBun", hairColor: "#C9C6C2", shirt: "#8A6AA8", pants: Q, wrinkles: true, tap: "gheBayHoaAo" },
  k2: { hair: "bun", hairColor: "#241E24", shirt: "#E0A03E", pants: Q, skin: "#E8C09A" },
  k3: { hair: "short", hairColor: "#8A8684", shirt: "#7A8AA0", pants: Q, skin: "#CE9A70", wrinkles: true },
  k4: { hair: "bun", hairColor: "#5A5256", shirt: "#C8503E", pants: Q, build: "stout", tap: "gheBayHoaAo" },
  k5: { hair: "greyBun", hairColor: "#ECE8E0", shirt: "#5E8A9A", pants: Q, wrinkles: true, headwear: "moQua", hatColor: "#4A3A44" },
  k6: { hair: "long", hairColor: "#2A2024", shirt: "#8FB86A", pants: Q },
  dang: { hair: "bun", hairColor: "#1F1A24", shirt: "#8A3AA0", robe: "#8A3AA0", pants: "#F0EADC", headwear: "khanVan", hatColor: "#C83A8A", trim: "#FFD84A" },
};
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; them?: Partial<CharacterLook>; talk?: boolean }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, them, talk }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" style={loc ? { filter: loc } : undefined}><Character look={{ ...GB[who], ...(back ? { headwear: undefined } : {}), ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg>
);

export const Doc: React.FC<{ id: string; a: string; b: string }> = ({ id, a, b }) => <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={a} /><stop offset="100%" stopColor={b} /></linearGradient>;
/** tối dần bốn góc */
export const Vien: React.FC<{ k?: number; c?: string }> = ({ k = 0.5, c = "#07060E" }) => { const id = useUid(); return <g><defs><radialGradient id={id} cx="50%" cy="48%" r="74%"><stop offset="45%" stopColor={c} stopOpacity={0} /><stop offset="100%" stopColor={c} stopOpacity={k} /></radialGradient></defs><rect x={-60} y={-60} width={W + 120} height={H + 120} fill={`url(#${id})`} /></g>; };
/** phủ đêm: nhân tối cả khung */
export const Dem: React.FC<{ c?: string; k?: number }> = ({ c = "#38406E", k = 0.86 }) => <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={c} opacity={k} style={{ mixBlendMode: "multiply" }} />;

/* ---------- máy ghi âm bằng bao diêm: gốc = tâm, 200 x 120 ---------- */
export const MayGhi: React.FC<{ x: number; y: number; r?: number; s?: number; so?: string | number; lung?: boolean; man?: string; tat?: boolean; quang?: number }> = ({ x, y, r = 0, s = 1, so, lung, man, tat, quang = 1 }) => {
  const f = useCurrentFrame(), bat = !tat && f % 26 < 16;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-94} y={-50} width={200} height={122} rx={14} fill="#000" opacity={0.3} />
      <rect x={-100} y={-60} width={200} height={120} rx={14} fill="#3A3F4C" stroke={LINE} strokeWidth={6} /><path d="M-90 -50 H88" stroke="#6A7284" strokeWidth={5} strokeLinecap="round" />
      {lung ? <g><rect x={-70} y={-44} width={140} height={88} fill="#F6EFD6" stroke={LINE} strokeWidth={4} transform="rotate(-2)" /><Chu x={0} y={31} s={86} b={900} a="middle" c="#B8201A">{so}</Chu></g> : (
        <g>
          {man ? <g><rect x={-82} y={-38} width={112} height={62} rx={5} fill="#A8D8B0" stroke={LINE} strokeWidth={4} /><Chu x={-26} y={-10} s={24} b={800} a="middle" c="#1E3A2A">{man.split("/")[0]}</Chu><Chu x={-26} y={16} s={20} b={800} a="middle" c="#1E3A2A">{man.split("/")[1]}</Chu></g>
            : <g>{Array.from({ length: 15 }).map((_, i) => <circle key={i} cx={-74 + (i % 5) * 15} cy={-26 + Math.floor(i / 5) * 15} r={4} fill="#14161C" />)}{so != null && <g><rect x={6} y={-6} width={70} height={52} fill="#F6EFD6" stroke={LINE} strokeWidth={3} transform="rotate(-3 40 20)" /><Chu x={41} y={36} s={44} b={900} a="middle" c="#B8201A">{so}</Chu></g>}</g>}
          {man && so != null && <g><rect x={42} y={0} width={52} height={44} fill="#F6EFD6" stroke={LINE} strokeWidth={3} /><Chu x={68} y={35} s={36} b={900} a="middle" c="#B8201A">{so}</Chu></g>}
          <path d="M-84 40 h30 M-44 40 h30" stroke="#14161C" strokeWidth={8} strokeLinecap="round" />
          <circle cx={68} cy={-34} r={11} fill={bat ? "#FF3A2A" : "#5A1A18"} stroke={LINE} strokeWidth={4} />{bat && <circle cx={65} cy={-37} r={3.5} fill="#FFD8C8" />}
        </g>
      )}
      {!lung && bat && quang > 0 && <Quang x={68} y={-34} r={150 * quang} c="#FF2A1A" k={1} />}
    </g>
  );
};

/* ---------- núi đá vôi Chi Lăng ---------- */
/** một ngọn: gốc ở chân, rộng w, cao h */
export const NuiDa: React.FC<{ x: number; y: number; w: number; h: number; i?: number; c?: [string, string, string] }> = ({ x, y, w, h, i = 1, c = ["#8E9CA4", "#6E7E88", "#5E8A56"] }) => {
  const p = [[-0.5, 0], [-0.47, -0.3 - r01(i) * 0.1], [-0.38, -0.5], [-0.33, -0.72 - r01(i, 2) * 0.08], [-0.17, -0.9], [-0.03, -1], [0.12, -0.93 + r01(i, 3) * 0.05], [0.2, -0.74], [0.33, -0.62], [0.38, -0.36], [0.48, -0.24], [0.5, 0]].map(([a, b]) => [x + a * w, y + b * h]);
  return (
    <g strokeLinejoin="round">
      <path d={`M${p.map((q) => q.join(" ")).join(" L")}Z`} fill={c[0]} stroke={LINE} strokeWidth={5} />
      <path d={`M${p[5].join(" ")} L${p[6].join(" ")} L${p[7].join(" ")} L${p[8].join(" ")} L${p[9].join(" ")} L${p[10].join(" ")} L${p[11].join(" ")} L${x + w * 0.12} ${y} L${x + w * 0.02} ${y - h * 0.4} L${x + w * 0.07} ${y - h * 0.7}Z`} fill={c[1]} />
      {[-0.3, -0.16, -0.04, 0.2, 0.32].map((a, k) => <path key={a} d={`M${x + a * w} ${y - h * (0.3 + r01(i, k + 4) * 0.36)} l${w * 0.02} ${h * 0.12} l${-w * 0.03} ${h * 0.09}`} stroke={LINE} strokeOpacity={0.45} strokeWidth={4} fill="none" />)}
      {[[-0.36, -0.52, 1], [-0.08, -0.97, 1.2], [0.22, -0.72, 0.9], [0.38, -0.36, 1], [-0.45, -0.24, 1.1], [0.04, -0.44, 0.8], [-0.22, -0.3, 0.9]].map(([a, b, s], k) => <path key={k} d={`M${x + a * w - 34 * s} ${y + b * h + 16} q${8 * s} ${-34 * s} ${26 * s} ${-22 * s} q${12 * s} ${-22 * s} ${28 * s} ${2 * s} q${20 * s} 0 ${16 * s} ${20 * s}Z`} fill={c[2]} stroke={LINE} strokeWidth={3} />)}
    </g>
  );
};
export const Cay: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#5C9450" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-10 0 L-6 -90 H8 L12 0Z" fill="#6A4A30" stroke={LINE} strokeWidth={4} /><path d="M-70 -80 Q-90 -130 -44 -146 Q-40 -200 10 -194 Q58 -200 62 -146 Q98 -120 66 -80 Q0 -60 -70 -80Z" fill={c} stroke={LINE} strokeWidth={4} /><path d="M-40 -110 q16 12 34 0 M10 -140 q16 12 34 0" stroke="#000" strokeOpacity={0.25} strokeWidth={4} fill="none" /></g>;
export const May0: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string }> = ({ x, y, s = 1, o = 0.9, c = "#FFFFFF" }) => { const f = useCurrentFrame(); return <path transform={`translate(${x + f * 0.25} ${y}) scale(${s})`} d="M-110 20 Q-120 -16 -70 -16 Q-60 -56 -10 -46 Q26 -72 56 -34 Q110 -36 106 20Z" fill={c} opacity={o} />; };
export const Sao: React.FC<{ n?: number; h?: number }> = ({ n = 40, h = 700 }) => { const f = useCurrentFrame(); return <g fill="#FFF6D8">{Array.from({ length: n }).map((_, i) => <circle key={i} cx={r01(i, 31) * W} cy={r01(i, 32) * h} r={1.5 + r01(i, 33) * 2.4} opacity={0.45 + 0.4 * Math.sin(f / 14 + i)} />)}</g>; };
export const Suong: React.FC<{ y: number; o?: number; n?: number; c?: string }> = ({ y, o = 0.4, n = 4, c = "#E8EEF2" }) => { const f = useCurrentFrame(); return <g fill={c}>{Array.from({ length: n }).map((_, i) => <ellipse key={i} cx={(i * 330 + f * (0.5 + i * 0.2)) % 1500 - 200} cy={y + (i % 2) * 90} rx={380} ry={52} opacity={o * (0.6 + 0.4 * r01(i))} />)}</g>; };

/* ---------- xe khách nhìn ngang, đầu xe bên PHẢI; gốc = giữa gầm, dài 1000 ---------- */
export const TEN_XE = "NHÀ XE DŨNG";
export const XeNgoai: React.FC<{ x: number; y: number; s?: number; lat?: boolean; bang?: boolean; den?: boolean; chay?: boolean; khach?: number; cua?: boolean; bien?: boolean; trong?: string }> = ({ x, y, s = 1, lat, bang, den, chay, khach = 5, cua, bien, trong }) => {
  const f = useCurrentFrame(), nhun = chay ? Math.sin(f / 2.2) * 3 : 0, quay = chay ? f * 14 : 0;
  const chuLat = lat ? "scale(-1 1)" : undefined;
  return (
    <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`}>
      <ellipse cx={0} cy={6} rx={520} ry={24} fill="#000" opacity={0.28} />
      <g transform={`translate(0 ${nhun})`}>
        <rect x={-440} y={-452} width={300} height={34} rx={10} fill="#8A929A" stroke={LINE} strokeWidth={5} />
        <path d="M-496 -400 Q-496 -424 -470 -424 H400 Q452 -424 470 -376 L500 -210 V-60 H-496Z" fill="#F4EEDC" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
        <path d="M-496 -190 H500 V-60 H-496Z" fill="#2E8A7E" /><path d="M-496 -206 H500 M-496 -172 H500" stroke="#F2B43A" strokeWidth={9} /><path d="M-496 -60 H500" stroke={LINE} strokeWidth={8} />
        {[-470, -318, -166, -14, 138].map((a, i) => (
          <g key={a}><rect x={a} y={-388} width={138} height={150} rx={12} fill={trong ?? (den ? "#FFD98A" : "#9CC8D4")} stroke={LINE} strokeWidth={6} />{i < khach && <g><circle cx={a + 70} cy={-292} r={30} fill={["#E8C09A", "#DDB088", "#E8C8A8", "#CE9A70", "#E2B892"][i]} stroke={LINE} strokeWidth={4} /><path d={`M${a + 40} -296 Q${a + 38} -330 ${a + 70} -328 Q${a + 102} -330 ${a + 100} -296 Q${a + 70} -314 ${a + 40} -296Z`} fill={["#C9C6C2", "#2A2226", "#4A4246", "#ECE8E0", "#241E24"][i]} stroke={LINE} strokeWidth={3} /><path d={`M${a + 26} -241 Q${a + 34} -264 ${a + 70} -264 Q${a + 106} -264 ${a + 114} -241Z`} fill={["#8A6AA8", "#D8738E", "#4E9A78", "#C8503E", "#E0A03E"][i]} stroke={LINE} strokeWidth={4} /></g>}<path d={`M${a + 18} -260 L${a + 58} -380`} stroke="#fff" strokeWidth={10} opacity={0.35} /></g>
        ))}
        {/* cửa lên xuống, kính lái */}
        <g>{cua ? <g><rect x={292} y={-392} width={98} height={330} fill={den ? "#E8B050" : "#4A3E38"} stroke={LINE} strokeWidth={6} /><path d="M292 -120 h70 v30 h28 M292 -160 h40 v40" stroke="#B8A080" strokeWidth={7} fill="none" /><path d="M392 -392 l34 -10 v322 l-34 18Z" fill="#2E8A7E" stroke={LINE} strokeWidth={6} /></g> : <g><rect x={292} y={-392} width={98} height={330} rx={8} fill="#E6DEC8" stroke={LINE} strokeWidth={6} /><rect x={304} y={-380} width={74} height={150} rx={8} fill={den ? "#FFD98A" : "#9CC8D4"} stroke={LINE} strokeWidth={5} /><path d="M312 -190 v60" stroke={LINE} strokeWidth={8} strokeLinecap="round" /></g>}</g>
        <path d="M404 -388 H418 Q444 -386 454 -360 L478 -238 H404Z" fill={den ? "#D8B870" : "#8CBCCA"} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
        <rect x={478} y={-170} width={26} height={40} rx={6} fill={den || chay ? "#FFF2B0" : "#E8E0B8"} stroke={LINE} strokeWidth={5} /><rect x={-500} y={-170} width={16} height={46} fill="#D8402E" stroke={LINE} strokeWidth={5} />
        <g transform={`translate(-90 -106) ${chuLat ?? ""}`}><Chu x={0} y={14} s={54} b={900} a="middle" c="#FFF4D0" w={380}>{TEN_XE}</Chu></g>
        <g transform={`translate(-410 -100) ${chuLat ?? ""}`}><rect x={-62} y={-26} width={124} height={52} rx={5} fill="#FFFFFF" stroke={LINE} strokeWidth={4} /><Chu x={0} y={-3} s={21} b={800} a="middle">00B</Chu><Chu x={0} y={19} s={21} b={800} a="middle">017.30</Chu></g>
        {bien && <g transform={`translate(341 -130) ${chuLat ?? ""}`}><rect x={-44} y={-46} width={88} height={76} fill="#FFF6D8" stroke={LINE} strokeWidth={4} /><Chu x={0} y={-16} s={20} b={800} a="middle" c="#B8201A">28 TẾT</Chu><Chu x={0} y={12} s={17} b={800} a="middle">MIỄN VÉ</Chu></g>}
        {bang && <g transform={`translate(-90 -222) ${chuLat ?? ""}`}><path d={`M-370 -34 Q0 ${-26 + Math.sin(f / 13) * 4} 370 -34 V34 Q0 ${42 + Math.sin(f / 13) * 4} -370 34Z`} fill="#C8281E" stroke={LINE} strokeWidth={5} /><Chu x={0} y={19} s={48} b={900} a="middle" c="#FFE48A" w={650}>HÀNH HƯƠNG XỨ LẠNG</Chu></g>}
        {[-300, 210].map((a) => <g key={a}><path d={`M${a - 84} -58 Q${a} -164 ${a + 84} -58Z`} fill="#1E2A2C" /><g transform={`translate(${a} -52) rotate(${quay})`}><circle r={60} fill="#2A2830" stroke={LINE} strokeWidth={6} /><circle r={30} fill="#B8BEC4" stroke={LINE} strokeWidth={5} />{[0, 90, 180, 270].map((g) => <circle key={g} cx={Math.cos(g / 57.3) * 17} cy={Math.sin(g / 57.3) * 17} r={5} fill={LINE} />)}</g></g>)}
      </g>
      {den && <g><path d="M504 -150 L1500 -330 V60 Z" fill="#FFF0B0" opacity={0.2} /><Quang x={492} y={-150} r={220} c="#FFE08A" /></g>}
    </g>
  );
};
