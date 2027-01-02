import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AnhCu, BatHuong, CHAN, DA, GO, GO_D, GO_S, KhanGap, KIM, LoHoa, Nen, NenLe, NgoiXe, Oi, Quang, r01, TamCuc, THEN, TUONG, TUONG_D, useHas, XeNgang } from "./CuThiemChung";
import { chap, DauRoi, diem, dui, L, Roi, TayLe, useNoi, vach, type P2 } from "./CuThiemNguoi";

/* NHÀ CỤ THIÊM: gian giữa nhà ngói cũ (tường vôi xanh lam phai, chân tường sẫm, xà gỗ, nền gạch hoa), bàn thờ Mẫu ở góc phải, cửa sổ chấn song nhìn ra sông và mái đền bên trái;
 * buồng cụ (giường gỗ có màn, đèn ngủ vàng); gian bếp tối cả nhà thì thầm quanh mâm. */

/** nền gạch hoa xi măng cũ, phối cảnh từ y0 xuống */
export const GachHoa: React.FC<{ y0: number; toi?: boolean }> = ({ y0, toi }) => { const ys = [0, 46, 104, 178, 274, 398, 560, 770, 1040, 1300], X = (u: number, d: number) => 540 + u * (92 + d * 0.34); const a = toi ? "#5A6264" : "#D6CDB4", b = toi ? "#38484C" : "#6E9490", m = toi ? "#4A3A40" : "#A8604A"; return <g><rect x={-300} y={y0} width={1680} height={1400} fill={a} />{ys.slice(0, -1).map((d, r) => vach(18).map((_, i) => { const u = i - 9, e = ys[r + 1], cx = (X(u, d) + X(u + 1, d) + X(u, e) + X(u + 1, e)) / 4, cy = y0 + (d + e) / 2, w = 92 + ((d + e) / 2) * 0.34, h = e - d; return <g key={`${r}-${i}`}><path d={`M${X(u, d)} ${y0 + d} H${X(u + 1, d)} L${X(u + 1, e)} ${y0 + e} H${X(u, e)}Z`} fill={(r + i) % 2 ? a : b} stroke={toi ? "#2A3236" : "#8A8A78"} strokeWidth={2.4} /><path d={`M${cx} ${cy - h * 0.3} L${cx + w * 0.3} ${cy} L${cx} ${cy + h * 0.3} L${cx - w * 0.3} ${cy}Z`} fill={(r + i) % 2 ? m : a} opacity={0.55} /></g>; }))}</g>; };
/** trần rui mè gỗ, xà ngang: phủ từ trên cùng xuống y */
export const TranGo: React.FC<{ y: number; toi?: boolean }> = ({ y, toi }) => <g strokeLinejoin="round"><rect x={-300} y={-300} width={1680} height={y + 300} fill={toi ? "#3A2C28" : "#7E4E38"} />{vach(18).map((_, i) => <path key={i} d={`M${-260 + i * 96} -300 V${y}`} stroke={toi ? "#2A1E1C" : GO_D} strokeWidth={26} />)}{vach(5).map((_, i) => <path key={i} d={`M-300 ${y - 380 + i * 80} H1380`} stroke={toi ? "#46362E" : "#A06E50"} strokeWidth={5} opacity={0.7} />)}<rect x={-300} y={y - 44} width={1680} height={56} fill={toi ? "#4A3830" : GO} stroke={L} strokeWidth={6} /></g>;
/** cửa sổ chấn song gỗ: nhìn ra sông, mái đền, cây gạo trụi. (x,y) góc trên trái */
export const CuaSo: React.FC<{ x: number; y: number; w?: number; h?: number; dem?: boolean; som?: boolean }> = ({ x, y, w = 340, h = 420, dem, som }) => <g strokeLinejoin="round"><rect x={x} y={y} width={w} height={h} fill={dem ? "#26304E" : som ? "#E6E2D6" : "#C8D8DE"} /><path d={`M${x} ${y + h * 0.66} H${x + w} V${y + h} H${x}Z`} fill={dem ? "#1E2A48" : "#9ABAC4"} /><path d={`M${x} ${y + h * 0.6} H${x + w} V${y + h * 0.68} H${x}Z`} fill={dem ? "#243040" : "#8E9A78"} />
  <g transform={`translate(${x + w * 0.62} ${y + h * 0.62})`}><path d="M-52 0 V-46 H52 V0Z" fill={dem ? "#3A3038" : "#A4603E"} stroke={L} strokeWidth={3} /><path d="M-78 -40 Q-60 -50 -46 -84 H46 Q60 -50 78 -40Z" fill={dem ? "#2E2630" : "#6E4438"} stroke={L} strokeWidth={3} /><rect x={-13} y={-34} width={26} height={34} fill={dem ? "#FFC46A" : "#3A2418"} /><path d="M-84 0 V-120 M-84 -70 l-26 -22 M-84 -90 l22 -24 M-84 -110 l-14 -22" stroke={dem ? "#2A2430" : "#6E5C50"} strokeWidth={6} strokeLinecap="round" fill="none" /></g>
  {vach(5).map((_, i) => <path key={i} d={`M${x + ((i + 1) * w) / 6} ${y} V${y + h}`} stroke={GO_D} strokeWidth={13} />)}<path d={`M${x} ${y + h / 2} H${x + w}`} stroke={GO_D} strokeWidth={12} /><rect x={x} y={y} width={w} height={h} fill="none" stroke={L} strokeWidth={30} /><rect x={x} y={y} width={w} height={h} fill="none" stroke={dem ? "#4A3428" : GO} strokeWidth={20} /><rect x={x - 26} y={y + h + 8} width={w + 52} height={24} fill={dem ? "#4A3428" : GO_S} stroke={L} strokeWidth={5} /></g>;
