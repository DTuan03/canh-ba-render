import React from "react";
import { Bui, Cay, Chu, Dem, Doc, H, interpolate, clamp, Khoi, LINE, May0, MayGhi, Ng, NuiDa, Quang, r01, Sao, Suong, useCurrentFrame, useHas, useUid, Vien, W, XeNgoai } from "./GheBayChung";
import { Ghe, GoiKeo } from "./GheBayXe";

/* NGOÀI XE: bến sáng sớm, trạm nghỉ, đèo Chi Lăng, quán nước chân đèo, cửa xe, gara, quán bia, chợ, đền Chầu Mười (vẽ chung). */
const Troi: React.FC<{ a: string; b: string; y?: number }> = ({ a, b, y = 1300 }) => { const id = useUid(); return <g><defs><Doc id={id} a={a} b={b} /></defs><rect width={W} height={y} fill={`url(#${id})`} /></g>; };
const DAT_NGAY: [string, string, string] = ["#8E9CA4", "#6E7E88", "#5E8A56"], DA_DEM: [string, string, string] = ["#3E4C6A", "#2C3854", "#2E4A44"], DA_CHIEU: [string, string, string] = ["#8A8A98", "#66687C", "#5A6E4E"], DA_SOM: [string, string, string] = ["#7E88A0", "#5E6884", "#4E6A5E"];
const Den: React.FC<{ x: number; y: number; r?: number; k?: number }> = ({ x, y, r = 300, k = 1 }) => <g><path d={`M${x} ${y - 90} V${y - 20}`} stroke={LINE} strokeWidth={5} /><path d={`M${x - 34} ${y - 4} Q${x} ${y - 50} ${x + 34} ${y - 4}Z`} fill="#4A5A6A" stroke={LINE} strokeWidth={4} /><circle cx={x} cy={y + 8} r={17} fill="#FFF4C0" stroke={LINE} strokeWidth={4} /><Quang x={x} y={y + 8} r={r} k={k} c="#FFC860" /></g>;

