import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Brows, Character, Hair, LINE as LN, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";
import { Chu, Quang, r01 } from "./ToSoChung";

/* Tập "Mười tám tuổi tôi mới biết, mẹ đã khấn đem tôi ra đồng thay mẹ" (23/12/2026): đồ dùng chung của các file KhanThay*.tsx.
 * HAI BỘ ÁO XANH (áo Cô Đôi, xanh lá): bộ MỚI của tiệm = xanh non tươi, vai lá thẫm viền vàng, hoa mua tím hồng leo từ gấu, khuy vàng ·
 *   bộ CŨ của bà Nhẫn = cùng kiểu nhưng xanh rêu bạc, một miếng vá nâu kẻ ở ngực, một miếng vá lam ở vạt, gấu sờn.
 *   Mặc lên Thư: căng vai, hở khuy, lòi áo vàng bên trong. Mặc lên chị Huệ: khuy thẳng hàng, vừa khít.
 * BA ĐỜI: cùng nốt ruồi dưới khóe mắt (bên phải khung), cùng mái rẽ ngôi có lọn cong ở trán, cùng lông mày cong.
 * ĐIỆN THẦY TOẠI (nay): tường hồng san hô, rèm tím mận, vòm lá nhựa tròn viền đèn, sàn đá trắng. Ngày trước: gian vôi xanh lơ bong. */
