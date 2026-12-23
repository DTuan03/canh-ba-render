import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { clamp, FONT, Quang, useHas, useUid } from "../SceneryVotVong";
import { Chieu, KhanPhu, Khoi, LN, Nen, Ng, Song } from "./HauHoNguoi";

/* TRONG ĐỀN BẾN SÔNG. Hai góc:
 * Dien = máy đặt cạnh ban thờ nhìn ra cửa (đúng góc cái điện thoại quay canh hầu): thanh đồng quay mặt vào ban nên hướng về ống kính, người dự ngồi sau, cửa mở ra sông.
 *        Cùng một khung này được thu vào màn hình điện thoại, máy tính (Phim) → "hai phim là một".
 * Ban  = nhìn từ chiếu dưới lên ban Mẫu Thoải, thấy chân máy quay. */

const KieuNen = (has: (k: string) => boolean) => (has("tat") ? "tat" : has("dung") ? "dung" : has("daTat") ? "daTat" : "thuong") as "tat" | "dung" | "daTat" | "thuong";
/** ánh nước hắt lên chiếu, tường */
const AnhNuoc: React.FC<{ y0: number; y1: number; k?: number }> = ({ y0, y1, k = 1 }) => {
  const f = useCurrentFrame();
  return <g style={{ mixBlendMode: "screen" }} opacity={k}>{Array.from({ length: 22 }).map((_, i) => { const t = i / 21, y = y0 + (y1 - y0) * t, a = Math.sin(f / 13 + i * 1.3) * 34, x = ((i * 313) % 1100) - 60; return <path key={i} d={`M${x + a} ${y} q70 ${-18 + Math.sin(f / 9 + i) * 12} 140 0 t150 0 t130 0`} stroke="#8FE0E8" strokeWidth={5 + t * 6} fill="none" strokeLinecap="round" opacity={0.42} />; })}</g>;
};

