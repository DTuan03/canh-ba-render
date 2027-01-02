import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { Character, type CharacterLook, type Expression, type Pose } from "./Character";
import { AnhCuu, AnhTron, BongCuc, Chu, di, KhungAnh, NGA, nhip, PHONG, ToTien, useMa, VIEN, XANH } from "./KhongThayDo";
import { CanKhongThay, CAN_KT_VARIANTS } from "./SceneryKhongThayCan";
import NGUOI from "./khongThayNguoi.json";

/* "Không có thầy nào cả" (15/12/2026): Hà Đông, đền ven sông Đáy, phố huyện, phía Nam (nơi chốn dựng).
 * Bối cảnh của tập: khongThayPhong (phòng trọ ba người, gác xép), khongThayGac, khongThayBan (bàn ba ngăn, ánh sáng qua khe),
 * khongThayBaMat, khongThayMatNa, khongThayNganHang, khongThayNha (ngõ cúc vàng), khongThayNgo (hồi tưởng ông Cửu), khongThayTho, khongThayKhai, khongThayQuan, khongThayNam, khongThayCan (cận). */

const useHas = (v: string) => (k: string) => v.split(/\s+/).includes(k);
type Vai = keyof typeof NGUOI;

/* nhân vật vẽ sẵn trong nền (ngủ, nhìn từ dưới lên…). (x,y) = giữa hai bàn chân, xoay quanh điểm ấy */
export const Nguoi: React.FC<{ ai: Vai; x: number; y: number; size: number; ve?: Expression; dang?: Pose; xoay?: number; flip?: boolean; toi?: number; seed?: number; them?: Partial<CharacterLook>; back?: boolean }> = ({ ai, x, y, size, ve = "neutral", dang = "idle", xoay = 0, flip, toi = 1, seed = 0, them, back }) => (
  <g transform={`rotate(${xoay} ${x} ${y})`} style={toi < 1 ? { filter: `brightness(${toi}) saturate(0.85)` } : undefined}>
    <svg x={x - size / 4} y={y - size} width={size / 2} height={size} style={{ overflow: "visible" }}>
      <Character look={{ ...(NGUOI[ai] as unknown as CharacterLook), ...them }} expression={ve} pose={dang} flip={flip} seed={seed} back={back} />
    </svg>
  </g>
);

/* người ngủ nằm ngang đắp chăn: (x,y) = chân; đầu về bên trái (hoặc phải khi phai) */
export const Ngu: React.FC<{ ai: Vai; x: number; y: number; size: number; phai?: boolean; chan: string; toi?: number; seed?: number; yen?: boolean }> = ({ ai, x, y, size, phai, chan, toi = 0.7, seed = 0, yen }) => {
  const f = useCurrentFrame();
  const k = size / 400, d = phai ? 1 : -1, tho = Math.sin(f / 24 + seed) * 4;
  return (
    <g>
      <ellipse cx={x + d * 330 * k} cy={y + 50 * k} rx={96 * k} ry={34 * k} fill="#C9C2D2" stroke={VIEN} strokeWidth={4} style={toi < 1 ? { filter: `brightness(${toi})` } : undefined} />
      <Nguoi ai={ai} x={x} y={y} size={size} xoay={d * 90} toi={toi} seed={seed} them={{ ngu: true }} />
      <path d={`M${x + d * 252 * k} ${y - 66 * k - tho} Q${x + d * 130 * k} ${y - 92 * k - tho} ${x - d * 20 * k} ${y - 50 * k} L${x - d * 34 * k} ${y + 62 * k} L${x + d * 246 * k} ${y + 66 * k} Q${x + d * 262 * k} ${y} ${x + d * 252 * k} ${y - 66 * k - tho}Z`} fill={chan} stroke={VIEN} strokeWidth={4} style={toi < 1 ? { filter: `brightness(${toi})` } : undefined} />
      {[0.2, 0.45, 0.7].map((t) => <path key={t} d={`M${x + d * 240 * k * t} ${y - 70 * k} q${d * 14 * k} ${60 * k} ${d * 2} ${126 * k}`} stroke="#00000040" strokeWidth={4} fill="none" />)}
      {!yen && null}
    </g>
  );
};

const Quang: React.FC<{ x: number; y: number; rx: number; ry?: number; c?: string; o?: number; dap?: number }> = ({ x, y, rx, ry, c = "#63DDE6", o = 0.6, dap = 0.05 }) => {
  const f = useCurrentFrame();
  const id = useMa();
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs><radialGradient id={`g${id}`}><stop offset="0%" stopColor={c} stopOpacity={0.75} /><stop offset="40%" stopColor={c} stopOpacity={0.28} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={`url(#g${id})`} opacity={o + dap * Math.sin(f / 9)} />
    </g>
  );
};

