import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { ChieuCoi } from "./ChauNuocChung";
import { BAC_T, L, LAM, len, Ng, Roi, useNoi, vach, type P2 } from "./DatGiaNguoi";
import { DanNguyet, DieuThuoc, DO_LED, GiaQuay, HONG, PhongBi, TienLe } from "./DatGiaChung";

/* ĐIỆN PHÚC CƯỜNG (Thủy Nguyên, dựng): tầng một nhà ống, tường tím than hoa văn, chữ neon hồng "ĐIỆN PHÚC CƯỜNG", khám Ông Bảy viền đèn LED đỏ,
 * ngai trống phủ khăn lam (không tượng lộ mặt), ngựa tía nhỏ, vòng đèn và ba điện thoại trên giá ba chân, ti vi chạy bình luận, sàn gạch men bóng.
 * Sập gỗ trải thảm đỏ, mặt sập y ≈ 1090; cung văn (ông Khoát) ngồi chiếu bên trái; đệ tử áo lam nhạt ngồi hai bên sập. Bảng màu: tím than + hồng neon + đỏ LED + lam ngọc áo giá Ông (khác điện đỏ vàng của hot-dong-livestream). */
const TUONG = ["#140820", "#24103A", "#341A4C"], VANG = "#E8B84A";
const Neon: React.FC<{ x: number; y: number; s: number; children: string }> = ({ x, y, s, children }) => { const f = useCurrentFrame(), k = 0.85 + 0.15 * Math.sin(f / 3) * (f % 47 < 3 ? 0 : 1); return <g opacity={k}><Chu x={x} y={y} s={s} c={HONG} a="middle" b={900} o={0.35}><tspan stroke={HONG} strokeWidth={16}>{children}</tspan></Chu><Chu x={x} y={y} s={s} c="#FFE6F2" a="middle" b={900}>{children}</Chu></g>; };
/** dải đèn LED đỏ chạy viền */
const Led: React.FC<{ d: string; w?: number }> = ({ d, w = 10 }) => { const f = useCurrentFrame(); return <g fill="none" strokeLinecap="round"><path d={d} stroke={DO_LED} strokeWidth={w * 3.4} opacity={0.22} /><path d={d} stroke={DO_LED} strokeWidth={w} /><path d={d} stroke="#FFD0DA" strokeWidth={w * 0.4} strokeDasharray="4 22" strokeDashoffset={-f * 3} /></g>; };
/** ti vi treo tường chạy bình luận: gốc = góc trái trên */
const TiVi: React.FC<{ x: number; y: number }> = ({ x, y }) => { const f = useCurrentFrame(); const BL = ["Con xin lộc Ông ạ", "❤ ❤ ❤", "Đặt giá Cô Chín tuần sau", "Ông về rồi!", "Con chuyển khoản rồi ạ", "Xin số tài khoản"]; return <g><R x={x} y={y} w={250} h={160} f="#101018" k={7} r={6} /><clipPath id="datGiaTiVi"><rect x={x + 8} y={y + 8} width={234} height={144} /></clipPath><g clipPath="url(#datGiaTiVi)"><rect x={x} y={y} width={250} height={160} fill="#2A1020" />{BL.map((t, i) => { const yy = y + 170 - ((f * 1.2 + i * 28) % 190); return <g key={i}><rect x={x + 14} y={yy - 18} width={20} height={20} rx={10} fill={["#E8A0B8", "#8AC0E0", "#F0C060"][i % 3]} /><Chu x={x + 42} y={yy} s={16} c="#FFF">{t}</Chu></g>; })}</g></g>; };

