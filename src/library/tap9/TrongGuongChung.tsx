import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, DaiToi, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { DA_GIANG, L, SON_DO, SON_DO_D, SON_NHAT, useUid, vach } from "./TrongGuongNguoi";

/* Đồ vật dùng chung tập "Người thứ hai trong gương" (nguoi-trong-guong). Gốc tọa độ ghi ở từng món.
 * GƯƠNG TRÒN khung gỗ gụ chạm cánh sen (vật chủ đạo), GHẾ GỖ tựa ba nan (một dáng nhìn trước, một dáng nhìn sau), THỎI SON vỏ đen viền vàng, BÀN TAY bốn ngón sơn một ngón chưa (ngón TRỎ),
 * VALI HAI NGĂN băng trắng / băng đỏ, HOA HỒNG trắng, RÈM vải nhà tang lễ, BÓNG ĐÈN tường.
 * Bảng màu tập: phòng trang điểm vàng nghệ nhạt + gỗ gụ + xanh két; nhà tang lễ trắng xám lạnh; Hồ Tây tím hồng chiều; trong phủ son + xanh lam sứ, vòm nguyệt tròn. Điểm nhấn duy nhất: ĐỎ CAM của thỏi son. */
export { Chieu, DaiToi, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas, L };
export const FONT = "Be Vietnam Pro, sans-serif";
export const GU = "#6E3524", GU_D = "#46200F", GU_S = "#A05A3C", TUONG = "#E3C88E", TUONG_D = "#C6A566", KIM = "#EFC24A", SON = "#B02A20", SON_D = "#741711", LANH = "#D6DEE2", LANH_D = "#AAB8C0", SU = "#3E6FA0";

