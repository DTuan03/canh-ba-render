import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bao, Bat, BuiSang, ChongBao, ChongGach, CotDien, DaiToi, DienThoai, DongCat, MamLe, MoKhac, MoOng, Oi, Quang, r01, Ruong, Suong, ThanhSat, Troi, tron, useHas, XeMay, XeTai, XomXa, XoVua, type KieuMo } from "./XayMoChung";
import { KH, L, Roi, useNoi, vach } from "./XayMoNguoi";

/* CÁNH ĐỒNG VÀ MỘ ÔNG (Kiến Xương, Thái Bình; nghĩa trang nhỏ giữa đồng, dựng). Gò đất cao giữa ruộng, mộ ông ở giữa, vài mộ hàng xóm (vôi trắng, gạch men đỏ),
 * cột điện, hàng tre và nóc nhà xóm ở chân trời. Mùa: tháng Bảy lúa xanh non sương sớm; cuối năm gốc rạ vàng xám, vũng nước, trời hanh.
 * Mộ đổi theo truyện: cũ (vôi xám rêu) → đập (lộ đất vàng nứt) → móng gạch → mới ốp đá xanh bóng. Người vẽ sẵn bằng rối Roi. */
type Gio = "som" | "ngay" | "chieu" | "dem" | "vang";
const Z = (cx: number, cy: number, k: number, tx = 540, ty = 960) => `translate(${tx - cx * k} ${ty - cy * k}) scale(${k})`;
/** nền: trời + ruộng + xóm xa + cụm mộ. y0 = chân trời; mo = kiểu mộ ông (null = không vẽ) */
const Nen0: React.FC<{ g: Gio; mua?: "xanh" | "ra" | "cay"; mo?: KieuMo | null; huong?: boolean; y0?: number; suong?: boolean }> = ({ g, mua = "ra", mo = "cu", huong, y0 = 860, suong }) => {
  const dem = g === "dem", troi = g === "vang" ? "toi" : g;
  return (
    <g>
      <Troi g={troi as "som" | "ngay" | "chieu" | "dem" | "toi"} y={y0 + 40} mx={g === "chieu" || g === "vang" ? 220 : 840} my={g === "vang" ? 700 : 260} />
      <XomXa y={y0} toi={dem || g === "vang"} s={0.8} />
      <CotDien x={900} y={y0 + 60} s={0.7} toi={dem} /><CotDien x={140} y={y0 + 30} s={0.5} toi={dem} />
      <Ruong y0={y0} mua={mua} dem={dem} suong={suong} />
      {/* cụm mộ hàng xóm sau gò */}
      <MoKhac x={150} y={1150} s={0.7} k={0} dem={dem} /><MoKhac x={930} y={1130} s={0.62} k={1} dem={dem} /><MoKhac x={800} y={1080} s={0.45} k={2} dem={dem} /><MoKhac x={300} y={1060} s={0.4} k={1} dem={dem} />
      {mo && <MoOng x={540} y={1300} s={0.95} kieu={mo} huong={huong} dem={dem} />}
      {g === "vang" && <Quang x={220} y={720} r={900} k={0.5} c="#FF9A50" />}
    </g>
  );
};
/** bờ ruộng tiền cảnh (cỏ, lúa sát ống kính) */
const TienCanh: React.FC<{ mua?: "xanh" | "ra" | "cay"; dem?: boolean }> = ({ mua = "ra", dem }) => {
  const f = useCurrentFrame();
  return <g>{vach(26).map((_, i) => { const x = -60 + i * 46 + r01(i, 3) * 20, h = 120 + r01(i, 4) * 120, g = Math.sin(f / 18 + i) * 8; return <path key={i} d={`M${x} 2000 q${g} ${-h * 0.6} ${g * 2 + (i % 2 ? 14 : -14)} ${-h}`} stroke={dem ? "#1E2A1E" : mua === "xanh" ? "#3E7A2A" : "#8A7A4A"} strokeWidth={10} fill="none" strokeLinecap="round" />; })}</g>;
};
const Bong = ({ k = 0.25 }: { k?: number }) => <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0A18" opacity={k} />;

const DongBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Dong", variant);
  return (
    <g>
      {/* 2 · sáng lễ tạ: mộ mới ốp đá xanh giữa đồng gốc rạ, mâm lễ tạ, hương khói, cả họ đứng xa */}
      {has("moi") && has("sang") && <g><Nen0 g="som" mua="ra" mo="moi" huong suong />
        <MamLe x={540} y={1420} s={0.8} />
        {vach(7).map((_, i) => <Roi key={i} who={KH[i]} x={120 + i * 140} y={1580 + (i % 2) * 20} s={0.95} lung />)}
        <Suong y={1000} k={0.3} /><Oi k={0.25} /></g>}
      {/* 2b · chiều: thầy áo nâu cắm thanh sắt cạnh mộ cũ, cả nhà đứng xa nhìn */}
      {has("thayXa") && <g><Nen0 g="chieu" mua="xanh" mo="cu" />
        <Roi who="chieu" x={760} y={1420} s={1.2} flip e="neutral" mieng="neutral" nhin={-5} t={[690, 1100]} p={[700, 1180]} />
        <ThanhSat a={[700, 1080]} b={[650, 1420]} />
        <Roi who="bo" x={260} y={1560} s={1.25} e="sad" mieng="neutral" nhin={5} /><Roi who="at" x={120} y={1580} s={1.25} e="neutral" mieng="neutral" nhin={-6} /><Roi who="vung" x={380} y={1600} s={1.25} e="sad" mieng="neutral" nhin={6} />
        <TienCanh mua="xanh" /><Oi k={0.3} /></g>}
      {/* 5 · rằm tháng Bảy tinh mơ: bờ ruộng lúa xanh sương, chú Ất đi trước xách túi hương, bố và Vững theo sau */}
      {has("som") && has("di") && <g><Nen0 g="som" mua="xanh" mo={null} y0={760} suong />
        <path d="M-300 1900 Q300 1500 700 1260 Q900 1140 1380 1080 L1380 1140 Q900 1220 740 1320 Q340 1560 -100 1960Z" fill="#7A9A4A" stroke={L} strokeWidth={4} />
        <Roi who="at" x={760} y={1300} s={1.15} flip e="neutral" mieng="neutral" nhin={-4} p={[700, 1180]} />
        <g transform="translate(700 1180)"><path d="M-20 0 h40 l-6 60 h-28Z" fill="#E8E0C8" stroke={L} strokeWidth={3} /><path d="M-8 0 v-50 M0 0 v-56 M8 0 v-48" stroke="#B8282A" strokeWidth={4} /></g>
        <Roi who="bo" x={480} y={1480} s={1.4} flip e="neutral" mieng="neutral" nhin={-3} /><Roi who="vung" x={230} y={1700} s={1.7} flip e="neutral" mieng="neutral" nhin={-3} />
        <Suong y={1300} k={0.35} /><TienCanh mua="xanh" /><Oi k={0.3} c="#2A3A4A" /></g>}
      {/* 5b · tới gò: mộ bên cạnh có ông áo nâu đứng khấn; ba người nhìn từ sau lưng */}
      {has("som") && has("thay") && <g><g transform={Z(540, 1200, 1.25)}><Nen0 g="som" mua="xanh" mo="cu" suong /></g>
        <g transform="translate(860 1420) scale(0.9)"><MoKhac x={0} y={0} s={1.2} k={0} /></g>
        <Roi who="chieu" x={880} y={1500} s={1.35} flip e="neutral" mat="nham" mieng="neutral" t={[880, 1275]} p={[910, 1275]} />
        <g transform="translate(900 1262) rotate(14)">{[-6, 0, 6].map((c, i) => <g key={c}><path d={`M${c} 0 V-70`} stroke="#B8282A" strokeWidth={3} /><path d={`M${c} -74 q${Math.sin(f / 14 + i) * 14} -40 ${Math.sin(f / 20 + i) * 8} -90`} stroke="#EEF0F2" strokeWidth={4} fill="none" opacity={0.4} /></g>)}</g>
        <Roi who="bo" x={460} y={1980} s={2.3} lung /><Roi who="at" x={170} y={1940} s={2.1} lung /><Roi who="vung" x={720} y={2060} s={2.4} lung />
        <Suong y={1100} k={0.3} /><Oi k={0.3} c="#2A3A4A" /></g>}
      {/* 6 · cận thầy Chiểu nhìn chằm chằm, nói như tiếc cho người ta */}
      {has("thay") && has("noi") && !has("dap") && !has("ta") && <g><g transform={Z(540, 1100, 1.8)}><Nen0 g="som" mua="xanh" mo="cu" huong /></g><Bong k={0.12} />
        <Roi who="chieu" x={600} y={2560} s={5.0} e="neutral" mieng="neutral" o={noi * 0.85} nhin={-4} /><Suong y={900} k={0.25} /><Oi k={0.35} /></g>}
      {/* 6b · bố đứng sững; Vững cạnh bố */}
      {has("boSung") && <g><g transform={Z(400, 1200, 1.5)}><Nen0 g="som" mua="xanh" mo="cu" huong /></g>
        <Roi who="vung" x={830} y={2200} s={3.4} flip e="sad" mieng="neutral" nhin={-6} />
        <Roi who="bo" x={360} y={2300} s={4.0} e="surprised" mieng="neutral" mat="to" nhin={4} tham /><Oi k={0.35} /></g>}
      {/* 7b · thầy cầm thanh sắt ướt chỉ xuống chân mộ, nói; bố, Vững, chú Ất đứng nghe */}
      {has("sat") && has("noi") && <g><g transform={Z(540, 1200, 1.3)}><Nen0 g="ngay" mua="xanh" mo="cu" /></g>
        <ThanhSat a={[690, 1150]} b={[560, 1560]} uot />
        <Roi who="chieu" x={760} y={1760} s={2.1} flip e="neutral" mieng="neutral" o={noi * 0.8} nhin={-6} t={[640, 1290]} p={[690, 1160]} />
        <ThanhSat a={[690, 1150]} b={[660, 1240]} />
        <Roi who="bo" x={250} y={1820} s={2.0} e="sad" mieng="neutral" nhin={6} /><Roi who="vung" x={90} y={1900} s={2.1} e="sad" mieng="neutral" nhin={6} />
        <Roi who="at" x={420} y={1690} s={1.6} e="neutral" mieng="neutral" nhin={-8} />
        <TienCanh mua="xanh" /><Oi k={0.3} /></g>}
      {/* 8 · thầy xòe tay bấm đốt nhìn mộ; bố cúi đầu; chú Ất đứng sau cùng nhìn ra ruộng */}
      {has("bamDot") && <g><Nen0 g="ngay" mua="xanh" mo="cu" />
        <Roi who="chieu" x={760} y={1600} s={1.7} flip e="neutral" mat="nham" mieng="neutral" t={[650, 1210]} p={[790, 1330]} />
        <Roi who="bo" x={380} y={1640} s={1.7} e="sad" mat="xuong" mieng="neutral" dau={8} />
        <Roi who="at" x={130} y={1480} s={1.3} flip e="neutral" mieng="neutral" nhin={-8} />
        <TienCanh mua="xanh" /><Oi k={0.3} /></g>}
      {/* 8b · cận bố cúi gằm, tái; xa sau là chú Ất quay mặt nhìn ra ruộng */}
      {has("boCui") && <g><g transform={Z(300, 1000, 1.8)}><Nen0 g="ngay" mua="xanh" mo="cu" /></g>
        <Roi who="at" x={860} y={1500} s={1.6} flip e="neutral" mieng="neutral" nhin={-8} />
        <Roi who="bo" x={420} y={2400} s={4.3} e="sad" mat="xuong" mieng="neutral" dau={6} tham /><Oi k={0.4} /></g>}
      {/* 8c · thầy đi trên bờ ruộng ra về, ngoái lại; cả nhà đứng lại bên gò */}
      {has("thayVe") && <g><Nen0 g="ngay" mua="xanh" mo="cu" y0={820} />
        <path d="M-300 1500 Q400 1440 1380 1360 L1380 1420 Q400 1510 -300 1570Z" fill="#7A9A4A" stroke={L} strokeWidth={4} />
        <Roi who="chieu" x={820} y={1420} s={1.15} flip e="neutral" mieng="neutral" nhin={6} dau={-6} />
        {[["bo", 260], ["vung", 400], ["at", 130]].map(([w, x]) => <Roi key={w} who={w as string} x={x as number} y={1560} s={1.25} lung />)}
        <TienCanh mua="xanh" /><Oi k={0.3} /></g>}
      {/* lời mời theo dõi: cánh đồng chạng vạng vắng người, mộ cũ xa */}
      {has("vang") && <g><Nen0 g="vang" mua="xanh" mo="cu" /><TienCanh mua="xanh" dem /><Oi k={0.4} /></g>}
      {/* 12b · đêm: chồng bao xi măng phủ bạt cạnh mộ, Vững soi đèn điện thoại đếm */}
      {has("dem") && has("bao") && <g><g transform={Z(540, 1240, 1.2)}><Nen0 g="dem" mua="ra" mo="cu" /></g>
        <Bat x={520} y={1560} w={820} h={420} lat={140} dem />
        <g>{vach(4).map((_, i) => <Bao key={i} x={230 + i * 150} y={1560 - (i % 2) * 6} s={0.85} dem />)}</g>
        <Quang x={300} y={1450} r={360} k={0.6} c="#E8F4FF" />
        <Roi who="vung" x={860} y={1800} s={2.0} flip e="neutral" mieng="neutral" nhin={-6} t={[660, 1420]} p={[700, 1330]} />
        <g transform="translate(690 1340) rotate(-20)"><rect x={-18} y={-34} width={36} height={68} rx={6} fill="#1A1C22" stroke={L} strokeWidth={3} /><circle cx={0} cy={-24} r={5} fill="#FFF" /></g>
        <path d="M690 1316 L240 1380 L280 1560Z" fill="#F4FAFF" opacity={0.15} />
        <Oi k={0.5} /></g>}
      {/* 13 · sáng: bạt lật, chỉ còn đống nhỏ; chú Ất cúi trộn vữa, không ngẩng */}
      {has("sang") && has("dong") && <g><g transform={Z(540, 1240, 1.2)}><Nen0 g="som" mua="ra" mo="cu" /></g>
        <g opacity={0.9}><path d="M120 1600 Q100 1440 300 1420 L700 1460 Q820 1500 800 1600Z" fill="#2E6AC8" stroke={L} strokeWidth={5} /></g>
        {vach(9).map((_, i) => <Bao key={i} x={260 + (i % 4) * 150 + (i > 3 ? 70 : 0)} y={1600 - Math.floor(i / 4) * 60} s={0.8} />)}
        <path d="M600 1660 Q760 1600 980 1660 Q800 1700 600 1660Z" fill="#8A8A86" stroke={L} strokeWidth={4} />
        <Roi who="atMu" x={880} y={1740} s={1.9} flip e="neutral" mat="xuong" mieng="neutral" dau={14} t={[770, 1600]} p={[840, 1560]} />
        <path d="M840 1560 L760 1660" stroke="#7A5A3A" strokeWidth={12} strokeLinecap="round" /><path d="M750 1650 L800 1640 L770 1690Z" fill="#B8BCC0" stroke={L} strokeWidth={3} />
        <Suong y={1100} k={0.25} /><Oi k={0.3} /></g>}
      {/* 13b · cận Vững gật đầu, nhìn sang chú (chú cúi trộn vữa ở mép khung) */}
      {has("vungGat") && <g><g transform={Z(540, 1100, 1.7)}><Nen0 g="som" mua="ra" mo="cu" /></g>
        <Roi who="atMu" x={950} y={1820} s={2.4} flip e="neutral" mat="xuong" mieng="neutral" dau={16} />
        <Roi who="vung" x={380} y={2380} s={4.2} e="neutral" mieng="neutral" nhin={7} dau={5} /><Oi k={0.35} /></g>}
      {/* 14 · hai thợ búa tạ phá vỏ mộ cũ; Vững đứng sát nhất */}
      {has("dap") && !has("noi") && <g><g transform={Z(540, 1240, 1.3)}><Nen0 g="ngay" mua="ra" mo="dap" /></g>
        {(() => { const a = Math.sin(f / 5) * 40; return <g><Roi who="atMu" x={240} y={1760} s={1.9} e="angry" mieng="neutral" nhin={6} t={[300, 1250 + a]} p={[350, 1270 + a]} /><path d={`M320 ${1260 + a} L520 ${1380 + a * 0.5}`} stroke="#7A5A3A" strokeWidth={14} strokeLinecap="round" /><rect x={500} y={1350 + a * 0.5} width={70} height={46} fill="#4A4A52" stroke={L} strokeWidth={4} transform={`rotate(30 535 ${1373 + a * 0.5})`} /></g>; })()}
        <Roi who="h4" x={640} y={1700} s={1.6} flip e="neutral" mieng="neutral" nhin={-6} them={{ tap: "xayMoAoTho xayMoMuVai" }} />
        <Roi who="vung" x={900} y={1820} s={2.1} flip e="sad" mieng="neutral" nhin={-7} />
        <BuiSang x={540} y={1300} w={500} h={300} c="#E8DCC0" n={40} /><Oi k={0.3} /></g>}
      {/* 14c · thầy Chiểu không nhìn, phẩy tay, nói */}
      {has("dap") && has("noi") && <g><g transform={Z(540, 1240, 1.4)}><Nen0 g="ngay" mua="ra" mo="dap" /></g>
        <Roi who="chieu" x={620} y={2280} s={3.8} e="neutral" mat="xuong" mieng="neutral" o={noi * 0.8} nhin={-6} dau={-4} p={[980, 1500]} gp={1} /><Oi k={0.35} /></g>}
      {/* 15b · Vững đút điện thoại vào túi, xúc cát; móng gạch đang xây */}
      {has("cat") && <g><g transform={Z(540, 1240, 1.2)}><Nen0 g="ngay" mua="ra" mo="mong" /></g>
        <DongCat x={230} y={1700} s={1.1} /><ChongGach x={860} y={1620} s={0.8} /><XoVua x={700} y={1640} s={0.8} />
        <Roi who="vung" x={440} y={1820} s={2.1} e="neutral" mat="xuong" mieng="neutral" dau={10} t={[300, 1650]} p={[560, 1560]} />
        <path d="M560 1550 L300 1680" stroke="#7A5A3A" strokeWidth={13} strokeLinecap="round" /><path d="M300 1680 l-40 -20 l-10 50 l40 10Z" fill="#9AA0A8" stroke={L} strokeWidth={3} />
        <Oi k={0.3} /></g>}
      {/* 16d · sáng sương, bà nội chống gậy đứng một mình nhìn ngôi mộ móng mới rất lâu */}
      {has("baNhin") && <g><Nen0 g="som" mua="ra" mo="mong" suong />
        <Roi who="noi" x={300} y={1620} s={1.55} flip={false} e="sad" mieng="neutral" nhin={6} p={[400, 1420]} />
        <path d="M400 1420 L420 1620" stroke="#5A3A22" strokeWidth={10} strokeLinecap="round" />
        <Suong y={1200} k={0.4} /><TienCanh /><Oi k={0.3} c="#2A3A4A" /></g>}
      {/* 17 · lễ tạ: mộ mới ốp đá xanh, bia xoay hướng; cả họ quỳ kín quanh mâm; thầy đọc sớ xong gấp lại */}
      {has("ta") && !has("noi") && <g><g transform={Z(540, 1240, 1.15)}><Nen0 g="som" mua="ra" mo="moi" huong /></g>
        <MamLe x={540} y={1530} s={0.75} />
        <Roi who="chieu" x={820} y={1560} s={1.5} flip e="neutral" mieng="neutral" nhin={-4} t={[700, 1250]} p={[760, 1250]} />
        <g transform="translate(730 1245)"><rect x={-40} y={-60} width={80} height={110} fill="#F2D27A" stroke={L} strokeWidth={3} /><path d="M-30 -40 H30 M-30 -20 H30 M-30 0 H20" stroke="#B8241E" strokeWidth={4} /></g>
        <Roi who="chieu" x={820} y={1560} s={1.5} flip chiTay t={[700, 1250]} p={[760, 1250]} />
        {vach(10).map((_, i) => <Roi key={i} who={i === 2 ? "noi" : i === 4 ? "bo" : i === 6 ? "at" : KH[i % 8]} x={40 + (i % 5) * 230 + (i > 4 ? 110 : 0)} y={1720 + (i > 4 ? 200 : 0)} s={1.3 + (i > 4 ? 0.4 : 0)} quy lung />)}
        <Oi k={0.3} /></g>}
      {/* 17b · thầy cầm sớ đứng trước mộ đá, nói với cả họ */}
      {has("ta") && has("noi") && <g><g transform={Z(540, 1200, 1.5)}><Nen0 g="som" mua="ra" mo="moi" huong /></g>
        <Roi who="chieu" x={540} y={2080} s={2.9} e="neutral" mieng="neutral" o={noi * 0.8} nhin={0} t={[380, 1600]} p={[690, 1560]} />
        <g transform="translate(700 1555) rotate(8)"><rect x={-50} y={-80} width={100} height={150} fill="#F2D27A" stroke={L} strokeWidth={4} /><path d="M-36 -50 H36 M-36 -24 H36 M-36 2 H26" stroke="#B8241E" strokeWidth={5} /></g>
        <Roi who="chieu" x={540} y={2080} s={2.9} chiTay t={[380, 1600]} p={[690, 1560]} />
        {vach(4).map((_, i) => <Roi key={i} who={KH[(i + 3) % 8]} x={80 + i * 300} y={2200} s={2.0} quy lung />)}
        <Oi k={0.35} /></g>}
      {/* 17c · cận thầy xòe năm ngón tay (năm mươi triệu) */}
      {has("nam") && <g><g transform={Z(540, 1150, 1.9)}><Nen0 g="som" mua="ra" mo="moi" /></g>
        <Roi who="chieu" x={460} y={2600} s={5.0} e="neutral" mieng="neutral" o={noi * 0.85} nhin={4} p={[900, 1500]} gp={1} />
        <g transform="translate(900 1470)"><ellipse rx={56} ry={62} fill="#D2A47E" stroke={L} strokeWidth={5} />{[-40, -18, 6, 30].map((c, i) => <rect key={i} x={c - 10} y={-150 + Math.abs(i - 1.5) * 12} width={20} height={100} rx={10} fill="#D2A47E" stroke={L} strokeWidth={4} transform={`rotate(${(i - 1.5) * 9} ${c} -40)`} />)}<rect x={40} y={-40} width={20} height={70} rx={10} fill="#D2A47E" stroke={L} strokeWidth={4} transform="rotate(-50 50 0)" /></g>
        <Oi k={0.4} /></g>}
      {/* 18 · bà nội chống gậy đứng dậy giữa đám người đang quỳ, nói chậm mà rắn */}
      {has("baDung") && <g><g transform={Z(540, 1200, 1.4)}><Nen0 g="som" mua="ra" mo="moi" huong /></g>
        <Roi who="noi" x={460} y={1980} s={2.9} e="neutral" mieng="neutral" o={noi * 0.7} nhin={6} p={[650, 1580]} />
        <path d="M650 1580 L690 1990" stroke="#5A3A22" strokeWidth={14} strokeLinecap="round" />
        <Roi who="chieu" x={900} y={1640} s={1.6} flip e="surprised" mieng="neutral" nhin={-6} />
        {vach(4).map((_, i) => <Roi key={i} who={KH[(i + 1) % 8]} x={i < 2 ? 60 + i * 180 : 760 + (i - 2) * 220} y={2120} s={1.9} quy lung />)}
        <Oi k={0.35} /></g>}
      {/* 18b · thầy gượng gật, cả họ quỳ nhìn lên */}
      {has("thayGat") && <g><g transform={Z(540, 1150, 1.6)}><Nen0 g="som" mua="ra" mo="moi" /></g>
        <Roi who="chieu" x={620} y={2200} s={3.4} e="sad" mieng="neutral" nhin={-4} dau={6} />
        {vach(3).map((_, i) => <Roi key={i} who={KH[(i + 4) % 8]} x={80 + i * 140} y={2040} s={2.0} quy e="neutral" mieng="neutral" nhin={6} />)}
        <Oi k={0.35} /></g>}
      {/* 19 · dọn lễ: góc bờ ruộng xa, thím kéo tay Vững ra, mắt đỏ */}
      {has("thimKeo") && <g><g transform={Z(800, 1200, 1.1)}><Nen0 g="som" mua="ra" mo="moi" /></g>
        <Roi who="thim" x={380} y={1720} s={2.0} e="sad" mieng="neutral" nhin={6} p={[600, 1340]} />
        <Roi who="vung" x={660} y={1740} s={2.05} flip e="sad" mieng="neutral" nhin={-6} t={[600, 1340]} />
        {vach(4).map((_, i) => <Roi key={i} who={KH[i]} x={820 + i * 60} y={1260} s={0.6} />)}
        <TienCanh /><Oi k={0.3} /></g>}
      {/* 19b · cận thím, mắt đỏ hoe, thì thầm */}
      {has("thim") && has("noi") && <g><g transform={Z(700, 1100, 1.8)}><Nen0 g="som" mua="ra" mo="moi" /></g>
        <Roi who="vung" x={950} y={2500} s={4.2} lung />
        <Roi who="thim" x={420} y={2380} s={4.1} e="sad" mat="khoc" mieng="neutral" o={noi * 0.7} nhin={5} /><Oi k={0.4} /></g>}
      {/* 21 · Vững đứng giữa đồng, lạnh người, nhìn về ngôi mộ đá xa */}
      {has("vungDung") && <g><Nen0 g="ngay" mua="ra" mo="moi" y0={900} />
        <Roi who="vung" x={760} y={2000} s={3.2} flip e="sad" mieng="neutral" nhin={-7} tham />
        <TienCanh /><Oi k={0.35} /></g>}
      {/* 21b · qua vai Vững: xa xa chú Ất cười nói, khuân mâm lễ lên xe máy */}
      {has("atCuoi") && <g><Nen0 g="ngay" mua="ra" mo="moi" y0={860} />
        <XeMay x={760} y={1440} s={0.6} flip mau="#2A4A8A" />
        <Roi who="at" x={600} y={1450} s={1.1} e="happy" mieng="happy" nhin={6} t={[640, 1270]} p={[720, 1270]} /><g transform="translate(680 1260) scale(0.35)"><MamLe x={0} y={0} /></g>
        <Roi who="vung" x={240} y={2300} s={4.4} lung />
        <Oi k={0.35} /></g>}
      {/* 30 · sáng giỗ ông: mộ đá xanh, ở chân mộ một bao xi măng mới còn nguyên */}
      {has("gio") && !has("gioBa") && <g><g transform={Z(540, 1250, 1.3)}><Nen0 g="som" mua="ra" mo="moi" huong suong /></g>
        <Bao x={540} y={1440} s={1.4} moi /><Quang x={540} y={1400} r={260} k={0.25} c="#FFF6D8" />
        <Suong y={1100} k={0.3} /><DaiToi y={1540} h={440} k={0.5} /><Oi k={0.3} /></g>}
      {/* 30b · bà nội ngồi cạnh bao xi măng, đặt tay lên; gà gáy (dải tối sau chữ CANH BA) */}
      {has("gioBa") && <g><g transform={Z(540, 1300, 1.5)}><Nen0 g="som" mua="ra" mo="moi" huong suong /></g>
        <Bao x={680} y={1520} s={1.5} moi />
        <Roi who="noi" x={380} y={1600} s={2.3} quy e="sad" mieng="neutral" nhin={6} p={[640, 1430]} />
        <Suong y={1300} k={0.3} /><DaiToi y={380} h={820} k={0.55} /><Oi k={0.3} /></g>}
    </g>
  );
};

