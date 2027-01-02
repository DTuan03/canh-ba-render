import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanInox, BatPho, BienQuan, Chu, CuaCuon, DaiToi, GheNhua, LangHoa, NoiNhom, Oi, Quang, r01, Troi, useHas, XeMay } from "./KhaiTruongChung";
import { CNH, L, Roi, vach } from "./KhaiTruongNguoi";

/* MẶT ĐƯỜNG TRƯỚC CỔNG KHU CÔNG NGHIỆP (Yên Phong, Bắc Ninh; quán, phố là dựng): dãy nhà ống ba, bốn tầng sơn màu, ban công phơi đồ, cột điện dây chằng chịt,
 * vỉa hè gạch block, xe máy dựng. QUÁN BÀ SẮN: gian mặt đường sơn vàng kem mới, biển đỏ "PHỞ BÀ SẮN", cửa cuốn. BÊN KIA ĐƯỜNG: quán "PHỞ NAM ĐỊNH" tường xanh ngọc,
 * bàn ghế tràn vỉa hè. CỔNG KHU CÔNG NGHIỆP: cổng sắt lớn, nhà xưởng mái tôn xanh, công nhân áo xanh nhạt. */
type Gio = "sang" | "ngay" | "dem" | "rang";
const TROI_G = { sang: "som", ngay: "ngay", dem: "dem", rang: "som" } as const;

