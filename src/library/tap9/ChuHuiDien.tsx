import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AnhRaDong, BanMuoi, ChieuHoa, CuaCuon, DanNguyet, DtNho, GachHoa, MamLe, MetNa, Nen, Oi, Quang, r01, SoHui, Suong, useHas, XapTien } from "./ChuHuiChung";
import { DO, KH, L, len, NGOC, NGOC_D, Roi, useNoi, useUid, vach } from "./ChuHuiNguoi";

/* ĐIỆN CÔ THIỀNG: gian dưới nhà ống hai tầng ngay đầu chợ thị trấn (Chi Lăng, dựng): tường sơn xanh ngọc nhạt, trần bê tông quét vôi, đèn tuýp, quạt trần;
 * ban Chầu Mười sơn vàng nghệ chính giữa, khám rèm vàng, dải led đỏ; vách trái: ảnh ra đồng lồng khung, lịch tờ, quạt treo tường; bên phải: cửa cuốn mở ra mặt chợ;
 * nền gạch hoa xi măng, chiếu cói hoa đỏ. Mâm lễ bày bán ở ghế dài góc trái. Bảng màu: vàng nghệ, đỏ led, xanh ngọc, nâu gỗ.
 * Hai hướng nhìn: Dien = nhìn vào ban (người ngồi chiếu quay lưng); DienNguoc = nhìn từ ban ra cửa (con nhang ngồi quay mặt vào). */
type Gio = "sang" | "trua" | "toi" | "dem" | "le";
type DP = { gio?: Gio; so?: "ban" | "trong" | "khong"; cua?: number; mam?: boolean; khoi?: boolean };
const toiGio = (g: Gio) => g === "toi" || g === "dem" || g === "le";

