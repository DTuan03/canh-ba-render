import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, DenDau, Nen, Nen1, NonLa, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { BoMoi } from "./NhaMaChung";
import { DO, DO_D, KIM, L, len, useUid, vach } from "./BayNamNguoi";

/* Đồ vật dùng chung tập "Bảy năm không ra bệnh" (bay-nam-khong-ra-benh). Gốc tọa độ ghi ở từng món.
 * XÓM BÃI ven sông (dựng): ĐỀN BÀ NHỠ một gian nhỏ mái ngói rêu cuối xóm, cổng gạch hai trụ thấp, CÂY GẠO GIÀ ở cổng (ba mùa: lá xanh, hoa đỏ, trụi lá), SÔNG sau đền, bờ bên kia lũy tre.
 * TRONG ĐỀN: ban thờ sơn son nhỏ, khám màn đỏ (tranh Mẫu không rõ mặt), ba dải đỏ-xanh-trắng, nến đỏ, HÒM GỖ CŨ đựng khăn áo, chiếu hoa. KHĂN PHỦ DIỆN ĐỎ gấp vuông.
 * MẸT RAU MUỐNG của bà Nhỡ, nón lá; TÚI VẢI đựng tiền lẻ; XẤP GIẤY VIỆN; CÁI ĐÀI CŨ nút tắt; ĐÈN BÀN; CHỒNG VỞ; CÁNH HOA GẠO; OẢN; GẬY.
 * Bảng màu tập: hôm nay nắng nhẹ, nâu gỗ, đỏ nến ấm; hồi tưởng càng lùi càng nhạt (lớp Mo): ba năm 0.14 · năm năm 0.24 · bảy năm 0.32 · ngày đầu 0.40 ngả vàng. */
export { BoMoi, Chieu, Chu, DaiToi, DenDau, Nen, Nen1, NonLa, Oi, Quang, R, r01, Troi, useHas };
export const GO = "#5A3420", GO_S = "#8A5A34", NGOI = "#7A4A3A", REU = "#5E6E48", SON = "#A8281E";

/* ---------- THỜI GIAN: thẻ mốc và lớp nhạt màu ---------- */
/** thẻ mốc thời gian ở góc trên phải (kể ngược): gốc = góc trên phải, dòng to là mốc, dòng nhỏ là chú */
export const Moc: React.FC<{ chu: string; nho?: string; x?: number; y?: number; k?: number }> = ({ chu, nho, x = 1040, y = 150, k = 1 }) => {
  const f = useCurrentFrame(), o = len(f, 0, 12, 0, 1), w = Math.max(360, chu.length * 30 + 60);
  return <g transform={`translate(${x} ${y})`} opacity={o * k} strokeLinejoin="round">
    <rect x={-w} y={0} width={w} height={nho ? 150 : 104} rx={14} fill="#14121A" opacity={0.84} stroke={KIM} strokeWidth={4} />
    <path d={`M${-w + 24} 0 V-16 M-24 0 V-16`} stroke={KIM} strokeWidth={4} strokeLinecap="round" />
    <Chu x={-w / 2} y={66} s={48} c="#F8D860" a="middle" b={900} w={chu.length > 11 ? w - 50 : undefined}>{chu}</Chu>
    {nho && <Chu x={-w / 2} y={122} s={28} c="#E8E2D2" a="middle" b={600} w={nho.length > 14 ? w - 50 : undefined}>{nho}</Chu>}
  </g>;
};
/** lớp nhạt màu cho hồi tưởng: k càng lớn càng lùi xa (0.14 → 0.40); vang: ngả vàng cũ (ngày đầu) */
export const Mo: React.FC<{ k: number; vang?: boolean }> = ({ k, vang }) => <g><rect x={-300} y={-300} width={1680} height={2600} fill={vang ? "#EAD8B0" : "#E6DCCB"} opacity={k} /><rect x={-300} y={-300} width={1680} height={2600} fill="#000" opacity={k * 0.08} /></g>;
/** mưa phùn: hạt nhỏ xiên, mờ */
export const MuaPhun: React.FC<{ k?: number }> = ({ k = 0.5 }) => { const f = useCurrentFrame(); return <g opacity={k}>{vach(70).map((_, i) => { const t = (f / 26 + r01(i, 1)) % 1, x = r01(i, 2) * 1300 - 150 - t * 80, y = -200 + t * 2300; return <path key={i} d={`M${x} ${y} l-4 26`} stroke="#DCE4EC" strokeWidth={2} strokeLinecap="round" opacity={0.5 + 0.4 * r01(i, 3)} />; })}<rect x={-300} y={-300} width={1680} height={2600} fill="#B8C4CC" opacity={0.12} /></g>; };

