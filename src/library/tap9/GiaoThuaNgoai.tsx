import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CauDoi, CayDao, Chu, CongSat, DapXe, DayNhay, DenDuong, Glow, GiayGap, L, Ng, Nghieng, Nha2Tang, NhaNho, PhaoHoa, S, Toi, XeDap, BatHuong, CS, Canh, buoc } from "./GiaoThuaChung";
import { BoAmChen } from "./GiaoThuaMon";

/* Cảnh ngoài trời tập giao-thua-bo-ngoai-cong. Đêm giao thừa: trời mận chín, đèn đường vàng, đèn nháy (khác hẳn đêm xanh lam có trăng của bo-sang-nha-hang-xom). */
type V = { v: string[] };
const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TroiDem: React.FC<{ phao?: boolean }> = ({ phao }) => (
  <g>
    <defs><linearGradient id="gtTroi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1E1226" /><stop offset="55%" stopColor="#3E2038" /><stop offset="100%" stopColor="#6E3A3C" /></linearGradient></defs>
    <rect x={-120} y={-120} width={1320} height={1420} fill="url(#gtTroi)" />
    {[[90, 130], [250, 300], [420, 90], [610, 240], [960, 150], [1010, 420], [180, 480], [760, 380]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#FFE6C0" opacity={0.6} />)}
    {phao && <g><PhaoHoa x={250} y={330} r={130} c="#FFB04A" /><PhaoHoa x={820} y={250} r={160} tre={38} c="#FF7A8A" /></g>}
  </g>
);
const TroiNgay: React.FC<{ chieu?: boolean; am?: boolean }> = ({ chieu, am }) => (
  <g><rect x={-120} y={-120} width={1320} height={1420} fill={chieu ? "#F2B77A" : am ? "#CFCFC6" : "#F7E9C8"} />{chieu ? <circle cx={210} cy={560} r={90} fill="#F8D48A" /> : !am && <circle cx={860} cy={300} r={74} fill="#FBD98A" />}
    {[[130, 260, 150], [640, 180, 120], [420, 420, 100]].map(([x, y, r], i) => <g key={i} fill={chieu ? "#F8CD9A" : am ? "#DEDDD4" : "#FFF7E4"}><ellipse cx={x} cy={y} rx={r} ry={r * 0.26} /><ellipse cx={x + r * 0.3} cy={y - r * 0.2} rx={r * 0.5} ry={r * 0.24} /></g>)}</g>
);
const Xom: React.FC<{ y: number; c: string; den?: boolean }> = ({ y, c, den }) => (
  <g>{[[-60, 190, 130], [150, 150, 170], [330, 210, 120], [560, 160, 160], [740, 220, 130], [970, 200, 170]].map(([x, w, h], i) => <g key={i} fill={c}><rect x={x} y={y - h * 0.62} width={w} height={h * 0.62 + 4} /><path d={`M${x - 16} ${y - h * 0.6} L${x + w / 2} ${y - h} L${x + w + 16} ${y - h * 0.6}Z`} />{den && i % 2 === 0 && <rect x={x + w * 0.4} y={y - h * 0.4} width={26} height={26} fill="#FFC867" />}</g>)}</g>
);
const Cau: React.FC<{ x: number; y: number; cao: number; toi?: boolean }> = ({ x, y, cao, toi }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y})`}><path d={`M-8 0 L-6 ${-cao} h12 L8 0Z`} fill={toi ? "#4A3840" : "#A9A08C"} stroke={L} strokeWidth={3} />{[-160, -120, -75, -30, 10, 45].map((a, i) => <path key={a} d="M0 0 Q60 -36 130 -8 Q70 -8 0 0Z" transform={`translate(0 ${-cao}) rotate(${a + Math.sin(f / 30 + i) * 2})`} fill={toi ? "#3A3A3E" : "#5C9A56"} stroke={L} strokeWidth={3} />)}</g>;
};
const Gach: React.FC<{ y: number; c: string; m: string }> = ({ y, c, m }) => (
  <g><rect x={-120} y={y} width={1320} height={2060 - y} fill={c} />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={-120} x2={1200} y1={y + 44 + i * i * 20 + i * 44} y2={y + 44 + i * i * 20 + i * 44} stroke={m} strokeWidth={4} />)}{[-60, 140, 340, 540, 740, 940, 1140].map((x) => <path key={x} d={`M${x} ${y} L${(x - 540) * 2.3 + 540} 2060`} stroke={m} strokeWidth={3} />)}<line x1={-120} x2={1200} y1={y} y2={y} stroke={L} strokeWidth={5} /></g>
);

/** CỔNG NHÌN TỪ SÂN RA: nền cổng y=1180 (người ngoài cổng cỡ ~470), sân gạch phía dưới, người trong sân y≈1660–1780 */
export const Cong: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k);
  const dem = has("dem"), chieu = has("chieu"), mo = has("mo") ? 1 : 0;
  const keo = has("keo") ? interpolate(f, [4, 40], [0, 1], kep) : mo;
  return (
    <g>
      {dem ? <TroiDem phao={has("phao")} /> : <TroiNgay chieu={chieu} />}
      <Xom y={900} c={dem ? "#2E1C30" : chieu ? "#C98A62" : "#D9BE92"} den={dem} />
      <rect x={-120} y={896} width={1320} height={300} fill={dem ? "#54384A" : chieu ? "#C9985E" : "#A9BE80"} />
      <rect x={-120} y={1010} width={1320} height={200} fill={dem ? "#5E4650" : "#C9B798"} /><line x1={-120} x2={1200} y1={1010} y2={1010} stroke={L} strokeWidth={4} />
      <DenDuong x={730} y={1020} cao={620} flip sang={dem} dat={130} />
      {has("bo") && <Nghieng v="thuoc" x={530} y={1166} size={500} flip lean={4} mieng="thang" bongDat={false} />}
      {has("ngai") && <Ng v="ngai" x={540} y={1172} size={490} e="sad" p="hold" them={{ prop: "incense" }} />}
      {has("ngaiNho") && <g><XeDap x={690} y={1160} s={0.8} /><Ng v="ngai" x={470} y={1168} size={440} e="sad" p="hold" them={{ prop: "incense" }} /></g>}
      {has("thoa") && <Ng v="thoa" x={560} y={1172} size={490} e="sad" p="idle" />}
      {has("nhan") && <g><Nghieng v="nguoiA" x={430 + Math.min(f, 200) * 0.5} y={1160} size={400} {...buoc(f)} mieng="cuoi" /><Nghieng v="nguoiB" x={300 + Math.min(f, 200) * 0.5} y={1160} size={420} {...buoc(f + 9)} mieng="cuoi" /></g>}
      {/* tường rào hai bên */}
      <g {...S}><rect x={-120} y={820} width={290} height={362} fill={dem ? "#7A5E58" : "#E8D6AE"} /><rect x={910} y={820} width={290} height={362} fill={dem ? "#7A5E58" : "#E8D6AE"} /><rect x={-130} y={796} width={304} height={30} fill={dem ? "#6E4A46" : "#B85A42"} /><rect x={906} y={796} width={304} height={30} fill={dem ? "#6E4A46" : "#B85A42"} /></g>
      <CongSat x={540} y={1182} rong={620} cao={520} mo={keo} toi={dem} khoa={has("khoa")} huong={has("huong")} den={dem} />
      <DayNhay x1={-20} y1={760} x2={250} y2={560} v={30} n={7} sang={dem} /><DayNhay x1={830} y1={560} x2={1100} y2={760} v={30} n={7} sang={dem} /><DayNhay x1={250} y1={560} x2={830} y2={560} v={-60} n={13} sang={dem} />
      <Gach y={1182} c={dem ? "#7A5650" : chieu ? "#C98E62" : "#D2A27A"} m={dem ? "#62433F" : "#B58660"} />
      {dem && <path d="M240 1182 H840 L1010 1500 H70Z" fill="#FFBE4C" opacity={0.16} />}
      {dem && !keo && <g stroke="#2A1826" strokeWidth={10} opacity={0.4}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${280 + i * 47} 1182 L${150 + i * 71} 1490`} />)}</g>}
      {has("giayRoi") && <GiayGap x={540} y={1250} s={0.6} r={-12} />}
      {has("dao") && <CayDao x={930} y={1420} s={0.92} />}
      {has("daoT") && <CayDao x={140} y={1420} s={0.92} />}
      {dem && <Toi o={0.12} />}
      {has("muop") && <Ng v="muop" x={330 + Math.sin(f / 26) * 40} y={1650} size={500} e="happy" p="cheer" />}
      {has("tNoi") && <Ng v="tuyen" x={330} y={2080} size={1200} e="sad" noi={has("noi")} />}
      {has("tGan") && <Ng v="tuyen" x={660} y={2330} size={1560} e="neutral" noi={has("noi")} />}
      {has("tKeo") && <Nghieng v="tuyenTran" x={250} y={1620} size={860} lean={10} tay1={[208, 150]} tay2={[176, 196]} mieng="buon" noi={has("noi")} tail={0.8} />}
    </g>
  );
};

