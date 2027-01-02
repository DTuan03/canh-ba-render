import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { DenDauThuyTinh, TatLen } from "./DoMoDen";
import { XeMay } from "./BuaChuongChung";
import { BAN, BAN_NOI, Chu, CuTo, GocGao, GuongDong, HaiTayOm, HuSanh, LN, ME, NHU, Ng, Quang, S, Suong, Toi, VongDong } from "./DoMoVat";

const kep = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
type Buoi = "ngay" | "sang" | "chieu" | "dem" | "xam";
const MAU: Record<Buoi, { t1: string; t2: string; xa: string; bo: string; ruong: string; ra: string }> = {
  ngay: { t1: "#CFE0DC", t2: "#EFE6C8", xa: "#93A98C", bo: "#87A05C", ruong: "#B99A66", ra: "#E0C684" },
  sang: { t1: "#C9D6DA", t2: "#F2DFC2", xa: "#9AA89E", bo: "#8C9C66", ruong: "#AD9168", ra: "#D8BF86" },
  chieu: { t1: "#E8A565", t2: "#F7D596", xa: "#A9774F", bo: "#7E7A44", ruong: "#A9794A", ra: "#DDB064" },
  dem: { t1: "#121932", t2: "#2B3860", xa: "#1B2440", bo: "#2C3A3C", ruong: "#3A3438", ra: "#5E5648" },
  xam: { t1: "#8E979E", t2: "#C4C6C0", xa: "#7C8686", bo: "#6C7456", ruong: "#85755C", ra: "#A8956C" },
};
const buoiCua = (v: string[]): Buoi => (["sang", "chieu", "dem", "xam"].find((b) => v.includes(b)) as Buoi) ?? "ngay";

