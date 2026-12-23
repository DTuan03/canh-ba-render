import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, CA_THUONG, Chau, Chep, BAC, Chu, clamp, DenLong, type Gio, Goi, H, KeoQuan, LN, MatLuoi, MAU, Ng, Nuoc, P, Quang, R, r01, Say, Suong, Thuyen, Tre, Troi, useHas, useUid, W } from "./CaChepChung";

/* NGOÀI TRỜI tập "Con cá chép thả ba lần": bến điện nhìn từ sân, bến nhìn từ mặt sông, khúc sông thắt có thuyền Tuấn, cổng điện, chợ cá, chuồng lợn, công trường. */
const VANG = "#E8B84A", DA1 = "#B9AFA0", DA2 = "#8E8478";
const gioOf = (has: (k: string) => boolean, md: Gio = "chieu"): Gio => (["ngay", "chieu", "ram", "dem", "suong", "rang"] as Gio[]).find((g) => has(g)) ?? md;
const toi = (g: Gio) => g === "ram" || g === "dem";

/** mái ngói cong */
const Mai: React.FC<{ x: number; y: number; w: number; h: number; c?: string }> = ({ x, y, w, h, c = "#A8472E" }) => (
  <g strokeLinejoin="round"><path d={`M${x - w / 2 - 50} ${y - 56} Q${x - w / 2 + 40} ${y - 6} ${x - w * 0.32} ${y - h} H${x + w * 0.32} Q${x + w / 2 - 40} ${y - 6} ${x + w / 2 + 50} ${y - 56} Q${x + w / 2} ${y + 14} ${x + w / 2 - 20} ${y + 22} H${x - w / 2 + 20} Q${x - w / 2} ${y + 14} ${x - w / 2 - 50} ${y - 56}Z`} fill={c} stroke={LN} strokeWidth={7} />{Array.from({ length: Math.floor(w / 44) }).map((_, i, a) => { const t = (i + 0.5) / a.length - 0.5; return <path key={i} d={`M${x + t * w * 0.64} ${y - h + 6} Q${x + t * w * 0.78} ${y - h * 0.3} ${x + t * w * 0.95} ${y + 14}`} stroke="#000" strokeOpacity={0.24} strokeWidth={7} fill="none" />; })}<path d={`M${x - w * 0.34} ${y - h - 16} H${x + w * 0.34} V${y - h + 8} H${x - w * 0.34}Z`} fill="#E8D8B0" stroke={LN} strokeWidth={6} /></g>
);
const Co: React.FC<{ x: number; y: number; h: number; c: string }> = ({ x, y, h, c }) => { const f = useCurrentFrame(), w = Math.sin(f / 9 + x) * 12; return <g><path d={`M${x} ${y} V${y - h}`} stroke={LN} strokeWidth={14} /><path d={`M${x} ${y} V${y - h}`} stroke="#C8A050" strokeWidth={8} /><path d={`M${x} ${y - h} Q${x + 50} ${y - h - 20 + w} ${x + 110} ${y - h + 26 + w} Q${x + 60} ${y - h + 36} ${x} ${y - h + 80}Z`} fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" /></g>; };
const Tru: React.FC<{ x: number; y: number; s?: number; dem?: boolean }> = ({ x, y, s = 1, dem }) => <g transform={`translate(${x} ${y}) scale(${s})`}><R x={-52} y={-220} w={104} h={230} f={dem ? "#6E6A7E" : "#CFC6B4"} k={8} /><R x={-68} y={-240} w={136} h={34} f={dem ? "#8A869A" : "#E4DCCA"} k={7} /><P d="M-40 -240 Q-70 -300 0 -350 Q70 -300 40 -240Z" f={dem ? "#8A869A" : "#E4DCCA"} w={7} /><P d="M0 -348 Q-22 -290 0 -242 Q22 -290 0 -348" s={dem ? "#4E4A5E" : "#A89C88"} w={5} /><P d="M-30 -190 H30 V-20 H-30Z" s={dem ? "#4E4A5E" : "#A89C88"} w={5} /></g>;

/** BẾN ĐIỆN THẦY CẢNH, đứng trên sân nhìn ra sông */
const Ben: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), dem = toi(g), f = useCurrentFrame(), bac = has("bac"), Y = bac ? 1430 : 1080;
  const da = dem ? ["#6A6880", "#4E4C64", "#5C5A72"] : [DA1, DA2, "#C8BEAE"];
  return (
    <g><Troi g={g} y={620} trang={g === "ram" ? [bac ? 540 : 760, bac ? 300 : 250, bac ? 104 : 84] : undefined} /><Tre g={g} y={626} h={bac ? 120 : 150} im={has("im")} /><Nuoc g={g} y={626} y1={Y + 80} trang={g === "ram" ? (bac ? 540 : 760) : undefined} im={has("im")} />
      {bac ? (
        <g>{[[Y, 150], [Y + 150, 170], [Y + 320, 220]].map(([y, h], i) => <g key={i}><P d={`M-120 ${y} H1200 V${y + h * 0.62} H-120Z`} f={da[2]} w={8} /><P d={`M-120 ${y + h * 0.62} H1200 V${y + h} H-120Z`} f={da[1]} w={8} />{[90, 380, 720, 1000].map((x) => <path key={x} d={`M${x + i * 40} ${y} l-16 ${h * 0.62} v${h * 0.38}`} stroke={LN} strokeOpacity={0.4} strokeWidth={6} />)}</g>)}
          <path d={`M-120 ${Y} ${Array.from({ length: 12 }).map((_, i) => `q55 ${-16 + Math.sin(f / 10 + i) * 8} 110 0`).join(" ")}`} stroke={MAU[g].song} strokeWidth={10} fill="none" opacity={0.7} />
          <Tru x={70} y={Y + 210} s={1.1} dem={dem} />{dem && <DenLong x={70} y={760} s={1} />}{dem && <path d="M-60 740 Q30 770 70 760" stroke={LN} strokeWidth={6} fill="none" />}</g>
      ) : (
        <g>{[0, 1, 2, 3, 4].map((i) => { const y = Y + i * 54, k = 150 - i * 34; return <g key={i}><P d={`M${k} ${y} H${1080 - k} L${1080 - k + 24} ${y + 34} H${k - 24}Z`} f={da[i % 2 ? 2 : 0]} w={6} /><P d={`M${k - 24} ${y + 34} H${1080 - k + 24} V${y + 56} H${k - 24}Z`} f={da[1]} w={6} /></g>; })}
          <P d={`M-120 ${Y - 40} H120 L20 ${Y + 270} H-120Z M1200 ${Y - 40} H960 L1060 ${Y + 270} H1200Z`} f={MAU[g].dat[0]} w={6} />
          <rect x={-120} y={Y + 264} width={W + 240} height={H} fill={dem ? "#5A5068" : "#C49A74"} /><path d={`M-120 ${Y + 266} H1200`} stroke={LN} strokeWidth={8} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${540 + (i - 6) * 110} ${Y + 268} L${540 + (i - 6) * 220} ${H + 20}`} stroke={LN} strokeOpacity={0.22} strokeWidth={5} />)}{[70, 170, 300, 460].map((k) => <path key={k} d={`M-120 ${Y + 266 + k} H1200`} stroke={LN} strokeOpacity={0.22} strokeWidth={5} />)}
          <Tru x={66} y={Y + 300} dem={dem} /><Tru x={1014} y={Y + 300} dem={dem} />
          {/* cờ, dây đèn */}
          <Co x={176} y={Y + 20} h={520} c="#F4F6FA" /><Co x={904} y={Y + 20} h={470} c="#5AA8D8" />
          {has("la") && Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M${r01(i, 8) * 1080} ${Y + 40 + r01(i, 9) * 760} q18 -20 38 -4 q-12 20 -38 4Z`} fill={["#D8A040", "#A8763A", "#C85A34"][i % 3]} stroke={LN} strokeWidth={3} />)}
          {has("chau") && <g><Chau x={250} y={Y + 330} s={0.62} ca={CA_THUONG} /><Chau x={840} y={Y + 330} s={0.62} ca={CA_THUONG.slice(1)} />{!has("it") && <g><Chau x={96} y={Y + 440} s={0.74} ca={CA_THUONG.slice(0, 3)} /><Chau x={990} y={Y + 440} s={0.74} ca={CA_THUONG} /></g>}</g>}
          {has("up") && <g>{[[190, 380, 0.6], [330, 360, 0.55]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${Y + y}) scale(${s})`}><P d="M-240 0 L-176 -140 Q0 -186 176 -140 L240 0 Q0 60 -240 0Z" f="#A9B5BE" w={9} /><P d="M-170 -120 L-206 -20" s="#E6ECF0" w={12} /></g>)}</g>}
          {has("khach") && <g>{([["k3", 230, 0], ["k1", 400, 24], ["k8", 560, 4], ["k6", 720, 26], ["k4", 870, 6]] as const).map(([w, x, d], i) => <Ng key={w} who={w} x={x} y={Y + 240 + d} size={430} p="kneel" back seed={i * 3} loc={dem ? "brightness(0.8)" : undefined} />)}{([["k5", 150, 0], ["k2", 960, 10]] as const).map(([w, x, d]) => <Ng key={w} who={w} x={x} y={Y + 350 + d} size={470} p="bow" flip={x > 500} />)}</g>}
          {dem && <g><path d={`M-20 420 Q270 560 540 470 T1100 420`} stroke={LN} strokeWidth={6} fill="none" />{[[110, 474], [330, 512], [750, 432], [970, 418]].map(([x, y]) => <DenLong key={x} x={x} y={y} s={0.9} tat={has("vang")} />)}{has("quan") && <KeoQuan x={540} y={478} s={0.95} />}</g>}
        </g>
      )}
      {(g === "chieu" || g === "rang") && <Bui n={16} />}{(g === "rang" || g === "suong") && <Suong y={680} n={4} o={0.3} />}
    </g>
  );
};

/** BẾN nhìn từ mặt sông: điện trên cao, bậc đá xuống nước */
const BenXa: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), dem = toi(g), f = useCurrentFrame(), Y = 1330;
  return (
    <g><Troi g={g} y={800} trang={g === "ram" ? [830, 230, 88] : undefined} /><Tre g={g} y={820} h={330} />
      <P d={`M-120 820 Q540 760 1200 820 V${Y + 30} H-120Z`} f={MAU[g].dat[0]} w={7} />{Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${r01(i, 1) * 1080} ${900 + r01(i, 2) * 400} q-8 -34 -18 -46 m18 46 q4 -34 2 -54 m-2 54 q14 -28 22 -40`} stroke={MAU[g].co[i % 3]} strokeWidth={7} fill="none" />)}
      {/* điện */}
      <R x={250} y={620} w={580} h={260} f={dem ? "#A8865E" : "#F2DCA8"} k={8} />{[290, 480, 670].map((x, i) => <g key={x}><R x={x} y={690} w={120} h={190} f={dem ? "#FFB850" : i === 1 ? "#5A1A14" : "#8E3A24"} k={7} /><path d={`M${x + 60} 690 V880`} stroke={LN} strokeWidth={5} /></g>)}{dem && <Quang x={540} y={780} r={480} k={1.1} />}<Mai x={540} y={620} w={760} h={190} c={dem ? "#8A3A34" : "#B8482E"} /><R x={410} y={632} w={260} h={50} f="#8E211A" s={VANG} k={7} /><Chu x={540} y={671} s={36} b={900} c="#F6D060" a="middle">THOẢI PHỦ</Chu>
      <Co x={170} y={900} h={420} c="#F4F6FA" /><Co x={900} y={900} h={380} c="#5AA8D8" />
      {/* bậc đá */}
      {Array.from({ length: 9 }).map((_, i) => { const y = 880 + i * 52, k = 330 - i * 26; return <g key={i}><P d={`M${k} ${y} H${1080 - k} L${1090 - k} ${y + 26} H${k - 10}Z`} f={dem ? "#7E7A92" : "#D8CEBC"} w={5} /><P d={`M${k - 10} ${y + 26} H${1090 - k} V${y + 54} H${k - 10}Z`} f={dem ? "#56536C" : "#A09684"} w={5} /></g>; })}
      <Chau x={150} y={1130} s={0.5} ca={CA_THUONG} /><Chau x={90} y={1250} s={0.6} ca={CA_THUONG} /><Chau x={930} y={1130} s={0.5} ca={CA_THUONG} /><Chau x={990} y={1250} s={0.6} ca={CA_THUONG} />
      {/* biển giá */}
      <g transform="translate(884 990) rotate(3)"><P d="M-6 0 V130" w={16} /><R x={-120} y={-112} w={240} h={124} f="#FFF8E4" k={8} r={8} /><Chu x={0} y={-62} s={36} b={800} a="middle" w={206}>CÁ PHÓNG SINH</Chu><Chu x={0} y={-10} s={50} b={900} c="#C8281E" a="middle">3 TRIỆU</Chu></g>
      {has("khach") && ([["k3", 420, 1290], ["k1", 560, 1300], ["k4", 690, 1290], ["k8", 480, 1120], ["k6", 630, 1110]] as const).map(([w, x, y], i) => <Ng key={w} who={w} x={x} y={y} size={i < 3 ? 330 : 290} p={i < 3 ? "kneel" : "hold"} seed={i * 2} />)}
      {dem && [[300, 640], [780, 640]].map(([x, y]) => <DenLong key={x} x={x} y={y} s={0.75} />)}{dem && <KeoQuan x={540} y={700} s={0.6} />}
      <Nuoc g={g} y={Y} trang={g === "ram" ? 830 : undefined} />
      {/* bóng điện dưới nước */}
      <g opacity={0.32} style={{ mixBlendMode: dem ? "screen" : "multiply" }}>{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={260 + Math.sin(f / 10 + i) * 18 + i * 8} y={Y + 24 + i * 40} width={560 - i * 16} height={22} rx={11} fill={dem ? "#FFB050" : "#8E4A34"} />)}</g>
      <Say x={40} y={1960} g={g} s={1.1} seed={2} /><Say x={1050} y={1970} g={g} s={1.2} seed={5} /></g>
  );
};

