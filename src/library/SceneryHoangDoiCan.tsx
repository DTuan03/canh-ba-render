import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { FONT } from "./Overlays";
import { AoGap, AoHau, DO, DO_D, Khoi, LN, MamLe, NamXoi, OcSen, OngHoangDoi, Quang, rnd, VANG, XANH, XANH_D } from "./HoangDoiDo";
import { useHas } from "./SceneryHoangDoi";

/* Mọi cận cảnh của tập "Vay trăm triệu hầu cho bằng bạn" (bg hoangDoiCan, mỗi variant một cận). */
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const INK = "#22202C";

/** Bàn tay nắm từ dưới lên: (0,0) = giữa lòng bàn tay; ống tay kéo xuống dưới. ngon: vẽ ngón đè lên vật (gọi lần hai) */
const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; flip?: boolean; da?: string; ao?: string; kieu?: "xanh" | "nhan" | "tho"; ngon?: boolean }> = ({ x, y, r = 0, s = 1, flip, da = "#E6BC96", ao = "#8A96A8", kieu, ngon }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
    {!ngon && (
      <g>
        <path d="M-74 60 Q-92 300 -130 900 H130 Q96 300 74 60Z" fill={ao} stroke={LN} strokeWidth={8} />
        <path d="M-60 -8 Q-84 60 -66 150 H66 Q84 60 64 -8Z" fill={da} stroke={LN} strokeWidth={7} />
        {kieu === "xanh" && <g><path d="M-84 130 H84 L98 420 H-98Z" fill={XANH_D} stroke={LN} strokeWidth={8} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-86 - i * 2} ${150 + i * 54} L${88 + i * 2} ${184 + i * 54}`} stroke={VANG} strokeWidth={13} />)}<path d="M-104 420 H104" stroke={VANG} strokeWidth={20} /></g>}
        {kieu !== "xanh" && <path d="M-82 120 H82 L86 160 H-86Z" fill={ao} stroke={LN} strokeWidth={7} />}
        <path d="M-96 -30 Q-104 30 -60 70 H60 Q104 30 96 -30 Q0 20 -96 -30Z" fill={da} stroke={LN} strokeWidth={7} />
      </g>
    )}
    {ngon && (
      <g>
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-76 + i * 46} ${-20 - (i === 1 || i === 2 ? 12 : 0)}) rotate(${(i - 1.5) * 6})`}><path d="M-20 60 V-36 Q-20 -62 0 -62 Q20 -62 20 -36 V60Z" fill={da} stroke={LN} strokeWidth={7} /><path d="M-11 -38 Q0 -54 11 -38 V-24 H-11Z" fill="#FBE2CC" stroke="#C89070" strokeWidth={3} />{kieu === "tho" && <path d="M-12 8 h24 M-10 22 h20" stroke="#A87A58" strokeWidth={4} />}{kieu === "nhan" && i > 0 && <g><path d="M-22 14 H22" stroke={VANG} strokeWidth={13} /><path d="M-9 6 L0 -5 L9 6 L0 18Z" fill={["", "#E83A5A", "#50C8E8", "#7AE08A"][i]} stroke={LN} strokeWidth={3} /></g>}</g>)}
        <path d="M-70 62 Q0 84 72 62" stroke={LN} strokeWidth={5} fill="none" opacity={0.4} />
      </g>
    )}
  </g>
);

