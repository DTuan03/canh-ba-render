import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { FLOOR_Y, H, W } from "../Backgrounds";
import { FONT } from "../Overlays";
import { Character, type CharacterLook } from "../Character";
import { AmChe, CHE_THAT, ChenChe } from "../DoChe";

/** Bối cảnh, ảnh cận riêng của tập "Hai mươi năm mẹ thờ nhầm con người khác" (`tho-nham-con-nguoi-khac`, loạt 10 tập 28/12/2026, C101). Khóa bắt đầu bằng "thoNham".
 *  Dựng theo khung kênh mẫu: nền phẳng ít đồ (mẫu `PhangCanh.tsx`), người đứng y≈1660, cỡ 560–680. Script dựng: scripts/build-tho-nham-con-nguoi-khac.py
 *  Hình cốt: người lính lạ (mũ cối, áo bạc màu) vẽ sẵn trong nền, mỗi mốc một chỗ: ngoài cổng quay lưng (cong linh) → gốc cau giữa sân, mũ che mặt (san linhCau)
 *  → tựa cột hiên, cột che nửa mặt (san linhCot) → cửa buồng, lộ cả mặt, bên cạnh anh Thế như ảnh thờ (buong lo). Ban thờ liệt sĩ: hai đèn dầu thủy tinh hai bên MỘT ảnh,
 *  giỗ thì hai bát cơm hai đôi đũa (gian hai). Cái lược nhôm cong khắc "LỢI" (vat luoc, luocTay, trap, luocBan). Tiểu sành phủ cờ vẽ kín, không hài cốt. */
const LINE = "#2B2233"; // chép từ Character.tsx (tránh vòng lặp import)
const S = { stroke: LINE, strokeWidth: 5, strokeLinejoin: "round" as const };
const Chu: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number; i?: boolean; r?: number; a?: "middle" | "start" }> = ({ x, y, s, c = LINE, children, w = 800, i, r = 0, a = "middle" }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} fontStyle={i ? "italic" : undefined} transform={r ? `rotate(${r} ${x} ${y})` : undefined}>{children}</text>
);
const Toi: React.FC<{ o?: number; c?: string }> = ({ o = 0.55, c = "#0B0A1A" }) => <rect width={W} height={H} fill={c} opacity={o} />;

/* ---------- chép nguyên hai món của DoAff.tsx (không import được: DoAff lấy LINE của Character ở cấp module, vòng lặp qua tap9) ---------- */
/** Đèn dầu thủy tinh cổ (bầu dầu tròn, cổ đồng, bóng loe): gốc (0,0) = đáy đế; cao ~170 ở s=1. Giống hệt DoAff.DenDauThuyTinh. nho = vặn nhỏ ngọn */
const DenDau: React.FC<{ x?: number; y?: number; s?: number; f?: number; chay?: boolean; nho?: boolean }> = ({ x = 0, y = 0, s = 1, f = 0, chay = true, nho }) => {
  const lay = Math.sin(f / 5) * 3 + Math.sin(f / 2.3) * 1.5;
  const k = nho ? 0.55 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {chay && <ellipse cx={0} cy={-110} rx={120 * k} ry={130 * k} fill="#FFC56A" opacity={0.16} />}
      <path d="M-34 0 L34 0 L26 -14 L-26 -14Z" fill="#B88A3E" stroke={LINE} strokeWidth={2.5} />
      <path d="M-20 -14 L20 -14 L14 -30 L-14 -30Z" fill="#8A6230" stroke={LINE} strokeWidth={2.5} />
      <path d="M-14 -30 Q-46 -46 -44 -72 Q-40 -96 0 -98 Q40 -96 44 -72 Q46 -46 14 -30Z" fill="#DCEAF2" opacity={0.92} stroke={LINE} strokeWidth={2.5} />
      <path d="M-38 -66 Q-36 -50 -12 -36 L12 -36 Q36 -50 38 -66Z" fill="#E8B04C" opacity={0.7} />
      <path d="M-30 -84 q6 -8 14 -8" stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d="M-12 -98 L12 -98 L10 -112 L-10 -112Z" fill="#B88A3E" stroke={LINE} strokeWidth={2.5} />
      <circle cx={18} cy={-104} r={5} fill="#8A6230" stroke={LINE} strokeWidth={2} />
      <path d="M-11 -112 Q-16 -130 -24 -150 Q-26 -170 -14 -178 L14 -178 Q26 -170 24 -150 Q16 -130 11 -112Z" fill="#EAF2F6" opacity={0.55} stroke={LINE} strokeWidth={2.5} />
      {chay && (
        <g transform={`translate(${lay * 0.3} 0) translate(0 -116) scale(1 ${k}) translate(0 116)`}>
          <path d={`M0 -116 Q${8 + lay} -128 ${2 + lay * 0.5} -146 Q${-6 + lay} -130 0 -116Z`} fill="#F6B53C" />
          <path d={`M0 -118 Q${4 + lay * 0.5} -126 ${1 + lay * 0.3} -136 Q${-3 + lay * 0.5} -127 0 -118Z`} fill="#FFF0B0" />
        </g>
      )}
    </g>
  );
};
/** Bộ ấm chén sứ trắng vẽ hoa xanh trên khay gỗ: gốc = mặt khay giữa; rộng ~220 ở s=1. Giống hệt DoAff.BoAmChen */
const BoAmChen: React.FC<{ x?: number; y?: number; s?: number; f?: number; khoi?: boolean }> = ({ x = 0, y = 0, s = 1, f = 0, khoi = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 -10 L110 -10 L98 12 L-98 12Z" fill="#8A4A24" stroke={LINE} strokeWidth={2.5} />
    <path d="M-104 -6 L104 -6" stroke="#5A2E14" strokeWidth={2} />
    <AmChe x={-40} y={-10} s={1.05} />
    <g transform="translate(-40 -36)" fill="#4A78B8">
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-7} rx={3} ry={6} transform={`rotate(${a})`} />)}
    </g>
    <ChenChe x={40} y={-10} s={0.78} c={CHE_THAT} />
    <ChenChe x={78} y={-10} s={0.78} c={CHE_THAT} trong />
    <ChenChe x={60} y={-30} s={0.72} c={CHE_THAT} trong />
    {khoi && (
      <g opacity={0.55}>
        {[0, 1].map((i) => (
          <path key={i} d={`M${40 + i * 6} -44 q${6 + Math.sin(f / 9 + i) * 6} -16 0 -32 q${-6 + Math.cos(f / 11 + i) * 6} -14 0 -28`} stroke="#FFFFFF" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.5 + Math.sin(f / 13 + i) * 0.2} />
        ))}
      </g>
    )}
  </g>
);

