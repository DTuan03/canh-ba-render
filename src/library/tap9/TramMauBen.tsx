import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { DaiToi, DenLong, DoCon, GayTre, KhucTram, LN, MatNuoc, MAU, mieng, MuiTram, Ng, Oi, P, Quang, r01, Song, ThuyenRong, Troi, useHas, vach, VongSong } from "./TramMauChung";

/* BẾN NHÀ THẦY THÂN ban đêm (lễ khai trầm): bậc đá xuống nước, án thuyền rồng đậu sát bến treo đèn lồng đỏ, đò con buộc ở chân án,
 * khúc trầm đen nằm áp chân đò. Thầy hầu giá Mẫu trùm khăn đỏ ngồi trước ban thờ trên án. */
const G = "dem" as const;

/** bậc đá bến từ góc dưới trái xuống mép nước (y0 = mép nước) */
const BacDa: React.FC<{ y0: number; x1?: number }> = ({ y0, x1 = 760 }) => <g>{vach(5).map((_, i) => { const y = y0 + i * 92, k = x1 - 40 - i * 70; return <g key={i}><P d={`M-200 ${y} H${k} L${k + 40} ${y + 34} H-200Z`} f={i % 2 ? "#5C5A70" : "#6A687E"} w={6} /><P d={`M-200 ${y + 34} H${k + 40} V${y + 92} H-200Z`} f="#46445A" w={6} />{vach(4).map((_, j) => <path key={j} d={`M${60 + j * 170 + i * 20} ${y + 36} v54`} stroke={LN} strokeOpacity={0.4} strokeWidth={4} />)}<ellipse cx={k - 80} cy={y + 64} rx={60} ry={12} fill="#3A5A4A" opacity={0.6} /></g>; })}<path d={`M-200 ${y0} H${x1}`} stroke="#9AB8D8" strokeWidth={5} opacity={0.5} /></g>;

/** dây đèn lồng giăng trên bến */
const DayDen: React.FC<{ y: number }> = ({ y }) => <g><path d={`M-40 ${y} Q300 ${y + 90} 620 ${y + 40} T1140 ${y + 10}`} stroke={LN} strokeWidth={5} fill="none" />{[[90, 38], [300, 70], [520, 58], [760, 40], [980, 22]].map(([x, d]) => <DenLong key={x} x={x} y={y + d} s={0.8} />)}</g>;

