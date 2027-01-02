import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BatPhu, CayChuoi, Chuong, CocRao, DaiToi, DienThoai, GaTrong, HoVoi, Lon, Nen, Oi, Quang, r01, RaoTre, Suong, ToBua, Troi, useHas, VOI, XeDap, XeTai } from "./BuaChuongChung";
import { L, len, Roi, useNoi, vach } from "./BuaChuongNguoi";

/* LÀNG BÊN, NHÀ MẸ TRỰC (dựng): nhà ngói ba gian cũ tường vàng đất, sân đất nện, bụi chuối, chuồng lợn gạch cũ mái tôn rỉ nằm sát hàng rào tre;
 * ngoài rào là con mương nhỏ rồi con đường đất ven đê (đường duy nhất từ xóm lên huyện), mái đê cỏ, sương sớm.
 * Cọc rào tre cắm sát mép đường. Bảng màu: xám ngọc sương sớm, nâu đất, xanh cỏ úa; đêm xanh thẫm; ba tháng sau nắng xuân. */
const SUONG = ["#B8C4C8", "#D6DCDA", "#ECEAE0"], XUAN = ["#9CC8E8", "#CFE6EE", "#F4F0DC"];
type Gio = "som" | "dem" | "chieu" | "xuan" | "toi";

/** đê, đường đất, mương, rào tre: nhìn từ sân nhà mẹ ra (đường ngang ở y ~1120). coc: cọc rào sát đường còn hay đã nhổ · bua: tờ bùa cài cọc · muong: nước đỏ đục */
const Duong: React.FC<{ g?: Gio; coc?: boolean; bua?: boolean; do_?: boolean; vet?: boolean; xe?: number }> = ({ g = "som", coc = true, bua, do_, vet, xe }) => {
  const toi = g === "dem", f = useCurrentFrame();
  return <g strokeLinejoin="round">
    {g === "som" ? <Nen c={SUONG} y={1100} /> : g === "xuan" ? <Nen c={XUAN} y={1100} /> : <Troi g={toi ? "dem" : g === "toi" ? "toi" : "chieu"} y={1100} mx={toi ? 860 : 820} my={toi ? 220 : 640} />}
    {/* sông xa sau đê, mái đê */}
    <path d="M-300 900 Q540 860 1380 900 L1380 1060 L-300 1060Z" fill={toi ? "#1E2A26" : g === "xuan" ? "#7AB060" : "#8A9A78"} stroke={L} strokeWidth={4} />{vach(10).map((_, i) => <path key={i} d={`M${-260 + i * 160} 1050 l20 -40 l14 30`} stroke={toi ? "#14201A" : "#6A7A58"} strokeWidth={4} fill="none" />)}
    {/* đường đất */}
    <path d="M-300 1060 H1380 V1160 H-300Z" fill={toi ? "#3A322A" : "#A88A62"} />{vet && vach(2).map((_, i) => <path key={i} d={`M-300 ${1092 + i * 38} Q540 ${1086 + i * 38} 1380 ${1096 + i * 38}`} stroke={toi ? "#2A221A" : "#7A5E3E"} strokeWidth={10} strokeDasharray="22 12" fill="none" />)}
    {xe !== undefined && <XeTai x={xe} y={1150} s={0.42} toi={toi} den={toi} flip />}
    {/* mương */}
    <path d="M-300 1160 H1380 V1230 H-300Z" fill={do_ ? "#7A3A30" : toi ? "#1A2228" : "#5A6A6A"} />{vach(6).map((_, i) => <path key={i} d={`M${-200 + i * 260 + (f % 60)} 1196 q30 -6 60 0`} stroke={do_ ? "#A85A4A" : "#8A9A9A"} strokeWidth={3} fill="none" />)}
    <path d="M-300 1226 Q540 1212 1380 1230" stroke={L} strokeWidth={4} fill="none" />
    {/* rào tre, cọc sát đường */}
    <RaoTre x0={-300} x1={1380} y={1260} h={180} toi={toi} />
    {coc && <CocRao x={300} y={1250} h={330} bua={bua} />}
    {toi && <Oi k={0.3} />}
  </g>;
};
/** nhà mẹ (ngói ba gian cũ) và chuồng sát rào; sân đất. bua: none | dan | vet | voi */
const San: React.FC<{ g?: Gio; bua?: "none" | "dan" | "vet" | "voi"; lon?: "an" | "nam" | "khong" | "con"; coc?: boolean; cocBua?: boolean; do_?: boolean; vet?: boolean; xe?: number }> = ({ g = "som", bua = "dan", lon = "an", coc = true, cocBua, do_, vet, xe }) => {
  const toi = g === "dem" || g === "toi";
  return <g strokeLinejoin="round">
    <Duong g={g} coc={coc} bua={cocBua} do_={do_} vet={vet} xe={xe} />
    <path d="M-300 1260 H1380 V2300 H-300Z" fill={toi ? "#2E2620" : g === "xuan" ? "#B89A70" : "#9A8466"} />{vach(9).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1300 - 100} cy={1340 + r01(i, 3) * 800} rx={70} ry={10} fill={toi ? "#241E18" : "#866E52"} />)}
    {/* nhà ngói cũ, phía trái sau */}
    <g transform="translate(-80 1300) scale(0.62)"><rect x={-450} y={-420} width={900} height={420} fill={toi ? "#4A4030" : "#D8B880"} stroke={L} strokeWidth={8} /><path d="M-520 -400 L-420 -620 H420 L520 -400Z" fill={toi ? "#3A1E18" : "#9A4A30"} stroke={L} strokeWidth={8} />{[-280, 0, 280].map((c, i) => <rect key={c} x={c - 90} y={-330} width={180} height={330} fill={toi && i === 1 ? "#FFC870" : "#4A3020"} stroke={L} strokeWidth={6} />)}</g>
    <CayChuoi x={1010} y={1300} s={1.0} toi={toi} />
    <Chuong x={640} y={1440} w={700} s={0.8} bua={bua} toi={toi} tron>
      {lon === "an" && <g><Lon x={-90} y={-120} s={0.66} kieu="an" i={1} /><Lon x={170} y={-122} s={0.64} kieu="an" flip i={2} /></g>}
      {lon === "nam" && <g><Lon x={-90} y={-116} s={0.66} kieu="nam" tim /><Lon x={170} y={-118} s={0.64} kieu="nam" tim flip i={2} /></g>}
      {lon === "con" && <Lon x={60} y={-118} s={0.38} kieu="an" i={3} />}
    </Chuong>
  </g>;
};