/** bàn thờ Mẫu trong nhà: tủ thờ gỗ, khám nhỏ rèm đỏ, bài vị hoa sen vàng, bát hương, nến, lọ hoa. gốc = giữa chân tủ; cao ~900 */
export const BanThoMau: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M-150 -520 H150 V-860 H-150Z" fill="#8E2A22" stroke={L} strokeWidth={6} /><path d="M-128 -520 V-830 H128 V-520Z" fill="#3A1A18" stroke={L} strokeWidth={4} /><Quang x={0} y={-640} r={200} k={0.8} c="#FFC060" />
  {/* bài vị hình hoa sen thếp vàng, không chữ */}<g transform="translate(0 -560)"><path d="M-40 0 H40 L34 -120 Q0 -160 -34 -120Z" fill={KIM} stroke={L} strokeWidth={4} /><path d="M-22 -14 H22 L18 -112 Q0 -132 -18 -112Z" fill="#B8302A" stroke={L} strokeWidth={3} /><g transform="translate(0 -58)" fill="#F2D68A" stroke={L} strokeWidth={2}>{[-50, -25, 0, 25, 50].map((k) => <path key={k} d="M0 14 Q-11 -6 0 -24 Q11 -6 0 14Z" transform={`rotate(${k})`} />)}</g><path d="M-54 0 H54 V18 H-54Z" fill={KIM} stroke={L} strokeWidth={4} /></g>
  {[-1, 1].map((k) => <path key={k} d={`M${k * 128} -830 Q${k * 60} -800 ${k * 74} -690 Q${k * 96} -600 ${k * 116} -520 H${k * 128}Z`} fill="#C8322A" stroke={L} strokeWidth={4} />)}<path d="M-166 -860 Q0 -930 166 -860 V-838 H-166Z" fill={KIM} stroke={L} strokeWidth={5} />
  <rect x={-230} y={-430} width={460} height={430} fill={toi ? "#4A342A" : GO} stroke={L} strokeWidth={6} /><rect x={-256} y={-462} width={512} height={40} fill={toi ? "#5A4234" : GO_S} stroke={L} strokeWidth={6} />{[-210, -62, 86].map((c) => <g key={c}><rect x={c} y={-392} width={124} height={330} fill="none" stroke={GO_D} strokeWidth={6} /><path d={`M${c + 62} -340 l28 60 l-28 60 l-28 -60Z`} fill="none" stroke={GO_D} strokeWidth={5} /></g>)}
  <BatHuong x={0} y={-462} s={0.74} moi={1} /><NenLe x={-104} y={-462} s={0.62} /><NenLe x={104} y={-462} s={0.62} /><LoHoa x={-190} y={-462} s={0.62} /><g transform="translate(192 -462)"><path d="M-46 0 Q-50 -16 -60 -20 H60 Q50 -16 46 0Z" fill="#F4F6F4" stroke={L} strokeWidth={4} />{[-26, 2, 28].map((c) => <circle key={c} cx={c} cy={-36} r={17} fill="#E8A23A" stroke={L} strokeWidth={3.4} />)}<circle cx={2} cy={-60} r={17} fill="#E8A23A" stroke={L} strokeWidth={3.4} /></g>
