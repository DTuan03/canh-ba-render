import React from "react";
import { useCurrentFrame } from "remotion";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Chu, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Một triệu, tên bạn vào bài văn" (23/12/2026): đồ dùng chung của các file BaiVan*.tsx.
 * ĐÀN NGUYỆT: <Dan day="hai|dut|mot"> thùng tròn như trăng, cần dài, bốn trục, hai dây; sau ba lần đứt chỉ còn MỘT dây.
 * ĐÔI PHÁCH CỦA SAO: <Phach> hai thanh tre đẽo vụng, buộc dây đỏ xanh, một thanh khắc ngôi sao năm cánh lệch.
 * BÀI VĂN: <ToVan> giấy dó vàng, dòng gốc là nét mực uốn (không chép lời văn), tên người bằng bút bi xanh chen giữa, cạnh ghi "1tr".
 * ĐỀN: sơn son thếp vàng, cột đỏ, đèn lồng, đêm rượu chát; chiếu hoa cói viền ngọc bích. */
export { clamp, Chu, FONT, Khoi, P, Quang, R, r01, useHas } from "./ToSoChung";
export { LN };
export const useUid = () => `baiVan-${uidGoc()}-`;
export const DO = "#B8241E", DO2 = "#7E1420", RUOU = "#3A1026", VANG = "#F0BC44", NGOC = "#1F7A6A", CHIEU = "#EBCB7E", CHIEU2 = "#B58A3E";
export const DA_CHAT = "#D9A67E", AO_CHAT = "#4A3A78", DA_THON = "#B07A50", AO_THON = "#93A078", DA_SAO = "#D8A478", AO_SAO = "#F4E9C8";

const D = "#1D1820";
const CHAT: CharacterLook = { hair: "short", hairColor: "#8E888C", skin: DA_CHAT, shirt: AO_CHAT, robe: AO_CHAT, pants: "#F1ECE0", headwear: "khanDong", wrinkles: true, tap: "baiVanRia" };
const CHAT_NHA: CharacterLook = { ...CHAT, headwear: undefined, robe: undefined, shirt: "#B98A5A", pants: "#4A4450", collar: "canh" };
const THON: CharacterLook = { hair: "short", hairColor: "#C9C5BE", skin: DA_THON, shirt: AO_THON, pants: "#4A5040", collar: "quanPhuc", wrinkles: true, build: "thin", tap: "baiVanTuiPhach" };
const SAO: CharacterLook = { hair: "messy", hairColor: D, skin: DA_SAO, shirt: AO_SAO, pants: "#3E5A8A", child: true, tap: "baiVanAoRong", feet: "bare" };
export const TL: Record<string, CharacterLook> = {
  chat: CHAT, chatNha: CHAT_NHA, chatTre: { ...CHAT_NHA, hairColor: "#2A2428", wrinkles: false, shirt: "#5C86A8" }, thon: THON, sao: SAO,
  phach: { hair: "short", hairColor: D, skin: "#E6BE98", shirt: "#3E8A5A", robe: "#3E8A5A", pants: "#F1ECE0", headwear: "khanDong" },
  thay: { hair: "bald", hairColor: "#EDEAE2", skin: "#C8946A", shirt: "#7A5A40", pants: "#4A4038", beard: "#F2EFE8", wrinkles: true, build: "thin", collar: "canh" },
  chatBe: { hair: "short", hairColor: D, skin: DA_CHAT, shirt: "#C9573E", pants: "#3E4A5A", child: true, feet: "bare" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#F2C24A", robe: "#F2C24A", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#B8241E" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#F2C24A", robe: "#F2C24A", pants: "#E8E4DA", headwear: "khanDong" },
  giau: { hair: "short", hairColor: D, skin: "#EBC09A", shirt: "#2456A8", pants: "#1E2A4A", build: "stout", tap: "baiVanVest" },
  k1: { hair: "short", hairColor: D, skin: "#E6BC98", shirt: "#2E9AA8", pants: "#2F2A33", tap: "baiVanVest" }, k2: { hair: "long", hairColor: "#5A2E20", skin: "#F2D2B4", shirt: "#F07A9A", pants: "#3B3540", tap: "baiVanChuoi" }, k3: { hair: "bun", hairColor: D, skin: "#E8C09C", shirt: "#8A5AC0", pants: "#2F2A33", tap: "baiVanChuoi" },
  k4: { hair: "short", hairColor: "#6A646A", skin: "#D8A880", shirt: "#F2EEE4", pants: "#3B3540", collar: "soMi", glasses: true }, k5: { hair: "bald", hairColor: D, skin: "#D29E74", shirt: "#E88A2E", pants: "#3B3540", build: "stout" }, k6: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D8AC88", shirt: "#4A9A5A", pants: "#2F2A33", wrinkles: true },
  k7: { hair: "long", hairColor: D, skin: "#EFCBAC", shirt: "#F4D04A", pants: "#3B3540" }, k8: { hair: "messy", hairColor: "#2A2226", skin: "#CE9C74", shirt: "#5A8AD0", pants: "#3A3438" },
  t1: { hair: "haiBim", tie: "#F07A9A", hairColor: D, skin: "#EFC8A6", shirt: "#F2C040", pants: "#3E5A8A", child: true }, t2: { hair: "short", hairColor: D, skin: "#D8A478", shirt: "#4AA0C8", pants: "#3A3A48", child: true }, t3: { hair: "messy", hairColor: "#2A2226", skin: "#C88E66", shirt: "#7AB84A", pants: "#4A4450", child: true }, t4: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#F08AA8", pants: "#5A4A7A", child: true }, t5: { hair: "short", hairColor: "#3A2A20", skin: "#DDB088", shirt: "#E8683A", pants: "#34507A", child: true, glasses: true },
};
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; talk?: boolean; r?: number; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, talk, r, them }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);
export const KH = ["k1", "k2", "k5", "k3", "k4", "k7", "k6", "k8"];

