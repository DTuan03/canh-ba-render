import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bai, BuiTre, CayGao, CayMia, ChumDen, Chu, DaiToi, datOf, DenXa, gioOf, GheDo, LanNgoai, len, LN, Mua, Oi, P, Quang, R, r01, RuongMia, Song, Suong, toiOf, Troi, useHas, useUid, vach, XeBaBanh, XeDap, XeMay, type Gio } from "./MatTromChung";
import { Ng } from "./MatTromNguoi";

/* NGOÀI TRỜI tập "Mất trộm lên đền hỏi": bãi bồi, ruộng mía, lán vịt ngoài (matTromBai) · ngõ xóm Đồng (matTromNgo) · nhà ông Bổng (matTromNha)
 * · đường làng, đường lên trại, cổng trại, gò đền (matTromDuong) · bụi tre đầu làng (matTromTre) · trụ sở xã, đền khóa (matTromXa) */

/** người lái xe ba bánh (vẽ trong slot nguoi của XeBaBanh, tọa độ xe) */
const Lai: React.FC<{ who?: string; e?: "neutral" | "happy" | "sad" | "determined"; quay?: boolean }> = ({ who = "bong", e = "neutral", quay }) => <Ng who={who} x={100} y={-196} size={440} e={e} p="sit" seed={2} flip={quay} them={{ prop: "none" }} />;

/* ---------- BÃI BỒI, RUỘNG MÍA, LÁN NGOÀI ---------- */
const CBai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "som"), toi = toiOf(g);
  return <g><Troi g={g} y={900} mx={has("lan") ? 260 : 820} my={has("som") ? 760 : 230} />
    <Song y={860} h={110} g={g} /><DenXa x={has("chay") ? 860 : 900} y={870} s={0.42} g={g} sang={toi} />{g === "som" && <Suong y={830} k={0.5} />}
    <Bai y={960} g={g} uot={g === "mua"} />
    {has("mia") && <g><RuongMia y={1080} g={g} n={3} />{has("xeNam") && <XeMay x={560} y={1520} s={0.7} mau="#C8283A" nga={-8} toi={toi} />}{has("xeDung") && <XeMay x={420} y={1600} s={0.78} mau="#C8283A" toi={toi} />}
      {has("tuat") && <g><XeMay x={440} y={1560} s={0.7} mau="#C8283A" toi /><Ng who="tuat" x={760} y={1580} size={560} p="idle" back seed={3} them={{ shirt: "#1E2230", pants: "#141620", skin: "#5A4A48" }} /></g>}
      {vach(6).map((_, i) => <CayMia key={i} x={-40 + i * 230 + r01(i, 7) * 60} y={1920 + r01(i, 8) * 40} h={760} g={g} k={i} nga={-6 + i * 3} />)}</g>}
    {has("lan") && <g><LanNgoai x={560} y={1320} s={1.05} g={g} sang={has("sang")} />{has("dat") && <g><XeBaBanh x={180} y={1560} s={0.5} toi flip /><Ng who="tuat" x={60} y={1560} size={420} p="hold" back seed={2} them={{ shirt: "#1E2230", pants: "#141620" }} /></g>}{vach(9).map((_, i) => <path key={i} d={`M${r01(i, 3) * 1080} ${1500 + r01(i, 4) * 360} l-20 -60 M${r01(i, 3) * 1080 + 12} ${1500 + r01(i, 4) * 360} l10 -70`} stroke={toi ? "#2A3A2A" : "#7A8A4A"} strokeWidth={7} strokeLinecap="round" />)}</g>}
    {has("xeDap") && <g><XeDap x={420} y={1700} s={1.25} toi={toiOf(g)} sau={<Ng who="bongGay" x={-200} y={-200} size={520} e="neutral" p="sit" seed={3} />} /><Ng who="huan" x={800} y={1720} size={760} e="sad" p="hold" seed={4} flip /><ChumDen x={1100} y={1300} a={160} l={900} w={200} k={0.4} /></g>}
    {has("chay") && <g><LanNgoai x={200} y={1180} s={0.55} g={g} sang /><g transform={`rotate(9 ${640 + len(f, 0, 200, 0, 140)} 1640)`}><Ng who="tuat" x={640 + len(f, 0, 200, 0, 140)} y={1640} size={760} e="surprised" p="hug" seed={4} them={{ shirt: "#2A3040" }} /></g>{vach(5).map((_, i) => <path key={i} d={`M${560 - i * 40} ${1600 - i * 10} h-60`} stroke="#8A8AA8" strokeWidth={5} opacity={0.4} strokeLinecap="round" />)}</g>}
    {g === "mua" && <Mua k={0.55} />}<Oi k={toi ? 0.5 : 0.2} c={toi ? "#06040E" : "#1A0E14"} /></g>;
};

