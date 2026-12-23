import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Chu, clamp, MayTroi, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Rủ đủ mười người, mở phủ miễn phí" (22/12/2026): đồ dùng chung của các file RuMuoi*.tsx.
 * VỞ KẺ DÒNG bìa xanh dương, gáy đỏ, nhãn trắng: <Vo> (đóng), <VoMo> (mở, có tên). · CHÓE NƯỚC sứ trắng men lam trùm khăn bốn màu: <Choe>.
 * DÂY CHUN VÀNG xếp nếp: <Chun>. · NGƯỜI TRÙM KHĂN đỏ, áo trắng: vai "trum". · DỐC trong mơ: RuMuoiMo.tsx. */
export { Bui, Chu, clamp, FONT, Khoi, Lua, MayTroi, P, Quang, R, r01, useHas, useHien } from "./ToSoChung";
export { Nen as NenCay, Oi, Tay } from "./DenMoiChung";
export { H, LN, W };
export const useUid = () => `ruMuoi-${uidGoc()}-`;
export const VANG = "#FFCB1F", DO = "#C4261E", DA_THUY = "#EBC4A0", DA_THOM = "#F6D6BC", DA_DIEN = "#E9BE98";

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-ru-du-muoi-nguoi.py) ---------- */
const D = "#1D1820";
const TR = { shirt: "#F8F5EC", robe: "#F8F5EC", pants: "#F8F5EC" };
const THUY: CharacterLook = { hair: "bun", hairColor: D, skin: DA_THUY, shirt: "#E4735A", pants: "#33303E", build: "thin" };
const THOM: CharacterLook = { hair: "long", hairColor: "#241A1E", skin: DA_THOM, shirt: "#9C80D6", pants: "#3A3A52" };
const DIEN: CharacterLook = { hair: "bun", hairColor: "#5A2E22", skin: DA_DIEN, shirt: "#8E2458", pants: "#2E2230", build: "stout", tap: "ruMuoiVong" };
const HUE: CharacterLook = { hair: "bun", hairColor: "#2A2226", skin: "#E6B994", shirt: "#8FA9CC", pants: "#4A4450", beCon: "#F6A8B4" };
export const RM: Record<string, CharacterLook> = {
  thuy: THUY, thuyTrang: { ...THUY, ...TR }, thuyMay: { ...THUY, shirt: "#5BA7D6", tap: "ruMuoiMu" }, thom: THOM, thomTrang: { ...THOM, ...TR }, dien: DIEN, hue: HUE, hueKhong: { ...HUE, beCon: undefined },
  dienXanh: { ...DIEN, shirt: "#1F9A5E", robe: "#1F9A5E", pants: "#1F9A5E", belt: "#0E5E3E", hauDong: true, headwear: "khanChau", hatColor: "#157A4A", tap: undefined },
  k1: { hair: "short", hairColor: "#3A2420", skin: "#F0CDAE", shirt: "#E05A86", pants: "#2F3044" }, k2: { hair: "bun", hairColor: D, skin: "#D9A47C", shirt: "#3F9C94", pants: "#3B3540" }, k3: { hair: "long", hairColor: "#4A2E24", skin: "#EFC6A0", shirt: "#F0A63C", pants: "#2E3A5A" },
  k4: { hair: "bun", hairColor: "#2E2428", skin: "#C8936A", shirt: "#6A78C8", pants: "#3A3438", glasses: true }, k5: { hair: "long", hairColor: D, skin: "#E8C09C", shirt: "#7CB65A", pants: "#34343E" }, k6: { hair: "short", hairColor: D, skin: "#DDB088", shirt: "#C86AA8", pants: "#3B3540" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#C99670", shirt: "#B8654A", pants: "#2F2A33", wrinkles: true }, k8: { hair: "greyBun", hairColor: "#BDB6B0", skin: "#D8AC88", shirt: "#7A6A92", pants: "#2F2A33", wrinkles: true }, k9: { hair: "messy", hairColor: D, skin: "#B98058", shirt: "#4E6E8E", pants: "#3A3438" },
  chong4: { hair: "short", hairColor: D, skin: "#B07850", shirt: "#4A6E9A", pants: "#2E3448", build: "stout", stubble: "#3A2A28", tap: "ruMuoiPhanQuang" }, ch5: { hair: "messy", hairColor: D, skin: "#C48E64", shirt: "#B84A3A", pants: "#33303E" },
  trum: { hair: "bun", hairColor: D, skin: "#E8C09C", ...TR, headwear: "phuDien", hatColor: DO },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#B03A5E", robe: "#B03A5E", pants: "#F4F1EA", headwear: "khanVan" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#3E4E8A", robe: "#3E4E8A", pants: "#E8E4DA", headwear: "khanDong" },
  cv: { hair: "short", hairColor: "#8A868A", skin: "#D6A880", shirt: "#2A2A34", robe: "#2A2A34", pants: "#E9E4D8", headwear: "khanDong", prop: "dan" }, cv2: { hair: "short", hairColor: D, skin: "#C8936A", shirt: "#4A3A5A", robe: "#4A3A5A", pants: "#E9E4D8", headwear: "khanDong", prop: "trong" },
  ca: { hair: "short", hairColor: D, skin: "#DBAE86", shirt: "#6E8A4E", pants: "#5A7440", collar: "quanPhuc" }, ca2: { hair: "bun", hairColor: D, skin: "#EBC09A", shirt: "#6E8A4E", pants: "#5A7440", collar: "quanPhuc" },
  vp: { hair: "bun", hairColor: "#3A2E2A", skin: "#EFCBAC", shirt: "#F2F0EA", pants: "#34405A", collar: "soMi", glasses: true }, bs: { hair: "short", hairColor: "#6A646A", skin: "#E2B892", shirt: "#F6F8FA", robe: "#F6F8FA", pants: "#5A7A9A", collar: "soMi", glasses: true },
  benh: { hair: "greyBun", hairColor: "#D8D4CE", skin: "#D8A67E", shirt: "#A8CDE0", pants: "#A8CDE0", wrinkles: true },
};
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; talk?: boolean; them?: Partial<CharacterLook> }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, talk, them }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...RM[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg>
);
/** người ngồi đắp áo trắng, ai chưa bỏ khăn thì trùm khăn đỏ */
export const Trang: React.FC<{ k: string; x: number; y: number; size: number; e?: Expression; flip?: boolean; back?: boolean; seed?: number; trum?: boolean; p?: Pose; loc?: string }> = ({ k, trum, p = "sit", ...r }) => <Ng who={k} {...r} p={p} them={{ ...TR, ...(trum ? { headwear: "phuDien" as const, hatColor: DO } : {}) }} />;

