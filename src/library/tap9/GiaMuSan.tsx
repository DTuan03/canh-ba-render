import React from "react";
import { useCurrentFrame } from "remotion";
import type { Expression, Pose } from "../Character";
import type { BgTap } from "./kieu";
import { BanLe, Bui, Cay, Chau, Chu, DaiToi, DenChieu, DenCo, DenLong, Flycam, gioOf, Khoi, len, LN, MayQuay, Nui, Oi, P, Quang, R, r01, SanGach, toiOf, Troi, useHas, type Gio } from "./GiaMuChung";
import { KinhRam, La, Ng, Roi, useNoi } from "./GiaMuNguoi";

/* SÂN ĐỀN CÔ (giaMuSan): đứng ở bậc đá trên cùng nhìn vào đền. Bàn lễ, chậu nước:
 *   cu   = chỗ cũ, sát mép bậc (bàn giữa-phải gần máy, chậu bên trái hai bước)
 *   giua = đã dời ra giữa sân, dưới đèn chiếu của đội quay (đêm rằm tháng Sáu)
 *   do   = bàn đổ, chậu lật giữa sân, nước loang
 * Mép bậc đá trên cùng chạy ngang đáy khung. */
const DAM_T: [string, number, number, number][] = [["k1", 70, 1190, 420], ["k3", 170, 1180, 400], ["k5", 260, 1200, 420], ["k2", 30, 1300, 520], ["k6", 150, 1320, 540]];
const DAM_P: [string, number, number, number][] = [["k4", 830, 1190, 410], ["k7", 940, 1180, 420], ["k8", 1040, 1200, 420], ["k2", 1080, 1320, 540], ["k1", 960, 1320, 520]];
const Dam: React.FC<{ ben: "t" | "p"; e: Expression; p: Pose; gan?: boolean; lui?: number }> = ({ ben, e, p, gan, lui = 0 }) => <g>{(ben === "t" ? DAM_T : DAM_P).filter((_, i) => gan || i < 3).map(([w, x, y, s], i) => <Ng key={i} who={w} x={x + (ben === "t" ? -lui : lui) * (i + 1) * 0.4} y={y} size={s} e={i % 3 === 2 && e === "angry" ? "surprised" : e} p={i % 2 === 0 ? p : p === "point" ? "wave" : p} flip={ben === "p"} seed={i * 5 + (ben === "t" ? 0 : 3)} />)}</g>;
/** sập hầu nhỏ ở hậu cảnh phải: màn đỏ, chiếu, thanh đồng giữa, hầu dâng hai bên, cung văn ngồi cạnh */
const SapXa: React.FC<{ phu?: boolean; vang?: boolean }> = ({ phu, vang }) => <g><R x={760} y={900} w={300} h={180} f="#8A1E1E" k={5} /><path d="M760 900 Q910 950 1060 900" stroke="#F2C84A" strokeWidth={8} fill="none" /><R x={740} y={1080} w={340} h={56} f="#8A5A32" k={6} /><P d="M752 1080 H1068 L1050 1050 H770Z" f="#E8C87E" w={5} />{!vang && <Ng who={phu ? "nhuPhu" : "nhu"} x={910} y={1072} size={300} p="sit" seed={2} />}<Ng who="hd1" x={810} y={1076} size={250} p="sit" seed={4} /><Ng who="hd2" x={1010} y={1076} size={250} p="sit" flip seed={6} /><Ng who="cv" x={1080} y={1150} size={270} p="sit" flip seed={8} /><Quang x={910} y={1000} r={200} k={0.5} c="#FFE08A" /></g>;
/** nền sân: trời, núi, đền, đèn lồng, sân gạch, mép bậc */
const NenSan: React.FC<{ g: Gio; sap?: boolean; phu?: boolean; vangSap?: boolean }> = ({ g, sap, phu, vangSap }) => { const toi = toiOf(g); return <g><Troi g={g} y={900} mx={250} my={240} /><Nui g={g} y={900} s={0.8} /><Cay x={-30} y={1090} s={0.95} g={g} k={1} /><Cay x={1110} y={1090} s={0.9} g={g} k={2} />
  {/* nhà khách mới xây bên trái */}<g><R x={-40} y={880} w={180} h={200} f={toi ? "#3E4E4A" : "#E8E0CC"} k={6} /><P d="M-60 880 L50 800 L160 880Z" f={toi ? "#2A3A34" : "#B84A3A"} w={6} />{[0, 70].map((a) => <R key={a} x={a - 10} y={940} w={44} h={60} f={toi ? "#E8D488" : "#7EB8C8"} k={4} />)}</g>
  <DenCo x={540} y={1090} s={0.76} g={g} />{[[110, 600, 0], [320, 540, 1], [760, 540, 2], [970, 600, 3]].map(([x, y, i]) => <DenLong key={i} x={x} y={y} s={0.75} i={i} day={60} />)}<path d="M-100 520 Q320 600 540 520 Q760 600 1180 520" stroke={LN} strokeWidth={4} fill="none" />
  <SanGach y={1090} g={g} />{sap && <SapXa phu={phu} vang={vangSap} />}
  {/* lư hương đá, chum nước, cột cờ */}<g transform="translate(540 1150) scale(0.7)"><P d="M-60 0 H60 L50 -50 H-50Z" f="#8A9490" w={6} /><P d="M-70 -50 H70 L60 -110 H-60Z" f="#A8B0AC" w={6} />{[-20, 0, 20].map((a) => <path key={a} d={`M${a} -110 V-150`} stroke="#C83A2A" strokeWidth={5} />)}<Khoi x={0} y={-150} h={240} o={0.3} /></g>
  <g transform="translate(190 1150)"><P d="M-50 0 Q-70 -60 -40 -100 H40 Q70 -60 50 0Z" f={toi ? "#4A3A30" : "#9A5A3A"} w={6} /><ellipse cx={0} cy={-100} rx={40} ry={10} fill="#5ABCC8" stroke={LN} strokeWidth={5} /></g>
  {/* mép bậc đá trên cùng (đứng trên bậc thứ mười chín nhìn vào) */}<P d="M-300 1880 H1380 V2240 H-300Z" f={toi ? "#5A6A6A" : "#A8B4B0"} w={8} /><path d="M-300 1900 H1380" stroke={toi ? "#7A8A8A" : "#D8E2DE"} strokeWidth={8} />{[120, 420, 760].map((x) => <path key={x} d={`M${x} 1890 q30 20 70 8`} stroke="#5E8A4A" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>; };

/** CHÚ ĐẢN NẰM SẤP giữa sân (nhìn từ sau, không thấy mắt), kính văng */
const ChuNga: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g><Ng who="danBacTran" x={x} y={y} size={560 * s} p="flail" back r={-78} seed={3} /><g transform={`translate(${x + 300 * s} ${y + 30 * s}) scale(${1.1 * s}) translate(-100 -88)`}><KinhRam r={160} /></g></g>;
const CSan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "ram"), toi = toiOf(g), gan = has("gan"), chi = has("chi"), quay = has("quay");
  const vt = has("cu") ? "cu" : has("giua") ? "giua" : has("do") ? "do" : has("va") ? "va" : has("khieng") ? "khieng" : "khong";
  const e: Expression = chi ? "angry" : has("ngac") ? "surprised" : has("quyRap") ? "sad" : "neutral", p: Pose = chi ? "point" : has("ngac") ? "scared" : "idle";
  const noi = useNoi("San", variant);
  return <g><g transform={gan ? "translate(540 1300) scale(1.3) translate(-540 -1300)" : undefined}><NenSan g={g} sap={has("sap")} phu={has("phu")} vangSap={has("coDi") || has("doDay")} />
    {quay && <g><Flycam x={300} y={640} s={0.9} /><DenChieu x={960} y={1340} s={0.8} tx={500} ty={1290} bat={toi} /><DenChieu x={120} y={1330} s={0.75} tx={470} ty={1290} bat={toi} /></g>}
    {has("dam") && <g><Dam ben="t" e={e} p={p} gan={!has("thua")} lui={has("coDi") ? 60 : 0} /><Dam ben="p" e={e} p={p} gan={!has("thua")} lui={has("coDi") ? 60 : 0} /></g>}
    {has("quyRap") && <g>{[[90, 1230], [230, 1250], [380, 1240], [700, 1240], [850, 1250], [990, 1230], [160, 1380], [900, 1380]].map(([x, y], i) => <Ng key={i} who={["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"][i]} x={x} y={y} size={y > 1300 ? 520 : 400} p="bow" e="happy" seed={i * 3} />)}</g>}
    {/* bàn, chậu */}
    {vt === "cu" && <g><BanLe x={680} y={1650} s={0.95} toi={toi} /><Chau x={260} y={1730} s={0.95} sang={toi} /></g>}
    {vt === "giua" && <g><BanLe x={620} y={1300} s={0.6} toi={toi} /><Chau x={420} y={1330} s={0.6} sang={toi} /></g>}
    {vt === "va" && <g><g transform={`rotate(${len(f, 10, 40, 0, -16)} 620 1300)`}><BanLe x={620} y={1300} s={0.6} toi={toi} /></g><Chau x={420 + len(f, 20, 50, 0, -20)} y={1330} s={0.6} sang /></g>}
    {vt === "do" && <g><BanLe x={600} y={1310} s={0.62} lat toi={toi} /><Chau x={440} y={1330} s={0.62} do /></g>}
    {vt === "khieng" && <g><g transform={`translate(${len(f, 0, 150, 120, 0)} ${len(f, 0, 150, 200, 0)})`}><BanLe x={600} y={1360} s={0.66} toi={toi} /><Ng who="tho1" x={420} y={1400} size={420} p="hold" seed={2} /><Ng who="tho2" x={790} y={1400} size={420} p="hold" flip seed={5} /></g><g transform={`translate(${len(f, 0, 150, -60, 0)} 0)`}><Ng who="tho2" x={240} y={1500} size={480} p="hold" seed={7} them={{ shirt: "#4A8A6A" }} /><Chau x={300} y={1430} s={0.55} /></g></g>}
    {quay && <MayQuay x={850} y={1560} s={0.8} lat />}
    {/* người vẽ sẵn */}
    {has("nga") && <ChuNga x={760} y={1430} s={0.9} />}
    {has("voc8") && <g><Roi who="danTran" x={470} y={1800} s={1.5} quy mat="nham" e="sad" t={[420, 1470]} p={[500, 1470]} gt={-1} gp={1} /><Quang x={470} y={1470} r={160} k={0.5} c="#E8FFFF" /></g>}
    {has("lenBan") && <Ng who="danTran" x={560} y={1500} size={560} back seed={2} />}
    {has("vocKhong") && <g><Roi who="danBacTran" x={330} y={1640} s={1.6} quy e="sad" kinh t={[210, 1650]} p={[400, 1656]} gt={-1} gp={1} dau={8} cui={18} /><path d="M160 1666 q50 -10 100 0 M330 1672 q50 -8 100 0" stroke="#8A6A5A" strokeWidth={4} fill="none" opacity={0.6} /></g>}
    {has("va2") && <Roi who="danBacTran" x={520 + len(f, 0, 40, -60, 0)} y={1440} s={1.05} ng={len(f, 10, 40, 0, 22)} e="surprised" kinh t={[430, 1250]} p={[590, 1230]} gt={1} gp={-1} />}
    {has("tueDo") && <g><Roi who="danMu" x={600} y={1520} s={1.2} ngoi e="sad" mat="duc" nhin={-5} t={[460, 1430]} p={[700, 1400]} /><Roi who="tue" x={760} y={1600} s={1.25} quy e="cry" mat="khoc" t={[650, 1400]} p={[720, 1340]} gt={1} gp={1} flip /></g>}
    {has("coDi") && <g><Roi who="nhu" x={540} y={1360 + len(f, 0, 160, 0, 160)} s={0.95 + len(f, 0, 160, 0, 0.25)} e="determined" /><Ng who="duc" x={880} y={1420} size={520} e="surprised" p="idle" flip seed={4} /></g>}
    {has("doDay") && <g><Roi who="nhu" x={420} y={1560} s={1.35} e="sad" o={noi} p={[600, 1380]} gp={1} /><Roi who="danMu" x={680} y={1600} s={1.3} quy e="sad" mat="duc" nhin={-5} t={[610, 1390]} gt={1} /></g>}
    {has("giang") && <g><Roi who="duc" x={380} y={1700} s={1.4} e="angry" t={[520, 1320]} p={[560, 1350]} gt={1} gp={1} ng={-6} /><Roi who="quay" x={760} y={1700} s={1.4} e="determined" t={[600, 1330]} p={[640, 1360]} gt={-1} gp={-1} ng={6} them={{ prop: undefined }} /><g transform="translate(580 1330)"><R x={-60} y={-40} w={120} h={70} f="#26282E" k={6} r={8} /><circle cx={70} cy={-6} r={24} fill="#3A3E48" stroke={LN} strokeWidth={5} /><circle cx={70} cy={-6} r={11} fill="#4A7AC8" /><circle cx={-44} cy={-22} r={6} fill={f % 30 < 15 ? "#FF3A2A" : "#6A1A14"} /></g></g>}
    {has("vung") && <g><ellipse cx={540} cy={1640} rx={460} ry={110} fill="#7ED0DC" opacity={0.4} stroke="#BFF0F4" strokeWidth={4} />{[0, 1].map((i) => <ellipse key={i} cx={540} cy={1640} rx={80 + ((f * 2 + i * 90) % 260)} ry={18 + ((f * 2 + i * 90) % 260) / 5} fill="none" stroke="#E8FFFF" strokeWidth={3} opacity={1 - ((f * 2 + i * 90) % 260) / 260} />)}<g transform="translate(860 1700) scale(1.3) translate(-100 -88)"><KinhRam r={190} /></g></g>}
    </g>
    {toi && <Bui n={10} c="#C8FFE8" o={0.4} />}<Oi k={toi ? 0.42 : 0.2} /></g>;
};

