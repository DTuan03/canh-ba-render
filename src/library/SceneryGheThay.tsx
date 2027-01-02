import React from "react";
import { continueRender, delayRender, interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";
import { GheThay, LedChay, XapTien } from "./SceneryH1";
import { OngHoangMuoi } from "./SceneryOngMuoi";

/* "Ghế thầy ba mươi lăm triệu" (Phủ Lý, Hà Nam, ngày nay; dựng) · loạt "người trong giới", người kể bà Mến.
 * Bối cảnh: sapChu (sạp viết chữ ở chợ), dienKhoi (điện tư gia tầng ba của thanh đồng trẻ), denBaMenSong (đền nhỏ của bà Mến
 * ven sông Đáy, nhìn từ sân), trongDenBaMen (gian thờ trong đền bà Mến). Ông Hoàng Mười dùng lại OngHoangMuoi (có nguồn).
 * Dùng chung được cho mọi tập có bà Mến (denBaMenSong, trongDenBaMen). */

/* Font chữ Hán: máy render trên cloud (Linux) không có font chữ Hán → chữ hiện trống (lỗi bản render đầu 14/12/2026).
 * Nạp từ Google Fonts đúng các chữ dùng trong file này (tham số text=, chỉ vài KB): Ma Shan Zheng (nét bút lông) trước,
 * Noto Serif TC cho chữ phồn thể mà Ma Shan Zheng không có; Dancing Script (tên trên sớ), Patrick Hand (chữ run). Thêm chữ mới vào HAN. */
const HAN = "忍福心安德春滿福門家和萬事聖恩廣大母儀天下壽" + "Nguyễn Thị Lụa Đỗ Văn Khôi";
if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const h = delayRender("font chữ Hán (SceneryGheThay)");
  fetch(`https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+TC:wght@900&family=Dancing+Script:wght@700&family=Patrick+Hand&text=${encodeURIComponent(HAN)}`)
    .then((r) => r.text())
    .then((css) =>
      Promise.all(
        Array.from(css.matchAll(/@font-face\s*{([^}]*)}/g)).map((m) => {
          const fam = /font-family:\s*'([^']+)'/.exec(m[1])?.[1];
          const url = /url\(([^)]+)\)/.exec(m[1])?.[1];
          const w = /font-weight:\s*(\d+)/.exec(m[1])?.[1] ?? "400";
          if (!fam || !url) return null;
          return new FontFace(fam, `url(${url})`, { weight: w }).load().then((f) => document.fonts.add(f));
        }),
      ),
    )
    .catch(() => undefined)
    .finally(() => continueRender(h));
}

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GOLD = "#E3B23C";
const GOLD_D = "#B8862A";
const DO = "#B8241E";
const DO_D = "#7E1612";
const VANG = "#E8B830";
const GIAY = "#EFE4C8";
const MUC = "#1A1418";

/* ---------- đồ dùng chung ---------- */

/** Chữ Hán viết bút lông trên giấy (dùng font hệ thống có chữ Hán) */
const ChuHan: React.FC<{ x: number; y: number; c: string; s?: number; col?: string; op?: number; rot?: number }> = ({ x, y, c, s = 120, col = MUC, op = 1, rot = 0 }) => (
  <text
    x={x}
    y={y}
    fontSize={s}
    textAnchor="middle"
    dominantBaseline="central"
    fill={col}
    opacity={op}
    transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}
    fontFamily="'Ma Shan Zheng','Noto Serif TC','Hiragino Mincho ProN','Songti SC',serif"
    fontWeight={400}
  >
    {c}
  </text>
);

