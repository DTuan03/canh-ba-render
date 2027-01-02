import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Character, type CharacterLook, type Expression, type Pose } from "../Character";
import { clamp, H, LN, P, Quang, r01, useHas, useUid as uidGoc, W } from "./ToSoChung";

/* Tập "Hai triệu một câu Thánh phán" (Lý Nhân, Hà Nam, dựng): đồ dùng chung của các file HaiTrieu*.tsx.
 * BA TỜ GIẤY: <To k="bien"> tờ mở giấy VÀNG "Nhà của con trưởng" · <To k="luan"> tờ mở giấy HỒNG "Nhà chia đôi" · <Gap> tờ giấy vở ô li gấp tư của cụ Ấm.
 * THANH KIẾM <Kiem>: vỏ xanh ngọc, chuôi vàng, luôn nằm trong vỏ. MÀU ĐIỆN: tường vàng nghệ, gỗ sơn then, vải xanh ngọc. */
export { Bui, Chu, clamp, H, Khoi, LN, P, Quang, R, r01, useHas, useHien, W } from "./ToSoChung";
export { LoHoa, MamQua, Nen, Tay as TayNgang } from "./DongXuChung";
export { Oi, Tay } from "./DenMoiChung";
export const useUid = () => `haiTrieu-${uidGoc()}-`;
export const M = { ngoc: "#1F9468", ngocDam: "#12634A", ngocSang: "#5CC79A", vang: "#EFBE3C", then: "#3B2230", thenSang: "#5E3A48", nghe: "#EDBE62", ngheDam: "#CF9640", coi: "#EAD08E", voi: "#FBF8EE" };
export const AO = { thuy: "#8E3B6E", bien: "#2F5C94", luan: "#D0602E", cu: "#B3A3D0" }, DA = { thuy: "#F4D3B4", bien: "#D09A70", luan: "#C08458", cu: "#DDB08C" };