/** BẾN XE sáng sớm */
export const Ben: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), nay = has("nay");
  return (
    <g>
      <Troi a={nay ? "#8FCBE6" : "#6E86B8"} b={nay ? "#E8F2E8" : "#FAD0A0"} y={1160} />{!nay && <circle cx={860} cy={700} r={80} fill="#FFE8B0" />}<May0 x={160} y={330} c={nay ? "#FFF" : "#F8DCC8"} /><May0 x={700} y={230} s={0.8} c={nay ? "#FFF" : "#F8DCC8"} />
      <path d="M0 900 Q200 820 420 880 T1080 850 V1200 H0Z" fill={nay ? "#8CBE7C" : "#7A8AA0"} />
      {/* phố bên kia */}
      {[[0, 210, 330, "#E0B48A"], [200, 190, 420, "#C8D0B8"], [384, 220, 300, "#D8988A"], [760, 180, 380, "#B8C4D0"], [930, 190, 300, "#E4C890"]].map(([x, w, h, c], i) => <g key={i}><rect x={x as number} y={1130 - (h as number)} width={w as number} height={h as number} fill={c as string} stroke={LINE} strokeWidth={5} />{[0, 1].map((k) => <rect key={k} x={(x as number) + 26 + k * 84} y={1160 - (h as number)} width={56} height={70} fill={!nay && (i + k) % 3 === 0 ? "#FFE08A" : "#6A8A9A"} stroke={LINE} strokeWidth={4} />)}<path d={`M${x} 1040 h${w} l-16 34 h${-(w as number) + 32}Z`} fill={["#D8503E", "#3E8A7A", "#4A7AB0", "#E0A03E", "#8A5AA0"][i]} stroke={LINE} strokeWidth={4} /></g>)}
      <path d="M560 1130 V560 M520 600 H700" stroke="#4A505C" strokeWidth={14} /><path d="M0 640 Q300 700 560 610 T1080 650 M0 680 Q300 740 560 640 T1080 690" stroke={LINE} strokeWidth={4} fill="none" />
      <rect y={1130} width={W} height={800} fill={nay ? "#B8B4AC" : "#9A98A8"} /><path d="M0 1130 H1080" stroke={LINE} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 280 - 80} 1920 L${i * 170 + 200} 1140`} stroke="#000" strokeOpacity={0.12} strokeWidth={5} />)}<path d="M-20 1560 H1100" stroke="#F4F0E0" strokeWidth={16} strokeDasharray="90 60" opacity={0.7} />
      <XeNgoai x={500} y={1480} s={1.02} bang={!nay} cua khach={nay ? 2 : 4} bien={nay} />
      {/* hành lý, mâm lễ */}
      {!nay && <g><path d="M60 1480 q0 -80 60 -84 h50 q56 6 54 84Z" fill="#C8503E" stroke={LINE} strokeWidth={6} /><path d="M96 1396 q24 -40 54 0" stroke={LINE} strokeWidth={8} fill="none" /><rect x={230} y={1420} width={104} height={64} rx={8} fill="#5E8AC0" stroke={LINE} strokeWidth={6} /><g transform="translate(160 1392)"><path d="M-40 0 Q0 -96 40 0Z" fill="#F2B43A" stroke={LINE} strokeWidth={5} /></g></g>}
      <Cay x={1010} y={1240} s={2.4} c={nay ? "#5C9450" : "#4E7A6A"} /><Bui n={12} o={0.3} /><Vien k={0.35} />
    </g>
  );
};

/** TRẠM NGHỈ: nhà hàng mái tôn bên trái, xe đậu xa */
export const Tram: React.FC = () => (
  <g>
    <Troi a="#8FCBE6" b="#EAF2E4" y={1100} /><May0 x={820} y={260} /><NuiDa x={820} y={980} w={620} h={560} i={3} /><NuiDa x={300} y={980} w={520} h={420} i={6} c={["#A4B0B6", "#8896A0", "#7AA070"]} /><path d="M0 960 Q400 900 1080 960 V1200 H0Z" fill="#8CBE7C" stroke={LINE} strokeWidth={5} />
    <rect y={1100} width={W} height={820} fill="#C8BCA4" /><path d="M0 1100 H1080" stroke={LINE} strokeWidth={6} />
    <XeNgoai x={700} y={1240} s={0.62} khach={0} cua />
    <g><rect x={-20} y={620} width={400} height={560} fill="#E8D8A8" stroke={LINE} strokeWidth={7} /><path d="M-40 640 L-20 540 H410 L450 640Z" fill="#C8503E" stroke={LINE} strokeWidth={7} />{[40, 120, 200, 280, 360].map((x) => <path key={x} d={`M${x} 544 l14 92`} stroke="#8E3230" strokeWidth={6} />)}<rect x={20} y={666} width={330} height={88} rx={8} fill="#1E6A8A" stroke={LINE} strokeWidth={6} /><Chu x={185} y={730} s={56} b={900} a="middle" c="#FFF4D0" w={280}>TRẠM NGHỈ</Chu><rect x={20} y={790} width={330} height={290} fill="#5A4636" stroke={LINE} strokeWidth={6} />{[60, 130, 200, 270].map((x, i) => <g key={x}><rect x={x} y={840} width={36} height={86} rx={8} fill={["#D8503E", "#3E9A5E", "#F2B43A", "#4A8AC0"][i]} stroke={LINE} strokeWidth={4} /></g>)}<path d="M20 930 H350" stroke="#B8844A" strokeWidth={20} /><Chu x={185} y={1030} s={30} b={800} a="middle" c="#FFE8B0" w={300}>CHÈ XANH · NGÔ LUỘC</Chu></g>
    <g transform="translate(330 1330)"><path d="M-150 0 H150 V26 H-150Z" fill="#B8844A" stroke={LINE} strokeWidth={6} /><path d="M-120 26 V120 M120 26 V120" stroke={LINE} strokeWidth={14} /><rect x={-70} y={-54} width={40} height={54} fill="#E8F2F4" stroke={LINE} strokeWidth={4} /><path d="M20 0 q-10 -60 34 -62 q46 2 34 62Z" fill="#8A5A3A" stroke={LINE} strokeWidth={5} /></g>
    <Cay x={1000} y={1220} s={2.2} /><Bui n={16} /><Vien k={0.35} />
  </g>
);

/** ĐÈO CHI LĂNG: vách đá hai bên, đường uốn */
export const Deo: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const kieu = has("dem") ? 1 : has("chieu") ? 2 : has("som") ? 3 : 0;
  const c = [DAT_NGAY, DA_DEM, DA_CHIEU, DA_SOM][kieu];
  const t = interpolate(f, [0, 200], [0, 1], clamp);
  return (
    <g>
      <Troi a={["#9CC4D8", "#0E1836", "#7A8AB0", "#3E4A78"][kieu]} b={["#E8EEE8", "#36466E", "#F0C8A0", "#E8B090"][kieu]} />{kieu === 1 && <Sao />}{kieu === 1 && <circle cx={760} cy={250} r={54} fill="#FFF2C8" />}
      <NuiDa x={540} y={1000} w={760} h={560} i={8} c={kieu ? c : ["#B4C0C6", "#9AA8B0", "#8AAA84"]} /><Suong y={860} o={kieu === 3 ? 0.6 : 0.35} />
      <NuiDa x={110} y={1200} w={720} h={1020} i={2} c={c} /><NuiDa x={1010} y={1200} w={700} h={1130} i={5} c={c} />
      <path d="M0 1130 Q300 1090 540 1120 T1080 1120 V1920 H0Z" fill={["#8AA868", "#26384A", "#7E8A5C", "#5E7268"][kieu]} stroke={LINE} strokeWidth={5} />
      {/* đường uốn */}
      <path d="M520 1112 Q640 1180 470 1260 Q250 1360 560 1500 Q900 1640 760 1920 H-120 Q-60 1600 130 1480 Q180 1390 330 1250 Q520 1170 500 1112Z" fill={["#8A8A92", "#3A4258", "#77747E", "#626A80"][kieu]} stroke={LINE} strokeWidth={7} /><path d="M508 1130 Q560 1180 400 1262 Q200 1390 340 1500 Q480 1640 330 1920" stroke="#F4F0E0" strokeWidth={9} strokeDasharray="44 34" fill="none" opacity={0.8} />
      {[[560, 1240], [440, 1330], [640, 1470], [800, 1590], [880, 1740]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${0.6 + i * 0.22})`}><rect x={-10} y={-70} width={20} height={70} fill="#F4F0E0" stroke={LINE} strokeWidth={5} /><rect x={-10} y={-56} width={20} height={16} fill="#D8402E" /></g>)}
      {/* biển chỉ đường */}
      <g transform="translate(910 1500)"><path d="M0 0 V240" stroke="#6A7078" strokeWidth={16} /><rect x={-140} y={-130} width={270} height={140} rx={12} fill="#1E5AA8" stroke={LINE} strokeWidth={7} /><rect x={-128} y={-118} width={246} height={116} rx={8} fill="none" stroke="#FFF" strokeWidth={5} /><Chu x={-5} y={-68} s={40} b={900} a="middle" c="#FFF">CHI LĂNG</Chu><Chu x={-5} y={-22} s={32} b={700} a="middle" c="#FFF">LẠNG SƠN</Chu></g>
      {has("xe") && <g transform={`translate(${interpolate(t, [0, 1], [330, 470])} ${interpolate(t, [0, 1], [1560, 1440])}) rotate(-6)`}><XeNgoai x={0} y={0} s={0.52} chay bang={!has("tran")} den={kieu === 1 || kieu === 3} /></g>}
      {has("xe") && (kieu === 1 || kieu === 3) && <Suong y={1380} o={0.3} n={3} />}
      <Vien k={kieu === 1 ? 0.65 : 0.4} />
    </g>
  );
};

