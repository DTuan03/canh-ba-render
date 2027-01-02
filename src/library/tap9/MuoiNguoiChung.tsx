import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, DenDau, Nen, Nen1, Oi, PhongBi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { DO_KHAN, L, len, useUid, vach, XEOM, XEOM_D } from "./MuoiNguoiNguoi";

/* Đồ vật dùng chung tập "Mười người, một cái ghế" (muoi-nguoi-mot-cai-ghe). Gốc tọa độ ghi ở từng món.
 * CÁI GHẾ GỖ MỘC (vật chứng, phải thấy ở mọi cảnh trong cung): ghế tựa gỗ xoan không sơn, ba nan lưng, thanh giằng chân; TẤM VẢI LÓT bạc màu (hồng xám phai, hoa nhỏ mờ, mép sờn)
 *   phủ mặt ghế rủ xuống trước; "lat" = vải vén lên vắt qua lưng ghế, lộ mặt ghế gỗ mòn sẫm ở giữa.
 * ĐỀN CHÂN ĐỒI (dựng): mái ngói ta rêu loang xanh xám, tường vôi cũ ngả vàng xám, ba cửa gỗ, hiên hai cột, bậc tam cấp đá, đèn lồng đỏ, chum nước, đỉnh đá trước sân; đồi cây sau đền; cây đa rễ buông.
 * XE MƯỜI SÁU CHỖ thuê (trắng bạc, cửa trượt, đèn pha) · MƯA đêm · ĐIỆN THOẠI (bài chia sẻ, clip hầu, bình luận; không logo) · PHONG BÌ DÀY · TẬP GIẤY BỆNH VIỆN · TỜ GIẤY GHI TÊN THẦY
 * BÁT HƯƠNG · BÁT NHANG NHỎ PHỦ KHĂN ĐỎ (lễ đội bát nhang) · ĐĨA XÔI · NẾN ĐỎ (ban Cô: nến vụt sáng gấp đôi là điềm 2).
 * Bảng màu tập: ngoài đền đêm mưa lam xám lạnh, đèn lồng đỏ; trong cung đỏ son, gỗ nâu sẫm, nến vàng cam; ban ngày vôi vàng xám, rêu xanh; hồi tưởng sepia. */
export { Chieu, Chu, DaiToi, DenDau, Nen, Nen1, Oi, PhongBi, Quang, R, r01, Troi, useHas };
export const GO = "#8A6A44", GO_D = "#5A4028", GO_S = "#B89060", SON = "#A8281E", SON_D = "#6E1810", KIM = "#D8B050", VAI = "#B9A39A", VAI_D = "#9A847E", VAI_S = "#CDB9B1", VOI = "#C8B890", VOI_D = "#A89870", REU = "#5A7A48";

/* ---------- CÁI GHẾ ---------- */
type GheP = { x: number; y: number; s?: number; vai?: "phu" | "lat" | "khong"; sang?: number; xua?: boolean; rung?: number; flip?: boolean };
/** gốc = mặt đất giữa hai chân trước; s = 1: rộng ~240, cao ~560 (mặt ghế y −200, đỉnh lưng y −560). vai: phu = vải phủ mặt ghế · lat = vải vén lên lưng ghế · sang: quầng nến soi · rung: rung nhẹ (điềm 1) */
export const Ghe: React.FC<GheP> = ({ x, y, s = 1, vai = "phu", sang = 0, xua, rung = 0, flip }) => {
  const f = useCurrentFrame(), r = rung > 0 ? Math.sin(f * 2.1) * 1.6 * rung : 0;
  const go = xua ? "#9A7E5A" : GO, goD = xua ? "#6A5238" : GO_D, goS = xua ? "#C0A47A" : GO_S;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={6} rx={150} ry={16} fill="#000" opacity={0.28} />
    {sang > 0 && <Quang x={0} y={-260} r={360} k={sang} c="#FFC070" />}
    {/* chân sau, hai trụ lưng */}
    {[-72, 62].map((c) => <path key={c} d={`M${c} -40 V-556`} stroke={L} strokeWidth={22} />)}{[-72, 62].map((c) => <path key={c} d={`M${c} -40 V-556`} stroke={goD} strokeWidth={14} />)}
    {/* thanh ngang lưng, ba nan */}
    <path d="M-84 -556 Q-6 -572 74 -556 L74 -524 Q-6 -540 -84 -524Z" fill={go} stroke={L} strokeWidth={5} /><path d="M-78 -540 Q-6 -552 68 -540" stroke={goS} strokeWidth={3} fill="none" />
    {[-44, -6, 32].map((c) => <g key={c}><path d={`M${c} -524 V-262`} stroke={L} strokeWidth={18} /><path d={`M${c} -524 V-262`} stroke={go} strokeWidth={11} /><path d={`M${c - 2} -510 V-280`} stroke={goS} strokeWidth={2} opacity={0.7} /></g>)}
    <path d="M-80 -262 H70 V-236 H-80Z" fill={go} stroke={L} strokeWidth={5} />
    {/* chân trước, thanh giằng */}
    {[-104, 100].map((c) => <g key={c}><path d={`M${c} 0 V-206`} stroke={L} strokeWidth={24} /><path d={`M${c} 0 V-206`} stroke={go} strokeWidth={16} /></g>)}
    <path d="M-104 -96 H100 M-104 -70 L-72 -110 M100 -70 L62 -110" stroke={L} strokeWidth={16} /><path d="M-104 -96 H100 M-104 -70 L-72 -110 M100 -70 L62 -110" stroke={goD} strokeWidth={9} />
    {/* mặt ghế: mặt trên, tấm trước */}
    <path d="M-122 -200 H118 L86 -244 H-90Z" fill={go} stroke={L} strokeWidth={5} /><path d="M-122 -200 H118 V-168 H-122Z" fill={goD} stroke={L} strokeWidth={5} />
    {vach(5).map((_, i) => <path key={i} d={`M${-100 + i * 44} -206 L${-78 + i * 40} -238`} stroke={goS} strokeWidth={2.4} opacity={0.6} />)}
    {vai === "lat" && <g>{/* mặt ghế lộ: vệt mòn sẫm, vân gỗ */}<ellipse cx={-4} cy={-222} rx={56} ry={13} fill={goD} opacity={0.55} /><path d="M-70 -228 Q0 -234 60 -226" stroke={goD} strokeWidth={2} fill="none" opacity={0.6} />
      {/* vải vắt qua thanh lưng, rủ sau */}<path d="M-96 -560 Q-6 -578 86 -560 L94 -520 Q90 -440 100 -380 Q60 -392 10 -384 Q-50 -392 -100 -380 Q-92 -440 -96 -520Z" fill={VAI} stroke={L} strokeWidth={4} /><path d="M-80 -548 Q-6 -562 70 -548 M-70 -470 Q0 -484 70 -470 M-60 -400 Q0 -412 60 -400" stroke={VAI_D} strokeWidth={3} fill="none" />{vach(7).map((_, i) => <circle key={i} cx={-70 + (i % 4) * 44 + Math.floor(i / 4) * 20} cy={-520 + Math.floor(i / 4) * 60} r={5} fill={VAI_S} opacity={0.7} />)}</g>}
    {vai === "phu" && <g>{/* vải phủ mặt ghế, rủ xuống trước, mép sờn */}<path d="M-130 -198 Q-128 -248 -94 -250 H90 Q120 -248 124 -196 Q130 -140 126 -60 Q60 -46 0 -56 Q-60 -46 -132 -60 Q-136 -140 -130 -198Z" fill={VAI} stroke={L} strokeWidth={4} /><path d="M-94 -250 Q0 -262 90 -250 L120 -196 H-126Z" fill={VAI_S} stroke={L} strokeWidth={3} />
      <path d="M-100 -190 Q-96 -120 -104 -64 M-40 -186 Q-36 -120 -44 -62 M30 -186 Q36 -120 28 -60 M96 -190 Q102 -120 94 -64" stroke={VAI_D} strokeWidth={3} fill="none" opacity={0.8} />
      {vach(10).map((_, i) => <g key={i} transform={`translate(${-100 + (i % 5) * 50 + Math.floor(i / 5) * 24} ${-160 + Math.floor(i / 5) * 56})`} opacity={0.55}><circle r={5} fill={VAI_S} />{[0, 1, 2, 3].map((k) => <circle key={k} cx={Math.cos(k * 1.57) * 7} cy={Math.sin(k * 1.57) * 7} r={3} fill="#D4BFB6" />)}</g>)}
      <path d="M-132 -62 l6 8 l6 -8 l6 8 l6 -8 M70 -50 l6 8 l6 -8 l6 8 l6 -8 l8 8 l6 -10" stroke={VAI_D} strokeWidth={2.4} fill="none" /><path d="M-20 -230 Q-8 -244 6 -232" stroke={VAI_D} strokeWidth={2} fill="none" /></g>}
  </g>;
};

