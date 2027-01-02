import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, CayNhan, Chieu, Chu, DenOng, DienThoaiClip, gioOf, GocNhan, Khoi, LN, MamLe, MayXuc, Oi, P, Quang, R, r01, toiOf, Troi, TuongThap, useHas, VachVoi } from "./OngDoiChung";
import { Ng, Roi, useNoi } from "./OngDoiNguoi";

/* ================= CHỢ QUÊ: lều bạt xanh, mẹt rau, rổ nhãn khô của bà Ngư không ai mua; tiền cảnh điện thoại phát clip canh hầu ================= */
const CCho: React.FC<{ variant?: string }> = ({ variant }) => {
  const f = useCurrentFrame(), has = useHas(variant);
  return <g><Troi g="ngay" y={700} mx={200} my={200} />
    {/* dãy lều bạt */}{[[-60, "#3A7AA8"], [300, "#C84A3A"], [660, "#3A8A5A"], [1020, "#E8A03A"]].map(([x, c], i) => <g key={i}><P d={`M${(x as number) - 200} 620 L${x} 520 L${(x as number) + 200} 620 V680 H${(x as number) - 200}Z`} f={c as string} w={6} /><path d={`M${(x as number) - 200} 680 ${Array.from({ length: 8 }).map((_, k) => `Q${(x as number) - 175 + k * 50} ${706 + Math.sin(f / 15 + k) * 3} ${(x as number) - 150 + k * 50} 680`).join(" ")}`} fill={c as string} stroke={LN} strokeWidth={4} />{[-190, 190].map((a) => <path key={a} d={`M${(x as number) + a} 680 V1100`} stroke={LN} strokeWidth={8} />)}</g>)}
    <rect x={-300} y={1080} width={1680} height={1300} fill="#B89A7A" /><path d="M-300 1080 H1380" stroke={LN} strokeWidth={6} />{Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={r01(i, 61) * 1100} cy={1100 + r01(i, 62) * 700} rx={40} ry={10} fill="#A88A6A" opacity={0.5} />)}
    {/* hàng bên: mẹt rau, cá, người bán */}{[[120, 1150, "#5AA040"], [420, 1140, "#E8C84A"], [960, 1150, "#C8502A"]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={110} ry={28} fill="#C8A060" stroke={LN} strokeWidth={5} />{Array.from({ length: 7 }).map((_, k) => <circle key={k} cx={-70 + k * 23} cy={-10 + (k % 2) * 8} r={14} fill={c as string} stroke={LN} strokeWidth={3} />)}</g>)}
    {[[60, 1110, "k2"], [480, 1100, "k5"], [1000, 1110, "k3"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={330} p="sit" seed={i * 3} flip={i === 2} />)}
    {/* mấy bà quay đi, ngoái nhìn */}{[[300, 1430, "k7"], [520, 1460, "k2"], [180, 1500, "k3"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={520} p="idle" back={i !== 1} e="angry" flip={i === 1} seed={i * 5} />)}
    {/* rổ nhãn khô của bà Ngư */}<g transform="translate(760 1640)"><ellipse cx={0} cy={6} rx={170} ry={30} fill="#000" opacity={0.25} /><P d="M-160 0 Q-170 -70 -140 -90 H140 Q170 -70 160 0Z" f="#C8A060" w={6} />{Array.from({ length: 10 }).map((_, k) => <path key={k} d={`M${-150 + k * 32} -88 L${-140 + k * 30} 0`} stroke="#9A7840" strokeWidth={3} />)}<ellipse cx={0} cy={-90} rx={150} ry={30} fill="#7A4A22" stroke={LN} strokeWidth={5} />{Array.from({ length: 22 }).map((_, k) => <circle key={k} cx={-130 + (k % 11) * 26} cy={-96 + Math.floor(k / 11) * 16} r={11} fill={k % 3 ? "#8A5A2A" : "#6A3E1E"} stroke={LN} strokeWidth={2} />)}<R x={-60} y={-160} w={120} h={46} f="#F4ECD8" k={4} r={4} /><Chu x={0} y={-128} s={24} c="#3A2A1A" a="middle" b={800}>Nhãn khô</Chu></g>
    {has("dt") && <DienThoaiClip x={190} y={1440} s={1.05} r={-10} />}
    <Bui n={10} c="#FFF4C8" o={0.45} /><Oi k={0.22} c="#2A1A0A" /></g>;
};

/* ================= TIỆM SỬA XE CỦA PHONG ở đầu làng: biển tự sơn, lốp treo, xe máy trên chân chống, máy bơm; vợ Phong ngồi rửa săm (vẽ sẵn) ================= */
export const XeMay: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#2A4A8A" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cx={0} cy={4} rx={190} ry={16} fill="#000" opacity={0.25} />{[-130, 130].map((a) => <g key={a}><circle cx={a} cy={-50} r={50} fill="#1A1A20" stroke={LN} strokeWidth={6} /><circle cx={a} cy={-50} r={20} fill="#9A9AA2" stroke={LN} strokeWidth={4} /></g>)}<P d="M-130 -50 L-60 -120 H80 L130 -50" f="none" w={10} /><P d="M-90 -110 Q-40 -170 60 -150 L90 -110Z" f={c} w={6} /><R x={-70} y={-170} w={130} h={26} f="#1A1A20" k={5} r={10} /><path d="M100 -120 L130 -200 M110 -200 H160" stroke={LN} strokeWidth={10} strokeLinecap="round" /><circle cx={150} cy={-180} r={14} fill="#FFE8A0" stroke={LN} strokeWidth={4} /></g>;
const CTiem: React.FC<{ variant?: string }> = ({ variant }) => {
  const f = useCurrentFrame(), has = useHas(variant);
  return <g><Troi g="ngay" y={600} mx={900} my={180} />
    {/* mái tôn, biển hiệu */}<rect x={-300} y={360} width={1680} height={1000} fill="#5A5A5E" /><P d="M-300 300 H1380 L1380 400 H-300Z" f="#8A9AA8" w={7} />{Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${-280 + i * 76} 300 V400`} stroke="#6A7A88" strokeWidth={6} />)}<R x={120} y={410} w={840} h={130} f="#1E5AA8" k={7} r={6} /><Chu x={540} y={500} s={70} c="#FFF" a="middle" b={900} w={760}>SỬA XE PHONG</Chu><Chu x={540} y={530} s={22} c="#FFE27A" a="middle" b={700}>Vá săm · Thay dầu · Bơm hơi</Chu>
    {/* lốp treo, kệ đồ */}{[[60, 640], [170, 660], [960, 640]].map(([x, y], i) => <g key={i}><path d={`M${x} 560 V${y - 70}`} stroke={LN} strokeWidth={4} /><circle cx={x} cy={y} r={70} fill="none" stroke="#1A1A20" strokeWidth={26} /><circle cx={x} cy={y} r={70} fill="none" stroke={LN} strokeWidth={4} /></g>)}<R x={700} y={600} w={200} h={400} f="#3A3A40" k={6} />{[700, 800, 900].map((y) => <path key={y} d={`M700 ${y} H900`} stroke={LN} strokeWidth={6} />)}{[[730, 680, "#C83A2A"], [790, 690, "#3A8A5A"], [850, 680, "#E8A03A"], [740, 780, "#E8E8E8"], [820, 790, "#2A4A8A"]].map(([x, y, c], i) => <R key={i} x={x as number} y={y as number} w={40} h={(i % 2 ? 28 : 18) + 0} f={c as string} k={3} r={3} />)}
    <rect x={-300} y={1180} width={1680} height={1200} fill="#7A7A78" /><path d="M-300 1180 H1380" stroke={LN} strokeWidth={8} />{Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={100 + i * 180} cy={1300 + (i % 3) * 120} rx={70} ry={18} fill="#2A2A2E" opacity={0.35} />)}
    <XeMay x={500} y={1260} s={1.1} />
    {/* máy bơm hơi */}<g transform="translate(960 1260)"><R x={-70} y={-120} w={140} h={120} f="#C83A2A" k={6} r={10} /><circle cx={-30} cy={0} r={18} fill="#1A1A20" /><circle cx={40} cy={0} r={18} fill="#1A1A20" /><path d="M70 -80 Q140 -40 120 60" stroke="#1A1A20" strokeWidth={8} fill="none" /></g>
    {/* vợ Phong ngồi ghế nhựa rửa săm trong chậu, bụng bầu */}
    {has("vo") && <g><Roi who="vo" x={190} y={1600} s={1.5} ngoi e="sad" nhin={2} t={[110, 1560]} p={[270, 1560]} gt={-1} gp={1} /><g transform="translate(190 1620)"><ellipse cx={0} cy={-30} rx={120} ry={30} fill="#3A7AA8" stroke={LN} strokeWidth={5} /><ellipse cx={0} cy={-34} rx={100} ry={20} fill="#8AB8C8" /><path d={`M-80 -36 Q0 ${-60 + Math.sin(f / 10) * 6} 80 -36`} stroke="#1A1A20" strokeWidth={14} fill="none" /></g></g>}
    {/* tiền cảnh: chậu dầu, cờ lê */}<g transform="translate(940 1820)"><ellipse rx={130} ry={30} fill="#1A1A20" stroke={LN} strokeWidth={5} /><ellipse rx={110} ry={20} fill="#3A2A1A" /></g><path d="M40 1840 l120 -40 M150 1790 l14 14 M30 1830 l12 14" stroke="#9A9AA2" strokeWidth={12} strokeLinecap="round" />
    <Oi k={0.25} c="#1A1A1A" /></g>;
};

/* ================= HỒI ỨC 1986 (màu nâu cũ): vườn nhãn khi chưa có đền mới =================
 * tuong: tượng Ông đặt tạm trên bàn dưới gốc nhãn, người làng chắp tay · don: ông nội chỉ, dọn đất · ganh: ông bà gánh gạch */
const CXua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return <g><Troi g="ngay" y={900} mx={800} my={240} />
    <rect x={-300} y={-300} width={1680} height={1300} fill="#E8D2A8" opacity={0.55} />
    <path d="M-300 900 Q300 870 1380 900 V1000 H-300Z" fill="#B8A07A" />
    <rect x={-300} y={980} width={1680} height={1400} fill="#B89870" /><path d="M-300 980 H1380" stroke={LN} strokeWidth={6} />{Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${r01(i, 71) * 1100} ${1000 + r01(i, 72) * 800} l-8 -24 M${r01(i, 71) * 1100} ${1000 + r01(i, 72) * 800} l8 -24`} stroke="#8A7A50" strokeWidth={4} />)}
    {[[120, 1020, 0.62], [360, 1010, 0.6], [600, 1016, 0.62], [840, 1012, 0.6]].map(([x, y, s], i) => <CayNhan key={i} x={x} y={y} s={s} g="ngay" k={i} xua />)}
    {has("tuong") && <g><g transform="translate(360 1180)"><R x={-110} y={-20} w={220} h={24} f="#7A5A3A" k={6} />{[-90, 90].map((a) => <path key={a} d={`M${a} 0 V120`} stroke={LN} strokeWidth={12} />)}<P d="M-36 -20 Q-44 -130 0 -150 Q44 -130 36 -20Z" f="#EAE2D0" w={5} /><path d="M-30 -80 H30" stroke="#C8A050" strokeWidth={7} /><circle cx={0} cy={-172} r={24} fill="#D8B890" stroke={LN} strokeWidth={4} /><path d="M-26 -186 Q0 -214 26 -186 Q0 -196 -26 -186Z" fill="#EAE2D0" stroke={LN} strokeWidth={3} /><P d="M-60 -10 H-20 L-26 -40 H-54Z" f="#A88A5A" w={4} />{[-46, -36].map((a) => <path key={a} d={`M${a} -40 V-80`} stroke="#8A4A2A" strokeWidth={3} />)}<Khoi x={-40} y={-80} h={200} o={0.3} /></g>{[[160, 1450, "x1"], [560, 1460, "x2"], [700, 1420, "baXua"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={460} p="bow" seed={i * 3} flip={(x as number) > 400} />)}</g>}
    {has("don") && <g><Roi who="ongNoi" x={330} y={1640} s={1.55} e="determined" nhin={3} t={[250, 1470]} p={[560, 1120]} gt={-1} gp={-1} /><Ng who="baXua" x={780} y={1640} size={600} p="hold" them={{ prop: "choiDot" }} seed={2} flip /><g transform="translate(620 1200)">{Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={r01(i, 81) * 200 - 100} cy={r01(i, 82) * 40} rx={18} ry={7} fill="#8A7A50" />)}</g></g>}
    {has("ganh") && <g>{[[330, 1620, "ongNoi", 0], [740, 1680, "baXua", 1]].map(([x, y, w, i]) => <Ng key={i as number} who={w as string} x={x as number} y={y as number} size={640} p="hold" them={{ prop: "ganh" }} seed={(i as number) * 4} flip={i === 1} />)}{[[180, 1600], [480, 1600], [600, 1660], [890, 1660]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><P d="M-50 0 Q-56 -40 -40 -50 H40 Q56 -40 50 0Z" f="#B8A070" w={4} />{[0, 1, 2].map((k) => <R key={k} x={-36 + k * 24} y={-70} w={22} h={22} f="#A86A4A" k={3} />)}</g>)}<g transform="translate(560 1160)">{Array.from({ length: 5 }).map((_, k) => Array.from({ length: 4 - (k > 2 ? 1 : 0) }).map((_, j) => <R key={`${k}-${j}`} x={-120 + j * 60 + (k % 2) * 30} y={-k * 26} w={58} h={24} f="#A86A4A" k={3} />))}</g></g>}
    {/* phủ màu nâu cũ, vệt phim, hạt */}<rect x={-300} y={-300} width={1680} height={2600} fill="#C8A070" opacity={0.2} />{Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={r01(i + f, 91) * 1080} cy={r01(i + f, 92) * 1920} r={1.6} fill="#3A2A1A" opacity={0.4} />)}<path d={`M${200 + (f % 7) * 40} 0 V1920`} stroke="#F4E8C8" strokeWidth={2} opacity={0.25} />
    <Oi k={0.6} c="#3A2410" /></g>;
};

