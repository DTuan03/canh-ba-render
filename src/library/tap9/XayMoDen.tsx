import React from "react";
import { useCurrentFrame } from "remotion";
import { DenMenSan } from "../SceneryBaMen";
import { DanNguyet } from "./DatGiaChung";
import type { BgTap } from "./kieu";
import { Chieu, DaiToi, Nen, Nen1, Oi, Quang, r01, useHas, XeMay } from "./XayMoChung";
import { BAC, KH, L, Roi, TRANG, TRANG_D, useNoi, vach } from "./XayMoNguoi";

/* ĐỀN BÀ MẾN ven sông Đáy, tối canh hầu tạ. Ngoài dùng bản chuẩn denMenSan (đêm). Trong là GIAN THOẢI PHỦ (góc mới của đền bà Mến):
 * tường vôi trắng ngả xanh, cột gỗ sơn nâu nhạt, ban Thoải phủ đồ trắng (khám nhỏ rèm trắng viền bạc kéo kín, không tượng; lọ huệ trắng, nến trắng, đĩa hoa, nải chuối),
 * chiếu hầu đỏ viền vàng giữa gian. Hầu dâng ngồi hai bên thanh đồng, cung văn bên chiếu ôm đàn nguyệt. Bảng màu: trắng bạc lam lạnh, đối ánh nến vàng ấm.
 * Hai hướng nhìn: TRONG (nhìn vào ban) và NGƯỢC (nhìn ra cửa: cửa bức bàn mở ra sân đêm, cả họ ngồi kín chiếu). */
