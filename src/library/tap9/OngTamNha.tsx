import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { CaiCay, HoiUc, KiemGo, Nen1, Oi, Quang, Troi, useHas, XomXa, r01 } from "./OngTamChung";
import { L, Roi, useNoi, vach } from "./OngTamNguoi";

/* NHÀ ÔNG TÁM (dựng): nhà ngói ba gian cũ, tường vôi xanh nhạt bạc màu loang, cửa gỗ, hiên bậc gạch; sân đất nện, chum nước, cây cau, cái cày dựng hiên, rổ rá treo tường, trâu buộc gốc cau.
 * Trong nhà (hồi ức): phản gỗ, cột, mâm cơm bốn đứa con, bà Tươi trẻ bế con. Bảng màu: xanh vôi bạc, nâu đất, chiều vàng; tối: bóng đèn vàng ở hiên; hồi ức ngả bạc. */
const XANH = "#B8C8B8", XANH_D = "#8EA092", DAT = "#B89A6A";
/** nhà ông Tám nhìn từ sân: x0 mép trái, rộng 1000·s; g giờ; den: đèn hiên sáng */
const Nha: React.FC<{ x0?: number; y0?: number; s?: number; toi?: boolean; den?: boolean }> = ({ x0 = 0, y0 = 0, s = 1, toi, den }) => <g transform={`translate(${x0} ${y0}) scale(${s})`} strokeLinejoin="round">
  <rect x={0} y={440} width={1000} height={520} fill={toi ? "#4A5452" : XANH} stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1000} cy={500 + r01(i, 3) * 400} rx={40 + r01(i, 4) * 80} ry={20 + r01(i, 5) * 40} fill={toi ? "#3A4442" : XANH_D} opacity={0.5} />)}
  <path d="M-70 450 Q500 420 1070 450 L980 260 Q500 236 20 260Z" fill={toi ? "#2A2A30" : "#8A5A46"} stroke={L} strokeWidth={6} />{vach(18).map((_, i) => <path key={i} d={`M${40 + i * 52} 262 L${-40 + i * 62} 440`} stroke={toi ? "#1E1E24" : "#6A4234"} strokeWidth={4} opacity={0.7} />)}
  {[60, 400, 740].map((c, i) => <g key={c}><rect x={c} y={600} width={200} height={360} fill={toi ? (den && i === 1 ? "#E8A860" : "#1A1416") : "#3A2A20"} stroke={L} strokeWidth={5} />{i !== 1 && <g><rect x={c + 20} y={620} width={160} height={120} fill={toi ? "#2A2228" : "#5A6A7A"} stroke={L} strokeWidth={4} /><path d={`M${c + 20} 680 H${c + 180} M${c + 100} 620 V740`} stroke={L} strokeWidth={3} /></g>}{i === 1 && [0, 1].map((q) => <path key={q} d={`M${c + q * 200} 600 L${c + q * 200 + (q ? 36 : -36)} 584 V944 L${c + q * 200} 960Z`} fill={toi ? "#2A1E18" : "#5A3A28"} stroke={L} strokeWidth={4} />)}</g>)}
  {den && <g><Quang x={500} y={780} r={420} k={0.6} c="#FFB050" /><path d="M500 440 V500" stroke={L} strokeWidth={4} /><circle cx={500} cy={516} r={16} fill="#FFE8A0" stroke={L} strokeWidth={3} /></g>}
  {/* rổ rá, nón treo tường */}<circle cx={330} cy={540} r={34} fill="#C8A86A" stroke={L} strokeWidth={4} /><circle cx={330} cy={540} r={20} fill="none" stroke="#9A7A4A" strokeWidth={3} /><path d="M640 520 l40 50 h-80Z" fill="#E1C68A" stroke={L} strokeWidth={4} />
  <rect x={-40} y={960} width={1080} height={40} fill={toi ? "#3A3230" : "#B8705A"} stroke={L} strokeWidth={5} /><rect x={-60} y={1000} width={1120} height={30} fill={toi ? "#2E2622" : "#8E5240"} stroke={L} strokeWidth={4} />