/* ================= RẠP LỄ ĐỘNG THỔ trong vườn (rằm tháng Chạp, sáng): đứng dưới mái rạp nhìn về tường đền =================
 * chiếu hoa đỏ trải sát vạch vôi, mâm lễ, gốc nhãn đầu hàng bị cưa bên trái, máy xúc đỗ ngoài ngõ bên phải sau rào tre. */
const NenRap: React.FC<{ g: "ngay" | "som" }> = ({ g }) => { const f = useCurrentFrame(); return <g><Troi g={g} y={820} mx={860} my={260} /><DenOng x={560} y={1090} s={0.58} g={g} bac={false} /><TuongThap x0={-200} x1={1280} y={1150} g={g} h={140} />
  {[[360, 1176], [590, 1176], [820, 1176]].map(([x, y], i) => <CayNhan key={i} x={x} y={y} s={0.66} g={g} k={i + 1} />)}<GocNhan x={130} y={1190} s={0.62} g={g} />
  {/* rào tre, ngõ, máy xúc bên phải */}<rect x={900} y={1120} width={500} height={120} fill="#B89A70" />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${920 + i * 22} 1260 V1110`} stroke="#8A7A40" strokeWidth={6} />)}<MayXuc x={1060} y={1210} s={0.42} flip khoi />
  <rect x={-300} y={1200} width={1680} height={1200} fill="#A8744A" /><path d="M-300 1200 H1380" stroke={LN} strokeWidth={6} />{Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={r01(i, 101) * 1100} cy={1220 + r01(i, 102) * 680} rx={12} ry={5} fill={["#C8A048", "#8A6A30"][i % 2]} transform={`rotate(${r01(i, 103) * 180} ${r01(i, 101) * 1100} ${1220 + r01(i, 102) * 680})`} />)}
  {/* vạch vôi chạy chéo qua vườn, chiếu trải sát */}<VachVoi d="M-200 1330 L1280 1290" w={20} />
  <Chieu x={540} y={1350} w={820} h={230} /><MamLe x={800} y={1470} s={0.75} />
  {f < 0 && null}</g>; };
const MaiRap2: React.FC = () => { const f = useCurrentFrame(); return <g><P d="M-300 -300 H1380 V190 H-300Z" f="#F4F0E4" w={7} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-200 + i * 150} -300 L${-160 + i * 140} 190`} stroke="#E0D8C4" strokeWidth={5} />)}<path d={`M-300 190 ${Array.from({ length: 14 }).map((_, i) => `Q${-260 + i * 120} ${246 + Math.sin(f / 18 + i) * 4} ${-200 + i * 120} 190`).join(" ")}`} fill="#C8281C" stroke={LN} strokeWidth={5} />{[20, 1060].map((x) => <g key={x}><path d={`M${x} 190 V1920`} stroke={LN} strokeWidth={30} /><path d={`M${x} 190 V1920`} stroke="#C8A060" strokeWidth={20} /></g>)}</g>; };
const CRap: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has) === "som" ? "som" : "ngay", noi = useNoi("Rap", variant);
  return <g><g transform={has("gan") ? "translate(540 1400) scale(1.3) translate(-540 -1400)" : undefined}><NenRap g={g} />
    {/* sập hầu nhỏ đầu chiếu: hầu dâng hai bên, cung văn bên chiếu */}
    {has("hau") && <g><Ng who="hd1" x={380} y={1450} size={360} p="sit" seed={3} /><Ng who="hd2" x={720} y={1450} size={360} p="sit" flip seed={5} /><Ng who="cv" x={890} y={1520} size={400} p="sit" flip seed={7} /></g>}
    {/* khách hai mép chiếu */}
    {has("dam") && [[110, 1640, "k1"], [220, 1700, "k3"], [900, 1640, "k8"], [990, 1700, "k6"], [60, 1780, "k4"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={420} p="sit" flip={(x as number) > 540} seed={i * 4} e={has("im") ? "surprised" : "neutral"} />)}
    {/* ông Tảo đọc giấy ở chiếu trên (vẽ sẵn khi cần) */}
    {has("tao") && <g><Roi who="taoGiay" x={300} y={1520} s={1.1} ngoi e="neutral" dau={has("gat") ? 8 : 0} nhin={-2} t={[230, 1440]} p={[310, 1440]} gt={-1} gp={1} /><g transform="translate(270 1440)"><rect x={-40} y={-70} width={80} height={80} fill="#EAD9A6" stroke={LN} strokeWidth={3} /><circle cx={16} cy={-10} r={10} fill="none" stroke="#D02A1A" strokeWidth={2.4} />{[-56, -46, -36, -26].map((y) => <path key={y} d={`M-30 ${y} H24`} stroke="#5A4A8A" strokeWidth={2} />)}</g></g>}
    {/* bà Mến nói (vẽ sẵn, noi) */}
    {has("men") && <Roi who="baMen" x={300} y={1760} s={1.6} ngoi e="determined" o={noi} nhin={3} />}
    </g><MaiRap2 /><Bui n={12} c="#FFF8E0" o={0.5} /><Oi k={0.2} c="#2A1A0A" /></g>;
};

