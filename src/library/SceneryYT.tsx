import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { FONT } from "./Overlays";
import { Glow } from "./Scenery12";

/* Thư thật "Người trên lưng tôi" (11/12/2026): Sài Gòn mùa dịch 2021, quận 12. Tiền tố yt.
 * Luật hình mục 02: ba lớp, đồ đúng thời (đồ bảo hộ, rào kẽm gai, băng rôn khu cách ly, bình ô xy, máy đo SpO2), ánh sáng có nguồn, chuyển động nhỏ (mưa, nước gợn, đèn chớp).
 * Không biển hiệu thương hiệu có thật, không tên bệnh viện. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/** Mưa rơi chéo (đêm) */
const Mua: React.FC<{ n?: number; op?: number }> = ({ n = 110, op = 0.45 }) => {
  const f = useCurrentFrame();
  return (
    <g stroke="#C8D8E8" strokeWidth={3} opacity={op} strokeLinecap="round">
      {Array.from({ length: n }).map((_, i) => {
        const x = (i * 137 + f * 6) % 1180 - 60;
        const y = ((i * 233 + f * 46) % 2100) - 100;
        const l = 50 + (i % 4) * 14;
        return <line key={i} x1={x} y1={y} x2={x - l * 0.22} y2={y + l} />;
      })}
    </g>
  );
};

/** Vòng gợn nước mưa trên mặt nước ngập */
const Gon: React.FC<{ y0: number; y1: number }> = ({ y0, y1 }) => {
  const f = useCurrentFrame();
  return (
    <g fill="none" stroke="#9AB4C8" strokeWidth={2}>
      {Array.from({ length: 26 }).map((_, i) => {
        const t = ((f + i * 11) % 30) / 30;
        const y = y0 + ((i * 97) % (y1 - y0));
        const x = (i * 173) % 1080;
        const s = 0.4 + (y - y0) / (y1 - y0);
        return <ellipse key={i} cx={x} cy={y} rx={(8 + t * 34) * s} ry={(3 + t * 9) * s} opacity={(1 - t) * 0.7} />;
      })}
    </g>
  );
};

/* ---------- Hẻm Sài Gòn đêm mưa ngập (phối cảnh vào sâu) ---------- */
// Tường trái: điểm P(u, v), u = độ sâu 0 (gần) → 1 (xa), v = 0 (mái) → 1 (chân tường ngập)
const PL = (u: number, v: number): [number, number] => {
  const x = 390 * u;
  const top = 120 + 520 * u;
  const bot = 1540 - 360 * u;
  return [x, top + (bot - top) * v];
};
const PR = (u: number, v: number): [number, number] => {
  const [x, y] = PL(u, v);
  return [W - x, y];
};
const quad = (P: typeof PL, u0: number, u1: number, v0: number, v1: number) => {
  const pts = [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)];
  return "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join(" L") + "Z";
};

const MAU_NHA = ["#C8D8C0", "#E8C8A8", "#B8C8D8", "#E0D0B0", "#D8B8B8", "#C0C8A8"];

const TuongHem: React.FC<{ P: typeof PL; night: boolean; side: number }> = ({ P, night, side }) => {
  const f = useCurrentFrame();
  const segs = [0, 0.22, 0.42, 0.6, 0.76, 0.9, 1];
  return (
    <g>
      {segs.slice(0, -1).map((u0, i) => {
        const u1 = segs[i + 1];
        const c = MAU_NHA[(i + side * 3) % MAU_NHA.length];
        const lit = (i + side + Math.floor(f / 200)) % 3 === 0;
        return (
          <g key={i}>
            <path d={quad(P, u0, u1, 0, 1)} fill={night ? "#3E4250" : c} stroke={LINE} strokeWidth={4} />
            {/* tầng 2: cửa sổ + lan can */}
            <path d={quad(P, u0 + (u1 - u0) * 0.18, u1 - (u1 - u0) * 0.18, 0.12, 0.34)} fill={night ? (lit ? "#F4CC7A" : "#1E2430") : "#8AA8BC"} stroke={LINE} strokeWidth={3} />
            {[0.38, 0.42].map((v) => {
              const [a, b] = [P(u0, v), P(u1, v)];
              return <line key={v} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#2A2A30" strokeWidth={4} />;
            })}
            {Array.from({ length: 6 }).map((_, j) => {
              const u = u0 + ((u1 - u0) * (j + 0.5)) / 6;
              const [a, b] = [P(u, 0.34), P(u, 0.42)];
              return <line key={j} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#2A2A30" strokeWidth={3} />;
            })}
            {/* tầng 1: cửa sắt kéo */}
            <path d={quad(P, u0 + (u1 - u0) * 0.1, u1 - (u1 - u0) * 0.1, 0.56, 1)} fill={night ? "#2A2E36" : "#7A8288"} stroke={LINE} strokeWidth={3} />
            {Array.from({ length: 7 }).map((_, j) => {
              const u = u0 + (u1 - u0) * (0.1 + (0.8 * (j + 0.5)) / 7);
              const [a, b] = [P(u, 0.58), P(u, 1)];
              return <line key={j} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={night ? "#4A505A" : "#5A6268"} strokeWidth={3} />;
            })}
            {/* cục nóng máy lạnh, chậu cây */}
            {i % 2 === 0 && <path d={quad(P, u0 + (u1 - u0) * 0.6, u0 + (u1 - u0) * 0.85, 0.46, 0.53)} fill="#D8D8D0" stroke={LINE} strokeWidth={2} />}
            {i % 3 === 1 && <path d={quad(P, u0 + (u1 - u0) * 0.15, u0 + (u1 - u0) * 0.3, 0.47, 0.54)} fill="#3E7A3A" stroke={LINE} strokeWidth={2} />}
          </g>
        );
      })}
      {/* bảng "PHÒNG TRỌ" ở tường gần */}
      {side === 0 && (() => {
        const [x, y] = P(0.1, 0.48);
        return (
          <g transform={`translate(${x - 40} ${y})`}>
            <rect x={-10} y={-20} width={150} height={46} fill="#1E5E9A" stroke={LINE} strokeWidth={3} />
            <text x={65} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#FFF">PHÒNG TRỌ</text>
          </g>
        );
      })()}
    </g>
  );
};

