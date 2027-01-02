import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { ChongBang, Chu, DenTreo, HopBang, KinhLup, MayIn, Nen, Oi, Quang, r01, TamBang, useHas } from "./BangNgheChung";
import { DO, L, len, NHU, Roi, useNoi, vach } from "./BangNgheNguoi";

/* XƯỞNG IN CỦA HUẤN ở thị trấn Xuân Trường: gian ống, tường sơn xanh ngọc bong tróc, trần tôn, bóng đèn sợi đốt treo dây; máy in offset hai trục xanh rêu
 * giữa xưởng, giá giấy ram nhiều màu bên trái, cửa cuốn kéo nửa chừng bên phải nhìn ra phố. Cuối năm: chồng thiệp cưới đỏ, lịch Tết in dở.
 * Bảng màu: vàng đèn sợi đốt + xanh rêu máy + đỏ mực; khác điện trắng của mẹ. */
type XP = { gio?: "ngay" | "dem" | "tet"; may?: boolean; chay?: boolean; cua?: boolean };
/** nền xưởng nhìn thẳng: máy in ở giữa trái (x≈430, đáy y 1250), bàn gỗ trước ở y≈1300. gio "dem": chỉ một bóng đèn, ngoài cửa tối · "tet": thêm cành đào, lịch Tết */
export const Xuong: React.FC<XP> = ({ gio = "ngay", may = true, chay = true, cua = true }) => {
  const f = useCurrentFrame(), dem = gio === "dem";
  return (
    <g>
      <Nen c={dem ? ["#0E0C10", "#1A1618", "#221C1C"] : ["#2A2420", "#3A302A", "#4A3E34"]} y={1260} />
      {/* trần tôn, xà */}<path d="M-300 -300 H1380 V170 H-300Z" fill={dem ? "#1A1A1E" : "#3A3A3E"} />{vach(20).map((_, i) => <path key={i} d={`M${-300 + i * 90} -300 V170`} stroke={dem ? "#121216" : "#2A2A2E"} strokeWidth={14} />)}<path d="M-300 160 H1380" stroke={L} strokeWidth={26} /><path d="M-300 160 H1380" stroke="#5A3E2A" strokeWidth={18} />
      {/* tường xanh ngọc bong tróc */}<path d="M-300 170 H1380 V1260 H-300Z" fill={dem ? "#3A4E48" : "#7EA294"} stroke={L} strokeWidth={8} />
      {vach(10).map((_, i) => <path key={i} d={`M${r01(i, 2) * 1080} ${300 + r01(i, 3) * 800} q${20 + r01(i, 4) * 40} -10 ${50 + r01(i, 5) * 60} 6 q-20 30 -60 20Z`} fill={dem ? "#4A5A54" : "#C8C2AE"} opacity={0.7} />)}
      <path d="M-300 1060 H1380 V1260 H-300Z" fill={dem ? "#2A3632" : "#5E7E72"} />
      {/* biển tên xưởng */}<g transform="translate(560 250)"><rect x={-230} y={-50} width={460} height={100} fill="#F2E6C8" stroke={L} strokeWidth={6} /><Chu x={0} y={-6} s={40} c={DO} a="middle" b={900} w={400}>IN HUẤN</Chu><Chu x={0} y={34} s={20} c="#3A3040" a="middle" b={700} w={400}>Thiệp cưới · Lịch Tết · Tem nhãn</Chu></g>
      {/* giá giấy ram bên trái */}<g transform="translate(40 1060)"><rect x={0} y={-720} width={240} height={720} fill="#5A3A22" stroke={L} strokeWidth={7} />{vach(5).map((_, k) => <g key={k}><path d={`M0 ${-140 * k - 10} H240`} stroke={L} strokeWidth={8} />{vach(3).map((__, i) => <rect key={i} x={14 + i * 74} y={-140 * k - 110} width={64} height={96} fill={["#F4F2EA", "#E8C8C8", "#C8DCE8", "#F2E2A8", "#D8E8C8"][(k + i) % 5]} stroke={L} strokeWidth={3} />)}</g>)}</g>
      {/* lịch tờ, bảng mẫu thiệp ghim tường */}<g transform="translate(330 470)"><rect x={-56} y={0} width={112} height={130} fill="#F6F2E6" stroke={L} strokeWidth={4} /><rect x={-56} y={0} width={112} height={34} fill="#C8282E" /><Chu x={0} y={104} s={56} c="#C8282E" a="middle" b={800}>{gio === "tet" ? "22" : "12"}</Chu></g>
      <g transform="translate(470 420)">{vach(6).map((_, i) => <g key={i} transform={`translate(${(i % 3) * 90} ${Math.floor(i / 3) * 110}) rotate(${(r01(i, 2) - 0.5) * 10})`}><rect width={74} height={96} fill={i % 2 ? "#D84A44" : "#F2E6C8"} stroke={L} strokeWidth={3} /><circle cx={37} cy={10} r={4} fill="#3A3A40" /><rect x={14} y={30} width={46} height={10} fill={i % 2 ? "#F2C23C" : DO} /></g>)}</g>
      {gio === "tet" && <g transform="translate(330 780)">{/* cành đào cắm lọ */}<path d="M0 0 L-20 -90 Q-60 -140 -90 -200 M-20 -90 Q20 -160 60 -210 M-40 -130 Q-10 -170 -30 -230" stroke="#4A2A1A" strokeWidth={8} fill="none" />{vach(14).map((_, i) => <circle key={i} cx={-90 + r01(i, 2) * 160} cy={-240 + r01(i, 3) * 150} r={10} fill="#F08AA8" stroke={L} strokeWidth={2} />)}<path d="M-30 0 H30 L20 80 H-20Z" fill="#3A6A9A" stroke={L} strokeWidth={4} /></g>}
      {/* cửa cuốn kéo nửa, ngoài phố */}{cua && <g><rect x={760} y={560} width={320} height={700} fill={dem ? "#0A0E18" : gio === "tet" ? "#C8B8A0" : "#B8C8D0"} stroke={L} strokeWidth={8} />
        {!dem && <g><rect x={790} y={760} width={130} height={220} fill="#C87A4A" stroke={L} strokeWidth={4} /><rect x={940} y={720} width={150} height={260} fill="#D8C08A" stroke={L} strokeWidth={4} /><rect x={800} y={780} width={110} height={36} fill="#E8D8A0" /><path d="M780 1010 H1080" stroke="#8A8A8A" strokeWidth={10} /></g>}
        {dem && <g><circle cx={960} cy={700} r={8} fill="#FFE8A0" /><Quang x={960} y={700} r={160} k={0.5} c="#FFD080" /></g>}
        <rect x={760} y={560} width={320} height={300} fill="#8A9098" stroke={L} strokeWidth={6} />{vach(10).map((_, i) => <path key={i} d={`M760 ${580 + i * 28} H1080`} stroke="#6A7078" strokeWidth={5} />)}<rect x={760} y={852} width={320} height={14} fill="#5A6068" /></g>}
      {/* sàn xi măng */}<path d="M-300 1260 H1380 V2300 H-300Z" fill={dem ? "#3A3632" : "#7A746A"} />{vach(9).map((_, i) => <path key={i} d={`M${-300 + i * 220} 2300 L${300 + i * 70} 1260`} stroke={dem ? "#2E2A26" : "#6A645A"} strokeWidth={4} />)}
      {vach(6).map((_, i) => <ellipse key={i} cx={100 + r01(i, 7) * 900} cy={1400 + r01(i, 8) * 500} rx={30 + r01(i, 9) * 40} ry={10} fill={i % 2 ? DO : "#1A1A1E"} opacity={0.35} />)}
      {may && <MayIn x={430} y={1250} s={0.9} chay={chay} toi={dem} />}
      {dem ? <DenTreo x={430} y={160} dai={260} k={0.85} /> : <g><DenTreo x={250} y={160} dai={200} k={0.45} /><DenTreo x={640} y={160} dai={230} k={0.5} /><DenTreo x={930} y={160} dai={180} k={0.35} /></g>}
      {chay && may && vach(4).map((_, i) => { const u = ((f / 90 + i / 4) % 1); return <circle key={i} cx={400 + Math.sin(i + f / 30) * 60} cy={800 - u * 400} r={30 + u * 40} fill="#C8C0B0" opacity={0.12 * (1 - u)} />; })}
    </g>
  );
};
/** bàn gỗ làm việc tiền cảnh: gốc = giữa mép trên, rộng w */
export const BanGo: React.FC<{ x: number; y: number; w?: number; dem?: boolean }> = ({ x, y, w = 900, dem }) => (
  <g strokeLinejoin="round"><path d={`M${x - w / 2} ${y} H${x + w / 2} L${x + w / 2 + 40} ${y + 70} H${x - w / 2 - 40}Z`} fill={dem ? "#4A3020" : "#8A5A32"} stroke={L} strokeWidth={7} /><path d={`M${x - w / 2 - 40} ${y + 70} H${x + w / 2 + 40} V${y + 110} H${x - w / 2 - 40}Z`} fill={dem ? "#3A2214" : "#6A4024"} stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <path key={i} d={`M${x - w / 2 + 40} ${y + 16 + i * 14} H${x + w / 2 - 20}`} stroke={dem ? "#3A2214" : "#7A4A28"} strokeWidth={3} />)}<path d={`M${x - w / 2 - 20} ${y + 110} V${y + 700} M${x + w / 2 + 20} ${y + 110} V${y + 700}`} stroke={L} strokeWidth={28} /></g>
);
/** con dấu cán gỗ của hội (Đắc mang tới làm mẫu): gốc = đáy */
export const ConDau: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-40} y={-20} width={80} height={20} rx={4} fill={DO} stroke={L} strokeWidth={4} /><path d="M-30 -20 L-20 -60 H20 L30 -20Z" fill="#3A2A20" stroke={L} strokeWidth={4} /><rect x={-16} y={-140} width={32} height={84} rx={14} fill="#6A3E22" stroke={L} strokeWidth={4} /><circle cy={-146} r={22} fill="#7A4A2A" stroke={L} strokeWidth={4} /></g>;
/** cốc trà, ấm tích: gốc = đáy cốc */
const CocTra: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-24 0 L-30 -60 H30 L24 0Z" fill="#E8EEF0" stroke={L} strokeWidth={4} opacity={0.9} /><path d="M-26 -40 H26 L24 -4 H-24Z" fill="#C8A040" opacity={0.7} /><path d={`M0 -70 q${Math.sin(f / 12) * 10} -30 0 -60`} stroke="#EEE" strokeWidth={4} fill="none" opacity={0.3} /></g>; };
/** tờ giấy báo nợ (không tên ngân hàng): gốc = tâm */
const GiayNo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-110} y={-150} width={220} height={300} fill="#F6F6F2" stroke={L} strokeWidth={5} /><Chu x={0} y={-104} s={20} c="#1A2A4A" a="middle" b={800}>THÔNG BÁO</Chu><Chu x={0} y={-80} s={16} c="#1A2A4A" a="middle" b={700}>NỢ ĐẾN HẠN</Chu>{vach(5).map((_, i) => <path key={i} d={`M-86 ${-46 + i * 26} H${60 - (i % 2) * 40}`} stroke="#9AA0A8" strokeWidth={5} />)}<Chu x={-86} y={110} s={20} c={DO} b={800}>Máy in: 86.000.000đ</Chu></g>;

const XuongCanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Xuong", variant);
  return (
    <g>
      {/* 2 · xưởng in chạy rầm rập, tờ bằng viền nhũ ra khay, chồng bằng dày trên bàn trước; Huấn đứng nhìn máy */}
      {has("may") && <g><Xuong /><Roi who="huan" x={860} y={1420} s={1.7} e="neutral" mieng="neutral" nhin={-6} t={[760, 1100]} /><BanGo x={420} y={1500} w={820} /><ChongBang x={300} y={1520} s={0.9} n={14} /><ChongBang x={640} y={1520} s={0.7} n={9} /><Oi k={0.4} /></g>}
      {/* 4 · Huấn ngồi ghế nhựa cạnh máy đã tắt, cầm tờ thông báo nợ tiền máy, nhìn xuống */}
      {has("no") && <g><g transform="translate(-220 -330) scale(1.3)"><Xuong chay={false} /></g><Roi who="huan" x={640} y={1660} s={2.5} ngoi e="sad" mieng="sad" mat="xuong" t={[560, 1330]} p={[740, 1330]} /><GiayNo x={650} y={1290} s={0.95} r={-4} /><g transform="translate(130 1560)"><path d="M-60 0 L-50 -80 H50 L60 0Z" fill="#2A6A9A" stroke={L} strokeWidth={5} /></g><Oi k={0.45} /></g>}
      {/* 4b · ông Đắc (com lê xám, ghim hoa sen) đặt tấm bằng mẫu và con dấu tròn lên bàn; Huấn đeo tạp dề đứng bên kia bàn */}
      {has("dat") && <g><Xuong chay={false} /><Roi who="dac" x={300} y={1520} s={2.0} e="happy" mieng="happy" nhin={6} p={[470, 1320]} /><Roi who="huan" x={850} y={1520} s={1.95} e="neutral" mieng="neutral" nhin={-6} /><BanGo x={560} y={1340} w={860} /><TamBang x={600} y={1300} s={0.62} sx={1} r={-3} /><ConDau x={420} y={1330} s={0.9} /><Oi k={0.4} /></g>}
      {/* 4c · Đắc gõ ngón tay lên con dấu, cười nói "Dấu đỏ cậu in luôn vào cho tôi" (cận hai người) */}
      {has("dac") && (() => { const go = Math.max(0, Math.sin(f / 4)) * 14; return <g><g transform="translate(-300 -500) scale(1.5)"><Xuong chay={false} /></g><Roi who="huan" x={900} y={1800} s={2.9} lung /><Roi who="dac" x={400} y={1760} s={3.1} e="happy" mieng="happy" o={noi} nhin={6} p={[600, 1440 + go]} /><BanGo x={540} y={1470} w={1000} /><ConDau x={620} y={1480} s={1.3} /><TamBang x={300} y={1520} s={0.7} r={-4} /><Oi k={0.45} /></g>; })()}
      {/* 6 · Đắc ngồi ghế nhựa uống trà trong xưởng, giơ điện thoại cho Huấn xem trang của hội */}
      {has("tra") && <g><Xuong chay /><Roi who="dac" x={340} y={1600} s={1.9} e="happy" mieng="happy" nhin={6} t={[260, 1290]} p={[480, 1260]} /><g transform="translate(500 1240) rotate(14)"><rect x={-40} y={-74} width={80} height={148} rx={12} fill="#16181E" stroke={L} strokeWidth={4} /><rect x={-34} y={-66} width={68} height={130} rx={6} fill="#F6E8D8" /><rect x={-34} y={-66} width={68} height={22} fill={DO} /><circle cx={-12} cy={-20} r={10} fill={DO} opacity={0.6} /><circle cx={14} cy={10} r={10} fill={DO} opacity={0.6} /></g><Roi who="huan" x={800} y={1520} s={1.95} e="neutral" mieng="neutral" nhin={-6} dau={6} /><CocTra x={200} y={1520} /><g transform="translate(160 1600)"><path d="M-70 0 L-56 -120 H56 L70 0Z" fill="#2A6A9A" stroke={L} strokeWidth={5} /></g><Oi k={0.4} /></g>}
      {/* 6c · Đắc nghiêng người hạ giọng dặn chỗ thân: "Năm mươi triệu một tấm đấy cậu ạ" */}
      {has("ha") && <g><g transform="translate(-200 -400) scale(1.4)"><Xuong chay={false} /></g><Roi who="dac" x={360} y={1860} s={3.3} e="happy" mieng="neutral" o={noi} nhin={7} ng={8} p={[700, 1240]} gp={1} /><Roi who="huan" x={860} y={1880} s={3.0} e="neutral" mieng="neutral" nhin={-5} /><Oi k={0.5} /></g>}
      {/* 6d · đêm, Huấn một mình in, chồng bằng cao dần, một bóng đèn */}
      {has("dem") && <g><Xuong gio="dem" /><Roi who="huan" x={180} y={1400} s={1.55} e="neutral" mieng="neutral" mat="xuong" nhin={6} t={[110, 1180]} p={[260, 1160]} /><BanGo x={560} y={1480} w={900} dem /><ChongBang x={360} y={1500} s={0.8} n={18} /><ChongBang x={760} y={1500} s={0.8} n={22} /><Oi k={0.55} /></g>}
      {/* 13 · gần Tết, cành đào; ông Đắc đếm mấy hộp bằng còn lại trên bàn, xoa tay */}
      {has("tet") && (() => { const xoa = Math.sin(f / 3) * 10; return <g><Xuong gio="tet" chay={false} /><BanGo x={540} y={1430} w={940} /><HopBang x={300} y={1470} s={0.7} /><HopBang x={560} y={1450} s={0.7} mo /><HopBang x={800} y={1470} s={0.7} /><Roi who="dac" x={540} y={1400} s={1.9} e="happy" mieng="happy" mat="cuoi" t={[500 - xoa, 1150]} p={[580 + xoa, 1150]} /><Roi who="huan" x={960} y={1500} s={1.7} e="neutral" mieng="neutral" nhin={-6} /><Oi k={0.4} /></g>; })()}
      {/* 13b · Đắc khoái chí khoe tấm cuối: cận nửa người, tay giơ một ngón */}
      {has("khoe") && <g><g transform="translate(-260 -420) scale(1.45)"><Xuong gio="tet" chay={false} /></g><Roi who="dac" x={540} y={1900} s={3.4} e="happy" mieng="happy" o={noi} nhin={-3} p={[790, 1120]} t={[330, 1500]} /><Oi k={0.45} /></g>}
      {/* 14b · máy in khổ lớn nhả phông bạt đỏ chữ vàng; Huấn kéo đầu bạt */}
      {has("phong") && (() => { const u = len(f, 0, 200, 0.35, 0.8); return <g><Xuong chay={false} may={false} /><g transform="translate(540 1120)"><rect x={-460} y={-180} width={920} height={200} rx={20} fill="#3A4448" stroke={L} strokeWidth={8} /><rect x={-440} y={-140} width={880} height={30} fill="#1A1E22" /><circle cx={380} cy={-80} r={14} fill="#3AE07A" /><path d="M-470 20 V420 M470 20 V420" stroke={L} strokeWidth={24} /></g>
        <g transform="translate(110 1140)"><rect width={860} height={700 * u} fill={DO} stroke={L} strokeWidth={6} /><rect x={14} y={14} width={832} height={Math.max(0, 700 * u - 28)} fill="none" stroke={NHU} strokeWidth={5} /><Chu x={430} y={150} s={58} c={NHU} a="middle" b={900} w={700}>LỄ TRAO BẰNG NGHỆ NHÂN</Chu>{u > 0.55 && <Chu x={430} y={250} s={40} c="#FFF2C0" a="middle" b={800} w={720}>HỘI BẢO TỒN HẦU ĐỒNG BẠCH NGỌC</Chu>}</g>
        <Roi who="huan" x={900} y={1880} s={2.2} e="neutral" mieng="neutral" mat="xuong" nhin={-5} t={[840, 1640]} p={[960, 1640]} /><Oi k={0.4} /></g>; })()}
      {/* 5 · Huấn soi kính lúp vào góc dưới tấm bằng (vừa ra khỏi máy) */}
      {has("kinh") && <g><g transform="translate(-200 -380) scale(1.35)"><Xuong chay /></g><BanGo x={540} y={1300} w={1100} /><TamBang x={440} y={1440} s={1.05} r={-6} so="127" /><Roi who="huan" x={860} y={1900} s={2.7} e="determined" mieng="neutral" nhin={-6} cui={6} t={[600, 1560]} /><KinhLup x={540} y={1530} s={0.8} /><Oi k={0.45} /></g>}
    </g>
  );
};
export const XUONG_BG: Record<string, BgTap> = {
  bangNgheXuong: {
    label: "Xưởng in nhỏ ở thị trấn (tập Bằng nghệ nhân): máy in offset xanh rêu, giá giấy, cửa cuốn ra phố, đèn sợi đốt; người vẽ sẵn",
    variants: { noi: "người chính mở miệng theo giọng cảnh", may: "máy chạy, chồng bằng, Huấn đứng nhìn", no: "Huấn ngồi cầm giấy báo nợ", dat: "ông Đắc đặt bằng mẫu và con dấu", "dac": "Đắc gõ con dấu, nói", kinh: "Huấn soi kính lúp góc bằng", tra: "Đắc uống trà khoe điện thoại", "ha": "Đắc hạ giọng dặn", dem: "đêm Huấn in một mình", tet: "gần Tết Đắc đếm hộp bằng", "khoe": "Đắc khoe tấm cuối", phong: "in phông bạt đỏ" },
    render: (v) => <XuongCanh variant={v} />,
  },
};
