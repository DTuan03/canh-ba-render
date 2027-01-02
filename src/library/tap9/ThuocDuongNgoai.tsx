import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, Cay, Chong, Co, CoThan, Da, DaiToi, DayCo, DenHa, DenThuong, DenTrung, GaVai, M, Nui, Oi, Phu, Quan, Quang, r01, Suoi, Suong, Thac, Thong, Troi, useHas, type Gio } from "./ThuocDuongChung";
import { KH, L, len, Roi, useCum, useDai, useNoi, vach } from "./ThuocDuongNguoi";

/* NGOÀI TRỜI, đoạn dưới: suối nhìn từ xa (ba đền), sân đền Hạ ngày hội, đường chính nghẹt người, lối mòn, quán nước cụ Chanh. */

/* =================== TOÀN CẢNH SUỐI, BA ĐỀN =================== */
/** ba bậc núi, ba thác, ba đền nhỏ dần lên cao. sang: mỗi đền sáng lên 0..1 */
const NenSuoi: React.FC<{ g: Gio; sang?: [number, number, number] }> = ({ g, sang = [0, 0, 0] }) => { const m = M[g]; return <g>
  <Troi g={g} y={760} mx={240} my={260} /><Nui y={700} g={g} /><Suong y={560} g={g} k={0.4} />
  {/* bậc trên cùng: đền Thượng */}
  <path d="M-700 760 Q-100 600 420 640 Q800 560 1780 600 V1100 H-700Z" fill={m.la[2]} stroke={m.vien} strokeWidth={6} />{vach(15).map((_, i) => <Cay key={i} x={-160 + i * 98} y={700 + r01(i, 2) * 40} h={200 + r01(i, 3) * 70} g={g} i={i} />)}
  <Quang x={790} y={600} r={210} k={sang[2]} c="#FFE08A" /><DenThuong x={790} y={690} s={0.52} g={g} den={sang[2] > 0.3} />
  <Suoi g={g} q={[[600, 640, 670], [560, 650, 740], [540, 640, 800]]} /><path d="M430 800 H760 V960 H430Z" fill={m.da} stroke={L} strokeWidth={5} /><Thac x={590} y={800} w={110} h={150} g={g} />
  {/* bậc giữa: đền Trung */}
  <path d="M-700 1000 Q0 860 520 950 Q900 930 1780 900 V1500 H-700Z" fill={m.la[0]} stroke={m.vien} strokeWidth={6} />{[[-60, 980], [40, 1000], [130, 960], [470, 1000], [840, 970], [930, 1000], [1030, 980], [1130, 960]].map(([x, y], i) => <Thong key={i} x={x} y={y} h={380 + r01(i, 5) * 80} w={14} g={g} i={i} />)}
  <Quang x={290} y={960} r={260} k={sang[1]} c="#FFE08A" /><DenTrung x={290} y={1050} s={0.56} g={g} />
  <Suoi g={g} q={[[530, 660, 950], [600, 780, 1040], [560, 760, 1130], [540, 720, 1180]]} /><path d="M400 1180 H900 V1360 H400Z" fill={m.da} stroke={L} strokeWidth={5} />{[430, 520, 800, 870].map((x, i) => <Da key={x} x={x} y={1230 + (i % 2) * 90} s={0.7} g={g} i={i} />)}<Thac x={630} y={1180} w={170} h={170} g={g} />
  {/* bậc dưới: đền Hạ */}
  <path d="M-700 1360 Q200 1280 700 1380 Q1100 1340 1780 1340 V2700 H-700Z" fill={m.dat} stroke={m.vien} strokeWidth={6} /><Cay x={-10} y={1400} h={420} g={g} i={1} /><Cay x={1070} y={1390} h={460} g={g} i={2} />
  <Quang x={300} y={1360} r={360} k={sang[0]} c="#FFE08A" /><DenHa x={290} y={1500} s={0.52} g={g} />
  <Suoi g={g} q={[[520, 760, 1350], [620, 900, 1440], [560, 900, 1580], [260, 760, 1760], [-60, 700, 2300], [-60, 700, 2700]]} />{[[560, 1470], [930, 1500], [860, 1640], [250, 1740], [790, 1850], [130, 1890]].map(([x, y], i) => <Da key={i} x={x} y={y} s={0.7 + (i % 3) * 0.25} g={g} i={i} uot={i % 2 === 0} />)}
  {[[960, 1700], [1010, 1880], [40, 1720]].map(([x, y], i) => <Co key={i} x={x} y={y} s={1.2} g={g} i={i} />)}<Bui x={1040} y={1960} r={190} g={g} i={3} hoa="#F2E8F8" /><Suong y={1180} g={g} k={0.28} />
</g>; };
const SuoiBG: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), cum = useCum("Suoi", variant), f = useCurrentFrame(); const t = (i: number, d: number) => { const a = cum[i]?.from ?? d; return len(f, a, a + 14, 0, 1); }; return <g>
  {/* 2 · suối đá nhiều tầng, mái đền lấp ló */}{has("the") && <g><NenSuoi g="ngay" /><Oi k={0.25} /></g>}
  {/* 4 · ba đền dọc suối, đền nào nhắc tới thì sáng lên */}{has("ba") && <g transform="translate(-60 -70) scale(1.1)"><NenSuoi g="ngay" sang={[t(1, 80), t(2, 110), t(3, 140)]} /><Oi k={0.2} /></g>}
  {/* lời mời: mặt suối gần, lá trôi */}{has("moi") && <g><g transform="translate(-520 -1700) scale(1.75)"><NenSuoi g="xe" /></g>{vach(6).map((_, i) => { const y = (f * 3 + i * 330) % 2100; return <ellipse key={i} cx={420 + Math.sin(y / 160 + i) * 130 - y * 0.12} cy={y} rx={24} ry={10} transform={`rotate(${f * 2 + i * 50} ${420 + Math.sin(y / 160 + i) * 130 - y * 0.12} ${y})`} fill={["#D8A03A", "#B8562E", "#8AA83E"][i % 3]} stroke={L} strokeWidth={3} />; })}<Phu g="xe" /><Oi k={0.35} /></g>}
  {/* 29 · gà gáy: rạng sáng trên suối */}{has("ga") && <g><NenSuoi g="som" sang={[0, 0, 0.5]} /><Phu g="som" /><DaiToi y={230} h={1000} k={0.62} /></g>}