/* ---------- PHÒNG TRỌ BA NGƯỜI ---------- */
const Phong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const t = (ngay: string, toi: string) => (dem ? toi : ngay);
  const ho = has("ho");
  const goc = has("gocMay") ? "translate(-30 -620) scale(1.6)" : has("gocCua") ? "translate(-810 -760) scale(1.75)" : has("gocBang") ? "translate(-385 -600) scale(1.85)" : undefined;
  return (
    <g transform={goc}>
      <rect width={W} height={H} fill={t("#8FB3A6", "#17262C")} />
      {/* tường ve xanh loang, chân tường ố */}
      <rect y={330} width={W} height={930} fill={t("#93B8A8", "#1C3036")} />
      <path d={`M0 1010 Q180 980 330 1030 Q560 1080 760 1010 Q930 970 1080 1020 L1080 1260 L0 1260Z`} fill={t("#7C9E90", "#16272C")} />
      {[[140, 900, 70], [500, 860, 46], [960, 500, 60]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.5} fill={t("#C9CDB4", "#22373B")} opacity={0.6} />)}
      {/* cửa sổ song sắt: ngõ hẹp, nhà đối diện, dây điện */}
      <rect x={50} y={450} width={280} height={370} fill={t("#CFE3EA", "#0A141F")} stroke={VIEN} strokeWidth={8} />
      <rect x={58} y={560} width={150} height={252} fill={t("#D9BFA0", "#131E2A")} />
      {[0, 1].map((i) => <rect key={i} x={80 + i * 62} y={600 + i * 90} width={42} height={54} fill={t("#7E97A4", i ? "#C9A24A" : "#1B2836")} stroke={VIEN} strokeWidth={3} />)}
      <path d="M58 500 Q190 560 322 490 M58 530 Q190 590 322 524 M58 516 Q200 600 322 508" stroke={t("#2A2A30", "#05090E")} strokeWidth={4} fill="none" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={106 + i * 56} y1={450} x2={106 + i * 56} y2={820} stroke={t("#5A6A70", "#0C1216")} strokeWidth={9} />)}
      <line x1={50} y1={640} x2={330} y2={640} stroke={t("#5A6A70", "#0C1216")} strokeWidth={9} />
      {!dem && <path d="M60 820 L330 820 L640 1500 L250 1500Z" fill="#FFF2C0" opacity={0.2} />}
      {dem && <path d="M60 820 L330 820 L560 1440 L260 1440Z" fill="#8FB4E0" opacity={0.09} />}
      {/* bảng chia ca bằng bìa các-tông */}
      {(has("chiaCa") || has("xeMy")) && (
        <g transform="translate(490 700) rotate(-2) scale(.86)">
          <rect x={-170} y={-150} width={340} height={318} fill={t("#CDA06C", "#5B4A38")} stroke={VIEN} strokeWidth={5} />
          <path d="M-60 -164 l120 0 l-6 34 l-108 0Z" fill={t("#E8E2C8", "#7C7868")} opacity={0.85} />
          <Chu x={0} y={-86} s={44} w={800} giua c={t("#5A2A16", "#D6C6A4")}>CHIA CA</Chu>
          {[["KIÊN", "18h"], ["MY", "22h"], ["ĐẠT", "2h"]].map(([ten, gio], i) => (
            <g key={ten} transform={`translate(0 ${-16 + i * 70})`}>
              <line x1={-140} y1={-44} x2={140} y2={-44} stroke={t("#8A5A34", "#8A745A")} strokeWidth={3} />
              {has("xeMy") && i === 1 ? (
                <path d="M-160 -42 L170 -42 L160 -20 L172 2 L158 22 L-150 22 L-164 4 L-150 -18Z" fill={t("#93B8A8", "#1C3036")} stroke={VIEN} strokeWidth={4} />
              ) : (
                <g><Chu x={-132} y={4} s={44} w={800} c={t("#2A2028", "#E6DCC4")}>{ten}</Chu><Chu x={136} y={4} s={40} phai w={700} c={t("#A83226", "#E89A78")}>{gio}</Chu></g>
              )}
            </g>
          ))}
        </g>
      )}
      {!has("chiaCa") && !has("xeMy") && (
        <g transform="translate(488 662) rotate(1.5)">
          <rect x={-100} y={-120} width={200} height={240} fill={t("#F1ECDC", "#3C4A4C")} stroke={VIEN} strokeWidth={4} />
          <rect x={-100} y={-120} width={200} height={56} fill={t("#C23A2E", "#4E2A2A")} />
          <Chu x={0} y={-80} s={30} w={800} giua c={t("#fff", "#B8A8A0")}>THÁNG 9</Chu>
          <Chu x={0} y={62} s={110} w={900} giua c={t("#2A2028", "#8FA0A2")}>{has("muon") ? "28" : "12"}</Chu>
        </g>
      )}
      {/* cửa sắt bên phải */}
      <rect x={800} y={520} width={250} height={740} fill={t("#5C7F93", "#122028")} stroke={VIEN} strokeWidth={8} />
      {has("cuaMo") ? (
        <g>
          <rect x={812} y={532} width={226} height={728} fill="#F3E4BE" /><rect x={812} y={532} width={226} height={330} fill="#DDEBEA" />
          <path d="M812 900 L1038 860 L1038 1260 L812 1260Z" fill="#BFAE93" /><path d="M860 862 L860 720 L1000 690 L1000 862" fill="#D3A98A" stroke={VIEN} strokeWidth={4} />
          <path d="M812 532 L740 480 L740 1330 L812 1260Z" fill="#5C7F93" stroke={VIEN} strokeWidth={7} />
          <path d="M812 1260 L1038 1260 L980 1700 L520 1700Z" fill="#FFF2C0" opacity={0.3} />
        </g>
      ) : (
        <g>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={826 + (i % 2) * 104} y={550 + Math.floor(i / 2) * 340} width={92} height={300} fill="none" stroke={t("#3F6173", "#0B151B")} strokeWidth={6} />)}
          <circle cx={826} cy={900} r={12} fill={t("#D8C070", "#4E4A36")} stroke={VIEN} strokeWidth={3} />
        </g>
      )}
      {/* gác xép bê tông + dầm, lỗ lên gác, thang gỗ */}
      <rect width={W} height={330} fill={t("#A9AFA4", "#10191D")} />
      <rect y={286} width={W} height={50} fill={t("#7E857C", "#0A1114")} stroke={VIEN} strokeWidth={5} />
      <rect x={620} y={60} width={290} height={230} fill="#0B0D10" stroke={VIEN} strokeWidth={6} />
      <path d="M636 290 L650 150 L720 150 L724 110 L800 110 L806 180 L894 180 L894 290Z" fill={t("#2C2A2C", "#14161A")} />
      <g stroke={t("#8A5E36", "#2E2620")} strokeWidth={22} strokeLinecap="round">
        <line x1={664} y1={240} x2={612} y2={1290} /><line x1={806} y1={240} x2={776} y2={1290} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={658 - i * 6.4} y1={370 + i * 118} x2={800 - i * 3.5} y2={370 + i * 118} strokeWidth={17} />)}
      </g>
      {/* dây phơi: áo của cả ba */}
      <path d="M0 388 Q300 428 640 376" stroke={t("#E8E4D8", "#33454A")} strokeWidth={5} fill="none" />
      {[[110, "#B4343A"], [250, "#8DB0C8"], [392, "#B597D8"], [520, "#E6E0D0"]].filter(([x]) => !((has("xeMy") || has("muon")) && x === 392)).map(([x, c], i) => (
        <path key={i} d={`M${Number(x) - 48} ${404 + (i % 2) * 6} l26 -10 q22 14 44 0 l26 10 l16 40 l-24 10 l-4 ${72 + Math.sin(f / 22 + i) * 3} l-72 0 l-4 -70 l-24 -10Z`} fill={String(c)} stroke={VIEN} strokeWidth={4} style={dem ? { filter: "brightness(.34)" } : undefined} />
      ))}
      {/* đèn tuýp */}
      <rect x={360} y={338} width={220} height={18} rx={8} fill={t("#FFFFFF", "#3A4A50")} stroke={VIEN} strokeWidth={3} />
      {/* máy tính cũ trên thùng xốp */}
      <g style={dem ? { filter: "brightness(.42)" } : undefined}>
        <rect x={36} y={1088} width={330} height={190} fill="#E8E6DE" stroke={VIEN} strokeWidth={5} /><rect x={36} y={1088} width={330} height={36} fill="#CFCCC2" stroke={VIEN} strokeWidth={4} />
        <rect x={90} y={886} width={220} height={178} rx={12} fill="#C9C2B0" stroke={VIEN} strokeWidth={5} /><rect x={108} y={902} width={184} height={132} fill={dem ? "#1A2A34" : "#4C6E86"} stroke={VIEN} strokeWidth={4} />
        <path d="M170 1064 l60 0 l14 24 l-88 0Z" fill="#B0A996" stroke={VIEN} strokeWidth={4} />
        <path d="M120 930 l54 0 M120 952 l90 0 M120 974 l70 0" stroke="#BFD6E2" strokeWidth={6} opacity={0.7} />
        {/* hộp mì chất đống */}
        {[[860, 1180], [960, 1180], [900, 1108], [1000, 1108], [930, 1036]].map(([x, y], i) => (
          <g key={i}><rect x={x - 48} y={y} width={94} height={70} fill={["#E08A3A", "#D6503A", "#E8B83A", "#D6503A", "#E08A3A"][i]} stroke={VIEN} strokeWidth={4} /><Chu x={x - 1} y={y + 46} s={30} w={900} giua c="#FFF6DC">MÌ</Chu></g>
        ))}
        {/* ba lô, mũ bảo hiểm, bình nước */}
        <path d="M400 1270 Q392 1150 452 1146 Q512 1150 506 1270Z" fill="#3D5A46" stroke={VIEN} strokeWidth={5} /><rect x={420} y={1200} width={66} height={50} rx={8} fill="#547A60" stroke={VIEN} strokeWidth={4} />
        <path d="M536 1272 Q534 1206 594 1204 Q650 1208 648 1272Z" fill="#E9E4DA" stroke={VIEN} strokeWidth={5} /><path d="M540 1262 L650 1262" stroke="#B4343A" strokeWidth={10} />
      </g>
      {/* nền gạch hoa, chiếu */}
      <rect y={1260} width={W} height={660} fill={t("#C7A98C", "#1A2428")} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1276 + i * i * 14 + i * 22} x2={W} y2={1276 + i * i * 14 + i * 22} stroke="#00000028" strokeWidth={4} />)}
      {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={i * 108} y1={1260} x2={540 + (i * 108 - 540) * 1.9} y2={1920} stroke="#00000022" strokeWidth={4} />)}
      <path d="M110 1350 L970 1350 L1090 1860 L-10 1860Z" fill={t("#E2C583", "#3A3E34")} stroke={VIEN} strokeWidth={5} />
      <path d="M140 1370 L940 1370 L1046 1836 L34 1836Z" fill="none" stroke={t("#B8423A", "#4E3432")} strokeWidth={12} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={150 + i * 98} y1={1380} x2={60 + i * 120} y2={1830} stroke={t("#C9A860", "#31362E")} strokeWidth={5} />)}
      {/* nồi lẩu, đĩa, chai */}
      {has("lau") && (
        <g>
          <Quang x={540} y={1500} rx={420} ry={330} c="#FFB45A" o={0.5} />
          <ellipse cx={540} cy={1590} rx={330} ry={84} fill="#8E949A" stroke={VIEN} strokeWidth={6} />
          <path d="M390 1500 L690 1500 L662 1596 Q540 1640 418 1596Z" fill="#B9BFC4" stroke={VIEN} strokeWidth={6} /><ellipse cx={540} cy={1500} rx={150} ry={40} fill="#C2421E" stroke={VIEN} strokeWidth={6} />
          {[[-70, 4, "#5EA04A"], [-20, -10, "#F2D9B0"], [40, 6, "#E88A5A"], [84, -6, "#5EA04A"], [8, 14, "#F6E7C8"]].map(([dx, dy, c], i) => <ellipse key={i} cx={540 + Number(dx)} cy={1500 + Number(dy) + Math.sin(f / 5 + i) * 3} rx={24} ry={10} fill={String(c)} stroke={VIEN} strokeWidth={2.5} />)}
          {[0, 1, 2, 3].map((i) => { const k = ((f + i * 26) % 104) / 104; return <ellipse key={i} cx={480 + i * 40 + Math.sin(f / 13 + i) * 18} cy={1470 - k * 330} rx={26 + k * 44} ry={22 + k * 30} fill="#FFF" opacity={0.3 * (1 - k)} />; })}
          {[[300, 1610, "#C8423A"], [780, 1606, "#5EA04A"]].map(([x, y, c], i) => <g key={i}><ellipse cx={Number(x)} cy={Number(y)} rx={80} ry={26} fill="#F4F1EA" stroke={VIEN} strokeWidth={4} /><ellipse cx={Number(x)} cy={Number(y) - 8} rx={54} ry={16} fill={String(c)} stroke={VIEN} strokeWidth={3} /></g>)}
          {[[420, 1690, "#3E7A48"], [676, 1692, "#3E7A48"]].map(([x, y, c], i) => <g key={i}><rect x={Number(x) - 17} y={Number(y) - 110} width={34} height={110} rx={8} fill={String(c)} stroke={VIEN} strokeWidth={4} /><rect x={Number(x) - 8} y={Number(y) - 150} width={16} height={44} fill={String(c)} stroke={VIEN} strokeWidth={4} /></g>)}
          <ToTien x={230} y={1730} r={-14} /><ToTien x={296} y={1746} r={10} c="#C98A5A" /><ToTien x={830} y={1740} r={18} />
        </g>
      )}
      {/* người ngủ */}
      {has("nguKien") && <Ngu ai="kien" x={690} y={1452} size={520} chan="#5E7C9A" toi={dem ? 0.62 : 0.9} />}
      {has("nguMy") && <Ngu ai="my" x={500} y={1560} size={500} phai chan="#A86A86" toi={dem ? 0.62 : 0.9} seed={2} />}
      {has("nguDat") && <Ngu ai="dat" x={650} y={1700} size={540} chan="#7A5A46" toi={dem ? 0.62 : 0.9} seed={5} />}
      {/* điện thoại trên chiếu, tự sáng */}
      {has("may") && (
        <g transform="translate(846 1640) rotate(8)">
          <Quang x={0} y={-30} rx={520} ry={420} o={0.66} />
          <path d="M-74 -54 L74 -54 L92 66 L-92 66Z" fill="#17171D" stroke={VIEN} strokeWidth={6} strokeLinejoin="round" /><path d="M-64 -46 L64 -46 L79 56 L-79 56Z" fill="#BFF4F2" />
          <path d={`M-30 -18 l${30 + (f % 40)} 0`} stroke="#E8B860" strokeWidth={14} strokeLinecap="round" /><path d="M-46 14 l60 0" stroke={XANH} strokeWidth={14} strokeLinecap="round" />
        </g>
      )}
      {/* tin nhắn bay lên dày đặc */}
      {has("tin") && Array.from({ length: 18 }).map((_, i) => {
        const k = ((f * 1.6 + i * 41) % 740) / 740, c = i % 3 ? "#2FA7AB" : "#54686F", w = 110 + (i % 4) * 44;
        return <g key={i} opacity={Math.min(1, (1 - k) * 2.4) * 0.92}><rect x={70 + ((i * 227) % 820)} y={1480 - k * 1180} width={w} height={56} rx={28} fill={c} stroke={VIEN} strokeWidth={4} /><path d={`M${94 + ((i * 227) % 820)} ${1508 - k * 1180} l${w - 48} 0`} stroke="#E6F6F4" strokeWidth={8} strokeLinecap="round" /></g>;
      })}
      {has("tin") && [190, 540, 890].map((x) => <Quang key={x} x={x} y={1560} rx={300} ry={360} o={0.5} />)}
      {/* câu đầu tiên My gõ */}
      {has("cauDau") && (() => { const [a] = nhip("cauDau", [40]); const k = di(f, a, a + 12); return (
        <g opacity={k} transform={`translate(0 ${(1 - k) * 40})`}>
          <rect x={120} y={560} width={800} height={236} rx={52} fill={XANH} stroke={VIEN} strokeWidth={7} /><path d="M610 790 L700 866 L700 790Z" fill={XANH} stroke={VIEN} strokeWidth={7} strokeLinejoin="round" /><rect x={602} y={770} width={108} height={22} fill={XANH} />
          <Chu x={520} y={660} s={62} w={800} giua>Thầy chỉ giúp</Chu><Chu x={520} y={744} s={62} w={800} giua>người có duyên.</Chu>
        </g>); })()}
      {/* tiếng ho vẽ chữ */}
      {ho && [0, 1].map((i) => { const k = ((f + i * 34) % 68) / 68; return <g key={i} opacity={k < 0.1 ? k * 10 : 1 - k} transform={`translate(${330 + i * 60 + k * 40} ${1010 - i * 80 - k * 90}) rotate(${-8 + i * 10})`}><Chu x={0} y={0} s={66} w={900} c="#D8E4E6">khụ…</Chu></g>; })}
      {has("trangDiu") && <g><Quang x={300} y={900} rx={820} ry={900} c="#9CC0F0" o={0.34} dap={0.02} /></g>}
      {dem && !has("trangDiu") && <rect width={W} height={H} fill="#04090E" opacity={has("may") || has("tin") ? 0.1 : 0.2} />}
    </g>
  );
};