/* ---------- người vẽ sẵn trong nền (cùng màu áo với CAST ở script dựng) ---------- */
/** người lính lạ: mũ cối, áo bộ đội bạc màu */
const LINH: CharacterLook = { hair: "short", hairColor: "#1F1A24", shirt: "#9AA088", pants: "#7E8A70", collar: "quanPhuc", headwear: "muCoi", hatColor: "#6E7A5A", build: "thin", gaunt: true, feet: "shoe" };
/** anh Thế: như trong ảnh thờ, áo xanh bộ đội còn màu, mũ cối */
const THE: CharacterLook = { hair: "short", hairColor: "#1F1A24", shirt: "#5E6E58", pants: "#4E5A48", collar: "quanPhuc", headwear: "muCoi", hatColor: "#4E5A42", feet: "shoe" };
/** ảnh thờ đen trắng của anh Thế */
const THE_ANH: CharacterLook = { hair: "short", hairColor: "#2A2A2A", shirt: "#8A8A8A", pants: "#6A6A6A", collar: "quanPhuc", headwear: "muCoi", hatColor: "#6A6A6A", skin: "#D8D4CE" };
/** bóng lính (cảnh 1, bìa): toàn màu tối, chỉ thấy dáng và mũ cối */
const BONG: CharacterLook = { hair: "short", hairColor: "#1E1C26", shirt: "#2A2834", pants: "#242230", collar: "quanPhuc", headwear: "muCoi", hatColor: "#2E2C38", skin: "#3A3844", feet: "shoe" };
/** mẹ (bà Thía): bà cụ chít khăn mỏ quạ, áo nâu (cùng màu ME ở script dựng) */
const ME: CharacterLook = { hair: "greyBun", hairColor: "#DDD9D2", shirt: "#7A6A4A", pants: "#4A4044", wrinkles: true, hunch: true };
/** đội quy tập: quân phục xanh, mũ cối */
const QUY_TAP: CharacterLook = { hair: "short", hairColor: "#1F1A24", shirt: "#5E6E58", pants: "#4E5A48", collar: "quanPhuc", headwear: "muCoi", hatColor: "#4E5A42", feet: "shoe" };
/** ông Đội (huyện đội): quân phục, kính, ngồi sau bàn */
const ONG_DOI: CharacterLook = { hair: "short", hairColor: "#4A4A50", shirt: "#5E6E58", pants: "#4E5A48", collar: "quanPhuc", glasses: true, wrinkles: true };
/** Người đứng chân ở (x,y), cao size (khung 1080x1920); tọa độ trong người: 200x400 */
const Ng: React.FC<{ look: CharacterLook; x: number; y: number; size: number; e?: React.ComponentProps<typeof Character>["expression"]; p?: React.ComponentProps<typeof Character>["pose"]; flip?: boolean; talk?: boolean; back?: boolean; mo?: number }> = ({ look, x, y, size, e = "neutral", p = "idle", flip, talk, back, mo = 1 }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo}><Character look={look} expression={e} pose={p} flip={flip} talk={talk} back={back} /></svg>
);