/* ---------- Vở kẻ dòng ---------- */
/** VỞ đóng nhìn từ trên: gốc = giữa, rộng 200 cao 280 */
export const Vo: React.FC<{ x: number; y: number; s?: number; r?: number; ten?: string }> = ({ x, y, s = 1, r = 0, ten }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-92} y={-130} width={200} height={280} rx={6} fill="#000" opacity={0.24} /><R x={-96} y={-136} w={200} h={280} f="#F8F2E2" k={5} r={5} /><R x={-100} y={-140} w={200} h={280} f="#2F74C8" k={6} r={6} /><rect x={-100} y={-140} width={30} height={280} fill="#C83A2E" stroke={LN} strokeWidth={5} />
    <path d="M-60 96 Q-10 60 30 96 T96 90 V136 H-60Z" fill="#4E94E2" /><R x={-48} y={-104} w={130} h={92} f="#FDFBF2" k={4} r={6} /><Chu x={17} y={-70} s={30} b={900} a="middle" c="#2A3E7A">VỞ</Chu><path d="M-34 -48 H68 M-34 -28 H50" stroke="#8AA0C0" strokeWidth={4} />{ten && <Chu x={17} y={-32} s={24} b={800} a="middle" c="#1E3A9A" n>{ten}</Chu>}
  </g>
);
export const TEN = ["Hạnh, chuyền 4", "Nhài", "Mận", "Liên", "Thoa", "Bích", "Dung", "chị Huê", "Lựu"];
const MUC = ["#2B2A3A", "#2B2A3A", "#3A2A3A", "#2B2A3A", "#2A3A3A", "#2B2A3A", "#2B2A3A", "#3A2A3A", "#2B2A3A"];
/** MỘT TRANG VỞ mở phẳng, nhìn từ trên: gốc = giữa đỉnh trang, rộng 860, mười dòng cách nhau 100. so = đã ghi mấy tên; muoi = dòng mười chữ Thơm (bút bi xanh); viet = số đang viết dần (tới khung nào xong) */
export const VoMo: React.FC<{ x: number; y: number; s?: number; r?: number; so?: number; muoi?: boolean; viet?: [number, number]; ds?: string[]; sang?: number; tieuDe?: string }> = ({ x, y, s = 1, r = 0, so = 9, muoi, viet, ds = TEN, sang, tieuDe = "DANH SÁCH LỄ CHUNG" }) => {
  const f = useCurrentFrame(), id = useUid();
  const dong = (i: number) => 262 + i * 100;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-452 26 H452 V1310 H-452Z" fill="#000" opacity={0.25} transform="translate(16 20)" />
      <path d="M-470 10 H452 V1290 H-470Z" fill="#2F74C8" stroke={LN} strokeWidth={9} strokeLinejoin="round" /><path d="M-1200 0 H-430 V1270 H-1200Z" fill="#F4EEDC" stroke={LN} strokeWidth={8} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-1190 ${172 + i * 100} H-440`} stroke="#A8C4DE" strokeWidth={4} />)}
      <rect x={-430} y={0} width={860} height={1270} fill="#FBF7EA" stroke={LN} strokeWidth={8} /><path d="M-430 0 h56 V1270 h-56Z" fill="#000" opacity={0.07} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-424 ${172 + i * 100} H424`} stroke="#9CBEDD" strokeWidth={4} />)}<path d="M-300 6 V1264" stroke="#E88A8A" strokeWidth={5} />
      <Chu x={50} y={108} s={56} b={900} a="middle" c="#B0281E" w={600}>{tieuDe}</Chu>
      {sang != null && <rect x={-424} y={dong(sang - 1) - 86} width={848} height={94} fill="#FFE27A" opacity={0.45 + 0.2 * Math.sin(f / 7)} />}
      {Array.from({ length: 10 }).map((_, i) => <Chu key={i} x={-360} y={dong(i) - 14} s={58} b={800} c={i < so || (i === 9 && muoi) ? "#2B2A3A" : "#8A8698"} a="middle">{i + 1}</Chu>)}
      {ds.slice(0, so).map((t, i) => { const dang = viet && viet[0] === i + 1, u = dang ? interpolate(f, [8, viet[1]], [0, 1], clamp) : 1; return <g key={i}><defs><clipPath id={`${id}${i}`}><rect x={-290} y={dong(i) - 100} width={720 * u} height={140} /></clipPath></defs><g clipPath={`url(#${id}${i})`}><Chu x={-262} y={dong(i) - 14} s={64} b={600} c={MUC[i] ?? "#2B2A3A"} n>{t}</Chu></g></g>; })}
      {muoi && <g transform={`rotate(-1.6 0 ${dong(9)})`}><Chu x={-258} y={dong(9) - 14} s={74} b={700} c="#1F5FE0" n>bạn em</Chu><path d={`M-256 ${dong(9) + 2} q90 14 200 -2`} stroke="#1F5FE0" strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
    </g>
  );
};

