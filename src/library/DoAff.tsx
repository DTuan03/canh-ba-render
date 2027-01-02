import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { AmChe, CHE_THAT, ChenChe } from "./DoChe";

/*
 * ĐỒ VẬT LỒNG VÀO TRUYỆN (tiếp thị liên kết đợt 2, người làm kênh duyệt 28/12/2026, xem docs/AFF.md mục 2c).
 * Năm món, vẽ như đồ nhà quê bình thường, KHÔNG nhãn hiệu, không chữ: đèn dầu thủy tinh cổ, bộ ấm chén sứ trắng xanh,
 * chai nước rửa bát, đôi tất len cổ cao, hộp mứt lạc Tết. Dùng hai cách:
 *   1. Cận cảnh cả khung: bối cảnh "closeupAff", variant = denDau | amChen | nuocRuaBat | tatLen | mutLac.
 *   2. Đặt vào bất kỳ cảnh nào qua lớp tiền cảnh "front": denDau@y · amChen@y · chaiRuaBat@y · tatLen@y · mutLac@y
 *      (y = độ cao mép dưới món, khung 1920; mặc định 1760; thêm "L" đứng trước để đặt góc trái: denDauL@1700).
 */

const L = LINE;

/** Đèn dầu thủy tinh cổ (bầu dầu tròn, cổ đồng, bóng loe): gốc (0,0) = đáy đế; cao ~170 ở s=1 */
export const DenDauThuyTinh: React.FC<{ x?: number; y?: number; s?: number; f?: number; chay?: boolean }> = ({ x = 0, y = 0, s = 1, f = 0, chay = true }) => {
  const lay = Math.sin(f / 5) * 3 + Math.sin(f / 2.3) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {chay && <ellipse cx={0} cy={-110} rx={120} ry={130} fill="#FFC56A" opacity={0.16} />}
      {/* đế */}
      <path d="M-34 0 L34 0 L26 -14 L-26 -14Z" fill="#B88A3E" stroke={L} strokeWidth={2.5} />
      <path d="M-20 -14 L20 -14 L14 -30 L-14 -30Z" fill="#8A6230" stroke={L} strokeWidth={2.5} />
      {/* bầu dầu thủy tinh */}
      <path d="M-14 -30 Q-46 -46 -44 -72 Q-40 -96 0 -98 Q40 -96 44 -72 Q46 -46 14 -30Z" fill="#DCEAF2" opacity={0.92} stroke={L} strokeWidth={2.5} />
      <path d="M-38 -66 Q-36 -50 -12 -36 L12 -36 Q36 -50 38 -66Z" fill="#E8B04C" opacity={0.7} />
      <path d="M-30 -84 q6 -8 14 -8" stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      {/* cổ đồng, núm vặn bấc */}
      <path d="M-12 -98 L12 -98 L10 -112 L-10 -112Z" fill="#B88A3E" stroke={L} strokeWidth={2.5} />
      <circle cx={18} cy={-104} r={5} fill="#8A6230" stroke={L} strokeWidth={2} />
      {/* bóng thủy tinh loe */}
      <path d="M-11 -112 Q-16 -130 -24 -150 Q-26 -170 -14 -178 L14 -178 Q26 -170 24 -150 Q16 -130 11 -112Z" fill="#EAF2F6" opacity={0.55} stroke={L} strokeWidth={2.5} />
      {/* ngọn lửa */}
      {chay && (
        <g transform={`translate(${lay * 0.3} 0)`}>
          <path d={`M0 -116 Q${8 + lay} -128 ${2 + lay * 0.5} -146 Q${-6 + lay} -130 0 -116Z`} fill="#F6B53C" />
          <path d={`M0 -118 Q${4 + lay * 0.5} -126 ${1 + lay * 0.3} -136 Q${-3 + lay * 0.5} -127 0 -118Z`} fill="#FFF0B0" />
        </g>
      )}
    </g>
  );
};

