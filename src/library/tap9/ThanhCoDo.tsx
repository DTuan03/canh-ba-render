import React from "react";
import { LINE } from "../Character";
import type { DoTap } from "./kieu";

/* Áo mũ, đồ cầm tay tập "thanh-co-12-tuoi". Mọi khóa có tiền tố thanhCo. Cách dùng: ./kieu.ts
 * Bé My là TRẺ CON: áo rộng thùng thình, kín cổ, kín tay; phấn trắng trát vụng như mặt nạ. */

export const XANH = "#2F9E9A", XANH2 = "#BDEDE4", XANH3 = "#1F6E74", TRE = "#C2B45A", TRE2 = "#8E7E32", TRE3 = "#E6DC94";

/** ống tre: chuỗi điểm gấp khúc, đốt tre, chỗ nối quấn vải */
export const OngTre: React.FC<{ p: number[][]; w?: number; dot?: number; noi?: boolean }> = ({ p, w = 30, dot = 130, noi = true }) => {
  const d = "M" + p.map((q) => q.join(" ")).join(" L");
  const marks: React.ReactNode[] = [];
  p.slice(1).forEach((b, i) => {
    const a = p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(L / dot), g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    for (let k = 1; k <= n; k++) { const t = (k - 0.5) / n; marks.push(<g key={`${i}-${k}`} transform={`translate(${a[0] + (b[0] - a[0]) * t} ${a[1] + (b[1] - a[1]) * t}) rotate(${g})`}><rect x={-w * 0.13} y={-w * 0.58} width={w * 0.26} height={w * 1.16} rx={w * 0.1} fill={TRE3} stroke={LINE} strokeWidth={w * 0.08} /></g>); }
  });
  return (
    <g strokeLinejoin="round" fill="none">
      <path d={d} stroke={LINE} strokeWidth={w * 1.22} /><path d={d} stroke={TRE} strokeWidth={w} /><path d={d} stroke={TRE3} strokeWidth={w * 0.22} transform={`translate(${-w * 0.16} ${-w * 0.2})`} opacity={0.8} />{marks}
      {noi && p.slice(1, -1).map((q, i) => <g key={i}><circle cx={q[0]} cy={q[1]} r={w * 0.74} fill="#8A4A3A" stroke={LINE} strokeWidth={w * 0.1} /><path d={`M${q[0] - w * 0.6} ${q[1] - w * 0.2} L${q[0] + w * 0.6} ${q[1] + w * 0.24} M${q[0] - w * 0.4} ${q[1] + w * 0.4} L${q[0] + w * 0.5} ${q[1] - w * 0.4}`} stroke="#D08A6A" strokeWidth={w * 0.12} /></g>)}
    </g>
  );
};
/** miệng ống tre nhìn chéo */
export const MiengOng: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse rx={20} ry={11} fill={TRE3} stroke={LINE} strokeWidth={3} /><ellipse rx={13} ry={6.5} fill="#2A2010" stroke={TRE2} strokeWidth={2} /></g>;

