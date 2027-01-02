import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanOng, BanThoBo, BatHuong, Chieu, Chu, DanNguyet, GACH, GACH_D, LIM, LIM_D, LIM_S, Nen, Oi, Quang, r01, TUONG, TUONG_D, useHas, To } from "./ThangDamChung";
import { DO_ONG, KIM, L, len, Roi, useNoi, vach } from "./ThangDamNguoi";

/* PHÒNG THỜ TẦNG HAI nhà mẹ (nhìn thẳng): tường vàng kem mới quét vôi, BAN THỜ BỐ giữa (x 540, chân y 1150), BAN ÔNG HOÀNG CẢ nhỏ treo bên phải (x 860, y 760),
 * cửa sổ nhôm kính trái, đầu cầu thang ở mép phải (lan can gỗ lim, lỗ thang). Sàn gạch men từ y 1150; ngày canh hầu trải chiếu đỏ hoa (y 1220–1800).
 * Bảng màu: vàng kem, gỗ gụ đỏ nâu, khăn ban đỏ viền kim tuyến; tối có đèn thờ đỏ và đèn ốp trần vàng. */
type TP = { gio?: "ngay" | "toi" | "dem"; chieu?: boolean; moi?: boolean; khoi?: "len" | "xuong" | ""; do1?: boolean; tan?: boolean };
const Phong: React.FC<TP> = ({ gio = "ngay", chieu, moi, khoi = "len", do1, tan }) => {
  const f = useCurrentFrame(), toi = gio !== "ngay", dem = gio === "dem";
  return <g>
    <Nen c={dem ? ["#3A3428", "#4A4234", "#5A5040"] : ["#E2D2A2", TUONG, "#F0E2B8"]} y={1150} />
    {vach(8).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={150 + r01(i, 3) * 900} rx={70} ry={22} fill={TUONG_D} opacity={0.22} />)}
    {/* trần, đèn ốp */}<path d="M-300 -300 H1380 V90 H-300Z" fill={dem ? "#2A2620" : "#F2EEE2"} stroke={L} strokeWidth={6} /><ellipse cx={540} cy={100} rx={110} ry={22} fill={toi && !dem ? "#FFF6D0" : "#E8E4DA"} stroke={L} strokeWidth={4} />{toi && !dem && <Quang x={540} y={180} r={700} k={0.35} c="#FFE8B0" />}
    {/* cửa sổ nhôm kính */}<g><rect x={30} y={300} width={220} height={380} fill={toi ? "#10183A" : moi ? "#DDEAF2" : "#9ACCEA"} stroke={L} strokeWidth={8} /><path d="M140 300 V680" stroke="#C8CCD4" strokeWidth={8} /><rect x={22} y={292} width={236} height={396} fill="none" stroke="#C8CCD4" strokeWidth={8} />{!toi && <path d="M50 320 L120 320 L60 640Z" fill="#FFF" opacity={0.3} />}</g>
    {/* câu đối giấy đỏ hai bên ban (chữ Việt) */}{[300, 780].map((x, i) => <g key={x}><rect x={x - 34} y={340} width={68} height={420} fill="#C82A26" stroke={L} strokeWidth={4} /><Chu x={x} y={400} s={24} c={KIM} a="middle" b={800}>{i ? "Con" : "Cha"}</Chu><Chu x={x} y={460} s={24} c={KIM} a="middle" b={800}>{i ? "cháu" : "mẹ"}</Chu><Chu x={x} y={520} s={24} c={KIM} a="middle" b={800}>{i ? "thảo" : "công"}</Chu><Chu x={x} y={580} s={24} c={KIM} a="middle" b={800}>{i ? "hiền" : "ơn"}</Chu></g>)}
    <BanOng x={880} y={760} s={1.0} toi={toi} />
    <BanThoBo x={540} y={1150} s={1.25} toi={toi} khoi={khoi} do1={do1} tan={tan} moi={moi} />
    <path d="M-300 1120 H1380 V1150 H-300Z" fill={TUONG_D} />
    {/* sàn gạch men */}<path d="M-300 1150 H1380 V2400 H-300Z" fill={dem ? "#5A5650" : GACH} />{vach(14).map((_, i) => <path key={i} d={`M${540 + (i - 7) * 100} 1150 L${540 + (i - 7) * 280} 2400`} stroke={dem ? "#4A4640" : GACH_D} strokeWidth={4} />)}{[1210, 1290, 1400, 1550, 1760].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={dem ? "#4A4640" : GACH_D} strokeWidth={4} />)}
    {chieu && <Chieu q={[[120, 1230], [960, 1230], [1160, 1900], [-80, 1900]]} n={16} v="#B8302A" c="#E8C884" />}
    {/* đầu cầu thang mép phải: lan can gỗ lim */}<g strokeLinecap="round">{vach(4).map((_, i) => <g key={i}><path d={`M${1000 + i * 40} ${1180 + i * 30} V${1000 + i * 30}`} stroke={L} strokeWidth={14} /><path d={`M${1000 + i * 40} ${1180 + i * 30} V${1000 + i * 30}`} stroke={LIM_S} strokeWidth={7} /></g>)}<path d="M980 990 L1200 1080" stroke={L} strokeWidth={28} /><path d="M980 990 L1200 1080" stroke={LIM} strokeWidth={18} /><rect x={966} y={980} width={34} height={210} fill={LIM_D} stroke={L} strokeWidth={5} /><circle cx={983} cy={972} r={20} fill={LIM_S} stroke={L} strokeWidth={5} /></g>
    {dem && <rect x={-300} y={-300} width={1680} height={2700} fill="#06060E" opacity={0.5} />}
    {dem && <Quang x={540} y={650} r={620} k={0.5} c="#FF3A2A" />}
    {gio === "ngay" && <path d="M30 300 L250 300 L700 1400 L250 1500Z" fill="#FFF6D8" opacity={0.14} />}
  </g>;
};
/** mâm lộc (bánh kẹo, tiền lẻ, oản) đặt trên chiếu: gốc = tâm */
const MamLoc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={140} ry={34} fill="#C8962E" stroke={L} strokeWidth={5} /><ellipse cy={-4} rx={126} ry={26} fill="#E0B048" />{vach(7).map((_, i) => <rect key={i} x={-100 + (i % 4) * 50} y={-30 - Math.floor(i / 4) * 22} width={44} height={22} rx={4} fill={["#E8483A", "#F2C230", "#3A8AD8", "#F2F0E8"][i % 4]} stroke={L} strokeWidth={2} />)}<To x={60} y={-46} s={0.25} r={-14} menh={10} /><To x={80} y={-40} s={0.25} r={10} menh={20} /></g>;

