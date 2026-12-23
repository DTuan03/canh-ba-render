import React from "react";
import { Chu, Dem, Doc, H, Khoi, LINE, Ng, NuiDa, Quang, Sao, useCurrentFrame, useHas, useUid, Vien, W, XeNgoai } from "./GheBayChung";

/* ĐIỆN THẦY LỘC (dựng): cố ý lòe loẹt, đèn LED, hoa nhựa, loa kéo, bảng chữ chạy. Khác hẳn đền Chầu Mười (GheBayNgoai: DenChau). Không có tượng, không có mặt Thánh trong khám. */
const LED = ["#FF3AA0", "#3AE0FF", "#8AFF4A", "#FFD83A", "#B46AFF"];
const DayLed: React.FC<{ d: (i: number) => [number, number]; n: number; r?: number; tat?: boolean }> = ({ d, n, r = 9, tat }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const [x, y] = d(i), b = (i + Math.floor(f / 5)) % 3 !== 0; return <circle key={i} cx={x} cy={y} r={r} fill={tat ? "#4A4656" : b ? LED[(i + Math.floor(f / 10)) % 5] : "#5A3A5E"} stroke={LINE} strokeWidth={2.5} />; })}</g>; };
/** vòng hào quang LED quay */
const VongLed: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={176} fill="#1E0E2E" stroke={LINE} strokeWidth={7} />{[160, 126, 92, 58].map((r, k) => <g key={r} transform={`rotate(${(k % 2 ? -1 : 1) * f * (1.4 + k * 0.5)})`}>{Array.from({ length: 22 - k * 4 }).map((_, i) => { const a = (i / (22 - k * 4)) * 6.283; return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={9} fill={LED[(i + k) % 5]} />; })}</g>)}<circle r={30} fill="#FFF2A8" /></g>;
};
const HoaNhua: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-40, -14, 14, 40].map((a, i) => <g key={a} transform={`translate(0 -60) rotate(${a})`}><path d="M0 0 V-96" stroke="#2EBE5A" strokeWidth={8} /><g transform="translate(0 -110)">{[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cy={-18} rx={12} ry={20} fill={["#FF5AB0", "#FFD83A", "#FF5A4A", "#C86AFF"][i]} stroke={LINE} strokeWidth={3} transform={`rotate(${r})`} />)}<circle r={9} fill="#FFF6C0" /></g></g>)}<path d="M-40 -66 H40 L30 0 H-30Z" fill="#E8B83A" stroke={LINE} strokeWidth={5} /></g>;
const HO = [["k1", 80], ["g3", 235], ["k3", 850], ["k4", 1000]] as const;

