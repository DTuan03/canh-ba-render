import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BongDen, Chieu, DanNguyet, DienThoai, GiaAo, Guong, HomGo, KhayMoi, NenGach, Oi, Quang, Quat, Tay, TuongVoi, useHas, L } from "./DongTinhChung";
import { clampX, DA_DIU, DA_SA, DA_VINH, LUC, MAN, Roi, THE, useNoi, useMocCuoi } from "./DongTinhNguoi";

/* BUỒNG THAY ÁO SAU ĐỀN (dựng): buồng hẹp, tường vôi xanh ngọc cũ, bóng đèn tròn vàng treo dây, gương dài khung gỗ bên trái, giá áo treo các áo giá sau lưng,
 * hòm gỗ đựng khăn áo, ghế đẩu gỗ, cửa buồng bên phải mở ra gian đền (nến đỏ, mép ban với KHAY MỒI). Người ngồi ghế đẩu y≈1520 (s 1.3). Ánh sáng: vàng đèn trong buồng, đỏ nến ngoài cửa. */
const Buong: React.FC<{ children?: React.ReactNode; cua?: boolean; lua?: number; guong?: React.ReactNode }> = ({ children, cua = true, lua = 0, guong }) => <g>
  <TuongVoi y0={-300} y1={1100} /><NenGach y0={1100} />
  <GiaAo x={420} y={520} s={0.9} />
  <Guong x={80} y={1090} w={260} h={640} trong={guong} />
  {cua && <g><rect x={860} y={300} width={400} height={800} fill="#2A0E0C" /><rect x={860} y={300} width={400} height={800} fill="none" stroke="#4A2A18" strokeWidth={30} />
    <Quang x={1060} y={700} r={400} k={0.7} c="#FF7A40" />
    {/* mép ban nhìn qua cửa: góc tủ son, khay mồi */}<rect x={900} y={820} width={360} height={280} fill="#A8281E" stroke={L} strokeWidth={4} /><path d="M880 800 H1260 V830 H880Z" fill="#E8C24A" stroke={L} strokeWidth={4} /><KhayMoi x={1070} y={800} s={0.62} lua={lua} />
    <path d="M1000 300 L1180 300 M1000 320 L1180 320" stroke="#E8C24A" strokeWidth={4} /></g>}
  <HomGo x={700} y={1180} s={0.7} />
  <BongDen x={400} y={-300} d={360} s={1.1} />
  {children}
  <Oi k={0.32} c="#1A1008" />
