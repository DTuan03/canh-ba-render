import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/* Đồ vật, trang phục và hình Ông Hoàng Đôi của tập "Vay trăm triệu hầu cho bằng bạn" (15/12/2026).
 * Không import từ Character.tsx (tránh vòng: Character.tsx dùng AoTranThu, KhanMoRiu, HeoNho ở đây).
 * Nguồn hình tượng: áo xanh lá, khăn mỏ rìu, áo trấn thủ, ghệt, đôi hèo (luatduonggia.vn, phuday.com). */
export const LN = "#2B2233";
export const XANH = "#2F9A56", XANH_D = "#17603A", XANH_L = "#7FD89A", XANH_N = "#D6FBE0";
export const VANG = "#F0C252", VANG_D = "#A8761E", VANG_L = "#FFF0B4";
export const DO = "#C8281E", DO_D = "#7A1512";
export const LA = "#3F7A34", LA_D = "#24501F", LA_L = "#7DB65A";
export const rnd = (i: number, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ================= TRANG PHỤC vẽ đè lên khung nhân vật 200x400 (look.hoangDoi) ================= */

/** Áo trấn thủ chần quả trám viền đỏ, đai, tà áo xanh, ghệt chân. Vẽ sau thân áo. */
export const AoTranThu: React.FC<{ kneel: boolean; legH: number; frame: number; back?: boolean }> = ({ kneel, legH, frame, back }) => {
  const sw = Math.sin(frame / 14) * 3;
  const b = kneel ? 296 : 318;
  return (
    <g>
      {!kneel && [72, 104].map((x) => (
        <g key={x}>
          <rect x={x - 1} y={242 + legH - 62} width={26} height={56} rx={4} fill={XANH_D} stroke={LN} strokeWidth={2.5} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - 1} ${242 + legH - 54 + i * 13} l26 8`} stroke={VANG} strokeWidth={3} />)}
        </g>
      ))}
      {/* tà áo xanh trước sau, gấu thêu */}
      <path d={`M54 232 L146 232 L${160 + sw} ${b} Q130 ${b + 8} 108 ${b - 2} L100 262 L92 ${b - 2} Q70 ${b + 8} ${40 + sw} ${b}Z`} fill={XANH} stroke={LN} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${42 + sw} ${b - 8} Q70 ${b} 91 ${b - 9} M109 ${b - 9} Q130 ${b} ${158 + sw} ${b - 8}`} stroke={VANG} strokeWidth={5} fill="none" />
      {[58, 74, 126, 142].map((x) => <path key={x} d={`M${x - 8} ${b - 22} q4 -8 8 0 q4 8 8 0`} stroke={VANG_L} strokeWidth={2} fill="none" />)}
      {/* áo trấn thủ: không tay, chần quả trám */}
      <path d="M66 133 Q100 124 134 133 L143 226 L57 226Z" fill={XANH_D} stroke={LN} strokeWidth={3} strokeLinejoin="round" />
      <g stroke={VANG} strokeWidth={1.4} opacity={0.75}>
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M62 ${150 + i * 18} L${74 + (4 - i) * 2} ${226} M62 ${216 - i * 16} L${78 + i * 2} 136 M138 ${150 + i * 18} L${126 - (4 - i) * 2} 226 M138 ${216 - i * 16} L${122 - i * 2} 136`} fill="none" />)}
      </g>
      {!back && <path d="M86 128 L97 226 M114 128 L103 226" stroke={DO} strokeWidth={7} fill="none" />}
      <path d="M57 226 L143 226 M66 133 L57 226 M134 133 L143 226" stroke={DO} strokeWidth={5} fill="none" />
      {!back && [150, 170, 190].map((y) => <g key={y}><path d={`M94 ${y} H106`} stroke={VANG} strokeWidth={4} /><circle cx={100} cy={y} r={3.4} fill={VANG_L} stroke={LN} strokeWidth={1.2} /></g>)}
      {/* đai đỏ, khóa tròn, tua */}
      <rect x={54} y={216} width={92} height={15} rx={4} fill={DO} stroke={LN} strokeWidth={2.5} />
      <path d="M56 220 H144 M56 227 H144" stroke={VANG} strokeWidth={1.6} />
      <circle cx={100} cy={223} r={10} fill={VANG} stroke={LN} strokeWidth={2.5} /><circle cx={100} cy={223} r={4.5} fill={XANH} />
      <path d={`M120 230 q4 22 ${sw} 42 M127 230 q6 20 ${4 + sw} 36`} stroke={DO} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Ghệt tay: vòng quấn ở cổ tay (x = mép trái ống tay trong khung nhân vật) */
export const GhetTay: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 1} y={196} width={22} height={38} rx={5} fill={XANH_D} stroke={LN} strokeWidth={2.5} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${x - 1} ${202 + i * 11} l22 7`} stroke={VANG} strokeWidth={2.6} />)}
  </g>
);

/** Khăn mỏ rìu: khăn quấn ngang trán, nút thắt trước trán xòe như lưỡi rìu, hai đuôi khăn bay. Tâm đầu (100,84). */
export const KhanMoRiu: React.FC<{ frame: number; back?: boolean }> = ({ frame, back }) => {
  const s = Math.sin(frame / 9) * 7;
  return (
    <g>
      <path d={`M146 60 Q172 ${64 + s} 184 ${88 + s} L170 ${96 + s} Q160 78 142 74Z M146 64 Q164 ${84 + s} 166 ${116 + s} L152 ${114 + s} Q152 90 138 76Z`} fill={XANH} stroke={LN} strokeWidth={2.5} strokeLinejoin="round" />
      <path d={back ? "M48 84 Q42 22 100 16 Q158 22 152 84 Q128 98 100 98 Q72 98 48 84Z" : "M48 74 Q42 22 100 16 Q158 22 152 74 Q128 50 100 50 Q72 50 48 74Z"} fill={XANH} stroke={LN} strokeWidth={3} />
      <path d="M50 64 Q72 38 100 38 Q128 38 150 64" stroke={XANH_D} strokeWidth={4} fill="none" />
      <path d="M54 50 Q76 27 100 27 Q124 27 146 50" stroke={XANH_D} strokeWidth={3} fill="none" />
      <path d="M48 74 Q72 50 100 50 Q128 50 152 74" stroke={VANG} strokeWidth={4} fill="none" />
      <path d="M94 46 Q66 34 62 -2 Q84 2 100 24 Q116 2 138 -2 Q134 34 106 46Z" fill={XANH_L} stroke={LN} strokeWidth={3} strokeLinejoin="round" opacity={back ? 0 : 1} />
      {!back && <path d="M96 40 Q76 26 70 8 M104 40 Q124 26 130 8" stroke={VANG} strokeWidth={2.6} fill="none" />}
      {!back && <circle cx={100} cy={40} r={8} fill={DO} stroke={VANG} strokeWidth={3.5} />}
    </g>
  );
};

