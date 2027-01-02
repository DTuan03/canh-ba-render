import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { FONT } from "./Overlays";
import { AoGap, AoHau, AoTuGap, DO, DO_D, LA, LA_D, LN, OcSen, Quang, rnd, VANG, VANG_D, VANG_L } from "./HoangDoiDo";
import { Nguoi, useHas } from "./SceneryHoangDoi";

/* Tập "Vay trăm triệu hầu cho bằng bạn", phần 2: nhà chị Thoa (trong, bậc cửa, dãy nhà), cửa hàng áo, hiệu cầm đồ, chợ đầu mối, cổng trường. */

const Dong: React.FC<{ x: number; y: number; r?: number; gio?: number; phut?: number }> = ({ x, y, r = 60, gio = 1, phut = 10 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#F6F0E0" stroke="#7A4A2A" strokeWidth={r * 0.18} /><circle r={r * 1.09} fill="none" stroke={LN} strokeWidth={4} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${-r * 0.82} V${-r * (i % 3 ? 0.72 : 0.62)}`} stroke={LN} strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${i * 30})`} />)}
    <path d={`M0 ${r * 0.1} V${-r * 0.46}`} stroke={LN} strokeWidth={r * 0.13} strokeLinecap="round" transform={`rotate(${gio * 30 + phut / 2})`} /><path d={`M0 ${r * 0.12} V${-r * 0.7}`} stroke={LN} strokeWidth={r * 0.08} strokeLinecap="round" transform={`rotate(${phut * 6})`} /><circle r={r * 0.08} fill={DO} />
  </g>
);
const CayXanh: React.FC<{ x: number; y: number; s?: number; c?: string; d?: string }> = ({ x, y, s = 1, c = "#5E9A4A", d = "#3E6E34" }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-20 0 Q-8 -140 -24 -260 H22 Q12 -140 24 0Z" fill="#6A4A34" stroke={LN} strokeWidth={5} />{[[0, -360, 150], [-110, -300, 100], [112, -310, 108], [-50, -450, 104], [66, -440, 100]].map(([a, b, r], i) => <ellipse key={i} cx={a + Math.sin(f / 22 + i) * 5} cy={b} rx={r} ry={r * 0.82} fill={i % 2 ? c : d} stroke={LN} strokeWidth={5} />)}{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-130 + rnd(i) * 260} ${-460 + rnd(i, 2) * 190} q12 -12 24 0`} stroke="#A8D080" strokeWidth={5} fill="none" opacity={0.6} />)}</g>;
};
const XeMay: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean }> = ({ x, y, s = 1, c = "#A82A2A", flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-110, 110].map((a) => <g key={a}><circle cx={a} cy={-46} r={46} fill="#22222A" stroke={LN} strokeWidth={5} /><circle cx={a} cy={-46} r={24} fill="#B8BEC6" stroke={LN} strokeWidth={4} /></g>)}
    <path d="M-150 -96 Q-90 -150 -20 -120 L40 -120 Q60 -170 90 -210 L116 -204 L96 -110 Q50 -54 -30 -60 Q-70 -110 -150 -96Z" fill={c} stroke={LN} strokeWidth={6} strokeLinejoin="round" /><path d="M-120 -132 Q-60 -170 24 -138 L18 -120 Q-60 -136 -112 -114Z" fill="#2A2A32" stroke={LN} strokeWidth={5} /><path d="M84 -212 L70 -248 M110 -206 q24 -10 30 8" stroke={LN} strokeWidth={9} fill="none" /><circle cx={118} cy={-186} r={16} fill="#FFF0B0" stroke={LN} strokeWidth={4} />
  </g>
);