/* ---------- đồ vật dùng chung ---------- */
/** Cái lược nhôm cong, mặt sau khắc "LỢI" nét run: gốc = giữa lược, nằm ngang, dài ~240 ở s=1 */
const Luoc: React.FC<{ x: number; y: number; s?: number; r?: number; chu?: boolean }> = ({ x, y, s = 1, r = 0, chu = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-120 -4 Q-60 -34 0 -30 Q60 -34 120 -4 L116 22 Q60 6 0 10 Q-60 6 -116 22Z" fill="#B9BDC2" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-112 -2 Q-60 -26 0 -22 Q60 -26 112 -2" stroke="#E6E9EC" strokeWidth={3} fill="none" opacity={0.8} />
    {Array.from({ length: 23 }).map((_, i) => { const t = -110 + i * 10; const yy = 22 - Math.abs(t) * 0.09; return <path key={i} d={`M${t} ${yy - 6} L${t + 1} ${yy + 30 - Math.abs(t) * 0.12}`} stroke="#9AA0A6" strokeWidth={3.5} strokeLinecap="round" />; })}
    {chu && <g transform="translate(0 -6) rotate(-2)"><text textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill="#3A3E44" letterSpacing={3} style={{ fontStyle: "italic" }}>LỢI</text><path d="M-22 4 l8 -2 l6 3 l9 -3 l8 2 l7 -2" stroke="#3A3E44" strokeWidth={1.4} fill="none" opacity={0.7} /></g>}
  </g>
);
/** Tiểu sành phủ cờ đỏ sao vàng, vẽ kín: gốc = đáy giữa; rộng ~220 ở s=1 */
const Tieu: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3}>
    <path d="M-100 0 L100 0 L92 -90 L-92 -90Z" fill="#8A5A3A" />
    <path d="M-118 -84 Q0 -126 118 -84 L112 -20 Q92 -36 70 -14 Q46 -40 22 -12 Q0 -42 -22 -12 Q-46 -40 -70 -14 Q-92 -36 -112 -20Z" fill="#C0281E" />
    <path d="M-96 -92 Q0 -118 96 -92" stroke="#E86A50" strokeWidth={3} fill="none" />
    <path d="M0 -118 L7 -98 L28 -98 L11 -86 L18 -66 L0 -78 L-18 -66 L-11 -86 L-28 -98 L-7 -98Z" fill="#F2C94C" stroke="none" transform="translate(0 12)" />
  </g>
);
/** Tráp gỗ có nắp: gốc = đáy giữa; mo = nắp mở (thấy lược dưới đáy) */
const Trap: React.FC<{ x: number; y: number; s?: number; mo?: boolean; luoc?: boolean }> = ({ x, y, s = 1, mo, luoc = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3}>
    <rect x={-110} y={-80} width={220} height={80} rx={6} fill="#6E3F2A" />
    <path d="M-110 -40 h220" stroke="#4A2A18" strokeWidth={3} />
    {mo ? <g><path d="M-110 -80 L-104 -200 L106 -200 L110 -80Z" fill="#4A2A18" /><path d="M-96 -74 L96 -74 L92 -30 L-92 -30Z" fill="#2A1A12" stroke="none" />{luoc && <Luoc x={0} y={-50} s={0.56} r={-8} chu={false} />}</g>
      : <path d="M-114 -80 L-100 -100 L100 -100 L114 -80Z" fill="#8A5434" />}
    <rect x={-14} y={-96} width={28} height={22} rx={4} fill="#C9A24A" />
  </g>
);
/** Ảnh thờ anh Thế đen trắng trong khung gỗ: gốc = đáy giữa khung; cao 190 ở s=1 */
const AnhThe: React.FC<{ x: number; y: number; s?: number; id: string }> = ({ x, y, s = 1, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-66 0 L-76 14 L76 14 L66 0Z" fill="#4A2A18" {...S} strokeWidth={3} />
    <rect x={-72} y={-190} width={144} height={190} fill="#4A2A18" {...S} strokeWidth={4} />
    <clipPath id={`thoNhamAnh-${id}`}><rect x={-58} y={-176} width={116} height={162} /></clipPath>
    <g clipPath={`url(#thoNhamAnh-${id})`}>
      <rect x={-58} y={-176} width={116} height={162} fill="#A8A49C" />
      <Ng look={THE_ANH} x={0} y={110} size={300} />
    </g>
    <rect x={-58} y={-28} width={116} height={14} fill="#3A2214" opacity={0.6} />
  </g>
);
/** Bát cơm cắm đôi đũa: gốc = đáy */
const BatCom: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={2.5}>
    <path d="M-30 0 L-24 -34 L24 -34 L30 0Z" fill="#F6F2E6" />
    <path d="M-28 -34 Q0 -56 28 -34Z" fill="#FFFFFF" />
    <path d="M-6 -44 L-2 -120 M8 -44 L14 -120" stroke="#D9A441" strokeWidth={5} strokeLinecap="round" />
  </g>
);
/** Bát hương: gốc = đáy */
const BatHuong: React.FC<{ x: number; y: number; s?: number; f: number; khoi?: boolean }> = ({ x, y, s = 1, f, khoi = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50 -64 Q-56 -14 -34 0 L34 0 Q56 -14 50 -64Z" fill="#B98550" {...S} strokeWidth={3} />
    <ellipse rx={50} ry={12} cy={-64} fill="#8A5A2A" {...S} strokeWidth={3} />
    {[-14, 0, 14].map((xx, i) => (
      <g key={xx}>
        <path d={`M${xx} -64 L${xx + i * 3 - 3} -170`} stroke="#8E5A34" strokeWidth={4} />
        <circle cx={xx + i * 3 - 3} cy={-170} r={4} fill={khoi ? "#E8503A" : "#2A2424"} />
        {khoi && <path d={`M${xx} -174 q${Math.sin(f / 12 + i) * 10} -40 ${Math.sin(f / 9 + i) * 14} -90`} stroke="#DDD" strokeWidth={3} fill="none" opacity={0.5} />}
      </g>
    ))}
  </g>
);
/** Ban thờ liệt sĩ: tủ thờ, Bằng Tổ quốc ghi công trên tường, MỘT ảnh, hai đèn dầu thủy tinh hai bên ảnh, bát hương; hai = hai bát cơm hai đôi đũa */
const BanTho: React.FC<{ f: number; hai?: boolean; co?: boolean; dem?: boolean; id: string }> = ({ f, hai, co, dem, id }) => (
  <g>
    {/* bằng Tổ quốc ghi công */}
    <g transform="translate(540 430)" {...S} strokeWidth={3}>
      <rect x={-150} y={-110} width={300} height={220} fill="#8A1E1A" />
      <rect x={-134} y={-94} width={268} height={188} fill="#F2E4B8" />
      <path d="M0 -70 L8 -46 L34 -46 L13 -31 L21 -7 L0 -22 L-21 -7 L-13 -31 L-34 -46 L-8 -46Z" fill="#C0281E" stroke="none" />
      <Chu x={0} y={34} s={26} c="#8A1E1A" w={800}>TỔ QUỐC</Chu>
      <Chu x={0} y={66} s={26} c="#8A1E1A" w={800}>GHI CÔNG</Chu>
    </g>
    {/* tủ thờ */}
    <path d="M250 900 L830 900 L830 1260 L250 1260Z" fill={dem ? "#4A2A18" : "#6E3F2A"} {...S} />
    <path d="M300 820 L780 820 L830 900 L250 900Z" fill={dem ? "#5A3420" : "#8A5434"} {...S} />
    <path d="M250 1000 H830 M250 1120 H830" stroke="#3A2214" strokeWidth={4} opacity={0.5} />
    <rect x={300} y={1020} width={100} height={70} rx={6} fill="none" stroke="#3A2214" strokeWidth={3} opacity={0.5} />
    <rect x={680} y={1020} width={100} height={70} rx={6} fill="none" stroke="#3A2214" strokeWidth={3} opacity={0.5} />
    <AnhThe x={540} y={812} s={1.05} id={id} />
    {/* hai ngọn đèn dầu thủy tinh hai bên ảnh */}
    <DenDau x={380} y={816} s={1.15} f={f} />
    <DenDau x={700} y={816} s={1.15} f={f + 9} />
    {/* lọ hoa cúc, đĩa quả */}
    <g transform="translate(300 822)"><path d="M-12 0 L12 0 L16 -50 L9 -66 L-9 -66 L-16 -50Z" fill="#6E9CB4" {...S} strokeWidth={3} />{[-14, 0, 14].map((xx, i) => <g key={xx}><path d={`M0 -66 Q${xx} -100 ${xx * 1.4} -124`} stroke="#4E8A50" strokeWidth={4} fill="none" /><circle cx={xx * 1.4} cy={-126} r={11} fill={i % 2 ? "#E9C34A" : "#F2E4B8"} {...S} strokeWidth={2.5} /></g>)}</g>
    <g transform="translate(790 826)"><ellipse rx={44} ry={12} fill="#C9A24A" {...S} strokeWidth={3} />{[-20, 0, 20].map((xx) => <circle key={xx} cx={xx} cy={-14} r={15} fill="#E8903A" {...S} strokeWidth={2.5} />)}<circle cx={-10} cy={-32} r={13} fill="#E8903A" {...S} strokeWidth={2.5} /></g>
    <BatHuong x={540} y={872} s={0.9} f={f} khoi={!dem} />
    {/* chén nước / bát cơm */}
    {hai ? <><BatCom x={470} y={874} s={0.9} /><BatCom x={612} y={874} s={0.9} /></>
      : [500, 580].map((xx) => <g key={xx} transform={`translate(${xx} 878)`}><path d="M-14 0 L14 0 L18 -22 L-18 -22Z" fill="#F6F2E6" {...S} strokeWidth={2.5} /><ellipse rx={18} ry={4} cy={-22} fill="#D8E8EC" {...S} strokeWidth={2} /></g>)}
    {co && <g transform="translate(540 1010)"><ellipse rx={150} ry={26} fill="#C9A24A" {...S} strokeWidth={3} />{[-90, -30, 30, 90].map((xx, i) => <g key={xx}><ellipse cx={xx} cy={-12} rx={28} ry={12} fill="#F6F2E6" {...S} strokeWidth={2.5} /><ellipse cx={xx} cy={-16} rx={20} ry={7} fill={["#E8903A", "#8DB85A", "#D9A441", "#C8402C"][i]} /></g>)}</g>}
  </g>
);

/* ---------- GIAN GIỮA nhà ngói: ban thờ liệt sĩ giữa, phản bên trái, tủ cao bên phải có tráp trên nóc ---------- */
const Gian: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), sang = v.includes("sang"), khach = v.includes("khach"), tieu = v.includes("tieu");
  const tuong = dem ? "#3A2A24" : sang ? "#EDE2C8" : "#E3D2AE", san = dem ? "#2E221C" : "#B59A74";
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill={tuong} />
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill={san} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1330 + i * 150} y2={1330 + i * 150} stroke={dem ? "#241A16" : "#9E8460"} strokeWidth={4} />)}
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      {sang && <path d="M0 0 L380 0 L120 1260 L0 1260Z" fill="#FFF4D0" opacity={0.35} />}
      {dem && <ellipse cx={540} cy={820} rx={420} ry={360} fill="#FFC56A" opacity={0.22} />}
      {/* phản gỗ bên trái */}
      <g {...S}><rect x={20} y={1160} width={330} height={28} fill="#8A5434" /><path d="M40 1188 V1300 M330 1188 V1300" strokeWidth={18} stroke="#6E4128" /></g>
      {/* tủ cao bên phải, tráp trên nóc */}
      <g {...S}><rect x={860} y={700} width={200} height={560} fill="#6E3F2A" /><path d="M860 980 H1060 M960 700 V980" stroke="#4A2A18" strokeWidth={4} /><circle cx={940} cy={840} r={7} fill="#C9A24A" /><circle cx={980} cy={840} r={7} fill="#C9A24A" /><rect x={850} y={690} width={220} height={14} fill="#8A5434" /></g>
      {!v.includes("khongTrap") && <Trap x={960} y={690} s={0.62} />}
      <BanTho f={f} hai={v.includes("hai")} co={v.includes("co")} dem={dem} id={v.join("")} />
      {/* tiểu phủ cờ trên bàn giữa gian (ngày bốc) */}
      {tieu && <g><g {...S}><rect x={330} y={1120} width={420} height={26} fill="#8A5434" /><path d="M360 1146 V1290 M720 1146 V1290" strokeWidth={16} stroke="#6E4128" /></g><Tieu x={540} y={1120} s={1.1} /></g>}
      {/* bàn nước tiếp khách: bộ ấm chén sứ trắng xanh (món aff) */}
      {khach && <g><g {...S}><rect x={330} y={1180} width={420} height={26} fill="#8A5434" /><path d="M360 1206 V1300 M720 1206 V1300" strokeWidth={16} stroke="#6E4128" /></g><BoAmChen x={540} y={1180} s={1.0} f={f} /></g>}
      {dem && <Toi o={0.35} />}
    </g>
  );
};

