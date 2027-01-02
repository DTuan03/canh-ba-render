import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { CharacterLook, Expression, Pose } from "./Character";
import { Chisel, Hair, HauDongEmbroidery, Headwear, LINE, Mallet, Prop } from "./Character";

/* KIỂU NHÂN VẬT KINH DỊ (09/12/2026, người làm kênh: hình hai tập kinh dị "thấy kute", "do cách vẽ").
 * Bật bằng look.style = "kd". Giữ khung 200×400, tư thế, đạo cụ như kiểu 1 cũ; đổi: mặt dài cằm nhọn, đầu nhỏ (tỉ lệ người thật),
 * mắt hạnh nhân nhỏ, con ngươi nhỏ, hốc mắt thâm, nửa mặt chìm bóng, mũi, môi mỏng, không má hồng; thân và tay mảnh, bàn tay có ngón. */
const SKIN = "#E6C2A0";

const EyesKD: React.FC<{ expression: Expression; blink: number; closed: boolean }> = ({ expression, blink, closed }) => {
  if (closed) return <g stroke={LINE} strokeWidth={2.4} fill="none"><path d="M77 78 Q86 82 95 78" /><path d="M105 78 Q114 82 123 78" /></g>;
  const wide = expression === "surprised";
  const h = (wide ? 7 : expression === "angry" || expression === "determined" ? 3.6 : expression === "sad" || expression === "cry" ? 4 : 4.6) * blink;
  const r = wide ? 2 : 3.2;
  return (
    <g>
      {[86, 114].map((cx) => (
        <g key={cx}>
          <path d={`M${cx - 10} 78 Q${cx} ${78 - h * 1.5} ${cx + 10} 78 Q${cx} ${78 + h} ${cx - 10} 78Z`} fill="#E4DED2" stroke={LINE} strokeWidth={1.6} />
          {blink > 0.5 && <circle cx={cx + 1} cy={77.5} r={r} fill="#1A1210" />}
          <path d={`M${cx - 11} 78 Q${cx} ${76 - h * 1.7} ${cx + 11} 77`} stroke={LINE} strokeWidth={2.8} fill="none" strokeLinecap="round" />
          <path d={`M${cx - 8} ${84 + (wide ? 2 : 0)} Q${cx} 87 ${cx + 8} 84`} stroke={LINE} strokeWidth={1.2} opacity={0.5} fill="none" />
        </g>
      ))}
    </g>
  );
};

const BrowsKD: React.FC<{ expression: Expression }> = ({ expression }) => {
  const t = { angry: [6, -2], determined: [4, 0], sad: [-5, 3], cry: [-6, 3], surprised: [-3, -6], happy: [0, -2], neutral: [1, 0] }[expression] ?? [0, 0];
  const [tilt, up] = t;
  return (
    <g stroke={LINE} strokeWidth={3.2} strokeLinecap="round">
      <path d={`M75 ${66 + up - tilt} L95 ${66 + up + tilt}`} />
      <path d={`M105 ${66 + up + tilt} L125 ${66 + up - tilt}`} />
    </g>
  );
};

const MouthKD: React.FC<{ expression: Expression; open: number }> = ({ expression, open }) => {
  if (open > 0.05 || expression === "surprised" || expression === "cry")
    return <ellipse cx={100} cy={110} rx={expression === "surprised" ? 5 : 7} ry={2 + (expression === "surprised" ? 6 : expression === "cry" ? 4 : 0) + open * 5} fill="#2A0E10" stroke={LINE} strokeWidth={1.6} />;
  const d = expression === "happy" ? "M90 108 Q100 113 110 108" : expression === "sad" ? "M91 112 Q100 107 109 112" : expression === "angry" ? "M90 111 L110 109" : "M91 110 Q100 109 109 110";
  return <path d={d} stroke="#4A2228" strokeWidth={2.6} fill="none" strokeLinecap="round" />;
};

