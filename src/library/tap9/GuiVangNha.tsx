import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { ChieuCoi } from "./ChauNuocChung";
import { DaiToi } from "./BocThamChung";
import { XeMay } from "./MatTromChung";
import { Cau, Bui2 } from "./NoThanhChung";
import { L, len, Ng, Roi, useNoi, vach, type P2 } from "./GuiVangNguoi";
import { AnhBa, BanTinh, DenTho, GiayCoc, GO, GO_D, HopThiec, MamCo, Nhan, VoXanh } from "./GuiVangChung";

/* NHÀ BÀ NỘI (xóm Đông, Gia Bình, dựng): nhà ba gian cột gỗ lim nâu, tường vôi VÀNG ĐẤT ngả, nền gạch đỏ Bát Tràng, ban thờ gia tiên gỗ gụ bên trái
 * (ảnh bà Nhuận khung gỗ, bát hương, đèn thờ búp sen đỏ, lọ cúc vàng), cửa bức bàn mở bên phải ra sân gạch, cây cau, cổng gạch.
 * Chiếu cói giữa gian, mâm cỗ đặt y ≈ 1420. Bảng màu: vàng đất + nâu gụ + đỏ gạch; đêm thì đèn tuýp trắng lạnh đối đèn thờ đỏ.
 * BUỒNG BÀ: tường vôi xanh lơ bạc, giường gỗ màn tuyn buộc, tủ đứng gỗ bên phải (nóc tủ y ≈ 560, bàn tính trên nóc), cửa sổ chấn song trăng xanh. */
type Gio = "dem" | "chieu" | "ngay" | "sang";
const gioOf = (has: (k: string) => boolean): Gio => (has("dem") ? "dem" : has("chieu") ? "chieu" : has("sang") ? "sang" : "ngay");
const TROI: Record<Gio, string[]> = { dem: ["#0A0E22", "#1A2240", "#2A3050"], chieu: ["#E8885A", "#F2B070", "#F8D8A0"], ngay: ["#9CCAE8", "#CDE6F2", "#F2F0E0"], sang: ["#8AA8D0", "#F0C8A8", "#FFE8C0"] };

/** khung nhìn ra sân qua cửa bức bàn: x0..x1, đỉnh y0, đáy 1150 */
const RaSan: React.FC<{ g: Gio; x0: number; x1: number; y0: number }> = ({ g, x0, x1, y0 }) => {
  const f = useCurrentFrame(), toi = g === "dem", c = TROI[g];
  return <g>
    <clipPath id="guiVangCua"><rect x={x0} y={y0} width={x1 - x0} height={1150 - y0} /></clipPath>
    <g clipPath="url(#guiVangCua)">
      <rect x={x0} y={y0} width={x1 - x0} height={300} fill={c[0]} /><rect x={x0} y={y0 + 200} width={x1 - x0} height={300} fill={c[1]} /><rect x={x0} y={y0 + 420} width={x1 - x0} height={400} fill={c[2]} />
      {toi && vach(10).map((_, i) => <circle key={i} cx={x0 + r01(i, 2) * (x1 - x0)} cy={y0 + r01(i, 3) * 300} r={2.5} fill="#E8F0FF" opacity={0.5 + 0.4 * Math.sin(f / 12 + i)} />)}
      <Cau x={x1 - 90} y={1000} h={560} s={0.9} toi={toi} />
      {/* tường rào, cổng gạch */}<rect x={x0 - 10} y={860} width={x1 - x0 + 20} height={140} fill={toi ? "#3A3238" : "#C8885A"} stroke={L} strokeWidth={5} />{vach(6).map((_, i) => <path key={i} d={`M${x0} ${880 + i * 22} H${x1}`} stroke={toi ? "#2A2228" : "#A8683E"} strokeWidth={3} />)}
      <rect x={x0 + 60} y={780} width={56} height={220} fill={toi ? "#4A4048" : "#D8A070"} stroke={L} strokeWidth={5} /><rect x={x0 + 50} y={770} width={76} height={24} fill={toi ? "#3A3238" : "#B87A4A"} stroke={L} strokeWidth={4} />
      <Bui2 x={x0 + 240} y={1000} s={0.6} c={toi ? ["#1E3040", "#2A4050"] : ["#3E7E4A", "#5EA05A"]} />
      {/* sân gạch */}<rect x={x0} y={1000} width={x1 - x0} height={160} fill={toi ? "#3A2A2E" : "#C8644A"} />{vach(4).map((_, i) => <path key={i} d={`M${x0} ${1030 + i * 36} H${x1}`} stroke={toi ? "#2A1E22" : "#A84A36"} strokeWidth={3} />)}
    </g>
  </g>;
};

