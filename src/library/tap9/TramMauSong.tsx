import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, Co, DoCon, gioOf, KhucGo, KhucTram, LN, MatNuoc, MAU, MuiTram, Ng, NGU_SAC, NuiNgocTran, Oi, P, Quang, r01, Song as MatSong, ThuyenRong, Troi, useHas, vach, VongSong, Xua } from "./TramMauChung";

/* SÔNG HƯƠNG của tập "Khúc trầm Mẫu trôi về": đoàn rước bằng, án ngược sông lên Hòn Chén (ngày), mũi án nhà thầy Thân, đêm thầy tự chèo đò đưa trầm lên điện. */

/** bờ xa: dải cây, mái nhà nhỏ */
const BoXa: React.FC<{ y: number; g: "ngay" | "dem" | "chieu" | "sang" }> = ({ y, g }) => { const c = MAU[g]; return <g><P d={`M-200 ${y} Q300 ${y - 30} 700 ${y - 10} T1300 ${y - 20} V${y + 30} H-200Z`} f={c.dat[1]} w={5} />{vach(30).map((_, i) => <circle key={i} cx={-100 + i * 44} cy={y - 26 - r01(i, 3) * 30} r={22 + r01(i, 4) * 18} fill={c.la[i % 3]} stroke={LN} strokeWidth={3} opacity={g === "dem" ? 0.85 : 1} />)}{[120, 470, 980].map((x) => <g key={x}><rect x={x} y={y - 46} width={60} height={36} fill={g === "dem" ? "#4A4458" : "#E8DCC0"} stroke={LN} strokeWidth={3} /><path d={`M${x - 10} ${y - 46} L${x + 30} ${y - 70} L${x + 70} ${y - 46}Z`} fill={g === "dem" ? "#5A3A3A" : "#A8482E"} stroke={LN} strokeWidth={3} />{g === "dem" && <rect x={x + 22} y={y - 36} width={16} height={16} fill="#FFC060" />}</g>)}</g>; };

/** người ngồi trên sàn án (nhỏ, trong toàn cảnh): hàng đầu nhỏ, đổi màu áo */
const KhachNho: React.FC<{ n?: number; x0?: number; dx?: number; y?: number; size?: number; back?: boolean }> = ({ n = 5, x0 = -360, dx = 70, y = -82, size = 200, back }) => <g>{vach(n).map((_, i) => <Ng key={i} who={["k1", "k2", "k3", "k4", "k5", "k6", "k7"][i % 7]} x={x0 + i * dx} y={y} size={size} p="sit" back={back} seed={i} />)}</g>;