/** SÁT SONG CỔNG: người đứng sau song, mặt lọt giữa hai song (mặt y≈830); nền: `nha` = nhìn từ ngõ vào sân, `loi` = nhìn từ sân ra ngõ.
 *  Người sau cổng: tuyen (hai tay nắm song), ngai (cầm nén hương), thoa. `bo` = ông Thược đứng gần bên phải, nghiêng, nhìn về cuối xóm */
export const Song: React.FC<V & { noi?: boolean }> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k);
  const dem = has("dem"), chieu = has("chieu"), noi = has("noi");
  const Nam: React.FC<{ x: number; y: number; ao: string; kx: number; da?: string }> = ({ x, y, ao, kx, da = "#F3D7BE" }) => (
    <g {...S} fill="none"><path d={`M${x + (kx - x) * -8} ${y - 98} L${kx} ${y + 190} L${x} ${y + 40}`} stroke={L} strokeWidth={64} /><path d={`M${x + (kx - x) * -8} ${y - 98} L${kx} ${y + 190} L${x} ${y + 40}`} stroke={ao} strokeWidth={54} /></g>
  );
  const Dam: React.FC<{ x: number; y: number; da?: string; lat?: boolean }> = ({ x, y, da = "#F3D7BE", lat }) => (
    <g transform={`translate(${x + Math.sin(f * 0.9) * (has("run") ? 1.6 : 0)} ${y}) scale(${lat ? -1 : 1} 1)`} {...S} fill={da}><path d="M-38 34 Q-46 -36 0 -42 Q46 -36 38 34 Q0 50 -38 34Z" />{[-30, -8, 14].map((k) => <rect key={k} x={-40} y={k} width={62} height={24} rx={12} />)}<rect x={-26} y={-46} width={30} height={46} rx={14} transform="rotate(-30)" /></g>
  );
  return (
    <g>
      {has("nha") ? (
        <g>{dem ? <TroiDem phao={has("phao")} /> : <TroiNgay chieu={chieu} />}<Nha2Tang x={600} y={1300} s={1.25} dem={dem} /><DayNhay x1={-40} y1={300} x2={1120} y2={240} v={70} n={16} sang={dem} r={13} /><rect x={-120} y={1290} width={1320} height={770} fill={dem ? "#6A4A48" : "#D2A27A"} />{dem && <Toi o={0.28} />}</g>
      ) : (
        <g>{dem ? <TroiDem /> : <TroiNgay chieu={chieu} />}<Xom y={1020} c={chieu ? "#C98A62" : "#D9BE92"} /><Cau x={130} y={1020} cao={520} /><Cau x={985} y={1020} cao={430} /><rect x={-120} y={1016} width={1320} height={1040} fill={chieu ? "#C9985E" : "#A9BE80"} /><rect x={-120} y={1180} width={1320} height={880} fill="#C9B798" /></g>
      )}
      {has("tuyen") && <Ng v="tuyen" x={has("bo") ? 330 : 540} y={1700} size={1080} e="sad" noi={noi} tail={0.6} />}
      {has("ngai") && <Ng v="ngai" x={540} y={1720} size={1080} e="sad" noi={noi} them={{ headwear: undefined }} />}
      {has("thoa") && <Ng v="thoa" x={540} y={1720} size={1080} e={has("gian") ? "angry" : "sad"} noi={noi} />}
      {has("tuyen") && <g transform={`translate(${(has("bo") ? 330 : 540) - 270} 620) scale(2.7)`}><path d="M118 140 L136 136 Q143 138 144 150 L146 263 H104 V170Z" fill="#C9573F" /><path d="M136 135 Q143 138 144 150 L146 264 H104" stroke={L} strokeWidth={3.4} fill="none" /></g>}
      {has("tuyen") && <g><Nam x={(has("bo") ? 330 : 540) - 190} y={1130} ao="#C9573F" kx={(has("bo") ? 330 : 540) - 200} /><Nam x={(has("bo") ? 330 : 540) + 190} y={1130} ao="#C9573F" kx={(has("bo") ? 330 : 540) + 200} /></g>}
      {/* song cổng */}
      <g {...S} strokeWidth={5}>
        {[-2, -1, 0, 1, 2, 3, 4, 5, 6].map((i) => { const x = (has("bo") ? 330 : 540) - 190 + (i - 0) * 380 - (i > 0 ? 0 : 0); return x < -80 || x > 1160 ? null : <g key={i}><rect x={x - 17} y={-60} width={34} height={1500} fill={dem ? "#2E3650" : CS.cong} /><path d={`M${x - 7} -60 V1360`} stroke={dem ? "#C88A44" : "#8E9EB6"} strokeWidth={6} strokeLinecap="butt" /></g>; })}
        <rect x={-120} y={420} width={1320} height={34} fill={dem ? "#2E3650" : CS.cong} />
        <rect x={-120} y={1360} width={1320} height={700} fill={dem ? "#2E3650" : CS.cong} />
        <rect x={-120} y={1360} width={1320} height={34} fill={dem ? "#3E4868" : CS.congSang} />
        <rect x={60} y={1450} width={440} height={520} fill="none" strokeOpacity={0.6} /><rect x={580} y={1450} width={440} height={520} fill="none" strokeOpacity={0.6} />
      </g>
      {has("tuyen") && <g><Dam x={(has("bo") ? 330 : 540) - 190} y={1130} /><Dam x={(has("bo") ? 330 : 540) + 190} y={1130} lat /></g>}
      {has("ngai") && <g><path d="M728 1240 L712 960" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M728 1240 L713 966" stroke="#C8965A" strokeWidth={8} strokeLinecap="round" /><path d="M728 1240 L723 1150" stroke="#D8453A" strokeWidth={8} /><Dam x={730} y={1210} lat /></g>}
      {has("khoa") && <g><path d="M470 1396 q70 40 140 0" stroke={L} strokeWidth={22} fill="none" /><path d="M470 1396 q70 40 140 0" stroke="#A8ACB4" strokeWidth={12} strokeDasharray="18 8" fill="none" /></g>}
      {has("bo") && <g><Glow x={980} y={560} r={520} o={0.3} /><Nghieng v="thuoc" x={830} y={2230} size={1330} lean={3} bongDat={false} tho={1.2} /><path d="M700 1180 Q706 960 752 850" stroke="#FFC24E" strokeWidth={0} fill="none" /></g>}
    </g>
  );
};