/** gian điện, gốc khung 1080 × 1920 */
const Gian: React.FC<{ toi?: boolean }> = ({ toi }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={TUONG} y={1170} />
      {/* trần thạch cao, dải LED hồng */}<path d="M-300 0 H1380 V60 H-300Z" fill="#1A0A26" stroke={L} strokeWidth={8} /><Led d="M-100 66 H1180" w={8} />
      <Neon x={540} y={150} s={66}>ĐIỆN PHÚC CƯỜNG</Neon>
      {/* giấy dán tường hoa văn mờ */}{vach(24).map((_, i) => <circle key={i} cx={(i % 6) * 200 + 40} cy={260 + Math.floor(i / 6) * 220} r={34} fill="none" stroke="#5A2E78" strokeWidth={4} opacity={0.5} />)}
      {/* cửa võng đỏ vàng */}<path d="M250 190 H830 V236 Q730 226 700 290 Q620 250 540 270 Q460 250 380 290 Q350 226 250 236Z" fill="#B8202E" stroke={L} strokeWidth={7} strokeLinejoin="round" /><path d="M262 214 H818" stroke={VANG} strokeWidth={6} />
      {/* khám Ông Bảy */}<g><R x={290} y={280} w={500} h={470} f="#14060A" k={9} /><Quang x={540} y={560} r={330} k={0.9} c="#FF7A5A" />
        <g transform="translate(540 730)"><path d="M-100 0 V-230 Q-100 -290 -64 -300 H64 Q100 -290 100 -230 V0Z" fill="#C8902A" stroke={L} strokeWidth={7} /><path d="M-82 -220 H82 M-82 -130 H82" stroke="#FFE08A" strokeWidth={7} /><path d="M-64 -300 Q0 -360 64 -300" fill={VANG} stroke={L} strokeWidth={5} /><path d="M-86 -120 Q0 -150 86 -120 L92 -20 H-92Z" fill={LAM} stroke={L} strokeWidth={5} /><path d="M-86 -116 Q0 -144 86 -116" stroke={BAC_T} strokeWidth={4} fill="none" /></g>
        {/* ngựa tía nhỏ */}<g transform="translate(360 700)" strokeLinejoin="round"><path d="M-40 0 V-40 Q-40 -70 0 -70 H30 L50 -110 L64 -100 L56 -60 V0" fill="#8A2A5A" stroke={L} strokeWidth={5} /><path d="M-40 0 h10 M-10 0 h10 M30 0 h10 M50 0 h8" stroke={L} strokeWidth={8} /><path d="M-40 -80 H60" stroke={VANG} strokeWidth={0} /><rect x={-56} y={0} width={130} height={14} fill="#5A2A1A" stroke={L} strokeWidth={4} /></g>
        <Led d="M296 286 H784 V744 H296Z" w={9} />
      </g>
      {/* ban thờ trước khám */}<g><path d="M230 750 H850 V800 H230Z" fill="#9A1A24" stroke={L} strokeWidth={8} /><path d="M246 800 H834 V1000 H246Z" fill="#6A1018" stroke={L} strokeWidth={8} /><path d="M270 830 H810 M270 970 H810" stroke={VANG} strokeWidth={5} />
        {/* bát hương, nến điện, chén trà, bao thuốc, đĩa trầu */}<g strokeLinejoin="round"><path d="M500 750 Q500 700 540 700 Q580 700 580 750Z" fill="#E8DCC0" stroke={L} strokeWidth={5} />{[-14, 0, 14].map((d) => <path key={d} d={`M${540 + d} 704 V650`} stroke="#C8302A" strokeWidth={4} />)}<path d={`M540 650 q${6 + Math.sin(f / 7) * 6} -30 0 -60`} stroke="#EEE" strokeWidth={5} fill="none" opacity={0.4} />
          {[300, 780].map((x) => <g key={x}><path d={`M${x - 12} 750 V680 H${x + 12} V750`} fill="#F4F0E4" stroke={L} strokeWidth={4} /><ellipse cx={x} cy={672} rx={10} ry={14} fill="#FF6A4A" /><Quang x={x} y={670} r={70} k={0.7} c="#FF5A4A" /></g>)}
          <g transform="translate(420 748)"><ellipse rx={40} ry={8} fill="#E8EEF4" stroke={L} strokeWidth={4} /><path d="M-18 -2 Q-16 -26 0 -26 Q16 -26 18 -2" fill="#E8EEF4" stroke={L} strokeWidth={4} /></g>
          <g transform="translate(700 748)"><rect x={-26} y={-60} width={52} height={60} fill="#E8E4DA" stroke={L} strokeWidth={4} /><rect x={-26} y={-60} width={52} height={20} fill="#C8202E" /></g>
          <g transform="translate(610 748)"><ellipse rx={44} ry={9} fill="#E8D8A0" stroke={L} strokeWidth={4} />{[-20, 0, 20].map((d) => <path key={d} d={`M${d - 10} -4 q10 -16 20 0`} fill="#4E8A3A" stroke={L} strokeWidth={2} />)}</g></g></g>
      {/* vòng đèn + máy quay sau, ti vi, loa thùng */}<GiaQuay x={960} y={1060} s={0.62} vong /><TiVi x={20} y={340} /><g><R x={30} y={760} w={150} h={290} f="#1A1A22" k={7} r={10} /><circle cx={105} cy={850} r={46} fill="#2A2A36" stroke="#5A5A6A" strokeWidth={6} /><circle cx={105} cy={970} r={30} fill="#2A2A36" stroke="#5A5A6A" strokeWidth={6} /><Led d="M40 1040 H170" w={6} /></g>
      {/* sàn gạch men bóng */}<rect x={-300} y={1170} width={1680} height={1000} fill="#3A2A44" />{vach(9).map((_, i) => <path key={i} d={`M${-400 + i * 230} 2000 L${100 + i * 110} 1170`} stroke="#2A1A34" strokeWidth={5} />)}{[1260, 1400, 1580, 1800].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#2A1A34" strokeWidth={5} />)}<Quang x={540} y={1300} r={500} k={0.35} c="#FF4A6A" />
      {/* sập */}<path d="M170 1010 H910 L960 1110 H120Z" fill="#7A2A1A" stroke={L} strokeWidth={10} strokeLinejoin="round" /><path d="M190 1016 H890 L930 1100 H150Z" fill="#B82030" /><path d="M210 1030 H870 M190 1086 H890" stroke={VANG} strokeWidth={5} /><path d="M120 1110 H960 V1180 H120Z" fill="#5A1E12" stroke={L} strokeWidth={10} />{vach(7).map((_, i) => <path key={i} d={`M${170 + i * 115} 1124 q30 -12 60 0 q-30 30 -60 40`} stroke={VANG} strokeWidth={5} fill="none" />)}
      {/* chiếu dưới */}<ChieuCoi q={[[40, 1210], [1040, 1210], [1240, 1960], [-160, 1960]]} v="#B8202E" c="#E2C884" n={14} />
      {toi && <rect x={-200} y={-200} width={1480} height={2400} fill="#100008" opacity={0.35} />}
    </g>
  );
};