/** Một cây hèo: gậy sơn son, đầu bịt vàng, tua ngũ sắc. (0,0) = tay cầm, dài 2*L */
export const CayHeo: React.FC<{ L?: number; w?: number }> = ({ L = 70, w = 8 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-w / 2} y={-L} width={w} height={L * 2} rx={w / 2} fill={DO} stroke={LN} strokeWidth={w * 0.28} />
      <rect x={-w * 0.2} y={-L + w} width={w * 0.2} height={L * 2 - w * 2} fill="#FF8A6A" opacity={0.6} />
      {[-0.96, -0.5, 0.5, 0.96].map((k) => <rect key={k} x={-w * 0.7} y={k * L - w * 0.7} width={w * 1.4} height={w * 1.4} rx={w * 0.3} fill={VANG} stroke={LN} strokeWidth={w * 0.22} />)}
      {["#D82A2A", "#F0C830", "#35A050", "#3A70D8", "#F6F2EA"].map((c, i) => {
        const s = Math.sin(f / 8 + i) * w * 0.8;
        return <path key={c} d={`M0 ${-L} q${(i - 2) * w * 0.9 + s} ${-w * 0.8} ${(i - 2) * w * 1.1 + s} ${w * 3.4 + i * w * 0.4}`} stroke={c} strokeWidth={w * 0.42} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};
export const HeoNho: React.FC = () => <g transform="rotate(14)"><CayHeo L={66} w={8} /></g>;

/* ================= ĐỒ VẬT ================= */

export const Khoi: React.FC<{ x: number; y: number; h?: number; w?: number; n?: number; c?: string; o?: number }> = ({ x, y, h = 420, w = 60, n = 4, c = "#F4F8F2", o = 0.5 }) => {
  const f = useCurrentFrame();
  return (
    <g style={{ filter: `blur(${Math.max(8, Math.min(30, w * 0.24))}px)` }}>
      {Array.from({ length: n * 4 }).map((_, i) => {
        const t = ((f * 1.1 + i * (120 / (n * 4))) % 120) / 120;
        return <ellipse key={i} cx={x + Math.sin(t * 6 + i) * w * (0.3 + t) + (rnd(i) - 0.5) * w} cy={y - t * h} rx={w * (0.18 + t * 0.5)} ry={w * (0.3 + t * 0.6)} fill={c} opacity={o * Math.sin(Math.PI * Math.min(1, t * 1.15)) * 0.7} />;
      })}
    </g>
  );
};

export const Quang: React.FC<{ x: number; y: number; r: number; c?: string; o?: number; id: string }> = ({ x, y, r, c = "#FFD890", o = 0.6, id }) => {
  const f = useCurrentFrame();
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs><radialGradient id={id}><stop offset="0%" stopColor={c} stopOpacity={o} /><stop offset="35%" stopColor={c} stopOpacity={o * 0.42} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
      <circle cx={x} cy={y} r={r * (1 + Math.sin(f / 9) * 0.025)} fill={`url(#${id})`} />
    </g>
  );
};

/** Nắm xôi gói lá chuối. (0,0) = đáy giữa, rộng ~300. mo: lớp lá ngoài lật ra · giay: thấy tờ giấy lót · tran: xôi lộ ra */
export const NamXoi: React.FC<{ s?: number; mo?: number; giay?: boolean; khoi?: boolean }> = ({ s = 1, mo = 0, giay, khoi }) => {
  const f = useCurrentFrame();
  const gan = (d: string) => <path d={d} stroke={LA_L} strokeWidth={3} fill="none" opacity={0.75} />;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={4} rx={170} ry={22} fill="#000" opacity={0.35} />
      {mo > 0 && (
        <g>
          {/* lá lật ra bốn phía */}
          {[[-1, 1], [1, 1], [-1, -0.35], [1, -0.35]].map(([a, b], i) => (
            <g key={i} transform={`scale(${a} 1)`}>
              <path d={`M40 -40 Q${150 * mo + 60} ${-30 - 60 * b * mo} ${260 * mo + 40} ${10 - 110 * b * mo} Q${200 * mo + 40} ${40 - 20 * b} 40 0Z`} fill={i < 2 ? LA : LA_D} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
              {gan(`M60 -24 Q${150 * mo + 60} ${-10 - 50 * b * mo} ${240 * mo + 30} ${12 - 90 * b * mo}`)}
            </g>
          ))}
        </g>
      )}
      {giay && (
        <g transform={`rotate(${-4})`}>
          <path d="M-168 -26 L-120 -150 L-20 -176 L96 -166 L176 -60 L120 4 L-110 8Z" fill="#F6F0DE" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-20 -176 L-36 6 M-160 -52 L170 -62" stroke="#C8BC9A" strokeWidth={4} />
          <ellipse cx={70} cy={-110} rx={40} ry={24} fill="#E0C680" opacity={0.6} />
          {[0, 1, 2].map((i) => <path key={i} d={`M-120 ${-120 + i * 18} h${66 - i * 8}`} stroke="#4A4A5A" strokeWidth={5} opacity={0.7} />)}
          <path d="M-128 -142 h74" stroke={DO} strokeWidth={8} opacity={0.8} />
        </g>
      )}
      {mo > 0.2 ? (
        <g>
          <path d="M-120 -20 Q-132 -110 -50 -146 Q40 -170 104 -116 Q140 -70 112 -16 Q0 14 -120 -20Z" fill="#F4E6B0" stroke={LN} strokeWidth={5} />
          {Array.from({ length: 64 }).map((_, i) => {
            const a = rnd(i) * 6.28, r = Math.sqrt(rnd(i, 2));
            return <ellipse key={i} cx={Math.cos(a) * r * 104 - 2} cy={-78 + Math.sin(a) * r * 58} rx={11} ry={6.5} fill={i % 6 === 0 ? "#C89A3A" : i % 3 ? "#FFF6D4" : "#E8D48E"} stroke="#C2A556" strokeWidth={1.5} transform={`rotate(${rnd(i, 3) * 180} ${Math.cos(a) * r * 104 - 2} ${-78 + Math.sin(a) * r * 58})`} />;
          })}
        </g>
      ) : (
        <g>
          {/* gói kín: khối vuông bo, nếp lá chéo, lạt buộc */}
          <path d="M-140 -10 Q-156 -80 -118 -130 Q0 -186 118 -130 Q156 -80 140 -10 Q0 18 -140 -10Z" fill={LA} stroke={LN} strokeWidth={6} />
          <path d="M-118 -130 Q0 -186 118 -130 Q40 -96 0 -60 Q-40 -96 -118 -130Z" fill={LA_L} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-140 -10 Q-60 -40 0 -60 Q60 -40 140 -10" stroke={LN} strokeWidth={4} fill="none" />
          {[-96, -60, 60, 96].map((x) => <path key={x} d={`M${x} ${-104 + Math.abs(x) * 0.1} Q${x * 1.08} -60 ${x} -10`} stroke={LA_L} strokeWidth={3} fill="none" opacity={0.6} />)}
          {[-80, -40, 40, 80].map((x) => <path key={x} d={`M${x * 0.2} -72 L${x} -144`} stroke={LA} strokeWidth={3} opacity={0.6} />)}
          <path d="M-4 -166 Q-18 -80 -2 4 M-146 -66 Q0 -96 146 -66" stroke="#D8BE78" strokeWidth={10} fill="none" />
          <path d="M-4 -166 Q-18 -80 -2 4 M-146 -66 Q0 -96 146 -66" stroke="#8A6A2A" strokeWidth={2} fill="none" />
          <path d="M-8 -84 q-40 -30 -54 4 q30 22 54 -4 q34 -34 56 -6 q-22 28 -56 6" fill="#D8BE78" stroke={LN} strokeWidth={3} />
        </g>
      )}
      {khoi && <g transform={`translate(0 ${Math.sin(f / 10) * 2})`}><Khoi x={0} y={-130} h={460} w={90} n={5} o={0.75} /></g>}
    </g>
  );
};

/** Mâm lễ ngất ngưởng. (0,0) = đáy giữa, cao ~760. huong: 1 cháy, 0 tắt · bung 0..1: giấy bóng bung ra · giay: lộ biên nhận ở đáy · v: kiểu 0..3 */
export const MamLe: React.FC<{ s?: number; v?: number; huong?: number; bung?: number; giay?: boolean }> = ({ s = 1, v = 0, huong, bung = 0, giay }) => {
  const f = useCurrentFrame();
  const bo = [["#E8B93C", "#D84A3A"], ["#D8487A", "#F2D060"], ["#4A8AD0", "#F0E4C0"], ["#8A4AB8", "#F0B050"]][v % 4];
  const tang = (y: number, w: number, k: number) => {
    const n = Math.max(2, Math.round(w / 44));
    return (
      <g key={k}>
        <ellipse cx={0} cy={y + 4} rx={w + 14} ry={15} fill={VANG_D} stroke={LN} strokeWidth={4} />
        <ellipse cx={0} cy={y - 2} rx={w + 14} ry={13} fill={VANG} stroke={LN} strokeWidth={3} />
        {Array.from({ length: n }).map((_, i) => {
          const x = -w + ((i + 0.5) * 2 * w) / n, h = 84 + rnd(i, k + v) * 18, kieu = (i + k + v) % 4;
          if (kieu === 0) return <g key={i}><rect x={x - 19} y={y - h} width={38} height={h} rx={5} fill={bo[0]} stroke={LN} strokeWidth={3} /><rect x={x - 19} y={y - h + 24} width={38} height={28} fill={bo[1]} /><path d={`M${x - 12} ${y - h + 8} v${h - 18}`} stroke="#fff" strokeWidth={4} opacity={0.5} /></g>;
          if (kieu === 1) return <g key={i}>{[0, 1, 2].map((j) => <circle key={j} cx={x + (j - 1) * 15} cy={y - 20 - (j % 2) * 30} r={19} fill={["#F08A28", "#E2502A", "#F4C038"][j]} stroke={LN} strokeWidth={3} />)}<path d={`M${x} ${y - 66} q8 -16 20 -12`} stroke={LA} strokeWidth={5} fill="none" /></g>;
          if (kieu === 2) return <g key={i}><rect x={x - 16} y={y - h + 8} width={32} height={h - 8} rx={6} fill={bo[1]} stroke={LN} strokeWidth={3} /><ellipse cx={x} cy={y - h + 10} rx={16} ry={5} fill="#E8ECF0" stroke={LN} strokeWidth={2} /><rect x={x - 16} y={y - h + 34} width={32} height={22} fill={bo[0]} /></g>;
          return <g key={i}>{[0, 1, 2].map((j) => <path key={j} d={`M${x - 20} ${y - 4 - j * 27} l6 -24 h28 l6 24Z`} fill={j % 2 ? VANG_L : VANG} stroke={LN} strokeWidth={3} />)}</g>;
        })}
      </g>
    );
  };
  const cao = [[-70, 148], [-196, 124], [-318, 100], [-434, 76], [-540, 52]];
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={4} rx={196} ry={26} fill="#000" opacity={0.4} />
      {/* đế sơn son */}
      <path d="M-150 -40 L150 -40 L176 2 L-176 2Z" fill={DO_D} stroke={LN} strokeWidth={5} />
      <path d="M-158 -18 H158" stroke={VANG} strokeWidth={5} />
      <ellipse cx={0} cy={-46} rx={180} ry={24} fill={DO} stroke={LN} strokeWidth={5} /><ellipse cx={0} cy={-50} rx={162} ry={17} fill="none" stroke={VANG} strokeWidth={4} />
      {cao.map(([y, w], k) => tang(y, w, k))}
      {/* chóp hoa */}
      {[-30, 0, 30].map((x, i) => <g key={x}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={x} cy={-650 - (i === 1 ? 26 : 0)} rx={11} ry={20} fill={v % 2 ? "#FFB0C4" : "#F4405A"} stroke={LN} strokeWidth={2} transform={`rotate(${r} ${x} ${-636 - (i === 1 ? 26 : 0)})`} />)}<circle cx={x} cy={-636 - (i === 1 ? 26 : 0)} r={7} fill={VANG} /></g>)}
      {/* giấy bóng */}
      {bung < 1 && (
        <g opacity={1 - bung * 0.55}>
          {[-1, 1].map((d) => (
            <path key={d} d={`M0 -20 Q${d * 200} -20 ${d * 184} -90 Q${d * (150 + bung * 190)} ${-420 - bung * 60} ${d * (30 + bung * 330)} ${-700 - bung * 120} L0 ${-700 + bung * 420}Z`} fill="#DDF2FF" opacity={0.2} stroke="#fff" strokeWidth={3} strokeOpacity={0.6} />
          ))}
          <path d="M-150 -100 Q-128 -380 -54 -620 M116 -140 Q104 -340 62 -520 M-90 -60 Q-92 -180 -70 -300" stroke="#fff" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />
          {Array.from({ length: 7 }).map((_, i) => { const t = (Math.sin(f / 7 + i * 2.1) + 1) / 2; return <path key={i} transform={`translate(${(rnd(i, v + 5) - 0.5) * 220 * (1 - i * 0.08)} ${-90 - i * 82}) scale(${0.4 + t})`} d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4Z" fill="#fff" opacity={t * 0.95} />; })}
          {bung < 0.25 && <g transform="translate(0 -706)"><path d="M0 0 Q-70 -56 -84 -8 Q-70 30 0 0 Q70 -56 84 -8 Q70 30 0 0Z" fill={bo[0]} stroke={LN} strokeWidth={4} /><path d="M0 0 L-34 66 M0 0 L34 66" stroke={bo[0]} strokeWidth={13} /><circle r={13} fill={VANG_L} stroke={LN} strokeWidth={3} /></g>}
        </g>
      )}
      {giay && (
        <g transform={`translate(0 ${interpolate(bung, [0, 1], [-40, -70])})`} opacity={bung}>
          <path d="M-96 -16 L88 -30 L104 46 L-84 62Z" fill="#FBF3DC" stroke={LN} strokeWidth={5} />
          <path d="M-70 2 L70 -8 M-66 22 L40 14" stroke="#5A4A4A" strokeWidth={5} /><OcSen x={62} y={34} s={0.34} />
        </g>
      )}
      {/* nén hương cắm trước mâm */}
      {huong != null && (
        <g transform="translate(0 -30)">
          <path d="M-34 -6 L34 -6 L26 34 L-26 34Z" fill="#F2EEE2" stroke={LN} strokeWidth={4} /><path d="M-28 12 H28" stroke="#3A6AC0" strokeWidth={6} />
          <line x1={0} y1={-4} x2={0} y2={-150} stroke="#B8322C" strokeWidth={7} />
          {huong > 0.05 ? <g><circle cx={0} cy={-154} r={34} fill="#FF8A30" opacity={0.3 * huong} /><circle cx={0} cy={-154} r={9} fill="#FFD060" /><circle cx={0} cy={-154} r={5} fill="#FF5A20" /></g> : <circle cx={0} cy={-154} r={6} fill="#4A4248" />}
        </g>
      )}
    </g>
  );
};

/** Chữ ký đuôi cuộn tròn như con ốc */
export const OcSen: React.FC<{ x: number; y: number; s?: number; c?: string; ve?: number }> = ({ x, y, s = 1, c = "#1E3A8A", ve = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s}) rotate(-8)`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ve}
    d="M-150 40 Q-140 -60 -112 -74 Q-84 -78 -92 -40 Q-104 -6 -130 -10 Q-70 -14 -50 -30 Q-40 8 -14 -18 Q-2 20 26 -8 C60 -60 140 -50 138 6 C136 60 60 62 58 14 C58 -22 110 -24 110 8 C108 30 82 30 84 12 C86 4 96 4 97 11" stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);

/** Hoa văn thêu: mây cuộn và hoa tròn */
const Theu: React.FC<{ c?: string }> = ({ c = VANG }) => (
  <g stroke={c} strokeWidth={5} fill="none" strokeLinecap="round">
    <path d="M-60 0 q0 -34 32 -34 q26 0 26 24 q0 18 -18 18 q-14 0 -14 -12 M60 0 q0 -34 -32 -34 q-26 0 -26 24" />
    <path d="M-76 22 q38 18 76 0 q38 -18 76 0" />
    <circle cx={0} cy={-62} r={20} /><circle cx={0} cy={-62} r={8} fill={c} />
    {[0, 60, 120, 180, 240, 300].map((r) => <path key={r} d="M0 -82 q8 -12 0 -22 q-8 10 0 22" transform={`rotate(${r} 0 -62)`} />)}
  </g>
);

export const MAU_AO: [string, string, string][] = [
  ["#C8261E", "#7A1410", VANG], ["#2F6AC0", "#17386F", VANG_L], ["#E8E4DA", "#A8A294", "#C89A30"], ["#E0A92E", "#8E6212", "#B4261C"],
  ["#2E8E50", "#155030", VANG], ["#C2458A", "#6E1E4A", VANG_L], ["#6A3FA0", "#37205C", VANG], ["#D8652A", "#7E3410", VANG_L],
  ["#1E8A94", "#0E4A52", VANG], ["#8E2030", "#4C0E18", VANG_L], ["#4A5AB8", "#242E68", VANG], ["#D87898", "#8A3A58", "#FFF0C8"],
];

/** Bộ áo hầu KHÔNG NGƯỜI. (0,0) = gấu giữa, cao ~660. gio 0..1: ống tay phải (phía người xem) giơ ngang chỉ · khan: khăn vấn lơ lửng trên cổ áo · moc: treo trên móc */
export const AoHau: React.FC<{ v?: number; s?: number; gio?: number; khan?: boolean; moc?: boolean; flip?: boolean; lay?: number; id: string; bay?: boolean; lung?: boolean }> = ({ v = 0, s = 1, gio = 0, khan, moc, flip, lay = 1, id, bay, lung }) => {
  const f = useCurrentFrame() + v * 23;
  const [c, d, t] = MAU_AO[v % MAU_AO.length];
  const sw = Math.sin(f / 20) * 8 * lay;
  return (
    <g transform={`scale(${flip ? -s : s} ${s})`}>
      <defs><linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={d} /><stop offset="32%" stopColor={c} /><stop offset="66%" stopColor={c} /><stop offset="100%" stopColor={d} /></linearGradient></defs>
      {!moc && !bay && <ellipse cx={0} cy={8} rx={170} ry={20} fill="#000" opacity={0.42} />}
      {bay && <ellipse cx={0} cy={52} rx={120} ry={13} fill="#000" opacity={0.3} />}
      {moc && <path d="M0 -700 q0 -34 24 -34 q22 2 18 24 M-150 -600 Q0 -690 150 -600" stroke="#C8CCD2" strokeWidth={8} fill="none" />}
      {/* tay trái buông */}
      <g transform={`rotate(${4 + sw * 0.3} -130 -600)`}>
        <path d="M-138 -628 Q-196 -560 -212 -330 L-128 -318 Q-112 -460 -84 -560Z" fill={`url(#${id}g)`} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-214 -346 L-126 -334" stroke={t} strokeWidth={15} /><ellipse cx={-170} cy={-323} rx={41} ry={12} fill="#120C10" stroke={LN} strokeWidth={4} />
      </g>
      {/* thân, tà loe */}
      <path d={`M-140 -628 Q0 -676 140 -628 L122 -400 Q140 -180 ${192 + sw} -6 Q96 20 0 8 Q-96 20 ${-192 + sw} -6 Q-140 -180 -122 -400Z`} fill={`url(#${id}g)`} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${-184 + sw} -34 Q-92 -8 0 -20 Q92 -8 ${184 + sw} -34`} stroke={t} strokeWidth={16} fill="none" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-168 + i * 43 + sw * 0.8} -56 q10 -20 21 0 q10 20 21 0`} stroke={t} strokeWidth={4} fill="none" />)}
      <g transform={`translate(${sw * 0.4} -196)`}><Theu c={t} /></g>
      <path d={`M-78 -380 Q-98 -190 ${-116 + sw} -24 M78 -380 Q98 -190 ${116 + sw} -24`} stroke="#000" strokeWidth={5} fill="none" opacity={0.22} />
      {/* vân kiên, cổ rỗng tối om */}
      <path d="M-140 -628 Q0 -676 140 -628 Q120 -548 60 -536 Q0 -500 -60 -536 Q-120 -548 -140 -628Z" fill={d} stroke={t} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-104 -600 q18 24 40 12 M104 -600 q-18 24 -40 12 M-30 -556 q30 20 60 0" stroke={t} strokeWidth={4} fill="none" />
      <ellipse cx={0} cy={-644} rx={56} ry={22} fill="#0A060A" stroke={t} strokeWidth={8} />
      {lung ? <path d="M-58 -640 Q0 -586 58 -640 Q40 -668 0 -670 Q-40 -668 -58 -640Z M0 -596 V-430" fill={c} stroke={t} strokeWidth={7} /> : <path d="M-40 -628 L0 -520 L40 -628" stroke={t} strokeWidth={10} fill="none" />}
      {/* đai */}
      <path d="M-124 -424 Q0 -398 124 -424 L126 -384 Q0 -358 -126 -384Z" fill={t} stroke={LN} strokeWidth={5} /><circle cx={0} cy={-392} r={20} fill={c} stroke={LN} strokeWidth={4} />
      <path d={`M-22 -374 Q${-34 + sw} -290 ${-24 + sw} -214 M20 -374 Q${34 + sw} -300 ${28 + sw} -236`} stroke={t} strokeWidth={12} fill="none" strokeLinecap="round" />
      {/* tay phải: buông hoặc giơ chỉ */}
      <g transform={`rotate(${-gio * 84 - sw * 0.3 * (1 - gio) + Math.sin(f / 13) * 2 * gio} 130 -600)`}>
        <path d="M138 -628 Q196 -560 212 -330 L128 -318 Q112 -460 84 -560Z" fill={`url(#${id}g)`} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
        <path d="M214 -346 L126 -334" stroke={t} strokeWidth={15} /><ellipse cx={170} cy={-323} rx={41} ry={12} fill="#120C10" stroke={LN} strokeWidth={4} />
      </g>
      {khan && (
        <g transform={`translate(0 ${-760 + Math.sin(f / 15) * 6})`}>
          <path d="M-74 22 Q-84 -52 0 -60 Q84 -52 74 22 Q40 -6 0 -6 Q-40 -6 -74 22Z" fill={c} stroke={LN} strokeWidth={5} /><path d="M-72 8 Q-40 -22 0 -22 Q40 -22 72 8 M-66 -16 Q-30 -40 0 -40 Q30 -40 66 -16" stroke={t} strokeWidth={6} fill="none" /><circle cx={0} cy={-34} r={10} fill={t} stroke={LN} strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

/** Áo gấp vuông vức, hai tay áo khoanh vào trong. (0,0) = đáy giữa, rộng ~440, nhìn chếch từ trên */
export const AoGap: React.FC<{ v?: number; s?: number; giay?: boolean; id: string }> = ({ v = 0, s = 1, giay, id }) => {
  const [c, d, t] = MAU_AO[v % MAU_AO.length];
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={6} rx={250} ry={24} fill="#000" opacity={0.45} />
      <defs><linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c} /><stop offset="100%" stopColor={d} /></linearGradient></defs>
      {[0, 1, 2].map((i) => <path key={i} d={`M${-226 + i * 3} ${-8 - i * 20} Q0 ${6 - i * 20} ${226 - i * 3} ${-8 - i * 20} L${222 - i * 3} ${-32 - i * 20} L${-222 + i * 3} ${-32 - i * 20}Z`} fill={i % 2 ? d : c} stroke={LN} strokeWidth={5} strokeLinejoin="round" />)}
      <path d="M-216 -68 L-176 -286 Q0 -302 176 -286 L216 -68 Q0 -50 -216 -68Z" fill={`url(#${id}f)`} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-200 -82 L-166 -272 Q0 -286 166 -272 L200 -82 Q0 -66 -200 -82Z" fill="none" stroke={t} strokeWidth={6} />
      {/* cổ áo */}
      <path d="M-58 -290 Q0 -262 58 -290 L0 -214Z" fill="#160C10" stroke={t} strokeWidth={8} strokeLinejoin="round" />
      {giay && <g transform="rotate(7 70 -190)"><path d="M16 -260 L140 -266 L150 -160 L24 -154Z" fill="#F4E6BC" stroke={LN} strokeWidth={4} /><path d="M34 -236 H126 M36 -216 H112 M38 -196 H128" stroke="#4A3A5A" strokeWidth={5} /></g>}
      {/* hai ống tay khoanh */}
      <path d="M-192 -150 Q-40 -196 96 -128 L84 -86 Q-40 -140 -198 -104Z" fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" /><path d="M90 -132 L78 -84" stroke={t} strokeWidth={13} />
      <path d="M192 -156 Q40 -192 -96 -118 L-82 -76 Q40 -136 198 -110Z" fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" /><path d="M-90 -122 L-76 -74" stroke={t} strokeWidth={13} />
      <path d="M-150 -240 q20 -18 36 0 q-14 18 -36 0 M114 -240 q20 -18 36 0 q-14 18 -36 0" stroke={t} strokeWidth={4} fill="none" />
    </g>
  );
};