/** Tờ chữ treo (giấy đỏ hoặc giấy dó), lay nhẹ */
const ToChu: React.FC<{ x: number; y: number; c: string; w?: number; h?: number; bg?: string; f: number; k?: number }> = ({ x, y, c, w = 150, h = 210, bg = DO, f, k = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 30 + k) * 2.4})`}>
    <line x1={0} y1={-30} x2={0} y2={0} stroke="#5A4A3A" strokeWidth={3} />
    <rect x={-w / 2} y={0} width={w} height={h} fill={bg} stroke={LINE} strokeWidth={3} />
    <rect x={-w / 2 + 8} y={8} width={w - 16} height={h - 16} fill="none" stroke={GOLD} strokeWidth={2} opacity={0.7} />
    <ChuHan x={0} y={h / 2} c={c} s={w * 0.7} col={bg === DO ? "#1A0A08" : MUC} />
  </g>
);

/** Nghiên mực đá + thỏi mực */
const Nghien: React.FC<{ x: number; y: number; s?: number; dong?: boolean }> = ({ x, y, s = 1, dong }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={96} ry={22} fill="#000" opacity={0.25} />
    <rect x={-90} y={-36} width={180} height={46} rx={14} fill="#3A3A40" stroke={LINE} strokeWidth={4} />
    <ellipse cx={-14} cy={-36} rx={66} ry={18} fill={dong ? "#2A2620" : "#0E0C10"} stroke={LINE} strokeWidth={3} />
    {!dong && <ellipse cx={-30} cy={-40} rx={22} ry={5} fill="#5A6A8A" opacity={0.5} />}
    {dong && <path d="M-60 -38 Q-30 -50 0 -36 Q20 -28 40 -40" stroke="#4A4236" strokeWidth={6} fill="none" />}
    <rect x={56} y={-56} width={22} height={40} rx={4} fill="#1A1A1E" stroke={LINE} strokeWidth={3} transform="rotate(14 66 -36)" />
  </g>
);

/** Bút lông cán tre: (x, y) = đầu lông */
const ButLong: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 Q-10 -30 -8 -60 L8 -60 Q10 -30 0 0Z" fill={MUC} />
    <rect x={-10} y={-80} width={20} height={22} fill="#C8A060" stroke={LINE} strokeWidth={2} />
    <rect x={-8} y={-300} width={16} height={222} rx={4} fill="#C8A86A" stroke={LINE} strokeWidth={3} />
    {[-130, -200, -260].map((yy) => <line key={yy} x1={-8} y1={yy} x2={8} y2={yy} stroke="#8A6A3A" strokeWidth={3} />)}
    <circle cx={0} cy={-306} r={6} fill="#C8A86A" stroke={LINE} strokeWidth={2} />
  </g>
);

/** Chén nước sứ trắng */
const Chen: React.FC<{ x: number; y: number; s?: number; full?: boolean }> = ({ x, y, s = 1, full = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 -40 L40 -40 Q36 0 0 4 Q-36 0 -40 -40Z" fill="#F2F0EA" stroke={LINE} strokeWidth={3} />
    <ellipse cx={0} cy={-40} rx={40} ry={10} fill={full ? "#C8B888" : "#E8E4DA"} stroke={LINE} strokeWidth={3} />
    <path d="M-26 -22 Q0 -14 26 -22" stroke="#3A6AA8" strokeWidth={3} fill="none" />
  </g>
);

/** Nến cháy */
const Nen: React.FC<{ x: number; y: number; h?: number; f: number; k?: number; ng?: number }> = ({ x, y, h = 70, f, k = 0, ng = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-9} y={-h} width={18} height={h} fill="#F0E6D0" stroke={LINE} strokeWidth={2} />
    <path d={`M0 ${-h - 4} q${-7 + Math.sin(f / 4 + k) * 3 + ng} -18 ${ng * 2} -34 q7 14 0 34`} fill="#FFC040" />
    <Glow x={ng} y={-h - 20} r={150} k={0.55} />
  </g>
);

/** Bóng lưng người ngồi xem (tiền cảnh), cầm điện thoại giơ lên quay */
const BongLung: React.FC<{ x: number; y: number; i: number; phone?: boolean; s?: number; dark?: boolean }> = ({ x, y, i, phone, s = 1, dark }) => {
  const f = useCurrentFrame();
  const ao = ["#3A2A3A", "#2A3A4A", "#4A2A2A", "#3A3A2A", "#2E3440"][i % 5];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={dark ? 0.96 : 0.93}>
      <ellipse cx={0} cy={-150} rx={52} ry={58} fill={["#1E1416", "#2A1A1C", "#1A1214"][i % 3]} />
      <path d="M-110 70 Q-100 -90 0 -96 Q100 -90 110 70Z" fill={ao} />
      {phone && (
        <g transform={`translate(${i % 2 ? 60 : -60} -230) rotate(${i % 2 ? 8 : -8})`}>
          <path d={`M0 120 L0 30`} stroke={ao} strokeWidth={30} strokeLinecap="round" />
          <rect x={-30} y={-46} width={60} height={96} rx={8} fill="#14141A" stroke={LINE} strokeWidth={3} />
          <rect x={-24} y={-40} width={48} height={80} rx={4} fill={dark ? "#3A3A60" : "#E8C060"} opacity={0.9} />
          {!dark && <circle cx={14} cy={-30} r={5} fill={f % 30 < 15 ? "#E62E2E" : "#901818"} />}
        </g>
      )}
    </g>
  );
};

/** Bảng giá in màu dán tường */
const BangGia: React.FC<{ x: number; y: number; s?: number; rach?: boolean }> = ({ x, y, s = 1, rach }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} fill="#FFF4D8" stroke={LINE} strokeWidth={4} />
    <rect x={-150} y={-200} width={300} height={70} fill={DO} />
    <text x={0} y={-152} fontSize={30} fontWeight={900} textAnchor="middle" fill="#FFE070" fontFamily="sans-serif">BẢNG GIÁ</text>
    {[
      ["Xem căn", "1.000.000đ"],
      ["Viết sớ", "500.000đ"],
      ["Giải hạn", "5.000.000đ"],
    ].map(([a, b], i) => (
      <g key={a}>
        <text x={-130} y={-90 + i * 50} fontSize={24} fontWeight={700} fill="#3A2A20" fontFamily="sans-serif">{a}</text>
        <text x={130} y={-90 + i * 50} fontSize={24} fontWeight={700} textAnchor="end" fill="#3A2A20" fontFamily="sans-serif">{b}</text>
      </g>
    ))}
    <rect x={-136} y={70} width={272} height={100} fill="#F0C040" stroke={DO} strokeWidth={4} />
    <text x={0} y={108} fontSize={24} fontWeight={900} textAnchor="middle" fill={DO_D} fontFamily="sans-serif">MỞ PHỦ TRỌN GÓI</text>
    <text x={0} y={152} fontSize={38} fontWeight={900} textAnchor="middle" fill={DO_D} fontFamily="sans-serif">35.000.000đ</text>
    {rach && <path d="M40 -200 L20 -120 L60 -40 L10 40 L50 120 L20 200 L150 200 L150 -200Z" fill="#6A3A30" />}
  </g>
);

/** Pho tượng Ông Hoàng Mười ngồi trên bệ (áo vàng thêu rồng đỏ, khăn xếp vàng chữ Thọ, tay cầm quạt): (x, y) = giữa chân bệ */
const TuongOngMuoi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 0 L90 0 L78 -28 L-78 -28Z" fill={GOLD_D} stroke={LINE} strokeWidth={3} />
    <rect x={-74} y={-38} width={148} height={12} fill={GOLD} stroke={LINE} strokeWidth={2} />
    {/* vạt áo ngồi */}
    <path d="M-80 -38 Q-82 -90 -54 -116 L54 -116 Q82 -90 80 -38Z" fill={VANG} stroke={LINE} strokeWidth={3} />
    <path d="M-80 -40 Q0 -28 80 -40" stroke={DO} strokeWidth={6} fill="none" />
    <path d="M-40 -60 Q-10 -90 20 -64 Q40 -50 50 -80" stroke={DO} strokeWidth={5} fill="none" />
    {/* thân áo, cổ giao lĩnh, đai đỏ */}
    <path d="M-38 -196 Q-58 -156 -60 -116 L60 -116 Q58 -156 38 -196 Q0 -204 -38 -196Z" fill={VANG} stroke={LINE} strokeWidth={3} />
    <path d="M-28 -198 L0 -150 L28 -198" stroke={DO} strokeWidth={7} fill="none" />
    <path d="M-12 -196 L0 -168 L12 -196Z" fill="#F4EEE0" />
    <rect x={-58} y={-134} width={116} height={12} fill={DO} stroke={LINE} strokeWidth={2} />
    {/* tay: trái đặt gối, phải cầm quạt giấy mở */}
    <ellipse cx={-34} cy={-112} rx={14} ry={10} fill="#F3DCC8" stroke={LINE} strokeWidth={2} />
    <g transform="translate(52 -138)">
      {Array.from({ length: 7 }).map((_, i) => (
        <path key={i} d={`M0 0 L${Math.cos(((-150 + i * 20) * Math.PI) / 180) * 58} ${Math.sin(((-150 + i * 20) * Math.PI) / 180) * 58}`} stroke="#F4ECD8" strokeWidth={10} />
      ))}
      <path d="M-50 -29 A58 58 0 0 1 50 -29" stroke={LINE} strokeWidth={2} fill="none" />
      <ellipse cx={0} cy={4} rx={12} ry={9} fill="#F3DCC8" stroke={LINE} strokeWidth={2} />
    </g>
    {/* mặt */}
    <rect x={-8} y={-212} width={16} height={16} fill="#F3DCC8" stroke={LINE} strokeWidth={2} />
    <ellipse cx={0} cy={-236} rx={26} ry={30} fill="#F6E3D2" stroke={LINE} strokeWidth={3} />
    <path d="M-13 -236 q5 3 9 0 M4 -236 q5 3 9 0" stroke={LINE} strokeWidth={2.2} fill="none" />
    <path d="M-5 -218 q5 3 10 0" stroke="#C0453A" strokeWidth={2.4} fill="none" />
    {/* khăn xếp vàng nhiều nếp, chữ Thọ đỏ */}
    <path d="M-32 -250 Q-34 -286 0 -290 Q34 -286 32 -250Z" fill={VANG} stroke={LINE} strokeWidth={3} />
    {[-262, -272, -281].map((yy) => <path key={yy} d={`M-31 ${yy} Q0 ${yy - 8} 31 ${yy}`} stroke={GOLD_D} strokeWidth={2.5} fill="none" />)}
    <circle cx={0} cy={-266} r={8} fill={DO} stroke={LINE} strokeWidth={1.5} />
  </g>
);

/** Gió vàng cuộn (vệt sáng chạy ngang) */
const GioVang: React.FC<{ f: number; k?: number }> = ({ f, k = 1 }) => (
  <g style={{ mixBlendMode: "screen" }}>
    {Array.from({ length: 9 }).map((_, i) => {
      const y = 260 + i * 190 + Math.sin(f / 20 + i) * 40;
      const off = ((f * (14 + i * 2) + i * 300) % 1800) - 400;
      return <path key={i} d={`M${off} ${y} q160 -60 320 0 t320 0`} stroke="#FFD860" strokeWidth={10 - (i % 3) * 2} fill="none" opacity={0.35 * k} strokeLinecap="round" />;
    })}
    {Array.from({ length: 18 }).map((_, i) => (
      <circle key={`p${i}`} cx={((f * (9 + (i % 5)) + i * 137) % 1300) - 100} cy={(i * 211) % 1700 + 150} r={4 + (i % 3) * 2} fill="#FFE890" opacity={0.6 * k} />
    ))}
  </g>
);

/* ---------- sapChu: sạp viết chữ dưới mái tôn ở chợ Phủ Lý ----------
 * Mái tôn xanh, cột sắt, dây treo chữ đỏ (Phúc, Tâm, Nhẫn, An), câu đối dọc, bàn gỗ thấp, nghiên, giấy dó, giá bút,
 * ghế nhựa đỏ, phía xa dãy sạp quần áo, xe máy, nắng xiên qua khe mái, bụi trong nắng.
 * (người viết ngồi sau bàn: sit x≈0.42 y≈1600 size 540 · khách đứng trước bàn: x≈0.78 y≈1800 size 600 flip)
 * variants: tet (đào, đèn lồng, đông khách) · chieu (nắng chiều đỏ) */
export const SapChu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const chieu = has("chieu");
  return (
    <g>
      <defs>
        <linearGradient id="gtSapSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={chieu ? "#E8A060" : "#CFE0E8"} />
          <stop offset="100%" stopColor={chieu ? "#F4D0A0" : "#F2EEE0"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#gtSapSky)" />
      {/* hậu cảnh: dãy sạp xa, quần áo treo, xe máy */}
      <rect x={0} y={760} width={W} height={420} fill="#B8AC98" />
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i} transform={`translate(${i * 170 - 20} 760)`}>
          <path d={`M0 0 L160 0 L170 60 L-10 60Z`} fill={["#3A7AB0", "#C04040", "#3A9A6A", "#E0A030"][i % 4]} stroke={LINE} strokeWidth={3} />
          {[20, 60, 100, 140].map((dx, k) => (
            <path key={k} d={`M${dx} 70 l-18 20 l6 100 l24 0 l6 -100Z`} fill={["#E86A8A", "#5A8AD0", "#F0E0B0", "#8A5AA0", "#E0E060"][(i + k) % 5]} stroke={LINE} strokeWidth={2} opacity={0.85} />
          ))}
        </g>
      ))}
      {[[180, 1170], [760, 1180]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${i ? -0.9 : 0.9} 0.9)`}>
          <circle cx={-90} cy={0} r={40} fill="#222" stroke={LINE} strokeWidth={4} />
          <circle cx={90} cy={0} r={40} fill="#222" stroke={LINE} strokeWidth={4} />
          <path d="M-90 0 L-20 -70 L60 -70 L90 0" stroke="#8A2A2A" strokeWidth={22} fill="none" strokeLinejoin="round" />
          <path d="M-30 -80 L40 -80 L40 -100 L-30 -100Z" fill="#2A2A2A" />
          <path d="M80 -70 L100 -130 L130 -130" stroke="#555" strokeWidth={8} fill="none" />
        </g>
      ))}
      {/* mái tôn xanh và cột sắt */}
      <path d="M-40 160 L1120 100 L1120 340 L-40 400Z" fill="#3A8AA0" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 86 - 20} y1={160 - i * 4.5} x2={i * 86 - 20} y2={398 - i * 4.5} stroke="#2A6A80" strokeWidth={4} />)}
      <rect x={60} y={380} width={22} height={1100} fill="#5A5A60" stroke={LINE} strokeWidth={3} />
      <rect x={990} y={330} width={22} height={1150} fill="#5A5A60" stroke={LINE} strokeWidth={3} />
      {/* nắng xiên qua khe mái */}
      <g style={{ mixBlendMode: "screen" }}>
        {[260, 640].map((x, i) => (
          <path key={x} d={`M${x} 380 L${x + 90} 380 L${x + 360} 1500 L${x + 180} 1500Z`} fill={chieu ? "#FFB060" : "#FFF4C0"} opacity={0.22 + Math.sin(f / 40 + i) * 0.03} />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <circle key={i} cx={320 + ((i * 53 + f * 0.6) % 420)} cy={500 + ((i * 97 + f * 0.9) % 900)} r={3} fill="#FFF8D0" opacity={0.7} />
        ))}
      </g>
      {/* dây treo chữ */}
      <path d="M82 440 Q540 500 1000 430" stroke="#4A3A2A" strokeWidth={4} fill="none" />
      {[["福", 200], ["心", 360], ["忍", 520], ["安", 680], ["德", 840]].map(([c, x], i) => (
        <ToChu key={c as string} x={x as number} y={470 + Math.sin(((x as number) / 1000) * Math.PI) * 30} c={c as string} f={f} k={i} bg={i === 2 ? GIAY : DO} />
      ))}
      {/* câu đối dọc hai bên */}
      {[130, 940].map((x, i) => (
        <g key={x} transform={`translate(${x} 760) rotate(${Math.sin(f / 34 + i) * 1.2})`}>
          <rect x={-46} y={0} width={92} height={640} fill={DO} stroke={LINE} strokeWidth={3} />
          {["春", "滿", "福", "門"].map((c, k) => <ChuHan key={k} x={0} y={80 + k * 150} c={i ? ["家", "和", "萬", "事"][k] : c} s={70} col="#1A0A08" />)}
        </g>
      ))}
      {has("tet") && (
        <g>
          {[300, 780].map((x) => (
            <g key={x} transform={`translate(${x} 420)`}>
              <line x1={0} y1={0} x2={0} y2={40} stroke="#4A3A2A" strokeWidth={3} />
              <ellipse cx={0} cy={90} rx={46} ry={56} fill="#E02E2E" stroke={LINE} strokeWidth={3} />
              <Glow x={0} y={90} r={120} k={0.4} />
            </g>
          ))}
          <g transform="translate(1000 1500)">
            <path d="M0 0 L-30 -400 M-30 -400 L-120 -560 M-30 -400 L60 -600" stroke="#5A3A2A" strokeWidth={14} fill="none" />
            {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={-120 + ((i * 47) % 200)} cy={-640 + ((i * 71) % 300)} r={14} fill="#F4A0B8" stroke="#C86A8A" strokeWidth={2} />)}
          </g>
        </g>
      )}
      {/* trung cảnh: bàn gỗ thấp, chiếu, giấy, nghiên */}
      <rect x={0} y={1440} width={W} height={H - 1440} fill="#8A7A64" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1480 + i * 80} x2={W} y2={1480 + i * 80} stroke="#7A6A54" strokeWidth={3} />)}
      <g transform="translate(470 1640)">
        <rect x={-380} y={0} width={760} height={50} fill="#8A5A30" stroke={LINE} strokeWidth={5} />
        <rect x={-360} y={50} width={30} height={190} fill="#6A4220" stroke={LINE} strokeWidth={3} />
        <rect x={330} y={50} width={30} height={190} fill="#6A4220" stroke={LINE} strokeWidth={3} />
        <rect x={-200} y={-14} width={340} height={20} fill={GIAY} stroke={LINE} strokeWidth={2} transform="rotate(-2)" />
        <Nghien x={250} y={-4} s={0.8} />
        {/* giá bút */}
        <g transform="translate(-300 -10)">
          <rect x={-50} y={-10} width={100} height={14} fill="#5A3A20" />
          {[-30, -10, 10, 30].map((dx) => <ButLong key={dx} x={dx} y={-90} s={0.4} r={180} />)}
        </g>
      </g>
      {/* tờ chữ đang phơi trên chiếu (tiền cảnh) */}
      {[["福", 200, 1840, -6], ["壽", 880, 1860, 5]].map(([c, x, y, r]) => (
        <g key={c as string} transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect x={-110} y={-80} width={220} height={160} fill={DO} stroke={LINE} strokeWidth={3} />
          <ChuHan x={0} y={0} c={c as string} s={110} col="#1A0A08" />
        </g>
      ))}
      {/* ghế nhựa đỏ khách */}
      <g transform="translate(860 1560)">
        <rect x={-60} y={-90} width={120} height={20} rx={6} fill="#D83030" stroke={LINE} strokeWidth={3} />
        <path d="M-56 -70 L-66 40 M56 -70 L66 40" stroke="#B82020" strokeWidth={10} />
        <rect x={-54} y={-200} width={108} height={110} rx={14} fill="#D83030" stroke={LINE} strokeWidth={3} />
      </g>
      <rect width={W} height={H} fill={chieu ? "#FF8040" : "#FFE8B0"} opacity={0.06} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};

