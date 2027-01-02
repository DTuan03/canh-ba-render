import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, Do, LN, MaiCheo, Ng, NuiDa, Oi, P, Quang, R, r01, Song, Troi, TuiLoc, ThuyenGiay, useHas, vach } from "./HauDongChung";
import { tach } from "./HauDongChung";

/* TRONG: cánh gà đèn tuýp (hauDongCanhGa), nhà bà Sen bên bến (hauDongNha), hồi tưởng màu nâu cũ (hauDongHoi). */

/** đèn tuýp trần, chập chờn nhẹ */
const DenTuyp: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 360 }) => { const f = useCurrentFrame(), k = 0.85 + 0.15 * Math.sin(f / 2.3) * (f % 90 < 6 ? 1 : 0); return <g><Quang x={x + w / 2} y={y + 40} r={w * 1.4} k={0.7 * k} c="#E0F4FF" /><R x={x} y={y} w={w} h={26} f="#F4FCFF" k={5} r={13} o={k} /><path d={`M${x + 20} ${y} V${y - 30} M${x + w - 20} ${y} V${y - 30}`} stroke={LN} strokeWidth={4} /></g>; };
/** gương trang điểm có dãy bóng tròn; kb = dán tờ kịch bản */
const Guong: React.FC<{ x: number; y: number; s?: number; kb?: boolean }> = ({ x, y, s = 1, kb = true }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><R x={-260} y={-380} w={520} h={420} f="#E8DCC0" k={9} r={8} /><rect x={-220} y={-340} width={440} height={340} fill="#9AB0BC" /><path d="M-200 -320 L-60 -40 M-120 -330 L40 -20" stroke="#C8DCE4" strokeWidth={18} opacity={0.6} />{vach(10).map((_, i) => { const a = i < 5 ? -240 : 240, b = -340 + (i % 5) * 80; return <g key={i}><circle cx={a} cy={b} r={20} fill="#FFF4C8" opacity={0.5} /><circle cx={a} cy={b} r={11} fill="#FFFBE8" stroke={LN} strokeWidth={3} /></g>; })}
  {kb && <g transform="translate(120 -230) rotate(4)"><R x={-80} y={-90} w={160} h={190} f="#FFFFFF" k={4} />{vach(7).map((_, i) => <path key={i} d={`M-64 ${-66 + i * 24} h${i === 3 ? 128 : 100 - (i % 3) * 20}`} stroke={i === 3 ? "#C8202A" : "#4A4A54"} strokeWidth={i === 3 ? 7 : 4} />)}<R x={-30} y={-100} w={60} h={20} f="#E8E0C0" k={0} o={0.85} /></g>}</g>;
/** giá treo áo: áo trắng, khăn đỏ */
const GiaAo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-240 -600 H240 M-220 -600 V0 M220 -600 V0" stroke={LN} strokeWidth={12} /><path d="M-240 -600 H240" stroke="#B8BCC4" strokeWidth={5} />{[["#F6F8FA", -160], ["#F6F8FA", -60], ["#C8202A", 40], ["#2E5A9A", 130], ["#E8B84A", 200]].map(([c, a], i) => <g key={i}><path d={`M${a} -600 v20`} stroke={LN} strokeWidth={4} /><P d={`M${(a as number) - 50} -580 L${(a as number) - 60} -260 H${(a as number) + 60} L${(a as number) + 50} -580Z`} f={c as string} w={6} /></g>)}</g>;

/* ---------- Cánh gà ---------- */
const CCanhGa: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), gan = has("gan");
  return <g><g transform={gan ? "translate(300 900) scale(1.45) translate(-300 -900)" : undefined}>
    <rect x={-300} y={-300} width={1680} height={1600} fill="#2E3A3E" /><path d="M-300 160 H1380" stroke="#22302E" strokeWidth={14} />{vach(7).map((_, i) => <path key={i} d={`M${-200 + i * 220} 160 V1300`} stroke="#28363A" strokeWidth={8} />)}
    {/* tấm phông lưng sân khấu, khe hở thấy đèn */}<P d="M720 -300 H1380 V1300 H760 Q740 600 720 -300Z" f="#3A1018" w={9} />{vach(5).map((_, i) => <path key={i} d={`M${790 + i * 110} -300 Q${800 + i * 110} 500 ${780 + i * 110} 1300`} stroke="#2A0A10" strokeWidth={10} />)}<Quang x={760} y={600} r={260} k={0.7} c="#B85AF0" />
    <DenTuyp x={140} y={120} w={400} /><GiaAo x={1040} y={1180} s={0.8} />
    <rect x={-300} y={1300} width={1680} height={1100} fill="#4A4448" stroke={LN} strokeWidth={9} />
    {/* bàn trang điểm, gương */}<Guong x={250} y={1100} s={1} kb={!has("koKb")} /><P d="M-100 1150 H600 V1200 H-100Z" f="#C8A878" w={8} /><path d="M-60 1200 V1500 M560 1200 V1500" stroke={LN} strokeWidth={16} />{[[0, "#E8C0C8"], [80, "#C8202A"], [440, "#F4F0E4"]].map(([a, c], i) => <R key={i} x={(a as number) - 20} y={1100} w={40} h={50} f={c as string} k={4} r={6} />)}
    {/* thùng túi lộc */}<g transform="translate(860 1520)"><P d="M-150 0 V-160 H150 V0Z" f="#C8A060" w={8} /><Chu x={0} y={-60} s={34} c="#5A3A1A" a="middle" b={800}>KẸO LẠC</Chu>{vach(7).map((_, i) => <TuiLoc key={i} x={-110 + i * 36} y={-160 - (i % 2) * 14} s={0.6} />)}</g>
    {has("thuyen") && <ThuyenGiay x={560} y={1640} s={1.1} />}
    {has("nu") && <Ng who="nu" x={880} y={1600} size={560} p="hold" seed={4} flip />}
  </g><Oi k={0.35} c="#0A1418" /></g>;
};

