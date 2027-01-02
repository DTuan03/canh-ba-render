import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanThoBa, ButDo, Coc, KhanTay, LungMay, Nen, Oi, Quang, r01, Tay, ThapTien, Thuyen, To, useHas, type Menh } from "./DoiTienChung";
import { DA_BA, DA_LANH, L, len, vach } from "./DoiTienNguoi";

/* ẢNH CẬN của tập Đổi tiền lẻ: mặt bàn đổi tiền nhìn từ trên (vải phủ, cọc tiền buộc chun), bao tiền nhàu dính tàn hương, khăn tay mười triệu,
 * tay gấp con thuyền tờ hai nghìn (mũi có nếp mui), con thuyền giữa cọc tiền, con thuyền cháy góc, chấm bút đỏ, lưng điện thoại ốp trong.
 * Tiền tự vẽ theo màu mệnh giá, không chân dung, không giống tờ thật. Tay áo: Lanh xanh đậm, bà Thìa mận, khách đủ màu. */
const AO_L = "#3E5E78", AO_B = "#6E3E4E";
/** mặt bàn vải phủ nhìn từ trên: c = màu vải, sang = ánh đèn */
const MatBan: React.FC<{ c?: string; toi?: boolean; k?: number }> = ({ c = "#C8B48A", toi, k = 0.5 }) => (
  <g><Nen c={toi ? ["#14100E", "#1E1814", "#2A201A"] : ["#8A7656", "#A88E66", "#B89C72"]} y={2000} /><rect x={-300} y={-300} width={1680} height={2600} fill={c} opacity={toi ? 0.25 : 0.55} />
    {vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 130} -300 Q${-260 + i * 130} 960 ${-300 + i * 130} 2300`} stroke="#000" strokeOpacity={0.06} strokeWidth={30} fill="none" />)}
    <Quang x={560} y={760} r={900} k={k} c={toi ? "#FFB24A" : "#FFF2D0"} /></g>
);
/** hàng cọc tiền rải quanh mép khung (đồ vật nền) */
const CocQuanh: React.FC<{ toi?: boolean }> = ({ toi }) => (
  <g opacity={toi ? 0.7 : 1}>{([[120, 260, "2", 20], [320, 180, "5", -8], [900, 240, "1", 14], [980, 520, "10", -20], [90, 600, "5", 30], [140, 1500, "2", -12], [960, 1460, "5", 18], [880, 1700, "1", -6]] as [number, number, Menh, number][]).map(([x, y, m, r], i) => <Coc key={i} x={x} y={y} m={m} s={0.95} r={r} n={5} />)}</g>
);

const Can: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), run = Math.sin(f * 1.6) * 3;
  return (
    <g>
      {/* 2b · mặt bàn: tay khách (trên) đưa xấp tờ năm trăm nghìn, tay Lanh (dưới) đưa lại cọc tiền lẻ buộc chun */}
      {has("doi") && <g><MatBan /><CocQuanh />{vach(5).map((_, i) => <To key={i} x={560 + i * 14} y={len(f, 0, 30, 520, 600) + i * 6} m="500" s={1.25} r={-14 + i * 4} />)}<Tay x={len(f, 0, 30, 640, 660)} y={len(f, 0, 30, 220, 300)} s={1.6} r={168} da="#D8A47E" ao="#8A4A3A" />
        {[0, 1].map((i) => <Coc key={i} x={430 + i * 160} y={len(f, 20, 60, 1500, 1260) - i * 30} m={i ? "5" : "2"} s={1.25} r={-8 + i * 10} n={5} />)}<Tay x={len(f, 20, 60, 480, 500)} y={len(f, 20, 60, 1760, 1540)} s={1.6} r={10} da={DA_LANH} ao={AO_L} /><Oi k={0.3} /></g>}
      {/* 2c · lòng bàn tay Lanh mở ra, con thuyền tờ hai nghìn cháy góc nằm giữa; sau lưng là ánh đỏ ban thờ mờ */}
      {has("tay") && <g><Nen c={["#1A0A08", "#3A1810", "#5A2414"]} y={2000} /><g opacity={0.45}><g transform="translate(-540 -500) scale(2)"><BanThoBa x={540} y={900} s={0.9} sang={0.9} /></g></g><rect x={-300} y={-300} width={1680} height={2600} fill="#1A0806" opacity={0.35} />
        <Tay x={560} y={1720} s={2.6} r={0} da={DA_LANH} ao={AO_L} ngua /><Thuyen x={560} y={1320} s={1.25} chay r={Math.sin(f / 20) * 2} /><Quang x={560} y={1200} r={300} k={0.35} c="#FFD27A" /><Oi k={0.5} /></g>}
      {/* 6b · miệng bao mở dưới đèn đường: tiền nhàu, quăn góc, có tờ dính tàn hương */}
      {has("nhau") && <g><MatBan toi c="#3A2A20" k={0.6} /><ellipse cx={540} cy={900} rx={520} ry={420} fill="#E8E6DE" stroke={L} strokeWidth={8} />{vach(5).map((_, i) => <path key={i} d={`M${100 + i * 200} 560 Q${120 + i * 200} 900 ${100 + i * 200} 1300`} stroke="#5A8AC8" strokeWidth={10} opacity={0.6} fill="none" />)}<ellipse cx={540} cy={900} rx={430} ry={330} fill="#2A2420" />
        {vach(18).map((_, i) => <To key={i} x={240 + r01(i, 3) * 600} y={700 + r01(i, 4) * 420} m={(["2", "5", "1", "10", "2", "5"] as Menh[])[i % 6]} s={1.0} r={r01(i, 5) * 120 - 60} nhau tan={i % 3 === 0} />)}
        {vach(10).map((_, i) => <circle key={i} cx={300 + r01(i, 8) * 480} cy={720 + r01(i, 9) * 380} r={4 + r01(i, 7) * 5} fill="#9A948E" opacity={0.85} />)}<Tay x={150} y={1500} s={1.5} r={40} da={DA_LANH} ao={AO_L} /><Oi k={0.5} /></g>}
      {/* 8b · khăn tay kẻ ô mở ra: mười triệu, tờ nào cũng vuốt phẳng; bàn tay già vuốt lại tờ trên cùng */}
      {has("khan") && <g><MatBan c="#C4B8A0" /><CocQuanh /><KhanTay x={540} y={860} s={2.2} mo /><Tay x={len(f, 0, 60, 760, 640)} y={1300} s={1.7} r={-20} da={DA_BA} ao={AO_B} gia /><Oi k={0.3} /></g>}
      {/* 8e · Lanh đếm tám cọc tiền lẻ đặt sang phía bà; tay run */}
      {has("dem") && <g><MatBan /><KhanTay x={260} y={420} s={1.3} mo it />{vach(Math.min(8, Math.floor(f / 10) + 1)).map((_, i) => <Coc key={i} x={340 + (i % 4) * 150} y={760 + Math.floor(i / 4) * 220} m={(["2", "5", "1", "10"] as Menh[])[i % 4]} s={0.95} r={(i % 3 - 1) * 6} n={5} />)}
        <Coc x={len(f % 10, 0, 9, 560, 600)} y={1360} m="5" s={1.0} r={-4 + run} n={5} /><Tay x={620 + run * 2} y={1720} s={1.8} r={-6 + run} da={DA_LANH} ao={AO_L} /><Oi k={0.3} /></g>}
      {/* 9c · tay bà gấp tờ hai nghìn thành con thuyền; mũi gấp thêm một nếp làm mui */}
      {has("gap") && <g><MatBan c="#8A6A4A" k={0.6} /><To x={540} y={900} m="2" s={2.6} o={len(f, 20, 40, 1, 0)} /><Thuyen x={540} y={1020} s={2.0} o={len(f, 20, 40, 0, 1)} />
        <Quang x={540 + 130 * 2} y={1020 - 70 * 2} r={130} k={len(f, 50, 70, 0, 0.6)} c="#FFF0B0" />
        <Tay x={len(f, 0, 40, 220, 300)} y={1500} s={1.7} r={30} da={DA_BA} ao={AO_B} gia /><Tay x={len(f, 0, 40, 880, 820)} y={1480} s={1.7} r={-30} da={DA_BA} ao={AO_B} gia flip /><Oi k={0.35} /></g>}
      {/* 10 · sáng hôm sau: chun tháo, giữa cọc tiền lẻ là con thuyền tờ hai nghìn, mũi có nếp mui; tay Lanh khựng lại */}
      {has("thuyen") && <g><MatBan /><CocQuanh />{vach(6).map((_, i) => <To key={i} x={500 + i * 6} y={980 + i * 4} m={i % 2 ? "2" : "5"} s={2.0} r={-6 + i * 2} />)}<Thuyen x={560} y={1020} s={1.5} /><Quang x={560} y={920} r={340} k={len(f, 10, 40, 0, 0.4)} c="#FFF6D0" />
        <path d="M300 1120 Q260 1180 320 1220" stroke="#C8462E" strokeWidth={8} fill="none" /><Tay x={860} y={1560} s={1.7} r={-30} da={DA_LANH} ao={AO_L} /><Oi k={0.35} /></g>}
      {/* 13 · bốn giờ sáng: cọc đầu tiên tháo ra, con thuyền nằm trên cùng, cháy sém một góc, nếp mui vẫn nguyên */}
      {has("chay") && <g><MatBan toi c="#3A2A20" k={0.7} />{vach(5).map((_, i) => <To key={i} x={540 + i * 6} y={1000 + i * 5} m={i % 2 ? "2" : "1"} s={2.1} r={4 - i * 2} nhau />)}<Thuyen x={560} y={1040} s={1.6} chay /><Quang x={560} y={940} r={360} k={0.35} c="#FFD27A" /><path d="M260 1180 Q220 1250 280 1290" stroke="#C8462E" strokeWidth={8} fill="none" />
        <Tay x={170} y={1600} s={1.6} r={36} da={DA_LANH} ao={AO_L} /><Oi k={0.6} /></g>}
      {/* 18b · bút bi đỏ chấm một chấm nhỏ vào góc tờ tiền; xấp tờ đã chấm bên cạnh */}
      {has("cham") && (() => { const n = Math.floor(f / 18); return <g><MatBan /><CocQuanh />{vach(Math.min(6, n)).map((_, i) => <To key={i} x={280 + i * 8} y={620 + i * 10} m={i % 2 ? "5" : "2"} s={1.4} r={-8 + i * 2} cham />)}<To x={620} y={1080} m={n % 2 ? "2" : "5"} s={2.2} r={4} cham={f % 18 > 9} />
        <ButDo x={620 + 80 * 2.2} y={1080 - 28 * 2.2 - (f % 18 < 9 ? 20 : 0)} s={1.5} r={28} /><Tay x={620 + 80 * 2.2 + 150} y={1080 + 300} s={1.5} r={-26} da={DA_LANH} ao={AO_L} /><Oi k={0.3} /></g>; })()}
      {/* 18c · con thuyền cháy góc ép phẳng sau ốp điện thoại trong suốt */}
      {has("op") && <g><Nen c={["#1A1620", "#26202C", "#2E2832"]} y={2000} /><path d="M-300 1200 Q540 1100 1380 1200 V2300 H-300Z" fill="#E8E0D0" opacity={0.18} /><LungMay x={540} y={980} s={1.55} r={-4} thuyen /><Tay x={300} y={1700} s={1.6} r={20} da={DA_LANH} ao="#8A5A6A" /><Oi k={0.45} /></g>}
      {/* 19 · sáng lễ: tháo ốp ra, sau ốp trống trơn */}
      {has("opTrong") && <g><Nen c={["#2A2A30", "#34343A", "#3E3E44"]} y={2000} /><LungMay x={540} y={980} s={1.55} r={-4} mo={len(f, 10, 40, 0, 1)} /><Tay x={300} y={1700} s={1.6} r={20} da={DA_LANH} ao={AO_L} /><Quang x={540} y={900} r={400} k={0.2} c="#F2F6FF" /><Oi k={0.45} /></g>}
      {/* 21b · nhiều bàn tay rút tiền ở thân tháp ra: tờ nào góc cũng một chấm đỏ */}
      {has("chamNhieu") && <g><Nen c={["#3A1A12", "#5A2A1A", "#6A3420"]} y={2000} /><ThapTien x={540} y={1900} s={2.3} tang={6} cham />
        {([[220, 900, 140, "#8A4A3A", "5"], [860, 820, -150, "#3E6A5A", "2"], [600, 560, 180, "#5A6A8A", "1"]] as [number, number, number, string, Menh][]).map(([x, y, r, ao, m], i) => <g key={i}><To x={x + (r > 0 ? 60 : -60)} y={y - len(f, i * 12, i * 12 + 30, 0, 80)} m={m} s={1.0} r={r > 160 ? 0 : -10} cham /><Tay x={x + (r > 0 ? -60 : 60) * 0} y={y + 220 - len(f, i * 12, i * 12 + 30, 0, 80)} s={1.2} r={r > 160 ? 180 : r > 0 ? 20 : -20} da="#D8A47E" ao={ao} /></g>)}<Oi k={0.4} /></g>}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  doiTienCan: {
    label: "Ảnh cận tập Đổi tiền lẻ: mặt bàn đổi tiền, bao tiền nhàu dính tàn hương, khăn tay mười triệu, tay gấp con thuyền tờ hai nghìn, con thuyền giữa cọc tiền (thường, cháy góc), bút đỏ chấm góc tờ, lưng điện thoại ốp trong",
    variants: { doi: "tay khách đưa tờ chẵn, tay cô gái đưa cọc lẻ", tay: "lòng bàn tay có con thuyền cháy góc, ánh ban thờ", nhau: "miệng bao: tiền nhàu dính tàn hương", khan: "khăn tay mở, mười triệu vuốt phẳng, tay già", dem: "tay run đếm tám cọc tiền",
      gap: "tay già gấp tờ hai nghìn thành con thuyền", thuyen: "con thuyền nằm giữa cọc tiền", chay: "con thuyền cháy sém góc trên cọc tiền, đêm", cham: "bút đỏ chấm góc tờ tiền", op: "con thuyền ép sau ốp điện thoại", opTrong: "tháo ốp, trống trơn", chamNhieu: "nhiều tay rút tiền chấm đỏ ở thân tháp" },
    render: (v) => <Can variant={v} />,
  },
};
