import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, Dam, Gay, H, Khoi, LN, Mit, Ng, LuyTre, NhaXa, P, Quang, R, Troi, useHas, useUid, W } from "./DatThanhChung";

/* TRONG NHÀ tập "Đất Thánh chọn": quán cà phê, hội trường bán đất, buồng thầy Toàn ban đêm, phòng công an xã, phòng xử án. */
const GO2 = "#5E3A20";
/** bàn đồ phân lô nhỏ (dùng treo tường, trải bàn): gốc = góc trên trái, rộng 6 ô × 4 ô */
export const Lo: React.FC<{ x: number; y: number; o?: number; ban?: number; r?: number }> = ({ x, y, o = 60, ban = 0, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-14} y={-14} width={o * 6 + 28 + o * 0.5} height={o * 4 + 28 + o * 0.5} fill="#F8F2DC" stroke={LN} strokeWidth={7} />{Array.from({ length: 24 }).map((_, i) => { const a = i % 6, b = Math.floor(i / 6), px = a * o + (a > 2 ? o * 0.5 : 0), py = b * o + (b > 1 ? o * 0.5 : 0); return <g key={i}><rect x={px} y={py} width={o - 5} height={o - 5} fill={["#F2C8A8", "#F8E0A0", "#C8DEA8", "#B8D8E4"][(i * 5) % 4]} stroke={LN} strokeWidth={3.5} />{(i * 7) % 24 < ban && <circle cx={px + o / 2 - 2} cy={py + o / 2 - 2} r={o * 0.33} fill="#D8322A" stroke={LN} strokeWidth={3} />}</g>; })}</g>;

/** QUÁN CÀ PHÊ: cửa kính nhìn ra đồng, bàn gỗ tiền cảnh. Hai người ngồi sau bàn x≈0,27 và x≈0,72, y≈1660 (bàn vẽ trước mặt bằng lớp nền: bàn thấp) */
const Cafe: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(); return (
  <g><rect width={W} height={1320} fill="#4E6A62" /><rect y={940} width={W} height={400} fill="#3A524C" /><path d="M0 940 H1080" stroke={LN} strokeWidth={6} />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i * 72} 944 V1310`} stroke="#2A3E3A" strokeWidth={5} />)}
    {/* cửa kính */}
    <svg x={250} y={260} width={580} height={640} viewBox="250 260 580 640"><Troi g="ngay" y={760} /><LuyTre g="ngay" y={764} h={110} /><rect y={756} width={W} height={300} fill="#8CC050" /><NhaXa x={420} y={776} s={0.8} /></svg><R x={250} y={260} w={580} h={640} k={16} /><path d="M540 260 V900 M250 560 H830" stroke={LN} strokeWidth={13} /><path d="M290 860 L420 300 M330 860 L470 300" stroke="#fff" strokeWidth={14} opacity={0.3} />
    {/* đèn thả, bảng món, chậu cây */}
    {[190, 540, 890].map((x, i) => <g key={x}><path d={`M${x} 0 V${150 + (i % 2) * 40}`} stroke={LN} strokeWidth={7} /><g transform={`translate(${x} ${150 + (i % 2) * 40})`}><P d="M-60 60 Q-50 0 0 -6 Q50 0 60 60Z" f="#E8A030" w={7} /><circle cy={66} r={19} fill="#FFF0B0" stroke={LN} strokeWidth={5} /><Quang x={0} y={80} r={220} k={0.8} c="#FFC860" /></g></g>)}
    <R x={890} y={420} w={170} h={330} f="#2A2A34" k={8} r={8} /><Chu x={975} y={480} s={38} b={900} c="#F8E0A0" a="middle">MÓN</Chu>{["Nâu đá", "Bạc xỉu", "Trà đào", "Đen nóng"].map((t, i) => <Chu key={t} x={912} y={545 + i * 52} s={30} b={600} c="#F4F0E4">{t}</Chu>)}
    <g transform="translate(110 1240)"><P d="M-60 0 L-74 -120 H74 L60 0Z" f="#C8683E" w={7} />{[-50, -26, 0, 26, 50].map((a, i) => <path key={a} d={`M0 -120 Q${a} -260 ${a * 2.2 + Math.sin(f / 24 + i) * 5} -330 Q${a * 1.2 + 24} -230 8 -120Z`} fill={i % 2 ? "#4E9A5A" : "#6AB46A"} stroke={LN} strokeWidth={5} />)}</g>
    <rect y={1310} width={W} height={620} fill="#A8805A" /><path d="M0 1310 H1080" stroke={LN} strokeWidth={8} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 120} 1314 L${i * 200 - 380} 1920`} stroke="#000" strokeOpacity={0.14} strokeWidth={6} />)}
    {/* ghế, hai người và bàn: người vẽ sẵn để bàn nằm trước */}
    {[230, 850].map((x) => <g key={x}><P d={`M${x - 130} 1640 V1140 Q${x} 1080 ${x + 130} 1140 V1640Z`} f="#D9B070" w={8} /><path d={`M${x - 90} 1200 H${x + 90} M${x - 90} 1290 H${x + 90}`} stroke="#A87A40" strokeWidth={9} /></g>)}
    <Ng who="toan" x={850} y={1760} size={880} p="sit" e={has("ngai") ? "sad" : "neutral"} flip /><Ng who="hung" x={230} y={1760} size={900} p={has("moi") ? "wave" : "sit"} e="happy" seed={3} talk={has("moi")} />
    <P d="M60 1560 H1020 L1080 1660 H0Z" f="#C88A50" w={9} /><P d="M0 1660 H1080 V1700 H0Z" f="#8E5A30" w={8} /><P d="M480 1700 H600 V1930 H480Z" f="#6E4424" w={8} />
    {[330, 740].map((x) => <g key={x} transform={`translate(${x} 1614)`}><ellipse rx={62} ry={14} fill="#F4F0E4" stroke={LN} strokeWidth={5} /><P d="M-36 -2 L-44 -92 H44 L36 -2Z" f="#D8E8EC" w={6} /><path d="M-41 -66 H41 L36 -4 H-36Z" fill="#5A3420" /><path d="M10 -120 L-4 -14" stroke="#E8E4DA" strokeWidth={7} /></g>)}
    <g transform="translate(530 1600) rotate(-4) scale(1 .42)"><Lo x={-130} y={-70} o={42} /></g>
  </g>); };

