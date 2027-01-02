import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "./Character";
import { FONT } from "./Overlays";
import { DauLuong, Khoi, MatTrang, Nen, Quang, QuanTuanTranh, Song, ThanLuong, VanTay, rnd, useHas } from "./SceneryQuanTranh";
import { LAM, LAM_D, LAM_L, LongDaoNho, VANG, VANG_D, VANG_L } from "./TrangPhucQuanTranh";

/* Bối cảnh tập "Một canh hầu, hai người cùng xưng là Quan" (mọi khóa quanTranh*, đăng ký ở registry.tsx). */
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const GO = "#4A2A1C", GO_D = "#2C1710", GO_L = "#7A4A2C";

/** Người vẽ thẳng trong nền (ảnh bìa, người ở xa) */
const Nguoi: React.FC<{ look: CharacterLook; x: number; y: number; size: number; expression?: Expression; pose?: Pose; flip?: boolean; seed?: number; back?: boolean }> = ({ look, x, y, size, expression = "neutral", pose = "idle", flip, seed = 40, back }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} viewBox="0 0 200 400" style={{ overflow: "visible" }}>
    <Character look={look} expression={expression} pose={pose} flip={flip} seed={seed} back={back} />
  </svg>
);
const QUYEN: CharacterLook = { hair: "short", hairColor: "#120E14", skin: "#F6DCC6", shirt: LAM, robe: LAM, pants: "#16306A", quanTranh: "aoRong" };
const THIN: CharacterLook = { hair: "messy", hairColor: "#17131A", skin: "#B98458", shirt: "#6E9DB4", pants: "#4A4A44", quanTranh: "aoMua", wet: true, nhap: "quan", headwear: "khanTang" };

/** Vách ván + cột gỗ của ngôi nhà ba gian (dùng chung các góc trong nhà) */
const Vach: React.FC<{ y?: number; lanh?: boolean; ngay?: boolean; id: string }> = ({ y = 1240, lanh, ngay, id }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={ngay ? "#8A6A4A" : lanh ? "#141A20" : "#24130E"} /><stop offset="60%" stopColor={ngay ? "#A8845C" : lanh ? "#1E2A30" : "#4E2A1A"} /><stop offset="100%" stopColor={ngay ? "#8A6846" : lanh ? "#16242A" : "#3A1E14"} />
    </linearGradient></defs>
    <rect width={W} height={y} fill={`url(#${id})`} />
    {Array.from({ length: 13 }).map((_, i) => <g key={i}><line x1={i * 90} y1={0} x2={i * 90} y2={y} stroke="#000" strokeWidth={4} opacity={0.35} /><path d={`M${i * 90 + 30} ${120 + rnd(i) * 500} q10 90 0 190 M${i * 90 + 62} ${300 + rnd(i, 2) * 500} q-8 60 2 140`} stroke="#000" strokeWidth={2.5} fill="none" opacity={0.22} /></g>)}
  </g>
);
const Cot: React.FC<{ x: number; w?: number; y2?: number; chu?: string; ngay?: boolean; lanh?: boolean }> = ({ x, w = 84, y2 = 1300, chu, ngay, lanh }) => (
  <g>
    <rect x={x - w / 2} y={0} width={w} height={y2} fill={ngay ? "#7A4E30" : lanh ? "#1E1A1C" : GO_D} stroke={LINE} strokeWidth={5} />
    <rect x={x - w / 2 + 10} y={0} width={12} height={y2} fill={ngay ? "#B08050" : lanh ? "#4A7078" : "#8A4E2A"} opacity={0.55} />
    <path d={`M${x - w / 2 - 16} ${y2} L${x + w / 2 + 16} ${y2} L${x + w / 2 + 6} ${y2 - 44} L${x - w / 2 - 6} ${y2 - 44}Z`} fill="#6A625A" stroke={LINE} strokeWidth={5} />
    {chu && (
      <g>
        <rect x={x - 30} y={430} width={60} height={chu.split(" ").length * 92 + 40} rx={6} fill="#7A1A14" stroke={VANG} strokeWidth={5} />
        {chu.split(" ").map((c, i) => <text key={i} x={x} y={500 + i * 92} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={c.length > 4 ? 19 : 24} fill={VANG}>{c}</text>)}
      </g>
    )}
  </g>
);
const DenLong: React.FC<{ x: number; y: number; c?: string; s?: number }> = ({ x, y, c = "#C8281E", s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 26 + x) * 3}) scale(${s})`}>
      <path d="M0 -260 L0 -60" stroke="#1A1010" strokeWidth={5} />
      <Quang x={0} y={0} r={190} c={c === LAM_L ? "#6CB0FF" : "#FF9A50"} k={0.45} />
      <ellipse rx={62} ry={54} fill={c} stroke={LINE} strokeWidth={4} />{[-34, -12, 12, 34].map((k) => <path key={k} d={`M${k} -50 Q${k * 1.7} 0 ${k} 50`} stroke="#000" strokeWidth={2} fill="none" opacity={0.35} />)}
      <ellipse rx={28} ry={30} fill="#FFE8B0" opacity={0.5} /><rect x={-26} y={-64} width={52} height={13} fill={VANG} stroke={LINE} strokeWidth={3} /><rect x={-26} y={50} width={52} height={13} fill={VANG} stroke={LINE} strokeWidth={3} />
      {[-12, 0, 12].map((k) => <path key={k} d={`M${k} 63 l0 42`} stroke={VANG} strokeWidth={4} />)}
    </g>
  );
};
/** Nền chiếu hoa phối cảnh */
const NenChieu: React.FC<{ y: number; lanh?: boolean; ngay?: boolean }> = ({ y, lanh, ngay }) => (
  <g>
    <rect y={y} width={W} height={H - y} fill={ngay ? "#A87A54" : lanh ? "#16202A" : "#3E2218"} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={540 + (i - 5.5) * 150} y1={y} x2={540 + (i - 5.5) * 330} y2={H} stroke="#000" strokeWidth={4} opacity={0.25} />)}
    <path d={`M150 ${y + 50} L930 ${y + 50} L1130 ${H} L-50 ${H}Z`} fill={ngay ? "#D8BC84" : lanh ? "#34505A" : "#A8783E"} stroke={ngay ? "#A83A2A" : lanh ? "#2E3A58" : "#7A2018"} strokeWidth={16} />
    <path d={`M190 ${y + 80} L890 ${y + 80} L1060 ${H} L20 ${H}Z`} fill="none" stroke={lanh ? "#5E8A90" : "#C83A2A"} strokeWidth={5} opacity={0.7} />
    {Array.from({ length: 16 }).map((_, i) => { const yy = y + 70 + Math.pow(i / 16, 1.5) * (H - y); return <line key={i} x1={150 - (i / 16) * 180} x2={930 + (i / 16) * 180} y1={yy} y2={yy} stroke="#000" strokeWidth={2} opacity={0.16} />; })}
  </g>
);
const VungNuoc: React.FC<{ y: number }> = ({ y }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[[300, 150, 300, 40], [820, 330, 280, 46], [480, 470, 420, 60], [140, 560, 240, 40]].map(([x, dy, rx, ry], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y + dy} rx={rx} ry={ry} fill="#0A2530" opacity={0.72} /><ellipse cx={x - rx * 0.2} cy={y + dy - ry * 0.25} rx={rx * 0.55} ry={ry * 0.3} fill="#7CD0D8" opacity={0.28} />
          {[0, 1].map((k) => { const t = ((f + i * 19 + k * 30) % 60) / 60; return <ellipse key={k} cx={x + rx * 0.2} cy={y + dy} rx={rx * 0.7 * t} ry={ry * 0.7 * t} fill="none" stroke="#A8ECE8" strokeWidth={3} opacity={0.6 * (1 - t)} />; })}
        </g>
      ))}
    </g>
  );
};
/** Di ảnh bố, dải băng đen, bát hương nhỏ */
const DiAnh: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-190} width={140} height={178} fill="#1A1210" stroke={VANG} strokeWidth={8} /><rect x={-56} y={-176} width={112} height={150} fill="#B8B4A8" />
    <path d="M-50 -26 Q-44 -74 0 -78 Q44 -74 50 -26Z" fill="#5A564E" /><ellipse cx={0} cy={-112} rx={30} ry={36} fill="#D8C8B0" stroke={LINE} strokeWidth={2.5} /><path d="M-31 -118 Q-30 -152 0 -152 Q30 -152 31 -118 Q16 -136 0 -134 Q-16 -136 -31 -118Z" fill="#E8E4DC" stroke={LINE} strokeWidth={2} />
    <path d="M-16 -112 h10 M6 -112 h10 M-8 -92 q8 5 16 0" stroke={LINE} strokeWidth={3} fill="none" /><path d="M-10 -84 Q0 -60 10 -84Z" fill="#E8E4DC" stroke={LINE} strokeWidth={1.6} />
    <path d="M-74 -150 L-20 -194 M74 -150 L20 -194" stroke="#0A0808" strokeWidth={16} />
  </g>
);

/* ---------- GIAN GIỮA DỰNG ĐIỆN HẦU ----------
 * Ban thờ ba tầng, trên cùng là khám có NGAI TRỐNG; sập trước ban (người ngồi: sit y≈1430 size 620); đứng giữa chiếu y≈1700–1860. */
export const QuanTranhDien: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("goc")) return <GocNha variant={variant} />;
  const lanh = has("lanh"), mat = has("mat") || has("bia");
  // nến tắt: tatMot = ngọn gần nhất vụt tắt · tatDan = tắt lần lượt · nenTat = đã tắt hết
  const khungTat = (i: number) => (has("nenTat") ? -200 : has("tatDan") ? 8 + i * 9 : i === 0 && has("motTat") ? -200 : i === 0 && has("tatMot") ? 22 : undefined);
  const den = (x: number, y: number, h = 80, i = 9) => <Nen key={`${x}${y}`} x={x} y={y} h={h} lanh={lanh} tat={khungTat(i)} />;
  const quanhSap = has("nenTat") || has("tatDan") || has("tatMot") || has("motTat");
  return (
    <g>
      <Vach id={lanh ? "qtV1" : "qtV2"} lanh={lanh} />
      {/* xà, rui */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-60 + i * 200} 0 L${160 + i * 126} 170`} stroke={lanh ? "#0E1418" : "#180C08"} strokeWidth={26} />)}
      <rect y={150} width={W} height={56} fill={lanh ? "#1C2024" : GO} stroke={LINE} strokeWidth={5} />
      {/* màn lam hai bên khám */}
      {[0, 1].map((k) => (
        <g key={k} transform={k ? "translate(1080 0) scale(-1 1)" : undefined}>
          <path d={`M96 205 L420 205 Q${390 + Math.sin(f / 30) * 6} 420 250 520 Q170 600 ${150 + Math.sin(f / 26) * 6} 1180 L96 1180Z`} fill={lanh ? "#14304E" : "#1E4A92"} stroke={LINE} strokeWidth={5} />
          {[140, 190, 250, 320].map((x, i) => <path key={i} d={`M${x} 205 Q${x - 10} 420 ${x * 0.6 + 60} 620`} stroke="#0A1A38" strokeWidth={6} fill="none" opacity={0.5} />)}
          <path d={`M420 205 Q${390 + Math.sin(f / 30) * 6} 420 250 520 Q170 600 ${150 + Math.sin(f / 26) * 6} 1180`} stroke={VANG} strokeWidth={10} fill="none" /><circle cx={196} cy={572} r={17} fill={VANG} stroke={LINE} strokeWidth={4} />
        </g>
      ))}
      {/* hoành phi */}
      {!has("bia") && <g><rect x={290} y={222} width={500} height={120} rx={8} fill="#8A1C14" stroke={VANG} strokeWidth={10} /><rect x={308} y={238} width={464} height={88} fill="none" stroke={VANG_D} strokeWidth={4} />
      <text x={540} y={302} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} letterSpacing={4} fill={VANG}>TRANH GIANG</text></g>}
      {/* khám: ngai trống */}
      <path d="M330 420 Q360 372 430 382 Q540 340 650 382 Q720 372 750 420 L750 800 L330 800Z" fill="#9A6A1E" stroke={LINE} strokeWidth={6} />
      <path d="M330 420 Q360 372 430 382 Q540 340 650 382 Q720 372 750 420" stroke={VANG_L} strokeWidth={9} fill="none" />
      <rect x={374} y={430} width={332} height={370} fill={lanh ? "#0A1A22" : "#4A0E10"} stroke={VANG} strokeWidth={6} />
      <Quang x={540} y={610} r={230} c={lanh ? "#3A8CA0" : "#FF8A40"} k={0.5} />
      <g stroke={LINE} strokeWidth={4}>
        {/* ngai sơn son, tay rồng, không ai ngồi */}
        <path d="M446 760 L446 560 Q440 500 490 492 Q540 468 590 492 Q640 500 634 560 L634 760Z" fill="#B0281E" /><path d="M470 650 L470 560 Q480 524 540 516 Q600 524 610 560 L610 650Z" fill="#7A1812" stroke={VANG} />
        <circle cx={540} cy={580} r={34} fill={VANG} /><circle cx={540} cy={580} r={17} fill="#B0281E" />
        <path d="M440 640 q-34 -6 -38 26 q16 -8 22 6 l0 90 h22Z M640 640 q34 -6 38 26 q-16 -8 -22 6 l0 90 h-22Z" fill={VANG} />
        <path d="M436 690 L644 690 L654 724 L426 724Z" fill={LAM} /><path d="M430 722 h220" stroke={VANG} strokeWidth={8} /><rect x={440} y={728} width={200} height={50} fill="#B0281E" />
      </g>
      {/* tầng hai: bát hương, lộc bình, oản */}
      <rect x={230} y={800} width={620} height={34} fill="#B0281E" stroke={LINE} strokeWidth={5} /><rect x={230} y={830} width={620} height={110} fill={lanh ? "#3A1A20" : "#7A1A14"} stroke={LINE} strokeWidth={5} />
      <path d="M236 806 h608" stroke={VANG} strokeWidth={6} />
      {[300, 780].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 24} 800 Q${x - 40} 740 ${x - 12} 706 L${x - 16} 690 L${x + 16} 690 L${x + 12} 706 Q${x + 40} 740 ${x + 24} 800Z`} fill="#E8EEF4" stroke={LINE} strokeWidth={4} /><path d={`M${x - 24} 752 q12 -14 24 0 t24 0`} stroke={LAM} strokeWidth={5} fill="none" />
          {Array.from({ length: 8 }).map((_, k) => { const a = -Math.PI / 2 + (k - 3.5) * 0.36, L = 78 + (k % 3) * 24; return <g key={k}><path d={`M${x} 692 L${x + Math.cos(a) * L} ${692 + Math.sin(a) * L}`} stroke="#3A5A2A" strokeWidth={4} /><circle cx={x + Math.cos(a) * L} cy={692 + Math.sin(a) * L} r={17} fill={["#F0A8B8", "#F8E8A0", "#F4F1EA"][(k + i) % 3]} stroke={LINE} strokeWidth={2.5} /><circle cx={x + Math.cos(a) * L} cy={692 + Math.sin(a) * L} r={6} fill="#D8882A" /></g>; })}
        </g>
      ))}
      <path d="M486 800 L476 740 Q540 722 604 740 L594 800Z" fill="#E8EEF4" stroke={LINE} strokeWidth={5} /><path d="M484 770 q14 -14 28 0 t28 0 t28 0 t28 0" stroke={LAM} strokeWidth={5} fill="none" />
      {[-22, -10, 2, 14, 24].map((k) => <g key={k}><line x1={540 + k * 0.6} y1={744} x2={540 + k * 1.3} y2={664} stroke="#A83A20" strokeWidth={4} /><circle cx={540 + k * 1.3} cy={664} r={4.5} fill={lanh ? "#5CE0D0" : "#FFB040"} /></g>)}
      <Khoi x={540} y={660} h={470} c={lanh ? "#9AD8D8" : "#F0E4D8"} o={0.3} />
      {[388, 692].map((x, i) => den(x, 800, 90, 8 + i))}
      {/* tầng ba: khăn phủ, oản đỏ, quả, nến */}
      <rect x={160} y={940} width={760} height={36} fill="#B0281E" stroke={LINE} strokeWidth={5} /><path d="M166 946 h748" stroke={VANG} strokeWidth={6} />
      <rect x={160} y={974} width={760} height={226} fill={lanh ? "#122C50" : "#1B4690"} stroke={LINE} strokeWidth={5} />
      <g opacity={0.95}><g transform="translate(330 1092)"><g transform="scale(1.5)"><RT /></g></g><g transform="translate(750 1092) scale(-1 1)"><g transform="scale(1.5)"><RT /></g></g><circle cx={540} cy={1086} r={44} fill={VANG} stroke={VANG_D} strokeWidth={5} /><circle cx={540} cy={1086} r={22} fill="#C0392B" /></g>
      {Array.from({ length: 31 }).map((_, i) => <path key={i} d={`M${166 + i * 25} 1184 l0 ${26 + (i % 2) * 8}`} stroke={VANG} strokeWidth={6} />)}
      {[220, 860].map((x) => <g key={x}>{[0, 1, 2, 3].map((r) => Array.from({ length: 4 - r }).map((_, k) => <path key={`${r}${k}`} d={`M${x - (3 - r) * 17 + k * 34 - 15} ${940 - r * 30} l4 -28 l22 0 l4 28Z`} fill={r % 2 ? "#E8B030" : "#D0302A"} stroke={LINE} strokeWidth={2.5} />))}</g>)}
      {[[480, "#E8A030"], [512, "#D8C040"], [548, "#E06030"], [582, "#E8A030"]].map(([x, c], i) => <circle key={i} cx={x as number} cy={918 - (i % 2) * 20} r={26} fill={c as string} stroke={LINE} strokeWidth={3} />)}
      {[330, 420, 660, 750].map((x, i) => den(x, 940, 70, 4 + i))}
      {/* long đao gỗ dựng trên giá */}
      {!has("khongDao") && <g transform="translate(126 1010) scale(2.2)"><LongDaoNho /></g>}
      <path d="M76 1236 L176 1236 L166 1204 L86 1204Z" fill={GO_L} stroke={LINE} strokeWidth={5} />
      {/* di ảnh bố bên phải */}
      <rect x={890} y={1096} width={180} height={150} fill={GO_L} stroke={LINE} strokeWidth={5} /><DiAnh x={980} y={1108} s={0.94} />
      <Cot x={26} chu="SÓNG YÊN" lanh={lanh} /><Cot x={1054} chu="NƯỚC LẶNG" lanh={lanh} />
      <DenLong x={206} y={330} c={lanh ? "#2A5A7A" : "#C8281E"} /><DenLong x={874} y={330} c={lanh ? "#2A5A7A" : "#C8281E"} />
      <NenChieu y={1236} lanh={lanh} />
      {/* sập son */}
      <path d="M250 1300 L830 1300 L880 1400 L200 1400Z" fill="#C03026" stroke={LINE} strokeWidth={6} /><path d="M276 1312 L804 1312 L842 1388 L238 1388Z" fill={LAM_D} stroke={VANG} strokeWidth={6} />
      <path d="M200 1400 L880 1400 L880 1462 L200 1462Z" fill="#7A1A14" stroke={LINE} strokeWidth={6} /><path d="M212 1418 h656 M230 1446 q20 -18 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke={VANG} strokeWidth={5} fill="none" />
      {/* bốn cây nến lớn quanh sập */}
      {quanhSap && [[930, 1560], [150, 1560], [900, 1420], [180, 1420]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={44} ry={13} fill="#B8862E" stroke={LINE} strokeWidth={5} />{den(x, y, 150, i)}</g>)}
      {has("dong") && [70, 168, 912, 1010].map((x, i) => <Khach key={x} x={x} y={1400 + (i % 2) * 24} i={i} />)}
      {has("live") && (
        <g>
          {[120, 960].map((x, i) => <g key={x}><Quang x={x} y={760} r={300} c="#FFFFFF" k={0.5} /><path d={`M${x} 840 L${x} 1560 M${x} 1500 l-70 120 M${x} 1500 l70 120`} stroke="#1A1A22" strokeWidth={14} /><circle cx={x} cy={760} r={88} fill="none" stroke="#FFFDF0" strokeWidth={26} /><rect x={x - 26} y={712} width={52} height={96} rx={8} fill="#15151C" stroke={LINE} strokeWidth={4} /><rect x={x - 20} y={720} width={40} height={78} fill={i ? "#4A80D8" : "#3A70C8"} /></g>)}
        </g>
      )}
      {lanh && <rect width={W} height={H} fill="#0A3A48" opacity={0.26} style={{ mixBlendMode: "color" }} />}
      {has("uot") && <VungNuoc y={1330} />}
      {!lanh && <Quang x={540} y={900} r={760} c="#FF9A40" k={0.26} />}
      {lanh && <Quang x={540} y={760} r={700} c="#48C8C0" k={0.22} />}
      {mat && (
        <g>
          {/* hai phe sáng: trái vàng rực, phải lam lạnh */}
          <defs><linearGradient id="qtPhe" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#E88A20" stopOpacity={0.3} /><stop offset="45%" stopColor="#200808" stopOpacity={0.2} /><stop offset="58%" stopColor="#0A2A50" stopOpacity={0.45} /><stop offset="100%" stopColor="#1E90E0" stopOpacity={0.5} /></linearGradient></defs>
          <rect width={W} height={H} fill="url(#qtPhe)" /><Quang x={860} y={900} r={620} c="#6CC8FF" k={0.6} /><Quang x={220} y={900} r={520} c="#FFC050" k={0.5} />
          <path d="M1080 240 L700 1900 L1080 1900Z" fill="#8CD4FF" opacity={0.14} />
        </g>
      )}
      {has("bia") && (
        <g>
          {/* đôn hai người cao lên để mặt nằm giữa tên kênh và tên tập */}
          <Nguoi look={QUYEN} x={285} y={1640} size={1240} expression="determined" /><Nguoi look={THIN} x={800} y={1640} size={1200} expression="determined" flip seed={44} />
          <Quang x={820} y={760} r={420} c="#6CC8FF" k={0.3} />
        </g>
      )}
      {has("toi") && <g><rect width={W} height={H} fill="#0A0610" opacity={0.55} /><Quang x={540} y={760} r={520} c="#FF9A40" k={0.35} /></g>}
      {has("dao") && <g>{[-34, -16, 2, 20, 38].map((a, i) => <path key={a} d={`M760 820 l${a * 30 - 40} -1400 l80 0Z`} fill="#8CD4FF" opacity={0.12 + 0.05 * Math.sin(f / 5 + i)} />)}<Quang x={760} y={820} r={800} c="#5CB8FF" k={0.75} /></g>}
      {has("daoBay") && (
        <g><Quang x={790} y={760} r={640} c="#5CB8FF" k={0.8} /><g transform={`translate(${790} ${860 + Math.sin(f / 14) * 14}) rotate(${12 + Math.sin(f / 20) * 2}) scale(3.4)`}><LongDaoNho sang /></g>
          {Array.from({ length: 16 }).map((_, i) => { const t = ((f * 1.1 + i * 13) % 80) / 80; return <circle key={i} cx={640 + rnd(i) * 320} cy={1500 - t * 1200} r={4 + rnd(i, 2) * 6} fill="#BCE8FF" opacity={1 - t} />; })}</g>
      )}
      {has("thoat") && <Thoat />}
    </g>
  );
};
import { RongTheu as RT } from "./TrangPhucQuanTranh";

/** Khách ngồi dọc vách (nền), giơ điện thoại */
const Khach: React.FC<{ x: number; y: number; i: number }> = ({ x, y, i }) => {
  const f = useCurrentFrame();
  const c = ["#5A4A66", "#6A3A3A", "#3E5A4A", "#4A5A7A"][i % 4];
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 12 + i) * 3})`}>
      <path d="M-58 60 Q-60 -50 0 -58 Q60 -50 58 60Z" fill={c} stroke={LINE} strokeWidth={4} /><circle cx={0} cy={-100} r={42} fill="#D8B090" stroke={LINE} strokeWidth={4} /><path d="M-43 -100 Q-44 -146 0 -146 Q44 -146 43 -100 Q20 -122 0 -120 Q-20 -122 -43 -100Z" fill="#1C1820" /><path d="M-43 -116 Q0 -134 43 -116 L43 -104 Q0 -122 -43 -104Z" fill="#F4F1EA" stroke={LINE} strokeWidth={2.5} />
      <path d="M-18 -94 h10 M8 -94 h10 M-6 -76 q6 5 12 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={i % 2 ? "M-36 -20 L-52 -96" : "M36 -20 L52 -96"} stroke={c} strokeWidth={22} strokeLinecap="round" /><rect x={i % 2 ? -72 : 34} y={-146} width={38} height={58} rx={6} fill="#14141A" stroke={LINE} strokeWidth={3} /><rect x={i % 2 ? -67 : 39} y={-140} width={28} height={46} fill="#9CCBFF" />
    </g>
  );
};