/* ================= NHÀ CHỊ THOA, TRONG ================= */
export const HoangDoiNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ngay = has("ngay"), pin = has("pin");
  return (
    <g>
      <defs><linearGradient id={`hdnha${ngay ? "n" : "d"}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={ngay ? "#A8C4AC" : "#6E8478"} /><stop offset="100%" stopColor={ngay ? "#D2DEC6" : "#8A988A"} /></linearGradient></defs>
      <rect width={W} height={1200} fill={`url(#hdnha${ngay ? "n" : "d"})`} />
      <path d="M0 930 H1080 V1200 H0Z" fill={ngay ? "#7FA08C" : "#56706A"} /><path d="M0 930 H1080" stroke="#3E5650" strokeWidth={7} />
      {/* mảng vôi bong, trần tôn, quạt trần */}
      {[[90, 300, 70], [560, 250, 50], [470, 860, 46], [1010, 420, 40]].map(([x, y, r], i) => <path key={i} d={`M${x - r} ${y} q${r * 0.4} -${r * 0.7} ${r} -${r * 0.4} q${r * 0.9} 0 ${r * 0.8} ${r * 0.6} q-${r * 0.5} ${r * 0.8} -${r * 1.2} ${r * 0.4} q-${r * 0.6} 0 -${r * 0.6} -${r * 0.6}Z`} fill="#B8A890" opacity={0.6} />)}
      <path d="M0 0 H1080 V120 L0 170Z" fill="#6A5448" />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i * 72} 0 V${166 - i * 3}`} stroke="#4A382E" strokeWidth={7} />)}<path d="M0 170 L1080 120" stroke="#3A2A22" strokeWidth={16} />
      {/* cửa sổ trái */}
      <g><rect x={60} y={300} width={260} height={320} fill={ngay ? "#CFE8F0" : "#16233E"} stroke="#5A3A26" strokeWidth={20} />{ngay ? <path d="M70 560 q60 -70 120 -20 q60 -50 120 10 V610 H70Z" fill="#7EAA62" /> : <g><circle cx={250} cy={370} r={26} fill="#F0ECD0" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={100 + i * 42} cy={346 + (i % 2) * 54} r={3} fill="#fff" />)}</g>}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${112 + i * 52} 310 V610`} stroke="#3A2A20" strokeWidth={8} />)}<path d={`M56 290 Q${90 + Math.sin(f / 24) * 10} 460 62 640 L110 630 Q${146 + Math.sin(f / 24) * 12} 450 120 290Z`} fill="#D88A6A" stroke={LN} strokeWidth={4} /></g>
      {/* bàn thờ gia tiên nhỏ trên cao, đồng hồ, lịch, bằng khen của Đức */}
      <g><rect x={386} y={430} width={210} height={18} fill="#7A3A22" stroke={LN} strokeWidth={5} /><path d="M400 448 l24 46 M582 448 l-24 46" stroke="#7A3A22" strokeWidth={12} /><rect x={452} y={330} width={74} height={98} fill="#E8DCC0" stroke="#4A2A1A" strokeWidth={9} /><circle cx={489} cy={368} r={16} fill="#C8A888" /><path d="M464 416 q25 -40 50 0Z" fill="#6A6A72" /><path d="M404 430 q-4 -34 20 -34 q24 0 20 34Z" fill="#E8EEF2" stroke={LN} strokeWidth={4} /><path d="M424 396 V346 M416 396 L412 352 M432 396 l6 -46" stroke="#A82A24" strokeWidth={4} /><circle cx={424} cy={344} r={4} fill="#FF6A20" /><path d="M546 430 V392 h34 V430Z" fill={DO} stroke={LN} strokeWidth={4} /></g>
      <Dong x={494} y={236} r={50} gio={has("g13") ? 13 : has("canhba") ? 0 : 10} phut={has("g13") ? 12 : has("canhba") ? 10 : 20} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${372 + i * 90} 560)`}><rect width={76} height={58} fill="#FFF6D8" stroke={VANG_D} strokeWidth={6} /><path d="M14 20 H62 M22 34 H54" stroke={DO} strokeWidth={5} /></g>)}
      {/* nền gạch hoa */}
      <rect y={1200} width={W} height={720} fill={ngay ? "#B88E70" : "#7E6656"} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${1216 + i * i * 20 + i * 26} H1080`} stroke="#5A4436" strokeWidth={4} opacity={0.7} />)}{[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${540 + i * 112} 1200 L${540 + i * 236} 1920`} stroke="#5A4436" strokeWidth={4} opacity={0.7} />)}
      {/* giường xếp gọn phía trái: chăn, gối */}
      {!has("theu") && <g><path d="M-20 1020 H340 V1210 H-20Z" fill="#7A4E34" stroke={LN} strokeWidth={6} /><path d="M-20 1000 H352 V1056 H-20Z" fill="#E6D4B4" stroke={LN} strokeWidth={6} /><path d="M-20 1002 Q30 900 150 930 Q190 960 180 1002Z" fill="#C86A72" stroke={LN} strokeWidth={5} /><path d="M10 960 q30 -20 60 0 q30 20 60 0" stroke="#F0B8B0" strokeWidth={6} fill="none" /><rect x={216} y={950} width={120} height={50} rx={22} fill="#F0ECE0" stroke={LN} strokeWidth={5} /></g>}
      {/* tủ gỗ hai cánh */}
      <g>
        <rect x={640} y={440} width={390} height={790} rx={8} fill="#7A4428" stroke={LN} strokeWidth={7} /><rect x={624} y={420} width={422} height={36} rx={6} fill="#8E5634" stroke={LN} strokeWidth={6} />
        {has("tuMo") ? (
          <g><rect x={662} y={476} width={346} height={640} fill="#2E1A12" /><path d="M662 530 H1008" stroke="#B8BCC4" strokeWidth={10} /><g transform="translate(836 1102)"><Quang x={0} y={-320} r={360} c="#9CF0B0" o={0.5} id="hdtm" /><AoHau v={4} s={0.8} moc lay={0.6} id="hdtma" /></g><path d="M640 450 L560 490 V1200 L640 1226Z" fill="#8E5634" stroke={LN} strokeWidth={6} /><path d="M1030 450 L1076 480 V1210 L1030 1226Z" fill="#8E5634" stroke={LN} strokeWidth={6} /></g>
        ) : (
          <g>{[660, 842].map((x) => <g key={x}><rect x={x} y={478} width={170} height={640} fill="#8E5634" stroke={LN} strokeWidth={5} /><rect x={x + 20} y={502} width={130} height={270} fill="none" stroke="#5E3420" strokeWidth={6} /><rect x={x + 20} y={800} width={130} height={290} fill="none" stroke="#5E3420" strokeWidth={6} /></g>)}</g>
        )}
        <rect x={660} y={1134} width={352} height={78} fill="#8E5634" stroke={LN} strokeWidth={5} /><circle cx={836} cy={1172} r={10} fill={VANG} />
        {has("khoa") && <g transform={`translate(836 820) rotate(${Math.sin(f / 5) * (f % 70 < 20 ? 5 : 0.6)})`}><path d="M-40 -18 q40 22 80 0" stroke="#9AA0A8" strokeWidth={10} fill="none" /><path d="M-22 -8 V-30 Q-22 -56 0 -56 Q22 -56 22 -30 V-8" stroke="#C8CED6" strokeWidth={11} fill="none" /><rect x={-38} y={-10} width={76} height={62} rx={8} fill={VANG} stroke={LN} strokeWidth={5} /><circle cy={16} r={9} fill={LN} /><path d="M0 18 V36" stroke={LN} strokeWidth={7} /></g>}
        <g transform="translate(700 420)"><path d="M-50 0 V-70 H80 V0Z" fill="#B89468" stroke={LN} strokeWidth={5} /><path d="M-50 -40 H80" stroke="#8A6A44" strokeWidth={8} /></g><g transform="translate(900 420)"><path d="M-60 0 Q-60 -54 0 -54 Q60 -54 60 0Z" fill="#C8B048" stroke={LN} strokeWidth={5} /><path d="M-72 0 H72" stroke={LN} strokeWidth={8} /></g>
      </g>
      {has("treo") && <g><Quang x={836} y={760} r={420} c="#FF6A50" o={0.35} id="hdtr" /><g transform="translate(836 1180)"><AoHau v={0} s={0.98} moc lay={0.8} id="hdtreo" /></g><g opacity={0.5} style={{ filter: "blur(8px)" }}>{[0, 1, 2, 3].map((i) => { const t = ((f + i * 40) % 160) / 160; return <ellipse key={i} cx={740 + i * 66} cy={1190 + t * 60} rx={70} ry={16} fill="#CFE6F0" opacity={Math.sin(t * 3.14) * 0.7} />; })}</g></g>}
      {has("theu") && (
        <g>
          {/* máy khâu đạp chân, áo xanh đang thêu phủ lên; bàn học bên kia */}
          <path d="M60 1180 L96 1420 M380 1180 L350 1420 M84 1360 H360" stroke="#2A2A30" strokeWidth={14} /><rect x={30} y={1150} width={390} height={34} fill="#9A6238" stroke={LN} strokeWidth={6} />
          <path d="M120 1150 V1100 H300 V1010 H120 V970 H340 Q356 970 356 990 V1150Z" fill="#26262E" stroke={LN} strokeWidth={5} /><path d="M150 990 H320" stroke={VANG} strokeWidth={5} /><circle cx={372} cy={1040} r={34} fill="#3A3A44" stroke={LN} strokeWidth={5} /><path d="M140 1010 V1140" stroke="#C8CED6" strokeWidth={7} />
          <path d="M34 1148 Q80 1120 180 1142 Q250 1150 262 1180 Q270 1300 214 1376 Q150 1340 96 1372 Q30 1300 34 1148Z" fill="#2E8E50" stroke={LN} strokeWidth={6} /><path d="M44 1330 Q96 1340 148 1316 Q200 1322 246 1300" stroke={VANG} strokeWidth={11} fill="none" /><circle cx={146} cy={1226} r={30} fill="none" stroke={VANG} strokeWidth={6} /><path d="M146 1196 v60 M116 1226 h60 M126 1206 l40 40 M166 1206 l-40 40" stroke={VANG} strokeWidth={4} />
          {["#E8463C", "#F0C850", "#3A78D0", "#F2F0E8"].map((c, i) => <g key={c} transform={`translate(${246 + i * 36} 1148)`}><rect x={-12} y={-34} width={24} height={34} fill={c} stroke={LN} strokeWidth={3} /></g>)}
          <rect x={690} y={1330} width={330} height={26} fill="#A87446" stroke={LN} strokeWidth={6} /><path d="M716 1356 V1500 M994 1356 V1500" stroke="#7A4E2C" strokeWidth={16} /><path d="M760 1330 l70 -16 l70 16Z" fill="#FBF6E8" stroke={LN} strokeWidth={4} /><path d="M930 1330 V1270 M930 1262 l-60 -40" stroke="#4A4A54" strokeWidth={9} /><path d="M894 1230 q-40 -36 -62 14 l50 20Z" fill="#D8453A" stroke={LN} strokeWidth={5} /><Quang x={830} y={1290} r={300} c="#FFE8A0" o={0.8} id="hdtheu" />
        </g>
      )}
      {has("tien") && (
        <g>
          <path d="M120 1560 H960 L1060 1800 H20Z" fill="#D8C088" stroke={LN} strokeWidth={6} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${160 + i * 63} 1562 L${68 + i * 79} 1798`} stroke={i % 3 ? "#B89A5E" : "#B8463A"} strokeWidth={5} />)}
          {[[300, 1700], [410, 1740], [640, 1710], [780, 1740], [720, 1660]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${k * 13 - 20})`}>{[0, 1, 2].map((i) => <rect key={i} x={-58} y={-26 - i * 9} width={116} height={44} rx={4} fill={k % 2 ? "#6AA0C8" : "#7ABF9A"} stroke={LN} strokeWidth={3} />)}<rect x={-12} y={-44} width={24} height={44} fill="#F4F0E0" stroke={LN} strokeWidth={3} /></g>)}
          <g transform="translate(540 1770) rotate(-4)"><rect x={-70} y={-50} width={140} height={80} fill="#FFFDF2" stroke={LN} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-54 ${-34 + i * 15} h${90 - i * 12}`} stroke="#4A5A8A" strokeWidth={4} />)}</g>
        </g>
      )}
      {/* đèn tuýp */}
      <rect x={200} y={196} width={230} height={18} rx={8} fill={ngay || pin ? "#C8CCC8" : "#F8FFF4"} stroke={LN} strokeWidth={4} />
      {!ngay && !pin && <Quang x={315} y={205} r={720} c="#E8FFE0" o={0.5} id="hdtuyp" />}
      {ngay && <path d="M70 620 L330 620 L760 1920 H180Z" fill="#FFF6D0" opacity={0.22} />}
      {!ngay && <rect width={W} height={H} fill="#0C1630" opacity={pin ? 0.62 : 0.2} />}
      {has("gap") && <g><ellipse cx={540} cy={1560} rx={470} ry={230} fill="#FFF2C0" opacity={0.28} style={{ filter: "blur(22px)" }} /><g transform="translate(540 1560)"><AoTuGap v={0} s={1.12} t0={has("xong") ? -400 : 160} nhip={36} tayAt={has("xong") ? -300 : 262} /></g></g>}
      {pin && !has("gap") && <g><path d="M430 1560 L760 560 Q880 660 930 900Z" fill="#FFF2C0" opacity={0.26} style={{ filter: "blur(10px)" }} /><Quang x={836} y={800} r={300} c="#FFF2C0" o={0.7} id="hdpin" /></g>}
    </g>
  );
};

