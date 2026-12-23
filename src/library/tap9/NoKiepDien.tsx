import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Ban, Bui, Chu, DenLong, DO, Khoi, LN, MayTinh, Ng, P, Quang, R, r01, SoBia, SoMo, useHas, useHien } from "./NoKiepChung";

/* ĐIỆN BÀ LƯỢC: ngày thường là bàn thu nợ như quầy thu ngân (noKiepDien); đêm mồng sáu tháng Bảy giăng vải vàng (noKiepHau), nhìn ngược ra khách áo dài trắng (noKiepKhach).
 * Lề lối: hầu dâng ngồi hai bên thanh đồng, cung văn ngồi bên cạnh chiếu, khám Địa Phủ buông rèm kín, giá Cô Tư áo vàng nhạt, trâm hoa, múa mồi. */
const San: React.FC<{ y: number; c?: string }> = ({ y, c = "#B06A42" }) => <g><R x={-120} y={y} w={1320} h={2040 - y} f={c} k={8} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 130} ${y + 4} L${540 + (i - 5) * 250} 2040`} stroke={LN} strokeOpacity={0.22} strokeWidth={5} />)}{[70, 170, 310, 490, 700].map((k) => <path key={k} d={`M-120 ${y + k} H1200`} stroke={LN} strokeOpacity={0.22} strokeWidth={5} />)}</g>;
const Tuong: React.FC<{ y: number; toi?: boolean }> = ({ y, toi }) => <g><rect x={-120} y={-120} width={1320} height={y + 140} fill={toi ? "#B8742A" : "#F0CC78"} />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-120 + i * 180} y={-120} width={90} height={y + 140} fill={toi ? "#A8641F" : "#EAC066"} />)}<rect x={-120} y={y - 270} width={1320} height={270} fill={toi ? "#7E3A1E" : "#B8683A"} /><path d={`M-120 ${y - 270} H1200`} stroke={LN} strokeWidth={8} /><path d={`M-120 ${y - 250} H1200`} stroke="#F2C84A" strokeWidth={9} /></g>;
/** quầy thu nợ: mặt bàn y=1390, che từ 1390 xuống 1760 */
const Quay: React.FC<{ may?: string; giay?: boolean }> = ({ may = "45.000.000", giay = true }) => <g><P d="M150 1390 H930 L990 1470 H90Z" f="#C8834A" w={9} /><R x={90} y={1470} w={900} h={290} f="#9A5A30" k={9} />{[330, 540, 750].map((x) => <path key={x} d={`M${x} 1474 V1756`} stroke={LN} strokeWidth={6} />)}<R x={400} y={1520} w={560} h={120} f="#FFF6D8" k={8} r={8} /><Chu x={680} y={1600} s={54} b={900} a="middle" c={DO}>THU NỢ TÀO QUAN</Chu>
  <g transform="translate(330 1400) scale(1 .5)"><SoBia x={0} y={0} s={0.42} r={-78} /></g><g transform="translate(772 1404)"><MayTinh x={0} y={-44} s={0.34} r={0} so={may} /></g>{giay && <g><P d="M480 1450 L508 1404 H640 L650 1450Z" f="#FFF8E2" w={6} /><path d="M520 1420 H620 M514 1436 H630" stroke={DO} strokeWidth={5} /></g>}<g transform="translate(884 1424)"><R x={-34} y={-14} w={68} h={34} f={DO} k={6} r={5} /><R x={-13} y={-62} w={26} h={48} f="#7E4A26" k={6} r={8} /></g></g>;
const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), kiem = has("kiem");
  const e = has("vui") ? "happy" : has("nghiem") ? "determined" : "neutral";
  return (
    <g><Tuong y={1180} /><R x={-120} y={-120} w={1320} h={220} f="#7E3A24" k={8} />{[90, 390, 690, 990].map((x) => <R key={x} x={x - 17} y={0} w={34} h={130} f="#5E2818" k={5} />)}
      {/* bảng góp */}
      <R x={50} y={250} w={350} h={430} f="#FFF6D8" s="#8E3A24" k={16} /><rect x={42} y={242} width={366} height={446} fill="none" stroke={LN} strokeWidth={6} /><rect x={58} y={258} width={334} height={82} fill={DO} /><Chu x={225} y={318} s={50} b={900} a="middle" c="#FFE99A">BẢNG GÓP</Chu>{[["12 tháng", "lãi 2 phân"], ["24 tháng", "lãi 3 phân"], ["Chậm ngày", "phạt thêm"]].map(([a, b], i) => <g key={a}><Chu x={78} y={410 + i * 94} s={38} b={800}>{a}</Chu><Chu x={376} y={446 + i * 94} s={36} b={800} a="end" c={DO}>{b}</Chu><path d={`M78 ${460 + i * 94} H376`} stroke="#C8A868" strokeWidth={4} /></g>)}
      <Ban x={790} y={1210} s={0.78} /><San y={1190} />
      <P d="M430 100 V210" w={6} /><path d="M380 262 Q430 180 480 262Z" fill="#3E8A6E" stroke={LN} strokeWidth={6} /><circle cx={430} cy={270} r={22} fill="#FFF2B0" /><Quang x={430} y={280} r={700} k={0.6} c="#FFC860" />
      {kiem && <g><g transform="translate(200 1330)"><R x={-190} y={-330} w={380} h={430} f="#5E6874" k={10} r={10} /><R x={-150} y={-290} w={300} h={350} f="#2A303A" k={7} />{[0, 1, 2, 3].map((k) => <g key={k}>{[-90, 0, 90].map((a) => <g key={a} transform={`translate(${a} ${30 - k * 78}) rotate(${(r01(k, a) - 0.5) * 8})`}><R x={-42} y={-56} w={84} h={62} f="#FFF8E2" k={4} /><path d="M-30 -42 H30 M-30 -28 H20" stroke={DO} strokeWidth={5} /></g>)}</g>)}<P d="M190 -330 L290 -370 V60 L190 100Z" f="#7E8894" w={9} /><circle cx={240} cy={-130} r={24} fill="#C8D0D8" stroke={LN} strokeWidth={7} /></g><Ng who="xa1" x={395} y={1700} size={860} e="determined" p="idle" /><Ng who="xa2" x={650} y={1690} size={850} e="neutral" flip seed={4} /></g>}
      {!has("trong") && !kiem && <Ng who="luoc" x={540} y={1690} size={940} p="hold" e={e} talk={has("noi")} />}
      {has("quay") && !has("trong") && <Quay />}{kiem && <Quay giay={false} />}
      {has("hang") && <g><Ng who="cu" x={200} y={1850} size={780} p="hold" e="sad" seed={2} o={{ hunch: false }} /><Ng who="xeOm" x={540} y={1890} size={820} p="hold" e="neutral" seed={5} /><Ng who="may" x={880} y={1850} size={800} p="hold" e="sad" seed={9} /></g>}
      <Bui n={16} />{has("toi") && <rect x={-120} y={-120} width={1320} height={2160} fill="#1E1440" opacity={0.35 + Math.sin(f / 40) * 0.02} />}</g>
  );
};
/** vải vàng giăng trần */
const Vai: React.FC = () => { const f = useCurrentFrame(); return <g><rect x={-120} y={-120} width={1320} height={190} fill="#D89A2A" />{[0, 1, 2, 3].map((i) => { const a = -120 + i * 330, l = Math.sin(f / 26 + i) * 8; return <g key={i}><P d={`M${a} 40 H${a + 330} Q${a + 165} ${330 + l} ${a} 40Z`} f={i % 2 ? "#F6D868" : "#EDBE3E"} w={7} /><path d={`M${a + 50} 60 Q${a + 165} ${230 + l} ${a + 280} 60 M${a + 100} 56 Q${a + 165} ${150 + l} ${a + 230} 56`} stroke="#C88A24" strokeWidth={5} fill="none" /></g>; })}{[-60, 270, 810, 1140].map((x) => <P key={x} d={`M${x - 26} 30 H${x + 26} L${x + 40} 420 L${x} 390 L${x - 40} 420Z`} f="#F2C84A" w={6} />)}</g>; };
const Chieu: React.FC<{ d: string; y0: number; y1: number; a: number; b: number }> = ({ d, y0, y1, a, b }) => <g><P d={d} f="#EBCB80" w={9} />{Array.from({ length: 15 }).map((_, i) => { const t = (i + 0.5) / 15 - 0.5; return <path key={i} d={`M${540 + t * a} ${y0 + 8} L${540 + t * b} ${y1 - 8}`} stroke={i === 1 || i === 13 ? DO : "#C8A24E"} strokeWidth={i === 1 || i === 13 ? 13 : 5} />; })}</g>;
/** ĐIỆN ĐÊM HẦU nhìn vào ban */
const Hau: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), gan = has("gan"), ng = has("ngac") ? "surprised" : "neutral";
  return (
    <g><Tuong y={1190} toi /><Ban x={540} y={gan ? 1260 : 1220} s={gan ? 1.12 : 0.9} bien={!has("khongDen")} /><Quang x={540} y={760} r={820} k={0.8} c="#FFC050" /><San y={1200} c="#8E4A30" />
      <Vai />{!has("khongDen") && [180, 900].map((x) => <DenLong key={x} x={x} y={430} s={0.9} />)}
      <Chieu d="M200 1270 H880 L1090 2040 H-10Z" y0={1270} y1={2040} a={660} b={1070} />
      {/* sập thấp */}
      {!has("khongSap") && <g><P d="M300 1430 H780 L820 1500 H260Z" f="#C8452E" w={9} /><path d="M292 1452 H788" stroke="#F2C84A" strokeWidth={9} /><R x={260} y={1500} w={560} h={54} f="#8E2A1A" k={9} />{[300, 420, 540, 660, 780].map((x) => <circle key={x} cx={x} cy={1527} r={11} fill="#F2C84A" />)}</g>}
      {!has("trong") && <g><Ng who="hd1" x={gan ? 110 : 190} y={1500} size={540} p="sit" seed={3} e={ng} /><Ng who="hd2" x={gan ? 975 : 860} y={1480} size={530} p="sit" flip seed={7} e={ng} />{!gan && <g><Ng who="cv2" x={985} y={1640} size={560} p="sit" flip seed={5} /><Ng who="cv" x={970} y={1840} size={640} p="sit" flip talk seed={2} /></g>}</g>}
      {has("so") && <g transform={`translate(540 ${1590}) scale(1 .6)`}><SoMo x={0} y={0} s={0.44} trai="R2" phai={has("trang") ? undefined : "S"} /></g>}
      {has("soRoi") && <g transform="translate(470 1670) scale(1 .6)"><SoMo x={0} y={0} s={0.62} r={-7} trai="S" phai="S2" the="S" /></g>}
      {Array.from({ length: 12 }).map((_, i) => { const u = (r01(i, 5) + f / 320) % 1; return <circle key={i} cx={r01(i, 6) * 1080} cy={1300 - u * 1000} r={3 + r01(i, 7) * 4} fill="#FFE2A0" opacity={0.6 * Math.sin(u * 3.14)} />; })}<Khoi x={540} y={700} h={300} o={0.22} /></g>
  );
};
/** tờ kẻ ô thu nhỏ, ít nét cho nhẹ khi vẽ cả đám đông */
const ToNho: React.FC<{ n: number }> = ({ n }) => <g><path d="M-40 -54 H40 V54 H-40Z" fill="#FFF8E2" stroke={LN} strokeWidth={4} /><path d="M-26 -40 H26" stroke={DO} strokeWidth={7} /><path d="M-32 -26 H32 V46 H-32Z M-11 -26 V46 M11 -26 V46 M-32 -8 H32 M-32 10 H32 M-32 28 H32" stroke={LN} strokeWidth={2.4} fill="none" /><path d={Array.from({ length: n }).map((_, i) => `M${-21 + (i % 3) * 21} ${-17 + Math.floor(i / 3) * 18} h0.1`).join(" ")} stroke={DO} strokeWidth={13} strokeLinecap="round" /></g>;
const HANG: [string, number, number, number][] = [["t2", 60, 1110, 360], ["t5", 200, 1100, 360], ["t4", 340, 1110, 360], ["t1", 480, 1100, 360], ["t6", 620, 1110, 360], ["t3", 760, 1100, 360], ["t4", 900, 1110, 360], ["t5", 1030, 1100, 360], ["t1", 0, 1260, 450], ["t4", 170, 1270, 450], ["t3", 345, 1260, 450], ["t2", 520, 1270, 450], ["t5", 700, 1260, 450], ["t6", 880, 1270, 450], ["t2", 1060, 1260, 450]];
const HANG3: typeof HANG = [["t1", 130, 1560, 640], ["t2", 400, 1580, 640], ["t5", 680, 1560, 640], ["t3", 950, 1580, 640]];
/** nhìn từ ban ra: khách áo dài trắng quỳ kín chiếu */
const Khach: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), giay = has("giay"), o = useHien();
  return (
    <g><Tuong y={1000} toi /><R x={330} y={330} w={420} h={680} f="#141A38" k={10} />{[[420, 440], [640, 400], [560, 560], [690, 640]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4} fill="#F0F4FF" />)}<P d="M350 1000 V760 H440 V700 H540 V800 H640 V740 H730 V1000Z" f="#0C1026" w={5} /><R x={378} y={790} w={24} h={30} f="#FFD87A" k={0} /><R x={470} y={740} w={24} h={30} f="#FFD87A" k={0} /><P d="M330 330 L230 300 V1030 L330 1010Z M750 330 L850 300 V1030 L750 1010Z" f="#9A4A2A" w={9} />
      <San y={1000} c="#8E4A30" /><Vai />{[150, 930].map((x) => <DenLong key={x} x={x} y={420} s={0.85} />)}<Quang x={540} y={900} r={900} k={0.5} c="#FFC050" /><Chieu d="M110 1300 H970 L1200 2040 H-120Z" y0={1300} y1={2040} a={840} b={1300} />
      {[...HANG, ...(has("day") ? HANG3 : [])].map(([w, x, y, s], i) => <g key={i}><Ng who={w} x={x} y={y} size={s} p={giay ? (i % 3 === 1 ? "point" : "sit") : i % 2 ? "kneel" : "sit"} e={giay ? (i % 2 ? "surprised" : "angry") : "neutral"} flip={i % 2 === 0} seed={i * 3} />{giay && <g opacity={o(4 + (i % 8) * 5)}><g transform={`translate(${x + (i % 2 ? 40 : -40)} ${y - s * 0.24}) rotate(${(r01(i, 3) - 0.5) * 30}) scale(${s / 450})`}><ToNho n={3 + (i % 8)} /></g></g>}</g>)}
      {has("thin") && ([[290, "30 triệu"], [790, "300 triệu"]] as const).map(([x, t], i) => <g key={x} opacity={o(12 + i * 26)}><R x={x - 190} y={640} w={380} h={190} f="#FFF6D8" k={9} r={18} /><Chu x={x} y={706} s={46} b={800} a="middle">Tuổi Thìn</Chu><Chu x={x} y={796} s={76} b={900} a="middle" c={DO}>{t}</Chu></g>)}</g>
  );
};
export const DIEN_BG: Record<string, BgTap> = {
  noKiepDien: { label: "Điện bà Lược ngày thường: tường vàng, bảng góp, ban ĐỊA PHỦ rèm vàng, bà Lược vẽ sẵn sau quầy THU NỢ TÀO QUAN (khách đứng x≈0.18 y≈1840 size 900)", variants: { quay: "có quầy thu nợ, máy tính, hộp dấu", vui: "bà Lược cười", nghiem: "bà Lược nghiêm", noi: "bà Lược đang nói", trong: "không người, không quầy", hang: "ba người khách cầm tờ kẻ ô (vẽ sẵn)", kiem: "xã kiểm sổ, két mở đầy giấy (bà Lược đứng x≈0.85)", toi: "tối" }, render: (v) => <Dien variant={v} /> },
  noKiepHau: { label: "Điện đêm hầu giăng vải vàng, nhìn vào ban ĐỊA PHỦ: sập đỏ thấp, hầu dâng hai bên, cung văn bên phải chiếu (thanh đồng ngồi sập x≈0.5 y≈1500 size 760; khách quỳ x≈0.24 và 0.76 y≈1840)", variants: { gan: "cận ban, bỏ cung văn", ngac: "hầu dâng ngạc nhiên", trong: "không người", so: "sổ mở trên sập", trang: "(với so) trang vần S trắng", soRoi: "sổ rơi mở giữa chiếu, kín chữ", khongDen: "bỏ đèn lồng", khongSap: "bỏ sập (khi múa)" }, render: (v) => <Hau variant={v} /> },
  noKiepKhach: { label: "Đêm hầu nhìn từ ban ra cửa: khách áo dài trắng quỳ kín chiếu (nhân vật đứng, quỳ trước y≈1800)", variants: { giay: "ai cũng rút tờ kẻ ô ra so", day: "thêm hàng khách gần", thin: "nhãn hai người cùng tuổi Thìn" }, render: (v) => <Khach variant={v} /> },
};
