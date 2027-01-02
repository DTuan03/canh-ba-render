import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, CayNhan, Chieu, Chu, DenLongDo, Khoi, LN, MamLe, Oi, P, Quang, R, r01, useHas } from "./OngDoiChung";
import { Ng, Roi, useNoi } from "./OngDoiNguoi";

/* ================= ĐIỆN ĐỀN ÔNG (đêm canh hầu, đèn đỏ) =================
 * Cửa võng son thếp vàng, khám Ông giữa (tượng nhỏ áo trắng, không rõ mặt), chiếu hầu giữa điện, CỬA SỔ SONG GỖ bên phải nhìn ra hàng nhãn tối.
 * phan: ông Đường áo trắng khăn trắng ngồi giữa chiếu, quạt khép chỉ ra cửa sổ (vẽ sẵn; noi: ông nói). */
const CuaSo: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => { const f = useCurrentFrame(); return <g><R x={x - 16} y={y - 16} w={w + 32} h={h + 32} f="#3A1A14" k={7} /><rect x={x} y={y} width={w} height={h} fill="#14102A" /><circle cx={x + w * 0.75} cy={y + h * 0.18} r={30} fill="#FFF0C8" /><Quang x={x + w * 0.75} y={y + h * 0.18} r={120} k={0.6} c="#FFE2A0" /><g transform={`translate(${x + w * 0.5} ${y + h + 120}) scale(0.55)`}><CayNhan x={0} y={0} g="dem" k={2} /></g><g transform={`translate(${x + w * 0.05} ${y + h + 140}) scale(0.5)`}><CayNhan x={0} y={0} g="dem" k={5} /></g>{Array.from({ length: Math.floor(w / 46) }).map((_, i) => <R key={i} x={x + 20 + i * 46} y={y} w={14} h={h} f="#5A2A1E" k={4} />)}<path d={`M${x} ${y + h / 2} H${x + w}`} stroke="#5A2A1E" strokeWidth={12} />{f < 0 && null}</g>; };
const NenDien: React.FC<{ rong?: boolean }> = ({ rong }) => { const f = useCurrentFrame(); return <g>
  <rect x={-300} y={-300} width={1680} height={2600} fill="#1E0A10" />
  {/* tường trong, xà, câu đối */}
  <rect x={-300} y={0} width={1680} height={1240} fill="#3A1418" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-200 + i * 180} 0 V1240`} stroke="#2A0C10" strokeWidth={8} />)}
  <P d="M-300 120 H1380 V170 H-300Z" f="#5A2414" w={6} /><P d="M-300 40 H1380 V80 H-300Z" f="#4A1C10" w={5} />
  {/* cửa võng thếp vàng */}
  <P d="M80 180 Q540 120 1000 180 V300 Q900 240 820 300 Q680 230 540 300 Q400 230 260 300 Q180 240 80 300Z" f="#C8962A" w={7} />{[200, 380, 540, 700, 880].map((x, i) => <path key={x} d={`M${x - 40} 240 q40 -40 80 0 q-40 30 -80 0`} stroke="#7A4A10" strokeWidth={4} fill="none" opacity={0.7 + 0.1 * Math.sin(f / 20 + i)} />)}
  {/* khám Ông */}
  <g transform="translate(540 820)"><Quang x={0} y={-200} r={360} k={0.95} c="#FF5A30" /><P d="M-170 0 V-360 Q0 -480 170 -360 V0Z" f="#C8962A" w={7} /><P d="M-140 0 V-340 Q0 -440 140 -340 V0Z" f="#4A0E10" w={6} /><P d="M-50 -20 Q-60 -150 0 -170 Q60 -150 50 -20Z" f="#F4F0E6" w={5} /><path d="M-44 -90 H44" stroke="#E3B23C" strokeWidth={8} /><circle cx={0} cy={-196} r={28} fill="#E8C49A" stroke={LN} strokeWidth={5} /><path d="M-32 -210 Q0 -244 32 -210 Q0 -222 -32 -210Z" fill="#FAFAF4" stroke={LN} strokeWidth={4} /><Quang x={0} y={-196} r={90} k={0.7} c="#FFF6C8" /><path d="M-26 -160 L-70 -230" stroke="#F8F6EE" strokeWidth={8} strokeLinecap="round" />
    {/* ban thờ trước khám */}<R x={-260} y={0} w={520} h={60} f="#7A2A1A" k={7} /><P d="M-280 0 H280 L270 160 H-270Z" f="#9A2A1E" w={7} /><path d="M-240 60 H240" stroke="#E3B23C" strokeWidth={6} /><path d="M-120 100 l20 26 l20 -26 l20 26 l20 -26 l20 26 l20 -26 l20 26 l20 -26 l20 26 l20 -26 l20 26 l20 -26" stroke="#E3B23C" strokeWidth={4} fill="none" />
    <ellipse cx={0} cy={-8} rx={50} ry={12} fill="#C8962A" stroke={LN} strokeWidth={5} /><P d="M-40 -8 H40 L34 -46 H-34Z" f="#B89A6A" w={5} />{[-16, 0, 16].map((a, i) => <g key={a}><path d={`M${a} -46 V-96`} stroke="#C83A2A" strokeWidth={4} /><path d={`M${a} -100 q${Math.sin(f / 15 + i) * 10} -30 0 -60`} stroke="#F2F2F2" strokeWidth={3} fill="none" opacity={0.45} /></g>)}
    {[-200, 200].map((a, i) => <g key={a}><R x={a - 10} y={-80} w={20} h={70} f="#F2EAD8" k={4} /><path d={`M${a} -82 q${-6 + Math.sin(f / 6 + i) * 3} -16 0 -32 q6 16 0 32Z`} fill="#FFC04A" stroke={LN} strokeWidth={3} /><Quang x={a} y={-96} r={90} k={0.8} c="#FFB040" /></g>)}
    {[-130, 130].map((a) => <g key={a}><P d={`M${a - 30} -10 Q${a - 36} -60 ${a} -70 Q${a + 36} -60 ${a + 30} -10Z`} f="#E8E2D0" w={4} />{[-12, 0, 12].map((b) => <circle key={b} cx={a + b} cy={-78 - Math.abs(b) * 0.4} r={12} fill={["#F2D04A", "#E84A3A", "#7ACB4A"][(b + 12) / 12]} stroke={LN} strokeWidth={3} />)}</g>)}</g>
  {/* câu đối hai bên khám */}
  {[250, 830].map((x) => <g key={x}><R x={x - 34} y={420} w={68} h={560} f="#A82A22" k={6} r={4} />{[0, 1, 2, 3].map((k) => <circle key={k} cx={x} cy={480 + k * 130} r={22} fill="none" stroke="#E3B23C" strokeWidth={4} />)}</g>)}
  <CuaSo x={rong ? 880 : 860} y={420} w={rong ? 240 : 260} h={420} />
  {[[150, 330, 0], [930, 330, 1]].map(([x, y, i]) => <DenLongDo key={i} x={x} y={y} s={1.1} i={i} day={120} />)}
  {/* cột gỗ hai bên */}{[-20, 1100].map((x) => <g key={x}><R x={x - 40} y={-300} w={80} h={1600} f="#2A100C" k={7} /><path d={`M${x - 20} -300 V1300`} stroke="#4A1E14" strokeWidth={6} /></g>)}
  {/* nền điện gạch Bát Tràng, chiếu hầu */}
  <rect x={-300} y={1240} width={1680} height={1100} fill="#5A2418" /><path d="M-300 1240 H1380" stroke={LN} strokeWidth={8} />{[60, 140, 260, 420, 640].map((k) => <path key={k} d={`M-300 ${1240 + k} H1380`} stroke="#4A1A12" strokeWidth={5} />)}{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${540 + (i - 7) * 90} 1240 L${540 + (i - 7) * 330} 2300`} stroke="#4A1A12" strokeWidth={5} />)}
  <Chieu x={540} y={1250} w={rong ? 640 : 900} h={rong ? 160 : 260} />
  <Khoi x={540} y={720} h={500} o={0.18} /></g>; };