/* ---------- dienKhoi: điện tư gia trên tầng ba nhà thuê (ngày nay) ----------
 * Tường đỏ son ốp gạch men, hoành phi, khám thờ có pho tượng áo vàng (Ông Hoàng Mười) giữa, đèn led chạy viền, ban thờ đỏ,
 * cờ ngũ hành, bảng giá dán tường trái, cửa sổ nhôm kính phải nhìn ra phố đêm (biển hiệu), điều hòa, loa thùng,
 * bàn viết chữ (nghiên, giấy) phải, ghế thầy chạm rồng giữa, khay lễ, sàn chiếu đỏ.
 * (thầy ngồi ghế: sit x≈0.62 y≈1500 size 520 · múa trước ghế: dance x≈0.6 y≈1660 size 560 · quỳ trước ghế: kneel x≈0.28 y≈1800 size 600)
 * variants: ngay (ban ngày, nắng qua cửa sổ) · dem (đêm) · ram (đêm rằm đông người, điện thoại giơ quay, cung văn trái)
 *   khach (khách áo the vàng nhạt đứng bên bàn viết) · cuoi (khách ngồi ghế cuối, tiền cảnh phải) · dung (khách ở ghế cuối đứng dậy gập quạt)
 *   tat (đèn led tắt, chỉ nến, gió vàng) · ong (Ông Hoàng Mười hiện sau khói, mở quạt) · trong (ghế cuối trống, chỉ có chén nước)
 *   cauThang (khách đứng ở chân cầu thang, cửa trái) · thao (tháo dỡ: bảng giá rách, led cuộn, khám trống) · sch (khay tiền trên chiếu) */