/** gian giữa nhà bà nội, khung 1080 × 1920 */
const Gian: React.FC<{ g: Gio; cuaMo?: boolean; ban?: "gio" | "nhan" | "thuong" }> = ({ g, cuaMo = true, ban = "gio" }) => {
  const f = useCurrentFrame(), toi = g === "dem", tuong = toi ? "#6A5A40" : g === "chieu" ? "#E2B47A" : "#E6CF94";
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={1460} fill={tuong} />
      {vach(26).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={180 + r01(i, 3) * 900} r={20 + r01(i, 4) * 50} fill={toi ? "#4A3E2C" : "#C8AE70"} opacity={0.25} />)}
      {/* kèo, xà gỗ */}<path d="M-300 0 H1380 V110 H-300Z" fill={GO_D} stroke={L} strokeWidth={8} />{vach(6).map((_, i) => <path key={i} d={`M${-40 + i * 230} 110 V0`} stroke="#2E1A0E" strokeWidth={10} />)}<path d="M-300 150 H1380" stroke={GO} strokeWidth={26} /><path d="M-300 150 H1380" stroke={L} strokeWidth={4} transform="translate(0 14)" />
      {/* cột gỗ */}{[40, 600, 1040].map((x) => <g key={x}><rect x={x - 30} y={100} width={60} height={1060} fill={GO} stroke={L} strokeWidth={7} /><path d={`M${x - 16} 120 V1150`} stroke="#A8724A" strokeWidth={8} opacity={0.6} /><rect x={x - 42} y={1110} width={84} height={50} fill="#8A8478" stroke={L} strokeWidth={5} /></g>)}
      {/* cửa bức bàn mở ra sân */}<R x={660} y={330} w={340} h={820} f={GO_D} k={8} /><RaSan g={g} x0={672} x1={988} y0={342} />
      {cuaMo ? <g>{[[612, 340], [1000, 340]].map(([x, y], i) => <g key={i}><R x={x} y={y} w={56} h={800} f={GO} k={6} />{vach(4).map((_, j) => <path key={j} d={`M${x + 8} ${y + 40 + j * 200} h40`} stroke={GO_D} strokeWidth={5} />)}</g>)}</g> : <g>{vach(4).map((_, i) => <g key={i}><R x={672 + i * 79} y={342} w={79} h={808} f={GO} k={6} /><R x={684 + i * 79} y={380} w={55} h={260} f={GO_D} k={4} /></g>)}</g>}
      {/* lịch bloc, đồng hồ treo, quạt treo tường */}<g><R x={470} y={300} w={110} h={150} f="#F4F0E4" k={5} /><rect x={470} y={300} width={110} height={36} fill="#C8202A" stroke={L} strokeWidth={5} /><Chu x={525} y={410} s={60} c="#C8202A" a="middle" b={900}>{ban === "nhan" ? 9 : 18}</Chu><circle cx={525} cy={250} r={44} fill="#F4F0E4" stroke={L} strokeWidth={6} /><path d={`M525 250 L${525 + Math.cos(f / 60) * 30} ${250 + Math.sin(f / 60) * 30} M525 250 L525 222`} stroke={L} strokeWidth={4} /></g>
      {/* ban thờ gia tiên: tủ gụ hai tầng */}<g>
        <path d="M60 180 H560 V250 Q470 236 450 300 Q380 260 310 284 Q240 260 170 300 Q150 236 60 250Z" fill="#B82A22" stroke={L} strokeWidth={6} strokeLinejoin="round" /><path d="M76 206 H544" stroke="#E8B84A" strokeWidth={5} />
        <AnhBa x={310} y={530} s={1} tang={ban !== "nhan"} />
        <rect x={80} y={700} width={460} height={40} fill="#5A2A16" stroke={L} strokeWidth={7} /><rect x={90} y={740} width={440} height={410} fill="#4A2214" stroke={L} strokeWidth={7} /><path d="M110 800 H510 M110 1090 H510" stroke="#C89A4A" strokeWidth={4} />{[170, 310, 450].map((x) => <circle key={x} cx={x} cy={940} r={40} fill="none" stroke="#C89A4A" strokeWidth={4} />)}
        {/* bát hương, đèn thờ, lọ cúc, đĩa quả, chén nước */}<g strokeLinejoin="round"><path d="M260 700 Q260 650 310 650 Q360 650 360 700Z" fill="#E8DCC0" stroke={L} strokeWidth={5} />{[-16, 0, 16].map((d) => <path key={d} d={`M${310 + d} 654 V600`} stroke="#C8302A" strokeWidth={4} />)}{ban !== "nhan" && <path d={`M310 600 q${8 + Math.sin(f / 7) * 8} -40 0 -80 t${Math.sin(f / 9) * 10} -80`} stroke="#F4F0E6" strokeWidth={5} fill="none" opacity={0.5} />}
          <DenTho x={130} y={700} s={0.8} /><DenTho x={490} y={700} s={0.8} />
          {[200, 420].map((x) => <g key={x}><path d={`M${x - 16} 700 L${x - 22} 630 H${x + 22} L${x + 16} 700Z`} fill="#3E6AAE" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <circle key={i} cx={x - 30 + i * 15} cy={614 - (i % 2) * 18} r={14} fill="#F2C230" stroke={L} strokeWidth={3} />)}</g>)}
        </g></g>
      {/* nền gạch đỏ */}<rect x={-300} y={1150} width={1680} height={1000} fill="#B8563E" /><path d="M-300 1150 H1380" stroke={L} strokeWidth={8} />{vach(10).map((_, i) => <path key={i} d={`M${-500 + i * 220} 2000 L${120 + i * 92} 1150`} stroke="#94402E" strokeWidth={5} />)}{[1220, 1320, 1460, 1650, 1880].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#94402E" strokeWidth={5} />)}
      {/* đèn */}{toi ? <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0C1E" opacity={0.42} /><g transform="translate(330 260)"><Quang x={0} y={60} r={600} k={0.5} c="#E8F4FF" /><rect x={-130} y={-12} width={260} height={24} rx={12} fill="#F8FCFF" stroke={L} strokeWidth={5} /></g><Quang x={310} y={640} r={260} k={0.5} c="#FF4A2A" /></g>
        : g === "chieu" ? <Quang x={830} y={800} r={700} k={0.5} c="#FFB060" /> : g === "sang" ? <Quang x={830} y={800} r={760} k={0.55} c="#FFE0A8" /> : <Quang x={830} y={800} r={700} k={0.35} c="#FFF4D0" />}
    </g>
  );
};
const Chieu: React.FC = () => <ChieuCoi q={[[110, 1250], [970, 1250], [1180, 1910], [-100, 1910]]} v="#2E7A5A" c="#E2C884" n={14} />;