/** một nhà ống: x = mép trái, w rộng, tang số tầng, y0 = mặt vỉa hè; mau tường; toi: đêm (cửa sổ sáng vàng ngẫu nhiên) */
const NhaOng: React.FC<{ x: number; w: number; tang: number; y0: number; mau: string; toi?: boolean; i?: number; tret?: boolean }> = ({ x, w, tang, y0, mau, toi, i = 0, tret = true }) => {
  const f = useCurrentFrame(), h = 250, top = y0 - h * tang - (tret ? 60 : 0);
  return <g strokeLinejoin="round">
    <rect x={x} y={top} width={w} height={y0 - top} fill={toi ? "#2A2A3A" : mau} stroke={L} strokeWidth={5} />
    <rect x={x - 8} y={top - 18} width={w + 16} height={22} fill={toi ? "#1E1E28" : "#E8E2D6"} stroke={L} strokeWidth={4} />
    {vach(tang - (tret ? 0 : 1)).map((_, k) => { const yy = top + 40 + k * h, sang = toi && r01(i * 7 + k, 3) > 0.45; return <g key={k}>
      <rect x={x + 30} y={yy} width={w - 60} height={150} fill={toi ? (sang ? "#F2C870" : "#1A1C26") : "#9AB8C8"} stroke={L} strokeWidth={4} />{sang && <Quang x={x + w / 2} y={yy + 75} r={180} k={0.5} c="#FFC060" />}
      <path d={`M${x + w / 2} ${yy} V${yy + 150}`} stroke={L} strokeWidth={3} />{!toi && <path d={`M${x + 40} ${yy + 10} L${x + 90} ${yy + 140}`} stroke="#FFF" strokeOpacity={0.35} strokeWidth={10} />}
      <rect x={x + 16} y={yy + 160} width={w - 32} height={14} fill={toi ? "#3A3A44" : "#D8D2C4"} stroke={L} strokeWidth={3} />{vach(Math.floor((w - 40) / 26)).map((_, q) => <path key={q} d={`M${x + 26 + q * 26} ${yy + 174} V${yy + 220}`} stroke={toi ? "#3A3A44" : "#5A5A60"} strokeWidth={4} />)}<path d={`M${x + 16} ${yy + 220} H${x + w - 16}`} stroke={toi ? "#3A3A44" : "#5A5A60"} strokeWidth={5} />
      {!toi && r01(i * 5 + k, 2) > 0.5 && vach(3).map((_, q) => <path key={`p${q}`} d={`M${x + 50 + q * 50} ${yy + 178} v${40 + q * 6} h30 v${-40 - q * 6}`} fill={["#E86A6A", "#6A9AD8", "#F2E2A0"][q]} stroke={L} strokeWidth={2} transform={`rotate(${Math.sin(f / 30 + q) * 2} ${x + 65 + q * 50} ${yy + 178})`} />)}
      {!toi && r01(i * 3 + k, 4) > 0.55 && <g transform={`translate(${x + w - 60} ${yy + 172})`}><path d="M-20 0 h40 l-6 30 h-28Z" fill="#B8643A" stroke={L} strokeWidth={2} /><circle cy={-14} r={22} fill="#4A8A3A" /></g>}
    </g>; })}
  </g>;
};
/** cột điện bê tông với chùm dây và hộp công tơ: gốc = chân */
const CotDien: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-16 0 L-10 -1100 H10 L16 0Z" fill={toi ? "#3A3A40" : "#B8B4AC"} stroke={L} strokeWidth={4} /><rect x={-60} y={-1040} width={120} height={16} fill="#6A6A6A" stroke={L} strokeWidth={3} /><rect x={14} y={-520} width={46} height={70} fill="#5A6A7A" stroke={L} strokeWidth={3} />{vach(6).map((_, i) => <path key={i} d={`M-700 ${-1000 + i * 16} Q0 ${-940 + i * 22} 700 ${-1010 + i * 14}`} stroke="#1E1E22" strokeWidth={3} fill="none" />)}<ellipse cx={-6} cy={-700} rx={40} ry={26} fill="none" stroke="#1E1E22" strokeWidth={5} /><ellipse cx={6} cy={-690} rx={30} ry={18} fill="none" stroke="#1E1E22" strokeWidth={4} /></g>;
/** mặt đường nhựa + vỉa hè gạch block: y0 = mép vỉa hè xa, y1 = mép vỉa hè gần đường */
const Duong: React.FC<{ y0: number; y1: number; toi?: boolean; vach_?: boolean }> = ({ y0, y1, toi, vach_ = true }) => <g><rect x={-300} y={y0} width={1680} height={y1 - y0} fill={toi ? "#4A4442" : "#C8B8A4"} stroke={L} strokeWidth={4} />{vach(18).map((_, i) => <path key={i} d={`M${-300 + i * 100} ${y0} l-20 ${y1 - y0}`} stroke={toi ? "#3A3432" : "#A8988A"} strokeWidth={3} />)}<rect x={-300} y={y1} width={1680} height={30} fill={toi ? "#5A5654" : "#E2DCD2"} stroke={L} strokeWidth={4} /><rect x={-300} y={y1 + 30} width={1680} height={2300 - y1} fill={toi ? "#2A2A30" : "#5E6268"} />{vach_ && vach(6).map((_, i) => <rect key={i} x={-260 + i * 300} y={y1 + 30 + (2300 - y1) * 0.25} width={170} height={20} fill={toi ? "#8A8A80" : "#F2F0E6"} opacity={0.8} />)}</g>;
/** tờ giấy đỏ dán cửa cuốn: "KHAI TRƯƠNG MÙNG 8 THÁNG MƯỜI" */
const GiayDan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(-1)`}><rect x={-130} y={-70} width={260} height={140} fill="#F6E8C0" stroke={L} strokeWidth={4} /><rect x={-120} y={-60} width={240} height={120} fill="none" stroke="#C8241E" strokeWidth={3} /><Chu x={0} y={-22} s={30} c="#C8241E" a="middle" b={900} w={210}>KHAI TRƯƠNG</Chu><Chu x={0} y={18} s={24} c="#2A2A2A" a="middle" b={800} w={200}>MÙNG 8</Chu><Chu x={0} y={50} s={24} c="#2A2A2A" a="middle" b={800} w={200}>THÁNG MƯỜI</Chu></g>;

/** QUÁN BÀ SẮN nhìn thẳng từ bên kia đường (mặt tiền giữa khung, hai nhà bên): mo = cửa cuốn mở; giay: tờ giấy dán */
const MatSan: React.FC<{ g: Gio; mo?: number; giay?: boolean; khach?: number; bep?: boolean }> = ({ g, mo = 0, giay, khach = 0, bep }) => {
  const toi = g === "dem", y0 = 1260;
  return <g strokeLinejoin="round">
    <Troi g={TROI_G[g]} y={900} mx={g === "rang" ? 900 : 860} my={g === "rang" ? 700 : 220} />
    {g === "rang" && <Quang x={900} y={700} r={800} k={0.6} c="#FFB890" />}
    <NhaOng x={-320} w={340} tang={3} y0={y0} mau="#D8C8E0" toi={toi} i={1} />
    <NhaOng x={760} w={360} tang={4} y0={y0} mau="#C8E0D0" toi={toi} i={2} />
    <NhaOng x={1110} w={300} tang={3} y0={y0} mau="#F0D2B0" toi={toi} i={3} />
    {/* quán bà Sắn: ba tầng vàng kem mới sơn */}
    <NhaOng x={20} w={740} tang={2} y0={y0} mau="#F4E2A8" toi={toi} i={4} tret={false} />
    <rect x={20} y={640} width={740} height={y0 - 640} fill={toi ? "#4A4030" : "#F6E6B0"} stroke={L} strokeWidth={5} />
    <BienQuan x={60} y={660} w={660} h={150} loai="san" toi={toi && mo < 0.5} />
    {toi && mo > 0.5 && <Quang x={390} y={735} r={500} k={0.5} c="#FF6A3A" />}
    <CuaCuon x={80} y={850} w={620} h={y0 - 850} mo={mo} mau={toi ? "#5A6068" : "#B8C0C6"} trong={toi ? "#F2D490" : "#E8DCC0"} />
    {mo > 0.5 && <g>{/* trong quán sáng: bàn inox, nồi */}<rect x={80} y={850} width={620} height={y0 - 850} fill={toi ? "#F6DC9A" : "#F2E6C8"} /><Quang x={390} y={950} r={500} k={toi ? 0.7 : 0.3} c="#FFE2A0" /><rect x={100} y={880} width={150} height={120} fill="#C8241E" opacity={0.15} />{bep && <NoiNhom x={180} y={1250} s={0.62} />}<BanInox x={440} y={1170} w={260} s={0.8} /><BanInox x={620} y={1210} w={200} s={0.7} /></g>}
    {giay && mo < 0.3 && <GiayDan x={390} y={1060} s={1.1} />}
    <Duong y0={y0} y1={1380} toi={toi} />
    {vach(khach).map((_, i) => <Roi key={i} who={CNH[i % 6]} x={180 + i * 150} y={1360 + (i % 2) * 20} s={0.85} quy lung={i % 2 === 0} e="neutral" mieng="neutral" nhin={2} />)}
    {khach > 0 && <g><GheNhua x={240} y={1390} s={0.9} /><GheNhua x={560} y={1400} s={0.9} /></g>}
    <CotDien x={860} y={1380} toi={toi} />
    <XeMay x={-80} y={1700} s={1.3} c="#2A5AA8" />
    {toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0A20" opacity={0.18} />}
  </g>;
};

/** BÊN KIA ĐƯỜNG: quán Phở Nam Định nhìn từ trước cửa quán bà Sắn (mép cửa cuốn nhà mình ở tiền cảnh trái).
 * khai: ngày khai trương (băng rôn, lẵng hoa đỏ, xác pháo) · dong: số người ngồi vỉa hè · toi: đêm tắt đèn */
const MatNd: React.FC<{ g: Gio; khai?: boolean; dong?: number; tat?: boolean; tienCanh?: boolean }> = ({ g, khai, dong = 8, tat, tienCanh = true }) => {
  const f = useCurrentFrame(), toi = g === "dem", y0 = 1180;
  return <g strokeLinejoin="round">
    <Troi g={TROI_G[g]} y={900} mx={200} my={260} />
    <NhaOng x={-340} w={420} tang={3} y0={y0} mau="#E8D0C0" toi={toi} i={5} />
    <NhaOng x={820} w={420} tang={3} y0={y0} mau="#D0D8E8" toi={toi} i={6} />
    <NhaOng x={80} w={740} tang={2} y0={y0} mau="#BFE4DA" toi={toi} i={7} tret={false} />
    <rect x={80} y={560} width={740} height={y0 - 560} fill={toi ? "#2A3A38" : "#9ED4C8"} stroke={L} strokeWidth={5} />
    <BienQuan x={120} y={580} w={660} h={140} loai="nd" toi={toi || tat} />
    {khai && <g><path d="M90 760 H810 V840 H90Z" fill="#D8202A" stroke={L} strokeWidth={4} /><Chu x={450} y={815} s={46} c="#F8D860" a="middle" b={900} w={680}>KHAI TRƯƠNG · PHỞ NAM ĐỊNH</Chu></g>}
    <rect x={130} y={khai ? 850 : 760} width={640} height={y0 - (khai ? 850 : 760)} fill={tat ? "#141618" : toi ? "#F2D490" : "#F4EEDC"} stroke={L} strokeWidth={5} />
    {!tat && <g><Quang x={450} y={950} r={420} k={0.3} c="#FFF0C0" /><rect x={160} y={900} width={200} height={140} fill="#E8D8B0" stroke={L} strokeWidth={3} /><NoiNhom x={250} y={1170} s={0.5} /><rect x={560} y={980} width={170} height={190} fill="#8A5A3A" stroke={L} strokeWidth={4} /></g>}
    {/* bàn ghế tràn vỉa hè */}
    <rect x={-300} y={y0} width={1680} height={150} fill={toi ? "#4A4442" : "#C8B8A4"} stroke={L} strokeWidth={4} />{vach(18).map((_, i) => <path key={i} d={`M${-300 + i * 100} ${y0} l-20 150`} stroke={toi ? "#3A3432" : "#A8988A"} strokeWidth={3} />)}
    {!tat && vach(dong).map((_, i) => { const x = 40 + (i % 6) * 170 + (i >= 6 ? 80 : 0), y = y0 + 60 + (i >= 6 ? 70 : 0); return <g key={i}><Roi who={CNH[i % 6]} x={x} y={y} s={0.82} quy lung={i % 3 === 1} e="happy" mieng="neutral" nhin={(i % 2 ? -1 : 1) * 3} />{i % 2 === 0 && <BanInox x={x + 70} y={y - 6} w={150} s={0.6} />}</g>; })}
    {khai && <g>{[0, 1, 2, 3].map((i) => <LangHoa key={i} x={i < 2 ? 40 + i * 110 : 700 + (i - 2) * 110} y={y0 + 40} s={0.62} />)}{vach(40).map((_, i) => <path key={i} d={`M${-200 + r01(i, 2) * 1400} ${y0 + 160 + r01(i, 3) * 200} l14 4`} stroke="#E8283A" strokeWidth={8} />)}</g>}
    <rect x={-300} y={y0 + 150} width={1680} height={24} fill={toi ? "#5A5654" : "#E2DCD2"} stroke={L} strokeWidth={4} />
    <rect x={-300} y={y0 + 174} width={1680} height={2300} fill={toi ? "#2A2A30" : "#5E6268"} />{vach(6).map((_, i) => <rect key={i} x={-260 + i * 300} y={y0 + 400} width={170} height={18} fill="#F2F0E6" opacity={0.7} />)}
    <XeMay x={600} y={y0 + 140} s={0.7} c="#1E1E22" /><XeMay x={980} y={y0 + 150} s={0.72} c="#C8282A" flip />
    {tienCanh && <g>{/* tiền cảnh trái: mép cửa cuốn kéo kín và cột nhà bà Sắn */}<rect x={-300} y={-300} width={380} height={2600} fill="#F4E2A8" stroke={L} strokeWidth={6} /><CuaCuon x={-300} y={500} w={340} h={1700} mau="#A8B0B8" /><rect x={40} y={-300} width={60} height={2600} fill="#E8D498" stroke={L} strokeWidth={6} /><rect x={-300} y={-300} width={400} height={2600} fill="#000" opacity={toi ? 0.5 : 0.18} /></g>}
    {toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0A20" opacity={0.16} />}
    {!toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#FFF6E0" opacity={0.05 + 0.02 * Math.sin(f / 40)} />}
  </g>;
};

/** CỔNG KHU CÔNG NGHIỆP sáng sớm: cổng sắt, nhà xưởng mái tôn xanh, công nhân áo xanh tràn ra; quán bà Sắn mới sơn ở mép phải */
const Cong: React.FC = () => {
  const f = useCurrentFrame();
  return <g strokeLinejoin="round">
    <Troi g="som" y={1000} mx={260} my={420} /><Quang x={260} y={420} r={700} k={0.55} c="#FFD8A0" />
    {[[-300, 700, 760], [380, 640, 640]].map(([x, y, w], i) => <g key={i}><path d={`M${x} ${y + 40} L${x + w / 2} ${y - 40} L${x + w} ${y + 40} V1000 H${x}Z`} fill="#D8DCE0" stroke={L} strokeWidth={5} /><path d={`M${x - 10} ${y + 44} L${x + w / 2} ${y - 44} L${x + w + 10} ${y + 44}`} stroke="#3A78B0" strokeWidth={22} fill="none" />{vach(Math.floor(w / 90)).map((_, k) => <rect key={k} x={x + 30 + k * 90} y={y + 120} width={60} height={40} fill="#5A7A9A" stroke={L} strokeWidth={3} />)}</g>)}
    <rect x={700} y={420} width={40} height={600} fill="#9A9A9A" stroke={L} strokeWidth={4} /><path d="M720 420 q20 -60 0 -120" stroke="#E8E8E8" strokeWidth={30} fill="none" opacity={0.5} />
    {/* cổng sắt hai cánh mở, trụ, mái che bảo vệ */}
    {[-60, 820].map((c) => <rect key={c} x={c} y={700} width={90} height={360} fill="#C8C4BC" stroke={L} strokeWidth={5} />)}
    <rect x={-60} y={660} width={970} height={60} fill="#3A78B0" stroke={L} strokeWidth={5} /><rect x={200} y={672} width={460} height={36} fill="#F2F0E8" />
    <g>{vach(12).map((_, i) => <path key={i} d={`M${30 + i * 16} 730 V1050`} stroke="#5A5A60" strokeWidth={5} />)}{vach(12).map((_, i) => <path key={i} d={`M${640 + i * 15} 730 V1050`} stroke="#5A5A60" strokeWidth={5} />)}</g>
    <rect x={-300} y={1050} width={1680} height={1300} fill="#6A6E74" /><rect x={-300} y={1050} width={1680} height={40} fill="#B8B0A4" />
    {/* dòng công nhân */}
    {vach(14).map((_, i) => { const t = ((f / 160 + r01(i, 2)) % 1), x = 260 + r01(i, 3) * 400 + (i % 2 ? -1 : 1) * t * 300, y = 1120 + t * 560; return <Roi key={i} who={CNH[i % 6]} x={x} y={y} s={0.7 + t * 0.9} e="neutral" mieng="neutral" nhin={i % 2 ? -3 : 3} lung={i % 4 === 0} />; })}
    {/* quán bà Sắn mép phải */}
    <rect x={900} y={520} width={520} height={760} fill="#F4E2A8" stroke={L} strokeWidth={6} /><g transform="translate(920 560)"><BienQuan x={0} y={0} w={440} h={110} loai="san" /></g>
    <rect x={930} y={700} width={420} height={580} fill="#F2E6C8" stroke={L} strokeWidth={5} /><BanInox x={1060} y={1180} w={200} s={0.7} /><NoiNhom x={1250} y={1270} s={0.5} />
    <XeMay x={-60} y={1780} s={1.2} c="#1E1E22" />
  </g>;
};

const DuongBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 2 · bìa phụ: ban ngày, quán bà Sắn cửa cuốn kín, giấy dán "KHAI TRƯƠNG MÙNG 8 THÁNG MƯỜI" */}
      {has("dong") && <g><MatSan g="ngay" giay /><Oi k={0.25} /></g>}
      {/* 2b · bên kia đường: Phở Nam Định đông nghịt công nhân */}
      {has("doi") && <g><MatNd g="ngay" dong={12} /><Oi k={0.25} /></g>}
      {/* 4 · sáu giờ sáng: cổng khu công nghiệp, công nhân đổ ra, quán mới sơn bên phải */}
      {has("cong") && <g><Cong /><Oi k={0.3} /></g>}
      {/* 10 · sáng mùng một tháng Tám: bên kia khai trương, băng rôn, lẵng hoa đỏ, xác pháo, công nhân ùa sang */}
      {has("khai") && <g><MatNd g="sang" khai dong={12} /><Oi k={0.25} /></g>}
      {/* 16 · Gừng (quay lưng) băng qua đường sang quán Phở Nam Định đông nghịt */}
      {has("qua") && <g><MatNd g="sang" dong={10} tienCanh={false} /><Roi who="gung" x={560 + Math.min(f, 120) * 0.6} y={1820 - Math.min(f, 120) * 1.2} s={2.2 - Math.min(f, 120) * 0.003} lung t={[470, 1500]} p={[650, 1500]} /><Oi k={0.3} /></g>}
      {/* 27 · gần nửa đêm: quán bà Sắn kéo cửa lên, đèn sáng, nồi bốc khói, công nhân ca đêm tạt vào */}
      {has("dem") && <g><MatSan g="dem" mo={1} khach={3} bep /><Roi who="san" x={180} y={1250} s={0.95} e="neutral" mieng="neutral" nhin={3} /><Oi k={0.4} /></g>}
      {/* lời mời theo dõi · tối, mặt đường vắng, quán bà Sắn cửa cuốn kín, giấy dán ngày khai trương */}
      {has("moi") && <g><MatSan g="dem" giay /><Oi k={0.4} /></g>}
      {/* 28 · bây giờ: ban ngày, quán bà Sắn mở, lác đác khách (nhìn sang bên kia là quán đông) */}
      {has("nay") && <g><MatSan g="ngay" mo={1} khach={2} bep /><Roi who="san" x={180} y={1250} s={0.95} e="neutral" mieng="neutral" nhin={3} /><Oi k={0.25} /></g>}
    </g>
  );
};

export const DUONG_BG: Record<string, BgTap> = {
  khaiTruongDuong: {
    label: "Mặt đường trước cổng khu công nghiệp (Yên Phong, Bắc Ninh, dựng): dãy nhà ống sơn màu, cột điện dây chằng chịt, xe máy; quán 'PHỞ BÀ SẮN' vàng kem biển đỏ cửa cuốn, bên kia đường quán 'PHỞ NAM ĐỊNH' xanh ngọc bàn ghế tràn vỉa hè; cổng khu công nghiệp công nhân áo xanh; người vẽ sẵn",
    outdoor: true,
    variants: { dong: "ban ngày, quán bà Sắn cửa cuốn kín, giấy dán ngày khai trương", doi: "bên kia đường, quán phở đông công nhân", cong: "sáng sớm cổng khu công nghiệp, quán mới sơn bên phải", khai: "bên kia khai trương: băng rôn, lẵng hoa đỏ, xác pháo",
      qua: "cô gái quay lưng băng qua đường sang quán đông", dem: "gần nửa đêm, quán bà Sắn mở cửa sáng đèn, khách ca đêm", nay: "ban ngày, quán bà Sắn mở, lác đác khách", moi: "tối, đường vắng, quán cửa cuốn kín" },
    render: (v) => <DuongBg variant={v} />,
  },
};
export { BatPho, DaiToi };
