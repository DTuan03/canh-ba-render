import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { ChongAo, Quang, QuaCam, ToTien, useHas, VienKeo, Vong } from "./BonTiengChung";
import { Dang, KeoBay, SanGoc, tay } from "./BonTiengHau";
import { L, len, Roi, useNoi } from "./BonTiengNguoi";

/* GÓC ĐỀN: cột sơn then, cửa sổ chấn song nhìn ra sông; chỗ Vỹ và Bắp ngồi suốt bốn tiếng. Ánh nến hắt từ bên phải (ban thờ ngoài khung). */

/** điện thoại nhìn từ mặt lưng (Vỹ quay mặt về máy nên thấy lưng máy) */
const LungMay: React.FC<{ x: number; y: number; s?: number; r?: number; nam?: boolean }> = ({ x, y, s = 1, r = 0, nam }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${nam ? s * 0.42 : s})`} strokeLinejoin="round"><rect x={-36} y={-70} width={72} height={140} rx={12} fill="#3A4258" stroke={L} strokeWidth={5} />{nam ? <rect x={-29} y={-60} width={58} height={120} rx={6} fill="#15171E" /> : <g><rect x={-28} y={-62} width={28} height={36} rx={8} fill="#22283A" /><circle cx={-14} cy={-52} r={6} fill="#8AA0C8" /><circle cx={-14} cy={-36} r={6} fill="#8AA0C8" /></g>}</g>;

const GocBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Goc", variant), chop = 0.75 + 0.2 * Math.sin(f / 5) + 0.1 * Math.sin(f / 2.3);
  // Vỹ ngồi tựa cột bấm điện thoại, Bắp ngồi cạnh
  if (has("ngoi")) { const v = tay(420, 1660, 2.1), b = tay(815, 1670, 1.8), p = v(26, -108); return <SanGoc><Roi who="bap" x={815} y={1670} s={1.8} xep nhin={5} t={b(-66, -46)} p={b(66, -46)} /><Roi who="vy" x={420} y={1660} s={2.1} xep mat="xuong" cui={4} khongP t={v(-66, -46)} /><LungMay x={p[0] + 4} y={p[1] - 34} s={1.1} r={-6} /><Roi who="vy" x={420} y={1660} s={2.1} xep chiTay khongT p={p} /></SanGoc>; }
  // ông Đằng so dây ở tiền cảnh, hai bố con ngồi sau
  if (has("soDay")) { const v = tay(420, 1500, 1.5), b = tay(150, 1520, 1.35), d = tay(780, 1750, 2.25); return <SanGoc><Roi who="bap" x={150} y={1520} s={1.35} xep nhin={5} t={b(-66, -46)} p={b(66, -46)} /><Roi who="vy" x={420} y={1500} s={1.5} xep mat="xuong" khongP t={v(-66, -46)} /><LungMay x={v(24, -106)[0]} y={v(24, -106)[1] - 22} s={0.8} r={-6} /><Roi who="vy" x={420} y={1500} s={1.5} xep chiTay khongT p={v(24, -106)} /><Dang x={780} y={1750} s={2.25} mat="xuong" dau={4} p={d(26, -62 + Math.max(0, Math.sin(f / 9)) * 6)} /></SanGoc>; }
  // cô Miên xếp khăn áo thành chồng cao, Vỹ ngồi đếm
  if (has("dem")) { const v = tay(330, 1560, 1.65), k = Math.sin(f / 16) * 8; return <SanGoc><Roi who="vy" x={330} y={1560} s={1.65} xep nhin={6} mat="mo" t={v(-66, -46)} p={v(52, -96)} /><Roi who="mien" x={780} y={1560} s={1.75} quy mat="xuong" t={[670, 1424 + k]} p={[890, 1424 - k]} gt={-1} gp={1} /><ChongAo x={780} y={1690} s={0.95} /></SanGoc>; }
  // Vỹ ngước hỏi, bà Khuê đứng trả lời
  if (has("tuy")) { const v = tay(330, 1660, 2), k = tay(760, 1660, 1.95); return <SanGoc><Roi who="vy" x={330} y={1660} s={2} xep nhin={6} dau={5} e="surprised" mieng="neutral" t={v(-66, -46)} p={v(40, -120)} /><Roi who="khue" them={{ feet: "bare" }} x={760} y={1660} s={1.95} nhin={-6} dau={-4} e="happy" mat="mo" t={k(-10, -130)} p={k(42, -128)} /></SanGoc>; }
  // cận Vỹ: ghét chữ "tùy"
  if (has("ghet")) { const v = tay(500, 1860, 3.4); return <SanGoc><Roi who="vy" x={500} y={1860} s={3.4} xep nhin={-4} e="determined" mieng="sad" dau={-4} t={v(-66, -46)} p={v(66, -46)} /></SanGoc>; }
  // lửa mồi hắt sáng: Vỹ nắm chặt tay Bắp
  if (has("nam")) { const a = tay(350, 1800, 2.75), b = tay(800, 1800, 2.4); return <SanGoc k={0.55 * chop + 0.2} anh="#FF9A3A"><Roi who="bap" x={810} y={1800} s={2.4} xep nhin={5} mat="mo" t={[622, 1578]} p={b(66, -46)} gt={1} /><Roi who="vy" x={350} y={1800} s={2.75} xep mat="to" nhin={5} e="sad" t={a(-66, -46)} p={[606, 1560]} gp={1} /><Quang x={1100} y={1000} r={900} k={0.3 * chop} c="#FF9A3A" /></SanGoc>; }
  // Bắp ghé thì thầm: "Mẹ không sợ, bố."
  if (has("bap")) { const a = tay(190, 1760, 2.3), b = tay(660, 1830, 3.1); return <SanGoc k={0.5 * chop + 0.2} anh="#FF9A3A"><Roi who="vy" x={190} y={1760} s={2.3} xep mat="to" nhin={6} e="sad" t={a(-66, -46)} p={a(66, -46)} /><Roi who="bap" x={660} y={1830} s={3.1} xep nhin={-5} dau={-6} o={noi} t={b(-66, -46)} p={b(66, -46)} /></SanGoc>; }
  // Vỹ ngồi lại, nhìn xuống
  if (has("ngoiLai")) { const v = tay(470, 1800, 2.95), b = tay(890, 1640, 1.75); return <SanGoc><Roi who="bap" x={890} y={1640} s={1.75} xep nhin={5} t={b(-66, -46)} p={b(66, -46)} /><Roi who="vy" x={470} y={1800} s={2.95} xep mat="xuong" cui={4} e="sad" mieng="neutral" t={v(-20, -76)} p={v(22, -72)} /></SanGoc>; }
  // nghe đúng bài hát năm nào: Vỹ sững người
  if (has("sung")) { const v = tay(560, 1860, 3.3); return <SanGoc anh="#A8C8FF" k={0.45}><Roi who="vy" x={560} y={1860} s={3.3} xep mat="to" nhin={3} e="surprised" mieng="neutral" t={v(-66, -46)} p={v(66, -46)} /></SanGoc>; }
  // cô Miên đem lộc tới góc: tờ tiền và quả cam
  if (has("loc")) { const v = tay(270, 1690, 2.15), m = tay(760, 1690, 2.3); return <SanGoc><Roi who="vy" x={270} y={1690} s={2.15} xep nhin={6} e="surprised" mieng="neutral" mat="to" t={v(-66, -46)} p={v(66, -46)} /><Roi who="mien" x={760} y={1690} s={2.3} quy nhin={-6} o={noi} khongT khongP /><ToTien x={448} y={1448} s={0.95} r={-14} /><Roi who="mien" x={760} y={1690} s={2.3} chiTay quy t={[506, 1462]} p={[574, 1474]} gt={1} gp={-1} dai={70} /><QuaCam x={516} y={1400} s={0.8} />{void m}</SanGoc>; }
  // bà Khuê ngồi xuống cạnh Vỹ, nói về cái vòng; vòng nằm trong lòng bàn tay Vỹ
  if (has("khue")) { const v = tay(270, 1720, 2.35), k = tay(740, 1720, 2.45); return <SanGoc><Roi who="vy" x={270} y={1720} s={2.35} xep mat="mo" nhin={6} e="sad" mieng="neutral" t={v(-66, -46)} p={v(46, -96)} gp={-1} /><Vong x={v(46, -96)[0] + 2} y={v(46, -96)[1] - 18} s={0.62} dep={0.42} sang={0.4} /><Roi who="khue" x={740} y={1720} s={2.45} xep nhin={-5} o={noi} t={k(-66, -46)} p={k(66, -46)} /></SanGoc>; }
  // cận Vỹ, mắt ướt nhìn xuống cái vòng
  if (has("uot")) { const v = tay(520, 1850, 3.3); return <SanGoc anh="#A8C8FF" k={0.35}><Roi who="vy" x={520} y={1850} s={3.3} xep mat="xuong" cui={5} e="sad" nuocMat t={v(-16, -84)} p={v(20, -80)} /></SanGoc>; }
  // Cậu Bé ném kẹo tới góc: Bắp giơ tay bắt, cười
  if (has("keo")) { const a = tay(330, 1690, 2.05), b = tay(770, 1700, 2.1); return <SanGoc><KeoBay a={[1180, 700]} b={[560, 1500]} n={9} cao={300} s={0.95} /><Roi who="vy" x={330} y={1690} s={2.05} xep nhin={5} e="happy" mat="mo" t={a(-66, -46)} p={a(66, -46)} /><Roi who="bap" x={770} y={1700} s={2.1} xep mat="cuoi" cuoiTo e="happy" t={b(-88, -236)} p={b(90, -226)} gt={-1} gp={1} />{[[540, 1668, "#F2425A", 20], [610, 1700, "#4EB0E8", -30], [980, 1660, "#6AC04E", 60], [120, 1690, "#F6B62E", 10], [480, 1716, "#6AC04E", 80]].map(([x, y, c, r], i) => <VienKeo key={i} x={x as number} y={y as number} c={c as string} r={r as number} s={0.8} />)}</SanGoc>; }
  // cận Bắp cười mà mắt ướt
  if (has("bapUot")) { const b = tay(560, 1850, 3.3); return <SanGoc><Roi who="bap" x={560} y={1850} s={3.3} xep mat="cuoi" e="happy" cuoiTo nuocMat t={b(-30, -86)} p={b(30, -86)} /></SanGoc>; }
  // chỗ tựa cột trống: điện thoại nằm lại, Bắp nhìn theo bố
  if (has("trong")) { const b = tay(815, 1670, 1.8); return <SanGoc><LungMay x={420} y={1620} s={1.35} r={0} nam /><Roi who="bap" x={815} y={1670} s={1.8} xep nhin={6} dau={4} e="happy" mat="mo" t={b(-22, -96)} p={b(22, -96)} /></SanGoc>; }
  void len;
  return <SanGoc />;
};
export const GOC: Record<string, BgTap> = {
  bonTiengGoc: {
    label: "Góc đền bà Khuê (dựng): cột sơn then vân mây vàng, tường lam khói, cửa sổ chấn song nhìn sông đêm và hàng cau (ngồi y≈1660, s 2.1)",
    variants: { ngoi: "Vỹ bấm điện thoại, Bắp ngồi cạnh", soDay: "ông Đằng so dây ở tiền cảnh", dem: "cô Miên xếp mười hai bộ khăn áo", tuy: "bà Khuê đứng nói với Vỹ", ghet: "cận Vỹ", nam: "nắm tay con, lửa hắt", bap: "Bắp thì thầm", ngoiLai: "Vỹ ngồi lại, nhìn xuống", sung: "cận Vỹ sững người", loc: "cô Miên đem lộc", khue: "bà Khuê nói về cái vòng", uot: "cận Vỹ mắt ướt", keo: "bắt kẹo Cậu Bé", bapUot: "cận Bắp cười mắt ướt", trong: "góc cột trống", noi: "mở miệng theo giọng" },
    render: (v) => <GocBg variant={v} />,
  },
};
