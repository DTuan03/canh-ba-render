import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, DaiToi, DemNguoc, DienThoai, DonNghi, GaoMuoi, MamCung, NuiCB, Oi, PhongBi, Quang, SoHang, ThungBanh, Troi, useHas, XeKhach, XeTruoc } from "./XungTuoiChung";
import { L, len, Roi, useNoi, vach } from "./XungTuoiNguoi";

/* BÃI XE NHÀ XE ÔNG SĨ (dựng) ở thị trấn Quảng Hòa, Cao Bằng: sân xi măng bụi, tường rào gạch quét vôi vàng, cổng sắt xếp, núi đá vôi xa,
 * dãy kiốt bán vé tôn xanh "NHÀ XE · VÉ · HÀNG GỬI", xe giường nằm trắng ngà sọc cam. Bãi xe huyện năm sau: nhỏ, xe cũ sọc xanh. */
type Gio = "ngay" | "chieu" | "som" | "dem" | "toi";
/** nền bãi: trời, núi, tường rào, kiốt, sân. cong: cổng sắt ở giữa (mo / dong) */
const Bai: React.FC<{ g?: Gio; cong?: "mo" | "dong" | "none"; kiot?: boolean; nen?: number }> = ({ g = "ngay", cong = "none", kiot = true, nen = 1080 }) => {
  const toi = g === "dem" || g === "toi";
  return <g strokeLinejoin="round">
    <Troi g={g} y={nen} mx={g === "chieu" ? 900 : 760} my={g === "chieu" ? 520 : 240} />
    <NuiCB y={nen - 120} toi={toi} />
    {/* tường rào */}
    <rect x={-300} y={nen - 230} width={1680} height={240} fill={toi ? "#3A3428" : "#E2CC8A"} stroke={L} strokeWidth={5} />{vach(12).map((_, i) => <rect key={i} x={-300 + i * 150} y={nen - 250} width={40} height={260} fill={toi ? "#2E2A22" : "#CDB676"} stroke={L} strokeWidth={4} />)}
    {kiot && <g><rect x={700} y={nen - 420} width={520} height={420} fill={toi ? "#22343A" : "#4A8A9A"} stroke={L} strokeWidth={5} /><path d={`M680 ${nen - 420} H1240 L1220 ${nen - 470} H700Z`} fill={toi ? "#1E2A30" : "#3A7080"} stroke={L} strokeWidth={4} /><rect x={720} y={nen - 400} width={480} height={80} fill={toi ? "#3A2A1E" : "#F2E6C0"} stroke={L} strokeWidth={4} /><Chu x={960} y={nen - 346} s={40} c="#B8241E" b={900} a="middle" w={440}>NHÀ XE · VÉ · HÀNG GỬI</Chu><rect x={760} y={nen - 290} width={180} height={200} fill={toi ? "#FFD080" : "#2A3438"} stroke={L} strokeWidth={4} opacity={toi ? 0.7 : 1} /><rect x={980} y={nen - 300} width={200} height={300} fill="#5A6A70" stroke={L} strokeWidth={4} /></g>}
    {cong !== "none" && <g><rect x={200} y={nen - 330} width={40} height={340} fill="#5A5A60" stroke={L} strokeWidth={4} /><rect x={640} y={nen - 330} width={40} height={340} fill="#5A5A60" stroke={L} strokeWidth={4} />{cong === "dong" ? <g>{vach(14).map((_, i) => <path key={i} d={`M${250 + i * 28} ${nen - 300} V${nen}`} stroke="#3A3A40" strokeWidth={8} />)}<path d={`M240 ${nen - 290} H640 M240 ${nen - 40} H640`} stroke="#3A3A40" strokeWidth={10} /></g> : <g>{vach(5).map((_, i) => <path key={i} d={`M${600 + i * 10} ${nen - 300} V${nen}`} stroke="#3A3A40" strokeWidth={8} />)}</g>}</g>}
    {/* sân xi măng */}
    <rect x={-300} y={nen} width={1680} height={1300} fill={toi ? "#2A2A2E" : "#B8B2A6"} />{vach(9).map((_, i) => <path key={i} d={`M-300 ${nen + 30 + i * i * 14} H1380`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}{vach(14).map((_, i) => <ellipse key={i} cx={(i * 197) % 1280 - 100} cy={nen + 160 + ((i * 131) % 700)} rx={60} ry={10} fill="#6A6258" opacity={0.18} />)}
  </g>;
};
/** lọc màu hồi tưởng (ngả nâu, mờ viền) */
const NhoLai: React.FC = () => <g><rect x={-300} y={-300} width={1680} height={2600} fill="#8A6A3A" opacity={0.28} /><Oi k={0.6} c="#2A1A0A" /></g>;
/** cánh tay bó bột treo dây (anh Thản), vẽ đè trước ngực: gốc = điểm vẽ Roi */
const BoBot: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s}) translate(-100 -384)`} strokeLinejoin="round"><path d="M80 134 L140 214" stroke="#F4F4F0" strokeWidth={8} /><path d="M60 140 L66 214 L138 214" stroke={L} strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M60 140 L66 214 L138 214" stroke="#F4F2EC" strokeWidth={24} fill="none" strokeLinecap="round" /><circle cx={142} cy={214} r={10} fill="#CC9A70" stroke={L} strokeWidth={2.4} /></g>;
/** túi du lịch xách tay */
const TuiXach: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-30 -60 Q0 -100 30 -60" stroke={L} strokeWidth={8} fill="none" /><rect x={-80} y={-60} width={160} height={100} rx={20} fill="#4A5A3A" stroke={L} strokeWidth={4} /><path d="M-80 -20 H80" stroke="#2E3A24" strokeWidth={4} /></g>;
/** bơm tay đứng: gốc = đế */
const BomTay: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-50} y={-10} width={100} height={14} fill="#3A3A40" stroke={L} strokeWidth={3} /><rect x={-16} y={-260} width={32} height={250} fill="#D8302A" stroke={L} strokeWidth={4} /><path d={`M0 -260 V${-300 + k * 30}`} stroke="#9AA0A6" strokeWidth={8} /><path d={`M-50 ${-300 + k * 30} H50`} stroke="#2A2A2E" strokeWidth={14} strokeLinecap="round" /><path d="M16 -40 Q120 -20 150 -90" stroke="#1E1E22" strokeWidth={6} fill="none" /></g>;

const BaiBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Bai", variant);
  return (
    <g>
      {/* 2 · sáng mùng tám: đầu xe buộc vải đỏ, mâm cúng; thầy Ẩn bấm đốt tay bên trái, anh Hựu đứng cúi đầu bên phải */}
      {has("cung") && <g><Bai g="som" />
        <XeTruoc x={540} y={1360} s={0.95} vaiDo bua />
        <MamCung x={540} y={1430} s={0.8} />
        <Roi who="an" x={220} y={1640} s={1.7} e="neutral" mat="xuong" mieng="neutral" nhin={4} t={[170, 1220 + Math.sin(f / 6) * 5]} p={[300, 1420]} />
        <Roi who="huu" x={880} y={1660} s={1.75} e="sad" mat="xuong" mieng="sad" cui={8} dau={-4} nhin={-3} />
        <Oi k={0.3} /></g>}
      {/* 2b · anh Hựu đứng một mình cạnh thân xe, tay buông, người khác đi xa dần */}
      {has("dung") && <g><Bai g="som" cong="mo" />
        <XeKhach x={420} y={1360} s={0.7} vaiDo />
        <Roi who="k2" x={760} y={1250} s={0.8} lung /><Roi who="k4" x={860} y={1240} s={0.78} lung />
        <Roi who="huu" x={560} y={1700} s={2.1} e="sad" mat="xuong" mieng="sad" cui={10} />
        <Oi k={0.4} /></g>}
      {/* 5 · chiều 23 tháng Chạp: hai thanh niên khiêng thùng bánh quy vào khoang hàng mở, anh Hựu giơ tay chặn, Tuân cầm sổ bên phải */}
      {has("chat") && <g><Bai g="chieu" />
        <XeKhach x={380} y={1300} s={0.72} khoang="mo" />
        {vach(6).map((_, i) => <ThungBanh key={i} x={120 + (i % 3) * 90} y={1420 - Math.floor(i / 3) * 70} s={0.3} />)}
        <Roi who="k7" x={300} y={1560} s={1.4} e="neutral" mieng="neutral" t={[230, 1300]} p={[350, 1300]} nhin={4} /><ThungBanh x={290} y={1300} s={0.38} /><Roi who="k7" x={300} y={1560} s={1.4} chiTay t={[230, 1300]} p={[350, 1300]} />
        <Roi who="huu" x={620} y={1620} s={1.6} e="angry" mieng="angry" mat="mo" nhin={-4} t={[520, 1210]} p={[700, 1400]} />
        <Roi who="tuan" x={900} y={1660} s={1.65} e="angry" mieng="neutral" nhin={-4} t={[830, 1420]} p={[960, 1420]} /><SoHang x={895} y={1400} s={0.2} viet={0.6} />
        <Oi k={0.3} /></g>}
      {/* 5b · đuôi xe, chập tối: anh Hựu gọi điện, thùng bánh quy xếp lại dưới đất, Tuân xa */}
      {has("goi") && <g><Bai g="toi" kiot={false} />
        <XeKhach x={-200} y={1300} s={0.8} />
        {vach(9).map((_, i) => <ThungBanh key={i} x={380 + (i % 3) * 90} y={1460 - Math.floor(i / 3) * 70} s={0.3} />)}
        <Roi who="huu" x={800} y={1640} s={1.9} e="sad" mieng="sad" mat="xuong" nhin={-2} t={[730, 1160]} p={[880, 1440]} gt={-1} /><DienThoai x={735} y={1130} s={0.24} r={-10} man="goi" nut={false} />
        <Roi who="tuan" x={180} y={1460} s={0.95} e="neutral" mieng="neutral" nhin={4} />
        <Oi k={0.5} /></g>}
      {/* 6 · mùng tám: năm xe xếp hàng đầu buộc vải đỏ, mâm lễ trước, thầy Ẩn rắc gạo muối vào bánh xe; thẻ đếm ngược */}
      {has("hang") && <g><Bai g="som" />
        {[[140, 1180, 0.42], [380, 1200, 0.46], [640, 1220, 0.5], [920, 1240, 0.54]].map(([x, y, s], i) => <XeTruoc key={i} x={x} y={y} s={s} vaiDo so={["11B-118.06", "11B-027.39", "11B-204.51", "11B-331.82"][i]} />)}
        <MamCung x={640} y={1460} s={0.95} khoa={5} />
        <Roi who="an" x={260} y={1700} s={1.75} e="neutral" mat="xuong" mieng="neutral" nhin={4} t={[190, 1440]} p={[380, 1350]} /><GaoMuoi x={390} y={1340} s={1.1} />
        <Roi who="si" x={940} y={1720} s={1.7} e="neutral" mieng="neutral" nhin={-4} />
        <DemNguoc ngay="MÙNG 8 THÁNG GIÊNG" con="CÒN 7 NGÀY" />
        <Oi k={0.3} /></g>}
      {/* 7 · hồi tưởng: bác Đoài tóc bạc xách túi đi ra cổng bãi (quay lưng) */}
      {has("doai") && <g><Bai g="chieu" cong="mo" kiot={false} />
        <XeKhach x={1200} y={1300} s={0.7} flip />
        <Roi who="doai" x={440} y={1500} s={1.6} lung t={[360, 1330]} /><TuiXach x={356} y={1400} s={0.8} /><Roi who="doai" x={440} y={1500} s={1.6} lung chiTay t={[360, 1330]} khongP />
        <NhoLai /></g>}
      {/* 7b · hồi tưởng: anh Thản tay bó bột đứng nhìn theo xe chạy ra cổng */}
      {has("than") && <g><Bai g="ngay" cong="mo" />
        <XeKhach x={300} y={1200} s={0.5} flip />
        <Roi who="than" x={760} y={1680} s={1.9} e="sad" mieng="sad" nhin={-5} khongT /><BoBot x={760} y={1680} s={1.9} />
        <NhoLai /></g>}
      {/* 7c · hồi tưởng: năm ngoái anh Hựu đứng ở cửa xe trao cuốn sổ hàng cho Tuân */}
      {has("len") && <g><Bai g="ngay" />
        <XeKhach x={900} y={1500} s={1.05} cua={1} />
        <Roi who="huu" x={300} y={1580} s={1.7} e="neutral" mieng="neutral" mat="mo" nhin={4} p={[430, 1260]} />
        <Roi who="tuan" x={600} y={1640} s={1.7} e="happy" mieng="happy" nhin={-4} t={[470, 1270]} /><SoHang x={450} y={1262} s={0.16} r={-10} />
        <NhoLai /></g>}
      {/* 8 · cận thầy Ẩn bấm đốt tay, thở dài, nhìn sang anh Hựu (nhỏ, bên phải), biển số đầu xe sau lưng */}
      {has("phan") && <g><Bai g="som" kiot={false} />
        <XeTruoc x={760} y={1500} s={1.25} vaiDo bua />
        <Roi who="huu" x={940} y={1640} s={1.3} e="sad" mieng="sad" mat="xuong" cui={6} nhin={-3} />
        <Roi who="an" x={380} y={2240} s={3.3} e="sad" mat="mo" mieng="neutral" o={has("noi") ? noi : 0} nhin={6} t={[180, 1640 + Math.sin(f / 6) * 6]} p={[560, 1900]} />
        <Oi k={0.35} /></g>}
      {/* 8b · cả bãi đứng im quanh mâm, tài phụ các xe, anh Hựu giữa */}
      {has("im") && <g><Bai g="som" />
        {[[160, 1200], [900, 1210]].map(([x, y], i) => <XeTruoc key={i} x={x} y={y} s={0.48} vaiDo />)}
        <MamCung x={540} y={1300} s={0.6} />
        {[[200, 1460, "k2"], [380, 1440, "k4"], [700, 1440, "k7"], [880, 1460, "k6"], [290, 1600, "doai"], [800, 1600, "k1"]].map(([x, y, w], i) => <Roi key={i} who={w as string} x={x as number} y={y as number} s={1.05} e="sad" mieng="neutral" mat="xuong" nhin={(x as number) < 540 ? 4 : -4} them={w === "doai" ? { hairColor: "#3A3436" } : {}} />)}
        <Roi who="huu" x={540} y={1560} s={1.25} e="sad" mat="xuong" mieng="sad" cui={8} />
        <Roi who="tuan" x={540} y={2140} s={2.0} lung />
        <Oi k={0.4} /></g>}
      {/* 9 · ông Sĩ áo da đặt tay lên vai anh Hựu, nói ngọt */}
      {has("si") && <g><Bai g="som" kiot={false} />
        <XeTruoc x={540} y={1400} s={1.0} vaiDo />
        <Roi who="huu" x={720} y={1780} s={2.2} e="sad" mieng="sad" mat="xuong" cui={8} nhin={-2} />
        <Roi who="si" x={330} y={1800} s={2.3} e="neutral" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={5} p={[650, 1260]} gp={1} />
        <Oi k={0.35} /></g>}
      {/* 9b · anh Hựu cúi viết đơn trên nắp ca pô (đầu xe), ông Sĩ đứng chờ */}
      {has("viet") && <g><Bai g="som" kiot={false} />
        <XeTruoc x={540} y={1700} s={1.6} vaiDo />
        <path d="M120 1560 H960 L1000 1640 H80Z" fill="#E8E0CC" stroke={L} strokeWidth={5} />
        <DonNghi x={560} y={1595} s={0.16} viet={len(f, 10, 150, 0.2, 1)} />
        <Roi who="huu" x={420} y={1960} s={2.0} e="sad" mat="xuong" mieng="sad" cui={14} dau={6} t={[430, 1600]} p={[580, 1600 + Math.sin(f / 4) * 4]} />
        <Roi who="si" x={900} y={1960} s={1.9} e="neutral" mieng="neutral" mat="xuong" nhin={-5} />
        <Oi k={0.35} /></g>}
      {/* 13 · sáng: Tuân quỳ bơm lốp sau, ngước nhìn đuôi xe trĩu, khoang hàng mở mà trống; thẻ đếm ngược */}
      {has("bom") && <g><Bai g="som" kiot={false} />
        <XeKhach x={160} y={1480} s={1.0} trieu={1.6} khoang="trong" />
        <Roi who="tuan" x={820} y={1760} s={1.8} quy e="surprised" mieng="neutral" mat="to" nhin={-5} dau={-8} t={[700, 1500]} p={[860, 1460 + Math.sin(f / 5) * 20]} /><BomTay x={880} y={1760} s={1.1} k={(Math.sin(f / 5) + 1) / 2} />
                <DemNguoc ngay="MÙNG 11 THÁNG GIÊNG" con="CÒN 4 NGÀY" />
        <Oi k={0.3} /></g>}
      {/* 13b · ông Sĩ dúi phong bì đỏ vào tay Tuân cạnh đuôi xe */}
      {has("dui") && <g><Bai g="som" />
        <XeKhach x={-160} y={1400} s={0.85} />
        <Roi who="si" x={360} y={1780} s={2.2} e="neutral" mieng="neutral" mat="mo" nhin={5} p={[560, 1430]} />
        <Roi who="tuan" x={780} y={1800} s={2.2} e="neutral" mieng="neutral" mat="xuong" nhin={-5} t={[580, 1450]} />
        <PhongBi x={572} y={1430} s={0.55} r={-12} do_ />
        <Oi k={0.3} /></g>}
      {/* 15e · anh Hựu tưởng mình ra chắn đầu xe trong đêm: đèn pha chói, người xung quanh quay đi (màu lạnh, mờ như tưởng tượng) */}
      {has("chan") && <g><Bai g="dem" kiot={false} />
        <XeTruoc x={540} y={1240} s={0.8} den={1} />
        <path d="M300 1060 L-300 2300 H1380 L780 1060Z" fill="#FFF6C8" opacity={0.12} />
        <Roi who="huu" x={540} y={1700} s={1.6} lung t={[420, 1420]} p={[660, 1420]} />
        {[[140, 1600, "k2"], [940, 1620, "k7"], [260, 1700, "k4"]].map(([x, y, w], i) => <Roi key={i} who={w as string} x={x as number} y={y as number} s={1.1} e="neutral" mieng="neutral" lung={i !== 1} nhin={-5} />)}
        <rect x={-300} y={-300} width={1680} height={2600} fill="#2A3A6A" opacity={0.25} /><Oi k={0.7} c="#060A1A" /></g>}
      {/* 24b · bãi xe đóng: cổng xích, tờ thông báo, sân trống */}
      {has("dong") && <g><Bai g="som" cong="dong" />
        <g transform="translate(440 960)"><rect x={-100} y={-70} width={200} height={140} fill="#F6F4EC" stroke={L} strokeWidth={4} /><Chu x={0} y={-24} s={22} c="#B8201C" b={900} a="middle" w={170}>THÔNG BÁO</Chu><Chu x={0} y={12} s={18} c="#1E1E22" b={700} a="middle" w={176}>TẠM DỪNG HOẠT ĐỘNG</Chu><path d="M-70 36 H70 M-70 54 H50" stroke="#6A6A6A" strokeWidth={3} /></g>
        <path d="M250 930 Q440 990 630 930" stroke="#7A7A80" strokeWidth={10} fill="none" strokeDasharray="14 6" /><rect x={420} y={960} width={40} height={50} rx={6} fill="#6A6A70" stroke={L} strokeWidth={3} />
        <rect x={-300} y={1300} width={1680} height={1000} fill="#B8B2A6" />{vach(8).map((_, i) => <path key={i} d={`M${100 + i * 120} ${1500 + (i % 3) * 120} q10 -40 20 0 q6 -30 14 0`} stroke="#6A8A4A" strokeWidth={4} fill="none" />)}
        <Oi k={0.4} /></g>}
      {/* 26b · bãi xe huyện năm sau: xe cũ, mâm nhỏ không thầy, ông chủ mới thắp hương quay sang hỏi anh Hựu, Tuân ở bậc xe kẹp sổ */}
      {has("huyen") && <g><Bai g="som" kiot={false} />
        <XeTruoc x={560} y={1380} s={0.95} cu so="11B-009.12" />
        <MamCung x={540} y={1460} s={0.85} nho khoa={1} />
        <Roi who="chu" x={300} y={1720} s={1.8} e="neutral" mieng="happy" mat="mo" nhin={6} dau={6} t={[240, 1420]} p={[400, 1380]} />
        <g transform="translate(400 1380)">{[-6, 0, 6].map((c, i) => <g key={c}><path d={`M${c} 0 L${c + 6} -90`} stroke="#B8282A" strokeWidth={4} /><circle cx={c + 6} cy={-92} r={4} fill="#FF6A3A" /><path d={`M${c + 6} -96 q${Math.sin(f / 12 + i) * 14} -40 0 -80`} stroke="#E8ECF0" strokeWidth={3} fill="none" opacity={0.4} /></g>)}</g>
        <Roi who="huu" x={820} y={1720} s={1.85} e="neutral" mieng="neutral" mat="mo" nhin={-5} />
        <Roi who="tuan" x={1000} y={1520} s={1.2} e="neutral" mieng="neutral" nhin={-5} t={[960, 1360]} /><SoHang x={960} y={1360} s={0.1} r={-60} />
        <Oi k={0.3} /></g>}
      {/* lời mời theo dõi · bãi xe chập tối vắng, xe đỗ, đèn kiốt */}
      {has("vang") && <g><Bai g="toi" /><XeKhach x={420} y={1380} s={0.72} /><Oi k={0.45} /></g>}
      {has("bia") && <DaiToi y={1000} h={900} k={0.5} />}
    </g>
  );
};

export const BAI_BG: Record<string, BgTap> = {
  xungTuoiBai: {
    label: "Bãi xe khách Quảng Hòa, Cao Bằng (dựng): sân xi măng, tường vôi vàng, kiốt vé, xe giường nằm trắng sọc cam, núi đá vôi (người đứng y≈1600–1800)",
    outdoor: true,
    variants: { cung: "cúng xe: mâm trước đầu xe, thầy bấm đốt tay, tài xế cúi đầu", dung: "tài xế đứng một mình cạnh xe", chat: "khiêng thùng bánh quy vào khoang, tài xế chặn", goi: "tài xế gọi điện sau đuôi xe", hang: "năm xe buộc vải đỏ, thầy rắc gạo muối, đếm ngược 7 ngày", doai: "hồi tưởng: phụ xe già xách túi ra cổng", than: "hồi tưởng: anh tài tay bó bột", len: "hồi tưởng: tài xế trao sổ hàng cho phụ xe", phan: "cận thầy phán", im: "cả bãi đứng im", si: "chủ xe đặt tay lên vai tài xế", viet: "viết đơn xin nghỉ trên đầu xe", bom: "phụ xe bơm lốp, đuôi xe trĩu", dui: "chủ dúi phong bì đỏ", chan: "tưởng tượng: chắn đầu xe trong đêm", dong: "bãi đóng cửa", huyen: "bãi xe huyện năm sau, cúng xe không thầy", vang: "bãi vắng chập tối (cảnh mời)", noi: "người chính mở miệng theo giọng" },
    render: (v) => <BaiBg variant={v} />,
  },
};
export { Quang };
