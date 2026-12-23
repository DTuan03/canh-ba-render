import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";
import { OngHoangMuoi } from "./SceneryOngMuoi";

/* "Ông Mười không ghi số đề" (14/12/2026). Thanh Chương, Nghệ An, ngày nay (dựng).
 * Hưng, thợ sơn nghiện lô đề online, lập ban thờ Ông Hoàng Mười tự phát trong phòng trọ; bà Lài mẹ anh bán nước chè ở bến xe.
 * Ông Hoàng Mười dùng lại `OngHoangMuoi` (SceneryOngMuoi.tsx, hình tượng có nguồn ở DINH-HUONG-KENH 4).
 * Đền nhỏ của bà Mến ven sông Đáy (`denBaMen`) vẽ ở đây, dùng chung mọi tập có bà Mến. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const VANG = "#E8B830";
const DO = "#B8241E";
const MUC = "#C0201A";
const GIAY = "#F2E4B0";

/* quạt giấy: tâm (0,0), xòe lên trên. mo: 0 khép → 1 xòe */
const QuatGiay: React.FC<{ r?: number; mo?: number }> = ({ r = 70, mo = 1 }) => {
  const span = 20 + 120 * mo;
  const ribs = 8;
  const a0 = -90 - span / 2;
  const pts = Array.from({ length: ribs }).map((_, i) => (a0 + (span / (ribs - 1)) * i) * (Math.PI / 180));
  const p = (a: number, k = 1) => `${Math.cos(a) * r * k} ${Math.sin(a) * r * k}`;
  return (
    <g>
      <path d={`M0 0 L${p(pts[0])} A${r} ${r} 0 0 1 ${p(pts[ribs - 1])}Z`} fill="#F4E2A8" stroke={LINE} strokeWidth={3} />
      {pts.map((a, i) => <line key={i} x1={0} y1={0} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke="#B88418" strokeWidth={1.6} />)}
      <circle r={5} fill="#B88418" />
    </g>
  );
};

/* bút lông: đầu ngòi ở (0,0), cán chéo lên phải */
const ButLong: React.FC<{ s?: number; uot?: boolean; rot?: number }> = ({ s = 1, uot, rot = -30 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      <rect x={0} y={-8} width={170} height={16} rx={6} fill="#5A3A20" stroke={LINE} strokeWidth={3} />
      <rect x={150} y={-10} width={24} height={20} fill="#C8A040" stroke={LINE} strokeWidth={2} />
      <path d="M0 -9 Q-30 -8 -46 0 Q-30 8 0 9Z" fill={uot ? MUC : "#1A1418"} stroke={LINE} strokeWidth={2} />
      {uot && <circle cx={-46} cy={4 + ((f / 3) % 14)} r={4} fill={MUC} opacity={1 - ((f / 3) % 14) / 14} />}
    </g>
  );
};

/* điện thoại cầm tay: màn hình (x,y) cỡ w×h */
const DienThoai: React.FC<{ x?: number; y?: number; w?: number; h?: number; children?: React.ReactNode; tay?: boolean }> = ({
  x = 290,
  y = 330,
  w = 500,
  h = 1000,
  children,
  tay = true,
}) => (
  <g>
    <rect x={x - 26} y={y - 60} width={w + 52} height={h + 130} rx={60} fill="#151518" stroke={LINE} strokeWidth={6} />
    <rect x={x} y={y} width={w} height={h} rx={14} fill="#0E1626" />
    <g>{children}</g>
    <rect x={x + w / 2 - 50} y={y - 36} width={100} height={14} rx={7} fill="#2A2A30" />
    {tay && (
      <g>
        <path d={`M${x - 30} ${y + h + 50} Q${x - 110} ${y + h + 260} ${x - 60} 2000 L${x + w + 120} 2000 Q${x + w + 160} ${y + h + 220} ${x + w + 30} ${y + h + 60}`} fill="#C89A78" stroke={LINE} strokeWidth={6} />
        <path d={`M${x + w + 30} ${y + h + 60} q36 -50 10 -140`} stroke="#C89A78" strokeWidth={40} strokeLinecap="round" />
      </g>
    )}
  </g>
);
const T: React.FC<{ x: number; y: number; s?: number; c?: string; w?: number; a?: "start" | "middle" | "end"; f?: string; children: React.ReactNode }> = ({
  x,
  y,
  s = 40,
  c = "#F4F1EA",
  w = 700,
  a = "middle",
  f = "sans-serif",
  children,
}) => (
  <text x={x} y={y} textAnchor={a} fontSize={s} fontWeight={w} fill={c} fontFamily={f}>
    {children}
  </text>
);

