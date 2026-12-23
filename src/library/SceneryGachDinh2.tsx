import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { BepCot, DinhLang } from "./SceneryGachDinh";

/* "Gạch đình" BẢN 2 (09/12/2026, kiểu Đếm ngược): Ngài (Thành hoàng làng) hiện hé dần + cận sắc phong.
 * Ngài CHƯA CÓ NGUỒN HÌNH TƯỢNG → chỉ vẽ BÓNG người áo thụng dài, tay áo rộng, trong quầng sáng vàng;
 * KHÔNG vẽ mặt, KHÔNG vẽ mũ, không vũ khí (luật 2B-2, S000 mục 6). Đầu chỉ là một vầng sáng mờ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/** Bóng Ngài: quầng sáng vàng + dáng áo thụng (không mặt, không mũ). s = tỉ lệ, a = độ rõ (0..1). */
export const BongNgai: React.FC<{ x: number; y: number; s?: number; a?: number; id: string }> = ({ x, y, s = 1, a = 0.5, id }) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 40], [0, 1], { extrapolateRight: "clamp" });
  const br = 1 + Math.sin(f / 22) * 0.03;
  return (
    <g opacity={fade}>
      <defs>
        <radialGradient id={`ng-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF6D0" stopOpacity={0.95} />
          <stop offset="45%" stopColor="#F8D27A" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#F0B850" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`ao-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7A5A2A" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#7A5A2A" stopOpacity={0.15} />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 420 * s} rx={460 * s * br} ry={680 * s * br} fill={`url(#ng-${id})`} style={{ mixBlendMode: "screen" }} />
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={a}>
        {/* vầng sáng thay cho đầu: không mặt, không mũ */}
        <ellipse cx={0} cy={-700} rx={62} ry={74} fill="#FFF4D2" opacity={0.9} />
        {/* áo thụng dài chấm đất, vai rộng */}
        <path d="M-80 -620 Q-190 -560 -210 -300 Q-230 -120 -250 0 L250 0 Q230 -120 210 -300 Q190 -560 80 -620 Q0 -600 -80 -620Z" fill={`url(#ao-${id})`} />
        {/* tay áo rộng chắp trước ngực */}
        <path d="M-200 -430 Q-260 -260 -120 -250 Q-40 -300 0 -330 Q40 -300 120 -250 Q260 -260 200 -430 Q100 -360 0 -380 Q-100 -360 -200 -430Z" fill="#8A6A34" opacity={0.6} />
        {/* đai lưng */}
        <path d="M-150 -300 Q0 -270 150 -300" stroke="#E8C870" strokeWidth={8} fill="none" opacity={0.7} />
        {/* viền sáng */}
        <path d="M-80 -620 Q-190 -560 -210 -300 Q-230 -120 -250 0" stroke="#FFE8A8" strokeWidth={5} fill="none" opacity={0.6} />
        <path d="M80 -620 Q190 -560 210 -300 Q230 -120 250 0" stroke="#FFE8A8" strokeWidth={5} fill="none" opacity={0.6} />
      </g>
      {/* bụi sáng */}
      {Array.from({ length: 22 }).map((_, i) => {
        const px = x + Math.sin(i * 7.3) * 360 * s;
        const py = y - ((i * 97 + f * 1.4) % (900 * s));
        return <circle key={i} cx={px} cy={py} r={4 + (i % 3) * 2} fill="#FFF0C0" opacity={0.35 + 0.3 * Math.sin(f / 9 + i)} />;
      })}
    </g>
  );
};

/** Bếp có cột đình, đêm, Ngài đứng cạnh cột, quay lưng, bàn tay hướng lên đầu cột (variant: — ). */
export const GdBepNgai: React.FC<{ variant?: string }> = () => (
  <g>
    <BepCot variant="night" />
    <rect width={W} height={H} fill="#0C0806" opacity={0.35} />
    <BongNgai x={380} y={1700} s={1.05} a={0.45} id="bep" />
  </g>
);

/** Đình đã dựng xong (2006), ngày tế: ban thờ lễ ngoài sân, nến, mâm lễ, khói hương dày; Ngài đứng trước ban thờ,
 * quay về phía người xem, mặt khuất trong sáng. variant: ro (Ngài rõ hơn) · khong (chỉ lễ, chưa hiện) · dusk */
export const GdDinhNgai: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const fl = 1 + Math.sin(f / 3) * 0.1;
  return (
    <g>
      <DinhLang variant={has("dusk") ? "xong dusk" : "xong"} />
      {/* ban thờ lễ ngoài sân */}
      <g>
        <rect x={330} y={1430} width={420} height={36} fill="#B8302A" stroke={LINE} strokeWidth={5} />
        <rect x={350} y={1466} width={380} height={170} fill="#9A2620" stroke={LINE} strokeWidth={5} />
        <rect x={380} y={1490} width={320} height={120} fill="none" stroke="#E0B050" strokeWidth={4} />
        {[380, 700].map((x) => (
          <g key={x}>
            <rect x={x - 10} y={1360} width={20} height={70} fill="#F0E0C0" stroke={LINE} strokeWidth={3} />
            <ellipse cx={x} cy={1352} rx={9 * fl} ry={18 * fl} fill="#FFC850" />
          </g>
        ))}
        <rect x={510} y={1380} width={60} height={50} rx={8} fill="#C8A040" stroke={LINE} strokeWidth={4} />
        {[525, 540, 555].map((x) => <line key={x} x1={x} y1={1380} x2={x + (x - 540) * 0.3} y2={1300} stroke="#8A3020" strokeWidth={3} />)}
        <ellipse cx={450} cy={1420} rx={50} ry={14} fill="#F0D870" stroke={LINE} strokeWidth={3} />
        <path d="M600 1424 Q620 1390 660 1402 Q672 1416 650 1426Z" fill="#E8B050" stroke={LINE} strokeWidth={3} />
      </g>
      {!has("khong") && <rect width={W} height={H} fill="#2A1A08" opacity={0.28} />}
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse key={i} cx={((i * 190 + f * 1.6) % 1400) - 160} cy={1000 + (i % 4) * 120 + Math.sin(f / 25 + i) * 30} rx={300} ry={90} fill="#E8DCC8" opacity={has("khong") ? 0.1 : 0.16} />
      ))}
      {!has("khong") && <BongNgai x={540} y={1440} s={has("ro") ? 1.1 : 0.9} a={has("ro") ? 0.62 : 0.42} id="dinh" />}
    </g>
  );
};

