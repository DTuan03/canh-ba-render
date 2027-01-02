import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Cam, ChongAo, CotThen, DaiToi, MamLoc, Nen1, Oi, Quang, QuaCam, ToTien, useHas, Vong, BoMoi } from "./BonTiengChung";
import { Dang, Gia, GocXa, GoPhach, HauDang, KHACH, KhachRa, KeoBay, SanBan, SanRa, tay, type LoaiGia } from "./BonTiengHau";
import { KhanKin, len, Roi, useMoc, useNoi, type RoiP } from "./BonTiengNguoi";

/* Đền bà Khuê (dựng) ven sông, ban đêm lúc hầu. Người vẽ sẵn trong nền. */

/** lưng hai bố con ngồi góc (tiền cảnh dưới), cột then sát mép trái: máy đặt sau lưng Vỹ */
const LungHaiBo: React.FC<{ may?: boolean; toi?: boolean }> = ({ may }) => { const v = tay(290, 1850, 1.62), b = tay(690, 1860, 1.45); return <g><CotThen x={30} y={2300} w={190} h={2700} /><Roi who="vy" x={290} y={1850} s={1.62} xep lung t={v(-66, -80)} p={v(66, -80)} /><Roi who="bap" x={690} y={1860} s={1.45} xep lung t={b(-60, -80)} p={b(60, -80)} />{may && <g transform={`translate(${v(92, -92)[0]} ${v(92, -92)[1]}) rotate(24)`}><rect x={-44} y={-84} width={88} height={168} rx={14} fill="#15171E" stroke="#2B2233" strokeWidth={6} /><path d="M-26 -60 L26 30" stroke="#FFF" strokeOpacity={0.12} strokeWidth={10} /></g>}</g>; };

const DenBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Den", variant), m1 = useMoc("Den", variant, 1, 45), m2 = useMoc("Den", variant, 2, 80);
  // BÌA, CẢNH 1: Nhu trùm khăn đỏ giữa chiếu, vai rung; ông Đằng ngồi ôm đàn đưa tay chặn; Vỹ đứng bật dậy
  if (has("bia") || has("mo")) { const bia = has("bia"), up = bia ? -470 : -90, d = tay(585, 1610, 1.5), v = tay(880, 1570, 1.72); return <g><g transform={`translate(0 ${up})`}><SanBan toi={0.3} bien={false}>
    <GoPhach x={455} y={1300} s={0.85} />
    <Roi who="nhuKhan" x={265} y={1560} s={1.75} quy khongT khongP /><KhanKin x={265} y={1560} s={1.75} rung={bia ? 0 : 5} lac={bia ? 0 : Math.sin(f / 5) * 6} />
    <Roi who="vy" x={880} y={1570} s={1.72} e="surprised" mieng="sad" mat="to" nhin={-6} t={v(-72, -168)} p={v(70, -150)} gt={1} gp={-1} />
    <Dang x={585} y={1610} s={1.5} o={noi} nhin={6} gay={false} p={d(78, -176)} />
  </SanBan></g>{bia && <DaiToi y={900} h={1500} k={0.9} />}{bia && <rect x={-300} y={1500} width={1680} height={800} fill="#0E0618" opacity={0.72} />}</g>; }
  // cận Vỹ hỏi "Thế thì là ai?", bàn tay ông Đằng còn chặn ngang ngực
  if (has("vyHoi")) { const v = tay(600, 2010, 2.9); return <SanBan>
    <Roi who="nhuKhan" x={130} y={1330} s={1.15} quy khongT khongP /><KhanKin x={130} y={1330} s={1.15} rung={3} />
    <Roi who="vy" x={600} y={2010} s={2.9} e="sad" mieng="sad" mat="to" nhin={-5} o={noi} t={v(-64, -130)} p={v(66, -120)} />
    <g strokeLinejoin="round"><path d="M-60 1980 L250 1560 L310 1616 L60 2060Z" fill="#26202C" stroke="#2B2233" strokeWidth={9} /><path d="M238 1546 L330 1626" stroke="#F1ECE0" strokeWidth={20} /><path d="M262 1564 Q280 1500 330 1478 Q372 1470 366 1500 L352 1530 Q400 1500 420 1520 Q424 1546 392 1572 Q420 1560 420 1586 Q400 1626 330 1640 Q290 1620 262 1564Z" fill="#C8966C" stroke="#2B2233" strokeWidth={8} /></g>
  </SanBan>; }
  // nhìn từ sau lưng Vỹ và Bắp: chiếu hầu, Nhu trùm khăn trước ban, hầu dâng, cung văn
  if (has("xa")) return <Cam k={1} cy={1000} oy={960}><SanBan>
    <Dang x={890} y={1310} s={0.95} /><GoPhach x={1040} y={1390} s={0.95} />
    <Roi who="mien" x={330} y={1380} s={0.95} quy nhin={5} t={tay(330, 1380, 0.95)(-9, -92)} p={tay(330, 1380, 0.95)(9, -92)} />
    <Roi who="nhuKhan" x={600} y={1420} s={1.35} quy khongT khongP /><KhanKin x={600} y={1420} s={1.35} rung={1.5} /><LungHaiBo /></SanBan></Cam>;
  // bà Khuê làm lễ mở phủ: áo đỏ, quỳ trước ban, bốn chóe; Nhu áo trắng quỳ sau
  if (has("moPhu")) { const k = tay(620, 1440, 1.5), n = tay(330, 1600, 1.35), v = Math.sin(f / 24) * 6; return <SanBan choe>
    <Roi who="khueDo" x={620} y={1440} s={1.5} quy lung cui={v} t={k(-12, -170)} p={k(12, -170)} tSau pSau />
    {[-14, 0, 14].map((c) => <g key={c}><path d={`M${620 + c * 0.4} ${1440 - 352 + v} l${c} -90`} stroke="#B8282A" strokeWidth={6} strokeLinecap="round" /><circle cx={620 + c * 1.4} cy={1440 - 444 + v} r={6} fill="#FF7A3A" /></g>)}
    <Roi who="nhuTrang" x={330} y={1600} s={1.35} quy mat="xuong" t={n(-8, -104)} p={n(8, -104)} vong="p" /><Dang x={940} y={1540} s={1.05} />
  </SanBan>; }
  // phủ khăn: Nhu ngồi giữa, cô Miên và người bên kia hạ khăn đỏ xuống
  if (has("phuKhan")) { const ha = len(f, 12, 78, 0, 1), q = 1.85, X = 540, Y = 1600, top = Y - 224 * q - (1 - ha) * 240 * q, a = tay(200, 1590, 1.45), b = tay(880, 1590, 1.45); void a; void b; return <SanBan>
    <Dang x={930} y={1250} s={0.85} /><Roi who={ha > 0.75 ? "nhuKhan" : "nhuTrang"} x={X} y={Y} s={q} quy mat="nham" e="neutral" t={tay(X, Y, q)(-12, -100)} p={tay(X, Y, q)(12, -100)} vong="p" />
    <KhanKin x={X} y={Y} s={q} ha={ha} />
    <Roi who="mien" x={190} y={1600} s={1.5} quy nhin={6} mat="mo" t={[X - 150, top + 40]} p={[X - 118, top + 96]} gt={-1} gp={1} dai={60} tSau pSau />
    <Roi who="hau2" x={890} y={1600} s={1.5} quy nhin={-6} mat="mo" t={[X + 118, top + 96]} p={[X + 150, top + 40]} gt={-1} gp={1} dai={60} tSau pSau />
  </SanBan>; }
  // khăn rung, lắc đầu báo Thánh về; ông Đằng đổi nhịp
  if (has("lac")) { const k = len(f, 20, 60, 0, 1); return <SanBan sang={1.2}>
    <Dang x={900} y={1330} s={1.15} mat="to" nhin={-6} /><Roi who="mien" x={150} y={1500} s={1.2} quy nhin={6} t={tay(150, 1500, 1.2)(-9, -92)} p={tay(150, 1500, 1.2)(9, -92)} />
    <Roi who="nhuKhan" x={510} y={1610} s={2.1} quy t={tay(510, 1610, 2.1)(-48, -78)} p={tay(510, 1610, 2.1)(48, -78)} vong="p" /><KhanKin x={510} y={1610} s={2.1} rung={4} lac={Math.sin(f / 3.4) * 22 * k} />
  </SanBan>; }
  // thay áo Quan Đệ Tam: hai hầu dâng khoác áo trắng, đội khăn xếp
  if (has("thayAo")) { const t = len(f, 14, 60, 0, 1), X = 540, Y = 1610, s = 1.95, h = tay(X, Y, s); return <SanBan>
    <ChongAo x={890} y={1230} s={0.5} /><Roi who={t > 0.55 ? "nhuQuan" : "nhuTrang"} x={X} y={Y} s={s} mat="xuong" t={h(-86, -160)} p={h(86, -160)} gt={-1} gp={1} vong="p" />
    {t <= 0.55 && <g strokeLinejoin="round">{[-1, 1].map((q) => <path key={q} d={`M${X + q * (44 + 60 * (1 - t))} ${Y - 236 * s} Q${X + q * (150 + 40 * (1 - t))} ${Y - 200 * s} ${X + q * 190} ${Y - 40 * s} L${X + q * (70 + 60 * (1 - t))} ${Y - 40 * s}Z`} fill="#F6F4EE" stroke="#2B2233" strokeWidth={6} />)}</g>}
    <Roi who="mien" x={170} y={1640} s={1.6} nhin={6} t={[X - 150, Y - 178 * s]} p={[X - 130, Y - 116 * s]} gt={-1} gp={1} /><Roi who="hau2" x={910} y={1640} s={1.6} nhin={-6} t={[X + 130, Y - 116 * s]} p={[X + 150, Y - 178 * s]} gt={-1} gp={1} />
  </SanBan>; }
  // múa kiếm nhìn từ sau lưng Vỹ, điện thoại tối màn trong tay
  if (has("kiemLung")) return <SanBan sang={1.2}><Dang x={930} y={1300} s={0.9} /><Gia k="quan" x={600} y={1440} s={1.45} vong /><LungHaiBo may /></SanBan>;
  // cận mặt Nhu giá Quan: hiền, nghiêm, hai kiếm dựng hai bên
  if (has("kiemGan")) return <Cam k={1.55} cx={540} cy={1120} oy={1080}><SanBan sang={1.2}><Gia k="quan" x={540} y={1590} s={1.75} cham={1.6} vong /></SanBan></Cam>;
  // châm mồi: Nhu áo xanh đứng chờ, cô Miên châm hai bó mồi vào nến
  if (has("chamMoi")) { const k = len(f, 30, 60, 0, 1), h = tay(640, 1600, 1.9), m = tay(330, 1640, 1.6); return <SanBan sang={1.1}>
    <Dang x={960} y={1290} s={0.85} /><Roi who="nhuChau" x={640} y={1600} s={1.9} mat="mo" nhin={-4} t={h(-22, -150)} p={h(22, -150)} vong="p" />
    <g transform="translate(96 1340)"><path d="M-70 270 L-56 20 H56 L70 270Z" fill="#221C26" stroke="#2B2233" strokeWidth={6} /><path d="M-76 0 H76 V24 H-76Z" fill="#E2B84A" stroke="#2B2233" strokeWidth={5} /><Nen1 x={0} y={0} s={1.1} /></g>
    <Roi who="mien" x={330} y={1640} s={1.6} nhin={-5} mat="xuong" khongT khongP />
    {k > 0.05 ? <g><BoMoi x={m(-88, -150)[0]} y={m(-88, -150)[1]} s={0.62 * (0.5 + 0.5 * k)} r={-26} /><BoMoi x={m(-54, -138)[0]} y={m(-54, -138)[1]} s={0.62 * (0.5 + 0.5 * k)} r={-14} i={1} /></g> : [-88, -54].map((c, i) => <path key={c} d={`M${m(c, i ? -138 : -150)[0] - 8} ${m(c, i ? -138 : -150)[1] + 24} l${i ? -14 : -34} -90 h20 l${i ? 14 : 26} 90Z`} fill="#D8B46A" stroke="#2B2233" strokeWidth={5} />)}
    <Roi who="mien" x={330} y={1640} s={1.6} chiTay t={m(-88, -150)} p={m(-54, -138)} gt={-1} gp={-1} />
  </SanBan>; }
  // cô Miên ngoái lại nói nhỏ, phía sau Nhu áo xanh múa mồi
  if (has("mienNoi")) { const h = tay(400, 1980, 2.6); return <SanBan sang={1.3}><Gia k="chau" x={800} y={1400} s={1.1} vong /><Roi who="mien" x={380} y={1980} s={2.6} o={noi} nhin={-3} dau={-5} t={h(-20, -110)} p={h(10, -110)} /></SanBan>; }
  // ông Đằng hát thơ (cận), Nhu áo vàng ngồi nghe phía sau
  if (has("hatTho")) return <SanBan><Gia k="muoi" x={300} y={1370} s={1.15} vong /><MamLoc x={130} y={1420} s={0.6} /><Dang x={690} y={1800} s={2.25} mat="nham" dau={-5} o={0.45 + 0.4 * Math.sin(f / 6)} /></SanBan>;
  // giá Ông Hoàng Mười: ngồi chiếu, chén rượu, gật theo câu thơ; hai hầu dâng, mâm lộc
  if (has("muoi")) return <SanBan><Dang x={930} y={1270} s={0.85} /><HauDang s={1.25} y={1560} xa={400} /><Gia k="muoi" x={540} y={1590} s={2.15} vong /><MamLoc x={360} y={1660} s={0.62} /></SanBan>;
  // Nhu áo vàng quay thẳng về máy (góc Vỹ ngồi), đưa một tờ tiền và một quả cam
  if (has("choLoc")) { const k = len(f, 10, 50, 0, 1), X = 540, Y = 1640, s = 2.35, h = tay(X, Y, s), t = h(-84, -60 - 88 * k), p = h(84, -60 - 88 * k); return <SanBan>
    <HauDang s={1.15} y={1500} xa={440} /><Roi who="nhuMuoi" x={X} y={Y} s={s} xep khongT khongP mat="mo" /><ToTien x={t[0] - 34} y={t[1] - 44} s={1.15} r={-14} /><QuaCam x={p[0] + 6} y={p[1] - 66} s={0.98} /><Roi who="nhuMuoi" x={X} y={Y} s={s} xep chiTay t={t} p={p} gt={-1} gp={1} vong="p" />
  </SanBan>; }
  // cận mặt Nhu áo vàng nhìn thẳng: hiền, nghiêm
  if (has("nhinThang")) return <SanBan sang={1.2}><Roi who="nhuMuoi" x={540} y={1960} s={3.9} xep mat="mo" e="neutral" t={tay(540, 1960, 3.9)(-66, -46)} p={tay(540, 1960, 3.9)(66, -46)} /></SanBan>;
  // giá Cô Bơ chèo đò trên chiếu; ông Đằng hát chậm
  if (has("bo")) return <SanBan sang={0.8}><Dang x={920} y={1290} s={0.95} mat="nham" /><Song2 /><Gia k="bo" x={500} y={1600} s={1.95} vong /></SanBan>;
  // bà Khuê nhìn cái vòng rồi nhìn Vỹ (nhìn về máy)
  if (has("khueNhin")) { const k = useMocNhin(m1, f), h = tay(560, 1960, 2.7); return <SanBan><Gia k="bo" x={170} y={1370} s={1.05} khoc /><Roi who="khue" them={{ feet: "bare" }} x={600} y={1980} s={2.7} mat={k < 0.5 ? "xuong" : "mo"} nhin={0} cui={k < 0.5 ? 6 : 0} t={h(-14, -112)} p={h(36, -112)} /></SanBan>; }
  // cận Nhu áo trắng khăn vành, nước mắt dưới khăn, tay chèo
  if (has("boKhoc")) return <Cam k={1.5} cx={540} cy={1110} oy={1060}><SanBan sang={0.8}><Gia k="bo" x={540} y={1610} s={1.8} khoc cham={1.4} /></SanBan></Cam>;
  // giá cuối thăng: hai tay bắt chéo trước ngực, khăn đỏ phủ xuống, người nghiêng dần
  if (has("thang")) { const ha = len(f, m1 - 4, m1 + 26, 0, 1), ng = len(f, m2, m2 + 34, 0, 15), X = 500, Y = 1600, s = 2, h = tay(X, Y, s), R: Omit<RoiP, "who"> = { x: X, y: Y, s, quy: true, ng }; const xo = (dx: number, dy: number) => { const a = (ng * Math.PI) / 180, p = h(dx, dy), u = p[0] - X, v = p[1] - Y; return [X + u * Math.cos(a) - v * Math.sin(a), Y + u * Math.sin(a) + v * Math.cos(a)] as [number, number]; }; return <SanBan>
    <Dang x={930} y={1290} s={0.9} /><Roi who={ha > 0.75 ? "nhuKhan" : "nhuTrang"} {...R} mat="nham" t={xo(30, -142)} p={xo(-30, -132)} dai={48} />
    {ha > 0.02 && <KhanKin x={X} y={Y} s={s} ha={ha} ng={ng} />}
    <Roi who="mien" x={190} y={1640} s={1.45} quy nhin={6} t={tay(190, 1640, 1.45)(40, -110)} p={tay(190, 1640, 1.45)(66, -120)} gt={1} gp={1} />
  </SanBan>; }
  // Vỹ tới trước, quỳ đỡ vai vợ; tay cô Miên còn giữa chừng; góc cột trống, điện thoại nằm lại
  if (has("doVai")) { const k = len(f, 10, 50, 0, 1), X = 470, Y = 1620, s = 1.9, vx = 800 - 60 * k, ng = 13, v = tay(vx, 1640, 2); return <SanRa goc={<GocXa trong />} khach={<KhachRa bot={["k7", "k6"]} />}>
    <Roi who="nhuKhan" x={X} y={Y} s={s} quy ng={ng} khongT khongP /><KhanKin x={X} y={Y} s={s} ng={ng} />
    <Roi who="vy" x={vx} y={1640} s={2} quy nhin={-6} e="sad" mieng="neutral" t={[X + 14, 1322]} p={[X + 152, 1392]} gt={1} gp={-1} dai={62} them={{ glasses: true }} />{void v}
    <Roi who="mien" x={140} y={1660} s={1.45} quy nhin={6} e="surprised" mieng="neutral" t={tay(140, 1660, 1.45)(44, -120)} p={tay(140, 1660, 1.45)(76, -128)} gt={1} gp={1} />
  </SanRa>; }
  // sau thăng: khăn đã bỏ, Vỹ quỳ đỡ vai Nhu, hai mặt cạnh nhau
  if (has("hoi")) { const n = tay(390, 1660, 2.2), v = tay(740, 1660, 2.2); return <Hau><Roi who="vy" x={740} y={1660} s={2.2} quy mat="mo" nhin={-6} e="neutral" t={n(40, -160)} p={v(20, -84)} gt={1} gp={-1} tSau /><Roi who="nhuTrang" x={390} y={1660} s={2.2} quy ng={5} dau={5} o={noi} mat="mo" nhin={6} nuocMat e="neutral" t={n(-18, -84)} p={n(18, -84)} them={TOC_XOA} /></Hau>; }
  if (has("hoiVy")) { const v = tay(600, 1830, 3); return <SanRa khach={<KhachRa bot={["k7", "k6"]} />} goc={<GocXa trong />}><Roi who="vy" x={600} y={1830} s={3} quy mat="mo" nhin={-5} e="neutral" o={noi} t={v(-44, -80)} p={v(44, -80)} /></SanRa>; }
  if (has("hoiNhu")) { const n = tay(500, 1830, 3); return <Hau><Roi who="nhuTrang" x={500} y={1830} s={3} quy dau={4} mat="mo" nhin={5} nuocMat e={noi > 0 ? "neutral" : "happy"} o={noi} t={n(-16, -84)} p={n(16, -84)} them={TOC_XOA} /></Hau>; }
  // đeo vòng: Vỹ cầm tay Nhu, lồng vòng vào cổ tay
  if (has("deoVong")) { const k = len(f, 20, 70, 0, 1), n = tay(350, 1650, 2.25), v = tay(750, 1650, 2.25), T: [number, number] = [548, 1476]; void v; return <Hau><Roi who="nhuTrang" x={350} y={1650} s={2.25} quy dau={5} mat="xuong" nuocMat e="happy" t={n(-26, -70)} p={T} gp={-1} them={TOC_XOA} vong={k > 0.85 ? "p" : undefined} /><Roi who="vy" x={750} y={1650} s={2.25} quy dau={-4} mat="xuong" e="neutral" o={noi} t={[616, 1440]} p={[652, 1500]} gt={1} gp={-1} />{k <= 0.85 && <Vong x={592 - 50 * k} y={1452 + 10 * k} s={0.62} r={78} dep={0.4} sang={0.5} />}</Hau>; }
  // bà Khuê đứng cạnh nhìn hai vợ chồng
  if (has("khueNoi")) { const h = tay(790, 1640, 1.85); return <Hau><Roi who="vy" x={440} y={1665} s={1.72} quy nhin={5} t={tay(236, 1675, 1.72)(40, -160)} p={tay(440, 1665, 1.72)(10, -84)} tSau /><Roi who="nhuTrang" x={236} y={1675} s={1.72} quy dau={6} mat="mo" nhin={6} t={tay(236, 1675, 1.72)(-12, -84)} p={tay(236, 1675, 1.72)(16, -84)} vong="p" them={TOC_XOA} /><Roi who="khue" them={{ feet: "bare" }} x={800} y={1645} s={1.85} o={noi} mat="mo" nhin={-6} e="neutral" t={h(-18, -128)} p={h(28, -128)} /></Hau>; }
  return <SanBan choe><HauDang /></SanBan>;
};
const TOC_XOA = { hair: "long" as const };
const useMocNhin = (m: number, f: number) => (f >= m ? 1 : 0);
/** nền sau canh hầu: ban thờ, nến, chồng áo đã mặc xong */
const Hau: React.FC<{ children: React.ReactNode }> = ({ children }) => <SanBan sang={0.9}><ChongAo x={930} y={1190} s={0.42} />{children}</SanBan>;
/** sóng nước mờ ánh bạc dưới chân lúc Cô Bơ chèo đò */
const Song2: React.FC = () => { const f = useCurrentFrame(); return <g fill="none" stroke="#DCEAF8" strokeLinecap="round" opacity={0.6}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${130 + i * 30 + Math.sin(f / 26 + i) * 26} ${1470 + i * 56} q50 -22 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0`} strokeWidth={7 - i} />)}</g>; };

/* từ ban nhìn ra cửa sông: Nhu múa quay mặt về máy, Vỹ và Bắp ngồi góc cột trái phía sau */
const RaBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  // cả đền xúm lại nhận lộc quanh Nhu áo vàng, Vỹ một mình ở góc
  if (has("xum")) return <SanRa khach={<g />} goc={<g><CotThen x={150} y={1330} w={120} h={1500} /><Roi who="vy" x={190} y={1400} s={1.2} xep nhin={5} t={tay(190, 1400, 1.2)(-60, -92)} p={tay(190, 1400, 1.2)(56, -92)} /></g>}>
    <Gia k="muoi" x={690} y={1370} s={1.45} vong phat /><MamLoc x={560} y={1430} s={0.6} />
    {([["k4", 950, 1400, 1.15, 0], ["k5", 480, 1500, 1.15, 1], ["k2", 985, 1590, 1.35, 1], ["k3", 800, 1660, 1.35, 1], ["k7", 590, 1680, 1.35, 1]] as const).map(([w, x, y, s, l]) => <Roi key={w} who={w} x={x} y={y} s={s} quy lung={!!l} nhin={-5} e="happy" t={tay(x, y, s)(l ? -46 : -40, l ? -170 : -110)} p={tay(x, y, s)(l ? 46 : -10, l ? -170 : -110)} gt={l ? -1 : 1} gp={l ? 1 : -1} tSau={!!l} pSau={!!l} />)}
  </SanRa>;
  if (has("cau")) return <SanRa vui><Gia k="cau" x={600} y={1610} s={1.95} /><KeoBay a={[790, 1010]} b={[300, 1180]} n={9} s={0.8} /></SanRa>;
  const k: LoaiGia = has("chau") ? "chau" : has("chin") ? "chin" : "quan";
  return <SanRa sang={k === "chau" ? 1.7 : 1} mau={k === "chin" ? "#FFB0B8" : "#FFA850"} vui={k === "chin"} khach={k === "quan" ? <KhachRa bot={KHACH.filter((q) => q[1] > 800).map((q) => q[0])} /> : undefined}><Gia k={k} x={k === "quan" ? 665 : 560} y={1610} s={2} vong={k !== "chin"} /></SanRa>;
};
export const DEN: Record<string, BgTap> = {
  bonTiengDen: {
    label: "Đền bà Khuê ven sông (dựng), đêm hầu, nhìn VÀO BAN: tường lam khói, khung then vàng, ban ba cấp đèn cốc, khám buông màn, chiếu hầu (đứng y≈1600, s 1.9)",
    variants: { bia: "bìa: Nhu trùm khăn, ông Đằng chặn, Vỹ đứng bật (dồn lên nửa trên)", mo: "cảnh 1 như bìa", vyHoi: "cận Vỹ hỏi", xa: "từ sau lưng hai bố con", moPhu: "bà Khuê áo đỏ làm lễ, bốn chóe", phuKhan: "hạ khăn đỏ", lac: "lắc đầu dưới khăn", thayAo: "khoác áo trắng Quan Đệ Tam", kiemLung: "múa kiếm nhìn từ sau lưng Vỹ", kiemGan: "cận mặt giá Quan", chamMoi: "châm mồi", mienNoi: "cô Miên ngoái lại", hatTho: "ông Đằng hát, giá Ông Hoàng Mười", muoi: "giá Ông Hoàng Mười ngồi, chén rượu", choLoc: "đưa cam và tiền về phía máy", nhinThang: "cận mặt giá Ông Hoàng Mười", bo: "giá Cô Bơ chèo đò", khueNhin: "bà Khuê nhìn vòng", boKhoc: "cận Cô Bơ, nước mắt", thang: "thăng: tay bắt chéo, khăn phủ, nghiêng", doVai: "Vỹ đỡ vai vợ", hoi: "hai vợ chồng sau canh hầu", hoiVy: "cận Vỹ", hoiNhu: "cận Nhu", deoVong: "đeo vòng", khueNoi: "bà Khuê đứng cạnh", noi: "mở miệng theo giọng" },
    render: (v) => <DenBg variant={v} />,
  },
  bonTiengRa: {
    label: "Đền bà Khuê, từ ban nhìn RA CỬA SÔNG đêm trăng, hàng cau: người hầu quay mặt về máy, góc cột trái có hai bố con ngồi, khách bên phải",
    variants: { quan: "Quan Đệ Tam áo trắng song kiếm", chau: "Chầu Đệ Nhị áo xanh múa mồi", chin: "Cô Chín áo hồng múa quạt", cau: "Cậu Bé áo xanh ngắn ném kẹo", xum: "phát lộc Ông Hoàng Mười, cả đền xúm lại" },
    render: (v) => <RaBg variant={v} />,
  },
};
void Oi; void Quang;