export const LANG_BG: Record<string, BgTap> = {
  ongDoiCho: { label: "Chợ quê: lều bạt, mẹt rau, mấy bà quay đi; rổ nhãn khô của bà Ngư (y≈1640) không ai mua; người ngồi y≈1700", outdoor: true, variants: { dt: "tiền cảnh trái: điện thoại phát clip canh hầu, chữ \"NHÀ LẤN ĐẤT THÁNH\"" }, render: (v) => <CCho variant={v} /> },
  ongDoiTiem: { label: "Tiệm sửa xe của Phong ở đầu làng: biển SỬA XE PHONG, lốp treo, xe máy trên chân chống, máy bơm; người đứng y≈1750", outdoor: true, variants: { vo: "vợ Phong bụng bầu ngồi rửa săm trong chậu bên trái (vẽ sẵn)" }, render: (v) => <CTiem variant={v} /> },
  ongDoiXua: { label: "Hồi ức năm 1986, màu nâu cũ: vườn nhãn khi chưa có đền mới", outdoor: true, variants: { tuong: "tượng Ông đặt tạm dưới gốc nhãn, người làng vái", don: "ông nội chỉ tay dọn chỗ, bà quét", ganh: "ông bà gánh gạch, gạch xếp đống" }, render: (v) => <CXua variant={v} /> },
  ongDoiRap: { label: "Rạp lễ động thổ trong vườn (rằm tháng Chạp): mái rạp trắng diềm đỏ, chiếu hoa sát vạch vôi, mâm lễ, gốc nhãn cưa bên trái, máy xúc ngoài ngõ bên phải; người ngồi y≈1500–1800, đứng y≈1700", outdoor: true,
    variants: { ngay: "sáng (mặc định)", som: "sớm", hau: "hầu dâng hai bên, cung văn (vẽ sẵn)", dam: "khách ngồi hai mép chiếu", im: "(với dam) khách sững người", tao: "ông Tảo ngồi đọc giấy (vẽ sẵn)", gat: "(với tao) ông Tảo gật đầu", men: "bà Mến ngồi nói (vẽ sẵn, noi)", noi: "người vẽ sẵn nói", gan: "gần" }, render: (v) => <CRap variant={v} /> },
};
export { Khoi, Quang };
