import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BuiBay, Coc, DenPin, LoHoa, MamBuon, Nen, Oi, Quang, r01, TamQuan, To, Troi, useHas, XeMay } from "./DoiTienChung";
import { KH, L, len, Roi, useNoi, vach } from "./DoiTienNguoi";

/* SÂN ĐỀN LÀNG (dựng): sân gạch đỏ, đền chính ba gian mái ngói cong, cửa bức bàn son đỏ; nhà ngang bên trái (ông Chiên ngủ), lò hóa vàng bên phải;
 * cây si già, bể nước, cột đồng trụ trước sân. Nhìn từ trong ra thì thấy tam quan và dãy bàn đổi tiền ngoài cổng.
 * Bảng màu: ngày mùa lễ gạch đỏ ấm, ngói nâu đỏ, khói hương; ba giờ sáng xanh đêm thẫm, chỉ đèn ngủ nhà ngang và trăng. */

/** đền chính ba gian: gốc = giữa chân thềm, rộng ~1000·s. toi: đêm. sang: cửa giữa hắt sáng */
const DenChinh: React.FC<{ x: number; y: number; s?: number; toi?: boolean; sang?: number }> = ({ x, y, s = 1, toi, sang = 0.5 }) => {
  const mai = toi ? "#3A2620" : "#8A3E26", tuong = toi ? "#4A3A30" : "#C8A878", son = toi ? "#4A1A16" : "#A8281E";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-560 -470 Q-300 -520 0 -560 Q300 -520 560 -470 L620 -500 Q640 -440 590 -420 L-590 -420 Q-640 -440 -620 -500Z" fill={mai} stroke={L} strokeWidth={7} />
      {vach(36).map((_, i) => <path key={i} d={`M${-560 + i * 32} -424 L${-556 + i * 32} ${-470 - Math.sin((i / 35) * Math.PI) * 80}`} stroke={toi ? "#22140E" : "#6A2A16"} strokeWidth={4} />)}
      <path d="M-120 -560 Q0 -600 120 -560" stroke={L} strokeWidth={8} fill="none" /><circle cx={0} cy={-596} r={16} fill={toi ? "#6A5A3A" : "#D8A436"} stroke={L} strokeWidth={4} />
      <rect x={-520} y={-420} width={1040} height={360} fill={tuong} stroke={L} strokeWidth={6} />
      {[-1, 0, 1].map((k) => <g key={k} transform={`translate(${k * 330} 0)`}><rect x={-130} y={-380} width={260} height={320} fill={son} stroke={L} strokeWidth={5} />{k === 0 ? <g><rect x={-110} y={-360} width={220} height={300} fill={toi ? "#1A0E0A" : "#3A1A10"} /><Quang x={0} y={-200} r={200} k={sang} c="#FFB050" /><rect x={-60} y={-300} width={120} height={150} fill={toi ? "#5A1A14" : "#C42A24"} opacity={0.8} /></g> : vach(4).map((_, i) => <g key={i}><rect x={-120 + i * 60} y={-370} width={56} height={300} fill="none" stroke={toi ? "#2A0E0A" : "#7A1A12"} strokeWidth={4} />{vach(6).map((_, j) => <path key={j} d={`M${-116 + i * 60} ${-350 + j * 20} h48`} stroke={toi ? "#2A0E0A" : "#7A1A12"} strokeWidth={3} />)}</g>)}</g>)}
      {[-520, -190, 190, 520].map((c) => <rect key={c} x={c - 20} y={-430} width={40} height={380} fill={toi ? "#3A1A14" : "#7A2418"} stroke={L} strokeWidth={5} />)}
      <path d="M-580 -60 H580 L620 0 H-620Z" fill={toi ? "#4A4440" : "#A89A86"} stroke={L} strokeWidth={5} /><path d="M-300 0 L-260 -60 M300 0 L260 -60" stroke={L} strokeWidth={4} />
    </g>
  );
};
/** nhà ngang mái ngói thấp, cửa gỗ, cửa sổ có đèn ngủ: gốc = góc dưới phải, rộng 520·s. ngu: thấy ông Chiên nằm võng/chõng trong cửa */
const NhaNgang: React.FC<{ x: number; y: number; s?: number; toi?: boolean; den?: boolean }> = ({ x, y, s = 1, toi, den }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-560 -300 L-40 -340 L20 -290 H-600Z" fill={toi ? "#3A2620" : "#8A3E26"} stroke={L} strokeWidth={6} />
      <rect x={-560} y={-290} width={540} height={290} fill={toi ? "#4A4238" : "#D2BC92"} stroke={L} strokeWidth={6} />
      <rect x={-460} y={-240} width={150} height={240} fill={toi ? "#140E0A" : "#5A3A22"} stroke={L} strokeWidth={5} />
      <rect x={-240} y={-230} width={150} height={120} fill={den ? "#FFC870" : toi ? "#141A22" : "#3A3A44"} stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M${-226 + i * 30} -230 V-110`} stroke={L} strokeWidth={5} />)}
      {den && <Quang x={-165} y={-170} r={220} k={0.6 + 0.05 * Math.sin(f / 9)} c="#FFB050" />}
    </g>
  );
};
/** sân gạch đỏ phối cảnh (chạy từ y0 xuống) */
const SanGach: React.FC<{ y0: number; toi?: boolean }> = ({ y0, toi }) => (
  <g><path d={`M-300 ${y0} H1380 V2300 H-300Z`} fill={toi ? "#3A2A28" : "#B06A4A"} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${y0 + 12 + i * i * 10} H1380`} stroke={toi ? "#2A1E1C" : "#8A4E36"} strokeWidth={3} />)}{vach(16).map((_, i) => <path key={`d${i}`} d={`M${540 + (i - 8) * 70} ${y0} L${540 + (i - 8) * 260} 2300`} stroke={toi ? "#2A1E1C" : "#8A4E36"} strokeWidth={3} />)}</g>
);
/** cây si già: gốc = gốc cây */
const CaySi: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-60 0 Q-40 -300 -80 -560 L60 -560 Q30 -300 70 0Z" fill={toi ? "#2A2420" : "#6A5444"} stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${-40 + i * 16} -500 Q${-50 + i * 18} -250 ${-36 + i * 14} 0`} stroke={toi ? "#1A1612" : "#4A3A2E"} strokeWidth={4} fill="none" />)}{vach(8).map((_, i) => <circle key={i} cx={-260 + r01(i, 2) * 520 + Math.sin(f / 40 + i) * 4} cy={-620 - r01(i, 3) * 260} r={140 + r01(i, 4) * 60} fill={toi ? "#101A16" : ["#3E6A3A", "#4E7A42", "#36603A"][i % 3]} stroke={toi ? "#0A100E" : "#2A4A2A"} strokeWidth={4} />)}</g>;
};
/** cột trụ gạch vôi của tam quan nhìn từ trong (tiền cảnh): gốc = chân cột, rộng 200·s */
const CotTo: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-100} y={-1600} width={200} height={1600} fill={toi ? "#3A342A" : "#C8B07A"} stroke={L} strokeWidth={8} /><rect x={-70} y={-1600} width={30} height={1600} fill="#000" opacity={0.15} />{vach(10).map((_, i) => <ellipse key={i} cx={-60 + r01(i, 2) * 120} cy={-100 - r01(i, 3) * 1300} rx={16 + r01(i, 4) * 20} ry={8} fill={toi ? "#2A3424" : "#8AA05A"} opacity={0.5} />)}<rect x={-120} y={-40} width={240} height={40} fill={toi ? "#2E2A24" : "#A8946A"} stroke={L} strokeWidth={6} /></g>
);
/** nền sân nhìn về đền chính */
const SanDen: React.FC<{ toi?: boolean; gio?: "ngay" | "toi" | "dem"; lo?: boolean }> = ({ toi, gio = toi ? "dem" : "ngay", lo = true }) => (
  <g>
    <Troi g={gio === "dem" ? "dem" : gio === "toi" ? "toi" : "som"} y={1100} mx={860} my={220} />
    <CaySi x={140} y={1060} s={1.0} toi={toi} />
    <DenChinh x={600} y={1080} s={0.86} toi={toi} sang={toi ? 0.15 : 0.5} />
    <SanGach y0={1080} toi={toi} />
    <NhaNgang x={250} y={1200} s={0.9} toi={toi} den={toi} />
    {lo && <LoHoa x={980} y={1230} s={0.62} lua={toi ? 0.15 : 0.4} />}
  </g>
);