/** QUÁN NƯỚC chân đèo */
export const Quan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const dem = has("dem"), cu = has("cu"), tet = has("tet");
  const c = dem ? DA_DEM : cu ? DA_SOM : DA_CHIEU;
  const go = cu ? "#7A6E66" : "#9A6A42", go2 = cu ? "#5E544E" : "#74492A";
  return (
    <g>
      <Troi a={dem ? "#0C1430" : cu ? "#8E9CB8" : "#8A9AC0"} b={dem ? "#2E3C64" : cu ? "#E4E2E0" : "#F4C898"} />{dem && <Sao n={30} h={420} />}
      <NuiDa x={860} y={1180} w={820} h={1010} i={4} c={c} /><NuiDa x={120} y={1180} w={560} h={800} i={7} c={c} />{(cu || dem) && <Suong y={960} o={dem ? 0.22 : 0.6} />}
      <path d="M0 1160 H1080 V1920 H0Z" fill={dem ? "#2E3A4C" : cu ? "#A8A498" : "#B8A078"} stroke={LINE} strokeWidth={5} />
      <path d="M700 1160 Q900 1240 1080 1240 V1500 Q860 1420 640 1160Z" fill={dem ? "#3A4258" : "#8A8A92"} stroke={LINE} strokeWidth={5} />
      {has("xe") && <g transform="translate(900 1330)"><XeNgoai x={0} y={0} s={0.6} khach={5} cua lat /></g>}
      {/* nhà quán: vách gỗ, mái cọ */}
      <rect x={70} y={680} width={640} height={620} fill={go} stroke={LINE} strokeWidth={8} />{[130, 200, 270, 340, 410, 480, 550, 620, 680].map((x) => <path key={x} d={`M${x} 684 V1296`} stroke={go2} strokeWidth={6} />)}
      {tet ? <g><rect x={220} y={850} width={380} height={450} fill="#4A3024" stroke={LINE} strokeWidth={7} /><path d="M240 960 H580 M240 1080 H580" stroke="#8A5A38" strokeWidth={14} />{[270, 330, 390, 450, 510, 560].map((x, i) => <rect key={x} x={x - 16} y={890 + (i % 2) * 10} width={32} height={64 - (i % 2) * 10} rx={6} fill={["#D8503E", "#3E9A5E", "#F2B43A", "#4A8AC0", "#C86AA0", "#E8E0CC"][i]} stroke={LINE} strokeWidth={4} />)}{[280, 350, 420, 500].map((x) => <path key={x} d={`M${x} 1076 q-22 -40 0 -58 q22 18 0 58Z`} fill="#6A9A4A" stroke={LINE} strokeWidth={4} />)}</g>
        : <g><rect x={220} y={850} width={380} height={450} fill={go2} stroke={LINE} strokeWidth={7} />{[284, 347, 410, 473, 536].map((x) => <path key={x} d={`M${x} 854 V1296`} stroke={LINE} strokeOpacity={0.6} strokeWidth={6} />)}<rect x={204} y={1040} width={412} height={26} fill={go} stroke={LINE} strokeWidth={6} /><rect x={392} y={1026} width={40} height={52} rx={6} fill="#B8A050" stroke={LINE} strokeWidth={5} /><g transform="translate(410 950) rotate(-3)"><rect x={-100} y={-50} width={200} height={90} fill="#F4EEDC" stroke={LINE} strokeWidth={5} /><Chu x={0} y={-8} s={34} b={900} a="middle" c="#B8201A">{cu ? "NGHỈ BÁN" : "NGHỈ TẾT"}</Chu><Chu x={0} y={26} s={22} b={700} a="middle" w={184}>{cu ? "chuyển đi nơi khác" : "mùng sáu mở lại"}</Chu></g></g>}
      <path d="M10 720 L130 500 H650 L780 720 Q400 670 10 720Z" fill={cu ? "#6E6656" : "#A8844A"} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${150 + i * 40} 510 L${40 + i * 58} ${708 - Math.sin(i / 12 * 3.14) * 24}`} stroke={go2} strokeWidth={5} />)}
      <path d="M86 716 V1330 M716 716 V1330" stroke={go2} strokeWidth={24} /><path d="M86 716 V1330 M716 716 V1330" stroke={LINE} strokeOpacity={0.25} strokeWidth={5} />
      <g transform="translate(410 772)"><rect x={-170} y={-44} width={340} height={84} fill="#2E6A5A" stroke={LINE} strokeWidth={6} opacity={cu ? 0.75 : 1} /><Chu x={0} y={20} s={56} b={900} a="middle" c="#FFF0C0" w={290}>QUÁN NƯỚC</Chu></g>
      {/* cành đào, nhiệt kế */}
      {tet && <g transform="translate(660 1300)"><path d="M0 0 q-10 -120 20 -200 M8 -90 q50 -30 60 -100 M6 -120 q-50 -40 -50 -96" stroke="#5A3A2A" strokeWidth={9} fill="none" />{[[22, -204], [66, -190], [40, -140], [-44, -214], [-24, -160], [10, -160], [50, -100], [0, -120]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={15} fill="#F28AA8" stroke={LINE} strokeWidth={3} />)}<path d="M-40 0 H46 L34 70 H-28Z" fill="#B8502E" stroke={LINE} strokeWidth={5} /></g>}
      <g transform="translate(716 930)"><rect x={-28} y={-92} width={56} height={184} rx={14} fill="#F8F4E8" stroke={LINE} strokeWidth={6} /><path d="M-6 -72 V56" stroke="#C8CCD0" strokeWidth={12} strokeLinecap="round" /><path d={`M-6 ${dem || cu ? 26 : -10} V56`} stroke="#D8281E" strokeWidth={12} strokeLinecap="round" /><circle cx={-6} cy={64} r={14} fill="#D8281E" />{[-60, -36, -12, 12, 36].map((y) => <path key={y} d={`M8 ${y} h12`} stroke={LINE} strokeWidth={4} />)}</g>
      {/* hiên: chõng tre, ghế */}
      <path d="M90 1470 H690 L720 1520 H60Z" fill={cu ? "#8A7E70" : "#C89A5A"} stroke={LINE} strokeWidth={7} />{[150, 250, 350, 450, 550, 640].map((x) => <path key={x} d={`M${x} 1472 l-8 46`} stroke={go2} strokeWidth={5} />)}<path d="M90 1520 V1620 M690 1520 V1620" stroke={LINE} strokeWidth={20} /><path d="M90 1520 V1620 M690 1520 V1620" stroke={go2} strokeWidth={11} />
      {tet && <g transform="translate(180 1470)"><path d="M-46 0 Q-58 -78 0 -82 Q58 -78 46 0Z" fill="#8A5A3A" stroke={LINE} strokeWidth={5} /><path d="M46 -50 q36 -6 40 -36" stroke={LINE} strokeWidth={12} fill="none" /><path d="M80 0 l-5 -44 h44 l-5 44Z" fill="#E8F2F4" stroke={LINE} strokeWidth={4} /><Khoi x={0} y={-90} h={160} /></g>}
      {dem && <Dem c="#4A548A" k={0.8} />}
      {dem && <Den x={410} y={866} r={420} k={0.85} />}
      {has("me") && <g><Ng who="me" x={410} y={1520} size={680} p="sit" e="neutral" loc={dem ? "brightness(0.86) saturate(0.85)" : undefined} /><g transform="translate(410 1430)"><path d="M-60 60 Q-70 -14 0 -18 Q70 -14 60 60Z" fill="#B8703E" stroke={LINE} strokeWidth={5} /><path d="M-26 -14 Q0 -56 26 -14" stroke="#5A3A2A" strokeWidth={9} fill="none" />{[-56, 56].map((x) => <circle key={x} cx={x} cy={20} r={16} fill="#E2B892" stroke={LINE} strokeWidth={4} />)}</g>{dem && <g fill="none" stroke="#E8F0F8" strokeWidth={7} strokeLinecap="round" opacity={0.35 + 0.3 * Math.sin(f / 16)}><path d={`M450 1210 q30 -10 ${40 + (f % 50) * 0.8} -${10 + (f % 50) * 0.5}`} /></g>}</g>}
      {cu && <g>{/* bát hương, áo khoác đặt trên ghế */}<path d="M300 1470 q-10 -64 14 -68 h72 q24 4 14 68Z" fill="#E8EEF0" stroke={LINE} strokeWidth={6} /><path d="M306 1432 q12 -12 24 0 t24 0 t24 0" stroke="#3E6E9A" strokeWidth={5} fill="none" />{[-16, 0, 16].map((x) => <g key={x}><path d={`M${350 + x * 0.6} 1402 L${350 + x} 1306`} stroke="#B8402E" strokeWidth={5} /><circle cx={350 + x} cy={1304} r={5} fill="#FF9A3A" /></g>)}<Khoi x={350} y={1296} h={440} w={14} o={0.6} />
        <g transform="translate(560 1470)"><path d="M-70 0 V-190 H70 V0" fill="none" stroke={LINE} strokeWidth={22} /><path d="M-70 0 V-190 H70 V0" fill="none" stroke="#8A5A38" strokeWidth={12} /><path d="M-92 -196 Q0 -222 92 -196 L104 -30 Q50 -10 0 -24 Q-50 -10 -104 -30Z" fill="#8A6A42" stroke={LINE} strokeWidth={7} strokeLinejoin="round" /><path d="M0 -210 V-26 M-70 -120 h44 v44 h-44Z M26 -120 h44 v44 h-44Z" stroke={LINE} strokeWidth={5} fill="none" /></g>
        <path d="M200 1470 l-6 -44 h50 l-6 44Z" fill="#E8F2F4" stroke={LINE} strokeWidth={4} /><path d="M206 1440 h26 l-3 28 h-20Z" fill="#9A7A3A" /></g>}
      <Vien k={dem ? 0.7 : 0.4} />
    </g>
  );
};

/** CỬA XE đứng gần: thành xe chiếm khung, cửa mở có bậc */
export const CuaXe: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const dem = has("dem"), rang = has("rang");
  const kinh = dem ? "#3A4668" : rang ? "#B8C4D4" : "#9CC8D4";
  return (
    <g>
      <Troi a={dem ? "#0E1634" : rang ? "#7E8CB0" : "#8FCBE6"} b={dem ? "#2E3C64" : rang ? "#F0D8C8" : "#E8F2E8"} />{dem && <Sao n={16} h={250} />}
      {rang && <><NuiDa x={960} y={1300} w={620} h={1080} i={5} c={DA_SOM} /><Suong y={1100} o={0.6} /></>}{!dem && !rang && <Cay x={1010} y={1300} s={3.4} />}
      <path d="M0 1380 H1080 V1920 H0Z" fill={dem ? "#2E3648" : rang ? "#9A98A0" : "#B8B4AC"} stroke={LINE} strokeWidth={6} />
      <ellipse cx={420} cy={1530} rx={620} ry={40} fill="#000" opacity={0.3} />
      {/* thành xe */}
      <path d="M-20 260 H820 Q900 264 910 350 V1460 H-20Z" fill="#F4EEDC" stroke={LINE} strokeWidth={10} /><path d="M-20 1010 H910 V1460 H-20Z" fill="#2E8A7E" /><path d="M-20 976 H910 M-20 1036 H910" stroke="#F2B43A" strokeWidth={18} /><path d="M-20 1460 H910" stroke={LINE} strokeWidth={10} />
      {[-40, 200].map((x, i) => <g key={x}><rect x={x} y={400} width={216} height={420} rx={24} fill={kinh} stroke={LINE} strokeWidth={9} />{has("khach") && <svg x={x + 5} y={405} width={206} height={410} viewBox={`${x + 5} 405 206 410`}><Ng who={i ? "k1" : "g3"} x={x + 108} y={1130} size={620} p="sit" e={has("buon") ? "sad" : "happy"} seed={i} /></svg>}<rect x={x} y={812} width={216} height={32} fill="#E4DCC4" stroke={LINE} strokeWidth={7} /><path d={`M${x + 30} 780 L${x + 110} 420`} stroke="#FFF" strokeWidth={18} opacity={0.28} /></g>)}
      <rect x={-20} y={848} width={460} height={100} fill="#F4EEDC" /><Chu x={210} y={925} s={74} b={900} a="middle" c="#C8281E" w={400}>NHÀ XE DŨNG</Chu>
      {/* cửa */}
      <rect x={480} y={360} width={320} height={1040} rx={14} fill={dem ? "#C88A3A" : "#5E5048"} stroke={LINE} strokeWidth={10} />
      {dem && <Quang x={640} y={700} r={560} k={0.7} c="#FFC060" />}
      <rect x={520} y={620} width={150} height={260} rx={24} fill="#B84A3E" stroke={LINE} strokeWidth={6} /><rect x={546} y={570} width={98} height={80} rx={16} fill="#F1EEE6" stroke={LINE} strokeWidth={5} />
      {[[1020, 0], [1140, 1], [1260, 2]].map(([y, i]) => <g key={y}><path d={`M484 ${y} H796 V${y + 120} H484Z`} fill={["#8A8478", "#7A7468", "#6A6458"][i]} stroke={LINE} strokeWidth={6} /><path d={`M484 ${y + 14} H796`} stroke="#F2B43A" strokeWidth={10} strokeDasharray="30 14" /></g>)}
      <path d="M470 560 V1240" stroke="#D8DEE4" strokeWidth={18} strokeLinecap="round" /><path d="M804 360 L890 330 V1430 L804 1396Z" fill="#E4DCC4" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /><path d="M822 420 L872 404 V860 L822 866Z" fill={kinh} stroke={LINE} strokeWidth={7} />
      {has("bien") && <g transform="translate(640 470) rotate(-1)"><rect x={-184} y={-96} width={368} height={178} rx={10} fill="#FFF6D8" stroke={LINE} strokeWidth={8} /><rect x={-172} y={-84} width={344} height={154} rx={6} fill="none" stroke="#C8281E" strokeWidth={5} /><Chu x={0} y={-34} s={38} b={900} a="middle" c="#C8281E" w={306}>HAI MƯƠI TÁM TẾT</Chu><Chu x={0} y={12} s={36} b={800} a="middle" w={290}>NGƯỜI GIÀ ĐI</Chu><Chu x={0} y={56} s={36} b={800} a="middle" w={306}>KHÔNG LẤY TIỀN</Chu></g>}
      <g><path d="M60 1462 Q180 1290 300 1462Z" fill="#1E2A2C" /><circle cx={180} cy={1470} r={92} fill="#2A2830" stroke={LINE} strokeWidth={9} /><circle cx={180} cy={1470} r={44} fill="#B8BEC4" stroke={LINE} strokeWidth={7} /></g>
      {/* cả đoàn đứng quanh */}
      {has("doan") && <g>{[["k3", 70, 1600, 560, 0], ["g3", 210, 1660, 600, 1], ["k1", 350, 1610, 560, 0], ["g8", 830, 1620, 580, 1], ["k4", 960, 1680, 620, 0], ["k6", 1040, 1600, 540, 0]].map(([w, x, y, s, b], i) => <Ng key={w as string} who={w as string} x={x as number} y={y as number} size={s as number} e="cry" p={b ? "scared" : "bow"} seed={i} loc={dem ? "brightness(0.66) saturate(0.85)" : undefined} />)}</g>}
      {dem && <Dem c="#6E78A8" k={0.4} />}{rang && <Suong y={1500} o={0.35} n={3} />}
      {has("tuyet") && <Suong y={1500 + Math.sin(f / 30) * 10} />}
      <Vien k={dem ? 0.6 : 0.35} />
    </g>
  );
};

/** GARA đêm: ghế tháo ra nằm ngửa, bóng đèn dây, máy ghi âm bày trên bàn */
export const Gara: React.FC = () => {
  const f = useCurrentFrame(), l = Math.sin(f / 26) * 16;
  return (
    <g>
      <rect width={W} height={H} fill="#3A4050" />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M0 ${90 + i * 110} H1080`} stroke="#2C3240" strokeWidth={6} />)}
      <rect x={90} y={300} width={430} height={860} fill="#5A6474" stroke={LINE} strokeWidth={8} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M94 ${380 + i * 80} H516`} stroke="#465060" strokeWidth={7} />)}
      {/* đuôi xe đậu trong gara */}
      <g><path d="M560 440 H1100 V1230 H560Z" fill="#E6DEC8" stroke={LINE} strokeWidth={9} /><rect x={620} y={510} width={500} height={250} rx={24} fill="#22304A" stroke={LINE} strokeWidth={8} /><path d="M560 860 H1100 V1230 H560Z" fill="#2E8A7E" /><path d="M560 846 H1100" stroke="#F2B43A" strokeWidth={16} /><rect x={760} y={990} width={250} height={100} rx={8} fill="#FFF" stroke={LINE} strokeWidth={6} /><Chu x={885} y={1034} s={40} b={800} a="middle">00B</Chu><Chu x={885} y={1078} s={40} b={800} a="middle">017.30</Chu><rect x={586} y={900} width={56} height={120} rx={10} fill="#C8382A" stroke={LINE} strokeWidth={6} /></g>
      {/* bảng đồ nghề */}
      <g transform="translate(300 560)"><rect x={-170} y={-130} width={340} height={230} fill="#A8824E" stroke={LINE} strokeWidth={7} />{[-120, -70, -20].map((x, i) => <g key={x} transform={`translate(${x} -100)`}><path d={`M0 0 V${120 + i * 18}`} stroke="#C8D0D8" strokeWidth={14} strokeLinecap="round" /><circle cy={6} r={17} fill="none" stroke="#C8D0D8" strokeWidth={10} /></g>)}<path d="M50 -96 V40 M30 -96 h70 v30 h-70Z" stroke={LINE} strokeWidth={6} fill="#D8503E" /><path d="M130 -90 v120" stroke="#F2B43A" strokeWidth={16} /></g>
      <rect y={1220} width={W} height={700} fill="#6A6A70" stroke={LINE} strokeWidth={7} />{[[250, 1500, 160], [820, 1760, 200]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={34} fill="#4A4A52" />)}
      {/* ghế tháo, lật nghiêng lộ gầm */}
      <g transform="translate(200 1560) scale(0.72)"><Ghe so={10} may /></g>
      <g transform="translate(890 1600) scale(0.78)"><Ghe so={11} /></g>
      {/* thùng máy ghi âm, cuộn băng dính */}
      <g transform="translate(330 1740)"><path d="M-130 -90 H130 L110 60 H-110Z" fill="#C89A5A" stroke={LINE} strokeWidth={7} /><path d="M-130 -90 L-160 -140 H-40 M130 -90 L160 -140 H50" fill="none" stroke="#A87A40" strokeWidth={14} />{[-80, -20, 44].map((x, i) => <MayGhi key={x} x={x} y={-96 - (i % 2) * 14} s={0.36} so={13 + i} r={x / 8} quang={0.4} />)}<circle cx={190} cy={30} r={42} fill="#D8D0B0" stroke={LINE} strokeWidth={7} /><circle cx={190} cy={30} r={20} fill="#6A6A70" stroke={LINE} strokeWidth={5} /></g>
      <Dem c="#5A628C" k={0.62} />
      <path d={`M560 0 Q${560 + l * 0.4} 200 ${560 + l} 330`} stroke={LINE} strokeWidth={7} fill="none" /><circle cx={560 + l} cy={360} r={34} fill="#FFF4C0" stroke={LINE} strokeWidth={5} /><Quang x={560 + l} y={360} r={760} c="#FFC860" /><Quang x={196} y={1470} r={170} c="#FF2A1A" k={0.8} />
      <Vien k={0.7} />
    </g>
  );
};

/** QUÁN BIA: hai người ngồi hai bên bàn (actor sit x 0.2 / 0.8 y 1640) */
export const Bia: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      <Troi a="#2A2C58" b="#D8785A" y={1200} /><rect y={300} width={W} height={900} fill="#5A3E4A" opacity={0.5} />
      {[[0, 260, 480], [240, 200, 600], [820, 280, 540]].map(([x, w, h], i) => <g key={x}><rect x={x} y={1150 - h} width={w} height={h} fill={["#4A3E5E", "#3E3656", "#4E4260"][i]} stroke={LINE} strokeWidth={5} />{[0, 1, 2, 3].map((k) => <rect key={k} x={x + 34 + (k % 2) * 96} y={1200 - h + Math.floor(k / 2) * 130} width={56} height={72} fill={(i + k) % 2 ? "#FFD070" : "#2A2848"} stroke={LINE} strokeWidth={4} />)}</g>)}
      <path d="M-20 520 H1100 L1060 690 H20Z" fill="#D8402E" stroke={LINE} strokeWidth={7} />{[60, 260, 460, 660, 860].map((x) => <path key={x} d={`M${x} 524 h100 l0 162 h-104Z`} fill="#F4EEDC" />)}
      <rect x={300} y={560} width={480} height={104} rx={10} fill="#1E5A3E" stroke={LINE} strokeWidth={7} /><Chu x={540} y={636} s={74} b={900} a="middle" c="#FFE48A" w={400}>BIA HƠI</Chu>
      <path d="M0 740 Q270 830 540 750 T1080 740" stroke={LINE} strokeWidth={5} fill="none" />{Array.from({ length: 9 }).map((_, i) => <g key={i}><circle cx={60 + i * 120} cy={776 + Math.sin(i * 1.1) * 26} r={15} fill={["#FFE08A", "#FF9A6A", "#9AE0B0"][i % 3]} stroke={LINE} strokeWidth={3} /><Quang x={60 + i * 120} y={776 + Math.sin(i * 1.1) * 26} r={100} k={0.6 + 0.3 * Math.sin(f / 9 + i)} /></g>)}
      <g transform="translate(540 1130)"><rect x={-90} y={-210} width={180} height={230} rx={30} fill="#C8CED4" stroke={LINE} strokeWidth={7} /><path d="M-90 -150 H90 M-90 -40 H90" stroke="#8A929C" strokeWidth={9} /><rect x={-14} y={-60} width={28} height={60} fill="#F2B43A" stroke={LINE} strokeWidth={5} /></g>
      <rect y={1140} width={W} height={780} fill="#7A6A6E" stroke={LINE} strokeWidth={6} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${1210 + i * 130} H1080`} stroke="#5E5056" strokeWidth={5} />)}
      {/* bàn nhựa, cốc bia, lạc, phong bì */}
      <path d="M330 1500 H750 L790 1580 H290Z" fill="#3E7AC0" stroke={LINE} strokeWidth={8} /><path d="M290 1580 H790 V1610 H290Z" fill="#2E5E9A" stroke={LINE} strokeWidth={7} /><path d="M340 1610 L320 1780 M740 1610 L760 1780" stroke="#2E5E9A" strokeWidth={24} />
      {[410, 670].map((x) => <g key={x} transform={`translate(${x} 1530)`}><path d="M-40 -130 H40 L34 10 H-34Z" fill="#F2B43A" stroke={LINE} strokeWidth={7} /><path d="M-44 -130 q10 -30 30 -18 q14 -20 32 0 q22 -8 26 18 v20 h-88Z" fill="#FFF8E8" stroke={LINE} strokeWidth={5} /><path d="M-16 -90 V-10 M10 -90 V-10" stroke="#FFE08A" strokeWidth={7} /></g>)}
      <ellipse cx={540} cy={1548} rx={70} ry={20} fill="#F4F0E6" stroke={LINE} strokeWidth={5} />{[510, 530, 552, 574].map((x, i) => <ellipse key={x} cx={x} cy={1540 - (i % 2) * 7} rx={13} ry={8} fill="#B8703E" stroke={LINE} strokeWidth={3} />)}
      {has("phongBi") && <g transform={`translate(${interpolate(f, [10, 70], [640, 500], clamp)} 1440) rotate(-6)`}><rect x={-90} y={-54} width={180} height={108} rx={6} fill="#F2E2B8" stroke={LINE} strokeWidth={7} /><path d="M-90 -54 L0 16 L90 -54" fill="none" stroke="#A88A4E" strokeWidth={6} /><rect x={-46} y={-60} width={92} height={26} fill="#5E9A7A" stroke={LINE} strokeWidth={4} /></g>}
      <Vien k={0.55} />
    </g>
  );
};

