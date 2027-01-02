import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { L, len, Ng, Roi, useNoi, vach, type P2 } from "./DatGiaNguoi";
import { BanInox, BatBanhDa, BongDen, GheNhua, HopSat, KhanLung, NoiNuoc, OngDua, PhongBi, TienLe } from "./DatGiaChung";

/* QUÁN BÁNH ĐA CUA CHỊ YẾN, CHỢ NÚI ĐÈO (chợ thật, chỉ làm nền; quán dựng): mái tôn xanh lá, biển tôn chữ tay "BÁNH ĐA CUA",
 * nồi nước dùng trên bếp than, tủ kính bó bánh đa đỏ, bàn inox thấp, ghế nhựa đỏ xanh, bóng đèn tròn vàng cam (datGiaQuan) ·
 * dãy chợ đêm (datGiaCho). Bảng màu: lam đêm + vàng cam bóng đèn + đỏ ghế nhựa. */
type Gio = "dem" | "khuya" | "sang";
const Tro: React.FC<{ g: Gio }> = ({ g }) => <Nen c={g === "sang" ? ["#6A86A8", "#C8A8A0", "#F2C8A0"] : g === "khuya" ? ["#06081A", "#0E1430", "#1A2240"] : ["#0A1030", "#18244A", "#2A3A60"]} y={1200} />;
/** dãy sạp chợ phía sau: cửa cuốn, mái tôn, dây điện. mo: còn sạp mở đèn */
const DaySap: React.FC<{ g: Gio; mo?: boolean; y?: number }> = ({ g, mo, y = 760 }) => {
  const toi = g === "sang" ? 0 : 1;
  return <g>{vach(6).map((_, i) => { const x = -80 + i * 210, c = ["#6A7A8A", "#8A6A5A", "#5A7A6A"][i % 3], sang = mo && i % 2 === 0; return <g key={i}><path d={`M${x} ${y - 300} L${x + 105} ${y - 360} L${x + 210} ${y - 300}Z`} fill={toi ? "#2A3A3A" : "#5A8A6A"} stroke={L} strokeWidth={6} /><R x={x} y={y - 300} w={210} h={300} f={toi ? "#2A2A34" : c} k={6} />{sang ? <g><rect x={x + 14} y={y - 270} width={182} height={250} fill="#FFC870" /><Quang x={x + 105} y={y - 150} r={220} k={0.7} c="#FFB050" />{vach(4).map((_, j) => <circle key={j} cx={x + 40 + j * 40} cy={y - 60} r={18} fill={["#E8483A", "#F2A62E", "#4E9A3A", "#E8D8A0"][j]} stroke={L} strokeWidth={3} />)}</g> : <g>{vach(8).map((_, j) => <path key={j} d={`M${x + 10} ${y - 280 + j * 34} H${x + 200}`} stroke={toi ? "#3E3E4A" : "#9AA0A8"} strokeWidth={6} />)}</g>}</g>; })}
    <path d={`M-100 ${y - 420} Q300 ${y - 380} 600 ${y - 430} T1200 ${y - 400}`} stroke="#111" strokeWidth={4} fill="none" /><path d={`M-100 ${y - 450} Q400 ${y - 400} 1200 ${y - 460}`} stroke="#111" strokeWidth={3} fill="none" />
    <rect x={-300} y={y} width={1680} height={600} fill={toi ? "#2A2A30" : "#6A6A6A"} /></g>;
};
/** mái tôn xanh lá của quán, biển tôn chữ tay */
const Mai: React.FC<{ g: Gio }> = ({ g }) => <g strokeLinejoin="round"><path d="M-200 -60 H1280 V250 L1160 290 H-80 L-200 250Z" fill={g === "sang" ? "#4E8A5A" : "#2E5A3E"} stroke={L} strokeWidth={9} />{vach(14).map((_, i) => <path key={i} d={`M${-180 + i * 100} -60 V280`} stroke={g === "sang" ? "#3A6A44" : "#1E3E2A"} strokeWidth={8} />)}
  <g transform="translate(300 330) rotate(-2)"><R x={-10} y={-10} w={500} h={150} f="#E8E0C8" k={8} r={6} /><Chu x={240} y={90} s={74} c="#C8202E" a="middle" b={900} w={440}>BÁNH ĐA CUA</Chu><path d="M20 -10 L-30 -200 M470 -10 L520 -200" stroke={L} strokeWidth={6} /></g></g>;
