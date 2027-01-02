import React from "react";
import { useCurrentFrame } from "remotion";
import { Chu, DaiToi, len, LN, Oi, P, Quang, R, r01 } from "./GiaMuChung";
import { useUid, vach } from "./CanDiNguoi";

/* Tập "Thầy phán có căn đi xa" (can-di-xa, 23/12/2026): đồ dùng chung các file CanDi*.tsx.
 * BẢNG MÀU: ĐÊM tím chàm thẫm, đèn dây bóng tròn vàng cam (sodium) và đèn pha xe khách trắng xanh; NGÀY Nghệ An nắng gắt, trời trắng hanh, đất cát vàng đất.
 * ĐIỆN THẦY LÝ (điện nhỏ sau nhà, xóm Đồng Bãi, dựng): tường vôi hồng đất, cột xanh lá mạ, BAN ÔNG MƯỜI sơn son: cửa võng VÒM MÂY vàng (không phải hình quạt),
 *   khám buông rèm vàng, tượng nhỏ áo vàng (không rõ mặt), QUẠT GIẤY khép đặt ngang trên ban, bát hương men lam, hai đèn thờ dầu.
 * BA MƯƠI CÁI VALI nhiều màu, mỗi cái buộc dải ruy băng đỏ ở quai. HỒ SƠ: bìa nhựa xanh trong, ảnh thẻ ghim góc phải. */
export { Chu, DaiToi, len, LN, Oi, P, Quang, R, r01 };