/* ---------- người ---------- */
/** cô Huyên đứng bật dậy (cảnh 1, bìa): đập tờ giấy cọc xuống mâm */
const HuyenDap: React.FC<{ o: number; bia?: boolean }> = ({ o, bia }) => { const f = useCurrentFrame(), dap = bia ? 1 : len(f, 4, 12, 0, 1); return <g><Roi who="huyen" x={780} y={1620} s={2.1} e="angry" mat="to" mieng="sad" o={o} nhin={-6} ng={-6} dau={-6} t={[640 - dap * 20, 1250 + dap * 130]} p={[900, 1240]} dai={66} /><GiayCoc x={620 - dap * 10} y={1380 + dap * 4} s={0.2} r={-14} /><Roi who="huyen" x={780} y={1620} s={2.1} chiTay ng={-6} t={[640 - dap * 20, 1250 + dap * 130]} khongP dai={66} /></g>; };
/** bố ngồi xếp bằng trên chiếu (quỳ ngồi), mặt đỏ */
const BoNgoi: React.FC<{ x: number; y: number; s: number; e?: "angry" | "sad" | "neutral" | "determined"; o?: number; nhin?: number; do_?: boolean; cui?: number; dau?: number; t?: P2; p?: P2; mat?: "mo" | "to" | "nham" | "khoc" }> = ({ x, y, s, e = "angry", o, nhin = 6, do_, cui = 0, dau = 0, t, p, mat = "mo" }) =>
  <Roi who="bo" x={x} y={y} s={s} quy e={e} mat={mat} mieng={e === "neutral" ? "neutral" : "sad"} o={o} nhin={nhin} cui={cui} dau={dau} them={do_ ? { skin: "#D88A68" } : undefined} t={t ?? [x - 60 * s / 2, y - 90 * s / 2]} p={p ?? [x + 60 * s / 2, y - 90 * s / 2]} />;

