import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chieu, Nen } from "./KhanThayChung";
import { Chu, Quang, R, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { CHAM, KH, LUC, Ng, Roi, useNoi, useUid, vach } from "./GiaNhapNguoi";
import { CapLong, CayVai, DenTram, Guong, Hoi, Khuyen, len, Luoc, Mam, MamCot, San, Sao, ThoCam, Trang, TuongCo, Vai } from "./GiaNhapChung";

/* ĐỀN CÔ SÁU TRÊN ĐỒI VẢI: vách nứa vàng, phông chàm thổ cẩm, đèn lồng trám, chùm vải đỏ.
 * giaNhapDenNgoai ngoài đền · giaNhapDen nhìn vào ban, sập · giaNhapDenGoc góc ban mâm nhỏ bà Cót · giaNhapDenCua nhìn ra cửa · giaNhapDoi đường xuống đồi */
const L = "#2B2233";
const Nua: React.FC<{ y: number }> = ({ y }) => <g><Nen c={["#A8662A", "#E0A040", "#F6CC66"]} y={y} />{vach(24).map((_, i) => <path key={i} d={`M${-190 + i * 62} -200 V${y}`} stroke="#B87A2A" strokeWidth={7} />)}{[260, 620, 980].map((a) => <g key={a}><path d={`M-300 ${a} H1380`} stroke={L} strokeWidth={26} /><path d={`M-300 ${a} H1380`} stroke="#8A5A2A" strokeWidth={14} /></g>)}</g>;
const Cot: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 74 }) => <g><R x={x - w / 2} y={-300} w={w} h={y + 300} f="#7A3E2A" k={11} /><path d={`M${x - w * 0.22} -300 V${y}`} stroke="#B0644A" strokeWidth={9} /><ThoCam x={x - w / 2 - 6} y={330} w={w + 12} h={70} k={7} /><path d={`M${x - w * 0.8} ${y} H${x + w * 0.8} V${y + 44} H${x - w * 0.8}Z`} fill="#B0A898" stroke={L} strokeWidth={9} /></g>;
const dong = (y: number, s: number, ds: string[], x0 = -40, b = 170, seed = 0) => ds.map((k, i) => <Ng key={`${y}${i}`} who={k} x={x0 + i * b} y={y + (i % 2) * 24} size={s} back p="kneel" seed={i * 5 + seed} />);

