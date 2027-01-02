import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BoRuong, CayNhan, DaiToi, HoiUc, KiemGo, LuongCay, Lut, Mo, Oi, Quang, Ruong, Suong, TrauCay, tayCay, Troi, TuongDen, useHas, XomXa, len, r01 } from "./OngTamChung";
import { L, Roi, vach } from "./OngTamNguoi";

/* RUỘNG THÁNH (dựng): ba sào ruộng sát chân tường đền làng (Thái Bình), bờ cỏ, hàng tre xóm xa; bùn lật đen bóng khi cày.
 * Các mùa: cày ải (nâu), lụt (nước đục), lúa xanh, lúa chín, gốc rạ; đêm trăng xanh lạnh; sáng sương bạc; giấc mơ trắng đục.
 * Dáng cày: lưng khom (Roi khom), hai tay ghì nạng cày sát bụng, chân choãi; y hệt ở sân đền và trên chiếu. */
type Gio = "ngay" | "chieu" | "som" | "dem" | "toi";
/** nền ruộng trước đền: trời, hàng tre, TƯỜNG ĐỀN chạy ngang ở chân trời bên phải, ruộng; y0 = chân trời */
const NenRuong: React.FC<{ g?: Gio; y0?: number; mua?: "xanh" | "ra" | "cay"; tuong?: boolean; suong?: boolean }> = ({ g = "ngay", y0 = 900, mua = "cay", tuong = true, suong }) => {
  const dem = g === "dem";
  return <g><Troi g={g} y={y0} mx={g === "chieu" ? 160 : 820} my={g === "chieu" ? 560 : 300} />
    <XomXa y={y0 - 4} toi={dem} s={0.8} />
    {tuong && <g><CayNhan x={1180} y={y0 - 236} s={0.6} toi={dem} /><TuongDen y={y0} h={240} x0={300} x1={1380} dem={dem} /></g>}
    <Ruong y0={y0} mua={mua} dem={dem} suong={suong} />
  </g>;
};
/** trâu + cày + ông Tám (who) dáng cày: gốc = đất dưới lưỡi cày; trâu đi sang phải (lat: trái) */
const OngCay: React.FC<{ who?: string; x: number; y: number; s?: number; lat?: boolean; lung?: boolean; e?: "neutral" | "sad" | "determined"; mat?: "xuong" | "mo" | "nham" }> = ({ who = "tam", x, y, s = 1, lat, lung, e = "neutral", mat = "xuong" }) => {
  const f = useCurrentFrame(), [t, p] = tayCay(x, y, s, lat), k = lat ? -1 : 1, b = Math.abs(Math.sin(f / 7)) * 4 * s;
  return <g>
    <TrauCay x={x} y={y} s={s} lat={lat} di bun />
    <Roi who={who} x={x - k * 300 * s} y={y - 6 + b} s={1.05 * s} khom={24 * k} flip={lat} lung={lung} e={e} mat={mat} mieng="neutral" t={lat ? p : t} p={lat ? t : p} gt={lat ? -1 : 1} gp={lat ? 1 : -1} dai={70} cui={8} />
  </g>;
};
/** vết bùn ở bàn chân trần (vẽ đè lên chân Roi): (x,y) = điểm vẽ Roi, s */
const BunChan: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[[-28, 2], [30, 4]].map(([a, b], i) => <g key={i}><ellipse cx={a} cy={b} rx={22} ry={9} fill="#6A5240" stroke={L} strokeWidth={2} /><path d={`M${a - 14} ${b - 10} q6 -12 14 -4 q8 -10 14 0`} stroke="#6A5240" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}</g>;

const RuongBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 2 · ban ngày, ba sào ruộng Thánh sát chân tường đền, ông Tám dắt trâu cày (thẻ địa danh) */}
      {has("cay") && <g><NenRuong g="ngay" y0={900} mua="cay" />
        <LuongCay y0={1330} n={9} /><BoRuong y={1300} h={40} />
        <OngCay x={340} y={1640} s={0.72} />
        <Oi k={0.3} /></g>}
      {/* 4c · cận lưng khom của ông ngoài đồng: trâu ở mép phải, bùn lật trước lưỡi cày (thẻ tên) */}
      {has("lung") && <g><NenRuong g="chieu" y0={1000} mua="cay" />
        <LuongCay y0={1500} n={7} />
        <OngCay x={700} y={1900} s={1.5} e="neutral" />
        <Oi k={0.35} /></g>}
      {/* 6b · năm lụt: ruộng Thánh ngập nước đục, cỏ dại, trời xám */}
      {has("lut") && <g><NenRuong g="som" y0={900} tuong /><Lut y0={900} />
        <path d="M-300 900 H1380" stroke="#8A8A74" strokeWidth={8} />
        <Oi k={0.4} /></g>}
      {/* 6c · hồi ức: ông Tám ba mươi tuổi dắt trâu xuống ruộng lụt cày, nước ngập nửa chân trâu */}
      {has("xuong") && <g><NenRuong g="som" y0={900} /><Lut y0={900} co={false} />
        <OngCay who="tamTre" x={340} y={1660} s={0.72} />
        {/* nước che chân trâu và chân người */}<path d="M-300 1560 Q300 1540 700 1565 Q1000 1580 1380 1556 V2300 H-300Z" fill="#6E6E5A" opacity={0.82} />{vach(10).map((_, i) => <path key={i} d={`M${-200 + i * 160 + Math.sin(f / 16 + i) * 12} ${1600 + i * 50} q50 -8 100 0 q50 8 100 0`} stroke="#C8C8B0" strokeWidth={3} fill="none" opacity={0.5} />)}
        <HoiUc k={0.4} /></g>}
      {/* 7 · các mùa: chiều, gốc rạ, ông cày lượt khác (trâu đi sang trái), tóc đã muối tiêu */}
      {has("cay2") && <g><NenRuong g="chieu" y0={950} mua="ra" />
        <LuongCay y0={1400} n={8} /><BoRuong y={1370} h={40} />
        <OngCay x={740} y={1700} s={0.72} lat />
        <Oi k={0.35} /></g>}
      {/* 7b · lúa chín vàng, ông Tám tóc bạc khom cắt lúa, bó lúa trên bờ */}
      {has("gat") && <g><Troi g="ngay" y={900} mx={880} my={260} /><XomXa y={896} s={0.8} /><CayNhan x={1180} y={664} s={0.6} /><TuongDen y={900} h={240} x0={300} x1={1380} />
        <rect x={-300} y={900} width={1680} height={1500} fill="#B8963A" />{vach(80).map((_, i) => { const t = r01(i, 2), yy = 900 + Math.pow(t, 1.5) * 1400, x = r01(i, 3) * 1500 - 200, h = 20 + t * 110, l = Math.sin(f / 18 + i) * (2 + t * 6); return <g key={i}><path d={`M${x} ${yy} q${l} ${-h * 0.6} ${l * 2} ${-h}`} stroke="#8A7A2A" strokeWidth={2 + t * 3} fill="none" /><ellipse cx={x + l * 2} cy={yy - h - 8} rx={5 + t * 6} ry={12 + t * 18} fill="#E8C84A" stroke="#A88A2A" strokeWidth={1.5} transform={`rotate(${20 + l * 3} ${x + l * 2} ${yy - h - 8})`} /></g>; })}
        {/* chỗ đã gặt: gốc rạ */}<path d="M-300 1500 Q300 1480 700 1520 Q1000 1540 1380 1500 V2300 H-300Z" fill="#9A8A58" />{vach(50).map((_, i) => { const t = r01(i, 6), yy = 1500 + t * 800, x = r01(i, 7) * 1500 - 200; return <path key={i} d={`M${x} ${yy} l-3 -${8 + t * 16} M${x + 6} ${yy} l2 -${8 + t * 16}`} stroke="#E2D2A0" strokeWidth={2 + t * 2} />; })}
        {[[200, 1580], [330, 1620]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-60 0 Q-40 -120 0 -140 Q40 -120 60 0Z" fill="#D8B848" stroke={L} strokeWidth={4} /><path d="M-40 -60 H40" stroke="#8A6A2A" strokeWidth={6} /><path d="M-20 -140 q10 -30 20 -10 M0 -138 q10 -30 20 -8 M14 -132 q12 -26 24 -4" stroke="#E8C84A" strokeWidth={5} fill="none" /></g>)}
        <Roi who="tamBac" x={700} y={1880} s={1.6} khom={34} cui={6} mat="xuong" mieng="neutral" t={[560, 1690]} p={[640, 1700]} gt={1} gp={-1} />
        {/* liềm trong tay phải */}<g transform="translate(640 1700) rotate(-30)"><path d="M0 0 L0 60" stroke="#6A4A2A" strokeWidth={10} strokeLinecap="round" /><path d="M0 0 Q-60 -40 -90 -110" stroke="#B8BCC0" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M0 0 Q-60 -40 -90 -110" stroke={L} strokeWidth={2} fill="none" /></g>
        <Oi k={0.32} /></g>}
      {/* 12 · đêm trăng, ruộng Thánh mới cày: ông Tám cầm kiếm gỗ đi dọc luống, mũi kiếm sát đất, lưng khom; Vận đứng trên bờ không gọi */}
      {has("trang") && <g><NenRuong g="dem" y0={900} mua="cay" />
        <BoRuong y={1280} h={44} dem /><LuongCay y0={1324} n={9} dem />
        <Roi who="van" x={200} y={1290} s={1.1} mat="xuong" mieng="neutral" nhin={6} />
        <Roi who="tam" x={len(f, 0, 200, 420, 700)} y={1760} s={1.6} khom={20} cui={6} mat="xuong" mieng="neutral" t={[len(f, 0, 200, 420, 700) + 10, 1560]} p={[len(f, 0, 200, 420, 700) + 44, 1555]} gt={1} gp={-1} dai={64} />
        <KiemGo x={len(f, 0, 200, 420, 700) + 26} y={1556} s={0.62} r={-26} />
        <Roi who="tam" x={len(f, 0, 200, 420, 700)} y={1760} s={1.6} khom={20} chiTay cui={6} t={[len(f, 0, 200, 420, 700) + 10, 1560]} p={[len(f, 0, 200, 420, 700) + 44, 1555]} gt={1} gp={-1} dai={64} />
        <Quang x={820} y={300} r={700} k={0.25} c="#A8C8FF" /><Oi k={0.5} /></g>}
      {/* 12c · cận Vận trên bờ ruộng đêm trăng, nhìn xuống ruộng, không gọi */}
      {has("vanBo") && <g><NenRuong g="dem" y0={1100} mua="cay" tuong={false} />
        <LuongCay y0={1400} n={8} dem />
        <Roi who="tam" x={760} y={1560} s={0.7} khom={20} mat="xuong" mieng="neutral" t={[766, 1470]} p={[780, 1468]} />
        <BoRuong y={1900} h={400} dem />
        <Roi who="van" x={300} y={2320} s={3.0} mat="xuong" mieng="neutral" nhin={8} dau={6} />
        <Quang x={820} y={400} r={600} k={0.25} c="#A8C8FF" /><Oi k={0.5} /></g>}
      {/* 15 · sáng sớm sương: cái kiếm gỗ CẮM THẲNG xuống đầu bờ ruộng Thánh, mũi ngập bùn, chuôi lên trời; Vận đứng sững (điềm 1) */}
      {has("suong") && <g><NenRuong g="som" y0={900} mua="cay" suong />
        <BoRuong y={1300} h={44} /><LuongCay y0={1344} n={9} />
        <KiemGo x={640} y={1360 + 60 - 560 * 1.05} s={1.05} r={0} bun={0.2} uot />
        <Roi who="van" x={240} y={1300} s={1.3} mat="to" e="surprised" mieng="neutral" nhin={8} dau={-4} />
        <Suong y={1200} k={0.45} /><Oi k={0.3} /></g>}
      {/* 17 · giấc mơ trắng đục: bờ ruộng Thánh, người áo trắng đứng QUAY LƯNG, chân trần dính bùn, tay chỉ xuống luống cày; không thấy mặt (điềm 2) */}
      {has("mo") && <g><NenRuong g="som" y0={900} mua="cay" suong />
        <BoRuong y={1500} h={60} /><LuongCay y0={1560} n={8} />
        <Roi who="nguoiTrang" x={540} y={1500} s={2.0} lung khongT p={[700, 1460]} gp={1} dai={90} />
        <BunChan x={540} y={1500} s={2.0} />
        {/* ngón trỏ chỉ xuống luống: bàn tay ở (700,1460), ngón kéo dài xuống */}<path d="M700 1470 L716 1540" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M700 1470 L716 1540" stroke="#E6BC98" strokeWidth={8} strokeLinecap="round" />
        <Mo k={0.55} /></g>}
      {/* 22b · hát văn, hình ghép hồi ức: năm lụt, ruộng Thánh mênh mông nước, ông Tám ba mươi dắt trâu xuống (nhìn xa) */}
      {has("hatLut") && <g><Troi g="som" y={760} mx={820} my={300} /><XomXa y={756} s={0.7} /><TuongDen y={760} h={170} x0={200} x1={1380} mai />
        <Lut y0={760} co={false} />
        <g transform="translate(0 0)"><TrauCay x={520} y={1240} s={0.5} di /><Roi who="tamTre" x={370} y={1236} s={0.52} khom={24} mat="xuong" mieng="neutral" t={tayCay(520, 1240, 0.5)[0]} p={tayCay(520, 1240, 0.5)[1]} dai={40} cui={6} /></g>
        <path d="M-300 1200 Q300 1190 700 1205 Q1000 1212 1380 1200 V2300 H-300Z" fill="#6E6E5A" opacity={0.8} />{vach(12).map((_, i) => <path key={i} d={`M${-200 + i * 140 + Math.sin(f / 16 + i) * 12} ${1260 + i * 70} q50 -8 100 0 q50 8 100 0`} stroke="#C8C8B0" strokeWidth={3} fill="none" opacity={0.45} />)}
        <HoiUc k={0.42} /></g>}
      {/* 27 · sáng hôm sau, sương: ông Tám dắt trâu xuống ruộng Thánh cày như mọi vụ; Vận đứng trên bờ cầm kiếm gỗ */}
      {has("sang") && <g><NenRuong g="som" y0={900} mua="cay" suong />
        <LuongCay y0={1330} n={9} /><BoRuong y={1300} h={40} />
        <Roi who="van" x={980} y={1296} s={1.15} mat="mo" mieng="neutral" nhin={-6} p={[1020, 1120]} gp={1} /><KiemGo x={1020} y={1120} s={0.5} r={-8} />
        <Roi who="van" x={980} y={1296} s={1.15} chiTay p={[1020, 1120]} gp={1} />
        <OngCay x={340} y={1680} s={0.72} />
        <Suong y={1150} k={0.4} /><Oi k={0.3} /></g>}
      {has("bia") && <DaiToi y={1060} h={900} k={0.5} />}
    </g>
  );
};