/* ---------- THỎI SON ---------- */
/** thỏi son dựng đứng: gốc = giữa đáy vỏ, cao ~210. mau = màu son; nap: đậy nắp; gay: thân son gãy (mẩu gãy rơi cạnh nếu roi); gia: miếng dán giá còn trên vỏ; ra 0–1 son vặn lên */
export const ThoiSon: React.FC<{ x: number; y: number; s?: number; r?: number; mau?: string; nap?: boolean; gay?: boolean; gia?: boolean; ra?: number; roi?: boolean; tu?: boolean }> = ({ x, y, s = 1, r = 0, mau = SON_NHAT, nap, gay, gia, ra = 1, roi, tu }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    {!nap && <g>
      <g transform={`translate(0 ${(1 - ra) * 60})`}>
        {gay ? <g><path d="M-20 -118 V-142 L-10 -150 L-2 -140 L8 -152 L20 -138 V-118Z" fill={mau} stroke={L} strokeWidth={4} />{!roi && <g transform="translate(14 -150) rotate(34)"><path d="M-20 0 L-10 -8 L0 2 L10 -8 L20 4 V-34 Q18 -62 -20 -58Z" fill={mau} stroke={L} strokeWidth={4} /></g>}</g>
          : <g><path d="M-20 -118 V-176 Q-18 -206 20 -214 V-118Z" fill={mau} stroke={L} strokeWidth={4} /><path d="M-12 -126 V-172" stroke="#FFF" strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />{tu && <path d="M-8 -190 Q8 -204 18 -204" stroke="#000" strokeOpacity={0.18} strokeWidth={5} fill="none" />}</g>}
      </g>
      <rect x={-24} y={-130} width={48} height={42} fill="#E9C766" stroke={L} strokeWidth={4} /><path d="M-14 -126 V-92" stroke="#FFF6D0" strokeWidth={5} /></g>}
    {nap && <g><path d="M-32 -92 V-206 Q0 -216 32 -206 V-92Z" fill="#26222A" stroke={L} strokeWidth={4} /><path d="M-20 -104 V-198" stroke="#FFF" strokeOpacity={0.25} strokeWidth={6} /></g>}
    <rect x={-32} y={-92} width={64} height={92} rx={4} fill="#26222A" stroke={L} strokeWidth={4} /><rect x={-32} y={-92} width={64} height={14} fill="#E9C766" stroke={L} strokeWidth={3} /><path d="M-20 -70 V-8" stroke="#FFF" strokeOpacity={0.22} strokeWidth={6} />
    {gia && <g transform="translate(2 -36) rotate(-5)"><rect x={-28} y={-18} width={56} height={34} rx={3} fill="#FFF8E4" stroke={L} strokeWidth={2.6} /><text x={0} y={6} fontFamily={FONT} fontWeight={800} fontSize={20} fill="#B02A20" textAnchor="middle">185K</text></g>}
  </g>
);
/** nét son quệt tay (trên gỗ, mặt kính): gốc = đầu nét; d = path tùy, k 0–1 dài dần */
export const NetSon: React.FC<{ x: number; y: number; s?: number; r?: number; mau?: string; k?: number; o?: number }> = ({ x, y, s = 1, r = 0, mau = SON_NHAT, k = 1, o = 1 }) => { const id = useUid() + "net"; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><defs><clipPath id={id}><rect x={-40} y={-90} width={40 + 440 * k} height={180} /></clipPath></defs><g clipPath={`url(#${id})`}><path d="M0 -14 Q70 -30 160 -18 T340 -20 L400 -6 Q340 2 260 6 T90 14 Q20 18 0 10 Q-10 0 0 -14Z" fill={mau} /><path d="M20 -8 Q120 -20 240 -10 T380 -8 M30 4 Q140 -4 280 2" stroke="#FFF" strokeOpacity={0.35} strokeWidth={4} fill="none" /></g></g>; };
/** dấu môi (trên cánh hoa, mặt kính): gốc = giữa môi, rộng ~120 */
export const DauMoi: React.FC<{ x: number; y: number; s?: number; r?: number; mau?: string; o?: number }> = ({ x, y, s = 1, r = 0, mau = SON_DO, o = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><path d="M-60 0 Q-34 -30 -14 -26 Q0 -14 14 -26 Q34 -30 60 0 Q36 -4 0 -4 Q-36 -4 -60 0Z" fill={mau} /><path d="M-56 6 Q0 2 56 6 Q34 38 0 38 Q-34 38 -56 6Z" fill={mau} />{[-36, -22, -8, 8, 22, 36].map((c) => <path key={c} d={`M${c} ${-20 + Math.abs(c) * 0.3} v12 M${c * 0.9} 10 v${20 - Math.abs(c) * 0.3}`} stroke="#FFF" strokeOpacity={0.4} strokeWidth={2.6} strokeLinecap="round" />)}</g>;

/* ---------- BÀN TAY ---------- */
/** BÀN TAY GIÁNG (mu bàn tay, tay TRÁI): gốc = cổ tay, ngón hướng XUỐNG (+y), ngón cái bên PHẢI khung như thấy trong gương; nhìn thẳng ngoài đời thì `lat`.
 *  Móng: cái, giữa, áp út, út đã sơn đỏ; ngón TRỎ (cạnh ngón cái) chưa sơn. dang: "tha" thả bốn ngón · "chi" trỏ chỉ xuống, ba ngón gập (móng vẫn thấy). ao = màu ống tay */
export const BanTay: React.FC<{ x: number; y: number; s?: number; r?: number; lat?: boolean; dang?: "tha" | "chi"; da?: string; ao?: string; mong?: string; duoi?: number }> = ({ x, y, s = 1, r = 0, lat, dang = "tha", da = DA_GIANG, ao = "#B4A8D4", mong = SON_DO, duoi = 1 }) => {
  const Ngon: React.FC<{ cx: number; cy: number; w: number; h: number; g: number; son: boolean }> = ({ cx, cy, w, h, g, son }) => <g transform={`translate(${cx} ${cy}) rotate(${g})`}><rect x={-w / 2} y={-10} width={w} height={h + 10} rx={w / 2} fill={da} stroke={L} strokeWidth={5} /><path d={`M${-w * 0.26} ${h * 0.42} q${w * 0.26} 6 ${w * 0.52} 0 M${-w * 0.24} ${h * 0.47} q${w * 0.24} 5 ${w * 0.48} 0`} stroke={L} strokeOpacity={0.4} strokeWidth={2.4} fill="none" />
    <path d={`M${-w * 0.33} ${h - w * 0.95} Q0 ${h - w * 1.2} ${w * 0.33} ${h - w * 0.95} V${h - w * 0.3} Q0 ${h + w * 0.12} ${-w * 0.33} ${h - w * 0.3}Z`} fill={son ? mong : "#F6E4DC"} stroke={L} strokeWidth={3} />{son ? <path d={`M${-w * 0.15} ${h - w * 0.85} V${h - w * 0.35}`} stroke="#FFF" strokeOpacity={0.7} strokeWidth={3.4} strokeLinecap="round" /> : <path d={`M${-w * 0.24} ${h - w * 0.3} Q0 ${h} ${w * 0.24} ${h - w * 0.3}`} stroke="#FFF" strokeWidth={3} fill="none" />}</g>;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round">
    <path d={`M-40 6 L-52 ${-320 * duoi} H52 L40 6Z`} fill={ao} stroke={L} strokeWidth={6} />
    <path d="M-36 -10 H36 V30 H-36Z" fill={da} stroke={L} strokeWidth={5} /><path d="M-46 -26 H46 V8 Q0 18 -46 8Z" fill={ao} stroke={L} strokeWidth={6} />
    {/* ngón cái */}<Ngon cx={50} cy={64} w={32} h={96} g={dang === "chi" ? 14 : -34} son />
    <path d="M-36 24 Q-62 60 -60 122 Q-30 142 0 140 Q38 140 58 118 Q62 60 36 24Z" fill={da} stroke={L} strokeWidth={5} />
    {dang === "tha" ? <g><Ngon cx={-46} cy={118} w={26} h={92} g={9} son /><Ngon cx={-17} cy={130} w={29} h={122} g={3} son /><Ngon cx={14} cy={132} w={30} h={134} g={-2} son /><Ngon cx={44} cy={120} w={29} h={118} g={-8} son={false} /></g>
      : <g><Ngon cx={-46} cy={104} w={28} h={62} g={6} son /><Ngon cx={-17} cy={110} w={31} h={72} g={2} son /><Ngon cx={14} cy={112} w={32} h={74} g={0} son /><Ngon cx={45} cy={112} w={30} h={136} g={-3} son={false} /></g>}
    <path d="M-34 60 Q-34 90 -40 112 M-10 56 Q-8 90 -12 120 M18 58 Q18 90 18 120" stroke={L} strokeOpacity={0.16} strokeWidth={4} fill="none" />
  </g>;
};
/** bàn tay cầm nắm (ảnh cận): gốc = chỗ kẹp giữa ngón cái và ngón trỏ, cánh tay kéo về hướng +y theo r */
export const TayCam: React.FC<{ x: number; y: number; s?: number; r?: number; da: string; ao: string; lat?: boolean; lop?: "sau" | "truoc" }> = ({ x, y, s = 1, r = 0, da, ao, lat, lop }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round">
  {lop !== "truoc" && <g><path d="M10 210 L-30 2400 H230 L150 200Z" fill={ao} stroke={L} strokeWidth={7} /><path d="M4 214 Q80 236 158 204 L152 164 Q80 190 4 172Z" fill={ao} stroke={L} strokeWidth={7} /><path d="M20 180 Q-22 110 -14 50 Q20 -10 80 6 Q140 30 146 110 Q148 150 140 176 Q80 196 20 180Z" fill={da} stroke={L} strokeWidth={7} />
    {[[40, -6], [58, 22], [70, 52]].map(([a, b], i) => <path key={i} d={`M${a + 40} ${b + 10} Q${a} ${b - 22} ${a - 46} ${b + 6} Q${a - 56} ${b + 26} ${a - 36} ${b + 32} Q${a} ${b + 24} ${a + 44} ${b + 40}Z`} fill={da} stroke={L} strokeWidth={6} />)}</g>}
  {lop !== "sau" && <path d="M10 130 Q-34 90 -26 24 Q-22 -4 0 -4 Q18 0 14 28 Q14 60 44 92Z" fill={da} stroke={L} strokeWidth={6} />}
</g>;

/* ---------- GƯƠNG TRÒN, GHẾ, ĐÈN ---------- */
/** GƯƠNG TRÒN: tâm (x,y), bán kính lòng gương R; children = hình phản chiếu (tọa độ khung), vet: vệt son còn trên mặt kính (điểm và cỡ) */
export const GuongTron: React.FC<{ x: number; y: number; r: number; children?: React.ReactNode; kinh?: React.ReactNode; nen?: string }> = ({ x, y, r, children, kinh, nen = "#A98F62" }) => { const id = useUid() + "guong", n = 32; return <g strokeLinejoin="round"><defs><clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath></defs>
  <ellipse cx={x + 14} cy={y + 26} rx={r + 74} ry={r + 70} fill="#000" opacity={0.22} />
  <circle cx={x} cy={y} r={r + 66} fill={GU} stroke={L} strokeWidth={7} />
  {vach(n).map((_, i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 360) / n}) translate(0 ${-r - 34})`}><path d="M0 -24 Q26 -6 0 26 Q-26 -6 0 -24Z" fill={i % 2 ? GU_S : "#8A4830"} stroke={GU_D} strokeWidth={4} /><path d="M0 -14 V14" stroke={GU_D} strokeWidth={2.4} /></g>)}
  <circle cx={x} cy={y} r={r + 12} fill={KIM} stroke={L} strokeWidth={6} /><circle cx={x} cy={y} r={r} fill={nen} />
  <g clipPath={`url(#${id})`}>{children}
    {/* bóng loáng mặt kính */}<path d={`M${x - r * 0.95} ${y - r * 0.1} L${x - r * 0.1} ${y - r} H${x + r * 0.12} L${x - r * 0.95} ${y + r * 0.2}Z`} fill="#FFF" opacity={0.1} /><path d={`M${x + r * 0.35} ${y + r} L${x + r} ${y + r * 0.25} V${y + r * 0.36} L${x + r * 0.5} ${y + r}Z`} fill="#FFF" opacity={0.09} />{kinh}</g>
  <circle cx={x} cy={y} r={r} fill="none" stroke={L} strokeWidth={6} />
</g>; };
/** GHẾ GỖ nhìn TRƯỚC (thấy mặt ngồi, tựa ở sau): gốc = giữa mép trước mặt ghế; tựa cao 270. phan: "tua" chỉ lưng tựa (vẽ sau người) · "mat" mặt ghế và chân */
export const GheTruoc: React.FC<{ x: number; y: number; s?: number; phan?: "tua" | "mat" }> = ({ x, y, s = 1, phan }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  {phan !== "mat" && <g>{[-74, 74].map((c) => <rect key={c} x={c - 11} y={-290} width={22} height={270} rx={6} fill={GU} stroke={L} strokeWidth={5} />)}<path d="M-92 -300 Q0 -330 92 -300 V-262 Q0 -290 -92 -262Z" fill={GU_S} stroke={L} strokeWidth={5} />{[-34, 0, 34].map((c) => <rect key={c} x={c - 9} y={-276} width={18} height={222} fill={GU_S} stroke={L} strokeWidth={4} />)}<path d="M-74 -100 H74 V-78 H-74Z" fill={GU} stroke={L} strokeWidth={4} /></g>}
  {phan !== "tua" && <g>{[-84, 84].map((c) => <rect key={c} x={c - 12} y={20} width={24} height={190} fill={GU_D} stroke={L} strokeWidth={5} />)}<path d="M-84 -50 H84 L104 0 H-104Z" fill={GU_S} stroke={L} strokeWidth={5} /><path d="M-60 -34 H56 M-72 -16 H74" stroke={GU} strokeWidth={3} opacity={0.7} /><rect x={-104} y={0} width={208} height={26} fill={GU} stroke={L} strokeWidth={5} /></g>}
</g>;
/** GHẾ GỖ nhìn SAU LƯNG (tiền cảnh, ngoài gương): gốc = giữa chân sau; tựa ở gần, mặt ngồi TRỐNG thấy qua nan. cao ~560 */
export const GheSau: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cx={0} cy={0} rx={130} ry={20} fill="#000" opacity={0.25} />
  {[-66, 66].map((c) => <rect key={c} x={c - 10} y={-280} width={20} height={250} fill={GU_D} stroke={L} strokeWidth={5} />)}
  <path d="M-78 -340 H78 L104 -276 H-104Z" fill={GU_S} stroke={L} strokeWidth={5} /><path d="M-60 -318 H58 M-74 -298 H74" stroke={GU} strokeWidth={3} opacity={0.8} /><rect x={-104} y={-276} width={208} height={28} fill={GU} stroke={L} strokeWidth={5} />
  {[-94, 94].map((c) => <rect key={c} x={c - 14} y={-580} width={28} height={580} rx={7} fill={GU} stroke={L} strokeWidth={6} />)}{[-94, 94].map((c) => <path key={c} d={`M${c - 5} -560 V-20`} stroke={GU_S} strokeWidth={5} opacity={0.7} />)}
  {[-42, 0, 42].map((c) => <rect key={c} x={c - 11} y={-540} width={22} height={150} fill={GU_S} stroke={L} strokeWidth={4} />)}<path d="M-94 -400 H94 V-372 H-94Z" fill={GU} stroke={L} strokeWidth={5} />
  <path d="M-116 -590 Q0 -628 116 -590 V-540 Q0 -574 -116 -540Z" fill={GU_S} stroke={L} strokeWidth={6} /><path d="M-94 -574 Q0 -604 94 -574" stroke="#FFF" strokeOpacity={0.2} strokeWidth={5} fill="none" />
</g>;
/** đèn tường bóng tròn (hai bên gương): gốc = giữa bóng */
export const DenTuong: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => { const f = useCurrentFrame(), n = k * (0.92 + 0.08 * Math.sin(f / 5 + x)); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-26 92 H26 L18 44 H-18Z" fill={KIM} stroke={L} strokeWidth={5} /><path d="M0 92 q0 40 30 46" stroke={L} strokeWidth={10} fill="none" /><path d="M0 92 q0 40 30 46" stroke="#C89A3A" strokeWidth={5} fill="none" /><circle r={52} fill="#FFF0B8" stroke={L} strokeWidth={5} /><circle r={30} fill="#FFFBE6" /><Quang x={0} y={0} r={430} k={n} c="#FFD070" /></g>; };
/** bụi sáng trôi trong nắng, đèn */
export const Bui: React.FC<{ n?: number; c?: string; y0?: number; y1?: number }> = ({ n = 16, c = "#FFF2C8", y0 = 200, y1 = 1500 }) => { const f = useCurrentFrame(); return <g fill={c}>{vach(n).map((_, i) => <circle key={i} cx={r01(i, 5) * 1080 + Math.sin(f / 30 + i) * 26} cy={y0 + ((r01(i, 6) * (y1 - y0) - f * (0.4 + r01(i, 7) * 0.6)) % (y1 - y0) + (y1 - y0)) % (y1 - y0)} r={2 + r01(i, 8) * 4} opacity={0.2 + 0.3 * Math.abs(Math.sin(f / 26 + i))} />)}</g>; };

/* ---------- VALI, HOA, RÈM ---------- */
/** VALI TRANG ĐIỂM hai ngăn mở: gốc = giữa mép trước đáy; rộng ~960·s. Ngăn trái dán băng TRẮNG, ngăn phải băng ĐỎ. sang: "trang" | "do" ngăn đang nói sáng lên */
export const Vali: React.FC<{ x: number; y: number; s?: number; sang?: "trang" | "do" }> = ({ x, y, s = 1, sang }) => { const Ngan: React.FC<{ x0: number; bang: string; vien: string; mau: string[]; mo?: boolean }> = ({ x0, bang, vien, mau, mo }) => <g transform={`translate(${x0} 0)`}>
  <path d="M0 -300 H450 L470 -40 H-10Z" fill="#4A4652" stroke={L} strokeWidth={6} /><path d="M14 -284 H436 L452 -56 H4Z" fill="#2E2B34" />
  {/* hàng hộp phấn */}{vach(3).map((_, i) => <g key={i} transform={`translate(${74 + i * 100} -236)`}><ellipse rx={44} ry={26} fill="#EDE7DC" stroke={L} strokeWidth={4} /><ellipse rx={32} ry={18} fill={mau[i]} stroke={L} strokeWidth={2.6} /><path d="M-16 -4 q16 -8 30 0" stroke="#FFF" strokeOpacity={0.6} strokeWidth={4} fill="none" /></g>)}
  {/* son nằm */}{vach(4).map((_, i) => <g key={i} transform={`translate(${40 + i * 62} -112) scale(0.5)`}><ThoiSon x={0} y={0} mau={mau[(i + 1) % mau.length]} nap={i % 2 === 1} /></g>)}
  {/* chổi */}{vach(5).map((_, i) => <g key={i} transform={`translate(${306 + i * 28} -70) rotate(${-8 + i * 4})`}><path d="M-5 0 V-86 H5 V0Z" fill="#8A5A34" stroke={L} strokeWidth={3} /><rect x={-7} y={-104} width={14} height={20} fill="#D8D8DC" stroke={L} strokeWidth={2.6} /><path d="M-9 -104 Q-15 -146 0 -154 Q15 -146 9 -104Z" fill={["#D8B08A", "#8A5A44", "#F0D8C8", "#5A3A34", "#E8C0A0"][i]} stroke={L} strokeWidth={3} /></g>)}
  <path d="M-10 -40 H470 L474 0 H-14Z" fill="#5C5766" stroke={L} strokeWidth={6} /><rect x={40} y={-34} width={380} height={26} fill={bang} stroke={vien} strokeWidth={3} />{mo && <rect x={-14} y={-304} width={488} height={304} fill="#0E0A18" opacity={0.55} />}</g>;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cx={0} cy={6} rx={520} ry={26} fill="#000" opacity={0.25} />
    {/* nắp */}<path d="M-470 -300 L-440 -640 Q0 -676 440 -640 L470 -300Z" fill="#5C5766" stroke={L} strokeWidth={7} /><path d="M-440 -320 L-414 -610 Q0 -640 414 -610 L440 -320Z" fill="#8E7F92" stroke={L} strokeWidth={4} /><path d="M-60 -330 L-40 -606 H40 L60 -330Z" fill="#DCE8EE" stroke={L} strokeWidth={4} /><path d="M-36 -590 L-10 -590 L-44 -360Z" fill="#FFF" opacity={0.5} />{[-300, 240].map((c) => <g key={c}><path d={`M${c} -330 V-540 h110 V-330Z`} fill="#A893AC" stroke={L} strokeWidth={4} /><path d={`M${c + 20} -540 l10 -50 h20 l8 50 M${c + 70} -540 l4 -40 h16 l6 40`} fill="#F0D8C8" stroke={L} strokeWidth={3} /></g>)}
    <Ngan x0={-470} bang="#FBFBF6" vien="#9A9A9A" mau={["#F2E4D8", "#EBD4C6", "#F6EEE8", SON_NHAT, "#E8C4C0"]} mo={sang === "do"} /><Ngan x0={6} bang="#E2231A" vien="#8A100A" mau={["#F6C8B8", "#F08A8A", "#C82A3A", "#D8204A", SON_DO_D]} mo={sang === "trang"} />
  </g>; };
/** BÔNG HỒNG TRẮNG: gốc = tâm hoa; canh: cành xuống dưới; moi: dấu son đỏ cam trên cánh (0–1) */
export const HoaHong: React.FC<{ x: number; y: number; s?: number; r?: number; moi?: number; canh?: boolean }> = ({ x, y, s = 1, r = 0, moi = 0, canh = true }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  {canh && <g><path d="M0 60 Q10 200 -10 380" stroke={L} strokeWidth={18} fill="none" /><path d="M0 60 Q10 200 -10 380" stroke="#4E8A4A" strokeWidth={10} fill="none" />{[[4, 200, 1], [0, 270, -1]].map(([a, b, k]) => <path key={b} d={`M${a} ${b} q${k * 60} -60 ${k * 130} -30 q${k * -50} 60 ${k * -130} 30Z`} fill="#5C9C54" stroke={L} strokeWidth={5} />)}</g>}
  <path d="M-70 60 Q-20 100 0 60 Q20 100 70 60 Q30 40 0 44 Q-30 40 -70 60Z" fill="#5C9C54" stroke={L} strokeWidth={5} />
  {[[-78, -6, -26], [78, -6, 26], [-46, 44, -60], [46, 44, 60]].map(([a, b, g], i) => <ellipse key={i} cx={a} cy={b} rx={56} ry={74} fill="#F1EDE4" stroke={L} strokeWidth={5} transform={`rotate(${g} ${a} ${b})`} />)}
  <path d="M-86 -10 Q-90 -100 0 -106 Q90 -100 86 -10 Q80 74 0 78 Q-80 74 -86 -10Z" fill="#FBF9F2" stroke={L} strokeWidth={5} />
  <path d="M-52 -40 Q-40 -86 6 -82 Q56 -74 48 -28 Q40 6 0 2 Q-36 -2 -30 -34 Q-20 -58 6 -54 Q26 -48 18 -28" stroke="#C9C2B0" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-86 -6 Q-40 26 0 14 Q50 28 86 -8" stroke="#C9C2B0" strokeWidth={5} fill="none" />
  {moi > 0 && <DauMoi x={2} y={42} s={0.56} r={-6} o={moi} />}
</g>;
/** RÈM vải nhà tang lễ: từ (x,y) rộng w, cao h, nếp đứng, lay nhẹ */
export const Rem: React.FC<{ x: number; y: number; w: number; h: number; c?: string; d?: string }> = ({ x, y, w, h, c = "#EEF2F2", d = "#B4C4CA" }) => { const f = useCurrentFrame(), n = Math.max(4, Math.round(w / 56)); return <g strokeLinejoin="round"><path d={`M${x - 30} ${y} H${x + w + 30}`} stroke={L} strokeWidth={16} /><path d={`M${x - 30} ${y} H${x + w + 30}`} stroke="#9AA6AE" strokeWidth={9} /><path d={`M${x} ${y} H${x + w} L${x + w + Math.sin(f / 26) * 8} ${y + h} ${vach(n).map((_, i) => `Q${x + w - ((i + 0.5) * w) / n + Math.sin(f / 26 + i) * 8} ${y + h + 20} ${x + w - ((i + 1) * w) / n + Math.sin(f / 26 + i) * 8} ${y + h}`).join(" ")}Z`} fill={c} stroke={L} strokeWidth={5} />{vach(n - 1).map((_, i) => <path key={i} d={`M${x + ((i + 1) * w) / n} ${y + 8} Q${x + ((i + 1) * w) / n + 8} ${y + h / 2} ${x + ((i + 1) * w) / n + Math.sin(f / 26 + i) * 8} ${y + h - 6}`} stroke={d} strokeWidth={6} fill="none" />)}{vach(n).map((_, i) => <circle key={i} cx={x + ((i + 0.5) * w) / n} cy={y} r={9} fill="#DCE2E6" stroke={L} strokeWidth={3} />)}</g>; };
/** mặt bàn gỗ vân ngang cho ảnh cận: phủ từ y0 xuống */
export const MatGo: React.FC<{ y0?: number; c?: string; d?: string }> = ({ y0 = -300, c = "#A9713F", d = "#7F5028" }) => <g><rect x={-300} y={y0} width={1680} height={2600 - y0} fill={c} />{vach(22).map((_, i) => <path key={i} d={`M-300 ${y0 + 40 + i * 106} Q${200 + r01(i, 71) * 500} ${y0 + 10 + i * 106 + r01(i, 72) * 60} 1380 ${y0 + 46 + i * 106}`} stroke={d} strokeWidth={3 + r01(i, 73) * 5} fill="none" opacity={0.55} />)}{[[260, 0.3], [820, 0.62]].map(([a, k], i) => <g key={i} fill="none" stroke={d} strokeWidth={4} opacity={0.5}><ellipse cx={a} cy={y0 + (2200 - y0) * k} rx={70} ry={20} /><ellipse cx={a} cy={y0 + (2200 - y0) * k} rx={36} ry={9} /></g>)}</g>;