/** nhìn vào khám: thầy ngồi sập (sit x 0.5 y≈1330 size 700), khách ngồi chiếu (y≈1760) */
export const Kham: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid();
  const vang = has("vang"), gan = has("gan");
  const chu = "ĐIỆN THẦY LỘC · CẦU GÌ ĐƯỢC NẤY · ĐẶT LỄ TẠI ĐÂY · ";
  return (
    <g transform={gan ? "translate(-270 -330) scale(1.5)" : undefined}>
      <defs><Doc id={id} a="#5A1E6E" b="#A8307A" /><clipPath id={`${id}c`}><rect x={196} y={236} width={688} height={84} /></clipPath></defs>
      <rect width={W} height={1300} fill={`url(#${id})`} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 135} 0 V1300`} stroke="#fff" strokeOpacity={0.07} strokeWidth={30} />)}
      <path d="M0 0 H1080 V150 H0Z" fill="#E8B83A" stroke={LINE} strokeWidth={7} /><DayLed n={18} d={(i) => [30 + i * 60, 128]} />
      {[60, 1020].map((x) => <g key={x}><rect x={x - 46} y={150} width={92} height={1150} fill="#D8302E" stroke={LINE} strokeWidth={7} /><DayLed n={20} r={10} d={(i) => [x + Math.sin(i * 0.9) * 32, 190 + i * 55]} /></g>)}
      {!has("khongBien") && <g><rect x={180} y={220} width={720} height={116} rx={14} fill="#14101E" stroke={LINE} strokeWidth={8} /><g clipPath={`url(#${id}c)`}><text x={900 - (f * 5) % 2300} y={300} fontFamily='"Be Vietnam Pro", sans-serif' fontWeight={900} fontSize={62} fill="#FF4A3A">{chu + chu}</text></g></g>}
      {/* khám mạ vàng nhựa, vòng LED */}
      <path d="M230 1060 V470 Q540 330 850 470 V1060Z" fill="#F2C22E" stroke={LINE} strokeWidth={9} /><path d="M280 1060 V510 Q540 400 800 510 V1060Z" fill="#4A1040" stroke={LINE} strokeWidth={7} /><DayLed n={25} r={10} d={(i) => { const t = i / 24; return [255 + t * 570, 500 - Math.sin(t * 3.1416) * 96]; }} />
      <VongLed x={540} y={690} /><VongLed x={350} y={800} s={0.36} /><VongLed x={730} y={800} s={0.36} />
      <path d="M200 960 H880 L900 1150 H180Z" fill="#C8281E" stroke={LINE} strokeWidth={8} /><path d="M200 960 H880 V990 H200Z" fill="#F2C22E" stroke={LINE} strokeWidth={6} />{[300, 420, 540, 660, 780].map((x) => <circle key={x} cx={x} cy={1070} r={32} fill="#F2C22E" stroke={LINE} strokeWidth={5} />)}
      <HoaNhua x={290} y={960} s={1.1} /><HoaNhua x={790} y={960} s={1.1} /><g transform="translate(540 960)"><path d="M-50 0 Q-60 -56 -36 -60 H36 Q60 -56 50 0Z" fill="#F2C22E" stroke={LINE} strokeWidth={6} />{[-20, 0, 20].map((x) => <path key={x} d={`M${x} -60 L${x * 1.4} -128`} stroke="#FF5A3A" strokeWidth={6} />)}<Khoi x={0} y={-130} h={300} /></g>
      {/* loa kéo, két công đức */}
      <g><rect x={120} y={900} width={96} height={300} rx={14} fill="#1E1E2A" stroke={LINE} strokeWidth={7} /><circle cx={168} cy={980} r={34} fill="#3A3A4E" stroke={LINE} strokeWidth={5} /><circle cx={168} cy={1100} r={42 + Math.sin(f / 3) * 2} fill="#3A3A4E" stroke={LED[Math.floor(f / 7) % 5]} strokeWidth={8} /></g>
      <g transform="translate(925 1060)"><rect x={-70} y={-120} width={140} height={250} fill="#2EA0C8" stroke={LINE} strokeWidth={7} /><rect x={-40} y={-84} width={80} height={12} fill={LINE} /><Chu x={0} y={-20} s={38} b={900} a="middle" c="#FFF">HÒM</Chu><Chu x={0} y={26} s={38} b={900} a="middle" c="#FFF">LỄ</Chu><path d="M-26 -78 l8 -42 h40 l-6 42Z" fill="#7AC08A" stroke={LINE} strokeWidth={4} /></g>
      {/* nền, sập, chiếu */}
      <rect y={1200} width={W} height={720} fill="#D8B8C0" stroke={LINE} strokeWidth={6} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${1290 + i * 112} H1080 M${540 + (i - 2.5) * 130} 1200 L${540 + (i - 2.5) * 330} 1920`} stroke="#B08A98" strokeWidth={4} fill="none" />)}
      <path d="M250 1230 H830 L870 1330 H210Z" fill="#C8384A" stroke={LINE} strokeWidth={8} /><path d="M286 1246 H794 L818 1312 H262Z" fill="none" stroke="#FFD83A" strokeWidth={7} /><path d="M210 1330 H870 V1400 H210Z" fill="#7A3A1E" stroke={LINE} strokeWidth={8} /><DayLed n={16} d={(i) => [232 + i * 41, 1366]} />
      <path d="M150 1470 H930 L1040 1920 H40Z" fill="#E8C878" stroke={LINE} strokeWidth={7} /><path d="M186 1496 H894 L990 1920 H90Z" fill="none" stroke="#C8281E" strokeWidth={12} />
      {!vang && has("khach") && HO.map(([w, x], i) => <Ng key={w} who={w} x={x} y={1610 + (i % 3 ? 0 : 60)} size={470} p="sit" e={has("soc") ? "surprised" : i % 2 ? "sad" : "neutral"} seed={i} them={{ ngoeo: x < 540 ? 8 : -8 }} />)}
      {has("dang") && [330, 750].map((x) => <Ng key={x} who="dang" x={x} y={1470} size={430} p="sit" seed={x} e="happy" flip={x > 540} />)}
      {vang && <g>{[260, 500, 760].map((x, i) => <g key={x} transform={`translate(${x} ${1620 + (i % 2) * 90})`}><ellipse rx={80} ry={24} fill="#C8384A" stroke={LINE} strokeWidth={6} /></g>)}<Ng who="k3" x={960} y={1900} size={680} back seed={2} /><Ng who="k1" x={800} y={1860} size={620} back seed={5} /></g>}
      {has("sang") && <Quang x={540} y={690} r={560} c="#FF6AC0" k={0.8} />}
      <Vien k={0.5} c="#1A0420" />
    </g>
  );
};

/** nhìn từ sập ra cửa: cả chiếu ngồi quay mặt vào, cửa giữa mở ra sân có xe */
export const Chieu: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), id = useUid();
  const quay = has("quay"), cuoi = has("cuoi"), gian = has("gian"), khoc = has("khoc");
  const e = (i: number) => (cuoi ? (i % 2 ? "happy" : "surprised") : gian ? (i % 2 ? "angry" : "surprised") : khoc ? (i % 3 ? "sad" : "cry") : "neutral") as "happy";
  const H1: [string, number, number, number][] = [["k5", 90, 1420, 420], ["k3", 260, 1400, 410], ["k6", 820, 1400, 410], ["k2", 990, 1420, 420]];
  const H2: [string, number, number, number][] = [["k1", 90, 1640, 540], ["g3", 290, 1660, 550], ["g8", 800, 1660, 550], ["k4", 1000, 1640, 540]];
  return (
    <g>
      <defs><Doc id={id} a="#6E2A7A" b="#B03A78" /></defs><rect width={W} height={1260} fill={`url(#${id})`} /><path d="M0 0 H1080 V130 H0Z" fill="#E8B83A" stroke={LINE} strokeWidth={7} /><DayLed n={18} d={(i) => [30 + i * 60, 108]} />
      {/* cửa mở, chiều tối, thấy xe ngoài sân */}
      <rect x={300} y={360} width={480} height={880} fill="#3A4468" stroke={LINE} strokeWidth={9} />
      <svg x={305} y={365} width={470} height={870} viewBox="305 365 470 870"><rect x={305} y={365} width={470} height={620} fill={has("dem") ? "#26305A" : "#C88A7A"} /><rect x={305} y={840} width={470} height={400} fill={has("dem") ? "#3A4258" : "#A88A80"} /><NuiDa x={420} y={860} w={420} h={330} i={4} c={["#5E6480", "#4A5070", "#4E5E5A"]} /><XeNgoai x={560} y={1010} s={0.5} khach={0} den={has("dem")} cua /></svg>
      <path d="M300 360 L190 330 V1270 L300 1240Z M780 360 L890 330 V1270 L780 1240Z" fill="#C8384A" stroke={LINE} strokeWidth={8} />{[[245, 0], [835, 1]].map(([x]) => <path key={x} d={`M${x - 34} 420 L${x + 34} ${x < 540 ? 436 : 420} V1150 L${x - 34} 1160Z`} fill="none" stroke="#FFD83A" strokeWidth={8} />)}
      <rect x={250} y={210} width={580} height={100} rx={12} fill="#14101E" stroke={LINE} strokeWidth={7} /><Chu x={540} y={282} s={58} b={900} a="middle" c="#3AE0FF" w={500}>TÂM THÀNH LỄ DÀY</Chu><DayLed n={14} r={8} d={(i) => [270 + i * 41.5, 336]} />
      <VongLed x={95} y={560} s={0.46} /><VongLed x={985} y={560} s={0.46} /><HoaNhua x={95} y={1180} s={1.4} /><HoaNhua x={985} y={1180} s={1.4} />
      <rect y={1230} width={W} height={700} fill="#D8B8C0" stroke={LINE} strokeWidth={6} /><path d="M230 1240 H850 L1060 1920 H20Z" fill="#E8C878" stroke={LINE} strokeWidth={7} /><path d="M262 1262 H818 L1004 1920 H76Z" fill="none" stroke="#C8281E" strokeWidth={12} />
      {has("dung") && <Ng who="dung" x={540} y={1240} size={620} e="surprised" seed={2} them={{ tham: true }} />}
      {!has("trong") && [...H1, ...H2].map(([w, x, y, s], i) => (has("nhan") && (i === 1 || i === 2)) || (has("bot") && (i === 5 || i === 6)) ? null : <Ng key={w} who={w} x={x} y={y} size={s} p="sit" e={e(i)} seed={i} back={quay} them={{ ngoeo: gian || cuoi ? (i % 2 ? 9 : -9) : 0 }} />)}
      {has("nhan") && [[290, 1140, "GHẾ 3"], [800, 1140, "GHẾ 8"]].map(([x, y, t]) => <g key={t} transform={`translate(${x} ${y})`}><path d="M-84 -44 H84 V26 H18 L0 50 L-18 26 H-84Z" fill="#FFF6D8" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><Chu x={0} y={7} s={44} b={900} a="middle" c="#C8201A">{t}</Chu></g>)}
      <Vien k={0.5} c="#1A0420" />
    </g>
  );
};