/* ---------- Chóe nước ---------- */
export const PHU = ["#D8281E", "#1F9A5E", "#F6F4EC", "#F2BE26"];
/** CHÓE NƯỚC sứ trắng vẽ men lam. Gốc = giữa đáy, rộng ~300, cao ~360. khan = màu khăn trùm; lat = khăn vắt sang bên, thấy nước */
export const Choe: React.FC<{ x: number; y: number; s?: number; khan?: string; lat?: boolean }> = ({ x, y, s = 1, khan, lat }) => {
  const id = useUid(), f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><defs><linearGradient id={id} x1="0" x2="1"><stop offset="0%" stopColor="#C8D6E4" /><stop offset="35%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#A8BCD2" /></linearGradient></defs>
      <ellipse cy={4} rx={130} ry={20} fill="#000" opacity={0.28} /><path d="M-78 0 Q-160 -110 -146 -206 Q-138 -274 -92 -296 V-336 H92 V-296 Q138 -274 146 -206 Q160 -110 78 0Z" fill={`url(#${id})`} stroke={LN} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-148 -214 Q0 -178 148 -214 M-140 -96 Q0 -58 140 -96 M-90 -14 Q0 6 90 -14" stroke="#2F62B0" strokeWidth={6} fill="none" /><g stroke="#2F62B0" strokeWidth={6} fill="none" strokeLinecap="round"><path d="M-84 -140 q20 -40 48 -10 q-26 8 -20 26 M84 -140 q-20 -40 -48 -10 q26 8 20 26 M0 -178 q-24 26 0 50 q24 -24 0 -50 M0 -128 V-96" /></g>
      <ellipse cy={-336} rx={96} ry={24} fill="#DCE6F0" stroke={LN} strokeWidth={7} />
      {lat || !khan ? <g><ellipse cy={-334} rx={78} ry={16} fill="#2E6E8E" stroke={LN} strokeWidth={5} /><path d={`M-44 -336 q${20 + Math.sin(f / 12) * 6} -7 44 0`} stroke="#CFF0F8" strokeWidth={5} fill="none" strokeLinecap="round" /></g> : null}
      {khan && (lat ? <path d="M60 -352 Q120 -360 128 -300 L150 -150 Q126 -136 112 -152 Q96 -134 78 -150 L74 -300Z" fill={khan} stroke={LN} strokeWidth={7} strokeLinejoin="round" />
        : <g><path d="M-112 -338 Q-60 -376 0 -374 Q60 -376 112 -338 L136 -214 Q112 -186 92 -212 Q62 -180 34 -208 Q0 -176 -34 -208 Q-62 -180 -92 -212 Q-112 -186 -136 -214Z" fill={khan} stroke={LN} strokeWidth={8} strokeLinejoin="round" /><path d="M-96 -334 Q0 -306 96 -334" stroke="#000" strokeOpacity={0.2} strokeWidth={7} fill="none" /><path d="M-70 -320 L-84 -226 M-10 -316 V-220 M64 -320 L78 -226" stroke="#000" strokeOpacity={0.16} strokeWidth={8} /><path d="M-128 -232 Q-112 -206 -92 -230 Q-62 -198 -34 -226 Q0 -194 34 -226 Q62 -198 92 -230 Q112 -206 128 -232" stroke="#E9B949" strokeWidth={7} fill="none" /></g>)}
    </g>
  );
};