/** Bộ ấm chén sứ trắng vẽ hoa xanh trên khay gỗ: gốc = mặt khay giữa; rộng ~220 ở s=1 */
export const BoAmChen: React.FC<{ x?: number; y?: number; s?: number; f?: number; khoi?: boolean }> = ({ x = 0, y = 0, s = 1, f = 0, khoi = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 -10 L110 -10 L98 12 L-98 12Z" fill="#8A4A24" stroke={L} strokeWidth={2.5} />
    <path d="M-104 -6 L104 -6" stroke="#5A2E14" strokeWidth={2} />
    <AmChe x={-40} y={-10} s={1.05} />
    {/* hoa xanh trên thân ấm */}
    <g transform="translate(-40 -36)" fill="#4A78B8">
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-7} rx={3} ry={6} transform={`rotate(${a})`} />)}
    </g>
    <ChenChe x={40} y={-10} s={0.78} c={CHE_THAT} />
    <ChenChe x={78} y={-10} s={0.78} c={CHE_THAT} trong />
    <ChenChe x={60} y={-30} s={0.72} c={CHE_THAT} trong />
    {khoi && (
      <g opacity={0.55}>
        {[0, 1].map((i) => (
          <path key={i} d={`M${40 + i * 6} -44 q${6 + Math.sin(f / 9 + i) * 6} -16 0 -32 q${-6 + Math.cos(f / 11 + i) * 6} -14 0 -28`} stroke="#FFFFFF" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.5 + Math.sin(f / 13 + i) * 0.2} />
        ))}
      </g>
    )}
  </g>
);

/** Chai nước rửa bát nhựa trong màu xanh lá, nắp bật, không chữ: gốc = đáy chai; cao ~150 */
export const ChaiRuaBat: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 0 L-32 -96 Q-32 -116 -14 -120 L-10 -134 L10 -134 L14 -120 Q32 -116 32 -96 L30 0Z" fill="#7FD36A" stroke={L} strokeWidth={2.5} />
    <path d="M-26 -8 L-27 -92 Q-27 -104 -16 -108 L16 -108 Q27 -104 27 -92 L26 -8Z" fill="#59B84A" opacity={0.7} />
    <path d="M-20 -100 L-19 -20" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.75} />
    {/* nhãn trơn, không chữ */}
    <rect x={-22} y={-78} width={44} height={46} rx={4} fill="#F6F2E6" stroke={L} strokeWidth={2} />
    <circle cx={0} cy={-55} r={9} fill="#F3C33A" stroke={L} strokeWidth={1.6} />
    <path d="M-6 -47 q6 4 12 0" stroke="#59B84A" strokeWidth={2.5} fill="none" />
    {/* nắp */}
    <rect x={-13} y={-150} width={26} height={16} rx={3} fill="#2E8A3A" stroke={L} strokeWidth={2.5} />
    <rect x={-6} y={-158} width={12} height={8} rx={2} fill="#2E8A3A" stroke={L} strokeWidth={2} />
  </g>
);

/** Đôi tất len cổ cao gấp lại, sọc nâu kem: gốc = đáy; rộng ~130 */
export const TatLen: React.FC<{ x?: number; y?: number; s?: number; mau?: string }> = ({ x = 0, y = 0, s = 1, mau = "#A66A48" }) => {
  const Mot: React.FC<{ dx: number; r: number }> = ({ dx, r }) => (
    <g transform={`translate(${dx} 0) rotate(${r})`}>
      <path d="M-22 -120 L22 -120 L24 -40 Q40 -30 44 -10 Q44 4 24 4 L-10 4 Q-26 2 -24 -20 Z" fill={mau} stroke={L} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M-22 -120 L22 -120 L22 -96 L-22 -96Z" fill="#F0E3C6" stroke={L} strokeWidth={2.5} />
      {[-112, -106, -100].map((yy) => <line key={yy} x1={-20} y1={yy} x2={20} y2={yy} stroke="#C9B48E" strokeWidth={1.5} />)}
      {[-84, -70, -56].map((yy) => <path key={yy} d={`M-22 ${yy} L22 ${yy}`} stroke="#F0E3C6" strokeWidth={5} />)}
      <path d="M-8 -2 Q14 0 40 -8" stroke="#F0E3C6" strokeWidth={6} fill="none" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Mot dx={-26} r={-6} />
      <Mot dx={30} r={5} />
    </g>
  );
};

