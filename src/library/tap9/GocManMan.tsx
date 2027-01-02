import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BoVai, Chieu, DongHo, GachHoa, Goi, L, LuoiTuyn, Oi, Quang, Tuong, Tuyp, useHas } from "./GocManChung";
import { clampX, Roi, useNoi, useUid, vach } from "./GocManNguoi";

/* MÀN TUYN trong buồng ngủ.
 * gocManTrong: máy đặt TRONG màn nhìn ra góc: hai vách màn gặp nhau ở góc (x≈700), cửa sổ trăng bên trái, tủ tối bên phải; chiếu hoa phía dưới. Bi ngồi y≈1500 (s 2.3) bên trái.
 * gocManBuong: cả buồng nhìn từ ngoài: giường có màn hộp, góc màn phồng ở bên phải; người nằm, ngồi trong màn. */
const Trong: React.FC<{ children?: React.ReactNode; k?: number; cui?: number; sang?: boolean; som?: boolean; dy?: number }> = ({ children, k = 1, cui = 0, sang, som, dy = 0 }) => {
  const id = useUid(), f = useCurrentFrame(), q = Math.sin(f / 31) * 5;
  const tr = `M-300 -10 L700 200 V1230 L-300 1440Z`, ph = `M700 200 L1380 60 V1400 L700 1230Z`;
  return <g><rect x={-300} y={-300} width={1680} height={2600} fill={sang ? "#B8B48C" : som ? "#8E9CAC" : "#101A2E"} /><g transform={`translate(0 ${dy})`}><LuoiTuyn id={`${id}t`} o={sang || som ? 0.4 : 0.2} />
    <defs><linearGradient id={`${id}l`} x1="0" x2="1"><stop offset="0" stopColor="#A8C8E8" stopOpacity={0.3} /><stop offset="1" stopColor="#A8C8E8" stopOpacity={0.1} /></linearGradient></defs>
    {/* ngoài màn: tường, cửa sổ trăng, tủ áo, đồng hồ */}
    <rect x={-300} y={-600} width={1680} height={2100} fill={sang ? "#D8C88A" : som ? "#A8B4BC" : "#1A2A44"} />
    <rect x={90} y={330} width={330} height={460} fill={som ? "#F4DCC0" : "#2E4A78"} stroke={sang ? "#4E7A58" : "#1E3230"} strokeWidth={24} />{!som && !sang && <g><circle cx={300} cy={450} r={48} fill="#FFF6D8" /><Quang x={300} y={450} r={420} k={0.8} c="#BFD6FF" /></g>}<path d="M255 330 V790 M90 560 H420" stroke={sang ? "#4E7A58" : "#1E3230"} strokeWidth={13} />{vach(5).map((_, i) => <path key={i} d={`M${130 + i * 62} 330 V790`} stroke={sang ? "#345A3E" : "#16242A"} strokeWidth={7} />)}
    <g opacity={0.95}><rect x={850} y={430} width={420} height={1000} fill={sang ? "#8A5A34" : som ? "#6A5A50" : "#0E1626"} stroke={L} strokeWidth={6} /><path d="M1050 440 V1400" stroke={L} strokeWidth={5} /><circle cx={1030} cy={900} r={9} fill="#B8963E" /></g>
    {sang && <Tuyp x={300} y={210} s={0.9} />}
    {/* vách màn */}
    <path d={tr} fill={`url(#${id}l)`} /><path d={tr} fill={`url(#${id}t)`} /><path d={ph} fill="#0E1A30" opacity={sang || som ? 0.08 : 0.28} /><path d={ph} fill="#A8C8E8" opacity={0.13} /><path d={ph} fill={`url(#${id}t)`} />
    {vach(9).map((_, i) => { const x = -230 + i * 104, y = -10 + ((x + 300) / 1000) * 210, y2 = 1440 - ((x + 300) / 1000) * 210; return <path key={i} d={`M${x} ${y} Q${x + 14 + q + (i % 3) * 8} ${(y + y2) / 2} ${x - 6} ${y2}`} stroke={i % 2 ? "#E8F2FC" : "#0C1626"} strokeOpacity={i % 2 ? 0.3 : 0.22} strokeWidth={i % 2 ? 5 : 9} fill="none" />; })}
    {[840, 960, 1080, 1200].map((x, i) => <path key={x} d={`M${x} ${200 - (x - 700) * 0.206} Q${x - 10 - q} 700 ${x + 6} ${1230 + (x - 700) * 0.25}`} stroke={i % 2 ? "#E8F2FC" : "#0C1626"} strokeOpacity={0.24} strokeWidth={i % 2 ? 4 : 9} fill="none" />)}
    {/* viền màn trên, dây buộc góc */}
    <path d="M-300 -10 L700 200 L1380 60" stroke={L} strokeWidth={26} fill="none" /><path d="M-300 -10 L700 200 L1380 60" stroke={sang || som ? "#F4F8FA" : "#9AB4D0"} strokeWidth={16} fill="none" /><path d="M700 196 L716 -400" stroke={sang || som ? "#C8A878" : "#6A6A78"} strokeWidth={8} />
    <path d={`M700 200 Q${700 - 6 * k} 700 700 1230`} stroke="#E8F2FC" strokeOpacity={0.35 * (1 - k * 0.8)} strokeWidth={6} fill="none" />
    {k > 0.02 && <BoVai x={700} y={200} s={1} k={k} cui={cui} sang={sang || som} cao={1010} />}
    {/* chiếu hoa, chân màn giắt dưới chiếu, gối */}
    <Chieu q={[[-900, 1500], [700, 1200], [2200, 1500], [700, 2700]]} n={34} v={sang ? "#B8302A" : "#5A3048"} c={sang ? "#E2C884" : som ? "#C8BC9A" : "#5E6A80"} />
    <path d="M-300 1440 L700 1230 L1380 1400" stroke={sang || som ? "#F4F8FA" : "#8AA4C4"} strokeWidth={22} strokeOpacity={0.55} fill="none" strokeLinejoin="round" />
    {children}
    </g><Oi k={sang || som ? 0.25 : 0.62} c="#050A16" />
  </g>;
};
const TrongBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Trong", variant);
  // bìa: như cảnh 1, kéo hình lên để bé và bờ vai nằm trên phần chữ
  if (has("bia")) return <Trong dy={-190}><Goi x={760} y={1420} s={1} r={4} c="#7A8CA8" /><Roi who="bi" x={330} y={1490} s={2.35} xep e="neutral" mieng="surprised" mat="to" nhin={9} dau={6} t={[230, 1450]} p={[410, 1450]} gt={-1} gp={1} /></Trong>;
  // cảnh 1: Bi ngồi trong màn, ngước nhìn góc, tay che miệng thì thầm
  if (has("mo")) return <Trong><Goi x={800} y={1400} s={1} r={4} c="#7A8CA8" /><Roi who="bi" x={330} y={1520} s={2.35} xep e="neutral" mat="to" nhin={9} dau={6} o={noi * 0.7} t={[230, 1480]} p={[412, 1262]} gt={-1} gp={-1} /></Trong>;
  // vai: chỉ góc màn, không người: bờ vai phồng dần rồi thở
  if (has("vai")) { const k = interpolate(f, [0, 70], [0.12, 1], clampX); return <Trong k={k} dy={60}><Goi x={330} y={1480} s={1.1} r={-6} c="#7A8CA8" /></Trong>; }
  // gat: Bi quay lưng về máy, nói, nghe, gật đầu
  if (has("gat")) { const g = Math.max(0, Math.sin((f - 60) / 7)) * (f > 60 && f < 126 ? 1 : 0); return <Trong><Roi who="bi" x={420} y={1580} s={2.4} xep lung cui={g * 9} dau={5} t={[320, 1540]} p={[520, 1540]} gt={-1} gp={1} /></Trong>; }
  // cui: bố cúi xuống (vai hạ thấp), Bi nằm trên gối nhìn ra góc
  if (has("cui")) { const c = interpolate(f, [6, 60], [0.15, 1], clampX); return <Trong cui={c} dy={-40}><Goi x={250} y={1660} s={1.3} r={-6} c="#8A9CB8" /><Roi who="bi" x={350} y={1570} s={2.35} xep e="neutral" mieng="neutral" mat="mo" nhin={10} dau={8 + c * 3} t={[270, 1530]} p={[430, 1530]} gt={-1} gp={1} /></Trong>; }
  // nhin2: Bi ngồi quay ra góc, im lặng, rồi gật một cái
  if (has("im")) return <Trong k={0.8}><Roi who="bi" x={330} y={1520} s={2.35} xep e="neutral" mieng="neutral" mat="mo" nhin={9} dau={5} t={[250, 1480]} p={[410, 1480]} gt={-1} gp={1} /></Trong>;
  // ngu: rạng sáng, Bi ngủ yên, góc màn phẳng
  if (has("ngu")) return <Trong k={0} som dy={-40}><Goi x={300} y={1480} s={1.5} r={-8} c="#E4ECF4" /><g transform="translate(520 1600) rotate(-74)"><Roi who="bi" x={0} y={0} s={1.9} e="happy" mieng="happy" mat="nham" khongT khongP /></g><path d={`M330 ${1500 + Math.sin(f / 24) * 5} Q560 ${1440 + Math.sin(f / 24) * 8} 900 1560 L960 2200 H240Z`} fill="#A8C4DC" stroke={L} strokeWidth={6} /><path d="M360 1540 Q560 1490 860 1590" stroke="#E4F0F8" strokeWidth={7} fill="none" /></Trong>;
  return <Trong />;
};

