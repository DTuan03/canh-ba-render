import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Chu, clamp, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Đám mây hình Mẫu" (22/12/2026): đồ dùng chung của các file DamMay*.tsx.
 * SÂN ĐỀN <San>: một hệ tọa độ cho mọi cảnh: đền bên trái, CÂY HƯƠNG ĐÁ chân (640,1330) giữa sân, tường bếp mép phải (900–1240, đỉnh y 1120). Đổ thì gác lên tường bếp, chừa khe.
 * TẤM ẢNH <Anh>: luôn là đúng một ô cắt của <San> (VB), nên ảnh gốc và ảnh đăng mạng so được từng li. ba = còn bà Ngần ở góc phải dưới · may = đã ghép mây.
 * ĐÁM MÂY <MayMau>: dáng người trùm khăn, không mặt mũi; mây ghép và mây thật cuối truyện cùng một dáng. */
export { Bui, Chu, clamp, FONT, Khoi, P, Quang, R, r01, useHas, useHien } from "./ToSoChung";
export { Oi, Tay } from "./DenMoiChung";
export { Tuyp, Xe } from "./RuMuoiChung";
export { H, LN, W };
export const useUid = () => `damMay-${uidGoc()}-`;
export const DA_QUAN = "#E8BE98", AO_QUAN = "#3F74B8", DA_NGAN = "#CF9E76", AO_NGAN = "#8E5730", DA_BACH = "#DDB08A", AO_BACH = "#4A3A6E", KHAN_NGAN = "#8ED0C8";

/* ---------- Dàn vai (khớp K.CAST ở scripts/build-dam-may-hinh-mau.py) ---------- */
const D = "#1D1820";
export const DMY: Record<string, CharacterLook> = {
  quan: { hair: "messy", hairColor: "#241A1C", skin: DA_QUAN, shirt: AO_QUAN, pants: "#33343E", collar: "soMi", tap: "damMayDeoMay" },
  ngan: { hair: "greyBun", hairColor: "#DAD5CE", skin: DA_NGAN, shirt: AO_NGAN, pants: "#2F2A2C", wrinkles: true, collar: "canh", tap: "damMayKhan" },
  bach: { hair: "short", hairColor: "#8A848A", skin: DA_BACH, shirt: AO_BACH, robe: AO_BACH, pants: "#EDE8DC", headwear: "khanDong", hatColor: "#2A2140", build: "stout", tap: "damMayRia" },
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", skin: "#F3D7BE", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, headwear: "khanVan", hatColor: "#5A3A22" },
  ke: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E", collar: "soMi" },
  chi: { hair: "long", hairColor: "#2A1C20", skin: "#F0CDAE", shirt: "#E4688E", pants: "#34405A" },
  // ba đứa trẻ ở chân cây hương
  t1: { hair: "short", hairColor: D, skin: "#E8BE98", shirt: "#E2483A", pants: "#2E3E5E", child: true }, t2: { hair: "haiBim", hairColor: D, skin: "#F4D4B8", shirt: "#F6C83A", pants: "#C85A7A", child: true, tie: "#E8506E" }, t3: { hair: "messy", hairColor: "#2A2020", skin: "#D8A67E", shirt: "#3E9ED0", pants: "#4A4438", child: true },
  k1: { hair: "bun", hairColor: D, skin: "#E8C09C", shirt: "#B45A8A", pants: "#2F2A33" }, k2: { hair: "short", hairColor: "#4A444A", skin: "#CE9C74", shirt: "#5E8A62", pants: "#3B3540" }, k3: { hair: "long", hairColor: "#4A2E24", skin: "#EFCBAC", shirt: "#F0A23C", pants: "#2E3A5A" }, k4: { hair: "greyBun", hairColor: "#BDB6B0", skin: "#D8AC88", shirt: "#6E6AA0", pants: "#2F2A33", wrinkles: true },
  k5: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#D8D2C4", pants: "#3A3438" }, k6: { hair: "bun", hairColor: "#4A2E24", skin: "#E6B994", shirt: "#4AA0A0", pants: "#3B3540" }, k7: { hair: "short", hairColor: D, skin: "#DDB088", shirt: "#C8503E", pants: "#2E3448", glasses: true }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#C99670", shirt: "#8A94A8", pants: "#3A3438", wrinkles: true }, k9: { hair: "long", hairColor: D, skin: "#F2D0B2", shirt: "#9CC860", pants: "#34343E" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#C83A4E", robe: "#C83A4E", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#7A1E2E" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#2E6E8A", robe: "#2E6E8A", pants: "#E8E4DA", headwear: "khanDong" },
  cv: { hair: "short", hairColor: "#8A868A", skin: "#D6A880", shirt: "#2A3A44", robe: "#2A3A44", pants: "#E9E4D8", headwear: "khanDong", prop: "dan" }, cv2: { hair: "short", hairColor: D, skin: "#C8936A", shirt: "#44344A", robe: "#44344A", pants: "#E9E4D8", headwear: "khanDong", prop: "trong" },
  dong: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#D8281E", robe: "#D8281E", pants: "#D8281E", belt: "#F2BE26", headwear: "phuDien", hatColor: "#D8281E", hauDong: true },
  ca: { hair: "short", hairColor: D, skin: "#DBAE86", shirt: "#6E8A4E", pants: "#5A7440", collar: "quanPhuc" }, tn1: { hair: "short", hairColor: D, skin: "#C88E66", shirt: "#E8A33A", pants: "#33303E" }, tn2: { hair: "messy", hairColor: D, skin: "#DDB088", shirt: "#4E9A6A", pants: "#2E3448" },
  yt: { hair: "bun", hairColor: D, skin: "#F2D0B2", shirt: "#8CCFD8", pants: "#8CCFD8" },
};
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; r?: number; them?: Partial<CharacterLook> }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, r, them }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...DMY[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg></g>
);