/* ---------- NHỊP PHÁCH CỦA SAO: ba tiếng đều, tiếng thứ tư vội (giây trong một vòng 2,6 giây; khớp scripts/tao-tieng-bai-van.py) ---------- */
export const NHIP = [0, 0.6, 1.2, 1.62], VONG = 2.6;
/** 1 → 0 sau mỗi tiếng gõ; bat = giây bắt đầu vòng đầu */
export const go = (f: number, bat = 0) => { const t = f / 30 - bat; if (t < 0) return 0; const u = t % VONG; let k = 0; for (const n of NHIP) if (u >= n) k = Math.max(k, 1 - (u - n) / 0.26); return Math.max(0, k); };

/* ---------- ĐÀN NGUYỆT ---------- */
export type Day = "hai" | "dut" | "mot" | "khong";
/** gốc = tâm thùng đàn, bán kính 150; cần chạy sang phải tới x≈760. day: hai dây / vừa đứt một dây (quăn bật lên) / chỉ còn một dây. rung = biên độ rung dây */
export const Dan: React.FC<{ x?: number; y?: number; s?: number; r?: number; day?: Day; rung?: number; nu?: number }> = ({ x = 0, y = 0, s = 1, r = 0, day = "hai", rung = 0, nu }) => {
  const f = useCurrentFrame(), id = useUid(), a = Math.sin(f * 2.3) * rung, d = nu ?? 1, q = Math.sin(f / 4) * 10 * (1 - d * 0.6);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <defs><radialGradient id={id} cx="38%" cy="34%" r="78%"><stop offset="0%" stopColor="#F6D79A" /><stop offset="62%" stopColor="#DFA758" /><stop offset="100%" stopColor="#B9773A" /></radialGradient></defs>
      {/* cần, đầu đàn, bốn trục */}
      <path d="M120 -26 H640 L662 -34 H742 Q786 -40 792 -82 Q826 -44 806 6 Q786 44 740 36 H662 L640 26 H120Z" fill="#6A3420" stroke={LN} strokeWidth={9} /><path d="M140 -12 H636" stroke="#A8623A" strokeWidth={8} opacity={0.7} />
      {[[676, -1], [716, -1], [676, 1], [716, 1]].map(([a0, k], i) => <g key={i}><path d={`M${a0} ${k * 34} V${k * 84}`} stroke={LN} strokeWidth={26} /><path d={`M${a0} ${k * 34} V${k * 84}`} stroke="#E8D9B4" strokeWidth={13} /></g>)}
      <circle r={156} fill="#6A3420" stroke={LN} strokeWidth={10} /><circle r={136} fill={`url(#${id})`} stroke={LN} strokeWidth={6} /><path d="M-100 -70 Q-30 -122 70 -98 M-112 34 Q-70 100 20 116" stroke="#fff" strokeOpacity={0.32} strokeWidth={8} fill="none" />{[-70, -34, 40, 78].map((b) => <path key={b} d={`M${-Math.sqrt(16000 - b * b)} ${b} Q0 ${b + 14} ${Math.sqrt(16000 - b * b)} ${b - 4}`} stroke="#A8682E" strokeWidth={4} fill="none" opacity={0.4} />)}
      {/* phím cao */}{[70, 118, 178, 236, 300, 362, 430, 500, 574].map((p, i) => <path key={p} d={`M${p} ${-30 + (i < 2 ? -6 : 0)} V${30 + (i < 2 ? 6 : 0)}`} stroke={LN} strokeWidth={17} />)}{[70, 118, 178, 236, 300, 362, 430, 500, 574].map((p, i) => <path key={p} d={`M${p} ${-28 + (i < 2 ? -6 : 0)} V${28 + (i < 2 ? 6 : 0)}`} stroke="#F6EFD8" strokeWidth={8} />)}
      <path d="M-94 -40 V40" stroke={LN} strokeWidth={26} /><path d="M-94 -38 V38" stroke="#7A4022" strokeWidth={14} />
      {/* dây */}
      {day !== "khong" && <g fill="none"><path d={`M-94 -14 Q270 ${-15 + a} 660 -14`} stroke={LN} strokeWidth={8} /><path d={`M-94 -14 Q270 ${-15 + a} 660 -14`} stroke="#FFF8E0" strokeWidth={4} /></g>}
      {day === "hai" && <g fill="none"><path d={`M-94 14 Q270 ${14 - a} 660 14`} stroke={LN} strokeWidth={8} /><path d={`M-94 14 Q270 ${14 - a} 660 14`} stroke="#FFF8E0" strokeWidth={4} /></g>}
      {day === "dut" && [LN, "#FFF8E0"].map((c, i) => <g key={c} stroke={c} strokeWidth={i ? 5 : 11} fill="none"><path d={`M-94 14 C${-40 - 20 * d} ${-40 - 150 * d} ${40 + q} ${-120 - 190 * d} ${120 + q} ${-60 - 150 * d} S${110 + q} ${-10 - 60 * d} ${60 + q} ${-70 - 90 * d}`} /><path d={`M660 14 C${600} ${90 + 60 * d} ${500 + q} ${130 + 100 * d} ${440 + q} ${70 + 70 * d} S${500 + q} ${20 + 40 * d} ${520 + q} ${84 + 70 * d}`} /></g>)}
    </g>
  );
};