/** phần trước của ghế (mặt trước, chân trước, vải rủ) vẽ ĐÈ lên người ngồi trên ghế; cùng gốc và s với Ghe */
export const GheTruoc: React.FC<{ x: number; y: number; s?: number; xua?: boolean; vai?: boolean }> = ({ x, y, s = 1, xua, vai = true }) => { const go = xua ? "#9A7E5A" : GO, goD = xua ? "#6A5238" : GO_D; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
  <path d="M-122 -200 H118 V-168 H-122Z" fill={goD} stroke={L} strokeWidth={5} />{[-104, 100].map((c) => <g key={c}><path d={`M${c} 0 V-206`} stroke={L} strokeWidth={24} /><path d={`M${c} 0 V-206`} stroke={go} strokeWidth={16} /></g>)}<path d="M-104 -96 H100" stroke={L} strokeWidth={16} /><path d="M-104 -96 H100" stroke={goD} strokeWidth={9} />
  {vai && <g><path d="M-130 -198 Q-128 -248 -94 -250 H90 Q120 -248 124 -196 Q130 -140 126 -60 Q60 -46 0 -56 Q-60 -46 -132 -60 Q-136 -140 -130 -198Z" fill={xua ? "#C4ACA2" : VAI} stroke={L} strokeWidth={4} /><path d="M-100 -190 Q-96 -120 -104 -64 M-40 -186 Q-36 -120 -44 -62 M30 -186 Q36 -120 28 -60 M96 -190 Q102 -120 94 -64" stroke={VAI_D} strokeWidth={3} fill="none" opacity={0.8} /></g>}
</g>; };

/* ---------- MƯA ---------- */
/** mưa chéo phủ cả khung: k = mật độ (0..1), toc = tốc độ, sang = màu sợi mưa sáng (gần đèn) */
export const Mua: React.FC<{ k?: number; toc?: number; c?: string; o?: number }> = ({ k = 1, toc = 26, c = "#C8D8E8", o = 0.32 }) => {
  const f = useCurrentFrame(), n = Math.round(120 * k);
  return <g stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o}>{vach(n).map((_, i) => { const y = ((f * toc + r01(i, 3) * 2600) % 2600) - 400, x = r01(i, 2) * 1700 - 320, h = 50 + r01(i, 4) * 90; return <path key={i} d={`M${x} ${y} l-10 ${h}`} />; })}</g>;
};
/** giọt bắn trên nền ướt ở quanh y (vòng tròn loang) */
export const Bat: React.FC<{ y: number; n?: number; w?: number }> = ({ y, n = 18, w = 1080 }) => { const f = useCurrentFrame(); return <g fill="none" stroke="#DCE8F2" strokeWidth={2}>{vach(n).map((_, i) => { const t = (f / 18 + r01(i, 5)) % 1; return <ellipse key={i} cx={r01(i, 2) * w} cy={y + r01(i, 3) * 160} rx={6 + t * 26} ry={2 + t * 8} opacity={(1 - t) * 0.6} />; })}</g>; };

/* ---------- XE MƯỜI SÁU CHỖ ---------- */
type XeP = { x: number; y: number; s?: number; flip?: boolean; den?: number; cua?: number; trong?: number; uot?: boolean; no?: boolean };
/** xe khách mười sáu chỗ trắng bạc nhìn ngang, ĐẦU XE BÊN PHẢI (flip: bên trái). gốc = mặt đất giữa xe; dài ~1500·s, cao ~600·s.
 *  den: đèn pha sáng · cua: cửa trượt mở (0..1) · trong: đèn trong xe · uot: mưa loang · no: máy nổ (khói ống xả, rung nhẹ) */