/** đứng trên đường đất nhìn vào: vệt bánh xe tiền cảnh, mương nước đỏ đục giữa, bờ cỏ có lợn chết, cọc rào và rào tre, mái chuồng nhà mẹ sau rào */
const MuongGan: React.FC = () => { const f = useCurrentFrame(); return <g strokeLinejoin="round">
  <Nen c={SUONG} y={1000} />
  <g transform="translate(-200 -260) scale(1.0)"><g transform="translate(860 1180) scale(0.7)"><Chuong x={0} y={0} w={700} bua="vet" tron /></g><g transform="translate(260 1120) scale(0.5)"><rect x={-450} y={-420} width={900} height={420} fill="#D8B880" stroke={L} strokeWidth={8} /><path d="M-520 -400 L-420 -620 H420 L520 -400Z" fill="#9A4A30" stroke={L} strokeWidth={8} /></g></g>
  <CayChuoi x={980} y={960} s={0.9} />
  <path d="M-300 900 H1380 V1160 H-300Z" fill="#7A8A5E" />
  <RaoTre x0={-300} x1={1380} y={1000} h={220} />
  <CocRao x={420} y={1010} h={420} />
  {/* bờ cỏ, mương đỏ đục */}
  <path d="M-300 1000 H1380 V1240 Q540 1220 -300 1250Z" fill="#6A7A4A" />
  <g transform="translate(600 1180)"><Lon x={250} y={20} s={0.5} kieu="nam" tim toi flip i={2} /></g><BatPhu x={640} y={1215} w={380} h={80} c="#3A6A8A" />
  {vach(34).map((_, i) => <path key={i} d={`M${-280 + i * 46} ${1210 + (i % 3) * 12} l${8 + (i % 4) * 4} -${60 + (i % 5) * 16} l10 ${54 + (i % 3) * 14}`} stroke="#3E4E2A" strokeWidth={6} fill="#56683A" />)}
  <path d="M-300 1250 Q540 1220 1380 1240 V1440 Q540 1420 -300 1450Z" fill="#7A3A2E" stroke={L} strokeWidth={5} />
  {vach(8).map((_, i) => <path key={i} d={`M${-260 + i * 210 + (f % 80)} ${1330 + (i % 3) * 30} q40 -8 80 0`} stroke="#A85A48" strokeWidth={4} fill="none" />)}
  {vach(5).map((_, i) => <ellipse key={i} cx={-100 + i * 300} cy={1300 + (i % 2) * 70} rx={90} ry={14} fill="#5A2620" opacity={0.6} />)}
  {/* đường đất, vệt bánh xe tải */}
  <path d="M-300 1440 Q540 1420 1380 1440 V2300 H-300Z" fill="#A88A62" />
  {[0, 1].map((k) => <path key={k} d={`M-300 ${1600 + k * 320} Q540 ${1540 + k * 340} 1380 ${1580 + k * 330}`} stroke="#6E5234" strokeWidth={70} fill="none" />)}
  {[0, 1].map((k) => vach(26).map((_, i) => <path key={`${k}${i}`} d={`M${-280 + i * 66} ${1570 + k * 320 - Math.sin(i / 8) * 30} l26 30 l-26 30`} stroke="#4A3620" strokeWidth={8} fill="none" />))}
  {vach(6).map((_, i) => <ellipse key={i} cx={r01(i, 4) * 1100} cy={1700 + r01(i, 5) * 500} rx={60} ry={16} fill="#7A3A2E" opacity={0.5} />)}
</g>; };

const MeBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Me", variant);
  return (
    <g>
      {/* 8b · tối, mẹ đứng trước chuồng dán bùa mới, áp điện thoại, mừng */}
      {has("dt") && <g><g transform="translate(-700 -900) scale(1.8)"><San g="toi" bua="dan" coc /></g>
        <Roi who="me" x={420} y={2400} s={3.8} e="happy" mieng="happy" o={noi} nhin={4} p={[640, 1300]} gp={1} t={[210, 2000]} />
        <DienThoai x={650} y={1290} s={0.5} r={-14} />
        <Roi who="me" x={420} y={2400} s={3.8} chiTay p={[640, 1300]} gp={1} t={[210, 2000]} />
        <Oi k={0.4} /></g>}
      {/* 14 · làng bên, sáng sớm sương: chuồng nhà mẹ sát con đường đất ven đê; cửa chuồng còn vết hồ, trống chỗ dán bùa */}
      {has("rao") && <g><San g="som" bua="vet" lon="an" cocBua /><Suong y={1000} k={0.6} /><Suong y={1500} k={0.35} /><Oi k={0.25} /></g>}
      {/* 14c · mẹ đứng ở cổng, hạ giọng vào điện thoại, tay cầm tờ bùa gấp đôi */}
      {has("lo") && <g><g transform="translate(-150 -560) scale(1.5)"><San g="som" bua="vet" lon="an" coc={false} /></g><Suong y={900} k={0.5} />
        <Roi who="me" x={560} y={2400} s={3.7} e="sad" mieng="neutral" o={noi} nhin={-3} p={[780, 1300]} gp={1} t={[330, 1820]} gt={-1} />
        <DienThoai x={790} y={1290} s={0.5} r={-14} /><ToBua x={330} y={1790} s={0.95} gap r={8} cu />
        <Roi who="me" x={560} y={2400} s={3.7} chiTay p={[780, 1300]} gp={1} t={[330, 1820]} gt={-1} />
        <Oi k={0.35} /></g>}
      {/* 15b · đêm, con đường đất ven đê; cọc rào cắm ngay mép đường; xa xa đèn xe tải bò tới */}
      {has("duong") && <g><g transform="translate(-200 -500) scale(1.4)"><Duong g="dem" coc xe={len(f, 0, 200, 1000, 700)} /></g><Oi k={0.45} /></g>}
      {/* 16 · mờ sáng, Trực đạp xe qua đê */}
      {has("dap") && (() => { const x = len(f, 0, 200, 260, 760); return <g><Nen c={["#C8A8A8", "#E0C8B8", "#ECE2D2"]} y={1300} /><Quang x={900} y={1000} r={500} k={0.6} c="#FFD8B0" />
        <path d="M-300 1200 Q540 1130 1380 1180 V2300 H-300Z" fill="#7A8A6A" stroke={L} strokeWidth={5} /><path d="M-300 1260 Q540 1190 1380 1240 V1330 Q540 1280 -300 1350Z" fill="#A88A62" stroke={L} strokeWidth={4} />
        <path d="M-300 1350 Q540 1300 1380 1330 V2300 H-300Z" fill="#6A7A5A" />{vach(16).map((_, i) => <path key={i} d={`M${-260 + i * 100} ${1420 + (i % 4) * 60} l14 -40 l12 34`} stroke="#4A5A3A" strokeWidth={5} fill="none" />)}
        <XeDap x={x} y={1310} s={1.05} /><Roi who="truc" x={x - 30} y={1230} s={1.15} e="sad" mieng="neutral" nhin={6} t={[x + 90, 1080]} p={[x + 110, 1074]} quy />
        <Suong y={1100} k={0.5} /><Oi k={0.3} /></g>; })()}
      {/* 16b · trong chuồng nhà mẹ: hai con nái nằm nghiêng, tai tím; mẹ đứng ở cửa chuồng cầm tờ bùa gấp nếp */}
      {has("nai") && <g><g transform="translate(-700 -1060) scale(1.9)"><San g="som" bua="vet" lon="nam" /></g><Suong y={800} k={0.4} />
        <Roi who="me" x={180} y={2100} s={2.7} e="sad" mat="xuong" mieng="neutral" nhin={4} t={[120, 1720]} gt={-1} /><ToBua x={120} y={1700} s={0.8} gap cu />
        <Oi k={0.35} /></g>}
      {/* 16c · ngay dưới cọc rào: nước mương đỏ đục, bờ hằn vệt bánh xe tải, hai con lợn chết trong bụi cỏ (để xa, cỏ che) */}
      {has("muong") && <g><MuongGan /><Suong y={800} k={0.35} /><Oi k={0.35} /></g>}
      {/* 17 · trên đường đất cạnh mương: ông hàng xóm chìa điện thoại cho Trực */}
      {has("hx") && <g><g transform="translate(-300 -560) scale(1.5)"><MuongGan /></g>
        <Roi who="ongHX" x={330} y={2140} s={2.7} e="sad" mieng="neutral" nhin={5} p={[580, 1500]} gp={1} />
        <DienThoai x={590} y={1470} s={0.62} r={8} />
        <Roi who="ongHX" x={330} y={2140} s={2.7} chiTay p={[580, 1500]} gp={1} />
        <Roi who="truc" x={830} y={2200} s={2.9} flip e="surprised" mieng="neutral" mat="to" nhin={-6} />
        <Oi k={0.3} /></g>}
      {/* 19 · chiều, hố chôn sau vườn nhà mẹ; Trực đồ bảo hộ tự rắc vôi; mẹ ngồi bậc bếp, tay vẫn nắm tờ bùa */}
      {has("ho") && (() => { const r = (f % 40) / 40; return <g><g transform="translate(-200 -300) scale(1.25)"><San g="chieu" bua="vet" lon="khong" /></g>
        <HoVoi x={640} y={1700} w={640} />
        <Roi who="trucBH" x={820} y={1720} s={1.9} flip e="sad" mat="xuong" mieng="neutral" p={[640, 1450]} gp={1} t={[900, 1500]} />
        {vach(10).map((_, i) => <circle key={i} cx={620 + r01(i, 3) * 80} cy={1480 + ((r01(i, 4) + r) % 1) * 200} r={6 + r01(i, 5) * 8} fill={VOI} opacity={0.85} />)}
        <g transform="translate(160 1880)"><rect x={-180} y={-60} width={360} height={60} fill="#8A8278" stroke={L} strokeWidth={5} /></g>
        <Roi who="me" x={160} y={1880} s={1.9} ngoi e="sad" mat="xuong" mieng="neutral" t={[140, 1600]} p={[200, 1600]} gt={-1} gp={1} /><ToBua x={170} y={1590} s={0.6} gap cu />
        <Oi k={0.35} /></g>; })()}
      {/* 19b · cận mẹ, nhỏ, không khóc */}
      {has("meGan") && <g><g transform="translate(-900 -1500) scale(2.4)"><San g="chieu" bua="vet" lon="khong" /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A1A10" opacity={0.25} />
        <Roi who="me" x={540} y={2560} s={4.6} e="sad" mieng="neutral" o={noi} mat="mo" nhin={-2} t={[380, 2080]} p={[640, 2080]} gt={-1} gp={1} />
        <ToBua x={510} y={2050} s={1.4} gap cu />
        <Roi who="me" x={540} y={2560} s={4.6} chiTay t={[380, 2080]} p={[640, 2080]} gt={-1} gp={1} />
        <Oi k={0.4} /></g>}
      {/* 19c, 29b · làng bên nhìn cao: con đường đất ven đê, nhà nào dọc đường cũng có hố vôi trắng, cửa chuồng quét vôi, bạt phủ */}
      {(has("lang") || has("trong")) && <g><Nen c={has("trong") ? ["#A8B4BA", "#CCD2D0", "#E6E4DA"] : SUONG} y={900} />
        <path d="M-300 640 Q540 600 1380 650 L1380 760 L-300 760Z" fill="#8A9A78" stroke={L} strokeWidth={4} />
        <path d="M-300 760 H1380 V2300 H-300Z" fill="#9AAA80" />
        <path d="M-200 2300 Q200 1600 540 1200 Q760 940 1100 780 L1180 800 Q860 980 660 1240 Q340 1640 60 2300Z" fill="#A88A62" stroke={L} strokeWidth={5} />
        {vach(7).map((_, i) => { const t = i / 6, x = 1080 - t * 980 + (i % 2 ? 260 : -180) * (0.5 + t), y = 820 + t * 1200, s = 0.32 + t * 0.5; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-200} y={-300} width={400} height={300} fill={["#D8B880", "#E0D0A8", "#C8C0A0"][i % 3]} stroke={L} strokeWidth={8} /><path d="M-240 -290 L0 -440 L240 -290Z" fill="#9A4A30" stroke={L} strokeWidth={8} /><rect x={220} y={-200} width={260} height={200} fill={VOI} stroke={L} strokeWidth={8} /><HoVoi x={360} y={60} w={240} lap /><BatPhu x={-120} y={60} w={200} h={60} /></g>; })}
        <Suong y={800} k={0.5} /><Oi k={0.25} /></g>}
      {/* 30 · ba tháng sau: mẹ quét vôi trắng cửa chuồng; cọc rào ven đường đã nhổ; trong chuồng một con lợn giống nhỏ */}
      {has("voi") && (() => { const q = Math.sin(f / 6) * 50; return <g><g transform="translate(-500 -760) scale(1.65)"><San g="xuan" bua="voi" lon="con" coc={false} /></g>
        <Roi who="me" x={220} y={2160} s={2.8} e="neutral" mieng="neutral" nhin={6} p={[420, 1640 + q]} gp={1} />
        <g transform={`translate(420 ${1640 + q}) rotate(30)`}><rect x={-14} y={-120} width={28} height={120} fill="#A87A4A" stroke={L} strokeWidth={4} /><rect x={-40} y={-10} width={80} height={50} fill={VOI} stroke={L} strokeWidth={4} /></g>
        <g transform="translate(140 2120)"><path d="M-60 0 L-50 -110 H50 L60 0Z" fill="#8A8A84" stroke={L} strokeWidth={4} /><ellipse cy={-110} rx={50} ry={12} fill={VOI} stroke={L} strokeWidth={3} /></g>
        <Oi k={0.2} /></g>; })()}
      {/* 30b · cửa chuồng quét vôi trắng, không dán gì; con lợn giống nhỏ ăn */}
      {has("con") && <g><g transform="translate(-650 -1900) scale(2.4)"><San g="xuan" bua="voi" lon="con" coc={false} /></g><Oi k={0.25} /></g>}
      {/* 30c · gà gáy: sáng sớm sân nhà mẹ, gà trống gáy trên bờ rào, chuồng trắng; dải tối sau chữ */}
      {has("ga") && <g><San g="xuan" bua="voi" lon="con" coc={false} /><GaTrong x={170} y={1120} s={0.9} /><DaiToi y={380} h={820} k={0.55} /><Oi k={0.3} /></g>}
    </g>
  );
};

