import React from "react";
import { useCurrentFrame } from "remotion";
import { Chu, DaiToi, FONT, Nen, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { L, len, useUid, vach, type P2 } from "./KhucCuaNguoi";

/* Đồ vật dùng chung tập "Khúc cua Cô quở, đêm nào cũng có xe thủng lốp" (đèo Lũng Váng, Ngân Sơn, Bắc Kạn: dựng). Gốc tọa độ ghi ở từng món.
 * MIẾU GIẢ: mới xây, sơn đỏ chói, mái đỏ viền vàng, cờ ngũ sắc, đèn chiếu led, bát hương mới chân hương còn trắng.
 * GỐC SAU SAU: cây già thân xám thẳng, lá hình sao đỏ cam (mùa đông), rễ nổi; BÁT HƯƠNG SÀNH nâu xám sứt miệng, tro cũ.
 * TIỆM VÁ LỐP: mái tôn gỉ, chồng lốp, máy nén khí bình đỏ, chậu nước thử săm, biển sơn tay "VÁ XE 24/24", viên GẠCH VỒ HOA CHANH chặn cửa.
 * Bảng màu tập: núi lam sương, nhựa đường xám đen, đỏ chói của miếu giả (đồ mới, giả) đối với đỏ cam trầm của lá sau sau và xanh lục khăn bà Nhình (cái cũ, thật). */
export { Chu, DaiToi, FONT, Nen, Oi, Quang, R, r01, Troi, useHas };

/* ---------- núi, trời, sương ---------- */
/** dãy núi Ngân Sơn nhiều lớp, sương lưng chừng. y = chân lớp gần nhất · toi: đêm · sang: sáng sớm */
export const DayNui: React.FC<{ y: number; g?: "ngay" | "dem" | "som" | "chieu" | "toi" }> = ({ y, g = "ngay" }) => {
  const f = useCurrentFrame();
  const C = { ngay: ["#9CB4C8", "#7E9CB0", "#5E8090", "#4A6A6A"], som: ["#B8C6D0", "#9AAEBC", "#7E96A4", "#62806E"], dem: ["#2A3452", "#222C46", "#1A2238", "#141C2C"], chieu: ["#B49AAA", "#8E7E96", "#6A6478", "#4E5060"], toi: ["#4A3E5E", "#3A3450", "#2C2A40", "#222234"] }[g];
  return <g>
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M-300 ${y - 330 + k * 90} ${vach(9).map((_, i) => `Q${-200 + i * 180} ${y - 470 + k * 90 - r01(i, k + 3) * 160} ${-110 + i * 180} ${y - 360 + k * 90 - r01(i, k + 7) * 60}`).join(" ")} V${y + 300} H-300Z`} fill={C[k]} />)}
    {vach(4).map((_, i) => <ellipse key={i} cx={((i * 380 + f * (0.6 + i * 0.2)) % 1700) - 300} cy={y - 260 + i * 70} rx={360} ry={34} fill={g === "dem" ? "#3A4462" : "#F2F4F2"} opacity={g === "dem" ? 0.35 : 0.45} />)}
  </g>;
};
/** sương trôi ngang toàn khung (lớp đè) */
export const Suong: React.FC<{ k?: number; y?: number; dem?: boolean }> = ({ k = 0.5, y = 900, dem }) => {
  const f = useCurrentFrame();
  return <g opacity={k}>{vach(7).map((_, i) => <ellipse key={i} cx={((i * 260 + f * (0.8 + r01(i, 2))) % 1800) - 360} cy={y + (i - 3) * 160 + Math.sin(f / 40 + i) * 20} rx={420} ry={60} fill={dem ? "#7A88A8" : "#F4F6F4"} opacity={0.35} />)}</g>;
};
/** mưa phùn: vạch mảnh xiên */
export const MuaPhun: React.FC<{ k?: number }> = ({ k = 0.5 }) => {
  const f = useCurrentFrame();
  return <g stroke="#DCE4EC" strokeWidth={2} opacity={k} strokeLinecap="round">{vach(70).map((_, i) => { const x = r01(i, 1) * 1300 - 100, y0 = (r01(i, 2) * 2000 + f * 26) % 2000 - 60; return <path key={i} d={`M${x - y0 * 0.08} ${y0} l-6 34`} />; })}</g>;
};

/* ---------- đường đèo ---------- */
/** mặt đường nhựa từ y0 xuống đáy khung, vạch giữa đứt khúc chạy cong về trái (khúc cua). toi: đêm · uot: mưa ướt bóng */
export const MatDuong: React.FC<{ y0: number; toi?: boolean; uot?: boolean; vach_?: boolean }> = ({ y0, toi, uot, vach_ = true }) => {
  const id = useUid();
  return <g>
    <defs><linearGradient id={`${id}d`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={toi ? "#1A1C24" : "#4A4C52"} /><stop offset="1" stopColor={toi ? "#2A2C34" : "#5E6066"} /></linearGradient></defs>
    <path d={`M-300 ${y0} H1380 V2300 H-300Z`} fill={`url(#${id}d)`} />
    {vach(40).map((_, i) => <circle key={i} cx={r01(i, 5) * 1080} cy={y0 + 40 + r01(i, 6) * (1900 - y0)} r={2 + r01(i, 7) * 3} fill={toi ? "#2E3038" : "#6A6C72"} />)}
    {vach_ && vach(7).map((_, i) => { const t = i / 6, yy = y0 + 30 + t * t * (1950 - y0), xx = 540 - (1 - t) * 340, w = 20 + t * 60; return <path key={i} d={`M${xx - w} ${yy} L${xx + w} ${yy + 8 + t * 20}`} stroke={toi ? "#8A8A7A" : "#E8E4D0"} strokeWidth={6 + t * 12} strokeLinecap="round" />; })}
    {uot && vach(6).map((_, i) => <ellipse key={i} cx={150 + i * 170} cy={y0 + 200 + (i % 3) * 230} rx={120} ry={14} fill="#C8D4E0" opacity={0.18} />)}
  </g>;
};
/** cọc tiêu trắng đỏ: gốc = chân cọc; s = cỡ */
export const CocTieu: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-16} y={-120} width={32} height={120} fill={toi ? "#B8BCC4" : "#F4F2EC"} stroke={L} strokeWidth={5} /><rect x={-16} y={-104} width={32} height={22} fill="#D2302A" /><rect x={-16} y={-60} width={32} height={22} fill="#D2302A" /><rect x={-10} y={-116} width={20} height={8} fill="#F8E080" opacity={toi ? 0.9 : 0.5} /><ellipse cy={2} rx={26} ry={6} fill="#000" opacity={0.25} /></g>
);
/** hàng cọc tiêu dọc mép vực từ (x0,y0) tới (x1,y1), n cọc, cỡ nhỏ dần theo xa */
export const HangCoc: React.FC<{ a: P2; b: P2; n?: number; s0?: number; s1?: number; toi?: boolean }> = ({ a, b, n = 7, s0 = 1, s1 = 0.5, toi }) => (
  <g>{vach(n).map((_, i) => { const t = i / (n - 1); return <CocTieu key={i} x={a[0] + (b[0] - a[0]) * t} y={a[1] + (b[1] - a[1]) * t} s={s0 + (s1 - s0) * t} toi={toi} />; }).reverse()}</g>
);
/** vách đá taluy (mảng đá xám xếp lớp, cỏ, bụi): đa giác cho trước */
export const VachDa: React.FC<{ d: string; toi?: boolean }> = ({ d, toi }) => {
  const id = useUid();
  return <g><defs><clipPath id={`${id}c`}><path d={d} /></clipPath></defs>
    <path d={d} fill={toi ? "#2A2E34" : "#8A8478"} stroke={L} strokeWidth={6} strokeLinejoin="round" />
    <g clipPath={`url(#${id}c)`}>{vach(26).map((_, i) => <path key={i} d={`M${r01(i, 1) * 1200 - 100} ${r01(i, 2) * 1900} l${60 + r01(i, 3) * 120} ${-20 + r01(i, 4) * 30} l${-30} ${50 + r01(i, 5) * 40}Z`} fill={toi ? "#1E2228" : ["#6E6A60", "#9E9888", "#7A7468"][i % 3]} opacity={0.8} />)}
      {vach(30).map((_, i) => <path key={`c${i}`} d={`M${r01(i, 8) * 1200 - 100} ${r01(i, 9) * 1900} q8 -30 4 -50 m-4 50 q-14 -24 -22 -34 m22 34 q16 -20 26 -26`} stroke={toi ? "#1E2A22" : "#5A7A3A"} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>
  </g>;
};

/* ---------- miếu giả ---------- */
/** miếu Cô Bé mới dựng: gốc = giữa chân nền, rộng ~420·s, cao ~460·s.
 *  xay: đang xây (khung gỗ, chưa mái, giàn giáo) · lenMai: đang lên mái · khai: chăng đèn, cờ · do: mái đỏ hạ xuống một nửa · den: đèn led sáng (đêm) */
export const Mieu: React.FC<{ x: number; y: number; s?: number; xay?: boolean; lenMai?: boolean; khai?: boolean; do_?: boolean; den?: boolean; mo?: boolean }> = ({ x, y, s = 1, xay, lenMai, khai, do_, den, mo = true }) => {
  const f = useCurrentFrame(), id = useUid(), nhap = Math.sin(f / 6) > 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <defs><linearGradient id={`${id}t`} x1="0" x2="1"><stop offset="0" stopColor="#C81E1E" /><stop offset="0.5" stopColor="#F02A22" /><stop offset="1" stopColor="#B81818" /></linearGradient></defs>
      {den && <Quang x={0} y={-220} r={520} k={0.75} c="#FF5A4A" />}
      {/* nền bê tông mới, ba bậc */}<path d="M-240 0 H240 V-36 H-240Z" fill="#C8C4BC" stroke={L} strokeWidth={6} /><path d="M-210 -36 H210 V-62 H-210Z" fill="#D8D4CC" stroke={L} strokeWidth={5} />
      {xay ? <g>
        {[-170, -60, 60, 170].map((c) => <rect key={c} x={c - 12} y={-330} width={24} height={270} fill="#A8865A" stroke={L} strokeWidth={5} />)}
        <path d="M-200 -200 H200 M-200 -300 H200" stroke="#A8865A" strokeWidth={14} /><path d="M-200 -200 L-100 -300 M100 -200 L200 -300" stroke="#8A6A40" strokeWidth={8} />
        <path d="M-180 -62 V-160 H180 V-62" fill="none" stroke="#B8B0A4" strokeWidth={10} />{vach(5).map((_, i) => <rect key={i} x={-176 + i * 72} y={-120} width={64} height={30} fill="#C86A4A" stroke={L} strokeWidth={3} />)}
      </g> : <g>
        {/* tường đỏ chói */}<rect x={-190} y={-300} width={380} height={238} fill={`url(#${id}t)`} stroke={L} strokeWidth={6} />
        {/* cửa giữa mở: trong là ban thờ, bát hương mới */}<rect x={-80} y={-250} width={160} height={188} fill={den ? "#4A0E10" : "#3A1012"} stroke={L} strokeWidth={5} />
        {mo && <g><rect x={-60} y={-150} width={120} height={30} fill="#E8B83A" stroke={L} strokeWidth={3} /><path d="M-24 -150 Q-26 -176 0 -178 Q26 -176 24 -150Z" fill="#E8C060" stroke={L} strokeWidth={3} />{[-12, -4, 4, 12].map((c) => <path key={c} d={`M${c} -176 V-200`} stroke="#F6F2E8" strokeWidth={3} />)}
          <g transform="translate(0 -205)"><circle cy={-12} r={12} fill="#F0D0B0" stroke={L} strokeWidth={2} /><path d="M-18 24 Q-16 -2 0 -2 Q16 -2 18 24Z" fill="#3AAE5A" stroke={L} strokeWidth={2} /><path d="M-12 -18 Q0 -30 12 -18" fill="#3AAE5A" stroke={L} strokeWidth={2} /></g></g>}
        {[-130, 130].map((c) => <g key={c}><rect x={c - 30} y={-250} width={60} height={150} fill="#F6D24A" stroke={L} strokeWidth={4} /><Chu x={c} y={-140} s={22} c="#B81818" a="middle" b={800}>{c < 0 ? "CÔ" : "BÉ"}</Chu></g>)}
        {/* mái đỏ hai tầng, đao cong, viền vàng */}
        {(!lenMai || f > 0) && <g transform={do_ ? "translate(0 60) rotate(-6)" : undefined} opacity={lenMai ? 1 : 1}>
          <path d="M-250 -296 Q-150 -320 0 -320 Q150 -320 250 -296 L270 -330 Q230 -316 180 -380 H-180 Q-230 -316 -270 -330Z" fill="#D8241E" stroke={L} strokeWidth={6} />
          <path d="M-250 -296 Q0 -330 250 -296" stroke="#F6C83A" strokeWidth={7} fill="none" />
          {!lenMai && <g><path d="M-170 -380 Q-100 -400 0 -400 Q100 -400 170 -380 L190 -410 Q150 -404 120 -450 H-120 Q-150 -404 -190 -410Z" fill="#E02A22" stroke={L} strokeWidth={6} /><path d="M-150 -446 H150" stroke="#F6C83A" strokeWidth={8} /><circle cy={-468} r={20} fill="#F6C83A" stroke={L} strokeWidth={4} /></g>}
          {[-270, 270].map((c) => <path key={c} d={`M${c} -330 q${c < 0 ? -20 : 20} -26 ${c < 0 ? -8 : 8} -52`} stroke="#F6C83A" strokeWidth={10} fill="none" />)}
        </g>}
        {lenMai && <g>{[-230, 230].map((c) => <g key={c}><path d={`M${c} 0 V-400`} stroke="#A8865A" strokeWidth={10} /><path d={`M${c - 40} -200 H${c + 40} M${c - 40} -320 H${c + 40}`} stroke="#A8865A" strokeWidth={8} /></g>)}</g>}
        {/* biển chữ quốc ngữ */}<rect x={-120} y={-296} width={240} height={40} fill="#F6C83A" stroke={L} strokeWidth={4} /><Chu x={0} y={-266} s={24} c="#B81818" a="middle" b={800} w={210}>MIẾU CÔ BÉ</Chu>
      </g>}
      {/* cờ ngũ sắc, đèn chiếu led */}
      {(khai || den) && !xay && <g>{[-300, 300].map((c, i) => <g key={c}><path d={`M${c} 20 V-520`} stroke={L} strokeWidth={9} /><path d={`M${c} 20 V-520`} stroke="#C8C4BC" strokeWidth={4} /><path d={`M${c} -520 q${c < 0 ? 60 : -60} ${10 + Math.sin(f / 5 + i) * 10} ${c < 0 ? 120 : -120} 0 v60 q${c < 0 ? -60 : 60} ${Math.sin(f / 5 + i) * 10} ${c < 0 ? -120 : 120} 0Z`} fill={["#E8302A", "#F2C83A"][i]} stroke={L} strokeWidth={4} />{vach(5).map((_, k) => <rect key={k} x={c + (c < 0 ? 0 : -120) + k * 24} y={-462} width={24} height={14} fill={["#E8302A", "#F2C83A", "#3A8AE8", "#F4F2EC", "#3AAE5A"][k]} />)}</g>)}
        {[-210, 210].map((c) => <g key={c} transform={`translate(${c} -10)`}><rect x={-20} y={-30} width={40} height={30} fill="#2A2A30" stroke={L} strokeWidth={4} /><circle cy={-30} r={14} fill={den ? "#FFF6E0" : "#E8E8E0"} stroke={L} strokeWidth={3} />{den && <path d={`M0 -30 L${c < 0 ? 180 : -180} -420 L${c < 0 ? 300 : -300} -380Z`} fill="#FFF0D0" opacity={0.16} />}</g>)}</g>}
      {khai && !xay && <g>{vach(14).map((_, i) => { const xx = -300 + i * 46, yy = -560 + Math.sin(i * 0.45) * 40 + i * 0; return <g key={i}><circle cx={xx} cy={yy + 20 * Math.sin((i / 13) * Math.PI)} r={9} fill={["#FF4A3A", "#FFD84A", "#4AA0FF", "#5AE07A"][i % 4]} opacity={nhap === (i % 2 === 0) ? 1 : 0.4} /></g>; })}<path d="M-300 -560 Q0 -500 300 -560" stroke={L} strokeWidth={2} fill="none" /></g>}
    </g>
  );
};

/* ---------- tiệm vá lốp, quán nước ---------- */
/** lốp xe (nhìn nghiêng hoặc thẳng): gốc = tâm, r bán kính ngoài */
export const Lop: React.FC<{ x: number; y: number; r?: number; nam?: boolean; toi?: boolean }> = ({ x, y, r = 60, nam, toi }) => nam
  ? <g><ellipse cx={x} cy={y} rx={r} ry={r * 0.34} fill={toi ? "#141418" : "#26262C"} stroke={L} strokeWidth={4} /><ellipse cx={x} cy={y - 2} rx={r * 0.55} ry={r * 0.18} fill={toi ? "#0A0A0C" : "#16161A"} /><path d={`M${x - r * 0.9} ${y - 4} Q${x} ${y - r * 0.42} ${x + r * 0.9} ${y - 4}`} stroke="#3A3A42" strokeWidth={3} fill="none" /></g>
  : <g><circle cx={x} cy={y} r={r} fill={toi ? "#141418" : "#26262C"} stroke={L} strokeWidth={4} /><circle cx={x} cy={y} r={r * 0.56} fill={toi ? "#2A2A30" : "#8A8E96"} stroke={L} strokeWidth={3} />{vach(10).map((_, i) => <path key={i} d={`M${x + Math.cos(i * 0.628) * r * 0.62} ${y + Math.sin(i * 0.628) * r * 0.62} L${x + Math.cos(i * 0.628) * r * 0.94} ${y + Math.sin(i * 0.628) * r * 0.94}`} stroke="#3E3E46" strokeWidth={5} />)}<circle cx={x} cy={y} r={r * 0.14} fill="#5A5E66" /></g>;
/** chồng lốp cũ nằm: gốc = đáy chồng */
export const ChongLop: React.FC<{ x: number; y: number; n?: number; r?: number; toi?: boolean }> = ({ x, y, n = 5, r = 60, toi }) => <g>{vach(n).map((_, i) => <Lop key={i} x={x + (i % 2) * 6} y={y - 10 - i * r * 0.42} r={r} nam toi={toi} />)}</g>;
/** máy nén khí: bình đỏ nằm, mô tơ, dây hơi cuộn. gốc = đáy giữa */
export const MayNen: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-110} y={-90} width={220} height={80} rx={40} fill={toi ? "#6A1A18" : "#C8302A"} stroke={L} strokeWidth={5} /><path d="M-90 -50 H90" stroke="#E86A5A" strokeWidth={4} opacity={0.6} /><rect x={-60} y={-150} width={110} height={60} rx={8} fill="#3A4048" stroke={L} strokeWidth={5} /><circle cx={70} cy={-118} r={18} fill="#E8E4DA" stroke={L} strokeWidth={4} /><path d="M70 -118 l8 -8" stroke={L} strokeWidth={3} /><path d="M-90 -10 V0 M90 -10 V0" stroke={L} strokeWidth={8} /><path d="M100 -60 q60 10 50 60 q-10 40 -60 30 q-40 -10 -20 -40" stroke="#1E1E24" strokeWidth={7} fill="none" /></g>
);
/** chậu nước thử săm (chậu nhôm méo, nước, bọt): gốc = đáy */
export const ChauNuoc: React.FC<{ x: number; y: number; s?: number; bot?: boolean }> = ({ x, y, s = 1, bot }) => { const f = useCurrentFrame(); return (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-90 -70 L-70 0 H70 L90 -70Z" fill="#A8B0B8" stroke={L} strokeWidth={5} /><ellipse cy={-70} rx={90} ry={18} fill="#6A8A9A" stroke={L} strokeWidth={5} /><path d="M-40 -74 q20 -6 40 0" stroke="#C8DCE8" strokeWidth={3} fill="none" />{bot && vach(5).map((_, i) => <circle key={i} cx={-20 + i * 10} cy={-74 - ((f * 2 + i * 9) % 30)} r={4} fill="none" stroke="#E8F4FA" strokeWidth={2} />)}</g>
); };
/** biển sơn tay "VÁ XE 24/24" trên tấm tôn: gốc = tâm */
export const BienVaXe: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = -3 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-150} y={-56} width={300} height={112} fill="#E8E0C8" stroke={L} strokeWidth={5} /><path d="M-150 -30 H150 M-150 0 H150 M-150 30 H150" stroke="#C8BEA4" strokeWidth={2} /><Chu x={0} y={-6} s={46} c="#C8241E" a="middle" b={800} w={250}>VÁ XE</Chu><Chu x={0} y={42} s={34} c="#1E3A6A" a="middle" b={800}>24/24</Chu><circle cx={-136} cy={-42} r={5} fill="#7A6A5A" /><circle cx={136} cy={-42} r={5} fill="#7A6A5A" /></g>
);
/** viên gạch vồ cũ (to, dày, sẫm), mặt in bông hoa chanh bốn cánh. gốc = tâm mặt trên · nghieng: thấy cả cạnh */
export const GachVo: React.FC<{ x: number; y: number; s?: number; r?: number; reu?: boolean }> = ({ x, y, s = 1, r = 0, reu = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-110 -40 L110 -40 L120 40 L-120 40Z" fill="#8A4A32" stroke={L} strokeWidth={5} /><path d="M-120 40 L120 40 L120 76 L-120 76Z" fill="#6A3420" stroke={L} strokeWidth={5} />
    <g transform="translate(0 0)" fill="#6E3826" stroke="#4A2214" strokeWidth={3}>{[0, 90, 180, 270].map((a) => <ellipse key={a} cx={0} cy={-15} rx={9} ry={15} transform={`rotate(${a})`} />)}<circle r={6} fill="#5A2A18" /></g>
    {[-70, 70].map((c) => <g key={c} transform={`translate(${c} 0) scale(0.6)`} fill="#6E3826" stroke="#4A2214" strokeWidth={3}>{[0, 90, 180, 270].map((a) => <ellipse key={a} cx={0} cy={-15} rx={9} ry={15} transform={`rotate(${a})`} />)}</g>)}
    {reu && <path d="M-118 30 q30 -10 60 6 q20 8 40 -4" stroke="#5A6A3A" strokeWidth={6} fill="none" opacity={0.7} />}<path d="M80 -40 l10 20 l-14 10" stroke="#5A2A18" strokeWidth={3} fill="none" /></g>
);
/** quán nước lá của bà Nhình: gốc = giữa chân, rộng ~420·s. mái lá cọ, cột tre, chõng, ấm, chén, lọ kẹo lạc */
export const QuanLa: React.FC<{ x: number; y: number; s?: number; toi?: boolean; bep?: boolean }> = ({ x, y, s = 1, toi, bep }) => { const f = useCurrentFrame(); return (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-200, 200].map((c) => <rect key={c} x={c - 10} y={-330} width={20} height={330} fill={toi ? "#4A3A24" : "#B8945A"} stroke={L} strokeWidth={5} />)}
    <rect x={-190} y={-320} width={380} height={300} fill={toi ? "#1A1410" : "#5A4430"} opacity={0.9} />
    <path d="M-260 -300 L0 -420 L260 -300 Q0 -280 -260 -300Z" fill={toi ? "#4A4030" : "#B49A62"} stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M${-250 + i * 37} ${-300 + Math.abs(i - 7) * -2} l${-8 + i} 24`} stroke={toi ? "#2E2818" : "#8A7444"} strokeWidth={5} />)}
    {/* chõng tre, ấm, chén */}<rect x={-170} y={-110} width={240} height={20} fill={toi ? "#5A4A2A" : "#C8A866"} stroke={L} strokeWidth={4} /><path d="M-160 -90 V0 M60 -90 V0" stroke={L} strokeWidth={8} />
    <g transform="translate(-100 -110)"><path d="M-26 0 Q-30 -40 0 -44 Q30 -40 26 0Z" fill="#6A8A9A" stroke={L} strokeWidth={4} /><path d="M26 -24 q18 -6 22 -18" stroke={L} strokeWidth={6} fill="none" /></g>{[-40, -10].map((c) => <rect key={c} x={c} y={-124} width={18} height={14} fill="#F2EEE2" stroke={L} strokeWidth={2} />)}
    <g transform="translate(20 -110)"><rect x={-20} y={-50} width={40} height={50} rx={6} fill="#E8E4D8" opacity={0.8} stroke={L} strokeWidth={3} /><rect x={-16} y={-30} width={32} height={26} fill="#C8944A" /></g>
    {/* bếp củi góc phải */}<g transform="translate(140 -8)"><path d="M-40 0 H40 V-30 H-40Z" fill="#6A5A4A" stroke={L} strokeWidth={4} /><path d="M-30 -30 L30 -30 L20 -70 L-20 -70Z" fill="#2A2A2E" stroke={L} strokeWidth={4} />{bep && <g><Quang x={0} y={-20} r={90} k={0.8} c="#FF9A40" /><path d={`M-10 -30 q${Math.sin(f / 3) * 8} -20 0 -36 q8 14 10 36Z`} fill="#FFB040" /><path d={`M0 -80 q${Math.sin(f / 15) * 20} -60 ${Math.sin(f / 20) * 10} -140`} stroke="#C8CCD4" strokeWidth={10} fill="none" opacity={0.3} /></g>}</g>
    {/* biển chữ viết tay */}<rect x={-120} y={-300} width={130} height={40} fill="#E8DCC0" stroke={L} strokeWidth={3} transform="rotate(-4)" /><Chu x={-56} y={-272} s={22} c="#3A2A1A" a="middle" b={700}>CHÈ, NƯỚC</Chu>
  </g>
); };

/* ---------- cây sau sau, bát hương ---------- */
/** lá sau sau hình sao năm thùy: gốc = tâm */
export const LaSao: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#D8502A" }) => (
  <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M0 -40 L9 -14 L36 -16 L14 2 L24 30 L0 14 L-24 30 L-14 2 L-36 -16 L-9 -14Z" fill={c} stroke={L} strokeWidth={2.4} strokeLinejoin="round" />
);
const MAU_LA = ["#C8402A", "#E0682E", "#B8302A", "#E8A03A", "#9A2A24", "#D85A2A"];
/** tán sau sau đỏ cam mùa đông: tâm (x,y), bán kính r. toi: đêm (sẫm) */
export const TanSauSau: React.FC<{ x: number; y: number; r?: number; toi?: boolean }> = ({ x, y, r = 420, toi }) => {
  const f = useCurrentFrame();
  return <g>{vach(16).map((_, i) => <ellipse key={i} cx={x + (r01(i, 1) - 0.5) * r * 1.6} cy={y + (r01(i, 2) - 0.5) * r * 0.9} rx={r * (0.3 + r01(i, 3) * 0.2)} ry={r * (0.22 + r01(i, 4) * 0.14)} fill={toi ? ["#3A1A1E", "#4A2224", "#2E1A1E"][i % 3] : ["#A8342A", "#C8502E", "#8A2A26", "#D8743A"][i % 4]} stroke={L} strokeWidth={4} />)}
    {vach(40).map((_, i) => <LaSao key={i} x={x + (r01(i, 5) - 0.5) * r * 1.7} y={y + (r01(i, 6) - 0.5) * r * 1.0 + Math.sin(f / 18 + i) * 3} s={0.7 + r01(i, 7) * 0.6} r={r01(i, 8) * 70 + Math.sin(f / 20 + i) * 4} c={toi ? "#5A2A2A" : MAU_LA[i % 6]} />)}</g>;
};
/** thân cây sau sau già: gốc = giữa gốc; cao h; rễ nổi tỏa hai bên */
export const ThanSauSau: React.FC<{ x: number; y: number; w?: number; h?: number; toi?: boolean }> = ({ x, y, w = 120, h = 900, toi }) => (
  <g strokeLinejoin="round">
    {[[-1, 260, 40], [1, 300, 30], [-1, 150, 70], [1, 170, 60]].map(([k, d, yy], i) => <path key={i} d={`M${x + k * w * 0.3} ${y - 60} Q${x + k * (w * 0.6 + d * 0.4)} ${y - 20} ${x + k * (w * 0.5 + d)} ${y + yy}`} stroke={L} strokeWidth={46 - i * 6} fill="none" strokeLinecap="round" />)}
    {[[-1, 260, 40], [1, 300, 30], [-1, 150, 70], [1, 170, 60]].map(([k, d, yy], i) => <path key={`r${i}`} d={`M${x + k * w * 0.3} ${y - 60} Q${x + k * (w * 0.6 + d * 0.4)} ${y - 20} ${x + k * (w * 0.5 + d)} ${y + yy}`} stroke={toi ? "#3A3634" : "#7A6E62"} strokeWidth={36 - i * 6} fill="none" strokeLinecap="round" />)}
    <path d={`M${x - w * 0.62} ${y} Q${x - w * 0.5} ${y - h * 0.5} ${x - w * 0.36} ${y - h} H${x + w * 0.36} Q${x + w * 0.5} ${y - h * 0.5} ${x + w * 0.62} ${y}Z`} fill={toi ? "#3E3A38" : "#8A8078"} stroke={L} strokeWidth={7} />
    {vach(9).map((_, i) => <path key={i} d={`M${x - w * 0.4 + i * w * 0.1} ${y - 20} q${(i % 2 ? 6 : -6)} ${-h * 0.4} ${(i % 3) * 4} ${-h * 0.9}`} stroke={toi ? "#2A2624" : "#6A6058"} strokeWidth={4} fill="none" />)}
    <ellipse cx={x + w * 0.1} cy={y - h * 0.42} rx={w * 0.12} ry={w * 0.18} fill={toi ? "#2A2624" : "#5E544C"} stroke={L} strokeWidth={4} />
  </g>
);
/** bát hương sành nâu xám, sứt một miếng ở miệng; tro cũ, vài chân hương đỏ cũ. dinh: số đinh cắm đứng trong tro (như chân hương) · nhat: đinh vơi dần (0..1) · huong: ba nén hương đang cháy. gốc = giữa đáy, rộng ~180·s */
export const BatSanh: React.FC<{ x: number; y: number; s?: number; dinh?: number; huong?: boolean; toi?: boolean; nhat?: number }> = ({ x, y, s = 1, dinh = 0, huong, toi, nhat = 0 }) => {
  const f = useCurrentFrame(), id = useUid(), n = Math.round(dinh * (1 - nhat));
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <defs><linearGradient id={`${id}b`} x1="0" x2="1"><stop offset="0" stopColor={toi ? "#2A2420" : "#5A4A3A"} /><stop offset="0.4" stopColor={toi ? "#4A4038" : "#8A7660"} /><stop offset="1" stopColor={toi ? "#201A16" : "#4A3A2C"} /></linearGradient></defs>
    <ellipse cy={6} rx={110} ry={16} fill="#000" opacity={0.3} />
    <path d="M-90 -110 Q-100 -20 -60 0 H60 Q100 -20 90 -110Z" fill={`url(#${id}b)`} stroke={L} strokeWidth={6} />
    <path d="M-86 -70 Q0 -56 86 -70" stroke={toi ? "#1A1410" : "#3E3024"} strokeWidth={5} fill="none" /><path d="M-80 -40 Q0 -28 80 -40" stroke="#C8B89A" strokeWidth={3} fill="none" opacity={0.4} />
    <ellipse cy={-110} rx={90} ry={22} fill={toi ? "#3A342E" : "#6A5A48"} stroke={L} strokeWidth={6} /><ellipse cy={-108} rx={78} ry={16} fill={toi ? "#5A5650" : "#B8B0A2"} />
    {/* miếng sứt ở miệng */}<path d="M40 -128 L56 -104 L72 -126Z" fill={toi ? "#14100E" : "#2A2018"} stroke={L} strokeWidth={4} />
    {/* chân hương đỏ cũ */}{[-40, -22, 30, 48].map((c, i) => <path key={i} d={`M${c} -110 l${(i % 2 ? 3 : -3)} -46`} stroke="#9A2A24" strokeWidth={4} />)}
    {vach(n).map((_, i) => { const c = -62 + r01(i, 3) * 124, yy = -108 + r01(i, 4) * 10, hh = 52 + r01(i, 5) * 22, ng = (r01(i, 6) - 0.5) * 14; return <g key={i} transform={`translate(${c} ${yy}) rotate(${ng})`}><path d={`M0 0 V-${hh}`} stroke={L} strokeWidth={7} /><path d={`M0 0 V-${hh}`} stroke={toi ? "#7A7E86" : "#A8ACB4"} strokeWidth={3.5} /><path d={`M0 -${hh} l-3 -10 l3 -4 l3 4Z`} fill="#C8CCD4" stroke={L} strokeWidth={1.6} /><path d="M-7 0 H7" stroke={L} strokeWidth={5} /></g>; })}
    {huong && [-14, 0, 14].map((c, i) => <g key={c}><path d={`M${c} -110 l${(i - 1) * 6} -110`} stroke="#B8282A" strokeWidth={5} /><circle cx={c + (i - 1) * 6} cy={-221} r={4.5} fill="#FF8A3A" /><path d={`M${c + (i - 1) * 6} -228 q${Math.sin(f / 14 + i) * 18} -50 ${Math.sin(f / 19 + i) * 8} -120`} stroke="#E8ECF0" strokeWidth={5} fill="none" opacity={0.35} /></g>)}
  </g>;
};
/** đinh ba cạnh rơi trên mặt đường: gốc = tâm, nằm nghiêng · lap: lấp lánh dưới đèn */
export const DinhNam: React.FC<{ x: number; y: number; s?: number; r?: number; lap?: number }> = ({ x, y, s = 1, r = 0, lap = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinecap="round"><path d="M-30 6 L30 -6" stroke={L} strokeWidth={9} /><path d="M-30 6 L30 -6" stroke="#9EA2AA" strokeWidth={4.5} /><path d="M30 -6 l10 -2" stroke="#D8DCE2" strokeWidth={3} /><path d="M-30 -2 L-28 14" stroke={L} strokeWidth={8} />{lap > 0 && <circle cx={10} cy={-2} r={6} fill="#FFFFFF" opacity={lap} />}</g>
);
/** chiếc lá to (lá chuối rừng) đựng đầy đinh: gốc = tâm, dài ~260·s */
export const LaDinh: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 26 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-140 0 Q-60 -70 140 -6 Q-40 70 -140 0Z" fill="#4E8A3A" stroke={L} strokeWidth={5} /><path d="M-140 0 Q0 -12 140 -6" stroke="#2E5A24" strokeWidth={4} fill="none" />{vach(9).map((_, i) => <path key={i} d={`M${-110 + i * 26} -4 l14 ${i % 2 ? -26 : 24}`} stroke="#3A6A2E" strokeWidth={2.4} />)}
    {vach(n).map((_, i) => <DinhNam key={i} x={-90 + r01(i, 11) * 180} y={-14 + r01(i, 12) * 26} s={0.42} r={r01(i, 13) * 180} />)}</g>
);

/* ---------- xe ---------- */
/** xe tải nhỏ thùng bạt, nhìn nghiêng đầu sang TRÁI: gốc = giữa đáy bánh, dài ~620·s. xep: bánh trước xẹp · den: đèn khẩn cấp nháy · toi */
export const XeTai: React.FC<{ x: number; y: number; s?: number; xep?: boolean; den?: boolean; toi?: boolean; pha?: boolean; flip?: boolean }> = ({ x, y, s = 1, xep, den, toi, pha, flip }) => {
  const f = useCurrentFrame(), nhay = den && Math.floor(f / 12) % 2 === 0;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    {pha && <path d="M-320 -110 L-1100 -260 L-1100 60Z" fill="#FFF4D0" opacity={0.22} />}
    <ellipse cy={6} rx={330} ry={18} fill="#000" opacity={0.3} />
    <rect x={-120} y={-330} width={420} height={250} fill={toi ? "#2A3A30" : "#4A6A52"} stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${-100 + i * 70} -320 V-90`} stroke={toi ? "#1E2A22" : "#3A5A44"} strokeWidth={4} />)}
    <path d={`M-310 -60 V-220 Q-300 -260 -260 -270 H-130 V-60Z`} fill={toi ? "#5A5E66" : "#D8DCE0"} stroke={L} strokeWidth={6} /><path d="M-290 -150 V-210 Q-284 -244 -254 -250 H-150 V-150Z" fill={toi ? "#2A3442" : "#8AB4D0"} stroke={L} strokeWidth={4} />
    <rect x={-320} y={-90} width={630} height={40} fill="#3A3A40" stroke={L} strokeWidth={5} />
    {[[-230, xep], [200, false]].map(([c, x2], i) => <g key={i}>{x2 ? <ellipse cx={c as number} cy={-14} rx={58} ry={38} fill="#1E1E24" stroke={L} strokeWidth={5} /> : <circle cx={c as number} cy={-46} r={52} fill="#1E1E24" stroke={L} strokeWidth={5} />}<circle cx={c as number} cy={x2 ? -18 : -46} r={20} fill="#8A8E96" stroke={L} strokeWidth={3} /></g>)}
    <rect x={-320} y={-130} width={22} height={26} fill={pha ? "#FFF8E0" : "#F2E2A0"} stroke={L} strokeWidth={3} />
    {den && <g>{[-312, 300].map((c) => <g key={c}><rect x={c - 8} y={-112} width={18} height={18} fill={nhay ? "#FFB020" : "#7A5A20"} stroke={L} strokeWidth={2} />{nhay && <Quang x={c} y={-104} r={70} k={0.8} c="#FFB020" />}</g>)}</g>}
  </g>;
};
/** xe máy chở hai mẹ con, nhìn nghiêng đầu sang TRÁI: gốc = giữa đáy bánh, dài ~300·s. do: đổ nghiêng (độ) · hong: mũ bé hồng */
export const XeMay: React.FC<{ x: number; y: number; s?: number; do_?: number; nguoi?: boolean; tui?: boolean }> = ({ x, y, s = 1, do_ = 0, nguoi = true, tui = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${do_}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={6} rx={160} ry={10} fill="#000" opacity={0.3} />
    {[-110, 110].map((c) => <g key={c}><circle cx={c} cy={-44} r={44} fill="#1E1E24" stroke={L} strokeWidth={5} /><circle cx={c} cy={-44} r={18} fill="#9A9EA6" /></g>)}
    <path d="M-110 -44 L-70 -150 M-90 -110 L80 -100 L110 -44" stroke="#3A4A6A" strokeWidth={14} fill="none" /><path d="M-70 -150 L-100 -170" stroke={L} strokeWidth={8} /><path d="M-40 -120 Q20 -150 90 -120 L80 -100 L-40 -104Z" fill="#2A4A8A" stroke={L} strokeWidth={4} />
    <rect x={-20} y={-140} width={110} height={24} rx={10} fill="#1E1E24" />
    {tui && <g><rect x={80} y={-180} width={70} height={60} fill="#C8302A" stroke={L} strokeWidth={4} /><path d="M86 -170 H144 M86 -150 H144" stroke="#F2C83A" strokeWidth={4} /><rect x={92} y={-206} width={40} height={30} fill="#E8D8A0" stroke={L} strokeWidth={3} /></g>}
    {nguoi && <g>
      {/* cô giáo: áo khoác kem, mũ bảo hiểm xanh */}<path d="M-30 -140 Q-40 -220 -10 -250 H30 Q40 -200 30 -140Z" fill="#E8E0D2" stroke={L} strokeWidth={4} /><circle cx={0} cy={-282} r={32} fill="#EEC6A4" stroke={L} strokeWidth={4} /><path d="M-34 -286 Q-30 -322 2 -324 Q34 -320 34 -284Z" fill="#3A6A9A" stroke={L} strokeWidth={4} /><path d="M-20 -200 L-80 -160" stroke="#E8E0D2" strokeWidth={16} /><circle cx={-82} cy={-160} r={8} fill="#EEC6A4" stroke={L} strokeWidth={2} />
      {/* bé ngồi sau, mũ hồng */}<path d="M40 -140 Q36 -190 54 -204 H80 Q90 -180 84 -140Z" fill="#F0A0B8" stroke={L} strokeWidth={4} /><circle cx={66} cy={-228} r={24} fill="#F2CDB0" stroke={L} strokeWidth={3} /><path d="M40 -232 Q44 -262 68 -262 Q92 -260 92 -230Z" fill="#F278A8" stroke={L} strokeWidth={4} />
    </g>}
  </g>
);
/** mũ bảo hiểm trẻ em màu hồng: gốc = tâm đáy */
export const MuHong: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={70} ry={10} fill="#000" opacity={0.3} /><path d="M-64 0 Q-66 -84 0 -88 Q66 -84 64 0Z" fill="#F278A8" stroke={L} strokeWidth={5} /><path d="M-50 -60 Q0 -84 40 -66" stroke="#FFC0D8" strokeWidth={8} fill="none" /><path d="M-64 0 H64" stroke={L} strokeWidth={6} /><circle cx={-20} cy={-40} r={10} fill="#FFF" opacity={0.8} /><circle cx={20} cy={-36} r={7} fill="#FFE070" /><path d="M-40 0 q-6 24 6 30 M40 0 q6 24 -6 30" stroke="#4A4A50" strokeWidth={4} fill="none" /></g>
);
/** xe khách 29 chỗ đoàn đi lễ (trắng sọc xanh), nhìn nghiêng đầu sang TRÁI: gốc = giữa đáy, dài ~760·s */
export const XeKhach: React.FC<{ x: number; y: number; s?: number; xep?: boolean }> = ({ x, y, s = 1, xep }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={6} rx={400} ry={18} fill="#000" opacity={0.3} /><path d="M-380 -60 V-300 Q-370 -340 -320 -340 H380 V-60Z" fill="#F2F2EC" stroke={L} strokeWidth={6} /><path d="M-380 -150 H380" stroke="#2A6AB8" strokeWidth={22} /><path d="M-380 -118 H380" stroke="#E8B83A" strokeWidth={8} />
    {vach(7).map((_, i) => <rect key={i} x={-300 + i * 96} y={-310} width={80} height={110} fill="#5A7A9A" stroke={L} strokeWidth={4} />)}<path d="M-374 -200 V-300 Q-366 -330 -330 -332 H-310 V-200Z" fill="#6A8AAA" stroke={L} strokeWidth={4} />
    {[[-250, xep], [250, false]].map(([c, x2], i) => <g key={i}>{x2 ? <ellipse cx={c as number} cy={-16} rx={62} ry={40} fill="#1E1E24" stroke={L} strokeWidth={5} /> : <circle cx={c as number} cy={-50} r={56} fill="#1E1E24" stroke={L} strokeWidth={5} />}<circle cx={c as number} cy={x2 ? -20 : -50} r={22} fill="#9A9EA6" /></g>)}
    <rect x={-160} y={-338} width={300} height={26} rx={6} fill="#C8302A" /><Chu x={-10} y={-319} s={18} c="#FFF6D8" a="middle" b={800}>ĐOÀN ĐI LỄ</Chu></g>
);

/* ---------- đồ trong miếu, khai miếu ---------- */
/** mâm lễ đặt sẵn: oản đỏ, hoa cúc vàng, chuối, phong bì: gốc = giữa đáy, rộng ~300·s */
export const MamOan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={-8} rx={150} ry={26} fill="#C89A3A" stroke={L} strokeWidth={5} /><path d="M-150 -8 Q0 30 150 -8 V4 Q0 40 -150 4Z" fill="#9A7020" stroke={L} strokeWidth={4} />
    {[-90, -40].map((c) => <path key={c} d={`M${c - 26} -14 L${c - 16} -64 H${c + 16} L${c + 26} -14Z`} fill="#E8402A" stroke={L} strokeWidth={4} />)}
    <g transform="translate(40 -20)">{vach(5).map((_, i) => <path key={i} d={`M${-30 + i * 14} 0 Q${-40 + i * 16} -40 ${-10 + i * 10} -56`} stroke="#E8C83A" strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>
    {vach(6).map((_, i) => <circle key={i} cx={96 + (i % 3) * 18} cy={-34 - Math.floor(i / 3) * 18} r={12} fill="#F2C42A" stroke={L} strokeWidth={3} />)}
    <rect x={-20} y={-40} width={50} height={30} fill="#D8241E" stroke={L} strokeWidth={3} /></g>
);
/** sổ ghi tiền lễ / sổ chia: gốc = tâm, mở hai trang (rộng ~420·s). dong: các dòng chữ đã viết · ten: tô đậm dòng có tên */
export const SoMo: React.FC<{ x: number; y: number; s?: number; r?: number; dong?: string[]; ten?: number; bia?: string }> = ({ x, y, s = 1, r = 0, dong = [], ten = -1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-220 -150 H220 V150 H-220Z" fill="#2A4A6A" stroke={L} strokeWidth={5} /><path d="M-210 -140 H0 V140 H-210Z M10 -140 H210 V140 H10Z" fill="#F4EEDC" stroke={L} strokeWidth={3} /><path d="M0 -140 V140" stroke={L} strokeWidth={4} />
    {vach(9).map((_, i) => <path key={i} d={`M-200 ${-110 + i * 28} H-10 M20 ${-110 + i * 28} H200`} stroke="#B8C4D0" strokeWidth={1.6} />)}
    {dong.map((d, i) => { const ben = i < 9 ? -200 : 22, yy = -116 + (i % 9) * 28; return <g key={i}>{i === ten && <rect x={ben - 6} y={yy - 20} width={186} height={26} fill="#F8E07A" opacity={0.8} />}<Chu x={ben} y={yy} s={17} c={i === ten ? "#B8241E" : "#2A3A6A"} b={600} n w={Math.min(176, d.length * 9.5)}>{d}</Chu></g>; })}</g>
);
/** đàn nguyệt: gốc = tâm bầu đàn */
export const DanNguyet: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = -40 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M0 -40 V-300" stroke={L} strokeWidth={22} /><path d="M0 -40 V-300" stroke="#8A4A24" strokeWidth={14} /><rect x={-14} y={-340} width={28} height={44} rx={6} fill="#6A3418" stroke={L} strokeWidth={4} /><circle r={70} fill="#A8642E" stroke={L} strokeWidth={6} /><circle r={52} fill="#C8843E" /><path d="M-4 -30 V40 M4 -30 V40" stroke="#F2EEE0" strokeWidth={2} /></g>
);
/** khăn phủ diện đỏ trùm kín đầu người ngồi: gốc = đỉnh đầu (x,y), cỡ s (khớp Roi cùng s) */
export const KhanTrum: React.FC<{ x: number; y: number; s?: number; c?: string; vien?: string; lay?: number }> = ({ x, y, s = 1, c = "#C8242A", vien = "#F2C23C", lay = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d={`M-58 26 Q-60 -12 0 -16 Q60 -12 58 26 L${76 + lay} 150 Q0 168 ${-76 - lay} 150Z`} fill={c} stroke={L} strokeWidth={4} /><path d="M-40 14 Q0 -4 40 14" stroke={vien} strokeWidth={3} fill="none" /><path d={`M${-72 - lay} 146 Q0 162 ${72 + lay} 146`} stroke={vien} strokeWidth={4} fill="none" />{vach(4).map((_, i) => <path key={i} d={`M${-40 + i * 26} 40 q${i % 2 ? 6 : -6} 50 ${(i - 1.5) * 8} 100`} stroke="#000" strokeOpacity={0.15} strokeWidth={3} fill="none" />)}</g>
);
/** điện thoại cầm dọc: gốc = tâm; màn hình 300×580 (tọa độ trong màn: 0..300, 0..580) */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => {
  const id = useUid();
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-170} y={-320} width={340} height={640} rx={40} fill="#16181E" stroke={L} strokeWidth={6} /><defs><clipPath id={`${id}m`}><rect x={0} y={0} width={300} height={580} rx={18} /></clipPath></defs><rect x={-150} y={-290} width={300} height={580} rx={18} fill="#F4F6F8" /><g clipPath={`url(#${id}m)`} transform="translate(-150 -290)">{children}</g><rect x={-40} y={-308} width={80} height={10} rx={5} fill="#2A2C34" /></g>;
};
export { len, vach };
