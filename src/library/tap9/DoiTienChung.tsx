import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, Nen, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { L, useUid, vach, type P2 } from "./DoiTienNguoi";

/* Đồ vật dùng chung tập "Đổi tiền lẻ ở cổng đền Bà Chúa Kho, mười triệu đổi được tám". Gốc tọa độ ghi ở từng món.
 * TIỀN tự vẽ theo màu mệnh giá (không y hệt tờ thật, không chân dung rõ): lẻ 1.000 tím nâu, 2.000 nâu vàng, 5.000 xanh lam; chẵn 200.000 đỏ nâu, 500.000 xanh lơ.
 * CON THUYỀN gấp bằng tờ hai nghìn: thân thang, buồm tam giác giữa, MŨI PHẢI GẤP THÊM MỘT NẾP như cái mui (dấu nhận ra); sau cảnh đốt thì CHÁY SÉM GÓC TRÁI.
 * CHẤM BÚT ĐỎ ở góc trên phải mỗi tờ Lanh đổi. HÒM CÔNG ĐỨC gỗ sơn then đỏ, khóa đồng, chìa đồng. THÁP TIỀN LẺ trên mâm đồng.
 * Bảng màu tập: vàng đồng ấm của đèn đền, đỏ son ban thờ, xanh đêm cổng đền và đèn đường vàng cam; tiền nâu vàng, xanh lam nổi trên gỗ. */
export { Chieu, Chu, DaiToi, Nen, Oi, Quang, R, r01, Troi, useHas };