</g>;
/** gian giữa: tường, chân tường, cột, trần, nền gạch hoa */
const Gian: React.FC<{ toi?: boolean; cua?: boolean; tho?: boolean; som?: boolean }> = ({ toi, cua = true, tho = true, som }) => <g>
  <rect x={-300} y={-300} width={1680} height={1500} fill={toi ? "#56686A" : TUONG} />{vach(16).map((_, i) => <path key={i} d={`M${-100 + r01(i, 2) * 1300} ${260 + r01(i, 3) * 560} q${30 + r01(i, 4) * 50} ${-20 + r01(i, 5) * 40} ${70 + r01(i, 6) * 60} 0`} stroke={toi ? "#465658" : TUONG_D} strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />)}
  <rect x={-300} y={940} width={1680} height={200} fill={toi ? "#3A4C4E" : CHAN} /><path d="M-300 940 H1380" stroke={L} strokeWidth={5} opacity={0.5} />
  <TranGo y={170} toi={toi} />{cua && <CuaSo x={96} y={372} som={som} dem={toi} />}
  {[30, 1050].map((c) => <g key={c}><rect x={c - 30} y={170} width={60} height={975} fill={toi ? "#4A3830" : GO} stroke={L} strokeWidth={6} /><path d={`M${c - 12} 190 V1120`} stroke={toi ? "#5E483C" : GO_S} strokeWidth={5} opacity={0.6} /><path d={`M${c - 44} 1145 H${c + 44} L${c + 34} 1112 H${c - 34}Z`} fill={DA} stroke={L} strokeWidth={5} /></g>)}
  <GachHoa y0={1140} toi={toi} />{tho && <BanThoMau x={770} y={1230} s={0.94} toi={toi} />}
</g>;
/** nắng hanh xiên qua cửa sổ */
const NangCua: React.FC = () => <path d="M110 400 L420 400 L860 1900 L380 1900Z" fill="#FFF0B8" opacity={0.2} />;

const NhaBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant);
  return <g>
    {/* 4 · cụ ngủ gật trên xe lăn cạnh cửa sổ, Bờm ngồi dưới sàn xếp bài tam cúc */}
    {has("gian") && (() => { const x = 300, y = 1500, s = 1.75, g = 9 + Math.sin(f / 34) * 5, bx = 735, by = 1600, bs = 1.42, d = diem(bx, by, bs), k = Math.max(0, Math.sin(f / 16)) * 26; return <g><Gian /><NangCua />
      <NgoiXe who="cu" x={x} y={y} s={s} mat="nham" dau={g} cui={g * 0.7} chan="#C89A5A" />
      {[0, 1, 2, 3, 4, 5].map((i) => <TamCuc key={i} x={640 + i * 40} y={1640 + (i % 2) * 6} s={0.62} r={-6 + i * 3} k={i % 4} up={i === 1 || i === 4} />)}
      <Roi who="bom" x={bx} y={by} s={bs} xep mat="xuong" e="neutral" dau={-4} t={d(66, 318)} p={[d(128, 322)[0], d(128, 322)[1] - k]} /><TamCuc x={d(134, 322)[0]} y={d(134, 322)[1] - k + 14} s={0.56} r={14} k={2} />
      <Oi k={0.3} /></g>; })()}
    {/* 2b · cận cụ ngồi xe lăn bên cửa sổ, tay xoa thành xe, nhìn ra */}
    {has("cuaSo") && <g><g transform="translate(-120 -520) scale(1.75)"><Gian tho={false} /></g><path d="M100 200 L640 200 L1080 1700 L300 1900Z" fill="#FFF0B8" opacity={0.18} />
      <NgoiXe who="cu" x={600} y={1890} s={3} mat="mo" e="sad" mieng="neutral" nhin={-6} dau={-4 + Math.sin(f / 40) * 1.5} chan="#C89A5A" /><Oi k={0.34} /></g>}
    {/* 2c · nhìn từ sau lưng cụ qua cửa sổ: mái đền bên sông, cây gạo trụi */}
    {has("nhinDen") && <g><rect x={-300} y={-300} width={1680} height={2600} fill={TUONG} /><rect x={-300} y={1500} width={1680} height={900} fill={CHAN} /><TranGo y={60} /><CuaSo x={130} y={250} w={820} h={940} />
      <CuSauXe x={560} y={1950} /><Oi k={0.36} /></g>}
    {/* 5 · hai cụ cháu giơ tay đếm ngón: cụ bẻ ngón, Bờm bắt chước */}
    {has("demTay") && (() => { const x = 330, y = 1590, s = 2.05, bx = 800, by = 1600, bs = 1.62; const a = diem(x, y, s), b = diem(bx, by, bs); return <g><Gian /><NangCua />
      <NgoiXe who="cu" x={x} y={y} s={s} mat="cuoi" e="happy" mieng="neutral" nhin={5} dau={4} chan="#C89A5A" t={a(80, 250)} p={a(118, 232)} />
      <Roi who="bom" x={bx} y={by} s={bs} mat="xuong" nhin={-4} dau={-5} t={b(80, 190)} p={b(114, 178 + Math.sin(f / 12) * 6)} /><Oi k={0.28} /></g>; })()}
    {/* 5b · cận cụ cười móm */}
    {has("cuCuoi") && <g><g transform="translate(-140 -560) scale(1.8)"><Gian tho={false} /></g><NgoiXe who="cu" x={540} y={1900} s={3.05} mat="cuoi" e="happy" mieng="happy" dau={Math.sin(f / 8) * 2.4} cui={Math.sin(f / 8) * 1.4} chan="#C89A5A" /><Oi k={0.32} /></g>}
    {/* 5c · cụ dặn Bờm bưng đĩa lộc (nói): cụ nghiêng về phía Bờm, bàn tay trên đầu? không: tay đặt vai Bờm; Bờm nghển nhìn */}
    {has("dan") && (() => { const bx = 850, by = 1980, bs = 2.3; return <g><g transform="translate(-520 -560) scale(1.75)"><Gian cua={false} /></g>
      <NgoiXe who="cu" x={400} y={1860} s={2.8} mat="mo" e="happy" mieng="happy" o={noi} nhin={7} dau={5} chan="#C89A5A" p={[700, 1530]} />
      <Roi who="bom" x={bx} y={by} s={bs} mat="to" nhin={-7} dau={-7} e="neutral" /><Roi who="cu" x={400} y={1860} s={2.8} ghe chiTay khongT p={[742, 1424]} dai={60} /><Oi k={0.32} /></g>; })()}
    {/* 7 · buồng cụ, đèn ngủ vàng: cụ nằm tựa gối quay mặt ra, mắt mở; ông nội ngồi mép giường */}
    {has("giuong") && <g><Buong dem /><g>{/* vai và ngực cụ, áo ngà */}<path d="M262 1046 Q236 1080 226 1190 H452 Q450 1096 424 1066 Q380 1030 330 1034Z" fill="#EFE7D2" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <DauRoi who="cu" x={300} y={960} s={2.05} r={-14} mat="mo" e="sad" mieng="neutral" o={noi} nhin={5} /></g><Chan /><TayLe who="cuDen" vai={[404, 1092]} tay={[590, 1262]} s={2.0} dai={68} />
      <Roi who="hac" x={790} y={1700} s={2.0} ghe mat="xuong" e="sad" mieng="sad" nhin={-5} dau={-9} t={[612, 1276]} p={[850, 1500]} /><Quang x={980} y={760} r={560} k={0.55} c="#FFC070" /><Oi k={0.5} c="#140C14" /></g>}
    {/* 24 · sáng ba hôm sau: màn buông, bố ngồi mép giường tay đặt lên chăn; Bờm đứng ở cửa nhìn vào (quay lưng) */}
    {has("sang") && <g><Buong som /><Chan /><Man />
      <Roi who="boNha" x={650} y={1690} s={2.0} ghe mat="xuong" e="sad" mieng="sad" dau={-7} nhin={-4} t={[508, 1440]} p={[720, 1490]} /><path d="M640 300 L960 300 L700 1900 L100 1900Z" fill="#FFF6DC" opacity={0.16} />
      <Roi who="bom" x={930} y={1960} s={1.9} lung dau={-4} /><Oi k={0.34} /></g>}
    {/* 24b · cận bố nói với Bờm, nén */}
    {has("boNoi") && <g><g transform="translate(-820 -560) scale(1.8)"><Buong som /></g><Roi who="boNha" x={560} y={1960} s={3.1} ghe mat="uot" e="sad" mieng="sad" o={noi} nhin={-5} dau={-5} t={[430, 1720]} p={[690, 1740]} /><Oi k={0.36} /></g>}
    {/* 24c · bố ôm Bờm: bố nhìn thẳng cúi mặt, Bờm quay lưng rúc vào ngực bố, hai tay bố vòng sau lưng Bờm */}
    {has("om") && (() => { const s = 3, x = 540, y = 1950; return <g><g transform="translate(-300 -500) scale(1.7)"><Buong som /></g><Roi who="boNha" x={x} y={y} s={s} quy mat="nham" e="sad" mieng="sad" dau={9 + Math.sin(f / 30)} cui={6} khongT khongP />
      <Roi who="bom" x={540} y={2135} s={1.95} lung dau={5} ng={1.5} tSau pSau t={[470, 1640]} p={[610, 1640]} /><Roi who="boNha" x={x} y={y} s={s} quy cui={6} chiTay t={[596, 1764]} p={[490, 1724]} gt={1} gp={-1} dai={68} /><Oi k={0.38} /></g>; })()}
    {/* 28 · bàn thờ nhà: ảnh cụ, khăn đỏ gấp vuông bên cạnh; ông nội thắp hương (quay lưng) */}
    {has("banTho") && <g><Gian tho={false} cua={false} /><g strokeLinejoin="round"><rect x={150} y={1010} width={860} height={420} fill={GO} stroke={L} strokeWidth={7} /><rect x={110} y={960} width={940} height={56} fill={GO_S} stroke={L} strokeWidth={7} />{[190, 470, 750].map((c) => <rect key={c} x={c} y={1056} width={220} height={320} fill="none" stroke={GO_D} strokeWidth={7} />)}
      <rect x={330} y={330} width={500} height={12} fill={GO_D} /><path d="M300 340 H860 V300 H300Z" fill="#8E2A22" stroke={L} strokeWidth={6} /><path d="M310 346 Q340 520 300 700 M850 346 Q820 520 860 700" stroke="#C8322A" strokeWidth={40} fill="none" strokeLinecap="round" /></g>
      <AnhCu x={580} y={960} s={1.45} /><KhanGap x={890} y={960} s={0.98} /><BatHuong x={350} y={960} s={0.9} moi={3} /><NenLe x={230} y={960} s={0.95} /><NenLe x={1010} y={960} s={0.8} /><LoHoa x={150} y={960} s={0.7} />
      <Roi who="hac" x={215} y={1900} s={1.75} lung dau={4} tSau pSau t={[190, 1560]} p={[240, 1560]} /><Oi k={0.32} /></g>}
  </g>;
};
/** cụ ngồi xe lăn nhìn từ sau lưng. gốc = giữa gầm xe */
export const CuSauXe: React.FC<{ x: number; y: number; s?: number; who?: string }> = ({ x, y, s = 1, who = "cu" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><XeSau /><Roi who={who} x={0} y={40} s={2.5} ghe lung dau={3} khongT khongP /><XeSauLung /></g>;
/** lưng xe lăn nhìn từ sau (vẽ đè nửa dưới lưng cụ) */
const XeSau: React.FC = () => <g strokeLinejoin="round">{[-1, 1].map((k) => <g key={k} transform={`translate(${k * 214} -200)`}><ellipse rx={58} ry={196} fill="#1E1C22" stroke={L} strokeWidth={7} /><ellipse rx={38} ry={166} fill="#C8D0D4" stroke={L} strokeWidth={4} /></g>)}</g>;
const XeSauLung: React.FC = () => <g strokeLinejoin="round" strokeLinecap="round">{[-1, 1].map((k) => <g key={k}><path d={`M${k * 156} 100 V-470`} stroke={L} strokeWidth={26} /><path d={`M${k * 156} 100 V-470`} stroke="#A8B0B8" strokeWidth={15} /><path d={`M${k * 156} -470 h${k * 44}`} stroke={L} strokeWidth={36} /><path d={`M${k * 156} -470 h${k * 44}`} stroke="#3A3A42" strokeWidth={24} /></g>)}<path d="M-162 -430 Q0 -400 162 -430 V-60 H-162Z" fill="#2C4258" stroke={L} strokeWidth={7} /><path d="M-150 -396 Q0 -368 150 -396" stroke="#4A6A86" strokeWidth={5} fill="none" /></g>;
/** buồng cụ: giường gỗ, đầu giường bên trái, cửa sổ bên phải, tủ con đèn ngủ */
const Buong: React.FC<{ dem?: boolean; som?: boolean }> = ({ dem }) => <g strokeLinejoin="round">
  <Gian toi={dem} cua={false} tho={false} /><CuaSo x={640} y={330} w={320} h={400} dem={dem} som={!dem} />
  {/* tủ đầu giường, đèn ngủ */}<rect x={880} y={930} width={180} height={260} fill={dem ? "#5E4232" : GO} stroke={L} strokeWidth={6} /><path d="M880 1050 H1060" stroke={GO_D} strokeWidth={5} /><g transform="translate(975 930)"><path d="M-30 0 H30 M0 0 V-70" stroke={L} strokeWidth={14} /><path d="M-54 -70 H54 L34 -148 H-34Z" fill={dem ? "#FFD98A" : "#E8DCC0"} stroke={L} strokeWidth={5} /></g>
  {/* giường: đầu giường, thành, chân */}<path d="M40 1420 V800 Q100 760 160 800 V1420Z" fill={dem ? "#5A3C2A" : GO} stroke={L} strokeWidth={7} />{[850, 920, 990].map((y) => <path key={y} d={`M58 ${y} H142`} stroke={GO_D} strokeWidth={6} />)}
  <rect x={120} y={1290} width={940} height={90} fill={dem ? "#5A3C2A" : GO} stroke={L} strokeWidth={7} /><path d="M1000 1500 V1130 H1066 V1500Z M50 1420 V1500 H120 V1380Z" fill={dem ? "#5A3C2A" : GO} stroke={L} strokeWidth={7} /><rect x={150} y={1190} width={860} height={110} rx={20} fill={dem ? "#C8BCA4" : "#F0EADC"} stroke={L} strokeWidth={6} />
  {/* gối kê cao */}<path d="M160 1190 Q140 1040 210 960 Q330 900 420 1010 Q450 1110 440 1196Z" fill={dem ? "#D8CCB4" : "#FAF6EC"} stroke={L} strokeWidth={6} /><path d="M200 1150 Q220 1060 280 1030 M400 1060 Q414 1110 410 1160" stroke="#A89C88" strokeWidth={4} fill="none" />
</g>;
/** chăn đắp: phủ từ ngực cụ tới cuối giường */
const Chan: React.FC = () => <g strokeLinejoin="round"><path d="M236 1100 Q330 1050 420 1086 Q600 1130 780 1120 Q930 1110 1000 1170 L1010 1330 Q700 1352 420 1330 Q280 1318 210 1290 Q204 1160 236 1100Z" fill="#C89A5A" stroke={L} strokeWidth={6} /><path d="M236 1104 Q330 1056 420 1090 L410 1128 Q330 1096 232 1146Z" fill="#F0E4C8" stroke={L} strokeWidth={5} />{[480, 620, 760, 890].map((x) => <path key={x} d={`M${x} 1120 Q${x + 14} 1220 ${x - 4} 1330`} stroke="#9A7038" strokeWidth={5} fill="none" opacity={0.7} />)}<path d="M222 1220 Q600 1270 1004 1246" stroke="#9A7038" strokeWidth={5} fill="none" opacity={0.7} /></g>;
/** màn tuyn trắng buông ở đầu giường (sáng ba hôm sau: không thấy mặt cụ) */
const Man: React.FC = () => { const f = useCurrentFrame(), w = Math.sin(f / 40) * 5; return <g strokeLinejoin="round"><path d={`M20 560 Q230 520 470 560 Q${486 + w} 900 ${452 + w} 1330 Q240 1372 24 1330Z`} fill="#F4F4EE" opacity={0.93} stroke={L} strokeWidth={5} />{[80, 150, 220, 290, 360, 420].map((x, i) => <path key={x} d={`M${x} 556 Q${x + 12 + w} 900 ${x + (i % 2 ? -8 : 8)} 1336`} stroke="#C4C8C4" strokeWidth={5} fill="none" />)}<path d="M20 560 Q230 520 470 560" stroke="#B8302A" strokeWidth={9} fill="none" /></g>; };
/** gian bếp buổi tối: tường ám khói, chạn bát, bếp củi, bóng đèn, mâm cơm */
const GianBep: React.FC = () => <g strokeLinejoin="round"><rect x={-300} y={-300} width={1680} height={1560} fill="#8A7458" />{vach(14).map((_, i) => <ellipse key={i} cx={-80 + r01(i, 2) * 1240} cy={240 + r01(i, 3) * 500} rx={60 + r01(i, 4) * 90} ry={24 + r01(i, 5) * 30} fill="#6E5A44" opacity={0.4} />)}<TranGo y={190} toi />
  {/* chạn */}<rect x={90} y={520} width={300} height={560} fill="#6A4A32" stroke={L} strokeWidth={6} />{[620, 760, 900].map((y) => <path key={y} d={`M90 ${y} H390`} stroke={L} strokeWidth={6} />)}{[[130, 610], [200, 610], [270, 610], [150, 750], [240, 750], [320, 750]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q4 -34 -6 -40 h52 q-10 6 -6 40Z`} fill="#E8ECEA" stroke={L} strokeWidth={4} />)}<rect x={110} y={912} width={260} height={150} fill="#54382A" stroke={L} strokeWidth={5} />
  {/* bếp, nồi */}<path d="M700 1100 V960 H1000 V1100Z" fill="#5A4A42" stroke={L} strokeWidth={6} /><path d="M740 960 Q730 860 760 860 H880 Q910 860 900 960Z" fill="#3A3638" stroke={L} strokeWidth={6} /><path d="M750 856 H890" stroke={L} strokeWidth={12} /><Quang x={850} y={1040} r={200} k={0.9} c="#FF8A3A" /><path d="M810 1080 q-20 -40 10 -66 q4 26 24 10 q26 30 0 56Z" fill="#FF9A3A" />{[620, 660, 1010].map((x, i) => <path key={x} d={`M${x} 500 v${90 + i * 20}`} stroke={L} strokeWidth={4} />)}
  <path d="M-300 1100 H1380 V2300 H-300Z" fill="#6E5644" />{vach(7).map((_, i) => <path key={i} d={`M-300 ${1140 + i * i * 22} H1380`} stroke="#54402F" strokeWidth={4} />)}
  {/* bóng đèn */}<path d="M540 -300 V330" stroke={L} strokeWidth={5} /><Quang x={540} y={380} r={620} k={1} c="#FFC870" /><circle cx={540} cy={372} r={34} fill="#FFF0B8" stroke={L} strokeWidth={5} /><path d="M522 330 H558 V348 H522Z" fill="#4A4A50" stroke={L} strokeWidth={4} /></g>;
const Mam: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={230} ry={64} fill="#B8BEC0" stroke={L} strokeWidth={6} /><ellipse cy={-6} rx={206} ry={52} fill="#D4DADA" />{[[-110, -10], [110, -8], [0, 22], [-40, -34], [60, -36]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><path d="M-36 -22 Q-28 8 0 8 Q28 8 36 -22Z" fill="#F4F6F4" stroke={L} strokeWidth={4} /><ellipse cy={-22} rx={36} ry={10} fill={["#7EA04E", "#C88A4A", "#E8D8B0", "#B85A3A", "#F6F2E2"][i]} stroke={L} strokeWidth={4} /></g>)}</g>;
const BepBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Bep", variant);
  return <g>
    {/* 6 · nhìn từ gian ngoài qua cửa hé: cả nhà quanh mâm thì thầm, Bờm nấp sau cánh cửa (quay lưng) */}
    {has("nap") && <g><g transform="translate(90 120) scale(.86)"><GianBep /><Roi who="hac" x={400} y={1330} s={1.45} xep mat="xuong" e="sad" mieng="sad" nhin={4} /><Roi who="baNoi" x={690} y={1310} s={1.4} xep mat="xuong" e="sad" mieng="sad" nhin={-4} /><Mam x={560} y={1430} /><Roi who="boNha" x={330} y={1610} s={1.55} xep lung dau={4} /><Roi who="me" x={810} y={1610} s={1.5} xep lung dau={-4} /></g>
      {/* vách ngăn, khung cửa, cánh cửa hé */}<g strokeLinejoin="round"><path d="M-300 -300 H1380 V360 H-300Z M-300 360 H190 V2300 H-300Z M930 360 H1380 V2300 H930Z" fill="#4E6468" />{vach(10).map((_, i) => <path key={i} d={`M${r01(i, 2) * 1080} ${40 + r01(i, 3) * 260} q40 -16 80 0`} stroke="#3E5256" strokeWidth={5} fill="none" />)}<path d="M190 2300 V360 H930 V2300" fill="none" stroke={L} strokeWidth={56} /><path d="M190 2300 V360 H930 V2300" fill="none" stroke="#5E4232" strokeWidth={42} />
        <path d="M212 384 L440 450 V1990 L212 2100Z" fill="#7A5438" stroke={L} strokeWidth={7} /><path d="M246 470 L402 510 V960 L246 960Z M246 1040 L402 1030 V1760 L246 1830Z" fill="none" stroke="#54382A" strokeWidth={7} /><circle cx={414} cy={1010} r={12} fill={KIM} stroke={L} strokeWidth={4} /><path d="M-300 1640 H168 V2300 H-300Z M950 1640 H1380 V2300 H950Z" fill="#3E5458" /></g>
      <Roi who="bom" x={360} y={1920} s={2.05} lung dau={7} p={[446, 1470]} t={[290, 1640]} tSau /><Oi k={0.46} /></g>}
    {/* 6b · cận bố (nói khẽ, lo) */}
    {has("bo1") && <g><g transform="translate(-480 -560) scale(1.8)"><GianBep /></g><Roi who="boNha" x={560} y={1800} s={3.1} xep mat="mo" e="sad" mieng="sad" o={noi} nhin={-6} dau={-3} t={[420, 1700]} p={[700, 1560]} /><Oi k={0.44} /></g>}
    {/* 6c · cận ông nội (mệt, chậm), mắt nhìn xuống */}
    {has("ong1") && <g><g transform="translate(-60 -560) scale(1.8)"><GianBep /></g><Roi who="hac" x={520} y={1800} s={3.1} xep mat="xuong" e="sad" mieng="sad" o={noi} nhin={3} dau={4 + Math.sin(f / 40) * 1.5} t={[400, 1690]} p={[640, 1690]} /><Oi k={0.44} /></g>}
    {/* 6d · toàn bốn người quanh mâm: bố bỏ lửng, bà nội và mẹ cúi mặt */}
    {has("hai") && <g><g transform="translate(-60 0) scale(1.1)"><GianBep /></g><Roi who="baNoi" x={400} y={1390} s={1.65} xep mat="xuong" e="sad" mieng="sad" /><Roi who="me" x={690} y={1390} s={1.65} xep mat="xuong" e="sad" mieng="sad" /><Roi who="hac" x={190} y={1620} s={1.8} xep mat="xuong" e="sad" mieng="sad" nhin={6} /><Roi who="boNha" x={890} y={1620} s={1.8} xep mat="mo" e="sad" mieng="sad" o={noi} nhin={-7} p={[830, 1470]} /><Mam x={540} y={1590} s={1.05} /><Oi k={0.44} /></g>}
    {/* 6e · ông nội quay nhìn lên phía bàn thờ; sau lưng, Bờm ló mặt ở khe cửa */}
    {has("ong2") && <g><g transform="translate(-200 -420) scale(1.5)"><GianBep /></g><g strokeLinejoin="round"><rect x={90} y={420} width={330} height={1200} fill="#33464E" stroke={L} strokeWidth={34} /><rect x={90} y={420} width={330} height={1200} fill="none" stroke="#5E4232" strokeWidth={24} /></g>
      <Roi who="bom" x={320} y={1690} s={1.75} mat="to" e="sad" mieng="neutral" nhin={5} dau={5} /><path d="M104 434 L290 470 V1604 L104 1640Z" fill="#7A5438" stroke={L} strokeWidth={7} /><path d="M130 520 L262 540 V960 L130 966Z M130 1040 L262 1034 V1520 L130 1546Z" fill="none" stroke="#54382A" strokeWidth={6} />
      <Roi who="hac" x={720} y={1800} s={2.95} xep mat="mo" e="sad" mieng="sad" o={noi} nhin={7} dau={-5} t={[610, 1690]} p={[840, 1690]} /><Oi k={0.44} /></g>}
  </g>;
};

export const CANH: Record<string, BgTap> = {
  cuThiemNha: { label: "Nhà cụ Thiêm (tường vôi xanh lam phai, nền gạch hoa, bàn thờ Mẫu, xe lăn cạnh cửa sổ); buồng cụ có giường, màn", variants: { noi: "miệng khớp giọng", gian: "cụ ngủ gật, Bờm xếp bài", cuaSo: "cận cụ bên cửa sổ", nhinDen: "sau lưng cụ nhìn ra đền", demTay: "đếm ngón tay", cuCuoi: "cận cụ cười móm", dan: "cụ dặn Bờm (nói)", giuong: "đêm, cụ nằm, ông nội ngồi mép giường", sang: "sáng, màn buông, bố ngồi mép giường", boNoi: "cận bố (nói)", om: "bố ôm Bờm", banTho: "bàn thờ có ảnh cụ, khăn đỏ gấp" }, render: (v) => <NhaBg variant={v} /> },
  cuThiemBep: { label: "Gian bếp nhà cụ Thiêm buổi tối, mâm cơm, bóng đèn", variants: { noi: "miệng khớp giọng", nap: "Bờm nấp sau cửa", bo1: "cận bố", ong1: "cận ông nội", hai: "bốn người quanh mâm", ong2: "ông nội, Bờm ló ở khe cửa" }, render: (v) => <BepBg variant={v} /> },
};
