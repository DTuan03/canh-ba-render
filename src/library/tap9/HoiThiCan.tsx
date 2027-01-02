import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AO_CHAU, Bang, Bong, Chu, Cup, DienThoai, KIM, len, LN, Oi, P, Phieu, PhongBi, Quang, R, r01, ThanhChat, useHas, vach } from "./HoiThiChung";

/* ẢNH CẬN tập hoi-thi-hau-dong (hoiThiCan, variant = món). Mọi cận có mặt nền (gỗ, chiếu, vải) và ánh sáng có nguồn. */

/** bàn tay nhìn từ trên (gốc = cổ tay), ngón hướng theo r. ao = màu tay áo */
const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; da?: string; ao?: string; kum?: boolean }> = ({ x, y, r = 0, s = 1, da = "#DDAE88", ao = "#2C5E5A", kum }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><P d="M-70 300 L-56 10 H56 L70 300Z" f={ao} w={6} /><path d="M-56 40 H56" stroke={KIM} strokeWidth={0} />
  <P d={kum ? "M-50 0 Q-70 -60 -50 -120 Q0 -150 50 -120 Q70 -60 50 0Z" : "M-48 0 Q-60 -70 -46 -110 L-40 -200 Q-30 -214 -20 -200 L-16 -128 L-10 -226 Q0 -240 10 -226 L12 -130 L22 -214 Q32 -226 42 -212 L36 -116 Q60 -96 52 -40 L48 0Z"} f={da} w={5} />{!kum && <path d="M-46 -60 Q-80 -80 -92 -130 Q-84 -140 -72 -132 Q-60 -100 -40 -90" fill={da} stroke={LN} strokeWidth={5} />}</g>;
/** mặt bàn gỗ */
const MatGo: React.FC<{ toi?: boolean }> = ({ toi }) => <g><rect x={-300} y={-300} width={1680} height={2600} fill={toi ? "#4A2C1C" : "#8A5A36"} />{vach(14).map((_, i) => <path key={i} d={`M-300 ${-200 + i * 170} Q540 ${-230 + i * 170 + r01(i, 2) * 40} 1380 ${-190 + i * 170}`} stroke={toi ? "#3A2014" : "#7A4A2A"} strokeWidth={6} fill="none" />)}</g>;
/** đèn sân khấu đổi màu hắt lên mặt bàn */
const HatDen: React.FC = () => { const f = useCurrentFrame(), c = ["#3AE07A", "#FF3A4A", "#A65AFF"][Math.floor(f / 22) % 3]; return <g style={{ mixBlendMode: "screen" }}><rect x={-300} y={-300} width={1680} height={2600} fill={c} opacity={0.12 + 0.06 * Math.sin(f / 4)} /></g>; };
/** pin yếu ở góc màn hình */
const Pin: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => <g><R x={x} y={y} w={46} h={22} f="none" s="#fff" k={3} r={4} /><rect x={x + 3} y={y + 3} width={40 * p} height={16} fill={p < 0.1 ? "#FF3A3A" : "#4AF06A"} /><Chu x={x - 8} y={y + 18} s={18} c="#fff" a="end" b={700}>{`${Math.round(p * 100)}%`}</Chu></g>;

const CCan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  /* PHIẾU ĐIỂM ĐIỀN SẴN đẩy qua mặt bàn, dòng ký trống */
  if (has("phieu")) { const day = len(f, 0, 40, -80, 0); return <g><MatGo toi /><g transform={`translate(${day} 0)`}><Phieu x={200} y={300} s={1.12} r={-4} /><Tay x={140} y={820} r={70} s={1.3} />{/* bút đặt cạnh */}</g><g transform="translate(860 1200) rotate(-30)"><R x={-12} y={-180} w={24} h={360} f="#1E4FA0" k={5} r={8} /><path d="M-12 180 L0 220 L12 180Z" fill="#E8E4DA" stroke={LN} strokeWidth={4} /></g><HatDen /><Oi k={0.45} /></g>; }
  /* CÚP GIẢI NHẤT trên bàn, phong bì dày cạnh */
  if (has("cup")) return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#1A0A10" /><rect x={-300} y={-300} width={1680} height={1300} fill="#7A0E16" /><Chu x={540} y={300} s={90} c={KIM} a="middle" b={900} o={0.35}>GIẢI NHẤT</Chu>
    <P d="M-300 1100 H1380 V2300 H-300Z" f="#1E4FA0" w={8} /><Cup x={420} y={1180} s={1.9} /><R x={180} y={1050} w={480} h={80} f="#C8281E" k={5} /><Chu x={420} y={1104} s={44} c="#FFF4C0" a="middle" b={900}>GIẢI NHẤT</Chu><PhongBi x={820} y={1080} s={1.1} r={-8} /><HatDen /><Oi k={0.45} /></g>;
  /* TIN NHẮN HỦY LỊCH */
  if (has("huy")) { const n = Math.min(3, 1 + Math.floor(f / 40)); return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#C8B490" /><Quang x={540} y={700} r={900} k={0.6} c="#FFF0C0" /><DienThoai x={540} y={900} s={1.25} r={-3}><rect x={0} y={0} width={520} height={1000} fill="#E8EEF4" /><ThanhChat ten="Tin nhắn" c="#4A6A8A" />
    {[["Chị Hoa (tiệc rằm)", "Thôi em hủy lịch tiệc nhé"], ["Anh Định", "Nhà anh lùi sang năm, em ạ"], ["Cô Thanh", "Hủy giúp cô cái lịch tháng sau"]].slice(0, n).map(([a, b], i) => <g key={i}><Chu x={26} y={170 + i * 210} s={20} c="#4A5A6A" b={700}>{a}</Chu><Bong x={20} y={186 + i * 210} w={460} dong={[b]} s={26} /></g>)}</DienThoai><Oi k={0.3} /></g>; }
  /* CLIP CON HẦU trên điện thoại, đêm, pin cạn */
  if (has("clip")) return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0A12" /><DienThoai x={540} y={860} s={1.3} r={4} den><rect x={0} y={0} width={520} height={1000} fill="#14101C" /><rect x={0} y={260} width={520} height={420} fill="#5A0E16" /><Chu x={260} y={320} s={30} c={KIM} a="middle" b={900}>HỘI THI HẦU ĐỒNG</Chu>
    <g transform={`translate(260 640) rotate(${Math.sin(f / 10) * 6})`}><path d="M-70 0 L-50 -200 H50 L70 0Z" fill={AO_CHAU} stroke={LN} strokeWidth={4} /><circle cy={-236} r={36} fill="#EBC6A6" stroke={LN} strokeWidth={4} /><path d="M-38 -250 Q0 -300 38 -250 Q0 -262 -38 -250Z" fill="#1E5A9A" stroke={LN} strokeWidth={3} /><path d="M50 -160 l70 -50 l10 30Z" fill="#F4F2EE" stroke={LN} strokeWidth={3} /></g>
    <rect x={20} y={700} width={480} height={8} fill="#5A5A6A" /><rect x={20} y={700} width={480 * ((f % 200) / 200)} height={8} fill="#FF3A4A" /><Pin x={440} y={30} p={0.02} /><Chu x={20} y={760} s={22} c="#C8C8D4" b={600}>Uyên hầu giá Chầu Đệ Nhị (năm ngoái)</Chu></DienThoai>
    <Tay x={300} y={1500} r={20} s={1.5} da="#C8946C" ao="#7A6A8E" kum /><Oi k={0.3} /></g>;
  /* THƯ MỜI ĐỎ ngồi ban giám khảo */
  if (has("thiep")) return <g><MatGo /><Quang x={540} y={700} r={900} k={0.5} c="#FFC870" /><g transform="translate(540 860) rotate(-4)"><R x={-380} y={-480} w={760} h={960} f="#B8141E" k={8} r={8} /><R x={-350} y={-450} w={700} h={900} f="none" s={KIM} k={6} /><Chu x={0} y={-330} s={74} c={KIM} a="middle" b={900}>THƯ MỜI</Chu>
    <Chu x={0} y={-200} s={34} c="#FFF0C0" a="middle" b={700}>Kính mời Đồng thầy</Chu><Chu x={0} y={-130} s={52} c="#FFFFFF" a="middle" b={900}>Bà ĐỖ THỊ MẾN</Chu><Chu x={0} y={-40} s={34} c="#FFF0C0" a="middle" b={700}>ngồi Ban Giám khảo</Chu>
    <Chu x={0} y={60} s={32} c={KIM} a="middle" b={800}>HỘI THI HẦU ĐỒNG MỞ RỘNG</Chu><Chu x={0} y={110} s={28} c="#FFF0C0" a="middle" b={600}>lần thứ II · đền Bản Mây</Chu><Chu x={0} y={230} s={28} c="#FFF0C0" a="middle" b={600}>Trưởng ban tổ chức</Chu><Chu x={0} y={300} s={40} c="#FFFFFF" a="middle" b={800} n>Quế</Chu></g>
    <g transform="translate(860 1400)"><P d="M-200 0 Q-200 -180 0 -190 Q200 -180 200 0Z" f="#C8A050" w={6} /><circle cx={-60} cy={-160} r={50} fill="#E8402A" stroke={LN} strokeWidth={5} /><circle cx={50} cy={-170} r={46} fill="#F2B81E" stroke={LN} strokeWidth={5} /><R x={-200} y={-20} w={400} h={60} f="#8A5A2A" k={6} /></g><Oi k={0.3} /></g>;
  /* KHĂN XANH tuột rơi trên chiếu đỏ sân khấu, quạt, vạt áo xanh */
  if (has("khan")) { const y = len(f, 0, 26, -300, 1000), r = len(f, 0, 26, -60, 20); return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#B8323A" />{vach(30).map((_, i) => <path key={i} d={`M-300 ${-300 + i * 90} H1380`} stroke="#9A2830" strokeWidth={6} />)}<path d="M-300 1400 H1380" stroke="#E8B04A" strokeWidth={14} />
    <P d="M-300 -300 L200 -300 Q260 300 -300 900Z" f={AO_CHAU} w={8} /><path d="M-300 600 Q120 200 140 -300" stroke={KIM} strokeWidth={10} fill="none" />
    <g transform={`translate(560 ${y}) rotate(${r}) scale(2.2)`}><P d="M-150 -20 Q0 -70 150 -20 Q170 40 120 60 Q0 30 -120 60 Q-170 40 -150 -20Z" f="#1E5A9A" w={4} /><path d="M-130 0 Q0 -40 130 0" stroke={KIM} strokeWidth={4} fill="none" /><path d="M120 50 Q150 120 120 200 M100 54 Q110 130 80 210" stroke="#1E5A9A" strokeWidth={22} fill="none" strokeLinecap="round" /></g>
    <Quang x={540} y={600} r={900} k={0.5} c="#FFE8A0" /><Oi k={0.4} /></g>; }
  /* BA TỜ BẰNG nhòe đúng dòng tên; loang = mực đang loang ra */
  if (has("bang")) { const nh = has("loang") ? len(f, 0, 60, 0.6, 1) : 1, gan = has("loang"); return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#8A8478" /><Quang x={540} y={200} r={1000} k={0.6} c="#E8F4FF" />
    {gan ? <Bang x={-140} y={500} s={1.95} r={-2} nhoe={nh} /> : <g><Bang x={60} y={220} s={1.2} r={-8} nhoe={1} /><Bang x={120} y={640} s={1.2} r={4} nhoe={1} /><Bang x={40} y={1060} s={1.2} r={-3} nhoe={1} /></g>}<Oi k={0.35} /></g>; }
  /* TIN ZALO đặt in, ngày 02/11 */
  if (has("zalo") || has("ten")) { const ten = has("ten"); return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#4A4E58" /><Quang x={540} y={800} r={900} k={0.5} c="#CFE8FF" />
    <g transform={ten ? "translate(540 760) scale(1.9) translate(-540 -760)" : undefined}><DienThoai x={540} y={860} s={1.25} den><rect x={0} y={0} width={520} height={1000} fill="#E4ECF4" /><ThanhChat ten="Thầy Quế CLB" />
      <R x={170} y={130} w={180} h={36} f="#C8D4E0" k={0} r={18} /><Chu x={260} y={156} s={20} c="#3A4A5A" a="middle" b={700}>02/11</Chu>
      <Bong x={20} y={190} w={470} dong={["In trước bằng các giải,", "tên như file.", "Chung kết 23/11."]} s={28} gio="20:14" />
      <R x={20} y={380} w={470} h={300} f="#FFFFFF" k={3} r={18} /><R x={40} y={400} w={70} h={86} f="#2E7AD8" k={0} r={8} /><Chu x={124} y={440} s={24} c="#1A1A2A" b={800}>danh-sach-giai.docx</Chu><Chu x={124} y={474} s={18} c="#6A7A8A" b={500}>24 KB</Chu>
      <path d="M40 506 H470" stroke="#D0D8E0" strokeWidth={3} /><Chu x={40} y={540} s={18} c="#3A3A4A" b={800}>DANH SÁCH GIẢI</Chu>{ten && <g>
      <rect x={34} y={556} width={446} height={40} fill={ten ? "#FFE45A" : "none"} opacity={ten ? 0.5 + 0.3 * Math.sin(f / 6) : 0} /><Chu x={40} y={584} s={17} c="#1A1A2A" b={800}>GIẢI NHẤT: NGUYỄN THỊ UYÊN</Chu>
      <Chu x={40} y={612} s={14} c="#3A3A4A" b={600}>giá Chầu Đệ Nhị Thượng Ngàn</Chu><Chu x={40} y={640} s={15} c="#3A3A4A" b={600}>GIẢI NHÌ: ……</Chu><Chu x={40} y={664} s={15} c="#3A3A4A" b={600}>GIẢI BA: ……</Chu></g>}{!ten && <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={40} y={566 + i * 28} width={300 - i * 40} height={12} rx={6} fill="#D0D8E0" />)}<Chu x={260} y={700} s={18} c="#2E7AD8" a="middle" b={700}>Bấm để mở tệp</Chu></g>}</DienThoai></g><Oi k={0.3} /></g>; }
  /* LỊCH SỬ CHUYỂN KHOẢN 150.000.000 đ */
  if (has("chuyenKhoan")) return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#B8704A" /><Quang x={540} y={700} r={900} k={0.5} c="#FFE0B0" /><DienThoai x={540} y={860} s={1.25} r={-3}><rect x={0} y={0} width={520} height={1000} fill="#F4F6FA" /><rect x={0} y={0} width={520} height={110} fill="#1E8A5A" /><Chu x={26} y={80} s={30} c="#fff" b={800}>Lịch sử giao dịch</Chu>
    <circle cx={260} cy={220} r={56} fill="#1E8A5A" /><path d="M232 220 l20 20 l36 -40" stroke="#fff" strokeWidth={10} fill="none" /><Chu x={260} y={320} s={26} c="#3A4A3A" a="middle" b={700}>Chuyển tiền thành công</Chu>
    <Chu x={260} y={400} s={50} c="#1A1A2A" a="middle" b={900} w={440}>-150.000.000 đ</Chu><path d="M30 440 H490" stroke="#D8DCE0" strokeWidth={3} />
    {[["Người nhận", "PHAM VAN QUE"], ["Nội dung", "gui thay Que"], ["Thời gian", "29/10 09:12"], ["Tài khoản nguồn", "LE THI LUU"]].map(([a, b], i) => <g key={i}><Chu x={30} y={500 + i * 70} s={22} c="#6A7A8A" b={600}>{a}</Chu><Chu x={490} y={500 + i * 70} s={24} c="#1A1A2A" a="end" b={800}>{b}</Chu></g>)}</DienThoai><Oi k={0.3} /></g>;
  /* NGĂN BÀN GIÁM KHẢO: phiếu điền sẵn, phong bì (nhet = tay áo the đang nhét vào; mo = tay áo xanh kéo ra; bang = tập bằng in sẵn bên dưới) */
  if (has("ngan")) { const nhet = has("nhet"), mo = has("mo"), keo = len(f, 0, 90, 0, 1); return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0C0A14" /><HatDen />
    {/* thành ngăn kéo nhìn từ trên */}<g transform={`translate(0 ${mo ? (1 - keo) * -200 : 0})`}><P d="M60 300 H1020 V1500 H60Z" f="#5A361E" w={10} /><P d="M100 340 H980 V1460 H100Z" f="#3A2214" w={6} />
      <Bang x={190} y={820} s={0.95} r={3} nhoe={0} /><Bang x={210} y={800} s={0.95} r={-2} nhoe={0} />
      <Phieu x={160} y={380} s={0.85} r={-4} />
      {!mo && <g transform={`translate(${nhet ? len(f, 0, 30, 900, 560) : 560} ${nhet ? len(f, 0, 30, -200, 640) : 640})`}><PhongBi x={0} y={0} s={1.6} r={8} /></g>}
      {mo && <g transform={`translate(560 ${640 + keo * -420})`}><PhongBi x={0} y={0} s={1.6} r={8} /></g>}
      <P d="M40 1500 H1040 V1640 H40Z" f="#7A4A2A" w={8} /><R x={470} y={1540} w={140} h={40} f="#C8A04A" k={5} r={10} /></g>
    {nhet && <Tay x={len(f, 0, 30, 1000, 680)} y={len(f, 0, 30, -80, 760)} r={200} s={1.4} />}{mo && <Tay x={560} y={640 + keo * -420 + 160} r={180} s={1.4} da="#EBC6A6" ao={AO_CHAU} kum />}
    <Oi k={0.5} /></g>; }
  /* BÀ MẾN KHẼ CHẮP TAY sau bàn giám khảo, đèn sân khấu hắt */
  if (has("chap")) return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0C0A18" /><Quang x={540} y={500} r={900} k={0.6} c="#6AE0A0" />
    <P d="M-300 1500 H1380 V2300 H-300Z" f="#1E4FA0" w={8} /><path d="M-300 1540 H1380" stroke={KIM} strokeWidth={10} /><P d="M-300 1380 H1380 V1500 H-300Z" f="#8A5A3A" w={8} />
    <P d="M120 1460 Q200 900 420 760 H660 Q880 900 960 1460Z" f="#7A5234" w={8} /><path d="M420 760 L540 1000 L660 760" stroke="#C9A25A" strokeWidth={10} fill="none" />
    <g transform="translate(540 1180)"><P d="M-150 260 Q-170 120 -60 40 L0 -10 L60 40 Q170 120 150 260Z" f="#7A5234" w={7} /><P d="M-8 60 Q-70 0 -60 -160 Q-50 -250 -10 -260 Q-2 -120 -4 60Z" f="#E8C0A0" w={6} /><P d="M8 60 Q70 0 60 -160 Q50 -250 10 -260 Q2 -120 4 60Z" f="#E8C0A0" w={6} />{[-1, 1].map((k) => <path key={k} d={`M${k * 30} -200 q${k * 6} 40 ${k * 2} 90 M${k * 44} -150 q${k * 4} 40 0 80`} stroke="#B88A6A" strokeWidth={4} fill="none" />)}<path d="M-120 40 Q0 70 120 40" stroke="#5A3A2A" strokeWidth={8} fill="none" />{[-60, -30, 0, 30, 60].map((a) => <circle key={a} cx={a} cy={58 + Math.abs(a) * 0.1} r={12} fill="#4A2A1A" stroke={LN} strokeWidth={3} />)}</g>
    <HatDen /><Oi k={0.5} /></g>;
  return <g><MatGo /></g>;
};