/* ---------- NGÕ XÓM ĐỒNG: tường gạch, cổng sắt, đường bê tông hẹp ---------- */
const Nha: React.FC<{ x: number; y: number; s?: number; g: Gio; mau?: string; cong?: string; den?: boolean }> = ({ x, y, s = 1, g, mau = "#D8C898", cong = "#3A6A8A", den }) => { const toi = toiOf(g); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><R x={-220} y={-420} w={440} h={300} f={toi ? "#3A3644" : mau} k={7} /><P d="M-260 -410 L0 -560 L260 -410Z" f={toi ? "#2A1E24" : "#8A3A2A"} w={7} /><R x={-60} y={-330} w={120} h={210} f={toi ? (den ? "#E8B860" : "#14121A") : "#5A3A2A"} k={6} />{den && <Quang x={0} y={-230} r={200} k={0.6} c="#FFC870" />}
  <R x={-260} y={-130} w={520} h={130} f={toi ? "#4A4450" : "#C8B8A0"} k={6} />{vach(6).map((_, i) => <path key={i} d={`M${-260 + i * 90} -130 V0`} stroke={toi ? "#36303C" : "#A89880"} strokeWidth={4} />)}<R x={-80} y={-130} w={160} h={130} f={toi ? "#1E2430" : cong} k={6} />{vach(5).map((_, i) => <path key={i} d={`M${-70 + i * 35} -130 V0`} stroke={toi ? "#2E3A4A" : "#6A9AB8"} strokeWidth={5} />)}</g>; };