/** tủ kính bó bánh đa đỏ: gốc = chân trái */
const TuKinh: React.FC<{ x: number; y: number }> = ({ x, y }) => <g strokeLinejoin="round"><R x={x} y={y - 380} w={300} h={380} f="#8AA0B0" k={8} r={6} /><rect x={x + 14} y={y - 366} width={272} height={200} fill="#DDEEF4" opacity={0.6} />{vach(6).map((_, i) => <g key={i} transform={`translate(${x + 50 + (i % 3) * 90} ${y - 320 + Math.floor(i / 3) * 80})`}><ellipse rx={36} ry={22} fill="#C8402A" stroke={L} strokeWidth={4} />{vach(4).map((_, j) => <path key={j} d={`M-30 ${-12 + j * 8} H30`} stroke="#E8704A" strokeWidth={3} />)}</g>)}<path d={`M${x + 30} ${y - 360} L${x + 90} ${y - 200}`} stroke="#FFF" strokeWidth={10} opacity={0.5} /><R x={x} y={y - 160} w={300} h={160} f="#6A7A88" k={8} /></g>;
/** rổ rau, lọ ớt, chai mắm trên bàn */
const DoBan: React.FC<{ x: number; y: number }> = ({ x, y }) => <g strokeLinejoin="round"><g transform={`translate(${x} ${y})`}><path d="M-60 0 Q-60 -50 0 -50 Q60 -50 60 0Z" fill="#E8C870" stroke={L} strokeWidth={5} />{vach(6).map((_, i) => <path key={i} d={`M${-40 + i * 16} -46 q8 -30 20 -36`} stroke="#4E9A3A" strokeWidth={9} strokeLinecap="round" />)}</g><g transform={`translate(${x + 110} ${y})`}><rect x={-16} y={-70} width={32} height={70} rx={6} fill="#C8202E" stroke={L} strokeWidth={4} /><rect x={-10} y={-84} width={20} height={14} fill="#E8E0D0" stroke={L} strokeWidth={3} /></g><g transform={`translate(${x + 170} ${y})`}><rect x={-18} y={-110} width={36} height={110} rx={8} fill="#C88A3A" opacity={0.85} stroke={L} strokeWidth={4} /><rect x={-8} y={-134} width={16} height={24} fill="#3A3A44" stroke={L} strokeWidth={3} /></g></g>;
/** người ngồi ghế nhựa: Roi quỳ đặt cao bằng mặt ghế */
const Ngoi: React.FC<{ who: string; x: number; y: number; s: number; nhin?: number; o?: number; e?: "neutral" | "sad" | "happy" | "determined" | "surprised"; t?: P2; p?: P2; cui?: number; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi"; ghe?: string }> = ({ who, x, y, s, ghe = "#3E8AC8", ...k }) => <g><GheNhua x={x} y={y + 70 * s} s={s * 0.7} c={ghe} /><Roi who={who} x={x} y={y} s={s} quy e={k.e ?? "neutral"} mat={k.mat ?? "mo"} mieng={k.e === "happy" ? "happy" : k.e === "sad" ? "sad" : "neutral"} o={k.o} nhin={k.nhin} t={k.t} p={k.p} cui={k.cui} /></g>;

const Quan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Quan", variant), g: Gio = has("sang") || has("rua") ? "sang" : has("khuya") || has("hop") || has("dat") || has("tra") ? "khuya" : "dem", vung = Math.sin(f / 6) * 10;
  const tr = has("gan") ? "translate(-300 -520) scale(1.45)" : has("trai") ? "translate(-40 -560) scale(1.5)" : has("phai") ? "translate(-520 -560) scale(1.5)" : undefined;
  const dong = g !== "dem";
  return (
    <g>
      <g transform={tr}>
        <Tro g={g} /><DaySap g={g} mo={g === "dem"} />
        <Mai g={g} />
        {g !== "sang" && <BongDen x={360} y={520} r={620} c="#FFC870" />}{g === "dem" && <BongDen x={860} y={480} r={460} c="#FFD890" />}
        {g === "sang" && <Quang x={900} y={500} r={700} k={0.5} c="#FFE0B0" />}
        {/* nền quán: sân bê tông */}<rect x={-300} y={1150} width={1680} height={900} fill={g === "sang" ? "#8A8A84" : "#3A3A40"} />{vach(6).map((_, i) => <path key={i} d={`M${-200 + i * 260} 1150 L${-500 + i * 380} 1960`} stroke={g === "sang" ? "#7A7A74" : "#2E2E34"} strokeWidth={5} />)}
        {dong && <g>{/* cửa cuốn sạp bên kéo nửa */}<R x={820} y={560} w={340} h={420} f="#4A4A54" k={8} />{vach(10).map((_, i) => <path key={i} d={`M830 ${580 + i * 40} H1150`} stroke="#3A3A44" strokeWidth={6} />)}</g>}
        <TuKinh x={650} y={1150} />
        <NoiNuoc x={190} y={1150} s={1} khoi={!dong || has("rua")} />
        {/* ---------- các biến thể ---------- */}
        {/* 4b · Yến chan nước, điện thoại dựng ống đũa; bà Mến và tôi ngồi ghế nhựa */}
        {has("chan") && <g><Roi who="yen" x={380} y={1500} s={2.0} e="neutral" mat="mo" mieng="neutral" nhin={6} t={[300 + vung * 0.5, 800]} p={[470, 1050]} /><path d={`M${300 + vung * 0.5} 800 L${220 + vung} 770`} stroke={L} strokeWidth={10} strokeLinecap="round" /><ellipse cx={220 + vung} cy={770} rx={30} ry={14} fill="#B8BCC4" stroke={L} strokeWidth={5} /><BanInox x={620} y={1440} w={640} /><BatBanhDa x={520} y={1400} s={0.55} khoi /><BatBanhDa x={760} y={1400} s={0.55} khoi /><OngDua x={620} y={1420} s={0.8} /><Ngoi who="baMen" x={300} y={1760} s={1.9} nhin={5} t={[440, 1500]} /><Ngoi who="toi" x={930} y={1760} s={1.9} nhin={-5} ghe="#D8302E" /></g>}
        {/* 5 · Yến cười ngượng, mắt không rời màn hình */}
        {has("yen") && !has("cua") && !has("tra") && !has("hop") && <g><Roi who="yen" x={560} y={1700} s={2.5} e="happy" mat="mo" mieng="happy" o={noi} nhin={6} cui={4} t={[430, 1360]} p={[700, 1300]} /><BanInox x={560} y={1520} w={900} /><OngDua x={760} y={1500} s={1.05} /><BatBanhDa x={360} y={1480} s={0.7} khoi /><Ng who="baMen" x={130} y={2120} size={880} back seed={3} /><KhanLung x={130} y={2120} size={880} /></g>}
        {/* 6 · góc quán: Mít làm bài, đọc tin nhắn trên máy mẹ · 6b: chìa máy ra */}
        {has("mit") && <g><BanInox x={540} y={1470} w={560} h={200} /><Ngoi who="mit" x={has("noi") ? 520 : 560} y={1700} s={has("noi") ? 2.4 : 2.1} e={has("noi") ? "sad" : "neutral"} o={noi} nhin={has("noi") ? -2 : 0} cui={has("noi") ? 0 : 10} t={[480, 1460]} p={has("noi") ? [len(f, 0, 30, 620, 760), len(f, 0, 30, 1420, 1260)] : [600, 1400]} ghe="#E8B83A" /><g transform={`translate(${has("noi") ? len(f, 0, 30, 640, 780) : 615} ${has("noi") ? len(f, 0, 30, 1380, 1220) : 1370}) rotate(${has("noi") ? -10 : 20})`}><rect x={-34} y={-62} width={68} height={124} rx={10} fill="#1A1A22" stroke={L} strokeWidth={4} /><rect x={-28} y={-54} width={56} height={108} rx={5} fill="#E8F0FA" /><rect x={-24} y={-30} width={40} height={16} rx={6} fill="#4A8AE0" /><rect x={-16} y={-6} width={40} height={16} rx={6} fill="#D8DCE4" /></g><g transform="translate(340 1450) rotate(-6)"><rect x={-110} y={-30} width={220} height={60} fill="#FBFAF4" stroke={L} strokeWidth={4} />{vach(3).map((_, i) => <path key={i} d={`M-96 ${-16 + i * 14} h${150 - i * 30}`} stroke="#5A6A9A" strokeWidth={3} />)}</g><path d="M300 1430 l70 -20" stroke="#E8B030" strokeWidth={8} strokeLinecap="round" /></g>}
        {/* 6c · Yến úp máy xuống, múc thêm cua cho bà Mến */}
        {has("up") && <g><Roi who="yen" x={460} y={1560} s={2.1} e="sad" mat="mo" mieng="neutral" nhin={6} cui={8} t={[540, 1420]} p={[700, 1360]} /><BanInox x={620} y={1460} w={760} /><g transform="translate(540 1428)"><rect x={-60} y={-16} width={120} height={22} rx={6} fill="#1A1A22" stroke={L} strokeWidth={4} /></g><BatBanhDa x={760} y={1420} s={0.6} khoi /><path d={`M700 1360 Q740 ${1340 + vung} 770 1380`} stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" /><ellipse cx={770} cy={1384} rx={22} ry={10} fill="#D86A2A" stroke={L} strokeWidth={4} /><Ng who="baMen" x={900} y={2080} size={820} back seed={3} /><KhanLung x={900} y={2080} size={820} /></g>}
        {/* 15 · quán đóng cửa: Yến dốc hộp sắt đếm tiền lẻ, Mít ôm cặp đứng cạnh · 15c: Yến cúi đếm, nói */}
        {has("hop") && <g>{has("yen") ? <Ngoi who="yenToi" x={480} y={1700} s={2.6} e="sad" o={noi} cui={16} t={[400, 1450]} p={[560, 1440]} /> : <Ngoi who="yenToi" x={380} y={1640} s={2.1} e="sad" cui={14} t={[380, 1450]} p={[500, 1440]} />}<BanInox x={540} y={1480} w={760} /><HopSat x={has("yen") ? 760 : 620} y={1450} s={0.55} mo doc={has("yen") ? 0 : len(f, 10, 50, 0, 1)} tien={0.2} /><TienLe x={440} y={1440} s={0.8} n={has("yen") ? 12 : Math.round(len(f, 20, 80, 2, 12))} />{!has("yen") && <g><Roi who="mit" x={850} y={1720} s={1.9} e="sad" mat="mo" mieng="sad" nhin={-6} t={[780, 1330]} p={[880, 1330]} /><path d="M760 1250 H900 V1420 H760Z" fill="#2E6AB8" stroke={L} strokeWidth={6} /><path d="M780 1250 q50 -50 100 0" stroke={L} strokeWidth={6} fill="none" /><Roi who="mit" x={850} y={1720} s={1.9} chiTay t={[780, 1330]} p={[880, 1330]} /></g>}</g>}
        {/* 16 · Yến ở cửa lau tay vào tạp dề, nói với bà Mến */}
        {has("cua") && <g><Roi who="yen" x={640} y={1760} s={2.4} e="sad" mat="mo" mieng="sad" o={noi} nhin={-6} cui={6} t={[560 + vung * 0.6, 1430]} p={[700 - vung * 0.6, 1430]} /><Roi who="baMen" x={180} y={1900} s={2.5} e="neutral" mat="mo" mieng="neutral" nhin={6} /></g>}
        {/* 28b · gần nửa đêm: Cường áo lam đặt phong bì lên bàn; điện thoại vẫn phát mái điện quay ngược */}
        {has("dat") && <g><BanInox x={500} y={1480} w={700} /><OngDua x={360} y={1460} s={0.85} man="mai" /><PhongBi x={len(f, 0, 30, 640, 560)} y={len(f, 0, 30, 1300, 1450)} s={0.45} r={-6} /><Ngoi who="yenToi" x={300} y={1800} s={2.0} e="sad" nhin={6} /><Roi who="cuongLam" x={800} y={1820} s={2.4} e="sad" mat="mo" mieng="sad" nhin={-6} cui={10} t={[760, 1400]} p={[len(f, 0, 30, 640, 560), len(f, 0, 30, 1300, 1450)]} /></g>}
        {/* 28c · Yến khẽ nói */}
        {has("tra") && <g><BanInox x={540} y={1560} w={900} /><PhongBi x={600} y={1530} s={0.45} r={-6} /><OngDua x={830} y={1540} s={0.9} man="mai" /><Ngoi who="yenToi" x={420} y={1830} s={2.5} e="sad" o={noi} nhin={8} /><Roi who="cuongLam" x={1000} y={1900} s={2.5} e="sad" mat="mo" mieng="sad" nhin={-6} cui={10} /></g>}
        {/* 31 · rạng sáng: Cường áo bảo hộ rửa bát; Mít ngủ gục trên vở; máy Yến úp trên bàn */}
        {has("rua") && <g><BanInox x={720} y={1420} w={520} /><g transform="translate(700 1390)"><rect x={-60} y={-14} width={120} height={20} rx={6} fill="#1A1A22" stroke={L} strokeWidth={4} /></g><Ngoi who="mit" x={830} y={1560} s={1.8} mat="nham" cui={34} t={[760, 1390]} p={[900, 1390]} ghe="#E8B83A" /><path d="M700 1400 h220 v-20 h-220Z" fill="#FBFAF4" stroke={L} strokeWidth={4} /><Roi who="cuongBaoHo" x={330} y={1660} s={2.2} quy e="neutral" mat="mo" mieng="neutral" nhin={4} cui={12} t={[250 + vung, 1690]} p={[420 - vung, 1680]} /><g><ellipse cx={330} cy={1700} rx={240} ry={60} fill="#5A8AB8" stroke={L} strokeWidth={7} /><ellipse cx={330} cy={1690} rx={210} ry={44} fill="#C8E0F0" />{vach(4).map((_, i) => <ellipse key={i} cx={240 + i * 60} cy={1688} rx={36} ry={12} fill="#F4F2EA" stroke={L} strokeWidth={3} />)}</g>{vach(5).map((_, i) => <path key={i} d={`M${120 + i * 14} 1780 h80 v12 h-80Z`} fill="#F4F2EA" stroke={L} strokeWidth={3} transform={`translate(0 ${-i * 16})`} />)}</g>}
        {/* 31b · sáng: hộp sắt trên bàn lại đầy dần (cảnh gà gáy: dải tối sau chữ CANH BA) */}
        {has("sang") && <g><BanInox x={540} y={1500} w={760} /><HopSat x={540} y={1480} s={0.8} mo tien={len(f, 0, 150, 0.3, 0.9)} /><BatBanhDa x={260} y={1450} s={0.5} /><DoBan x={760} y={1480} /></g>}
        {/* bàn ghế nền khi không có biến thể ngồi */}
        {has("trong") && <g><BanInox x={600} y={1480} w={700} /><DoBan x={420} y={1460} /><GheNhua x={300} y={1700} s={0.9} /><GheNhua x={880} y={1700} s={0.9} c="#3E8AC8" /></g>}
      </g>
      {has("sang") && <defs><linearGradient id="datGiaDaiGa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A0810" stopOpacity={0} /><stop offset="0.25" stopColor="#0A0810" stopOpacity={0.5} /><stop offset="0.5" stopColor="#0A0810" stopOpacity={0.62} /><stop offset="0.75" stopColor="#0A0810" stopOpacity={0.45} /><stop offset="1" stopColor="#0A0810" stopOpacity={0} /></linearGradient></defs>}
      {has("sang") && <rect x={-200} y={300} width={1480} height={1000} fill="url(#datGiaDaiGa)" />}
      <Oi k={g === "sang" ? 0.25 : 0.5} c="#08061A" />
    </g>
  );
};

/* ---------- dãy chợ đêm Núi Đèo ---------- */
const Cho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), vang = has("vang") || has("chay"), x0 = has("chay") ? len(f, 0, 270, 1000, 380) : 0;
  return (
    <g>
      <Nen c={["#060A20", "#121C40", "#22305A"]} y={1300} />
      {vach(20).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={r01(i, 3) * 300} r={2 + r01(i, 4) * 2} fill="#FFF8DC" opacity={0.6} />)}
      {/* mặt đường hút về chân trời */}<path d="M-300 900 H1380 V2000 H-300Z" fill="#2E2E36" /><path d="M470 900 H610 L1100 1960 H-20Z" fill="#3A3A42" /><path d="M540 900 V1960" stroke="#5A5A50" strokeWidth={6} strokeDasharray="40 50" />
      {/* hai dãy sạp hút về giữa */}
      {[-1, 1].map((q) => <g key={q}>{[4, 3, 2, 1, 0].map((i) => { const k = 1 - i * 0.16, x = 540 + q * (520 * k), y = 1300 - i * 90, w = 260 * k, h = 600 * k, sang = !vang ? i % 2 === 0 : i === 3 && q === 1; return <g key={i}><path d={`M${x - (q * w) / 2 - w / 2} ${y - h} h${w} l${-q * 30} -60 h${-w}Z`} fill="#2E5A3E" stroke={L} strokeWidth={5} /><R x={x - w / 2 - (q * w) / 2} y={y - h} w={w} h={h} f={sang ? "#FFC870" : "#2A2A34"} k={5} />{sang ? <g><Quang x={x - (q * w) / 2} y={y - h / 2} r={260 * k} k={0.7} c="#FFB050" />{vach(3).map((_, j) => <circle key={j} cx={x - (q * w) / 2 - w / 3 + j * (w / 3)} cy={y - h * 0.3} r={24 * k} fill={["#E8483A", "#F2A62E", "#4E9A3A"][j]} stroke={L} strokeWidth={3} />)}</g> : vach(8).map((_, j) => <path key={j} d={`M${x - w / 2 - (q * w) / 2 + 6} ${y - h + 20 + j * (h / 9)} h${w - 12}`} stroke="#3E3E4A" strokeWidth={5} />)}</g>; })}</g>)}
      
      {/* dây điện, bóng đèn treo */}<path d="M-100 360 Q540 520 1180 360" stroke="#111" strokeWidth={5} fill="none" />{[200, 540, 880].map((x, i) => <BongDen key={x} x={x} y={430 + (x === 540 ? 80 : 30)} r={vang ? 260 : 380} c={vang && i !== 1 ? "#8A9AC0" : "#FFC870"} k={vang && i !== 1 ? 0.3 : 1} />)}
      {/* biển quán chị Yến cuối dãy */}<g transform="translate(700 860) scale(0.4)"><R x={-10} y={-10} w={500} h={150} f="#E8E0C8" k={8} r={6} /><Chu x={240} y={90} s={74} c="#C8202E" a="middle" b={900} w={440}>BÁNH ĐA CUA</Chu></g>
      {/* đông người đi chợ đêm */}
      {!vang && <g>{[[300, 1500, 0], [700, 1460, 1], [500, 1620, 2], [880, 1700, 3], [180, 1760, 4]].map(([x, y, i]) => <Ng key={i} who={`k${i + 1}`} x={x} y={y} size={520 + (y - 1460) * 0.8} p={i % 2 ? "idle" : "hold"} flip={i % 2 === 1} seed={i * 3} them={i % 2 ? undefined : { prop: "basket" }} />)}</g>}
      {/* rác giấy, túi nilon đêm vắng */}{vang && vach(6).map((_, i) => <path key={i} d={`M${200 + r01(i, 3) * 700} ${1500 + r01(i, 5) * 300} q20 -14 40 0 q-10 20 -40 0Z`} fill="#E8E4D8" opacity={0.6} />)}
      {/* 28 · Cường áo lam chạy qua chợ vắng (nhìn nửa người, tiến về phía máy) */}
      {has("chay") && <g transform={`translate(${x0 - 540} 0)`}><Roi who="cuongLam" x={540} y={2300 + Math.abs(Math.sin(f / 3)) * 30} s={3.4} e="sad" mat="to" mieng="sad" nhin={-4} ng={-6} t={[380, 1500 + Math.sin(f / 3) * 60]} p={[700, 1500 - Math.sin(f / 3) * 60]} /></g>}
      <Oi k={0.55} c="#04061A" />
    </g>
  );
};