export const HemYT: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  const dawn = has("cuoi");
  const night = !day && !dawn;
  const rain = night;
  const nga3 = has("nga3") || dawn;
  const flick = Math.sin(f / 2.7) > 0.7 && Math.sin(f / 31) > 0.2 ? 0.35 : 1;
  const waterY = 1180;
  return (
    <g>
      <defs>
        <linearGradient id="ytHemSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={day ? "#9CC4E4" : dawn ? "#E8C8A8" : "#05080F"} />
          <stop offset="100%" stopColor={day ? "#E8E4D8" : dawn ? "#F4E4C8" : "#1A2232"} />
        </linearGradient>
        <linearGradient id="ytHemNuoc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={night ? "#1E2A38" : "#7A8A90"} />
          <stop offset="100%" stopColor={night ? "#0C121A" : "#5A666C"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ytHemSky)" />
      {/* cuối hẻm */}
      <rect x={380} y={640} width={320} height={560} fill={night ? "#2A2E38" : "#D8C8B0"} stroke={LINE} strokeWidth={4} />
      {nga3 ? (
        <g>
          {/* ngã ba: tường ngang cuối hẻm, hai nhánh rẽ tối hai bên */}
          <rect x={380} y={760} width={90} height={440} fill={night ? "#0A0E16" : "#9A9A90"} />
          <rect x={610} y={760} width={90} height={440} fill={night ? "#0A0E16" : "#9A9A90"} />
          <rect x={470} y={700} width={140} height={500} fill={night ? "#3A3E48" : "#E0D0B8"} stroke={LINE} strokeWidth={3} />
          <rect x={496} y={760} width={88} height={110} fill={night ? "#1A1E28" : "#8AA8BC"} stroke={LINE} strokeWidth={3} />
          {/* cột điện + đèn đường chập chờn ở ngã ba */}
          <rect x={622} y={560} width={14} height={640} fill="#6A6A68" stroke={LINE} strokeWidth={3} />
          <path d="M629 600 Q600 590 586 604" stroke="#6A6A68" strokeWidth={8} fill="none" />
          <ellipse cx={584} cy={610} rx={18} ry={8} fill={night ? "#FFE0A0" : "#C8C8C0"} opacity={night ? flick : 1} />
          {night && <g opacity={flick}><Glow x={584} y={640} r={360} k={0.9} /></g>}
        </g>
      ) : (
        <g>
          {[0, 1].map((k) => <rect key={k} x={410 + k * 150} y={720} width={110} height={130} fill={night ? (k ? "#F4CC7A" : "#1A1E28") : "#8AA8BC"} stroke={LINE} strokeWidth={3} />)}
          <rect x={420} y={920} width={240} height={280} fill={night ? "#222630" : "#7A8288"} stroke={LINE} strokeWidth={3} />
        </g>
      )}
      <TuongHem P={PL} night={night} side={0} />
      <TuongHem P={PR} night={night} side={1} />
      {/* dây điện chằng chịt */}
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <path key={k} d={`M-10 ${300 + k * 30} Q540 ${560 + k * 22 + Math.sin(f / 26 + k) * 5} 1090 ${330 + k * 26}`} stroke="#101014" strokeWidth={3} fill="none" />
      ))}
      {/* băng rôn khu cách ly căng ngang hẻm */}
      {!day && !has("tron") && (
        <g transform={`translate(540 ${470 + Math.sin(f / 20) * 3})`}>
          <path d="M-330 0 L330 0 L330 70 L-330 70Z" fill="#B8261E" stroke={LINE} strokeWidth={4} />
          <text x={0} y={48} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill="#FFE8A0" letterSpacing={2}>KHU VỰC CÁCH LY Y TẾ</text>
        </g>
      )}
      {/* đèn đường tường trái */}
      {(() => {
        const [x, y] = PL(0.3, 0.36);
        return (
          <g>
            <path d={`M${x} ${y} l70 -30`} stroke="#5A5A5A" strokeWidth={8} />
            <ellipse cx={x + 76} cy={y - 26} rx={24} ry={10} fill={night ? "#FFE0A0" : "#C8C8C0"} />
            {night && <Glow x={x + 76} y={y + 40} r={420} k={0.8} />}
          </g>
        );
      })()}
      {/* xe cấp cứu đỗ ngoài đầu hẻm xa: đèn xanh đỏ quét */}
      {has("xe") && (
        <g>
          <rect x={470} y={1080} width={140} height={90} rx={10} fill="#F0F0F0" stroke={LINE} strokeWidth={3} />
          <rect x={500} y={1066} width={80} height={16} fill={f % 20 < 10 ? "#E02020" : "#2050E0"} />
          <circle cx={540} cy={1074} r={140} fill={f % 20 < 10 ? "#FF3030" : "#3060FF"} opacity={0.22} />
        </g>
      )}
      {/* mặt đường: nước ngập (đêm, mưa) hoặc khô (ngày) */}
      <path d={`M0 1540 L390 ${waterY} L690 ${waterY} L1080 1540 L1080 1920 L0 1920Z`} fill={day || dawn ? (dawn ? "url(#ytHemNuoc)" : "#8A8478") : "url(#ytHemNuoc)"} />
      {night && (
        <g style={{ mixBlendMode: "screen" }}>
          {/* vệt phản chiếu ánh đèn trên mặt nước */}
          {[[584, 0.9], [200, 0.7], [880, 0.5]].map(([x, k], i) => (
            <path key={i} d={`M${x - 30} 1220 q${10 + Math.sin(f / 9 + i) * 8} 200 0 400 q${-8} 120 10 260 h40 q8 -140 -6 -260 q-6 -200 0 -400Z`} fill="#FFC870" opacity={0.22 * (k as number)} />
          ))}
          <Gon y0={1240} y1={1900} />
        </g>
      )}
      {day && (
        <g>
          {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={540} y1={waterY} x2={i * 160 - 40} y2={1920} stroke="#7A7468" strokeWidth={2} />)}
          {/* xe máy đỗ hai bên hẻm */}
          {[[150, 1600, "#B83030"], [930, 1620, "#2A4A8A"]].map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${i ? -0.8 : 0.8} 0.8)`}>
              <circle cx={-80} cy={0} r={42} fill="#1A1A1E" stroke={LINE} strokeWidth={4} />
              <circle cx={80} cy={0} r={42} fill="#1A1A1E" stroke={LINE} strokeWidth={4} />
              <path d="M-110 -40 Q-60 -90 20 -80 L60 -50 L100 -70 L110 -30 L-120 -20Z" fill={c as string} stroke={LINE} strokeWidth={4} />
              <rect x={-60} y={-110} width={110} height={30} rx={12} fill="#1E1A1E" stroke={LINE} strokeWidth={4} />
            </g>
          ))}
        </g>
      )}
      {dawn && <rect width={W} height={H} fill="#FFE8C0" opacity={0.18} style={{ mixBlendMode: "screen" }} />}
      {rain && <Mua />}
    </g>
  );
};

/* ---------- Phòng trọ cách ly: tường xanh ngọc loang ẩm, đèn tuýp, quạt treo, cửa sắt, chiếu hoa giữa nền, bình ô xy ----------
 * người nằm chiếu: lie x≈0.5 y≈1520 size 560 · quỳ cạnh: kneel x≈0.78 y≈1760 · đứng cửa: x≈0.12 y≈1720
 * variants: night (đèn tuýp xanh lạnh) · open (cửa mở, người nhà đứng ngoài in bóng) · tho (kệ thờ tạm: ảnh, gói bánh, nhang, sáng) */
export const PhongTroYT: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  return (
    <g>
      <rect width={W} height={1240} fill={night ? "#3E6A66" : "#7EB8B0"} />
      {/* vệt ẩm loang */}
      {[[160, 300, 140], [820, 520, 180], [520, 980, 120]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#2A4A46" opacity={0.18} />)}
      {/* cửa sắt + khung kính */}
      <rect x={30} y={420} width={260} height={820} fill={has("open") ? "#0E1218" : "#5A6A78"} stroke={LINE} strokeWidth={6} />
      {!has("open") && Array.from({ length: 9 }).map((_, i) => <line key={i} x1={30 + i * 32} y1={430} x2={30 + i * 32} y2={1236} stroke="#3A4A58" strokeWidth={4} />)}
      {has("open") && (
        <g fill="#05070A" opacity={0.9}>
          {[[110, 700], [210, 740]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={42} />
              <path d={`M${x - 60} ${y + 40} Q${x} ${y + 20} ${x + 60} ${y + 40} L${x + 70} 1236 L${x - 70} 1236Z`} />
            </g>
          ))}
        </g>
      )}
      {/* đèn tuýp */}
      <rect x={380} y={120} width={360} height={26} rx={13} fill={night ? "#DDF0FF" : "#F8FCFF"} stroke={LINE} strokeWidth={4} />
      <rect x={360} y={146} width={400} height={10} fill="#8A9AA0" />
      {/* quạt treo tường */}
      <g transform="translate(880 360)">
        <circle r={110} fill="#E8EEF0" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2].map((k) => <ellipse key={k} rx={22} ry={86} fill="#9AC8D8" stroke={LINE} strokeWidth={3} transform={`rotate(${k * 120 + f * 22})`} opacity={0.7} />)}
        <circle r={22} fill="#5A7A8A" stroke={LINE} strokeWidth={3} />
        <rect x={-14} y={100} width={28} height={70} fill="#C8D0D4" stroke={LINE} strokeWidth={3} />
      </g>
      {/* móc áo, túi đồ, lịch */}
      <path d="M380 300 H700" stroke="#3A3A40" strokeWidth={5} />
      {[420, 520, 620].map((x, i) => <path key={x} d={`M${x} 300 l-40 60 v140 h80 v-140Z`} fill={["#C84A3A", "#3A5A8A", "#E8D8B8"][i]} stroke={LINE} strokeWidth={3} />)}
      <rect x={760} y={560} width={110} height={150} fill="#FFF" stroke={LINE} strokeWidth={3} />
      <rect x={760} y={560} width={110} height={40} fill="#C82020" />
      <text x={815} y={680} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill="#C82020">27</text>
      {/* nền gạch */}
      <rect y={1240} width={W} height={680} fill={night ? "#8A7E70" : "#C8B8A0"} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1240 + i * 90} x2={W} y2={1240 + i * 90} stroke="#7A6E60" strokeWidth={3} />)}
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={540 + (i - 5) * 120} y1={1240} x2={540 + (i - 5) * 260} y2={1920} stroke="#7A6E60" strokeWidth={3} />)}
      {/* chiếu hoa */}
      <path d="M220 1380 L860 1380 L960 1700 L120 1700Z" fill="#3E7A4E" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={220 + (i % 5) * 150} cy={1440 + Math.floor(i / 5) * 160} r={26} fill="#D84A5A" opacity={0.8} />)}
      <path d="M220 1380 L860 1380" stroke="#E8D8A0" strokeWidth={8} />
      {/* gối */}
      <ellipse cx={300} cy={1420} rx={80} ry={30} fill="#E8E0F0" stroke={LINE} strokeWidth={3} />
      {/* bình ô xy xanh + đồng hồ */}
      <g transform="translate(980 1240)">
        <rect x={-40} y={-360} width={80} height={360} rx={30} fill="#2E7A5A" stroke={LINE} strokeWidth={4} />
        <rect x={-22} y={-420} width={44} height={60} fill="#B8B8B0" stroke={LINE} strokeWidth={3} />
        <circle cx={0} cy={-440} r={26} fill="#F4F4F0" stroke={LINE} strokeWidth={3} />
        <path d={`M0 -440 L${12 * Math.cos(f / 30)} ${-440 + 12 * Math.sin(f / 30)}`} stroke="#C82020" strokeWidth={3} />
        <path d="M-20 -400 Q-200 -300 -400 -120" stroke="#9AD0E0" strokeWidth={5} fill="none" opacity={0.85} />
      </g>
      {/* máy đo SpO2, khẩu trang, chai nước trên nền */}
      <rect x={660} y={1730} width={70} height={46} rx={10} fill="#E8E8E8" stroke={LINE} strokeWidth={3} />
      <text x={695} y={1762} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={24} fill="#C82020">68</text>
      <rect x={780} y={1740} width={60} height={30} rx={6} fill="#CFE0EC" stroke={LINE} strokeWidth={2} />
      {has("tho") && (
        <g>
          {/* kệ thờ tạm: ảnh ông, gói bánh, ly cắm nhang */}
          <rect x={360} y={820} width={360} height={24} fill="#8A6A48" stroke={LINE} strokeWidth={3} />
          <rect x={470} y={640} width={140} height={180} fill="#F4F0E8" stroke={LINE} strokeWidth={4} />
          <rect x={486} y={656} width={108} height={130} fill="#8A8A88" />
          <circle cx={540} cy={700} r={26} fill="#5A5A58" />
          <path d="M500 786 Q540 730 580 786Z" fill="#5A5A58" />
          {[[400, "#E8B838"], [640, "#D85A3A"]].map(([x, c], i) => <rect key={i} x={x as number} y={770} width={60} height={50} rx={6} fill={c as string} stroke={LINE} strokeWidth={3} />)}
          <rect x={530} y={790} width={20} height={30} fill="#E8F0F4" stroke={LINE} strokeWidth={2} />
          {[-6, 6].map((dx) => <line key={dx} x1={540 + dx} y1={790} x2={540 + dx * 2} y2={720} stroke="#C84030" strokeWidth={3} />)}
          <path d={`M540 720 q${8 + Math.sin(f / 12) * 8} -40 0 -90`} stroke="#E8E4DC" strokeWidth={4} fill="none" opacity={0.6} />
          <Glow x={540} y={760} r={300} k={0.5} />
        </g>
      )}
      {night && <rect width={W} height={H} fill="#0A2030" opacity={0.25} />}
    </g>
  );
};

/* ---------- Đường lớn đêm mưa: nhà phố đóng cửa, dải phân cách cây, đèn đường ----------
 * đứng lòng đường y≈1760 · variants: rao (rào kẽm gai chắn ngang, biển KHU VỰC PHONG TỎA, một xe máy chạy) · xe (xe cấp cứu đỗ mở cửa sau, cáng, đèn quét xanh đỏ) */
export const DuongYT: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const flash = f % 20 < 10;
  return (
    <g>
      <rect width={W} height={H} fill="#060910" />
      {/* dãy nhà phố cửa cuốn đóng */}
      {[[0, 260, 760], [250, 220, 860], [460, 200, 700], [650, 230, 820], [870, 230, 740]].map(([x, w, h], i) => (
        <g key={i}>
          <rect x={x} y={1150 - h} width={w} height={h} fill="#2E323C" stroke={LINE} strokeWidth={4} />
          {[0, 1].map((k) => <rect key={k} x={x + 30} y={1150 - h + 60 + k * 220} width={w - 60} height={130} fill={(i + k) % 3 === 0 ? "#E8C478" : "#151922"} stroke={LINE} strokeWidth={3} />)}
          <rect x={x + 14} y={910} width={w - 28} height={240} fill="#4A4E58" stroke={LINE} strokeWidth={3} />
          {Array.from({ length: 10 }).map((_, j) => <line key={j} x1={x + 14} y1={920 + j * 23} x2={x + w - 14} y2={920 + j * 23} stroke="#3A3E48" strokeWidth={3} />)}
        </g>
      ))}
      {/* vỉa hè, lòng đường ướt */}
      <rect y={1150} width={W} height={90} fill="#3A3A40" />
      <rect y={1240} width={W} height={680} fill="#14181F" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 300 + 60} y={1560} width={170} height={14} fill="#E8E0C8" opacity={0.5} />)}
      {[[150, 1150], [930, 1150]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 6} y={y - 520} width={12} height={520} fill="#5A5A5A" />
          <path d={`M${x} ${y - 520} q-50 -10 -70 10`} stroke="#5A5A5A" strokeWidth={8} fill="none" />
          <ellipse cx={x - 72} cy={y - 506} rx={20} ry={8} fill="#FFE0A0" />
          <Glow x={x - 72} y={y - 460} r={380} k={0.7} />
          <path d={`M${x - 100} 1260 q14 200 0 400 h60 q-12 -200 0 -400Z`} fill="#FFC870" opacity={0.12} style={{ mixBlendMode: "screen" }} />
        </g>
      ))}
      {has("rao") && (
        <g>
          {/* rào kẽm gai chắn ngang + biển */}
          {[120, 400, 680, 960].map((x) => (
            <g key={x}>
              <path d={`M${x - 70} 1440 L${x} 1300 L${x + 70} 1440 M${x - 70} 1300 L${x + 70} 1440`} stroke="#7A6A50" strokeWidth={10} />
            </g>
          ))}
          {[1320, 1360, 1400].map((y) => <path key={y} d={`M0 ${y} Q540 ${y + 12} 1080 ${y}`} stroke="#9A9AA0" strokeWidth={3} fill="none" />)}
          {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${i * 28} ${1320 + (i % 3) * 40} l8 -8 m-8 0 l8 8`} stroke="#B8B8C0" strokeWidth={2} />)}
          <g transform="translate(540 1250)">
            <rect x={-230} y={-70} width={460} height={110} fill="#F4D020" stroke={LINE} strokeWidth={5} />
            <text x={0} y={-16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#B81E1A">KHU VỰC PHONG TỎA</text>
            <text x={0} y={26} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#2A2A2A">CẤM RA VÀO</text>
          </g>
          {/* một xe máy chạy qua, đèn pha */}
          <g transform={`translate(${-200 + ((f * 9) % 1500)} 1700)`}>
            <path d="M60 -40 L700 -120 L700 40Z" fill="#FFF4C8" opacity={0.12} />
            <circle cx={-60} cy={0} r={36} fill="#0A0A0E" stroke={LINE} strokeWidth={4} />
            <circle cx={60} cy={0} r={36} fill="#0A0A0E" stroke={LINE} strokeWidth={4} />
            <path d="M-80 -30 Q-40 -70 20 -64 L80 -30Z" fill="#E8E8E8" stroke={LINE} strokeWidth={4} />
            <circle cx={-10} cy={-120} r={26} fill="#F4F6F8" stroke={LINE} strokeWidth={3} />
            <path d="M-40 -96 Q-10 -110 20 -96 L30 -40 L-50 -40Z" fill="#F4F6F8" stroke={LINE} strokeWidth={3} />
          </g>
        </g>
      )}
      {has("xe") && (
        <g>
          {/* xe cấp cứu đỗ, cửa sau mở, cáng */}
          <circle cx={560} cy={980} r={420} fill={flash ? "#FF2A2A" : "#2A5AFF"} opacity={0.14} />
          <g transform="translate(600 1360)">
            <rect x={-300} y={-420} width={560} height={400} rx={20} fill="#F4F4F2" stroke={LINE} strokeWidth={6} />
            <path d="M260 -380 L380 -300 L380 -20 L260 -20Z" fill="#E8E8E6" stroke={LINE} strokeWidth={6} />
            <rect x={280} y={-290} width={80} height={110} fill="#5A6A80" stroke={LINE} strokeWidth={4} />
            <rect x={-300} y={-260} width={560} height={40} fill="#C82020" />
            <text x={-20} y={-140} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#C82020">CẤP CỨU 115</text>
            <path d="M-60 -330 h40 v-40 h40 v40 h40 v40 h-40 v40 h-40 v-40 h-40Z" fill="#C82020" />
            <rect x={-200} y={-450} width={140} height={34} rx={8} fill={flash ? "#FF2020" : "#8A1010"} stroke={LINE} strokeWidth={3} />
            <rect x={-40} y={-450} width={140} height={34} rx={8} fill={flash ? "#1020A0" : "#3060FF"} stroke={LINE} strokeWidth={3} />
            {/* khoang sau mở: sáng */}
            <rect x={-300} y={-400} width={50} height={380} fill="#DDF0FF" stroke={LINE} strokeWidth={4} />
            {[-200, 180].map((x) => <g key={x}><circle cx={x} cy={0} r={58} fill="#0A0A0E" stroke={LINE} strokeWidth={5} /><circle cx={x} cy={0} r={24} fill="#8A8A90" /></g>)}
          </g>
          {/* cáng */}
          <g transform="translate(240 1620)">
            <rect x={-200} y={-30} width={400} height={34} rx={8} fill="#E8EEF2" stroke={LINE} strokeWidth={4} />
            <rect x={-200} y={-44} width={400} height={18} rx={6} fill="#F8B838" stroke={LINE} strokeWidth={3} />
            {[-160, 160].map((x) => <g key={x}><path d={`M${x} 4 V80`} stroke="#8A8A90" strokeWidth={8} /><circle cx={x} cy={90} r={14} fill="#2A2A2E" /></g>)}
          </g>
        </g>
      )}
      <Mua n={90} op={0.4} />
    </g>
  );
};

