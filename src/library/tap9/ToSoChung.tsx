import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { clamp, FONT, Quang, r01, useHas, useUid as uidGoc } from "../SceneryVotVong";

/* Tập "Tờ sớ ba năm chưa đọc" (22/12/2026): đồ dùng chung của các file ToSo*.tsx.
 * HÒM SỚ gỗ mít, khóa đồng · LÁ SỚ giấy vàng viền đỏ (dân viết tay) · TỜ SỚ DÀI giấy đỏ (danh sách tài trợ) · LOA NÉN · ÁO LEN XANH, tay TRÁI người mặc (bên PHẢI khi nhìn thẳng) đan dở. */
export { clamp, FONT, H, LN, Quang, r01, useHas, W };
export const useUid = () => `toSo-${uidGoc()}-`;
export const useHien = () => { const f = useCurrentFrame(); return (a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], clamp); };

/** nét vẽ gọn: d, f = màu tô, s = màu nét, w = bề dày nét */
export const P: React.FC<{ d: string; f?: string; s?: string; w?: number; o?: number; t?: string; da?: string }> = ({ d, f = "none", s = LN, w = 6, o, t, da }) => <path d={d} fill={f} stroke={s} strokeWidth={w} opacity={o} transform={t} strokeDasharray={da} strokeLinejoin="round" strokeLinecap="round" />;
export const R: React.FC<{ x: number; y: number; w: number; h: number; f?: string; s?: string; k?: number; r?: number; o?: number }> = ({ x, y, w, h, f = "none", s = LN, k = 6, r = 0, o }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={s} strokeWidth={k} opacity={o} />;
export const Chu: React.FC<{ x: number; y: number; s: number; c?: string; w?: number; a?: "start" | "middle" | "end"; b?: number; n?: boolean; o?: number; children: React.ReactNode }> = ({ x, y, s, c = LN, w, a = "start", b = 700, n, o, children }) => (
  <text x={x} y={y} fontFamily={FONT} fontWeight={b} fontSize={s} fill={c} textAnchor={a} fontStyle={n ? "italic" : undefined} opacity={o} {...(w ? { textLength: w, lengthAdjust: "spacingAndGlyphs" as const } : {})}>{children}</text>
);

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-to-so-chua-doc.py) ---------- */
const D = "#1D1820";
const CUC: CharacterLook = { hair: "bun", hairColor: "#2E2428", skin: "#E6BC98", shirt: "#2F6A5A", pants: "#2A2630", trim: "#D8B45A" };
const HONG: CharacterLook = { ...CUC, shirt: "#EE7FA0", robe: "#EE7FA0", pants: "#EE7FA0", belt: "#D8486E", hatColor: "#D8486E", hauDong: true, headwear: "khanChau" };
const CAN: CharacterLook = { hair: "greyBun", hairColor: "#9A9490", skin: "#C99670", shirt: "#C2B8AA", pants: "#4A4448", wrinkles: true, build: "thin", tap: "toSoBac" };
const TOAN: CharacterLook = { hair: "short", hairColor: D, skin: "#E4BC98", shirt: "#E4ECF4", pants: "#2A3040", collar: "soMi", tap: "toSoCaVat" };
export const TS: Record<string, CharacterLook> = {
  cuc: CUC, cucKinh: { ...CUC, glasses: true }, cucHong: HONG, can: CAN, canLen: { ...CAN, tap: "toSoBac toSoLen" }, toan: TOAN, toanPhich: { ...TOAN, prop: "tap:toSoPhich" },
  k1: { hair: "bun", hairColor: D, shirt: "#9A4E6A", pants: "#2F2A33", skin: "#E8C09C" }, k2: { hair: "short", hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", pants: "#3B3540", wrinkles: true }, k3: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D8AC88", shirt: "#6A5478", pants: "#2F2A33", wrinkles: true, headwear: "khanVan", hatColor: "#3A2E44" },
  k4: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#B87A3A", pants: "#3B3540" }, k5: { hair: "long", hairColor: D, shirt: "#5A86A8", pants: "#3B3540", skin: "#EFCBAC" }, k6: { hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#C8963E", pants: "#3B3540" }, k7: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#7A6A5A", pants: "#3A3438" }, k8: { hair: "short", hairColor: "#BDB8B0", skin: "#C48E64", shirt: "#8A9490", pants: "#3A3438", wrinkles: true },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#8E3A6A", robe: "#8E3A6A", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#5A2244" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#3A4A7A", robe: "#3A4A7A", pants: "#3A4A7A", headwear: "khanDong" }, cv: { hair: "short", hairColor: "#D8D4CC", skin: "#D6A880", shirt: "#2A2A34", robe: "#2A2A34", pants: "#E9E4D8", headwear: "khanDong", prop: "dan", wrinkles: true },
  tho: { hair: "short", hairColor: D, skin: "#B98058", shirt: "#3E6EA8", pants: "#2E3E5A", headwear: "muBaoHo" }, ca: { hair: "short", hairColor: D, skin: "#D6A680", shirt: "#F0F2F4", pants: "#2A3448", collar: "soMi" }, nha1: { hair: "bun", hairColor: "#5A5054", skin: "#D09A72", shirt: "#D8784A", pants: "#3A3438" }, nha2: { hair: "short", hairColor: "#4A444A", skin: "#B98058", shirt: "#5A6478", pants: "#3A3438", stubble: "#4A3A34" },
};
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={TS[who]} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg>
);