/* ================= BẬC CỬA NHÀ CẤP BỐN ================= */
export const HoangDoiBac: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem"), nang = has("nang"), tiem = has("tiem");
  const k = dem ? "d" : nang ? "n" : "s";
  return (
    <g>
      <defs><linearGradient id={`hdbac${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={tiem ? "#8E6A86" : dem ? "#7E8C8E" : "#C8D0B4"} /><stop offset="100%" stopColor={tiem ? "#6E4E68" : dem ? "#5E6E72" : "#A8B494"} /></linearGradient></defs>
      <rect width={W} height={1700} fill={`url(#hdbac${k})`} />
      {[[60, 520, 60], [940, 900, 70], [130, 1120, 54]].map(([x, y, r], i) => <path key={i} d={`M${x - r} ${y} q${r * 0.5} -${r} ${r * 1.1} -${r * 0.4} q${r} ${r * 0.2} ${r * 0.5} ${r} q-${r} ${r * 0.6} -${r * 1.6} -${r * 0.6}Z`} fill="#A08C74" opacity={0.55} />)}
      {/* mái hiên tôn */}
      <path d="M-20 0 H1100 V210 L-20 270Z" fill={tiem ? "#5A3A52" : "#8A5040"} stroke={LN} strokeWidth={6} />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${i * 57} 0 V${266 - i * 3}`} stroke="#5A3028" strokeWidth={9} opacity={0.7} />)}<path d="M0 272 L1080 214" stroke="#3A2420" strokeWidth={18} />
      {tiem && <g transform="rotate(-1.5 540 330)"><rect x={170} y={280} width={740} height={128} rx={10} fill="#B02A50" stroke={VANG} strokeWidth={10} /><text x={540} y={366} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill={VANG_L}>ÁO HẦU PHƯỢNG LINH</text></g>}
      {/* cửa: hai cánh gỗ, một cánh mở */}
      <rect x={300} y={430} width={480} height={860} fill={has("mo") ? (dem ? "#C89A58" : "#4A4440") : "#3A2A22"} stroke="#4A2E20" strokeWidth={26} />
      {has("mo") ? (
        <g>{dem && <Quang x={540} y={800} r={420} c="#FFE0A0" o={0.7} id="hdbacq" />}<rect x={420} y={560} width={110} height={130} fill="#8A6A4A" opacity={0.6} /><path d="M300 430 L170 500 V1330 L300 1290Z" fill="#7A5236" stroke={LN} strokeWidth={6} /><path d="M780 430 L910 500 V1330 L780 1290Z" fill="#7A5236" stroke={LN} strokeWidth={6} />{[0, 1].map((m) => <path key={m} d={m ? "M806 510 L884 546 V860 L806 850Z M806 900 L884 914 V1270 L806 1240Z" : "M274 510 L196 546 V860 L274 850Z M274 900 L196 914 V1270 L274 1240Z"} fill="none" stroke="#5A3822" strokeWidth={7} />)}</g>
      ) : tiem ? (
        <g><rect x={312} y={442} width={456} height={836} fill="#8E9298" />{Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M312 ${462 + i * 32} H768`} stroke="#5E626A" strokeWidth={6} />)}<g transform="translate(540 780) rotate(-5)"><rect x={-160} y={-70} width={320} height={140} fill="#FFFDF0" stroke={LN} strokeWidth={5} /><text y={-8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill={DO}>SANG LẠI</text><text y={46} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill={LN}>CỬA HÀNG</text></g></g>
      ) : (
        <g>{[314, 544].map((x) => <g key={x}><rect x={x} y={444} width={222} height={832} fill="#7A5236" stroke={LN} strokeWidth={5} /><rect x={x + 26} y={480} width={170} height={320} fill="none" stroke="#5A3822" strokeWidth={8} /><rect x={x + 26} y={850} width={170} height={380} fill="none" stroke="#5A3822" strokeWidth={8} /></g>)}<circle cx={520} cy={850} r={12} fill={VANG} /><circle cx={560} cy={850} r={12} fill={VANG} /></g>
      )}
      {/* đồ ngoài hiên */}
      {!tiem && <g><rect x={40} y={430} width={150} height={110} fill="#F2E4B8" stroke={DO} strokeWidth={9} /><text x={115} y={504} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill={DO}>SỐ 7</text></g>}
      <g transform="translate(960 1290)"><path d="M-70 0 L-84 -120 H84 L70 0Z" fill="#B05A38" stroke={LN} strokeWidth={6} /><path d="M-92 -120 H92 V-146 H-92Z" fill="#C86A44" stroke={LN} strokeWidth={5} />{[-60, -30, 0, 30, 60].map((a, i) => <path key={a} d={`M0 -146 Q${a * 1.2 + Math.sin(f / 20 + i) * 6} -250 ${a * 2.2 + Math.sin(f / 20 + i) * 10} ${-280 + Math.abs(a)} Q${a * 1.6} -200 8 -146Z`} fill={i % 2 ? LA : LA_D} stroke={LN} strokeWidth={4} />)}</g>
      {!tiem && <g transform="translate(100 1290)"><path d="M-24 0 V-420" stroke="#A8845A" strokeWidth={14} /><path d="M-70 0 Q-60 -130 -24 -150 Q12 -130 24 0Z" fill="#D8B060" stroke={LN} strokeWidth={5} />{[-50, -30, -10, 8].map((a) => <path key={a} d={`M${a} 0 L-22 -140`} stroke="#A8843C" strokeWidth={4} />)}<path d="M40 -6 q4 -26 34 -24 l36 10 q10 14 0 16Z M60 4 q4 -26 34 -24 l36 10 q10 14 0 16Z" fill="#3A6AB0" stroke={LN} strokeWidth={4} /></g>}
      {/* hai bậc */}
      <path d="M180 1290 H900 L930 1370 H150Z" fill={dem ? "#8E9496" : "#CFC6B4"} stroke={LN} strokeWidth={6} /><path d="M150 1370 H930 V1420 H150Z" fill={dem ? "#6A7072" : "#A89E8C"} stroke={LN} strokeWidth={6} /><path d="M110 1420 H970 L1030 1620 H50Z" fill={dem ? "#9AA0A2" : "#D8D0BE"} stroke={LN} strokeWidth={6} /><path d="M50 1620 H1030 V1686 H50Z" fill={dem ? "#6E7476" : "#B0A692"} stroke={LN} strokeWidth={6} />
      <path d="M240 1440 q60 30 40 90 M820 1500 l60 40 l-10 50" stroke={LN} strokeWidth={4} fill="none" opacity={0.5} />
      <rect y={1686} width={W} height={240} fill={dem ? "#4A5450" : "#9A8A6E"} />{Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={1710 + rnd(i, 2) * 200} rx={10 + rnd(i, 3) * 16} ry={6} fill="#000" opacity={0.14} />)}
      <path d="M50 1290 V400 M1030 1290 V380" stroke="#5E6A6A" strokeWidth={0} />
      {nang && <g><path d="M-20 260 L620 226 L1100 1500 V1920 H420Z" fill="#FFF0B8" opacity={0.3} /><g transform="translate(250 1290)"><path d="M-90 0 V-96 M90 0 V-96" stroke="#7A4E2C" strokeWidth={16} /><rect x={-108} y={-122} width={216} height={28} rx={6} fill="#A87446" stroke={LN} strokeWidth={5} /></g></g>}
      {dem && <rect width={W} height={H} fill="#0A1430" opacity={0.46} />}
      {dem && has("mo") && <path d="M316 1290 H764 L960 1920 H120Z" fill="#FFD890" opacity={0.26} />}
      {dem && !has("mo") && <Quang x={540} y={1440} r={560} c="#B8CCF0" o={0.45} id="hdbactr" />}
      {!dem && !nang && <g><rect width={W} height={H} fill="#FFB880" opacity={0.1} /><g style={{ filter: "blur(24px)" }}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 380 + f * 0.9) % 1500) - 200} cy={1660 + i * 50} rx={280} ry={40} fill="#F0F4EE" opacity={0.4} />)}</g></g>}
      {has("ao") && <g transform="translate(540 1580)"><AoGap v={has("tiem") ? 6 : 0} s={1.06} giay={has("giay")} id="hdbacao" /></g>}
    </g>
  );
};