/** lưới kéo từ tay xuống nước */
const LuoiKeo: React.FC<{ x: number; y: number }> = ({ x, y }) => { const id = useUid(), f = useCurrentFrame(), l = Math.sin(f / 9) * 14; const d = `M${x} ${y} Q${x + 150} ${y + 60} ${x + 330} ${y + 330 + l} L${x + 90} ${y + 372} Q${x + 20} ${y + 190} ${x - 26} ${y + 30}Z`; return <g><defs><clipPath id={id}><path d={d} /></clipPath></defs><path d={d} fill="#24405E" opacity={0.35} /><g clipPath={`url(#${id})`}><MatLuoi x={x - 60} y={y - 20} w={460} h={460} c="#E6F2EA" k={34} /><Chep x={x + 190} y={y + 270} s={0.2} r={64} mau={BAC} giay={1} /><Chep x={x + 116} y={y + 220} s={0.18} r={-110} mau={BAC} giay={1} /></g><path d={d} fill="none" stroke="#E6F2EA" strokeWidth={8} strokeLinejoin="round" />{[0.2, 0.45, 0.7, 0.92].map((t) => <circle key={t} cx={x + 330 * t} cy={y + 20 + 310 * t * t + l * t} r={13} fill="#F2643A" stroke={LN} strokeWidth={5} />)}</g>; };
/** KHÚC SÔNG THẮT ở cống Thắt, một cây số dưới bến; Tuấn và thuyền vẽ sẵn */
const Song: React.FC<{ variant?: string }> = ({ variant }) => {
  const id = useUid(), has = useHas(variant), g = gioOf(has, "dem"), dem = toi(g), f = useCurrentFrame(), im = has("lang"), gan = has("gan"), Y = 700, c = MAU[g];
  const S = 700, talk = has("noi");
  const bs = gan ? 1.62 : 0.98, by = gan ? 1530 : has("cheo") ? 1350 : 1400, bx = has("cheo") ? interpolate(f, [0, 200], [700, 400], clamp) : has("lung") ? 600 : 540;
  const nguoi = has("keo") ? <Ng who="tuanUot" x={-120} y={44} size={770} e={has("suong") ? "surprised" : "neutral"} p="hold" o={{ wet: false }} />
    : has("cheo") ? <Ng who="tuan" x={60} y={44} size={790} e="cry" p="hold" flip o={{ prop: "tap:caChepSao" }} />
    : has("an") ? <Ng who="tuan" x={0} y={56} size={S} e={has("khung") ? "surprised" : "happy"} p="ngoiOm" o={{ prop: "tap:caChepComCan" }} talk={talk} />
    : has("cam") ? <Ng who="tuan" x={0} y={56} size={S} e="surprised" p="ngoiOm" o={{ prop: "tap:caChepComCa" }} />
    : has("khoc") ? <Ng who="tuan" x={0} y={56} size={S} e="cry" p="ngoiOm" o={{ prop: "tap:caChepComCa", ngoeo: 9 }} />
    : has("nghe") ? <Ng who="tuan" x={0} y={56} size={S} e="surprised" p="sit" o={{ ngoeo: 12 }} />
    : has("lung") ? <Ng who="tuan" x={0} y={56} size={S} p="sit" back />
    : has("trong") ? null : <Ng who="tuan" x={0} y={56} size={S} e="sad" p="sit" />;
  return (
    <g><Troi g={g} y={Y} trang={g === "ram" ? [has("lung") ? 540 : 790, 260, 92] : undefined} />
      {/* bờ xa + cống */}
      <Tre g={g} y={Y + 4} h={170} im={im} /><Nuoc g={g} y={Y} trang={g === "ram" ? (has("lung") ? 540 : 790) : undefined} im={im} />
      {!gan && !has("ket") && <g>{[400, 610].map((x) => <g key={x}><R x={x} y={Y - 190} w={70} h={230} f={dem ? "#5A6078" : "#B4B0A8"} k={7} /><P d={`M${x + 14} ${Y - 170} V${Y + 30}`} s="#fff" w={5} o={0.2} /></g>)}<R x={370} y={Y - 236} w={340} h={56} f={dem ? "#6A708A" : "#C8C4BA"} k={7} /><Chu x={540} y={Y - 195} s={36} b={800} a="middle" c={dem ? "#D8E0F0" : LN}>CỐNG THẮT</Chu><P d={`M520 ${Y - 236} v-70 h40 v70`} w={7} f={dem ? "#4A5068" : "#8E8A82"} /></g>}
      {/* hai bờ thắt lại */}
      <P d={`M-140 ${Y - 30} H330 Q400 ${Y + 20} 330 ${Y + 90} Q150 ${Y + 190} ${gan ? 20 : 110} ${Y + 380} Q30 ${Y + 560} -140 ${Y + 640}Z`} f={c.dat[1]} w={7} /><P d={`M1220 ${Y - 30} H760 Q690 ${Y + 20} 760 ${Y + 90} Q940 ${Y + 190} ${gan ? 1060 : 980} ${Y + 380} Q1050 ${Y + 560} 1220 ${Y + 640}Z`} f={c.dat[1]} w={7} />
      {Array.from({ length: 26 }).map((_, i) => { const L = i % 2, t = r01(i, 3), y = Y + 10 + t * 420, x = L ? r01(i, 4) * (300 - t * 220) : 1080 - r01(i, 4) * (300 - t * 220), l = im ? 0 : Math.sin(f / 22 + i) * 8, k = 0.6 + t * 0.9; return <path key={i} d={`M${x} ${y} q${-10 * k + l} ${-50 * k} ${-26 * k + l} ${-80 * k} M${x} ${y} q${4 * k + l} ${-60 * k} ${4 * k + l} ${-104 * k} M${x} ${y} q${14 * k + l} ${-44 * k} ${32 * k + l} ${-70 * k}`} stroke={c.co[i % 3]} strokeWidth={9 * k} fill="none" strokeLinecap="round" />; })}
      {/* lưới giăng ngang */}
      {!gan && !has("trong") && <g><P d={`M150 ${Y + 130} V${Y + 380} M930 ${Y + 130} V${Y + 380}`} w={17} /><P d={`M150 ${Y + 130} V${Y + 380} M930 ${Y + 130} V${Y + 380}`} s="#A8843E" w={9} /><path d={`M150 ${Y + 170} Q540 ${Y + 330} 930 ${Y + 170} V${Y + 270} Q540 ${Y + 400} 150 ${Y + 270}Z`} fill="#0E1A34" opacity={0.25} /><defs><clipPath id={id}><path d={`M150 ${Y + 170} Q540 ${Y + 330} 930 ${Y + 170} V${Y + 270} Q540 ${Y + 400} 150 ${Y + 270}Z`} /></clipPath></defs><g clipPath={`url(#${id})`}><MatLuoi x={140} y={Y + 160} w={800} h={260} k={32} o={0.65} /></g><path d={`M150 ${Y + 170} Q540 ${Y + 330} 930 ${Y + 170}`} stroke="#E6F2EA" strokeWidth={6} fill="none" />{Array.from({ length: 9 }).map((_, i) => { const t = (i + 0.5) / 9; return <circle key={i} cx={150 + 780 * t} cy={Y + 170 + 320 * t * (1 - t) + (im ? 0 : Math.sin(f / 12 + i) * 4)} r={12} fill="#F2643A" stroke={LN} strokeWidth={5} />; })}</g>}
      {g === "suong" && <Suong y={Y - 30} n={5} o={0.4} />}
      {!has("trong") && <Thuyen x={bx} y={by} s={bs} lac={im ? 0.15 : 1}>
        <g>{/* đèn pin cắm ở mũi, xô */}<P d="M-352 -96 V-250" w={13} /><P d="M-352 -96 V-250" s="#A8843E" w={6} /><g transform="translate(-352 -250)"><Quang x={0} y={0} r={290} k={1.1} c="#FFC860" /><R x={-24} y={-44} w={48} h={60} f="#FFE9A0" k={6} r={6} /><P d="M-30 -44 H30 L16 -66 H-16Z" f="#4A525A" w={6} /></g><P d="M262 -30 L250 -150 H360 L344 -30Z" f="#3E8AA0" w={7} /><P d="M250 -150 Q305 -210 360 -150" w={6} /></g>
        {nguoi}{has("goi") && <Goi x={210} y={-70} s={0.42} r={-8} />}</Thuyen>}
      {has("keo") && <LuoiKeo x={bx - 86} y={by - 330} />}
      {has("vong") && [0, 1, 2, 3, 4].map((i) => { const u = ((f + i * 18) % 90) / 90; return <ellipse key={i} cx={540} cy={by + 60} rx={420 + u * 620} ry={60 + u * 190} fill="none" stroke="#FFF2C8" strokeWidth={11 - u * 7} opacity={(1 - u) * 0.75} />; })}
      {has("anhNuoc") && <Quang x={540} y={by + 20} r={900} k={0.55} c="#9CC8FF" />}
      {has("bo") && <g><P d={`M-140 1370 Q240 1310 560 1360 T1220 1330 V2000 H-140Z`} f={c.dat[0]} w={8} />{Array.from({ length: 24 }).map((_, i) => { const x = r01(i, 1) * 1080, y = 1400 + r01(i, 2) * 500; return <path key={i} d={`M${x} ${y} q-14 -50 -30 -70 m30 70 q4 -60 2 -90 m-2 90 q18 -44 34 -62`} stroke={c.co[i % 3]} strokeWidth={9} fill="none" strokeLinecap="round" />; })}</g>}
      {g === "suong" && <Suong y={1120} n={4} o={0.24} />}
      {!has("bo") && <g><Say x={gan ? 0 : 60} y={1980} g={g} s={gan ? 1.2 : 1.3} seed={1} im={im} /><Say x={gan ? 1090 : 1030} y={1990} g={g} s={1.3} seed={7} im={im} /></g>}
      {has("bo") && <Say x={1050} y={1470} g={g} s={0.8} seed={4} />}{g === "rang" && <Bui n={14} />}
      {has("ket") && <g><defs><linearGradient id={`${id}k`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E1638" stopOpacity="0" /><stop offset="0.3" stopColor="#1E1638" stopOpacity="0.78" /><stop offset="0.7" stopColor="#1E1638" stopOpacity="0.78" /><stop offset="1" stopColor="#1E1638" stopOpacity="0" /></linearGradient></defs><rect x={-120} y={420} width={1320} height={600} fill={`url(#${id}k)`} /></g>}
    </g>
  );
};

/** XE ĐẠP cũ màu xanh, giỏ trước; gốc = giữa chân, dài ~520 */
export const XeDap: React.FC<{ x: number; y: number; s?: number; lat?: boolean }> = ({ x, y, s = 1, lat }) => (
  <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round" fill="none"><ellipse cy={6} rx={270} ry={18} fill="#000" opacity={0.25} />{[-170, 170].map((k) => <g key={k} transform={`translate(${k} -96)`}><circle r={92} stroke={LN} strokeWidth={20} /><circle r={92} stroke="#5A5E66" strokeWidth={9} />{[0, 30, 60, 90, 120, 150].map((a) => <path key={a} d="M-84 0 H84" transform={`rotate(${a})`} stroke="#C8D0D6" strokeWidth={4} />)}<circle r={14} fill="#C8D0D6" stroke={LN} strokeWidth={6} /></g>)}
    {[[LN, 25], ["#3E8AB0", 14]].map(([c, w]) => <path key={c} d="M-170 -96 L-90 -260 L110 -280 L10 -100 L-90 -260 M10 -100 H-170 M170 -96 L110 -280 L100 -330" stroke={c as string} strokeWidth={w as number} />)}
    <path d="M100 -330 Q50 -352 40 -330 M100 -330 Q150 -356 168 -326" stroke={LN} strokeWidth={14} /><path d="M-140 -290 Q-90 -316 -40 -286 L-60 -268 H-124Z" fill="#6A3A2A" stroke={LN} strokeWidth={7} /><path d="M120 -300 L132 -200 H222 L238 -300Z" fill="#D8B070" stroke={LN} strokeWidth={7} /><path d="M126 -266 H232 M130 -232 H226 M160 -298 L164 -204 M196 -298 L192 -204" stroke="#8A6030" strokeWidth={5} /><circle cx={10} cy={-100} r={24} fill="#8A929A" stroke={LN} strokeWidth={7} /><path d="M-230 -204 H-110" stroke={LN} strokeWidth={12} /></g>
);
/** CỔNG ĐIỆN đêm rằm: người mua xe đếm tiền, xe đạp dựng */
const Cong: React.FC<{ variant?: string }> = () => (
  <g><Troi g="ram" y={1100} trang={[210, 250, 80]} /><Tre g="ram" y={1110} h={300} /><R x={-120} y={760} w={470} h={420} f="#8E7A6E" k={8} /><R x={730} y={760} w={480} h={420} f="#8E7A6E" k={8} />{[-60, 60, 180, 780, 900, 1020].map((x) => <R key={x} x={x + 20} y={830} w={70} h={220} f="#5E4E52" k={6} r={34} />)}
    <P d="M360 1200 V740 Q540 560 720 740 V1200Z" f="#FFC070" w={8} /><Quang x={540} y={960} r={560} k={1.1} /><P d="M430 1200 Q500 1090 500 980 H580 Q590 1090 650 1200Z" f="#C89A68" w={6} />{[[474, 960], [610, 960]].map(([x, y], i) => <Ng key={i} who={["k1", "k8"][i]} x={x} y={y + 130} size={280} back />)}
    {[330, 750].map((x) => <R key={x} x={x - 44} y={560} w={88} h={650} f="#B8543E" k={8} />)}<Mai x={540} y={560} w={640} h={150} c="#8A3A34" /><R x={330} y={590} w={420} h={92} f="#8E211A" s={VANG} k={9} r={8} /><Chu x={540} y={654} s={52} b={900} c="#F6D060" a="middle" w={370}>ĐIỆN THOẢI PHỦ</Chu><DenLong x={330} y={690} s={0.95} /><DenLong x={750} y={690} s={0.95} />
    <R x={-120} y={1180} w={1320} h={820} f="#6E5E66" k={8} /><P d="M400 1184 L120 2000 H960 L680 1184Z" f="#9A8478" w={6} />{Array.from({ length: 18 }).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={1230 + r01(i, 3) * 660} rx={12 + r01(i, 4) * 26} ry={8} fill="#4E4450" opacity={0.6} />)}
    <XeDap x={560} y={1640} s={0.98} /><Quang x={560} y={1400} r={600} k={0.35} /></g>
);

/** CHỢ CÁ ban ngày */
const Cho: React.FC = () => { const f = useCurrentFrame(); return (
  <g><Troi g="ngay" y={620} /><R x={-120} y={420} w={1320} h={620} f="#D8C49A" k={7} />{[60, 330, 610, 880].map((x, i) => <g key={x}><R x={x - 40} y={620} w={200} h={420} f={["#7E9AA8", "#A87E5A", "#8AA87A", "#B0785E"][i]} k={6} /><P d={`M${x - 80} 560 H${x + 200} L${x + 170} 660 H${x - 50}Z`} f={["#E05A3E", "#3E8AB0", "#F2B83A", "#4E9A5E"][i]} w={7} />{[0, 1, 2].map((k) => <P key={k} d={`M${x - 60 + k * 90} 564 l-4 92 h44 l6 -92Z`} f="#FFF6E4" s="none" />)}</g>)}
    {([["k5", 190, 1090], ["k2", 420, 1080], ["k6", 900, 1090]] as const).map(([w, x, y], i) => <Ng key={w} who={w} x={x} y={y} size={400} flip={i === 1} seed={i * 4} />)}
    <R x={-120} y={1040} w={1320} h={960} f="#A89C90" k={7} />{Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={r01(i, 5) * 1080} cy={1120 + r01(i, 6) * 740} rx={60 + r01(i, 7) * 90} ry={12} fill="#CFE6EE" opacity={0.55} />)}
    <P d="M480 1000 Q800 780 1120 1000Z" f="#3E8AB0" w={8} />{[560, 700, 860, 1000].map((x) => <P key={x} d={`M800 884 L${x} 998`} s="#2A6484" w={6} />)}<P d="M800 890 V1420" w={18} /><P d="M800 890 V1420" s="#C8D0D6" w={9} /><Ng who="hang" x={850} y={1500} size={760} e="happy" p="wave" flip />
    <P d="M560 1400 H1160 V1560 H560Z" f="#8A6038" w={8} /><Chau x={690} y={1440} s={0.66} ca={CA_THUONG} /><Chau x={980} y={1440} s={0.66} ca={CA_THUONG.slice(1)} /><Chau x={620} y={1720} s={0.8} ca={CA_THUONG} /><Chau x={980} y={1740} s={0.86} ca={[...CA_THUONG.slice(0, 2), [20, 60, 100, 0.6, "trang"]]} />
    <Chep x={820} y={1390 - Math.abs(Math.sin(f / 14)) * 90} s={0.24} r={-30} mau={BAC} giay={1} /><g transform="translate(430 660)"><P d="M0 -120 V0" w={7} /><circle r={64} fill="#FFF8E4" stroke={LN} strokeWidth={9} /><P d={`M0 0 L${Math.sin(f / 10) * 8 + 30} -34`} s="#C8281E" w={8} /><P d="M-60 110 Q0 150 60 110 M0 64 V96 M0 96 L-60 110 M0 96 L60 110" w={7} /></g></g>
); };