/** HỘI TRƯỜNG bán đất: màn đỏ, bản đồ lớn, khách ngồi quay lưng tiền cảnh. Thầy đứng sân khấu x≈0,3 y≈1330 */
const HoiTruong: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(); return (
  <g><rect width={W} height={H} fill="#8E241E" />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${i * 78} 0 Q${i * 78 + 26} 600 ${i * 78} 1200`} stroke="#5E1412" strokeWidth={20} fill="none" opacity={0.7} />)}<path d="M0 0 H1080 V170 Q990 250 900 170 Q810 250 720 170 Q630 250 540 170 Q450 250 360 170 Q270 250 180 170 Q90 250 0 170Z" fill="#C8902A" stroke={LN} strokeWidth={8} />
    <R x={150} y={260} w={780} h={104} f="#F8D85A" k={8} r={8} /><Chu x={540} y={334} s={66} b={900} c="#8E1A12" a="middle" w={700}>MỞ BÁN ĐẤT THÁNH CHỌN</Chu>
    <Lo x={540} y={470} o={72} ban={has("dong") ? 14 : 5} />{!has("khong") && <Chu x={770} y={868} s={52} b={900} c="#FFE9A0" a="middle">CÒN ÍT LÔ</Chu>}
    <P d="M-20 1270 H1100 V1400 H-20Z" f="#7A4A2A" w={9} /><path d="M0 1270 H1080" stroke="#D8A060" strokeWidth={9} />{[120, 540, 960].map((x) => <g key={x} transform={`translate(${x} 1270)`}><P d="M-34 0 L-26 -50 H26 L34 0Z" f="#4A7AA0" w={5} />{[[-30, -74], [0, -96], [30, -74], [-14, -62], [16, -60]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={24} fill={["#F2A0B4", "#F8D85A", "#F4F0E4"][i % 3]} stroke={LN} strokeWidth={4} />)}</g>)}
    <rect y={1400} width={W} height={H} fill="#4A3034" />
    {!has("khong") && <Dam ds={has("dong") ? [["k2", 90, 1700, 620, "happy", "wave", false, true], ["k5", 250, 1720, 640, "happy", "wave", false, true], ["k9", 430, 1706, 640, "happy", "wave", false, true], ["k1", 610, 1724, 630, "happy", "wave", false, true], ["k4", 790, 1704, 630, "happy", "wave", false, true], ["k7", 970, 1720, 640, "happy", "wave", false, true]] : [["k3", 100, 1760, 600, "neutral", "idle", false, true], ["k2", 280, 1780, 620, "neutral", "idle", false, true], ["k5", 640, 1780, 620, "neutral", "idle", false, true], ["k8", 820, 1764, 610, "neutral", "idle", false, true], ["k1", 990, 1780, 620, "neutral", "idle", false, true]]} />}
    <path d={`M200 0 L${60 + Math.sin(f / 40) * 10} 1300 H620 L320 0Z`} fill="#FFF0B0" opacity={0.13} />
  </g>); };

/** BUỒNG THẦY TOÀN ban đêm: bàn học cũ, quạt, ảnh vợ con, gậy tre dựng góc tường, cửa sổ thấy cây mít. Ngồi x≈0,5 y≈1700 */
const Buong: React.FC = () => { const f = useCurrentFrame(), id = useUid(); return (
  <g><defs><radialGradient id={id} cx="50%" cy="58%" r="70%"><stop offset="0%" stopColor="#5E5470" /><stop offset="100%" stopColor="#1C1A30" /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} />{[[150, 300], [900, 520], [500, 180]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l30 44 l-16 40 l28 46`} stroke="#120F22" strokeWidth={5} fill="none" opacity={0.6} />)}
    <svg x={620} y={300} width={360} height={440} viewBox="620 300 360 440"><Troi g="dem" y={720} /><Mit x={850} y={860} s={0.56} toi /></svg><R x={620} y={300} w={360} h={440} k={15} /><path d="M800 300 V740" stroke={LN} strokeWidth={12} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M620 ${380 + i * 90} H980`} stroke={GO2} strokeWidth={8} />)}
    <R x={120} y={380} w={300} h={220} f="#C8A060" k={9} /><rect x={142} y={402} width={256} height={176} fill="#A8C8D0" /><svg x={142} y={402} width={256} height={176} viewBox="142 402 256 176"><Ng who="vo" x={222} y={800} size={460} e="happy" /><Ng who="con" x={330} y={800} size={440} e="happy" /></svg>
    <R x={140} y={700} w={230} h={170} f="#F4F0E0" k={6} /><rect x={140} y={700} width={230} height={48} fill="#C23A24" stroke={LN} strokeWidth={6} /><Chu x={255} y={840} s={78} b={900} a="middle">15</Chu>
    <rect y={1290} width={W} height={H} fill="#2E2438" /><path d="M0 1290 H1080" stroke={LN} strokeWidth={8} />
    <P d="M-20 1330 H1100 V1400 H-20Z" f="#4E3A3E" w={8} /><P d="M-20 1400 H1100 V1930 H-20Z" f="#3A2C34" w={8} /><path d="M0 1350 H1080" stroke="#D8C080" strokeWidth={5} strokeDasharray="26 12" opacity={0.4} />
    <g transform="translate(140 1330)"><P d="M-60 0 H60 L50 -22 H-50Z M-8 -22 V-130 H8 V-22Z" f="#4A7A8A" w={6} /><circle cy={-190} r={74} fill="#8AB0B8" stroke={LN} strokeWidth={8} opacity={0.9} />{[0, 120, 240].map((a) => <ellipse key={a} cy={-34} rx={20} ry={34} fill="#D8E8EC" stroke={LN} strokeWidth={4} transform={`translate(0 -190) rotate(${a + f * 31})`} />)}</g>
    <Gay x={1000} y={1330} s={0.86} r={7} />
    <Quang x={540} y={1240} r={620} k={0.9} c="#80C0FF" />
    <g transform={`translate(806 ${650 + Math.sin(f / 14) * 8}) rotate(4)`}><path d="M-150 60 L-230 150 L-90 84Z" fill="#F8D85A" stroke={LN} strokeWidth={7} strokeLinejoin="round" /><rect x={-230} y={-90} width={460} height={176} rx={26} fill="#F8D85A" stroke={LN} strokeWidth={9} /><path d="M-120 80 L-190 130 L-70 80Z" fill="#F8D85A" /><Chu x={0} y={-24} s={44} b={800} a="middle">Giá hôm nay</Chu><Chu x={0} y={56} s={78} b={900} c="#B8281E" a="middle" w={390}>18 triệu/m²</Chu></g>
  </g>); };

/** PHÒNG CÔNG AN XÃ: bàn, tủ hồ sơ, hai cán bộ. Người khai đứng x≈0,62 y≈1720 quay sang trái */
const Xa: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(); return (
  <g><rect width={W} height={1300} fill="#E4DCB8" /><rect y={820} width={W} height={480} fill="#8AA878" /><path d="M0 820 H1080" stroke={LN} strokeWidth={6} />
    <R x={300} y={240} w={480} h={110} f="#C8281E" k={8} r={6} /><Chu x={540} y={318} s={60} b={900} c="#FFE27A" a="middle" w={420}>CÔNG AN XÃ</Chu>
    <R x={60} y={420} w={250} h={860} f="#8E9AA2" k={9} />{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M66 ${630 + i * 210} H306`} stroke={LN} strokeWidth={7} />{Array.from({ length: 7 }).map((_, k) => <R key={k} x={76 + k * 32} y={470 + i * 210 + (k % 3) * 8} w={28} h={152 - (k % 3) * 8} f={["#3E6EA8", "#C8683A", "#5A8A5A", "#D8B048"][(k + i) % 4]} k={4} />)}</g>)}
    <R x={700} y={430} w={320} h={340} f="#BCE0E8" k={12} /><path d="M860 430 V770 M700 600 H1020" stroke={LN} strokeWidth={9} /><circle cx={450} cy={560} r={70} fill="#F8F4E8" stroke={LN} strokeWidth={9} /><path d={`M450 560 V512 M450 560 L${450 + Math.cos(f / 60) * 34} ${560 + Math.sin(f / 60) * 34}`} stroke={LN} strokeWidth={7} strokeLinecap="round" />
    <rect y={1290} width={W} height={H} fill="#C8A078" /><path d="M0 1290 H1080" stroke={LN} strokeWidth={8} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 136} 1294 L${i * 210 - 300} 1920`} stroke="#000" strokeOpacity={0.12} strokeWidth={6} />)}
    <Ng who="ca" x={270} y={1540} size={720} e="determined" p="hold" />{has("hai") && <Ng who="ca2" x={940} y={1520} size={680} e="neutral" p="hold" flip seed={3} />}
    <P d="M-20 1340 H560 L600 1400 H-20Z" f="#B87A44" w={8} /><P d="M-20 1400 H596 V1660 H-20Z" f="#8E5A2E" w={8} /><g transform="translate(300 1366)"><R x={-120} y={-26} w={240} h={36} f="#FBF6E6" k={5} /><path d="M-100 -10 H60 M-100 0 H90" stroke="#7A8490" strokeWidth={4} /></g><g transform="translate(60 1362)"><P d="M-28 0 V-60 H28 V0Z" f="#F4F0E4" w={5} /><P d="M28 -46 q24 4 0 30" w={6} /><Khoi x={0} y={-70} h={150} o={0.4} /></g>
  </g>); };

/** PHÒNG XỬ: bục, quốc huy vẽ giản lược, vành móng ngựa. Bị cáo x≈0,33 và 0,68 y≈1680 */
const Toa: React.FC = () => <g><rect width={W} height={1300} fill="#C89A64" />{Array.from({ length: 9 }).map((_, i) => <R key={i} x={i * 124 - 10} y={-20} w={118} h={1100} f={i % 2 ? "#B8864E" : "#C4925A"} k={5} />)}
  <R x={300} y={210} w={480} h={110} f="#A8241A" k={8} r={6} /><Chu x={540} y={288} s={60} b={900} c="#FFE27A" a="middle" w={400}>PHÒNG XỬ ÁN</Chu><circle cx={540} cy={500} r={96} fill="#C8281E" stroke={LN} strokeWidth={9} /><circle cx={540} cy={500} r={78} fill="none" stroke="#FFD84A" strokeWidth={9} /><path d="M540 446 L553 484 H592 L561 507 L573 545 L540 522 L507 545 L519 507 L488 484 H527Z" fill="#FFD84A" stroke={LN} strokeWidth={4} />
  {[260, 540, 820].map((x, i) => <g key={x}><P d={`M${x - 90} 900 V640 Q${x} 590 ${x + 90} 640 V900Z`} f="#5E2A1C" w={8} /><Ng who={["tp3", "tp1", "tp2"][i]} x={x} y={1130} size={520} e="determined" seed={i * 4} /></g>)}
  <P d="M80 900 H1000 V960 H80Z" f="#9A5A2E" w={8} /><P d="M100 960 H980 V1230 H100Z" f="#7A4222" w={8} />{[200, 400, 600, 800].map((x) => <R key={x} x={x - 20} y={1000} w={120} h={180} f="#8E5230" k={6} />)}
  <rect y={1230} width={W} height={H} fill="#8E5E3E" /><path d="M0 1230 H1080" stroke={LN} strokeWidth={8} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 136} 1234 L${i * 210 - 300} 1920`} stroke="#000" strokeOpacity={0.14} strokeWidth={6} />)}