/* ---------- BUỒNG MẸ: cửa buồng bên trái mở ra gian giữa tối, giường bên phải, đèn dầu vặn nhỏ trên ghế đẩu ---------- */
const Buong: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), ngoai = v.includes("ngoai"), sang = v.includes("sang");
  const bong = v.includes("bong"), lo = v.includes("lo"), mot = v.includes("mot");
  const tuong = ngoai ? "#D9CFBF" : sang ? "#E6D9B8" : "#5A4034";
  const san = ngoai ? "#A89470" : sang ? "#B59A74" : "#3E2C22";
  const hien = interpolate(f, [0, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill={tuong} />
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill={san} />
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      {!ngoai && !sang && <ellipse cx={520} cy={1060} rx={520} ry={420} fill="#FFC56A" opacity={0.26} />}
      {sang && <path d="M700 0 L1080 0 L1080 1260 L940 1260Z" fill="#FFF4D0" opacity={0.35} />}
      {/* cửa buồng bên trái: ngoài là gian giữa tối, xa xa hai đốm đèn dầu trên ban thờ */}
      <g {...S}>
        <rect x={40} y={340} width={340} height={920} fill="#6E3F2A" />
        <rect x={66} y={366} width={288} height={894} fill={ngoai || sang ? "#C9B894" : "#0E0B14"} stroke="none" />
        {!ngoai && !sang && <g opacity={0.9}><circle cx={150} cy={760} r={6} fill="#FFD27A" /><circle cx={270} cy={760} r={6} fill="#FFD27A" /><ellipse cx={210} cy={790} rx={90} ry={70} fill="#FFC56A" opacity={0.08} /></g>}
        {(bong || lo) && <ellipse cx={210} cy={1000} rx={200} ry={330} fill="#FFC56A" opacity={0.1} stroke="none" />}
      </g>
      {/* hai người lính ở cửa buồng: bong = chỉ bóng tối; lo = lộ cả mặt (lính lạ trái, anh Thế phải); mot = chỉ còn anh Thế */}
      {bong && <g opacity={0.95}><Ng look={BONG} x={150} y={1256} size={560} /><Ng look={BONG} x={272} y={1256} size={568} /></g>}
      {lo && <g opacity={hien}>{!mot && <Ng look={LINH} x={150} y={1256} size={560} e="sad" />}<Ng look={THE} x={272} y={1256} size={568} e="neutral" /></g>}
      {/* tủ nhỏ, đèn dầu vặn nhỏ (món aff) */}
      {!ngoai && <g><g {...S}><rect x={410} y={1180} width={110} height={110} fill="#6E3F2A" /><path d="M410 1235 H520" stroke="#4A2A18" strokeWidth={3} /></g><DenDau x={465} y={1180} s={0.95} f={f} nho={!sang} chay={!sang} /></g>}
      {/* giường gỗ, chiếu cói, chăn hoa nâu đỏ */}
      <g {...S}>
        <rect x={540} y={1330} width={520} height={70} rx={10} fill="#8A5A3A" />
        <rect x={556} y={1290} width={488} height={52} rx={14} fill="#E8D9A8" />
        <path d="M556 1300 H1044" stroke="#C9B57A" strokeWidth={3} />
        <rect x={880} y={1240} width={150} height={66} rx={26} fill="#F6F1E4" />
        <rect x={562} y={1400} width={34} height={180} fill="#6E4128" /><rect x={1020} y={1400} width={34} height={180} fill="#6E4128" />
        {!ngoai && <path d="M580 1300 Q720 1250 1010 1290" stroke="#8E4A3E" strokeWidth={30} fill="none" />}
      </g>
      {/* tủ cao có tráp trên nóc (buồng ngoài, đêm Thạo nằm nhìn lên) */}
      {v.includes("tu") && <g><g {...S}><rect x={880} y={620} width={190} height={640} fill="#6E3F2A" /><path d="M880 940 H1070 M975 620 V940" stroke="#4A2A18" strokeWidth={4} /><rect x={870} y={610} width={210} height={14} fill="#8A5434" /></g><Trap x={975} y={610} s={0.6} />{!ngoai && <ellipse cx={975} cy={560} rx={120} ry={60} fill="#FFC56A" opacity={0.12} />}</g>}
      {ngoai && <g {...S}><rect x={440} y={420} width={300} height={300} fill="#1C2850" /><path d="M590 420 V720 M440 570 H740" fill="none" /><circle cx={680} cy={500} r={34} fill="#F2E4B4" /></g>}
      {dem && <Toi o={ngoai ? 0.5 : 0.3} />}
    </g>
  );
};

/* ---------- SÂN NHÀ NGÓI nhìn vào nhà: hiên bốn cột, gian giữa thấy ban thờ mờ, gốc cau bên trái giữa sân ---------- */
const Cau: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g>
    <path d={`M${x - 22} ${y} L${x - 16} -40 L${x + 16} -40 L${x + 22} ${y}Z`} fill="#8A9A78" {...S} strokeWidth={4} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${x - 20} ${y - 120 - i * 150} h40`} stroke="#5E6E58" strokeWidth={5} opacity={0.6} />)}
    {[-150, -100, -50, 10, 60, 110].map((a) => <path key={a} d="M0 0 Q120 -60 300 -30 Q140 -10 0 0Z" transform={`translate(${x} 40) rotate(${a + Math.sin(f / 28) * 2.5})`} fill="#4E8A50" {...S} strokeWidth={4} />)}
  </g>
);
const San: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), mua = v.includes("mua"), chieu = v.includes("chieu");
  const troi = dem ? "#141C3C" : mua ? "#B8BFC4" : chieu ? "#F2C08A" : "#E6DDB8";
  const tuong = dem ? "#5A5046" : "#EBDDBE", san = dem ? "#2A2A36" : mua ? "#8E8678" : "#B86A4A";
  return (
    <g>
      <rect width={W} height={H} fill={troi} />
      {!dem && !mua && <circle cx={880} cy={200} r={64} fill="#F8E3A0" />}
      {/* nhà ngói ba gian */}
      <g {...S}>
        <path d="M60 560 L1020 560 L980 430 L100 430Z" fill="#A8432C" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${120 + i * 110} 440 L${100 + i * 118} 556`} stroke="#8E3824" strokeWidth={3} />)}
        <rect x={100} y={560} width={880} height={640} fill={tuong} />
        <rect x={420} y={700} width={240} height={500} fill="#2A1A16" />
        <rect x={160} y={760} width={150} height={190} fill={dem ? "#2A2A3C" : "#8DB8CE"} />
        <rect x={770} y={760} width={150} height={190} fill={dem ? "#2A2A3C" : "#8DB8CE"} />
        <path d="M80 1200 H1000 L1020 1240 H60Z" fill="#CFC5B0" />
        <path d="M60 1240 H1020 L1040 1280 H40Z" fill="#B9AE98" />
      </g>
      {/* trong gian giữa mờ: hai đốm đèn dầu hai bên ảnh thờ */}
      <g opacity={0.95}><rect x={500} y={860} width={80} height={100} fill="#4A2A18" /><circle cx={470} cy={930} r={7} fill="#FFD27A" /><circle cx={610} cy={930} r={7} fill="#FFD27A" /><ellipse cx={540} cy={940} rx={110} ry={80} fill="#FFC56A" opacity={0.12} /></g>
      {/* sân gạch */}
      <rect y={1260} width={W} height={660} fill={san} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} x2={W} y1={1260 + i * i * 10 + i * 44} y2={1260 + i * i * 10 + i * 44} stroke={dem ? "#1E1E28" : mua ? "#766E62" : "#9C5439"} strokeWidth={4} />)}
      <path d="M0 1260 H1080" stroke={LINE} strokeWidth={5} />
      {/* cột hiên (người lính tựa cột bên phải: cột vẽ SAU người để che nửa mặt) */}
      {[150, 400].map((x) => <rect key={x} x={x - 22} y={600} width={44} height={620} fill="#6E3F2A" {...S} />)}
      {v.includes("linhCot") && <Ng look={LINH} x={690} y={1232} size={620} e="sad" flip />}
      {[680, 930].map((x) => <rect key={x} x={x - 22} y={600} width={44} height={620} fill="#6E3F2A" {...S} />)}
      {/* đội quy tập khiêng tiểu phủ cờ vào sân */}
      {v.includes("tieu") && <g><Ng look={QUY_TAP} x={300} y={1600} size={600} p="hold" /><Ng look={QUY_TAP} x={520} y={1600} size={600} p="hold" flip /><Tieu x={410} y={1340} s={1.0} /></g>}
      {/* gốc cau giữa sân; người lính ngồi xổm ở gốc, mũ cối che mặt */}
      <Cau x={330} y={1560} f={f} />
      {v.includes("linhCau") && <g>
        <Ng look={LINH} x={250} y={1560} size={520} p="sit" e="sad" />
        <g transform="translate(250 1398)"><ellipse rx={62} ry={30} fill="#6E7A5A" {...S} strokeWidth={3} /><path d="M-56 -4 Q-50 -62 0 -66 Q50 -62 56 -4Z" fill="#7E8A68" {...S} strokeWidth={3} /><path d="M-62 2 h124" stroke="#4E5A42" strokeWidth={6} strokeLinecap="round" /></g>
      </g>}
      {/* đống rơm, chum nước bên phải */}
      <g {...S}><path d="M860 1420 Q900 1300 1000 1300 Q1080 1300 1080 1420Z" fill="#D9B860" /><path d="M900 1300 Q960 1240 1010 1300" fill="none" strokeWidth={4} /></g>
      {mua && Array.from({ length: 46 }).map((_, i) => { const y = (i * 131 + f * 30) % 1920; return <line key={i} x1={(i * 97) % 1080} y1={y} x2={((i * 97) % 1080) - 8} y2={y + 44} stroke="#DCE6EE" strokeWidth={3} opacity={0.5} />; })}
      {dem && <Toi o={0.5} />}
    </g>
  );
};

