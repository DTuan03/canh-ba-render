import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Chu, Quang, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { ChieuCoi } from "./ChauNuocChung";
import { DanNguyet } from "./DatGiaChung";
import { L, len, Ng, Roi, useNoi, vach, type P2 } from "./ChuOngNguoi";
import { BatRuou, ButLong, CauDoi, ChuMo, CuonVo, Khay, Nen2, Nghien, OngBut, PhongBiDo, ToChu, type ChuKieu } from "./ChuOngChu";

/* ĐIỆN THẦY CẢO (đầu xã, Ân Thi, Hưng Yên; dựng): gian thờ tường XANH LỤC THẪM hoa văn vàng, xà gỗ lim, cửa võng sơn son thếp vàng,
 * khám Ông Hoàng Chín rèm vàng vén một nửa (không tượng lộ mặt): trong khám gấp bộ áo the đen, khăn xếp đen; ban thờ: bát rượu sành, ống bút, nghiên, bát hương, nến.
 * Hai cột sơn son treo câu đối (chữ mờ). Chiếu hoa đỏ giữa gian, thanh đồng ngồi y ≈ 1180; hầu dâng hai bên, cung văn chiếu trái.
 * Bảng màu: xanh lục thẫm + đỏ son + vàng đồng + ánh nến cam (khác điện đỏ vàng của canh-hau-hoang-chin, điện tím của ghe-thay). */
const VANG = "#D8A840", SON = "#A8201A";
type Gio = "dem" | "ngay" | "sang";

