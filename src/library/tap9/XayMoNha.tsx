import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AnhOng, BanTho, BuiSang, ChieuCoi, Chu, Nen, Oi, Phan, Quang, r01, ToGiay, useHas } from "./XayMoChung";
import { KH, L, Roi, useNoi, vach } from "./XayMoNguoi";

/* NHÀ THỜ HỌ (cũng là nhà bà nội ở, Kiến Xương, dựng): nhà cấp bốn mái ngói, tường vôi vàng ngả cũ, gian giữa ban thờ gia tiên gỗ gụ (ảnh ông đen trắng khăn xếp,
 * bát hương, hai đèn thờ điện đỏ, lọ cúc vàng, mâm quả), câu đối giấy đỏ không chữ Hán, lịch bloc treo tường, quạt cây, phích nước, khay ấm chén; phản gỗ bên trái
 * bà nằm (đêm buông màn trắng). Bảng màu: vàng vôi, nâu gụ, đỏ đèn thờ; đêm bóng đèn tròn vàng, ngoài cửa xanh đêm. */
const Z = (cx: number, cy: number, k: number, tx = 540, ty = 960) => `translate(${tx - cx * k} ${ty - cy * k}) scale(${k})`;
type Gio = "ngay" | "toi" | "dem";
/** câu đối giấy đỏ (chỉ vạch hoa văn vàng, không chữ Hán) */
const CauDoi: React.FC<{ x: number; y: number }> = ({ x, y }) => <g><rect x={x - 34} y={y} width={68} height={420} fill="#C8282A" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <circle key={i} cx={x} cy={y + 40 + i * 64} r={14} fill="none" stroke="#F2C84A" strokeWidth={4} />)}</g>;
/** lịch bloc treo tường: gốc = tâm */
const Lich: React.FC<{ x: number; y: number; so?: string }> = ({ x, y, so = "15" }) => <g transform={`translate(${x} ${y})`}><rect x={-70} y={-110} width={140} height={60} fill="#C8282A" stroke={L} strokeWidth={4} /><rect x={-60} y={-50} width={120} height={140} fill="#F6F2E6" stroke={L} strokeWidth={4} /><Chu x={0} y={40} s={64} c="#B8241E" a="middle" b={900}>{so}</Chu><path d="M-40 66 H40" stroke="#5A5A66" strokeWidth={4} /></g>;
/** quạt cây: gốc = chân */
const QuatCay: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={70} ry={16} fill="#3A3A44" stroke={L} strokeWidth={4} /><rect x={-8} y={-300} width={16} height={300} fill="#C8CCD4" stroke={L} strokeWidth={3} /><circle cy={-380} r={90} fill="none" stroke="#C8CCD4" strokeWidth={6} />{[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-380} rx={22} ry={70} fill="#8ABCD8" opacity={0.7} transform={`rotate(${a + f * 30} 0 -380) translate(0 -40)`} />)}<circle cy={-380} r={14} fill="#3A3A44" /></g>; };
/** phích nước, khay ấm chén: gốc = mặt bàn */
const Phich: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-24} y={-150} width={48} height={150} rx={14} fill="#D8302A" stroke={L} strokeWidth={4} /><rect x={-18} y={-176} width={36} height={28} rx={6} fill="#E8E2D2" stroke={L} strokeWidth={3} />{vach(3).map((_, i) => <circle key={i} cx={-8 + (i % 2) * 14} cy={-110 + i * 30} r={6} fill="#F2C84A" opacity={0.8} />)}<g transform="translate(110 0)"><ellipse rx={90} ry={16} fill="#B8862E" stroke={L} strokeWidth={4} /><path d="M-30 -10 Q-34 -60 0 -60 Q34 -60 30 -10Z" fill="#E8E4DA" stroke={L} strokeWidth={4} />{[-62, 62].map((c) => <path key={c} d={`M${c - 14} -8 L${c - 11} -30 H${c + 11} L${c + 14} -8Z`} fill="#F4F2EA" stroke={L} strokeWidth={3} />)}</g></g>;
/** bóng đèn tròn treo dây */
const BongDen: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => { const f = useCurrentFrame(); return <g><path d={`M${x} -300 V${y - 30}`} stroke={L} strokeWidth={5} /><Quang x={x} y={y} r={700} k={0.75 * k * (0.94 + 0.06 * Math.sin(f / 5))} c="#FFD27A" /><rect x={x - 18} y={y - 30} width={36} height={20} fill="#4A4A50" stroke={L} strokeWidth={3} /><circle cx={x} cy={y + 12} r={26} fill="#FFF4C8" stroke={L} strokeWidth={4} /></g>; };
/** màn tuyn trắng buông quanh phản: gốc = giữa mép trước phản, rộng w */
const Man: React.FC<{ x: number; y: number; w?: number; h?: number; mo?: boolean }> = ({ x, y, w = 760, h = 700, mo }) => { const f = useCurrentFrame(), g = Math.sin(f / 30) * 6; return <g opacity={0.5}><path d={`M${x - w / 2} ${y + 30} L${x - w / 2 + 60} ${y - h} H${x + w / 2 - 40} L${x + w / 2} ${y + 30}Z`} fill="#F2F4F6" />{vach(16).map((_, i) => <path key={i} d={`M${x - w / 2 + 40 + i * (w - 60) / 15} ${y - h} Q${x - w / 2 + 40 + i * (w - 60) / 15 + g} ${y - h / 2} ${x - w / 2 + 20 + i * (w - 20) / 15} ${y + 30}`} stroke="#FFFFFF" strokeWidth={3} fill="none" />)}{mo && <path d={`M${x + w / 2 - 200} ${y - h} Q${x + w / 2 - 120} ${y - h / 2} ${x + w / 2 - 40} ${y + 30} L${x + w / 2} ${y + 30} L${x + w / 2 - 40} ${y - h}Z`} fill="#20283A" opacity={0.6} />}</g>; };

