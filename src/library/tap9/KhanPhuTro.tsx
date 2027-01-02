import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, CuaSoTro, DienThoai, Oi, Quang, useHas, vach } from "./KhanPhuChung";
import { L, Roi, useNoi } from "./KhanPhuNguoi";

/* PHÒNG TRỌ SINH VIÊN ở Hà Nội (dựng): phòng hẹp, tường sơn xanh xám lạnh, GIƯỜNG TẦNG khung sắt bên trái (Nhi giường trên, Khương giường dưới),
 * bàn học bên phải dưới cửa sổ nhôm (đèn bàn, sách chồng, laptop gập, cốc, bình nước), dây phơi quần áo ngang trần, quạt đứng, ba lô, dép, nồi mì, thùng mì.
 * Bảng màu: xanh xám lạnh, ánh màn hình điện thoại trắng xanh trên mặt; đèn bàn vàng nhỏ. CẦU THANG trọ: bậc xi măng, đèn tuýp, tường loang, xe máy dưới. */
const TUONG = "#8E9EAE", TUONG_D = "#6E7E8E", SAT = "#3A5A6A", SAN = "#A8A49C";

/** nền phòng trọ: g = dem (đèn phòng tắt, đèn bàn + màn hình) | toi (đèn tuýp sáng) | ngay (nắng cửa sổ) · dtBan: điện thoại trên bàn sáng (tin nhắn) */
const Nen: React.FC<{ g?: "dem" | "toi" | "ngay"; dtBan?: "toi" | "tin" | "sang" }> = ({ g = "toi", dtBan }) => {
  const f = useCurrentFrame(), dem = g === "dem", ngay = g === "ngay";
  const tuong = dem ? "#3A4454" : TUONG, san = dem ? "#4A4A48" : SAN;
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={1760} fill={tuong} />{[[200, 700, 120], [900, 500, 90], [600, 1100, 70]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.5} fill="#000" opacity={0.07} />)}
    {!dem && <rect x={-300} y={-300} width={1680} height={360} fill={ngay ? "#DCE4E8" : "#C8D0D4"} />}
    {/* đèn tuýp trần */}<rect x={300} y={30} width={480} height={22} rx={8} fill={dem ? "#9AA0A8" : "#F8FBFF"} stroke={L} strokeWidth={3} />{!dem && <Quang x={540} y={60} r={700} k={0.4} c="#E8F4FF" />}
    {/* dây phơi áo ngang trần */}<path d="M-100 150 Q540 200 1180 140" stroke="#2A2A2E" strokeWidth={4} fill="none" />{[[120, "#E85A7A"], [260, "#F2F2EE"], [700, "#3A4A7A"], [860, "#8AC8A0"]].map(([x, c], i) => <g key={i} transform={`translate(${x} ${160 + (i % 2) * 10})`}><path d="M-10 0 V-20 H10 V0" stroke="#3A3A3E" strokeWidth={4} fill="none" /><path d="M-50 0 L-60 150 H60 L50 0 L30 10 H-30Z" fill={c as string} stroke={L} strokeWidth={3} /></g>)}
    {/* cửa sổ nhôm trên bàn học */}<CuaSoTro x={640} y={330} w={360} h={400} g={dem ? "dem" : ngay ? "sang" : "toi"} />
    {/* bàn học: sách chồng, đèn bàn, laptop gập, cốc, bình nước, điện thoại */}
    <g><rect x={580} y={1080} width={470} height={26} fill="#7A5A3A" stroke={L} strokeWidth={4} /><path d="M600 1106 V1460 M1030 1106 V1460" stroke="#5A3A20" strokeWidth={14} /><rect x={600} y={1250} width={430} height={16} fill="#6A4A2A" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={610 + i * 4} y={1040 - i * 22} width={120} height={22} fill={["#C84A4A", "#3A6AA8", "#E8C050", "#5AA070"][i]} stroke={L} strokeWidth={2.4} />)}
      <g transform="translate(960 1080)"><path d="M-30 0 H30 L20 -14 H-20Z" fill="#2A2A30" stroke={L} strokeWidth={3} /><path d="M0 -14 L-40 -170" stroke="#2A2A30" strokeWidth={8} /><path d="M-40 -170 L-90 -140 L-30 -110 L-10 -150Z" fill="#E8C050" stroke={L} strokeWidth={3} />{!ngay && <Quang x={-60} y={-110} r={260} k={0.6} c="#FFE090" />}</g>
      <path d="M760 1080 L780 1010 H900 L920 1080Z" fill="#B8BCC4" stroke={L} strokeWidth={3} /><path d="M760 1080 H920" stroke="#8A8E96" strokeWidth={4} />
      <g transform="translate(710 1080)"><rect x={-18} y={-50} width={36} height={50} fill="#F2E8D0" stroke={L} strokeWidth={3} /><path d="M18 -40 q18 10 0 26" stroke={L} strokeWidth={3} fill="none" /></g>
      <g transform="translate(1000 1080)"><rect x={-22} y={-120} width={44} height={120} rx={8} fill="#8AC8E8" opacity={0.8} stroke={L} strokeWidth={3} /><rect x={-14} y={-134} width={28} height={16} fill="#2A6AA8" /></g>
      {dtBan && <DienThoai x={860} y={1070} s={0.42} r={-78} man={dtBan} />}</g>
    {/* giường tầng khung sắt trái */}
    <g>{[40, 520].map((c) => <rect key={c} x={c - 10} y={560} width={20} height={900} fill={SAT} stroke={L} strokeWidth={3} />)}
      {[760, 1300].map((yy, i) => <g key={yy}><rect x={30} y={yy - 20} width={500} height={28} fill={SAT} stroke={L} strokeWidth={3} /><rect x={40} y={yy - 34} width={480} height={18} fill={dem ? "#7A7A80" : "#E8E4DA"} stroke={L} strokeWidth={3} />{i === 0 && <rect x={30} y={yy - 150} width={500} height={10} fill={SAT} />}{i === 0 && vach(9).map((_, k) => <rect key={k} x={60 + k * 52} y={yy - 150} width={8} height={130} fill={SAT} />)}<g transform={`translate(${110} ${yy - 36})`}><path d="M-60 0 Q-66 -30 -40 -34 H50 Q76 -30 70 0Z" fill={dem ? "#9A9AA0" : "#F6F2EA"} stroke={L} strokeWidth={3} /></g><path d={`M300 ${yy - 36} L310 ${yy - 60} H500 L510 ${yy - 36}Z`} fill={i ? "#4A6A9A" : "#8A4A6A"} stroke={L} strokeWidth={3} /></g>)}
      <path d="M560 560 V1460" stroke={SAT} strokeWidth={14} />{vach(7).map((_, i) => <path key={i} d={`M540 ${620 + i * 120} H580`} stroke={SAT} strokeWidth={10} />)}</g>
    {/* sàn gạch hoa xám, dép, thùng mì, ba lô, quạt đứng, nồi */}
    <rect x={-300} y={1440} width={1680} height={1200} fill={san} />{vach(7).map((_, i) => <path key={i} d={`M-300 ${1470 + i * i * 14} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}{vach(6).map((_, i) => <path key={i} d={`M${i * 220 - 100} 1440 L${i * 260 - 300} 2300`} stroke="#000" strokeOpacity={0.07} strokeWidth={4} />)}
    <g transform="translate(1060 1500)"><rect x={-90} y={-130} width={180} height={130} fill="#E8B050" stroke={L} strokeWidth={4} /><Chu x={0} y={-56} s={30} c="#B8241E" a="middle" b={900}>MÌ TÔM</Chu><path d="M-70 -30 H70" stroke="#B8241E" strokeWidth={3} /></g>
    <g transform="translate(140 1560)"><path d="M-60 0 Q-70 -120 -40 -170 H40 Q70 -120 60 0Z" fill="#3A4A6A" stroke={L} strokeWidth={4} /><path d="M-30 -170 Q0 -200 30 -170" stroke={L} strokeWidth={6} fill="none" /><rect x={-36} y={-100} width={72} height={50} rx={8} fill="#2A3A5A" stroke={L} strokeWidth={3} /></g>
    <g transform="translate(1180 1480)"><path d="M0 0 V-320" stroke="#8A8A90" strokeWidth={10} /><circle cy={-400} r={110} fill="none" stroke="#8A8A90" strokeWidth={10} />{[0, 60, 120].map((r) => <ellipse key={r} rx={14} ry={90} fill="#5A6A8A" opacity={0.7} transform={`translate(0 -400) rotate(${r + f * 10})`} />)}<ellipse cy={0} rx={70} ry={14} fill="#6A6A70" stroke={L} strokeWidth={3} /></g>
    <g transform="translate(420 1540)">{[0, 50].map((c) => <path key={c} d={`M${c} 0 Q${c - 14} -34 ${c + 4} -70 Q${c + 22} -34 ${c} 0Z`} fill="#E85A7A" stroke={L} strokeWidth={3} />)}</g>
    {dem && <rect x={-300} y={-300} width={1680} height={2600} fill="#060A18" opacity={0.42} />}
  </g>;
};
/** bát mì tôm bốc khói: gốc = đáy bát */
const BatMi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-50 0 Q-60 -50 -40 -60 H40 Q60 -50 50 0Z" fill="#F2EEE4" stroke={L} strokeWidth={3} /><ellipse cy={-60} rx={44} ry={12} fill="#E8B850" stroke={L} strokeWidth={3} /><path d="M-20 -64 q10 -8 20 0 q10 8 20 0" stroke="#D89030" strokeWidth={3} fill="none" /><path d="M10 -70 L40 -130" stroke="#8A6A3A" strokeWidth={4} /><path d="M18 -70 L48 -128" stroke="#8A6A3A" strokeWidth={4} />{[0, 1].map((i) => <path key={i} d={`M${-10 + i * 20} -70 q${Math.sin(f / 10 + i) * 10} -30 0 -70`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.35} />)}</g>; };
/** cầu thang trọ: bậc xi măng chéo, lan can sắt, đèn tuýp, tường loang, góc dưới xe máy; Nhi ngồi co trên bậc */
const CauThang: React.FC<{ nhiNoi?: number }> = () => (
  <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={2600} fill="#8A8E8C" />{[[300, 600, 160], [800, 1200, 120], [200, 1500, 90]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#5A6A62" opacity={0.25} />)}
    <rect x={200} y={30} width={420} height={20} rx={6} fill="#F4FAFF" stroke={L} strokeWidth={3} /><Quang x={410} y={60} r={600} k={0.45} c="#E0F0FF" />
    {vach(9).map((_, i) => <g key={i}><path d={`M${-300 + i * 150} ${1900 - i * 150} H${-100 + i * 150} V${1750 - i * 150} H${-300 + i * 150}Z`} fill="#A8ACA8" stroke={L} strokeWidth={4} /><path d={`M${-300 + i * 150} ${1750 - i * 150} H${-100 + i * 150}`} stroke="#C8CCC8" strokeWidth={6} /></g>)}
    <path d="M-300 1700 L1050 350" stroke="#3A3A40" strokeWidth={14} /><path d="M-300 1700 L1050 350" stroke="#5A5A62" strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M${-200 + i * 160} ${1600 - i * 160} V${1840 - i * 150}`} stroke="#3A3A40" strokeWidth={10} />)}
    <g transform="translate(900 1900)"><ellipse rx={300} ry={30} fill="#000" opacity={0.2} /><path d="M-240 -40 Q-200 -200 -60 -200 L80 -220 Q200 -200 240 -60Z" fill="#B8242A" stroke={L} strokeWidth={5} /><circle cx={-200} cy={-40} r={70} fill="#1E1E22" stroke={L} strokeWidth={5} /><circle cx={200} cy={-40} r={70} fill="#1E1E22" stroke={L} strokeWidth={5} /><path d="M-60 -200 L-100 -300 L-10 -300" stroke={L} strokeWidth={8} fill="none" /></g>
  </g>
);

const TroBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), noi = useNoi("Tro", variant);
  return (
    <g>
      {/* 4b · tối: Nhi nằm giường trên lướt điện thoại, ánh màn hình hắt mặt; Khương ngồi giường dưới ăn mì */}
      {has("luot") && <g><Nen g="toi" />
        <Roi who="nhi" x={470} y={740} s={1.2} ng={-90} e="neutral" mieng="neutral" mat="mo" nhin={-3} t={[150, 560]} p={[200, 540]} gt={-1} gp={1} /><DienThoai x={170} y={540} s={0.4} r={60} man="sang" /><Quang x={170} y={560} r={200} k={0.5} c="#CFE0FF" />
        <Roi who="khuong" x={260} y={1268} s={1.2} ngoi e="happy" mieng="neutral" mat="mo" nhin={5} t={[300, 1120]} p={[360, 1130]} gt={-1} gp={1} /><BatMi x={330} y={1150} s={0.7} /><Roi who="khuong" x={260} y={1268} s={1.2} ngoi chiTay t={[300, 1120]} p={[360, 1130]} gt={-1} gp={1} />
        <Oi k={0.45} /></g>}
      {/* 4c · cận Nhi nằm sấp giường trên, cằm tựa tay, điện thoại trước mặt, nhìn xuống nói với Khương */}
      {has("nhiNoi") && <g><g transform="translate(-100 -300) scale(1.5)"><Nen g="toi" /></g>
        <Roi who="nhi" x={760} y={2200} s={3} e="happy" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={-8} dau={-8} cui={10} t={[520, 1820]} p={[760, 1840]} /><DienThoai x={520} y={1760} s={0.9} r={-70} man="sang" /><Roi who="nhi" x={760} y={2200} s={3} chiTay t={[520, 1820]} p={[760, 1840]} /><Quang x={560} y={1760} r={420} k={0.5} c="#CFE0FF" />
        <Oi k={0.5} /></g>}
      {/* 4d · cận Khương giường dưới, bát mì trên tay, ngẩng lên nói */}
      {has("khuongNoi") && <g><g transform="translate(-200 -1100) scale(1.9)"><Nen g="toi" /></g>
        <Roi who="khuong" x={520} y={2460} s={3.4} e="happy" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={2} dau={-6} t={[340, 1880]} p={[700, 1900]} /><BatMi x={540} y={1960} s={1.6} /><Roi who="khuong" x={520} y={2460} s={3.4} chiTay t={[340, 1880]} p={[700, 1900]} />
        <Oi k={0.5} /></g>}
      {/* 7c · Nhi ngồi bàn học cúi đọc bình luận, màn hình hắt mặt; đèn bàn */}
      {has("doc") && !has("doc2") && <g><Nen g="dem" />
        <Roi who="nhi" x={800} y={1480} s={1.55} e="sad" mieng="sad" mat="mo" o={has("noi") ? noi : 0} nhin={2} cui={14} dau={12} flip t={[760, 1180]} p={[860, 1170]} /><DienThoai x={810} y={1140} s={0.5} r={-20} man="sang" /><Roi who="nhi" x={800} y={1480} s={1.55} chiTay flip t={[760, 1180]} p={[860, 1170]} /><Quang x={810} y={1200} r={360} k={0.6} c="#CFE0FF" />
        <Roi who="khuong" x={260} y={1268} s={1.2} ngoi e="neutral" mieng="neutral" mat="mo" nhin={8} t={[300, 1120]} p={[360, 1150]} gt={-1} gp={1} />
        <Oi k={0.5} /></g>}
      {/* 7d · cận Nhi đọc, giọng nhỏ dần: mặt tái ánh màn hình, mắt ướt */}
      {has("doc2") && <g><g transform="translate(-500 -900) scale(2)"><Nen g="dem" /></g>
        <Roi who="nhi" x={600} y={2400} s={3.4} e="sad" mieng="sad" mat="mo" o={has("noi") ? noi : 0} nhin={0} cui={16} dau={10} tham t={[380, 1980]} p={[780, 1960]} nuocMat /><DienThoai x={580} y={1900} s={1} r={-16} man="sang" /><Roi who="nhi" x={600} y={2400} s={3.4} chiTay t={[380, 1980]} p={[780, 1960]} /><Quang x={580} y={1960} r={600} k={0.55} c="#CFE0FF" />
        <Oi k={0.5} /></g>}
      {/* 7e · Khương ở giường dưới nói lên "Xóa thì họ chửi là mày sợ": cận nghiêng */}
      {has("khuongBan") && <g><g transform="translate(-100 -900) scale(1.8)"><Nen g="dem" /></g>
        <Roi who="khuong" x={420} y={2440} s={3.3} e="determined" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={8} dau={6} t={[300, 2100]} p={[600, 2160]} />
        <Oi k={0.5} /></g>}
      {/* 8 · Nhi nằm úp mặt xuống gối giường trên, điện thoại úp bên cạnh; cửa sổ tối */}
      {has("up") && !has("upGan") && <g><Nen g="dem" />
        <Roi who="nhi" x={470} y={740} s={1.2} ng={-90} lung e="neutral" khongT khongP /><path d="M120 700 Q130 640 200 636 L470 640 Q500 680 500 740Z" fill="#4A4A6A" stroke={L} strokeWidth={4} /><DienThoai x={150} y={700} s={0.36} r={80} man="toi" />
        <Oi k={0.55} /></g>}
      {/* 8b · cận điện thoại úp trên gối, bên cạnh là tóc nâu xõa; mọi thông báo tắt */}
      {has("upGan") && <g><g transform="translate(-200 -900) scale(2.2)"><Nen g="dem" /></g>
        <path d="M-300 1500 Q200 1200 700 1400 Q1100 1600 1380 1500 V2300 H-300Z" fill="#4A4A6A" stroke={L} strokeWidth={5} /><path d="M-100 1600 Q300 1500 700 1620" stroke="#5A5A7A" strokeWidth={6} fill="none" />
        <path d="M900 1300 Q1000 1500 960 1800 Q1100 1700 1200 1500 Q1300 1300 1100 1200Z" fill="#7A4A2A" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M${960 + i * 40} ${1300 + i * 20} Q${1000 + i * 30} ${1500} ${980 + i * 20} ${1760}`} stroke="#5A3A20" strokeWidth={3} fill="none" />)}
        <DienThoai x={440} y={1560} s={1.3} r={84} man="toi" />
        <Oi k={0.55} /></g>}
      {/* 10c · cầu thang trọ: Nhi ngồi co trên bậc, điện thoại áp tai, đầu cúi */}
      {has("thang") && <g><CauThang />
        <Roi who="nhi" x={400} y={1380} s={1.6} ngoi e="sad" mieng="sad" mat="xuong" nhin={4} cui={12} dau={10} t={[300, 1180]} p={[508, 1066]} gp={1} /><DienThoai x={528} y={1026} s={0.36} r={-18} man="goi" />
        <Oi k={0.5} /></g>}
      {/* 17d · Nhi ngồi giường dưới cạnh cửa sổ gọi điện về cho bà, cười nhẹ, mắt ướt */}
      {has("goi") && <g><Nen g="toi" />
        <Roi who="nhi" x={300} y={1268} s={1.3} ngoi e="happy" mieng="happy" mat="mo" nhin={6} dau={6} t={[300, 1060]} p={[400, 1000]} gp={1} nuocMat /><DienThoai x={390} y={990} s={0.36} r={-26} man="goi" />
        <Roi who="khuong" x={820} y={1480} s={1.4} lung flip />
        <Oi k={0.45} /></g>}
      {/* 18 · đêm tháng Chạp: phòng tối, điện thoại trên bàn sáng lên "Mẹ: Về ngay. Bà."; Nhi ngồi bật dậy giường dưới */}
      {has("dem") && <g><Nen g="dem" dtBan="tin" />
        <Quang x={860} y={1060} r={420} k={0.6} c="#8A9AD8" />
        <Roi who="nhi" x={300} y={1268} s={1.3} ngoi e="surprised" mieng="neutral" mat="to" nhin={9} dau={6} t={[380, 1120]} p={[400, 1180]} />
        <Oi k={0.6} /></g>}
      {/* 27c · một năm sau, ban ngày: Nhi tóc đen ngồi bàn học, điện thoại trong tay, mỉm cười nhẹ */}
      {has("cuoi") && <g><Nen g="ngay" />
        <Roi who="nhi20" x={800} y={1480} s={1.55} e="happy" mieng="happy" mat="mo" nhin={2} cui={8} dau={8} flip t={[760, 1190]} p={[860, 1180]} them={{ shirt: "#F2EEE4", tap: "" }} /><DienThoai x={810} y={1150} s={0.5} r={-20} man="clip" /><Roi who="nhi20" x={800} y={1480} s={1.55} chiTay flip t={[760, 1190]} p={[860, 1180]} them={{ shirt: "#F2EEE4", tap: "" }} />
        <Oi k={0.35} /></g>}
    </g>
  );
};

export const TRO_BG: Record<string, BgTap> = {
  khanPhuTro: {
    label: "Phòng trọ sinh viên Hà Nội (dựng): giường tầng khung sắt trái (giường trên y≈740, dưới y≈1268), bàn học dưới cửa sổ nhôm phải, dây phơi, thùng mì; cầu thang trọ",
    variants: { luot: "Nhi giường trên lướt điện thoại, Khương ăn mì", nhiNoi: "cận Nhi nằm sấp nói", khuongNoi: "cận Khương bát mì nói", doc: "Nhi bàn học cúi đọc bình luận", doc2: "cận Nhi đọc, mắt ướt", khuongBan: "cận Khương giường dưới nói", up: "Nhi úp mặt xuống gối", upGan: "cận điện thoại úp trên gối", thang: "Nhi co ở cầu thang nghe điện thoại", goi: "Nhi gọi về cho bà, cười", dem: "đêm, điện thoại sáng tin mẹ", cuoi: "một năm sau Nhi tóc đen ở bàn học", noi: "người chính mở miệng theo giọng" },
    render: (v) => <TroBg variant={v} />,
  },
};