/** Áo trải trên sàn TỰ GẬP theo thời gian: vạt trái, vạt phải, rồi hai tay khoanh. t0: khung bắt đầu. (0,0)= tâm, nhìn chếch */
export const AoTuGap: React.FC<{ v?: number; s?: number; t0?: number; nhip?: number; tayAt?: number }> = ({ v = 0, s = 1, t0 = 60, nhip = 46, tayAt }) => {
  const f = useCurrentFrame();
  const [c, d, t] = MAU_AO[v % MAU_AO.length];
  const k = (i: number) => interpolate(f, [t0 + i * nhip, t0 + i * nhip + 34], [1, -1], clamp);
  const a = k(0), b = k(1), t2 = tayAt ?? t0 + 2.2 * nhip, tay = interpolate(f, [t2, t2 + 86], [0, 1], clamp);
  const nang = (q: number) => -(1 - Math.abs(q)) * 130; // vạt nhấc lên khi lật qua
  const vat = (q: number, m: number) => (
    <path d={`M${m * 130} -290 L${m * (130 + 150 * q)} ${-240 + nang(q) * 0.35} L${m * (130 + 190 * q)} ${280 + nang(q)} L${m * 130} 300Z`} fill={q > 0 ? c : d} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
  );
  const vien = (q: number, m: number) => <path d={`M${m * (130 + 144 * q)} ${-232 + nang(q) * 0.35} L${m * (130 + 182 * q)} ${272 + nang(q)}`} stroke={t} strokeWidth={10} />;
  const ongTay = (m: number) => {
    const g = m * interpolate(tay, [0, 1], [-50, 74]);
    return (
      <g transform={`rotate(${g} ${m * 112} -236)`}>
        <path d={`M${m * 84} -262 L${m * 84 + m * 64} -262 L${m * 170} 30 L${m * 84} 34Z`} fill={c} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${m * 172} 14 L${m * 82} 18`} stroke={t} strokeWidth={15} />
      </g>
    );
  };
  return (
    <g transform={`scale(${s} ${s * 0.72})`}>
      <ellipse cx={0} cy={40} rx={190} ry={320} fill="#000" opacity={0.28} style={{ filter: "blur(14px)" }} />
      <path d="M-130 -290 Q0 -316 130 -290 L134 300 Q0 316 -134 300Z" fill={c} stroke={LN} strokeWidth={6} />
      <path d="M-134 284 Q0 300 134 284" stroke={t} strokeWidth={14} fill="none" />
      <g>{vat(a, -1)}{vien(a, -1)}</g>
      <g>{vat(b, 1)}{vien(b, 1)}</g>
      <g transform="translate(0 150) scale(0.9)"><Theu c={t} /></g>
      <path d="M-62 -298 Q0 -272 62 -298 L0 -190Z" fill="#140A0E" stroke={t} strokeWidth={9} strokeLinejoin="round" />
      {ongTay(1)}{ongTay(-1)}
    </g>
  );
};

/* ================= ÔNG HOÀNG ĐÔI (hiện hình) =================
 * (x, y) = gót chân, s=1 cao ~1120. pose: dung (hèo chống trước, hèo kia gác vai) · go (giơ hèo gõ xuống, lặp) · chi (hèo chỉ ngang).
 * hien: khung bắt đầu hiện dần · khoiChan: chân tan vào khói */
export const OngHoangDoi: React.FC<{ x: number; y: number; s?: number; pose?: "dung" | "go" | "chi"; hien?: boolean; flip?: boolean; khoiChan?: boolean; goAt?: number; id: string; quang?: number }> = ({ x, y, s = 1, pose = "dung", hien, flip, khoiChan, goAt = 24, id, quang = 1 }) => {
  const f = useCurrentFrame();
  const a = hien ? interpolate(f, [14, 80], [0, 1], clamp) : 1;
  const sw = Math.sin(f / 24) * 8;
  const tho = 1 + Math.sin(f / 28) * 0.02;
  const da = "#F2D2B2";
  const goA = pose === "go" ? interpolate(f, [goAt - 22, goAt - 6, goAt], [0, -38, 0], clamp) : 0;
  const tay = (d: string) => <path d={d} fill={`url(#${id}ao)`} stroke={LN} strokeWidth={6} strokeLinejoin="round" />;
  const ghet = (px: number, py: number, r: number, l = 110) => (
    <g transform={`translate(${px} ${py}) rotate(${r})`}>
      <rect x={-32} y={-l / 2} width={64} height={l} rx={14} fill={XANH_D} stroke={LN} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M-32 ${-l / 2 + 12 + i * (l / 4.4)} l64 ${l / 5}`} stroke={VANG} strokeWidth={7} />)}
    </g>
  );
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id={`${id}q`} cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#F6FFF2" stopOpacity={0.95 * quang} /><stop offset="38%" stopColor="#9CF0B0" stopOpacity={0.5 * quang} /><stop offset="100%" stopColor={XANH} stopOpacity={0} /></radialGradient>
        <linearGradient id={`${id}ao`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#5FC97E" /><stop offset="50%" stopColor={XANH} /><stop offset="100%" stopColor={XANH_D} /></linearGradient>
        <pattern id={`${id}tr`} width="52" height="52" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="52" height="52" fill="#14583A" /><rect x="3" y="3" width="46" height="46" rx="8" fill="#1C6E48" /><path d="M0 0 H52 M0 0 V52" stroke={VANG} strokeWidth={5} /><circle cx="26" cy="26" r="6" fill={VANG} /></pattern>
        <linearGradient id={`${id}kc`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fff" /><stop offset="72%" stopColor="#fff" /><stop offset="100%" stopColor="#000" /></linearGradient>
        <mask id={`${id}mk`}><rect x={-700} y={-1400} width={1400} height={1440} fill={khoiChan ? `url(#${id}kc)` : "#fff"} /></mask>
      </defs>
      <ellipse cx={x} cy={y - 600 * s} rx={600 * s * tho} ry={860 * s * tho} fill={`url(#${id}q)`} />
      <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`} mask={`url(#${id}mk)`}>
        {/* hào quang: vòng lửa vàng sau đầu */}
        <circle cx={0} cy={-1000} r={196} fill="#FBFFF0" opacity={0.28} />
        <circle cx={0} cy={-1000} r={196} fill="none" stroke={VANG} strokeWidth={9} />
        {Array.from({ length: 24 }).map((_, i) => <path key={i} d="M-9 -206 Q0 -250 9 -206Z" transform={`translate(0 -1000) rotate(${i * 15 + f * 0.12})`} fill={VANG_L} opacity={0.85} />)}
        {/* dải khăn, đai bay sau lưng */}
        {[-1, 1].map((m) => <path key={m} d={`M${m * 90} -860 Q${m * 330} ${-760 + sw * 2} ${m * 300} -520 Q${m * 280} -380 ${m * (400 + sw)} -230 Q${m * 250} -300 ${m * 236} -470 Q${m * 240} -650 ${m * 70} -780Z`} fill={DO} stroke={LN} strokeWidth={5} opacity={0.94} />)}
        {/* chân: quần trắng, ghệt, hài */}
        {[-1, 1].map((m) => (
          <g key={m}>
            <path d={`M${m * 8} -470 L${m * 128} -470 L${m * 118} -210 L${m * 34} -210Z`} fill="#F4F0E4" stroke={LN} strokeWidth={6} />
            <path d={`M${m * 30} -240 L${m * 124} -240 L${m * 112} -44 L${m * 38} -44Z`} fill={XANH_D} stroke={LN} strokeWidth={6} />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${m * 32} ${-222 + i * 38} L${m * 120} ${-206 + i * 38}`} stroke={VANG} strokeWidth={9} />)}
            <path d={`M${m * 34} -48 L${m * 116} -48 Q${m * 128} -20 ${m * 168} -6 Q${m * 172} 8 ${m * 150} 8 L${m * 30} 8Z`} fill="#1E1A22" stroke={LN} strokeWidth={5} /><path d={`M${m * 40} -8 H${m * 158}`} stroke={VANG} strokeWidth={7} />
          </g>
        ))}
        {/* tà áo xanh, xẻ giữa, gấu thêu sóng và mây */}
        <path d={`M-150 -660 Q-190 -470 ${-232 + sw} -300 Q-120 -262 -14 -306 L0 -560 L14 -306 Q120 -262 ${232 + sw} -300 Q190 -470 150 -660Z`} fill={`url(#${id}ao)`} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${-226 + sw} -326 Q-120 -290 -16 -330 M16 -330 Q120 -290 ${226 + sw} -326`} stroke={VANG} strokeWidth={18} fill="none" />
        {[-176, -118, -60, 60, 118, 176].map((cx) => <path key={cx} d={`M${cx - 26 + sw * 0.6} -356 q13 -26 26 0 q13 26 26 0`} stroke={VANG_L} strokeWidth={6} fill="none" />)}
        {[-1, 1].map((m) => <g key={m} transform={`translate(${m * 110 + sw * 0.4} -446) scale(${m * 0.86} 0.86)`}><Theu /></g>)}
        {/* thân trong: áo xanh, cổ trắng */}
        <path d="M-162 -640 Q-176 -820 -120 -900 Q0 -934 120 -900 Q176 -820 162 -640Z" fill={`url(#${id}ao)`} stroke={LN} strokeWidth={6} />
        {/* áo trấn thủ chần trám, viền đỏ */}
        <path d="M-132 -636 L-122 -892 Q-60 -914 -44 -912 L0 -800 L44 -912 Q60 -914 122 -892 L132 -636Z" fill={`url(#${id}tr)`} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-124 -888 Q-60 -912 -46 -908 L0 -792 L46 -908 Q60 -912 124 -888 M0 -792 V-636 M-130 -642 L-120 -884 M130 -642 L120 -884" stroke={DO} strokeWidth={19} fill="none" strokeLinejoin="round" />
        <path d="M-46 -908 L0 -792 L46 -908" stroke={VANG} strokeWidth={5} fill="none" /><path d="M-30 -914 L0 -834 L30 -914Z" fill="#FBF6E8" stroke={LN} strokeWidth={4} />
        {[-756, -708, -662].map((cy) => <g key={cy}><path d={`M-30 ${cy} H30`} stroke={VANG} strokeWidth={10} strokeLinecap="round" /><circle cx={0} cy={cy} r={10} fill={VANG_L} stroke={LN} strokeWidth={3} /></g>)}
        {/* đai đỏ, khóa hổ phù tròn, dải rủ */}
        <path d="M-166 -654 Q0 -624 166 -654 L170 -600 Q0 -568 -170 -600Z" fill={DO} stroke={LN} strokeWidth={6} /><path d="M-164 -640 Q0 -610 164 -640 M-166 -612 Q0 -582 166 -612" stroke={VANG} strokeWidth={6} fill="none" />
        <circle cx={0} cy={-610} r={38} fill={VANG} stroke={LN} strokeWidth={6} /><circle cx={0} cy={-610} r={22} fill={XANH_D} stroke={VANG_D} strokeWidth={5} /><path d="M-12 -610 L0 -624 L12 -610 L0 -596Z" fill={VANG_L} />
        <path d={`M40 -586 Q${62 + sw} -470 ${48 + sw} -384 M64 -590 Q${92 + sw} -500 ${84 + sw} -420`} stroke={DO} strokeWidth={17} fill="none" strokeLinecap="round" />
        {/* tay trái (bên trái hình): hèo chống thẳng trước */}
        {pose !== "go" ? (
          <g>
            <g transform="translate(-236 -500) rotate(2)"><CayHeo L={300} w={26} /></g>
            {tay("M-112 -890 Q-220 -850 -262 -690 Q-282 -600 -262 -540 L-196 -552 Q-200 -650 -120 -748Z")}
            {ghet(-234, -580, 4, 104)}
            <ellipse cx={-236} cy={-512} rx={38} ry={33} fill={da} stroke={LN} strokeWidth={6} /><path d="M-262 -520 h44 M-262 -504 h42" stroke={LN} strokeWidth={4} opacity={0.6} />
          </g>
        ) : (
          <g transform={`translate(0 ${goA * 3.4})`}>
            <g transform="translate(-236 -430) rotate(2)"><CayHeo L={370} w={26} /></g>
            {tay("M-112 -890 Q-220 -850 -262 -690 Q-282 -600 -262 -540 L-196 -552 Q-200 -650 -120 -748Z")}
            {ghet(-234, -580, 4, 104)}
            <ellipse cx={-236} cy={-512} rx={38} ry={33} fill={da} stroke={LN} strokeWidth={6} />
          </g>
        )}
        {/* tay phải */}
        {pose === "chi" ? (
          <g transform={`rotate(${Math.sin(f / 36) * 1.6} 120 -850)`}>
            <g transform="translate(452 -800) rotate(84)"><CayHeo L={280} w={26} /></g>
            {tay("M110 -892 Q250 -894 402 -850 L392 -770 Q250 -780 120 -756Z")}
            {ghet(352, -812, 100, 104)}
            <ellipse cx={424} cy={-804} rx={38} ry={34} fill={da} stroke={LN} strokeWidth={6} />
          </g>
        ) : (
          <g>
            <g transform="translate(206 -724) rotate(-24)"><CayHeo L={300} w={26} /></g>
            {tay("M112 -890 Q230 -850 270 -720 Q276 -660 240 -650 L176 -690 Q180 -730 118 -756Z")}
            {ghet(234, -700, -34, 90)}
            <ellipse cx={206} cy={-730} rx={38} ry={33} fill={da} stroke={LN} strokeWidth={6} />
          </g>
        )}
        {/* cổ, mặt: tướng trẻ, nghiêm, mày rậm */}
        <path d="M-32 -950 H32 V-892 Q0 -872 -32 -892Z" fill="#DDB48E" stroke={LN} strokeWidth={5} />
        <path d="M-88 -1040 Q-92 -950 -44 -920 Q0 -900 44 -920 Q92 -950 88 -1040 Q80 -1110 0 -1112 Q-80 -1110 -88 -1040Z" fill={da} stroke={LN} strokeWidth={6} />
        <path d="M40 -1100 Q96 -1070 88 -1000 Q80 -940 36 -916 Q70 -980 62 -1040Z" fill="#B8845A" opacity={0.25} />
        <ellipse cx={-92} cy={-1006} rx={15} ry={24} fill={da} stroke={LN} strokeWidth={5} /><ellipse cx={92} cy={-1006} rx={15} ry={24} fill={da} stroke={LN} strokeWidth={5} />
        <path d="M-68 -1042 Q-44 -1062 -16 -1038 L-18 -1028 Q-44 -1044 -66 -1030Z M68 -1042 Q44 -1062 16 -1038 L18 -1028 Q44 -1044 66 -1030Z" fill="#1A1418" />
        <path d="M-64 -1008 Q-42 -1026 -18 -1006 Q-40 -994 -64 -1008Z M64 -1008 Q42 -1026 18 -1006 Q40 -994 64 -1008Z" fill="#FFFDF4" stroke={LN} strokeWidth={4} />
        <circle cx={-40} cy={-1009} r={9} fill="#17231C" /><circle cx={42} cy={-1009} r={9} fill="#17231C" /><circle cx={-37} cy={-1012} r={3} fill="#fff" /><circle cx={45} cy={-1012} r={3} fill="#fff" />
        <path d="M3 -1012 Q-12 -976 -4 -966 Q6 -960 14 -968" stroke="#9A6A48" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-26 -938 Q0 -946 26 -938 Q0 -926 -26 -938Z" fill="#A8483C" stroke="#7A2E28" strokeWidth={3} />
        {/* tóc mai, khăn mỏ rìu */}
        <path d="M-90 -1046 Q-98 -1000 -84 -976 L-76 -1040Z M90 -1046 Q98 -1000 84 -976 L76 -1040Z" fill="#17121A" />
        <path d={`M86 -1084 Q170 ${-1080 + sw} 214 ${-1010 + sw} L176 ${-996 + sw} Q146 -1046 80 -1054Z M84 -1070 Q144 ${-1030 + sw} 150 ${-940 + sw} L116 ${-950 + sw} Q112 -1010 72 -1046Z`} fill={XANH} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-102 -1050 Q-118 -1166 0 -1176 Q118 -1166 102 -1050 Q56 -1096 0 -1096 Q-56 -1096 -102 -1050Z" fill={`url(#${id}ao)`} stroke={LN} strokeWidth={6} />
        <path d="M-100 -1078 Q-56 -1120 0 -1120 Q56 -1120 100 -1078 M-92 -1110 Q-50 -1146 0 -1146 Q50 -1146 92 -1110" stroke={XANH_D} strokeWidth={7} fill="none" />
        <path d="M-102 -1050 Q-56 -1096 0 -1096 Q56 -1096 102 -1050" stroke={VANG} strokeWidth={9} fill="none" />
        <path d="M-12 -1104 Q-74 -1130 -84 -1218 Q-34 -1208 0 -1154 Q34 -1208 84 -1218 Q74 -1130 12 -1104Z" fill={XANH_L} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-10 -1116 Q-54 -1146 -66 -1196 M10 -1116 Q54 -1146 66 -1196" stroke={VANG} strokeWidth={6} fill="none" />
        <circle cx={0} cy={-1112} r={19} fill={DO} stroke={VANG} strokeWidth={8} /><circle cx={-5} cy={-1118} r={5} fill="#FFB0A0" />
      </g>
      {/* lá, đốm sáng xanh bay quanh */}
      {Array.from({ length: 18 }).map((_, i) => {
        const t = ((f * 0.5 + i * 20) % 360) / 360;
        return <circle key={i} cx={x + Math.sin(t * 9 + i * 2) * 430 * s * (0.5 + rnd(i) * 0.7)} cy={y - t * 1300 * s} r={(4 + rnd(i, 3) * 7) * Math.max(0.6, s)} fill={i % 3 ? XANH_N : VANG_L} opacity={Math.sin(t * Math.PI) * 0.9} />;
      })}
    </g>
  );
};

/** Bóng vị tướng in lên tường (khăn mỏ rìu, đôi hèo). (0,0) = chân, cao ~1200 */
export const BongTuong: React.FC<{ o?: number }> = ({ o = 0.5 }) => {
  const f = useCurrentFrame();
  const l = 1 + Math.sin(f / 5) * 0.008;
  return (
    <g opacity={o} transform={`scale(${l} 1)`} fill="#04120A" style={{ filter: "blur(5px)" }}>
      <path d="M-130 0 L-150 -420 L-240 -330 L-176 -700 Q-250 -640 -300 -440 L-340 -450 Q-300 -760 -140 -880 Q-40 -910 -36 -930 Q-96 -960 -94 -1040 Q-98 -1130 -30 -1152 Q-90 -1190 -96 -1280 Q-40 -1260 0 -1206 Q40 -1260 96 -1280 Q90 -1190 30 -1152 Q98 -1130 94 -1040 Q96 -960 36 -930 Q40 -910 140 -880 Q300 -760 340 -450 L300 -440 Q250 -640 176 -700 L240 -330 L150 -420 L130 0Z" />
      <rect x={-344} y={-860} width={30} height={860} rx={12} /><rect x={314} y={-860} width={30} height={860} rx={12} />
      <path d="M90 -1100 Q190 -1090 230 -1000 L196 -990 Q150 -1060 84 -1060Z" />
    </g>
  );
};

/** Nắm xôi nhỏ trong tay nhân vật (khung 200x400), đặt trên lòng bàn tay */
export const XoiNho: React.FC<{ nong?: boolean }> = ({ nong }) => <g transform="translate(0 6) scale(0.27)"><NamXoi khoi={nong} /></g>;