const Den: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Den", variant), choi = Math.sin(f / 5) * 26;
  return (
    <g>
      {/* 5 · ngày: đền làng nhìn từ sân; ông Chiên (gầy, còng, mũ cối) quét sân bên trái; người buôn bán xách mâm vào đền */}
      {has("ngay") && <g><SanDen /><g opacity={0.9}>{vach(6).map((_, i) => <Roi key={i} who={KH[(i + 2) % 8]} x={440 + i * 90} y={1180 + (i % 2) * 14} s={0.62} lung p={i % 2 ? undefined : [440 + i * 90 + 24, 1180 - 205]} mieng="neutral" />)}{[0, 2, 4].map((i) => <MamBuon key={i} x={464 + i * 90} y={975} s={0.26} />)}</g>
        <Roi who="chien" x={250} y={1640} s={1.9} e="neutral" mat="xuong" mieng="neutral" nhin={4} ng={-8} cui={8} t={[300 + choi, 1480]} p={[360 + choi, 1420]} gp={1} /><g transform={`translate(${330 + choi} 1430) rotate(${-20 + choi * 0.3})`}><path d="M0 0 L60 260" stroke="#8A6A3A" strokeWidth={10} /><path d="M40 240 L20 330 H120 L80 240Z" fill="#C8A85A" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M${30 + i * 15} 260 L${24 + i * 18} 326`} stroke="#8A6A2A" strokeWidth={3} />)}</g>
        <Roi who="k4" x={800} y={1600} s={1.7} lung p={[830, 1060]} /><MamBuon x={830} y={1060} s={0.6} /><Oi k={0.3} /></g>}
      {/* 11c · trưa: ông Chiên ngủ say trên chõng tre trước cửa nhà ngang, mũ cối úp ngực */}
      {has("ngu") && <g><Troi g="ngay" y={1100} /><g transform="translate(250 -40) scale(1.3)"><NhaNgang x={600} y={1100} s={1} /></g><SanGach y0={1100} />
        <g transform="translate(500 1500)"><rect x={-330} y={-60} width={660} height={40} fill="#C8A86A" stroke={L} strokeWidth={5} />{vach(16).map((_, i) => <path key={i} d={`M${-320 + i * 42} -58 v36`} stroke="#8A6A3A" strokeWidth={3} />)}{[-300, 300].map((c) => <path key={c} d={`M${c} -20 V120`} stroke="#6A4A2A" strokeWidth={18} />)}</g>
        <g transform="translate(780 1440) rotate(-90)"><Roi who="chienNgu" x={0} y={0} s={1.5} e="neutral" mat="nham" mieng="neutral" t={[60, -170]} p={[60, -230]} /></g>
        <g transform="translate(640 1360)"><path d="M-60 0 Q0 -70 60 0Z" fill="#6A7A52" stroke={L} strokeWidth={4} /></g>{vach(3).map((_, i) => { const t = ((f + i * 25) % 75) / 75; return <text key={i} x={500 - t * 80} y={1300 - t * 160} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={40 + t * 20} fill="#3A3A44" opacity={Math.sin(t * Math.PI)}>z</text>; })}<Oi k={0.3} /></g>}
      {/* 15 · ba giờ sáng mười tám tháng Chạp: Lanh nấp sau cột tam quan (tiền cảnh trái), nhìn vào sân; nhà ngang còn đèn ngủ, đền tối */}
      {has("nap") && <g><SanDen toi /><Quang x={540} y={300} r={600} k={0.15} c="#8AA4D8" />{vach(3).map((_, i) => { const t = ((f + i * 25) % 75) / 75; return <text key={i} x={190 - t * 60} y={980 - t * 120} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={34 + t * 16} fill="#C8D2E8" opacity={Math.sin(t * Math.PI) * 0.8}>z</text>; })}
        <Roi who="lanh" x={260} y={1880} s={2.6} flip e="sad" mat="to" mieng="neutral" nhin={-2} t={[150, 1300]} tham /><CotTo x={110} y={1960} s={1.2} toi /><Oi k={0.6} /></g>}
      {/* 15b · có người dắt xe máy tắt máy vào sân, áo khoác da; chỉ ánh trăng và đèn ngủ */}
      {has("dat") && <g><SanDen toi lo={false} /><Quang x={540} y={300} r={600} k={0.15} c="#8AA4D8" /><g transform={`translate(${len(f, 0, 200, 860, 600)} 0)`}><XeMay x={0} y={1520} s={0.9} flip /><Roi who="onDem" x={60} y={1560} s={1.8} flip e="neutral" mat="xuong" mieng="neutral" nhin={-4} t={[-130, 1300]} p={[-60, 1290]} /></g>
        <CotTo x={1100} y={1980} s={1.1} toi /><Oi k={0.6} /></g>}
      {/* 17 · Lanh ngồi thụp sau cột, hai tay bịt miệng; ngoài cổng dãy bàn đổi tiền tối om */}
      {has("thup") && <g><Troi g="dem" y={1100} mx={200} my={200} /><g transform="translate(560 1180)"><TamQuan x={0} y={0} s={0.9} toi trong="#0A0C14" /></g><SanGach y0={1180} toi />
        <g opacity={0.8}>{vach(3).map((_, i) => <g key={i} transform={`translate(${470 + i * 70} ${1090 - i * 8}) scale(${0.32 - i * 0.04})`}><path d="M-180 0 L-150 -90 H150 L180 0Z M-184 0 H184 L178 172 H-178Z" fill="#3A3A44" stroke={L} strokeWidth={5} /></g>)}</g>
        <CotTo x={980} y={2000} s={1.2} toi /><Roi who="lanh" x={700} y={1920} s={3.0} quy e="sad" mat="khoc" mieng="sad" nhin={2} t={[650, 1300]} p={[750, 1300]} cui={6} tham /><Oi k={0.6} /></g>}
      {/* 17b · đêm nhìn cao xuống sân: vệt sáng mờ chạy vòng từ hòm trong đền ra cổng, tới dãy bàn, rồi quay vào (vòng tiền đi) */}
      {has("vong") && <g><g transform="translate(540 960) scale(0.7) translate(-540 -960)"><SanDen toi /></g><SanGach y0={1700} toi /><path d="M-300 1540 H1380 V1700 H-300Z" fill="#3A342A" />
        <g transform="translate(540 1820) scale(0.5)"><TamQuan x={0} y={0} s={0.9} toi trong="#0A0C14" /></g>
        {(() => { const d = "M540 1000 C 980 1100 1000 1700 600 1800 C 200 1900 60 1500 300 1240 C 380 1140 460 1060 540 1000", t = (f % 120) / 120; return <g><path d={d} stroke="#FFD27A" strokeWidth={10} fill="none" strokeDasharray="30 26" strokeDashoffset={-f * 4} opacity={0.55} /><Quang x={540} y={1000} r={120} k={0.4} c="#FFD27A" />{vach(4).map((_, i) => { const a = ((t + i / 4) % 1) * Math.PI * 2; return <Coc key={i} x={600 + Math.cos(a + 1.2) * 360} y={1400 + Math.sin(a + 1.2) * 400} m={(["2", "5", "1", "2"] as const)[i]} s={0.38} r={a * 20} />; })}</g>; })()}<Oi k={0.55} /></g>}
      {/* 22 · sân đông người dự lễ trả lộc; chị buôn vịt (nón quai thao) lục túi giơ cao mấy tờ tiền chấm đỏ */}
      {has("vit") && <g><g transform="translate(-200 -300) scale(1.35)"><SanDen lo={false} /></g>{vach(5).map((_, i) => <Roi key={i} who={KH[(i + 1) % 8]} x={80 + i * 230} y={1500 + (i % 2) * 20} s={1.4} e="surprised" mieng="neutral" nhin={i < 2 ? 5 : -5} />)}
        <Roi who="vit" x={560} y={2140} s={3.5} e="angry" mieng="angry" o={noi} nhin={-2} t={[420, 1700]} p={[760, 1060]} gp={1} />{[0, 1, 2].map((i) => <To key={i} x={770 + i * 30} y={1010 - i * 22} m={(["5", "2", "1"] as const)[i]} s={0.7} r={-20 + i * 12} cham />)}<Roi who="vit" x={560} y={2140} s={3.5} chiTay t={[420, 1700]} p={[760, 1060]} gp={1} /><Oi k={0.3} /></g>}
      {/* 24b · bà Thìa ôm cọc tiền bốn triệu quay ra cổng (đi về phía tam quan), người dự lễ dạt ra nhìn theo */}
      {has("ra") && <g><Troi g="som" y={1100} mx={200} my={200} /><g transform="translate(540 1160)"><TamQuan x={0} y={0} s={0.95} trong="#4A3A30" /></g><SanGach y0={1160} />
        {[[120, 1500, "k3"], [260, 1530, "k1"], [820, 1520, "k5"], [960, 1500, "k8"]].map(([x, y, w], i) => <Roi key={i} who={w as string} x={x as number} y={y as number} s={1.45} e="sad" mieng="neutral" nhin={i < 2 ? 6 : -6} />)}
        <Roi who="ba" x={540} y={len(f, 0, 220, 1780, 1640)} s={len(f, 0, 220, 2.4, 2.15)} lung ng={-4} t={[470, 1450]} p={[610, 1450]} /><Oi k={0.35} /></g>}
      {/* hình cho câu mời theo dõi: sân đền chiều muộn vắng người, khói lò hóa vàng */}
      {has("chieu") && <g><SanDen gio="toi" /><Quang x={540} y={760} r={500} k={0.3} c="#FFB050" /><Oi k={0.4} /></g>}
      <BuiBay n={12} c={has("nap") || has("dat") || has("thup") || has("vong") ? "#C8D8F0" : "#FFF0D0"} />
    </g>
  );
};

export const DEN_BG: Record<string, BgTap> = {
  doiTienDen: {
    label: "Sân đền làng (sân gạch đỏ, đền chính ba gian cửa son, nhà ngang trái, lò hóa vàng phải, cây si già); đêm có cột tam quan tiền cảnh; người vẽ sẵn",
    variants: { ngay: "ngày, ông cụ mũ cối quét sân, người xách mâm vào đền", ngu: "trưa, ông cụ ngủ trên chõng trước nhà ngang", nap: "ba giờ sáng, cô gái nấp sau cột nhìn vào sân", dat: "đêm, người áo da dắt xe máy vào sân", thup: "đêm, cô gái ngồi thụp sau cột bịt miệng, ngoài cổng bàn tối",
      vong: "đêm nhìn cao: vệt sáng vòng tiền từ đền ra cổng rồi quay vào", vit: "sân đông, chị đội nón quai thao giơ tiền chấm đỏ", ra: "bà cụ ôm cọc tiền đi ra tam quan, người dạt ra nhìn", chieu: "sân đền chiều muộn vắng", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Den variant={v} />,
  },
};