const Z = (cx: number, cy: number, k: number, tx = 540, ty = 960) => `translate(${tx - cx * k} ${ty - cy * k}) scale(${k})`;
/** quạt giấy trắng viền bạc: gốc = chuôi quạt; mo: 0 gập kín .. 1 xòe; r: góc */
const Quat: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: number }> = ({ x, y, s = 1, r = 0, mo = 0.3 }) => {
  const n = 9, goc = 20 + mo * 130;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    {vach(n).map((_, i) => { const a = -goc / 2 + (i * goc) / (n - 1), b = a + goc / (n - 1); const p = (g: number, rr: number) => `${Math.sin((g * Math.PI) / 180) * rr} ${-Math.cos((g * Math.PI) / 180) * rr}`; return i < n - 1 ? <path key={i} d={`M${p(a, 40)} L${p(a, 170)} L${p(b, 170)} L${p(b, 40)}Z`} fill={i % 2 ? "#F4F4F0" : "#E4E8EE"} stroke={L} strokeWidth={2.4} /> : null; })}
    <path d={`M${Math.sin((-goc / 2) * Math.PI / 180) * 170} ${-Math.cos((-goc / 2) * Math.PI / 180) * 170} A170 170 0 0 1 ${Math.sin((goc / 2) * Math.PI / 180) * 170} ${-Math.cos((goc / 2) * Math.PI / 180) * 170}`} stroke={BAC} strokeWidth={6} fill="none" />
    <circle r={10} fill="#C8CCD6" stroke={L} strokeWidth={3} />
  </g>;
};
/** ban Thoải phủ: gốc = giữa mép trước mặt ban, rộng ~900·s */
const BanThoai: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {/* khám nhỏ rèm trắng viền bạc kéo kín, mái cong */}
    <path d="M-300 -260 H300 V-700 H-300Z" fill="#5A4A3A" stroke={L} strokeWidth={6} /><path d="M-270 -280 H270 V-680 H-270Z" fill={TRANG} stroke={L} strokeWidth={4} />
    {vach(12).map((_, i) => <path key={i} d={`M${-250 + i * 45} -676 Q${-244 + i * 45 + Math.sin(f / 30 + i) * 3} -480 ${-250 + i * 45} -284`} stroke={TRANG_D} strokeWidth={4} fill="none" />)}
    <path d="M-270 -640 Q0 -580 270 -640" stroke={BAC} strokeWidth={10} fill="none" /><path d="M-340 -700 Q-330 -760 -260 -770 H260 Q330 -760 340 -700Z" fill="#6A5642" stroke={L} strokeWidth={5} />
    {vach(9).map((_, i) => <path key={i} d={`M${-240 + i * 60} -640 l14 34 l14 -34`} stroke={BAC} strokeWidth={4} fill="none" />)}
    {/* bậc ban, mặt ban phủ vải trắng */}
    <rect x={-420} y={-260} width={840} height={260} fill="#5A4A3A" stroke={L} strokeWidth={6} /><path d="M-430 -260 H430 V-220 H-430Z" fill={TRANG} stroke={L} strokeWidth={4} /><path d="M-400 -220 q20 30 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke={BAC} strokeWidth={3} fill="none" />
    {/* lọ huệ trắng, nến trắng, bát hương, mâm quả trắng */}
    {[-320, 320].map((c) => <g key={c} transform={`translate(${c} -262)`}><path d="M-24 0 L-18 -80 H18 L24 0Z" fill="#E8ECF2" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <g key={i}><path d={`M0 -80 L${-30 + i * 15} -200`} stroke="#5A8A4A" strokeWidth={4} /><path d={`M${-30 + i * 15} -200 l-12 -24 l12 8 l12 -8Z`} fill="#FBFBF6" stroke={L} strokeWidth={2} /></g>)}</g>)}
    {[-200, 200].map((c) => <Nen1 key={c} x={c} y={-262} s={0.8} />)}
    <g transform="translate(0 -262)"><path d="M-50 0 Q-56 -60 0 -62 Q56 -60 50 0Z" fill="#D8DCE4" stroke={L} strokeWidth={4} />{[-14, 0, 14].map((c, i) => <g key={c}><path d={`M${c} -62 V-130`} stroke="#B8282A" strokeWidth={4} /><path d={`M${c} -134 q${Math.sin(f / 14 + i) * 16} -50 ${Math.sin(f / 20 + i) * 8} -110`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} /></g>)}</g>
    {[-110, 110].map((c) => <g key={c} transform={`translate(${c} -262)`}><ellipse rx={50} ry={12} fill="#E8ECF2" stroke={L} strokeWidth={3} />{vach(4).map((_, i) => <circle key={i} cx={-22 + (i % 3) * 22} cy={-18 - Math.floor(i / 3) * 22} r={14} fill={["#F4F0E0", "#E8E8C8", "#F2EAD8"][i % 3]} stroke={L} strokeWidth={2} />)}</g>)}
  </g>;
};
/** đĩa hoa, nải chuối trên chiếu: gốc = tâm */
const DiaHoa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><g transform="translate(-130 0)"><ellipse rx={100} ry={26} fill="#F2F2EE" stroke={L} strokeWidth={4} />{vach(7).map((_, i) => <circle key={i} cx={-60 + (i % 4) * 40} cy={-20 - Math.floor(i / 4) * 26} r={20} fill={i % 2 ? "#FBFBF6" : "#F2E89A"} stroke={L} strokeWidth={2.4} />)}</g><g transform="translate(120 0)"><ellipse rx={110} ry={26} fill="#C8962E" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M-60 -10 Q${-60 + i * 22} ${-90 - (i % 2) * 10} ${20 + i * 14} -60`} stroke={L} strokeWidth={22} fill="none" strokeLinecap="round" />)}{vach(6).map((_, i) => <path key={i} d={`M-60 -10 Q${-60 + i * 22} ${-90 - (i % 2) * 10} ${20 + i * 14} -60`} stroke="#E8D04A" strokeWidth={16} fill="none" strokeLinecap="round" />)}<path d="M-70 -6 l-20 -20" stroke="#5A7A2A" strokeWidth={10} strokeLinecap="round" /></g></g>;

/** gian nhìn vào ban */
const Trong: React.FC<{ toi?: number }> = ({ toi = 0 }) => (
  <g strokeLinejoin="round">
    <Nen c={["#C8D2D8", "#B8C4CC", "#A8B4BC"]} y={1200} />
    {vach(7).map((_, i) => <ellipse key={i} cx={r01(i, 4) * 1080} cy={200 + r01(i, 5) * 800} rx={70} ry={40} fill="#5A6A74" opacity={0.06} />)}
    <path d="M-300 60 H1380 V120 H-300Z" fill="#5A4A3A" stroke={L} strokeWidth={5} />
    <Quang x={540} y={760} r={760} k={0.55} c="#FFD890" />
    <BanThoai x={540} y={1160} s={0.95} />
    {[-30, 1110].map((c) => <g key={c}><rect x={c - 50} y={-300} width={100} height={1500} fill="#7A5A40" stroke={L} strokeWidth={6} /><path d={`M${c - 50} 400 H${c + 50} M${c - 50} 900 H${c + 50}`} stroke="#B8946A" strokeWidth={6} /></g>)}
    <path d="M-300 1160 H1380 V2300 H-300Z" fill="#6A5446" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1180 + i * i * 10} H1380`} stroke="#5A4436" strokeWidth={3} />)}
    <Chieu q={[[220, 1190], [860, 1190], [1100, 1760], [-20, 1760]]} n={16} v="#E8B84A" c="#C83A2A" />
    {toi > 0 && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0E1E" opacity={toi} />}
  </g>
);
/** gian nhìn ngược ra cửa: cửa bức bàn mở ra sân đêm, cây gạo, đèn sân; chiếu đỏ trải ra phía cửa */
const Nguoc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g strokeLinejoin="round">
      <Nen c={["#B8C4CC", "#A8B4BC", "#98A4AC"]} y={1200} />
      <path d="M-300 60 H1380 V120 H-300Z" fill="#5A4A3A" stroke={L} strokeWidth={5} />
      {/* cửa giữa mở ra sân đêm */}
      <rect x={300} y={340} width={480} height={820} fill="#141A30" stroke={L} strokeWidth={8} />{vach(30).map((_, i) => <circle key={i} cx={310 + r01(i, 2) * 460} cy={360 + r01(i, 3) * 300} r={1.6} fill="#FFF8DC" opacity={0.5 + 0.4 * Math.sin(f / 20 + i)} />)}
      <path d="M300 900 Q540 860 780 900 V1160 H300Z" fill="#20283A" /><path d="M640 1160 V560 M640 700 Q700 640 760 620 M640 760 Q560 700 500 690" stroke="#0A0E18" strokeWidth={18} fill="none" /><Quang x={420} y={820} r={160} k={0.6} c="#FFD27A" /><circle cx={420} cy={820} r={14} fill="#FFF4C8" />
      {[[120, 300], [780, 960]].map(([a, b], i) => <g key={i}><rect x={a} y={340} width={b - a} height={820} fill="#6A5240" stroke={L} strokeWidth={6} />{vach(4).map((_, k) => <rect key={k} x={a + 20} y={370 + k * 196} width={b - a - 40} height={170} fill="#5A4434" stroke={L} strokeWidth={3} />)}</g>)}
      {[60, 1020].map((c) => <rect key={c} x={c - 50} y={-300} width={100} height={1500} fill="#7A5A40" stroke={L} strokeWidth={6} />)}
      <Quang x={540} y={1300} r={900} k={0.45} c="#FFD890" />
      <path d="M-300 1160 H1380 V2300 H-300Z" fill="#6A5446" />
      <Chieu q={[[300, 1190], [780, 1190], [1240, 2300], [-160, 2300]]} n={14} v="#E8B84A" c="#C83A2A" />
    </g>
  );
};
/** cả họ ngồi hai bên chiếu nhìn vào giữa (khi nhìn ngược ra cửa): người sau nhỏ dần */
const HoHaiBen: React.FC<{ bo?: string[] }> = ({ bo = [] }) => <g>{vach(4).map((_, r) => [0, 1].map((ben) => { const k = r * 2 + ben, who = KH[k % 8]; if (bo.includes(who)) return null; const s = 0.9 + r * 0.35, x = ben ? 640 + 80 + r * 150 : 440 - 80 - r * 150, y = 1250 + r * 160; return <Roi key={k} who={who} x={x} y={y} s={s} quy flip={!!ben} e="neutral" mieng="neutral" nhin={ben ? -4 : 4} />; }))}</g>;

const DenBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Den", variant);
  /** khung cảnh 1 và bìa: nhìn ra cửa; giá Ông đứng quay lưng tiền cảnh, quạt gập; chú Ất quỳ mép chiếu cúi, cả họ ngồi kín sau chú */
  const Mot = ({ bia }: { bia?: boolean }) => <g>
    <Nguoc />
    {vach(9).map((_, i) => <Roi key={i} who={KH[i % 8]} x={130 + (i % 5) * 200 + (i > 4 ? 100 : 0)} y={1260 + (i > 4 ? 90 : 0)} s={0.95 + (i > 4 ? 0.2 : 0)} quy e="sad" mieng="neutral" nhin={(i % 5) < 2 ? 4 : -4} />)}
    <Roi who="noi" x={180} y={1460} s={1.3} quy e="sad" mieng="neutral" nhin={6} /><Roi who="bo" x={880} y={1470} s={1.3} quy flip e="sad" mieng="neutral" nhin={-6} />
    <Roi who="at" x={440} y={1660} s={1.75} quy e="sad" mat="to" mieng="neutral" nhin={4} dau={6} t={[340, 1650]} p={[520, 1650]} tham />
    <Roi who="ong" x={780} y={2080} s={3.0} lung t={[600, 1680]} p={[960, 1830]} />
    <Quat x={600} y={1690} s={0.9} r={-40} mo={0.15} />
    {!bia && <DaiToi y={40} h={560} k={0.45} />}
  </g>;
  return (
    <g>
      {/* 1 · canh hầu tạ: giá Ông Hoàng Ba (áo trắng, khăn trắng, quạt gập) đứng trước chú Ất quỳ mép chiếu, cả họ ngồi kín (không rõ mặt bà đồng) */}
      {has("mot") && <g><Mot /><DaiToi y={1540} h={440} k={0.6} /><Oi k={0.4} /></g>}
      {/* bìa: cùng khung, đẩy lên nửa trên để chữ bìa dồn xuống dưới */}
      {has("bia") && <g><g transform="translate(0 -520)"><Mot bia /></g><rect x={-300} y={1400} width={1680} height={900} fill="#1A1420" opacity={0.3} /><Oi k={0.4} /></g>}
      {/* 2c · đền bà Mến ven sông, đêm: cửa sáng nến, xe máy cả họ đỗ kín sân, dép để bậc */}
      {has("ngoai") && <g><DenMenSan variant="dem" />{vach(5).map((_, i) => <XeMay key={i} x={80 + i * 230} y={1880 - (i % 2) * 30} s={0.75} flip={i % 2 === 1} mau={["#2A4A8A", "#8A2A2A", "#3A3A3A", "#B8302A", "#5A6A2A"][i]} />)}<Oi k={0.4} /></g>}
      {/* 2d · cận chú Ất quỳ cúi rạp; mép áo trắng và quạt của giá Ông bên phải */}
      {has("atCui") && <g><g transform={Z(540, 1300, 1.6)}><Nguoc /></g>
        <Roi who="at" x={420} y={2160} s={3.6} quy e="sad" mat="xuong" mieng="neutral" dau={14} cui={14} tham />
        <rect x={900} y={300} width={500} height={2000} fill={TRANG} stroke={L} strokeWidth={6} /><path d="M940 1200 q20 -14 40 0 t40 0 t40 0" stroke={BAC} strokeWidth={4} fill="none" /><Quat x={930} y={1300} s={1.5} r={-60} mo={0.1} />
        <Oi k={0.45} /></g>}
      {/* 22b · bà Mến trùm khăn phủ diện đỏ ngồi trước ban Thoải; hầu dâng hai bên; cung văn bên chiếu; thầy Chiểu đầu chiếu; cả họ ngồi sau */}
      {has("phu") && <g><Trong />
        <DiaHoa x={540} y={1260} s={0.6} />
        <Roi who="menPhu" x={540} y={1400} s={1.35} quy lung />
        <Roi who="hd" x={330} y={1400} s={1.15} quy e="neutral" mieng="neutral" nhin={4} /><Roi who="hd2" x={750} y={1400} s={1.15} quy flip e="neutral" mieng="neutral" nhin={-4} />
        <Roi who="cv" x={960} y={1520} s={1.3} quy flip e="neutral" mieng="neutral" nhin={-5} /><DanNguyet x={920} y={1430} s={0.5} r={-30} />
        <Roi who="chieu" x={120} y={1540} s={1.4} quy e="neutral" mieng="neutral" nhin={5} />
        {vach(5).map((_, i) => <Roi key={i} who={i === 1 ? "noi" : i === 3 ? "bo" : KH[i]} x={80 + i * 230} y={1950 + (i % 2) * 30} s={1.9} quy lung />)}
        <Oi k={0.4} /></g>}
      {/* 23 · khai khăn: hầu dâng nhấc tấm khăn đỏ khỏi đầu bà, lộ khăn xếp trắng, áo trắng */}
      {has("khai") && (() => { const u = Math.min(1, f / 40); return <g><g transform={Z(540, 1250, 1.6)}><Trong /></g>
        <Roi who="ong" x={540} y={2120} s={3.2} quy e="neutral" mat="xuong" mieng="neutral" />
        <Roi who="hd" x={180} y={2160} s={2.9} quy e="neutral" mieng="neutral" nhin={5} t={[300, 1300 - u * 180]} p={[420, 1260 - u * 200]} />
        <g transform={`translate(${520 - u * 60} ${1300 - u * 260}) rotate(${-10 - u * 20})`}><path d="M-170 0 Q-160 -110 0 -120 Q160 -110 170 0 Q190 120 150 200 Q0 230 -150 200 Q-190 120 -170 0Z" fill="#B8181E" stroke={L} strokeWidth={5} /><path d="M-160 190 Q0 216 160 190" stroke="#F2C84A" strokeWidth={6} fill="none" /></g>
        <DaiToi y={1540} h={440} k={0.6} /><Oi k={0.4} /></g>; })()}
      {/* 23b · giá Ông Hoàng Ba ngồi: áo trắng, khăn trắng, quạt gấp hờ trong tay; nét hiền, nghiêm */}
      {has("gia") && <g><g transform={Z(540, 1150, 1.5)}><Trong /></g>
        <Quang x={540} y={1100} r={600} k={0.35} c="#E8F2FF" />
        <Roi who="ong" x={540} y={2150} s={3.6} quy e="neutral" mieng="neutral" nhin={0} p={[640, 1880]} t={[440, 1900]} />
        <Quat x={640} y={1880} s={1.1} r={-70} mo={0.3} />
        <Roi who="ong" x={540} y={2150} s={3.6} quy chiTay p={[640, 1880]} t={[440, 1900]} />
        <DaiToi y={1540} h={440} k={0.6} /><Oi k={0.4} /></g>}
      {/* 23c · từ sau lưng giá Ông nhìn dọc chiếu: hai hàng họ hàng, bố, thầy Chiểu, cuối chiếu là chú Ất */}
      {has("nhin") && <g><Nguoc />
        <HoHaiBen bo={["h2", "h5"]} />
        <Roi who="bo" x={360} y={1410} s={1.25} quy e="sad" mieng="neutral" nhin={4} /><Roi who="chieu" x={720} y={1410} s={1.25} quy flip e="neutral" mieng="neutral" nhin={-4} />
        <Quang x={540} y={1180} r={200} k={0.35} c="#FFF2C8" /><Roi who="at" x={540} y={1230} s={0.95} quy e="sad" mieng="neutral" mat="to" tham />
        <Roi who="ong" x={540} y={2500} s={3.6} quy lung />
        <Oi k={0.45} /></g>}
      {/* 24 · qua lưng chú Ất: giá Ông đứng trước mép chiếu, hỏi nhẹ, chậm */}
      {has("hoi") && <g><g transform={Z(540, 1150, 1.3)}><Trong /></g>
        <Roi who="ong" x={560} y={1780} s={2.6} e="neutral" mieng="neutral" o={noi * 0.65} nhin={0} dau={4} p={[680, 1520]} />
        <Quat x={680} y={1520} s={0.9} r={160} mo={0.12} />
        <Roi who="ong" x={560} y={1780} s={2.6} chiTay p={[680, 1520]} />
        <Roi who="at" x={460} y={2340} s={3.3} quy lung cui={18} /><DaiToi y={1540} h={440} k={0.6} />
        <Oi k={0.4} /></g>}
      {/* 24b · cả họ ngồi quay sang nhìn nhau, ngơ ngác */}
      {has("ho") && <g><g transform={Z(540, 1400, 1.5)}><Nguoc /></g>
        {[[170, "h1", 1], [420, "h3", -1], [650, "hai", 1], [900, "h7", -1]].map(([x, w, d], i) => <Roi key={i} who={w as string} x={x as number} y={1960 + (i % 2) * 40} s={2.3} quy flip={(d as number) < 0} e="surprised" mieng="neutral" nhin={(d as number) * 7} />)}
        <Oi k={0.45} /></g>}
      {/* 24c · cận chú Ất tái mặt, mắt mở to; Vững ngồi sau nhìn chú */}
      {has("atTai") && <g><g transform={Z(540, 1300, 1.7)}><Nguoc /></g>
        <Roi who="vung" x={850} y={2000} s={2.6} quy flip e="sad" mieng="neutral" nhin={-7} />
        <Roi who="at" x={420} y={2500} s={4.6} e="surprised" mieng="neutral" mat="to" nhin={2} tham /><Oi k={0.5} /></g>}
      {/* 25 · giá Ông quay sang bà nội, khẽ cúi đầu, nói */}
      {has("noi") && !has("mot") && !has("hoi") && !has("at") && !has("atKhoc") && <g><g transform={Z(540, 1200, 1.3)}><Trong /></g>
        <Roi who="ong" x={700} y={1820} s={2.6} flip e="neutral" mieng="neutral" o={noi * 0.65} nhin={-4} dau={-8} />
        <Roi who="noi" x={270} y={2060} s={2.6} quy e="sad" mieng="neutral" nhin={6} />
        <Oi k={0.4} /></g>}
      {/* 25b · giá Ông vái trước ban rồi thăng; bà nội ôm mặt ở tiền cảnh */}
      {has("thang") && <g><Trong />
        <Roi who="ong" x={540} y={1400} s={1.35} quy lung dau={20} cui={20} t={[500, 1230]} p={[580, 1230]} />
        <Roi who="hd" x={330} y={1400} s={1.15} quy e="neutral" mieng="neutral" mat="xuong" /><Roi who="hd2" x={750} y={1400} s={1.15} quy flip e="neutral" mieng="neutral" mat="xuong" />
        <Roi who="noi" x={300} y={2160} s={2.8} quy e="cry" mat="khoc" mieng="sad" dau={10} t={[250, 1600]} p={[350, 1600]} />
        <Oi k={0.45} /></g>}
      {/* 26 · Vững rút điện thoại, màn hình sáng giữa đám người ngồi */}
      {has("dt") && <g><g transform={Z(540, 1300, 1.4)}><Nguoc /></g>
        <Roi who="h4" x={150} y={1700} s={1.9} quy e="sad" mieng="neutral" nhin={5} />
        <Roi who="vung" x={560} y={2140} s={3.2} quy e="surprised" mieng="neutral" mat="xuong" t={[460, 1720]} p={[640, 1720]} />
        <g transform="translate(550 1700)"><rect x={-60} y={-110} width={120} height={220} rx={16} fill="#16181E" stroke={L} strokeWidth={5} /><rect x={-50} y={-96} width={100} height={190} rx={6} fill="#E8F2FC" /><rect x={-50} y={-96} width={100} height={30} fill="#1F7AE8" /></g><Quang x={550} y={1560} r={360} k={0.5} c="#D8ECFF" />
        <Roi who="vung" x={560} y={2140} s={3.2} quy chiTay t={[460, 1720]} p={[640, 1720]} />
        <Oi k={0.45} /></g>}
      {/* 27 · chú Ất quỳ giữa chiếu, hai bàn tay chai bấu xuống chiếu, nói nghẹn; thầy Chiểu đã đứng dậy lùi dần ra cửa */}
      {has("at") && has("noi") && <g><Nguoc />
        <HoHaiBen bo={["h1", "h2", "h3"]} />
        <Roi who="chieu" x={700} y={1240} s={1.15} flip e="sad" mieng="neutral" nhin={6} />
        <Roi who="at" x={520} y={1900} s={2.4} quy e="cry" mat="khoc" mieng="sad" o={noi * 0.8} dau={8} t={[380, 1880]} p={[660, 1880]} />
        <Oi k={0.45} /></g>}
      {/* 27b · cận chú Ất khóc, nói với bố (bố ngồi quay lưng tiền cảnh); xa sau cửa là bóng thầy đi ra */}
      {has("atKhoc") && <g><g transform={Z(540, 1300, 1.7)}><Nguoc /></g>
        <Roi who="chieu" x={540} y={1240} s={1.4} lung />
        <Roi who="at" x={380} y={2380} s={4.2} e="cry" mat="khoc" mieng="sad" o={noi * 0.8} nhin={4} tham />
        <Roi who="bo" x={940} y={2400} s={3.8} quy lung />
        <Oi k={0.5} /></g>}
      {/* 27c · sân đền đêm: thầy Chiểu xỏ dép, đi thẳng ra cổng */}
      {has("ra") && <g><DenMenSan variant="dem" />
        <Roi who="chieu" x={640} y={1620} s={1.6} lung />
        {vach(6).map((_, i) => <ellipse key={i} cx={300 + i * 70} cy={1780 + (i % 2) * 14} rx={22} ry={9} fill={["#3A3A44", "#8A3A34", "#2A4A6A"][i % 3]} stroke={L} strokeWidth={2} />)}
        <Oi k={0.45} /></g>}
    </g>
  );
};