</g>;
/** ghế đẩu gỗ: gốc = giữa mặt ghế */
const Ghe: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-50 0 L-64 170 M50 0 L64 170 M-30 0 L-36 150 M30 0 L36 150" stroke={L} strokeWidth={16} /><path d="M-50 0 L-64 170 M50 0 L64 170" stroke="#8A5A34" strokeWidth={9} /><ellipse rx={80} ry={26} fill="#A8724A" stroke={L} strokeWidth={5} /></g>;
const BuongBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Buong", variant), cuoi = useMocCuoi("Buong", variant, 90);
  // chải tóc vấn khăn: Dịu áo cánh trắng ngồi ghế đẩu, điện thoại sáng trên đùi; hầu dâng đứng sau chải tóc
  if (has("chai")) { const k = Math.sin(f / 9) * 14; return <Buong>
    <Ghe x={520} y={1560} s={1.1} />
    <Roi who="hd1" x={760} y={1540} s={1.35} e="neutral" mieng="neutral" mat="xuong" dau={6} nhin={-8} t={[470, 1120 + k]} p={[600, 1150]} gt={-1} gp={-1} dai={66} />
    <g transform={`translate(470 ${1120 + k}) rotate(-30)`}><rect x={-10} y={-70} width={20} height={80} fill="#5A3A20" stroke={L} strokeWidth={3} />{[-8, -2, 4].map((c) => <path key={c} d={`M${c} -70 V-96`} stroke="#5A3A20" strokeWidth={3} />)}</g>
    <Roi who="diu" x={520} y={1560} s={1.3} quy e="sad" mieng="neutral" mat="xuong" tham t={[470, 1390]} p={[560, 1390]} gt={-1} gp={1} />
    <DienThoai x={520} y={1400} s={0.28} r={-70} gio="19:40" /><Quang x={520} y={1400} r={160} k={0.6} c="#A0C8FF" />
  </Buong>; }
  // Dịu ngước hỏi chị hầu dâng (nói); chị không đáp, cài nốt cái trâm ở cụm cuối
  if (has("hoi")) { const c = interpolate(f, [cuoi, cuoi + 30], [0, 1], clampX); return <Buong>
    <Ghe x={480} y={1620} s={1.3} />
    <Roi who="hd1" x={860} y={1720} s={1.9} e="neutral" mieng="neutral" mat="xuong" dau={6} nhin={-8} t={[470 - c * 20, 1060 + c * 40]} p={[620, 1200 + c * 20]} gt={-1} gp={-1} dai={90} />
    <g transform={`translate(${470 - c * 20} ${1060 + c * 40}) rotate(${-40 + c * 30})`}><rect x={-12} y={-90} width={24} height={100} fill="#B8862E" stroke={L} strokeWidth={3} /><circle cy={-96} r={12} fill="#E8C24A" stroke={L} strokeWidth={3} /></g>
    <Roi who="diuVan" x={480} y={1620} s={1.7} quy e="sad" mieng="neutral" mat="to" tham dau={-14} nhin={8} o={noi} t={[400, 1400]} p={[560, 1400]} gt={-1} gp={1} them={{ hair: "bun" }} />
  </Buong>; }
  // Dịu áo xanh khăn lệch ngồi phịch, tay giật khăn, khóc; bà Sa vào từ cửa phải
  if (has("khoc")) return <Buong>
    <Ghe x={460} y={1560} s={1.1} />
    <Roi who="diuLech" x={460} y={1560} s={1.3} quy e="sad" mieng="sad" mat="khoc" cui={10} dau={6} run={2} o={noi} t={[414, 1316]} p={[540, 1400]} gt={-1} gp={1} />
    <Roi who="sa" x={920} y={1600} s={1.4} e="neutral" mieng="neutral" mat="xuong" nhin={-5} dau={6} t={[800, 1360]} p={[1000, 1380]} gt={-1} gp={1} />
  </Buong>;
  // cận bà Sa đứng bình thản nhìn xuống (nói)
  if (has("sa")) return <Buong>
    <Roi who="diuLech" x={250} y={1900} s={1.6} quy lung cui={14} t={[200, 1690]} p={[300, 1690]} gt={-1} gp={1} />
    <Roi who="sa" x={700} y={1880} s={2.1} e="neutral" mieng="neutral" mat="xuong" nhin={-6} dau={8} o={noi} t={[560, 1640]} p={[860, 1660]} gt={-1} gp={1} dai={90} />
  </Buong>;
  // cận Dịu "Trên mạng…" (nói), mắt ướt ngước lên
  if (has("mang")) return <Buong>
    <Ghe x={520} y={1660} s={1.3} />
    <Roi who="diuLech" x={520} y={1660} s={1.75} quy e="sad" mieng="sad" mat="khoc" dau={-10} nhin={6} o={noi} t={[400, 1400]} p={[640, 1400]} gt={-1} gp={1} />
    <Roi who="sa" x={890} y={1980} s={2} e="neutral" mieng="neutral" mat="xuong" nhin={-8} khongT khongP />
  </Buong>;
  // bà Sa ngồi xuống bên Dịu, tay đặt vai cô, nói "Bà gọi ông Vịnh vào"
  if (has("goi")) return <Buong>
    <Ghe x={420} y={1560} s={1.1} />
    <Roi who="diuLech" x={420} y={1560} s={1.3} quy e="sad" mieng="sad" mat="khoc" cui={6} dau={4} t={[380, 1400]} p={[470, 1400]} gt={-1} gp={1} />
    <Roi who="sa" x={760} y={1600} s={1.4} quy e="neutral" mieng="neutral" mat="xuong" nhin={-5} dau={6} o={noi} t={[500, 1400]} p={[900, 1420]} gt={-1} gp={1} />
  </Buong>;
  // ông Vịnh đứng ở cửa buồng nhìn ra ban (khay mồi qua cửa, lửa nhỏ bốc lại); Dịu khóc, bà Sa ngồi bên
  if (has("cua") || has("gat")) { const lua = has("gat") ? 0.9 : interpolate(f, [30, 70], [0, 1], clampX), g = has("gat") ? interpolate(f, [cuoi, cuoi + 12, cuoi + 26], [0, 1, 0], clampX) : 0; return <Buong lua={lua}>
    <Ghe x={330} y={1560} s={1.1} />
    <Roi who="diuLech" x={330} y={1560} s={1.3} quy e="sad" mieng="sad" mat="khoc" cui={10} dau={6} run={1.5} t={[300, 1400]} p={[370, 1400]} gt={-1} gp={1} />
    <Roi who="sa" x={620} y={1600} s={1.35} quy e="neutral" mieng="neutral" mat={has("gat") ? "mo" : "xuong"} nhin={has("gat") ? 8 : -5} dau={has("gat") ? 6 + g * 12 : 6} cui={g * 10} t={[400, 1320]} p={[720, 1400]} gt={-1} gp={1} />
    <Roi who="vinh" x={1000} y={1640} s={1.45} flip={!has("gat")} e="neutral" mieng="neutral" mat="mo" nhin={has("gat") ? -6 : 6} dau={has("gat") ? -4 : -10} t={[940, 1420]} p={[1060, 1420]} gt={1} gp={-1} />
  </Buong>; }
  // ông Vịnh ngồi ghế đẩu đối diện Dịu, đàn dựng bên tường (toàn cảnh, nói)
  if (has("doi")) return <Buong cua={false}>
    <Ghe x={300} y={1560} s={1.1} /><Ghe x={760} y={1560} s={1.1} />
    <Roi who="diuLech" x={300} y={1560} s={1.3} quy e="sad" mieng="sad" mat="xuong" cui={8} dau={6} t={[250, 1340]} p={[350, 1340]} gt={-1} gp={1} />
    <Roi who="vinh" x={760} y={1560} s={1.3} quy flip e="neutral" mieng="neutral" mat="mo" nhin={-8} dau={4} o={noi} t={[690, 1390]} p={[830, 1400]} gt={1} gp={-1} />
    <DanNguyet x={980} y={1500} s={0.7} r={-14} />
  </Buong>;
  // vinh2: cận ông Vịnh từ vai lên (lệch trái), lưng Dịu mờ ở mép phải
  if (has("vinh2")) return <Buong cua={false}>
    <Roi who="vinh" x={430} y={2060} s={2.6} e="neutral" mieng="neutral" mat="mo" nhin={-6} dau={4} o={noi} t={[260, 1760]} p={[600, 1800]} gt={-1} gp={1} dai={110} />
    <Roi who="diuLech" x={1000} y={2300} s={2.3} quy lung khongT khongP />
  </Buong>;
  // vinh3: cận mặt ông Vịnh rất gần, nhìn xuống Dịu
  if (has("vinh3")) return <Buong cua={false}>
    <Roi who="vinh" x={560} y={2230} s={3.3} e="neutral" mieng="neutral" mat="mo" nhin={-8} dau={5} o={noi} khongT khongP />
  </Buong>;
  // go: qua vai Dịu (lưng tiền cảnh trái) nhìn ông Vịnh ôm đàn gõ nhẹ lên mặt đàn (nói)
  if (has("go")) { const go = Math.max(0, Math.sin(f / 4)); return <Buong cua={false}>
    <Roi who="vinh" x={740} y={1680} s={1.55} ngoi e="neutral" mieng="neutral" mat="mo" nhin={-8} dau={-6} o={noi} t={[591, 1436 - go * 8]} p={[715, 1531]} gt={-1} gp={-1} khongT khongP />
    <DanNguyet x={666} y={1531} s={0.74} r={-50} rung={go > 0.5} />
    <Roi who="vinh" x={740} y={1680} s={1.55} ngoi chiTay t={[591, 1436 - go * 8]} p={[715, 1531]} gt={-1} gp={-1} />
    <Roi who="diuLech" x={160} y={2300} s={2.4} quy lung khongT khongP />
  </Buong>; }
  // vinh4: cận bầu đàn nguyệt trên đùi, bàn tay ông đặt lên dây (không mặt)
  if (has("vinh4")) { const go = Math.max(0, Math.sin(f / 5)); return <Buong cua={false}>
    <path d="M-300 1500 Q540 1380 1380 1500 V2300 H-300Z" fill={THE} /><path d="M-300 1500 Q540 1380 1380 1500" stroke={L} strokeWidth={6} fill="none" />
    <DanNguyet x={540} y={1250} s={2.1} r={-24} rung={go > 0.5} />
    <Tay x={760} y={1120 - go * 10} s={1.3} r={-100} da={DA_VINH} ao={THE} /><Tay x={300} y={1500} s={1.2} r={70} da={DA_VINH} ao={THE} />
  </Buong>; }
  // cuoi: cận ông Vịnh cười hiền, nhìn trái
  if (has("cuoi")) return <Buong cua={false}>
    <Roi who="vinh" x={600} y={2160} s={2.9} e="happy" mieng="happy" mat="cuoi" nhin={-8} dau={4} o={noi} khongT khongP />
  </Buong>;
  // diu: cận Dịu nấc (gần), khăn lệch
  if (has("diu")) return <Buong cua={false}>
    <Roi who="diuLech" x={520} y={2060} s={2.6} quy e="sad" mieng="sad" mat="khoc" dau={4} tham o={noi} t={[330, 1760]} p={[700, 1760]} gt={-1} gp={1} dai={110} />
  </Buong>;
  // diu2: qua vai ông Vịnh (lưng tiền cảnh trái) thấy Dịu ngẩng lên hỏi
  if (has("diu2")) return <Buong cua={false}>
    <Ghe x={660} y={1700} s={1.3} />
    <Roi who="diuLech" x={660} y={1700} s={1.8} quy e="sad" mieng="neutral" mat="mo" dau={-12} nhin={-8} tham o={noi} t={[560, 1480]} p={[760, 1480]} gt={-1} gp={1} />
    <Roi who="vinh" x={140} y={2300} s={2.4} lung khongT khongP />
  </Buong>;
  // ngo: cận mặt Dịu ngơ ngác, nhìn phải
  if (has("ngo")) return <Buong cua={false}>
    <Roi who="diuLech" x={520} y={2200} s={3.0} quy e="surprised" mieng="neutral" mat="to" dau={-8} nhin={8} o={noi} khongT khongP />
  </Buong>;
  // quat: cận hai bàn tay: bà Sa đặt quạt hồng lên lòng bàn tay Dịu; sa2: cận bà Sa nói, Dịu lưng mờ trái
  if (has("quat")) return <Buong cua={false}>
    <path d="M-300 1200 H1380 V2300 H-300Z" fill="#6E4A2C" /><Chieu q={[[-300, 1300], [1380, 1300], [1380, 2300], [-300, 2300]]} n={16} v="#B8302A" c="#C8A860" />
    <Tay x={420} y={1420} s={1.4} r={60} da={DA_DIU} ao={LUC} /><Tay x={520} y={1480} s={1.3} r={110} da={DA_DIU} ao={LUC} />
    <Quat x={520} y={1380} s={0.9} r={-80} mo={0.45} />
    <Tay x={720} y={1180} s={1.4} r={-150} da={DA_SA} ao={MAN} />
  </Buong>;
  if (has("sa2")) return <Buong cua={false}>
    <Roi who="diuLech" x={120} y={2300} s={2.3} quy lung khongT khongP />
    <Roi who="sa" x={640} y={2080} s={2.5} quy e="neutral" mieng="neutral" mat="mo" nhin={-8} dau={5} o={noi} t={[440, 1800]} p={[840, 1820]} gt={-1} gp={1} dai={100} />
  </Buong>;
  return <Buong />;
};
export const BUONG: Record<string, BgTap> = {
  dongTinhBuong: {
    label: "Buồng thay áo sau đền (dựng): bóng đèn vàng, gương, giá áo các giá, hòm gỗ, cửa phải mở ra ban (khay mồi); người ngồi ghế đẩu y≈1560 (s 1.3)",
    variants: { chai: "hầu dâng chải tóc vấn khăn, điện thoại sáng trên đùi", hoi: "Dịu ngước hỏi, chị cài trâm ở cụm cuối", khoc: "Dịu khăn lệch ngồi phịch giật khăn khóc, bà Sa vào", sa: "cận bà Sa bình thản", mang: "cận Dịu 'trên mạng…'", goi: "bà Sa ngồi bên, tay đặt vai", cua: "ông Vịnh đứng cửa nhìn ra khay mồi, lửa nhỏ bốc lại", gat: "ông Vịnh quay nhìn bà Sa, bà gật ở cụm cuối", doi: "ông Vịnh ngồi đối diện, đàn dựng bên", vinh2: "cận ông Vịnh nói", vinh3: "cận ông Vịnh nói (2)", vinh4: "cận ông Vịnh, đàn bên", go: "ông gõ mặt đàn", cuoi: "ông Vịnh cười", diu: "cận Dịu nấc", diu2: "cận Dịu ngẩng lên hỏi", ngo: "cận Dịu ngơ ngác", quat: "bà Sa đặt quạt hồng lên tay Dịu", sa2: "cận bà Sa nói", noi: "mở miệng theo giọng" },
    render: (v) => <BuongBg variant={v} />,
  },
};
