import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanTho, BoMoi, Chieu, Cot, DanNguyet, GoiKeo, Kiem, NenGach, Oi, Phach, Quang, Quat, Tran, TuongVoi, useHas } from "./DongTinhChung";
import { clampX, KhanPhu, Roi, useNoi } from "./DongTinhNguoi";

/* GIAN ĐỀN BÀ SA nhìn VÀO BAN, máy đặt ở GÓC CHIẾU BÊN PHẢI, chỗ ông Vịnh ngồi: tiền cảnh dưới phải là lưng ông Vịnh (khăn xếp đen) và cần đàn nguyệt,
 * giữa là chiếu hầu với người hầu (nhìn từ sau, chếch phải), sau là ban thờ sơn son, khám rèm đỏ, hoành phi, câu đối, nến, khay mồi góc ban phải.
 * Dùng cho LẦN HAI (mắt ông Vịnh), cảnh "hai mét", cảnh bà Sa xem căn ban ngày. Người hầu đứng y≈1420 (s 1.25), quỳ y≈1400. */
const Gian: React.FC<{ ngay?: boolean; children?: React.ReactNode; khay?: boolean; lua?: number; sang?: number }> = ({ ngay, children, khay = true, lua = 0, sang = 1 }) => <g>
  <Tran y={300} toi={!ngay} /><TuongVoi y0={280} y1={1000} toi={!ngay} />
  {ngay && <Quang x={-100} y={700} r={700} k={0.5} c="#FFF6D0" />}
  <BanTho x={430} y={1000} s={0.78} khay={khay} lua={lua} ngay={ngay} />
  <Cot x={-60} y={1000} h={760} toi={!ngay} /><Cot x={860} y={1000} h={760} toi={!ngay} />
  <NenGach y0={1000} toi={!ngay} /><Chieu q={[[60, 1040], [760, 1040], [1000, 1560], [-220, 1560]]} n={14} v="#B8302A" c="#C8A860" />
  {!ngay && <Quang x={430} y={900} r={760 * sang} k={0.45 * sang} c="#FFA040" />}
  {children}
  <Oi k={ngay ? 0.3 : 0.5} />