/** Hộp mứt lạc Tết: hộp giấy đỏ in hoa đào, nắp mở dựng sau, lạc bao đường trắng đầy hộp: gốc = đáy hộp; rộng ~200 */
export const HopMutLac: React.FC<{ x?: number; y?: number; s?: number; mo?: boolean }> = ({ x = 0, y = 0, s = 1, mo = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {mo && (
      <g>
        <path d="M-96 -70 L96 -70 L90 -150 L-90 -150Z" fill="#B8231E" stroke={L} strokeWidth={2.5} />
        <path d="M-80 -140 L80 -140 L76 -80 L-76 -80Z" fill="#D63A2E" />
        {[[-50, -112], [-20, -98], [20, -118], [50, -100]].map(([cx, cy], i) => (
          <g key={i} transform={`translate(${cx} ${cy})`} fill="#F7B5C4">
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-6} rx={3.2} ry={6} transform={`rotate(${a})`} />)}
            <circle r={2.2} fill="#F6D34A" />
          </g>
        ))}
      </g>
    )}
    <path d="M-100 0 L100 0 L96 -70 L-96 -70Z" fill="#B8231E" stroke={L} strokeWidth={2.5} />
    <path d="M-90 -8 L90 -8 L87 -62 L-87 -62Z" fill="#D63A2E" />
    <path d="M-60 -40 q14 -14 28 0 M30 -30 q14 -14 28 0" stroke="#F6D34A" strokeWidth={3} fill="none" />
    {/* lạc bao đường */}
    {Array.from({ length: 14 }).map((_, i) => {
      const cx = -82 + (i % 7) * 27 + (i > 6 ? 12 : 0);
      const cy = -78 + (i > 6 ? -10 : 0) + ((i * 7) % 5);
      return <ellipse key={i} cx={cx} cy={cy} rx={13} ry={9} fill="#FBF6EA" stroke={L} strokeWidth={1.8} transform={`rotate(${(i * 37) % 40 - 20} ${cx} ${cy})`} />;
    })}
  </g>
);

/* ---------- Cận cảnh cả khung ---------- */

const NenGoBan: React.FC<{ c?: string; y?: number }> = ({ c = "#4A2A16", y = 1100 }) => (
  <g>
    <rect width={W} height={H} fill="#140A08" />
    <rect x={0} y={y} width={W} height={H - y} fill={c} />
    {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={y + 40 + i * 120} x2={W} y2={y + 48 + i * 120} stroke="#000" strokeOpacity={0.18} strokeWidth={6} />)}
    <path d={`M0 ${y} H${W}`} stroke={L} strokeWidth={6} />
  </g>
);

const ChieuCoi: React.FC<{ y?: number }> = ({ y = 1000 }) => (
  <g>
    <rect width={W} height={H} fill="#1A0F0C" />
    <rect x={0} y={y} width={W} height={H - y} fill="#C9A86A" />
    {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={0} y1={y + i * 32} x2={W} y2={y + i * 32} stroke="#A8864E" strokeWidth={3} />)}
    {Array.from({ length: 12 }).map((_, i) => <line key={`v${i}`} x1={i * 100} y1={y} x2={i * 100} y2={H} stroke="#A8864E" strokeWidth={2} opacity={0.5} />)}
    <path d={`M0 ${y} H${W}`} stroke={L} strokeWidth={6} />
  </g>
);

const CanDenDau: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenGoBan c="#5A3418" y={1180} />
      {/* bát hương, chân nến mờ phía sau */}
      <g opacity={0.5}>
        <path d="M120 1180 Q160 1000 240 1000 Q320 1000 360 1180Z" fill="#8A5A2A" stroke={L} strokeWidth={4} />
        {[150, 200, 250, 300].map((x, i) => <path key={x} d={`M${x} 1000 q${Math.sin(f / 20 + i) * 20} -140 ${Math.sin(f / 14 + i) * 30} -260`} stroke="#AAA" strokeWidth={3} fill="none" opacity={0.6} />)}
      </g>
      <DenDauThuyTinh x={640} y={1400} s={3.4} f={f} />
      <ellipse cx={640} cy={1410} rx={240} ry={40} fill="#000" opacity={0.25} />
    </g>
  );
};

const CanAmChen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <ChieuCoi y={1050} />
      <ellipse cx={540} cy={1500} rx={420} ry={70} fill="#000" opacity={0.22} />
      <BoAmChen x={540} y={1470} s={3.2} f={f} />
    </g>
  );
};

const CanRuaBat: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#1C1410" />
    <rect x={0} y={1200} width={W} height={720} fill="#6A6E72" />
    <path d="M0 1200 H1080" stroke={L} strokeWidth={6} />
    {/* chậu nhôm và chồng bát */}
    <path d="M120 1520 L260 1220 L880 1220 L1020 1520Z" fill="#B8BEC4" stroke={L} strokeWidth={6} />
    <path d="M300 1250 L380 1480" stroke="#FFFFFF" strokeWidth={10} opacity={0.5} strokeLinecap="round" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={620} cy={1300 + i * 36} rx={150} ry={30} fill="#F6F2E6" stroke={L} strokeWidth={4} />)}
    <path d="M470 1300 Q620 1250 770 1300" stroke="#4A78B8" strokeWidth={6} fill="none" />
    <ellipse cx={560} cy={1540} rx={520} ry={60} fill="#FFFFFF" opacity={0.08} />
    <ChaiRuaBat x={880} y={1760} s={3.2} />
    <ellipse cx={880} cy={1770} rx={110} ry={26} fill="#000" opacity={0.25} />
  </g>
);

