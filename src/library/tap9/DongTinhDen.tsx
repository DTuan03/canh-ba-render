import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BoMoi, Cot, CuaMo, GheNhua, HangKhach, Kiem, NenGach, NonLa, Oi, Quang, Quat, Tran, TuongVoi, Chieu, GoiKeo, useHas } from "./DongTinhChung";
import { clampX, KhanPhu, Roi, useNoi, vach } from "./DongTinhNguoi";

/* GIAN ĐỀN BÀ SA nhìn TỪ PHÍA BAN RA CỬA (máy đặt ở ban thờ, "mắt Thánh"): người hầu quay mặt về máy, sau lưng là chiếu, ba hàng ghế nhựa khách,
 * cửa bức bàn mở ra sân đêm có lũy tre và trăng, hai cột lim, trần rui mè. Dùng cho LẦN MỘT (mắt Dịu): cô thấy hết, nên khách, mẹ, bố đều trong khung cùng cô.
 * Chỗ đứng: người hầu quỳ/đứng ở y≈1480 (s 1.5); hàng ghế y 1180/1080/990; mẹ Dịu (nón trên đùi) hàng hai, bố Toản (sơ mi kẻ) hàng cuối phải. */
const lift = (bia: boolean) => (bia ? -330 : 0);
/** ba hàng ghế khách nhìn từ chiếu: hàng 1 (y 1180) 4 người, hàng 2 (1080) 5 người có mẹ Dịu, hàng 3 (990) 5 người có ông Toản; vai: vái */
const Khach: React.FC<{ vai?: boolean; e?: "neutral" | "surprised" | "sad" | "happy"; khoanh?: boolean; mat?: boolean; toanDi?: boolean }> = ({ vai, e = "neutral", khoanh = true, toanDi }) => <g>
  <HangKhach d={[[150, 990, 0.38, "k3"], [330, 990, 0.38, "k4"], [540, 990, 0.38, "k9"], [730, 990, 0.38, "k5"]]} vai={vai} e={e} />
  {!toanDi && <g><GheNhua x={900} y={988} s={0.36} c="#2E5C9E" /><Roi who="toan" x={900} y={990} s={0.38} quy e="neutral" mieng="neutral" t={khoanh ? [930, 905] : [892, 900]} p={khoanh ? [870, 905] : [908, 900]} gt={khoanh ? -1 : -1} gp={khoanh ? 1 : 1} /></g>}
  {toanDi && <GheNhua x={900} y={988} s={0.36} c="#2E5C9E" />}
  <HangKhach d={[[60, 1080, 0.46, "k1"], [260, 1080, 0.46, "k6"], [800, 1080, 0.46, "k7"], [1000, 1080, 0.46, "k8"]]} vai={vai} e={e} />
  <GheNhua x={530} y={1078} s={0.44} /><Roi who="me" x={530} y={1080} s={0.46} quy e={e === "happy" ? "happy" : "neutral"} mieng="neutral" t={vai ? [526, 1011] : [500, 1030]} p={vai ? [534, 1011] : [560, 1030]} gt={1} gp={-1} /><NonLa x={530} y={1040} s={0.42} r={-6} />
  <HangKhach d={[[-20, 1180, 0.55, "k2"], [200, 1180, 0.55, "k10"], [880, 1180, 0.55, "thinh"], [1100, 1180, 0.55, "k4"]]} vai={vai} e={e} />