const CDien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), noi = useNoi("Dien", variant), rong = has("rong"), phan = has("phan");
  return <g><g transform={rong ? "translate(540 900) scale(0.82) translate(-540 -900)" : undefined}><NenDien rong={rong} />
    {/* hầu dâng hai bên, cung văn bên chiếu */}
    <Ng who="hd1" x={rong ? 280 : 200} y={1420} size={rong ? 380 : 470} p="sit" seed={5} /><Ng who="hd2" x={rong ? 800 : 880} y={1420} size={rong ? 380 : 470} p="sit" flip seed={7} />
    <Ng who="cv" x={rong ? 1010 : 1040} y={1560} size={rong ? 430 : 520} p="sit" flip seed={9} />
    {/* ông Đường ngồi giữa chiếu, quạt khép chỉ ra cửa sổ */}
    <Roi who="duongHau" x={540} y={rong ? 1440 : 1500} s={rong ? 0.95 : 1.25} ngoi e="angry" o={phan ? noi : 0} nhin={4} dau={4} t={[rong ? 470 : 450, rong ? 1380 : 1430]} p={[rong ? 720 : 760, rong ? 1080 : 1040]} gt={1} gp={-1} />
    <g transform={`translate(${rong ? 720 : 760} ${rong ? 1080 : 1040}) rotate(52)`}><path d="M-5 4 L-11 -96 L11 -96 L5 4Z" fill="#F8F6EE" stroke={LN} strokeWidth={3} strokeLinejoin="round" /><path d="M-9 -88 H9" stroke="#C8A040" strokeWidth={3} /></g>
    <MamLe x={rong ? 330 : 300} y={1560} s={rong ? 0.6 : 0.75} />
    {/* con nhang ngồi quay lưng mép dưới, ngoái nhìn ra cửa sổ */}
    {[[40, 1880, "k2"], [240, 1920, "k6"], [460, 1900, "k5"], [680, 1920, "k1"], [890, 1890, "k2"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={(y as number) - (rong ? 60 : 0)} size={rong ? 560 : 660} p="sit" back={!(has("ngoai") && i % 2 === 1)} flip={has("ngoai") && i % 2 === 1} e="surprised" seed={i * 4} />)}
    </g><Bui n={8} c="#FFB890" o={0.35} /><Oi k={0.5} c="#14040A" /></g>;
};

