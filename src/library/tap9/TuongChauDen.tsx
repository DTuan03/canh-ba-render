import React from "react";
import { useCurrentFrame } from "remotion";
import { useHas } from "../SceneryVotVong";
import type { BgTap } from "./kieu";
import { Hang, Ng, Roi, useNoi, useUid, VANG, vach } from "./TuongChauNguoi";
import { BatHuong, Chieu, Chu, CuaVong, CayRom, Khoi, MaiDen, Mam, Nen, NgocLan, Ngai, Oi, PhongBi, Quang, R, r01, SON, SoCong, Suong } from "./TuongChauChung";

/* ĐỀN LÀNG thờ Chầu Bát (Kiến Xương, dựng): tường vôi VÀNG NGHỆ loang mốc, mái ngói đỏ rêu, cột son, cửa võng thếp vàng, ngai phủ khăn vàng.
 * tuongChauCung trong cung cấm · tuongChauSan sân đền ban ngày (họp làng, bàn công đức) · tuongChauCong ngoài cổng đền, cây ngọc lan, đồng lúa */
const L = "#2B2233";
export const VOI = "#E6BE62", VOI2 = "#C89A44";
/** tường vôi vàng nghệ loang mốc, gạch lộ */
export const TuongVoi: React.FC<{ y0?: number; y1: number; x0?: number; x1?: number; c?: string; c2?: string }> = ({ y0 = -300, y1, x0 = -300, x1 = 1380, c = VOI, c2 = VOI2 }) => <g><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={c} />{vach(12).map((_, i) => <ellipse key={i} cx={x0 + r01(i, 3) * (x1 - x0)} cy={y0 + r01(i, 5) * (y1 - y0)} rx={60 + r01(i, 7) * 120} ry={30 + r01(i, 2) * 60} fill={c2} opacity={0.45} />)}{vach(5).map((_, i) => { const a = x0 + r01(i, 8) * (x1 - x0), b = y0 + 100 + r01(i, 9) * (y1 - y0 - 200); return <g key={i}>{vach(3).map((_, k) => <rect key={k} x={a + (k % 2) * 30} y={b + k * 26} width={56} height={22} fill="#B8604A" stroke={L} strokeWidth={3} />)}</g>; })}</g>;
/** sàn gạch bát đỏ phối cảnh */
export const SanGach: React.FC<{ y: number; cx?: number; c?: string; d?: string }> = ({ y, cx = 540, c = "#C2664A", d = "#8E4432" }) => <g><rect x={-300} y={y} width={1680} height={2400 - y} fill={c} /><path d={`M-300 ${y} H1380`} stroke={L} strokeWidth={9} /><g stroke={d} strokeWidth={4} opacity={0.8}>{[0.05, 0.13, 0.25, 0.42, 0.66, 1].map((u) => <path key={u} d={`M-300 ${y + u * 800} H1380`} />)}{vach(17).map((_, i) => <path key={i} d={`M${cx + (i - 8) * 90} ${y} L${cx + (i - 8) * 300} 2300`} />)}</g></g>;