/* ---------- Dàn vai (khớp K.CAST ở scripts/build-hai-trieu-mot-cau.py) ---------- */
const D = "#1D1820";
const QUAN: CharacterLook = { hair: "short", hairColor: D, skin: DA.thuy, shirt: M.ngoc, robe: M.ngoc, pants: M.ngoc, belt: "#D8432E", hauDong: true, thread: "#FFDC6A", tap: "haiTrieuRong haiTrieuKhan" };
export const NV: Record<string, CharacterLook> = {
  thuy: { hair: "short", hairColor: D, skin: DA.thuy, shirt: AO.thuy, pants: "#F0ECE2", collar: "canh", tap: "haiTrieuChuoi" },
  quan: QUAN, quanQuy: { ...QUAN, tap: "haiTrieuKhan" },
  bien: { hair: "short", hairColor: "#77727A", skin: DA.bien, shirt: AO.bien, pants: "#2E2C38", build: "stout", collar: "soMi", tap: "haiTrieuRia" },
  luan: { hair: "messy", hairColor: "#2A2226", skin: DA.luan, shirt: AO.luan, pants: "#3A3A44", build: "thin", stubble: "#4A3A34" },
  cu: { hair: "greyBun", hairColor: "#F2EFE8", skin: DA.cu, shirt: AO.cu, pants: "#3A3240", wrinkles: true, hunch: true, build: "thin" },
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", skin: "#F3D7BE", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, headwear: "khanVan", hatColor: "#5A3A22" },
  ke: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E", collar: "soMi" },
  // khách mua câu: chị bán hàng và ông chồng bỏ rượu, mẹ chồng và con dâu, chủ nợ và con nợ
  chi: { hair: "bun", hairColor: "#2A1C20", skin: "#EFC8A6", shirt: "#F08A6A", pants: "#34405A", pattern: "hoa", patternColor: "#FFE8C0" },
  chong: { hair: "short", hairColor: D, skin: "#C98E66", shirt: "#4E7A4A", pants: "#33303A", build: "stout", stubble: "#4A3A34" },
  meChong: { hair: "bun", hairColor: "#8A848A", skin: "#E0B490", shirt: "#7A2E4A", pants: "#2F2A33", wrinkles: true }, dau: { hair: "long", hairColor: "#2A2024", skin: "#F4D4B8", shirt: "#F2B8C8", pants: "#3B4A6A" },
  chuNo: { hair: "short", hairColor: "#3A3438", skin: "#E0B08A", shirt: "#26303E", pants: "#26262E", glasses: true, build: "stout" }, no: { hair: "messy", hairColor: D, skin: "#CFA078", shirt: "#9AA4B0", pants: "#4A4640" },
  k1: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D8AC88", shirt: "#5E7A9A", pants: "#2F2A33", wrinkles: true }, k2: { hair: "short", hairColor: "#8A868A", skin: "#CE9C74", shirt: "#8A7A4A", pants: "#33303A", wrinkles: true }, k3: { hair: "long", hairColor: "#4A2E24", skin: "#EFCBAC", shirt: "#5EB0B0", pants: "#2E3A5A" }, k4: { hair: "bun", hairColor: D, skin: "#E2B48E", shirt: "#B85A9A", pants: "#2F2A33" },
  k5: { hair: "short", hairColor: D, skin: "#DDB088", shirt: "#F2EBDA", pants: "#3A3438" }, k6: { hair: "messy", hairColor: "#2A2020", skin: "#C88E66", shirt: "#C8443E", pants: "#33303A" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#E8A33A", robe: "#E8A33A", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#A8481E" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#E8A33A", robe: "#E8A33A", pants: "#E8E4DA", headwear: "khanDong" },
  cv: { hair: "short", hairColor: "#8A868A", skin: "#D6A880", shirt: "#4A2A4E", robe: "#4A2A4E", pants: "#E9E4D8", headwear: "khanDong", prop: "dan" }, cv2: { hair: "short", hairColor: D, skin: "#C8936A", shirt: "#5A3A2E", robe: "#5A3A2E", pants: "#E9E4D8", headwear: "khanDong", prop: "trong" },
};
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; r?: number; them?: Partial<CharacterLook> };
/** người vẽ sẵn trong nền: (x, y) = chân, size = chiều cao như trường size của cảnh */
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, r, them }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={mo} style={loc ? { filter: loc } : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...NV[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg></g>
);

/* ---------- Ba tờ giấy ---------- */
const CHU = '"Be Vietnam Pro", sans-serif';
/** tờ mở của ông Biên (vàng) hoặc ông Luận (hồng). Gốc = giữa, rộng 360 cao 230 */
export const To: React.FC<{ k: "bien" | "luan"; x?: number; y?: number; r?: number; s?: number }> = ({ k, x = 0, y = 0, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-170 -100 L176 -108 L182 122 L-164 126Z" fill="#000" opacity={0.22} /><path d="M-180 -110 L176 -116 L180 -20 L180 110 L-176 116 L-180 10Z" fill={k === "bien" ? "#FFE08A" : "#FFB9C6"} stroke={LN} strokeWidth={7} /><path d="M0 -112 V112" stroke="#000" strokeOpacity={0.16} strokeWidth={5} />
    {(k === "bien" ? ["Nhà của", "con trưởng"] : ["Nhà", "chia đôi"]).map((t, i) => <text key={t} y={-14 + i * 66} textAnchor="middle" fontFamily={CHU} fontWeight={800} fontStyle="italic" fontSize={60} fill="#27346E">{t}</text>)}</g>
);
const O: React.FC<{ w: number; h: number; k?: number }> = ({ w, h, k = 26 }) => <g stroke="#9CC4E4" strokeWidth={2.4}>{Array.from({ length: Math.floor(w / k) }).map((_, i) => <path key={i} d={`M${-w / 2 + (i + 0.6) * k} ${-h / 2} v${h}`} opacity={0.6} />)}{Array.from({ length: Math.floor(h / k) }).map((_, i) => <path key={i} d={`M${-w / 2} ${-h / 2 + (i + 0.6) * k} h${w}`} />)}</g>;
/** mẩu giấy vở ô li gấp tư của cụ Ấm. Gốc = giữa, vuông 170 */
export const Gap: React.FC<{ x?: number; y?: number; r?: number; s?: number }> = ({ x = 0, y = 0, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-76 -70 H94 V100 H-76Z" fill="#000" opacity={0.25} /><path d="M-80 -84 L90 -78 L84 88 L-84 82Z" fill="#DDE8F0" stroke={LN} strokeWidth={6} /><path d="M-86 -88 L82 -86 L80 78 L-88 78Z" fill="#FCFDFE" stroke={LN} strokeWidth={7} /><g><O w={156} h={156} k={24} /></g><path d="M-54 -86 V76" stroke="#E87A8A" strokeWidth={5} /><path d="M-86 60 L80 62" stroke="#A8BCCC" strokeWidth={6} /></g>
);
/** tờ giấy vở mở ra, nét chữ trẻ con. Gốc = giữa, rộng 760 cao 900. n = số dòng đã hiện (0–6) */
export const ThuCu: React.FC<{ x?: number; y?: number; r?: number; s?: number; n?: number }> = ({ x = 0, y = 0, r = 0, s = 1, n = 6 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-360 -430 H400 V474 H-360Z" fill="#000" opacity={0.28} /><path d="M-380 -450 L380 -444 L376 450 L-378 446Z" fill="#FCFDFE" stroke={LN} strokeWidth={9} /><O w={750} h={884} k={38} /><path d="M-290 -446 V446" stroke="#E87A8A" strokeWidth={6} /><path d="M0 -446 V446 M-378 0 H378" stroke="#7E98AE" strokeOpacity={0.5} strokeWidth={8} />
    {["Nhờ Quan bảo", "hai đứa con tôi", "cho tôi ăn chung", "với chúng nó một bữa.", "Tôi ăn một mình", "hai năm rồi."].map((t, i) => <text key={t} x={-262} y={-304 + i * 128} transform={`rotate(${[-1.4, 0.9, -0.6, 1.1, -1.2, 0.8][i]} -262 ${-304 + i * 128})`} opacity={interpolate(n, [i, i + 1], [0, 1], clamp)} fontFamily={CHU} fontWeight={600} fontSize={[76, 72, 70, 54, 74, 74][i]} fill="#3A3E9A">{t}</text>)}</g>
);
/** phong bì tiền, hai cái giống hệt. Gốc = giữa, rộng 420 cao 250 */
export const Bi: React.FC<{ x?: number; y?: number; r?: number; s?: number; chu?: boolean }> = ({ x = 0, y = 0, r = 0, s = 1, chu = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-196} y={-108} width={420} height={254} rx={8} fill="#000" opacity={0.24} /><rect x={-210} y={-125} width={420} height={250} rx={8} fill="#FBF4E2" stroke={LN} strokeWidth={8} /><path d="M-206 -120 L0 34 L206 -120" fill="#F0E4C6" stroke={LN} strokeWidth={6} /><path d="M-206 120 L-70 -10 M206 120 L70 -10" stroke={LN} strokeOpacity={0.35} strokeWidth={5} />{chu && <g><rect x={-120} y={18} width={240} height={80} rx={10} fill="#D8352A" stroke={LN} strokeWidth={6} /><text y={74} textAnchor="middle" fontFamily={CHU} fontWeight={900} fontSize={52} fill="#FFF2C8">2 triệu</text></g>}</g>
);
/** tờ mười nghìn cách điệu (không sao chép tiền thật). Gốc = giữa, rộng 380 cao 180 */
export const Muoi: React.FC<{ x?: number; y?: number; r?: number; s?: number }> = ({ x = 0, y = 0, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-178 -76 L196 -84 L200 98 L-172 104Z" fill="#000" opacity={0.22} /><path d="M-190 -86 L-60 -92 L40 -84 L188 -92 L192 84 L60 92 L-50 84 L-186 94Z" fill="#D9C27A" stroke={LN} strokeWidth={7} /><path d="M-168 -66 H168 V68 H-168Z" fill="none" stroke="#8A7234" strokeWidth={5} /><path d="M-60 -90 L-40 84 M66 -86 L44 90 M-188 4 L190 -4" stroke="#8A7234" strokeWidth={4} opacity={0.6} /><circle cx={-104} cy={0} r={38} fill="none" stroke="#8A7234" strokeWidth={5} /><path d="M-124 10 q20 -34 40 0" stroke="#8A7234" strokeWidth={5} fill="none" /><text x={52} y={22} textAnchor="middle" fontFamily={CHU} fontWeight={900} fontSize={58} fill="#5E4A1A">10.000</text></g>
);

/* ---------- Thanh kiếm lệnh ---------- */
/** kiếm nằm trong vỏ, nằm ngang, chuôi bên TRÁI. Gốc = giữa, dài 760. gia = đặt trên giá gỗ */
export const Kiem: React.FC<{ x: number; y: number; s?: number; r?: number; gia?: boolean; lat?: boolean }> = ({ x, y, s = 1, r = 0, gia, lat }) => { const f = useCurrentFrame(), u = ((f * 5) % 700) - 100; return (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    {gia && <g>{[-170, 230].map((k) => <path key={k} d={`M${k - 34} 92 L${k - 22} 26 Q${k} 46 ${k + 22} 26 L${k + 34} 92Z`} fill="#8A3A24" stroke={LN} strokeWidth={7} />)}<path d="M-240 92 H300 V112 H-240Z" fill="#6E2A1C" stroke={LN} strokeWidth={7} /></g>}
    <path d="M-150 -30 H330 Q384 -26 392 0 Q384 26 330 30 H-150Z" fill={M.ngoc} stroke={LN} strokeWidth={8} /><path d="M-140 -16 H336" stroke={M.ngocSang} strokeWidth={9} opacity={0.9} />
    {[-90, 60, 210].map((k) => <g key={k}><path d={`M${k} -33 h34 v66 h-34Z`} fill={M.vang} stroke={LN} strokeWidth={6} /><circle cx={k + 17} r={8} fill="#D8352A" /></g>)}<path d="M330 -31 Q384 -26 392 0 Q384 26 330 31Z" fill={M.vang} stroke={LN} strokeWidth={6} />
    {[-10, 140].map((k) => <path key={k} d={`M${k} 4 q12 -20 24 0 q12 20 24 0`} stroke={M.vang} strokeWidth={6} fill="none" />)}{u > -90 && u < 320 && <path d={`M${u} -24 l20 0 l-14 48 l-20 0Z`} fill="#fff" opacity={0.55} />}
    <path d="M-184 -64 Q-150 -40 -150 0 Q-150 40 -184 64 Q-204 30 -196 0 Q-204 -30 -184 -64Z" fill={M.vang} stroke={LN} strokeWidth={7} /><path d="M-194 -20 H-344 V20 H-194Z" fill="#B8322A" stroke={LN} strokeWidth={7} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-216 - i * 28} -20 l-16 40`} stroke={M.vang} strokeWidth={6} />)}<circle cx={-362} r={26} fill={M.vang} stroke={LN} strokeWidth={7} /><path d={`M-380 14 q${-24 + Math.sin(f / 12) * 8} 40 ${-10 + Math.sin(f / 12) * 14} 96`} stroke="#D8352A" strokeWidth={13} fill="none" />
  </g>); };

/* ---------- Bàn thờ Quan ---------- */
/** ban thờ: chân ở y=1130, giữa x=540, rộng 720. giay = mẩu giấy gấp tư trước mũi kiếm; bi = khay phong bì; dem = nến sáng; aoGap = áo xanh gấp đặt trên án */
export const Ban: React.FC<{ giay?: boolean; bi?: boolean; dem?: boolean; aoGap?: boolean; khongKiem?: boolean }> = ({ giay, bi, dem, aoGap, khongKiem }) => {
  const f = useCurrentFrame(), nen = (x: number, y: number, i: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`}><path d="M-22 0 H22 L14 -16 H-14Z" fill={M.vang} stroke={LN} strokeWidth={4} /><rect x={-10} y={-84} width={20} height={70} fill="#D8352A" stroke={LN} strokeWidth={4} />{dem && <path d={`M0 ${-128 + Math.sin(f / 4 + i) * 3} Q15 -98 0 -86 Q-15 -98 0 -128Z`} fill="#FFC04A" />}</g>;
  return (
    <g strokeLinejoin="round">
      {/* bức bình phong núi xanh và ngai trống phủ gấm: không vẽ mặt Thánh */}
      <P d="M250 760 V420 Q250 330 340 330 H740 Q830 330 830 420 V760Z" f="#24473E" w={8} /><path d="M262 700 L360 540 L430 640 L540 470 L650 650 L728 560 L818 700 V756 H262Z" fill="#3E8E6E" stroke={LN} strokeOpacity={0.4} strokeWidth={5} /><path d="M262 740 L330 660 L420 736 L520 640 L640 742 L740 660 L818 736 V756 H262Z" fill="#2A6A54" /><circle cx={716} cy={430} r={42} fill="#F6D26A" /><path d="M300 460 q30 -24 60 0 q30 -20 54 0 M600 400 q24 -18 46 0" stroke="#A8DCC4" strokeWidth={7} fill="none" strokeLinecap="round" />
      <P d="M420 760 V560 Q420 500 460 520 Q540 450 620 520 Q660 500 660 560 V760Z" f="#B8322A" w={7} /><path d="M446 740 V574 Q540 500 634 574 V740Z" fill={M.vang} stroke={LN} strokeWidth={5} /><path d="M470 736 V592 Q540 540 610 592 V736Z" fill={M.ngoc} /><path d="M500 640 q20 -34 40 0 q20 34 40 0 M500 690 q20 -30 40 0 q20 30 40 0" stroke="#FFE08A" strokeWidth={7} fill="none" /><path d="M394 760 V660 q26 -20 40 0 v100 M646 760 V660 q26 -20 40 0 v100" fill="#D8352A" stroke={LN} strokeWidth={6} />
      {/* hai lọng xanh */}{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 220} 0)`}><path d="M0 760 V452" stroke={LN} strokeWidth={13} /><path d="M0 760 V452" stroke={M.vang} strokeWidth={6} /><P d="M-74 470 Q0 380 74 470 L66 516 H-66Z" f={M.ngoc} w={6} /><path d="M-68 488 H68" stroke={M.vang} strokeWidth={8} />{[-52, -26, 0, 26, 52].map((a, i) => <path key={a} d={`M${a} 518 v${22 + Math.sin(f / 14 + i) * 3}`} stroke="#D8352A" strokeWidth={6} />)}</g>)}
      {/* tầng trên */}<P d="M210 752 H870 V790 H210Z" f={M.then} w={8} /><path d="M224 772 H856" stroke={M.vang} strokeWidth={5} strokeDasharray="26 12" /><P d="M230 790 H850 V880 H230Z" f={M.thenSang} w={7} />{[300, 420, 540, 660, 780].map((x) => <path key={x} d={`M${x - 40} 836 L${x} 806 L${x + 40} 836 L${x} 866Z`} fill="none" stroke={M.vang} strokeWidth={6} />)}
      <P d="M486 752 Q478 680 494 672 H586 Q602 680 594 752Z" f="#F4F6F8" w={6} /><path d="M490 712 q25 -18 50 0 t50 0" stroke="#3E68B4" strokeWidth={7} fill="none" />{[-20, 0, 20].map((k) => <g key={k}><path d={`M${540 + k} 676 L${540 + k * 1.5} 596`} stroke="#A8322A" strokeWidth={5} /><circle cx={540 + k * 1.5} cy={594} r={5} fill={dem || giay ? "#FF9A3C" : "#C8A890"} /></g>)}
      {nen(330, 752, 0)}{nen(750, 752, 3)}
      {/* tầng dưới, khăn án xanh ngọc */}<P d="M170 990 H910 V1026 H170Z" f={M.then} w={8} /><path d="M184 1008 H896" stroke={M.vang} strokeWidth={5} strokeDasharray="26 12" /><P d="M196 1026 H884 V1140 H196Z" f={M.ngocDam} w={7} /><path d="M196 1028 Q282 1100 368 1030 Q454 1104 540 1030 Q626 1104 712 1030 Q798 1100 884 1028Z" fill={M.ngoc} stroke={M.vang} strokeWidth={8} />{[282, 454, 626, 798].map((x) => <circle key={x} cx={x} cy={1092} r={9} fill={M.vang} stroke={LN} strokeWidth={3} />)}
      {[[236, 1], [846, 2]].map(([x, i]) => <g key={x}>{nen(x, 990, i)}</g>)}
      {!khongKiem && <Kiem x={520} y={930} s={0.52} gia />}{giay && <Gap x={764} y={962} s={0.34} r={-4} />}
      {bi && <g><P d="M640 992 L660 962 H850 L868 992Z" f="#D8352A" w={6} />{[0, 1, 2, 3, 4, 5].map((i) => <Bi key={i} x={752 + (i % 2) * 10} y={948 - i * 16} s={0.3} r={(i % 3) * 5 - 5} chu={i === 5} />)}</g>}
      {aoGap && <g transform="translate(330 972)"><P d="M-84 18 Q-96 -40 -60 -44 H62 Q96 -40 84 18Z" f={M.ngoc} w={6} /><path d="M-80 -8 H80 M-30 -44 L0 -14 L30 -44" stroke="#FFDC6A" strokeWidth={7} fill="none" /></g>}
      {(dem || giay) && <g><Quang x={330} y={650} r={150} k={0.5} /><Quang x={750} y={650} r={150} k={0.5} /></g>}
    </g>
  );
};
export const Phu: React.FC<{ c?: string; o: number }> = ({ c = "#0A0E24", o }) => <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={c} opacity={o} />;
/** mâm cơm nhìn chéo. Gốc = giữa mâm, nửa rộng 260. bat = số bát */
export const Mam: React.FC<{ x: number; y: number; s?: number; bat?: number; khoi?: boolean }> = ({ x, y, s = 1, bat = 1, khoi = true }) => { const f = useCurrentFrame(); const to = (a: number, b: number, k = 1, com = true) => <g key={`${a}${b}`} transform={`translate(${a} ${b}) scale(${k})`}><path d="M-46 0 Q-40 50 0 52 Q40 50 46 0Z" fill="#F6F8FA" stroke={LN} strokeWidth={6} /><ellipse rx={46} ry={16} fill={com ? "#FFFDF4" : "#F6F8FA"} stroke={LN} strokeWidth={5} />{com && <path d="M-34 -2 Q0 -44 34 -2Z" fill="#fff" stroke={LN} strokeWidth={5} />}<path d="M-32 28 q32 14 64 0" stroke="#3E84C8" strokeWidth={5} fill="none" /></g>; return (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={36} rx={272} ry={100} fill="#000" opacity={0.25} /><ellipse cy={14} rx={262} ry={100} fill="#A87A2A" stroke={LN} strokeWidth={8} /><ellipse rx={262} ry={98} fill="#E8BC5A" stroke={LN} strokeWidth={8} /><ellipse rx={226} ry={78} fill="none" stroke="#B8862E" strokeWidth={6} />
    {/* cá kho */}<ellipse cx={-90} cy={-14} rx={92} ry={34} fill="#F6F8FA" stroke={LN} strokeWidth={6} /><path d="M-160 -18 Q-110 -58 -50 -22 L-22 -44 V6 L-50 -12 Q-110 18 -160 -18Z" fill="#A8582A" stroke={LN} strokeWidth={5} /><circle cx={-140} cy={-22} r={4} fill={LN} />
    {/* thịt */}<ellipse cx={92} cy={-24} rx={74} ry={28} fill="#F6F8FA" stroke={LN} strokeWidth={6} />{[-34, -8, 18, 42].map((k, i) => <path key={k} d={`M${92 + k - 16} ${-30 + (i % 2) * 6} h30 v16 h-30Z`} fill="#D87A4A" stroke={LN} strokeWidth={4} />)}
    {/* canh rau */}<g transform="translate(4 34)"><path d="M-60 0 Q-50 40 0 42 Q50 40 60 0Z" fill="#F6F8FA" stroke={LN} strokeWidth={6} /><ellipse rx={60} ry={20} fill="#8CC05A" stroke={LN} strokeWidth={5} /><path d="M-30 -4 q14 -12 26 0 q14 10 28 -2" stroke="#4E8A3A" strokeWidth={6} fill="none" /></g>
    {bat === 1 ? to(150, 36) : <g>{to(-168, 40)}{to(168, 38)}{to(92, 70, 0.96)}</g>}<path d={bat === 1 ? "M196 6 L250 -40 M206 12 L262 -30" : "M-226 30 L-262 -14 M222 28 L262 -14"} stroke={LN} strokeWidth={9} strokeLinecap="round" />
    {khoi && <path d={`M4 6 q${Math.sin(f / 15) * 20} -40 0 -80 t${Math.sin(f / 18) * 24} -80`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.5} strokeLinecap="round" />}</g>); };
