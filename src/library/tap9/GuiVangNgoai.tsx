import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { Troi } from "./AoHoaChung";
import { XeMay } from "./MatTromChung";
import { Cau, Bui2 } from "./NoThanhChung";
import { Tre } from "./MoPhuChung";
import { L, len, Ng, Roi, vach } from "./GuiVangNguoi";
import { GO, GO_D, VANG, VoXanh } from "./GuiVangChung";

/* NGOÀI TRỜI tập "Bà tôi gửi vàng…" (xóm Đông, Gia Bình, dựng). Đất đứng y ≈ 1500–1700.
 * CỔNG ĐIỆN THẦY UẨN: nhà ngói hai mái cong, tường xanh rêu, cổng trụ đỏ, cờ ngũ sắc, cây đa nhỏ · ĐƯỜNG LÀNG: bê tông, lũy tre, cột điện, ao
 * CỔNG NHÀ CÔ HUYÊN: cổng sắt xanh lá · LÒ VÀNG ĐẦU LÀNG: nhà cấp bốn, cửa xếp sắt, biển tôn nhỏ · NHÀ HÀNG XÓM: hiên gạch, cửa gỗ
 * ĐỀN BÀ CHÚA KHO (Cổ Mễ, chỉ phác cổng tam quan và sân đông người; không vẽ cung cấm, không tượng). */
type Gio = "ngay" | "chieu" | "dem" | "sang";
const TROI: Record<Gio, string[]> = { ngay: ["#8EC4E8", "#CFE6F0", "#EEF2E4"], chieu: ["#E07A4A", "#F2A86A", "#F8D8A0"], dem: ["#0A0E24", "#1A2448", "#34406A"], sang: ["#B8C8D8", "#E8DCD0", "#F4EAD8"] };
const gioOf = (has: (k: string) => boolean, d: Gio = "ngay"): Gio => (["dem", "chieu", "sang", "ngay"] as Gio[]).find((k) => has(k)) ?? d;
const Z = (cx: number, cy: number, k: number, tx = 540, ty = 900) => `translate(${tx - cx * k} ${ty - cy * k}) scale(${k})`;
const toiOf = (g: Gio) => g === "dem";
const Mai: React.FC<{ x: number; y: number; w: number; c?: string; toi?: boolean }> = ({ x, y, w, c = "#8A3A2A", toi }) => <g strokeLinejoin="round"><path d={`M${x - 40} ${y} Q${x - 70} ${y - 40} ${x - 90} ${y - 60} L${x + 30} ${y - 200} H${x + w - 30} L${x + w + 90} ${y - 60} Q${x + w + 70} ${y - 40} ${x + w + 40} ${y}Z`} fill={toi ? "#3A2028" : c} stroke={L} strokeWidth={7} />{vach(Math.floor(w / 50)).map((_, i) => <path key={i} d={`M${x + 10 + i * 50} ${y - 6} L${x + 40 + i * 50} ${y - 190}`} stroke={toi ? "#2A1820" : "#6A2A1E"} strokeWidth={5} />)}</g>;
const Dat: React.FC<{ y: number; c: string; v?: string }> = ({ y, c, v = "#000" }) => <g><rect x={-300} y={y} width={1680} height={2400 - y} fill={c} /><path d={`M-300 ${y} H1380`} stroke={L} strokeWidth={7} />{vach(12).map((_, i) => <path key={i} d={`M${r01(i, 2) * 1080} ${y + 40 + r01(i, 3) * 500} h${30 + r01(i, 4) * 60}`} stroke={v} strokeOpacity={0.15} strokeWidth={5} />)}</g>;
const CotDien: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 900 }) => <g><rect x={x - 14} y={y - h} width={28} height={h} fill="#B8B8B0" stroke={L} strokeWidth={5} /><path d={`M${x - 60} ${y - h + 60} H${x + 60}`} stroke={L} strokeWidth={10} /><path d={`M${x - 600} ${y - h + 90} Q${x - 300} ${y - h + 160} ${x} ${y - h + 64} Q${x + 300} ${y - h + 150} ${x + 700} ${y - h + 100}`} stroke="#2A2A30" strokeWidth={3} fill="none" /></g>;