/* ---------- Nhà tắm phòng trọ: gạch men, gương, vòi sen, đèn vàng (đứng quay lưng vào gương x≈0.5 y≈1800 back) ---------- */
export const TamYT: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#C8D8D8" />
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={i * 90} y1={0} x2={i * 90} y2={1500} stroke="#A8B8B8" strokeWidth={3} />)}
      {Array.from({ length: 17 }).map((_, i) => <line key={i} x1={0} y1={i * 90} x2={W} y2={i * 90} stroke="#A8B8B8" strokeWidth={3} />)}
      {/* gương */}
      <rect x={300} y={380} width={480} height={600} rx={20} fill="#7A98A8" stroke={LINE} strokeWidth={6} />
      <path d="M340 420 L460 420 L340 600Z" fill="#FFF" opacity={0.25} />
      {/* bồn rửa, kệ, bàn chải */}
      <rect x={340} y={1000} width={400} height={60} rx={16} fill="#F4F4F2" stroke={LINE} strokeWidth={5} />
      <rect x={360} y={330} width={360} height={24} fill="#E8E8E0" stroke={LINE} strokeWidth={3} />
      {[400, 450, 630].map((x, i) => <rect key={x} x={x} y={270} width={28} height={60} rx={6} fill={["#E85A5A", "#5AA8E8", "#F4D040"][i]} stroke={LINE} strokeWidth={2} />)}
      {/* vòi sen + tia nước */}
      <path d="M940 200 V420 Q940 460 900 470" stroke="#B8C0C8" strokeWidth={14} fill="none" />
      <ellipse cx={890} cy={480} rx={50} ry={16} fill="#D8E0E8" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => {
        const t = ((f * 3 + i * 17) % 60) / 60;
        return <line key={i} x1={860 + i * 6} y1={500 + t * 900} x2={856 + i * 6} y2={530 + t * 900} stroke="#E8F4FF" strokeWidth={3} opacity={0.7} />;
      })}
      {/* đèn vàng */}
      <circle cx={540} cy={110} r={40} fill="#FFE8A8" stroke={LINE} strokeWidth={3} />
      <Glow x={540} y={200} r={600} k={0.6} />
      {/* bộ đồ bảo hộ vắt trên móc */}
      <path d="M120 300 l-60 120 v320 h130 v-320Z" fill="#F4F6F8" stroke={LINE} strokeWidth={4} />
      <path d="M60 420 h130" stroke="#2F6FB0" strokeWidth={6} />
      <rect y={1500} width={W} height={420} fill="#9AAAB0" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1500 + i * 80} x2={W} y2={1500 + i * 80} stroke="#7A8A90" strokeWidth={3} />)}
    </g>
  );
};