/* ---------- Nhà bà Sen ---------- */
const CNha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), ngay = has("ngay"), f = useCurrentFrame();
  return <g><g transform={has("gan") ? "translate(540 1000) scale(1.35) translate(-540 -1000)" : undefined}>
    <rect x={-300} y={-300} width={1680} height={1700} fill={ngay ? "#C8B494" : "#6A5444"} /><path d={`M-300 120 H1380`} stroke={LN} strokeWidth={9} />{vach(9).map((_, i) => <path key={i} d={`M${-260 + i * 180} 120 V1400`} stroke={ngay ? "#B09A78" : "#58443A"} strokeWidth={10} />)}
    {/* cửa sổ ra bến */}<R x={620} y={360} w={400} h={420} f={ngay ? "#BFE0EA" : "#121A36"} k={10} /><svg x={620} y={360} width={400} height={420}><g transform="translate(-620 -360)"><Troi g={ngay ? "ngay" : "dem"} y={620} /><NuiDa g={ngay ? "ngay" : "dem"} y={620} s={0.5} /><Song g={ngay ? "ngay" : "dem"} y={620} y1={800} tx={820} n={6} /><g transform="translate(820 740) scale(0.3)"><Do x={0} y={0} den /></g></g></svg>{[720, 820, 920].map((a) => <path key={a} d={`M${a} 360 V780`} stroke={LN} strokeWidth={10} />)}
    {/* bóng đèn tròn */}{!ngay && <g><path d="M300 -300 V160" stroke={LN} strokeWidth={4} /><Quang x={300} y={190} r={700} k={1.2} c="#FFC070" /><circle cx={300} cy={190} r={34} fill="#FFF4C8" stroke={LN} strokeWidth={5} /></g>}
    {/* bàn thờ nhỏ, ảnh, nón, mái chèo dựng */}<P d="M-120 480 H300 V520 H-120Z" f="#7A3A22" w={7} /><R x={-40} y={300} w={110} h={150} f="#E8E0D0" k={6} /><R x={110} y={330} w={100} h={120} f="#C8B898" k={6} /><circle cx={160} cy={380} r={26} fill="#8A7A68" /><path d="M20 470 v-30 M60 470 v-40" stroke="#C8202A" strokeWidth={5} />
    <path d="M460 300 L560 380" stroke={LN} strokeWidth={4} /><ellipse cx={520} cy={430} rx={90} ry={34} fill="#E8D49A" stroke={LN} strokeWidth={6} /><MaiCheo x={1120} y={600} r={8} s={1.4} />
    <rect x={-300} y={1400} width={1680} height={1000} fill={ngay ? "#8A6A4A" : "#3A2A22"} stroke={LN} strokeWidth={9} />
    {/* chõng tre, hòm gỗ */}<P d="M-200 1440 H560 V1480 H-200Z" f="#C8A060" w={8} />{vach(9).map((_, i) => <path key={i} d={`M${-180 + i * 84} 1440 v40`} stroke="#9A7A40" strokeWidth={5} />)}
    {has("hom") && <g transform="translate(840 1560)"><P d="M-190 0 V-210 H190 V0Z" f="#7A4A2A" w={9} /><path d="M-190 -140 H190" stroke="#5A321A" strokeWidth={8} /><R x={-24} y={-170} w={48} h={50} f={KIM2} k={5} /><P d={`M-200 -210 L-180 ${-420 + Math.sin(f / 40) * 2} H180 L200 -210Z`} f="#8A5A32" w={9} /><R x={-150} y={-250} w={130} h={36} f="#F4ECD8" k={4} /><R x={30} y={-240} w={110} h={30} f="#E8D8A8" k={4} /></g>}
  </g><Oi k={ngay ? 0.2 : 0.42} c="#140A06" /></g>;
};
const KIM2 = "#D8B45A";