export type Gio = "ngay" | "trua" | "chieu" | "dem" | "khuya" | "som";
export const gioOf = (has: (k: string) => boolean, d: Gio = "ngay"): Gio => (["trua", "chieu", "dem", "khuya", "som", "ngay"] as Gio[]).find((k) => has(k)) ?? d;
export const toiOf = (g: Gio) => g === "dem" || g === "khuya";
const TROI: Record<Gio, string[]> = { ngay: ["#8EC4E0", "#D4E8EE", "#FBF4DC"], trua: ["#B8D8EA", "#EAF0EC", "#FFF6D8"], chieu: ["#7A7AB8", "#E8A080", "#FFD08A"], dem: ["#0C0A22", "#1E1844", "#3A2A5E"], khuya: ["#07061A", "#141034", "#261E48"], som: ["#4E5A98", "#D898A8", "#FFD8A0"] };
/** trời: đêm tím chàm có sao, ngày trắng hanh, nắng gắt */
export const Troi: React.FC<{ g: Gio; y: number; mx?: number; my?: number }> = ({ g, y, mx = 820, my = 260 }) => {
  const id = useUid(), f = useCurrentFrame(), dem = toiOf(g);
  return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{TROI[g].map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient></defs><rect x={-300} y={-300} width={1680} height={y + 420} fill={`url(#${id})`} />
    {dem && <g>{vach(40).map((_, i) => <circle key={i} cx={r01(i, 1) * 1240 - 80} cy={r01(i, 2) * y * 0.85} r={1.5 + r01(i, 3) * 2.6} fill="#F0E8FF" opacity={0.25 + 0.4 * Math.sin(f / 13 + i)} />)}<Quang x={mx} y={my} r={240} k={0.5} c="#C8B8FF" /><path d={`M${mx + 20} ${my - 64} a66 66 0 1 0 46 92 a54 54 0 0 1 -46 -92Z`} fill="#F4EEFF" /></g>}
    {!dem && <g>{(g === "trua" || g === "ngay") && <g><Quang x={mx} y={my} r={520} k={g === "trua" ? 1 : 0.8} c="#FFF8D0" /><circle cx={mx} cy={my} r={70} fill="#FFFDF0" /></g>}{g === "som" && <g><Quang x={mx} y={y - 60} r={560} k={1} c="#FFB88A" /><circle cx={mx} cy={y - 60} r={80} fill="#FFF0C8" /></g>}{g === "chieu" && <Quang x={mx} y={y - 140} r={520} k={1} c="#FFB060" />}
      {[[160, 200, 0.9], [760, 130, 0.7], [520, 340, 0.5]].map(([x, v, s], i) => <path key={i} transform={`translate(${((x + f * 0.3) % 1400) - 150} ${v}) scale(${s})`} d="M-130 26 Q-140 -26 -76 -24 Q-50 -74 14 -54 Q70 -80 100 -28 Q150 -20 128 26 Q0 40 -130 26Z" fill={g === "som" ? "#FFE0D8" : "#FFFFFF"} opacity={0.75} />)}</g>}</g>;
};
/** đèn dây bóng tròn vàng cam căng ngang (đêm tiễn đoàn) */
export const DayDen: React.FC<{ y: number; x0?: number; x1?: number; n?: number; vong?: number }> = ({ y, x0 = -100, x1 = 1180, n = 14, vong = 80 }) => { const f = useCurrentFrame(); return <g><path d={`M${x0} ${y} Q${(x0 + x1) / 2} ${y + vong * 2} ${x1} ${y}`} stroke={LN} strokeWidth={4} fill="none" />{vach(n).map((_, i) => { const u = (i + 0.5) / n, x = x0 + (x1 - x0) * u, yy = y + vong * 4 * u * (1 - u) + 14, c = ["#FFB347", "#FFD86A", "#FF8A5A"][i % 3]; return <g key={i}><Quang x={x} y={yy} r={70} k={0.55 + 0.1 * Math.sin(f / 7 + i)} c={c} /><circle cx={x} cy={yy} r={13} fill="#FFF2C8" stroke={LN} strokeWidth={3} /></g>; })}</g>; };

/* ---------- vali ---------- */
const VALI = ["#D8423A", "#2E6EC8", "#F2B530", "#3EA87A", "#8A5AC8", "#E86A9A", "#3A3E4A", "#E8E4DC", "#4AB8C8", "#C8782E"];
/** vali vỏ cứng dựng đứng; gốc = giữa đáy, cao ~200·s. i chọn màu. Quai buộc ruy băng đỏ */
export const Vali: React.FC<{ x: number; y: number; s?: number; i?: number; r?: number; toi?: number }> = ({ x, y, s = 1, i = 0, r = 0, toi = 0 }) => { const c = VALI[i % VALI.length]; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={80} ry={12} fill="#000" opacity={0.3} /><path d="M-30 -196 V-238 H30 V-196" stroke={LN} strokeWidth={9} fill="none" /><path d="M-30 -196 V-238 H30 V-196" stroke="#8A8E98" strokeWidth={4} fill="none" /><R x={-70} y={-200} w={140} h={196} f={c} k={6} r={14} />{[-34, 0, 34].map((a) => <path key={a} d={`M${a} -192 V-12`} stroke="#000" strokeWidth={4} opacity={0.18} />)}<path d="M-62 -184 V-20" stroke="#FFF" strokeWidth={8} opacity={0.25} strokeLinecap="round" /><path d="M-8 -238 q-10 22 -2 34 M6 -238 q12 20 4 32" stroke="#D8281E" strokeWidth={5} fill="none" />{[-50, 50].map((a) => <circle key={a} cx={a} cy={0} r={9} fill="#2A2A30" stroke={LN} strokeWidth={3} />)}{toi > 0 && <R x={-74} y={-242} w={148} h={250} f="#0C0A22" k={0} o={toi} r={14} />}</g>; };
/** ba mươi vali xếp năm hàng sáu cái giữa sân, phối cảnh nhìn từ cổng vào. (cx, y0) = hàng gần nhất; k thu nhỏ mỗi hàng */
export const HangVali: React.FC<{ cx?: number; y0: number; s0?: number; k?: number; dx?: number; dy?: number; toi?: number; bo?: number }> = ({ cx = 540, y0, s0 = 0.9, k = 0.8, dx = 170, dy = 120, toi = 0, bo = 0 }) => <g>{[4, 3, 2, 1, 0].map((h) => { const sc = s0 * Math.pow(k, h), y = y0 - dy * (1 - Math.pow(k, h)) / (1 - k); return <g key={h}>{vach(6).map((_, c) => h * 6 + c < bo ? null : <Vali key={c} x={cx + (c - 2.5) * dx * sc / s0} y={y} s={sc} i={h * 6 + c + h} toi={toi * (h / 6)} />)}</g>; })}</g>;

/* ---------- ban Ông Mười ---------- */
export type Den = "ngay" | "dau" | "hau" | "tat";
/** BAN ÔNG HOÀNG MƯỜI. Gốc = giữa chân bàn; rộng ~860, cao ~1050. hoSo = chồng hồ sơ ba mươi bộ trên ban. quat = quạt giấy khép đặt ngang. do = đã dỡ (trống, chỉ còn khung) */
export const BanOng: React.FC<{ x: number; y: number; s?: number; den?: Den; hoSo?: boolean; lat?: boolean; quat?: boolean; do?: boolean; khongTuong?: boolean }> = ({ x, y, s = 1, den = "ngay", hoSo, lat, quat = true, do: dO, khongTuong }) => {
  const f = useCurrentFrame(), sang = den !== "tat";
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {/* cửa võng vòm mây vàng */}<g transform="translate(0 -560)"><path d="M-400 120 V-360 Q-400 -470 -260 -470 Q-180 -540 0 -540 Q180 -540 260 -470 Q400 -470 400 -360 V120 H340 V-330 Q340 -410 240 -410 Q160 -470 0 -470 Q-160 -470 -240 -410 Q-340 -410 -340 -330 V120Z" fill="#D89A2C" stroke={LN} strokeWidth={10} />
      {[-300, -150, 0, 150, 300].map((a, i) => <path key={a} d={`M${a - 40} ${-440 + Math.abs(a) * 0.15} q20 -30 40 -8 q20 -26 40 4`} stroke="#8A4A10" strokeWidth={6} fill="none" opacity={0.7} />)}{[-370, 370].map((a) => <path key={a} d={`M${a} -300 q${a > 0 ? -14 : 14} 40 0 80 q${a > 0 ? 14 : -14} 40 0 80 q${a > 0 ? -14 : 14} 40 0 80`} stroke="#8A4A10" strokeWidth={6} fill="none" opacity={0.6} />)}
      <path d="M-340 120 V-330 Q-340 -410 -240 -410 Q-160 -470 0 -470 Q160 -470 240 -410 Q340 -410 340 -330 V120Z" fill={sang ? "#7A1A16" : "#3A0E10"} /></g>
    {/* khám rèm vàng, tượng nhỏ áo vàng không rõ mặt */}{!dO && <g transform="translate(0 -560)"><R x={-150} y={-330} w={300} h={330} f="#5A0E0E" k={8} r={10} />{!khongTuong && <g><Quang x={0} y={-150} r={200} k={sang ? 0.7 : 0.25} c="#FFD870" /><P d="M-56 0 Q-66 -120 -40 -150 H40 Q66 -120 56 0Z" f="#F4BE2E" w={5} /><path d="M-40 -100 Q0 -80 40 -100" stroke="#C8281E" strokeWidth={5} fill="none" /><ellipse cx={0} cy={-176} rx={28} ry={32} fill="#E8C49A" stroke={LN} strokeWidth={4} /><P d="M-34 -192 Q0 -236 34 -192 Q0 -206 -34 -192Z" f="#F4BE2E" w={4} /><circle cx={0} cy={-212} r={7} fill="#C8281E" /></g>}
      <path d="M-150 -330 Q-120 -150 -146 0 H-110 Q-90 -170 -100 -330Z M150 -330 Q120 -150 146 0 H110 Q90 -170 100 -330Z" fill="#F2C24A" stroke={LN} strokeWidth={4} opacity={0.95} /><path d="M-150 -330 Q0 -270 150 -330 V-300 Q0 -240 -150 -300Z" fill="#F2C24A" stroke={LN} strokeWidth={4} /></g>}
    {/* bàn hai tầng sơn son */}<R x={-400} y={-560} w={800} h={44} f="#B8281E" k={9} /><path d="M-370 -516 V-300 M370 -516 V-300" stroke={LN} strokeWidth={22} /><path d="M-370 -516 V-300 M370 -516 V-300" stroke="#9A1E18" strokeWidth={12} />
    <R x={-430} y={-300} w={860} h={46} f="#C8321E" k={9} /><R x={-410} y={-254} w={820} h={254} f="#8E1E18" k={9} /><path d="M-390 -226 H390 M-390 -208 H390" stroke="#F2C24A" strokeWidth={5} />{[-260, 0, 260].map((a) => <g key={a}><R x={a - 90} y={-180} w={180} h={150} f="#7A1612" s="#F2C24A" k={5} /><circle cx={a} cy={-105} r={28} fill="none" stroke="#F2C24A" strokeWidth={5} /><circle cx={a} cy={-105} r={10} fill="#F2C24A" /></g>)}
    {!dO && <g>
      {/* bát hương men lam, đèn thờ, lọ hoa, mâm quả trên tầng trên */}<g transform="translate(0 -560)"><Khoi x={0} y={-90} h={360} o={sang ? 0.4 : 0.25} /><P d="M-60 0 Q-64 -50 -50 -70 H50 Q64 -50 60 0Z" f="#F2F4F8" w={6} /><path d="M-56 -36 H56" stroke="#2F62B8" strokeWidth={6} /><ellipse cy={-70} rx={52} ry={10} fill="#D8CDB4" stroke={LN} strokeWidth={5} />{[-18, 0, 18].map((a) => <path key={a} d={`M${a} -70 L${a * 1.6} -150`} stroke="#C8382E" strokeWidth={5} />)}</g>
      {[-300, 300].map((a) => <g key={a} transform={`translate(${a} -560)`}><path d="M-16 0 V-70 H16 V0Z" fill="#C8B28A" stroke={LN} strokeWidth={5} /><ellipse cy={-88} rx={20} ry={18} fill="#F6E8C8" stroke={LN} strokeWidth={4} opacity={0.9} />{den !== "tat" && <g><Quang x={0} y={-100} r={den === "dau" ? 200 : 120} k={0.8 + 0.1 * Math.sin(f / 5 + a)} c="#FFB050" /><path d={`M0 ${-96 - Math.abs(Math.sin(f / 4 + a)) * 6} q-9 -18 0 -34 q9 16 0 34Z`} fill="#FFD25A" /></g>}</g>)}
      {[-180, 180].map((a) => <g key={a} transform={`translate(${a} -560)`}><path d="M-20 0 Q-30 -40 -16 -64 H16 Q30 -40 20 0Z" fill="#F2F4F8" stroke={LN} strokeWidth={5} />{vach(5).map((_, i) => <g key={i}><path d={`M0 -64 L${(i - 2) * 18} ${-128 - (i % 2) * 18}`} stroke="#3E8A3A" strokeWidth={4} /><circle cx={(i - 2) * 18} cy={-128 - (i % 2) * 18} r={13} fill={i % 2 ? "#F4F4EE" : "#F6C22E"} stroke={LN} strokeWidth={3} /></g>)}</g>)}
      {/* tầng dưới: mâm quả, khay lễ, (quạt Ông khép đặt ngang), hồ sơ */}<g transform="translate(-260 -300)"><ellipse rx={80} ry={14} fill="#E8D8B8" stroke={LN} strokeWidth={5} />{[[-34, -20, "#F2A62E"], [0, -26, "#8ACA4A"], [34, -20, "#E8483A"], [-16, -46, "#F6D04A"], [18, -46, "#F2A62E"]].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={20} fill={c as string} stroke={LN} strokeWidth={4} />)}</g>
      {quat && <g transform="translate(230 -306) rotate(90)"><QuatKhepBan /></g>}
      {hoSo && <ChongHoSo x={-30} y={-304} s={0.9} lat={lat} toi={den === "dau"} />}
    </g>}
    {dO && <g><path d="M-360 -560 H360" stroke="#F2E6C8" strokeWidth={6} opacity={0.5} />{vach(6).map((_, i) => <circle key={i} cx={-300 + r01(i, 4) * 600} cy={-300 - r01(i, 5) * 6} r={4} fill="#C8BCA0" opacity={0.6} />)}</g>}
    {den === "dau" && <g><Quang x={-150} y={-340} r={420} k={0.9 + 0.05 * Math.sin(f / 6)} c="#FFB050" /><DenDau x={-150} y={-300} s={1.1} /></g>}
  </g>;
};
const QuatKhepBan: React.FC = () => <g strokeLinejoin="round"><path d="M-12 0 L-30 -260 Q0 -280 30 -260 L12 0Z" fill="#F2C24A" stroke={LN} strokeWidth={5} /><path d="M-30 -260 Q0 -280 30 -260 L27 -228 Q0 -244 -27 -228Z" fill="#C8281E" stroke={LN} strokeWidth={4} />{[-16, -6, 6, 16].map((a) => <path key={a} d={`M${a * 0.3} -6 L${a} -222`} stroke="#A8761E" strokeWidth={3} />)}<circle cy={-8} r={9} fill="#7A4A1E" stroke={LN} strokeWidth={3} /></g>;
/** đèn dầu hỏa bóng thủy tinh. gốc = đáy */
export const DenDau: React.FC<{ x: number; y: number; s?: number; tat?: boolean }> = ({ x, y, s = 1, tat }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><P d="M-40 0 Q-46 -30 -26 -44 H26 Q46 -30 40 0Z" f="#5AA0B8" w={5} o={0.9} /><R x={-18} y={-60} w={36} h={16} f="#C8A04A" k={4} /><P d="M-20 -60 Q-34 -100 -14 -140 H14 Q34 -100 20 -60Z" f="#F4F8F8" w={4} o={0.55} />{!tat && <path d={`M0 ${-70 - Math.abs(Math.sin(f / 4)) * 4} q-10 -20 0 -40 q10 18 0 40Z`} fill="#FFC23A" />}</g>; };
/** khói hương mảnh */
export const Khoi: React.FC<{ x: number; y: number; h?: number; o?: number }> = ({ x, y, h = 300, o = 0.35 }) => { const f = useCurrentFrame(); return <g fill="none" stroke="#F6F0FA" strokeLinecap="round" opacity={o}>{[0, 1].map((i) => <path key={i} strokeWidth={6 - i * 2} d={`M${x + i * 10} ${y} q${20 + Math.sin(f / 17 + i) * 18} ${-h * 0.3} 0 ${-h * 0.5} t${Math.sin(f / 21 + i) * 26} ${-h * 0.5}`} />)}</g>; };

