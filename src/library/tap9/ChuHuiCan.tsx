import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AnhRaDong, ChieuHoa, Chu, DienThoai, GiayHen, ManChuyen, ManKhoa, ManNen, ManSanBay, ManTin, MamLe, MetNa, Na, Nen, Oi, PhongBi, Quang, r01, SoHui, useHas, XapTien } from "./ChuHuiChung";
import { DA_HOI, DA_NGOAN, DA_THIENG, DO, L, len, NGOC, NGOC_D, vach, VANG } from "./ChuHuiNguoi";

/* ẢNH CẬN tập "Cô đồng làm chủ hụi": sổ hụi, điện thoại (sàn, chữ đỏ, chuyển khoản, tin nhắn, ảnh sân bay), mâm lễ có giá, giấy hẹn, ảnh ra đồng, vali.
 * Đồ luôn nằm trên một mặt có vân (chiếu cói, mặt bàn gỗ, sân bê tông) hoặc trong tay người, có ánh sáng có nguồn. */

/** bàn tay nhìn từ trên: gốc = cổ tay, ngón hướng lên (r xoay). chi = duỗi ngón trỏ (đặt lên trang sổ) · cam = khum giữ cạnh vật */
const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; da: string; ao?: string; chi?: boolean; cam?: boolean; flip?: boolean }> = ({ x, y, r = 0, s = 1, da, ao = "#4A3A5E", chi, cam, flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (flip ? -1 : 1)} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-50 60 L-46 400 H46 L50 60Z" fill={ao} stroke={L} strokeWidth={6} /><path d="M-52 60 H52" stroke="#000" strokeOpacity={0.25} strokeWidth={10} />
    <path d="M-44 60 Q-58 -10 -40 -60 L40 -60 Q58 -10 44 60Z" fill={da} stroke={L} strokeWidth={6} />
    {chi ? <g><path d="M-6 -60 Q-10 -150 4 -190 Q18 -196 22 -186 Q24 -140 20 -60Z" fill={da} stroke={L} strokeWidth={6} /><path d="M4 -182 Q12 -188 18 -182" stroke="#E8C8B0" strokeWidth={4} fill="none" />{[-34, 30, 44].map((c, i) => <path key={i} d={`M${c - 10} -56 Q${c} -${90 - i * 10} ${c + 10} -56`} fill={da} stroke={L} strokeWidth={5} />)}</g>
      : cam ? [-30, -8, 14, 34].map((c, i) => <path key={i} d={`M${c - 10} -56 Q${c} -${120 - Math.abs(i - 1.5) * 18} ${c + 10} -56`} fill={da} stroke={L} strokeWidth={5} />)
        : [-30, -8, 14, 34].map((c, i) => <path key={i} d={`M${c - 10} -56 Q${c - 4} -${150 - Math.abs(i - 1.5) * 24} ${c + 10} -60`} fill={da} stroke={L} strokeWidth={5} />)}
    <path d="M-44 10 Q-80 -20 -70 -60 Q-60 -70 -50 -50 L-36 -20" fill={da} stroke={L} strokeWidth={5} />
  </g>
);
/** nền chiếu cói trải kín khung, có ánh led đỏ hoặc nến */
const NenChieu: React.FC<{ toi?: boolean; den?: string }> = ({ toi, den = "#FF8A5A" }) => (
  <g><Nen c={["#2A1E14", "#3A2A1A"]} y={2000} /><ChieuHoa q={[[-200, -100], [1280, -100], [1400, 2100], [-320, 2100]]} />{toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#120808" opacity={0.4} />}<Quang x={540} y={300} r={900} k={toi ? 0.35 : 0.18} c={den} /></g>
);
/** nền mờ sau điện thoại: bến xe sáng sớm (xanh lam, đèn cam nhòe) / điện (vàng đỏ nhòe) / chợ (xanh lá) */
const NenMo: React.FC<{ kieu: "ben" | "dien" | "cho" | "dem" }> = ({ kieu }) => {
  const c = kieu === "ben" ? ["#2A3A5A", "#4A5A78", "#6A7A90"] : kieu === "dien" ? ["#4A2A1A", "#7A4A1A", "#A86A2A"] : kieu === "cho" ? ["#6A7A6A", "#8AA08A", "#C8D0C0"] : ["#0A0A14", "#14141E", "#1E1E2A"];
  const d = kieu === "ben" ? "#FFA850" : kieu === "dien" ? "#FF5A3A" : kieu === "cho" ? "#F6F0D0" : "#4A4A6A";
  return <g><Nen c={c} y={2000} />{vach(9).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={r01(i, 3) * 1900} r={60 + r01(i, 4) * 120} fill={i % 3 ? d : "#FFFFFF"} opacity={0.12 + r01(i, 5) * 0.12} />)}</g>;
};

const CanCanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 4c · ảnh ra đồng lồng khung treo vách xanh ngọc cạnh ban Chầu: cô Thiềng trẻ áo vàng khăn vàng đứng cạnh bà Mến, sau là cổng đền; led đỏ hắt */}
      {has("anh") && (() => { const k = len(f, 0, 200, 1, 1.06); return <g><Nen c={[NGOC, NGOC_D]} y={2000} />{vach(6).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={r01(i, 3) * 1900} rx={80} ry={30} fill={NGOC_D} opacity={0.4} />)}<rect x={820} y={-300} width={600} height={2600} fill={VANG} opacity={0.85} /><path d="M820 -300 V2300" stroke={L} strokeWidth={10} />{vach(30).map((_, i) => <circle key={i} cx={826} cy={i * 70} r={10} fill={(Math.floor(f / 6) + i) % 3 ? "#FF3A2A" : "#7A1A14"} />)}<g transform={`translate(440 900) scale(${k})`}><AnhRaDong x={0} y={0} s={2.0} /></g><Quang x={820} y={900} r={500} k={0.3} c="#FF6A4A" /><Oi k={0.4} /></g>; })()}
      {/* 6 · cận mâm lễ tạ bày sẵn trên ghế gỗ góc điện, giấy giá 3.000.000đ dán mép */}
      {has("mam") && <g><Nen c={[NGOC_D, "#3A2A1A"]} y={1100} /><path d="M-300 1100 H1380 V2300 H-300Z" fill="#6A4A2E" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1140 + i * 60} H1380`} stroke="#5A3A20" strokeWidth={4} opacity={0.6} />)}<MamLe x={540} y={1150} s={1.55} /><MamLe x={-60} y={880} s={0.9} gia={false} /><MamLe x={1120} y={880} s={0.9} gia={false} /><Quang x={540} y={700} r={700} k={0.25} c="#FFE0A0" /><Oi k={0.4} /></g>}
      {/* 6e · cận sổ mở trên chiếu: trang phải cột "còn thiếu / gửi", xấp tiền gửi lại, máy tính bỏ túi */}
      {has("soGui") && <g><NenChieu /><SoHui x={540} y={960} s={1.5} mo /><XapTien x={260} y={1500} s={1.1} n={6} r={-12} /><g transform="translate(820 1520) rotate(10)"><rect x={-90} y={-130} width={180} height={260} rx={14} fill="#2A2E36" stroke={L} strokeWidth={5} /><rect x={-70} y={-110} width={140} height={50} fill="#B8C8A8" /><Chu x={60} y={-74} s={30} c="#1A2A1A" a="end" b={700}>1,5%</Chu>{vach(12).map((_, i) => <rect key={i} x={-66 + (i % 3) * 48} y={-40 + Math.floor(i / 3) * 40} width={36} height={28} rx={4} fill="#4A4E58" />)}</g><Oi k={0.4} /></g>}
      {/* 7b · đêm, mặt bàn gỗ nhà Ngoãn: hai tay đếm tiền lẻ, quyển vở tự ghi các tháng đã đóng hụi (tích đủ 24 ô), mấy quả na */}
      {has("dem") && (() => { const g = Math.sin(f / 7) * 10; return <g><Nen c={["#2A1E14", "#4A3420"]} y={2000} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${i * 170} H1380`} stroke="#3A2614" strokeWidth={5} opacity={0.6} />)}<Quang x={540} y={300} r={900} k={0.45} c="#FFD090" />
        <g transform="translate(300 600) rotate(-6)"><rect x={-220} y={-260} width={440} height={520} fill="#F4F0E4" stroke={L} strokeWidth={5} /><Chu x={0} y={-200} s={34} c="#1E2A6A" a="middle" b={800} n>Đóng hụi cô Thiềng</Chu>{vach(24).map((_, i) => <g key={i} transform={`translate(${-170 + (i % 4) * 110} ${-140 + Math.floor(i / 4) * 64})`}><rect x={-20} y={-20} width={40} height={40} fill="none" stroke="#1E2A6A" strokeWidth={3} /><path d="M-12 0 l8 10 l16 -20" stroke="#C8302A" strokeWidth={5} fill="none" /><Chu x={30} y={8} s={18} c="#1E2A6A" n>{`T${(i % 12) + 1}`}</Chu></g>)}</g>
        <XapTien x={700} y={1100} s={1.0} n={5} m="cam" r={8} /><XapTien x={560} y={1260} s={0.9} n={4} m="hong" r={-14} /><Tay x={480 + g} y={1350} r={30} s={1.1} da={DA_NGOAN} ao="#8A6A4A" cam /><Tay x={860 - g} y={1380} r={-25} s={1.1} da={DA_NGOAN} ao="#8A6A4A" cam />
        <Na x={150} y={1500} s={1.4} /><Na x={260} y={1580} s={1.3} chin={1} /><Oi k={0.5} /></g>; })()}
      {/* 8b · cận điện thoại trong tay Chĩnh: nến xanh đỏ nhảy loạn; sau là ban vàng nhòe */}
      {has("nen") && <g><NenMo kieu="dien" /><DienThoai x={540} y={900} s={1.9} r={-4} sang={0.3}><ManNen f={f} /></DienThoai><Tay x={430} y={1500} r={20} s={1.4} da="#E4BA94" ao="#1E1A1C" cam /><Oi k={0.4} /></g>}
      {/* 9b · tờ giấy hẹn viết tay trong bàn tay thô, sạm của anh Hới (áo bảo hộ xanh), sau là sân điện */}
      {has("hen") && <g><NenMo kieu="cho" /><GiayHen x={540} y={860} s={2.1} r={-5} /><Tay x={240} y={1300} r={35} s={1.3} da={DA_HOI} ao="#3A5A80" cam /><Tay x={860} y={1320} r={-30} s={1.3} da={DA_HOI} ao="#3A5A80" cam /><Oi k={0.4} /></g>}
      {/* 12b · đêm, cận điện thoại cô Thiềng đưa: dòng chữ Tây đỏ báo khóa tài khoản */}
      {has("khoa") && <g><NenMo kieu="dem" /><DienThoai x={540} y={900} s={1.9} sang={0.2}><ManKhoa /></DienThoai><Quang x={540} y={900} r={700} k={0.25} c="#FF3A3A" /><Tay x={420} y={1520} r={18} s={1.4} da={DA_THIENG} ao="#4A3A5E" cam /><Oi k={0.5} /></g>}
      {/* 16b · cận trong vali: cuốn sổ hụi, phong bì mỏng ghi "4.000.000", tấm vé xe, mép áo hầu vàng */}
      {has("vali") && <g><Nen c={["#2E323A", "#3A3E48"]} y={2000} /><rect x={-300} y={500} width={1680} height={2000} fill="#2E323A" />{vach(6).map((_, i) => <path key={i} d={`M-300 ${560 + i * 260} H1380`} stroke="#242830" strokeWidth={6} />)}<rect x={-300} y={-300} width={1680} height={760} fill={VANG} /><path d="M-300 380 H1380" stroke={DO} strokeWidth={50} />{vach(8).map((_, i) => <circle key={i} cx={i * 160} cy={180} r={40} fill="none" stroke={DO} strokeWidth={8} />)}
        <SoHui x={330} y={1150} s={1.05} r={-8} /><PhongBi x={790} y={1000} s={1.25} r={10} chu="4.000.000" /><g transform="translate(780 1480) rotate(-14)"><rect x={-170} y={-70} width={340} height={140} rx={8} fill="#F2E6B0" stroke={L} strokeWidth={5} /><Chu x={0} y={-12} s={38} c="#6A2A1A" a="middle" b={800}>VÉ XE</Chu><Chu x={0} y={34} s={28} c="#6A2A1A" a="middle">ĐI HÀ NỘI · 4:30</Chu></g><Quang x={540} y={700} r={800} k={0.2} c="#FFC870" /><Oi k={0.4} /></g>}
      {/* 17b · cận lịch sử chuyển khoản: dòng nào cũng "chuyển Chĩnh", cuộn xuống tới dòng đầu tiên tháng Bảy */}
      {has("chuyen") && <g><NenMo kieu="ben" /><DienThoai x={540} y={900} s={1.9} sang={0.25}><ManChuyen cuon={len(f, 20, 170, 0, 300)} /></DienThoai><Tay x={640} y={1520} r={-18} s={1.4} da={DA_NGOAN} ao="#7A3046" cam /><Oi k={0.4} /></g>}
      {/* 18 · cận tin nhắn cuối của Chĩnh, tay Ngoãn cầm điện thoại */}
      {has("tin") && <g><NenMo kieu="ben" /><DienThoai x={540} y={900} s={1.9} r={3} sang={0.25}><ManTin /></DienThoai><Tay x={430} y={1520} r={16} s={1.4} da={DA_NGOAN} ao="#7A3046" cam /><Oi k={0.4} /></g>}
      {/* 19 · Ngoãn cầm cuốn sổ hụi mở, ngón cái đặt dưới dòng tên mình (C. Ngoãn, 72.000.000) */}
      {has("ten") && <g><NenMo kieu="ben" /><SoHui x={560} y={920} s={1.55} mo dong={4} sang={0.12} /><Tay x={760} y={1370} r={-14} s={1.25} da={DA_NGOAN} ao="#7A3046" cam /><Tay x={330} y={1360} r={18} s={1.25} da={DA_NGOAN} ao="#7A3046" cam /><Oi k={0.45} /></g>}
      {/* 25 · cận trang sổ trong lòng giá Chầu: ngón tay cô lướt dọc cột tên, qua dòng "C. Ngoãn", xuống dòng dưới */}
      {has("ngon") && (() => { const row = len(f, 0, 150, 2.6, 5.2); return <g><NenChieu toi /><rect x={-300} y={1500} width={1680} height={900} fill={VANG} /><path d="M-300 1500 H1380" stroke={DO} strokeWidth={30} /><SoHui x={540} y={860} s={1.55} mo /><Tay x={710} y={860 + (-131 + row * 33) * 1.55 + 184} r={-25} s={1.05} da={DA_THIENG} ao={VANG} chi /><Oi k={0.5} /></g>; })()}
      {/* 25b · ngón tay dừng ở dòng dưới, rồi tự quay lên, gõ đúng vào dòng "C. Ngoãn" (dòng sáng lên) */}
      {has("quay") && (() => { const row = len(f, 15, 70, 5.2, 4.0), go = f > 70 ? Math.max(0, Math.sin((f - 70) / 3)) * 10 : 0, sang = f > 72 ? 4 : -1; return <g><NenChieu toi /><rect x={-300} y={1500} width={1680} height={900} fill={VANG} /><path d="M-300 1500 H1380" stroke={DO} strokeWidth={30} /><SoHui x={540} y={860} s={1.55} mo dong={sang} /><Tay x={710} y={860 + (-131 + row * 33) * 1.55 + 184 - go} r={-25} s={1.05} da={DA_THIENG} ao={VANG} chi />{sang > 0 && <Quang x={700} y={860 + (-138 + 4 * 33) * 1.55} r={300} k={len(f, 72, 100, 0, 0.35)} c="#FFE070" />}<Oi k={0.5} /></g>; })()}
      {/* 26c · cận sổ mở nằm trên chiếu, vệt nước mắt loang trang; tay cô ôm mép sổ */}
      {has("tong") && <g><NenChieu toi /><SoHui x={540} y={900} s={1.5} mo />{vach(4).map((_, i) => <ellipse key={i} cx={420 + r01(i, 2) * 260} cy={760 + r01(i, 3) * 300} rx={18 + r01(i, 4) * 14} ry={12} fill="#C8B890" opacity={0.6} />)}<Tay x={120} y={1190} r={50} s={1.2} da={DA_THIENG} ao={VANG} cam /><Oi k={0.55} /></g>}
      {/* 28 · chợ: tay Ngoãn cầm điện thoại xem ảnh nhà người ta tiễn con ra sân bay; sau là sạp na nhòe */}
      {has("sanBay") && <g><NenMo kieu="cho" /><MetNa x={240} y={1700} s={1.3} /><MetNa x={900} y={1760} s={1.2} n={7} /><DienThoai x={560} y={860} s={1.8} r={-3} sang={0.2}><ManSanBay /></DienThoai><Tay x={460} y={1440} r={16} s={1.35} da={DA_NGOAN} ao="#8A6A4A" cam /><Oi k={0.35} /></g>}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  chuHuiCan: {
    label: "Ảnh cận tập Cô đồng làm chủ hụi: sổ hụi bìa nâu kẻ ô, điện thoại (sàn, chữ đỏ, chuyển khoản, tin nhắn, ảnh sân bay), mâm lễ giá 3 triệu, giấy hẹn, ảnh ra đồng, vali",
    variants: { anh: "ảnh ra đồng treo vách", mam: "mâm lễ tạ có giá", soGui: "sổ mở, tiền gửi, máy tính", dem: "đếm tiền, vở ghi đóng hụi", nen: "điện thoại nến xanh đỏ", hen: "giấy hẹn trong tay", khoa: "chữ Tây đỏ khóa tài khoản", vali: "trong vali", chuyen: "lịch sử chuyển khoản", tin: "tin nhắn của Chĩnh", ten: "sổ, dòng tên Ngoãn", ngon: "ngón tay lướt qua dòng", quay: "ngón tay quay lại gõ dòng", tong: "sổ mở vệt nước mắt", sanBay: "ảnh tiễn con ra sân bay" },
    render: (v) => <CanCanh variant={v} />,
  },
};