/* ---------- Sớ ---------- */
/** 30 tên trên tờ sớ tài trợ: 9 hộ thật, 21 tên chép trong hòm, cuối cùng là cô Xoan */
export const TEN = ["Bùi Văn Tạo", "Trịnh Thị Mận", "Phạm Văn Sửu", "Lại Thị Hợi", "Đỗ Văn Chung", "Vũ Thị Nhài", "Mai Văn Lực", "Tống Thị Bưởi", "Hà Văn Quế",
  "Nguyễn Văn Điền", "Trần Thị Lụa", "Đinh Văn Hải", "Phạm Thị Thơm", "Lê Văn Khởi", "Hoàng Thị Na", "Bùi Thị Dịu", "Vũ Văn Sáng", "Mai Thị Hòe", "Trịnh Văn Tấn", "Lưu Thị Ngà", "Đỗ Thị Mơ", "Phan Văn Lộc", "Tạ Thị Sen", "Cao Văn Thịnh", "Ngô Thị Ổi", "Dương Văn Kỷ", "Hà Thị Lý", "Tống Văn Đức", "Đào Thị Vui", "Lê Thị Xoan"];
/** lá sớ giấy vàng nằm phẳng hoặc trong chồng; gốc = giữa, rộng 200 cao 280 */
export const LaSo: React.FC<{ x: number; y: number; r?: number; s?: number; o?: string; ten?: string; chu?: boolean }> = ({ x, y, r = 0, s = 1, o = "#F2D680", ten, chu = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-96} y={-134} width={200} height={280} fill="#000" opacity={0.2} /><R x={-100} y={-140} w={200} h={280} f={o} k={4} /><rect x={-88} y={-128} width={176} height={256} fill="none" stroke="#C0321E" strokeWidth={4} />
    {ten ? <Chu x={0} y={-84} s={25} b={800} c="#2A3E7A" a="middle" n>{ten}</Chu> : null}
    {chu && [-1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-72 ${-34 + i * 28} q18 -9 36 0 t36 0 t36 0 ${i % 2 ? "" : "t30 0"}`} stroke="#4A5A8E" strokeWidth={4} fill="none" />)}</g>
);
/** một chồng sớ nhìn ngang: gốc = giữa đáy, rộng 260 */
export const Chong: React.FC<{ x: number; y: number; n?: number; s?: number }> = ({ x, y, n = 10, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${(r01(i, 4) - 0.5) * 22} ${-i * 15}) rotate(${(r01(i, 9) - 0.5) * 3})`}><path d="M-130 0 L-112 -22 H112 L130 0 V9 H-130Z" fill={["#F2D680", "#EBC86A", "#F6E09A"][i % 3]} stroke={LN} strokeWidth={3.5} strokeLinejoin="round" /><path d="M-130 1 H130" stroke="#C0321E" strokeWidth={3} /></g>)}</g>
);