/** CANH HẦU trên sập (gần): màn đỏ thêu, thanh đồng giữa, hầu dâng ngồi hai bên, cung văn ngồi cạnh chiếu gảy đàn; khách ngồi quay lưng mép dưới */
const CHau: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(), phu = has("phu"); return <g><R x={-300} y={-300} w={1680} h={2600} f="#0A2226" k={0} />
  <R x={-40} y={420} w={1160} h={820} f="#7A1A1E" k={8} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-40 + i * 145} 420 V1240`} stroke="#5A1014" strokeWidth={6} />)}<path d="M-40 420 Q540 560 1120 420" stroke="#F2C84A" strokeWidth={14} fill="none" /><path d="M-40 470 Q540 610 1120 470" stroke="#F2C84A" strokeWidth={5} fill="none" />{[200, 540, 880].map((x) => <g key={x}><circle cx={x} cy={780} r={60} fill="none" stroke="#F2C84A" strokeWidth={5} opacity={0.6} /><path d={`M${x - 40} 780 q40 -50 80 0 q-40 50 -80 0`} stroke="#F2C84A" strokeWidth={4} fill="none" opacity={0.6} /></g>)}
  {[[150, 380], [930, 380]].map(([x, y], i) => <DenLong key={i} x={x} y={y} s={1.1} i={i} day={120} />)}
  <R x={-80} y={1240} w={1240} h={140} f="#8A5A32" k={8} /><path d="M-80 1280 H1160" stroke="#6A3E22" strokeWidth={5} /><P d="M-40 1240 H1120 L1080 1170 H0Z" f="#E8C87E" w={7} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${40 + i * 92} 1172 L${10 + i * 100} 1240`} stroke={i === 1 || i === 10 ? "#C8281C" : "#B88E3A"} strokeWidth={i === 1 || i === 10 ? 12 : 4} />)}
  {/* mâm lễ trên sập */}<g transform="translate(540 1220)"><ellipse rx={110} ry={22} fill="#C8322A" stroke={LN} strokeWidth={6} />{[-50, -16, 18, 52].map((a, i) => <circle key={a} cx={a} cy={-22} r={20} fill={["#F2D04A", "#3ED2A8", "#F48AB0", "#F2D04A"][i]} stroke={LN} strokeWidth={5} />)}</g>
  <Ng who={phu ? "nhuPhu" : "nhu"} x={540} y={1200} size={760} p="sit" e="neutral" seed={3} /><Ng who="hd1" x={210} y={1220} size={600} p="sit" seed={5} /><Ng who="hd2" x={870} y={1220} size={600} p="sit" flip seed={7} />
  <Ng who="cv" x={1010} y={1560} size={700} p="sit" flip seed={9} />{[[60, 1700, "k3"], [250, 1740, "k1"], [470, 1720, "baMen"], [660, 1740, "toi"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={640} p="sit" back seed={i * 4} />)}
  <Quang x={540} y={900} r={460} k={0.6} c="#FFE29A" /><Khoi x={540} y={1170} h={500} o={0.22} />{f < 0 && null}<Oi k={0.45} /></g>; };