/* ---------- MÓC: điện thoại tiền cảnh tự gõ, người ngủ phía sau ---------- */
const Moc: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const chu = ["Đừng sợ.", "Tôi nghe đây."];
  const n = has("bia") ? 22 : Math.floor(di(f, 6, 96, 0, 22));
  const d1 = chu[0].slice(0, n), d2 = chu[1].slice(0, Math.max(0, n - chu[0].length));
  const phim = Math.floor(f / 4) * 7 % 24;
  return (
    <g transform={has("bia") ? "translate(0 -590)" : undefined}>
      {has("bia") && <rect y={1800} width={W} height={800} fill="#0B1418" />}
      <g transform="translate(0 -250)"><Phong variant="dem" /></g>
      <Ngu ai="kien" x={560} y={1180} size={560} chan="#5E7C9A" toi={0.62} />
      <Ngu ai="my" x={560} y={1200} size={540} phai chan="#A86A86" toi={0.62} seed={2} />
      {has("bia") && <Ngu ai="dat" x={860} y={1330} size={560} chan="#7A5A46" toi={0.66} seed={5} />}
      <Quang x={540} y={1440} rx={900} ry={760} o={0.82} />
      {/* máy nằm trên chiếu, nhìn xiên */}
      <g>
        <path d="M250 1400 Q254 1372 284 1372 L796 1372 Q826 1372 830 1400 L1010 1930 L70 1930Z" fill="#000" opacity={0.45} transform="translate(10 16)" />
        <path d="M250 1400 Q254 1372 284 1372 L796 1372 Q826 1372 830 1400 L1010 1930 L70 1930Z" fill="#17171D" stroke={VIEN} strokeWidth={9} />
        <path d="M278 1410 Q282 1394 300 1394 L780 1394 Q798 1394 802 1410 L968 1930 L112 1930Z" fill="#0F2026" />
        <g transform="translate(540 0)">
          <path d="M-244 1410 L244 1410 L262 1474 L-262 1474Z" fill="#1C3038" />
          <AnhTron x={-206} y={1441} r={25} />
          <Chu x={-166} y={1452} s={34} w={800}>Thầy Tâm An</Chu>
          <rect x={-190} y={1500} width={440} height={156} rx={34} fill={NGA} />
          <Chu x={-160} y={1566} s={54} w={800} c="#3A2A14">{d1}</Chu><Chu x={-160} y={1630} s={54} w={800} c="#3A2A14">{d2}</Chu>
          {f % 16 < 10 && <rect x={-156 + (n <= chu[0].length ? d1.length : d2.length) * 29} y={n <= chu[0].length ? 1522 : 1586} width={6} height={54} fill="#8A5A20" />}
          {[0, 1, 2].map((r) => Array.from({ length: 8 }).map((_, i) => { const an = phim === r * 8 + i && n < 22; const w = 72 + r * 7; return <rect key={`${r}${i}`} x={-w * 4 + i * w + 3} y={1690 + r * 64 + (an ? 5 : 0)} width={w - 7} height={54} rx={9} fill={an ? NGA : "#39525B"} stroke="#0A1418" strokeWidth={3} />; }))}
        </g>
      </g>
      
    </g>
  );
};

/* ---------- BA MẶT CÚI XUỐNG: nhìn từ chính cái điện thoại ---------- */
const BaMat: React.FC = () => {
  const f = useCurrentFrame();
  const q = f * 5;
  return (
    <g>
      <rect width={W} height={H} fill="#0C151A" />
      {/* trần gác xép nhìn ngược, quạt trần */}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${540 + (i - 2) * 90} 620 L${540 + (i - 2) * 420} -40`} stroke="#1B2A30" strokeWidth={20} />)}
      <path d="M300 300 L780 300 L980 1100 L100 1100Z" fill="none" stroke="#1B2A30" strokeWidth={14} />
      <g transform={`translate(540 470) rotate(${q})`}>{[0, 120, 240].map((r) => <path key={r} d="M0 -20 L230 -42 L246 22 L0 20Z" fill="#24363D" stroke="#0A1216" strokeWidth={5} transform={`rotate(${r})`} />)}</g>
      <circle cx={540} cy={470} r={36} fill="#34484F" stroke="#0A1216" strokeWidth={5} />
      <g style={{ filter: "brightness(.94) saturate(.7) hue-rotate(8deg)" }}>
        <Nguoi ai="kien" x={-160} y={1830} size={1500} xoay={24} ve="surprised" them={{ tham: true }} />
        <Nguoi ai="my" x={1240} y={1830} size={1500} xoay={-24} ve="surprised" seed={3} them={{ tham: true }} />
        <Nguoi ai="dat" x={540} y={2350} size={1560} ve="surprised" seed={6} them={{ tham: true }} />
      </g>
      <g style={{ mixBlendMode: "soft-light" }}><rect width={W} height={H} fill="#39E6EC" opacity={0.62} /></g>
      <Quang x={540} y={1960} rx={1150} ry={1250} o={0.72} />
      {/* viền máy: ta đang nằm trong màn hình */}
      <rect x={-20} y={-20} width={W + 40} height={H + 40} rx={110} fill="none" stroke="#050708" strokeWidth={90} />
    </g>
  );
};

/* ---------- BA ĐỨA GIƠ CÙNG MỘT KHUÔN MẶT ---------- */
const MatNa: React.FC = () => {
  const f = useCurrentFrame();
  const [a] = nhip("matNa", [70]);
  const vai: [Vai, number, number][] = [["kien", 210, 0], ["dat", 540, 10], ["my", 870, 20]];
  return (
    <g>
      <rect width={W} height={H} fill="#120F18" />
      <rect y={1480} width={W} height={440} fill="#1D1820" />
      {vai.map(([id, x, tre], i) => {
        const k = di(f, a + tre, a + tre + 16);
        return (
          <g key={id}>
            <path d={`M${x} -40 L${x - 190} 1600 L${x + 190} 1600Z`} fill="#5FD6E0" opacity={0.13} />
            <ellipse cx={x} cy={1600} rx={190} ry={46} fill="#5FD6E0" opacity={0.16} />
            <Nguoi ai={id} x={x} y={1610} size={700} seed={i * 3} ve={k > 0.6 ? (id === "dat" ? "happy" : "sad") : "neutral"} />
            <g transform={`translate(0 ${k * 330}) rotate(${k * (i - 1) * 9} ${x} 1240)`}>
              <line x1={x} y1={1130} x2={x} y2={1250} stroke="#C8A070" strokeWidth={16} /><line x1={x} y1={1130} x2={x} y2={1250} stroke={VIEN} strokeWidth={2} />
              <AnhTron x={x} y={1052} r={124} vien="#F0E4C0" />
              <circle cx={x} cy={1244} r={22} fill={["#E9C29C", "#D9A780", "#F4D8C2"][i]} stroke={VIEN} strokeWidth={5} />
            </g>
          </g>
        );
      })}
      <Chu x={540} y={560} s={58} w={800} giua c={NGA}>Thầy Tâm An</Chu>
      <Chu x={540} y={630} s={42} w={600} giua c="#8FB0B6">đang hoạt động</Chu>
      <circle cx={346} cy={616} r={12} fill="#5BD06A" />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={(i * 173) % W} cy={(1500 - ((f * 1.2 + i * 83) % 1500))} r={2.5 + (i % 3)} fill="#BFEFF2" opacity={0.3} />)}
    </g>
  );
};

/* ---------- GÁC XÉP ---------- */
const Gac: React.FC = () => {
  const f = useCurrentFrame();
  const id = useMa();
  return (
    <g>
      <defs><linearGradient id={`n${id}`} x1="0" y1="0" x2="0.6" y2="1"><stop offset="0%" stopColor="#FFF0BE" stopOpacity={0.75} /><stop offset="100%" stopColor="#FFE09A" stopOpacity={0} /></linearGradient></defs>
      <rect width={W} height={H} fill="#3C2C22" />
      {/* mái tôn dốc, xà gỗ */}
      <path d="M0 0 L1080 0 L1080 760 L0 250Z" fill="#6C5442" />
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={i * 92 - 40} y1={0} x2={i * 92 - 10} y2={236 + i * 46} stroke="#4C3A2E" strokeWidth={13} />)}
      <path d="M0 250 L1080 760 L1080 812 L0 300Z" fill="#8A5E3A" stroke={VIEN} strokeWidth={6} />
      <path d="M540 506 L540 1290" stroke="#7A5232" strokeWidth={46} /><path d="M517 498 L517 1290 M563 520 L563 1290" stroke={VIEN} strokeWidth={5} />
      {/* ô cửa tò vò hắt nắng */}
      <path d="M96 520 Q96 400 190 400 Q284 400 284 520 L284 700 L96 700Z" fill="#FFF3CC" stroke={VIEN} strokeWidth={8} /><path d="M190 400 L190 700 M96 560 L284 560" stroke={VIEN} strokeWidth={7} />
      {/* vách gỗ ván, mạng nhện */}
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={580 + i * 92} y1={560 + i * 44} x2={580 + i * 92} y2={1290} stroke="#2B1F18" strokeWidth={5} />)}
      <path d="M1080 820 Q960 860 900 1000 M1080 900 Q1010 910 960 1010 M1080 820 L930 1060 M1080 820 L1010 1080 M1010 830 Q1010 900 1070 930" stroke="#D8CDB8" strokeWidth={2.5} fill="none" opacity={0.6} />
      {/* sàn ván */}
      <path d="M0 1290 L1080 1290 L1080 1920 L0 1920Z" fill="#6E4C32" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${1310 + i * 96 + i * i * 4} L1080 ${1310 + i * 96 + i * i * 4}`} stroke="#4A3220" strokeWidth={6} />)}
      {/* đồ chủ cũ bỏ lại */}
      <rect x={610} y={1040} width={300} height={260} fill="#9A7448" stroke={VIEN} strokeWidth={6} /><path d="M610 1040 L660 990 L950 990 L910 1040Z" fill="#B48A58" stroke={VIEN} strokeWidth={6} /><rect x={640} y={1120} width={130} height={70} fill="#E8DCC0" stroke={VIEN} strokeWidth={4} transform="rotate(-3 700 1150)" />
      <g transform="translate(400 1180)"><path d="M-84 120 L-60 -40 L60 -40 L84 120Z" fill="#4A6A78" stroke={VIEN} strokeWidth={6} /><ellipse cy={-40} rx={60} ry={18} fill="#6C92A2" stroke={VIEN} strokeWidth={5} /><path d="M-56 -44 Q0 -130 56 -44" stroke={VIEN} strokeWidth={7} fill="none" /></g>
      <g transform="translate(990 1200) rotate(10)"><circle r={88} fill="none" stroke="#8A8A90" strokeWidth={12} /><circle r={88} fill="none" stroke={VIEN} strokeWidth={3} />{[0, 120, 240].map((r) => <ellipse key={r} cy={-44} rx={26} ry={42} fill="#7E98A0" stroke={VIEN} strokeWidth={4} transform={`rotate(${r})`} />)}<circle r={16} fill="#5A5A62" stroke={VIEN} strokeWidth={4} /></g>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={626 + (i % 2) * 12} y={958 - i * 34} width={230 - i * 16} height={34} fill={["#8A3A30", "#3E5E50", "#C9A05A", "#55506E"][i]} stroke={VIEN} strokeWidth={4} />)}
      {/* tấm ảnh trong góc, nắng chiếu đúng vào */}
      <KhungAnh x={800} y={1470} s={1.02} r={7} bui={0.9} />
      <path d="M150 1530 q60 -50 130 -10 q70 40 120 -6 l20 70 q-140 60 -290 10Z" fill="#8C8478" stroke={VIEN} strokeWidth={5} />
      {/* luồng nắng và bụi */}
      <path d="M96 420 L284 420 L1010 1560 L560 1680Z" fill={`url(#n${id})`} style={{ mixBlendMode: "screen" }} />
      {Array.from({ length: 60 }).map((_, i) => { const t = ((f * (0.5 + (i % 5) * 0.14) + i * 37) % 420) / 420; return <circle key={i} cx={180 + ((i * 97) % 760) + Math.sin(f / 22 + i) * 24} cy={560 + ((i * 61) % 900) - t * 190} r={2.5 + (i % 4) * 1.5} fill="#FFF2CC" opacity={0.75 * Math.sin(t * Math.PI)} />; })}
    </g>
  );
};