/** CHUỒNG LỢN nhà bà Nhâm. trong = chuồng rỗng */
const Lon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), b = Math.sin(f / 6) * 6; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={6} rx={250} ry={22} fill="#000" opacity={0.22} />{[-150, -90, 90, 150].map((k, i) => <P key={k} d={`M${k - 24} -70 L${k - 18 + (i % 2 ? b : -b)} 0 H${k + 20 + (i % 2 ? b : -b)} L${k + 26} -70Z`} f="#E8A49A" w={8} />)}<P d="M-240 -150 Q-250 -270 -60 -276 Q170 -280 236 -170 Q250 -60 120 -50 H-130 Q-230 -60 -240 -150Z" f="#F2B8AC" w={9} />{[-90, -40, 10, 60].map((k) => <P key={k} d={`M${k} -52 q10 26 20 0`} f="#E8948A" w={6} />)}<P d={`M-238 -190 q-44 -10 -34 -44 q24 -14 24 12 q-14 18 -36 ${6 + b}`} w={8} /><g transform={`translate(230 -170) rotate(${b * 0.6})`}><circle r={88} fill="#F2B8AC" stroke={LN} strokeWidth={9} /><P d="M-60 -60 Q-70 -130 -6 -104 L-10 -60Z M20 -74 Q50 -130 76 -84 L50 -50Z" f="#E8948A" w={8} /><ellipse cx={66} cy={16} rx={40} ry={34} fill="#E8948A" stroke={LN} strokeWidth={8} /><circle cx={56} cy={16} r={6} fill={LN} /><circle cx={80} cy={16} r={6} fill={LN} /><circle cx={22} cy={-22} r={8} fill={LN} /></g></g>; };
const Chuong: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), t = has("trong"), g: Gio = t ? "chieu" : "ngay", f = useCurrentFrame(), di = interpolate(f, [0, 150], [0, 120], clamp); return (
  <g><Troi g={g} y={760} /><Tre g={g} y={770} h={260} /><R x={-120} y={760} w={1320} h={1240} f={MAU[g].dat[0]} k={7} />
    <P d="M-60 560 L60 420 H760 L860 560Z" f="#A8583E" w={9} />{Array.from({ length: 14 }).map((_, i) => <P key={i} d={`M${76 + i * 50} 426 L${-30 + i * 64} 556`} s="#7A3A2A" w={6} />)}{[20, 400, 780].map((x) => <R key={x} x={x - 20} y={560} w={40} h={720} f="#8A6038" k={7} />)}
    <R x={0} y={580} w={800} h={440} f={t ? "#5E4A4A" : "#8A7462"} k={6} /><R x={0} y={1000} w={800} h={250} f="#C87E5E" k={8} />{[0, 1, 2, 3, 4].map((r) => Array.from({ length: 9 }).map((_, i) => <R key={`${r}-${i}`} x={i * 92 - (r % 2) * 40} y={1004 + r * 49} w={88} h={45} f={["#D08A66", "#C27A58", "#B87050"][(i + r) % 3]} k={4} />))}<R x={280} y={940} w={230} h={64} f="#8E8A88" k={7} /><P d="M290 944 H500 L486 966 H304Z" f={t ? "#5A5654" : "#B8A070"} w={5} />
    {t && <g><P d="M640 640 q30 120 -10 220 q40 30 10 60" s="#C8A468" w={12} /><P d="M120 1000 l60 -90 M700 700 l-46 70" s="#8A6E5E" w={5} /></g>}{Array.from({ length: 26 }).map((_, i) => <P key={i} d={`M${r01(i, 1) * 1040} ${1300 + r01(i, 2) * 520} l${40 + r01(i, 3) * 40} ${-14 + r01(i, 4) * 28}`} s="#E8C860" w={7} />)}
    {!t && <g transform={`translate(${di} 0)`}><P d={`M620 1430 Q720 1500 800 1370`} s="#E8D48A" w={11} /><Lon x={390} y={1660} s={1.08} /><Ng who="lai" x={830} y={1700} size={780} e="neutral" p="hold" /></g>}{t && <Bui n={14} />}</g>
); };