export const RUONG_BG: Record<string, BgTap> = {
  ongTamRuong: {
    label: "Ruộng Thánh ba sào sát chân tường đền làng Thái Bình (dựng): bờ cỏ, hàng tre, bùn lật đen bóng; người cày y≈1640 (s≈1), bờ ruộng y≈1300",
    outdoor: true,
    variants: { cay: "ban ngày, ông Tám dắt trâu cày trước tường đền (cảnh 2)", lung: "cận lưng khom ông ngoài đồng, chiều", lut: "năm lụt, ruộng ngập nước, cỏ dại", xuong: "hồi ức: ông 30 dắt trâu xuống ruộng lụt", cay2: "các mùa: chiều, gốc rạ, cày lượt khác", gat: "lúa chín, ông tóc bạc gặt, bó lúa", trang: "đêm trăng, ông cầm kiếm gỗ đi dọc luống, Vận trên bờ", vanBo: "cận Vận trên bờ đêm nhìn xuống", suong: "sáng sương, kiếm gỗ cắm thẳng đầu bờ, Vận sững (điềm 1)", mo: "giấc mơ trắng đục: người áo trắng quay lưng chỉ xuống luống (điềm 2)", hatLut: "hình ghép hồi ức năm lụt nhìn xa", sang: "sáng hôm sau: ông cày, Vận trên bờ cầm kiếm" },
    render: (v) => <RuongBg variant={v} />,
  },
};