/* ================= DÃY NHÀ CÔNG NHÂN ================= */
export const HoangDoiDay: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sang = has("sang");
  const k = sang ? "s" : "c";
  return (
    <g>
      <defs><linearGradient id={`hdday${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sang ? "#8EB0CC" : "#3E3464"} /><stop offset="60%" stopColor={sang ? "#F4D8B0" : "#D8694E"} /><stop offset="100%" stopColor={sang ? "#FFE8C0" : "#F8B060"} /></linearGradient></defs>
      <rect width={W} height={1100} fill={`url(#hdday${k})`} />
      <circle cx={sang ? 820 : 250} cy={sang ? 640 : 690} r={64} fill={sang ? "#FFF4D0" : "#FFD060"} /><Quang x={sang ? 820 : 250} y={sang ? 640 : 690} r={360} c="#FFE0A0" o={0.6} id={`hddays${k}`} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${((i * 330 + f * 0.25) % 1400) - 200} ${230 + i * 84} q40 -34 90 -12 q50 -40 100 0 q60 -10 70 24 h-270 q-20 -8 10 -12Z`} fill="#fff" opacity={sang ? 0.5 : 0.22} />)}
      {/* ống khói khu công nghiệp xa */}
      <path d="M0 860 V760 H120 V720 H240 V780 H330 V700 H420 V800 H620 V730 H700 V790 H860 V740 H1080 V900 H0Z" fill={sang ? "#7E90A0" : "#4A3454"} />{[150, 380, 900].map((x, i) => <g key={x}><path d={`M${x} 760 L${x + 8} ${560 + i * 30} H${x + 32} L${x + 40} 760Z`} fill={sang ? "#8A9AA8" : "#54395A"} /><path d={`M${x + 20} ${556 + i * 30} q${-20 + Math.sin(f / 20 + i) * 8} -50 20 -80 q40 -30 20 -80`} stroke="#E8DCE0" strokeWidth={22} fill="none" opacity={0.3} strokeLinecap="round" /></g>)}
      <path d="M0 520 Q280 600 540 540 Q820 620 1080 500 M0 560 Q280 640 540 580 Q820 660 1080 540" stroke="#2A2030" strokeWidth={4} fill="none" />
      {/* dãy nhà cấp bốn thấp, mái tôn, cửa sổ đèn */}
      {[0, 1, 2, 3].map((i) => {
        const x = -40 + i * 290, c = ["#D8C8A0", "#A8C0B0", "#E0B090", "#B8B8C8"][i];
        return (
          <g key={i}>
            <rect x={x} y={930} width={290} height={320} fill={sang ? c : c} stroke={LN} strokeWidth={6} /><path d={`M${x - 14} 940 L${x + 16} 840 H${x + 274} L${x + 304} 940Z`} fill={["#9A4E3C", "#5E6E7E", "#8A5A40", "#6A4A4A"][i]} stroke={LN} strokeWidth={6} />{[0, 1, 2, 3, 4, 5, 6].map((q) => <path key={q} d={`M${x + 34 + q * 36} 846 L${x + 24 + q * 42} 936`} stroke="#2A1E22" strokeWidth={5} opacity={0.45} />)}
            <rect x={x + 40} y={1000} width={92} height={250} fill={i === 1 ? "#3E2A20" : "#6E4A34"} stroke={LN} strokeWidth={5} /><rect x={x + 166} y={1010} width={90} height={100} fill={sang ? "#5A6A78" : i === 1 ? "#FFD880" : i === 3 ? "#FFC860" : "#4A3E50"} stroke={LN} strokeWidth={6} /><path d={`M${x + 211} 1010 V1110 M${x + 166} 1060 H${x + 256}`} stroke={LN} strokeWidth={5} />
            {i === 1 && !sang && <Quang x={x + 211} y={1060} r={190} c="#FFD880" o={0.6} id="hddayq" />}
          </g>
        );
      })}
      {/* dây phơi áo công nhân */}
      <path d="M40 1076 Q540 1136 1060 1066" stroke="#2A2030" strokeWidth={5} fill="none" />
      {[130, 260, 420, 760, 900].map((x, i) => <g key={x} transform={`translate(${x} ${1094 + (i % 2) * 8}) rotate(${Math.sin(f / 18 + i) * 4})`}><path d="M-40 0 L-70 46 L-46 62 L-36 46 V120 H36 V46 L46 62 L70 46 L40 0Z" fill={["#4A78B8", "#E8E4DA", "#4A78B8", "#D88A9A", "#4A78B8"][i]} stroke={LN} strokeWidth={5} /></g>)}
      <rect y={1250} width={W} height={670} fill={sang ? "#B8A68A" : "#6E5452"} /><path d="M0 1250 H1080 M0 1400 H1080" stroke={LN} strokeWidth={5} opacity={0.5} /><path d="M380 1250 L180 1920 H900 L700 1250Z" fill={sang ? "#C8B89C" : "#7E605A"} />
      {Array.from({ length: 22 }).map((_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={1440 + rnd(i, 2) * 440} rx={16 + rnd(i, 3) * 20} ry={7} fill="#000" opacity={0.14} />)}
      {!sang && <g><XeMay x={860} y={1430} s={0.9} c="#3A5A9A" flip /><XeMay x={180} y={1410} s={0.8} /></g>}
      {sang && has("xe") && (
        <g>
          <path d="M60 1250 V900 H130 V1480 H60Z M950 1480 V900 H1020 V1480Z" fill="#B88A6A" stroke={LN} strokeWidth={6} /><path d="M50 900 L95 860 L140 900Z M940 900 L985 860 L1030 900Z" fill="#8A5040" stroke={LN} strokeWidth={5} />
          <Nguoi x={200} y={1620} size={560} look={{ shirt: "#2A2A34", pants: "#2A3448", hair: "short", stubble: "#5A4A44" }} expression="surprised" pose="idle" seed={5} /><Nguoi x={350} y={1580} size={540} look={{ shirt: "#5A3A2A", pants: "#22242C", hair: "bald" }} expression="surprised" pose="idle" seed={8} />
          <XeMay x={230} y={1730} s={1.15} c="#26262E" />
          {/* giấy bán nhà đã xé: mảnh rơi quanh chân */}
          {Array.from({ length: 12 }).map((_, i) => { const t = Math.min(1, Math.max(0, (f - 190 - i * 5) / 50)); return <path key={i} d="M-30 -18 L26 -24 L34 16 L-8 26 L-34 12Z" transform={`translate(${560 + rnd(i, 3) * 420 + Math.sin(t * 7 + i) * 26} ${1380 + t * (330 + rnd(i, 4) * 110)}) rotate(${i * 50 + t * 260})`} fill="#FFFDF2" stroke={LN} strokeWidth={4} opacity={t > 0 ? 1 : 0} />; })}
        </g>
      )}
    </g>
  );
};

/* ================= CỬA HÀNG ÁO HẦU ================= */
export const HoangDoiTiem: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const g = has("gan") ? 1.5 : 1;
  return (
    <g transform={g > 1 ? `translate(540 900) scale(${g}) translate(-540 -860)` : undefined}>
      <defs><linearGradient id="hdtiem" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7A2E56" /><stop offset="100%" stopColor="#B85A7E" /></linearGradient></defs>
      <rect width={W} height={1260} fill="url(#hdtiem)" />
      {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${(i % 8) * 140 + (Math.floor(i / 8) % 2) * 70} ${180 + Math.floor(i / 8) * 200} q16 -26 32 0 q-16 26 -32 0`} fill="none" stroke="#E8A0B8" strokeWidth={4} opacity={0.35} />)}
      <rect width={W} height={120} fill="#5A1E40" /><path d="M0 120 H1080" stroke={VANG} strokeWidth={9} />
      <rect x={210} y={40} width={660} height={108} rx={10} fill={DO_D} stroke={VANG} strokeWidth={9} /><text x={540} y={112} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill={VANG}>BÁN · CHO THUÊ ÁO HẦU</text>
      {/* hai tầng sào áo */}
      {[0, 1].map((h) => (
        <g key={h}><path d={`M0 ${h ? 760 : 230} H1080`} stroke="#D0D4DC" strokeWidth={14} /><path d={`M0 ${h ? 755 : 225} H1080`} stroke="#fff" strokeWidth={3} opacity={0.7} />
          {Array.from({ length: h ? 9 : 11 }).map((_, i) => <g key={i} transform={`translate(${h ? 60 + i * 120 : 40 + i * 100} ${h ? 1230 : 690})`}><AoHau v={i * 5 + h * 3 + 2} s={h ? 0.66 : 0.64} moc lay={0.7} id={`ti${h}${i}`} /></g>)}
        </g>
      ))}
      <rect y={1256} width={W} height={664} fill="#C89A70" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${1280 + i * i * 24 + i * 30} H1080`} stroke="#8A5E3E" strokeWidth={4} opacity={0.6} />)}{[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${540 + i * 130} 1256 L${540 + i * 260} 1920`} stroke="#8A5E3E" strokeWidth={4} opacity={0.6} />)}
      {/* quầy kính bên phải: khăn, quạt, hoa tai */}
      <g><rect x={730} y={1180} width={370} height={300} fill="#8A4A2E" stroke={LN} strokeWidth={6} /><rect x={752} y={1206} width={330} height={150} fill="#FFF0E0" opacity={0.85} stroke={LN} strokeWidth={5} /><rect x={714} y={1156} width={390} height={32} fill="#B8683E" stroke={LN} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${796 + i * 76} 1330)`}><path d="M-32 0 Q-36 -50 0 -54 Q36 -50 32 0 Q0 -22 -32 0Z" fill={[DO, "#2E8E50", "#3064B4", VANG][i]} stroke={LN} strokeWidth={4} /><circle cy={-38} r={6} fill={VANG_L} /></g>)}<g transform="translate(850 1156)"><path d="M0 0 L-70 -70 Q0 -126 70 -70Z" fill="#F06A90" stroke={LN} strokeWidth={5} />{[-44, -22, 0, 22, 44].map((a) => <path key={a} d={`M0 0 L${a} -92`} stroke={VANG} strokeWidth={4} />)}</g><g transform="translate(1000 1156)"><rect x={-40} y={-74} width={80} height={74} rx={6} fill="#3A3E48" stroke={LN} strokeWidth={5} /><rect x={-28} y={-64} width={56} height={26} fill="#A8E0C0" /></g></g>
      <Quang x={270} y={300} r={620} c="#FFE0B0" o={0.5} id="hdtiemq" /><Quang x={860} y={300} r={560} c="#FFD0D8" o={0.4} id="hdtiemq2" />
      {Array.from({ length: 12 }).map((_, i) => { const t = (Math.sin(f / 10 + i * 2) + 1) / 2; return <path key={i} transform={`translate(${rnd(i) * 1080} ${300 + rnd(i, 2) * 800}) scale(${0.4 + t * 0.8})`} d="M0 -18 L4 -4 L18 0 L4 4 L0 18 L-4 4 L-18 0 L-4 -4Z" fill="#fff" opacity={t * 0.8} />; })}
    </g>
  );
};

/* ================= HIỆU CẦM ĐỒ ================= */
export const HoangDoiCam: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="hdcam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4A4430" /><stop offset="100%" stopColor="#6E5E3E" /></linearGradient></defs>
      <rect width={W} height={1240} fill="url(#hdcam)" />
      <rect x={130} y={70} width={820} height={150} rx={12} fill="#1C1E28" stroke="#D8322A" strokeWidth={10} /><text x={540} y={172} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} fill="#FFD040" opacity={f % 47 < 3 ? 0.4 : 1}>CẦM ĐỒ · CHO VAY</text>
      {/* kệ đồ cầm: ti vi, quạt, loa, nồi, đàn, áo, mỗi món một thẻ */}
      {[430, 660].map((y) => <rect key={y} x={30} y={y} width={1020} height={18} fill="#5A3A22" stroke={LN} strokeWidth={5} />)}
      <g stroke={LN} strokeWidth={5}>
        <rect x={60} y={300} width={180} height={124} rx={8} fill="#22242C" /><rect x={74} y={312} width={152} height={92} fill="#4A6A8A" />
        <circle cx={350} cy={350} r={62} fill="#C8D8D8" /><path d="M350 350 q-40 -36 -10 -54 M350 350 q50 -10 54 22 M350 350 q-10 46 -46 40 M350 412 V430" fill="none" /><circle cx={350} cy={350} r={12} fill={DO} />
        <rect x={450} y={290} width={96} height={140} rx={6} fill="#2E2A34" /><circle cx={498} cy={330} r={20} fill="#6A6A78" /><circle cx={498} cy={390} r={30} fill="#6A6A78" />
        <path d="M600 430 V364 Q600 330 650 330 H710 Q760 330 760 364 V430Z" fill="#E8E4DC" /><path d="M622 330 q58 -36 116 0" fill="#C8C4BC" /><rect x={660} y={366} width={40} height={30} fill={DO} />
        <path d="M830 430 q-40 -60 10 -84 q50 -14 60 30 q-4 60 -70 54Z" fill="#B8783C" /><path d="M874 350 L950 262 l16 12 L890 366Z" fill="#6A4020" />
        <path d="M70 656 V560 H250 V656Z" fill="#9A9AA4" /><path d="M90 590 H230 M90 620 H230" fill="none" />
        <g transform="translate(360 656) scale(0.4)"><AoGap v={5} id="camg1" /></g><g transform="translate(560 656) scale(0.4)"><AoGap v={3} id="camg2" /></g><g transform="translate(760 656) scale(0.4)"><AoGap v={8} id="camg3" /></g>
        <rect x={880} y={556} width={130} height={96} rx={6} fill="#B89050" /><path d="M905 556 v-22 q40 -26 80 0 v22" fill="none" />
      </g>
      {[[150, 424], [350, 430], [498, 430], [680, 430], [860, 430], [160, 656], [360, 640], [560, 640], [760, 640], [945, 652]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 22 + i) * 6})`}><path d="M0 0 V22" stroke="#D8D0B8" strokeWidth={4} /><rect x={-22} y={20} width={44} height={30} fill="#FBF4DC" stroke={LN} strokeWidth={3} /><path d="M-12 32 H12" stroke={DO} strokeWidth={4} /></g>)}
      {/* người ngồi quầy sau song sắt */}
      <rect x={60} y={740} width={960} height={460} fill="#2E2A22" /><Quang x={560} y={860} r={420} c="#FFC860" o={0.7} id="hdcamq" />
      <Nguoi x={720} y={1420} size={620} look={{ shirt: "#3A3A44", hair: "short", hairColor: "#1A161A", stubble: "#4A3A36" }} expression="happy" pose="hold" seed={2} />
      {Array.from({ length: 12 }).map((_, i) => (i === 3 || i === 4 || i === 5 ? null : <path key={i} d={`M${84 + i * 83} 740 V1200`} stroke="#8A9098" strokeWidth={15} />))}<path d="M60 750 H1020 M60 960 H300 M580 960 H1020" stroke="#8A9098" strokeWidth={14} /><path d="M320 1200 V930 H560 V1200" stroke="#B0B6BE" strokeWidth={12} fill="none" />
      {/* mặt quầy */}
      <path d="M0 1200 H1080 V1300 H0Z" fill="#9A6A3E" stroke={LN} strokeWidth={6} /><rect y={1300} width={W} height={620} fill="#5E3E26" stroke={LN} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <rect key={i} x={36 + i * 262} y={1350} width={226} height={500} fill="none" stroke="#3E2616" strokeWidth={9} />)}
      {/* giấy bán nhà: ô bên cho vay đã ký sẵn đuôi ốc */}
      <g transform="translate(470 1230) rotate(-3)"><path d="M-190 -70 H170 L210 66 H-220Z" fill="#FFFDF2" stroke={LN} strokeWidth={5} /><text x={-10} y={-36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={LN}>GIẤY BÁN NHÀ</text><path d="M-170 -16 H150 M-176 2 H120" stroke="#6A6A7A" strokeWidth={4} /><path d="M-196 20 H-10 V58 H-206Z M10 20 H190 L200 58 H10Z" fill="none" stroke="#6A6A7A" strokeWidth={3} /><OcSen x={100} y={40} s={0.34} /></g>
      <g transform="translate(250 1216)"><rect x={-30} y={-84} width={60} height={84} rx={8} fill="#3A5A8A" stroke={LN} strokeWidth={5} />{[-14, 0, 14].map((a) => <path key={a} d={`M${a} -84 L${a * 1.6} -130`} stroke={["#D8322A", "#2A4AB0", "#222"][(a + 14) / 14]} strokeWidth={8} />)}</g>
      {/* đèn thả */}
      <path d="M560 220 V700" stroke={LN} strokeWidth={5} /><path d="M490 742 Q500 690 560 690 Q620 690 630 742Z" fill="#2E6A4A" stroke={LN} strokeWidth={5} /><circle cx={560} cy={752} r={20} fill="#FFF0B0" />
      <rect width={W} height={H} fill="#1A1208" opacity={0.18} />
    </g>
  );
};