/* ---------- Đám mây dáng người trùm khăn ---------- */
const DANG = "M-26 -196 Q26 -214 62 -176 Q92 -142 84 -96 Q132 -84 150 -36 Q196 -22 204 34 Q252 56 244 108 Q268 150 222 176 Q180 208 128 188 Q76 214 26 194 Q-30 216 -78 188 Q-134 206 -176 172 Q-222 148 -204 100 Q-216 50 -170 30 Q-164 -26 -118 -42 Q-104 -84 -76 -98 Q-88 -160 -26 -196Z";
/** gốc = giữa, cao ~400, rộng ~460. cui = nghiêng cúi xuống (độ); am = ánh nắng chiều; mep = mép cắt ghép thấy rõ */
export const MayMau: React.FC<{ x: number; y: number; s?: number; cui?: number; am?: boolean; mep?: boolean; o?: number }> = ({ x, y, s = 1, cui = 0, am, mep, o = 1 }) => {
  const f = useCurrentFrame(), id = useUid(), c = am ? ["#FFFDF2", "#FFD9A8", "#E8A884"] : ["#FFFFFF", "#E4EEF6", "#B4CADC"];
  return (
    <g transform={`translate(${x + (mep ? 0 : Math.sin(f / 50) * 5)} ${y}) scale(${s})`} opacity={o}><defs><linearGradient id={id} x1="0" y1="0" x2=".25" y2="1"><stop offset="0%" stopColor={c[0]} /><stop offset="60%" stopColor={c[0]} /><stop offset="100%" stopColor={c[1]} /></linearGradient></defs>
      {am && <Quang x={0} y={0} r={420} k={0.9} c="#FFE8B0" />}
      {/* dải mây nền dưới chân */}<path d="M-330 200 Q-340 160 -280 164 Q-240 130 -190 160 Q-60 140 40 164 Q160 132 230 160 Q300 134 330 176 Q372 190 330 214 Q0 240 -330 200Z" fill={c[1]} opacity={0.9} />
      <g transform={`rotate(${cui} 0 190)`}>{[[-150, 110, 74], [-196, 160, 52], [160, 90, 72], [204, 150, 54], [0, 178, 60], [100, 170, 50], [-90, 182, 46], [96, 6, 44], [-112, 18, 46]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r + 9} fill={c[0]} stroke={mep ? "#fff" : c[2]} strokeWidth={mep ? 8 : 5} strokeOpacity={mep ? 1 : 0.6} />)}<path d={DANG} fill={`url(#${id})`} stroke={mep ? "#fff" : c[2]} strokeWidth={mep ? 8 : 5} strokeOpacity={mep ? 1 : 0.7} strokeLinejoin="round" />
        {/* nếp khăn trùm: vành khăn ôm khoảng trống tròn (không mặt), hai vạt khăn đổ xuống vai */}
        <path d="M-40 -58 Q-62 -128 -8 -152 Q48 -160 50 -96 Q50 -58 28 -34 Q-4 -14 -40 -58Z" fill={c[1]} opacity={0.95} /><path d="M-66 -96 Q-76 -170 -6 -180 Q74 -178 74 -96 Q74 -48 106 -16 M-66 -96 Q-62 -44 -104 -4" stroke={c[2]} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />
        <path d="M-40 -20 Q-86 60 -110 150 M20 -14 Q10 80 24 160 M66 -4 Q116 60 150 140" stroke={c[2]} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} /></g></g>
  );
};

