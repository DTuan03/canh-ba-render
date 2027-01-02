import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Tay } from "./DongXuChung";
import { Nen } from "./KhanThayChung";
import { Lua, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { DA_D, Ng, Roi, useNoi, useUid, vach, AO_XUONG } from "./GiaNhapNguoi";
import { BatCom, Choi, Hoi, len, LichCo, San, Sao, Trang } from "./GiaNhapChung";

/* BẾP NHÀ BÀ CÓT: tường gạch ám khói tím than, bếp củi lửa cam, tờ lịch ảnh ban thờ Cô Sáu.
 * giaNhapBep nhìn vào bếp · giaNhapQuat (vẽ sẵn) TA LÀ CÔ SÁU · giaNhapLay (vẽ sẵn) nhìn ngược ra cửa, bà Cót quỳ vái */
const L = "#2B2233";
const Gach: React.FC<{ y: number; c?: string; o?: number }> = ({ y, c = "#241C48", o = 0.55 }) => <g stroke={c} strokeWidth={5} opacity={o}>{vach(Math.ceil((y + 200) / 74)).map((_, i) => <path key={i} d={`M-300 ${y - i * 74} H1380`} />)}{vach(Math.ceil((y + 200) / 74) * 10).map((_, i) => { const h = Math.floor(i / 10), k = i % 10; return <path key={`v${i}`} d={`M${-240 + k * 170 + (h % 2) * 85} ${y - h * 74} v-74`} />; })}</g>;
const Hu: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#C8763A" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-34 0 Q-52 -50 -26 -84 H26 Q52 -50 34 0Z" fill={c} stroke={L} strokeWidth={7} /><rect x={-30} y={-100} width={60} height={20} rx={6} fill="#F0D8A8" stroke={L} strokeWidth={6} /><path d="M-26 -60 q-6 20 2 40" stroke="#FFF" strokeWidth={6} opacity={0.5} fill="none" /></g>;
/** bếp củi xây gạch, nồi trên; gốc = góc trái dưới, rộng 420 */
const BepCui: React.FC<{ x: number; y: number; s?: number; noi?: boolean }> = ({ x, y, s = 1, noi = true }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><R x={0} y={-250} w={420} h={250} f="#9A4A3E" k={10} /><path d="M-16 -290 H436 V-246 H-16Z" fill="#C86A4E" stroke={L} strokeWidth={9} /><path d="M90 0 V-120 Q90 -200 210 -200 Q330 -200 330 -120 V0Z" fill="#2A1428" stroke={L} strokeWidth={9} /><Quang x={210} y={-70} r={330} k={1.6} c="#FF8A2A" /><Lua x={210} y={-10} s={1.5} q={false} /><path d="M70 -12 L240 -44 M350 -10 L190 -40" stroke={L} strokeWidth={34} strokeLinecap="round" /><path d="M70 -12 L240 -44 M350 -10 L190 -40" stroke="#8A5A34" strokeWidth={20} strokeLinecap="round" />{noi && <g><Hoi x={210} y={-470} h={260} w={20} o={0.45} /><path d="M70 -430 H350 L326 -300 Q210 -272 94 -300Z" fill="#5A6478" stroke={L} strokeWidth={9} /><path d="M54 -436 H366" stroke={L} strokeWidth={22} strokeLinecap="round" /><path d="M54 -436 H366" stroke="#A8B4C4" strokeWidth={10} strokeLinecap="round" /><path d="M180 -454 q30 -34 60 0" stroke={L} strokeWidth={13} fill="none" /><path d="M112 -404 L126 -324" stroke="#A8B4C4" strokeWidth={9} strokeLinecap="round" /></g>}</g>;
const Ke = () => <g><path d="M610 520 H1100 V552 H610Z" fill="#8A5236" stroke={L} strokeWidth={8} /><Hu x={670} y={520} c="#C8763A" /><Hu x={770} y={520} s={0.9} c="#4A8A9A" /><Hu x={866} y={520} s={1.05} c="#D8A040" /><Hu x={980} y={520} s={0.9} c="#B8485A" />{[700, 800, 900].map((x, i) => <g key={x} transform={`translate(${x} 552)`}><path d="M0 0 V46" stroke={L} strokeWidth={6} />{i === 1 ? <path d="M-30 60 Q0 110 30 60 Q0 40 -30 60Z M0 90 V150" fill="#D8904A" stroke={L} strokeWidth={8} /> : <g>{[0, 26, 52].map((d) => <circle key={d} cy={60 + d} r={18} fill="#F2E4D8" stroke={L} strokeWidth={5} />)}</g>}</g>)}</g>;
const CuiDong: React.FC<{ x: number; y: number }> = ({ x, y }) => <g>{vach(11).map((_, i) => { const h = i < 5 ? 0 : i < 9 ? 1 : 2, k = h === 0 ? i : h === 1 ? i - 5 + 0.5 : i - 9 + 1; return <g key={i} transform={`translate(${x + k * 66} ${y - h * 58})`}><circle r={34} fill="#B8763E" stroke={L} strokeWidth={7} /><circle r={20} fill="none" stroke="#7A4622" strokeWidth={5} /><circle r={7} fill="#7A4622" /></g>; })}</g>;

/* ---------- 1. nhìn vào bếp ---------- */
const Bep: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), sang = has("sang"), id = useUid(), noi = useNoi("Bep", variant), ru = Math.sin(f * 1.1) * 3;
  const an = has("an"), mang = has("mang"), nom = has("nom");
  return (
    <g><g transform={an && has("ap") ? "translate(-830 -1800) scale(2.45)" : an ? "translate(-190 -330) scale(1.3)" : nom ? "translate(40 -500) scale(1.42)" : undefined}><Nen c={sang ? ["#4E4A8A", "#7A6AA8", "#C08AA8"] : ["#2C2656", "#443672", "#6E4478"]} y={1240} /><Gach y={1220} />
      {/* cửa sổ */}<R x={150} y={300} w={300} h={300} f="#8A5236" k={12} /><defs><clipPath id={id}><rect x={170} y={320} width={260} height={260} /></clipPath></defs><g clipPath={`url(#${id})`}><Nen c={sang ? ["#5A7AC8", "#F2A8A0", "#FFD890"] : ["#101E4A", "#1E3A6E"]} y={620} />{sang ? <circle cx={360} cy={530} r={40} fill="#FFF2B8" /> : <g><Trang x={352} y={390} r={34} /></g>}<path d="M160 560 Q250 500 330 540 T440 530 V600 H160Z" fill={sang ? "#4A7A5A" : "#16305A"} />
        {an && <g><path d="M170 580 V500 H300 V580Z" fill="#7A4A3E" stroke={L} strokeWidth={5} /><path d="M160 506 L236 456 L312 506Z" fill="#B8483A" stroke={L} strokeWidth={5} /><g transform={`translate(368 588) rotate(${Math.sin(f / 9) * 9})`}><path d="M-22 0 V-60 Q0 -76 22 -60 V0Z" fill="#C9476E" stroke={L} strokeWidth={5} /><circle cy={-86} r={22} fill="#A9A0AA" stroke={L} strokeWidth={5} /><path d="M-16 -50 L-54 -34" stroke={L} strokeWidth={12} strokeLinecap="round" /><path d="M-76 -44 h30 l-6 26 h-18Z" fill="#4A8AC8" stroke={L} strokeWidth={4} /></g>{f % 44 > 10 && f % 44 < 34 && <path d="M286 548 q-26 -34 -58 -6 M284 560 q-20 -14 -44 10" stroke="#BFE8FA" strokeWidth={8} fill="none" strokeLinecap="round" />}</g>}</g><path d="M300 310 V590 M160 450 H440" stroke="#8A5236" strokeWidth={13} />
      <Ke /><LichCo x={490} y={610} s={0.62} r={-2} />
      <San y={1220} c={sang ? "#B87A5E" : "#8A5552"} d="#5E3440" /><CuiDong x={810} y={1190} /><BepCui x={40} y={1330} s={0.98} />
      <g transform="translate(980 1330)"><path d="M-70 0 L-84 -110 H84 L70 0Z" fill="#4A8AC8" stroke={L} strokeWidth={8} /><path d="M-84 -110 Q0 -230 84 -110" stroke={L} strokeWidth={8} fill="none" /></g>
      {!sang && <Quang x={250} y={1230} r={760} k={1} c="#FF8A3A" />}
      {/* người vẽ sẵn */}
      {mang && <g><Roi who="cot" x={330} y={1760} s={2.75} e="angry" nhin={5} o={noi} t={[250, 1390]} p={[500, 1330]} gp={1} /><Choi x={214} y={1420} r={-7} s={1.25} /><Roi who="cot" x={330} y={1760} s={2.75} chiTay khongP t={[210, 1330]} /><Roi who="diemXoa" x={770} y={1800} s={2.5} quy e="sad" nhin={-5} cui={2} t={[700, 1520]} p={[850, 1500]} /><BatCom x={774} y={1580} s={0.95} dua /><Roi who="diemXoa" x={770} y={1800} s={2.5} quy chiTay t={[690, 1530]} p={[862, 1530]} /></g>}
      {an && <g><Roi who="diemXoa" x={560} y={1690} s={2.45} quy e="cry" mieng="happy" mat="khoc" cui={2} t={[490, 1420]} p={[650, 1390]} /><BatCom x={556} y={1470} s={0.88} voi={f > 90} /><Roi who="diemXoa" x={560} y={1690} s={2.45} quy chiTay t={[478, 1424]} p={[650, 1400 + Math.sin(f / 6) * 12]} /><path d={`M640 ${1400 + Math.sin(f / 6) * 12} L560 1330 M654 ${1392 + Math.sin(f / 6) * 12} L584 1316`} stroke={L} strokeWidth={11} strokeLinecap="round" /><path d={`M640 ${1400 + Math.sin(f / 6) * 12} L560 1330 M654 ${1392 + Math.sin(f / 6) * 12} L584 1316`} stroke="#E8A860" strokeWidth={5} strokeLinecap="round" /></g>}
      {nom && <g><Roi who="cot" x={420} y={1760} s={2.6} e="angry" nhin={-7} dau={-7} o={noi} t={[300, 1010]} p={[560, 1420]} gt={-1} /><g transform={`translate(292 ${1000 + ru}) rotate(-24)`}><path d="M0 0 L-150 60" stroke={L} strokeWidth={17} strokeLinecap="round" /><path d="M0 0 L-150 60" stroke="#E8A860" strokeWidth={8} strokeLinecap="round" /><ellipse cx={-164} cy={66} rx={34} ry={22} fill="#FFFDF4" stroke={L} strokeWidth={7} /></g><Roi who="diem" x={850} y={1800} s={2.45} e="sad" nhin={-5} cui={8} dau={5} t={[780, 1420]} p={[880, 1420]} /></g>}</g><Oi k={0.42} c="#0E0822" /></g>
  );
};

