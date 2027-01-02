import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { DA_CUONG, DA_MIT, L, len, Ng, Roi, vach } from "./DatGiaNguoi";
import { BanInox, BangThucDon, DieuThuoc, DO_LED, GiaQuay, HONG, HopSat, May, NgonCai, PhongBi, TienLe } from "./DatGiaChung";

/* ẢNH CẬN tập "Điện nhận đặt giá trước": màn hình điện thoại (tự vẽ, không logo), điếu thuốc trên ban, hộp sắt, phong bì, phiếu thu.
 * Tên người trong hình: Hương (Kiến An), Thảo (Lê Chân), Tùng (Hải Dương), Lan (Quảng Ninh), Nguyễn Thị Yến, học sinh Phạm Thu Trà. */
const XANH = "#1E9A5A", XAM = "#6A7088";
const Bokeh: React.FC<{ c?: string[]; n?: number }> = ({ c = [DO_LED, HONG, "#FFB070"], n = 14 }) => <g>{vach(n).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={r01(i, 3) * 1300} r={40 + r01(i, 4) * 90} fill={c[i % c.length]} opacity={0.18 + r01(i, 5) * 0.2} />)}</g>;
/** thanh trên cùng màn hình */
const ThanhTren: React.FC<{ tieuDe: string; toi?: boolean }> = ({ tieuDe, toi }) => <g><rect x={-292} y={-590} width={584} height={170} fill={toi ? "#1A1A24" : "#2A6AD8"} /><Chu x={-250} y={-540} s={24} c="#FFF" b={700}>21:47</Chu><rect x={200} y={-560} width={50} height={22} rx={5} fill="none" stroke="#FFF" strokeWidth={3} /><rect x={204} y={-556} width={30} height={14} fill="#FFF" /><path d="M-250 -470 l-20 20 l20 20" stroke="#FFF" strokeWidth={6} fill="none" /><Chu x={-220} y={-440} s={34} c="#FFF" b={800}>{tieuDe}</Chu></g>;

