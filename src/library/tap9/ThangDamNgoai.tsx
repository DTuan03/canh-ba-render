import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BaGac, BatVia, ChoXa, Chu, Container, KhungNha, Nen, NhaOng, Oi, PhongBi, Quang, r01, SapKho, To, Troi, useHas, DoXay, TUONG } from "./ThangDamChung";
import { L, len, Roi, useNoi, vach, type P2 } from "./ThangDamNguoi";

/* NGOÀI NHÀ: CHỢ HUYỆN (sạp hàng khô của mẹ, mái tôn, bạt) · NGÕ nhà mẹ (nhà ống hai tầng sơn vàng kem, cột điện, xe máy) · QUỐC LỘ đêm (xe container)
 * · CỔNG NHÀ THẦY ĐIỂN (cổng sắt, khung nhà ba tầng bỏ dở) · CÔNG TRÌNH huyện bên (giàn giáo). Ý Yên, Nam Định ngày nay. */
/** nền chợ: lối đi lát xi măng, sạp mẹ (x 540, mép trước y 1340), dãy sạp xa sau lưng */
const Cho: React.FC<{ g?: "som" | "ngay"; trong?: boolean; khac?: boolean }> = ({ g = "som", trong, khac }) => <g>
  <Troi g={g} y={700} /><ChoXa y={900} /><path d="M-300 880 H1380 V2400 H-300Z" fill="#B8B2A4" />{vach(10).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 120} 900 L${540 + (i - 5) * 380} 2400`} stroke="#A8A294" strokeWidth={4} />)}
  {/* dây điện, bóng đèn chợ */}<path d="M-300 260 Q540 340 1380 250" stroke={L} strokeWidth={4} fill="none" />{[160, 520, 880].map((x) => <g key={x}><path d={`M${x} 300 V340`} stroke={L} strokeWidth={3} /><circle cx={x} cy={352} r={16} fill={g === "som" ? "#FFF2C0" : "#F2F2EE"} stroke={L} strokeWidth={3} />{g === "som" && <Quang x={x} y={360} r={160} k={0.4} c="#FFE0A0" />}</g>)}
  <SapKho x={540} y={1340} s={1.1} trong={trong} khac={khac} />
</g>;
/** ngõ xóm: tường rào, nhà ống mẹ (x 600), cột điện, dây điện; g: giờ */
const Ngo: React.FC<{ g: "ngay" | "chieu" | "som" | "dem" | "toi"; tho?: boolean; den?: boolean; cuaMo?: boolean }> = ({ g, tho, den, cuaMo }) => {
  const f = useCurrentFrame(), toi = g === "dem" || g === "toi";
  return <g>
    <Troi g={g === "toi" ? "dem" : g} y={900} />
    {/* nhà hàng xóm hai bên */}<path d="M-300 1500 V420 H260 V1500Z" fill={toi ? "#3A3648" : "#D8C8D8"} stroke={L} strokeWidth={6} /><rect x={-100} y={560} width={220} height={260} fill={toi ? "#E8C070" : "#7A9AB4"} stroke={L} strokeWidth={5} /><path d="M880 1500 V520 H1380 V1500Z" fill={toi ? "#36404A" : "#BFD8C8"} stroke={L} strokeWidth={6} /><rect x={960} y={640} width={200} height={240} fill={toi ? "#3A3A44" : "#7A9AB4"} stroke={L} strokeWidth={5} />
    <NhaOng x={570} y={1500} s={1.06} tho={tho} den={den} cua={!cuaMo} />
    {/* cột điện, dây */}<rect x={180} y={200} width={26} height={1320} fill="#9A968C" stroke={L} strokeWidth={5} />{vach(3).map((_, i) => <path key={i} d={`M-300 ${260 + i * 26} Q200 ${300 + i * 26} 1380 ${240 + i * 30}`} stroke={L} strokeWidth={3} fill="none" />)}
    {/* đường ngõ bê tông */}<path d="M-300 1500 H1380 V2400 H-300Z" fill={toi ? "#4A4A50" : "#B8B4AA"} />{vach(6).map((_, i) => <path key={i} d={`M${-300 + i * 300} ${1600 + i * 40} h200`} stroke={toi ? "#3A3A40" : "#A09C92"} strokeWidth={5} />)}<path d="M-300 1500 H1380" stroke={L} strokeWidth={5} />
    {/* chậu cây, xe đạp dựng tường */}<g transform="translate(940 1500)"><path d="M-40 0 L-34 -60 H34 L40 0Z" fill="#A85A3A" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <ellipse key={i} cx={-20 + i * 10} cy={-80 - (i % 2) * 20} rx={14} ry={30} fill="#4A8A3A" stroke={L} strokeWidth={2} transform={`rotate(${-30 + i * 15} ${-20 + i * 10} -70)`} />)}</g>
    {toi && <rect x={-300} y={-300} width={1680} height={2700} fill="#06060E" opacity={g === "dem" ? 0.4 : 0.25} />}
  </g>;
};
const Ngoai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Ngoai", variant);
  return (
    <g>
      {/* ---------- CHỢ ---------- */}
      {/* 4 · sáng sớm chợ huyện: mẹ ngồi giữa sạp hàng khô (nấm hương, măng, miến, mộc nhĩ) */}
      {has("choSang") && <g><Cho g="som" /><Roi who="me" x={540} y={1240} s={1.35} e="happy" mieng="happy" nhin={-3} t={[460, 1130]} p={[620, 1120]} /><SapKhoTruoc /><Roi who="h2" x={900} y={1760} s={1.6} flip e="neutral" mieng="neutral" nhin={-5} /><Oi k={0.4} /></g>}
      {/* 2b · cái sạp ba mươi năm trống trơn, dán tờ SANG NHƯỢNG; mẹ đứng nhìn */}
      {has("sangNhuong") && <g><Cho g="ngay" trong /><Roi who="me" x={300} y={1720} s={1.6} lung /><Oi k={0.4} /></g>}
      {/* 14 · mẹ ký giấy sang nhượng trên mặt sạp, người mua đếm tiền; Sởi đứng sau, tay đút túi */}
      {has("ky") && (() => { const g = Math.sin(f / 5) * 6; return <g><Cho g="ngay" /><Roi who="mua" x={820} y={1640} s={1.45} flip e="neutral" mieng="neutral" mat="xuong" nhin={-5} t={[720, 1360 + g]} p={[780, 1360]} />{vach(3).map((_, i) => <To key={i} x={740 + i * 8} y={1350 - i * 4 + g} s={0.3} r={-20 + i * 10} menh={50} />)}
        <Roi who="soi" x={160} y={1700} s={1.5} e="sad" mieng="sad" nhin={5} t={[110, 1480]} p={[210, 1480]} /><Roi who="me" x={460} y={1660} s={1.45} e="sad" mieng="sad" mat="xuong" dau={6} p={[540, 1380]} />
        <g transform="translate(560 1370) rotate(-6)"><rect x={-70} y={-44} width={140} height={88} fill="#F6F2E4" stroke={L} strokeWidth={3} /><Chu x={0} y={-16} s={13} c="#1E2A6A" a="middle" b={800}>GIẤY SANG NHƯỢNG</Chu>{vach(3).map((_, i) => <path key={i} d={`M-56 ${2 + i * 12} H56`} stroke="#9A9AA4" strokeWidth={2} />)}</g><Oi k={0.4} /></g>; })()}
      {/* 14b · Sởi đứng sau lưng mẹ, tay đút túi, cúi nhìn xuống (mẹ quay lưng, tiền cảnh) */}
      {has("soi") && <g><g transform="translate(-250 -500) scale(1.45)"><Cho g="ngay" /></g><Roi who="soi" x={620} y={1820} s={2.4} e="sad" mieng="sad" mat="xuong" dau={6} t={[540, 1500]} p={[700, 1500]} /><Roi who="me" x={250} y={2120} s={3.0} lung /><Oi k={0.45} /></g>}
      {/* 14c · mẹ nói, không nhìn con: mắt nhìn sang cái sạp */}
      {has("meNoi") && <g><g transform="translate(-450 -650) scale(1.6)"><Cho g="ngay" /></g><Roi who="me" x={420} y={2060} s={3.2} e="sad" mieng="sad" nhin={-8} dau={-4} o={noi} /><Roi who="soi" x={960} y={2100} s={3.0} flip lung /><Oi k={0.45} /></g>}
      {/* 14d · Sởi im, quay mặt đi, nhìn ra lối chợ */}
      {has("im") && <g><g transform="translate(-40 -260) scale(1.25)"><Cho g="ngay" /></g><Roi who="soi" x={760} y={1820} s={2.2} flip e="sad" mieng="sad" mat="xuong" nhin={-6} /><Oi k={0.5} /></g>}
      {/* 29 · ra Giêng: mẹ ngồi trên tấm bạt ở vỉa hè đầu chợ, nhìn sang cái sạp cũ giờ người khác bán */}
      {has("viaHe") && <g><g transform="translate(270 -180) scale(0.78)"><Cho g="ngay" khac /></g><Roi who="mua" x={690} y={1050} s={0.95} e="neutral" mieng="neutral" nhin={-4} /><path d="M-300 1500 H1380 V2400 H-300Z" fill="#C8C2B2" />{vach(8).map((_, i) => <path key={i} d={`M${-300 + i * 220} 1500 V2400`} stroke="#A8A294" strokeWidth={4} />)}<path d="M-300 1500 H1380 V1520 H-300Z" fill="#8A8478" stroke={L} strokeWidth={4} /><BatVia x={380} y={1660} s={1.1} /><Roi who="me" x={240} y={1700} s={1.4} ngoi flip e="sad" mieng="sad" nhin={-2} dau={-4} them={{ shirt: "#5A2A3E" }} /><Oi k={0.45} /></g>}
      {/* 29b · Sởi ngồi xuống bạt cạnh mẹ; cả hai nhìn sang sạp cũ */}
      {has("nhin") && <g><g transform="translate(270 -180) scale(0.78)"><Cho g="ngay" khac /></g><Roi who="mua" x={690} y={1050} s={0.95} e="neutral" mieng="neutral" nhin={-4} /><path d="M-300 1500 H1380 V2400 H-300Z" fill="#C8C2B2" />{vach(8).map((_, i) => <path key={i} d={`M${-300 + i * 220} 1500 V2400`} stroke="#A8A294" strokeWidth={4} />)}<path d="M-300 1500 H1380 V1520 H-300Z" fill="#8A8478" stroke={L} strokeWidth={4} /><BatVia x={460} y={1720} s={1.3} /><Roi who="me" x={330} y={1980} s={2.0} ngoi lung /><Roi who="soi" x={620} y={1990} s={2.0} ngoi lung /><Oi k={0.45} /></g>}
      {/* ---------- ĐƯỜNG, NGÕ ---------- */}
      {/* 4b · đêm quốc lộ: xe container đầu kéo xanh, Sởi trong ca bin, đèn pha */}
      {has("container") && <g><Troi g="dem" y={1200} /><path d="M-300 1200 H1380 V2400 H-300Z" fill="#26262C" /><path d="M-300 1500 H1380" stroke="#E8E0B0" strokeWidth={10} strokeDasharray="80 60" strokeDashoffset={-f * 30} /><path d="M-300 1200 H1380" stroke="#5A5A62" strokeWidth={8} />
        {vach(6).map((_, i) => <g key={i} transform={`translate(${((i * 260 - f * 12) % 1600 + 1600) % 1600 - 260} 1200)`}><rect x={-6} y={-260} width={12} height={260} fill="#5A5A62" /><path d="M0 -260 h60" stroke="#5A5A62" strokeWidth={8} /><Quang x={60} y={-250} r={120} k={0.5} c="#FFD890" /></g>)}
        <g transform="translate(200 0)"><Container x={300} y={1440} s={0.72} den><g transform="translate(470 -360) scale(0.62)"><Roi who="soi" x={0} y={240} s={0.9} flip e="neutral" mieng="neutral" nhin={-3} /></g></Container></g><Oi k={0.5} /></g>}
      {/* 4c · ngõ nhà: ngôi nhà hai tầng mới trát vữa xám; mẹ đứng ngõ ngước nhìn */}
      {has("nhaMoi") && <g><Ngo g="chieu" tho /><DoXay x={880} y={1560} s={1.0} kieu="cat" /><DoXay x={260} y={1560} s={0.9} kieu="gach" /><Roi who="me" x={420} y={1900} s={2.0} lung dau={-6} /><Oi k={0.4} /></g>}
      {/* 6 · thầy Điển (áo khoác da) đến ngõ, ông Kiệm đội mũ cối đi sau; mẹ ra cửa đón */}
      {has("thayDen") && (() => { const x = len(f, 0, 90, 60, 300); return <g><Ngo g="ngay" /><Roi who="me" x={760} y={1620} s={1.4} flip e="neutral" mieng="neutral" nhin={-6} t={[700, 1400]} p={[740, 1390]} /><Roi who="kiem" x={x - 160} y={1740} s={1.5} e="neutral" mieng="neutral" nhin={5} /><Roi who="dien" x={x + 40} y={1780} s={1.6} e="neutral" mieng="neutral" nhin={5} t={[x - 10, 1580]} /><Oi k={0.4} /></g>; })()}
      {/* 15b · sáng, đúng một xe ba gác gạch vụn lưng lửng ra ngõ; Sởi đứng cửa nhìn theo */}
      {has("motXe") && <g><Ngo g="som" cuaMo /><Roi who="soiAo" x={590} y={1500} s={1.25} e="neutral" mieng="neutral" mat="xuong" nhin={-4} /><BaGac x={len(f, 0, 200, 560, 300)} y={1760} s={1.1} day={0.3} chay flip /><Oi k={0.45} /></g>}
      {/* mời theo dõi · đêm ngõ vắng, nhà mẹ sáng đèn tầng một */}
      {has("moi") && <g><Ngo g="dem" den /><Oi k={0.5} /></g>}
      {/* ---------- NHÀ THẦY, CÔNG TRÌNH ---------- */}
      {/* 27 · trước cổng nhà thầy Điển: mấy nhà trong xã đứng kín, có người giơ ảnh cái cổng, cái bếp nhà mình; xa xa khung nhà ba tầng của thầy */}
      {has("congThay") && <g><Troi g="ngay" y={1100} /><KhungNha x={820} y={1200} s={0.7} /><path d="M-300 1200 H1380 V2400 H-300Z" fill="#B8B4AA" /><CongThay /><Dong /><Oi k={0.4} /></g>}
      {/* 27b · thầy Điển đưa phong bì cho mẹ trước cổng, mặt không ngẩng lên */}
      {has("traTien") && <g><Troi g="chieu" y={1100} /><KhungNha x={860} y={1200} s={0.7} /><path d="M-300 1200 H1380 V2400 H-300Z" fill="#B8B4AA" /><CongThay /><Roi who="dien" x={700} y={1760} s={1.6} flip e="sad" mieng="sad" mat="xuong" dau={6} t={[560, 1480]} /><PhongBi x={545} y={1480} s={0.35} r={-10} chu="" /><Roi who="me" x={340} y={1760} s={1.55} e="neutral" mieng="neutral" nhin={5} p={[520, 1490]} /><Oi k={0.4} /></g>}
      {/* 27c · chiều tà, khung nhà ba tầng của thầy trơ cột, cỏ mọc, biển BÁN ĐẤT */}
      {has("khung") && <g><Troi g="chieu" y={1350} /><path d="M-300 1350 H1380 V2400 H-300Z" fill="#8A8A62" /><KhungNha x={560} y={1500} s={1.15} ban /><Oi k={0.45} /></g>}
      {/* 28 · công trình huyện bên: ông Kiệm gánh hai xô vữa, làm phụ hồ cho thợ trẻ trên giàn giáo */}
      {has("phuHo") && (() => { const n = Math.sin(f / 6) * 6; return <g><Troi g="ngay" y={1400} /><path d="M100 1500 V500 H1000 V1500Z" fill="#B8B4AA" stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <path key={i} d={`M100 ${700 + i * 220} H1000`} stroke="#9A968C" strokeWidth={4} />)}<g stroke="#5A6A7A" strokeWidth={10}>{[60, 400, 760, 1040].map((x) => <path key={x} d={`M${x} 1500 V420`} />)}{[1200, 900, 620].map((y) => <path key={y} d={`M40 ${y} H1060`} />)}</g><path d="M40 900 H1060 V920 H40Z" fill="#B88A52" stroke={L} strokeWidth={4} />
        <Roi who="thoTre" x={600} y={905} s={1.1} flip e="neutral" mieng="neutral" nhin={-5} t={[520, 760]} /><path d="M-300 1500 H1380 V2400 H-300Z" fill="#A89A7A" />
        <Roi who="kiem" x={480} y={1840 + n * 0.3} s={1.7} e="sad" mieng="sad" mat="xuong" dau={6} t={[400, 1440]} p={[560, 1440]} /><path d="M280 1440 L680 1430" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M280 1440 L680 1430" stroke="#B88A52" strokeWidth={8} strokeLinecap="round" />{[[280, 1440], [680, 1430]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y} L${x - 40} ${y + 160} M${x} ${y} L${x + 40} ${y + 160}`} stroke={L} strokeWidth={3} /><g transform={`translate(${x} ${y + 260})`}><DoXay x={0} y={0} s={0.9} kieu="xo" /></g></g>)}<Oi k={0.4} /></g>; })()}
    </g>
  );
};
/** mặt trước bệ sạp vẽ đè lên người ngồi trong sạp (để mẹ ngồi sau quầy) */
const SapKhoTruoc: React.FC = () => <g transform="translate(540 1340) scale(1.1)" strokeLinejoin="round"><path d="M-420 0 V-110 H420 V0Z" fill="#D8D2C4" stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <path key={i} d={`M${-420 + i * 120} -110 V0`} stroke="#B8B2A4" strokeWidth={3} />)}<path d="M-430 -110 H430 V-124 H-430Z" fill="#8A6A44" stroke={L} strokeWidth={4} />
  {[[-300, "#7A4A2A"], [-100, "#C8A260"], [110, "#F2EEE6"], [310, "#2A1E1A"]].map(([a, c], i) => <g key={i} transform={`translate(${a} -110)`}><path d="M-80 0 L-70 60 H70 L80 0Z" fill="#C8A05A" stroke={L} strokeWidth={4} />{vach(5).map((_, k) => <ellipse key={k} cx={-50 + k * 25} cy={-10 - (k % 2) * 12} rx={16} ry={10} fill={c as string} stroke={L} strokeWidth={2} />)}</g>)}</g>;
