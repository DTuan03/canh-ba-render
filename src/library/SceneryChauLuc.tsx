import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Chen } from "./ChauLucDo";
import { Glow } from "./Scenery12";
import { CAN_LIST } from "./SceneryChauLucCan";
import { ChauLucBai, ChauLucBaNha, ChauLucCoQuan, ChauLucHoiMon, ChauLucNgo, ChauLucNha, ChauLucVien, ChauLucXe } from "./SceneryChauLucNgoai";

/* "Ba con góp tiền hầu cho mẹ khỏi bệnh, Chầu Lục bảo mở ngăn tủ" (15/12/2026). Lạng Giang, Bắc Giang, ngày nay (dựng).
 * Đồ chính: TỦ CHÈ mười chín chiếc chén men lam, đếm theo biến thể "con<N>".
 * File này: gian giữa, tủ chè nhìn thẳng, vòng chén bay, lòng chén men lam (Chầu Lục hiện thân).
 * Cảnh ngoài nhà: SceneryChauLucNgoai.tsx · ảnh cận: SceneryChauLucCan.tsx */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const soCon = (variant: string) => {
  const m = variant.match(/(?:^|\s)con(\d+)(?:\s|$)/);
  return m ? Number(m[1]) : 19;
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* Mười chín ô chén: 3 ngăn (7 + 6 + 6). Thứ tự vỡ rải rác, chiếc CUỐI nằm giữa ngăn giữa. */
const O_CHEN: [number, number][] = [
  ...[-286, -180, -69, 0, 69, 180, 286].map((x) => [x, -488] as [number, number]),
  ...[-286, -180, -52, 52, 180, 286].map((x) => [x, -366] as [number, number]),
  ...[-286, -180, -52, 52, 180, 286].map((x) => [x, -244] as [number, number]),
];
const GIU: number[] = [9, 3, 14, 6, 11, 1, 17, 8, 4, 12, 0, 15, 10, 5, 18, 2, 7, 16, 13]; // GIU[0] còn lại sau cùng

/** Tủ chè: (x, y) = giữa chân tủ, s=1 rộng 800 cao 700. con: số chén còn lành · nut: chiếc sắp vỡ đang nứt · dem: kính ánh trăng · mo: ngăn kéo hé */
export const TuChe: React.FC<{ x: number; y: number; s?: number; con: number; nut?: boolean; dem?: boolean; mo?: boolean; vetCuoi?: boolean; trong?: boolean }> = ({ x, y, s = 1, con, nut, dem, mo, vetCuoi }) => {
  const f = useCurrentFrame();
  const gid = `tcK${Math.round(x)}${Math.round(y)}${con}${dem ? "d" : ""}`;
  const k = interpolate(f, [14, 74], [0, 1], clamp);
  const rung = nut && f > 6 && f < 80 ? Math.sin(f * 2.4) * 2.2 : 0;
  const go = "#6E3A20", goS = "#8F5230", goT = "#47220F";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dem ? "#1C3648" : "#33505A"} />
          <stop offset="100%" stopColor={dem ? "#0E202E" : "#1F3840"} />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={440} ry={26} fill="#000" opacity={0.35} />
      {/* chân quỳ */}
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * 380} -90 L${d * 396} -20 Q${d * 400} 2 ${d * 366} 2 L${d * 352} 2 Q${d * 366} -30 ${d * 330} -60 L${d * 300} -70Z`} fill={goT} stroke={LINE} strokeWidth={5} />
      ))}
      <path d="M-300 -74 Q-150 -20 0 -44 Q150 -20 300 -74Z" fill={goT} stroke={LINE} strokeWidth={5} />
      {/* thân */}
      <rect x={-392} y={-628} width={784} height={560} fill={go} stroke={LINE} strokeWidth={7} />
      <rect x={-420} y={-654} width={840} height={34} rx={8} fill={goS} stroke={LINE} strokeWidth={6} />
      {/* diềm chạm */}
      {Array.from({ length: 13 }).map((_, i) => (
        <path key={i} d={`M${-372 + i * 58} -618 q14 26 28 0 q14 26 28 0`} stroke="#B97A4A" strokeWidth={4} fill="none" />
      ))}
      {/* lòng tủ, kính */}
      <rect x={-346} y={-586} width={692} height={376} fill={`url(#${gid})`} stroke={LINE} strokeWidth={5} />
      {[-484, -362, -240].map((yy) => (
        <g key={yy}>
          <rect x={-344} y={yy} width={688} height={13} fill={goS} stroke={LINE} strokeWidth={3} />
          <rect x={-344} y={yy + 13} width={688} height={12} fill="#000" opacity={0.3} />
        </g>
      ))}
      {O_CHEN.map(([cx, cy], i) => {
        const hang = GIU.indexOf(i);
        const conLanh = hang < con;
        const sapVo = nut && hang === con;
        if (!conLanh && !sapVo)
          return <ellipse key={i} cx={cx} cy={cy + 4} rx={24} ry={5} fill={dem ? "#3F6072" : "#8AA4A8"} opacity={0.55} />;
        const cuoi = hang === 0 && (con === 1 || vetCuoi);
        return (
          <g key={i}>
            {(cuoi || sapVo) && <circle cx={cx} cy={cy - 34} r={sapVo ? 76 : 62} fill="#D8ECFF" opacity={0.22 + Math.sin(f / 8) * 0.07} />}
            <Chen x={cx + (sapVo ? rung : 0)} y={cy + 1} s={Math.abs(cx) < 70 && cy === -488 ? 0.64 : 0.8} nut={sapVo ? k : vetCuoi && hang === 0 ? 1 : 0} />
          </g>
        );
      })}
      {/* khung cánh kính, bóng kính */}
      {[-116, 116].map((xx) => <rect key={xx} x={xx - 8} y={-588} width={16} height={380} fill={go} stroke={LINE} strokeWidth={4} />)}
      <g fill="#DDF0FA" opacity={dem ? 0.12 : 0.16}>
        <path d="M-330 -580 L-250 -580 L-330 -400Z" />
        <path d="M-60 -580 L10 -580 L-90 -330 L-104 -330 L-104 -470Z" />
        <path d="M250 -580 L330 -580 L230 -330 L170 -330Z" />
      </g>
      {/* hàng ngăn kéo: ngăn giữa có khóa */}
      {[-1, 0, 1].map((d) => (
        <g key={d} transform={d === 0 && mo ? "translate(0 16)" : undefined}>
          {d === 0 && mo && <rect x={-112} y={-206} width={224} height={30} fill="#1A0C06" />}
          <rect x={d * 236 - 112} y={-196} width={224} height={104} fill={goS} stroke={LINE} strokeWidth={5} />
          <rect x={d * 236 - 94} y={-180} width={188} height={72} fill="none" stroke="#B97A4A" strokeWidth={4} rx={10} />
          {d === 0 ? (
            <g>
              <circle cx={0} cy={-146} r={19} fill="#D9B255" stroke={LINE} strokeWidth={4} />
              <path d="M0 -154 a5 5 0 0 1 3 9 L5 -134 L-5 -134 L-3 -145 a5 5 0 0 1 3 -9Z" fill="#2A1608" />
            </g>
          ) : (
            <path d={`M${d * 236 - 20} -148 q20 26 40 0`} stroke="#D9B255" strokeWidth={7} fill="none" strokeLinecap="round" />
          )}
        </g>
      ))}
    </g>
  );
};