/** Cận: ống tre nứt đôi, cuộn sắc phong giấy vàng mở một nửa, hoa văn rồng mây, dấu ấn đỏ; bàn tay già. */
export const SacPhong: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [0, 60], [0.55, 1], { extrapolateRight: "clamp" });
  return (
    <g>
      <defs>
        <radialGradient id="sp-bg" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#6A4428" />
          <stop offset="100%" stopColor="#120A06" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sp-bg)" />
      {/* mặt chiếu cói */}
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={0} y1={600 + i * 50} x2={W} y2={620 + i * 50} stroke="#8A6A40" strokeWidth={3} opacity={0.25} />)}
      {/* ống tre nứt đôi bên trái, nút sáp */}
      <g transform="translate(150 820) rotate(-8)">
        <rect x={0} y={0} width={110} height={620} rx={40} fill="#B89A50" stroke={LINE} strokeWidth={6} />
        {[150, 330, 500].map((y) => <rect key={y} x={-6} y={y} width={122} height={18} rx={8} fill="#8A7034" stroke={LINE} strokeWidth={4} />)}
        <path d="M55 0 L60 620" stroke="#5A4420" strokeWidth={6} />
        <ellipse cx={55} cy={0} rx={55} ry={24} fill="#D8A848" stroke={LINE} strokeWidth={5} />
      </g>
      {/* cuộn sắc phong mở dần */}
      <g transform="translate(300 760)">
        <rect x={0} y={0} width={640 * open} height={760} fill="#F0CF68" stroke={LINE} strokeWidth={6} />
        <rect x={20} y={20} width={Math.max(0, 640 * open - 40)} height={720} fill="none" stroke="#C89A30" strokeWidth={5} />
        {/* rồng mây chìm */}
        <g opacity={0.35} stroke="#B88A2A" strokeWidth={6} fill="none">
          <path d="M80 200 Q180 120 260 200 T440 200 T600 220" />
          <path d="M90 520 Q160 470 230 520 T370 520" />
          <circle cx={170} cy={360} r={40} />
          <circle cx={430} cy={380} r={30} />
          <path d="M260 300 q30 -40 60 0 q30 40 60 0" />
        </g>
        {/* cột chữ (gợi chữ Hán, không phải chữ thật) */}
        {Array.from({ length: 6 }).map((_, c) => (
          <g key={c} opacity={open > 0.25 + c * 0.12 ? 0.75 : 0}>
            {Array.from({ length: 9 }).map((__, r) => (
              <g key={r} transform={`translate(${540 - c * 80} ${90 + r * 68})`} stroke="#2A1A0C" strokeWidth={5} strokeLinecap="round" fill="none">
                <path d={`M${4 + ((c * 7 + r * 3) % 5)} 6 L32 ${4 + ((r * 5) % 7)}`} />
                <path d={`M18 0 L${14 + ((c + r) % 4) * 2} 36`} />
                <path d={`M${2 + (r % 3) * 3} ${20 + (c % 3) * 3} L34 22`} />
                {(c + r) % 2 === 0 && <path d="M6 30 L14 38 M30 28 L22 38" />}
              </g>
            ))}
          </g>
        ))}
        {/* dấu ấn đỏ */}
        <rect x={Math.max(60, 640 * open - 200)} y={500} width={130} height={130} fill="#B8302A" opacity={0.75} stroke="#8A1A14" strokeWidth={4} />
        {/* lõi cuộn bên phải */}
        <rect x={640 * open - 10} y={-20} width={44} height={800} rx={20} fill="#A87A2A" stroke={LINE} strokeWidth={6} />
      </g>
      {/* bàn tay già đặt mép giấy */}
      <g transform="translate(560 1640)">
        <path d="M-160 220 Q-150 60 -40 20 L120 10 Q170 20 150 50 L40 70 Q60 110 20 140 L-60 220Z" fill="#C8A07E" stroke={LINE} strokeWidth={6} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${-10 + i * 40} 30 L${10 + i * 40} -40 Q${30 + i * 40} -60 ${44 + i * 40} -36 L${36 + i * 40} 30`} fill="#C8A07E" stroke={LINE} strokeWidth={5} />)}
      </g>
      <ellipse cx={620} cy={1140} rx={420} ry={520} fill="#FFE8A0" opacity={0.08 + 0.04 * Math.sin(f / 15)} />
    </g>
  );
};