/* ---------- Hòm ---------- */
/** HÒM SỚ. Gốc = giữa đáy mặt trước; rộng 700, cao 330 (nắp mở cao thêm ~330). muc 0–1 = sớ đầy tới đâu; mo = độ mở nắp 0–1; chat = sớ xếp kín khít */
export const Hom: React.FC<{ x: number; y: number; s?: number; muc?: number; mo?: number; chat?: boolean; toi?: boolean }> = ({ x, y, s = 1, muc = 0.5, mo = 1, chat, toi }) => {
  const g = toi ? ["#8A5A34", "#6E4426", "#54321C"] : ["#B57A44", "#96602F", "#74461F"];
  const n = Math.round(muc * 9);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={6} rx={390} ry={36} fill="#000" opacity={0.3} />
      {mo > 0.5 ? (
        <g>{/* nắp ngả ra sau */}
          <P d="M-318 -430 L-346 -742 H346 L318 -430Z" f={g[1]} w={8} /><P d="M-286 -456 L-308 -712 H308 L286 -456Z" f={g[2]} w={5} />{[-150, 0, 150].map((k) => <P key={k} d={`M${k * 0.96} -458 L${k * 1.04} -710`} s="#3E2412" w={5} />)}
          <P d="M-318 -430 H318 L350 -330 H-350Z" f="#2E1A10" w={8} />
          {/* sớ bên trong */}
          <svg x={-350} y={-760} width={700} height={434} viewBox="-350 -760 700 434">{muc > 0 && (chat ? <g>{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-326 + i * 22} ${-436 - (i % 3) * 5} L${-346 + i * 23.4} -326 h16 L${-311 + i * 22} ${-436 - (i % 4) * 5}Z`} fill={["#F2D680", "#E8C468", "#F8E6A8", "#DDB658"][i % 4]} stroke={LN} strokeWidth={3} />)}</g>
            : <g transform={`translate(0 ${(1 - muc) * 78})`}>{Array.from({ length: Math.max(3, n * 2) }).map((_, i) => <g key={i} transform={`translate(${(r01(i, 2) - 0.5) * 460} ${-352 - r01(i, 3) * 40 * muc - (muc > 0.85 ? r01(i, 6) * 66 : 0)}) rotate(${(r01(i, 5) - 0.5) * 34})`}><rect x={-88} y={-22} width={176} height={74} fill={["#F2D680", "#EBC86A", "#F6E09A", "#E2BC5E"][i % 4]} stroke={LN} strokeWidth={4} /><path d="M-76 -10 H76" stroke="#C0321E" strokeWidth={4} /><path d="M-66 8 q16 -8 32 0 t32 0 t32 0 t32 0" stroke="#4A5A8E" strokeWidth={3} fill="none" /></g>)}</g>)}</svg>
        </g>
      ) : (
        <g><P d={`M-330 ${-392 - mo * 60} H330 L356 ${-330 - mo * 90} H-356Z`} f={g[0]} w={8} />{mo > 0.1 && <g>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-320 + i * 56} -334 l${-6 + r01(i, 3) * 20} -${20 + mo * 60} h50 l${r01(i, 8) * 14} ${20 + mo * 60}Z`} fill={["#F2D680", "#F6E09A", "#E8C468"][i % 3]} stroke={LN} strokeWidth={4} />)}</g>}<P d={`M-360 ${-346 - mo * 90} H360 V${-306 - mo * 90} H-360Z`} f={g[1]} w={8} /></g>
      )}
      {/* thân */}
      <R x={-350} y={-330} w={700} h={330} f={g[0]} k={8} r={4} /><P d="M-346 -222 H346 M-346 -112 H346" s={g[2]} w={6} />{[-250, -80, 120, 260].map((k, i) => <P key={k} d={`M${k} ${-300 + i * 60} q40 -14 84 0 t70 -4`} s={g[1]} w={5} />)}
      {[-1, 1].map((k) => <g key={k}><P d={`M${k * 350} -330 H${k * 286} V-262 Q${k * 330} -262 ${k * 350} -226Z M${k * 350} 0 H${k * 286} V-68 Q${k * 330} -68 ${k * 350} -104Z`} f="#C9973A" w={5} /></g>)}
      <R x={-46} y={-334} w={92} h={92} f="#D8A944" k={6} r={10} /><circle cy={-288} r={18} fill="#8A5E1E" stroke={LN} strokeWidth={5} /><P d="M0 -284 v22" w={9} />
    </g>
  );
};

