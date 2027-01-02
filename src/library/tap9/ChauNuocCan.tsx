import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Tay } from "./DongXuChung";
import { Nen } from "./KhanThayChung";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { AO_DUYEN, AO_SAY, AO_THAY, DA_DUYEN, DA_TUYEN, L, len, Ng, Roi, vach } from "./ChauNuocNguoi";
import { BanTho, BatHuong, ChaiRuou, ChauDong, ChieuCoi, DienThoai, GoiGiay, HopKimChi, PhongBi, SanGach, TranhQuan } from "./ChauNuocChung";

/* ẢNH CẬN tập "Chồng tôi trục vong bằng chậu nước" (chauNuocCan) và BỆNH VIỆN HUYỆN (chauNuocVien). */
const GoSan: React.FC<{ dem?: boolean }> = ({ dem = true }) => <g><Nen c={dem ? ["#2A2030", "#4A3438", "#6A4438"] : ["#C89A6A", "#D8AE7E", "#E8C494"]} y={2100} /><ChieuCoi q={[[-200, 700], [1280, 700], [1600, 2100], [-520, 2100]]} n={16} /></g>;
const Can: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), run = Math.sin(f * 1.3) * 3;
  /* 2 · chậu nào cũng đen: tay khách lạ nhúng vào nước đen */
  if (has("den")) return <g><GoSan /><Quang x={540} y={1000} r={700} k={0.8} c="#FFC878" /><g opacity={0.5}><TranhQuan x={540} y={600} w={330} /></g><ChauDong x={540} y={1180} s={2.2} nuoc="den" /><Tay x={600} y={1150} r={-80} s={0.8} da="#C88E66" ao="#4E9A52" /><Oi k={0.5} c="#0A0610" /></g>;
  /* 2b · nước trong vắt, tay Duyến gầy run */
  if (has("trong")) return <g><GoSan /><Quang x={540} y={1100} r={760} k={0.9} c="#CFE8FF" /><ChauDong x={540} y={1200} s={2.2} nuoc="trong" /><Tay x={480 + run} y={1170} r={-70} s={0.75} da="#E8CCB4" ao={AO_DUYEN} /><Oi k={0.45} c="#0A1220" /></g>;
  /* 5b · Duyến ôm khư khư hộp kim chỉ */
  if (has("hop")) return <g><Nen c={["#1E2A3A", "#2E3E52", "#3E4E62"]} y={2100} /><Quang x={700} y={500} r={700} k={0.7} c="#FFC878" /><Roi who="duyen" x={540} y={2500} s={5.4} e="surprised" mat="to" mieng="sad" nhin={-6} t={[400, 1420]} p={[700, 1430]} gt={-1} gp={1} /><HopKimChi x={550} y={1500} s={1.5} /><Roi who="duyen" x={540} y={2500} s={5.4} chiTay t={[400, 1420]} p={[700, 1430]} gt={-1} gp={1} /><Oi k={0.5} c="#060A14" /></g>;
  /* 6b · clip ông thầy trên điện thoại */
  if (has("dienThoai")) return <g><Nen c={["#0E1630", "#1E2A4A", "#3A3A52"]} y={2100} /><Quang x={540} y={950} r={700} k={0.8} c="#9CC8FF" /><g opacity={0.6}>{[[150, 1700], [930, 1700]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={160} fill="#2A2A3A" />)}</g><DienThoai x={540} y={960} s={1.25} r={-4} /><Tay x={700} y={1250} r={-20} s={0.9} da={DA_TUYEN} ao={AO_SAY} /><Oi k={0.45} c="#04060E" /></g>;
  /* 8 · Duyến bưng chậu, tay lướt qua miệng chậu */
  if (has("luot")) { const q = len(f % 120, 50, 64, 0, 1), di = q > 0 && q < 1 ? Math.sin(q * Math.PI) : 0; return <g><Nen c={["#0E1634", "#1E2E54", "#3A4A6A"]} y={2100} /><Quang x={300} y={400} r={600} k={0.6} c="#FFC878" /><g opacity={0.45}><Ng who="con1" x={160} y={1000} size={600} p="kneel" /><Ng who="tuyenSay" x={880} y={980} size={640} p="idle" e="happy" /></g><ChauDong x={540} y={1180} s={1.9} nuoc="trong" /><Tay x={170} y={1260} r={200} s={0.7} da={DA_DUYEN} ao={AO_DUYEN} lat /><Tay x={900 - di * 280} y={1110 - di * 30} r={-10 + di * 10} s={0.7} da={DA_DUYEN} ao={AO_DUYEN} /><Oi k={0.5} c="#040814" /></g>; }
  /* 9 · Côn nhúng tay, nước đen dần như mực loang */
  if (has("loang")) return <g><GoSan /><Quang x={540} y={1100} r={760} k={0.8} c="#FFD898" /><ChauDong x={540} y={1200} s={2.2} nuoc="loang" k={len(f, 10, 200, 0, 1)} tayX={30} /><Tay x={600} y={1170} r={-82} s={0.78} da="#C88E66" ao="#4E9A52" /><Oi k={0.5} c="#0A0610" /></g>;
  /* 11c · lễ một chậu: phong bì, tiền trên khay */
  if (has("phongBi")) return <g><GoSan dem={false} /><g opacity={0.55}><BanTho x={540} y={560} s={1.1} /></g><Quang x={540} y={800} r={760} k={0.7} c="#FFE0A0" /><g transform="translate(540 1200)"><ellipse rx={420} ry={150} fill="#B8281E" stroke={L} strokeWidth={12} /><ellipse rx={380} ry={126} fill="#D8402E" stroke="#F0C252" strokeWidth={6} /></g>{[[380, 1150, -8], [600, 1120, 6], [470, 1240, -2], [700, 1240, 10]].map(([x, y, r], i) => <PhongBi key={i} x={x} y={y} s={0.6} r={r} day={i % 2 === 0} />)}{vach(5).map((_, i) => <g key={i} transform={`translate(${300 + i * 110} ${1360 - (i % 2) * 20}) rotate(${i * 7 - 12})`}><rect x={-90} y={-40} width={180} height={80} rx={4} fill={i % 2 ? "#4AB4D8" : "#E8A040"} stroke={L} strokeWidth={5} /><rect x={-76} y={-28} width={152} height={56} fill="#F4FAFF" opacity={0.5} /></g>)}<Oi k={0.3} c="#2A1206" /></g>;
  /* 16 · ba nén nhang tắt cùng lúc, khói đứt */
  if (has("nhang")) return <g><Nen c={["#2A0E0E", "#4A1E1A", "#6A2A22"]} y={2100} /><g transform="translate(540 1150) scale(1.7)"><TranhQuan x={0} y={-130} w={330} /></g><path d="M-200 1220 H1280 V2200 H-200Z" fill="#8E2A22" stroke={L} strokeWidth={10} /><path d="M-200 1260 H1280" stroke="#F0C252" strokeWidth={8} /><BatHuong x={540} y={1500} s={2.1} tat={has("lai") ? 0 : 55} /><Oi k={0.5} c="#0A0204" /></g>;
  /* 18b · tay đóng nắp hộp */
  if (has("dong")) return <g><Nen c={["#1A1418", "#2A1E1E", "#3A2620"]} y={2100} /><Quang x={800} y={1500} r={700} k={0.8} c="#FF9A3A" /><HopKimChi x={540} y={1400} s={2.1} /><Tay x={250} y={1200} r={200} s={0.7} da={DA_DUYEN} ao={AO_DUYEN} lat /><Tay x={830} y={1190} r={-20} s={0.7} da={DA_DUYEN} ao={AO_DUYEN} /><Oi k={0.55} c="#060204" /></g>;
  /* 18c · cái chai rượu lăn ra sân (nhớ lại) */
  if (has("chai")) return <g><Nen c={["#0A1434", "#1A2E5A"]} y={900} /><SanGach y={700} toi={0.5} /><Quang x={700} y={300} r={600} k={0.4} c="#C8D8FF" /><ChaiRuou x={len(f, 0, 200, 260, 760)} y={1300} s={1.5} r={90 + f * 3} muc={0.3} /><rect x={-200} y={-200} width={1480} height={2400} fill="#C8A060" opacity={0.22} /><Oi k={0.55} c="#02040E" /></g>;
  /* 20c · chậu tự ngân, mặt nước rung thành vòng, không ai chạm */
  if (has("ngan")) return <g><GoSan /><Quang x={540} y={1150} r={760} k={1} c="#CFE8FF" /><ChauDong x={540} y={1200} s={2.2} nuoc="trong" ngan={1} /><Oi k={0.5} c="#0A1220" /></g>;
  /* 21 · tay chìm trong nước trong vắt, thấy cả đáy chậu */
  if (has("chim")) return <g><GoSan /><Quang x={540} y={1150} r={760} k={0.9} c="#CFE8FF" /><ChauDong x={540} y={1200} s={2.2} nuoc="trong" /><g opacity={0.7}><Tay x={470} y={1240} r={-74} s={0.72} da="#E8CCB4" ao={AO_DUYEN} /></g><path d="M240 1180 Q540 1150 840 1180" stroke="#FFF" strokeWidth={6} opacity={0.6} fill="none" /><Tay x={430} y={1100} r={-74} s={0.72} da={DA_TUYEN} ao={AO_THAY} /><Oi k={0.5} c="#0A1220" /></g>;
  /* 27b · đổ ra chiếu: kim, chỉ, và xấp gói giấy báo ngả vàng */
  if (has("goi")) return <g><Nen c={["#3A2420", "#4A2E26"]} y={2100} /><ChieuCoi q={[[-300, 300], [1380, 300], [1700, 2200], [-620, 2200]]} v="#2E7A5A" c="#E2C884" n={14} /><Quang x={540} y={1100} r={800} k={0.7} c="#FFD898" /><HopKimChi x={260} y={900} s={1.3} r={-70} mo goi />{vach(14).map((_, i) => <GoiGiay key={i} x={380 + r01(i, 3) * 520} y={1050 + r01(i, 5) * 420} s={1.1} r={r01(i, 7) * 80 - 40} />)}{[["#E8483A", 260, 1500], ["#F6C22E", 820, 1560], ["#46B06A", 560, 1640]].map(([c, x, y], i) => <g key={i}><ellipse cx={x as number} cy={y as number} rx={60} ry={30} fill={c as string} stroke={L} strokeWidth={6} /><ellipse cx={x as number} cy={(y as number) - 6} rx={20} ry={10} fill="#C89A5A" /></g>)}{vach(4).map((_, i) => <path key={i} d={`M${200 + i * 200} ${1720 + (i % 2) * 30} l120 -14`} stroke="#E8ECF0" strokeWidth={5} />)}<Oi k={0.45} c="#140604" /></g>;
  /* 27c · bảy năm: tay chị lén dốc gói bột vào chậu (nhớ lại, ngả vàng) */
  if (has("bo")) { const q = len(f, 30, 70, 0, 1); return <g><GoSan /><Quang x={540} y={1100} r={700} k={0.7} c="#FFD898" /><ChauDong x={540} y={1250} s={2.1} nuoc="trong" />{q > 0 && vach(14).map((_, i) => <circle key={i} cx={640 + r01(i, 2) * 40 - 20} cy={1060 + q * (60 + r01(i, 3) * 150)} r={4} fill="#3A2E3E" opacity={0.8 * (1 - q * 0.5)} />)}<g transform={`translate(660 1030) rotate(${q * 50})`}><GoiGiay x={0} y={0} s={0.7} /></g><Tay x={760} y={1000} r={-20} s={0.7} da={DA_DUYEN} ao={AO_DUYEN} /><rect x={-200} y={-200} width={1480} height={2400} fill="#C8A060" opacity={0.25} /><Oi k={0.6} c="#140A04" /></g>; }
  /* 35 · sổ trả tiền: tên từng nhà, gạch dần */
  if (has("so")) { const ten = ["Bà Lụa xóm Bến", "Anh Hưng thợ xây", "Chị Nhàn bán cá", "Ông Bảy Đông", "Cô Thắm xóm Trại", "Bác Tiến chè", "Anh Khải xe ôm", "Ông Chuẩn"]; return <g><GoSan dem={false} /><Quang x={540} y={900} r={760} k={0.6} c="#FFF0C0" /><g transform="translate(540 1050) rotate(-4)"><R x={-400} y={-560} w={800} h={1120} f="#F6F2E4" k={10} r={10} />{vach(15).map((_, i) => <path key={i} d={`M-370 ${-470 + i * 70} H370`} stroke="#B8C8D8" strokeWidth={3} />)}<path d="M-300 -560 V560" stroke="#E8A0A0" strokeWidth={4} />{ten.map((t, i) => <g key={i}><Chu x={-280} y={-420 + i * 120} s={50} b={600} c="#2A3A7A" w={t.length * 25}>{t}</Chu>{i < 7 && f > 10 + i * 12 && <path d={`M-290 ${-434 + i * 120} H${-280 + t.length * 25 + 10}`} stroke="#2A3A7A" strokeWidth={5} />}{i < 7 && f > 10 + i * 12 && <path d={`M260 ${-440 + i * 120} l20 24 l44 -50`} stroke="#C8382E" strokeWidth={9} fill="none" strokeLinecap="round" />}</g>)}</g><Tay x={860} y={1500} r={-30} s={0.6} da={DA_TUYEN} ao="#5E7A8A" /><Oi k={0.3} c="#2A1A0A" /></g>; }
  /* 33c · chai còn nguyên nắp dưới chân ghế nhựa */
  if (has("chaiNap")) return <g><Nen c={["#B8C8D0", "#D8E0DC", "#E8E8E0"]} y={1200} /><path d="M-200 1200 H1280 V2200 H-200Z" fill="#C8CCC8" /><path d="M-200 1200 H1280" stroke={L} strokeWidth={8} />{vach(6).map((_, i) => <path key={i} d={`M${-100 + i * 260} 1200 L${-400 + i * 400} 2200`} stroke="#A8ACA8" strokeWidth={4} />)}<path d="M1280 300 L200 2200 H1280Z" fill="#FFE8B0" opacity={0.3} /><g><path d="M140 1100 L180 1700 M700 1100 L660 1700" stroke={L} strokeWidth={30} /><path d="M140 1100 L180 1700 M700 1100 L660 1700" stroke="#3A78C8" strokeWidth={18} /><path d="M80 1040 H760 L740 1120 H100Z" fill="#3A78C8" stroke={L} strokeWidth={10} /></g><ChaiRuou x={820} y={1720} s={1.6} muc={0.85} nap /><Tay x={420} y={1340} r={160} s={0.6} da={DA_TUYEN} ao={AO_THAY} lat /><Oi k={0.3} c="#2A2A3A" /></g>;
  return <g><GoSan /></g>;
};