/* ---------- BÀN BA NGĂN, ĐÊM ---------- sáng rỉ qua khe ngăn kéo, nhịp theo ba tiếng tinh */
const Ban: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const tinh = has("tinh") ? nhip("tinhBan", [10, 34, 58]) : [];
  const moiNhip = tinh.reduce((a, t) => a + (f >= t ? Math.exp(-(f - t) / 13) : 0), 0);
  const sang = has("sangKhe") || has("tinh") ? Math.min(1.5, 0.5 + 0.08 * Math.sin(f / 8) + moiNhip) : 0;
  const t = (a: string, b: string) => (dem ? b : a);
  return (
    <g>
      <rect width={W} height={H} fill={t("#93B8A8", "#14242A")} />
      <path d="M0 0 L1080 0 L1080 150 L0 150Z" fill={t("#7E857C", "#0A1114")} />
      <path d="M0 830 Q300 790 560 850 Q820 900 1080 840 L1080 1180 L0 1180Z" fill={t("#7C9E90", "#101E23")} />
      {/* thời khóa biểu, giấy nhớ, ổ điện */}
      <g transform="translate(250 470) rotate(-2)" style={dem ? { filter: "brightness(.36)" } : undefined}>
        <rect x={-150} y={-130} width={300} height={260} fill="#F1ECDC" stroke={VIEN} strokeWidth={5} /><Chu x={0} y={-82} s={32} giua w={800} c="#8A2A22">THỜI KHÓA BIỂU</Chu>
        {[0, 1, 2, 3].map((i) => <line key={i} x1={-136} y1={-56 + i * 44} x2={136} y2={-56 + i * 44} stroke="#8A867A" strokeWidth={3} />)}{[0, 1, 2, 3].map((i) => <line key={i} x1={-90 + i * 60} y1={-56} x2={-90 + i * 60} y2={110} stroke="#8A867A" strokeWidth={3} />)}
      </g>
      <g style={dem ? { filter: "brightness(.34)" } : undefined}>{[[560, 420, "#F2D85A"], [660, 470, "#F0A0B0"], [580, 530, "#A6DCC0"]].map(([x, y, c], i) => <rect key={i} x={Number(x)} y={Number(y)} width={84} height={84} fill={String(c)} stroke={VIEN} strokeWidth={4} transform={`rotate(${i * 5 - 5} ${x} ${y})`} />)}
        <path d="M820 300 L820 620 M790 340 L930 340 M930 340 l-50 190 l100 0Z" stroke={VIEN} strokeWidth={5} fill="#3A4A6A" /></g>
      {/* mặt bàn, đồ trên bàn */}
      <g style={dem ? { filter: "brightness(.5)" } : undefined}>
        {[["#C23A2E", 160, 120], ["#3E6A9A", 200, 138], ["#E0B040", 242, 108], ["#5E8A5A", 282, 128]].map(([c, x, h], i) => <rect key={i} x={Number(x)} y={830 - Number(h)} width={38} height={Number(h)} fill={String(c)} stroke={VIEN} strokeWidth={4} />)}
        <path d="M430 830 l10 -84 l70 0 l10 84Z" fill="#F0E8D8" stroke={VIEN} strokeWidth={5} /><path d="M446 746 l16 -60 M492 746 l-4 -66" stroke="#B07A3A" strokeWidth={9} strokeLinecap="round" />
        <path d="M800 830 l0 -150 l-90 -70" stroke="#4A5560" strokeWidth={13} fill="none" /><path d="M724 568 l-72 60 l80 44Z" fill="#D04A3A" stroke={VIEN} strokeWidth={5} /><ellipse cx={800} cy={832} rx={66} ry={14} fill="#4A5560" stroke={VIEN} strokeWidth={4} />
      </g>
      <rect x={70} y={830} width={940} height={60} fill={t("#A8784A", "#3A2A20")} stroke={VIEN} strokeWidth={7} />
      <rect x={110} y={890} width={860} height={430} fill={t("#8E6038", "#2C2019")} stroke={VIEN} strokeWidth={7} />
      <rect x={110} y={1320} width={54} height={160} fill={t("#7A5030", "#241A14")} stroke={VIEN} strokeWidth={6} /><rect x={916} y={1320} width={54} height={160} fill={t("#7A5030", "#241A14")} stroke={VIEN} strokeWidth={6} />
      {/* sàn */}
      <rect y={1460} width={W} height={460} fill={t("#C7A98C", "#141D21")} /><path d="M40 1520 L1040 1520 L1120 1920 L-40 1920Z" fill={t("#E2C583", "#2A2E28")} stroke={VIEN} strokeWidth={5} /><path d="M70 1540 L1010 1540 L1080 1890 L0 1890Z" fill="none" stroke={t("#B8423A", "#3E2A2A")} strokeWidth={11} />
      {/* ngăn kéo */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={138} y={910 + i * 134} width={804} height={122} fill={t("#A87244", "#35271E")} stroke={VIEN} strokeWidth={6} />
          <rect x={158} y={928 + i * 134} width={764} height={86} fill="none" stroke={t("#7E5230", "#241A14")} strokeWidth={5} />
          <circle cx={540} cy={974 + i * 134} r={17} fill={t("#D8B860", "#6A5A34")} stroke={VIEN} strokeWidth={5} />
        </g>
      ))}
      <g><rect x={620} y={950} width={50} height={44} rx={6} fill={t("#C9CDD2", "#59646A")} stroke={VIEN} strokeWidth={5} /><path d="M632 950 v-14 q13 -18 26 0 v14" stroke={VIEN} strokeWidth={6} fill="none" /><circle cx={645} cy={968} r={5} fill={VIEN} /></g>
      {/* ánh sáng rỉ qua khe ngăn trên cùng */}
      {sang > 0 && (
        <g style={{ mixBlendMode: "screen" }} opacity={Math.min(1, sang)}>
          <rect x={134} y={902} width={812} height={10} rx={5} fill="#E8FFFF" /><rect x={132} y={902} width={9} height={134} rx={4} fill="#BDF6F8" /><rect x={939} y={902} width={9} height={134} rx={4} fill="#BDF6F8" /><rect x={134} y={1030} width={812} height={8} rx={4} fill="#BDF6F8" />
          <path d="M134 906 L946 906 L1240 300 L-160 300Z" fill="#4ED3DC" opacity={0.2} /><path d="M140 1036 L940 1036 L1180 1920 L-100 1920Z" fill="#4ED3DC" opacity={0.15} />
        </g>
      )}
      {sang > 0 && <Quang x={540} y={930} rx={760 + moiNhip * 140} ry={420 + moiNhip * 120} o={0.3 + 0.42 * Math.min(1.4, sang)} />}
      {tinh.map((b, i) => { const k = di(f, b, b + 44); return f >= b && k < 1 ? <g key={i} opacity={1 - k}><Chu x={[250, 800, 540][i]} y={790 - k * 150 - (i === 2 ? 60 : 0)} s={[74, 84, 96][i]} w={900} giua c="#D6FBFB">Tinh</Chu></g> : null; })}
      {/* Đạt ngủ, gối đầu lên chìa khóa */}
      {has("ngu") && (
        <g>
          <Ngu ai="dat" x={720} y={1700} size={620} chan="#7A5A46" toi={dem ? 0.66 : 1} seed={4} />
          <g transform="translate(206 1826) rotate(-18)"><circle r={19} fill="none" stroke="#E8C860" strokeWidth={9} /><path d="M19 0 L86 0 M64 0 v18 M80 0 v14" stroke="#E8C860" strokeWidth={9} strokeLinecap="round" /></g>
        </g>
      )}
    </g>
  );
};