/* ---------- tiền ---------- */
export type Menh = "1" | "2" | "5" | "10" | "20" | "50" | "100" | "200" | "500";
export const MAU_TIEN: Record<Menh, [string, string, string]> = {
  "1": ["#9A86A0", "#6E5A78", "1000"], "2": ["#BC9A6C", "#7E5E36", "2000"], "5": ["#6A92BE", "#3A5E8A", "5000"],
  "10": ["#CCA65E", "#8A6A2A", "10000"], "20": ["#5A88C4", "#2E5690", "20000"], "50": ["#CC74A0", "#8A3E66", "50000"],
  "100": ["#78AE70", "#3E6E3A", "100000"], "200": ["#CC6E54", "#8A3A26", "200000"], "500": ["#5ABACC", "#2A7A8E", "500000"],
};
/** một tờ tiền: gốc = tâm, rộng 200·s. cham: chấm bút đỏ góc trên phải. nhau: vệt nhàu, quăn góc. tan: dính tàn hương xám */
export const To: React.FC<{ x: number; y: number; m?: Menh; s?: number; r?: number; cham?: boolean; nhau?: boolean; tan?: boolean; o?: number; chay?: boolean }> = ({ x, y, m = "2", s = 1, r = 0, cham, nhau, tan, o, chay }) => {
  const [c, d, so] = MAU_TIEN[m];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" opacity={o}>
      <path d={nhau ? "M-100 -44 L-30 -47 L40 -42 L100 -46 L98 0 L101 44 L30 41 L-40 46 L-100 42 L-97 0Z" : "M-100 -45 H100 V45 H-100Z"} fill={c} stroke={L} strokeWidth={3.2} />
      <rect x={-90} y={-35} width={180} height={70} rx={4} fill="none" stroke={d} strokeWidth={2} opacity={0.6} />
      <ellipse cx={-48} cy={0} rx={26} ry={30} fill={d} opacity={0.35} /><ellipse cx={-48} cy={-6} rx={11} ry={13} fill={d} opacity={0.4} />
      {vach(5).map((_, i) => <path key={i} d={`M-8 ${-24 + i * 10} H${60 - i * 6}`} stroke={d} strokeWidth={2} opacity={0.5} />)}
      <text x={86} y={34} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={20} fill={d} textAnchor="end">{so}</text>
      <text x={-86} y={-22} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={14} fill={d}>{so}</text>
      {nhau && <g stroke={d} strokeWidth={1.6} opacity={0.55} fill="none"><path d="M-60 -44 L-40 44 M20 -42 L0 40 M70 -45 Q60 0 76 44" /><path d="M78 -46 L100 -30 L100 -46Z" fill={d} /></g>}
      {tan && <g fill="#8A8480" opacity={0.75}><circle cx={20} cy={10} r={5} /><circle cx={34} cy={-6} r={3} /><circle cx={-70} cy={26} r={4} /><path d="M50 18 l14 4" stroke="#6A6462" strokeWidth={3} /></g>}
      {cham && <circle cx={80} cy={-28} r={7} fill="#E01E26" stroke="#8A0E14" strokeWidth={1.4} />}
      {chay && <g><path d="M-100 -45 L-40 -45 Q-52 -24 -70 -18 Q-80 4 -100 10Z" fill="#1A0E08" /><path d="M-40 -45 Q-52 -24 -70 -18 Q-80 4 -100 10" stroke="#8A5A2A" strokeWidth={4} fill="none" /></g>}
      {/* vết gấp cũ của con thuyền đã vuốt phẳng */}{chay && <path d="M-50 -45 L0 45 M50 -45 L0 45 M-100 0 H100" stroke={d} strokeWidth={1.6} opacity={0.5} />}
    </g>
  );
};
/** cọc tiền lẻ nhìn từ trên, buộc chun ngang: gốc = tâm. n: số lớp lộ mép. lech: các tờ lệch nhau */
export const Coc: React.FC<{ x: number; y: number; m?: Menh; s?: number; r?: number; n?: number; nhau?: boolean; tan?: boolean; cham?: boolean; chun?: boolean }> = ({ x, y, m = "2", s = 1, r = 0, n = 4, nhau, tan, cham, chun = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {vach(n).map((_, i) => <To key={i} x={(n - 1 - i) * 2.5 - (i % 2) * 3} y={(n - 1 - i) * 3.5} m={m} r={(i % 3 - 1) * 1.6} nhau={nhau} tan={tan && i === n - 1} cham={cham && i === n - 1} />)}
    {chun && <g><path d="M-10 -48 Q-6 0 -10 48" stroke="#C8462E" strokeWidth={6} fill="none" /><path d="M-10 -48 Q-6 0 -10 48" stroke="#F07A5A" strokeWidth={2} fill="none" /></g>}
  </g>
);
/** cọc tiền nhìn nghiêng trên bàn (khối dày): gốc = giữa đáy; w rộng, h dày */
export const CocNgang: React.FC<{ x: number; y: number; m?: Menh; w?: number; h?: number; chun?: boolean }> = ({ x, y, m = "2", w = 110, h = 34, chun = true }) => {
  const [c, d] = MAU_TIEN[m];
  return <g strokeLinejoin="round"><path d={`M${x - w / 2} ${y - h} L${x - w / 2 + 16} ${y - h - 22} H${x + w / 2 + 16} L${x + w / 2} ${y - h}Z`} fill={c} stroke={L} strokeWidth={3} /><rect x={x - w / 2} y={y - h} width={w} height={h} fill={d} stroke={L} strokeWidth={3} />{vach(Math.max(2, Math.floor(h / 6))).map((_, i) => <path key={i} d={`M${x - w / 2 + 3} ${y - h + 5 + i * 6} H${x + w / 2 - 3}`} stroke={c} strokeWidth={1.6} opacity={0.7} />)}{chun && <path d={`M${x - 6} ${y} V${y - h} L${x + 10} ${y - h - 22}`} stroke="#C8462E" strokeWidth={5} fill="none" />}</g>;
};

/* ---------- con thuyền gấp bằng tờ hai nghìn ---------- */
/** gốc = giữa đáy thuyền, dài 260·s. chay: cháy sém góc trái (mép đen, viền nâu cháy). nghieng: độ. Mũi phải có nếp mui. */
export const Thuyen: React.FC<{ x: number; y: number; s?: number; r?: number; chay?: boolean; lua?: number; o?: number }> = ({ x, y, s = 1, r = 0, chay, lua = 0, o }) => {
  const id = useUid(), f = useCurrentFrame(), [c, d] = MAU_TIEN["2"];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" opacity={o}>
      <defs><clipPath id={`${id}t`}><path d="M-130 -46 L-88 0 H88 L130 -46 L104 -46 L60 -128 L0 -46 L-60 -128 L-104 -46Z" /></clipPath>
        <radialGradient id={`${id}c`} cx="0" cy="0.4" r="0.9"><stop offset="0.45" stopColor="#140C08" /><stop offset="0.7" stopColor="#5A2E14" /><stop offset="0.85" stopColor="#9A6A34" stopOpacity={0.7} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={0} cy={6} rx={120} ry={10} fill="#000" opacity={0.25} />
      {/* thân thuyền */}<path d="M-130 -46 L-88 0 H88 L130 -46Z" fill={c} stroke={L} strokeWidth={4} />
      {/* buồm giữa (hai mặt) */}<path d="M-60 -46 L0 -150 L60 -46Z" fill={d} stroke={L} strokeWidth={4} /><path d="M-60 -46 L0 -150 L6 -46Z" fill={c} stroke={L} strokeWidth={3} />
      {/* hoa văn tờ tiền in trên giấy gấp */}<g opacity={0.55} stroke={d} strokeWidth={2} fill="none"><path d="M-100 -30 H96 M-92 -18 H84" /><ellipse cx={-50} cy={-22} rx={14} ry={10} /><path d="M-30 -100 L-10 -64 M16 -110 L28 -70" /></g>
      <text x={30} y={-10} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={18} fill={d}>2000</text>
      {/* NẾP MUI: mũi phải gấp thêm một nếp, thành cái mui nhỏ */}<path d="M94 -46 L130 -46 L118 -84 Z" fill="#D8BC8C" stroke={L} strokeWidth={3.4} /><path d="M100 -48 L118 -82" stroke={d} strokeWidth={2} />
      {chay && <g clipPath={`url(#${id}t)`}><ellipse cx={-122} cy={-20} rx={92} ry={110} fill={`url(#${id}c)`} /><path d="M-130 -46 L-112 -60 L-96 -40 L-84 -70 L-70 -50 L-62 -86" stroke="#0E0806" strokeWidth={6} fill="none" /></g>}
      {chay && <path d="M-130 -46 L-118 -20 L-108 -34 L-96 -6 L-88 0" stroke="#1A0E08" strokeWidth={5} fill="none" />}
      {lua > 0 && <g transform="translate(-110 -50)" opacity={lua}><Quang x={0} y={-30} r={150} k={0.9} c="#FF9A3A" /><path d={`M-30 10 Q-40 -50 ${-6 + Math.sin(f / 2) * 8} -100 Q10 -60 20 -80 Q40 -30 30 10Z`} fill="#FF7A22" /><path d={`M-14 8 Q-18 -30 ${Math.sin(f / 1.7) * 6} -62 Q12 -30 14 8Z`} fill="#FFE07A" /></g>}
    </g>
  );
};