</g>;

export const TRONG_BG: Record<string, BgTap> = {
  datThanhCafe: { label: "Quán cà phê cửa kính nhìn ra đồng, thầy Toàn và anh cò ngồi đối diện sau bàn (vẽ sẵn cả người)", variants: { ngai: "thầy Toàn ngại ngần", moi: "anh cò giơ tay mời chào" }, render: (v) => <Cafe variant={v} /> },
  datThanhHoiTruong: { label: "Hội trường mở bán đất: màn đỏ, bản đồ phân lô, khách quay lưng (thầy đứng sân khấu x≈0,25 y≈1290)", variants: { dong: "khách giơ tay tranh mua", khong: "không có khách" }, render: (v) => <HoiTruong variant={v} /> },
  datThanhBuong: { label: "Buồng thầy Toàn ban đêm: cửa sổ thấy cây mít, ảnh vợ con, gậy tre dựng góc (ngồi x≈0,5 y≈1700)", render: () => <Buong /> },
  datThanhXa: { label: "Phòng công an xã: tủ hồ sơ, cán bộ sau bàn bên trái (người khai x≈0,66 y≈1720)", variants: { hai: "thêm nữ cán bộ bên phải" }, render: (v) => <Xa variant={v} /> },
  datThanhToa: { label: "Phòng xử án (bị cáo đứng x≈0,3 và 0,7 y≈1700)", render: () => <Toa /> },
};