export const DienKhoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const tat = has("tat") || has("ong");
  const dem = has("dem") || has("ram") || tat || has("trong");
  const thao = has("thao");
  const ram = has("ram");
  return (
    <g>
      <defs>
        <linearGradient id="gtDkWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tat ? "#2A0806" : "#5A0E0C"} />
          <stop offset="100%" stopColor={tat ? "#4A140E" : "#9A2A1E"} />
        </linearGradient>
        <linearGradient id="gtDkFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tat ? "#4A160E" : "#8A2A20"} />
          <stop offset="100%" stopColor="#3A0E0A" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#gtDkWall)" />
      {/* gạch men ốp chân tường */}
      {Array.from({ length: 13 }).map((_, i) => <rect key={i} x={i * 84} y={980} width={84} height={100} fill={tat ? "#5A2A20" : "#C8A890"} stroke="#8A5A40" strokeWidth={2} />)}
      {/* cửa sổ nhôm kính phải, phố ngoài */}
      <g transform="translate(860 420)">
        <rect x={0} y={0} width={200} height={440} fill={dem ? "#141E3A" : "#BFD8E8"} stroke="#C8CCD0" strokeWidth={10} />
        {dem && (
          <g>
            <rect x={20} y={240} width={70} height={200} fill="#2A2A40" />
            <rect x={110} y={200} width={80} height={240} fill="#22223A" />
            <rect x={28} y={260} width={54} height={26} fill={f % 40 < 30 ? "#E83A6A" : "#A02A4A"} />
            <rect x={120} y={230} width={60} height={20} fill="#3AC0E0" opacity={0.9} />
            {[0, 1, 2, 3].map((k) => <rect key={k} x={124 + (k % 2) * 30} y={280 + Math.floor(k / 2) * 50} width={16} height={22} fill="#F0D070" opacity={0.8} />)}
          </g>
        )}
        <line x1={100} y1={0} x2={100} y2={440} stroke="#C8CCD0" strokeWidth={8} />
        {!dem && <path d="M0 0 L200 0 L-200 900 L-400 900Z" fill="#FFF4C0" opacity={0.14} style={{ mixBlendMode: "screen" }} />}
      </g>
      {/* điều hòa */}
      <g transform="translate(640 120)">
        <rect x={0} y={0} width={240} height={80} rx={14} fill="#EEF0F2" stroke={LINE} strokeWidth={4} />
        <path d="M14 60 L226 60" stroke="#B0B4B8" strokeWidth={4} />
        <circle cx={210} cy={22} r={5} fill={tat ? "#333" : "#3AE070"} />
      </g>
      {/* hoành phi */}
      <g transform="translate(430 220)">
        <rect x={-250} y={-60} width={500} height={110} rx={10} fill={DO} stroke={LINE} strokeWidth={5} />
        <rect x={-236} y={-48} width={472} height={86} rx={6} fill="none" stroke={GOLD} strokeWidth={4} />
        {["聖", "恩", "廣", "大"].map((c, i) => <ChuHan key={c} x={-165 + i * 110} y={-5} c={c} s={60} col={GOLD} />)}
      </g>
      {/* khám thờ: tượng áo vàng giữa */}
      <g>
        <rect x={190} y={320} width={480} height={430} fill={DO_D} stroke={LINE} strokeWidth={6} />
        <rect x={208} y={338} width={444} height={394} fill="#3A0806" />
        {!thao && (
          <g>
            <rect x={330} y={680} width={200} height={50} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
            <TuongOngMuoi x={430} y={690} s={0.98} />
          </g>
        )}
        {thao && <rect x={300} y={560} width={260} height={170} fill="#5A1A14" opacity={0.6} />}
        {!tat && <Glow x={430} y={560} r={300} k={0.6} />}
        <path d="M190 320 L670 320 L670 372 Q550 350 430 384 Q310 350 190 372Z" fill={GOLD} stroke={LINE} strokeWidth={5} />
        {!tat && !thao && <LedChay d={[[182, 750], [182, 312], [678, 312], [678, 750]]} n={40} />}
        {thao && <path d="M182 750 Q150 820 230 860 Q320 900 260 940" stroke="#555" strokeWidth={6} fill="none" />}
      </g>
      {/* ban thờ */}
      <g>
        <rect x={140} y={770} width={580} height={240} fill={DO} stroke={LINE} strokeWidth={5} />
        <rect x={140} y={770} width={580} height={30} fill={GOLD} stroke={LINE} strokeWidth={3} />
        {[230, 630].map((x, i) => (tat ? <Nen key={x} x={x} y={770} h={90} f={f} k={i} ng={has("tat") ? Math.sin(f / 6) * 10 - 12 : 0} /> : (
          <g key={x} transform={`translate(${x} 770)`}>
            <rect x={-10} y={-110} width={20} height={110} fill={GOLD} stroke={LINE} strokeWidth={3} />
            <circle cx={0} cy={-122} r={14} fill="#FFE8A0" />
            <Glow x={0} y={-122} r={150} k={0.45} />
          </g>
        )))}
        <path d="M400 770 L460 770 L452 730 L408 730Z" fill="#C8A060" stroke={LINE} strokeWidth={3} />
        {[418, 430, 442].map((x, i) => <line key={x} x1={x} y1={730} x2={x + (i - 1) * 4} y2={660} stroke="#8A3A2A" strokeWidth={3} />)}
        {[320, 540].map((x) => (
          <g key={x} transform={`translate(${x} 770)`}>
            <path d="M-20 0 L20 0 L14 -46 L-14 -46Z" fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
            {[-24, 0, 24].map((dx) => <circle key={dx} cx={dx} cy={-64 - Math.abs(dx) / 3} r={15} fill="#F0C030" stroke={LINE} strokeWidth={2} />)}
          </g>
        ))}
      </g>
      {/* khói hương */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${430 + i * 10} 660 q${40 + Math.sin(f / 24 + i) * 30} -120 -20 -240 q-40 -100 30 -220`} stroke="#E8DCD0" strokeWidth={14 - i * 3} fill="none" opacity={has("ong") ? 0.5 : ram ? 0.32 : 0.2} style={{ filter: "blur(8px)" }} />
      ))}
      {/* bảng giá dán tường trái */}
      {!has("ram") && !tat && <BangGia x={90} y={520} s={0.5} rach={thao} />}
      {/* cờ ngũ hành */}
      {!thao && [100, 760].map((x) => (
        <g key={x} transform={`translate(${x} 780)`}>
          <rect x={-4} y={-20} width={8} height={260} fill="#5A3A20" />
          {["#C0302A", "#E8C040", "#3A8A4A", "#F0F0F0", "#2A5AA0"].map((c, i) => (
            <path key={i} d={`M4 ${i * 46} l${40 + Math.sin(f / 18 + i) * 4} 0 l${Math.sin(f / 18 + i) * 6} 46 l-40 0Z`} fill={c} stroke={LINE} strokeWidth={2} />
          ))}
        </g>
      ))}
      {/* sàn */}
      <rect x={0} y={1080} width={W} height={H - 1080} fill="url(#gtDkFloor)" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={1120 + i * 90} x2={W} y2={1120 + i * 90} stroke="#5A1610" strokeWidth={3} opacity={0.6} />)}
      {/* bàn viết chữ phải */}
      <g transform="translate(900 1200)">
        <rect x={-150} y={0} width={300} height={34} fill="#6A3A1E" stroke={LINE} strokeWidth={4} />
        <rect x={-140} y={34} width={280} height={170} fill="#5A3018" stroke={LINE} strokeWidth={4} />
        <rect x={-124} y={50} width={116} height={138} fill="none" stroke="#7A4A26" strokeWidth={4} />
        <rect x={8} y={50} width={116} height={138} fill="none" stroke="#7A4A26" strokeWidth={4} />
        <circle cx={-20} cy={120} r={6} fill={GOLD} />
        <circle cx={20} cy={120} r={6} fill={GOLD} />
        <rect x={-120} y={-12} width={150} height={16} fill={GIAY} stroke={LINE} strokeWidth={2} />
        <Nghien x={80} y={-2} s={0.5} />
        <ButLong x={-20} y={-16} s={0.5} r={70} />
      </g>
      {/* loa thùng */}
      <g transform="translate(60 1180)">
        <rect x={-46} y={-170} width={92} height={170} rx={6} fill="#1E1E24" stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={-115} r={28} fill="#3A3A44" stroke={LINE} strokeWidth={3} />
        <circle cx={0} cy={-48} r={18} fill="#3A3A44" stroke={LINE} strokeWidth={3} />
      </g>
      {/* ghế thầy */}
      {!thao && (
        <g>
          <GheThay x={640} y={1540} s={0.88} />
          {/* yếm ghế: tấm gỗ sơn son chạm vàng che kín gầm, chân quỳ (không để hở hai thanh chân) */}
          <g transform="translate(640 1540) scale(0.88)">
            <path d="M-162 -178 L162 -178 L150 -20 Q0 -4 -150 -20Z" fill={DO_D} stroke={LINE} strokeWidth={5} />
            <path d="M-138 -160 L138 -160 L128 -40 Q0 -28 -128 -40Z" fill="none" stroke={GOLD} strokeWidth={5} />
            <circle cx={0} cy={-100} r={34} fill="none" stroke={GOLD} strokeWidth={5} />
            <path d="M-20 -100 Q0 -126 20 -100 Q0 -74 -20 -100Z" fill={GOLD} />
            <path d="M-110 -100 Q-80 -130 -50 -100 M110 -100 Q80 -130 50 -100" stroke={GOLD} strokeWidth={5} fill="none" />
            <path d="M-150 -20 Q-170 0 -140 10 L-110 10 Q-130 -6 -120 -20Z M150 -20 Q170 0 140 10 L110 10 Q130 -6 120 -20Z" fill={GOLD_D} stroke={LINE} strokeWidth={3} />
          </g>
        </g>
      )}
      {thao && (
        <g>
          {[[300, 1500], [480, 1560], [760, 1520]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${i * 7 - 6})`}>
              <rect x={-90} y={-120} width={180} height={120} fill="#B89A6A" stroke={LINE} strokeWidth={4} />
              <path d="M-90 -120 L0 -80 L90 -120" stroke="#8A6A3A" strokeWidth={4} fill="none" />
            </g>
          ))}
          <path d="M120 1700 Q260 1640 360 1720 Q440 1780 560 1700" stroke="#3A3A44" strokeWidth={8} fill="none" />
          {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={130 + i * 44} cy={1700 + Math.sin(i) * 30} r={6} fill="#888" />)}
        </g>
      )}
      {!thao && (
        <g>
          {/* mâm ngũ quả trên chân đế */}
          <g transform="translate(300 1420)">
            <path d="M-34 0 L34 0 L22 -70 L-22 -70Z" fill={GOLD_D} stroke={LINE} strokeWidth={4} />
            <ellipse cx={0} cy={-72} rx={120} ry={20} fill={GOLD} stroke={LINE} strokeWidth={4} />
            {[[-60, -96, "#F0C030"], [0, -110, "#E85A2A"], [60, -96, "#5AA040"], [-30, -130, "#F08A30"], [30, -130, "#C83040"], [0, -158, "#F0D040"]].map(([x, y, c], i) => (
              <circle key={i} cx={x as number} cy={y as number} r={30} fill={c as string} stroke={LINE} strokeWidth={3} />
            ))}
          </g>
          {/* lọ hoa lay ơn đỏ */}
          <g transform="translate(470 1330)">
            <path d="M-30 0 L30 0 L22 -110 Q0 -124 -22 -110Z" fill="#E8E4DA" stroke={LINE} strokeWidth={3} />
            {[-26, -8, 10, 28].map((dx, i) => (
              <g key={dx}>
                <path d={`M${dx / 3} -110 L${dx} -330`} stroke="#3A7A3A" strokeWidth={5} />
                {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={dx + (k % 2 ? 8 : -8)} cy={-330 + k * 40 + i * 6} rx={16} ry={12} fill={i % 2 ? "#E8304A" : "#F04A6A"} stroke={LINE} strokeWidth={2} />)}
              </g>
            ))}
          </g>
          {/* khay trầu cau, chai rượu trên chiếu */}
          <g transform="translate(860 1500)">
            <ellipse cx={0} cy={0} rx={110} ry={26} fill={DO_D} stroke={LINE} strokeWidth={3} />
            {[-50, -10, 30].map((dx) => <ellipse key={dx} cx={dx} cy={-14} rx={22} ry={12} fill="#5AA040" stroke={LINE} strokeWidth={2} />)}
            <rect x={60} y={-90} width={30} height={84} rx={8} fill="#E8E8F0" opacity={0.85} stroke={LINE} strokeWidth={2} />
          </g>
        </g>
      )}
      {has("sch") && <XapTien x={330} y={1640} s={1} />}
      {/* cung văn (đêm rằm) */}
      {ram && !tat && (
        <g transform="translate(130 1480)">
          <path d="M-70 60 Q-60 -80 0 -90 Q60 -80 70 60Z" fill="#2A1E1E" stroke={LINE} strokeWidth={3} />
          <ellipse cx={0} cy={-130} rx={40} ry={44} fill="#C8946A" stroke={LINE} strokeWidth={3} />
          <path d="M-42 -150 Q0 -190 42 -150 L40 -136 L-40 -136Z" fill="#1E1418" />
          <ellipse cx={60} cy={0} rx={50} ry={40} fill="#C8803A" stroke={LINE} strokeWidth={3} />
          <line x1={60} y1={0} x2={150} y2={-130} stroke="#6A4A2A" strokeWidth={10} />
        </g>
      )}
      {/* khách áo the vàng nhạt đứng bên bàn viết */}
      {has("khach") && <OngHoangMuoi x={880} y={1700} s={0.4} plain pose="quat" flip />}
      {/* chân cầu thang: cửa trái tối, khách đứng ở bậc dưới */}
      {has("cauThang") && (
        <g>
          {/* ô cầu thang trái: tường tối, bậc gạch đi chéo lên, tay vịn inox, đèn hắt từ tầng dưới */}
          <rect x={0} y={520} width={250} height={960} fill="#241614" stroke={LINE} strokeWidth={6} />
          <path d={`M0 1480 ${Array.from({ length: 8 }).map((_, i) => `L${i * 30} ${1480 - i * 70} L${(i + 1) * 30} ${1480 - i * 70}`).join(" ")} L250 920 L250 1480Z`} fill="#6A4A3A" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 30} y1={1480 - i * 70} x2={250} y2={1480 - i * 70} stroke="#8A6A54" strokeWidth={3} opacity={0.6} />)}
          <path d="M20 1330 L250 790" stroke="#C8CCD0" strokeWidth={10} strokeLinecap="round" />
          {[60, 130, 200].map((x) => <line key={x} x1={x} y1={1330 - (x - 20) * 2.35} x2={x} y2={1330 - (x - 20) * 2.35 + 90} stroke="#A8ACB0" strokeWidth={6} />)}
          <Glow x={60} y={1460} r={260} k={0.4} />
          <OngHoangMuoi x={150} y={1480} s={0.36} plain pose="quat" />
        </g>
      )}
      {/* hàng người ngồi xem, bóng lưng tiền cảnh */}
      {ram && (
        <g>
          {[[90, 1900], [250, 1920], [420, 1890], [600, 1930], [760, 1900]].map(([x, y], i) => (
            <BongLung key={i} x={x} y={y} i={i} phone={i !== 2} dark={tat} />
          ))}
        </g>
      )}
      {/* ghế cuối phòng (tiền cảnh phải): khách ngồi / đứng / trống */}
      {(has("cuoi") || has("dung") || has("trong")) && (
        <g>
          <g transform="translate(960 1900)">
            <rect x={-90} y={-170} width={180} height={24} rx={6} fill="#6A3A1E" stroke={LINE} strokeWidth={4} />
            <path d="M-80 -146 L-90 20 M80 -146 L90 20" stroke="#4A2812" strokeWidth={14} />
          </g>
          {has("cuoi") && <OngHoangMuoi x={960} y={2050} s={0.52} plain pose="quat" flip />}
          {has("dung") && <OngHoangMuoi x={960} y={1980} s={0.6} plain pose="chi" flip />}
          {has("trong") && <Chen x={960} y={1736} s={1.1} full={!has("can")} />}
        </g>
      )}
      {/* tắt đèn: tối, gió vàng */}
      {tat && <rect width={W} height={H} fill="#0A0410" opacity={0.35} />}
      {has("tat") && <GioVang f={f} />}
      {has("ong") && (
        <g>
          <GioVang f={f} k={0.6} />
          <Glow x={540} y={760} r={720} k={0.9} />
          <OngHoangMuoi x={430} y={1330} s={0.62} pose="quat" appear={has("hien")} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${120 + i * 260} 1300 q60 -200 -20 -400 q-60 -160 40 -320`} stroke="#F4E6C8" strokeWidth={50} fill="none" opacity={0.12} style={{ filter: "blur(14px)" }} />
          ))}
        </g>
      )}
      {!tat && <rect width={W} height={H} fill="#FF4020" opacity={0.05 + Math.sin(f / 12) * 0.015} style={{ mixBlendMode: "screen" }} />}
    </g>
  );
};

/* ---------- denBaMenSong: đền nhỏ của bà Mến ven sông Đáy, nhìn từ sân ----------
 * Đền ba gian mái ngói rêu, đầu đao thấp, hiên cột gỗ, cửa đỏ bạc màu, câu đối; cây gạo già bên trái; bát hương đá ngoài sân;
 * chum nước, chổi rơm, cây đại; bậc đá xuống bến; sông Đáy rộng phía phải, thuyền nan, đê và bãi ngô bên kia.
 * (đứng sân: y≈1760 size 600 · ngồi hiên: sit x≈0.5 y≈1380 size 440 · quỳ bậc đá: kneel x≈0.62 y≈1800 size 600)
 * variants: day (ngày, mặc định) · dusk (chiều tà) · dawn (rạng sáng, sương) · night (đêm, đèn dầu trong đền) · hoa (gạo nở đỏ) */
export const DenBaMenSong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const t = has("night") ? "night" : has("dusk") ? "dusk" : has("dawn") ? "dawn" : "day";
  const sky = { day: ["#9CC4DC", "#E6EEE8"], dusk: ["#5A3A6A", "#F0A060"], dawn: ["#6A7A9A", "#F4D8C0"], night: ["#0A1024", "#24304A"] }[t];
  const toi = t === "night";
  return (
    <g>
      <defs>
        <linearGradient id="gtDbmSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id="gtDbmRiver" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={toi ? "#1A2440" : t === "dusk" ? "#C88A6A" : "#8AAAB8"} />
          <stop offset="100%" stopColor={toi ? "#0E1428" : "#5A7A88"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#gtDbmSky)" />
      {toi && <circle cx={860} cy={240} r={60} fill="#F4ECD0" />}
      {t === "dusk" && <circle cx={880} cy={700} r={90} fill="#FFC070" opacity={0.9} />}
      {/* bờ bên kia: đê, bãi ngô */}
      <path d="M0 780 Q300 750 600 770 T1080 760 L1080 840 L0 840Z" fill={toi ? "#1A2420" : "#6A8A5A"} />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${i * 38} 790 l-6 -40 M${i * 38} 790 l8 -34`} stroke={toi ? "#22302A" : "#4A7A3A"} strokeWidth={4} />)}
      {/* sông */}
      <rect x={0} y={830} width={W} height={300} fill="url(#gtDbmRiver)" />
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={i} d={`M${((i * 160 + f * 1.2) % 1300) - 200} ${860 + (i % 5) * 50} q40 -8 80 0`} stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.3} />
      ))}
      <g transform={`translate(${820 + Math.sin(f / 60) * 20} ${930})`}>
        <path d="M-90 0 Q0 30 90 0 L70 18 Q0 40 -70 18Z" fill="#4A3A2A" stroke={LINE} strokeWidth={3} />
        <path d="M-30 0 Q0 -40 30 0" fill="#7A6A4A" stroke={LINE} strokeWidth={3} />
      </g>
      {/* sân gạch */}
      <path d="M0 1080 L1080 1040 L1080 1920 L0 1920Z" fill={toi ? "#3A3430" : "#B8A488"} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={1120 + i * 70} x2={W} y2={1080 + i * 72} stroke={toi ? "#2A2420" : "#9A8668"} strokeWidth={3} />)}
      {/* đền ba gian */}
      <g transform="translate(470 1080)">
        <rect x={-330} y={-330} width={660} height={330} fill={toi ? "#4A3A30" : "#D8C8A8"} stroke={LINE} strokeWidth={5} />
        {/* mái ngói */}
        <path d="M-420 -320 Q-440 -380 -460 -410 Q-300 -380 0 -520 Q300 -380 460 -410 Q440 -380 420 -320Z" fill={toi ? "#3A2420" : "#8A4A34"} stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-380 + i * 58} -330 L${-300 + i * 46} -470`} stroke={toi ? "#2A1A16" : "#6A3424"} strokeWidth={4} opacity={0.6} />)}
        {Array.from({ length: 10 }).map((_, i) => <circle key={`r${i}`} cx={-360 + i * 80 + (i % 3) * 10} cy={-360 - (i % 4) * 20} r={18} fill={toi ? "#22302A" : "#5A7A4A"} opacity={0.6} />)}
        <path d="M-460 -410 Q-490 -440 -480 -470 M460 -410 Q490 -440 480 -470" stroke={toi ? "#3A2420" : "#8A4A34"} strokeWidth={16} fill="none" strokeLinecap="round" />
        {/* cột hiên */}
        {[-300, -110, 110, 300].map((x) => <rect key={x} x={x - 14} y={-320} width={28} height={320} fill="#7A3A22" stroke={LINE} strokeWidth={3} />)}
        {/* cửa giữa */}
        <rect x={-90} y={-240} width={180} height={240} fill={toi ? "#E8A040" : "#3A1A12"} stroke={LINE} strokeWidth={4} />
        {toi && <Glow x={0} y={-120} r={300} k={0.7} />}
        {!toi && (
          <g>
            <rect x={-60} y={-200} width={120} height={160} fill="#5A1A10" />
            <path d="M-20 -100 L20 -100 L14 -130 L-14 -130Z" fill="#C8A060" />
            <circle cx={0} cy={-150} r={10} fill="#FFC040" />
          </g>
        )}
        {/* cửa hai bên đỏ bạc */}
        {[-210, 210].map((x) => (
          <g key={x}>
            <rect x={x - 60} y={-220} width={120} height={220} fill="#8A3A2A" stroke={LINE} strokeWidth={3} />
            {[0, 1, 2, 3].map((k) => <line key={k} x1={x - 50 + k * 33} y1={-210} x2={x - 50 + k * 33} y2={-10} stroke="#6A2A1E" strokeWidth={3} />)}
          </g>
        ))}
        {/* câu đối trên cột */}
        {[-110, 110].map((x) => (
          <rect key={x} x={x - 10} y={-300} width={20} height={200} fill={DO} opacity={0.85} />
        ))}
        {/* bậc thềm */}
        <rect x={-360} y={0} width={720} height={26} fill="#8A8070" stroke={LINE} strokeWidth={3} />
        <rect x={-380} y={26} width={760} height={26} fill="#7A7060" stroke={LINE} strokeWidth={3} />
      </g>
      {/* cây gạo già bên trái */}
      <g transform="translate(90 1220)">
        <path d="M-30 0 Q-10 -400 20 -700 Q40 -820 10 -980" stroke="#5A4434" strokeWidth={70} fill="none" />
        <path d="M20 -700 Q140 -760 220 -860 M10 -540 Q-80 -600 -120 -700 M30 -860 Q120 -920 160 -1040" stroke="#5A4434" strokeWidth={26} fill="none" />
        {Array.from({ length: has("hoa") ? 30 : 12 }).map((_, i) => (
          <circle key={i} cx={-100 + ((i * 67) % 330)} cy={-1060 + ((i * 113) % 420)} r={has("hoa") ? 16 : 30} fill={has("hoa") ? "#E0302A" : toi ? "#1A2A22" : "#4A7A44"} stroke={has("hoa") ? "#8A1A14" : "none"} strokeWidth={2} opacity={has("hoa") ? 1 : 0.85} />
        ))}
      </g>
      {/* bát hương đá ngoài sân */}
      <g transform="translate(470 1260)">
        <rect x={-30} y={0} width={60} height={110} fill="#8A8478" stroke={LINE} strokeWidth={3} />
        <path d="M-70 0 L70 0 L56 -60 L-56 -60Z" fill="#9A9488" stroke={LINE} strokeWidth={4} />
        {[-14, 0, 14].map((dx) => <line key={dx} x1={dx} y1={-60} x2={dx + dx / 4} y2={-140} stroke="#8A3A2A" strokeWidth={3} />)}
        <path d={`M0 -140 q${16 + Math.sin(f / 20) * 10} -80 -10 -160`} stroke="#E8E0D8" strokeWidth={6} fill="none" opacity={0.5} />
      </g>
      {/* chum nước, chổi rơm, cây đại (tiền cảnh) */}
      <g transform="translate(940 1560)">
        <ellipse cx={0} cy={0} rx={90} ry={110} fill="#6A4A30" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-100} rx={70} ry={18} fill="#2A3A4A" stroke={LINE} strokeWidth={3} />
        <path d="M-60 -60 Q0 -40 60 -60" stroke="#8A6A4A" strokeWidth={4} fill="none" />
      </g>
      <g transform="translate(790 1460) rotate(18)">
        <rect x={-6} y={-260} width={12} height={240} fill="#B89A5A" />
        <path d="M-40 -20 L40 -20 L50 60 L-50 60Z" fill="#D8C080" stroke={LINE} strokeWidth={2} />
      </g>
      <g transform={`translate(1040 1900) rotate(${Math.sin(f / 40) * 1.5})`}>
        <path d="M0 0 Q-20 -200 -60 -360" stroke="#5A4A3A" strokeWidth={24} fill="none" />
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i} transform={`translate(${-60 - (i % 3) * 40} ${-340 - (i % 4) * 50}) rotate(${i * 40})`}>
            <ellipse rx={50} ry={16} fill="#3A6A3A" />
            <circle cx={0} cy={-20} r={10} fill="#F8F4E8" />
          </g>
        ))}
      </g>
      {/* bậc đá xuống bến (phải) */}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={760 + i * 30} y={1080 + i * 18} width={260} height={22} fill="#8A8478" stroke={LINE} strokeWidth={2} />)}
      {/* lá rơi */}
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse key={i} cx={(i * 190 + f * 1.4) % 1100} cy={(400 + i * 230 + f * 2.2) % 1900} rx={10} ry={5} fill={has("hoa") ? "#E0302A" : "#8A9A4A"} transform={`rotate(${f * 3 + i * 50})`} opacity={0.8} />
      ))}
      {t === "dawn" && <rect width={W} height={H} fill="#F0E8E0" opacity={0.18} />}
      {t === "dawn" && [0, 1, 2].map((i) => <rect key={i} x={-200 + ((f * 0.8 + i * 400) % 1500)} y={900 + i * 80} width={600} height={60} rx={30} fill="#FFFFFF" opacity={0.25} style={{ filter: "blur(16px)" }} />)}
      {toi && <rect width={W} height={H} fill="#0A1030" opacity={0.25} />}
      {t === "dusk" && <rect width={W} height={H} fill="#FF7030" opacity={0.08} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

/* ---------- trongDenBaMen: gian thờ trong đền bà Mến ----------
 * Gian thờ gỗ mộc: khám thờ buông rèm đỏ (không vẽ tượng), ban thờ gỗ, đôi đèn dầu, bát hương, oản, lọ hoa huệ,
 * hoành phi cũ, khánh đồng treo, hòm gỗ đựng sớ, chiếu cói, cửa sổ chấn song nhìn ra sông, quạt nan trên chiếu.
 * (ngồi chiếu: sit x≈0.3 y≈1620 size 520 · quỳ trước ban: kneel x≈0.6 y≈1780 size 600 · múa hầu giữa: dance x≈0.5 y≈1700 size 560)
 * variants: day (mặc định) · night (đêm, chỉ đèn dầu) · hau (canh hầu: nến, khói, người ngồi xem bóng lưng, cung văn phải) · hop (hòm gỗ mở, tờ sớ) */
export const TrongDenBaMen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const toi = has("night") || has("hau");
  return (
    <g>
      <defs>
        <linearGradient id="gtTdbWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={toi ? "#2A1A12" : "#6A4A30"} />
          <stop offset="100%" stopColor={toi ? "#4A2E1E" : "#9A7450"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#gtTdbWall)" />
      {/* ván gỗ tường */}
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 92} y1={0} x2={i * 92} y2={1080} stroke={toi ? "#1E120C" : "#5A3E26"} strokeWidth={4} />)}
      {/* xà ngang */}
      <rect x={0} y={130} width={W} height={50} fill="#4A2E1A" stroke={LINE} strokeWidth={4} />
      {/* cửa sổ chấn song trái, nhìn ra sông */}
      <g transform="translate(40 420)">
        <rect x={0} y={0} width={200} height={300} fill={toi ? "#14203A" : "#A8C8D4"} stroke="#3A2414" strokeWidth={12} />
        {!toi && <path d="M0 200 Q100 180 200 200 L200 300 L0 300Z" fill="#7A9AA8" />}
        {toi && <circle cx={140} cy={80} r={26} fill="#F0E8C8" />}
        {[40, 80, 120, 160].map((x) => <rect key={x} x={x - 6} y={0} width={12} height={300} fill="#4A2E1A" />)}
        {!toi && <path d="M200 0 L200 300 L560 1100 L460 1100Z" fill="#FFF4D0" opacity={0.12} style={{ mixBlendMode: "screen" }} />}
      </g>
      {/* hoành phi */}
      <g transform="translate(590 250)">
        <rect x={-260} y={-50} width={520} height={100} fill="#5A2A1A" stroke={LINE} strokeWidth={4} />
        {["母", "儀", "天", "下"].map((c, i) => <ChuHan key={c} x={-165 + i * 110} y={0} c={c} s={56} col="#C8A050" op={0.9} />)}
      </g>
      {/* khám thờ buông rèm */}
      <g>
        <rect x={340} y={340} width={500} height={420} fill="#5A1A10" stroke={LINE} strokeWidth={5} />
        <path d={`M350 350 Q${470 + Math.sin(f / 40) * 6} 560 360 750 L590 750 Q${560 + Math.sin(f / 40) * 8} 560 590 350Z`} fill={DO} stroke={LINE} strokeWidth={3} />
        <path d={`M830 350 Q${710 - Math.sin(f / 40) * 6} 560 820 750 L590 750 Q${620 - Math.sin(f / 40) * 8} 560 590 350Z`} fill={DO} stroke={LINE} strokeWidth={3} />
        <path d="M340 340 L840 340 L840 400 Q590 370 340 400Z" fill={GOLD_D} stroke={LINE} strokeWidth={4} />
      </g>
      {/* khánh đồng treo phải */}
      <g transform={`translate(970 300) rotate(${Math.sin(f / 50) * 2})`}>
        <line x1={0} y1={-170} x2={0} y2={0} stroke="#3A2414" strokeWidth={4} />
        <path d="M-70 0 Q0 -30 70 0 L50 60 Q0 40 -50 60Z" fill="#B8862A" stroke={LINE} strokeWidth={3} />
      </g>
      {/* ban thờ gỗ */}
      <g>
        <rect x={290} y={780} width={600} height={260} fill="#6A3A1E" stroke={LINE} strokeWidth={5} />
        <rect x={290} y={780} width={600} height={28} fill="#8A5A30" stroke={LINE} strokeWidth={3} />
        {[380, 800].map((x, i) => (
          <g key={x} transform={`translate(${x} 780)`}>
            <path d="M-24 0 L24 0 L16 -50 L-16 -50Z" fill="#C8A060" stroke={LINE} strokeWidth={3} />
            <path d="M-18 -50 Q-22 -90 0 -100 Q22 -90 18 -50Z" fill="#E8F0F0" opacity={0.6} stroke={LINE} strokeWidth={2} />
            <path d={`M0 -64 q${-5 + Math.sin(f / 4 + i) * 2} -14 0 -26 q5 10 0 26`} fill="#FFB030" />
            <Glow x={0} y={-74} r={toi ? 240 : 140} k={toi ? 0.75 : 0.4} />
          </g>
        ))}
        <path d="M555 780 L625 780 L616 736 L564 736Z" fill="#9A9488" stroke={LINE} strokeWidth={3} />
        {[575, 590, 605].map((x, i) => <line key={x} x1={x} y1={736} x2={x + (i - 1) * 4} y2={666} stroke="#8A3A2A" strokeWidth={3} />)}
        {/* oản, lọ huệ */}
        {[480, 700].map((x) => (
          <g key={x} transform={`translate(${x} 780)`}>
            <path d="M-26 0 L26 0 L20 -40 L-20 -40Z" fill="#F4ECE0" stroke={LINE} strokeWidth={2} />
            <path d="M-20 -40 Q0 -64 20 -40Z" fill="#F0A0B0" stroke={LINE} strokeWidth={2} />
          </g>
        ))}
        <g transform="translate(860 780)">
          <rect x={-16} y={-70} width={32} height={70} fill="#5A7A9A" stroke={LINE} strokeWidth={2} />
          {[-20, 0, 20].map((dx) => <path key={dx} d={`M${dx / 2} -70 L${dx} -170`} stroke="#4A7A3A" strokeWidth={4} />)}
          {[-20, 0, 20].map((dx) => <ellipse key={`h${dx}`} cx={dx} cy={-176} rx={10} ry={16} fill="#FAFAF4" />)}
        </g>
      </g>
      {/* khói hương */}
      {[0, 1].map((i) => (
        <path key={i} d={`M${590 + i * 10} 666 q${40 + Math.sin(f / 26 + i) * 26} -120 -20 -240 q-40 -100 30 -220`} stroke="#E8DCD0" strokeWidth={12 - i * 3} fill="none" opacity={has("hau") ? 0.35 : 0.2} style={{ filter: "blur(8px)" }} />
      ))}
      {/* sàn gạch, chiếu cói */}
      <rect x={0} y={1080} width={W} height={H - 1080} fill={toi ? "#3A2A20" : "#8A6E52"} />
      <path d="M120 1300 L960 1300 L1060 1920 L20 1920Z" fill={toi ? "#7A6440" : "#D8C08A"} stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={120 + i * 70} y1={1300} x2={20 + i * 87} y2={1920} stroke={toi ? "#6A5434" : "#C0A670"} strokeWidth={3} />)}
      {/* hòm gỗ đựng sớ (phải) */}
      <g transform="translate(940 1240)">
        <rect x={-110} y={-100} width={220} height={120} fill="#5A3418" stroke={LINE} strokeWidth={4} />
        {!has("hop") && <rect x={-116} y={-120} width={232} height={30} fill="#6A4022" stroke={LINE} strokeWidth={4} />}
        {has("hop") && (
          <g>
            <path d="M-116 -100 L-100 -200 L132 -200 L116 -100Z" fill="#6A4022" stroke={LINE} strokeWidth={4} />
            <rect x={-80} y={-130} width={160} height={40} fill={GIAY} stroke={LINE} strokeWidth={2} />
          </g>
        )}
        <circle cx={0} cy={-50} r={8} fill={GOLD} />
      </g>
      {/* quạt nan trên chiếu, ấm chén (tiền cảnh) */}
      <g transform="translate(200 1820) rotate(-20)">
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 0 L${Math.cos((-160 + i * 17.5) * Math.PI / 180) * 150} ${Math.sin((-160 + i * 17.5) * Math.PI / 180) * 150}`} stroke="#C8A060" strokeWidth={8} />)}
        <path d="M-141 -51 A150 150 0 0 1 141 -51" stroke="#A8803A" strokeWidth={6} fill="none" />
      </g>
      <g transform="translate(860 1800)">
        <ellipse cx={0} cy={0} rx={140} ry={30} fill="#5A3A1E" stroke={LINE} strokeWidth={3} />
        <path d="M-40 -10 Q-40 -80 0 -84 Q40 -80 40 -10Z" fill="#E8E4D8" stroke={LINE} strokeWidth={3} />
        <path d="M40 -50 Q80 -60 86 -90" stroke="#E8E4D8" strokeWidth={10} fill="none" />
        <Chen x={-90} y={0} s={0.6} />
        <Chen x={90} y={4} s={0.6} />
      </g>
      {/* canh hầu: cung văn phải, người ngồi xem */}
      {has("hau") && (
        <g>
          <g transform="translate(920 1560)">
            <path d="M-70 60 Q-60 -80 0 -90 Q60 -80 70 60Z" fill="#2A1E1E" stroke={LINE} strokeWidth={3} />
            <ellipse cx={0} cy={-130} rx={40} ry={44} fill="#C8946A" stroke={LINE} strokeWidth={3} />
            <path d="M-42 -150 Q0 -190 42 -150 L40 -136 L-40 -136Z" fill="#1E1418" />
            <ellipse cx={-60} cy={0} rx={50} ry={40} fill="#C8803A" stroke={LINE} strokeWidth={3} />
            <line x1={-60} y1={0} x2={-150} y2={-130} stroke="#6A4A2A" strokeWidth={10} />
          </g>
          {[[120, 1930], [300, 1950], [500, 1930], [700, 1950]].map(([x, y], i) => <BongLung key={i} x={x} y={y} i={i + 1} />)}
        </g>
      )}
      {toi && <rect width={W} height={H} fill="#140A20" opacity={0.28} />}
      {!toi && <rect width={W} height={H} fill="#FFD890" opacity={0.06} style={{ mixBlendMode: "screen" }} />}
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenGo: React.FC<{ c?: string }> = ({ c = "#5A3A22" }) => (
  <g>
    <rect width={W} height={H} fill={c} />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M0 ${i * 150 + 40} Q540 ${i * 150 + 80} 1080 ${i * 150 + 30}`} stroke="#3A2414" strokeWidth={4} fill="none" opacity={0.5} />)}
  </g>
);

/** Tờ sớ giấy dó dọc với các cột chữ (chữ giả bằng nét) */
const ToSo: React.FC<{ x: number; y: number; w: number; h: number; bg?: string; cols?: number; r?: number }> = ({ x, y, w, h, bg = GIAY, cols = 6, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} fill="#000" opacity={0.25} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} stroke={LINE} strokeWidth={3} />
    {Array.from({ length: cols }).map((_, i) => (
      <g key={i}>
        {Array.from({ length: 9 }).map((__, k) => (
          <rect key={k} x={w / 2 - 70 - i * ((w - 100) / cols)} y={-h / 2 + 50 + k * ((h * 0.55) / 9)} width={30} height={(h * 0.55) / 9 - 14} rx={4} fill={MUC} opacity={0.75} />
        ))}
      </g>
    ))}
  </g>
);

/** soNhan: tờ sớ trình đồng, cuối sớ một chữ Nhẫn đậm tách riêng */
const SoNhan: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [10, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenGo />
      <Glow x={300} y={300} r={600} k={0.5} />
      <ToSo x={540} y={980} w={760} h={1400} />
      <ChuHan x={300} y={1500} c="忍" s={260} />
      <circle cx={300} cy={1500} r={200} fill="#FFD860" opacity={0.15 * k} />
      {/* tay bà cụ giữ mép sớ */}
      <path d="M880 1800 Q900 1640 940 1560 L1080 1560 L1080 1920 L860 1920Z" fill="#7A5234" stroke={LINE} strokeWidth={4} />
      <ellipse cx={920} cy={1560} rx={70} ry={50} fill="#C89A7A" stroke={LINE} strokeWidth={4} />
    </g>
  );
};

/** chuNhanKhach: chữ Nhẫn khách để lại trên bàn, cạnh cái quạt giấy gập và hai tờ tiền */
const ChuNhanKhach: React.FC = () => (
  <g>
    <NenGo c="#6A3A1E" />
    <Glow x={540} y={760} r={700} k={0.35} />
    <g transform="rotate(-4 540 900)">
      <rect x={210} y={420} width={660} height={900} fill={GIAY} stroke={LINE} strokeWidth={4} />
      <ChuHan x={540} y={870} c="忍" s={520} />
    </g>
    <g transform="translate(820 1500) rotate(-30)">
      <rect x={-30} y={-260} width={60} height={300} rx={10} fill="#E8D8A0" stroke={LINE} strokeWidth={4} />
      {[-200, -140, -80, -20].map((yy) => <line key={yy} x1={-30} y1={yy} x2={30} y2={yy} stroke="#A88A50" strokeWidth={3} />)}
    </g>
    <XapTien x={300} y={1560} s={1.6} c="#C85A8A" r={8} />
    <Nghien x={260} y={1760} s={1.2} />
  </g>
);

/** clipMang: điện thoại phát clip hầu áo vàng, tim bay, bình luận chạy */
const ClipMang: React.FC = () => {
  const f = useCurrentFrame();
  const cm = ["Cậu hầu đẹp quá 😍", "Xin số cậu ạ", "Cậu xem căn cho em với", "Ông về thật rồi", "Inbox cậu nhé", "Thần thái quá cậu ơi"];
  const n = Math.min(cm.length, Math.floor(f / 18) + 1);
  return (
    <g>
      <rect width={W} height={H} fill="#16141E" />
      <Glow x={540} y={900} r={700} k={0.4} />
      <rect x={170} y={180} width={740} height={1520} rx={70} fill="#0A0A0E" stroke="#3A3A44" strokeWidth={8} />
      <rect x={200} y={240} width={680} height={1400} rx={30} fill="#2A0E0C" />
      {/* khung clip: người áo vàng múa quạt */}
      <g transform="translate(540 760)">
        <Glow x={0} y={0} r={360} k={0.5} />
        <path d="M-120 300 Q-110 -40 0 -60 Q110 -40 120 300Z" fill={VANG} stroke={LINE} strokeWidth={4} />
        <path d="M-20 -60 L0 20 L20 -60" stroke={DO} strokeWidth={8} fill="none" />
        <ellipse cx={0} cy={-120} rx={56} ry={62} fill="#E0B48C" stroke={LINE} strokeWidth={4} />
        <path d="M-62 -150 Q0 -210 62 -150 L60 -126 L-60 -126Z" fill={VANG} stroke={LINE} strokeWidth={3} />
        <g transform={`translate(150 -60) rotate(${Math.sin(f / 8) * 20})`}>
          {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 0 L${Math.cos((-160 + i * 17.5) * Math.PI / 180) * 130} ${Math.sin((-160 + i * 17.5) * Math.PI / 180) * 130}`} stroke="#F4ECD8" strokeWidth={16} />)}
        </g>
      </g>
      <text x={250} y={300} fontSize={34} fontWeight={800} fill="#fff" fontFamily="sans-serif">▶ 482.917 lượt xem</text>
      {/* tim bay */}
      {Array.from({ length: 10 }).map((_, i) => {
        const p = ((f * 3 + i * 40) % 300) / 300;
        return <text key={i} x={800 + Math.sin(i + f / 10) * 30} y={1300 - p * 700} fontSize={50} opacity={1 - p} textAnchor="middle">❤️</text>;
      })}
      <text x={820} y={1380} fontSize={34} fontWeight={800} fill="#fff" textAnchor="middle" fontFamily="sans-serif">24,6K</text>
      {/* bình luận */}
      {cm.slice(0, n).map((c, i) => (
        <g key={c} transform={`translate(230 ${1180 + (i - n + 1) * 70 + 380})`}>
          <rect x={0} y={-40} width={c.length * 19 + 40} height={56} rx={28} fill="#000" opacity={0.55} />
          <text x={20} y={-2} fontSize={30} fill="#fff" fontFamily="sans-serif">{c}</text>
        </g>
      ))}
    </g>
  );
};