/* ---------- CỔNG nhìn từ sân ra đường làng: hai trụ gạch, cánh cổng sắt mở, đường, rặng tre ---------- */
const Cong: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), mua = v.includes("mua"), chieu = v.includes("chieu");
  const troi = dem ? "#141C3C" : mua ? "#B8BFC4" : chieu ? "#F2B274" : "#E6DDB8";
  return (
    <g>
      <rect width={W} height={H} fill={troi} />
      {chieu && <circle cx={760} cy={560} r={70} fill="#F8D08A" />}
      {!dem && !mua && !chieu && <circle cx={200} cy={240} r={64} fill="#F8E3A0" />}
      {/* đồng xa, rặng tre */}
      <rect y={880} width={W} height={400} fill={dem ? "#1E2A24" : mua ? "#6E8870" : "#86A860"} />
      {[560, 640, 720, 800, 880].map((x, i) => <g key={x}><path d={`M${x} 880 Q${x + 14} 600 ${x + 40 + Math.sin(f / 30 + i) * 6} 420`} stroke={dem ? "#2A3A2E" : "#5E7E48"} strokeWidth={10} fill="none" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x + 10 + k * 8} ${540 + k * 90} q40 -30 90 -10`} stroke={dem ? "#2A3A2E" : "#5E7E48"} strokeWidth={5} fill="none" />)}</g>)}
      {/* đường làng chạy ra xa */}
      <path d="M380 880 H700 L1080 1500 V1920 H0 V1500Z" fill={dem ? "#2A2A36" : mua ? "#8E8678" : "#B7A688"} {...S} />
      <path d="M0 1500 Q540 1450 1080 1500" stroke={LINE} strokeWidth={4} fill="none" opacity={0.4} />
      {/* xe đội quy tập đỗ ngoài cổng */}
      {v.includes("xe") && <g transform="translate(560 1130)" {...S}><rect x={-220} y={-170} width={440} height={170} rx={16} fill="#5E6E58" /><rect x={-220} y={-250} width={300} height={90} rx={12} fill="#5E6E58" /><rect x={-200} y={-240} width={120} height={70} fill="#BFD6E0" /><circle cx={-130} cy={10} r={44} fill="#2A2A30" /><circle cx={130} cy={10} r={44} fill="#2A2A30" /><path d="M-60 -110 L-52 -88 L-30 -88 L-48 -74 L-40 -52 L-60 -66 L-80 -52 L-72 -74 L-90 -88 L-68 -88Z" fill="#F2C94C" stroke="none" /></g>}
      {/* người lính đứng ngoài cổng quay lưng vào nhà, nhìn ra đường */}
      {v.includes("linh") && <Ng look={LINH} x={540} y={1250} size={560} back />}
      {/* bà Rạng đi khuất sau rặng tre */}
      {v.includes("xa") && <Ng look={{ hair: "greyBun", hairColor: "#C8C4BC", shirt: "#4A5A6A", pants: "#3B3540", headwear: "nonLa", hunch: true }} x={700} y={1060} size={330} back mo={0.85} />}
      {/* hai trụ cổng gạch, cánh cổng sắt mở */}
      <g {...S}>
        <rect x={60} y={560} width={120} height={760} fill="#B86A4A" /><rect x={40} y={530} width={160} height={46} fill="#8E3824" />
        <rect x={900} y={560} width={120} height={760} fill="#B86A4A" /><rect x={880} y={530} width={160} height={46} fill="#8E3824" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M60 ${620 + i * 140} h120 M900 ${620 + i * 140} h120`} stroke="#9C5439" strokeWidth={3} />)}
        <path d="M180 640 L300 700 L300 1320 L180 1320Z" fill="#3A4A5A" /><path d="M900 640 L780 700 L780 1320 L900 1320Z" fill="#3A4A5A" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${205 + i * 24} ${652 + i * 12} V1320 M${875 - i * 24} ${652 + i * 12} V1320`} stroke="#2A3A48" strokeWidth={4} />)}
      </g>
      {/* sân gạch trong cổng */}
      <rect y={1320} width={W} height={600} fill={dem ? "#2A2A36" : mua ? "#7E7668" : "#B86A4A"} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1360 + i * i * 14 + i * 60} y2={1360 + i * i * 14 + i * 60} stroke={dem ? "#1E1E28" : mua ? "#6A6256" : "#9C5439"} strokeWidth={4} />)}
      <path d="M0 1320 H1080" stroke={LINE} strokeWidth={5} />
      {mua && Array.from({ length: 46 }).map((_, i) => { const y = (i * 131 + f * 30) % 1920; return <line key={i} x1={(i * 97) % 1080} y1={y} x2={((i * 97) % 1080) - 8} y2={y + 44} stroke="#DCE6EE" strokeWidth={3} opacity={0.5} />; })}
      {dem && <Toi o={0.5} />}
    </g>
  );
};

/* ---------- BẾP quê: bếp củi, kệ có cái đài cũ, chậu, rá gạo ---------- */
const Dai: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3}>
    <rect x={-90} y={-110} width={180} height={110} rx={10} fill="#8A5434" />
    <rect x={-74} y={-96} width={90} height={60} rx={6} fill="#2A2A30" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-68 ${-90 + i * 12} h78`} stroke="#5A5A62" strokeWidth={2.5} />)}
    <circle cx={50} cy={-66} r={18} fill="#C9A24A" />
    <rect x={-74} y={-28} width={148} height={16} rx={4} fill="#D9A441" />
    <circle cx={-56} cy={-20} r={5} fill={f % 40 < 24 ? "#FF5A3A" : "#8A2A20"} />
    <path d="M70 -110 L150 -260" strokeWidth={5} strokeLinecap="round" />
  </g>
);
const Bep: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill="#C9B894" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${220 + i * 210} H1080`} stroke="#B8A47E" strokeWidth={3} />)}
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#8E7A5A" />
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      <path d="M0 0 L300 0 L80 1260 L0 1260Z" fill="#FFF4D0" opacity={0.3} />
      {/* kệ với cái đài cũ */}
      <g {...S}><rect x={620} y={700} width={400} height={20} fill="#8A5434" /><path d="M660 720 L640 760 M980 720 L1000 760" strokeWidth={6} /></g>
      <Dai x={820} y={700} s={1.0} f={f} />
      {/* bếp củi, kiềng, nồi */}
      <g {...S}><path d="M100 1200 H520 L500 1120 H120Z" fill="#6E5A48" /><path d="M200 1120 L190 1060 M430 1120 L440 1060" strokeWidth={6} /><path d="M190 1060 H440" strokeWidth={6} /><path d="M230 1060 L250 940 H380 L400 1060Z" fill="#4A4A52" /><path d="M250 940 H380" strokeWidth={8} /></g>
      {[-20, 0, 20].map((dx, i) => <path key={dx} d={`M${315 + dx} 1120 Q${320 + dx} ${1090 - Math.abs(Math.sin(f / 3 + i)) * 12} ${315 + dx} ${1072 - Math.abs(Math.sin(f / 4 + i * 2)) * 16} Q${310 + dx} 1090 ${315 + dx} 1120Z`} fill={i % 2 ? "#F2A33A" : "#E8503A"} opacity={0.9} />)}
      {/* chậu nước, rá gạo: gạo tràn ra ngoài rá */}
      <g {...S}><path d="M560 1140 Q570 1240 660 1240 Q750 1240 760 1140Z" fill="#B9C3C8" /><ellipse cx={660} cy={1140} rx={100} ry={22} fill="#6FA3B8" /></g>
      {v.includes("gao") && <g><ellipse cx={660} cy={1136} rx={60} ry={14} fill="#F6F2E6" /><path d="M600 1136 q-40 10 -80 40" stroke="#F6F2E6" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M720 1136 q50 14 90 50" stroke="#F6F2E6" strokeWidth={10} fill="none" strokeLinecap="round" />{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={540 + i * 50} cy={1290 + (i % 3) * 14} rx={6} ry={3} fill="#F6F2E6" />)}</g>}
    </g>
  );
};

/* ---------- PHÒNG LÀM VIỆC HUYỆN ĐỘI: cờ, bàn, ông Đội ngồi sau bàn ghi biên bản (vẽ trong nền), cái lược trên bàn ---------- */
const HuyenDoi: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={FLOOR_Y + 100} fill="#EEE7D2" />
      <rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#C4BCA8" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1330 + i * 150} y2={1330 + i * 150} stroke="#A8A08C" strokeWidth={4} />)}
      <line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
      <g {...S}><rect x={420} y={300} width={240} height={160} fill="#C0281E" /><path d="M540 340 L552 374 L588 374 L559 395 L570 430 L540 408 L510 430 L521 395 L492 374 L528 374Z" fill="#F2C94C" stroke="none" /></g>
      <g {...S}><rect x={700} y={400} width={300} height={420} fill="#F6F2E6" /><path d="M730 440 H970 M730 500 H970 M730 560 H930 M730 620 H970 M730 680 H900" stroke="#9AA0A6" strokeWidth={4} /></g>
      <g {...S}><rect x={760} y={850} width={160} height={500} fill="#6E3F2A" /><path d="M760 1020 H920 M760 1190 H920" stroke="#4A2A18" strokeWidth={4} /></g>
      {/* ông Đội ngồi sau bàn, ghi biên bản */}
      <Ng look={ONG_DOI} x={540} y={1270} size={620} p="sit" e="neutral" talk={v.includes("noi")} />
      <g {...S}><rect x={180} y={1080} width={720} height={36} fill="#8A5434" /><path d="M220 1116 V1300 M860 1116 V1300" strokeWidth={22} stroke="#6E4128" /></g>
      <g {...S} strokeWidth={3}><rect x={300} y={1040} width={170} height={44} fill="#F6F2E6" transform="rotate(-4 385 1062)" /><path d="M320 1056 h120 M320 1068 h90" stroke="#9AA0A6" strokeWidth={3} transform="rotate(-4 385 1062)" /></g>
      <Luoc x={660} y={1070} s={0.62} r={-6} />
      <g {...S}><rect x={760} y={1046} width={40} height={38} rx={6} fill="#D9A441" />{[0, 1].map((i) => <path key={i} d={`M${770 + i * 20} 1046 q${Math.sin(f / 10 + i) * 6} -20 0 -36`} stroke="#DDD" strokeWidth={3} fill="none" opacity={0.5} />)}</g>
    </g>
  );
};

/* ---------- NGÕ NHÀ BÀ RẠNG (Nam Định): cổng gạch nhỏ, nhà ngói, cờ tang, bụi chuối ---------- */
const NgoRang: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#DCE2E4" />
      <rect y={1160} width={W} height={760} fill="#9A9284" />
      <path d="M0 1160 H1080" stroke={LINE} strokeWidth={5} />
      <g {...S}>
        <rect x={300} y={700} width={560} height={460} fill="#E3D6BC" /><path d="M250 720 L580 540 L910 720Z" fill="#8E7A6A" />
        <rect x={520} y={880} width={150} height={280} fill="#2A1A16" />
        <rect x={120} y={840} width={70} height={320} fill="#B86A4A" /><rect x={110} y={820} width={90} height={30} fill="#8E3824" />
        <path d="M190 900 L300 920 L300 1160 L190 1160Z" fill="#8A9A78" />
      </g>
      {/* cờ tang: dải vải trắng dọc, cờ đen viền trắng trên cột tre */}
      <g {...S}><path d="M150 820 V380" strokeWidth={8} stroke="#8A6A4A" /><path d={`M154 380 L${300 + Math.sin(f / 14) * 10} 420 L${296 + Math.sin(f / 12) * 10} 560 L154 600Z`} fill="#2A2A30" /><path d={`M154 380 L${300 + Math.sin(f / 14) * 10} 420`} stroke="#F6F2E6" strokeWidth={6} /><rect x={700} y={880} width={60} height={280} fill="#F6F2E6" opacity={0.95} /><path d="M580 880 V1160" stroke="#F6F2E6" strokeWidth={10} /></g>
      {/* bụi chuối */}
      {[-140, -90, -40, 20, 70].map((a) => <path key={a} d="M0 0 Q80 -120 240 -140 Q110 -60 0 0Z" transform={`translate(960 1000) rotate(${a + Math.sin(f / 26) * 2})`} fill="#4E8A50" {...S} strokeWidth={4} />)}
      <Toi o={0.1} c="#5A6A80" />
    </g>
  );
};

/* ---------- NGHĨA TRANG LIỆT SĨ XÃ: đài tưởng niệm xa, hàng mộ trắng sao đỏ, một chỗ trống lấp lại không bia; mẹ ngồi xe lăn (vẽ trong nền) ---------- */
const NghiaTrang: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#DCE6DC" />
      <circle cx={880} cy={220} r={60} fill="#F8E3A0" opacity={0.7} />
      <rect y={900} width={W} height={1020} fill="#8FAE72" />
      <path d="M0 900 H1080" stroke={LINE} strokeWidth={5} />
      {/* đài tưởng niệm */}
      <g {...S}><path d="M460 900 L480 560 L600 560 L620 900Z" fill="#D8D4CA" /><rect x={430} y={880} width={220} height={40} fill="#C4BCA8" /><path d="M540 560 L548 582 L572 582 L553 596 L560 618 L540 604 L520 618 L527 596 L508 582 L532 582Z" fill="#C0281E" stroke="none" /></g>
      <Chu x={540} y={960} s={22} c="#8A1E1A">TỔ QUỐC GHI CÔNG</Chu>
      {/* hàng mộ trắng có sao đỏ */}
      {[[130, 1060], [330, 1060], [740, 1060], [940, 1060], [80, 1240], [1000, 1240]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} {...S} strokeWidth={3}><rect x={-70} y={-20} width={140} height={60} rx={6} fill="#F6F2E6" /><rect x={-30} y={-110} width={60} height={92} rx={4} fill="#F6F2E6" /><path d="M0 -92 L4 -80 L17 -80 L7 -72 L11 -60 L0 -67 L-11 -60 L-7 -72 L-17 -80 L-4 -80Z" fill="#C0281E" stroke="none" /></g>)}
      {/* chỗ trống: đất mới lấp, không bia */}
      <g {...S} strokeWidth={3}><ellipse cx={540} cy={1200} rx={150} ry={54} fill="#8A6A4A" /><path d="M420 1190 q40 -14 80 0 q40 14 80 0 q40 -14 80 0" stroke="#6E5238" fill="none" /></g>
      {/* mẹ ngồi xe lăn nhìn chỗ trống */}
      {v.includes("me") && <g>
        <g transform="translate(300 1480)" {...S}><circle r={62} fill="none" strokeWidth={8} stroke="#3A3A44" /><circle r={30} fill="none" strokeWidth={5} stroke="#3A3A44" /><circle cx={160} cy={30} r={28} fill="none" strokeWidth={6} stroke="#3A3A44" /><path d="M-10 -120 H120 L150 10" strokeWidth={8} stroke="#3A3A44" fill="none" /></g>
        <Ng look={ME} x={330} y={1480} size={560} p="sit" e="sad" />
        <g transform="translate(300 1480)" {...S}><path d="M-60 -70 L-60 -190 L30 -190" strokeWidth={10} stroke="#3A3A44" fill="none" /></g>
      </g>}
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${100 + i * 220} ${1320 + (i % 2) * 180} q10 -30 20 0`} stroke="#5E7E48" strokeWidth={4} fill="none" transform={`translate(${Math.sin(f / 22 + i) * 3} 0)`} />)}
    </g>
  );
};