/** Thuồng luồng vọt ra từ lưng áo rồng, đâm lên xà rồi lao ra cửa phải */
const Thoat: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 34], [0.12, 1], clamp);
  const P = (t: number): [number, number] => {
    const u = t * k;
    const x = 430 + Math.sin(u * 7.2) * 250 + u * 260, y = 1640 - Math.sin(Math.min(1, u * 1.05) * Math.PI * 0.62) * 1270 + (u > 0.7 ? (u - 0.7) * 900 : 0);
    return [x, y + Math.sin(f / 6 + u * 9) * 8];
  };
  const [hx, hy] = P(1), [px, py] = P(0.97);
  return (
    <g>
      <Quang x={540} y={900} r={720} c="#48C8A8" k={0.35} />
      <ThanLuong id="qtLg1" P={P} w={(t) => 34 + 74 * Math.sin(Math.min(1, t * 1.1 + 0.12) * Math.PI * 0.62)} n={96} />
      <DauLuong x={hx} y={hy} s={1.15} r={(Math.atan2(hy - py, hx - px) * 180) / Math.PI} />
      {/* mảnh áo rồng tung */}
      {Array.from({ length: 14 }).map((_, i) => { const t = Math.min(1, f / 46); const a = rnd(i) * Math.PI * 2, r = 90 + t * (240 + rnd(i, 2) * 420); return <path key={i} transform={`translate(${440 + Math.cos(a) * r} ${1440 + Math.sin(a) * r * 0.9 + t * t * 160}) rotate(${f * 6 + i * 40})`} d="M-34 -18 L10 -26 L38 4 L6 26 L-26 14Z" fill={i % 3 ? LAM : VANG} stroke={LINE} strokeWidth={4} />; })}
      {Array.from({ length: 22 }).map((_, i) => { const t = ((f * 1.6 + i * 11) % 50) / 50; return <circle key={i} cx={430 + (rnd(i) - 0.5) * 900 * t} cy={1560 - t * 700 * rnd(i, 3) + t * t * 500} r={6 + rnd(i, 4) * 12} fill="#8FD4DC" stroke="#1E4050" strokeWidth={2} opacity={0.9 - t * 0.6} />; })}
    </g>
  );
};