/** CÔNG TRƯỜNG: tường gạch dở, giàn giáo, đống cát */
const CongTruong: React.FC = () => (
  <g><Troi g="ngay" y={900} /><Tre g="ngay" y={906} h={160} /><R x={-120} y={900} w={1320} h={1100} f="#D8B482" k={7} /><R x={240} y={420} w={900} h={900} f="#C87E5E" k={8} />{Array.from({ length: 18 }).map((_, r) => Array.from({ length: 10 }).map((_, i) => <R key={`${r}-${i}`} x={244 + i * 92 - (r % 2 ? 0 : 0)} y={424 + r * 50} w={88} h={46} f={["#D08A66", "#C27A58", "#B87050"][(i * 2 + r) % 3]} k={3} />))}<R x={430} y={640} w={210} h={300} f="#8AB8D0" k={9} /><R x={790} y={640} w={210} h={300} f="#8AB8D0" k={9} />
    {[210, 560, 910].map((x) => <g key={x}><P d={`M${x} 1420 V300`} w={22} /><P d={`M${x} 1420 V300`} s="#D8B060" w={12} /></g>)}{[560, 1000].map((y) => <g key={y}><R x={150} y={y} w={1000} h={30} f="#B88A4A" k={7} /></g>)}<P d="M210 1000 L560 590 M560 1000 L910 590" s="#D8B060" w={11} /><Ng who="tho1" x={740} y={560} size={350} p="carve" /><Ng who="k7" x={400} y={1000} size={360} p="point" flip o={{ headwear: "muBaoHo", hatColor: "#4E9AD8" }} />
    <P d="M700 1560 Q860 1240 1000 1300 Q1140 1360 1220 1560Z" f="#E8C480" w={8} /><P d="M960 1330 l70 -190" w={18} /><P d="M960 1330 l70 -190" s="#A8743E" w={9} />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((i) => <R key={`${r}${i}`} x={20 + i * 84} y={1500 - r * 46} w={80} h={42} f={["#D08A66", "#B87050"][(r + i) % 2]} k={5} />))}<Bui n={18} /></g>
);

