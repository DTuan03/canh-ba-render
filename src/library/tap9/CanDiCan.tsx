import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { useHas } from "../SceneryVotVong";
import { BanOng, ChongHoSo, Chu, DenDau, DienThoaiLon, KhayLoc, Khoi, len, LN, Oi, P, Quang, R, r01, Tay, vach } from "./CanDiChung";
import { Ng, QuatKhep, Roi } from "./CanDiNguoi";

/* ẢNH CẬN tập can-di-xa (canDiCan, variant = món). Mọi cận có mặt nền và ánh sáng có nguồn. Tên người trong hình (dựng): Lê Văn Lý, Nguyễn Văn Hòa, Nguyễn Văn Mạnh, Phan Thị Vân. */
const DA_LY = "#DDAE86", DA_HOA = "#B07A50", DA_THIN = "#B8845C";
/** mặt gỗ ban thờ sơn son có vân, đèn dầu */
const GoSon: React.FC<{ y?: number; toi?: boolean }> = ({ y = 1000, toi }) => <g><R x={-300} y={-300} w={1680} h={y + 300} f={toi ? "#2A1020" : "#5A1E1A"} k={0} /><R x={-300} y={y} w={1680} h={1600} f={toi ? "#6A1A16" : "#A8281E"} k={8} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${y + 60 + i * 110} Q540 ${y + 40 + i * 110} 1380 ${y + 70 + i * 110}`} stroke={toi ? "#4A1010" : "#8A1E16"} strokeWidth={6} fill="none" />)}</g>;
const ToRoi: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><R x={-300} y={-420} w={600} h={840} f="#FFFDF6" k={8} /><R x={-300} y={-420} w={600} h={170} f="#D8322A" k={8} /><Chu x={0} y={-340} s={52} c="#FFF6C8" a="middle" b={800} w={540}>TUYỂN 30 LAO ĐỘNG</Chu><Chu x={0} y={-276} s={46} c="#FFF6C8" a="middle" b={800} w={360}>ĐI NHẬT BẢN</Chu>
  <R x={-250} y={-220} w={500} h={240} f="#DCE8F0" k={5} />{vach(5).map((_, i) => <R key={i} x={-220 + i * 92} y={-120 - (i % 2) * 30} w={70} h={120 + (i % 2) * 30} f="#A8B8C8" k={4} />)}<path d="M-250 0 H250" stroke="#8A9AA8" strokeWidth={6} /><circle cx={170} cy={-170} r={30} fill="#E8483A" />
  <Chu x={-250} y={80} s={34} c="#2A3A5A" b={700} w={500}>Ngành: chế biến thực phẩm</Chu><Chu x={-250} y={140} s={34} c="#2A3A5A" b={700} w={480}>Lương: 30 triệu / tháng</Chu><Chu x={-250} y={210} s={40} c="#C8281E" b={800} w={500}>Phí trọn gói: 230 triệu</Chu><Chu x={-250} y={270} s={30} c="#2A3A5A" b={600} w={500}>Bay sau 4 tháng · bao đỗ</Chu>
  <R x={-250} y={310} w={500} h={70} f="#F6D06A" k={4} r={8} /><Chu x={0} y={356} s={30} c="#5A2A12" a="middle" b={800} w={440}>Liên hệ: cô Thu Trang (lo giấy tờ)</Chu></g>;
const CCan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  /* tờ rơi rút ra từ ngăn ban */
  if (has("toRoi")) { const gan = has("gan"); return <g><GoSon y={gan ? 300 : 900} />{!gan && <g><R x={60} y={1080} w={960} h={360} f="#7A1612" k={8} /><R x={120} y={1120} w={840} h={290} f="#2A0A08" k={6} /><circle cx={540} cy={1180} r={20} fill="#F2C24A" stroke={LN} strokeWidth={5} /></g>}
    <g transform={`translate(0 ${gan ? 0 : len(f, 0, 40, 220, 0)})`}><ToRoi x={540} y={gan ? 1000 : 900} s={gan ? 1.45 : 1} r={gan ? -2 : -6} /></g>{!gan && <Tay x={760} y={1500 + len(f, 0, 40, 220, 0)} r={-24} s={1.5} da={DA_LY} ao="#2A2C40" />}<Quang x={800} y={300} r={700} k={0.4} c="#FFF2C8" /><Oi k={0.35} c="#100612" /></g>; }
  /* sổ đỏ trên quầy ngân hàng, tay ông Thìn ký run */
  if (has("soDo")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#DCE4EC" k={0} /><R x={-300} y={760} w={1680} h={1600} f="#B8C4D0" k={8} /><R x={-300} y={-300} w={1680} h={700} f="#E8F0F6" k={0} /><R x={-300} y={400} w={1680} h={360} f="#BFE0F0" k={6} o={0.5} />
    <g transform="translate(330 1180) rotate(-8)"><R x={-260} y={-340} w={520} h={680} f="#C8281E" k={9} r={12} /><R x={-230} y={-310} w={460} h={620} f="none" s="#F6D06A" k={5} r={8} /><circle cx={0} cy={-150} r={80} fill="none" stroke="#F6D06A" strokeWidth={6} /><path d="M-40 -150 H40 M0 -190 V-110" stroke="#F6D06A" strokeWidth={6} /><Chu x={0} y={10} s={30} c="#F6D06A" a="middle" b={800} w={400}>GIẤY CHỨNG NHẬN</Chu><Chu x={0} y={56} s={26} c="#F6D06A" a="middle" b={700} w={420}>QUYỀN SỬ DỤNG ĐẤT</Chu><Chu x={0} y={200} s={24} c="#F6D06A" a="middle" b={600} w={300}>Chủ: Nguyễn Văn Thìn</Chu></g>
    <g transform="translate(720 1200) rotate(4)"><R x={-220} y={-300} w={440} h={600} f="#FBFBF6" k={7} /><Chu x={0} y={-230} s={30} c="#1E3A8A" a="middle" b={800} w={380}>HỢP ĐỒNG THẾ CHẤP</Chu>{vach(9).map((_, i) => <path key={i} d={`M-180 ${-170 + i * 40} H${i % 3 === 2 ? 60 : 180}`} stroke="#8A8A9A" strokeWidth={5} />)}<Chu x={-180} y={240} s={26} c="#3A3A4A" b={700}>Số tiền vay: 230.000.000đ</Chu></g>
    <g transform={`translate(${780 + Math.sin(f * 1.7) * 4} 1420)`}><path d="M-30 -130 L40 60" stroke={LN} strokeWidth={14} strokeLinecap="round" /><path d="M-30 -130 L40 60" stroke="#2E5AC8" strokeWidth={8} strokeLinecap="round" /><Tay x={30} y={150} r={-20} s={1.4} da={DA_THIN} ao="#7A5A3E" kum /></g><path d="M600 1380 q30 -20 50 8 q20 24 40 -6" stroke="#1E3A8A" strokeWidth={5} fill="none" /><Oi k={0.25} /></g>;
  /* chồng hồ sơ trên ban đêm, đèn dầu */
  if (has("banHoSo") || has("hoSoLat")) { const lat = has("hoSoLat"); return <g><GoSon y={lat ? 1100 : 1220} toi /><Quang x={300} y={900} r={800} k={0.9 + 0.05 * Math.sin(f / 6)} c="#FFB050" /><DenDau x={190} y={lat ? 1150 : 1260} s={2.2} />
    {!lat && <g><Khoi x={880} y={1000} h={600} o={0.3} /><P d="M820 1260 Q816 1200 830 1180 H930 Q944 1200 940 1260Z" f="#F2F4F8" w={6} /><path d="M824 1222 H936" stroke="#2F62B8" strokeWidth={6} /></g>}
    <ChongHoSo x={lat ? 560 : 580} y={lat ? 1500 : 1300} s={lat ? 2.6 : 1.8} lat={lat} toi n={lat ? 8 : 15} />
    {lat && <g opacity={0.85}><Chu x={360} y={1180} s={34} c="#3A3A4A" b={700} o={0.9}>Họ tên: NGUYỄN VĂN MẠNH</Chu></g>}
    {lat && vach(8).map((_, i) => { const u = ((f / 90 + i / 8) % 1); return <circle key={i} cx={560 + Math.sin(i * 2 + f / 20) * 260} cy={1200 - u * 700} r={4} fill="#E8E0FF" opacity={0.5 * Math.sin(u * 3.14)} />; })}
    <Oi k={0.55} c="#06020E" /></g>; }
  /* hợp đồng tiếng Nhật: chữ Nhật vẽ gạch giả, ngón cái che nửa số điện thoại */
  if (has("hopDong")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#E8E0C8" k={0} /><R x={-300} y={1500} w={1680} h={900} f="#C8B48A" k={8} />
    <g transform="translate(540 1000) rotate(-3)"><R x={-400} y={-640} w={800} h={1200} f="#FFFFFC" k={8} /><path d="M-300 -560 H300" stroke="#2A2A3A" strokeWidth={14} />{vach(4).map((_, i) => <path key={i} d={`M-340 ${-470 + i * 46} H${340 - (i % 2) * 120}`} stroke="#8A8A9A" strokeWidth={7} strokeDasharray="22 10" />)}
      <R x={-340} y={-260} w={680} h={100} f="#F2F4F8" k={4} /><Chu x={-320} y={-196} s={40} c="#2A2A3A" b={800}>OSAKA</Chu><path d="M-150 -210 H300" stroke="#8A8A9A" strokeWidth={7} strokeDasharray="22 10" />
      {vach(5).map((_, i) => <path key={i} d={`M-340 ${-110 + i * 46} H${300 - (i % 3) * 90}`} stroke="#8A8A9A" strokeWidth={7} strokeDasharray="18 12" />)}
      <R x={-340} y={150} w={680} h={110} f="#FFF4C8" k={5} /><Chu x={-320} y={225} s={50} c="#C8281E" b={800}>TEL (+81) 6-</Chu>
      {vach(4).map((_, i) => <path key={i} d={`M-340 ${330 + i * 46} H${340 - (i % 2) * 160}`} stroke="#8A8A9A" strokeWidth={7} strokeDasharray="22 10" />)}<circle cx={240} cy={470} r={60} fill="none" stroke="#D8281E" strokeWidth={6} /></g>
    <Tay x={760} y={1500} r={-28} s={1.7} da={DA_HOA} ao="#5E86A0" /><Quang x={800} y={300} r={700} k={0.35} c="#FFF2C8" /><Oi k={0.25} /></g>;
  /* quán mì: tiếng bát đũa ở đầu dây (cảnh tưởng tượng, không chữ) */
  if (has("quanMi")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#3A2418" k={0} /><Quang x={540} y={500} r={900} k={0.9} c="#FFB060" />
    {vach(6).map((_, i) => <g key={i}><path d={`M${80 + i * 180} -300 V${300 + (i % 2) * 40}`} stroke={LN} strokeWidth={4} /><ellipse cx={80 + i * 180} cy={360 + (i % 2) * 40} rx={50} ry={70} fill="#E8483A" stroke={LN} strokeWidth={5} /><Quang x={80 + i * 180} y={360} r={120} k={0.5} c="#FF8A5A" /></g>)}
    <R x={-300} y={900} w={1680} h={160} f="#8A5A32" k={8} /><R x={-300} y={1060} w={1680} h={1400} f="#5A3A22" k={8} />
    <Ng who="k6" x={760} y={1000} size={620} p="ngheMay" e="neutral" seed={4} them={{ shirt: "#F4F4F0", headwear: "khanDong", hatColor: "#F4F4F0" }} />
    {vach(4).map((_, i) => <g key={i} transform={`translate(${170 + i * 250} 1180)`}><P d="M-100 0 Q-100 90 0 100 Q100 90 100 0Z" f={["#F4F4F0", "#2A2A30", "#F4F4F0", "#C8382E"][i]} w={6} /><ellipse rx={100} ry={22} fill="#E8C878" stroke={LN} strokeWidth={5} />{vach(3).map((_, k) => <path key={k} d={`M${-40 + k * 40} -10 q${Math.sin(f / 10 + i + k) * 14} -80 0 -160`} stroke="#F4F0EA" strokeWidth={8} fill="none" opacity={0.5} />)}<path d="M40 -20 L120 -120 M56 -14 L136 -110" stroke="#C8A060" strokeWidth={6} /></g>)}
    <Oi k={0.5} c="#100604" /></g>;
  /* điện thoại: tin nhắn ảnh của chị Thu Trang lúc gần nửa đêm */
  if (has("anh")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#120E24" k={0} /><DienThoaiLon x={540} y={940} s={1.3} r={-3} nen="#EEF2F8">
    <R x={-240} y={-470} w={480} h={90} f="#3A5A9A" k={0} /><Chu x={0} y={-412} s={30} c="#FFFFFF" a="middle" b={800}>Chị Thu Trang</Chu><Chu x={0} y={-340} s={22} c="#8A8A9A" a="middle" b={600}>23:47</Chu>
    {vach(4).map((_, i) => <g key={i} transform={`translate(${i % 2 ? 60 : -170} ${-290 + Math.floor(i / 2) * 230})`}><R x={0} y={0} w={200} h={200} f="#FFFFFF" k={4} r={10} />{vach(6).map((_, k) => <path key={k} d={`M16 ${24 + k * 28} H184`} stroke={k === 5 && i === 3 ? "#D8281E" : "#9AA8C0"} strokeWidth={6} />)}</g>)}
    <R x={-200} y={190} w={400} h={100} f="#FFFFFF" k={4} r={30} /><Chu x={-170} y={252} s={28} c="#1A1A20" b={600} w={340}>Em xem kỹ dòng cuối.</Chu></DienThoaiLon>
    <Tay x={300} y={1680} r={24} s={1.5} da={DA_HOA} ao="#5E86A0" /><Oi k={0.5} c="#04020E" /></g>;
  /* bảng tính: tiền vào tài khoản riêng giám đốc, dòng hoa hồng thầy Lý */
  if (has("bangTinh")) { const hien = len(f, 30, 50, 0, 1); return <g><R x={-300} y={-300} w={1680} h={2600} f="#120E24" k={0} /><DienThoaiLon x={540} y={960} s={1.6} nen="#FFFFFF">
    <R x={-240} y={-470} w={480} h={70} f="#2E7A4A" k={0} /><Chu x={-220} y={-424} s={24} c="#FFFFFF" b={800}>Bảng thu tiền đoàn 30 người</Chu>
    {["STT", "Họ tên", "Đã nộp", "Vào TK"].map((t, i) => <Chu key={t} x={-226 + [0, 50, 230, 330][i]} y={-370} s={20} c="#3A3A4A" b={800}>{t}</Chu>)}<path d="M-240 -356 H240" stroke="#8A8A9A" strokeWidth={3} />
    {vach(9).map((_, i) => <g key={i}><Chu x={-226} y={-326 + i * 44} s={19} c="#3A3A4A" b={600}>{i + 1}</Chu><path d={`M-176 ${-332 + i * 44} H${-20 - (i % 3) * 20}`} stroke="#9AA0B0" strokeWidth={6} /><Chu x={4} y={-326 + i * 44} s={19} c="#3A3A4A" b={600}>230tr</Chu><Chu x={90} y={-326 + i * 44} s={17} c="#1E3A8A" b={700} w={140}>TK riêng GĐ</Chu></g>)}
    <Chu x={0} y={90} s={22} c="#8A8A9A" a="middle" b={600}>. . .</Chu><path d="M-240 150 H240" stroke="#8A8A9A" strokeWidth={3} />
    <R x={-236} y={170} w={472} h={90} f="#FFE2DC" k={0} o={hien} /><Chu x={0} y={230} s={34} c="#C8281E" a="middle" b={800} w={440}>Hoa hồng thầy Lý: 10tr/người</Chu>
    <R x={-236} y={172} w={472} h={86} f="none" s="#D8281E" k={6} o={hien} /></DienThoaiLon><Oi k={0.5} c="#04020E" /></g>; }
  /* tờ thông báo ngân hàng dán cổng, dấu đỏ, ổ khóa mới */
  if (has("thongBao")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#1E1A36" k={0} />{vach(12).map((_, i) => <g key={i}><path d={`M${-200 + i * 120} -300 V2400`} stroke={LN} strokeWidth={30} /><path d={`M${-200 + i * 120} -300 V2400`} stroke="#5A5A70" strokeWidth={16} /></g>)}<Quang x={-100} y={200} r={900} k={0.7} c="#FFD890" />
    <g transform="translate(470 900) rotate(-2)"><R x={-360} y={-560} w={720} h={1060} f="#FBF8EE" k={8} /><Chu x={0} y={-470} s={34} c="#1E3A8A" a="middle" b={800} w={500}>NGÂN HÀNG · CHI NHÁNH HUYỆN</Chu><Chu x={0} y={-380} s={62} c="#C8281E" a="middle" b={800} w={460}>THÔNG BÁO</Chu><Chu x={0} y={-310} s={30} c="#2A2A3A" a="middle" b={700} w={600}>V/v thu giữ tài sản bảo đảm</Chu>
      <Chu x={-300} y={-210} s={30} c="#2A2A3A" b={600} w={600}>Tài sản: nhà và đất của ông Lê Văn Lý</Chu><Chu x={-300} y={-150} s={30} c="#2A2A3A" b={600} w={560}>Lý do: khoản vay quá hạn không trả</Chu><Chu x={-300} y={-90} s={30} c="#2A2A3A" b={600} w={520}>Đề nghị không ra vào khi chưa</Chu><Chu x={-300} y={-30} s={30} c="#2A2A3A" b={600} w={420}>có mặt cán bộ ngân hàng.</Chu>
      {vach(3).map((_, i) => <path key={i} d={`M-300 ${40 + i * 50} H${200 - i * 80}`} stroke="#8A8A9A" strokeWidth={6} />)}<circle cx={170} cy={330} r={110} fill="none" stroke="#D8281E" strokeWidth={10} opacity={0.9} /><circle cx={170} cy={330} r={80} fill="none" stroke="#D8281E" strokeWidth={5} opacity={0.9} /><path d="M120 330 H220" stroke="#D8281E" strokeWidth={8} opacity={0.9} /></g>
    <path d="M700 1500 q60 60 160 20" stroke="#A8B0BC" strokeWidth={18} fill="none" /><g transform={`translate(800 ${1620 + Math.sin(f / 15) * 4})`}><path d="M-40 -20 V-80 Q0 -130 40 -80 V-20" stroke="#C8D0DA" strokeWidth={18} fill="none" /><R x={-70} y={-26} w={140} h={130} f="#E8C24A" k={8} r={14} /><circle cx={0} cy={30} r={14} fill={LN} /><path d="M-50 -10 V80" stroke="#FFF2C8" strokeWidth={8} opacity={0.6} /></g><Oi k={0.45} c="#06020E" /></g>;
  /* giấy vay gấp tư mở ra */
  if (has("giayVay")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#2A1626" k={0} /><Quang x={300} y={600} r={800} k={0.8} c="#FFB050" /><R x={-300} y={1500} w={1680} h={900} f="#C8A458" k={8} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1540 + i * 60} H1380`} stroke="#A8843A" strokeWidth={4} />)}
    <g transform="translate(540 980) rotate(3)"><R x={-380} y={-560} w={760} h={1120} f="#F6F0DC" k={8} /><path d="M-380 0 H380 M0 -560 V560" stroke="#D8CCA8" strokeWidth={5} /><Chu x={0} y={-470} s={50} c="#1E3A8A" a="middle" b={800} w={560}>GIẤY THỎA THUẬN</Chu><Chu x={0} y={-410} s={30} c="#2A2A3A" a="middle" b={700} w={540}>mượn tài sản chứng minh tài chính</Chu>
      <Chu x={-330} y={-320} s={30} c="#2A2A3A" b={600} w={620}>Bên cho mượn: ông Lê Văn Lý</Chu><Chu x={-330} y={-260} s={30} c="#2A2A3A" b={600} w={640}>Tài sản: sổ đỏ nhà ba tầng xóm Đồng Bãi</Chu><Chu x={-330} y={-200} s={30} c="#2A2A3A" b={600} w={600}>Để: chứng minh tài chính đoàn 30 người</Chu><Chu x={-330} y={-140} s={30} c="#2A2A3A" b={600} w={460}>Bên mượn: Giám đốc công ty</Chu>
      <path d="M-320 -20 Q-200 -40 -60 -16 Q80 0 200 -24" stroke="#1E3AA8" strokeWidth={5} fill="none" /><Chu x={-330} y={80} s={36} c="#1E3AA8" b={600} w={660}>Đủ 30 người bay thì chuộc lại nhà.</Chu>{vach(3).map((_, i) => <path key={i} d={`M-330 ${170 + i * 50} H${240 - i * 90}`} stroke="#8A8A9A" strokeWidth={6} />)}
      <path d="M120 400 q30 -40 60 0 q30 40 60 -10" stroke="#1E3AA8" strokeWidth={6} fill="none" /><path d="M-260 400 q30 -40 60 0 t60 -10" stroke="#1E3AA8" strokeWidth={6} fill="none" /></g>
    <Tay x={200} y={1700} r={30} s={1.4} da={DA_LY} ao="#E4DCC8" run={2} /><Tay x={880} y={1700} r={-30} s={1.4} da={DA_LY} ao="#E4DCC8" run={2} /><Oi k={0.45} c="#06020E" /></g>;
  /* quạt Ông không xòe: hai tay bẻ mà nan dính chặt */
  if (has("quat")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#2A1020" k={0} /><Quang x={540} y={500} r={800} k={0.85 + 0.05 * Math.sin(f / 5)} c="#FFB050" /><g transform="translate(540 1760) scale(0.9) translate(-540 0)" opacity={0.5}><BanOng x={540} y={0} den="dau" quat={false} /></g>
    <g transform={`translate(540 1100) rotate(${-14 + Math.sin(f * 1.6) * 1.6})`}><QuatKhep s={4.2} /></g>
    {vach(3).map((_, i) => <path key={i} d={`M${470 + i * 70} ${620 + Math.sin(f / 3 + i) * 4} l6 -24`} stroke="#FFF2C8" strokeWidth={4} opacity={0.5} />)}
    <Tay x={340} y={1420} r={40} s={1.6} da={DA_LY} ao="#E4DCC8" run={3} kum /><Tay x={760} y={1380} r={-36} s={1.6} da={DA_LY} ao="#E4DCC8" run={3} /><Oi k={0.5} c="#06020E" /></g>;
  /* khăn phủ diện trước khay lộc */
  if (has("khayPhu")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#4A2A3A" k={0} /><Quang x={540} y={600} r={800} k={0.9} c="#FFC860" /><g opacity={0.7}><BanOng x={540} y={1060} s={0.7} den="hau" quat={false} /></g>
    <P d="M-300 1060 H1380 V2400 H-300Z" f="#5A3A3E" w={8} /><Ng who="lyPhu" x={500} y={1420} size={900} p="sit" seed={3} /><Ng who="cv" x={880} y={1540} size={700} p="sit" flip seed={6} />
    <KhayLoc x={540} y={1680} s={1.4} /><Khoi x={300} y={1300} h={600} o={0.2} /><Oi k={0.45} c="#100612" /></g>;
  /* mặt giá Ông Mười: nghiêm, lặng, khác hẳn thầy Lý thường ngày */
  if (has("matGia")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#4A2A3A" k={0} /><Quang x={540} y={700} r={900} k={1} c="#FFD27A" /><g opacity={0.55}><BanOng x={540} y={1500} s={1.3} den="hau" quat={false} /></g>
    <Roi who="giaQuat" x={540} y={2350} s={4.6} e="determined" t={[340, 1650]} p={[740, 1650]} /><g transform="translate(770 1050)"><QuatKhep s={3} r={-8} /></g>
    {vach(10).map((_, i) => { const u = (r01(i, 5) + f / 260) % 1; return <circle key={i} cx={r01(i, 6) * 1080} cy={1600 - u * 1300} r={3 + r01(i, 7) * 4} fill="#FFE8A8" opacity={0.6 * Math.sin(u * 3.14)} />; })}<Oi k={0.5} c="#100612" /></g>;
  return <g><R x={-300} y={-300} w={1680} h={2600} f="#222" k={0} /></g>;
};

export const CAN_BG: Record<string, BgTap> = {
  canDiCan: { label: "Ảnh cận tập can-di-xa (variant = món)", variants: { toRoi: "tay thầy rút tờ rơi tuyển lao động từ ngăn ban", gan: "(toRoi) cận tờ rơi phí 230 triệu", soDo: "sổ đỏ, hợp đồng thế chấp, tay ông Thìn ký run", banHoSo: "chồng hồ sơ trên ban đêm đèn dầu", hoSoLat: "tờ hồ sơ trên cùng khẽ lật (điềm)", hopDong: "hợp đồng tiếng Nhật (gạch giả), số điện thoại Osaka", quanMi: "quán mì đầu dây (tưởng tượng)", anh: "điện thoại: chị Thu Trang gửi ảnh 23:47", bangTinh: "bảng tính: dòng hoa hồng thầy Lý 10tr/người", thongBao: "tờ thông báo ngân hàng dấu đỏ, ổ khóa mới", giayVay: "giấy thỏa thuận mượn sổ đỏ gấp tư", quat: "hai tay bẻ quạt không xòe (điềm)", khayPhu: "thầy trùm khăn phủ diện sau khay phong bì lộc đi xa", matGia: "cận mặt giá Ông Mười, quạt mới khép" }, render: (v) => <CCan variant={v} /> },
};