/** cổng điện thầy Uẩn: gốc khung; ban: biển BÁN ĐẤT trước cổng (cổng khóa) */
const CongDien: React.FC<{ g: Gio; ban?: boolean }> = ({ g, ban }) => {
  const f = useCurrentFrame(), toi = toiOf(g);
  return <g>
    <Troi c={TROI[g]} y={900} may={g === "ngay" ? "#FFFFFF" : undefined} sao={toi ? 30 : 0} />
    <Tre x={-40} y={1000} s={1.1} /><Tre x={1120} y={1000} s={1.0} seed={3} />
    {/* nhà điện: tường xanh rêu, mái cong */}<rect x={150} y={640} width={780} height={420} fill={toi ? "#1E3028" : "#4A6A56"} stroke={L} strokeWidth={8} /><Mai x={150} y={650} w={780} toi={toi} /><path d="M110 470 q-30 -40 -10 -70 M1010 470 q30 -40 10 -70" stroke={L} strokeWidth={14} fill="none" />
    {vach(3).map((_, i) => <g key={i}><R x={220 + i * 230} y={760} w={180} h={300} f={toi ? "#2A1210" : "#7A1A16"} k={6} />{!ban && i === 1 && <Quang x={540} y={900} r={200} k={0.6} c="#FFB050" />}</g>)}
    <rect x={-300} y={1060} width={1680} height={60} fill="#8A8478" stroke={L} strokeWidth={6} />
    {/* cổng trụ đỏ, cờ ngũ sắc */}{[90, 990].map((x) => <g key={x}><rect x={x - 40} y={820} width={80} height={460} fill="#A82A22" stroke={L} strokeWidth={7} /><path d={`M${x - 52} 820 H${x + 52} L${x + 40} 790 H${x - 40}Z`} fill="#7A1A14" stroke={L} strokeWidth={5} /><path d={`M${x} 790 V560`} stroke={L} strokeWidth={6} /><path d={`M${x} 570 q${x < 500 ? 70 : -70} ${10 + Math.sin(f / 9 + x) * 14} ${x < 500 ? 140 : -140} 0 v60 q${x < 500 ? -70 : 70} ${12 + Math.sin(f / 9 + x) * 12} ${x < 500 ? -140 : 140} 0Z`} fill="#E8B83A" stroke={L} strokeWidth={3} />{["#C21E24", "#2A6AAE", "#3E9A4A", "#F2F0E8"].map((c, i) => <path key={c} d={`M${x} ${582 + i * 12} h${x < 500 ? 130 : -130}`} stroke={c} strokeWidth={8} opacity={0.9} />)}</g>)}
    <Dat y={1280} c={toi ? "#3A3434" : "#B8A890"} />
    {ban && <g><path d="M380 1500 V1180 M700 1500 V1180" stroke={L} strokeWidth={16} /><path d="M380 1500 V1180 M700 1500 V1180" stroke="#6A6A74" strokeWidth={8} /><R x={300} y={1000} w={480} h={220} f="#F2F0E8" k={8} /><Chu x={540} y={1100} s={86} c="#C8202A" a="middle" b={900}>BÁN ĐẤT</Chu><Chu x={540} y={1180} s={44} c="#1A1A24" a="middle" b={800}>0912 xxx 368</Chu><path d="M200 1080 H880" stroke="#6A6A70" strokeWidth={8} strokeDasharray="20 14" opacity={0.7} /></g>}
  </g>;
};
/** đường làng: lũy tre hai bên, đường bê tông, ao, cột điện */
const DuongLang: React.FC<{ g: Gio }> = ({ g }) => { const toi = toiOf(g), f = useCurrentFrame(); return <g>
  <Troi c={TROI[g]} y={1000} may={g === "chieu" ? "#FFD8B0" : undefined} />{g === "chieu" && <g><Quang x={760} y={760} r={420} k={0.7} c="#FFC070" /><circle cx={760} cy={760} r={70} fill="#FFE0A0" /></g>}
  <Tre x={80} y={1060} s={1.4} /><Tre x={1000} y={1060} s={1.3} seed={4} /><Bui2 x={300} y={1060} s={0.8} /><Bui2 x={820} y={1070} s={0.7} />
  <Dat y={1060} c={toi ? "#2A3428" : "#6A8A4A"} /><path d="M480 1060 L600 1060 L1000 2000 L80 2000Z" fill={toi ? "#4A4A50" : "#BCB8B0"} stroke={L} strokeWidth={6} /><path d="M540 1070 V2000" stroke="#D8D4CC" strokeWidth={6} strokeDasharray="40 40" opacity={0.6} />
  <path d="M-200 1300 Q100 1240 260 1320 Q320 1420 -200 1460Z" fill={toi ? "#1A2A3A" : "#7AA8C0"} stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <path key={i} d={`M${-100 + i * 60} ${1340 + i * 20 + Math.sin(f / 10 + i) * 4} h50`} stroke="#E8F4FF" strokeWidth={3} opacity={0.5} />)}
  <CotDien x={860} y={1300} h={820} />
