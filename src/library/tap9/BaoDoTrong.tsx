import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bua, Cay, Chu, DIEU, GiayDieu, H, Khoi, KIM, l_, LN, NenCay, Net, Ng, Oi, P, Quang, R, r01, SoDong, Troi, useHas, useUid, W } from "./BaoDoChung";

/* TRONG NHÀ tập "Lễ bao đỗ": điện thầy Nghi nhìn vào ban (baoDoDien), nhìn ra sân (baoDoHang), cửa điện (baoDoCua), buồng học của Nam (baoDoHoc), ban thờ nhà ông Tạo (baoDoTho).
 * Điện thầy Nghi tường VÀNG NGHỆ, giá sổ sách, khám đỏ có quyển sổ và cây bút lông. Không vẽ rõ mặt tượng Ông Hoàng Cả. */
const San: React.FC<{ y: number; toi?: boolean; chieu?: boolean }> = ({ y, toi, chieu }) => <g><rect x={-140} y={y} width={W + 280} height={H - y + 160} fill={toi ? "#4A2E2A" : "#A85A3E"} /><path d={`M-140 ${y} H1220`} stroke={LN} strokeWidth={8} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-140 ${y + 34 + i * 46 + i * i * 14} H1220`} stroke="#000" strokeOpacity={0.16} strokeWidth={5} />)}{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${540 + (i - 6) * 100} ${y} L${540 + (i - 6) * 260} 2060`} stroke="#000" strokeOpacity={0.16} strokeWidth={5} />)}
  {chieu && <g><P d={`M130 ${y + 44} H950 L1090 2060 H-10Z`} f="#E6C678" w={8} /><path d={`M176 ${y + 72} H904 L1020 2060 H60Z`} fill="none" stroke="#C0382A" strokeWidth={13} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${170 + i * 74} ${y + 48} L${50 + i * 98} 2060`} stroke="#9A7430" strokeWidth={4} opacity={0.45} />)}</g>}</g>;
const Tuong: React.FC<{ y: number; toi?: boolean; xua?: boolean }> = ({ y, toi, xua }) => { const id = useUid(), c = toi ? ["#5A3E3A", "#8A5A34"] : xua ? ["#F4E8CC", "#DCC498"] : ["#F0B848", "#D88A2E"]; return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c[0]} /><stop offset="100%" stopColor={c[1]} /></linearGradient></defs><rect x={-140} y={-140} width={W + 280} height={y + 150} fill={`url(#${id})`} />{!xua && Array.from({ length: 40 }).map((_, i) => <path key={i} d="M-22 0 q22 -22 44 0 q-22 22 -44 0 M0 -11 V11" transform={`translate(${(i % 8) * 156 + (Math.floor(i / 8) % 2) * 78 - 20} ${70 + Math.floor(i / 8) * 210})`} stroke="#8A4A12" strokeOpacity={toi ? 0.3 : 0.26} strokeWidth={5} fill="none" />)}</g>; };
/** tượng Ông Hoàng Cả: áo đỏ, khăn xếp, mặt khuất sau rèm hạt */
const Tuong2: React.FC<{ x: number; y: number; s?: number; xua?: boolean }> = ({ x, y, s = 1, xua }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={-160} r={250} k={xua ? 0.5 : 0.9} c="#FFD060" /><P d="M-120 0 Q-136 -120 -60 -176 H60 Q136 -120 120 0Z" f={DIEU} w={8} /><path d="M-40 -172 L0 -104 L40 -172 M-90 -34 Q0 -4 90 -34 M-30 -60 q30 -34 60 0 q-10 30 -42 20" stroke={KIM} strokeWidth={8} fill="none" /><circle cy={-218} r={50} fill="#B8804E" stroke={LN} strokeWidth={7} /><path d="M-58 -222 Q-60 -290 0 -294 Q60 -290 58 -222 Q0 -258 -58 -222Z" fill="#2A2530" stroke={LN} strokeWidth={7} /><path d="M-57 -234 Q0 -272 57 -234" stroke={DIEU} strokeWidth={11} fill="none" />{[-44, -30, -16, -2, 12, 26, 40].map((a) => <path key={a} d={`M${a + 2} -246 V-176`} stroke="#F6E8B0" strokeWidth={6} strokeDasharray="7 5" />)}</g>;
const GiaSo: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}><P d="M-86 0 V-560 H86 V0Z" f="#8A5228" w={9} />{[0, 1, 2, 3].map((k) => <g key={k}><rect x={-74} y={-548 + k * 138} width={148} height={126} fill="#4A2814" stroke={LN} strokeWidth={5} />{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-68 + i * 23} y={-522 + k * 138 + r01(i, k) * 16} width={20} height={98 - r01(i, k) * 16} fill={["#B3261C", "#E6D4A6", "#2F6A5A", "#C88A3A", "#7E1610"][(i + k * 2) % 5]} stroke={LN} strokeWidth={4} />)}</g>)}</g>;
const CauDoi: React.FC<{ x: number; t: string[] }> = ({ x, t }) => <g transform={`translate(${x} 250)`}><P d="M-52 0 H52 V500 H-52Z" f="#8E1C14" w={8} /><rect x={-40} y={12} width={80} height={476} fill="none" stroke={KIM} strokeWidth={6} />{t.map((c, i) => <Chu key={i} x={0} y={92 + i * 116} s={38} b={900} c={KIM} a="middle">{c}</Chu>)}</g>;
const Le: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-54 0 L-42 -18 H42 L54 0Z" f="#E8ECEE" w={5} />{k === 0 ? [[-28, -32], [0, -32], [28, -32], [-14, -58], [14, -58], [0, -84]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={16} fill={i % 2 ? "#F2A02A" : "#E8483A"} stroke={LN} strokeWidth={4} />) : k === 1 ? [-34, -17, 0, 17, 34].map((a) => <path key={a} d={`M${a - 9} -16 Q${a - 16} -78 ${a + 3} -98 Q${a + 16} -60 ${a + 9} -16Z`} fill="#F2CC3A" stroke={LN} strokeWidth={4} />) : <g><P d="M-34 -18 V-92 H34 V-18Z" f={DIEU} w={5} /><Chu x={0} y={-44} s={26} b={900} c={KIM} a="middle">BÁNH</Chu></g>}</g>;