export const ME_BG: Record<string, BgTap> = {
  buaChuongMe: {
    label: "Làng bên, nhà bà mẹ nuôi lợn nái (dựng): nhà ngói ba gian cũ, sân đất, bụi chuối, chuồng gạch cũ mái tôn sát rào tre; ngoài rào là mương rồi con đường đất ven đê; cọc rào tre sát mép đường; sương sớm; người vẽ sẵn",
    variants: { dt: "tối: bà mẹ gọi điện, mừng", rao: "sáng sương: cửa chuồng còn vết hồ, tờ bùa gấp đôi cài cọc rào", lo: "bà mẹ hạ giọng gọi điện, cầm tờ bùa gấp", duong: "đêm: đường đất ven đê, đèn xe tải tới", dap: "mờ sáng: đạp xe qua đê",
      nai: "hai con nái nằm nghiêng tai tím, bà mẹ ở cửa chuồng", muong: "mương nước đỏ, vệt bánh xe, lợn chết trong cỏ", hx: "ông hàng xóm chìa điện thoại", ho: "chiều: hố chôn rắc vôi, bà mẹ ngồi bậc bếp", meGan: "cận bà mẹ nói nhỏ",
      lang: "làng dọc con đường, nhà nào cũng hố vôi", trong: "làng sau dịch, chuồng trống", voi: "ba tháng sau: quét vôi cửa chuồng, lợn giống", con: "cận cửa chuồng trắng, lợn giống", ga: "gà gáy", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <MeBg variant={v} />,
  },
};