export const DONG_BG: Record<string, BgTap> = {
  xayMoDong: {
    label: "Cánh đồng và mộ ông giữa nghĩa trang nhỏ (Thái Bình, dựng): gò đất cao, mộ cũ vôi xám rêu / đập lộ đất vàng nứt / móng gạch / mộ mới ốp đá xanh bóng; ruộng lúa xanh tháng Bảy hoặc gốc rạ cuối năm; người vẽ sẵn",
    variants: { moi: "sáng lễ tạ, mộ đá xanh, mâm lễ, họ đứng xa", sang: "sáng lễ tạ, mộ đá xanh, mâm lễ, họ đứng xa · sáng, chỉ còn đống bao nhỏ, chú trộn vữa", thayXa: "chiều, thầy cắm thanh sắt cạnh mộ cũ, cả nhà đứng xa", som: "rằm tháng Bảy tinh mơ, ba người đi bờ ruộng · ông thầy đứng khấn mộ bên, ba người nhìn từ sau", di: "rằm tháng Bảy tinh mơ, ba người đi bờ ruộng", thay: "ông thầy đứng khấn mộ bên, ba người nhìn từ sau · cận thầy nói · thầy phẩy tay nói · thầy cầm sớ nói", noi: "người chính mở miệng theo giọng cảnh", boSung: "cận bố đứng sững", sat: "thầy cầm thanh sắt ướt nói", bamDot: "thầy bấm đốt, bố cúi, chú út nhìn ra ruộng", boCui: "cận bố cúi gằm", thayVe: "thầy đi bờ ruộng ra về", vang: "đồng chạng vạng vắng (cảnh mời)", dem: "đêm, chồng bao xi măng phủ bạt, soi đèn đếm", bao: "đêm, chồng bao xi măng phủ bạt, soi đèn đếm", dong: "sáng, chỉ còn đống bao nhỏ, chú trộn vữa", vungGat: "cận người kể gật", dap: "thợ búa tạ đập vỏ mộ · thầy phẩy tay nói", cat: "xúc cát cạnh móng gạch", baNhin: "bà cụ chống gậy nhìn mộ móng mới trong sương", ta: "lễ tạ, cả họ quỳ, thầy gấp sớ · thầy cầm sớ nói", nam: "thầy xòe năm ngón", baDung: "bà cụ đứng dậy giữa đám quỳ nói", thayGat: "thầy gượng gật", thimKeo: "góc bờ ruộng, thím kéo tay cháu", thim: "cận thím nói", vungDung: "người kể đứng giữa đồng", atCuoi: "chú út cười khuân mâm lên xe (qua vai)", gio: "sáng giỗ, bao xi măng mới ở chân mộ", gioBa: "bà cụ đặt tay lên bao, dải tối gà gáy" },
    outdoor: true,
    render: (v) => <DongBg variant={v} />,
  },
};
export { tron, XeTai, DienThoai };