/* ---------- 1. nhìn vào ban ---------- */
const Den: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Den", variant), g = Math.sin(f / 10) * 8, v = Math.sin(f / 7) * 14;
  const diem = has("diem"), buoc = has("buoc"), trao = has("trao"), bong = has("bong"), gia = has("gia");
  const tr = trao ? "translate(-340 -560) scale(1.6)" : diem ? "translate(-240 -420) scale(1.45)" : bong ? "translate(-210 -330) scale(1.4)" : undefined;
  return (
    <g><g transform={tr}><Nua y={1140} />
      {/* phông chàm, ban */}<path d="M170 210 H910 V960 H170Z" fill={CHAM} stroke={L} strokeWidth={11} />{vach(9).map((_, i) => <path key={i} d={`M${214 + i * 82} 220 V950`} stroke="#1A2E60" strokeWidth={15} />)}<ThoCam x={150} y={190} w={780} h={104} /><Quang x={540} y={560} r={480} k={1} c="#FFD070" /><TuongCo x={540} y={806} s={0.98} /><Guong x={326} y={694} s={0.55} /><Luoc x={756} y={780} s={0.7} r={-8} /><path d="M200 806 H880 V852 H200Z" fill="#C8382E" stroke={L} strokeWidth={9} /><path d="M220 852 H860 V1010 H220Z" fill="#9A2A2E" stroke={L} strokeWidth={9} /><Mam x={270} y={812} s={0.33} k={0} /><Mam x={810} y={812} s={0.33} k={0} />
      <Vai x={210} y={280} s={0.62} /><Vai x={870} y={280} s={0.62} i={2} /><DenTram x={60} y={420} s={0.95} i={1} /><DenTram x={1020} y={420} s={0.95} i={3} /><Cot x={110} y={1100} /><Cot x={970} y={1100} />
      <San y={1130} c="#C8803E" d="#8E5226" />
      {/* sập */}<path d="M210 990 H870 L930 1110 H150Z" fill="#D8904A" stroke={L} strokeWidth={11} strokeLinejoin="round" /><Chieu q={[[232, 1000], [848, 1000], [896, 1098], [184, 1098]]} n={8} v="#2E8A5A" c="#F4E2A0" /><path d="M150 1110 H930 V1180 H150Z" fill="#9A5228" stroke={L} strokeWidth={11} /><ThoCam x={160} y={1118} w={760} h={54} k={5} />
      {!trao && !diem && <g><Ng who="hd1" x={215} y={1110} size={470} p="kneel" seed={2} /><Ng who="hd2" x={865} y={1110} size={470} p="kneel" flip seed={8} /></g>}
      {bong && <g><Quang x={540} y={860} r={420} k={1.2} c="#FFF2C0" /><Ng who="co" x={540} y={1070} size={650} back p="spread" />{dong(1500, 560, ["k1", "k7", "diemDenQuy", "k4", "k2"], 120, 210)}</g>}
      {gia && <g><Roi who="co" x={540} y={1060} s={1.72} e="neutral" mieng="neutral" t={[400 + g, 760 + v]} p={[680 + g, 760 - v]} gt={1} gp={-1} dau={g * 0.5} /><path d={`M${400 + g} ${760 + v} q-60 60 -40 150 M${680 + g} ${760 - v} q60 60 40 150`} stroke={L} strokeWidth={24} fill="none" strokeLinecap="round" /><path d={`M${400 + g} ${760 + v} q-60 60 -40 150 M${680 + g} ${760 - v} q60 60 40 150`} stroke={LUC} strokeWidth={14} fill="none" strokeLinecap="round" /><Ng who="cv2" x={985} y={1340} size={560} p="sit" flip seed={4} /><Ng who="cv" x={1040} y={1500} size={600} p="sit" flip seed={9} />{dong(1420, 500, ["k5", "k8", "k1"], 60, 170)}<Chieu q={[[330, 1260], [750, 1260], [820, 1500], [260, 1500]]} n={9} /><Ng who="diemDenQuy" x={540} y={1470} size={620} back p="kneel" />{dong(1760, 700, ["k3", "k2", "k6", "k4", "k7", "k5"], 40, 205, 3)}</g>}
      {buoc && <g>{dong(1420, 520, ["k5", "k8"], 60, 170)}<Chieu q={[[250, 1240], [830, 1240], [940, 1620], [140, 1620]]} n={10} /><Roi who="quan" x={880} y={1560} s={2.1} e="surprised" mat="to" mieng="surprised" nhin={-6} t={[820, 1330]} p={[950, 1340]} /><Roi who="co" x={len(f, 0, 110, 610, 400)} y={len(f, 0, 110, 1330, 1640)} s={2.45} e="neutral" mieng="neutral" nhin={-5} dau={-2 + g * 0.2} t={[len(f, 0, 110, 510, 290), len(f, 0, 110, 1090, 1370)]} p={[len(f, 0, 110, 720, 510), len(f, 0, 110, 1100, 1390)]} /></g>}
      {diem && <g><Quang x={540} y={1000} r={520} k={0.4} c="#FFE8A0" />{has("vay") && <g>{["k6", "k1", "k7", "k8"].map((w, i) => <Ng key={w} who={w} x={[210, 340, 750, 880][i]} y={1330} size={600} e="surprised" p="idle" flip={i > 1} seed={i * 4} />)}</g>}<Roi who={has("dung") ? "diemDen" : "diemDenQuy"} x={540 + (has("dung") ? Math.sin(f / 12) * 14 : 0)} y={has("dung") ? 1660 : 1430} s={has("dung") ? 2.3 : 2.05} quy={!has("dung")} ng={has("dung") ? Math.sin(f / 12) * 3 : 0} e={has("khoc") ? "cry" : "sad"} mat={has("khoc") ? "khoc" : has("sung") || has("dung") ? "to" : "mo"} mieng="neutral" nhin={has("liec") ? 7 : has("sung") || has("khoc") ? -6 : 0} o={noi} t={has("dung") ? [440, 1370] : has("bit") ? [522, 1040] : [510, 1310]} p={has("dung") ? [650, 1350] : has("bit") ? [560, 1046] : has("sung") ? [548, 1046] : [574, 1310]} gt={1} gp={-1} />{has("hoi") && <Hoi x={240} y={1250} h={420} w={22} o={0.55} />}</g>}
      {trao && <g><Roi who="co" x={400} y={1560} s={2.15} e="happy" mieng="neutral" o={noi} nhin={5} dau={4} t={[490, 1262]} p={[590, 1256]} gt={-1} gp={1} /><Roi who="diemDen" x={720} y={1580} s={2.05} e="cry" mat="to" mieng="neutral" nhin={-6} t={[560, 1290]} p={[640, 1290]} gt={1} gp={1} /><Khuyen x={574} y={1216} s={0.34} loe /><Roi who="co" x={400} y={1560} s={2.15} chiTay t={[500, 1262]} p={[600, 1262]} gt={-1} gp={1} /></g>}</g>
      <Oi k={0.36} c="#2A1206" /></g>
  );
};

