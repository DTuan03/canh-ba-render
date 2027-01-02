import React from "react";
import { useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Chu, Quang, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { L, len, Ng, Roi, TocLung, useNoi, vach, type P2 } from "./ChuOngNguoi";
import { ButLong, KhungKinh, ToChu } from "./ChuOngChu";

/* NHÀ tập "Chữ Ông Hoàng Chín": NHÀ BỐ MẸ TÔI (tối, tường vàng kem, bàn thờ gia tiên, ti vi; tờ chữ An lồng kính giữa tường)
 * · NHÀ ÔNG GIÁO HOÀNH (nhà cấp bốn cũ: hiên cột gỗ, chõng tre; buồng bà ngoại nằm; bể nước sân sau; cái ao sau nhà). */

/** số khung của cảnh story đang dùng bối cảnh + biến thể này (để hẹn giờ đèn tắt…) */
const useDai = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === bg && c.variant === variant); return n < 0 ? 200 : ((timings.scenes as unknown as { durationInFrames: number }[])[n]?.durationInFrames ?? 200); };

/* ---------- nhà bố mẹ tôi ---------- */
const Lich: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><rect x={-70} y={0} width={140} height={190} fill="#F4EEDC" stroke={L} strokeWidth={5} /><rect x={-70} y={0} width={140} height={44} fill="#C8202A" /><Chu x={0} y={32} s={24} c="#FFF" a="middle" b={800}>THÁNG CHẠP</Chu><Chu x={0} y={130} s={80} c="#C8202A" a="middle" b={900}>18</Chu><Chu x={0} y={172} s={18} c="#2A2A2A" a="middle" b={600}>Âm lịch</Chu></g>;
const NhaMe: React.FC<{ sang?: boolean }> = ({ sang }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={sang ? ["#D8C8A0", "#E8D8B0", "#F0E2BC"] : ["#3A3020", "#5A4A30", "#6A5838"]} y={1180} />
      {/* chân tường ốp gạch */}<rect x={-300} y={1000} width={1680} height={180} fill={sang ? "#B8A888" : "#4A3E2C"} />{vach(10).map((_, i) => <path key={i} d={`M${-200 + i * 160} 1000 V1180`} stroke={sang ? "#9A8A6A" : "#3A2E1E"} strokeWidth={4} />)}
      {/* cửa sổ: tối (đêm xanh) hoặc sáng (nắng sớm) */}<g><rect x={40} y={280} width={200} height={360} fill={sang ? "#F8F0D0" : "#142038"} stroke={L} strokeWidth={8} /><path d="M140 280 V640 M40 460 H240" stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${60 + i * 32} 280 V640`} stroke="#5A5A60" strokeWidth={4} />)}{sang && <path d="M240 300 L760 1180 L1100 1180 L240 560Z" fill="#FFF0C0" opacity={0.18} />}</g>
      {!sang && <Lich x={940} y={300} />}
      {/* bàn thờ gia tiên góc phải */}<g strokeLinejoin="round"><rect x={820} y={560} width={260} height={40} fill="#6A2414" stroke={L} strokeWidth={6} /><rect x={840} y={600} width={220} height={400} fill="#4A1A0E" stroke={L} strokeWidth={6} /><path d="M900 560 Q900 520 930 520 Q960 520 960 560Z" fill="#C8B07A" stroke={L} strokeWidth={4} /><rect x={980} y={470} width={70} height={90} fill="#3A2A20" stroke="#C8962E" strokeWidth={4} /><circle cx={1015} cy={505} r={18} fill="#8A7A6A" /><Quang x={870} y={520} r={90} k={0.6} c="#FF7040" /><path d="M860 560 V500" stroke="#C8302A" strokeWidth={6} /><ellipse cx={860} cy={494} rx={6} ry={10} fill="#FF8040" /></g>
      {/* ti vi trên kệ */}<g><rect x={-20} y={820} width={300} height={180} fill="#5A3A22" stroke={L} strokeWidth={6} /><rect x={10} y={690} width={240} height={140} rx={8} fill="#18181E" stroke={L} strokeWidth={6} /><rect x={22} y={702} width={216} height={116} fill={sang ? "#2A2A30" : "#2A3A5A"} opacity={0.9} /></g>
      {/* bóng đèn tròn */}{!sang && <g><path d="M540 0 V120" stroke={L} strokeWidth={5} /><Quang x={540} y={150} r={620} k={0.75 + 0.03 * Math.sin(f / 5)} c="#FFD890" /><circle cx={540} cy={156} r={26} fill="#FFF6D0" stroke={L} strokeWidth={4} /></g>}
      {/* sàn gạch hoa */}<rect x={-300} y={1180} width={1680} height={900} fill={sang ? "#C8B090" : "#6A5640"} />{vach(9).map((_, i) => <path key={i} d={`M${-400 + i * 230} 2000 L${100 + i * 110} 1180`} stroke={sang ? "#A89070" : "#4A3C2C"} strokeWidth={5} />)}{[1280, 1420, 1600, 1840].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={sang ? "#A89070" : "#4A3C2C"} strokeWidth={5} />)}
      {/* bộ bàn ghế gỗ tiền cảnh mép trái */}<g strokeLinejoin="round"><path d="M-100 1560 H260 V1600 H-100Z" fill="#7A4A24" stroke={L} strokeWidth={7} /><path d="M-60 1600 V1800 M220 1600 V1800" stroke="#5A3418" strokeWidth={18} /><g transform="translate(120 1540)"><path d="M-30 0 Q-30 -40 0 -40 Q30 -40 30 0Z" fill="#E8E0D0" stroke={L} strokeWidth={4} /><path d="M-56 0 H56" stroke={L} strokeWidth={5} /></g></g>
    </g>
  );
};

/* ---------- nhà ông giáo ---------- */
/** hiên nhà cấp bốn: cột gỗ, chõng tre, giàn trầu, sân gạch; g: chieu (nắng chiều), hoi (hồi ức, ngả vàng nâu), toi (chạng vạng) */
const Hien: React.FC<{ g: "chieu" | "hoi" | "toi" }> = ({ g }) => {
  const f = useCurrentFrame(), hoi = g === "hoi";
  return (
    <g>
      <Nen c={hoi ? ["#C8A070", "#E0BC88", "#F0D0A0"] : g === "toi" ? ["#3A3A5A", "#8A6A6A", "#D89A70"] : ["#E8C090", "#F0D0A0", "#F8E0B8"]} y={1100} />
      {/* tường nhà, cửa bức bàn */}<rect x={-300} y={200} width={1680} height={900} fill={hoi ? "#C8B088" : "#C8BCA0"} /><path d="M-300 200 H1380" stroke={L} strokeWidth={8} />{vach(4).map((_, i) => <g key={i}><rect x={120 + i * 220} y={330} width={190} height={770} fill="#6A4A2C" stroke={L} strokeWidth={6} />{vach(6).map((_, j) => <rect key={j} x={140 + i * 220} y={350 + j * 125} width={150} height={105} fill="#5A3C22" stroke="#3A2414" strokeWidth={3} />)}</g>)}
      {/* mái hiên ngói, xà */}<path d="M-300 0 H1380 V200 H-300Z" fill="#7A3A24" stroke={L} strokeWidth={8} />{vach(16).map((_, i) => <path key={i} d={`M${-280 + i * 110} 0 V200`} stroke="#5A2414" strokeWidth={6} />)}<path d="M-300 190 H1380" stroke="#4A2A16" strokeWidth={22} />
      {[60, 1020].map((x) => <g key={x}><rect x={x - 28} y={190} width={56} height={1000} fill="#5A3A1E" stroke={L} strokeWidth={6} /><rect x={x - 44} y={1170} width={88} height={40} fill="#8A8478" stroke={L} strokeWidth={5} /></g>)}
      {/* nền hiên gạch đỏ */}<rect x={-300} y={1100} width={1680} height={900} fill={hoi ? "#B8784A" : "#B86A48"} />{vach(9).map((_, i) => <path key={i} d={`M${-400 + i * 230} 2000 L${100 + i * 110} 1100`} stroke="#8A4A30" strokeWidth={5} />)}{[1200, 1340, 1520, 1760].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#8A4A30" strokeWidth={5} />)}
      {/* nắng xiên, bụi */}<path d="M1380 0 L700 2000 L1380 2000Z" fill="#FFE8B0" opacity={hoi ? 0.22 : 0.14} />{vach(14).map((_, i) => { const u = (r01(i, 5) + f / 400) % 1; return <circle key={i} cx={900 + r01(i, 6) * 300 - u * 200} cy={1600 - u * 1200} r={3 + r01(i, 7) * 4} fill="#FFF0C0" opacity={0.6 * Math.sin(u * 3.14)} />; })}
      {/* chõng tre */}<g strokeLinejoin="round"><path d="M160 1380 H920 L960 1460 H120Z" fill="#C8A860" stroke={L} strokeWidth={7} />{vach(14).map((_, i) => <path key={i} d={`M${170 + i * 54} 1384 L${150 + i * 60} 1456`} stroke="#9A7A3A" strokeWidth={4} />)}<path d="M150 1460 V1640 M930 1460 V1640" stroke="#8A6A2A" strokeWidth={18} /></g>
      {hoi && <rect x={-300} y={-200} width={1680} height={2400} fill="#A86A2A" opacity={0.12} />}
    </g>
  );
};
/** tờ báo cũ kín chấm mực, trải trên chõng (phối cảnh): gốc = tâm; n = số chấm */
const BaoCham: React.FC<{ x: number; y: number; w: number; n?: number; them?: number }> = ({ x, y, w, n = 40, them = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(1 0.62)`} strokeLinejoin="round">
    <rect x={-w / 2} y={-w * 0.36} width={w} height={w * 0.72} fill="#E8E0C8" stroke={L} strokeWidth={4} />
    {vach(9).map((_, i) => <path key={i} d={`M${-w * 0.45} ${-w * 0.3 + i * w * 0.07} H${w * 0.45}`} stroke="#9A9488" strokeWidth={w * 0.012} strokeDasharray={`${w * 0.06} ${w * 0.015}`} opacity={0.6} />)}
    <rect x={-w * 0.45} y={-w * 0.32} width={w * 0.4} height={w * 0.04} fill="#5A5650" opacity={0.6} />
    {vach(n + them).map((_, i) => <ellipse key={i} cx={(r01(i, 2) - 0.5) * w * 0.86} cy={(r01(i, 3) - 0.5) * w * 0.6} rx={w * 0.018} ry={w * 0.016} fill="#0C0808" transform={`rotate(${r01(i, 4) * 60 - 30} ${(r01(i, 2) - 0.5) * w * 0.86} ${(r01(i, 3) - 0.5) * w * 0.6})`} />)}
  </g>
);
/** ông cầm tay đứa bé chấm mực: tay chung một điểm, bút trong tay. gốc: ông ngồi (ox, oy), bé (bx, by), điểm chấm (cx, cy) */
const CamTay: React.FC<{ ong: string; be: string; ox: number; oy: number; os: number; bx: number; by: number; bs: number; c: P2; o?: number; e?: "neutral" | "sad" | "happy" }> = ({ ong, be, ox, oy, os, bx, by, bs, c, o, e = "neutral" }) => {
  const f = useCurrentFrame(), nhun = Math.max(0, Math.sin(f / 9)) * 14, tay: P2 = [c[0], c[1] - 60 - nhun];
  return <g><Roi who={ong} x={ox} y={oy} s={os} quy e={e} mat="mo" o={o} nhin={6} cui={10} dau={8} t={[ox - 40 * os, oy - 80 * os]} p={[tay[0] + 6, tay[1] - 4]} /><Roi who={be} x={bx} y={by} s={bs} quy e="neutral" mat="mo" nhin={-2} cui={8} dau={4} p={tay} t={[bx - 30 * bs, by - 70 * bs]} /><ButLong x={tay[0]} y={tay[1] + 60} s={0.36} r={-14} /><Roi who={be} x={bx} y={by} s={bs} quy chiTay p={tay} khongT /><Roi who={ong} x={ox} y={oy} s={os} quy chiTay khongT p={[tay[0] + 6, tay[1] - 4]} /></g>;
};
/** bà ngoại nằm liệt trên giường: gốc = đầu giường */
const BaNam: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-40 0 H760 V60 H-40Z" fill="#5A3A22" stroke={L} strokeWidth={6} /><path d="M-40 -180 V120 M760 -60 V120" stroke="#4A2E18" strokeWidth={22} /><path d="M-20 -20 H740 V10 H-20Z" fill="#E8E0D0" stroke={L} strokeWidth={4} /><path d="M10 -60 Q60 -100 140 -70 Q160 -30 120 -10 H10Z" fill="#F4F0E4" stroke={L} strokeWidth={4} /><circle cx={90} cy={-70} r={44} fill="#D8B894" stroke={L} strokeWidth={4} /><path d="M56 -96 Q90 -126 126 -98" stroke="#D8D4CE" strokeWidth={16} fill="none" strokeLinecap="round" /><path d="M76 -66 q6 4 12 0 M100 -66 q6 4 12 0" stroke={L} strokeWidth={3} fill="none" /><path d={`M150 ${-40 - Math.sin(f / 30) * 3} Q400 ${-90 - Math.sin(f / 30) * 4} 720 -40 L720 0 H150Z`} fill="#8A5A7A" stroke={L} strokeWidth={5} />{vach(10).map((_, i) => <circle key={i} cx={200 + i * 52} cy={-30 - (i % 2) * 14} r={9} fill="#C88AA8" />)}</g>; };
const ViThuoc: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><rect x={-60} y={-30} width={120} height={60} rx={6} fill="#D8DCE4" stroke={L} strokeWidth={3} />{vach(8).map((_, i) => <ellipse key={i} cx={-42 + (i % 4) * 28} cy={-12 + Math.floor(i / 4) * 24} rx={9} ry={7} fill={i < 3 ? "#B8BCC4" : "#F4F4F8"} stroke="#8A8A90" strokeWidth={2} />)}</g>;
const Buong: React.FC = () => { const f = useCurrentFrame(); return <g>
  <Nen c={["#14100E", "#221A14", "#2E241A"]} y={1200} />
  <rect x={700} y={260} width={240} height={300} fill="#0E1426" stroke={L} strokeWidth={7} /><path d="M820 260 V560 M700 410 H940" stroke={L} strokeWidth={5} />
  <path d="M300 0 V170" stroke={L} strokeWidth={4} /><Quang x={300} y={200} r={560} k={0.65 + 0.04 * Math.sin(f / 6)} c="#FFC870" /><circle cx={300} cy={204} r={22} fill="#FFE8A8" stroke={L} strokeWidth={4} />
  <rect x={-300} y={1150} width={1680} height={900} fill="#3A2C20" />
  <BaNam x={60} y={1300} s={1.3} />
  {/* bàn đầu giường: vỉ thuốc, cốc nước, lọ thuốc */}<g><rect x={-60} y={1040} width={170} height={30} fill="#6A4A2C" stroke={L} strokeWidth={5} /><path d="M-40 1070 V1240 M90 1070 V1240" stroke="#4A3018" strokeWidth={14} /><ViThuoc x={20} y={1020} /><path d="M70 1040 V980 H110 V1040Z" fill="#E8F0F8" opacity={0.7} stroke={L} strokeWidth={3} /><rect x={-30} y={960} width={36} height={60} rx={6} fill="#E8A040" stroke={L} strokeWidth={3} /></g>
  <Roi who="giao" x={780} y={1640} s={2.2} e="sad" mat="mo" nhin={-7} cui={10} dau={-8} t={[600, 1330]} p={[720, 1380]} quy />
</g>; };
/** bể nước xây, vòi nước sân sau: ông kỳ tay, kẽ móng đen mực (cận) */
const VoiNuoc: React.FC = () => { const f = useCurrentFrame(); return <g>
  <Nen c={["#8A9AA8", "#B8C0C0", "#D8D4C0"]} y={900} />
  <rect x={-300} y={300} width={1680} height={700} fill="#B8AC90" /><path d="M-300 300 H1380" stroke={L} strokeWidth={6} />{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 140} 300 V1000`} stroke="#A89C80" strokeWidth={3} opacity={0.5} />)}
  <rect x={-300} y={1000} width={1680} height={1000} fill="#8A8A84" />
  {/* bể nước */}<g strokeLinejoin="round"><path d="M500 760 H1180 V1300 H500Z" fill="#9A9A92" stroke={L} strokeWidth={8} /><path d="M520 780 H1160 V820 H520Z" fill="#4A6A7A" /><rect x={600} y={900} width={60} height={60} fill="#8A8A82" opacity={0.6} /></g>
  {/* vòi nước, dòng chảy */}<g><path d="M720 900 V980 H640" stroke="#A8A8B0" strokeWidth={26} fill="none" strokeLinejoin="round" /><path d="M720 900 V980 H640" stroke={L} strokeWidth={4} fill="none" /><rect x={700} y={920} width={40} height={30} fill="#C8202A" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M${636 + (i % 3) * 4} ${990 + ((f * 9 + i * 30) % 300)} v24`} stroke="#E8F4FF" strokeWidth={6} strokeLinecap="round" opacity={0.8} />)}</g>
  {/* ông giáo nghiêng người kỳ tay */}<Roi who="giao" x={380} y={1700} s={2.6} e="sad" mat="mo" nhin={7} cui={14} dau={10} t={[590 + Math.sin(f / 4) * 14, 1100]} p={[680 - Math.sin(f / 4) * 14, 1090]} />
  {/* khoanh cận: kẽ tay đen mực */}<g transform="translate(280 560)"><circle r={200} fill="#E8D8C0" stroke={L} strokeWidth={8} /><clipPath id="chuOngKhoanhTay"><circle r={192} /></clipPath><g clipPath="url(#chuOngKhoanhTay)"><rect x={-200} y={-200} width={400} height={400} fill="#9AA8B0" />{[-90, -30, 30, 90].map((dx, i) => <g key={i} transform={`translate(${dx} 30) rotate(${(i - 1.5) * 6})`}><rect x={-26} y={-170} width={52} height={260} rx={26} fill="#D2A880" stroke={L} strokeWidth={5} /><path d="M-18 -150 Q0 -172 18 -150 V-112 H-18Z" fill="#E8D0B8" stroke={L} strokeWidth={3} /><path d="M-18 -112 H18" stroke="#1A1010" strokeWidth={6} /><path d="M-26 -40 v30 M26 -40 v30" stroke="#1A1010" strokeWidth={5} /><path d="M-8 -80 q8 4 16 0" stroke="#A8805A" strokeWidth={3} fill="none" /></g>)}{vach(8).map((_, i) => <path key={i} d={`M${-150 + i * 40} ${-100 + ((f * 5 + i * 37) % 260)} v18`} stroke="#F4FAFF" strokeWidth={5} opacity={0.7} strokeLinecap="round" />)}</g></g>