/* ---------- hồ sơ ---------- */
const BIA = ["#6EB8E0", "#8ED0B8", "#F2A8C8", "#F6D06A", "#A8B8F0"];
/** CHỒNG HỒ SƠ ba mươi bộ (gốc = giữa đáy, rộng ~260·s). lat = tờ trên cùng khẽ lật sang (điềm: tiếng đọc tên) */
export const ChongHoSo: React.FC<{ x: number; y: number; s?: number; lat?: boolean; toi?: boolean; n?: number }> = ({ x, y, s = 1, lat, toi, n = 15 }) => {
  const f = useCurrentFrame(), u = lat ? ((f % 70) / 70) : 0, g = lat ? Math.sin(Math.min(1, u * 1.6) * Math.PI) : 0;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={160} ry={14} fill="#000" opacity={0.3} />
    {vach(n).map((_, i) => <g key={i} transform={`translate(${(r01(i, 3) - 0.5) * 14} ${-i * 11}) rotate(${(r01(i, 4) - 0.5) * 3})`}><R x={-130} y={-12} w={260} h={12} f={BIA[i % 5]} k={3} /><path d="M-126 -6 H126" stroke="#FFF" strokeWidth={2} opacity={0.6} /></g>)}
    <g transform={`translate(0 ${-n * 11 - 4})`}><g transform={`scale(1 ${0.34})`}><R x={-130} y={-180} w={260} h={180} f="#FBF8EE" k={7} /><R x={-130} y={-180} w={260} h={180} f={BIA[0]} k={7} o={0.3} /><R x={50} y={-166} w={64} h={80} f="#DCE8F4" k={5} /><circle cx={82} cy={-138} r={16} fill="#5A4A44" />{[-150, -120, -90, -60, -30].map((yy) => <path key={yy} d={`M-110 ${yy} H30`} stroke="#9A9AA8" strokeWidth={6} />)}</g>
      {lat && <g transform={`translate(-130 ${-g * 30}) scale(${1 - 1.6 * g} 0.34) skewY(${-g * 14}) translate(130 0)`}><R x={-130} y={-180} w={260} h={180} f="#FFFDF6" k={6} /><path d="M-110 -150 H40 M-110 -120 H60 M-110 -90 H20" stroke="#9A9AA8" strokeWidth={6} /></g>}</g>
    {toi && <g>{lat && <Quang x={0} y={-n * 11 - 40} r={180} k={0.35 * g} c="#E8E0FF" />}</g>}
  </g>;
};