/* ================= TRONG NHÀ BÀ NGƯ =================
 * ngay: gian giữa, ban thờ gia tiên có ảnh bố Phong (trẻ, đen trắng, nơ đen), đồng hồ quả lắc, phích, tủ chè.
 * buong (đêm): buồng bà: giường gỗ màn tuyn, hòm sắt sơn xanh dưới gầm (keo: đã kéo ra, mo: mở nắp), cửa sổ nhìn sang sân đền sáng đèn đỏ, cửa buồng bên trái. */
const AnhTho: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><R x={-70} y={-90} w={140} h={180} f="#5A3A22" k={6} /><R x={-56} y={-76} w={112} h={152} f="#D8D4CC" k={3} /><circle cx={0} cy={-20} r={30} fill="#A8A49C" stroke="#3A3A3A" strokeWidth={3} /><path d="M-32 -30 Q0 -64 32 -30 Q20 -44 0 -44 Q-20 -44 -32 -30Z" fill="#2A2A2A" /><path d="M-44 76 Q-44 20 0 14 Q44 20 44 76Z" fill="#5A5A5A" stroke="#3A3A3A" strokeWidth={3} /><path d="M-10 -18 h4 M6 -18 h4 M-6 -2 q6 3 12 0" stroke="#2A2A2A" strokeWidth={2.4} /><path d="M-70 -90 L-30 -90 L-70 -50Z" fill="#141014" /><path d="M-62 -84 l16 0 l-16 16" stroke="#3A3A3A" strokeWidth={2} fill="none" /></g>;
const CNha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), buong = has("buong");
  if (!buong) return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#6A4A30" /><rect x={-300} y={0} width={1680} height={1260} fill="#C8A872" />{[[-40, 300], [860, 520]].map(([a, b], i) => <path key={i} d={`M${a} ${b} q40 -20 80 10 q-30 40 -80 20Z`} fill="#B8965E" />)}
    {/* cửa sổ có nắng chiếu xiên */}<R x={-20} y={260} w={220} h={360} f="#F8E8B0" k={7} />{Array.from({ length: 4 }).map((_, i) => <R key={i} x={10 + i * 50} y={260} w={12} h={360} f="#5A3A22" k={3} />)}<path d="M200 260 L560 1260 H860 L200 620Z" fill="#FFF0B8" opacity={0.22} />
    {/* ban thờ gia tiên */}<g transform="translate(600 760)"><R x={-300} y={0} w={600} h={40} f="#5A2A18" k={7} /><P d="M-320 40 H320 L300 500 H-300Z" f="#6A3420" w={7} />{[120, 240, 360].map((y) => <path key={y} d={`M-290 ${y} H290`} stroke="#4A2214" strokeWidth={5} />)}<P d="M-260 0 V-420 H260 V0Z" f="#8A2A1E" w={6} /><path d="M-240 -400 H240" stroke="#E3B23C" strokeWidth={8} /><Chu x={0} y={-340} s={40} c="#FFD86A" a="middle" b={800}>PHÚC ĐỨC</Chu>
      <AnhTho x={-100} y={-150} s={1.2} /><g transform="translate(70 -10)"><P d="M-40 0 H40 L34 -46 H-34Z" f="#C8A060" w={5} />{[-14, 0, 14].map((a, i) => <g key={a}><path d={`M${a} -46 V-100`} stroke="#C83A2A" strokeWidth={4} /><circle cx={a} cy={-102} r={4} fill="#FF8A3A" /><path d={`M${a} -106 q${Math.sin(f / 15 + i) * 10} -30 0 -70`} stroke="#F2F2F2" strokeWidth={3} fill="none" opacity={0.5} /></g>)}</g><g transform="translate(190 -6)"><P d="M-24 0 Q-30 -60 0 -70 Q30 -60 24 0Z" f="#E8E0CC" w={4} />{[-14, 0, 14].map((a) => <circle key={a} cx={a} cy={-80} r={10} fill="#F2D04A" stroke={LN} strokeWidth={3} />)}</g>{[-220, 220].map((a, i) => <g key={a}><R x={a - 8} y={-60} w={16} h={56} f="#F2EAD8" k={4} /><path d={`M${a} -62 q${-5 + Math.sin(f / 6 + i) * 3} -14 0 -28 q5 14 0 28Z`} fill="#FFC04A" stroke={LN} strokeWidth={3} /><Quang x={a} y={-74} r={60} k={0.5} c="#FFB040" /></g>)}</g>
    {/* đồng hồ quả lắc, phích, chén */}<g transform="translate(960 380)"><R x={-60} y={-120} w={120} h={300} f="#5A3A22" k={6} r={10} /><circle cx={0} cy={-50} r={40} fill="#F4EEDC" stroke={LN} strokeWidth={5} /><path d={`M0 -50 L0 -78 M0 -50 L20 -40`} stroke={LN} strokeWidth={4} /><path d={`M0 40 L${Math.sin(f / 12) * 24} 140`} stroke="#C8962A" strokeWidth={4} /><circle cx={Math.sin(f / 12) * 24} cy={150} r={14} fill="#E3B23C" stroke={LN} strokeWidth={3} /></g>
    <rect x={-300} y={1260} width={1680} height={1100} fill="#9A6A4A" /><path d="M-300 1260 H1380" stroke={LN} strokeWidth={8} />{[50, 130, 250, 420].map((k) => <path key={k} d={`M-300 ${1260 + k} H1380`} stroke="#86583C" strokeWidth={5} />)}
    {/* tủ chè, phích */}<g transform="translate(140 1300)"><R x={-150} y={-120} w={300} h={140} f="#5A3420" k={6} /><g transform="translate(-80 -120)"><P d="M-20 0 V-90 Q0 -104 20 -90 V0Z" f="#D84A3A" w={5} /><R x={-10} y={-104} w={20} h={14} f="#3A3A3A" k={3} /></g><g transform="translate(40 -120)"><ellipse rx={50} ry={12} fill="#C8A060" stroke={LN} strokeWidth={4} />{[-24, 0, 24].map((a) => <R key={a} x={a - 9} y={-22} w={18} h={20} f="#F4F0E6" k={3} r={3} />)}</g></g>
    <Bui n={14} c="#FFF4C8" o={0.5} /><Oi k={0.3} c="#2A1408" /></g>;
  const hom = has("keo") ? "keo" : has("mo") ? "mo" : "duoi";
  return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#1A1420" /><rect x={-300} y={0} width={1680} height={1280} fill="#4A3A40" />{[[100, 420], [760, 260]].map(([a, b], i) => <path key={i} d={`M${a} ${b} q40 -20 80 10 q-30 40 -80 20Z`} fill="#3E3036" />)}
    {/* cửa sổ: sân đền sáng đèn đỏ bên kia hàng nhãn */}<g><R x={560} y={300} w={380} h={420} f="#2A1018" k={8} /><rect x={576} y={316} width={348} height={388} fill="#3A1420" /><Quang x={760} y={560} r={260} k={0.9} c="#FF4A2A" /><g transform="translate(760 640) scale(0.3)"><path d="M-400 0 H400 V-300 H-400Z" fill="#E8D8C0" opacity={0.5} /><path d="M-460 -300 L-380 -420 H380 L460 -300Z" fill="#6A2A28" /></g>{[620, 860].map((x, i) => <g key={x} transform={`translate(${x} 720) scale(0.32)`}><CayNhan x={0} y={0} g="dem" k={i} denDo /></g>)}{Array.from({ length: 6 }).map((_, i) => <R key={i} x={590 + i * 60} y={316} w={14} h={388} f="#2A1018" k={3} />)}</g>
    {/* cửa buồng trái, rèm */}<R x={-120} y={160} w={300} h={1120} f="#0E0A10" k={8} /><path d={`M180 160 Q${150 + Math.sin(f / 30) * 8} 600 190 1000 L220 1280 H180Z`} fill="#6A4A5A" stroke={LN} strokeWidth={5} />
    <rect x={-300} y={1280} width={1680} height={1100} fill="#3A2A2A" /><path d="M-300 1280 H1380" stroke={LN} strokeWidth={8} />{[60, 160, 320].map((k) => <path key={k} d={`M-300 ${1280 + k} H1380`} stroke="#2A1E1E" strokeWidth={5} />)}
    {/* giường gỗ, màn tuyn vén */}<g transform="translate(600 1300)"><R x={-420} y={-140} w={840} h={60} f="#5A3420" k={7} /><R x={-400} y={-80} w={800} h={90} f="#4A2A18" k={6} />{[-420, 420].map((a) => <R key={a} x={a - 16} y={-620} w={32} h={720} f="#5A3420" k={6} />)}<path d="M-420 -600 H420" stroke={LN} strokeWidth={10} /><path d="M-404 -590 Q-300 -300 -390 -150 M404 -590 Q300 -300 390 -150" stroke="#E8E8F0" strokeWidth={16} fill="none" opacity={0.6} /><path d="M-300 -160 H300 V-140 H-300Z" fill="#8A6A8A" opacity={0.8} /><R x={-380} y={-180} w={140} h={40} f="#D8C8B8" k={4} r={10} />
      {hom === "duoi" && <g><R x={-80} y={20} w={200} h={70} f="#2A4A4A" k={5} /><path d="M-60 40 H100" stroke="#6A3A2A" strokeWidth={6} opacity={0.6} /></g>}</g>
    {/* hòm sắt sơn xanh rỉ */}
    {hom !== "duoi" && <g transform="translate(520 1600)"><ellipse cx={0} cy={6} rx={200} ry={20} fill="#000" opacity={0.3} /><R x={-170} y={-150} w={340} h={150} f="#3A7A7A" k={7} r={6} />{[[-120, -110], [60, -40], [130, -120]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={26} ry={12} fill="#8A4A2A" opacity={0.7} />)}{hom === "mo" ? <g><P d="M-170 -150 L-150 -300 H190 L170 -150Z" f="#2E6A6A" w={7} /><R x={-150} y={-160} w={300} h={20} f="#1A2A2A" k={3} /><R x={-110} y={-200} w={160} h={50} f="#E89AA0" k={4} r={3} /><R x={-90} y={-190} w={180} h={36} f="#EAD9A6" k={3} /></g> : <g><path d="M-170 -110 H170" stroke={LN} strokeWidth={5} /><R x={-20} y={-130} w={40} h={50} f="#B8A060" k={5} r={4} /><path d="M-10 -130 q10 -24 20 0" stroke="#8A8A8A" strokeWidth={5} fill="none" /></g>}</g>}
    {/* bóng đèn vàng treo */}<path d="M400 0 V200" stroke={LN} strokeWidth={4} /><circle cx={400} cy={220} r={22} fill="#FFE8A0" stroke={LN} strokeWidth={4} /><Quang x={400} y={220} r={560} k={0.9} c="#FFB050" />
    <Oi k={0.45} c="#0A0610" /></g>;
};

