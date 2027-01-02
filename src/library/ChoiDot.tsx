import React from "react";
import { useCurrentFrame } from "remotion";

/* CHỔI ĐÓT (15/12/2026, tập "Mẹ bán nhà chữa bệnh cho con theo lời thầy"). Vật chứng xuyên suốt: chổi của bà nội.
 * Gốc (0,0) = đầu cán; chổi thả xuống dưới, dài 300, bề xòe 150. gay = cụt cán (chỉ phần trên chỗ gãy), lat = chỗ gãy quấn lạt mới.
 * Nhịp quét: CHU_KY khung một nhát, khớp với tiếng "choi" trong scripts/make-audio.mjs (nhát đầu ở khung 4). */
const L = "#2B2233";
export const CHU_KY = 42;
/** pha quét: goc -1 → 1 trong nhát đẩy, nhac = nhấc chổi lúc đưa về, day = đang đẩy */
export const nhatChoi = (f: number) => {
  const t = (((f - 4) % CHU_KY) + CHU_KY) % CHU_KY / CHU_KY;
  if (t < 0.36) return { goc: -Math.cos((t / 0.36) * Math.PI), nhac: 0, day: true, t: t / 0.36 };
  const u = (t - 0.36) / 0.64;
  return { goc: Math.cos(u * Math.PI), nhac: Math.sin(u * Math.PI), day: false, t: u };
};

const XOE = Array.from({ length: 23 }).map((_, i) => i - 11);
export const ChoiDot: React.FC<{ x?: number; y?: number; s?: number; r?: number; phan?: "ca" | "can" | "duoi"; lat?: boolean; cong?: number }> = ({ x = 0, y = 0, s = 1, r = 0, phan = "ca", lat, cong = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {phan !== "can" && (
      <g>
        {/* bông đót xòe */}
        <path d={`M-13 128 Q-34 190 ${-76 + cong} 282 Q${cong} 316 ${76 + cong} 282 Q34 190 13 128Z`} fill="#D9B56A" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        {XOE.map((i) => <path key={i} d={`M${i * 1.1} 132 Q${i * 2.6} 200 ${i * 6.7 + cong} ${298 - Math.abs(i) * 1.5}`} stroke={i % 3 === 0 ? "#8F6A2E" : i % 2 ? "#F0D592" : "#B98F45"} strokeWidth={i % 3 === 0 ? 2.4 : 3.2} fill="none" strokeLinecap="round" />)}
        {XOE.filter((i) => i % 2 === 0).map((i) => <path key={i} d={`M${i * 6.5 + cong} 284 l${i * 0.6} ${22 - Math.abs(i) * 0.5}`} stroke="#C39A4E" strokeWidth={2.6} strokeLinecap="round" />)}
        <path d="M-22 160 Q0 168 22 160 M-30 182 Q0 192 30 182" stroke="#B8322C" strokeWidth={5} fill="none" />
      </g>
    )}
    {/* cán: thân đót bó tròn, quấn dây nhựa đỏ xanh */}
    {phan !== "duoi" && (
      <g>
        <path d={phan === "can" ? "M-10 0 Q0 -7 10 0 L11 70 L5 60 L1 74 L-4 62 L-11 72Z" : "M-10 0 Q0 -7 10 0 L13 132 L-13 132Z"} fill="#B98A48" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d={phan === "can" ? "M-4 4 V60 M4 4 V58" : "M-4 4 V128 M4 4 V128"} stroke="#8A6230" strokeWidth={2} />
        {[14, 24, 34].map((v) => <path key={v} d={`M-11 ${v} Q0 ${v + 5} 11 ${v}`} stroke="#2F8F6A" strokeWidth={5} fill="none" />)}
      </g>
    )}
    {phan === "duoi" && <path d="M-12 78 L-6 90 L-1 76 L5 88 L11 74 L13 132 L-13 132Z" fill="#B98A48" stroke={L} strokeWidth={4} strokeLinejoin="round" />}
    {phan !== "can" && [112, 121, 130, 139].map((v) => <path key={v} d={`M-14 ${v} Q0 ${v + 6} 14 ${v}`} stroke={v % 2 ? "#C8322A" : "#D84A3A"} strokeWidth={6} fill="none" />)}
    {lat && (
      // lạt giang mới quấn chỗ gãy: xanh non, có nút xoắn
      <g>
        <path d="M-11 66 L-4 74 L2 66 L11 74" stroke={L} strokeWidth={2.5} fill="none" />
        {[58, 67, 76, 85].map((v) => <path key={v} d={`M-14 ${v} Q0 ${v + 6} 14 ${v}`} stroke={L} strokeWidth={10} fill="none" />)}
        {[58, 67, 76, 85].map((v) => <path key={v} d={`M-14 ${v} Q0 ${v + 6} 14 ${v}`} stroke="#B7D86A" strokeWidth={6.5} fill="none" />)}
        <path d="M12 72 q12 -10 8 4 q-4 10 12 6 M12 74 q10 8 6 18" stroke={L} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M12 72 q12 -10 8 4 q-4 10 12 6 M12 74 q10 8 6 18" stroke="#C6E47C" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** chổi trong tay nhân vật (prop "choiDot" = đưa nhịp quét, "choiDung" = cầm yên) */
export const ChoiCam: React.FC<{ yen?: boolean; lat?: boolean }> = ({ yen, lat }) => {
  const f = useCurrentFrame();
  const n = nhatChoi(f);
  return <ChoiDot y={yen ? -38 : -26 - n.nhac * 10} r={yen ? -4 : -n.goc * 20} s={yen ? 0.5 : 0.54} cong={yen ? 0 : n.goc * -20} lat={lat} />;
};