/* ---------- 2. góc ban: mâm nhỏ ---------- */
const Goc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("DenGoc", variant), r = Math.sin(f * 0.9) * 2, xa = has("xa"), khan = has("khan"), mam = has("mam"), dung = has("dung"), quy = has("quy"), cam = has("cam");
  return (
    <g><g transform={has("ap") ? "translate(-640 -980) scale(1.85)" : has("dai") ? "translate(-560 -900) scale(1.6)" : mam ? undefined : has("sat") ? "translate(-150 -500) scale(1.35)" : undefined}><Nua y={1080} /><path d="M430 160 H1300 V760 H430Z" fill={CHAM} stroke={L} strokeWidth={11} />{vach(9).map((_, i) => <path key={i} d={`M${480 + i * 90} 170 V750`} stroke="#1A2E60" strokeWidth={15} />)}<ThoCam x={410} y={140} w={900} h={96} /><Vai x={520} y={250} s={0.7} /><Vai x={960} y={250} s={0.7} i={3} /><DenTram x={240} y={330} s={1.1} i={2} /><Quang x={760} y={620} r={480} k={0.8} c="#FFD070" />
      {/* bậc ban đầy mâm */}{[[700, 0.5], [860, 0.6], [1040, 0.72]].map(([y, s], h) => <g key={y}><path d={`M${360 - h * 90} ${y} H1380 V${y + 70} H${360 - h * 90}Z`} fill={["#C8382E", "#B02E2E", "#9A2A2E"][h]} stroke={L} strokeWidth={9} />{vach(mam ? 8 : 6).map((_, i) => <Mam key={i} x={(mam ? 380 : 460) - h * 80 + i * 340 * s * (mam ? 0.86 : 1)} y={y + 6} s={s} k={(i + h) % 4} />)}</g>)}
      <Cot x={90} y={1080} /><San y={1090} c="#C8803E" d="#8E5226" cx={700} />
      {mam && <g>{vach(12).map((_, i) => <Mam key={i} x={20 + (i % 4) * 320 + (Math.floor(i / 4) % 2) * 130} y={1290 + Math.floor(i / 4) * 170} s={0.86} k={(i + Math.floor(i / 4) * 2 + 1) % 4} />)}<path d="M-300 1660 H1380" stroke="none" /></g>}
      {has("nho") && <g><MamCot x={250} y={1500} s={0.6} khan={has("mo") ? "mo" : "goi"} /></g>}
      {xa && <g><Ng who="cot" x={560} y={1580} size={920} back p="kneel" /><MamCot x={880} y={1440} s={0.62} khan="khong" />{dong(1880, 760, ["k2", "k5"], -30, 1130)}</g>}
      {khan && <g><MamCot x={250} y={1560} s={0.78} /><Roi who="cotTran" x={640} y={1640} s={2.7} quy e="sad" mat={has("nham") ? "nham" : "mo"} mieng="neutral" o={noi} nhin={-4} dau={-4} cui={5} t={[612 + r, 1290 + r]} p={[662 + r, 1290 + r]} gt={1} gp={-1} /></g>}
      {dung && <g><MamCot x={250} y={1560} s={0.72} khan="mo" />{["k4", "k7"].map((w, i) => <Ng key={w} who={w} x={900 + i * 130} y={1480} size={720} e="surprised" flip seed={i * 6} />)}<Roi who="cotTran" x={580} y={1720} s={2.75} e={has("khoc") ? "cry" : "surprised"} mat="to" mieng={has("khoc") ? "sad" : "surprised"} nhin={4} t={[552, 1250]} p={[606, 1250]} gt={1} gp={-1} /></g>}
      {quy && <g>{["k6", "k1", "k8", "k2"].map((w, i) => <Ng key={w} who={w} x={[60, 390, 690, 1010][i]} y={1360} size={620} e="surprised" flip={i > 1} seed={i * 6} />)}<Roi who="cotTran" x={250} y={1660} s={2.5} e="surprised" mat="to" mieng="surprised" nhin={6} dau={3} t={[226, 1360]} p={[276, 1360]} gt={1} gp={-1} /><Roi who="diemVoQuy" x={730} y={1690} s={2.6} quy e="cry" mat={has("to") ? "to" : "khoc"} mieng="cry" o={noi} nhin={-6} dau={-6} t={[540, 1360]} p={[620, 1370]} gt={-1} gp={-1} /><Khuyen x={550} y={1310} s={0.4} loe /><Khuyen x={616} y={1314} s={0.4} loe /></g>}
      {cam && <g><Roi who="diemVoQuy" x={820} y={1650} s={2.2} quy e="cry" mat="khoc" mieng="cry" nhin={-6} t={[740, 1500]} p={[870, 1500]} /><Roi who="cotTran" x={360} y={1720} s={2.75} e="neutral" mieng="neutral" mat="nham" cui={6} nhin={-6} t={[230, 1440]} p={[480, 1370]} /><CapLong x={226} y={1690} s={0.72} hoi={false} /><Khuyen x={486} y={1378} s={0.4} loe /><Roi who="cotTran" x={360} y={1720} s={2.75} chiTay t={[226, 1454]} p={[486, 1372]} /></g>}</g>
      <Oi k={0.38} c="#2A1206" /></g>
  );
};