</g>; };
/** đêm: hành lang, cửa buồng gỗ khép hắt ánh vàng qua khe; tôi đứng gõ cửa; đèn phụt tắt ở ~70% cảnh */
const CuaDem: React.FC<{ dai: number }> = ({ dai }) => { const f = useCurrentFrame(), tat = f > dai * 0.68, go = !tat && f > dai * 0.4 ? Math.max(0, Math.sin(f / 2.2)) * 12 : 0; return <g>
  <Nen c={["#06080E", "#0C1018", "#141820"]} y={1300} />
  <rect x={-300} y={1250} width={1680} height={800} fill="#1A1A1E" />
  {/* cửa buồng */}<g strokeLinejoin="round"><rect x={380} y={300} width={460} height={960} fill="#2A1C12" stroke={L} strokeWidth={9} />{vach(3).map((_, i) => <rect key={i} x={410} y={340 + i * 300} width={400} height={260} fill="#22160E" stroke="#140C06" strokeWidth={5} />)}<circle cx={790} cy={800} r={14} fill="#8A7A5A" stroke={L} strokeWidth={4} />
    {!tat && <g><rect x={372} y={300} width={10} height={960} fill="#FFD080" /><rect x={380} y={1252} width={460} height={10} fill="#FFD080" /><Quang x={380} y={800} r={300} k={0.6} c="#FFB050" /><path d="M380 1262 L120 1900 L700 1900 L840 1262Z" fill="#FFC870" opacity={0.18} /></g>}</g>
  {/* chậu cây, ghế, áo treo */}<g><path d="M960 900 H1060 V1250 H960Z" fill="#2A2A30" stroke={L} strokeWidth={5} /><path d="M120 400 V700" stroke="#3A3A40" strokeWidth={8} /><path d="M80 440 H200 L180 700 H100Z" fill="#3A4A5A" stroke={L} strokeWidth={5} /></g>
  <Roi who="toi" x={260} y={1800} s={2.4} e={tat ? "surprised" : "neutral"} mat={tat ? "to" : "mo"} nhin={6} t={[180, 1300]} p={[400 - go, 900]} />
  {tat && <rect x={-300} y={-200} width={1680} height={2400} fill="#000" opacity={0.25} />}
</g>; };
/** cái ao sau nhà, đã cắm cọc, căng dây của chủ mới; ông đứng bờ ao nhìn (sau lưng) */
const Ao: React.FC = () => { const f = useCurrentFrame(); return <g>
  <Nen c={["#9AAAB8", "#C8C8C0", "#E0D8C0"]} y={900} />
  <path d="M-200 900 Q100 780 400 860 Q700 760 1000 860 Q1200 800 1300 900Z" fill="#4A6A44" /><g>{vach(8).map((_, i) => <path key={i} d={`M${-100 + i * 180} 900 Q${-80 + i * 180} 700 ${-40 + i * 180} 640`} stroke="#5A7A40" strokeWidth={10} fill="none" />)}</g>
  <rect x={-300} y={900} width={1680} height={1100} fill="#6A7A50" />
  <path d="M-100 1000 Q540 940 1180 1000 L1240 1500 Q540 1580 -160 1500Z" fill="#5A7A8A" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M${100 + i * 110 + Math.sin(f / 20 + i) * 10} ${1100 + (i % 4) * 90} q30 -8 60 0`} stroke="#9AC0D0" strokeWidth={4} fill="none" opacity={0.7} />)}
  {/* bèo, cọc tre, dây căng, biển chủ mới */}{vach(6).map((_, i) => <ellipse key={i} cx={150 + r01(i, 2) * 700} cy={1150 + r01(i, 3) * 300} rx={40} ry={12} fill="#5A9A4A" />)}
  {[[-40, 1000], [300, 960], [700, 960], [1100, 1000], [1180, 1480], [-120, 1480]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y + 40} V${y - 130}`} stroke="#B89A5A" strokeWidth={14} strokeLinecap="round" /><path d={`M${x} ${y - 100} l8 -10`} stroke="#C8302A" strokeWidth={8} /></g>)}<path d="M-40 880 L300 840 L700 840 L1100 880 L1180 1360 M-40 880 L-120 1360" stroke="#E8E0C8" strokeWidth={4} fill="none" />
  <g transform="translate(860 860) rotate(4)"><path d="M0 0 V120" stroke="#8A6A3A" strokeWidth={10} /><rect x={-90} y={-70} width={180} height={80} fill="#F4F0E4" stroke={L} strokeWidth={5} /><Chu x={0} y={-22} s={28} c="#C8202A" a="middle" b={900}>ĐẤT CÓ CHỦ</Chu></g>
  <Ng who="giao" x={420} y={1860} size={820} back seed={2} /><TocLung x={420} y={1860} size={820} />