/** gian điện nhìn thẳng vào ban thờ, gốc khung 1080 × 1920 */
const Gian: React.FC<{ g: Gio; vang?: boolean }> = ({ g, vang }) => {
  const f = useCurrentFrame(), toi = g === "dem";
  return (
    <g>
      <Nen c={g === "ngay" ? ["#1E3A32", "#2A4E42", "#3A6252"] : ["#08140F", "#10261E", "#1A3A2E"]} y={1160} />
      {/* hoa văn mây vàng mờ trên tường */}{vach(20).map((_, i) => <path key={i} transform={`translate(${(i % 5) * 240 + 20 + (Math.floor(i / 5) % 2) * 120} ${240 + Math.floor(i / 5) * 230})`} d="M0 0 q20 -26 44 -6 q26 -20 40 8 q-18 14 -40 4 q-26 18 -44 -6Z" fill="none" stroke={VANG} strokeWidth={4} opacity={0.22} />)}
      {/* xà gỗ lim */}<path d="M-300 0 H1380 V110 H-300Z" fill="#2A140C" stroke={L} strokeWidth={8} /><path d="M-300 96 H1380" stroke={VANG} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M${i * 160 - 40} 10 v80`} stroke="#1A0A06" strokeWidth={10} />)}
      {/* cửa võng sơn son thếp vàng */}<g strokeLinejoin="round"><path d="M150 140 H930 V200 Q860 196 820 260 Q760 230 700 250 Q620 212 540 236 Q460 212 380 250 Q320 230 260 260 Q220 196 150 200Z" fill={SON} stroke={L} strokeWidth={7} /><path d="M166 166 H914" stroke={VANG} strokeWidth={6} />{vach(9).map((_, i) => <path key={i} d={`M${200 + i * 85} 182 q20 -18 40 0 q-20 18 -40 0`} fill="none" stroke={VANG} strokeWidth={5} />)}</g>
      {/* hai cột sơn son, câu đối mờ */}{[70, 1010].map((x) => <g key={x}><rect x={x - 48} y={110} width={96} height={1080} fill="#7A1410" stroke={L} strokeWidth={8} /><path d={`M${x - 30} 130 V1180`} stroke="#C8382A" strokeWidth={10} opacity={0.6} /><g transform={`translate(${x} 0)`}><rect x={-34} y={300} width={68} height={640} fill="#C21E26" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <ChuMo key={i} x={0} y={350 + i * 100} s={56} i={i + x} />)}</g></g>)}
      {/* khám Ông Hoàng Chín */}<g>
        <path d="M290 280 H790 V780 H290Z" fill="#160A06" stroke={L} strokeWidth={9} /><Quang x={540} y={560} r={300} k={toi ? 0.8 : 0.5} c="#FFB060" />
        <path d="M300 290 H780 V310 H300Z" fill={VANG} />
        {/* ngai, trên ngai gấp bộ áo the đen, khăn xếp đen (không tượng) */}<g transform="translate(540 760)" strokeLinejoin="round"><path d="M-130 0 V-250 Q-130 -310 -90 -320 H90 Q130 -310 130 -250 V0Z" fill="#B8862A" stroke={L} strokeWidth={7} /><path d="M-110 -240 H110 M-110 -140 H110" stroke="#F0C860" strokeWidth={6} />
          <path d="M-100 -120 H100 L110 -40 H-110Z" fill="#1C181C" stroke={L} strokeWidth={5} /><path d="M-100 -116 L0 -76 L100 -116" stroke="#F2EEE4" strokeWidth={5} fill="none" />{[-60, 0, 60].map((d) => <circle key={d} cx={d} cy={-60} r={8} fill="none" stroke="#4A4046" strokeWidth={2} />)}
          <g transform="translate(0 -170) scale(0.9)"><path d="M-70 30 Q-76 -30 0 -40 Q76 -30 70 30 Q0 10 -70 30Z" fill="#1C181C" stroke={L} strokeWidth={4} />{[0, 1, 2].map((i) => <path key={i} d={`M${-66 + i * 4} ${18 - i * 14} Q0 ${2 - i * 13} ${66 - i * 4} ${18 - i * 14}`} stroke="#3A3236" strokeWidth={4} fill="none" />)}</g>
          <ButLong x={150} y={-60} s={0.45} r={30} /></g>
        {/* rèm vàng vén một nửa */}{[-1, 1].map((q) => <path key={q} d={`M${540 + q * 250} 300 Q${540 + q * (170 + Math.sin(f / 30) * 4)} 520 ${540 + q * 200} 780 L${540 + q * 250} 780Z`} fill="#E0A830" stroke={L} strokeWidth={5} />)}
      </g>
      {/* ban thờ */}<g><path d="M200 780 H880 V830 H200Z" fill="#8A1A14" stroke={L} strokeWidth={8} /><path d="M214 830 H866 V1060 H214Z" fill="#5A0E0A" stroke={L} strokeWidth={8} /><path d="M240 860 H840 M240 1030 H840" stroke={VANG} strokeWidth={5} />{vach(4).map((_, i) => <rect key={i} x={262 + i * 142} y={884} width={126} height={124} rx={8} fill="none" stroke={VANG} strokeWidth={4} opacity={0.75} />)}{vach(4).map((_, i) => <g key={i} transform={`translate(${325 + i * 142} 946)`} opacity={0.8}><circle r={30} fill="none" stroke={VANG} strokeWidth={4} /><path d="M-18 0 Q0 -26 18 0 Q0 26 -18 0Z" fill={VANG} opacity={0.6} /></g>)}
        <g strokeLinejoin="round"><path d="M500 780 Q500 726 540 726 Q580 726 580 780Z" fill="#C8B07A" stroke={L} strokeWidth={5} />{[-14, 0, 14].map((d) => <path key={d} d={`M${540 + d} 730 V672`} stroke="#C8302A" strokeWidth={4} />)}<path d={`M540 672 q${6 + Math.sin(f / 7) * 8} -40 0 -80`} stroke="#EEE" strokeWidth={5} fill="none" opacity={0.35} /></g>
        <BatRuou x={400} y={760} s={0.55} /><OngBut x={680} y={780} s={0.42} /><Nghien x={760} y={772} s={0.5} />
        <Nen2 x={250} y={780} s={0.6} /><Nen2 x={830} y={780} s={0.6} />
        {/* mâm quả */}<g transform="translate(320 780)"><ellipse rx={50} ry={10} fill="#C89A3A" stroke={L} strokeWidth={4} />{[-20, 0, 20].map((d) => <circle key={d} cx={d} cy={-14 - Math.abs(d) * -0.2} r={14} fill="#F0A020" stroke={L} strokeWidth={3} />)}</g>
      </g>
      {/* đèn lồng đỏ treo hai bên */}{[200, 880].map((x) => <g key={x}><path d={`M${x} 110 V200`} stroke={L} strokeWidth={4} /><Quang x={x} y={250} r={170} k={0.6 + 0.08 * Math.sin(f / 6 + x)} c="#FF6030" /><ellipse cx={x} cy={250} rx={44} ry={56} fill="#D8301E" stroke={L} strokeWidth={5} /><path d={`M${x - 44} 250 H${x + 44} M${x} 194 V306`} stroke="#F0B040" strokeWidth={3} /><path d={`M${x - 8} 306 v34 M${x + 8} 306 v30`} stroke="#F0B040" strokeWidth={4} /></g>)}
      {/* nền gạch bát, chiếu hoa đỏ */}<rect x={-300} y={1160} width={1680} height={1000} fill={toi ? "#3A2A20" : "#5A4030"} />{vach(9).map((_, i) => <path key={i} d={`M${-400 + i * 230} 2000 L${100 + i * 110} 1160`} stroke="#2A1C14" strokeWidth={5} />)}
      <ChieuCoi q={[[40, 1120], [1040, 1120], [1260, 1980], [-180, 1980]]} v="#A8201A" c="#E2C884" n={16} />{vach(18).map((_, i) => { const u = r01(i, 3), w = r01(i, 5), yy = 1160 + w * 780, xx = 60 + u * 960 + (u - 0.5) * w * 300; return <g key={i} transform={`translate(${xx} ${yy}) scale(${0.7 + w * 0.6} ${(0.7 + w * 0.6) * 0.6})`} opacity={0.55}><circle r={14} fill="#C8382A" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 18} cy={Math.sin((a * Math.PI) / 180) * 18} r={9} fill="#D85A3A" />)}<circle r={6} fill="#F0C060" /></g>; })}
      <Quang x={540} y={900} r={700} k={toi ? 0.45 : 0.25} c="#FFB060" />
      {vang && <rect x={-200} y={-200} width={1480} height={2400} fill="#0A0604" opacity={0.3} />}
    </g>
  );
};

/** gian điện nhìn NGƯỢC từ chỗ thanh đồng ra cửa: tường sau có cửa bức bàn, khách ngồi chiếu nhìn vào (về phía máy) */
const GianNguoc: React.FC<{ toi?: boolean }> = ({ toi }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={["#08140F", "#10261E", "#1A3A2E"]} y={900} />
      <path d="M-300 0 H1380 V90 H-300Z" fill="#2A140C" stroke={L} strokeWidth={8} /><path d="M-300 80 H1380" stroke={VANG} strokeWidth={6} />
      {/* cửa bức bàn gỗ mở, ngoài trời đêm xanh, xe máy dựng */}{vach(4).map((_, i) => <g key={i} transform={`translate(${150 + i * 210} 200)`}><rect x={0} y={0} width={180} height={640} fill="#3A2214" stroke={L} strokeWidth={7} />{i === 1 || i === 2 ? <g><rect x={14} y={14} width={152} height={612} fill="#0C1430" /><circle cx={60 + i * 20} cy={120} r={4} fill="#FFF" opacity={0.7} /><Quang x={90} y={520} r={140} k={0.3} c="#6A8AC8" /></g> : vach(6).map((_, j) => <rect key={j} x={20} y={20 + j * 100} width={140} height={80} fill="#4A2C1A" stroke="#22120A" strokeWidth={4} />)}</g>)}
      {[60, 1020].map((x) => <g key={x}><rect x={x - 46} y={90} width={92} height={900} fill="#7A1410" stroke={L} strokeWidth={8} /><rect x={x - 32} y={260} width={64} height={560} fill="#C21E26" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <ChuMo key={i} x={x} y={310 + i * 100} s={52} i={i * 3 + x} />)}</g>)}
      {/* đèn lồng */}{[300, 780].map((x) => <g key={x}><Quang x={x} y={170} r={160} k={0.6 + 0.08 * Math.sin(f / 6 + x)} c="#FF6030" /><ellipse cx={x} cy={170} rx={36} ry={46} fill="#D8301E" stroke={L} strokeWidth={5} /></g>)}
      <rect x={-300} y={880} width={1680} height={1200} fill="#3A2A20" />
      <ChieuCoi q={[[-40, 900], [1120, 900], [1400, 1980], [-320, 1980]]} v="#A8201A" c="#E2C884" n={18} />
      <Quang x={540} y={1500} r={800} k={0.4} c="#FFA850" />
      {toi && <rect x={-200} y={-200} width={1480} height={2400} fill="#0A0604" opacity={0.25} />}
    </g>
  );
};

/* ---------- người ---------- */
/** thanh đồng (thầy Cảo) trong giá Ông: gốc = giữa gối khi ngồi chiếu.
 * kieu: ngu (Ông về thật: mắt lim dim, ngồi thẳng, mặt nghiêm) · dien (canh thường, thầy diễn: mắt mở, nhếch cười) · do (đổ người) · tinh (tỉnh, ngơ ngác) */
type ThayP = { x: number; y: number; s: number; kieu?: "ngu" | "dien" | "do" | "tinh"; o?: number; nhin?: number; t?: P2; p?: P2; dau?: number; cui?: number; ng?: number; khongT?: boolean; khongP?: boolean };
const Thay: React.FC<ThayP> = ({ x, y, s, kieu = "ngu", o, nhin = 0, t, p, dau = 0, cui = 0, ng = 0, khongT, khongP }) => {
  if (kieu === "dien") return <Roi who="caoOngQuy" x={x} y={y} s={s} quy e="happy" mat="mo" mieng="happy" o={o} nhin={nhin} dau={dau} t={t} p={p} khongT={khongT} khongP={khongP} />;
  if (kieu === "do") return <Roi who="caoOngQuy" x={x} y={y} s={s} quy e="sad" mat="nham" mieng="neutral" cui={cui || 22} dau={dau || -14} ng={ng || 10} t={t ?? [x - 80 * s, y - 10 * s]} p={p ?? [x + 90 * s, y - 6 * s]} />;
  if (kieu === "tinh") return <Roi who="caoOngQuy" x={x} y={y} s={s} quy e="surprised" mat="to" mieng="sad" o={o} nhin={nhin} dau={dau} ng={ng} t={t} p={p} />;
  return <Roi who="caoOngQuy" x={x} y={y} s={s} quy e="neutral" mat="lim" mieng="neutral" o={o} nhin={nhin} dau={dau} cui={cui} ng={ng} t={t ?? [x - 66 * s, y - 70 * s]} p={p ?? [x + 66 * s, y - 70 * s]} khongT={khongT} khongP={khongP} />;
};
/** bút trong tay: tay = điểm bàn tay, r = góc nghiêng (0 = ngòi chúc xuống thẳng), s = cỡ */
const ButTay: React.FC<{ tay: P2; r?: number; s?: number; muc?: boolean }> = ({ tay, r = 0, s = 1, muc }) => { const a = (r * Math.PI) / 180; return <ButLong x={tay[0] - 190 * s * Math.sin(a)} y={tay[1] + 190 * s * Math.cos(a)} s={s} r={r} muc={muc} />; };
/** hầu dâng ngồi hai bên thanh đồng */
const HauDang: React.FC<{ y?: number; s?: number; nhin?: number; gan?: boolean }> = ({ y = 1150, s = 1.3, nhin = 0, gan }) => <g><Roi who="hd1" x={gan ? 110 : 170} y={y} s={s} quy e="neutral" mat="mo" nhin={nhin || 5} t={[(gan ? 110 : 170) - 40 * s, y - 60 * s]} p={[(gan ? 110 : 170) + 40 * s, y - 60 * s]} /><Roi who="hd2" x={gan ? 970 : 910} y={y} s={s} quy e="neutral" mat="mo" nhin={nhin || -5} t={[(gan ? 970 : 910) - 40 * s, y - 60 * s]} p={[(gan ? 970 : 910) + 40 * s, y - 60 * s]} /></g>;
/** cung văn ôm đàn nguyệt: gốc = giữa gối. liec: mắt liếc xuống (sang phải) */
const CungVan: React.FC<{ x: number; y: number; s: number; liec?: boolean }> = ({ x, y, s, liec }) => {
  const k = s / 2, t: P2 = [x + 40 * k, y - 330 * k], p: P2 = [x + 10 * k, y - 190 * k];
  return <g><Roi who="cv" x={x} y={y} s={s} quy e="neutral" mat="mo" nhin={liec ? 8 : 4} cui={liec ? 6 : 0} dau={4} t={t} p={p} /><DanNguyet x={x + 10 * k} y={y - 170 * k} s={0.8 * k} r={50} rung /><Roi who="cv" x={x} y={y} s={s} quy chiTay t={t} p={p} /></g>;
};
/** chữ trải trên chiếu (phối cảnh): dãy tờ thiếu chấm */
const CHU_TRAI: [number, number, ChuKieu, number][] = [[220, 1360, "phuc", -6], [400, 1330, "an", 4], [580, 1345, "loc", -3], [760, 1330, "phuc", 5], [920, 1365, "an", -4], [150, 1530, "loc", 3], [330, 1505, "phuc", -5], [510, 1520, "an", 2], [690, 1505, "phuc", -2], [870, 1530, "loc", 6]];
const ChuTrai: React.FC<{ n?: number; s?: number; dx?: number; dy?: number; den?: number }> = ({ n = 10, s = 1, dx = 0, dy = 0, den }) => <g>{CHU_TRAI.slice(0, n).map(([x, y, k, r], i) => <g key={i} transform={`translate(${dx + 540 + (x - 540) * s} ${dy + 1200 + (y - 1200) * s}) scale(${s} ${s * 0.72})`} opacity={den === undefined ? 1 : len(den, i * 6, i * 6 + 8, 0, 1)}><ToChu k={k} x={0} y={0} w={150} r={r} thieu kho mep={false} /></g>)}</g>;
/** khách ngồi chiếu quay lưng (nhìn từ sau) */
const KhachLung: React.FC<{ y: number; n: number; size: number; x0?: number; dx?: number; seed?: number }> = ({ y, n, size, x0 = 80, dx = 130, seed = 0 }) => <g>{vach(n).map((_, i) => <Ng key={i} who={["k1", "k2", "k5", "k6", "k7", "k4"][(i + seed) % 6]} x={x0 + i * dx + (r01(i, seed + 2) - 0.5) * 30} y={y + (i % 2) * 14} size={size} p="kneel" back seed={i + seed} />)}</g>;
/** khách ngồi chiếu nhìn vào máy (góc ngược) */
const KhachMat: React.FC<{ y: number; n: number; s: number; x0?: number; dx?: number; seed?: number; nhin?: number; bo?: number[] }> = ({ y, n, s, x0 = 80, dx = 130, seed = 0, nhin = 0, bo = [] }) => <g>{vach(n).map((_, i) => bo.includes(i) ? null : <Roi key={i} who={`k${((i + seed) % 8) + 1}`} x={x0 + i * dx} y={y + (i % 2) * 10} s={s} quy e="neutral" mat="mo" nhin={nhin + (r01(i, seed) - 0.5) * 4} t={[x0 + i * dx - 30 * s, y - 60 * s]} p={[x0 + i * dx + 30 * s, y - 60 * s]} />)}</g>;

const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Dien", variant), run = Math.sin(f * 1.3) * 2.4;
  const g: Gio = has("ngay") ? "ngay" : has("sang") ? "sang" : "dem";
  const tr = has("bia") ? "translate(-300 -500) scale(1.55)" : has("ban") ? "translate(-900 -1180) scale(2.6)" : has("gan") ? "translate(-420 -700) scale(1.75)" : has("xa") ? "translate(60 60) scale(0.9)" : undefined;
  const nguoc = has("kin") || has("dung") || has("di");
  return (
    <g>
      <g transform={tr}>
        {nguoc ? <GianNguoc /> : <Gian g={g} vang={has("phu")} />}

        {/* 1 · bìa · thanh đồng trong giá Ông, bút lơ lửng trên xấp chữ trải kín chiếu, không viết */}
        {(has("mo") || has("bia")) && <g><HauDang /><ChuTrai /><Thay x={540} y={1190} s={2.0} kieu="ngu" o={has("bia") ? 0 : noi} nhin={0} t={[440, 1060]} p={[700, 1160 + Math.sin(f / 18) * 6]} /><ButTay tay={[700, 1160 + Math.sin(f / 18) * 6]} r={-12} s={1.15} /><Roi who="caoOngQuy" x={540} y={1190} s={2.0} quy chiTay khongT p={[700, 1160 + Math.sin(f / 18) * 6]} /></g>}
        {/* 2b · toàn cảnh đêm hầu tạ: khách kín chiếu, ông Cự chiếu trên, khay dài trước giá Ông */}
        {has("toan") && <g><HauDang /><Thay x={540} y={1180} s={1.8} kieu="ngu" /><CungVan x={110} y={1420} s={1.5} /><Khay x={540} y={1290} w={420} phu={1} /><Roi who="cu" x={300} y={1580} s={1.6} quy e="happy" mat="mo" mieng="happy" nhin={6} /><Roi who="baMen" x={780} y={1580} s={1.55} quy e="neutral" mat="mo" nhin={-4} /><KhachLung y={1960} n={8} size={560} x0={40} dx={145} /></g>}
        {/* 7c · cận ban thờ (đã phóng): bát rượu, ống bút, nghiên, khám có áo the đen gấp */}
        {/* 8 · canh hầu ban ngày: hầu dâng bưng khay sơn son phủ giấy đỏ trắng trơn đi lên; thầy ngồi chờ */}
        {has("bung") && <g><Roi who="hd2" x={910} y={1150} s={1.3} quy e="neutral" mat="mo" nhin={-5} /><Thay x={360} y={1180} s={1.8} kieu="dien" nhin={6} t={[280, 1060]} p={[450, 1060]} /><Roi who="hd1" x={len(f, 0, 70, 1000, 800)} y={1520} s={1.8} e="neutral" mat="mo" nhin={-6} t={[len(f, 0, 70, 1000, 800) - 120, 1150]} p={[len(f, 0, 70, 1000, 800) + 30, 1150]} /><Khay x={len(f, 0, 70, 1000, 800) - 50} y={1135} w={300} phu={1} /><KhachLung y={1960} n={7} size={560} x0={260} dx={150} seed={3} /></g>}
        {/* 8b · thầy cúi sát khay, vạt tay áo the che kín khay, bút múa */}
        {has("che") && <g><HauDang /><Khay x={540} y={1330} w={460} phu={1} /><Thay x={540} y={1210} s={2.0} kieu="dien" cui={30} dau={0} nhin={0} t={[400, 1300]} p={[620 + Math.sin(f / 4) * 40, 1200 + Math.cos(f / 3) * 30]} khongP />
          {/* vạt tay áo the đen phủ kín khay */}<path d={`M300 1230 Q420 1180 560 1240 Q700 1220 ${780 + Math.sin(f / 5) * 10} 1300 L790 1420 Q540 1460 290 1420Z`} fill="#1C181C" stroke={L} strokeWidth={7} strokeLinejoin="round" /><path d="M320 1390 Q540 1430 770 1390" stroke="#4A4046" strokeWidth={5} fill="none" />{[400, 540, 680].map((x) => <circle key={x} cx={x} cy={1320} r={14} fill="none" stroke="#4A4046" strokeWidth={3} />)}
          <Roi who="caoOngQuy" x={540} y={1210} s={2.0} quy chiTay khongT p={[620 + Math.sin(f / 4) * 40, 1200 + Math.cos(f / 3) * 30]} /><ButTay tay={[620 + Math.sin(f / 4) * 40, 1200 + Math.cos(f / 3) * 30]} r={-20 + Math.sin(f / 4) * 25} s={0.7} />
          <KhachLung y={1980} n={7} size={600} x0={40} dx={170} seed={5} /></g>}
        {/* 9 · thầy giơ cao tờ chữ Phúc (thiếu chấm); khách đặt phong bì lên khay */}
        {has("gio") && <g><HauDang /><Thay x={540} y={1190} s={1.9} kieu="dien" nhin={0} dau={-6} t={[440, 640]} p={[640, 640]} /><ToChu k="phuc" x={540} y={560} w={230} thieu kho /><Roi who="caoOngQuy" x={540} y={1190} s={1.9} quy chiTay t={[440, 640]} p={[640, 640]} /><Khay x={540} y={1310} w={380} phu={0} duoi={false} /><PhongBiDo x={len(f, 0, 50, 760, 640)} y={len(f, 0, 50, 1420, 1300)} s={0.5} r={-8} /><Roi who="k7" x={800} y={1640} s={1.7} quy e="happy" mat="mo" mieng="happy" nhin={-6} t={[len(f, 0, 50, 760, 650), len(f, 0, 50, 1430, 1310)]} p={[860, 1520]} /><Roi who="k4" x={240} y={1660} s={1.6} quy e="happy" mat="cuoi" t={[220, 1500]} p={[260, 1500]} /></g>}
        {/* 18 · thầy Cảo (đã mặc áo the đen) uống cạn bát rượu */}
        {has("ruou") && <g><HauDang /><Thay x={540} y={1190} s={2.0} kieu="dien" dau={-14} nhin={0} t={[470, 820]} p={[610, 820]} /><BatRuou x={540} y={800} s={0.9} r={180 - len(f, 0, 60, 30, 60)} day={false} /><Roi who="caoOngQuy" x={540} y={1190} s={2.0} quy chiTay t={[470, 820]} p={[610, 820]} /><CungVan x={120} y={1500} s={1.6} /><KhachLung y={1980} n={7} size={600} x0={60} dx={170} seed={2} /></g>}
        {/* 18b · khay sơn son dài phủ tờ giấy đỏ đặt xuống trước giá Ông */}
        {has("khay") && <g><Roi who="hd2" x={910} y={1150} s={1.3} quy /><Thay x={540} y={1180} s={1.8} kieu="dien" nhin={4} t={[440, 1060]} p={[640, 1060]} /><ButTay tay={[640, 1060]} r={-30} s={0.6} /><Roi who="hd1" x={360} y={1380} s={1.6} quy e="neutral" mat="mo" nhin={4} t={[len(f, 0, 40, 440, 470), 1330]} p={[len(f, 0, 40, 600, 640), 1330]} /><Khay x={len(f, 0, 40, 520, 545)} y={1340} w={440} phu={1} /><KhachLung y={1980} n={7} size={600} x0={60} dx={170} seed={6} /></g>}
        {/* 19 · cận (gan): giá Ông ngồi im, hai tay trên gối, mắt lặng, xa — không thò xuống khay */}
        {has("ngu") && <g><HauDang /><Khay x={540} y={1330} w={460} phu={1} /><Thay x={540} y={1190} s={2.0} kieu="ngu" nhin={0} t={[430, 1170]} p={[650, 1170]} /></g>}
        {/* 19b · cung văn vẫn đàn mà mắt liếc xuống khay; bà Mến (chiếu trên, phải) ngồi thẳng lưng */}
        {has("cungvan") && <g><Thay x={620} y={1140} s={1.5} kieu="ngu" /><Khay x={620} y={1240} w={360} phu={1} /><CungVan x={250} y={1640} s={2.4} liec /><Roi who="baMen" x={880} y={1660 - len(f, 30, 60, 0, 24)} s={2.0} quy e="determined" mat="mo" nhin={-6} /></g>}
        {/* 20b · Ông trải từng tờ chữ ra chiếu, trước mặt cả điện */}
        {has("trai") && <g><HauDang /><Khay x={540} y={1260} w={400} phu={0} duoi={false} /><CauDoi x={540} y={1300} h={300} gap r={4} /><ChuTrai den={f} /><Thay x={540} y={1170} s={1.8} kieu="ngu" cui={16} dau={4} t={[len(f, 0, 90, 380, 300), len(f, 0, 90, 1300, 1420)]} p={[len(f, 0, 90, 700, 800), len(f, 0, 90, 1300, 1420)]} /></g>}
        {/* 21b · Ông nói, bút chỉ xuống xấp chữ; khách quay lưng tiền cảnh */}
        {has("goi") && <g><HauDang /><ChuTrai /><Thay x={540} y={1190} s={2.0} kieu="ngu" o={noi} nhin={0} t={[440, 1060]} p={[720, 1200]} /><ButTay tay={[720, 1200]} r={-8} s={1.1} /><Roi who="caoOngQuy" x={540} y={1190} s={2.0} quy chiTay khongT p={[720, 1200]} /><KhachLung y={2000} n={6} size={640} x0={60} dx={190} seed={1} /></g>}
        {/* 22 · ông Cự cầm một tờ xoay ngược xoay xuôi; bà Mến bên cạnh */}
        {has("cu") && !has("noi") && <g><Thay x={540} y={1100} s={1.4} kieu="ngu" /><ChuTrai n={5} s={0.8} dy={-80} /><Roi who="cu" x={400} y={1700} s={2.4} quy e="surprised" mat="to" mieng="neutral" nhin={4} t={[540, 1300]} p={[680, 1290]} /><ToChu k="loc" x={610} y={1250} w={170} r={Math.sin(f / 14) * 160} thieu kho /><Roi who="cu" x={400} y={1700} s={2.4} quy chiTay t={[540, 1300]} p={[680, 1290]} /><Roi who="baMen" x={860} y={1700} s={2.0} quy e="neutral" mat="mo" nhin={-6} /></g>}
        {/* 25 · giá Ông nhìn chữ Phúc vừa đủ chấm, ngẩng lên nhìn cả điện; ông giáo quỳ bên câu đối */}
        {has("ngang") && <g><HauDang /><CauDoi x={540} y={1420} h={360} chamPhuc={1} mot nam /><Thay x={540} y={1180} s={2.0} kieu="ngu" o={noi} dau={len(f, 0, 30, 10, 0)} cui={len(f, 0, 30, 14, 0)} /><Roi who="giao" x={860} y={1560} s={1.9} quy e="sad" mat="mo" nhin={-7} cui={8} t={[780, 1460]} p={[840, 1450]} /></g>}
        {/* 25b · Ông thăng: thầy Cảo đổ người xuống chiếu, hầu dâng đỡ */}
        {has("thang") && <g><CauDoi x={540} y={1440} h={360} chamPhuc={1} mot nam /><ChuTrai n={5} s={0.8} dy={60} /><Thay x={540 + len(f, 10, 40, 0, 40)} y={1190} s={2.0} kieu={f < 18 ? "ngu" : "do"} ng={len(f, 10, 40, 0, 28)} /><Roi who="hd2" x={820} y={1200} s={1.6} quy e="surprised" mat="to" nhin={-6} t={[690, 1050]} p={[760, 1080]} /><Roi who="hd1" x={220} y={1180} s={1.4} quy e="surprised" mat="to" nhin={6} /></g>}
        {/* 26 · thầy Cảo tỉnh, ngơ ngác nhìn xấp chữ (khăn xếp lệch) */}
        {has("tinh") && <g><ChuTrai n={10} /><Thay x={540} y={1190} s={2.1} kieu="tinh" o={noi} nhin={run} ng={-4} t={[400, 1150]} p={[690, 1140]} /><Roi who="baMen" x={900} y={1500} s={1.6} quy e="neutral" mat="mo" nhin={-7} /></g>}
        {/* 26b · bà Mến cúi xuống bên thầy, nói khẽ */}
        {has("men") && <g><ChuTrai n={5} s={0.8} dy={60} /><Roi who="caoOngQuy" x={330} y={1240} s={1.7} quy e="sad" mat="to" mieng="sad" nhin={6} cui={12} /><Roi who="baMen" x={700} y={1620} s={2.6} quy e="determined" mat="mo" o={noi} nhin={-7} cui={10} dau={-6} t={[560, 1420]} p={[740, 1460]} /></g>}
        {/* 27 · ông giáo quỳ trước ông Cự, đặt cuốn vở xuống chiếu */}
        {has("vo") && <g><Thay x={540} y={1060} s={1.3} kieu="tinh" nhin={4} /><Roi who="cu" x={830} y={1560} s={2.0} quy e="surprised" mat="to" nhin={-7} /><Roi who="giao" x={330} y={1600} s={2.1} quy e="sad" mat="mo" nhin={7} cui={10} dau={6} t={[460, len(f, 0, 40, 1360, 1500)]} p={[560, len(f, 0, 40, 1360, 1500)]} /><CuonVo x={len(f, 0, 40, 510, 560)} y={len(f, 0, 40, 1370, 1560)} w={90} gap r={-10} /><Roi who="giao" x={330} y={1600} s={2.1} quy chiTay t={[460, len(f, 0, 40, 1360, 1500)]} p={[560, len(f, 0, 40, 1360, 1500)]} /></g>}
        {/* 27b · ông giáo nói, không cúi mặt (vừa: có ông Cự bên phải; gan: cận) */}
        {has("giao") && !has("gan") && <g><Thay x={540} y={1060} s={1.3} kieu="tinh" nhin={-4} /><CuonVo x={680} y={1600} w={120} r={4} /><Roi who="cu" x={880} y={1560} s={2.0} quy e="neutral" mat="mo" nhin={-7} cui={8} /><Roi who="giao" x={350} y={1660} s={2.4} quy e="sad" mat="mo" o={noi} nhin={5} t={[260, 1520]} p={[440, 1520]} /></g>}
        {has("giao") && has("gan") && <g><Thay x={540} y={1000} s={1.2} kieu="tinh" nhin={4} /><Roi who="cu" x={860} y={1420} s={1.5} quy e="neutral" mat="mo" nhin={-7} cui={8} /><CuonVo x={700} y={1470} w={90} r={4} /><Roi who="giao" x={520} y={1500} s={2.0} quy e="sad" mat="mo" o={noi} nhin={3} dau={-3} t={[440, 1380]} p={[600, 1380]} /></g>}
        {/* 28 · ông Cự gấp cuốn vở, nhìn đôi câu đối, nhìn thầy đang run */}
        {has("cu") && has("noi") && <g><CauDoi x={300} y={1420} h={360} chamPhuc={1} mot nam /><Roi who="caoOngQuy" x={180 + run * 0.6} y={1140} s={1.4} quy e="sad" mat="to" mieng="sad" nhin={6} cui={10} /><Roi who="cu" x={700} y={1720} s={2.6} quy e="angry" mat="mo" o={noi} nhin={-8} t={[600, 1400]} p={[740, 1400]} /><CuonVo x={670} y={1400} w={110} gap r={-6} /><Roi who="cu" x={700} y={1720} s={2.6} quy chiTay t={[600, 1400]} p={[740, 1400]} /></g>}
        {/* 29b · điện vắng: thầy ngồi trùm khăn phủ diện đỏ, nến tàn, trời rạng ngoài cửa */}
        {has("phu") && <g><Roi who="caoTrum" x={540} y={1200} s={2.0} quy e="neutral" mat="nham" t={[440, 1130]} p={[640, 1130]} /><path d="M440 690 Q540 620 640 690 L700 1000 Q540 1040 380 1000Z" fill="#B8201A" stroke={L} strokeWidth={7} strokeLinejoin="round" /><path d="M400 980 q140 30 280 0" stroke="#E8B040" strokeWidth={6} fill="none" /><Nen2 x={300} y={1300} s={0.8} tat /><Nen2 x={780} y={1300} s={0.8} tat /><Quang x={1080} y={900} r={700} k={len(f, 0, 150, 0.2, 0.55)} c="#C8D8F0" /></g>}

        {/* ---- góc ngược (nhìn từ chỗ thanh đồng ra cửa) ---- */}
        {/* 17 · đêm hầu tạ, điện chật kín; chiếu trên: ông Cự, bà Mến; chiếu cuối: ông giáo (tay giấu trong tay áo) và tôi */}
        {has("kin") && <g><KhachMat y={1000} n={9} s={0.7} x0={80} dx={115} seed={3} bo={[3, 4]} /><Roi who="toi" x={450} y={1010} s={0.75} quy e="neutral" mat="mo" /><Roi who="giao" x={570} y={1012} s={0.75} quy e="neutral" mat="mo" nhin={2} t={[560, 960]} p={[580, 960]} /><Quang x={510} y={940} r={130} k={0.6} c="#FFD080" />
          <KhachMat y={1200} n={8} s={0.95} x0={70} dx={135} seed={1} /><KhachMat y={1420} n={6} s={1.25} x0={60} dx={190} seed={5} bo={[1, 4]} /><Roi who="cu" x={250} y={1700} s={1.9} quy e="happy" mat="mo" mieng="happy" nhin={2} /><Roi who="baMen" x={820} y={1700} s={1.8} quy e="neutral" mat="mo" /><Ng who="caoOng" x={540} y={2240} size={900} p="kneel" back /></g>}
        {/* 22b · chiếu cuối: ông giáo chống tay vào gối đứng dậy; tôi ngồi sững */}
        {has("dung") && <g transform="translate(-540 -1300) scale(2)"><KhachMat y={1000} n={9} s={0.7} x0={80} dx={115} seed={3} bo={[3, 4]} /><Roi who="toi" x={450} y={1010} s={0.75} quy e="surprised" mat="to" nhin={3} />{f < 24 ? <Roi who="giao" x={570} y={1012} s={0.75} quy e="sad" mat="mo" t={[540, 990]} p={[600, 990]} /> : <Roi who="giao" x={575} y={1040 - len(f, 24, 44, 0, 20)} s={0.82} e="sad" mat="mo" nhin={-2} t={[540, 900]} p={[610, 900]} />}<Quang x={510} y={940} r={130} k={0.6} c="#FFD080" /><KhachMat y={1200} n={8} s={0.95} x0={70} dx={135} seed={1} /></g>}
        {/* 23 · ông đi lên giữa hai hàng người (lối giữa chiếu), về phía giá Ông */}
        {has("di") && <g><KhachMat y={1020} n={4} s={0.8} x0={110} dx={110} seed={2} /><KhachMat y={1020} n={4} s={0.8} x0={640} dx={110} seed={6} /><KhachMat y={1260} n={3} s={1.1} x0={70} dx={150} seed={4} nhin={3} /><KhachMat y={1260} n={3} s={1.1} x0={720} dx={150} seed={7} nhin={-3} /><Roi who="giao" x={540} y={len(f, 0, 160, 1180, 1420) + Math.abs(Math.sin(f / 7)) * -8} s={len(f, 0, 160, 1.1, 1.5)} e="sad" mat="mo" t={[470, 1000]} p={[610, 1000]} /><KhachMat y={1600} n={2} s={1.6} x0={110} dx={180} seed={3} nhin={4} /><KhachMat y={1600} n={2} s={1.6} x0={790} dx={180} seed={5} nhin={-4} /></g>}
      </g>
      {/* bìa: dải tối sau chữ ở nửa dưới (gradient nhiều mốc, phủ hết bề ngang) */}
      {has("bia") && <DaiBia />}
      <Oi k={0.55} c="#060A08" />
    </g>
  );
};
/** dải tối bìa: từ y 1060 xuống đáy, mờ dần lên trên */
const DaiBia: React.FC = () => <g><defs><linearGradient id="chuOngDaiBia" x1="0" y1="0" x2="0" y2="1">{[[0, 0], [0.12, 0.35], [0.3, 0.72], [0.6, 0.85], [1, 0.9]].map(([o, q]) => <stop key={o} offset={o} stopColor="#06080A" stopOpacity={q} />)}</linearGradient></defs><rect x={-300} y={1000} width={1680} height={1000} fill="url(#chuOngDaiBia)" /></g>;

export const DIEN_BG: Record<string, BgTap> = {
  chuOngDien: {
    label: "Điện thầy Cảo (Ân Thi, dựng): tường xanh lục thẫm, cửa võng son thếp vàng, khám Ông Hoàng Chín rèm vàng (áo the đen gấp trên ngai, không tượng), ban thờ bát rượu sành, ống bút, nghiên; chiếu hoa đỏ, thanh đồng ngồi y≈1190; người vẽ sẵn",
    variants: {
      mo: "giá Ông (thầy Cảo áo the đen, khăn xếp đen) cầm bút lơ lửng trên xấp chữ trải chiếu (cảnh 1)", bia: "ảnh bìa (phóng, dải tối nửa dưới)", toan: "toàn cảnh đêm hầu tạ, ông Cự, bà Mến chiếu trên",
      ban: "cận ban thờ: bát rượu, ống bút, nghiên, áo the đen gấp trong khám", bung: "hầu dâng bưng khay phủ giấy đỏ (thêm ngay: ban ngày)", che: "vạt tay áo the che kín khay, bút múa",
      gio: "thầy giơ cao tờ chữ Phúc, khách đặt phong bì", ruou: "thầy uống cạn bát rượu", khay: "khay dài phủ giấy đỏ đặt trước giá Ông",
      ngu: "(với gan) cận giá Ông ngồi im, tay trên gối, mắt lặng", cungvan: "cung văn liếc khay, bà Mến ngồi thẳng lưng", trai: "Ông trải chữ ra chiếu",
      goi: "Ông nói, bút chỉ xuống xấp chữ, khách quay lưng tiền cảnh", cu: "ông Cự xoay một tờ chữ (thêm noi: ông Cự gấp vở, nói)", ngang: "giá Ông nhìn chữ Phúc đủ chấm rồi ngẩng lên",
      thang: "giá thăng, thầy đổ người", tinh: "thầy tỉnh, ngơ ngác", men: "bà Mến cúi bên thầy", vo: "ông giáo đặt cuốn vở trước ông Cự", giao: "ông giáo nói (thêm gan: cận)",
      phu: "điện vắng, thầy trùm khăn ngồi đến sáng", noi: "người vẽ sẵn nói theo giọng cảnh", gan: "phóng gần (với ngu, giao)", ngay: "canh hầu ban ngày (sáng hơn)", sang: "rạng sáng", kin: "góc ngược: điện chật kín, chiếu cuối ông giáo và tôi", dung: "góc ngược: ông giáo đứng dậy ở chiếu cuối", di: "góc ngược: ông giáo đi lên giữa hai hàng người",
    },
    render: (v) => <Dien variant={v} />,
  },
};