/* ===================== PHÒNG TRỌ CỦA HƯNG ===================== */
export const PhongTro: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("night");
  const trong = has("trong");
  const ong = has("ong") || has("ongChi");
  const chay = has("chay");
  const vang = has("vang") || ong;
  const quatMo = has("khep") ? interpolate(f, [10, 40], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  return (
    <g>
      <rect width={W} height={H} fill="#1A1A1C" />
      {/* tường vôi xanh cũ, vữa bong, vết ố */}
      <rect x={0} y={0} width={W} height={1320} fill={dem ? "#3A4642" : "#8E9E94"} />
      {[
        [120, 180, 90, 50],
        [640, 260, 70, 40],
        [900, 1120, 110, 60],
        [260, 1150, 80, 36],
      ].map(([x, y, rx, ry], i) => (
        <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={dem ? "#4A524C" : "#B8B4A0"} opacity={0.7} />
      ))}
      <path d="M0 980 Q200 1000 380 960 Q600 1010 1080 970 L1080 1320 L0 1320Z" fill={dem ? "#2E3836" : "#7A8A80"} opacity={0.6} />
      {/* lịch tờ, móc áo bảo hộ lấm sơn */}
      <rect x={600} y={520} width={70} height={100} fill="#F4ECDC" stroke={LINE} strokeWidth={3} />
      <rect x={600} y={520} width={70} height={26} fill="#C82A20" />
      <path d="M560 400 L560 430" stroke={LINE} strokeWidth={4} />
      <path d="M520 440 L600 440 L620 640 L500 640Z" fill={dem ? "#3A4A5A" : "#5A7A9A"} stroke={LINE} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={520 + i * 26} cy={500 + (i % 2) * 60} r={10} fill="#E8D040" opacity={0.8} />)}
      {/* cửa sổ chấn song trái */}
      <rect x={40} y={360} width={240} height={330} fill={has("sang") ? "#F8E8C0" : dem ? "#0C1424" : "#C8DCE8"} stroke={LINE} strokeWidth={6} />
      {has("ongChi") && (
        <g>
          {/* xa xa: hiên nhà bà Lài, bóng đèn, bà ngồi mò kim */}
          <rect x={60} y={560} width={200} height={110} fill="#2A2018" />
          <path d="M50 570 L160 500 L270 570Z" fill="#3A2A20" />
          <circle cx={160} cy={590} r={8} fill="#FFD890" />
          <Glow x={160} y={590} r={90} k={0.9} />
          <path d="M140 668 Q150 620 160 612 Q172 620 178 668Z" fill="#6A4A30" />
          <circle cx={160} cy={604} r={10} fill="#C8B0A0" />
        </g>
      )}
      {dem && !has("ongChi") && <circle cx={210} cy={430} r={22} fill="#E8E4D0" opacity={0.7} />}
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={80 + i * 40} y1={360} x2={80 + i * 40} y2={690} stroke="#2A2A2A" strokeWidth={6} />)}
      {has("sang") && <path d="M280 380 L620 1500 L980 1500 L280 690Z" fill="#FFF0C0" opacity={0.18} />}
      {/* cửa ra vào */}
      <rect x={320} y={560} width={200} height={760} fill={has("sang") ? "#E8D8B0" : dem ? "#141414" : "#6A5A44"} stroke={LINE} strokeWidth={6} />
      <rect x={330} y={570} width={90} height={740} fill={dem ? "#2A2420" : "#8A6A48"} stroke={LINE} strokeWidth={3} />
      <circle cx={404} cy={960} r={8} fill="#C8A040" />
      {/* quạt trần */}
      <g transform="translate(540 90)">
        <rect x={-6} y={-90} width={12} height={90} fill="#3A3A3A" />
        <g transform={`rotate(${f * 14})`}>
          {[0, 120, 240].map((r) => <ellipse key={r} cx={110} cy={0} rx={110} ry={16} fill={dem ? "#3A3A3A" : "#6A6A6A"} transform={`rotate(${r})`} />)}
        </g>
        <circle r={22} fill="#4A4A4A" stroke={LINE} strokeWidth={3} />
      </g>
      {/* đèn tuýp trên tường */}
      <rect x={640} y={330} width={260} height={20} rx={8} fill={dem ? "#5A5A5A" : "#F8F8F0"} stroke={LINE} strokeWidth={3} />
      {!dem && <rect x={600} y={350} width={340} height={260} fill="#FFFFFF" opacity={0.08} />}
      {/* tủ gỗ cao, ban thờ tự lập trên nóc */}
      <rect x={700} y={620} width={320} height={700} fill={dem ? "#3A2618" : "#7A4E2E"} stroke={LINE} strokeWidth={6} />
      <line x1={860} y1={630} x2={860} y2={1310} stroke={LINE} strokeWidth={4} />
      <circle cx={845} cy={960} r={8} fill="#C8A040" />
      <circle cx={875} cy={960} r={8} fill="#C8A040" />
      <rect x={700} y={1180} width={320} height={60} fill={dem ? "#2E1E12" : "#6A4226"} stroke={LINE} strokeWidth={3} />
      {!trong ? (
        <g>
          {/* tranh in Ông Mười (bìa giấy, viền nhựa vàng) */}
          <rect x={760} y={330} width={180} height={270} fill="#C89A20" stroke={LINE} strokeWidth={4} />
          <rect x={772} y={342} width={156} height={246} fill="#F0D890" />
          <path d="M800 588 Q805 470 850 440 Q895 470 900 588Z" fill={VANG} stroke={LINE} strokeWidth={2} />
          <circle cx={850} cy={420} r={22} fill="#F4E0CC" stroke={LINE} strokeWidth={2} />
          <path d="M826 408 Q850 384 874 408Z" fill={VANG} stroke={LINE} strokeWidth={2} />
          <circle cx={850} cy={420} r={34} fill="none" stroke={DO} strokeWidth={3} opacity={0.6} />
          {/* bát hương, đĩa chuối, quạt, bút, tờ giấy vàng */}
          <path d="M800 620 L812 584 L868 584 L880 620Z" fill="#D8C8A0" stroke={LINE} strokeWidth={3} />
          {[-12, 0, 12].map((dx, i) => (
            <g key={i}>
              <line x1={840 + dx} y1={584} x2={840 + dx * 1.6} y2={500} stroke="#C84A2A" strokeWidth={3} />
              <circle cx={840 + dx * 1.6} cy={500} r={4} fill="#FF6020" />
              {has("khoi") ? (
                <line x1={840 + dx * 1.6} y1={496} x2={840 + dx * 1.6} y2={120} stroke="#D8D8D0" strokeWidth={3} opacity={0.55} />
              ) : (
                <path d={`M${840 + dx * 1.6} 496 q${14 + Math.sin(f / 9 + i) * 12} -50 0 -100 q-14 -50 ${Math.sin(f / 7 + i) * 16} -110`} stroke="#D8D8D0" strokeWidth={3} fill="none" opacity={0.4} />
              )}
            </g>
          ))}
          <Glow x={840} y={500} r={dem ? 200 : 90} k={dem ? 0.9 : 0.4} />
          <path d="M730 620 Q760 590 790 620Z" fill="#E8C040" stroke={LINE} strokeWidth={2} />
          <g transform="translate(960 612)">
            <QuatGiay r={60} mo={quatMo} />
          </g>
          <g transform="translate(900 612)">
            <ButLong s={0.42} rot={-8} uot />
          </g>
          {!chay && <rect x={880} y={600} width={60} height={20} fill={GIAY} stroke={LINE} strokeWidth={2} transform="rotate(-6 910 610)" />}
        </g>
      ) : (
        <g>
          <path d="M760 620 Q760 560 860 556 Q960 560 960 620Z" fill={VANG} stroke={LINE} strokeWidth={4} />
          <path d="M800 580 Q860 600 920 578" stroke="#B88418" strokeWidth={3} fill="none" />
          <rect x={790} y={360} width={130} height={200} fill={dem ? "#3A4642" : "#9EAEA4"} stroke="#6A7A70" strokeWidth={3} strokeDasharray="10 8" />
        </g>
      )}
      {/* bóng áo vàng ngồi trên nóc tủ (cu Bin thấy) */}
      {has("bong") && (
        <g opacity={0.55 + 0.12 * Math.sin(f / 10)}>
          <path d="M900 616 Q890 470 940 430 Q990 470 990 616Z" fill="#FFD860" />
          <circle cx={944} cy={410} r={26} fill="#FFE8A0" />
          <Glow x={940} y={500} r={180} k={0.7} />
        </g>
      )}
      {/* sàn gạch hoa cũ */}
      <rect x={0} y={1320} width={W} height={600} fill={dem ? "#2A2622" : "#9A8C78"} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1320 + i * 90} x2={W} y2={1320 + i * 90} stroke={dem ? "#1E1A16" : "#7A6E5E"} strokeWidth={3} />)}
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 135} y1={1320} x2={i * 160 - 100} y2={1920} stroke={dem ? "#1E1A16" : "#7A6E5E"} strokeWidth={3} />)}
      {/* đệm nằm sàn, gối, chăn nhàu */}
      <rect x={40} y={1380} width={520} height={150} rx={20} fill={dem ? "#3A3448" : "#8A7AA8"} stroke={LINE} strokeWidth={5} />
      <ellipse cx={120} cy={1400} rx={70} ry={34} fill={dem ? "#C8C0B0" : "#F0E8D8"} stroke={LINE} strokeWidth={4} />
      <path d="M260 1390 Q360 1350 460 1400 Q540 1440 500 1520 L240 1520Z" fill={dem ? "#4A3A30" : "#B87A5A"} stroke={LINE} strokeWidth={4} />
      {/* thùng sơn, con lăn, vỏ mì tôm, chai nước, điện thoại sạc */}
      <g transform="translate(600 1480)">
        <rect x={0} y={0} width={110} height={130} fill="#E8E4D8" stroke={LINE} strokeWidth={4} />
        <rect x={0} y={30} width={110} height={44} fill="#E8C030" />
        <path d="M-6 0 Q55 -30 116 0" stroke={LINE} strokeWidth={4} fill="none" />
        <path d="M110 40 l60 -10 l0 -60" stroke="#3A3A3A" strokeWidth={6} fill="none" />
        <rect x={140} y={-110} width={70} height={36} rx={10} fill="#F0D860" stroke={LINE} strokeWidth={3} />
      </g>
      <g transform="translate(150 1600)">
        <path d="M0 0 L80 0 L70 50 L10 50Z" fill="#E86A3A" stroke={LINE} strokeWidth={3} />
        <path d="M110 50 L120 -40 L150 -40 L160 50Z" fill="#A8D8E8" opacity={0.8} stroke={LINE} strokeWidth={3} />
      </g>
      <g transform="translate(470 1560)">
        <rect x={0} y={0} width={60} height={110} rx={10} fill="#151518" stroke={LINE} strokeWidth={3} transform="rotate(70 30 55)" />
        <rect x={10} y={10} width={40} height={84} fill={dem ? "#4A8AF0" : "#2A3A5A"} transform="rotate(70 30 55)" />
        {dem && <Glow x={30} y={55} r={160} k={0.6} />}
        <path d="M80 60 Q200 120 230 -200" stroke="#E8E8E8" strokeWidth={3} fill="none" />
      </g>
      {/* đêm: tối, chỉ có hương và điện thoại */}
      {dem && <rect width={W} height={H} fill="#06080E" opacity={vang ? 0.2 : 0.32} />}
      {/* ánh vàng bừng sau tranh, khói cuộn thành dáng người */}
      {vang && (
        <g>
          <Glow x={850} y={460} r={700} k={0.9} />
          {has("vang") && !ong && (
            <g opacity={0.6}>
              {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M${840 + Math.sin(f / 8 + i) * 20} 500 Q${700 - i * 20} ${380 - i * 10} ${600 + i * 10} ${700 + i * 120}`} stroke="#F0E0B0" strokeWidth={8 + i * 2} fill="none" opacity={0.5} />
              ))}
              <path d="M520 1320 Q500 980 560 820 Q600 780 640 820 Q700 980 680 1320Z" fill="#FFE8A0" opacity={0.35 + 0.1 * Math.sin(f / 6)} />
              <circle cx={600} cy={760} r={50} fill="#FFF0C0" opacity={0.4} />
            </g>
          )}
        </g>
      )}
      {ong && (
        <g>
          {has("ongChi") ? (
            <OngHoangMuoi x={600} y={1800} s={1.1} pose="chi" flip appear={has("hien")} />
          ) : (
            <OngHoangMuoi x={520} y={1800} s={1.1} pose="quat" appear={has("hien")} />
          )}
        </g>
      )}
      {/* giấy số bốc cháy bay lên, tro vàng */}
      {chay &&
        Array.from({ length: 14 }).map((_, i) => {
          const t = ((f * 0.9 + i * 13) % 100) / 100;
          const x = 140 + ((i * 97) % 800) + Math.sin(f / 9 + i) * 30;
          const y = 1500 - t * 1300;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${f * 3 + i * 40})`} opacity={1 - t}>
              <rect x={-30} y={-20} width={60} height={40} fill={t < 0.4 ? GIAY : "#3A2A1A"} />
              <rect x={-30} y={-20} width={60} height={40} fill="#FF8A20" opacity={0.7 - t * 0.6} />
              <circle r={22} fill="#FFC040" opacity={0.6 * (1 - t)} />
            </g>
          );
        })}
      {(has("tro") || chay) &&
        Array.from({ length: 40 }).map((_, i) => {
          const t = ((f * 0.6 + i * 7) % 120) / 120;
          return <circle key={i} cx={(i * 53) % W + Math.sin(f / 13 + i) * 40} cy={100 + t * 1700} r={4 + (i % 3) * 2} fill="#FFD050" opacity={0.8 * (1 - t)} />;
        })}
      {/* tiền cảnh: mép ghế nhựa đỏ góc phải dưới */}
      <path d="M900 1920 L940 1700 L1100 1700 L1100 1920Z" fill={dem ? "#5A1A18" : "#C8322A"} stroke={LINE} strokeWidth={6} />
      <path d="M920 1760 L1100 1760" stroke={dem ? "#3A1010" : "#8A2018"} strokeWidth={10} />
    </g>
  );
};