export const CanhLa: React.FC<{ f?: number; s?: number }> = ({ f = 0, s = 1 }) => (
  <g transform={`scale(${s}) rotate(${Math.sin(f / 8) * 7})`}>
    <path d="M0 12 Q4 -40 -4 -112" stroke="#6E5A2A" strokeWidth={5} fill="none" strokeLinecap="round" />
    {[[-4, -112, 0], [-1, -88, -52], [1, -82, 50], [2, -58, -58], [3, -52, 56], [2, -28, -60], [2, -22, 60]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 4 Q-13 -16 0 -40 Q13 -16 0 4Z" fill={i % 2 ? "#6FB04A" : "#4E9440"} stroke={LINE} strokeWidth={2.2} /><path d="M0 0 V-32" stroke="#BFE08A" strokeWidth={1.6} /></g>)}
  </g>
);
export const Bat: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-34 -8 Q-30 26 -14 30 H14 Q30 26 34 -8Z" fill="#F4F6F2" stroke={LINE} strokeWidth={2.8} /><path d="M-30 8 Q0 20 30 8" stroke="#3E7AA8" strokeWidth={3} fill="none" /><ellipse cy={-8} rx={34} ry={9} fill="#A8E0EC" stroke={LINE} strokeWidth={2.8} /><path d="M-18 -9 q10 -4 20 0" stroke="#FFF" strokeWidth={2} fill="none" /></g>;
const Non: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-78 18 Q0 40 78 18 L6 -50 Q0 -56 -6 -50Z" fill="#E6D4A0" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />{[0, 1, 2].map((i) => <path key={i} d={`M${-58 + i * 18} ${10 - i * 16} Q0 ${28 - i * 18} ${58 - i * 18} ${10 - i * 16}`} stroke="#B89A58" strokeWidth={2.2} fill="none" />)}</g>;

const KhanXanh: React.FC<{ back?: boolean }> = ({ back }) => (
  <g>
    <path d="M44 74 Q36 16 100 12 Q164 16 156 74 Q142 48 100 46 Q58 48 44 74Z" fill={XANH} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
    <path d="M50 58 Q58 28 100 25 Q142 28 150 58 M60 44 Q74 34 100 34 Q126 34 140 44" stroke={XANH2} strokeWidth={3} fill="none" />
    {!back && <g><circle cx={100} cy={29} r={7} fill="#F2E6B8" stroke={LINE} strokeWidth={2} /><circle cx={100} cy={29} r={2.6} fill={XANH3} /></g>}
  </g>
);

const AoKhoac: React.FC<{ back?: boolean }> = ({ back }) => back ? <path d="M66 134 Q100 178 134 134 Q128 160 100 166 Q72 160 66 134Z" fill="#8A6A78" stroke={LINE} strokeWidth={2.5} /> : (<g><path d="M70 132 Q100 158 130 132 L134 146 Q100 172 66 146Z" fill="#8A6A78" stroke={LINE} strokeWidth={2.5} /><path d="M100 156 V260" stroke={LINE} strokeWidth={2.5} /><path d="M100 156 V260" stroke="#E8D8DC" strokeWidth={1.6} strokeDasharray="4 3" />{[[72, 180], [128, 190], [78, 232], [124, 238], [86, 206]].map(([x, y]) => <g key={y}><circle cx={x} cy={y} r={4} fill="#C8A0AE" /><circle cx={x} cy={y} r={1.6} fill="#F0E0E4" /></g>)}</g>);

export const DO_TC: Record<string, DoTap> = {
  /** áo xanh giá Cô mượn của người lớn: rộng, kín cổ, thêu chìm sóng suối; hai bên túm lại ghim kim băng */
  thanhCoAo: {
    than: ({ back }) => back ? (
      <g><path d="M58 136 Q100 124 142 136 L146 156 Q100 146 54 156Z" fill={XANH3} opacity={0.35} /><path d="M100 140 L88 180 L100 262 L112 180Z" fill={XANH3} stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />{[164, 194, 224].map((y, i) => <g key={y} transform={`translate(100 ${y}) rotate(${[-8, 6, -4][i]})`}><rect x={-22} y={-6} width={44} height={12} rx={6} fill="none" stroke={LINE} strokeWidth={5} /><rect x={-22} y={-6} width={44} height={12} rx={6} fill="none" stroke="#E8EEF2" strokeWidth={2.6} /><rect x={12} y={-8} width={12} height={16} rx={4} fill="#E8EEF2" stroke={LINE} strokeWidth={1.8} /></g>)}</g>
    ) : (
      <g>
        <path d="M80 126 Q100 138 120 126 L122 142 Q100 154 78 142Z" fill={XANH3} stroke={LINE} strokeWidth={2.4} /><path d="M100 150 Q124 156 134 176" stroke={XANH3} strokeWidth={3} fill="none" />{[[108, 152], [124, 161], [133, 175]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3} fill="#F2E6B8" stroke={LINE} strokeWidth={1.2} />)}
        <g fill="none" stroke={XANH2} strokeWidth={2} opacity={0.75}><path d="M66 206 q6 -7 12 0 t12 0 M110 214 q6 -7 12 0 t12 0 M74 236 q6 -7 12 0 t12 0" /><path d="M72 178 q4 -10 12 -4 M84 174 q6 -6 10 2" /></g>
        {[-1, 1].map((k) => <g key={k} transform={`translate(${100 + k * 42} 206) scale(${k} 1)`}><path d="M6 -22 L-10 0 L8 24" fill="none" stroke={XANH3} strokeWidth={4} /><rect x={-14} y={-4} width={20} height={8} rx={4} fill="none" stroke="#F4F8FA" strokeWidth={2.4} /></g>)}
      </g>
    ),
  },
  /** phấn trắng, má tròn, môi son, khăn vấn xanh */
  thanhCoPhan: {
    dau: ({ back }) => back ? <g>{[-1, 1].map((k) => <g key={k} transform={`translate(${100 + k * 50} 86) scale(${k} 1)`}><path d="M-4 -8 Q30 -14 27 24 Q24 54 12 64 Q4 40 -4 12Z" fill="#1F1A24" stroke={LINE} strokeWidth={2.6} /><circle r={6} fill={XANH} stroke={LINE} strokeWidth={2.4} /></g>)}<KhanXanh back /></g> : (<g><path d="M56 82 Q56 58 100 56 Q144 58 144 82 Q146 124 100 128 Q54 124 56 82Z" fill="#FDFBF8" /><path d="M56 82 Q54 124 100 128 Q146 124 144 82" fill="none" stroke="#D8C2B2" strokeWidth={2} strokeDasharray="7 5" /><circle cx={72} cy={101} r={9.5} fill="#F08A92" opacity={0.6} /><circle cx={128} cy={101} r={9.5} fill="#F08A92" opacity={0.6} /><path d="M92 105 Q96 101 100 104 Q104 101 108 105 Q100 114 92 105Z" fill="#D8303E" /><path d="M52 84 Q50 54 100 50 Q150 54 148 84 Q138 62 104 60 L100 54 L96 60 Q62 62 52 84Z" fill="#1F1A24" stroke={LINE} strokeWidth={2} /><KhanXanh /></g>),
  },
  /** phấn đã chùi dở, loang nước mắt, khăn đã tháo */
  thanhCoPhanLem: { dau: ({ back }) => back ? null : (<g><path d="M58 84 Q62 70 78 72 Q74 92 82 112 Q66 116 58 84Z M142 82 Q136 68 118 72 Q130 92 116 118 Q142 116 142 82Z M92 66 Q104 62 110 70 Q100 76 92 66Z" fill="#FDFBF8" opacity={0.92} /><path d="M108 108 q10 2 14 8" stroke="#D8303E" strokeWidth={4} opacity={0.5} fill="none" strokeLinecap="round" /></g>) },
  /** hai chân buông khỏi mép sập, chưa chạm đất (dùng với dáng sit) */
  thanhCoChan: {
    truoc: ({ f }) => (
      <g>
        {[-1, 1].map((k) => <g key={k} transform={`rotate(${Math.sin(f / 13 + k) * 5} ${100 + k * 20} 296)`}><rect x={89 + k * 20} y={292} width={22} height={54} rx={5} fill="#F4F1E8" stroke={LINE} strokeWidth={3} /><path d={`M${88 + k * 20} 342 h24 q8 16 -2 18 h-22 q-8 -4 0 -18Z`} fill="#F2D3B8" stroke={LINE} strokeWidth={2.6} /></g>)}
        <path d="M52 238 Q100 250 148 238 L176 296 Q186 316 160 316 Q100 328 40 316 Q14 316 24 296Z" fill={XANH} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        <path d="M60 252 Q44 284 50 314 M140 252 Q156 284 150 314 M100 254 V320" stroke={XANH3} strokeWidth={3} fill="none" /><path d="M32 306 Q100 324 168 306" stroke={XANH2} strokeWidth={3} fill="none" strokeDasharray="9 5" />
      </g>
    ),
  },
  /** áo trắng, khăn quàng đỏ */
  thanhCoHocSinh: { than: ({ back }) => back ? <path d="M70 132 Q100 170 130 132 L112 150 L100 168 L88 150Z" fill="#D8302A" stroke={LINE} strokeWidth={2.4} /> : (<g><path d="M80 130 L100 148 L86 162 L70 138Z M120 130 L100 148 L114 162 L130 138Z" fill="#FFF" stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" /><path d="M74 134 Q100 160 126 134 L128 144 Q112 158 104 160 L122 204 L106 200 L100 168 L92 200 L78 204 L96 160 Q86 156 72 144Z" fill="#D8302A" stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" /><rect x={118} y={186} width={20} height={9} fill="#2F66B0" /></g>) },
  /** ba lô học sinh: quai trước */
  thanhCoCap: { than: ({ back }) => back ? <g><rect x={58} y={146} width={84} height={96} rx={16} fill="#E0683A" stroke={LINE} strokeWidth={3} /><rect x={70} y={190} width={60} height={42} rx={8} fill="#C24E26" stroke={LINE} strokeWidth={2.5} /></g> : <path d="M68 134 Q62 180 68 226 M132 134 Q138 180 132 226" stroke="#E0683A" strokeWidth={9} fill="none" /> },
  /** bà khách: khẩu trang vải, nón sùm sụp che trán, chỉ hở đôi mắt */
  thanhCoCheMat: { dau: ({ back }) => (<g>{!back && <g><path d="M56 92 Q100 82 144 92 L139 122 Q100 146 61 122Z" fill="#8FA8B8" stroke={LINE} strokeWidth={2.6} strokeLinejoin="round" /><path d="M64 103 Q100 95 136 103 M66 114 Q100 108 134 114" stroke="#6E8898" strokeWidth={2} fill="none" /><path d="M57 94 L48 82 M143 94 L152 82" stroke="#8FA8B8" strokeWidth={4} /></g>}<g transform="translate(100 60) scale(1.18)"><Non /></g></g>) },
  thanhCoAoKhoac: { than: ({ back }) => <AoKhoac back={back} /> },
  /** khẩu trang kéo xuống cằm, tóc buộc gọn: cô Hạnh */
  thanhCoLoMat: { dau: ({ back }) => back ? null : (<g><path d="M70 124 Q100 140 130 124 L124 140 Q100 152 76 140Z" fill="#8FA8B8" stroke={LINE} strokeWidth={2.4} /></g>) },
  thanhCoNon: { tay: () => <g transform="translate(0 28) rotate(8)"><Non s={0.92} /></g> },
  /** áo gấm chữ thọ, tràng hạt của thầy Bảo */
  thanhCoAoGam: { than: ({ back }) => (<g>{[[74, 176], [126, 176], [100, 212], [70, 238], [130, 238]].map(([x, y]) => <g key={`${x}${y}`} fill="none" stroke="#E8C25A" strokeWidth={2}><circle cx={x} cy={y} r={10} /><path d={`M${x - 5} ${y} h10 M${x} ${y - 6} v12 M${x - 5} ${y - 4} h10 M${x - 5} ${y + 4} h10`} /></g>)}{!back && <g><path d="M78 126 Q100 138 122 126 L124 140 Q100 152 76 140Z" fill="#E8C25A" stroke={LINE} strokeWidth={2.4} /><path d="M72 138 Q100 226 128 138" stroke={LINE} strokeWidth={9} fill="none" strokeDasharray="1 9" strokeLinecap="round" /><path d="M72 138 Q100 226 128 138" stroke="#7A3A1E" strokeWidth={6.4} fill="none" strokeDasharray="1 9" strokeLinecap="round" /></g>}</g>) },
  /** ria con kiến, tóc vuốt keo */
  thanhCoRia: { dau: ({ back }) => back ? null : (<g><path d="M99 99 Q88 94 80 101 Q90 101 99 103Z M101 99 Q112 94 120 101 Q110 101 101 103Z" fill="#17131A" stroke={LINE} strokeWidth={1.4} /><path d="M66 50 Q92 34 126 44 M74 58 Q98 46 132 54" stroke="#7E7A90" strokeWidth={3} fill="none" strokeLinecap="round" /></g>) },
  /** khăn xếp xanh giá Cô của thầy Bảo khi hầu */
  thanhCoKhanHau: { dau: ({ back }) => <KhanXanh back={back} /> },
  /** ông chủ mỏ đá: dây chuyền vàng, cổ sơ mi */
  thanhCoDaiGia: { than: ({ back }) => back ? null : (<g><path d="M80 130 L100 152 L86 166 L68 138Z M120 130 L100 152 L114 166 L132 138Z" fill="#FFF" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" /><path d="M82 140 Q100 186 118 140" stroke={LINE} strokeWidth={8} fill="none" /><path d="M82 140 Q100 186 118 140" stroke="#F0C040" strokeWidth={5} fill="none" strokeDasharray="6 2" /><path d="M58 222 H142 V236 H56Z" fill="#3A2A20" stroke={LINE} strokeWidth={2} /><rect x={90} y={219} width={20} height={20} rx={3} fill="#F0C040" stroke={LINE} strokeWidth={2} /></g>) },
  thanhCoDongHo: { tay: () => <g transform="translate(0 -24)"><rect x={-14} y={-7} width={28} height={12} rx={3} fill="#D8A020" stroke={LINE} strokeWidth={2} /><circle r={9} cy={-1} fill="#FFE9A0" stroke={LINE} strokeWidth={2.4} /><path d="M0 -1 V-6 M0 -1 H4" stroke={LINE} strokeWidth={1.6} /></g> },
  /** anh Khải ghé miệng vào đầu ống (dáng hold, ngoeo dương nhẹ) */
  thanhCoOngMieng: { truoc: () => <g><OngTre p={[[121, 124], [66, 330]]} w={19} dot={70} noi={false} /><MiengOng x={122} y={120} r={15} s={0.82} /></g> },
  /** áp đầu ống vào tai (dáng apTuong) */
  thanhCoOngTai: { truoc: () => <g><OngTre p={[[160, 100], [204, 330]]} w={19} dot={74} noi={false} /><MiengOng x={157} y={92} r={-62} s={0.86} /></g> },
  /** nắm khúc ống, định bẻ (dáng hold) */
  thanhCoOngNgang: { truoc: ({ f }) => <g transform={`translate(0 ${Math.sin(f / 3) * 1.5})`}><OngTre p={[[-34, 214], [234, 226]]} w={20} dot={66} noi={false} /><MiengOng x={-36} y={214} r={-88} s={0.86} /></g> },
  thanhCoCanhLa: { tay: ({ f }) => <CanhLa f={f} /> },
  thanhCoBat: { truoc: () => <g transform="translate(100 214)"><Bat s={1.05} /></g> },
  thanhCoPhongBi: { tay: () => <g transform="rotate(-5)"><rect x={-34} y={-20} width={68} height={42} rx={3} fill="#F2E2B8" stroke={LINE} strokeWidth={2.8} /><path d="M-34 -20 L0 6 L34 -20" fill="none" stroke="#A88A4E" strokeWidth={2.4} /></g> },
  thanhCoTien: { tay: () => <g>{[-12, 4, 18].map((r) => <g key={r} transform={`rotate(${r})`}><rect x={-15} y={-58} width={30} height={62} rx={2} fill="#7CC6D8" stroke={LINE} strokeWidth={2.2} /><circle cy={-28} r={8} fill="#D8F0F4" /></g>)}</g> },
  thanhCoGiay: { tay: () => <g transform="rotate(4)"><rect x={-28} y={-34} width={56} height={62} fill="#FBF7E8" stroke={LINE} strokeWidth={2.6} />{[-20, -8, 4, 16].map((y, i) => <path key={y} d={`M-19 ${y} h${[36, 30, 38, 20][i]}`} stroke="#3A5A9A" strokeWidth={2.6} />)}</g> },
  thanhCoTui: { tay: () => <g><path d="M-16 30 Q-14 -4 0 -2 Q14 -4 16 30" stroke="#5A4232" strokeWidth={5} fill="none" /><rect x={-38} y={26} width={76} height={62} rx={6} fill="#A8764A" stroke={LINE} strokeWidth={3} /><rect x={-24} y={6} width={18} height={26} fill="#3E8AC0" stroke={LINE} strokeWidth={2} /><rect x={-4} y={2} width={20} height={30} fill="#F2F0E4" stroke={LINE} strokeWidth={2} /></g> },
  thanhCoDaoTre: { tay: () => <g><path d="M-3 4 L-6 -54 Q8 -44 6 4Z" fill="#D8E0E4" stroke={LINE} strokeWidth={2.4} /><rect x={-6} y={0} width={13} height={26} rx={4} fill="#7A4A28" stroke={LINE} strokeWidth={2.2} /></g> },
  /** tấm ống tre đặt ngang gối (anh Khải vót tre, dáng sit) */
  thanhCoVotTre: { truoc: ({ f }) => <g><OngTre p={[[-60, 262], [250, 244]]} w={22} dot={74} noi={false} />{[0, 1, 2].map((i) => { const t = ((f + i * 17) % 50) / 50; return <path key={i} d={`M${60 - t * 40} ${246 + t * 50} q10 -12 20 -2`} stroke={TRE3} strokeWidth={4} fill="none" opacity={1 - t} />; })}</g> },
  /** khăn nâu bà Mến khoác cho My */
  thanhCoKhan: { truoc: () => <g><path d="M48 136 Q100 160 152 136 L164 214 Q138 232 122 206 L103 174 L78 206 Q60 232 36 214Z" fill="#8A5E3A" stroke={LINE} strokeWidth={3} strokeLinejoin="round" /><path d="M52 154 Q100 182 148 154" stroke="#D8A870" strokeWidth={4} fill="none" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${42 + i * 10} ${216 + i} v12 M${126 + i * 10} ${216 - i} v12`} stroke="#D8A870" strokeWidth={3} />)}</g> },
};
export const DO: Record<string, DoTap> = DO_TC;