</g>;
const Gian: React.FC<{ bia?: boolean; children?: React.ReactNode; sang?: number }> = ({ bia = false, children, sang = 1 }) => { const d = lift(bia); return <g>
  <g transform={`translate(0 ${d})`}>
    <Tran y={330} toi /><TuongVoi y0={310} y1={1000} toi /><CuaMo x={390} y={380} w={300} h={620} dem />
    {/* bóng nến đỏ từ ban (máy) hắt lên tường */}<Quang x={540} y={1150} r={900} k={0.5 * sang} c="#FF9040" />
    <Cot x={120} y={1000} h={720} toi /><Cot x={960} y={1000} h={720} toi />
    <NenGach y0={1000} toi /><Chieu q={[[150, 1030], [930, 1030], [1250, 1700], [-170, 1700]]} n={16} v="#B8302A" c="#C8A860" />
    {/* viền chiếu hoa, hai cây nến hai mép ban (tiền cảnh dưới) */}
    <path d="M-170 1700 L150 1030 M1250 1700 L930 1030" stroke="#8A2A20" strokeWidth={4} />
  </g>
  {children}
  <Oi k={0.5} />
</g>; };
/** người hầu lần một: ao = diuTrang|diuXanh|diuHong|diuVan, cầm gì tùy variant */
const DenBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Den", variant), bia = has("bia");
  const d = lift(bia || has("mo"));
  const y = 1480 + d;
  // bìa / cảnh 1: Dịu áo xanh lá khăn lệch quỳ sụp về phía máy, hai vai run; bà Sa đứng cúi đỡ bên phải
  if (bia || has("mo")) return <Gian bia>
    <Khach khoanh />
    <Roi who="diuLech" x={500} y={y - 20} s={1.4} quy cui={26} dau={14} mat="khoc" e="sad" mieng="sad" run={3} t={[360, y - 40]} p={[600, y - 30]} gt={-1} gp={1} />
    <Roi who="sa" x={840} y={y + 40} s={1.5} cui={0} dau={14} e="sad" mieng="neutral" mat="xuong" nhin={-6} t={[580, y - 236]} p={[640, y - 150]} gt={1} gp={1} />
  </Gian>;
  // cận mặt Dịu khóc, khăn lệch, bàn tay bà Sa trên vai (cảnh 1b, nói)
  if (has("mo2")) return <Gian>
    <Khach khoanh />
    <Roi who="diuLech" x={540} y={1900} s={2.4} quy cui={10} dau={8} mat="khoc" e="sad" mieng="sad" o={noi} run={2} t={[300, 1800]} p={[790, 1800]} gt={-1} gp={1} />
    <Roi who="sa" x={950} y={1960} s={2.3} cui={0} dau={12} e="sad" mieng="neutral" mat="xuong" nhin={-6} t={[620, 1560]} p={[860, 1560]} gt={-1} gp={1} khongP />
  </Gian>;
  // trùm khăn: Dịu ngồi giữa (khăn vấn đen), hai hầu dâng quỳ hai bên nâng khăn đỏ hạ dần xuống
  if (has("trum")) { const ha = interpolate(f, [10, 70], [0, 1], clampX); return <Gian>
    <Khach />
    <Roi who="hd1" x={250} y={1500} s={1.15} quy e="neutral" mat="xuong" p={[430, 1150 - (1 - ha) * 250]} gp={1} />
    <Roi who="hd2" x={830} y={1500} s={1.15} quy e="neutral" mat="xuong" t={[650, 1150 - (1 - ha) * 250]} gt={-1} />
    <Roi who="diuVan" x={540} y={1500} s={1.3} quy e="neutral" mat="nham" mieng="neutral" t={[500, 1310]} p={[580, 1310]} gt={-1} gp={1} run={1.5} />
    <KhanPhu x={540} y={1500} s={1.3} quy ha={ha} />
  </Gian>; }
  // trong khăn: toàn đỏ tối, ánh nến lọt qua vải (nhìn từ trong ra), bóng ông Vịnh gảy đàn mờ bên phải
  if (has("trongKhan")) return <g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#4A0A0A" />
    {vach(7).map((_, i) => <Quang key={i} x={200 + i * 120} y={1100 + Math.sin(i) * 60} r={160 + Math.sin(f / 9 + i) * 20} k={0.5} c="#FF6A3A" />)}
    <path d={`M-300 ${600 + Math.sin(f / 30) * 10} Q540 ${520 + Math.sin(f / 22) * 16} 1380 ${600 + Math.sin(f / 26) * 10}`} stroke="#7A1A14" strokeWidth={6} fill="none" />{vach(9).map((_, i) => <path key={i} d={`M${-200 + i * 190} -300 Q${-150 + i * 190 + Math.sin(f / 40 + i) * 20} 900 ${-220 + i * 190} 2300`} stroke="#5E100E" strokeWidth={30} fill="none" opacity={0.6} />)}
    {/* bóng mờ ông Vịnh và cây đàn qua vải */}<g opacity={0.28}><Roi who="vinh" x={880} y={1600} s={1.3} ngoi dau={-8} t={[760, 1300]} p={[900, 1380]} gt={1} gp={-1} them={{ shirt: "#1A0606", robe: "#1A0606", skin: "#2A0808", hairColor: "#2A0808", pants: "#1A0606", tap: "" }} /><rect x={700} y={1180} width={40} height={300} transform="rotate(-25 720 1330)" fill="#1A0606" /><circle cx={800} cy={1480} r={90} fill="#1A0606" /></g>
    <rect x={-300} y={-300} width={1680} height={2300} fill="#2A0404" opacity={0.35 + 0.2 * Math.sin(f / 12)} />
    <Oi k={0.6} c="#1A0202" />
  </g>;
  // giá Quan Đệ Nhất: Dịu trong khăn (khăn chùm kín), hai hầu dâng hai bên vừa tung khăn (khăn bay lên)
  if (has("tungKhan")) { const t = interpolate(f, [20, 50], [0, 1], clampX); return <Gian>
    <Khach vai />
    <Roi who="hd1" x={250} y={1500} s={1.15} quy e="neutral" mat="xuong" p={[440, 1070 - t * 120]} gp={1} />
    <Roi who="hd2" x={830} y={1500} s={1.15} quy e="neutral" mat="xuong" t={[640, 1070 - t * 120]} gt={-1} />
    <Roi who="diuVan" x={540} y={1500} s={1.3} quy e="neutral" mat="nham" mieng="neutral" t={[500, 1290]} p={[580, 1290]} gt={-1} gp={1} />
    <g transform={`translate(0 ${-t * 150}) rotate(${t * -6} 540 1100)`}><KhanPhu x={540} y={1500} s={1.3} quy ha={1 - t * 0.3} /></g>
  </Gian>; }
  // giá Quan Đệ Tam: áo trắng khăn xếp trắng, cầm kiếm hai tay, động tác cứng (nhìn thẳng mặt: mắt mở, nghiêm)
  if (has("kiem")) { const g = Math.sin(f / 14) * 6; return <Gian>
    <Khach vai e="neutral" />
    <Roi who="diuTrang" x={540} y={1560} s={1.5} e="neutral" mieng="neutral" mat="to" t={[350, 1250 + g]} p={[770, 1010 + g]} gt={-1} gp={1} dai={70} khongP />
    <Kiem x={770} y={1010 + g} s={1.1} r={8 + g * 0.5} />
    <Roi who="diuTrang" x={540} y={1560} s={1.5} chiTay t={[350, 1250 + g]} p={[770, 1010 + g]} gt={-1} gp={1} dai={70} />
  </Gian>; }
  // giá Chầu Lục: áo xanh lá, hai bó mồi cháy xoay hai tay, mặt căng mắt mở to; bố cuối khoanh tay
  if (has("moi")) { const a = f / 7, tx = 310 - 50 * Math.cos(a), ty = 1180 - 70 * Math.sin(a), px = 770 + 50 * Math.cos(a), py = 1180 + 70 * Math.sin(a); return <Gian sang={1.4}>
    <Khach vai e="happy" khoanh />
    <Quang x={540} y={1150} r={700} k={0.9} c="#FFB050" />
    <Roi who="diuXanh" x={540} y={1560} s={1.5} e="neutral" mieng="neutral" mat="to" ng={Math.sin(a) * 4} t={[tx, ty]} p={[px, py]} gt={-1} gp={1} dai={74} khongT khongP />
    <BoMoi x={tx} y={ty} s={0.9} r={-30 + Math.cos(a) * 20} i={0} /><BoMoi x={px} y={py} s={0.9} r={30 - Math.cos(a) * 20} i={1} />
    <Roi who="diuXanh" x={540} y={1560} s={1.5} chiTay ng={Math.sin(a) * 4} t={[tx, ty]} p={[px, py]} gt={-1} gp={1} dai={74} />
  </Gian>; }
  // phát lộc: Dịu áo xanh ngồi, tay run đưa gói kẹo; bà Thịnh quỳ sát trước nắm lấy tay cô (bà cụ quay lưng về máy)
  if (has("loc")) { const r = Math.sin(f / 1.8) * 3; return <Gian>
    <Khach e="happy" />
    <Roi who="diuXanh" x={420} y={1520} s={1.4} quy e="neutral" mieng="neutral" mat="to" nhin={3} cui={12} t={[590 + r, 1540]} p={[630, 1550 + r]} gt={-1} gp={1} />
    <GoiKeo x={610} y={1530} s={0.7} r={-20} />
    <Roi who="thinh" x={760} y={1760} s={1.2} quy lung cui={16} t={[560, 1600]} p={[640, 1625]} gt={-1} gp={1} />
  </Gian>; }
  // giá Cô Chín: áo hồng, múa quạt, mặt dịu lại, mắt nhìn xuống quạt (không nhìn ra hàng ghế)
  if (has("coChin")) { const a = Math.sin(f / 16) * 90, b = Math.cos(f / 16) * 30; return <Gian sang={1.1}>
    <Khach vai e="happy" toanDi={has("vang")} />
    <Roi who="diuHong" x={540} y={1560} s={1.5} e="neutral" mieng="neutral" mat="xuong" dau={6} ng={a * 0.03} t={[280 + a * 0.5, 1300 + b]} p={[800 + a * 0.5, 1300 - b]} gt={-1} gp={1} dai={74} khongT khongP />
    <Quat x={280 + a * 0.5} y={1300 + b} s={0.8} r={-40 + a * 0.2} /><Quat x={800 + a * 0.5} y={1300 - b} s={0.8} r={40 + a * 0.2} />
    <Roi who="diuHong" x={540} y={1560} s={1.5} chiTay dau={6} ng={a * 0.03} t={[280 + a * 0.5, 1300 + b]} p={[800 + a * 0.5, 1300 - b]} gt={-1} gp={1} dai={74} />
  </Gian>; }
  return <Gian><Khach /></Gian>;
};
export const DEN: Record<string, BgTap> = {
  dongTinhDen: {
    label: "Đền bà Sa (dựng) nhìn TỪ BAN RA CỬA: người hầu quay mặt về máy (y≈1480–1560), chiếu, ba hàng ghế nhựa (mẹ nón hàng hai, bố cuối), cửa mở ra sân đêm lũy tre",
    variants: { bia: "bìa: Dịu áo xanh lá khăn lệch quỳ sụp, bà Sa cúi đỡ (vật chính trên y 1130)", mo: "cảnh 1 như bìa", mo2: "cận mặt Dịu khóc, tay bà Sa trên vai", trum: "khăn phủ diện hạ xuống, hai hầu dâng", trongKhan: "trong khăn: đỏ tối, nến lọt qua vải, bóng ông Vịnh", tungKhan: "giá Quan Đệ Nhất: hầu dâng tung khăn", kiem: "giá Quan Đệ Tam: áo trắng cầm kiếm cứng", moi: "giá Chầu Lục: múa mồi, mặt căng mắt to, bố cuối khoanh tay", loc: "phát lộc: tay run đưa kẹo, bà Thịnh nắm tay", coChin: "giá Cô Chín: áo hồng múa quạt, mắt nhìn xuống quạt", vang: "ghế bố trống (đi với coChin)", noi: "mở miệng theo giọng" },
    render: (v) => <DenBg variant={v} />,
  },
};