/** giường có màn hộp nhìn từ ngoài. children = người TRONG màn (vẽ sau lưới sau, trước lưới trước) */
const Buong: React.FC<{ children?: React.ReactNode; ngoai?: React.ReactNode; k?: number; den?: boolean; ven?: boolean }> = ({ children, ngoai, k = 1, den, ven }) => {
  const id = useUid(), f = useCurrentFrame(), q = Math.sin(f / 33) * 4, toi = !den;
  return <g><Tuong y1={1240} toi={toi} /><GachHoa y0={1240} toi={toi} />
    <rect x={90} y={330} width={280} height={400} fill={toi ? "#2E4A78" : "#22304A"} stroke={toi ? "#1E3230" : "#4E7A58"} strokeWidth={22} />{toi && <g><circle cx={270} cy={430} r={38} fill="#FFF6D8" /><Quang x={270} y={430} r={360} k={0.7} c="#BFD6FF" /></g>}{vach(4).map((_, i) => <path key={i} d={`M${146 + i * 56} 330 V730`} stroke={toi ? "#16242A" : "#345A3E"} strokeWidth={7} />)}
    <DongHo x={560} y={230} s={0.9} gio={3} phut={ven ? 0 : 12} />{den && <Tuyp x={820} y={170} s={0.8} />}
    {/* áo treo, quạt cây, tủ đầu giường */}
    <g transform="translate(1000 560)"><path d="M-70 -30 H70" stroke={L} strokeWidth={9} /><path d="M-10 -24 L-60 30 V200 H50 V30Z" fill={toi ? "#4A3A4A" : "#B8706A"} stroke={L} strokeWidth={5} /></g>
    {/* giường */}
    <path d="M60 1500 V1130 H1010 V1500" fill="none" stroke={L} strokeWidth={30} /><path d="M60 1500 V1130 H1010 V1500" fill="none" stroke={toi ? "#3A2E30" : "#8A5A34"} strokeWidth={20} />
    <path d="M190 1150 H900 L1010 1400 H60Z" fill={toi ? "#5E6A80" : "#E2C884"} stroke={L} strokeWidth={6} />{vach(12).map((_, i) => <path key={i} d={`M${220 + i * 60} 1152 L${100 + i * 80} 1398`} stroke={toi ? "#4C5870" : "#C8AA66"} strokeWidth={4} />)}<rect x={50} y={1398} width={970} height={62} fill={toi ? "#3A2E30" : "#8A5A34"} stroke={L} strokeWidth={6} />
    <Goi x={260} y={1230} s={0.75} c={toi ? "#7A8CA8" : "#E4ECF4"} />
    {/* màn hộp: vách sau, góc phải sau */}
    <LuoiTuyn id={`${id}t`} k={12} o={toi ? 0.2 : 0.42} />
    <path d="M190 520 H900 V1150 H190Z" fill="#A8C8E8" opacity={toi ? 0.12 : 0.24} /><path d="M190 520 H900 V1150 H190Z" fill={`url(#${id}t)`} />
    {k > 0.02 && <BoVai x={880} y={520} s={0.66} k={k} sang={!toi} cao={960} />}
    {children}
    {/* vách trước rất mỏng, mép vén */}
    {ven ? <g><path d="M60 440 H1010 V480 Q860 560 780 440 Q700 620 560 500 Q400 640 300 480 Q200 640 60 520Z" fill="#C8DCF0" opacity={toi ? 0.34 : 0.6} stroke={L} strokeOpacity={0.4} strokeWidth={4} /><path d="M60 440 V1398 Q100 1200 140 480Z M1010 440 V1398 Q960 1200 930 480Z" fill="#C8DCF0" opacity={toi ? 0.3 : 0.5} /></g>
      : <g><path d="M60 440 H1010 V1400 H60Z" fill="#A8C8E8" opacity={toi ? 0.07 : 0.1} /><path d="M60 440 H1010 V1400 H60Z" fill={`url(#${id}t)`} opacity={0.6} />{vach(10).map((_, i) => <path key={i} d={`M${90 + i * 98} 446 Q${100 + i * 98 + q + (i % 3) * 6} 900 ${84 + i * 98} 1396`} stroke="#E8F2FC" strokeOpacity={i % 2 ? 0.26 : 0.12} strokeWidth={5} fill="none" />)}</g>}
    <path d="M60 440 L190 520 H900 L1010 440Z" fill="#C8DCF0" opacity={toi ? 0.16 : 0.4} /><path d="M60 440 H1010 M190 520 H900 M60 440 L190 520 M1010 440 L900 520" stroke={toi ? "#9AB4D0" : "#F4F8FA"} strokeWidth={10} fill="none" />{[[60, 440, -40], [1010, 440, 60], [190, 520, -10], [900, 520, 30]].map(([a, b, c]) => <path key={a} d={`M${a} ${b} L${a + c} 50`} stroke={toi ? "#6A6A78" : "#A88A60"} strokeWidth={5} />)}
    {/* dép lê con con, ô tô nhựa dưới gầm */}
    <g transform="translate(880 1540)"><rect x={-60} y={-40} width={110} height={34} rx={10} fill={toi ? "#5A2E34" : "#D84A34"} stroke={L} strokeWidth={5} /><path d="M-34 -40 L-20 -66 H22 L34 -40Z" fill={toi ? "#5A2E34" : "#D84A34"} stroke={L} strokeWidth={5} />{[-34, 26].map((c) => <circle key={c} cx={c} cy={-6} r={14} fill="#1A1A1E" stroke={L} strokeWidth={4} />)}</g>
    {ngoai}<Oi k={toi ? 0.6 : 0.24} c="#050A16" /></g>;
};
const Nam: React.FC<{ who: string; x: number; y: number; s: number; mat: "nham" | "to" }> = ({ who, x, y, s, mat }) => <g transform={`translate(${x} ${y}) rotate(-86)`}><Roi who={who} x={0} y={0} s={s} e={mat === "to" ? "surprised" : "neutral"} mieng="neutral" mat={mat} nhin={mat === "to" ? 8 : 0} khongT khongP them={{ shirt: "#C8B4C0", tap: undefined }} /></g>;
const BuongBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Buong", variant);
  // dem: chị Miến nằm, giật mình mở mắt; Bi ngồi dậy quay lưng nói với góc màn
  if (has("dem")) return <Buong><Nam who="mien" x={650} y={1330} s={1.05} mat={f > 26 ? "to" : "nham"} /><path d="M330 1290 Q520 1240 700 1300 L720 1396 H300Z" fill="#54688A" stroke={L} strokeWidth={5} /><Roi who="bi" x={740} y={1370} s={1.25} xep lung dau={7} t={[690, 1350]} p={[800, 1310]} gt={-1} gp={-1} /></Buong>;
  // sang: đèn tuýp sáng, mẹ ôm chặt Bi, bé nói qua vai mẹ về phía góc màn
  if (has("om")) return <Buong den k={0.85}>
    <Roi who="bi" x={596} y={1412} s={1.5} e="neutral" mieng="neutral" mat="mo" tham nhin={9} dau={8} o={Math.max(0, Math.sin(f / 3)) * 0.5} khongT khongP />
    <Roi who="mien" x={500} y={1400} s={1.5} xep lung dau={-8} t={[476, 1300]} p={[566, 1300]} gt={1} gp={-1} />
    <Roi who="bi" x={596} y={1412} s={1.5} chiTay t={[520, 1236]} p={[566, 1262]} gt={1} gp={1} /></Buong>;
  // trong: ba giờ sáng, màn vén, giường không
  if (has("vang")) return <Buong ven k={0}><path d="M420 1240 Q560 1180 780 1260 L800 1380 H400Z" fill="#54688A" stroke={L} strokeWidth={5} /><path d="M450 1270 Q600 1220 760 1290 M470 1320 Q600 1290 700 1340" stroke="#7A90B4" strokeWidth={5} fill="none" /></Buong>;
  return <Buong den={noi > 1} />;
};
export const MAN: Record<string, BgTap> = {
  gocManTrong: { label: "Trong màn tuyn nhìn ra góc màn (đêm trăng): góc màn x≈700 phồng thành bờ vai, bé ngồi bên trái y≈1520 (s 2.3)", variants: { bia: "ảnh bìa (hình kéo lên)", mo: "Bi thì thầm với góc màn", vai: "chỉ góc màn, vai phồng dần", gat: "Bi quay lưng, nghe rồi gật", cui: "vai cúi xuống, Bi nằm nhìn ra", im: "Bi ngồi im nhìn góc màn", ngu: "rạng sáng, Bi ngủ, góc màn phẳng", noi: "mở miệng theo giọng" }, render: (v) => <TrongBg variant={v} /> },
  gocManBuong: { label: "Buồng ngủ nhà ven quốc lộ, giường màn hộp, góc màn phải phồng; người ngồi trên giường y≈1390", variants: { dem: "đêm: mẹ giật mình, bé ngồi quay lưng", om: "đèn sáng: mẹ ôm, bé nói qua vai mẹ", vang: "ba giờ sáng, màn vén, giường trống" }, render: (v) => <BuongBg variant={v} /> },
};