/** NGÕ TRƯỚC CỔNG NHÌN NGANG (hình cốt, bìa): nhà hai tầng và cổng bên trái, cột đèn đường, ngõ chạy sang phải tới nhà nhỏ của ông Ngãi cuối xóm còn sáng đèn.
 *  bo = ông Thược đứng dưới đèn nhìn sang phải · tuyen = Tuyển đứng ở cổng mở · gan = phóng gần · mo = cổng mở */
export const Ngo: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k); const mo = has("mo");
  const than = (
    <g>
      <TroiDem phao={has("phao")} />
      <path d="M560 900 Q800 850 1200 880 V1160 H560Z" fill="#3A2234" />
      <Cau x={760} y={890} cao={210} toi /><Cau x={1040} y={900} cao={250} toi />
      <NhaNho x={905} y={950} s={0.62} dem />
      <Nha2Tang x={130} y={1010} s={0.86} dem />
      {/* tường, cổng */}
      <g {...S}><rect x={-130} y={760} width={90} height={330} fill="#7A5E58" /><rect x={500} y={760} width={150} height={330} fill="#7A5E58" /><path d="M650 790 L720 830 V1060 L650 1090Z" fill="#5E4448" /><rect x={496} y={736} width={160} height={28} fill="#6E4A46" /></g>
      <CongSat x={222} y={1092} rong={440} cao={430} toi mo={mo ? 1 : 0} khoa={!mo} n={5} den />
      <DayNhay x1={-60} y1={420} x2={470} y2={560} v={50} n={13} /><DayNhay x1={-60} y1={640} x2={20} y2={580} v={10} n={3} />
      {/* mặt ngõ */}
      <path d="M-120 1090 H1200 V2060 H-120Z" fill="#6E4A44" /><path d="M640 1090 L880 962 H960 L1200 1060 V1100 H640Z" fill="#6E4A44" /><path d="M-120 1090 H640 L880 962" stroke={L} strokeWidth={5} fill="none" /><path d="M960 962 L1200 1052" stroke={L} strokeWidth={5} fill="none" />
      <path d="M-120 1330 H1200 M-120 1620 H1200" stroke="#5A3A38" strokeWidth={5} /><path d="M100 1420 h180 M620 1500 h220 M300 1740 h260" stroke="#5A3A38" strokeWidth={5} />
      {mo && <path d="M10 1092 H434 L560 1300 H-60Z" fill="#FFD27A" opacity={0.2} />}
      <DenDuong x={690} y={1150} cao={760} flip dat={20} />
      {has("tuyen") && <Nghieng v="tuyenTran" x={250} y={1150} size={500} tay1={[150, 210]} mieng="buon" dau={-3} />}
      {has("bo") && <g><Nghieng v="thuoc" x={545} y={1190} size={610} lean={4} bongDat={false} dau={-2} />{[0, 1, 2].map((i) => { const t = ((f + i * 30) % 90) / 90; return <circle key={i} cx={530 + i * 30 + Math.sin(t * 6 + i) * 16} cy={1120 - t * 260} r={3.4} fill="#FFB45A" opacity={(1 - t) * 0.8} />; })}</g>}
    </g>
  );
  return <g>{has("gan") ? <g transform="translate(560 1000) scale(1.42) translate(-600 -930)">{than}</g> : than}</g>;
};

/** CỔNG NHÌN NGANG (cánh cổng dựng sống ở giữa, x≈540): bên trái là ngõ, bên phải là sân. Người đứng y≈1640.
 *  chieu + dua = Thỏa đưa tờ giấy qua khe song · doc = Tuyển đọc giấy · cai (gan) = hai người cãi nhau · dem mo vao = Thỏa bước qua cổng, ông Thược bước theo */