/* ---------- Phòng trọ của cậu: nệm trên sàn, quạt đứng, ly nước, điện thoại, đồ bảo hộ treo ----------
 * nằm nệm: lie x≈0.48 y≈1380 size 560 · ngồi nệm: sit x≈0.42 y≈1640 · ngồi mép (trong mơ): sit x≈0.8 y≈1600
 * variants: night (tối, đèn ngủ) · mo (giấc mơ: khói xanh lạnh, mờ) */
export const PhongCauYT: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const mo = has("mo");
  return (
    <g>
      <rect width={W} height={1260} fill="#D8C8A8" />
      <rect y={1260} width={W} height={660} fill="#B89A78" />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1260 + i * 100} x2={W} y2={1260 + i * 100} stroke="#9A7E60" strokeWidth={3} />)}
      {/* cửa sổ song sắt, ánh đèn đường */}
      <rect x={640} y={260} width={340} height={380} fill="#101826" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={660 + i * 60} y1={260} x2={660 + i * 60} y2={640} stroke="#5A5A60" strokeWidth={6} />)}
      <Glow x={900} y={380} r={260} k={0.5} />
      {/* đồ bảo hộ, áo treo */}
      <path d="M110 300 H420" stroke="#3A3A40" strokeWidth={5} />
      <path d="M180 300 l-60 120 v360 h130 v-360Z" fill="#F4F6F8" stroke={LINE} strokeWidth={4} />
      <path d="M120 420 h130" stroke="#2F6FB0" strokeWidth={6} />
      <path d="M340 300 l-40 60 v160 h80 v-160Z" fill="#3A5A7A" stroke={LINE} strokeWidth={3} />
      {/* nệm, gối, chăn */}
      <path d="M120 1420 L960 1420 L1010 1620 L70 1620Z" fill="#E8E0D0" stroke={LINE} strokeWidth={5} />
      <path d="M70 1620 L1010 1620 L1010 1660 L70 1660Z" fill="#C8BCA8" stroke={LINE} strokeWidth={4} />
      <ellipse cx={240} cy={1450} rx={110} ry={34} fill="#F4F0F8" stroke={LINE} strokeWidth={3} />
      <path d="M520 1440 Q760 1420 980 1460 L1000 1600 L540 1600Z" fill="#6A8AB8" stroke={LINE} strokeWidth={3} />
      {/* ly nước + điện thoại trên sàn */}
      <rect x={110} y={1700} width={60} height={86} fill="#DDEEF8" opacity={0.85} stroke={LINE} strokeWidth={3} />
      <rect x={220} y={1740} width={70} height={130} rx={10} fill="#1A1A20" stroke={LINE} strokeWidth={3} transform="rotate(-70 255 1805)" />
      {/* quạt đứng */}
      <g transform="translate(900 1100)">
        <circle r={100} fill="#E8EEF0" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2].map((k) => <ellipse key={k} rx={20} ry={80} fill="#B8D8E0" stroke={LINE} strokeWidth={3} transform={`rotate(${k * 120 + f * 20})`} opacity={0.7} />)}
        <rect x={-10} y={100} width={20} height={330} fill="#C8D0D4" stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={430} rx={80} ry={20} fill="#C8D0D4" stroke={LINE} strokeWidth={3} />
      </g>
      {has("nhang") && (
        <g>
          <rect x={440} y={780} width={260} height={22} fill="#8A6A48" stroke={LINE} strokeWidth={3} />
          <path d="M530 780 Q528 730 570 728 Q612 730 610 780Z" fill="#C8B890" stroke={LINE} strokeWidth={3} />
          <line x1={570} y1={728} x2={576} y2={620} stroke="#C84030" strokeWidth={4} />
          <circle cx={576} cy={618} r={5} fill="#FF6A20" />
          <path d={`M576 612 q${8 + Math.sin(f / 12) * 8} -50 0 -110`} stroke="#E8E4DC" strokeWidth={4} fill="none" opacity={0.6} />
          <Glow x={570} y={700} r={260} k={0.6} />
        </g>
      )}
      {(has("night") || mo) && <rect width={W} height={H} fill="#06101C" opacity={has("nhang") ? 0.35 : 0.55} />}
      {mo && (
        <g>
          <rect width={W} height={H} fill="#3A6A8A" opacity={0.22} style={{ mixBlendMode: "screen" }} />
          {[0, 1, 2, 3, 4].map((k) => (
            <ellipse key={k} cx={(k * 260 + f * (1 + k * 0.3)) % 1400 - 160} cy={1300 + k * 110} rx={380} ry={90} fill="#C8DCE8" opacity={0.16} />
          ))}
        </g>
      )}
    </g>
  );
};