/* ---------- hòm công đức ---------- */
/** hòm gỗ sơn then đỏ, nẹp đồng, chữ CÔNG ĐỨC vàng, ổ khóa đồng: gốc = giữa đáy, rộng 320·s. mo: nắp mở, lộ tiền. khe: khe bỏ tiền trên nắp */
export const Hom: React.FC<{ x: number; y: number; s?: number; mo?: number; sang?: number }> = ({ x, y, s = 1, mo = 0, sang = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={190} ry={16} fill="#000" opacity={0.3} />
    {[-140, 140].map((c) => <rect key={c} x={c - 14} y={-22} width={28} height={24} fill="#4A1A12" stroke={L} strokeWidth={4} />)}
    <rect x={-160} y={-250} width={320} height={232} fill="#7A2218" stroke={L} strokeWidth={6} />
    <rect x={-136} y={-222} width={272} height={176} fill="#8E2E20" stroke="#D8A436" strokeWidth={5} />
    <Chu x={0} y={-152} s={40} c="#F2C84A" a="middle" b={800}>CÔNG ĐỨC</Chu>
    <path d="M-110 -116 H110" stroke="#D8A436" strokeWidth={3} />{[-80, 0, 80].map((c) => <circle key={c} cx={c} cy={-86} r={9} fill="none" stroke="#D8A436" strokeWidth={3} />)}
    {[-160, 160].map((c) => <rect key={c} x={c - 8} y={-250} width={16} height={232} fill="#C8963A" stroke={L} strokeWidth={3} />)}
    {/* khóa đồng */}<g transform="translate(0 -250)"><rect x={-30} y={-6} width={60} height={46} rx={6} fill="#D8A436" stroke={L} strokeWidth={4} /><path d="M-18 -6 Q-18 -40 0 -40 Q18 -40 18 -6" stroke="#B8862A" strokeWidth={8} fill="none" opacity={mo > 0.3 ? 0 : 1} /><circle cy={14} r={6} fill="#5A3A12" /><path d="M0 16 V28" stroke="#5A3A12" strokeWidth={4} /></g>
    {mo > 0 ? <g><path d="M-160 -250 H160 L150 -268 H-150Z" fill="#3A140E" stroke={L} strokeWidth={4} />{vach(14).map((_, i) => <To key={i} x={-120 + (i % 7) * 40} y={-262 - Math.floor(i / 7) * 10} m={(["1", "2", "5", "500", "2", "1", "5"] as Menh[])[i % 7]} s={0.4} r={r01(i, 3) * 60 - 30} />)}
      <g transform={`translate(0 -250) rotate(${-mo * 70} -160 0)`}><path d="M-170 0 H170 L160 -30 H-160Z" fill="#6A1C14" stroke={L} strokeWidth={5} /><rect x={-70} y={-24} width={140} height={10} rx={4} fill="#1A0806" /></g></g>
      : <g><path d="M-170 -250 H170 L160 -282 H-160Z" fill="#6A1C14" stroke={L} strokeWidth={5} /><rect x={-70} y={-274} width={140} height={12} rx={5} fill="#1A0806" stroke="#C8963A" strokeWidth={2} /></g>}
    {sang > 0 && <Quang x={0} y={-150} r={260} k={sang} c="#FFD27A" />}
  </g>
);
/** chùm chìa khóa đồng: gốc = vòng */
export const Chia: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><circle r={22} fill="none" stroke="#B8B0A0" strokeWidth={5} />{[[-20, 1], [10, 0.8], [36, 0.9]].map(([a, k], i) => <g key={i} transform={`rotate(${a}) translate(0 20) scale(${k})`}><circle cy={14} r={13} fill="#D8A436" stroke={L} strokeWidth={3} /><circle cy={14} r={4} fill="#5A3A12" /><path d="M0 27 V86 M0 70 h12 M0 80 h9" stroke="#D8A436" strokeWidth={8} /><path d="M0 27 V86 M0 70 h12 M0 80 h9" stroke={L} strokeWidth={1.6} fill="none" /></g>)}</g>
);

/* ---------- mâm trả lộc: tháp tiền lẻ ---------- */
/** mâm đồng, tháp tiền lẻ xếp tầng (cọc nhìn nghiêng), trên đỉnh có thể có con thuyền: gốc = giữa đáy mâm, rộng 420·s. tang: số tầng */
export const ThapTien: React.FC<{ x: number; y: number; s?: number; tang?: number; thuyen?: boolean; cham?: boolean; rut?: number }> = ({ x, y, s = 1, tang = 6, thuyen, cham, rut = 0 }) => {
  const MS: Menh[] = ["2", "5", "1", "10", "2", "5", "1"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-120 0 L-90 -40 H90 L120 0Z" fill="#B8862A" stroke={L} strokeWidth={5} /><ellipse cy={-40} rx={210} ry={34} fill="#D8A436" stroke={L} strokeWidth={5} /><ellipse cy={-44} rx={180} ry={24} fill="#C8963A" />
      <path d="M-196 -40 Q0 -10 196 -40" stroke="#F2D27A" strokeWidth={4} fill="none" />
      {vach(tang).map((_, t) => { const w = 340 - t * (300 / tang), n = Math.max(1, Math.round(w / 64)), yy = -48 - t * 40; return <g key={t}>{vach(n).map((_, i) => <CocNgang key={i} x={-w / 2 + (i + 0.5) * (w / n)} y={yy} m={MS[(t + i) % 7]} w={w / n - 4} h={30} />)}{cham && t < tang - 1 && vach(n).map((_, i) => <circle key={`c${i}`} cx={-w / 2 + (i + 0.5) * (w / n) + w / n / 2 - 12} cy={yy - 24} r={4.5} fill="#E01E26" />)}</g>; })}
      {rut > 0 && <g transform={`translate(${70} ${-48 - 1 * 40 - 20 - rut * 120})`}><To x={0} y={0} m="5" s={0.6} r={-8} cham /></g>}
      {/* giấy đỏ cài đỉnh */}<path d={`M-30 ${-48 - tang * 40 + 10} L0 ${-48 - tang * 40 - 30} L30 ${-48 - tang * 40 + 10}Z`} fill="#D8282E" stroke={L} strokeWidth={3} />
      {thuyen && <Thuyen x={0} y={-48 - tang * 40 - 26} s={0.42} chay />}
    </g>
  );
};