export const Ngang: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k); const dem = has("dem"), noi = has("noi"), noiT = has("noiT");
  const di = interpolate(f, [0, 95], [0, 1], kep), theo = interpolate(f, [70, 190], [0, 1], kep);
  const than = (
    <g>
      {dem ? <TroiDem phao /> : <TroiNgay chieu />}
      <Xom y={1040} c={dem ? "#2E1C30" : "#C98A62"} den={dem} />
      <g><Nha2Tang x={960} y={1240} s={1.02} dem={dem} />{dem && <DayNhay x1={560} y1={420} x2={1140} y2={330} v={40} n={9} />}</g>
      <DenDuong x={90} y={1240} cao={900} sang={dem} dat={330} />
      <rect x={-120} y={1236} width={660} height={820} fill={dem ? "#6E4A44" : "#C9A888"} /><rect x={540} y={1236} width={660} height={820} fill={dem ? "#7A5650" : "#D2A27A"} />
      <line x1={-120} x2={1200} y1={1236} y2={1236} stroke={L} strokeWidth={5} />
      {[1330, 1450, 1600, 1790].map((y) => <path key={y} d={`M560 ${y} H1200`} stroke={dem ? "#62433F" : "#B58660"} strokeWidth={4} />)}
      {/* trụ xa, cánh cổng, trụ gần */}
      <g {...S}><rect x={508} y={560} width={64} height={690} fill={dem ? CS.truDem : CS.tru} /><rect x={494} y={532} width={92} height={32} fill={dem ? "#6E4A46" : "#B85A42"} /></g>
      {has("mo") ? <g transform="translate(572 1420)"><Canh w={330} h={760} toi={dem} /></g> : (
        <g {...S}><rect x={522} y={640} width={36} height={960} fill={dem ? "#2E3650" : CS.cong} /><path d="M532 1240 V1590" stroke={CS.congSang} strokeWidth={7} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M522 ${690 + i * 62} h36`} strokeWidth={3} />)}<path d="M522 640 L540 590 L558 640Z" fill={CS.mui} /></g>
      )}
      {has("dua") && <g>
        <Nghieng v="thoa" x={270} y={1690} size={900} tay1={[218, 208]} lean={5} mieng="buon" noi={noi} cam={<GiayGap x={12} y={-6} s={0.34} r={-4} />} />
        <Nghieng v="tuyen" x={880} y={1690} size={900} flip lean={-3} mieng="thang" />
      </g>}
      {has("doc") && <g>
        <Nghieng v="thoa" x={210} y={1690} size={900} mieng="buon" dau={6} />
        <Nghieng v="tuyen" x={800} y={1690} size={900} flip lean={6} dau={16} tay1={[182, 178]} tay2={[176, 192]} mieng="buon" noi={noiT} cam={<g transform="rotate(-10)"><path d="M-2 -52 H52 V26 H-2Z" fill="#F2E2B4" {...S} strokeWidth={3} /><path d="M8 -38 h34 M8 -24 h34 M8 -10 h22" stroke="#6A5A8E" strokeWidth={3} /></g>} />
      </g>}
      {has("cai") && <g>
        <Nghieng v="thoa" x={180} y={2080} size={1240} mieng="buon" lean={-3} noi={noi} />
        <Nghieng v="tuyen" x={880} y={2080} size={1240} flip lean={9} mieng="buon" tay1={[190, 176]} noi={noiT} cam={<GiayGap x={16} y={-8} s={0.36} r={-14} />} />
      </g>}
      {has("vao") && <g>
        <Nghieng v="thuoc" x={170 + theo * 320} y={1660} size={820} {...(theo > 0 && theo < 1 ? buoc(f, 26, 8) : {})} lean={3} mieng={theo > 0.4 ? "cuoi" : "thang"} bongDat={false} dau={theo > 0 ? 0 : -3} />
        <Nghieng v="thoa" x={360 + di * 390} y={1700} size={860} {...(di < 1 ? buoc(f, 34, 6) : {})} mieng="thang" />
        <Nghieng v="tuyenTran" x={1090} y={1690} size={840} flip mieng="buon" dau={4} tay1={[120, 200]} />
      </g>}
      {dem && <Toi o={0.1} />}
      {has("truoc") && null}
    </g>
  );
  return than;
};

/** CHẠY CHÂN ĐẤT ra cuối xóm trong đêm: cảnh hai bên trôi */
export const Chay: React.FC<V> = () => {
  const f = useCurrentFrame(); const t = f * 15;
  const lap = (w: number, k: number) => -((t * k) % w);
  return (
    <g>
      <TroiDem phao />
      <g transform={`translate(${lap(1080, 0.12)} 0)`}>{[0, 1080].map((d) => <g key={d} transform={`translate(${d} 0)`}><Xom y={980} c="#2E1C30" den /><Cau x={300} y={980} cao={330} toi /><Cau x={880} y={980} cao={280} toi /></g>)}</g>
      <rect x={-120} y={976} width={1320} height={200} fill="#4A3040" />
      <g transform={`translate(${lap(900, 0.5)} 0)`}>{[-900, 0, 900, 1800].map((d) => <g key={d} transform={`translate(${d} 0)`}><rect x={0} y={960} width={560} height={250} fill="#7A5E58" {...S} /><rect x={-10} y={936} width={580} height={28} fill="#6E4A46" {...S} /><rect x={620} y={820} width={190} height={390} fill="#5A3A3A" {...S} /><DayNhay x1={0} y1={900} x2={560} y2={900} v={26} n={10} /></g>)}</g>
      <rect x={-120} y={1206} width={1320} height={860} fill="#6E4A44" /><line x1={-120} x2={1200} y1={1206} y2={1206} stroke={L} strokeWidth={5} />
      <g transform={`translate(${lap(1300, 0.9)} 0)`}>{[0, 1300].map((d) => <DenDuong key={d} x={500 + d} y={1260} cao={960} dat={260} />)}</g>
      <g stroke="#5A3A38" strokeWidth={6} transform={`translate(${lap(500, 1)} 0)`}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${i * 500} 1400 h190 M${i * 500 + 260} 1560 h170 M${i * 500 + 90} 1760 h230`} />)}</g>
      <Nghieng v="tuyenTran" x={500} y={1610 - Math.abs(Math.sin(f / 4)) * 26} size={860} {...buoc(f, 54, 4)} lean={17} mieng="buon" tay1={[150 + Math.sin(f / 4) * 46, 208 - Math.abs(Math.sin(f / 4)) * 20]} tay2={[130 - Math.sin(f / 4) * 46, 208]} dau={-8} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${120 - i * 40} ${1180 + i * 130} h${120 + i * 30}`} stroke="#FFE2B0" strokeWidth={5} opacity={0.35} strokeLinecap="round" />)}
    </g>
  );
};

/** SÂN NHÀ CŨ cấp bốn, sáng mùng một mấy năm trước: cổng gỗ mở. ngai = ông Ngãi đạp xe vào · noiChuyen = ông Ngãi nói nhỏ, Tuyển nghe điện thoại · ve = ông Ngãi dắt xe ra về, Tuyển còn nghe máy
 *  thoa = Thỏa dắt chiếc xe ấy vào cổng sắt mở (mùng một năm nay) */
export const SanCu: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k); const noi = has("noi");
  return (
    <g>
      <TroiNgay />
      <Xom y={980} c="#D9BE92" />
      <rect x={-120} y={976} width={1320} height={230} fill="#A9BE80" />
      <g {...S}><rect x={420} y={700} width={780} height={500} fill="#E4CC98" /><path d="M350 716 L470 500 H1200 V716Z" fill="#A84E38" /><path d="M400 640 H1200 M430 580 H1200" stroke="#8A3C2A" strokeWidth={4} /><rect x={700} y={850} width={200} height={350} fill="#6E4630" /><rect x={716} y={866} width={80} height={334} fill="#4E3022" /><rect x={500} y={880} width={130} height={150} fill="#8DB8CE" /><rect x={400} y={1196} width={800} height={36} fill="#C9B79A" /></g>
      <CauDoi x={668} y={840} chu={["XUÂN", "VỀ", "TRĂM", "NHÀ"]} s={0.74} /><CauDoi x={940} y={840} chu={["TẾT", "ĐẾN", "MỌI", "NGƯỜI"]} s={0.74} />
      <Cau x={330} y={1200} cao={640} />
      <Gach y={1206} c="#C98A66" m="#AE7452" />
      <CayDao x={990} y={1330} s={0.8} />
      {has("ngai") && <DapXe v="ngai" x={interpolate(f, [0, 110], [60, 500], kep)} y={1640} s={1.55} f={Math.min(f, 110)} dung={f > 110} />}
      {has("noiChuyen") && <g><Nghieng v="ngai" x={350} y={1680} size={820} lean={5} mieng="cuoi" noi={noi} tay1={[176, 214]} /><Ng v="tuyen" x={760} y={1690} size={820} p="ngheMay" them={{ prop: "phone" }} e="neutral" flip /></g>}
      {has("ve") && <g><g transform="translate(300 1370)"><XeDap x={60} y={0} s={0.86} flip f={-f * 0.5} /><Nghieng v="ngai" x={0} y={0} size={420} flip {...buoc(f, 20, 10)} tay1={[170, 200]} tay2={[166, 204]} /></g><Ng v="tuyen" x={740} y={1900} size={1050} p="ngheMay" them={{ prop: "phone" }} e="neutral" /></g>}
    </g>
  );
};
/** CON THỎA DẮT XE vào cổng sắt mở, sáng mùng một: soi lại hình ông Ngãi đạp xe */
export const ThoaVao: React.FC<V> = () => {
  const f = useCurrentFrame(); const x = interpolate(f, [0, 130], [90, 430], kep);
  return (
    <g>
      <TroiNgay /><Xom y={980} c="#D9BE92" /><rect x={-120} y={976} width={1320} height={240} fill="#A9BE80" />
      <Nha2Tang x={830} y={1210} s={1.05} /><DayNhay x1={540} y1={420} x2={1140} y2={340} v={40} n={9} sang={false} />
      <g {...S}><rect x={120} y={640} width={70} height={580} fill={CS.tru} /><rect x={106} y={612} width={98} height={30} fill="#B85A42" /></g><g transform="translate(192 1280)"><Canh w={250} h={600} n={5} /></g>
      <Gach y={1210} c="#D2A27A" m="#B58660" />
      <CayDao x={960} y={1420} s={0.9} />
      <XeDap x={x + 150} y={1700} s={1.4} f={Math.min(f, 130) * 0.6} />
      <Nghieng v="thoa" x={x - 40} y={1720} size={860} {...(f < 130 ? buoc(f, 28, 8) : {})} tay1={[196, 196]} tay2={[190, 200]} mieng="cuoi" lean={4} />
    </g>
  );
};

/** SÂN NHÀ MỚI ĐÊM GIAO THỪA: mâm cúng ngoài trời, nhà hai tầng sáng đèn sau lưng. Người đứng y≈1660 (Tuyển quay lưng vẽ sẵn: tuyen) */
export const SanDem: React.FC<V> = ({ v }) => {
  const has = (k: string) => v.includes(k);
  return (
    <g>
      <TroiDem phao /><Nha2Tang x={540} y={1190} s={1.12} dem />
      <DayNhay x1={-40} y1={520} x2={560} y2={330} v={60} n={12} /><DayNhay x1={540} y1={330} x2={1130} y2={520} v={60} n={12} />
      <Gach y={1190} c="#7A5650" m="#62433F" /><path d="M430 1190 H650 L760 1560 H320Z" fill="#FFD27A" opacity={0.2} />
      <CayDao x={970} y={1340} s={0.82} />
      <g {...S}><path d="M250 1400 H830 L860 1450 H220Z" fill="#C8372E" /><path d="M220 1450 H860 V1620 H220Z" fill="#B02C28" /><path d="M220 1480 q40 34 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#F2C25A" strokeWidth={6} fill="none" />
        <ellipse cx={360} cy={1396} rx={84} ry={22} fill="#D9A84A" /><path d="M300 1386 q20 -76 60 -70 q50 -4 60 70Z" fill="#E8B45A" /><path d="M350 1320 q-10 -40 14 -44 q18 8 8 40" fill="#D8342E" />
        <ellipse cx={700} cy={1396} rx={92} ry={22} fill="#F4F1E8" />{[[-44, -20, "#E8A03A"], [0, -26, "#6EA84E"], [44, -20, "#D8342E"], [-22, -58, "#F2C94A"], [22, -58, "#E8A03A"]].map(([a, b, c], i) => <circle key={i} cx={700 + (a as number)} cy={1386 + (b as number)} r={27} fill={c as string} strokeWidth={3} />)}
        <g transform="translate(470 1360)"><rect x={-34} y={-34} width={68} height={68} fill="#4E8A50" strokeWidth={3} /><path d="M-34 -10 h68 M-34 12 h68 M-10 -34 v68 M12 -34 v68" stroke="#E8D29C" strokeWidth={4} /></g></g>
      <BatHuong x={576} y={1398} s={0.62} chay so={3} />
      {has("tuyen") && <Ng v="tuyen" x={300} y={1800} size={860} back p="hold" />}
      <Toi o={0.08} />
    </g>
  );
};

/** HIÊN NHÀ MỚI (đêm): cột hiên, bậc thềm; nhìn chếch ra cổng nhỏ ở bên phải. duyenBe = Duyên bế bé Mướp · khoa = Tuyển khóa cổng ở xa (quay lưng)
 *  goi = Duyên cầm điện thoại, bé Mướp đứng nép · them = Thỏa ngồi bậc thềm khóc, Tuyển ngồi cạnh */
export const Hien: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k); const noi = has("noi"), mo = has("mo");
  return (
    <g>
      <TroiDem phao={has("phao")} /><Xom y={900} c="#2E1C30" den />
      <rect x={-120} y={896} width={1320} height={240} fill="#54384A" />
      <DenDuong x={1010} y={960} cao={520} flip dat={60} />
      {has("boXa") && <Nghieng v="thuoc" x={800} y={1052} size={250} flip bongDat={false} />}
      <g {...S}><rect x={330} y={860} width={310} height={200} fill="#7A5E58" /><rect x={980} y={860} width={220} height={200} fill="#7A5E58" /></g>
      <CongSat x={810} y={1062} rong={280} cao={270} toi mo={mo ? 1 : 0} khoa={!mo} n={4} />
      <Gach y={1062} c="#7A5650" m="#62433F" />
      {has("khoa") && <Ng v="tuyen" x={830} y={1200} size={330} back p="hold" />}
      {/* hiên */}
      <g {...S}><rect x={-120} y={-120} width={420} height={1540} fill="#A88474" /><rect x={-60} y={520} width={250} height={860} fill="#FFD788" /><path d="M190 520 L262 560 V1380 L190 1380Z" fill="#8A4E32" /><rect x={-120} y={-120} width={1320} height={250} fill="#6E4A46" /></g>
      <CauDoi x={284} y={560} chu={["VẠN", "SỰ", "NHƯ", "Ý"]} s={0.9} />
      <DayNhay x1={260} y1={140} x2={1140} y2={140} v={60} n={16} r={13} />
      <g {...S}><path d="M-120 1380 H760 L840 1470 H-120Z" fill="#B8988A" /><rect x={-120} y={1470} width={960} height={74} fill="#9A7A70" /><path d="M-120 1544 H880 V1620 H-120Z" fill="#8A6A62" /><rect x={-120} y={1620} width={1320} height={440} fill="#7A5650" /></g>
      <path d="M-60 1380 H190 L520 1470 H60Z" fill="#FFD27A" opacity={0.35} />
      {has("duyenBe") && <Ng v="duyen" x={440} y={1480} size={760} e="sad" p="hug" noi={noi} them={{ beCon: "#F2B632" }} />}
      {has("goi") && <g><Ng v="muop" x={250} y={1500} size={470} e="sad" p="hug" /><Ng v="duyen" x={470} y={1490} size={780} e="sad" p="hold" noi={noi} them={{ prop: "phone" }} /></g>}
      {has("them") && <g><Nghieng v="thoa" x={250} y={1600} size={760} hong={[100, 318]} chan1={[172, 372]} chan2={[160, 374]} tay1={[186, 190]} tay2={[178, 200]} lean={20} dau={20} mieng="buon" khoc /><Nghieng v="tuyenTran" x={690} y={1610} size={760} flip hong={[100, 318]} chan1={[172, 372]} chan2={[160, 374]} tay1={[176, 262]} tay2={[160, 286]} lean={7} dau={12} mieng="buon" /></g>}
      {has("them") && f < 0 && null}
    </g>
  );
};

/** CUỐI XÓM THÁNG BA, nhà ông Ngãi treo cờ tang: Tuyển đi xe máy ngang qua */
export const XeMay: React.FC<{ x: number; y: number; s?: number; f?: number; v?: string; chan?: boolean }> = ({ x, y, s = 1, f = 0, v = "tuyen", chan }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g {...S}>{[-100, 104].map((c) => <g key={c} transform={`translate(${c} -50)`}><circle r={48} fill="#2A2630" /><circle r={28} fill="#A8A4AE" /><g transform={`rotate(${f * 9})`}><path d="M-26 0 H26 M0 -26 V26" strokeWidth={3} /></g></g>)}
      <path d="M-150 -118 Q-90 -152 0 -138 L40 -90 Q30 -52 -20 -48 L-96 -56 Q-140 -84 -150 -118Z" fill="#B8322C" /><path d="M-140 -140 Q-80 -164 6 -146 L10 -128 Q-70 -142 -138 -120Z" fill="#2A2630" /><path d="M36 -96 L72 -186 L96 -186 L112 -96 L100 -48 L74 -92Z" fill="#B8322C" /><path d="M66 -196 L108 -204" strokeWidth={12} /><circle cx={102} cy={-176} r={15} fill="#FFE9A8" /><path d="M-40 -48 h60" strokeWidth={9} /></g>
    <g transform="translate(-34 -46)"><Nghieng v={v} x={0} y={0} size={400} bongDat={false} hong={[86, 280]} chan1={chan ? [128, 424] : [150, 378]} chan2={[146, 380]} tay1={[212, 222]} tay2={[206, 224]} lean={6} /></g>
  </g>
);
export const CoTang: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k);
  const x = interpolate(f, [0, 80], [60, 420], { ...kep, easing: (t) => 1 - (1 - t) ** 2 });
  return (
    <g>
      <TroiNgay am /><Xom y={960} c="#B8B2A2" /><rect x={-120} y={956} width={1320} height={260} fill="#A2AE8A" />
      <Cau x={940} y={1010} cao={440} /><NhaNho x={660} y={1100} s={1.35} tang />
      <g>{[[430, 1110], [500, 1116], [835, 1112]].map(([a, b], i) => <Nghieng key={i} v={["nguoiA", "nguoiB", "nguoiA"][i]} x={a} y={b} size={250} flip={i === 2} dau={8} mieng="buon" />)}{[[430, 1110], [500, 1116]].map(([a, b], i) => <path key={i} d={`M${a - 26} ${b - 198} q30 -26 58 0`} stroke="#F8F6F0" strokeWidth={13} fill="none" />)}</g>
      <rect x={-120} y={1200} width={1320} height={860} fill="#BBA98C" /><line x1={-120} x2={1200} y1={1200} y2={1200} stroke={L} strokeWidth={5} /><path d="M-120 1480 H1200 M80 1360 h200 M640 1580 h260" stroke="#A39276" strokeWidth={5} />
      <XeMay x={x} y={1640} s={1.6} f={Math.min(f, 80)} chan={f > 78} />
    </g>
  );
};
/** GƯƠNG XE MÁY: trong gương là nhà ông Ngãi, cờ tang lùi xa dần */
export const Guong: React.FC<V> = () => {
  const f = useCurrentFrame(); const k = interpolate(f, [90, 220], [1, 0.62], kep);
  return (
    <g>
      <rect x={-120} y={-120} width={1320} height={2160} fill="#C9C6B8" /><path d="M-120 900 Q400 820 1200 900 V2060 H-120Z" fill="#A2AE8A" /><path d="M420 880 H660 L1300 2060 H-220Z" fill="#BBA98C" stroke={L} strokeWidth={5} />
      <g {...S}><path d="M540 1240 Q560 1560 300 1960" fill="none" strokeWidth={46} /><path d="M540 1240 Q560 1560 300 1960" fill="none" stroke="#6A6670" strokeWidth={32} /></g>
      <defs><clipPath id="gtGuong"><path d="M170 840 Q170 470 540 470 Q920 470 920 840 Q920 1230 540 1240 Q170 1230 170 840Z" /></clipPath></defs>
      <path d="M140 840 Q140 440 540 440 Q950 440 950 840 Q950 1262 540 1272 Q140 1262 140 840Z" fill="#2A2630" {...S} />
      <g clipPath="url(#gtGuong)"><g transform="translate(540 940) scale(1.0)"><rect x={-500} y={-600} width={1000} height={1000} fill="#D9D8CE" /><rect x={-500} y={40} width={1000} height={400} fill="#A2AE8A" /><path d="M-60 40 H60 L420 420 H-420Z" fill="#BBA98C" stroke={L} strokeWidth={4} /><g transform={`scale(${k})`}><NhaNho x={-60} y={60} s={1.15} tang /></g></g><path d="M250 520 L420 480 L300 1200 L190 1100Z" fill="#fff" opacity={0.14} /></g>
      <path d="M170 840 Q170 470 540 470 Q920 470 920 840 Q920 1230 540 1240 Q170 1230 170 840Z" fill="none" {...S} />
    </g>
  );
};
/** HẠ HUYỆT (nhìn xa, chiều xám): ông Ngãi khuỵu xuống, hai người đỡ. Không thấy quan tài */
export const HaHuyet: React.FC<V> = () => (
  <g>
    <TroiNgay am /><Xom y={930} c="#B8B2A2" /><rect x={-120} y={926} width={1320} height={1140} fill="#9CA880" />
    <Cau x={90} y={960} cao={380} /><Cau x={990} y={950} cao={420} />
    <path d="M-120 1180 Q300 1120 700 1160 T1200 1150 V2060 H-120Z" fill="#8A9870" {...S} />
    {[[760, 1240], [850, 1250], [940, 1236], [1020, 1256]].map(([x, y], i) => <g key={i}><Nghieng v={i % 2 ? "nguoiB" : "nguoiA"} x={x} y={y} size={380} flip dau={10} mieng="buon" /><path d={`M${x - 44} ${y - 304} q44 -44 86 0`} stroke="#F8F6F0" strokeWidth={20} fill="none" /></g>)}
    <path d="M560 1480 Q700 1330 860 1400 Q980 1440 1010 1500Z" fill="#8E6444" {...S} /><path d="M640 1440 q60 -30 120 -20 M820 1450 q50 -10 80 10" stroke="#75503A" strokeWidth={5} fill="none" />
    <Nghieng v="nguoiB" x={190} y={1660} size={690} lean={14} tay1={[196, 206]} tay2={[190, 220]} dau={10} mieng="buon" />
    <Nghieng v="ngai" x={360} y={1690} size={690} hong={[100, 312]} chan1={[34, 372]} chan2={[24, 374]} lean={26} dau={22} tay1={[182, 330]} tay2={[176, 340]} khoc mieng="buon" />
    <Nghieng v="nguoiA" x={560} y={1670} size={690} flip lean={14} tay1={[190, 210]} tay2={[196, 224]} dau={10} mieng="buon" />
  </g>
);
/** CỬA NHÀ ÔNG NGÃI, đêm: cửa gỗ mở, trong nhà sáng, ban thờ có ảnh ông Ngãi. Thỏa đứng trong cửa (áo may ô), Tuyển chân đất chống gối thở dốc.
 *  noi = Tuyển nói · canThoa = cận Thỏa (noiThoa = Thỏa nói) · canTuyen = cận Tuyển trước ngõ tối */
export const NhaNgai: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k); const noi = has("noi");
  if (has("canTuyen")) return <g><TroiDem /><Xom y={1120} c="#2E1C30" den /><rect x={-120} y={1116} width={1320} height={960} fill="#5E4046" /><Glow x={-60} y={900} r={700} o={0.4} c="#FFC867" /><g transform={`translate(0 ${Math.sin(f / 5) * 7})`}><Nghieng v="tuyenTran" x={600} y={2260} size={1420} flip lean={6} mieng="buon" noi={noi} tay1={[160, 220]} dau={-4} /></g></g>;
  const trong = (k: number) => <g transform={`scale(${k})`}><rect x={-240} y={-620} width={480} height={620} fill="#F2C878" /><g {...S}><rect x={-190} y={-270} width={250} height={270} fill="#8A5434" /><rect x={-204} y={-292} width={278} height={26} fill="#A8683E" /></g><AnhNgai x={-66} y={-292} /></g>;
  if (has("canThoa")) return <g><rect x={-120} y={-120} width={1320} height={2160} fill="#E0AE62" /><g transform="translate(420 1330)">{trong(2.1)}</g><g {...S}><rect x={-120} y={-120} width={210} height={2160} fill="#6E4630" /><rect x={990} y={-120} width={210} height={2160} fill="#6E4630" /></g><Ng v="thoaMayO" x={620} y={2080} size={1300} e={has("nhin") ? "neutral" : "sad"} noi={noi} /><Toi o={0.06} /></g>;
  if (has("thap")) return <g><rect x={-120} y={-120} width={1320} height={2160} fill="#E8B96A" /><rect x={-120} y={1300} width={1320} height={770} fill="#8A5A40" /><line x1={-120} x2={1200} y1={1300} y2={1300} stroke={L} strokeWidth={5} /><g {...S}><rect x={250} y={900} width={580} height={440} fill="#8A5434" /><rect x={220} y={860} width={640} height={48} fill="#A8683E" /></g><g transform="translate(500 862) scale(2)"><AnhNgai x={0} y={0} /></g><Glow x={692} y={640} r={200} o={0.45} /><path d={`M692 676 q${Math.sin(f / 21) * 8} -160 0 -320 q${Math.sin(f / 25) * 10} -160 0 -420`} stroke="#F6EFE2" strokeWidth={9} fill="none" opacity={0.6} /><circle cx={692} cy={676} r={9} fill="#FF5A2A" /><Ng v="thoa" x={420} y={1790} size={900} back p="hold" /><path d="M-120 -120 H70 V2060 H-120Z M1010 -120 H1200 V2060 H1010Z" fill="#6E4630" {...S} /><Toi o={0.08} /></g>;
  return (
    <g>
      <TroiDem /><Cau x={960} y={1000} cao={560} toi />
      <g {...S}><rect x={-120} y={520} width={900} height={760} fill="#7E6258" /><path d="M-160 540 V300 H700 L840 540Z" fill="#4E3038" /><path d="M-160 460 H790 M-160 380 H745" stroke="#3A2230" strokeWidth={5} /></g>
      <g transform="translate(320 1280)">{trong(1)}<g {...S}><path d="M-240 0 V-620 H240 V0" fill="none" strokeWidth={22} /><path d="M-240 0 V-620 H240 V0" fill="none" stroke="#8A5434" strokeWidth={13} /><path d="M240 -620 L330 -590 V26 L240 0Z" fill="#7A4A30" /></g></g>
      <rect x={-120} y={1276} width={1320} height={800} fill="#5E4046" /><line x1={-120} x2={1200} y1={1276} y2={1276} stroke={L} strokeWidth={5} /><path d="M90 1280 H560 L820 1700 H10Z" fill="#FFC867" opacity={0.26} />
      <Ng v="thoaMayO" x={300} y={1330} size={640} e="surprised" />
      <g transform={`translate(0 ${Math.sin(f / 4) * 4})`}><Nghieng v="tuyenTran" x={760} y={1680} size={840} flip lean={24} dau={-16} mieng="buon" noi={noi} chan1={[124, 372]} chan2={[84, 372]} tay1={[160, 292]} tay2={[150, 296]} /></g>
    </g>
  );
};
const AnhNgai: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} {...S}><rect x={-52} y={-134} width={104} height={134} fill="#6E4128" /><rect x={-42} y={-124} width={84} height={114} fill="#C9CCC8" /><path d="M-34 -10 Q-30 -48 0 -50 Q30 -48 34 -10Z" fill="#6E6A66" strokeWidth={3} /><circle cy={-74} r={24} fill="#E4E0D8" strokeWidth={3} /><path d="M-27 -78 Q-26 -108 0 -108 Q26 -108 27 -78 Q0 -90 -27 -78Z" fill="#56585A" strokeWidth={3} /><g transform="translate(96 0)"><path d="M-22 -34 H22 L14 0 H-14Z" fill="#F4F1E8" strokeWidth={3} /><path d="M0 -36 V-92" stroke="#C8965A" strokeWidth={5} /></g></g>;
/** MỘ ÔNG NGÃI ở cánh đồng: gachMoi = thợ đang xây lại, Thỏa và Tuyển · tra = Tuyển đặt chén trà trước mộ */
export const Mo: React.FC<V> = ({ v }) => {
  const f = useCurrentFrame(); const has = (k: string) => v.includes(k);
  return (
    <g>
      <TroiNgay /><Xom y={900} c="#D9BE92" /><rect x={-120} y={896} width={1320} height={1160} fill="#A9BE6E" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M-120 ${960 + i * 50} Q540 ${930 + i * 56} 1200 ${965 + i * 50}`} stroke="#8AA055" strokeWidth={5} fill="none" />)}
      <path d="M-120 1240 Q500 1180 1200 1240 V2060 H-120Z" fill="#8FAE62" {...S} />
      <g transform={has("tra") ? "translate(700 1470) scale(1.35)" : "translate(620 1440) scale(1.2)"} {...S}>
        <path d="M-210 0 L-180 -70 H200 L230 0Z" fill="#D8C6A2" /><rect x={-160} y={-130} width={340} height={62} fill="#C8694A" /><path d="M-160 -100 h340 M-90 -130 v30 M0 -130 v30 M90 -130 v30 M-40 -100 v32 M50 -100 v32" strokeWidth={3} />
        <path d="M-70 -130 V-330 Q0 -390 70 -330 V-130Z" fill="#E8E2D2" /><Chu x={0} y={-272} s={32} w={900}>ÔNG</Chu><Chu x={0} y={-226} s={40} c="#B8322C" w={900}>NGÃI</Chu><path d="M-40 -196 h80 M-30 -176 h60" stroke="#8A8272" strokeWidth={4} />
      </g>
      {has("tra") ? <g><g transform="translate(700 1474)"><BatHuong x={-190} y={4} s={0.6} chay /></g><BoAmChen x={690} y={1560} s={1.5} f={f} /><Nghieng v="tuyen" x={270} y={1700} size={860} hong={[92, 316]} chan1={[20, 372]} chan2={[10, 374]} lean={16} dau={18} tay1={[196, 268]} tay2={[190, 276]} mieng="buon" /></g>
        : <g><g {...S}><rect x={820} y={1480} width={150} height={34} fill="#C8694A" /><rect x={840} y={1446} width={120} height={34} fill="#C8694A" /><path d="M250 1530 q60 -60 130 0Z" fill="#B9B2A6" /></g><Nghieng v="thoa" x={270} y={1660} size={740} lean={20} dau={8} tay1={[206, 250]} tay2={[196, 262]} mieng="thang" /><Nghieng v="tuyen" x={940} y={1680} size={760} flip dau={10} tay1={[150, 250]} tay2={[146, 262]} mieng="thang" cam={<g {...S} strokeWidth={3}><rect x={-34} y={-14} width={64} height={28} fill="#C8694A" /></g>} /></g>}
    </g>
  );
};