/* ===================== QUÁN CHÈ BẾN XE ===================== */
export const BenXeChe: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sang = has("sang");
  return (
    <g>
      <defs>
        <linearGradient id="sdTroi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sang ? "#F4D8A8" : "#A8C8E0"} />
          <stop offset="100%" stopColor={sang ? "#F8EED8" : "#E8EEE4"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sdTroi)" />
      {/* núi xa */}
      <path d="M0 640 L160 420 L330 560 L520 360 L720 540 L900 400 L1080 520 L1080 820 L0 820Z" fill="#8AAA9A" />
      <path d="M0 760 L220 600 L460 720 L700 620 L1080 720 L1080 860 L0 860Z" fill="#6A9A7A" />
      {/* nhà bến xe, biển */}
      <rect x={60} y={620} width={620} height={360} fill="#E8D8B0" stroke={LINE} strokeWidth={5} />
      <rect x={40} y={590} width={660} height={44} fill="#C84A3A" stroke={LINE} strokeWidth={4} />
      <rect x={110} y={650} width={520} height={80} fill="#2A5A9A" stroke={LINE} strokeWidth={4} />
      <T x={370} y={704} s={34} c="#F4F1EA" w={800}>
        BẾN XE THANH CHƯƠNG
      </T>
      {[100, 260, 420, 560].map((x) => <rect key={x} x={x} y={770} width={90} height={150} fill="#3A4A5A" stroke={LINE} strokeWidth={3} />)}
      {/* xe khách đỗ */}
      <g transform="translate(-40 840)">
        <rect x={0} y={0} width={640} height={250} rx={30} fill="#E8E4D8" stroke={LINE} strokeWidth={5} />
        <rect x={0} y={150} width={640} height={36} fill="#2A7A5A" />
        {[30, 150, 270, 390, 510].map((x) => <rect key={x} x={x} y={30} width={100} height={90} fill="#5A7A9A" stroke={LINE} strokeWidth={3} />)}
        {[110, 520].map((x) => (
          <g key={x}>
            <circle cx={x} cy={250} r={46} fill="#1A1A1A" stroke={LINE} strokeWidth={4} />
            <circle cx={x} cy={250} r={18} fill="#8A8A8A" />
          </g>
        ))}
      </g>
      {/* sân bến */}
      <rect x={0} y={1080} width={W} height={840} fill="#B8A88A" />
      <path d="M0 1100 L1080 1080" stroke="#9A8A6A" strokeWidth={6} />
      {/* gốc bàng to, tán phủ trên */}
      <path d="M840 1500 Q860 1100 820 760 L900 760 Q920 1100 960 1500Z" fill="#5A4030" stroke={LINE} strokeWidth={6} />
      {[[700, 300], [860, 220], [1020, 320], [780, 460], [960, 480], [620, 420]].map(([x, y], i) => (
        <ellipse key={i} cx={x + Math.sin(f / 30 + i) * 6} cy={y} rx={200} ry={130} fill={i % 2 ? "#4A8A3A" : "#5A9A42"} stroke={LINE} strokeWidth={4} />
      ))}
      {[0, 1, 2].map((i) => <ellipse key={i} cx={(f * 2 + i * 300) % 1100} cy={600 + ((f + i * 120) % 900)} rx={14} ry={8} fill="#C8502A" transform={`rotate(${f * 4 + i * 90})`} />)}
      {/* ảnh "cáo phó" đòi nợ dán khắp nơi */}
      {has("anh") &&
        [
          [860, 1120],
          [200, 820],
          [470, 790],
          [640, 880],
          [900, 1300],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 4 : -5)})`}>
            <rect x={-60} y={-80} width={120} height={160} fill="#F4F1EA" stroke="#1A1A1A" strokeWidth={10} />
            <ellipse cx={0} cy={-26} rx={28} ry={34} fill="#8A8A8A" />
            <path d="M-40 30 Q0 0 40 30Z" fill="#8A8A8A" />
            <rect x={-46} y={44} width={92} height={22} fill="#1A1A1A" />
            <T x={0} y={62} s={18} c="#F4F1EA" w={800}>
              NỢ
            </T>
          </g>
        ))}
      {/* quán chè: bàn gỗ thấp, ghế nhựa, ấm nhôm, phích, chén, lọ kẹo lạc, ô */}
      <path d="M380 860 Q600 760 820 860Z" fill="#C83A3A" stroke={LINE} strokeWidth={4} />
      <line x1={600} y1={820} x2={600} y2={1500} stroke="#4A4A4A" strokeWidth={8} />
      <rect x={380} y={1500} width={420} height={36} fill="#8A5A30" stroke={LINE} strokeWidth={4} />
      {[400, 760].map((x) => <rect key={x} x={x} y={1536} width={20} height={160} fill="#6A4220" />)}
      <g transform="translate(430 1440)">
        <path d="M0 60 Q-10 0 40 -10 L80 -10 Q130 0 120 60Z" fill="#C8C8C8" stroke={LINE} strokeWidth={4} />
        <path d="M120 20 Q170 0 180 -30" stroke="#C8C8C8" strokeWidth={10} fill="none" />
        <rect x={50} y={-26} width={20} height={16} fill="#8A8A8A" />
      </g>
      <rect x={600} y={1360} width={56} height={140} rx={14} fill="#D84A6A" stroke={LINE} strokeWidth={4} />
      <rect x={608} y={1340} width={40} height={24} fill="#3A3A3A" />
      {[680, 720].map((x) => <path key={x} d={`M${x} 1500 l-8 -40 l40 0 l-8 40Z`} fill="#F0E8C0" stroke={LINE} strokeWidth={3} />)}
      {has("tran") && <ellipse cx={720} cy={1504} rx={90} ry={10} fill="#C8A84A" opacity={0.7} />}
      <rect x={530} y={1430} width={50} height={70} rx={10} fill="#E8F0F8" opacity={0.8} stroke={LINE} strokeWidth={3} />
      {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={542 + (i % 3) * 14} cy={1470 + Math.floor(i / 3) * 14} r={6} fill="#C89A5A" />)}
      {[200, 960].map((x, i) => (
        <g key={x} transform={`translate(${x} 1640)`}>
          <rect x={-50} y={0} width={100} height={20} fill={i ? "#2A7AC8" : "#E83A3A"} stroke={LINE} strokeWidth={3} />
          <path d={`M-40 20 L-50 110 M40 20 L50 110`} stroke={i ? "#2A7AC8" : "#E83A3A"} strokeWidth={10} />
        </g>
      ))}
      {/* tiền cảnh: thùng đá xốp góc trái */}
      <rect x={-20} y={1720} width={240} height={220} fill="#F4F4F0" stroke={LINE} strokeWidth={6} />
      <rect x={-20} y={1720} width={240} height={40} fill="#E8E8E4" stroke={LINE} strokeWidth={4} />
      {sang && <rect width={W} height={H} fill="#FFD890" opacity={0.08} />}
    </g>
  );
};

/* ===================== NHÀ BÀ LÀI (hiên đêm / buồng) ===================== */
export const NhaBaLai: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("buong")) {
    const ngu = has("ngu");
    return (
      <g>
        <rect width={W} height={H} fill="#1A1410" />
        <rect x={0} y={0} width={W} height={1300} fill={ngu ? "#2E2620" : "#6A5A48"} />
        {/* ban thờ chồng nhỏ trên tường */}
        <rect x={620} y={420} width={300} height={40} fill="#6A2A1A" stroke={LINE} strokeWidth={4} />
        <rect x={700} y={250} width={130} height={170} fill="#3A2A1A" stroke="#C8A050" strokeWidth={5} />
        <rect x={716} y={266} width={98} height={138} fill="#8A8278" />
        <path d="M730 404 Q735 330 765 316 Q795 330 800 404Z" fill="#5A5048" />
        <circle cx={765} cy={300} r={22} fill="#6A6058" />
        <path d="M650 420 L660 390 L700 390 L710 420Z" fill="#D8C8A0" stroke={LINE} strokeWidth={3} />
        <circle cx={880} cy={400} r={10} fill="#E83A2A" />
        <Glow x={880} y={400} r={140} k={0.7} />
        {/* cửa buồng (Hưng đứng) */}
        <rect x={60} y={460} width={220} height={840} fill={ngu ? "#0C0A08" : "#3A2A1C"} stroke={LINE} strokeWidth={6} />
        <path d="M60 460 Q120 600 80 900 Q140 1100 60 1300" stroke="#8A6A9A" strokeWidth={30} fill="none" opacity={0.7} />
        {/* giường gỗ, màn */}
        <rect x={340} y={1150} width={700} height={280} fill="#6A4A2A" stroke={LINE} strokeWidth={6} />
        <rect x={350} y={1120} width={680} height={60} fill="#C8B8A0" stroke={LINE} strokeWidth={4} />
        <path d="M360 560 L1030 560 L1040 1130 L350 1130Z" fill="#E8E4DC" opacity={ngu ? 0.12 : 0.22} stroke="#C8C4B8" strokeWidth={2} />
        {[360, 1030].map((x) => <rect key={x} x={x - 10} y={540} width={20} height={900} fill="#5A3A20" />)}
        {/* gầm giường, hộp sắt */}
        <rect x={360} y={1430} width={660} height={120} fill="#0A0806" />
        <g transform={has("hop") ? "translate(400 1050)" : "translate(560 1460)"}>
          <rect x={0} y={0} width={180} height={80} rx={10} fill="#3A6AA8" stroke={LINE} strokeWidth={4} />
          <rect x={10} y={20} width={160} height={10} fill="#E8C040" />
          {has("hop") && (
            <g>
              <rect x={0} y={-60} width={180} height={64} rx={10} fill="#4A7AB8" stroke={LINE} strokeWidth={4} transform="rotate(-24 0 0)" />
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i} transform={`translate(${20 + i * 30} -6)`}>
                  <rect x={0} y={0} width={26} height={20} fill={["#8AB86A", "#C8A060", "#5AA8C8"][i % 3]} stroke={LINE} strokeWidth={2} />
                  <line x1={13} y1={0} x2={13} y2={20} stroke="#C82A2A" strokeWidth={3} />
                </g>
              ))}
            </g>
          )}
        </g>
        {/* rương, nón, áo treo */}
        <rect x={60} y={1360} width={240} height={140} fill="#7A4A2A" stroke={LINE} strokeWidth={4} />
        <path d="M940 640 L1040 640 L1000 600Z" fill="#E8D8A0" stroke={LINE} strokeWidth={3} />
        <rect x={0} y={1550} width={W} height={370} fill="#3A2E24" />
        {ngu && <rect width={W} height={H} fill="#04060C" opacity={0.45} />}
        {ngu && <path d="M120 0 L260 0 L200 1300 L60 1300Z" fill="#B4C8FF" opacity={0.08} />}
      </g>
    );
  }
  const day = has("day");
  return (
    <g>
      <rect width={W} height={H} fill={day ? "#D8E0E4" : "#0A0E18"} />
      {!day && Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={(i * 131) % W} cy={(i * 47) % 360} r={2} fill="#E8E8F0" opacity={0.5 + 0.4 * Math.sin(f / 10 + i)} />)}
      {/* mái ngói hiên */}
      <path d="M-40 360 L1120 300 L1120 470 L-40 520Z" fill={day ? "#9A4A30" : "#3A1E16"} stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 84} y1={340 - i * 4} x2={i * 84} y2={510 - i * 4} stroke={day ? "#7A3A22" : "#2A140E"} strokeWidth={4} />)}
      {/* tường nhà, cửa trong có ban thờ đèn đỏ */}
      <rect x={0} y={500} width={W} height={900} fill={day ? "#D8C8A0" : "#3A3024"} />
      <rect x={620} y={640} width={300} height={700} fill={day ? "#4A3A2A" : "#140E0A"} stroke={LINE} strokeWidth={6} />
      <rect x={700} y={760} width={140} height={90} fill="#5A2A1A" />
      <circle cx={770} cy={790} r={10} fill="#E83A2A" />
      <Glow x={770} y={790} r={160} k={0.7} />
      {/* cột hiên */}
      {[120, 560, 980].map((x) => <rect key={x} x={x - 22} y={480} width={44} height={920} fill={day ? "#6A4A2A" : "#2A1C12"} stroke={LINE} strokeWidth={4} />)}
      {/* bóng đèn vàng treo */}
      <line x1={340} y1={480} x2={340} y2={640} stroke="#1A1A1A" strokeWidth={4} />
      <circle cx={340} cy={660} r={26} fill="#FFE8A0" stroke={LINE} strokeWidth={3} />
      {!day && <Glow x={340} y={680} r={560} k={1} />}
      {/* nón treo, chổi, xe đạp cũ, chum nước, giàn mướp */}
      <path d="M180 760 L260 760 L220 700Z" fill="#E8D8A0" stroke={LINE} strokeWidth={3} />
      <path d="M470 900 L470 1380 M440 1380 Q470 1300 500 1380" stroke="#C8A060" strokeWidth={8} fill="none" />
      <g transform="translate(700 1440)">
        <circle cx={0} cy={0} r={90} fill="none" stroke={day ? "#2A2A2A" : "#5A5A5A"} strokeWidth={8} />
        <circle cx={260} cy={0} r={90} fill="none" stroke={day ? "#2A2A2A" : "#5A5A5A"} strokeWidth={8} />
        <path d="M0 0 L120 -110 L260 0 M120 -110 L80 -170 M120 -110 L210 -130" stroke={day ? "#3A5A8A" : "#2A3A4A"} strokeWidth={10} fill="none" />
      </g>
      <g transform="translate(60 1320)">
        <path d="M0 0 Q-20 100 20 200 L180 200 Q220 100 200 0Z" fill="#6A4A2A" stroke={LINE} strokeWidth={5} />
        <ellipse cx={100} cy={0} rx={100} ry={22} fill="#3A2A18" stroke={LINE} strokeWidth={4} />
      </g>
      {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={40 + i * 140} cy={300 + (i % 2) * 20} rx={70} ry={40} fill={day ? "#5A9A42" : "#1E3A1A"} />)}
      {/* nền hiên, sân gạch */}
      <rect x={0} y={1400} width={W} height={120} fill={day ? "#A8988A" : "#2A241E"} />
      <rect x={0} y={1520} width={W} height={400} fill={day ? "#B85A3A" : "#2A1612"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1560 + i * 70} x2={W} y2={1560 + i * 70} stroke={day ? "#8A3A22" : "#1A0C0A"} strokeWidth={3} />)}
      {/* ghế đẩu, rổ kim chỉ, áo đang khâu */}
      <rect x={390} y={1420} width={130} height={30} fill="#8A5A30" stroke={LINE} strokeWidth={3} />
      <g transform="translate(600 1500)">
        <ellipse cx={0} cy={0} rx={60} ry={20} fill="#C8A060" stroke={LINE} strokeWidth={3} />
        <circle cx={-20} cy={-10} r={10} fill="#E83A2A" />
        <circle cx={12} cy={-12} r={10} fill="#3A6AC8" />
      </g>
      {/* thiêu thân quanh đèn */}
      {!day && [0, 1, 2, 3].map((i) => <circle key={i} cx={340 + Math.cos(f / 5 + i * 2) * 60} cy={660 + Math.sin(f / 4 + i) * 40} r={4} fill="#F8F0D0" />)}
      {!day && <rect width={W} height={H} fill="#04060C" opacity={0.18} />}
    </g>
  );
};

/* ===================== GIÀN GIÁO SƠN TƯỜNG ===================== */
export const GianGiaoSon: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const chieu = has("chieu");
  return (
    <g>
      <rect width={W} height={H} fill={chieu ? "#F0C890" : "#B8D8F0"} />
      <circle cx={900} cy={180} r={80} fill={chieu ? "#F8A050" : "#FFF4C0"} opacity={0.9} />
      {/* nhà ống ba tầng: nửa tường sơn vàng, nửa xi măng xám */}
      <rect x={120} y={220} width={840} height={1480} fill="#9A9A94" stroke={LINE} strokeWidth={6} />
      <rect x={120} y={220} width={420 + (has("xong") ? 420 : 0)} height={1480} fill="#F2C840" stroke={LINE} strokeWidth={6} />
      {[540, 1040].map((y) => <rect key={y} x={100} y={y} width={880} height={40} fill="#E8E4D8" stroke={LINE} strokeWidth={4} />)}
      {[300, 760, 1240].map((y) =>
        [220, 640].map((x) => <rect key={`${x}${y}`} x={x} y={y} width={180} height={200} fill="#3A4A5A" stroke={LINE} strokeWidth={4} />),
      )}
      <path d={`M540 220 L540 1700`} stroke="#C8A030" strokeWidth={4} strokeDasharray="20 14" />
      {/* giàn giáo ống sắt, ván ngang */}
      {[160, 440, 720, 1000].map((x) => <rect key={x} x={x} y={380} width={16} height={1540} fill="#4A5A6A" />)}
      {[1060, 1560].map((y) => (
        <g key={y}>
          <rect x={120} y={y} width={920} height={34} fill="#B88A4A" stroke={LINE} strokeWidth={4} />
          <path d={`M168 ${y - 300} L448 ${y} M448 ${y - 300} L728 ${y} M728 ${y - 300} L1008 ${y}`} stroke="#4A5A6A" strokeWidth={8} />
        </g>
      ))}
      {/* thùng sơn trên ván, xô, dây */}
      <rect x={760} y={970} width={90} height={90} fill="#E8E4D8" stroke={LINE} strokeWidth={4} />
      <rect x={760} y={995} width={90} height={30} fill="#F2C840" />
      <path d="M300 380 L300 1060" stroke="#3A3A3A" strokeWidth={3} />
      <rect x={280} y={1500} width={60} height={60} fill="#3A6AC8" stroke={LINE} strokeWidth={3} />
      {/* mặt đường, bao xi măng, xe máy */}
      <rect x={0} y={1700} width={W} height={220} fill="#7A7A74" />
      {[0, 1].map((i) => <rect key={i} x={60 + i * 110} y={1760} width={100} height={70} fill="#C8BCA8" stroke={LINE} strokeWidth={3} />)}
      <g transform="translate(760 1800)">
        <circle cx={0} cy={40} r={40} fill="#1A1A1A" />
        <circle cx={200} cy={40} r={40} fill="#1A1A1A" />
        <path d="M0 40 L60 -30 L170 -30 L200 40 M60 -30 L40 -70" stroke="#C83A3A" strokeWidth={18} fill="none" />
      </g>
      {/* dây điện, hơi nóng */}
      <path d="M0 140 Q540 220 1080 120" stroke="#1A1A1A" strokeWidth={4} fill="none" />
      {!chieu && [0, 1, 2].map((i) => <path key={i} d={`M${200 + i * 300} ${1690 - ((f * 2 + i * 40) % 120)} q20 -20 0 -40 q-20 -20 0 -40`} stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.3} />)}
      {chieu && <rect width={W} height={H} fill="#F08030" opacity={0.08} />}
    </g>
  );
};

/* ===================== PHÒNG KHÁM MẮT / BỆNH VIỆN MẮT ===================== */
export const PhongKhamMat: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const giuong = has("giuong");
  return (
    <g>
      <rect width={W} height={H} fill="#1A1A1A" />
      <rect x={0} y={0} width={W} height={1320} fill="#D8E4E0" />
      <rect x={0} y={1000} width={W} height={320} fill="#9AB8B0" />
      {/* cửa sổ, rèm */}
      <rect x={720} y={300} width={280} height={360} fill="#C8E0F0" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2].map((i) => <line key={i} x1={720} y1={390 + i * 90} x2={1000} y2={390 + i * 90} stroke="#8AA0B0" strokeWidth={4} />)}
      <path d={`M700 280 Q740 ${480 + Math.sin(f / 20) * 10} 710 680 L760 680 Q780 480 760 280Z`} fill="#E8F0F4" opacity={0.9} />
      {/* bảng thị lực chữ E */}
      {!giuong && (
        <g>
          <rect x={100} y={260} width={240} height={420} fill="#FFFFFF" stroke={LINE} strokeWidth={4} />
          {[90, 64, 46, 34, 26, 20].map((s, i) => (
            <T key={i} x={220} y={340 + i * 58} s={s} c="#1A1A1A" w={900}>
              {["E", "Ш Ε", "E Ǝ Ш", "Ш E Ǝ E", "E Ш Ǝ Ш E", "Ǝ E Ш E Ǝ Ш"][i]}
            </T>
          ))}
        </g>
      )}
      {/* tủ thuốc, sổ, quạt */}
      <rect x={420} y={420} width={220} height={300} fill="#F4F4F0" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2].map((i) => <line key={i} x1={420} y1={500 + i * 80} x2={640} y2={500 + i * 80} stroke="#8A8A8A" strokeWidth={3} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={440 + (i % 3) * 66} y={444 + Math.floor(i / 3) * 80} width={30} height={50} fill={["#E8C8A0", "#A8C8E8", "#F0E0E8"][i % 3]} stroke={LINE} strokeWidth={2} />)}
      <g transform="translate(980 760)">
        <rect x={-8} y={0} width={16} height={240} fill="#5A5A5A" />
        <circle cx={0} cy={0} r={70} fill="none" stroke="#5A5A5A" strokeWidth={6} />
        <g transform={`rotate(${f * 18})`}>{[0, 120, 240].map((r) => <ellipse key={r} cx={36} cy={0} rx={34} ry={12} fill="#7A9AC8" transform={`rotate(${r})`} />)}</g>
      </g>
      {giuong ? (
        <g>
          {/* giường sắt, cây truyền */}
          <rect x={60} y={1300} width={640} height={60} fill="#F4F4F0" stroke={LINE} strokeWidth={4} />
          <rect x={60} y={1360} width={640} height={30} fill="#C8D8E0" stroke={LINE} strokeWidth={3} />
          {[70, 690].map((x) => <rect key={x} x={x - 8} y={1160} width={16} height={420} fill="#8A9AA8" />)}
          <path d="M62 1160 Q62 1100 120 1100 L120 1300" stroke="#8A9AA8" strokeWidth={10} fill="none" />
          <g transform="translate(780 800)">
            <rect x={-6} y={0} width={12} height={760} fill="#8A9AA8" />
            <rect x={-40} y={20} width={80} height={130} rx={14} fill="#E8F4F8" opacity={0.85} stroke={LINE} strokeWidth={3} />
            <path d="M0 150 Q-60 400 -240 520" stroke="#C8D8E0" strokeWidth={3} fill="none" />
          </g>
          <rect x={200} y={1100} width={180} height={190} fill="#F0F0EC" stroke={LINE} strokeWidth={3} />
        </g>
      ) : (
        <g>
          {/* máy soi đèn khe, bàn, ghế */}
          <rect x={460} y={1140} width={440} height={40} fill="#F0F0EC" stroke={LINE} strokeWidth={4} />
          {[480, 880].map((x) => <rect key={x} x={x - 8} y={1180} width={16} height={340} fill="#8A9AA8" />)}
          <g transform="translate(560 960)">
            <rect x={0} y={60} width={100} height={120} fill="#3A4A5A" stroke={LINE} strokeWidth={3} />
            <rect x={20} y={-40} width={60} height={110} fill="#5A6A7A" stroke={LINE} strokeWidth={3} />
            <circle cx={50} cy={-50} r={22} fill="#C8E8FF" stroke={LINE} strokeWidth={3} />
            <Glow x={50} y={-50} r={120} k={0.6} />
            <path d="M-20 60 L-20 -30 Q-20 -60 10 -60" stroke="#8A9AA8" strokeWidth={8} fill="none" />
          </g>
          <rect x={760} y={1110} width={120} height={30} fill="#3A6AA8" stroke={LINE} strokeWidth={3} />
        </g>
      )}
      <rect x={0} y={1320} width={W} height={600} fill="#B8C4C0" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1380 + i * 90} x2={W} y2={1380 + i * 90} stroke="#9AA6A2" strokeWidth={3} />)}
    </g>
  );
};

/* ===================== HỒI TƯỞNG: ĐẤT NGHỆ XƯA ===================== */
export const HoiTuongNghe: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const de = has("de");
  return (
    <g>
      <rect width={W} height={H} fill="#E8D4A8" />
      <path d="M0 700 L140 460 L300 600 L460 380 L640 560 L820 420 L1080 620 L1080 900 L0 900Z" fill="#B89A68" />
      <path d="M0 840 L240 720 L520 820 L800 700 L1080 800 L1080 980 L0 980Z" fill="#A08458" />
      {/* sông */}
      <path d="M0 980 Q300 940 540 990 Q800 1040 1080 980 L1080 1080 Q800 1120 540 1080 Q300 1040 0 1080Z" fill="#C8B488" />
      {/* đồng ruộng */}
      <rect x={0} y={1080} width={W} height={840} fill={de ? "#B8A070" : "#C8A870"} />
      {!de &&
        Array.from({ length: 30 }).map((_, i) => (
          <path key={i} d={`M${(i * 71) % W} ${1160 + ((i * 53) % 700)} l40 20 l-10 30 l30 16`} stroke="#8A7048" strokeWidth={3} fill="none" />
        ))}
      {de && (
        <g>
          {/* đê đang đắp */}
          <path d="M-40 1260 Q540 1180 1120 1260 L1120 1380 Q540 1300 -40 1380Z" fill="#9A7A4A" stroke="#5A4428" strokeWidth={5} />
          {[120, 300, 820, 960].map((x, i) => (
            <g key={x} transform={`translate(${x} ${1250 + (i % 2) * 20})`}>
              <line x1={0} y1={0} x2={0} y2={-260} stroke="#5A4428" strokeWidth={6} />
              <path d={`M0 -260 Q${50 + Math.sin(f / 8 + i) * 10} -240 100 -250 L100 -190 Q50 -200 0 -180Z`} fill="#D8A830" stroke="#5A4428" strokeWidth={3} />
            </g>
          ))}
        </g>
      )}
      {/* dân gánh nước / gánh đất */}
      {[180, 360, 760, 920].map((x, i) => {
        const dx = de ? 0 : ((f * 0.8 + i * 60) % 120) - 60;
        return (
          <g key={x} transform={`translate(${x + dx} ${de ? 1420 + (i % 2) * 60 : 1500 + (i % 2) * 90})`}>
            <path d="M-20 0 Q-16 -90 0 -110 Q16 -90 20 0Z" fill="#5A4428" />
            <circle cx={0} cy={-128} r={18} fill="#5A4428" />
            <path d="M-26 -146 L0 -166 L26 -146Z" fill="#8A6A3A" />
            <line x1={-70} y1={-90} x2={70} y2={-90} stroke="#5A4428" strokeWidth={5} />
            <rect x={-82} y={-80} width={28} height={36} fill="#7A5A30" />
            <rect x={54} y={-80} width={28} height={36} fill="#7A5A30" />
          </g>
        );
      })}
      {/* vị quan trẻ áo vàng */}
      {de ? <OngHoangMuoi x={560} y={1240} s={0.62} pose="chi" /> : <OngHoangMuoi x={560} y={1780} s={0.7} pose="quat" />}
      {/* lớp màu cũ, hạt phim, viền tối */}
      <rect width={W} height={H} fill="#C89A50" opacity={0.18} />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 211 + f * 37) % W} cy={(i * 97 + f * 53) % H} r={2} fill="#3A2A18" opacity={0.3} />)}
      <rect width={W} height={H} fill="none" stroke="#3A2A18" strokeWidth={120} opacity={0.35} />
    </g>
  );
};

/* ===================== ĐỀN NHỎ CỦA BÀ MẾN, VEN SÔNG ĐÁY ===================== */
export const DenBaMen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("night");
  const sang = has("sang");
  return (
    <g>
      <rect width={W} height={H} fill={dem ? "#0C1220" : sang ? "#F0E0C0" : "#F0C890"} />
      {!dem && <circle cx={180} cy={260} r={70} fill={sang ? "#FFF0C8" : "#F8A860"} opacity={0.85} />}
      {dem && <circle cx={180} cy={240} r={56} fill="#F0ECD8" />}
      {/* sông Đáy phía sau, thuyền nan, bờ ngô bên kia */}
      <path d="M0 640 L1080 600 L1080 700 L0 720Z" fill={dem ? "#1A2A1E" : "#7A9A5A"} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i * 70} 660 l0 -50 l-10 -14 M${i * 70} 640 l10 -14`} stroke={dem ? "#2A3A2A" : "#5A7A3A"} strokeWidth={4} fill="none" />)}
      <rect x={0} y={700} width={W} height={260} fill={dem ? "#1A2A3A" : "#8AA8B0"} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${((f * 1.2 + i * 300) % 1300) - 200} ${760 + i * 50} q40 -10 80 0`} stroke={dem ? "#4A5A6A" : "#C8E0E8"} strokeWidth={4} fill="none" />)}
      <g transform={`translate(780 ${800 + Math.sin(f / 15) * 4})`}>
        <ellipse cx={0} cy={0} rx={90} ry={26} fill="#4A3A28" stroke={LINE} strokeWidth={4} />
        <line x1={40} y1={-10} x2={120} y2={-110} stroke="#5A4428" strokeWidth={5} />
      </g>
      {/* cây gạo bên trái */}
      <path d="M40 1300 Q60 900 30 520 L110 520 Q120 900 150 1300Z" fill="#5A4030" stroke={LINE} strokeWidth={5} />
      {[[60, 420], [180, 480], [-40, 500]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={150} ry={110} fill={dem ? "#1A2A1A" : "#4A7A3A"} stroke={LINE} strokeWidth={4} />)}
      {!dem && [0, 1, 2].map((i) => <circle key={i} cx={(f * 1.5 + i * 140) % 300} cy={500 + ((f * 2 + i * 200) % 800)} r={10} fill="#D83A2A" />)}
      {/* đền nhỏ mái ngói rêu, hai trụ biểu */}
      <rect x={300} y={720} width={640} height={540} fill={dem ? "#3A2E24" : "#D8C8A0"} stroke={LINE} strokeWidth={6} />
      <path d="M240 760 Q260 700 300 690 L940 690 Q980 700 1000 760 L1040 740 Q1000 600 940 580 L300 580 Q240 600 200 740Z" fill={dem ? "#3A2018" : "#8A4A30"} stroke={LINE} strokeWidth={6} />
      <path d="M300 620 L940 620" stroke="#5A7A4A" strokeWidth={8} opacity={0.6} />
      <rect x={420} y={520} width={400} height={60} fill={dem ? "#5A2018" : "#A8302A"} stroke={LINE} strokeWidth={4} />
      <T x={620} y={564} s={38} c="#F4D870" w={800} f="serif">
        ĐỀN MẪU
      </T>
      <rect x={480} y={820} width={280} height={440} fill="#140C08" stroke={LINE} strokeWidth={5} />
      <rect x={560} y={900} width={120} height={80} fill="#6A2A1A" />
      <circle cx={620} cy={930} r={14} fill="#FFB040" />
      <Glow x={620} y={930} r={dem ? 300 : 160} k={dem ? 1 : 0.6} />
      {[250, 990].map((x) => (
        <g key={x}>
          <rect x={x - 30} y={620} width={60} height={640} fill={dem ? "#4A3A2C" : "#E8DCC0"} stroke={LINE} strokeWidth={5} />
          <circle cx={x} cy={600} r={34} fill={dem ? "#4A3A2C" : "#E8DCC0"} stroke={LINE} strokeWidth={5} />
        </g>
      ))}
      {/* hiên gạch, ghế tre, chum, bát hương đá ngoài sân */}
      <rect x={200} y={1260} width={880} height={80} fill={dem ? "#3A2E28" : "#B8A088"} stroke={LINE} strokeWidth={4} />
      <rect x={0} y={1340} width={W} height={580} fill={dem ? "#2A2420" : "#C8B498"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1400 + i * 90} x2={W} y2={1400 + i * 90} stroke={dem ? "#1E1A16" : "#A8947A"} strokeWidth={3} />)}
      <g transform="translate(840 1200)">
        <rect x={0} y={0} width={160} height={20} fill="#C8A060" stroke={LINE} strokeWidth={3} />
        <path d="M10 20 L0 110 M150 20 L160 110" stroke="#C8A060" strokeWidth={10} />
      </g>
      <g transform="translate(700 1560)">
        <path d="M-90 0 L-70 -90 L70 -90 L90 0Z" fill={dem ? "#4A4440" : "#8A8478"} stroke={LINE} strokeWidth={5} />
        <rect x={-110} y={0} width={220} height={60} fill={dem ? "#3A3430" : "#6A6458"} stroke={LINE} strokeWidth={4} />
        {[-20, 0, 20].map((dx, i) => (
          <g key={i}>
            <line x1={dx} y1={-90} x2={dx * 1.4} y2={-200} stroke="#C84A2A" strokeWidth={4} />
            <path d={`M${dx * 1.4} -200 q${10 + Math.sin(f / 8 + i) * 10} -60 0 -120`} stroke="#E0E0D8" strokeWidth={3} fill="none" opacity={0.5} />
          </g>
        ))}
      </g>
      <g transform="translate(120 1460)">
        <path d="M0 0 Q-20 100 20 200 L160 200 Q200 100 180 0Z" fill="#6A4A2A" stroke={LINE} strokeWidth={5} />
        <ellipse cx={90} cy={0} rx={90} ry={20} fill="#3A2A18" stroke={LINE} strokeWidth={4} />
      </g>
      {/* tiền cảnh: cành ngô mép phải */}
      <path d="M1000 1920 Q1020 1600 1080 1400 L1100 1920Z" fill={dem ? "#1A2A1A" : "#5A8A3A"} stroke={LINE} strokeWidth={4} />
      {dem && <rect width={W} height={H} fill="#04060C" opacity={0.25} />}
    </g>
  );
};

/* ===================== SÂN ĐỀN (nơi Hưng về tạ lỗi; vẽ chung, không theo kiến trúc đền thật) ===================== */
export const SanDenTaLoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#F4E4C8" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={(i * 420 + f * 0.6) % 1500 - 200} cy={360 + i * 70} rx={360} ry={50} fill="#FFFFFF" opacity={0.35} />)}
      {/* cây cổ thụ hai bên */}
      {[[60, 380], [1020, 340]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 40} y={y} width={80} height={1000} fill="#5A4030" stroke={LINE} strokeWidth={5} />
          <ellipse cx={x} cy={y - 40} rx={260} ry={200} fill="#4A7A3A" stroke={LINE} strokeWidth={4} />
        </g>
      ))}
      {/* nghi môn hai tầng mái */}
      <rect x={260} y={560} width={560} height={760} fill="#E8D4B0" stroke={LINE} strokeWidth={6} />
      <path d="M180 600 Q200 520 260 510 L820 510 Q880 520 900 600 L940 580 Q900 460 820 440 L260 440 Q180 460 140 580Z" fill="#8A3A28" stroke={LINE} strokeWidth={6} />
      <path d="M280 440 Q300 380 340 372 L740 372 Q780 380 800 440 L830 428 Q800 320 740 304 L340 304 Q280 320 250 428Z" fill="#8A3A28" stroke={LINE} strokeWidth={6} />
      <rect x={380} y={600} width={320} height={70} fill="#A8302A" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={420 + i * 80} cy={636} r={20} fill="#E8C040" />)}
      <rect x={420} y={760} width={240} height={560} fill="#3A1E14" stroke={LINE} strokeWidth={5} />
      <rect x={470} y={900} width={140} height={90} fill="#6A2A1A" />
      <Glow x={540} y={940} r={200} k={0.6} />
      {/* cờ ngũ sắc */}
      {[300, 780].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={1320} x2={x} y2={760} stroke="#5A4428" strokeWidth={6} />
          <path d={`M${x} 770 Q${x + 50 + Math.sin(f / 7 + i) * 12} 790 ${x + 100} 780 L${x + 100} 900 Q${x + 50} 910 ${x} 890Z`} fill={["#D83A2A", "#E8C040"][i]} stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      {/* bậc đá, sân gạch đỏ, lư hương đá */}
      {[0, 1, 2].map((i) => <rect key={i} x={300 - i * 40} y={1320 + i * 40} width={480 + i * 80} height={40} fill="#A8A090" stroke={LINE} strokeWidth={3} />)}
      <rect x={0} y={1440} width={W} height={480} fill="#B85A3A" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1480 + i * 80} x2={W} y2={1480 + i * 80} stroke="#8A3A22" strokeWidth={3} />)}
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 120} y1={1440} x2={i * 140 - 80} y2={1920} stroke="#8A3A22" strokeWidth={3} />)}
      <g transform="translate(900 1560)">
        <path d="M-80 0 L-60 -80 L60 -80 L80 0Z" fill="#8A8478" stroke={LINE} strokeWidth={5} />
        <rect x={-100} y={0} width={200} height={50} fill="#6A6458" stroke={LINE} strokeWidth={4} />
        <path d={`M0 -80 q${14 + Math.sin(f / 9) * 10} -80 0 -160`} stroke="#E0E0D8" strokeWidth={4} fill="none" opacity={0.5} />
      </g>
      {has("goi") && (
        <g transform="translate(540 1430)">
          <path d="M-80 20 Q-80 -40 0 -46 Q80 -40 80 20Z" fill={VANG} stroke={LINE} strokeWidth={4} />
          <path d="M-40 -10 Q0 10 40 -12" stroke="#B88418" strokeWidth={3} fill="none" />
          <line x1={-8} y1={-40} x2={-8} y2={-160} stroke="#C84A2A" strokeWidth={4} />
          <circle cx={-8} cy={-160} r={5} fill="#FF6020" />
        </g>
      )}
    </g>
  );
};

/* ===================== CẬN CẢNH ===================== */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;
const MatGo: React.FC<{ dem?: boolean }> = ({ dem }) => (
  <g>
    <rect x={0} y={1080} width={W} height={840} fill={dem ? "#3A2414" : "#7A4E2E"} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M0 ${1120 + i * 100} Q540 ${1100 + i * 100 + (i % 2 ? 30 : -30)} 1080 ${1130 + i * 100}`} stroke={dem ? "#2A1A0C" : "#5A3A20"} strokeWidth={4} fill="none" />)}
  </g>
);