/* ---------- Dây chun vàng ---------- */
/** DÂY CHUN buộc tóc vải vàng xếp nếp, nhìn ngang như đang đeo ở cổ tay. Gốc = giữa, rộng 2a */
export const Chun: React.FC<{ x: number; y: number; a?: number; r?: number; s?: number }> = ({ x, y, a = 80, r = 0, s = 1 }) => { const n = 9; return (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d={`M${-a} -22 ${Array.from({ length: n }).map((_, i) => `q${a / n} ${i % 2 ? -12 : -26} ${(2 * a) / n} 0`).join(" ")} q22 22 0 44 ${Array.from({ length: n }).map((_, i) => `q${-a / n} ${i % 2 ? 12 : 26} ${(-2 * a) / n} 0`).join(" ")} q-22 -22 0 -44Z`} fill={VANG} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: n - 1 }).map((_, i) => <path key={i} d={`M${-a + ((i + 1) * 2 * a) / n} -18 q${i % 2 ? 6 : -6} 18 0 36`} stroke="#D08A08" strokeWidth={5} fill="none" strokeLinecap="round" />)}<path d={`M${-a + 12} -14 q${a} 12 ${2 * a - 24} 0`} stroke="#FFF0A0" strokeWidth={5} fill="none" /></g>
); };

/* ---------- Trời đồng bằng, khu công nghiệp ---------- */
export type Gio = "ngay" | "dem" | "chieu" | "som";
export const gioOf = (has: (k: string) => boolean): Gio => (["dem", "chieu", "som"] as Gio[]).find((k) => has(k)) ?? "ngay";
const TROI: Record<Gio, string[]> = { ngay: ["#79BEDD", "#CDE8EA", "#F6EED6"], dem: ["#0B1026", "#1C2444", "#4A3A5C"], chieu: ["#5C5088", "#E08468", "#F9CC86"], som: ["#9CC0D0", "#F0DCC8", "#FCE6B8"] };
export const Troi: React.FC<{ g: Gio; y: number; nha?: boolean }> = ({ g, y, nha = true }) => {
  const id = useUid(), f = useCurrentFrame(), c = TROI[g], x1 = g === "dem" ? "#1A1E38" : g === "chieu" ? "#7A5A78" : "#A4BCC6";
  return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={`${i * 50}%`} stopColor={k} />)}</linearGradient></defs><rect x={-120} y={-120} width={W + 240} height={y + 160} fill={`url(#${id})`} />
    {g === "dem" ? <g>{Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={r01(i, 1) * W} cy={r01(i, 2) * y * 0.7} r={2 + r01(i, 3) * 3} fill="#DCE6FF" opacity={0.3 + 0.35 * Math.sin(f / 14 + i)} />)}</g> : <MayTroi y={230} c={g === "chieu" ? "#FFD0A0" : "#fff"} o={0.7} />}
    {/* nhà xưởng, cột nước xa */}
    {nha && <g fill={x1}><path d={`M-100 ${y + 20} V${y - 90} L40 ${y - 130} V${y - 90} L180 ${y - 130} V${y - 90} L320 ${y - 130} V${y - 70} H470 V${y - 150} H640 V${y - 60} H760 V${y - 230} H790 V${y - 60} H900 L960 ${y - 110} H1180 V${y + 20}Z`} />{g === "dem" && Array.from({ length: 16 }).map((_, i) => <rect key={i} x={20 + i * 64} y={y - 60 + (i % 3) * 14} width={20} height={12} fill="#FFD98A" opacity={0.8} />)}</g>}</g>;
};