export const CharacterKD: React.FC<{
  look: CharacterLook;
  expression: Expression;
  pose: Pose;
  seed?: number;
  flip?: boolean;
  talk?: boolean;
  back?: boolean;
}> = ({ look, expression, pose, seed = 0, flip, talk, back }) => {
  const frame = useCurrentFrame() + seed * 17;

  const bob =
    pose === "cheer" ? -Math.abs(Math.sin(frame / 6)) * 10 : pose === "dance" ? Math.sin(frame / 12) * 6 : pose === "flail" ? Math.sin(frame / 4) * 9 : Math.sin(frame / 9) * 2.2;
  const cycle = frame % 105;
  const blink = cycle < 4 ? interpolate(cycle, [0, 2, 4], [1, 0.12, 1]) : 1;
  const mouthOpen = talk ? Math.max(0, Math.sin(frame / 2.6)) * (0.6 + 0.4 * Math.sin(frame / 7)) : 0;

  // Góc tay (độ). Tay phải: âm = giơ ra ngoài. Tay trái: dương = giơ ra ngoài.
  const sway = Math.sin(frame / 16) * 3;
  const carveHit = (frame % 18) / 18; // nhịp gõ vồ
  const carveAngle = carveHit < 0.7 ? interpolate(carveHit, [0, 0.7], [-40, -110]) : interpolate(carveHit, [0.7, 1], [-110, -40]);
  const right =
    {
      idle: 8 + sway,
      point: -62 + Math.sin(frame / 14) * 4,
      wave: -125 + Math.sin(frame / 4) * 18,
      hold: 28 + sway,
      carve: carveAngle,
      kneel: 24 + sway,
      bow: 30,
      cheer: -150 + Math.sin(frame / 6) * 10,
      comb: -158 + Math.sin(frame / 7) * 14,
      flail: -135 + Math.sin(frame / 3) * 38,
      hug: 52 + sway,
      scared: 142 + Math.sin(frame / 3) * 3,
      sit: 14 + sway,
      dance: -110 + Math.sin(frame / 12) * 45,
      spread: -92 + sway,
      ngoiOm: 28 + sway,
      bitTai: 150, vanVe: 150, doiDang: 150, chiRang: 150, omCo: 150, apTuong: 150, ngheMay: 150, quyNghe: 150, gaiGay: -12,
      cheo: -46,
    }[pose] ?? 8;
  const left =
    {
      idle: -6 + sway,
      point: -6 + sway,
      wave: -6 + sway,
      hold: -28 + sway,
      carve: -34,
      kneel: -24 - sway,
      bow: -30,
      cheer: 150 - Math.sin(frame / 6) * 10,
      comb: -22 + sway,
      flail: 135 - Math.sin(frame / 3 + 1.3) * 38,
      hug: -52 - sway,
      scared: -142 - Math.sin(frame / 3) * 3,
      sit: -14 - sway,
      dance: 70 + Math.sin(frame / 12 + 1.2) * 35,
      spread: 92 - sway,
      ngoiOm: -28 + sway,
      bitTai: -150, vanVe: -150, doiDang: -150, chiRang: -150, omCo: -150, apTuong: -150, ngheMay: -8, quyNghe: -20, gaiGay: 12,
      cheo: 46,
    }[pose] ?? -6;

  const kneel = pose === "kneel" || pose === "sit" || pose === "comb";
  const bow = pose === "bow";
  const child = !!look.child;
  const legH = kneel ? 46 : child ? 80 : 122;
  const bodyShift = kneel ? 76 : child ? 42 : 0;
  const ghost = !!look.ghost;
  const skin = ghost ? "#D6E2EA" : look.pale ? "#E2E6E2" : look.skin ?? SKIN;
  const floatY = ghost ? -26 + Math.sin(frame / 14) * 8 : 0;
  const headTilt = bow ? 14 : expression === "cry" ? 6 : 0;

  const rightProp =
    pose === "carve" ? <Mallet /> : pose !== "idle" && pose !== "kneel" && look.prop && look.prop !== "chisel" ? <Prop prop={look.prop} /> : null;
  const leftProp = pose === "carve" || (pose === "hold" && look.prop === "chisel") ? <Chisel /> : null;

  const upright = ["incense", "lamp", "fan", "scroll", "beads", "basket", "ganh", "trong", "can"].includes(look.prop ?? "") && pose !== "carve";
  const arm = (side: "l" | "r", angle: number, child: React.ReactNode) => {
    const x = side === "l" ? 50 : 130;
    const pivotX = side === "l" ? 62 : 138;
    return (
      <g transform={`rotate(${angle} ${pivotX} 146)`}>
        <rect x={x + 2} y={140} width={16} height={104} rx={7} fill={look.shirt} stroke={LINE} strokeWidth={3} />
        {look.trim && <rect x={x} y={222} width={20} height={8} fill={look.trim} stroke={LINE} strokeWidth={2} />}
        {look.hauDong && (
          <g>
            <path d={`M${x - 6} 214 L${x + 26} 214 L${x + 30} 238 L${x - 10} 238Z`} fill={look.shirt} stroke={LINE} strokeWidth={2.5} />
            <path d={`M${x - 8} 230 L${x + 28} 230`} stroke={look.thread ?? "#E9B949"} strokeWidth={5} />
            <path d={`M${x - 2} 222 q6 -5 12 0 q6 5 12 0`} stroke={look.thread ?? "#E9B949"} strokeWidth={2} fill="none" />
          </g>
        )}
        <path d={`M${x + 4} 240 L${x + 16} 240 L${x + 17} 258 L${x + 13} 266 L${x + 10} 258 L${x + 7} 266 L${x + 3} 258Z`} fill={skin} stroke={LINE} strokeWidth={2.2} strokeLinejoin="round" />
        {child && (
          // Đạo cụ cầm dựng đứng (hương, đèn, quạt…) xoay ngược lại để luôn thẳng; vồ, đục, kiếm, đàn xoay theo tay
          <g transform={`translate(${x + 10} 250) rotate(${upright ? -angle : 0})`}>{child}</g>
        )}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 200 400" width="100%" height="100%" style={{ overflow: "visible" }}>
      {ghost && (
        <defs>
          <linearGradient id={`ghostFade${seed}`} gradientUnits="userSpaceOnUse" x1="0" y1="230" x2="0" y2="360">
            <stop offset="0%" stopColor="#fff" stopOpacity={1} />
            <stop offset="100%" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
          <mask id={`ghostMask${seed}`}>
            <rect x={-100} y={-100} width={400} height={600} fill={`url(#ghostFade${seed})`} />
          </mask>
        </defs>
      )}
      <g
        transform={`${flip ? "translate(200 0) scale(-1 1) " : ""}${look.build ? `translate(100 0) scale(${look.build === "thin" ? 0.84 : 1.17} 1) translate(-100 0)` : ""}`.trim() || undefined}
        opacity={ghost ? 0.62 : 1}
        mask={ghost ? `url(#ghostMask${seed})` : undefined}
      >
        {!ghost && <ellipse cx={100} cy={384} rx={kneel ? 62 : 46} ry={8} fill="rgba(0,0,0,0.18)" />}
        <g transform={`translate(0 ${bob + bodyShift + floatY})${look.hunch && !kneel ? " rotate(6 100 380)" : ""}`}>
          {/* Chân */}
          {kneel ? (
            <g>
              {/* đế giày lộ ra phía sau khi quỳ */}
              <ellipse cx={46} cy={300} rx={18} ry={9} fill="#5B3A29" stroke={LINE} strokeWidth={2.5} />
              <ellipse cx={154} cy={300} rx={18} ry={9} fill="#5B3A29" stroke={LINE} strokeWidth={2.5} />
              <path d="M54 246 Q100 238 146 246 L158 296 Q100 314 42 296Z" fill={look.pants} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
              <path d="M100 252 L100 300" stroke={LINE} strokeWidth={2.5} />
            </g>
          ) : look.robe ? (
            <g>
              <rect x={70} y={242 + legH - 10} width={28} height={12} rx={6} fill="#5B3A29" stroke={LINE} strokeWidth={2.5} />
              <rect x={102} y={242 + legH - 10} width={28} height={12} rx={6} fill="#5B3A29" stroke={LINE} strokeWidth={2.5} />
            </g>
          ) : (
            <g>
              <rect x={72} y={248} width={24} height={legH} rx={4} fill={look.pants} stroke={LINE} strokeWidth={3} />
              <rect x={104} y={248} width={24} height={legH} rx={4} fill={look.pants} stroke={LINE} strokeWidth={3} />
              <rect x={66} y={242 + legH} width={32} height={12} rx={6} fill="#5B3A29" stroke={LINE} strokeWidth={2.5} />
              <rect x={102} y={242 + legH} width={32} height={12} rx={6} fill="#5B3A29" stroke={LINE} strokeWidth={2.5} />
            </g>
          )}

          {look.hair === "long" && <Hair look={look} />}
          {arm("l", left, leftProp)}

          {/* Váy / áo dài phủ chân */}
          {look.robe && (
            <g>
              <path
                d={kneel ? "M52 240 L148 240 L162 300 Q100 314 38 300Z" : `M54 240 L146 240 L${160 + (child ? -6 : 0)} ${240 + legH} Q100 ${248 + legH} ${40 + (child ? 6 : 0)} ${240 + legH}Z`}
                fill={look.robe}
                stroke={LINE}
                strokeWidth={3}
                strokeLinejoin="round"
              />
              {look.trim && !kneel && (
                <path d={`M${44 + (child ? 6 : 0)} ${228 + legH} L${156 + (child ? -6 : 0)} ${228 + legH} L${160 + (child ? -6 : 0)} ${240 + legH} Q100 ${248 + legH} ${40 + (child ? 6 : 0)} ${240 + legH}Z`} fill={look.trim} stroke={LINE} strokeWidth={2} />
              )}
            </g>
          )}
          {/* Thân áo */}
          <path d="M64 134 Q100 124 136 134 L142 262 L58 262Z" fill={look.shirt} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
          <path d="M64 134 Q66 150 60 170 M136 134 Q134 160 140 200 M84 170 Q92 200 86 240" stroke="#000" strokeWidth={2} opacity={0.18} fill="none" />
          {/* bóng đổ nhẹ bên phải thân áo cho có khối */}
          <path d="M116 130 Q130 132 136 134 L142 262 L118 262Z" fill="#000" opacity={0.22} />
          {look.apron && <path d="M70 168 L130 168 L136 258 L64 258Z" fill={look.apron} stroke={LINE} strokeWidth={2.5} />}
          {look.trim && !look.robe && <path d="M52 250 L148 250 L148 262 L52 262Z" fill={look.trim} stroke={LINE} strokeWidth={2} />}
          {look.sash && (
            <g>
              <path d="M58 142 Q100 176 142 142" stroke={look.sash} strokeWidth={10} fill="none" strokeLinecap="round" />
              <path
                d={`M58 146 Q${34 + Math.sin(frame / 10) * 8} 210 ${40 + Math.sin(frame / 12) * 14} 290`}
                stroke={look.sash}
                strokeWidth={8}
                fill="none"
                strokeLinecap="round"
              />
              <path
                d={`M142 146 Q${166 - Math.sin(frame / 11) * 8} 210 ${160 - Math.sin(frame / 13) * 14} 290`}
                stroke={look.sash}
                strokeWidth={8}
                fill="none"
                strokeLinecap="round"
              />
            </g>
          )}
          <path d="M86 131 L100 152 L114 131" fill="none" stroke={LINE} strokeWidth={2.5} />
          {look.belt && (
            <g>
              <rect x={54} y={212} width={92} height={12} fill={look.belt} stroke={LINE} strokeWidth={2.5} />
              <path d="M112 224 L106 256 L118 252 L122 224Z" fill={look.belt} stroke={LINE} strokeWidth={2} />
            </g>
          )}
          {look.hauDong && <HauDongEmbroidery look={look} legH={legH} kneel={kneel} child={child} frame={frame} />}

          {/* Đầu kiểu kinh dị: mặt dài, cằm nhọn, hốc mắt sâu, không má hồng, nửa mặt chìm bóng */}
          <g transform={`translate(0 ${headTilt})`}>
            <path d="M90 108 L110 108 L112 138 L88 138Z" fill={skin} stroke={LINE} strokeWidth={2.5} />
            <path d="M90 118 L110 118 L111 130 L89 130Z" fill="#000" opacity={0.2} />
            {back ? (
              <g>
                <path d="M64 74 Q62 24 100 22 Q138 24 136 74 Q136 108 118 124 L82 124 Q64 108 64 74Z" fill={look.hairColor} stroke={LINE} strokeWidth={3} />
                {look.hair === "long" && (
                  <path d={`M64 80 Q56 200 ${66 + Math.sin(frame / 20) * 3} 330 L${134 + Math.sin(frame / 22) * 3} 330 Q144 200 136 80Z`} fill={look.hairColor} stroke={LINE} strokeWidth={3} />
                )}
                {(look.hair === "bun" || look.hair === "greyBun") && <ellipse cx={100} cy={22} rx={14} ry={12} fill={look.hairColor} stroke={LINE} strokeWidth={3} />}
                <g transform="translate(100 74) scale(0.74 0.86) translate(-100 -84)"><Headwear kind={look.headwear} color={look.hatColor} /></g>
              </g>
            ) : (
              <g>
                {look.hair === "long" && (
                  <path d={`M66 70 Q60 180 ${70 + Math.sin(frame / 20) * 2} 300 L${130 + Math.sin(frame / 22) * 2} 300 Q140 180 134 70Z`} fill={look.hairColor} stroke={LINE} strokeWidth={3} />
                )}
                {/* khuôn mặt */}
                <path d="M66 72 Q66 26 100 24 Q134 26 134 72 Q134 104 117 121 Q100 134 83 121 Q66 104 66 72Z" fill={skin} stroke={LINE} strokeWidth={3} />
                {/* nửa mặt phải chìm bóng, gò má, thái dương hõm */}
                <path d="M104 24 Q134 26 134 72 Q134 104 117 121 Q106 130 100 131 Q114 100 112 70 Q112 40 104 24Z" fill="#1A1018" opacity={0.22} />
                <path d="M70 92 Q76 104 84 108 M130 92 Q124 104 116 108" stroke={LINE} strokeWidth={1.6} opacity={0.45} fill="none" />
                {look.gaunt && <path d="M72 96 Q76 112 86 118 M128 96 Q124 112 114 118" stroke={LINE} strokeWidth={2} opacity={0.6} fill="none" />}
                {look.wrinkles && (
                  <g stroke={LINE} strokeWidth={1.6} fill="none" opacity={0.5}>
                    <path d="M80 44 Q100 40 120 44 M84 51 Q100 48 116 51 M86 100 Q84 108 88 114 M114 100 Q116 108 112 114" />
                  </g>
                )}
                {/* hốc mắt thâm */}
                <ellipse cx={86} cy={76} rx={13} ry={9} fill="#2A1420" opacity={0.28} />
                <ellipse cx={114} cy={76} rx={13} ry={9} fill="#2A1420" opacity={0.34} />
                <EyesKD expression={expression} blink={blink} closed={bow} />
                <BrowsKD expression={expression} />
                {/* mũi */}
                <path d="M101 80 L97 97 Q100 100 105 98" stroke={LINE} strokeWidth={2.2} fill="none" strokeLinecap="round" />
                <MouthKD expression={expression} open={mouthOpen} />
                {look.stubble && (
                  <g fill={look.stubble} opacity={0.6}>
                    {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={80 + (i % 13) * 3.3} cy={110 + Math.floor(i / 13) * 6 + Math.sin(i) * 2} r={1.2} />)}
                  </g>
                )}
                {look.beard && <path d="M84 112 Q100 150 116 112 Q108 120 100 119 Q92 120 84 112Z" fill={look.beard} stroke={LINE} strokeWidth={2.5} />}
                {expression === "cry" && (
                  <g>{[0, 1].map((k) => { const t = ((frame + k * 20) % 40) / 40; return <path key={k} d={`M${k ? 116 : 84} ${84 + t * 30} q-3 6 0 8 q3 -2 0 -8Z`} fill="#A8C8DA" opacity={1 - t} />; })}</g>
                )}
                {/* tóc phía trước */}
                {look.hair === "long" ? (
                  <path d="M64 74 Q62 22 100 22 Q138 22 136 74 Q126 40 108 38 L104 60 L98 40 Q76 40 64 74Z" fill={look.hairColor} stroke={LINE} strokeWidth={3} />
                ) : (
                  <g transform="translate(100 76) scale(0.72 0.86) translate(-100 -84)"><Hair look={look} /></g>
                )}
                <g transform="translate(100 74) scale(0.74 0.86) translate(-100 -84)"><Headwear kind={look.headwear} color={look.hatColor} /></g>
                {look.headwear === "phuDien" && <g transform="translate(100 74) scale(0.74 0.86) translate(-100 -84)"><Headwear kind="phuDien" color={look.hatColor} /></g>}
              </g>
            )}
          </g>

          {arm("r", right, rightProp)}
        </g>
      </g>
    </svg>
  );
};