/* ================= CHỢ ĐẦU MỐI BA GIỜ SÁNG ================= */
const Bao: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; chu?: string }> = ({ x, y, s = 1, r = 0, c = "#D8CDB0", chu }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-120 0 Q-146 -60 -120 -124 Q0 -156 120 -124 Q146 -60 120 0 Q0 18 -120 0Z" fill={c} stroke={LN} strokeWidth={6} /><path d="M-116 -118 l-26 -22 M116 -118 l26 -22 M-118 -8 l-22 14 M118 -8 l22 14" stroke={LN} strokeWidth={9} strokeLinecap="round" /><path d="M-96 -104 Q0 -128 96 -104 M-98 -20 Q0 -4 98 -20" stroke="#8A7A58" strokeWidth={4} fill="none" strokeDasharray="12 8" />{chu && <text y={-48} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#A8463A">{chu}</text>}</g>
);
export const HoangDoiCho: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  const buoc = Math.sin(f / 9) * 7;
  return (
    <g>
      <defs><linearGradient id="hdcho" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0E1428" /><stop offset="100%" stopColor="#3A4058" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#hdcho)" />
      {/* mái nhà lồng thép */}
      <path d="M0 330 L540 130 L1080 330 V400 L540 200 L0 400Z" fill="#2A3040" stroke={LN} strokeWidth={6} />{[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${540 + i * 130} ${168 + Math.abs(i) * 48} V${320 + Math.abs(i) * 20}`} stroke="#3E4658" strokeWidth={8} />)}<path d="M0 400 H1080" stroke="#3E4658" strokeWidth={14} />
      <rect x={330} y={300} width={420} height={78} fill="#1A5A8A" stroke={LN} strokeWidth={5} /><text x={540} y={354} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#fff">CHỢ ĐẦU MỐI</text>
      <Dong x={900} y={330} r={46} gio={3} phut={5} />
      {/* dãy sạp xa */}
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M${i * 220 - 10} 760 L${i * 220 + 16} 690 H${i * 220 + 186} L${i * 220 + 212} 760Z`} fill={["#A83A34", "#3A6A9A", "#3E7A50", "#C88A34", "#6A4A8A"][i]} stroke={LN} strokeWidth={5} /><rect x={i * 220} y={760} width={202} height={180} fill="#3A3438" stroke={LN} strokeWidth={5} />{[0, 1, 2, 3].map((q) => <circle key={q} cx={i * 220 + 34 + q * 44} cy={878} r={24} fill={["#5E9A4A", "#E08A34", "#D8463A", "#E0C850"][(i + q) % 4]} stroke={LN} strokeWidth={4} />)}<path d={`M${i * 220 + 100} 690 V640`} stroke={LN} strokeWidth={4} /></g>)}
      {[110, 330, 550, 770, 990].map((x, i) => <g key={x}><path d={`M${x} 400 V${560 + (i % 2) * 30}`} stroke={LN} strokeWidth={5} /><circle cx={x} cy={584 + (i % 2) * 30} r={24} fill="#FFE8A0" stroke={LN} strokeWidth={4} /><Quang x={x} y={584 + (i % 2) * 30} r={330} c="#FFC060" o={0.55} id={`hdchoq${i}`} /></g>)}
      {/* xe tải mở thùng bên phải */}
      <g><rect x={690} y={760} width={420} height={520} fill="#4A7A9A" stroke={LN} strokeWidth={8} /><rect x={722} y={794} width={388} height={430} fill="#1E2630" />{[0, 1, 2].map((r) => [0, 1].map((c) => <Bao key={`${r}${c}`} x={840 + c * 200} y={1216 - r * 124} s={0.86} c={(r + c) % 2 ? "#D8CDB0" : "#C8B890"} />))}<rect x={680} y={1270} width={440} height={34} fill="#2A2E38" stroke={LN} strokeWidth={6} /><circle cx={850} cy={1360} r={72} fill="#1C1C22" stroke={LN} strokeWidth={6} /><circle cx={850} cy={1360} r={32} fill="#8A8E96" stroke={LN} strokeWidth={5} /><rect x={704} y={1236} width={50} height={28} fill="#FF4A30" /></g>
      <rect y={1400} width={W} height={520} fill="#34384A" />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={150 + i * 270} cy={1520 + (i % 2) * 190} rx={170} ry={22} fill="#FFC870" opacity={0.2} />)}<path d="M0 1400 H1080" stroke={LN} strokeWidth={5} />
      {/* người bốc hàng xa, sọt rau */}
      <Nguoi x={110} y={1290} size={420} look={{ shirt: "#5A5A4A" }} pose="idle" back seed={6} /><Bao x={112} y={990} s={0.62} r={-6} />
      <Nguoi x={590} y={1180} size={300} look={{ shirt: "#6A4A3A" }} pose="idle" back seed={9} /><Bao x={590} y={956} s={0.42} r={5} c="#C8B890" />
      {/* Đức còng lưng dưới bao hàng to hơn người */}
      <g transform={`translate(${buoc} ${-Math.abs(buoc) * 1.4})`}>
        <g transform="rotate(7 420 1800)"><Nguoi x={430} y={1800} size={760} look={{ shirt: "#8A96A8", pants: "#2A3040", hair: "short", hairColor: "#17131A", skin: "#D8A67E", wet: true, gaunt: true }} pose="cheer" expression="sad" seed={0} /></g>
        <Bao x={446} y={1112} s={1.9} r={-5} chu="60 KG" />
      </g>
      <Bao x={140} y={1830} s={1.1} /><Bao x={120} y={1700} s={1.0} r={4} c="#C8B890" />
      <g style={{ filter: "blur(28px)" }}>{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={((i * 300 + f * 1.1) % 1600) - 250} cy={1280 + i * 90} rx={320} ry={50} fill="#C8D0E0" opacity={0.16} />)}</g>
    </g>
  );
};