/* màn hình: thực đơn giá Thánh trên trang của điện */
const ManThucDon: React.FC = () => <g><ThanhTren tieuDe="Điện Phúc Cường" /><g transform="translate(0 40) scale(0.86)"><BangThucDon x={0} y={0} s={1} /></g><rect x={-250} y={420} width={500} height={90} rx={45} fill={DO_LED} /><Chu x={0} y={478} s={34} c="#FFF" a="middle" b={900}>ĐẶT GIÁ NGAY</Chu></g>;
/** livestream: ông thầy khác (10b) hoặc điện Phúc Cường (2b) */
const ManLive: React.FC<{ dien?: boolean }> = ({ dien }) => {
  const f = useCurrentFrame(), BL = dien ? [["Thảo · Lê Chân", "Con xin lộc Ông ạ"], ["Hương · Kiến An", "Con đặt giá Ông Hoàng Bảy"], ["Tùng · Hải Dương", "Ông về chưa ạ"], ["Lan · Quảng Ninh", "Tuần sau con đặt Cô Chín"]] : [["Mai Anh", "Con chuyển rồi ạ"], ["Hùng 86", "Xin số tài khoản thầy"], ["Thu Hà", "Lộc lộc lộc"], ["Bảo Ngọc", "Con xin đặt lễ"]];
  return <g><rect x={-292} y={-590} width={584} height={1180} fill={dien ? "#3A0A18" : "#4A1008"} /><Quang x={0} y={-100} r={500} k={0.8} c={dien ? "#FF4A7A" : "#FF8A3A"} />
    {dien ? <g><path d="M-200 -300 H200 V-40 H-200Z" fill="#14060A" stroke={DO_LED} strokeWidth={6} /><Ng who="cuongLam" x={0} y={240} size={520} p="kneel" seed={3} /><path d="M-260 240 H260 V300 H-260Z" fill="#B82030" /></g> : <g><Ng who="thay" x={0} y={260} size={600} p="dance" seed={5} them={{ prop: "fan" }} /></g>}
    <rect x={-270} y={-560} width={110} height={40} rx={8} fill="#E8203A" /><Chu x={-215} y={-531} s={24} c="#FFF" a="middle" b={900}>LIVE</Chu><rect x={-150} y={-560} width={180} height={40} rx={8} fill="#000" opacity={0.5} /><circle cx={-125} cy={-540} r={9} fill="none" stroke="#FFF" strokeWidth={3} /><circle cx={-125} cy={-540} r={3} fill="#FFF" /><Chu x={-105} y={-531} s={24} c="#FFF" b={700}>{dien ? "312" : (12480 + Math.floor(f * 7)).toLocaleString("vi-VN")}</Chu>
    {BL.map(([a, b], i) => <g key={i} transform={`translate(-270 ${300 + i * 62})`}><rect x={0} y={-30} width={dien && i === 1 ? 470 : 400} height={52} rx={14} fill="#000" opacity={dien && i === 1 ? 0.75 : 0.45} />{dien && i === 1 && <rect x={0} y={-30} width={470} height={52} rx={14} fill="none" stroke="#FFD86A" strokeWidth={3} />}<Chu x={14} y={4} s={22} c="#FFD86A" b={800}>{a}:</Chu><Chu x={24 + a.length * 14} y={4} s={22} c="#FFF" b={500}>{b}</Chu></g>)}
    {!dien && vach(4).map((_, i) => { const t = ((f / 50 + i * 0.25) % 1); return <g key={i} transform={`translate(${120 + Math.sin(t * 9 + i) * 30} ${200 - t * 600})`} opacity={1 - t}><rect x={-10} y={-28} width={160} height={44} rx={22} fill="#F2C23C" /><Chu x={70} y={2} s={24} c="#4A1A08" a="middle" b={900}>+500.000đ</Chu></g>; })}
    {vach(6).map((_, i) => { const t = ((f / 40 + i / 6) % 1); return <path key={i} transform={`translate(${220 + Math.sin(t * 8 + i) * 20} ${500 - t * 500}) scale(${1 - t * 0.4})`} d="M0 8 C-18 -8 -10 -22 0 -12 C10 -22 18 -8 0 8Z" fill={i % 2 ? "#FF4A7A" : "#FF8AB0"} opacity={1 - t} />; })}
  </g>;
};
/** sổ đặt giá trong nhóm tin nhắn của điện */
const DONG: [string, string, string][] = [["Hương · Kiến An", "Ông Hoàng Bảy · 5.000.000đ", "Tháng 5"], ["Thảo · Lê Chân", "Cô Chín · 3.000.000đ", "Tháng 5"], ["Hương · Kiến An", "Ông Hoàng Bảy · 5.000.000đ", "Tháng 6"], ["Tùng · Hải Dương", "Ông Mười · 4.000.000đ", "Tháng 6"], ["Hương · Kiến An", "Ông Hoàng Bảy · 5.000.000đ", "Tháng 7"], ["Lan · Quảng Ninh", "Cô Chín · 3.000.000đ", "Tháng 7"], ["Hương · Kiến An", "Ông Hoàng Bảy · 5.000.000đ", "Tháng 8"], ["Hương · Kiến An", "Ông Hoàng Bảy · 5.000.000đ", "Tháng 9"]];
const ManSoDat: React.FC = () => { const f = useCurrentFrame(); return <g><ThanhTren tieuDe="Sổ đặt giá" />{DONG.map(([a, b, c], i) => { const h = a.startsWith("Hương"), y = -380 + i * 118, sang = h ? len(f, 10 + i * 6, 24 + i * 6, 0, 1) : 0; return <g key={i}><rect x={-292} y={y} width={584} height={112} fill={h ? `rgba(255,216,106,${0.15 + sang * 0.45})` : "#FFF"} /><circle cx={-230} cy={y + 56} r={36} fill={h ? "#E89AA8" : ["#8AC0E0", "#A8D890", "#F0C060"][i % 3]} /><Chu x={-230} y={y + 68} s={32} c="#FFF" a="middle" b={900}>{a[0]}</Chu><Chu x={-178} y={y + 44} s={28} c="#1A1A24" b={800}>{a}</Chu><Chu x={-178} y={y + 84} s={26} c={h ? "#B8202E" : XAM} b={h ? 800 : 600}>{b}</Chu><Chu x={270} y={y + 44} s={20} c={XAM} a="end">{c}</Chu><path d={`M-292 ${y + 112} H292`} stroke="#E4E6EC" strokeWidth={2} /></g>; })}</g>; };
/** thông báo ngân hàng trên màn khóa: dòng tên người chuyển bị ngón cái che */
const ManBienDong: React.FC = () => { const f = useCurrentFrame(), k = len(f, 6, 18, 0, 1); return <g><rect x={-292} y={-590} width={584} height={1180} fill="#1A2A4A" /><Quang x={0} y={-200} r={600} k={0.6} c="#5A7AC8" /><Chu x={0} y={-380} s={110} c="#FFF" a="middle" b={300}>21:47</Chu><Chu x={0} y={-320} s={28} c="#DDE" a="middle" b={500}>Thứ Tư</Chu>
  <g transform={`translate(0 ${-150 + (1 - k) * -60})`} opacity={k}><rect x={-270} y={-20} width={540} height={330} rx={30} fill="#F4F6FA" opacity={0.96} /><rect x={-240} y={10} width={44} height={44} rx={10} fill={XANH} /><path d="M-230 40 l10 -16 l10 10 l10 -18" stroke="#FFF" strokeWidth={5} fill="none" /><Chu x={-184} y={42} s={24} c={XAM} b={700}>NGÂN HÀNG · vừa xong</Chu><Chu x={-240} y={120} s={58} c={XANH} b={900}>+5.000.000đ</Chu><Chu x={-240} y={170} s={24} c="#2A2A34" b={600}>TK ...4821 · Số dư 8.412.000đ</Chu><Chu x={-240} y={214} s={22} c="#2A2A34" b={500}>Từ: NGUYỄN THỊ YẾN</Chu><Chu x={-240} y={256} s={22} c="#2A2A34" b={500}>ND: Huong Kien An dat gia Ong Bay</Chu></g></g>; };