/* ---------- đồ lễ ---------- */
const Nen: React.FC<{ x: number; y: number; s?: number; i?: number }> = ({ x, y, s = 1, i = 0 }) => {
  const f = useCurrentFrame() + i * 11;
  const l = Math.sin(f / 4) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-22 0 L22 0 L12 -12 L-12 -12Z" fill="#C99A3A" stroke={LINE} strokeWidth={3} />
      <rect x={-10} y={-84} width={20} height={72} fill="#C63A34" stroke={LINE} strokeWidth={3} />
      <path d={`M0 -84 Q-14 -104 ${l} -128 Q14 -104 0 -84Z`} fill="#FFD56A" stroke="#E8862A" strokeWidth={3} />
      <circle cx={0} cy={-104} r={44} fill="#FFC25A" opacity={0.2} />
    </g>
  );
};
/** mâm lễ xanh: oản xanh, xoài, dứa, lá */
const MamXanh: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-34 0 L34 0 L22 -30 L-22 -30Z" fill="#A23A22" stroke={LINE} strokeWidth={4} />
    <ellipse cx={0} cy={-34} rx={92} ry={16} fill="#C9502E" stroke={LINE} strokeWidth={4} />
    {[[-56, -52], [-20, -54], [18, -54], [54, -52], [-38, -88], [0, -92], [38, -88], [-16, -126], [18, -126]].map(([a, b], i) => (
      <circle key={i} cx={a} cy={b} r={24} fill={["#4FA46A", "#8CC25A", "#2F8A6A"][i % 3]} stroke={LINE} strokeWidth={3.5} />
    ))}
    <path d="M0 -140 Q-30 -180 -8 -206 Q8 -186 0 -140 M0 -140 Q30 -184 44 -176 Q34 -150 0 -140" fill="#2F7A58" stroke={LINE} strokeWidth={3} />
  </g>
);
const HopOan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${-44 + i * 13} ${-i * 46} L${44 - i * 13} ${-i * 46} L${36 - i * 13} ${-46 - i * 46} L${-36 + i * 13} ${-46 - i * 46}Z`} fill={i % 2 ? "#D8F0DC" : "#3F9A6E"} stroke={LINE} strokeWidth={3.5} />
    ))}
    <circle cx={0} cy={-150} r={14} fill="#F2C85A" stroke={LINE} strokeWidth={3} />
  </g>
);

/* ---------- GIAN GIỮA ---------- */
export const ChauLucGian: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const con = soCon(variant);
  const dien = has("dien");
  const nen = has("nen") || dien;
  const dem = has("dem") || nen;
  const tuong = dem ? (nen ? "#3E5A55" : "#27434A") : "#86B0A6";
  const tuongD = dem ? (nen ? "#2C4440" : "#1B3238") : "#6A978E";
  const san = dem ? (nen ? "#6A4034" : "#3A3436") : "#B4705A";
  const gid = `clg${variant.replace(/\W/g, "")}`;
  const tu = has("phai") || dien ? { x: 872, y: 1330, s: 0.5 } : { x: 540, y: 1340, s: 1 };
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tuongD} />
          <stop offset="100%" stopColor={tuong} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${gid})`} />
      {/* mái: rui mè, xà, kèo */}
      <path d="M0 0 H1080 V250 H0Z" fill={dem ? "#23150F" : "#7A4A30"} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${540 + (i - 6.5) * 60} 0 L${540 + (i - 6.5) * 92} 250`} stroke={dem ? "#3A241A" : "#9A6444"} strokeWidth={16} />)}
      {[60, 130, 200].map((y) => <rect key={y} y={y} width={W} height={9} fill={dem ? "#170D09" : "#5E3622"} opacity={0.6} />)}
      <rect y={240} width={W} height={46} fill={dem ? "#3A2216" : "#6E3F26"} stroke={LINE} strokeWidth={5} />
      {[70, 1010].map((x) => (
        <g key={x}>
          <rect x={x - 34} y={284} width={68} height={1060} fill={dem ? "#3F2619" : "#7C492D"} stroke={LINE} strokeWidth={5} />
          <rect x={x - 22} y={284} width={10} height={1060} fill="#FFF" opacity={0.08} />
          <path d={`M${x - 60} 1344 L${x + 60} 1344 L${x + 44} 1300 L${x - 44} 1300Z`} fill={dem ? "#5A5A5C" : "#A8A49A"} stroke={LINE} strokeWidth={4} />
        </g>
      ))}
      {/* chân tường sơn sẫm */}
      <rect x={104} y={1120} width={872} height={222} fill={dem ? "#1F3A3A" : "#4F7F78"} opacity={0.75} />
      {/* sàn gạch hoa */}
      <rect y={1342} width={W} height={H - 1342} fill={san} />
      {[0, 1, 2, 3, 4].map((r) => {
        const y0 = 1342 + [0, 70, 165, 290, 440][r], y1 = 1342 + [70, 165, 290, 440, 620][r];
        return Array.from({ length: 9 }).map((_, c) => {
          const g0 = 120 + (y0 - 1342) * 0.16, g1 = 120 + (y1 - 1342) * 0.16;
          const a = 540 + (c - 4.5) * g0, b = 540 + (c - 3.5) * g0, d = 540 + (c - 3.5) * g1, e = 540 + (c - 4.5) * g1;
          const cx = (a + b + d + e) / 4, cy = (y0 + y1) / 2, h = (y1 - y0) / 2;
          return (
            <g key={`${r}-${c}`}>
              <path d={`M${a} ${y0} L${b} ${y0} L${d} ${y1} L${e} ${y1}Z`} fill={(r + c) % 2 ? "#FFF3DC" : "#000"} opacity={(r + c) % 2 ? (dem ? 0.07 : 0.22) : 0.06} />
              <path d={`M${cx} ${cy - h * 0.6} L${cx + g0 * 0.32} ${cy} L${cx} ${cy + h * 0.6} L${cx - g0 * 0.32} ${cy}Z`} fill={(r + c) % 2 ? "#2F6E78" : "#F2E2C4"} opacity={dem ? 0.2 : 0.4} />
            </g>
          );
        });
      })}
      <line x1={0} y1={1342} x2={W} y2={1342} stroke={LINE} strokeWidth={5} />
      {!dien && (
        <g>
          {/* cửa buồng trái, rèm hoa */}
          <rect x={116} y={700} width={10} height={640} fill={LINE} opacity={0.5} />
        </g>
      )}
      {dien ? (
        <g>
          {/* rèm, ban công đồng ba bậc */}
          <rect x={150} y={330} width={560} height={1010} fill="#7E1E22" stroke={LINE} strokeWidth={5} />
          {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={166 + i * 68} y={334} width={26} height={1000} fill="#A22B2C" opacity={0.6} />)}
          <path d="M140 320 H720 V400 Q680 452 640 400 Q600 452 560 400 Q520 452 480 400 Q430 462 380 400 Q340 452 300 400 Q260 452 220 400 Q180 452 140 400Z" fill="#D9A43A" stroke={LINE} strokeWidth={5} />
          <rect x={262} y={480} width={336} height={84} rx={8} fill="#8E1E1E" stroke="#E8BE5A" strokeWidth={7} />
          <text x={430} y={537} fontSize={44} fontWeight={800} textAnchor="middle" fill="#FFE39A" fontFamily="Be Vietnam Pro, Arial">CÔNG ĐỒNG</text>
          {/* khám thờ, ba bóng tượng phủ khăn */}
          <path d="M240 830 V660 Q430 560 620 660 V830Z" fill="#3A1210" stroke="#E8BE5A" strokeWidth={7} />
          {[[330, "#C8382E"], [430, "#F0E6D2"], [530, "#2E8A62"]].map(([x, c], i) => (
            <g key={i}>
              <path d={`M${Number(x) - 36} 830 Q${Number(x) - 34} 720 ${x} 712 Q${Number(x) + 34} 720 ${Number(x) + 36} 830Z`} fill={String(c)} stroke={LINE} strokeWidth={4} />
              <circle cx={Number(x)} cy={694} r={22} fill="#E8C49A" stroke={LINE} strokeWidth={4} />
              <path d={`M${Number(x) - 26} 688 Q${x} 644 ${Number(x) + 26} 688Z`} fill="#F2C85A" stroke={LINE} strokeWidth={4} />
            </g>
          ))}
          <rect x={200} y={830} width={460} height={150} fill="#A8452A" stroke={LINE} strokeWidth={5} />
          <rect x={170} y={980} width={520} height={170} fill="#8C351F" stroke={LINE} strokeWidth={5} />
          <rect x={140} y={1150} width={580} height={192} fill="#6E2818" stroke={LINE} strokeWidth={5} />
          {[900, 1055, 1235].map((y, i) => <path key={y} d={`M${230 - i * 32} ${y} q50 34 100 0 t100 0 t100 0 t${100 + i * 20} 0`} stroke="#E8BE5A" strokeWidth={6} fill="none" opacity={0.75} />)}
          <path d="M392 828 h76 l-12 -42 h-52Z" fill="#D9B255" stroke={LINE} strokeWidth={4} />
          {[-14, 0, 14].map((d) => <line key={d} x1={430 + d * 0.5} y1={786} x2={430 + d} y2={730} stroke="#C8382E" strokeWidth={4} />)}
          {[250, 350, 510, 610].map((x, i) => <Nen key={x} x={x} y={980} i={i} />)}
          <MamXanh x={300} y={1150} s={0.72} />
          <MamXanh x={560} y={1150} s={0.72} />
          <HopOan x={430} y={1150} s={0.82} />
          {[190, 670].map((x, i) => <Nen key={x} x={x} y={1150} i={i + 5} s={1.1} />)}
        </g>
      ) : (
        !has("donGian") && (
          <g>
            {/* trên tường: ảnh cụ, đồng hồ, lịch bloc, bằng khen */}
            <rect x={452} y={360} width={176} height={216} fill="#C49A4A" stroke={LINE} strokeWidth={5} />
            <rect x={470} y={378} width={140} height={180} fill="#D8D2C4" />
            <path d="M486 558 Q490 478 540 474 Q590 478 594 558Z" fill="#4A4A52" />
            <circle cx={540} cy={440} r={34} fill="#B8AE9E" />
            <path d="M504 436 Q508 396 540 398 Q572 396 576 436 Q560 414 540 416 Q520 414 504 436Z" fill="#3A3A40" />
            <circle cx={258} cy={446} r={68} fill="#F4ECD8" stroke={LINE} strokeWidth={6} />
            <circle cx={258} cy={446} r={56} fill="none" stroke="#B8803A" strokeWidth={5} />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <line key={i} x1={258} y1={398} x2={258} y2={406} stroke={LINE} strokeWidth={4} transform={`rotate(${i * 30} 258 446)`} />)}
            <line x1={258} y1={446} x2={258} y2={414} stroke={LINE} strokeWidth={7} strokeLinecap="round" transform={`rotate(${has("baGio") ? 86 : dem ? 10 : 280} 258 446)`} />
            <line x1={258} y1={446} x2={258} y2={402} stroke={LINE} strokeWidth={4} strokeLinecap="round" transform={`rotate(${has("baGio") ? 324 : 60 + f * 0.1} 258 446)`} />
            <rect x={776} y={372} width={104} height={146} fill="#F4F0E4" stroke={LINE} strokeWidth={5} />
            <rect x={776} y={372} width={104} height={38} fill="#C8382E" />
            <text x={828} y={488} fontSize={62} fontWeight={900} textAnchor="middle" fill="#C8382E" fontFamily="Be Vietnam Pro, Arial">{con === 0 ? 18 : 19 - Math.min(con, 18)}</text>
          </g>
        )
      )}
      <TuChe {...tu} con={con} nut={has("nut")} dem={dem && !nen} mo={has("ngan")} vetCuoi={has("vetCuoi")} />
      {!dien && !has("donGian") && (
        <g>
          {/* trên nóc tủ: lọ hoa, ấm tích */}
          <path d="M214 690 Q196 640 222 612 L262 612 Q288 640 270 690Z" fill="#E6EDF2" stroke={LINE} strokeWidth={5} />
          <path d="M214 650 q28 18 56 0" stroke="#1F4FA0" strokeWidth={6} fill="none" />
          {[[-34, -70, "#E86A8A"], [0, -96, "#F2B84A"], [34, -66, "#E86A8A"]].map(([a, b, c], i) => (
            <g key={i}>
              <line x1={242} y1={612} x2={242 + Number(a)} y2={612 + Number(b)} stroke="#3F7A4A" strokeWidth={6} />
              <circle cx={242 + Number(a)} cy={612 + Number(b)} r={20} fill={String(c)} stroke={LINE} strokeWidth={4} />
            </g>
          ))}
          <g transform="translate(838 690)">
            <path d="M-52 0 Q-62 -70 0 -76 Q62 -70 52 0Z" fill="#E6EDF2" stroke={LINE} strokeWidth={5} />
            <path d="M52 -48 Q92 -60 84 -26" stroke={LINE} strokeWidth={8} fill="none" />
            <path d="M-52 -36 L-86 -62" stroke={LINE} strokeWidth={12} strokeLinecap="round" />
            <path d="M-36 -30 q12 -16 24 0 t24 0 t24 0" stroke="#1F4FA0" strokeWidth={6} fill="none" />
            <path d="M-40 -76 Q0 -130 40 -76" stroke="#9A6A3A" strokeWidth={7} fill="none" />
          </g>
        </g>
      )}
      {/* ánh sáng */}
      {!dem && (
        <g>
          <path d="M0 520 L0 900 L760 1920 L1080 1920 L1080 1700Z" fill="#FFF0C0" opacity={0.16} />
          <path d="M0 620 L0 720 L880 1920 L1000 1920Z" fill="#FFF6DC" opacity={0.14} />
        </g>
      )}
      {dem && !nen && (
        <g>
          <path d="M1080 420 L1080 860 L300 1920 L0 1920 L0 1700Z" fill="#9CC4F0" opacity={0.13} />
          <path d="M1080 560 L1080 660 L240 1920 L130 1920Z" fill="#C6E0FF" opacity={0.1} />
        </g>
      )}
      {has("den") && (
        <g>
          <line x1={540} y1={280} x2={540} y2={332} stroke={LINE} strokeWidth={5} />
          <path d="M486 356 Q540 300 594 356Z" fill="#3F7A72" stroke={LINE} strokeWidth={5} />
          <circle cx={540} cy={366} r={22} fill="#FFF0B0" stroke={LINE} strokeWidth={4} />
          <path d="M500 366 L120 1920 H960 L580 366Z" fill="#FFD98A" opacity={0.17} />
          <Glow x={540} y={380} r={620} k={1.1} />
        </g>
      )}
      {has("denPin") && (
        <g style={{ mixBlendMode: "screen" }}>
          <path d={`M300 1500 L330 ${800 + Math.sin(f / 16) * 6} L790 ${760 + Math.sin(f / 16) * 6} L330 1530Z`} fill="#FFF2C4" opacity={0.3} />
          <ellipse cx={560} cy={960 + Math.sin(f / 16) * 6} rx={300} ry={260} fill="#FFF2C4" opacity={0.28} />
        </g>
      )}
      {nen && !dien && (
        <g>
          {/* lễ xanh, nến hai bên (nhìn từ phía ban hầu sang tủ) */}
          <rect x={-20} y={1330} width={210} height={180} fill="#8C351F" stroke={LINE} strokeWidth={5} />
          <MamXanh x={84} y={1334} s={0.86} />
          <Nen x={166} y={1334} i={2} s={1.1} />
          <rect x={890} y={1330} width={210} height={180} fill="#8C351F" stroke={LINE} strokeWidth={5} />
          <MamXanh x={1000} y={1334} s={0.86} />
          <Nen x={914} y={1334} i={4} s={1.1} />
        </g>
      )}
      {nen && (
        <g>
          <Glow x={dien ? 430 : 120} y={dien ? 900 : 1240} r={720} k={1} />
          <Glow x={dien ? 700 : 960} y={1240} r={620} k={0.8} />
          {/* chiếu hoa */}
          <path d="M210 1500 L870 1500 L1010 1900 L70 1900Z" fill="#C99A52" opacity={0.85} stroke={LINE} strokeWidth={4} />
          <path d="M246 1524 L834 1524 L950 1876 L130 1876Z" fill="none" stroke="#A23A2A" strokeWidth={10} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${330 + i * 140} 1700 q20 -34 40 0 q-20 34 -40 0Z`} fill="#A23A2A" opacity={0.6} />)}
          {/* khói hương */}
          {[0, 1, 2].map((i) => {
            const k = ((f + i * 50) % 150) / 150;
            return <path key={i} d={`M${430 + i * 60} ${800 - k * 420} q${26 + i * 8} -60 0 -120 t0 -120`} stroke="#E8E0D0" strokeWidth={9} fill="none" opacity={0.14 * (1 - k)} />;
          })}
        </g>
      )}
    </g>
  );
};