/* ---------- 1. cung cấm ---------- */
const Cung: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Cung", variant), mo = has("mo"), quy = has("quy"), thoan = has("thoan"), ve = has("ve"), gan = has("gan");
  const tr = gan ? "translate(-460 -560) scale(1.85)" : mo ? "translate(170 260) scale(0.68)" : undefined;
  return (
    <g>{mo && <g><TuongVoi y1={1500} /><SanGach y={1500} /></g>}
      <g transform={tr}>
        <rect x={-300} y={-300} width={1680} height={2400} fill="#3A1612" />{vach(8).map((_, i) => <g key={i}><rect x={-200 + i * 190} y={-300} width={170} height={1600} fill="#5A221A" stroke="#2A0E0A" strokeWidth={8} /><rect x={-176 + i * 190} y={120} width={122} height={360} fill="none" stroke="#8A3A22" strokeWidth={6} /><rect x={-176 + i * 190} y={560} width={122} height={360} fill="none" stroke="#8A3A22" strokeWidth={6} /></g>)}
        <Quang x={540} y={760} r={640} k={0.8} c="#FFC860" />
        <path d="M200 1030 H880 V1300 H200Z" fill={SON} stroke={L} strokeWidth={10} /><path d="M220 1060 H860" stroke={VANG} strokeWidth={8} /><path d="M240 1100 H840 V1270 H240Z" fill="none" stroke={VANG} strokeWidth={5} />{vach(5).map((_, i) => <circle key={i} cx={300 + i * 120} cy={1185} r={26} fill="none" stroke={VANG} strokeWidth={5} />)}
        <Ngai x={540} y={1030} s={1.02} tuong={ve} />
        <path d="M130 1300 H950 L1010 1400 H70Z" fill="#7A2A1E" stroke={L} strokeWidth={10} /><path d="M110 1380 H970" stroke={VANG} strokeWidth={6} />
        <BatHuong x={540} y={1370} s={0.95} nga={ve ? 0 : 34} chay={!mo} />
        {[250, 830].map((x, i) => <g key={x}><path d={`M${x - 26} 1370 V1220 H${x + 26} V1370Z`} fill="#E8D8A0" stroke={L} strokeWidth={6} /><path d={`M${x} 1220 q${-8 + Math.sin(f / 3 + i) * 3} -26 0 -48 q8 22 0 48Z`} fill="#FFB43A" /><Quang x={x} y={1180} r={160} k={0.8} /></g>)}
        <Mam x={380} y={1370} s={0.48} k={1} /><Mam x={700} y={1370} s={0.48} k={0} />
        <CuaVong x={540} y={1400} w={430} h={1180} />
        <SanGach y={1400} c="#9A4E3A" d="#6A2E22" />
        {[-1, 1].map((k) => <path key={k} d={`M${540 + k * 600} -300 V2200`} stroke={L} strokeWidth={130} />)}{[-1, 1].map((k) => <path key={k} d={`M${540 + k * 600} -300 V2200`} stroke={SON} strokeWidth={110} />)}
      </g>
      {mo && <g><path d="M90 1500 V380 H990 V1500" fill="none" stroke={L} strokeWidth={0} />{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 360} 0)`}><path d={`M0 1500 V340 L${k * 190} 300 V1540Z`} fill="#6A3220" stroke={L} strokeWidth={9} />{vach(3).map((_, i) => <rect key={i} x={k > 0 ? 22 : -168} y={430 + i * 340} width={146} height={270} fill="none" stroke="#9A5232" strokeWidth={7} transform={`skewY(${k * -12})`} />)}</g>)}<path d="M150 330 H930 V380 H150Z" fill={SON} stroke={L} strokeWidth={9} /><Chu x={540} y={368} s={34} b={900} a="middle" c={VANG} w={340}>CUNG CẤM</Chu>
        <g transform="translate(270 1640) rotate(-70)"><path d="M0 -200 V60" stroke={L} strokeWidth={22} strokeLinecap="round" /><path d="M0 -200 V60" stroke="#D8A05A" strokeWidth={11} /><path d="M-26 50 H26 L66 210 Q0 236 -66 210Z" fill="#E8C468" stroke={L} strokeWidth={8} /></g>
        {vach(14).map((_, i) => <ellipse key={i} cx={100 + r01(i, 3) * 900} cy={1560 + r01(i, 4) * 300} rx={24} ry={10} fill={i % 2 ? "#C8A040" : "#8A9A3A"} transform={`rotate(${r01(i, 5) * 90} ${100 + r01(i, 3) * 900} ${1560 + r01(i, 4) * 300})`} />)}
        <g style={{ mixBlendMode: "screen" }} opacity={0.35}>{vach(4).map((_, i) => <path key={i} d={`M${-100 + i * 120} -200 L${300 + i * 140} 1700 L${380 + i * 140} 1700 L${-20 + i * 120} -200Z`} fill="#FFF2C0" />)}</g>
        <Ng who="thoan" x={830} y={1860} size={820} back />
      </g>}
      {quy && <g><Khoi x={540} y={1100} h={500} o={0.4} /><Roi who="thuThe" x={540} y={1790} s={2.3} quy back t={[470, 1560]} p={[610, 1560]} />{vach(3).map((_, i) => <path key={i} d={`M${528 + i * 12} 1550 V1450`} stroke="#C8382E" strokeWidth={6} />)}</g>}
      {thoan && <g><Roi who="thoan" x={330} y={1820} s={2.4} e="neutral" mieng="neutral" o={noi} nhin={6} dau={4} t={[440, 1430]} p={[500, 1420]} gt={-1} gp={1} />{vach(3).map((_, i) => <path key={i} d={`M${486 + i * 8} 1430 L${520 + i * 18} 1300`} stroke="#C8382E" strokeWidth={7} />)}<Khoi x={540} y={1300} h={320} o={0.5} nga={90} /></g>}
      {ve && <g><Roi who="thuThe" x={300} y={1820} s={2.3} e="sad" mat="xuong" nhin={6} cui={4} t={[460, 1460]} p={[520, 1470]} gt={-1} gp={1} /><Roi who="giu" x={800} y={1820} s={2.3} e="neutral" mat="xuong" nhin={-5} t={[560, 1470]} p={[700, 1560]} gt={-1} gp={1} /><g transform="translate(540 1470)"><circle r={18} fill="none" stroke={L} strokeWidth={9} /><circle r={18} fill="none" stroke="#E0B040" strokeWidth={5} />{[-20, 0, 20].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 18 V70 M0 60 h12 M0 48 h10" stroke="#E0B040" strokeWidth={6} />)}</g></g>}
      <Oi k={0.5} c="#1A0604" />
    </g>
  );
};

/* ---------- 2. mặt tiền đền + sân (ban ngày) ---------- */
/** mặt tiền ba gian: tường vàng nghệ, cột son, ba cửa gỗ, mái ngói rêu. gốc = giữa bậc, rộng ~1100 */
export const MatTien: React.FC<{ x: number; y: number; s?: number; dem?: boolean; cua?: boolean; giay?: boolean }> = ({ x, y, s = 1, dem, cua = true, giay }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M-560 0 V-620 H560 V0Z" fill={dem ? "#8A6A3A" : VOI} stroke={L} strokeWidth={10} />{vach(8).map((_, i) => <ellipse key={i} cx={-520 + r01(i, 3) * 1040} cy={-80 - r01(i, 5) * 480} rx={60 + r01(i, 6) * 80} ry={30 + r01(i, 2) * 40} fill={dem ? "#6A4E2A" : VOI2} opacity={0.5} />)}
  {[-330, 0, 330].map((a, i) => <g key={a}><path d={`M${a - 120} 0 V-420 Q${a} -470 ${a + 120} -420 V0Z`} fill={cua ? (dem ? "#3A1A10" : "#6A3220") : "#2A120C"} stroke={L} strokeWidth={9} />{cua && vach(4).map((_, k) => <path key={k} d={`M${a - 120 + k * 60} -10 V-${430 + (k % 3 ? 10 : 0)}`} stroke={dem ? "#5A2A18" : "#8A4A2A"} strokeWidth={6} />)}{!cua && i === 1 && <Quang x={a} y={-200} r={300} k={0.9} c="#FFB050" />}</g>)}
  {[-500, -165, 165, 500].map((a) => <g key={a}><rect x={a - 30} y={-640} width={60} height={640} fill={SON} stroke={L} strokeWidth={8} /><path d={`M${a - 10} -630 V-10`} stroke="#D86A52" strokeWidth={8} /></g>)}
  {giay && <g transform="translate(-165 -360)"><rect x={-44} y={-200} width={88} height={400} fill="#E02A22" stroke={L} strokeWidth={6} />{["LỄ", "RƯỚC", "CHẦU", "·", "RẰM", "THÁNG", "TÁM"].map((t, i) => <Chu key={i} x={0} y={-160 + i * 56} s={t.length > 3 ? 26 : 38} b={900} a="middle" c={VANG} w={t.length > 3 ? 78 : undefined}>{t}</Chu>)}</g>}
  <path d="M-620 0 H620 V40 H-620Z M-660 40 H660 V84 H-660Z" fill="#9A9088" stroke={L} strokeWidth={8} />
  <MaiDen x={0} y={-620} w={680} h={240} />
</g>;
const San: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("San", variant), hop = has("hop"), ban = has("ban"), goc = has("goc"), thoan = has("thoan"), cong = has("cong");
  const tr = has("gan") && thoan ? "translate(-360 -1060) scale(1.75)" : has("gan") ? "translate(-420 -700) scale(1.7)" : goc ? "translate(-80 -360) scale(1.3)" : undefined;
  return (
    <g><g transform={tr}>
      <Nen c={["#8ECAE6", "#CFE8EE", "#F2EAD0"]} y={900} /><Suong y={700} o={0.3} c="#FFFFFF" />
      <MatTien x={540} y={1040} s={0.92} giay />
      <NgocLan x={-60} y={1240} s={0.95} />
      <SanGach y={1120} />
      {(hop || thoan) && <g><Chieu q={[[120, 1230], [960, 1230], [1080, 1560], [0, 1560]]} n={12} /><Hang y={1420} s={420} ds={["k4", "k7", "k1", "k3", "k6", "k5"]} x0={110} b={170} back p="sit" /><Hang y={1640} s={520} ds={["k8", "k2", "k5", "k1", "k7"]} x0={60} b={240} back p="sit" seed={3} /></g>}
      {ban && <g>{["k5", "k8", "k2", "k6", "k3"].map((w, i) => <Ng key={w} who={w} x={1000 - i * 120} y={1300 + i * 14} size={520 - i * 14} p="hold" flip seed={i * 3} />)}<Ng who="thuThe" x={300} y={1460} size={560} p="sit" e="neutral" /><path d="M60 1330 H620 L650 1500 H30Z" fill="#7A3A22" stroke={L} strokeWidth={9} /><path d="M40 1430 H640" stroke={VANG} strokeWidth={5} /><SoCong x={330} y={1318} s={0.42} r={-2} />{vach(7).map((_, i) => <PhongBi key={i} x={520 + (i % 3) * 30} y={1300 - i * 12} s={0.42} r={-10 + i * 8} />)}<path d="M40 1500 V1660 M640 1500 V1660" stroke={L} strokeWidth={16} /></g>}
      {goc && <g><Chieu q={[[60, 1250], [900, 1250], [1000, 1600], [-40, 1600]]} n={12} /><Hang y={1450} s={460} ds={["k4", "k7", "k1"]} x0={560} b={170} back p="sit" /><Roi who="thuThe" x={300} y={1560} s={1.25} ngoi e="sad" mat="xuong" cui={6} dau={-6} t={[262, 1460]} p={[330, 1458]} gt={1} gp={-1} /><SoCong x={296} y={1478} s={0.18} r={-6} /></g>}
      {cong && <g><Hang y={1480} s={520} ds={["k2", "k7", "k4", "k8", "k1", "k5", "k3"]} x0={60} b={160} back /><Hang y={1720} s={640} ds={["k6", "k3", "k5", "k2", "k8"]} x0={20} b={260} back seed={7} /></g>}
      {has("thu") && <Roi who="thuThe" x={540} y={1150} s={1.45} e="sad" mieng="sad" o={noi} mat={has("cong") ? "mo" : "xuong"} t={[470, has("cong") ? 960 : 1010]} p={[620, has("cong") ? 950 : 1010]} gt={1} gp={-1} />}
      {thoan && <Roi who="thoan" x={540} y={1760} s={2.1} e="angry" mieng="neutral" o={noi} nhin={8} dau={4} t={[470, 1480]} p={[860, 1280]} gt={1} gp={1} />}
    </g><Oi k={0.25} c="#2A1A0A" /></g>
  );
};

/* ---------- 3. ngoài cổng đền ---------- */
const Cong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), lan = has("lan"), tuong = has("tuong"), sang = has("sang") || lan, id = useUid();
  return (
    <g>
      <Nen c={sang ? ["#F6B890", "#FCE2B8", "#F2EED8"] : ["#8ECAE6", "#CFE8EE", "#F2EAD0"]} y={900} />
      {sang && <g><circle cx={820} cy={560} r={90} fill="#FFE8B0" opacity={0.9} /><Quang x={820} y={560} r={400} k={0.8} c="#FFD090" /></g>}
      {/* đồng lúa */}<path d="M-300 820 H1380 V1100 H-300Z" fill="#8AB84A" /><g stroke="#6A9A3A" strokeWidth={4}>{vach(30).map((_, i) => <path key={i} d={`M${-200 + i * 50} 840 l-8 30 M${-180 + i * 50} 900 l-10 40`} />)}</g><Suong y={830} o={0.45} />
      {tuong ? <g>
        <path d="M-300 1200 V520 H620 V1200Z" fill={VOI} stroke={L} strokeWidth={10} /><TuongVoi y0={530} y1={1190} x0={-290} x1={610} /><MaiDen x={140} y={530} w={520} h={180} /><path d="M620 1200 V900 H1380 V1200Z" fill="#A89A8A" stroke={L} strokeWidth={8} />{vach(8).map((_, i) => <path key={i} d={`M${620 + i * 100} 900 V1200`} stroke="#8A7C6E" strokeWidth={4} />)}
        <path d="M640 900 L860 760 L1080 900Z" fill="#9A6A4A" stroke={L} strokeWidth={8} /><CayRom x={980} y={1000} s={0.7} />
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFF" stopOpacity={0} /><stop offset="1" stopColor="#FFF6C0" stopOpacity={0.5} /></linearGradient></defs><path d="M300 1200 L620 900 V1200Z" fill={`url(#${id})`} />
        <path d="M620 520 V1200" stroke={L} strokeWidth={12} /><Chu x={760} y={870} s={28} b={800} a="middle" c="#4A3A2A" w={240}>nhà ông Thự</Chu>
      </g> : <g>
        <MatTien x={600} y={1080} s={0.62} />
        {/* tam quan */}<g transform="translate(540 1200)"><path d="M-480 0 V-440 H-320 V0Z M320 0 V-440 H480 V0Z" fill={VOI} stroke={L} strokeWidth={9} /><path d="M-320 0 V-360 Q0 -440 320 -360 V0" fill="none" stroke={L} strokeWidth={10} /><MaiDen x={0} y={-440} w={420} h={120} /><path d="M-440 -300 H-360 V-120 H-440Z M360 -300 H440 V-120 H360Z" fill={SON} stroke={L} strokeWidth={6} /></g>
      </g>}
      <NgocLan x={tuong ? -80 : 150} y={1300} s={lan ? 1.15 : 0.9} roi={lan} />
      <path d="M-300 1200 H1380 V2300 H-300Z" fill="#B88A5A" /><path d="M-300 1200 H1380" stroke={L} strokeWidth={9} />{vach(16).map((_, i) => <ellipse key={i} cx={r01(i, 3) * 1080} cy={1260 + r01(i, 5) * 600} rx={30 + r01(i, 6) * 40} ry={8} fill="#9A6E44" opacity={0.6} />)}
      {lan && <g>{vach(9).map((_, i) => <path key={i} transform={`translate(${200 + r01(i, 2) * 500} ${1300 + r01(i, 4) * 300}) rotate(${r01(i, 6) * 180})`} d="M-24 0 Q0 -10 24 0 Q0 10 -24 0Z" fill="#FFF8E6" stroke="#B8A880" strokeWidth={2} />)}</g>}
      {has("thoan") && <g><Ng who="k3" x={760} y={1420} size={420} e="surprised" flip /><Ng who="k7" x={880} y={1440} size={420} e="surprised" flip seed={3} /><Roi who="thoan" x={320} y={1760} s={2.3} e="surprised" mat="to" mieng="surprised" nhin={8} t={[260, 1500]} p={[560, 1250]} gt={1} gp={1} /></g>}
      {has("dong") && <g><Hang y={1500} s={500} ds={["k2", "k7", "k4", "k8", "k1", "k5", "k3"]} x0={60} b={160} back /></g>}
      <Oi k={0.25} c="#2A1A0A" />
    </g>
  );
};