/* ---------- 3. nhìn ra cửa ---------- */
const Cua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("DenCua", variant), id = useUid(), rung = Math.sin(f / 4) * 6;
  return (
    <g><g transform={has("gan") ? "translate(-190 -560) scale(1.4)" : undefined}><Nua y={1140} /><R x={250} y={330} w={580} h={820} f="#7A3E2A" k={14} /><defs><clipPath id={id}><rect x={282} y={362} width={516} height={788} /></clipPath></defs><g clipPath={`url(#${id})`}><Nen c={["#101A50", "#26407E", "#4A6A9A"]} y={1160} /><Sao n={24} y={700} /><Trang x={680} y={480} r={44} /><path d="M270 900 Q540 760 810 920 V1160 H270Z" fill="#1E4A50" stroke={L} strokeWidth={8} /><CayVai x={390} y={1120} s={0.6} c="#1E5A50" c2="#2E7A5A" /><CayVai x={720} y={1130} s={0.55} c="#1E5A50" c2="#2E7A5A" i={2} /><path d="M480 1160 Q560 1000 540 900 L570 900 Q620 1000 640 1160Z" fill="#8A7A8A" /></g>
      <ThoCam x={230} y={250} w={620} h={92} /><Vai x={280} y={340} s={0.6} /><Vai x={800} y={340} s={0.6} i={2} /><DenTram x={120} y={400} s={1.05} i={1} /><DenTram x={960} y={400} s={1.05} i={2} /><San y={1140} c="#C8803E" d="#8E5226" />
      {has("ngoi") && <g>{["k6", "k5", "k8"].map((w, i) => <Ng key={w} who={w} x={150 + i * 380} y={1330} size={620} p="kneel" seed={i * 7} />)}<Chieu q={[[120, 1400], [960, 1400], [1080, 1680], [0, 1680]]} n={11} v="#2E8A5A" /></g>}
      {has("hat") && <g><Chieu q={[[120, 1330], [960, 1330], [1080, 1680], [0, 1680]]} n={11} v="#D8466A" />{["k7", "k4"].map((w, i) => <Ng key={w} who={w} x={420 + i * 200} y={1330} size={600} p="kneel" seed={i * 7} />)}<Roi who="quan" x={270} y={1650} s={2.8} quy e="angry" mieng="neutral" nhin={6} dau={-10 + Math.sin(f / 6) * 6} t={[190, 1440]} p={[470, 1330 + rung]} gp={1} /><Roi who="diemDenQuy" x={790} y={1640} s={2.6} quy e="sad" mat="to" mieng="neutral" nhin={-6} cui={6} t={[710, 1450]} p={[870, 1450]} /></g>}
      {has("bop") && <g>{["k7", "k1"].map((w, i) => <Ng key={w} who={w} x={440 + i * 180} y={1300} size={580} back p="idle" seed={i * 7} />)}<Roi who="diemDen" x={730} y={1790} s={2.8} e="sad" mat="nham" mieng="neutral" nhin={6} dau={8} t={[560, 1500]} p={[830, 1480]} gt={-1} /><Roi who="quan" x={350} y={1770} s={2.95} e="angry" mieng="neutral" o={noi} nhin={6} dau={9} t={[240, 1490]} p={[590, 1470]} gp={1} /></g>}
      {has("xo") && <g>{["k3", "k8", "k5", "k6"].map((w, i) => <Ng key={w} who={w} x={600 + i * 130 + rung} y={1420 + (i % 2) * 60} size={740} e="angry" p="point" flip seed={i * 5} />)}<Roi who="quan" x={300 - len(f, 0, 90, 0, 50)} y={1690} s={2.7} e="surprised" mat="to" mieng="sad" o={noi} nhin={6} t={[190, 1350 + rung]} p={[470, 1330 - rung]} gt={1} gp={-1} /></g>}
      {has("chan") && <g>{["quan", "k1", "k7"].map((w, i) => <Ng key={w} who={w} x={[90, 960, 850][i]} y={1450} size={720} e="angry" flip={i > 0} seed={i * 5} />)}</g>}</g>
      <Oi k={0.36} c="#2A1206" /></g>
  );
};