/* ---------- TỦ CHÈ NHÌN THẲNG, GẦN ---------- */
export const ChauLucTu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const con = soCon(variant);
  const dem = has("dem");
  return (
    <g>
      <rect width={W} height={H} fill={dem ? "#2C5260" : "#86B0A6"} />
      {dem && <path d="M1080 100 L1080 700 L200 1920 L0 1920 L0 1500Z" fill="#9CC4F0" opacity={0.14} />}
      {/* bóng song cửa hắt lên tường */}
      {dem && [0, 1, 2, 3].map((i) => <path key={i} d={`M${560 + i * 120} 160 L${610 + i * 120} 160 L${470 + i * 120} 620 L${420 + i * 120} 620Z`} fill="#BFE0FF" opacity={0.12} />)}
      {!dem && <path d="M0 200 L0 700 L900 1920 L1080 1920 L1080 1500Z" fill="#FFF3CC" opacity={0.2} />}
      <rect y={1560} width={W} height={360} fill={dem ? "#3A2E2E" : "#B4705A"} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={540 + (i - 3.5) * 150} y1={1560} x2={540 + (i - 3.5) * 250} y2={H} stroke="#000" opacity={0.2} strokeWidth={4} />)}
      <line x1={0} y1={1560} x2={W} y2={1560} stroke={LINE} strokeWidth={5} />
      <TuChe x={540} y={1600} s={1.3} con={con} nut={has("nut")} dem={dem} vetCuoi={has("vetCuoi")} />
      {has("nut") && <rect width={W} height={H} fill="#DCEBFF" opacity={interpolate(f, [12, 16, 30], [0, 0.22, 0], clamp)} />}
      {dem && Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={(i * 173 + f * 0.4) % W} cy={300 + ((i * 97) % 1100) + Math.sin(f / 30 + i) * 20} r={3} fill="#CFE4FF" opacity={0.35} />)}
      {dem && <rect width={W} height={H} fill="#0A1420" opacity={0.12} />}
    </g>
  );
};