/* ---------- CẬN ĐỒ VẬT ---------- */
const NenBan: React.FC<{ c?: string; y?: number; tren?: string }> = ({ c = "#6E3F2A", y = 1060, tren = "#2A1C16" }) => (
  <g><rect width={W} height={H} fill={tren} /><rect y={y} width={W} height={H - y} fill={c} />{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} x2={W} y1={y + 60 + i * 140} y2={y + 66 + i * 140} stroke="#000" strokeOpacity={0.18} strokeWidth={6} />)}<path d={`M0 ${y} H${W}`} stroke={LINE} strokeWidth={6} /></g>
);
/** bàn tay: gốc = cổ tay, ngón hướng lên */
const BanTay: React.FC<{ x: number; y: number; s?: number; da?: string; r?: number; ao?: string }> = ({ x, y, s = 1, da = "#F3D7BE", r = 0, ao }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S} strokeWidth={4}>
    {ao && <rect x={-70} y={0} width={140} height={160} rx={20} fill={ao} />}
    <path d="M-60 20 Q-70 -70 -40 -100 Q0 -120 40 -100 Q70 -70 60 20Z" fill={da} />
    {[-40, -14, 14, 40].map((k, i) => <rect key={k} x={k - 13} y={-170 - (i % 3) * 10} width={26} height={90} rx={13} fill={da} />)}
    <path d="M54 -40 Q96 -62 90 -100 Q66 -106 48 -70Z" fill={da} />
  </g>
);
const THAO_AO = "#7A5C8E";
const VAT: Record<string, React.FC> = {
  // cái lược nhôm cong trong khăn trắng gấp, mặt sau khắc "LỢI" (cảnh 6)
  luoc: () => (
    <g>
      <NenBan c="#8A5434" y={980} tren="#2A1C16" />
      <ellipse cx={540} cy={1100} rx={520} ry={360} fill="#FFC56A" opacity={0.18} />
      <g {...S} strokeWidth={5}><path d="M120 1380 Q140 940 540 920 Q940 940 960 1380 Z" fill="#F2EFE8" /><path d="M160 1160 Q540 1080 920 1160" stroke="#D8D4CA" fill="none" /><path d="M200 1300 Q540 1230 880 1300" stroke="#D8D4CA" fill="none" /></g>
      <Luoc x={540} y={1180} s={3.0} r={-6} />
    </g>
  ),
  // cái lược trong tay Thạo (cảnh 3, 23): tay áo tím than
  luocTay: () => (
    <g>
      <rect width={W} height={H} fill="#2A1C16" />
      <ellipse cx={540} cy={1200} rx={620} ry={560} fill="#FFC56A" opacity={0.22} />
      <BanTay x={540} y={1720} s={3.6} r={0} da="#F3D7BE" ao={THAO_AO} />
      <Luoc x={520} y={1280} s={2.2} r={-14} />
    </g>
  ),
  // tráp gỗ mở trên nóc tủ, cái lược dưới đáy (cảnh 8)
  trap: () => (
    <g>
      <rect width={W} height={H} fill="#1A120E" />
      <path d="M60 1240 L1020 1240 L1020 1900 L60 1900Z" fill="#3A2418" {...S} strokeWidth={6} />
      <path d="M60 1240 L0 1180 L960 1180 L1020 1240" fill="#2A1A10" {...S} strokeWidth={6} />
      <ellipse cx={540} cy={1240} rx={260} ry={36} fill="#000" opacity={0.3} />
      <Trap x={540} y={1230} s={2.6} mo />
    </g>
  ),
  // cận ban thờ: hai đèn dầu, MỘT ảnh, HAI bát cơm hai đôi đũa (cảnh 9, 28)
  batCom: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <rect width={W} height={H} fill="#3A2A24" />
        <ellipse cx={540} cy={900} rx={560} ry={480} fill="#FFC56A" opacity={0.24} />
        <path d="M0 1240 H1080 V1920 H0Z" fill="#6E3F2A" /><path d="M0 1240 H1080" stroke={LINE} strokeWidth={6} />
        <path d="M80 1240 L140 1140 L940 1140 L1000 1240Z" fill="#8A5434" {...S} strokeWidth={5} />
        <AnhThe x={540} y={1130} s={2.0} id="can" />
        <DenDau x={230} y={1140} s={2.2} f={f} />
        <DenDau x={850} y={1140} s={2.2} f={f + 9} />
        <BatCom x={400} y={1330} s={2.0} /><BatCom x={680} y={1330} s={2.0} />
        <BatHuong x={540} y={1330} s={1.3} f={f} />
      </g>
    );
  },
  // lá thư của bà Rạng: giấy học sinh kẻ ô, nét chữ run (cảnh 19)
  thu: () => (
    <g>
      <NenBan c="#8A5434" y={1500} tren="#D9CFBF" />
      <g transform="translate(540 980) rotate(-3)">
        <rect x={-380} y={-520} width={760} height={1040} fill="#F6F2E6" {...S} strokeWidth={5} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-340 ${-440 + i * 80} H340`} stroke="#B8D0E8" strokeWidth={2} />)}
        <path d="M-300 -520 V520" stroke="#E8A0A0" strokeWidth={2} />
        {["Chị Thạo,", "Tôi yếu rồi.", "Tôi không đòi.", "Tôi chỉ xin biết", "nó nằm ở đâu,", "để tôi đi cho yên.", "", "Rạng"].map((t, i) => <Chu key={i} x={i === 7 ? 220 : -280} y={-400 + i * 112} s={48} w={600} i a="start" c="#3A3E6A">{t}</Chu>)}
      </g>
    </g>
  ),
  // cái đài cũ trên kệ bếp, đèn đỏ sáng (cảnh 14)
  dai: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <rect width={W} height={H} fill="#C9B894" />
        <rect y={1180} width={W} height={740} fill="#8A5434" /><path d="M0 1180 H1080" stroke={LINE} strokeWidth={6} />
        <ellipse cx={540} cy={1180} rx={360} ry={40} fill="#000" opacity={0.2} />
        <Dai x={540} y={1170} s={3.2} f={f} />
      </g>
    );
  },
  // cái lược trên bàn huyện đội cạnh biên bản (cảnh 25)
  luocBan: () => (
    <g>
      <NenBan c="#8A5434" y={1000} tren="#EEE7D2" />
      <g transform="translate(300 1300) rotate(-5)" {...S} strokeWidth={4}><rect x={-220} y={-300} width={440} height={600} fill="#F6F2E6" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M-180 ${-220 + i * 70} H${160 - (i % 3) * 40}`} stroke="#9AA0A6" strokeWidth={5} />)}<Chu x={0} y={-250} s={34} c="#3A3E44">BIÊN BẢN</Chu></g>
      <Luoc x={700} y={1250} s={2.4} r={-10} />
    </g>
  ),
};