/* ---------- ĐÔI PHÁCH TRE ---------- */
const Sao5: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <path d={`M${Array.from({ length: 5 }).map((_, i) => { const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5, k = r * (i === 2 ? 1.16 : i === 4 ? 0.9 : 1); return `${x + Math.cos(a) * k} ${y + Math.sin(a) * k}`; }).join(" L")}Z`} fill="none" stroke="#6A3E1C" strokeWidth={r * 0.2} strokeLinejoin="round" />;
/** một thanh, gốc = giữa, dài 440. moi = thanh gỗ mới bào nhẵn */
const Thanh: React.FC<{ sao?: boolean; moi?: boolean }> = ({ sao, moi }) => moi
  ? <g><rect x={-220} y={-34} width={440} height={68} rx={26} fill="#A8502E" stroke={LN} strokeWidth={9} /><path d="M-190 -14 H180 M-170 12 H190" stroke="#D88A58" strokeWidth={6} strokeLinecap="round" />{sao && <Sao5 x={90} y={0} r={24} />}</g>
  : <g strokeLinejoin="round"><path d="M-220 -26 L-150 -36 L-30 -31 L96 -40 L216 -28 L222 20 L130 36 L10 30 L-120 38 L-216 26Z" fill="#E3C878" stroke={LN} strokeWidth={9} /><path d="M-196 -10 H200" stroke="#FFF0B8" strokeWidth={9} strokeLinecap="round" opacity={0.8} /><path d="M-96 -34 Q-108 0 -98 36 M52 -36 Q40 0 50 32" stroke="#8E7430" strokeWidth={7} fill="none" /><path d="M150 -26 l24 10 M-190 14 l30 6 M-20 16 l36 -4" stroke="#8E7430" strokeWidth={5} />{sao && <Sao5 x={124} y={0} r={23} />}</g>;