/* ---------- VÒNG CHÉN: mười tám chiếc liền lại, vây quanh mẹ, khuyết một chỗ ---------- */
export const ChauLucVong: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  const vong = interpolate(f, [110, 150], [0, 1], clamp);
  return (
    <g>
      <defs>
        <radialGradient id="clvNen" cx="50%" cy="56%" r="62%">
          <stop offset="0%" stopColor="#F2F7FF" />
          <stop offset="22%" stopColor="#9CC2EC" />
          <stop offset="52%" stopColor="#2A5590" />
          <stop offset="100%" stopColor="#0C1C3C" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#clvNen)" />
      {Array.from({ length: 20 }).map((_, i) => (
        <path key={i} d="M540 1070 L500 -300 L580 -300Z" fill="#DCEBFF" opacity={0.05 + (i % 3) * 0.02} transform={`rotate(${i * 18 + f * 0.12} 540 1070)`} />
      ))}
      <ellipse cx={540} cy={1600} rx={460} ry={90} fill="#0C1C3C" opacity={0.4} />
      <ellipse cx={540} cy={1060} rx={430} ry={560} fill="none" stroke="#FFF" strokeWidth={4 + vong * 6} opacity={0.25 + vong * 0.4} strokeDasharray="1 0" />
      {Array.from({ length: 18 }).map((_, i) => {
        const a = ((i + 1) / 19) * Math.PI * 2 - Math.PI / 2;
        const tx = 540 + Math.cos(a) * 430, ty = 1060 + Math.sin(a) * 560 + 40;
        const d = i * 2.2;
        const k = interpolate(f, [6 + d, 46 + d], [0, 1], clamp);
        const e = 1 - Math.pow(1 - k, 3);
        const x = 540 + (tx - 540) * e + Math.sin(k * Math.PI) * (i % 2 ? 130 : -130);
        const y = 1960 + (ty - 1960) * e;
        const t = interpolate(f, [40 + d, 66 + d], [34, 0], clamp);
        return (
          <g key={i}>
            <circle cx={x} cy={y - 40} r={62} fill="#FFF" opacity={t <= 0.5 ? 0.34 + Math.sin(f / 9 + i) * 0.1 : 0.1} />
            <Chen x={x} y={y + Math.sin(f / 18 + i) * 5} s={0.98} tach={t} vang={1} nut={t <= 0.5 ? 1 : 0} r={(1 - e) * (i % 2 ? 50 : -50)} />
          </g>
        );
      })}
      {/* chỗ khuyết trên đỉnh */}
      <ellipse cx={540} cy={470} rx={46} ry={54} fill="none" stroke="#FFD873" strokeWidth={5} strokeDasharray="14 12" opacity={vong * (0.6 + Math.sin(f / 7) * 0.3)} />
    </g>
  );
};