</g>; };
/** cổng sắt xanh nhà cô Huyên, tường rào, hoàng hôn */
const CongHuyen: React.FC<{ g: Gio }> = ({ g }) => { const toi = toiOf(g); return <g>
  <Troi c={TROI[g]} y={900} />
  <rect x={-300} y={700} width={1680} height={500} fill={toi ? "#5A5048" : "#D8C8A8"} /><rect x={100} y={480} width={880} height={240} fill={toi ? "#4A4040" : "#E8D8B8"} stroke={L} strokeWidth={6} /><path d="M60 480 H1020 L980 430 H100Z" fill="#8A3A2A" stroke={L} strokeWidth={6} />
  {[230, 850].map((x) => <rect key={x} x={x - 40} y={560} width={80} height={110} fill="#7AA0C0" stroke={L} strokeWidth={5} />)}
  {/* cổng sắt xanh lá hai cánh, trụ gạch */}{[120, 960].map((x) => <rect key={x} x={x - 50} y={760} width={100} height={460} fill="#B87A5A" stroke={L} strokeWidth={7} />)}<g>{[0, 1].map((i) => <g key={i}><R x={170 + i * 395} y={800} w={395} h={420} f="#2E7A5A" k={7} />{vach(8).map((_, j) => <path key={j} d={`M${200 + i * 395 + j * 46} 810 V1210`} stroke="#1E5A40" strokeWidth={8} />)}</g>)}</g>
  <Dat y={1220} c={toi ? "#3A3432" : "#A8A094"} />
</g>; };
/** lò vàng ông Kiêm nhìn từ đường: nhà cấp bốn, cửa xếp sắt mở hé, biển tôn nhỏ */
const LoVang: React.FC<{ g: Gio }> = ({ g }) => { const toi = toiOf(g), f = useCurrentFrame(); return <g>
  <Troi c={TROI[g]} y={900} may={g === "ngay" ? "#FFFFFF" : undefined} />
  <Cau x={980} y={1100} h={640} /><Tre x={-30} y={1080} s={1.1} />
  <rect x={120} y={560} width={760} height={560} fill={toi ? "#5A5048" : "#D8D0C0"} stroke={L} strokeWidth={8} /><path d="M80 560 H920 L880 470 H120Z" fill="#7A7A80" stroke={L} strokeWidth={7} />{vach(10).map((_, i) => <path key={i} d={`M${130 + i * 76} 470 V556`} stroke="#5A5A60" strokeWidth={4} />)}
  <R x={260} y={610} w={480} h={110} f="#2E4A7A" k={6} /><Chu x={500} y={660} s={38} c="#F2F0E8" a="middle" b={900}>NHẬN NẤU, ĐÁNH VÀNG BẠC</Chu><Chu x={500} y={706} s={30} c="#F2C84A" a="middle" b={800}>Kiêm</Chu>
  {/* cửa xếp mở hé, ánh lửa đèn khò */}<rect x={250} y={760} width={500} height={360} fill="#1A1210" stroke={L} strokeWidth={6} /><Quang x={430} y={960} r={260} k={0.6 + 0.1 * Math.sin(f / 3)} c="#FF9A3A" />{vach(9).map((_, i) => <path key={i} d={`M${560 + i * 22} 760 V1120`} stroke="#8A8A90" strokeWidth={8} />)}{vach(4).map((_, i) => <path key={i} d={`M${260 + i * 30} 760 V1120`} stroke="#8A8A90" strokeWidth={6} />)}
  <Dat y={1120} c={toi ? "#3A3432" : "#A89C88"} /><path d="M-300 1300 H1380 V1500 H-300Z" fill="#B8B4AC" stroke={L} strokeWidth={5} />
</g>; };
/** hiên nhà hàng xóm: cửa gỗ, đèn hiên vàng */
const NhaXom: React.FC = () => { const f = useCurrentFrame(); return <g>
  <Troi c={TROI.dem} y={800} sao={26} />
  <rect x={-300} y={420} width={1680} height={900} fill="#5A4A3E" /><path d="M-300 420 H1380 L1380 360 H-300Z" fill="#6A2A22" stroke={L} strokeWidth={7} />
  <R x={320} y={600} w={440} h={620} f={GO_D} k={8} />{[0, 1].map((i) => <R key={i} x={336 + i * 212} y={616} w={196} h={588} f={GO} k={5} />)}<Quang x={540} y={560} r={480} k={0.7} c="#FFC870" /><circle cx={540} cy={540} r={26} fill="#FFF0C0" stroke={L} strokeWidth={4} />
  <R x={820} y={640} w={160} h={200} f="#2A3A4A" k={6} /><rect x={834} y={654} width={132} height={172} fill="#E8C878" opacity={0.6 + 0.1 * Math.sin(f / 20)} />
  <rect x={-300} y={1220} width={1680} height={80} fill="#9A5A44" stroke={L} strokeWidth={6} /><Dat y={1300} c="#4A4440" />
</g>; };
/** đền Bà Chúa Kho ở Cổ Mễ, sáng tháng Giêng: cổng tam quan, sân đông người, hương khói (không vẽ cung cấm, không tượng) */
const DenCoMe: React.FC = () => { const f = useCurrentFrame(); return <g>
  <Troi c={TROI.sang} y={900} may="#FFFFFF" /><g opacity={0.5}><path d="M-200 900 Q200 620 520 760 Q800 600 1300 880Z" fill="#8AA088" /></g>
  {/* tam quan */}<g>{[[230, 0.8], [850, 0.8], [540, 1]].map(([x, k], i) => <g key={i} transform={`translate(${x} 1000) scale(${k})`}><rect x={-150} y={-340} width={300} height={340} fill="#C8B898" stroke={L} strokeWidth={7} /><R x={-90} y={-250} w={180} h={250} f="#3A1A14" k={6} /><Mai x={-150} y={-330} w={300} /></g>)}</g>
  {i_cho_ten()}
  <Dat y={1000} c="#C8B8A0" />{vach(10).map((_, i) => <path key={i} d={`M${-200 + i * 160} 2000 L${300 + i * 50} 1000`} stroke="#A89880" strokeWidth={4} />)}
  {/* lư hương đá giữa sân */}<g transform="translate(540 1220)"><path d="M-90 0 H90 L70 -110 H-70Z" fill="#8A8A84" stroke={L} strokeWidth={6} /><ellipse cy={-110} rx={80} ry={20} fill="#6A6A64" stroke={L} strokeWidth={5} /><g fill="none" stroke="#F4F0EA" strokeLinecap="round" opacity={0.5}>{[-30, 0, 30].map((d, i) => <path key={d} d={`M${d} -120 q${16 + Math.sin(f / 9 + i) * 12} -100 0 -200 t${Math.sin(f / 11 + i) * 20} -200`} strokeWidth={12} />)}</g></g>
  {/* đám đông người đi lễ (xa, nhỏ) */}{vach(16).map((_, i) => <Ng key={i} who={`k${(i % 11) + 1}`} x={60 + (i % 8) * 136 + (Math.floor(i / 8) ? 60 : 0)} y={1130 + Math.floor(i / 8) * 90} size={300 + Math.floor(i / 8) * 40} back={i % 3 !== 0} seed={i} p={i % 3 === 0 && i % 2 === 0 ? "bow" : "idle"} />)}
  {/* đèn lồng đỏ ngày Tết dọc mái */}{vach(5).map((_, i) => <g key={i}><path d={`M${150 + i * 200} 640 V690`} stroke={L} strokeWidth={4} /><ellipse cx={150 + i * 200} cy={720} rx={28} ry={34} fill="#D8282A" stroke={L} strokeWidth={4} /></g>)}
</g>; };
const i_cho_ten = () => <g><R x={420} y={560} w={240} h={70} f="#B8141C" k={5} /><Chu x={540} y={608} s={34} c={VANG} a="middle" b={900} w={210}>ĐỀN BÀ CHÚA KHO</Chu></g>;