/* ---------- 2. TA LÀ CÔ SÁU (cảnh 1, bìa) ---------- */
const Quat: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Quat", variant), bia = has("bia"), can = has("can"), g = Math.sin(f / 9) * 5, roi = len(f, 0, 12, 0, 1);
  return (
    <g><g transform={bia ? "translate(96 -176) scale(.86)" : can ? "translate(-560 -440) scale(1.72)" : undefined}><g><rect x={-300} y={-300} width={1680} height={2000} fill="#4A2A66" /><Gach y={1520} c="#2E1846" />{vach(16).map((_, i) => <path key={i} d={`M640 1000 L${640 + Math.cos((i / 16) * 6.28) * 1900} ${1000 + Math.sin((i / 16) * 6.28) * 1900}`} stroke="#FFA84A" strokeWidth={46} opacity={0.13 + 0.05 * Math.sin(f / 5 + i)} />)}</g>
      <LichCo x={bia ? -40 : 60} y={bia ? 670 : 470} s={0.86} r={-4} />{!bia && <g><path d="M820 560 H1380 V592 H820Z" fill="#8A5236" stroke={L} strokeWidth={8} /><Hu x={900} y={560} s={1.1} /><Hu x={1010} y={560} c="#4A8A9A" /></g>}
      {/* bóng Diễm hắt lên tường */}<path d="M560 1480 Q470 1100 560 760 Q640 560 820 640 Q960 740 930 1100 L1000 1480Z" fill="#1E0E34" opacity={0.3} />
      <San y={1480} c="#94504A" d="#5E2E3C" cx={640} /><g><BepCui x={690} y={1560} s={1.1} noi={false} /></g><Quang x={760} y={1150} r={900} k={1.3} c="#FF8A2A" />
      
      <Choi x={82 - roi * 20} y={1330 + roi * 250} r={-24 - roi * 62} s={0.92} />
      <Roi who="cot" x={252} y={1850} s={2.45} quy e="surprised" mat="to" nhin={6} dau={7} t={[120, 1340]} p={[392, 1330]} gt={-1} gp={1} />
      <Roi who="diemXoa" x={650} y={1800} s={3.3} e={can ? "sad" : "angry"} mat="to" nhin={can ? -7 : -3} o={bia ? 0.55 : noi} mieng={can ? "neutral" : "angry"} t={[380 + g, 760]} p={[812, 1470]} gt={-1} gp={-1} />
      {/* ngón tay chỉ lên trời, cách hẳn đầu bà Cót */}<g><path d={`M${380 + g} 752 L${364 + g} 676`} stroke={L} strokeWidth={36} strokeLinecap="round" /><path d={`M${380 + g} 752 L${364 + g} 676`} stroke={DA_D} strokeWidth={21} strokeLinecap="round" /></g>
      </g>
      <Oi k={0.4} c="#12062A" /></g>
  );
};