/* tờ giấy (cx, cy), xoay r; children vẽ chữ */
const To: React.FC<{ x: number; y: number; r?: number; w?: number; h?: number; children?: React.ReactNode; mau?: string }> = ({ x, y, r = 0, w = 420, h = 300, children, mau = GIAY }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={mau} stroke="#A89060" strokeWidth={3} />
    {children}
  </g>
);
const ChuDo: React.FC<{ s?: number; children: React.ReactNode; y?: number }> = ({ s = 200, children, y = 0 }) => (
  <text x={0} y={y + s * 0.35} textAnchor="middle" fontSize={s} fontWeight={900} fill={MUC} fontFamily="serif" fontStyle="italic">
    {children}
  </text>
);

const GiayChay: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(1, f / 40);
  return (
    <g>
      <NenCan c="#120C08" />
      <Glow x={540} y={500} r={700} k={0.8} />
      {/* tranh in mờ phía sau */}
      <rect x={340} y={160} width={400} height={560} fill="#C89A20" opacity={0.5} />
      <path d="M440 700 Q450 460 540 400 Q630 460 640 700Z" fill={VANG} opacity={0.5} />
      <circle cx={540} cy={370} r={44} fill="#F4E0CC" opacity={0.5} />
      {/* tờ giấy cháy dần từ dưới lên */}
      <g transform="translate(540 1200) rotate(-4)">
        <rect x={-260} y={-200} width={520} height={400 * (1 - k * 0.8)} fill={GIAY} stroke="#A89060" strokeWidth={3} />
        <T x={0} y={-60} s={120} c="#1A1A1A" w={900}>
          27 · 72
        </T>
        <rect x={-270} y={-200 + 400 * (1 - k * 0.8) - 30} width={540} height={60} fill="#FF8A20" opacity={0.9} />
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d={`M${-264 + i * 76} ${-200 + 400 * (1 - k * 0.8)} q-34 -60 ${Math.sin(f / 3 + i) * 18} ${-110 - Math.abs(Math.sin(f / 4 + i)) * 70} q34 70 ${40 - Math.sin(f / 3 + i) * 18} ${110 + Math.abs(Math.sin(f / 4 + i)) * 70}Z`} fill={i % 2 ? "#FFC040" : "#FF7A20"} opacity={0.95} />
        ))}
      </g>
      {Array.from({ length: 30 }).map((_, i) => {
        const t = ((f * 1.2 + i * 9) % 100) / 100;
        return <circle key={i} cx={300 + ((i * 47) % 480) + Math.sin(f / 9 + i) * 40} cy={1100 - t * 1000} r={5 + (i % 3) * 3} fill="#FFD050" opacity={(1 - t) * k} />;
      })}
    </g>
  );
};

