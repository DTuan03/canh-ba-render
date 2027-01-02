import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BongDen, CanTreo, CayChuoi, Chu, Chuong, Lon, Nen, Oi, Quang, r01, ToBua, Troi, useHas, XapTien, XeDap, XeTai, XoCam } from "./BuaChuongChung";
import { L, len, Roi, useNoi, vach } from "./BuaChuongNguoi";

/* NHÀ CHỊ NHẶN cuối xóm (dựng): nhà cấp bốn tường quét vôi xanh lơ đã bong, mái ngói đỏ cũ, hiên có chum, xe đạp, dây phơi quần áo trẻ con;
 * dãy chuồng MỚI XÂY gạch đỏ tươi, vữa xi măng còn trắng, mái tôn mới, hai cửa chuồng đều dán bùa; cổng sắt sơn xanh, cột gạch;
 * bao cám xếp ở hiên. Bảng màu: xanh lơ, đỏ gạch mới, xám trời; đêm lái lợn: đèn pha vàng lạnh, bạt xanh. */
const TROI_DONG = ["#98A6B0", "#C2CACC", "#E4E2D8"];

/** nhà cấp bốn: gốc = giữa chân tường, rộng ~900 */
const NhaCap4: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <rect x={-450} y={-420} width={900} height={420} fill={toi ? "#3A4A50" : "#A8D0D4"} stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <ellipse key={i} cx={-400 + r01(i, 2) * 800} cy={-380 + r01(i, 3) * 340} rx={30 + r01(i, 4) * 40} ry={18} fill={toi ? "#4A5A5E" : "#D8E0D4"} opacity={0.7} />)}
  <path d="M-520 -400 L-420 -600 H420 L520 -400Z" fill={toi ? "#4A2620" : "#A8442E"} stroke={L} strokeWidth={6} />{vach(18).map((_, i) => <path key={i} d={`M${-420 + i * 50} -596 L${-470 + i * 55} -404`} stroke={toi ? "#2E140E" : "#7A2A1C"} strokeWidth={4} />)}
  <rect x={-90} y={-330} width={180} height={330} fill={toi ? "#FFD27A" : "#5A3A22"} stroke={L} strokeWidth={6} />{toi && <Quang x={0} y={-150} r={300} k={0.6} c="#FFC870" />}
  {[-300, 300].map((c) => <g key={c}><rect x={c - 80} y={-320} width={160} height={140} fill={toi ? "#2A2A30" : "#3A4A5A"} stroke={L} strokeWidth={5} />{vach(5).map((_, k) => <path key={k} d={`M${c - 64 + k * 32} -320 V-180`} stroke={L} strokeWidth={4} />)}</g>)}
  {/* hiên: chum, bao cám, dây phơi */}
  <g transform="translate(-300 0)"><ellipse cx={0} cy={-6} rx={70} ry={14} fill="#000" opacity={0.2} /><path d="M-60 0 Q-80 -80 -40 -120 H40 Q80 -80 60 0Z" fill="#8A5A3A" stroke={L} strokeWidth={5} /></g>
  {vach(4).map((_, i) => <g key={i} transform={`translate(${180 + (i % 2) * 90} ${-Math.floor(i / 2) * 80})`}><path d="M-50 0 Q-58 -40 -46 -76 H46 Q58 -40 50 0Z" fill="#E8E0C8" stroke={L} strokeWidth={4} /><Chu x={0} y={-30} s={15} c="#2A5A8A" a="middle" b={800} w={80}>CÁM HEO</Chu></g>)}
  <path d="M-460 -460 Q0 -420 460 -470" stroke={L} strokeWidth={3} fill="none" />{[["#E87A8A", -300], ["#E8C23A", -200], ["#5A8AB8", -100], ["#8AC040", 60]].map(([c, xx], i) => <path key={i} d={`M${xx} -452 h50 v60 h-14 v-24 h-22 v24 h-14Z`} fill={c as string} stroke={L} strokeWidth={3} />)}
