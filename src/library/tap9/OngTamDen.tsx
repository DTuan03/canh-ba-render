import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { DaiToi, DanNguyet, DienThoai, GianDen, HoiUc, KiemGo, NamGao, Oi, Phach, Quang, ThungGao, Troi, useHas, len, VOI, GO } from "./OngTamChung";
import { DA_TUOI, DAN, KhanPhu, L, Roi, useNoi, vach, type P2 } from "./OngTamNguoi";

/* TRONG ĐỀN LÀNG (dựng): gian giữa nhìn thẳng ban Quan Đệ Tam (trắng bạc, chóe nước, nến), tường vôi trắng ngà, cột gỗ sẫm, hoành phi gỗ trơn, chiếu cói viền đỏ.
 * Canh hầu: thanh đồng giữa chiếu, HẦU DÂNG hai bên, CUNG VĂN VẬN bên phải chiếu với đàn nguyệt, phách; làng ngồi quanh.
 * Giá Quan Đệ Tam về qua ông Tám: áo trắng thêu rồng bạc, khăn xếp trắng, mặt hiền, nghiêm, nhìn xuống chiếu; DÁNG CÀY: hai tay ghì chuôi kiếm sát bụng, lưng khom, chân choãi. */
/** khung canh hầu: hầu dâng hai bên, Vận bên phải với đàn (danTay: tay Vận đè dây / gõ phách) */
const KhungHau: React.FC<{ vanDan?: boolean; vanPhach?: boolean; hauLui?: boolean; vanMat?: "mo" | "nham" | "xuong" }> = ({ vanDan = true, vanPhach, hauLui, vanMat = "xuong" }) => <g>
  <Roi who="hau1" x={hauLui ? 180 : 250} y={1400} s={1.15} quy mat="xuong" mieng="neutral" nhin={5} />
  <Roi who="hau2" x={hauLui ? 900 : 830} y={1400} s={1.15} quy mat="xuong" mieng="neutral" nhin={-5} />
  <Roi who="van" x={1010} y={1460} s={1.2} quy mat={vanMat} mieng="neutral" nhin={-5} t={[960, 1310]} p={[1040, 1340]} gt={1} gp={-1} />
  {vanDan && <DanNguyet x={980} y={1370} s={0.55} r={-30} />}{vanPhach && <Phach x={1000} y={1345} s={0.7} />}
  <Roi who="van" x={1010} y={1460} s={1.2} chiTay quy t={[960, 1310]} p={[1040, 1340]} gt={1} gp={-1} />