/* ---------- GÓC NHÀ: vách, cửa sổ ra sông, bàn thờ vong bố, đồ mã (người ngồi/đứng y≈1780) ---------- */
const GocNha: React.FC<{ variant: string }> = ({ variant }) => {
  const f = useCurrentFrame();
  const has = useHas(variant);
  return (
    <g>
      <Vach id={has("lanh") ? "qtV4" : "qtV3"} lanh={has("lanh")} />
      <rect y={130} width={W} height={54} fill={GO} stroke={LINE} strokeWidth={5} />
      {/* cửa sổ song tiện nhìn ra sông trăng */}
      <rect x={90} y={360} width={420} height={520} fill="#10243A" stroke={LINE} strokeWidth={12} /><g><MatTrang x={390} y={470} r={36} /><path d="M96 690 Q240 660 504 684 L504 720 L96 720Z" fill="#0A1620" /></g><g><svg x={96} y={366} width={408} height={508} viewBox="96 366 408 508"><Song y={710} h={170} x={96} w={408} n={10} /></svg></g>
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={142 + i * 60} y={360} width={18} height={520} rx={8} fill={GO_L} stroke={LINE} strokeWidth={4} />)}
      <rect x={66} y={870} width={468} height={32} fill={GO_L} stroke={LINE} strokeWidth={5} /><path d="M40 330 L40 900 Q10 640 40 330 M560 330 Q590 640 560 900Z" fill="#1E4A92" />
      {/* bàn thờ vong */}
      <rect x={640} y={860} width={400} height={30} fill="#B0281E" stroke={LINE} strokeWidth={5} /><rect x={660} y={888} width={360} height={340} fill="#5A1A14" stroke={LINE} strokeWidth={5} /><path d="M680 920 h320 v280 h-320Z" fill="none" stroke={VANG_D} strokeWidth={5} />
      <DiAnh x={840} y={860} s={1.35} /><Nen x={700} y={860} h={76} lanh={has("lanh")} /><Nen x={980} y={860} h={76} lanh={has("lanh")} />
      <path d="M806 860 L800 820 L880 820 L874 860Z" fill="#E8EEF4" stroke={LINE} strokeWidth={4} /><Khoi x={840} y={810} h={420} o={0.32} />
      {/* chồng vàng mã, ngựa giấy lam */}
      <g transform="translate(600 1236)">{[0, 1, 2, 3].map((r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={-60 + k * 58 + r * 5} y={-38 - r * 32} width={54} height={32} fill={(r + k) % 2 ? VANG : "#D8502A"} stroke={LINE} strokeWidth={3} />))}</g>
      <DenLong x={580} y={310} s={1.1} />
      <NenChieu y={1236} lanh={has("lanh")} />{has("uot") && <VungNuoc y={1330} />}
      <Cot x={30} w={90} /><Quang x={840} y={760} r={620} c="#FFA850" k={0.4} /><Quang x={300} y={560} r={420} c="#7CA8E8" k={0.3} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={(rnd(i) * 1080 + f * 0.5) % 1080} cy={500 + rnd(i, 2) * 900 + Math.sin(f / 30 + i) * 20} r={2.5} fill="#FFE0A0" opacity={0.5} />)}
      {has("lanh") && <rect width={W} height={H} fill="#0A3A48" opacity={0.3} />}
    </g>
  );
};

/* ---------- CỬA GIỮA, trong nhà nhìn ra bến ----------
 * Người đứng ngoài hiên/ngưỡng: y≈1660–1700 size 820–900; ngồi hiên y≈1760. */
export const QuanTranhCua: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sang = has("sang"), mo = has("mo"), luong = has("luong");
  const ny = sang ? 1330 : mo || luong ? 1180 : 1270;
  return (
    <g>
      <rect width={W} height={H} fill={sang ? "#4A3226" : "#120C10"} />
      {/* ngoài trời */}
      <defs><linearGradient id={sang ? "qtTroiS" : "qtTroiD"} x1="0" y1="0" x2="0" y2="1">{sang ? <><stop offset="0%" stopColor="#8AA8C8" /><stop offset="55%" stopColor="#F4C49A" /><stop offset="100%" stopColor="#F8E0B8" /></> : <><stop offset="0%" stopColor="#0A1428" /><stop offset="60%" stopColor="#1C3E62" /><stop offset="100%" stopColor="#3A6C8C" /></>}</linearGradient></defs>
      <rect x={130} y={280} width={820} height={1000} fill={`url(#${sang ? "qtTroiS" : "qtTroiD"})`} />
      {sang ? <g><Quang x={700} y={930} r={460} c="#FFD890" k={0.9} /><circle cx={700} cy={950} r={58} fill="#FFF0C8" /></g> : <MatTrang x={750} y={520} r={62} />}
      <path d="M130 1010 Q260 960 420 1000 Q560 950 720 990 Q840 960 950 1000 L950 1080 L130 1080Z" fill={sang ? "#6A8A7A" : "#0C1A22"} />
      <Song y={1046} h={ny + 300 - 1046} x={130} w={820} c1={sang ? "#D8B898" : "#2E6484"} c2={sang ? "#7A7A78" : "#0A2030"} vet={sang ? "#FFF0D0" : "#A8DCF0"} n={24} />
      {/* bảy cọc lim */}
      {Array.from({ length: 7 }).map((_, i) => { const x = 210 + i * 112, h = sang ? 170 : mo ? 90 : 130; return <g key={i}><rect x={x - 15} y={ny - h - (i % 2) * 14} width={30} height={h + 30 + (i % 2) * 14} rx={5} fill="#120E10" stroke="#05070A" strokeWidth={4} /><path d={`M${x - 8} ${ny - h} l0 ${h}`} stroke={sang ? "#8A6A50" : "#5C94AC"} strokeWidth={4} opacity={0.6} /><ellipse cx={x} cy={ny + 18} rx={34} ry={8} fill="none" stroke={sang ? "#FFF0D0" : "#A8DCF0"} strokeWidth={3} opacity={0.6} /></g>; })}
      {/* sân hiên gạch */}
      <path d={`M130 ${ny + 70} L950 ${ny + 70} L950 1560 L130 1560Z`} fill={sang ? "#B88A6A" : "#26343E"} />{[0, 1, 2].map((i) => <path key={i} d={`M130 ${ny + 110 + i * 70} h820`} stroke="#000" strokeWidth={4} opacity={0.25} />)}{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${190 + i * 100} ${ny + 70} L${140 + i * 115} 1560`} stroke="#000" strokeWidth={3} opacity={0.2} />)}
      {(mo || luong) && <g><Song y={ny + 80} h={1580 - ny - 80} x={130} w={820} c1="#2A5E7C" c2="#0C2434" n={16} /></g>}
      {!sang && <Quang x={540} y={900} r={mo ? 760 : 480} c="#7CC8FF" k={mo ? 0.75 : 0.35} />}
      {mo && Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M540 900 L${540 + Math.cos(i * 0.7 + f / 90) * 1200} ${900 + Math.sin(i * 0.7 + f / 90) * 1200} L${540 + Math.cos(i * 0.7 + 0.2 + f / 90) * 1200} ${900 + Math.sin(i * 0.7 + 0.2 + f / 90) * 1200}Z`} fill="#BCE8FF" opacity={0.07} />)}
      {luong && <RaBen />}
      {/* khung cửa, bạo cửa, hai cánh */}
      <path d="M0 0 H1080 V1920 H0Z M150 300 V1580 H930 V300Z" fillRule="evenodd" fill={sang ? "#6A4630" : "#24140F"} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 130 + 20} y1={0} x2={i * 130 + 20} y2={290} stroke="#000" strokeWidth={5} opacity={0.35} />)}
      <path d="M150 1580 V300 H930 V1580" stroke={sang ? "#A87848" : "#5A3420"} strokeWidth={34} fill="none" /><path d="M133 1580 V283 H947 V1580" stroke={LINE} strokeWidth={5} fill="none" />
      {[0, 1].map((k) => <g key={k} transform={k ? "translate(1080 0) scale(-1 1)" : undefined}><path d="M150 310 L20 250 L20 1690 L150 1584Z" fill={sang ? "#8A5A38" : "#3A2016"} stroke={LINE} strokeWidth={7} /><path d="M128 380 L44 346 L44 820 L128 830Z M128 880 L44 876 L44 1560 L128 1500Z" fill="none" stroke={sang ? "#5A3420" : "#6A3E26"} strokeWidth={7} /><circle cx={130} cy={930} r={12} fill={VANG} stroke={LINE} strokeWidth={3} /></g>)}
      <rect x={290} y={130} width={500} height={110} rx={8} fill="#7A1A14" stroke={VANG} strokeWidth={8} /><text x={540} y={204} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} letterSpacing={5} fill={VANG}>PHÚC ĐỨC</text>
      {/* ngưỡng cửa, nền trong */}
      <rect x={120} y={1556} width={840} height={48} fill={sang ? "#8A5A38" : "#4A2A1C"} stroke={LINE} strokeWidth={6} />
      <path d="M0 1604 H1080 V1920 H0Z" fill={sang ? "#9A6E4C" : "#2A1812"} /><path d="M150 1604 L930 1604 L1080 1920 L0 1920Z" fill={sang ? "#F8D8A0" : "#6CB8E0"} opacity={sang ? 0.35 : mo ? 0.3 : 0.14} />
      {!sang && <Quang x={120} y={1500} r={420} c="#FF9A48" k={0.3} />}
      {(mo || luong) && <path d={`M120 1604 Q300 ${1700 + Math.sin(f / 12) * 14} 520 1640 Q760 ${1760 + Math.sin(f / 15) * 14} 960 1604Z`} fill="#1A4458" opacity={0.85} />}
      {luong && <g><ThanLuong id="qtLg2b" vay P={(t) => [-120 + t * 760 + Math.sin(t * 5 + f / 9) * 30, 1840 - Math.sin(t * 2.4) * 150 - t * 120]} w={(t) => 26 + t * 64} n={50} /></g>}
    </g>
  );
};
/** Thân thuồng luồng vắt từ trong nhà qua ngưỡng ra bến, đầu đã ở ngoài sông */
const RaBen: React.FC = () => {
  const f = useCurrentFrame();
  const P = (t: number): [number, number] => [620 + Math.sin(t * 6.4 + f / 14) * (230 - t * 60), 1600 - t * 720 - Math.sin(t * 9) * 16];
  const [hx, hy] = P(1);
  return <g><ThanLuong id="qtLg2" P={P} w={(t) => 92 - t * 42} n={84} /><DauLuong x={hx} y={hy - 20} s={0.72} r={-34} /></g>;
};

