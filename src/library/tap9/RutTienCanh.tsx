import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Candle, FLOOR_Y, H, Pillar, W } from "../Backgrounds";
import { FONT } from "../Overlays";

/** Bối cảnh, ảnh cận riêng của tập "Tiền đặt lễ tôi rút về mua sữa" (`rut-tien-dat-le`, loạt 10 tập 28/12/2026, C99). Khóa bắt đầu bằng "rutTien".
 *  Dựng theo khung kênh mẫu: nền phẳng ít đồ (mẫu `PhangCanh.tsx`), người đứng y≈1660, cỡ 560–680. Script dựng: scripts/build-rut-tien-dat-le.py
 *  Vật chứng của tập: tờ năm trăm nghìn TỰ CHẾ (chỉ gợi màu xanh lơ, không chép mẫu tiền thật) có CON CÁ VẼ BÚT CHÌ, vẽ bằng một hàm `ToTien` để giống nhau ở mọi cảnh. */
const LINE = "#2B2233";
const S = { stroke: LINE, strokeWidth: 5, strokeLinejoin: "round" as const };
const Chu: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number; i?: boolean; a?: "start" | "middle" | "end" }> = ({ x, y, s, c = LINE, children, w = 800, i, a = "middle" }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} fontStyle={i ? "italic" : undefined}>{children}</text>
);
const Toi: React.FC<{ o?: number }> = ({ o = 0.5 }) => <rect width={W} height={H} fill="#0B0A1A" opacity={o} />;
const Glow: React.FC<{ x: number; y: number; r: number; c?: string; o?: number }> = ({ x, y, r, c = "#FFC56A", o = 0.22 }) => <ellipse cx={x} cy={y} rx={r} ry={r * 0.8} fill={c} opacity={o} />;

/** Tờ năm trăm nghìn tự chế: 300×140 ở s=1, tâm (0,0). ca = 0..1 phần con cá bút chì đã vẽ (bỏ = không có cá) */
const ToTien: React.FC<{ x?: number; y?: number; s?: number; rot?: number; ca?: number }> = ({ x = 0, y = 0, s = 1, rot = 0, ca }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-70} width={300} height={140} rx={10} fill="#79B4C4" stroke={LINE} strokeWidth={4} />
    <rect x={-138} y={-58} width={276} height={116} rx={6} fill="none" stroke="#3F7E92" strokeWidth={3} />
    <ellipse cx={-80} cy={0} rx={38} ry={46} fill="#CFE6EC" stroke="#3F7E92" strokeWidth={3} />
    {[-36, -18, 0, 18, 36].map((k) => <path key={k} d={`M-24 ${k} q40 -14 80 0 t80 0`} stroke="#A9D3DD" strokeWidth={3} fill="none" />)}
    <Chu x={92} y={52} s={30} c="#2E6678" w={900}>500</Chu>
    <Chu x={-128} y={-40} s={16} c="#2E6678" w={700} a="start">500</Chu>
    {ca !== undefined && ca > 0 && (
      <g stroke="#4C4A52" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* thân cá: nét bút chì */}
        <path d="M-40 4 Q10 -58 70 2 Q10 60 -40 4Z" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, ca / 0.5)} />
        {ca > 0.5 && <path d="M70 2 L106 -30 L98 2 L106 34Z" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, (ca - 0.5) / 0.2)} />}
        {ca > 0.7 && <path d="M10 -28 L-6 -56 L28 -46 M14 30 L0 58 L34 48" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, (ca - 0.7) / 0.2)} />}
        {ca > 0.9 && <><circle cx={-18} cy={-2} r={5} fill="#4C4A52" stroke="none" /><path d="M-28 16 q8 6 16 0" /></>}
      </g>
    )}
  </g>
);

/** Tay áo + bàn tay: gốc (0,0) = cổ tay, cánh tay kéo xuống phía dưới (dài `dai`), xoay `rot` quanh cổ tay. mo = bàn tay ngửa */
const Tay: React.FC<{ x: number; y: number; ao: string; da: string; rot?: number; dai?: number; w?: number; mo?: boolean }> = ({ x, y, ao, da, rot = 0, dai = 700, w = 150, mo }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} {...S}>
    <path d={`M${-w / 2} 60 L${-w / 2 - 20} ${dai} H${w / 2 + 20} L${w / 2} 60Z`} fill={ao} />
    <rect x={-w / 2 - 10} y={40} width={w + 20} height={50} rx={22} fill={ao} />
    {mo ? (
      <g fill={da}>
        <path d="M-74 50 Q-90 -30 -50 -60 Q0 -84 50 -60 Q90 -30 74 50Z" />
        {[-52, -22, 8, 38].map((k, i) => <rect key={k} x={k - 12} y={-110 - (i % 2) * 10} width={28} height={70} rx={14} />)}
        <path d="M60 -20 Q96 -40 90 -70 Q66 -74 52 -44" />
      </g>
    ) : (
      <g fill={da}>
        <path d="M-62 56 Q-84 -10 -56 -40 Q0 -70 56 -40 Q84 -10 62 56Z" />
        {[-40, -14, 12, 38].map((k, i) => <rect key={k} x={k - 13} y={-78 - (i % 3) * 6} width={28} height={62} rx={14} />)}
        <path d="M54 0 Q96 -20 88 -52 Q64 -58 48 -28" />
      </g>
    )}
  </g>
);