/* ---------- Hồi tưởng (màu nâu cũ) ---------- */
const CHoi: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return <g><g transform={has("gan") ? "translate(500 1300) scale(1.4) translate(-500 -1300)" : undefined}>{has("xe") ? <g><Troi g="som" y={1000} /><NuiDa g="som" y={960} s={1} /><rect x={-300} y={960} width={1680} height={1400} fill="#B8A88A" stroke={LN} strokeWidth={9} /><path d="M-300 1180 H1380 V1420 H-300Z" fill="#6A6460" stroke={LN} strokeWidth={8} /><path d="M-300 1300 H1380" stroke="#E8E0C8" strokeWidth={8} strokeDasharray="60 40" />
      {/* xe khách */}<g transform="translate(700 1300)"><ellipse cy={10} rx={460} ry={30} fill="#000" opacity={0.25} /><P d="M-440 0 V-420 Q-440 -460 -400 -460 H420 Q460 -460 460 -400 V0Z" f="#E8E4DC" w={10} /><P d="M-440 -180 H460 V-120 H-440Z" f="#3E7AB8" w={6} />{vach(6).map((_, i) => <R key={i} x={-400 + i * 140} y={-420} w={120} h={170} f="#4A5A6E" k={6} r={6} />)}<R x={360} y={-320} w={80} h={300} f="#3A4A5E" k={6} />{[-280, 300].map((a) => <g key={a}><circle cx={a} cy={0} r={60} fill="#22222A" stroke={LN} strokeWidth={8} /><circle cx={a} cy={0} r={24} fill="#A8A8B4" /></g>)}<Chu x={0} y={-200} s={36} c="#1E2A4A" a="middle" b={800}>NINH BÌNH - HÀ NỘI</Chu></g>
      <g transform="translate(150 1060) scale(0.5)"><Ng who="senTre" x={0} y={0} size={520} seed={3} e="sad" /></g></g>
    : <g><rect x={-300} y={-300} width={1680} height={1700} fill="#8A6E52" /><R x={560} y={300} w={420} h={460} f="#D8C8A0" k={10} />{/* lũ trẻ ngoài cửa sổ */}<svg x={560} y={300} width={420} height={460}><rect width={420} height={460} fill="#E8D8B0" /><g transform="translate(0 0)">{[[100, 560, "be1"], [240, 580, "be2"], [360, 570, "be1"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={420} p={i === 1 ? "point" : "wave"} e="happy" seed={i + 6} flip={i === 2} />)}</g></svg>{[700, 840].map((a) => <path key={a} d={`M${a} 300 V760`} stroke={LN} strokeWidth={10} />)}
      {has("om") && <g transform="translate(770 250)">{["CON ĐỒNG", "BÓNG!"].map((t, i) => <Chu key={i} x={0} y={i * 50 - Math.abs(Math.sin(f / 6)) * 8} s={44} c="#5A2A1A" a="middle" b={800}>{t}</Chu>)}</g>}
      <rect x={-300} y={1400} width={1680} height={1000} fill="#5A4636" stroke={LN} strokeWidth={9} />{/* giường tre, chiếu */}<P d="M-200 1380 H720 V1440 H-200Z" f="#B89050" w={8} /><P d="M-180 1340 H700 V1380 H-180Z" f="#D8C090" w={6} />{vach(10).map((_, i) => <path key={i} d={`M${-160 + i * 86} 1342 v36`} stroke="#B89A60" strokeWidth={4} />)}<path d="M-180 1440 V1620 M700 1440 V1620" stroke={LN} strokeWidth={16} /><ellipse cx={600} cy={1330} rx={70} ry={28} fill="#E8DCC0" stroke={LN} strokeWidth={5} /><R x={60} y={1300} w={120} h={40} f="#C8C0B0" k={5} r={8} /></g>}</g>
    {/* phủ màu nâu cũ + mép tối */}<rect x={-300} y={-300} width={1680} height={2600} fill="#8A5A2A" opacity={0.22} /><Oi k={0.6} c="#2A1A0A" />{vach(30).map((_, i) => <circle key={i} cx={r01(i, 1) * 1080} cy={(r01(i, 2) * 1920 + f * 3) % 1920} r={2} fill="#F4E8D0" opacity={0.25} />)}</g>;
};