/* ---------- NHÀ BA GIAN VEN SÔNG (ngoài trời) ---------- */
export const QuanTranhNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ngay = has("ngay"), sang = has("sang"), dem = !ngay && !sang, dang = has("dang"), nghieng = has("nghieng"), luong = has("luong");
  const ny = dang ? 1262 : 1440;
  const sky = ngay ? ["#7CB4DC", "#D8ECF0"] : sang ? ["#7A94C0", "#F8C898"] : ["#060C1C", "#24486C"];
  const tilt = nghieng ? interpolate(f, [4, 46], [0, -8], clamp) + Math.sin(f / 2.2) * 0.35 : 0;
  const tuong = dem ? "#8A7A62" : "#E8D8B4", ngoi = dem ? "#5A2A22" : "#B0563A";
  return (
    <g>
      <defs><linearGradient id={`qtTr${sky[0].slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sky[0]} /><stop offset="100%" stopColor={sky[1]} /></linearGradient></defs>
      <rect width={W} height={1200} fill={`url(#qtTr${sky[0].slice(1)})`} />
      {dem && Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i, 2) * 640} r={1.5 + rnd(i, 3) * 2} fill="#E8F0FF" opacity={0.4 + 0.4 * Math.sin(f / 14 + i)} />)}
      {dem && <MatTrang x={860} y={330} r={74} />}
      {sang && <g><Quang x={880} y={980} r={620} c="#FFD080" k={0.95} /><circle cx={880} cy={1000} r={74} fill="#FFF2CC" /></g>}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${((i * 340 + f * 0.35) % 1500) - 260} ${400 + i * 90} q60 -50 130 -18 q70 -46 130 6 q60 -6 60 30 h-320Z`} fill={dem ? "#2E4A6C" : "#fff"} opacity={dem ? 0.5 : 0.7} />)}
      {/* bờ xa: bãi cát, sà lan, cần cẩu */}
      <path d="M0 1120 Q200 1080 420 1108 L700 1112 Q820 1030 900 1100 Q960 1050 1080 1104 L1080 1200 L0 1200Z" fill={dem ? "#0C1822" : "#8AA080"} /><path d="M780 1110 L870 1030 L960 1110Z M900 1112 L980 1050 L1070 1112Z" fill={dem ? "#3A3428" : "#E0C890"} />
      <path d="M1000 1100 L1000 900 L880 960 M1000 900 L1060 960" stroke={dem ? "#142430" : "#5A6A70"} strokeWidth={9} fill="none" />{dem && <circle cx={1000} cy={900} r={7} fill="#FF5040" />}
      <Song y={1140} c1={ngay ? "#8AA890" : sang ? "#E0B890" : "#2A5878"} c2={ngay ? "#4A6A5C" : sang ? "#6A6A70" : "#061420"} vet={dem ? "#9CD0EC" : "#FFF8E0"} n={40} />
      {dem && <path d="M800 1150 L930 1150 L980 1500 L760 1500Z" fill="#DCE8F8" opacity={0.13} />}
      {/* xoáy nước */}
      {!luong && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={830} cy={1560} rx={190 - i * 44} ry={46 - i * 11} fill={i === 3 ? "#04101A" : "none"} stroke={dem ? "#9CD0EC" : "#E8F4E8"} strokeWidth={5} strokeDasharray={`${120 - i * 22} 26`} strokeDashoffset={f * (3 + i)} opacity={0.6} />)}
      <g transform={`rotate(${tilt} 420 1300)`}>
        {/* cau, chuối sau nhà */}
        {[[40, 560], [960, 700]].map(([x, t], i) => <g key={x}><path d={`M${x} 1200 Q${x + 10} 900 ${x + 4} ${t}`} stroke={dem ? "#1C2620" : "#8A8A6A"} strokeWidth={20} fill="none" />{Array.from({ length: 8 }).map((_, k) => { const a = Math.PI + (k * Math.PI) / 7 + Math.sin(f / 24 + k) * 0.04; return <path key={k} d={`M${x + 4} ${t} Q${x + Math.cos(a) * 90} ${t + Math.sin(a) * 90 - 30} ${x + Math.cos(a) * 160} ${t + Math.sin(a) * 90 + 60}`} stroke={dem ? "#1E3A2C" : i ? "#5A9A4A" : "#4A8A42"} strokeWidth={20} fill="none" strokeLinecap="round" />; })}</g>)}
        {/* móng đá, thềm */}
        <path d="M30 1180 L920 1180 L960 1300 L0 1300Z" fill={dem ? "#3A4248" : "#A89C88"} stroke={LINE} strokeWidth={6} />{[0, 1].map((r) => Array.from({ length: 10 }).map((_, i) => <path key={`${r}${i}`} d={`M${20 + i * 98 + r * 40} ${1184 + r * 58} l-6 56`} stroke="#000" strokeWidth={4} opacity={0.3} />))}<path d="M16 1240 h930" stroke="#000" strokeWidth={4} opacity={0.3} />
        {/* tường, ba gian cửa */}
        <rect x={80} y={860} width={790} height={322} fill={tuong} stroke={LINE} strokeWidth={6} />
        {[0, 1, 2].map((i) => { const x = 112 + i * 258; return <g key={i}><rect x={x} y={896} width={212} height={286} fill={dem ? (i === 1 ? "#FFC468" : "#E8923C") : "#5A3826"} stroke={LINE} strokeWidth={6} />{dem && <Quang x={x + 106} y={1050} r={i === 1 ? 260 : 170} c="#FFB050" k={0.6} />}{i === 1 && dem ? <g><path d={`M${x + 60} 1182 Q${x + 60} 1060 ${x + 106} 1050 Q${x + 152} 1060 ${x + 152} 1182Z`} fill="#2A4A8A" /><circle cx={x + 106} cy={1022} r={26} fill="#1C2E58" /></g> : [1, 2, 3].map((k) => <line key={k} x1={x + k * 53} y1={896} x2={x + k * 53} y2={1182} stroke={LINE} strokeWidth={6} />)}<path d={`M${x} 980 h212`} stroke={LINE} strokeWidth={5} opacity={i === 1 && dem ? 0 : 1} /></g>; })}
        {/* cột hiên */}
        {[64, 340, 600, 872].map((x) => <g key={x}><rect x={x - 14} y={850} width={28} height={336} fill={dem ? "#3A221A" : "#7A4A30"} stroke={LINE} strokeWidth={5} /></g>)}
        {/* mái ngói */}
        <path d="M0 872 Q80 850 130 740 L190 620 L760 620 L820 740 Q870 850 950 872 Q480 846 0 872Z" fill={ngoi} stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
        {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 22 }).map((_, c) => { const y = 646 + r * 38, k = r / 5, x0 = 186 - k * 130, x1 = 764 + k * 130, x = x0 + ((c + (r % 2) * 0.5) * (x1 - x0)) / 22; return x < x1 - 14 ? <path key={`${r}${c}`} d={`M${x} ${y} q${13 + k * 5} 26 ${26 + k * 10} 0`} stroke={dem ? "#2A1210" : "#7A3222"} strokeWidth={4} fill="none" /> : null; }))}
        <path d="M176 622 L774 622 M176 622 q-30 -6 -40 -34 M774 622 q30 -6 40 -34" stroke={dem ? "#7A4A3C" : "#D88A60"} strokeWidth={18} fill="none" strokeLinecap="round" />
        {dem && <path d="M190 620 L760 620" stroke="#8CB4E0" strokeWidth={6} opacity={0.6} />}
        {dem && !luong && <g><DenLong x={196} y={940} s={0.5} /><DenLong x={744} y={940} s={0.5} /></g>}
        {/* bậc đá xuống bến */}
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${330 - i * 16} ${1296 + i * 40} L${610 + i * 16} ${1296 + i * 40} L${622 + i * 16} ${1338 + i * 40} L${318 - i * 16} ${1338 + i * 40}Z`} fill={dem ? ["#4A545A", "#424C52"][i % 2] : ["#B8AC98", "#A89C88"][i % 2]} stroke={LINE} strokeWidth={5} />)}
      </g>
      {nghieng && Array.from({ length: 16 }).map((_, i) => { const t = ((f * 1.5 + i * 9) % 54) / 54; return <path key={i} transform={`translate(${80 + rnd(i) * 760 - t * 80} ${820 + t * t * 620}) rotate(${f * 9 + i * 50})`} d="M-22 -14 Q0 14 22 -14 L18 10 Q0 26 -18 10Z" fill="#8A3E2C" stroke={LINE} strokeWidth={4} />; })}
      {/* nước dâng tới thềm: lớp nước trước */}
      {luong && <g><ThanLuong id="qtLg3a" P={(t) => [1130 - t * 1180, 1330 + Math.sin(t * 20 + f / 8) * 62]} w={(t) => 50 + Math.sin(t * Math.PI) * 22} n={100} /></g>}
      <g>
        {Array.from({ length: 7 }).map((_, i) => { const x = 92 + i * 148, h = dang ? 96 : ngay ? 190 : 170, j = luong ? Math.sin(f * 1.7 + i) * 7 : 0; return <g key={i} transform={`translate(${j} 0) rotate(${j * 0.5} ${x} ${ny + 60})`}><path d={`M${x - 24} ${ny + 80} L${x - 21} ${ny - h + (i % 3) * 22} L${x + 5} ${ny - h - 14 + (i % 3) * 22} L${x + 22} ${ny - h + 6 + (i % 3) * 22} L${x + 24} ${ny + 80}Z`} fill={ngay ? "#2A2220" : "#14100F"} stroke="#05070A" strokeWidth={5} /><path d={`M${x - 12} ${ny - h + 30} L${x - 13} ${ny + 60} M${x + 8} ${ny - h + 50} L${x + 9} ${ny + 60}`} stroke={dem ? "#5C90B0" : "#7A665A"} strokeWidth={5} opacity={0.55} /></g>; })}
      </g>
      {luong && <g><ThanLuong id="qtLg3b" P={(t) => [-90 + t * 1010, 1400 + Math.cos(t * 19 + f / 8) * 58 - t * 40]} w={(t) => 76 - Math.abs(t - 0.55) * 46} n={96} /><DauLuong x={920} y={1330} s={1.05} r={-26 + Math.sin(f / 7) * 5} flip={false} /></g>}
      <Song y={ny + 36} c1={ngay ? "#7A9A84" : sang ? "#B89A84" : dang ? "#22506E" : "#1E4662"} c2={ngay ? "#3A5A4C" : sang ? "#5A5458" : "#050F1A"} vet={dem ? "#A8DCF4" : "#FFF8E0"} n={30} manh={dang ? 1.8 : 1} />
      {sang && <path d="M0 1300 L960 1300 L1000 1470 L0 1470Z" fill="#6A5040" opacity={0.35} />}
      {dang && Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 130 - 30} ${1290 + Math.sin(f / 9 + i) * 8} q32 -24 66 0`} stroke="#E8F8FF" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />)}
      {/* lau sậy sát ống kính */}
      {[0, 1].map((s) => Array.from({ length: 9 }).map((_, i) => { const x = s ? 1090 - i * 24 : -10 + i * 24, h = 420 - i * 30 + rnd(i, s + 4) * 120, w = Math.sin(f / 22 + i + s) * 16; return <g key={`${s}${i}`}><path d={`M${x} 1940 Q${x + w} ${1940 - h / 2} ${x + w * 2 + (s ? -26 : 26)} ${1940 - h}`} stroke={dem ? "#0A1812" : "#4A6A3A"} strokeWidth={11} fill="none" strokeLinecap="round" />{i % 2 ? <ellipse cx={x + w * 2 + (s ? -26 : 26)} cy={1940 - h} rx={11} ry={44} fill={dem ? "#2A241A" : "#B8986A"} /> : null}</g>; }))}
    </g>
  );
};

/* ---------- BẾN ĐÁ CÓ BẢY CỌC LIM (gần) ---------- đứng trên bậc y≈1760 */
export const QuanTranhBen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sang = has("sang");
  return (
    <g>
      <defs><linearGradient id={sang ? "qtBs" : "qtBx"} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sang ? "#8CBCE0" : "#A8C0B8"} /><stop offset="100%" stopColor={sang ? "#FCE8C0" : "#F0DCA8"} /></linearGradient></defs>
      <rect width={W} height={900} fill={`url(#${sang ? "qtBs" : "qtBx"})`} /><Quang x={300} y={420} r={520} c="#FFF0C0" k={0.8} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${((i * 430 + f * 0.4) % 1500) - 280} ${280 + i * 100} q70 -56 150 -20 q80 -50 150 8 q60 0 60 30 h-360Z`} fill="#fff" opacity={0.75} />)}
      <path d="M0 800 Q200 740 430 784 Q700 730 1080 790 L1080 880 L0 880Z" fill={sang ? "#7AA07A" : "#8A9A6A"} />{Array.from({ length: 11 }).map((_, i) => <ellipse key={i} cx={i * 108} cy={792 - (i % 3) * 14} rx={64} ry={44} fill={sang ? "#5E8A60" : "#74864E"} />)}
      <Song y={846} h={760} c1={sang ? "#A8C8B8" : "#B0B08A"} c2={sang ? "#4A7A78" : "#6A6A4A"} vet="#FFFBE8" n={40} />
      {/* bảy cọc chạy xiên ra sông */}
      {Array.from({ length: 7 }).map((_, i) => { const k = i / 6, x = 960 - k * 800, y = 1330 - k * 270, s = 1.25 - k * 0.6; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={10} rx={78} ry={18} fill="#1E3028" opacity={0.4} /><path d="M-40 14 L-36 -250 L-8 -286 L30 -262 L40 14Z" fill="#241C1A" stroke={LINE} strokeWidth={6} /><path d="M-20 -230 L-22 0 M6 -250 L8 0 M22 -200 L26 -20" stroke="#6A564A" strokeWidth={6} opacity={0.75} /><path d="M-40 -40 q40 20 80 0 l0 46 l-80 0Z" fill="#3E5A34" opacity={0.75} /><path d="M-38 -170 h74 M-38 -156 h74" stroke="#A8382C" strokeWidth={7} />{[0, 1].map((r) => { const t = ((f + r * 34 + i * 9) % 68) / 68; return <ellipse key={r} cx={0} cy={12} rx={50 + t * 80} ry={11 + t * 18} fill="none" stroke="#FFFBE8" strokeWidth={4} opacity={0.7 * (1 - t)} />; })}</g>; })}
      {/* thuyền thúng/thuyền nan */}
      <g transform={`translate(230 ${1290 + Math.sin(f / 20) * 6}) rotate(${Math.sin(f / 24) * 2})`}><path d="M-170 -20 Q0 50 190 -30 Q150 56 0 60 Q-140 54 -170 -20Z" fill="#7A5436" stroke={LINE} strokeWidth={6} /><path d="M-150 -8 Q0 48 170 -16" stroke="#B8885A" strokeWidth={8} fill="none" /></g>
      {/* bậc đá */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M-40 ${1480 + i * 112} L${1120} ${1440 + i * 112} L1120 ${1570 + i * 112} L-40 ${1600 + i * 112}Z`} fill={["#B4A892", "#A89B84", "#9C8F7A", "#90836E"][i]} stroke={LINE} strokeWidth={6} />)}
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${rnd(i) * 1000} ${1520 + rnd(i, 2) * 380} q40 -10 70 4`} stroke="#6A5E4C" strokeWidth={5} fill="none" opacity={0.6} />)}
      <path d="M-40 1480 q120 18 240 -10 q60 26 -40 40 q-120 16 -200 0Z" fill="#5E7A3E" opacity={0.6} />
      {/* cành gạo rủ */}
      <path d="M1100 120 Q860 160 700 330" stroke="#4A3426" strokeWidth={24} fill="none" strokeLinecap="round" />{Array.from({ length: 15 }).map((_, i) => <ellipse key={i} cx={1060 - i * 26} cy={150 + i * 12 + rnd(i) * 70 + Math.sin(f / 20 + i) * 5} rx={30} ry={14} fill={i % 4 === 0 ? "#D8483A" : "#5E8A46"} transform={`rotate(${30 + i * 23} ${1060 - i * 26} ${150 + i * 12 + rnd(i) * 70})`} />)}
    </g>
  );
};

