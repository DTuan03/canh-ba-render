import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { LANH, LANH_D, Nen, Oi, Quang, r01, Rem, ThoiSon, useHas, Vali, L } from "./TrongGuongChung";
import { clampX, Roi, SON_DO, SON_NHAT, vach } from "./TrongGuongNguoi";

/* NHÀ TANG LỄ (dựng, không gắn tên): phòng trắng xám lạnh, đèn tuýp, rèm vải, kệ hoa cúc trắng; hành lang dài gạch men, dãy ghế chờ; cổng ngoài cuối thu, cây trụi lá.
 * KHÔNG vẽ thi hài: chỉ tấm rèm, bàn tay (ở TrongGuongCan). */
const Tuong: React.FC<{ y: number }> = ({ y }) => <g><Nen c={["#C4CED4", "#DCE4E6", "#CFD8DC"]} y={y} /><rect x={-300} y={y - 260} width={1680} height={260} fill="#A9BEC0" /><path d={`M-300 ${y - 260} H1380`} stroke="#7E969A" strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 130} ${y - 256} V${y}`} stroke="#94AAAE" strokeWidth={3} />)}<rect x={-300} y={y} width={1680} height={1500} fill="#B9C3C4" />{vach(7).map((_, i) => <path key={i} d={`M-300 ${y + 24 + i * i * 20} H1380`} stroke="#96A4A6" strokeWidth={3} />)}{vach(12).map((_, i) => <path key={i} d={`M${50 + i * 90} ${y} L${-900 + i * 260} 2300`} stroke="#96A4A6" strokeWidth={3} opacity={0.7} />)}</g>;
const Tuyp: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 420 }) => { const f = useCurrentFrame(), n = Math.sin(f / 2.1) * Math.sin(f / 23) > 0.75 ? 0.55 : 1; return <g><rect x={x - w / 2} y={y - 16} width={w} height={32} rx={8} fill="#8C989E" stroke={L} strokeWidth={4} /><rect x={x - w / 2 + 16} y={y + 10} width={w - 32} height={18} rx={9} fill="#F6FFFF" stroke={L} strokeWidth={3} opacity={n} /><Quang x={x} y={y + 40} r={620} k={0.6 * n} c="#E4F6FF" /></g>; };
const HoaCuc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-40 0 L-52 -110 H52 L40 0Z" fill="#6E8FA4" stroke={L} strokeWidth={5} />{[[-50, -190], [0, -230], [52, -186], [-24, -150], [28, -146]].map(([a, b], i) => <g key={i}><path d={`M0 -108 L${a} ${b}`} stroke="#4E7A4A" strokeWidth={6} />{vach(10).map((_, k) => <ellipse key={k} cx={a} cy={b - 20} rx={8} ry={19} fill="#FBFBF4" stroke={L} strokeWidth={2} transform={`rotate(${k * 36} ${a} ${b})`} />)}<circle cx={a} cy={b} r={11} fill="#EBC94A" stroke={L} strokeWidth={2.4} /></g>)}</g>;
/** hành lang hun hút: điểm tụ (540,800), cửa sáng cuối */
const HanhLang: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g strokeLinejoin="round">
  <rect x={-300} y={-300} width={1680} height={2600} fill="#C8D2D6" /><path d="M-300 -300 L380 620 H700 L1380 -300Z" fill="#B4C0C6" /><path d="M-300 -300 L380 620 V1010 L-300 2100Z" fill={LANH} stroke={L} strokeWidth={5} /><path d="M1380 -300 L700 620 V1010 L1380 2100Z" fill="#CBD5DA" stroke={L} strokeWidth={5} />
  <path d="M-300 1420 L380 870 V1010 L-300 2100Z" fill="#9FB6B8" /><path d="M1380 1420 L700 870 V1010 L1380 2100Z" fill="#93ABAE" /><path d="M380 1010 H700 L1380 2100 V2400 H-300 V2100Z" fill="#AEB9BA" />{vach(8).map((_, i) => { const t = (i / 8) ** 2; return <path key={i} d={`M${380 - 680 * t} ${1010 + 1090 * t} H${700 + 680 * t}`} stroke="#8D9B9D" strokeWidth={3 + t * 4} />; })}{vach(5).map((_, i) => <path key={i} d={`M${380 + i * 80} 1010 L${-300 + i * 420} 2100`} stroke="#8D9B9D" strokeWidth={3} />)}
  <rect x={380} y={620} width={320} height={390} fill="#EEF6F8" stroke={L} strokeWidth={5} /><path d="M540 620 V1010" stroke="#8CA0A8" strokeWidth={6} /><Quang x={540} y={800} r={460} k={0.9} c="#FFFFFF" />
  {[[0.35, 0], [0.75, 0]].map(([t], i) => { const x = 380 - 680 * t; return <g key={i}><path d={`M${x - 20} ${1010 + 1090 * t - 30} V${620 - 400 * t * 0.9} L${x + 150 * t + 40} ${620 - 200 * t + 30} V${1010 + 760 * t - 20}Z`} fill="#7E98A2" stroke={L} strokeWidth={5} /></g>; })}
  {vach(3).map((_, i) => { const t = 0.16 + i * 0.24, w = 60 + t * 190; return <g key={i}><rect x={540 - w} y={600 - 620 * t} width={w * 2} height={12 + t * 22} fill="#F8FFFF" stroke={L} strokeWidth={4} /><Quang x={540} y={620 - 620 * t} r={200 + t * 300} k={0.5} c="#E8F8FF" /></g>; })}
  {/* dãy ghế chờ bên phải */}{vach(3).map((_, i) => { const t = 0.2 + i * 0.22, x = 700 + 680 * t, y = 1010 + 1090 * t, k = 0.5 + t * 1.6; return <g key={i} transform={`translate(${x - 70 * k} ${y - 20}) scale(${k})`}><path d="M-30 0 V-50 M40 0 V-50" stroke={L} strokeWidth={8} /><path d="M-46 -50 H56 L44 -72 H-34Z" fill="#4E7E98" stroke={L} strokeWidth={4} /><path d="M30 -72 L44 -150 H62 L54 -52Z" fill="#4E7E98" stroke={L} strokeWidth={4} /></g>; })}
  {children}
</g>;
const Ngoai: React.FC<{ children?: React.ReactNode }> = ({ children }) => { const f = useCurrentFrame(); return <g strokeLinejoin="round"><Nen c={["#8E9CB0", "#B8C0C8", "#D8D4C8"]} y={1300} /><Quang x={800} y={420} r={520} k={0.5} c="#FFF6DC" />
  <rect x={150} y={640} width={780} height={640} fill="#D3D8D6" stroke={L} strokeWidth={6} /><path d="M110 640 H970 L930 560 H150Z" fill="#7C8890" stroke={L} strokeWidth={6} /><rect x={250} y={690} width={580} height={96} fill="#3E5360" stroke={L} strokeWidth={5} /><text x={540} y={758} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={56} fill="#F2F4F0" textAnchor="middle" letterSpacing={6}>NHÀ TANG LỄ</text>
  <rect x={410} y={850} width={260} height={430} fill="#1F2C36" stroke={L} strokeWidth={6} /><path d="M540 850 V1280" stroke="#4A5C68" strokeWidth={6} /><rect x={420} y={860} width={114} height={410} fill="#8FB4C4" opacity={0.35} />{[210, 720].map((x) => <g key={x}><rect x={x} y={880} width={150} height={200} fill="#5E7884" stroke={L} strokeWidth={5} /><path d={`M${x + 75} 880 V1080 M${x} 980 H${x + 150}`} stroke={L} strokeWidth={4} /></g>)}
  <path d="M-300 1280 H1380 V2300 H-300Z" fill="#8F9088" stroke={L} strokeWidth={5} /><path d="M380 1284 L120 2300 H960 L700 1284Z" fill="#A9A99E" />{vach(16).map((_, i) => <path key={i} d={`M${r01(i, 91) * 1080} ${1330 + r01(i, 92) * 520} q14 -16 28 0 q-14 12 -28 0Z`} fill={["#B8743A", "#8E5A34", "#C89A4A"][i % 3]} stroke={L} strokeWidth={2} />)}
  {/* cây trụi lá */}{([[40, 1420, 1], [1010, 1360, 0.8]] as const).map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={L} strokeLinecap="round"><path d="M0 0 Q-10 -300 10 -520 M4 -300 Q-90 -420 -120 -600 M8 -380 Q90 -480 130 -680 M10 -520 Q-20 -640 -10 -780 M-70 -430 Q-150 -470 -190 -560 M70 -470 Q150 -510 190 -600" strokeWidth={34} /><path d="M0 0 Q-10 -300 10 -520 M4 -300 Q-90 -420 -120 -600 M8 -380 Q90 -480 130 -680 M10 -520 Q-20 -640 -10 -780 M-70 -430 Q-150 -470 -190 -560 M70 -470 Q150 -510 190 -600" stroke="#6E5444" strokeWidth={22} /></g>)}
  {vach(7).map((_, i) => { const t = ((f * 1.6 + i * 60) % 420) / 420; return <path key={i} transform={`translate(${120 + i * 140 + Math.sin(f / 14 + i) * 40} ${600 + t * 900}) rotate(${f * 3 + i * 50})`} d="M-14 0 Q0 -14 14 0 Q0 12 -14 0Z" fill="#C2843E" stroke={L} strokeWidth={2} />; })}
  {children}</g>; };
const TangBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  if (has("cong")) return <g><Ngoai /><Oi k={0.45} /></g>;
  // Hân đứng bên rèm, vali mở trên bàn thấp
  if (has("rem")) return <g><Tuong y={1240} /><Tuyp x={400} y={250} />
    <Rem x={470} y={420} w={640} h={960} /><Rem x={-60} y={420} w={120} h={900} c="#DCE6E8" />
    <HoaCuc x={130} y={1290} s={1.1} /><Roi who="han" x={330} y={1680} s={2.05} e="neutral" mat="xuong" nhin={6} dau={6} t={[270, 1400]} p={[470, 1240]} gt={1} gp={-1} dai={62} />
    <Oi k={0.4} c="#182430" /></g>;
  // Hân cầm hai thỏi son, hỏi người nhà ở cửa
  if (has("hoi")) return <g><Tuong y={1260} /><g><rect x={610} y={420} width={420} height={840} fill="#8FA6B0" stroke={L} strokeWidth={6} /><rect x={650} y={460} width={340} height={800} fill="#E6EFF2" stroke={L} strokeWidth={4} /><Quang x={820} y={800} r={420} k={0.7} c="#FFFFFF" /></g><Tuyp x={330} y={240} />
    <HoaCuc x={80} y={1310} s={0.9} />
    <Roi who="han" x={420} y={1860} s={2.7} e="sad" mieng="neutral" mat="mo" nhin={7} dau={4} khongT khongP />
    <ThoiSon x={232} y={1330} s={0.66} r={-8} mau="#C2405A" /><ThoiSon x={612} y={1330} s={0.66} r={8} mau={SON_NHAT} />
    <Roi who="han" x={420} y={1860} s={2.7} chiTay t={[236, 1326]} p={[608, 1326]} gt={-1} gp={1} dai={56} /><Oi k={0.4} c="#182430" /></g>;
  // ông bố cầm ảnh thẻ của con đứng ở cửa
  if (has("bo")) { const n = Math.sin(f / 30) * 3; return <g><HanhLang /><g strokeLinejoin="round"><path d="M-300 -300 H60 V2300 H-300Z M1020 -300 H1380 V2300 H1020Z M-300 -300 H1380 V190 H-300Z" fill="#8FA6B0" stroke={L} strokeWidth={6} /></g>
    <Roi who="bo" x={540} y={1880} s={2.75} e="sad" mieng="sad" mat="xuong" dau={6} run={0.6} khongT khongP />
    <g transform={`translate(540 ${1470 + n}) rotate(-3)`}><rect x={-84} y={-112} width={168} height={216} rx={5} fill="#FFF" stroke={L} strokeWidth={5} /><rect x={-70} y={-98} width={140} height={188} fill="#6FA6D0" /><path d="M-44 -14 Q-52 -82 0 -84 Q52 -82 44 -14 L50 56 H-50Z" fill="#241A1C" stroke={L} strokeWidth={4} /><path d="M-60 90 Q-56 24 0 20 Q56 24 60 90Z" fill="#F2F2EE" stroke={L} strokeWidth={4} /><circle cy={-16} r={36} fill="#F2CFB4" stroke={L} strokeWidth={4} /><path d="M-36 -22 Q0 -54 36 -22 Q32 -62 0 -62 Q-32 -62 -36 -22Z" fill="#241A1C" /><circle cx={-13} cy={-14} r={3.6} fill={L} /><circle cx={13} cy={-14} r={3.6} fill={L} /><path d="M-10 4 Q0 12 10 4" stroke="#A85A50" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
    <Roi who="bo" x={540} y={1880} s={2.75} chiTay t={[452, 1510 + n]} p={[628, 1510 + n]} gt={1} gp={-1} dai={56} /><Oi k={0.45} c="#182430" /></g>; }
  // hành lang: người đàn bà quay lưng ở cuối, ông bố đưa tay gọi
  if (has("lung")) return <g><HanhLang><Roi who="nhuanTang" x={560} y={1200} s={1.05} lung run={0.5} t={[532, 1070]} p={[588, 1070]} gt={1} gp={-1} />
    <Roi who="bo" x={210} y={1980} s={2.5} lung dau={4} t={[60, 1640]} p={[470, 1215]} gt={1} gp={-1} dai={47} /></HanhLang><Oi k={0.5} c="#182430" /></g>;
  // bà Nhuần bước vào cổng (mười hôm sau câu đuổi con)
  if (has("den")) return <g><Ngoai><Roi who="nhuanTang" x={540} y={1700 - Math.min(f, 120) * 0.9} s={1.75 - Math.min(f, 120) * 0.0016} lung cui={Math.abs(Math.sin(f / 9)) * 4} /></Ngoai><Oi k={0.5} c="#182430" /></g>;
  // khung cửa phòng nhìn từ trong: bà nhìn vào một thoáng, lắc đầu; rèm che nửa trước
  if (has("cua")) { const t = interpolate(f, [70, 80, 90, 100, 110], [0, -9, 9, -7, 0], clampX); return <g><Tuong y={1300} /><g strokeLinejoin="round"><rect x={280} y={330} width={520} height={980} fill="#8FA6B0" stroke={L} strokeWidth={6} /><rect x={330} y={380} width={420} height={930} fill="#EEF4F6" stroke={L} strokeWidth={5} /><Quang x={540} y={760} r={520} k={0.9} c="#FFFFFF" /></g>
    <Roi who="nhuanTang" x={540} y={1390} s={1.9} e="sad" mieng="sad" mat={f < 66 ? "to" : "xuong"} nhin={f < 66 ? -4 : 0} dau={t} />
    <Rem x={-120} y={220} w={360} h={1240} /><HoaCuc x={930} y={1480} s={1.4} /><Oi k={0.5} c="#182430" /></g>; }
  // sau này: Hân ra hành lang dắt tay một người mẹ
  if (has("dat")) { const d = Math.min(f, 110) * 0.7; return <g><HanhLang>
    <Roi who="meKhac" x={690 - d} y={1700} s={2.1} e="sad" mieng="sad" mat="xuong" dau={-4} t={[566 - d, 1420]} gt={1} /><Roi who="han" x={370 - d} y={1720} s={2.2} e="sad" mieng="happy" mat="mo" nhin={6} dau={5} p={[545 - d, 1424]} /></HanhLang><Oi k={0.4} c="#182430" /></g>; }
  // người mẹ chỉ vào một thỏi son trong vali, Hân gật
  if (has("chon")) return <g><Tuong y={1200} /><Tuyp x={700} y={240} /><Rem x={700} y={400} w={480} h={900} />
    <Roi who="meKhac" x={300} y={1560} s={2.15} e="sad" mieng="neutral" mat="xuong" nhin={5} dau={6} p={[418, 1288]} chun={1.04} /><Roi who="han" x={760} y={1560} s={2.2} e="sad" mieng="happy" mat="xuong" nhin={-5} dau={-5 + Math.sin(f / 10) * 3} />
    <path d="M-300 1420 H1380 V2300 H-300Z" fill="#8A9CA4" stroke={L} strokeWidth={6} /><rect x={-300} y={1650} width={1680} height={700} fill="#6E8088" stroke={L} strokeWidth={6} /><path d="M-300 1440 H1380" stroke="#FFF" strokeOpacity={0.4} strokeWidth={6} />{["#B8445A", SON_DO, "#C8707A", SON_NHAT, "#8E2A3E"].map((c, i) => <ThoiSon key={i} x={290 + i * 125} y={1610 - (i === 1 ? 24 : 0)} s={0.8} mau={c} />)}<Oi k={0.4} c="#182430" /></g>;
  return <g><Tuong y={1240} /><Vali x={540} y={1500} s={0.8} /></g>;
};
export { LANH_D };
export const TANG: Record<string, BgTap> = {
  trongGuongTang: {
    label: "Nhà tang lễ (dựng): phòng trắng lạnh có rèm, hành lang dài, cổng ngoài cuối thu; không vẽ thi hài. Người đứng y≈1700–1880 (s 2–2.7)",
    variants: { cong: "cổng ngoài, cây trụi lá", rem: "Hân đứng bên rèm", hoi: "Hân cầm hai thỏi son hỏi người nhà", bo: "ông bố cầm ảnh thẻ", lung: "hành lang, người đàn bà quay lưng", den: "bà Nhuần đi vào", cua: "bà Nhuần ở khung cửa, lắc đầu", dat: "Hân dắt một người mẹ vào", chon: "người mẹ chọn màu son" },
    render: (v) => <TangBg variant={v} />,
  },
};