/* ---------- Cận cảnh ---------- */
const NenCan: React.FC<{ c: string; id: string }> = ({ c, id }) => (
  <>
    <defs>
      <radialGradient id={id} cx="50%" cy="50%" r="62%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#06080C" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </>
);

/** Điện thoại đổ chuông lúc 1:04 sáng, cuộc gọi "TỔ Y TẾ PHƯỜNG" */
const DienThoai: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f % 16 < 8 ? Math.sin(f * 2.4) * 6 : 0;
  return (
    <g>
      <NenCan c="#2A2A34" id="ytCuDt" />
      <g transform={`translate(${540 + shake} 960) rotate(${shake / 3})`}>
        <rect x={-230} y={-460} width={460} height={920} rx={56} fill="#111116" stroke={LINE} strokeWidth={8} />
        <rect x={-206} y={-420} width={412} height={840} rx={36} fill="#1E3A5A" />
        <text x={0} y={-300} textAnchor="middle" fontFamily={FONT} fontWeight={300} fontSize={120} fill="#FFF">1:04</text>
        <text x={0} y={-230} textAnchor="middle" fontFamily={FONT} fontSize={34} fill="#C8D8E8">Thứ Năm, 29 tháng 7</text>
        <circle cx={0} cy={-60} r={70} fill="#5A7A9A" />
        <text x={0} y={-40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill="#FFF">YT</text>
        <text x={0} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#FFF">TỔ Y TẾ PHƯỜNG</text>
        <text x={0} y={110} textAnchor="middle" fontFamily={FONT} fontSize={32} fill="#C8D8E8">đang gọi…</text>
        <circle cx={-110} cy={300} r={60} fill="#E03A3A" />
        <circle cx={110} cy={300} r={60} fill="#2EB85A" />
        <path d="M-136 300 h52 M84 294 q26 -26 52 0" stroke="#FFF" strokeWidth={8} fill="none" />
      </g>
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M${250 - k * 40} ${700 - k * 30} q-30 60 0 120 M${830 + k * 40} ${700 - k * 30} q30 60 0 120`} stroke="#9AD0FF" strokeWidth={6} fill="none" opacity={((f / 6 + k) % 3) / 3} />
      ))}
    </g>
  );
};

/** Máy đo SpO2 kẹp ngón chân người già, số 68 nhấp nháy đỏ */
const Spo2: React.FC = () => {
  const f = useCurrentFrame();
  const blink = f % 24 < 14;
  return (
    <g>
      <NenCan c="#3E5A4A" id="ytCuSpo" />
      {/* chiếu hoa */}
      <rect y={1100} width={W} height={820} fill="#2E6A3E" />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={(i % 4) * 300 + 120} cy={1200 + Math.floor(i / 4) * 260} r={40} fill="#C84A5A" opacity={0.7} />)}
      {/* bàn chân gầy, da tái */}
      <path d="M-40 980 Q300 900 640 980 Q760 1010 820 1100 Q860 1180 780 1220 L120 1300 Q-40 1310 -40 1200Z" fill="#E2C8B8" stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={700 + k * 34} cy={1120 + k * 22} rx={30} ry={22} fill="#E0C4B4" stroke={LINE} strokeWidth={4} />)}
      <path d="M200 1020 Q400 1000 600 1040" stroke="#9A7A8A" strokeWidth={3} fill="none" opacity={0.5} />
      {/* máy đo */}
      <g transform="translate(700 1000) rotate(-12)">
        <rect x={-150} y={-120} width={300} height={170} rx={40} fill="#F4F4F2" stroke={LINE} strokeWidth={6} />
        <rect x={-110} y={-96} width={220} height={110} rx={10} fill="#0A0A0E" />
        <text x={-50} y={-10} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={80} fill={blink ? "#FF3030" : "#7A1010"}>68</text>
        <text x={70} y={-40} textAnchor="middle" fontFamily="monospace" fontSize={26} fill="#3AD0FF">%SpO2</text>
        <text x={70} y={0} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={34} fill="#3AD0FF">124</text>
      </g>
      <rect width={W} height={H} fill="#0A2018" opacity={0.15} />
    </g>
  );
};

/** Bàn tay ông cụ buông thõng ngoài mép cáng, móng tím, mưa rơi, đèn xanh đỏ quét */
const TayCang: React.FC = () => {
  const f = useCurrentFrame();
  const flash = f % 20 < 10;
  return (
    <g>
      <NenCan c="#1E2430" id="ytCuTay" />
      <rect width={W} height={H} fill={flash ? "#FF2020" : "#2050FF"} opacity={0.1} />
      <rect x={-20} y={700} width={1120} height={120} rx={20} fill="#E8EEF2" stroke={LINE} strokeWidth={6} />
      <rect x={-20} y={680} width={1120} height={36} fill="#F8B838" stroke={LINE} strokeWidth={4} />
      {/* cánh tay áo thun bạc + bàn tay buông */}
      <path d="M200 720 Q420 700 560 760 L600 840 Q460 820 230 800Z" fill="#B8B4A8" stroke={LINE} strokeWidth={5} />
      <path d="M560 780 Q600 900 620 1060 Q630 1120 600 1180 L560 1190 Q560 1100 530 1000 Q510 900 520 800Z" fill="#D8C8C0" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <path d={`M${548 + k * 18} 1160 q${-6 + k * 3} 90 ${-4 + k * 2} 160`} stroke="#D8C8C0" strokeWidth={22} strokeLinecap="round" fill="none" />
          <ellipse cx={546 + k * 18 + (-4 + k * 2)} cy={1316} rx={9} ry={7} fill="#6A5A8A" />
        </g>
      ))}
      <Mua n={70} op={0.35} />
    </g>
  );
};

/** Hai vai trần trong gương: hai vết bầm tím in hằn mười đầu ngón tay */
const VaiBam: React.FC = () => {
  const f = useCurrentFrame();
  const SKIN = "#E8C0A0";
  const ngon = (cx: number, cy: number, flip: number) =>
    [0, 1, 2, 3, 4].map((k) => {
      const a = (k - 2) * 0.32;
      return <ellipse key={k} cx={cx + Math.sin(a) * 120 * flip} cy={cy + Math.cos(a) * 40 - (k === 0 || k === 4 ? -40 : 0)} rx={k === 0 || k === 4 ? 30 : 24} ry={k === 0 || k === 4 ? 20 : 44} fill="#5A2A6A" opacity={0.6 + 0.08 * Math.sin(f / 10)} transform={`rotate(${a * 30} ${cx} ${cy})`} />;
    });
  return (
    <g>
      <rect width={W} height={H} fill="#8AA8B8" />
      <rect x={40} y={180} width={1000} height={1560} rx={24} fill="#6A8898" stroke={LINE} strokeWidth={10} />
      {/* lưng, vai trần */}
      <path d="M90 1740 L90 900 Q120 640 360 560 Q540 500 720 560 Q960 640 990 900 L990 1740Z" fill={SKIN} stroke={LINE} strokeWidth={6} />
      <path d="M430 560 Q540 380 650 560" fill={SKIN} stroke={LINE} strokeWidth={6} />
      <path d="M540 640 V1700" stroke="#C89A80" strokeWidth={6} opacity={0.6} />
      <path d="M380 900 Q450 980 420 1150 M700 900 Q630 980 660 1150" stroke="#C89A80" strokeWidth={5} fill="none" opacity={0.5} />
      {ngon(300, 700, 1)}
      {ngon(780, 700, -1)}
      <rect width={W} height={H} fill="#FFE8A0" opacity={0.08} />
      <path d="M90 220 L340 220 L90 640Z" fill="#FFF" opacity={0.12} />
    </g>
  );
};

/** Điếu thuốc cắm trên miệng ly nước thay nhang, khói lên thẳng, đêm */
const Thuoc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#2A2420" id="ytCuThuoc" />
      <rect y={1300} width={W} height={620} fill="#3A2E24" />
      <g transform="translate(540 1300)">
        <path d="M-150 -420 L150 -420 L120 0 L-120 0Z" fill="#B8D8E8" opacity={0.35} stroke="#E8F4F8" strokeWidth={6} />
        <path d="M-140 -260 L140 -260 L120 0 L-120 0Z" fill="#88B8D0" opacity={0.3} />
        <g transform="rotate(-8)">
          <rect x={-10} y={-640} width={20} height={240} fill="#F4F0E8" stroke={LINE} strokeWidth={3} />
          <rect x={-10} y={-460} width={20} height={60} fill="#D8A050" stroke={LINE} strokeWidth={3} />
          <circle cx={0} cy={-644} r={14} fill="#FF5A20" opacity={0.7 + 0.3 * Math.sin(f / 4)} />
        </g>
        <path d={`M-10 -660 q${14 + Math.sin(f / 14) * 12} -120 ${-6} -260 q${-14 + Math.sin(f / 11) * 10} -120 ${10} -260`} stroke="#D8D4CC" strokeWidth={8} fill="none" opacity={0.5} />
        <Glow x={0} y={-640} r={260} k={0.7} />
      </g>
    </g>
  );
};

/** Gói bánh trên kệ cửa hàng tiện lợi gần như trống trơn, đèn trắng */
const Banh: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#E8ECEE" />
    {[400, 820, 1240, 1660].map((y) => (
      <g key={y}>
        <rect x={0} y={y} width={W} height={30} fill="#C8CED2" stroke={LINE} strokeWidth={4} />
        <rect x={0} y={y + 30} width={W} height={40} fill="#F4F6F8" stroke={LINE} strokeWidth={3} />
        <text x={80} y={y + 60} fontFamily={FONT} fontWeight={700} fontSize={24} fill="#8A9298">HẾT HÀNG</text>
      </g>
    ))}
    {/* vài gói bánh cuối cùng */}
    {[[420, "#E8B838", "BÁNH QUY"], [620, "#D85A3A", "BÁNH BÔNG LAN"]].map(([x, c, t], i) => (
      <g key={i} transform={`translate(${x} 1240) rotate(${i ? 4 : -3})`}>
        <rect x={-90} y={-200} width={180} height={200} rx={14} fill={c as string} stroke={LINE} strokeWidth={5} />
        <text x={0} y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={i ? 22 : 28} fill="#FFF">{t}</text>
      </g>
    ))}
    {/* bàn tay đeo găng y tế cầm gói bánh */}
    <path d="M760 1900 Q740 1600 820 1480 Q880 1420 940 1460 L1000 1560 L1080 1560 L1080 1920Z" fill="#DCEAF4" stroke={LINE} strokeWidth={5} />
    <rect width={W} height={H} fill="#FFFFFF" opacity={0.06} />
  </g>
);

const CLOSEUP_YT_LIST: Record<string, [string, React.FC]> = {
  ytDienThoai: ["YT · Điện thoại đổ chuông 1:04 sáng: TỔ Y TẾ PHƯỜNG đang gọi", DienThoai],
  ytSpo2: ["YT · Máy đo SpO2 kẹp ngón chân người già trên chiếu hoa, số 68 nhấp nháy đỏ", Spo2],
  ytTayCang: ["YT · Bàn tay ông cụ buông thõng mép cáng, móng tím, mưa, đèn xanh đỏ", TayCang],
  ytVaiBam: ["YT · Hai vai trần trong gương: hai vết bầm in hằn mười đầu ngón tay", VaiBam],
  ytThuoc: ["YT · Điếu thuốc cắm miệng ly nước thay nhang, khói lên thẳng", Thuoc],
  ytBanh: ["YT · Kệ cửa hàng tiện lợi trống trơn, vài gói bánh cuối, tay đeo găng", Banh],
};
export const CLOSEUP_YT = Object.keys(CLOSEUP_YT_LIST);
export const CLOSEUP_YT_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_YT_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupYT: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_YT_LIST[item]?.[1];
  return C ? <C /> : null;
};

export const YT_BACKGROUNDS = {
  ytHem: {
    label: "YT: hẻm Sài Gòn 2021 đêm mưa ngập, nhà ống hai bên, dây điện, băng rôn KHU VỰC CÁCH LY Y TẾ (lội nước y≈1760 size≈640; xa y≈1500 size≈420)",
    variants: { nga3: "ngã ba cuối hẻm, đèn đường chập chờn", xe: "xe cấp cứu đỗ đầu hẻm xa, đèn xanh đỏ", day: "bây giờ: ban ngày khô ráo, xe máy", cuoi: "rạng sáng sau mưa, ngã ba sáng dịu", tron: "không băng rôn (khi có chữ to)" },
    render: (v?: string) => <HemYT variant={v} />,
  },
  ytPhongTro: {
    label: "YT: phòng trọ cách ly: tường xanh ngọc loang, đèn tuýp, quạt treo, cửa sắt, chiếu hoa, bình ô xy, máy đo SpO2 (nằm chiếu lie x≈0.5 y≈1520 size 560; quỳ cạnh kneel x≈0.78 y≈1760; đứng cửa x≈0.14 y≈1720)",
    variants: { night: "đêm, đèn tuýp lạnh", open: "cửa mở, người nhà in bóng ngoài cửa", tho: "kệ thờ tạm: ảnh ông, gói bánh, ly cắm nhang" },
    render: (v?: string) => <PhongTroYT variant={v} />,
  },
  ytDuong: {
    label: "YT: đường lớn Sài Gòn đêm mưa: nhà phố cửa cuốn, đèn đường, lòng đường ướt (đứng y≈1760)",
    variants: { rao: "rào kẽm gai, biển KHU VỰC PHONG TỎA, một xe máy bảo hộ chạy qua", xe: "xe cấp cứu 115 đỗ, cửa sau mở, cáng, đèn xanh đỏ" },
    render: (v?: string) => <DuongYT variant={v} />,
  },
  ytTam: { label: "YT: nhà tắm phòng trọ: gạch men, gương, vòi sen chảy, đèn vàng, đồ bảo hộ vắt móc (quay lưng vào gương x≈0.5 y≈1800 size 700 back)", render: (v?: string) => <TamYT variant={v} /> },
  ytPhongCau: {
    label: "YT: phòng trọ của cậu y tế: nệm trên sàn, quạt đứng, cửa sổ song sắt, đồ bảo hộ treo, ly nước, điện thoại (nằm lie x≈0.48 y≈1380 size 560; ngồi nệm sit x≈0.42 y≈1640; ngồi mép trong mơ sit x≈0.8 y≈1600)",
    variants: { night: "đêm", mo: "giấc mơ: khói xanh lạnh, mờ", nhang: "kệ nhỏ có bát nhang một nén cháy" },
    render: (v?: string) => <PhongCauYT variant={v} />,
  },
};