/** lịch sử chuyển khoản: mười lăm dòng cùng một người chuyển */
const THANG = ["17/8", "14/9", "19/10", "16/11", "14/12", "18/1", "15/2", "15/3", "19/4", "17/5", "14/6", "19/7", "16/8", "13/9", "18/10"];
const ManChuyenKhoan: React.FC = () => { const f = useCurrentFrame(); return <g><ThanhTren tieuDe="Lịch sử giao dịch" /><rect x={-292} y={-420} width={584} height={64} fill="#E8EEFA" /><Chu x={-270} y={-378} s={22} c="#2A2A34" b={700}>Người chuyển: NGUYỄN THỊ YẾN · 15 giao dịch</Chu>
  {THANG.map((d, i) => { const y = -350 + i * 62.5, sang = len(f, 30 + i * 5, 40 + i * 5, 0, 1); return <g key={i}><rect x={-292} y={y} width={584} height={62} fill={i % 2 ? "#FFF" : "#F6F8FC"} /><rect x={-276} y={y + 10} width={250 * sang} height={26} fill="#FFE27A" /><Chu x={-276} y={y + 31} s={21} c="#1A1A24" b={800}>NGUYỄN THỊ YẾN</Chu><Chu x={-276} y={y + 54} s={15} c={XAM} b={500}>Huong Kien An dat gia Ong Bay · {d}</Chu><Chu x={270} y={y + 40} s={24} c={XANH} a="end" b={900}>+5.000.000đ</Chu></g>; })}</g>; };

