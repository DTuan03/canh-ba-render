import React from "react";
import { useCurrentFrame } from "remotion";

/** Nhịp lời của cảnh đang vẽ, Story.tsx truyền xuống: hình kênh kiến thức bám theo từng chữ và nhép miệng đúng lúc. */
export type Canh = { chunks: { text: string; from: number; to: number }[]; speaker?: string; d: number };
export const CanhContext = React.createContext<Canh | null>(null);

export const kep = (t: number) => Math.max(0, Math.min(1, t));
/** 0 → 1 trong khung a..b, vào ra êm */
export const em = (f: number, a: number, b: number) => { const t = kep((f - a) / (b - a)); return t * t * (3 - 2 * t); };
/** nảy quá đà rồi về 1 (bật ra, thò lên) */
export const nay = (f: number, a: number, n = 14) => { const t = kep((f - a) / n); const c = 1.9; return t <= 0 ? 0 : 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
/** rơi nhanh dần */
export const roi = (f: number, a: number, b: number) => kep((f - a) / (b - a)) ** 2;
export const tron = (a: number, b: number, t: number) => a + (b - a) * t;

export const useNhip = () => {
  const f = useCurrentFrame();
  const c = React.useContext(CanhContext);
  /** khung bắt đầu cụm phụ đề có chữ này; xem ngoài truyện thì dùng khung dự phòng */
  const chu = (t: string, duPhong: number) => c?.chunks.find((k) => k.text.toLowerCase().includes(t.toLowerCase()))?.from ?? duPhong;
  const dangDoc = !!c?.chunks.some((k) => f >= k.from && f < k.to - 3);
  /** độ há miệng 0..1 của vai này */
  const noi = (vai: string) => (c?.speaker === vai && dangDoc ? 0.25 + 0.75 * Math.abs(Math.sin(f * 0.62) * Math.cos(f * 0.23 + 1)) : 0);
  return { f, chu, noi, d: c?.d ?? 120 };
};