/** ĐIỆN THẦY NGHI nhìn vào ban */
const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), xua = has("xua"), rong = has("rong"), moc = xua || rong, dem = has("dem"), gan = has("gan");
  return (
    <g><g transform={gan ? "translate(-250 -210) scale(1.46)" : undefined}><Tuong y={1190} xua={moc} toi={dem && !moc} />{dem && moc && <rect x={-140} y={-140} width={W + 280} height={1340} fill="#2A2040" opacity={0.5} />}
      {!moc && <g><P d="M-140 -140 H1220 V96 H-140Z" f="#7A3418" w={9} /><path d="M-60 96 Q30 176 120 96 T300 96 T480 96 T660 96 T840 96 T1020 96 T1200 96" stroke={KIM} strokeWidth={20} fill="none" /></g>}
      {rong && [[80, 300, 120, 600], [880, 300, 120, 600], [390, 130, 300, 110]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#fff" opacity={0.14} />)}
      {xua && <g><R x={70} y={330} w={200} h={280} f="#8A5228" k={9} /><rect x={86} y={346} width={168} height={248} fill="#5AA8E0" /><path d="M86 520 Q150 440 200 500 T254 470 V594 H86Z" fill="#4E9A4A" /></g>}
      {!moc && <g><GiaSo x={70} y={1190} /><GiaSo x={1010} y={1190} /><CauDoi x={226} t={["HỌC", "CHO", "TỎ", "ĐẠO"]} /><CauDoi x={854} t={["VIẾT", "CHO", "NGAY", "LÒNG"]} /></g>}
      {/* khám thờ */}
      {!moc ? <g><P d="M300 860 V360 Q300 210 420 220 Q540 110 660 220 Q780 210 780 360 V860Z" f="#A8261A" w={10} /><P d="M350 860 V410 Q540 250 730 410 V860Z" f="#4E1410" w={8} /><path d="M300 360 Q300 210 420 220 Q540 110 660 220 Q780 210 780 360" stroke={KIM} strokeWidth={20} fill="none" /><R x={390} y={136} w={300} h={84} f="#F2C23A" k={8} r={8} /><Chu x={540} y={194} s={42} b={900} c="#8E1A12" a="middle" w={264}>ÔNG HOÀNG CẢ</Chu></g> : <g><P d="M360 860 V420 H720 V860Z" f="#7A4A26" w={9} /><rect x={384} y={444} width={312} height={416} fill="#3A2014" /></g>}
      <Tuong2 x={540} y={800} s={moc ? 0.92 : 1.16} xua={moc} />
      {!moc && <path d="M356 420 Q420 600 372 840 M724 420 Q660 600 708 840" stroke={DIEU} strokeWidth={38} fill="none" />}
      {/* ban thờ: sổ và bút lông ở giữa */}
      <P d="M190 850 H890 V910 H190Z" f={moc ? "#A8703C" : "#C8382A"} w={9} /><P d="M210 910 H870 V1190 H210Z" f={moc ? "#8A5228" : "#A8261A"} w={9} />{!moc && <path d="M216 950 q32 40 64 0 t64 0 t64 0 t64 0 t64 0 t64 0 t64 0 t64 0 t64 0 t64 0" stroke={KIM} strokeWidth={9} fill="none" />}
      {!rong && <SoDong x={moc ? 430 : 440} y={772} s={0.38} r={-3} />}<g transform="translate(676 852)"><P d="M-30 0 L-36 -62 H36 L30 0Z" f="#3E7EB8" w={6} /><path d="M-8 -62 L-22 -150 M12 -62 L24 -160" stroke="#8E3A1E" strokeWidth={11} strokeLinecap="round" /><path d="M-22 -150 l-6 -34 M24 -160 l6 -34" stroke="#17131A" strokeWidth={13} strokeLinecap="round" /></g>
      {rong ? <Le x={400} y={852} k={1} s={1.2} /> : xua ? <Le x={296} y={852} k={1} s={1.05} /> : <g><Le x={256} y={852} k={0} /><Le x={800} y={852} k={2} s={1.1} /></g>}<g transform="translate(540 850)"><P d="M-34 0 Q-46 -44 -38 -54 H38 Q46 -44 34 0Z" f="#F4F6F8" w={6} />{[-14, 0, 14].map((a) => <g key={a}><path d={`M${a * 0.6} -56 L${a} -124`} stroke="#C83A2A" strokeWidth={5} /><circle cx={a} cy={-126} r={5} fill="#FFB84A" /></g>)}<Khoi x={0} y={-130} h={280} o={0.34} /></g>
      <NenCay x={moc ? 224 : 340} y={850} h={56} /><NenCay x={758} y={850} i={3} h={56} />
      <San y={1186} chieu toi={dem} />
      {!moc && <Quang x={540} y={760} r={900} k={dem ? 0.7 : 0.4} c="#FFD070" />}{moc && <Quang x={540} y={800} r={620} k={dem ? 0.9 : 0.35} c="#FFC860" />}
      {has("bang") && <g><P d="M40 264 H1040 V392 H40Z" f={DIEU} w={8} /><path d="M60 282 H1020 M60 374 H1020" stroke={KIM} strokeWidth={6} fill="none" /><Chu x={540} y={350} s={62} b={900} c={KIM} a="middle" w={760}>TẠ ƠN ÔNG HOÀNG CẢ</Chu></g>}
      {has("hau") && <g><Ng who="hd2" x={860} y={1330} size={410} p="kneel" flip seed={2} />{has("an") ? <Ng who="hd1" x={150} y={1340} size={420} p="kneel" /> : <Ng who="hd1" x={120} y={1560} size={540} p="kneel" />}<Ng who="cv" x={960} y={has("an") ? 1500 : 1590} size={540} p="sit" e={has("im") ? "surprised" : "happy"} flip talk={!has("im")} />{!has("an") && <Ng who="cv2" x={1000} y={1850} size={620} p="sit" flip seed={4} />}</g>}
      {/* chữ ĐỖ đã viết mọi năm, phơi trên dây */}
      {has("chu") && <g><path d="M-20 520 Q540 640 1100 520" stroke={LN} strokeWidth={6} fill="none" />{[[120, 640], [300, 672], [780, 672], [960, 640]].map(([x, y], i) => <GiayDieu key={i} x={x} y={y} a={74} r={Math.sin(f / 30 + i) * 3}><Net chu="ĐỖ" x={-52} y={-26} s={0.3} b={26} /></GiayDieu>)}</g>}
      </g><Oi k={dem ? 0.5 : 0.24} /></g>
  );
};

/** hàng gia đình dự lễ: [ai, x, y, cao] xa trước gần sau */
const XA: [string, number, number, number][] = Array.from({ length: 24 }).map((_, i) => [["p1", "t1", "p2", "t2", "p5", "t3", "p4", "t6", "p6", "t5"][(i * 3) % 10], 40 + (i % 8) * 142 + (Math.floor(i / 8) % 2) * 66, 1120 + Math.floor(i / 8) * 76, 350 + Math.floor(i / 8) * 40] as [string, number, number, number]);
const GAN: [string, number, number, number][] = [["p3", 60, 1420, 560], ["t1", 230, 1430, 560], ["meBe", 850, 1420, 560], ["be", 1010, 1430, 560], ["p4", 40, 1670, 720], ["t2", 240, 1690, 720], ["t3", 850, 1690, 720], ["p1", 1040, 1670, 720]];
/** ĐIỆN NHÌN RA CỬA: hơn hai trăm nhà ngồi hai bên lối chiếu */
const Hang: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), lang = has("lang"), tre = has("tre");
  return (
    <g><Tuong y={1000} toi={false} /><P d="M-140 -140 H1220 V110 H-140Z" f="#7A3418" w={9} />
      <R x={330} y={330} w={420} h={690} f="#141C40" k={15} /><rect x={340} y={840} width={400} height={172} fill="#2C3258" />{[[400, 470], [520, 430], [690, 500], [600, 560]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#E4ECFF" />)}{[430, 640].map((x, i) => <g key={x} transform={`translate(${x} ${620 + i * 20})`}><Quang x={0} y={0} r={130} k={0.9} c="#FFC860" /><path d="M0 -70 V-34" stroke={LN} strokeWidth={5} /><ellipse rx={28} ry={36} fill="#E8483A" stroke={LN} strokeWidth={6} /></g>)}<P d="M330 330 H292 V1020 H330Z M750 330 H788 V1020 H750Z" f="#8A3A1E" w={8} />
      <P d="M40 180 H1040 V308 H40Z" f={DIEU} w={8} /><path d="M60 198 H1020 M60 290 H1020" stroke={KIM} strokeWidth={6} fill="none" /><Chu x={540} y={266} s={60} b={900} c={KIM} a="middle" w={740}>TẠ ƠN ÔNG HOÀNG CẢ</Chu>
      {[150, 930].map((x) => <g key={x} transform={`translate(${x} 560)`}><Quang x={0} y={0} r={260} k={0.7} c="#FFE0A0" /><circle r={46} fill="#FFF4D0" stroke={LN} strokeWidth={7} /></g>)}
      <San y={990} chieu />
      {XA.map(([k, x, y, s], i) => (Math.abs(x - 540) > 90 || y < 1130) && <Ng key={i} who={k} x={x} y={y} size={s} p="sit" e={lang ? (k[0] === "p" ? "surprised" : "neutral") : "happy"} seed={i * 2} loc="brightness(.84)" flip={x > 540} />)}
      {GAN.map(([k, x, y, s], i) => { const em = k[0] === "t" || k === "be"; return <Ng key={i} who={k} x={x} y={y} size={s} p={tre && em ? "hold" : "sit"} e={lang ? (em ? (tre ? "happy" : "neutral") : i % 2 ? "sad" : "surprised") : "happy"} seed={i * 3 + 1} flip={x > 540 && !(tre && em)} talk={has("noi") && i % 2 === 0} them={tre && em ? { prop: "tap:baoDoBua" } : undefined} />; })}
      {has("noi") && Array.from({ length: 22 }).map((_, i) => { const u = (r01(i, 2) + f / 160) % 1; return <rect key={i} x={r01(i, 4) * W} y={300 + u * 1200} width={16} height={10} transform={`rotate(${f * 4 + i * 30} ${r01(i, 4) * W} ${300 + u * 1200})`} fill={[KIM, DIEU, "#5AB87A", "#5AA8E0"][i % 4]} opacity={1 - u} />; })}
      <Quang x={540} y={1300} r={900} k={0.3} c="#FFD070" /><Oi k={0.3} /></g>
  );
};

/** CỬA ĐIỆN: bậc cửa gỗ, nhìn từ trong ra sân */
const Cua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem");
  return (
    <g><Tuong y={1240} /><svg x={230} y={260} width={620} height={990} viewBox="230 260 620 990"><Troi g={dem ? "dem" : "chieu"} y={820} /><Cay y={860} dem={dem} /><rect x={200} y={800} width={700} height={130} fill={dem ? "#3A4060" : "#D89A6A"} stroke={LN} strokeWidth={7} /><rect x={200} y={924} width={700} height={340} fill={dem ? "#2E3450" : "#C88A62"} />{dem && [330, 740].map((x) => <g key={x}><Quang x={x} y={620} r={170} k={0.9} c="#FFC860" /><ellipse cx={x} cy={620} rx={34} ry={42} fill="#E8483A" stroke={LN} strokeWidth={6} /></g>)}</svg>
      <R x={230} y={260} w={620} h={990} k={20} /><P d="M230 260 H150 V1250 H230Z M850 260 H930 V1250 H850Z" f="#9A4A26" w={9} />{[190, 890].map((x) => <g key={x}>{[420, 700, 980].map((y) => <rect key={y} x={x - 24} y={y - 90} width={48} height={190} fill="none" stroke="#5E2A14" strokeWidth={7} />)}</g>)}
      <P d="M190 120 H890 V222 H190Z" f="#8E1C14" w={9} /><rect x={208} y={138} width={664} height={66} fill="none" stroke={KIM} strokeWidth={6} /><Chu x={540} y={190} s={48} b={900} c={KIM} a="middle" w={560}>ĐIỆN ÔNG HOÀNG CẢ</Chu>
      {!dem && <g><Bua x={66} y={520} s={0.72} r={-3} /><Bua x={1014} y={560} s={0.72} r={4} /></g>}
      <San y={1250} toi={dem} /><P d="M150 1236 H930 L960 1300 H120Z" f="#8A5228" w={9} />{dem ? <Quang x={540} y={1100} r={760} k={0.5} c="#FFC860" /> : <path d="M240 1300 H840 L1040 2060 H40Z" fill="#FFD8A0" opacity={0.26} />}<Oi k={dem ? 0.4 : 0.2} /></g>
  );
};