/** gian nhà nhìn thẳng ban thờ: g = giờ; phan: vẽ phản bên trái; chieu: chiếu cói giữa nhà */
const Gian: React.FC<{ g: Gio; phan?: boolean; chieu?: boolean; man?: boolean; lich?: string }> = ({ g, phan = true, chieu, man, lich = "27" }) => {
  const toi = g !== "ngay";
  return (
    <g strokeLinejoin="round">
      <Nen c={toi ? ["#4A3A22", "#6A5230", "#5A4428"] : ["#E2CC94", "#D8BE84", "#C8AC72"]} y={1180} />
      {/* xà gỗ, kèo mái */}
      <path d="M-300 120 H1380 V170 H-300Z" fill={toi ? "#2A1A10" : "#6A4224"} stroke={L} strokeWidth={5} />{[100, 540, 980].map((c) => <path key={c} d={`M${c} 120 L${c - 260} -300 M${c} 120 L${c + 260} -300`} stroke={toi ? "#2A1A10" : "#6A4224"} strokeWidth={22} />)}
      {/* vết ố tường, cửa sổ chấn song bên phải */}
      {vach(6).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={300 + r01(i, 3) * 700} rx={60 + r01(i, 4) * 60} ry={30} fill="#000" opacity={0.05} />)}
      <g transform="translate(940 520)"><rect x={-110} y={-150} width={220} height={300} fill={g === "dem" ? "#141C30" : g === "toi" ? "#2A2A44" : "#BFE0F0"} stroke={L} strokeWidth={6} />{vach(5).map((_, i) => <path key={i} d={`M${-88 + i * 44} -150 V150`} stroke={toi ? "#1E1410" : "#6A4224"} strokeWidth={10} />)}{g === "dem" && <circle cx={50} cy={-80} r={20} fill="#E8ECF8" opacity={0.6} />}</g>
      {/* ban thờ gian giữa */}
      <CauDoi x={250} y={360} /><CauDoi x={830} y={360} />
      <BanTho x={540} y={900} s={0.95} toi={toi} />
      <Lich x={120} y={540} so={lich} />
      {/* sàn gạch hoa cũ */}
      <path d="M-300 1180 H1380 V2300 H-300Z" fill={toi ? "#5A3A2A" : "#B8724E"} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1200 + i * i * 9} H1380`} stroke={toi ? "#3A2418" : "#8A4E34"} strokeWidth={3} />)}{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 120} 1180 L${-1200 + i * 260} 2300`} stroke={toi ? "#3A2418" : "#8A4E34"} strokeWidth={3} />)}
      {chieu && <ChieuCoi q={[[120, 1240], [960, 1240], [1220, 1900], [-140, 1900]]} />}
      {phan && <Phan x={200} y={1420} w={760} toi={toi} />}
      {man && <Man x={200} y={1420} w={760} h={760} />}
      <QuatCay x={980} y={1360} s={0.8} /><Phich x={760} y={1300} s={0.7} />
      {toi && <BongDen x={540} y={250} k={g === "dem" ? 0.6 : 1} />}
    </g>
  );
};

const NhaBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant);
  return (
    <g>
      {/* 9 · tối, bà nội ngồi trên phản phe phẩy quạt nan, Vững ngồi ghé mép phản */}
      {has("toi") && <g><Gian g="toi" />
        <Roi who="noi" x={150} y={1390} s={1.5} ngoi e="happy" mieng="happy" nhin={6} p={[300, 1110 + Math.sin(f / 6) * 12]} />
        <g transform={`translate(300 ${1100 + Math.sin(f / 6) * 12}) rotate(${-20 + Math.sin(f / 6) * 10})`}><path d="M0 0 L-60 -110 Q0 -150 60 -110Z" fill="#D8B87A" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M0 0 L${-50 + i * 20} -120`} stroke="#A8864A" strokeWidth={3} />)}<path d="M0 0 V30" stroke="#6A4A2A" strokeWidth={8} /></g>
        <Roi who="vung" x={520} y={1560} s={1.7} flip e="neutral" mieng="neutral" nhin={-6} />
        <Oi k={0.4} /></g>}
      {/* 9b · cận bà nội, nói chậm, bỏ lửng (miệng nghiêm) */}
      {has("ba") && has("noi") && <g><g transform={Z(300, 900, 1.7)}><Gian g="toi" /></g>
        <Roi who="noi" x={500} y={2380} s={4.6} e="neutral" mieng="neutral" o={noi * 0.7} nhin={5} /><Oi k={0.45} /></g>}
      {/* 10 · họp họ: người ngồi kín chiếu, tờ giấy của thầy giữa chiếu */}
      {(has("hop") || has("hopThay")) && <g><g transform={has("hopThay") ? Z(540, 1240, 1.5, 540, 1000) : ""}><Gian g="toi" phan={false} chieu lich="3" />
        <ToGiay x={540} y={1500} s={0.9} r={-6} />
        <Roi who="chieu" x={540} y={1330} s={1.25} quy e="neutral" mieng="neutral" nhin={0} />
        <Roi who="at" x={720} y={1340} s={1.25} quy e="happy" mieng="neutral" nhin={-5} />
        <Roi who="noi" x={180} y={1380} s={1.2} quy e="sad" mieng="neutral" nhin={5} />
        <Roi who="bo" x={330} y={1420} s={1.3} quy e="sad" mat="xuong" mieng="neutral" />
        <Roi who="hai" x={880} y={1440} s={1.35} quy flip e="sad" mieng="neutral" nhin={-5} />
        {vach(6).map((_, i) => <Roi key={i} who={i === 2 ? "vung" : KH[i]} x={60 + i * 190} y={1820 + (i % 2) * 30} s={1.7} quy lung />)}</g>
        <Oi k={0.4} /></g>}
      {/* 11b · Vững cầm cuốn sổ quỹ và xấp phong bì; chú Ất xua tay cười "góp công"; bố ngồi cạnh */}
      {has("quy") && <g><g transform={Z(540, 1100, 1.4)}><Gian g="toi" phan={false} chieu /></g>
        <Roi who="at" x={240} y={1960} s={2.6} quy e="happy" mieng="happy" nhin={6} p={[460, 1440]} gp={1} />
        <Roi who="bo" x={560} y={1900} s={2.3} quy e="sad" mieng="neutral" nhin={4} />
        <Roi who="vung" x={860} y={1990} s={2.7} quy flip e="neutral" mieng="neutral" nhin={-4} t={[700, 1560]} p={[820, 1570]} />
        <g transform="translate(760 1560) rotate(-6)"><rect x={-90} y={-60} width={180} height={120} fill="#3A6A4A" stroke={L} strokeWidth={4} /><Chu x={0} y={6} s={24} c="#F2E8C8" a="middle" b={800}>SỔ QUỸ HỌ</Chu>{vach(3).map((_, i) => <rect key={i} x={-70 + i * 12} y={-90 - i * 8} width={140} height={40} fill="#F4F0E2" stroke={L} strokeWidth={3} />)}</g>
        <Roi who="vung" x={860} y={1990} s={2.7} quy flip chiTay t={[700, 1560]} p={[820, 1570]} />
        <Oi k={0.4} /></g>}
      {/* 16 · đêm mộ đổ xong móng: bà gọi Vững sang; bà ngồi trong màn, đèn tắt chỉ còn đèn thờ, Vững đứng ở cửa */}
      {has("dem") && has("sang") && <g><Gian g="dem" man />
        <Roi who="noi" x={180} y={1360} s={1.45} ngoi e="sad" mieng="neutral" nhin={6} />
        <Man x={200} y={1420} w={760} h={760} />
        <Roi who="vung" x={800} y={1620} s={1.85} flip e="sad" mieng="neutral" nhin={-6} />
        <rect x={-300} y={-300} width={1680} height={2600} fill="#0A1028" opacity={0.35} /><Oi k={0.5} /></g>}
      {/* 16b · giấc mơ của bà: ông ngồi ở đầu phản, người khô ráo, cúi xuống phủi áo (bóng mờ trong sương ấm, không rõ mặt) */}
      {has("mo") && (() => { const p = Math.sin(f / 7) * 20; return <g><g transform={Z(300, 1100, 1.6)}><Gian g="dem" /></g>
        <rect x={-300} y={-300} width={1680} height={2600} fill="#2A2030" opacity={0.45} />
        <Quang x={460} y={1100} r={700} k={0.55} c="#F2D8A8" />
        <g opacity={0.72}><Roi who="ongNoi" x={470} y={1720} s={2.6} ngoi e="neutral" mat="xuong" mieng="neutral" dau={16} t={[400 + p, 1480]} p={[560, 1430]} /></g>
        <BuiSang x={480} y={1400} w={500} h={500} c="#FFF0D0" n={36} />
        {vach(5).map((_, i) => <ellipse key={i} cx={((i * 260 + f * 0.8) % 1500) - 200} cy={1500 + (i % 2) * 140} rx={420} ry={60} fill="#F4ECE0" opacity={0.25} />)}
        <Oi k={0.55} c="#1A1428" /></g>; })()}
      {/* 16c · cận bà trong màn, kể lại, giọng nhỏ */}
      {has("man") && has("noi") && <g><g transform={Z(200, 1000, 1.8)}><Gian g="dem" /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A1028" opacity={0.3} />
        <Quang x={700} y={700} r={600} k={0.4} c="#FF5A3A" />
        <Roi who="noi" x={540} y={2380} s={4.6} e="sad" mieng="neutral" o={noi * 0.7} nhin={4} tham />
        <g opacity={0.35}>{vach(14).map((_, i) => <path key={i} d={`M${-100 + i * 100} -300 V2300`} stroke="#FFF" strokeWidth={4} />)}</g><Oi k={0.5} /></g>}
      {/* 28b · bố và bà nội ngồi lặng bên ấm trà nguội */}
      {has("lang") && <g><Gian g="toi" phan />
        <Roi who="noi" x={150} y={1390} s={1.5} ngoi e="sad" mat="xuong" mieng="neutral" />
        <Roi who="bo" x={620} y={1600} s={1.8} quy flip e="sad" mat="xuong" mieng="neutral" dau={8} tham />
        <Oi k={0.45} /></g>}
      {/* 29c · giỗ ông: mâm cỗ, họ hàng ngồi, một bát đũa úp, chỗ trống không ai ngồi */}
      {has("gio") && <g><g transform={Z(540, 1300, 1.3)}><Gian g="ngay" phan={false} chieu lich="9" /></g>
        <g transform="translate(540 1600)"><ellipse rx={330} ry={84} fill="#C8862E" stroke={L} strokeWidth={6} /><ellipse rx={300} ry={70} fill="#A86A22" />{[[-160, -10], [0, -30], [150, -6], [-60, 30], [90, 28]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><ellipse rx={64} ry={18} fill="#F2F2EE" stroke={L} strokeWidth={4} /><ellipse cy={-8} rx={44} ry={14} fill={["#F2C060", "#E0402A", "#5AA040", "#E8D8C0", "#C8B05A"][i]} /></g>)}
          <g transform="translate(250 40)"><path d="M-30 0 Q-28 -30 0 -30 Q28 -30 30 0Z" fill="#F4F2EA" stroke={L} strokeWidth={4} /><path d="M-40 6 l80 -14" stroke="#C8A060" strokeWidth={5} /></g></g>
        <Roi who="bo" x={180} y={1780} s={1.9} quy e="sad" mieng="neutral" nhin={6} /><Roi who="noi" x={420} y={1440} s={1.4} quy e="sad" mat="xuong" mieng="neutral" /><Roi who="thim" x={640} y={1440} s={1.4} quy e="sad" mat="xuong" mieng="neutral" />
        <Roi who="hai" x={160} y={1460} s={1.4} quy e="sad" mieng="neutral" nhin={5} />
        <ellipse cx={900} cy={1820} rx={150} ry={36} fill="#000" opacity={0.08} />
        <Oi k={0.3} /></g>}
    </g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  xayMoNha: {
    label: "Nhà thờ họ quê Thái Bình (dựng): nhà cấp bốn, tường vôi vàng cũ, ban thờ gỗ gụ ảnh ông đen trắng, câu đối giấy đỏ, lịch bloc, quạt cây, phích, phản gỗ (đêm buông màn); người vẽ sẵn",
    variants: { toi: "tối, bà cụ quạt nan trên phản, cháu ngồi mép phản", ba: "cận bà cụ nói", noi: "người chính mở miệng theo giọng cảnh", hop: "họp họ kín chiếu, tờ giấy giữa chiếu", hopThay: "họp họ, gần thầy và chú út ở đầu chiếu", quy: "cháu cầm sổ quỹ, chú út xua tay cười", dem: "đêm, bà ngồi trong màn, cháu đứng cửa", sang: "đêm, bà ngồi trong màn, cháu đứng cửa", mo: "giấc mơ: bóng ông cụ ngồi đầu phản phủi áo trong sương ấm", man: "cận bà trong màn nói", lang: "bố và bà ngồi lặng", gio: "giỗ ông, mâm cỗ, một bát đũa úp chỗ trống" },
    render: (v) => <NhaBg variant={v} />,
  },
};
export { AnhOng };
