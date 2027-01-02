import React from "react";
import { useCurrentFrame } from "remotion";
import { Cloud, H, W } from "../Backgrounds";
import { BoDo, CanhDao, ChenNuoc, Chu, DAN, em, kep, LN, LONG, Ng, OngNgoi, PhaoHoa, Quang, S, Toi, ToiQuanh } from "./DiBienChung";

/** Phía BIỂN của tập "Tết này nhà tôi khóa cửa đi biển": hành lang khách sạn, phòng, cửa phòng, mặt tiền, sảnh, bãi biển, phòng khám, sân bay. */

/* ---------- HÀNH LANG (phối cảnh một điểm tụ, tụ ở 540,800) ---------- */
const X = (u: number, k: number) => 540 + 160 * u * k;
const Y = (v: number, k: number) => 800 + (v < 0 ? 240 : 210) * v * k;
const tuong = (u: number, k1: number, k2: number, v1: number, v2: number) => `M${X(u, k1)} ${Y(v1, k1)} L${X(u, k2)} ${Y(v1, k2)} L${X(u, k2)} ${Y(v2, k2)} L${X(u, k1)} ${Y(v2, k1)}Z`;
const CUA: [number, number][] = [[1.12, 1.32], [1.6, 1.92], [2.35, 2.85], [3.4, 4.2]];
const DEN = [1.45, 2.12, 3.1];
export const HanhLang: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), co = (k: string) => v.includes(k);
  const bia = co("bia"), xa = co("xa"), vua = co("vua"), gan = co("gan"), tatDan = co("tat"), batLai = co("bat");
  const doo = bia || xa || vua || gan || co("do");
  // tat: đèn tắt lần lượt từ gần ra xa trong ~1 giây; bat: khung đầu tối, nháy rồi sáng
  const sang = (i: number) => doo ? 0 : tatDan ? (f < 5 + (2 - i) * 8 ? 1 : 0) : batLai ? (f < 5 || (f > 8 && f < 11) ? 0 : 1) : 1;
  const toi = doo ? 1 : tatDan ? em(f, 5, 27) : batLai ? 1 - sang(0) : 0;
  const hien = xa ? em(f, 4, 34) : 1;
  const gio = bia ? 1 : vua ? em(f, 26, 66) : gan ? 1 : 0;
  const noi = bia ? Math.sin(kep((f - 16) / 22) * Math.PI) : gan ? Math.sin(kep((f - 28) / 24) * Math.PI) : 0;
  const z = bia ? 1.42 : vua ? 1.75 : gan ? 2.5 : 1, tx = bia ? 470 : gan ? 560 : 540, ty = bia ? 700 : vua ? 900 : gan ? 760 : 900;
  const nhay = 0.9 + 0.1 * Math.sin(f / 11);
  const phong = z === 1 ? undefined : `translate(540 ${ty}) scale(${z}) translate(${-tx} ${-ty})`;
  const bien = <g transform={bia ? "translate(84 -84)" : undefined}><rect x={446} y={604} width={188} height={56} rx={6} fill={toi > 0.3 ? "#F02A1A" : "#B8322C"} {...S} strokeWidth={4} /><Chu x={540} y={643} s={30} c="#FFF3E6" w={900}>LỐI THOÁT</Chu></g>;
  const boX = bia ? 490 : gan ? 640 : 540, boK = bia ? 1.36 : 1.22;
  return (
    <g>
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#2A1A1E" />
      <g transform={phong}>
        {/* trần, sàn thảm, hai tường */}
        <path d={`M${X(-1, 1)} ${Y(-1, 1)} L${X(-1, 6)} ${Y(-1, 6)} H${X(1, 6)} L${X(1, 1)} ${Y(-1, 1)}Z`} fill="#F1E6CF" />
        <path d={`M${X(-1, 1)} ${Y(1, 1)} L${X(-1, 6)} ${Y(1, 6)} H${X(1, 6)} L${X(1, 1)} ${Y(1, 1)}Z`} fill="#8E3440" />
        {[-1, 1].map((u) => <g key={u}><path d={tuong(u, 1, 6, -1, 1)} fill={u < 0 ? "#E3CDA6" : "#D9C197"} /><path d={tuong(u, 1, 6, 0.28, 1)} fill={u < 0 ? "#A06E4A" : "#93633F"} /><path d={tuong(u, 1, 6, 0.24, 0.3)} fill="#6E4128" /><path d={tuong(u, 1, 6, 0.92, 1)} fill="#5A3322" /></g>)}
        {/* thảm: viền vàng, hoa văn thoi chạy vào xa */}
        {[-0.82, 0.82].map((u) => <path key={u} d={`M${X(u - 0.03, 1)} ${Y(1, 1)} L${X(u - 0.03, 6)} ${Y(1, 6)} H${X(u + 0.03, 6)} L${X(u + 0.03, 1)} ${Y(1, 1)}Z`} fill="#D9A95A" />)}
        {[1.1, 1.35, 1.66, 2.05, 2.55, 3.2, 4.0].map((k, i) => { const k2 = k * 1.11, km = (k + k2) / 2; return [-0.4, 0.4].map((u) => <path key={`${i}${u}`} d={`M${X(u, k)} ${Y(1, k)} L${X(u + 0.17, km)} ${Y(1, km)} L${X(u, k2)} ${Y(1, k2)} L${X(u - 0.17, km)} ${Y(1, km)}Z`} fill="#B4525A" stroke="#D9A95A" strokeWidth={k * 1.4} />); })}
        {/* cửa phòng hai bên */}
        {[-1, 1].map((u) => CUA.map(([a, b], i) => { const m = (a + b) / 2, h = (b - a); return (
          <g key={`${u}${i}`} stroke={LN} strokeWidth={2 + a}>
            <path d={tuong(u, a - h * 0.12, b + h * 0.12, -0.52, 1)} fill="#5A3322" /><path d={tuong(u, a, b, -0.46, 1)} fill="#7A4630" />
            <path d={tuong(u, a + h * 0.18, b - h * 0.18, -0.34, 0.2)} fill="none" strokeWidth={1 + a * 0.7} opacity={0.6} /><path d={tuong(u, a + h * 0.18, b - h * 0.18, 0.36, 0.86)} fill="none" strokeWidth={1 + a * 0.7} opacity={0.6} />
            <circle cx={X(u, u < 0 ? b - h * 0.14 : b - h * 0.14)} cy={Y(0.28, b - h * 0.14)} r={3.2 * m} fill="#D9A95A" strokeWidth={1.5} />
            <path d={tuong(u, a + h * 0.36, b - h * 0.36, -0.28, -0.18)} fill="#E9C97A" strokeWidth={1.2} />
          </g>); }))}
        {/* đèn tường */}
        {[-1, 1].map((u) => DEN.map((k, i) => { const on = sang(i); return <g key={`d${u}${i}`}>{on > 0 && <Quang x={X(u, k)} y={Y(-0.42, k)} r={110 * k} c="#FFD892" o={0.7} />}<path d={tuong(u, k - 0.05 * k, k + 0.05 * k, -0.5, -0.3)} fill={on ? "#FFF2CC" : "#6A5A54"} stroke={LN} strokeWidth={k * 1.4} /></g>; }))}
        {[1.25, 1.75, 2.5, 3.6].map((k, i) => <ellipse key={k} cx={540} cy={Y(-1, k) + 2} rx={26 * k} ry={6 * k} fill={sang(Math.min(2, i)) ? "#FFFBE8" : "#8A7A72"} stroke={LN} strokeWidth={k} />)}
        {/* vách cuối: cửa thoát hiểm, hộp chữ thoát hiểm, bình chữa cháy */}
        <rect x={380} y={560} width={320} height={450} fill="#CDB68E" {...S} strokeWidth={4} />
        <rect x={452} y={690} width={176} height={320} fill="#6E7C80" {...S} strokeWidth={4} /><path d="M540 690 V1010" stroke={LN} strokeWidth={3} /><rect x={466} y={860} width={148} height={12} rx={5} fill="#C9CED0" {...S} strokeWidth={2.5} />
        <rect x={478} y={720} width={44} height={90} fill="#2A3640" {...S} strokeWidth={2.5} /><rect x={558} y={720} width={44} height={90} fill="#2A3640" {...S} strokeWidth={2.5} />
        <g {...S} strokeWidth={2.5}><rect x={652} y={930} width={22} height={52} rx={9} fill="#C8322A" /><path d="M663 930 v-10 h14" fill="none" /></g>
        {toi > 0 && <Quang x={540} y={630} r={330} c="#FF3A24" o={0.75} />}
        {bien}
      </g>
      {/* lớp tối đỏ khi mất điện (tối quanh, đỏ ở cuối hành lang) */}
      {toi > 0 && <g opacity={toi}><Toi o={0.42} c="#16060C" /><Quang x={540} y={gan ? 620 : bia ? 560 : vua ? 560 : 660} r={1000} c="#E0281C" o={0.5 * nhay} /><ToiQuanh x={540} y={gan ? 760 : 800} r={gan ? 1150 : bia ? 1000 : 960} c="#0A0208" o={0.93} giua={0} />
        {/* vệt đỏ hắt trên thảm */}
        {!gan && !bia && <path d={`M${X(-0.5, 1.2)} ${Y(1, 1.2)} L${X(-0.7, 4)} ${Y(1, 4)} H${X(0.7, 4)} L${X(0.5, 1.2)} ${Y(1, 1.2)}Z`} fill="#FF4A30" opacity={0.13 * nhay} />}</g>}
      {/* hộp đèn thoát hiểm là nguồn sáng: vẽ lại trên lớp tối */}
      {toi > 0 && <g transform={phong} opacity={toi}><Quang x={bia ? 624 : 540} y={bia ? 548 : 632} r={170} c="#FF5A3C" o={0.6 * nhay} />{bien}</g>}
      {/* bố: đứng dưới đèn thoát hiểm, tay chỉ sang trái (như ngày xưa chỉ ra ngõ) */}
      {bia && <><Quang x={480} y={760} r={430} c="#FF6A48" o={0.55} /><BoDo x={480} y={1130} size={690} gio={1} noi={noi} f={f} /></>}
      {xa && <g opacity={hien}><Quang x={540} y={900} r={260} c="#FF7A58" o={0.5} /><BoDo x={540} y={Y(1, boK) + 6} size={392} f={f} /></g>}
      {vua && <><Quang x={540} y={960} r={520} c="#FF7A58" o={0.5} /><BoDo x={560} y={1330} size={780} gio={gio} f={f} /></>}
      {gan && <><Quang x={600} y={900} r={760} c="#FF7A58" o={0.5} /><BoDo x={boX} y={2060} size={1560} gio={1} noi={noi} f={f} /></>}
      {(bia || xa || vua || gan) && <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#B01810" opacity={0.17} />}
      {bia && <g><ToiQuanh x={440} y={760} r={1000} c="#0A0208" o={0.72} giua={0} /><Ng look={{ ...LONG, shirt: "#1D4A52", hairColor: "#120C14" }} x={960} y={2030} size={1300} back /><path d="M838 880 Q800 960 806 1060" stroke="#FF5A3C" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} /></g>}
      {co("mo") && <g><path d="M-10 470 L210 560 L210 1560 L-10 1720Z" fill="#F2D9A0" {...S} /><path d="M210 560 L330 520 L330 1660 L210 1560Z" fill="#7A4630" {...S} /></g>}
    </g>
  );
};