/** cổng nhà thầy Điển: tường rào gạch ốp, cổng sắt sơn vàng đồng, biển "Phong thủy · Xem ngày"? (không: chỉ số nhà) */
const CongThay: React.FC = () => <g strokeLinejoin="round"><path d="M-300 1200 V760 H1380 V1200Z" fill="#D8C8A0" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${800 + i * 50} H1380`} stroke="#B8A880" strokeWidth={3} />)}{[260, 820].map((c) => <g key={c}><rect x={c - 46} y={600} width={92} height={600} fill="#9A9AA0" stroke={L} strokeWidth={6} /><circle cx={c} cy={570} r={30} fill="#F2E6C8" stroke={L} strokeWidth={4} /></g>)}<path d="M306 1200 V720 H774 V1200Z" fill="#C8A040" stroke={L} strokeWidth={6} />{vach(9).map((_, i) => <path key={i} d={`M${330 + i * 50} 1190 V730`} stroke="#8A6A1E" strokeWidth={5} />)}<rect x={460} y={760} width={160} height={50} fill="#F6F2E4" stroke={L} strokeWidth={3} /><Chu x={540} y={794} s={24} c="#8A1E1E" a="middle" b={800}>Số 7</Chu></g>;
/** đám người trong xã đứng trước cổng, có người giơ ảnh cổng, ảnh bếp nhà mình (ảnh in, khung trắng) */
const Dong: React.FC = () => {
  const f = useCurrentFrame();
  const N: [string, number, number, number, boolean, P2?][] = [["h1", 150, 1700, 1.4, false, [120, 1400]], ["h3", 330, 1740, 1.45, false], ["h4", 520, 1720, 1.4, true, [600, 1400]], ["h6", 720, 1750, 1.5, true], ["h8", 900, 1720, 1.4, true, [860, 1410]], ["h5", 250, 1900, 1.6, false], ["h7", 620, 1920, 1.65, true]];
  return <g>{N.map(([w, x, y, s, fl, t], i) => <g key={i}><Roi who={w} x={x} y={y} s={s} lung={y > 1800} flip={fl} e="angry" mieng="angry" nhin={fl ? -5 : 5} t={t} />{t && <g transform={`translate(${t[0]} ${t[1] - 70 + Math.sin(f / 8 + i) * 6}) rotate(${fl ? 6 : -6})`}><rect x={-60} y={-46} width={120} height={92} fill="#F6F6F0" stroke={L} strokeWidth={4} /><rect x={-50} y={-36} width={100} height={60} fill={i === 0 ? "#8AB4D8" : i === 2 ? "#C8A070" : "#B8C8A0"} />{i === 0 ? <path d="M-40 24 V-14 H40 V24 M-30 24 V-4 H30" stroke={L} strokeWidth={3} fill="none" /> : i === 2 ? <path d="M-36 20 H36 M-24 20 V-10 H24 V20 M-10 -10 V-26" stroke={L} strokeWidth={3} fill="none" /> : <path d="M-40 20 H40 M-20 20 V-20 L0 -30 L20 -20 V20" stroke={L} strokeWidth={3} fill="none" />}</g>}</g>)}</g>;
};
export const NGOAI_BG: Record<string, BgTap> = {
  thangDamNgoai: {
    label: "Ngoài nhà tập Cầu thang đâm ban thờ: chợ huyện sạp hàng khô (mẹ ngồi sau quầy y≈1240), ngõ nhà ống hai tầng, quốc lộ đêm xe container, cổng nhà thầy, khung nhà ba tầng bỏ dở, công trình phụ hồ",
    variants: { noi: "(ghép thêm) người đang nói nhép miệng", choSang: "mẹ ngồi sạp sáng sớm", sangNhuong: "sạp trống sang nhượng", ky: "ký giấy sang sạp", soi: "Sởi đứng sau mẹ", meNoi: "mẹ nói", im: "Sởi im", viaHe: "mẹ ngồi vỉa hè", nhin: "hai mẹ con nhìn sạp cũ", container: "xe container đêm", nhaMoi: "nhà mới trát", thayDen: "thầy đến ngõ", motXe: "một xe gạch vụn", moi: "ngõ đêm", congThay: "dân kéo đến cổng thầy", traTien: "thầy trả tiền", khung: "khung nhà bỏ dở", phuHo: "ông Kiệm phụ hồ" },
    render: (v) => <Ngoai variant={v} />,
  },
};
export { Nen, NhaOng, r01, TUONG };
