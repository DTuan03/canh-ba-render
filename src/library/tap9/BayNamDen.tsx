import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BatHuong, BoMoi, BongGao, CayGao, Chieu, DaiToi, DiaLoc, GO, GO_S, Gay, HoaRung, HomGo, KhanGap, MamPhu, MetRau, Mo, Moc, MuaPhun, Nen1, NGOI, NonLa, Oan, Oi, Quang, REU, RoRau, SON, Song, Troi, TuiVai, useHas, XeMay } from "./BayNamChung";
import { DO, KhanPhu, L, len, Roi, useNoi, vach } from "./BayNamNguoi";

/* ĐỀN BÀ NHỠ (dựng) cuối xóm Bãi, ven sông: một gian nhỏ mái ngói rêu, tường vôi vàng ố, cửa gỗ giữa; cổng gạch hai trụ thấp có mái nhỏ; CÂY GẠO GIÀ bên phải cổng;
 * sân gạch đỏ, bờ cỏ xuống sông, bờ bên kia lũy tre. TRONG: ban thờ sơn son nhỏ (khám màn đỏ, tượng Mẫu áo đỏ không rõ mặt, ba dải đỏ-xanh-trắng), hòm gỗ cũ đựng khăn áo bên trái,
 * chiếu hoa giữa, cột gỗ hai bên, cửa phải ra sân. BẬC ĐỀN phía sông: ba bậc đá, nhìn ra sông và trăng.
 * Bảng màu: vôi vàng ố, ngói rêu, gỗ nâu, đỏ nến; ngoài trời nắng nhẹ xanh lá cây gạo; hồi tưởng phủ lớp nhạt (Mo). */
const VOI = "#D8C48A", VOI_T = "#8A7A52";