export { clamp, Chu, FONT, P, Quang, R, r01, useHas } from "./ToSoChung";
export { Oi } from "./TungLocChung";
export { LN };
export const useUid = () => `khanThay-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
const L = "#2B2233";
export const SAN = "#F2907E", SAN2 = "#D8685E", MAN = "#6A2458", MAN2 = "#47163E", VANG = "#F4C84A", DO = "#D42A2A";
export const XM = { nen: "#66C455", dam: "#25894A", sang: "#B4E88E", vang: "#F6D052", hoa: "#D867B8" };
export const XC = { nen: "#93A57C", dam: "#637A5C", sang: "#B8C49E", vang: "#C6AE72", hoa: "#B08A9E" };
export type KieuAo = "moi" | "cu";
const mau = (k: KieuAo) => (k === "cu" ? XC : XM);

/* ---------- hoa mua, lá ---------- */
export const Mua: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = XM.hoa }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0 Q-9 -7 0 -17 Q9 -7 0 0Z" fill={c} stroke={L} strokeWidth={1.3} transform={`rotate(${a})`} />)}<circle r={3.4} fill="#FFE27A" stroke={L} strokeWidth={0.8} /></g>;
const LaN: React.FC<{ x: number; y: number; r: number; s?: number; c?: string }> = ({ x, y, r, s = 1, c = XM.sang }) => <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M0 0 Q-7 -9 0 -20 Q7 -9 0 0Z" fill={c} stroke={L} strokeWidth={1.1} />;

/* ---------- ÁO MẶC TRÊN NGƯỜI (tọa độ nhân vật) ---------- */
/** quy = đang quỳ/ngồi; cang = căng vai, hở khuy (Thư mặc); khong cang = khuy cài gọn */
export const AoTrenNguoi: React.FC<{ k?: KieuAo; quy?: boolean; cang?: boolean; dai?: boolean; lot?: string }> = ({ k = "moi", quy, cang, dai, lot = "#F2B93C" }) => {
  const m = mau(k), h = quy ? 300 : 352, cu = k === "cu";
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* gấu */}{quy ? <path d="M42 286 Q100 300 158 286 L162 300 Q100 314 38 300Z" fill={m.dam} stroke={L} strokeWidth={2.4} /> : <g><path d="M43 334 Q100 344 157 334 L160 362 Q100 371 40 362Z" fill={m.dam} stroke={L} strokeWidth={2.4} /><path d="M46 350 q9 -11 18 0 t18 0 t18 1 t18 -1 t18 0 t18 0" stroke={m.vang} strokeWidth={2.8} fill="none" /></g>}
      {/* cành hoa mua leo từ gấu lên */}<path d={quy ? "M60 292 Q76 268 70 236" : "M58 330 Q90 306 74 266 Q68 240 78 222"} stroke={m.dam} strokeWidth={3.4} fill="none" />
      {(quy ? [[70, 270, 50], [62, 250, -50]] : [[72, 310, 50], [84, 290, -40], [72, 262, 60], [66, 246, -50]]).map(([x, y, r], i) => <LaN key={i} x={x} y={y} r={r} c={m.sang} />)}
      {(quy ? [[66, 284, 1], [74, 244, 0.85]] : [[60, 322, 1.05], [84, 304, 0.9], [74, 274, 1.1], [76, 232, 0.8]]).map(([x, y, s], i) => <Mua key={i} x={x} y={y} s={s} r={i * 25} c={m.hoa} />)}
      {/* vai lá */}<path d="M57 137 Q100 125 143 137 Q146 160 126 170 Q114 164 108 178 Q100 170 92 178 Q86 164 74 170 Q54 160 57 137Z" fill={m.dam} stroke={m.vang} strokeWidth={3.2} /><path d="M57 137 Q100 125 143 137 Q146 160 126 170 Q114 164 108 178 Q100 170 92 178 Q86 164 74 170 Q54 160 57 137Z" fill="none" stroke={L} strokeWidth={0.9} />
      <Mua x={72} y={154} s={0.62} c={m.hoa} /><Mua x={128} y={154} s={0.62} r={30} c={m.hoa} />
      {/* cổ */}<path d="M84 131 Q100 146 116 131 L114 124 Q100 136 86 124Z" fill={m.vang} stroke={L} strokeWidth={2} />
      {/* thân trước */}
      {cang ? <g>
        <path d={`M99 146 Q80 196 93 ${h - 72} L95 ${h} H106 L108 ${h - 72} Q122 196 101 146Z`} fill={lot} stroke={L} strokeWidth={2.4} /><path d="M99 150 Q92 200 98 270" stroke="#C98A20" strokeWidth={1.6} fill="none" />
        {[166, 188, 210, 232].map((y, i) => { const a = [7, 10, 11, 8][i]; return <g key={y}><path d={`M${100 - a - 3} ${y} L${100 + a - 1} ${y - 2}`} stroke={m.vang} strokeWidth={2.6} /><circle cx={100 + a + 3} cy={y - 2} r={3.7} fill={m.vang} stroke={L} strokeWidth={1.4} /></g>; })}
        <g stroke={m.dam} strokeWidth={2.6} fill="none"><path d="M60 178 Q74 182 86 176 M58 194 Q72 194 84 190 M140 178 Q126 182 116 176 M142 194 Q128 194 118 190 M62 214 Q74 212 84 208 M138 214 Q126 212 118 208" /></g>
        <g stroke="#FFF" strokeWidth={2.6} opacity={0.85}><path d="M51 128 l-8 -8 M46 138 l-11 -2 M149 128 l8 -8 M154 138 l11 -2" /></g>
      </g> : <g><path d={`M100 146 V${h - 12}`} stroke={m.dam} strokeWidth={3} />{[166, 188, 210, 232, 254].filter((y) => !dai || y < 206 || y > 226).map((y) => <g key={y}><path d={`M92 ${y} H104`} stroke={m.vang} strokeWidth={2.4} /><circle cx={104} cy={y} r={3.7} fill={m.vang} stroke={L} strokeWidth={1.4} /></g>)}</g>}
      {dai && <g><path d="M53 206 H147 V226 H53Z" fill={cu ? "#5A8478" : "#1F9A86"} stroke={L} strokeWidth={2.4} /><path d="M56 216 q5 -7 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t8 0" stroke={m.vang} strokeWidth={2.4} fill="none" /><path d="M116 226 q8 24 2 50 l12 2 q8 -28 0 -52Z" fill={cu ? "#5A8478" : "#1F9A86"} stroke={L} strokeWidth={2} /></g>}
      {cu && <g><g transform="rotate(-7 124 192)"><path d="M112 180 H138 V204 H112Z" fill="#A8683E" stroke={L} strokeWidth={1.8} /><path d="M118 180 V204 M126 180 V204 M133 180 V204 M112 188 H138 M112 196 H138" stroke="#D8A066" strokeWidth={1.6} /><path d="M110 178 H140 V206 H110Z" fill="none" stroke="#FFF4DC" strokeWidth={1.8} strokeDasharray="4 3" /></g>
        {!quy && <g transform="rotate(8 130 300)"><path d="M116 286 H144 V314 H116Z" fill="#5E86B4" stroke={L} strokeWidth={1.8} /><path d="M114 284 H146 V316 H114Z" fill="none" stroke="#FFF4DC" strokeWidth={1.8} strokeDasharray="4 3" /></g>}
        <path d={quy ? "M50 306 l3 9 M70 309 l-1 8 M96 310 l2 8 M126 309 l-2 9 M148 304 l3 8" : "M48 364 l-3 9 M66 367 l2 8 M88 368 l-2 9 M112 368 l3 8 M134 366 l-2 9 M152 363 l4 8"} stroke={m.nen} strokeWidth={2.6} /></g>}
    </g>
  );
};

/* ---------- tóc, nét mặt (tọa độ đầu: tâm 100,84 bán kính 50) ---------- */
const Not = () => <circle cx={129} cy={97} r={2.9} fill="#5A2E22" />;
const LonCong: React.FC<{ c: string }> = ({ c }) => <path d="M100 48 Q88 60 94 72 Q98 78 103 73" stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" />;
/** tóc rẽ ngôi buộc thấp, đuôi tóc vắt trước vai phải khung (chị Huệ 28, 41) */
const TocHue: React.FC<{ c: string; bac?: boolean; f: number }> = ({ c, bac, f }) => <g strokeLinejoin="round" strokeLinecap="round"><path d={`M140 112 Q160 128 152 160 Q${150 + Math.sin(f / 18) * 3} 190 ${140 + Math.sin(f / 18) * 4} 206 Q128 196 131 168 Q134 140 128 122Z`} fill={c} stroke={L} strokeWidth={3} /><path d="M131 130 Q142 138 154 132" stroke="#E86A8A" strokeWidth={8} /><path d="M100 30 Q42 28 48 104 Q50 118 58 124 Q54 92 66 78 Q88 72 101 50 Q114 72 134 78 Q146 92 142 124 Q150 118 152 104 Q158 28 100 30Z" fill={c} stroke={L} strokeWidth={3} /><path d="M100 32 V50 M92 40 Q66 48 58 80 M108 40 Q134 48 142 80" stroke={bac ? "#B8AEB0" : "#5A4448"} strokeWidth={bac ? 3 : 2.2} fill="none" />{bac && <path d="M84 38 Q58 52 54 92 M118 38 Q140 50 146 88" stroke="#D8D0D0" strokeWidth={2.4} fill="none" />}<LonCong c={c} /></g>;
const TocNhan: React.FC<{ c: string; n: string }> = ({ c, n }) => <g strokeLinejoin="round" strokeLinecap="round"><circle cx={100} cy={22} r={19} fill={c} stroke={L} strokeWidth={3} /><path d="M88 18 Q100 8 112 18 M87 27 Q100 17 113 27" stroke={n} strokeWidth={2.4} fill="none" /><path d="M80 34 L122 20" stroke="#8A4A2A" strokeWidth={5} /><path d="M100 32 Q44 30 49 98 Q54 84 66 76 Q88 70 101 52 Q114 70 134 76 Q146 84 151 98 Q156 30 100 32Z" fill={c} stroke={L} strokeWidth={3} /><path d="M100 34 V52 M90 42 Q66 50 57 78 M110 42 Q134 50 143 78 M82 40 Q60 48 53 80 M118 40 Q140 48 147 80" stroke={n} strokeWidth={2.4} fill="none" /><LonCong c={c} /></g>;

const lopAo = (k: KieuAo, o: { quy?: boolean; cang?: boolean; dai?: boolean } = {}): DoTap => ({ than: ({ back }) => (back ? null : <AoTrenNguoi k={k} {...o} />) });
/** món mặc, cầm của tập (KhanThayDo.tsx xuất lại) */
export const LOP: Record<string, DoTap> = {
  khanThayNot: { dau: ({ back }) => (back ? null : <Not />) },
  /** tóc bob ngắn tới cằm, kẹp đỏ (Thư 18 tuổi) */
  khanThayBob: { dau: ({ back }) => back ? <path d="M48 70 Q46 132 58 136 H142 Q154 132 152 70Z" fill="#33222A" stroke={L} strokeWidth={3} /> : <g strokeLinejoin="round"><path d="M100 28 Q40 26 44 96 Q42 122 50 134 Q62 138 68 128 Q58 104 66 80 Q88 74 101 52 Q114 74 134 80 Q142 104 132 128 Q138 138 150 134 Q158 122 156 96 Q160 26 100 28Z" fill="#33222A" stroke={L} strokeWidth={3} /><path d="M92 38 Q64 46 56 84 M108 38 Q136 46 144 84" stroke="#6A4A50" strokeWidth={3} fill="none" strokeLinecap="round" /><LonCong c="#33222A" /><path d="M132 60 l22 12" stroke={L} strokeWidth={12} strokeLinecap="round" /><path d="M132 60 l22 12" stroke="#F0483E" strokeWidth={7} strokeLinecap="round" /></g> },
  khanThayTocHue: { dau: ({ back, f }) => (back ? null : <TocHue c="#2E2228" bac f={f} />) }, khanThayTocHue28: { dau: ({ back, f }) => (back ? null : <TocHue c="#2A1C20" f={f} />) },
  khanThayTocNhan: { dau: ({ back }) => (back ? null : <TocNhan c="#EFECE6" n="#A8A09A" />) }, khanThayTocNhanTre: { dau: ({ back }) => (back ? null : <TocNhan c="#3A2C30" n="#7A666A" />) },
  /** hai chùm tóc bé Thư 5 tuổi */
  khanThayMaiBe: { dau: ({ back }) => (back ? null : <LonCong c="#2A1C20" />) },
  khanThayMaiHue: { dau: ({ back }) => (back ? null : <LonCong c="#1F181E" />) },
  /** hoa nhí trên áo chị Huệ */
  khanThayHoaNhi: { than: ({ back }) => back ? null : <g>{[[70, 158], [90, 172], [126, 160], [112, 190], [72, 196], [94, 214], [130, 208], [70, 236], [112, 240], [134, 246]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 90, 180, 270].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 3.6} cy={Math.sin((a * Math.PI) / 180) * 3.6} r={3} fill="#FFF4FA" />)}<circle r={2} fill="#F0B030" /></g>)}<path d="M84 130 Q90 148 100 154 Q110 148 116 130" stroke="#FFF" strokeWidth={5} fill="none" /></g> },
  /** bột bánh trên tạp dề, túi */
  khanThayBot: { than: ({ back }) => back ? null : <g><path d="M78 168 Q74 144 80 132 M122 168 Q126 144 120 132" stroke="#FFF6E6" strokeWidth={7} fill="none" /><path d="M82 214 H118 V240 Q100 248 82 240Z" fill="#FFE2D0" stroke={L} strokeWidth={2} /><path d="M100 190 q-10 -12 -2 -18 q12 4 2 18 q12 -10 16 0 q-6 10 -16 0Z" fill="#66C455" stroke={L} strokeWidth={1.6} />{[[76, 184], [126, 196], [84, 204], [120, 224], [70, 150], [134, 152]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#FFF" opacity={0.95} />)}</g> },
  /** áo cánh nâu gụ của bà Nhẫn: khuy bấm, hai túi */
  khanThayAoBa: { than: ({ back }) => back ? null : <g><path d="M84 130 Q88 146 100 152 Q112 146 116 130" stroke="#F6DEC2" strokeWidth={5} fill="none" /><path d="M100 152 V260" stroke={L} strokeWidth={2.4} />{[168, 192, 216, 240].map((y) => <circle key={y} cx={100} cy={y} r={3.4} fill="#F6DEC2" stroke={L} strokeWidth={1.2} />)}<path d="M62 220 h28 v26 h-28Z M110 220 h28 v26 h-28Z" fill="none" stroke="#00000055" strokeWidth={2.6} /></g> },
  /** áo lụa mận thầy Toại: hoa văn tròn kim tuyến, chuỗi hạt to, nhẫn */
  khanThayToai: { than: ({ back }) => back ? null : <g>{[[72, 176], [128, 176], [72, 226], [128, 226], [100, 246]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={11} fill="none" stroke="#E8B848" strokeWidth={2.6} /><path d={`M${x - 6} ${y} h12 M${x} ${y - 6} v12`} stroke="#E8B848" strokeWidth={2} /></g>)}<path d="M72 134 Q74 196 100 206 Q126 196 128 134" stroke={L} strokeWidth={13} fill="none" strokeDasharray="1 11" strokeLinecap="round" /><path d="M72 134 Q74 196 100 206 Q126 196 128 134" stroke="#F0A030" strokeWidth={9} fill="none" strokeDasharray="1 11" strokeLinecap="round" /><circle cx={100} cy={212} r={8} fill="#3AA88A" stroke={L} strokeWidth={2} /></g>,
    dau: ({ back }) => back ? null : <g><path d="M52 92 Q42 62 60 46 Q54 70 60 92Z M148 92 Q158 62 140 46 Q146 70 140 92Z" fill="#4A4046" stroke={L} strokeWidth={2.4} /><path d="M72 40 Q100 26 132 42" stroke="#4A4046" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M86 100 Q93 94 100 100 Q107 94 114 100" stroke="#4A4046" strokeWidth={4.6} fill="none" strokeLinecap="round" /></g> },
  khanThayToaiCu: { than: ({ back }) => back ? null : <g><path d="M84 130 L100 152 L116 130" stroke="#5E4028" strokeWidth={5} fill="none" /><path d="M100 152 V260" stroke="#5E4028" strokeWidth={2.6} />{[170, 196, 222, 246].map((y) => <path key={y} d={`M92 ${y} h16`} stroke="#4A2E1A" strokeWidth={4} strokeLinecap="round" />)}</g>, dau: ({ back }) => back ? null : <path d="M86 100 Q93 95 100 100 Q107 95 114 100" stroke="#2A1E20" strokeWidth={4} fill="none" strokeLinecap="round" /> },
  /** thước dây vắt cổ bà chủ tiệm */
  khanThayThuoc: { truoc: () => <g fill="none"><path d="M76 134 Q70 190 76 244 M124 134 Q132 180 122 222" stroke={L} strokeWidth={12} /><path d="M76 134 Q70 190 76 244 M124 134 Q132 180 122 222" stroke="#FFE04A" strokeWidth={8} /><path d="M76 134 Q70 190 76 244 M124 134 Q132 180 122 222" stroke="#D83A2A" strokeWidth={7} strokeDasharray="2 9" /></g> },
  khanThayAoMoi: lopAo("moi"), khanThayAoMoiDai: lopAo("moi", { dai: true }), khanThayAoMoiQuy: lopAo("moi", { quy: true }), khanThayAoCang: lopAo("moi", { cang: true }),
  khanThayAoCu: lopAo("cu", { dai: true }), khanThayAoCuQuy: lopAo("cu", { quy: true, dai: true }),
  /** khăn vấn xanh giá Cô Đôi */
  khanThayKhanXanh: { dau: ({ back }) => <g strokeLinejoin="round"><path d="M44 74 Q34 14 100 10 Q166 14 156 74 Q128 46 100 47 Q72 46 44 74Z" fill="#3FA04E" stroke={L} strokeWidth={3} /><path d="M50 56 Q100 22 150 56 M56 40 Q100 12 144 40 M46 68 Q100 34 154 68" stroke="#25894A" strokeWidth={2.6} fill="none" />{!back && <><Mua x={134} y={34} s={1} /><Mua x={118} y={24} s={0.75} r={30} /></>}</g> },
  /* ---- đồ cầm tay ---- */
  khanThayPhieu: { tay: () => <g transform="translate(4 -28) rotate(6)"><path d="M-24 -34 H28 V36 H-24Z" fill="#FFF8E4" stroke={L} strokeWidth={2.6} /><path d="M-16 -22 H20" stroke="#E0486E" strokeWidth={5} /><path d="M-16 -8 H18 M-16 3 H14 M-16 14 H18 M-16 25 H6" stroke="#5A6A8A" strokeWidth={2.8} /></g> },
  khanThayGoiAo: { tay: () => <g transform="translate(0 -14)"><path d="M-46 -20 Q0 -36 48 -18 L52 22 Q0 36 -50 24Z" fill={XM.nen} stroke={L} strokeWidth={3} /><path d="M-48 -2 Q0 -16 50 2" stroke={XM.vang} strokeWidth={4} fill="none" /><path d="M-40 14 Q0 2 48 14" stroke={XM.dam} strokeWidth={6} fill="none" /><Mua x={-20} y={2} s={0.9} /><Mua x={24} y={0} s={0.7} /></g> },
  khanThayKhanDo: { tay: ({ f }) => <g><path d={`M-10 -8 Q30 -26 74 -8 Q${90 + Math.sin(f / 9) * 6} 60 ${78 + Math.sin(f / 9) * 8} 124 Q40 138 6 122 Q${-8 + Math.sin(f / 9) * 5} 50 -10 -8Z`} fill={DO} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d={`M6 114 Q40 130 ${76 + Math.sin(f / 9) * 8} 116`} stroke={VANG} strokeWidth={5} fill="none" /><path d="M14 0 Q8 60 18 108 M46 -6 Q52 60 46 114" stroke="#9A1420" strokeWidth={3} fill="none" /></g> },
  khanThayKhanXanhCam: { tay: ({ f }) => <path d={`M-16 -10 Q10 -24 34 -8 Q${40 + Math.sin(f / 10) * 5} 40 ${26 + Math.sin(f / 10) * 7} 86 L${4 + Math.sin(f / 10) * 7} 88 Q-6 40 -16 -10Z`} fill={XC.dam} stroke={L} strokeWidth={3} strokeLinejoin="round" /> },
  khanThayLaSo: { tay: () => <g transform="translate(6 -30) rotate(8)"><path d="M-26 -38 L30 -34 L26 40 L-28 36Z" fill="#E8C878" stroke={L} strokeWidth={2.8} /><path d="M-18 -26 H20 M-18 -14 H22 M-18 -2 H18 M-18 10 H20 M-18 22 H8" stroke="#7A5A2A" strokeWidth={2.6} /></g> },
  khanThayKeo: { tay: () => <g transform="translate(6 -20) rotate(-14)"><path d="M-44 -14 L-18 0 L-44 14Z M44 -14 L18 0 L44 14Z" fill="#FFF4B0" stroke={L} strokeWidth={3} strokeLinejoin="round" /><ellipse rx={23} ry={16} fill="#F0483E" stroke={L} strokeWidth={3} /><path d="M-10 -12 Q-2 0 -10 12 M6 -14 Q14 0 6 14" stroke="#FFF" strokeWidth={4} fill="none" /></g> },
  khanThayBanh: { tay: () => <g transform="translate(0 -22)"><Banh s={0.3} /></g> },
  khanThayBaLo: { than: ({ back }) => back ? null : <path d="M68 134 Q60 176 66 226 M132 134 Q140 176 134 226" stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" />, truoc: () => <path d="M68 136 Q60 176 66 222 M132 136 Q140 176 134 222" stroke="#E8604A" strokeWidth={8} fill="none" strokeLinecap="round" /> },
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-khan-con-the-me.py) ---------- */
const THU: CharacterLook = { hair: "bald", hairColor: "#33222A", skin: "#F2D0B0", shirt: "#F2B93C", pants: "#3E62A0", tap: "khanThayBob khanThayNot" };
const HUE: CharacterLook = { hair: "bald", hairColor: "#2E2228", skin: "#EBC3A0", shirt: "#A67CCB", pants: "#3A3450", tap: "khanThayHoaNhi khanThayTocHue khanThayNot" };
const NHAN: CharacterLook = { hair: "bald", hairColor: "#EFECE6", skin: "#DDB08A", shirt: "#A84E3C", pants: "#33292E", wrinkles: true, tap: "khanThayAoBa khanThayTocNhan khanThayNot" };
const TOAI: CharacterLook = { hair: "bald", hairColor: "#4A4046", skin: "#E2B088", shirt: "#7A2A66", robe: "#7A2A66", pants: "#F1ECE0", build: "stout", tap: "khanThayToai" };
const XANH = { shirt: XM.nen, robe: XM.nen, trim: XM.vang, pants: "#F6F2E8" }, REU = { shirt: XC.nen, robe: XC.nen, trim: XC.vang, pants: "#EDE8DC" };
const D = "#1F181E";
export const TL: Record<string, CharacterLook> = {
  thu: THU, thuTD: { ...THU, apron: "#FFF6E6", tap: "khanThayBot khanThayBob khanThayNot" }, thuAo: { ...THU, ...XANH, tap: "khanThayAoCang khanThayBob khanThayNot" },
  be: { hair: "haiBim", hairColor: "#2A1C20", tie: "#F0483E", skin: "#F4D4B6", shirt: "#F2B93C", pants: "#E0703A", child: true, tap: "khanThayMaiBe khanThayNot" },
  hue: HUE, hueAo: { ...HUE, ...XANH, tap: "khanThayAoMoi khanThayTocHue khanThayNot" }, hueAoQuy: { ...HUE, ...XANH, tap: "khanThayAoMoiQuy khanThayTocHue khanThayNot" },
  hue28: { ...HUE, hairColor: "#2A1C20", skin: "#F0CBAA", shirt: "#C49AD8", gaunt: true, build: "thin", tap: "khanThayHoaNhi khanThayTocHue28 khanThayNot" },
  hue18: { hair: "braid", hairColor: "#1F181E", tie: "#E86A8A", skin: "#F2CFAE", shirt: "#D8B4E8", pants: "#3E4460", tap: "khanThayHoaNhi khanThayMaiHue khanThayNot" },
  nhan: NHAN, nhanAo: { ...NHAN, ...REU, tap: "khanThayAoCu khanThayTocNhan khanThayNot" }, nhanAoQuy: { ...NHAN, ...REU, tap: "khanThayAoCuQuy khanThayTocNhan khanThayNot" },
  nhan45: { ...NHAN, skin: "#E4BA94", shirt: "#C06A4C", wrinkles: false, tap: "khanThayAoBa khanThayTocNhanTre khanThayNot" }, nhan45Ao: { ...NHAN, ...XANH, skin: "#E4BA94", wrinkles: false, tap: "khanThayAoMoiQuy khanThayTocNhanTre khanThayNot" },
  toai: TOAI, toaiCu: { hair: "short", hairColor: "#2A1E20", skin: "#DDA97E", shirt: "#A87A4A", pants: "#4A3E3A", tap: "khanThayToaiCu" },
  chu: { hair: "bun", hairColor: "#4A3034", skin: "#EFC8A4", shirt: "#E8688A", pants: "#3A3450", glasses: true, build: "stout", tap: "khanThayThuoc" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E" },
  cv1: { hair: "short", hairColor: D, skin: "#DDB088", shirt: "#2E4A8A", robe: "#2E4A8A", pants: "#F1ECE0", headwear: "khanDong" }, cv2: { hair: "short", hairColor: "#8A8486", skin: "#CE9C74", shirt: "#3A3A5A", robe: "#3A3A5A", pants: "#F1ECE0", headwear: "khanDong", wrinkles: true },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#F4E6C8", robe: "#F4E6C8", pants: "#F1ECE0", headwear: "khanVan" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#F4E6C8", robe: "#F4E6C8", pants: "#F1ECE0", headwear: "khanDong" },
  m1: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#3AA0B8", pants: "#33303A" }, m2: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#F4F0E6", pants: "#5A4A6A" },
  k1: { hair: "short", hairColor: D, skin: "#E0B48C", shirt: "#4A86C8", pants: "#33303A" }, k2: { hair: "bun", hairColor: "#5A3428", skin: "#F0CBAA", shirt: "#F0A03A", pants: "#33303A" }, k3: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D8AC88", shirt: "#5A6AA8", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#6A646A", skin: "#CE9C74", shirt: "#F0E8D8", pants: "#33303A", glasses: true }, k5: { hair: "long", hairColor: D, skin: "#EFCBAC", shirt: "#E8566A", pants: "#33303A" }, k6: { hair: "messy", hairColor: "#2A2226", skin: "#D2A078", shirt: "#8A6AB8", pants: "#33303A" }, k7: { hair: "bun", hairColor: "#8A8080", skin: "#DDB48E", shirt: "#C86A4A", pants: "#33303A", wrinkles: true },
};
export const KH = ["k2", "k1", "k5", "k3", "k4", "k7", "k6"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; talk?: boolean; r?: number; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, talk, r, them }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);

/** miệng há mà vẫn nghiêm, buồn, giận: vòm trên cong, mép trễ xuống (miệng nói chung lúc há trông như cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
/** nói từ khung tu tới khung den của cảnh */
export const mieng = (tu: number, den: number, da: string): DoTap => ({ truoc: ({ f }) => { const o = f < tu || f > den ? 0 : Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)); return o < 0.05 ? null : <MiengNghiem o={o} da={da} />; } });

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi"; nhin?: number; talk?: [number, number]; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; chiTay?: boolean };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~350. t/p = điểm bàn tay bên trái/phải KHUNG (tọa độ khung) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, talk, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, them, khongT, khongP, mieng, chiTay }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1, mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = talk && f >= talk[0] && f <= talk[1] ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g><ellipse cx={100} cy={384} rx={quy ? 66 : 54} ry={8} fill="#000" opacity={0.2} />{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />{look.apron && <path d="M70 168 H130 L136 258 H64Z" fill={look.apron} stroke={L} strokeWidth={2.5} />}
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{[73, 127].map((c) => <circle key={c} cx={c + nhin * 0.5} cy={102} r={9} fill="#E9A3A0" opacity={0.5} />)}
        <Hair look={look} />{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
      </g>
      </g>}{!tSau && T}{!pSau && Ph}
    </g>
  );
};

/* ---------- ĐỒ VẬT ---------- */
/** nền chuyển màu dọc phủ kín khung tới y */
export const Nen: React.FC<{ c: string[]; y?: number }> = ({ c, y = 2000 }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={`${(i / (c.length - 1)) * 100}%`} stopColor={k} />)}</linearGradient></defs><rect x={-200} y={-200} width={1480} height={y + 260} fill={`url(#${id})`} /></g>; };
export const May: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = "#fff", o = 0.85 }) => { const f = useCurrentFrame(); return <path transform={`translate(${x + f * 0.25} ${y}) scale(${s})`} d="M-120 30 Q-150 -20 -90 -26 Q-70 -80 0 -62 Q50 -96 90 -40 Q150 -40 130 20 Q120 36 90 34 H-90 Q-112 38 -120 30Z" fill={c} opacity={o} />; };
/** bộ áo treo trên mắc, gốc = móc treo; cao ~800, rộng ~560 */
export const AoTreo: React.FC<{ x: number; y: number; s?: number; r?: number; k?: KieuAo; moc?: boolean; bay?: number }> = ({ x, y, s = 1, r = 0, k = "moi", moc = true, bay = 1 }) => {
  const m = mau(k), f = useCurrentFrame(), w = Math.sin(f / 22 + x) * 8 * bay, cu = k === "cu";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(f / 28 + x) * 0.8 * bay}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {moc && <path d="M0 40 V10 Q0 -16 22 -10 Q34 0 22 12 M-104 78 L0 40 L104 78" stroke={L} strokeWidth={10} fill="none" />}
      <g transform="translate(0 50)">
        {[-1, 1].map((q) => <g key={q}><path d={`M${q * 88} 24 L${q * 232 + w} 330 L${q * 142 + w} 372 L${q * 92} 190Z`} fill={m.nen} stroke={L} strokeWidth={8} /><path d={`M${q * 232 + w} 330 L${q * 142 + w} 372 L${q * 132 + w} 346 L${q * 220 + w} 304Z`} fill={m.vang} stroke={L} strokeWidth={6} /></g>)}
        <path d={`M-58 -4 Q0 26 58 -4 L112 24 L100 300 L${162 + w} 744 Q${w} 776 ${-162 + w} 744 L-100 300 L-112 24Z`} fill={m.nen} stroke={L} strokeWidth={8} /><path d={`M58 20 L100 300 L${162 + w} 744 Q${130 + w} 756 ${108 + w} 758 L64 300Z`} fill="#000" opacity={0.08} />
        <path d={`M-150 ${668} Q${w} 700 ${150} 668 L${162 + w} 744 Q${w} 776 ${-162 + w} 744Z`} fill={m.dam} stroke={L} strokeWidth={7} /><path d={`M-146 716 q24 -30 48 0 t48 4 t48 2 t48 -4 t48 -4 t48 -4`} stroke={m.vang} strokeWidth={8} fill="none" />
        <path d="M-110 660 Q-20 590 -56 480 Q-84 400 -44 336" stroke={m.dam} strokeWidth={9} fill="none" />{[[-70, 600, 50], [-30, 560, -40], [-60, 480, 60], [-76, 430, -50], [-54, 372, 40]].map(([a, b, c], i) => <LaN key={i} x={a} y={b} r={c} s={2.6} c={m.sang} />)}{[[-108, 640, 2.8], [-36, 606, 2.4], [-50, 520, 2.9], [-74, 420, 2.3], [-42, 344, 2]].map(([a, b, c], i) => <Mua key={i} x={a} y={b} s={c} r={i * 23} c={m.hoa} />)}
        <path d="M-58 -4 Q0 26 58 -4 L112 24 Q118 92 76 114 Q44 100 26 136 Q0 114 -26 136 Q-44 100 -76 114 Q-118 92 -112 24Z" fill={m.dam} stroke={m.vang} strokeWidth={9} /><Mua x={-70} y={66} s={1.8} c={m.hoa} /><Mua x={70} y={66} s={1.8} r={30} c={m.hoa} /><path d="M-58 -4 Q0 40 58 -4 L48 -20 Q0 16 -48 -20Z" fill={m.vang} stroke={L} strokeWidth={6} />
        <path d={`M0 24 V${690}`} stroke={m.dam} strokeWidth={7} />{[160, 226, 380, 450, 520].map((b) => <g key={b}><path d={`M-20 ${b} H8`} stroke={m.vang} strokeWidth={6} /><circle cx={10} cy={b} r={10} fill={m.vang} stroke={L} strokeWidth={4} /></g>)}
        <path d="M-101 274 H101 V326 H-101Z" fill={cu ? "#5A8478" : "#1F9A86"} stroke={L} strokeWidth={7} /><path d="M-92 300 q12 -18 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t16 0" stroke={m.vang} strokeWidth={6} fill="none" />
        {cu && <g><g transform="rotate(-7 52 190)"><path d="M22 160 H88 V222 H22Z" fill="#A8683E" stroke={L} strokeWidth={5} /><path d="M38 160 V222 M56 160 V222 M74 160 V222 M22 180 H88 M22 202 H88" stroke="#D8A066" strokeWidth={5} /><path d="M16 154 H94 V228 H16Z" fill="none" stroke="#FFF4DC" strokeWidth={5} strokeDasharray="12 9" /></g><g transform="rotate(8 80 560)"><path d="M44 520 H122 V600 H44Z" fill="#5E86B4" stroke={L} strokeWidth={5} /><path d="M37 513 H129 V607 H37Z" fill="none" stroke="#FFF4DC" strokeWidth={5} strokeDasharray="12 9" /></g>{vach(9).map((_, i) => <path key={i} d={`M${-140 + i * 35 + w} ${750 + Math.sin((i / 8) * 3.14) * 12} l${(i % 3) * 5 - 5} 26`} stroke={m.nen} strokeWidth={8} />)}</g>}
      </g>
    </g>
  );
};
/** áo gấp vuông, gốc = giữa; rộng ~420 cao ~300 */
export const AoGap: React.FC<{ x: number; y: number; s?: number; r?: number; k?: KieuAo }> = ({ x, y, s = 1, r = 0, k = "moi" }) => { const m = mau(k); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><path d="M-212 -96 Q0 -120 212 -96 L222 130 Q0 154 -222 130Z" fill="#000" opacity={0.2} transform="translate(12 24)" /><path d="M-212 60 Q0 90 212 60 L222 130 Q0 154 -222 130Z" fill={m.dam} stroke={L} strokeWidth={8} /><path d="M-212 -126 Q0 -150 212 -126 L218 90 Q0 118 -218 90Z" fill={m.nen} stroke={L} strokeWidth={8} /><path d="M-70 -138 Q0 -96 70 -138 L160 -132 Q150 -30 40 -10 Q0 -40 -40 -10 Q-150 -30 -160 -132Z" fill={m.dam} stroke={m.vang} strokeWidth={8} /><path d="M-64 -140 Q0 -98 64 -140" stroke={m.vang} strokeWidth={15} fill="none" /><path d="M0 -100 V104" stroke={m.dam} strokeWidth={7} />{[-20, 24, 68].map((b) => <g key={b}><path d={`M-20 ${b} H8`} stroke={m.vang} strokeWidth={7} /><circle cx={12} cy={b} r={11} fill={m.vang} stroke={L} strokeWidth={4} /></g>)}<Mua x={-110} y={-84} s={2} c={m.hoa} /><Mua x={110} y={-84} s={2} c={m.hoa} /><Mua x={-150} y={40} s={2.4} c={m.hoa} /><LaN x={-116} y={52} r={70} s={2.6} c={m.sang} /><LaN x={-170} y={72} r={-150} s={2.2} c={m.sang} />{k === "cu" && <g transform="rotate(6 120 36)"><path d="M84 4 H160 V72 H84Z" fill="#A8683E" stroke={L} strokeWidth={5} /><path d="M104 4 V72 M124 4 V72 M144 4 V72 M84 26 H160 M84 50 H160" stroke="#D8A066" strokeWidth={5} /><path d="M77 -3 H167 V79 H77Z" fill="none" stroke="#FFF4DC" strokeWidth={5} strokeDasharray="12 9" /></g>}</g>; };
/** LÁ SỚ CŨ ố vàng: gốc = góc trên trái, 640 × 860. nam = mốc ghi ở góc */
export const LaSo: React.FC<{ x: number; y: number; s?: number; r?: number; ten?: string; con?: string; nho?: boolean }> = ({ x, y, s = 1, r = 0, ten = "Đoàn Thị Huệ", con = "Nguyễn Minh Thư", nho }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={16} y={20} width={640} height={860} fill="#000" opacity={0.26} /><path d="M0 8 L210 0 L430 10 L640 2 L634 300 L642 560 L632 858 L400 850 L200 862 L6 852 L10 540 L-2 260Z" fill="#EBCB80" stroke={LN} strokeWidth={9} /><path d="M34 40 H606 V820 H34Z" fill="none" stroke="#B8402A" strokeWidth={6} /><path d="M470 690 Q560 640 600 720 Q590 820 500 810 Q440 760 470 690Z M60 60 Q150 40 170 110 Q120 170 60 140Z" fill="#B98A3A" opacity={0.35} /><path d="M0 430 H640" stroke="#A87A34" strokeWidth={5} opacity={0.6} />
  {nho ? vach(8).map((_, i) => <path key={i} d={`M80 ${130 + i * 84} q20 -16 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 ${i % 3 === 2 ? "" : "t40 0 t40 0 t40 0"}`} stroke="#5A3A22" strokeWidth={9} fill="none" />) : <g><Chu x={320} y={124} s={64} b={900} a="middle" c="#A82A1E">LỜI KHẤN</Chu>
    <Chu x={74} y={220} s={42} b={600} c="#5A3A22">Con là</Chu><Chu x={214} y={220} s={46} b={800} c="#23326E" n>{ten}</Chu><Chu x={74} y={306} s={42} b={600} c="#5A3A22" w={490}>nặng căn, chưa dám ra đồng.</Chu><Chu x={74} y={392} s={42} b={600} c="#5A3A22">Xin khất,</Chu><rect x={62} y={440} width={516} height={104} fill="#F6E08A" opacity={0.8} /><Chu x={74} y={512} s={62} b={900} c="#C01E1E" n w={492}>cho con gái thay</Chu><Chu x={74} y={622} s={42} b={600} c="#5A3A22">Con gái:</Chu><Chu x={256} y={622} s={42} b={800} c="#23326E" n w={336}>{con}</Chu><Chu x={74} y={704} s={42} b={600} c="#5A3A22">lên năm tuổi.</Chu><path d="M330 770 q20 -40 40 0 t40 -6 t44 4 l60 -30" stroke="#23326E" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}</g>;
/** chiếu hoa phối cảnh: bốn góc a(trái trên) b(phải trên) c(phải dưới) d(trái dưới) */
export const Chieu: React.FC<{ q: [P2, P2, P2, P2]; n?: number; v?: string; c?: string }> = ({ q, n = 10, v = "#D8466A", c = "#F0D48C" }) => { const [a, b, g, d] = q, at = (u: number, w: number): P2 => { const l = [a[0] + (d[0] - a[0]) * w, a[1] + (d[1] - a[1]) * w], r = [b[0] + (g[0] - b[0]) * w, b[1] + (g[1] - b[1]) * w]; return [l[0] + (r[0] - l[0]) * u, l[1] + (r[1] - l[1]) * u]; }, o = (e: number) => [at(e, e), at(1 - e, e), at(1 - e, 1 - e), at(e, 1 - e)].map((p) => p.join(" ")).join(" L");
  return <g strokeLinejoin="round"><path d={`M${[a, b, g, d].map((p) => p.join(" ")).join(" L")}Z`} fill={c} stroke={LN} strokeWidth={9} />{vach(n).map((_, i) => { const w = (i + 1) / (n + 1), p = at(0, w), r = at(1, w); return <path key={i} d={`M${p} L${r}`} stroke="#C89A4A" strokeWidth={4} opacity={0.6} />; })}<path d={`M${o(0.05)}Z`} fill="none" stroke={v} strokeWidth={13} />{[[0.18, 0.2], [0.82, 0.2], [0.18, 0.8], [0.82, 0.8]].map(([u, w], i) => { const p = at(u, w), k = (0.8 + w) * 1.1; return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${k} ${k * 0.55})`}>{[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cy={-26} rx={13} ry={22} transform={`rotate(${r})`} fill={v} />)}<circle r={12} fill="#3A8A5A" /></g>; })}</g>; };
/** bánh nặn hình lá, gốc = giữa, dài ~240 */
export const Banh: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><path d="M-128 12 Q-70 -92 40 -72 Q110 -58 134 -20 Q96 66 0 78 Q-86 74 -128 12Z" fill="#E8A24A" stroke={LN} strokeWidth={9} /><path d="M-104 8 Q-56 -68 38 -54 Q90 -44 110 -18" stroke="#FFD890" strokeWidth={13} fill="none" /><path d="M-100 12 Q0 20 112 -18 M-46 12 L-20 -44 M6 14 L38 -42 M-36 16 L-8 58 M20 10 L52 44" stroke="#A8602A" strokeWidth={8} fill="none" /><path d="M-128 12 L-160 24" stroke={LN} strokeWidth={20} /><path d="M-128 12 L-160 24" stroke="#C8803A" strokeWidth={9} /></g>;
/** cây cọ: gốc = chân cây */
export const Co: React.FC<{ x: number; y: number; h?: number; s?: number; c?: string; i?: number }> = ({ x, y, h = 500, s = 1, c = "#3E9A4A", i = 0 }) => { const f = useCurrentFrame(), w = Math.sin(f / 26 + i) * 3; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round"><path d={`M0 0 Q${i % 2 ? 16 : -14} ${-h / 2} 0 ${-h}`} stroke={LN} strokeWidth={42} fill="none" /><path d={`M0 0 Q${i % 2 ? 16 : -14} ${-h / 2} 0 ${-h}`} stroke="#A8845A" strokeWidth={27} fill="none" /><g transform={`translate(0 ${-h}) rotate(${w})`}>{[-128, -84, -42, 0, 42, 84, 128].map((a, k) => <g key={a} transform={`rotate(${a})`}><path d="M0 0 V-96" stroke={LN} strokeWidth={11} /><path d="M0 -84 L-74 -140 L-48 -150 L-62 -196 L-28 -184 L-24 -232 L0 -196 L24 -232 L28 -184 L62 -196 L48 -150 L74 -140Z" fill={k % 2 ? c : "#62B858"} stroke={LN} strokeWidth={7} /></g>)}</g></g>; };
/** ngọn nến/đèn dầu nhỏ: gốc = đáy */
export const Nen1: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#FFF0D8" }) => { const f = useCurrentFrame(), a = Math.sin(f / 3 + x) * 4; return <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={-104} r={150} k={0.8} c="#FFB04A" /><rect x={-12} y={-76} width={24} height={76} fill={c} stroke={LN} strokeWidth={5} /><path d={`M0 -76 Q-15 -102 ${a} -132 Q15 -102 0 -76Z`} fill="#FFB02A" stroke={LN} strokeWidth={3} /></g>; };
