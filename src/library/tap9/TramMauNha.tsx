import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { DoCon, KhucGo, KhucTram, LN, MAU, mieng, Ng, Oi, P, Quang, R, r01, SON, Song, Troi, TreRu, useHas, vach, Xua } from "./TramMauChung";

/* NHÀ THẦY THÂN: gian dưới bằng ván, bữa cơm trên sàn (cá kho, rau, đèn treo), cửa ra hiên nhìn sông · SAU NHÀ: máng tôn đầy dầu nâu ngâm khúc gỗ dó, bao tải, can dầu, bụi chuối, sông phía sau. */

/** mâm cơm trên sàn: gốc = giữa mâm */
const Mam: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={230} ry={64} fill="#8A5A2E" stroke={LN} strokeWidth={7} /><ellipse rx={210} ry={54} fill="#A8743E" />
  <g transform="translate(-90 -6)"><ellipse rx={62} ry={20} fill="#F4F0E6" stroke={LN} strokeWidth={5} /><path d="M-40 -6 Q-10 -30 30 -10 Q10 8 -40 -6Z" fill="#8A4A22" stroke={LN} strokeWidth={3} /><path d="M-20 -14 l8 -6 M0 -16 l8 -6" stroke="#C88A4A" strokeWidth={3} /></g>
  <g transform="translate(60 -10)"><ellipse rx={56} ry={18} fill="#F4F0E6" stroke={LN} strokeWidth={5} />{vach(6).map((_, i) => <path key={i} d={`M${-36 + i * 13} -4 q6 -16 14 -2`} fill="#4E8A3E" stroke={LN} strokeWidth={2} />)}</g>
  <g transform="translate(160 20)"><ellipse rx={30} ry={11} fill="#E8EEF0" stroke={LN} strokeWidth={4} /><ellipse cy={-4} rx={22} ry={7} fill="#D8B870" /></g>{[[-170, 28], [-20, 36], [110, 40]].map(([a, b], i) => <g key={i}><ellipse cx={a} cy={b} rx={26} ry={10} fill="#F6F2E8" stroke={LN} strokeWidth={4} /><ellipse cx={a} cy={b - 4} rx={18} ry={6} fill="#FFFDF8" /></g>)}</g>;