/** BUỒNG HỌC của Nam: tường vôi xanh nhạt, bàn kê cửa sổ. Bàn học vẽ trong nền; người ngồi quay lưng hoặc ngồi giường */
const Hoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid(), dem = has("dem"), tat = has("tat"), ngay = !dem && !tat, den = dem, gio = has("muoiMot") ? 330 : 300;
  const c = tat ? ["#24304E", "#161E38"] : dem ? ["#D8E0C0", "#8AA89A"] : ["#D8ECE4", "#A8CCC4"];
  return (
    <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c[0]} /><stop offset="100%" stopColor={c[1]} /></linearGradient></defs><rect x={-140} y={-140} width={W + 280} height={1500} fill={`url(#${id})`} />
      {/* cửa sổ */}
      <svg x={90} y={300} width={360} height={420} viewBox="90 300 360 420"><Troi g={ngay ? "ngay" : "dem"} y={700} /><Cay y={780} dem={!ngay} />{!ngay && <circle cx={360} cy={400} r={36} fill="#FFF6D8" />}</svg><R x={90} y={300} w={360} h={420} k={15} />{[162, 234, 306, 378].map((x) => <path key={x} d={`M${x} 304 V716`} stroke={LN} strokeWidth={10} />)}
      {/* đồng hồ, thời khóa biểu, lá bùa */}
      <g transform="translate(560 330)"><circle r={74} fill="#FBFAF2" stroke={LN} strokeWidth={9} />{[0, 90, 180, 270].map((a) => <path key={a} d="M0 -62 V-50" stroke={LN} strokeWidth={7} transform={`rotate(${a})`} />)}<path d="M0 0 V-36" stroke={LN} strokeWidth={10} strokeLinecap="round" transform={`rotate(${ngay ? 270 : gio})`} /><path d="M0 0 V-54" stroke={LN} strokeWidth={7} strokeLinecap="round" /></g>
      <g transform="translate(560 560)"><R x={-90} y={-90} w={180} h={200} f="#fff" k={6} /><rect x={-90} y={-90} width={180} height={44} fill="#3E8AC0" stroke={LN} strokeWidth={5} /><Chu x={0} y={-58} s={26} b={900} c="#fff" a="middle">ÔN THI</Chu>{[0, 1, 2].map((i) => <path key={i} d={`M-90 ${-8 + i * 40} H90 M${-30 + i * 60 - 30} -46 V110`} stroke="#A8B8C8" strokeWidth={4} />)}{[[-60, -20], [0, 20], [58, 60], [0, 96]].map(([x, y], i) => <path key={i} d={`M${x - 16} ${y - 8} h32`} stroke={["#D8402E", "#3E8AC0", "#4E9A5A", "#E8A02A"][i]} strokeWidth={9} />)}</g>
      {has("khongBua") ? <g><rect x={795} y={380} width={150} height={330} fill="#fff" opacity={0.3} />{[[806, 390], [934, 390]].map(([x, y]) => <path key={x} d={`M${x - 16} ${y - 8} l32 12`} stroke="#E8D8A0" strokeWidth={14} />)}</g> : <g>{!tat && <Quang x={870} y={545} r={230} k={0.6} c="#FF9A6A" />}<Bua x={870} y={545} /></g>}
      {/* giá sách */}
      <P d="M690 850 H1060 V872 H690Z" f="#A8703C" w={7} />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={704 + i * 28} y={850 - 108 + r01(i, 2) * 26} width={25} height={108 - r01(i, 2) * 26} fill={["#4E9A5A", "#D8603A", "#3E7EC0", "#E8B83A", "#8A5AB0"][i % 5]} stroke={LN} strokeWidth={5} />)}
      <rect x={-140} y={1270} width={W + 280} height={800} fill={tat ? "#1E2238" : "#C8906A"} /><path d="M-140 1270 H1220" stroke={LN} strokeWidth={8} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-140 ${1310 + i * 56 + i * i * 14} H1220`} stroke="#000" strokeOpacity={0.15} strokeWidth={5} />)}
      {/* bàn học */}
      <P d="M60 1060 H700 V1096 H60Z" f={tat ? "#5A4A4E" : "#B87A44"} w={9} /><path d="M96 1096 V1400 M664 1096 V1400" stroke={LN} strokeWidth={26} /><path d="M96 1096 V1394 M664 1096 V1394" stroke={tat ? "#4A3E44" : "#8A5228"} strokeWidth={14} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={90 + (i % 2) * 8} y={1036 - i * 26} width={150} height={24} fill={["#D8603A", "#3E7EC0", "#4E9A5A", "#E8B83A"][i]} stroke={LN} strokeWidth={5} />)}<g transform="translate(590 1058)"><path d="M0 0 L26 -110 L-50 -180" stroke={LN} strokeWidth={13} fill="none" /><P d="M-20 -206 L-104 -150 L-62 -110 L6 -176Z" f="#E8483A" w={7} /><ellipse rx={48} ry={12} fill="#E8483A" stroke={LN} strokeWidth={6} /></g>{den && <g><path d="M-84 -130 L-300 0 H60Z" transform="translate(590 1058)" fill="#FFE9A0" opacity={0.5} /><Quang x={470} y={1000} r={560} k={1} c="#FFD880" /></g>}{!tat && <g transform="translate(400 1052)"><path d="M-90 0 L-70 -26 H0 V0Z M90 0 L70 -26 H0 V0Z" fill="#FDFBF2" stroke={LN} strokeWidth={5} /></g>}
      {/* giường */}
      <P d="M760 1210 H1220 V1330 H740Z" f={tat ? "#3A4468" : "#7AA8D8"} w={9} /><P d="M740 1330 H1220 V1390 H740Z" f={tat ? "#3A3038" : "#8A5228"} w={8} /><P d="M960 1210 Q960 1150 1060 1152 H1220 V1214Z" f={tat ? "#6A7490" : "#F6F2E4"} w={7} />
      {tat && <g><path d="M100 310 H440 L900 1800 H360Z" fill="#A8C4FF" opacity={0.13} /><rect x={-140} y={-140} width={W + 280} height={H + 280} fill="#0A1030" opacity={0.2} /></g>}
      {ngay && <path d="M100 310 H440 L860 1800 H340Z" fill="#FFF4C0" opacity={0.24} />}<Oi k={tat ? 0.55 : dem ? 0.34 : 0.16} />{l_(f, 0, 1, 0, 0) > 1 && null}</g>
  );
};

/** BAN THỜ gian giữa nhà ông Tạo lúc nửa đêm: đèn dầu nhỏ, cửa buồng hé ánh sáng, bố đứng nhìn con từ cửa (vẽ sẵn) */
const Tho: React.FC = () => { const f = useCurrentFrame(); return <g><rect x={-140} y={-140} width={W + 280} height={1500} fill="#3A4468" />{[[140, 760], [820, 260], [420, 1120]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q50 -30 100 0 q30 40 -10 70 q-60 20 -100 -10 q-16 -40 10 -60Z`} fill="#fff" opacity={0.06} />)}
  <R x={790} y={420} w={260} h={860} f="#FFD890" k={13} /><rect x={800} y={900} width={240} height={372} fill="#E8B06A" /><Ng who="tao" x={910} y={1272} size={760} e="sad" flip /><P d="M790 420 H760 V1290 H790Z" f="#5A3A2A" w={7} /><path d="M796 1290 H1046 L900 1900 H420Z" fill="#FFD890" opacity={0.2} />
  <P d="M90 760 H650 V812 H90Z" f="#8A5228" w={9} /><P d="M120 812 H620 V1290 H120Z" f="#6A3A20" w={9} /><path d="M150 850 H590 V1000 H150Z M150 1030 H590 V1250 H150Z" fill="none" stroke="#4A2412" strokeWidth={7} />
  <R x={230} y={430} w={280} h={310} f="#A8261A" k={10} /><rect x={256} y={456} width={228} height={258} fill="#5A1812" stroke={KIM} strokeWidth={6} /><path d="M300 690 V560 Q370 500 440 560 V690Z" fill={KIM} opacity={0.75} /><Chu x={370} y={606} s={44} b={900} c="#8E1A12" a="middle">TỔ TIÊN</Chu>
  <g transform="translate(370 760)"><P d="M-38 0 Q-50 -48 -42 -58 H42 Q50 -48 38 0Z" f="#E8ECF0" w={6} />{[-14, 0, 14].map((a) => <g key={a}><path d={`M${a * 0.6} -60 L${a} -136`} stroke="#C83A2A" strokeWidth={5} /><circle cx={a} cy={-138} r={6} fill="#FFB84A" /></g>)}<Khoi x={0} y={-142} h={300} o={0.3} /></g><NenCay x={180} y={760} h={50} /><NenCay x={566} y={760} i={4} h={50} /><Quang x={370} y={700} r={480} k={0.85 + 0.05 * Math.sin(f / 6)} c="#FFB860" />
  <rect x={-140} y={1290} width={W + 280} height={780} fill="#2A2C48" /><path d="M-140 1290 H1220" stroke={LN} strokeWidth={8} />{[1350, 1440, 1560].map((y) => <path key={y} d={`M-140 ${y} H1220`} stroke="#000" strokeOpacity={0.2} strokeWidth={6} />)}<path d="M150 1300 H590 L700 1800 H60Z" fill="#FFB860" opacity={0.13} /><Oi k={0.44} /></g>; };