export const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = `hauHo-${useUid()}-`;
  const ngay = has("sang"), phim = has("phim"), cuoi = has("cuoi");
  const t = ngay ? ["#E8D6B0", "#C8AC7E"] : ["#7A4E34", "#3E2620"];
  const ba = has("ba") || has("me");
  const moBa = has("baMo") ? interpolate(f, [18, 46], [1, 0], clamp) : 1; // bà tan khỏi khung: mắt Hoài → mắt Thu
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={t[1]} /><stop offset="100%" stopColor={t[0]} /></linearGradient></defs>
      <rect width={W} height={860} fill={`url(#${id})`} />
      {/* cửa bức bàn mở ra sông */}
      <Song gio={ngay ? "suong" : "dem"} x={300} w={480} y0={250} yH={560} yD={810} />
      <path d="M300 760 H780 V812 H300Z" fill={ngay ? "#C89A78" : "#4A3A34"} stroke={LN} strokeWidth={5} />{[360, 460, 560, 660, 740].map((x) => <path key={x} d={`M${x} 762 l${(x - 540) * 0.16} 48`} stroke={LN} strokeWidth={3} opacity={0.5} />)}
      <path d="M300 812 V250 H780 V812" fill="none" stroke={LN} strokeWidth={34} /><path d="M300 812 V250 H780 V812" fill="none" stroke="#8A3E22" strokeWidth={22} />
      {[[60, 1], [796, 1]].map(([x], i) => <g key={x}>{[0, 1].map((k) => <g key={k}><rect x={x + k * 112 + (i ? 0 : 0)} y={256} width={106} height={552} fill={ngay ? "#A8522E" : "#74341E"} stroke={LN} strokeWidth={5} /><rect x={x + k * 112 + 16} y={280} width={74} height={210} fill={ngay ? "#8A3E22" : "#582414"} stroke={LN} strokeWidth={4} />{[0, 1, 2, 3].map((j) => <path key={j} d={`M${x + k * 112 + 28 + j * 17} 284 V486`} stroke="#C88A4A" strokeWidth={5} />)}<rect x={x + k * 112 + 16} y={520} width={74} height={256} fill={ngay ? "#8A3E22" : "#582414"} stroke={LN} strokeWidth={4} /><path d={`M${x + k * 112 + 53} 560 q30 40 0 84 q-30 -44 0 -84 M${x + k * 112 + 53} 660 v80`} stroke="#C88A4A" strokeWidth={5} fill="none" /></g>)}</g>)}
      {/* hoành phi, cửa võng, đèn lồng */}
      <rect x={-20} y={0} width={W + 40} height={72} fill="#5A2A1A" stroke={LN} strokeWidth={6} /><path d="M250 92 H830 L804 208 H276Z" fill="#8E1F1A" stroke={LN} strokeWidth={6} /><path d="M270 106 H810 L790 194 H290Z" fill="none" stroke="#E9B949" strokeWidth={5} /><text x={540} y={172} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#F3CB62" textLength={420} lengthAdjust="spacingAndGlyphs">THOẢI CUNG</text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${-10 + i * 140} 72 q35 46 70 18 q35 28 70 -18Z`} fill="#D8A23C" stroke={LN} strokeWidth={4} opacity={i > 1 && i < 6 ? 0 : 1} />)}
      {[36, 1044].map((x, i) => <g key={x}><path d={`M${x} 72 V${182}`} stroke={LN} strokeWidth={5} /><g transform={`translate(${x} 262) rotate(${Math.sin(f / 30 + i) * 3})`}><path d="M-46 -60 Q-74 0 -46 60 H46 Q74 0 46 -60Z" fill={ngay ? "#C8D8DC" : "#F4EBD0"} stroke={LN} strokeWidth={5} /><path d="M-18 -60 Q-30 0 -18 60 M18 -60 Q30 0 18 60" stroke="#A8BCC4" strokeWidth={4} fill="none" /><rect x={-34} y={-72} width={68} height={14} fill="#8E1F1A" stroke={LN} strokeWidth={4} /><rect x={-34} y={58} width={68} height={14} fill="#8E1F1A" stroke={LN} strokeWidth={4} /><path d="M0 72 v50 M-10 72 v42 M10 72 v42" stroke="#E9B949" strokeWidth={5} /></g>{!ngay && <Quang x={x} y={262} r={300} k={0.8} />}</g>)}
      {/* cột */}
      {[-30, 1010].map((x) => <g key={x}><rect x={x} y={360} width={100} height={700} fill={ngay ? "#A84A2A" : "#7A2E1E"} stroke={LN} strokeWidth={6} /><rect x={x + 26} y={430} width={48} height={420} fill="#8E1F1A" stroke="#E9B949" strokeWidth={5} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x + 50} ${470 + i * 78} m-12 0 q12 -22 24 0 t-24 24`} stroke="#F3CB62" strokeWidth={5} fill="none" />)}<path d={`M${x - 10} 1060 h120 v26 h-120Z`} fill="#8C8A86" stroke={LN} strokeWidth={5} /></g>)}
      {/* nền gạch, chiếu */}
      <path d={`M-20 812 H1100 V${H + 20} H-20Z`} fill={ngay ? "#C08A66" : "#6A4032"} stroke={LN} strokeWidth={5} />{[860, 930, 1030, 1170, 1350, 1580].map((y) => <path key={y} d={`M0 ${y} H${W}`} stroke={LN} strokeWidth={3} opacity={0.3} />)}{Array.from({ length: 13 }).map((_, k) => <path key={k} d={`M${540 + (k - 6) * 96} 812 L${540 + (k - 6) * 280} ${H}`} stroke={LN} strokeWidth={3} opacity={0.3} />)}
      {!has("trong") && <Chieu g={[[176, 1150], [1010, 1150], [1130, 1640], [30, 1640]]} n={22} m={ngay ? "#EBD79E" : "#D8BC7E"} v="#3E7E94" />}
      {has("nuoc") && <AnhNuoc y0={860} y1={1640} />}
      {/* người dự hàng sau */}
      {phim && <g>{[["k6", 450, 0], ["k2", 570, 1], ["k1", 700, 2], ["k5", 820, 3], ["k4", 940, 4]].map(([w, x, i]) => <Ng key={w} who={w as string} x={x as number} y={970 + ((i as number) % 2) * 14} size={380} p="kneel" seed={(i as number) * 3} e={i === 1 ? "happy" : "neutral"} />)}<rect y={600} width={W} height={400} fill="#1A0E14" opacity={0.26} /></g>}
      {/* manh chiếu hàng đầu, bên trái: chỗ của bà cụ */}
      {(phim || cuoi || ba || has("chieu")) && <g>{has("chieu") && <Quang x={262} y={1060} r={300} k={0.7} c="#FFD890" />}<Chieu g={[[128, 1010], [396, 1010], [420, 1116], [92, 1116]]} n={9} m="#F0DCA2" v="#C0321E" /></g>}
      {phim && <g><Ng who="k3" x={700} y={1064} size={440} p="kneel" seed={9} /><Ng who="k5" x={866} y={1070} size={450} p="kneel" seed={12} flip /></g>}
      {ba && <g opacity={moBa}><ellipse cx={258} cy={1096} rx={100} ry={18} fill="#1A0E14" opacity={0.35} /><Ng who="meNgoi" x={258} y={1108} size={560} p="kneel" e={has("sad") ? "sad" : "neutral"} seed={2} /></g>}
      {cuoi && <Ng who="hoai" x={476} y={1092} size={500} p="kneel" e="sad" seed={4} />}
      {(phim || cuoi) && <Ng who="cungVan" x={948} y={1286} size={540} p="kneel" flip seed={7} />}
      {/* thanh đồng */}
      {(has("phu")) && <KhanPhu x={620} y={1540} s={0.98} />}
      {has("so") && <Ng who="lamSo" x={620} y={1590} size={980} p="kneel" e={has("sad") ? "cry" : "neutral"} seed={5} talk={has("noi")} />}
      {phim && <g><Ng who="dang1" x={236} y={1640} size={600} p="kneel" seed={6} /><Ng who="dang2" x={972} y={1640} size={590} p="kneel" seed={8} flip /></g>}
      {cuoi && <g><Ng who="baMen" x={222} y={1650} size={620} p="kneel" seed={6} e="neutral" /><Ng who="toi" x={972} y={1650} size={600} p="kneel" seed={8} e="neutral" flip /></g>}
      {/* mép ban thờ sát ống kính: khăn phủ, bát hương, nến hai bên, hoa, quả */}
      <path d={`M-20 1716 H1100 V${H + 20} H-20Z`} fill={ngay ? "#E8EEF0" : "#C8D6DC"} stroke={LN} strokeWidth={6} /><path d="M-20 1760 q34 -26 68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0" stroke="#5E97B4" strokeWidth={9} fill="none" /><path d={`M-20 1800 H1100`} stroke="#8FB6CC" strokeWidth={6} />{!ngay && <rect y={1716} width={W} height={210} fill="#1A1018" opacity={0.2} />}
      {!has("khongDo") && <g><g transform="translate(540 1740)"><path d="M-78 -6 Q-96 -78 -60 -92 H60 Q96 -78 78 -6 Q0 22 -78 -6Z" fill="#F4F6F6" stroke={LN} strokeWidth={6} /><path d="M-76 -42 Q0 -14 76 -42" stroke="#3A7AA8" strokeWidth={9} fill="none" /><ellipse cy={-92} rx={60} ry={13} fill="#8A7A6A" stroke={LN} strokeWidth={5} />{[-22, 0, 22].map((a) => <g key={a}><path d={`M${a * 0.6} -94 L${a * 1.3} -196`} stroke="#B8322C" strokeWidth={6} /><circle cx={a * 1.3} cy={-200} r={6} fill="#FF9A40" /></g>)}</g>
        <g transform="translate(300 1744)"><ellipse cy={-8} rx={96} ry={22} fill="#F4F6F6" stroke={LN} strokeWidth={5} />{[[-46, -40, "#F0902A"], [0, -44, "#E8C030"], [46, -40, "#D8482A"], [-24, -84, "#E8C030"], [24, -84, "#F0902A"]].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={32} fill={c as string} stroke={LN} strokeWidth={5} />)}</g>
        <g transform="translate(790 1744)"><path d="M-36 0 Q-50 -56 -20 -88 V-108 H20 V-88 Q50 -56 36 0Z" fill="#3A7AA8" stroke={LN} strokeWidth={5} />{[[-58, -170], [0, -196], [58, -166], [-26, -130], [32, -128]].map(([a, b], i) => <g key={i}><path d={`M0 -106 L${a} ${b}`} stroke="#4E8A3E" strokeWidth={6} /><g transform={`translate(${a} ${b})`}>{[0, 60, 120, 180, 240, 300].map((k) => <ellipse key={k} cy={-17} rx={12} ry={19} fill="#FFFFFF" stroke={LN} strokeWidth={2.5} transform={`rotate(${k})`} />)}<circle r={9} fill="#F0C030" /></g></g>)}</g></g>}
      <Khoi x={540} y={1540} cao={1000} mo={ngay ? 0.2 : 0.34} />
      <Nen x={92} y={1760} s={1.2} kieu={KieuNen(has)} /><Nen x={994} y={1760} s={1.2} />
      {!ngay && <rect width={W} height={H} fill="#1A0A08" opacity={0.07} />}
    </g>
  );
};

/** khung phim quay bằng điện thoại: cùng cảnh Dien, thêm thanh tên sớ, thanh thời gian. vb = vùng cắt */
export const Phim: React.FC<{ v?: string; ten?: string; gio?: string }> = ({ v = "", ten, gio = "21:47" }) => (
  <g>
    <Dien variant={`phim phu ${v}`} />
    {ten && <g><rect width={W} height={156} fill="#0E1420" opacity={0.97} /><text x={180} y={66} fontFamily={FONT} fontWeight={700} fontSize={38} fill="#9FC4D8">Hầu Mẫu Thoải · cầu cho</text><text x={180} y={126} fontFamily={FONT} fontWeight={900} fontSize={54} fill="#FFFFFF">{ten}</text></g>}
    <rect y={1800} width={W} height={120} fill="#0E1420" opacity={0.8} /><path d="M50 1840 L50 1884 L86 1862Z" fill="#FFFFFF" /><rect x={120} y={1856} width={760} height={12} rx={6} fill="#5A6678" /><rect x={120} y={1856} width={330} height={12} rx={6} fill="#4EC0E0" /><circle cx={450} cy={1862} r={16} fill="#FFFFFF" /><text x={912} y={1876} fontFamily={FONT} fontWeight={700} fontSize={40} fill="#FFFFFF">{gio}</text>
  </g>
);

export const Ban: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = `hauHo-${useUid()}-`;
  const ngay = has("sang");
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={ngay ? "#A8C4C4" : "#1E3A46"} /><stop offset="100%" stopColor={ngay ? "#DCE6DC" : "#4A6A70"} /></linearGradient></defs>
      <rect width={W} height={1180} fill={`url(#${id})`} />
      {/* sóng nước vẽ tường, mây bạc */}
      {[0, 1, 2, 3, 4, 5].map((r) => <path key={r} d={`M-40 ${180 + r * 130} ${Array.from({ length: 10 }).map(() => "q60 -56 120 0").join(" ")}`} stroke={ngay ? "#7FA8AC" : "#5E8E98"} strokeWidth={6} fill="none" opacity={0.6} />)}
      {/* khám thờ, rèm: tượng khuất trong bóng, không rõ mặt */}
      <path d="M180 1010 V300 Q200 170 360 150 Q540 60 720 150 Q880 170 900 300 V1010Z" fill="#9E2A20" stroke={LN} strokeWidth={8} /><path d="M236 1010 V330 Q256 230 380 214 Q540 130 700 214 Q824 230 844 330 V1010Z" fill={ngay ? "#2E4A58" : "#122430"} stroke="#E9B949" strokeWidth={9} />
      {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={216 + i * 81} cy={i % 2 ? 176 - (4 - Math.abs(4 - i)) * 12 : 196 - (4 - Math.abs(4 - i)) * 18} r={17} fill="#F0C868" stroke={LN} strokeWidth={4} />)}
      <Quang x={540} y={560} r={380} k={0.6} c="#BFE8F4" />
      {/* sau rèm voan chỉ thấy bóng áo trắng, mũ vàng mờ: không vẽ mặt */}
      <g opacity={0.55}><path d="M330 1000 Q350 800 420 720 Q440 610 500 590 H580 Q640 610 660 720 Q730 800 750 1000Z" fill="#CFE2EC" /><circle cx={540} cy={530} r={72} fill="#CFE2EC" /><path d="M462 512 L450 420 L492 456 L516 392 L540 446 L564 392 L588 456 L630 420 L618 512 Q540 470 462 512Z" fill="#F0C868" /></g>
      <path d="M250 330 H830 V1000 H250Z" fill="#EAF3F7" opacity={0.42} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${262 + i * 46} 340 Q${272 + i * 46 + Math.sin(f / 40 + i) * 8} 660 ${262 + i * 46} 1000`} stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.34} />)}
      {[[-1, 250], [1, 830]].map(([k, x]) => <path key={x} d={`M${x} 240 Q${x - k * 160} 420 ${x - k * 60} 640 Q${x - k * 10} 700 ${x} 1000 L${x + k * -4} 1000Z`} fill="#E4EEF2" stroke={LN} strokeWidth={6} opacity={0.96} />)}
      <path d="M250 236 Q540 340 830 236 Q700 420 540 330 Q380 420 250 236Z" fill="#F4F8FA" stroke={LN} strokeWidth={6} />
      {/* câu đối, đèn */}
      {[40, 940].map((x) => <g key={x}><rect x={x} y={260} width={100} height={640} fill="#8E1F1A" stroke={LN} strokeWidth={6} /><rect x={x + 14} y={276} width={72} height={608} fill="none" stroke="#E9B949" strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${x + 50} ${330 + i * 94} m-16 0 q16 -30 32 0 t-32 32 M${x + 34} ${376 + i * 94} h32`} stroke="#F3CB62" strokeWidth={6} fill="none" />)}</g>)}
      {/* ban: hai cấp, đồ lễ */}
      <path d="M100 1000 H980 V1190 H100Z" fill="#8A3E22" stroke={LN} strokeWidth={7} /><path d="M80 976 H1000 V1022 H80Z" fill="#EEF4F6" stroke={LN} strokeWidth={6} /><path d="M80 1022 q46 40 92 0 t92 0 t92 0 t92 0 t92 0 t92 0 t92 0 t92 0 t92 0 t92 0" fill="#EEF4F6" stroke="#5E97B4" strokeWidth={6} />{[190, 420, 650, 880].map((x) => <path key={x} d={`M${x} 1080 q40 40 0 90 q-40 -50 0 -90`} fill="#E9B949" stroke={LN} strokeWidth={4} />)}
      <g transform="translate(540 976)"><path d="M-64 0 Q-80 -60 -50 -74 H50 Q80 -60 64 0Z" fill="#F4F6F6" stroke={LN} strokeWidth={6} /><path d="M-64 -32 Q0 -10 64 -32" stroke="#3A7AA8" strokeWidth={8} fill="none" />{[-16, 0, 16].map((a) => <g key={a}><path d={`M${a} -74 L${a * 1.6} -160`} stroke="#B8322C" strokeWidth={5} /><circle cx={a * 1.6} cy={-162} r={5} fill="#FF9A40" /></g>)}</g><Khoi x={540} y={800} cao={640} n={3} mo={0.24} />
      {[[280, "#F0902A"], [800, "#E8C030"]].map(([x, c]) => <g key={x as number} transform={`translate(${x} 972)`}><ellipse rx={74} ry={16} fill="#F4F6F6" stroke={LN} strokeWidth={5} />{[[-34, -28], [0, -32], [34, -28], [-17, -62], [17, -62], [0, -92]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={24} fill={i % 2 ? "#D8482A" : c as string} stroke={LN} strokeWidth={4} />)}</g>)}
      {!has("toiDen") && <g><Nen x={400} y={978} s={0.72} kieu={KieuNen(has)} /><Nen x={680} y={978} s={0.72} /></g>}
      {/* nền, chiếu hầu */}
      <path d={`M-20 1180 H1100 V${H + 20} H-20Z`} fill={ngay ? "#C08A66" : "#6A4436"} stroke={LN} strokeWidth={5} />{[1220, 1290, 1400, 1550, 1740].map((y) => <path key={y} d={`M0 ${y} H${W}`} stroke={LN} strokeWidth={3} opacity={0.3} />)}
      <Chieu g={[[170, 1230], [910, 1230], [1010, 1600], [70, 1600]]} n={20} m={ngay ? "#EBD79E" : "#D2B67A"} v="#3E7E94" />
      {has("nuoc") && <AnhNuoc y0={240} y1={1600} k={0.8} />}
      {/* chân máy quay đứng ghé cạnh ban, màn hình sáng */}
      {has("may") && <g transform="translate(190 1330)"><path d="M0 -330 L-86 40 M0 -330 L76 46 M0 -330 L6 70" stroke={LN} strokeWidth={20} strokeLinecap="round" /><path d="M0 -330 L-86 40 M0 -330 L76 46 M0 -330 L6 70" stroke="#4A5260" strokeWidth={11} strokeLinecap="round" /><path d="M-44 -140 H40" stroke={LN} strokeWidth={9} /><rect x={-13} y={-400} width={26} height={84} rx={6} fill="#6A7484" stroke={LN} strokeWidth={5} /><rect x={-54} y={-590} width={108} height={200} rx={16} fill="#1A1D28" stroke={LN} strokeWidth={7} /><circle cx={-26} cy={-556} r={13} fill="#5E86A8" stroke="#A8C8DC" strokeWidth={4} /><circle cx={6} cy={-556} r={13} fill="#5E86A8" stroke="#A8C8DC" strokeWidth={4} /><circle cx={34} cy={-556} r={7} fill={Math.floor(f / 15) % 2 ? "#FF3A2E" : "#5A1A18"} />{Math.floor(f / 15) % 2 === 0 ? null : <circle cx={34} cy={-556} r={26} fill="#FF3A2E" opacity={0.35} />}</g>}
      {has("phu") && <KhanPhu x={560} y={1520} s={0.86} />}
      {has("phim") && <g><Ng who="dang1" x={286} y={1560} size={560} p="kneel" seed={6} /><Ng who="dang2" x={852} y={1560} size={550} p="kneel" seed={8} flip /></g>}
      {/* manh chiếu hàng đầu (nhìn từ dưới lên: bên phải) + lưng người dự */}
      {(has("phim") || has("chieu")) && <Chieu g={[[690, 1640], [1000, 1640], [1040, 1780], [664, 1780]]} n={9} m="#F0DCA2" v="#C0321E" />}
      {has("phim") && <g><Ng who="k2" x={150} y={1930} size={620} back p="kneel" seed={3} /><Ng who="k1" x={420} y={1950} size={620} back p="kneel" seed={5} /></g>}
      {!ngay && <rect width={W} height={H} fill="#08141C" opacity={0.12} />}
    </g>
  );
};