/* ---------- ẢNH BÌA: buồng đêm, hai bóng lính ở cửa buồng, mẹ nằm trên giường (hình nằm trên y≈1130) ---------- */
const Bia: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#1A1420" />
    <svg x={0} y={0} width={W} height={1140} viewBox="0 300 1080 1140" preserveAspectRatio="xMidYMid slice">
      <Buong v={["buong", "dem", "bong"]} />
      <Ng look={ME} x={760} y={1350} size={520} p="sit" e="sad" />
    </svg>
    <defs><linearGradient id="thoNhamBiaMo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1420" stopOpacity={0} /><stop offset="0.35" stopColor="#1A1420" stopOpacity={0.35} /><stop offset="0.7" stopColor="#1A1420" stopOpacity={0.8} /><stop offset="1" stopColor="#1A1420" stopOpacity={1} /></linearGradient></defs>
    <rect y={820} width={W} height={340} fill="url(#thoNhamBiaMo)" />
    <rect y={1150} width={W} height={780} fill="#1A1420" />
  </g>
);

const BG: React.FC<{ variant?: string }> = ({ variant = "gian" }) => {
  const v = variant.split(/\s+/);
  switch (v[0]) {
    case "gian": return <Gian v={v} />;
    case "buong": return <Buong v={v} />;
    case "san": return <San v={v} />;
    case "cong": return <Cong v={v} />;
    case "bep": return <Bep v={v} />;
    case "huyenDoi": return <HuyenDoi v={v} />;
    case "ngoRang": return <NgoRang />;
    case "nghiaTrang": return <NghiaTrang v={v} />;
    case "bia": return <Bia />;
    case "vat": { const O = VAT[v[1]]; if (!O) throw new Error("thoNham vat: " + variant); return <O />; }
    default: throw new Error("thoNham: " + variant);
  }
};