const Tho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Tho", variant);
  return (
    <g>
      {/* 5 · nhà mới còn mùi vôi: mẹ đứng trước ban bố, vừa đặt bát hương, chắp tay; ban Ông nhỏ khăn đỏ bên phải */}
      {has("dat") && <g><Phong gio="ngay" moi /><Roi who="me" x={420} y={1700} s={2.1} lung t={[400, 1180]} p={[440, 1180]} gt={-1} gp={1} /><Oi k={0.4} /></g>}
      {/* 5b · cận ban Ông Hoàng Cả nhỏ: khám đỏ, khăn đỏ, bát hương nghi ngút; tay mẹ chắp phía dưới */}
      {has("banOng") && <g><g transform="translate(-1620 -880) scale(2.4)"><Phong gio="ngay" moi /></g><Oi k={0.45} /></g>}
      {/* 18b · canh hầu tạ: chiếu đỏ trải trước ban; bà Mến ngồi đầu chiếu, cung văn ôm đàn nguyệt, họ hàng ngồi quanh */}
      {has("chieu") && <g><Phong gio="toi" chieu /><Roi who="baMen" x={250} y={1420} s={1.5} quy e="neutral" mieng="neutral" nhin={6} /><Roi who="cv" x={830} y={1440} s={1.5} quy flip e="neutral" mieng="neutral" nhin={-5} t={[760, 1270]} p={[860, 1220]} /><g transform="translate(790 1250) scale(0.55)"><DanNguyet x={0} y={0} r={-35} rung /></g>
        <Roi who="h2" x={150} y={1860} s={1.6} quy lung /><Roi who="h4" x={540} y={1880} s={1.65} quy lung /><Roi who="h7" x={930} y={1870} s={1.6} quy lung /><Oi k={0.45} /></g>}
      {/* 19 · mẹ trùm khăn phủ diện đỏ, ngồi lặng trước ban, hai tay đặt trên gối */}
      {has("trum") && <g><Phong gio="toi" chieu /><Roi who="meTrum" x={540} y={1560} s={2.0} quy trum e="neutral" mieng="neutral" t={[440, 1420]} p={[640, 1420]} /><Roi who="cv" x={930} y={1500} s={1.4} quy flip e="neutral" mieng="neutral" nhin={-5} /><Oi k={0.45} /></g>}
      {/* 19b · khăn lật lên: mẹ đã khoác áo đỏ thêu rồng, khăn xếp đỏ, giá Ông Hoàng Cả (mặt hiền, nghiêm, mắt khép hờ) */}
      {has("khai") && <g><Phong gio="toi" chieu /><Quang x={540} y={1200} r={520} k={0.3} c="#FFD890" /><Roi who="ongQuy" x={540} y={1600} s={2.2} quy e="neutral" mieng="neutral" mat="xuong" t={[430, 1460]} p={[650, 1460]} /><Oi k={0.45} /></g>}
      {/* 19c · bà Mến đặt chén nước xuống, khẽ chắp tay */}
      {has("men") && (() => { const dat = len(f, 10, 50, 0, 1); return <g><g transform="translate(-200 -600) scale(1.5)"><Phong gio="toi" chieu /></g><Roi who="baMen" x={500} y={2050} s={3.4} quy e="neutral" mieng="neutral" mat="xuong" dau={4} t={dat < 1 ? [420, 1700 + dat * 60] : [492, 1650]} p={dat < 1 ? [560, 1720] : [508, 1650]} /><g transform={`translate(${dat < 1 ? 450 : 330} ${dat < 1 ? 1660 + dat * 60 : 1760})`}><path d="M-34 0 L-26 40 H26 L34 0Z" fill="#F2F0E8" stroke={L} strokeWidth={5} /><ellipse rx={34} ry={8} fill="#C8A86A" stroke={L} strokeWidth={4} /></g><Oi k={0.5} /></g>; })()}
      {/* 20 · giá Ông ngồi trên chiếu, mâm lộc đặt trước mà không nhận, mắt hướng về đầu cầu thang */}
      {has("loc") && <g><Phong gio="toi" chieu /><MamLoc x={420} y={1680} s={1.1} /><Roi who="ongQuy" x={600} y={1560} s={2.0} quy e="neutral" mieng="neutral" nhin={8} dau={-4} /><Roi who="h1" x={180} y={1860} s={1.6} quy lung /><Roi who="h6" x={950} y={1860} s={1.6} quy lung /><Oi k={0.45} /></g>}
      {/* 11 · cận ban bố ban đêm: bát hương, các chân hương đã tàn, riêng một nén còn đỏ đầu; khói không bay lên mà cong xuống */}
      {has("huong") && <g><g transform="translate(-830 -1140) scale(2.6)"><Phong gio="dem" khoi="xuong" do1 tan /></g><Oi k={0.55} /></g>}
    </g>
  );
};
export const THO_BG: Record<string, BgTap> = {
  thangDamTho: {
    label: "Phòng thờ tầng hai nhà ống (ban thờ bố giữa, ban Ông Hoàng Cả nhỏ khăn đỏ bên phải, đầu cầu thang mép phải); ngày canh hầu trải chiếu (y≈1230–1900)",
    variants: { dat: "mẹ đặt bát hương", banOng: "cận ban Ông Hoàng Cả", chieu: "canh hầu: bà Mến, cung văn", trum: "mẹ trùm khăn đỏ", khai: "giá Ông Hoàng Cả về", men: "bà Mến chắp tay", loc: "giá Ông không nhận lộc", huong: "cận bát hương, nén còn đỏ" },
    render: (v) => <Tho variant={v} />,
  },
};
export { BatHuong, DO_ONG };