/* ================= BÌA: điện đèn đỏ, ông Đường áo trắng chỉ quạt ra cửa sổ; ngoài cửa là vườn nhãn và bà Ngư đứng dưới gốc ================= */
const CBia: React.FC = () => { const f = useCurrentFrame(); return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A0C12" /><rect x={-300} y={0} width={1680} height={1300} fill="#3A1418" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-200 + i * 180} 0 V1300`} stroke="#2A0C10" strokeWidth={8} />)}
  {/* cửa sổ lớn bên phải: vườn nhãn đêm trăng, bà Ngư nhỏ dưới gốc */}
  <R x={560} y={180} w={500} h={640} f="#3A1A14" k={8} /><rect x={580} y={200} width={460} height={600} fill="#1A1636" /><circle cx={940} cy={290} r={46} fill="#FFF0C8" /><Quang x={940} y={290} r={200} k={0.7} c="#FFE2A0" />
  <g transform="translate(700 870) scale(0.7)"><CayNhan x={0} y={0} g="dem" k={1} /></g><g transform="translate(980 880) scale(0.6)"><CayNhan x={0} y={0} g="dem" k={3} /></g><rect x={580} y={720} width={460} height={80} fill="#2A2232" />
  <Quang x={770} y={700} r={180} k={0.6} c="#FFE8B0" /><Ng who="baNgu" x={770} y={800} size={300} p="idle" e="sad" seed={2} />
  {Array.from({ length: 9 }).map((_, i) => <R key={i} x={600 + i * 50} y={200} w={12} h={600} f="#5A2A1E" k={3} />)}<path d="M580 500 H1040" stroke="#5A2A1E" strokeWidth={12} />
  {[[140, 230, 0], [470, 200, 1]].map(([x, y, i]) => <DenLongDo key={i} x={x} y={y} s={1.1} i={i} day={160} />)}
  <rect x={-300} y={1300} width={1680} height={1100} fill="#5A2418" /><path d="M-300 1300 H1380" stroke={LN} strokeWidth={8} />
  {/* ông Đường áo trắng, quạt khép chỉ ra cửa sổ */}
  <Roi who="duongHau" x={330} y={1180} s={1.75} e="angry" nhin={5} dau={5} t={[200, 880]} p={[560, 560]} gt={1} gp={-1} mieng="angry" />
  <g transform="translate(560 560) rotate(60)"><path d="M-6 4 L-13 -110 L13 -110 L6 4Z" fill="#F8F6EE" stroke={LN} strokeWidth={3} strokeLinejoin="round" /><path d="M-11 -100 H11" stroke="#C8A040" strokeWidth={3} /></g>
  <Ng who="hd1" x={80} y={1240} size={420} p="sit" seed={3} /><Quang x={330} y={700} r={420} k={0.6} c="#FF5A30" />
  <Khoi x={120} y={1100} h={500} o={0.18} />{f < 0 && null}<Oi k={0.45} c="#14040A" /></g>; };