</g>;
/** ông Tám giá Quan đứng giữa chiếu DÁNG CÀY: (x,y) chân; s cỡ; kiếm chuôi ghì sát bụng, mũi chếch xuống trước */
const TamCay: React.FC<{ x: number; y: number; s?: number; lung?: boolean; flip?: boolean; mat?: "xuong" | "mo" | "nham"; cui?: number; khom?: number; r?: number }> = ({ x, y, s = 1.7, lung, flip, mat = "xuong", cui = 10, khom = 16, r = -22 }) => {
  const k = flip ? -1 : 1, t: P2 = [x - k * 14 * s / 1.7, y - 250 * s / 1.7], p: P2 = [x + k * 20 * s / 1.7, y - 244 * s / 1.7];
  return <g>
    <Roi who="tamQuan" x={x} y={y} s={s} khom={khom * k} cui={cui} lung={lung} flip={flip} mat={mat} mieng="neutral" t={t} p={p} gt={1} gp={-1} dai={64 * s / 1.7} />
    {!lung && <KiemGo x={x + k * 4 * s / 1.7} y={y - 246 * s / 1.7} s={0.62 * s / 1.7 * 1.3} r={r * k} />}
    {!lung && <Roi who="tamQuan" x={x} y={y} s={s} khom={khom * k} chiTay cui={cui} flip={flip} t={t} p={p} gt={1} gp={-1} dai={64 * s / 1.7} />}
  </g>;
};
/** hàng người xem ngồi quay lưng ở mép dưới khung (gần máy), có người giơ điện thoại */
const HangLung: React.FC<{ y?: number; phone?: boolean; dau?: number }> = ({ y = 1810, phone, dau = 0 }) => <g>{[[90, 0, 1.75], [330, 60, 1.9], [780, 40, 1.85], [1000, 70, 1.9], [1180, 10, 1.75]].map(([x, dy, s], i) => <g key={i}><Roi who={DAN[i]} x={x} y={y + dy} s={s} quy lung dau={dau * (i % 2 ? 1 : -1)} p={phone && i % 2 ? [x + 90, y + dy - 520] : undefined} gp={-1} khongT={!!phone && i % 2 === 1} />{phone && i % 2 === 1 && <DienThoai x={x + 90} y={y + dy - 530} s={0.26} r={-8} sang={0.5}><rect x={-160} y={-330} width={320} height={660} rx={20} fill="#1E1E24" /><rect x={-150} y={-320} width={300} height={640} rx={16} fill="#E8D8B8" /></DienThoai>}</g>)}</g>;
/** đám người xem NHÌN VỀ MÁY (từ chiếu nhìn ra): mỗi người một vẻ. kieu: cuoi (bịt miệng cười, giơ điện thoại) · im (điện thoại hạ, ngẩn) · chap (chắp tay) · quy (quỳ cúi) */
const DamXem: React.FC<{ kieu: "cuoi" | "im" | "chap" | "quy"; y?: number }> = ({ kieu, y = 1700 }) => {
  const f = useCurrentFrame();
  const d: [string, number, number, number][] = [["d1", 70, 0, 1.3], ["cu", 240, 40, 1.35], ["d2", 420, -10, 1.3], ["d5", 600, 30, 1.35], ["d6", 780, -6, 1.3], ["d4", 960, 36, 1.35], ["tre1", 150, 240, 1.0], ["d8", 330, 270, 1.5], ["d3", 540, 290, 1.5], ["d7", 760, 260, 1.5], ["tre3", 940, 250, 1.0]];
  return <g>{d.map(([w, x, dy, s], i) => {
    const yy = y + dy, cuoi = kieu === "cuoi", chap = kieu === "chap", quy = kieu === "quy", phone = cuoi && i % 3 === 0, bit = cuoi && i % 3 === 1, tre = w.startsWith("tre");
    const t: P2 | undefined = chap ? [x - 10 * s, yy - 134 * s] : bit ? [x - 44 * s, yy - 180 * s] : phone ? [x - 30 * s, yy - 300 * s] : undefined;
    const p: P2 | undefined = chap ? [x + 10 * s, yy - 134 * s] : phone ? [x + 30 * s, yy - 310 * s] : undefined;
    return <g key={i}><Roi who={w} x={x} y={yy} s={s} quy e={cuoi ? "happy" : quy ? "sad" : "neutral"} mat={cuoi ? (tre ? "cuoi" : "cuoi") : quy ? "nham" : "mo"} mieng={cuoi ? "happy" : "neutral"} cui={quy ? 26 : 0} nhin={(i % 2 ? 3 : -3)} t={t} p={p} gt={1} gp={-1} dau={cuoi ? Math.sin(f / 9 + i) * 3 : 0} />
      {phone && <DienThoai x={x} y={yy - 330 * s} s={0.2 * s} r={-6} sang={0.4}><rect x={-160} y={-330} width={320} height={660} rx={20} fill="#1E1E24" /><rect x={-150} y={-320} width={300} height={640} rx={16} fill="#E8D8B8" /></DienThoai>}
      {(phone || chap || bit) && <Roi who={w} x={x} y={yy} s={s} quy chiTay cui={quy ? 26 : 0} t={t} p={p} gt={1} gp={-1} />}
    </g>; })}</g>;
};

const DenBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Den", variant);
  return (
    <g>
      {/* 1 + bìa · canh hầu: ông Tám giá Quan áo trắng thêu rồng, khăn xếp trắng, đứng giữa chiếu DÁNG CÀY; quanh chiếu người bịt miệng cười, điện thoại giơ; Vận ngừng đàn tay đè dây */}
      {(has("mo") || has("bia")) && (() => { const b = has("bia"), dy = b ? -470 : 0; return <g>
        <g transform={`translate(0 ${dy})`}>
          <GianDen />
          <Roi who="hau1" x={210} y={1420} s={1.15} quy mat="to" e="surprised" mieng="neutral" nhin={6} />
          <Roi who="hau2" x={870} y={1420} s={1.15} quy mat="to" e="surprised" mieng="neutral" nhin={-6} />
          <Roi who="van" x={1010} y={1470} s={1.2} quy e="determined" mat="mo" mieng="determined" nhin={-6} t={[968, 1330]} p={[1046, 1350]} gt={1} gp={-1} /><DanNguyet x={980} y={1380} s={0.55} r={-30} /><Roi who="van" x={1010} y={1470} s={1.2} chiTay quy t={[968, 1330]} p={[1046, 1350]} gt={1} gp={-1} />
          {/* người cười hai bên chiếu */}
          <Roi who="d1" x={70} y={1560} s={1.25} quy e="happy" mat="cuoi" mieng="happy" nhin={6} t={[20, 1330]} gt={1} /><Roi who="d1" x={70} y={1560} s={1.25} quy chiTay t={[20, 1330]} gt={1} />
          <Roi who="d6" x={1050} y={1620} s={1.25} quy e="happy" mat="cuoi" mieng="happy" nhin={-6} />
          <TamCay x={540} y={1600} s={1.75} />
          <HangLung y={1820} phone />
        </g>
        {b && <DaiToi y={1060} h={900} k={0.55} />}<Oi k={0.45} /></g>; })()}
      {/* 2d + 22 · cận Vận nhắm mắt gõ phách hát (bài văn tự đặt) */}
      {has("hat") && <g><g transform="translate(-540 -900) scale(2)"><GianDen /></g>
        <Roi who="van" x={480} y={2110} s={3.1} quy mat="nham" e="sad" mieng="neutral" o={has("noi") ? noi : 0} nhin={-2} dau={-3} t={[300, 1730]} p={[560, 1670 + Math.max(0, Math.sin(f / 4)) * 30]} gt={1} gp={-1} dai={120} /><Phach x={320} y={1750} s={1.5} r={-10} />
        <Roi who="van" x={480} y={2110} s={3.1} quy chiTay t={[300, 1730]} p={[560, 1670 + Math.max(0, Math.sin(f / 4)) * 30]} gt={1} gp={-1} dai={120} />
        <Oi k={0.45} /></g>}
      {/* 5c · hồi ức: ông nội Vận (cung văn già) ngồi chiếu ôm đàn, ông Tám ba mươi ngồi bệt đối diện nghe */}
      {has("noiXua") && <g><GianDen chieu />
        <Roi who="noi" x={700} y={1620} s={1.5} quy mat="mo" mieng="neutral" nhin={-6} t={[600, 1380]} p={[760, 1350]} gt={1} gp={-1} /><DanNguyet x={640} y={1360} s={0.75} r={-50} /><Roi who="noi" x={700} y={1620} s={1.5} chiTay quy t={[600, 1380]} p={[760, 1350]} gt={1} gp={-1} />
        <Roi who="tamTre" x={300} y={1700} s={1.5} ngoi mat="mo" e="sad" mieng="sad" nhin={6} />
        <HoiUc k={0.42} /></g>}
      {/* 9 · ban ngày: cô Thuý ngồi chiếu rót nước; ông Tám ngồi bệt dưới, bà Tươi bên cạnh */}
      {has("thuy") && <g><GianDen />
        <Roi who="thuy" x={560} y={1500} s={1.4} quy mat="mo" mieng="neutral" nhin={-4} t={[470, 1300]} p={[600, 1290]} gt={1} gp={-1} />
        {/* khay ấm chén */}<g transform="translate(540 1330)"><ellipse rx={120} ry={30} fill="#8A5A3A" stroke={L} strokeWidth={4} /><path d="M-60 -2 Q-70 -60 -30 -60 Q10 -60 0 -2Z" fill="#E8E4DA" stroke={L} strokeWidth={4} /><path d="M0 -40 q24 -8 30 -26" stroke={L} strokeWidth={6} fill="none" />{[40, 80].map((c) => <path key={c} d={`M${c - 14} 0 L${c - 11} -24 H${c + 11} L${c + 14} 0Z`} fill="#F4F2EA" stroke={L} strokeWidth={3} />)}</g>
        <Roi who="thuy" x={560} y={1500} s={1.4} chiTay quy t={[470, 1300]} p={[600, 1290]} gt={1} gp={-1} />
        <Roi who="tam" x={250} y={1760} s={1.5} ngoi e="sad" mat="mo" mieng="sad" nhin={6} t={[220, 1600]} p={[280, 1600]} gt={1} gp={-1} />
        <Roi who="tuoi" x={860} y={1760} s={1.45} ngoi mat="mo" mieng="neutral" nhin={-6} />
        <Oi k={0.35} /></g>}
      {/* 9b · cận cô Thuý nhìn ông Tám, hiền nghiêm (nói) */}
      {has("thuy1") && <g><g transform="translate(-540 -900) scale(2)"><GianDen /></g>
        <Roi who="thuy" x={520} y={2094} s={3.0} quy e="neutral" mat="mo" mieng="neutral" o={has("noi") ? noi : 0} nhin={-5} dau={-2} />
        <Oi k={0.4} /></g>}
      {/* 9c · cận ông Tám lúng túng, hai tay xoa vào nhau (nói) */}
      {has("tam1") && <g><g transform="translate(-200 -900) scale(1.9)"><GianDen /></g>
        <Roi who="tam" x={560} y={2034} s={3.0} ngoi e="sad" mat="mo" mieng="sad" o={has("noi") ? noi : 0} nhin={6} dau={4} t={[500, 1754]} p={[600, 1744]} gt={1} gp={-1} dai={110} />
        <Oi k={0.4} /></g>}
      {/* 9d · cận cô Thuý lần hai, nghiêng đầu, chén nước trong tay (nói) */}
      {has("thuy2") && <g><g transform="translate(-700 -1000) scale(2.1)"><GianDen /></g>
        <Roi who="thuy" x={600} y={2094} s={3.0} quy e="neutral" mat="mo" mieng="neutral" o={has("noi") ? noi : 0} nhin={-7} dau={5} p={[700, 1754]} gp={-1} dai={110} /><g transform="translate(700 1754)"><path d="M-30 0 L-24 -56 H24 L30 0Z" fill="#F4F2EA" stroke={L} strokeWidth={4} /></g>
        <Roi who="thuy" x={600} y={2094} s={3.0} quy chiTay p={[700, 1754]} gp={-1} dai={110} />
        <Oi k={0.4} /></g>}
      {/* 18 · ngày lễ: cô Thuý trùm khăn phủ diện đỏ khai đàn mở phủ, hầu dâng hai bên, Vận đàn; ông Tám áo dài trắng ngồi góc chiếu, mặt cứng */}
      {has("khaiDan") && <g><GianDen />
        <KhungHau />
        <Roi who="thuy" x={540} y={1440} s={1.55} quy mat="xuong" mieng="neutral" /><KhanPhu x={540} y={1440} s={1.55} quy />
        <Roi who="tamTrang" x={110} y={1780} s={1.5} ngoi e="determined" mat="mo" mieng="determined" nhin={8} t={[90, 1620]} p={[150, 1620]} gt={1} gp={-1} />
        <Oi k={0.4} /></g>}
      {/* 18b · từ trong đền nhìn ra cửa: làng đến đông, nửa đi lễ nửa đến vì cái video; nhiều điện thoại */}
      {has("dong") && <g><rect x={-300} y={-300} width={1680} height={2600} fill={VOI} />{[60, 1020].map((c) => <rect key={c} x={c - 30} y={-300} width={60} height={1700} fill={GO} stroke={L} strokeWidth={5} />)}
        <rect x={200} y={200} width={680} height={1300} fill="#B8C8D8" stroke={GO} strokeWidth={30} /><Troi g="ngay" y={900} mx={700} my={400} /><rect x={-300} y={900} width={1680} height={1500} fill="#C8907A" />
        <rect x={-300} y={-300} width={500} height={2600} fill={VOI} /><rect x={880} y={-300} width={500} height={2600} fill={VOI} />{[60, 1020].map((c) => <rect key={c} x={c - 30} y={-300} width={60} height={1700} fill={GO} stroke={L} strokeWidth={5} />)}{[200, 880].map((c) => <rect key={c} x={c - 16} y={200} width={32} height={1300} fill={GO} stroke={L} strokeWidth={5} />)}
        <path d="M-300 1400 H1380 V2400 H-300Z" fill="#9A5A3A" />
        {[["d2", 300, 1180, 0.9], ["d5", 420, 1200, 0.95], ["d4", 560, 1190, 0.9], ["d8", 700, 1210, 0.95], ["tre2", 800, 1180, 0.7], ["d7", 240, 1420, 1.3], ["d1", 430, 1480, 1.4], ["cu", 640, 1470, 1.4], ["d3", 840, 1440, 1.3], ["tre1", 540, 1700, 1.2], ["d6", 160, 1760, 1.7], ["tre3", 920, 1760, 1.4]].map(([w, x, y, s], i) => { const ph = i % 3 === 1; return <g key={i}><Roi who={w as string} x={x as number} y={y as number} s={s as number} e={i % 2 ? "happy" : "neutral"} mat={i % 2 ? "cuoi" : "mo"} mieng={i % 2 ? "happy" : "neutral"} p={ph ? [(x as number) + 30 * (s as number), (y as number) - 330 * (s as number)] : undefined} gp={-1} />{ph && <DienThoai x={(x as number) + 30 * (s as number)} y={(y as number) - 350 * (s as number)} s={0.18 * (s as number)} r={-6} sang={0.3}><rect x={-160} y={-330} width={320} height={660} rx={20} fill="#1E1E24" /></DienThoai>}{ph && <Roi who={w as string} x={x as number} y={y as number} s={s as number} chiTay p={[(x as number) + 30 * (s as number), (y as number) - 330 * (s as number)]} gp={-1} />}</g>; })}
        <Oi k={0.35} /></g>}
      {/* 18c · cô Thuý ghé tai ông Tám nói khẽ (cận hai người) */}
      {has("ghe") && <g><g transform="translate(-300 -900) scale(1.9)"><GianDen /></g>
        <Roi who="tamTrang" x={700} y={1971} s={2.6} ngoi e="determined" mat="mo" mieng="determined" nhin={-6} />
        <Roi who="thuy" x={290} y={2005} s={2.5} quy e="neutral" mat="mo" mieng="neutral" o={has("noi") ? noi : 0} nhin={9} dau={14} ng={6} />
        <Oi k={0.4} /></g>}
      {/* 18d · cận ông Tám khẽ "Vâng", mắt nhìn xuống chiếu */}
      {has("vang") && <g><g transform="translate(-500 -1000) scale(2)"><GianDen /></g>
        <Roi who="tamTrang" x={540} y={2034} s={3.0} ngoi e="neutral" mat="xuong" mieng="neutral" o={has("noi") ? noi : 0} cui={6} nhin={2} />
        <Oi k={0.4} /></g>}
      {/* 19 · ông Tám lên chiếu, hầu dâng trùm khăn phủ diện đỏ; Vận hát thỉnh */}
      {has("khan") && <g><GianDen />
        <KhungHau vanMat="nham" />
        <Roi who="tamTrang" x={540} y={1440} s={1.55} quy mat="xuong" mieng="neutral" /><KhanPhu x={540} y={1440} s={1.55} quy />
        <Oi k={0.4} /></g>}
      {/* 19b · khăn hất lên: hầu dâng khoác áo trắng thêu rồng, chít khăn xếp trắng, trao kiếm gỗ */}
      {has("ao") && <g><g transform="translate(-540 -1000) scale(2)"><GianDen /></g>
        <Roi who="hau1" x={150} y={2000} s={1.9} quy mat="xuong" mieng="neutral" nhin={6} p={[380, 1560 - Math.max(0, 40 - f) * 5]} gp={-1} dai={90} /><KiemGo x={380} y={1560 - Math.max(0, 40 - f) * 5} s={0.9} r={100} />
        <Roi who="hau1" x={150} y={2000} s={1.9} quy chiTay p={[380, 1560 - Math.max(0, 40 - f) * 5]} gp={-1} dai={90} />
        <Roi who="tamQuan" x={600} y={2060} s={3.1} quy mat="xuong" mieng="neutral" cui={4} />
        <Oi k={0.45} /></g>}
      {/* 20b · từ chiếu nhìn ra: một đứa trẻ reo, rồi cả đền cười, điện thoại giơ lên khắp nơi; lưng ông Tám dáng cày ở tiền cảnh */}
      {has("cuoi") && <g><rect x={-300} y={-300} width={1680} height={2600} fill={VOI} />{[60, 1020].map((c) => <rect key={c} x={c - 30} y={-300} width={60} height={1700} fill={GO} stroke={L} strokeWidth={5} />)}<rect x={200} y={200} width={680} height={1200} fill="#B8C8D8" stroke={GO} strokeWidth={30} /><rect x={200} y={200} width={680} height={1200} fill="#D8E4EC" />
        <path d="M-300 1300 H1380 V2400 H-300Z" fill="#9A5A3A" />
        <DamXem kieu="cuoi" y={1500} />
        <TamCay x={540} y={2050} s={2.6} lung />
        <Oi k={0.4} /></g>}
      {/* 20c · bà Tươi ngồi hàng đầu cúi gằm; hai bên vẫn cười */}
      {has("tuoi") && <g><g transform="translate(-540 -900) scale(2)"><GianDen /></g>
        <Roi who="d2" x={120} y={2040} s={2.4} quy e="happy" mat="cuoi" mieng="happy" nhin={6} />
        <Roi who="d5" x={980} y={2060} s={2.4} quy e="happy" mat="cuoi" mieng="happy" nhin={-6} />
        <Roi who="tuoi" x={540} y={2040} s={2.6} quy e="sad" mat="nham" mieng="sad" cui={34} dau={10} />
        <Oi k={0.45} /></g>}
      {/* 20d · cận mặt ông Tám giá Quan: không ngượng, hiền, nghiêm, nhìn xuống chiếu như nhìn luống */}
      {has("mat") && <g><g transform="translate(-540 -1100) scale(2.1)"><GianDen /></g>
        <Roi who="tamQuan" x={540} y={2380} s={3.4} khom={6} cui={14} mat="xuong" e="neutral" mieng="neutral" />
        <Quang x={540} y={1500} r={600} k={0.3} c="#FFC070" /><Oi k={0.45} /></g>}
      {/* 21 · Vận ngừng đàn, tay đè lên dây; phách im; cả đền quay lại nhìn cung văn */}
      {has("ngung") && <g><g transform="translate(-400 -900) scale(1.9)"><GianDen /></g>
        <Roi who="van" x={620} y={2040} s={2.7} quy e="determined" mat="mo" mieng="determined" nhin={-8} t={[470, 1710]} p={[690, 1730]} gt={1} gp={-1} dai={110} /><DanNguyet x={430} y={1730} s={1.2} r={-35} />
        <Roi who="van" x={620} y={2040} s={2.7} quy chiTay t={[470, 1710]} p={[690, 1730]} gt={1} gp={-1} dai={110} />
        {/* mấy cái đầu ở mép dưới ngoái lại */}<Roi who="d3" x={120} y={2040} s={2.0} quy lung dau={-16} /><Roi who="d7" x={980} y={2060} s={2.0} quy lung dau={14} />
        <Oi k={0.45} /></g>}
      {/* 21b · cận Vận gằn "Đừng cười. Để tôi hát lại." (nói) */}
      {has("gan") && <g><g transform="translate(-540 -1100) scale(2.1)"><GianDen /></g>
        <Roi who="van" x={540} y={2165} s={3.4} quy e="determined" mat="mo" mieng="determined" o={has("noi") ? noi : 0} nhin={-4} dau={-3} />
        <Oi k={0.5} /></g>}
      {/* 22d · "xin Ngài xem đường cày": ông Tám giá Quan đứng chiếu dáng cày nhìn xuống, Vận gõ phách hát, nến sáng */}
      {has("xinNgai") && <g><GianDen />
        <KhungHau vanDan={false} vanPhach vanMat="nham" />
        <TamCay x={540} y={1600} s={1.75} />
        <Quang x={540} y={1200} r={700} k={0.35} c="#FFC070" /><Oi k={0.4} /></g>}
      {/* 23 · cả đền im: điện thoại hạ xuống, mặt ngẩn; lưng ông Tám tiền cảnh */}
      {has("im") && <g><rect x={-300} y={-300} width={1680} height={2600} fill={VOI} />{[60, 1020].map((c) => <rect key={c} x={c - 30} y={-300} width={60} height={1700} fill={GO} stroke={L} strokeWidth={5} />)}<rect x={200} y={200} width={680} height={1200} fill="#D8E4EC" stroke={GO} strokeWidth={30} />
        <path d="M-300 1300 H1380 V2400 H-300Z" fill="#9A5A3A" />
        <DamXem kieu="im" y={1500} />
        <TamCay x={540} y={2050} s={2.6} lung />
        <Oi k={0.45} /></g>}
      {/* 23b · bà cụ cạnh chiếu bỏ điện thoại xuống chiếu */}
      {has("baCu") && <g><g transform="translate(-200 -900) scale(1.9)"><GianDen /></g>
        <Roi who="cu" x={420} y={2040} s={2.7} quy e="sad" mat="xuong" mieng="sad" nhin={6} p={[640, len(f, 0, 50, 1590, 1770)]} gp={-1} dai={110} /><DienThoai x={640} y={len(f, 0, 50, 1590, 1770) - 20} s={0.3} r={len(f, 0, 50, -10, 70)} sang={0.2}><rect x={-160} y={-330} width={320} height={660} rx={20} fill="#1E1E24" /></DienThoai>
        <Roi who="cu" x={420} y={2040} s={2.7} quy chiTay p={[640, len(f, 0, 50, 1590, 1770)]} gp={-1} dai={110} />
        <Oi k={0.45} /></g>}
      {/* 23c · ông Tám cúi đầu, hai tay vẫn ghì kiếm, bắt đầu bước (đường thứ nhất, từ trái sang) */}
      {has("buoc") && <g><GianDen />
        <KhungHau vanDan={false} vanPhach vanMat="nham" hauLui />
        <TamCay x={len(f, 0, 170, 300, 720)} y={1620} s={1.75} r={-40} khom={20} cui={14} />
        <path d={`M300 1680 H${len(f, 0, 170, 300, 720)}`} stroke="#C8A868" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
        <Oi k={0.4} /></g>}
      {/* 24b · đến cuối chiếu ông quay lại, đường thứ hai, thứ ba (nhìn chếch, ông đi sang trái) */}
      {has("quayLai") && <g><g transform="translate(-200 -300) scale(1.3)"><GianDen /></g>
        <path d="M200 1720 H900 M220 1800 H880" stroke="#C8A868" strokeWidth={7} strokeLinecap="round" opacity={0.7} /><path d={`M900 1880 H${len(f, 0, 170, 900, 300)}`} stroke="#C8A868" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
        <TamCay x={len(f, 0, 170, 900, 300)} y={1820} s={2.1} flip r={-40} khom={20} cui={14} />
        <Roi who="hau2" x={1020} y={1700} s={1.4} quy mat="xuong" mieng="neutral" nhin={-6} />
        <Oi k={0.4} /></g>}
      {/* 24c · không ai cười nữa, có người bắt đầu chắp tay (từ chiếu nhìn ra) */}
      {has("chap") && <g><rect x={-300} y={-300} width={1680} height={2600} fill={VOI} />{[60, 1020].map((c) => <rect key={c} x={c - 30} y={-300} width={60} height={1700} fill={GO} stroke={L} strokeWidth={5} />)}<rect x={200} y={200} width={680} height={1200} fill="#D8E4EC" stroke={GO} strokeWidth={30} />
        <path d="M-300 1300 H1380 V2400 H-300Z" fill="#9A5A3A" />
        <DamXem kieu="chap" y={1500} />
        <TamCay x={300} y={2050} s={2.4} lung />
        <Oi k={0.45} /></g>}
      {/* 25 · cô Thuý từ góc chiếu bước ra, quỳ xuống trước ông Tám, cúi đầu */}
      {has("quy") && <g><GianDen />
        <KhungHau vanDan={false} vanPhach hauLui />
        <TamCay x={660} y={1600} s={1.75} r={-30} khom={12} />
        <Roi who="thuy" x={330} y={1700} s={1.55} quy e="sad" mat="nham" mieng="neutral" cui={len(f, 10, 60, 0, 34)} dau={len(f, 10, 60, 0, 16)} t={[300, 1560]} p={[340, 1556]} gt={1} gp={-1} />
        <Oi k={0.4} /></g>}
      {/* 25b · cả hàng đầu quỳ theo (từ chiếu nhìn ra) */}
      {has("hangQuy") && <g><rect x={-300} y={-300} width={1680} height={2600} fill={VOI} />{[60, 1020].map((c) => <rect key={c} x={c - 30} y={-300} width={60} height={1700} fill={GO} stroke={L} strokeWidth={5} />)}<rect x={200} y={200} width={680} height={1200} fill="#D8E4EC" stroke={GO} strokeWidth={30} />
        <path d="M-300 1300 H1380 V2400 H-300Z" fill="#9A5A3A" />
        <DamXem kieu="quy" y={1500} />
        <Roi who="thuy" x={540} y={1720} s={1.9} quy cui={20} dau={16} e="sad" mat="nham" mieng="neutral" />
        <TamCay x={200} y={1980} s={2.3} lung />
        <Oi k={0.45} /></g>}
      {/* 26 · phát lộc: ông Tám quỳ bên thúng gạo, bốc từng nắm đặt vào tay người xem (lưng) */}
      {has("loc") && <g><GianDen />
        <KhungHau vanDan={false} vanPhach />
        <ThungGao x={420} y={1600} s={0.9} />
        <Roi who="tamQuan" x={600} y={1560} s={1.7} quy mat="xuong" mieng="neutral" nhin={-6} cui={8} t={[430, 1470]} p={[700, 1500]} gt={1} gp={-1} dai={70} />
        <Roi who="tamQuan" x={600} y={1560} s={1.7} quy chiTay cui={8} t={[430, 1470]} p={[700, 1500]} gt={1} gp={-1} dai={70} />
        <Roi who="d2" x={820} y={1720} s={1.8} quy lung t={[740, 1560]} p={[820, 1560]} gt={-1} gp={1} dai={80} /><Roi who="d1" x={200} y={1740} s={1.8} quy lung /><Roi who="cu" x={520} y={1760} s={1.9} quy lung />
        <Oi k={0.4} /></g>}
      {/* 26b · bà Tươi nhận nắm gạo, ngồi xuống, khóc */}
      {has("tuoiKhoc") && <g><g transform="translate(-540 -900) scale(2)"><GianDen /></g>
        <Roi who="tuoi" x={540} y={2040} s={2.7} quy e="cry" mat="khoc" mieng="cry" cui={8} nhin={2} t={[480, 1710]} p={[600, 1710]} gt={1} gp={-1} dai={110} /><NamGao x={540} y={1690} s={0.5} r={0} da={DA_TUOI} ao="#5A4A5E" />
        <Oi k={0.45} /></g>}
      {/* 26c · cận bà Tươi nghẹn "Ông ơi, tôi bắt ông khất lâu quá" (nói) */}
      {has("tuoiNoi") && <g><g transform="translate(-300 -1000) scale(2.1)"><GianDen /></g>
        <Roi who="tuoi" x={480} y={2130} s={3.2} quy e="cry" mat="khoc" mieng="cry" o={has("noi") ? noi : 0} nhin={6} dau={6} />
        <Oi k={0.45} /></g>}
      {has("bia") && null}
    </g>
  );
};