/** Lũy tre, mái nhà xa, chân ở y */
const LangXa: React.FC<{ y: number; c: string }> = ({ y, c }) => (
  <g fill={c}>{[[-40, 200, 110], [110, 150, 150], [250, 210, 95], [430, 160, 130], [570, 230, 100], [760, 170, 140], [900, 240, 105]].map(([x, w, h], i) => i % 2 ? <path key={i} d={`M${x} ${y} q${w * 0.1} ${-h * 1.3} ${w * 0.35} ${-h * 0.9} q${w * 0.2} ${-h * 0.7} ${w * 0.35} ${h * 0.1} q${w * 0.3} ${-h * 0.1} ${w * 0.3} ${h * 0.8}Z`} /> : <path key={i} d={`M${x} ${y} v${-h * 0.5} l${w / 2} ${-h * 0.45} l${w / 2} ${h * 0.45} v${h * 0.5}Z`} />)}</g>
);
/** Nền đồng: trời, làng xa, bờ ruộng (mặt bờ y≈1000), ruộng gốc rạ. Gốc gạo ở bờ phía đông x=860. Cùng một chỗ ở mọi cảnh ngoài đồng. */
const NenDong: React.FC<{ b: Buoi; goc?: boolean; con?: React.ReactNode }> = ({ b, goc = true, con }) => {
  const m = MAU[b];
  return (
    <g>
      <defs><linearGradient id={`doMoTroi-${b}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={m.t1} /><stop offset="100%" stopColor={m.t2} /></linearGradient></defs>
      <rect x={-120} y={-120} width={W + 240} height={1140} fill={`url(#doMoTroi-${b})`} />
      {b === "dem" && <g><Quang x={200} y={330} r={260} c="#E6DDB8" o={0.3} /><circle cx={200} cy={330} r={62} fill="#EADFB6" />{[[380, 160], [560, 280], [700, 120], [930, 230], [470, 430], [1010, 430]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.4} fill="#fff" opacity={0.7} />)}</g>}
      {b === "chieu" && <g><Quang x={260} y={620} r={330} c="#FFF0B8" o={0.7} /><circle cx={260} cy={620} r={86} fill="#FBE3A0" /></g>}
      {b === "sang" && <Quang x={240} y={560} r={420} c="#FFF4D0" o={0.8} />}
      {b !== "dem" && b !== "xam" && [[180, 240, 1], [720, 170, 0.8], [560, 400, 0.6]].map(([x, y, k], i) => <ellipse key={i} cx={x} cy={y} rx={170 * k} ry={30 * k} fill="#fff" opacity={0.4} />)}
      {b === "xam" && [200, 330, 470].map((y, i) => <ellipse key={y} cx={200 + i * 340} cy={y} rx={420} ry={54} fill="#7C858C" opacity={0.4} />)}
      <LangXa y={880} c={m.xa} />
      <rect x={-120} y={876} width={W + 240} height={140} fill={m.ruong} opacity={0.75} />
      {[0, 1, 2].map((i) => <path key={i} d={`M-100 ${900 + i * 28} H1180`} stroke={m.ra} strokeWidth={4} opacity={0.4} strokeDasharray="18 22" />)}
      <path d="M-120 1000 Q300 972 620 992 T1200 984 V1060 H-120Z" fill={m.bo} {...S} />
      {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${i * 44 - 10} ${1000 - (i % 3) * 5} q-5 -22 -12 -28 M${i * 44 - 10} ${1000 - (i % 3) * 5} q5 -18 10 -26`} stroke={LN} strokeWidth={3} fill="none" opacity={0.5} />)}
      {goc && <GocGao x={860} y={1006} s={0.92} mau={b === "dem" ? "#17141C" : "#2C2528"} />}
      {con}
      <rect x={-120} y={1048} width={W + 240} height={1000} fill={m.ruong} />
      <path d="M-120 1050 H1200" stroke={LN} strokeWidth={5} />
      {Array.from({ length: 7 }).map((_, r) => { const y = 1104 + r * r * 13 + r * 52; const n = 11 - r; return <g key={r}>{Array.from({ length: n }).map((_, i) => <path key={i} d={`M${((i + (r % 2) * 0.5) / n) * 1180 - 30} ${y} l-${7 + r * 2} -${20 + r * 5} M${((i + (r % 2) * 0.5) / n) * 1180 - 30} ${y} v-${24 + r * 6} M${((i + (r % 2) * 0.5) / n) * 1180 - 30} ${y} l${7 + r * 2} -${19 + r * 5}`} stroke={m.ra} strokeWidth={4 + r * 0.6} strokeLinecap="round" />)}</g>; })}
    </g>
  );
};
/** Hố ao đào dở, miệng x 170–800, y 1370–1560; đống đất bên trái. vom = thấy hàng gạch vòm dưới hố; lap = đã lấp */
const HoAo: React.FC<{ b: Buoi; vom?: boolean }> = ({ b, vom }) => {
  const dem = b === "dem";
  return (
    <g>
      <path d="M-20 1420 Q60 1290 190 1330 Q260 1360 270 1430Z" fill={dem ? "#4A4042" : "#8E6C48"} {...S} />
      <path d="M200 1390 Q500 1350 800 1390 L880 1580 Q520 1620 120 1580Z" fill={dem ? "#241C22" : "#6A4C34"} {...S} />
      <path d="M200 1390 Q500 1350 800 1390 L812 1440 Q500 1404 186 1440Z" fill={dem ? "#352A2C" : "#8A6644"} />
      {vom && <g>{Array.from({ length: 9 }).map((_, i) => { const a = Math.PI - (i / 8) * Math.PI; return <rect key={i} x={-26} y={-17} width={52} height={34} rx={4} fill={dem ? "#8A5440" : "#B0694C"} stroke={LN} strokeWidth={4} transform={`translate(${500 + Math.cos(a) * 150} ${1570 - Math.sin(a) * 92}) rotate(${90 - (a * 180) / Math.PI})`} />; })}<path d="M372 1580 Q500 1420 628 1580Z" fill="#0E0A0E" /></g>}
    </g>
  );
};
/** Người đi đào ở xa, có hố và xẻng */
const NguoiDao: React.FC<{ x: number; y: number; s: number; ao: string; binh?: boolean }> = ({ x, y, s, ao, binh }) => (
  <g>
    <ellipse cx={x} cy={y} rx={s * 0.42} ry={s * 0.1} fill="#4A3424" stroke={LN} strokeWidth={4} />
    <path d={`M${x + s * 0.3} ${y - 4} q${s * 0.18} ${-s * 0.22} ${s * 0.42} 0Z`} fill="#8E6C48" stroke={LN} strokeWidth={4} />
    <Ng look={{ hair: "short", hairColor: "#1F1A24", shirt: ao, pants: "#4A4238", headwear: "nonLa", skin: "#D9A87E", ...(binh ? {} : { prop: "tap:quanChamCuoc" }) }} x={x} y={y + 4} size={s} p={binh ? "cheer" : "point"} e={binh ? "happy" : "neutral"} flip={x > 600} />
    {binh && <g transform={`translate(${x} ${y - s * 1.0}) scale(${s / 340})`} {...S}><path d="M-22 0 Q-46 -36 -26 -66 L-18 -92 H18 L26 -66 Q46 -36 22 0Z" fill="#DCE8EE" /><path d="M-30 -44 q15 12 30 0 q15 -12 30 0" stroke="#4A78B8" fill="none" /></g>}
  </g>
);

/** ĐỒNG SAU NHÀ. ao, vom, dao (cả đồng đào đồ cổ), xe (xe máy lái buôn), cuMo (bóng cụ ngồi bờ, không rõ mặt), mo (mộ mới đắp có bia, cảnh 27), sang/chieu/dem/xam */
export const Dong: React.FC<{ v: string[] }> = ({ v }) => {
  const b = buoiCua(v);
  return (
    <g>
      <NenDong b={b} con={v.includes("cuMo") ? <g><Quang x={600} y={890} r={210} c="#C9D6F0" o={0.35} /><CuTo x={600} y={1000} s={0.8} mo={0.7} khuat /></g> : v.includes("mo") ? (
        <g><path d="M470 1010 Q500 916 600 912 Q716 914 742 1010Z" fill="#9A7650" {...S} /><rect x={566} y={852} width={76} height={104} rx={8} fill="#C9C2B2" {...S} />{[-18, 0, 18].map((k) => <path key={k} d={`M${604 + k} 884 v44`} stroke="#8E8674" strokeWidth={4} strokeDasharray="7 6" />)}<g transform="translate(604 1000)"><path d="M-24 0 q-4 -32 24 -32 q28 0 24 32Z" fill="#B8322C" {...S} strokeWidth={4} /><path d="M-9 -32 v-34 M0 -32 v-40 M9 -32 v-34" stroke="#7A2018" strokeWidth={3.5} /></g></g>
      ) : undefined} />
      {v.includes("ao") && <HoAo b={b} vom={v.includes("vom")} />}
      {v.includes("dao") && <g><NguoiDao x={560} y={1190} s={230} ao="#5D7C8F" /><NguoiDao x={250} y={1250} s={280} ao="#7A5A8A" binh /><NguoiDao x={860} y={1330} s={330} ao="#8E6A4A" /><NguoiDao x={420} y={1080} s={150} ao="#8A4A40" /></g>}
      {v.includes("xe") && <XeMay x={250} y={1500} s={1.25} c="#7A2A2E" />}
      {v.includes("den") && <g><Quang x={880} y={1270} r={330} o={0.5} /><DenDauThuyTinh x={880} y={1384} s={1.05} /></g>}
      {v.includes("suong") && <g><Suong y={960} o={0.35} /><Suong y={1040} k={1} o={0.3} /></g>}
      {b === "dem" && !v.includes("den") && <Toi o={0.18} />}
    </g>
  );
};

/* ---------- HUYỆT MỚI, ĐÊM CẢI TÁNG ---------- */
const DEN4: [number, number, number][] = [[196, 1440, 0.95], [884, 1440, 0.95], [80, 1690, 1.35], [1000, 1690, 1.35]];
/** Tiểu sành mới (quách đất nung có nắp), tâm đáy (0,0) */
const Tieu: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}><rect x={-130} y={-84} width={260} height={84} rx={8} fill="#B0643E" /><path d="M-144 -84 Q0 -134 144 -84Z" fill="#C47A50" /><path d="M-90 -48 q20 -20 40 0 t40 0 t40 0 t40 0" stroke="#7E4226" strokeWidth={5} fill="none" /></g>
);
/** ĐÊM CẢI TÁNG ở bờ ruộng: huyệt giữa khung (miệng y 1470–1640), bốn đèn dầu thủy tinh bốn góc, gốc gạo và cụ trên bờ phía đông.
 *  ban = Bân quỳ sau huyệt vẽ sẵn (guong / hu / khong = nâng gương, nâng hũ, tay không) · cuMo (xa, mặt khuất) · cu (rõ dần) · cuRo (rõ) ·
 *  tieu = tiểu sành trong huyệt · rong = mẹ ngồi chõng đi tất len, thợ, đông người · bia = nền bìa */
export const Huyet: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const hien = v.includes("cu") ? interpolate(f, [8, 70], [0.12, 1], kep) : 1;
  const giu = v.includes("guong") ? <g><GuongDong x={100} y={270} s={0.5} /><HaiTayOm y={276} r={42} /></g> : v.includes("hu") ? <g><HuSanh x={100} y={312} s={0.56} /><HaiTayOm y={278} r={42} /></g> : null;
  // bìa: kéo cả cảnh lên để mặt Bân và cái gương nằm trên dòng tên
  return (
    <g transform={v.includes("bia") ? "translate(0 -300)" : undefined}>
      <rect x={-120} y={1900} width={1320} height={500} fill="#2A2024" />
      <NenDong b="dem" con={(v.includes("cuMo") || v.includes("cu") || v.includes("cuRo")) && <g><Quang x={612} y={870} r={260} c="#D6E0F4" o={0.42 * hien} /><CuTo x={612} y={1000} s={v.includes("bia") ? 1.15 : 1.08} mo={v.includes("cuMo") ? 0.72 : hien} khuat={v.includes("cuMo")} dang={v.includes("gat") ? "gat" : v.includes("nhu") ? "nhinP" : ""} /></g>} />
      <Suong y={1010} o={0.22} /><Suong y={1080} k={1} o={0.18} />
      <path d="M-120 1240 Q540 1150 1200 1240 V2040 H-120Z" fill="#4A3E3A" opacity={0.9} />
      {v.includes("rong") && (
        <g transform="translate(-16 -92)">
          <g {...S}><rect x={30} y={1196} width={330} height={26} rx={6} fill="#B99A5A" /><path d="M56 1222 v90 M334 1222 v90" strokeWidth={13} /></g>
          <Ng look={{ ...ME, robe: undefined, sash: "#A6583E" }} x={196} y={1238} size={380} p="sit" e="sad" />
          <TatLen x={186} y={1322} s={0.8} />
          <g transform="translate(16 92)">
          <Ng look={{ hair: "short", hairColor: "#1F1A24", shirt: "#5D6B7A", pants: "#3B3540", skin: "#D9A87E" }} x={450} y={1440} size={400} p="bow" back />
          <Ng look={{ hair: "short", hairColor: "#6A6468", shirt: "#7A6248", pants: "#3B3540", skin: "#D9A87E" }} x={630} y={1440} size={400} p="hold" back flip /></g>
        </g>
      )}
      {v.includes("nhu") && <Ng look={NHU} x={742} y={1452} size={450} p="hug" e="cry" flip />}
      <path d="M-40 1470 Q60 1340 190 1400 Q240 1430 230 1490Z" fill="#5E4A40" {...S} /><path d="M1120 1470 Q1000 1340 890 1400 Q850 1430 850 1490Z" fill="#5E4A40" {...S} />
      {v.includes("ban") && <Ng look={v.includes("noi") ? BAN_NOI : BAN} x={v.includes("bia") ? 330 : 380} y={1520} size={600} p="kneel" e="sad" con={giu} />}
      <path d="M210 1474 H870 L990 1650 H90Z" fill="#17101A" {...S} />
      <path d="M210 1474 H870 L888 1500 H192Z" fill="#6A5244" />
      {v.includes("tieu") && <Tieu x={540} y={1624} s={1.1} />}
      {v.includes("dat") && <g><GuongDong x={330} y={1590} s={0.62} det={0.62} />{v.includes("dat2") && <HuSanh x={760} y={1626} s={0.62} />}</g>}
      {DEN4.map(([x, y, s], i) => <g key={i}><Quang x={x} y={y - 110 * s} r={250 * s} o={0.5} /><DenDauThuyTinh x={x} y={y} s={s} f={f + i * 9} /></g>)}
      <Suong y={1300} k={2} o={0.1} />
    </g>
  );
};

/** GÓC THẤP SÁT GỐC GẠO: gốc cháy to bên trái (x≈270, chân y 1560), đồng trải ra sau. sang/chieu/dem/xam; vang = bờ trống, sương, chỗ cụ vừa ngồi còn quầng */
export const Goc: React.FC<{ v: string[] }> = ({ v }) => {
  const b = buoiCua(v), m = MAU[b];
  return (
    <g>
      <NenDong b={b} goc={false} />
      <path d="M-120 1500 Q300 1400 700 1470 T1200 1500 V2040 H-120Z" fill={m.bo} {...S} />
      {Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${i * 60 - 20} ${1492 - ((i * 7) % 5) * 9} q-8 -40 -20 -54 M${i * 60 - 20} ${1492 - ((i * 7) % 5) * 9} q8 -34 20 -48`} stroke={LN} strokeWidth={4} fill="none" opacity={0.45} />)}
      {v.includes("vang") && <Quang x={690} y={1380} r={300} c="#D6E0F4" o={0.3} />}
      <GocGao x={290} y={1590} s={2.35} mau={b === "dem" ? "#1A161E" : "#2C2528"} />
      {(b === "dem" || v.includes("suong")) && <g><Suong y={1440} o={0.24} /><Suong y={1540} k={1} o={0.2} /></g>}
    </g>
  );
};

