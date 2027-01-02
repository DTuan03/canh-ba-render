import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { CongDen, DaiToi, De, MaiDen, Oi, Quang, Thuoc, Tre, Troi, XeMay, DanNguyet, useHas, r01 } from "./DongTinhChung";
import { clampX, Roi, useNoi, vach } from "./DongTinhNguoi";

/* NGOÀI ĐỀN BÀ SA, VEN ĐÊ (dựng): đê cỏ chạy ngang phía sau (y≈760), lũy tre trên đê, đền một gian hai chái mái ngói rêu tường vôi xanh ngọc ở chân đê,
 * sân gạch trước đền, cổng gạch nhỏ biển "ĐỀN MẪU" bên trái, đường đất ngang trước cổng. Người đứng sân y≈1560 (s 1.3), ngồi thềm đền y≈1420. */
type Gio = "ngay" | "chieu" | "som" | "dem" | "toi";
const Canh: React.FC<{ g: Gio; children?: React.ReactNode; sang?: boolean; suong?: boolean }> = ({ g, children, sang, suong }) => { const f = useCurrentFrame(), dem = g === "dem"; return <g>
  <Troi g={g} y={1000} mx={820} my={240} />
  <De y={760} y1={1260} toi={dem} />
  {[-120, 1180].map((x, i) => <g key={i} transform={`translate(${x} 790)`}><Tre s={0.9} toi={dem} lay={Math.sin(f / 24 + i)} n={6} /></g>)}
  <g transform="translate(60 790)"><Tre s={0.55} toi={dem} lay={Math.sin(f / 26)} n={4} /></g>
  <MaiDen x0={150} y0={1330} s={0.86} dem={dem} sang={sang} />
  <rect x={-300} y={1290} width={1680} height={1100} fill={dem ? "#3A2E28" : "#9A6E52"} />{vach(9).map((_, i) => <path key={i} d={`M-300 ${1400 + i * i * 10} H1380`} stroke={dem ? "#2A201C" : "#7A5240"} strokeWidth={3} opacity={0.7} />)}
  {suong && <g>{vach(5).map((_, i) => <ellipse key={i} cx={200 + i * 240 + Math.sin(f / 40 + i) * 40} cy={1200 + r01(i, 61) * 300} rx={360} ry={70} fill="#FFF" opacity={0.18} />)}</g>}
  {children}
  <Oi k={dem ? 0.5 : 0.22} />
</g>; };
const NgoaiBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Ngoai", variant);
  // ban ngày, thẻ: đền ven đê, lũy tre, người đi xe đạp trên đê xa
  if (has("ngay")) return <Canh g="ngay"><CongDen x={150} y={1680} s={0.5} /><DaiToi y={0} h={620} k={0.5} />
    <g transform={`translate(${(f * 1.4) % 1500 - 200} 760) scale(0.3)`}><Roi who="k2" x={0} y={0} s={1} khongT khongP /></g>
  </Canh>;
  // cổng đền lũy tre đêm: đèn vàng, trăng (cảnh mời theo dõi)
  if (has("congDem")) return <Canh g="dem" sang><CongDen x={540} y={1620} s={1.15} dem den /></Canh>;
  // Dịu (áo thường, tóc dài) ngồi bậc thềm đền ban ngày kể lại với tôi (nói)
  if (has("ke")) return <Canh g="chieu">
    <Roi who="diu" x={520} y={1480} s={1.5} ngoi e="sad" mieng="neutral" mat="mo" nhin={-4} dau={4} o={noi} t={[440, 1300]} p={[600, 1300]} gt={-1} gp={1} />
  </Canh>;
  // ông Vịnh ngồi hiên đền ban ngày, đàn nguyệt bên, kể (nói)
  if (has("vinhKe")) return <Canh g="chieu">
    <Roi who="vinh" x={560} y={1480} s={1.5} ngoi e="neutral" mieng="neutral" mat="mo" nhin={-5} dau={2} o={noi} t={[460, 1300]} p={[640, 1310]} gt={-1} gp={1} />
    <DanNguyet x={820} y={1420} s={0.75} r={-16} />
  </Canh>;
  // đêm giữa giá Cô: ông Toản ra sân châm thuốc, tay run; mẹ Dịu đứng ở cửa đền nhìn theo
  if (has("sanThuoc")) { const lua = interpolate(f, [20, 50, 80], [0, 1, 0.3], clampX); return <Canh g="dem" sang>
    <Roi who="me" x={560} y={1340} s={0.75} e="sad" mieng="neutral" mat="mo" nhin={6} t={[530, 1200]} p={[590, 1200]} gt={-1} gp={1} />
    <Roi who="toan" x={300} y={1660} s={1.55} e="neutral" mieng="neutral" mat="xuong" cui={4} dau={6} t={[420, 1400]} p={[250, 1430]} gt={-1} gp={1} dai={70} khongT khongP />
    <Thuoc x={400} y={1380} s={0.55} r={-10} lua={lua} run={2} />
    <Roi who="toan" x={300} y={1660} s={1.55} chiTay t={[420, 1400]} p={[250, 1430]} gt={-1} gp={1} dai={70} />
    <Quang x={400} y={1360} r={160 * lua} k={0.8} c="#FFB050" />
  </Canh>; }
  // sáng: Dịu sơ mi trắng dắt xe máy ngang cổng đền, dừng, khoanh tay cúi một cái
  if (has("sang")) { const k = interpolate(f, [0, 60], [1, 0], clampX), c = interpolate(f, [80, 110, 150], [0, 1, 1], clampX); return <Canh g="som">
    <CongDen x={240} y={1560} s={0.9} />
    <XeMay x={700 + k * 260} y={1640} s={0.9} />
    <Roi who="diuSoMi" x={560 + k * 260} y={1660} s={1.35} e="neutral" mieng="neutral" mat="xuong" cui={c * 22} dau={c * 10} t={c > 0.5 ? [560 + k * 260 - 10, 1420] : [640 + k * 260, 1440]} p={c > 0.5 ? [560 + k * 260 + 10, 1420] : [700 + k * 260, 1430]} gt={-1} gp={1} />
  </Canh>; }
  // ông Vịnh ở hiên đền sáng, nhìn theo cô gái dắt xe đi xa ngoài đường
  if (has("vinhSang")) return <Canh g="som">
    <CongDen x={240} y={1560} s={0.9} />
    <g transform={`translate(${900 + f * 1.2} 1560) scale(0.5)`}><XeMay x={0} y={0} s={0.9} /><Roi who="diuSoMi" x={-120} y={20} s={1.3} lung t={[-40, -200]} p={[-30, -220]} gt={-1} gp={1} /></g>
    <Roi who="vinh" x={620} y={1420} s={1.1} ngoi e="neutral" mieng="happy" mat="mo" nhin={8} dau={2} t={[560, 1280]} p={[700, 1290]} gt={-1} gp={1} />
    <DanNguyet x={800} y={1380} s={0.6} r={-16} />
  </Canh>;
  // gà gáy: đền ven đê sương sớm, không người
  if (has("suong")) return <g><Canh g="som" suong><CongDen x={150} y={1680} s={0.5} /></Canh><DaiToi y={0} h={700} k={0.6} /></g>;
  return <Canh g="ngay" />;
};
export const NGOAI: Record<string, BgTap> = {
  dongTinhNgoai: {
    label: "Ngoài đền bà Sa ven đê (dựng): đê cỏ, lũy tre, đền mái rêu, sân gạch, cổng 'ĐỀN MẪU'; người đứng sân y≈1600 (s 1.3–1.5), ngồi thềm y≈1480",
    outdoor: true,
    variants: { ngay: "ban ngày, thẻ địa danh", congDem: "cổng đền lũy tre đêm, đèn vàng (cảnh mời theo dõi)", ke: "Dịu áo thường ngồi thềm kể", vinhKe: "ông Vịnh ngồi hiên kể, đàn bên", sanThuoc: "đêm: ông Toản châm thuốc tay run, mẹ ở cửa", sang: "sáng: Dịu sơ mi dắt xe ngang cổng, dừng khoanh tay cúi", vinhSang: "ông Vịnh ở hiên nhìn theo", suong: "gà gáy: sương sớm, không người", noi: "mở miệng theo giọng" },
    render: (v) => <NgoaiBg variant={v} />,
  },
};