export const TRONG_BG: Record<string, BgTap> = {
  ongDoiDien: { label: "Điện đền Ông đêm canh hầu, đèn đỏ: khám Ông giữa, cửa võng thếp vàng, cửa sổ song gỗ bên phải nhìn ra hàng nhãn tối; chiếu hầu, hầu dâng hai bên, cung văn, con nhang ngồi quay lưng mép dưới", outdoor: false,
    variants: { phan: "ông Đường áo trắng khăn trắng ngồi giữa chiếu, quạt khép chỉ ra cửa sổ (vẽ sẵn)", rong: "góc rộng", ngoai: "vài con nhang ngoái nhìn", noi: "(với phan) ông Đường nói theo giọng cảnh" }, render: (v) => <CDien variant={v} /> },
  ongDoiNha: { label: "Nhà bà Ngư: gian giữa ban thờ gia tiên có ảnh bố Phong (đen trắng, nơ đen), đồng hồ quả lắc, tủ chè; buong: buồng bà ban đêm, giường màn tuyn, hòm sắt xanh, cửa sổ nhìn sang sân đền đèn đỏ; người y≈1700", outdoor: false,
    variants: { ngay: "gian giữa ban ngày (mặc định)", buong: "buồng bà, đêm", keo: "(với buong) hòm sắt đã kéo ra", mo: "(với buong) hòm mở nắp: sổ đỏ, tờ giấy ố vàng" }, render: (v) => <CNha variant={v} /> },
  ongDoiBia: { label: "Bìa: điện đèn đỏ, ông Đường áo trắng chỉ quạt ra cửa sổ, ngoài cửa vườn nhãn đêm trăng có bà Ngư đứng dưới gốc (vẽ sẵn, mọi thứ trên y≈1180)", outdoor: false, render: () => <CBia /> },
};
export { r01 };