export const QUAN_BG: Record<string, BgTap> = {
  datGiaQuan: {
    label: "Quán bánh đa cua chị Yến, chợ Núi Đèo (dựng): mái tôn xanh, biển tôn chữ tay, nồi nước dùng, tủ kính bánh đa, bàn inox, ghế nhựa (người vẽ sẵn)", outdoor: true,
    variants: { chan: "Yến chan nước, bà Mến và tôi ngồi ăn", yen: "Yến cười ngượng nói (với hop: cúi đếm tiền; với tra: gần nửa đêm khẽ nói)", mit: "Mít làm bài đọc tin nhắn (noi: chìa máy)", up: "Yến úp máy, múc cua", hop: "đêm khuya: Yến dốc hộp sắt, Mít đứng cạnh", cua: "Yến nói với bà Mến ở cửa", dat: "Cường áo lam đặt phong bì lên bàn", tra: "gần nửa đêm: Yến ngồi, Cường áo lam đứng", rua: "rạng sáng: Cường áo bảo hộ rửa bát, Mít ngủ gục", sang: "sáng: hộp sắt đầy dần, dải tối cho chữ gà gáy", trong: "quán trống", noi: "người vẽ sẵn mở miệng theo giọng cảnh", gan: "phóng gần", trai: "phóng trái", phai: "phóng phải" },
    render: (v) => <Quan variant={v} />,
  },
  datGiaCho: { label: "Dãy chợ đêm Núi Đèo hai bên sạp, bóng đèn treo (vang: chợ vắng; chay: Cường áo lam chạy qua)", outdoor: true, variants: { dem: "chợ đêm đông", vang: "chợ vắng", chay: "Cường chạy" }, render: (v) => <Cho variant={v} /> },
};