/* ---------- NGÂN HÀNG HUYỆN ---------- */
const NganHang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const xe = (f * 9) % 2600 - 500;
  return (
    <g>
      <rect width={W} height={H} fill="#BFD8E2" /><rect y={0} width={W} height={420} fill="#D7E6E8" />
      <ellipse cx={240} cy={150} rx={180} ry={44} fill="#F4F6F2" opacity={0.8} /><ellipse cx={860} cy={90} rx={210} ry={40} fill="#F4F6F2" opacity={0.7} />
      {/* nhà bên, dây điện, cây bàng */}
      <rect x={-20} y={420} width={170} height={860} fill="#D9BE94" stroke={VIEN} strokeWidth={5} /><rect x={20} y={520} width={90} height={110} fill="#6F8A98" stroke={VIEN} strokeWidth={4} /><rect x={-20} y={800} width={170} height={60} fill="#B8463A" stroke={VIEN} strokeWidth={5} />
      <path d="M0 250 Q500 330 1080 230 M0 280 Q500 366 1080 262 M0 300 Q480 400 1080 290" stroke="#3A3A44" strokeWidth={4} fill="none" />
      {/* trụ sở: ốp đá, mái đua, biển */}
      <rect x={130} y={330} width={830} height={950} fill="#EDE7DA" stroke={VIEN} strokeWidth={7} />
      <rect x={100} y={380} width={890} height={170} fill="#1F6A5C" stroke={VIEN} strokeWidth={7} /><circle cx={205} cy={465} r={46} fill="#F2C64A" stroke={VIEN} strokeWidth={5} /><path d="M205 432 L232 465 L205 498 L178 465Z" fill="#1F6A5C" />
      <Chu x={276} y={460} s={64} w={900} c="#FFF6DC">NGÂN HÀNG</Chu><Chu x={278} y={518} s={36} w={700} c="#F2DFA8">CHI NHÁNH HUYỆN</Chu>
      {[150, 880].map((x) => <rect key={x} x={x} y={550} width={62} height={730} fill="#D8CFBC" stroke={VIEN} strokeWidth={6} />)}
      {/* cửa kính: bên trong quầy, đồng hồ 9:52 */}
      <rect x={230} y={600} width={632} height={680} fill="#9CC3C8" stroke={VIEN} strokeWidth={7} />
      <rect x={250} y={900} width={590} height={150} fill="#8A6A4A" opacity={0.6} /><rect x={250} y={880} width={590} height={26} fill="#C9A878" opacity={0.8} />
      {[330, 560, 760].map((x, i) => <g key={x} opacity={0.65}><circle cx={x} cy={826} r={28} fill="#F0D0B4" /><path d={`M${x - 44} 890 q44 -60 88 0Z`} fill={["#F4F4F4", "#2A5A7A", "#F4F4F4"][i]} /></g>)}
      <circle cx={546} cy={690} r={52} fill="#F8F6EE" stroke={VIEN} strokeWidth={6} /><path d="M546 690 L522.6 678.6 M546 690 L519 666" stroke={VIEN} strokeWidth={6} strokeLinecap="round" />
      <path d="M546 600 L546 1280 M250 600 L250 1280" stroke={VIEN} strokeWidth={6} /><path d="M286 620 L420 620 L290 1180 L262 1180Z M590 620 L640 620 L600 1000Z" fill="#fff" opacity={0.22} />
      <rect x={500} y={960} width={14} height={120} rx={6} fill="#D8D8D8" stroke={VIEN} strokeWidth={3} /><rect x={578} y={960} width={14} height={120} rx={6} fill="#D8D8D8" stroke={VIEN} strokeWidth={3} />
      <Chu x={396} y={1130} s={30} w={700} giua c="#1E4A50">Giờ mở cửa 8h – 16h</Chu>
      {/* bậc thềm đá */}
      {[0, 1, 2].map((i) => <rect key={i} x={110 - i * 46} y={1280 + i * 66} width={870 + i * 92} height={66} fill={["#CFC6B4", "#C2B8A4", "#B4A994"][i]} stroke={VIEN} strokeWidth={6} />)}
      {/* chậu cảnh, xe đạp của mẹ buộc lồng gà */}
      <g transform="translate(960 1240)"><path d="M-50 0 L50 0 L38 90 L-38 90Z" fill="#A8492E" stroke={VIEN} strokeWidth={5} />{[-40, -18, 6, 30].map((r) => <path key={r} d="M0 0 Q-22 -90 0 -170 Q22 -90 0 0Z" fill="#4E8A4A" stroke={VIEN} strokeWidth={4} transform={`rotate(${r})`} />)}</g>
      {/* đường huyện, vỉa hè */}
      <rect y={1478} width={W} height={110} fill="#C9B79A" stroke={VIEN} strokeWidth={5} />{Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 120} y1={1480} x2={i * 120 - 30} y2={1588} stroke="#A8977C" strokeWidth={4} />)}
      <rect y={1588} width={W} height={332} fill="#6C6A6C" />{Array.from({ length: 5 }).map((_, i) => <rect key={i} x={i * 250 - 40} y={1750} width={140} height={14} fill="#E9E2C8" />)}
      <g transform="translate(150 1560)" stroke={VIEN} strokeWidth={7} fill="none"><circle cx={-70} cy={-56} r={58} /><circle cx={104} cy={-56} r={58} /><path d="M-70 -56 L-10 -130 L76 -130 L14 -56 L-70 -56 M14 -56 L-16 -146 M76 -130 L104 -56 M76 -130 L66 -164 L100 -172" /><path d="M-40 -150 L6 -150" strokeWidth={12} /><path d="M-118 -166 L-44 -166 L-52 -116 L-110 -116Z" fill="#C99A5A" /></g>
      {/* nón đặt bên bậc, túi ni lông đựng tiền */}
      {has("non") && <g><path d="M676 1410 L772 1318 L868 1410 Q772 1440 676 1410Z" fill="#EBD9A4" stroke={VIEN} strokeWidth={6} /><path d="M708 1382 Q772 1400 836 1382 M736 1354 Q772 1366 808 1354" stroke="#B99A58" strokeWidth={4} fill="none" /><g transform="translate(330 1400)"><path d="M-58 20 L-46 -62 Q0 -84 46 -62 L58 20 Q0 40 -58 20Z" fill="#F2F4F4" opacity={0.82} stroke={VIEN} strokeWidth={5} /><path d="M-30 -66 q-8 -44 14 -44 M30 -66 q8 -44 -14 -44" stroke={VIEN} strokeWidth={5} fill="none" /><ToTien x={-4} y={-18} w={78} r={-12} /><ToTien x={6} y={4} w={78} r={8} c="#C98A5A" /></g></g>}
      {/* xe chạy ngang đường */}
      {has("xe") && (
        <g transform={`translate(${xe} 1800)`}>
          <rect x={-240} y={-190} width={330} height={170} rx={12} fill="#3E6E9C" stroke={VIEN} strokeWidth={7} /><path d="M90 -150 L190 -150 L236 -84 L236 -20 L90 -20Z" fill="#D8573C" stroke={VIEN} strokeWidth={7} /><path d="M116 -134 L178 -134 L208 -86 L116 -86Z" fill="#CFE6EA" stroke={VIEN} strokeWidth={5} />
          {[-160, 150].map((x) => <g key={x}><circle cx={x} cy={-10} r={44} fill="#2A2A30" stroke={VIEN} strokeWidth={6} /><circle cx={x} cy={-10} r={17} fill="#B8B8BC" /></g>)}
        </g>
      )}
    </g>
  );
};