export const Xe16: React.FC<XeP> = ({ x, y, s = 1, flip, den = 0, cua = 0, trong = 0, uot, no }) => {
  const f = useCurrentFrame(), r = no ? Math.sin(f * 1.7) * 1.2 : 0;
  return <g transform={`translate(${x} ${y + r}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={780} ry={26} fill="#000" opacity={0.3} />
    {/* thân: đuôi vuông bên trái, đầu ngắn vát bên phải */}
    <path d="M-750 -100 V-560 Q-750 -600 -700 -600 H440 Q520 -600 580 -520 L690 -360 Q750 -350 750 -300 V-100Z" fill="#D8DCE0" stroke={L} strokeWidth={7} />
    <path d="M-750 -100 V-180 H750 V-100Z" fill="#B8BEC6" /><path d="M-750 -400 H560 L600 -384 H-750Z" fill="#8A3A3A" opacity={0.85} />
    {/* kính lái, kính bên */}
    <path d="M450 -590 L560 -520 L672 -364 L470 -364Z" fill="#2A3038" stroke={L} strokeWidth={5} /><path d="M490 -560 L540 -500" stroke="#FFF" strokeOpacity={0.25} strokeWidth={14} />
    {[-700, -500, -300, -100, 120].map((c, i) => <g key={c}><rect x={c} y={-570} width={180} height={190} rx={12} fill="#242A32" stroke={L} strokeWidth={5} />{trong > 0 && <rect x={c + 4} y={-566} width={172} height={182} rx={10} fill="#FFD890" opacity={0.35 * trong} />}<path d={`M${c + 20} -400 L${c + 90} -560`} stroke="#FFF" strokeOpacity={0.14} strokeWidth={10} />{uot && vach(4).map((_, k) => <path key={k} d={`M${c + 30 + k * 40} ${-560 + r01(i * 4 + k, 7) * 40} q4 60 -6 ${90 + ((f * 2 + k * 30) % 60)}`} stroke="#9AB0C8" strokeWidth={2} fill="none" opacity={0.6} />)}</g>)}
    {/* cửa trượt: khung + cửa mở */}
    <path d="M300 -580 V-180" stroke={L} strokeWidth={4} /><path d="M110 -580 V-180" stroke={L} strokeWidth={4} />
    {cua > 0 && <g><rect x={120} y={-575} width={170} height={395} fill="#1A1A22" stroke={L} strokeWidth={4} />{trong > 0 && <g><rect x={124} y={-571} width={162} height={387} fill="#FFD890" opacity={0.3 * trong} /><Quang x={205} y={-360} r={260} k={0.5 * trong} c="#FFE0A0" /></g>}<rect x={130} y={-250} width={150} height={16} fill="#6A6058" /><path d={`M${120 - 160 * cua} -575 H${290 - 160 * cua} V-180 H${120 - 160 * cua}Z`} fill="#D0D4D8" stroke={L} strokeWidth={5} opacity={0.98} /><rect x={140 - 160 * cua} y={-570} width={120} height={190} rx={10} fill="#242A32" stroke={L} strokeWidth={4} /></g>}
    {/* tay nắm, gương, đèn */}
    <rect x={262} y={-300} width={40} height={10} rx={4} fill="#8A8A90" stroke={L} strokeWidth={2} /><rect x={-600} y={-300} width={40} height={10} rx={4} fill="#8A8A90" stroke={L} strokeWidth={2} />
    <path d="M680 -480 Q760 -500 770 -440 L774 -400" stroke={L} strokeWidth={8} fill="none" /><rect x={760} y={-420} width={36} height={60} rx={8} fill="#2A2A2E" stroke={L} strokeWidth={4} />
    <path d="M740 -330 L756 -300 V-250 H706 V-330Z" fill={den > 0 ? "#FFF4C8" : "#D8D8C8"} stroke={L} strokeWidth={4} />{den > 0 && <g><Quang x={780} y={-290} r={320} k={0.8 * den} c="#FFF2B0" /><path d="M756 -330 L1400 -520 L1400 -60 L756 -250Z" fill="#FFF2C0" opacity={0.12 * den} /></g>}
    <rect x={-752} y={-330} width={28} height={80} rx={6} fill="#C8201E" stroke={L} strokeWidth={4} />
    <path d="M-760 -100 H-640 V-70 H-760Z M640 -100 H760 V-70 H640Z" fill="#4A4A50" stroke={L} strokeWidth={4} />
    {no && vach(5).map((_, i) => { const t = (f / 40 + i / 5) % 1; return <circle key={i} cx={-770 - t * 160} cy={-90 - t * 60 + Math.sin(f / 7 + i) * 6} r={10 + t * 26} fill="#C8CCD0" opacity={(1 - t) * 0.35} />; })}
    {/* bánh */}
    {[-470, 480].map((k) => <g key={k}><path d={`M${k - 112} -96 A112 112 0 0 1 ${k + 112} -96`} fill="#1E1A18" /><circle cx={k} cy={-86} r={84} fill="#1A1818" stroke={L} strokeWidth={5} /><circle cx={k} cy={-86} r={42} fill="#A8AEB4" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <circle key={i} cx={k + Math.cos(i * 1.05) * 26} cy={-86 + Math.sin(i * 1.05) * 26} r={5} fill="#5A5A60" />)}</g>)}
    {uot && <path d="M-750 -180 Q0 -200 750 -180 V-100 H-750Z" fill="#8AA0B8" opacity={0.22} />}
  </g>;
};
/** xe mười sáu chỗ nhìn thẳng đầu xe: gốc = mặt đất giữa, rộng ~640·s. den: pha sáng, gat: cần gạt mưa quét */
export const XeTruoc16: React.FC<{ x: number; y: number; s?: number; den?: number; gat?: boolean }> = ({ x, y, s = 1, den = 1, gat }) => {
  const f = useCurrentFrame(), g = gat ? Math.sin(f / 9) * 34 : 0;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={8} rx={360} ry={22} fill="#000" opacity={0.3} />
    <path d="M-310 -60 L-320 -700 Q-310 -780 -230 -790 H230 Q310 -780 320 -700 L310 -60Z" fill="#D8DCE0" stroke={L} strokeWidth={7} />
    <path d="M-290 -400 L-280 -690 Q-270 -730 -220 -734 H220 Q270 -730 280 -690 L290 -400Z" fill="#242A32" stroke={L} strokeWidth={6} /><path d="M-200 -440 L-110 -700 M-120 -440 L-50 -620" stroke="#FFF" strokeOpacity={0.16} strokeWidth={20} />
    {[-110, 90].map((c) => <path key={c} d={`M${c} -420 l${-40 + g} -200`} stroke="#1A1A1E" strokeWidth={8} strokeLinecap="round" />)}
    <path d="M-310 -360 H310 V-330 H-310Z" fill="#8A3A3A" opacity={0.85} />
    {[-1, 1].map((k) => <g key={k}><rect x={k * 230 - 60} y={-300} width={120} height={70} rx={12} fill={den > 0 ? "#FFF6C8" : "#D8D8C8"} stroke={L} strokeWidth={5} />{den > 0 && <Quang x={k * 230} y={-265} r={360} k={0.9 * den} c="#FFF2B0" />}<path d={`M${k * 320} -700 Q${k * 400} -710 ${k * 404} -620 L${k * 406} -560`} stroke={L} strokeWidth={9} fill="none" /><rect x={k * 404 - 26} y={-580} width={52} height={96} rx={10} fill="#2A2A2E" stroke={L} strokeWidth={4} /></g>)}
    <rect x={-150} y={-290} width={300} height={90} rx={10} fill="#3A3A40" stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <path key={i} d={`M-130 ${-270 + i * 20} H130`} stroke="#6A6A70" strokeWidth={6} />)}
    <rect x={-320} y={-130} width={640} height={64} rx={8} fill="#4A4A50" stroke={L} strokeWidth={5} /><rect x={-100} y={-122} width={200} height={46} rx={4} fill="#F4F4F0" stroke={L} strokeWidth={4} /><Chu x={0} y={-88} s={32} c="#1E1E22" b={800} a="middle" w={176}>29B · 158.60</Chu>
    {[-250, 250].map((k) => <rect key={k} x={k - 44} y={-66} width={88} height={66} fill="#1A1818" stroke={L} strokeWidth={4} />)}
    {den > 0 && <path d="M-300 -300 L-900 500 H900 L300 -300Z" fill="#FFF2C0" opacity={0.1 * den} />}
  </g>;
};
/** mũ bảo hiểm xe ôm tím than (nửa đầu, kính chắn): gốc = đáy mũ */
export const MuBaoHiem: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-70 0 Q-74 -90 0 -96 Q74 -90 70 0Z" fill={XEOM} stroke={L} strokeWidth={5} /><path d="M-60 -12 Q0 -24 60 -12" stroke="#E8ECF4" strokeWidth={5} fill="none" /><path d="M-66 -40 Q-40 -80 0 -82" stroke="#FFF" strokeOpacity={0.3} strokeWidth={6} fill="none" /><path d="M-60 0 Q0 30 60 0" stroke={XEOM_D} strokeWidth={6} fill="none" /><path d="M-62 -4 Q-70 24 -40 30 Q0 36 40 30 Q70 24 62 -4" fill="#1E2A40" opacity={0.6} stroke={L} strokeWidth={3} /></g>;
/** ô đi mưa đang mở: gốc = đầu cán dưới; c màu */
export const O: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#2A4A6A" }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 V-220" stroke={L} strokeWidth={6} /><path d="M-170 -220 Q-120 -300 0 -310 Q120 -300 170 -220 Q130 -236 85 -220 Q42 -236 0 -220 Q-42 -236 -85 -220 Q-130 -236 -170 -220Z" fill={c} stroke={L} strokeWidth={5} />{[-85, 0, 85].map((k) => <path key={k} d={`M${k} -222 Q${k * 0.4} -280 0 -306`} stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" />)}<path d="M-140 -240 Q-70 -290 0 -296" stroke="#FFF" strokeOpacity={0.2} strokeWidth={6} fill="none" /><path d="M0 0 q14 10 16 26" stroke={L} strokeWidth={6} fill="none" /></g>;

/* ---------- ĐỀN NGOÀI ---------- */
export type Gio = "ngay" | "dem" | "som";
/** đồi sau đền: hai lớp đồi cây, y = chân đồi */
export const Doi: React.FC<{ y: number; g?: Gio }> = ({ y, g = "ngay" }) => { const toi = g === "dem", f = useCurrentFrame(); return <g>
  <path d={`M-300 ${y} Q100 ${y - 540} 520 ${y - 480} Q900 ${y - 430} 1380 ${y - 560} V${y}Z`} fill={toi ? "#141C22" : g === "som" ? "#6A8A74" : "#4E7A50"} />
  <path d={`M-300 ${y} Q200 ${y - 380} 540 ${y - 330} Q860 ${y - 290} 1380 ${y - 360} V${y}Z`} fill={toi ? "#1A262C" : g === "som" ? "#7A9A82" : "#5A8A58"} />
  {vach(16).map((_, i) => { const x = -200 + i * 100 + r01(i, 2) * 60, h = 70 + r01(i, 3) * 90, by = y - 300 + r01(i, 4) * 120 + (Math.abs(x - 540) / 540) * 90; return <g key={i}><path d={`M${x} ${by} V${by - h * 0.5}`} stroke={toi ? "#0E1418" : "#3A3020"} strokeWidth={8} /><ellipse cx={x + Math.sin(f / 40 + i) * 2} cy={by - h * 0.6} rx={34 + r01(i, 5) * 30} ry={h * 0.45} fill={toi ? ["#1E2C30", "#182428"][i % 2] : g === "som" ? ["#5A7A62", "#4E6E56"][i % 2] : ["#3E6A3C", "#2E5A30"][i % 2]} stroke={L} strokeWidth={3} /></g>; })}
</g>; };
/** cây đa rễ buông ở góc sân: gốc = gốc cây */
export const CayDa: React.FC<{ x: number; y: number; s?: number; g?: Gio }> = ({ x, y, s = 1, g = "ngay" }) => { const f = useCurrentFrame(), toi = g === "dem"; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
  <path d="M-90 0 Q-70 -200 -40 -420 Q0 -520 40 -420 Q70 -200 90 0Z" fill={toi ? "#2A2420" : "#5A4A3A"} stroke={L} strokeWidth={8} />
  {[-60, -20, 30, 70].map((c, i) => <path key={c} d={`M${c} 0 Q${c + 6} -120 ${c * 0.6} -300`} stroke={toi ? "#1E1A16" : "#4A3A2C"} strokeWidth={5} fill="none" />)}
  <path d="M-30 -380 Q-200 -480 -320 -520 M20 -400 Q180 -520 320 -560 M0 -440 Q-60 -600 -120 -680 M10 -450 Q80 -600 160 -700" stroke={L} strokeWidth={30} fill="none" /><path d="M-30 -380 Q-200 -480 -320 -520 M20 -400 Q180 -520 320 -560 M0 -440 Q-60 -600 -120 -680 M10 -450 Q80 -600 160 -700" stroke={toi ? "#2A2420" : "#5A4A3A"} strokeWidth={20} fill="none" />
  {[-260, -120, 120, 240].map((c, i) => <path key={c} d={`M${c} ${-520 - (i % 2) * 40} Q${c + 8} ${-300} ${c + 16 + Math.sin(f / 30 + i) * 4} ${-60 + (i % 2) * 50}`} stroke={toi ? "#1E1A16" : "#6A5A48"} strokeWidth={7} fill="none" />)}
  {vach(13).map((_, i) => <circle key={i} cx={-420 + r01(i, 2) * 840 + Math.sin(f / 36 + i) * 3} cy={-560 - r01(i, 3) * 320} r={100 + r01(i, 4) * 70} fill={toi ? ["#1C2A2A", "#223432"][i % 2] : g === "som" ? ["#4E6E58", "#5A7A62"][i % 2] : ["#3A6A3A", "#4A7A42", "#2E5A30"][i % 3]} stroke={L} strokeWidth={5} />)}
</g>; };
/** đèn lồng đỏ treo: gốc = điểm treo; sang = độ sáng */
export const DenLong: React.FC<{ x: number; y: number; s?: number; sang?: number }> = ({ x, y, s = 1, sang = 1 }) => { const f = useCurrentFrame(), a = Math.sin(f / 22 + x) * 3; return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 V30" stroke={L} strokeWidth={4} />{sang > 0 && <Quang x={0} y={110} r={240} k={0.7 * sang} c="#FF7A40" />}<path d="M-30 30 H30 L26 44 H-26Z" fill={KIM} stroke={L} strokeWidth={3} /><path d="M-26 44 Q-70 110 -26 176 H26 Q70 110 26 44Z" fill={sang > 0 ? "#E8402A" : "#8A2A20"} stroke={L} strokeWidth={4} />{[-14, 0, 14].map((c) => <path key={c} d={`M${c * 1.2 - 4} 44 Q${c * 4 - 4} 110 ${c * 1.2 - 4} 176`} stroke="#8A1A14" strokeWidth={2.4} fill="none" />)}<path d="M-26 176 H26 L30 190 H-30Z" fill={KIM} stroke={L} strokeWidth={3} />{[-16, 0, 16].map((c) => <path key={c} d={`M${c} 190 v34`} stroke={KIM} strokeWidth={4} />)}</g>; };
type DenP = { x0?: number; y0?: number; s?: number; g?: Gio; mo?: boolean; hien?: number };
/** ĐỀN NHÌN TỪ SÂN: mái ngói rêu, tường vôi cũ, ba cửa (giữa mở sáng nến), hiên hai cột, bậc tam cấp, đèn lồng. gốc (x0,y0) = góc trên trái vùng đền rộng 1000·s, cao ~1060·s; mặt sân ở y0 + 1060·s. mo: cửa giữa mở · hien: đèn hiên */
export const DenNgoai: React.FC<DenP> = ({ x0 = 0, y0 = 0, s = 1, g = "ngay", mo = true, hien = 0 }) => {
  const toi = g === "dem", tuong = toi ? "#5A5248" : g === "som" ? "#B8AC8C" : VOI, tuongD = toi ? "#403A32" : VOI_D, ngoi = toi ? "#2E2C2A" : "#6E6258", reu = toi ? "#2A3A2A" : REU;
  return <g transform={`translate(${x0} ${y0}) scale(${s})`} strokeLinejoin="round">
    {/* thân đền */}
    <rect x={0} y={480} width={1000} height={520} fill={tuong} stroke={L} strokeWidth={6} />{vach(9).map((_, i) => <path key={i} d={`M${40 + i * 110} 500 q10 120 -6 240 q8 100 4 180`} stroke={tuongD} strokeWidth={5} fill="none" opacity={0.5} />)}<path d="M0 860 Q500 880 1000 860 V1000 H0Z" fill={tuongD} opacity={0.45} />
    {/* cửa giữa mở, hai cửa bên đóng */}
    <rect x={390} y={560} width={220} height={440} fill={mo ? (toi ? "#E8A050" : "#8A5A3A") : "#4A3424"} stroke={L} strokeWidth={6} />{mo && <g><Quang x={500} y={800} r={300} k={toi ? 0.7 : 0.25} c="#FFB050" /><rect x={420} y={640} width={160} height={200} fill={SON} opacity={0.7} /><rect x={430} y={650} width={140} height={120} fill="#C84A2A" opacity={0.5} />{[470, 530].map((c) => <g key={c}><rect x={c - 5} y={700} width={10} height={40} fill="#C8282E" /><circle cx={c} cy={696} r={5} fill="#FFD27A" /></g>)}</g>}
    {!mo && <g><path d="M500 560 V1000" stroke={L} strokeWidth={5} />{[410, 510].map((c) => <rect key={c} x={c} y={600} width={80} height={160} fill="none" stroke="#2E2018" strokeWidth={4} />)}</g>}
    {[80, 720].map((c) => <g key={c}><rect x={c} y={600} width={200} height={400} fill="#4A3424" stroke={L} strokeWidth={6} /><path d={`M${c + 100} 600 V1000`} stroke={L} strokeWidth={4} />{[c + 20, c + 115].map((k) => <rect key={k} x={k} y={640} width={65} height={140} fill="none" stroke="#2E2018" strokeWidth={4} />)}</g>)}
    {/* mái ngói rêu */}
    <path d="M-90 500 Q500 470 1090 500 L980 250 Q500 220 20 250Z" fill={ngoi} stroke={L} strokeWidth={7} />
    {vach(22).map((_, i) => <path key={i} d={`M${60 + i * 42} 256 L${-30 + i * 52} 492`} stroke={toi ? "#1E1C1A" : "#4E4440"} strokeWidth={4} />)}{vach(6).map((_, i) => <path key={i} d={`M${20 + i * 12} ${290 + i * 36} Q500 ${270 + i * 36} ${980 - i * 12} ${290 + i * 36}`} stroke={toi ? "#1E1C1A" : "#4E4440"} strokeWidth={3} fill="none" />)}
    {vach(14).map((_, i) => <ellipse key={i} cx={60 + r01(i, 2) * 880} cy={300 + r01(i, 3) * 170} rx={30 + r01(i, 4) * 50} ry={14 + r01(i, 5) * 14} fill={reu} opacity={0.75} />)}
    <path d="M20 250 Q500 220 980 250" stroke={toi ? "#3A3634" : "#8A7A6A"} strokeWidth={14} fill="none" /><path d="M-90 500 Q-130 470 -140 420 M1090 500 Q1130 470 1140 420" stroke={toi ? "#2E2C2A" : "#6E6258"} strokeWidth={18} fill="none" strokeLinecap="round" />
    <path d="M470 236 Q500 196 530 236 L520 250 H480Z" fill={toi ? "#3A3634" : "#8A7A6A"} stroke={L} strokeWidth={4} />
    {/* mái hiên, hai cột, đèn lồng */}
    <path d="M-60 520 Q500 500 1060 520 L1040 580 Q500 560 -40 580Z" fill={ngoi} stroke={L} strokeWidth={6} />{vach(16).map((_, i) => <path key={i} d={`M${-20 + i * 70} 524 l-8 52`} stroke={toi ? "#1E1C1A" : "#4E4440"} strokeWidth={3} />)}
    {[130, 870].map((c) => <g key={c}><rect x={c - 26} y={570} width={52} height={430} fill={GO_D} stroke={L} strokeWidth={6} /><path d={`M${c - 10} 590 V980`} stroke={GO_S} strokeWidth={4} opacity={0.5} /><rect x={c - 36} y={990} width={72} height={24} fill="#7A7A74" stroke={L} strokeWidth={4} />{vach(5).map((_, k) => <circle key={k} cx={c} cy={660 + k * 70} r={7} fill="#C8B080" opacity={0.5} />)}<DenLong x={c + 60} y={580} s={0.6} sang={toi || hien > 0 ? 1 : 0} /></g>)}
    {/* nền hiên, bậc tam cấp */}
    <rect x={-40} y={1000} width={1080} height={26} fill="#9A9488" stroke={L} strokeWidth={5} />
    {[0, 1, 2].map((i) => <rect key={i} x={340 - i * 40} y={1026 + i * 18} width={320 + i * 80} height={18} fill={["#A8A49A", "#9A968C", "#8C887E"][i]} stroke={L} strokeWidth={4} />)}
    {/* chum nước, chổi, giá dép, lư đá */}
    <g transform="translate(40 1000)"><path d="M-40 0 Q-60 -90 -20 -130 H40 Q80 -90 60 0Z" fill="#5A4A3E" stroke={L} strokeWidth={5} /><ellipse cx={10} cy={-130} rx={30} ry={8} fill="#2A2420" stroke={L} strokeWidth={3} /></g>
    <g transform="translate(960 1000) rotate(-8)"><path d="M0 0 V-240" stroke="#B89A60" strokeWidth={8} /><path d="M-30 0 Q0 -40 30 0 Q0 20 -30 0Z" fill="#C8A860" stroke={L} strokeWidth={3} /></g>
    {hien > 0 && <Quang x={500} y={760} r={700} k={0.35 * hien} c="#FFB060" />}
    {toi && mo && <path d="M380 1000 L300 1300 H700 L620 1000Z" fill="#FFB860" opacity={0.14} />}
  </g>;
};
/** cổng đền: hai trụ gạch vôi, đèn lồng, bảng không chữ; gốc = giữa chân cổng, rộng 460·s */
export const CongDen: React.FC<{ x: number; y: number; s?: number; g?: Gio }> = ({ x, y, s = 1, g = "ngay" }) => { const toi = g === "dem"; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{[-1, 1].map((q) => <g key={q}><rect x={q * 200 - 44} y={-520} width={88} height={520} fill={toi ? "#5A5248" : VOI} stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M${q * 200 - 44} ${-470 + i * 60} h88`} stroke={toi ? "#403A32" : VOI_D} strokeWidth={3} />)}<path d={`M${q * 200 - 60} -520 H${q * 200 + 60} L${q * 200 + 44} -580 H${q * 200 - 44}Z`} fill={toi ? "#2E2C2A" : "#6E6258"} stroke={L} strokeWidth={5} /><DenLong x={q * 200} y={-600} s={0.55} sang={toi ? 1 : 0} /></g>)}<path d="M-160 -500 H160 V-440 H-160Z" fill={toi ? "#3A2A2A" : SON} stroke={L} strokeWidth={5} /><path d="M-120 -470 H120" stroke={KIM} strokeWidth={4} strokeDasharray="12 10" /></g>; };
/** đỉnh đá (lư hương đá) giữa sân: gốc = đáy */
export const DinhDa: React.FC<{ x: number; y: number; s?: number; khoi?: number }> = ({ x, y, s = 1, khoi = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-70 0 H70 L60 -30 H-60Z" fill="#7A7A74" stroke={L} strokeWidth={4} /><path d="M-50 -30 Q-80 -120 -40 -170 H40 Q80 -120 50 -30Z" fill="#8A8A84" stroke={L} strokeWidth={5} /><ellipse cy={-170} rx={44} ry={12} fill="#5A5A54" stroke={L} strokeWidth={3} />{[-30, 30].map((c) => <path key={c} d={`M${c} -100 q${c * 0.6} -20 ${c * 0.5} -60`} stroke="#5A5A54" strokeWidth={8} fill="none" />)}{khoi > 0 && [-8, 6].map((c, i) => <path key={c} d={`M${c} -176 q${Math.sin(f / 16 + i) * 14} -50 ${Math.sin(f / 23 + i) * 8} -110`} stroke="#E8ECF0" strokeWidth={3} fill="none" opacity={0.35 * khoi} />)}</g>; };

/* ---------- TRONG CUNG ---------- */
/** bát hương lớn: gốc = đáy; n = số chân nhang cũ, moi = 3 nén mới đang cháy, khoi: khói */
export const BatHuong: React.FC<{ x: number; y: number; s?: number; n?: number; moi?: boolean; khoi?: number }> = ({ x, y, s = 1, n = 14, moi, khoi = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  {vach(n).map((_, i) => <path key={i} d={`M${-40 + r01(i, 2) * 80} -90 l${(r01(i, 3) - 0.5) * 30} -${90 + r01(i, 4) * 60}`} stroke="#9A2A2A" strokeWidth={3} />)}
  {moi && [-14, 0, 14].map((c, i) => <g key={c}><path d={`M${c} -90 l${c * 0.3} -150`} stroke="#B8282A" strokeWidth={4} /><circle cx={c * 1.3} cy={-242} r={4} fill="#FF7A3A" /><path d={`M${c * 1.3} -248 q${Math.sin(f / 13 + i) * 18} -50 ${Math.sin(f / 19 + i) * 8} -120`} stroke="#E8ECF0" strokeWidth={3} fill="none" opacity={0.4 * khoi} /></g>)}
  <path d="M-80 0 Q-96 -60 -60 -96 H60 Q96 -60 80 0Z" fill="#B8862E" stroke={L} strokeWidth={5} /><ellipse cy={-96} rx={60} ry={14} fill="#6A6058" stroke={L} strokeWidth={4} /><path d="M-60 -50 Q0 -70 60 -50" stroke="#E8C870" strokeWidth={4} fill="none" /><circle cy={-40} r={14} fill="#E8C870" stroke="#8A6A1E" strokeWidth={2} />{[-70, 70].map((c) => <path key={c} d={`M${c} -60 q${c * 0.4} -10 ${c * 0.3} -40`} stroke="#B8862E" strokeWidth={8} fill="none" strokeLinecap="round" />)}
</g>; };
/** bát nhang nhỏ phủ khăn đỏ, buộc dây vàng (lễ đội bát nhang): gốc = đáy, rộng ~120·s */
export const BatNhangKhan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-50 0 Q-60 -40 -40 -70 H40 Q60 -40 50 0Z" fill="#B8862E" stroke={L} strokeWidth={4} /><path d="M-64 -56 Q-70 -110 0 -118 Q70 -110 64 -56 Q50 -30 60 -4 Q0 8 -60 -4 Q-50 -30 -64 -56Z" fill={DO_KHAN} stroke={L} strokeWidth={4} /><path d="M-50 -90 Q0 -102 50 -90" stroke="#8A1612" strokeWidth={3} fill="none" /><path d="M-62 -40 Q0 -28 62 -40" stroke={KIM} strokeWidth={5} fill="none" /><path d="M56 -40 q10 10 4 28 M60 -42 q16 4 18 22" stroke={KIM} strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
/** đĩa xôi trắng trên đĩa sứ: gốc = giữa đáy đĩa, rộng ~260·s */
export const DiaXoi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={130} ry={30} fill="#F2F0EA" stroke={L} strokeWidth={4} /><ellipse rx={110} ry={22} fill="none" stroke="#9AB8D0" strokeWidth={3} /><path d="M-90 -8 Q-96 -70 -40 -84 Q0 -96 40 -84 Q96 -70 90 -8 Q0 8 -90 -8Z" fill="#F6F2E8" stroke={L} strokeWidth={4} />{vach(26).map((_, i) => <circle key={i} cx={-70 + r01(i, 2) * 140} cy={-20 - r01(i, 3) * 54} r={4} fill="#FFFDF6" stroke="#D8D0C0" strokeWidth={1} />)}<path d="M-30 -60 Q0 -70 30 -60" stroke="#E8C870" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
/** phong bì dày tiền mặt (nhiều tờ thò mép): gốc = tâm, rộng 300·s */
export const PhongBiDay: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-150 -70 Q0 -96 150 -70 V96 H-150Z" fill="#D8CDB4" stroke={L} strokeWidth={6} transform="translate(8 10)" />{vach(5).map((_, i) => <rect key={i} x={-120 + i * 4} y={-96 - i * 5} width={230} height={40} rx={3} fill="#7EB8C8" stroke={L} strokeWidth={3} />)}<path d="M-150 -90 H150 V90 H-150Z" fill="#F6F2E4" stroke={L} strokeWidth={6} /><path d="M-150 -90 L0 6 L150 -90" fill="none" stroke="#C8BC9E" strokeWidth={5} /><path d="M-150 90 Q0 70 150 90" stroke="#C8BC9E" strokeWidth={3} fill="none" /></g>;
/** tập giấy bệnh viện (giấy ra viện, phiếu kết quả, dấu đỏ): gốc = giữa, rộng ~480·s */
export const GiayBV: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  {[[14, -10, 6], [8, -4, 3]].map(([dx, dy, rr], i) => <rect key={i} x={-240 + dx} y={-320 + dy} width={480} height={640} fill="#EEEAE0" stroke={L} strokeWidth={4} transform={`rotate(${rr})`} />)}
  <rect x={-240} y={-320} width={480} height={640} fill="#F8F6F0" stroke={L} strokeWidth={4} />
  <Chu x={0} y={-262} s={24} c="#2A3A6A" b={700} a="middle" w={360}>SỞ Y TẾ · BỆNH VIỆN ĐA KHOA</Chu><Chu x={0} y={-200} s={40} c="#1E1E22" b={900} a="middle" w={300}>GIẤY RA VIỆN</Chu>
  {["Họ tên: Nguyễn Văn Tài · 48 tuổi", "Chẩn đoán: ………………………", "Điều trị: 6 đợt · hết phác đồ", "Hướng xử trí: về nhà, theo dõi,", "tái khám khi cần"].map((t, i) => <Chu key={i} x={-210} y={-130 + i * 54} s={24} c="#2A2A3A" b={i === 2 ? 700 : 500} w={t.length > 30 ? 400 : undefined}>{t}</Chu>)}
  <g transform="translate(130 230) rotate(-12)"><circle r={54} fill="none" stroke="#C8201C" strokeWidth={4} opacity={0.8} /><circle r={42} fill="none" stroke="#C8201C" strokeWidth={2} opacity={0.8} /><path d="M-30 -4 h60 M-24 10 h48" stroke="#C8201C" strokeWidth={4} opacity={0.6} /></g>
  <path d="M-200 250 q30 -20 60 0 q20 14 50 -6" stroke="#2A3A6A" strokeWidth={3} fill="none" />
</g>;
/** tờ giấy xé từ sổ, chữ viết tay ghi tên một thầy và tiền mở phủ: gốc = giữa, rộng ~400·s */
export const ToGiayThay: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <path d="M-200 -260 l12 -8 l10 8 l12 -8 l10 8 l12 -8 l10 8 l12 -8 l10 8 l12 -8 l10 8 l12 -8 l10 8 l12 -8 l10 8 l12 -8 l10 8 l12 -8 l10 8 l12 -8 l10 8 l12 -8 l10 8 l12 -8 l10 8 l12 -8 l10 8 l12 -8 V260 H-200Z" fill="#F4EFE2" stroke={L} strokeWidth={4} />
  {vach(9).map((_, i) => <path key={i} d={`M-180 ${-180 + i * 52} H180`} stroke="#C8D4E0" strokeWidth={2} />)}
  {["Thầy Hạnh – xóm Chùa", "phán: căn Cô Bé", "mở phủ 120 triệu", "lễ ba ngày", "(bớt được 20)"].map((t, i) => <Chu key={i} x={-170} y={-150 + i * 72} s={34} c="#1E2A6A" b={i === 2 ? 800 : 600} n w={t.length > 15 ? 330 : undefined}>{t}</Chu>)}
  <ellipse cx={0} cy={6} rx={170} ry={36} fill="none" stroke="#C8201C" strokeWidth={4} transform="rotate(-3)" />
</g>;
/** nến đỏ trên đế đồng, k = độ sáng ngọn (1 thường, 2 vụt sáng gấp đôi): gốc = đáy */
export const NenDo: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => { const f = useCurrentFrame(), a = Math.sin(f / 3 + x) * 3; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><Quang x={0} y={-130} r={160 * Math.sqrt(k)} k={0.8 * Math.min(1.2, k)} c="#FFB060" /><path d="M-30 0 H30 L20 -24 H-20Z" fill="#B8862E" stroke={L} strokeWidth={4} /><rect x={-11} y={-100} width={22} height={76} fill="#C8282E" stroke={L} strokeWidth={4} /><path d="M-11 -100 q6 8 0 16 M11 -96 q-6 10 0 20" stroke="#E8505A" strokeWidth={3} fill="none" /><path d={`M0 -104 q${-9 * k + a} ${-22 * k} 0 ${-46 * k} q${9 * k - a} ${22 * k} 0 ${46 * k}Z`} fill="#FFD27A" stroke="#E8A040" strokeWidth={2} /><path d={`M0 -108 q${-4 + a * 0.4} ${-12 * k} 0 ${-24 * k} q${4 - a * 0.4} ${12 * k} 0 ${24 * k}Z`} fill="#FFF6D0" /></g>; };
/** khám thờ Tam tòa Thánh Mẫu: ba tượng ngồi áo đỏ, xanh, trắng (mặt nhỏ, không rõ nét), mũ, rèm vén; gốc = giữa đáy khám, rộng ~560·s */
export const KhamMau: React.FC<{ x: number; y: number; s?: number; xua?: boolean }> = ({ x, y, s = 1, xua }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M-280 0 V-420 Q-280 -500 -200 -520 H200 Q280 -500 280 -420 V0Z" fill={GO_D} stroke={L} strokeWidth={6} /><rect x={-250} y={-470} width={500} height={470} fill="#4A0E0A" stroke={KIM} strokeWidth={5} />
  <Quang x={0} y={-260} r={300} k={0.5} c="#FFB060" />
  {[[-150, "#2E8A4A", 0.86], [0, "#C8241E", 1], [150, "#E8E4DA", 0.86]].map(([cx, c, k], i) => <g key={i} transform={`translate(${cx} ${-40}) scale(${k})`}><path d="M-70 0 Q-80 -90 -50 -150 H50 Q80 -90 70 0Z" fill={c as string} stroke={L} strokeWidth={4} /><path d="M-40 -150 Q-44 -200 0 -210 Q44 -200 40 -150Z" fill="#E8C8A8" stroke={L} strokeWidth={3} /><path d="M-48 -196 Q-50 -250 0 -256 Q50 -250 48 -196 Q0 -210 -48 -196Z" fill={KIM} stroke={L} strokeWidth={3} /><path d="M-30 -246 Q0 -280 30 -246" stroke={KIM} strokeWidth={5} fill="none" /><path d="M-50 -90 Q0 -70 50 -90" stroke={KIM} strokeWidth={3} fill="none" /></g>)}
  {[-1, 1].map((q) => <path key={q} d={`M${q * 250} -470 Q${q * 190} -300 ${q * 236} -120 Q${q * 262} -300 ${q * 262} -470Z`} fill={xua ? "#A8842E" : "#E8B84A"} stroke={L} strokeWidth={4} />)}
  <path d="M-250 -470 Q0 -500 250 -470" stroke={KIM} strokeWidth={8} fill="none" />
</g>;
/** ban thờ chính sơn son: gốc = giữa mép trước mặt ban, rộng ~760·s; trên ban: bát hương (moi: ba nén mới), hai nến, lọ hoa, mâm quả, chén nước, đèn dầu */
export const BanTho: React.FC<{ x: number; y: number; s?: number; moi?: boolean; xua?: boolean; nenK?: number }> = ({ x, y, s = 1, moi, xua, nenK = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <rect x={-380} y={-660} width={760} height={660} fill={xua ? "#7A2A1E" : SON} stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <path key={i} d={`M${-360 + i * 120} -640 V-20`} stroke={SON_D} strokeWidth={6} />)}
  <KhamMau x={0} y={-330} s={0.78} xua={xua} />
  <path d="M-410 -60 H410 L394 0 H-394Z" fill={SON} stroke={L} strokeWidth={6} /><rect x={-410} y={-110} width={820} height={52} fill={KIM} stroke={L} strokeWidth={5} />{vach(10).map((_, i) => <path key={i} d={`M${-380 + i * 84} -100 q20 -14 40 0 q-20 14 -40 0`} fill="#B8862E" stroke="none" />)}
  <path d="M-394 -20 H394 L380 60 H-380Z" fill={SON_D} stroke={L} strokeWidth={5} />
  <BatHuong x={0} y={-110} s={0.95} moi={moi} />
  {[-230, 230].map((c) => <NenDo key={c} x={c} y={-110} s={0.95} k={nenK} />)}
  <g transform="translate(-320 -110)"><path d="M-24 0 Q-36 -60 -14 -90 H14 Q36 -60 24 0Z" fill="#3A6A9A" stroke={L} strokeWidth={4} /><path d="M-8 -90 V-140 M8 -90 V-150 M0 -90 V-160" stroke="#3A7A3A" strokeWidth={4} />{[[-14, -150], [10, -160], [0, -172]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={12} fill={["#F2C23C", "#E8A020", "#F2C23C"][i]} stroke={L} strokeWidth={2} />)}</g>
  <g transform="translate(320 -110)"><path d="M-70 0 L-60 -24 H60 L70 0Z" fill={KIM} stroke={L} strokeWidth={3} />{vach(6).map((_, k) => <circle key={k} cx={-36 + (k % 3) * 36} cy={-44 - Math.floor(k / 3) * 30} r={19} fill={["#E8A020", "#5AA040", "#F2D23A", "#E04A2A", "#F4F0E0", "#C8A040"][k]} stroke={L} strokeWidth={2.4} />)}</g>
  {[-110, -70, -30].map((c) => <path key={c} d={`M${c + 60} -110 l3 -22 h18 l3 22Z`} fill="#F4F2EA" stroke={L} strokeWidth={2.4} />)}
  <DenDau x={150} y={-110} s={0.55} k={0.5} />
</g>;
/** ban Cô nhỏ bên cạnh: khám nhỏ hoa, quạt, hai nến đỏ (nenK = độ sáng ngọn, điềm 2 vụt gấp đôi); gốc = giữa mép trước, rộng ~360·s */
export const BanCo: React.FC<{ x: number; y: number; s?: number; nenK?: number }> = ({ x, y, s = 1, nenK = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <rect x={-180} y={-420} width={360} height={420} fill={SON} stroke={L} strokeWidth={5} /><path d="M-180 -400 H180 V-110 H-180Z" fill="#4A0E0A" stroke={KIM} strokeWidth={4} />
  <path d="M-110 -120 Q-120 -230 -70 -290 H70 Q120 -230 110 -120Z" fill="#E890B0" stroke={L} strokeWidth={3} /><path d="M-40 -290 Q-44 -340 0 -346 Q44 -340 40 -290Z" fill="#E8C8A8" stroke={L} strokeWidth={3} /><path d="M-44 -336 Q0 -372 44 -336 Q0 -350 -44 -336Z" fill="#E86A9A" stroke={L} strokeWidth={3} />
  {[-1, 1].map((q) => <path key={q} d={`M${q * 180} -400 Q${q * 140} -300 ${q * 170} -140 Q${q * 188} -300 ${q * 188} -400Z`} fill="#E8B84A" stroke={L} strokeWidth={3} />)}
  <path d="M-200 -60 H200 L190 0 H-190Z" fill={SON} stroke={L} strokeWidth={5} /><rect x={-200} y={-100} width={400} height={44} fill={KIM} stroke={L} strokeWidth={4} />
  {[-120, 120].map((c) => <NenDo key={c} x={c} y={-100} s={0.8} k={nenK} />)}
  <g transform="translate(0 -100)"><path d="M-40 0 Q-44 -40 0 -44 Q44 -40 40 0Z" fill="#B8862E" stroke={L} strokeWidth={3} />{[-10, 0, 10].map((c) => <path key={c} d={`M${c} -44 l${c * 0.2} -70`} stroke="#B8282A" strokeWidth={3} />)}</g>
  <g transform="translate(60 -160) rotate(-20)"><path d="M0 0 L-60 -90 Q0 -120 60 -90Z" fill="#F2D8E8" stroke={L} strokeWidth={3} />{[-40, -20, 0, 20, 40].map((c) => <path key={c} d={`M0 0 L${c} -96`} stroke="#C8A0B8" strokeWidth={2} />)}</g>
</g>;
/** cờ ngũ sắc treo tường, chuông, mõ, trống con: đồ cung bày bên trái */
export const DoCung: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  {["#D8282A", "#F2C230", "#2E8A4A", "#2E6AC8", "#F4F2EA"].map((c, i) => <path key={c} d={`M${i * 44} -400 L${i * 44 + 36} -400 L${i * 44 + 18} -260Z`} fill={c} stroke={L} strokeWidth={3} />)}
  <g transform="translate(60 -120)"><path d="M-50 0 Q-60 -70 -30 -100 H30 Q60 -70 50 0Z" fill="#B8862E" stroke={L} strokeWidth={4} /><path d="M-10 -100 V-130 H10 V-100" fill="none" stroke={L} strokeWidth={4} /><path d="M-40 -30 H40" stroke="#8A6A1E" strokeWidth={3} /></g>
  <g transform="translate(180 -40)"><path d="M-60 0 Q-70 -50 -40 -80 Q0 -100 40 -80 Q70 -50 60 0Z" fill="#8A5A2E" stroke={L} strokeWidth={4} /><path d="M-40 -40 Q0 -20 40 -40" stroke="#4A2A10" strokeWidth={5} fill="none" /><path d="M50 -60 l40 -40" stroke="#6A4A2A" strokeWidth={6} strokeLinecap="round" /></g>
  <g transform="translate(300 -20)"><path d="M-60 0 V-110 H60 V0Z" fill={SON} stroke={L} strokeWidth={4} /><ellipse cy={-110} rx={60} ry={16} fill="#EAD7AE" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <circle key={i} cx={-50 + i * 20} cy={-106} r={3} fill={KIM} />)}</g>
</g>;
/** rương gỗ khăn áo hầu xếp chồng bên phải: gốc = giữa đáy */
export const RuongAo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-130} y={-140} width={260} height={140} fill={GO_D} stroke={L} strokeWidth={5} /><path d="M-130 -140 L-110 -170 H110 L130 -140Z" fill={GO} stroke={L} strokeWidth={4} /><rect x={-12} y={-120} width={24} height={30} fill={KIM} stroke={L} strokeWidth={2} />{["#C8241E", "#2E8A4A", "#E8E4DA", "#E8C24A"].map((c, i) => <path key={c} d={`M${-100 + i * 6} ${-170 - i * 26} H${100 - i * 6} V${-150 - i * 26} H${-100 + i * 6}Z`} fill={c} stroke={L} strokeWidth={3} />)}</g>;
type GianP = { ngay?: boolean; som?: boolean; ghe?: "phu" | "lat" | "khong" | "an"; gheSang?: number; gheRung?: number; nenCo?: number; moi?: boolean; xua?: boolean; mo?: number };
/** GIAN CUNG nhìn thẳng ban thờ: tường vôi cũ, hoành phi chạm (không chữ), hai cột, ban thờ chính giữa (chân ban y=1150), CÁI GHẾ cạnh cung bên TRÁI (x≈190, chân y≈1420),
 *  ban Cô bên phải (x≈930), đồ cung trái, rương áo phải, nền gạch đỏ, chiếu hoa (người ngồi chiếu y≈1500–1650). ngay: nắng xiên qua cửa · xua: hồi tưởng (ít đồ, đèn dầu) */
export const Gian: React.FC<GianP> = ({ ngay, som, ghe = "phu", gheSang = 0, gheRung = 0, nenCo = 1, moi, xua, mo }) => {
  const f = useCurrentFrame(), toi = !ngay && !som, tuong = xua ? "#8A7A5A" : toi ? "#5A4A3A" : som ? "#A89A78" : "#B8A880";
  return <g strokeLinejoin="round" opacity={mo}>
    <rect x={-300} y={-300} width={1680} height={1460} fill={tuong} />{vach(8).map((_, i) => <path key={i} d={`M${-200 + i * 190} -300 q12 300 -8 700 q10 300 4 760`} stroke="#000" strokeOpacity={0.1} strokeWidth={8} fill="none" />)}
    {/* hoành phi chạm hoa lá, không chữ; hai cột */}
    <path d="M120 60 H960 V240 H120Z" fill={GO_D} stroke={L} strokeWidth={6} /><rect x={140} y={80} width={800} height={140} fill={SON_D} stroke={KIM} strokeWidth={4} />{vach(9).map((_, i) => <path key={i} d={`M${190 + i * 80} 150 q20 -40 40 0 q-20 40 -40 0`} fill="none" stroke={KIM} strokeWidth={3} />)}
    {[-140, 1220].map((c) => <g key={c}><rect x={c - 40} y={-300} width={80} height={1460} fill={GO_D} stroke={L} strokeWidth={6} /><path d={`M${c - 14} -300 V1160`} stroke={GO_S} strokeWidth={5} opacity={0.4} /></g>)}
    {!xua && <g><DoCung x={-60} y={1150} s={0.9} /><RuongAo x={1060} y={1150} s={0.9} /></g>}
    {xua && <g transform="translate(-40 1150)"><path d="M0 0 V-300" stroke={GO_D} strokeWidth={10} /><DenDau x={0} y={-300} s={0.8} /></g>}
    <BanTho x={540} y={1150} s={0.88} moi={moi} xua={xua} />
    {!xua && <BanCo x={940} y={1180} s={0.72} nenK={nenCo} />}
    {/* nền gạch đỏ, chiếu */}
    <path d="M-300 1150 H1380 V2300 H-300Z" fill={toi ? "#5A3A2E" : "#9A5A42"} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1176 + i * i * 8} H1380`} stroke="#000" strokeOpacity={0.14} strokeWidth={4} />)}{vach(9).map((_, i) => <path key={i} d={`M${-100 + i * 160} 1150 L${-460 + i * 250} 2300`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}
    <Chieu q={[[260, 1260], [820, 1260], [1080, 1800], [0, 1800]]} n={14} v={SON} c={xua ? "#C8B080" : "#D8BC7A"} />
    {ghe !== "an" && <Ghe x={190} y={1420} s={0.62} vai={ghe} sang={gheSang} xua={xua} rung={gheRung} />}
    {/* đèn lồng hai bên, ánh nến */}
    {!xua && [30, 1050].map((c) => <DenLong key={c} x={c} y={240} s={0.7} sang={toi ? 0.8 : 0} />)}
    {toi && <Quang x={540} y={900} r={820} k={0.3} c="#FF9A3A" />}
    {(ngay || som) && <path d="M-300 400 L600 1300 L1380 2300 H-300Z" fill={som ? "#D8E4F0" : "#FFF2C8"} opacity={som ? 0.1 : 0.14} />}
    {(ngay || som) && vach(18).map((_, i) => <circle key={i} cx={100 + r01(i, 2) * 700 + Math.sin(f / 30 + i) * 6} cy={500 + r01(i, 3) * 900 + ((f * 0.4 + i * 40) % 300)} r={2 + r01(i, 4) * 2} fill="#FFF8E0" opacity={0.5} />)}
  </g>;
};
/** CUNG NHÌN RA CỬA (từ phía ban thờ): tường trước có cửa giữa (x 340..740, ngưỡng gỗ y≈1310), ngoài là hiên, mưa, sân; đèn lồng hai bên cửa.
 *  mua: mưa ngoài · xe: thấy xe ở sân · hienNguoi: không vẽ người (vẽ ở cảnh) · g: giờ */
export const CungCua: React.FC<{ g?: Gio; mua?: boolean; xe?: boolean; xeDen?: number; sang?: number }> = ({ g = "dem", mua, xe, xeDen = 1, sang = 0.8 }) => {
  const toi = g === "dem";
  return <g strokeLinejoin="round">
    {/* ngoài cửa: trời, sân, xe */}
    <Troi g={toi ? "dem" : g} y={1150} mx={300} my={200} />{toi && <rect x={-300} y={-300} width={1680} height={1500} fill="#0A0E1C" opacity={0.5} />}
    <Doi y={1000} g={g} /><rect x={-300} y={1000} width={1680} height={1400} fill={toi ? "#2A2E34" : "#8A8478"} />
    {xe && <Xe16 x={700} y={1230} s={0.46} den={toi ? xeDen : 0} uot={mua} />}
    {/* hiên: cột, bậc xuống sân */}
    {[120, 960].map((c) => <rect key={c} x={c - 24} y={300} width={48} height={1000} fill={GO_D} stroke={L} strokeWidth={5} />)}
    <rect x={-300} y={1250} width={1680} height={60} fill="#9A9488" stroke={L} strokeWidth={5} />
    {mua && <g><Mua k={0.7} o={0.3} /><Bat y={1150} n={14} /></g>}
    {/* tường trước, cửa giữa, ngưỡng gỗ */}
    <path d="M-300 -300 H1380 V2300 H-300Z M340 320 H740 V1310 H340Z" fill={toi ? "#4A3C30" : "#A89878"} fillRule="evenodd" stroke="none" />
    <rect x={320} y={300} width={440} height={1030} fill="none" stroke={GO_D} strokeWidth={28} /><rect x={320} y={1290} width={440} height={44} fill={GO} stroke={L} strokeWidth={5} /><path d="M330 1300 H750" stroke={GO_S} strokeWidth={4} opacity={0.6} />
    {[-1, 1].map((q) => <path key={q} d={`M${540 + q * 220} 320 L${540 + q * 300} 290 V1330 L${540 + q * 220} 1310Z`} fill={GO_D} stroke={L} strokeWidth={4} />)}
    {[240, 840].map((c) => <DenLong key={c} x={c} y={380} s={0.8} sang={toi ? 1 : 0} />)}
    <path d="M-300 -300 H1380 V300 H-300Z" fill={GO_D} opacity={0.5} /><path d="M-300 280 H1380" stroke={GO_D} strokeWidth={30} />
    {/* nền gạch trong cung tới mép khung */}
    <path d="M-300 1330 H1380 V2300 H-300Z" fill={toi ? "#5A3A2E" : "#9A5A42"} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1360 + i * i * 10} H1380`} stroke="#000" strokeOpacity={0.14} strokeWidth={4} />)}
    <Chieu q={[[200, 1480], [880, 1480], [1180, 2300], [-100, 2300]]} n={14} v={SON} c="#D8BC7A" />
    {toi && <Quang x={540} y={1900} r={900} k={sang * 0.45} c="#FF9A3A" />}
  </g>;
};
/* ---------- ĐIỆN THOẠI ---------- */
/** điện thoại dọc, màn hình tự vẽ (không logo): man = "bai" bài chia sẻ ảnh cổng đền chụp lén · "clip" clip bạn hầu áo xanh lộc đầy · "binhluan" bình luận mới dưới bài; gốc = giữa, rộng 320·s cao 660·s */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; man: "bai" | "clip" | "binhluan"; sang?: boolean; ngon?: string }> = ({ x, y, s = 1, r = 0, man, sang = true, ngon }) => {
  const f = useCurrentFrame(), id = useUid();
  const xem = 2000 + Math.floor(f * 1.7), tim = 1800 + Math.floor(f * 0.9);
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    {sang && <Quang x={0} y={0} r={520} k={0.35} c="#C8DCFF" />}
    <rect x={-160} y={-330} width={320} height={660} rx={34} fill="#1A1C22" stroke={L} strokeWidth={6} /><rect x={-146} y={-310} width={292} height={620} rx={14} fill="#F4F4F2" />
    <defs><clipPath id={`${id}c`}><rect x={-146} y={-310} width={292} height={620} rx={14} /></clipPath></defs>
    <g clipPath={`url(#${id}c)`}>
      <rect x={-146} y={-310} width={292} height={40} fill="#F4F4F2" /><Chu x={-130} y={-283} s={16} b={700} c="#222">21:40</Chu><path d="M96 -290 h14 M114 -290 h8 M126 -294 h12 v8 h-12z" stroke="#222" strokeWidth={3} fill="none" />
      {man !== "clip" && <g>
        {/* bài chia sẻ: avatar, tên, nhóm, chữ, ảnh cổng đền chụp lén nghiêng */}
        <rect x={-146} y={-270} width={292} height={40} fill="#E8EAF0" /><Chu x={0} y={-243} s={16} b={800} c="#2A3A6A" a="middle">Nhóm · Căn đồng số lính</Chu>
        <circle cx={-110} cy={-196} r={22} fill="#C8A078" stroke={L} strokeWidth={2} /><path d="M-124 -204 Q-110 -224 -96 -204 Q-110 -196 -124 -204Z" fill="#3A2A22" />
        <Chu x={-80} y={-202} s={17} b={800} c="#1E1E22">Lệ Thu</Chu><Chu x={-80} y={-182} s={13} b={500} c="#6A7078">3 ngày · Công khai</Chu>
        {["Thầy già ở đây xem căn", "chuẩn lắm, không lấy tiền.", "Đền nhỏ ở chân đồi, mình", "đi đúng một lần là biết", "căn mình ở đâu. Ai cần", "mình chỉ đường cho…"].map((t, i) => <Chu key={i} x={-134} y={-150 + i * 24} s={17} b={i < 2 ? 700 : 500} c="#1E1E22" w={t.length > 22 ? 268 : undefined}>{t}</Chu>)}
        <g transform="translate(0 56) rotate(-5)"><rect x={-130} y={-50} width={260} height={110} fill="#8A9AA8" stroke={L} strokeWidth={2} />
          <path d="M-130 20 Q0 10 130 20 V60 H-130Z" fill="#6A6A60" /><path d="M-30 -20 H30 V60 H-30Z" fill="#B8AC8C" /><path d="M-40 -20 H40 L30 -36 H-30Z" fill="#5A5048" /><path d="M-20 0 H20 V60 H-20Z" fill="#C86A3A" />
          <path d="M-130 -50 Q-60 -30 -100 60 M130 -50 Q60 -20 100 60" stroke="#4A5A3A" strokeWidth={22} fill="none" opacity={0.8} /><rect x={-130} y={-50} width={260} height={110} fill="#000" opacity={0.18} /></g>
        <Chu x={-134} y={150} s={14} b={600} c="#6A7078">❤️ 👍 {tim.toLocaleString("vi-VN")} · 318 bình luận · {xem.toLocaleString("vi-VN")} chia sẻ</Chu><path d="M-146 164 H146" stroke="#D8DCE2" strokeWidth={2} />
        {man === "bai" && <g>{["Thích", "Bình luận", "Chia sẻ"].map((t, i) => <Chu key={t} x={-90 + i * 90} y={192} s={15} b={700} c="#4A5068" a="middle">{t}</Chu>)}
          <rect x={-146} y={210} width={292} height={100} fill="#F4F4F2" /><circle cx={-116} cy={246} r={16} fill="#8AA0C0" /><rect x={-92} y={228} width={200} height={50} rx={14} fill="#E4E8EE" /><Chu x={-80} y={250} s={13} b={600} c="#1E1E22">Cho mình xin địa chỉ với</Chu><Chu x={-80} y={268} s={12} b={500} c="#6A7078">2 ngày · Thích · Trả lời</Chu></g>}
        {man === "binhluan" && <g>
          <circle cx={-116} cy={200} r={16} fill="#B8A090" /><rect x={-92} y={182} width={232} height={100} rx={14} fill="#E4E8EE" /><Chu x={-80} y={204} s={14} b={800} c="#1E1E22">Hùng Phát</Chu>
          {["Lên rồi, thầy già bảo", "không có căn, mất công", "một đêm."].map((t, i) => <Chu key={i} x={-80} y={226 + i * 20} s={15} b={600} c="#1E1E22">{t}</Chu>)}
          <Chu x={-80} y={298} s={12} b={500} c="#6A7078">Vừa xong · Thích · Trả lời</Chu><rect x={126} y={262} width={28} height={16} rx={8} fill="#FFF" stroke="#C8CCD4" strokeWidth={1.4} /><Chu x={140} y={274} s={10} b={700} c="#E0402A" a="middle">14</Chu></g>}
      </g>}
      {man === "clip" && <g>
        <rect x={-146} y={-270} width={292} height={580} fill="#2A1A1E" />
        {/* khung clip: thanh đồng áo xanh múa, lộc tung, khách đông giơ điện thoại */}
        <rect x={-146} y={-270} width={292} height={420} fill="#5A2A24" /><Quang x={0} y={-80} r={220} k={0.6} c="#FF9A3A" /><rect x={-146} y={-270} width={292} height={60} fill="#8A1E16" />{vach(5).map((_, i) => <circle key={i} cx={-100 + i * 50} cy={-240} r={10} fill="#E8C24A" />)}
        <g transform={`translate(0 20) rotate(${Math.sin(f / 6) * 6})`}><path d="M-40 0 Q-46 -120 -24 -180 H24 Q46 -120 40 0Z" fill="#2E8A4A" stroke={L} strokeWidth={2.4} /><path d="M-24 -170 Q-48 -200 -70 -230 M24 -170 Q48 -200 70 -230" stroke="#2E8A4A" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cy={-200} r={22} fill="#E8C09C" stroke={L} strokeWidth={2} /><path d="M-24 -210 Q0 -240 24 -210Z" fill="#2E8A4A" stroke={L} strokeWidth={2} />{[-70, 70].map((c) => <path key={c} d={`M${c} -232 q${c * 0.2} -30 ${c * 0.1} -50`} stroke="#FF7A3A" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>
        {vach(12).map((_, i) => { const t = (f / 30 + r01(i, 3)) % 1; return <rect key={i} x={-120 + r01(i, 2) * 240} y={-200 + t * 300} width={16} height={9} fill={i % 2 ? "#7EB8C8" : "#E8C24A"} transform={`rotate(${t * 300 + i * 40} ${-112 + r01(i, 2) * 240} ${-196 + t * 300})`} />; })}
        {vach(9).map((_, i) => <g key={i}><ellipse cx={-130 + i * 34} cy={120} rx={22} ry={40} fill="#2A1A1A" /><circle cx={-130 + i * 34} cy={70} r={16} fill="#3A2A28" />{i % 2 === 0 && <rect x={-138 + i * 34} y={38} width={14} height={24} rx={3} fill="#1A1A22" stroke="#8AA0C0" strokeWidth={1.4} />}</g>)}
        <rect x={-146} y={150} width={292} height={160} fill="#1A1A1E" /><Chu x={-130} y={184} s={16} b={800} c="#F4F4F2">Hầu tạ cuối năm 🌸 lộc Cô</Chu><Chu x={-130} y={208} s={13} b={500} c="#B8BCC8">♥ 41,2 nghìn · 2.306 bình luận</Chu>
        <rect x={-130} y={226} width={260} height={6} rx={3} fill="#4A4A52" /><rect x={-130} y={226} width={100 + (f % 120)} height={6} rx={3} fill="#F4F4F2" /><path d="M-130 262 l0 -26 l24 13z" fill="#F4F4F2" /><Chu x={-96} y={260} s={13} b={600} c="#B8BCC8">1:48 / 4:30</Chu>
      </g>}
    </g>
    <path d="M-40 -318 H40" stroke="#333" strokeWidth={4} strokeLinecap="round" />
    {/* ngón cái ôm mép trái máy (màu da = ngon): nằm trên viền, không lấn vào màn hình (x ≥ −146) */}
    {ngon && <path d="M-150 262 Q-208 250 -204 160 Q-200 86 -176 50 Q-156 32 -150 72Z" fill={ngon} stroke={L} strokeWidth={3} strokeLinejoin="round" />}
  </g>;
};
/** bàn tay từ mép khung vào: gốc = chỗ cầm, r = góc cánh tay (0: tay từ dưới lên), ao = màu tay áo. Cầm điện thoại: vẽ Tay TRƯỚC DienThoai (ngón cái của Tay khuất sau máy) rồi dùng prop ngon của DienThoai cho ngón ôm mép máy */
export const Tay: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string; children?: React.ReactNode; gay?: boolean }> = ({ x, y, s = 1, r = 0, da = "#C9A07A", ao = "#6A4A32", children, gay }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-70 160 L-80 900 H80 L70 160Z" fill={ao} stroke={L} strokeWidth={7} />
    <path d="M-60 170 Q-80 60 -40 0 Q0 -20 30 0 Q70 60 60 170Z" fill={da} stroke={L} strokeWidth={7} />
    <path d="M-40 4 Q-50 -40 -20 -46 Q0 -40 0 -10 M0 -10 Q4 -60 30 -56 Q50 -40 30 0" fill={da} stroke={L} strokeWidth={6} />
    {gay && <g stroke={L} strokeWidth={2.4} fill="none" opacity={0.5}><path d="M-30 40 q10 20 0 50 M10 30 q10 24 0 60 M-50 90 q20 6 40 0" /></g>}
    {children}
  </g>
);
/** nhịp "mưa nhỏ dần": k giảm theo khung */
export const muaDan = (f: number) => len(f, 0, 200, 0.9, 0.25);
export const _unused = { Nen, R, DaiToi, Oi, Chu, PhongBi, useHas };