export const TRONG_BG: Record<string, BgTap> = {
  baoDoDien: {
    label: "ĐIỆN THẦY NGHI thờ Ông Hoàng Cả, nhìn vào ban: tường vàng nghệ, giá sổ sách hai bên, khám đỏ, trên ban có quyển sổ và bút lông; chiếu trống phía dưới (đứng, ngồi x≈0,3–0,7 y≈1760 size 900)",
    variants: { xua: "thuở đầu: tường vôi, ban gỗ mộc, nải chuối", rong: "về sau: dọn hết đồ, chỉ còn nải chuối và bút", dem: "đêm", gan: "máy gần", hau: "có cung văn bên phải chiếu, hầu dâng quỳ hai bên", an: "chừa chỗ cho án thư tiền cảnh", im: "cung văn ngừng hát", chu: "chữ ĐỖ phơi trên dây", bang: "băng TẠ ƠN ÔNG HOÀNG CẢ" },
    render: (v) => <Dien variant={v} />,
  },
  baoDoHang: { label: "ĐIỆN NHÌN RA CỬA: hơn hai trăm nhà ngồi kín hai bên lối chiếu, băng đỏ TẠ ƠN ÔNG HOÀNG CẢ (người đứng giữa lối x≈0,5 y≈1800)", variants: { noi: "cười nói, pháo giấy", lang: "người lớn chết lặng", tre: "bọn trẻ giơ lá bùa, tươi lên" }, render: (v) => <Hang variant={v} /> },
  baoDoCua: { label: "CỬA ĐIỆN thầy Nghi nhìn từ trong ra sân, bậc cửa gỗ (hai người đứng x≈0,28 / 0,72 y≈1740 size 940)", variants: { dem: "tối thứ Bảy, đèn lồng" }, render: (v) => <Cua variant={v} /> },
  baoDoHoc: { label: "BUỒNG HỌC của Nam: cửa sổ, đồng hồ, lịch ôn thi, lá bùa dán tường, bàn học bên trái, giường bên phải (ngồi quay lưng ở bàn x≈0,36 y≈1560 size 880; đứng bên phải x≈0,78)", variants: { dem: "đêm, đèn bàn sáng", tat: "tắt đèn, ánh trăng", khongBua: "đã gỡ lá bùa", muoiMot: "đồng hồ mười một giờ" }, render: (v) => <Hoc variant={v} /> },
  baoDoTho: { label: "BAN THỜ nhà ông Tạo nửa đêm, ông bố đứng nhìn từ cửa buồng (vẽ sẵn); người đứng quay lưng trước ban x≈0,34 y≈1740 size 900", render: () => <Tho /> },
};