</g>; };

const Nha: React.FC<{ bg: string; variant?: string }> = ({ bg, variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi(bg.replace("chuOng", ""), variant), dai = useDai(bg, variant);
  if (bg === "chuOngNhaMe") {
    const tr = has("gan") ? "translate(-460 -560) scale(1.8)" : undefined;
    return <g><g transform={tr}>
      <NhaMe sang={has("thang")} />
      {/* tờ chữ An lồng kính giữa tường: lệch trong khung (điềm), hoặc thẳng đủ chấm (cuối) */}
      {!has("men") && !has("menb") && <KhungKinh k="an" x={540} y={620} w={260} lech={has("thang") ? 0 : has("an") ? len(f, 0, dai, 4, 10) : 9} thieu={!has("thang")} />}
      {has("men") && <g><rect x={420} y={520} width={240} height={330} fill="#4A3A26" opacity={0.6} /><path d="M540 340 V420" stroke="#8A8A90" strokeWidth={6} /></g>}
      {/* 10 · mẹ đứng trên ghế đẩu, tay cầm búa, nhìn tờ chữ lệch */}
      {has("an") && <g><g strokeLinejoin="round"><path d="M220 1460 H460 V1490 H220Z" fill="#9A6A3A" stroke={L} strokeWidth={6} /><path d="M240 1490 L220 1700 M440 1490 L460 1700" stroke="#7A4A24" strokeWidth={16} /></g><Roi who="me" x={340} y={1460} s={2.2} e="sad" mat="mo" mieng="sad" nhin={8} dau={-6} t={[300, 1100]} p={[440, len(f, 20, 40, 860, 760)]} /><g transform={`translate(440 ${len(f, 20, 40, 860, 760)}) rotate(${-30 + Math.sin(f / 3) * (f > 40 ? 0 : 20)})`}><path d="M0 0 V-120" stroke="#8A5A2A" strokeWidth={12} strokeLinecap="round" /><path d="M-30 -130 H40 V-104 H-30Z" fill="#6A6A72" stroke={L} strokeWidth={4} /></g><Roi who="me" x={340} y={1460} s={2.2} chiTay khongT p={[440, len(f, 20, 40, 860, 760)]} /></g>}
      {/* 11 · ông giáo đứng trước tờ chữ rất lâu (sau lưng, tay chắp); mẹ đứng sau, áy náy */}
      {has("ong") && !has("noi") && <g><Roi who="giao" x={770} y={1640} s={2.3} e="sad" mat="mo" nhin={-8} dau={-10} t={[700, 1300]} p={[840, 1300]} /><Roi who="me" x={200} y={1760} s={1.9} e="sad" mat="mo" mieng="sad" nhin={6} t={[150, 1420]} p={[250, 1420]} /></g>}
      {/* 11b · ông quay lại, nói khẽ */}
      {has("ong") && has("noi") && <g><Roi who="giao" x={620} y={1780} s={2.6} e="sad" mat="mo" o={noi} nhin={-5} t={[540, 1450]} p={[700, 1450]} /><Roi who="me" x={200} y={1780} s={2.0} e="sad" mat="mo" mieng="sad" nhin={6} /></g>}
      {/* 12 · bà Mến tháo khung, cầm tờ chữ soi dưới đèn; tôi đứng cạnh */}
      {has("men") && !has("noi") && <g><g transform="translate(820 1420) rotate(6)"><rect x={-130} y={-180} width={260} height={364} fill="#5A2A14" stroke={L} strokeWidth={6} /><rect x={-110} y={-160} width={220} height={324} fill="#3A1A10" /></g><Roi who="toi" x={930} y={1760} s={1.9} e="neutral" mat="mo" nhin={-6} /><Roi who="baMen" x={340} y={1780} s={2.5} e="neutral" mat="mo" nhin={6} dau={-6} t={[480, 1000]} p={[640, 1010]} /><ToChu k="an" x={560} y={900} w={200} r={4} thieu kho /><Roi who="baMen" x={340} y={1780} s={2.5} chiTay t={[480, 1000]} p={[640, 1010]} /></g>}
      {/* 12b · cận bà Mến miết ngón tay lên nét mực, nói */}
      {has("men") && has("noi") && <g><Roi who="baMen" x={380} y={1880} s={3.0} e="determined" mat="mo" o={noi} nhin={6} cui={6} dau={6} t={[560, 1420]} p={[len(f, 0, 90, 700, 760), 1300]} /><ToChu k="an" x={720} y={1380} w={300} r={-6} thieu kho /><Roi who="baMen" x={380} y={1880} s={3.0} chiTay t={[560, 1420]} p={[len(f, 0, 90, 700, 760), 1300]} /></g>}
      {/* 31 · sáng: tờ chữ An đã đủ chấm, treo thẳng; cành đào trên bàn thờ */}
      {has("thang") && <g><g transform="translate(940 560)">{vach(12).map((_, i) => <circle key={i} cx={(r01(i, 2) - 0.5) * 160} cy={-40 - r01(i, 3) * 160} r={14} fill="#F2A8B8" stroke={L} strokeWidth={2} />)}<path d="M0 0 L-40 -180 M0 0 L50 -150" stroke="#5A2A1E" strokeWidth={8} /></g></g>}
    </g><Oi k={0.45} c="#0A0806" /></g>;
  }
  /* chuOngNhaOng */
  if (has("buong")) return <g><Buong /><Oi k={0.6} c="#060404" /></g>;
  if (has("voi")) return <g><VoiNuoc /><Oi k={0.35} c="#0A0A10" /></g>;
  if (has("dem")) return <g><CuaDem dai={dai} /><Oi k={0.5} c="#000" /></g>;
  if (has("ao")) return <g><Ao /><Oi k={0.35} c="#0A0A10" /></g>;
  const g = has("hoi") ? "hoi" : has("toi") ? "toi" : "chieu", tr = has("gan") ? "translate(-420 -980) scale(1.75)" : undefined;
  return (
    <g>
      <g transform={tr}>
        <Hien g={g} />
        {/* 5 · hồi ức: ông giáo trẻ cầm tay tôi lên sáu chấm bút lên tờ báo cũ */}
        {has("hoi") && <g><BaoCham x={560} y={1420} w={460} n={len(f, 0, 200, 28, 46)} /><CamTay ong="giaoTre" be="be" ox={360} oy={1460} os={2.1} bx={650} by={1450} bs={1.35} c={[560, 1420]} o={noi} /></g>}
        {/* 30b · ông ngồi hiên; người làng đi qua cổng, quay mặt đi, không ai chào */}
        {has("ngoi") && <g><g><rect x={-300} y={1560} width={1680} height={60} fill="#8A7A6A" stroke={L} strokeWidth={5} /></g><Roi who="giao" x={300} y={1400} s={1.9} quy e="sad" mat="mo" nhin={6} t={[240, 1280]} p={[360, 1280]} /><Ng who="k4" x={len(f, 0, 200, 700, 1000)} y={1880} size={600} p="idle" flip seed={2} /><Ng who="k3" x={len(f, 0, 200, 820, 1120)} y={1900} size={580} p="idle" flip seed={4} /></g>}
        {/* 31b · chiều: ông cầm tay đứa bé hàng xóm chấm mực; bọn trẻ ngồi chờ; gà gáy (dải tối sau chữ CANH BA) */}
        {has("day") && <g><BaoCham x={560} y={1430} w={460} n={14} them={Math.floor(len(f, 0, 240, 0, 10))} /><CamTay ong="giao" be="beXom" ox={360} oy={1470} os={2.0} bx={650} by={1460} bs={1.3} c={[560, 1430]} e="neutral" /><Roi who="beXom2" x={880} y={1560} s={1.2} quy e="happy" mat="mo" nhin={-6} /><Roi who="be" x={170} y={1600} s={1.2} quy e="neutral" mat="mo" nhin={6} them={{ shirt: "#E8C040" }} /></g>}
      </g>
      {has("day") && <DaiGa />}
      <Oi k={0.35} c="#1A0E06" />
    </g>
  );
};
/** dải tối sau chữ CANH BA ở cảnh gà gáy (chữ ở y ≈ 560–900): gradient 5 mốc, phủ hết bề ngang, kéo quá dòng chữ nhỏ ~400 px */
const DaiGa: React.FC = () => <g><defs><linearGradient id="chuOngDaiGa" x1="0" y1="0" x2="0" y2="1">{[[0, 0], [0.22, 0.45], [0.45, 0.6], [0.7, 0.25], [1, 0]].map(([o, q]) => <stop key={o} offset={o} stopColor="#0A0608" stopOpacity={q} />)}</linearGradient></defs><rect x={-300} y={300} width={1680} height={900} fill="url(#chuOngDaiGa)" /></g>;

export const NHA_BG: Record<string, BgTap> = {
  chuOngNhaMe: {
    label: "Nhà bố mẹ tôi (tối): tường vàng kem, bóng đèn tròn, bàn thờ gia tiên góc phải, ti vi, lịch tháng Chạp; tờ chữ An lồng kính giữa tường (y≈620)",
    variants: { an: "chữ An lệch dần trong khung, mẹ đứng ghế cầm búa", ong: "ông giáo đứng nhìn tờ chữ (sau lưng), mẹ sau (noi: ông quay lại nói)", men: "bà Mến cầm tờ chữ soi dưới đèn (noi: cận, miết ngón tay)", thang: "sáng: chữ An đủ chấm treo thẳng", noi: "người vẽ sẵn nói", gan: "phóng gần" },
    render: (v) => <Nha bg="chuOngNhaMe" variant={v} />,
  },
  chuOngNhaOng: {
    label: "Nhà ông giáo Hoành: hiên cột gỗ, chõng tre, nắng xiên; buồng bà ngoại nằm; bể nước sân sau; cửa buồng đêm; cái ao sau nhà",
    variants: { hoi: "hồi ức: ông trẻ cầm tay bé chấm mực lên tờ báo", ngoi: "ông ngồi hiên, người làng đi qua không chào", day: "ông dạy bé hàng xóm chấm mực, dải tối cho chữ CANH BA", buong: "buồng tối: bà nằm, vỉ thuốc, ông ngồi bên", voi: "ông kỳ tay bên vòi nước, khoanh cận kẽ tay đen mực", dem: "đêm: khe cửa buồng sáng, tôi gõ, đèn tắt", ao: "ao sau nhà cắm cọc chủ mới", toi: "chạng vạng", noi: "người vẽ sẵn nói", gan: "phóng gần" },
    render: (v) => <Nha bg="chuOngNhaOng" variant={v} />,
  },
};