const Ngoai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has);
  const tr = has("coMe") ? Z(540, 1150, 1.15) : has("doiNo") ? Z(540, 1050, 1.12) : undefined;
  return (
    <g>
      <g transform={tr}>
        {/* 7 · ngoài điện thầy Uẩn, ban ngày (hai năm trước) */}
        {has("dien") && <g><CongDien g={g} /><Ng who="cu" x={420} y={1560} size={520} back seed={3} /><Ng who="k3" x={640} y={1600} size={520} back seed={5} /></g>}
        {/* 29b · biển BÁN ĐẤT dựng trước cổng điện */}
        {has("banDat") && <CongDien g={g} ban />}
        {/* lời mời: đường làng chiều vắng */}
        {has("lang") && <DuongLang g={g} />}
        {/* 5 · người đòi nợ đến cổng nhà cô Huyên */}
        {has("doiNo") && <g><CongHuyen g={g} /><g transform="translate(870 1560) scale(0.85)"><XeMay x={0} y={0} mau="#1E1E26" flip /></g><Roi who="no1" x={620} y={1560} s={2.0} e="angry" mat="mo" mieng="angry" nhin={-6} t={[520, 1140]} p={[700, 1260]} /><Roi who="no2" x={830} y={1500} s={1.8} e="neutral" mat="mo" mieng="neutral" nhin={-6} /><Roi who="huyen" x={280} y={1600} s={2.1} e="sad" mat="mo" mieng="sad" nhin={6} dau={6} t={[330, 1250]} p={[350, 1246]} /></g>}
        {/* 10c · tôi chở bà ra lò vàng đầu làng: xe dừng, bà bước xuống, ôm gói nhẫn */}
        {has("xe") && <g><LoVang g={g} /><g transform="translate(620 1600) scale(0.9)"><XeMay x={0} y={0} mau="#7A2A2A" /></g><Roi who="toi" x={700} y={1580} s={2.1} e="neutral" mat="mo" mieng="neutral" nhin={-6} t={[680, 1240]} p={[820, 1280]} /><Roi who="nhuan" x={300} y={1600} s={1.9} e="neutral" mat="mo" mieng="neutral" nhin={6} t={[300, 1300]} p={[380, 1300]} /><path d="M290 1310 Q340 1260 400 1300 L390 1340 Q340 1360 296 1336Z" fill="#C8282E" stroke={L} strokeWidth={4} /></g>}
        {/* 20 · bố ôm vở đi bộ ra lò vàng */}
        {has("dauLang") && <g><LoVang g={g} /><Roi who="bo" x={760 - len(f, 0, 200, 0, 60)} y={1640} s={2.2} e="sad" mat="mo" mieng="neutral" nhin={-6} dau={-6} t={[700, 1290]} p={[820, 1290]} /><VoXanh x={760 - len(f, 0, 200, 0, 60)} y={1290} s={0.3} r={-4} /><Roi who="bo" x={760 - len(f, 0, 200, 0, 60)} y={1640} s={2.2} chiTay t={[700, 1290]} p={[820, 1290]} /></g>}
        {/* 21 · bố cầm vở đi từng nhà: đưa vở cho bà cụ hàng xóm xem */}
        {has("moi") && <g><NhaXom /><Roi who="k3" x={420} y={1560} s={1.9} e="surprised" mat="to" mieng="neutral" nhin={6} t={[460, 1260]} p={[560, 1250]} /><Roi who="k9" x={250} y={1540} s={2.0} e="sad" mat="mo" mieng="neutral" nhin={6} /><Roi who="bo" x={760} y={1600} s={2.2} e="sad" mat="mo" mieng="neutral" nhin={-6} t={[600, 1240]} p={[820, 1300]} /><g transform="translate(590 1240) rotate(-12)"><path d="M-90 -60 H90 V60 H-90Z" fill="#F6F0DE" stroke={L} strokeWidth={4} /><path d="M0 -60 V60" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <path key={i} d={`M-76 ${-40 + i * 18} h66 M12 ${-40 + i * 18} h64`} stroke="#4A3A8A" strokeWidth={3} opacity={0.6} />)}</g></g>}
        {/* 30 · ra Giêng, đền Bà Chúa Kho ở Cổ Mễ: thầy Uẩn già sọm quỳ góc sân, tay không */}
        {has("coMe") && <g><DenCoMe /><Roi who="uanGia" x={880} y={1560} s={1.9} quy e="sad" mat="nham" mieng="sad" cui={18} dau={-6} t={[840, 1420]} p={[920, 1420]} /></g>}
      </g>
      <Oi k={g === "dem" ? 0.5 : 0.25} c="#0A0A14" />
    </g>
  );
};

export const NGOAI_BG: Record<string, BgTap> = {
  guiVangNgoai: {
    label: "Ngoài trời xóm Đông (dựng): cổng điện thầy Uẩn, đường làng, cổng nhà cô Huyên, lò vàng ông Kiêm đầu làng, hiên nhà hàng xóm, đền Bà Chúa Kho ở Cổ Mễ (người vẽ sẵn, đất y≈1500–1700)",
    outdoor: true,
    variants: { ngay: "ban ngày", chieu: "chiều tà", dem: "đêm", sang: "sáng sớm", dien: "cổng điện thầy Uẩn có hai cụ đi vào", banDat: "biển BÁN ĐẤT trước cổng điện", lang: "đường làng vắng (cảnh lời mời)", doiNo: "người đòi nợ ở cổng nhà cô Huyên", xe: "tôi chở bà ra lò vàng đầu làng", dauLang: "bố ôm vở đi ra lò vàng", moi: "bố đưa vở cho hàng xóm xem", coMe: "đền Bà Chúa Kho Cổ Mễ, thầy quỳ góc sân" },
    render: (v) => <Ngoai variant={v} />,
  },
};