const GiayTrang: React.FC = () => (
  <g>
    <NenCan c="#2A2E2C" />
    <Glow x={540} y={500} r={600} k={0.35} />
    <MatGo />
    <To x={520} y={1260} r={-5} w={560} h={380} />
    <g transform="translate(860 1180)">
      <ButLong s={1.6} rot={-150} uot />
    </g>
    <path d="M200 1120 Q240 1080 280 1120Z" fill="#E8C040" stroke={LINE} strokeWidth={3} />
    <T x={540} y={1720} s={54} c="#F4E0A0" w={800}>
      sáng ra: trắng trơn
    </T>
  </g>
);

const XapGiay: React.FC = () => (
  <g>
    <NenCan c="#1E1A14" />
    <Glow x={540} y={800} r={600} k={0.4} />
    {/* ngăn kéo mở */}
    <path d="M100 700 L980 700 L1040 1500 L40 1500Z" fill="#5A3A20" stroke={LINE} strokeWidth={8} />
    <path d="M140 760 L940 760 L990 1440 L90 1440Z" fill="#2A1A0C" />
    {Array.from({ length: 14 }).map((_, i) => (
      <To key={i} x={540 + ((i * 37) % 60) - 30} y={1240 - i * 22} r={((i * 13) % 14) - 7} w={600} h={380} />
    ))}
    <rect x={40} y={1500} width={1000} height={120} fill="#7A4E2E" stroke={LINE} strokeWidth={8} />
    <rect x={480} y={1540} width={120} height={30} rx={10} fill="#C8A040" />
  </g>
);