/** bangGia: tờ bảng giá cận + điện thoại mở nhóm Zalo 600 thành viên */
const BangGiaCan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#7A1A14" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={0} y={i * 200} width={W} height={4} fill="#5A0E0C" />)}
      <BangGia x={480} y={760} s={2.2} />
      <g transform={`translate(800 1480) rotate(${8 + Math.sin(f / 30)})`}>
        <rect x={-170} y={-320} width={340} height={640} rx={40} fill="#0A0A0E" stroke="#444" strokeWidth={6} />
        <rect x={-150} y={-290} width={300} height={580} rx={20} fill="#F0F4FA" />
        <rect x={-150} y={-290} width={300} height={90} fill="#0A68FF" />
        <text x={0} y={-252} fontSize={22} fontWeight={800} fill="#fff" textAnchor="middle" fontFamily="sans-serif">Đệ tử Điện Hoàng Mười</text>
        <text x={0} y={-220} fontSize={18} fill="#DDE8FF" textAnchor="middle" fontFamily="sans-serif">600 thành viên</text>
        {["Cậu ơi em chuyển khoản rồi ạ", "Lịch mở phủ rằm này còn không cậu", "Em xin số tài khoản", "Cậu xem giúp nhà em với"].map((t, i) => (
          <g key={t} transform={`translate(${i % 2 ? 10 : -130} ${-160 + i * 100})`}>
            <rect x={0} y={0} width={240} height={70} rx={16} fill={i % 2 ? "#D8E8FF" : "#FFFFFF"} stroke="#C8D0DA" strokeWidth={2} />
            <text x={12} y={42} fontSize={17} fill="#222" fontFamily="sans-serif">{t.length > 22 ? t.slice(0, 22) + "…" : t}</text>
          </g>
        ))}
      </g>
    </g>
  );
};