const Nha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has), noi = useNoi("Nha", variant);
  const tr = has("bia") ? "translate(-190 -330) scale(1.32)" : has("gan") ? "translate(-260 -420) scale(1.5)" : has("phai") ? "translate(-500 -520) scale(1.5)" : "translate(-162 -300) scale(1.3)";
  return (
    <g>
      <g transform={tr}>
        <Gian g={g} ban={has("nhan") ? "nhan" : "gio"} cuaMo={!has("dong")} />
        {!has("nhan") && !has("tien") && <Chieu />}
        {/* 1 · bìa: cô Huyên đập giấy cọc xuống mâm, bố ngồi mặt đỏ */}
        {(has("gio") || has("bia")) && <g><BoNgoi x={280} y={1560} s={2.0} do_ nhin={7} o={0} /><MamCo x={540} y={1420} s={0.72} song={!has("bia")} /><HuyenDap o={has("bia") ? 0 : noi} bia={has("bia")} /></g>}
        {/* 4 · chiều giỗ: bà Mến thắp hương trước ảnh bà, tôi bưng mâm đi vào */}
        {has("san") && <g><Roi who="baMen" x={330} y={1240} s={1.7} e="neutral" mat="nham" mieng="neutral" nhin={-2} dau={-4} t={[300, 940]} p={[350, 930]} /><path d="M318 930 L340 860 M326 930 L352 862 M334 930 L366 866" stroke="#C8302A" strokeWidth={5} /><path d={`M352 862 q${10 + Math.sin(f / 8) * 8} -50 0 -100`} stroke="#F4F0E6" strokeWidth={5} fill="none" opacity={0.5} /><Roi who="toi" x={760} y={1660} s={2.1} e="neutral" mat="mo" mieng="neutral" nhin={-6} t={[640, 1260]} p={[880, 1260]} /><MamCo x={760} y={1250} s={0.62} /><Roi who="toi" x={760} y={1660} s={2.1} chiTay t={[640, 1260]} p={[880, 1260]} /></g>}
        {/* 4b · bố và cô Huyên ngồi hai đầu chiếu, không nhìn nhau */}
        {has("chieu") && has("hai") && <g><MamCo x={540} y={1420} s={0.72} /><BoNgoi x={220} y={1580} s={2.0} e="angry" nhin={-7} dau={-10} /><Roi who="huyen" x={860} y={1580} s={2.0} quy e="angry" mat="mo" mieng="sad" nhin={7} dau={10} t={[790, 1500]} p={[930, 1500]} /><Ng who="baMen" x={430} y={1170} size={380} p="kneel" seed={3} /></g>}
        {/* 5c · bố gằn (phóng gần) */}
        {has("bo") && <g><MamCo x={600} y={1430} s={0.72} nguoi /><BoNgoi x={320} y={1620} s={2.3} e="angry" o={noi} nhin={8} do_ t={[260, 1400]} p={[450, 1380]} /><Roi who="huyen" x={900} y={1560} s={1.8} quy e="cry" mat="khoc" mieng="sad" nhin={-6} dau={8} /></g>}
        {/* 6 · cô Huyên dắt xe ra cổng (ngoài cửa), bố ngồi bên mâm */}
        {has("ve") && <g><g transform="translate(830 1000) scale(0.42)"><XeMay x={0} y={0} mau="#8A2A3A" flip /></g><Ng who="huyen" x={900} y={1004} size={220} back seed={2} /><MamCo x={520} y={1420} s={0.72} nguoi /><BoNgoi x={260} y={1580} s={2.0} e="sad" nhin={8} dau={6} /></g>}
        {/* 6b · bố một mình bên mâm cỗ nguội (phóng) */}
        {has("motMinh") && <g><MamCo x={560} y={1440} s={0.8} nguoi /><BoNgoi x={330} y={1600} s={2.3} e="sad" mat="mo" nhin={4} cui={14} dau={-4} t={[280, 1420]} p={[420, 1420]} /></g>}
        {/* 10 · ngày: bà Nhuận ngồi xếp mười nhẫn trên mặt bàn; bố và cô Huyên đứng ở cửa */}
        {has("nhan") && !has("gan") && <g><g><path d="M200 1300 H760 L800 1360 H160Z" fill="#8A5A34" stroke={L} strokeWidth={7} /><path d="M180 1360 V1640 M780 1360 V1640" stroke={L} strokeWidth={22} /><path d="M180 1360 V1640 M780 1360 V1640" stroke={GO} strokeWidth={14} /></g><Roi who="nhuan" x={380} y={1420} s={1.6} quy e="neutral" mat="mo" mieng="neutral" nhin={4} cui={8} t={[400, 1300]} p={[520, 1300]} />{vach(10).map((_, i) => <Nhan key={i} x={460 + (i % 5) * 52} y={1316 + Math.floor(i / 5) * 24} s={0.36} nghieng={0.85} sang={i % 4 === 0} />)}<Roi who="bo" x={780} y={1180} s={1.35} e="angry" mat="mo" mieng="sad" nhin={-6} /><Roi who="huyen" x={900} y={1185} s={1.3} e="angry" mat="mo" mieng="sad" nhin={-6} /></g>}
        {/* 10b · phóng: bố, cô ở cửa mặt nặng; bà ở tiền cảnh */}
        {has("nhan") && has("gan") && <g><Roi who="bo" x={760} y={1260} s={1.8} e="angry" mat="mo" mieng="sad" nhin={-7} t={[700, 1060]} p={[820, 1060]} /><Roi who="huyen" x={920} y={1270} s={1.7} e="sad" mat="mo" mieng="sad" nhin={-7} t={[860, 1060]} p={[960, 1070]} /><path d="M120 1450 H760 L800 1520 H80Z" fill="#8A5A34" stroke={L} strokeWidth={7} />{vach(10).map((_, i) => <Nhan key={i} x={380 + (i % 5) * 64} y={1468 + Math.floor(i / 5) * 28} s={0.44} nghieng={0.85} sang={i % 3 === 0} />)}<Ng who="nhuan" x={250} y={1760} size={720} p="sit" back seed={4} /></g>}
        {/* 31 · cô Huyên đếm tiền đền cọc cho người mua; bố ở cửa đưa thêm một xấp */}
        {has("tien") && <g><path d="M160 1320 H800 L840 1380 H120Z" fill="#8A5A34" stroke={L} strokeWidth={7} /><path d="M140 1380 V1640 M820 1380 V1640" stroke={L} strokeWidth={22} /><path d="M140 1380 V1640 M820 1380 V1640" stroke={GO} strokeWidth={14} /><Roi who="mua" x={250} y={1450} s={1.6} quy e="neutral" mat="mo" mieng="neutral" nhin={6} t={[300, 1320]} p={[380, 1310]} /><Roi who="huyen" x={560} y={1450} s={1.6} quy e="sad" mat="mo" mieng="sad" nhin={-6} cui={8} t={[470, 1320]} p={[560, 1316]} />{vach(8).map((_, i) => <rect key={i} x={400 + (i % 4) * 34} y={1300 - Math.floor(i / 4) * 8} width={70} height={30} rx={3} fill={i % 2 ? "#6AA8E0" : "#7AC08A"} stroke={L} strokeWidth={2} transform={`rotate(${r01(i, 3) * 30 - 15} ${430 + (i % 4) * 34} 1312)`} />)}<Roi who="bo" x={820} y={1300} s={1.7} e="sad" mat="mo" mieng="neutral" nhin={-7} t={[700, 1100]} /><rect x={660} y={1080} width={80} height={36} rx={3} fill="#7AC08A" stroke={L} strokeWidth={3} transform="rotate(-10 700 1098)" /></g>}
        {/* 32b · gà gáy, sáng sớm: ban thờ có hộp nhẫn, bàn tính, vở; bố ngồi hiên một mình */}
        {has("ket") && <g><HopThiec x={250} y={700} s={0.26} mo nhan={10} /><BanTinh x={390} y={680} s={0.16} /><VoXanh x={470} y={684} s={0.1} r={80} /><BoNgoi x={830} y={1500} s={1.9} e="sad" mat="mo" nhin={-6} dau={-6} cui={6} /></g>}
      </g>
      {has("ket") && <DaiToi y={430} h={640} k={0.82} />}
      <Oi k={g === "dem" ? 0.5 : 0.3} c="#140A06" />
    </g>
  );
};