/** TỪ DƯỚI HỐ NHÌN LÊN, đêm: miệng hố y≈900, trên miệng là trời sao, cái đèn dầu trên bờ; dưới đáy là vòm gạch và ba món. Người trên miệng hố y≈905 cỡ 430, người dưới hố y≈1700 */
export const Ho: React.FC<{ v: string[] }> = ({ v }) => (
  <g>
    <rect x={-120} y={-120} width={W + 240} height={1100} fill="#1A2446" /><Quang x={840} y={280} r={280} c="#E6DDB8" o={0.35} /><circle cx={840} cy={280} r={66} fill="#EADFB6" />
    {[[140, 220], [330, 130], [520, 300], [660, 160], [240, 420]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.6} fill="#fff" opacity={0.75} />)}
    <g transform="translate(900 910) scale(.5)"><GocGao x={0} y={0} mau="#141020" /></g>
    <path d="M-120 900 Q200 872 540 896 T1200 890 V2040 H-120Z" fill="#5E4636" {...S} />
    <path d="M-120 1010 Q300 980 700 1012 T1200 1000 V1180 Q700 1210 300 1170 T-120 1190Z" fill="#4E3A2E" />
    <path d="M-120 1330 Q340 1290 760 1340 T1200 1320 V2040 H-120Z" fill="#3E2D26" />
    {[[120, 1080], [420, 1120], [760, 1070], [980, 1150], [260, 1290], [640, 1260], [900, 1300]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={16 + (i % 3) * 8} ry={10} fill="#7A5E48" stroke={LN} strokeWidth={3} />)}
    {[[60, 900, 60], [470, 896, 90], [700, 900, 70]].map(([x, y, l], i) => <path key={i} d={`M${x} ${y} q14 ${l * 0.5} -4 ${l} M${x + 14} ${y} q-8 ${l * 0.4} 10 ${l * 0.7}`} stroke="#8E7458" strokeWidth={4} fill="none" />)}
    <path d="M560 1640 Q590 1400 790 1390 Q990 1400 1030 1640Z" fill="#120C10" {...S} />
    {Array.from({ length: 11 }).map((_, i) => { const a = Math.PI - (i / 10) * Math.PI; return <rect key={i} x={-32} y={-24} width={64} height={48} rx={5} fill={i % 3 === 1 ? "#9A5A42" : "#B0694C"} stroke={LN} strokeWidth={4.5} transform={`translate(${795 + Math.cos(a) * 236} ${1640 - Math.sin(a) * 250}) rotate(${90 - (a * 180) / Math.PI})`} />; })}
    {!v.includes("het") && <g><HuSanh x={870} y={1636} s={0.8} /><GuongDong x={745} y={1580} s={0.68} r={-14} /><VongDong x={660} y={1614} s={0.5} det={0.7} /></g>}
    <Quang x={v.includes("denXa") ? 200 : 520} y={840} r={420} o={0.45} />
    {!v.includes("cam") && <DenDauThuyTinh x={v.includes("denXa") ? 200 : 520} y={898} s={0.95} />}
    <Quang x={790} y={1520} r={330} o={0.22} />
  </g>
);