/** mucDong: nghiên mực đông cứng, bút quệt không ra nét trên tờ sớ */
const MucDong: React.FC = () => {
  const f = useCurrentFrame();
  const q = interpolate(f, [10, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenGo c="#3A2414" />
      <Nen x={940} y={700} h={120} f={f} />
      <ToSo x={400} y={1100} w={600} h={1100} bg="#E8C8B0" cols={3} />
      <Nghien x={760} y={1500} s={3} dong />
      {/* vệt bút khô xước */}
      <path d={`M240 900 Q300 ${900 + q * 200} 260 ${900 + q * 380}`} stroke="#6A5A4A" strokeWidth={22} fill="none" strokeDasharray="6 14" opacity={0.7} />
      <g transform={`translate(${260} ${900 + q * 380})`}>
        <ButLong x={0} y={0} s={2.2} r={-24} />
      </g>
    </g>
  );
};

/** soChay: tờ sớ đỏ, tên người cầu tự chảy mực bò thành tên khác (dùng chữ Việt viết tay) */
const SoChay: React.FC<{ tien?: boolean }> = ({ tien }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [20, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <rect width={W} height={H} fill="#2A0806" />
      <Nen x={160} y={600} h={140} f={f} />
      <Nen x={920} y={640} h={120} f={f} k={2} />
      <g transform="rotate(-3 540 1000)">
        <rect x={200} y={300} width={680} height={1340} fill="#C8301E" stroke={LINE} strokeWidth={5} />
        <rect x={226} y={326} width={628} height={1288} fill="none" stroke={GOLD} strokeWidth={4} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            {Array.from({ length: 10 }).map((__, j) => <rect key={j} x={760 - i * 90} y={380 + j * 72} width={36} height={52} rx={4} fill="#1A0806" opacity={0.75} />)}
          </g>
        ))}
        {/* tên: chữ cũ mờ dần, mực chảy, chữ mới hiện */}
        <text x={420} y={1000} fontSize={120} fontWeight={900} textAnchor="middle" fill="#120404" opacity={1 - k} fontFamily="'Dancing Script', 'Brush Script MT', cursive" transform="rotate(90 420 1000)">Nguyễn Thị Lụa</text>
        <text x={420} y={1000} fontSize={140} fontWeight={900} textAnchor="middle" fill="#120404" opacity={k} fontFamily="'Dancing Script', 'Brush Script MT', cursive" transform="rotate(90 420 1000)">Đỗ Văn Khôi</text>
        {Array.from({ length: 7 }).map((_, i) => (
          <path key={i} d={`M${380 + i * 14} ${700 + i * 70} q${Math.sin(i) * 30} ${60 * k} ${Math.cos(i) * 20} ${150 * k}`} stroke="#120404" strokeWidth={10} fill="none" opacity={0.8 * Math.sin(k * Math.PI)} strokeLinecap="round" />
        ))}
      </g>
      {tien && <XapTien x={820} y={1800} s={2.2} r={-10} />}
      {tien && <XapTien x={640} y={1860} s={2} c="#C85A8A" r={6} />}
    </g>
  );
};