export const CANH: Record<string, BgTap> = {
  thoNham: {
    label: "Tập Hai mươi năm mẹ thờ nhầm con người khác (nền phẳng, người đứng y≈1660, cỡ 560–680): gian giữa có ban thờ liệt sĩ (hai đèn dầu, một ảnh), buồng mẹ (hai người lính ở cửa buồng), sân nhà ngói có gốc cau và hiên (lính ngồi gốc cau / tựa cột), cổng (lính quay lưng), bếp có đài, huyện đội, ngõ bà Rạng, nghĩa trang xã, cận lược nhôm, bìa",
    // chữ đầu = nơi chốn, chữ sau = kiểu. Vd "gian hai", "buong dem lo", "san mua linhCau", "cong mua linh", "vat luoc"
    variants: {
      gian: "gian giữa nhà ngói: ban thờ liệt sĩ giữa (Bằng Tổ quốc ghi công, MỘT ảnh anh Thế, hai đèn dầu thủy tinh hai bên ảnh, bát hương), phản bên trái (x≈.17, người ngồi y≈1170), tủ cao bên phải có tráp trên nóc", hai: "(gian, vat batCom) hai bát cơm hai đôi đũa trên ban", co: "(gian) mâm cỗ giỗ trước ban", tieu: "(gian) tiểu sành phủ cờ trên bàn giữa gian; (san) đội quy tập khiêng tiểu vào sân", khach: "(gian) bàn nước với bộ ấm chén sứ trắng xanh (món aff)", khongTrap: "(gian) không có tráp trên nóc tủ", dem: "ban đêm", sang: "sáng sớm, nắng xiên",
      buong: "buồng mẹ: cửa buồng bên trái (x≈.1–.3, người ở cửa y≈1256 cỡ 560) mở ra gian giữa tối, giường bên phải (người nằm lie y≈1330 x≈.74), tủ nhỏ có đèn dầu vặn nhỏ (món aff)", bong: "(buong) hai bóng lính tối ở cửa buồng, chỉ thấy dáng và mũ cối (cảnh 1)", lo: "(buong) hai người lính lộ cả mặt ở cửa buồng: lính lạ trái, anh Thế phải (cảnh thiêng 22, 24)", mot: "(buong lo) lính lạ đã đi, chỉ còn anh Thế", ngoai: "(buong) buồng ngoài của vợ chồng Thạo: tường sáng, cửa sổ", tu: "(buong) tủ cao bên phải có tráp trên nóc (Thạo nằm nhìn lên)",
      san: "sân nhà ngói nhìn vào nhà: hiên bốn cột (x 150, 400, 680, 930), gian giữa thấy hai đốm đèn dầu, gốc cau giữa sân bên trái (x≈330), đống rơm phải", linhCau: "(san) người lính ngồi xổm ở gốc cau, mũ cối che mặt (năm thứ bảy)", linhCot: "(san) người lính tựa cột hiên x≈680, cột che nửa mặt (năm thứ mười bốn)", mua: "(san, cong) mưa phùn", chieu: "(san, cong) nắng chiều",
      cong: "cổng nhìn từ sân ra đường làng: hai trụ gạch, cánh cổng sắt mở, đường chạy xa, rặng tre phải", linh: "(cong) người lính đứng ngoài cổng quay lưng vào nhà (giỗ đầu)", xe: "(cong) xe đội quy tập đỗ ngoài cổng", xa: "(cong) bà Rạng đi khuất sau rặng tre",
      bep: "bếp quê: bếp củi, kệ có cái đài cũ đèn đỏ, chậu nước, rá gạo", gao: "(bep) gạo tràn ra ngoài rá",
      huyenDoi: "phòng làm việc huyện đội: cờ, bảng, ông Đội ngồi sau bàn ghi biên bản (vẽ sẵn giữa khung), cái lược trên bàn; người đến ngồi trước bàn x≈.2 và .8", noi: "(huyenDoi) ông Đội mở miệng nói",
      ngoRang: "ngõ nhà bà Rạng ở Nam Định: cổng gạch nhỏ, cờ tang đen viền trắng, dải tang trắng", nghiaTrang: "nghĩa trang liệt sĩ xã: đài tưởng niệm, hàng mộ trắng sao đỏ, giữa là chỗ trống lấp lại không bia", me: "(nghiaTrang) mẹ ngồi xe lăn bên trái nhìn chỗ trống",
      bia: "ảnh bìa: buồng đêm, hai bóng lính ở cửa buồng, mẹ ngồi trên giường nhìn ra",
      vat: "cận đồ vật, chữ sau là tên", ...Object.fromEntries(Object.keys(VAT).map((k) => [k, "cận: " + k])),
    },
    render: (variant) => <BG variant={variant} />,
  },
};