/** Đàn nguyệt nhỏ dựng ở cột (tâm = đáy bầu đàn) */
const DanDung: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 0.42 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-20} y={-560} width={40} height={400} fill="#6E4128" />
    <path d="M-28 -640 Q0 -690 28 -640 L20 -556 L-20 -556Z" fill="#8A5434" />
    <circle cy={-180} r={185} fill="#D9A566" />
    <circle cy={-180} r={158} fill="none" stroke="#B07C44" strokeWidth={5} />
    {[-9, 9].map((k) => <path key={k} d={`M${k} -590 V-96`} stroke="#FFF4D8" strokeWidth={4} />)}
  </g>
);
/** Mái chèo nằm trên chiếu */
const CheoNam: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-12)`} {...S}>
    <rect x={-230} y={-11} width={330} height={22} rx={8} fill="#F2EFE8" />
    <path d="M90 -34 Q110 0 90 34 L236 28 Q262 0 236 -28Z" fill="#E4DFD3" />
    <path d="M-230 -30 v60" strokeWidth={14} strokeLinecap="round" stroke="#B9B2A6" />
  </g>
);
/** Tráp gỗ của hội: tâm = giữa đáy; mo = nắp mở, có xấp tiền; ca = tờ có con cá dựng lên */
const Trap: React.FC<{ x: number; y: number; s?: number; mo?: boolean; ca?: boolean }> = ({ x, y, s = 1, mo, ca }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-120} y={-90} width={240} height={90} rx={8} fill="#6E4128" />
    <path d="M-120 -60 h240" stroke="#4A2A1E" strokeWidth={4} />
    {mo ? (
      <g>
        <path d="M-124 -92 L-108 -210 H108 L124 -92Z" fill="#8A5434" />
        <rect x={-100} y={-128} width={200} height={40} fill="#3A2218" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-92 + i * 6} y={-118 - i * 7} width={176} height={14} rx={3} fill="#79B4C4" stroke={LINE} strokeWidth={2.5} />)}
        {ca && <ToTien x={0} y={-150} s={0.6} rot={-4} ca={1} />}
      </g>
    ) : (
      <g><path d="M-124 -92 L-110 -124 H110 L124 -92Z" fill="#8A5434" /><rect x={-22} y={-104} width={44} height={38} rx={6} fill="#E3B23C" strokeWidth={3} /><circle cy={-82} r={6} fill={LINE} /></g>
    )}
    <path d="M-10 -66 q-6 20 0 40 q6 10 14 -6" stroke="#C0392B" strokeWidth={5} fill="none" />
  </g>
);
/** Mâm lễ đồng, xếp tiền: cao = xếp nhiều tờ */
const Mam: React.FC<{ x: number; y: number; cao?: boolean }> = ({ x, y, cao }) => (
  <g transform={`translate(${x} ${y})`} {...S}>
    <ellipse rx={170} ry={40} fill="#C9A04A" />
    <ellipse cy={-6} rx={150} ry={30} fill="#E3B23C" strokeWidth={3} />
    {Array.from({ length: cao ? 7 : 3 }).map((_, i) => <rect key={i} x={-70 + (i % 2) * 14} y={-28 - i * 9} width={120} height={14} rx={3} fill="#79B4C4" stroke={LINE} strokeWidth={2.5} transform={`rotate(${(i % 3) * 4 - 4})`} />)}
    <g transform="translate(96 -30)"><circle r={18} fill="#E6B33D" strokeWidth={3} /><circle cx={30} cy={6} r={16} fill="#E6B33D" strokeWidth={3} /></g>
    <rect x={-150} y={-36} width={36} height={30} rx={5} fill="#B8322C" strokeWidth={3} />
  </g>
);

/** Điện nhỏ gần khu công nghiệp của bà Rậm: tường vôi xanh lam, ban thờ Cô có tượng áo trắng, đèn vàng. Người đứng y≈1660; mâm giữa chiếu y≈1430 (tránh người đứng x≈.5). */
const Dien: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const vang = v.includes("vang");
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill="#2F5C68" />
      {[150, 930].map((x) => <rect key={x} x={x - 7} y={0} width={14} height={FLOOR_Y} fill="#274E59" />)}
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#8A6A44" />
      <rect x={60} y={1330} width={960} height={590} fill="#D4B46E" {...S} />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={60} x2={1020} y1={1400 + i * 86} y2={1400 + i * 86} stroke="#BFA05C" strokeWidth={4} />)}
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      <Pillar x={18} /><Pillar x={992} />
      {/* đèn bóng vàng hai bên */}
      {[200, 880].map((x) => <g key={x}><path d={`M${x} 0 V250`} stroke="#1E3A42" strokeWidth={6} /><Glow x={x} y={280} r={vang ? 90 : 150} o={vang ? 0.14 : 0.22} /><circle cx={x} cy={268} r={22} fill="#FFE9A8" {...S} strokeWidth={3} /></g>)}
      {/* ban thờ */}
      <g {...S}>
        <path d="M250 300 h580 l20 70 h-620Z" fill="#3B7C8C" />
        <rect x={300} y={370} width={480} height={60} rx={6} fill="#E3B23C" />
        <Chu x={540} y={414} s={40} c="#2A4C56">BẢN ĐIỆN</Chu>
        <rect x={330} y={430} width={420} height={540} fill="#6E4128" />
        <rect x={380} y={470} width={320} height={380} fill="#1E3F4A" stroke="#E3B23C" strokeWidth={10} />
        <path d="M380 470 q40 40 0 90 V470Z M700 470 q-40 40 0 90 V470Z" fill="#7FB0D0" />
        {/* tượng Cô áo trắng nhỏ trong khám */}
        <g transform="translate(540 700)">
          <path d="M-70 130 Q-66 -20 0 -20 Q66 -20 70 130Z" fill="#F4F1EA" />
          <path d="M-70 130 h140" stroke="#7FB0D0" strokeWidth={10} />
          <circle cy={-54} r={40} fill="#F3D7BE" />
          <path d="M-46 -70 Q0 -118 46 -70 Q24 -84 0 -84 Q-24 -84 -46 -70Z" fill="#F4F1EA" />
          <rect x={-10} y={-80} width={20} height={10} fill="#7FB0D0" strokeWidth={2} />
        </g>
        <rect x={250} y={970} width={580} height={44} fill="#E3B23C" />
        <rect x={270} y={1014} width={540} height={246} fill="#B8322C" />
        <path d="M470 970 q70 -56 140 0Z" fill="#B98550" />
        <ellipse cx={540} cy={1100} rx={60} ry={14} fill="#8E2A1E" />
      </g>
      {!vang && <><Candle x={300} y={946} seed={1} /><Candle x={780} y={946} seed={3} /></>}
      {vang && <><Candle x={300} y={946} seed={1} /><rect x={771} y={894} width={18} height={54} fill="#D8D2C4" {...S} strokeWidth={3} /></>}
      {v.includes("dan") && <DanDung x={960} y={1600} />}
      {v.includes("trap") && <Trap x={830} y={1250} />}
      {v.includes("trapMo") && <Trap x={830} y={1250} mo ca={v.includes("ca")} />}
      {v.includes("cheoRoi") && <CheoNam x={330} y={1470} />}
      {(v.includes("mam") || v.includes("mamCao")) && <Mam x={540} y={1430} cao={v.includes("mamCao")} />}
      {v.includes("so") && <g transform="translate(150 1395)" {...S}><rect x={-70} y={-50} width={140} height={100} rx={6} fill="#F2E6C6" /><path d="M0 -50 v100" strokeWidth={3} />{[-30, -10, 10, 30].map((y) => <path key={y} d={`M-56 ${y} h44 M12 ${y} h44`} stroke="#9B8A6A" strokeWidth={3} />)}</g>}
      <Toi o={vang ? 0.42 : 0.26} />
      <Glow x={540} y={760} r={420} o={vang ? 0.06 : 0.1 + Math.sin(f / 9) * 0.01} />
    </g>
  );
};

/** Xe đạp điện: tâm = giữa hai bánh, bánh chạm y=0 */
const XeDien: React.FC<{ x: number; y: number; s?: number; mau?: string }> = ({ x, y, s = 1, mau = "#C0392B" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    {[-120, 120].map((k) => <g key={k}><circle cx={k} cy={-60} r={60} fill="#2A2A30" /><circle cx={k} cy={-60} r={36} fill="#8A8A90" strokeWidth={3} /></g>)}
    <path d="M-110 -120 L-40 -200 H60 L120 -120 L60 -72 H-40Z" fill={mau} />
    <rect x={-150} y={-170} width={70} height={30} rx={10} fill="#2A2A30" />
    <path d="M90 -200 V-240 h60" strokeWidth={10} fill="none" />
    <rect x={-20} y={-230} width={90} height={26} rx={10} fill="#2A2A30" />
    <circle cx={128} cy={-176} r={16} fill="#FFE9A8" strokeWidth={3} />
  </g>
);
/** Xe đạp cũ, chỉ khung và hai bánh */
const XeDap: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6} fill="none" strokeLinejoin="round">
    {[-120, 120].map((k) => <circle key={k} cx={k} cy={-62} r={62} />)}
    <path d="M-120 -62 L-40 -190 H60 L120 -62 M-40 -190 L10 -62 L60 -190 M10 -62 L-120 -62" stroke="#4A6E8A" strokeWidth={9} />
    <path d="M-60 -200 h40 M60 -190 V-230 h50" />
  </g>
);

/** Nhà trọ hai gian của Thúy: tủ gỗ bên trái (nóc tủ là ban thờ nhỏ, đèn dầu đặt bằng front denDauL@800), cũi tre bên phải. Người đứng y≈1660, Quýt ngồi x≈.5. */
const Tro: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem");
  if (v.includes("hien")) {
    return (
      <g>
        <rect width={W} height={H} fill={dem ? "#1D2338" : "#D9D3C4"} />
        <rect x={0} y={0} width={W} height={1180} fill={dem ? "#3C4256" : "#C6CDB8"} />
        <rect y={1180} width={W} height={740} fill={dem ? "#4A4350" : "#B39A7C"} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1240 + i * i * 26 + i * 60} y2={1240 + i * i * 26 + i * 60} stroke={dem ? "#3A3542" : "#9A8368"} strokeWidth={4} />)}
        <line x1={0} x2={W} y1={1180} y2={1180} stroke={LINE} strokeWidth={5} />
        <g {...S}>
          <rect x={0} y={0} width={W} height={120} fill="#7A6E64" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${i * 160 + 20} 120 v-120`} stroke="#5E554D" strokeWidth={4} />)}
          <rect x={140} y={360} width={240} height={300} fill={dem ? "#F2D98A" : "#9FC4C9"} />
          <path d="M260 360 V660 M140 510 H380" fill="none" />
          <rect x={620} y={300} width={300} height={880} fill="#5A6E7C" />
          <path d="M770 300 V1180" stroke="#3F515C" strokeWidth={6} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M620 ${420 + i * 150} h300`} stroke="#3F515C" strokeWidth={4} />)}
          <circle cx={700} cy={760} r={9} fill="#E3B23C" />
        </g>
        {dem && <g><path d="M520 120 V220" stroke="#2B2233" strokeWidth={6} /><Glow x={520} y={260} r={200} o={0.2} /><circle cx={520} cy={244} r={24} fill="#FFE9A8" {...S} strokeWidth={3} /></g>}
        {v.includes("xe") ? <XeDien x={300} y={1380} s={0.9} /> : <g><ellipse cx={300} cy={1370} rx={190} ry={22} fill="#000" opacity={dem ? 0.25 : 0.12} /><path d="M160 1330 h30 M160 1390 h30" stroke="#6E6660" strokeWidth={6} /></g>}
        {v.includes("chieu") && <g {...S}><rect x={560} y={1360} width={400} height={120} rx={10} fill="#D4B46E" /><rect x={580} y={1340} width={120} height={50} rx={18} fill="#F6F1E4" /></g>}
      </g>
    );
  }
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill={dem ? "#5E6B7A" : "#C7D3CF"} />
      {[[120, 300], [700, 240], [900, 820]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={110 + i * 20} ry={70} fill={dem ? "#56626F" : "#B9C6C1"} />)}
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill={dem ? "#6C5E55" : "#B8A58C"} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} x2={W} y1={1320 + i * i * 20 + i * 60} y2={1320 + i * i * 20 + i * 60} stroke={dem ? "#5A4E47" : "#9E8B72"} strokeWidth={4} />)}
      {[200, 440, 680, 920].map((x) => <path key={x} d={`M${x} ${FLOOR_Y} L${(x - 540) * 1.9 + 540} ${H}`} stroke={dem ? "#5A4E47" : "#9E8B72"} strokeWidth={4} />)}
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      {/* cửa sắt kéo cuối gian */}
      <g {...S}>
        <rect x={660} y={360} width={320} height={900} fill={dem ? "#3A4454" : "#6E8696"} />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${700 + i * 50} 360 V1260`} stroke={dem ? "#2E3745" : "#5A7080"} strokeWidth={4} />)}
        <rect x={660} y={320} width={320} height={40} fill="#55606B" />
        {/* tủ gỗ, ngăn kéo */}
        <rect x={70} y={790} width={300} height={470} fill="#8A5A3A" />
        <rect x={60} y={770} width={320} height={30} fill="#6E4128" />
        <rect x={100} y={840} width={240} height={250} fill="#6E4128" />
        <rect x={100} y={1110} width={240} height={110} fill={v.includes("ngan") ? "#3A2218" : "#9C6A44"} />
        {v.includes("ngan") ? <g><rect x={80} y={1160} width={280} height={100} fill="#9C6A44" /><rect x={96} y={1176} width={248} height={68} fill="#4A3324" /><rect x={100} y={1130} width={240} height={30} fill="#7A4E33" /><ellipse cx={220} cy={1200} rx={14} ry={6} fill="#C9A04A" /></g> : <circle cx={220} cy={1165} r={10} fill="#E3B23C" strokeWidth={3} />}
        <circle cx={220} cy={960} r={10} fill="#E3B23C" strokeWidth={3} />
        {/* ban thờ nhỏ trên nóc tủ: bát hương, lọ hoa, ảnh */}
        <rect x={236} y={640} width={110} height={130} fill="#F2E6C6" />
        <rect x={250} y={654} width={82} height={102} fill="#9FB8C4" />
        <circle cx={291} cy={690} r={16} fill="#F3D7BE" strokeWidth={3} /><path d="M265 740 Q291 702 317 740Z" fill="#F4F1EA" strokeWidth={3} />
        <path d="M120 770 q-6 -60 30 -60 q36 0 30 60Z" fill="#B8322C" />
        <path d="M150 716 v-30 M138 724 v-26 M162 724 v-26" stroke="#7A2018" strokeWidth={4} />
        <rect x={200} y={728} width={26} height={42} rx={6} fill="#3E7A5E" /><circle cx={213} cy={716} r={16} fill="#E7A6B4" strokeWidth={3} />
      </g>
      {/* cũi tre hoặc giường */}
      {v.includes("giuong") ? (
        <g {...S}>
          <rect x={620} y={1110} width={420} height={60} rx={8} fill="#8A5A3A" />
          <rect x={630} y={1070} width={400} height={48} rx={14} fill="#F6F1E4" />
          <rect x={880} y={1030} width={130} height={50} rx={22} fill="#FFFFFF" />
          <rect x={632} y={1170} width={30} height={120} fill="#6E4128" /><rect x={1000} y={1170} width={30} height={120} fill="#6E4128" />
          <rect x={700} y={1040} width={60} height={70} rx={6} fill="#FFFFFF" strokeWidth={3} /><path d="M712 1064 h36 M712 1084 h36" stroke="#C0392B" strokeWidth={4} />
        </g>
      ) : !v.includes("khongCui") ? (
        <g {...S}>
          <rect x={700} y={1010} width={320} height={250} rx={10} fill="#C9A96A" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${722 + i * 40} 1010 V1260`} stroke="#A98648" strokeWidth={5} />)}
          <rect x={700} y={1000} width={320} height={22} rx={8} fill="#8A5A3A" />
          <g transform={`translate(860 1140) rotate(${Math.sin(f / 7) * 2})`}><ellipse rx={92} ry={44} fill="#F7F1E4" /><circle cx={-62} cy={-10} r={30} fill="#F3D7BE" /><path d="M-82 -20 q20 -26 40 -4" fill="none" strokeWidth={3} />{v.includes("khoc") && <path d="M-70 2 q8 8 16 0" strokeWidth={3} />}</g>
        </g>
      ) : null}
      {v.includes("sua") && <g {...S}><rect x={430} y={1160} width={70} height={100} rx={8} fill="#F4F1EA" /><rect x={442} y={1180} width={46} height={40} rx={4} fill="#7FB0D0" /></g>}
      {v.includes("tienBan") && <g><rect x={400} y={1180} width={280} height={80} rx={6} fill="#6E4128" {...S} /><ToTien x={540} y={1170} s={0.5} rot={-6} /></g>}
      {dem && <Toi o={0.5} />}
      {dem && <Glow x={150} y={720} r={260} o={0.26} />}
    </g>
  );
};

/** Xưởng may: đèn tuýp, dãy máy may ở lưng; xe = cửa xưởng bên phải có xe đạp điện; nghi = giờ nghỉ (ghế nhựa, cốc nước). Người ngồi y≈1700 */
const Xuong: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const MayMay: React.FC<{ x: number; y: number }> = ({ x, y }) => (
    <g transform={`translate(${x} ${y})`} {...S}>
      <rect x={-130} y={0} width={260} height={24} fill="#C8B89A" />
      <path d="M-110 24 v150 M110 24 v150" strokeWidth={10} />
      <path d="M-60 0 V-90 H70 Q96 -90 96 -64 V-20 H70 V0Z" fill="#3E5E8C" />
      <rect x={-100} y={-40} width={80} height={40} fill="#5F7FA0" />
      <rect x={-20} y={-150} width={10} height={60} fill="#F2E27D" />
    </g>
  );
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill="#D8D3C4" />
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#9DA3A4" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1330 + i * i * 24 + i * 60} y2={1330 + i * i * 24 + i * 60} stroke="#878D8E" strokeWidth={4} />)}
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      {[160, 540, 920].map((x) => <g key={x}><path d={`M${x} 0 V140`} stroke="#8E8A84" strokeWidth={4} /><rect x={x - 120} y={140} width={240} height={22} rx={8} fill="#F4F6F2" {...S} strokeWidth={3} /><ellipse cx={x} cy={170} rx={190} ry={60} fill="#FFFFFF" opacity={0.28} /></g>)}
      <rect x={0} y={330} width={W} height={200} fill="#C6C0AE" />
      {[80, 300, 520, 740].map((x, i) => <rect key={x} x={x} y={360} width={70} height={140} rx={8} fill={["#5F7FA0", "#B5605E", "#8E5A9A", "#3E7A5E"][i]} {...S} strokeWidth={3} />)}
      {[200, 540, 880].map((x) => <MayMay key={x} x={x} y={1060} />)}
      <circle cx={540} cy={40} r={60} fill="#B9C1C6" {...S} strokeWidth={3} transform={`rotate(${f * 12} 540 40)`} />
      {v.includes("xe") && <g><rect x={880} y={500} width={200} height={760} fill="#EAD9AE" {...S} /><XeDien x={990} y={1300} s={0.62} /></g>}
      {v.includes("nghi") && <g {...S}><rect x={760} y={1500} width={110} height={110} rx={10} fill="#C0392B" /><path d="M770 1610 v70 M860 1610 v70" strokeWidth={8} /><rect x={800} y={1450} width={34} height={52} rx={6} fill="#CFE6EC" strokeWidth={3} /></g>}
    </g>
  );
};

/** Sân điện ban đêm, tàn canh: bàn gỗ bên phải (bộ ấm chén đặt bằng front amChen@1500), bóng đèn vàng, mái điện phía sau */
const San: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#1B2440" />
      <circle cx={180} cy={240} r={70} fill="#EADFB6" opacity={0.9} />
      <g {...S}>
        <rect x={160} y={520} width={760} height={740} fill="#2F5C68" />
        <path d="M80 540 Q540 300 1000 540 L960 570 H120Z" fill="#8E3024" />
        <rect x={420} y={760} width={240} height={500} fill="#1E3F4A" />
        <Glow x={540} y={1000} r={200} c="#FFC56A" o={0.3} />
        <rect x={300} y={600} width={480} height={60} fill="#E3B23C" />
      </g>
      <rect y={1260} width={W} height={660} fill="#6E6660" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1320 + i * i * 24 + i * 60} y2={1320 + i * i * 24 + i * 60} stroke="#5A534E" strokeWidth={4} />)}
      <line x1={0} x2={W} y1={1260} y2={1260} stroke={LINE} strokeWidth={5} />
      <path d="M0 440 Q540 470 1080 440" stroke="#2B2233" strokeWidth={5} fill="none" />
      <g transform="translate(560 452)"><path d="M0 0 V60" stroke="#2B2233" strokeWidth={5} /><Glow x={0} y={100} r={260} o={0.2 + Math.sin(f / 11) * 0.02} /><circle cy={82} r={24} fill="#FFE9A8" {...S} strokeWidth={3} /></g>
      <g {...S}><rect x={700} y={1500} width={380} height={34} fill="#8A5434" /><path d="M740 1534 v180 M1040 1534 v180" strokeWidth={22} /></g>
      <Toi o={0.2} />
    </g>
  );
};

/** Cửa hàng xe cũ ban ngày: biển "MUA BÁN XE CŨ", dãy xe máy, xe đạp điện của Thúy dựng trước (xe) */
const CuaHang: React.FC<{ v: string[] }> = ({ v }) => (
  <g>
    <rect width={W} height={H} fill="#E6DDC6" />
    <rect y={1260} width={W} height={660} fill="#A8A29A" />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1320 + i * i * 24 + i * 60} y2={1320 + i * i * 24 + i * 60} stroke="#8E8880" strokeWidth={4} />)}
    <g {...S}>
      <rect x={60} y={420} width={960} height={840} fill="#BFC9C4" />
      <rect x={60} y={420} width={960} height={140} fill="#C0392B" />
      <Chu x={540} y={520} s={78} c="#FBEFDC" w={900}>MUA BÁN XE CŨ</Chu>
      <rect x={100} y={560} width={880} height={40} fill="#8E8880" />
      {[260, 540, 820].map((x, i) => <g key={x} transform={`translate(${x} 1200) scale(0.72)`}>{[-120, 120].map((k) => <circle key={k} cx={k} cy={-60} r={60} fill="#2A2A30" />)}<path d="M-110 -120 L-40 -200 H60 L120 -120 L60 -72 H-40Z" fill={["#3E5E8C", "#E3B23C", "#4A4452"][i]} /><rect x={-20} y={-230} width={90} height={26} rx={10} fill="#2A2A30" /></g>)}
    </g>
    <line x1={0} x2={W} y1={1260} y2={1260} stroke={LINE} strokeWidth={5} />
    {v.includes("xe") && <XeDien x={330} y={1560} s={1} />}
  </g>
);

/** Đường khu công nghiệp: nhà xưởng tôn lam mái răng cưa, ống khói, hàng rào lưới, cột đèn. suong = sương mù sáng mùa đông; xeDap = xe đạp cũ dựng bên phải */
const Duong: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const suong = v.includes("suong");
  return (
    <g>
      <rect width={W} height={H} fill={suong ? "#C9D1D6" : "#E4E0CC"} />
      {!suong && <circle cx={860} cy={260} r={70} fill="#F8E3A0" />}
      <g {...S}>
        <rect x={0} y={700} width={W} height={400} fill={suong ? "#7E95A3" : "#5F8AA8"} />
        <path d="M0 700 L90 560 L180 700 L270 560 L360 700 L450 560 L540 700 L630 560 L720 700 L810 560 L900 700 L990 560 L1080 700Z" fill={suong ? "#6E8594" : "#4F7A98"} />
        <rect x={860} y={380} width={60} height={320} fill="#7A6E64" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={60 + i * 170} y={820} width={110} height={120} fill={suong ? "#A9B8C1" : "#BFE0EA"} strokeWidth={3} />)}
        <path d="M0 1100 h1080" stroke="#4A4452" strokeWidth={8} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${i * 135} 1100 V1240`} stroke="#4A4452" strokeWidth={4} />)}
        {[1, 3, 5, 7].map((i) => <path key={i} d={`M${i * 135} 1100 l135 140 M${i * 135 + 135} 1100 l-135 140`} stroke="#6E6660" strokeWidth={2} />)}
        <path d="M120 1240 V560" stroke="#4A4452" strokeWidth={10} /><path d="M120 560 h70" stroke="#4A4452" strokeWidth={10} /><rect x={180} y={548} width={44} height={22} rx={8} fill="#FFE9A8" strokeWidth={3} />
      </g>
      <rect y={1240} width={W} height={680} fill="#7A7F84" />
      <line x1={0} x2={W} y1={1240} y2={1240} stroke={LINE} strokeWidth={5} />
      <path d="M0 1480 Q540 1520 1080 1480" stroke="#D8D8D0" strokeWidth={6} fill="none" strokeDasharray="60 50" />
      {!suong && <Glow x={860} y={260} r={200} c="#F8E3A0" o={0.2} />}
      {v.includes("xeDap") && <XeDap x={860} y={1700} s={0.95} />}
      {suong && [0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={540 + Math.sin(f / 80 + k * 1.7) * 220 + (k % 2 ? 260 : -260)} cy={900 + k * 170} rx={520} ry={70 + k * 10} fill="#E8EDF0" opacity={0.55} />)}
      {suong && <rect width={W} height={H} fill="#DDE4E8" opacity={0.18} />}
    </g>
  );
};