/* ---------- 3. nhìn ngược ra cửa: bà Cót quỳ vái (cảnh 8) ---------- */
const Lay: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Lay", variant), gan = has("gan"), v = Math.abs(Math.sin(f / 7)), id = useUid();
  return (
    <g><g transform={gan ? "translate(-90 -640) scale(1.5)" : undefined}><Nen c={["#33265E", "#573A72", "#7A4A6E"]} y={1300} /><Gach y={1240} />
      <R x={250} y={260} w={480} h={990} f="#8A5236" k={14} /><defs><clipPath id={id}><rect x={280} y={290} width={420} height={960} /></clipPath></defs><g clipPath={`url(#${id})`}><Nen c={["#0E1C4A", "#1E3E78", "#3A6A94"]} y={1100} /><Sao n={20} y={500} /><Trang x={600} y={440} r={48} /><path d="M270 960 H710 V1260 H270Z" fill="#5A6A8A" /><R x={300} y={800} w={250} h={210} f="#6A4A5A" k={8} /><path d="M280 806 L424 700 L570 806Z" fill="#A84A4A" stroke={L} strokeWidth={8} />{[330, 380, 430, 480].map((x) => <path key={x} d={`M${x} 860 V1010`} stroke="#C89A6A" strokeWidth={13} />)}<ellipse cx={420} cy={950} rx={50} ry={34} fill="#F2A8B0" stroke={L} strokeWidth={6} /><circle cx={410} cy={948} r={5} fill={L} /><circle cx={430} cy={948} r={5} fill={L} /></g>
      <path d="M730 260 L900 200 V1330 L730 1250Z" fill="#A8683E" stroke={L} strokeWidth={12} strokeLinejoin="round" /><path d="M760 340 L868 306 V1230 L760 1180Z" fill="none" stroke="#6A3A26" strokeWidth={10} />
      <g transform="translate(110 620)"><path d="M0 -160 V0" stroke={L} strokeWidth={7} /><path d="M-70 20 Q0 -60 70 20Z" fill="#E8C468" stroke={L} strokeWidth={8} /></g><Hu x={80} y={1240} s={1.3} c="#4A8A9A" />
      <San y={1245} c="#8A5552" d="#5E3440" cx={490} /><path d="M284 1250 H700 L860 2100 H130Z" fill="#8AB8E8" opacity={0.22} /><Quang x={1000} y={1400} r={800} k={1.1} c="#FF8A3A" />
      <Choi x={190} y={1690} r={-78} s={1.1} />
      <Roi who="cot" x={480} y={1690 + v * 10} s={2.75} quy e={gan ? "sad" : "surprised"} mat="to" nhin={5} dau={v * 9} cui={v * 7} o={noi} t={[452, 1340 + v * 22]} p={[506, 1340 + v * 22]} gt={1} gp={-1} />
      {!gan && <g><Ng who="diemXoa" x={890} y={2330} size={1560} back p="point" flip /></g>}</g>
      <Oi k={0.42} c="#100626" /></g>
  );
};