/* ---------- NHÀ KIÊN: ngõ cúc vàng, chuồng bê trống ---------- */
const Nha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const toi = has("toi");
  const id = useMa();
  const gio = (i: number) => Math.sin(f / 26 + i * 0.7) * 3;
  return (
    <g>
      <defs><linearGradient id={`tr${id}`} x1="0" y1="0" x2="0" y2="1">{(toi ? ["#26324E", "#7A5A6A", "#D98A5A"] : ["#A9CBD8", "#DCE6D6", "#F6E6B8"]).map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient></defs>
      <rect width={W} height={1150} fill={`url(#tr${id})`} />
      <path d="M0 700 Q140 560 300 650 Q470 540 640 640 Q820 560 1080 660 L1080 1000 L0 1000Z" fill={toi ? "#2E3E40" : "#7FA07A"} />
      {/* hàng cau, rặng tre */}
      {[860, 980].map((x, i) => <g key={x}><path d={`M${x} 1000 Q${x + 8} 640 ${x + gio(i)} 330`} stroke={toi ? "#3A3436" : "#8A7C66"} strokeWidth={22} fill="none" />{[-70, -38, -10, 24, 56, 84].map((r) => <path key={r} d="M0 0 Q60 -60 130 6 Q62 -24 0 0Z" fill={toi ? "#2A4A3C" : "#4E8A4C"} stroke={VIEN} strokeWidth={3.5} transform={`translate(${x + gio(i)} 336) rotate(${r - 90})`} />)}</g>)}
      {/* nhà cấp bốn mái ngói, hiên */}
      <rect x={300} y={740} width={520} height={330} fill={toi ? "#8A7466" : "#EBD9AE"} stroke={VIEN} strokeWidth={6} />
      <path d="M250 760 L350 590 L780 590 L872 760Z" fill={toi ? "#6A3A34" : "#B5523A"} stroke={VIEN} strokeWidth={7} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${360 + i * 50} 596 L${300 + i * 66} 752`} stroke="#00000030" strokeWidth={5} />)}
      <rect x={500} y={830} width={120} height={240} fill={toi ? "#F6C66A" : "#6A4A30"} stroke={VIEN} strokeWidth={6} />{[350, 680].map((x) => <g key={x}><rect x={x} y={830} width={100} height={110} fill={toi ? "#F0B860" : "#5C7A86"} stroke={VIEN} strokeWidth={5} /><path d={`M${x + 50} 830 v110 M${x} 885 h100`} stroke={VIEN} strokeWidth={4} /></g>)}
      {toi && <Quang x={560} y={930} rx={360} ry={300} c="#FFC870" o={0.6} />}
      {/* chuồng bê trống: cọc, sợi dây thừng buông, máng cỏ khô */}
      <g>
        <path d="M30 900 L34 1160 M270 900 L266 1160" stroke={toi ? "#4A3A30" : "#8A6440"} strokeWidth={24} /><path d="M0 910 L150 820 L304 910 L290 936 L150 856 L12 936Z" fill={toi ? "#6A5A44" : "#C4A264"} stroke={VIEN} strokeWidth={6} />
        <rect x={34} y={936} width={232} height={200} fill={toi ? "#1E1A1E" : "#4A382A"} /><path d="M30 1010 L270 1010 M30 1074 L270 1074" stroke={toi ? "#5A4838" : "#9A744A"} strokeWidth={16} /><path d="M30 1010 L270 1010 M30 1074 L270 1074" stroke={VIEN} strokeWidth={2} />
        <path d={`M150 1010 Q${158 + gio(3)} 1070 148 1110 q-34 20 -34 46 q12 26 44 14`} stroke="#E2CF9C" strokeWidth={9} fill="none" strokeLinecap="round" />
      </g>
      {/* ngõ gạch dẫn vào */}
      <path d="M470 1070 L650 1070 L960 1920 L120 1920Z" fill={toi ? "#6A5048" : "#C88A66"} stroke={VIEN} strokeWidth={5} />
      {Array.from({ length: 11 }).map((_, i) => { const y = 1086 + i * i * 6.6 + i * 10, k = (y - 1070) / 850; return <line key={i} x1={470 - 350 * k} y1={y} x2={650 + 310 * k} y2={y} stroke="#00000030" strokeWidth={5} />; })}
      <path d="M0 1130 L450 1070 L150 1920 L0 1920Z" fill={toi ? "#2E3E30" : "#6E8E4E"} /><path d="M1080 1130 L670 1070 L940 1920 L1080 1920Z" fill={toi ? "#2E3E30" : "#6E8E4E"} />
      {/* hai hàng cúc vàng */}
      {Array.from({ length: 34 }).map((_, i) => {
        const p = Math.floor(i / 2), k = p / 16, trai = i % 2 === 0, y = 1130 + k * k * 700 + k * 60, s = 0.34 + k * 1.02;
        const x = (trai ? 440 - 330 * ((y - 1070) / 850) - 40 * s - ((p * 37) % 3) * 46 * s : 680 + 290 * ((y - 1070) / 850) + 40 * s + ((p * 53) % 3) * 46 * s);
        return <g key={i} style={toi ? { filter: "brightness(.72)" } : undefined}><path d={`M${x} ${y + 110 * s} Q${x + 8} ${y + 50 * s} ${x + gio(i)} ${y}`} stroke="#3E6A34" strokeWidth={9 * s} fill="none" /><ellipse cx={x - 22 * s} cy={y + 66 * s} rx={26 * s} ry={11 * s} fill="#4E8040" transform={`rotate(24 ${x} ${y + 66 * s})`} /><ellipse cx={x + 24 * s} cy={y + 80 * s} rx={26 * s} ry={11 * s} fill="#5A9048" transform={`rotate(-24 ${x} ${y + 80 * s})`} /><BongCuc x={x + gio(i)} y={y} s={s} r={i * 20} /></g>;
      })}
      {toi && <rect width={W} height={H} fill="#1A2040" opacity={0.16} />}
    </g>
  );
};

/* ---------- HỒI TƯỞNG: ông Cửu đuổi theo trả tiền tận ngõ ---------- */
const Ngo: React.FC = () => {
  const f = useCurrentFrame();
  const chay = di(f, 0, 70);
  return (
    <g>
      <rect width={W} height={H} fill="#EAD9B0" />
      <circle cx={790} cy={300} r={110} fill="#FFF0C0" /><Quang x={790} y={300} rx={520} c="#FFE2A0" o={0.5} />
      <path d="M0 620 Q200 520 420 600 Q700 500 1080 610 L1080 960 L0 960Z" fill="#B9AE7E" />
      {/* cổng nhà ông: tường gạch, mái cổng, câu đối giấy */}
      <rect x={30} y={560} width={76} height={700} fill="#C08A60" stroke={VIEN} strokeWidth={6} /><rect x={330} y={560} width={76} height={700} fill="#C08A60" stroke={VIEN} strokeWidth={6} />
      <path d="M-10 570 Q30 520 60 470 L376 470 Q408 520 446 570Z" fill="#9A5638" stroke={VIEN} strokeWidth={7} />{Array.from({ length: 7 }).map((_, i) => <line key={i} x1={80 + i * 48} y1={476} x2={40 + i * 60} y2={564} stroke="#00000030" strokeWidth={5} />)}
      <rect x={106} y={570} width={224} height={690} fill="#8C7448" /><path d="M150 1260 L150 820 L290 820 L290 1260" fill="#6A4C30" stroke={VIEN} strokeWidth={5} /><rect x={120} y={700} width={200} height={90} fill="#B5523A" stroke={VIEN} strokeWidth={5} />
      {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M30 ${600 + i * 60} h76 M330 ${600 + i * 60} h76`} stroke="#8A5C3C" strokeWidth={4} />)}
      {/* hàng rào dâm bụt */}
      <path d="M400 980 Q480 900 580 960 Q680 890 780 956 Q880 890 1080 950 L1080 1270 L400 1270Z" fill="#7E9254" stroke={VIEN} strokeWidth={6} />
      {Array.from({ length: 16 }).map((_, i) => <g key={i} transform={`translate(${450 + ((i * 139) % 600)} ${1000 + ((i * 67) % 220)})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-13} rx={10} ry={15} fill="#CE4A3A" stroke={VIEN} strokeWidth={2} transform={`rotate(${r})`} />)}<circle r={5} fill="#F2CE6A" /></g>)}
      {/* ngõ đất gạch nghiêng */}
      <rect y={1260} width={W} height={660} fill="#D3A876" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M0 ${1290 + i * 78} L1080 ${1290 + i * 78}`} stroke="#B48758" strokeWidth={5} />)}{Array.from({ length: 22 }).map((_, i) => <line key={i} x1={(i * 173) % 1080} y1={1290 + (i % 8) * 78} x2={(i * 173) % 1080 - 14} y2={1368 + (i % 8) * 78} stroke="#B48758" strokeWidth={5} />)}
      {/* gà con mổ bên ngõ */}
      <g transform={`translate(930 1790) rotate(${Math.max(0, Math.sin(f / 6)) * 16})`}><ellipse rx={36} ry={26} fill="#F2CE6A" stroke={VIEN} strokeWidth={5} /><circle cx={32} cy={-26} r={17} fill="#F2CE6A" stroke={VIEN} strokeWidth={5} /><path d="M48 -26 l16 5 l-15 6Z" fill="#E07A2A" /></g>
      {/* người đàn bà quay lại, ông cụ chạy theo dúi tiền */}
      <Nguoi ai="me" x={790} y={1740} size={680} ve={chay > 0.8 ? "surprised" : "sad"} dang={chay > 0.8 ? "hold" : "idle"} flip them={{ hair: "bun", hairColor: "#1B1820", wrinkles: false, skin: "#E4BC96", shirt: "#8A5A6A", headwear: "nonLa" }} seed={4} />
      <g transform={`translate(${-330 + chay * 330} ${-Math.abs(Math.sin(f / 4.5)) * 16 * (1 - chay)})`}>
        <Nguoi ai="cuu" x={420} y={1760} size={730} ve="happy" dang="point" flip={false} them={{}} />
        {/* chòm râu thưa như trong ảnh */}
        <g transform="translate(420 1030) scale(1.825)">{Array.from({ length: 11 }).map((_, i) => { const t = (i - 5) / 5; return <path key={i} d={`M${t * 13} ${116 - Math.abs(t) * 3} Q${t * 18} 132 ${t * 9 + (i % 2 ? 2 : -2)} ${158 - Math.abs(t) * 18}`} stroke="#FBF9F4" strokeWidth={2.6} fill="none" strokeLinecap="round" />; })}</g>
        <g transform={`translate(584 1400) rotate(${Math.sin(f / 7) * 5})`}><ToTien x={10} y={0} w={110} r={-18} /><ToTien x={20} y={14} w={110} r={6} c="#C98A5A" /></g>
      </g>
      <rect width={W} height={H} fill="#C98A3A" opacity={0.1} />
    </g>
  );
};