/** BÌA: đêm rằm, đèn chiếu trắng lạnh, chú ngã sấp giữa sân, bàn đổ, chậu lật, đám đông chỉ tay; mọi thứ quan trọng trên y≈1130 */
const CBia: React.FC = () => <g><Troi g="ram" y={640} mx={860} my={200} /><Nui g="ram" y={640} s={0.6} /><DenCo x={540} y={720} s={0.56} g="ram" /><SanGach y={720} g="ram" />{[[150, 420, 0], [930, 420, 2]].map(([x, y, i]) => <DenLong key={i} x={x} y={y} s={0.7} i={i} day={60} />)}
  <DenChieu x={960} y={1040} s={0.7} tx={520} ty={900} /><BanLe x={680} y={930} s={0.55} lat /><Chau x={430} y={950} s={0.55} do />
  {[["k1", 60, 900, 420], ["k6", 190, 920, 440], ["k3", 300, 880, 380], ["k4", 800, 880, 380], ["k7", 920, 920, 440], ["duc", 1040, 900, 430]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} e="angry" p={i % 2 ? "point" : "wave"} flip={(x as number) > 540} seed={i * 6} />)}
  <Ng who="danBacTran" x={560} y={1010} size={460} p="flail" back r={-78} seed={3} /><g transform="translate(820 1040) scale(1.1) translate(-100 -88)"><KinhRam r={160} /></g><Oi k={0.4} /></g>;