/* ---------- 4. ngoài đền ---------- */
const Ngoai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), cong = has("cong");
  return (
    <g><g transform={cong ? "translate(-190 -330) scale(1.35)" : undefined}><Nen c={["#1A1E5E", "#4A3A8A", "#C8688A", "#F8A86A"]} y={1200} /><Sao n={26} y={420} /><path d="M-300 760 Q0 560 260 700 T760 640 T1380 760 V1300 H-300Z" fill="#3A3A7A" /><path d="M-300 980 Q200 720 540 740 Q900 720 1380 1000 V2300 H-300Z" fill="#2E6A4E" stroke={L} strokeWidth={9} />
      {/* đền: một nếp nhà gỗ mái lá cọ dày, chái hai bên */}<g transform="translate(540 960)"><R x={-250} y={-230} w={500} h={230} f="#E0A040" k={11} />{vach(11).map((_, i) => <path key={i} d={`M${-226 + i * 46} -226 V-4`} stroke="#B87A2A" strokeWidth={6} />)}<R x={-80} y={-200} w={160} h={200} f="#FFE08A" k={9} /><Quang x={0} y={-90} r={420} k={1.1} c="#FFC050" /><ThoCam x={-84} y={-206} w={168} h={34} k={4} />{[-250, -120, 120, 250].map((x) => <R key={x} x={x - 14} y={-236} w={28} h={240} f="#7A3E2A" k={8} />)}<path d="M-340 -214 Q-200 -330 -170 -420 H170 Q200 -330 340 -214 Q0 -260 -340 -214Z" fill="#8A6A3A" stroke={L} strokeWidth={12} strokeLinejoin="round" />{vach(13).map((_, i) => <path key={i} d={`M${-150 + i * 25} -414 Q${-190 + i * 32} -320 ${-290 + i * 48} -232`} stroke="#5E4420" strokeWidth={7} fill="none" />)}<path d="M-180 -424 H180" stroke={L} strokeWidth={30} strokeLinecap="round" /><path d="M-180 -424 H180" stroke="#C8903E" strokeWidth={15} strokeLinecap="round" />{[-200, -60, 60, 200].map((x, i) => <DenTram key={x} x={x} y={-190} s={0.42} i={i} q={0} />)}</g>
      {/* đường lên */}<path d="M470 964 H610 Q640 1200 900 1500 L1100 2300 H-60 L230 1500 Q440 1200 470 964Z" fill="#E8C08A" stroke={L} strokeWidth={9} />{[1040, 1130, 1240, 1370, 1520].map((y, i) => <path key={y} d={`M${450 - i * 58} ${y} H${640 + i * 66}`} stroke="#B88A5A" strokeWidth={9} />)}
      <CayVai x={70} y={1180} s={0.8} /><CayVai x={1010} y={1180} s={0.82} i={2} /><CayVai x={-10} y={1500} s={1.05} i={4} /><CayVai x={1100} y={1500} s={1.05} i={5} />{[[330, 1010, 0.6], [760, 1010, 0.6], [240, 1210, 0.8], [850, 1210, 0.8]].map(([x, y, s], i) => <DenTram key={i} x={x} y={y} s={s} i={i} />)}
      {[[510, 1080, 240], [570, 1070, 240], [470, 1180, 300], [600, 1190, 310], [540, 1290, 370], [670, 1330, 390], [400, 1340, 400]].map(([x, y, s], i) => <Ng key={i} who={KH[i]} x={x} y={y} size={s} back p="idle" seed={i * 5} />)}
      {cong && <g>{[250, 830].map((x) => <g key={x}><R x={x - 40} y={620} w={80} h={840} f="#7A3E2A" k={12} /><ThoCam x={x - 46} y={820} w={92} h={70} /></g>)}<path d="M170 640 Q540 480 910 640 L890 690 Q540 540 190 690Z" fill="#8A6A3A" stroke={L} strokeWidth={12} strokeLinejoin="round" /><R x={330} y={650} w={420} h={96} f={CHAM} k={9} /><Chu x={540} y={716} s={52} b={900} a="middle" c="#FFE9A8" w={380}>ĐỀN CÔ SÁU</Chu><Vai x={300} y={690} s={0.5} /><Vai x={780} y={690} s={0.5} i={2} /><Roi who="quan" x={430} y={1540} s={1.75} e="happy" mieng="neutral" nhin={6} t={[370, 1360]} p={[556, 1340]} gp={1} /><Roi who="diemDen" x={680} y={1550} s={1.7} e="sad" mat="nham" mieng="neutral" cui={8} t={[574, 1348]} p={[740, 1370]} gt={-1} /></g>}</g>
      <Oi k={0.32} c="#0E0A2A" /></g>
  );
};