const CNgo: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "mua"), toi = toiOf(g), dat = datOf(g);
  return <g><Troi g={g} y={820} mx={800} my={220} />
    {has("vach") ? <g>{/* HAI NHÀ SÁT VÁCH: trái nhà xay xát (máy xay, Vision trong sân), phải nhà ông Bổng (xe ba bánh trong sân) */}
      <R x={-300} y={1100} w={1680} h={1200} f={dat[0]} k={7} /><Nha x={260} y={1120} s={1.05} g={g} mau="#E8D8A8" cong="#3A6A8A" /><Nha x={820} y={1120} s={0.95} g={g} mau="#C8B890" cong="#6A5A3A" den />
      <R x={530} y={760} w={20} h={360} f="#5A5050" k={5} /><Chu x={260} y={720} s={32} c={toi ? "#8A8AA0" : "#5A3A2A"} a="middle" b={800} w={260} o={0.8}>XAY XÁT</Chu>
      <XeMay x={150} y={1400} s={0.52} mau="#E8E4DC" ga toi={toi} /><XeBaBanh x={850} y={1420} s={0.48} toi={toi} bat flip />
      <Ng who="tuat" x={700} y={1520} size={520} p="hold" back seed={4} them={{ shirt: "#1E2230", pants: "#141620" }} /></g>
    : <g>{/* ngõ dài đi sâu vào */}<P d="M380 900 H700 L1300 2240 H-220Z" f={toi ? "#3E3E4A" : "#B8B0A0"} w={7} />{vach(8).map((_, i) => <path key={i} d={`M${380 - i * 70} ${900 + i * 170} H${700 + i * 70}`} stroke={toi ? "#2E2E3A" : "#9A9284"} strokeWidth={4} />)}
      <P d="M-300 640 L380 880 V940 L-300 2300Z" f={toi ? "#4A3E40" : "#C88A6A"} w={7} /><P d="M1380 640 L700 880 V940 L1380 2300Z" f={toi ? "#443A40" : "#D8A07A"} w={7} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${700 + i * 90} L380 ${900 + i * 6}`} stroke={toi ? "#3A3034" : "#A86A4A"} strokeWidth={3} />)}{vach(10).map((_, i) => <path key={i} d={`M1380 ${700 + i * 90} L700 ${900 + i * 6}`} stroke={toi ? "#36302E" : "#B8805A"} strokeWidth={3} />)}
      {has("mua") && <g><Quang x={540} y={880} r={200} k={0.5} c="#E8C070" /><R x={530} y={700} w={20} h={200} f="#3A3A42" k={4} /><circle cx={540} cy={700} r={16} fill="#FFE6A0" /></g>}
      {has("keo") && <g><XeMay x={600} y={1520} s={0.62} mau="#2A2A3A" toi flip /><Ng who="tuat" x={380} y={1560} size={560} p="hold" back seed={2} them={{ shirt: "#14161E", pants: "#0E1016", skin: "#3A3036", feet: "bare" }} />{[0, 1, 2].map((i) => <ellipse key={i} cx={420 + i * 40} cy={1590 + i * 30} rx={70 + ((f * 2 + i * 30) % 60)} ry={10} fill="none" stroke="#8A9AB8" strokeWidth={3} opacity={0.5 - ((f * 2 + i * 30) % 60) / 140} />)}</g>}
      {has("coi") && <g><XeBaBanh x={620} y={1200} s={0.62} dong coi flip nguoi={<Lai who="bongTre" e="happy" />} /><Ng who="tuatBe" x={260} y={1640} size={560} e="happy" p="cheer" seed={6} /></g>}
      {has("be") && <g><Ng who="k7" x={880} y={1420} size={560} p="idle" seed={3} flip them={{ prop: "none" }} /><Ng who="tuatBe" x={360} y={1640} size={540} e="sad" p="ngoiOm" seed={5} them={{ chen: 0 }} /></g>}</g>}
    {g === "mua" && <Mua k={0.6} />}<Oi k={toi ? 0.5 : 0.2} c="#06040E" />{has("cu") && <g><R x={-300} y={-300} w={1680} h={2600} f="#C89A5A" k={0} o={0.24} /><Oi k={0.5} c="#3A2410" /></g>}</g>;
};

/* ---------- NHÀ ÔNG BỔNG cuối xóm Đồng: nhà cấp bốn mái ngói, hiên, chõng tre, đống đồng nát, sân đất ---------- */
export const Chong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-200 -90 H200 L220 -60 H-220Z" f="#C8A85A" w={6} />{vach(14).map((_, i) => <path key={i} d={`M${-196 + i * 29} -88 L${-214 + i * 31} -62`} stroke="#9A7A3A" strokeWidth={3} />)}<P d="M-200 -60 V0 M200 -60 V0 M-170 -60 V-6 M170 -60 V-6" w={8} /></g>;
const CNha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has, "som"), toi = toiOf(g), dat = datOf(g), gan = has("gan");
  return <g><g transform={gan ? "translate(540 1500) scale(1.3) translate(-540 -1500)" : undefined}><Troi g={g} y={700} mx={300} my={has("som") ? 640 : 240} />
    <R x={-300} y={760} w={1680} h={400} f={toi ? "#2A2634" : "#9AA06A"} k={0} /><CayGao x={980} y={760} s={0.6} g={g} /><P d="M-300 760 H1380" w={6} />
    {/* nhà */}<R x={-200} y={420} w={1000} h={560} f={toi ? "#5A4A44" : "#E6D2A4"} k={8} /><P d="M-280 440 L-140 250 H720 L880 440Z" f={toi ? "#3A2420" : "#A84A32"} w={8} />{vach(12).map((_, i) => <path key={i} d={`M${-250 + i * 95} 430 L${-130 + i * 72} 262`} stroke={toi ? "#2A1A16" : "#8A3A26"} strokeWidth={5} />)}
    <R x={-200} y={430} w={1000} h={70} f={toi ? "#4A3A34" : "#C8B088"} k={6} />{[-120, 240, 600].map((x) => <R key={x} x={x - 16} y={430} w={32} h={550} f="#6A4A2E" k={6} />)}
    <R x={80} y={560} w={240} h={420} f="#4A2E22" k={7} /><path d="M200 560 V980" stroke={LN} strokeWidth={5} /><R x={420} y={600} w={140} h={140} f="#2A2A36" k={6} />{[455, 490, 525].map((x) => <path key={x} d={`M${x} 600 V740`} stroke="#6A5A4A" strokeWidth={5} />)}
    {/* hiên gạch */}<R x={-260} y={960} w={1180} h={70} f={toi ? "#6A4A3E" : "#C87A5A"} k={7} />
    {/* đống đồng nát góc sân */}<g transform="translate(940 1110)">{[[-90, -20, "#C8743A"], [-30, -40, "#8A8A92"], [40, -24, "#D8B060"], [-60, -70, "#A85A2A"], [10, -86, "#B8B8C0"], [80, -60, "#6A7A8A"]].map(([a, b, c], i) => <ellipse key={i} cx={a as number} cy={b as number} rx={60} ry={30} fill={c as string} stroke={LN} strokeWidth={5} />)}<path d="M-120 -60 q40 -80 90 -30 q40 40 80 -40" stroke="#C8743A" strokeWidth={7} fill="none" /><R x={-150} y={-30} w={70} h={40} f="#C8A878" k={5} /></g>
    {/* sân đất */}<R x={-300} y={1030} w={1680} h={1300} f={dat[0]} k={7} />{vach(12).map((_, i) => <path key={i} d={`M${r01(i, 61) * 1200 - 60} ${1100 + r01(i, 62) * 760} q40 -12 90 0`} stroke={dat[1]} strokeWidth={7} fill="none" strokeLinecap="round" />)}
    {has("vet") && <g>{/* vệt ba bánh xe trên bùn, vũng nước */}<ellipse cx={420} cy={1560} rx={260} ry={60} fill="#8A9AB0" opacity={0.45} stroke={LN} strokeWidth={3} />{[[-60, 0], [60, 0], [0, 90]].map(([dx, k], i) => <path key={i} d={`M${560 + dx + k} 1080 Q${520 + dx} 1500 ${300 + dx * 2 + k * 2} 2000`} stroke={dat[2]} strokeWidth={30} fill="none" opacity={0.75} strokeDasharray="34 12" />)}<R x={760} y={1060} w={220} h={40} f={dat[2]} k={0} o={0.6} /></g>}
    {has("chong") && <Chong x={420} y={1170} s={1.2} />}
    {has("huanKhoc") && <Ng who="huan" x={-40} y={1010} size={520} e="cry" p="hug" seed={2} />}
    {has("dong") && <g>{[[700, 1220, "k1", "point"], [810, 1250, "k2", "idle"], [920, 1200, "k6", "point"], [1030, 1240, "k3", "idle"], [600, 1270, "k8", "idle"]].map(([x, y, w, p], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={600} p={p as "idle"} flip seed={i * 3} />)}</g>}
    {has("xe") && <XeBaBanh x={460} y={1500} s={0.62} dong={has("dongNat")} />}
  </g><Oi k={toi ? 0.5 : 0.22} /></g>;
};

/* ---------- ĐƯỜNG: đường làng có xe ba bánh chạy, đường đất lên trại, cổng trại, gò đền, đê ---------- */
const CDuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "ngay"), toi = toiOf(g), dat = datOf(g), di = len(f, 0, 300, 0, 1);
  if (has("cong")) return <g><Troi g={g} y={900} mx={260} my={has("som") ? 820 : 260} />{/* tường trại cao, cổng sắt xanh, biển chữ */}
    <R x={-300} y={420} w={1680} h={560} f="#C8C0B0" k={8} />{vach(9).map((_, i) => <path key={i} d={`M-300 ${460 + i * 60} H1380`} stroke="#A8A090" strokeWidth={3} />)}<path d="M-300 420 H1380" stroke="#6A6A72" strokeWidth={14} strokeDasharray="6 18" /><R x={240} y={520} w={600} h={460} f="#3E6A6A" k={8} />{vach(12).map((_, i) => <path key={i} d={`M${260 + i * 48} 530 V970`} stroke="#2A4A4A" strokeWidth={6} />)}<R x={300} y={440} w={480} h={70} f="#C8281E" k={6} /><Chu x={540} y={490} s={42} c="#F6E8B0" a="middle" b={800} w={420}>TRẠI GIAM</Chu><R x={600} y={640} w={150} h={340} f="#1E2A2A" k={6} />
    <R x={-300} y={980} w={1680} h={1300} f={dat[0]} k={7} />{vach(10).map((_, i) => <path key={i} d={`M${r01(i, 71) * 1200 - 60} ${1040 + r01(i, 72) * 800} q40 -10 90 0`} stroke={dat[1]} strokeWidth={7} fill="none" />)}<CayGao x={-30} y={1000} s={0.75} g={g} /><Suong y={940} k={0.35} />
    {has("ngoi") ? <XeBaBanh x={260} y={1660} s={1.5} flip tui coi={false} khach={<Ng who="tuatTuTrau" x={-210} y={-150} size={300} e="sad" p="sit" seed={3} flip />} nguoi={<Lai e="happy" quay />} />
      : <g><XeBaBanh x={390} y={1460} s={0.72} flip tui coi={has("coi")} nguoi={<Lai e="happy" quay />} /><Ng who="tuatTu" x={760} y={1500} size={660} e="sad" p="idle" seed={5} flip /></g>}
    <Oi k={0.2} />{has("ga") && <DaiToi y={430} h={620} />}</g>;
  if (has("go")) return <g><Troi g={g} y={1000} mx={820} my={240} />{/* gò đền, bậc đất đi lên */}<DenXa x={560} y={900} s={1.2} g={g} /><P d="M-300 900 Q540 760 1380 900 V2240 H-300Z" f="#8A9A5A" w={7} /><P d="M440 900 L640 900 L860 2240 H200Z" f="#B89A6A" w={6} />{vach(9).map((_, i) => <path key={i} d={`M${440 - i * 26} ${960 + i * i * 15} H${640 + i * 24}`} stroke="#8A6A40" strokeWidth={6} />)}
    <Ng who="hap" x={500} y={1300} size={560} e="happy" p="hold" seed={2} back them={{ prop: "none" }} /><Ng who="tuatBe12" x={640} y={1360} size={420} e="sad" p="idle" seed={4} />
    <Oi k={0.2} />{has("cu") && <g><R x={-300} y={-300} w={1680} h={2600} f="#C89A5A" k={0} o={0.24} /><Oi k={0.5} c="#3A2410" /></g>}</g>;
  if (has("de")) return <g><Troi g={g} y={900} mx={820} my={260} /><Song y={880} h={200} g={g} /><DenXa x={860} y={880} s={0.4} g={g} /><P d="M-300 1080 L1380 960 V1200 L-300 1360Z" f="#9AA86A" w={7} /><P d="M-300 1360 L1380 1200 V2240 H-300Z" f="#7A8A4A" w={7} /><P d="M-300 1260 L1380 1080 V1140 L-300 1330Z" f="#C8B48A" w={5} />
    <Ng who="baMen" x={560} y={1300} size={500} p="idle" back seed={2} them={{ prop: "fan" }} /><Ng who="toi" x={700} y={1286} size={520} p="idle" back seed={3} them={{ prop: "tui" }} /><Oi k={0.2} /></g>;
  /* đường làng / đường đất: xe ba bánh chạy ngang */
  const trai = has("trai");
  return <g><Troi g={g} y={980} mx={trai ? 300 : 820} my={trai ? 860 : 240} />{trai ? <g><Suong y={900} k={0.55} /><P d="M-300 980 Q300 900 700 960 T1380 940 V1100 H-300Z" f="#9AA0A0" w={0} /></g> : <g><CayGao x={140} y={980} s={0.8} g={g} /><RuongMia y={980} g={g} n={1} /></g>}
    <R x={-300} y={1000} w={1680} h={1300} f={trai ? "#A89A80" : dat[0]} k={7} /><P d={`M-300 1260 Q540 ${trai ? 1180 : 1220} 1380 1260 V1560 Q540 1500 -300 1560Z`} f={trai ? "#C8B89A" : "#C8B090"} w={6} />{vach(8).map((_, i) => <path key={i} d={`M${((r01(i, 81) * 1300 - f * 2) % 1400) + 100} ${1300 + r01(i, 82) * 200} h50`} stroke={dat[1]} strokeWidth={6} strokeLinecap="round" />)}
    {has("hoi") ? <XeBaBanh x={540 + Math.sin(f / 20) * 6} y={1460} s={1.0} dong tui={false} khach={<Ng who="tuatBe" x={-150} y={-170} size={300} e="happy" p="cheer" seed={2} them={{ prop: "none" }} />} nguoi={<Lai who="bongTre" e="happy" quay />} />
      : <XeBaBanh x={trai ? 420 + di * 90 : 460 + di * 160} y={trai ? 1560 : 1470} s={trai ? 1.1 : 0.95} dong={!trai} tui={trai} nguoi={<Lai e={trai ? "neutral" : "happy"} />} />}
    <Oi k={0.2} />{has("cu") && <g><R x={-300} y={-300} w={1680} h={2600} f="#C89A5A" k={0} o={0.24} /><Oi k={0.5} c="#3A2410" /></g>}</g>;
};

/* ---------- BỤI TRE ĐẦU LÀNG: cổng làng nhỏ, bụi tre lớn, gốc trống ---------- */
const CTre: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has, "ngay"), toi = toiOf(g), dat = datOf(g);
  return <g><Troi g={g} y={1000} mx={240} my={240} /><RuongMia y={980} g={g} n={1} />
    <R x={-300} y={1000} w={1680} h={1300} f={dat[0]} k={7} /><P d="M380 1000 L700 1000 L1100 2240 H-60Z" f={toi ? "#3A3448" : "#C8B48A"} w={6} />
    {/* cổng làng */}<g transform="translate(220 1060)"><R x={-150} y={-420} w={60} h={420} f={toi ? "#4A4450" : "#D8C898"} k={6} /><R x={90} y={-420} w={60} h={420} f={toi ? "#4A4450" : "#D8C898"} k={6} /><P d="M-200 -420 H200 L170 -500 H-170Z" f={toi ? "#2A1E24" : "#8A3A2A"} w={6} /><R x={-120} y={-470} w={240} h={50} f="#F2E8C8" k={4} /><Chu x={0} y={-434} s={34} c="#8A2A1A" a="middle" b={800} w={210}>LÀNG GÒ SIM</Chu></g>
    <BuiTre x={800} y={1320} s={1.05} g={g} />
    {has("tim") && <g><ChumDen x={300} y={1480} a={-10} l={700} w={180} k={0.5} /><ChumDen x={560} y={1640} a={-24} l={600} w={160} k={0.45} /><Ng who="tn1" x={260} y={1560} size={600} e="surprised" p="hold" seed={2} /><Ng who="tn2" x={520} y={1720} size={640} e="neutral" p="hold" seed={5} /></g>}
    <Oi k={toi ? 0.55 : 0.18} /></g>;
};

/* ---------- TRỤ SỞ XÃ, ĐỀN KHÓA ---------- */
const CXa: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has, "ngay"), cid = useUid();
  if (has("khoa")) return <g><Troi g={g} y={900} mx={820} my={240} /><DenXa x={540} y={1180} s={2.2} g={g} /><R x={-300} y={1180} w={1680} h={1100} f="#B8A27A" k={7} />{/* xích khóa trước cửa */}<g transform="translate(540 740)"><path d="M-110 0 H110" stroke="#8A8E98" strokeWidth={16} /><path d="M-110 0 H110" stroke={LN} strokeWidth={3} strokeDasharray="16 10" /><R x={-24} y={-6} w={48} h={56} f="#C8A040" k={5} r={6} /><path d="M-14 -6 V-30 Q0 -46 14 -30 V-6" stroke={LN} strokeWidth={6} fill="none" /></g>
    <Ng who="cu1" x={300} y={1600} size={640} p="hold" seed={2} them={{ prop: "incense" }} /><Ng who="cu2" x={780} y={1620} size={660} p="idle" seed={4} flip /><Oi k={0.2} /></g>;
  return <g><R x={-300} y={-300} w={1680} h={1600} f="#E8E0C8" k={0} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${-100 + i * 180} H1380`} stroke="#D8CCB0" strokeWidth={4} />)}<R x={120} y={300} w={360} h={90} f="#C8281E" k={6} /><Chu x={300} y={362} s={40} c="#F6E8B0" a="middle" b={800} w={320}>UBND XÃ</Chu>
    {/* cửa sổ: người làng xếp hàng cầm giấy */}<R x={620} y={420} w={420} h={560} f="#9AB8C8" k={8} /><g><clipPath id={cid}><rect x={626} y={426} width={408} height={548} /></clipPath><g clipPath={`url(#${cid})`}>{["k3", "k1", "k7", "k4", "k2"].map((w, i) => <Ng key={i} who={w} x={680 + i * 90} y={1040 + i * 6} size={520} p="hold" seed={i} them={{ prop: "giay" }} />)}</g></g><path d="M830 420 V980 M620 700 H1040" stroke="#6A5A4A" strokeWidth={10} />
    <R x={-300} y={1080} w={1680} h={1200} f="#B8A486" k={7} />
    <Ng who="cb" x={240} y={1380} size={640} p="idle" seed={3} /><Ng who="hapBien" x={560} y={1400} size={660} e="sad" p="hold" seed={6} flip />
    <P d="M60 1280 H900 L960 1380 H0Z" f="#8A6A42" w={7} /><R x={0} y={1380} w={960} h={50} f="#6A4A2E" k={6} />{vach(3).map((_, i) => <R key={i} x={300 + i * 120} y={1310 + i * 6} w={100} h={60} f="#F6F2E6" k={4} r={2} />)}<Oi k={0.2} /></g>;
};