/** ĐƯỜNG LÀNG RA CHỢ, trên đê: đường đất chạy vào xa, ruộng hai bên, lũy tre. chieu / sang */
export const Duong: React.FC<{ v: string[] }> = ({ v }) => {
  const b = buoiCua(v), m = MAU[b];
  const f = useCurrentFrame();
  const kx = interpolate(f, [0, 170], [0, 46]);
  return (
    <g>
      <NenDong b={b} goc={false} />
      <path d="M470 1030 H600 L1010 2040 H60Z" fill={v.includes("xeKhach") ? "#A99A84" : "#C2A070"} {...S} />
      {[1120, 1240, 1400, 1600].map((y, i) => <path key={y} d={`M${535 - i * 6} ${y} q${8} ${30 + i * 8} 0 ${50 + i * 14}`} stroke="#9A7C52" strokeWidth={6 + i * 2} fill="none" />)}
      {[90, 960].map((x, i) => <g key={x}>{[-40, -14, 14, 42].map((k) => <path key={k} d={`M${x + k * 0.4} 1130 Q${x + k} ${880} ${x + k * 2.2 + Math.sin(f / 30 + i) * 8} ${640 + Math.abs(k) * 2}`} stroke={m.xa} strokeWidth={15} fill="none" strokeLinecap="round" />)}{[-70, -30, 20, 66].map((k) => <ellipse key={k} cx={x + k} cy={690 + Math.abs(k)} rx={64} ry={26} fill={m.bo} stroke={LN} strokeWidth={3} transform={`rotate(${k * 0.4} ${x + k} 690)`} />)}</g>)}
      {v.includes("xeKhach") && (
        <g transform={`translate(${470 - kx} ${1330 + kx * 0.5}) rotate(${Math.sin(f / 4) * 0.4})`} {...S}>
          <ellipse cx={20} cy={222} rx={400} ry={26} fill="#000" stroke="none" opacity={0.25} />
          <rect x={-350} y={-260} width={740} height={430} rx={36} fill="#D9CDB0" />
          <path d="M-350 -20 H390 V134 Q390 170 354 170 H-314 Q-350 170 -350 134Z" fill="#3E6E8E" />
          <path d="M-330 -300 h640 M-300 -300 v40 M-100 -300 v40 M100 -300 v40 M290 -300 v40" strokeWidth={9} /><rect x={-260} y={-370} width={170} height={68} rx={14} fill="#A8743E" /><path d="M-60 -302 q20 -80 90 -80 q74 0 84 80Z" fill="#D8C79A" /><rect x={150} y={-356} width={110} height={54} rx={8} fill="#7A8A5E" />
          {[-320, -190, -60, 70].map((x) => <rect key={x} x={x} y={-222} width={112} height={132} rx={10} fill="#B9D4DC" />)}
          <rect x={210} y={-222} width={150} height={330} rx={10} fill="#C4DCE2" />
          <Chu x={-70} y={96} s={64} c="#F6EFD8">XE KHÁCH</Chu>
          {[-210, 240].map((x) => <g key={x}><circle cx={x} cy={176} r={64} fill="#24222A" /><circle cx={x} cy={176} r={26} fill="#B9B6B0" /></g>)}
          <svg x={-60} y={-222} width={112} height={132} viewBox="0 0 112 132"><g transform="translate(56 236)"><Ng look={ME} x={0} y={0} size={260} e="sad" /></g></svg>
          <rect x={-60} y={-222} width={112} height={132} rx={10} fill="none" />
        </g>
      )}
    </g>
  );
};

