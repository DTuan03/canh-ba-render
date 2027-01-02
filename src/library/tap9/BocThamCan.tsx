import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chen, Chu, DenPin, ThungKinh, GuongLuoc, HoiTuong, Khoi, len, LN, Oi, P, Phieu, Quang, R, r01, SoMo, Tho, ThungXoi, Tien, useHas, vach, XeMay } from "./BocThamChung";
import { AO_SE, DA_KHAM, DA_MAN, DA_SE, HoaDao, HONG, HONG_D, KhanMat, Ng, useUid, VANG } from "./BocThamNguoi";

/* ẢNH CẬN (bocThamCan, mỗi biến thể một ảnh). Bàn tay vẽ to: Tay (cổ tay ở (x,y), hướng r độ, 0 = ngón chỉ lên). */
type TayP = { x: number; y: number; r?: number; s?: number; da?: string; ao?: string; vien?: string; nam?: boolean; gap?: number; ngua?: boolean };
/** bàn tay to: ao = màu tay áo; nam = nắm hờ; gap = ngón cái và trỏ chụm (0..1); ngua = ngửa lòng bàn tay */
export const Tay: React.FC<TayP> = ({ x, y, r = 0, s = 1, da = DA_KHAM, ao = "#24202C", vien, nam, gap = 0, ngua }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
  <P d="M-70 120 L-62 10 H62 L70 120 V420 H-70Z" f={ao} w={6} />{vien && <path d="M-64 20 H64" stroke={vien} strokeWidth={14} />}
  <P d="M-56 14 Q-60 -60 -40 -96 H40 Q60 -60 56 14Z" f={da} w={6} />{ngua && <path d="M-30 -20 Q0 -10 30 -30 M-20 -50 Q0 -40 26 -56" stroke="#B07A5A" strokeWidth={3} fill="none" />}
  {[-30, -10, 10, 30].map((c, i) => { const h = nam ? 40 : [92, 104, 98, 80][i] - (i === 0 ? gap * 30 : 0); return <g key={c}><P d={`M${c - 11} -86 V${-86 - h} Q${c} ${-98 - h} ${c + 11} ${-86 - h} V-86`} f={da} w={5} />{!nam && <path d={`M${c - 6} ${-86 - h + 10} H${c + 6}`} stroke="#F8E8DC" strokeWidth={3} opacity={0.7} />}</g>; })}
  <P d={`M-52 -30 Q-96 ${-60 - gap * 50} ${-80 + gap * 40} ${-110 - gap * 60} Q${-66 + gap * 40} ${-118 - gap * 60} ${-60 + gap * 30} ${-96 - gap * 50} Q-44 -60 -40 -40Z`} f={da} w={5} />
</g>;
/** nền gỗ bàn (vân) + ánh đèn */
const MatBan: React.FC<{ c?: string; c2?: string; den?: boolean; som?: boolean }> = ({ c = "#6A3E26", c2 = "#5A3220", den = true, som }) => <g><rect x={-400} y={-400} width={1880} height={2720} fill={c} />{vach(26).map((_, i) => <path key={i} d={`M-400 ${-300 + i * 96 + r01(i, 1) * 30} Q540 ${-260 + i * 96 + r01(i, 2) * 60} 1480 ${-300 + i * 96}`} stroke={c2} strokeWidth={6 + r01(i, 3) * 6} fill="none" />)}{den && <Quang x={som ? 900 : 300} y={som ? 200 : 300} r={1300} k={som ? 0.55 : 0.85} c={som ? "#FFF0C8" : "#FFD27A"} />}</g>;
/** nền chiếu hoa (cận) */
const MatChieu: React.FC = () => <g><rect x={-400} y={-400} width={1880} height={2720} fill="#C89A78" />{vach(40).map((_, i) => <path key={i} d={`M-400 ${-300 + i * 64} H1480`} stroke="#A87A5C" strokeWidth={5} />)}<path d="M-400 300 H1480 M-400 1700 H1480" stroke="#9A2A3A" strokeWidth={30} /><Quang x={540} y={700} r={1200} k={0.6} c="#FFB8D0" /></g>;
/** tờ phiếu mở to: ten = chữ viết tay, goc = góc gấp nhỏ ở góc phải trên (0..1 = gấp → duỗi phẳng) */
const ToTo: React.FC<{ x: number; y: number; s?: number; r?: number; ten?: string; goc?: number; nhau?: boolean }> = ({ x, y, s = 1, r = 0, ten, goc = 0, nhau }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  <P d={`M-260 -170 H${260 - 46 * goc} L260 ${-170 + 46 * goc} V170 H-260Z`} f={nhau ? "#F2ECDE" : "#FCF8EE"} w={6} /><path d="M-260 0 H260" stroke="#D8CCB4" strokeWidth={4} />{nhau && <path d="M-200 -120 L-120 -40 M60 60 L180 140 M100 -140 L40 -60" stroke="#D8CCB4" strokeWidth={3} />}
  {goc > 0 && <P d={`M${260 - 46 * goc} -170 L${260 - 46 * goc} ${-170 + 46 * goc} L260 ${-170 + 46 * goc}Z`} f="#E8DCC4" w={4} />}
  {goc === 0 && <path d="M214 -170 L260 -124" stroke="#E2D6C0" strokeWidth={2.5} strokeDasharray="6 5" />}
  {ten && <g><Chu x={-220} y={-96} s={30} c="#9A8A7A" b={500}>Họ tên:</Chu><Chu x={0} y={-30} s={58} a="middle" c="#2A3A8A" b={600} t="rotate(-3)">{ten}</Chu><path d="M-200 20 H200" stroke="#9AB0D8" strokeWidth={3} /></g>}
</g>;

const CCan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid();
  if (has("goiXoi")) return <g><rect x={-400} y={-400} width={1880} height={2720} fill="#8A7A5A" />{vach(30).map((_, i) => <path key={i} d={`M${-400 + i * 70} -400 L${-300 + i * 70} 2400`} stroke="#7A6A4A" strokeWidth={8} />)}<Quang x={760} y={300} r={1100} k={0.7} c="#FFF2CC" />
    <g transform="translate(540 1050)"><P d="M-330 120 Q-360 -120 -120 -230 Q120 -290 330 -150 Q380 60 260 180 Q0 260 -330 120Z" f="#5E9A4A" w={8} />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 60} ${150 - i * 30} Q${-200 + i * 50} -80 ${-100 + i * 50} -220`} stroke="#4A7E3A" strokeWidth={4} fill="none" />)}<ellipse cx={-10} cy={-20} rx={170} ry={90} fill="#F4ECD8" stroke={LN} strokeWidth={6} />{vach(24).map((_, i) => <circle key={i} cx={-140 + (i * 47) % 280} cy={-70 + (i * 29) % 100} r={6} fill="#E8443A" opacity={0.75} />)}<Khoi x={-10} y={-80} h={300} o={0.3} /></g>
    <Tay x={190 + Math.sin(f / 5) * 10} y={1240} r={58} s={1.25} da={DA_SE} ao={AO_SE} gap={0.3} /><Tay x={900 - Math.sin(f / 5 + 1) * 10} y={1240} r={-58} s={1.25} da={DA_SE} ao={AO_SE} gap={0.4} />
    <ThungXoi x={880} y={1800} s={1.6} /><Oi k={0.25} /></g>;
  if (has("baiDang")) return <g><rect x={-400} y={-400} width={1880} height={2720} fill="#5A4A3A" /><Quang x={300} y={400} r={900} k={0.5} c="#FFE0B0" />{[[160, 1640, "k1"], [960, 1660, "k4"], [560, 1820, "k7"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={1300} e="surprised" flip={i === 1} seed={i * 3} />)}<rect x={-400} y={-400} width={1880} height={2720} fill="#2A2018" opacity={0.35} />
    <g transform="translate(540 980) rotate(-4)"><R x={-300} y={-520} w={600} h={1040} f="#1E1E26" k={10} r={60} /><R x={-268} y={-460} w={536} h={920} f="#F4F6FA" k={0} r={10} /><Quang x={0} y={0} r={600} k={0.3} c="#CFE6FF" />
      <R x={-268} y={-460} w={536} h={70} f="#3A5AA8" k={0} /><Chu x={-240} y={-414} s={30} c="#FFFFFF" b={800}>Tin làng mình</Chu>
      <circle cx={-210} cy={-330} r={36} fill="#C8A08A" stroke={LN} strokeWidth={3} /><Chu x={-160} y={-338} s={26} c="#1E1E26" b={800}>Dân làng</Chu><Chu x={-160} y={-304} s={20} c="#8A8A96" b={500}>3 giờ trước</Chu>
      <Chu x={-240} y={-230} s={36} c="#1E1E26" b={800}>Ba năm lộc Cô</Chu><Chu x={-240} y={-184} s={36} c="#1E1E26" b={800}>về một nhà?</Chu>
      <Chu x={-240} y={-130} s={24} c="#3A3A46" b={500}>Thầy tráo thùng? Giấu tờ</Chu><Chu x={-240} y={-98} s={24} c="#3A3A46" b={500}>trong tay áo? Ai biết lên tiếng!</Chu>
      <R x={-240} y={-70} w={480} h={300} f="#2A1838" k={0} r={8} /><g transform="translate(0 150) scale(0.5)"><XeMay x={0} y={0} s={1} toi /></g><circle cx={150} cy={-10} r={16} fill="#FF7AA2" />
      <path d="M-240 270 H240" stroke="#D8DCE6" strokeWidth={3} /><Chu x={-240} y={310} s={24} c="#5A5A66" b={600}>👍 1,2 nghìn   💬 486 bình luận</Chu>{vach(3).map((_, i) => <R key={i} x={-240} y={340 + i * 34} w={420 - i * 80} h={16} f="#D8DCE6" k={0} r={6} />)}</g>
    <Tay x={300} y={1700} r={20} s={1.4} da="#CE9C74" ao="#5E8A9A" nam /><Oi k={0.3} /></g>;
  if (has("khung")) return <g><rect x={-400} y={-400} width={1880} height={2720} fill="#2A1630" /><Quang x={540} y={700} r={800} k={0.6} c="#FF9AB8" />
    <R x={-400} y={1000} w={1880} h={1400} f="#3E2A3E" k={0} /><P d="M60 1700 H1020 L860 1060 H220Z" f="#B8806A" w={5} /><P d="M100 1680 H980 L840 1080 H240Z" f="none" s="#9A2A3A" w={8} />
    {[[60, 1260, "k3"], [1020, 1250, "k5"], [930, 1180, "k1"], [150, 1180, "k6"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={460} seed={i * 4} flip={(x as number) > 540} />)}
    <Ng who="kham" x={250} y={1240} size={380} e="happy" seed={5} />
    <R x={560} y={1400} w={170} h={44} f="#8A2A2A" k={5} /><ThungKinh x={645} y={1404} s={0.75} chu={false} toi />
    <Ng who="seKhan" x={470} y={1560} size={620} p="point" seed={3} />
    <g stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.9}><path d="M90 420 V340 H170 M910 340 H990 V420 M990 1500 V1580 H910 M170 1580 H90 V1500" /></g><path d="M540 930 V990 M510 960 H570" stroke="#FFFFFF" strokeWidth={4} opacity={0.7} />
    <circle cx={140} cy={470} r={14} fill={f % 30 < 18 ? "#FF2A2A" : "#5A1A1A"} /><Chu x={170} y={482} s={34} c="#FFFFFF" b={800}>REC</Chu><Chu x={940} y={482} s={30} a="end" c="#FFFFFF" b={600}>{`00:0${Math.floor(f / 30) % 10}:${String(14 + (f % 30)).padStart(2, "0")}`}</Chu>
    <R x={880} y={1490} w={80} h={36} f="none" s="#FFFFFF" k={4} r={4} /><R x={886} y={1496} w={50} h={24} f="#FFFFFF" k={0} /><Oi k={0.35} /></g>;
  if (has("gap")) return <g><MatBan /><g>{vach(20).map((_, i) => <Phieu key={i} x={200 + r01(i, 11) * 700} y={1500 + r01(i, 12) * 400} r={r01(i, 13) * 120 - 60} s={4} />)}</g>
    <ToTo x={560} y={1060} s={1.4} r={-6} goc={len(f, 10, 40, 0, 0.35)} /><Tay x={860} y={1240} r={-40} s={1.6} da={DA_KHAM} ao="#24202C" vien="#F4F0E6" gap={0.8} /><Tay x={300} y={1420} r={30} s={1.6} da={DA_KHAM} ao="#24202C" vien="#F4F0E6" nam />
    <Quang x={860} y={830} r={120} k={0.6} c="#FFFFFF" /><Oi k={0.45} c="#140A04" /></g>;
  if (has("tayMo")) return <g><rect x={-400} y={-400} width={1880} height={2720} fill="#3A2418" /><Quang x={300} y={200} r={1200} k={0.8} c="#FFD27A" />
    <g>{vach(40).map((_, i) => <Phieu key={i} x={60 + r01(i, 21) * 960} y={1000 + r01(i, 22) * 900} r={r01(i, 23) * 140 - 70} s={4.2} gap={i === 7} />)}</g>
    <g transform="translate(600 1240)"><Phieu x={0} y={0} r={-12} s={5} gap /><Quang x={70} y={-30} r={90} k={0.6} c="#FFF4D0" /></g>
    <Tay x={720} y={760 + Math.sin(f / 10) * 14} r={196} s={1.6} da={DA_SE} ao={AO_SE} gap={0.5} />
    <g fill="none" stroke="#E8F6FF" strokeWidth={10} opacity={0.4}><path d="M40 300 L80 1900 M1040 300 L1000 1900" /></g><rect x={-400} y={-400} width={1880} height={2720} fill="#C8E6F4" opacity={0.08} /><Oi k={0.45} c="#140A04" /></g>;
  if (has("phang")) return <g><MatBan som /><ToTo x={540} y={980} s={1.5} r={4} goc={len(f, 0, 50, 0.4, 0)} /><Tay x={850} y={1460} r={-30} s={1.6} da={DA_KHAM} ao="#24202C" vien="#F4F0E6" /><Chen x={260} y={1500} s={2.2} /><Oi k={0.3} c="#140A04" /></g>;
  if (has("ten")) return <g><MatBan /><ToTo x={540} y={900} s={1.55} r={-4} ten="Nguyễn Thị Mận" goc={0.3} /><Tay x={170} y={1260} r={20} s={1.5} da={DA_KHAM} ao="#24202C" vien="#F4F0E6" gap={0.9} /><Tay x={910} y={1260} r={-20} s={1.5} da={DA_KHAM} ao="#24202C" vien="#F4F0E6" gap={0.9} /><Oi k={0.45} c="#140A04" /></g>;
  if (has("soNo")) return <g><MatBan /><g transform="translate(540 1000) scale(2.6)"><SoMo x={0} y={0} s={1} mau="#7A2A2A" /></g>
    <g transform="translate(540 1000)">{[["Phạm Văn Tư", "5.000.000"], ["Đinh Thị Hạnh", "12.000.000"], ["Nguyễn Thị Mận", "30.000.000"], ["Bùi Văn Hòa", "8.000.000"]].map(([a, b], i) => <g key={i} transform={`translate(0 ${-180 + i * 110})`}><Chu x={-400} y={0} s={34} c="#2A3A6A" b={600}>{a}</Chu><Chu x={40} y={0} s={34} c={i === 2 ? "#B81E26" : "#2A3A6A"} b={700}>{b}</Chu>{i === 2 && <g><Chu x={-400} y={40} s={24} c="#5A6A8A" b={500}>vay mổ cho con</Chu><R x={-410} y={-44} w={820} h={100} f="none" s="#B81E26" k={4} r={20} /></g>}</g>)}</g>
    <Tay x={760} y={1480 + Math.abs(Math.sin(f / 5)) * -30} r={-14} s={1.5} da={DA_KHAM} ao="#24202C" vien="#F4F0E6" nam /><Oi k={0.45} c="#140A04" /></g>;
  if (has("ngonTay")) return <g><rect x={-400} y={-400} width={1880} height={2720} fill="#1A1222" /><Quang x={540} y={900} r={700} k={0.5} c="#6A4A8A" />
    {[-1, 1].map((k) => <Tay key={k} x={540 + k * 170 + Math.sin(f * 1.7 + k) * 4} y={1500} r={k * 12} s={1.9} da={DA_SE} ao={AO_SE} ngua />)}
    {vach(10).map((_, i) => { const k = i < 5 ? -1 : 1, j = i % 5, x = 540 + k * (170 + (-30 + [0, 20, 40, 60, -90][j] ) * 1.9 * -k * -1), o = 0.4 + 0.4 * Math.sin(f / 8 + i); return <circle key={i} cx={x} cy={1500 - [270, 290, 280, 240, 200][j] * 1.9 * 0.95} r={16} fill="#FFE8F4" opacity={o * 0.5} />; })}<Oi k={0.6} /></g>;
  if (has("tho")) return <g><rect x={-400} y={-400} width={1880} height={2720} fill="#120C18" /><g transform="translate(540 600) scale(3.2)"><P d="M-200 0 H200 V40 H-200Z" f="#2A2228" w={4} /><P d="M-200 40 H200 L190 60 H-190Z" f="#3A3238" w={3} /></g>
    <g transform="translate(540 1040) scale(3)"><Tho x={0} y={0} bac /></g><DenPin x={160} y={1700} r={-60} dai={1200} k={0.55} /><Quang x={540} y={1000} r={420} k={0.5} c="#FFF6DC" />
    <g transform="translate(540 1500)"><P d="M-600 100 Q0 0 600 100 V900 H-600Z" f="#7A1E34" w={8} /></g><Tay x={880} y={1300} r={-150} s={1.5} da={DA_SE} ao={AO_SE} /><Oi k={0.5} /></g>;
  if (has("dan")) return <g><rect x={-400} y={-400} width={1880} height={2720} fill="#D8A870" /><Quang x={900} y={300} r={1300} k={0.8} c="#FFE0A0" />
    <g transform="translate(560 1660) scale(2.5)"><XeMay x={0} y={0} s={1} no={false} /></g>
    <g transform={`translate(${len(f, 0, 40, 330, 260)} ${len(f, 0, 40, 1300, 1240)}) scale(1.5)`}><Tho x={0} y={0} /></g>
    <Tay x={len(f, 0, 40, 400, 330)} y={len(f, 0, 40, 1560, 1500)} r={-20} s={1.2} da={DA_SE} ao={AO_SE} gap={0.4} />
    <g transform="translate(860 1800) rotate(-14)"><R x={-90} y={-60} w={180} h={120} f="#F2D45A" k={5} r={10} /><Chu x={0} y={10} s={30} a="middle" c="#C8202A" b={800}>KẸO</Chu></g><HoiTuong /></g>;
  if (has("khanRoi")) return <g><MatChieu /><g transform="translate(540 1180) scale(4)"><g transform="rotate(8) translate(-100 -86)"><KhanMat f={f} /></g></g><g transform="translate(560 1330) scale(3)"><circle r={10} fill="#C01E26" stroke={LN} strokeWidth={2} /><circle cx={30} cy={2} r={10} fill="#C01E26" stroke={LN} strokeWidth={2} /></g>
    <Tay x={1000} y={700} r={-130} s={1.7} da={DA_KHAM} ao="#24202C" vien="#F4F0E6" gap={0.6} /><Oi k={0.4} /></g>;
  if (has("traKhan")) return <g><MatChieu /><Tay x={330} y={1760} r={20} s={1.7} da={DA_SE} ao={AO_SE} ngua /><Tay x={700} y={1780} r={-20} s={1.7} da={DA_SE} ao={AO_SE} ngua />
    <g transform={`translate(520 ${len(f, 0, 30, 1060, 1200)})`}><P d="M-150 -40 H150 V40 H-150Z" f="#D8262E" w={6} /><path d="M-150 0 H150 M-150 -20 H150" stroke="#A8161E" strokeWidth={4} /></g>
    <Tay x={760} y={len(f, 0, 30, 640, 780)} r={-160} s={1.7} da="#F3D3BE" ao={HONG} vien={VANG} /><HoaDao x={760} y={len(f, 0, 30, 640, 780) - 130} r={14} c={HONG_D} /><Oi k={0.35} /></g>;
  if (has("banTo")) return <g><rect x={-400} y={-400} width={1880} height={2720} fill="#2A0E1E" /><Quang x={540} y={600} r={1000} k={0.7} c="#FF9AB8" />
    <g transform="translate(540 1500)"><R x={-700} y={-20} w={1400} h={60} f="#6A3420" k={8} /><P d="M-720 0 H720 L700 400 H-700Z" f="#E86A90" w={8} /><path d="M-700 120 H700" stroke={VANG} strokeWidth={12} /></g>
    <GuongLuoc x={300} y={1490} s={3} /><g transform="translate(800 1480)">{[-40, 40].map((a, i) => <g key={a}><R x={a - 16} y={-180} w={32} h={180} f="#F8EAD8" k={5} /><path d={`M${a} -184 q${-12 + Math.sin(f / 6 + i) * 5} -30 0 -56 q12 26 0 56Z`} fill="#FFC04A" stroke={LN} strokeWidth={3} /><Quang x={a} y={-210} r={120} k={0.7} c="#FFB040" /></g>)}</g>
    <g transform={`translate(${len(f, 0, 30, 700, 560)} ${len(f, 0, 30, 1300, 1478)}) rotate(-5)`}><R x={-150} y={-12} w={300} h={22} f="#FFFFFF" k={4} /><Quang x={0} y={0} r={200} k={0.4} c="#FFF6E8" /></g>
    <Tay x={len(f, 0, 30, 820, 700)} y={len(f, 0, 30, 1140, 1320)} r={-110} s={1.5} da="#F3D3BE" ao={HONG} vien={VANG} /><Khoi x={540} y={1300} h={600} o={0.2} /><Oi k={0.45} /></g>;
  if (has("moTo")) return <g><rect x={-400} y={-400} width={1880} height={2720} fill="#2A1830" />{[[100, 760, "k2"], [980, 780, "k6"], [300, 700, "k5"], [780, 690, "k8"], [540, 640, "k3"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={(y as number) + 600} size={1000} e="surprised" flip={(x as number) > 540} seed={i * 3} />)}<rect x={-400} y={-400} width={1880} height={2720} fill="#1A0E20" opacity={0.45} />
    {[[80, 300, 50], [1000, 260, 130]].map(([x, y, r], i) => <DenPin key={i} x={x} y={y} r={r} dai={900} k={0.35} />)}
    <ToTo x={540} y={1240} s={1.5} r={3} ten="Nguyễn Thị Mận" goc={0.3} nhau /><Tay x={150} y={1580} r={40} s={1.5} da="#CE9C74" ao="#5E8A9A" gap={0.8} /><Tay x={930} y={1580} r={-40} s={1.5} da="#CE9C74" ao="#5E8A9A" gap={0.8} /><Quang x={540} y={1240} r={500} k={0.4} c="#FFF6DC" /><Oi k={0.4} /></g>;
  if (has("cuong")) return <g><MatBan c="#7A5A3E" c2="#6A4A30" som />{vach(4).map((_, i) => <g key={i} transform={`translate(${540 + (i - 1.5) * 30} ${1300 - i * 120}) rotate(${-4 + i * 3})`}><R x={-330} y={-60} w={660} h={130} f={["#4A6A8A", "#8A4A4A", "#4A7A5A", "#7A6A3A"][i]} k={6} r={6} /><R x={-300} y={-40} w={300} h={70} f="#F8F2E6" k={4} r={4} /><Chu x={-150} y={-6} s={26} a="middle" c="#2A2A3A" b={800}>SỔ CUỐNG PHIẾU</Chu><Chu x={-150} y={22} s={22} a="middle" c="#5A3A3A" b={700}>{`NĂM THỨ ${["NHẤT", "HAI", "BA", "TƯ"][i]}`}</Chu>{vach(14).map((_, j) => <path key={j} d={`M${40 + j * 20} 64 V76`} stroke="#F8F2E6" strokeWidth={6} />)}</g>)}
    <g transform="translate(820 1600)"><circle r={90} fill="none" stroke="#C8202A" strokeWidth={10} opacity={0.85} /><circle r={66} fill="none" stroke="#C8202A" strokeWidth={4} opacity={0.85} /><path d="M0 -36 L10 -10 L38 -10 L16 6 L24 34 L0 18 L-24 34 L-16 6 L-38 -10 L-10 -10Z" fill="#C8202A" opacity={0.85} /></g>
    <Tay x={200} y={1820} r={30} s={1.5} da="#D8AC88" ao="#C8C49A" nam /><Oi k={0.3} c="#140A04" /></g>;
  if (has("kySo")) return <g><MatBan c="#8A6A4A" c2="#7A5A3A" som />
    <g transform="translate(540 960) scale(2.7)"><SoMo x={0} y={0} s={1} mau="#3A5A8A" /></g>
    <g transform="translate(540 960)">{[["Tháng 3", "1.500.000", "đã trả"], ["Tháng 4", "1.500.000", "đã trả"], ["Tháng 5", "2.000.000", "đã trả"], ["Tháng 6", "1.500.000", ""]].map(([a, b, c], i) => <g key={i} transform={`translate(0 ${-190 + i * 110})`}><Chu x={-400} y={0} s={32} c="#2A3A6A" b={600}>{a}</Chu><Chu x={-200} y={0} s={32} c="#2A3A6A" b={700}>{b}</Chu>{c && <Chu x={60} y={0} s={28} c="#2A6A3A" b={600}>{c}</Chu>}{c && <path d={`M240 -10 q20 -24 40 0 t40 -6 t30 8`} stroke="#1E2A5A" strokeWidth={4} fill="none" />}</g>)}</g>
    <g transform="translate(700 1320) rotate(-35)"><R x={-12} y={-150} w={24} h={260} f="#2A4A9A" k={4} r={6} /><P d="M-12 110 L0 150 L12 110Z" f="#C8C8D0" w={3} /></g>
    <Tay x={860} y={1560} r={-40} s={1.6} da={DA_KHAM} ao="#9AA0A4" gap={0.9} /><Tay x={420} y={1700} r={34} s={1.5} da={DA_MAN} ao="#A0674A" /><Oi k={0.3} c="#140A04" /></g>;
  return <g><rect x={-400} y={-400} width={1880} height={2720} fill="#2A1830" /><Chu x={540} y={960} s={40} a="middle" c="#FFF">{id}</Chu></g>;
};

export const CAN_BG: Record<string, BgTap> = {
  bocThamCan: { label: "Ảnh cận tập Bốc thăm lộc Cô (mỗi biến thể một ảnh)",
    variants: { goiXoi: "tay bé Sẻ gói xôi lá chuối", baiDang: "điện thoại: bài đăng 'Ba năm lộc Cô về một nhà?'", khung: "khung máy quay REC: Sẻ bịt mắt bốc thăm, thầy đứng xa", gap: "ngón tay thầy gấp góc phiếu bằng hạt gạo", tayMo: "tay bé mò trong thùng kính, chạm tờ gấp góc", phang: "sáng: góc gấp duỗi phẳng, chén sứ", ten: "tờ phiếu tên 'Nguyễn Thị Mận' trong tay thầy", soNo: "sổ nợ: Nguyễn Thị Mận 30.000.000, ngón tay gõ", ngonTay: "mười đầu ngón tay bé Sẻ run trong tối", tho: "hình dán con thỏ bạc màu dưới yên, đèn pin", dan: "hồi tưởng: tay bé dán con thỏ dưới yên", khanRoi: "khăn đỏ hai nút nằm trên chiếu, tay thầy với", traKhan: "tay giá Cô đặt khăn gấp gọn vào hai tay bé", banTo: "tờ phiếu trắng đặt lên ban cạnh gương lược", moTo: "tay người làng mở tờ gấp góc tên Nguyễn Thị Mận", cuong: "bốn sổ cuống phiếu, con dấu đỏ", kySo: "sổ trả nợ, bút đặt vào tay thầy" }, render: (v) => <CCan variant={v} /> },
};