export const SAN_BG: Record<string, BgTap> = {
  giaMuSan: { label: "Sân đền Cô Năm (đứng ở bậc đá trên cùng nhìn vào đền): bàn lễ, chậu nước men trắng viền xanh; người đứng y≈1700 size 700–900", outdoor: true,
    variants: { ram: "đêm rằm (mặc định)", dem: "đêm", ngay: "ngày", chieu: "chiều", cu: "bàn, chậu ở chỗ cũ sát bậc", giua: "bàn, chậu dời ra giữa sân", do: "bàn đổ, chậu lật giữa sân", va: "bàn đang nghiêng đổ", khieng: "thợ khiêng bàn, chậu ra giữa", dam: "khách hai bên", thua: "chỉ hàng xa", chi: "khách chỉ tay giận", ngac: "khách hoảng", quyRap: "khách quỳ rạp", quay: "đội quay: đèn chiếu, máy quay, flycam", sap: "sập hầu nhỏ hậu cảnh phải", phu: "(với sap) thanh đồng trùm khăn phủ diện", nga: "chú Đản ngã sấp giữa sân (vẽ sẵn)", voc8: "chú quỳ vốc nước rửa mắt (vẽ sẵn)", lenBan: "chú quay lưng đi lên ban", vocKhong: "chú quỳ vốc tay vào nền gạch khô ở chỗ cũ", va2: "chú quờ tay lao vào bàn", tueDo: "Tuệ quỳ đỡ chú (mắt đục)", coDi: "giá Cô Năm đi giữa đám đông dạt ra, ông Dực đứng sững", doDay: "giá Cô cầm tay đỡ chú dậy (noi: Cô nói)", noi: "người vẽ sẵn nói theo giọng cảnh", giang: "ông Dực giằng máy quay với anh quay phim", vung: "vũng nước, cặp kính rơi", gan: "gần" }, render: (v) => <CSan variant={v} /> },
  giaMuHau: { label: "Canh hầu trên sập: màn đỏ, thanh đồng giữa (bà Nhự áo xanh ngọc), hầu dâng hai bên, cung văn bên cạnh, khách ngồi quay lưng", outdoor: true, variants: { phu: "thanh đồng trùm khăn phủ diện đỏ" }, render: (v) => <CHau variant={v} /> },
  giaMuBia: { label: "Bìa: đêm rằm, chú ngã sấp giữa sân, bàn đổ, chậu lật, đám đông chỉ tay (vẽ sẵn)", outdoor: true, render: () => <CBia /> },
};
