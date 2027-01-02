import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { KH, L, LAM, len, Ng, Roi, useNoi, VANG, vach } from "./ChauNuocNguoi";
import { BatHuong, ChauDong, ChieuCoi, Dao, GoiGiay, HopKimChi, SanGach } from "./ChauNuocChung";

/* ĐỀN LÀNG VEN SÔNG (đêm canh hầu): vách gỗ lim nâu đỏ, khám thờ màn lam vén, ngai sơn son không tượng lộ mặt, cột đỏ quấn rồng vàng,
 * sập gỗ trải chiếu viền lam, đèn lồng đỏ. chauNuocDen nhìn vào sập · chauNuocDenCua nhìn ra cửa, sân gạch · chauNuocDenNgoai ngoài đền. */
const GO = "#5A2620", GO2 = "#7A3A2A", DO = "#B8281E";
const DenLong: React.FC<{ x: number; y: number; s?: number; i?: number }> = ({ x, y, s = 1, i = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 24 + i) * 3}) scale(${s})`} strokeLinejoin="round"><path d="M0 -80 V0" stroke={L} strokeWidth={6} /><Quang x={0} y={70} r={200} k={0.8} c="#FF8A4A" /><ellipse cy={70} rx={60} ry={72} fill="#E8382E" stroke={L} strokeWidth={7} />{[-30, 0, 30].map((a) => <path key={a} d={`M${a} 2 Q${a * 1.6} 70 ${a} 138`} stroke="#A81E1E" strokeWidth={4} fill="none" />)}<rect x={-30} y={-6} width={60} height={14} fill={VANG} stroke={L} strokeWidth={4} /><rect x={-30} y={134} width={60} height={14} fill={VANG} stroke={L} strokeWidth={4} /><path d="M-10 148 v40 M0 148 v48 M10 148 v40" stroke={VANG} strokeWidth={5} /></g>; };
const Cot: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 90 }) => <g><R x={x - w / 2} y={-300} w={w} h={y + 300} f={DO} k={11} /><path d={`M${x - w * 0.25} -300 V${y}`} stroke="#E0584A" strokeWidth={10} opacity={0.6} />{vach(4).map((_, i) => <path key={i} d={`M${x - w / 2} ${200 + i * 260} q${w / 2} -60 ${w} 0 q${-w / 2} 60 ${-w} 120`} stroke={VANG} strokeWidth={9} fill="none" />)}<path d={`M${x - w * 0.75} ${y} H${x + w * 0.75} V${y + 50} H${x - w * 0.75}Z`} fill="#8A8278" stroke={L} strokeWidth={9} /></g>;
/** vách, khám, ban, sập. Gốc khung 1080 × 1920; mặt sập y ≈ 1090 */
const Dien: React.FC<{ khongSap?: boolean }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={["#2A0E0E", GO, GO2]} y={1160} />
      {vach(12).map((_, i) => <path key={i} d={`M${-100 + i * 110} 0 V1160`} stroke="#3E1A16" strokeWidth={8} />)}
      {/* cửa võng thếp vàng */}<path d="M120 120 H960 V170 Q840 160 800 230 Q700 180 540 210 Q380 180 280 230 Q240 160 120 170Z" fill={VANG} stroke={L} strokeWidth={8} strokeLinejoin="round" />{vach(9).map((_, i) => <circle key={i} cx={170 + i * 92} cy={150} r={12} fill={DO} stroke={L} strokeWidth={4} />)}
      {/* khám thờ: màn lam vén, ngai son trống, ánh đèn */}<g><R x={260} y={240} w={560} h={520} f="#1A0A0A" k={10} /><Quang x={540} y={520} r={340} k={1} c="#FFC870" /><g transform="translate(540 740)"><path d="M-110 0 V-260 Q-110 -320 -70 -330 H70 Q110 -320 110 -260 V0Z" fill="#C8382E" stroke={L} strokeWidth={8} /><path d="M-90 -250 H90 M-90 -150 H90" stroke={VANG} strokeWidth={8} /><path d="M-70 -330 Q0 -400 70 -330" fill={VANG} stroke={L} strokeWidth={6} /><path d="M-60 -120 H60 V-60 H-60Z" fill="#F4E4B0" stroke={L} strokeWidth={5} /><path d="M-50 -120 Q0 -100 50 -120" stroke={LAM} strokeWidth={10} fill="none" /></g>
        <path d="M260 240 Q330 400 300 760 H260Z" fill={LAM} stroke={L} strokeWidth={7} /><path d="M820 240 Q750 400 780 760 H820Z" fill={LAM} stroke={L} strokeWidth={7} /><path d="M260 240 H820 V300 Q540 330 260 300Z" fill="#2A6AC8" stroke={L} strokeWidth={7} />{vach(10).map((_, i) => <path key={i} d={`M${290 + i * 56} 300 v20`} stroke={VANG} strokeWidth={6} />)}</g>
      {/* ban thờ: hai cây nến, bát hương, mâm quả, đĩa trầu */}<g><path d="M180 760 H900 V810 H180Z" fill={DO} stroke={L} strokeWidth={9} /><path d="M200 810 H880 V990 H200Z" fill="#8A1E18" stroke={L} strokeWidth={9} /><path d="M230 840 H850 M230 960 H850" stroke={VANG} strokeWidth={6} /><BatHuong x={540} y={760} s={0.75} />{[300, 780].map((x, i) => <g key={x}><path d={`M${x - 10} 760 V690 H${x + 10} V760`} fill="#F4F0E0" stroke={L} strokeWidth={4} /><path d={`M${x} 688 q${6 + Math.sin(f / 4 + i) * 4} -16 0 -30 q-6 14 0 30`} fill="#FFB040" /><Quang x={x} y={670} r={90} k={0.8} c="#FFC060" /></g>)}{[[400, "#F2A62E"], [680, "#E8483A"]].map(([x, c]) => <g key={x as number}><ellipse cx={x as number} cy={758} rx={52} ry={10} fill="#E8E4D8" stroke={L} strokeWidth={4} />{[-18, 0, 18].map((a) => <circle key={a} cx={(x as number) + a} cy={738 - Math.abs(a) * -0.4} r={16} fill={c as string} stroke={L} strokeWidth={3} />)}</g>)}</g>
      <DenLong x={80} y={300} i={1} /><DenLong x={1000} y={300} i={3} />
      <Cot x={40} y={1150} /><Cot x={1040} y={1150} />
      {/* sập */}<path d="M150 1000 H930 L990 1110 H90Z" fill="#9A5A30" stroke={L} strokeWidth={10} strokeLinejoin="round" /><ChieuCoi q={[[180, 1008], [900, 1008], [950, 1100], [130, 1100]]} v={LAM} c="#EED89A" n={6} /><path d="M90 1110 H990 V1180 H90Z" fill="#6A3A22" stroke={L} strokeWidth={10} />{vach(8).map((_, i) => <path key={i} d={`M${140 + i * 110} 1124 q30 -12 60 0 q-30 30 -60 40`} stroke={VANG} strokeWidth={5} fill="none" />)}
      <rect x={-300} y={1170} width={1680} height={1000} fill="#3A2420" /><ChieuCoi q={[[60, 1200], [1020, 1200], [1220, 1960], [-140, 1960]]} v="#2E7A5A" c="#E2C884" n={14} />
    </g>
  );
};
const HauDang = () => <g><Ng who="hd1" x={200} y={1090} size={430} p="kneel" seed={2} /><Ng who="hd2" x={880} y={1090} size={430} p="kneel" flip seed={8} /></g>;
const CungVan = () => <g><Ng who="cv" x={90} y={1430} size={560} p="sit" seed={4} /><Ng who="cv2" x={190} y={1330} size={480} p="sit" seed={9} /></g>;
/** giá Quan múa đao trên sập. mua: biên độ múa (0 = đứng yên) */
const GiaQuan: React.FC<{ x: number; y: number; s: number; mua?: number; o?: number; nhin?: number; dao?: number; t?: [number, number]; p?: [number, number] }> = ({ x, y, s, mua = 1, o, nhin = 0, dao, t, p }) => {
  const f = useCurrentFrame(), g = Math.sin(f / 9) * 30 * mua, v = Math.cos(f / 9) * 40 * mua, hs = s / 1.85;
  const tp: [number, number] = t ?? [x - 150 * hs + g * 0.4, y - 380 * hs - v * 0.3], pp: [number, number] = p ?? [x + 170 * hs + g * 0.5, y - 470 * hs + v * 0.5];
  return <g><Roi who="van" x={x + g * 0.15} y={y} s={s} e="determined" mat="mo" mieng="neutral" o={o} nhin={nhin} dau={g * 0.08} ng={g * 0.04} t={tp} p={pp} /><Dao x={pp[0]} y={pp[1]} s={hs * 0.95} r={dao ?? g * 0.6 + 12} /><Roi who="van" x={x + g * 0.15} y={y} s={s} ng={g * 0.04} chiTay t={tp} p={pp} /></g>;
};

const Den: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Den", variant), run = Math.sin(f * 1.4) * 2;
  const tr = has("gan") ? "translate(-260 -620) scale(1.5)" : has("trai") ? "translate(-60 -640) scale(1.5)" : has("phai") ? "translate(-500 -640) scale(1.5)" : has("xa") ? "translate(60 110) scale(0.9)" : undefined;
  const goi = has("goi");
  return (
    <g>
      <g transform={tr}>
        <Dien />
        {/* 23b · cả canh hầu: giá Quan múa đao, bà Mến và tôi ở chiếu bên */}
        {has("chieu") && <g><HauDang /><GiaQuan x={540} y={1090} s={1.85} /><CungVan />{[[330, 1520, 540, 0], [520, 1540, 560, 4], [700, 1520, 540, 7]].map(([x, y, s, i]) => <Ng key={i} who={KH[i]} x={x} y={y} size={s} back p="kneel" seed={i * 3} />)}<Roi who="baMen" x={850} y={1800} s={2.2} quy e="neutral" mat="mo" mieng="neutral" nhin={-6} /><Roi who="toi" x={1010} y={1820} s={2.15} quy e="neutral" mat="mo" mieng="neutral" nhin={-6} /></g>}
        {/* 24 · Tuyên quỳ, đặt chậu trước sập */}
        {has("quy") && <g><HauDang /><GiaQuan x={540} y={1090} s={1.8} mua={0.6} /><CungVan /><ChauDong x={600} y={1330} s={0.7} nuoc="trong" /><Roi who="tuyen" x={380} y={1680} s={2.35} quy e="sad" mat="to" mieng="sad" o={noi} nhin={6} dau={-6} t={[420, 1330]} p={[520, 1320]} /><Roi who="duyenOmQuy" x={880} y={1760} s={2.1} quy e="sad" mat="nham" mieng="sad" cui={12} dau={-14} t={[820, 1560]} p={[900, 1560]} /><HopKimChi x={860} y={1640} s={0.5} /></g>}
        {/* 25 · giá Quan dừng đao, bước xuống */}
        {has("buoc") && <g><HauDang /><CungVan /><ChauDong x={560} y={1430} s={0.72} nuoc="trong" /><GiaQuan x={len(f, 0, 120, 560, 640)} y={len(f, 0, 120, 1090, 1330)} s={len(f, 0, 120, 1.85, 2.15)} mua={0} dao={16} t={[len(f, 0, 120, 450, 510), len(f, 0, 120, 860, 1060)]} p={[len(f, 0, 120, 690, 790), len(f, 0, 120, 900, 1080)]} /><Roi who="tuyen" x={300} y={1760} s={2.3} quy e="surprised" mat="to" mieng="surprised" nhin={6} dau={-8} /></g>}
        {/* 25b · qua vai Duyến tựa cột: giá Quan nhìn hộp kim chỉ */}
        {has("nhin") && <g><ChauDong x={300} y={1420} s={0.6} nuoc="trong" /><Roi who="tuyen" x={190} y={1560} s={1.7} quy e="surprised" mat="to" mieng="surprised" nhin={6} /><GiaQuan x={500} y={1500} s={2.1} mua={0} nhin={7} dao={16} t={[400, 1180]} p={[610, 1190]} /></g>}
        {/* 26 → xem DenCua. 27 · Duyến mở hộp, dốc xuống chiếu */}
        {has("mo") && <g><GiaQuan x={300} y={1420} s={1.95} mua={0} nhin={6} dao={16} t={[200, 1110]} p={[380, 1120]} /><Roi who="tuyen" x={850} y={1540} s={1.9} quy e="surprised" mat="to" mieng="surprised" nhin={-6} /><Roi who="duyenOmQuy" x={560} y={1780} s={2.4} quy e="sad" mat="mo" mieng="sad" cui={14} dau={6} t={[470 + run, 1560]} p={[650 - run, 1540]} /><HopKimChi x={560} y={1640} s={0.7} mo goi r={len(f, 30, 70, 0, 28)} /><Roi who="duyenOmQuy" x={560} y={1780} s={2.4} quy chiTay t={[470 + run, 1560]} p={[650 - run, 1540]} />{f > 60 && vach(6).map((_, i) => <GoiGiay key={i} x={len(f, 60, 90, 640, 600 + i * 50)} y={len(f, 60, 90, 1600, 1700 + (i % 2) * 40)} s={0.5} r={i * 20} />)}</g>}
        {/* 28 · Duyến thú nhận; Tuyên ngồi trân */}
        {has("thu") && <g><GiaQuan x={540} y={1300} s={1.6} mua={0} dao={16} t={[440, 1000]} p={[630, 1010]} /><Roi who="tuyen" x={830} y={1700} s={2.3} quy e="surprised" mat="to" mieng="neutral" nhin={-7} /><Roi who="duyenOmQuy" x={300} y={1720} s={2.4} quy e="cry" mat="khoc" mieng="sad" o={noi} nhin={6} dau={-4} t={[300, 1530]} p={[420, 1500]} /><HopKimChi x={500} y={1780} s={0.6} mo goi />{vach(7).map((_, i) => <GoiGiay key={i} x={440 + r01(i, 3) * 300} y={1790 + r01(i, 5) * 70} s={0.5} r={r01(i, 7) * 60 - 30} />)}</g>}
        {/* 29 · Tuyên ngồi bệt, tay buông thõng */}
        {has("bet") && <g>{!has("gan") && <GiaQuan x={300} y={1230} s={1.5} mua={0} dao={16} t={[220, 1000]} p={[370, 1010]} />}<Roi who="tuyen" x={560} y={1660} s={2.5} quy e="sad" mat="to" mieng="neutral" cui={6} dau={-4} t={[400, 1720]} p={[720, 1720]} them={{ skin: "#E8D4C4" }} />{vach(8).map((_, i) => <GoiGiay key={i} x={330 + r01(i, 3) * 430} y={1780 + r01(i, 5) * 60} s={0.5} r={r01(i, 7) * 60 - 30} />)}</g>}
        {/* 30 · ông Chuẩn đứng dậy từ chiếu dưới */}
        {has("chuan") && <g><HauDang /><GiaQuan x={540} y={1090} s={1.6} mua={0} dao={16} /><Roi who="tuyen" x={300} y={1460} s={1.7} quy e="sad" mat="to" mieng="neutral" /><Roi who="duyenOmQuy" x={480} y={1470} s={1.7} quy e="sad" mat="nham" mieng="sad" cui={10} />{vach(6).map((_, i) => <GoiGiay key={i} x={600 + r01(i, 3) * 200} y={1440 + r01(i, 5) * 40} s={0.38} r={r01(i, 7) * 60} />)}<Roi who="chuan" x={820} y={1820} s={2.5} e="sad" mat="to" mieng="sad" o={noi} nhin={-7} ng={run * 0.7} t={[700, 1500 + run * 3]} p={[900, 1460]} /></g>}
        {/* 31 · bà Mến đặt tay lên vai Duyến, nói với Tuyên */}
        {has("men") && <g><GiaQuan x={300} y={1140} s={1.5} mua={0} dao={16} t={[220, 920]} p={[370, 930]} /><Roi who="tuyen" x={830} y={1720} s={2.3} quy e="sad" mat="mo" mieng="neutral" nhin={-6} cui={6} /><Roi who="duyenOmQuy" x={420} y={1760} s={2.2} quy e="sad" mat="nham" mieng="sad" cui={12} dau={-6} /><Roi who="baMen" x={240} y={1720} s={2.4} e="determined" mat="mo" mieng="neutral" o={noi} nhin={7} t={[170, 1340]} p={[350, 1405]} /></g>}
      </g>
      {has("nhin") && <g>{/* tiền cảnh: cột, Duyến tựa cột ôm hộp (lưng ba phần tư) */}<R x={900} y={-200} w={240} h={2300} f={DO} k={12} /><path d="M950 -200 V2100" stroke="#E0584A" strokeWidth={14} opacity={0.6} /><Roi who="duyenOmQuy" x={820} y={2060} s={3.6} quy e="sad" mat="nham" mieng="sad" nhin={-4} cui={14} dau={-8} t={[720, 1720]} p={[900, 1730]} /><HopKimChi x={810} y={1800} s={0.95} /><Quang x={810} y={1700} r={260} k={0.4 + 0.2 * Math.sin(f / 9)} c="#CFE4FF" /></g>}
      <Oi k={0.45} c="#140404" />
    </g>
  );
};

/* ---------- nhìn ra cửa đền, sân gạch: giá Quan đổ chậu nước ---------- */
const Cua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("DenCua", variant), k = len(f, 10, 40, 0, 1), loang = len(f, 30, 120, 0, 1);
  return (
    <g>
      <Nen c={["#08102A", "#18284A", "#2A3E5E"]} y={1100} />{vach(30).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={r01(i, 3) * 600} r={2 + r01(i, 4) * 3} fill="#FFF8DC" opacity={0.7} />)}
      <path d="M-300 760 Q300 720 700 750 T1380 730 V1100 H-300Z" fill="#14243A" /><path d="M-300 900 H1380 V1100 H-300Z" fill="#1A3656" />
      <SanGach y={1100} c="#9A5A4A" v="#6A3A30" toi={0.25} />
      {/* khung cửa gỗ, đèn lồng */}<path d="M-300 -200 H120 V2200 H-300Z M960 -200 H1380 V2200 H960Z M-300 -200 H1380 V200 H-300Z" fill={GO} stroke={L} strokeWidth={12} /><path d="M120 200 V2200 M960 200 V2200" stroke={VANG} strokeWidth={10} /><DenLong x={200} y={260} s={0.9} /><DenLong x={880} y={260} s={0.9} i={2} />
      {/* bậc cửa */}<path d="M120 1280 H960 V1340 H120Z" fill="#8A8278" stroke={L} strokeWidth={9} />
      {/* nước loang trên gạch */}<g opacity={loang}><ellipse cx={560} cy={1540} rx={80 + loang * 300} ry={30 + loang * 110} fill="#7AA8C8" opacity={0.55} /><ellipse cx={600} cy={1520} rx={40 + loang * 160} ry={14 + loang * 50} fill="#BFE0F0" opacity={0.5} /></g>
      {k > 0 && k < 1 && <path d={`M610 1180 Q${640 + k * 60} ${1250 + k * 60} ${580} ${1500}`} stroke="#CFEFF8" strokeWidth={34 * (1 - k * 0.5)} opacity={0.8} fill="none" strokeLinecap="round" />}
      <g transform={`translate(${580 - k * 20} ${1200}) rotate(${k * 70})`}><ChauDong x={0} y={0} s={0.55} nuoc={k > 0.5 ? "rong" : "trong"} bong={false} /></g>
      <Roi who="van" x={380} y={1720} s={2.5} e="determined" mat="mo" mieng="neutral" o={noi} nhin={6} t={[470, 1210]} p={[680, 1240]} />
      <Roi who="hd1" x={1060} y={1900} s={2.3} quy e="surprised" mat="to" mieng="neutral" nhin={-6} />
      <Oi k={0.5} c="#04081A" />
    </g>
  );
};

/* ---------- ngoài đền, đêm canh hầu: Tuyên bế vợ chạy vào ---------- */
const Ngoai: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 4)) * 12;
  return (
    <g>
      <Nen c={["#060C24", "#16244A", "#2E3E6A"]} y={1150} />{vach(40).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={r01(i, 3) * 600} r={2 + r01(i, 4) * 3} fill="#FFF8DC" opacity={0.6 + 0.3 * Math.sin(f / 11 + i)} />)}
      {/* cây đa */}<g><path d="M-80 1150 Q-60 700 -120 500" stroke={L} strokeWidth={70} fill="none" /><path d="M-80 1150 Q-60 700 -120 500" stroke="#3A2A26" strokeWidth={56} fill="none" /><path d="M-300 600 Q-200 300 100 340 Q260 260 300 420 Q340 560 160 600 Q-40 680 -300 640Z" fill="#14281E" stroke={L} strokeWidth={8} /></g>
      {/* đền: mái cong hai tầng, cổng tam quan nhỏ, đèn lồng */}<g><path d="M200 700 H900 V1150 H200Z" fill="#7A3A2A" stroke={L} strokeWidth={10} /><path d="M140 720 Q120 640 90 620 L250 560 H850 L1010 620 Q980 640 960 720Z" fill="#3A1E1E" stroke={L} strokeWidth={10} strokeLinejoin="round" /><path d="M260 560 Q240 490 210 470 L340 420 H760 L890 470 Q860 490 840 560Z" fill="#4A2424" stroke={L} strokeWidth={10} strokeLinejoin="round" />{[90, 1010, 210, 890].map((x, i) => <path key={i} d={`M${x} ${i < 2 ? 620 : 470} q${x < 540 ? -20 : 20} -40 ${x < 540 ? -10 : 10} -70`} stroke={L} strokeWidth={10} fill="none" />)}
        <R x={420} y={820} w={240} h={330} f="#FFC060" k={10} /><Quang x={540} y={980} r={500} k={1} c="#FFA040" />{[300, 780].map((x) => <R key={x} x={x - 60} y={840} w={120} h={160} f="#FFB050" k={8} />)}<DenLong x={330} y={740} s={0.7} /><DenLong x={750} y={740} s={0.7} i={2} /></g>
      <SanGach y={1150} c="#8A5444" v="#5A3028" toi={0.35} />
      <path d="M440 1150 L300 2000 H780 L640 1150Z" fill="#FFB050" opacity={0.15} />
      <g transform={`translate(0 ${-b * 0.4})`}><Roi who="tuyen" x={540} y={1760} s={2.3} e="sad" mat="to" mieng="sad" t={[460, 1240]} p={[640, 1240]} /><g transform="rotate(84 380 1250)"><Roi who="duyenOm" x={380} y={1250} s={1.9} e="sad" mat="nham" mieng="sad" khongT khongP /></g><Roi who="tuyen" x={540} y={1760} s={2.3} chiTay t={[460, 1240]} p={[640, 1240]} /></g>
      <Oi k={0.5} c="#02040E" />
    </g>
  );
};

export const DEN_BG: Record<string, BgTap> = {
  chauNuocDen: { label: "Đền làng ven sông đêm canh hầu: khám màn lam, ngai son, cột đỏ rồng vàng, sập chiếu viền lam (người vẽ sẵn)", variants: { chieu: "cả canh hầu, giá Quan Tuần Tranh múa đao, bà Mến và người kể ở chiếu bên", quy: "Tuyên quỳ đặt chậu trước sập", noi: "người nói mấp máy theo giọng", buoc: "giá Quan dừng đao bước xuống", nhin: "qua vai Duyến tựa cột, giá Quan nhìn hộp kim chỉ", mo: "Duyến mở hộp kim chỉ dốc ra chiếu", thu: "Duyến thú nhận", bet: "Tuyên ngồi bệt, tay buông", chuan: "ông Chuẩn đứng dậy", men: "bà Mến đặt tay lên vai Duyến", gan: "gần", xa: "xa" }, render: (v) => <Den variant={v} /> },
  chauNuocDenCua: { label: "Cửa đền nhìn ra sân gạch đêm: giá Quan đổ chậu nước ra sân (noi = giá Quan nói)", variants: { do: "đổ chậu", noi: "giá Quan nói" }, render: (v) => <Cua variant={v} /> },
  chauNuocDenNgoai: { label: "Ngoài đền làng đêm canh hầu, cây đa, đèn lồng; Tuyên bế vợ chạy vào", outdoor: true, render: (v) => <Ngoai variant={v} /> },
};