/** ĐỀN CHẦU MƯỜI, Đồng Mỏ (vẽ chung, giản dị): thềm đá, tam quan, cờ vàng, cây cổ thụ, núi đá */
export const DenChau: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), chieu = has("chieu");
  const mai = "#7E4636", vang = "#E8D49A";
  const Mai: React.FC<{ x: number; y: number; w: number; s?: number }> = ({ x, y, w, s = 1 }) => <g strokeLinejoin="round"><path d={`M${x - w / 2 - 60 * s} ${y} Q${x - w / 2 - 20 * s} ${y - 20 * s} ${x - w / 2 + 40 * s} ${y - 110 * s} H${x + w / 2 - 40 * s} Q${x + w / 2 + 20 * s} ${y - 20 * s} ${x + w / 2 + 60 * s} ${y} Q${x} ${y + 26 * s} ${x - w / 2 - 60 * s} ${y}Z`} fill={mai} stroke={LINE} strokeWidth={7} />{Array.from({ length: Math.floor(w / 44) }).map((_, i) => <path key={i} d={`M${x - w / 2 + 50 * s + i * 44} ${y - 104 * s} L${x - w / 2 + 6 * s + i * (w / Math.floor(w / 44)) * 1.04} ${y + 6 * s}`} stroke="#5A2E26" strokeWidth={5} />)}<path d={`M${x - w / 2 + 30 * s} ${y - 112 * s} H${x + w / 2 - 30 * s}`} stroke="#C8A868" strokeWidth={13} /></g>;
  return (
    <g>
      <Troi a={chieu ? "#8AA0C8" : "#9CC8DC"} b={chieu ? "#F6CE9C" : "#EEF2E4"} /><May0 x={200} y={260} c={chieu ? "#F8DCC8" : "#FFF"} /><NuiDa x={260} y={1100} w={760} h={780} i={9} c={["#A0AAB0", "#8692A0", "#6E9268"]} /><NuiDa x={880} y={1100} w={640} h={660} i={3} c={["#A0AAB0", "#8692A0", "#6E9268"]} />
      <path d="M0 1080 H1080 V1920 H0Z" fill="#C0A888" stroke={LINE} strokeWidth={6} />
      <rect x={210} y={760} width={660} height={400} fill={vang} stroke={LINE} strokeWidth={8} /><Mai x={540} y={770} w={700} /><rect x={350} y={600} width={380} height={80} fill={vang} stroke={LINE} strokeWidth={7} /><Mai x={540} y={606} w={410} s={0.8} />
      {[440].map((x) => <g key={x}><path d={`M${x} 1160 V900 Q${x + 100} 800 ${x + 200} 900 V1160Z`} fill="#5A2A1E" stroke={LINE} strokeWidth={8} /><Quang x={540} y={1030} r={190} k={0.8} /><path d="M500 1130 h80 v-44 h-80Z" fill="#8A3A24" stroke={LINE} strokeWidth={4} />{[520, 540, 560].map((a) => <path key={a} d={`M${a} 1086 v-44`} stroke="#F2B43A" strokeWidth={5} />)}</g>)}
      {[290, 720].map((x) => <g key={x}><rect x={x} y={890} width={90} height={190} fill="#7A4A32" stroke={LINE} strokeWidth={6} />{[22, 45, 68].map((d) => <path key={d} d={`M${x + d} 892 V1078`} stroke={vang} strokeWidth={6} />)}</g>)}
      <rect x={390} y={800} width={300} height={70} rx={6} fill="#8E2A1E" stroke={LINE} strokeWidth={6} /><Chu x={540} y={850} s={44} b={800} a="middle" c="#FFE48A" w={264}>ĐỀN CHẦU MƯỜI</Chu>
      {[0, 1, 2].map((i) => <rect key={i} x={250 - i * 50} y={1160 + i * 34} width={580 + i * 100} height={36} fill={["#B8B0A4", "#A8A094", "#989084"][i]} stroke={LINE} strokeWidth={5} />)}
      {[130, 950].map((x, k) => <g key={x}><path d={`M${x} 1240 V520`} stroke="#8A5A38" strokeWidth={13} /><path d={`M${x + 4} 530 Q${x + 70} ${520 + Math.sin(f / 10 + k) * 12} ${x + 118} ${560 + Math.sin(f / 9 + k) * 12} L${x + 88} 610 L${x + 118} 660 Q${x + 60} ${650 + Math.sin(f / 10 + k) * 10} ${x + 4} 680Z`} fill="#F0B92E" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><path d={`M${x + 14} 556 L${x + 70} 575 V636 L${x + 14} 654Z`} fill="#C8382A" /></g>)}
      <Cay x={60} y={1290} s={3.2} c="#4E7E48" />
      <g transform="translate(540 1400)"><path d="M-74 0 Q-84 -70 -54 -76 H54 Q84 -70 74 0 L46 30 H-46Z" fill="#8E8A84" stroke={LINE} strokeWidth={7} />{[-30, -10, 10, 30].map((x) => <path key={x} d={`M${x} -76 L${x * 1.3} -150`} stroke="#B8402E" strokeWidth={5} />)}<Khoi x={0} y={-150} h={420} w={14} o={0.55} /></g>
      <Bui n={14} /><Vien k={0.35} />
    </g>
  );
};