/* ---------- LÒNG CHÉN MEN LAM: Chầu Lục hiện thân ---------- */
const Nui: React.FC<{ d: string; c: string; o: number; soc?: boolean }> = ({ d, c, o, soc }) => (
  <g>
    <path d={d} fill={c} opacity={o} />
    <path d={d} fill="none" stroke="#1B4590" strokeWidth={soc ? 8 : 5} strokeLinejoin="round" opacity={0.9} />
  </g>
);
/** cây vẽ nét cọ men lam */
const CayMen: React.FC<{ x: number; y: number; s?: number; i?: number }> = ({ x, y, s = 1, i = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 34 + i) * 1.2})`} stroke="#1B4590" strokeLinecap="round" fill="none">
      <path d="M0 0 Q-8 -80 6 -190" strokeWidth={13} />
      <path d="M0 -70 Q30 -100 54 -104 M2 -110 Q-30 -136 -50 -134" strokeWidth={7} />
      {[[6, -206, 46], [58, -118, 34], [-54, -148, 36], [34, -168, 34], [-26, -186, 34]].map(([a, b, r], k) => (
        <g key={k}>
          <ellipse cx={a} cy={b} rx={r} ry={r * 0.62} fill="#4A7CC8" stroke="none" opacity={0.75} />
          {[0, 1, 2, 3].map((q) => <path key={q} d={`M${a - r * 0.8 + q * r * 0.5} ${b + r * 0.3} q${r * 0.16} ${-r * 0.8} ${r * 0.34} 0`} strokeWidth={4.5} />)}
        </g>
      ))}
    </g>
  );
};

export const ChauLucMen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const can = has("can");
  const k = has("hien") ? interpolate(f, [4, 46], [0, 1], clamp) : 1;
  return (
    <g>
      <defs>
        <radialGradient id="clmMen" cx="50%" cy="44%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#EAF2FA" />
          <stop offset="100%" stopColor="#A9C3E2" />
        </radialGradient>
        <linearGradient id="clmThac" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#BBD4F0" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#clmMen)" />
      <g transform={can ? "translate(-540 -420) scale(2)" : undefined} opacity={0.15 + 0.85 * k}>
        {/* miệng chén: băng hồi văn men lam uốn cong trên đầu */}
        <path d="M-60 250 Q540 -150 1140 250 L1140 -60 L-60 -60Z" fill="#17386F" />
        <path d="M-60 250 Q540 -150 1140 250" stroke="#0E2650" strokeWidth={16} fill="none" />
        <path d="M-60 290 Q540 -110 1140 290" stroke="#1F4FA0" strokeWidth={8} fill="none" />
        <path d="M-60 372 Q540 -28 1140 372" stroke="#1F4FA0" strokeWidth={8} fill="none" />
        {Array.from({ length: 13 }).map((_, i) => {
          const t = (i + 0.5) / 13, x = -60 + 1200 * t, y = 331 - 400 * 2 * t * (1 - t);
          return <path key={i} d="M-30 14 V-16 H24 V8 H-10 V-4 H8" transform={`translate(${x} ${y}) rotate(${(t - 0.5) * 60})`} stroke="#1F4FA0" strokeWidth={7} fill="none" />;
        })}
        {/* mây cuộn */}
        {[[180, 520, 1], [880, 480, 0.9], [820, 640, 0.7], [250, 690, 0.65]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x + Math.sin(f / 60 + i) * 14} ${y}) scale(${s})`} stroke="#4A7CC8" strokeWidth={8} fill="none" strokeLinecap="round">
            <path d="M-120 20 Q-110 -30 -60 -20 Q-40 -70 10 -50 Q50 -80 80 -30 Q120 -30 124 20 Z" fill="#DCE9F7" />
            <path d="M-60 10 q20 -34 44 -8 q-10 22 -24 6 M20 6 q22 -38 50 -8 q-10 26 -28 8" strokeWidth={6} />
          </g>
        ))}
        {/* núi ba lớp */}
        <Nui d="M-40 1120 L120 760 L210 880 L330 640 L450 900 L540 780 L640 900 L760 620 L890 870 L980 740 L1120 1120Z" c="#BDD3EE" o={1} />
        <Nui d="M-40 1300 L90 960 L200 1080 L320 880 L430 1120 L430 1340 L-40 1340Z" c="#7FA8DC" o={0.95} />
        <Nui d="M1120 1300 L1000 930 L880 1070 L770 860 L650 1120 L650 1340 L1120 1340Z" c="#7FA8DC" o={0.95} />
        {[[90, 960], [320, 880], [770, 860], [1000, 930], [330, 640], [760, 620]].map(([x, y], i) => (
          <g key={i} stroke="#1B4590" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round">
            <path d={`M${x - 6} ${y + 46} l-34 86 M${x + 10} ${y + 40} l16 100 M${x + 26} ${y + 62} l34 80`} />
          </g>
        ))}
        {/* thác giữa */}
        <path d="M452 850 Q540 812 628 850 L662 1430 L418 1430Z" fill="url(#clmThac)" stroke="#1B4590" strokeWidth={7} />
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M${466 + i * 18} 868 L${440 + i * 25} 1426`} stroke={i % 2 ? "#4A7CC8" : "#8FB4E4"} strokeWidth={6} strokeDasharray="90 46" strokeDashoffset={-f * (5 + (i % 3)) - i * 30} opacity={0.75} />
        ))}
        {/* cây rừng nét cọ */}
        {[[60, 1390, 1.15], [190, 1360, 0.9], [330, 1400, 0.8], [750, 1400, 0.8], [890, 1360, 0.95], [1030, 1390, 1.2]].map(([x, y, s], i) => <CayMen key={i} x={x} y={y} s={s} i={i} />)}
        {/* sóng chân thác */}
        <path d="M-40 1400 Q540 1340 1120 1400 V1960 H-40Z" fill="#D3E3F5" stroke="#1B4590" strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((r) => (
          <path key={r} d={`M${-120 + ((f * 0.8 + r * 40) % 120)} ${1460 + r * 96} ${Array.from({ length: 11 }).map(() => "q30 -40 60 0 t60 0").join(" ")}`} stroke="#5E8ED2" strokeWidth={6} fill="none" opacity={0.6 - r * 0.06} />
        ))}
        {/* mạch nứt vàng trong men */}
        {["M120 420 L200 560 L150 700 L260 860 L210 1010", "M960 400 L900 540 L970 690 L860 830", "M60 1500 L190 1580 L150 1720 L320 1800", "M1010 1480 L900 1600 L960 1740"].map((d, i) => (
          <g key={i} fill="none" strokeLinejoin="round">
            <path d={d} stroke="#FFE9A8" strokeWidth={20} opacity={0.4 + Math.sin(f / 10 + i) * 0.12} />
            <path d={d} stroke="#D89A22" strokeWidth={6} />
          </g>
        ))}
      </g>
      {/* hào quang sau lưng Chầu: vòng men trắng viền lam */}
      <g opacity={k}>
        <circle cx={540} cy={can ? 800 : 640} r={can ? 620 : 330} fill="#FFFFFF" opacity={0.8} />
        <circle cx={540} cy={can ? 800 : 640} r={can ? 620 : 330} fill="none" stroke="#1F4FA0" strokeWidth={12} />
        <circle cx={540} cy={can ? 800 : 640} r={can ? 590 : 304} fill="none" stroke="#D89A22" strokeWidth={6} />
        {Array.from({ length: 24 }).map((_, i) => (
          <path key={i} d={`M540 ${can ? 170 : 296} q16 -26 0 -54 q-16 28 0 54Z`} fill="#1F4FA0" transform={`rotate(${i * 15 + f * 0.08} 540 ${can ? 800 : 640})`} />
        ))}
      </g>
      {has("tia") && (
        <g style={{ mixBlendMode: "multiply" }}>
          {[230, 540, 850].map((x, i) => {
            const t = interpolate(f, [8 + i * 7, 26 + i * 7], [0, 1], clamp);
            return <path key={i} d={`M${540 - 12} 780 L${540 + 12} 780 L${540 + (x + 70 - 540) * t} ${780 + 760 * t} L${540 + (x - 70 - 540) * t} ${780 + 760 * t}Z`} fill="#3F86E8" opacity={0.5 + Math.sin(f / 5 + i) * 0.12} />;
          })}
        </g>
      )}
      {has("hien") && <rect width={W} height={H} fill="#FFF" opacity={interpolate(f, [0, 22], [0.9, 0], clamp)} />}
    </g>
  );
};

/* ---------- đăng ký ---------- */
type Def = { label: string; variants?: Record<string, string>; outdoor?: boolean; render: (v?: string) => React.ReactNode };
const CON: Record<string, string> = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [`con${19 - i}`, i ? `trong tủ còn ${19 - i} chén lành (chén vỡ để lại vệt bụi tròn)` : "tủ còn đủ 19 chén"]));
export const CHAU_LUC_BACKGROUNDS: Record<string, Def> = {
  chauLucGian: {
    label: "(Chầu Lục) Gian giữa nhà ngói Bắc Giang tường vôi xanh, TỦ CHÈ gỗ chạm bày chén men lam, ảnh cụ, đồng hồ, lịch bloc, sàn gạch hoa (đứng y≈1800 size 600–660: chén vẫn thấy trên đầu người; bàn nước đè trước người: front banTien, banHop, banCom, người đứng sau bàn y≈1720)",
    variants: { ...CON, nut: "một chiếc đang nứt", vetCuoi: "chiếc cuối còn vết nứt", dem: "đêm trăng", den: "đèn chụp trên trần", denPin: "luồng đèn pin rọi tủ", dien: "dựng điện hầu: ban công đồng bên trái, tủ chè nhỏ bên phải, chiếu hoa", nen: "nến, lễ xanh hai bên, tủ chè chính giữa (nhìn từ ban hầu sang)", ngan: "ngăn kéo giữa trượt ra", baGio: "đồng hồ ba giờ kém", donGian: "bỏ đồ treo tường, đồ nóc tủ (khi có chữ lớn)" },
    render: (v) => <ChauLucGian variant={v} />,
  },
  chauLucTu: {
    label: "(Chầu Lục) Tủ chè nhìn thẳng, gần: ba ngăn chén men lam sau kính, ngăn kéo có khóa (người quay lưng trước tủ y≈1860)",
    variants: { ...CON, nut: "một chiếc đang nứt, lóe sáng", vetCuoi: "chiếc cuối còn vết nứt", dem: "đêm, trăng qua song cửa" },
    render: (v) => <ChauLucTu variant={v} />,
  },
  chauLucVong: { label: "(Chầu Lục) Mười tám chiếc chén vỡ bay lên, nửa tìm nửa, liền lại thành vòng sáng, khuyết một chỗ trên đỉnh (người ngồi giữa vòng: sit x=0.5 y≈1480 size 620)", render: (v) => <ChauLucVong variant={v} /> },
  chauLucMen: {
    label: "(Chầu Lục) Lòng chén sứ trắng vẽ men lam: núi, rừng, thác, hồi văn, mạch nứt vàng; chỗ CHẦU LỤC HIỆN THÂN (Chầu y≈1560 size 1200; người quỳ dưới chân y≈1860 size 300–360)",
    variants: { hien: "men sáng dần lên", tia: "ba tia sáng lam tỏa xuống ba người", can: "cận mặt" },
    render: (v) => <ChauLucMen variant={v} />,
  },
  chauLucBai: { label: "(Chầu Lục) Bãi gỗ nắng: đống gỗ tròn, xe tải, máy xẻ, lán tôn (đứng y≈1780)", outdoor: true, render: () => <ChauLucBai /> },
  chauLucCoQuan: { label: "(Chầu Lục) Cổng cơ quan tường vàng, băng rôn thi đua, cây bàng, bảng tin, xe ôm (đứng y≈1780)", outdoor: true, render: () => <ChauLucCoQuan /> },
  chauLucNgo: { label: "(Chầu Lục) Dãy nhà trọ ven đường tàu: barie, đường ray, cột đèn tín hiệu (đứng y≈1780)", outdoor: true, variants: { chieu: "chiều muộn, đường ray chạy tít về mặt trời, bóng đổ dài (đi y≈1640)" }, render: (v) => <ChauLucNgo variant={v} /> },
  chauLucNha: { label: "(Chầu Lục) Nhà ngói ba gian ven đường tàu, đêm trăng, một cửa sổ sáng (đứng ở sân y≈1780)", outdoor: true, variants: { xe: "ô tô bật đèn pha trong sân, cửa xe mở bên phải", rem: "cửa chính mở, ánh nến điện hầu hắt ra" }, render: (v) => <ChauLucNha variant={v} /> },
  chauLucXe: { label: "(Chầu Lục) Trong ô tô, ghế sau, đêm cao tốc (ngồi ghế sau sit y≈1640 size 620)", variants: { sang: "trời hửng" }, render: (v) => <ChauLucXe variant={v} /> },
  chauLucVien: { label: "(Chầu Lục) Ngoài cửa phòng mổ, rạng sáng: cửa kính đôi, đèn ĐANG MỔ, hàng ghế, đồng hồ 6 giờ (ngồi sit y≈1600 size 560)", render: () => <ChauLucVien /> },
  chauLucBaNha: { label: "(Chầu Lục) Ba căn nhà ở ba nơi dưới một vầng trăng, ba cửa sổ lần lượt bật sáng", outdoor: true, render: () => <ChauLucBaNha /> },
  chauLucHoiMon: { label: "(Chầu Lục) Hiên nhà gỗ miền núi ngày cưới xưa: hoa mận, câu đối đỏ, mâm chén hồi môn (đứng y≈1760)", outdoor: true, render: () => <ChauLucHoiMon /> },
  chauLucCan: { label: "(Chầu Lục) Ảnh cận: variant = một trong các món", variants: Object.fromEntries(Object.entries(CAN_LIST).map(([k, v]) => [k, v[0]])), render: (v = "") => { const C = CAN_LIST[v.split(/\s+/)[0]]?.[1]; return C ? <C /> : null; } },
};