const Nha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  /* ---------- sau nhà: máng dầu ngâm gỗ dó (6: hồi tưởng ba năm trước), chiều thầy đẩy khúc đen vào tay Cau (17) ---------- */
  if (has("sau")) {
    const xua = has("xua"), g = xua ? "sang" : "chieu";
    return <g><Troi g={g} y={820} mx={xua ? 820 : 300} my={xua ? 260 : 620} /><Song g={g} y={800} sang={xua ? 760 : 300} /><TreRu x={1140} y={1000} h={800} d={-1} g={g} n={6} />
      <P d="M-200 980 Q540 930 1300 990 V2100 H-200Z" f={MAU[g].dat[0]} w={7} />
      {/* vách sau nhà ván bên trái */}
      <R x={-120} y={300} w={360} h={760} f={xua ? "#8A6A4A" : "#6A4E40"} k={8} />{vach(12).map((_, i) => <path key={i} d={`M-120 ${340 + i * 60} H240`} stroke={LN} strokeOpacity={0.3} strokeWidth={4} />)}<R x={40} y={520} w={130} h={240} f="#2A2026" k={6} />
      {/* bụi chuối */}
      {vach(5).map((_, i) => <path key={i} d={`M${330 + i * 20} 1000 Q${300 + i * 40} ${760 - i * 20} ${200 + i * 90} ${640 + (i % 2) * 60} Q${300 + i * 50} ${720 - i * 10} ${340 + i * 20} 1000Z`} fill={MAU[g].la[i % 3]} stroke={LN} strokeWidth={4} />)}
      {/* can dầu tự ghi chữ, bao tải */}
      <g transform="translate(230 1120)"><R x={-56} y={-120} w={112} h={120} f="#3E6A8A" k={6} r={8} /><R x={-16} y={-140} w={32} h={22} f="#2A4A62" k={5} /><R x={-44} y={-86} w={88} h={44} f="#F2EAD0" k={4} /><text x={0} y={-56} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={22} textAnchor="middle" fill="#7A3A1A">DẦU</text></g>
      {/* máng tôn dài đầy dầu nâu, khúc gỗ dó ngâm */}
      <g transform="translate(560 1260)"><P d="M-330 -40 H330 L300 90 H-300Z" f="#9AA4AC" w={8} /><ellipse cx={0} cy={-40} rx={330} ry={44} fill="#5A3418" stroke={LN} strokeWidth={7} /><ellipse cx={-80} cy={-50} rx={160} ry={14} fill="#8A5A2A" opacity={0.6} />
        {!has("giat") && <g><KhucGo x={20} y={-46} s={1.2} uot /><ellipse cx={20} cy={-16} rx={240} ry={22} fill="#5A3418" opacity={0.75} /></g>}{vach(5).map((_, i) => <path key={i} d={`M${-300 + i * 140} -20 L${-290 + i * 140} 86`} stroke="#6E787E" strokeWidth={5} />)}</g>
      {has("giat") ? <g>
        {/* 17 · thầy giật tấm vải đỏ, đẩy khúc trầm đen vào tay Cau */}
        <g>{/* tấm vải đỏ viền vàng vừa giật ra, vắt trên mép máng */}<P d="M610 1214 Q690 1196 770 1216 L784 1330 Q760 1350 740 1326 Q716 1356 690 1330 Q664 1356 640 1328 Q616 1346 600 1322Z" f="#D02A20" w={6} /><path d="M606 1300 Q690 1290 780 1306" stroke="#F2C24A" strokeWidth={9} fill="none" />{vach(8).map((_, i) => <path key={i} d={`M${612 + i * 22} ${1326 + (i % 2) * 6} v22`} stroke="#F2C24A" strokeWidth={4} />)}<path d="M650 1226 Q660 1270 650 1310 M720 1222 Q730 1270 722 1316" stroke="#8A1410" strokeWidth={4} fill="none" /></g>
        <Ng who="than" x={820} y={1660} size={760} e="angry" p="point" flip o={has("thanNoi") ? mieng("than") : undefined} />
        <Ng who="cauDau" x={330} y={1670} size={720} e={has("cauNoi") ? "sad" : "surprised"} p="hold" o={{ tap: `tramMauOmDen${has("cauNoi") ? " tramMauMiengCau" : ""}` }} />
      </g> : <g>
        <Ng who="than" x={has("dan") ? 760 : 840} y={1640} size={720} e={has("dan") ? "determined" : "neutral"} p={has("dan") ? "point" : "hold"} flip o={has("dan") ? mieng("than") : undefined} />
        {has("dan") ? <Ng who="cau" x={330} y={1660} size={640} e="sad" p="idle" o={{ shirt: "#9A6A44" }} /> : <Ng who="cau" x={240} y={1650} size={600} e="sad" p="idle" />}
      </g>}
      {xua && <Xua />}<Oi k={0.3} /></g>;
  }
  /* ---------- 9 · bữa cơm tối trên sàn ván, 9b mệ Khế ra hiên ---------- */
  const ra = has("ra");
  return <g><R x={-120} y={-200} w={1320} h={1500} f="#7A5A40" k={0} />{vach(22).map((_, i) => <path key={i} d={`M${-100 + i * 60} -200 V1300`} stroke="#5A4030" strokeWidth={6} />)}
    {/* cửa ra hiên, ngoài là sông lúc chạng vạng */}
    <R x={ra ? 260 : 620} y={300} w={ra ? 560 : 380} h={820} f="#000" k={10} /><svg x={ra ? 260 : 620} y={300} width={ra ? 560 : 380} height={820} viewBox={`0 0 ${ra ? 560 : 380} 820`}><Troi g="chieu" y={420} mx={ra ? 300 : 200} my={380} may={false} /><Song g="chieu" y={420} sang={ra ? 300 : 200} n={10} /><g transform="translate(80 520) scale(.4)"><DoCon x={0} y={0} lac={0.3} /></g></svg>
    {/* ảnh thờ gia tiên, lịch, đèn treo */}
    <R x={60} y={340} w={150} h={190} f="#3A2A20" k={6} /><R x={80} y={360} w={110} h={150} f="#C8BCA8" k={4} /><circle cx={135} cy={420} r={34} fill="#8A7A6A" /><R x={60} y={540} w={150} h={30} f={SON} k={4} />
    {!ra && <g><R x={300} y={380} w={150} h={200} f="#FFFDF4" k={5} /><R x={300} y={380} w={150} h={50} f="#C8281E" k={5} /><text x={375} y={530} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={900} fontSize={84} textAnchor="middle" fill="#2A2026">1</text></g>}
    <path d="M540 -200 V240" stroke={LN} strokeWidth={5} /><path d="M480 240 H600 L570 300 H510Z" fill="#E8C060" stroke={LN} strokeWidth={5} /><Quang x={540} y={360} r={700} k={0.7} c="#FFC070" />
    {/* sàn ván */}
    <P d="M-200 1180 H1300 V2100 H-200Z" f="#A8743E" w={8} />{vach(10).map((_, i) => <path key={i} d={`M-200 ${1240 + i * 80} H1300`} stroke="#7A5228" strokeWidth={5} />)}
    {ra ? <g>
      <Ng who="khe" x={540} y={1180} size={720} p="idle" back />
      <Ng who="than" x={300} y={1720} size={640} e="sad" p="sit" /><Ng who="cauDau" x={800} y={1740} size={600} e="sad" p="sit" flip /><Mam x={540} y={1640} s={1} />
    </g> : <g>
      <Mam x={540} y={1500} s={1.15} />
      <Ng who="than" x={230} y={1640} size={700} e="happy" p="point" /><Ng who="khe" x={790} y={1620} size={640} e="sad" p="sit" flip /><Ng who="cauDau" x={540} y={1300} size={480} e="neutral" p="sit" />
      <g transform="translate(330 1360) rotate(-20)"><path d="M0 0 L120 -30 M0 10 L120 -20" stroke="#C8A060" strokeWidth={5} /></g>
    </g>}
    <Oi k={0.4} /></g>;
};

export const NHA_BG: Record<string, BgTap> = {
  tramMauNha: {
    label: "Nhà thầy Thân (Huế): gian ván, bữa cơm trên sàn (cá kho, rau, đèn treo), cửa ra hiên thấy sông chạng vạng; sau nhà có máng tôn ngâm gỗ dó trong dầu nâu, can dầu, bụi chuối",
    variants: { sau: "sau nhà: máng dầu ngâm gỗ dó", xua: "lớp phim cũ (hồi tưởng)", dan: "thầy dặn Cau, thầy nói", giat: "thầy đẩy khúc đen vào tay Cau", thanNoi: "thầy nói", cauNoi: "Cau nói", com: "bữa cơm: thầy gắp cá cho mẹ", ra: "mệ Khế đứng dậy ra hiên (quay lưng)", "sau xua": "hồi tưởng: thầy đứng bên máng dầu ngâm gỗ, Cau nhìn", "sau xua dan": "hồi tưởng: thầy dặn Cau (thầy nói)", "sau giat": "chiều: thầy đẩy khúc đen vào tay Cau", "sau giat thanNoi": "thầy nói", "sau giat cauNoi": "Cau nói" },
    render: (v) => <Nha variant={v} />,
  },
};