/** BỜ AO NGÀY NAY: ao cá nước xanh phía trước (mặt nước y 1200–1560), mộ xây gạch có bia bên gốc gạo trên bờ, lúa, sen. Người đứng bờ ao gần y≈1700; người thắp hương trước mộ vẽ sẵn (conTrai) */
export const Ao: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenDong b={v.includes("chieu") ? "chieu" : "ngay"} con={
        <g>
          <g {...S}><rect x={420} y={906} width={300} height={104} fill="#B5654A" /><path d="M420 940 h300 M420 974 h300 M480 906 v34 M560 906 v34 M640 906 v34 M520 940 v34 M600 940 v34 M680 940 v34" stroke="#8E4632" strokeWidth={3.5} /><path d="M396 906 L440 860 H700 L744 906Z" fill="#8E3024" /><rect x={516} y={756} width={108} height={112} rx={10} fill="#D8D0BE" /></g>
          {[-22, 0, 22].map((k) => <path key={k} d={`M${570 + k} 784 v60`} stroke="#9A907C" strokeWidth={4.5} strokeDasharray="8 7" />)}
          <g transform="translate(570 906)"><path d="M-24 0 q-4 -32 24 -32 q28 0 24 32Z" fill="#E3B23C" {...S} strokeWidth={4} /><path d="M-9 -32 v-34 M0 -32 v-40 M9 -32 v-34" stroke="#7A2018" strokeWidth={3.5} />{[0, 1].map((k) => <path key={k} d={`M${k * 8 - 4} -70 q${10 * Math.sin(f / 16 + k)} -36 ${6 * Math.cos(f / 20 + k)} -84`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.55} />)}</g>
        </g>} />
      {v.includes("conTrai") && <Ng look={{ hair: "short", hairColor: "#1F1A24", shirt: "#E4E8EC", pants: "#33405A", skin: "#E8C3A0", collar: "soMi" }} x={330} y={1120} size={330} p="bow" back />}
      <path d="M-120 1200 Q300 1130 640 1168 T1200 1150 V1560 Q700 1650 -120 1570Z" fill="#5E9AA8" {...S} />
      <path d="M-120 1206 Q300 1138 640 1176 T1200 1158" stroke="#CFE6EA" strokeWidth={6} fill="none" opacity={0.8} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${(i * 173) % 950} ${1250 + i * 38} q34 -10 68 0 q34 10 68 0`} stroke="#CFE6EA" strokeWidth={5} fill="none" opacity={0.7} transform={`translate(${Math.sin(f / 26 + i) * 14} 0)`} />)}
      {[[150, 1330, 1], [330, 1460, 1.3], [90, 1500, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={54} ry={20} fill="#6E9A54" stroke={LN} strokeWidth={4} /><path d="M0 0 L40 -10" stroke={LN} strokeWidth={3} /></g>)}
      <g transform="translate(236 1400)" {...S} strokeWidth={4}><path d="M0 0 v-60" strokeWidth={6} /><path d="M-26 -60 Q-22 -100 0 -106 Q22 -100 26 -60 Q0 -44 -26 -60Z" fill="#E88AA0" /></g>
      {(() => { const t = (f % 90) / 90; return <ellipse cx={690} cy={1420} rx={120 * t} ry={34 * t} fill="none" stroke="#E4F2F6" strokeWidth={5} opacity={1 - t} />; })()}
      <path d="M-120 1566 Q500 1640 1200 1556 V2040 H-120Z" fill="#8E7A52" {...S} />
      {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${i * 66 - 10} ${1590 + ((i * 5) % 4) * 6} q-8 -34 -18 -44 M${i * 66 - 10} ${1590 + ((i * 5) % 4) * 6} q8 -30 18 -40`} stroke="#4E6A34" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    </g>
  );
};