/* ---------- PHÒNG KHÁCH SẠN (tầng ba; "bay" = tầng bảy, lật gương, tường xanh xám) ---------- */
const Bien: React.FC<{ x: number; y: number; w: number; h: number; dem?: boolean; f: number; phao?: boolean; cao?: boolean }> = ({ x, y, w, h, dem, f, phao, cao }) => {
  const id = `diBienCS${x}${y}${w}`; const t = y + h * (cao ? 0.62 : 0.5);
  return (
    <g><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={dem ? "#101838" : "#A8DDF0"} />
        {dem ? <>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={x + ((i * 97) % w)} cy={y + ((i * 53) % (h * 0.42))} r={3} fill="#F4EBCC" opacity={0.7} />)}{cao && <circle cx={x + w * 0.7} cy={y + h * 0.24} r={34} fill="#F2E8C4" />}</> : <circle cx={x + w * 0.75} cy={y + h * 0.2} r={40} fill="#FFF1B0" />}
        {phao && <><PhaoHoa x={x + w * 0.3} y={y + h * 0.24} r={130} c="#FF8A5C" f={f} t0={0} /><PhaoHoa x={x + w * 0.72} y={y + h * 0.34} r={110} c="#FFD85A" f={f} t0={22} /><PhaoHoa x={x + w * 0.5} y={y + h * 0.14} r={100} c="#7AE0F0" f={f} t0={46} /></>}
        <rect x={x} y={t} width={w} height={h} fill={dem ? "#0A2036" : "#35AFC6"} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x + ((i * 131) % w) - 30} ${t + 22 + i * 32} q26 -10 52 0 q26 10 52 0`} stroke={dem ? "#4A78A0" : "#DDF6FA"} strokeWidth={4} fill="none" opacity={0.7} transform={`translate(${Math.sin(f / 24 + i) * 12} 0)`} />)}
      </g></g>
  );
};
/** đầu bé Vừng nằm gối (nhắm mắt), chăn trùm: (x,y) = tâm đầu */
const VungNgu: React.FC<{ x: number; y: number; s?: number; sot?: boolean; f: number; noi?: boolean }> = ({ x, y, s = 1, sot, f, noi }) => {
  const m = noi ? Math.max(0, Math.sin(f / 5)) * 7 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3.5}>
      <path d="M-46 -20 Q-96 -30 -100 20 Q-96 48 -76 40 Q-70 10 -44 4Z" fill="#1F1A24" /><path d="M46 -20 Q96 -30 100 20 Q96 48 76 40 Q70 10 44 4Z" fill="#1F1A24" />
      <circle cx={-50} cy={-10} r={9} fill="#E0342C" /><circle cx={50} cy={-10} r={9} fill="#E0342C" />
      <circle r={54} fill={sot ? "#F7C6AE" : "#F3D7BE"} />
      <path d="M-54 2 Q-60 -58 0 -58 Q60 -58 54 2 Q38 -28 4 -32 L0 -44 L-4 -32 Q-38 -28 -54 2Z" fill="#1F1A24" />
      <circle cx={-29} cy={20} r={sot ? 15 : 10} fill={sot ? "#E8604A" : "#E9A3A0"} stroke="none" opacity={0.8} /><circle cx={29} cy={20} r={sot ? 15 : 10} fill={sot ? "#E8604A" : "#E9A3A0"} stroke="none" opacity={0.8} />
      <path d={sot ? "M-26 0 q8 5 16 1 M10 1 q8 4 16 -1 M-28 -12 l14 4 M28 -12 l-14 4" : "M-26 2 q8 6 16 0 M10 2 q8 6 16 0"} fill="none" strokeLinecap="round" />
      {m > 0.4 ? <ellipse cx={0} cy={28} rx={8} ry={3 + m * 0.7} fill="#7A2E3A" strokeWidth={2.5} /> : <path d={sot ? "M-8 29 q8 -5 16 0" : "M-7 26 q7 4 14 0"} fill="none" strokeWidth={3} strokeLinecap="round" />}
      {sot && <path d="M-42 -40 Q0 -58 42 -40 L38 -14 Q0 -28 -38 -14Z" fill="#EAF4F8" />}
      {sot && <path d={`M36 ${-4 + (f % 50) * 0.3} q-4 8 0 10 q4 -2 0 -10Z`} fill="#7FC4F0" strokeWidth={1.5} />}
    </g>
  );
};
export const Phong: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), co = (k: string) => v.includes(k);
  const dem = co("dem"), bay = co("bay"), phao = co("phao"), muc = co("day") ? 0.95 : co("nua") ? 0.48 : 0;
  const t = bay ? "#BFCBD2" : "#EBD9B6", t2 = bay ? "#A9B8C1" : "#DCC69C";
  return (
    <g>
      <g transform={bay ? "translate(1080 0) scale(-1 1)" : undefined}>
        <rect x={-100} width={W + 200} height={1360} y={-100} fill={t} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={i * 130 - 40} y={-100} width={46} height={1360} fill={t2} opacity={0.5} />)}
        <rect x={-100} y={1260} width={W + 200} height={800} fill={bay ? "#5C6E7E" : "#9C7350"} /><rect x={-100} y={1236} width={W + 200} height={26} fill="#6E4128" {...S} strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={-100} x2={W + 100} y1={1330 + i * i * 26 + i * 60} y2={1330 + i * i * 26 + i * 60} stroke={bay ? "#4E5F6E" : "#865F3E"} strokeWidth={5} />)}
        <ellipse cx={600} cy={1640} rx={430} ry={110} fill={bay ? "#8FA3B0" : "#C9A06E"} /><ellipse cx={600} cy={1640} rx={380} ry={90} fill="none" stroke="#F2E4C4" strokeWidth={5} opacity={0.6} />
        {/* cửa ra hành lang, bên trái */}
        <g {...S}><rect x={26} y={520} width={240} height={736} fill="#5A3322" /><rect x={46} y={542} width={200} height={714} fill="#8A5438" /><rect x={72} y={580} width={148} height={250} fill="none" stroke="#5A3322" strokeWidth={4} /><rect x={72} y={880} width={148} height={330} fill="none" stroke="#5A3322" strokeWidth={4} /><circle cx={146} cy={700} r={8} fill="#D9C08A" strokeWidth={3} /><rect x={210} y={884} width={18} height={58} rx={7} fill="#D9C08A" strokeWidth={3} /></g>
        {/* tranh, bàn nhỏ có chén nước, ấm siêu tốc */}
        <g {...S} strokeWidth={4}><rect x={318} y={560} width={220} height={160} fill="#F4EEDC" /><path d="M334 660 Q380 600 420 650 T522 640 V704 H334Z" fill="#6FB0C0" /><path d="M430 700 Q470 640 512 704Z" fill="#E3B27A" /></g>
        <g {...S} strokeWidth={4}><rect x={300} y={1010} width={270} height={22} rx={5} fill="#7A4630" /><path d="M326 1032 V1256 M544 1032 V1256" strokeWidth={15} stroke="#5A3322" /><path d="M326 1130 H544" strokeWidth={8} stroke="#5A3322" /></g>
        {muc > 0 || co("can") ? <ChenNuoc x={400} y={1010} s={0.78} muc={muc} f={f} /> : <ChenNuoc x={400} y={1010} s={0.78} muc={0.95} f={f} />}
        <g {...S} strokeWidth={3}><path d="M480 1010 L486 930 Q512 912 538 930 L544 1010Z" fill="#E8E8EA" /><path d="M544 940 q26 10 6 50" fill="none" strokeWidth={6} /><path d="M500 922 h24" strokeWidth={8} /></g>
        {/* vệt nước chảy từ chén xuống bàn, kéo ra cửa */}
        {co("vet") && <g opacity={0.9}><path d={`M400 1012 Q350 1006 312 1016 L306 1034 Q300 1120 302 1200 L292 1262`} stroke="#5FB4D0" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M296 1266 Q250 1290 200 1276 Q160 1268 150 1262" stroke="#5FB4D0" strokeWidth={16} fill="none" strokeLinecap="round" /><path d="M396 1010 Q350 1004 316 1014 M290 1272 Q250 1286 206 1274" stroke="#E4F6FB" strokeWidth={4} fill="none" strokeLinecap="round" /></g>}
        {/* cửa sổ nhìn ra biển, rèm */}
        <g><Bien x={640} y={400} w={400} h={470} dem={dem} f={f} phao={phao} cao={bay} /><rect x={640} y={400} width={400} height={470} fill="none" {...S} strokeWidth={8} /><path d="M840 400 V870" {...S} strokeWidth={6} />
          <path d="M590 370 H1100" {...S} strokeWidth={10} stroke="#6E4128" /><path d={`M600 376 H706 Q${694 + Math.sin(f / 26) * 8} 640 670 890 H596Z`} fill={bay ? "#5E7F9A" : "#C8694A"} {...S} strokeWidth={4} /><path d={`M1080 376 H984 Q${996 - Math.sin(f / 26) * 8} 640 1016 890 H1090Z`} fill={bay ? "#5E7F9A" : "#C8694A"} {...S} strokeWidth={4} /></g>
        {/* giường, đầu giường, chăn */}
        <g {...S}><rect x={1000} y={960} width={90} height={330} rx={12} fill="#7A4630" /><rect x={600} y={1190} width={500} height={110} rx={16} fill="#F8F4EA" /><rect x={600} y={1286} width={500} height={44} fill="#7A4630" /><path d="M630 1330 v50 M1050 1330 v50" strokeWidth={20} stroke="#5A3322" /><rect x={880} y={1130} width={160} height={74} rx={32} fill="#FFFFFF" /></g>
        {co("vung") && <g transform={bay ? "translate(1920 0) scale(-1 1)" : undefined}><VungNgu x={960} y={1140} s={0.95} sot={co("sot")} f={f} noi={co("noi")} /></g>}
        <path d={co("vung") ? "M596 1290 Q600 1190 700 1180 Q800 1150 900 1176 Q960 1190 1010 1200 L1012 1296Z" : "M596 1290 L604 1184 Q700 1170 830 1186 L836 1296Z"} fill={bay ? "#7F9DB4" : "#7FB0B8"} {...S} strokeWidth={4} />
        <path d="M640 1210 Q740 1230 820 1206" stroke="#fff" strokeWidth={5} fill="none" opacity={0.4} />
      </g>
      {dem && <g><Toi o={0.4} c="#0C0E28" /><Quang x={bay ? 660 : 420} y={940} r={560} c="#FFC070" o={0.42} /><ToiQuanh x={bay ? 560 : 520} y={1000} r={1150} c="#080818" o={0.62} giua={0} /></g>}
      {phao && <rect width={W} height={H} fill={["#FF8A5C", "#FFD85A", "#7AE0F0"][Math.floor(f / 25) % 3]} opacity={0.12 * (1 - (f % 25) / 25)} />}
    </g>
  );
};
/** Cận giường: bé Vừng nằm sốt, khăn đắp trán; đứng sau vai (chỗ bố ngồi bên trái) */
export const GiuongCan: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#DCC69C" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 210 - 60} y={-100} width={80} height={1300} fill="#CDB588" opacity={0.6} />)}
      <rect x={-100} y={560} width={W + 200} height={520} rx={40} fill="#7A4630" {...S} /><path d="M-60 640 H1140" stroke="#5A3322" strokeWidth={6} />
      <rect x={120} y={760} width={840} height={420} rx={150} fill="#FFFFFF" {...S} /><path d="M200 860 Q260 820 300 850 M800 850 Q860 830 890 880" stroke="#D8D4CC" strokeWidth={7} fill="none" />
      <g transform="rotate(-5 540 960)"><VungNgu x={540} y={950} s={3} sot={v.includes("sot")} f={f} noi={v.includes("noi")} /></g>
      <path d={`M-100 1240 Q200 ${1130 + Math.sin(f / 18) * 6} 540 ${1140 + Math.sin(f / 18) * 9} Q880 ${1130 + Math.sin(f / 18) * 6} 1180 1250 V2100 H-100Z`} fill="#7FB0B8" {...S} /><path d={`M-100 1290 Q200 1184 540 ${1194 + Math.sin(f / 18) * 9} Q880 1184 1180 1300`} stroke="#F4F8F8" strokeWidth={26} fill="none" />
      {[200, 480, 760].map((x, i) => <path key={x} d={`M${x} ${1330 + i * 20} Q${x + 60} 1500 ${x - 20} 1800`} stroke="#5E929C" strokeWidth={7} fill="none" opacity={0.6} />)}
      <Toi o={0.34} c="#0C0E28" /><Quang x={300} y={900} r={800} c="#FFC070" o={0.4} /><ToiQuanh x={540} y={960} r={1100} c="#080818" o={0.7} giua={0} />
    </g>
  );
};

/* ---------- CỬA PHÒNG nhìn từ trong ra: ba tiếng gõ / gõ dồn; mo = mở ra hành lang trống ---------- */
export const CuaPhong: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), don = v.includes("don"), phao = v.includes("phao"), mo = v.includes("mo");
  const nhip = don ? [5, 13, 21, 29, 37, 45, 80, 88, 96, 104, 112, 120] : [5, 34, 62];
  const rung = nhip.reduce((a, t) => a + (f >= t && f < t + 8 ? Math.sin((f - t) * 2.4) * (don ? 9 : 6) * (1 - (f - t) / 8) : 0), 0);
  const nay = nhip.some((t) => f >= t && f < t + 4);
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={1700} fill="#D9C49A" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 210 - 60} y={-100} width={70} height={1600} fill="#CBB386" opacity={0.6} />)}
      <rect x={-100} y={1500} width={W + 200} height={600} fill="#8A5F40" /><line x1={-100} x2={W + 100} y1={1500} y2={1500} stroke={LN} strokeWidth={6} />
      <rect x={190} y={260} width={700} height={1240} fill="#5A3322" {...S} />
      {mo ? <g>
        <clipPath id="diBienCuaMo"><rect x={230} y={300} width={620} height={1200} /></clipPath>
        <g clipPath="url(#diBienCuaMo)"><rect x={230} y={300} width={620} height={760} fill="#E3CDA6" /><rect x={230} y={960} width={620} height={300} fill="#A06E4A" /><path d="M230 960 h620" stroke="#6E4128" strokeWidth={12} /><rect x={230} y={1250} width={620} height={260} fill="#8E3440" /><path d="M230 1290 h620 M230 1462 h620" stroke="#D9A95A" strokeWidth={9} />{[300, 460, 620, 780].map((x) => <path key={x} d={`M${x} 1330 l46 46 l-46 46 l-46 -46Z`} fill="#B4525A" stroke="#D9A95A" strokeWidth={5} />)}
          <g {...S}><rect x={400} y={440} width={290} height={816} fill="#5A3322" /><rect x={424} y={464} width={242} height={792} fill="#7A4630" /><rect x={500} y={560} width={90} height={50} fill="#E9C97A" /><circle cx={640} cy={900} r={13} fill="#D9A95A" strokeWidth={3} /></g>
          <Chu x={545} y={598} s={34}>306</Chu><Quang x={770} y={560} r={260} c="#FFD892" o={0.7} /><rect x={752} y={500} width={40} height={90} rx={10} fill="#FFF2CC" {...S} strokeWidth={4} /></g>
        <path d="M850 300 L1040 210 V1640 L850 1500Z" fill="#8A5438" {...S} /><circle cx={1000} cy={920} r={18} fill="#D9C08A" {...S} strokeWidth={4} />
      </g> : <g transform={`translate(${rung} 0)`} {...S}>
        <rect x={230} y={300} width={620} height={1196} fill="#8A5438" /><rect x={300} y={380} width={480} height={420} fill="none" stroke="#5A3322" strokeWidth={6} /><rect x={300} y={900} width={480} height={520} fill="none" stroke="#5A3322" strokeWidth={6} />
        <circle cx={540} cy={590} r={24} fill="#C9A95A" /><circle cx={540} cy={590} r={11} fill="#1A1420" /><circle cx={537} cy={586} r={3} fill="#FFE9B0" stroke="none" />
        <rect x={756} y={830} width={50} height={160} rx={16} fill="#D9C08A" /><rect x={690} y={872} width={100} height={24} rx={12} fill="#E9D6A6" />
        <path d={`M760 700 q-60 ${60 + rung * 2} -150 20`} fill="none" stroke="#C9A95A" strokeWidth={9} strokeDasharray="16 8" /><path d="M590 712 h40 M750 692 h50" strokeWidth={20} stroke="#C9A95A" />
        <g transform={`rotate(${rung * 1.2} 740 900)`}><path d="M716 890 Q740 850 764 890 V1090 H676 V930Z" fill="#B8322C" strokeWidth={4} /></g>
      </g>}
      {!mo && <g transform={`translate(${rung} 0)`}><Chu x={720} y={1000} s={21} c="#FFF1D6" w={800}>XIN ĐỪNG</Chu><Chu x={720} y={1030} s={21} c="#FFF1D6" w={800}>LÀM PHIỀN</Chu></g>}
      {!mo && <g><rect x={236} y={1494} width={608} height={12} fill="#FFE2A0" /><path d="M236 1506 H844 L960 1700 H120Z" fill="#FFD890" opacity={0.28} /></g>}
      <Toi o={mo ? 0.12 : 0.42} c="#0C0E28" />
      {!mo && <ToiQuanh x={540} y={900} r={1200} c="#080818" o={0.75} giua={0} />}
      {nay && !mo && <g stroke="#FFE9B0" strokeWidth={9} strokeLinecap="round" opacity={0.85}><path d="M400 560 l-44 -34 M390 620 h-58 M680 560 l44 -34 M690 620 h58" /></g>}
      {phao && <rect x={-100} y={-100} width={W + 200} height={H + 200} fill={["#FF8A5C", "#FFD85A", "#7AE0F0"][Math.floor(f / 25) % 3]} opacity={0.2 * (1 - (f % 25) / 25)} />}
    </g>
  );
};

/* ---------- MẶT TIỀN khách sạn ven biển, đêm ---------- */
const Dua: React.FC<{ x: number; y: number; h: number; f: number; c?: string; la?: string }> = ({ x, y, h, f, c = "#7A5A3A", la = "#3E8A54" }) => (
  <g><path d={`M${x} ${y} Q${x + 30} ${y - h * 0.5} ${x - 14} ${y - h}`} stroke={LN} strokeWidth={38} fill="none" strokeLinecap="round" /><path d={`M${x} ${y} Q${x + 30} ${y - h * 0.5} ${x - 14} ${y - h}`} stroke={c} strokeWidth={28} fill="none" strokeLinecap="round" />
    {[-168, -128, -76, -30, 12, 48].map((a) => <path key={a} d="M0 0 Q110 -80 270 -10 Q150 -20 0 0Z" transform={`translate(${x - 14} ${y - h}) rotate(${a + Math.sin(f / 26 + a) * 2.6})`} fill={la} {...S} strokeWidth={4} />)}
    <circle cx={x - 26} cy={y - h + 18} r={15} fill="#8A5A2A" {...S} strokeWidth={3} /><circle cx={x + 6} cy={y - h + 22} r={15} fill="#9A6A34" {...S} strokeWidth={3} /></g>
);
export const MatTien: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), len = v.includes("len"), ba = v.includes("ba"), phao = v.includes("phao");
  const t = em(f, 40, 100); // len: ô sáng tắt ở tầng ba, sáng ở tầng bảy
  return (
    <g>
      <defs><linearGradient id="diBienTroi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0B1030" /><stop offset="100%" stopColor="#26386A" /></linearGradient></defs>
      <rect x={-100} y={-100} width={W + 200} height={1400} fill="url(#diBienTroi)" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 173 + 40) % 1080} cy={(i * 97 + 30) % 760} r={2 + (i % 3)} fill="#F4EBCC" opacity={0.4 + 0.3 * Math.sin(f / 14 + i)} />)}
      {phao && <><PhaoHoa x={200} y={420} r={210} c="#FF8A5C" f={f} t0={0} /><PhaoHoa x={330} y={250} r={170} c="#FFD85A" f={f} t0={24} /></>}
      <rect x={-100} y={1110} width={W + 200} height={900} fill="#0C2A44" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${(i * 211) % 900 - 60} ${1150 + i * 34} q50 -14 100 0 q50 14 100 0`} stroke="#5E8AB4" strokeWidth={5} fill="none" opacity={0.6} transform={`translate(${Math.sin(f / 28 + i) * 20} 0)`} />)}
      {/* tòa nhà bảy tầng */}
      <g {...S}><path d="M400 330 H1040 V1420 H400Z" fill="#7A86A6" /><path d="M1040 330 L1140 380 V1420 H1040Z" fill="#55607E" /><rect x={380} y={300} width={690} height={40} fill="#96A2C0" /><rect x={560} y={210} width={320} height={86} rx={8} fill="#2A3458" /></g>
      <Chu x={720} y={270} s={54} c="#FFE0A0" w={900}>KHÁCH SẠN</Chu><Quang x={720} y={250} r={260} c="#FFC070" o={0.3} />
      {[0, 1, 2, 3, 4, 5, 6].map((r) => [0, 1, 2, 3].map((c) => {
        const tang = 7 - r, nha = tang === 3 && c === 1, bay = tang === 7 && c === 1, y = 366 + r * 142, x = 432 + c * 150;
        const o = nha ? (len ? 1 - t : 1) : bay ? (len ? t : 0) : ba ? (((c === 3 && tang === 1) && f > 20) || ((c === 2 && tang === 2) && f > 60) ? 0.75 : 0) : 0;
        return <g key={`${r}${c}`} {...S} strokeWidth={4}><rect x={x} y={y} width={112} height={96} fill="#1C2444" />{o > 0 && <><rect x={x} y={y} width={112} height={96} fill={nha || bay ? "#FFD27A" : "#E0402C"} opacity={o} />{(nha || bay) && !len && <Ng look={LONG} x={x + 60} y={y + 116} size={150} back />}</>}<path d={`M${x + 56} ${y} v96`} strokeWidth={3} /><path d={`M${x - 10} ${y + 96} h132 M${x - 6} ${y + 66} h124`} strokeWidth={5} stroke="#B9C4DA" />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${x + 2 + k * 22} ${y + 66} v30`} strokeWidth={3} stroke="#B9C4DA" />)}</g>;
      }))}
      {!len && <Quang x={638} y={980} r={230} c="#FFC070" o={0.45} />}{len && <><g opacity={1 - t}><Quang x={638} y={980} r={230} c="#FFC070" o={0.45} /></g><g opacity={t}><Quang x={638} y={414} r={260} c="#FFC070" o={0.5} /></g></>}
      {/* bờ kè, đèn, dừa */}
      <path d="M-100 1420 H1200 V2100 H-100Z" fill="#3A4260" {...S} /><path d="M-100 1500 H1200" stroke="#2C3350" strokeWidth={8} />
      <rect x={640} y={1290} width={160} height={130} fill="#FFD890" {...S} /><path d="M610 1290 h220 l-20 -36 h-180Z" fill="#B8322C" {...S} />
      <Dua x={160} y={1470} h={640} f={f} c="#2E2A3C" la="#1E4A48" /><Dua x={330} y={1480} h={430} f={f + 30} c="#2E2A3C" la="#24544E" />
    </g>
  );
};

/* ---------- SẢNH khách sạn, chiều mùng một: ghế bành trống ở góc phải ---------- */
export const Sanh: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), ghe = v.includes("ghe"), ong = v.includes("ong");
  return (
    <g>
      <g transform={ghe ? "translate(540 900) scale(1.62) translate(-835 -960)" : undefined}>
        <rect x={-100} y={-100} width={W + 200} height={1380} fill="#EED9B0" /><rect x={-100} y={1240} width={W + 200} height={900} fill="#D8B98C" /><line x1={-100} x2={W + 100} y1={1240} y2={1240} stroke={LN} strokeWidth={5} />
        {[-300, 0, 300, 600, 900, 1200].map((x) => <path key={x} d={`M${540 + (x - 540) * 0.7} 1240 L${540 + (x - 540) * 1.9} 2100`} stroke="#C4A376" strokeWidth={5} />)}{[1330, 1470, 1680].map((y) => <line key={y} x1={-100} x2={W + 100} y1={y} y2={y} stroke="#C4A376" strokeWidth={5} />)}
        {/* vách kính nhìn ra biển chiều */}
        <rect x={560} y={340} width={620} height={760} fill="#F7C68C" {...S} /><rect x={560} y={800} width={620} height={300} fill="#4FA8B4" /><circle cx={960} cy={690} r={76} fill="#FFF0B8" /><path d="M925 826 h70 M935 868 h50 M905 914 h110 M930 962 h60 M890 1012 h140" stroke="#FFF0B8" strokeWidth={8} opacity={0.7} fill="none" />
        <path d="M715 340 V1100 M870 340 V1100 M1025 340 V1100 M560 520 H1180" {...S} strokeWidth={9} stroke="#7A4630" fill="none" />
        <path d="M700 1240 L1180 1240 L900 1900 L300 1900Z" fill="#FFF0C0" opacity={0.3} />
        {/* quầy lễ tân bên trái */}
        <g {...S}><rect x={-40} y={420} width={420} height={280} fill="#8A5438" /><rect x={0} y={960} width={420} height={280} fill="#7A4630" /><rect x={-20} y={930} width={460} height={34} fill="#F2E8D4" />{[60, 160, 260, 340].map((x) => <path key={x} d={`M${x} 980 V1230`} stroke="#5A3322" strokeWidth={5} />)}<path d="M60 930 v-26 h60 v26" fill="#D9A95A" /></g>
        <Chu x={180} y={580} s={64} c="#FFE0A0" w={900}>LỄ TÂN</Chu>
        {[60, 170, 280].map((x, i) => <g key={x} {...S} strokeWidth={3}><circle cx={x} cy={770} r={32} fill="#F6F1E4" /><path d={`M${x} 770 v-20 M${x} 770 l${10 + i * 5} ${6 - i * 9}`} fill="none" /></g>)}
        {/* đèn chùm, cành đào */}
        <path d="M480 -100 V230" stroke={LN} strokeWidth={5} /><path d="M380 240 Q480 180 580 240 L550 290 H410Z" fill="#F6D88A" {...S} /><Quang x={480} y={280} r={220} c="#FFE09A" o={0.5} />
        <CanhDao x={495} y={1236} s={0.95} f={f} />
        {/* ghế bành góc sảnh */}
        <ellipse cx={850} cy={1296} rx={210} ry={30} fill="#000" opacity={0.18} />
        <g {...S}><path d="M720 1000 Q720 860 850 860 Q980 860 980 1000 V1200 H720Z" fill="#B4525A" /><path d="M752 1010 Q756 900 850 900 Q944 900 948 1010 V1120 H752Z" fill="#C8686C" /></g>
        {ong && <OngNgoi x={850} y={1296} s={0.86} mo={0.3 + 0.32 * em(f, 6, 40)} />}
        <g {...S}><path d={ong ? "M0 0" : "M740 1110 H960 V1190 H740Z"} fill="#D07C7E" /><path d="M690 1060 Q690 1020 726 1020 Q760 1020 760 1060 V1260 H690Z" fill="#A2444E" /><path d="M940 1060 Q940 1020 974 1020 Q1010 1020 1010 1060 V1260 H940Z" fill="#A2444E" />{!ong && <path d="M690 1190 H1010 V1262 H690Z" fill="#A2444E" />}<path d="M710 1262 v32 M990 1262 v32" strokeWidth={15} stroke="#5A3322" /></g>
        <path d="M-100 -100 H1200 V2100 H-100Z" fill="#FF9A50" opacity={0.08} />
      </g>
      {ong && <ToiQuanh x={ghe ? 560 : 850} y={1000} r={1050} c="#2A1410" o={0.5} giua={0} />}
    </g>
  );
};

/* ---------- BÃI BIỂN sáng mùng một ---------- */
export const Bai: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), song = Math.sin(f / 34), gan = v.includes("gan");
  return (
    <g>
      <defs><linearGradient id="diBienSang" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5CC4EC" /><stop offset="100%" stopColor="#D8F4F6" /></linearGradient></defs>
      <rect x={-100} y={-100} width={W + 200} height={1000} fill="url(#diBienSang)" /><circle cx={810} cy={250} r={78} fill="#FFF6C4" /><Quang x={810} y={250} r={320} c="#FFFBE0" o={0.8} />
      <Cloud x={130 + f * 0.25} y={260} s={1} color="#FFFFFF" /><Cloud x={560 + f * 0.15} y={420} s={0.7} color="#FFFFFF" />
      <path d="M660 800 Q760 690 860 740 Q960 670 1100 800Z" fill="#4E9A7A" {...S} strokeWidth={4} />
      <rect x={-100} y={790} width={W + 200} height={500} fill="#28AEC4" /><rect x={-100} y={940} width={W + 200} height={300} fill="#5ACBD2" />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${(i * 197) % 1000 - 40} ${830 + i * 24} q36 -12 72 0 q36 12 72 0`} stroke="#E8FBFC" strokeWidth={5} fill="none" opacity={0.8} transform={`translate(${Math.sin(f / 24 + i) * 18} 0)`} />)}
      <g {...S} strokeWidth={4} transform={`translate(${220 + f * 0.3} ${800 + Math.sin(f / 20) * 4})`}><path d="M-60 0 H60 L40 28 H-40Z" fill="#F6F1E4" /><path d="M0 0 V-110 L54 -14Z" fill="#E0342C" /></g>
      <path d={`M-100 ${1120 + song * 22} Q200 ${1070 + song * 30} 540 ${1120 + song * 22} T1200 ${1100 + song * 26} V2100 H-100Z`} fill="#FFFFFF" />
      <path d={`M-100 ${1150 + song * 16} Q200 ${1104 + song * 22} 540 ${1152 + song * 16} T1200 ${1134 + song * 18} V2100 H-100Z`} fill="#E3C48E" /><path d="M-100 1210 Q300 1160 620 1210 T1200 1190 V2100 H-100Z" fill="#F6DFA8" />
      {Array.from({ length: 20 }).map((_, i) => <ellipse key={i} cx={(i * 157) % 1080} cy={1290 + ((i * 83) % 560)} rx={9} ry={4} fill="#E0C084" />)}
      {/* dù, ghế nằm */}
      {!gan && <g {...S}><path d="M900 860 L930 1400" strokeWidth={14} stroke="#8A5A3A" /><path d="M690 900 Q880 690 1110 860 Q990 850 900 878 Q800 880 690 900Z" fill="#F2684E" /><path d="M790 880 Q870 760 884 760 Q900 810 900 876" fill="#FFF1D6" /><path d="M740 1330 L1060 1290 L1090 1200" strokeWidth={24} stroke="#F6F1E4" fill="none" strokeLinecap="round" /><path d="M770 1340 v50 M1030 1306 v60" strokeWidth={12} stroke="#8A5A3A" /></g>}
      {/* lâu đài cát, xô */}
      {!gan && <g {...S} strokeWidth={4}><path d="M330 1580 V1500 H360 V1470 H386 V1500 H430 V1450 H470 V1500 H510 V1470 H540 V1500 H566 V1580Z" fill="#E3B970" /><path d="M450 1450 v-60 l44 18 l-44 16" fill="#E0342C" /><path d="M430 1580 v-36 q18 -22 36 0 v36Z" fill="#B98A4E" /><path d="M600 1530 h70 l-10 60 h-50Z" fill="#3E9AD0" /><path d="M602 1530 q33 -40 66 0" fill="none" /></g>}
      <Dua x={70} y={1420} h={820} f={f} />
      {gan && <g {...S}><path d="M-100 1700 Q500 1560 1200 1680 V2100 H-100Z" fill="#E9CC90" /><path d="M640 1720 q80 -40 170 -4 q-80 40 -170 4Z" fill="#F7B5A0" strokeWidth={4} /></g>}
    </g>
  );
};