/* ---------- Cây hương đá ---------- */
/** gốc (0,0) = giữa mặt đất dưới đế; cao ~600. nghieng = độ ngả sang phải của phần cột; do = đã gãy khỏi đế; nut = vết nứt chân; moi = dựng lại, có đai đá, đế rộng */
export const CayHuong: React.FC<{ x?: number; y?: number; s?: number; nghieng?: number; nut?: boolean; moi?: boolean; huong?: boolean; vo?: boolean }> = ({ x = 640, y = 1330, s = 1, nghieng = 0, nut, moi, huong = true, vo }) => {
  const f = useCurrentFrame(), c = moi ? ["#E4DECE", "#C2BAA6", "#98907E"] : ["#C6C2B4", "#A29E90", "#7C786C"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={14} cy={4} rx={moi ? 170 : 124} ry={20} fill="#000" opacity={0.25} />
      {moi && <P d="M-150 0 L-138 -34 H138 L150 0Z" f={c[2]} w={6} />}
      <g transform={moi ? "translate(0 -30)" : undefined}><P d="M-100 0 L-92 -46 H92 L100 0Z" f={c[1]} /><P d="M-76 -46 L-70 -84 H70 L76 -46Z" f={c[0]} /><path d="M-86 -24 H86 M-62 -66 H62" stroke={c[2]} strokeWidth={5} />
        {nut && <path d="M-20 -84 L-34 -62 L-12 -46 L-30 -22 L-14 0 M44 -84 L56 -58 L40 -44" stroke={LN} strokeWidth={6} fill="none" strokeLinejoin="round" />}
        <g transform={`rotate(${nghieng} ${nghieng ? 34 : 0} -84)`}><P d="M-44 -84 L-38 -442 H38 L44 -84Z" f={c[0]} /><path d="M-14 -96 V-430 M14 -96 V-430" stroke={c[2]} strokeWidth={5} opacity={0.7} /><path d="M26 -92 L22 -436 H36 L42 -92Z" fill={c[2]} opacity={0.45} />
          {/* mây chạm nổi quấn thân */}{[-150, -250, -350].map((k, i) => <path key={k} d={`M-34 ${k} q14 -26 30 -6 q-10 14 -18 4 M34 ${k - 40} q-14 -26 -30 -6 q10 14 18 4`} stroke={c[2]} strokeWidth={5} fill="none" strokeLinecap="round" opacity={i % 2 ? 0.8 : 1} />)}
          <P d="M-40 -442 Q-70 -452 -84 -486 H84 Q70 -452 40 -442Z" f={c[1]} /><path d="M-52 -460 q12 -20 24 0 q14 -20 28 0 q14 -20 28 0 q12 -18 22 -2" stroke={c[2]} strokeWidth={5} fill="none" /><P d="M-104 -486 H104 V-512 H-104Z" f={c[0]} />
          {!vo && <g><P d="M-70 -512 Q-74 -580 -46 -586 Q0 -620 46 -586 Q74 -580 70 -512Z" f={c[1]} w={5} /><path d="M-18 -582 q18 -20 36 0" stroke={c[2]} strokeWidth={5} fill="none" /><P d="M-38 -556 Q-42 -512 -22 -512 H22 Q42 -512 38 -556Z" f="#3E74B0" w={5} /><path d="M-36 -540 Q0 -530 36 -540" stroke="#DCEAF6" strokeWidth={5} fill="none" /><ellipse cy={-556} rx={38} ry={8} fill="#CDB48A" stroke={LN} strokeWidth={5} />
            {huong && !nghieng && <g>{[-16, 0, 16].map((k) => <g key={k}><path d={`M${k * 0.6} -556 L${k} -626`} stroke="#A8322A" strokeWidth={5} /><circle cx={k} cy={-628} r={5} fill="#FF9A3C" /></g>)}<path d={`M0 -640 q${Math.sin(f / 16) * 22} -50 4 -96 t${Math.sin(f / 21) * 26} -90`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.45} strokeLinecap="round" /></g>}</g>}</g></g>
    </g>
  );
};
/** đống đá vụn, đá đế vỡ dưới chân cột đổ. day = chăng dây */
export const DongDa: React.FC<{ day?: boolean; it?: boolean }> = ({ day, it }) => <g>
  {(it ? [[700, 1330, 60, 0], [770, 1344, 46, 1], [650, 1350, 40, 2]] : [[700, 1300, 84, 0], [790, 1290, 92, 1], [870, 1300, 78, 2], [740, 1226, 74, 1], [826, 1206, 70, 2], [650, 1346, 60, 2], [750, 1356, 80, 1], [846, 1356, 74, 0], [920, 1350, 54, 1], [874, 1236, 44, 0]]).map(([x, y, r, k], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${k * 47 + i * 9})`} d={`M${-r} ${r * 0.2} L${-r * 0.6} ${-r * 0.6} L${r * 0.3} ${-r * 0.7} L${r} ${-r * 0.1} L${r * 0.6} ${r * 0.6} L${-r * 0.5} ${r * 0.6}Z`} fill={["#C6C2B4", "#A29E90", "#8E8A7C"][k]} stroke={LN} strokeWidth={6} strokeLinejoin="round" />)}
  <P d="M560 1372 Q556 1410 580 1410 H602 L612 1376 L590 1384Z" f="#3E74B0" w={5} /><P d="M636 1398 l30 -16 l10 26 l-26 6Z" f="#3E74B0" w={5} />
  {day && <g>{[[540, 1290], [1010, 1330], [560, 1470], [980, 1480]].map(([x, y], i) => <P key={i} d={`M${x} ${y} v-130`} s={LN} w={16} />)}<path d="M540 1180 Q780 1230 1010 1210 M560 1350 Q770 1410 980 1360 M540 1180 L560 1350" stroke="#E8483A" strokeWidth={14} fill="none" /><path d="M540 1180 Q780 1230 1010 1210 M560 1350 Q770 1410 980 1360" stroke="#fff" strokeWidth={14} strokeDasharray="28 28" fill="none" /></g>}
</g>;

/* ---------- Bà Ngần đỡ cây hương (nhìn từ phía sau) ---------- */
/** đứng cạnh phải cột đang nghiêng 22 độ trong <San>: quay lưng, ghé vai trái khung vào cột, chân choãi, tay chìa che bọn trẻ */
export const BaDo: React.FC<{ run?: boolean }> = ({ run = true }) => { const f = useCurrentFrame(), a = run ? Math.sin(f / 2.2) * 1.3 : 0; return (
  <g transform={`translate(${a} 0)`} strokeLinejoin="round" strokeLinecap="round"><ellipse cx={890} cy={1362} rx={120} ry={16} fill="#000" opacity={0.25} />
    {/* chân choãi */}<path d="M852 1210 L836 1346 M900 1210 L966 1340" stroke={LN} strokeWidth={50} fill="none" /><path d="M852 1210 L836 1346 M900 1210 L966 1340" stroke="#2F2A2C" strokeWidth={39} fill="none" /><path d="M808 1356 h48 M944 1356 l46 -14" stroke={LN} strokeWidth={26} /><path d="M810 1356 h44 M946 1355 l42 -13" stroke={DA_NGAN} strokeWidth={15} />
    {/* tay phải với lên giữ cột */}<path d="M888 1076 Q930 1000 878 946" stroke={LN} strokeWidth={40} fill="none" /><path d="M888 1076 Q930 1000 880 950" stroke={AO_NGAN} strokeWidth={29} fill="none" /><circle cx={862} cy={944} r={19} fill={DA_NGAN} stroke={LN} strokeWidth={6} />
    {/* thân áo nâu nghiêng vào cột */}<path d="M812 1064 Q850 1034 902 1066 Q930 1140 926 1232 Q876 1252 826 1232 Q820 1150 806 1092Z" fill={AO_NGAN} stroke={LN} strokeWidth={7} /><path d="M856 1050 Q872 1140 876 1238" stroke="#5E3618" strokeWidth={5} fill="none" /><path d="M828 1090 q14 40 10 80 M900 1100 q6 40 2 90" stroke="#5E3618" strokeWidth={5} fill="none" opacity={0.7} />
    {/* tay trái chìa ra che đầu bọn trẻ */}<path d="M822 1078 Q776 1106 716 1120" stroke={LN} strokeWidth={40} fill="none" /><path d="M822 1078 Q776 1106 724 1118" stroke={AO_NGAN} strokeWidth={29} fill="none" /><circle cx={704} cy={1122} r={19} fill={DA_NGAN} stroke={LN} strokeWidth={6} />
    {/* đầu bạc búi tó, cúi vào cột */}<path d="M826 1052 Q856 1072 890 1050 L884 1034 H832Z" fill={KHAN_NGAN} stroke={LN} strokeWidth={6} /><circle cx={856} cy={996} r={49} fill="#DAD5CE" stroke={LN} strokeWidth={7} /><circle cx={866} cy={950} r={19} fill="#DAD5CE" stroke={LN} strokeWidth={6} /><path d="M822 984 Q856 962 892 982 M826 1010 Q856 994 890 1010" stroke="#A8A29C" strokeWidth={5} fill="none" />
  </g>); };

/* ---------- Sân đền ---------- */
export type Gio = "ngay" | "chieu" | "dem" | "thu" | "am";
export const MAU: Record<Gio, { t: string[]; doi: string[]; san: string[]; vach: string; ngoi: string; tuong: string }> = {
  ngay: { t: ["#58A8DC", "#A8D8EC", "#E8F4E4"], doi: ["#8EBE8A", "#5E9A5E", "#3F7A48"], san: ["#D08A64", "#B8704E"], vach: "#9A5638", ngoi: "#B8482E", tuong: "#F2DFB4" },
  am: { t: ["#6E98C0", "#B8CCD4", "#EAE4D0"], doi: ["#93B08E", "#648A66", "#456C4E"], san: ["#C08468", "#A66A50"], vach: "#8A5240", ngoi: "#A8462E", tuong: "#E8D6B0" },
  chieu: { t: ["#6A5E98", "#EC9470", "#FCD694"], doi: ["#A08A74", "#74705A", "#505A48"], san: ["#C47A58", "#9E5C44"], vach: "#7E4634", ngoi: "#A03E2C", tuong: "#F0CC98" },
  thu: { t: ["#5C94C4", "#F2C8A0", "#FFE9B8"], doi: ["#C8AE62", "#A88A44", "#7E7440"], san: ["#D49468", "#B87850"], vach: "#9A5C3A", ngoi: "#B8482E", tuong: "#F6E0B0" },
  dem: { t: ["#0C1230", "#22285A", "#4A3E6E"], doi: ["#26305A", "#1C2646", "#141C36"], san: ["#5E4A58", "#443848"], vach: "#33293A", ngoi: "#5E2C34", tuong: "#8E7A6E" },
};
export const Troi: React.FC<{ c: string[]; y: number }> = ({ c, y }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={`${(i * 100) / (c.length - 1)}%`} stopColor={k} />)}</linearGradient></defs><rect x={-300} y={-800} width={W + 600} height={y + 820} fill={`url(#${id})`} /></g>; };
export const Sao: React.FC<{ n?: number; h?: number }> = ({ n = 34, h = 500 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={r01(i, 1) * W} cy={r01(i, 2) * h} r={2 + r01(i, 3) * 3} fill="#EAF0FF" opacity={0.4 + 0.4 * Math.sin(f / 13 + i)} />)}</g>; };
export const Cay: React.FC<{ x: number; y: number; s?: number; c: string[] }> = ({ x, y, s = 1, c }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-16 0 Q-6 -90 -14 -170 H16 Q8 -90 20 0Z" f="#6E4A34" /><P d="M-130 -170 Q-160 -250 -86 -280 Q-70 -360 10 -346 Q90 -370 108 -286 Q170 -250 132 -176 Q70 -130 0 -156 Q-70 -130 -130 -170Z" f={c[1]} /><path d="M-90 -250 Q-60 -310 0 -306 M20 -240 Q70 -280 96 -240" stroke={c[0]} strokeWidth={14} fill="none" strokeLinecap="round" /></g>;
/** lá rụng rải sân */
export const LaRung: React.FC<{ n?: number; y0?: number; y1?: number; bay?: boolean }> = ({ n = 60, y0 = 1080, y1 = 1900, bay }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const u = r01(i, 21), s = 0.6 + u * 0.9; return <path key={i} transform={`translate(${r01(i, 22) * 1240 - 80} ${y0 + u * (y1 - y0)}) rotate(${r01(i, 23) * 360}) scale(${s})`} d="M-26 0 Q-6 -20 26 0 Q-6 20 -26 0Z M-34 0 H20" fill={["#D88A2E", "#E8B23E", "#B85A2A", "#A88A3A"][i % 4]} stroke={LN} strokeWidth={3.4} />; })}{bay && Array.from({ length: 9 }).map((_, i) => { const u = ((f + i * 31) % 150) / 150; return <path key={i} transform={`translate(${r01(i, 25) * 1100 + Math.sin(f / 16 + i) * 60} ${200 + u * 1300}) rotate(${f * 3 + i * 50})`} d="M-24 0 Q-6 -18 24 0 Q-6 18 -24 0Z" fill={["#E8B23E", "#D88A2E"][i % 2]} stroke={LN} strokeWidth={4} />; })}</g>; };
/** ngôi đền ba gian, chân (330,1040) */
export const Den: React.FC<{ m: (typeof MAU)[Gio]; dem?: boolean }> = ({ m, dem }) => <g>
  <P d="M40 1000 V790 H600 V1000Z" f={m.tuong} w={7} />{[90, 270, 450].map((x) => <g key={x}><P d={`M${x} 1000 V826 H${x + 110} V1000Z`} f={dem ? "#FFC860" : "#7A2A20"} />{!dem && <path d={`M${x + 55} 826 V1000 M${x + 14} 850 h28 v60 h-28Z M${x + 68} 850 h28 v60 h-28Z`} stroke="#C8783A" strokeWidth={5} fill="none" />}</g>)}{[62, 236, 416, 582].map((x) => <P key={x} d={`M${x - 13} 1000 V786 H${x + 13} V1000Z`} f="#9A3426" w={5} />)}
  <P d="M-20 800 Q30 790 60 690 H580 Q610 790 662 800 Q650 816 620 812 H24 Q-8 816 -20 800Z" f={m.ngoi} w={7} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${84 + i * 40} 696 L${50 + i * 45} 806`} stroke="#000" strokeOpacity={0.22} strokeWidth={5} />)}<P d="M52 694 Q36 660 56 654 Q80 676 100 676 H540 Q560 676 584 654 Q604 660 588 694Z" f="#8E3222" w={6} /><path d="M320 672 q-22 -26 0 -44 q22 18 0 44" fill="#F2BE3A" stroke={LN} strokeWidth={5} />
  <R x={214} y={730} w={212} h={56} f="#8A1E18" k={6} r={4} /><Chu x={320} y={772} s={40} b={900} a="middle" c="#FFD878" w={170}>LINH TỪ</Chu>
  <P d="M20 1000 H620 L650 1052 H-20Z" f="#B0A890" w={7} /><path d="M6 1026 H636" stroke={LN} strokeWidth={5} /></g>;
/** gian bếp và BỜ TƯỜNG BẾP ở mép phải */
const Bep: React.FC<{ m: (typeof MAU)[Gio] }> = ({ m }) => <g><P d="M800 1130 V880 H1320 V1130Z" f={m.tuong} w={7} /><P d="M770 894 L830 770 H1340 V894Z" f={m.ngoi} w={7} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${846 + i * 44} 774 L${800 + i * 46} 890`} stroke="#000" strokeOpacity={0.2} strokeWidth={5} />)}<P d="M930 1130 V940 H1030 V1130Z" f="#5E3A2A" w={6} /></g>;
const TuongBep: React.FC = () => <g><P d="M900 1340 V1126 H1340 V1340Z" f="#C8694A" w={7} />{[0, 1, 2, 3, 4].map((r) => <g key={r}><path d={`M900 ${1168 + r * 40} H1340`} stroke="#8A3E2A" strokeWidth={4} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${950 + k * 84 + (r % 2) * 42} ${1130 + r * 42} v36`} stroke="#8A3E2A" strokeWidth={4} />)}</g>)}<P d="M884 1130 H1340 V1100 H884Z" f="#E0B08A" w={7} /></g>;
/** đàn lễ nhỏ trước cây hương */
export const DanLe: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-190 -150 H190 V0 H-190Z" f="#D8281E" w={8} /><path d="M-190 -120 q24 26 48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t44 0" stroke="#F6C83A" strokeWidth={8} fill="none" /><P d="M-204 -172 H204 V-146 H-204Z" f="#F2BE3A" w={7} />{[-130, 130].map((k) => <g key={k}><P d={`M${k - 22} -172 q-14 -44 22 -50 q36 6 22 50Z`} f="#F6F2E6" /><path d={`M${k - 40} -262 q40 -70 80 0 M${k} -222 v-60`} stroke="#3E8A48" strokeWidth={9} fill="none" /><circle cx={k - 24} cy={-280} r={24} fill="#F06A8A" stroke={LN} strokeWidth={5} /><circle cx={k + 24} cy={-284} r={24} fill="#F6C83A" stroke={LN} strokeWidth={5} /><circle cx={k} cy={-304} r={24} fill="#fff" stroke={LN} strokeWidth={5} /></g>)}<P d="M-70 -172 H70 L54 -196 H-54Z" f="#C8963A" />{[-34, 0, 34].map((k) => <circle key={k} cx={k} cy={-214} r={22} fill="#E8483A" stroke={LN} strokeWidth={5} />)}<circle cy={-248} r={22} fill="#F6A83A" stroke={LN} strokeWidth={5} /></g>;
/** cờ hội treo dây */
export const CoHoi: React.FC<{ y?: number }> = ({ y = 560 }) => { const f = useCurrentFrame(); return <g><path d={`M-60 ${y} Q540 ${y + 130} 1140 ${y - 20}`} stroke={LN} strokeWidth={6} fill="none" />{Array.from({ length: 13 }).map((_, i) => { const u = i / 12, x = -40 + u * 1160, yy = y + 4 * 62 * u * (1 - u) - 20 * u * u; return <path key={i} d={`M${x - 32} ${yy} h64 L${x + Math.sin(f / 9 + i) * 8} ${yy + 74}Z`} fill={["#E8382E", "#F6C83A", "#3EA05E", "#F6F2E6", "#3E84C8"][i % 5]} stroke={LN} strokeWidth={5} strokeLinejoin="round" />; })}</g>; };
/** cánh tay giơ điện thoại quay lên trời */
export const GioMay: React.FC<{ x: number; y: number; s?: number; c?: string; da?: string; i?: number; ha?: number; dai?: number }> = ({ x, y, s = 1, c = "#B45A8A", da = "#E8C09C", i = 0, ha = 0, dai = 190 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y + ha + Math.sin(f / 15 + i * 2) * 4}) rotate(${(r01(i, 7) - 0.5) * 16}) scale(${s})`} strokeLinecap="round"><path d={`M0 ${dai} V10`} stroke={LN} strokeWidth={46} /><path d={`M0 ${dai} V60`} stroke={c} strokeWidth={34} /><path d="M0 60 V10" stroke={da} strokeWidth={32} /><R x={-34} y={-112} w={68} h={124} f="#1E2230" k={6} r={12} /><rect x={-26} y={-102} width={52} height={100} rx={6} fill="#A8DCF4" /><path d="M-26 -30 h52 v28 h-52Z" fill="#8EBE8A" /><path d="M-30 -20 h22 M-30 -4 h22" stroke={da} strokeWidth={13} /></g>; };
const DUNG = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8", "k9"];
/** đám đông quay lưng, giơ máy lên trời. hang = [y, cỡ, số người, có giơ máy] */
export const Dam: React.FC<{ hang: [number, number, number, boolean?][]; ha?: number; loc?: string; seed?: number; x0?: number; x1?: number }> = ({ hang, ha, loc, seed = 0, x0 = 0, x1 = W }) => <g style={loc ? { filter: loc } : undefined}>{hang.map(([y, size, n, gio], h) => <g key={h}>{gio && Array.from({ length: n }).map((_, i) => { const k = DUNG[(i * 4 + h * 3 + seed) % 9]; return (i + h) % 4 === 3 ? null : <GioMay key={i} i={i + h * 5} x={x0 + ((i + 0.5 + (h % 2) * 0.4) / n) * (x1 - x0) + size * 0.13} y={y - size * 0.98} s={size / 640} c={DMY[k].shirt} da={DMY[k].skin} ha={ha} />; })}{Array.from({ length: n }).map((_, i) => <Ng key={i} who={DUNG[(i * 4 + h * 3 + seed) % 9]} x={x0 + ((i + 0.5 + (h % 2) * 0.4) / n) * (x1 - x0)} y={y + r01(i, h + 3) * 24} size={size} back seed={i} />)}</g>)}</g>;

