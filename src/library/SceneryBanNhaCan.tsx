import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { AnhBa, BaNoi, BuiQuet, ChoiDot, clamp, DOAN, DoiGiay, ease, FF, GiayNha, Gio, LINE, Nguoi, nhatChoi, Quang, TUONG, XANH, XANH_D } from "./BanNhaDo";

/* Ảnh cận của tập "Mẹ bán nhà chữa bệnh cho con theo lời thầy" (bg "banNhaCan", variant = tên ảnh; 15/12/2026). */
const S = { stroke: LINE, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* bàn tay nắm (nhìn mu tay), cổ tay ở dưới, gốc = giữa nắm tay; mo = xòe đẩy, tro = ngón trỏ duỗi lên */
const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; ao: string; da?: string; kieu?: "nam" | "mo" | "but"; lat?: boolean; dai?: number }> = ({ x, y, r = 0, s = 1, ao, da = "#EBC8A8", kieu = "nam", lat, dai = 700 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`} {...S}>
    <path d={`M-62 130 H62 L96 ${130 + dai} H-96Z`} fill={ao} />
    <path d="M-70 122 H70 V158 H-70Z" fill={ao} />
    <path d="M-44 126 V40 H46 V126Z" fill={da} />
    {kieu === "mo" ? (
      <g fill={da}><path d="M-66 46 Q-74 -44 -50 -50 H54 Q74 -44 66 46 Q0 84 -66 46Z" />{[-45, -15, 15, 45].map((a, i) => <path key={a} d={`M${a - 14} -40 V${-128 - [4, 22, 18, -6][i]} q14 -22 28 0 V-40`} />)}<path d="M-60 30 Q-112 0 -112 -40 q14 -22 28 -2 Q-76 -14 -50 -12Z" /></g>
    ) : (
      <g fill={da}><path d="M-64 40 Q-76 -50 -40 -60 H46 Q72 -50 62 40 Q0 74 -64 40Z" />{[-42, -14, 14, 42].map((a) => <path key={a} d={`M${a - 14} 6 V-44 q14 -20 28 0 V6 q-14 16 -28 0`} />)}<path d="M-64 36 Q-84 10 -54 2 Q-10 -4 16 18 q10 20 -14 24 Q-30 40 -40 52Z" /></g>
    )}
    {kieu === "but" && <g><path d="M-30 8 L-96 -112 L-74 -124 L-6 -4Z" fill="#C8322A" /><path d="M-96 -112 L-100 -138 L-74 -124Z" fill="#8A1E1A" /></g>}
  </g>
);
const Nen: React.FC<{ c: string; c2: string; id: string }> = ({ c, c2, id }) => (<g><defs><radialGradient id={id} cx="50%" cy="42%" r="75%"><stop offset="0%" stopColor={c} /><stop offset="100%" stopColor={c2} /></radialGradient></defs><rect x={-100} y={-100} width={W + 200} height={H + 200} fill={`url(#${id})`} /></g>);
const Go: React.FC<{ y: number; c?: string }> = ({ y, c = "#B98A52" }) => (<g><rect x={-100} y={y} width={W + 200} height={H - y + 200} fill={c} /><path d={`M-100 ${y} H1180`} {...S} />{[90, 220, 370, 540].map((d, i) => <path key={d} d={`M-100 ${y + d} Q${300 + i * 90} ${y + d - 26} 1180 ${y + d + 8}`} stroke="#000" opacity={0.18} strokeWidth={4} fill="none" />)}</g>);

/* ---- mép cửa: bậu đá nằm ngang giữa khung, trong nhà (gạch bông) ở trên, ngõ ở dưới ---- */
const MepCua: React.FC<{ kieu: "ba" | "nhung" | "mot" }> = ({ kieu }) => {
  const f = useCurrentFrame();
  const n = nhatChoi(f);
  const MEP = 1090;
  // bà, chị Nhung: ba nhát tiến dần rồi dừng đúng mép; mot: chổi đứng yên, bụi tự đi một nhát
  const buoc = kieu === "mot" ? 1 : Math.min(1, (f + 10) / 108);
  const quet = kieu !== "mot" && f < 4 + 42 * 2.36;
  const g = quet ? n.goc : 0;
  const y = interpolate(buoc, [0, 1], [760, MEP - 26]);
  const hat = kieu === "mot" ? ease(f, 8, 34) : buoc;
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={MEP + 100} fill="#EADFBE" />
      {[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2, 3, 4, 5].map((c) => { const yy = MEP - 190 * (r + 1), xx = -80 + c * 212 + (r % 2) * 0; return <g key={`${r}${c}`}><rect x={xx} y={yy} width={212} height={190} fill={(r + c) % 2 ? "#EFE5C8" : "#CFE0D6"} stroke="#B7A67E" strokeWidth={4} /><path d={`M${xx + 106} ${yy + 26} L${xx + 178} ${yy + 95} L${xx + 106} ${yy + 164} L${xx + 34} ${yy + 95}Z`} fill={(r + c) % 2 ? "#B65A3C" : "#3E8A8C"} opacity={0.8} /><circle cx={xx + 106} cy={yy + 95} r={20} fill="#F4E7C0" /></g>; }))}
      {/* cánh cửa xanh hai bên, bậu cửa */}
      <g {...S}><path d={`M-100 -100 H120 V${MEP} H-100Z`} fill={XANH} /><path d={`M-100 -100 H70 V${MEP - 60} H-100Z`} fill={XANH_D} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M-100 ${-60 + i * 88} H66`} stroke="#4FA3A6" strokeWidth={14} />)}<rect x={-100} y={MEP - 14} width={W + 200} height={96} fill="#BDB8B0" /><path d={`M-100 ${MEP + 14} H1180`} stroke="#DAD6CE" strokeWidth={8} /></g>
      <rect x={-100} y={MEP + 82} width={W + 200} height={1000} fill="#8F8A84" /><path d={`M-100 ${MEP + 84} H1180 M140 ${MEP + 84} L60 1960 M620 ${MEP + 84} l60 200 -40 160 80 400`} stroke="#6A6560" strokeWidth={6} fill="none" />
      {/* bụi bị dồn tới mép, hất xuống ngõ */}
      {Array.from({ length: 46 }).map((_, i) => {
        const bx = 330 + ((i * 71) % 470), y0 = 700 + ((i * 53) % 300);
        const toi = MEP + 10 + ((i * 29) % 46);
        const yy = kieu === "mot" ? interpolate(hat, [0, 1], [MEP - 60 + ((i * 17) % 40), MEP + 110 + ((i * 37) % 150)]) : Math.max(y0, Math.min(toi, y + 40 + ((i * 29) % 46)));
        return <ellipse key={i} cx={bx + (kieu === "mot" ? hat * 30 : 0)} cy={yy} rx={5 + (i % 5) * 2.4} ry={4 + (i % 4) * 2} fill={i % 3 ? "#8A7650" : "#5E4E38"} transform={`rotate(${i * 40} ${bx} ${yy})`} />;
      })}
      {kieu === "mot" && <g style={{ mixBlendMode: "screen" }} opacity={Math.sin(hat * Math.PI) * 0.9}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${340 + i * 90} ${MEP - 120} q${50} 90 ${30} ${200}`} stroke="#FFE7B0" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>}
      {kieu === "mot" ? (
        <g><ChoiDot x={880} y={360} r={4} s={2.2} lat /><Tay x={884} y={460} r={148} s={1.15} ao="#6E7A8E" dai={900} /></g>
      ) : (
        <g><ChoiDot x={470} y={y - 640} r={-9 - g * 13} s={2.2} cong={g * -24} lat={kieu === "nhung"} /><Tay x={476} y={y - 560} r={160} s={1.15} ao={kieu === "ba" ? "#7B4B2C" : "#6E7A8E"} da={kieu === "ba" ? "#E2BE9A" : undefined} dai={900} />{quet && <BuiQuet x={560} y={y + 10} s={3} c="#D8C090" />}</g>
      )}
      {kieu === "ba" ? <Gio c="#FFD08A" k={0.6} /> : <Gio c="#A9B2DA" k={0.75} />}
      <Quang id={`bnM${kieu}`} x={540} y={360} r={900} c="#FFC870" k={0.55} />
    </g>
  );
};