/* ---------- 5. đường xuống đồi đêm ---------- */
const Doi: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), nhin = has("nhin"), d = len(f, 0, 200, 0, 70), n = Math.sin(f / 7) * 5;
  return (
    <g><Nen c={["#0E1448", "#24367A", "#4A6AA0"]} y={1300} /><Sao n={46} /><Trang x={820} y={330} r={80} /><path d="M-300 820 Q100 660 460 780 T1380 700 V1400 H-300Z" fill="#22407A" /><path d="M-300 1000 Q200 860 620 960 T1380 900 V2300 H-300Z" fill="#1E5052" stroke={L} strokeWidth={9} />{[[240, 940], [300, 960], [700, 930], [770, 944]].map(([x, y], i) => <g key={i}><path d={`M${x - 26} ${y} v-24 l26 -20 l26 20 v24Z`} fill="#3A3A6A" stroke={L} strokeWidth={5} /><rect x={x - 7} y={y - 18} width={14} height={12} fill="#FFD070" /></g>)}
      <path d="M620 1000 Q500 1080 640 1200 Q820 1340 560 1520 Q360 1680 460 2300 H1000 Q860 1700 960 1500 Q1040 1300 780 1160 Q660 1080 680 1000Z" fill="#B8A8B0" stroke={L} strokeWidth={9} />{[[120, 1330, 0.9], [1010, 1210, 0.7], [250, 1120, 0.5]].map(([x, y, s], i) => <CayVai key={i} x={x} y={y} s={s} i={i} c="#1E5A50" c2="#2E7A5A" />)}
      {nhin ? <g><Ng who="cotTran" x={690} y={1290 - d * 0.6} size={330} back p="idle" /><CapLong x={760} y={1270 - d * 0.6} s={0.16} hoi={false} /><DenTram x={90} y={330} s={1.5} i={2} /><DenTram x={990} y={250} s={1.2} i={1} /><Ng who="diemDen" x={330} y={2050} size={1240} back p="idle" /></g>
        : <g transform={`translate(${-d * 0.6} ${d}) rotate(${n * 0.3} 700 1650)`}><Ng who="cotTran" x={700} y={1650} size={960} back p="idle" /><CapLong x={880} y={1570} s={0.62} hoi={false} r={n} /></g>}
      <Oi k={0.44} c="#040820" /></g>
  );
};