export const DEN_BG: Record<string, BgTap> = {
  tuongChauCung: { label: "Tượng Chầu · Cung cấm đền làng: cửa võng thếp vàng, ngai phủ khăn vàng KHÔNG tượng, bát hương chân hương ngả phải. mo = nhìn từ ngoài cửa mở, bà Thoan quay lưng, chổi rơi · quy = ông Thự quỳ thắp hương · thoan = bà Thoan thắp hương (nói được: thêm noi) · gan = cận ngai · ve = tượng về dưới khăn, ông Thự trao chìa khóa", variants: { gan: "gan", mo: "mo", quy: "quy", thoan: "thoan", trong: "trong", ve: "ve" }, render: (v) => <Cung variant={v} /> },
  tuongChauSan: { label: "Tượng Chầu · Sân đền ban ngày: mặt tiền vàng nghệ ba gian, giấy đỏ 'LỄ RƯỚC CHẦU · RẰM THÁNG TÁM' trên cột, cây ngọc lan trái. hop/thoan = làng ngồi chiếu họp (người nói đứng y≈1650) · ban = bàn công đức, ông Thự giữ sổ · goc = ông Thự ngồi góc chiếu cúi mặt · cong = làng đứng quay lưng · gan = cận cửa", variants: { ban: "ban", cong: "cong", gan: "gan", goc: "goc", hop: "hop", noi: "noi", thoan: "thoan", thu: "thu" }, render: (v) => <San variant={v} /> },
  tuongChauCong: { label: "Tượng Chầu · Ngoài cổng đền: tam quan, cây ngọc lan, đồng lúa sương. sang = sáng sớm · lan = rạng đông, cánh ngọc lan rơi · tuong = tường đền giáp nhà ông Thự (cây rơm sau tường) · dong = làng đứng trước cổng", variants: { lan: "lan", sang: "sang", thoan: "thoan", tuong: "tuong" }, render: (v) => <Cong variant={v} /> },
};