export const TRONG_BG: Record<string, BgTap> = {
  hauDongCanhGa: { label: "Cánh gà đèn tuýp: gương trang điểm dán tờ kịch bản, giá áo trắng khăn đỏ, thùng KẸO LẠC túi lộc, khe phông thấy đèn tím. Người ngồi y≈1600", variants: tach({ "gan": "phóng gần bàn gương", "thuyen": "thuyền giấy lộc trên sàn", "nu": "chị Nụ đứng buộc túi bên phải (vẽ sẵn)", "koKb": "gương không có tờ kịch bản" }), render: (v) => <CCanhGa variant={v} /> },
  hauDongNha: { label: "Nhà bà Sen bên bến: bóng đèn tròn, cửa sổ nhìn ra bến có con đò, bàn thờ nhỏ, nón, mái chèo dựng, chõng tre. Người ngồi trên chõng y≈1500", variants: tach({ "hom": "hòm gỗ mở bên phải", "ngay": "ban ngày", "gan": "phóng gần" }), render: (v) => <CNha variant={v} /> },
  hauDongHoi: { label: "Hồi tưởng màu nâu cũ: buồng có giường tre, cửa sổ lũ trẻ trêu (om: chữ CON ĐỒNG BÓNG!) · xe: xe khách NINH BÌNH - HÀ NỘI bên đường, bà Sen nhỏ phía xa", variants: tach({ "om": "chữ lũ trẻ réo", "xe": "bến xe khách", "gan": "phóng gần giường" }), render: (v) => <CHoi variant={v} /> },
};