const DienThoaiSo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#0A0C14" />
      <Glow x={540} y={800} r={700} k={0.3} />
      <DienThoai>
        <rect x={290} y={330} width={500} height={90} fill="#C82A2A" />
        <T x={540} y={390} s={40} c="#FFFFFF" w={900}>
          KẾT QUẢ 18:30
        </T>
        {Array.from({ length: 20 }).map((_, i) => {
          const hot = i === (Math.floor(f / 8) % 20);
          return (
            <g key={i}>
              <rect x={310 + (i % 4) * 120} y={440 + Math.floor(i / 4) * 80} width={100} height={64} rx={10} fill={hot ? "#F2C840" : "#1E2A44"} stroke="#3A4A6A" strokeWidth={2} />
              <T x={360 + (i % 4) * 120} y={484 + Math.floor(i / 4) * 80} s={34} c={hot ? "#1A1A1A" : "#C8D8F0"}>
                {String((i * 37 + 7) % 100).padStart(2, "0")}
              </T>
            </g>
          );
        })}
        {["-500.000đ", "-1.200.000đ", "-300.000đ", "-2.000.000đ"].map((t, i) => (
          <T key={i} x={310} y={900 + i * 60} s={34} c="#F06A6A" a="start" w={600}>
            {`Nạp · ${t}`}
          </T>
        ))}
        <rect x={340} y={1180} width={400} height={90} rx={45} fill="#2AA85A" />
        <T x={540} y={1240} s={40} c="#FFFFFF" w={900}>
          NẠP TIỀN
        </T>
      </DienThoai>
    </g>
  );
};