/* ---------- khay lộc đi xa ---------- */
/** khay sơn đỏ, phong bì đỏ "LỘC ĐI XA" xếp xòe, để nguyên. gốc = tâm khay */
export const KhayLoc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={30} rx={250} ry={50} fill="#000" opacity={0.3} /><ellipse rx={240} ry={56} fill="#B8281E" stroke={LN} strokeWidth={8} /><ellipse cy={-6} rx={210} ry={42} fill="#8E1A14" />{vach(9).map((_, i) => <g key={i} transform={`translate(${-150 + i * 37} ${-12 - (i % 2) * 8}) rotate(${-24 + i * 6})`}><R x={-34} y={-70} w={68} h={100} f="#E8322A" k={4} r={4} /><R x={-24} y={-44} w={48} h={30} f="#F6C24A" k={0} r={3} /><path d="M-16 -30 H16" stroke="#8A1A10" strokeWidth={3} /></g>)}<g transform="translate(0 -110)"><R x={-150} y={-40} w={300} h={66} f="#FFF2C8" k={5} r={8} /><Chu x={0} y={6} s={40} c="#B8281E" a="middle" b={800} w={250}>LỘC ĐI XA</Chu></g></g>;

/* ---------- xe khách ---------- */
/** xe khách 45 chỗ nhìn chéo đầu xe; gốc = giữa đáy đầu xe. pha = bật đèn pha (vệt sáng hướng vào trong). trong = trống không (cửa kính tối, không ai) */
export const XeKhach: React.FC<{ x: number; y: number; s?: number; pha?: boolean; huong?: number; lat?: boolean }> = ({ x, y, s = 1, pha, huong = -1, lat }) => {
  const id = useUid(), f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round">
    {pha && <g><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#F2F6FF" stopOpacity={0.85} /><stop offset="1" stopColor="#C8D8FF" stopOpacity={0} /></linearGradient></defs><path d={`M-190 -90 L${huong * 1100} ${-330 + Math.sin(f / 30) * 6} L${huong * 1100} ${170 + Math.sin(f / 30) * 6} L-190 -40Z`} fill={`url(#${id})`} transform={huong < 0 ? "scale(-1 1) translate(380 0)" : undefined} opacity={0.75} /></g>}
    <ellipse cx={200} cy={10} rx={520} ry={34} fill="#000" opacity={0.4} />
    <P d="M-200 -30 V-360 Q-196 -400 -150 -404 H120 L680 -380 V-30Z" f="#ECEAF2" w={9} /><P d="M120 -404 L680 -380 V-30 H120Z" f="#D2D0DC" w={8} />
    <P d="M-184 -200 V-370 Q-180 -390 -150 -390 H104 V-200Z" f="#1E2438" w={7} /><path d="M-150 -380 L-60 -220" stroke="#6A7AA0" strokeWidth={10} opacity={0.5} />
    {vach(5).map((_, i) => <P key={i} d={`M${140 + i * 106} ${-370 + i * 1.4} H${232 + i * 106} V-210 H${140 + i * 106}Z`} f="#232A40" w={5} />)}
    <path d="M-200 -150 H680" stroke="#C8281E" strokeWidth={22} /><path d="M-200 -120 H680" stroke="#F2B530" strokeWidth={10} />
    <R x={-180} y={-110} w={280} h={52} f="#B8BEC8" k={6} r={6} />{[-150, 70].map((a) => <g key={a}><R x={a - 22} y={-100} w={64} h={34} f={pha ? "#FFFDF0" : "#E8E8D8"} k={4} r={6} />{pha && <Quang x={a + 10} y={-83} r={90} k={0.9} c="#F2F6FF" />}</g>)}
    {[[-80, 0], [520, 0]].map(([a], i) => <g key={i}><circle cx={a} cy={-22} r={52} fill="#1A1A22" stroke={LN} strokeWidth={6} /><circle cx={a} cy={-22} r={22} fill="#8A8E98" /></g>)}
  </g>;
};

/* ---------- điện thoại lớn (ảnh cận) ---------- */
/** khung điện thoại 540 × 1080 (s = 1), gốc = tâm; children vẽ trong màn (tọa độ màn: x -240..240, y -460..460) */
export const DienThoaiLon: React.FC<{ x: number; y: number; s?: number; r?: number; nen?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, nen = "#F4F6FA", children }) => { const id = useUid(); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><Quang x={0} y={0} r={620} k={0.4} c="#BFD8FF" /><R x={-270} y={-540} w={540} h={1080} f="#15161C" k={10} r={50} /><defs><clipPath id={id}><rect x={-240} y={-470} width={480} height={940} rx={14} /></clipPath></defs><g clipPath={`url(#${id})`}><rect x={-240} y={-470} width={480} height={940} fill={nen} />{children}</g><R x={-60} y={-516} w={120} h={18} f="#2A2C34" k={0} r={9} /></g>; };
/** bàn tay nhìn từ trên (gốc = cổ tay), ngón hướng theo r */
export const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; da?: string; ao?: string; kum?: boolean; run?: number }> = ({ x, y, r = 0, s = 1, da = "#B07A50", ao = "#5E86A0", kum, run = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x + Math.sin(f * 1.9) * run} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><P d="M-60 260 L-50 0 H50 L60 260Z" f={ao} w={6} /><P d={kum ? "M-50 0 Q-70 -60 -50 -120 Q0 -150 50 -120 Q70 -60 50 0Z" : "M-48 0 Q-60 -70 -46 -110 L-40 -200 Q-30 -214 -20 -200 L-16 -128 L-10 -226 Q0 -240 10 -226 L12 -130 L22 -214 Q32 -226 42 -212 L36 -116 Q60 -96 52 -40 L48 0Z"} f={da} w={5} />{kum ? <path d="M-40 -110 Q0 -128 40 -110 M-34 -80 Q0 -92 34 -80" stroke="#7A4A30" strokeWidth={3} fill="none" /> : <path d="M-46 -60 Q-80 -80 -92 -130 Q-84 -140 -72 -132 Q-60 -100 -40 -90" fill={da} stroke={LN} strokeWidth={5} />}</g>; };