/** SÂN ĐỀN đầy khung, kéo dư 300 px mỗi bên. nghieng, da, moi, day: trạng thái cây hương; giua = vẽ giữa cây hương và tường bếp phía trước */
export const San: React.FC<{ g?: Gio; nghieng?: number; nut?: boolean; do_?: boolean; day?: boolean; moi?: boolean; khong?: boolean; huong?: boolean; may?: boolean; sau?: React.ReactNode; children?: React.ReactNode }> = ({ g = "ngay", nghieng = 0, nut, do_, day, moi, khong, huong, may = true, sau, children }) => {
  const m = MAU[g], f = useCurrentFrame(), id = useUid();
  return (
    <g><Troi c={m.t} y={1060} />{g === "dem" && <Sao h={560} />}{g === "dem" && <g><circle cx={880} cy={250} r={74} fill="#FBF2C8" /><Quang x={880} y={250} r={260} k={0.6} c="#FBF2C8" /></g>}{g === "chieu" && <Quang x={880} y={640} r={420} k={0.9} c="#FFD890" />}
      {may && g !== "dem" && [[150, 210, 0.7], [960, 330, 0.6]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + Math.sin(f / 80 + i) * 14} ${y}) scale(${s})`} d="M-120 30 Q-150 -20 -90 -26 Q-70 -80 0 -62 Q50 -96 90 -40 Q150 -40 130 20 Q100 44 -120 30Z" fill="#fff" opacity={g === "chieu" ? 0.35 : 0.75} />)}
      <path d="M-300 860 Q-60 640 200 700 T640 660 T1040 700 T1380 760 V1100 H-300Z" fill={m.doi[0]} /><path d="M-300 940 Q0 800 300 850 T860 800 T1380 860 V1100 H-300Z" fill={m.doi[1]} stroke={LN} strokeOpacity={0.5} strokeWidth={5} />
      <Cay x={690} y={1010} s={0.86} c={[m.doi[0], m.doi[2]]} /><Cay x={-20} y={1010} s={1.1} c={[m.doi[0], m.doi[2]]} /><Den m={m} dem={g === "dem"} /><Bep m={m} />
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={m.san[0]} /><stop offset="100%" stopColor={m.san[1]} /></linearGradient></defs><rect x={-300} y={1050} width={W + 600} height={1200} fill={`url(#${id})`} /><path d="M-300 1050 H1380" stroke={LN} strokeWidth={7} />
      <g stroke={m.vach} strokeWidth={5} opacity={0.65}>{[1090, 1140, 1204, 1284, 1384, 1510, 1670, 1870, 2100].map((y) => <path key={y} d={`M-300 ${y} H1380`} />)}{Array.from({ length: 23 }).map((_, i) => <path key={i} d={`M${540 + (i - 11) * 74} 1052 L${540 + (i - 11) * 230} 2200`} />)}</g>
      <TuongBep />{sau}
      {!khong && (do_ ? <g><CayHuong nghieng={51} vo nut /><DongDa day={day} /></g> : <CayHuong nghieng={nghieng} nut={nut} moi={moi} huong={huong} />)}
      {children}{g === "dem" && <rect x={-300} y={-300} width={W + 600} height={2600} fill="#141840" opacity={0.18} />}
    </g>
  );
};

/* ---------- Tấm ảnh ---------- */
export const VB: [number, number, number, number] = [110, 250, 940, 1175];           // ô cắt cố định của mọi tấm ảnh, tỉ lệ 4:5
const Bui2: React.FC = () => <g>{Array.from({ length: 11 }).map((_, i) => <ellipse key={i} cx={480 + r01(i, 3) * 420} cy={1330 + r01(i, 4) * 60} rx={60 + r01(i, 5) * 60} ry={26 + r01(i, 6) * 24} fill="#F2DCC0" opacity={0.6} />)}</g>;
export type KieuAnh = "do" | "quet" | "nhin" | "mua" | "rac" | "diu" | "trong";
/** nội dung tấm ảnh, đặt trong <svg viewBox={VB}>. ba = còn bà Ngần; vet = vệt nhòe chỗ vừa xóa */
export const TrongAnh: React.FC<{ k?: KieuAnh; ba?: boolean; may?: boolean; vet?: boolean; mayX?: number; mayY?: number; baO?: number; nhoe?: boolean }> = ({ k = "do", ba, may, vet, mayX = 480, mayY = 460, baO = 1, nhoe }) => {
  const f = useCurrentFrame();
  const Tre = <g><Ng who="t2" x={500} y={1420} size={300} e="surprised" p="cheer" seed={1} r={-7} /><Ng who="t1" x={606} y={1424} size={306} e="surprised" p="flail" seed={2} r={-8} /><Ng who="t3" x={716} y={1410} size={296} e="surprised" p="flail" seed={3} r={-9} /></g>;
  const Ngan = <g opacity={baO} style={nhoe ? { filter: "blur(13px)" } : undefined}>{k === "do" ? <BaDo run={false} /> : k === "mua" ? <g><P d="M790 1360 V1290 H900 V1360Z" f="#8A6A4A" /><g><path d="M812 1010 Q750 930 690 790" stroke={LN} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M812 1010 Q750 930 690 790" stroke={AO_NGAN} strokeWidth={23} fill="none" strokeLinecap="round" /></g><Ng who="ngan" x={842} y={1294} size={450} e="determined" /></g>
    : k === "rac" ? <g><Ng who="ngan" x={862} y={1376} size={440} e="neutral" p="bow" them={{ prop: "tap:damMayBao" }} /></g> : k === "diu" ? <g><Ng who="k4" x={940} y={1384} size={420} e="happy" p="point" flip them={{ beCon: "#F6A8B4" }} /><Ng who="ngan" x={810} y={1392} size={440} e="happy" p="point" /></g>
    : k === "nhin" ? <Ng who="ngan" x={866} y={1384} size={450} p="hold" them={{ tap: "damMayKhan damMayNhinLen", prop: "tap:damMayChoi" }} /> : <g transform={`rotate(${Math.sin(f / 9) * 1.5} 866 1384)`}><Ng who="ngan" x={866} y={1384} size={450} p="hold" e="neutral" r={-5} them={{ tap: "damMayKhan damMayNhinXuong", prop: "tap:damMayChoi" }} /></g>}</g>;
  return (
    <San g={k === "mua" ? "am" : k === "diu" ? "thu" : "ngay"} nghieng={k === "do" ? 22 : 0} nut={k === "do"} huong={k !== "mua"} may={false} sau={k === "do" ? <g>{[["k7", 200, 1190, 1], ["k3", 300, 1210, 0], ["k8", 130, 1230, 0]].map(([w, x, y, b], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={330} p="flail" back={!!b} e="surprised" seed={i} flip r={-6} />)}</g> : undefined}>
      {k === "do" && <g><Bui2 />{ba && Ngan}{!ba && vet && <g opacity={0.8}>{[1180, 1250, 1320].map((y, i) => <path key={y} d={`M806 ${y} q40 -16 80 0 t70 4`} stroke={["#D99A74", "#C88462", "#D08E6A"][i]} strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.75} />)}</g>}{Tre}</g>}
      {k === "quet" && <g><DanLe x={400} y={1390} s={0.86} /></g>}{k === "nhin" && <DanLe x={400} y={1390} s={0.86} />}{k === "rac" && <g>{[["k1", 260, 1330], ["k5", 390, 1350], ["k9", 500, 1330]].map(([w, x, y], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={440} back seed={i} />)}{[[780, 1396], [820, 1410], [720, 1404]].map(([x, y], i) => <P key={i} d={`M${x} ${y} l34 -8 v14 l-34 6Z`} f="#A8E0F0" w={4} />)}</g>}
      {k === "mua" && <g><P d="M520 800 Q640 660 760 800 Q640 830 520 800Z" f="#EBD9A4" w={7} /><path d="M640 700 L570 806 M640 700 V814 M640 700 L712 806" stroke="#B89A5A" strokeWidth={5} /></g>}
      {k !== "do" && ba && Ngan}
      {k === "diu" && <LaRung n={18} y0={1100} y1={1420} />}
      {k === "mua" && <g stroke="#E8F4FC" strokeWidth={6} opacity={0.75} strokeLinecap="round">{Array.from({ length: 60 }).map((_, i) => { const y = 250 + ((r01(i, 2) * 1200 + f * 26) % 1200); return <path key={i} d={`M${100 + r01(i, 1) * 980} ${y} l-14 56`} />; })}</g>}
      {may && <MayMau x={mayX} y={mayY} s={0.96} mep />}
    </San>
  );
};
/** TẤM ẢNH: (x,y) = góc trái trên, w = bề ngang, cao = w × 1,25. z = phóng to [tâm x, tâm y, hệ số] theo tọa độ sân */
export const Anh: React.FC<{ x: number; y: number; w: number; vien?: number; z?: [number, number, number] } & React.ComponentProps<typeof TrongAnh>> = ({ x, y, w, vien = 0, z, ...r }) => { const vb = z ? [Math.min(VB[0] + VB[2] * (1 - 1 / z[2]), Math.max(VB[0], z[0] - VB[2] / z[2] / 2)), Math.min(VB[1] + VB[3] * (1 - 1 / z[2]), Math.max(VB[1], z[1] - VB[3] / z[2] / 2)), VB[2] / z[2], VB[3] / z[2]] : VB; return (
  <g>{vien > 0 && <rect x={x - vien} y={y - vien} width={w + vien * 2} height={w * 1.25 + vien * 2} fill="#FFFDF6" stroke={LN} strokeWidth={7} rx={6} />}<svg x={x} y={y} width={w} height={w * 1.25} viewBox={vb.join(" ")} overflow="hidden"><TrongAnh {...r} /></svg></g>); };
export const len = (f: number, a: number, b: number, u: number, v: number) => interpolate(f, [a, b], [u, v], clamp);
export const Tim: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#F0405E" }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 30 Q-46 0 -34 -24 Q-18 -44 0 -18 Q18 -44 34 -24 Q46 0 0 30Z" fill={c} stroke={LN} strokeWidth={4} strokeLinejoin="round" />;