const CanTatLen: React.FC = () => (
  <g>
    <ChieuCoi y={980} />
    {/* mép chăn mỏng góc trên phải */}
    <path d="M700 980 Q900 1100 1080 1040 L1080 980Z" fill="#8A3A3E" stroke={L} strokeWidth={5} />
    <ellipse cx={540} cy={1560} rx={340} ry={60} fill="#000" opacity={0.2} />
    <TatLen x={520} y={1540} s={3.6} />
  </g>
);

const CanMutLac: React.FC = () => (
  <g>
    <NenGoBan c="#6A3A1C" y={1120} />
    {/* đĩa hạt dưa, chén trà mờ phía sau */}
    <g opacity={0.55}>
      <ellipse cx={220} cy={1240} rx={120} ry={34} fill="#F6F2E6" stroke={L} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={170 + (i % 5) * 26} cy={1226 + Math.floor(i / 5) * 10} rx={9} ry={5} fill="#8A2A22" />)}
      <ChenChe x={900} y={1250} s={2.2} c={CHE_THAT} />
    </g>
    <ellipse cx={540} cy={1700} rx={420} ry={60} fill="#000" opacity={0.22} />
    <HopMutLac x={540} y={1680} s={3.4} />
  </g>
);

const CLOSEUP_AFF_LIST: Record<string, [string, React.FC]> = {
  denDau: ["Đèn dầu thủy tinh cổ cháy trên bàn thờ gỗ, bát hương mờ phía sau (đồ aff: đèn dầu)", CanDenDau],
  amChen: ["Bộ ấm chén sứ trắng hoa xanh trên khay gỗ, chén đang bốc khói, chiếu cói (đồ aff: ấm chén)", CanAmChen],
  nuocRuaBat: ["Chậu bát nhôm, chồng bát sứ, chai nước rửa bát xanh lá không nhãn, nền xi măng bếp (đồ aff: nước rửa bát)", CanRuaBat],
  tatLen: ["Đôi tất len cổ cao gấp trên chiếu, mép chăn góc khung (đồ aff: tất len, mùa đông)", CanTatLen],
  mutLac: ["Hộp mứt lạc Tết đỏ hoa đào mở nắp, lạc bao đường trắng, đĩa hạt dưa mờ sau (đồ aff: mứt lạc, tập Tết)", CanMutLac],
};
export const CLOSEUP_AFF = Object.keys(CLOSEUP_AFF_LIST);
export const CLOSEUP_AFF_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_AFF_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupAff: React.FC<{ item?: string }> = ({ item = "denDau" }) => {
  const C = CLOSEUP_AFF_LIST[item]?.[1];
  return C ? <C /> : null;
};

/* ---------- Tiền cảnh: đặt món vào góc bất kỳ cảnh nào ---------- */

/** front: denDau@y · amChen@y · chaiRuaBat@y · tatLen@y · mutLac@y (góc phải); thêm L để sang góc trái: denDauL@y */
export const affFront = (k: string, v: number | undefined, idx: number, f: number): React.ReactNode => {
  const left = k.endsWith("L");
  const key = left ? k.slice(0, -1) : k;
  const y = v ?? 1760;
  const x = left ? 150 : 930;
  switch (key) {
    case "denDau":
      return (
        <g key={idx}>
          <ellipse cx={x} cy={y + 6} rx={80} ry={16} fill="#000" opacity={0.22} />
          <DenDauThuyTinh x={x} y={y} s={1.5} f={f} />
        </g>
      );
    case "amChen":
      return (
        <g key={idx}>
          <ellipse cx={x} cy={y + 10} rx={170} ry={26} fill="#000" opacity={0.2} />
          <BoAmChen x={x} y={y} s={1.25} f={f} />
        </g>
      );
    case "chaiRuaBat":
      return (
        <g key={idx}>
          <ellipse cx={x} cy={y + 6} rx={50} ry={12} fill="#000" opacity={0.22} />
          <ChaiRuaBat x={x} y={y} s={1.4} />
        </g>
      );
    case "tatLen":
      return (
        <g key={idx}>
          <ellipse cx={x} cy={y + 6} rx={110} ry={18} fill="#000" opacity={0.18} />
          <TatLen x={x} y={y} s={1.3} />
        </g>
      );
    case "mutLac":
      return (
        <g key={idx}>
          <ellipse cx={x} cy={y + 8} rx={140} ry={22} fill="#000" opacity={0.2} />
          <HopMutLac x={x} y={y} s={1.2} />
        </g>
      );
    default:
      return null;
  }
};