export const DEN_BG: Record<string, BgTap> = {
  ongTamDen: {
    label: "Trong đền làng (dựng): gian giữa nhìn thẳng ban Quan Đệ Tam trắng bạc, tường vôi ngà, cột gỗ sẫm, chiếu cói; canh hầu (thanh đồng quỳ y≈1440, đứng y≈1600)",
    variants: { bia: "bìa: ông Tám giá Quan dáng cày, cả đền cười, Vận ngừng đàn", mo: "cảnh 1 như bìa", hat: "cận Vận nhắm mắt gõ phách hát", noiXua: "hồi ức: ông nội cung văn ôm đàn, ông Tám 30 nghe", thuy: "cô Thuý rót nước, ông Tám bệt hiên, bà Tươi", thuy1: "cận cô Thuý", tam1: "cận ông Tám lúng túng", thuy2: "cận cô Thuý chén nước", khaiDan: "cô Thuý trùm khăn khai đàn, ông Tám góc chiếu", dong: "nhìn ra cửa: làng đến đông, điện thoại", ghe: "cô Thuý ghé tai ông Tám", vang: "cận ông Tám khẽ Vâng", khan: "ông Tám trùm khăn phủ diện", ao: "khai khăn: áo trắng thêu rồng, trao kiếm", cuoi: "cả đền cười, điện thoại giơ, lưng ông Tám", tuoi: "bà Tươi hàng đầu cúi gằm", mat: "cận mặt ông Tám nhìn xuống chiếu", ngung: "Vận ngừng đàn tay đè dây", gan: "cận Vận gằn Đừng cười", xinNgai: "ông Tám đứng chiếu, Vận gõ phách hát", im: "cả đền im, điện thoại hạ", baCu: "bà cụ bỏ điện thoại xuống", buoc: "ông đi đường cày thứ nhất qua chiếu", quayLai: "quay lại, đường hai, ba", chap: "người xem chắp tay", quy: "cô Thuý quỳ trước ông Tám", hangQuy: "cả hàng đầu quỳ theo", loc: "phát lộc gạo từ thúng", tuoiKhoc: "bà Tươi nhận gạo khóc", tuoiNoi: "cận bà Tươi nghẹn", noi: "người chính mở miệng theo giọng" },
    render: (v) => <DenBg variant={v} />,
  },
};
export const _den_dung = { vach };