/* ================= BUỒNG BÀ ================= */
/** tủ đứng gỗ: gốc = góc trái nóc tủ, rộng 360, cao 760 */
const Tu: React.FC<{ x: number; y: number; giay?: boolean; vo?: boolean }> = ({ x, y, giay = true, vo }) => <g strokeLinejoin="round">
  <rect x={x} y={y} width={360} height={760} fill={GO} stroke={L} strokeWidth={8} /><path d={`M${x} ${y} H${x + 360} V${y + 24} H${x}Z`} fill={GO_D} stroke={L} strokeWidth={6} />
  {[0, 1].map((i) => <g key={i}><R x={x + 24 + i * 162} y={y + 50} w={150} h={480} f="#8A5A34" k={5} /><R x={x + 44 + i * 162} y={y + 80} w={110} h={200} f="#6A3E22" k={4} /><circle cx={x + (i ? 196 : 164)} cy={y + 300} r={8} fill="#D8B060" stroke={L} strokeWidth={3} /></g>)}
  <R x={x + 24} y={y + 560} w={312} h={160} f="#7A4A2A" k={5} /><rect x={x + 160} y={y + 630} width={40} height={14} rx={5} fill="#D8B060" stroke={L} strokeWidth={3} />
  {giay && <path d={`M${x + 20} ${y - 2} L${x + 330} ${y - 6} L${x + 344} ${y + 4} L${x + 10} ${y + 6}Z`} fill="#D8C89A" stroke={L} strokeWidth={4} />}
  {vo && <path d={`M${x + 120} ${y - 6} L${x + 250} ${y - 8} L${x + 254} ${y + 2} L${x + 116} ${y + 4}Z`} fill="#7FB4D8" stroke={L} strokeWidth={4} />}