/* ---------- CÂY GẠO ---------- */
/** cây gạo già: gốc = chân gốc (x, y), s = cỡ (s=1 cao ~1100). mua: "la" tán lá xanh · "hoa" hoa đỏ, hoa rơi · "trui" trụi lá tháng mười một. toi: đêm (thân sẫm). mo: giấc mơ (sương xanh) */
export const CayGao: React.FC<{ x: number; y: number; s?: number; mua: "la" | "hoa" | "trui"; toi?: boolean; mo?: boolean; roi?: boolean }> = ({ x, y, s = 1, mua, toi, mo, roi = true }) => {
  const f = useCurrentFrame(), than = mo ? "#5A6A62" : toi ? "#2A2018" : "#5A4636", canh = mo ? "#6A7A72" : toi ? "#352A20" : "#6A5444";
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={160} ry={22} fill="#000" opacity={0.2} />
    {/* thân to có bạnh gốc, gai, vết sẹo */}
    <path d="M-70 0 Q-60 -200 -50 -420 Q-46 -640 -30 -760 L30 -760 Q46 -640 50 -420 Q60 -200 80 0 Q0 24 -70 0Z" fill={than} stroke={L} strokeWidth={6} />
    <path d="M-90 0 Q-70 -60 -56 -120 M90 0 Q74 -60 58 -120" stroke={than} strokeWidth={22} fill="none" strokeLinecap="round" />
    {[-300, -480, -640].map((yy, i) => <path key={yy} d={`M${-44 + i * 4} ${yy} q30 ${i % 2 ? 14 : -14} 60 0`} stroke="#3A2A1E" strokeWidth={4} fill="none" />)}
    {vach(9).map((_, i) => <path key={i} d={`M${i % 2 ? -52 + i * 2 : 48 - i * 2} ${-120 - i * 62} l${i % 2 ? -14 : 14} -5 l${i % 2 ? 14 : -14} -6Z`} fill="#2E2218" />)}
    {/* cành: xòe ngang kiểu gạo, từng tầng */}
    <path d="M-20 -700 Q-180 -760 -340 -720 M-26 -600 Q-200 -640 -300 -560 M20 -720 Q200 -800 330 -760 M26 -620 Q180 -640 300 -580 M0 -760 Q-40 -880 -120 -940 M4 -760 Q60 -880 140 -930" stroke={canh} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M-300 -560 Q-380 -600 -440 -560 M300 -580 Q380 -620 430 -600 M-340 -720 Q-400 -780 -420 -840 M330 -760 Q400 -800 420 -870" stroke={canh} strokeWidth={12} fill="none" strokeLinecap="round" />
    {mua === "la" && vach(26).map((_, i) => { const cx = -430 + r01(i, 4) * 860, cy = -1000 + r01(i, 5) * 480; return <ellipse key={i} cx={cx} cy={cy} rx={60 + r01(i, 6) * 40} ry={34 + r01(i, 7) * 20} fill={mo ? "#8AB8A8" : toi ? "#263A2A" : i % 3 ? "#5E8A4A" : "#4E7A3E"} opacity={0.92} />; })}
    {mua === "hoa" && vach(34).map((_, i) => { const cx = -440 + r01(i, 4) * 880, cy = -1000 + r01(i, 5) * 470; return <g key={i} transform={`translate(${cx} ${cy}) rotate(${r01(i, 8) * 60})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-13} rx={9} ry={16} fill={mo ? "#E8707A" : "#D82A20"} stroke="#7A1410" strokeWidth={1.6} transform={`rotate(${r})`} />)}<circle r={6} fill="#F8D040" /></g>; })}
    {mua === "trui" && <path d="M-440 -560 l-30 -40 M-300 -560 l-20 -60 l-30 -20 M-420 -840 l-30 -20 l-10 -50 M-340 -720 l-40 -70 M-120 -940 l-30 -60 l-40 -10 M140 -930 l20 -70 l40 -10 M330 -760 l40 -70 l30 10 M430 -600 l40 -50 M300 -580 l20 -70 l40 -20 M420 -870 l20 -50 l30 -20" stroke={canh} strokeWidth={7} fill="none" strokeLinecap="round" />}
    {mua === "hoa" && roi && vach(8).map((_, i) => { const t = ((f * 0.7 + i * 50) % 300) / 300; return <g key={i} transform={`translate(${-380 + i * 110 + Math.sin(f / 15 + i) * 40} ${-900 + t * 900}) rotate(${f * 3 + i * 40})`} opacity={1 - t * 0.4}><ellipse rx={7} ry={13} fill="#D82A20" stroke="#7A1410" strokeWidth={1.2} /></g>; })}
  </g>;
};
/** hoa gạo rụng trên sân: rải quanh gốc (x, y), bán kính r */
export const HoaRung: React.FC<{ x: number; y: number; r?: number; n?: number; k?: number }> = ({ x, y, r = 400, n = 36, k = 1 }) => <g opacity={k}>{vach(n).map((_, i) => { const a = r01(i, 11) * Math.PI * 2, d = Math.sqrt(r01(i, 12)) * r; return <g key={i} transform={`translate(${x + Math.cos(a) * d} ${y + Math.sin(a) * d * 0.32}) rotate(${r01(i, 13) * 360})`}>{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} cy={-8} rx={5} ry={9} fill="#C8261C" stroke="#6A1410" strokeWidth={1.2} transform={`rotate(${q})`} />)}<circle r={3} fill="#E8B830" /></g>; })}</g>;
/** một cánh hoa gạo (năm cánh dày, nhụy vàng) nằm: gốc = tâm; s = cỡ */
export const BongGao: React.FC<{ x: number; y: number; s?: number; r?: number; k?: number }> = ({ x, y, s = 1, r = 0, k = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={k} strokeLinejoin="round">{[0, 72, 144, 216, 288].map((q, i) => <path key={q} d="M0 0 Q-16 -24 -8 -54 Q0 -66 8 -54 Q16 -24 0 0Z" fill={i % 2 ? "#D82A20" : "#C8241A"} stroke="#6A1410" strokeWidth={2} transform={`rotate(${q})`} />)}{[0, 72, 144, 216, 288].map((q) => <path key={q} d="M0 -8 L2 -44" stroke="#F2C040" strokeWidth={2} transform={`rotate(${q})`} />)}<circle r={9} fill="#F8D040" stroke="#B88A20" strokeWidth={2} /></g>;

/* ---------- SÔNG, LŨY TRE ---------- */
/** bụi tre: gốc = chân bụi; ba thân cong tỏa ra, lá tre thành chùm ở ngọn; s=1 cao ~320; toi: đêm */
export const BuiTre: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => { const than = toi ? "#1E2A1E" : "#6A8A3A", la = toi ? "#16201A" : "#3E7A3A"; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round">{[-30, 0, 30].map((k, i) => <g key={k}><path d={`M${k * 0.4} 0 Q${k} -180 ${k * 2.4} -${280 + (i % 2) * 40}`} stroke={than} strokeWidth={8} fill="none" />{[0.6, 0.8, 1].map((t, j) => { const px = k * 0.4 + (k * 2.4 - k * 0.4) * t, py = -(280 + (i % 2) * 40) * t; return <g key={j} transform={`translate(${px} ${py})`}>{[-50, -20, 15, 45].map((r, q) => <ellipse key={q} rx={34} ry={9} fill={la} transform={`rotate(${r + (j % 2) * 10}) translate(${q % 2 ? 26 : -26} 0)`} />)}</g>; })}</g>)}</g>; };
/** sông sau đền: dải nước từ y0 tới y1, bờ bên kia lũy tre; g giờ; gợn sóng lay */
export const Song: React.FC<{ y0: number; y1: number; g?: "ngay" | "chieu" | "som" | "dem" | "toi"; tre?: boolean }> = ({ y0, y1, g = "ngay", tre = true }) => {
  const f = useCurrentFrame(), id = useUid(), dem = g === "dem" || g === "toi";
  const c = g === "dem" ? ["#1A2240", "#0E1428"] : g === "toi" ? ["#5A4A6A", "#2A2238"] : g === "chieu" ? ["#E8A878", "#9A6A58"] : g === "som" ? ["#B8C8D0", "#7A8E98"] : ["#9AC4D8", "#5E8EA8"];
  return <g>
    {tre && <g>{vach(8).map((_, i) => <BuiTre key={i} x={-100 + i * 210 + r01(i, 2) * 60} y={y0 + 4} s={0.5 + r01(i, 3) * 0.2} toi={dem} />)}<path d={`M-300 ${y0 - 30} Q540 ${y0 - 60} 1380 ${y0 - 30} V${y0} H-300Z`} fill={dem ? "#1A2420" : "#4E7A46"} /></g>}
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect x={-300} y={y0} width={1680} height={y1 - y0} fill={`url(#${id})`} />
    {vach(12).map((_, i) => { const yy = y0 + 20 + ((i * 73 + f * 0.6) % (y1 - y0 - 30)); return <path key={i} d={`M${-200 + r01(i, 5) * 1300} ${yy} q40 -4 80 0 q40 4 80 0`} stroke={dem ? "#C8D8F0" : "#FFF"} strokeOpacity={0.35} strokeWidth={3} fill="none" />; })}
    {dem && <path d={`M820 ${y0} Q800 ${(y0 + y1) / 2} 840 ${y1}`} stroke="#FFF6D6" strokeOpacity={0.25} strokeWidth={30} fill="none" />}
  </g>;
};

/* ---------- ĐỒ VẬT ---------- */
/** mẹt rau muống: gốc = tâm mẹt; rau xanh xếp bó, vài bó dưa chuột; nhat: bàn tay đang nhặt */
export const MetRau: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <ellipse rx={150} ry={54} fill="#C8A866" stroke={L} strokeWidth={4} /><ellipse rx={136} ry={44} fill="#D8B878" stroke="#A88846" strokeWidth={2} />
  {vach(7).map((_, i) => <g key={i} transform={`translate(${-100 + i * 32} ${-6 + (i % 2) * 8}) rotate(${-10 + i * 3})`}><path d="M-10 30 L-4 -30 M0 30 L2 -34 M10 30 L8 -28" stroke="#3E7A38" strokeWidth={6} strokeLinecap="round" />{[-26, -14, -2].map((yy, k) => <path key={k} d={`M-4 ${yy} q-12 -6 -14 -16 q12 2 14 16Z M2 ${yy - 4} q12 -8 16 -16 q-12 0 -16 16Z`} fill="#4E9A48" stroke="#2E5A28" strokeWidth={1.2} />)}</g>)}
  <path d="M-60 24 Q0 34 60 24" stroke="#C8282A" strokeWidth={4} fill="none" />
</g>;
/** rổ rau trên hiên (nhặt dở): gốc = đáy rổ */
export const RoRau: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-80 0 L-96 -70 H96 L80 0Z" fill="#B89A5A" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M${-86 + i * 34} -66 L${-74 + i * 30} 0`} stroke="#8A6A34" strokeWidth={2} />)}<path d="M-96 -70 H96" stroke="#6A4A24" strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${-60 + i * 24} -70 l${-6 + (i % 3) * 6} -40`} stroke="#3E7A38" strokeWidth={5} strokeLinecap="round" />)}{vach(5).map((_, i) => <path key={i} d={`M${-56 + i * 26} -98 q-10 -6 -12 -16 q12 2 12 16Z`} fill="#4E9A48" stroke="#2E5A28" strokeWidth={1.2} />)}</g>;
/** túi vải đựng tiền lẻ (xanh bạc màu, dây rút): gốc = đáy túi; mo: miệng mở lộ tiền */
export const TuiVai: React.FC<{ x: number; y: number; s?: number; mo?: boolean }> = ({ x, y, s = 1, mo }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-70 0 Q-80 -80 -60 -130 L-50 -150 H50 L60 -130 Q80 -80 70 0Z" fill="#6A7A6A" stroke={L} strokeWidth={4} /><path d="M-56 -140 Q0 -120 56 -140" stroke="#4A5A4A" strokeWidth={6} fill="none" /><path d="M-30 -40 q20 -10 40 0" stroke="#000" strokeOpacity={0.12} strokeWidth={6} fill="none" />{mo ? <g>{[-14, 0, 14].map((k, i) => <rect key={k} x={-30 + k} y={-178 - i * 6} width={60} height={30} rx={3} fill={["#C8B8A0", "#8AB8C8", "#D8C8A0"][i]} stroke={L} strokeWidth={2} transform={`rotate(${-8 + i * 8} ${k} ${-160})`} />)}</g> : <path d="M-50 -150 Q0 -170 50 -150 L44 -140 Q0 -156 -44 -140Z" fill="#4A5A4A" stroke={L} strokeWidth={3} />}<path d="M-54 -146 q-20 10 -16 30 M54 -146 q20 10 16 30" stroke="#C8B890" strokeWidth={3} fill="none" /></g>;
/** xấp giấy viện: giấy xét nghiệm, phiếu, dấu đỏ; gốc = góc dưới trái xấp; s cỡ */
export const GiayVien: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 5 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  {vach(n).map((_, i) => <g key={i} transform={`translate(${i * 6} ${-i * 5}) rotate(${(i % 2 ? -1 : 1) * i * 1.5})`}><rect x={0} y={-260} width={200} height={260} fill={i === n - 1 ? "#F6F3EA" : "#ECE8DC"} stroke={L} strokeWidth={3} />{i === n - 1 && <g><Chu x={100} y={-226} s={16} c="#2A3A6A" a="middle" b={800} w={150}>PHIẾU XÉT NGHIỆM</Chu><Chu x={100} y={-206} s={11} c="#6A6A6A" a="middle" b={600}>Khoa Huyết học</Chu>{vach(8).map((_, k) => <path key={k} d={`M18 ${-180 + k * 20} H${100 + r01(k, 3) * 80}`} stroke="#5A6A8A" strokeWidth={2.4} />)}<path d="M18 -20 H180 M18 -40 H180" stroke="#C8C0B0" strokeWidth={2} /><circle cx={150} cy={-62} r={24} fill="none" stroke="#C8302A" strokeWidth={3} opacity={0.7} /><Chu x={150} y={-57} s={10} c="#C8302A" a="middle" b={800}>ĐÃ THU</Chu></g>}</g>)}
</g>;
/** cái đài cát sét cũ: gốc = giữa đáy; nút tắt (đèn đỏ không sáng) */
export const DaiCu: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <rect x={-150} y={-120} width={300} height={120} rx={8} fill="#6A6058" stroke={L} strokeWidth={4} /><path d="M-130 -120 L-100 -190 H100 L130 -120" fill="none" stroke="#A8A098" strokeWidth={5} /><path d="M100 -190 L110 -250" stroke="#A8A098" strokeWidth={5} />
  <circle cx={-90} cy={-60} r={38} fill="#3A3430" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <circle key={i} cx={-90} cy={-60} r={8 + i * 6} fill="none" stroke="#5A544E" strokeWidth={2} />)}
  <rect x={-34} y={-96} width={120} height={40} rx={4} fill="#D8D0B8" stroke={L} strokeWidth={2} /><path d="M-26 -76 H78" stroke="#8A2A2A" strokeWidth={2} />{vach(9).map((_, i) => <path key={i} d={`M${-22 + i * 12} -90 v6`} stroke="#3A3430" strokeWidth={1.6} />)}
  {vach(5).map((_, i) => <rect key={i} x={-30 + i * 24} y={-44} width={18} height={22} rx={2} fill={i === 4 ? "#8A2A2A" : "#2E2A28"} stroke={L} strokeWidth={2} />)}
  <Chu x={110} y={-30} s={12} c="#D8D0B8" a="middle" b={700}>OFF</Chu><circle cx={110} cy={-50} r={6} fill="#4A2020" stroke={L} strokeWidth={1.6} />
</g>;
/** đèn bàn chụp xanh: gốc = chân đèn; quầng vàng */
export const DenBan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><Quang x={-60} y={-110} r={420} k={0.85 + Math.sin(f / 9) * 0.03} c="#FFD27A" /><ellipse rx={60} ry={14} fill="#2A3A4A" stroke={L} strokeWidth={4} /><path d="M0 -10 Q10 -120 -40 -170" stroke={L} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M0 -10 Q10 -120 -40 -170" stroke="#3A5A6A" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-120 -140 L-100 -200 H0 L20 -140Z" fill="#2E6A5A" stroke={L} strokeWidth={4} /><path d="M-116 -142 H16" stroke="#FFF2B0" strokeWidth={6} /></g>; };
/** chồng vở học sinh (bìa xanh, nâu, trắng): gốc = giữa đáy chồng; n cuốn */
export const ChongVo: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 9 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{vach(n).map((_, i) => <g key={i} transform={`translate(${(r01(i, 2) - 0.5) * 16} ${-i * 14}) rotate(${(r01(i, 3) - 0.5) * 4})`}><rect x={-90} y={-14} width={180} height={14} fill={["#4A7AB8", "#C8A878", "#F2EEE4", "#7AA86A"][i % 4]} stroke={L} strokeWidth={2.4} /><path d="M-90 -14 H90" stroke="#FFF" strokeOpacity={0.4} strokeWidth={2} /></g>)}</g>;
/** vở mở, chữ học sinh và vết bút đỏ chấm: gốc = giữa gáy; s; cham: 0..1 phần đã chấm */
export const VoMo: React.FC<{ x: number; y: number; s?: number; r?: number; cham?: number }> = ({ x, y, s = 1, r = 0, cham = 0.5 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <path d="M-300 -200 Q-150 -210 -4 -196 V200 Q-150 214 -300 200Z M4 -196 Q150 -210 300 -200 V200 Q150 214 4 200Z" fill="#F6F3E8" stroke={L} strokeWidth={4} />{vach(9).map((_, i) => <path key={i} d={`M-280 ${-160 + i * 40} Q-150 ${-166 + i * 40} -20 ${-156 + i * 40} M20 ${-156 + i * 40} Q150 ${-166 + i * 40} 280 ${-160 + i * 40}`} stroke="#C8D4E0" strokeWidth={1.6} fill="none" />)}
  <path d="M-240 -200 V200 M40 -196 V200" stroke="#E8A0A0" strokeWidth={1.6} />
  {vach(8).map((_, i) => <path key={i} d={`M-230 ${-150 + i * 40} q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 ${i % 3 ? "t20 0 t20 0" : ""}`} stroke="#2A3A8A" strokeWidth={2.2} fill="none" />)}
  {vach(Math.round(8 * cham)).map((_, i) => <path key={i} d={`M-220 ${-140 + i * 40} q30 10 60 -6`} stroke="#C8302A" strokeWidth={2.6} fill="none" />)}
  <Chu x={-100} y={-120} s={22} c="#C8302A" b={800} o={cham > 0.3 ? 1 : 0}>7,5</Chu>
</g>;
/** bút bi đỏ: gốc = ngòi, r góc */
export const ButDo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 L8 -20 H-8Z" fill="#B8B8B0" stroke={L} strokeWidth={2} /><rect x={-9} y={-170} width={18} height={150} rx={6} fill="#C8302A" stroke={L} strokeWidth={2.4} /><path d="M-9 -150 H9" stroke="#8A1A14" strokeWidth={3} /><rect x={-5} y={-176} width={10} height={10} fill="#8A1A14" /></g>;
/** khăn phủ diện đỏ gấp vuông: gốc = tâm, s; viền kim tuyến */
export const KhanGap: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-90 20 L-80 -40 H90 L80 20Z" fill={DO_D} stroke={L} strokeWidth={4} /><path d="M-96 -20 L-86 -72 H84 L74 -20Z" fill={DO} stroke={L} strokeWidth={4} /><path d="M-82 -62 H76 M-88 -32 H70" stroke={KIM} strokeWidth={3} /><path d="M-20 -72 Q0 -58 20 -72" stroke={DO_D} strokeWidth={3} fill="none" /></g>;
/** oản trắng bọc giấy bóng kính đỏ: gốc = đáy */
export const Oan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-24 0 L-18 -60 Q0 -70 18 -60 L24 0Z" fill="#F4F0E6" stroke={L} strokeWidth={3} /><path d="M-24 0 L-18 -60 Q0 -70 18 -60 L24 0Z" fill="#E8302A" opacity={0.45} /><path d="M-10 -60 Q0 -90 10 -60" stroke="#E8302A" strokeWidth={4} fill="none" /><path d="M-26 -8 H26" stroke="#F2C84A" strokeWidth={3} /></g>;
/** bánh gói lá (chưng nhỏ) xếp đĩa: gốc = tâm đĩa */
export const DiaLoc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={120} ry={36} fill="#E8E2D2" stroke={L} strokeWidth={3} />{[-70, -20, 30].map((k, i) => <Oan key={k} x={k} y={-4 + (i % 2) * 6} s={0.9} />)}{[60, 90].map((k) => <rect key={k} x={k - 24} y={-44} width={44} height={36} rx={4} fill="#4E8A3A" stroke={L} strokeWidth={2.4} />)}<path d="M40 -26 H110" stroke="#C8282A" strokeWidth={3} /></g>;
/** gậy tre chống: gốc = đầu dưới, r góc */
export const Gay: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0 V-300" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M0 0 V-300" stroke="#B89A5A" strokeWidth={8} strokeLinecap="round" />{[-80, -160, -240].map((yy) => <path key={yy} d={`M-5 ${yy} H5`} stroke="#8A6A34" strokeWidth={3} />)}<circle cy={-300} r={9} fill="#8A6A34" stroke={L} strokeWidth={2} /></g>;
/** hòm gỗ cũ đựng khăn áo: gốc = giữa đáy mặt trước; mo: nắp mở, khăn áo gấp bên trong và trên nắp */
export const HomGo: React.FC<{ x: number; y: number; s?: number; mo?: boolean }> = ({ x, y, s = 1, mo }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M-200 0 V-160 H200 V0Z" fill={GO} stroke={L} strokeWidth={5} /><path d="M200 0 V-160 L260 -200 V-40Z" fill="#3A1E12" stroke={L} strokeWidth={5} />
  {vach(4).map((_, i) => <path key={i} d={`M-190 ${-30 - i * 36} H190`} stroke="#3A1E12" strokeWidth={3} />)}<path d="M-200 -160 H200 M-200 0 H200" stroke="#2A1810" strokeWidth={6} />
  <rect x={-24} y={-110} width={48} height={40} rx={4} fill="#8A7A4A" stroke={L} strokeWidth={3} /><circle cy={-90} r={8} fill="#2A1810" />
  {mo ? <g><path d="M-200 -160 L-170 -330 H230 L260 -200 L200 -160Z" fill={GO_S} stroke={L} strokeWidth={5} /><path d="M-190 -160 H190 L200 -200 H-180Z" fill="#2A1810" />{[["#C8302A", -140], ["#3E8A4E", -70], ["#E8E0D0", 0], ["#E8C24A", 70]].map(([c, k], i) => <g key={i} transform={`translate(${k} -180)`}><path d="M-60 0 L-54 -34 H54 L60 0Z" fill={c as string} stroke={L} strokeWidth={3} /><path d="M-50 -10 H50" stroke="#000" strokeOpacity={0.15} strokeWidth={2} /></g>)}</g> : <path d="M-200 -160 L-170 -200 H230 L200 -160Z" fill={GO_S} stroke={L} strokeWidth={5} />}
</g>;
/** nến đỏ to cắm cốc: gốc = chân */
export const NenDo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <Nen1 x={x} y={y} s={s} />;
/** bát hương sứ: gốc = đáy; khói */
export const BatHuong: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 3 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-60 0 Q-66 -70 0 -72 Q66 -70 60 0Z" fill="#B8862E" stroke={L} strokeWidth={4} /><path d="M-40 -40 Q0 -30 40 -40" stroke="#8A6A1E" strokeWidth={3} fill="none" /><ellipse cy={-70} rx={54} ry={12} fill="#6A5A4A" />{vach(n).map((_, i) => { const c = (i - (n - 1) / 2) * 16; return <g key={i}><path d={`M${c} -72 V-150`} stroke="#B8282A" strokeWidth={4} /><circle cx={c} cy={-152} r={4} fill="#FF6A3A" /><path d={`M${c} -156 q${Math.sin(f / 14 + i) * 16} -50 ${Math.sin(f / 20 + i) * 8} -110`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} /></g>; })}</g>; };
/** tấm giấy gấp đôi đặt trên gối (đơn ly hôn, không ghi chữ rõ): gốc = tâm */
export const ToGiay: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-70} y={-90} width={140} height={180} fill="#F4F0E6" stroke={L} strokeWidth={3} /><path d="M-70 0 H70" stroke="#C8C0A8" strokeWidth={2} />{vach(5).map((_, i) => <path key={i} d={`M-50 ${-64 + i * 16} H${30 - (i % 2) * 20}`} stroke="#8A8AA0" strokeWidth={2.4} />)}<path d="M-50 40 H-10 M20 60 q10 -10 30 0" stroke="#4A4A8A" strokeWidth={2.4} fill="none" /></g>;
/** chiếc xe đạp mini nữ (khung cong, giỏ trước): gốc = mặt đất giữa hai bánh; quay: góc bánh */
export const XeDap: React.FC<{ x: number; y: number; s?: number; flip?: boolean; quay?: number; c?: string }> = ({ x, y, s = 1, flip, quay = 0, c = "#B84A5A" }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
  {[-150, 150].map((k) => <g key={k} transform={`translate(${k} -100) rotate(${quay})`}><circle r={100} fill="none" stroke={L} strokeWidth={12} /><circle r={100} fill="none" stroke="#3A3A3E" strokeWidth={6} />{vach(10).map((_, i) => <path key={i} d="M0 0 V-96" stroke="#A8A8A0" strokeWidth={2.4} transform={`rotate(${i * 36})`} />)}<circle r={10} fill="#8A8A82" stroke={L} strokeWidth={2} /></g>)}
  <path d="M-150 -100 L-60 -240 L60 -230 L150 -100 M-60 -240 L20 -110 L60 -230 M20 -110 L-150 -100" stroke={L} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M-150 -100 L-60 -240 L60 -230 L150 -100 M-60 -240 L20 -110 L60 -230 M20 -110 L-150 -100" stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />
  <path d="M-60 -240 L-80 -300 H-30 M60 -230 L80 -300 L110 -310" stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M-100 -300 L-40 -306" stroke={L} strokeWidth={14} strokeLinecap="round" />
  <path d="M110 -320 L170 -330 L160 -270 H120Z" fill="#C8A866" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <path key={i} d={`M${120 + i * 12} -320 v50`} stroke="#8A6A34" strokeWidth={2} />)}
  <g transform={`translate(20 -110) rotate(${quay * 2})`}><circle r={26} fill="none" stroke={L} strokeWidth={6} /><path d="M-40 -30 L40 30" stroke={L} strokeWidth={8} /></g>
  <path d="M-150 -100 L-30 -170" stroke="#6A6A6A" strokeWidth={6} />
</g>;
/** xe máy số cũ nhìn ngang (đầu xe bên trái): gốc = mặt đất giữa xe */
export const XeMay: React.FC<{ x: number; y: number; s?: number; flip?: boolean; c?: string }> = ({ x, y, s = 1, flip, c = "#8A2A2A" }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
  {[-170, 170].map((k) => <g key={k}><circle cx={k} cy={-90} r={88} fill="#1E1A1A" stroke={L} strokeWidth={5} /><circle cx={k} cy={-90} r={48} fill="#9AA0A6" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M${k} -90 l0 -44`} stroke="#5A5A60" strokeWidth={5} transform={`rotate(${i * 60} ${k} -90)`} />)}</g>)}
  <path d="M-230 -160 Q-200 -250 -130 -240 L-60 -230 Q0 -236 60 -224 L140 -200 Q200 -180 210 -150 L160 -140 Q60 -160 -40 -150 Q-120 -140 -170 -120Z" fill={c} stroke={L} strokeWidth={5} />
  <path d="M-70 -236 Q0 -270 90 -236 L80 -222 Q0 -250 -60 -224Z" fill="#2A2424" stroke={L} strokeWidth={4} />
  <path d="M-240 -200 L-230 -300 M-230 -300 L-280 -320 M-230 -300 L-190 -312" stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" /><rect x={-260} y={-260} width={60} height={50} rx={10} fill="#F2E8C8" stroke={L} strokeWidth={4} />
  <path d="M-60 -150 Q-40 -60 20 -70 Q60 -80 70 -140" fill="#4A4A50" stroke={L} strokeWidth={4} /><path d="M-100 -120 H-30" stroke={L} strokeWidth={8} /><path d="M100 -150 L180 -120" stroke={L} strokeWidth={8} /><path d="M-20 -100 L60 -96 L80 -120" stroke="#5A5A60" strokeWidth={6} fill="none" />
</g>;
/** mâm lễ phủ khăn vuông (đỏ) bà ôm trên xe: gốc = giữa đáy mâm */
export const MamPhu: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={110} ry={26} fill="#C8A040" stroke={L} strokeWidth={4} /><path d="M-100 -10 Q-110 -120 0 -140 Q110 -120 100 -10 Q60 10 0 8 Q-60 10 -100 -10Z" fill="#C8302A" stroke={L} strokeWidth={4} /><path d="M-70 -60 Q0 -80 70 -60" stroke="#8A1A14" strokeWidth={3} fill="none" /><path d="M-96 -16 L-120 30 M96 -16 L120 30" stroke="#C8302A" strokeWidth={10} strokeLinecap="round" /></g>;
/** bục giảng và bảng đen: gốc = mép dưới bảng giữa; w rộng bảng */
export const BangDen: React.FC<{ x: number; y: number; w?: number; h?: number; chu?: boolean }> = ({ x, y, w = 900, h = 420, chu = true }) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
  <rect x={-w / 2 - 14} y={-h - 14} width={w + 28} height={h + 28} fill="#5A3A24" stroke={L} strokeWidth={5} /><rect x={-w / 2} y={-h} width={w} height={h} fill="#2E4A3A" stroke={L} strokeWidth={3} />
  <path d={`M${-w / 2 + 20} ${-h + 40} q${w / 3} -6 ${w - 60} 0`} stroke="#FFF" strokeOpacity={0.08} strokeWidth={30} fill="none" />
  {chu && <g><Chu x={-w / 2 + 40} y={-h + 70} s={34} c="#F2EEE0" b={700}>Ngữ văn 9</Chu><Chu x={-w / 2 + 40} y={-h + 130} s={28} c="#F2EEE0" b={600} o={0.9}>Bài: Đoàn thuyền đánh cá</Chu><Chu x={-w / 2 + 40} y={-h + 190} s={26} c="#F2EEE0" b={500} o={0.85}>1. Tác giả · Huy Cận</Chu><path d={`M${-w / 2 + 40} ${-h + 230} h300 M${-w / 2 + 40} ${-h + 270} h380 M${-w / 2 + 40} ${-h + 310} h220`} stroke="#F2EEE0" strokeOpacity={0.6} strokeWidth={3} /></g>}
  <rect x={-w / 2 - 14} y={14} width={w + 28} height={16} fill="#8A6A44" stroke={L} strokeWidth={3} />{[-200, -120, 60].map((k) => <rect key={k} x={k} y={4} width={40} height={10} rx={3} fill="#F6F2E6" stroke={L} strokeWidth={1.6} />)}
</g>;
/** bàn học sinh hai chỗ: gốc = giữa mép trước mặt bàn */
export const BanHS: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-160 0 L-150 -40 H150 L160 0Z" fill="#C8A878" stroke={L} strokeWidth={4} /><rect x={-160} y={0} width={320} height={18} fill="#8A6A44" stroke={L} strokeWidth={3} />{[-140, 140].map((k) => <path key={k} d={`M${k} 18 V120`} stroke="#4A4A50" strokeWidth={10} />)}</g>;
/** cửa sổ lớp học khung xanh, nắng chiều: gốc = góc trên trái */
export const CuaSo: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string; troi?: string }> = ({ x, y, w = 240, h = 300, c = "#3A6A8A", troi = "#DCE8F0" }) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><rect width={w} height={h} fill={troi} stroke={L} strokeWidth={5} /><path d={`M${w / 2} 0 V${h} M0 ${h / 2} H${w}`} stroke={c} strokeWidth={10} /><rect width={w} height={h} fill="none" stroke={c} strokeWidth={14} /></g>;