</g>;
/** chuồng mới xây (gạch đỏ tươi, vữa trắng) */
const ChuongMoi: React.FC<{ x: number; y: number; s?: number; toi?: boolean; lon?: "an" | "nam" | "khong" | "uot"; bua?: boolean }> = ({ x, y, s = 1, toi, lon = "an", bua = true }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <Chuong x={0} y={0} w={760} bua={bua ? "dan" : "none"} toi={toi}>
    {lon === "an" && <g><Lon x={-120} y={-120} s={0.6} kieu="an" i={1} /><Lon x={140} y={-126} s={0.58} kieu="an" flip i={2} /><Lon x={280} y={-118} s={0.5} kieu="dung" i={4} /></g>}
    {lon === "nam" && <g><Lon x={-140} y={-116} s={0.6} kieu="nam" tim /><Lon x={60} y={-150} s={0.56} kieu="nam" tim flip i={2} /><Lon x={200} y={-114} s={0.58} kieu="nam" tim i={3} /></g>}
    {lon === "uot" && <g>{vach(6).map((_, i) => <ellipse key={i} cx={-280 + i * 110} cy={-118 + (i % 2) * 6} rx={60} ry={10} fill="#5A6A7A" opacity={0.5} />)}</g>}
  </Chuong>
  {/* vữa trắng mới, gạch tươi */}
  {vach(10).map((_, i) => <path key={i} d={`M${-380 + i * 76} -4 v-12`} stroke="#F2F2EA" strokeWidth={6} />)}
  <g transform="translate(330 -170)">{bua && <ToBua x={0} y={0} s={0.55} />}</g>
</g>;
/** sân nhìn từ cổng vào: nhà cấp bốn giữa, chuồng mới bên phải, sân gạch */
const SanTrong: React.FC<{ toi?: boolean; lon?: "an" | "nam" | "khong" | "uot"; bua?: boolean }> = ({ toi, lon = "an", bua = true }) => <g strokeLinejoin="round">
  {toi ? <Troi g="dem" y={1100} mx={200} my={240} /> : <Nen c={TROI_DONG} y={1100} />}
  <CayChuoi x={60} y={1060} s={1.2} toi={toi} />
  <NhaCap4 x={380} y={1120} s={0.8} toi={toi} />
  <ChuongMoi x={960} y={1180} s={0.7} toi={toi} lon={lon} bua={bua} />
  <path d="M-300 1110 H1380 V2300 H-300Z" fill={toi ? "#2E2A28" : "#B86A50"} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1140 + i * i * 8} H1380`} stroke={toi ? "#24201E" : "#9A5640"} strokeWidth={4} />)}{vach(14).map((_, i) => <path key={i} d={`M${-200 + i * 110} 1110 L${-900 + i * 230} 2300`} stroke={toi ? "#24201E" : "#9A5640"} strokeWidth={3} />)}
  <XeDap x={140} y={1300} s={0.7} /><XoCam x={760} y={1280} s={0.8} />
</g>;
/** cổng sắt sơn xanh hai cột gạch (gốc = giữa chân cổng, rộng ~760) */
const Cong: React.FC<{ x: number; y: number; s?: number; mo?: boolean; toi?: boolean }> = ({ x, y, s = 1, mo = true, toi }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  {[-430, 430].map((c) => <g key={c}><rect x={c - 50} y={-640} width={100} height={640} fill={toi ? "#5A3A30" : "#B85A42"} stroke={L} strokeWidth={6} /><rect x={c - 64} y={-670} width={128} height={40} fill={toi ? "#6A6A64" : "#C8C4B8"} stroke={L} strokeWidth={5} /></g>)}
  {mo ? [-1, 1].map((k) => <g key={k} transform={`translate(${k * 380} 0) scale(${k} 1)`}><path d="M0 -520 L-120 -500 V-20 L0 0Z" fill={toi ? "#2A4A5A" : "#3A7A8A"} stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <path key={i} d={`M${-24 - i * 26} ${-516 + i * 4} V${-6 - i * 4}`} stroke={L} strokeWidth={4} />)}</g>)
    : <g><rect x={-380} y={-520} width={760} height={520} fill="none" stroke={L} strokeWidth={6} />{vach(16).map((_, i) => <path key={i} d={`M${-360 + i * 48} -516 V-4`} stroke={toi ? "#2A4A5A" : "#3A7A8A"} strokeWidth={10} />)}<path d="M-380 -260 H380" stroke={toi ? "#2A4A5A" : "#3A7A8A"} strokeWidth={14} /></g>}
</g>;
/** sân nhìn từ trong ra cổng (chuồng tiền cảnh trái, cổng giữa xa, ngõ) */
const NhinCong: React.FC<{ toi?: boolean }> = ({ toi }) => <g strokeLinejoin="round">
  {toi ? <Troi g="dem" y={1100} mx={860} my={220} /> : <Nen c={TROI_DONG} y={1100} />}
  <path d="M-300 980 H1380 V1110 H-300Z" fill={toi ? "#26262E" : "#9AA090"} />
  <Cong x={600} y={1110} s={0.62} toi={toi} />
  <path d="M-300 1100 H1380 V2300 H-300Z" fill={toi ? "#2A2624" : "#B06650"} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1130 + i * i * 8} H1380`} stroke={toi ? "#201C1A" : "#985440"} strokeWidth={4} />)}