export const NGOAI_BG: Record<string, BgTap> = {
  caChepBen: { label: "Bến điện ven sông, đứng trên sân nhìn ra sông: bậc đá xuống nước, trụ sen, chậu nhôm (đứng y≈1720 size 820; ngồi bậc y≈1560)", outdoor: true, variants: { chieu: "chiều cam", ngay: "ban ngày", ram: "đêm rằm, đèn lồng", rang: "rạng sáng", chau: "dãy chậu cá", it: "chỉ hai chậu", khach: "khách quỳ dọc bến", quan: "đèn kéo quân", vang: "đèn lồng đã tắt", la: "lá rụng đầy sân", up: "chậu úp bỏ không", bac: "sát mép nước, bậc đá cuối (quỳ y≈1700)", im: "mặt nước phẳng lặng" }, render: (v) => <Ben variant={v} /> },
  caChepBenXa: { label: "Bến điện nhìn từ mặt sông: điện mái cong trên cao, chín bậc đá xuống nước, biển CÁ PHÓNG SINH 3 TRIỆU (cảnh toàn, không cần người)", outdoor: true, variants: { chieu: "chiều cam", ngay: "ban ngày", ram: "đêm rằm đèn lồng", khach: "khách trên bậc" }, render: (v) => <BenXa variant={v} /> },
  caChepSong: { label: "Khúc sông thắt ở cống, thuyền nan có Tuấn vẽ sẵn, lưới giăng ngang", outdoor: true, variants: { dem: "đêm tối", ram: "đêm rằm", suong: "mồng một mù sương", rang: "rạng sáng", gan: "cận người trên thuyền", keo: "đứng kéo lưới", an: "ngồi ăn cơm nắm", khung: "(với an) khựng lại", cam: "cầm nắm cơm có cá", khoc: "khóc, cầm nắm cơm", nghe: "nghiêng tai nghe", lung: "nhìn từ sau lưng", cheo: "đứng chống sào ngược lên", trong: "không thuyền", bo: "bờ cỏ ở tiền cảnh (đứng y≈1720 size 840)", lang: "nước phẳng, gió tắt", vong: "vòng sóng lan từ thuyền", anhNuoc: "ánh xanh hắt từ nước", goi: "gói lá trên thuyền", noi: "đang nói", ket: "(với rang trong) dải tối sau chữ CANH BA" }, render: (v) => <Song variant={v} /> },
  caChepCong: { label: "Cổng điện đêm rằm, xe đạp xanh dựng giữa (đứng hai bên x≈0.2 và 0.86, y≈1720 size 820)", outdoor: true, render: () => <Cong /> },
  caChepCho: { label: "Chợ cá ban ngày, người bán cá bên phải (đứng x≈0.24 y≈1740 size 900)", outdoor: true, render: () => <Cho /> },
  caChepChuong: { label: "Chuồng lợn nhà quê: lái buôn dắt lợn nái đi · trong: chuồng rỗng buổi chiều (đứng x≈0.7 y≈1720 size 860)", outdoor: true, variants: { trong: "chuồng rỗng, chiều" }, render: (v) => <Chuong variant={v} /> },
  caChepCongTruong: { label: "Công trường: tường gạch dở, giàn giáo, cát (đứng x≈0.45 y≈1740 size 900)", outdoor: true, render: () => <CongTruong /> },
};