/* ---------- SÔNG ĐÊM, QUAN HIỆN TRÊN ĐẦU SÓNG ---------- */
export const QuanTranhSong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const gan = has("gan") || has("nhin"), chem = has("chem"), re = has("re"), song = has("song");
  const len = song ? interpolate(f, [0, 50], [620, 0], clamp) : 0;
  const boc = (x: number, y: number, s: number, i: number) => <g key={i} transform={`translate(${x} ${y + Math.sin(f / 9 + i) * 7}) scale(${s})`}><path d="M-90 30 q-30 -60 34 -62 q10 -60 72 -34 q50 -34 76 20 q50 8 30 58 q-30 30 -70 8 q-30 34 -70 8 q-40 26 -72 2Z" fill="#E8F8FF" opacity={0.95} /><path d="M-70 18 q10 -40 46 -24 M0 10 q20 -50 60 -20" stroke="#7CB8DC" strokeWidth={9} fill="none" /></g>;
  return (
    <g>
      <defs>
        <linearGradient id="qtSt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#050A1A" /><stop offset="55%" stopColor="#12305A" /><stop offset="100%" stopColor="#2E6CA0" /></linearGradient>
        <linearGradient id="qtSw" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5CB0DC" /><stop offset="30%" stopColor="#22689C" /><stop offset="100%" stopColor="#051428" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#qtSt)" />
      {/* mây giông cuộn */}
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${((i * 190 + f * (0.4 + (i % 3) * 0.2)) % 1500) - 260} ${90 + (i % 4) * 130} q40 -80 130 -50 q60 -70 150 -10 q90 -20 90 50 q50 20 10 60 q-190 40 -380 10 q-50 -20 0 -60Z`} fill={i % 2 ? "#1C3C66" : "#0E2244"} opacity={0.8} />)}
      {!re && <Quang x={560} y={640} r={900} c="#4C9CF0" k={0.55} />}
      {f % 46 < 3 && !song && <path d="M150 0 L210 220 L160 240 L260 520" stroke="#E8F8FF" strokeWidth={9} fill="none" />}
      {re ? (
        <ReSong />
      ) : (
        <g>
          <g transform={`translate(0 ${len})`}>
            {/* tường sóng sau */}
            <path d={`M-40 1060 Q120 ${900 + Math.sin(f / 16) * 14} 260 1010 Q380 900 560 ${990 + Math.sin(f / 14) * 12} Q740 890 860 1010 Q980 910 1120 1050 L1120 1920 L-40 1920Z`} fill="#1A4E7C" />
            {!gan && !song && <QuanTuanTranh x={560} y={1130} s={chem ? 0.72 : 0.78} pose={chem ? "chem" : "dung"} noi={has("hien") ? 34 : undefined} />}
            {gan && <QuanTuanTranh x={has("nhin") ? 600 : 560} y={has("nhin") ? 1560 : 1800} s={has("nhin") ? 1.12 : 1.32} />}
            {/* sóng trước chân Ngài */}
            <g transform={`translate(0 ${gan ? 330 : 0})`}>
              <path d={`M-40 1230 Q60 1090 220 1150 Q400 1060 560 ${1128 + Math.sin(f / 12) * 8} Q720 1060 900 1150 Q1020 1090 1120 1220 L1120 1920 L-40 1920Z`} fill="url(#qtSw)" />
              {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${20 + i * 104} 1200 Q${40 + i * 100 + Math.sin(f / 15 + i) * 14} 1500 ${-60 + i * 120} 1900`} stroke={i % 2 ? "#7CCCF0" : "#BCE8FF"} strokeWidth={7} fill="none" opacity={0.35} strokeDasharray="160 50" strokeDashoffset={-f * 9} />)}
              {[[40, 1200, 1.1], [220, 1140, 1], [400, 1110, 0.9], [560, 1126, 1.15], [730, 1106, 0.95], [890, 1140, 1], [1050, 1190, 1.15]].map(([x, y, s], i) => boc(x, y, s, i))}
            </g>
          </g>
          {/* mái nhà nhỏ dưới chân sóng: thước đo */}
          {!gan && (
            <g transform="translate(40 1560)"><Quang x={170} y={150} r={240} c="#FFB050" k={0.7} /><rect x={50} y={90} width={240} height={130} fill="#6A5A48" stroke={LINE} strokeWidth={5} />{[0, 1, 2].map((i) => <rect key={i} x={68 + i * 76} y={112} width={54} height={108} fill="#FFB850" stroke={LINE} strokeWidth={4} />)}<path d="M0 100 Q50 84 76 10 L264 10 Q290 84 340 100 Q170 82 0 100Z" fill="#4A221C" stroke={LINE} strokeWidth={6} /><path d="M70 10 h200" stroke="#8CB4E0" strokeWidth={8} /></g>
          )}
          <path d="M0 1780 Q300 1740 620 1772 Q880 1750 1080 1790 L1080 1920 L0 1920Z" fill="#0A141C" />{!gan && Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${560 + i * 72} 1800 l3 -${130 - i * 4} l20 -12 l14 12 l4 136Z`} fill="#120E10" stroke="#05070A" strokeWidth={5} />)}
          {has("nhin") && <g><path d="M0 0 H1080 V1920 H0Z M60 120 V1700 H1020 V120Z" fillRule="evenodd" fill="#160D0C" /><path d="M60 1700 V120 H1020 V1700" stroke="#4A2A1C" strokeWidth={28} fill="none" /><rect y={1690} width={W} height={230} fill="#1E120E" /><path d="M60 1700 H1020 L1080 1920 H0Z" fill="#6CB8E8" opacity={0.22} /></g>}
          {Array.from({ length: 40 }).map((_, i) => { const t = ((f * 1.2 + rnd(i) * 80) % 80) / 80; return <circle key={i} cx={rnd(i, 2) * W} cy={1250 - t * 900} r={2 + rnd(i, 3) * 6} fill="#DDF4FF" opacity={0.8 * (1 - t)} />; })}
        </g>
      )}
      {chem && <NhatDao />}
    </g>
  );
};
const NhatDao: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [5, 12], [0, 1], clamp), fade = interpolate(f, [16, 60], [1, 0.55], clamp);
  return (
    <g opacity={fade}>
      <path d={`M820 -40 L${820 - 330 * k} ${-40 + 2000 * k} L${870 - 330 * k} ${-40 + 2000 * k} L900 -40Z`} fill="#9CDCFF" opacity={0.5} /><path d={`M850 -40 L${850 - 330 * k} ${-40 + 2000 * k}`} stroke="#FFFFFF" strokeWidth={26} /><path d={`M850 -40 L${850 - 330 * k} ${-40 + 2000 * k}`} stroke="#5CB8FF" strokeWidth={70} opacity={0.45} />
      {k >= 1 && Array.from({ length: 18 }).map((_, i) => { const t = Math.min(1, (f - 12) / 40), a = -Math.PI * (0.1 + rnd(i) * 0.8), r = t * (300 + rnd(i, 2) * 700); return <circle key={i} cx={600 + Math.cos(a) * r} cy={1480 + Math.sin(a) * r} r={(1 - t) * 34 + 4} fill="#E8F8FF" opacity={1 - t * 0.6} />; })}
    </g>
  );
};
/** Sông rẽ đôi thấy đáy; con thuồng luồng bị ghim dưới bùn; Quan đứng xa trên đầu khe */
const ReSong: React.FC = () => {
  const f = useCurrentFrame();
  const mo = interpolate(f, [0, 34], [0.12, 1], clamp);
  const L = 540 - 420 * mo, R = 540 + 420 * mo;
  return (
    <g>
      <Quang x={540} y={500} r={720} c="#4C9CF0" k={0.6} />
      <QuanTuanTranh x={420} y={860} s={0.54} />
      {/* đáy sông */}
      <path d="M380 840 L700 840 L1180 1920 L-100 1920Z" fill="#4A3A2C" /><path d="M420 860 L660 860 L1000 1920 L80 1920Z" fill="#5E4A36" />
      {Array.from({ length: 26 }).map((_, i) => { const t = rnd(i), y = 900 + t * 980, w = 180 + t * 620; return <ellipse key={i} cx={540 + (rnd(i, 2) - 0.5) * w} cy={y} rx={14 + t * 34} ry={6 + t * 14} fill={i % 3 ? "#3A2C20" : "#7A6A54"} stroke="#2A1E16" strokeWidth={3} />; })}
      {/* con thuồng luồng ghim: thân cuộn, đao sáng cắm giữa */}
      <ThanLuong id="qtLg4" P={(t) => [540 + Math.sin(t * 9.5) * (90 + t * 250), 1010 + t * 560 + Math.cos(t * 9.5) * 46]} w={(t) => 22 + t * 70} n={100} />
      <DauLuong x={452} y={1600} s={1.1} r={18 + Math.sin(f / 5) * 5} ha={1.5} />
      <g><Quang x={560} y={1380} r={420} c="#5CB8FF" k={0.8} /><path d="M578 60 L640 100 L584 1440 L560 1480 L544 1440Z" fill="#BCE8FF" opacity={0.7} /><path d="M606 90 L616 94 L563 1450 L557 1450Z" fill="#fff" />{[0, 1, 2].map((i) => { const t = ((f + i * 16) % 48) / 48; return <ellipse key={i} cx={560} cy={1450} rx={60 + t * 330} ry={18 + t * 90} fill="none" stroke="#9CDCFF" strokeWidth={9} opacity={1 - t} />; })}</g>
      {/* hai vách nước */}
      {[0, 1].map((s) => (
        <g key={s} transform={s ? "translate(1080 0) scale(-1 1)" : undefined}>
          {(() => { const e = s ? 1080 - R : L; return <g>
            <path d={`M-20 760 L${e + 250 * (1 - mo) + 190} 820 Q${e + 130 + Math.sin(f / 9) * 12} 1200 ${e - 60 + Math.sin(f / 11) * 14} 1920 L-20 1920Z`} fill="url(#qtSw)" />
            {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${e + 160 - i * 46} ${820 + i * 6} Q${e + 90 - i * 44} 1260 ${e - 80 - i * 40} 1920`} stroke={i % 2 ? "#8CD4F4" : "#D8F4FF"} strokeWidth={9 - i * 0.6} fill="none" opacity={0.45} strokeDasharray="190 46" strokeDashoffset={-f * 12} />)}
            {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={e + 180 - i * 60} cy={806 + Math.sin(f / 7 + i) * 12 - i * 4} r={44 - i * 3} fill="#E8F8FF" />)}
            {/* cá mắc trong vách nước */}
            {[0, 1].map((i) => <g key={i} transform={`translate(${e - 60 - i * 40} ${1180 + i * 330}) rotate(${Math.sin(f / 6 + i) * 14})`}><path d="M-40 0 Q0 -26 40 0 Q0 26 -40 0Z M-36 0 l-24 -18 l0 36Z" fill="#C8E4EC" opacity={0.8} /></g>)}
          </g>; })()}
        </g>
      ))}
    </g>
  );
};