/* ---------- PHÒNG KHÁM trên đảo, đêm: nhìn từ ngoài qua cửa kính ---------- */
export const Kham: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), pho = v.includes("pho");
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#1E2A44" />
      <rect x={-100} y={1420} width={W + 200} height={700} fill="#2E3650" /><line x1={-100} x2={W + 100} y1={1420} y2={1420} stroke={LN} strokeWidth={6} />
      <g transform={pho ? "translate(560 1380) scale(.74) translate(-540 -1400)" : undefined}>
        <rect x={40} y={300} width={1000} height={1120} fill="#3C5674" {...S} /><rect x={130} y={330} width={820} height={130} rx={10} fill="#F6F8F8" {...S} /><path d="M205 358 v74 M168 395 h74" stroke="#D93A2E" strokeWidth={24} /><Chu x={590} y={418} s={66} c="#1E6E8A" w={900}>PHÒNG KHÁM</Chu>
        <clipPath id="diBienKham"><rect x={100} y={500} width={880} height={900} /></clipPath>
        <g clipPath="url(#diBienKham)"><rect x={100} y={500} width={880} height={900} fill="#D6EEEA" /><rect x={100} y={1230} width={880} height={200} fill="#A8CCC8" />
          <Quang x={540} y={560} r={600} c="#FFFFFF" o={0.8} /><rect x={400} y={516} width={280} height={22} rx={10} fill="#FFFFFF" {...S} strokeWidth={3} />
          <g {...S} strokeWidth={4}><rect x={700} y={620} width={230} height={250} fill="#F6F8F8" /><path d="M700 740 H930" />{[730, 780, 830, 880].map((x, i) => <rect key={x} x={x} y={690 - (i % 2) * 10} width={30} height={50 + (i % 2) * 10} fill={["#E3B23C", "#5AA8C8", "#D9604A", "#7AB06A"][i]} />)}{[740, 800, 870].map((x, i) => <rect key={x} x={x} y={800} width={36} height={70} fill={["#5AA8C8", "#E3B23C", "#C86A8A"][i]} />)}</g>
          <g {...S} strokeWidth={4}><rect x={140} y={610} width={150} height={190} fill="#fff" />{[0, 1, 2, 3].map((i) => <Chu key={i} x={215} y={652 + i * 40} s={36 - i * 7} w={800}>{["E", "F P", "T O Z", "L P E D"][i]}</Chu>)}</g>
          <g {...S}><rect x={130} y={1120} width={420} height={46} rx={14} fill="#F6F8F8" /><path d="M160 1166 v180 M520 1166 v180" strokeWidth={14} stroke="#8AA4A8" /></g>
          <Ng look={{ hair: "short", hairColor: "#3A3236", shirt: "#F4F6F8", pants: "#5A7A8A", glasses: true, robe: "#F4F6F8" }} x={300} y={1370} size={620} p="point" />
          {!pho && <Ng look={{ ...DAN, beCon: "#F08FB0" }} x={640} y={1380} size={600} e="sad" p="hug" />}</g>
        <rect x={100} y={500} width={880} height={900} fill="none" {...S} strokeWidth={14} stroke="#8AA0B4" /><path d="M770 500 V1400" stroke="#8AA0B4" strokeWidth={14} /><path d="M740 900 v120" stroke="#F6F8F8" strokeWidth={14} strokeLinecap="round" /><path d="M140 1380 L420 520 M200 1380 L480 520" stroke="#fff" strokeWidth={12} opacity={0.18} />
      </g>
      <path d="M100 1420 H980 L1160 2000 H-80Z" fill="#CDEBE6" opacity={0.16} />
      {pho && <g><path d="M90 1500 V240 Q90 180 160 180 h40" stroke="#55607E" strokeWidth={16} fill="none" /><circle cx={214} cy={192} r={26} fill="#FFE9A8" /><Quang x={214} y={192} r={360} c="#FFD892" o={0.45} /></g>}
      <Dua x={pho ? 1010 : 1060} y={1470} h={pho ? 900 : 1080} f={f} c="#2E2A3C" la="#1E4A48" />
      <ToiQuanh x={540} y={950} r={1200} c="#080A1A" o={0.55} giua={0} />
    </g>
  );
};