</g>;
/** sân đất nện: y mép trên */
const SanDat: React.FC<{ y: number; toi?: boolean }> = ({ y, toi }) => <g><rect x={-300} y={y} width={1680} height={2400 - y} fill={toi ? "#4A4038" : DAT} />{vach(14).map((_, i) => <ellipse key={i} cx={r01(i, 6) * 1300 - 100} cy={y + 60 + r01(i, 7) * 1000} rx={40 + r01(i, 8) * 90} ry={10 + r01(i, 9) * 16} fill={toi ? "#2E2620" : "#A8885A"} opacity={0.5} />)}</g>;
/** cây cau: gốc = gốc */
const Cau: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round"><path d="M0 0 Q14 -300 6 -620" stroke={L} strokeWidth={26} fill="none" /><path d="M0 0 Q14 -300 6 -620" stroke={toi ? "#3A3A40" : "#A89A7A"} strokeWidth={15} fill="none" />{[-150, -105, -60, -15, 30, 75, 120, 165].map((g, k) => <path key={g} d="M0 0 Q70 -50 170 6 Q80 -12 0 14Z" transform={`translate(6 -620) rotate(${g + Math.sin(f / 26 + k) * 3})`} fill={toi ? "#1E2A26" : k % 2 ? "#4E9A4A" : "#3A7E3E"} stroke={L} strokeWidth={5} />)}</g>; };
/** chum nước: gốc = đáy */
const Chum: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-80 0 Q-130 -120 -90 -230 Q-60 -290 0 -292 Q60 -290 90 -230 Q130 -120 80 0Z" fill={toi ? "#3A3230" : "#6A4A36"} stroke={L} strokeWidth={5} /><ellipse cy={-292} rx={62} ry={16} fill={toi ? "#2A2628" : "#4A3024"} stroke={L} strokeWidth={4} /><path d="M-100 -120 Q0 -100 100 -120" stroke={toi ? "#4A4240" : "#8A6A50"} strokeWidth={6} fill="none" /></g>;
/** cái sàng tre tròn (nhìn nghiêng) trong tay: gốc = tâm */
const Sang: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 5) * 4}) scale(${s})`}><ellipse rx={130} ry={46} fill="#D8B870" stroke={L} strokeWidth={5} /><ellipse rx={110} ry={34} fill="#F2E8D0" stroke="#B8985A" strokeWidth={3} />{vach(24).map((_, i) => <ellipse key={i} cx={(r01(i, 2) - 0.5) * 180} cy={(r01(i, 3) - 0.5) * 50} rx={4} ry={2} fill="#FFF" opacity={0.8} />)}</g>; };
/** phản gỗ trong nhà: gốc = góc trái trước mặt phản */
const Phan: React.FC<{ x: number; y: number; w?: number; toi?: boolean }> = ({ x, y, w = 760, toi }) => <g strokeLinejoin="round"><path d={`M${x} ${y} H${x + w} L${x + w + 80} ${y - 120} H${x + 80}Z`} fill={toi ? "#4A3A2E" : "#8A6240"} stroke={L} strokeWidth={6} /><rect x={x} y={y} width={w} height={60} fill={toi ? "#3A2A22" : "#6A4A30"} stroke={L} strokeWidth={6} />{[x + 30, x + w - 30].map((c) => <rect key={c} x={c - 18} y={y + 60} width={36} height={150} fill={toi ? "#2E221C" : "#5A3A26"} stroke={L} strokeWidth={5} />)}<path d={`M${x + 60} ${y - 40} H${x + w + 20} M${x + 40} ${y - 80} H${x + w + 40}`} stroke={toi ? "#5A4A3E" : "#A8805A"} strokeWidth={3} /></g>;
/** gian nhà trong (hồi ức): tường vôi xanh, cột, cửa sổ, nền đất */
const Trong: React.FC<{ toi?: boolean; trang?: boolean }> = ({ toi, trang }) => <g><rect x={-300} y={-300} width={1680} height={2600} fill={toi ? "#2A3230" : XANH} />{[-20, 1100].map((c) => <rect key={c} x={c - 30} y={-300} width={60} height={1700} fill="#4A2E1E" stroke={L} strokeWidth={5} />)}<rect x={700} y={300} width={260} height={320} fill={toi ? "#1A2440" : "#D8E8F0"} stroke="#4A2E1E" strokeWidth={14} /><path d="M830 300 V620 M700 460 H960" stroke="#4A2E1E" strokeWidth={8} />{trang && <g><Quang x={830} y={460} r={360} k={0.5} c="#A8C8FF" /><circle cx={880} cy={400} r={40} fill="#FFF6D6" /></g>}<path d="M-300 1200 H1380 V2400 H-300Z" fill={toi ? "#2A2420" : "#A8885A"} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1240 + i * i * 14} H1380`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}<path d="M100 400 l40 60 h-80Z M180 420 h60 v40 h-60Z" fill={toi ? "#3A3A3A" : "#C8A86A"} stroke={L} strokeWidth={4} /></g>;
/** mâm cơm tròn với bát đũa: gốc = tâm */
const Mam: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={190} ry={60} fill="#B8A078" stroke={L} strokeWidth={5} />{[[-100, -10], [-30, 14], [50, -14], [110, 12], [20, -34]].map(([a, b], i) => <g key={i}><ellipse cx={a} cy={b} rx={30} ry={14} fill="#F4F2EA" stroke={L} strokeWidth={3} /><ellipse cx={a} cy={b - 4} rx={20} ry={8} fill={i === 4 ? "#5A8A3A" : "#F8F6F0"} /></g>)}<path d="M-150 20 l40 -30 M-140 26 l40 -30" stroke="#8A6A3A" strokeWidth={4} /></g>;
/** bọc em bé trong tay: gốc = giữa bọc */
const Boc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70 -20 Q-60 -70 0 -70 Q60 -70 70 -20 Q60 40 0 44 Q-60 40 -70 -20Z" fill="#E8D8C0" stroke={L} strokeWidth={4} /><circle cx={30} cy={-24} r={20} fill="#F0C8A8" stroke={L} strokeWidth={3} /><path d="M20 -40 Q30 -50 42 -38" stroke={L} strokeWidth={2.4} fill="none" /></g>;

const NhaBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant);
  return (
    <g>
      {/* 4b · sân nhà buổi chiều: ông Tám ngồi bậc hè sửa vai cày, bà Tươi sàng gạo */}
      {has("chieu") && <g><Troi g="chieu" y={1000} mx={160} my={520} /><XomXa y={996} s={0.7} /><Cau x={-40} y={1000} s={1.1} /><Nha x0={40} y0={0} s={1} /><SanDat y={1034} /><Chum x={1000} y={1240} s={0.9} />
        <CaiCay x={460} y={1500} s={0.9} />
        <Roi who="tam" x={300} y={1620} s={1.6} ngoi mat="xuong" mieng="neutral" nhin={6} t={[300, 1420]} p={[330, 1380]} gt={1} gp={-1} dai={70} />
        <Roi who="tam" x={300} y={1620} s={1.6} chiTay ngoi t={[300, 1420]} p={[330, 1380]} gt={1} gp={-1} dai={70} />
        <Roi who="tuoi" x={800} y={1760} s={1.6} ngoi mat="xuong" mieng="neutral" nhin={-6} t={[700, 1560]} p={[880, 1560]} gt={1} gp={-1} dai={70} /><Sang x={790} y={1560} s={0.9} />
        <Roi who="tuoi" x={800} y={1760} s={1.6} chiTay ngoi t={[700, 1560]} p={[880, 1560]} gt={1} gp={-1} dai={70} />
        <Oi k={0.3} /></g>}
      {/* 5 · hồi ức, màu bạc: ông Tám ba mươi nằm trên phản mắt mở trân trân; bà Tươi trẻ bế con, bốn đứa quanh mâm cơm */}
      {has("phan") && <g><Trong />
        <Phan x={120} y={1320} w={820} />
        <Roi who="tamTre" x={960} y={1290} s={1.35} ng={-90} mat="to" e="sad" mieng="neutral" />
        <Roi who="tuoiTre" x={200} y={1760} s={1.5} e="sad" mat="mo" mieng="sad" nhin={6} t={[140, 1500]} p={[250, 1490]} gt={1} gp={-1} /><Boc x={190} y={1480} s={0.9} />
        <Roi who="tuoiTre" x={200} y={1760} s={1.5} chiTay t={[140, 1500]} p={[250, 1490]} gt={1} gp={-1} />
        <Mam x={660} y={1660} s={1.0} />
        {[["con1", 440, 1740, 0.95], ["con2", 580, 1780, 1.0], ["con3", 780, 1790, 1.0], ["con4", 900, 1730, 0.95]].map(([w, x, y, s], i) => <Roi key={i} who={w as string} x={x as number} y={y as number} s={s as number} ngoi mat="mo" mieng="neutral" nhin={i < 2 ? 6 : -6} />)}
        <HoiUc k={0.45} /></g>}
      {/* 5b · hồi ức, nửa đêm: ông ngồi dậy trên phản, mắt mở, nghiêng tai nghe tiếng đàn phách đâu đó */}
      {has("day") && <g><Trong toi trang />
        <Phan x={60} y={1500} w={960} toi />
        <Roi who="tamTre" x={540} y={1480} s={2.2} ngoi mat="to" e="surprised" mieng="neutral" nhin={8} dau={10} p={[700, 1180]} gp={-1} />
        <Quang x={830} y={460} r={700} k={0.35} c="#A8C8FF" /><HoiUc k={0.3} /><Oi k={0.55} /></g>}
      {/* 5d · hồi ức: cận bà Tươi trẻ bế con, mệt, hỏi (nói); mâm cơm, lũ con phía sau */}
      {has("tuoiTre") && <g><g transform="translate(-300 -600) scale(1.5)"><Trong /></g>
        <Mam x={760} y={1700} s={0.8} /><Roi who="con1" x={660} y={1800} s={0.9} ngoi mat="mo" mieng="neutral" nhin={-6} /><Roi who="con3" x={900} y={1780} s={0.9} ngoi mat="mo" mieng="neutral" nhin={6} />
        <Roi who="tuoiTre" x={380} y={2320} s={3.0} e="sad" mat="mo" mieng="sad" o={has("noi") ? noi : 0} nhin={6} dau={3} t={[270, 1880]} p={[500, 1860]} gt={1} gp={-1} dai={110} /><Boc x={380} y={1840} s={1.7} />
        <Roi who="tuoiTre" x={380} y={2320} s={3.0} chiTay t={[270, 1880]} p={[500, 1860]} gt={1} gp={-1} dai={110} />
        <HoiUc k={0.42} /></g>}
      {/* 16 · sân nhà tối, đèn hiên: ông ngồi im bậc hè, kiếm gỗ để ngang đùi; bà Tươi ngồi ghế đối diện */}
      {has("toi") && <g><Troi g="dem" y={1000} mx={900} my={300} /><XomXa y={996} s={0.7} toi /><Cau x={-40} y={1000} s={1.1} toi /><Nha x0={40} y0={0} s={1} toi den /><SanDat y={1034} toi /><Chum x={1000} y={1240} s={0.9} toi />
        <Roi who="tam" x={340} y={1640} s={1.6} ngoi e="sad" mat="xuong" mieng="sad" nhin={6} t={[280, 1500]} p={[420, 1500]} gt={1} gp={-1} dai={70} /><KiemGo x={230} y={1500} s={0.7} r={-88} />
        <Roi who="tam" x={340} y={1640} s={1.6} chiTay ngoi t={[280, 1500]} p={[420, 1500]} gt={1} gp={-1} dai={70} />
        <g transform="translate(800 1760)"><rect x={-70} y={-130} width={140} height={20} fill="#7A5A3A" stroke={L} strokeWidth={4} />{[-56, 56].map((c) => <rect key={c} x={c - 8} y={-110} width={16} height={110} fill="#5A3A26" stroke={L} strokeWidth={3} />)}</g>
        <Roi who="tuoi" x={800} y={1760} s={1.55} ngoi e="sad" mat="mo" mieng="neutral" nhin={-6} />
        <Quang x={540} y={760} r={700} k={0.4} c="#FFB050" /><Oi k={0.5} /></g>}
      {/* 16b, 16d · cận ông Tám (nói): kiếm ngang đùi, đèn vàng */}
      {(has("tam2") || has("tam3")) && <g><g transform="translate(-300 -700) scale(1.6)"><Troi g="dem" y={1000} mx={900} my={300} /><Nha x0={40} y0={0} s={1} toi den /><SanDat y={1034} toi /></g>
        <Roi who="tam" x={500} y={2034} s={3.0} ngoi e="sad" mat={has("tam3") ? "xuong" : "mo"} mieng="sad" o={has("noi") ? noi : 0} nhin={has("tam3") ? 0 : 6} dau={has("tam3") ? 6 : 2} />
        <Quang x={540} y={900} r={700} k={0.4} c="#FFB050" /><Oi k={0.5} /></g>}
      {/* 16c, 16e · cận bà Tươi (nói): chậm, nhìn ông */}
      {(has("tuoi2") || has("tuoi3")) && <g><g transform="translate(-700 -700) scale(1.6)"><Troi g="dem" y={1000} mx={900} my={300} /><Nha x0={40} y0={0} s={1} toi den /><SanDat y={1034} toi /><Chum x={1000} y={1240} s={0.9} toi /></g>
        <Roi who="tuoi" x={560} y={2034} s={3.0} ngoi e={has("tuoi3") ? "determined" : "sad"} mat="mo" mieng={has("tuoi3") ? "neutral" : "sad"} o={has("noi") ? noi : 0} nhin={has("tuoi3") ? -4 : -7} dau={has("tuoi3") ? -3 : 2} />
        <Quang x={540} y={900} r={700} k={0.4} c="#FFB050" /><Oi k={0.5} /></g>}
      {/* 17c · sáng sớm trong buồng: ông Tám tỉnh dậy ngồi trên phản, không sợ, bảo bà Tươi đang vấn khăn */}
      {has("tinh") && <g><Trong trang={false} />
        <Quang x={830} y={460} r={500} k={0.5} c="#C8E0F0" /><Phan x={60} y={1500} w={960} />
        <Roi who="tam" x={420} y={1480} s={2.0} ngoi mat="mo" e="neutral" mieng="neutral" nhin={8} dau={3} />
        <Roi who="tuoi" x={900} y={1900} s={1.8} mat="mo" mieng="neutral" nhin={-8} t={[840, 1420]} p={[960, 1410]} gt={1} gp={-1} dai={80} />
        <Roi who="tuoi" x={900} y={1900} s={1.8} chiTay t={[840, 1420]} p={[960, 1410]} gt={1} gp={-1} dai={80} />
        <Nen1 x={120} y={1200} s={0.8} /><Oi k={0.4} /></g>}
    </g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  ongTamNha: {
    label: "Nhà ông Tám (dựng): nhà ngói ba gian tường vôi xanh bạc, sân đất, chum, cây cau, cái cày dựng hiên; trong nhà phản gỗ, mâm cơm. Người ngồi bậc hè y≈1620 (s≈1.6)",
    outdoor: true,
    variants: { chieu: "sân chiều: ông sửa vai cày, bà Tươi sàng gạo", phan: "hồi ức: ông 30 nằm phản, bà Tươi trẻ bế con, bốn đứa mâm cơm", day: "hồi ức: nửa đêm ngồi dậy nghe đàn phách", tuoiTre: "cận bà Tươi trẻ bế con hỏi", toi: "sân tối: ông kiếm ngang đùi, bà Tươi đối diện", tam2: "cận ông Tám nói", tam3: "cận ông Tám: Không", tuoi2: "cận bà Tươi chậm", tuoi3: "cận bà Tươi: cứ làm cái ông biết", tinh: "sáng: ông tỉnh dậy trên phản bảo bà", noi: "người chính mở miệng theo giọng" },
    render: (v) => <NhaBg variant={v} />,
  },
};
export const _nha_dung = { f: 0 };