</g>; };

/* =================== ĐỀN HẠ =================== */
const NenHa: React.FC = () => { const g: Gio = "ngay", m = M[g]; return <g>
  <Troi g={g} y={900} mx={900} my={240} /><Nui y={860} g={g} k={0.8} />{[-120, 30, 190, 900, 1060, 1210].map((x, i) => <Cay key={x} x={x} y={960} h={560 + (i % 3) * 90} g={g} i={i} />)}
  <path d="M-700 930 H1780 V2700 H-700Z" fill="#DCC9A0" />{vach(9).map((_, i) => <path key={i} d={`M-700 ${1080 + i * i * 14 + i * 60} H1780`} stroke="#BFA878" strokeWidth={4} />)}{vach(15).map((_, i) => <path key={`d${i}`} d={`M${540 + (i - 7) * 90} 1030 L${540 + (i - 7) * 300} 2300`} stroke="#BFA878" strokeWidth={4} />)}
  <path d="M-700 930 H1780 V1020 H-700Z" fill={m.dat} /><DenHa x={540} y={1060} s={1.02} g={g} /><DayCo a={[-80, 420]} b={[540, 470]} v={50} n={8} /><DayCo a={[540, 470]} b={[1160, 420]} v={50} n={8} />
  {[-20, 1100].map((x, i) => <CoThan key={x} x={x} y={1190} h={660} i={i} flip={i === 1} />)}
  {/* đỉnh đồng, chậu hoa giữa sân */}<g transform="translate(540 1190)" strokeLinejoin="round"><path d="M-70 -90 H70 L56 -20 H-56Z M-50 -20 L-62 20 M50 -20 L62 20 M0 -20 V20" fill="#A87A3A" stroke={L} strokeWidth={7} /><ellipse cy={-90} rx={78} ry={14} fill="#C89A4E" stroke={L} strokeWidth={5} />{[-20, 0, 20].map((q) => <path key={q} d={`M${q} -92 v-60`} stroke="#B8322A" strokeWidth={5} />)}</g>
</g>; };
/** đường chính lên đền Trung: bậc đá đông nghẹt lưng người, bên trái là bụi cây che miệng lối mòn */
const NenNghet: React.FC<{ lui?: number }> = () => { const g: Gio = "ngay", m = M[g], f = useCurrentFrame(); return <g>
  <Troi g={g} y={800} mx={880} my={200} /><Nui y={760} g={g} />{[-60, 120, 940, 1100, 1230].map((x, i) => <Cay key={x} x={x} y={1000} h={700 + (i % 2) * 120} g={g} i={i + 2} />)}<path d="M-700 960 H1780 V2700 H-700Z" fill={m.dat} />
  <path d="M600 760 H820 L1240 2100 H200Z" fill={m.loi} stroke={L} strokeWidth={6} />{vach(11).map((_, i) => <path key={i} d={`M${596 - i * i * 3.4} ${790 + i * i * 9 + i * 14} H${826 + i * i * 3.4}`} stroke="#A88E60" strokeWidth={4 + i * 0.6} />)}
  <DayCo a={[380, 640]} b={[1080, 600]} v={40} n={11} s={0.8} />
  {vach(7).map((_, r) => vach(5).map((__, k) => <Roi key={`${r}${k}`} who={KH[(r * 3 + k * 5) % 8]} x={710 + (k - 2) * (44 + r * 17) + (r % 2) * 16 + Math.sin(f / 14 + r + k) * 3} y={850 + r * 62 + r * r * 7} s={0.36 + r * 0.1} lung />))}
</g>; };
const Ha: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Ha", variant); const nh = Math.sin(f / 5) * 5; return <g>
  {/* 4b · sân đền Hạ ngày hội, đông; bà Mến và "tôi" bước vào sân */}
  {has("hoi") && <g><NenHa />{[[90, 1240, 0], [230, 1300, 1], [360, 1230, 2], [720, 1240, 3], [850, 1310, 4], [980, 1250, 5], [160, 1420, 6], [930, 1440, 7]].map(([x, y, i]) => <Roi key={i} who={KH[i]} x={x} y={y} s={0.72 + (y - 1230) / 700} lung={i % 3 !== 1} e="happy" mieng="happy" nhin={i % 2 ? 4 : -4} />)}
    <Roi who="baMen" x={440} y={1760} s={2.0} lung dau={2} /><Roi who="toi" x={720} y={1790} s={2.15} lung /><Phu g="ngay" /><Oi k={0.25} /></g>}
  {/* 4c · mẹ Sóc dắt con, bé Sóc nhìn quanh, bà Mến cười */}
  {has("me") && <g><g transform="translate(-330 -420) scale(1.5)"><NenHa />{[[250, 1230, 5], [820, 1260, 3], [940, 1220, 6]].map(([x, y, i]) => <Roi key={i} who={KH[i]} x={x} y={y} s={0.7} lung />)}</g>
    <Roi who="baMen" x={880} y={1790} s={2.4} e="happy" mieng="happy" nhin={-5} t={[790, 1470]} p={[930, 1480]} /><Roi who="me" x={330} y={1800} s={2.6} e="happy" mieng="happy" nhin={5} p={[520, 1500]} /><Roi who="soc" x={620} y={1800} s={1.62} e="neutral" mieng="neutral" nhin={len(f, 20, 60, -6, 7)} dau={len(f, 20, 60, -6, 6)} t={[520, 1500]} /><Phu g="ngay" /><Oi k={0.28} /></g>}
  {/* 5 · đường chính nghẹt người, Sóc kéo tay mẹ, chỉ bụi cây bên trái */}
  {has("nghet") && <g><NenNghet /><Bui x={60} y={1500} r={250} g="ngay" i={2} hoa="#F6E6F0" /><Roi who="me" x={840} y={1860} s={2.7} e="neutral" mieng="neutral" nhin={-6} dau={-5} t={[640, 1500]} /><Roi who="soc" x={470} y={1840} s={2.05} e="happy" mieng="happy" o={noi} nhin={3} dau={5} p={[640, 1500]} t={[250 + nh, 1440]} gt={-1} /><Phu g="ngay" /><Oi k={0.3} /></g>}
  {/* 5b · Sóc kéo mẹ rẽ vào sau bụi cây, bỏ lại dòng người */}
  {has("keo") && (() => { const d = len(f, 0, 90, 0, -150); return <g><g transform="translate(-100 -120) scale(1.12)"><NenNghet /></g><Roi who="me" x={720 + d} y={1820} s={2.5} lung ng={-3} t={[510 + d, 1500]} /><Roi who="soc" x={380 + d} y={1800 + Math.abs(nh)} s={1.75} lung ng={-6} p={[510 + d, 1500]} t={[250 + d, 1400]} gt={-1} /><Bui x={-60} y={1830} r={300} g="ngay" i={1} hoa="#F6E6F0" /><Bui x={330} y={2060} r={230} g="ngay" i={2} /><Phu g="ngay" /><Oi k={0.3} /></g>; })()}