/** gian điện nhìn thẳng ban (ban x 540, mép trước y 1000). Chiếu từ y 1230. */
export const Dien: React.FC<DP> = ({ gio = "trua", so = "ban", cua = 1, mam = true, khoi = true }) => {
  const f = useCurrentFrame(), toi = toiGio(gio), id = useUid();
  const ngoai = gio === "sang" ? ["#B8C8CC", "#D8E0DC"] : gio === "trua" ? ["#F2E8C8", "#E8D8A8"] : ["#121826", "#1E2638"];
  return (
    <g>
      <Nen c={toi ? ["#0E0C12", "#16141C"] : ["#3A342E", "#4A403A"]} y={1200} />
      {/* trần bê tông quét vôi, dầm, đèn tuýp, quạt trần */}
      <path d="M-300 -300 H1380 V250 H-300Z" fill={toi ? "#2A2A30" : "#E2DED4"} /><path d="M-300 210 H1380 V250 H-300Z" fill={toi ? "#1E1E24" : "#C8C2B6"} />
      <g transform="translate(300 120)"><rect x={-120} y={-10} width={240} height={20} rx={8} fill={gio === "dem" ? "#5A5A60" : "#F8F8F2"} stroke={L} strokeWidth={4} />{gio === "toi" && <Quang x={0} y={60} r={360} k={0.45} c="#E8F2FF" />}</g>
      <g transform="translate(760 150)"><path d="M0 -150 V-20" stroke={L} strokeWidth={8} /><ellipse cx={0} cy={-10} rx={24} ry={12} fill="#D8D0C0" stroke={L} strokeWidth={4} />{[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={0} rx={130} ry={10} fill={toi ? "#6A6460" : "#CFC8BA"} stroke={L} strokeWidth={3} transform={`rotate(${a + f * 9} 0 0) scale(1 0.35)`} />)}</g>
      {/* tường xanh ngọc, vệt ẩm, ổ điện */}
      <path d="M-300 250 H1380 V1160 H-300Z" fill={toi ? "#2E4A46" : NGOC} />
      {vach(7).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={320 + r01(i, 3) * 760} rx={40 + r01(i, 4) * 90} ry={14 + r01(i, 5) * 26} fill={toi ? "#243A36" : NGOC_D} opacity={0.35} />)}
      <path d="M-300 1080 H1380 V1160 H-300Z" fill={toi ? "#2A3430" : "#7A8A82"} />
      {/* cửa cuốn mở ra mặt chợ (phải) */}
      <g><rect x={880} y={330} width={420} height={830} fill={ngoai[0]} /><rect x={880} y={860} width={420} height={300} fill={ngoai[1]} />
        {gio === "sang" && <g><path d="M900 860 L1000 560 L1100 700 L1200 520 L1300 860Z" fill="#9AACAE" opacity={0.7} /><Suong y={820} k={0.7} /></g>}
        {gio === "trua" && <g>{[960, 1120].map((c) => <g key={c}><rect x={c - 60} y={900} width={140} height={140} fill="#8A6A44" stroke={L} strokeWidth={4} /><MetNa x={c + 10} y={900} s={0.38} /></g>)}<path d="M880 760 H1300" stroke="#C8302A" strokeWidth={30} /></g>}
        {toi && <g><circle cx={1100} cy={520} r={16} fill="#FFC870" /><Quang x={1100} y={520} r={220} k={0.5} c="#FFB050" /></g>}
        <CuaCuon x0={880} x1={1200} y0={330} y1={1160} ha={cua} toi={toi} />
        <path d="M860 320 V1160" stroke={L} strokeWidth={10} /><rect x={846} y={320} width={28} height={840} fill={toi ? "#3A4A46" : "#8AB2A8"} stroke={L} strokeWidth={4} /></g>
      {/* vách trái: ảnh ra đồng, lịch tờ, quạt treo tường */}
      <AnhRaDong x={110} y={540} s={0.46} />
      <g transform="translate(110 790)"><rect x={-60} y={-70} width={120} height={150} fill="#F4F0E6" stroke={L} strokeWidth={4} /><rect x={-60} y={-70} width={120} height={36} fill={DO} /><text x={0} y={30} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={62} fill={DO} textAnchor="middle">15</text><text x={0} y={66} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={600} fontSize={18} fill="#2A2A30" textAnchor="middle">Tháng Chạp</text></g>
      <g transform="translate(250 380)"><circle r={54} fill={toi ? "#4A4A50" : "#E8E4DA"} stroke={L} strokeWidth={5} />{vach(3).map((_, i) => <ellipse key={i} rx={40} ry={12} fill={toi ? "#5A5A60" : "#C8C8C0"} transform={`rotate(${i * 120 + f * 14})`} />)}<rect x={-10} y={50} width={20} height={40} fill="#C8C2B6" stroke={L} strokeWidth={3} /></g>
      <BanMuoi x={540} y={1000} s={0.8} so={so} khoi={khoi} toi={gio === "dem"} />
      {mam && <g><path d="M-40 1090 H250 V1110 H-40Z" fill="#6A4A2E" stroke={L} strokeWidth={5} /><path d="M0 1110 V1180 M220 1110 V1180" stroke={L} strokeWidth={10} /><MamLe x={110} y={1060} s={0.42} gia={false} /><MamLe x={180} y={1020} s={0.34} gia={false} /></g>}
      <GachHoa y0={1160} toi={toi} />
      <ChieuHoa q={[[90, 1230], [990, 1230], [1190, 1980], [-110, 1980]]} />
      {/* dép đôi ở cửa */}{[[960, 1250], [1010, 1290], [930, 1310]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${-20 + i * 15})`}>{[-12, 12].map((d) => <ellipse key={d} cx={d} rx={10} ry={26} fill={["#3A5AA8", "#C83A3A", "#2A2A2A"][i]} stroke={L} strokeWidth={2} />)}</g>)}
      {gio === "sang" && <g><path d="M880 330 L1200 330 L560 1700 L200 1600Z" fill="#E8F2FF" opacity={0.1} />{vach(10).map((_, i) => <circle key={i} cx={500 + ((r01(i, 2) * 500 + f * 0.6) % 500)} cy={600 + r01(i, 3) * 900} r={3} fill="#FFF" opacity={0.4} />)}</g>}
      {gio === "dem" && <rect x={-300} y={-300} width={1680} height={2600} fill="#06040C" opacity={0.42} />}
      {gio === "le" && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0E060A" opacity={0.3} /><Quang x={540} y={760} r={700} k={0.35} c="#FFC878" /></g>}
      {gio === "toi" && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0A14" opacity={0.15} />}
      <defs><radialGradient id={`${id}n`}><stop offset="0" stopColor="#FF7A4A" stopOpacity={0.25} /><stop offset="1" stopColor="#FF7A4A" stopOpacity={0} /></radialGradient></defs>
      {toi && <ellipse cx={540} cy={700} rx={500} ry={420} fill={`url(#${id}n)`} />}
    </g>
  );
};

/** hướng ngược: đứng sau ban nhìn ra cửa cuốn (mặt chợ). Cửa giữa x 240–840, y 380–1150. Con nhang ngồi chiếu quay mặt vào. */
export const DienNguoc: React.FC<{ gio?: Gio }> = ({ gio = "le" }) => {
  const toi = toiGio(gio);
  return (
    <g>
      <Nen c={toi ? ["#0E0C12", "#16141C"] : ["#3A342E", "#4A403A"]} y={1200} />
      <path d="M-300 -300 H1380 V250 H-300Z" fill={toi ? "#2A2A30" : "#E2DED4"} />
      <path d="M-300 250 H1380 V1160 H-300Z" fill={toi ? "#2E4A46" : NGOC} />
      <rect x={240} y={380} width={600} height={780} fill={toi ? "#121826" : "#D8E0DC"} />
      {!toi && <g><path d="M240 380 H840 V620 H240Z" fill="#C8D4D8" /><path d="M240 620 L330 470 L420 560 L520 430 L620 540 L720 450 L840 600 V620Z" fill="#9AAAA8" />{[[240, 600, "#E8D8B8"], [430, 560, "#D4C0B4"], [640, 590, "#CCD0D8"]].map(([x, y, c], i) => <g key={i}><rect x={x as number} y={y as number} width={200} height={1000 - (y as number)} fill={c as string} stroke={L} strokeWidth={4} /><rect x={(x as number) + 30} y={(y as number) + 40} width={140} height={90} fill="#5A6A7A" stroke={L} strokeWidth={3} /><rect x={(x as number) + 20} y={860} width={160} height={140} fill="#3A3430" /></g>)}<path d="M240 1000 H840 V1160 H240Z" fill="#7A7A80" /><path d="M240 1000 H840" stroke="#B8B2A6" strokeWidth={14} /><MetNa x={360} y={1060} s={0.3} /><MetNa x={720} y={1070} s={0.28} /></g>}
      {toi && <g><path d="M240 900 H840 V1160 H240Z" fill="#1A1E28" />{[[360, 980, "#8A6A44"], [700, 990, "#6A5A4A"]].map(([x, y, c], i) => <rect key={i} x={(x as number) - 70} y={y as number} width={140} height={120} fill={c as string} opacity={0.5} />)}<circle cx={620} cy={560} r={14} fill="#FFC870" /><Quang x={620} y={560} r={260} k={0.45} c="#FFB050" /></g>}
      <CuaCuon x0={240} x1={840} y0={380} y1={1160} ha={1} toi={toi} />
      {[200, 860].map((x) => <rect key={x} x={x} y={360} width={40} height={800} fill={toi ? "#3A4A46" : "#8AB2A8"} stroke={L} strokeWidth={5} />)}
      {/* vách hai bên: quạt cây, bình nước, giá dép */}
      <g transform="translate(100 900)"><path d="M0 0 V250" stroke={L} strokeWidth={10} /><circle r={70} fill={toi ? "#4A4A50" : "#E8E4DA"} stroke={L} strokeWidth={5} /><ellipse cy={250} rx={60} ry={14} fill="#2A2A30" /></g>
      <g transform="translate(980 1000)"><rect x={-50} y={-150} width={100} height={150} rx={20} fill="#9ACBE8" stroke={L} strokeWidth={5} opacity={0.85} /><rect x={-60} y={0} width={120} height={150} fill="#E8E4DA" stroke={L} strokeWidth={5} /></g>
      <GachHoa y0={1160} toi={toi} />
      <ChieuHoa q={[[120, 1220], [960, 1220], [1220, 2000], [-140, 2000]]} />
      {gio === "le" && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0E060A" opacity={0.28} /><Quang x={540} y={1500} r={800} k={0.32} c="#FFC878" /></g>}
    </g>
  );
};

/** khung phóng: điểm (cx, cy) của cảnh gốc về giữa khung, phóng k lần */
const Z: React.FC<{ cx: number; cy: number; k: number; children: React.ReactNode }> = ({ cx, cy, k, children }) => <g transform={`translate(${540 - cx * k} ${960 - cy * k}) scale(${k})`}>{children}</g>;

/** con nhang quay lưng ngồi chiếu nhìn về ban: n người, hàng từ y0 xuống */
const DongLung: React.FC<{ n: number; y0?: number; s?: number; bo?: number[] }> = ({ n, y0 = 1330, s = 1, bo = [] }) => {
  const C: [number, number][] = [[200, 0], [880, 6], [330, 50], [760, 56], [140, 120], [940, 126], [450, 110], [640, 116], [250, 220], [830, 226], [540, 210], [60, 260], [1030, 266], [380, 330], [700, 336]];
  return <g>{C.slice(0, n).map(([x, dy], i) => bo.includes(i) ? null : <Roi key={i} who={KH[(i + 1) % 8]} x={x} y={y0 + dy} s={s * (1 + dy / 520)} quy lung />)}</g>;
};
/** con nhang quay mặt ngồi chiếu (hướng ngược) */
const DongMat: React.FC<{ n: number; y0?: number; s?: number; e?: "neutral" | "sad"; ghi?: boolean }> = ({ n, y0 = 1260, s = 0.9, e = "neutral", ghi }) => {
  const C: [number, number][] = [[260, -10], [540, -20], [820, -6], [130, 80], [400, 70], [680, 76], [950, 84], [260, 180], [540, 170], [820, 186]];
  return <g>{C.slice(0, n).map(([x, dy], i) => <Roi key={i} who={KH[(i + 3) % 8]} x={x} y={y0 + dy} s={s * (1 + dy / 600)} quy e={e} mieng="neutral" mat={i % 3 === 0 ? "xuong" : "mo"} nhin={x < 540 ? 4 : -4} t={ghi && i % 3 === 1 ? [x - 30, y0 + dy - 150 * s] : undefined} p={ghi && i % 3 === 1 ? [x + 20, y0 + dy - 160 * s] : undefined} />)}
    {ghi && C.slice(0, n).map(([x, dy], i) => i % 3 === 1 ? <DtNho key={`d${i}`} x={x + 10} y={y0 + dy - 170 * s} s={0.8 * s} /> : null)}</g>;
};

const DienCanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Dien", variant);
  return (
    <g>
      {/* BÌA (khung 0): giá Chầu Mười áo vàng ngồi trước ban, sổ hụi mở trong lòng, ba mươi người ngồi kín chiếu quay lưng; chữ bìa nửa dưới */}
      {has("bia") && <g><Dien gio="le" so="khong" khoi /><Roi who="thiengGia" x={540} y={1330} s={1.35} quy e="neutral" mieng="neutral" mat="xuong" khongT khongP /><SoHui x={540} y={1240} s={0.3} mo r={0} /><Roi who="thiengGia" x={540} y={1330} s={1.35} quy chiTay dai={44} t={[470, 1250]} p={[610, 1250]} /><DongLung n={8} y0={1450} s={1.25} /><Oi k={0.55} /></g>}
      {/* 1 · giá Chầu Mười ngồi im trước ban, sổ mở trong lòng, nói; mặt cúi xuống sổ, đèn led đỏ hắt; người ngồi kín chiếu (quay lưng, tiền cảnh) */}
      {has("mo") && (() => { const k = len(f, 0, 160, 1.25, 1.34); return <Z cx={540} cy={1100} k={k}><Dien gio="le" so="khong" /><Roi who="thiengGia" x={540} y={1330} s={1.35} quy e="neutral" mieng="neutral" mat="xuong" o={noi * 0.6} khongT khongP /><SoHui x={540} y={1240} s={0.3} mo /><Roi who="thiengGia" x={540} y={1330} s={1.35} quy chiTay dai={44} t={[470, 1250]} p={[610, 1250]} /><DongLung n={6} y0={1470} s={1.2} /></Z>; })()}
      {/* 2c · tối canh trả nợ: cô Thiềng trùm khăn đỏ ngồi trước ban, chiếu không mâm lộc, người ngồi hai bên (góc lệch trái) */}
      {has("trum2") && <Z cx={420} cy={1050} k={1.15}><Dien gio="le" so="ban" /><Roi who="thiengTrum" x={540} y={1360} s={1.3} quy trum t={[490, 1280]} p={[590, 1280]} /><Roi who="cv" x={880} y={1420} s={1.25} quy e="neutral" mieng="neutral" nhin={-5} t={[850, 1260]} p={[930, 1230]} /><g transform="translate(890 1250) scale(0.42)"><DanNguyet x={0} y={0} r={-34} /></g><DongLung n={6} y0={1500} s={1.15} /></Z>}
      {/* 2d · giá Chầu áo vàng ngồi xa trước ban, đèn nến ấm, sau lưng ba mươi người (tiền cảnh tối) */}
      {has("giaXa") && <g><Dien gio="le" so="khong" /><Roi who="thiengGia" x={540} y={1300} s={1.0} quy e="neutral" mieng="neutral" mat="xuong" khongT khongP /><SoHui x={540} y={1236} s={0.22} mo /><Roi who="thiengGia" x={540} y={1300} s={1.0} quy chiTay dai={44} t={[490, 1240]} p={[592, 1240]} /><DongLung n={15} y0={1400} s={1.05} /><Oi k={0.6} /></g>}
      {/* 4b · sáng: Ngoãn đứng lau ban Chầu sơn vàng, cô Thiềng ngồi chiếu têm trầu (cơi trầu), quay mặt ra */}
      {has("lau") && (() => { const k = Math.sin(f / 6) * 18; return <Z cx={560} cy={1020} k={1.3}><Dien gio="sang" so="ban" /><Roi who="ngoanLen" x={720} y={1420} s={1.3} lung p={[600 + k, 930]} t={[700, 1100]} gp={1} /><g transform={`translate(${600 + k} 930)`}><path d="M-26 -12 Q0 -20 26 -10 L22 14 Q0 20 -24 12Z" fill="#E8E2D0" stroke={L} strokeWidth={4} /></g><Roi who="thieng" x={330} y={1470} s={1.15} quy e="neutral" mieng="neutral" mat="xuong" nhin={3} t={[300, 1350]} p={[380, 1350]} /><g transform="translate(340 1380)"><ellipse rx={56} ry={16} fill="#8A5A2A" stroke={L} strokeWidth={3} />{vach(4).map((_, i) => <ellipse key={i} cx={-30 + i * 20} cy={-8} rx={10} ry={6} fill="#3E7A2E" stroke={L} strokeWidth={1.6} />)}</g></Z>; })()}
      {/* 5 · họp hụi: trưa, ba mươi người ngồi kín chiếu, tiền chất giữa chiếu, cô Thiềng ngồi đầu chiếu ghi sổ (hướng ngược: thấy mặt mọi người) */}
      {has("hop") && <g><DienNguoc gio="trua" /><DongMat n={10} y0={1300} s={1.1} /><XapTien x={540} y={1560} s={0.9} n={7} m="xanh" /><XapTien x={660} y={1600} s={0.8} n={5} m="cam" r={12} /><XapTien x={430} y={1610} s={0.8} n={6} m="xanh" r={-10} /><Roi who="thieng" x={860} y={1960} s={1.6} quy lung t={[760, 1800]} /><Oi k={0.35} /></g>}
      {/* 5b · cô Thiềng đứng đặt cuốn sổ bìa nâu lên ban, chắp tay vái (quay lưng, cận ban) */}
      {has("datSo") && (() => { const v = Math.max(0, Math.sin(f / 14)) * 14; return <Z cx={540} cy={980} k={1.55}><Dien gio="trua" so="ban" /><Roi who="thieng" x={540} y={1470} s={1.35} lung dau={0} cui={v} t={[520, 1080 + v]} p={[560, 1080 + v]} gt={1} gp={-1} /></Z>; })()}
      {/* 5c · cô Thiềng ngồi chiếu cạnh đống tiền, cười hiền, nói */}
      {has("thieng") && <Z cx={540} cy={1150} k={1.55}><Dien gio="trua" so="ban" /><Roi who="thieng" x={540} y={1500} s={1.4} quy e="happy" mieng="happy" o={noi * 0.7} nhin={-3} t={[440, 1420]} p={[650, 1420]} /><XapTien x={680} y={1460} s={0.5} n={6} /><SoHui x={410} y={1450} s={0.26} r={-8} /></Z>}
      {/* 6b · một chị vừa hốt hụi ngồi đếm tiền trả lễ, cô Thiềng đưa mâm lễ tạ */}
      {has("tra") && <Z cx={540} cy={1180} k={1.4}><Dien gio="trua" so="ban" /><Roi who="k2" x={360} y={1500} s={1.3} quy e="neutral" mieng="neutral" mat="xuong" t={[400, 1390]} p={[470, 1400]} /><XapTien x={440} y={1400} s={0.42} n={6} r={-10} /><Roi who="thieng" x={740} y={1500} s={1.3} quy e="happy" mieng="happy" nhin={-5} t={[620, 1400]} p={[700, 1410]} /><MamLe x={600} y={1440} s={0.42} /></Z>}
      {/* 6c · cô Thiềng nghiêng người nói nhỏ với chị con nhang, tay đặt lên tay chị */}
      {has("nhac") && <Z cx={600} cy={1150} k={1.6}><Dien gio="toi" so="ban" /><Roi who="k5" x={420} y={1500} s={1.35} quy e="sad" mieng="neutral" mat="xuong" nhin={4} /><Roi who="thieng" x={720} y={1500} s={1.4} quy e="neutral" mieng="neutral" o={noi * 0.55} nhin={-6} dau={-6} t={[520, 1390]} /></Z>}
      {/* 6d · ông cụ đưa xấp tiền gửi cô Thiềng giữ hộ; cô cất vào két sắt nhỏ dưới gầm ban */}
      {has("gui") && <Z cx={540} cy={1160} k={1.45}><Dien gio="trua" so="ban" /><g transform="translate(700 1300)"><rect x={-80} y={-130} width={160} height={130} rx={6} fill="#4A5058" stroke={L} strokeWidth={5} /><circle cx={30} cy={-66} r={22} fill="#8A9098" stroke={L} strokeWidth={4} /><rect x={-60} y={-110} width={40} height={30} fill="#2A2E34" /></g><Roi who="k4" x={380} y={1500} s={1.3} quy e="happy" mieng="happy" nhin={5} t={[480, 1390]} /><XapTien x={520} y={1390} s={0.45} n={8} r={8} /><Roi who="thieng" x={680} y={1520} s={1.3} quy e="happy" mieng="happy" nhin={-5} t={[560, 1400]} p={[700, 1300]} /></Z>}
      {/* 7c · tối điện vắng: cô Thiềng nắm hai tay Ngoãn hứa (hai người quỳ chiếu, đối nhau) */}
      {has("hua") && <Z cx={540} cy={1120} k={1.6}><Dien gio="toi" so="ban" /><Roi who="ngoanLen" x={380} y={1480} s={1.35} quy e="happy" mieng="neutral" nhin={5} t={[500, 1370]} p={[520, 1380]} /><Roi who="thieng" x={700} y={1480} s={1.35} quy e="happy" mieng="happy" nhin={-5} t={[540, 1370]} p={[560, 1380]} /></Z>}
      {/* 8 · trưa vắng: Chĩnh áo khoác da ngồi bệt giữa chiếu, cúi xem điện thoại (ánh xanh đỏ hắt lên mặt) */}
      {has("trua") && <g><Dien gio="trua" so="ban" /><Roi who="chinh" x={560} y={1640} s={1.6} ngoi e="neutral" mieng="neutral" mat="xuong" dau={6} t={[530, 1440]} p={[600, 1440]} /><DtNho x={566} y={1430} s={1.3} mau={Math.floor(f / 6) % 2 ? "#3AD88A" : "#FF5A4A"} /><Oi k={0.4} /></g>}
      {/* 8d · Chĩnh ngồi chiếu, quay ra nói to với mấy bà con nhang, tay chỉ lên ban */}
      {has("chinh") && <Z cx={560} cy={1120} k={1.35}><Dien gio="trua" so="ban" /><Roi who="k3" x={230} y={1520} s={1.15} quy lung /><Roi who="k7" x={880} y={1540} s={1.15} quy lung /><Roi who="chinh" x={560} y={1520} s={1.4} quy e="happy" mieng="happy" o={noi * 0.8} nhin={-4} t={[450, 1100]} gt={-1} p={[640, 1420]} /></Z>}
      {/* 9 · cô Thiềng áp điện thoại vào tai, tay kia xua, chị vừa hốt đứng chờ ở cửa */}
      {has("goi") && <Z cx={600} cy={1100} k={1.35}><Dien gio="trua" so="ban" /><Roi who="k6" x={900} y={1440} s={1.3} e="sad" mieng="neutral" nhin={-6} them={{ tap: "chuHuiAoPhao" }} /><Roi who="thieng" x={560} y={1480} s={1.35} e="happy" mieng="happy" nhin={6} t={[478, 1092]} p={[700, 1140]} gt={-1} /><DtNho x={476} y={1084} s={0.75} /></Z>}
      {/* 10b · cận chân ban, sáng sớm điện tối: cuốn sổ hụi nằm úp dưới chiếu; trên ban, chỗ đặt sổ trống */}
      {has("roi") && <Z cx={540} cy={1120} k={1.7}><Dien gio="sang" so="trong" cua={0.5} khoi={false} /><rect x={-300} y={-300} width={1680} height={2600} fill="#0A1018" opacity={0.35} /><SoHui x={540} y={1300} s={0.36} up r={14} sx={1} /><Quang x={540} y={1300} r={260} k={0.4} c="#CDE0F0" /></Z>}
      {/* 11 · cô Thiềng đứng ở cửa cuốn, ôm cuốn sổ vào ngực; Ngoãn cầm giẻ đứng bên */}
      {has("om") && <Z cx={720} cy={1060} k={1.4}><Dien gio="sang" so="trong" khoi={false} /><Roi who="ngoanLen" x={600} y={1500} s={1.35} e="sad" mieng="neutral" nhin={6} /><Roi who="thieng" x={880} y={1500} s={1.35} e="sad" mieng="sad" mat="xuong" khongT khongP them={{ tap: "chuHuiAoPhao" , shirt: "#3A3A4A" }} /><SoHui x={880} y={1080} s={0.3} r={-4} /><Roi who="thieng" x={880} y={1500} s={1.35} chiTay t={[836, 1070]} p={[920, 1060]} them={{ shirt: "#3A3A4A" }} /></Z>}
      {/* 11b · cô Thiềng quỳ, cất sổ vào ngăn kéo gầm ban, tra chìa khóa (quay lưng) */}
      {has("ngan") && <Z cx={540} cy={1180} k={1.7}><Dien gio="sang" so="trong" khoi={false} /><g transform="translate(540 1150)"><rect x={-150} y={-60} width={300} height={70} fill="#A8781E" stroke={L} strokeWidth={5} /><rect x={-150} y={10} width={300} height={40} fill="#6A4A12" stroke={L} strokeWidth={4} /><circle cx={0} cy={30} r={8} fill="#E8D070" /></g><SoHui x={540} y={1188} s={0.2} r={0} sx={1.4} /><Roi who="thieng" x={540} y={1520} s={1.35} quy lung t={[510, 1200]} p={[560, 1180]} them={{ shirt: "#3A3A4A" }} /></Z>}
      {/* 12c · đêm: cô Thiềng ngồi im trên chiếu, điện thoại úp trong lòng; Ngoãn đứng dậy ra về; ngoài cửa cuốn trống trơn */}
      {has("imToi") && <g><Dien gio="toi" so="khong" /><Roi who="thieng" x={480} y={1560} s={1.4} quy e="sad" mieng="sad" mat="xuong" tham t={[450, 1430]} p={[520, 1430]} /><DtNho x={485} y={1428} s={0.9} mau="#FF5A5A" /><Roi who="ngoan" x={880} y={1520} s={1.35} lung /><Oi k={0.5} /></g>}
      {/* 22 · tối canh trả nợ: điện chật người, cung văn ôm đàn nguyệt bên chiếu, chiếu trước ban trống trơn, không mâm lộc */}
      {has("canh") && <g><Dien gio="le" so="ban" mam={false} /><Roi who="cv" x={880} y={1400} s={1.15} quy e="neutral" mieng="neutral" nhin={-5} t={[850, 1250]} p={[930, 1220]} /><g transform="translate(890 1240) scale(0.4)"><DanNguyet x={0} y={0} r={-34} rung /></g><DongLung n={15} y0={1520} s={1.05} /><Oi k={0.5} /></g>}
      {/* 22b · cô Thiềng trùm khăn đỏ ngồi một mình trước ban (cận, nến lay) */}
      {has("trum") && <Z cx={540} cy={1120} k={1.65}><Dien gio="le" so="ban" mam={false} /><Roi who="thiengTrum" x={540} y={1400} s={1.35} quy trum t={[490, 1320]} p={[590, 1320]} /></Z>}
      {/* 23 · khăn mở: giá Chầu Mười áo vàng ngồi thẳng, hai tay đặt gối; bà Mến chắp tay ngồi cạnh chiếu (trái) */}
      {has("khai") && (() => { const kh = len(f, 0, 40, 0, 1); return <Z cx={540} cy={1120} k={1.4}><Dien gio="le" so="ban" mam={false} /><Roi who="thiengGia" x={540} y={1400} s={1.3} quy e="neutral" mieng="neutral" mat="mo" t={[470, 1340]} p={[610, 1340]} /><g opacity={1 - kh}><path d={`M420 ${1060 - kh * 200} Q540 ${1000 - kh * 200} 660 ${1060 - kh * 200} L670 1160 H410Z`} fill={DO} /></g><Roi who="baMen" x={250} y={1470} s={1.2} quy e="neutral" mieng="neutral" nhin={6} t={[290, 1340]} p={[300, 1330]} /></Z>; })()}
      {/* 23b · giá Chầu cầm cuốn sổ từ ban xuống, mở ra trong lòng */}
      {has("layso") && (() => { const t = len(f, 0, 60, 0, 1), sy = 1000 + t * 260; return <Z cx={540} cy={1140} k={1.6}><Dien gio="le" so="khong" mam={false} /><Roi who="thiengGia" x={540} y={1420} s={1.3} quy e="neutral" mieng="neutral" mat="xuong" khongT khongP /><SoHui x={540} y={sy} s={0.28} mo={t > 0.6} r={(1 - t) * -10} /><Roi who="thiengGia" x={540} y={1420} s={1.3} quy chiTay dai={44} t={[472, sy + 10]} p={[608, sy + 10]} /></Z>; })()}
      {/* 23c · cận giá Chầu: mặt cúi, nghiêm, buồn; sổ mở; nói */}
      {has("giaNoi") && <Z cx={540} cy={1150} k={2.0}><Dien gio="le" so="khong" mam={false} /><Roi who="thiengGia" x={540} y={1420} s={1.3} quy e="neutral" mieng="neutral" mat="xuong" o={noi * 0.55} khongT khongP /><SoHui x={540} y={1300} s={0.28} mo /><Roi who="thiengGia" x={540} y={1420} s={1.3} quy chiTay dai={44} t={[472, 1310]} p={[608, 1310]} /></Z>}
      {/* 24 · hướng ngược: cô đọc sổ (quay lưng, tiền cảnh), ba mươi người ngồi im quay mặt vào */}
      {has("doc") && <g><DienNguoc gio="le" /><DongMat n={10} y0={1300} s={1.1} e="sad" /><Roi who="thiengGia" x={540} y={1980} s={1.7} quy lung t={[470, 1820]} p={[620, 1820]} /><Oi k={0.5} /></g>}
      {/* 24b · cận đám người nghe: có người ghi số vào điện thoại; bà bán xôi (khăn quàng) giữa */}
      {has("ghi") && <Z cx={540} cy={1260} k={1.45}><DienNguoc gio="le" /><DongMat n={10} y0={1300} s={1.1} e="sad" ghi /></Z>}
      {/* 25c · Ngoãn ngồi tiền cảnh (quay lưng), giá Chầu trước mặt, ngón tay đặt trên sổ, nói */}
      {has("conNha") && <Z cx={560} cy={1140} k={1.5}><Dien gio="le" so="khong" mam={false} /><Roi who="thiengGia" x={540} y={1400} s={1.3} quy e="neutral" mieng="neutral" mat="xuong" o={noi * 0.55} khongT khongP /><SoHui x={540} y={1290} s={0.26} mo dong={4} /><Roi who="thiengGia" x={540} y={1400} s={1.3} quy chiTay dai={44} t={[520, 1280]} p={[608, 1300]} /><Roi who="ngoan" x={820} y={1720} s={1.6} quy lung /></Z>}
      {/* 26 · cô Thiềng (khăn chầu còn trên đầu) ngẩng lên nhìn Ngoãn, nước mắt chảy, nói */}
      {has("khoc") && <Z cx={540} cy={1120} k={1.9}><Dien gio="le" so="khong" mam={false} /><Roi who="thiengGia" x={540} y={1400} s={1.3} quy e="neutral" mieng="sad" mat="khoc" o={noi * 0.6} nhin={5} t={[480, 1310]} p={[600, 1320]} /><SoHui x={540} y={1330} s={0.24} mo /></Z>}
      {/* 26b · Chầu thăng: cô đổ sập xuống chiếu, ôm cuốn sổ; bà Mến đỡ vai */}
      {has("sap") && <Z cx={540} cy={1260} k={1.35}><Dien gio="le" so="khong" mam={false} /><g transform="rotate(-62 560 1520)"><Roi who="thiengGia" x={560} y={1520} s={1.3} quy e="sad" mieng="sad" mat="nham" t={[530, 1420]} p={[600, 1420]} /></g><SoHui x={560} y={1460} s={0.22} r={-30} /><Roi who="baMen" x={330} y={1560} s={1.2} quy e="sad" mieng="sad" nhin={6} p={[470, 1430]} /><DongLung n={4} y0={1700} s={1.2} /></Z>}
    </g>
  );
};

export const DIEN_BG: Record<string, BgTap> = {
  chuHuiDien: {
    label: "Điện cô đồng trong nhà ống đầu chợ (tập Cô đồng làm chủ hụi): ban Chầu Mười sơn vàng, khám rèm vàng, led đỏ, tường xanh ngọc, gạch hoa, chiếu cói hoa đỏ, cửa cuốn ra chợ; người vẽ sẵn",
    variants: { noi: "người chính mở miệng theo giọng cảnh", bia: "bìa: giá Chầu áo vàng ngồi, sổ mở, người quay lưng", mo: "cảnh 1: giá Chầu đọc sổ", trum2: "trùm khăn đỏ, cung văn", giaXa: "giá Chầu xa sau đám đông", lau: "Ngoãn lau ban, cô têm trầu", hop: "họp hụi (hướng ngược)", datSo: "cô đặt sổ lên ban vái", thieng: "cô ngồi cạnh tiền nói", tra: "trả lễ ba triệu", nhac: "cô nói nhỏ nhắc", gui: "gửi tiền, két sắt", hua: "cô nắm tay Ngoãn hứa", trua: "Chĩnh xem điện thoại", chinh: "Chĩnh nói với điện", goi: "cô nghe điện thoại xua tay", roi: "sổ úp dưới chiếu", om: "cô ôm sổ vào ngực", ngan: "cất sổ ngăn kéo", imToi: "cô ngồi im đêm", canh: "canh hầu không mâm lộc", trum: "trùm khăn cận", khai: "khai khăn áo vàng, bà Mến", layso: "giá lấy sổ", giaNoi: "cận giá nói", doc: "cô đọc sổ (hướng ngược)", ghi: "người nghe ghi số", conNha: "Còn nhà này", khoc: "cô khóc nói", sap: "cô đổ sập" },
    render: (v) => <DienCanh variant={v} />,
  },
};