/** tayCung: bàn tay phải co quắp như gỗ, cây bút rơi lăn trên chiếu */
const TayCung: React.FC = () => {
  const f = useCurrentFrame();
  const r = interpolate(f, [0, 40], [0, 1], { extrapolateRight: "clamp" });
  return (
    <g>
      <rect width={W} height={H} fill="#1E0A08" />
      <Glow x={200} y={300} r={500} k={0.5} />
      <rect x={0} y={1300} width={W} height={620} fill="#5A1A12" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1340 + i * 100} x2={W} y2={1340 + i * 100} stroke="#3A0E0A" strokeWidth={4} />)}
      <Nen x={150} y={1360} h={160} f={f} />
      <Nen x={930} y={1340} h={130} f={f} k={2} />
      <g transform="translate(760 1640) rotate(12)">
        <rect x={-150} y={-90} width={300} height={180} fill="#C8301E" stroke={LINE} strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={90 - i * 56} y={-70} width={24} height={130} rx={4} fill="#1A0806" opacity={0.7} />)}
      </g>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${300 + i * 200} 1300 q${50 + Math.sin(f / 20 + i) * 30} -260 -30 -520 q-50 -200 40 -420`} stroke="#E8DCD0" strokeWidth={30} fill="none" opacity={0.12} style={{ filter: "blur(10px)" }} />
      ))}
      {/* ống tay áo vàng */}
      <path d="M0 400 Q300 520 520 760 L380 980 Q160 820 0 760Z" fill={VANG} stroke={LINE} strokeWidth={5} />
      <path d="M520 760 L380 980" stroke={DO} strokeWidth={18} />
      {/* bàn tay co quắp, xám dần như gỗ */}
      <g transform="translate(520 900)">
        <path d="M-60 -60 Q40 -100 110 -40 Q150 20 120 90 Q60 120 0 100 Q-60 60 -60 -60Z" fill={r > 0.5 ? "#A88A6A" : "#D8A47A"} stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${30 + i * 24} -50 q30 20 10 70 q-20 20 -30 0`} fill="none" stroke={LINE} strokeWidth={6} />)}
        <path d="M-40 -20 Q-10 20 30 30" stroke="#6A4A30" strokeWidth={4} fill="none" opacity={r} />
        <path d="M0 0 Q40 40 80 50" stroke="#6A4A30" strokeWidth={3} fill="none" opacity={r} />
      </g>
      {/* bút rơi */}
      <g transform={`translate(${600 + r * 200} ${1100 + r * 380}) rotate(${-60 + r * 150})`}>
        <ButLong x={0} y={0} s={1.6} />
      </g>
    </g>
  );
};