const NenGo: React.FC<{ toi?: boolean }> = ({ toi }) => (
  <g><rect width={W} height={H} fill={toi ? "#4A3226" : "#A87448"} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <g key={i}><path d={`M0 ${i * 250} H1080`} stroke="#5A3A22" strokeWidth={8} opacity={0.6} /><path d={`M${80 + (i * 173) % 400} ${70 + i * 250} q160 -30 330 0 t380 10 M${40 + (i * 97) % 300} ${150 + i * 250} q200 26 420 -6`} stroke="#6E4628" strokeWidth={5} fill="none" opacity={0.45} /></g>)}</g>
);
const VaiDo: React.FC = () => (
  <g><rect width={W} height={H} fill="#B4241C" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-100 + i * 150} 0 Q${-20 + i * 150} 600 ${-140 + i * 160} 1100 T${-60 + i * 150} 1920`} stroke={i % 2 ? "#7A1410" : "#D8443A"} strokeWidth={i % 2 ? 44 : 22} fill="none" opacity={0.55} />)}{[[200, 300], [860, 240], [150, 1500], [900, 1600]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} stroke={VANG} strokeWidth={9} fill="none"><circle r={62} /><circle r={22} fill={VANG} />{[0, 45, 90, 135, 180, 225, 270, 315].map((q) => <path key={q} d="M0 -62 q24 -32 0 -62 q-24 30 0 62" transform={`rotate(${q})`} />)}<path d="M-150 60 q40 -60 80 0 M70 60 q40 -60 80 0" /></g>)}<path d="M-20 1840 Q540 1760 1100 1840" stroke={VANG} strokeWidth={30} fill="none" /></g>
);
const Chu: React.FC<{ x: number; y: number; s: number; c?: string; w?: number; a?: "start" | "middle"; o?: number; children: React.ReactNode }> = ({ x, y, s, c = INK, w = 800, a = "middle", o = 1, children }) => <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} opacity={o}>{children}</text>;

/** Tờ biên nhận cầm đồ. (0,0) = giữa, 720x560 */
const BienNhan: React.FC<{ ten: string; s?: number; qua?: boolean; ky?: boolean }> = ({ ten, s = 1, qua, ky }) => (
  <g transform={`scale(${s})`}>
    <path d="M-356 -270 L-120 -282 L340 -266 L360 -90 L350 270 L60 282 L-350 268 L-362 40Z" fill="#F6E6B8" stroke={LN} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-4 -276 V276 M-356 -6 H356" stroke="#CDB57C" strokeWidth={5} /><ellipse cx={230} cy={170} rx={80} ry={44} fill="#C8A050" opacity={0.3} />
    <Chu x={0} y={-182} s={72} w={900} c={DO}>BIÊN NHẬN</Chu><path d="M-150 -156 H150" stroke={DO} strokeWidth={6} />
    <Chu x={0} y={-72} s={66} w={900}>{ten}</Chu><Chu x={0} y={6} s={42} w={700}>Cầm: một bộ áo hầu</Chu>
    {qua && <Chu x={0} y={92} s={54} w={900} c="#A81E18">Quá hạn, mất áo.</Chu>}
    {ky && <g><Chu x={-150} y={170} s={32} w={700}>Bên cho vay</Chu><OcSen x={130} y={170} s={0.95} /></g>}
  </g>
);

/** Chữ mực loang dần ra trên giấy */
const MucLoang: React.FC<{ x: number; y: number; s: number; t0: number; chu: string }> = ({ x, y, s, t0, chu }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s}>
        {[...chu].map((c, i) => { const o = interpolate(f, [t0 + i * 4, t0 + i * 4 + 16], [0, 1], clamp); return <tspan key={i} fill="#0A0A12" opacity={o}>{c}</tspan>; })}
      </text>
      {[...chu].map((c, i) => { if (c === " " || i % 3) return null; const o = interpolate(f, [t0 + i * 4 + 6, t0 + i * 4 + 70], [0, 1], clamp), px = x + (i - chu.length / 2 + 0.5) * s * 0.56; return <g key={i} fill="#0A0A12" opacity={o > 0 ? 0.9 : 0}><path d={`M${px - 4} ${y} q-2 ${o * 40} ${0} ${o * (30 + rnd(i) * 44)} q8 ${-o * 10} 8 ${-o * (30 + rnd(i) * 44)}Z`} /><circle cx={px + 2} cy={y + o * (30 + rnd(i) * 44)} r={5 * o} /></g>; })}
    </g>
  );
};

const PIN: React.FC<{ id: string; x?: number; y?: number }> = ({ id, x = 540, y = 760 }) => {
  const f = useCurrentFrame();
  return <g><defs><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={x + Math.sin(f / 13) * 12} cy={y + Math.sin(f / 17) * 10} r={900}><stop offset="0%" stopColor="#FFF4C8" stopOpacity={0.1} /><stop offset="48%" stopColor="#04060E" stopOpacity={0.12} /><stop offset="78%" stopColor="#04060E" stopOpacity={0.86} /><stop offset="100%" stopColor="#04060E" stopOpacity={0.96} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></g>;
};

const MuoiHaiTo: React.FC<{ xong?: boolean }> = ({ xong }) => {
  const f = useCurrentFrame() + (xong ? 300 : 0);
    const T = ["Lê Thị Hạnh", "Phạm Văn Tú", "Đỗ Thị Nga", "Vũ Thị Mận", "Bùi Văn Sáu", "Hoàng Thị Liên", "Ngô Thị Xuân", "Đặng Văn Lợi", "Trịnh Thị Bé", "Dương Thị Hoa", "Phan Thị Cúc", "Trần Thị Lụa"];
    return (
      <g><rect width={W} height={H} fill="#7A1E18" /><g opacity={0.5}>{[0, 1, 2, 3].map((i) => <circle key={i} cx={(i % 2) * 1080} cy={260 + i * 460} r={170} fill="none" stroke={VANG} strokeWidth={14} />)}</g><Quang x={540} y={760} r={1000} c="#A8F8C0" o={0.45} id="cb12" />
        {T.map((t, i) => { const t1 = i === 11 ? 172 : 4 + i * 8, a = interpolate(f, [t1, t1 + 18], [0, 1], clamp), cot = i % 2, hang = Math.floor(i / 2); const cuoi = i === 11; const x = cuoi ? 540 : cot ? 780 : 300, y = cuoi ? 1010 : 300 + hang * 146; return <g key={t} opacity={a} transform={`translate(${x + (1 - a) * (cot ? 500 : -500)} ${y}) rotate(${cuoi ? -2 : (rnd(i) - 0.5) * 14})`}><BienNhan ten={t} s={cuoi ? 1.02 : 0.62} ky /></g>; })}
      </g>
    );
  };

/* ---------- từng cận ---------- */
const DienThoai: React.FC = () => {
  const f = useCurrentFrame();
  const cuon = interpolate(f, [174, 212], [0, 980], clamp);
  const bai = (y: number, ten: string, chu: string, hinh: React.ReactNode, tim: string) => (
    <g transform={`translate(0 ${y})`}><circle cx={-240} cy={50} r={36} fill="#E86A8A" stroke={LN} strokeWidth={4} /><Chu x={-188} y={48} s={34} w={900} a="start">{ten}</Chu><Chu x={-188} y={84} s={26} w={600} a="start" c="#7A7A88">{chu}</Chu><rect x={-296} y={110} width={592} height={640} fill="#8A1E1A" />{hinh}<path d="M-262 800 q-26 -30 0 -40 q18 -2 22 16 q6 -18 24 -14 q22 12 -4 40 l-20 20Z" fill={tim === "0" ? "#C8C8D0" : "#E8304A"} /><Chu x={-196} y={818} s={36} w={900} a="start">{tim}</Chu></g>
  );
  return (
    <g>
      <NenGo toi /><Quang x={540} y={760} r={900} c="#A8C8F0" o={0.5} id="cdt" />
      <Tay x={540} y={1470} s={1.7} da="#DDB088" ao="#8A6A7A" />
      <g transform="translate(540 760)">
        <rect x={-336} y={-650} width={672} height={1330} rx={64} fill="#15161C" stroke={LN} strokeWidth={10} /><clipPath id="cdtc"><rect x={-304} y={-612} width={608} height={1250} rx={36} /></clipPath>
        <g clipPath="url(#cdtc)"><rect x={-304} y={-612} width={608} height={1250} fill="#F6F6FA" />
          <g transform={`translate(0 ${-470 - cuon})`}>
            {bai(0, "Đồng Thanh Hà", "Chín mâm tạ ơn Thánh", <g><Quang x={0} y={440} r={360} c="#FFD060" o={0.8} id="cdt1" />{[-190, -64, 64, 190].map((x, i) => <g key={x} transform={`translate(${x} ${738 - (i % 2) * 20})`}><MamLe s={0.76} v={i} /></g>)}</g>, "1.208")}
            {bai(980, "Thoa Nguyễn", "Mâm xôi con dâng Thánh", <g><Quang x={0} y={440} r={320} c="#FFD890" o={0.5} id="cdt2" /><rect x={-296} y={560} width={592} height={190} fill="#6A3A22" /><ellipse cx={0} cy={600} rx={210} ry={50} fill="#F0EEE6" stroke={LN} strokeWidth={6} /><path d="M-150 590 Q-130 450 0 436 Q130 450 150 590 Q0 630 -150 590Z" fill="#F0DE9C" stroke={LN} strokeWidth={6} />{Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={-110 + rnd(i) * 220} cy={486 + rnd(i, 2) * 110} rx={10} ry={6} fill={i % 4 ? "#FFF8DC" : "#C89A3A"} />)}</g>, "0")}
          </g>
          <rect x={-304} y={-612} width={608} height={128} fill="#C22A50" /><Chu x={0} y={-526} s={44} w={900} c="#fff">HỘI ĐỒNG THÁNH MẪU</Chu>
        </g>
      </g>
      {cuon === 0 && Array.from({ length: 12 }).map((_, i) => { const t = ((f * 1.5 + i * 22) % 260) / 260; return <path key={i} transform={`translate(${720 + Math.sin(t * 8 + i) * 90} ${1180 - t * 900}) scale(${0.7 + rnd(i) * 0.8})`} d="M0 20 Q-46 -14 -24 -34 Q-6 -42 0 -22 Q6 -42 24 -34 Q46 -14 0 20Z" fill="#F0405A" stroke={LN} strokeWidth={4} opacity={Math.sin(t * 3.14)} />; })}
      {f > 322 && <g transform={`translate(540 600) scale(${interpolate(f, [322, 334], [0, 1], clamp)})`}><circle r={84} fill="#FFD040" stroke={LN} strokeWidth={8} /><path d="M-46 -22 q18 -24 36 0 M10 -22 q18 -24 36 0" stroke={LN} strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-50 12 H50 Q44 60 0 60 Q-44 60 -50 12Z" fill="#7A1E22" stroke={LN} strokeWidth={7} /><path d="M-40 16 H40 V28 H-40Z" fill="#fff" /></g>}
    </g>
  );
};

const ToKe: React.FC = () => {
  const f = useCurrentFrame();
  const ve = interpolate(f, [238, 336], [0, 1], clamp);
  const px = interpolate(ve, [0, 0.3, 0.6, 1], [500, 560, 700, 690]), py = interpolate(ve, [0, 0.3, 0.6, 1], [1150, 1130, 1090, 1150]);
  return (
    <g>
      <NenGo />
      <g transform="translate(140 260) rotate(-12)"><path d="M0 0 L-90 -110 Q10 -190 110 -110Z" fill="#F06A90" stroke={LN} strokeWidth={7} />{[-60, -30, 0, 30, 60].map((a) => <path key={a} d={`M0 0 L${a} -140`} stroke={VANG} strokeWidth={6} />)}</g>
      <g transform="translate(220 1620) rotate(8) scale(1.3)"><rect x={-90} y={-120} width={180} height={220} rx={10} fill="#3A3E48" stroke={LN} strokeWidth={7} /><rect x={-68} y={-98} width={136} height={50} fill="#A8E0C0" /><Chu x={0} y={-58} s={22} w={900}>120.000.000</Chu>{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-64 + c * 46} y={-26 + r * 38} width={36} height={28} rx={5} fill="#C8CCD4" />))}</g>
      <g transform="rotate(-2 540 760)">
        <path d="M170 130 H910 V1270 H170Z" fill="#FFFDF2" stroke={LN} strokeWidth={8} /><path d="M236 130 V1270" stroke="#E8A0A0" strokeWidth={4} />
        <Chu x={560} y={218} s={56} w={900} c={DO}>KÊ LỄ MƯỜI HAI MÂM</Chu>
        {["Mâm Công Đồng", "Mâm Tam Tòa Thánh Mẫu", "Mâm hàng Quan", "Mâm hàng Chầu", "Mâm hàng Ông", "Mâm hàng Cô", "Mâm hàng Cậu", "Mâm hoa quả", "Mâm oản lộc", "Mâm bánh kẹo", "Mâm nước ngọt", "Mâm tiền lộc"].map((t, i) => <g key={t}><path d={`M190 ${300 + i * 62} H890`} stroke="#B8C8E0" strokeWidth={3} /><Chu x={206} y={290 + i * 62} s={32} w={800} a="start" c="#2A3A7A">{i + 1}</Chu><Chu x={258} y={290 + i * 62} s={36} w={700} a="start">{t}</Chu><Chu x={800} y={290 + i * 62} s={32} w={800} c="#A8322A">10 triệu</Chu></g>)}
        <OcSen x={620} y={1140} s={1.1} ve={ve} />
      </g>
      <g transform={`translate(${px + 60} ${py - 10})`}><path d="M-50 10 L60 -150 L92 -128 L-18 30 L-58 44Z" fill="#2A4AB0" stroke={LN} strokeWidth={7} /><g transform="translate(120 10) rotate(-28)"><Tay x={0} y={0} s={0.95} kieu="nhan" ao="#8E3A7A" da="#F0CCA8" /><Tay x={-8} y={-10} s={0.95} kieu="nhan" ngon da="#F0CCA8" /></g></g>
    </g>
  );
};

const HuongTat: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#3A1010" /><Quang x={760} y={360} r={900} c="#FF9A50" o={0.5} id="cht" />
      <path d="M0 1500 L760 560 H1000 L1080 1920 H0Z" fill="#8A1E18" stroke={VANG} strokeWidth={9} />
      {Array.from({ length: 12 }).map((_, j) => 11 - j).map((i) => {
        const q = i / 11, s = 0.34 + Math.pow(1 - q, 1.7) * 1.2, x = 250 + Math.pow(q, 0.7) * 560, y = 1560 - Math.pow(q, 0.62) * 980;
        const t = i < 3 ? [131, 171, 204][i] : 226 + (i - 3) * 8, tat = f > t, on = interpolate(f, [t - 6, t], [1, 0], clamp);
        const toi = interpolate(f, [t, t + 12], [0, 0.5], clamp);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <g transform="translate(-60 -30)"><MamLe s={1.15} v={i} /></g>
            {toi > 0 && <path d="M-270 0 L-120 -860 H20 L150 0Z" fill="#0A0408" opacity={toi * 0.8} />}
            <g transform="translate(190 20)"><path d="M-56 -80 H56 Q62 -24 36 0 H-36 Q-62 -24 -56 -80Z" fill="#EEF0EC" stroke={LN} strokeWidth={6} /><path d="M-48 -50 q24 -16 48 0 q24 16 48 0" stroke="#2E62B4" strokeWidth={7} fill="none" /><ellipse cy={-80} rx={56} ry={12} fill="#B8A888" stroke={LN} strokeWidth={5} />
              <line x1={0} y1={-84} x2={0} y2={-310} stroke="#B8322C" strokeWidth={11} />
              {on > 0 && <g opacity={on}><circle cy={-318} r={70} fill="#FF8A30" opacity={0.35} /><circle cy={-318} r={16} fill="#FFD060" /><circle cy={-318} r={9} fill="#FF5A20" /></g>}
              {tat && <g><circle cy={-314} r={9} fill="#4A4248" /><path d={`M0 -320 q${18 + Math.sin(f / 9) * 8} -50 34 -20 q20 60 46 110 q10 50 -6 90`} stroke="#C8C4CC" strokeWidth={13} fill="none" strokeLinecap="round" opacity={interpolate(f, [t, t + 10, t + 110], [0, 0.75, 0.2], clamp)} style={{ filter: "blur(4px)" }} /></g>}
            </g>
          </g>
        );
      })}
    </g>
  );
};

const NenBep: React.FC<{ id: string; toi?: boolean }> = ({ id, toi }) => (
  <g><rect width={W} height={H} fill="#5E5040" /><g style={{ filter: "blur(9px)" }}><rect x={620} y={0} width={340} height={1120} fill="#D0603A" /><path d="M640 1120 V180 L790 60 L940 180 V1120" fill="#F0B850" opacity={0.5} /><rect x={40} y={420} width={420} height={26} fill="#3A2A1E" />{[90, 190, 290, 390].map((x, i) => <rect key={x} x={x} y={320} width={66} height={100} fill={["#C85040", "#D8C060", "#6A9A70", "#B0B8C0"][i]} />)}<circle cx={240} cy={120} r={46} fill="#FFF4C0" /></g><Quang x={240} y={120} r={900} c="#FFD890" o={toi ? 0.4 : 0.7} id={id} /></g>
);

const Can: Record<string, React.FC> = {
  dienThoai: DienThoai,
  toKe: ToKe,
  bienNhan: () => {
    const f = useCurrentFrame();
    return <g><VaiDo /><g transform={`translate(540 ${interpolate(f, [0, 40], [860, 720], clamp)}) rotate(-4)`}><BienNhan ten="Trần Thị Lụa" s={1.22} /></g><path d="M-20 1120 Q280 1000 540 1060 Q820 1120 1100 990 V1400 Q800 1500 540 1420 Q240 1360 -20 1480Z" fill="#C42A20" stroke={LN} strokeWidth={9} /><path d="M-20 1150 Q280 1030 540 1090 Q820 1150 1100 1020" stroke={VANG} strokeWidth={22} fill="none" /></g>;
  },
  mucLoang: () => (
    <g><NenGo toi /><Tay x={150} y={1040} r={38} s={1.2} da="#DDB088" ao="#8A6A7A" /><g transform="translate(540 700) rotate(-3)"><path d="M-430 -400 L-140 -416 L414 -396 L432 -80 L420 420 L80 436 L-424 414 L-436 60Z" fill="#F6E6B8" stroke={LN} strokeWidth={9} strokeLinejoin="round" /><path d="M0 -410 V430 M-432 10 H428" stroke="#CDB57C" strokeWidth={6} />
      <Chu x={0} y={-292} s={78} w={900} c={DO}>BIÊN NHẬN</Chu><Chu x={0} y={-184} s={62} w={900}>Trần Thị Lụa</Chu><Chu x={0} y={-116} s={42} w={700}>Cầm: một bộ áo hầu</Chu><Chu x={0} y={-44} s={46} w={900} c="#A81E18">Quá hạn, mất áo.</Chu>
      <MucLoang x={0} y={112} s={84} t0={92} chu="Nguyễn Thị Thoa" /><MucLoang x={0} y={268} s={84} t0={196} chu="6 giờ sáng" /></g>
      <Tay x={170} y={1030} r={38} s={1.2} ngon da="#DDB088" /><PIN id="cml" y={780} /></g>
  ),
  huongTat: HuongTat,
  namXoi: () => {
    const f = useCurrentFrame();
    return <g><NenBep id="cnx" /><path d="M-20 1060 H1100 V1180 H-20Z" fill="#B07A48" stroke={LN} strokeWidth={9} /><path d="M-20 1180 H1100 V1920 H-20Z" fill="#7A4E2C" stroke={LN} strokeWidth={9} /><path d="M40 1110 q200 -20 420 0 M560 1140 q200 16 460 -6" stroke="#8A5A30" strokeWidth={6} fill="none" /><g transform="translate(500 1070)"><NamXoi s={1.75} /></g>
      <g transform={`translate(${940 + Math.sin(f / 18) * 6} 960)`}><path d="M60 -420 Q180 -200 150 60 L300 60 V-500Z" fill="#8A96A8" stroke={LN} strokeWidth={9} /><path d="M140 -20 Q40 -10 -50 60 Q-90 96 -60 116 H120 Q190 110 190 30Z" fill="#D8A67E" stroke={LN} strokeWidth={8} /><path d="M-40 76 q40 14 70 -10 M-10 100 q40 6 70 -12" stroke={LN} strokeWidth={5} fill="none" /><path d="M40 20 l26 14" stroke="#A8463A" strokeWidth={7} /></g></g>;
  },
  xoiKhoi: () => {
    const f = useCurrentFrame();
    const dy = interpolate(f, [0, 50], [160, 0], clamp), nong = interpolate(f, [96, 136], [0, 1], clamp);
    return <g><NenBep id="cxk" toi /><rect width={W} height={H} fill="#0A140E" opacity={0.35} /><Quang x={540} y={720} r={760} c="#FFE8B0" o={0.55} id="cxk2" /><g transform={`translate(0 ${dy})`}><Tay x={540} y={1060} s={1.75} kieu="xanh" ao={XANH} da="#E6BC96" /><g transform="translate(540 1030)"><NamXoi s={1.6} /></g><Tay x={540} y={1080} s={1.75} kieu="xanh" ngon /></g><g opacity={nong}><Khoi x={540} y={800} h={760} w={150} n={7} o={0.7} /><Khoi x={540} y={840} h={420} w={90} n={5} o={0.8} /></g></g>;
  },
  moLa: () => {
    const f = useCurrentFrame();
    const mo = interpolate(f, [24, 108], [0.22, 1], clamp);
    return <g><NenBep id="cmo" toi /><Quang x={540} y={760} r={700} c="#FFE8B0" o={0.5} id="cmo2" /><g transform={`translate(${-mo * 60} 0)`}><Tay x={210} y={1010} r={24} s={1.35} kieu="xanh" ao={XANH} /></g><g transform={`translate(${mo * 60} 0)`}><Tay x={870} y={1010} r={-24} s={1.35} kieu="xanh" ao={XANH} flip /></g><g transform="translate(540 1010)"><NamXoi s={1.85} mo={mo} giay khoi /></g><g transform={`translate(${-mo * 60} 0)`}><Tay x={220} y={990} r={24} s={1.35} ngon /></g><g transform={`translate(${mo * 60} 0)`}><Tay x={860} y={990} r={-24} s={1.35} ngon flip /></g></g>;
  },
  giayBao: () => {
    const f = useCurrentFrame();
    const run = Math.sin(f / 2.2) * 2.4;
    return (
      <g><NenBep id="cgb" /><g transform={`translate(${run} ${Math.sin(f / 2.9) * 2})`}>
        <Tay x={120} y={1010} r={30} s={1.3} da="#DDB088" kieu="xanh" ao={XANH} /><Tay x={960} y={1010} r={-30} s={1.3} da="#DDB088" kieu="xanh" ao={XANH} flip />
        <g transform="translate(540 680) rotate(1.5)"><path d="M-430 -470 L-10 -484 L420 -468 L434 10 L424 470 L0 482 L-420 466 L-436 -10Z" fill="#FFFDF4" stroke={LN} strokeWidth={9} strokeLinejoin="round" /><path d="M-434 -4 L434 6 M-4 -482 L2 480" stroke="#CFC8B4" strokeWidth={8} /><path d="M-434 -4 L-4 -482 L434 6 L2 480Z" fill="#000" opacity={0.03} />
          <ellipse cx={250} cy={-300} rx={130} ry={84} fill="#E8C860" opacity={0.36} /><ellipse cx={-280} cy={330} rx={110} ry={70} fill="#E8C860" opacity={0.36} /><path d="M120 300 q60 -50 130 0 q40 60 -30 90 q-90 20 -100 -90Z" fill="#E8C860" opacity={0.26} />
          <Chu x={0} y={-378} s={32} w={700}>TRƯỜNG ĐẠI HỌC</Chu><path d="M-110 -356 H110" stroke={INK} strokeWidth={4} /><Chu x={0} y={-240} s={74} w={900} c={DO}>GIẤY BÁO</Chu><Chu x={0} y={-160} s={74} w={900} c={DO}>NHẬP HỌC</Chu>
          <Chu x={0} y={-66} s={36} w={600}>Thí sinh</Chu><Chu x={0} y={14} s={70} w={900}>Nguyễn Minh Đức</Chu><path d="M-300 46 H300" stroke={INK} strokeWidth={3} strokeDasharray="8 8" />
          <Chu x={0} y={130} s={38} w={700}>Hạn cuối nhập học</Chu><Chu x={0} y={206} s={58} w={900} c="#A81E18">17 giờ ngày 18 tháng 9</Chu><circle cx={270} cy={350} r={74} fill="none" stroke={DO} strokeWidth={8} opacity={0.7} /><path d="M270 306 l12 28 h30 l-24 18 l10 30 l-28 -18 l-28 18 l10 -30 l-24 -18 h30Z" fill={DO} opacity={0.7} />
          <g transform="translate(-196 268) rotate(-30)"><ellipse rx={27} ry={14} fill="#FFF6D0" stroke="#A8843C" strokeWidth={5} /><path d="M-12 -4 q12 -6 22 0" stroke="#fff" strokeWidth={5} fill="none" /></g></g>
        <Tay x={126} y={990} r={30} s={1.3} ngon da="#DDB088" /><Tay x={954} y={990} r={-30} s={1.3} ngon da="#DDB088" flip /></g></g>
    );
  },
  ongCan: () => {
    const f = useCurrentFrame();
    const linh = (x: number, y: number, flip?: boolean) => <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}><path d="M-70 0 Q-84 -90 -50 -150 Q0 -176 44 -150 Q70 -90 110 -30 L100 0Z" fill="#3E5A48" stroke={LN} strokeWidth={6} /><circle cx={0} cy={-200} r={46} fill="#D8A67E" stroke={LN} strokeWidth={6} /><path d="M-56 -212 Q0 -300 56 -212Z" fill="#C8A860" stroke={LN} strokeWidth={6} /><circle cy={-270} r={9} fill={DO} /><path d="M-16 -196 h8 M14 -196 h8 M-4 -178 h14" stroke={LN} strokeWidth={4} /><path d="M20 -120 Q70 -110 100 -90" stroke="#3E5A48" strokeWidth={30} strokeLinecap="round" /><circle cx={106} cy={-88} r={17} fill="#D8A67E" stroke={LN} strokeWidth={5} /><path d="M100 -108 q26 -26 44 4 l-6 22 h-36Z" fill="#FFF8E4" stroke={LN} strokeWidth={5} /></g>;
    return (
      <g><rect width={W} height={H} fill="#0C1A16" /><Quang x={760} y={560} r={900} c="#4AAE74" o={0.55} id="coc" />
        {/* trại quân đêm: cờ, lều, lửa, lính bẻ đôi nắm cơm */}
        <g opacity={0.92}><path d="M-20 760 L110 520 L240 760Z M180 760 L300 570 L420 760Z" fill="#2E4438" stroke={LN} strokeWidth={6} /><path d="M120 520 V380 q60 -20 100 14 v54 q-50 -26 -100 -4" fill={DO_D} stroke={LN} strokeWidth={6} /><rect y={760} width={760} height={420} fill="#1C2A22" />
          <Quang x={250} y={990} r={420} c="#FF9A40" o={0.8} id="col" />{linh(90, 1060)}{linh(404, 1060, true)}
          <g transform="translate(255 1090)"><path d="M-70 0 L60 -24 M70 0 L-60 -24" stroke="#6A4226" strokeWidth={20} strokeLinecap="round" /><path d={`M-40 -20 Q-56 -70 ${-14 + Math.sin(f / 4) * 8} -124 Q${6} -80 ${20 + Math.sin(f / 3) * 6} -106 Q52 -60 40 -20Z`} fill="#FF8A28" stroke="#C8401A" strokeWidth={5} /><path d="M-18 -18 Q-22 -50 0 -76 Q22 -50 18 -18Z" fill="#FFE070" /></g></g>
        <OngHoangDoi x={812} y={2330} s={1.6} id="oc" quang={0.7} /></g>
    );
  },
  bienNhan12: () => <MuoiHaiTo />,
  bienNhan12Xong: () => <MuoiHaiTo xong />,
  ongNhin: () => {
    return <g><rect width={W} height={H} fill="#3A1414" /><g opacity={0.8} style={{ filter: "blur(4px)" }}>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${60 + i * 240} 1240)`}><AoHau v={i * 2 + 1} s={1.25} khan lay={0.3} id={`cn${i}`} /></g>)}</g><rect width={W} height={H} fill="#06140C" opacity={0.4} /><OngHoangDoi x={540} y={2700} s={1.9} id="cong" quang={0.85} pose="dung" /></g>;
  },
  bacLua: () => {
    const f = useCurrentFrame();
    const n = interpolate(f, [205, 285], [0, -170], clamp);
    return (
      <g><rect width={W} height={H} fill="#BFE0E8" /><Quang x={840} y={260} r={700} c="#FFE8A0" o={0.9} id="cbl" /><circle cx={840} cy={260} r={70} fill="#FFF6D0" />
        <path d="M0 620 Q200 380 420 540 Q640 320 860 500 Q980 420 1080 520 V900 H0Z" fill="#7AA8A0" /><path d="M0 760 Q260 560 560 700 Q820 580 1080 700 V1100 H0Z" fill="#5E9A62" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${790 + i * 44} Q270 ${660 + i * 50} 560 ${740 + i * 46} Q820 ${670 + i * 50} 1080 ${750 + i * 46}`} stroke="#3E7444" strokeWidth={15} fill="none" strokeDasharray="34 9" />)}
        {/* khung cửa phòng trọ, bậc xi măng */}
        <path d="M0 0 H150 V1920 H0Z" fill="#B8A88C" stroke={LN} strokeWidth={8} /><path d="M150 0 V1060" stroke="#6A4430" strokeWidth={36} /><rect x={20} y={420} width={100} height={64} fill="#2E62A8" stroke={LN} strokeWidth={5} /><Chu x={70} y={465} s={34} w={900} c="#fff">P.12</Chu>
        <path d="M0 1060 H1080 V1240 H0Z" fill="#D8D4C8" stroke={LN} strokeWidth={8} /><rect y={1240} width={W} height={680} fill="#A8A294" stroke={LN} strokeWidth={8} /><path d="M300 1090 q80 40 60 110 M800 1260 q-50 120 30 220" stroke={LN} strokeWidth={5} fill="none" opacity={0.5} />
        <g transform={`translate(0 ${n})`}><Tay x={290} y={1170} r={16} s={1.3} kieu="tho" da="#C8946A" ao="#6A5A7A" /><Tay x={870} y={1170} r={-16} s={1.3} kieu="tho" da="#C8946A" ao="#6A5A7A" flip /><g transform="translate(580 1170)"><AoGap v={0} s={1.5} id="cblao" /></g><Tay x={300} y={1150} r={16} s={1.3} ngon kieu="tho" da="#C8946A" /><Tay x={860} y={1150} r={-16} s={1.3} ngon kieu="tho" da="#C8946A" flip /></g>
        {n < -100 && [0, 1].map((i) => { const t = ((f + i * 30) % 60) / 60; return <path key={i} d="M0 -16 q-14 20 0 30 q14 -10 0 -30Z" transform={`translate(${520 + i * 130} ${420 + t * t * 420})`} fill="#A8E0F8" stroke={LN} strokeWidth={4} opacity={1 - t * 0.5} />; })}
      </g>
    );
  },
  xoiNguoi: () => {
    const f = useCurrentFrame();
    return (
      <g><defs><linearGradient id="cxn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A4A7A" /><stop offset="60%" stopColor="#E88A5E" /><stop offset="100%" stopColor="#FFD08A" /></linearGradient></defs><rect width={W} height={760} fill="url(#cxn)" /><circle cx={700} cy={560} r={62} fill="#FFE8A8" /><Quang x={700} y={560} r={460} c="#FFD890" o={0.7} id="cxnq" />
        <path d="M0 640 Q300 600 620 634 T1080 620 V760 H0Z" fill="#6A5A6E" /><path d="M0 700 H1080 V900 H0Z" fill="#C88A78" />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${(i * 149 + f * 0.5) % 1080} ${716 + (i % 6) * 28} h${50 + (i % 3) * 40}`} stroke="#FFE0B0" strokeWidth={6} opacity={0.6} strokeLinecap="round" />)}
        {/* đường đê vắng uốn vào xa */}
        <path d="M0 900 Q540 840 1080 880 V1160 H0Z" fill="#6E7A4A" /><path d="M760 700 Q700 780 860 840 Q1000 920 820 1010 Q700 1080 760 1160 H1010 Q950 1080 1060 990 Q1120 900 900 820 Q760 770 784 700Z" fill="#D8B890" stroke="#8A7050" strokeWidth={5} />
        {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${i * 52} ${1130 - (i % 4) * 34} q${-8 + Math.sin(f / 16 + i) * 5} -34 ${-14 + Math.sin(f / 16 + i) * 8} -54 M${i * 52 + 8} ${1130 - (i % 4) * 34} q8 -30 18 -44`} stroke="#4A5E34" strokeWidth={5} fill="none" />)}
        {/* cột hiên, bậc cửa đá */}
        <rect x={0} y={0} width={120} height={1200} fill="#7A3A26" stroke={LN} strokeWidth={8} /><rect x={28} y={0} width={20} height={1200} fill="#9A5238" /><path d="M-20 1200 H140 V1130 H-20Z" fill="#A8A296" stroke={LN} strokeWidth={7} /><path d="M0 0 H1080 V70 H0Z" fill="#5A2A1C" /><g transform={`translate(330 70) rotate(${Math.sin(f / 26) * 3})`}><path d="M0 0 V70" stroke={LN} strokeWidth={5} /><ellipse cy={130} rx={58} ry={62} fill={DO} stroke={LN} strokeWidth={6} /><path d="M-30 78 Q-44 130 -30 182 M30 78 Q44 130 30 182" stroke="#FFB070" strokeWidth={5} fill="none" /><path d="M0 192 v50" stroke={VANG} strokeWidth={10} /></g>
        <path d="M-20 1160 H1100 V1340 H-20Z" fill="#B8B0A0" stroke={LN} strokeWidth={9} /><rect y={1340} width={W} height={580} fill="#8A8274" stroke={LN} strokeWidth={9} /><path d="M120 1190 q200 30 380 0 M700 1300 q120 -20 300 0" stroke={LN} strokeWidth={4} fill="none" opacity={0.4} />
        <g transform="translate(480 1200)"><ellipse cy={10} rx={330} ry={56} fill="#000" opacity={0.25} /><ellipse rx={310} ry={52} fill="#F4F2EA" stroke={LN} strokeWidth={8} /><ellipse cy={-8} rx={240} ry={34} fill="none" stroke="#3A6AC0" strokeWidth={7} /><g transform="translate(0 2)"><NamXoi s={1.25} /></g></g>
        {/* chiếc lá gạo rơi cạnh đĩa */}
        {[0, 1, 2].map((i) => { const t = ((f * 0.7 + i * 110) % 330) / 330; return <path key={i} d="M0 0 q20 -18 40 2 q-18 22 -40 -2" transform={`translate(${200 + i * 330 + Math.sin(t * 8) * 60} ${200 + t * 1050}) rotate(${t * 420})`} fill="#C8923A" stroke={LN} strokeWidth={3} />; })}
      </g>
    );
  },
};
export const HOANG_DOI_CAN: Record<string, string> = {
  dienThoai: "điện thoại, nhóm đồng: ảnh mâm lễ đầy tim, kéo xuống ảnh mâm xôi 0 lượt thích, một mặt cười",
  toKe: "tờ kê lễ mười hai mâm, tay đeo nhẫn ký đuôi chữ cuộn như con ốc",
  bienNhan: "mảnh biên nhận cầm áo ló giữa nếp áo đỏ",
  mucLoang: "biên nhận trong ánh đèn pin, mực tự loang thành tên và giờ",
  huongTat: "hàng mười hai mâm, mười hai nén hương tắt lần lượt, khói rũ xuống",
  namXoi: "nắm xôi nguội gói lá chuối trên ghế con, bàn tay thằng bé",
  xoiKhoi: "tay áo xanh quấn ghệt nâng nắm xôi, khói bốc nghi ngút",
  moLa: "hai tay mở lớp lá chuối, lộ tờ giấy lót và xôi",
  giayBao: "giấy báo nhập học nhăn, loang mỡ, dính một hạt xôi",
  ongCan: "cận Ông Hoàng Đôi, sau là trại quân, hai người lính bẻ đôi nắm cơm",
  bienNhan12: "mười hai tờ biên nhận bay vào, tờ nào cũng chữ ký con ốc",
  bienNhan12Xong: "như bienNhan12, mười hai tờ đã xòe sẵn",
  ongNhin: "cận Ông Hoàng Đôi nhìn xuống, sau là hàng áo",
  bacLua: "bậc cửa phòng trọ vùng đồi chè, tay người đàn bà nâng bộ áo gấp",
  xoiNguoi: "nắm xôi nguội trên đĩa ở bậc cửa đền chiều muộn, sông và đường đê vắng",
};
export const HoangDoiCan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const k = Object.keys(Can).find(has) ?? "namXoi";
  const V = Can[k];
  return <V />;
};