/** CHỢ: một bà khách cũ nghe điện thoại, hai người xì xào sau sạp */
export const Cho: React.FC = () => (
  <g>
    <Troi a="#A8C8D8" b="#EEE8D8" y={1200} />
    {[0, 1, 2].map((i) => <g key={i}><path d={`M${i * 380 - 60} 420 h360 l40 170 h-430Z`} fill={["#3E8AC0", "#E0A03E", "#4E9A6E"][i]} stroke={LINE} strokeWidth={7} /><path d={`M${i * 380 - 50} 590 V1200 M${i * 380 + 310} 590 V1200`} stroke="#6A5A4A" strokeWidth={14} /></g>)}
    <rect y={700} width={W} height={420} fill="#8A7A6A" opacity={0.6} />{[80, 300, 620, 840, 1000].map((x, i) => <path key={x} d={`M${x} 600 q-30 60 0 ${130 + (i % 2) * 30} q30 -70 0 ${-130 - (i % 2) * 30}Z`} fill={["#D8503E", "#C88A5A", "#D8503E", "#E8D8B0", "#C88A5A"][i]} stroke={LINE} strokeWidth={5} />)}
    <Ng who="k4" x={770} y={1330} size={620} p="apTuong" e="surprised" seed={2} them={{ ngoeo: 8 }} /><Ng who="k5" x={945} y={1340} size={600} p="point" e="surprised" flip seed={5} them={{ ngoeo: -8 }} />
    <rect y={1118} width={W} height={802} fill="#A89A86" stroke={LINE} strokeWidth={6} />
    <path d="M560 1220 H1100 V1500 H560Z" fill="#9A6A42" stroke={LINE} strokeWidth={8} /><path d="M540 1200 H1100 V1240 H540Z" fill="#C89A5A" stroke={LINE} strokeWidth={7} />{Array.from({ length: 8 }).map((_, i) => <g key={i}>{i % 3 === 0 ? <path d={`M${600 + i * 64} 1204 q-34 -20 -20 -60 q30 -40 50 0 q20 40 -14 60Z`} fill="#6AA04A" stroke={LINE} strokeWidth={5} /> : <circle cx={600 + i * 64} cy={1176} r={28} fill={i % 2 ? "#E8503E" : "#F2A03A"} stroke={LINE} strokeWidth={5} />}</g>)}
    <g transform="translate(980 1700)"><path d="M-110 0 L-90 90 H90 L110 0Z" fill="#B8844A" stroke={LINE} strokeWidth={7} />{[-60, -10, 44].map((x) => <circle key={x} cx={x} cy={-18} r={34} fill="#7AAE4E" stroke={LINE} strokeWidth={5} />)}</g>
    <Bui n={10} /><Vien k={0.4} />
  </g>
);
/** gối, kẹo gừng trên ghế: để dành cho ảnh cận */
export const GheGoi: React.FC = () => <g><Ghe so={17} /><GoiKeo /></g>;