/* ---------- GIAN NHÀ THƯỜNG NGÀY: giường bố (om) · bằng khen (bang) · đám tang (tang) · tối (toi) ---------- */
export const QuanTranhGian: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const tang = has("tang"), toi = has("toi"), ngay = !tang && !toi;
  return (
    <g>
      <Vach id={ngay ? "qtV4" : "qtV5"} ngay={ngay} lanh={toi} />
      <rect y={150} width={W} height={56} fill={ngay ? "#6A4028" : GO} stroke={LINE} strokeWidth={5} />
      {/* cửa sổ/ cửa giữa nhìn ra sông */}
      <rect x={350} y={400} width={380} height={620} fill={ngay ? "#CFE4E8" : "#12263C"} stroke={LINE} strokeWidth={12} />
      <svg x={356} y={406} width={368} height={608} viewBox="356 406 368 608">{ngay ? <Quang x={540} y={560} r={360} c="#FFF4C8" k={0.8} /> : <MatTrang x={620} y={520} r={40} />}<path d="M356 760 Q460 730 560 752 Q660 728 730 756 L730 800 L356 800Z" fill={ngay ? "#8AA884" : "#0A161E"} /><Song y={784} h={240} x={356} w={368} c1={ngay ? "#A8C4B4" : "#2A5470"} c2={ngay ? "#6A8A7C" : "#0A1A28"} vet="#F8FFF4" n={12} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={384 + i * 50} y={824} width={13} height={92} fill="#1A1412" />)}</svg>
      {[0, 1].map((k) => <path key={k} d={k ? "M730 400 L830 360 L830 1076 L730 1020Z" : "M350 400 L250 360 L250 1076 L350 1020Z"} fill={ngay ? "#8A5A38" : "#3A2016"} stroke={LINE} strokeWidth={6} />)}
      {/* vách trái: lịch, ảnh, bằng khen */}
      <g>
        <rect x={110} y={420} width={110} height={150} fill="#F4F1EA" stroke={LINE} strokeWidth={4} /><rect x={110} y={420} width={110} height={40} fill="#C0392B" /><text x={165} y={540} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill={LINE}>{tang ? 4 : 9}</text>
        <rect x={860} y={400} width={170} height={120} fill="#B8884A" stroke={LINE} strokeWidth={5} /><rect x={874} y={414} width={142} height={92} fill="#F8F0D4" /><path d="M890 438 h110 M904 458 h82 M890 478 h60" stroke="#C0392B" strokeWidth={6} /><circle cx={990} cy={486} r={12} fill="#D8A030" />
        <rect x={868} y={560} width={150} height={110} fill="#3A2A20" stroke={LINE} strokeWidth={5} /><rect x={880} y={572} width={126} height={86} fill="#D8CCB0" />{[0, 1, 2, 3].map((i) => <g key={i}><circle cx={902 + i * 28} cy={606} r={10} fill="#8A7A66" /><rect x={892 + i * 28} y={616} width={20} height={36} fill="#6A5E50" /></g>)}
      </g>
      {has("bang") && (
        <g>
          {[0, 1, 2, 3].map((i) => <g key={i}><rect x={70 + (i % 2) * 150} y={620 + Math.floor(i / 2) * 130} width={134} height={104} fill="#C89A4A" stroke={LINE} strokeWidth={5} /><rect x={82 + (i % 2) * 150} y={632 + Math.floor(i / 2) * 130} width={110} height={80} fill="#FBF6E0" /><path d={`M${96 + (i % 2) * 150} ${654 + Math.floor(i / 2) * 130} h80 m-64 20 h48`} stroke="#C0392B" strokeWidth={5} /><circle cx={178 + (i % 2) * 150} cy={698 + Math.floor(i / 2) * 130} r={9} fill="#C0392B" /></g>)}
          <rect x={800} y={900} width={280} height={360} fill="#7A4A2C" stroke={LINE} strokeWidth={6} />{[0, 1, 2].map((r) => <g key={r}><rect x={818} y={920 + r * 108} width={244} height={90} fill="#3A2216" />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={826 + i * 28} y={936 + r * 108 - (i % 3) * 6} width={22} height={74 + (i % 3) * 6} fill={["#3A5A8A", "#A83A2A", "#D8B050", "#4A7A5A"][(i + r) % 4]} stroke={LINE} strokeWidth={2.5} />)}</g>)}
        </g>
      )}
      <NenChieu y={1236} ngay={ngay} lanh={toi} />
      {has("om") && (
        <g>
          {/* giường bố: chiếu, chăn con công, gối */}
          <rect x={150} y={1060} width={26} height={360} fill="#5A3420" stroke={LINE} strokeWidth={5} /><rect x={904} y={1060} width={26} height={360} fill="#5A3420" stroke={LINE} strokeWidth={5} />
          <path d="M160 1180 L920 1180 L960 1330 L120 1330Z" fill="#E0C88C" stroke={LINE} strokeWidth={6} /><rect x={120} y={1330} width={840} height={56} fill="#7A4A2C" stroke={LINE} strokeWidth={6} />
          <path d="M190 1200 q70 -40 140 0 l10 60 q-80 24 -160 0Z" fill="#F4F1EA" stroke={LINE} strokeWidth={5} />
          <path d="M150 1100 L150 420 M930 1100 L930 420" stroke="#8A6A4A" strokeWidth={8} /><path d="M150 430 Q540 520 930 430 L930 470 Q540 570 150 470Z" fill="#F4F1EA" opacity={0.75} /><path d="M150 470 Q240 760 170 1180 L130 1180 L130 450Z M930 470 Q840 760 910 1180 L950 1180 L950 450Z" fill="#F4F1EA" opacity={0.5} />
          <rect x={960} y={1120} width={110} height={120} fill="#8A5A38" stroke={LINE} strokeWidth={5} /><rect x={980} y={1076} width={34} height={44} fill="#D8E8F0" stroke={LINE} strokeWidth={3} /><rect x={1026} y={1086} width={24} height={34} fill="#C8783A" stroke={LINE} strokeWidth={3} />
        </g>
      )}
      {tang && (
        <g>
          {/* quan tài sơn đỏ, vải tang, nến */}
          <path d="M190 1070 L890 1070 L930 1270 L150 1270Z" fill="#8A1C14" stroke={LINE} strokeWidth={7} /><path d="M170 1030 L910 1030 L890 1084 L190 1084Z" fill="#B0281E" stroke={LINE} strokeWidth={7} /><path d="M190 1058 h700" stroke={VANG} strokeWidth={7} /><circle cx={540} cy={1172} r={56} fill="none" stroke={VANG} strokeWidth={8} /><text x={540} y={1192} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill={VANG}>THỌ</text>
          {[250, 400, 680, 830].map((x) => <Nen key={x} x={x} y={1032} h={64} c="#F4F1EA" />)}<path d="M0 206 Q270 350 540 250 Q810 350 1080 206 L1080 250 Q810 410 540 300 Q270 410 0 250Z" fill="#F4F1EA" stroke={LINE} strokeWidth={4} /><Khoi x={540} y={1010} h={520} o={0.3} />
          <Quang x={540} y={980} r={700} c="#FFB060" k={0.42} />
        </g>
      )}
      <Cot x={36} ngay={ngay} lanh={toi} /><Cot x={1044} ngay={ngay} lanh={toi} />
      {ngay && <path d="M356 1010 L724 1010 L900 1920 L200 1920Z" fill="#FFF4C8" opacity={0.16} />}
      {toi && <g><rect width={W} height={H} fill="#060814" opacity={0.45} /><Quang x={540} y={700} r={560} c="#7CA8E8" k={0.35} /></g>}
      {ngay && Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={360 + rnd(i) * 380 + Math.sin(f / 30 + i) * 16} cy={500 + ((rnd(i, 2) * 1100 + f * 0.6) % 1100)} r={3} fill="#FFF8D8" opacity={0.7} />)}
    </g>
  );
};