/* ================= CỔNG TRƯỜNG ĐẠI HỌC ================= */
export const HoangDoiTruong: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="hdtru" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7AB0D8" /><stop offset="100%" stopColor="#FFE2AC" /></linearGradient></defs>
      <rect width={W} height={1150} fill="url(#hdtru)" /><Quang x={930} y={560} r={520} c="#FFE090" o={0.7} id="hdtruq" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${((i * 420 + f * 0.3) % 1500) - 260} ${180 + i * 110} q50 -44 110 -14 q60 -50 120 0 q70 -12 84 30 h-324 q-24 -10 10 -16Z`} fill="#fff" opacity={0.65} />)}
      {/* toà nhà, đồng hồ lớn */}
      <rect x={130} y={560} width={820} height={620} fill="#F0D8A8" stroke={LN} strokeWidth={7} /><path d="M100 560 H980 L940 500 H140Z" fill="#B85A3E" stroke={LN} strokeWidth={6} /><path d="M410 560 V330 L540 230 L670 330 V560Z" fill="#F6E4BC" stroke={LN} strokeWidth={7} /><path d="M390 336 L540 214 L690 336Z" fill="#B85A3E" stroke={LN} strokeWidth={6} />
      <Dong x={540} y={430} r={84} gio={4} phut={45} /><path d="M540 214 V130" stroke={LN} strokeWidth={7} /><path d={`M540 134 q40 ${-14 + Math.sin(f / 8) * 8} 80 4 v48 q-40 ${14 - Math.sin(f / 8) * 8} -80 0Z`} fill={DO} stroke={LN} strokeWidth={4} /><path d="M580 146 l5 12 h12 l-10 8 l4 12 l-11 -8 l-11 8 l4 -12 l-10 -8 h12Z" fill={VANG} />
      {[0, 1].map((r) => [0, 1, 2, 3, 4, 5].map((c) => <g key={`${r}${c}`}><rect x={166 + c * 130} y={600 + r * 190} width={88} height={128} fill="#8AB4C8" stroke={LN} strokeWidth={6} /><path d={`M${210 + c * 130} ${600 + r * 190} v128 M${166 + c * 130} ${664 + r * 190} h88`} stroke={LN} strokeWidth={4} /></g>))}
      <path d="M470 1180 V990 H610 V1180Z" fill="#5A3A2A" stroke={LN} strokeWidth={6} />
      <CayXanh x={60} y={1200} s={1.25} /><CayXanh x={1030} y={1200} s={1.2} c="#6EA850" d="#4A7E3A" />
      <rect y={1170} width={W} height={750} fill="#D0BE9C" /><path d="M430 1170 L230 1920 H850 L650 1170Z" fill="#E4D6B8" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${1230 + i * i * 22 + i * 40} H1080`} stroke="#A8946E" strokeWidth={4} opacity={0.5} />)}
      {/* cổng: hai trụ, biển, cánh sắt mở, băng rôn */}
      {[110, 890].map((x) => <g key={x}><rect x={x} y={700} width={84} height={720} fill="#C8684A" stroke={LN} strokeWidth={7} /><rect x={x - 14} y={680} width={112} height={36} fill="#E0C8A0" stroke={LN} strokeWidth={5} /><circle cx={x + 42} cy={652} r={28} fill="#FFF4D0" stroke={LN} strokeWidth={5} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${x} ${780 + i * 90} h84`} stroke="#8A4430" strokeWidth={4} />)}</g>)}
      <path d="M150 716 Q540 640 930 716 V850 Q540 776 150 850Z" fill="#C42A24" stroke={LN} strokeWidth={6} /><path id="hdbr" d="M170 806 Q540 734 910 806" fill="none" /><text fontFamily={FONT} fontWeight={900} fontSize={46} fill={VANG_L}><textPath href="#hdbr" startOffset="50%" textAnchor="middle">CHÀO MỪNG TÂN SINH VIÊN</textPath></text>
      {[0, 1].map((m) => <g key={m} transform={m ? "translate(1080 0) scale(-1 1)" : undefined}><path d="M194 900 L300 860 V1440 L194 1400Z" fill="none" stroke="#3A4A5A" strokeWidth={12} />{[0, 1, 2].map((i) => <path key={i} d={`M${222 + i * 26} ${890 - i * 10} V${1410 + i * 10}`} stroke="#3A4A5A" strokeWidth={8} />)}</g>)}
      <path d="M0 1920 L360 1170 H420 L180 1920Z" fill="#000" opacity={0.07} />
      {Array.from({ length: 9 }).map((_, i) => { const t = ((f * 0.8 + i * 40) % 360) / 360; return <path key={i} d="M0 0 q12 -10 22 2 q-10 12 -22 -2" transform={`translate(${rnd(i) * 1080 + Math.sin(t * 9) * 50} ${500 + t * 1300}) rotate(${t * 500})`} fill="#E8B040" stroke={LN} strokeWidth={2} />; })}
    </g>
  );
};
