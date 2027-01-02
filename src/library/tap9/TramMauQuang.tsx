import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { clamp, Co, DoCon, gioOf, KhucGo, KhucTram, LN, MatNuoc, MAU, mieng, MuiTram, Ng, Oi, P, Quang as AnhSang, r01, Song, ThuyenRong, TreRu, Troi, useHas, vach, VongSong, Xua } from "./TramMauChung";

/* QUÃNG SÔNG PHÍA TRÊN ĐIỆN: hai bờ tre rủ sát nước, Cau ngồi đò con chờ cờ đỏ phất ba lần ở xa; khúc gỗ dó chìm thẳng, khúc trầm đen trồi lên áp mạn đò.
 * Hoàng hôn (18): Cau thả khúc đen xuôi về cửa Thuận An. */

const Quang: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "sang"), Y = 760;
  const hoang = g === "chieu";
  /* bố cục chung: trời, bờ tre hai bên, mặt sông */
  const nen = <g><Troi g={g} y={Y} mx={hoang ? 560 : 820} my={240} /><P d={`M-200 ${Y} Q540 ${Y - 40} 1300 ${Y} V${Y + 30} H-200Z`} f={MAU[g].dat[1]} w={5} />
    {vach(16).map((_, i) => <circle key={i} cx={-60 + i * 80} cy={Y - 30 - r01(i, 5) * 40} r={30 + r01(i, 6) * 20} fill={MAU[g].la[i % 3]} stroke={LN} strokeWidth={3} />)}
    <Song g={g} y={Y} sang={hoang ? 560 : 640} /></g>;
  const tre = <g><TreRu x={-40} y={1180} h={1100} d={1} g={g} n={8} /><TreRu x={1120} y={1140} h={1080} d={-1} g={g} n={8} /><P d={`M-200 1080 Q60 1110 120 1190 Q60 1260 -200 1300Z`} f={MAU[g].dat[0]} w={6} /><P d={`M1280 1040 Q1020 1080 960 1160 Q1020 1240 1280 1270Z`} f={MAU[g].dat[0]} w={6} /></g>;
  /* lá cờ đỏ trên mũi án ở xa, phất ba lần */
  const coXa = (phat: number) => <g><ThuyenRong x={540} y={Y + 46} s={0.16} coDo phat={phat} lac={0.3} /><Co x={480} y={Y + 26} h={110} c="#D8201A" s={0.9} phat={phat} vien="#FFE070" /></g>;

  /* ---------- 18 · hoàng hôn: khúc đen trôi xuôi nhỏ dần ---------- */
  if (hoang) {
    const t = interpolate(f, [0, 260], [0, 1], clamp);
    return <g>{nen}<g opacity={0.9}>{tre}</g>
      <DoCon x={360} y={1430} s={1.05} trong={<Ng who="cau" x={60} y={-80} size={430} e="sad" p="cheo" o={{ prop: "cheo" }} flip />} />
      <g transform={`translate(${560 + t * 120} ${1380 - t * 520}) scale(${1 - t * 0.78})`}><KhucTram x={0} y={0} s={0.6} chu={0} /><MatNuoc g={g} x={0} y={8} w={300} h={40} /></g>
      <VongSong x={600} y={1360} r={260} c="#FFD8A0" n={2} />
      <Oi k={0.4} /></g>;
  }
  const cho = has("cho"), tha = has("tha"), chom = has("chom"), keo = has("keo"), ngui = has("ngui"), lan = has("lan");
  const chim = interpolate(f, [8, 60], [0, 1], clamp);
  return <g>{nen}{coXa(cho || lan ? 1 : 0)}{tre}
    {/* 14 · chèo xuống, mũi án gần hơn */}
    {lan && <ThuyenRong x={620} y={960} s={0.42} coDo phat={1} lac={0.4} trong={vach(5).map((_, i) => <Ng key={i} who={["k1", "k2", "k3", "k4", "than"][i]} x={-330 + i * 90} y={-82} size={230} p="idle" seed={i} />)} />}
    <DoCon x={540} y={1440} s={1.2} nghieng={keo ? -9 : chom ? -5 : 0} trong={<g>
      {cho && <g><Ng who="cau" x={120} y={-80} size={440} e="neutral" p="sit" /><KhucGo x={-150} y={-118} s={0.48} bao /></g>}
      {tha && <Ng who="cau" x={120} y={-80} size={440} e="surprised" p="sit" />}
      {chom && <g transform="rotate(-22 60 -80)"><Ng who="cau" x={60} y={-80} size={440} e="surprised" p="kneel" o={mieng("cau")} /></g>}
      {keo && <g><Ng who="cau" x={160} y={-80} size={460} e="determined" p="hold" /><KhucTram x={-120} y={-150} s={0.6} r={-14} chu={0} /></g>}
      {ngui && <g><Ng who="cau" x={60} y={-80} size={460} e="surprised" p="sit" /><KhucTram x={-150} y={-112} s={0.55} chu={0} /></g>}
      {lan && <Ng who="cau" x={150} y={-80} size={450} e="determined" p="cheo" o={{ prop: "cheo" }} />}
    </g>} />
    {/* 12 · khúc gỗ dó chạm nước, chìm thẳng; bọt */}
    {tha && <g><g transform={`translate(260 ${1470 + chim * 130})`} opacity={1 - chim * 0.85}><KhucGo x={0} y={0} s={0.6} r={-10} /></g><MatNuoc g={g} x={260} y={1470} w={380} h={240} o={0.8} /><VongSong x={260} y={1470} r={300} n={3} t0={8} />{vach(6).map((_, i) => { const u = ((f / 30 + r01(i, 2)) % 1); return <circle key={i} cx={200 + r01(i, 3) * 120} cy={1468 - u * 10} r={6 + r01(i, 4) * 8} fill="none" stroke="#E8FFF6" strokeWidth={3} opacity={chim * (1 - u)} />; })}</g>}
    {/* 14 · khúc đen lăn xuống trước mũi án, nổi */}
    {lan && <g><KhucTram x={240 - f * 0.2} y={1300} s={0.55} r={-8} chu={0} /><MatNuoc g={g} x={240 - f * 0.2} y={1310} w={280} h={40} /><VongSong x={240} y={1310} r={220} n={2} /></g>}
    {ngui && <MuiTram x={390} y={1300} h={360} />}
    {has("xua") && <Xua />}
    <Oi k={0.3} /></g>;
};

export const QUANG_BG: Record<string, BgTap> = {
  tramMauQuang: {
    label: "Quãng sông Hương phía trên điện: hai bờ tre rủ sát nước, Cau ngồi đò con chờ cờ đỏ ở mũi án phất ba lần (xa); khúc gỗ dó chìm, khúc trầm đen trồi lên; hoàng hôn thả trầm xuôi",
    variants: { xua: "lớp phim cũ (hồi tưởng)", cho: "Cau ngồi chờ, khúc gỗ bọc bao tải dưới chân, cờ đỏ xa phất", tha: "khúc gỗ dó chạm nước chìm thẳng, bọt", chom: "Cau chồm ra mạn đò, nói", keo: "đò nghiêng, Cau kéo khúc đen lên", ngui: "Cau ngồi bên khúc đen, sợi mùi trầm", lan: "chèo xuống, khúc đen nổi trước mũi án", chieu: "hoàng hôn: khúc đen trôi xa, nhỏ dần" },
    outdoor: true,
    render: (v) => <Quang variant={v} />,
  },
};