const VideoPhongLuu: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#0A0C14" />
      <Glow x={540} y={800} r={700} k={0.3} />
      <DienThoai>
        <rect x={290} y={330} width={500} height={1000} fill="#2A1A10" />
        <Glow x={540} y={700} r={300} k={0.8} />
        <g transform="translate(540 760)">
          <QuatGiay r={180} mo={1} />
        </g>
        <rect x={300} y={880} width={480} height={170} fill="#000000" opacity={0.6} />
        <T x={540} y={950} s={46} c="#F2C840" w={900}>
          ÔNG MƯỜI PHONG LƯU
        </T>
        <T x={540} y={1015} s={40} c="#FFFFFF" w={900}>
          CHƠI LÀ ÔNG CHỨNG
        </T>
        {[0, 1, 2, 3].map((i) => {
          const t = ((f * 1.4 + i * 30) % 120) / 120;
          return <path key={i} d={`M${740 - i * 10} ${1260 - t * 400} m0 10 l-16 -16 a10 10 0 0 1 16 -12 a10 10 0 0 1 16 12z`} fill="#F04A6A" opacity={1 - t} />;
        })}
        <T x={310} y={1300} s={30} c="#C8C8C8" a="start" w={500}>
          👁 1,2 Tr lượt xem
        </T>
      </DienThoai>
    </g>
  );
};

const HopSat: React.FC = () => (
  <g>
    <NenCan c="#1A1410" />
    <Glow x={540} y={700} r={600} k={0.5} />
    <rect x={0} y={1100} width={W} height={820} fill="#C8B8A0" />
    {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1140 + i * 120} x2={W} y2={1140 + i * 120} stroke="#A89880" strokeWidth={3} />)}
    <g transform="translate(540 1200)">
      <rect x={-340} y={-60} width={680} height={340} rx={30} fill="#3A6AA8" stroke={LINE} strokeWidth={6} />
      <rect x={-320} y={40} width={640} height={30} fill="#E8C040" />
      <path d="M-340 -60 L-300 -400 L380 -400 L340 -60" fill="#4A7AB8" stroke={LINE} strokeWidth={6} />
      <T x={40} y={-220} s={50} c="#F4E0A0" w={900}>
        BÁNH QUY
      </T>
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`translate(${-290 + (i % 6) * 96} ${-20 + Math.floor(i / 6) * 120}) rotate(${(i * 7) % 12 - 6})`}>
          <rect x={0} y={0} width={86} height={100} fill={["#8AB86A", "#C8A060", "#5AA8C8", "#D88AA0"][i % 4]} stroke={LINE} strokeWidth={3} />
          <rect x={6} y={10} width={74} height={80} fill="#FFFFFF" opacity={0.2} />
          <line x1={43} y1={0} x2={43} y2={100} stroke="#C82A2A" strokeWidth={6} />
        </g>
      ))}
    </g>
    <T x={540} y={1720} s={64} c="#2A2020" w={900}>
      38.000.000đ
    </T>
  </g>
);

const ButDo: React.FC = () => (
  <g>
    <NenCan c="#2A2E2C" />
    <path d="M0 0 L300 0 L120 1100 L0 1100Z" fill="#F8E8C0" opacity={0.2} />
    <Glow x={120} y={600} r={500} k={0.4} />
    <MatGo />
    <To x={620} y={1300} r={4} w={480} h={320} />
    <g transform="translate(300 1180)">
      <ButLong s={2} rot={0} uot />
    </g>
    <path d="M190 1100 L90 1100 M120 1070 L90 1100 L120 1130" stroke="#F4E0A0" strokeWidth={8} fill="none" opacity={0.7} />
    <T x={540} y={1720} s={50} c="#F4E0A0" w={800}>
      ngòi chĩa ra cửa
    </T>
  </g>
);

const QuatBut: React.FC = () => (
  <g>
    <NenCan c="#2A1E14" />
    <Glow x={540} y={760} r={700} k={0.6} />
    <MatGo />
    <g transform="translate(540 1160)">
      <QuatGiay r={420} mo={1} />
    </g>
    <g transform="translate(300 1380)">
      <ButLong s={2.6} rot={-12} />
    </g>
  </g>
);

const TinNhan: React.FC = () => (
  <g>
    <NenCan c="#0A0C14" />
    <Glow x={540} y={800} r={700} k={0.3} />
    <DienThoai>
      <rect x={290} y={330} width={500} height={100} fill="#1E2A44" />
      <T x={330} y={392} s={34} c="#C8D8F0" a="start">
        Số lạ · 0866 xxx xxx
      </T>
      <g transform="translate(540 720)">
        <rect x={-180} y={-230} width={360} height={460} fill="#F4F1EA" stroke="#1A1A1A" strokeWidth={22} />
        <ellipse cx={0} cy={-60} rx={90} ry={110} fill="#8A8A8A" />
        <path d="M-130 170 Q0 60 130 170Z" fill="#8A8A8A" />
        <path d="M-180 -230 L-120 -230 L-180 -170Z" fill="#1A1A1A" />
      </g>
      <rect x={310} y={1000} width={460} height={190} rx={24} fill="#2A3A5A" />
      <T x={540} y={1070} s={36} c="#F4F1EA">
        Nợ: 400.000.000đ
      </T>
      <T x={540} y={1140} s={34} c="#F06A6A" w={800}>
        con: HƯNG
      </T>
    </DienThoai>
  </g>
);