</g>;
/** lưng ông Vịnh tiền cảnh dưới phải: vai áo the, khăn xếp đen, cần đàn nguyệt dựng chéo; gay: tay gảy */
const LungVinh: React.FC<{ x?: number; y?: number; s?: number; gay?: boolean }> = ({ x = 900, y = 2000, s = 1.9, gay = true }) => { const f = useCurrentFrame(), g = gay ? Math.sin(f / 2.2) * 10 : 0; return <g>
  <Roi who="vinh" x={x} y={y} s={s} ngoi lung t={[x - 150 * s * 0.3 - 60, y - 290 * s * 0.5 + g]} p={[x - 40, y - 200 * s * 0.5]} gt={1} gp={-1} dai={62} />
  <DanNguyet x={x - 90} y={y - 120} s={s * 0.62} r={-38} rung={gay} />
</g>; };
const BanBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Ban", variant);
  // hai mét: Dịu quỳ sụp giữa chiếu (lưng), ông Vịnh ngồi góc phải với đàn, hai vệt sáng nến; cả gian rộng
  if (has("haimet")) return <Gian>
    <Roi who="diuLech" x={430} y={1400} s={1.2} quy lung cui={30} t={[330, 1395]} p={[520, 1395]} gt={1} gp={-1} run={3} />
    <Roi who="vinh" x={920} y={1500} s={1.25} ngoi dau={-6} nhin={-5} e="neutral" mieng="neutral" t={[800, 1300]} p={[900, 1380]} gt={1} gp={-1} />
    <DanNguyet x={860} y={1380} s={0.6} r={-50} />
    <path d="M520 1480 H780" stroke="#FFF" strokeOpacity={0.5} strokeWidth={3} strokeDasharray="12 10" /><text x={650} y={1465} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={700} fontSize={30} fill="#FFF" fillOpacity={0.7} textAnchor="middle">hai mét</text>
  </Gian>;
  // ban ngày: bà Sa ngồi chiếu xem cho Dịu (áo cánh trắng, tóc dài), bàn tay Dịu trong tay bà; không tiền, không sổ
  if (has("xem")) return <g><Gian ngay khay={false}>
    <Roi who="sa" x={300} y={1420} s={1.15} ngoi e="neutral" mieng="neutral" nhin={6} mat="xuong" t={[470, 1270]} p={[480, 1300]} gt={-1} gp={-1} />
    <Roi who="diu" x={680} y={1430} s={1.15} ngoi flip e="sad" mieng="neutral" mat="xuong" dau={4} t={[500, 1280]} p={[560, 1310]} gt={1} gp={1} />
  </Gian></g>;
  // góc ông Vịnh lúc vắng: chiếu trống, đàn nguyệt dựng ở cột phải, cặp phách, ấm chén nhỏ, nến ban
  if (has("goc")) return <Gian>
    <DanNguyet x={800} y={1440} s={0.75} r={-22} /><Phach x={700} y={1500} s={0.8} r={-10} />
    <g transform="translate(900 1540)"><path d="M-40 0 Q-46 -60 0 -62 Q46 -60 40 0Z" fill="#E8E4DA" stroke="#2B2233" strokeWidth={4} /><path d="M40 -40 q26 -8 30 -24" stroke="#2B2233" strokeWidth={5} fill="none" /><path d="M-30 20 l-4 -30 h24 l-4 30Z M20 20 l-4 -30 h24 l-4 30Z" fill="#F4F2EA" stroke="#2B2233" strokeWidth={3} /></g>
    <ellipse cx={760} cy={1540} rx={200} ry={60} fill="#B8302A" opacity={0.6} />
  </Gian>;
  // cận ông Vịnh ngồi góc, đàn nguyệt trên đùi, mắt nhìn sang chiếu bên trái (thẻ LẦN HAI), nói khi có "noi"
  if (has("vinh")) return <Gian sang={0.8}>
    <Roi who="vinh" x={620} y={1820} s={1.9} ngoi dau={-4} nhin={-6} e="neutral" mieng="neutral" o={noi} t={[400, 1440]} p={[560, 1560]} gt={1} gp={-1} dai={70} />
    <DanNguyet x={470} y={1540} s={0.95} r={-42} rung />
  </Gian>;
  // trùm khăn nhìn từ chỗ ông Vịnh: lưng Dịu (vai run), hai hầu dâng, khăn hạ; đàn tiền cảnh
  if (has("trum")) { const ha = interpolate(f, [10, 70], [0, 1], clampX); return <Gian>
    <Roi who="hd1" x={210} y={1420} s={0.95} quy lung t={[320, 1130 - (1 - ha) * 200]} p={[340, 1180 - (1 - ha) * 200]} gt={-1} gp={-1} />
    <Roi who="hd2" x={650} y={1420} s={0.95} quy lung t={[540, 1180 - (1 - ha) * 200]} p={[560, 1130 - (1 - ha) * 200]} gt={1} gp={1} />
    <Roi who="diuVan" x={430} y={1420} s={1.1} quy lung t={[400, 1270]} p={[460, 1270]} gt={1} gp={-1} run={2.5} />
    <KhanPhu x={430} y={1420} s={1.1} quy ha={ha} />
    <LungVinh />
  </Gian>; }
  // giá Quan Đệ Tam từ chỗ ông Vịnh: Dịu áo trắng quay về phía ông, hai tay cầm kiếm cứng; ông vừa gảy vừa nhìn
  if (has("kiem")) { const g = Math.sin(f / 14) * 6; return <Gian>
    <Roi who="diuTrang" x={430} y={1480} s={1.3} e="neutral" mieng="neutral" mat="to" dau={8} nhin={4} t={[300, 1060 + g]} p={[470, 1010 + g]} gt={-1} gp={1} dai={68} khongP />
    <Kiem x={470} y={1010 + g} s={1} r={-24 + g * 0.5} />
    <Roi who="diuTrang" x={430} y={1480} s={1.3} chiTay t={[300, 1060 + g]} p={[470, 1010 + g]} gt={-1} gp={1} dai={68} />
    <LungVinh />
  </Gian>; }
  // lễ: Dịu quỳ cúi hết cái lưng sát chiếu (nhìn từ sau chếch), hai tay chắp trước trán
  if (has("le")) { const c = interpolate(f, [0, 40], [10, 60], clampX); return <Gian>
    <Roi who="diuTrang" x={430} y={1420} s={1.3} quy lung cui={c} dau={c * 0.3} t={[380, 1420 - 60 + c * 0.5]} p={[480, 1420 - 60 + c * 0.5]} gt={1} gp={-1} />
    <LungVinh gay={false} />
  </Gian>; }
  // giá Chầu Lục từ chỗ ông Vịnh: Dịu áo xanh múa mồi (lưng xoay), tay ông trên phách tiền cảnh
  if (has("moi") || has("lung")) { const a = f / 7, tx = 430 - 200 * Math.cos(a), ty = 1060 - 90 * Math.sin(a), px = 430 + 200 * Math.cos(a), py = 1060 + 90 * Math.sin(a); return <Gian sang={1.3}>
    <Quang x={430} y={1100} r={600} k={0.8} c="#FFB050" />
    <Roi who="diuXanh" x={430} y={1480} s={1.3} lung ng={Math.sin(a) * 4} t={[tx, ty]} p={[px, py]} gt={1} gp={-1} dai={66} khongT khongP />
    <BoMoi x={tx} y={ty} s={0.8} r={-30 + Math.cos(a) * 20} i={0} /><BoMoi x={px} y={py} s={0.8} r={30 - Math.cos(a) * 20} i={1} />
    <Roi who="diuXanh" x={430} y={1480} s={1.3} chiTay lung ng={Math.sin(a) * 4} t={[tx, ty]} p={[px, py]} gt={1} gp={-1} dai={66} />
    <g transform="translate(860 1700)"><Phach x={0} y={0} s={1.5} r={-12} go={Math.max(0, Math.sin(f / 2.2))} /><path d="M-60 -40 Q-140 -20 -200 60" stroke="#2B2233" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M-60 -40 Q-140 -20 -200 60" stroke="#C9966E" strokeWidth={18} fill="none" strokeLinecap="round" /></g>
    <LungVinh x={980} y={2080} s={1.9} gay={false} />
  </Gian>; }
  // phát lộc từ chỗ ông Vịnh: Dịu áo xanh ngồi nghiêng, bà Thịnh nắm tay rồi quay sang người bên lau nước mắt
  if (has("loc")) { const q = interpolate(f, [40, 80], [0, 1], clampX); return <Gian>
    <Roi who="diuXanh" x={380} y={1440} s={1.2} quy e="neutral" mieng="neutral" mat="to" nhin={5} dau={6} cui={8} t={[530, 1340]} p={[556, 1356]} gt={-1} gp={1} />
    <GoiKeo x={548} y={1332} s={0.6} r={-15} />
    <Roi who="thinh" x={640} y={1500} s={1.05} quy flip={q > 0.5} e="sad" mieng="sad" mat={q > 0.5 ? "khoc" : "xuong"} dau={q > 0.5 ? -10 : 12} t={q > 0.5 ? [575, 1350] : [555, 1350]} p={q > 0.5 ? [680, 1372] : [600, 1372]} gt={-1} gp={1} />
    <Roi who="k9" x={880} y={1540} s={1.05} quy e="sad" mieng="neutral" mat="xuong" nhin={-5} t={[800, 1360]} p={[860, 1400]} gt={-1} gp={1} />
  </Gian>; }
  // ông Vịnh hát: cận ông mắt nhắm, miệng há hát (nghiêm), đàn rung; Dịu áo hồng múa quạt xa trên chiếu
  if (has("hat")) { const a = Math.sin(f / 16) * 60; return <Gian sang={1.1}>
    <Roi who="diuHong" x={380} y={1300} s={0.9} e="neutral" mieng="neutral" mat="xuong" dau={6} t={[230 + a * 0.4, 1170]} p={[530 + a * 0.4, 1170]} gt={-1} gp={1} dai={50} khongT khongP />
    <Quat x={230 + a * 0.4} y={1170} s={0.5} r={-50} /><Quat x={530 + a * 0.4} y={1170} s={0.5} r={50} />
    <Roi who="diuHong" x={380} y={1300} s={0.9} chiTay dau={6} t={[230 + a * 0.4, 1170]} p={[530 + a * 0.4, 1170]} gt={-1} gp={1} dai={50} />
    <Roi who="vinh" x={800} y={2000} s={2} ngoi dau={-10} mat="nham" e="neutral" mieng="neutral" o={0.5 + Math.sin(f / 5) * 0.3} t={[560, 1560]} p={[760, 1700]} gt={1} gp={-1} dai={74} />
    <DanNguyet x={640} y={1680} s={1} r={-40} rung />
  </Gian>; }
  return <Gian khay lua={0} />;
};
export const BAN: Record<string, BgTap> = {
  dongTinhBan: {
    label: "Đền bà Sa (dựng) nhìn VÀO BAN từ góc ông Vịnh (bên phải): lưng ông Vịnh + đàn tiền cảnh, người hầu trên chiếu (đứng y≈1480, quỳ 1420), ban sơn son, khay mồi góc phải ban",
    variants: { haimet: "toàn gian: Dịu quỳ sụp giữa chiếu, ông Vịnh góc phải, chú 'hai mét'", xem: "ban ngày: bà Sa xem căn cho Dịu trên chiếu", goc: "góc ông Vịnh vắng: đàn dựng cột, phách, ấm chén", vinh: "cận ông Vịnh ngồi góc, đàn trên đùi, nhìn chiếu", trum: "khăn trùm nhìn từ chỗ ông Vịnh: lưng Dịu run", kiem: "giá Quan Đệ Tam: Dịu áo trắng cầm kiếm, ông gảy đàn", le: "Dịu quỳ cúi hết cái lưng", moi: "giá Chầu Lục: Dịu múa mồi, tay ông trên phách", lung: "như moi (Dịu xoay lưng)", loc: "phát lộc: bà Thịnh nắm tay rồi quay sang lau nước mắt", hat: "ông Vịnh nhắm mắt hát, Dịu áo hồng xa", noi: "mở miệng theo giọng" },
    render: (v) => <BanBg variant={v} />,
  },
};