const ANH: Record<string, [string, React.FC]> = {
  khe: ["khe cửa: chổi đót dựng sau cánh cửa khẽ đưa, ngoài khe thầy áo lụa xách va li đi tới", () => {
    const f = useCurrentFrame();
    const s = interpolate(f, [0, 110], [0.72, 1], clamp);
    return (
      <g>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#231D26" />
        <clipPath id="bnKhe"><rect x={380} y={-100} width={360} height={2100} /></clipPath>
        <g clipPath="url(#bnKhe)">
          <rect x={380} y={-100} width={360} height={1500} fill="#F3DDA8" /><rect x={300} y={420} width={300} height={960} fill="#D9A096" /><rect x={600} y={240} width={240} height={1140} fill="#A7B0B4" /><rect x={420} y={640} width={110} height={170} fill="#8FB0BE" {...S} />
          <rect x={380} y={1380} width={360} height={700} fill="#A9A39A" />
          <g transform={`translate(560 1560) scale(${s}) translate(-560 -1560)`}><Nguoi l={{ ...DOAN, prop: "none" }} x={560} y={1600} size={940} e="happy" p="idle" /><g {...S}><rect x={630} y={1350} width={170} height={210} rx={14} fill="#7A3B22" /><path d="M690 1350 v-34 h50 v34" fill="none" strokeWidth={10} /><path d="M630 1420 H800 M630 1490 H800" /></g></g>
        </g>
        <g {...S} strokeWidth={7}>
          <path d="M-100 -100 H380 V2020 H-100Z" fill={XANH_D} /><path d="M-100 80 H300 V900 H-100Z M-100 1010 H300 V1840 H-100Z" fill="#17464C" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-100 ${130 + i * 88} H294 M-100 ${1060 + i * 88} H294`} stroke="#2E7278" strokeWidth={16} />)}
          <path d="M740 -100 H1180 V2020 H740Z" fill={XANH_D} /><path d="M820 80 H1180 V900 H820Z M820 1010 H1180 V1840 H820Z" fill="#17464C" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M826 ${130 + i * 88} H1180 M826 ${1060 + i * 88} H1180`} stroke="#2E7278" strokeWidth={16} />)}
        </g>
        <path d="M380 -100 V2020" stroke="#FFE7A8" strokeWidth={8} /><path d="M740 -100 V2020" stroke="#FFE7A8" strokeWidth={5} opacity={0.6} />
        <g transform={`rotate(${Math.sin(f / 15) * 4.5} 250 1800)`} style={{ filter: "brightness(0.86)" }}><ChoiDot x={236} y={720} s={3.5} r={-3} /></g>
        <path d="M380 0 H740 L1080 1920 H180Z" fill="#FFE9B0" opacity={0.13} />
      </g>
    );
  }],
  cuaSo: ["cửa sổ tầng hai sáng đèn, bóng bà cụ lưng còng đưa chổi sau rèm hoa", () => {
    const f = useCurrentFrame();
    const di = interpolate(f, [0, 150], [60, -40], clamp);
    return (
      <g>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill={TUONG} /><path d="M60 -100 q30 400 -10 800 M1010 -100 q-40 500 10 900" stroke="#B98F48" strokeWidth={22} opacity={0.3} fill="none" />
        <Gio c="#5E6EB0" />
        <rect x={170} y={330} width={740} height={900} fill="#8E8AA0" {...S} strokeWidth={7} />
        <clipPath id="bnCs"><rect x={206} y={366} width={668} height={828} /></clipPath>
        <g clipPath="url(#bnCs)">
          <rect x={206} y={366} width={668} height={828} fill="#F8CE84" />
          {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${216 + i * 54} 366 q${Math.sin(f / 24 + i) * 12 + 12} 400 -6 830`} stroke={i % 2 ? "#E8AE62" : "#FFE3AC"} strokeWidth={15} opacity={0.5} fill="none" />)}
          {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={236 + (i % 8) * 88 + (Math.floor(i / 8) % 2) * 40} cy={430 + Math.floor(i / 8) * 170} r={13} fill="#E08A72" opacity={0.6} />)}
          <g opacity={0.86}><g style={{ filter: "brightness(0.12)" }}><BaNoi x={660 + di} y={1262} s={2.55} bong trai quet /></g></g>
        </g>
        <g {...S} strokeWidth={6}>{[0, 1].map((k) => <g key={k} transform={k ? "translate(1080 0) scale(-1 1)" : undefined}><rect x={-60} y={330} width={220} height={900} fill="#1F4C74" />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M-50 ${384 + i * 58} H138`} stroke="#2E6C94" strokeWidth={20} />)}</g>)}</g>
        {/* lan can ban công phía trước */}
        <g fill="none"><path d="M-40 1340 H1120" stroke={LINE} strokeWidth={44} /><path d="M-40 1340 H1120" stroke="#1F5A7C" strokeWidth={30} />{Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${-20 + i * 140} 1360)`} stroke="#1F5A7C" strokeWidth={14}><path d="M0 0 V420" /><path d="M70 10 Q140 110 70 210 Q0 310 70 410 M70 10 Q0 110 70 210 Q140 310 70 410" strokeWidth={11} /></g>)}</g>
        <rect x={-100} y={1780} width={W + 200} height={240} fill="#6A6A88" {...S} />
        <Quang id="bnCsq" x={540} y={780} r={820} c="#FFC46A" k={0.6} />
      </g>
    );
  }],
  mepBa: ["mép cửa, bà nội quét tới đúng mép thì dừng (hồi ức, nắng ấm)", () => <MepCua kieu="ba" />],
  mepNhung: ["mép cửa, chị Nhung quét tới mép thì dừng (tờ mờ sáng, chổi đã buộc lạt)", () => <MepCua kieu="nhung" />],
  mepMot: ["mép cửa, chổi đã dừng mà bụi tự đi thêm một nhát", () => <MepCua kieu="mot" />],
  anhTho: ["ảnh bà nội trên ban thờ, bát hương, khói", () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Nen c="#F3DFA8" c2="#A87C46" id="bnAt" />
        <rect x={-100} y={1250} width={W + 200} height={60} fill="#7A3B22" {...S} /><path d="M-100 1310 H1180 V1440 H-100Z" fill="#B8322C" {...S} /><path d="M-100 1410 q45 34 90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0" stroke="#F3C24A" strokeWidth={9} fill="none" />
        <rect x={-100} y={1440} width={W + 200} height={700} fill="#5E3A22" />
        <AnhBa x={540} y={1246} s={5} />
        <g {...S}><path d="M150 1250 Q120 1120 230 1114 Q340 1120 310 1250Z" fill="#F4F6F8" /><path d="M166 1176 q60 26 130 0" stroke="#3E6AA8" strokeWidth={8} fill="none" /><ellipse cx={230} cy={1118} rx={72} ry={16} fill="#8A7A66" />{[-24, 0, 24].map((a) => <g key={a}><path d={`M${230 + a * 0.6} 1112 L${230 + a * 1.6} 900`} stroke="#B8322C" strokeWidth={8} /><circle cx={230 + a * 1.6} cy={896} r={9} fill="#FF7A3A" strokeWidth={2} /></g>)}</g>
        {[0, 1, 2].map((i) => <path key={i} d={`M${196 + i * 36} 880 q${Math.sin(f / 17 + i) * 44} -120 0 -240 q${-Math.sin(f / 19 + i) * 50} -130 10 -300`} stroke="#FFF" strokeWidth={14} opacity={0.26} fill="none" strokeLinecap="round" />)}
        <g {...S}><path d="M850 1250 L868 1130 H932 L950 1250Z" fill="#3E7AA8" />{[[-40, 1010, "#F6C23A"], [44, 1000, "#F6C23A"], [0, 950, "#F08A3A"]].map(([a, y, c], i) => <g key={i} transform={`translate(${900 + (a as number)} ${y})`}><path d={`M0 40 L${-(a as number)} ${1130 - (y as number)}`} stroke="#4E8A4A" strokeWidth={9} />{Array.from({ length: 9 }).map((_, k) => <ellipse key={k} cy={-27} rx={13} ry={26} fill={c as string} strokeWidth={2.5} transform={`rotate(${k * 40})`} />)}<circle r={14} fill="#A8622A" strokeWidth={2.5} /></g>)}</g>
        <Quang id="bnAtq" x={540} y={820} r={760} k={0.5} />
      </g>
    );
  }],
  giayKham: ["giấy hẹn mổ tim 120 triệu, ảnh anh Toản ở công trình xa", () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Go y={-100} c="#A87848" />
        <g transform="translate(430 800) rotate(-5)" {...S}>
          <rect x={-330} y={-460} width={660} height={860} fill="#FFF" /><g fontFamily={FF} stroke="none" textAnchor="middle" fill="#26202C"><text y={-386} fontSize={36} fontWeight={800} fill="#2C6FA8">BỆNH VIỆN TIM</text><text y={-306} fontSize={54} fontWeight={900}>GIẤY HẸN MỔ</text><text y={-222} fontSize={34} fontWeight={700}>Cháu Bin · 7 tuổi</text></g>
          <path d="M0 60 Q-150 -40 -120 -120 Q-80 -190 0 -120 Q80 -190 120 -120 Q150 -40 0 60Z" fill="#F0868A" /><path d="M-230 -40 H-70 l26 -60 40 120 34 -86 22 26 H230" fill="none" stroke="#C0201C" strokeWidth={9} />
          <rect x={-250} y={116} width={500} height={120} rx={14} fill="#FFE38A" /><text y={196} textAnchor="middle" fontSize={58} fontWeight={900} fontFamily={FF} fill="#B3202C" stroke="none">120.000.000 đ</text><path d="M-250 290 H250 M-250 334 H120" stroke="#A49C90" strokeWidth={9} />
        </g>
        <g transform="translate(770 1420) rotate(9)" {...S}>
          <rect x={-240} y={-230} width={480} height={480} fill="#FFF" /><clipPath id="bnAc"><rect x={-212} y={-202} width={424} height={360} /></clipPath>
          <g clipPath="url(#bnAc)"><rect x={-212} y={-202} width={424} height={360} fill="#F3C98A" /><path d="M-212 60 L-60 20 L60 70 L212 30 V160 H-212Z" fill="#B98A5A" /><path d="M110 60 V-160 M40 -150 H200 M110 -190 L190 -150 M110 -190 L50 -150 M60 -150 V-60" stroke="#C8322A" strokeWidth={12} fill="none" />
            <g transform="translate(-60 240)"><Nguoi l={{ hair: "short", hairColor: "#1F1A24", shirt: "#4E7A58", pants: "#4A4A42", skin: "#B98A62", stubble: "#3A302A", headwear: "muBaoHo", hatColor: "#F2B51E" }} x={0} y={160} size={500} e="happy" /></g></g>
          <text y={218} textAnchor="middle" fontSize={38} fontWeight={800} fontFamily={FF} fill="#26202C" stroke="none">Bố Toản, Lai Châu</text>
        </g>
        <path d="M-100 -100 H300 L-100 700Z" fill="#FFF3C8" opacity={0.2 + Math.sin(f / 30) * 0.03} />
      </g>
    );
  }],
  traNuoc: ["thầy rót nước mời, tay kia đẩy phong bì tiền trả lại", () => {
    const f = useCurrentFrame();
    const d = ease(f, 70, 130) * 190;
    return (
      <g>
        <Nen c="#F1ECDD" c2="#B9AE96" id="bnTr1" /><Go y={1010} c="#8A5A34" />
        <g {...S}><path d="M330 1230 H470 L448 1350 H352Z" fill="#F4EFE2" /><ellipse cx={400} cy={1232} rx={70} ry={16} fill="#C8A04A" /><ellipse cx={400} cy={1356} rx={110} ry={20} fill="#E8E0CC" /></g>
        {f < 78 && <path d="M424 972 Q404 1060 402 1226" stroke="#D8B45A" strokeWidth={15} fill="none" strokeLinecap="round" />}
        <g transform={`rotate(${f < 78 ? -16 : interpolate(f, [78, 96], [-16, 4], clamp)} 620 840)`}><g {...S}><path d="M470 900 Q440 690 620 680 Q800 690 770 900 Q620 950 470 900Z" fill="#8A4A34" /><path d="M478 830 Q410 830 372 900 L404 924 Q440 876 482 884Z" fill="#8A4A34" /><path d="M560 684 Q620 640 680 684Z" fill="#A25E44" /><circle cx={620} cy={646} r={18} fill="#A25E44" /><path d="M768 760 Q880 740 850 860 Q830 910 762 880" fill="none" strokeWidth={34} /><path d="M768 760 Q880 740 850 860 Q830 910 762 880" fill="none" stroke="#8A4A34" strokeWidth={24} /></g><Tay x={870} y={800} r={-128} s={1.15} ao="#F6F2E6" da="#E8C6A2" dai={600} /></g>
        {[0, 1, 2].map((i) => <path key={i} d={`M${370 + i * 30} 1210 q${Math.sin(f / 14 + i) * 26} -60 0 -130`} stroke="#FFF" strokeWidth={10} opacity={0.5} fill="none" strokeLinecap="round" />)}
        <g transform={`translate(${330 - d * 0.6} ${1600 + d * 0.5})`}><g {...S}><rect x={-190} y={-110} width={380} height={220} rx={6} fill="#FFF" /><path d="M-190 -110 L0 30 L190 -110" fill="none" /><rect x={-150} y={-150} width={300} height={60} fill="#7FB58A" /><text y={84} textAnchor="middle" fontSize={44} fontWeight={800} fontFamily={FF} fill="#C0201C" stroke="none">LỄ THẦY</text></g></g>
        <Tay x={690 - d * 0.6} y={1600 + d * 0.5} r={-76} s={1.25} ao="#F6F2E6" da="#E8C6A2" kieu="mo" lat dai={600} />
      </g>
    );
  }],
  lich: ["lịch treo tường, tay thầy khoanh đỏ một ngày", () => {
    const f = useCurrentFrame();
    const p = ease(f, 8, 58), a = -Math.PI / 2 + p * Math.PI * 2.15, cx = 624, cy = 1052;
    return (
      <g>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#F1E4C2" /><path d="M-100 1500 H1180 V2100 H-100Z" fill="#8CC0B8" /><path d="M-100 1500 H1180" stroke={XANH_D} strokeWidth={12} />
        <path d="M900 -100 q-60 220 20 400 q-30 100 10 200" stroke="#C9B078" strokeWidth={8} fill="none" opacity={0.7} />
        <g {...S}><circle cx={540} cy={290} r={13} fill="#5A5A64" /><path d="M540 300 L420 400 M540 300 L660 400" /><rect x={170} y={400} width={740} height={980} fill="#FFF" /><rect x={170} y={400} width={740} height={250} fill="#2E8086" /><path d="M170 640 q120 -130 240 -60 q130 -140 260 -30 q110 -80 240 10 V650 H170Z" fill="#5FA58A" /><circle cx={770} cy={490} r={42} fill="#F6D36A" /><text x={540} y={740} textAnchor="middle" fontSize={62} fontWeight={900} fontFamily={FF} fill="#B3202C" stroke="none">THÁNG TÁM</text></g>
        {Array.from({ length: 31 }).map((_, i) => { const c = i % 7, r = Math.floor(i / 7); return <g key={i}><text x={240 + c * 96 + 4} y={836 + r * 112} textAnchor="middle" fontSize={50} fontWeight={800} fontFamily={FF} fill={c === 6 ? "#C0201C" : "#26202C"}>{i + 1}</text></g>; })}
        <path d={Array.from({ length: 60 }).map((_, i) => { const q = (i / 59) * p * Math.PI * 2.15 - Math.PI / 2; return `${i ? "L" : "M"}${cx + Math.cos(q) * (58 + i * 0.12)} ${cy - 18 + Math.sin(q) * (50 + i * 0.1)}`; }).join(" ")} stroke="#E0201C" strokeWidth={15} fill="none" strokeLinecap="round" />
        <Tay x={cx + Math.cos(a) * 58 + 108} y={cy - 18 + Math.sin(a) * 50 + 152} r={-14} s={1.2} ao="#F6F2E6" da="#E8C6A2" kieu="but" dai={800} />
        <path d="M-100 -100 H400 L1180 1400 V2000 H700Z" fill="#FFF" opacity={0.12} />
      </g>
    );
  }],
  toRoi: ["tờ BÁN NHÀ GẤP, giá bị gạch tụt dần từ 2,4 tỷ xuống 1,8 tỷ", () => {
    const f = useCurrentFrame();
    const g1 = ease(f, 88, 97), g2 = ease(f, 95, 104);
    return (
      <g>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill={TUONG} /><path d="M60 -100 q40 500 -20 900 q50 300 10 800" stroke="#B98F48" strokeWidth={26} opacity={0.35} fill="none" /><path d="M780 1480 q120 -60 180 40 q60 40 30 160 q-110 70 -240 10Z" fill="#C9B18A" stroke="#A88650" strokeWidth={5} />
        <g transform={`translate(540 860) rotate(${-3 + Math.sin(f / 22) * 0.8})`} {...S}>
          <rect x={-372} y={-502} width={760} height={1010} fill="#000" opacity={0.2} stroke="none" /><path d="M-380 -510 H380 V440 L330 500 H-380Z" fill="#FFF3A8" /><path d="M380 440 H330 V500Z" fill="#E3D27A" />
          <g fontFamily={FF} fontWeight={900} textAnchor="middle" stroke="none"><text y={-392} fontSize={98} fill="#C0201C">BÁN NHÀ</text><text y={-224} fontSize={118} fill="#C0201C">GẤP</text><text y={-140} fontSize={42} fill="#26202C">Nhà số 27, hai tầng, sổ đỏ</text>
            <text y={0} fontSize={96} fill="#26202C">2,4 TỶ</text>{g2 > 0 && <text y={170} fontSize={116} fill="#C0201C" opacity={g2}>1,8 TỶ</text>}<text y={390} fontSize={40} fill="#26202C">Gặp chị Nhung</text></g>
          {g1 > 0 && <path d={`M-210 -10 L${-210 + 420 * g1} ${-10 - 46 * g1}`} stroke="#E0201C" strokeWidth={17} />}
          {[[-330, -460], [330, -460]].map(([x, y]) => <path key={x} d={`M${x - 46} ${y - 12} l80 -34 18 36 -80 34Z`} fill="#E9E2C8" opacity={0.85} strokeWidth={3} />)}
        </g>
      </g>
    );
  }],
  ky: ["tiền mặt xếp chồng, tay chị Nhung run ký giấy bán nhà", () => {
    const f = useCurrentFrame();
    const r = Math.sin(f * 1.7) * 4, p = interpolate(f, [4, 60], [0, 1], clamp);
    return (
      <g>
        <Go y={-100} c="#9A6A40" />
        <g transform="translate(420 1180) rotate(-4)" {...S}><rect x={-340} y={-380} width={680} height={860} fill="#FBF6E6" /><g fontFamily={FF} stroke="none" textAnchor="middle" fill="#26202C"><text y={-290} fontSize={52} fontWeight={900}>GIẤY BÁN NHÀ</text><text y={-206} fontSize={36} fontWeight={700}>Nhà số 27</text><text y={-96} fontSize={58} fontWeight={900} fill="#B3202C">900 TRIỆU</text></g>{[0, 1, 2].map((i) => <path key={i} d={`M-270 ${-30 + i * 48} H${[260, 220, 250][i]}`} stroke="#A49C90" strokeWidth={9} />)}<path d="M-30 300 H280" stroke="#A49C90" strokeWidth={4} /></g>
        <path d={`M430 1456 q30 -70 60 -10 q20 46 50 -30 q18 40 60 4 q20 -30 50 2`} stroke="#2A4EA8" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={330} strokeDashoffset={330 * (1 - p)} />
        {/* chín cọc tiền */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const c = i % 3, rr = Math.floor(i / 3); return <g key={i} transform={`translate(${250 + c * 290 - rr * 16} ${640 - rr * 92})`} {...S}><path d="M-128 -36 H128 V44 H-128Z" fill="#5E9A8A" /><path d="M-128 -36 L-104 -70 H150 L128 -36Z" fill="#8CC8B4" /><path d="M128 -36 L150 -70 V8 L128 44Z" fill="#4A7F70" />{[0, 1, 2].map((k) => <path key={k} d={`M-128 ${-16 + k * 20} H128`} strokeWidth={2} />)}<rect x={-28} y={-38} width={56} height={84} fill="#F6E3B4" /><text y={18} textAnchor="middle" fontSize={26} fontWeight={900} fontFamily={FF} fill="#26202C" stroke="none">100</text></g>; })}
        <g transform={`translate(${r} ${r * 0.6})`}><Tay x={440 + p * 220 + 80} y={1456 + 130} r={-12} s={1.15} ao="#C9788A" kieu="but" dai={700} /></g>
        {[0, 1].map((i) => { const u = ((f + i * 40) % 80) / 80; return <path key={i} d={`M${250 + i * 60} ${1500 + i * 60 - (1 - u) * 900} q-16 30 0 40 q16 -10 0 -40Z`} fill="#9AD0F0" {...S} strokeWidth={3} opacity={u < 0.95 ? 0.9 : 0} />; })}
        <path d="M-100 -100 H1180 V200 L-100 700Z" fill="#000" opacity={0.14} />
      </g>
    );
  }],
  dep: ["giày dép hai vợ chồng xếp thẳng hàng giữa ngõ, mũi quay ra đường", () => {
    const f = useCurrentFrame();
    return (
      <g>
        <rect x={-100} y={-100} width={W + 200} height={700} fill={TUONG} />
        <g {...S}><rect x={210} y={-100} width={660} height={640} fill="#F6E3B4" /><rect x={250} y={-100} width={290} height={630} fill={XANH} /><rect x={540} y={-100} width={290} height={630} fill={XANH} />{[0, 1].map((k) => <g key={k}><rect x={290 + k * 290} y={-100} width={210} height={570} fill={XANH_D} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${298 + k * 290} ${0 + i * 70} H${492 + k * 290}`} stroke="#4FA3A6" strokeWidth={13} />)}</g>)}<rect x={180} y={530} width={720} height={64} fill="#B7B2AA" /></g>
        <rect x={-100} y={594} width={W + 200} height={1500} fill="#A09A92" /><path d="M-100 596 H1180" {...S} /><path d="M420 596 L240 1960 M660 596 L860 1960 M-100 1010 H1180 M-100 1480 H1180" stroke="#7A756E" strokeWidth={7} fill="none" />
        <DoiGiay k="da" x={250} y={850} s={1.45} /><DoiGiay k="caoGot" x={540} y={850} s={1.45} /><DoiGiay k="theThao" x={830} y={850} s={1.45} />
        <DoiGiay k="le" x={220} y={1230} s={1.85} /><DoiGiay k="boot" x={540} y={1240} s={1.85} /><DoiGiay k="sapo" x={860} y={1230} s={1.85} />
        <Gio c="#A4B0D8" k={0.7} /><Quang id="bnDq" x={900} y={1500} r={900} c="#FFD8A0" k={0.45} />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={((f * 1.1 + i * 500) % 1600) - 260} cy={700 + i * 380} rx={420} ry={60} fill="#FFF" opacity={0.1} />)}
      </g>
    );
  }],
  gay: ["hai tay thầy bẻ gãy đôi cán chổi đót", () => {
    const f = useCurrentFrame();
    const g = ease(f, 0, 7) * 34 + (f > 7 ? Math.sin(f / 3) * 1.4 * Math.exp(-f / 30) : 0);
    return (
      <g>
        <Nen c="#4A3A52" c2="#15101C" id="bnGy" />
        {[[130, 300, -8], [930, 260, 9], [120, 1560, 6], [960, 1500, -7], [540, 190, 3]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(2.2)`} opacity={0.5}><rect x={-26} y={-60} width={52} height={124} fill="#F6C93A" {...S} /><path d="M-12 -44 H12 M0 -44 V-20 M-14 -18 q14 -12 28 0 q-28 16 0 30 q-26 4 -10 26" stroke="#C0201C" strokeWidth={4.5} fill="none" /></g>)}
        <g transform={`translate(540 ${860 + g}) rotate(90)`}>
          <g transform={`rotate(${-g} 0 0)`}><ChoiDot x={0} y={-262} s={3.5} phan="can" /></g>
          <g transform={`rotate(${g} 0 0)`}><ChoiDot x={0} y={-262} s={3.5} phan="duoi" /></g>
        </g>
        {f > 3 && Array.from({ length: 22 }).map((_, i) => { const u = Math.min(1, (f - 3) / 36), a = (i / 22) * 6.28; return <path key={i} d="M-16 0 L16 4" transform={`translate(${540 + Math.cos(a) * u * (170 + (i % 5) * 56)} ${840 + Math.sin(a) * u * (150 + (i % 4) * 56) + u * u * 180}) rotate(${i * 50 + f * 8})`} stroke={i % 2 ? "#D9B56A" : "#8A6230"} strokeWidth={8} strokeLinecap="round" opacity={1 - u * 0.7} />; })}
        <Tay x={800} y={880 - g * 1.2} r={-16} s={1.7} ao="#7FA6D8" da="#E8C6A2" dai={700} />
        <Tay x={280} y={880 - g * 1.2} r={16} s={1.7} ao="#7FA6D8" da="#E8C6A2" lat dai={700} />
        <Quang id="bnGq" x={540} y={700} r={720} c="#FFC070" k={0.45} />
      </g>
    );
  }],
  cap: ["cặp da bị chổi quét ra giữa ngõ, bung khóa, giấy bay", () => {
    const f = useCurrentFrame();
    const toi = ease(f, 0, 62), bung = ease(f, 66, 84), n = nhatChoi(f);
    const x = interpolate(toi, [0, 1], [880, 520]), y = interpolate(toi, [0, 1], [760, 1120]);
    return (
      <g>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#8A857E" /><path d="M-100 560 H1180 M-100 1160 H1180 M380 -100 L120 2000 M760 -100 L980 2000" stroke="#6A655E" strokeWidth={7} fill="none" />
        <path d="M480 -100 H1180 V420 L480 520Z" fill="#B7B2AA" {...S} /><path d="M560 -100 H1180 V330 L560 420Z" fill="#E7C46A" />
        {bung > 0 && [["NHÀ SỐ 8", 250, 620, -26], ["NHÀ SỐ 15", 800, 640, 20], ["NHÀ SỐ 27", 520, 500, 4], ["NHÀ SỐ 3", 200, 1440, 16], ["NHÀ SỐ 41", 860, 1400, -14]].map(([t, a, b, r], i) => { const u = ease(f, 68 + i * 4, 112 + i * 7); return <GiayNha key={i} x={x + ((a as number) - x) * u} y={y - 60 + ((b as number) - y + 60) * u - Math.sin(u * Math.PI) * 220} r={(r as number) * u + (1 - u) * 160} s={0.5 + 0.28 * u} ten={t as string} gia="BÁN GẤP" ngay="49 NGÀY" o={Math.min(1, u * 5)} />; })}
        <g transform={`translate(${x} ${y}) rotate(${(1 - toi) * 24 - 6})`} {...S}>
          <ellipse cy={170} rx={300} ry={40} fill="#000" opacity={0.3} stroke="none" />
          {bung > 0.1 && <path d="M-240 -120 L-200 -250 H200 L240 -120Z" fill="#3A1C10" />}
          <path d="M-70 -124 V-180 Q0 -220 70 -180 V-124" fill="none" strokeWidth={22} transform={`translate(0 ${-bung * 60})`} /><path d="M-260 -120 H260 L276 160 H-276Z" fill="#6E3218" />
          <g transform={`translate(0 -120) scale(1 ${1 - bung * 1.7})`}><path d="M-262 0 H262 L240 150 Q0 196 -240 150Z" fill="#8A4424" /><rect x={-36} y={118} width={72} height={56} rx={8} fill="#E3B457" /></g>
        </g>
        {f < 66 && <g><ChoiDot x={x + 430} y={y - 560} r={24 - n.goc * 14} s={2.3} /><BuiQuet x={x + 250} y={y + 150} s={3} huong={-1} /></g>}
        <Gio c="#7C8AC4" k={0.7} /><Quang id="bnCq" x={540} y={980} r={860} c="#FFE08A" k={0.5} />
      </g>
    );
  }],
  namTo: ["năm tờ giấy bán nhà xếp cạnh nhau, tờ nào cũng 49 ngày", () => {
    const f = useCurrentFrame();
    const D: [string, string, number, number, number][] = [["NHÀ ÔNG TỰ", "600 TRIỆU", 205, 520, -4], ["NHÀ BÀ SỬU", "1,1 TỶ", 540, 500, 2], ["NHÀ CÔ LỤA", "750 TRIỆU", 875, 520, 4], ["NHÀ ANH KHÁNH", "820 TRIỆU", 300, 1000, 3], ["NHÀ CHỊ NHUNG", "900 TRIỆU", 735, 1000, -2]];
    return (
      <g>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#8A857E" /><path d="M-100 360 H1180 M-100 1260 H1180 M330 -100 L160 2000 M780 -100 L930 2000" stroke="#6A655E" strokeWidth={7} fill="none" />
        <Gio c="#5A68A6" k={0.7} /><Quang id="bnNq" x={540} y={760} r={980} c="#FFE7A0" k={0.95} />
        {D.map(([t, g, x, y, r], i) => { const u = ease(f, 4 + i * 11, 16 + i * 11); return <GiayNha key={t} ten={t} gia={g} ngay="49 NGÀY" x={x} y={y - (1 - u) * 160} r={r + (1 - u) * 14} s={i < 3 ? 1.02 : 1.2} o={u} />; })}
      </g>
    );
  }],
  choiLat: ["hai bàn tay Bin giơ cái chổi đót, chỗ gãy quấn lạt mới", () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Nen c="#FFF0C4" c2="#D9B46A" id="bnCl" /><path d="M-100 1500 H1180 V2100 H-100Z" fill="#8CC0B8" /><path d="M-100 1500 H1180" stroke={XANH_D} strokeWidth={10} />
        <path d="M700 -100 H1180 V700 L200 2000 H-100 V1500Z" fill="#FFF" opacity={0.3} />
        <g transform={`rotate(${Math.sin(f / 16) * 1.6} 540 900)`}>
          <ChoiDot x={560} y={330} r={5} s={4.1} lat />
          <Tay x={610} y={430} r={-104} s={1.25} ao="#E8703A" da="#F2D6BC" dai={800} />
          <Tay x={470} y={980} r={64} s={1.3} ao="#E8703A" da="#F2D6BC" dai={800} />
        </g>
        <Quang id="bnClq" x={540} y={620} r={460} c="#E8FFB0" k={0.55 + 0.1 * Math.sin(f / 12)} />
        {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={(i * 173 + Math.sin(f / 40 + i) * 40) % 1080} cy={(i * 271 + 1920 - f * 0.9) % 1920} r={3 + (i % 3) * 2} fill="#FFF" opacity={0.6} />)}
      </g>
    );
  }],
  cuocGoi: ["điện thoại chị Nhung: bốn mươi chín ngày gọi về, ngày nào cũng trả lời nhà mình vẫn bình thường", () => {
    const f = useCurrentFrame();
    const cuon = interpolate(f, [20, 190], [0, -560], clamp);
    return (
      <g>
        <Nen c="#4A4460" c2="#17141F" id="bnPh" />
        <Tay x={800} y={1560} r={-34} s={2.1} ao="#C9788A" dai={600} />
        <g {...S}><rect x={180} y={220} width={720} height={1330} rx={70} fill="#1A1820" /><rect x={210} y={256} width={660} height={1258} rx={48} fill="#F2F4F8" /></g>
        <clipPath id="bnMh"><rect x={210} y={436} width={660} height={1078} rx={46} /></clipPath>
        <rect x={212} y={258} width={656} height={180} rx={46} fill="#4E7A58" /><rect x={212} y={380} width={656} height={58} fill="#4E7A58" />
        <circle cx={300} cy={350} r={50} fill="#B98A62" stroke="#FFF" strokeWidth={6} /><path d="M256 342 Q256 296 300 296 Q344 296 344 342 Q300 318 256 342Z" fill="#1F1A24" />
        <g fontFamily={FF}><text x={376} y={342} fontSize={44} fontWeight={900} fill="#FFF">Anh Toản</text><text x={376} y={394} fontSize={32} fontWeight={600} fill="#D8ECD8">49 ngày, 49 cuộc gọi</text></g>
        <g clipPath="url(#bnMh)"><g transform={`translate(0 ${cuon})`} fontFamily={FF}>
          {Array.from({ length: 8 }).map((_, i) => <g key={i} transform={`translate(0 ${480 + i * 236})`}>
            <rect x={236} y={0} width={400} height={86} rx={30} fill="#FFF" stroke="#C9CED8" strokeWidth={3} /><text x={264} y={56} fontSize={34} fontWeight={700} fill="#26202C">Ngày {[1, 2, 9, 17, 25, 33, 41, 49][i]}: nhà sao?</text>
            <rect x={352} y={104} width={492} height={86} rx={30} fill="#CDE8C4" stroke="#9CC490" strokeWidth={3} /><text x={598} y={160} textAnchor="middle" fontSize={35} fontWeight={800} fill="#2A4A2A">Vẫn bình thường anh</text>
          </g>)}
        </g></g>
        <Quang id="bnPhq" x={540} y={880} r={900} c="#BFD8FF" k={0.4} />
      </g>
    );
  }],
};
export const BAN_NHA_CAN: Record<string, string> = Object.fromEntries(Object.entries(ANH).map(([k, v]) => [k, v[0]]));
export const BanNhaCan: React.FC<{ item?: string }> = ({ item }) => {
  const C = ANH[(item ?? "khe").split(/\s+/)[0]]?.[1];
  if (!C) throw new Error(`banNhaCan: không có ảnh "${item}"`);
  return <C />;
};