/* ---------- người ---------- */
/** mâm đồng trên sập: gốc = tâm mâm; pb: vị trí phong bì so với tâm (null = không có) */
const Mam: React.FC<{ x: number; y: number; s?: number; pb?: P2 | null }> = ({ x, y, s = 1, pb = [0, -10] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={10} rx={150} ry={34} fill="#000" opacity={0.25} /><ellipse rx={150} ry={34} fill="#D8A040" stroke={L} strokeWidth={6} /><ellipse rx={120} ry={24} fill="#B87A2A" />
    {[[-70, -18, "#F2A62E"], [70, -16, "#E8483A"]].map(([a, b, c], i) => <g key={i}>{[-16, 0, 16].map((d) => <circle key={d} cx={(a as number) + d} cy={(b as number) - Math.abs(d) * 0.4} r={15} fill={c as string} stroke={L} strokeWidth={3} />)}</g>)}
    {pb && <PhongBi x={pb[0]} y={pb[1]} s={0.42} r={-4} />}
  </g>
);
/** giá Ông trên người Cường. kieu: dien (diễn, cười) · that (ngự thật: nghiêm, ngồi thẳng) · thang (giá thăng, gục) */
type OngP = { x: number; y: number; s: number; kieu?: "dien" | "that" | "thang"; o?: number; nhin?: number; t?: P2; p?: P2; uot?: boolean; dau?: number };
const Ong: React.FC<OngP> = ({ x, y, s, kieu = "that", o, nhin = 0, t, p, uot, dau = 0 }) => {
  const who = uot ? "cuongUot" : "cuongLamQuy";
  if (kieu === "dien") return <Roi who={who} x={x} y={y} s={s} quy e="happy" mat="cuoi" mieng="happy" o={o} nhin={nhin} dau={dau || 4} t={t} p={p} />;
  if (kieu === "thang") return <Roi who={who} x={x} y={y} s={s} quy e="sad" mat="nham" mieng="neutral" cui={18} dau={dau || -10} ng={4} t={t ?? [x - 70 * s, y - 30 * s]} p={p ?? [x + 70 * s, y - 30 * s]} />;
  return <Roi who={who} x={x} y={y} s={s} quy e="determined" mat="mo" mieng="neutral" o={o} nhin={nhin} dau={dau} t={t} p={p} />;
};
/** ông Khoát ngồi ôm đàn: gốc = giữa gối; hat: miệng hát; dung: ngón tay khựng trên dây */
const Khoat: React.FC<{ x: number; y: number; s: number; o?: number; hat?: boolean; mat?: "mo" | "to" | "khoc" | "nham"; nhin?: number; dan?: boolean; e?: "neutral" | "sad" | "surprised" | "determined" }> = ({ x, y, s, o, hat, mat = "mo", nhin = 4, dan = true, e = "neutral" }) => {
  const f = useCurrentFrame(), go = hat ? Math.max(0, Math.sin(f / 5)) * 0.7 : 0, k = s / 2, t: P2 = [x + 40 * k, y - 330 * k], p: P2 = [x + 10 * k, y - 190 * k];
  return <g><Roi who="khoat" x={x} y={y} s={s} quy e={e} mat={mat} mieng={e === "neutral" ? "neutral" : "sad"} o={o ?? go} nhin={nhin} dau={4} t={dan ? t : undefined} p={dan ? p : undefined} />{dan && <g><DanNguyet x={x + 10 * k} y={y - 170 * k} s={0.8 * k} r={50} rung={!mat.startsWith("t")} /><Roi who="khoat" x={x} y={y} s={s} quy chiTay t={t} p={p} /></g>}</g>;
};
/** Mít cầm gậy quay (điện thoại ở đầu gậy): gốc = giữa hai bàn chân; run: tay run */
const Mit: React.FC<{ x: number; y: number; s: number; run?: number; o?: number; e?: "neutral" | "sad" | "surprised" | "cry"; mat?: "mo" | "to" | "khoc"; nhin?: number; gay?: boolean; t?: P2; p?: P2 }> = ({ x, y, s, run = 0, o, e = "neutral", mat = "mo", nhin = 0, gay = true, t, p }) => {
  const f = useCurrentFrame(), r = Math.sin(f * 1.3) * run * 8, k = s / 2, tay: P2 = p ?? [x + 60 * k + r, y - 420 * k];
  return <g><Roi who="mit" x={x} y={y} s={s} e={e} mat={mat} mieng={e === "neutral" ? "neutral" : "sad"} o={o} nhin={nhin} t={t} p={tay} />
    {gay && <g strokeLinecap="round"><path d={`M${tay[0]} ${tay[1] + 20} L${tay[0] + 40 * k + r} ${tay[1] - 300 * k}`} stroke={L} strokeWidth={12 * k} /><path d={`M${tay[0]} ${tay[1] + 20} L${tay[0] + 40 * k + r} ${tay[1] - 300 * k}`} stroke="#8A8A96" strokeWidth={6 * k} /><g transform={`translate(${tay[0] + 40 * k + r} ${tay[1] - 340 * k}) rotate(${r})`}><rect x={-34 * k} y={-60 * k} width={68 * k} height={120 * k} rx={10 * k} fill="#1A1A22" stroke={L} strokeWidth={4} /><circle cx={0} cy={-36 * k} r={7 * k} fill="#3A3A4A" /><circle cx={20 * k} cy={-40 * k} r={5 * k} fill={Math.floor(f / 15) % 2 ? "#FF3040" : "#6A1420"} /></g></g>}</g>;
};
const DeTu: React.FC<{ quay?: boolean }> = ({ quay }) => <g><Ng who="dt1" x={190} y={1100} size={400} p="kneel" seed={2} e={quay ? "surprised" : "neutral"} /><Ng who="dt2" x={890} y={1100} size={400} p="kneel" flip seed={8} e={quay ? "surprised" : "neutral"} /></g>;

const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Dien", variant), run = Math.sin(f * 1.4) * 2;
  const tr = has("men") ? undefined : has("tay") ? "translate(-700 -1150) scale(2.2)" : has("bia") ? "translate(-330 -640) scale(1.6)" : has("gan") ? "translate(-330 -440) scale(1.6)" : has("cuoi") ? "translate(-160 -560) scale(1.5)" : has("trai") ? "translate(-40 -620) scale(1.5)" : has("phai") ? "translate(-560 -620) scale(1.5)" : has("xa") ? "translate(60 120) scale(0.9)" : undefined;
  const pbX = has("day") || has("bia") ? len(f, 15, 60, 0, 150) : 0;
  return (
    <g>
      <g transform={tr}>
        <Gian toi={has("thang")} />
        {/* 1 · 22 · bìa: giá Ông ngồi thẳng, một tay đẩy phong bì ra khỏi mâm */}
        {(has("day") || has("bia")) && <g><DeTu /><Ong x={540} y={1090} s={1.8} o={has("bia") ? 0 : noi} t={[440, 900]} p={[620 + pbX * 0.8, 1040]} /><Mam x={540} y={1075} s={0.9} pb={null} /><PhongBi x={540 + pbX} y={1050} s={0.38} r={-4 + pbX * 0.05} /><Roi who="cuongLamQuy" x={540} y={1090} s={1.8} quy chiTay t={[440, 900]} p={[620 + pbX * 0.8, 1040]} khongT /><DieuThuoc x={640} y={752} s={0.35} kieu="chay" k={0.95} /></g>}
        {/* 2c · toàn cảnh đêm hầu */}
        {has("toan") && <g><DeTu /><Ong x={540} y={1090} s={1.8} kieu="that" t={[430, 960]} p={[650, 960]} /><Mam x={540} y={1075} s={0.9} /><Khoat x={150} y={1500} s={1.7} /><DieuThuoc x={640} y={752} s={0.35} kieu="chay" k={0.7} /><GiaQuay x={880} y={1900} s={0.9} /></g>}
        {/* 7c · ba máy quay, vòng đèn: Cường chỉnh máy */}
        {has("may") && <g><Mam x={540} y={1075} s={0.9} pb={null} /><GiaQuay x={200} y={1560} s={0.8} /><GiaQuay x={820} y={1640} s={0.85} vong /><Roi who="cuong" x={460} y={1880} s={2.2} e="happy" mat="mo" mieng="happy" nhin={6} t={[380, 1400]} p={[750, 900]} /></g>}
        {/* 11 · Cường diễn giá Ông, rít thuốc */}
        {has("dien") && <g><DeTu /><Ong x={540} y={1090} s={1.8} kieu="dien" t={[600, 708]} p={[680, 900]} /><Mam x={540} y={1075} s={0.9} pb={null} /><path d="M600 708 l26 -4" stroke="#F6F4EE" strokeWidth={8} strokeLinecap="round" /><circle cx={628} cy={703} r={5} fill="#FF4A1A" /><Khoat x={150} y={1500} s={1.7} nhin={6} /><DieuThuoc x={640} y={752} s={0.35} kieu="tat" tatLuc={9999} k={0} /></g>}
        {/* 11c · ông Khoát khựng tay trên dây đàn, nhìn điếu thuốc tắt */}
        {has("khoat") && !has("doi") && !has("khoc") && <g><Ong x={700} y={1090} s={1.8} kieu="dien" /><DieuThuoc x={640} y={752} s={0.35} kieu="tat" tatLuc={10} /><Khoat x={300} y={1640} s={2.6} nhin={7} mat="mo" e="neutral" /></g>}
        {/* 13 · ông Khoát đọc sớ trước máy; Cường trùm khăn trên sập, vai rung vì nén cười */}
        {has("so") && <g><DeTu /><Roi who="cuongLamQuy" x={540} y={1090 + Math.abs(Math.sin(f / 2.2)) * 6} s={1.8} quy e="happy" mat="cuoi" mieng="happy" khongT khongP /><path d="M470 640 Q540 600 610 640 L640 860 Q540 880 440 860Z" fill="#C8202E" stroke={L} strokeWidth={6} strokeLinejoin="round" /><path d="M450 850 q90 20 180 0" stroke={VANG} strokeWidth={6} fill="none" /><Mam x={540} y={1075} s={0.9} /><GiaQuay x={720} y={1640} s={0.8} /><Roi who="khoat" x={330} y={1800} s={2.3} e="neutral" mat="mo" mieng="neutral" o={noi} nhin={5} t={[420, 1300]} p={[480, 1290]} /><g transform="translate(450 1270) rotate(-8)"><rect x={-44} y={-80} width={88} height={160} rx={12} fill="#1A1A22" stroke={L} strokeWidth={5} /><rect x={-36} y={-70} width={72} height={140} rx={6} fill="#F4F6FA" />{vach(6).map((_, i) => <path key={i} d={`M-28 ${-56 + i * 20} h${44 + (i % 2) * 12}`} stroke="#5A6A8A" strokeWidth={5} />)}</g></g>}
        {/* 13b · cận Cường trùm khăn, vai rung; ông Khoát vẫn đọc ở mép trái */}
        {has("rung") && <g><Roi who="cuongLamQuy" x={560} y={1150 + Math.abs(Math.sin(f / 2.2)) * 8} s={2.3} quy e="happy" mat="cuoi" mieng="happy" t={[470, 1080]} p={[650, 1070]} /><path d="M470 560 Q560 510 650 560 L690 840 Q560 866 430 840Z" fill="#C8202E" stroke={L} strokeWidth={7} strokeLinejoin="round" /><path d="M440 832 q120 24 240 0" stroke={VANG} strokeWidth={7} fill="none" />{vach(6).map((_, i) => <circle key={i} cx={470 + i * 40} cy={600 + (i % 2) * 120} r={8} fill={VANG} opacity={0.7} />)}<Roi who="khoat" x={80} y={1900} s={2.6} e="neutral" mat="mo" mieng="neutral" o={noi} nhin={6} /></g>}
        {/* 14 · sau canh hầu: Cường cởi áo lam, đếm tiền, cười; ông Khoát lau đàn */}
        {has("dem") && <g><Roi who="cuong" x={600} y={1090} s={1.9} quy e="happy" mat="cuoi" mieng="happy" o={noi} nhin={-6} t={[520, 1000]} p={[690, 990]} /><TienLe x={600} y={1060} s={0.5} n={8} /><g transform="translate(830 1060)"><path d="M-80 0 L-60 -40 H60 L80 0Z" fill={LAM} stroke={L} strokeWidth={5} /><path d="M-70 -10 H70" stroke={BAC_T} strokeWidth={4} /></g><Khoat x={200} y={1560} s={1.9} dan={false} mat="mo" nhin={6} /><g transform="translate(330 1440) rotate(-70)"><DanNguyet x={0} y={0} s={0.5} r={0} /></g></g>}
        {/* 14b · ông Khoát một mình lau đàn, không nói */}
        {has("lau") && <g><Roi who="khoat" x={500} y={1820} s={2.7} quy e="sad" mat="mo" mieng="neutral" nhin={4} cui={10} t={[470 + run * 6, 1450]} p={[640, 1400]} /><DanNguyet x={600} y={1480} s={0.75} r={60} /><path d={`M${440 + run * 8} 1420 q30 30 60 10 l-10 40 q-30 6 -60 -14Z`} fill="#F2EEE0" stroke={L} strokeWidth={4} /><g transform="translate(860 1040) rotate(-4)"><path d="M-110 0 L-80 -70 H80 L110 0Z" fill={LAM} stroke={L} strokeWidth={6} /><path d="M-90 -20 H90" stroke={BAC_T} strokeWidth={5} /></g></g>}
        {/* 17 · đêm thứ mười lăm: nhìn từ cuối gian qua vai bà Mến, tôi; Mít cầm gậy quay đứng mé sập */}
        {has("muoiLam") && <g><DeTu /><Ong x={540} y={1090} s={1.8} kieu="dien" t={[440, 960]} p={[640, 960]} /><Mam x={540} y={1075} s={0.9} /><Khoat x={150} y={1480} s={1.6} /><Mit x={900} y={1360} s={1.3} /><GiaQuay x={420} y={1520} s={0.62} /><GiaQuay x={700} y={1530} s={0.62} />{[[340, 1660, 3], [560, 1700, 6]].map(([x, y, i]) => <Ng key={i} who={i === 3 ? "k3" : "k5"} x={x} y={y} size={460} p="kneel" back seed={i} />)}<Ng who="baMen" x={180} y={2120} size={900} back seed={4} /><g transform="translate(180 1409)"><circle r={114} fill="#5A3A22" stroke={L} strokeWidth={6} /><path d="M-110 -10 Q0 -60 110 -10 M-104 30 Q0 -20 104 30" stroke="#3E2614" strokeWidth={8} fill="none" /><circle cy={-96} r={30} fill="#E8E4DC" stroke={L} strokeWidth={5} /></g><Ng who="toi" x={880} y={2140} size={900} back seed={6} /></g>}
        {/* 19 · Cường diễn giá Ông: ban lộc, cười; Mít quay */}
        {has("banLoc") && <g><DeTu /><Ong x={540} y={1090} s={1.8} kieu="dien" t={[380, 880 + run * 4]} p={[650, 960]} /><Mam x={540} y={1075} s={0.9} />{vach(7).map((_, i) => { const t = (f / 30 + r01(i, 3)) % 1; return <rect key={i} x={380 - t * 200 + r01(i, 5) * 60} y={880 + t * 300} width={40} height={20} rx={3} fill={i % 2 ? "#6AA8E0" : "#E8B0C0"} stroke={L} strokeWidth={2} transform={`rotate(${t * 200} ${400 - t * 200} ${890 + t * 300})`} />; })}<Khoat x={150} y={1500} s={1.7} /><Mit x={880} y={1400} s={1.4} run={0.6} /><DieuThuoc x={640} y={752} s={0.35} kieu="chay" k={0.1} /></g>}
        {/* 20b · ông Khoát thấy trước tiên, đổi điệu đàn */}
        {has("doi") && <g><Ong x={720} y={1090} s={1.8} kieu="dien" /><DieuThuoc x={640} y={752} s={0.35} kieu="chay" k={0.6} /><Khoat x={300} y={1640} s={2.6} nhin={7} mat="to" e="surprised" /></g>}
        {/* 21 · người trên sập ngồi thẳng, mắt khác; đệ tử ngơ ngác */}
        {has("ngoi") && <g><DeTu quay /><Ong x={540} y={1090 - len(f, 0, 40, 0, 14)} s={1.8} kieu="that" t={[430, 1000]} p={[650, 1000]} /><Mam x={540} y={1075} s={0.9} /><Khoat x={150} y={1500} s={1.7} hat /><Mit x={890} y={1380} s={1.35} run={1} e="surprised" mat="to" /><DieuThuoc x={640} y={752} s={0.35} kieu="chay" k={0.85} /></g>}
        {/* 21b · ông Khoát hát văn, nước mắt chảy */}
        {has("khoc") && <g><Ong x={720} y={1090} s={1.8} kieu="that" /><Khoat x={320} y={1660} s={2.6} nhin={7} mat="khoc" e="sad" hat /></g>}
        {/* 23 · một đệ tử bò lên nhắc */}
        {has("nhac") && <g><Ng who="dt2" x={890} y={1100} size={400} p="kneel" flip seed={8} e="surprised" /><Ong x={540} y={1090} s={1.8} kieu="that" nhin={-4} t={[440, 980]} p={[640, 980]} /><Mam x={540} y={1075} s={0.9} pb={null} /><PhongBi x={700} y={1060} s={0.38} r={10} /><Roi who="dt1" x={280} y={1260} s={1.7} quy e="surprised" mat="to" mieng="neutral" ng={18} dau={10} nhin={6} t={[380, 1130]} p={[420, 1120]} /><Mit x={900} y={1380} s={1.35} run={0.8} e="surprised" mat="to" /></g>}
        {/* 23b · Ông cầm phong bì, quay sang, đặt vào tay Mít */}
        {has("trao") && !has("noi") && <g><Ong x={480} y={1090} s={1.8} kieu="that" nhin={7} dau={8} t={[400, 980]} p={[len(f, 0, 50, 640, 760), len(f, 0, 50, 1050, 900)]} /><Mam x={480} y={1075} s={0.9} pb={null} /><PhongBi x={len(f, 0, 50, 650, 770)} y={len(f, 0, 50, 1040, 890)} s={0.36} r={8} /><Roi who="cuongLamQuy" x={480} y={1090} s={1.8} quy chiTay khongT p={[len(f, 0, 50, 640, 760), len(f, 0, 50, 1050, 900)]} /><Mit x={860} y={1380} s={1.4} run={0.6} e="surprised" mat="to" nhin={-6} t={[775, 905]} /></g>}
        {/* 23c · Ông nói với Mít (nghiêng về phía Mít, không nhìn máy) */}
        {has("trao") && has("noi") && <g><Ong x={380} y={1160} s={2.3} kieu="that" o={noi} nhin={8} dau={10} t={[330, 1000]} p={[720, 980]} /><Mit x={830} y={1560} s={1.9} e="surprised" mat="to" nhin={-7} t={[730, 985]} /><PhongBi x={725} y={975} s={0.42} r={6} /><Roi who="cuongLamQuy" x={380} y={1160} s={2.3} quy chiTay khongT p={[720, 980]} /></g>}
        {/* 23d · giá thăng: người trên sập gục xuống, đệ tử phủ khăn */}
        {has("thang") && <g><DeTu quay /><Ong x={540} y={1090} s={1.8} kieu="thang" /><path d={`M440 ${len(f, 0, 30, 560, 700)} Q540 ${len(f, 0, 30, 520, 660)} 640 ${len(f, 0, 30, 560, 700)} L680 1000 Q540 1030 400 1000Z`} fill="#C8202E" stroke={L} strokeWidth={6} opacity={len(f, 0, 12, 0, 1)} /><Mam x={540} y={1075} s={0.9} pb={null} /><Mit x={900} y={1400} s={1.35} e="sad" mat="to" gay={false} /></g>}
        {/* 24 · Mít buông gậy quay, ôm phong bì khóc; điện thoại rơi ngửa trên chiếu */}
        {has("mit") && <g><Ong x={360} y={1090} s={1.8} kieu="thang" /><g transform="translate(700 1700) rotate(-20)"><rect x={-60} y={-110} width={120} height={220} rx={16} fill="#1A1A22" stroke={L} strokeWidth={5} /><rect x={-50} y={-100} width={100} height={200} rx={8} fill="#5A1E2A" />{vach(4).map((_, i) => <path key={i} d={`M-50 ${-80 + i * 50} H50`} stroke="#8A3A2A" strokeWidth={8} />)}</g><path d="M760 1640 L1000 1420" stroke="#8A8A96" strokeWidth={10} strokeLinecap="round" /><Roi who="mit" x={600} y={1760} s={2.5} e="cry" mat="khoc" mieng="sad" o={noi} nhin={-2} cui={6} t={[560, 1300]} p={[660, 1300]} /><PhongBi x={610} y={1320} s={0.5} r={-6} /><Roi who="mit" x={600} y={1760} s={2.5} chiTay t={[560, 1300]} p={[660, 1300]} /></g>}
        {/* 25 · Cường tỉnh giá, áo ướt đẫm, ngơ ngác */}
        {has("tinh") && <g><Roi who="cuongUot" x={540} y={1160} s={2.4} quy e="surprised" mat="to" mieng="neutral" nhin={run} t={[400, 1090]} p={[690, 1080]} /><Mam x={540} y={1150} s={1.1} pb={null} /><Ng who="dt1" x={150} y={1300} size={520} p="kneel" e="surprised" seed={2} /></g>}
        {/* 25c · Cường đọc điện thoại Mít dí vào tay */}
        {has("doc") && <g><Roi who="cuongUot" x={420} y={1240} s={2.6} quy e="sad" mat="to" mieng="sad" nhin={6} cui={10} dau={10} t={[560, 1060]} p={[640, 1040]} /><g transform="translate(600 1020) rotate(14)"><rect x={-50} y={-90} width={100} height={180} rx={12} fill="#1A1A22" stroke={L} strokeWidth={5} /><rect x={-42} y={-80} width={84} height={160} rx={6} fill="#F4F6FA" />{vach(7).map((_, i) => <path key={i} d={`M-34 ${-66 + i * 21} h46 M24 ${-66 + i * 21} h10`} stroke={i % 2 ? "#2A8A4A" : "#5A6A8A"} strokeWidth={6} />)}</g><Roi who="cuongUot" x={420} y={1240} s={2.6} quy chiTay t={[560, 1060]} p={[640, 1040]} /><Roi who="mit" x={850} y={1760} s={2.2} e="cry" mat="khoc" mieng="sad" nhin={-6} t={[650, 1060]} /></g>}
        {/* 26 · Cường hỏi ông Khoát */}
        {has("hoi") && <g><Roi who="cuongUot" x={720} y={1300} s={2.5} quy e="surprised" mat="to" mieng="sad" o={noi} nhin={-8} dau={-6} /><Khoat x={220} y={1700} s={2.3} nhin={7} dan={false} /></g>}
        {/* 26b · ông Khoát trả lời */}
        {has("dap") && <g><Roi who="cuongUot" x={860} y={1240} s={2.0} quy e="sad" mat="to" mieng="sad" nhin={-8} /><Khoat x={380} y={1800} s={2.8} o={noi} nhin={8} dan={false} mat="mo" e="sad" /></g>}
        {/* 27 · bà Mến bước lên mép chiếu, nói với Cường */}
        {has("men") && !has("gan") && <g><Roi who="cuongUot" x={760} y={1200} s={2.0} quy e="sad" mat="to" mieng="sad" nhin={-6} cui={8} /><Roi who="mit" x={940} y={1400} s={1.6} e="sad" mat="mo" mieng="sad" nhin={-6} /><Roi who="baMen" x={300} y={1820} s={2.5} e="determined" mat="mo" mieng="neutral" o={noi} nhin={7} t={[220, 1400]} p={[400, 1440]} /></g>}
        {/* 27b · cận bà Mến nói, Cường cúi đầu sau lưng */}
        {has("men") && has("gan") && <g><Roi who="cuongUot" x={760} y={1260} s={1.9} quy e="sad" mat="nham" mieng="sad" cui={10} dau={-6} /><Roi who="baMen" x={430} y={1980} s={3.1} e="determined" mat="mo" mieng="neutral" o={noi} nhin={6} t={[300, 1560]} p={[560, 1600]} /></g>}
      </g>
      {/* tiền cảnh ngoài khung phóng */}
      {(has("day") || has("bia")) && <GiaQuay x={980} y={2140} s={1.2} lung />}
      <Oi k={0.5} c="#0C0418" />
    </g>
  );
};