/* ---------- PHÒNG BỆNH ĐÊM, nhìn từ hành lang qua cửa ---------- trong phòng: y≈1430 size 560; ngoài hành lang sát ống kính x≈.84 */
export const QuanTranhVien: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  const nhay = Math.sin(f / 2.1) * (Math.sin(f / 31) > 0.82 ? 1 : 0);
  return (
    <g>
      <rect width={W} height={H} fill="#2E4A4C" /><rect y={1180} width={W} height={400} fill="#3E6A66" /><rect y={1580} width={W} height={340} fill="#1E3032" />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${540 + (i - 3) * 200} 1580 L${540 + (i - 3) * 420} 1920`} stroke="#122022" strokeWidth={5} />)}
      {/* phòng bệnh trong khung cửa */}
      <rect x={170} y={420} width={620} height={1160} fill="#8AB0A8" stroke={LINE} strokeWidth={10} /><rect x={180} y={1260} width={600} height={316} fill="#6A8C86" />
      <rect x={560} y={540} width={180} height={300} fill="#12263C" stroke={LINE} strokeWidth={8} /><circle cx={680} cy={620} r={28} fill="#F2EFD8" /><path d="M650 540 v300 M560 690 h180" stroke={LINE} strokeWidth={6} />
      <rect x={300} y={440} width={260} height={26} fill="#F4FFFA" stroke={LINE} strokeWidth={4} opacity={0.9 + nhay * 0.1} /><Quang x={430} y={460} r={520} c="#D8FFF0" k={0.6 + nhay * 0.15} />
      {/* giường sắt, bố đắp chăn, KHÔNG thấy mặt (rèm che) */}
      <path d="M236 980 L236 1420 M744 1080 L744 1420 M236 1180 L744 1180" stroke="#E8F0F0" strokeWidth={18} /><path d="M230 1150 Q420 1080 750 1140 L760 1240 L226 1240Z" fill="#F4F6F4" stroke={LINE} strokeWidth={6} /><path d="M400 1120 Q520 1060 640 1110 Q700 1120 750 1146" stroke="#B8CCC8" strokeWidth={6} fill="none" />
      <path d={`M190 470 L360 470 Q${350 + Math.sin(f / 22) * 8} 900 ${372 + Math.sin(f / 22) * 10} 1250 L190 1250Z`} fill="#5E94A0" stroke={LINE} strokeWidth={5} />{[230, 270, 312].map((x) => <path key={x} d={`M${x} 470 Q${x + 6} 900 ${x - 2} 1246`} stroke="#3A6470" strokeWidth={6} fill="none" />)}
      {/* tay bố thò khỏi chăn */}
      <path d="M520 1206 Q560 1250 566 1300" stroke="#D8C0A4" strokeWidth={24} fill="none" strokeLinecap="round" />
      <path d="M700 700 L700 1330 M660 700 h80" stroke="#D8E0E0" strokeWidth={9} /><rect x={676} y={716} width={48} height={84} rx={10} fill="#E8F8FF" stroke={LINE} strokeWidth={4} /><path d="M700 800 Q690 1000 640 1140" stroke="#C8E0E8" strokeWidth={4} fill="none" />
      {/* máy theo dõi: đường thẳng */}
      <rect x={590} y={900} width={96} height={76} rx={6} fill="#142022" stroke={LINE} strokeWidth={4} /><path d="M598 940 h80" stroke="#E04A3A" strokeWidth={5} />
      {/* khuôn cửa */}
      <path d="M150 1580 V400 H810 V1580" stroke="#D8E4DC" strokeWidth={34} fill="none" /><path d="M810 400 L990 350 L990 1680 L810 1580Z" fill="#B8CCC4" stroke={LINE} strokeWidth={7} /><rect x={856} y={560} width={90} height={190} fill="#8AB0A8" stroke={LINE} strokeWidth={5} /><circle cx={838} cy={1010} r={13} fill="#8A9898" stroke={LINE} strokeWidth={3} />
      <rect x={340} y={300} width={280} height={70} rx={8} fill="#F4F6F4" stroke={LINE} strokeWidth={5} /><text x={480} y={350} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill="#B8322C">PHÒNG 7</text>
      <path d="M180 1580 L790 1580 L900 1920 L60 1920Z" fill="#D8FFF0" opacity={0.2} />
      {/* ghế chờ, bình nước */}
      <path d="M-20 1400 h130 v40 h-130Z M-20 1270 h22 v140 h-22Z M70 1440 v160" fill="#3A7AA8" stroke={LINE} strokeWidth={6} />
      <rect width={W} height={H} fill="#04141C" opacity={0.28} />
    </g>
  );
};

/* ---------- BÀN NƯỚC NHÀ ANH KHANG (mặc định) · khuya = bàn làm việc của "tôi" ---------- đứng/ngồi sau bàn, y≈1760–1960 */
export const QuanTranhBan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("khuya"))
    return (
      <g>
        <rect width={W} height={H} fill="#1E2436" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 96} 0 V1500`} stroke="#171C2C" strokeWidth={30} />)}
        <rect x={60} y={300} width={360} height={470} fill="#0E1A2E" stroke="#5A4632" strokeWidth={22} /><MatTrang x={330} y={410} r={34} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={80 + i * 70} y={620 - (i % 3) * 60} width={58} height={140 + (i % 3) * 60} fill="#0A1220" />)}{[[100, 660], [250, 590], [390, 690]].map(([x, y]) => <rect key={x} x={x} y={y} width={14} height={18} fill="#FFD070" />)}<path d="M240 300 v470 M60 520 h360" stroke="#5A4632" strokeWidth={14} />
        {/* giá sách, giấy khen con, lịch thi đại học */}
        <rect x={600} y={320} width={440} height={420} fill="#4A3020" stroke={LINE} strokeWidth={8} />{[0, 1].map((r) => <g key={r}><rect x={620} y={342 + r * 200} width={400} height={176} fill="#22140E" />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={628 + i * 32} y={372 + r * 200 - (i % 4) * 8} width={26} height={146 + (i % 4) * 8} fill={["#3A5A8A", "#8A3A2A", "#B89040", "#3A6A52", "#6A4A7A"][(i * 2 + r) % 5]} stroke={LINE} strokeWidth={3} />)}</g>)}
        <rect x={660} y={800} width={300} height={210} fill="#F4EED8" stroke={LINE} strokeWidth={5} transform="rotate(-2 810 900)" /><text x={808} y={872} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#B8322C" transform="rotate(-2 810 900)">LỊCH ÔN THI</text><path d="M690 904 h230 M690 934 h230 M690 964 h160" stroke="#5A5464" strokeWidth={5} transform="rotate(-2 810 900)" />
        <Quang x={250} y={1080} r={620} c="#FFC468" k={0.75} />
        <path d="M120 1520 L140 1330 Q150 1180 260 1120" stroke="#2A3A4A" strokeWidth={20} fill="none" /><path d="M180 1060 L330 1030 L380 1150 L210 1180Z" fill="#3A6A8A" stroke={LINE} strokeWidth={6} /><path d="M214 1178 L378 1150 L620 1540 L60 1540Z" fill="#FFE8A8" opacity={0.22} />
        <path d="M-20 1640 H1100 V1920 H-20Z" fill="#5A3822" /><path d="M-20 1640 H1100 V1672 H-20Z" fill="#8A5A36" stroke={LINE} strokeWidth={5} />
        <rect x={90} y={1588} width={170} height={52} rx={8} fill="#F4F1EA" stroke={LINE} strokeWidth={5} /><path d="M108 1604 h130 M108 1620 h130" stroke="#8A8494" strokeWidth={4} /><path d="M900 1640 L912 1540 L1000 1540 L1010 1640Z" fill="#E8EEF4" stroke={LINE} strokeWidth={5} /><Khoi x={956} y={1530} h={180} o={0.3} />
      </g>
    );
  return (
    <g>
      <rect width={W} height={H} fill="#D8C49A" />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${60 + i * 110} 0 V1300`} stroke="#CDB688" strokeWidth={24} />)}
      <rect y={1260} width={W} height={660} fill="#B8905E" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${540 + (i - 3.5) * 170} 1260 L${540 + (i - 3.5) * 360} 1920`} stroke="#9A744A" strokeWidth={5} />)}
      {/* trần thạch cao, đèn chùm */}
      <rect width={W} height={120} fill="#F4ECD8" /><rect y={112} width={W} height={26} fill={VANG} stroke={LINE} strokeWidth={4} /><path d="M540 120 v90" stroke={VANG_D} strokeWidth={10} />{[-150, -80, 0, 80, 150].map((x, i) => <g key={x}><path d={`M540 210 Q${540 + x * 0.6} 290 ${540 + x} 240`} stroke={VANG} strokeWidth={8} fill="none" /><path d={`M${540 + x - 16} 240 h32 l-6 -40 h-20Z`} fill="#FFF6D8" stroke={LINE} strokeWidth={3} /><Quang x={540 + x} y={220} r={90} c="#FFF0C0" k={0.6} /></g>)}
      {/* tranh mã đáo, tủ rượu, lộc bình, bể cá */}
      <rect x={330} y={380} width={460} height={250} fill="#8A5A20" stroke={LINE} strokeWidth={8} /><rect x={352} y={402} width={416} height={206} fill="#F8E8B8" /><path d="M380 580 Q440 520 500 556 Q560 508 620 552 Q680 516 740 580" stroke="#A8322A" strokeWidth={14} fill="none" strokeLinecap="round" /><text x={560} y={480} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill="#8A1C14">PHÁT TÀI</text>
      <rect x={20} y={520} width={250} height={740} fill="#5A2A16" stroke={LINE} strokeWidth={8} />{[0, 1, 2].map((r) => <g key={r}><rect x={42} y={550 + r * 200} width={206} height={170} fill="#E8C070" stroke={LINE} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${56 + i * 48} ${716 + r * 200} v-70 q0 -14 8 -20 v-34 h18 v34 q8 6 8 20 v70Z`} fill={["#4A2A14", "#1E4A2A", "#8A1C14", "#C8A040"][(i + r) % 4]} stroke={LINE} strokeWidth={3} />)}</g>)}
      <rect x={850} y={760} width={230} height={170} fill="#4A90B8" stroke={LINE} strokeWidth={8} /><rect x={850} y={930} width={230} height={330} fill="#5A2A16" stroke={LINE} strokeWidth={8} />{[0, 1, 2].map((i) => { const x = 880 + ((f * (0.8 + i * 0.3) + i * 70) % 170); return <path key={i} d={`M${x} ${800 + i * 42} q18 -12 34 0 q-16 12 -34 0 l-14 -9 v18Z`} fill="#F07030" />; })}
      <path d="M870 520 h170 M880 520 v-120 h150 v120" fill="none" stroke="#5A2A16" strokeWidth={12} /><rect x={892} y={412} width={126} height={100} fill="#1A1A22" /><path d="M910 470 l30 -30 l26 20 l34 -36" stroke="#40D880" strokeWidth={6} fill="none" />
      {/* ghế gỗ chạm */}
      <path d="M300 1240 V880 Q540 800 780 880 V1240Z" fill="#6A3018" stroke={LINE} strokeWidth={8} /><path d="M340 1200 V920 Q540 850 740 920 V1200Z" fill="#8A4420" stroke="#C87A3A" strokeWidth={6} />{[420, 540, 660].map((x) => <circle key={x} cx={x} cy={1040} r={46} fill="none" stroke="#C87A3A" strokeWidth={8} />)}
      <Quang x={540} y={500} r={800} c="#FFE0A0" k={0.3} />
      {/* bàn trà */}
      <path d="M60 1560 H1020 L1080 1700 H0Z" fill="#7A3A1C" stroke={LINE} strokeWidth={8} /><path d="M90 1574 H990 L1030 1680 H50Z" fill="#A85A2C" /><rect x={0} y={1700} width={W} height={220} fill="#4A2010" stroke={LINE} strokeWidth={6} />
      <path d="M760 1600 q-60 -8 -50 -56 q8 -34 60 -34 q54 0 60 34 q8 48 -50 56Z" fill="#8A3A24" stroke={LINE} strokeWidth={5} /><path d="M826 1552 q30 -4 34 -32 M712 1540 q-40 -6 -36 26 q4 22 42 22" stroke="#8A3A24" strokeWidth={12} fill="none" />{[560, 640, 920].map((x) => <path key={x} d={`M${x - 26} 1590 h52 l-8 42 h-36Z`} fill="#F4F1EA" stroke={LINE} strokeWidth={4} />)}
      <path d="M120 1590 L420 1580 L450 1672 L110 1680Z" fill="#F4F6F8" stroke={LINE} strokeWidth={4} /><path d="M140 1640 q60 -40 130 -10 q60 10 150 -20 M180 1600 l30 60 M300 1596 l20 66" stroke="#3A70B8" strokeWidth={5} fill="none" />
      <g transform="translate(480 1650)">{[0, 1, 2].map((i) => <g key={i}><rect x={-60} y={-18 - i * 20} width={120} height={20} fill="#5AA0C8" stroke={LINE} strokeWidth={3} /><rect x={-12} y={-18 - i * 20} width={24} height={20} fill="#F4E8B0" /></g>)}</g>
    </g>
  );
};

/* ---------- BÃI VẬT LIỆU (xe) · BẾN CÁT (ben) ---------- đứng y≈1800 */
export const QuanTranhBai: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ben = has("ben");
  return (
    <g>
      <defs><linearGradient id={ben ? "qtBb" : "qtBd"} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={ben ? "#8A9AA8" : "#6CB0E0"} /><stop offset="100%" stopColor={ben ? "#D8D0BC" : "#F4ECC8"} /></linearGradient></defs>
      <rect width={W} height={1200} fill={`url(#${ben ? "qtBb" : "qtBd"})`} />{[0, 1, 2].map((i) => <path key={i} d={`M${((i * 420 + f * 0.5) % 1500) - 260} ${260 + i * 110} q70 -56 150 -20 q80 -50 150 8 q60 0 60 30 h-360Z`} fill="#fff" opacity={0.7} />)}
      {ben ? (
        <g>
          <path d="M0 860 Q300 820 620 850 Q880 820 1080 860 V940 H0Z" fill="#7A8A78" /><Song y={910} h={560} c1="#A8A48C" c2="#6A6A5A" vet="#F8F4E0" n={26} />
          {/* sà lan cát */}
          <g transform={`translate(0 ${Math.sin(f / 20) * 6})`}><path d="M300 1020 L1140 1020 L1140 1200 L380 1200Z" fill="#7A3A2A" stroke={LINE} strokeWidth={8} /><path d="M400 1020 Q600 820 760 980 Q900 800 1120 1020Z" fill="#E0C080" stroke={LINE} strokeWidth={6} /><path d="M330 1060 h800" stroke="#D8A070" strokeWidth={9} /><circle cx={420} cy={1120} r={34} fill="#1A1A1E" stroke="#4A4A50" strokeWidth={9} /><circle cx={700} cy={1120} r={34} fill="#1A1A1E" stroke="#4A4A50" strokeWidth={9} /></g>
          <path d="M-40 1380 Q240 1300 560 1340 Q880 1310 1120 1370 V1920 H-40Z" fill="#D8BC84" stroke={LINE} strokeWidth={6} /><path d="M520 1240 L760 1160 L790 1190 L560 1380Z" fill="#8A6A44" stroke={LINE} strokeWidth={6} />
          <path d="M-60 1560 Q120 1180 330 1500 Q420 1620 460 1660 H-60Z" fill="#E8CC90" stroke={LINE} strokeWidth={6} /><path d="M150 1330 L210 1140" stroke="#7A5436" strokeWidth={16} /><path d="M120 1320 q40 -20 70 10 l-14 70 q-40 10 -60 -20Z" fill="#8A949C" stroke={LINE} strokeWidth={5} />
          <g transform="translate(860 1640)"><path d="M-120 0 Q0 60 120 0 L90 100 Q0 130 -90 100Z" fill="#A8824A" stroke={LINE} strokeWidth={6} /><path d="M-110 6 Q0 -90 110 6 Q0 56 -110 6Z" fill="#E8CC90" stroke={LINE} strokeWidth={5} /></g>
          <rect width={W} height={H} fill="#3A4A58" opacity={0.14} />
        </g>
      ) : (
        <g>
          <path d="M0 1160 Q200 900 380 1100 Q560 820 760 1060 Q900 900 1080 1120 V1260 H0Z" fill="#E8CC88" stroke={LINE} strokeWidth={6} /><path d="M380 1100 Q560 820 760 1060 Q640 1010 560 1120Z" fill="#CFAE6A" />
          <rect x={110} y={420} width={860} height={150} rx={10} fill="#1E5A9A" stroke={LINE} strokeWidth={8} /><text x={540} y={486} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#FFF6D0">KHANG THỊNH</text><text x={540} y={540} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#FFE080">CÁT · ĐÁ · XI MĂNG · SẮT THÉP</text><path d="M190 570 V1200 M890 570 V1200" stroke="#5A6A78" strokeWidth={20} />
          {/* xe ben */}
          <g transform={`translate(${Math.sin(f / 3) * 1.5} 0)`}><path d="M520 960 L1060 900 L1100 1180 L540 1200Z" fill="#D8782A" stroke={LINE} strokeWidth={8} /><path d="M540 940 Q760 800 1040 886 L1050 906 L530 964Z" fill="#E8CC88" stroke={LINE} strokeWidth={6} /><path d="M330 1200 V1010 Q340 960 400 956 H520 V1200Z" fill="#E8E4D8" stroke={LINE} strokeWidth={8} /><path d="M352 1070 V1016 Q360 986 400 984 H470 V1070Z" fill="#7CB0D0" stroke={LINE} strokeWidth={6} /><rect x={320} y={1190} width={780} height={40} fill="#2A2A30" stroke={LINE} strokeWidth={6} />{[420, 760, 940].map((x) => <g key={x}><circle cx={x} cy={1250} r={72} fill="#1C1C22" stroke={LINE} strokeWidth={8} /><circle cx={x} cy={1250} r={32} fill="#A8AEB4" stroke={LINE} strokeWidth={6} /></g>)}</g>
          <path d="M0 1300 H1080 V1920 H0Z" fill="#C8A878" />{Array.from({ length: 18 }).map((_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={1360 + rnd(i, 2) * 520} rx={16 + rnd(i, 3) * 30} ry={8} fill="#A88656" opacity={0.7} />)}
          {[0, 1, 2].map((r) => Array.from({ length: 4 - r }).map((_, i) => <path key={`${r}${i}`} d={`M${-10 + i * 120 + r * 60} ${1480 - r * 64} q56 -18 112 0 v56 q-56 16 -112 0Z`} fill="#C8CCD0" stroke={LINE} strokeWidth={5} />))}
        </g>
      )}
    </g>
  );
};

/* ---------- BỂ NƯỚC SÂN NHÀ KHANG ---------- người đứng sau bể x≈.42 y≈1760 (bể che chân bằng tiền cảnh quanTranhBeTruoc) */
export const QuanTranhBe: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#B8C4C4" /><rect y={0} width={W} height={1240} fill="#D8C8A4" />{Array.from({ length: 9 }).map((_, r) => Array.from({ length: 8 }).map((_, i) => <rect key={`${r}${i}`} x={i * 150 - (r % 2) * 75} y={r * 138} width={144} height={132} fill="none" stroke="#C4B28A" strokeWidth={5} />))}
      {/* cửa nhôm nhà giàu, dây phơi */}
      <rect x={650} y={360} width={330} height={880} fill="#8AA8B4" stroke={LINE} strokeWidth={10} /><path d="M815 360 V1240" stroke={LINE} strokeWidth={10} /><VanTay x={790} y={760} s={1.1} r={12} /><VanTay x={846} y={900} s={0.95} r={-18} /><VanTay x={720} y={1010} s={0.9} r={30} />
      <path d="M0 330 Q320 400 660 320" stroke="#4A4A50" strokeWidth={5} fill="none" /><path d={`M110 352 l150 12 q${Math.sin(f / 16) * 8} 130 -6 220 l-140 -8 q6 -120 -4 -224Z`} fill="#F4F1EA" stroke={LINE} strokeWidth={5} /><VanTay x={190} y={470} s={1} r={-12} />
      <path d={`M380 372 l130 -8 q${Math.sin(f / 18) * 8} 120 4 200 l-128 8Z`} fill="#6A2030" stroke={LINE} strokeWidth={5} />
      <rect y={1240} width={W} height={680} fill="#A89C8A" />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${1290 + i * 110} H1080`} stroke="#8E826E" strokeWidth={5} />)}{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${540 + (i - 3.5) * 180} 1240 L${540 + (i - 3.5) * 340} 1920`} stroke="#8E826E" strokeWidth={5} />)}
      <path d="M60 1240 Q40 1060 110 1040 Q180 1060 160 1240Z" fill="#8A5A38" stroke={LINE} strokeWidth={6} />{[-40, -10, 24, 54].map((k, i) => <path key={k} d={`M110 1050 q${k} -90 ${k * 2} -150`} stroke="#4A7A42" strokeWidth={14} fill="none" strokeLinecap="round" opacity={1 - i * 0.08} />)}
    </g>
  );
};