/* ---------- bàn đổi tiền ---------- */
/** bàn gỗ con ở cổng đền, mặt bàn xếp cọc tiền lẻ như xếp gạch: gốc = giữa mép trước mặt bàn, rộng 360·s. it: ít tiền (bàn trống tối) */
export const BanDoi: React.FC<{ x: number; y: number; s?: number; it?: boolean; khong?: boolean; vai?: string }> = ({ x, y, s = 1, it, khong, vai = "#C8B48A" }) => {
  const MS: Menh[] = ["2", "5", "1", "10", "2", "5"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {[-150, 150].map((c) => <path key={c} d={`M${c} 0 L${c * 1.04} 190`} stroke={L} strokeWidth={22} />)}{[-150, 150].map((c) => <path key={`g${c}`} d={`M${c} 0 L${c * 1.04} 190`} stroke="#6A4228" strokeWidth={14} />)}
      <path d="M-180 0 L-150 -90 H150 L180 0Z" fill={vai} stroke={L} strokeWidth={5} /><path d="M-184 0 H184 L178 172 Q0 182 -178 172Z" fill={vai} stroke={L} strokeWidth={5} />{vach(7).map((_, i) => <path key={i} d={`M${-150 + i * 50} 6 Q${-146 + i * 50} 90 ${-152 + i * 50} 172`} stroke="#000" strokeOpacity={0.12} strokeWidth={5} fill="none" />)}<rect x={-180} y={0} width={360} height={26} fill="#7A4E2E" stroke={L} strokeWidth={5} />
      {!khong && vach(it ? 3 : 3).map((_, row) => vach(it ? 2 : 4 - (row === 0 ? 1 : 0)).map((_, i) => { const n = it ? 2 : 4 - (row === 0 ? 1 : 0), w = 300 - row * 30; return <CocNgang key={`${row}-${i}`} x={-w / 2 + (i + 0.5) * (w / n) + row * 6} y={-8 - row * 26} m={MS[(row * 2 + i) % 6]} w={w / n - 10} h={18 + (row === 0 ? 4 : 0)} />; }))}
    </g>
  );
};
/** dãy bàn đổi tiền nối nhau chạy xa dần về phía cổng: n bàn, (x0,y0) bàn gần nhất, (dx,dy) bước, k co lại mỗi bàn */
export const DayBan: React.FC<{ x0: number; y0: number; n?: number; dx?: number; dy?: number; k?: number; it?: boolean; khong?: boolean }> = ({ x0, y0, n = 4, dx = -170, dy = -60, k = 0.82, it, khong }) => (
  <g>{vach(n).map((_, i) => n - 1 - i).map((i) => <BanDoi key={i} x={x0 + dx * i} y={y0 + dy * i} s={Math.pow(k, i)} it={it} khong={khong} vai={["#C8B48A", "#B8C4CC", "#D8B4A4", "#C4C89A"][i % 4]} />)}</g>
);

