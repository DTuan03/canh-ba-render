import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanKeToan, Bua, Chieu, DienThoai, GoiKeo, KhayMoi, Oi, Phach, Quang, SoCong, Tay, TayChap, XuongMay, useHas, FONT } from "./DongTinhChung";
import { clampX, DA_DIU, DA_THINH, DA_TOAN, DA_VINH, L, Roi, useMocCuoi, vach } from "./DongTinhNguoi";

/* ẢNH CẬN tập "Đồng tỉnh": mỗi biến thể một khung, vật chính ở giữa khung (y 700–1500), phụ đề dưới 1710 không đè. */
const CanBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), cuoi = useMocCuoi("Can", variant, 120);
  // hai lần: hai ô, trái mắt Dịu (áo xanh, mắt mở to), phải mắt ông Vịnh (khăn xếp, nhìn nghiêng); nhãn LẦN MỘT · LẦN HAI
  if (has("hailan")) return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#120E18" />
    {[[0, "diuXanh", "LẦN MỘT", "MẮT DỊU", "#2F8A5C"], [1, "vinh", "LẦN HAI", "MẮT ÔNG VỊNH", "#8A5A2E"]].map(([i, who, a, b, c]) => { const x0 = (i as number) * 540; return <g key={a as string}>
      <rect x={x0 + 20} y={420} width={500} height={1080} rx={24} fill={c as string} opacity={0.25} /><rect x={x0 + 20} y={420} width={500} height={1080} rx={24} fill="none" stroke="#FFF" strokeOpacity={0.4} strokeWidth={4} />
      <g clipPath={`inset(0)`}><Roi who={who as string} x={x0 + 270} y={1900} s={2.1} e="neutral" mieng="neutral" mat={i ? "mo" : "to"} nhin={i ? -8 : 0} dau={i ? -4 : 0} khongT khongP /></g>
      <rect x={x0 + 20} y={1300} width={500} height={200} fill="#120E18" opacity={0.7} />
      <text x={x0 + 270} y={1380} fontFamily={FONT} fontWeight={800} fontSize={54} fill="#F2E8D0" textAnchor="middle" letterSpacing={4}>{a as string}</text><text x={x0 + 270} y={1450} fontFamily={FONT} fontWeight={600} fontSize={38} fill="#F2E8D0" textAnchor="middle" letterSpacing={3}>{b as string}</text>
    </g>; })}
    <Oi k={0.3} />
  </g>;
  // sổ kế toán cộng ba lần ba kết quả gạch xóa, bàn kế toán, tay cầm bút run; xưởng may sau kính
  if (has("so")) { const r = Math.sin(f / 2.2) * 2; return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#D8D4C8" /><XuongMay x0={-300} y0={-100} w={1680} h={760} /><rect x={-300} y={-100} width={1680} height={760} fill="#8AA0B0" opacity={0.35} />
    <BanKeToan x={540} y={1800} s={1.1} />
    <SoCong x={420} y={1480} s={0.95} r={-6} />
    <Tay x={760 + r} y={1300} s={0.9} r={-150} da={DA_DIU} ao="#F4F0E8"><path d="M-10 -40 L-70 170" stroke="#2A3A6A" strokeWidth={10} strokeLinecap="round" /><path d="M-10 -40 l6 -16" stroke={L} strokeWidth={8} /></Tay>
    <Oi k={0.25} c="#2A2A30" />
  </g>; }
  // màn hình bài viết trên mạng, tay cầm ngang mặt, giờ 02:58 → 03:00 ở cụm cuối, cuộn chậm
  if (has("dienthoai")) return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#0E1020" /><Quang x={540} y={1100} r={900} k={0.5} c="#4A6AA0" />
    <Tay x={720} y={1760} s={1.3} r={-20} da={DA_DIU} ao="#D8C8E0" />
    <DienThoai x={540} y={1100} s={1.55} r={-6} gio={f >= cuoi ? "03:00" : "02:58"} cuon={Math.min(1, f / 200)} />
    <Oi k={0.45} />
  </g>;
  // trong khăn: đỏ tối, hai bàn tay Dịu chắp lạy, run
  if (has("layKhan")) { const r = Math.sin(f / 1.9) * 3; return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#4A0A0A" />{vach(5).map((_, i) => <Quang key={i} x={200 + i * 180} y={700 + Math.sin(i) * 80} r={200} k={0.5} c="#FF6A3A" />)}
    {vach(7).map((_, i) => <path key={i} d={`M${-200 + i * 240} -300 Q${-150 + i * 240 + Math.sin(f / 40 + i) * 20} 900 ${-220 + i * 240} 2300`} stroke="#5E100E" strokeWidth={34} fill="none" opacity={0.6} />)}
    <g transform={`translate(${540 + r} ${860 + r * 0.5})`}><TayChap x={0} y={0} s={1.25} da="#C89088" ao="#8A2A2A" /></g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#2A0404" opacity={0.3 + 0.15 * Math.sin(f / 12)} /><Oi k={0.5} c="#1A0202" />
  </g>; }
  // cận mặt Dịu giá Chầu Lục: khăn xanh, mắt mở to, ánh lửa mồi cam soi nghiêng, không cười
  if (has("matLua")) return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#1A0E10" /><Quang x={120} y={900} r={700} k={1} c="#FFB050" /><Quang x={960} y={1300} r={500} k={0.8} c="#FFA040" />
    <Roi who="diuXanh" x={540} y={2200} s={3.3} e="neutral" mieng="neutral" mat="to" nhin={-4} dau={-3} khongT khongP />
    <g opacity={0.35 + 0.2 * Math.abs(Math.sin(f / 5))}><rect x={-300} y={-300} width={1680} height={2300} fill="#FF8A30" opacity={0.18} /></g>
    <Oi k={0.45} />
  </g>;
  // bà Thịnh nắm tay Dịu (tay Dịu cầm gói kẹo run), nhìn cận, chiếu hoa dưới
  if (has("namTay")) { const r = Math.sin(f / 2) * 2.5; return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#2A1A12" /><Chieu q={[[-300, 600], [1380, 600], [1380, 2300], [-300, 2300]]} n={16} v="#B8302A" c="#C8A860" /><Quang x={540} y={900} r={900} k={0.6} c="#FFA040" />
    <Tay x={300 + r} y={1180} s={1.4} r={-70} da={DA_DIU} ao="#2F8A5C" />
    <GoiKeo x={520} y={1060} s={1.3} r={-18} />
    <Tay x={900} y={880} s={1.35} r={140} da={DA_THINH} ao="#6A5040" dau={false}><path d="M-30 20 q10 -20 30 -14 M-20 60 q14 -16 32 -8" stroke={L} strokeWidth={3} fill="none" opacity={0.5} /></Tay>
    <Tay x={760} y={1420} s={1.1} r={170} da={DA_THINH} ao="#6A5040" />
    <Oi k={0.45} />
  </g>; }
  // tay ông Vịnh trên phách: nhịp đều, rồi từ cụm giữa nhanh lên nửa nhịp
  if (has("phach")) { const nhanh = f > cuoi * 0.5, go = Math.max(0, Math.sin(f / (nhanh ? 1.9 : 2.8))); return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#1E1410" /><Chieu q={[[-300, 500], [1380, 500], [1380, 2300], [-300, 2300]]} n={16} v="#B8302A" c="#B89850" /><Quang x={300} y={700} r={800} k={0.5} c="#FFA040" />
    <Tay x={260} y={1380} s={1.1} r={-100} da={DA_VINH} ao="#1E1A22" />
    <Phach x={520} y={1260} s={2.4} r={-6} go={go} />
    <Tay x={880} y={880 - go * 40} s={1.2} r={135 + go * 10} da={DA_VINH} ao="#1E1A22"><path d="M-40 -10 q14 -8 30 2 M-50 30 q14 -8 30 2" stroke={L} strokeWidth={3} fill="none" opacity={0.5} /></Tay>
    {nhanh && <g>{vach(3).map((_, i) => <path key={i} d={`M${440 + i * 100} ${1040 - i * 10} q10 -30 0 -60`} stroke="#FFF" strokeOpacity={0.6} strokeWidth={4} fill="none" />)}</g>}
    <Oi k={0.45} />
  </g>; }
  // chân Dịu trên chiếu, vạt áo xanh, bước đổi theo nhịp; ánh lửa mồi từ trên
  if (has("buoc")) { const nhanh = f > cuoi * 0.5, k = Math.sin(f / (nhanh ? 3.2 : 5)), a = k * 60; return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#1E1410" /><Chieu q={[[-300, 700], [1380, 700], [1380, 2300], [-300, 2300]]} n={18} v="#B8302A" c="#C8A860" /><Quang x={540} y={500} r={900} k={0.8} c="#FFB050" />
    <path d="M100 -300 L60 1100 Q540 1180 1020 1100 L980 -300Z" fill="#2F8A5C" stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <path key={i} d={`M${160 + i * 120} 200 Q${150 + i * 120 + Math.sin(f / 9 + i) * 20} 700 ${160 + i * 120} 1100`} stroke="#1C5A3A" strokeWidth={6} fill="none" opacity={0.6} />)}<path d="M60 1100 Q540 1180 1020 1100" stroke="#F2C23C" strokeWidth={10} fill="none" />
    {[[-1, 360], [1, 700]].map(([d, x]) => <g key={x} transform={`translate(${x + a * (d as number)} ${1360 - Math.max(0, -k * (d as number)) * 60})`}><rect x={-70} y={-50} width={140} height={50} rx={10} fill="#1C5A3A" stroke={L} strokeWidth={5} /><ellipse cx={0} cy={0} rx={110} ry={44} fill={DA_DIU} stroke={L} strokeWidth={6} /><path d="M-60 -10 q20 -14 40 -4 M-70 10 q30 -8 60 0" stroke={L} strokeWidth={3} fill="none" opacity={0.5} /></g>)}
    <Oi k={0.45} />
  </g>; }
  // hai bàn tay thợ cơ khí chắp trước ngực sơ mi kẻ, vết dầu mỡ, run nhẹ
  if (has("tayChap")) { const r = Math.sin(f / 2.5) * 1.5; return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#1A1812" /><Quang x={540} y={1000} r={900} k={0.6} c="#FF9A40" />
    <path d="M-100 -300 H1180 V2300 H-100Z" fill="#3E6A90" /><g stroke="#2E5070" strokeWidth={5} opacity={0.6}>{vach(14).map((_, i) => <path key={i} d={`M${-100 + i * 100} -300 V2300`} />)}{vach(14).map((_, i) => <path key={i} d={`M-100 ${-300 + i * 200} H1180`} />)}</g>
    <g transform={`translate(${540 + r} 700)`}><TayChap x={0} y={0} s={1.35} da={DA_TOAN} ao="#4E7AA0" dau /></g>
    <Oi k={0.5} />
  </g>; }
  // bà Thịnh lau nước mắt bằng mu bàn tay, tay kia giữ gói kẹo
  if (has("lauMat")) return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#1E1410" /><Quang x={540} y={1000} r={900} k={0.6} c="#FFA040" />
    <Roi who="thinh" x={540} y={2200} s={3} e="sad" mieng="sad" mat="khoc" dau={6} khongT p={[700, 1780]} gt={1} gp={1} dai={40} />
    <Tay x={440} y={1572} s={0.95} r={22} da={DA_THINH} ao="#6A5040" />
    <GoiKeo x={720} y={1480} s={1.2} r={-15} />
    <Oi k={0.45} />
  </g>;
  // khay ngoài ban: hai bó mồi đã dụi tắt đầu đen; ngọn lửa nhỏ bốc lại (khay); cháy rồi tắt ở cụm cuối (khayTat)
  if (has("khay") || has("khayTat")) { const tat = has("khayTat"), lua = tat ? interpolate(f, [0, 10, cuoi, cuoi + 24], [0.9, 1, 1, 0], clampX) : interpolate(f, [50, 90], [0, 1], clampX); return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#2A0C0A" /><rect x={-300} y={-300} width={1680} height={1300} fill="#A8281E" /><path d="M-300 1000 H1380" stroke="#E8C24A" strokeWidth={26} />{vach(6).map((_, i) => <path key={i} d={`M${-200 + i * 280} -300 V1000`} stroke="#701610" strokeWidth={8} />)}
    <rect x={-300} y={1000} width={1680} height={1300} fill="#B8862E" /><path d="M-300 1060 H1380" stroke="#8A5A1E" strokeWidth={6} />
    <Quang x={540} y={800} r={700} k={0.35} c="#FFA040" />
    {tat && <g opacity={0.5}><rect x={760} y={-300} width={520} height={1300} fill="#1E1818" /><Roi who="diuLech" x={1020} y={1000} s={1.1} dau={-6} t={[940, 760]} p={[1100, 780]} gt={-1} gp={1} /><Quang x={1020} y={600} r={300} k={0.6} c="#FFD080" /></g>}
    <KhayMoi x={540} y={1360} s={2.1} lua={lua} khoi={!tat && lua < 0.3} />
    <Oi k={0.4} />
  </g>; }
  // cận búa đóng đinh vào giá bát hương, bàn tay thợ dầu mỡ giữ giá
  if (has("bua")) { const g = Math.max(0, Math.sin(f / 3)); return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#6A3A1E" />{vach(5).map((_, i) => <path key={i} d={`M-300 ${200 + i * 400} Q540 ${180 + i * 400} 1380 ${220 + i * 400}`} stroke="#4E2A14" strokeWidth={10} fill="none" />)}
    <g transform="translate(540 1300)"><path d="M-300 0 L-280 -140 H280 L300 0Z" fill="#8A5230" stroke={L} strokeWidth={6} /><path d="M-280 -140 V-200 H280 V-140" fill="#A86A3A" stroke={L} strokeWidth={5} /><path d="M-40 -150 Q-50 -300 0 -304 Q50 -300 40 -150Z" fill="#B8862E" stroke={L} strokeWidth={5} opacity={0.9} /><path d="M240 -160 l12 -40 M244 -160 l-4 -46" stroke="#C8C8C0" strokeWidth={6} strokeLinecap="round" /></g>
    <Tay x={330} y={1310} s={1.1} r={80} da={DA_TOAN} ao="#4E7AA0" dau />
    <Tay x={800} y={1160 + g * 60} s={1.2} r={-80 + g * 14} da={DA_TOAN} ao="#4E7AA0" dau><Bua x={0} y={-210} s={1.3} r={0} /></Tay>
    <Oi k={0.45} />
  </g>; }
  return <g><rect x={-300} y={-300} width={1680} height={2300} fill="#1A1412" /></g>;
};
export const CAN: Record<string, BgTap> = {
  dongTinhCan: {
    label: "Ảnh cận tập Đồng tỉnh (vật chính giữa khung y 700–1500)",
    variants: { hailan: "hai ô: mắt Dịu · mắt ông Vịnh", so: "sổ kế toán cộng ba kết quả gạch xóa, xưởng may sau kính", dienthoai: "màn hình bài viết, 02:58→03:00", layKhan: "trong khăn đỏ, hai bàn tay chắp run", matLua: "cận mặt Dịu mắt mở to, ánh lửa mồi", namTay: "bà Thịnh nắm tay Dịu cầm gói kẹo", phach: "tay ông Vịnh trên phách, đổi nhịp nhanh ở nửa sau", buoc: "chân Dịu trên chiếu, bước đổi nhịp", tayChap: "hai bàn tay thợ cơ khí chắp, vết dầu", lauMat: "bà Thịnh lau nước mắt, gói kẹo", khay: "khay hai bó mồi tắt, ngọn lửa nhỏ bốc lại", khayTat: "ngọn lửa cháy rồi tắt ở cụm cuối, bóng Dịu đứng dậy", bua: "búa đóng đinh giá bát hương, tay dầu mỡ" },
    render: (v) => <CanBg variant={v} />,
  },
};
