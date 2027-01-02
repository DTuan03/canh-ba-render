import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chieu, Chu, DaiToi, DemNguoc, DenCA, Nen1, NuiCB, Oi, PhongBi, Quang, ThungBanh, Troi, useHas, XeKhach, XeTruoc } from "./XungTuoiChung";
import { KH, KhanPhu, L, LAM, Roi, useNoi, vach } from "./XungTuoiNguoi";

/* ĐIỆN ÔNG ĐẨU (dựng) bên quốc lộ 3: nhà ba gian mái ngói đỏ thấp, tường vôi vàng, ba cửa gỗ mở, hiên gạch, sân gạch rộng đủ một xe khách đỗ, cây đại,
 * núi đá xa. TRONG: ban Ông Hoàng Bảy giản dị (ban gỗ son, khám nhỏ, tranh Ông áo lam không rõ mặt, đèn dầu, nến), chiếu hoa giữa gian, cung văn bên chiếu,
 * hai hầu dâng áo xanh ngồi hai bên thanh đồng. Bảng màu: vàng vôi, đỏ son, gỗ nâu, ánh đèn dầu cam; áo lam là điểm nhấn. */
const VOI = "#E2C47A", VOI_D = "#C8A85E", SON = "#A8281E", GO = "#5A3420";

/** đàn nguyệt: gốc = tâm bầu */
const DanNguyet: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><circle r={60} fill="#B8742E" stroke={L} strokeWidth={5} /><circle r={14} fill="#3A2210" /><rect x={-10} y={-260} width={20} height={210} fill="#6A3A1A" stroke={L} strokeWidth={4} /><path d="M-4 -250 V40 M4 -250 V40" stroke="#E8E2D2" strokeWidth={1.6} /></g>;
/** ban Ông Hoàng Bảy: gốc = giữa mép trước mặt ban, rộng ~900·s */
const BanOng: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-460} y={-900} width={920} height={900} fill="#8A1E16" stroke={L} strokeWidth={6} />{vach(9).map((_, i) => <path key={i} d={`M${-440 + i * 110} -880 V-20`} stroke="#6A1410" strokeWidth={6} />)}
    {/* khám nhỏ, tranh Ông áo lam khăn xếp lam (mặt nhỏ, không rõ nét) */}
    <g transform="translate(0 -380)"><path d="M-200 0 V-420 Q0 -500 200 -420 V0Z" fill={GO} stroke={L} strokeWidth={6} /><rect x={-150} y={-400} width={300} height={380} fill="#C83A2A" stroke="#E8C24A" strokeWidth={6} /><ellipse cx={0} cy={-260} rx={100} ry={110} fill="#F2C860" opacity={0.3} />
      <path d="M-100 -30 Q-104 -150 -56 -180 Q0 -206 56 -180 Q104 -150 100 -30Z" fill={LAM} stroke={L} strokeWidth={3} /><path d="M-56 -180 Q0 -140 56 -180" stroke="#E8C85A" strokeWidth={4} fill="none" /><path d="M-30 -60 Q-10 -110 20 -100 Q40 -90 30 -130" stroke="#E8C85A" strokeWidth={4} fill="none" /><circle cx={0} cy={-222} r={34} fill="#E2B892" stroke={L} strokeWidth={2.4} /><path d="M-38 -236 Q-36 -276 0 -278 Q36 -276 38 -236 Q0 -252 -38 -236Z" fill={LAM} stroke={L} strokeWidth={2.4} /><path d="M-36 -248 Q0 -262 36 -248" stroke="#1C3C70" strokeWidth={2.4} fill="none" /></g>
    <path d="M-500 -60 H500 L480 0 H-480Z" fill={SON} stroke={L} strokeWidth={6} /><rect x={-500} y={-110} width={1000} height={50} fill="#C8A040" stroke={L} strokeWidth={5} />
    <g transform="translate(0 -110)"><path d="M-60 0 Q-66 -70 0 -72 Q66 -70 60 0Z" fill="#B8862E" stroke={L} strokeWidth={4} />{[-16, 0, 16].map((c, i) => <g key={c}><path d={`M${c} -72 V-150`} stroke="#B8282A" strokeWidth={4} /><circle cx={c} cy={-152} r={4} fill="#FF6A3A" /><path d={`M${c} -156 q${Math.sin(f / 14 + i) * 16} -50 ${Math.sin(f / 20 + i) * 8} -110`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} /></g>)}</g>
    {[-380, 380].map((c) => <g key={c} transform={`translate(${c} -110)`}><path d="M-50 0 L-40 -20 H40 L50 0Z" fill="#C8A040" stroke={L} strokeWidth={3} />{vach(5).map((_, k) => <circle key={k} cx={-24 + (k % 3) * 24} cy={-38 - Math.floor(k / 3) * 28} r={17} fill={["#E8A020", "#5AA040", "#F2D23A", "#E04A2A", "#F4F0E0"][k]} stroke={L} strokeWidth={2.4} />)}</g>)}
    {[-220, 220].map((c) => <Nen1 key={c} x={c} y={-110} s={0.9} />)}
    <Quang x={0} y={-500} r={700} k={0.35} c="#FFB050" />
  </g>;
};
/** GIAN ĐIỆN nhìn thẳng ban, chiếu hoa giữa; cuaPhai: cửa ra sân bên phải (thấy đuôi xe) */
const Gian: React.FC<{ toi?: boolean; cuaPhai?: boolean }> = ({ toi, cuaPhai }) => <g strokeLinejoin="round">
  <rect x={-300} y={-300} width={1680} height={1700} fill={toi ? "#5A4A30" : VOI} />{[-200, 1280].map((c) => <rect key={c} x={c - 30} y={-300} width={60} height={1500} fill={GO} stroke={L} strokeWidth={5} />)}
  <path d="M-300 -60 H1380" stroke={GO} strokeWidth={40} />
  <BanOng x={540} y={1150} s={0.82} />
  {cuaPhai && <g><rect x={1010} y={260} width={370} height={900} fill="#C07050" stroke={L} strokeWidth={6} /><Troi g="toi" y={900} /></g>}
  <path d="M-300 1150 H1380 V2300 H-300Z" fill="#9A5A3A" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1180 + i * i * 10} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
  <Chieu q={[[220, 1190], [860, 1190], [1100, 1720], [-20, 1720]]} n={16} v="#2E5C9E" c="#D84A3A" />
  <Quang x={540} y={900} r={900} k={0.25} c="#FF9A3A" />