/* ---------- CHỖ ĐẶT ẢNH ÔNG ---------- góc nhỏ trong đền bà Mến */
const Tho: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#B79F74" />{[0, 1].map((i) => <rect key={i} y={70 + i * 130} width={W} height={36} fill="#5A3A22" stroke={VIEN} strokeWidth={4} />)}
      <path d="M0 900 Q300 860 560 910 Q860 950 1080 890 L1080 1330 L0 1330Z" fill="#A0885E" />
      <rect x={-20} width={90} height={1400} fill="#7A3A26" stroke={VIEN} strokeWidth={6} />
      {/* cửa sổ chấn song nhìn ra sông Đáy lúc chiều */}
      <rect x={760} y={420} width={250} height={380} fill="#F4C890" stroke={VIEN} strokeWidth={8} /><rect x={768} y={650} width={234} height={142} fill="#C99A78" /><path d="M768 660 q30 -30 60 0 q30 -36 60 0 q30 -30 60 0 q30 -30 54 0 l0 14 l-234 0Z" fill="#6E7A50" />{[0, 1, 2, 3].map((i) => <line key={i} x1={810 + i * 50} y1={420} x2={810 + i * 50} y2={800} stroke="#4A2E1C" strokeWidth={11} />)}
      <path d="M760 800 L1010 800 L760 1560 L330 1560Z" fill="#FFD890" opacity={0.2} />
      {/* kệ thờ nhỏ gỗ mộc */}
      <path d="M210 1010 L270 1120 M700 1010 L640 1120" stroke="#5A3820" strokeWidth={24} /><rect x={150} y={960} width={610} height={52} fill="#8A5A34" stroke={VIEN} strokeWidth={7} /><path d="M150 1012 h610 l-16 30 h-578Z" fill="#B8423A" stroke={VIEN} strokeWidth={5} />
      <Quang x={450} y={720} rx={520} ry={520} c="#FFD68A" o={0.55} />
      <KhungAnh x={450} y={790} s={1.1} am={1} />
      <g transform="translate(250 960)"><path d="M-46 0 L-36 -70 L36 -70 L46 0Z" fill="#E8DCC0" stroke={VIEN} strokeWidth={5} /><path d="M-30 -36 h60" stroke="#3E6A9A" strokeWidth={6} />{[-10, 0, 10].map((x, i) => <g key={x}><line x1={x} y1={-70} x2={x * 1.5} y2={-180} stroke="#B8322C" strokeWidth={5} /><circle cx={x * 1.5} cy={-180} r={5 + Math.sin(f / 6 + i)} fill="#FF8A3A" /></g>)}</g>
      {[0, 1, 2].map((i) => { const k = ((f + i * 44) % 132) / 132; return <ellipse key={i} cx={250 + Math.sin(f / 15 + i) * 18 + k * 30} cy={770 - k * 420} rx={10 + k * 34} ry={18 + k * 24} fill="#FFF8E8" opacity={0.34 * (1 - k)} />; })}
      <g transform="translate(662 960)"><path d="M-34 0 L-26 -46 L26 -46 L34 0Z" fill="#F4F1EA" stroke={VIEN} strokeWidth={5} /><ellipse cy={-46} rx={26} ry={8} fill="#C9943A" stroke={VIEN} strokeWidth={4} /></g>
      <g transform="translate(704 900)"><rect x={-18} y={-10} width={36} height={70} fill="#4A7A8A" stroke={VIEN} strokeWidth={5} />{[-24, 0, 24].map((x, i) => <g key={x}><path d={`M0 -10 Q${x / 2} -60 ${x} -80`} stroke="#3E6A34" strokeWidth={5} fill="none" /><BongCuc x={x} y={-88 - (i === 1 ? 24 : 0)} s={0.6} /></g>)}</g>
      <rect y={1330} width={W} height={590} fill="#6A4A30" /><path d="M60 1430 L1020 1430 L1090 1920 L-10 1920Z" fill="#CFB072" stroke={VIEN} strokeWidth={5} />{Array.from({ length: 12 }).map((_, i) => <line key={i} x1={70 + i * 86} y1={1434} x2={i * 100 - 10} y2={1920} stroke="#B0904E" strokeWidth={4} />)}
    </g>
  );
};

/* ---------- BÀN KHAI BÁO ---------- */
const Khai: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#C9D2C0" /><rect y={900} width={W} height={420} fill="#8FA58E" />
      <rect x={80} y={280} width={420} height={250} fill="#F3EFE2" stroke={VIEN} strokeWidth={6} /><Chu x={290} y={370} s={33} w={800} giua c="#8A2A22">NƠI TIẾP CÔNG DÂN</Chu>{[0, 1, 2].map((i) => <line key={i} x1={120} y1={412 + i * 34} x2={460 - i * 50} y2={412 + i * 34} stroke="#8A867A" strokeWidth={7} />)}
      <rect x={640} y={250} width={330} height={430} fill="#DCE9EC" stroke={VIEN} strokeWidth={8} /><path d="M805 250 v430 M640 460 h330" stroke={VIEN} strokeWidth={7} /><path d="M640 680 L970 680 L840 1300 L380 1300Z" fill="#fff" opacity={0.16} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={40 + i * 60} y={720} width={52} height={170} fill={["#4A6A8A", "#8A4A3A", "#4A6A8A", "#5E7A54"][i]} stroke={VIEN} strokeWidth={5} />)}<rect x={20} y={890} width={300} height={22} fill="#7A5A3C" stroke={VIEN} strokeWidth={5} />
      <g transform={`translate(560 130)`}><rect x={-6} y={-130} width={12} height={110} fill="#5A5A60" /><g transform={`scale(1 .3) rotate(${f * 9})`}>{[0, 120, 240].map((r) => <path key={r} d="M0 -18 L230 -34 L230 34 L0 18Z" fill="#7C8288" stroke={VIEN} strokeWidth={5} transform={`rotate(${r})`} />)}</g><circle r={26} fill="#5A5A60" stroke={VIEN} strokeWidth={5} /></g>
      {/* Kiên ngồi trước bàn */}
      <Nguoi ai="kien" x={540} y={1720} size={900} ve="sad" dang="sit" them={{ tham: true }} />
      {/* bàn, tập lời khai, ba điện thoại trong túi */}
      <path d="M0 1330 L1080 1330 L1080 1920 L0 1920Z" fill="#9A6E44" stroke={VIEN} strokeWidth={7} /><path d="M0 1362 H1080" stroke="#7A5230" strokeWidth={9} />
      <g transform="translate(320 1560) rotate(-5)"><rect x={-210} y={-170} width={420} height={330} fill="#FBF8EE" stroke={VIEN} strokeWidth={6} /><Chu x={0} y={-108} s={42} w={800} giua c="#2A2028">BẢN TỰ KHAI</Chu>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-176 ${-60 + i * 40} q24 -12 48 0 t48 0 t48 0 t48 0 t${i === 4 ? 10 : 48} 0 t48 0`} stroke="#2E4A8A" strokeWidth={5} fill="none" />)}</g>
      <g transform="translate(790 1560) rotate(6)"><path d="M-190 -150 L190 -150 L180 150 L-180 150Z" fill="#E8F2F4" opacity={0.55} stroke={VIEN} strokeWidth={6} /><rect x={-190} y={-166} width={380} height={34} fill="#D8573C" stroke={VIEN} strokeWidth={5} />{[-110, 0, 110].map((x, i) => <g key={x} transform={`translate(${x} 14) rotate(${i * 5 - 5})`}><rect x={-44} y={-90} width={88} height={172} rx={14} fill="#1B1B22" stroke={VIEN} strokeWidth={5} /><rect x={-36} y={-76} width={72} height={142} rx={6} fill="#2C3A42" /></g>)}<path d="M-160 -120 L-100 -120 L-150 130Z" fill="#fff" opacity={0.4} /></g>
      <g transform="translate(560 1480) rotate(38)"><rect x={-8} y={-90} width={16} height={180} rx={7} fill="#2E5AA0" stroke={VIEN} strokeWidth={4} /><path d="M-7 90 L7 90 L0 112Z" fill={VIEN} /></g>
    </g>
  );
};

/* ---------- QUÁN CƠM: Kiên rửa bát, phong bì ghi tên từng khách ---------- */
const Quan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#2E3A40" />
      {/* tường gạch men trắng ố, kệ bát */}
      <rect width={W} height={1200} fill="#A9B7B4" />{Array.from({ length: 13 }).map((_, i) => <line key={i} x1={0} y1={i * 96} x2={W} y2={i * 96} stroke="#8C9C9A" strokeWidth={4} />)}{Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 96} y1={0} x2={i * 96} y2={1200} stroke="#8C9C9A" strokeWidth={4} />)}
      <rect x={60} y={470} width={560} height={24} fill="#7A858A" stroke={VIEN} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <g key={i}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${90 + i * 134} ${466 - k * 22} q52 26 104 0 l-12 -8 h-80Z`} fill={k % 2 ? "#E8F0F0" : "#F8FAF8"} stroke={VIEN} strokeWidth={4} />)}</g>)}
      {/* cửa sau mở ra ngõ đêm */}
      <rect x={720} y={250} width={310} height={950} fill="#101A2A" stroke={VIEN} strokeWidth={9} /><circle cx={930} cy={360} r={34} fill="#EFE8CC" /><path d="M730 900 L860 840 L860 620 L730 590Z" fill="#1C2A3C" /><path d="M1020 960 L920 900 L920 700 L1020 660Z" fill="#1C2A3C" /><rect x={760} y={680} width={44} height={56} fill="#E8B85A" />
      {/* bóng đèn tròn, biển cơm nhìn ngược */}
      <line x1={380} y1={0} x2={380} y2={180} stroke={VIEN} strokeWidth={5} /><circle cx={380} cy={206} r={30} fill="#FFE9A8" stroke={VIEN} strokeWidth={5} /><Quang x={380} y={210} rx={760} ry={820} c="#FFCE7A" o={0.5} dap={0.03} />
      {/* bồn rửa inox, vòi, chồng bát, bọt */}
      <rect y={1200} width={W} height={720} fill="#4A5A5E" />{Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1260 + i * 110} x2={W} y2={1260 + i * 110} stroke="#3A484C" strokeWidth={5} />)}
      {!has("cua") && (
        <g>
          <g transform="translate(0 0)"><Nguoi ai="kien" x={400} y={1700} size={900} ve="sad" dang="hold" them={{ apron: "#4E6E8A" }} /></g>
          <path d="M60 1330 L760 1330 L730 1650 L90 1650Z" fill="#B9C4C8" stroke={VIEN} strokeWidth={8} /><rect x={30} y={1306} width={760} height={42} fill="#D6DFE2" stroke={VIEN} strokeWidth={7} />
          <path d="M660 1306 L660 1190 Q656 1140 600 1144 L572 1146 L572 1172" stroke="#8C989C" strokeWidth={24} fill="none" /><path d={`M572 1176 L572 1306`} stroke="#BFE6F2" strokeWidth={10} opacity={0.75 + 0.2 * Math.sin(f / 3)} />
          {Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={110 + ((i * 89) % 560)} cy={1300 - (i % 4) * 14 + Math.sin(f / 10 + i) * 4} r={17 + (i % 4) * 6} fill="#F6FBFB" stroke="#B8CCD2" strokeWidth={3} />)}
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M800 ${1300 - k * 26} q110 40 220 0 l-24 -14 h-172Z`} fill={k % 2 ? "#E2ECEC" : "#FAFBF8"} stroke={VIEN} strokeWidth={5} />)}
          {/* dãy phong bì ghi tên từng người */}
          <rect x={0} y={1660} width={W} height={260} fill="#7A5638" stroke={VIEN} strokeWidth={7} />
          {[["Cô Hạnh", 120], ["Bác Lý", 330], ["Chị Thơm", 540], ["Bà Tẹo", 750], ["Anh Quý", 960]].map(([t, x], i) => <g key={i} transform={`translate(${x} 1716) rotate(${(i % 3) * 3 - 3})`}><rect x={-96} y={-36} width={192} height={118} fill="#F3E8CC" stroke={VIEN} strokeWidth={5} /><path d="M-96 -36 L0 24 L96 -36" stroke={VIEN} strokeWidth={4} fill="none" /><Chu x={0} y={68} s={31} w={800} giua c="#3A2A1C">{t as string}</Chu></g>)}
        </g>
      )}
      {has("cua") && <g><path d="M0 1200 h700 v60 h-700Z" fill="#D6DFE2" stroke={VIEN} strokeWidth={7} />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M60 ${1196 - k * 26} q110 40 220 0 l-24 -14 h-172Z`} fill={k % 2 ? "#E2ECEC" : "#FAFBF8"} stroke={VIEN} strokeWidth={5} />)}<path d="M720 1200 L1030 1200 L1080 1920 L540 1920Z" fill="#6A86B0" opacity={0.2} /><rect x={60} y={1400} width={300} height={200} rx={10} fill="#C8503A" stroke={VIEN} strokeWidth={7} />{[0, 1, 2, 3].map((i) => <rect key={i} x={84 + i * 66} y={1430} width={46} height={140} fill="#8A3022" />)}</g>}
    </g>
  );
};