/* ---------- bao tải, khăn tay, túi ---------- */
/** bao tải dứa trắng sọc xanh, buộc dây: gốc = đáy giữa, cao 220·s. mo: miệng mở lộ tiền nhàu */
export const Bao: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean }> = ({ x, y, s = 1, r = 0, mo }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-100 0 Q-120 -100 -80 -180 L80 -180 Q120 -100 100 0 Q0 14 -100 0Z" fill="#E8E6DE" stroke={L} strokeWidth={5} />
    {[-60, -10, 40].map((c) => <path key={c} d={`M${c} -180 Q${c - 8} -90 ${c} 6`} stroke="#5A8AC8" strokeWidth={6} fill="none" />)}{vach(8).map((_, i) => <path key={i} d={`M-100 ${-20 - i * 20} H100`} stroke="#CFCBC0" strokeWidth={1.6} />)}
    {mo ? <g><ellipse cy={-180} rx={84} ry={22} fill="#2A2420" stroke={L} strokeWidth={4} />{vach(7).map((_, i) => <To key={i} x={-56 + i * 18} y={-196 - (i % 3) * 8} m={(["2", "5", "1", "2", "10", "5", "1"] as Menh[])[i]} s={0.36} r={r01(i, 7) * 80 - 40} nhau tan={i % 2 === 0} />)}</g>
      : <g><path d="M-80 -180 Q0 -200 80 -180 L40 -224 Q0 -236 -40 -224Z" fill="#E8E6DE" stroke={L} strokeWidth={4} /><path d="M-44 -212 Q0 -196 44 -212" stroke="#C8462E" strokeWidth={6} fill="none" /></g>}
  </g>
);
/** gói khăn tay kẻ ô: gốc = tâm. mo: mở ra, giữa là tiền vuốt phẳng xếp ngay ngắn */
export const KhanTay: React.FC<{ x: number; y: number; s?: number; mo?: boolean; m?: Menh; it?: boolean }> = ({ x, y, s = 1, mo, m = "500", it }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {mo ? <g><path d="M-200 -20 L-20 -150 L200 -30 L30 130Z" fill="#E8DCC8" stroke={L} strokeWidth={5} />{vach(7).map((_, i) => <path key={i} d={`M${-170 + i * 50} ${-40 - i * 15} L${60 + i * 25} ${110 - i * 22}`} stroke="#C8604A" strokeWidth={3} opacity={0.6} />)}{vach(6).map((_, i) => <path key={`n${i}`} d={`M${-150 + i * 26} ${-4 + i * 22} L${40 + i * 26} ${-130 + i * 22}`} stroke="#5A7AA8" strokeWidth={3} opacity={0.5} />)}
      {vach(it ? 4 : 10).map((_, i) => <To key={i} x={6 - i * 1.5} y={-6 - i * 2.4} m={i % 3 === 0 && !it ? "200" : m} s={0.95} r={-12} />)}</g>
      : <g><path d="M-110 30 Q-120 -40 -60 -60 Q0 -76 60 -60 Q120 -40 110 30 Q0 54 -110 30Z" fill="#E8DCC8" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M${-100 + i * 50} ${-50} L${-90 + i * 50} 40`} stroke="#C8604A" strokeWidth={3} opacity={0.6} />)}<path d="M-30 -60 Q0 -110 30 -60 Q50 -90 20 -100 Q0 -96 -20 -100 Q-50 -90 -30 -60Z" fill="#E8DCC8" stroke={L} strokeWidth={4} /></g>}
  </g>
);

/* ---------- bàn tay vẽ trong cảnh cận ---------- */
/** bàn tay nhìn mu (ngón chụm cầm), gốc = cổ tay, ngón hướng lên khi r = 0. ao: màu tay áo. gia: tay già (gân, nhăn) */
export const Tay: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string; gia?: boolean; run?: number; ngua?: boolean; flip?: boolean }> = ({ x, y, s = 1, r = 0, da = "#EEC6A4", ao = "#3E5E78", gia, run = 0, ngua, flip }) => {
  const f = useCurrentFrame(), rr = r + Math.sin(f * 1.3) * run;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rr}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-62 260 L-50 30 H50 L62 260Z" fill={ao} stroke={L} strokeWidth={6} /><path d="M-54 40 H54" stroke="#000" strokeOpacity={0.25} strokeWidth={10} />
      <path d="M-46 30 Q-56 -40 -40 -90 Q0 -110 40 -92 Q58 -40 46 30Z" fill={da} stroke={L} strokeWidth={6} />
      {(ngua ? [[-34, -150], [-12, -170], [12, -166], [32, -146]] : [[-34, -136], [-12, -152], [12, -150], [32, -134]]).map(([a, b], i) => <path key={i} d={`M${a * 0.8} -86 Q${a} ${(b - 86) / 2} ${a} ${b}`} stroke={L} strokeWidth={26} fill="none" />)}
      {(ngua ? [[-34, -150], [-12, -170], [12, -166], [32, -146]] : [[-34, -136], [-12, -152], [12, -150], [32, -134]]).map(([a, b], i) => <path key={`d${i}`} d={`M${a * 0.8} -86 Q${a} ${(b - 86) / 2} ${a} ${b}`} stroke={da} strokeWidth={18} fill="none" />)}
      <path d="M-44 -20 Q-86 -40 -92 -84" stroke={L} strokeWidth={28} fill="none" /><path d="M-44 -20 Q-86 -40 -92 -84" stroke={da} strokeWidth={20} fill="none" />
      {gia && <g stroke="#7A5A44" strokeWidth={2.4} fill="none" opacity={0.6}><path d="M-20 0 Q-16 -40 -24 -80 M10 4 Q14 -40 8 -80" /><path d="M-30 -96 h10 M-8 -112 h10 M14 -110 h10" /></g>}
    </g>
  );
};

/* ---------- đồ ở cổng, đường, sân ---------- */
/** cột đèn đường, bóng vàng cam: gốc = chân cột */
export const DenDuong: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 0.8 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 V-820 Q0 -880 70 -880 H120" stroke={L} strokeWidth={22} fill="none" /><path d="M0 0 V-820 Q0 -880 70 -880 H120" stroke="#5A5E66" strokeWidth={12} fill="none" /><path d="M100 -892 H200 L190 -866 H110Z" fill="#3A3E46" stroke={L} strokeWidth={5} /><ellipse cx={150} cy={-864} rx={34} ry={8} fill="#FFD27A" /><Quang x={150} y={-700} r={520} k={k} c="#FFB24A" /></g>
);
/** xe máy số nhìn ngang (đầu xe bên phải): gốc = giữa hai bánh trên mặt đất. den: đèn sau đỏ sáng. flip: đầu xe sang trái */
export const XeMay: React.FC<{ x: number; y: number; s?: number; flip?: boolean; den?: boolean; mau?: string }> = ({ x, y, s = 1, flip, den, mau = "#2A3A5A" }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    {[-170, 170].map((c) => <g key={c}><circle cx={c} cy={-70} r={70} fill="#1A1A1E" stroke={L} strokeWidth={6} /><circle cx={c} cy={-70} r={36} fill="#8A8E96" stroke={L} strokeWidth={4} /><circle cx={c} cy={-70} r={10} fill="#3A3A40" /></g>)}
    <path d="M-170 -70 L-80 -150 H60 L120 -220 L170 -70" stroke={L} strokeWidth={14} fill="none" /><path d="M-120 -150 Q-40 -200 60 -170 L90 -130 Q-20 -110 -120 -130Z" fill={mau} stroke={L} strokeWidth={5} />
    <path d="M-160 -170 Q-80 -200 20 -190 L30 -160 Q-70 -150 -160 -150Z" fill="#1E1A1A" stroke={L} strokeWidth={5} /><path d="M100 -230 L150 -300 L190 -300" stroke={L} strokeWidth={12} fill="none" /><path d="M120 -250 Q150 -240 160 -210 L130 -180Z" fill={mau} stroke={L} strokeWidth={5} /><circle cx={170} cy={-232} r={16} fill="#F2EEDA" stroke={L} strokeWidth={4} />
    <rect x={-196} y={-170} width={26} height={16} rx={4} fill={den ? "#FF3A2A" : "#8A2A22"} stroke={L} strokeWidth={3} />{den && <Quang x={-190} y={-162} r={120} k={0.9} c="#FF3A2A" />}
  </g>
);
/** tam quan nhỏ của đền làng (ba cửa, mái giữa cao, đầu đao cong, tường vàng đất rêu xanh): gốc = giữa chân, rộng ~900·s. toi: đêm. cot: chỉ vẽ cột trái gần ống kính */
export const TamQuan: React.FC<{ x: number; y: number; s?: number; toi?: boolean; trong?: string }> = ({ x, y, s = 1, toi, trong = "#2A1E1A" }) => {
  const tuong = toi ? "#6A6250" : "#D8C08A", tuongD = toi ? "#4A4436" : "#B89A62", mai = toi ? "#4A2A22" : "#8A3A26";
  const Mai: React.FC<{ cx: number; cy: number; w: number }> = ({ cx, cy, w }) => <g><path d={`M${cx - w / 2 - 40} ${cy} Q${cx - w / 2 - 60} ${cy - 40} ${cx - w / 2 - 80} ${cy - 60} Q${cx - w / 2} ${cy - 30} ${cx} ${cy - 70} Q${cx + w / 2} ${cy - 30} ${cx + w / 2 + 80} ${cy - 60} Q${cx + w / 2 + 60} ${cy - 40} ${cx + w / 2 + 40} ${cy}Z`} fill={mai} stroke={L} strokeWidth={6} />{vach(Math.floor(w / 26)).map((_, i) => <path key={i} d={`M${cx - w / 2 + i * 26} ${cy - 6} L${cx - w / 2 + i * 26 + 6} ${cy - 40 - Math.sin((i / (w / 26)) * Math.PI) * 18}`} stroke={toi ? "#2E1A14" : "#6A2A1A"} strokeWidth={3} />)}<path d={`M${cx - w / 2 - 80} ${cy - 60} q-10 -26 8 -40 M${cx + w / 2 + 80} ${cy - 60} q10 -26 -8 -40`} stroke={L} strokeWidth={7} fill="none" /><circle cx={cx} cy={cy - 84} r={12} fill={toi ? "#6A5A3A" : "#D8A436"} stroke={L} strokeWidth={4} /></g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {/* hai cửa bên */}{[-300, 300].map((c) => <g key={c}><rect x={c - 130} y={-360} width={260} height={360} fill={tuong} stroke={L} strokeWidth={6} /><path d={`M${c - 60} 0 V-200 Q${c} -260 ${c + 60} -200 V0Z`} fill={trong} stroke={L} strokeWidth={5} /><Mai cx={c} cy={-360} w={260} /></g>)}
      {/* cửa giữa */}<rect x={-170} y={-520} width={340} height={520} fill={tuong} stroke={L} strokeWidth={7} /><path d="M-90 0 V-300 Q0 -390 90 -300 V0Z" fill={trong} stroke={L} strokeWidth={6} />
      <rect x={-110} y={-470} width={220} height={70} fill={toi ? "#4A2A1E" : "#9A2A1E"} stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <circle key={i} cx={-80 + i * 40} cy={-435} r={12} fill="none" stroke={toi ? "#8A7040" : "#F2C84A"} strokeWidth={3} />)}
      <Mai cx={0} cy={-520} w={340} />
      {[-170, 170, -430, 430].map((c, i) => <rect key={i} x={c - 18} y={i < 2 ? -540 : -380} width={36} height={i < 2 ? 540 : 380} fill={tuongD} stroke={L} strokeWidth={5} />)}
      {vach(10).map((_, i) => <ellipse key={i} cx={-420 + r01(i, 5) * 840} cy={-40 - r01(i, 6) * 300} rx={20 + r01(i, 7) * 30} ry={8 + r01(i, 8) * 10} fill={toi ? "#3A4A2E" : "#8AA05A"} opacity={0.5} />)}
    </g>
  );
};
/** lò hóa vàng xây gạch, ống khói, miệng lò có lửa: gốc = giữa chân, rộng 360·s. lua: độ sáng lửa 0..1 */
export const LoHoa: React.FC<{ x: number; y: number; s?: number; lua?: number }> = ({ x, y, s = 1, lua = 0.6 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-50} y={-700} width={100} height={300} fill="#8A4A30" stroke={L} strokeWidth={6} /><path d="M-70 -700 H70 L60 -730 H-60Z" fill="#5A2E1E" stroke={L} strokeWidth={5} />
      <path d="M-180 0 V-380 Q0 -470 180 -380 V0Z" fill="#9A5236" stroke={L} strokeWidth={7} />{vach(9).map((_, i) => <path key={i} d={`M-180 ${-40 - i * 40} H180`} stroke="#6A3420" strokeWidth={3} />)}{vach(9).map((_, i) => vach(4).map((_, j) => <path key={`${i}-${j}`} d={`M${-150 + j * 90 + (i % 2) * 45} ${-40 - i * 40} v40`} stroke="#6A3420" strokeWidth={3} />))}
      <path d="M-90 -40 V-200 Q0 -260 90 -200 V-40Z" fill="#1A0A06" stroke={L} strokeWidth={6} />
      {lua > 0 && <g><Quang x={0} y={-140} r={340} k={0.9 * lua} c="#FF8A2A" /><path d={`M-70 -44 Q-80 -130 ${-30 + Math.sin(f / 3) * 10} -200 Q-10 -150 0 -190 Q${20 + Math.sin(f / 2.4) * 8} -140 30 -210 Q70 -130 70 -44Z`} fill="#FF6A1E" opacity={lua} /><path d={`M-40 -44 Q-40 -110 ${Math.sin(f / 2) * 8} -150 Q30 -100 40 -44Z`} fill="#FFD25A" opacity={lua} /></g>}
      {vach(5).map((_, i) => { const t = ((f + i * 14) % 70) / 70; return <circle key={i} cx={Math.sin(i * 2 + t * 6) * 30} cy={-730 - t * 400} r={14 + t * 30} fill="#3A3436" opacity={0.4 * (1 - t)} />; })}
    </g>
  );
};
/** bát hương đồng có ba nén cháy, khói lượn: gốc = đáy bát */
export const BatHuong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-46 0 Q-50 -54 0 -56 Q50 -54 46 0Z" fill="#C8962E" stroke={L} strokeWidth={5} /><ellipse cy={-56} rx={46} ry={10} fill="#8A6A3A" stroke={L} strokeWidth={4} />{[-12, 0, 12].map((c, i) => <g key={c}><path d={`M${c} -56 V-130`} stroke="#B8282A" strokeWidth={4} /><circle cx={c} cy={-131} r={4} fill="#FF9A3A" /><path d={`M${c} -136 q${Math.sin(f / 15 + i) * 14} -40 ${Math.sin(f / 20 + i) * 6} -90 q${Math.sin(f / 12 + i) * 18} -40 ${Math.sin(f / 18 + i) * 10} -90`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} /></g>)}</g>;
};
/** ban thờ Bà Chúa Kho của đền làng (thờ vọng): khám son thếp vàng buông màn đỏ viền vàng (Bà không hiện), hoành phi hoa văn, đôi đèn, bát hương, lọ hoa, mâm quả.
 *  gốc = giữa mép trước mặt ban, rộng ~760·s. man: độ khép màn (1 = khép kín) */
export const BanThoBa: React.FC<{ x: number; y: number; s?: number; sang?: number; khongMam?: boolean }> = ({ x, y, s = 1, sang = 0.7, khongMam }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <Quang x={0} y={-420} r={620} k={sang} c="#FFB050" />
      {/* hoành phi hoa văn (không chữ) */}<g transform="translate(0 -900)"><rect x={-300} y={-60} width={600} height={120} rx={10} fill="#8A1E18" stroke={L} strokeWidth={6} /><rect x={-280} y={-44} width={560} height={88} fill="none" stroke="#E8B848" strokeWidth={4} />{vach(7).map((_, i) => <g key={i} transform={`translate(${-210 + i * 70} 0)`}><circle r={20} fill="none" stroke="#E8B848" strokeWidth={4} /><path d="M-10 0 H10 M0 -10 V10" stroke="#E8B848" strokeWidth={3} /></g>)}</g>
      {/* khám thờ: mái cong, cột rồng, màn đỏ buông kín */}<g transform="translate(0 -230)"><path d="M-260 -560 Q0 -640 260 -560 L230 -520 H-230Z" fill="#C8962E" stroke={L} strokeWidth={6} /><path d="M-280 -560 q-20 -30 0 -50 M280 -560 q20 -30 0 -50" stroke="#C8962E" strokeWidth={10} fill="none" />
        <rect x={-230} y={-520} width={460} height={520} fill="#9A1E18" stroke={L} strokeWidth={6} />{[-230, 230].map((c) => <g key={c}><rect x={c - 22} y={-520} width={44} height={520} fill="#C8962E" stroke={L} strokeWidth={5} />{vach(8).map((_, i) => <path key={i} d={`M${c - 18} ${-500 + i * 62} q18 -20 36 0`} stroke="#8A5A1E" strokeWidth={4} fill="none" />)}</g>)}
        {/* màn đỏ buông, nếp vải, diềm vàng tua */}<path d={`M-208 -500 H208 V-20 Q${100 + Math.sin(f / 30) * 6} -4 0 -16 Q-100 -4 -208 -20Z`} fill="#C42A24" stroke={L} strokeWidth={5} />{vach(9).map((_, i) => <path key={i} d={`M${-180 + i * 45} -490 Q${-176 + i * 45 + Math.sin(f / 30 + i) * 3} -260 ${-180 + i * 45} -24`} stroke="#8E1A16" strokeWidth={5} fill="none" />)}
        <path d="M-208 -500 H208 V-430 Q0 -400 -208 -430Z" fill="#E8B848" stroke={L} strokeWidth={4} />{vach(14).map((_, i) => <path key={i} d={`M${-196 + i * 30} -424 v26`} stroke="#E8B848" strokeWidth={5} />)}</g>
      {/* mặt ban, yếm đỏ */}<rect x={-380} y={-20} width={760} height={40} fill="#7A2A18" stroke={L} strokeWidth={6} /><path d="M-370 20 H370 V200 Q0 230 -370 200Z" fill="#B8242A" stroke={L} strokeWidth={5} /><path d="M-340 60 H340" stroke="#F2C23C" strokeWidth={5} />{vach(22).map((_, i) => <path key={i} d={`M${-350 + i * 33} ${196 + Math.sin(i) * 4} v20`} stroke="#F2C23C" strokeWidth={4} />)}
      <BatHuong x={0} y={-20} s={1.2} />
      {[-200, 200].map((c) => <g key={c} transform={`translate(${c} -20)`}><Quang x={0} y={-70} r={130} k={0.6} c="#FF6A4A" /><path d="M-22 0 H22 L16 -14 H-16Z" fill="#C8962E" stroke={L} strokeWidth={4} /><path d="M-18 -14 Q-26 -62 0 -78 Q26 -62 18 -14Z" fill="#E8302A" stroke={L} strokeWidth={4} /></g>)}
      <g transform="translate(320 -20)"><path d="M-24 0 L-16 -76 H16 L24 0Z" fill="#4A6A9A" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <circle key={i} cx={-28 + i * 14} cy={-92 - (i % 2) * 14} r={14} fill="#F2D23A" stroke={L} strokeWidth={3} />)}</g>
      {!khongMam && <g transform="translate(-320 -20)"><ellipse cy={-6} rx={50} ry={12} fill="#D8A84A" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <circle key={i} cx={-28 + i * 14} cy={-26 - (i % 2) * 10} r={16} fill={["#E8A020", "#5AA040", "#E8C030", "#D84A2A", "#E8A020"][i]} stroke={L} strokeWidth={3} />)}</g>}
    </g>
  );
};
/** đèn pin: gốc = đầu đèn, chiếu theo góc r (0 = sang phải) */
export const DenPin: React.FC<{ x: number; y: number; r?: number; dai?: number; k?: number }> = ({ x, y, r = 0, dai = 700, k = 0.35 }) => {
  const id = useUid();
  return <g transform={`translate(${x} ${y}) rotate(${r})`}><defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#FFF6D0" stopOpacity={k * 1.6} /><stop offset="1" stopColor="#FFF6D0" stopOpacity={0} /></linearGradient></defs><path d={`M0 -10 L${dai} ${-dai * 0.28} V${dai * 0.28} L0 10Z`} fill={`url(#${id})`} /><rect x={-70} y={-12} width={70} height={24} rx={6} fill="#2A2A30" stroke={L} strokeWidth={3} /><rect x={-6} y={-15} width={10} height={30} rx={3} fill="#C8C8C0" stroke={L} strokeWidth={2} /></g>;
};
/** mâm lễ của người buôn bán (oản, hoa quả, tiền vàng mã, giấy đỏ): gốc = giữa đáy */
export const MamBuon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={-10} rx={150} ry={26} fill="#C8962E" stroke={L} strokeWidth={5} />{vach(6).map((_, i) => <circle key={i} cx={-90 + i * 36} cy={-44 - (i % 2) * 18} r={26} fill={["#E8A020", "#E04A2A", "#F2D23A", "#7AB04A", "#E8A020", "#D84A2A"][i]} stroke={L} strokeWidth={3} />)}<rect x={-40} y={-110} width={80} height={44} fill="#F2D27A" stroke={L} strokeWidth={3} /><rect x={-40} y={-110} width={80} height={12} fill="#D8282E" /><path d="M60 -80 L90 -140 L110 -80Z" fill="#D8282E" stroke={L} strokeWidth={3} /></g>
);
/** lưng điện thoại có ốp nhựa trong: gốc = tâm, cao 640·s. thuyen: con thuyền ép phẳng sau ốp */
export const LungMay: React.FC<{ x: number; y: number; s?: number; r?: number; thuyen?: boolean; mo?: number }> = ({ x, y, s = 1, r = 0, thuyen, mo = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-172} y={-332} width={344} height={664} rx={44} fill="#3A4E66" stroke={L} strokeWidth={8} /><rect x={-150} y={-310} width={110} height={130} rx={24} fill="#1E2430" stroke={L} strokeWidth={5} />{[[-120, -280], [-74, -280], [-120, -224]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={18} fill="#0E1218" stroke="#5A6678" strokeWidth={4} />)}
    {thuyen && <g transform="translate(20 80) rotate(-90)"><path d="M-170 -60 L-120 0 H120 L170 -60Z M-80 -60 L0 -190 L80 -60Z" fill="#BC9A6C" stroke={L} strokeWidth={4} opacity={0.95} /><path d="M120 -60 L170 -60 L152 -110Z" fill="#D8BC8C" stroke={L} strokeWidth={4} /><path d="M-170 -60 L-150 -30 L-140 -70 L-120 0 L-100 -60Z" fill="#1A0E08" /></g>}
    <rect x={-182 - mo * 40} y={-342} width={364} height={684} rx={50} fill="#E8F2FA" opacity={0.18} stroke="#C8DCEC" strokeWidth={6} transform={`rotate(${mo * -8})`} />
    <path d="M110 -300 Q140 -100 120 200" stroke="#FFF" strokeWidth={10} opacity={0.3} fill="none" />
  </g>
);
/** bút bi đỏ: gốc = ngòi, r độ */
export const ButDo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 L-8 -30 H8Z" fill="#E8E2D2" stroke={L} strokeWidth={3} /><rect x={-12} y={-250} width={24} height={220} rx={6} fill="#D82A2A" stroke={L} strokeWidth={4} /><rect x={-14} y={-280} width={28} height={40} rx={8} fill="#B81E1E" stroke={L} strokeWidth={4} /><path d="M10 -270 V-200" stroke="#D8D8D0" strokeWidth={5} /></g>
);
/** gió bụi nhẹ, hạt tàn hương bay trong ánh đèn (lớp trên) */
export const BuiBay: React.FC<{ n?: number; c?: string; y0?: number; y1?: number }> = ({ n = 24, c = "#FFE8B0", y0 = 300, y1 = 1600 }) => {
  const f = useCurrentFrame();
  return <g>{vach(n).map((_, i) => { const t = ((f * (0.4 + r01(i, 2) * 0.5) + r01(i, 3) * 900) % 900) / 900; return <circle key={i} cx={r01(i, 4) * 1080 + Math.sin(f / 30 + i) * 20} cy={y1 - t * (y1 - y0)} r={1.6 + r01(i, 5) * 2.4} fill={c} opacity={0.5 * Math.sin(t * Math.PI)} />; })}</g>;
};
export type { P2 };