/** ngoài điện thầy Lộc: nhà ống ốp nhôm, biển LED, sân đậu xe */
export const NgoaiDien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid();
  const dem = has("dem"), dong = has("dong");
  return (
    <g>
      <defs><Doc id={id} a={dem ? "#10183A" : dong ? "#9AA8B8" : "#8AA8D0"} b={dem ? "#3A3E6A" : dong ? "#D8DCDC" : "#F2D8B0"} /></defs><rect width={W} height={1300} fill={`url(#${id})`} />{dem && <Sao n={24} h={300} />}
      <NuiDa x={120} y={1200} w={620} h={680} i={6} c={dem ? ["#3E4C6A", "#2C3854", "#2E4A44"] : undefined} /><NuiDa x={1000} y={1200} w={600} h={760} i={2} c={dem ? ["#3E4C6A", "#2C3854", "#2E4A44"] : undefined} />
      <rect x={210} y={330} width={660} height={910} fill={dong ? "#B09AA8" : "#D85A9A"} stroke={LINE} strokeWidth={9} /><path d="M180 340 L260 230 H820 L900 340Z" fill="#E8B83A" stroke={LINE} strokeWidth={8} />{[270, 810].map((x) => <rect key={x} x={x - 34} y={340} width={68} height={900} fill="#F2C22E" stroke={LINE} strokeWidth={6} />)}
      <DayLed n={14} r={11} tat={dong} d={(i) => [215 + i * 50, 356]} /><DayLed n={15} r={10} tat={dong} d={(i) => [270, 410 + i * 56]} /><DayLed n={15} r={10} tat={dong} d={(i) => [810, 410 + i * 56]} />
      <rect x={320} y={420} width={440} height={210} rx={16} fill="#14101E" stroke={LINE} strokeWidth={8} /><Chu x={540} y={508} s={70} b={900} a="middle" c={dong ? "#5A4A5A" : f % 20 < 14 ? "#FF4AA8" : "#8A2A5E"} w={340}>ĐIỆN THẦY</Chu><Chu x={540} y={600} s={86} b={900} a="middle" c={dong ? "#5A4A5A" : f % 26 < 18 ? "#3AE0FF" : "#1E6A8A"} w={210}>LỘC</Chu>
      {dong ? <g><rect x={350} y={740} width={380} height={500} fill="#8A929C" stroke={LINE} strokeWidth={8} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M354 ${784 + i * 42} H726`} stroke="#6A727C" strokeWidth={6} />)}<rect x={506} y={1150} width={68} height={56} rx={8} fill="#E8B83A" stroke={LINE} strokeWidth={6} /><g transform="translate(540 930) rotate(-3)"><rect x={-126} y={-70} width={252} height={130} fill="#FFFDF0" stroke={LINE} strokeWidth={6} /><Chu x={0} y={-8} s={48} b={900} a="middle" c="#1E2A6A" w={210}>TẠM NGHỈ</Chu><Chu x={0} y={38} s={32} b={700} a="middle">không nhận lễ</Chu></g><path d="M250 1240 q30 -50 60 0 M770 1240 q40 -60 70 0" fill="#C8A060" stroke={LINE} strokeWidth={5} /></g>
        : <g><rect x={350} y={740} width={380} height={500} fill="#4A1040" stroke={LINE} strokeWidth={8} /><g><VongLed x={540} y={900} s={0.62} /></g><path d="M380 1080 H700 L720 1240 H360Z" fill="#C8281E" stroke={LINE} strokeWidth={6} /><Quang x={540} y={960} r={420} c="#FF5AB8" k={dem ? 1 : 0.5} /></g>}
      <rect y={1236} width={W} height={690} fill={dem ? "#4A4E68" : "#B8AEA8"} stroke={LINE} strokeWidth={6} />
      {has("xe") && <XeNgoai x={dem ? 460 : 500} y={1530} s={0.94} cua khach={dem ? 0 : 5} den={false} />}
      {dem && <><Dem c="#5A62A0" k={0.5} /><Quang x={540} y={500} r={460} c="#FF5AB8" k={0.8} /></>}
      <Vien k={dem ? 0.6 : 0.4} />
    </g>
  );
};