/* ---------- Loa ---------- */
/** loa nén. Gốc = chỗ gắn vào cột; miệng loa hướng +x (lat: hướng -x). keu = đang phát ra tiếng */
export const Loa: React.FC<{ x: number; y: number; s?: number; r?: number; lat?: boolean; keu?: boolean }> = ({ x, y, s = 1, r = 0, lat, keu }) => {
  const f = useCurrentFrame(), rung = keu ? Math.sin(f * 1.7) * 1.4 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s}) rotate(${r + rung})`}>
      <P d="M-34 0 H60 M20 0 V54 H-34" s="#4A525A" w={16} /><R x={40} y={-34} w={84} h={68} f="#7C8A90" r={12} /><P d="M124 -24 L262 -112 V112 L124 24Z" f="#A9B8BC" /><P d="M150 -26 L256 -92" s="#DCE8EA" w={9} /><ellipse cx={262} rx={36} ry={116} fill="#C6D2D4" stroke={LN} strokeWidth={7} /><ellipse cx={266} rx={25} ry={94} fill="#3A444A" /><ellipse cx={258} rx={11} ry={34} fill="#8A989E" stroke={LN} strokeWidth={5} />
      {keu && [0, 1, 2].map((i) => { const u = ((f + i * 14) % 42) / 42; return <path key={i} d={`M${312 + u * 150} ${-70 - u * 90} Q${362 + u * 190} 0 ${312 + u * 150} ${70 + u * 90}`} stroke="#FFE08A" strokeWidth={13 - u * 5} fill="none" strokeLinecap="round" opacity={1 - u} />; })}
    </g>
  );
};

/* ---------- Áo len ---------- */
/** ÁO LEN XANH nhìn thẳng mặt trước: tay TRÁI người mặc ở bên PHẢI hình. xong 0–1 = tay trái đan tới đâu (0,34 = dở như lúc đầu; 1 = đủ, có bo tay). Gốc = giữa thân, rộng ~560 */
export const AoLen: React.FC<{ x: number; y: number; s?: number; r?: number; xong?: number; kim?: boolean; cuon?: boolean; mau?: string }> = ({ x, y, s = 1, r = 0, xong = 0.34, kim = true, cuon = true, mau = "#2F78C4" }) => {
  const id = useUid(), sang = "#7FB6EC", dam = "#1E558F";
  const tx = 150 + 132 * xong, ty = -122 + 268 * xong, ax = 150 + 66 * xong, ay = -14 + 194 * xong;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <defs><pattern id={id} width={36} height={30} patternUnits="userSpaceOnUse"><path d="M0 8 L9 20 L18 8 M18 8 L27 20 L36 8" stroke={sang} strokeWidth={4} fill="none" opacity={0.5} /></pattern></defs>
      <P d="M-150 -122 L-282 146 L-216 180 L-150 -14Z" f={mau} w={8} /><path d="M-150 -122 L-282 146 L-216 180 L-150 -14Z" fill={`url(#${id})`} /><P d="M-268 118 L-282 146 L-216 180 L-203 150Z" f={dam} w={6} />
      <P d={`M150 -122 L${tx} ${ty} L${ax} ${ay} L150 -14Z`} f={mau} w={8} /><path d={`M150 -122 L${tx} ${ty} L${ax} ${ay} L150 -14Z`} fill={`url(#${id})`} />
      {xong > 0.95 && <P d="M268 118 L282 146 L216 180 L203 150Z" f={dam} w={6} />}
      <P d="M-74 -156 L-150 -122 V180 H150 V-122 L74 -156 Q0 -84 -74 -156Z" f={mau} w={8} /><path d="M-74 -156 L-150 -122 V180 H150 V-122 L74 -156 Q0 -84 -74 -156Z" fill={`url(#${id})`} />
      <P d="M-74 -156 Q0 -84 74 -156 L62 -172 Q0 -112 -62 -172Z" f={dam} w={6} /><R x={-150} y={146} w={300} h={40} f={dam} k={6} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-138 + i * 23} 150 v32`} stroke={sang} strokeWidth={4} opacity={0.6} />)}
      <P d="M-28 -90 q56 30 0 60 q-56 30 0 60 q56 30 0 60 q-30 16 0 40 M28 -90 q-56 30 0 60 q56 30 0 60 q-56 30 0 60 q30 16 0 40" s={sang} w={7} o={0.85} />
      {xong < 0.95 && <g>{[0, 1, 2, 3, 4].map((i) => { const u = (i + 0.5) / 5; return <ellipse key={i} cx={tx + (ax - tx) * u} cy={ty + (ay - ty) * u} rx={9} ry={14} fill="none" stroke={sang} strokeWidth={6} transform={`rotate(-36 ${tx + (ax - tx) * u} ${ty + (ay - ty) * u})`} />; })}
        {kim && <g><P d={`M${ax - 52} ${ay + 30} L${tx + 66} ${ty - 46}`} w={15} /><P d={`M${ax - 52} ${ay + 30} L${tx + 66} ${ty - 46}`} s="#E8C890" w={8} /><circle cx={tx + 68} cy={ty - 48} r={11} fill="#C8402E" stroke={LN} strokeWidth={4} /><P d={`M${ax - 18} ${ay - 40} L${tx + 40} ${ty + 66}`} w={15} /><P d={`M${ax - 18} ${ay - 40} L${tx + 40} ${ty + 66}`} s="#E8C890" w={8} /></g>}
        {cuon && <g><P d={`M${ax} ${ay} q30 90 -10 130 q-40 50 20 90`} s={dam} w={9} /><P d={`M${ax} ${ay} q30 90 -10 130 q-40 50 20 90`} s={mau} w={5} /><g transform={`translate(${ax + 34} ${ay + 244})`}><circle r={50} fill={mau} stroke={LN} strokeWidth={7} /><P d="M-40 -14 Q0 -50 40 -12 M-46 10 Q0 -20 46 12 M-28 36 Q-8 -20 30 -36 M-6 46 Q4 0 44 -12" s={sang} w={5} /></g></g>}</g>}
    </g>
  );
};

/* ---------- Lửa, nến, khói, tay ---------- */
export const Lua: React.FC<{ x: number; y: number; s?: number; q?: boolean }> = ({ x, y, s = 1, q = true }) => {
  const f = useCurrentFrame();
  const l = (k: number, h: number, w: number) => { const a = Math.sin(f / 3.2 + k) * 16, b = Math.sin(f / 2.3 + k * 2) * 12; return `M${k * 0.6 - w} 0 Q${k - w * 1.3} ${-h * 0.5} ${k - w * 0.2 + a} ${-h + b} Q${k + w * 0.3 + a} ${-h * 0.6} ${k + w * 0.5} ${-h * 0.72 + b} Q${k + w * 1.3} ${-h * 0.4} ${k * 0.6 + w} 0Z`; };
  return <g>{q && <Quang x={x} y={y - 100 * s} r={620 * s} k={1} />}<g transform={`translate(${x} ${y}) scale(${s})`}>{[[-70, 170, 50], [66, 190, 54], [0, 260, 74]].map(([k, h, w], i) => <path key={i} d={l(k, h, w)} fill={i === 2 ? "#FF7A22" : "#E8481E"} />)}<path d={l(0, 170, 50)} fill="#FFB03A" /><path d={l(6, 100, 30)} fill="#FFF0B0" /></g></g>;
};
export const Khoi: React.FC<{ x: number; y: number; h?: number; o?: number; w?: number }> = ({ x, y, h = 420, o = 0.3, w = 9 }) => { const f = useCurrentFrame(); return <g fill="none" stroke="#F6EFE6" strokeLinecap="round" opacity={o}>{[0, 1, 2].map((i) => <path key={i} strokeWidth={w - i * 2} d={`M${x + i * 11 - 11} ${y} q${Math.sin(f / 18 + i) * 40} -${h * 0.25} 0 -${h * 0.5} t${Math.sin(f / 22 + i * 2) * 46} -${h * 0.5}`} />)}</g>; };
/** tàn giấy cháy bay lên */
export const Tan: React.FC<{ x: number; y: number; n?: number; h?: number; w?: number }> = ({ x, y, n = 26, h = 1000, w = 300 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const u = (r01(i, 2) + f / (110 + r01(i, 4) * 90)) % 1, a = x + (r01(i, 3) - 0.5) * w * (0.4 + u * 1.6) + Math.sin(f / 14 + i) * 26; return <path key={i} d="M-9 -5 L6 -8 L10 5 L-6 8Z" transform={`translate(${a} ${y - u * h}) rotate(${f * 4 + i * 40}) scale(${0.8 + r01(i, 7)})`} fill={i % 3 ? "#FFB04A" : "#6A5A58"} opacity={(1 - u) * 0.95} />; })}</g>; };
/** bụi, hạt nắng bay lơ lửng */
export const Bui: React.FC<{ n?: number; c?: string; o?: number }> = ({ n = 22, c = "#FFE8B0", o = 0.5 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const u = (r01(i, 5) + f / 380) % 1; return <circle key={i} cx={r01(i, 6) * W + Math.sin(f / 30 + i) * 22} cy={1500 - u * 1300} r={2 + r01(i, 7) * 4} fill={c} opacity={o * Math.sin(u * 3.14)} />; })}</g>; };
/** cột điện hoặc cột gỗ */
export const MayTroi: React.FC<{ y?: number; c?: string; o?: number }> = ({ y = 260, c = "#FFFFFF", o = 0.85 }) => { const f = useCurrentFrame(); return <g fill={c} opacity={o}>{[[160, 0, 1], [720, 110, 0.8], [980, -60, 0.6]].map(([x, dy, s], i) => <path key={i} transform={`translate(${((x + f * 0.5) % 1300) - 100} ${y + dy}) scale(${s})`} d="M-120 30 Q-150 -20 -90 -26 Q-70 -80 0 -62 Q50 -96 90 -40 Q150 -40 130 20 Q120 36 90 34 H-90 Q-112 38 -120 30Z" />)}</g>; };