export const DIEN_BG: Record<string, BgTap> = {
  datGiaDien: {
    label: "Điện Phúc Cường (Thủy Nguyên, dựng): nhà ống tường tím than, neon hồng, khám Ông Bảy viền LED đỏ, ngai trống phủ khăn lam, giá ba chân điện thoại, sập thảm đỏ (mặt sập y≈1090), người vẽ sẵn",
    variants: { day: "giá Ông áo lam ngọc đẩy phong bì khỏi mâm (cảnh 1, 22)", lai: "lặp lại cảnh 1", bia: "ảnh bìa", toan: "toàn cảnh đêm hầu", may: "Cường chỉnh ba máy quay, vòng đèn", dien: "Cường diễn giá Ông, rít thuốc, điếu thuốc tắt", khoat: "ông Khoát khựng tay trên dây đàn", so: "ông Khoát đọc sớ, Cường trùm khăn nén cười", rung: "cận Cường trùm khăn rung vai", dem: "Cường đếm tiền sau canh hầu", lau: "ông Khoát lau đàn", muoiLam: "đêm thứ mười lăm nhìn từ cuối gian", banLoc: "diễn giá Ông ban lộc", doi: "(với khoat) ông Khoát đổi điệu đàn", ngoi: "người trên sập ngồi thẳng, mắt khác", khoc: "(với khoat) ông Khoát hát văn khóc", nhac: "đệ tử bò lên nhắc", trao: "Ông đặt phong bì vào tay Mít", thang: "giá thăng, phủ khăn", mit: "Mít ôm phong bì khóc", tinh: "Cường tỉnh, áo ướt", doc: "Cường đọc chuyển khoản", hoi: "Cường hỏi ông Khoát", dap: "ông Khoát đáp", men: "bà Mến nói với Cường", noi: "người vẽ sẵn mở miệng theo giọng cảnh", gan: "phóng gần sập", tay: "phóng sát tay, mâm", trai: "phóng bên trái (cung văn)", phai: "phóng bên phải", xa: "lùi xa" },
    render: (v) => <Dien variant={v} />,
  },
};