/* ---------- nhà cửa ---------- */
/** quạt trần ba cánh quay */
export const QuatTran: React.FC<{ x: number; y: number; s?: number; v?: number }> = ({ x, y, s = 1, v = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -200 V-20" stroke={LN} strokeWidth={8} /><g transform={`scale(1 0.22) rotate(${f * 9 * v})`}>{[0, 120, 240].map((a) => <P key={a} t={`rotate(${a})`} d="M0 -10 L240 -30 Q260 0 240 30 L0 10Z" f="#E8E4DC" w={5} />)}</g><ellipse cy={0} rx={34} ry={20} fill="#C8C4BC" stroke={LN} strokeWidth={5} /></g>; };
/** lịch bloc treo tường (tờ to, số ngày lớn). gốc = tâm */
export const Lich: React.FC<{ x: number; y: number; s?: number; ngay?: string; thu?: string; khoanh?: boolean }> = ({ x, y, s = 1, ngay = "14", thu = "THỨ SÁU", khoanh }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><R x={-110} y={-150} w={220} h={300} f="#FBF8EE" k={6} r={6} /><R x={-110} y={-150} w={220} h={56} f="#C8281E" k={6} r={6} /><Chu x={0} y={-108} s={30} c="#FFF2C8" a="middle" b={800}>THÁNG 9</Chu><Chu x={0} y={30} s={120} c="#C8281E" a="middle" b={800}>{ngay}</Chu><Chu x={0} y={100} s={30} c="#3A3A4A" a="middle" b={700}>{thu}</Chu>{khoanh && <ellipse cx={0} cy={60} rx={100} ry={110} fill="none" stroke="#2E5AC8" strokeWidth={7} opacity={0.85} />}</g>;
/** nồi cơm điện + túi quần áo vải bạt (đồ thầy Lý dồn vào điện) */
export const NoiCom: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={120} ry={16} fill="#000" opacity={0.3} /><P d="M-90 0 V-110 Q-90 -150 -50 -160 H50 Q90 -150 90 -110 V0Z" f="#F4F2EC" w={7} /><path d="M-90 -100 H90" stroke="#C8C4BC" strokeWidth={6} /><R x={-30} y={-70} w={60} h={34} f="#E8483A" k={4} r={6} /><P d="M-60 -160 Q0 -200 60 -160" f="#E8E4DC" w={6} /><path d="M-20 -186 H20" stroke={LN} strokeWidth={10} strokeLinecap="round" /></g>;
export const TuiDo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={170} ry={18} fill="#000" opacity={0.3} /><P d="M-160 0 Q-176 -110 -120 -140 H120 Q176 -110 160 0Z" f="#4A6A5A" w={7} /><path d="M-60 -140 Q0 -210 60 -140" stroke={LN} strokeWidth={12} fill="none" /><path d="M-140 -60 H140" stroke="#3A5246" strokeWidth={6} /><path d="M-120 -140 q30 -30 50 -6" fill="#C8A87A" stroke={LN} strokeWidth={4} /><path d="M40 -136 q40 -26 70 0" fill="#8AA0C8" stroke={LN} strokeWidth={4} /></g>;
/** chiếu cói có viền đỏ, hình thang phối cảnh. q: trên trái x, trên phải x, y trên, dưới trái x, dưới phải x, y dưới */
export const Chieu: React.FC<{ q: [number, number, number, number, number, number]; c?: string }> = ({ q, c = "#E6CC88" }) => { const [a, b, y0, d, e, y1] = q; return <g strokeLinejoin="round"><path d={`M${a} ${y0} H${b} L${e} ${y1} H${d}Z`} fill={c} stroke={LN} strokeWidth={7} />{vach(10).map((_, i) => { const u = (i + 0.5) / 10, yy = y0 + (y1 - y0) * u, l = a + (d - a) * u, r = b + (e - b) * u; return <path key={i} d={`M${l} ${yy} H${r}`} stroke="#C8A458" strokeWidth={3} opacity={0.6} />; })}<path d={`M${a + 30} ${y0 + 14} H${b - 30} L${e - 40} ${y1 - 20} H${d + 40}Z`} fill="none" stroke="#C8281E" strokeWidth={8} /></g>; };

/* ---------- mặt sàn, tường ---------- */
/** sàn gạch hoa xi măng (đỏ đất ô vuông), phối cảnh từ y xuống */
export const SanHoa: React.FC<{ y: number; c?: string; v?: string; vx?: number; toi?: number }> = ({ y, c = "#C8705A", v = "#9A4E3E", vx = 540, toi = 0 }) => <g><rect x={-300} y={y} width={1680} height={2400 - y} fill={c} /><path d={`M-300 ${y} H1380`} stroke={LN} strokeWidth={8} /><g stroke={v} strokeWidth={5} opacity={0.75}>{[30, 74, 136, 220, 330, 470, 650, 880].map((k) => <path key={k} d={`M-300 ${y + k} H1380`} />)}{vach(17).map((_, i) => <path key={i} d={`M${vx + (i - 8) * 90} ${y} L${vx + (i - 8) * 320} 2400`} />)}</g>{toi > 0 && <rect x={-300} y={y} width={1680} height={2400 - y} fill="#0C0A22" opacity={toi} />}</g>;
/** nền đất cát vàng (sân, ngõ) có vệt bánh xe, sỏi */
export const DatCat: React.FC<{ y: number; c?: string; toi?: number }> = ({ y, c = "#D8B47A", toi = 0 }) => <g><rect x={-300} y={y} width={1680} height={2400 - y} fill={c} /><path d={`M-300 ${y} H1380`} stroke={LN} strokeWidth={7} />{vach(26).map((_, i) => <ellipse key={i} cx={r01(i, 7) * 1300 - 100} cy={y + 30 + r01(i, 8) * (1900 - y)} rx={6 + r01(i, 9) * 14} ry={3 + r01(i, 9) * 6} fill="#A8844A" opacity={0.6} />)}<path d={`M200 2000 Q420 ${y + 200} 470 ${y + 10} M760 2000 Q620 ${y + 200} 590 ${y + 10}`} stroke="#B8945A" strokeWidth={26} fill="none" opacity={0.5} />{toi > 0 && <rect x={-300} y={y} width={1680} height={2400 - y} fill="#0C0A22" opacity={toi} />}</g>;
/** phủ tối cả khung (đêm), màu tím chàm */
export const PhuToi: React.FC<{ k?: number }> = ({ k = 0.35 }) => <rect x={-300} y={-300} width={1680} height={2600} fill="#120E30" opacity={k} />;
export { useUid, vach };
