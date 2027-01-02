import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { type Gio } from "./KieuDungChung";
import { BoMoi, DaiToi, DayCang, Khoi, KetTien, Lo, LopXe, NhaMa, Nen, Oi, OTo, PhongBi, Quang, r01, Troi, useHas, XeBaGac } from "./NhaMaChung";
import { KH, L, len, Roi, useNoi, vach, type P2 } from "./NhaMaNguoi";

/* SÂN SAU ĐIỆN THẦY NGHIÊM (dựng, Kim Bảng, Hà Nam): tường hậu điện vàng mái ngói đỏ bên trái, cửa sau hắt đèn; giữa sân là LÒ HÓA gạch xây kín cửa sắt, ống khói;
 * sợi dây căng ngang sân cho nhà đám đứng ngoài; cây nhãn, hàng tre xa, núi đá vôi mờ. Bảng màu: gạch nâu đỏ, khói đen, lửa cam, đêm xanh tím. */
const LO_X = 640, LO_Y = 1250, LO_S = 0.95;
/** bó hương cháy cầm tay: gốc = tay */
const Huong: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{[-6, 0, 6].map((c, i) => <g key={c}><path d={`M${c} 10 L${c * 2} -70`} stroke="#B8282A" strokeWidth={3} /><circle cx={c * 2} cy={-71} r={3} fill="#FF8A3A" /><path d={`M${c * 2} -76 q${Math.sin(f / 12 + i) * 10} -30 ${Math.sin(f / 17 + i) * 4} -60`} stroke="#DDE2E6" strokeWidth={2.4} fill="none" opacity={0.4} /></g>)}</g>; };
/** tường hậu điện (trái): tường vàng đất, mái ngói đỏ, cửa sau; sang = cửa sau hắt đèn vàng */
const TuongDien: React.FC<{ toi: boolean; sang?: number; dong?: number }> = ({ toi, sang = 0, dong = 0 }) => (
  <g strokeLinejoin="round">
    <path d="M-300 560 L60 470 L420 560 V1270 H-300Z" fill={toi ? "#6A5A3E" : "#D8B870"} stroke={L} strokeWidth={6} />
    <path d="M-340 600 L60 440 L460 600 L430 620 L60 480 L-310 620Z" fill={toi ? "#5A1E18" : "#A8302A"} stroke={L} strokeWidth={6} />{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 64} ${600 - Math.min(i, 6) * 22 + Math.max(0, i - 6) * 22} v-18`} stroke={toi ? "#3A1410" : "#7A1E1A"} strokeWidth={4} />)}
    <rect x={40} y={860} width={200} height={410} fill={sang > 0 ? "#FFD27A" : "#2A1A12"} stroke={L} strokeWidth={6} />
    {sang > 0 && <g><Quang x={140} y={1180} r={420} k={0.6 * sang} c="#FFC060" />{vach(dong).map((_, i) => <Roi key={i} who={KH[(i + 2) % 8]} x={80 + i * 46} y={1290 - (i % 2) * 10} s={0.9 - (i % 2) * 0.06} e="sad" mieng="neutral" nhin={4} them={{ shirt: ["#3A3A44", "#F2EFE6", "#4A4038", "#E8E4D8"][i % 4] }} />)}</g>}
    <rect x={-210} y={740} width={150} height={150} fill={toi ? "#1A1420" : "#5A6A72"} stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <path key={i} d={`M${-190 + i * 36} 744 V886`} stroke={L} strokeWidth={6} />)}
    <rect x={-300} y={1150} width={720} height={120} fill={toi ? "#4A3E2C" : "#B89A5A"} opacity={0.6} />
  </g>
);
/** cây nhãn già trước tường (phải): gốc = chân cây */
const CayNhan: React.FC<{ x: number; y: number; s?: number; toi: boolean }> = ({ x, y, s = 1, toi }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-30 0 Q-40 -220 -10 -420 L30 -420 Q20 -220 40 0Z" fill={toi ? "#2A2018" : "#5A4030"} stroke={L} strokeWidth={6} /><path d="M0 -380 Q-120 -440 -180 -520 M10 -400 Q120 -470 160 -560" stroke={toi ? "#2A2018" : "#5A4030"} strokeWidth={22} fill="none" />{vach(9).map((_, i) => <ellipse key={i} cx={-200 + r01(i, 2) * 400 + Math.sin(f / 40 + i) * 4} cy={-480 - r01(i, 3) * 260} rx={110 + r01(i, 4) * 60} ry={70 + r01(i, 5) * 30} fill={toi ? ["#14221C", "#1A2A22", "#10201A"][i % 3] : ["#3E6A3A", "#4A7A42", "#36603A"][i % 3]} stroke={L} strokeWidth={4} />)}</g>; };
type SanP = { gio: Gio; sang?: number; mo?: number; khoi?: "den" | "trang"; kKhoi?: number; day?: boolean; cua?: number; dong?: number; dap?: number; loX?: number; khongLo?: boolean };
/** SÂN SAU nhìn thẳng vào lò. gio: dem/toi/chieu/ngay */
const San: React.FC<SanP> = ({ gio, sang = 0, mo = 0, khoi, kKhoi = 1, day = true, cua = 0, dong = 0, dap = 0, loX = LO_X, khongLo }) => {
  const toi = gio === "dem" || gio === "toi";
  return (
    <g>
      <Troi g={gio} y={1300} mx={gio === "dem" ? 230 : 880} my={gio === "dem" ? 300 : 420} />
      {/* núi đá vôi mờ, lũy tre làng */}
      <path d="M-300 980 L-120 720 L20 820 L180 640 L330 780 L520 600 L700 760 L860 660 L1040 800 L1380 700 V1100 H-300Z" fill={toi ? "#1E2236" : gio === "chieu" ? "#B88878" : "#9AAAB4"} opacity={0.85} />
      <path d={`M-300 1080 ${vach(30).map((_, i) => `Q${-280 + i * 60} ${1000 - r01(i, 2) * 70} ${-250 + i * 60} 1060`).join(" ")} V1200 H-300Z`} fill={toi ? "#141E1A" : gio === "chieu" ? "#5A5A3A" : "#4A6A42"} />
      {/* sân xi măng */}
      <path d="M-300 1230 H1380 V2300 H-300Z" fill={toi ? "#3A3436" : gio === "chieu" ? "#B8A088" : "#C8C0B0"} />
      {vach(9).map((_, i) => <path key={i} d={`M${-300 + i * 220} 1230 L${-900 + i * 420} 2300`} stroke={toi ? "#2E2A2C" : "#A8A090"} strokeWidth={4} opacity={0.6} />)}
      {vach(6).map((_, i) => <path key={i} d={`M-300 ${1300 + i * i * 34} H1380`} stroke={toi ? "#2E2A2C" : "#A8A090"} strokeWidth={3} opacity={0.5} />)}
      <TuongDien toi={toi} sang={cua} dong={dong} />
      <CayNhan x={1040} y={1260} s={0.9} toi={toi} />
      {/* đống rơm, bao tải góc phải lò (rơm "đốt thay") */}
      <g transform="translate(980 1300)"><path d="M-110 0 Q-100 -110 0 -120 Q100 -110 110 0Z" fill={toi ? "#5A4A2A" : "#D8B85A"} stroke={L} strokeWidth={5} />{vach(10).map((_, i) => <path key={i} d={`M${-90 + i * 20} -4 Q${-84 + i * 18} -60 ${-70 + i * 14} -100`} stroke={toi ? "#4A3A1E" : "#B89838"} strokeWidth={3} fill="none" />)}</g>
      {!khongLo && <Lo x={loX} y={LO_Y} s={LO_S} sang={sang} mo={mo} khoi={khoi} kKhoi={kKhoi} dap={dap} />}
      {day && <DayCang x0={-60} x1={1140} y={1440} h={180} />}
      {toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0818" opacity={gio === "dem" ? 0.22 : 0.12} />}
    </g>
  );
};
/** người áo tang quỳ quay lưng hàng trước (bìa, cảnh 1): vài người nâng phong bì lên trán */
const HangQuy: React.FC<{ y: number; s: number; n?: number; x0?: number; buoc?: number }> = ({ y, s, n = 6, x0 = 60, buoc = 190 }) => (
  <g>{vach(n).map((_, i) => { const x = x0 + i * buoc + (i % 2) * 20, nang = i === 1 || i === 4; return <g key={i}><Roi who={KH[i % 8]} x={x} y={y + (i % 2) * 16} s={s} quy lung t={nang ? [x - 34 * s, y - 340 * s] : undefined} p={nang ? [x + 34 * s, y - 340 * s] : undefined} />{nang && <PhongBi x={x} y={y - 372 * s} s={0.42 * s} />}</g>; })}</g>
);

const LoBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Lo", variant);
  /* bìa, cảnh 1: đêm, cô đồng áo vàng cầm bó mồi đứng quay lưng trước cửa lò kín; sau lưng người áo tang quỳ */
  const CoTruocLo = ({ bia }: { bia?: boolean }) => (
    <g>
      <g transform={bia ? "translate(-60 -330) scale(1.08)" : "translate(-110 -160) scale(1.12)"}><San gio="dem" sang={0.18} day={false} /></g>
      <Quang x={600} y={bia ? 760 : 900} r={700} k={0.55} c="#FF9A3A" />
      <Roi who="thiem" x={460} y={bia ? 1300 : 1560} s={bia ? 2.0 : 2.25} lung t={[330, bia ? 1120 : 1360]} p={[640, bia ? 860 : 1080]} gp={1} />
      <BoMoi x={640} y={bia ? 860 : 1080} s={1.3} r={8} />
      <Roi who="thiem" x={460} y={bia ? 1300 : 1560} s={bia ? 2.0 : 2.25} lung chiTay t={[330, bia ? 1120 : 1360]} p={[640, bia ? 860 : 1080]} gp={1} />
      {!bia && <HangQuy y={1960} s={1.5} x0={40} buoc={200} />}
      {bia && <HangQuy y={1640} s={1.2} x0={70} buoc={170} />}
      <Oi k={0.55} />
    </g>
  );
  return (
    <g>
      {has("bia") && <g><CoTruocLo bia /><DaiToi y={1080} h={900} k={0.5} /></g>}
      {has("mo") && <CoTruocLo />}
      {/* 2b · ban ngày: nhà mã, ô tô, két xếp trước lò kín; nhà đám đứng sau dây (quay lưng, khăn tang) */}
      {has("ngay") && <g><San gio="ngay" /><NhaMa x={360} y={1330} s={0.42} /><OTo x={560} y={1350} s={0.38} /><KetTien x={810} y={1350} s={0.42} />
        {vach(5).map((_, i) => <Roi key={i} who={KH[(i + 1) % 8]} x={110 + i * 220} y={1960 - (i % 2) * 30} s={1.9} lung t={i === 2 ? [110 + i * 220 - 50, 1960 - 560] : undefined} p={i === 2 ? [110 + i * 220 + 40, 1960 - 560] : undefined} />)}
        <Huong x={530} y={1390} s={1.2} /><Oi k={0.25} /></g>}
      {/* lời mời · chiều vắng, lò nguội, dây chùng, lá nhãn rơi */}
      {has("vang") && <g><San gio="chieu" />{vach(8).map((_, i) => { const t = ((f / 120 + i / 8) % 1); return <ellipse key={i} cx={200 + r01(i, 3) * 800 + Math.sin(f / 20 + i) * 40} cy={700 + t * 1200} rx={14} ry={7} fill="#8A7A3A" transform={`rotate(${f * 2 + i * 40} ${200 + r01(i, 3) * 800} ${700 + t * 1200})`} />; })}<Oi k={0.3} /></g>}
      {/* 9 · chiều 49 ngày: hai thợ áo nâu khiêng nhà lầu vào cửa lò mở; ô tô, két chờ; nhà đám sau dây */}
      {has("khieng") && <g><g transform="translate(-160 -200) scale(1.18)"><San gio="chieu" mo={0.9} day={false} loX={760} /></g>
        <OTo x={120} y={1470} s={0.42} /><KetTien x={330} y={1480} s={0.42} />
        <Roi who="tho1" x={420} y={1520} s={1.55} t={[380, 1200]} p={[520, 1180]} gt={-1} nhin={5} e="determined" mieng="neutral" />
        <NhaMa x={600} y={1380} s={0.4} />
        <Roi who="tho2" x={780} y={1520} s={1.5} flip t={[650, 1200]} p={[700, 1180]} nhin={-5} e="determined" mieng="neutral" />
        <DayCang x0={-60} x1={1140} y={1600} h={200} />
        <Huong x={262} y={1400} s={1.5} /><Roi who="luomTang" x={260} y={2080} s={1.9} lung />
        <Roi who="nhonTang" x={560} y={2100} s={1.8} lung /><Roi who="a3" x={840} y={2090} s={1.8} lung />
        <Oi k={0.35} /></g>}
      {/* 10 · chạng vạng, góc sân: thầy Nghiêm níu tay Lượm, nói khẽ; sau lưng lò đã mở cửa */}
      {has("keo") && <g><g transform="translate(-500 -560) scale(1.6)"><San gio="toi" mo={0.8} day /></g>
        <Roi who="luomTang" x={790} y={2060} s={3.1} flip e="neutral" mieng="neutral" nhin={-6} />
        <Roi who="nghiem" x={330} y={2080} s={3.3} e="neutral" mieng="neutral" o={noi} nhin={7} p={[640, 1500]} gp={1} t={[200, 1640]} />
        <Quang x={1000} y={900} r={600} k={0.35} c="#FF8A3A" /><Oi k={0.5} /></g>}
      {/* 11 · đêm, ống khói bốc khói đen kịt; Lượm, chị Nhỡn cầm hương đứng sau dây (quay lưng) */}
      {has("khoi") && <g><g transform="translate(-180 180) scale(1.1)"><San gio="dem" sang={1} khoi="den" kKhoi={1.15} /></g>
        <Huong x={380} y={1360} s={1.8} /><Roi who="luomTang" x={380} y={2140} s={2.3} lung />
        <Huong x={720} y={1410} s={1.7} /><Roi who="nhonTang" x={720} y={2160} s={2.15} lung />
        <Oi k={0.45} /></g>}
      {/* 11b · cận Lượm thở ra (nhắm mắt), lửa hắt lên mặt, khói đen sau lưng */}
      {has("tho") && <g><g transform="translate(-760 -700) scale(1.9)"><San gio="dem" sang={1} khoi="den" /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0610" opacity={0.35} />
        <Roi who="luomTang" x={540} y={2500} s={4.8} mat="nham" e="sad" mieng="neutral" t={[330, 1840]} p={[740, 1840]} /><Huong x={540} y={1800} s={2.4} />
        <Quang x={900} y={1500} r={700} k={0.4} c="#FF7A2A" /><Oi k={0.5} /></g>}
      {/* 19b · hồi ức: Tòng ném cái lốp xe vào cửa lò đang cháy, khói đen bùng */}
      {has("lop") && <g><g transform="translate(-260 -300) scale(1.25)"><San gio="dem" mo={1} khoi="den" kKhoi={1.3} day={false} /></g>
        <Roi who="tong" x={300} y={1880} s={2.4} e="neutral" mat="cuoi" mieng="happy" nhin={6} p={[600, 1090]} />
        <LopXe x={640 + len(f, 0, 30, 0, 120)} y={1110 + len(f, 0, 30, 0, 140)} s={1.1} r={f * 6} />
        <rect x={-300} y={-300} width={1680} height={2600} fill="#3A2210" opacity={0.18} /><Oi k={0.6} c="#1A0E06" /></g>}
      {/* 19c · hôm sau, đám ông Chiêm: Lượm và con trai ông Chiêm (áo sô) đứng sau dây nhìn về phía lò (sau ống kính), khói đen trôi trên đầu */}
      {has("chiem") && <g><San gio="chieu" khongLo day={false} /><Khoi x={900} y={200} h={600} s={1.4} k={1} gio={-1} /><Khoi x={300} y={-60} h={500} s={1.6} k={0.9} gio={1} />
        <Quang x={540} y={2200} r={900} k={0.4} c="#FF8A3A" />
        <Roi who="chiem" x={330} y={1900} s={2.6} e="cry" mat="khoc" mieng="sad" nhin={0} t={[270, 1420]} p={[390, 1420]} /><Huong x={330} y={1400} s={1.4} />
        <Roi who="luom" x={760} y={1920} s={2.5} e="sad" mat="xuong" mieng="neutral" nhin={-2} />
        <DayCang x0={-60} x1={1140} y={1500} h={600} /><Oi k={0.4} /></g>}
      {/* 23 · cô đồng cầm bó mồi đi ra sân sau, người trong điện đứng dậy dồn ra cửa; thầy Nghiêm cầm sổ chạy theo */}
      {has("coDi") && <g><g transform="translate(-40 -260) scale(1.15)"><San gio="dem" day={false} cua={1} dong={4} /></g>
        <Roi who="nghiem" x={170} y={1700} s={1.9} e="surprised" mat="to" mieng="neutral" nhin={6} t={[110, 1420]} p={[250, 1360]} />
        <g transform="translate(250 1360) rotate(-10)"><rect x={-40} y={-50} width={80} height={100} rx={4} fill="#3A5A8A" stroke={L} strokeWidth={4} /><path d="M-30 -30 H30 M-30 -10 H30 M-30 10 H20" stroke="#E8E4DA" strokeWidth={3} /></g>
        <Roi who="thiem" x={600} y={1880} s={2.5} e="sad" mat="xuong" mieng="neutral" nhin={4} t={[480, 1560]} p={[760, 1180]} gp={1} /><BoMoi x={760} y={1180} s={1.4} /><Roi who="thiem" x={600} y={1880} s={2.5} chiTay t={[480, 1560]} p={[760, 1180]} gp={1} />
        <Oi k={0.5} /></g>}
      {/* 23b · cô đồng đứng trước cửa lò, quay mặt ra, ánh mồi hắt lên mặt; mép lò sắt tiền cảnh trái */}
      {has("coDung") && <g><g transform="translate(-300 -380) scale(1.35)"><San gio="dem" day={false} khongLo cua={1} dong={5} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0818" opacity={0.3} />
        <Roi who="thiem" x={600} y={2280} s={4.0} e="sad" mat="xuong" mieng="neutral" o={noi} nhin={-3} t={[420, 1900]} p={[860, 1220]} gp={1} /><BoMoi x={860} y={1220} s={1.8} /><Roi who="thiem" x={600} y={2280} s={4.0} chiTay t={[420, 1900]} p={[860, 1220]} gp={1} />
        <g transform="translate(-360 2300) scale(1.4)"><Lo x={0} y={0} s={1} /></g>
        <Quang x={820} y={1100} r={500} k={0.35} c="#FFA040" /><Oi k={0.5} /></g>}
      {/* 23c · thầy Nghiêm cầm sổ, cười gượng, người áo tang sau lưng */}
      {has("thay") && <g><g transform="translate(-200 -300) scale(1.3)"><San gio="dem" day={false} sang={0.15} /></g>
        {vach(5).map((_, i) => <Roi key={i} who={KH[(i + 3) % 8]} x={120 + i * 210} y={1560} s={1.4} e="sad" mieng="neutral" nhin={i < 2 ? 4 : -4} />)}
        <Roi who="nghiem" x={540} y={2240} s={3.9} e="sad" mieng="happy" o={noi} nhin={-6} t={[360, 1720]} p={[700, 1700]} gt={-1} gp={1} />
        <g transform="translate(530 1720) rotate(6)"><rect x={-180} y={-120} width={360} height={240} rx={6} fill="#3A5A8A" stroke={L} strokeWidth={6} /><rect x={-170} y={-110} width={170} height={220} fill="#F2EEE2" /><rect x={0} y={-110} width={170} height={220} fill="#EEE8DA" />{vach(6).map((_, i) => <path key={i} d={`M-150 ${-80 + i * 32} H-20 M20 ${-80 + i * 32} H${150 - (i % 2) * 30}`} stroke="#3A3A3A" strokeWidth={4} />)}</g>
        <Roi who="nghiem" x={540} y={2240} s={3.9} chiTay t={[360, 1720]} p={[700, 1700]} gt={-1} gp={1} />
        <Quang x={300} y={1200} r={500} k={0.3} c="#FF9A3A" /><Oi k={0.5} /></g>}
      {/* 24 · cô quay về phía đám đông gọi tên; người áo tang lần lượt đứng dậy */}
      {has("goi") && <g><g transform="translate(-200 -300) scale(1.25)"><San gio="dem" day={false} sang={0.15} /></g>
        <Roi who="thiem" x={540} y={1500} s={1.7} lung t={[470, 1300]} p={[640, 1050]} gp={1} /><BoMoi x={640} y={1050} s={1.1} /><Roi who="thiem" x={540} y={1500} s={1.7} lung chiTay t={[470, 1300]} p={[640, 1050]} gp={1} />
        {vach(7).map((_, i) => { const dung = f > 14 + i * 14; const x = 30 + i * 170; return dung ? <Roi key={i} who={KH[i % 8]} x={x} y={2060 - (i % 2) * 20} s={2.0} lung /> : <Roi key={i} who={KH[i % 8]} x={x} y={2000 - (i % 2) * 20} s={2.0} quy lung />; })}
        <Oi k={0.5} /></g>}
      {/* 24b · cận Lượm giữa đám đông, mặt tái, nhìn cô đồng */}
      {has("luom") && <g><g transform="translate(-500 -700) scale(1.7)"><San gio="dem" day={false} cua={1} dong={4} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0818" opacity={0.35} />
        <Roi who="a2" x={130} y={2150} s={2.6} e="sad" mieng="neutral" nhin={5} /><Roi who="a6" x={950} y={2170} s={2.6} e="sad" mieng="neutral" nhin={-5} />
        <Roi who="luomTang" x={540} y={2420} s={4.4} e="surprised" mat="to" mieng="neutral" nhin={4} tham /><Oi k={0.55} /></g>}
      {/* 25 · cận mặt cô đồng, nghiêm, nhìn thẳng (về phía Lượm), ánh mồi */}
      {has("coMat") && <g><Nen c={["#0A0612", "#1A1020", "#2A1A1C"]} y={1920} /><Quang x={540} y={900} r={900} k={0.4} c="#FF9A40" />
        <g opacity={0.5}>{vach(6).map((_, i) => <Roi key={i} who={KH[(i + 4) % 8]} x={60 + i * 200} y={1200} s={1.0} lung />)}</g>
        <Roi who="thiem" x={540} y={2700} s={6.2} e="sad" mat="xuong" mieng="neutral" o={noi} nhin={0} t={[220, 2200]} p={[860, 2200]} />
        <Oi k={0.6} /></g>}
      {/* 26 · Lượm đứng dậy giữa chiếu người áo tang, tay cầm chìa khóa; chị Nhỡn quỳ bên ngẩng lên nhìn */}
      {has("dung") && <g><g transform="translate(-200 -300) scale(1.25)"><San gio="dem" day={false} sang={0.15} /></g>
        {vach(6).map((_, i) => i === 2 || i === 3 ? null : <Roi key={i} who={KH[(i + 5) % 8]} x={40 + i * 200} y={1700} s={1.5} quy e="sad" mieng="neutral" nhin={(i < 3 ? 5 : -5)} />)}
        <Roi who="luomTang" x={540} y={2060} s={3.0} e="sad" mat="xuong" mieng="neutral" nhin={0} p={[650, 1430]} />
        <g transform="translate(650 1420)"><rect x={-6} y={0} width={12} height={60} fill="#C8962E" stroke={L} strokeWidth={3} /><circle cx={0} cy={-6} r={16} fill="none" stroke="#9AA0A6" strokeWidth={6} /><rect x={-14} y={60} width={28} height={14} fill="#C8962E" stroke={L} strokeWidth={3} /></g>
        <Roi who="nhonTang" x={230} y={2180} s={2.6} quy e="surprised" mat="to" mieng="neutral" nhin={6} />
        <Oi k={0.5} /></g>}
      {/* 26b · hồi ức: nửa đêm, cửa sau lò mở, trong chỉ có rơm cháy; Lượm khuân nhà mã lên ba gác chở về kho */}
      {has("dem") && <g><Troi g="dem" y={1300} mx={900} my={240} /><path d="M-300 1230 H1380 V2300 H-300Z" fill="#2A2628" />
        <g transform="translate(260 1320) scale(1.1)"><Lo x={0} y={0} s={1} sau mo={1} /></g>
        <XeBaGac x={720} y={1600} s={0.95} flip><g transform="translate(150 -150)"><NhaMa x={0} y={0} s={0.3} /></g><g transform="translate(-60 -150)"><OTo x={0} y={0} s={0.3} flip /></g></XeBaGac>
        <Roi who="luomAo" x={470} y={1720} s={1.8} e="neutral" mieng="neutral" nhin={6} t={[540, 1360]} p={[620, 1340]} gt={-1} />
        <KetTien x={580} y={1420} s={0.28} />
        <rect x={-300} y={-300} width={1680} height={2600} fill="#14101E" opacity={0.28} /><rect x={-300} y={-300} width={1680} height={2600} fill="#3A2810" opacity={0.12} /><Oi k={0.65} /></g>}
      {/* 26c · cận Lượm nghẹn, mắt đỏ, tay nắm chìa khóa trước ngực */}
      {has("khoc") && <g><g transform="translate(-600 -800) scale(1.8)"><San gio="dem" day={false} cua={1} dong={5} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0818" opacity={0.4} />
        <Roi who="luomTang" x={540} y={2560} s={5.0} e="cry" mat="khoc" mieng="sad" nhin={0} t={[470, 1880]} p={[610, 1880]} tham />
        <Oi k={0.6} /></g>}
      {/* 26e · cận chị Nhỡn quỳ, ngẩng nhìn em, nghẹn */}
      {has("nhon") && <g><g transform="translate(-400 -560) scale(1.55)"><San gio="dem" day={false} sang={0.15} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0818" opacity={0.35} />
        <Roi who="luomTang" x={900} y={2300} s={3.6} lung />
        <Roi who="nhonTang" x={430} y={2350} s={4.6} quy e="cry" mat="khoc" mieng="sad" o={noi} nhin={6} dau={-6} />
        <Oi k={0.55} /></g>}
      {/* 26f · cô đồng quay về phía lò, chắp mồi vái một vái */}
      {has("vai") && <g><g transform="translate(-110 -160) scale(1.12)"><San gio="dem" day={false} sang={0.1} /></g><Quang x={620} y={1000} r={600} k={0.4} c="#FFB060" />
        <Roi who="thiem" x={560} y={1600} s={2.2} lung cui={6} t={[480, 700]} p={[640, 700]} /><BoMoi x={560} y={690} s={1.2} k={0.6} />
        <HangQuy y={1980} s={1.5} x0={40} buoc={200} /><Oi k={0.55} /></g>}
      {/* 28 · trước Tết, ban ngày: thợ đập lò bằng búa tạ, gạch vỡ; thầy Nghiêm đứng xa cạnh tường */}
      {has("dap") && <g><San gio="ngay" day={false} dap={Math.min(1, 0.4 + f / 200)} />
        <Roi who="tho1" x={330} y={1560} s={1.7} e="determined" mieng="neutral" nhin={6} p={[440, 1100 + Math.max(0, Math.sin(f / 6)) * 160]} />
        <g transform={`translate(420 ${1090 + Math.max(0, Math.sin(f / 6)) * 160}) rotate(${-40 + Math.max(0, Math.sin(f / 6)) * 70})`}><path d="M0 0 L120 -60" stroke="#6A4A2A" strokeWidth={14} /><rect x={110} y={-100} width={40} height={80} rx={6} fill="#3A3A3E" stroke={L} strokeWidth={4} transform="rotate(-26 130 -60)" /></g>
        <Roi who="nghiem" x={140} y={1400} s={1.25} e="sad" mat="xuong" mieng="neutral" nhin={4} />
        <Oi k={0.25} /></g>}
    </g>
  );
};

export const LO_BG: Record<string, BgTap> = {
  nhaMaLo: {
    label: "Sân sau điện thầy đồng ở Hà Nam (dựng): lò hóa vàng gạch xây kín, cửa sắt đen, ống khói; tường hậu điện vàng mái ngói đỏ bên trái, cây nhãn phải, dây căng ngang sân cho nhà đám đứng ngoài; người đều vẽ sẵn",
    variants: { bia: "bìa: cô đồng áo vàng cầm bó mồi đứng quay lưng trước cửa lò, người áo tang quỳ", mo: "cảnh mở: như bìa, gần hơn", ngay: "ban ngày, nhà mã, ô tô, két xếp trước lò, nhà đám sau dây",
      vang: "chiều vắng, lò nguội, lá rơi", khieng: "chiều, hai thợ khiêng nhà mã vào cửa lò mở", keo: "chạng vạng, thầy níu tay người con nói khẽ", khoi: "đêm, ống khói khói đen kịt, hai chị em cầm hương sau dây", tho: "cận người con nhắm mắt thở ra",
      lop: "hồi ức: ném lốp xe vào lò", chiem: "người con nhà đám khóc, khói đen trên đầu", coDi: "cô đồng cầm mồi đi ra sân, thầy chạy theo cầm sổ", coDung: "cô đồng đứng trước lò quay mặt ra", thay: "thầy cầm sổ cười gượng",
      goi: "cô quay lại gọi tên, người quỳ lần lượt đứng dậy", luom: "cận người con mặt tái", coMat: "cận mặt cô đồng", dung: "người con đứng lên cầm chìa khóa", dem: "hồi ức: nửa đêm cửa sau lò, chở mã lên ba gác", khoc: "cận người con khóc",
      nhon: "cận người chị quỳ ngẩng lên", vai: "cô đồng vái lò", dap: "ban ngày đập lò", noi: "người chính mở miệng theo giọng cảnh" },
    outdoor: true,
    render: (v) => <LoBg variant={v} />,
  },
};
export type { P2 };
