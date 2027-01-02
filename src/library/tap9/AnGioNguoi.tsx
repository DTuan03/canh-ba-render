import React from "react";
import { useCurrentFrame } from "remotion";
import { CanhContext } from "../kt/nhip";
import { CtxNoi, L, Ng, type NgProps, type Vai } from "./BanhChungNguoi";

/* Tập "Người lạ ngồi ăn giỗ nhà tôi" (C107): DÀN VAI, dùng khung người có khớp `Ng` của BanhChungNguoi.tsx.
 * CHẮT dâu út 53, tóc búi, áo bộ hoa xanh cổ vịt · ĐỢI chồng 55, áo phông nâu, tóc muối tiêu · THẶNG anh cả 61, sơ mi trắng đóng thùng, tóc nhuộm đen
 * LOAN chị chồng 58, tóc uốn nâu, áo tím, dây chuyền vàng · U bà cụ 81, tóc bạc búi, áo cánh nâu (uLua: áo lụa nâu mới, lúc đi) · KHÁCH 27 tuổi, sơ mi trắng cũ · CỰ người mua nhà 60 */
const Cuc: React.FC<{ c?: string }> = ({ c = L }) => <g fill={c}>{[40, 64, 88, 112].map((y) => <circle key={y} cy={y} r={2.8} />)}</g>;
const CoBe: React.FC<{ c: string }> = ({ c }) => <path d="M-24 -6 L0 16 L24 -6 L32 6 L10 30 L0 18 L-10 30 L-32 6Z" fill={c} stroke={L} strokeWidth={2.5} strokeLinejoin="round" />;
export const V: Record<string, Vai> = {
  chat: { ten: "chat", hair: "bun", hairColor: "#33272B", shirt: "#2E8286", ao2: "#F6E3B4", pants: "#2E8286", ao: "bong", skin: "#EBC6A4" },
  doi: { ten: "doi", hair: "short", hairColor: "#77716F", shirt: "#A9703F", pants: "#4A4650", ao: "tron", stubble: "#8A7E78", skin: "#DDB08A", chan: "#DDB08A",
    hoa: (b) => (b ? null : <g><path d="M-20 -6 Q0 14 20 -6" stroke="#7E5029" strokeWidth={7} fill="none" /><path d="M-46 70 H46 M-47 84 H47" stroke="#8C5A30" strokeWidth={6} /></g>) },
  thang: { ten: "thang", hair: "short", hairColor: "#17141B", shirt: "#F5F3EC", pants: "#2C3852", ao: "tron", wrinkles: true, skin: "#EDBE9C",
    hoa: (b) => (b ? <path d="M-46 118 H46 V132 H-46Z" fill="#3A2418" stroke={L} strokeWidth={2.5} /> : <g><CoBe c="#FFFFFF" /><path d="M0 20 V118" stroke={L} strokeWidth={2.4} /><Cuc c="#9A968C" /><path d="M14 48 h24 v26 h-24Z" fill="none" stroke={L} strokeWidth={2} opacity={0.6} /><path d="M22 34 v18" stroke="#2F5FB0" strokeWidth={5} strokeLinecap="round" /><path d="M-47 116 H47 V132 H-47Z" fill="#3A2418" stroke={L} strokeWidth={2.5} /><rect x={-9} y={114} width={18} height={18} fill="#E3B23C" stroke={L} strokeWidth={2.2} /></g>) },
  loan: { ten: "loan", hair: "bun", hairColor: "#7A4A30", shirt: "#8E5AA0", pants: "#352E40", ao: "tron", skin: "#F1D0B4",
    hoa: (b) => (b ? <path d="M-22 -4 Q0 8 22 -4" stroke="#6E4080" strokeWidth={7} fill="none" /> : <g><path d="M-26 -5 Q0 36 26 -5 Q0 6 -26 -5Z" fill="#F1D0B4" stroke={L} strokeWidth={2.4} /><path d="M-22 0 Q0 42 22 0" stroke="#E9B949" strokeWidth={4.5} fill="none" /><circle cy={22} r={6} fill="#E9B949" stroke={L} strokeWidth={2} />{[[-30, 60], [28, 54], [-16, 92], [22, 100], [-36, 116]].map(([x, y]) => <path key={x} d={`M${x} ${y} l7 -8 l7 8 l-7 8Z`} fill="#D9B4E4" />)}</g>) },
  u: { ten: "u", hair: "greyBun", hairColor: "#ECE8E1", shirt: "#7D5B44", pants: "#2B2730", ao: "tron", wrinkles: true, skin: "#E9C7A8", chan: "#E9C7A8",
    hoa: (b) => (b ? null : <g><path d="M-16 -6 L0 18 L16 -6" stroke={L} strokeWidth={2.6} fill="none" /><path d="M0 18 V126" stroke={L} strokeWidth={2.4} /><Cuc c="#3B2A20" /></g>) },
  uLua: { ten: "u", hair: "greyBun", hairColor: "#F2EFE9", shirt: "#9C5E2C", pants: "#1F1B24", ao: "tron", wrinkles: true, skin: "#E9C7A8", chan: "#6B3E22",
    hoa: (b) => (<g><g stroke="#D69A5A" strokeWidth={3} opacity={0.75} fill="none"><path d="M-44 44 H46 M-46 88 H47" /><path d="M-22 6 V128 M24 6 V128" /></g>{!b && <g><path d="M-16 -6 L0 18 L16 -6" stroke={L} strokeWidth={2.6} fill="none" /><path d="M0 18 V126" stroke={L} strokeWidth={2.4} /><Cuc c="#E9B949" /></g>}</g>) },
  uTre: { ten: "uTre", hair: "bun", hairColor: "#17141B", shirt: "#7A5038", pants: "#221E28", ao: "tron", skin: "#EFCDB0" },
  khach: { ten: "khach", hair: "short", hairColor: "#15131A", shirt: "#EFEADB", pants: "#5A5140", ao: "tron", skin: "#F0D6C0",
    hoa: (b) => (b ? <path d="M-24 -4 Q0 10 24 -4 M-38 30 Q0 40 38 30" stroke="#B8AF98" strokeWidth={4} fill="none" /> : <g><CoBe c="#F8F4E8" /><path d="M0 20 V126" stroke={L} strokeWidth={2.4} /><Cuc c="#8E8672" /><path d="M-38 48 h24 v24 h-24Z" fill="#E2DAC4" stroke={L} strokeWidth={2} /></g>) },
  cu: { ten: "cu", hair: "short", hairColor: "#9E9A96", shirt: "#56705C", ao2: "#E8E2D0", pants: "#38343E", ao: "khoac", wrinkles: true, skin: "#E2B892" },
  k1: { hair: "short", hairColor: "#2A2428", shirt: "#5B7FA8", pants: "#3A3644", ao: "tron" }, k2: { hair: "bun", hairColor: "#2A2024", shirt: "#C9705A", ao2: "#F4DCC0", pants: "#3A3040", ao: "bong" },
  k3: { hair: "short", hairColor: "#B4AFA8", shirt: "#6E7F5A", pants: "#3A3644", ao: "tron", wrinkles: true, skin: "#DDB48E" }, k4: { hair: "long", hairColor: "#241C22", shirt: "#D9A3AE", ao2: "#FBEDEE", pants: "#4A4250", ao: "len" },
  k5: { hair: "greyBun", hairColor: "#D8D3CB", shirt: "#7A6A8E", pants: "#2E2A36", ao: "tron", wrinkles: true }, k6: { hair: "short", hairColor: "#1F1A24", shirt: "#C99A45", ao2: "#8E4A2E", pants: "#4A6A8C", ao: "ke" },
};
export type P = Omit<NgProps, "v"> & { v: keyof typeof V | Vai };
/** tay: không có việc thì buông thẳng; giơ cao thì khuỷu ở dưới, không vắt qua mặt */
const tay = (p: Partial<P>, co: [number, number], bet = false): Partial<P> => {
  const y = co[1] + 15, o: Partial<P> = {};
  if (!p.tT) o.tT = [co[0] - 41, bet ? -50 : y + 108]; else if (p.kT == null && p.tT[1] < y + 26 && p.tT[0] < co[0] - 22) o.kT = -1;
  if (!p.tP) o.tP = [co[0] + 41, bet ? -50 : y + 108]; else if (p.kP == null && p.tP[1] < y + 26 && p.tP[0] > co[0] + 22) o.kP = 1;
  return o;
};
const vai = (v: P["v"]): Vai => (typeof v === "string" ? V[v] : v);
/** đứng */
export const D: React.FC<P> = ({ v, ...p }) => <Ng mat="neutral" {...p} {...tay(p, p.co ?? [0, -250])} v={vai(v)} />;
/** ngồi bệt, y = mặt chiếu */
export const B: React.FC<P> = ({ v, ...p }) => <Ng bet mat="neutral" hip={[0, -50]} co={[0, -172]} dau={[0, -48]} {...p} {...tay(p, p.co ?? [0, -172], true)} v={vai(v)} />;
/** ngồi bậc thềm, chân thò xuống; y = chỗ đặt bàn chân */
export const H: React.FC<P> = ({ v, ...p }) => <Ng ct mat="neutral" hip={[0, -84]} co={[0, -206]} dau={[0, -48]} cT={[-20, 0]} cP={[20, 0]} gT={1} gP={-1} {...p} {...tay(p, p.co ?? [0, -206])} v={vai(v)} />;

/** miệng nhép theo người nói của cảnh đang chạy */
export const Noi: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame(), c = React.useContext(CanhContext);
  const o = c?.speaker && c.chunks.some((k) => f >= k.from && f < k.to - 3) ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0;
  return <CtxNoi.Provider value={{ ai: c?.speaker ?? "", o }}>{children}</CtxNoi.Provider>;
};