export const NGOAI_BG: Record<string, BgTap> = {
  matTromBai: { label: "Bãi bồi sông Phó Đáy, đền Gò Sim xa trên gò (Mất trộm lên đền hỏi)", outdoor: true, variants: { som: "sáng sớm (mặc định)", ngay: "ngày", chieu: "chiều", dem: "đêm", ram: "đêm rằm", mua: "đêm mưa", mia: "ruộng mía", xeNam: "(mia) xe máy đỏ nằm giữa mía", xeDung: "(mia) xe đã dựng lên", tuat: "(mia, đêm) bóng Tuất bỏ xe giữa mía", lan: "lán vịt bỏ hoang mái lá xiêu", sang: "(lan) trong lán có đèn", dat: "(lan) bóng người dắt xe vào lán", xeDap: "bà Huân dắt xe đạp đèo ông Bổng ngồi giá sau", chay: "Tuất bỏ chạy trên bãi, lán sau lưng, đền sáng đèn xa" }, render: (v) => <CBai variant={v} /> },
  matTromNgo: { label: "Ngõ xóm Đồng: đường bê tông hẹp giữa hai tường", outdoor: true, variants: { mua: "đêm mưa (mặc định), cột đèn", ngay: "ngày", keo: "(đêm) bóng người chân đất dắt xe máy", vach: "hai nhà sát vách: nhà xay xát có Vision, nhà ông Bổng có xe ba bánh phủ bạt", coi: "(ngày) ông Bổng thời trẻ bóp còi đầu ngõ, bé Tuất chạy ra", be: "(ngày) bé Tuất ngồi ôm bát ăn chực bậc cửa nhà người", cu: "hồi tưởng: phủ màu ảnh cũ" }, render: (v) => <CNgo variant={v} /> },
  matTromNha: { label: "Nhà ông Bổng cuối xóm Đồng: nhà cấp bốn, hiên gạch, đống đồng nát, sân đất. Người ngồi hiên y≈1150", outdoor: true, variants: { som: "sáng sớm (mặc định)", ngay: "ngày", chieu: "chiều", vet: "vệt ba bánh xe trên bùn, vũng nước", chong: "chõng tre giữa hiên", huanKhoc: "bà Huân khóc ở hiên", dong: "hàng xóm đứng chỉ về phía đền", xe: "xe ba bánh đỗ trong sân", dongNat: "(xe) chở đồng nát", gan: "cận" }, render: (v) => <CNha variant={v} /> },
  matTromDuong: { label: "Đường làng, đường lên trại, cổng trại, gò đền, đê sông (xe ba bánh ông Bổng)", outdoor: true, variants: { ngay: "ngày", som: "sáng sớm", chieu: "chiều", dong: "trời đông", hoi: "hồi tưởng: bé Tuất ngồi ghế đỏ trong thùng, ông Bổng trẻ lái", trai: "đường đất lên trại, sương, xe chở ghế đỏ buộc túi bánh mì", cong: "cổng trại giam: xe đợi, Tuất bước ra", coi: "(cong) còi kêu", ngoi: "(cong) Tuất ngồi bệt trong thùng cạnh ghế đỏ", ga: "dải tối đỡ chữ", cu: "hồi tưởng: phủ màu ảnh cũ", go: "gò đền: thầy Hạp dắt Tuất mười hai tuổi lên bậc", de: "đê sông: bà Mến và tôi đi về làng" }, render: (v) => <CDuong variant={v} /> },
  matTromTre: { label: "Bụi tre đầu làng Gò Sim, cổng làng", outdoor: true, variants: { ngay: "ngày (mặc định)", dem: "đêm", ram: "đêm rằm", tim: "thanh niên cầm đèn pin soi, gốc tre trống" }, render: (v) => <CTre variant={v} /> },
  matTromXa: { label: "Trụ sở xã: thầy Hạp ký biên bản, ngoài cửa sổ người làng cầm giấy · đền khóa xích, các cụ giữ hương", variants: { khoa: "đền Gò Sim khóa xích, hai cụ giữ hương" }, render: (v) => <CXa variant={v} /> },
};