/* ---------- SÂN ĐỀN VEN SÔNG (thầy Quyền quét sân) ---------- đứng y≈1760 */
export const QuanTranhDen: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="qtDn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8CB8D8" /><stop offset="100%" stopColor="#FBE4BC" /></linearGradient></defs>
      <rect width={W} height={1200} fill="url(#qtDn)" /><Quang x={860} y={520} r={560} c="#FFF0C0" k={0.8} />
      <Song y={960} h={300} c1="#B8D0C4" c2="#7AA09A" vet="#FFFBE8" n={16} /><path d="M0 930 Q240 890 500 924 Q800 880 1080 930 V980 H0Z" fill="#8AA888" />
      {/* đền ba gian nhỏ */}
      <path d="M60 1180 L760 1180 L800 1270 L20 1270Z" fill="#A89C88" stroke={LINE} strokeWidth={6} /><rect x={110} y={800} width={600} height={382} fill="#A83A2A" stroke={LINE} strokeWidth={7} />{[0, 1, 2].map((i) => <g key={i}><rect x={146 + i * 184} y={860} width={160} height={322} fill={i === 1 ? "#3A1612" : "#6A2A1C"} stroke={LINE} strokeWidth={6} />{i === 1 ? <g><Quang x={410} y={1040} r={170} c="#FFB050" k={0.8} /><rect x={370} y={1060} width={80} height={60} fill={VANG} stroke={LINE} strokeWidth={4} /><Khoi x={410} y={1050} h={180} o={0.4} /></g> : [1, 2, 3].map((k) => <path key={k} d={`M${146 + i * 184 + k * 40} 860 v322`} stroke={LINE} strokeWidth={5} />)}</g>)}
      <path d="M20 820 Q90 800 140 690 L210 600 L610 600 L680 690 Q730 800 800 820 Q410 790 20 820Z" fill="#8A4A34" stroke={LINE} strokeWidth={8} /><path d="M20 820 q-30 -10 -34 -46 M800 820 q30 -10 34 -46 M204 602 H616" stroke="#C87A54" strokeWidth={18} fill="none" strokeLinecap="round" />{Array.from({ length: 5 }).map((_, r) => <path key={r} d={`M${190 - r * 28} ${640 + r * 34} ${Array.from({ length: 18 + r * 2 }).map(() => "q14 18 26 0").join(" ")}`} stroke="#5E2C20" strokeWidth={4} fill="none" />)}<circle cx={410} cy={566} r={26} fill={VANG} stroke={LINE} strokeWidth={5} /><path d="M380 590 q-60 10 -100 -24 M440 590 q60 10 100 -24" stroke={VANG} strokeWidth={13} fill="none" strokeLinecap="round" />
      <rect x={300} y={812} width={220} height={52} fill="#7A1A14" stroke={VANG} strokeWidth={6} /><text x={410} y={850} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={VANG}>LINH TỪ</text>
      {/* cây đa */}
      <path d="M880 1280 Q850 1000 900 760 Q940 640 1100 560 V1280Z" fill="#6A5240" stroke={LINE} strokeWidth={7} /><path d="M900 900 Q890 1100 910 1270 M960 760 Q950 1000 980 1270" stroke="#4A382A" strokeWidth={10} fill="none" />{Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={680 + rnd(i) * 420} cy={340 + rnd(i, 2) * 330 + Math.sin(f / 24 + i) * 5} rx={110} ry={70} fill={["#4E8044", "#5E9450", "#3E6E3A"][i % 3]} opacity={0.95} />)}
      <rect y={1268} width={W} height={652} fill="#C8A884" />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M0 ${1320 + i * 92} H1080`} stroke="#AC8C68" strokeWidth={5} />)}{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${540 + (i - 4) * 150} 1268 L${540 + (i - 4) * 320} 1920`} stroke="#AC8C68" strokeWidth={5} />)}
      {Array.from({ length: 26 }).map((_, i) => { const fall = i < 8, t = ((f * 0.8 + i * 37) % 260) / 260; return <path key={i} transform={`translate(${fall ? 700 + rnd(i) * 360 - t * 160 + Math.sin(f / 14 + i) * 24 : rnd(i) * 1060} ${fall ? 600 + t * 1100 : 1420 + rnd(i, 2) * 460}) rotate(${fall ? f * 3 + i * 40 : i * 57})`} d="M-18 0 Q0 -14 18 0 Q0 14 -18 0Z" fill={["#D8902A", "#C0602A", "#A8A03A"][i % 3]} stroke={LINE} strokeWidth={2.5} />; })}
      <path d="M700 1800 q60 -70 170 -50 q90 10 130 70Z" fill="#B8742A" stroke={LINE} strokeWidth={5} />
      {/* thùng máy quay cất xó */}
      <g transform="translate(120 1500)"><rect x={-80} y={-90} width={170} height={110} fill="#B89060" stroke={LINE} strokeWidth={6} /><path d="M-80 -90 l-30 -40 M90 -90 l36 -34" stroke={LINE} strokeWidth={6} /><circle cx={0} cy={-110} r={40} fill="none" stroke="#F4F1EA" strokeWidth={14} /><rect x={30} y={-150} width={36} height={66} rx={6} fill="#1A1A22" stroke={LINE} strokeWidth={4} /></g>
    </g>
  );
};

/* ---------- PHÒNG LÀM VIỆC Ở XÃ ---------- cán bộ ngồi sau bàn x≈.8 y≈1560 */
export const QuanTranhXa: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#DCE4D4" /><rect y={820} width={W} height={440} fill="#A8C4A8" /><rect y={814} width={W} height={12} fill="#7A9A7A" /><rect y={1260} width={W} height={660} fill="#B8B0A0" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${540 + (i - 3.5) * 170} 1260 L${540 + (i - 3.5) * 340} 1920`} stroke="#9C9484" strokeWidth={5} />)}
      <rect x={130} y={300} width={820} height={110} rx={8} fill="#B8281E" stroke={LINE} strokeWidth={6} /><text x={540} y={374} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#FFE070">BỘ PHẬN MỘT CỬA</text>
      <rect x={50} y={480} width={260} height={780} fill="#8A9AA4" stroke={LINE} strokeWidth={8} />{[0, 1, 2, 3].map((r) => <g key={r}><rect x={72} y={504 + r * 188} width={216} height={168} fill="#C8D4DC" stroke={LINE} strokeWidth={4} />{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={82 + i * 34} y={526 + r * 188} width={28} height={142} fill={["#3A6A9A", "#B8483A", "#D8B050"][(i + r) % 3]} stroke={LINE} strokeWidth={3} />)}</g>)}
      <rect x={400} y={500} width={280} height={300} fill="#CFE8F0" stroke={LINE} strokeWidth={10} /><Quang x={540} y={640} r={380} c="#FFF8D8" k={0.6} /><path d="M540 500 V800 M400 650 H680" stroke={LINE} strokeWidth={7} /><path d="M410 790 q40 -120 80 -50 q50 -90 100 0 q40 -60 80 50Z" fill="#7AA87A" opacity={0.8} />
      <circle cx={860} cy={590} r={72} fill="#F8F6EC" stroke={LINE} strokeWidth={8} /><path d={`M860 590 V540 M860 590 l${34} 12`} stroke={LINE} strokeWidth={8} strokeLinecap="round" /><g transform={`translate(860 470)`} />
      <path d="M540 0 V92" stroke={LINE} strokeWidth={12} /><g transform={`translate(540 96) scale(1 0.3) rotate(${f * 14})`}>{[0, 120, 240].map((a) => <rect key={a} x={-14} y={0} width={28} height={190} rx={12} fill="#E8E8E0" stroke={LINE} strokeWidth={3} transform={`rotate(${a})`} opacity={0.6} />)}</g>
    </g>
  );
};

/* ================= TIỀN CẢNH (front) ================= */
export const quanTranhFront: Record<string, React.FC> = {
  /** lưng họ hàng quỳ, khăn tang trắng, vái */
  quanTranhHo: () => {
    const f = useCurrentFrame();
    return (
      <g>
        {[[70, 1900, 1.25, "#2E3448"], [300, 1960, 1.4, "#4A2A34"], [555, 1990, 1.5, "#2A3A34"], [800, 1960, 1.4, "#3E3048"], [1020, 1900, 1.25, "#4A3A28"]].map(([x, y, s, c], i) => (
          <g key={i} transform={`translate(${x} ${Number(y) + Math.sin(f / 15 + i * 1.3) * 9}) scale(${s})`}>
            <path d="M-92 80 Q-96 -60 -34 -84 L34 -84 Q96 -60 92 80Z" fill={c as string} stroke="#0E0A12" strokeWidth={5} /><path d="M-60 -40 Q-64 20 -70 80 M60 -40 Q64 20 70 80" stroke="#000" strokeWidth={5} opacity={0.3} fill="none" />
            <circle cx={0} cy={-128} r={54} fill={i === 1 ? "#A8A4A0" : "#17131A"} stroke="#0E0A12" strokeWidth={5} />{i % 2 === 1 && <circle cx={0} cy={-180} r={20} fill={i === 1 ? "#A8A4A0" : "#17131A"} stroke="#0E0A12" strokeWidth={4} />}
            <path d="M-55 -142 Q0 -158 55 -142 L54 -122 Q0 -138 -54 -122Z" fill="#EDE8DC" stroke="#0E0A12" strokeWidth={3.5} /><path d={`M-8 -132 q-12 50 ${-20 + Math.sin(f / 13 + i) * 4} 104 l17 2 q6 -56 14 -106Z M8 -132 q10 46 ${18 + Math.sin(f / 13 + i) * 4} 92 l-16 4 q-8 -50 -10 -96Z`} fill="#EDE8DC" stroke="#0E0A12" strokeWidth={3.5} />
          </g>
        ))}
        <rect y={1500} width={W} height={420} fill="url(#qtHoToi)" /><defs><linearGradient id="qtHoToi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#08060C" stopOpacity={0} /><stop offset="100%" stopColor="#08060C" stopOpacity={0.6} /></linearGradient></defs>
      </g>
    );
  },
  /** điện thoại giơ lên quay ở mép dưới */
  quanTranhMay: () => {
    const f = useCurrentFrame();
    return <g>{[180, 900].map((x, i) => <g key={x} transform={`translate(${x} ${1560 + Math.sin(f / 13 + i) * 8}) rotate(${i ? 5 : -6})`}><path d="M-30 110 Q-40 260 -10 420 L60 420 Q70 240 44 110Z" fill="#D8A888" stroke={LINE} strokeWidth={5} /><rect x={-70} y={-120} width={140} height={250} rx={18} fill="#14141C" stroke={LINE} strokeWidth={6} /><rect x={-58} y={-104} width={116} height={216} fill="#1E3A6A" /><Quang x={0} y={0} r={200} c="#9CC8FF" k={0.3} /><path d="M-22 104 Q-30 10 0 4 Q30 10 22 104Z" fill={LAM_L} /><circle cx={0} cy={-26} r={22} fill="#F6DCC6" /><path d="M-24 -34 q24 -30 48 0Z" fill={LAM} /><circle cx={-40} cy={-86} r={9} fill="#E8302A" /></g>)}</g>;
  },
  /** giao diện phát trực tiếp */
  quanTranhLive: () => {
    const f = useCurrentFrame();
    return (
      <g fontFamily={FONT}>
        <rect x={36} y={170} width={1008} height={1640} rx={60} fill="none" stroke="#101018" strokeWidth={40} /><rect x={58} y={192} width={964} height={1596} rx={44} fill="none" stroke="#F4F4F8" strokeWidth={4} opacity={0.5} />
        <g transform="translate(0 1440)"><rect x={96} y={236} width={196} height={66} rx={14} fill="#E8302A" /><circle cx={130} cy={269} r={11} fill="#fff" /><text x={154} y={284} fontSize={38} fontWeight={900} fill="#fff">LIVE</text>
        <rect x={310} y={236} width={330} height={66} rx={14} fill="#000" opacity={0.6} /><text x={334} y={283} fontSize={36} fontWeight={700} fill="#fff">{(48210 + f * 7).toLocaleString("vi-VN")} xem</text></g>
        {Array.from({ length: 11 }).map((_, i) => { const t = ((f * 1.6 + i * 17) % 120) / 120; return <path key={i} transform={`translate(${930 + Math.sin(f / 9 + i * 2) * 44} ${1500 - t * 900}) scale(${0.8 + rnd(i) * 0.9})`} d="M0 20 Q-44 -12 -24 -34 Q-8 -46 0 -22 Q8 -46 24 -34 Q44 -12 0 20Z" fill={["#FF4A6A", "#FF8AA0", "#FFC040"][i % 3]} opacity={1 - t} />; })}
      </g>
    );
  },
  /** trong nhà tối, khung nhìn qua cửa: mép tối và hai cột đèn ấm */
  quanTranhCuaToi: () => (
    <g><defs><radialGradient id="qtCT" cx="50%" cy="52%" r="62%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#040208" stopOpacity={0.8} /></radialGradient></defs><rect width={W} height={H} fill="url(#qtCT)" /></g>
  ),
  /** thành bể nước đầy dấu tay, che chân người */
  quanTranhBeTruoc: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <path d="M-40 1420 L1000 1420 L1060 1520 L-40 1520Z" fill="#C8CCC4" stroke={LINE} strokeWidth={8} /><path d="M20 1438 L966 1438 L1000 1500 L0 1500Z" fill="#5AA0B8" stroke={LINE} strokeWidth={5} />{[0, 1, 2].map((i) => { const t = ((f + i * 18) % 54) / 54; return <ellipse key={i} cx={470} cy={1466} rx={30 + t * 260} ry={6 + t * 22} fill="none" stroke="#E8FAFF" strokeWidth={5} opacity={1 - t} />; })}
        <rect x={-40} y={1520} width={1100} height={440} fill="#A8ACA0" stroke={LINE} strokeWidth={8} />{[0, 1, 2].map((r) => <path key={r} d={`M-40 ${1620 + r * 100} H1060`} stroke="#8A8E84" strokeWidth={5} />)}
        {[[120, 1600, 1.5, 14], [290, 1720, 1.35, -20], [480, 1610, 1.5, 4], [660, 1740, 1.4, 24], [830, 1620, 1.5, -10], [960, 1770, 1.3, 16], [150, 1800, 1.2, -8], [560, 1850, 1.2, 12]].map(([x, y, s, r], i) => <VanTay key={i} x={x} y={y} s={s} r={r} />)}
        <g transform="translate(800 1420)"><rect x={-60} y={-46} width={120} height={50} rx={12} fill="#E8D070" stroke={LINE} strokeWidth={5} /><path d="M-30 -22 h60" stroke="#B89A3A" strokeWidth={6} /></g><g transform="translate(930 1420)"><rect x={-44} y={-150} width={100} height={154} rx={10} fill="#C0302A" stroke={LINE} strokeWidth={6} /><rect x={-20} y={-184} width={36} height={36} fill="#8A1C18" stroke={LINE} strokeWidth={5} /><text x={6} y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FFE8B0">XĂNG</text></g>
      </g>
    );
  },
  /** bàn cán bộ xã che nửa dưới */
  quanTranhBanXa: () => <g><path d="M540 1430 H1120 V1520 H500Z" fill="#B8864E" stroke={LINE} strokeWidth={7} /><rect x={520} y={1520} width={600} height={420} fill="#8A5E34" stroke={LINE} strokeWidth={7} /><g transform="translate(700 1470) rotate(-4)"><path d="M-110 -30 L90 -34 L110 30 L-120 34Z" fill="#FBF6E4" stroke={LINE} strokeWidth={4} /><path d="M-84 -14 h150 M-86 2 h150 M-90 18 h80" stroke="#6A6474" strokeWidth={4} /><g transform="translate(70 12) scale(0.45)"><VanTay x={0} y={0} /></g></g><rect x={950} y={1360} width={84} height={74} rx={6} fill="#E8EEF4" stroke={LINE} strokeWidth={5} /></g>,
};