/* ---------- SÂN BAY ---------- */
export const SanBay: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), som = v.includes("som");
  const mb = som ? f * 2.2 : f * 0.5;
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill={som ? "#3C4664" : "#DDE6EA"} />
      <rect x={-100} y={470} width={W + 200} height={760} fill={som ? "#E08A6A" : "#BFE3F2"} />{som ? <><rect x={-100} y={470} width={W + 200} height={360} fill="#4A5488" /><rect x={-100} y={800} width={W + 200} height={140} fill="#A86A7E" /><circle cx={800} cy={1010} r={70} fill="#FFD27A" /></> : <><Cloud x={120} y={600} s={0.9} color="#fff" /><Cloud x={660} y={680} s={0.7} color="#fff" /></>}
      <rect x={-100} y={1060} width={W + 200} height={170} fill={som ? "#5A5468" : "#A9B4AE"} />
      {/* máy bay trơn, không hãng */}
      <g transform={som ? `translate(${280 + mb} ${800 - mb * 0.5}) rotate(-16) scale(.86)` : `translate(${470 + mb} 960)`} {...S}><path d="M-300 0 Q-330 -70 -240 -76 H190 Q290 -66 320 -10 Q290 34 190 36 H-240 Q-300 30 -300 0Z" fill="#F8F8F6" /><path d="M-300 -30 L-370 -190 H-300 L-210 -74Z" fill="#E0785A" /><path d="M-40 6 L-170 130 H-96 L80 14Z" fill="#C9D2D8" />{[-180, -130, -80, -30, 20, 70, 120, 170].map((x) => <circle key={x} cx={x} cy={-34} r={11} fill="#5A8AA8" strokeWidth={3} />)}<path d="M236 -44 h44 l18 24 h-62Z" fill="#5A8AA8" strokeWidth={3} />{!som && <><circle cx={-60} cy={68} r={18} fill="#2B2233" /><circle cx={190} cy={64} r={16} fill="#2B2233" /></>}</g>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 270 - 18} y={470} width={20} height={760} fill={som ? "#2A3350" : "#8A9AA4"} {...S} strokeWidth={3} />)}
      <rect x={-100} y={1230} width={W + 200} height={880} fill={som ? "#4A4E66" : "#C4CCCC"} /><line x1={-100} x2={W + 100} y1={1230} y2={1230} stroke={LN} strokeWidth={6} />
      {[1310, 1430, 1600].map((y) => <line key={y} x1={-100} x2={W + 100} y1={y} y2={y} stroke={som ? "#3E4258" : "#B0BABA"} strokeWidth={5} />)}<path d="M100 1230 L-60 1900 M980 1230 L1140 1900" stroke={som ? "#3E4258" : "#B0BABA"} strokeWidth={5} />
      {/* bảng giờ bay */}
      <path d="M260 -100 V200 M820 -100 V200" stroke={LN} strokeWidth={10} /><rect x={130} y={200} width={820} height={210} rx={12} fill="#141B2E" {...S} /><Chu x={170} y={262} s={34} c="#8FB4D8" a="start" w={700}>CHUYẾN BAY</Chu><Chu x={910} y={262} s={34} c="#8FB4D8" a="end" w={700}>GIỜ</Chu>
      <Chu x={170} y={356} s={70} c="#FFD85A" a="start" w={900}>{som ? "HẢI PHÒNG" : "PHÚ QUỐC"}</Chu><Chu x={910} y={356} s={70} c="#FFD85A" a="end" w={900}>{som ? "06:05" : "10:25"}</Chu>
      {/* hàng ghế chờ */}
      <g {...S} strokeWidth={4}>{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={40 + i * 210} y={1140} width={170} height={110} rx={18} fill={som ? "#5A6A8A" : "#4E8AA0"} /><rect x={30 + i * 210} y={1244} width={190} height={30} rx={10} fill={som ? "#4A5878" : "#3E7488"} /></g>)}<path d="M20 1290 H1080" strokeWidth={12} stroke="#6E7A84" /></g>
      {som && <ToiQuanh x={620} y={960} r={1150} c="#0C1024" o={0.6} giua={0} />}
    </g>
  );
};
/** nền cận người ở ban công khách sạn (đêm) */
export const BanCong: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), pho = v.includes("pho");
  return (
    <g>
      {pho ? <><rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#C9D4DC" />{[[0, 700, 190], [170, 460, 210], [360, 820, 170], [510, 380, 230], [720, 640, 180], [880, 500, 260]].map(([x, y, w], i) => <g key={i} {...S} strokeWidth={4}><rect x={x} y={y} width={w} height={1500} fill={["#A9B6C2", "#BCC6CE", "#98A8B6", "#B4BEC8", "#A2B0BE", "#C0C8CE"][i]} />{Array.from({ length: 24 }).map((_, k) => <rect key={k} x={x + 22 + (k % 3) * (w - 60) / 2.4} y={y + 40 + Math.floor(k / 3) * 92} width={34} height={46} fill={(k * 7 + i) % 5 ? "#7E93A6" : "#FFE0A0"} strokeWidth={2.5} />)}</g>)}</>
        : <><Bien x={-100} y={-100} w={1280} h={2100} dem f={f} phao={v.includes("phao")} /><Quang x={1000} y={900} r={700} c="#FFC070" o={0.4} /></>}
      <g {...S}><rect x={-100} y={1240} width={W + 200} height={34} fill={pho ? "#6E7A84" : "#4A5470"} />{Array.from({ length: 11 }).map((_, i) => <rect key={i} x={i * 110 - 10} y={1274} width={18} height={700} fill={pho ? "#6E7A84" : "#4A5470"} strokeWidth={3} />)}</g>
      {pho && <g><path d="M-20 1240 h190 l-20 -110 h-150Z" fill="#B0603E" {...S} />{[-60, -20, 20, 60].map((a, i) => <path key={a} d="M0 0 Q-20 -90 0 -170 Q24 -90 0 0Z" transform={`translate(75 1130) rotate(${a + Math.sin(f / 20 + i) * 3})`} fill="#5E9A54" {...S} strokeWidth={3} />)}</g>}
    </g>
  );
};