/** Ảnh cận (chữ sau "vat"): ca · gio · trap · tay · chia · chiaGio · ngan · tienTay · so · kep */
const VAT: Record<string, React.FC> = {
  // tờ tiền trên nền gạch hoa, bút chì vẽ con cá từ từ (cảnh 4)
  ca: () => {
    const f = useCurrentFrame();
    const p = interpolate(f, [8, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g>
        <rect width={W} height={H} fill="#B8A58C" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${i * 420 + 100} h1080 M${i * 270} 0 v1920`} stroke="#9E8B72" strokeWidth={5} />)}
        <ellipse cx={560} cy={920} rx={420} ry={240} fill="#000" opacity={0.12} />
        <ToTien x={540} y={880} s={2.3} rot={-8} ca={p} />
        <g transform={`translate(${540 + (-40 + p * 150) * 2.3 * 0.98} ${880 + (p < 0.5 ? -30 : 20) * 2.3}) rotate(-50)`} {...S}>
          <rect x={-14} y={-20} width={28} height={300} fill="#F2C14E" /><path d="M-14 -20 L0 -60 L14 -20Z" fill="#F3D7BE" /><path d="M-5 -46 L0 -60 L5 -46Z" fill={LINE} /><rect x={-14} y={250} width={28} height={30} fill="#E7A6B4" />
        </g>
      </g>
    );
  },
  // tay áo trắng giơ tờ tiền có con cá giữa điện tối (cảnh 1, 21; bìa `bo: duoi`, hình ở nửa trên)
  gio: () => {
    const f = useCurrentFrame();
    const r = Math.sin(f / 13) * 1.2;
    return (
      <g>
        <defs><radialGradient id="rutTienGio" cx="50%" cy="40%" r="70%"><stop offset="0%" stopColor="#3D6B74" /><stop offset="100%" stopColor="#0E1A20" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#rutTienGio)" />
        {[120, 960].map((x) => <g key={x}><Glow x={x} y={1500} r={140} o={0.18} /><Candle x={x} y={1560} seed={x % 7} /></g>)}
        <Glow x={540} y={780} r={420} c="#FFE9A8" o={0.16} />
        <g transform={`rotate(${r} 560 1000)`}>
          <Tay x={600} y={1010} ao="#F4F1EA" da="#F3D7BE" rot={-10} dai={960} w={170} />
          <ToTien x={530} y={800} s={2.4} rot={8} ca={1} />
        </g>
      </g>
    );
  },
  // tráp mở, hai tay áo trắng lật từng tờ, tờ có cá nhấc lên (cảnh 20)
  trap: () => {
    const f = useCurrentFrame();
    const lat = Math.max(0, Math.sin(f / 9)) * 40;
    const len = interpolate(f, [70, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g>
        <defs><radialGradient id="rutTienTrap" cx="50%" cy="45%" r="68%"><stop offset="0%" stopColor="#6E4128" /><stop offset="100%" stopColor="#1A1210" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#rutTienTrap)" />
        <rect x={0} y={1200} width={W} height={720} fill="#C9A96A" opacity={0.35} />
        <Trap x={540} y={1240} s={2.6} mo />
        <ToTien x={560 - len * 20} y={880 - len * 330} s={1.5} rot={-6 + lat * 0.4 - len * 14} ca={len} />
        <Tay x={300} y={1150 - (len < 1 ? lat * 2 : 0)} ao="#F4F1EA" da="#F3D7BE" rot={22} dai={820} w={160} />
        {/* tay phải nhấc tờ có cá lên theo tờ tiền */}
        <Tay x={800 - len * 200} y={1130 - (len < 1 ? lat : 0) - len * 440} ao="#F4F1EA" da="#F3D7BE" rot={-24 + len * 14} dai={820 + len * 400} w={160} />
      </g>
    );
  },
  // tay áo trắng đặt tờ cá vào hai bàn tay ngửa áo xanh công nhân (cảnh 22)
  tay: () => {
    const f = useCurrentFrame();
    const d = interpolate(f, [0, 50], [0, 1], { extrapolateRight: "clamp" });
    return (
      <g>
        <defs><radialGradient id="rutTienTay" cx="50%" cy="50%" r="70%"><stop offset="0%" stopColor="#3D6B74" /><stop offset="100%" stopColor="#0E1A20" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#rutTienTay)" />
        <rect x={0} y={1300} width={W} height={620} fill="#D4B46E" opacity={0.35} />
        <Tay x={420} y={1180} ao="#4F7FB0" da="#E8C3A0" rot={14} dai={820} w={150} mo />
        <Tay x={660} y={1180} ao="#4F7FB0" da="#E8C3A0" rot={-14} dai={820} w={150} mo />
        <Tay x={620 - d * 40} y={560 + d * 300} ao="#F4F1EA" da="#F3D7BE" rot={160} dai={760} w={160} />
        <ToTien x={560 - d * 20} y={760 + d * 300} s={1.6} rot={-6} ca={1} />
      </g>
    );
  },
  // chùm chìa khóa trên bàn gỗ, một chìa nhỏ buộc dây đỏ (cảnh 9)
  chia: () => (
    <g>
      <rect width={W} height={H} fill="#8A5A3A" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${i * 330 + 60} q540 ${(i % 2 ? 40 : -40)} 1080 0`} stroke="#6E4128" strokeWidth={8} fill="none" />)}
      <ellipse cx={560} cy={1000} rx={360} ry={160} fill="#000" opacity={0.16} />
      <g transform="translate(540 940)" {...S}>
        <circle r={70} fill="none" strokeWidth={22} stroke="#8E8A88" /><circle r={70} fill="none" strokeWidth={10} />
        {[[-40, 20, "#A9A6A3"], [20, 70, "#A9A6A3"], [-120, -30, "#7F7C79"]].map(([a, b, c], i) => (
          <g key={i} transform={`rotate(${a as number})`}><rect x={-22} y={60} width={44} height={230 + (b as number)} rx={14} fill={c as string} /><rect x={6} y={200} width={30} height={22} fill={c as string} /><rect x={6} y={240} width={24} height={22} fill={c as string} /></g>
        ))}
        <g transform="rotate(130)">
          <path d="M0 60 q60 90 40 230" stroke="#C0392B" strokeWidth={9} fill="none" />
          <g transform="translate(40 290) rotate(20)"><circle r={28} fill="none" strokeWidth={14} stroke="#E3B23C" /><circle r={28} fill="none" strokeWidth={6} /><rect x={-9} y={20} width={18} height={110} rx={6} fill="#E3B23C" /><rect x={9} y={100} width={18} height={14} fill="#E3B23C" /><rect x={9} y={120} width={14} height={12} fill="#E3B23C" /></g>
        </g>
      </g>
    </g>
  ),
  // tay áo tím than của Hoạt giơ chùm chìa, chìa nhỏ dây đỏ đung đưa (cảnh 24)
  chiaGio: () => {
    const f = useCurrentFrame();
    const sw = Math.sin(f / 10) * 8;
    return (
      <g>
        <defs><radialGradient id="rutTienChia" cx="50%" cy="40%" r="70%"><stop offset="0%" stopColor="#3D6B74" /><stop offset="100%" stopColor="#0E1A20" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#rutTienChia)" />
        <Glow x={540} y={760} r={360} c="#FFE9A8" o={0.14} />
        <Tay x={560} y={1000} ao="#5A4A7A" da="#E2BE9C" rot={-6} dai={960} w={170} />
        <g transform="translate(560 900)" {...S}>
          <circle r={50} fill="none" strokeWidth={16} stroke="#8E8A88" /><circle r={50} fill="none" strokeWidth={7} />
          {[[150, "#A9A6A3"], [200, "#7F7C79"]].map(([a, c], i) => <g key={i} transform={`rotate(${a as number})`}><rect x={-16} y={44} width={32} height={170} rx={10} fill={c as string} /><rect x={4} y={150} width={22} height={16} fill={c as string} /></g>)}
          <g transform={`rotate(${sw})`}>
            <path d="M0 50 q30 60 20 190" stroke="#C0392B" strokeWidth={8} fill="none" />
            <g transform="translate(20 250)"><circle r={26} fill="none" strokeWidth={13} stroke="#E3B23C" /><circle r={26} fill="none" strokeWidth={6} /><rect x={-8} y={18} width={16} height={100} rx={5} fill="#E3B23C" /><rect x={8} y={90} width={16} height={12} fill="#E3B23C" /><rect x={8} y={108} width={12} height={10} fill="#E3B23C" /></g>
          </g>
        </g>
      </g>
    );
  },
  // ngăn tủ kéo ra, trống (cảnh 9)
  ngan: () => (
    <g>
      <rect width={W} height={H} fill="#6E4128" />
      <rect x={120} y={360} width={840} height={1200} fill="#8A5A3A" {...S} />
      <path d="M120 360 L200 440 V1480 L120 1560Z M960 360 L880 440 V1480 L960 1560Z" fill="#5A3A24" {...S} />
      <rect x={200} y={440} width={680} height={1040} fill="#4A3324" {...S} />
      {[0, 1, 2].map((i) => <path key={i} d={`M200 ${700 + i * 260} h680`} stroke="#3A2218" strokeWidth={4} />)}
      <circle cx={540} cy={1560} r={36} fill="#E3B23C" {...S} />
      <g transform="translate(640 1180) rotate(-20)" {...S}><rect x={-80} y={-14} width={160} height={28} rx={8} fill="#2A2A30" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-70 + i * 22} 14 v30`} strokeWidth={4} />)}</g>
      <circle cx={360} cy={900} r={22} fill="#C9A04A" {...S} strokeWidth={3} /><circle cx={410} cy={930} r={22} fill="#C9A04A" {...S} strokeWidth={3} />
      <rect x={300} y={1300} width={120} height={60} rx={6} fill="#F2E6C6" {...S} strokeWidth={3} />
    </g>
  ),
  // tờ cá nằm trong lòng bàn tay ngửa của Thúy, run nhẹ (cảnh 25)
  tienTay: () => {
    const f = useCurrentFrame();
    const r = Math.sin(f / 4) * 1.5;
    return (
      <g>
        <defs><radialGradient id="rutTienTienTay" cx="50%" cy="50%" r="70%"><stop offset="0%" stopColor="#3D6B74" /><stop offset="100%" stopColor="#0E1A20" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#rutTienTienTay)" />
        <rect x={0} y={1300} width={W} height={620} fill="#D4B46E" opacity={0.3} />
        <g transform={`translate(${r} 0)`}>
          <Tay x={430} y={1100} ao="#4F7FB0" da="#E8C3A0" rot={12} dai={860} w={150} mo />
          <Tay x={650} y={1100} ao="#4F7FB0" da="#E8C3A0" rot={-12} dai={860} w={150} mo />
          <ToTien x={540} y={980} s={1.7} rot={-5} ca={1} />
        </g>
      </g>
    );
  },
  // sổ hội mở, bà Rậm gạch dòng "lệ năm trăm" (cảnh 26)
  so: () => {
    const f = useCurrentFrame();
    const g = interpolate(f, [20, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const dong = ["Hợp . . . . . . . 500", "Thúy (nhà Hoạt) . . 500", "Mai . . . . . . . 500", "Bà Lũy . . . . . 500"];
    return (
      <g>
        <rect width={W} height={H} fill="#8A5A3A" />
        <g transform="translate(540 960) rotate(-3)" {...S}>
          <rect x={-420} y={-540} width={840} height={1080} rx={10} fill="#F2E6C6" />
          <path d="M0 -540 V540" strokeWidth={3} />
          {[-440, -340, -240, -140, -40, 60, 160, 260, 360, 460].map((y) => <path key={y} d={`M-390 ${y} H-30 M30 ${y} H390`} stroke="#C9B48E" strokeWidth={3} />)}
          <Chu x={-210} y={-470} s={38} w={700} a="middle">GIÁ CÔ BƠ</Chu>
          {dong.map((d, i) => <Chu key={i} x={-390} y={-360 + i * 100} s={34} w={600} a="start" i>{d}</Chu>)}
          <Chu x={210} y={-470} s={38} w={700}>LỆ CỦA HỘI</Chu>
          <Chu x={30} y={-360} s={34} w={600} a="start" i>Giá Cô Bơ:</Chu>
          <Chu x={30} y={-260} s={34} w={600} a="start" i>mỗi người 500.000</Chu>
          <path d={`M24 -380 L${24 + 360 * g} ${-380 + 150 * g}`} stroke="#C0392B" strokeWidth={10} strokeLinecap="round" />
          <path d={`M24 -230 L${24 + 360 * g} ${-230 - 150 * g}`} stroke="#C0392B" strokeWidth={10} strokeLinecap="round" />
          {g >= 1 && <Chu x={210} y={-120} s={34} c="#C0392B" w={700} i>có bao nhiêu đặt bấy nhiêu</Chu>}
        </g>
      </g>
    );
  },
  // sổ tay nhỏ của Thúy, tờ cá kẹp bên trong (cảnh 27)
  kep: () => (
    <g>
      <rect width={W} height={H} fill="#4F7FB0" />
      <ellipse cx={560} cy={1000} rx={420} ry={240} fill="#000" opacity={0.18} />
      <g transform="translate(540 940) rotate(4)" {...S}>
        <rect x={-360} y={-440} width={720} height={880} rx={14} fill="#3E7A5E" />
        <rect x={-330} y={-410} width={660} height={820} rx={8} fill="#F2E6C6" />
        {[-320, -220, -120, -20, 80, 180, 280].map((y) => <path key={y} d={`M-300 ${y} H300`} stroke="#C9B48E" strokeWidth={3} />)}
        <ToTien x={0} y={-60} s={1.9} rot={-6} ca={1} />
      </g>
    </g>
  ),
};

const BG: React.FC<{ variant?: string }> = ({ variant = "dien" }) => {
  const v = variant.split(/\s+/);
  switch (v[0]) {
    case "dien": return <Dien v={v} />;
    case "tro": return <Tro v={v} />;
    case "xuong": return <Xuong v={v} />;
    case "san": return <San />;
    case "cuaHang": return <CuaHang v={v} />;
    case "duong": return <Duong v={v} />;
    case "vat": { const O = VAT[v[1]]; if (!O) throw new Error("rutTien vat: " + variant); return <O />; }
    default: throw new Error("rutTien: " + variant);
  }
};

export const CANH: Record<string, BgTap> = {
  rutTien: {
    label: "Tập Tiền đặt lễ rút về mua sữa: điện nhỏ gần khu công nghiệp, nhà trọ hai gian, xưởng may, sân điện, cửa hàng xe cũ, đường khu công nghiệp, ảnh cận tờ 500 nghìn có con cá bút chì (người đứng y≈1660, cỡ 560–680)",
    // chữ đầu = nơi chốn, chữ sau = kiểu. Vd "dien mam", "dien trapMo ca cheoRoi", "tro dem", "tro hien xe", "xuong nghi", "vat gio"
    variants: {
      dien: "điện bà Rậm, tường lam, ban thờ Cô, đèn vàng (mam, mamCao, trap, trapMo, ca, cheoRoi, vang, dan, so)",
      mam: "mâm lễ xếp tiền giữa chiếu (y≈1430)", mamCao: "mâm xếp tiền cao (canh rằm)", trap: "tráp gỗ của hội đóng, cạnh ban (x≈830)", trapMo: "tráp mở, xấp tiền", ca: "tờ có con cá dựng trên tráp mở",
      cheoRoi: "mái chèo bỏ nằm trên chiếu (Cô bỏ chèo)", vang: "tàn canh, điện vắng, tắt bớt nến", dan: "đàn nguyệt dựng ở cột phải", so: "sổ hội mở ở góc trái chiếu",
      tro: "nhà trọ hai gian: tủ gỗ trái (nóc tủ ban thờ nhỏ, đèn dầu đặt front denDauL@800), cũi tre phải (dem, ngan, giuong, khoc, khongCui, sua, tienBan, hien)",
      dem: "ban đêm", ngan: "ngăn kéo tủ mở", giuong: "giường mẹ chồng thay cũi", khoc: "thằng cu trong cũi khóc", khongCui: "bỏ cũi", sua: "hộp sữa dưới sàn", tienBan: "tờ tiền trên bàn thấp giữa nhà",
      hien: "hiên nhà trọ (xe = có xe đạp điện, không xe = chỗ dựng trống; chieu = chiếu Hoạt ngủ hiên)", xe: "có xe đạp điện", chieu: "chiếu ngủ ở hiên",
      xuong: "xưởng may: đèn tuýp, dãy máy may (xe = cửa xưởng có xe đạp điện; nghi = giờ nghỉ)", nghi: "giờ nghỉ, ghế nhựa",
      san: "sân điện đêm tàn canh, bàn gỗ phải (ấm chén đặt front amChen@1500)",
      cuaHang: "cửa hàng xe cũ ban ngày (xe = xe đạp điện của Thúy dựng trước)",
      duong: "đường khu công nghiệp: nhà xưởng tôn, hàng rào (suong = sương mù sáng mùa đông; xeDap = xe đạp cũ của Hoạt bên phải)", suong: "sương mù", xeDap: "xe đạp cũ",
      vat: "ảnh cận, chữ sau là tên", ...Object.fromEntries(Object.keys(VAT).map((k) => [k, "cận: " + k])),
    },
    render: (variant) => <BG variant={variant} />,
  },
};