const So3: React.FC = () => {
  const f = useCurrentFrame();
  const lat = interpolate(f, [0, 24], [1, -1], { extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#1A1612" />
      <Glow x={540} y={900} r={700} k={0.5} />
      <rect x={0} y={1200} width={W} height={720} fill="#B8A060" opacity={0.6} />
      <g transform={`translate(540 960) scale(${Math.abs(lat)} 1)`}>
        <rect x={-340} y={-460} width={680} height={920} fill={GIAY} stroke="#A89060" strokeWidth={4} />
        {lat < 0 && <ChuDo s={620}>3</ChuDo>}
      </g>
      {/* tay già bà Mến giữ mép */}
      <path d="M1100 1500 Q900 1420 840 1300 L900 1260 Q980 1360 1100 1380Z" fill="#C8A080" stroke={LINE} strokeWidth={6} />
      <ellipse cx={860} cy={1290} rx={60} ry={44} fill="#C8A080" stroke={LINE} strokeWidth={6} />
    </g>
  );
};

const XoeGiay: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(14, Math.floor(f / 3) + 4);
  const so = [3, 4, 5, 6, 7, 9, 12, 16, 21, 27, 33, 40, 45, 49];
  return (
    <g>
      <NenCan c="#1A1612" />
      <Glow x={540} y={900} r={700} k={0.5} />
      <rect x={0} y={0} width={W} height={H} fill="#B8A060" opacity={0.5} />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={0} y1={i * 70} x2={W} y2={i * 70 - 40} stroke="#8A7040" strokeWidth={2} opacity={0.4} />)}
      {so.slice(0, n).map((k, i) => {
        const a = -34 + (68 / 13) * (13 - i);
        return (
          <g key={k} transform={`translate(540 1500) rotate(${a})`}>
            <To x={0} y={-500} w={300} h={420} mau={i === 13 ? "#E8D8A0" : GIAY}>
              <ChuDo s={180} y={-30}>
                {k}
              </ChuDo>
            </To>
          </g>
        );
      })}
    </g>
  );
};

const So3Khoc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#0E0C0A" />
      <Glow x={540} y={900} r={600} k={0.4} />
      <To x={540} y={1000} r={-3} w={700} h={940}>
        <ChuDo s={620}>3</ChuDo>
        {[[-120, 180], [160, -60], [40, 300]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={46} ry={36} fill="#C8B070" opacity={Math.min(0.7, Math.max(0, (f - i * 20) / 30))} />
        ))}
      </To>
      {[0, 1].map((i) => {
        const t = ((f * 1.5 + i * 50) % 100) / 100;
        return <path key={i} d={`M${420 + i * 260} ${200 + t * 500} q-14 30 0 44 q14 -14 0 -44Z`} fill="#C8E0F0" opacity={1 - t} />;
      })}
    </g>
  );
};

const DuyetVay: React.FC = () => (
  <g>
    <NenCan c="#0A0C14" />
    <Glow x={540} y={800} r={700} k={0.3} />
    <DienThoai>
      <circle cx={540} cy={560} r={100} fill="#2AA85A" />
      <path d="M490 560 L530 600 L600 520" stroke="#FFFFFF" strokeWidth={20} fill="none" strokeLinecap="round" />
      <T x={540} y={760} s={42} c="#F4F1EA" w={900}>
        KHOẢN VAY ĐÃ DUYỆT
      </T>
      <T x={540} y={880} s={78} c="#F2C840" w={900}>
        20.000.000đ
      </T>
      <T x={540} y={960} s={30} c="#F06A6A">
        Lãi 1,5%/ngày · hạn 7 ngày
      </T>
      <rect x={340} y={1120} width={400} height={90} rx={45} fill="#C82A2A" />
      <T x={540} y={1180} s={40} c="#FFFFFF" w={900}>
        NẠP NGAY
      </T>
    </DienThoai>
  </g>
);

const TaiKhoan0: React.FC = () => (
  <g>
    <NenCan c="#0A0C14" />
    <Glow x={540} y={800} r={700} k={0.2} />
    <DienThoai>
      <T x={540} y={460} s={36} c="#C8D8F0">
        Số dư
      </T>
      <T x={540} y={600} s={140} c="#F4F1EA" w={900}>
        0đ
      </T>
      <rect x={310} y={720} width={460} height={4} fill="#3A4A6A" />
      <T x={540} y={820} s={40} c="#C8D8F0">
        KẾT QUẢ HÔM NAY
      </T>
      {["38", "83", "27", "72", "05"].map((t, i) => (
        <g key={i}>
          <rect x={320 + i * 90} y={870} width={76} height={64} rx={10} fill="#1E2A44" />
          <T x={358 + i * 90} y={914} s={34} c="#8A9AB8">
            {t}
          </T>
        </g>
      ))}
      <T x={540} y={1080} s={52} c="#F06A6A" w={900}>
        KHÔNG TRÚNG
      </T>
    </DienThoai>
  </g>
);

const XoaApp: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#1A1C24" />
      <path d="M0 0 L400 0 L200 1920 L0 1920Z" fill="#F8E8C0" opacity={0.12} />
      <DienThoai tay={false}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={320 + (i % 4) * 116} y={400 + Math.floor(i / 4) * 140} width={90} height={90} rx={22} fill={["#C82A2A", "#2AA85A", "#E8A030", "#3A6AC8"][i % 4]} opacity={0.85} />
        ))}
        <rect x={320} y={860} width={440} height={300} rx={30} fill="#F4F1EA" />
        <T x={540} y={940} s={40} c="#1A1A1A" w={900}>
          Xóa ứng dụng?
        </T>
        <rect x={350} y={1040} width={180} height={80} rx={20} fill="#D8D8D8" />
        <T x={440} y={1094} s={34} c="#1A1A1A">
          Hủy
        </T>
        <rect x={550} y={1040} width={180} height={80} rx={20} fill="#C82A2A" />
        <T x={640} y={1094} s={34} c="#FFFFFF" w={900}>
          Xóa
        </T>
      </DienThoai>
      {/* ngón tay bấm Xóa */}
      <g transform={`translate(${660} ${1180 - Math.min(60, f * 2)})`}>
        <path d="M-40 0 Q-50 -80 0 -90 Q50 -80 40 0 L60 400 L-60 400Z" fill="#C89A78" stroke={LINE} strokeWidth={6} />
      </g>
    </g>
  );
};

const SoKep: React.FC = () => (
  <g>
    <NenCan c="#2A2018" />
    <Glow x={540} y={700} r={600} k={0.5} />
    <MatGo />
    {/* sổ tay mở, các dòng trả nợ gạch dần */}
    <g transform="translate(540 1180) rotate(-3)">
      <rect x={-440} y={-380} width={880} height={760} rx={16} fill="#3A4A6A" stroke={LINE} strokeWidth={6} />
      <rect x={-420} y={-360} width={410} height={720} fill="#F4F0E4" />
      <rect x={10} y={-360} width={410} height={720} fill="#F4F0E4" />
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i}>
          <T x={-380} y={-280 + i * 84} s={34} c="#2A3A6A" a="start" w={500} f="serif">
            {`Th${i + 1} · trả ${[12, 10, 15, 11, 13, 12, 14, 12][i]} tr`}
          </T>
          <line x1={-390} y1={-292 + i * 84} x2={-40} y2={-292 + i * 84} stroke="#C82A2A" strokeWidth={4} />
        </g>
      ))}
      <To x={215} y={0} r={6} w={340} h={500}>
        <ChuDo s={340}>3</ChuDo>
      </To>
    </g>
  </g>
);

const CLOSEUP_SD_LIST: Record<string, [string, React.FC]> = {
  giayChay: ["tờ giấy vàng ghi số đề bốc cháy trước tranh in Ông Mười, tro vàng bay lên", GiayChay],
  giayTrang: ["tờ giấy vàng trắng trơn trên nóc tủ, cây bút lông ngòi ướt mực đỏ", GiayTrang],
  xapGiay: ["ngăn kéo mở, cả xấp giấy vàng trắng trơn", XapGiay],
  dienThoaiSo: ["điện thoại: bảng số lô đề online, lịch sử nạp tiền, nút NẠP TIỀN", DienThoaiSo],
  videoPhongLuu: ["điện thoại: video mạng chữ ÔNG MƯỜI PHONG LƯU · CHƠI LÀ ÔNG CHỨNG", VideoPhongLuu],
  hopSat: ["hộp sắt bánh quy cũ mở, cọc tiền lẻ buộc chun (38 triệu)", HopSat],
  butDo: ["cây bút lông đổ ngang trên nóc tủ, ngòi chĩa ra phía cửa sáng", ButDo],
  quatBut: ["quạt giấy xòe và cây bút lông trên mặt gỗ", QuatBut],
  tinNhan: ["điện thoại: tin nhắn số lạ, ảnh bà cụ đóng khung đen như cáo phó, NỢ 400 TRIỆU", TinNhan],
  so3: ["tay già lật tờ giấy vàng: mặt sau số 3 chữ đỏ bút lông", So3],
  xoeGiay: ["xấp giấy xòe như quạt: số đỏ đếm ngược 3 → 49", XoeGiay],
  so3Khoc: ["tờ giấy số 3, nước mắt rơi loang giấy", So3Khoc],
  duyetVay: ["điện thoại: KHOẢN VAY ĐÃ DUYỆT 20.000.000đ, nút NẠP NGAY", DuyetVay],
  taiKhoan0: ["điện thoại: số dư 0đ, KẾT QUẢ HÔM NAY, KHÔNG TRÚNG", TaiKhoan0],
  xoaApp: ["điện thoại: hộp thoại Xóa ứng dụng?, ngón tay bấm Xóa", XoaApp],
  soKep: ["sổ tay trả nợ gạch từng tháng, tờ giấy số 3 kẹp giữa", SoKep],
};
export const CLOSEUP_SD = Object.keys(CLOSEUP_SD_LIST);
export const CLOSEUP_SD_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_SD_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupSD: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_SD_LIST[item]?.[1];
  return C ? <C /> : null;
};