</g>;
/** người nằm đắp chăn trên giường (tôi): gốc = đầu */
const Nam: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), b = (f + 30) % 120 < 4 ? 0.2 : 1; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M40 -20 Q200 -70 420 -40 Q520 -20 520 40 H40Z" fill="#C85A6A" stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <circle key={i} cx={90 + i * 60} cy={-10 + (i % 2) * 20} r={12} fill="#F2C0C8" opacity={0.8} />)}
  <circle cx={0} cy={-20} r={50} fill="#E2B892" stroke={L} strokeWidth={4} /><path d="M-46 -40 Q-30 -84 20 -70 Q52 -60 46 -30 Q30 -54 0 -56 Q-24 -50 -46 -40Z" fill="#1F181E" />
  {[-16, 14].map((c) => <ellipse key={c} cx={c} cy={-22} rx={5} ry={6 * b} fill={L} />)}<path d="M-8 4 Q0 0 8 4" stroke={L} strokeWidth={3} fill="none" />
</g>; };
const BuongNen: React.FC<{ g: Gio | "bat" }> = ({ g }) => {
  const f = useCurrentFrame(), dem = g === "dem", bat = g === "bat";
  return <g>
    <rect x={-300} y={-300} width={1680} height={1560} fill={dem ? "#3A5060" : "#A8C8C8"} />{vach(20).map((_, i) => <circle key={i} cx={r01(i, 5) * 1080} cy={r01(i, 6) * 1100} r={30 + r01(i, 7) * 60} fill={dem ? "#2E4250" : "#90B4B4"} opacity={0.3} />)}
    {/* cửa sổ chấn song, trăng */}<g><R x={90} y={260} w={330} h={400} f={GO_D} k={8} /><rect x={104} y={274} width={302} height={372} fill={dem ? "#16224A" : "#CDE6F2"} />{dem && <g><circle cx={320} cy={360} r={44} fill="#F4F0D8" /><Quang x={320} y={360} r={180} k={0.5} c="#BFD8FF" /></g>}{vach(6).map((_, i) => <path key={i} d={`M${130 + i * 48} 274 V646`} stroke={GO} strokeWidth={12} />)}</g>
    {/* lịch treo, ảnh cưới cũ, áo treo móc */}<g><R x={470} y={300} w={100} h={130} f="#F4F0E4" k={5} /><rect x={470} y={300} width={100} height={30} fill="#C8202A" /><R x={500} y={470} w={90} h={110} f="#C8B898" k={5} /><circle cx={545} cy={515} r={22} fill="#8A7A6A" /><path d="M150 720 q40 -30 80 0 v160 h-80Z" fill="#56657E" stroke={L} strokeWidth={5} /><path d="M190 690 v30" stroke={L} strokeWidth={4} /></g>
    {/* nền xi măng */}<rect x={-300} y={1250} width={1680} height={900} fill={dem ? "#3E3A40" : "#9A9490"} /><path d="M-300 1250 H1380" stroke={L} strokeWidth={8} />
    {/* giường gỗ, màn tuyn buộc, gối */}<g><path d="M-40 1180 H600 V1260 H-40Z" fill={GO} stroke={L} strokeWidth={8} /><path d="M-40 1260 V1500 M580 1260 V1500" stroke={L} strokeWidth={24} /><path d="M-40 1260 V1500 M580 1260 V1500" stroke={GO} strokeWidth={16} /><path d="M-40 1120 H600 V1186 H-40Z" fill="#E8E0CC" stroke={L} strokeWidth={5} /><rect x={-20} y={1080} width={170} height={60} rx={26} fill="#F2EEE2" stroke={L} strokeWidth={5} />
      <path d="M-40 700 V1120 M600 700 V1120" stroke="#5A3A22" strokeWidth={10} /><path d="M-40 700 H600" stroke="#5A3A22" strokeWidth={8} /><path d="M-30 710 Q20 760 0 880 Q60 840 40 710Z" fill="#F0F0F4" opacity={0.6} stroke="#C8C8D0" strokeWidth={3} /><path d="M590 710 Q540 760 560 880 Q500 840 520 710Z" fill="#F0F0F4" opacity={0.6} stroke="#C8C8D0" strokeWidth={3} /></g>
    {/* bàn đầu giường: đèn ngủ, phích, đài */}<g><path d="M600 1060 H700 V1250 H600Z" fill="#6A3E22" stroke={L} strokeWidth={6} /><path d="M620 1060 L630 1000 H670 L680 1060Z" fill="#F2C888" stroke={L} strokeWidth={4} /><Quang x={650} y={1030} r={dem ? 260 : 80} k={dem ? 0.7 : 0.3} c="#FFB860" /></g>
    <Tu x={690} y={560} />
    {bat && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#F8FCFF" opacity={0.12} /><g transform="translate(560 200)"><Quang x={0} y={60} r={600} k={0.45} c="#E8F4FF" /><rect x={-130} y={-12} width={260} height={24} rx={12} fill="#F8FCFF" stroke={L} strokeWidth={5} /></g></g>}
    {dem && <rect x={-300} y={-300} width={1680} height={2600} fill="#060A1E" opacity={0.35} />}
    {g === "sang" && <Quang x={250} y={460} r={700} k={0.45} c="#FFE0A8" />}
  </g>;
};
const Buong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Buong", variant), g: Gio | "bat" = has("bat") ? "bat" : gioOf(has);
  const lach = has("dem") ? Math.sin(f * 2.4) * 2.5 : 0;
  const tr = has("tu") ? "translate(-1180 -280) scale(2.2)" : has("gan") ? "translate(-300 -560) scale(1.5)" : "translate(-140 -330) scale(1.28)";
  return (
    <g>
      <g transform={tr}>
        <BuongNen g={g} />
        {/* bàn tính trên nóc tủ (mặc định nằm yên; dem: rung lách cách; bat/nhac: ba hạt đã gẩy lên) */}
        {!has("nhac") && <BanTinh x={870 + lach * 0.3} y={530} s={0.42} so={has("dem") ? 12 : has("bat") ? 12 : null} gay={has("dem") ? 0.35 + 0.3 * Math.max(0, Math.sin(f / 3)) : 1} bui={has("ngay")} sang={has("bat")} />}
        {has("dem") && has("tu") && <g><Quang x={870} y={520} r={180} k={0.3} c="#9AC0FF" /></g>}
        {/* 14 · đêm: tôi nằm giường bà */}
        {has("dem") && !has("tu") && <Nam x={90} y={1100} s={0.95} />}
        {/* 15 · bật đèn: tôi ngồi dậy nhìn lên nóc tủ */}
        {has("bat") && <Roi who="toi" x={330} y={1260} s={1.9} quy e="surprised" mat="to" mieng="neutral" nhin={8} dau={-10} t={[250, 1120]} p={[400, 1110]} them={{ shirt: "#D8D8D0" }} />}
        {/* 16 · tôi nhấc bàn tính xuống: giấy báo ố, vở bìa xanh lộ ra */}
        {has("nhac") && <g><Roi who="toi" x={720} y={1560} s={2.1} e="surprised" mat="to" mieng="neutral" nhin={6} dau={-8} t={[640, 1180]} p={[860, 1180]} them={{ shirt: "#D8D8D0" }} /><BanTinh x={750} y={1150} s={0.36} r={-4} /><Roi who="toi" x={720} y={1560} s={2.1} chiTay t={[640, 1180]} p={[860, 1180]} them={{ shirt: "#D8D8D0" }} /><g transform="translate(0 0)"><path d="M710 556 L1040 552 L1054 566 L700 568Z" fill="#D8C89A" stroke={L} strokeWidth={4} /><path d="M820 548 L950 546 L954 560 L816 562Z" fill="#7FB4D8" stroke={L} strokeWidth={4} /></g></g>}
        {/* 11b · ngày: bàn tính trên nóc tủ đầu giường; bà Nhuận ngồi giường gấp áo */}
        {has("ngay") && <g><Roi who="nhuan" x={300} y={1220} s={1.6} quy e="neutral" mat="mo" mieng="neutral" nhin={6} dau={-6} t={[260, 1130]} p={[360, 1130]} /><path d="M230 1140 H400 L390 1160 H240Z" fill="#E8DCC0" stroke={L} strokeWidth={4} /></g>}
        {/* 19 · sáng: bố ngồi mép giường đọc vở, tay run; bà Mến ngồi cạnh */}
        {has("sang") && !has("men") && <g><Roi who="bo" x={260} y={1240} s={1.9} quy e="sad" mat="mo" mieng="neutral" nhin={4} cui={14} dau={6} t={[300 + Math.sin(f * 1.4) * 3, 1060]} p={[420 + Math.sin(f * 1.4) * 3, 1060]} /><g transform={`translate(${360 + Math.sin(f * 1.4) * 3} 1050) rotate(-6)`}><path d="M-80 -50 H80 V50 H-80Z" fill="#F6F0DE" stroke={L} strokeWidth={4} /><path d="M0 -50 V50" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <path key={i} d={`M-70 ${-34 + i * 16} h60 M10 ${-34 + i * 16} h56`} stroke="#4A3A8A" strokeWidth={3} opacity={0.6} />)}</g><Roi who="bo" x={260} y={1240} s={1.9} quy chiTay t={[300 + Math.sin(f * 1.4) * 3, 1060]} p={[420 + Math.sin(f * 1.4) * 3, 1060]} /><Roi who="baMen" x={500} y={1250} s={1.7} quy e="sad" mat="mo" mieng="neutral" nhin={-6} /></g>}
        {/* 19c · cận bà Mến nói, bố cúi bên cạnh cầm vở */}
        {has("sang") && has("men") && <g><Roi who="bo" x={260} y={1300} s={2.0} quy e="sad" mat="nham" mieng="sad" cui={16} dau={8} t={[300, 1100]} p={[420, 1100]} /><VoXanh x={360} y={1090} s={0.28} r={-8} /><Roi who="baMen" x={640} y={1500} s={2.5} quy e="determined" mat="mo" mieng="neutral" o={noi} nhin={-6} t={[560, 1260]} p={[720, 1260]} /></g>}
      </g>
      <Oi k={has("dem") ? 0.6 : 0.3} c="#04081A" />
    </g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  guiVangNha: {
    label: "Nhà bà nội (xóm Đông, dựng): gian giữa cột gỗ, tường vôi vàng đất, ban thờ gia tiên gỗ gụ bên trái có ảnh bà cụ, cửa bức bàn mở ra sân bên phải, chiếu cói, mâm cỗ giỗ y≈1420 (người vẽ sẵn)",
    variants: { dem: "đêm (đèn tuýp, đèn thờ)", chieu: "chiều tà", sang: "sáng sớm", ngay: "ban ngày", gio: "cô Huyên đập giấy cọc xuống mâm, bố ngồi mặt đỏ (cảnh 1)", bia: "ảnh bìa", san: "bà Mến thắp hương, tôi bưng mâm", hai: "(với chieu) bố, cô hai đầu chiếu không nhìn nhau", bo: "bố gằn giọng", ve: "cô Huyên dắt xe ra cổng, bố ngồi bên mâm", motMinh: "bố một mình bên mâm cỗ nguội", nhan: "bà Nhuận xếp mười nhẫn, bố cô đứng cửa", gan: "(với nhan) phóng bố, cô ở cửa", tien: "cô Huyên đếm tiền đền cọc, bố đưa thêm", ket: "gà gáy: ban thờ có hộp nhẫn, bàn tính; bố ngồi một mình (dải tối chữ CANH BA)", noi: "người vẽ sẵn mở miệng theo giọng cảnh", dong: "cửa đóng" },
    render: (v) => <Nha variant={v} />,
  },
  guiVangBuong: {
    label: "Buồng bà nội: tường xanh lơ bạc, giường gỗ màn tuyn, tủ đứng gỗ bên phải (nóc tủ y≈560, bàn tính trên nóc), cửa sổ chấn song (người vẽ sẵn)",
    variants: { dem: "đêm, bàn tính rung lách cách", tu: "phóng sát nóc tủ", bat: "bật đèn, ba hạt đã gẩy lên, tôi ngồi dậy", nhac: "tôi nhấc bàn tính, lộ vở bìa xanh", ngay: "ban ngày, bà Nhuận gấp áo", sang: "sáng: bố đọc vở, bà Mến ngồi cạnh", men: "(với sang) cận bà Mến nói", noi: "người vẽ sẵn mở miệng theo giọng cảnh", gan: "phóng gần" },
    render: (v) => <Buong variant={v} />,
  },
};