/** haiChuNhan: hai chữ Nhẫn đặt cạnh nhau (sớ cũ và giấy khách để lại), giống từng nét */
const HaiChuNhan: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [30, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenGo />
      <Glow x={540} y={1000} r={800} k={0.35} />
      <g transform="rotate(-3 300 980)">
        <rect x={60} y={420} width={460} height={1200} fill="#E4D6B4" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 6 }).map((_, j) => <rect key={j} x={420} y={480 + j * 70} width={30} height={50} rx={4} fill={MUC} opacity={0.7} />)}
        <ChuHan x={290} y={1260} c="忍" s={320} />
      </g>
      <g transform="rotate(3 780 980)">
        <rect x={560} y={420} width={460} height={1200} fill={GIAY} stroke={LINE} strokeWidth={4} />
        <ChuHan x={790} y={1260} c="忍" s={320} />
      </g>
      {/* đường sáng nối hai chữ */}
      <path d="M380 1260 L700 1260" stroke="#FFD860" strokeWidth={6} strokeDasharray="12 12" opacity={k} />
      <circle cx={290} cy={1260} r={220} fill="none" stroke="#FFD860" strokeWidth={6} opacity={0.6 * k} />
      <circle cx={790} cy={1260} r={220} fill="none" stroke="#FFD860" strokeWidth={6} opacity={0.6 * k} />
    </g>
  );
};

/** chuRun: tay viết tên mình, nét chữ xiêu vẹo như học trò */
const ChuRun: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [5, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenGo c="#7A5A3A" />
      <rect x={140} y={300} width={800} height={1260} fill={GIAY} stroke={LINE} strokeWidth={4} transform="rotate(-2 540 930)" />
      {/* các dòng tập viết: chữ "Khôi" lặp lại run run */}
      {Array.from({ length: 5 }).map((_, i) => (
        <text key={i} x={220} y={520 + i * 220} fontSize={140} fill={MUC} opacity={i < Math.ceil(k * 5) ? 0.9 : 0} fontFamily="'Patrick Hand','Chalkboard SE',cursive" transform={`rotate(${(i % 2 ? 3 : -4)} 400 ${520 + i * 220}) skewX(${i % 2 ? 8 : -6})`}>
          Khôi
        </text>
      ))}
      <Nghien x={860} y={1700} s={1.4} />
      <g transform={`translate(${560 + Math.sin(f / 3) * 6} ${1500 + Math.cos(f / 4) * 4})`}>
        <path d="M0 0 Q80 120 220 420 L420 420 L420 300 Q300 120 120 -20Z" fill="#3A4A5A" stroke={LINE} strokeWidth={4} />
        <ellipse cx={40} cy={-10} rx={70} ry={50} fill="#D8A47A" stroke={LINE} strokeWidth={4} />
        <ButLong x={-60} y={-60} s={1.2} r={-30} />
      </g>
    </g>
  );
};

/** clipGhe: điện thoại phát lại clip đêm rằm, dừng hình ở ghế cuối trống, chén nước đầy rồi cạn */
const ClipGhe: React.FC = () => {
  const f = useCurrentFrame();
  const can = f > 70;
  return (
    <g>
      <rect width={W} height={H} fill="#0E0C14" />
      <rect x={140} y={200} width={800} height={1500} rx={70} fill="#0A0A0E" stroke="#3A3A44" strokeWidth={8} />
      <rect x={170} y={260} width={740} height={1380} rx={30} fill="#3A0E0A" />
      {/* khung clip: góc phòng, ghế gỗ trống, chén */}
      <rect x={170} y={260} width={740} height={1380} rx={30} fill="#5A1A12" opacity={0.6} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={170} y1={1100 + i * 90} x2={910} y2={1100 + i * 90} stroke="#3A0E0A" strokeWidth={4} />)}
      <g transform="translate(540 1300)">
        <rect x={-180} y={-60} width={360} height={40} rx={8} fill="#6A3A1E" stroke={LINE} strokeWidth={5} />
        <path d="M-160 -20 L-180 300 M160 -20 L180 300" stroke="#4A2812" strokeWidth={24} />
        <rect x={-170} y={-420} width={340} height={360} rx={12} fill="#6A3A1E" stroke={LINE} strokeWidth={5} opacity={0.9} />
      </g>
      <Chen x={540} y={1240} s={1.8} full={!can} />
      {/* thanh phát, thời gian */}
      <rect x={210} y={1560} width={660} height={10} rx={5} fill="#555" />
      <rect x={210} y={1560} width={can ? 640 : 30} height={10} rx={5} fill="#E62E2E" />
      <text x={210} y={1610} fontSize={30} fill="#ddd" fontFamily="sans-serif">{can ? "1:52:08 / 1:52:40" : "0:00:12 / 1:52:40"}</text>
      <text x={210} y={320} fontSize={32} fontWeight={800} fill="#fff" fontFamily="sans-serif">Đêm rằm · Điện Hoàng Mười</text>
      <rect width={W} height={H} fill="#000" opacity={f % 50 < 2 ? 0.25 : 0} />
    </g>
  );
};

const CLOSEUP_GT_LIST: Record<string, [string, React.FC]> = {
  soNhan: ["Tờ sớ trình đồng, cuối sớ một chữ Nhẫn (忍) đậm, tay bà cụ giữ mép", SoNhan],
  chuNhanKhach: ["Chữ Nhẫn khách để lại trên bàn, quạt giấy gập, xấp tiền, nghiên", ChuNhanKhach],
  clipMang: ["Điện thoại phát clip người áo vàng múa quạt, tim bay, bình luận khen chạy", ClipMang],
  bangGia: ["Bảng giá điện (xem căn, viết sớ, mở phủ 35 triệu) + điện thoại nhóm Zalo đệ tử 600 người", BangGiaCan],
  mucDong: ["Nghiên mực đông cứng, bút quệt khô không ra nét trên tờ sớ, nến", MucDong],
  soChay: ["Tờ sớ đỏ: tên người cầu tự chảy mực thành tên người viết", () => <SoChay />],
  soTien: ["Tờ sớ đỏ mực chảy, xấp tiền buộc chun trên khay (mở đầu)", () => <SoChay tien />],
  tayCung: ["Bàn tay áo vàng co quắp như gỗ, bút lông rơi lăn trên chiếu đỏ", TayCung],
  haiChuNhan: ["Hai chữ Nhẫn cạnh nhau (sớ cũ, giấy mới) giống từng nét, vòng sáng", HaiChuNhan],
  chuRun: ["Tay viết tên mình nét run, xiêu vẹo như học trò", ChuRun],
  clipGhe: ["Điện thoại phát lại clip: ghế cuối phòng trống, chén nước đầy rồi cạn", ClipGhe],
};
export const CLOSEUP_GT = Object.keys(CLOSEUP_GT_LIST);
export const CLOSEUP_GT_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_GT_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupGT: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_GT_LIST[item]?.[1];
  return C ? <C /> : null;
};