export const DEN_BG: Record<string, BgTap> = {
  xayMoDen: {
    label: "Đền bà Mến, gian Thoải phủ (đêm canh hầu tạ): ban đồ trắng, khám rèm trắng viền bạc kín, chiếu hầu đỏ; hướng ngược nhìn ra cửa bức bàn mở ra sân đêm; ngoài dùng denMenSan đêm; người vẽ sẵn, giá Ông Hoàng Ba áo trắng khăn trắng quạt giấy",
    variants: { mot: "giá Ông quay lưng đứng trước chú út quỳ, cả họ ngồi kín (cảnh 1)", noi: "người chính mở miệng theo giọng cảnh", bia: "khung cảnh 1 đẩy lên cho bìa", ngoai: "ngoài đền đêm, xe máy kín sân", atCui: "cận chú út quỳ cúi rạp, mép áo trắng và quạt", phu: "bà đồng trùm khăn đỏ trước ban, hầu dâng, cung văn, cả họ", khai: "hầu dâng nhấc khăn đỏ, lộ khăn trắng", gia: "giá Ông ngồi, quạt gấp hờ", nhin: "từ sau giá Ông nhìn dọc chiếu tới chú út", hoi: "giá Ông đứng hỏi, qua lưng chú út", ho: "cả họ ngơ ngác nhìn nhau", atTai: "cận chú út tái mặt", thang: "giá Ông vái ban rồi thăng, bà cụ ôm mặt", dt: "người kể rút điện thoại sáng", at: "chú út quỳ bấu chiếu nói, thầy lùi ra cửa", atKhoc: "cận chú út khóc nói", ra: "thầy đi ra cổng đền đêm" },
    render: (v) => <DenBg variant={v} />,
  },
};