/** gốc = giữa đôi. mo = góc mở giữa hai thanh (độ); moi = đôi mới ông Chất đẽo */
export const Phach: React.FC<{ x?: number; y?: number; s?: number; r?: number; mo?: number; moi?: boolean }> = ({ x = 0, y = 0, s = 1, r = 0, mo = 13, moi }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinecap="round"><g transform={`translate(-180 0) rotate(${mo}) translate(180 8)`}><Thanh moi={moi} /></g><g transform={`translate(-180 0) rotate(${-mo}) translate(180 -8)`}><Thanh sao moi={moi} /></g>
    {[LN, moi ? "#F0BC44" : "#D8322A"].map((c, i) => <path key={c} d="M-186 -46 Q-210 0 -186 46 M-164 -50 Q-184 0 -164 50 M-190 30 q-60 40 -30 90 q20 34 -20 66" stroke={c} strokeWidth={i ? 9 : 18} fill="none" />)}{!moi && <path d="M-178 40 q-10 60 -60 70" stroke="#2E6EB8" strokeWidth={9} fill="none" />}</g>
);

/* ---------- GIẤY ---------- */
export const TEN: [string, string][] = [["Anh Quốc Vượng", "1tr"], ["Chị Thu Hằng", "1tr"], ["Cả nhà anh Tùng", "3tr"], ["Công ty Phát Lộc", "5tr"], ["Chị Bích Ngọc", "1tr"], ["Anh Mạnh Cường", "1tr"], ["Cả nhà chị Yến", "3tr"], ["Anh Đức Thịnh", "1tr"], ["Công ty Đại Phú", "5tr"], ["Chị Lan Phương", "1tr"], ["Anh Xuân Bách", "1tr"], ["Chị Kim Oanh", "1tr"]];
/** dòng văn gốc: nét mực uốn, không đọc được */
export const Muc: React.FC<{ x: number; y: number; w: number; c?: string; k?: number }> = ({ x, y, w, c = "#3A2A2A", k = 9 }) => <path d={`M${x} ${y} ${Array.from({ length: Math.floor(w / 44) }).map((_, i) => `q11 ${i % 3 === 0 ? -20 : -13} 22 0 t22 0`).join(" ")}`} stroke={c} strokeWidth={k} fill="none" strokeLinecap="round" />;
/** TỜ BÀI VĂN: gốc = góc trên trái, 760 × 1000. dong = số dòng; ten = các dòng là tên người; gach = dòng gốc bị gạch */
export const ToVan: React.FC<{ x: number; y: number; s?: number; r?: number; kieu?: "sach" | "chen" | "kin" | "hai"; ten0?: number }> = ({ x, y, s = 1, r = 0, kieu = "chen", ten0 = 0 }) => {
  let t = ten0; const dong = Array.from({ length: 10 }).map((_, i) => kieu === "sach" ? "v" : kieu === "chen" ? (i % 2 ? "t" : i === 4 ? "g" : "v") : kieu === "hai" ? (i === 1 || i === 6 ? "v" : "t") : i % 4 === 0 ? "g" : "t");
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={18} y={22} width={760} height={1000} fill="#000" opacity={0.28} /><path d="M0 0 L760 6 L752 1000 L6 992Z" fill="#F6E3AE" stroke={LN} strokeWidth={9} strokeLinejoin="round" /><path d="M34 34 L726 38 L720 966 L40 960Z" fill="none" stroke={DO} strokeWidth={5} />
    {dong.map((k, i) => { const yy = 122 + i * 88; if (k === "t") { const [a, b] = TEN[t++ % TEN.length]; return <g key={i}><Chu x={76} y={yy} s={50} b={700} c="#1E3FA8" n>{a}</Chu><Chu x={688} y={yy} s={46} b={900} c="#C8281E" a="end">{b}</Chu></g>; } return <g key={i}><Muc x={76} y={yy - 14} w={600} />{k === "g" && <path d={`M64 ${yy - 22} L692 ${yy - 6}`} stroke="#C8281E" strokeWidth={11} strokeLinecap="round" />}</g>; })}</g>;
};
/** tờ hai mươi nghìn cách điệu gấp làm tư: gốc = giữa; mo = đang mở phẳng */
export const HaiMuoi: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean }> = ({ x, y, s = 1, r = 0, mo }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{mo ? <g><rect x={-300} y={-140} width={600} height={280} rx={8} fill="#7EC0E4" stroke={LN} strokeWidth={9} /><rect x={-278} y={-118} width={556} height={236} fill="#D8F0FC" stroke="#2E7AAE" strokeWidth={5} /><path d="M-150 -138 V138 M0 -138 V138 M150 -138 V138 M-298 0 H298" stroke="#2E7AAE" strokeWidth={4} opacity={0.55} /><Chu x={0} y={34} s={96} b={900} c="#2E7AAE" a="middle">20.000</Chu></g>
  : <g><path d="M-86 60 L-78 -66 L92 -58 L84 66Z" fill="#5AA0C8" stroke={LN} strokeWidth={8} /><path d="M-92 52 L-84 -74 L84 -66 L78 58Z" fill="#A8D8F0" stroke={LN} strokeWidth={8} /><path d="M-70 38 L-64 -56 L66 -50 L60 42Z" fill="#D8F0FC" stroke="#2E7AAE" strokeWidth={4} /><Chu x={0} y={8} s={35} b={900} c="#2E7AAE" a="middle">20.000</Chu></g>}</g>;
/** tờ tiền thưởng cách điệu nhỏ 110 × 52, gốc = giữa */
export const Tien: React.FC<{ k?: number }> = ({ k = 0 }) => { const [n, d, l] = [["#8AD0D8", "#1E7A8A", "#DDF6F8"], ["#F2C27A", "#A8641E", "#FFF0D0"], ["#A8D88C", "#4A8A3A", "#E4F6D4"]][k % 3]; return <g><rect x={-55} y={-26} width={110} height={52} rx={3} fill={n} stroke={LN} strokeWidth={5} /><rect x={-46} y={-18} width={92} height={36} fill={l} stroke={d} strokeWidth={3} /><circle r={11} fill={n} stroke={d} strokeWidth={3} /></g>; };
/** đĩa thưởng sơn son đầy tiền: gốc = giữa đáy, rộng ~420 */
export const Dia: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 14 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={8} rx={190} ry={22} fill="#000" opacity={0.28} /><ellipse cy={-46} rx={200} ry={40} fill="#8E1A1E" stroke={LN} strokeWidth={8} />{Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${(r01(i, 2) - 0.5) * 260 * (1 - i / n / 1.6)} ${-52 - (i / n) * 96}) rotate(${(r01(i, 5) - 0.5) * 70}) scale(1 .78)`}><Tien k={i} /></g>)}<path d="M-202 -44 Q0 24 202 -44 L150 0 Q0 26 -150 0Z" fill={DO} stroke={LN} strokeWidth={8} strokeLinejoin="round" /><path d="M-184 -26 Q0 34 184 -26" stroke={VANG} strokeWidth={7} fill="none" /></g>;
/** bảng giá: gốc = giữa trên, 620 × 520 */
export const BangGia: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-296} y={14} width={620} height={520} fill="#000" opacity={0.28} /><R x={-310} y={0} w={620} h={520} f="#FFF4D0" k={10} /><rect x={-288} y={22} width={576} height={476} fill="none" stroke={DO} strokeWidth={6} /><Chu x={0} y={102} s={58} b={900} a="middle" c={DO} w={500}>TÊN TRONG BÀI VĂN</Chu><path d="M-250 134 H250" stroke={DO} strokeWidth={6} />
  {[["Tên", "1 triệu"], ["Tên cả nhà", "3 triệu"], ["Tên công ty", "5 triệu"]].map(([a, b], i) => <g key={a}><Chu x={-250} y={212 + i * 84} s={52} b={700}>{a}</Chu><Chu x={250} y={212 + i * 84} s={56} b={900} c={DO} a="end">{b}</Chu></g>)}<Chu x={0} y={462} s={40} b={600} a="middle" n c="#5A4038">Số điện thoại tính riêng</Chu></g>;

/* ---------- ĐỒ ĐỀN SƠN SON ---------- */
/** đèn lồng tròn đỏ: gốc = chỗ treo */
export const Long: React.FC<{ x: number; y: number; s?: number; i?: number }> = ({ x, y, s = 1, i = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 26 + i) * 2.4}) scale(${s})`}><path d="M0 0 V70" stroke={LN} strokeWidth={6} /><Quang x={0} y={130} r={210} k={0.85} c="#FF7A3A" /><rect x={-34} y={66} width={68} height={16} fill={VANG} stroke={LN} strokeWidth={5} /><ellipse cy={136} rx={74} ry={58} fill="#E8402A" stroke={LN} strokeWidth={7} /><path d="M-40 88 Q-66 136 -40 184 M0 80 V192 M40 88 Q66 136 40 184" stroke="#FFB04A" strokeWidth={5} fill="none" /><rect x={-34} y={188} width={68} height={14} fill={VANG} stroke={LN} strokeWidth={5} /><path d="M-14 204 v46 M0 204 v58 M14 204 v46" stroke={VANG} strokeWidth={6} strokeLinecap="round" /></g>; };
/** cột sơn son thếp mây vàng: gốc = giữa chân */
export const Cot: React.FC<{ x: number; y: number; h: number; w?: number }> = ({ x, y, h, w = 80 }) => { const n = Math.max(2, Math.round(h / (w * 2.6))); return <g><rect x={x - w / 2} y={y - h} width={w} height={h} fill={DO} stroke={LN} strokeWidth={9} /><rect x={x - w / 2 + 8} y={y - h} width={w * 0.2} height={h} fill="#F0604A" opacity={0.55} /><rect x={x + w * 0.2} y={y - h} width={w * 0.28} height={h} fill="#000" opacity={0.2} />{Array.from({ length: n }).map((_, i) => <path key={i} transform={`translate(${x} ${y - h + (h / n) * (i + 0.5)}) scale(${(w / 80) * (i % 2 ? -1 : 1)} ${w / 80})`} d="M-30 22 Q-34 -6 -8 -8 Q-4 -30 18 -18 Q34 -10 22 6 Q10 14 6 2" stroke={VANG} strokeWidth={7} fill="none" strokeLinecap="round" />)}<path d={`M${x - w * 0.62} ${y} h${w * 1.24} l${-w * 0.12} ${-w * 0.42} h${-w}Z`} fill="#8A8290" stroke={LN} strokeWidth={7} /></g>; };
/** nến đỏ: gốc = đáy */
export const Nen: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), a = Math.sin(f / 3 + x) * 4; return <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={-104} r={150} k={0.9} c="#FFB04A" /><rect x={-12} y={-80} width={24} height={80} fill="#E8402A" stroke={LN} strokeWidth={5} /><path d={`M0 -80 Q-15 -104 ${a} -134 Q15 -104 0 -80Z`} fill="#FFE27A" /></g>; };
/** THANH ĐỒNG GIÁ MẪU: ngồi, khăn đỏ phủ kín đầu tới gối, tay để trên gối. Gốc = giữa đáy; cao ~600 rộng ~560. lay = khăn khẽ lay */
export const Mau: React.FC<{ x: number; y: number; s?: number; lay?: boolean; bong?: boolean }> = ({ x, y, s = 1, lay, bong = true }) => {
  const f = useCurrentFrame(), id = useUid(), t = bong ? Math.sin(f / 34) * 2.2 : 0, l = lay ? Math.sin(f / 9) * 13 : Math.sin(f / 30) * 2;
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${t})`} strokeLinejoin="round"><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FF6A4A" /><stop offset="40%" stopColor="#E0281E" /><stop offset="100%" stopColor="#8E1220" /></linearGradient></defs><ellipse cy={4} rx={320} ry={36} fill="#000" opacity={0.3} />
    <path d="M-250 0 Q-306 -96 -170 -150 H170 Q306 -96 250 0 Q0 40 -250 0Z" fill="#B8241E" stroke={LN} strokeWidth={9} /><path d="M-236 -14 Q0 24 236 -14" stroke={VANG} strokeWidth={13} fill="none" /><path d="M-170 -60 Q0 0 170 -60" stroke="#6E101A" strokeWidth={8} fill="none" />
    {[-1, 1].map((k) => <g key={k}><path d={`M${k * 120} -230 Q${k * 214} -170 ${k * 176} -92`} stroke={LN} strokeWidth={74} fill="none" strokeLinecap="round" /><path d={`M${k * 120} -230 Q${k * 214} -170 ${k * 176} -92`} stroke="#C82A22" strokeWidth={56} fill="none" strokeLinecap="round" /><path d={`M${k * 206} -130 L${k * 148} -118`} stroke={VANG} strokeWidth={16} /><ellipse cx={k * 166} cy={-84} rx={34} ry={26} fill="#F0CFB2" stroke={LN} strokeWidth={7} /></g>)}
    <path d={`M0 -600 Q134 -596 150 -452 Q158 -372 ${194 + l} -${212 - l * 0.4} Q${100 + l} -${150 + l * 0.5} 0 -160 Q${-100 + l} -${150 - l * 0.5} ${-194 + l} -212 Q-158 -372 -150 -452 Q-134 -596 0 -600Z`} fill={`url(#${id})`} stroke={LN} strokeWidth={10} />
    <path d={`M${190 + l} -${226 - l * 0.4} Q${100 + l} -166 0 -176 Q${-100 + l} -166 ${-190 + l} -226`} stroke={VANG} strokeWidth={12} fill="none" />{Array.from({ length: 11 }).map((_, i) => { const u = i / 10, a = -186 + 372 * u + l, b = -212 + Math.sin(u * Math.PI) * 52; return <path key={i} d={`M${a} ${b} l${Math.sin(f / 8 + i) * 4 + l * 0.3} 34`} stroke={VANG} strokeWidth={8} strokeLinecap="round" />; })}
    <path d="M-104 -520 Q-140 -400 -150 -260 M96 -540 Q126 -420 146 -270 M-34 -300 Q-20 -230 -30 -184" stroke="#7E101A" strokeWidth={7} fill="none" opacity={0.65} /><path d="M-70 -560 Q-104 -500 -112 -430" stroke="#FFB49A" strokeWidth={12} fill="none" opacity={0.6} strokeLinecap="round" />
    {/* vầng mây thêu giữa khăn */}<g transform="translate(0 -372)" stroke={VANG} strokeWidth={9} fill="none" strokeLinecap="round"><circle r={34} /><circle r={14} fill={VANG} /><path d="M-54 40 Q-92 34 -84 4 Q-74 -20 -52 -6 M54 40 Q92 34 84 4 Q74 -20 52 -6 M-40 58 Q0 82 40 58" /></g></g>;
};
/** giỏ hoa sen + quả trên ban, gốc = giữa đáy */
export const Hoa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-40 0 Q-54 -50 -30 -70 H30 Q54 -50 40 0Z" fill="#F4F6FA" stroke={LN} strokeWidth={6} /><path d="M-34 -36 q17 14 34 0 t34 0" stroke="#2E6EB8" strokeWidth={6} fill="none" />{[[-46, -110], [0, -146], [46, -110]].map(([a, b], i) => <g key={i}><path d={`M0 -66 L${a} ${b}`} stroke="#3E8A4A" strokeWidth={7} /><path d={`M${a} ${b + 26} Q${a - 40} ${b + 4} ${a - 22} ${b - 30} Q${a} ${b - 8} ${a} ${b - 46} Q${a} ${b - 8} ${a + 22} ${b - 30} Q${a + 40} ${b + 4} ${a} ${b + 26}Z`} fill="#F7A8C0" stroke={LN} strokeWidth={5} strokeLinejoin="round" /></g>)}</g>;
/** cái dậm đan tre và giỏ cá: gốc = giữa đáy, rộng ~380 */
export const Dam: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-190 0 H190 Q180 -190 0 -250 Q-180 -190 -190 0Z" fill="#C89A50" stroke={LN} strokeWidth={9} />{[-140, -90, -40, 10, 60, 110].map((a) => <path key={a} d={`M${a} -4 Q${a * 0.8 + 6} -130 ${a * 0.25} -240`} stroke="#8A6226" strokeWidth={6} fill="none" />)}{[-50, -110, -170].map((b) => <path key={b} d={`M${-186 - b * 0.35} ${b} Q0 ${b - 24} ${186 + b * 0.35} ${b}`} stroke="#8A6226" strokeWidth={6} fill="none" />)}<path d="M0 -246 Q40 -360 230 -420" stroke={LN} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M0 -246 Q40 -360 230 -420" stroke="#D8B060" strokeWidth={12} fill="none" strokeLinecap="round" /></g>;