</g>; };

/* =================== LỐI MÒN =================== */
/** lối mòn cỏ mọc kín giữa rừng, uốn lên phía xa. g: giờ */
export const NenMon: React.FC<{ g: Gio }> = ({ g }) => { const m = M[g], f = useCurrentFrame(); return <g>
  <Troi g={g} y={800} mx={560} my={360} /><Nui y={820} g={g} k={0.7} /><Suong y={800} g={g} k={0.4} />
  <path d="M-700 900 Q540 800 1780 900 V2700 H-700Z" fill={m.dat} />{[340, 440, 660, 760].map((x, i) => <Cay key={x} x={x} y={930 + (i % 2) * 24} h={460 + i * 30} g={g} i={i} />)}
  <path d="M520 900 Q600 1000 500 1120 Q380 1270 520 1430 Q700 1620 400 2700 H900 Q940 1640 700 1420 Q540 1270 600 1120 Q680 1000 566 900Z" fill={m.loi} stroke={m.vien} strokeWidth={5} />
  {vach(22).map((_, i) => { const t = i / 21, y = 960 + t * t * 900 + t * 60; return <Co key={i} x={540 + Math.sin(i * 2.1) * (30 + t * 130)} y={y} s={0.4 + t * 0.9} g={g} i={i} />; })}
  {[[-40, 1180, 900], [170, 1060, 760], [900, 1060, 780], [1120, 1200, 940]].map(([x, y, h], i) => <Cay key={i} x={x} y={y} h={h} g={g} i={i + 1} />)}{[[120, 1330, 170], [960, 1340, 180], [-20, 1560, 220], [1110, 1580, 230]].map(([x, y, r], i) => <Bui key={i} x={x} y={y} r={r} g={g} i={i} hoa={i % 2 ? "#F4D8E4" : undefined} />)}
  {(g === "ngay" || g === "xe") && vach(5).map((_, i) => <path key={i} d={`M${300 + i * 130} -100 L${120 + i * 200} 1500 L${230 + i * 200} 1500 L${350 + i * 130} -100Z`} fill="#FFF4C0" opacity={0.07 + 0.03 * Math.sin(f / 30 + i)} />)}
  {vach(8).map((_, i) => <circle key={i} cx={(r01(i, 7) * 1100 + f * 0.6) % 1100} cy={700 + r01(i, 8) * 800 + Math.sin(f / 26 + i) * 30} r={g === "dem" ? 6 : 4} fill={g === "dem" ? "#D8F27A" : "#FFF8D0"} opacity={0.35 + 0.4 * Math.abs(Math.sin(f / 17 + i))} />)}
</g>; };
const Mon: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(); const b = (i: number) => Math.abs(Math.sin(f / 7 + i)) * 10; return <g>
  {/* 2b · Sóc đi đầu dắt cả đoàn, mắt nhìn thẳng */}
  {has("dan") && <g><NenMon g="xe" /><Roi who="toi" x={760} y={1370 - b(3)} s={1.25} e="neutral" mieng="neutral" nhin={-3} /><Roi who="k3" x={400} y={1350 - b(1)} s={1.15} e="neutral" mieng="neutral" nhin={3} /><Roi who="baMen" x={300} y={1590 - b(2)} s={1.75} e="neutral" mieng="neutral" nhin={4} /><Roi who="me" x={800} y={1620 - b(0)} s={1.85} e="sad" mieng="sad" nhin={-5} /><Roi who="soc" x={540} y={1800 - b(1.5)} s={2.0} e="neutral" mieng="neutral" p={[660, 1480]} /><Co x={90} y={1930} s={2} g="xe" i={2} /><Co x={1000} y={1940} s={2.1} g="xe" i={5} /><Phu g="xe" /><Oi k={0.38} /></g>}
  {/* 5c · sau bụi cây: lối mòn có thật, cỏ mọc kín; Sóc bước thẳng vào, mẹ và "tôi" sững lại phía sau */}
  {has("re") && <g><NenMon g="ngay" /><Roi who="soc" x={560} y={len(f, 0, 150, 1500, 1360) - b(1)} s={len(f, 0, 150, 1.35, 1.1)} lung /><Roi who="me" x={330} y={1860} s={2.4} lung dau={4} /><Roi who="toi" x={800} y={1890} s={2.5} lung dau={-4} /><Bui x={-60} y={1960} r={260} g="ngay" i={1} /><Bui x={1160} y={1960} r={240} g="ngay" i={2} /><Phu g="ngay" /><Oi k={0.3} /></g>}