export const CAN_BG: Record<string, BgTap> = {
  hoiThiCan: { label: "Hội thi hầu đồng · ẢNH CẬN (variant = món)", variants: { phieu: "phiếu chấm điền sẵn số đỏ, dòng ký trống, tay áo the đẩy qua mặt bàn", cup: "cúp GIẢI NHẤT trên bàn khăn xanh, phong bì dày", huy: "điện thoại: tin nhắn hủy lịch tiệc", clip: "điện thoại đêm: clip con hầu, pin 2%", thiep: "thư mời đỏ ngồi ban giám khảo, giỏ quà", khan: "khăn xanh rơi trên chiếu đỏ sân khấu", bang: "ba tờ bằng giải nhất nhòe dòng tên", loang: "(với bang) một tờ cận, mực đang loang", zalo: "điện thoại: tin đặt in ngày 02/11 kèm tệp danh sách giải", ten: "(như zalo) phóng to dòng GIẢI NHẤT: NGUYỄN THỊ UYÊN", chuyenKhoan: "điện thoại: chuyển tiền thành công 150.000.000 đ 'gui thay Que'", ngan: "ngăn bàn giám khảo nhìn từ trên: phiếu điền sẵn, phong bì, tập bằng", nhet: "(ngan) tay áo the nhét phong bì vào", mo: "(ngan) tay áo xanh lấy phong bì ra", chap: "hai bàn tay bà cụ chắp trước ngực, áo nâu, chuỗi hạt, sau bàn giám khảo" },
    render: (v) => <CCan variant={v} /> },
};