/** ban thờ nhỏ: gốc = giữa mép trước mặt ban, rộng ~760·s; dem: nến là nguồn sáng chính */
const BanTho: React.FC<{ x: number; y: number; s?: number; dem?: boolean }> = ({ x, y, s = 1, dem }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-380} y={-780} width={760} height={780} fill="#7A1E16" stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <path key={i} d={`M${-360 + i * 120} -760 V-20`} stroke="#5A1410" strokeWidth={5} />)}
    {/* khám: màn đỏ vén hai bên, tượng Mẫu áo đỏ, mũ vàng, mặt không rõ nét */}
    <g transform="translate(0 -300)"><path d="M-170 0 V-360 Q0 -430 170 -360 V0Z" fill={GO} stroke={L} strokeWidth={6} /><rect x={-130} y={-340} width={260} height={330} fill="#3A1410" stroke="#E8C24A" strokeWidth={5} />
      <path d="M-90 -40 Q-94 -170 -50 -200 Q0 -226 50 -200 Q94 -170 90 -40Z" fill="#C8302A" stroke={L} strokeWidth={3} /><path d="M-50 -200 Q0 -164 50 -200" stroke="#E8C24A" strokeWidth={4} fill="none" /><circle cx={0} cy={-240} r={30} fill="#E8C0A0" opacity={0.85} /><path d="M-36 -254 Q-30 -300 0 -304 Q30 -300 36 -254 Q0 -266 -36 -254Z" fill="#E8C24A" stroke={L} strokeWidth={2.4} /><path d="M-10 -304 L0 -330 L10 -304" fill="#E8C24A" stroke={L} strokeWidth={2} />
      {[["#C8302A", -130], ["#3E8A4E", 0], ["#F2EEE4", 130]].map(([c, k]) => <path key={k as number} d={`M${(k as number) - 24} -340 V-120 Q${k} -100 ${(k as number) + 24} -120 V-340Z`} fill={c as string} stroke={L} strokeWidth={2.4} opacity={0.92} />)}
      <path d="M-170 -340 Q-150 -200 -170 -60 L-130 -60 Q-110 -200 -130 -340Z M170 -340 Q150 -200 170 -60 L130 -60 Q110 -200 130 -340Z" fill="#B8241E" stroke={L} strokeWidth={3} />
    </g>
    <path d="M-420 -60 H420 L400 0 H-400Z" fill={SON} stroke={L} strokeWidth={6} /><rect x={-420} y={-110} width={840} height={50} fill="#C8A040" stroke={L} strokeWidth={5} />
    <BatHuong x={0} y={-110} s={0.9} />
    {[-300, 300].map((c) => <g key={c} transform={`translate(${c} -110)`}><path d="M-30 0 Q-36 -60 0 -62 Q36 -60 30 0Z" fill="#B8862E" stroke={L} strokeWidth={3} />{vach(5).map((_, k) => <g key={k} transform={`translate(${-20 + k * 10} ${-70 - (k % 2) * 16})`}>{vach(6).map((_, q) => <ellipse key={q} rx={4} ry={9} fill="#F2C840" transform={`rotate(${q * 60})`} />)}</g>)}</g>)}
    {[-160, 160].map((c) => <Nen1 key={c} x={c} y={-110} s={1} />)}
    {[-230, 230].map((c) => <g key={c} transform={`translate(${c} -110)`}><Oan x={-20} y={0} s={0.8} /><Oan x={18} y={-6} s={0.8} /></g>)}
    <Quang x={0} y={-420} r={620} k={dem ? 0.5 : 0.3} c="#FFB050" />
    {dem && <path d={`M-380 -780 H380 V-20 H-380Z`} fill="#000" opacity={0.08 + Math.sin(f / 9) * 0.02} />}
  </g>;
};
/** GIAN ĐỀN nhìn thẳng ban: tường vôi vàng ố, cột gỗ, hòm gỗ trái, chiếu giữa; dem: đêm nến · homMo: hòm mở (xếp khăn áo) · cuaPhai: cửa phải mở thấy sân */
const Gian: React.FC<{ dem?: boolean; homMo?: boolean; cuaPhai?: boolean; k?: number }> = ({ dem, homMo, cuaPhai, k = 1 }) => <g strokeLinejoin="round" opacity={k}>
  <rect x={-300} y={-300} width={1680} height={1700} fill={dem ? "#5A4830" : VOI} />
  {vach(8).map((_, i) => <path key={i} d={`M${-200 + i * 220} 120 q${20} 300 ${-10} 700`} stroke={dem ? "#4A3A24" : VOI_T} strokeWidth={6} fill="none" opacity={0.35} />)}
  <path d="M-300 -40 H1380" stroke={GO} strokeWidth={44} /><path d="M-300 -18 H1380" stroke="#3A1E12" strokeWidth={6} />
  {[-200, 1280].map((c) => <g key={c}><rect x={c - 34} y={-300} width={68} height={1500} fill={GO} stroke={L} strokeWidth={5} /><path d={`M${c - 20} -300 V1200`} stroke={GO_S} strokeWidth={8} /></g>)}
  {/* cửa sổ trái nhìn ra sông: lá chắn gỗ mở, ngoài là lũy tre */}
  <g><rect x={-80} y={300} width={200} height={300} fill={dem ? "#1A2240" : "#B8D0D8"} stroke={GO} strokeWidth={16} /><path d="M20 300 V600" stroke={GO} strokeWidth={10} /><path d={`M-70 480 Q10 460 110 470 V590 H-70Z`} fill={dem ? "#0E1428" : "#6E9EB8"} /></g>
  {cuaPhai && <g><rect x={1010} y={260} width={370} height={900} fill={dem ? "#2A2238" : "#E8D8B0"} stroke={L} strokeWidth={6} /><svg x={1010} y={260} width={370} height={560} viewBox="1010 260 370 560" overflow="hidden"><Troi g={dem ? "dem" : "ngay"} y={820} mx={1200} my={420} /></svg><rect x={1010} y={820} width={370} height={340} fill={dem ? "#3A2A26" : "#B8644A"} /><rect x={1010} y={260} width={370} height={900} fill="none" stroke={GO} strokeWidth={22} /></g>}
  <BanTho x={540} y={1150} s={0.82} dem={dem} />
  <path d="M-300 1150 H1380 V2300 H-300Z" fill={dem ? "#6A3A2A" : "#A85A3E"} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1180 + i * i * 10} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}{vach(9).map((_, i) => <path key={`d${i}`} d={`M${540 + (i - 4) * 120} 1150 L${540 + (i - 4) * 420} 2300`} stroke="#000" strokeOpacity={0.06} strokeWidth={4} />)}
  <HomGo x={60} y={1330} s={0.62} mo={homMo} />
  <Chieu q={[[220, 1190], [860, 1190], [1120, 1720], [-40, 1720]]} n={16} v="#B8302A" c="#D8C488" />
  <Quang x={540} y={900} r={900} k={dem ? 0.5 : 0.25} c="#FF9A3A" />
  {dem && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#1A0E14" opacity={0.42} /><Quang x={540} y={1000} r={700} k={0.35} c="#FF9A3A" /></g>}
</g>;
/** ĐỀN NHÌN TỪ ĐƯỜNG XÓM VÀO CỔNG: trời, sông và lũy tre, đền một gian, sân, cổng gạch, cây gạo tiền cảnh phải.
 *  g: giờ · mua: mùa cây gạo · hoaSan: hoa rụng đỏ sân · mo: giấc mơ · nen: đèn trong đền sáng · sGao: cỡ cây gạo · xGao: gốc cây */
const Ngoai: React.FC<{ g?: "ngay" | "chieu" | "som" | "dem" | "toi"; mua: "la" | "hoa" | "trui"; hoaSan?: boolean; mo?: boolean; nen?: boolean; sGao?: number; xGao?: number; yGao?: number; cuaMo?: boolean; mua_?: boolean }> = ({ g = "ngay", mua, hoaSan, mo, nen, sGao = 1.15, xGao = 940, yGao = 1480, cuaMo = true, mua_ }) => {
  const f = useCurrentFrame(), dem = g === "dem" || g === "toi", tuong = dem ? "#6A5838" : mua_ ? "#B8A878" : VOI, ngoi = dem ? "#3A2A28" : NGOI;
  return <g strokeLinejoin="round">
    <Troi g={g === "toi" ? "toi" : g} y={1000} mx={300} my={300} />
    <Song y0={880} y1={1040} g={g} />
    <path d="M-300 1030 Q540 1010 1380 1030 V1110 H-300Z" fill={dem ? "#1E2A1E" : "#5E8A4A"} />
    {/* đền một gian: mái ngói rêu, tường vôi, cửa gỗ giữa, hai cửa sổ con, hiên gạch */}
    <g transform="translate(130 0)">
      <rect x={0} y={600} width={580} height={480} fill={tuong} stroke={L} strokeWidth={6} />
      <path d="M-60 620 Q290 590 640 620 L590 420 Q290 396 -10 420Z" fill={ngoi} stroke={L} strokeWidth={6} />{vach(12).map((_, i) => <path key={i} d={`M${30 + i * 48} 424 L${-14 + i * 54} 612`} stroke="#4A2A22" strokeWidth={4} />)}{vach(9).map((_, i) => <ellipse key={i} cx={40 + ((i * 97) % 560)} cy={440 + ((i * 53) % 150)} rx={26} ry={10} fill={REU} opacity={0.6} />)}
      <path d="M-60 620 Q-90 600 -100 570 M640 620 Q670 600 680 570" stroke="#4A2A22" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M270 380 L290 350 L310 380Z M240 400 Q290 360 340 400" fill="#8A6A3A" stroke={L} strokeWidth={3} />
      <rect x={210} y={720} width={160} height={360} fill={nen || dem ? "#F0B050" : "#5A3A24"} stroke={L} strokeWidth={5} />{(nen || dem) && <g><Quang x={290} y={900} r={300} k={0.6} c="#FFB050" /><path d="M250 860 H330 M290 760 V1080" stroke="#C8302A" strokeWidth={6} /><Nen1 x={262} y={1000} s={0.5} /><Nen1 x={318} y={1000} s={0.5} /></g>}
      {!cuaMo && <rect x={210} y={720} width={80} height={360} fill="#5A3A24" stroke={L} strokeWidth={4} />}
      <rect x={210} y={720} width={160} height={360} fill="none" stroke={GO} strokeWidth={14} />
      {[60, 440].map((c) => <g key={c}><rect x={c} y={760} width={80} height={110} fill={dem ? "#2A1E1A" : "#B8D0D8"} stroke={GO} strokeWidth={8} /><path d={`M${c + 40} 760 V870 M${c} 815 H${c + 80}`} stroke={GO} strokeWidth={5} /></g>)}
      <rect x={-40} y={1080} width={660} height={40} fill="#A8A49C" stroke={L} strokeWidth={5} />
      {vach(6).map((_, i) => <path key={i} d={`M${60 + i * 90} 640 q10 120 0 420`} stroke="#000" strokeOpacity={0.07} strokeWidth={8} fill="none" />)}
    </g>
    {/* sân gạch, lối đất ra đường */}
    <rect x={-300} y={1110} width={1680} height={1300} fill={dem ? "#4A3230" : "#B8644A"} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1140 + i * i * 9} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
    <path d="M-300 1620 Q540 1560 1380 1640 V2400 H-300Z" fill={dem ? "#3A2E28" : "#A08058"} /><path d="M-300 1620 Q540 1560 1380 1640" stroke="#000" strokeOpacity={0.15} strokeWidth={6} fill="none" />
    {vach(5).map((_, i) => <ellipse key={i} cx={-100 + i * 300} cy={1700 + (i % 2) * 60} rx={60} ry={10} fill="#000" opacity={0.08} />)}
    {hoaSan && <HoaRung x={620} y={1400} r={520} n={44} />}
    {/* cổng gạch hai trụ thấp, mái nhỏ, câu đối chỉ là vệt mờ */}
    {[150, 760].map((c) => <g key={c}><rect x={c} y={860} width={120} height={400} fill={dem ? "#7A6A52" : "#C8B088"} stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M${c} ${920 + i * 70} H${c + 120}`} stroke="#000" strokeOpacity={0.12} strokeWidth={3} />)}<path d={`M${c - 20} 860 H${c + 140} L${c + 120} 820 H${c + 20}Z`} fill={ngoi} stroke={L} strokeWidth={4} /><rect x={c + 36} y={900} width={48} height={260} fill={dem ? "#5A4A3A" : "#A88A5A"} stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <path key={i} d={`M${c + 50} ${930 + i * 48} h20`} stroke="#000" strokeOpacity={0.3} strokeWidth={6} />)}</g>)}
    <path d="M130 1260 H290 M740 1260 H900" stroke="#8A6A44" strokeWidth={8} />
    <CayGao x={xGao} y={yGao} s={sGao} mua={mua} toi={dem} mo={mo} />
    {mua_ && <MuaPhun />}
    {mo && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#8AB8C8" opacity={0.28} />{vach(5).map((_, i) => <ellipse key={i} cx={200 + i * 240} cy={1300 + Math.sin(f / 40 + i) * 40} rx={400} ry={120} fill="#DCEEF4" opacity={0.18} />)}</g>}
  </g>;
};
/** BẬC ĐỀN PHÍA SÔNG, đêm: ba bậc đá tiền cảnh, sông, trăng, lũy tre xa; người ngồi ở bậc y≈1560 */
const BacDen: React.FC<{ g?: "dem" | "toi" }> = ({ g = "dem" }) => <g strokeLinejoin="round">
  <Troi g={g} y={1000} mx={760} my={300} />
  <Song y0={900} y1={1300} g={g} />
  <path d="M-300 1290 Q540 1270 1380 1290 V1360 H-300Z" fill="#1E2A1E" />
  {[[1360, 100], [1460, 100], [1560, 120]].map(([yy, h], i) => <g key={i}><rect x={-300} y={yy} width={1680} height={h} fill={i === 2 ? "#5A5A62" : "#6A6A72"} stroke={L} strokeWidth={5} /><path d={`M-300 ${yy + 10} H1380`} stroke="#8A8A92" strokeWidth={3} /></g>)}
  <rect x={-300} y={1680} width={1680} height={800} fill="#4A3A36" />
  {vach(6).map((_, i) => <path key={i} d={`M${-200 + i * 300} ${1380 + (i % 3) * 100} q20 -6 40 0`} stroke="#3E5A3A" strokeWidth={4} fill="none" />)}
  <Quang x={760} y={300} r={420} k={0.5} c="#C8DCFF" />
</g>;

const DenBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Den", variant);
  const o = (ai: string) => (has(ai) && has("noi") ? noi : 0);
  /** cảnh đêm 1/28/29: chị Hà (40) quỳ nắm hai tay bà Nhỡ, khăn phủ diện gấp bên cạnh. kieu: 1 toàn · 2 gần hơn · 3 chị cúi đầu xuống tay bà, bé Nụ ở cửa; ai: ha/nho = máy dồn vào người ấy */
  const Dem = ({ kieu, ai }: { kieu: 1 | 2 | 3; ai?: "ha" | "nho" }) => {
    const z = ai ? 1.5 : kieu === 2 ? 1.25 : 1, cx = ai === "ha" ? 460 : ai === "nho" ? 620 : 540, cy = 1420;
    const cui = kieu === 3;
    return <g>
      <g transform={`translate(${540 - cx * z} ${cy - cy * z + (ai ? 60 : 0)}) scale(${z})`}>
        <g>
          <Gian dem cuaPhai={kieu === 3} />
          {kieu === 3 && <Roi who="nu12" x={1200} y={1120} s={0.95} e="neutral" mieng="neutral" mat="mo" nhin={-6} p={[1150, 940]} />}
          {kieu === 3 && <Oan x={1150} y={950} s={0.8} />}
          <Roi who="nho" x={700} y={1560} s={1.5} quy e="neutral" mieng="neutral" mat={ai === "nho" ? "mo" : "xuong"} o={o("nho")} nhin={-7} dau={-3} t={[560, 1430]} gt={-1} />
          <Roi who="ha40" x={380} y={1600} s={1.55} quy e="sad" mieng="sad" mat={cui ? "nham" : ai === "ha" ? "mo" : "xuong"} o={o("ha")} nhin={8} dau={cui ? 12 : 6} cui={cui ? 16 : 0} t={[520, 1450]} p={[565, 1420]} gp={1} />
          <g transform="translate(540 1436)"><ellipse rx={30} ry={14} fill="#E6B890" stroke={L} strokeWidth={2.4} /><path d="M-22 -2 q10 -6 20 0 q10 6 20 0" stroke={L} strokeWidth={1.8} fill="none" /></g>
          <KhanGap x={800} y={1500} s={0.95} r={-6} />
          <Nen1 x={120} y={1500} s={1.1} /><Quang x={120} y={1380} r={360} k={0.5} c="#FFB050" />
        </g>
      </g>
    </g>;
  };
  /** 11, 25: bà Nhỡ ngồi cầm tay chị Hà, lật lòng bàn tay; who = haGay (3 năm trước) / ha33 (ngày đầu); ai: máy dồn vào ai */
  const TayCam = ({ who, ai, nho = "nho", mat = "mo" as "mo" | "xuong", e = "neutral" as "neutral" | "sad" | "surprised" }: { who: string; ai?: "ha" | "nho"; nho?: string; mat?: "mo" | "xuong"; e?: "neutral" | "sad" | "surprised" }) => {
    const z = ai ? 1.5 : 1.1, cx = ai === "ha" ? 640 : ai === "nho" ? 440 : 540;
    return <g transform={`translate(${540 - cx * z} ${1480 - 1480 * z + (ai ? 90 : 0)}) scale(${z})`}>
      <Gian />
      <Roi who={nho} x={380} y={1580} s={1.5} quy e="neutral" mieng="neutral" mat={ai === "nho" ? "mo" : "xuong"} o={o("nho")} nhin={8} dau={4} t={[500, 1450]} p={[560, 1430]} gp={1} />
      <Roi who={who} x={700} y={1600} s={1.55} quy e={e} mieng={e === "surprised" ? "neutral" : e} mat={ai === "ha" ? (e === "surprised" ? "to" : mat) : "xuong"} o={o("ha")} nhin={-8} dau={-4} t={[560, 1440]} gt={-1} gapTay={false} />
      <g transform="translate(548 1440)"><ellipse rx={34} ry={16} fill={who === "ha33" ? "#F2CCB0" : "#D9B684"} stroke={L} strokeWidth={2.4} /><path d="M-24 2 q8 -10 18 -4 q8 6 18 -2 M-10 -6 q6 -5 12 0" stroke={L} strokeWidth={1.8} fill="none" /></g>
    </g>;
  };
  /** 8, 14, 20c, 26c: bậc đền đêm, chị Hà ngồi cầm khăn gấp, "tôi" ngồi cạnh quay lưng nhìn sông; z: dồn vào mặt chị */
  const Bac = ({ z = 1, ai }: { z?: number; ai?: boolean }) => <g transform={`translate(${540 - 380 * z} ${1500 - 1500 * z + (ai ? 60 : 0)}) scale(${z})`}>
    <BacDen />
    <Roi who="toi" x={760} y={1590} s={1.6} ngoi lung />
    <Roi who="ha40" x={380} y={1600} s={1.65} ngoi e="sad" mieng="sad" mat={ai ? "mo" : "xuong"} o={o("ha")} nhin={6} dau={4} t={[330, 1470]} p={[440, 1470]} />
    <KhanGap x={386} y={1470} s={0.9} r={-4} />
    <Roi who="ha40" x={380} y={1600} s={1.65} ngoi chiTay t={[330, 1470]} p={[440, 1470]} />
  </g>;
  return (
    <g>
      {/* 1 · 1b · bìa: đêm, chị Hà quỳ nắm hai tay bà Nhỡ trên chiếu, khăn phủ diện gấp bên cạnh */}
      {has("dem1") && !has("bia") && <g><Dem kieu={1} ai={has("ha") ? "ha" : has("nho") ? "nho" : undefined} /><Oi k={0.5} /></g>}
      {has("bia") && <g><g transform="translate(0 -640) scale(1.08) translate(-40 0)"><Dem kieu={1} /></g><DaiToi y={1000} h={960} k={0.55} /><Oi k={0.45} /></g>}
      {/* 28 · 28b · 29 · 29b: về lại cảnh 1, gần hơn; 29 chị cúi đầu xuống tay bà, bé Nụ ở cửa cầm oản */}
      {has("dem2") && <g><Dem kieu={2} ai={has("ha") ? "ha" : has("nho") ? "nho" : undefined} />{has("moc6") && <Moc chu="VỀ LẠI HÔM NAY" nho="Đêm lễ tạ, đền bà Nhỡ" />}<Oi k={0.5} /></g>}
      {has("dem3") && <g><Dem kieu={3} ai={has("ha") ? "ha" : has("nho") ? "nho" : undefined} /><Oi k={0.5} /></g>}
      {/* 2 · cổng đền ban ngày, cây gạo lá xanh, sông */}
      {has("cong") && !has("dem") && !has("xe") && <g><Ngoai g="ngay" mua="la" /><Roi who="k2" x={1180} y={1700} s={1.3} lung /><Oi k={0.35} /></g>}
      {/* 4c · cổng đền ban ngày: xe máy dựng ở cổng, chị Hà dắt bé Nụ, bà Đoan ôm mâm lễ bước vào sân (nhìn từ sau) */}
      {has("cong") && has("xe") && <g><Ngoai g="ngay" mua="la" />
        <XeMay x={860} y={1780} s={0.72} c="#8A2A2A" />
        <Roi who="doan" x={560} y={1420} s={1.1} lung /><MamPhu x={560} y={1200} s={0.6} />
        <Roi who="ha40" x={360} y={1560} s={1.35} lung /><Roi who="nu12" x={470} y={1540} s={1.0} lung />
        <Oi k={0.35} /></g>}
      {/* mời giữa chừng · cổng đền đêm, đèn trong đền sáng */}
      {has("cong") && has("dem") && <g><Ngoai g="dem" mua="la" nen /><Oi k={0.5} /></g>}
      {/* 2b · gian đền trống, chiếu trải sẵn trước ban, nến; 27b: ngày đầu, hoa gạo ở ngưỡng cửa phải */}
      {has("chieu") && <g><Gian cuaPhai={has("hoa")} />{has("hoa") && <HoaRung x={1200} y={1180} r={180} n={10} />}{has("hoa") && <Mo k={0.4} vang />}<Oi k={0.4} /></g>}
      {/* 5 · 5b · 5c: ban ngày, bà Nhỡ xếp khăn áo trên hòm gỗ mở, chị Hà khoanh tay chào */}
      {(has("hom") || has("hom2")) && (() => { const ai = has("ha") ? "ha" : "nho", z = 1.5, cx = ai === "ha" ? 760 : 300; return <g><g transform={`translate(${540 - cx * z} ${1500 - 1500 * z + 70}) scale(${z})`}>
        <Gian homMo cuaPhai />
        <Roi who="nho" x={300} y={1640} s={1.6} e="neutral" mieng={has("hom2") ? "neutral" : "happy"} mat={ai === "nho" ? "mo" : "xuong"} o={o("nho")} nhin={8} dau={3} t={[170, 1420]} p={[300, 1400]} />
        <g transform="translate(240 1400)"><path d="M-70 0 L-62 -36 H62 L70 0Z" fill="#3E8A4E" stroke={L} strokeWidth={3} /><path d="M-56 -12 H56" stroke="#E8C85A" strokeWidth={3} /></g>
        <Roi who="nho" x={300} y={1640} s={1.6} chiTay t={[170, 1420]} p={[300, 1400]} />
        <Roi who="ha40" x={760} y={1660} s={1.65} e="happy" mieng={ai === "ha" ? "neutral" : "happy"} mat={ai === "ha" ? "mo" : "cuoi"} o={o("ha")} nhin={-8} dau={-2} t={[710, 1430]} p={[810, 1420]} gt={-1} gp={1} />
      </g><Oi k={0.35} /></g>; })()}
      {/* 6 · canh hầu lễ tạ: chị Hà trùm khăn phủ diện giữa chiếu, hầu dâng hai bên, cung văn đàn nguyệt, người đi lễ hai bên, bé Nụ cạnh bà ngoại */}
      {has("hau") && has("khan") && <g><g transform="translate(-540 -1000) scale(2)"><Gian /></g>
        <Roi who="hau1" x={-20} y={1900} s={2.2} quy e="neutral" mieng="neutral" mat="xuong" nhin={6} t={[300, 1300]} gt={-1} dai={90} /><Roi who="hau2" x={1100} y={1900} s={2.2} quy e="neutral" mieng="neutral" mat="xuong" nhin={-6} p={[800, 1300]} gp={1} dai={90} />
        <Roi who="haTa" x={540} y={1980} s={2.8} quy e="neutral" mieng="neutral" mat="nham" /><KhanPhu x={540} y={1980} s={2.8} quy ha={len(f, 0, 50, 120, 0)} />
        <Quang x={540} y={1200} r={600} k={0.4} c="#FFB050" />
        <Oi k={0.45} /></g>}
      {has("hau") && !has("khan") && <g><Gian />
        <Roi who="hau1" x={250} y={1420} s={1.15} quy e="neutral" mieng="neutral" mat="xuong" nhin={5} />
        <Roi who="hau2" x={830} y={1420} s={1.15} quy e="neutral" mieng="neutral" mat="xuong" nhin={-5} />
        <Roi who="cv" x={1030} y={1480} s={1.2} quy e="neutral" mieng="neutral" nhin={-5} t={[960, 1330]} p={[1080, 1300]} />
        <g transform="translate(1010 1300) rotate(-30) scale(0.55)" strokeLinejoin="round"><circle r={60} fill="#B8742E" stroke={L} strokeWidth={5} /><circle r={14} fill="#3A2210" /><rect x={-10} y={-260} width={20} height={210} fill="#6A3A1A" stroke={L} strokeWidth={4} /><path d="M-4 -250 V40 M4 -250 V40" stroke="#E8E2D2" strokeWidth={1.6} /></g>
        <Roi who="haTa" x={540} y={1470} s={1.5} quy e="neutral" mieng="neutral" mat="nham" /><KhanPhu x={540} y={1470} s={1.5} quy />
        <Roi who="doan" x={110} y={1760} s={1.5} quy e="sad" mieng="sad" mat="xuong" nhin={5} />
        <Roi who="nu12" x={300} y={1820} s={1.3} quy e="neutral" mieng="neutral" mat="mo" nhin={4} />
        <Roi who="k2" x={980} y={1900} s={1.8} quy lung /><Roi who="k4" x={780} y={1960} s={1.8} quy lung />
        <Oi k={0.4} /></g>}
      {/* 6b · khai khăn: giá Chầu Lục áo xanh lá, khăn xanh, hai tay bó mồi cháy, lửa soi đỏ mặt; nét hiền nghiêm */}
      {has("moi") && <g><g transform="translate(-460 -900) scale(1.85)"><Gian /></g>
        <Roi who="hau1" x={60} y={1900} s={1.8} quy e="neutral" mieng="neutral" mat="xuong" nhin={6} /><Roi who="hau2" x={1040} y={1900} s={1.8} quy e="neutral" mieng="neutral" mat="xuong" nhin={-6} />
        <Roi who="haTa" x={540} y={2080} s={2.6} e="neutral" mieng="neutral" mat="mo" nhin={0} t={[300, 1420 + Math.sin(f / 9) * 30]} p={[780, 1400 - Math.sin(f / 9) * 30]} gt={-1} gp={1} dai={70} />
        <BoMoi x={300} y={1420 + Math.sin(f / 9) * 30} s={1.4} r={-18} /><BoMoi x={780} y={1400 - Math.sin(f / 9) * 30} s={1.4} r={18} />
        <Quang x={540} y={1500} r={520} k={0.45} c="#FF6A2A" />
        <Oi k={0.45} /></g>}
      {/* 6c · cận bà Đoan lau mắt, bé Nụ ngồi cạnh, ánh lửa cam hắt từ chiếu */}
      {has("medoan") && <g><g transform="translate(-200 -700) scale(1.6)"><Gian /></g>
        <Quang x={1100} y={1300} r={700} k={0.45} c="#FF8A3A" />
        <Roi who="nu12" x={880} y={2000} s={2.2} quy e="neutral" mieng="neutral" mat="mo" nhin={-8} />
        <Roi who="doan" x={380} y={2080} s={2.6} quy e="cry" mieng="sad" mat="khoc" nhin={6} dau={4} p={[470, 1560]} gp={1} dai={70} />
        <g transform="translate(470 1560)"><path d="M-30 -10 Q0 -40 30 -10 Q10 20 -30 -10Z" fill="#E8E2D2" stroke={L} strokeWidth={2.4} /></g>
        <Oi k={0.5} /></g>}
      {/* 7 · chị Hà áo xanh phát lộc oản, bánh tận tay từng người; bà Nhỡ cuối chiếu gật gù */}
      {has("loc") && <g><Gian />
        <Roi who="nho" x={1080} y={1560} s={1.35} quy e="happy" mieng="happy" mat="cuoi" nhin={-8} dau={len(f, 0, 40, -4, 4)} />
        <Roi who="haTa" x={540} y={1560} s={1.6} quy e="happy" mieng="neutral" mat="mo" nhin={-6} cui={10} dau={8} t={[380, 1470]} p={[560, 1420]} gt={-1} />
        <DiaLoc x={590} y={1460} s={0.9} />
        <Roi who="haTa" x={540} y={1560} s={1.6} quy chiTay t={[380, 1470]} p={[560, 1420]} gt={-1} />
        <Roi who="k3" x={250} y={1800} s={1.7} quy e="happy" mieng="neutral" mat="mo" nhin={8} dau={-8} p={[380, 1480]} gp={1} />
        <Oan x={382} y={1490} s={0.9} />
        <Roi who="k3" x={250} y={1800} s={1.7} quy chiTay p={[380, 1480]} gp={1} />
        <Roi who="k1" x={820} y={1900} s={1.8} quy lung /><Roi who="k5" x={1100} y={1980} s={1.8} quy lung />
        <Oi k={0.4} /></g>}
      {/* 8 · 14 · 20c · 26c: bậc đền đêm nhìn ra sông */}
      {has("bac") && <g><Bac z={1.45} ai /><Oi k={0.5} /></g>}
      {has("bac2") && <g><Bac z={1} /><Oi k={0.5} /></g>}
      {has("bac3") && <g><Bac z={1.6} ai /><Oi k={0.5} /></g>}
      {has("bac4") && <g><Bac z={1.5} ai /><Oi k={0.5} /></g>}
      {/* 10 · chiều mưa phùn, cây gạo trụi lá, chị Hà gầy chống gậy đi bộ tới cổng; bà Nhỡ ở hiên nhặt rau (xa) */}
      {has("trui") && has("gan") && <g><g transform="translate(-200 -1200) scale(1.9)"><Ngoai g="som" mua="trui" sGao={1.1} /></g>
        <Roi who="haGay" x={420} y={2200} s={3.0} e="sad" mieng="sad" mat="xuong" tham nhin={6} dau={8} cui={10} p={[640, 1560]} gp={1} />
        <Gay x={660} y={2180} s={2.1} r={-6} />
        <Roi who="haGay" x={420} y={2200} s={3.0} chiTay p={[640, 1560]} gp={1} />
        <MuaPhun /><Mo k={0.14} /><Oi k={0.5} /></g>}
      {has("trui") && !has("gan") && <g><Ngoai g="som" mua="trui" sGao={1.1} mua_ />
        <Roi who="nho" x={420} y={1120} s={0.6} quy e="neutral" mieng="neutral" mat="xuong" /><RoRau x={480} y={1118} s={0.5} />
        <Roi who="haGay" x={190} y={2000} s={2.1} e="sad" mieng="sad" mat="xuong" tham nhin={6} dau={6} cui={8} p={[330, 1560]} gp={1} />
        <Gay x={340} y={1990} s={1.5} r={-6} />
        <Roi who="haGay" x={190} y={2000} s={2.1} chiTay p={[330, 1560]} gp={1} />
        <Mo k={0.14} /><Oi k={0.45} /></g>}
      {/* 10b · 10c: hiên đền, bà Nhỡ nhặt rau ngẩng lên, gạt rổ rau sang bên; nói "Vào đi" */}
      {has("hiennho") && (() => { const g_ = len(f, 20, 60, 0, 1); return <g>
        <Troi g="som" y={900} /><rect x={-300} y={-300} width={1680} height={1500} fill="#B8A878" />{vach(6).map((_, i) => <path key={i} d={`M${-100 + i * 260} 100 q20 300 -10 700`} stroke={VOI_T} strokeWidth={6} fill="none" opacity={0.3} />)}
        <rect x={700} y={300} width={240} height={800} fill="#3A2A20" stroke={GO} strokeWidth={16} /><Quang x={820} y={700} r={300} k={0.35} c="#FFB050" /><Nen1 x={780} y={1000} s={0.7} /><Nen1 x={860} y={1000} s={0.7} />
        <rect x={-300} y={1200} width={1680} height={120} fill="#A8A49C" stroke={L} strokeWidth={5} /><rect x={-300} y={1320} width={1680} height={1100} fill="#9A5A42" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1360 + i * i * 12} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
        <path d="M-300 -300 V1200" stroke={GO} strokeWidth={60} />
        <Roi who="nho" x={540} y={1900} s={2.5} quy e="neutral" mieng="neutral" mat="mo" o={o("nho")} nhin={-6} dau={-8 + g_ * 4} t={[300 + g_ * 40, 1740]} p={[720, 1740]} />
        <RoRau x={280 - g_ * 120} y={1760} s={1.3} />
        <Roi who="nho" x={540} y={1900} s={2.5} quy chiTay t={[300 + g_ * 40, 1740]} p={[720, 1740]} />
        <MuaPhun k={0.3} /><Mo k={0.14} /><Oi k={0.45} /></g>; })()}
      {/* 11 · 11b–e: ba năm trước, bà Nhỡ cầm tay chị Hà gầy, lật lòng bàn tay */}
      {has("tay") && has("gay") && <g><TayCam who="haGay" ai={has("ha") ? "ha" : has("nho") ? "nho" : undefined} e={has("ngo") ? "surprised" : "sad"} /><Mo k={0.14} /><Oi k={0.4} /></g>}
      {/* 25 · 25b · 25c: ngày đầu, y cảnh 11 nhưng chị Hà 33 tươi, mặt không tin */}
      {has("tay") && has("tre") && <g><TayCam who="ha33" nho="nhoTre" ai={has("ha") ? "ha" : has("nho") ? "nho" : undefined} e="neutral" /><Mo k={0.4} vang /><Oi k={0.4} /></g>}
      {/* 26 · 26b: bà Đoan mở túi vải lấy tiền, bà Nhỡ đẩy tay lại; chị Hà 33 đứng sau */}
      {has("tien") && (() => { const ai = has("doan") ? "doan" : "nho", z = 1.25, cx = 560; return <g><g transform={`translate(${540 - cx * z} ${1500 - 1500 * z + 60}) scale(${z})`}>
        <Gian cuaPhai />
        <Roi who="ha33" x={900} y={1500} s={1.35} e="neutral" mieng="neutral" mat="xuong" nhin={-8} dau={-3} t={[840, 1300]} p={[940, 1300]} />
        <Roi who="nhoTre" x={360} y={1600} s={1.5} quy e="neutral" mieng="neutral" mat={ai === "nho" ? "mo" : "xuong"} o={o("nho")} nhin={8} p={[540, 1440]} gp={1} />
        <Roi who="doan" x={720} y={1600} s={1.5} quy e="sad" mieng="sad" mat={ai === "doan" ? "mo" : "xuong"} o={o("doan")} nhin={-8} t={[560, 1450]} p={[700, 1480]} gt={-1} />
        <TuiVai x={700} y={1520} s={0.75} mo />
        <Roi who="doan" x={720} y={1600} s={1.5} quy chiTay t={[560, 1450]} p={[700, 1480]} gt={-1} />
        <g transform="translate(548 1446) rotate(-20)"><ellipse rx={30} ry={14} fill="#D2A078" stroke={L} strokeWidth={2.4} /><path d="M-20 0 q10 -6 20 0 q10 6 20 0" stroke={L} strokeWidth={1.8} fill="none" /></g>
      </g><Mo k={0.4} vang /><Oi k={0.4} /></g>; })()}
      {/* 12 · ngày mở phủ: chị Hà áo hầu đỏ mượn rộng, tay gấp hai lần, quỳ giữa chiếu; hầu dâng hai bên giơ khăn phủ diện sắp trùm; bà Nhỡ ngồi ngay sau, tay đặt lên lưng */}
      {has("mophu") && !has("khan") && <g><Gian />
        <Roi who="nho" x={700} y={1500} s={1.35} quy e="neutral" mieng="neutral" mat="xuong" nhin={-8} t={[600, 1300]} gt={-1} />
        <Roi who="hau1" x={230} y={1560} s={1.3} quy e="neutral" mieng="neutral" mat="xuong" nhin={6} p={[420, 1180]} gp={1} dai={70} />
        <Roi who="hau2" x={850} y={1560} s={1.3} quy e="neutral" mieng="neutral" mat="xuong" nhin={-6} t={[660, 1180]} gt={-1} dai={70} />
        <g transform={`translate(540 ${1170 + len(f, 0, 80, 0, 60)})`} strokeLinejoin="round"><path d="M-130 0 Q0 -40 130 0 Q140 60 120 110 Q0 140 -120 110 Q-140 60 -130 0Z" fill={DO} stroke={L} strokeWidth={3} /><path d="M-90 80 Q0 100 90 80" stroke="#E8C85A" strokeWidth={4} fill="none" /></g>
        <Roi who="haMuon" x={540} y={1640} s={1.6} quy e="neutral" mieng="neutral" mat="nham" gapTay t={[440, 1520]} p={[640, 1520]} />
        <Mo k={0.14} /><Oi k={0.4} /></g>}
      {/* 12c · khăn đã trùm: nhìn chếch từ sau, bàn tay bà Nhỡ đặt giữa lưng chị suốt canh hầu */}
      {has("mophu") && has("khan") && <g><g transform="translate(-540 -1000) scale(2)"><Gian /></g>
        <Roi who="haMuon" x={420} y={2100} s={2.7} quy lung gapTay />
        <KhanPhu x={420} y={2100} s={2.7} quy />
        <Roi who="nho" x={900} y={2040} s={2.2} quy e="neutral" mieng="neutral" mat="xuong" nhin={-10} dau={-6} t={[560, 1640]} gt={-1} dai={80} />
        <Quang x={540} y={1300} r={500} k={0.35} c="#FFB050" />
        <Mo k={0.14} /><Oi k={0.45} /></g>}
      {/* 13 · sau canh hầu: chị Hà ngồi tựa cột, mồ hôi ướt tóc, mắt sáng; bé Nụ chín tuổi chạy vào ôm mẹ */}
      {has("cot") && <g><g transform="translate(-300 -500) scale(1.4)"><Gian cuaPhai /></g>
        <rect x={-60} y={-300} width={120} height={2300} fill={GO} stroke={L} strokeWidth={6} /><path d="M-30 -300 V2000" stroke={GO_S} strokeWidth={14} />
        <Roi who="haMuon" x={300} y={1900} s={2.1} ngoi e="happy" mieng="happy" mat="mo" moHoi ng={-8} nhin={10} dau={8} t={[380, 1560]} p={[520, 1620]} gapTay />
        <Roi who="nu9" x={640} y={1960} s={1.6} e="happy" mieng="happy" mat="cuoi" nhin={-10} dau={-6} t={[450, 1560]} p={[500, 1600]} gt={-1} gp={-1} dai={70} />
        <Quang x={900} y={1000} r={600} k={0.3} c="#FFD890" />
        <Mo k={0.14} /><Oi k={0.4} /></g>}
      {/* 19b · giấc mơ: cây gạo cổng đền mùa hoa, hoa rụng đỏ sân, sương xanh, không người */}
      {has("mo") && !has("gan") && <g><Ngoai g="som" mua="hoa" hoaSan mo sGao={1.3} xGao={880} /><Oi k={0.5} c="#4A6A7A" /></g>}
      {/* 19c · giấc mơ, gần: sân đền hoa gạo rụng đỏ, cánh hoa rơi chậm, sương */}
      {has("mo") && has("gan") && <g><g transform="translate(-700 -1000) scale(1.8)"><Ngoai g="som" mua="hoa" hoaSan mo sGao={1.3} xGao={880} /></g>
        {vach(10).map((_, i) => { const t = ((f * 0.5 + i * 37) % 260) / 260; return <BongGao key={i} x={100 + i * 110 + Math.sin(f / 20 + i) * 40} y={-100 + t * 2200} s={0.7} r={f * 2 + i * 50} k={0.9} />; })}
        <Oi k={0.5} c="#4A6A7A" /></g>}
      {/* 23 · ngày đầu, cây gạo mùa hoa: bà Đoan kéo tay chị Hà 33 đi tới cổng, hoa rụng đỏ sân; bà Nhỡ bán rau ở cổng (xa) */}
      {has("xoa") && <g><Ngoai g="ngay" mua="hoa" hoaSan sGao={1.2} />
        <Roi who="nhoTre" x={240} y={1300} s={0.78} quy e="neutral" mieng="neutral" mat="xuong" /><MetRau x={330} y={1290} s={0.42} /><NonLa x={160} y={1280} s={0.4} r={-10} />
        <Roi who="doan" x={400} y={1960} s={1.95} e="neutral" mieng="neutral" mat="mo" nhin={6} dau={4} p={[560, 1620]} gp={1} />
        <Roi who="ha33" x={720} y={1980} s={2.0} e="neutral" mieng="neutral" mat="xuong" nhin={-6} dau={-3} t={[580, 1620]} gt={-1} />
        <g transform="translate(570 1620)"><ellipse rx={26} ry={13} fill="#F2CCB0" stroke={L} strokeWidth={2.4} /></g>
        <Mo k={0.4} vang /><Oi k={0.35} /></g>}
      {/* 23b · 23c · 23d: bà Nhỡ ngồi bán rau ở ngay cổng, mẹt rau muống, nón lá; bà Đoan nói, bà Nhỡ nhặt rau không nhìn */}
      {has("rau") && (() => { const ai = has("doan") ? "doan" : has("nho") ? "nho" : undefined, z = ai ? 1.5 : 1.15, cx = ai === "doan" ? 760 : ai === "nho" ? 360 : 540; return <g><g transform={`translate(${540 - cx * z} ${1500 - 1500 * z + (ai ? 60 : 20)}) scale(${z})`}>
        <Ngoai g="ngay" mua="hoa" hoaSan sGao={1.2} />
        <Roi who="ha33" x={1000} y={1680} s={1.55} e="neutral" mieng="neutral" mat="xuong" nhin={-8} dau={-3} />
        <Roi who="doan" x={760} y={1700} s={1.55} e="sad" mieng="sad" mat={ai === "doan" ? "mo" : "xuong"} o={o("doan")} nhin={-10} dau={4} cui={6} t={[680, 1480]} />
        <Roi who="nhoTre" x={360} y={1740} s={1.55} quy e="neutral" mieng="neutral" mat={ai === "nho" ? "mo" : "xuong"} o={o("nho")} nhin={ai === "nho" ? 0 : 4} dau={ai === "nho" ? 6 : 10} cui={ai === "nho" ? 6 : 12} t={[300, 1600]} p={[430, 1590]} />
        <MetRau x={370} y={1620} s={0.95} />
        <Roi who="nhoTre" x={360} y={1740} s={1.55} quy chiTay t={[300, 1600]} p={[430, 1590]} />
        <NonLa x={170} y={1600} s={0.9} r={-14} />
      </g><Mo k={0.4} vang /><Oi k={0.35} /></g>; })()}
      {/* 24 · chị Hà sững; bà Nhỡ ngẩng lên nhìn chị, mắt hiền (cận hai người) */}
      {has("sung") && <g><g transform="translate(-300 -900) scale(1.7)"><Ngoai g="ngay" mua="hoa" hoaSan sGao={1.2} /></g>
        <Roi who="nhoTre" x={300} y={2200} s={2.6} quy e="neutral" mieng="happy" mat="mo" nhin={10} dau={-14} t={[200, 1960]} p={[420, 1940]} />
        <MetRau x={330} y={1980} s={1.3} />
        <Roi who="nhoTre" x={300} y={2200} s={2.6} quy chiTay t={[200, 1960]} p={[420, 1940]} />
        <Roi who="ha33" x={800} y={2300} s={3.0} e="surprised" mieng="neutral" mat="to" nhin={-10} dau={-2} />
        <Mo k={0.4} vang /><Oi k={0.4} /></g>}
      {/* 27 · từ trong cổng nhìn ra: chị Hà và mẹ đi ra đường (lưng), bà Nhỡ ngồi lại với mẹt rau nhìn theo, hoa gạo rụng */}
      {has("ra") && <g><Ngoai g="chieu" mua="hoa" hoaSan sGao={1.2} />
        <Roi who="doan" x={560} y={1360} s={0.95} lung /><Roi who="ha33" x={700} y={1380} s={1.0} lung />
        <Roi who="nhoTre" x={260} y={1900} s={2.0} quy e="sad" mieng="neutral" mat="mo" nhin={12} dau={-6} t={[180, 1740]} p={[340, 1730]} />
        <MetRau x={300} y={1760} s={1.1} />
        <Roi who="nhoTre" x={260} y={1900} s={2.0} quy chiTay t={[180, 1740]} p={[340, 1730]} />
        <NonLa x={100} y={1760} s={1} r={-14} />
        <Mo k={0.4} vang /><Oi k={0.4} /></g>}
      {/* 31 · gà gáy: cổng đền, cây gạo, sông sớm sương; dải tối sau chữ CANH BA */}
      {has("ga") && <g><Ngoai g="som" mua="la" sGao={1.1} /><DaiToi y={200} h={900} k={0.6} /><Oi k={0.35} /></g>}
    </g>
  );
};

export const DEN_BG: Record<string, BgTap> = {
  bayNamDen: {
    label: "Đền bà Nhỡ cuối xóm Bãi ven sông (dựng): một gian mái ngói rêu, cổng gạch, cây gạo già ba mùa; trong: ban thờ nhỏ, hòm khăn áo, chiếu (quỳ y≈1560); bậc đền phía sông đêm",
    outdoor: true,
    variants: { dem1: "đêm hôm nay (cảnh 1): chị Hà quỳ nắm tay bà Nhỡ trên chiếu, khăn phủ diện gấp bên cạnh", dem2: "về lại cảnh 1, gần hơn (cảnh 28)", dem3: "chị cúi đầu xuống tay bà, bé Nụ ở cửa cầm oản (cảnh 29)", ha: "máy dồn vào chị Hà", nho: "máy dồn vào bà Nhỡ", doan: "máy dồn vào bà Đoan", noi: "người được dồn máy mở miệng theo giọng", bia: "bìa: cảnh đêm dồn lên nửa trên, dải tối dưới", cong: "cổng đền ban ngày, cây gạo lá xanh, sông", dem: "cùng cong: cổng đền đêm, đèn trong đền sáng (cảnh mời)", xe: "cùng cong: xe máy dựng ở cổng, ba mẹ con vào sân", chieu: "gian đền trống, chiếu trải sẵn trước ban", hoa: "cùng chieu: hoa gạo ở ngưỡng cửa, phủ nhạt ngày đầu", hom: "bà Nhỡ xếp khăn áo trên hòm gỗ mở, chị Hà khoanh tay chào", hom2: "như hom, bà Nhỡ nghiêm mặt dặn", hau: "canh hầu lễ tạ: chị trùm khăn giữa chiếu, cung văn, người đi lễ", khan: "cùng hau: gần, khăn phủ diện trùm xuống · cùng mophu: khăn đã trùm, tay bà đặt lên lưng", moi: "giá Chầu Lục áo xanh lá, hai tay bó mồi cháy", medoan: "cận mẹ chị lau mắt, bé Nụ ngồi cạnh", loc: "chị phát lộc oản bánh tận tay từng người", bac: "bậc đền đêm nhìn ra sông, chị cầm khăn gấp, tôi ngồi cạnh (gần mặt chị)", bac2: "bậc đền đêm, xa", bac3: "bậc đền đêm, gần hơn (cảnh 20)", bac4: "bậc đền đêm, gần (cảnh 26)", trui: "chiều mưa phùn, cây gạo trụi lá, chị gầy chống gậy đi tới cổng", gan: "cùng trui: cận chị chống gậy trong mưa · cùng mo: hoa gạo rơi đầy sân", hiennho: "hiên đền: bà Nhỡ nhặt rau ngẩng lên, gạt rổ rau", tay: "trong đền, bà Nhỡ cầm tay chị, lật lòng bàn tay", gay: "cùng tay: ba năm trước, chị gầy rộc", tre: "cùng tay: ngày đầu, chị 33 tươi, bà Nhỡ trẻ hơn", ngo: "cùng tay gay ha: chị ngớ ra", lan2: "lần nói thứ hai của cùng người (biến thể riêng để mở miệng)", lan3: "lần nói thứ ba", lan4: "lần nói thứ tư", tien: "bà Đoan mở túi vải lấy tiền, bà Nhỡ đẩy tay lại, chị 33 đứng sau", mophu: "ngày mở phủ: chị áo hầu đỏ mượn rộng, tay áo gấp, hầu dâng sắp trùm khăn", cot: "sau canh hầu: chị tựa cột mồ hôi ướt tóc, bé Nụ ôm mẹ", mo: "giấc mơ: cây gạo cổng đền mùa hoa, sương xanh", xoa: "ngày đầu: bà Đoan kéo tay chị tới cổng, hoa gạo rụng, bà Nhỡ bán rau xa", rau: "bà Nhỡ ngồi bán rau ở cổng, mẹt rau muống, nón lá; hai mẹ con đứng", sung: "cận: chị sững, bà Nhỡ ngẩng lên nhìn, mắt hiền", ra: "hai mẹ con đi ra đường (lưng), bà Nhỡ ngồi lại nhìn theo", ga: "gà gáy: cổng đền, sông sớm sương, dải tối sau chữ", moc6: "thẻ mốc VỀ LẠI HÔM NAY" },
    render: (v) => <DenBg variant={v} />,
  },
};