</g>;
/** ĐIỆN NHÌN TỪ SÂN: mái ngói đỏ, tường vôi, ba cửa mở sáng đèn, hiên; x0 = mép trái điện, s = cỡ; g = giờ */
const Ngoai: React.FC<{ x0?: number; y0?: number; s?: number; g?: "chieu" | "toi" | "dem" }> = ({ x0 = 0, y0 = 0, s = 1, g = "toi" }) => {
  const dem = g === "dem";
  return <g transform={`translate(${x0} ${y0}) scale(${s})`} strokeLinejoin="round">
    <rect x={0} y={400} width={1000} height={560} fill={dem ? "#6A5838" : VOI} stroke={L} strokeWidth={6} />
    <path d="M-80 420 Q500 380 1080 420 L960 220 Q500 190 40 220Z" fill="#9A3A28" stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M${60 + i * 66} 224 L${-40 + i * 80} 410`} stroke="#6A2418" strokeWidth={5} />)}<path d="M-80 420 Q-110 400 -120 370 M1080 420 Q1110 400 1120 370" stroke="#6A2418" strokeWidth={12} fill="none" />
    {[120, 400, 680].map((c) => <g key={c}><rect x={c} y={560} width={200} height={400} fill="#FFC870" stroke={L} strokeWidth={5} /><Quang x={c + 100} y={760} r={260} k={0.5} c="#FFB050" /><rect x={c} y={560} width={200} height={400} fill="none" stroke={GO} strokeWidth={14} /></g>)}
    <rect x={-40} y={960} width={1080} height={50} fill="#A8A49C" stroke={L} strokeWidth={5} />
  </g>;
};
/** nền sân: trời, núi, sân gạch */
const San: React.FC<{ g?: "chieu" | "toi" | "dem"; y?: number }> = ({ g = "toi", y = 1000 }) => <g><Troi g={g} y={y} mx={900} my={500} /><NuiCB y={y - 80} toi={g === "dem"} /><rect x={-300} y={y - 40} width={1680} height={1400} fill={g === "dem" ? "#3A2A26" : "#A8604A"} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${y + i * i * 9} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}</g>;
/** vali kéo: gốc = đáy */
const Vali: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#3A4A6A" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-50} y={-150} width={100} height={150} rx={12} fill={c} stroke={L} strokeWidth={4} /><path d="M-20 -150 V-210 H20 V-150" stroke="#2A2A2E" strokeWidth={6} fill="none" />{[-25, 25].map((k) => <circle key={k} cx={k} cy={2} r={8} fill="#1A1A1E" />)}</g>;
/** hàng khách đứng xem (y, s), nhìn về hướng nhin; lung: quay lưng */
const Khach: React.FC<{ d: [number, number, number][]; nhin?: number; lung?: boolean; e?: "neutral" | "surprised" | "sad"; vali?: boolean }> = ({ d, nhin = 0, lung, e = "neutral", vali }) => <g>{d.map(([x, y, s], i) => <g key={i}>{vali && i % 2 === 0 && <Vali x={x + 60 * s} y={y} s={s * 0.9} c={["#3A4A6A", "#8A3A3A", "#2A2A30"][i % 3]} />}<Roi who={KH[i % KH.length]} x={x} y={y} s={s} lung={lung} e={e} mieng="neutral" mat={e === "surprised" ? "to" : "mo"} nhin={nhin} /></g>)}</g>;

const DienBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Dien", variant);
  /** khung canh hầu nhìn thẳng ban: thanh đồng (who) quỳ giữa chiếu, hầu dâng hai bên, cung văn phải */
  const Hau = ({ who, khan, cui = 0, mat = "xuong" as const, sT = 1.55, yT = 1440, o = 0, nhin = 0, t, p, chi }: { who: string; khan?: boolean; cui?: number; mat?: "xuong" | "mo" | "nham"; sT?: number; yT?: number; o?: number; nhin?: number; t?: [number, number]; p?: [number, number]; chi?: boolean }) => <g>
    <Gian />
    <Roi who="hau1" x={250} y={1400} s={1.15} quy e="neutral" mieng="neutral" mat="xuong" nhin={5} />
    <Roi who="hau2" x={830} y={1400} s={1.15} quy e="neutral" mieng="neutral" mat="xuong" nhin={-5} />
    <Roi who="cv" x={1010} y={1460} s={1.2} quy e="neutral" mieng="neutral" nhin={-5} /><DanNguyet x={980} y={1370} s={0.55} r={-30} />
    <Roi who={who} x={540} y={yT} s={sT} quy e="neutral" mat={mat} mieng="neutral" o={o} cui={cui} nhin={nhin} t={t} p={p} />
    {khan && <KhanPhu x={540} y={yT} s={sT} quy />}
    {chi && null}
  </g>;
  return (
    <g>
      {/* 1 + bìa · trong điện, sau lưng ông đồng: giá Ông Hoàng Bảy (áo lam, khăn xếp lam) ngồi thẳng trên chiếu, giơ tay chỉ qua cửa ra đuôi chiếc xe khách ngoài sân; khách kéo vali đứng nhìn vào */}
      {(has("mo") || has("bia")) && (() => { const b = has("bia"), dy = b ? -380 : 0; return <g>
        <g transform={`translate(0 ${dy})`}>
          <San g="toi" y={1420} />
          <Ngoai x0={-430} y0={300} s={1.12} />
          {/* gian giữa nhìn qua cửa: chiếu, đèn nến; ông đồng ngồi trên chiếu, giơ tay chỉ ra đuôi xe */}
          <rect x={20} y={927} width={224} height={448} fill="#E8A860" /><path d="M20 1260 H244 V1375 H20Z" fill="#C84A3A" /><path d="M30 1300 H234" stroke="#2E5C9E" strokeWidth={8} />
          <Roi who="dauLam" x={130} y={1350} s={0.9} quy e="neutral" mat="mo" mieng="neutral" nhin={6} p={[330, 1200]} gp={1} dai={50} />
          <rect x={20} y={927} width={224} height={448} fill="none" stroke="#5A3420" strokeWidth={16} />
          <XeKhach x={1560} y={1640} s={1.05} flip />
          <Quang x={700} y={1300} r={260} k={0.25} c="#FF3A2A" />
          {[[300, 1900, "k1", 1.5], [520, 1960, "k4", 1.6], [760, 1920, "k8", 1.55], [140, 2120, "k7", 1.9]].map(([x, y, w, sz], i) => <g key={i}><Roi who={w as string} x={x as number} y={y as number} s={sz as number} lung nhin={-4} />{i % 2 === 0 && <Vali x={(x as number) + 110} y={y as number} s={1.2} c={["#8A3A3A", "#2A2A30"][i % 2]} />}</g>)}
        </g>
        {b && <DaiToi y={1060} h={900} k={0.55} />}<Oi k={0.45} /></g>; })()}
      {/* 2c · chập tối, nhìn từ quốc lộ: điện nhỏ mái ngói sáng đèn, xe khách đỗ ngoài sân, núi đá */}
      {has("xa") && <g><San g="toi" y={1200} /><Ngoai x0={40} y0={240} s={0.62} /><path d="M-300 1500 L1380 1440 V1700 L-300 1800Z" fill="#4A4A50" /><path d="M-300 1640 L1380 1570" stroke="#E8E2C8" strokeWidth={8} strokeDasharray="50 40" /><XeKhach x={760} y={1260} s={0.42} flip /><Khach d={[[180, 1250, 0.4], [260, 1255, 0.42], [340, 1250, 0.4]]} lung /><Oi k={0.5} /></g>}
      {/* 16 · rằm, chiều muộn: sân điện, xe khách đỗ, khách chuyến xuôi đứng quanh sân với vali; thẻ đếm ngược */}
      {has("san") && <g><San g="chieu" y={1100} /><Ngoai x0={-80} y0={0} s={0.9} g="chieu" />
        <XeKhach x={1060} y={1500} s={0.6} />
        <Khach d={[[120, 1640, 1.05], [300, 1700, 1.1], [520, 1660, 1.05], [720, 1720, 1.15], [920, 1700, 1.1]]} vali nhin={-3} />
        <DemNguoc ngay="RẰM THÁNG GIÊNG" con="TỐI NAY CHẠY" do_ />
        <Oi k={0.35} /></g>}
      {/* 16b · trong điện nhìn chéo: ông Sĩ, Kình quỳ đầu chiếu (lưng), thầy Ẩn ngồi bên, anh Hựu bê mâm đứng cuối chiếu (tiền cảnh phải), khách ở cửa */}
      {has("trong") && <g><Gian />
        <Roi who="dau" x={540} y={1430} s={1.4} quy e="neutral" mieng="neutral" mat="xuong" />
        <Roi who="si" x={430} y={1640} s={1.45} quy lung /><Roi who="kinh" x={660} y={1650} s={1.4} quy lung />
        <Roi who="an" x={150} y={1560} s={1.35} quy e="neutral" mieng="neutral" mat="mo" nhin={5} />
        <Roi who="huu" x={880} y={2120} s={2.1} e="sad" mieng="sad" mat="xuong" nhin={-3} t={[780, 1700]} p={[960, 1700]} />
        <g transform="translate(870 1700) scale(0.8)"><ellipse rx={200} ry={34} fill="#C8A040" stroke={L} strokeWidth={5} /><path d="M-180 -10 Q-190 -200 0 -230 Q190 -200 180 -10" fill="#E8F4FF" opacity={0.25} stroke="#FFF" strokeOpacity={0.7} strokeWidth={4} /><rect x={-120} y={-170} width={80} height={150} fill="#D8302A" stroke={L} strokeWidth={3} />{vach(4).map((_, i) => <circle key={i} cx={-10 + (i % 2) * 50} cy={-40 - Math.floor(i / 2) * 44} r={26} fill={["#E8A020", "#5AA040"][i % 2]} stroke={L} strokeWidth={3} />)}</g>
        <Roi who="huu" x={880} y={2120} s={2.1} chiTay t={[780, 1700]} p={[960, 1700]} />
        <Oi k={0.4} /></g>}
      {/* 17 · ông Đẩu trùm khăn phủ diện đỏ ngồi trước ban, áo cánh trắng; cung văn gảy đàn nguyệt, hầu dâng hai bên */}
      {has("khan") && <g><Hau who="dau" khan /><Oi k={0.4} /></g>}
      {/* 17b · khăn nhấc ra: giá Ông Hoàng Bảy áo lam thêu rồng, khăn xếp lam, nét hiền nghiêm */}
      {has("ao") && <g><g transform="translate(-540 -1000) scale(2)"><Gian /></g>
        <Roi who="hau1" x={130} y={1980} s={1.9} quy e="neutral" mieng="neutral" mat="xuong" nhin={5} t={[200, 1480 - Math.max(0, 40 - f) * 6]} />
        <Roi who="dauLam" x={560} y={2050} s={3.1} quy e="neutral" mat="xuong" mieng="neutral" />
        <Oi k={0.45} /></g>}
      {/* 18 · từ sân nhìn vào: giá Ông đứng ở cửa điện nhìn chiếc xe, khách ngoài sân dạt ra hai bên; thân xe ở tiền cảnh trái */}
      {has("cua") && <g><San g="toi" y={1300} /><Ngoai x0={-200} y0={-80} s={1.4} />
        <Roi who="dauLam" x={540} y={1300} s={1.25} e="neutral" mieng="neutral" mat="mo" nhin={-3} />
        <Khach d={[[120, 1560, 1.15], [270, 1640, 1.2], [820, 1640, 1.2], [960, 1560, 1.15]]} vali nhin={0} lung />
        <g transform="translate(-200 0)"><XeKhach x={-500} y={2000} s={1.1} /></g>
        <Oi k={0.45} /></g>}
      {/* 18b · cận giá Ông (áo lam, khăn xếp lam) ở cửa điện hỏi, nét hiền nghiêm */}
      {has("hoi") && <g><g transform="translate(-300 -700) scale(1.6)"><San g="toi" y={1300} /><Ngoai x0={-200} y0={-80} s={1.4} /></g>
        <Roi who="dauLam" x={540} y={2300} s={3.4} e="neutral" mat="mo" mieng="neutral" o={has("noi") ? noi : 0} nhin={-2} />
        <Oi k={0.5} /></g>}
      {/* 18c · từ đầu chiếu nhìn về cuối: cả chiếu ngoái lại (lưng), anh Hựu ôm mâm ở cuối chiếu ngẩng lên */}
      {has("ngoai") && <g><rect x={-300} y={-300} width={1680} height={1700} fill={VOI} /><rect x={340} y={380} width={400} height={900} fill="#C07050" stroke={GO} strokeWidth={30} /><rect x={-300} y={1250} width={1680} height={1100} fill="#9A5A3A" /><Chieu q={[[200, 1300], [880, 1300], [1180, 2300], [-100, 2300]]} n={14} v="#2E5C9E" c="#D84A3A" />
        <Roi who="huu" x={540} y={1440} s={1.45} e="surprised" mieng="neutral" mat="to" nhin={0} dau={-6} t={[460, 1150]} p={[620, 1150]} />
        <g transform="translate(540 1160) scale(0.55)"><ellipse rx={200} ry={34} fill="#C8A040" stroke={L} strokeWidth={5} /><path d="M-180 -10 Q-190 -200 0 -230 Q190 -200 180 -10" fill="#E8F4FF" opacity={0.25} stroke="#FFF" strokeOpacity={0.7} strokeWidth={4} /></g>
        <Roi who="huu" x={540} y={1440} s={1.45} chiTay t={[460, 1150]} p={[620, 1150]} />
        <Roi who="si" x={280} y={1760} s={1.7} quy lung dau={-8} /><Roi who="kinh" x={800} y={1780} s={1.7} quy lung dau={8} /><Roi who="an" x={60} y={1900} s={1.8} quy lung /><Roi who="k3" x={1020} y={1920} s={1.8} quy lung />
        <Oi k={0.45} /></g>}
      {/* 18d · cận giá Ông nghiêng nhìn về cuối chiếu, nói với anh Hựu */}
      {has("con") && <g><g transform="translate(-200 -900) scale(1.8)"><Gian /></g>
        <Roi who="dauLam" x={460} y={2300} s={3.3} e="sad" mat="mo" mieng="neutral" o={has("noi") ? noi : 0} nhin={7} dau={5} />
        <Oi k={0.5} /></g>}
      {/* 19 · điềm 2: giá Ông đứng cửa điện giơ tay chỉ ra đuôi xe ngoài sân, khách ngoái nhìn theo tay */}
      {has("chi") && <g><San g="toi" y={1250} />
        <Ngoai x0={-760} y0={40} s={1.3} />
        <XeKhach x={1300} y={1640} s={0.8} />
        <Roi who="dauLam" x={240} y={1560} s={1.6} e="neutral" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={6} p={[600, 1220]} gp={1} dai={66} />
        <Khach d={[[520, 1700, 1.15], [700, 1760, 1.2], [880, 1700, 1.1]]} lung nhin={4} vali />
        <Oi k={0.45} /></g>}
      {/* 19b · thăng: ông Đẩu gục xuống chiếu, hầu dâng đỡ vai */}
      {has("thang") && <g><Gian />
        <Roi who="hau1" x={360} y={1500} s={1.4} quy e="surprised" mieng="neutral" mat="to" nhin={5} p={[470, 1290]} />
        <Roi who="dauLam" x={560} y={1560} s={1.6} quy e="sad" mat="nham" mieng="neutral" cui={30} dau={14} ng={10} />
        <Roi who="hau2" x={780} y={1500} s={1.4} quy e="surprised" mieng="neutral" mat="to" nhin={-5} t={[650, 1300]} />
        <Roi who="cv" x={1010} y={1500} s={1.2} quy e="neutral" mieng="neutral" nhin={-5} />
        <Oi k={0.5} /></g>}
      {/* 20 · sân điện chập tối: ông Sĩ đứng chắn trước cửa xe, cười gượng rồi gắt; anh Hựu cạnh Tuân, khách vây */}
      {has("chan") && <g><San g="toi" y={1100} />
        <XeKhach x={1300} y={1500} s={0.92} cua={0} />
        <Roi who="si" x={540} y={1760} s={2.1} e="angry" mieng="angry" mat="mo" o={has("noi") ? noi : 0} nhin={-3} t={[380, 1400]} p={[700, 1400]} />
        <Roi who="huu" x={150} y={1900} s={1.9} lung /><Roi who="tuan" x={930} y={1920} s={1.9} lung />
        <Oi k={0.5} /></g>}
      {/* 23b · ông Sĩ lùi xuống bậc xe, thầy Ẩn ôm túi vải lách ra cổng thì mấy khách chắn lại */}
      {has("lui") && <g><San g="dem" y={1100} />
        <XeKhach x={1200} y={1460} s={0.85} cua={1} />
        <Roi who="si" x={560} y={1600} s={1.7} e="surprised" mieng="neutral" mat="to" nhin={2} dau={-6} />
        <Roi who="an" x={200} y={1640} s={1.6} e="surprised" mieng="neutral" mat="to" nhin={-6} t={[150, 1400]} p={[260, 1390]} /><g transform="translate(205 1400)"><path d="M-60 0 Q-70 90 0 100 Q70 90 60 0Z" fill="#8A7A5A" stroke={L} strokeWidth={4} /></g><Roi who="an" x={200} y={1640} s={1.6} chiTay t={[150, 1400]} p={[260, 1390]} />
        <Roi who="k7" x={-20} y={1760} s={1.9} e="angry" mieng="neutral" nhin={5} /><Roi who="k2" x={380} y={1900} s={2.0} lung />
        <Oi k={0.5} /></g>}
      {/* 23c · cận thầy Ẩn ôm túi vải, run, lắp bắp; khách đứng chắn */}
      {has("an") && <g><San g="dem" y={1200} /><XeKhach x={1300} y={1500} s={0.7} />
        <Khach d={[[860, 1600, 1.4], [1020, 1640, 1.5]]} e="neutral" nhin={-5} />
        <Roi who="an" x={460} y={2300} s={3.2} e="surprised" mieng="neutral" mat="to" o={has("noi") ? noi : 0} nhin={4} t={[380, 1700]} p={[540, 1700]} />
        <g transform="translate(460 1720)"><path d="M-120 0 Q-140 180 0 200 Q140 180 120 0Z" fill="#8A7A5A" stroke={L} strokeWidth={5} /><path d="M-80 0 Q0 -60 80 0" stroke="#6A5A3A" strokeWidth={10} fill="none" /></g>
        <Roi who="an" x={460} y={2300} s={3.2} chiTay t={[380, 1700]} p={[540, 1700]} />
        <Oi k={0.5} /></g>}
      {/* 23d · bốn mươi khách đứng quanh sân nhìn thầy Ẩn (xa, giữa) */}
      {has("khach") && <g><San g="dem" y={1050} /><Ngoai x0={60} y0={60} s={0.55} g="dem" />
        <Roi who="an" x={540} y={1300} s={0.9} e="surprised" mieng="neutral" mat="to" />
        <Khach d={[[60, 1500, 1.2], [230, 1560, 1.25], [400, 1520, 1.2], [680, 1520, 1.2], [850, 1560, 1.25], [1020, 1500, 1.2], [140, 1760, 1.6], [940, 1760, 1.6], [540, 1820, 1.7]]} lung nhin={0} />
        <Oi k={0.5} /></g>}
      {/* 24 · đêm, đèn công an nháy ở sân điện: mười bốn thùng pháo xếp dưới đất, công an viết biên bản trên đầu xe, Tuân đặt phong bì đỏ lên tờ biên bản; khách kéo vali ra mép đường */}
      {has("bienban") && <g><San g="dem" y={1000} /><XeTruoc x={760} y={1500} s={1.15} />
        <DenCA x={180} y={760} s={1.2} />
        <path d="M480 1380 H1040 L1060 1430 H460Z" fill="#E8E0CC" stroke={L} strokeWidth={4} /><g transform="translate(700 1400) rotate(-3)"><rect x={-90} y={-24} width={180} height={48} fill="#F6F4EC" stroke={L} strokeWidth={3} /><path d="M-70 -10 H60 M-70 4 H40" stroke="#3A3A6A" strokeWidth={3} /></g>
        <Roi who="ca" x={900} y={1720} s={1.5} e="neutral" mieng="neutral" mat="xuong" nhin={-5} t={[760, 1400]} />
        <Roi who="tuan" x={480} y={1760} s={1.6} e="sad" mieng="sad" mat="xuong" nhin={5} p={[660, 1400]} /><PhongBi x={665} y={1400} s={0.4} do_ />
        {vach(14).map((_, i) => <ThungBanh key={i} x={40 + (i % 5) * 72} y={1660 - Math.floor(i / 5) * 56} s={0.24} />)}
        <Khach d={[[1020, 1340, 0.7], [1100, 1350, 0.7]]} vali lung />
        <Oi k={0.5} /></g>}
    </g>
  );
};

export const DIEN_BG: Record<string, BgTap> = {
  xungTuoiDien: {
    label: "Điện nhỏ bên quốc lộ 3 (dựng): mái ngói đỏ, tường vôi vàng, ban Ông Hoàng Bảy giản dị, chiếu hoa; sân gạch đỗ xe khách (thanh đồng quỳ y≈1440)",
    outdoor: true,
    variants: { bia: "bìa: sau lưng giá Ông chỉ ra đuôi xe qua cửa", mo: "cảnh 1 như bìa", xa: "điện nhìn từ quốc lộ, xe đỗ sân", san: "sân điện rằm, khách vali, đếm ngược", trong: "trong điện: chủ xe quỳ đầu chiếu, tài xế bê mâm cuối", khan: "thanh đồng trùm khăn đỏ", ao: "khai khăn: áo lam khăn xếp lam", cua: "giá Ông đứng cửa điện nhìn xe", hoi: "cận giá Ông hỏi", ngoai: "cả chiếu ngoái lại, tài xế ôm mâm", con: "cận giá Ông nói với tài xế", chi: "giá Ông chỉ ra đuôi xe", thang: "thăng, gục xuống chiếu", chan: "chủ xe chắn cửa xe", lui: "chủ lùi, thầy định lách ra cổng", an: "cận thầy lắp bắp", khach: "khách đứng quanh nhìn thầy", bienban: "công an lập biên bản, thùng pháo dưới đất", noi: "người chính mở miệng theo giọng" },
    render: (v) => <DienBg variant={v} />,
  },
};