const Song: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  /* ---------- 2 · 10 · toàn cảnh đoàn rước ngược sông, núi Ngọc Trản xa ---------- */
  if (has("toan")) {
    const g = "ngay", Y = 820;
    return <g><Troi g={g} y={Y} mx={260} my={260} /><NuiNgocTran x={760} y={Y - 10} h={430} w={900} g={g} s={0.62} /><BoXa y={Y} g={g} /><MatSong g={g} y={Y} sang={260} />
      {/* đoàn bằng, án xa dần */}
      {[[150, 900, 0.22, 0], [420, 880, 0.2, 1], [700, 930, 0.26, 2], [960, 900, 0.22, 3], [280, 1010, 0.34, 4], [820, 1040, 0.36, 5]].map(([x, y, s, i]) => <ThuyenRong key={i} x={x} y={y} s={s} mau={["#B8241E", "#C8862A", "#2E7A5A", "#B8241E", "#8A2A6A", "#C8862A"][i]} lac={0.5} trong={<KhachNho n={4} x0={-300} dx={150} size={190} />} />)}
      <ThuyenRong x={330} y={1230} s={0.55} mau="#2E6A9A" trong={<g><KhachNho n={5} x0={-330} dx={140} size={180} /><Ng who="cv" x={-10} y={-82} size={200} p="sit" /></g>} />
      {/* án nhà thầy Thân, cờ đỏ ở mũi */}
      <ThuyenRong x={640} y={1560} s={0.86} coDo lat trong={<g><KhachNho n={6} x0={-380} dx={110} size={250} /><Ng who="than" x={-350} y={-82} size={280} p="idle" /></g>} />
      {vach(3).map((_, i) => <path key={i} d={`M${200 + i * 300} ${1640 + i * 40} q60 -12 120 0`} stroke="#E8FFF6" strokeWidth={6} fill="none" opacity={0.6} />)}
      <Oi k={0.25} /></g>;
  }
  /* ---------- 28 · đêm: thầy Thân tự chèo đò con, khúc trầm ở mũi, ngược về núi Ngọc Trản; án chở khách theo sau ---------- */
  if (has("dem")) {
    const g = "dem", Y = 980, theo = has("theo");
    return <g><Troi g={g} y={Y} mx={220} my={240} /><NuiNgocTran x={720} y={Y} h={640} w={1100} g={g} den s={0.95} /><MatSong g={g} y={Y} sang={720} />
      <Quang x={700} y={Y + 100} r={500} k={0.5} c="#FFB050" />
      {theo ? <g>
        <DoCon x={560} y={1150} s={0.42} dem trong={<g><Ng who="than" x={60} y={-90} size={300} p="cheo" o={{ prop: "cheo" }} /></g>} />
        <ThuyenRong x={520} y={1560} s={0.95} den lat trong={<g><KhachNho n={6} x0={-330} dx={95} size={270} back /><Ng who="men" x={260} y={-82} size={300} p="sit" back /><Ng who="toi" x={330} y={-82} size={290} p="sit" back /><Ng who="cau" x={400} y={-82} size={330} p="cheo" o={{ prop: "cheo" }} back /></g>} />
      </g> : <g>
        <DoCon x={520} y={1420} s={1.25} dem lat trong={<g><Ng who="than" x={150} y={-80} size={430} e="sad" p="cheo" o={{ prop: "cheo" }} flip /><KhucTram x={-150} y={-112} s={0.52} chu={1} uot={false} /></g>} />
        <MuiTram x={-120 + 520 + 150} y={1260} h={260} o={0.4} />
        <ThuyenRong x={980} y={1010} s={0.28} den lat lac={0.4} />
      </g>}
      <VongSong x={520} y={1440} r={500} c="#9AC0E8" n={2} />
      <Oi k={0.5} /></g>;
  }
  /* ---------- mũi án nhà thầy: vớt khúc gỗ (2b, 7 năm đầu, 14b, 15) ---------- */
  const xua = has("xua"), g = gioOf(has, "ngay"), s = 1.9, X = 1050, Y = 1560;
  const cot = has("om") || has("nhin");
  return <g><Troi g={g} y={900} mx={880} my={220} /><NuiNgocTran x={260} y={880} h={360} w={760} g={g} s={0.5} /><BoXa y={880} g={g} /><MatSong g={g} y={880} sang={300} />
    {[[200, 990, 0.24, 0], [880, 960, 0.2, 2]].map(([x, y, sc, i]) => <ThuyenRong key={i} x={x} y={y} s={sc} mau={["#C8862A", "#2E7A5A", "#8A2A6A"][i]} lac={0.4} trong={<KhachNho n={4} x0={-300} dx={150} size={190} />} />)}
    {/* khúc gỗ trôi tới mũi án */}
    {has("tai") && <g><KhucTram x={260 - ((f * 1.4) % 40)} y={1620} s={0.7} r={-6} chu={0} /><MatNuoc g={g} x={260} y={1628} w={340} h={60} /><VongSong x={260} y={1628} r={220} n={2} /></g>}
    {has("vot") && <g><KhucGo x={300} y={1650} s={0.7} r={-8} uot /><MatNuoc g={g} x={300} y={1656} w={320} h={60} /></g>}
    <ThuyenRong x={X} y={Y} s={s} coDo={!cot} lac={0.5} phat={has("vot") || has("tai") ? 0.3 : 0} trong={<g>
      {/* khách đứng, quỳ trên sàn sau mũi */}
      <Ng who="k2" x={-150} y={-84} size={300} e={cot ? "surprised" : "happy"} p="bow" seed={2} /><Ng who="k4" x={-70} y={-84} size={310} p="bow" e="happy" seed={3} /><Ng who={xua ? "k6" : "dien"} x={10} y={-84} size={290} e={has("om") ? "cry" : "happy"} p="bow" seed={4} />
      {has("nhin") && <Ng who="men" x={150} y={-84} size={280} e="neutral" p="sit" flip />}
      {/* thầy Thân ở mũi */}
      {has("vot") || has("tai") ? <Ng who="than" x={-330} y={-84} size={330} e="determined" p="bow" flip />
        : <g><Ng who="than" x={-300} y={-84} size={340} e={xua ? "cry" : has("nhin") ? "surprised" : "sad"} p="kneel" o={has("nhin") ? { tham: true } : undefined} />
          {xua ? <KhucGo x={-300} y={-150} s={0.36} r={-4} uot /> : <KhucTram x={-300} y={-150} s={0.34} r={-4} chu={1} />}</g>}
    </g>} />
    {xua && <Xua />}
    <Oi k={0.3} /></g>;
};

export const SONG_BG: Record<string, BgTap> = {
  tramMauSong: {
    label: "Sông Hương, Huế: đoàn rước thuyền rồng (bằng, án) ngược dòng lên điện Hòn Chén, núi Ngọc Trản; mũi án nhà thầy có cờ đỏ ra hiệu; đêm thầy chèo đò con đưa khúc trầm lên điện",
    variants: { theo: "án chở khách theo sau (thêm với dem)", toan: "toàn cảnh đoàn rước ban ngày", vot: "mũi án: thầy cúi vớt khúc gỗ dó", "xua": "lớp phim cũ (năm đầu, thêm với om)", om: "thầy quỳ ôm khúc gỗ, khách vái (thêm xua = năm đầu, gỗ dó)", tai: "khúc trầm đen trôi vào mũi án", nhin: "thầy tái mặt ôm trầm, bà Mến ngồi cuối án nhìn", dem: "đêm: thầy chèo đò con, khúc trầm ở mũi, điện sáng trên núi", "dem theo": "đêm: án chở khách theo sau đò" },
    outdoor: true,
    render: (v) => <Song variant={v} />,
  },
};