const Ben: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  /* ---------- ảnh bìa: cùng cảnh 1 nhưng đẩy máy lại gần, mệ và khúc trầm nằm ở nửa trên (chữ bìa dồn xuống dưới) ---------- */
  if (has("bia")) return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A1A2E" /><g transform="translate(-5 -800) scale(1.25)"><Ben variant="noi" /></g></g>;
  /* ---------- 20 · dưới chân án: Cau xuống đò con lấy dầu đèn, khúc trầm đen áp mạn đò ---------- */
  if (has("chan")) {
    return <g><Troi g={G} y={420} mx={900} my={170} may={false} />
      <Song g={G} y={420} sang={300} />
      {/* thân án sát ống kính phía trên */}
      <ThuyenRong x={620} y={820} s={1.5} den lac={0.3} trong={<g>{vach(4).map((_, i) => <Ng key={i} who={["k1", "k3", "k5", "k2"][i]} x={-260 + i * 80} y={-82} size={230} p="kneel" back seed={i} />)}</g>} />
      <Quang x={500} y={700} r={600} k={0.6} c="#FF8A50" />
      {/* đò con, Cau ngồi cúi nhìn xuống */}
      <DoCon x={560} y={1380} s={1.25} dem trong={<g><Ng who="cau" x={90} y={-80} size={430} e="surprised" p="sit" o={{ tham: true }} /><g transform="translate(-120 -150)"><P d="M-30 0 H30 L24 -70 H-24Z" f="#7A8A94" w={5} /><P d="M-14 -70 V-94 H14 V-70" f="#5A6A74" w={5} /></g></g>} />
      {/* khúc trầm nằm áp mạn đò */}
      <KhucTram x={500} y={1500} s={0.86} r={2} chu={1} bong={1} /><MatNuoc g={G} x={500} y={1508} w={440} h={90} o={0.62} />
      <VongSong x={500} y={1508} r={260} c="#9AC0E8" n={2} />
      {has("ngui") && <MuiTram x={520} y={1440} h={300} />}
      <Oi k={0.55} /></g>;
  }
  /* ---------- 23 · mệ Khế ngồi bậc đá kể (đêm, ánh đèn án) ---------- */
  if (has("ngoi")) {
    const xa = has("xa");
    return <g><Troi g={G} y={700} mx={180} my={200} /><Song g={G} y={700} sang={760} />
      <ThuyenRong x={xa ? 760 : 840} y={xa ? 1080 : 1000} s={xa ? 0.8 : 0.7} den lac={0.4} trong={<g><Ng who="thanHau" x={40} y={-82} size={300} p="kneel" o={{ tham: true }} />{vach(5).map((_, i) => <Ng key={i} who={["k1", "k2", "k4", "k6", "k7"][i]} x={-380 + i * 80} y={-82} size={250} p="sit" seed={i} />)}</g>} />
      <DayDen y={360} />
      <BacDa y0={xa ? 1220 : 1180} x1={xa ? 820 : 1180} />
      {xa ? <g><Ng who="khe" x={340} y={1290} size={420} e="sad" p="sit" /><Ng who="cau" x={560} y={1330} size={480} e="sad" p="idle" flip /><KhucTram x={760} y={1262} s={0.48} chu={1} /><MatNuoc g={G} x={760} y={1268} w={220} h={50} /></g>
        : <g><Quang x={500} y={1100} r={600} k={0.4} c="#FF9A60" /><Ng who="khe" x={480} y={1600} size={860} e="sad" p="sit" o={mieng("khe")} /><GayTre x={760} y={1060} s={1.3} r={14} /></g>}
      <Oi k={0.5} /></g>;
  }
  /* ---------- 1, 19, 21, 22, 24 · toàn bến đêm ---------- */
  const doc = has("doc") || has("noi"), khai = has("khai"), cau = has("cau"), lay = has("lay") || cau;
  const Y = 1300;
  return <g><Troi g={G} y={680} mx={180} my={210} />
    <g opacity={0.9}>{vach(14).map((_, i) => <circle key={i} cx={-60 + i * 90} cy={660 - r01(i, 2) * 30} r={36 + r01(i, 3) * 20} fill="#0C1428" stroke={LN} strokeWidth={3} />)}{[160, 520, 900].map((x) => <rect key={x} x={x} y={636} width={14} height={14} fill="#FFC060" opacity={0.8} />)}</g>
    <Song g={G} y={680} sang={720} />
    <DayDen y={330} />
    {/* án đậu sát bến */}
    <ThuyenRong x={620} y={1150} s={0.98} den trong={<g>
      {lay ? <g transform="rotate(32 40 -82)"><Ng who="thanHau" x={40} y={-82} size={310} p="kneel" /></g> : <Ng who="thanHau" x={40} y={-82} size={310} p="kneel" />}
      {(khai || doc || lay) && vach(6).map((_, i) => <Ng key={i} who={["k1", "k2", "k3", "k4", "k5", "k6"][i]} x={-390 + i * 64} y={-82} size={250} p={doc && i % 2 ? "idle" : "kneel"} back={!doc} seed={i} e={doc ? "surprised" : "neutral"} />)}
      {(khai || doc || lay) && <g><Ng who="dien" x={250} y={-82} size={270} p="kneel" e={doc ? "surprised" : "neutral"} back={!doc} /><Ng who="men" x={330} y={-82} size={270} p="sit" e="neutral" flip /></g>}
    </g>} />
    {/* đò con buộc ở chân án và khúc trầm áp chân đò */}
    <DoCon x={700} y={Y + 70} s={0.62} dem lac={0.5} />
    {!khai && !doc && <g><KhucTram x={420} y={Y + 140} s={0.62} r={-4} chu={1} bong={doc ? 1 : 0} /><MatNuoc g={G} x={420} y={Y + 148} w={300} h={70} o={0.6} /><VongSong x={420} y={Y + 150} r={220} c="#9AC0E8" n={2} /></g>}
    <BacDa y0={Y + 120} x1={330} />
    {/* mệ Khế quỳ ở mép nước, tay đặt lên khúc trầm */}
    {doc && <g><Ng who="khe" x={250} y={Y + 210} size={560} e="sad" p="kneel" o={has("noi") ? mieng("khe") : undefined} /><GayTre x={96} y={Y - 40} s={0.9} r={-18} /><Quang x={420} y={Y + 140} r={300} k={0.6} c="#FFB070" />
      <MatNuoc g={G} x={430} y={Y + 196} w={360} h={70} o={0.5} /><VongSong x={430} y={Y + 196} r={240} c="#9AC0E8" n={2} /><KhucTram x={430} y={Y + 168} s={0.66} r={-3} chu={1} bong={1} />
      {/* hai tay áo tím vươn ra, bàn tay đặt trên khúc trầm */}
      {[[290, Y + 60, 350, Y + 130], [300, Y + 80, 420, Y + 136]].map(([a, b, c, d], i) => <g key={i}><path d={`M${a} ${b} Q${(a + c) / 2 + 10} ${b + 10} ${c} ${d}`} stroke={LN} strokeWidth={34} strokeLinecap="round" fill="none" /><path d={`M${a} ${b} Q${(a + c) / 2 + 10} ${b + 10} ${c} ${d}`} stroke="#4E3E62" strokeWidth={24} strokeLinecap="round" fill="none" /><ellipse cx={c + 14} cy={d + 4} rx={22} ry={13} fill="#D8AE8E" stroke={LN} strokeWidth={4} /></g>)}
    </g>}
    {/* Cau đứng trên bậc nhìn lên án */}
    {cau && <Ng who="cauDau" x={190} y={Y + 420} size={720} e="sad" p="idle" o={mieng("cauDau")} />}
    {has("dai") && <DaiToi y={-40} h={700} k={0.55} />}
    <Oi k={0.45} /></g>;
};