</g>;

const NhanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nhan", variant);
  return (
    <g>
      {/* 9 · nhà cấp bốn cuối xóm, chuồng mới xây, hai đứa con ngồi bậc thềm */}
      {has("nha") && <g><SanTrong /><Roi who="con1" x={300} y={1170} s={0.55} ngoi e="neutral" mieng="neutral" /><Roi who="con2" x={420} y={1170} s={0.55} ngoi e="happy" mieng="neutral" /><Roi who="nhan" x={820} y={1420} s={1.1} e="neutral" mieng="neutral" flip p={[760, 1340]} /><XoCam x={760} y={1340} s={0.6} /><Oi k={0.25} /></g>}
      {/* 9b · chị Nhặn bê xô cám trước cửa chuồng dán bùa */}
      {has("cam") && <g><g transform="translate(-900 -900) scale(1.85)"><SanTrong /></g>
        <Roi who="nhan" x={480} y={2240} s={3.2} e="sad" mieng="neutral" nhin={4} t={[330, 1860]} p={[600, 1860]} />
        <XoCam x={470} y={1960} s={1.9} />
        <Roi who="nhan" x={480} y={2240} s={3.2} chiTay t={[330, 1860]} p={[600, 1860]} /><Oi k={0.3} /></g>}
      {/* 10 · từ trong sân: chuồng lợn tiền cảnh, lợn nằm chồng tai tím; xa ngoài cổng, Trực cầm cặp biên bản */}
      {has("om") && <g><NhinCong /><Roi who="trucKT" x={600} y={1110} s={0.8} e="sad" mieng="neutral" p={[660, 960]} />
        <g transform="translate(-60 1900) scale(1.4)"><Chuong x={200} y={0} w={760} bua="dan"><Lon x={-140} y={-116} s={0.6} kieu="nam" tim /><Lon x={50} y={-150} s={0.56} kieu="nam" tim flip i={2} /><Lon x={230} y={-114} s={0.58} kieu="nam" tim i={3} /></Chuong></g>
        <Oi k={0.35} /></g>}
      {/* 10b · chị Nhặn dang tay chặn cổng, run, rít qua kẽ răng */}
      {has("chan") && <g><g transform="translate(-250 -350) scale(1.4)"><SanTrong lon="nam" /></g><Cong x={540} y={2260} s={1.5} />
        <Roi who="nhan" x={540} y={2300} s={3.6} e="angry" mieng="neutral" o={noi} nhin={0} t={[130, 1640]} p={[950, 1640]} gt={-1} gp={1} dai={70} />
        <Oi k={0.35} /></g>}
      {/* 11 · trưa: thầy Lừng đứng trong sân, nhìn vào chuồng, lắc đầu, gõ ngón tay lên tờ bùa ở cửa chuồng */}
      {has("thay") && (() => { const lac = Math.sin(f / 9) * 5, go = Math.abs(Math.sin(f / 5)) * 14; return <g><g transform="translate(-1000 -560) scale(1.75)"><SanTrong lon="nam" /></g>
        <Roi who="nhan" x={930} y={2000} s={2.4} flip e="sad" mat="xuong" mieng="neutral" nhin={-4} />
        <Roi who="lung" x={680} y={2200} s={3.0} flip e="sad" mieng="neutral" o={noi} nhin={-6} ng={lac * 0.2} dau={lac} t={[450 + go, 1316]} gt={1} />
        <Oi k={0.3} /></g>; })()}
      {/* 12 · đêm đầu ngõ: xe tải bịt bạt tắt đèn; người béo đi ủng móc lợn lên cân treo, đếm tiền mặt cho chị Nhặn */}
      {has("xe") && <g><NhinCong toi /><XeTai x={480} y={1260} s={0.9} toi chu />
        <BongDen x={900} y={760} s={0.9} k={0.7} />
        <g transform="translate(820 1180)"><path d="M-80 -260 L0 -340 L80 -260" stroke={L} strokeWidth={8} fill="none" /><CanTreo x={0} y={-340} s={0.9} lac={Math.sin(f / 10) * 4} /><g transform="translate(0 -120)"><Lon x={0} y={0} s={0.4} kieu="nam" tim /></g></g>
        <Roi who="bong" x={700} y={1740} s={1.9} e="neutral" mieng="neutral" nhin={-6} p={[560, 1420]} t={[480, 1460]} />
        <XapTien x={520} y={1420} s={0.8} r={-10} />
        <Roi who="nhan" x={260} y={1760} s={1.9} flip e="sad" mieng="neutral" nhin={6} p={[420, 1440]} gp={1} />
        <Oi k={0.55} /></g>}
      {/* 13 · sáng, chuồng trống trơn, nền xi măng vừa dội nước còn loang; Trực ở cửa chuồng; chị Nhặn quay mặt đi */}
      {has("trong") && <g><g transform="translate(-1060 -620) scale(1.8)"><SanTrong lon="uot" bua /></g>
        <Roi who="truc" x={780} y={2160} s={2.8} flip e="sad" mieng="neutral" nhin={-6} t={[640, 1820]} />
        <Roi who="nhan" x={250} y={2200} s={3.0} e="angry" mieng="neutral" o={noi} nhin={-6} dau={-8} />
        <Oi k={0.3} /></g>}
      {/* 29 · chị Nhặn ngồi trước cái chuồng trống, tay cầm sổ vay ngân hàng; hai đứa con chơi bên cạnh */}
      {has("no") && <g><g transform="translate(-1000 -620) scale(1.75)"><SanTrong lon="khong" bua={false} /></g>
        <Roi who="nhan" x={480} y={1950} s={2.8} ngoi e="sad" mat="xuong" mieng="neutral" />
        <g transform="translate(480 1850)"><rect x={-110} y={-70} width={220} height={140} fill="#2E6A4A" stroke={L} strokeWidth={5} /><Chu x={0} y={-24} s={22} c="#F2E8C8" a="middle" b={800} w={190}>SỔ VAY VỐN</Chu><path d="M-80 20 H80 M-80 44 H40" stroke="#F2E8C8" strokeWidth={4} /></g>
        <Roi who="nhan" x={480} y={1950} s={2.8} ngoi chiTay />
        <Roi who="con1" x={900} y={2100} s={1.3} ngoi e="neutral" mieng="neutral" nhin={-4} /><Roi who="con2" x={1010} y={1980} s={1.2} e="neutral" mieng="neutral" flip />
        <Oi k={0.3} /></g>}
      {void len}
    </g>
  );
};

export const NHAN_BG: Record<string, BgTap> = {
  buaChuongNhan: {
    label: "Nhà cấp bốn cuối xóm của người đàn bà góa nuôi lợn (dựng): tường xanh lơ bong, mái ngói cũ, bao cám ở hiên, dây phơi đồ trẻ con; dãy chuồng mới xây gạch đỏ tươi dán bùa; cổng sắt xanh; người vẽ sẵn",
    variants: { nha: "nhà và chuồng mới, hai đứa trẻ ngồi thềm", cam: "người mẹ bê xô cám", om: "từ trong sân: lợn ốm nằm chồng, anh thú y ngoài cổng", chan: "người mẹ dang tay chặn cổng, nói", thay: "thầy gõ tay lên tờ bùa ở chuồng, nói",
      xe: "đêm: xe lái lợn, cân treo, đếm tiền", trong: "sáng: chuồng trống dội nước, người mẹ quay mặt, nói", no: "ngồi trước chuồng trống cầm sổ vay, hai con chơi", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <NhanBg variant={v} />,
  },
};