/* ---------- PHÒNG TRỌ PHÍA NAM: Đạt và tám cái điện thoại ---------- */
const Nam: React.FC = () => {
  const f = useCurrentFrame();
  const may = [[150, 1420, -14], [330, 1520, 8], [520, 1440, -4], [720, 1530, 12], [920, 1430, -8], [220, 1690, 10], [540, 1700, -6], [860, 1690, 7]];
  return (
    <g>
      <rect width={W} height={H} fill="#1C1426" /><rect width={W} height={1230} fill="#3A2636" />
      {/* vách tôn sóng, mái tôn */}
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={i * 50} y={0} width={25} height={1230} fill="#442E40" />)}<path d="M0 0 H1080 V130 L0 210Z" fill="#241826" stroke={VIEN} strokeWidth={6} />
      {/* cửa sổ: cây dừa, bảng đèn hồng ngoài phố */}
      <rect x={620} y={330} width={360} height={430} fill="#2A1C46" stroke={VIEN} strokeWidth={9} /><path d="M760 760 Q770 560 810 470" stroke="#140E20" strokeWidth={24} fill="none" />{[-160, -120, -80, -40, 0, 30].map((r) => <path key={r} d="M0 0 Q70 -50 150 20 Q72 -10 0 0Z" fill="#140E20" transform={`translate(810 470) rotate(${r})`} />)}<rect x={640} y={620} width={110} height={140} fill="#F05A9A" opacity={f % 50 < 44 ? 0.75 : 0.3} /><path d="M800 330 v430 M620 545 h360" stroke={VIEN} strokeWidth={8} />
      <path d="M620 760 L980 760 L860 1240 L300 1240Z" fill="#F05A9A" opacity={0.1} />
      {/* quạt treo tường, áo mưa, vali mở, thùng sim */}
      <g transform="translate(250 520)"><circle r={98} fill="none" stroke="#6E5A72" strokeWidth={9} />{[0, 120, 240].map((r) => <ellipse key={r} cy={-48} rx={28} ry={46} fill="#7E98A8" opacity={0.7} transform={`rotate(${r + f * 17})`} />)}<circle r={18} fill="#6E5A72" stroke={VIEN} strokeWidth={5} /></g>
      <path d="M430 400 l90 0 l20 260 l-130 0Z" fill="#4A7A7C" stroke={VIEN} strokeWidth={6} /><path d="M40 1010 h230 v210 h-230Z" fill="#5A4636" stroke={VIEN} strokeWidth={6} /><path d="M40 1010 l-20 -120 h240 l10 120Z" fill="#6E5642" stroke={VIEN} strokeWidth={6} />
      <rect y={1230} width={W} height={690} fill="#231A2C" /><path d="M20 1330 L1060 1330 L1120 1900 L-40 1900Z" fill="#3C3040" stroke={VIEN} strokeWidth={6} />
      {may.map(([x, y, r], i) => (
        <g key={i}>
          <Quang x={x} y={y} rx={270} ry={230} c="#FFE2A0" o={0.42 + 0.14 * Math.sin(f / 8 + i)} />
          <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-58} y={-84} width={116} height={176} rx={18} fill="#1A1A20" stroke={VIEN} strokeWidth={6} /><rect x={-48} y={-70} width={96} height={146} rx={8} fill="#22343A" /><rect x={-30} y={-46} width={70} height={30} rx={12} fill={NGA} /><rect x={-14} y={-6} width={54} height={30} rx={12} fill={NGA} /></g>
        </g>
      ))}
      <rect width={W} height={H} fill="#0C0614" opacity={0.12} />
    </g>
  );
};

export const KHONG_THAY_BACKGROUNDS: Record<string, { label: string; variants?: Record<string, string>; render: (v?: string) => React.ReactNode }> = {
  khongThayPhong: {
    label: "(Không có thầy) Phòng trọ ba sinh viên: gác xép, thang gỗ, cửa sổ song trái, cửa sắt phải, máy tính cũ, hộp mì, chiếu hoa (ngồi chiếu sit y≈1760 size 600; đứng y≈1740 size 640)",
    variants: { dem: "đêm", chiaCa: "bảng CHIA CA KIÊN, MY, ĐẠT", xeMy: "bảng chia ca bị xé tên MY, áo My không còn trên dây", muon: "lịch ngày 28", cuaMo: "cửa sắt mở ra ngõ nắng", lau: "nồi lẩu bốc hơi, tiền vương trên chiếu", nguKien: "Kiên nằm ngủ", nguMy: "My nằm ngủ", nguDat: "Đạt nằm ngủ", may: "điện thoại trên chiếu tự sáng", tin: "tin nhắn bay lên dày đặc", cauDau: "bong bóng: Thầy chỉ giúp người có duyên", ho: "chữ khụ… khụ…", trangDiu: "(với dem) ánh trăng dịu, yên", gocMay: "góc gần: cửa sổ và máy tính (đứng y≈1800 size 800)", gocCua: "góc gần: cửa sắt, thang, thùng mì", gocBang: "góc gần: bảng chia ca (cận mặt)" },
    render: (v) => <Phong variant={v} />,
  },
  khongThayMoc: { label: "(Không có thầy) Câu móc: điện thoại to ở tiền cảnh tự gõ chữ, hai đứa ngủ phía sau (người ngồi sau máy sit x≈0.5 y≈1400 size 640)", variants: { bia: "cả ba cùng ngủ, hình dồn lên nửa trên (ảnh bìa, cover.bo = duoi)" }, render: (v) => <Moc variant={v} /> },
  khongThayBaMat: { label: "(Không có thầy) Ba gương mặt cúi xuống, nhìn từ chính màn hình điện thoại", render: () => <BaMat /> },
  khongThayMatNa: { label: "(Không có thầy) Ba đứa giơ cùng một khuôn mặt ông thầy rồi hạ xuống", render: () => <MatNa /> },
  khongThayGac: { label: "(Không có thầy) Gác xép mái tôn, nắng bụi, đồ chủ cũ, tấm ảnh lồng kính góc phải (người quỳ x≈0.3 y≈1780 size 640)", render: () => <Gac /> },
  khongThayBan: { label: "(Không có thầy) Bàn học ba ngăn kéo có khóa, nhìn thẳng (ngồi sàn y≈1800)", variants: { dem: "đêm", sangKhe: "ánh sáng rỉ qua khe ngăn kéo", tinh: "ánh sáng đập theo ba tiếng tinh", ngu: "Đạt ngủ gối đầu lên chìa khóa" }, render: (v) => <Ban variant={v} /> },
  khongThayNganHang: { label: "(Không có thầy) Cửa ngân hàng huyện: bậc thềm, xe đạp, đường huyện (đứng thềm y≈1460 size 640; ngồi bậc sit x≈0.5 y≈1520)", variants: { non: "nón lá và túi tiền đặt trên bậc", xe: "xe tải chạy ngang" }, render: (v) => <NganHang variant={v} /> },
  khongThayNha: { label: "(Không có thầy) Ngõ gạch hai hàng cúc vàng, nhà mái ngói, chuồng bê trống (đứng ngõ y≈1560 size 560)", variants: { toi: "chập tối, nhà lên đèn" }, render: (v) => <Nha variant={v} /> },
  khongThayNgo: { label: "(Không có thầy) Hồi tưởng: ông Cửu chạy theo trả tiền tận ngõ, hàng rào dâm bụt", render: () => <Ngo /> },
  khongThayTho: { label: "(Không có thầy) Góc thờ nhỏ trong đền, ảnh ông Cửu, hương, cúc vàng (quỳ quay lưng kneel x≈0.5 y≈1840)", render: () => <Tho /> },
  khongThayKhai: { label: "(Không có thầy) Bàn tiếp công dân: Kiên ngồi viết bản tự khai, ba điện thoại trong túi", render: () => <Khai /> },
  khongThayQuan: { label: "(Không có thầy) Bếp sau quán cơm: Kiên rửa bát, phong bì ghi tên từng khách", variants: { cua: "cửa sau nhìn ra ngõ đêm, không có người (đứng x≈0.6 y≈1780)" }, render: (v) => <Quan variant={v} /> },
  khongThayNam: { label: "(Không có thầy) Phòng trọ vách tôn phía Nam, tám điện thoại sáng trên sàn (ngồi giữa sit x≈0.5 y≈1400)", render: () => <Nam /> },
  khongThayCan: { label: "(Không có thầy) Cận điện thoại, tấm ảnh, vật chứng (phụ đề đặt thấp, y≈1640)", variants: CAN_KT_VARIANTS, render: (v) => <CanKhongThay variant={v} /> },
};
export { AnhCuu, PHONG };