/* ---------- 4. bát cơm run trong tay, tờ lịch trước mặt (cảnh 7) ---------- */
const Run: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), mat = has("mat"), r = Math.sin(f * 1.7) * 4, q = Math.cos(f * 2.1) * 4;
  if (mat) return <g><Nen c={["#2A1E56", "#5A2E6E", "#9A4A5E"]} y={2100} /><Gach y={2000} o={0.4} /><Quang x={120} y={1500} r={1100} k={1.4} c="#FF8A2A" />{vach(20).map((_, i) => { const u = (r01(i, 3) + f / 100) % 1; return <circle key={i} cx={r01(i, 2) * 1080} cy={1900 - u * 1700} r={4 + r01(i, 7) * 6} fill="#FFC05A" opacity={0.8 - u * 0.7} />; })}<g transform={`translate(${r * 0.5} 0)`}><Roi who="diemXoa" x={540} y={2440 - len(f, 0, 70, 0, 90)} s={4.9} e={f > 60 ? "angry" : "sad"} mat="to" nhin={-3} o={f > 60 ? 0.5 + 0.3 * Math.sin(f / 4) : 0} t={[420, 1720]} p={[690, 1720]} /><BatCom x={556 + r} y={1800 + q} s={1.7} r={r * 0.6} dua /><Roi who="diemXoa" x={540} y={2440 - len(f, 0, 70, 0, 90)} s={4.9} chiTay t={[392 + r, 1690 + q]} p={[730 + r, 1690 + q]} /></g><Oi k={0.44} c="#12062A" /></g>;
  return <g><Nen c={["#33285E", "#4E3A78", "#7A4A78"]} y={2100} /><Gach y={1980} /><LichCo x={232} y={190} s={2.05} r={-2} /><Quang x={540} y={620} r={760} k={0.8} c="#FFC060" /><Quang x={60} y={1700} r={900} k={1.2} c="#FF8A2A" /><g transform={`translate(${r} ${q})`}><Tay x={420} y={1500} r={126} s={0.9} da={DA_D} ao={AO_XUONG} vien="#FFF" kieu="cam" lat /><Tay x={690} y={1500} r={54} s={0.9} da={DA_D} ao={AO_XUONG} vien="#FFF" kieu="cam" /><BatCom x={556} y={1580} s={1.7} r={r * 0.6} dua /></g>{vach(5).map((_, i) => { const u = ((f + i * 17) % 80) / 80; return <circle key={i} cx={470 + i * 44} cy={1360 + u * 320} r={8} fill="#FFFDF4" stroke={L} strokeWidth={3} opacity={u > 0.1 && u < 0.9 ? 1 : 0} />; })}<Oi k={0.44} c="#12062A" /></g>;
};