/* ---------- bệnh viện huyện ---------- */
const Vien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = has("hanh");
  if (dem) return (
    <g>
      <Nen c={["#2A3A48", "#3A4C5A", "#4A5C68"]} y={1200} />{vach(4).map((_, i) => <g key={i}><R x={-80 + i * 320} y={420} w={200} h={680} f="#5A7A8A" k={9} /><R x={-50 + i * 320} y={460} w={140} h={150} f="#BFE0EA" k={6} /></g>)}
      {[200, 760].map((x) => <g key={x}><R x={x - 120} y={140} w={240} h={30} f="#F4FAFF" k={6} /><Quang x={x} y={200} r={360} k={0.7} c="#E8F6FF" /></g>)}
      <rect x={-200} y={1190} width={1480} height={1000} fill="#8A9AA0" /><path d="M-200 1190 H1280" stroke={L} strokeWidth={8} />{vach(8).map((_, i) => <path key={i} d={`M${-100 + i * 180} 1190 L${-500 + i * 300} 2200`} stroke="#6A7A80" strokeWidth={4} />)}
      {/* hàng ghế nhựa xanh */}{[140, 360, 580].map((x, i) => <g key={x}><path d={`M${x - 80} 1300 L${x - 70} 1560 M${x + 80} 1300 L${x + 70} 1560`} stroke={L} strokeWidth={16} /><path d={`M${x - 90} 1200 H${x + 90} L${x + 84} 1310 H${x - 84}Z`} fill="#3A78C8" stroke={L} strokeWidth={8} />{i !== 1 && <path d={`M${x - 90} 1060 H${x + 90} V1200 H${x - 90}Z`} fill="#3A78C8" stroke={L} strokeWidth={8} />}</g>)}
      <Roi who="tuyen" x={360} y={1500} s={2.25} quy e="sad" mat="to" mieng="neutral" cui={18} dau={20} t={[320, 1380]} p={[400, 1380]} /><ChaiRuou x={470} y={1640} s={0.75} muc={0.85} nap />
      <path d="M1280 0 L1080 0 L1080 1190 L1280 1190Z" fill="#1A2430" /><R x={1100} y={300} w={160} h={890} f="#0E1620" k={8} />
      <Oi k={0.45} c="#0A1018" />
    </g>
  );
  return (
    <g>
      <Nen c={["#D8E8EC", "#E8F0EC", "#F2F2E8"]} y={1200} />
      <R x={600} y={260} w={400} h={460} f="#8AA8B8" k={10} /><rect x={620} y={280} width={360} height={420} fill="#CFEAF6" /><path d="M800 280 V700 M620 490 H980" stroke="#8AA8B8" strokeWidth={10} /><path d="M980 280 L300 1500 H-100 L620 280Z" fill="#FFF6D0" opacity={0.25} />
      <g><path d="M200 300 V760" stroke="#9AA4B0" strokeWidth={10} /><path d="M160 300 H240" stroke="#9AA4B0" strokeWidth={10} /><R x={170} y={320} w={60} h={110} f="#E8F4FA" k={6} r={10} /><path d="M200 430 Q210 900 380 1140" stroke="#C8D8E0" strokeWidth={5} fill="none" /></g>
      <rect x={-200} y={1190} width={1480} height={1000} fill="#C8D0D0" /><path d="M-200 1190 H1280" stroke={L} strokeWidth={8} />
      {/* giường bệnh: chăn kẻ xanh */}<g><path d="M60 1250 H1000 V1330 H60Z" fill="#E8ECEC" stroke={L} strokeWidth={9} /><path d="M80 1330 V1600 M980 1330 V1600" stroke="#9AA4B0" strokeWidth={14} /><path d="M40 1040 V1330" stroke="#9AA4B0" strokeWidth={16} /></g>
      <g transform="rotate(-86 640 1170)"><Roi who="duyenOm" x={640} y={1170} s={1.9} e="sad" mat="nham" mieng="neutral" khongT khongP /></g>
      <path d="M140 1250 Q160 1130 400 1140 H1000 V1260 H140Z" fill="#9CC8E8" stroke={L} strokeWidth={8} />{vach(8).map((_, i) => <path key={i} d={`M${200 + i * 100} 1150 V1256`} stroke="#5A98C8" strokeWidth={5} />)}
      <Roi who="conLon" x={900} y={1760} s={2.0} e="sad" mat="mo" mieng="sad" nhin={-6} />
      <Oi k={0.2} c="#2A3A3A" />
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  chauNuocCan: { label: "Ảnh cận tập Chồng tôi trục vong bằng chậu nước", variants: { den: "tay khách nhúng chậu nước đen", trong: "tay Duyến run, nước trong vắt", hop: "Duyến ôm hộp kim chỉ", dienThoai: "clip ông thầy trên điện thoại", luot: "bưng chậu, tay lướt qua miệng chậu", loang: "nước đen dần như mực loang", phongBi: "khay phong bì, tiền lễ", nhang: "ba nén nhang tắt, khói đứt", "nhang lai": "nhang đã tắt sẵn", dong: "tay đóng nắp hộp kim chỉ", chai: "chai rượu lăn ra sân (nhớ lại)", ngan: "chậu tự ngân, nước rung thành vòng", chim: "tay chìm trong nước trong", goi: "kim, chỉ, xấp gói giấy báo đổ ra chiếu", bo: "tay lén dốc gói bột vào chậu (nhớ lại)", so: "sổ trả tiền từng nhà", chaiNap: "chai rượu còn nguyên nắp dưới ghế nhựa" }, render: (v) => <Can variant={v} /> },
  chauNuocVien: { label: "Bệnh viện huyện: phòng bệnh sáng (Duyến nằm, con gái đứng) · hanh = hành lang đêm, Tuyên ngồi ghế nhựa, chai rượu dưới chân", variants: { hanh: "hành lang đêm" }, render: (v) => <Vien variant={v} /> },
};