</g>; };

/* =================== QUÁN NƯỚC =================== */
const NenQuan: React.FC<{ g?: Gio; ga?: boolean; chen?: number; cu?: React.ReactNode }> = ({ g = "ngay", ga, chen, cu }) => { const m = M[g]; return <g>
  <Troi g={g} y={820} mx={140} my={240} /><Nui y={800} g={g} k={0.8} />{[-90, 70, 960, 1140].map((x, i) => <Cay key={x} x={x} y={1080} h={820 + (i % 2) * 100} g={g} i={i} />)}<path d="M-700 1040 Q540 980 1780 1040 V2700 H-700Z" fill={m.dat} />
  <path d="M-700 1520 Q200 1360 540 1400 Q900 1420 1780 1330 V1560 Q1000 1640 700 1700 Q300 1780 -700 1900Z" fill={m.loi} stroke={m.vien} strokeWidth={5} /><Quan x={560} y={1330} s={1.06} g={g} ga={ga} />{cu}<Chong x={560} y={1250} s={0.95} g={g} chen={chen} />
  <Bui x={70} y={1390} r={150} g={g} i={1} hoa="#F4E0A0" /><Bui x={1060} y={1380} r={150} g={g} i={3} />{vach(12).map((_, i) => <Co key={i} x={-60 + i * 110} y={1470 + r01(i, 3) * 60 - (i > 5 ? 50 : 0)} s={0.6 + r01(i, 4) * 0.4} g={g} i={i} />)}
</g>; };
const Cu: React.FC<{ e?: "happy" | "neutral" | "sad"; nhin?: number; o?: number; dau?: number; t?: [number, number]; p?: [number, number]; mat?: "mo" | "xuong" | "cuoi" }> = ({ e = "neutral", nhin = 0, o, dau, t = [470, 1215], p = [640, 1215], mat }) => <Roi who="chanh" x={560} y={1385} s={1.55} quy e={e} mieng={e} nhin={nhin} o={o} dau={dau} cong={5} t={t} p={p} mat={mat} />;
const QuanBG: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Quan", variant), dai = useDai("Quan", variant, 150); return <g>
  {/* 6 · cuối lối mòn: quán nước, bà cụ lưng còng ngồi sau chõng; Sóc và mẹ đi tới (lưng) */}
  {has("den") && <g><NenQuan cu={<Cu mat="xuong" />} /><Roi who="me" x={870} y={1830} s={2.1} lung /><Roi who="soc" x={len(f, 0, 70, 700, 640)} y={1780} s={1.4} lung /><Phu g="ngay" /><Oi k={0.28} /></g>}
  {/* 6b · Sóc đứng lại trước chõng, nhìn bà cụ, nhìn mãi */}
  {has("nhin") && <g><g transform="translate(-560 -720) scale(1.6)"><NenQuan cu={<Cu nhin={-5} dau={-4} />} /></g><Roi who="soc" x={210} y={1870} s={2.35} e="neutral" mieng="neutral" nhin={7} dau={len(f, 10, 70, 0, 12)} /><Phu g="ngay" /><Oi k={0.35} /></g>}
  {/* 6c · cận bé Sóc nghiêng đầu nói như người lớn */}
  {has("hoi") && <g><g transform="translate(-1100 -900) scale(2.1)"><NenQuan /></g><Roi who="soc" x={520} y={2230} s={3.9} e="sad" mieng="neutral" o={noi} nhin={5} dau={10} /><Phu g="ngay" /><Oi k={0.42} /></g>}
  {/* 7 · mẹ Sóc cuống quýt xin lỗi, kéo con lại */}
  {has("xin") && <g><g transform="translate(-520 -620) scale(1.5)"><NenQuan cu={<Cu e="happy" nhin={-5} />} /></g><Roi who="me" x={340} y={1950} s={2.9} e="sad" mieng="sad" o={noi} nhin={6} dau={8 + Math.sin(f / 6) * 3} t={[300, 1530]} p={[520, 1600]} /><Roi who="soc" x={640} y={1960} s={1.95} e="neutral" mieng="neutral" nhin={6} /><Roi who="me" x={340} y={1950} s={2.9} chiTay khongT p={[575, 1580]} dau={8} /><Phu g="ngay" /><Oi k={0.35} /></g>}
  {/* 7b · cận cụ Chanh cười móm mém */}
  {has("cuoi") && <g><g transform="translate(-760 -1150) scale(2.1)"><NenQuan /></g><Roi who="chanh" x={540} y={2190} s={3.9} e="happy" mieng="happy" mat="cuoi" o={noi * 0.8} nhin={-4} dau={-4} cong={4} /><Phu g="ngay" /><Oi k={0.38} /></g>}
  {/* 8 · cụ Chanh nhìn theo, nụ cười tắt dần */}
  {has("tat") && (() => { const k = f > dai * 0.5; return <g><g transform="translate(-420 -560) scale(1.45)"><NenQuan cu={<Cu e={k ? "sad" : "happy"} nhin={6} dau={4} mat={k ? "mo" : "cuoi"} />} /></g><Roi who="toi" x={150} y={1960} s={2.6} lung dau={6} /><Phu g="ngay" /><Oi k={0.35} /></g>; })()}
  {/* 8b · quán nhìn chính diện: mái lá, vách nứa, lọ kẹo; không có biển nào */}
  {has("khong") && <g><g transform={`translate(${len(f, 0, dai, -560, -260)} -640) scale(1.6)`}><NenQuan /></g><Phu g="ngay" /><Oi k={0.4} /></g>}
  {/* 28 · năm sau: quán vẫn mở, hai chén chè, con gà vải trên giá, khách ngồi nghe */}
  {has("nam") && <g><NenQuan g="som" ga chen={2} cu={<Cu e="neutral" nhin={-3} />} /><Roi who="k2" x={220} y={1640} s={1.6} quy lung /><Roi who="k1" x={930} y={1660} s={1.65} quy lung /><Roi who="toi" x={620} y={1960} s={2.1} lung /><Phu g="som" /><Oi k={0.28} /></g>}
  {/* 28b · cụ kể, hai tay nâng con gà vải cho khách xem */}
  {has("ke") && <g><g transform="translate(-540 -790) scale(1.75)"><NenQuan g="som" cu={<g><Cu e="neutral" nhin={3} dau={3} t={[530, 1188]} p={[604, 1188]} /><GaVai x={567} y={1176} s={0.4} /></g>} /></g><Roi who="k5" x={110} y={2160} s={2.7} lung /><Roi who="k4" x={990} y={2180} s={2.7} lung /><Phu g="som" /><Oi k={0.32} /></g>}
  {/* 28c · khách trách, cụ gật đầu, mắt nhìn xuống */}
  {has("gat") && <g><g transform="translate(-760 -1150) scale(2.1)"><NenQuan g="som" ga /></g><Roi who="chanh" x={560} y={2190} s={3.8} e="sad" mieng="neutral" mat="xuong" cui={Math.max(0, Math.sin(f / 13)) * 10} dau={-2} cong={4} /><Roi who="k7" x={70} y={2280} s={3.2} lung dau={5} /><Phu g="som" /><Oi k={0.38} /></g>}
  {/* 22c · một đời cụ Chanh bên cái quán: cô gái trẻ, bà trung niên, bà cụ; cả ba đều nhìn xuống */}
  {has("doi") && (() => { const o = (i: number) => len(f, dai * 0.08 + i * dai * 0.2, dai * 0.08 + i * dai * 0.2 + 16, 0, 1); return <g><g transform="translate(-200 -300) scale(1.25)"><NenQuan g="xe" /></g><g opacity={o(0)}><Roi who="chanhTre" x={190} y={1620} s={1.95} e="sad" mieng="sad" mat="xuong" /></g><g opacity={o(1)}><Roi who="chanhGiua" x={520} y={1690} s={2.05} e="sad" mieng="sad" mat="xuong" /></g><g opacity={o(2)}><Roi who="chanh" x={850} y={1760} s={2.1} e="sad" mieng="sad" mat="xuong" cong={9} t={[770, 1470]} gay="t" /></g><Phu g="xe" k={2} /><Oi k={0.45} c="#1A1008" /></g>; })()}