/** bóng đèn tuýp trên tường */
export const Tuyp: React.FC<{ x: number; y: number; w?: number; k?: number }> = ({ x, y, w = 260, k = 0.7 }) => <g><Quang x={x} y={y} r={w * 2.2} k={k} c="#CFE8FF" /><R x={x - w / 2} y={y - 11} w={w} h={22} f="#F4FBFF" k={5} r={8} /><rect x={x - w / 2 - 12} y={y - 15} width={22} height={30} fill="#8A94A0" stroke={LN} strokeWidth={4} /><rect x={x + w / 2 - 10} y={y - 15} width={22} height={30} fill="#8A94A0" stroke={LN} strokeWidth={4} /></g>;
/** dép nhựa đôi */
export const Dep: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#3E8AC0" }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{[-26, 26].map((a) => <g key={a} transform={`translate(${a} ${a * 0.2})`}><ellipse rx={21} ry={46} fill="#E8E2D4" stroke={LN} strokeWidth={5} /><path d="M-20 -6 Q0 -34 20 -6" stroke={LN} strokeWidth={17} fill="none" /><path d="M-20 -6 Q0 -34 20 -6" stroke={c} strokeWidth={10} fill="none" /></g>)}</g>;
/** xe máy nhìn ngang, đầu quay phải. Gốc = giữa đáy, dài ~420 */
export const Xe: React.FC<{ x: number; y: number; s?: number; c?: string; lat?: boolean }> = ({ x, y, s = 1, c = "#C8322A", lat }) => <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`}><ellipse cy={4} rx={220} ry={16} fill="#000" opacity={0.22} />{[-140, 140].map((a) => <g key={a}><circle cx={a} cy={-52} r={52} fill="#2A2630" stroke={LN} strokeWidth={7} /><circle cx={a} cy={-52} r={27} fill="#A8B0B8" stroke={LN} strokeWidth={5} /></g>)}<P d="M-190 -112 Q-150 -170 -60 -160 L40 -150 L96 -214 L130 -206 L150 -96 L116 -90 L90 -130 Q60 -60 0 -58 H-90 Q-110 -110 -190 -112Z" f={c} w={7} /><P d="M-196 -164 Q-120 -196 20 -166 L10 -146 H-180Z" f="#2A2630" w={6} /><P d="M100 -214 L84 -262 M84 -262 L52 -254 M112 -236 h34" w={11} /><circle cx={136} cy={-204} r={16} fill="#FFF0B0" stroke={LN} strokeWidth={5} /></g>;
/** bong bóng lời ngắn trong nền (chuyện trò lao xao): ba chấm nhấp nháy */
export const NoiKhe: React.FC<{ x: number; y: number; s?: number; lat?: boolean; i?: number }> = ({ x, y, s = 1, lat, i = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`}><path d="M-70 -40 Q-74 -84 0 -86 Q74 -84 72 -40 Q74 2 0 4 L-34 34 L-32 2 Q-72 -4 -70 -40Z" fill="#FFFDF4" stroke={LN} strokeWidth={6} strokeLinejoin="round" />{[-32, 0, 32].map((a, k) => <circle key={a} cx={a} cy={-42} r={9} fill={LN} opacity={0.3 + 0.7 * Math.max(0, Math.sin(f / 6 - k + i))} />)}</g>; };