export const BEN_BG: Record<string, BgTap> = {
  tramMauBen: {
    label: "Bến nhà thầy Thân ban đêm (Huế): bậc đá xuống nước, án thuyền rồng đậu sát bến treo đèn lồng đỏ, thầy hầu giá Mẫu trùm khăn đỏ trên án, đò con buộc ở chân án, khúc trầm đen nằm ở mép nước",
    variants: { dai: "dải tối trên cùng cho chữ lớn", xa: "toàn cảnh (thêm với ngoi)", bia: "ảnh bìa: cận mệ Khế quỳ ở mép nước bên khúc trầm, thầy trùm khăn trên án (nửa trên khung)", noi: "toàn bến: mệ quỳ bên khúc trầm, mệ nói", "noi dai": "như noi, dải tối trên cùng cho chữ lớn", doc: "mệ quỳ lần chữ, khách trên án quay ra nhìn", khai: "lễ khai trầm: khách quỳ trên án", lay: "thầy cúi rạp lạy về phía mép nước", cau: "Cau đứng trên bậc nói vọng lên án (thầy cúi rạp)", chan: "dưới chân án: Cau trong đò con, khúc trầm áp mạn", ngoi: "mệ Khế ngồi bậc đá kể (cận)", "ngoi xa": "mệ ngồi, Cau đứng, toàn bến" },
    outdoor: true,
    render: (v) => <Ben variant={v} />,
  },
};