</g>; };

export const NGOAI_BG: Record<string, BgTap> = {
  thuocDuongSuoi: { label: "Suối đá ba bậc thác, ba ngôi đền nhỏ dần lên cao. the · ba (đền sáng dần) · moi (mặt suối, lá trôi) · ga (rạng sáng)", outdoor: true, variants: {the: "2 · suối đá nhiều tầng, mái đền lấp ló", ba: "4 · ba đền dọc suối, đền nào nhắc tới thì sáng lên", moi: "lời mời: mặt suối gần, lá trôi", ga: "29 · gà gáy: rạng sáng trên suối"}, render: (v) => <SuoiBG variant={v} /> },
  thuocDuongHa: { label: "Đền Hạ rộng năm gian, ngày hội, nắng. hoi · me · nghet (đường nghẹt người, thêm noi) · keo", outdoor: true, variants: {hoi: "4b · sân đền Hạ ngày hội, đông; bà Mến và tôi bước vào sân", me: "4c · mẹ Sóc dắt con, bé Sóc nhìn quanh, bà Mến cười", nghet: "5 · đường chính nghẹt người, Sóc kéo tay mẹ, chỉ bụi cây bên trái", keo: "5b · Sóc kéo mẹ rẽ vào sau bụi cây, bỏ lại dòng người", noi: "người trong cảnh mở miệng theo giọng"}, render: (v) => <Ha variant={v} /> },
  thuocDuongMon: { label: "Lối mòn cỏ mọc kín trong rừng. dan · re", outdoor: true, variants: {dan: "2b · Sóc đi đầu dắt cả đoàn, mắt nhìn thẳng", re: "5c · sau bụi cây: lối mòn có thật, cỏ mọc kín; Sóc bước thẳng vào, mẹ và tôi sững lại phía sau"}, render: (v) => <Mon variant={v} /> },
  thuocDuongQuan: { label: "Quán nước mái lá bên lối mòn. den · nhin · hoi · xin · cuoi · tat · khong · nam · ke · gat · doi", outdoor: true, variants: {den: "6 · cuối lối mòn: quán nước, bà cụ lưng còng ngồi sau chõng; Sóc và mẹ đi tới (lưng)", nhin: "6b · Sóc đứng lại trước chõng, nhìn bà cụ, nhìn mãi", hoi: "6c · cận bé Sóc nghiêng đầu nói như người lớn", xin: "7 · mẹ Sóc cuống quýt xin lỗi, kéo con lại", cuoi: "7b · cận cụ Chanh cười móm mém", tat: "8 · cụ Chanh nhìn theo, nụ cười tắt dần", khong: "8b · quán nhìn chính diện: mái lá, vách nứa, lọ kẹo; không có biển nào", nam: "28 · năm sau: quán vẫn mở, hai chén chè, con gà vải trên giá, khách ngồi nghe", ke: "28b · cụ kể, hai tay nâng con gà vải", gat: "28c · khách trách, cụ gật đầu, mắt nhìn xuống", doi: "22c · một đời cụ Chanh bên cái quán: cô gái trẻ, bà trung niên, bà cụ; cả ba đều nhìn xuống", noi: "người trong cảnh mở miệng theo giọng"}, render: (v) => <QuanBG variant={v} /> },
};