export const BEP_BG: Record<string, BgTap> = {
  giaNhapBep: { label: "Bếp củi nhà quê tường gạch tím than, kệ hũ, tờ lịch ảnh ban thờ Cô Sáu, đống củi (đứng giữa y≈1740)", variants: { noi: "người nói mở miệng theo giọng", sang: "năm giờ sáng", mang: "đêm: bà Cót chống chổi mắng, Diễm ngồi bưng bát cơm (vẽ sẵn)", an: "Diễm ngồi ăn một mình vừa khóc vừa cười, ngoài cửa sổ bà Cót dội chuồng (vẽ sẵn)", ap: "áp gần mặt (đi với an)", nom: "sáng: bà Cót nếm cơm, mắng (vẽ sẵn)" }, render: (v) => <Bep variant={v} /> },
  giaNhapQuat: { label: "CẢNH MỞ (vẽ sẵn): Diễm tóc xõa chỉ tay quát trước bếp lửa, mẹ chồng rơi chổi quỳ sụp", variants: { noi: "người nói mở miệng theo giọng", can: "cận mặt Diễm liếc xuống, sợ", bia: "bản ảnh bìa" }, render: (v) => <Quat variant={v} /> },
  giaNhapLay: { label: "Bếp nhìn ngược ra cửa sân trăng, chuồng lợn: bà Cót quỳ vái, Diễm quay lưng ở tiền cảnh (vẽ sẵn)", variants: { noi: "người nói mở miệng theo giọng", gan: "áp gần bà Cót" }, render: (v) => <Lay variant={v} /> },
  giaNhapRun: { label: "Bát cơm nguội run trong tay trước tờ lịch ảnh ban thờ Cô Sáu", variants: { mat: "cận mặt Diễm góc thấp, bật thành tiếng quát" }, render: (v) => <Run variant={v} /> },
};