export const DEN_BG: Record<string, BgTap> = {
  giaNhapDen: { label: "Đền Cô Sáu vách nứa vàng, phông chàm thổ cẩm, sập gỗ, chùm vải (vẽ sẵn người)", variants: { noi: "người nói mở miệng theo giọng", bong: "bóng giá Cô quay lưng trên sập", gia: "giá Cô múa, hầu dâng hai bên, cung văn, khách kín", buoc: "giá Cô bước xuống chiếu, lướt qua Quân", diem: "Diễm trên chiếu, áp gần", dung: "Diễm đứng lảo đảo (đi với diem)", vay: "khách quay lại nhìn", sung: "Diễm sững, nhìn sang trái", bit: "hai tay bịt miệng", khoc: "nước mắt chảy", hoi: "hơi cháo bay qua", trao: "giá Cô trao khuyên vào tay Diễm" }, render: (v) => <Den variant={v} /> },
  giaNhapDenGoc: { label: "Góc ban đền Cô Sáu, bậc ban đầy mâm lễ, mâm nhỏ của bà Cót (vẽ sẵn)", variants: { noi: "người nói mở miệng theo giọng", xa: "bà Cót quỳ quay lưng", khan: "bà Cót chắp tay khấn", nham: "nhắm mắt", mam: "la liệt mâm lễ", nho: "thấy cái mâm nhỏ", mo: "khăn đã mở", dung: "bà Cót đứng ngây", khoc: "bà Cót rưng rưng", quy: "Diễm quỳ về phía mẹ chồng, giơ khuyên", to: "Diễm mở mắt", cam: "bà Cót cầm khuyên, xách cặp lồng đi", ap: "áp rất gần mặt bà Cót (đi với khan)", dai: "áp gần Diễm (đi với quy)", sat: "áp gần" }, render: (v) => <Goc variant={v} /> },
  giaNhapDenCua: { label: "Đền Cô Sáu nhìn ra cửa, đồi vải đêm trăng (đứng y≈1720)", variants: { noi: "người nói mở miệng theo giọng", ngoi: "khách ngồi, chiếu xanh", hat: "Quân hất hàm ra hiệu cho Diễm (vẽ sẵn)", bop: "Quân ghé tai, nắm chặt cổ tay vợ (vẽ sẵn)", xo: "khách cũ đòi tiền, Quân lùi ra cửa (vẽ sẵn)", chan: "đám đông giận hai bên, chừa giữa", gan: "áp gần" }, render: (v) => <Cua variant={v} /> },
  giaNhapDenNgoai: { label: "Đền mái cọ trên đồi vải lúc sẩm tối, đèn lồng trám, người đi lễ", variants: { cong: "Quân dắt Diễm qua cổng đền (vẽ sẵn)" }, render: (v) => <Ngoai variant={v} /> },
  giaNhapDoi: { label: "Đường mòn xuống đồi vải đêm trăng, bà Cót xách cặp lồng đi một mình (vẽ sẵn)", variants: { nhin: "Diễm đứng trên đồi nhìn theo" }, render: (v) => <Doi variant={v} /> },
};