const Can: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), run = has("quay") ? Math.sin(f * 1.7) * 9 : 0;
  /* nền mặt bàn / ban thờ / phòng tối */
  const ban = has("thuocTat") || has("thuocChay") || has("phongBi");
  return (
    <g>
      {ban ? <g><Nen c={["#1A0408", "#3A0A14", "#5A1424"]} y={2000} /><Bokeh /></g> : has("hop") || has("bienLai") ? <g><Nen c={["#2A1E1A", "#4A3428", "#5A4232"]} y={2000} /><Quang x={540} y={700} r={1000} k={0.8} c="#FFC870" /></g> : <g><Nen c={["#0A0A18", "#1A1A2E", "#2A2240"]} y={2000} /><Bokeh c={["#FFC870", "#FF6FA8", "#6A8AE0"]} n={10} /></g>}
      {/* 2 · thực đơn giá Thánh trên điện thoại */}
      {has("thucDon") && <May x={540} y={1080} s={1.02}><ManThucDon /></May>}
      {/* 2b · livestream của điện, bình luận khách Kiến An */}
      {has("liveDien") && <g><May x={540} y={940} s={1.08}><ManLive dien /></May></g>}
      {/* 10b · ông thầy khác hầu trên mạng, tiền lễ chuyển vào ầm ầm */}
      {has("live") && <g><May x={540} y={920} s={1.08} r={-3}><ManLive /></May><NgonCai x={540} y={920} s={1.08} da={DA_CUONG} cheY={520} /></g>}
      {/* 7b · bảng mica cận ở cổng */}
      {has("mica") && <g><rect x={-200} y={-200} width={1480} height={2400} fill="#5A3A44" />{vach(16).map((_, i) => <path key={i} d={`M-200 ${i * 130} H1280`} stroke="#4A2E36" strokeWidth={6} />)}<Quang x={540} y={800} r={900} k={0.5} c="#FF6A8A" /><BangThucDon x={540} y={880} s={1.25} /><path d="M140 380 h80 M860 380 h80 M140 1380 h80 M860 1380 h80" stroke="#C8C8D0" strokeWidth={30} opacity={0.8} /></g>}
      {/* 11b · điếu thuốc tắt ngay; châm lại, lại tắt */}
      {has("thuocTat") && <g><path d="M-200 1300 H1280 V2200 H-200Z" fill="#7A1018" /><path d="M-200 1300 H1280" stroke="#E8B84A" strokeWidth={14} /><DieuThuoc x={540} y={1340} s={3} kieu="tat" tatLuc={f < 60 ? 10 : 92} />{f > 60 && f < 80 && <g transform="translate(700 720)"><rect x={0} y={0} width={70} height={140} rx={10} fill="#E8302E" stroke={L} strokeWidth={5} /><path d={`M20 0 q${-10 + Math.sin(f) * 4} -40 -10 -70 q20 30 10 70`} fill="#FFC040" /></g>}</g>}
      {/* 20 · điếu thuốc cháy đỏ tới đầu lọc, tàn dài không rơi */}
      {has("thuocChay") && <g><path d="M-200 1300 H1280 V2200 H-200Z" fill="#7A1018" /><path d="M-200 1300 H1280" stroke="#E8B84A" strokeWidth={14} /><DieuThuoc x={540} y={1340} s={3} kieu="chay" k={len(f, 0, 200, 0.2, 0.98)} /></g>}
      {/* 12 · sổ đặt giá: Hương · Kiến An lặp lại */}
      {has("zalo") && <May x={540} y={900} s={1.08}><ManSoDat /></May>}
      {/* 12b · thông báo ngân hàng: anh chỉ đọc dòng cộng năm triệu, ngón cái che dòng tên */}
      {has("bank") && <g><May x={540} y={920} s={1.08} r={2}><ManBienDong /></May><g transform="translate(540 920) scale(-1.08 1.08) translate(-150 0)"><NgonCai x={0} y={0} s={1} da={DA_CUONG} cheY={58} /></g></g>}
      {/* 15b · hộp sắt tiền học, tay Mít bám mép bàn */}
      {has("hop") && <g><Quang x={540} y={1100} r={700} k={0.8} c="#FFD890" /><BanInox x={540} y={1250} w={1400} h={700} /><HopSat x={500} y={1330} s={1.9} mo tien={0.25} /><TienLe x={260} y={1420} s={1.2} n={9} /><path d="M900 1900 Q880 1500 940 1330 Q960 1290 1000 1300 L1060 1500 L1080 1900Z" fill={DA_MIT} stroke={L} strokeWidth={8} /><path d="M930 1340 q20 -30 50 -10 M960 1330 q20 -30 46 -4" stroke={L} strokeWidth={6} fill="none" /><path d="M880 1600 L1100 1580 L1140 1960 H860Z" fill="#F2C23C" stroke={L} strokeWidth={8} /></g>}
      {/* 17b · phong bì "Lễ khách Hương · Kiến An" trên mâm, máy quay sau */}
      {has("phongBi") && <g><GiaQuay x={850} y={1300} s={0.9} /><path d="M-200 1250 H1280 V2200 H-200Z" fill="#B82030" /><path d="M-200 1270 H1280" stroke="#E8B84A" strokeWidth={8} /><ellipse cx={540} cy={1450} rx={480} ry={110} fill="#D8A040" stroke={L} strokeWidth={10} /><ellipse cx={540} cy={1440} rx={400} ry={80} fill="#B87A2A" /><PhongBi x={540} y={1380} s={1.5} r={-3} />{[[220, 1420, "#F2A62E"], [860, 1420, "#E8483A"]].map(([x, y, c], i) => <g key={i}>{[-30, 0, 30].map((d) => <circle key={d} cx={(x as number) + d} cy={(y as number) - Math.abs(d) * 0.4} r={30} fill={c as string} stroke={L} strokeWidth={5} />)}</g>)}</g>}
      {/* 18 · khung hình máy Mít cầm: ông Khoát đọc sớ, khung lắc */}
      {has("quay") && <g><g transform={`translate(${run} ${run * 0.6}) rotate(${run * 0.25} 540 960)`}><May x={540} y={940} s={1.1} nen="#2A0812"><rect x={-292} y={-590} width={584} height={1180} fill="#4A1020" /><Quang x={0} y={-200} r={420} k={0.7} c={DO_LED} /><Roi who="khoat" x={0} y={560} s={1.9} e="neutral" mat="mo" mieng="neutral" o={Math.max(0, Math.sin(f / 2.6)) * 0.5} nhin={2} t={[-60, 200]} p={[40, 190]} /><g transform="translate(-10 190)"><rect x={-40} y={-70} width={80} height={140} rx={10} fill="#1A1A22" stroke={L} strokeWidth={4} /><rect x={-32} y={-62} width={64} height={124} rx={5} fill="#F4F6FA" /></g><rect x={-270} y={-560} width={110} height={40} rx={8} fill="#E8203A" /><Chu x={-215} y={-531} s={24} c="#FFF" a="middle" b={900}>LIVE</Chu><Chu x={-140} y={-531} s={24} c="#FFF" b={700}>1.204 người xem</Chu></May></g><NgonCai x={540} y={940} s={1.1} da={DA_MIT} cheY={560} /></g>}
      {/* 25b · lịch sử chuyển khoản: mười lăm dòng NGUYỄN THỊ YẾN */}
      {has("chuyenKhoan") && <May x={540} y={900} s={1.1}><ManChuyenKhoan /></May>}
      {/* 29c · phong bì mở và phiếu thu học phí trên bàn quán */}
      {has("bienLai") && <g><BanInox x={540} y={1150} w={1400} h={800} /><g transform="translate(560 960) rotate(-4)"><R x={-300} y={-300} w={600} h={560} f="#FBFAF4" k={8} /><Chu x={0} y={-220} s={44} c="#1A1A24" a="middle" b={900}>PHIẾU THU</Chu><Chu x={0} y={-170} s={28} c={XAM} a="middle" b={600}>Trường Trung học cơ sở</Chu>{[["Học sinh:", "Phạm Thu Trà"], ["Lớp:", "7A"], ["Nội dung:", "Học phí học kỳ"], ["Số tiền:", "5.000.000đ"]].map(([a, b], i) => <g key={i}><Chu x={-260} y={-90 + i * 70} s={30} c={XAM} b={600}>{a}</Chu><Chu x={-60} y={-90 + i * 70} s={32} c="#1A1A24" b={800}>{b}</Chu></g>)}<circle cx={180} cy={190} r={60} fill="none" stroke="#C8202E" strokeWidth={6} opacity={0.8} /><Chu x={180} y={200} s={26} c="#C8202E" a="middle" b={900} o={0.8}>ĐÃ THU</Chu></g><PhongBi x={330} y={1360} s={1.0} r={12} /><TienLe x={760} y={1380} s={1.0} n={6} /></g>}
      <Oi k={0.45} c="#06040E" />
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  datGiaCan: { label: "Ảnh cận tập Điện nhận đặt giá trước", variants: { thucDon: "thực đơn giá Thánh trên điện thoại", liveDien: "livestream điện, bình luận khách Kiến An", live: "ông thầy khác livestream, tiền lễ bay", mica: "bảng mica cận", thuocTat: "điếu thuốc tắt, châm lại lại tắt", thuocChay: "điếu thuốc cháy tới đầu lọc", zalo: "sổ đặt giá: Hương · Kiến An lặp lại", bank: "thông báo cộng năm triệu, ngón cái che tên", hop: "hộp sắt tiền học", phongBi: "phong bì lễ khách Kiến An trên mâm", quay: "khung hình máy Mít quay lắc", chuyenKhoan: "lịch sử 15 lần chuyển khoản tên NGUYỄN THỊ YẾN", bienLai: "phiếu thu học phí, phong bì" }, render: (v) => <Can variant={v} /> },
};
