import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "./Character";
import { Glow } from "./Scenery12";

/* "Giỗ chồng ba năm, Cô Bơ bảo: chưa chết" (15/12/2026, loạt Mười canh hầu số 1). Giao Thủy, Nam Định, ngày nay (dựng).
 * CÔ BƠ THOẢI: cô gái trẻ trang nghiêm, áo ngũ thân trắng viền bạc, khăn vành dây trắng, đôi mái chèo trắng, thuyền trắng, ánh bạc.
 *   Nguồn: giá Cô Bơ áo trắng, khăn vành dây, múa đôi mái chèo (dao-mau.fandom.com); lễ có quạt, lược, gương (luatduonggia.vn).
 * NGƯỜI ƯỚT (cậu Đoàn): quay lưng, áo xanh xám sũng nước; không máu me, không phân hủy.
 * Bảng màu: chàm thẫm và bạc (nước, Cô) đối với nến vàng (đền, nhà). */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BAC = "#CFE4F2";

/* ---------- công cụ ---------- */
const G: React.FC<{ id: string; s: [number, string, number?][]; ngang?: boolean }> = ({ id, s, ngang }) => (
  <linearGradient id={id} x1="0" y1="0" x2={ngang ? "1" : "0"} y2={ngang ? "0" : "1"}>
    {s.map(([o, c, a], i) => <stop key={i} offset={`${o}%`} stopColor={c} stopOpacity={a ?? 1} />)}
  </linearGradient>
);
/* quầng sáng một màu bất kỳ (Glow của Scenery12 chỉ có màu nến) */
const Quang: React.FC<{ x: number; y: number; r: number; ry?: number; c?: string; k?: number; tinh?: boolean }> = ({ x, y, r, ry, c = BAC, k = 1, tinh }) => {
  const f = useCurrentFrame();
  const id = `cbq${c.replace("#", "")}${Math.round(k * 100)}`;
  const b = tinh ? 1 : 1 + Math.sin(f / 19 + x) * 0.03;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={c} stopOpacity={0.75 * k} />
          <stop offset="35%" stopColor={c} stopOpacity={0.3 * k} />
          <stop offset="100%" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={r * b} ry={(ry ?? r) * b} fill={`url(#${id})`} />
    </g>
  );
};
/* bóng tối mềm (đè lên vật để dồn sáng) */
const Toi: React.FC<{ x: number; y: number; rx: number; ry: number; k?: number }> = ({ x, y, rx, ry, k = 0.6 }) => (
  <g>
    <defs>
      <radialGradient id="cbToi">
        <stop offset="0%" stopColor="#02040A" stopOpacity={1} />
        <stop offset="100%" stopColor="#02040A" stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#cbToi)" opacity={k} />
  </g>
);
const ToiMep: React.FC<{ k?: number; cy?: number }> = ({ k = 0.75, cy = 50 }) => (
  <g>
    <defs>
      <radialGradient id={`cbMep${cy}`} cx="50%" cy={`${cy}%`} r="68%">
        <stop offset="35%" stopColor="#02040A" stopOpacity={0} />
        <stop offset="100%" stopColor="#02040A" stopOpacity={1} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#cbMep${cy})`} opacity={k} />
  </g>
);
const MuaRoi: React.FC<{ n?: number; x0?: number; x1?: number; y0?: number; y1?: number; k?: number; c?: string; xien?: number; w?: number }> = ({ n = 70, x0 = 0, x1 = W, y0 = 0, y1 = H, k = 0.5, c = "#B8D0E6", xien = 0.16, w = 3 }) => {
  const f = useCurrentFrame();
  return (
    <g stroke={c} strokeLinecap="round" opacity={k}>
      {Array.from({ length: n }).map((_, i) => {
        const l = 46 + (i % 5) * 18;
        const t = ((f * (30 + (i % 4) * 7) + i * 211) % (y1 - y0 + 160)) - 80;
        const x = x0 + ((i * 137.5) % (x1 - x0)) - t * xien * 0.3;
        if (t < 0 || t + l > y1 - y0 || x < x0 || x > x1) return null;
        return <line key={i} x1={x} y1={y0 + t} x2={x - l * xien} y2={y0 + t + l} strokeWidth={w * (0.6 + (i % 3) * 0.3)} opacity={0.4 + (i % 4) * 0.2} />;
      })}
    </g>
  );
};
const Suong: React.FC<{ y: number; n?: number; k?: number; c?: string; cao?: number; seed?: number }> = ({ y, n = 4, k = 0.5, c = "#D8E6EE", cao = 90, seed = 0 }) => {
  const f = useCurrentFrame();
  const id = `cbs${c.replace("#", "")}`;
  return (
    <g opacity={k}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={c} stopOpacity={0.9} />
          <stop offset="60%" stopColor={c} stopOpacity={0.35} />
          <stop offset="100%" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      {Array.from({ length: n }).map((_, i) => (
        <ellipse key={i} cx={((i * 430 + seed * 170 + f * (0.8 + (i % 3) * 0.4)) % (W + 900)) - 450} cy={y + Math.sin(f / 40 + i * 2) * 14 + (i % 3) * cao * 0.4} rx={460 + (i % 3) * 90} ry={cao} fill={`url(#${id})`} />
      ))}
    </g>
  );
};
/* vòng nước lan: tâm x,y */
const VongNuoc: React.FC<{ x: number; y: number; r?: number; n?: number; c?: string; k?: number; v?: number; det?: number }> = ({ x, y, r = 300, n = 3, c = BAC, k = 0.7, v = 90, det = 0.28 }) => {
  const f = useCurrentFrame();
  return (
    <g fill="none" stroke={c}>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f + (i * v) / n) % v) / v;
        return <ellipse key={i} cx={x} cy={y} rx={r * t} ry={r * t * det} strokeWidth={5 * (1 - t) + 1} opacity={k * (1 - t)} />;
      })}
    </g>
  );
};
/* gợn sáng ngang mặt nước */
const Gon: React.FC<{ y0: number; y1: number; n?: number; c?: string; k?: number; cx?: number; rong?: number }> = ({ y0, y1, n = 22, c = BAC, k = 0.5, cx = W / 2, rong = W }) => {
  const f = useCurrentFrame();
  return (
    <g fill={c}>
      {Array.from({ length: n }).map((_, i) => {
        const t = i / n;
        const y = y0 + (y1 - y0) * t * (0.55 + 0.45 * t);
        const l = (30 + ((i * 67) % 120)) * (0.5 + t);
        const x = cx + ((((i * 193) % 100) / 100 - 0.5) * rong) + Math.sin(f / 24 + i * 1.7) * 16;
        return <ellipse key={i} cx={x} cy={y} rx={l} ry={1.6 + t * 2.6} opacity={k * (0.45 + 0.55 * Math.abs(Math.sin(f / 22 + i)))} />;
      })}
    </g>
  );
};
/* nhân vật đặt thẳng trong cảnh vẽ (lat = lộn ngược, làm bóng dưới nước) */
const Nguoi: React.FC<{ look: CharacterLook; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; lat?: boolean; o?: number; loc?: string; talk?: boolean }> = ({ look, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, lat, o = 1, loc, talk }) => (
  <g transform={`translate(${x} ${y})${lat ? " scale(1 -1)" : ""}`} opacity={o} style={loc ? { filter: loc } : undefined}>
    <svg x={-size / 4} y={-size} width={size / 2} height={size} style={{ overflow: "visible" }}>
      <Character look={look} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} />
    </svg>
  </g>
);

/* dáng người trong cảnh vẽ, khớp với dàn vai ở scripts/build-canh-hau-co-bo.py */
const L_DOAN: CharacterLook = { hair: "short", hairColor: "#15161C", skin: "#E6D2BE", shirt: "#6C8494", pants: "#2C3440", feet: "bare", prop: "none" };
const L_VINH: CharacterLook = { hair: "short", hairColor: "#1A1418", skin: "#E0C4A8", shirt: "#8A6A3A", pants: "#2A2A34", build: "stout", tham: true, prop: "none" };
const L_THUONG: CharacterLook = { hair: "bun", hairColor: "#1A1418", skin: "#C99A76", shirt: "#E9E4D8", pants: "#3A3640", headwear: "khanTang", build: "thin", prop: "none" };
const L_TO: CharacterLook = { hair: "greyBun", hairColor: "#A8A29A", skin: "#CFA684", shirt: "#4A4650", pants: "#26232A", headwear: "khanVan", wrinkles: true, gaunt: true, prop: "none" };
const L_MEN: CharacterLook = { hair: "greyBun", hairColor: "#E8E4DC", skin: "#EBCDB2", shirt: "#F4F8FA", robe: "#F4F8FA", pants: "#F4F8FA", trim: "#BFD0DC", belt: "#BFD8E8", headwear: "khanVanh", wrinkles: true, prop: "none" };
const L_VAN: CharacterLook = { hair: "short", hairColor: "#1F1A24", skin: "#D9A87E", shirt: "#2E2A3A", pants: "#2E2A3A", robe: "#2E2A3A", headwear: "khanDong", prop: "none" };

/* ---------- CÔ BƠ THOẢI ----------
 * (x, y) = gấu áo; s=1 cao ~1130. the: "dung" (cầm đứng một mái chèo) · "cheo" (hai tay đưa chèo) · "gio" (giơ chèo chỉ tới) · "don" (chìa tay đón)
 * noi: mấp máy môi */
export const CoBoThoai: React.FC<{ x: number; y: number; s?: number; flip?: boolean; the?: "dung" | "cheo" | "gio" | "don"; hien?: boolean; noi?: boolean; quang?: boolean }> = ({ x, y, s = 1, flip, the = "dung", hien, noi, quang = true }) => {
  const f = useCurrentFrame();
  const a = hien ? interpolate(f, [12, 80], [0, 1], kep) : 1;
  const sw = Math.sin(f / 24) * 9;
  const cheo = Math.sin(f / 26);
  const mieng = noi ? Math.max(0, Math.sin(f / 2.7)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0;
  const chop = (f + 40) % 110 < 4 ? 0.15 : 1;
  const ao = "url(#cbAo)";
  const tay = "#FBEBDD";
  const MaiCheo: React.FC<{ dai?: number }> = ({ dai = 1 }) => (
    <g>
      <rect x={-9} y={-470 * dai} width={18} height={840 * dai} rx={9} fill="#EEF4F8" stroke={LINE} strokeWidth={4} />
      <rect x={-19} y={-488 * dai} width={38} height={22} rx={10} fill="#A9C3D4" stroke={LINE} strokeWidth={4} />
      <path d={`M-9 ${350 * dai} Q-40 ${400 * dai} -34 ${560 * dai} Q0 ${620 * dai} 34 ${560 * dai} Q40 ${400 * dai} 9 ${350 * dai}Z`} fill="#FAFDFE" stroke={LINE} strokeWidth={4} />
      <path d={`M0 ${380 * dai} L0 ${570 * dai} M-24 ${430 * dai} Q0 ${446 * dai} 24 ${430 * dai}`} stroke="#A9C3D4" strokeWidth={4} fill="none" />
      {[-60, -40, 40, 60].map((d) => <rect key={d} x={-10} y={d} width={20} height={7} fill="#8FB4CC" />)}
    </g>
  );
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="cbHao">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.85} />
          <stop offset="38%" stopColor="#C6E2F4" stopOpacity={0.38} />
          <stop offset="100%" stopColor="#8FC0E0" stopOpacity={0} />
        </radialGradient>
        <G id="cbAo" s={[[0, "#FFFFFF"], [55, "#EEF5F9"], [100, "#B9D2E2"]]} />
        <G id="cbAoTrong" s={[[0, "#BFDCEC"], [100, "#7FB0CC"]]} />
      </defs>
      {quang && <ellipse cx={x} cy={y - 620 * s} rx={560 * s} ry={820 * s} fill="url(#cbHao)" opacity={0.85 + Math.sin(f / 30) * 0.08} />}
      <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
        {quang && (
          <g fill="none" stroke="#F4FBFF">
            <circle cx={0} cy={-985} r={205} strokeWidth={5} opacity={0.75} />
            <circle cx={0} cy={-985} r={226} strokeWidth={2} opacity={0.5} />
          </g>
        )}
        {/* tóc dài thả sau lưng */}
        <path d={`M-70 -1000 Q-120 -760 ${-96 + sw * 0.6} -560 Q0 -520 ${96 + sw * 0.6} -560 Q120 -760 70 -1000Z`} fill="#15131A" stroke={LINE} strokeWidth={4} />
        {/* dải khăn bay */}
        <path d={`M84 -1030 Q170 -900 ${176 + sw * 2} -720 Q${200 + sw * 2} -640 ${150 + sw * 3} -560 L${118 + sw * 3} -574 Q${160 + sw * 2} -660 ${134 + sw * 2} -730 Q120 -900 60 -1000Z`} fill="#F4FAFD" stroke={LINE} strokeWidth={4} opacity={0.95} />
        {/* quần, tà trong lam nhạt */}
        <path d={`M-120 -560 Q-190 -260 ${-214 + sw} 6 Q0 34 ${214 + sw} 6 Q190 -260 120 -560Z`} fill="url(#cbAoTrong)" stroke={LINE} strokeWidth={5} />
        {/* áo ngũ thân: tà trước, tà sau */}
        <path d={`M-118 -700 Q-196 -340 ${-236 + sw} -26 Q-120 10 ${-18 + sw * 0.7} -8 L18 -560 L118 -700Z`} fill={ao} stroke={LINE} strokeWidth={5} />
        <path d={`M118 -700 Q190 -340 ${226 + sw} -40 Q130 -10 ${52 + sw * 0.7} -20 L20 -560Z`} fill={ao} stroke={LINE} strokeWidth={5} />
        {/* nếp áo */}
        {[-150, -96, -46, 96, 150].map((d, i) => <path key={d} d={`M${d * 0.5} -540 Q${d * 0.9} -280 ${d + sw} -70`} stroke="#9DBBD0" strokeWidth={4} fill="none" opacity={0.65 - (i % 2) * 0.2} />)}
        {/* gấu sóng bạc */}
        <path d={`M${-232 + sw} -60 Q-120 -26 ${-16 + sw * 0.7} -44`} stroke="#8FB4CC" strokeWidth={10} fill="none" />
        <path d={`M${56 + sw * 0.7} -56 Q130 -46 ${222 + sw} -76`} stroke="#8FB4CC" strokeWidth={10} fill="none" />
        {[-196, -146, -96, -48, 84, 130, 176].map((d) => <path key={d} d={`M${d + sw * 0.8} -92 q12 -24 26 -4 q8 12 -6 12`} stroke="#8FB4CC" strokeWidth={4} fill="none" />)}
        {/* thân trên */}
        <path d="M-118 -690 Q-132 -800 -92 -872 Q0 -900 92 -872 Q132 -800 118 -690 Q0 -660 -118 -690Z" fill={ao} stroke={LINE} strokeWidth={5} />
        {/* cổ đứng, vạt chéo, năm khuy */}
        <path d="M-40 -884 L-34 -916 L34 -916 L40 -884 Q0 -868 -40 -884Z" fill="#FFFFFF" stroke={LINE} strokeWidth={4} />
        <path d="M0 -880 Q50 -850 78 -800 Q96 -740 92 -690" stroke="#8FB4CC" strokeWidth={5} fill="none" />
        {[[6, -876], [44, -848], [76, -802], [90, -750], [93, -702]].map(([cx, cy]) => <circle key={cy} cx={cx} cy={cy} r={7.5} fill="#E8F2F8" stroke={LINE} strokeWidth={3} />)}
        {/* đai lụa lam nhạt */}
        <path d="M-120 -700 Q0 -668 120 -700 L122 -664 Q0 -632 -122 -664Z" fill="#CFE4F2" stroke={LINE} strokeWidth={4} />
        <path d={`M-30 -650 Q-44 -540 ${-30 + sw} -440 M-8 -648 Q-10 -560 ${4 + sw} -470`} stroke="#CFE4F2" strokeWidth={17} fill="none" strokeLinecap="round" />
        <path d={`M-30 -650 Q-44 -540 ${-30 + sw} -440`} stroke="#9DBBD0" strokeWidth={3} fill="none" />
        {/* kiềng bạc */}
        <path d="M-58 -882 Q0 -806 58 -882" stroke="#DDE9F0" strokeWidth={9} fill="none" />
        <path d="M-58 -882 Q0 -806 58 -882" stroke="#8FA8B8" strokeWidth={2.5} fill="none" />
        {/* tay và chèo */}
        {the === "dung" && (
          <g>
            <path d="M-96 -856 Q-190 -760 -176 -640 Q-130 -560 -20 -600 L-18 -650 Q-100 -640 -112 -700 Q-108 -760 -70 -790Z" fill={ao} stroke={LINE} strokeWidth={5} />
            <ellipse cx={-6} cy={-626} rx={26} ry={20} fill={tay} stroke={LINE} strokeWidth={4} />
            <g transform={`translate(196 -560) rotate(${3 + sw * 0.12})`}><MaiCheo /></g>
            <path d="M92 -860 Q206 -800 232 -660 Q226 -628 188 -622 Q150 -700 84 -770Z" fill={ao} stroke={LINE} strokeWidth={5} />
            <ellipse cx={200} cy={-622} rx={26} ry={24} fill={tay} stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {the === "cheo" && (
          <g>
            <g transform={`translate(${150 + cheo * 26} -500) rotate(${-34 - cheo * 9})`}><MaiCheo dai={1.05} /></g>
            <path d={`M-96 -856 Q-176 -780 -140 -690 Q-40 -640 ${56 + cheo * 20} ${-660} L${50 + cheo * 20} -706 Q-40 -700 -70 -790Z`} fill={ao} stroke={LINE} strokeWidth={5} />
            <ellipse cx={66 + cheo * 20} cy={-684} rx={25} ry={22} fill={tay} stroke={LINE} strokeWidth={4} />
            <path d={`M92 -860 Q210 -790 ${214 + cheo * 24} -600 L${160 + cheo * 24} -588 Q150 -700 84 -770Z`} fill={ao} stroke={LINE} strokeWidth={5} />
            <ellipse cx={184 + cheo * 24} cy={-584} rx={25} ry={22} fill={tay} stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {the === "gio" && (
          <g>
            <path d="M-96 -856 Q-190 -760 -176 -640 Q-130 -560 -20 -600 L-18 -650 Q-100 -640 -112 -700 Q-108 -760 -70 -790Z" fill={ao} stroke={LINE} strokeWidth={5} />
            <ellipse cx={-6} cy={-626} rx={26} ry={20} fill={tay} stroke={LINE} strokeWidth={4} />
            <g transform={`translate(270 -800) rotate(${-74 + sw * 0.2})`}><MaiCheo dai={0.86} /></g>
            <path d="M84 -868 Q190 -880 296 -824 L286 -770 Q180 -800 92 -776Z" fill={ao} stroke={LINE} strokeWidth={5} />
            <ellipse cx={302} cy={-796} rx={26} ry={24} fill={tay} stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {the === "don" && (
          <g>
            <g transform={`translate(-190 -560) rotate(${-3 + sw * 0.12})`}><MaiCheo /></g>
            <path d="M-92 -860 Q-206 -800 -232 -660 Q-226 -628 -188 -622 Q-150 -700 -84 -770Z" fill={ao} stroke={LINE} strokeWidth={5} />
            <ellipse cx={-198} cy={-622} rx={26} ry={24} fill={tay} stroke={LINE} strokeWidth={4} />
            <path d={`M84 -866 Q200 -800 310 ${-700 + sw * 0.5} L286 ${-650 + sw * 0.5} Q170 -720 90 -760Z`} fill={ao} stroke={LINE} strokeWidth={5} />
            <path d={`M296 ${-696 + sw * 0.5} q40 4 62 26 q-6 14 -30 10 q-26 8 -46 -12Z`} fill={tay} stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {/* cổ, mặt */}
        <path d="M-22 -950 L22 -950 L26 -904 Q0 -894 -26 -904Z" fill="#F3DCCB" stroke={LINE} strokeWidth={4} />
        <path d="M-70 -1030 Q-76 -950 -34 -918 Q0 -900 34 -918 Q76 -950 70 -1030 Q0 -1080 -70 -1030Z" fill={tay} stroke={LINE} strokeWidth={5} />
        <ellipse cx={-42} cy={-962} rx={15} ry={9} fill="#F2B4B0" opacity={0.5} />
        <ellipse cx={42} cy={-962} rx={15} ry={9} fill="#F2B4B0" opacity={0.5} />
        {[-30, 30].map((ex) => (
          <g key={ex}>
            <ellipse cx={ex} cy={-986} rx={15} ry={9 * chop} fill="#FFFFFF" />
            <ellipse cx={ex} cy={-986} rx={7.5} ry={8.5 * chop} fill="#1C2A3A" />
            <circle cx={ex + 3} cy={-989} r={2.4 * chop} fill="#FFFFFF" />
            <path d={`M${ex - 19} -985 Q${ex} -1003 ${ex + 19} -987`} stroke={LINE} strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d={`M${ex - 21 * Math.sign(ex) * -1} -1014 Q${ex} -1024 ${ex + 21 * Math.sign(ex) * -1} -1012`} stroke="#2A2230" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <path d="M-3 -972 q-6 14 4 16" stroke="#C79A88" strokeWidth={3} fill="none" strokeLinecap="round" />
        {mieng > 0.08 ? <path d={`M-14 -938 Q0 ${-936 + mieng * 20} 14 -938 Q0 -945 -14 -938Z`} fill="#8A2E3A" stroke="#B04A56" strokeWidth={3} /> : <path d="M-15 -938 Q0 -929 15 -938 Q0 -946 -15 -938Z" fill="#CC5A66" stroke="#A84450" strokeWidth={2} />}
        {/* hoa tai bạc */}
        {[-72, 72].map((ex) => <g key={ex}><line x1={ex} y1={-968} x2={ex} y2={-948} stroke="#DDE9F0" strokeWidth={3} /><circle cx={ex} cy={-942} r={7} fill="#E8F4FA" stroke={LINE} strokeWidth={2.5} /></g>)}
        {/* tóc mai, khăn vành dây trắng */}
        <path d="M-74 -1006 Q-82 -1072 0 -1082 Q82 -1072 74 -1006 Q52 -1044 0 -1048 Q-52 -1044 -74 -1006Z" fill="#15131A" />
        <path d="M-112 -1044 Q-128 -1160 0 -1170 Q128 -1160 112 -1044 Q64 -1076 0 -1076 Q-64 -1076 -112 -1044Z" fill="#FBFDFE" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-112 + i * 7} ${-1060 - i * 8} Q${-110 + i * 16} ${-1146 + i * 13} 0 ${-1154 + i * 17} Q${110 - i * 16} ${-1146 + i * 13} ${112 - i * 7} ${-1060 - i * 8}`} stroke="#A9C3D4" strokeWidth={3.5} fill="none" />)}
        <path d="M-20 -1112 Q0 -1156 20 -1112 Q0 -1084 -20 -1112Z" fill="#E4F2FA" stroke={LINE} strokeWidth={3.5} />
        <circle cx={0} cy={-1114} r={8} fill="#6FC0EC" stroke={LINE} strokeWidth={2.5} />
        {[-74, -48, 48, 74].map((d) => <circle key={d} cx={d} cy={-1110 - (76 - Math.abs(d)) * 0.5} r={5} fill="#DDF0FA" stroke={LINE} strokeWidth={2} />)}
        {/* hạt nước bạc bay quanh */}
        {quang && Array.from({ length: 12 }).map((_, i) => {
          const t = ((f * 0.6 + i * 37) % 240) / 240;
          const gx = Math.cos(i * 2.4) * (250 + (i % 3) * 60) + Math.sin(f / 30 + i) * 20;
          return <circle key={i} cx={gx} cy={-40 - t * 1150} r={4 + (i % 3) * 2} fill="#EAF7FF" opacity={Math.sin(t * Math.PI) * 0.9} />;
        })}
      </g>
    </g>
  );
};

/* thuyền trắng: (x, y) = mớn nước giữa thuyền; s=1 dài ~980 */
const ThuyenTrang: React.FC<{ x: number; y: number; s?: number; truoc?: boolean }> = ({ x, y, s = 1, truoc }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 34) * 0.7})`}>
      <defs><G id="cbThuyen" s={[[0, "#FFFFFF"], [60, "#DCE9F1"], [100, "#8FAFC2"]]} /></defs>
      {!truoc && <path d="M-500 -150 Q-380 -66 0 -60 Q380 -66 500 -150 Q360 -20 0 -16 Q-360 -20 -500 -150Z" fill="#7F9FB4" stroke={LINE} strokeWidth={5} />}
      {truoc && (
        <g>
          <path d="M-510 -156 Q-400 -50 0 -40 Q400 -50 510 -156 Q470 -10 330 34 Q0 60 -330 34 Q-470 -10 -510 -156Z" fill="url(#cbThuyen)" stroke={LINE} strokeWidth={6} />
          <path d="M-486 -118 Q-380 -24 0 -14 Q380 -24 486 -118" stroke="#8FB4CC" strokeWidth={6} fill="none" />
          {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${-340 + i * 64} ${10 - Math.abs(5 - i) * 2} q16 -22 34 -2 q10 14 -6 14`} stroke="#8FB4CC" strokeWidth={4} fill="none" />)}
          {/* sen trắng đầu mũi, đèn bạc đuôi thuyền */}
          <g transform="translate(-476 -168)">
            {[-50, -25, 0, 25, 50].map((r) => <path key={r} d="M0 0 Q-16 -34 0 -62 Q16 -34 0 0Z" fill="#FFFFFF" stroke={LINE} strokeWidth={3} transform={`rotate(${r})`} />)}
            <circle cx={0} cy={-6} r={10} fill="#E9D48A" stroke={LINE} strokeWidth={2.5} />
          </g>
          <g transform="translate(470 -160)">
            <path d={`M0 0 Q20 -90 0 -130`} stroke="#5A6A78" strokeWidth={6} fill="none" />
            <path d="M-24 -124 Q0 -150 24 -124 L18 -72 Q0 -60 -18 -72Z" fill="#F4FBFF" stroke={LINE} strokeWidth={4} />
          </g>
        </g>
      )}
      {truoc && <Quang x={470} y={-258} r={170} c="#DDF2FF" k={0.9} />}
    </g>
  );
};

/* ---------- NGƯỜI ƯỚT nhìn từ sau lưng ----------
 * ngồi: (x, y) = chỗ ngồi (mặt ngưỡng cửa), s=1 cao ~620 · đứng: (x, y) = gót chân, s=1 cao ~1000 */
const NonLa: React.FC<{ k: number; nuoc?: boolean; mo?: number }> = ({ k, nuoc = true, mo = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`scale(${k})`} opacity={mo}>
      <path d="M-84 34 Q-40 -34 -8 -74 Q0 -82 8 -74 Q40 -34 84 34 Q0 66 -84 34Z" fill="#B89C66" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-66 14 Q0 38 66 14 M-46 -14 Q0 4 46 -14 M-26 -42 Q0 -30 26 -42" stroke="#7E663A" strokeWidth={2.4} fill="none" />
      {[-60, -36, -12, 12, 36, 60].map((d) => <path key={d} d={`M${d * 0.08} -74 Q${d * 0.6} -20 ${d * 1.14} ${46 - Math.abs(d) * 0.16}`} stroke="#8E7444" strokeWidth={1.4} fill="none" opacity={0.7} />)}
      <path d="M-78 28 Q-38 -32 -8 -70" stroke="#E4F2FA" strokeWidth={4} fill="none" opacity={0.65} strokeLinecap="round" />
      <path d="M-82 35 Q0 66 82 35" stroke="#5E4A26" strokeWidth={5} fill="none" />
      {nuoc && Array.from({ length: 11 }).map((_, i) => {
        const x = -76 + i * 15.2; const y = 36 + 16 * (1 - (x / 80) ** 2); const t = ((f * 1.6 + i * 23) % 40) / 40;
        return <g key={i}><path d={`M${x} ${y} v${14 + (i % 3) * 8}`} stroke="#DCEFFC" strokeWidth={2} opacity={0.65} /><path d={`M${x} ${y + 18 + t * t * 150} q-3 8 0 11 q3 -3 0 -11Z`} fill="#DCEFFC" opacity={1 - t} /></g>;
      })}
    </g>
  );
};
/* Người đội nón lá sụp kín mặt, quay mặt về phía mình (cậu Đoàn). x,y: bàn chân; size như nhân vật.
 * lac: chậm chậm lắc đầu · bo (0–1): bỏ nón ra, hạ xuống ngang ngực, lộ mặt */
const NguoiNon: React.FC<{ x: number; y: number; size: number; lac?: boolean; bo?: number; e?: Expression }> = ({ x, y, size, lac, bo = 0, e = "sad" }) => {
  const f = useCurrentFrame();
  const k = size / 400;
  const l = lac ? Math.sin(f / 15) : 0;
  const hx = x + l * 9 * k + bo * 10 * k;
  const hy = y - size + (84 + bo * 118 - Math.sin(bo * Math.PI) * 46) * k;
  return (
    <g>
      {/* còn đội nón thì cắt phần đầu khuất trong nón, để tóc không lòi ra */}
      <clipPath id={`nonKhuat${Math.round(x)}_${size}`}><rect x={x - size} y={y - size + (bo > 0 ? -size : 112 * k)} width={size * 2} height={size * 2.4} /></clipPath>
      <g clipPath={`url(#nonKhuat${Math.round(x)}_${size})`}><Nguoi look={{ ...L_DOAN, shirt: "#4A6274", pants: "#1A2430", feet: "bare", wet: true }} x={x} y={y} size={size} e={e} p={bo > 0.15 ? "hold" : "idle"} seed={3} loc={bo > 0 ? undefined : "brightness(0.86)"} /></g>
      <path d={`M${x - 46 * k} ${y - size + 150 * k} Q${x - 52 * k} ${y - size + 200 * k} ${x - 50 * k} ${y - size + 258 * k}`} stroke="#A8D0EC" strokeWidth={4 * k} fill="none" opacity={0.75} strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(${l * 7 + bo * 8})`}><NonLa k={k} nuoc={bo < 0.9} /></g>
    </g>
  );
};

/* ---------- SÔNG ĐÊM TRƯỚC ĐỀN ----------
 * Bờ đá ở mép dưới: người đứng/quỳ quay lưng y≈1880 size 460–560.
 * variants: suong (sương dày, mới có ánh bạc) · hien (sương rẽ, Cô hiện dần) · co (Cô Bơ trên thuyền) · noi (môi mấp máy) · don (Cô chìa tay)
 *   · doan (cậu Đoàn đã lên thuyền, áo khô) · di (thuyền đi xa về phía trăng) · bia (bản ảnh bìa: Cô to, mặt ở nửa trên) · gan (cận Cô) */
export const CoBoSong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const bia = has("bia");
  const gan = has("gan");
  const di = has("di");
  const coCo = !has("suong");
  const xa = di ? interpolate(f, [0, 210], [0, 1], kep) : 0;
  const CX = di ? 540 + xa * 60 : gan ? 520 : 560;
  const MY = di ? 1180 - xa * 250 : gan ? 2360 : bia ? 1300 : 1240;         // mớn nước
  const S = di ? 0.62 - xa * 0.4 : gan ? 1.75 : bia ? 0.8 : 0.74;
  const the = has("don") ? "don" : has("gio") ? "gio" : di || has("cheo") ? "cheo" : "dung";
  const HZ = gan ? 1150 : 860;
  const Doi = (
    <g>
      <ThuyenTrang x={CX} y={MY} s={S * 0.98} />
      <CoBoThoai x={CX + (has("doan") || di ? 110 * S : 0)} y={MY - 20 * S} s={S} the={the} noi={has("noi")} hien={has("hien")} />
      {(has("doan") || di) && <Nguoi look={L_DOAN} x={CX - 190 * S} y={MY + 10 * S} size={930 * S} e="happy" p={has("doan") ? "bow" : "idle"} flip loc="brightness(0.95) saturate(0.85)" />}
      <ThuyenTrang x={CX} y={MY} s={S * 0.98} truoc />
    </g>
  );
  return (
    <g>
      <defs>
        <G id="cbTroi" s={[[0, "#0A1230"], [45, "#1C3560"], [100, "#4F7FA6"]]} />
        <G id="cbNuoc" s={[[0, "#5E90B4"], [18, "#2C5480"], [60, "#122A4C"], [100, "#081428"]]} />
        <radialGradient id="cbTrang"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="80%" stopColor="#F0F6E8" /><stop offset="100%" stopColor="#D4E4EC" /></radialGradient>
      </defs>
      <rect width={W} height={HZ + 4} fill="url(#cbTroi)" />
      {Array.from({ length: 46 }).map((_, i) => <circle key={i} cx={(i * 211) % W} cy={((i * 97) % (HZ - 260)) + 20} r={1.6 + (i % 3)} fill="#E8F2FF" opacity={0.3 + 0.6 * Math.abs(Math.sin(f / 30 + i))} />)}
      {/* trăng lớn sau lưng Cô */}
      <Quang x={CX} y={gan ? 520 : 480} r={gan ? 900 : 620} c="#BFE0F8" k={0.9} />
      <circle cx={CX} cy={gan ? 520 : 480} r={gan ? 430 : 250} fill="url(#cbTrang)" opacity={0.92} />
      <g fill="#D3DFDC" opacity={0.5}><ellipse cx={CX - 90} cy={420} rx={44} ry={30} /><ellipse cx={CX + 110} cy={540} rx={60} ry={34} /><ellipse cx={CX - 20} cy={610} rx={36} ry={20} /></g>
      {/* mây bạc */}
      {[0, 1, 2].map((i) => <path key={i} d={`M${((i * 470 + f * 0.5) % 1500) - 300} ${250 + i * 150} q60 -46 130 -16 q60 -40 120 4 q80 -10 90 30 q-170 22 -340 -18Z`} fill="#8FB0CC" opacity={0.28} />)}
      {/* bờ bên kia: rặng tre, mái đền nhỏ, đèn chài */}
      <path d={`M0 ${HZ} ${Array.from({ length: 28 }).map((_, i) => `Q${i * 40 + 20} ${HZ - 70 - ((i * 37) % 60)} ${i * 40 + 40} ${HZ - 12}`).join(" ")} L${W} ${HZ + 6} L0 ${HZ + 6}Z`} fill="#0E2038" />
      {[130, 880, 980].map((x, i) => <g key={x}><circle cx={x} cy={HZ - 14} r={4} fill="#FFD890" /><Glow x={x} y={HZ - 14} r={60 + i * 8} k={0.8} /></g>)}
      <rect y={HZ} width={W} height={H - HZ} fill="url(#cbNuoc)" />
      {/* bóng trăng dưới nước */}
      <ellipse cx={CX} cy={HZ + 380} rx={250} ry={300} fill="#DCEEF8" opacity={0.2} />
      <Gon y0={HZ + 10} y1={1700} n={34} c="#E4F3FC" k={0.55} cx={CX} rong={620} />
      <Gon y0={HZ + 20} y1={1800} n={20} c="#8FB8D6" k={0.35} />
      {coCo && !gan && (
        <g>
          {/* bóng soi: nước phẳng như gương */}
          <g transform={`translate(0 ${2 * (MY + 36 * S)}) scale(1 -1)`} opacity={has("hien") ? interpolate(f, [30, 90], [0, 0.34], kep) : 0.34}>{Doi}</g>
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={CX - 520 * S} y={MY + 70 * S + i * 90 * S} width={1040 * S} height={5} fill="#16304F" opacity={0.5} />)}
        </g>
      )}
      {coCo && Doi}
      {coCo && !gan && <VongNuoc x={CX} y={MY + 40 * S} r={640 * S} k={0.5} v={130} det={0.14} />}
      {/* sương */}
      {has("suong") && (
        <g>
          <Quang x={560} y={900} r={430} c="#E6F5FF" k={0.65 + Math.sin(f / 20) * 0.1} />
          <path d={`M300 1080 Q560 ${1150} 820 1080 Q740 1140 560 1146 Q380 1140 300 1080Z`} fill="#DCEAF2" opacity={interpolate(f, [20, 120], [0, 0.35], kep)} />
          {[700, 840, 980, 1120, 1260].map((y, i) => <Suong key={y} y={y} k={0.75} cao={130} seed={i} n={5} />)}
        </g>
      )}
      {has("hien") && [0, 1].map((k) => (
        <g key={k} transform={`translate(${(k ? 1 : -1) * interpolate(f, [0, 90], [0, 620], kep)} 0)`} opacity={interpolate(f, [0, 110], [0.95, 0.25], kep)}>
          {[760, 900, 1040, 1180].map((y, i) => <Suong key={y} y={y} k={0.8} cao={140} seed={i + k * 3} n={4} />)}
        </g>
      ))}
      <Suong y={HZ + 30} k={0.4} cao={60} n={4} />
      {di && <Suong y={960} k={0.35 + xa * 0.5} cao={120} n={5} seed={2} />}
      {/* tiền cảnh: bậc đá bến đền, lau, sen */}
      {!gan && (
        <g>
          <path d="M0 1700 Q300 1664 640 1690 L1080 1660 L1080 1920 L0 1920Z" fill="#1B2432" stroke="#0A0E18" strokeWidth={6} />
          <path d="M0 1700 Q300 1664 640 1690 L1080 1660" stroke="#9CC0DA" strokeWidth={6} fill="none" opacity={0.7} />
          <path d="M0 1790 Q400 1760 1080 1762 M180 1690 L150 1784 M470 1682 L460 1772 M800 1678 L820 1762" stroke="#0A0E18" strokeWidth={6} fill="none" />
          {[0, 1].map((side) => Array.from({ length: 7 }).map((_, i) => {
            const x0 = side ? 1090 - i * 26 : -14 + i * 26;
            const h = 330 + ((i * 71) % 190);
            const w = Math.sin(f / 26 + i + side) * 16;
            return <g key={`${side}${i}`}><path d={`M${x0} 1940 Q${x0 + w / 2} ${1940 - h / 2} ${x0 + w} ${1940 - h}`} stroke="#0C1626" strokeWidth={11} fill="none" /><ellipse cx={x0 + w} cy={1940 - h - 30} rx={12} ry={44} fill="#22364C" transform={`rotate(${w} ${x0 + w} ${1940 - h - 30})`} /></g>;
          }))}
          {[[210, 1560, 1], [900, 1520, 0.8]].map(([x, y, s]) => (
            <g key={x} transform={`translate(${x} ${y + Math.sin(f / 25 + x) * 4}) scale(${s})`}>
              <ellipse cx={0} cy={12} rx={92} ry={20} fill="#1E4A52" stroke="#0A1A24" strokeWidth={4} />
              {[-46, -22, 0, 22, 46].map((r) => <path key={r} d="M0 8 Q-15 -26 0 -54 Q15 -26 0 8Z" fill="#EAF4F8" stroke="#4A6A80" strokeWidth={3} transform={`rotate(${r})`} />)}
            </g>
          ))}
        </g>
      )}
      <ToiMep k={bia ? 0.35 : 0.55} cy={46} />
    </g>
  );
};

/* ---------- MẶT NƯỚC SOI BÓNG ----------
 * Bờ đá ngang y≈770, người đứng trên bờ, dưới là bóng lộn ngược rõ như gương.
 * variants: mat (anh Vịnh quỳ giữa, dưới nước CHỖ ẤY TRỐNG) · mo (bóng anh hiện lại mờ; anh Vịnh đặt bằng actor: kneel x=0.5 y=790 size 560) */
export const CoBoSoiBong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const BO = 790;
  const nguoi: { l: CharacterLook; x: number; s: number; e: Expression; p: Pose; flip?: boolean; sd: number }[] = [
    { l: L_VAN, x: 90, s: 520, e: "surprised", p: "idle", sd: 1 },
    { l: L_THUONG, x: 262, s: 520, e: "sad", p: "hold", sd: 2 },
    { l: L_MEN, x: 830, s: 530, e: "neutral", p: "hold", flip: true, sd: 3 },
    { l: L_TO, x: 1000, s: 500, e: "cry", p: "hold", flip: true, sd: 4 },
  ];
  const loc = "brightness(0.78) saturate(0.8)";
  const vinh = has("mo") ? interpolate(f, [25, 110], [0, 0.42], kep) : 0;
  return (
    <g>
      <defs>
        <G id="cbSbTroi" s={[[0, "#0B1430"], [100, "#34587E"]]} />
        <linearGradient id="cbSbDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#050B18" stopOpacity={0} /><stop offset="100%" stopColor="#050B18" stopOpacity={0.6} /></linearGradient>
        <G id="cbSbNuoc" s={[[0, "#3E6C94"], [35, "#1D3F66"], [100, "#081428"]]} />
      </defs>
      <rect width={W} height={BO} fill="url(#cbSbTroi)" />
      <Quang x={540} y={360} r={560} c="#BFE0F8" k={0.6} />
      {/* đền, cây gạo, đèn lồng phía sau */}
      <path d="M-20 560 Q60 500 80 430 L420 430 Q440 500 520 560 L470 560 L470 780 L30 780 L30 560Z" fill="#141A2A" />
      <rect x={180} y={590} width={130} height={190} fill="#E8A040" opacity={0.8} />
      <Glow x={245} y={660} r={300} k={0.8} />
      <path d="M860 790 Q880 520 850 300 L930 290 Q940 520 970 790Z M880 420 Q760 330 660 320 M900 360 Q1000 280 1080 280" fill="#0E1524" stroke="#0E1524" strokeWidth={18} />
      {Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={640 + ((i * 97) % 440)} cy={210 + ((i * 53) % 170)} rx={58} ry={34} fill="#101A2C" />)}
      {nguoi.map((n, i) => <Nguoi key={i} look={n.l} x={n.x} y={BO} size={n.s} e={n.e} p={n.p} flip={n.flip} seed={n.sd} loc={loc} />)}
      {has("mat") && <Nguoi look={L_VINH} x={540} y={BO + 4} size={560} e="surprised" p="kneel" seed={5} loc={loc} />}
      {/* mép bờ đá */}
      <path d={`M0 ${BO - 14} L${W} ${BO - 14} L${W} ${BO + 40} Q540 ${BO + 56} 0 ${BO + 40}Z`} fill="#2A3546" stroke="#0A0E18" strokeWidth={6} />
      <path d={`M0 ${BO - 12} L${W} ${BO - 12}`} stroke="#9CC0DA" strokeWidth={5} opacity={0.7} />
      {/* nước gương */}
      <rect y={BO + 44} width={W} height={H} fill="url(#cbSbNuoc)" />
      <g opacity={0.78}>
        <rect x={180} y={BO + 90} width={130} height={190} fill="#E8A040" opacity={0.35} />
        {nguoi.map((n, i) => <Nguoi key={i} look={n.l} x={n.x + Math.sin(f / 18 + i) * 3} y={BO + 62} size={n.s * 1.12} e={n.e} p={n.p} flip={n.flip} seed={n.sd} lat loc="brightness(0.72) saturate(0.7) hue-rotate(8deg)" />)}
      </g>
      {has("mo") && <Nguoi look={L_VINH} x={540 + Math.sin(f / 14) * 6} y={BO + 62} size={630} e="cry" p="kneel" seed={0} lat o={vinh} loc="brightness(0.75) saturate(0.5) blur(2px)" />}
      {/* chỗ trống của anh Vịnh: khoảng nước sáng, trống trơn */}
      {has("mat") && (
        <g>
          <Quang x={540} y={BO + 320} r={230} ry={330} c="#CFEAFF" k={0.5 + Math.sin(f / 16) * 0.12} />
          <VongNuoc x={540} y={BO + 330} r={250} k={0.75} v={110} det={0.5} n={4} />
        </g>
      )}
      <Gon y0={BO + 60} y1={1860} n={34} c="#CFE6F6" k={0.4} />
      <rect y={1300} width={W} height={620} fill="url(#cbSbDay)" />
      <ToiMep k={0.5} cy={42} />
    </g>
  );
};

/* ---------- đồ trong đền ---------- */
const Nen: React.FC<{ x: number; y: number; h?: number; s?: number; tat?: boolean }> = ({ x, y, h = 90, s = 1, tat }) => {
  const f = useCurrentFrame();
  const l = Math.sin(f / 3.1 + x) * 3 + Math.sin(f / 5.7 + x) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-11} y={-h} width={22} height={h} rx={4} fill="#F2E4C4" stroke={LINE} strokeWidth={3} />
      <path d={`M-11 ${-h + 8} q4 20 8 8 q6 22 10 4`} fill="#FFF6E0" />
      {!tat && <path d={`M0 ${-h} Q${-11 + l * 0.4} ${-h - 18} ${l} ${-h - 46} Q${11 + l * 0.4} ${-h - 18} 0 ${-h}Z`} fill="#FFC24A" />}
      {!tat && <path d={`M0 ${-h - 4} Q-5 ${-h - 14} ${l * 0.6} ${-h - 28} Q5 ${-h - 14} 0 ${-h - 4}Z`} fill="#FFF4C8" />}
    </g>
  );
};
const KhoiHuong: React.FC<{ x: number; y: number; cao?: number; k?: number; n?: number }> = ({ x, y, cao = 500, k = 0.4, n = 3 }) => {
  const f = useCurrentFrame();
  return (
    <g fill="none" stroke="#E8EEF2" strokeLinecap="round">
      {Array.from({ length: n }).map((_, i) => {
        const p = f / 22 + i * 2;
        const dx = (i - (n - 1) / 2) * 16;
        return <path key={i} d={`M${x + dx} ${y} C${x + dx + Math.sin(p) * 40} ${y - cao * 0.3} ${x + dx - Math.sin(p + 1) * 60} ${y - cao * 0.6} ${x + dx + Math.sin(p + 2) * 90} ${y - cao}`} strokeWidth={9 + i * 3} opacity={k * (0.6 + 0.4 * Math.sin(p))} style={{ filter: "blur(5px)" }} />;
      })}
    </g>
  );
};
const ThuyenGiay: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-130 -40 Q0 -10 130 -40 Q104 26 0 30 Q-104 26 -130 -40Z" fill="#F8FBFC" stroke={LINE} strokeWidth={4} />
    <path d="M-112 -22 Q0 6 112 -22" stroke="#8FB4CC" strokeWidth={5} fill="none" />
    <path d="M-46 -26 L-46 -70 Q0 -100 46 -70 L46 -26" fill="#E4EFF5" stroke={LINE} strokeWidth={4} />
    <line x1={0} y1={-86} x2={0} y2={-170} stroke="#8A7A5A" strokeWidth={5} />
    <path d="M4 -166 Q60 -140 6 -96Z" fill="#CFE4F2" stroke={LINE} strokeWidth={3} />
    {[-80, -40, 0, 40, 80].map((d) => <circle key={d} cx={d} cy={8 - Math.abs(d) * 0.12} r={5} fill="#8FB4CC" />)}
  </g>
);

/* ---------- GIAN ĐỀN BÀ MẾN ĐÊM HẦU (biến thể coBoHau của denMenSan) ----------
 * Nhìn thẳng ban: khám Thoải phủ rèm trắng bạc, lễ trắng, nến hai hàng, cột son, chiếu hầu giữa.
 * Người hầu đứng x≈0.5 y≈1640 size 760; con nhang quỳ quay lưng y≈1900 size 480; cung văn ngồi sit x≈0.86 y≈1620 size 460.
 * variants phụ: coBoNuoc (chiếu hóa mặt nước, sóng gợn) · coBoLang (đợi: nến thấp, gần tối, sáng giữa) · coBoBac (ánh bạc ngập, Cô ngự) */
export const CoBoHau: React.FC<{ variant: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const nuoc = has("coBoNuoc");
  const lang = has("coBoLang");
  const bac = has("coBoBac") || nuoc;
  const nk = nuoc ? interpolate(f, [10, 70], [0, 1], kep) : 0;
  const rem = Math.sin(f / 26) * 8;
  return (
    <g>
      <defs>
        <G id="chTuong" s={[[0, "#2A1612"], [50, "#6A3A22"], [100, "#3A1E16"]]} />
        <G id="chCot" ngang s={[[0, "#3A0F0C"], [35, "#B8382A"], [60, "#8A241A"], [100, "#2E0B09"]]} />
        <G id="chKham" s={[[0, "#12202E"], [100, "#2A4A60"]]} />
        <G id="chVang" s={[[0, "#F6D878"], [50, "#C8912E"], [100, "#7A4E18"]]} />
        <G id="chChieu" s={[[0, "#8A6A3A"], [40, "#D8B26A"], [100, "#8A6434"]]} />
        <G id="chNuoc" s={[[0, "#3A6C90"], [50, "#17395C"], [100, "#0A1E38"]]} />
      </defs>
      <rect width={W} height={H} fill="url(#chTuong)" />
      {/* xà gỗ, ván trần */}
      {[0, 1, 2].map((i) => <rect key={i} x={0} y={30 + i * 78} width={W} height={26} fill="#2E1710" stroke="#170A07" strokeWidth={4} />)}
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 135} y1={0} x2={60 + i * 120} y2={250} stroke="#170A07" strokeWidth={8} />)}
      {/* hoành phi (coBoKhongBien: giấu đi khi cảnh có chữ lớn, cho chữ khỏi đè chữ) */}
      <g opacity={has("coBoKhongBien") ? 0 : 1}>
        <rect x={290} y={214} width={500} height={110} rx={8} fill="#7A1A12" stroke="url(#chVang)" strokeWidth={12} />
        <text x={540} y={291} textAnchor="middle" fontSize={62} fontWeight={800} fill="#F2CC6A" fontFamily="'Be Vietnam Pro', serif" letterSpacing={6}>THOẢI CUNG</text>
      </g>
      {/* câu đối */}
      {[206, 832].map((x) => (
        <g key={x}>
          <rect x={x - 26} y={350} width={68} height={500} rx={10} fill="#6A1810" stroke="url(#chVang)" strokeWidth={6} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x - 8} ${400 + i * 92} h32 M${x + 8} ${386 + i * 92} v46 M${x - 10} ${432 + i * 92} q18 -12 36 4`} stroke="#E8BE58" strokeWidth={6} fill="none" strokeLinecap="round" />)}
        </g>
      ))}
      {/* khám: rèm bạc, tượng Cô nhỏ trong bóng, ánh xanh */}
      <path d="M280 372 Q540 300 800 372 L800 900 L280 900Z" fill="url(#chVang)" stroke={LINE} strokeWidth={7} />
      <path d="M312 400 Q540 338 768 400 L768 880 L312 880Z" fill="url(#chKham)" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M330 ${560 + i * 60} q35 -30 70 0 q35 30 70 0 q35 -30 70 0 q35 30 70 0 q35 -30 70 0 q35 30 70 0`} stroke="#4F86A8" strokeWidth={5} fill="none" opacity={0.5} />)}
      <Quang x={540} y={620} r={320} c="#A8DCFF" k={bac ? 0.95 : 0.5} />
      {/* tượng Cô: dáng ngồi nhỏ, áo trắng, vành khăn */}
      <g transform="translate(540 850)">
        <path d="M-110 0 Q-120 -90 -56 -120 L-46 -210 Q0 -236 46 -210 L56 -120 Q120 -90 110 0Z" fill="#EAF3F8" stroke={LINE} strokeWidth={5} />
        <path d="M-60 -110 Q0 -80 60 -110 M-80 -40 Q0 -14 80 -40" stroke="#9DBBD0" strokeWidth={5} fill="none" />
        <ellipse cx={0} cy={-254} rx={38} ry={44} fill="#F8E6D8" stroke={LINE} strokeWidth={4} />
        <path d="M-58 -270 Q-62 -336 0 -338 Q62 -336 58 -270 Q30 -290 0 -290 Q-30 -290 -58 -270Z" fill="#FFFFFF" stroke={LINE} strokeWidth={4} />
        <path d="M-16 -256 q6 -5 12 0 M4 -256 q6 -5 12 0 M-7 -234 q7 5 14 0" stroke={LINE} strokeWidth={3} fill="none" />
        <path d="M-100 -30 L-130 -260 M100 -30 L130 -260" stroke="#E8F0F4" strokeWidth={11} strokeLinecap="round" />
      </g>
      <path d={`M312 400 Q430 372 470 396 Q${430 + rem} 560 ${356 + rem} 700 Q${340 + rem} 800 ${350 + rem} 880 L312 880Z`} fill="#F0F6FA" stroke={LINE} strokeWidth={5} />
      <path d={`M768 400 Q650 372 610 396 Q${650 - rem} 560 ${724 - rem} 700 Q${740 - rem} 800 ${730 - rem} 880 L768 880Z`} fill="#F0F6FA" stroke={LINE} strokeWidth={5} />
      <path d={`M340 396 Q${372 + rem} 600 ${330 + rem} 760 M400 388 Q${400 + rem} 560 ${340 + rem} 720 M740 396 Q${708 - rem} 600 ${750 - rem} 760 M680 388 Q${680 - rem} 560 ${740 - rem} 720`} stroke="#A9C3D4" strokeWidth={5} fill="none" />
      {[346, 734].map((x) => <path key={x} d={`M${x} 700 q-4 60 4 100`} stroke="#E8BE58" strokeWidth={8} />)}
      {/* ban thờ hai tầng */}
      <rect x={196} y={880} width={688} height={46} fill="url(#chVang)" stroke={LINE} strokeWidth={6} />
      <rect x={220} y={926} width={640} height={130} fill="#8A1E14" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${244 + i * 102} 1030 q26 -76 50 -36 q20 -40 46 36`} stroke="#D8A040" strokeWidth={6} fill="none" />)}
      <rect x={130} y={1050} width={820} height={44} fill="url(#chVang)" stroke={LINE} strokeWidth={6} />
      <rect x={156} y={1094} width={768} height={170} fill="#6A160E" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${176 + i * 84} 1240 q20 -110 42 -50 q18 -50 40 50`} stroke="#B8802E" strokeWidth={5} fill="none" />)}
      {/* lễ trắng trên ban */}
      <ThuyenGiay x={300} y={856} s={0.62} />
      <g transform="translate(780 872)"><circle cx={0} cy={-60} r={48} fill="#BFE0F0" stroke="#C8912E" strokeWidth={10} /><path d="M-26 -84 L12 -34 M-6 -92 L26 -54" stroke="#FFFFFF" strokeWidth={7} opacity={0.8} /><path d="M-30 0 L0 -20 L30 0Z" fill="#C8912E" stroke={LINE} strokeWidth={3} /></g>
      <g transform="translate(460 1046)">{[0, 1, 2].map((r) => <g key={r}>{Array.from({ length: 3 - r }).map((_, i) => <ellipse key={i} cx={-40 + i * 40 + r * 20} cy={-18 - r * 32} rx={22} ry={19} fill={["#F4F0E0", "#E8F0D8", "#F8F4EC"][r]} stroke={LINE} strokeWidth={3} />)}</g>)}<ellipse cx={0} cy={-2} rx={76} ry={13} fill="#E4ECF0" stroke={LINE} strokeWidth={3} /></g>
      <g transform="translate(640 1046)"><path d="M-30 0 L-22 -66 L22 -66 L30 0Z" fill="#5A94B8" stroke={LINE} strokeWidth={4} />{[-40, -20, 0, 20, 40].map((d, i) => <g key={d}><line x1={d * 0.3} y1={-66} x2={d} y2={-130 - (i % 2) * 20} stroke="#4A6A3A" strokeWidth={4} /><circle cx={d} cy={-136 - (i % 2) * 20} r={18} fill="#FFFFFF" stroke="#8FA8B8" strokeWidth={3} /><circle cx={d} cy={-136 - (i % 2) * 20} r={5} fill="#F0D070" /></g>)}</g>
      {/* bát hương */}
      <g transform="translate(540 876)">
        <path d="M-58 -52 L58 -52 L44 0 L-44 0Z" fill="#DCE8EE" stroke={LINE} strokeWidth={5} />
        <path d="M-46 -30 q16 -14 30 0 q16 14 30 0 q16 -14 30 0" stroke="#3E7AA0" strokeWidth={5} fill="none" />
        {[-30, -18, -8, 4, 14, 26].map((d, i) => <g key={d}><line x1={d} y1={-52} x2={d * 1.3} y2={-118 - (i % 3) * 12} stroke="#A83A28" strokeWidth={4} /><circle cx={d * 1.3} cy={-120 - (i % 3) * 12} r={4} fill="#FFB050" /></g>)}
      </g>
      <KhoiHuong x={540} y={750} cao={560} k={lang ? 0.25 : 0.42} n={4} />
      {/* nến hai hàng */}
      {[190, 250, 392, 690, 832, 890].map((x, i) => <Nen key={x} x={x} y={i === 2 || i === 3 ? 880 : 1050} h={(lang ? 44 : 96) - (i % 2) * 18} />)}
      {[190, 250, 392, 690, 832, 890].map((x, i) => <Glow key={x} x={x} y={(i === 2 || i === 3 ? 880 : 1050) - 120} r={lang ? 150 : 230} k={lang ? 0.5 : 0.75} />)}
      {/* cột son hai bên */}
      {[20, 944].map((x) => (
        <g key={x}>
          <rect x={x} y={0} width={116} height={1330} fill="url(#chCot)" stroke={LINE} strokeWidth={6} />
          <path d={`M${x + 14} 420 q44 -60 88 0 q-30 60 0 120 q-44 60 -88 0 q30 -60 0 -120Z M${x + 14} 760 q44 -60 88 0 q-30 60 0 120 q-44 60 -88 0 q30 -60 0 -120Z`} fill="none" stroke="#E0B050" strokeWidth={6} opacity={0.7} />
          <path d={`M${x - 14} 1330 h144 l10 50 h-164Z`} fill="#6A6660" stroke={LINE} strokeWidth={5} />
        </g>
      ))}
      {/* đèn lồng treo */}
      {[216, 864].map((x, i) => (
        <g key={x} transform={`translate(${x} ${180 + Math.sin(f / 24 + i) * 3}) rotate(${Math.sin(f / 30 + i) * 2})`}>
          <line x1={0} y1={-190} x2={0} y2={-44} stroke="#170A07" strokeWidth={5} />
          <ellipse cx={0} cy={10} rx={52} ry={58} fill={lang ? "#8A2A1C" : "#E0523A"} stroke={LINE} strokeWidth={5} />
          <path d="M-28 -38 Q-40 10 -28 58 M0 -48 V68 M28 -38 Q40 10 28 58" stroke="#8A1E14" strokeWidth={4} fill="none" />
          <path d="M-10 70 l-4 44 M0 70 v50 M10 70 l4 44" stroke="#E8BE58" strokeWidth={5} />
          <Glow x={0} y={10} r={210} k={lang ? 0.35 : 0.75} />
        </g>
      ))}
      {/* nền gạch, chiếu hầu */}
      <path d="M0 1330 L1080 1330 L1080 1920 L0 1920Z" fill="#4A2A1E" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={540 + (i - 5.5) * 90} y1={1330} x2={540 + (i - 5.5) * 230} y2={1920} stroke="#2E1710" strokeWidth={4} />)}
      {[1390, 1470, 1580, 1730].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#2E1710" strokeWidth={4} />)}
      <path d="M214 1372 L866 1372 L1010 1900 L70 1900Z" fill="url(#chChieu)" stroke={LINE} strokeWidth={6} />
      <path d="M236 1390 L844 1390 L976 1876 L104 1876Z" fill="none" stroke="#B03A24" strokeWidth={11} />
      {Array.from({ length: 15 }).map((_, i) => <line key={i} x1={250 + i * 42} y1={1396} x2={130 + i * 59} y2={1868} stroke="#A87E3C" strokeWidth={3} opacity={0.7} />)}
      {!nuoc && <ellipse cx={540} cy={1650} rx={300} ry={90} fill="none" stroke="#B03A24" strokeWidth={8} opacity={0.5} />}
      {nuoc && (
        <g opacity={nk}>
          <path d="M0 1340 L1080 1340 L1080 1920 L0 1920Z" fill="url(#chNuoc)" opacity={0.93} />
          {/* nến và khám soi xuống nước */}
          {[190, 250, 392, 690, 832, 890].map((x) => <rect key={x} x={x - 9 + Math.sin(f / 12 + x) * 5} y={1350} width={18} height={250} fill="#FFC86A" opacity={0.35} />)}
          <ellipse cx={540} cy={1500} rx={210} ry={150} fill="#CFEAFF" opacity={0.25} />
          <Gon y0={1350} y1={1910} n={34} c="#E4F3FC" k={0.65} />
          <VongNuoc x={540} y={1640} r={520} n={4} k={0.85} v={120} det={0.3} />
          <path d="M0 1342 H1080" stroke="#CFEAFF" strokeWidth={5} opacity={0.7} />
        </g>
      )}
      {bac && <Quang x={540} y={1200} r={640} ry={760} c="#CDEBFF" k={0.5} />}
      {lang && <rect width={W} height={H} fill="#080410" opacity={0.42} />}
      {lang && <Quang x={540} y={1300} r={520} ry={640} c="#BFE0F8" k={0.45} />}
      <ToiMep k={lang ? 0.8 : 0.6} cy={56} />
    </g>
  );
};

/* ---------- SÂN ĐỀN ĐÊM MƯA, NHÌN RA SÔNG (biến thể coBoMua của denMenSan) ----------
 * Người đứng giữa sân x≈0.5 y≈1600 size 760–900 (ngược sáng bạc từ sông); người hai bên x≈0.14 / 0.86 y≈1800 size 700.
 * variants phụ: coBoSang (ánh bạc mở rộng, mưa thưa đi) */
export const CoBoMua: React.FC<{ variant: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sg = has("coBoSang") ? interpolate(f, [0, 60], [0.5, 1], kep) : 0.5;
  return (
    <g>
      <defs>
        <G id="cmTroi" s={[[0, "#070C1C"], [60, "#1C3554"], [100, "#4A7698"]]} />
        <G id="cmSong" s={[[0, "#6C9CBE"], [100, "#1A3552"]]} />
        <G id="cmSan" s={[[0, "#34485C"], [45, "#1E2A3A"], [100, "#0A0F18"]]} />
        <G id="cmCot" ngang s={[[0, "#2E0B09"], [60, "#A8321F"], [100, "#5A150E"]]} />
      </defs>
      <rect width={W} height={920} fill="url(#cmTroi)" />
      {[[160, 180, 320, 80], [620, 120, 380, 90], [960, 280, 300, 70], [380, 330, 300, 60]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x + Math.sin(f / 60 + i) * 16} cy={y} rx={rx} ry={ry} fill="#101C34" opacity={0.75} />)}
      <Quang x={540} y={860} r={760} ry={620} c="#CFE9FF" k={0.35 + sg * 0.5} />
      <path d="M0 850 Q80 780 170 820 Q260 760 360 812 Q470 770 560 818 Q680 764 790 816 Q900 770 1080 830 V900 H0Z" fill="#0C1A2C" />
      <rect y={880} width={W} height={200} fill="url(#cmSong)" />
      <Gon y0={890} y1={1070} n={26} c="#EAF6FF" k={0.75} />
      {/* đò neo */}
      <g transform={`translate(820 ${992 + Math.sin(f / 22) * 5})`}><path d="M-130 -14 Q0 34 140 -22 Q110 40 0 42 Q-100 40 -130 -14Z" fill="#101A28" /><path d="M-50 -6 Q0 -66 60 -8Z" fill="#16263A" /><path d="M120 -16 V-120" stroke="#101A28" strokeWidth={9} /></g>
      {/* sân gạch ướt, bậc đá xuống sông */}
      <path d="M0 1080 H1080 V1920 H0Z" fill="url(#cmSan)" />
      <path d="M0 1078 H340 L320 1108 H760 L740 1078 H1080" stroke="#C4DEEE" strokeWidth={7} fill="none" opacity={0.7} />
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={540 + (i - 6) * 96} y1={1086} x2={540 + (i - 6) * 250} y2={1920} stroke="#0A111C" strokeWidth={5} />)}
      {[1130, 1192, 1272, 1376, 1510, 1690].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#0A111C" strokeWidth={5} />)}
      {/* ánh sáng soi trên gạch ướt: bạc giữa, vàng đèn bên trái */}
      <Quang x={540} y={1330} r={330} ry={560} c="#CFE9FF" k={0.3 + sg * 0.35} />
      <Quang x={110} y={1420} r={240} ry={480} c="#FFA850" k={0.45} />
      {[[540, 1640, 300, 62], [880, 1420, 130, 24], [250, 1300, 120, 20], [780, 1800, 180, 34]].map(([x, y, rx, ry], i) => <g key={i}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#86B4D4" opacity={0.42} /><path d={`M${x - rx * 0.7} ${y - ry * 0.4} Q${x} ${y - ry * 1.1} ${x + rx * 0.6} ${y - ry * 0.5}`} stroke="#EEF8FF" strokeWidth={4} fill="none" opacity={0.7} /></g>)}
      <VongNuoc x={540} y={1640} r={280} k={0.85} v={56} n={3} det={0.2} />
      {Array.from({ length: 26 }).map((_, i) => { const t = ((f + i * 7) % 24) / 24; return <g key={i} opacity={(1 - t) * 0.9}><ellipse cx={(i * 211) % W} cy={1120 + ((i * 97) % 780)} rx={30 * t} ry={8 * t} fill="none" stroke="#D6ECFA" strokeWidth={3} /></g>; })}
      {/* hiên đền bên trái: cột son, mái, đèn lồng */}
      <path d="M0 0 H330 Q300 96 190 150 L0 190Z" fill="#150A0A" /><path d="M330 0 Q300 96 190 150 L0 190" stroke="#8A3420" strokeWidth={14} fill="none" />{[40, 100, 160, 220].map((x) => <path key={x} d={`M${x} 0 L${x - 24} ${186 - x * 0.2}`} stroke="#2E1410" strokeWidth={9} />)}
      <rect x={26} y={180} width={84} height={1290} fill="url(#cmCot)" stroke={LINE} strokeWidth={7} /><path d="M0 1460 H140 L160 1530 H0Z" fill="#5A6672" stroke={LINE} strokeWidth={6} />
      <g transform={`translate(196 ${250 + Math.sin(f / 13) * 4}) rotate(${Math.sin(f / 13) * 8})`}><line x1={0} y1={-110} x2={0} y2={-40} stroke="#0A0E18" strokeWidth={6} /><ellipse cx={0} cy={10} rx={56} ry={64} fill="#E04A2E" stroke={LINE} strokeWidth={6} /><path d="M-30 -42 Q-44 10 -30 62 M0 -54 V74 M30 -42 Q44 10 30 62" stroke="#8A1E14" strokeWidth={5} fill="none" /><path d="M-10 74 L-12 124 M0 74 V130 M10 74 L12 124" stroke="#F0B040" strokeWidth={5} /><Glow x={0} y={10} r={320} k={1.1} /></g>
      {/* cây gạo bên phải */}
      <path d="M960 1180 Q1000 700 940 200 L920 0 H1080 V1240 Q1010 1160 960 1180Z" fill="#070D18" /><path d="M966 560 Q860 440 740 420 M950 330 Q860 220 800 200" stroke="#070D18" strokeWidth={30} fill="none" strokeLinecap="round" />
      {Array.from({ length: 13 }).map((_, i) => <ellipse key={i} cx={700 + ((i * 83) % 380)} cy={110 + ((i * 67) % 340)} rx={70} ry={30} fill="#0A1626" transform={`rotate(${(i * 37) % 60 - 30} ${700 + ((i * 83) % 380)} ${110 + ((i * 67) % 340)})`} />)}
      <path d="M968 1170 Q1004 720 950 240" stroke="#7FA8C8" strokeWidth={7} fill="none" opacity={0.6} />
      {/* người đội nón sụp kín mặt giữa sân; coBoBoNon: bỏ nón ra, lộ mặt  */}
      {has("coBoUot") && <NguoiNon x={540} y={1650} size={900} />}
      {has("coBoBoNon") && <NguoiNon x={540} y={1650} size={900} bo={interpolate(f, [14, 58], [0, 1], { ...kep, easing: (t) => t * t * (3 - 2 * t) })} />}
      {has("coBoUotXa") && <NguoiNon x={660} y={1500} size={640} />}
      <MuaRoi n={has("coBoSang") ? 60 : 130} k={0.8} c="#CFE4F4" />
      <ToiMep k={0.55} cy={52} />
    </g>
  );
};

/* ---------- TỪ TRONG ĐỀN NHÌN RA CỬA, ĐÊM MƯA (biến thể coBoCua của denMenSan) ----------
 * Cửa gỗ hai cánh ở giữa (x 300–780, ngưỡng y≈1400), sân mưa, đèn lồng hiên.
 * Người đứng trước cửa x≈0.5 y≈1640 size 720; người ngồi chiếu y≈1860 size 460.
 * variants phụ: coBoKhep (cửa từ từ tự khép, nước rỉ qua khe) · coBoKin (cửa đóng kín, nước dưới khe) · coBoUot (người đội nón sụp kín mặt đứng ngoài sân) · coBoChop (chớp lóe) · coBoNon (cái nón rơi dưới đất) · coBoTanh (mưa đã im, trăng bạc) */
export const CoBoCua: React.FC<{ variant: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const kin = has("coBoKin");
  const khep = has("coBoKhep") ? interpolate(f, [12, 95], [0, 1], { ...kep, easing: (t) => t * t * (3 - 2 * t) }) : kin ? 1 : 0;
  const nuoc = has("coBoKhep") ? interpolate(f, [80, 170], [0, 1], kep) : kin ? 1 : has("coBoUot") ? 0.7 : 0;
  const ch = has("coBoChop") ? Math.max(0, Math.exp(-((f - 14) % 95) / 5) * ((f - 14) % 95 >= 0 ? 1 : 0)) : 0;
  const tanh = has("coBoTanh");
  const dap = has("coBoDap") ? Math.sin(f * 2.4) * 5 * (f % 34 < 9 ? 1 : 0) : 0;
  const wD = 236 * (0.2 + 0.8 * khep); // bề rộng cánh cửa nhìn thấy
  const canh = (
    <g transform={`translate(${dap} 0)`}>
      {[0, 1].map((k) => (
        <g key={k} transform={k ? "translate(1080 0) scale(-1 1)" : undefined}>
          <path d={`M300 ${420} L${300 + wD} ${420 + (1 - khep) * -46} L${300 + wD} ${1400 + (1 - khep) * 70} L300 1400Z`} fill="url(#cuGo)" stroke={LINE} strokeWidth={7} />
          {khep > 0.5 && [0, 1, 2].map((i) => <rect key={i} x={330} y={470 + i * 306} width={wD - 62} height={250} fill="none" stroke="#2A120A" strokeWidth={8} />)}
          {khep > 0.5 && [0, 1, 2].map((i) => <path key={`h${i}`} d={`M${330 + (wD - 62) / 2} ${500 + i * 306} q44 60 0 180 q-44 -120 0 -180Z`} fill="none" stroke="#B8803A" strokeWidth={6} opacity={0.7} />)}
          {khep > 0.9 && <g><circle cx={300 + wD - 34} cy={930} r={24} fill="none" stroke="#D8A850" strokeWidth={9} /><circle cx={300 + wD - 34} cy={906} r={10} fill="#D8A850" stroke={LINE} strokeWidth={3} /></g>}
        </g>
      ))}
    </g>
  );
  return (
    <g>
      <defs>
        <G id="cuTuong" s={[[0, "#24120E"], [60, "#6A4028"], [100, "#3A2016"]]} />
        <G id={`cuTroi${tanh ? 1 : 0}`} s={tanh ? [[0, "#16284A"], [100, "#4A789C"]] : [[0, "#0C1428"], [100, "#2A4460"]]} />
        <G id="cuGo" ngang s={[[0, "#5A2A16"], [50, "#8A4A26"], [100, "#4A2010"]]} />
        <G id="cuCot" ngang s={[[0, "#3A0F0C"], [35, "#B8382A"], [60, "#8A241A"], [100, "#2E0B09"]]} />
        <G id="cuNen" s={[[0, "#6A3C28"], [100, "#24120C"]]} />
      </defs>
      <rect width={W} height={H} fill="url(#cuTuong)" />
      {[0, 1, 2].map((i) => <rect key={i} x={0} y={40 + i * 92} width={W} height={30} fill="#2E1710" stroke="#170A07" strokeWidth={4} />)}
      {/* cửa sổ chấn song hai bên, chuông, tủ kinh */}
      {[150, 930].map((x) => (
        <g key={x}>
          <rect x={x - 84} y={640} width={168} height={330} fill="#122036" stroke="#2A120A" strokeWidth={10} />
          <MuaRoi n={tanh ? 0 : 14} x0={x - 80} x1={x + 80} y0={645} y1={965} k={0.6} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={x - 58 + i * 34} y={640} width={13} height={330} fill="#4A2010" stroke="#170A07" strokeWidth={3} />)}
        </g>
      ))}
      {/* khung trời ngoài cửa */}
      <rect x={290} y={400} width={500} height={1010} fill={`url(#cuTroi${tanh ? 1 : 0})`} />
      <rect x={290} y={400} width={500} height={1010} fill="#DCEEFF" opacity={ch * 0.8} />
      {tanh && <g><Quang x={600} y={560} r={260} c="#E4F3FF" k={0.9} /><circle cx={600} cy={560} r={62} fill="#F4F8F0" /></g>}
      <path d="M290 1010 Q360 930 420 980 Q500 900 570 970 Q660 910 790 990 L790 1120 L290 1120Z" fill="#0A1424" />
      <path d="M292 1110 L788 1110 L788 1410 L292 1410Z" fill="#1E3048" />
      {Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={330 + ((i * 91) % 440)} cy={1150 + ((i * 53) % 220)} rx={50} ry={7} fill="#7FA6C8" opacity={0.35} />)}
      {/* cây gạo ngoài sân */}
      <path d="M716 1120 Q726 820 706 600 L748 590 Q760 840 780 1120Z M724 760 Q650 680 590 670 M736 680 Q780 600 790 560" fill="#060C18" stroke="#060C18" strokeWidth={12} />
      {has("coBoUot") && <g><Quang x={470} y={980} r={230} ry={360} c="#8FC0E8" k={0.6} /><NguoiNon x={480} y={1370} size={560} /></g>}
      {!tanh && <MuaRoi n={64} x0={296} x1={784} y0={404} y1={1400} k={0.75} />}
      {!tanh && Array.from({ length: 12 }).map((_, i) => { const t = ((f + i * 9) % 22) / 22; return <ellipse key={i} cx={320 + ((i * 137) % 440)} cy={1170 + ((i * 61) % 210)} rx={22 * t} ry={6 * t} fill="none" stroke="#CFE6F6" strokeWidth={3} opacity={1 - t} />; })}
      {/* đèn lồng hiên */}
      {[370, 710].map((x, i) => <g key={x} transform={`translate(${x} ${470 + Math.sin(f / 13 + i) * 4}) rotate(${Math.sin(f / 13 + i) * (tanh ? 2 : 9)})`}><line x1={0} y1={-60} x2={0} y2={-30} stroke="#060C18" strokeWidth={5} /><ellipse cx={0} cy={6} rx={32} ry={38} fill="#D8462E" stroke={LINE} strokeWidth={4} /><Glow x={0} y={6} r={150} k={0.8} /></g>)}
      {canh}
      {/* khung cửa, ngạch cao */}
      <path d="M262 1420 L262 380 L818 380 L818 1420 L782 1420 L782 418 L298 418 L298 1420Z" fill="#3A1A0E" stroke={LINE} strokeWidth={7} />
      <rect x={300} y={300} width={480} height={80} rx={8} fill="#7A1A12" stroke="#C8912E" strokeWidth={8} />
      {[380, 460, 540, 620, 700].map((x) => <path key={x} d={`M${x - 20} 324 h40 M${x} 314 v52 M${x - 18} 356 q18 -14 36 2`} stroke="#E8BE58" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      <rect x={250} y={1396} width={580} height={48} fill="#5A2A16" stroke={LINE} strokeWidth={6} />
      {/* nền gạch; nước rỉ vào */}
      <rect y={1440} width={W} height={480} fill="url(#cuNen)" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={540 + (i - 5.5) * 100} y1={1440} x2={540 + (i - 5.5) * 220} y2={1920} stroke="#1E0E08" strokeWidth={4} />)}
      {[1500, 1590, 1710, 1850].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#1E0E08" strokeWidth={4} />)}
      {nuoc > 0 && (
        <g>
          <path d={`M320 1440 Q${300 - nuoc * 60} ${1440 + nuoc * 130} ${420 - nuoc * 60} ${1440 + nuoc * 210} Q540 ${1440 + nuoc * 310} ${660 + nuoc * 60} ${1440 + nuoc * 200} Q${800 + nuoc * 50} ${1440 + nuoc * 120} 762 1440Z`} fill="#6FA4CC" opacity={0.62} />
          <path d={`M360 1440 Q${360 - nuoc * 40} ${1440 + nuoc * 100} ${450 - nuoc * 30} ${1440 + nuoc * 160}`} stroke="#E4F4FF" strokeWidth={7} fill="none" opacity={0.7} strokeLinecap="round" />
          <Gon y0={1450} y1={1440 + nuoc * 230} n={9} c="#F0FAFF" k={0.7} rong={380} />
        </g>
      )}
      {has("coBoNon") && (
        <g transform={`translate(800 1700) rotate(${24 + Math.sin(Math.min(f, 40) / 4) * 12 * Math.max(0, 1 - f / 40)})`}>
          <ellipse cx={0} cy={26} rx={140} ry={24} fill="#000" opacity={0.35} />
          <path d="M-136 20 Q-40 -60 0 -110 Q40 -60 136 20 Q0 60 -136 20Z" fill="#E1C68A" stroke={LINE} strokeWidth={5} />
          <path d="M-104 4 Q0 36 104 4 M-64 -30 Q0 -8 64 -30" stroke="#A8864A" strokeWidth={4} fill="none" />
        </g>
      )}
      {/* cột son, đế đèn dầu tiền cảnh: ánh nến từ ban hắt ra */}
      {[-30, 1000].map((x) => <g key={x}><rect x={x} y={0} width={112} height={1560} fill="url(#cuCot)" stroke={LINE} strokeWidth={6} /><path d={`M${x - 14} 1560 h140 l10 54 h-160Z`} fill="#5A5650" stroke={LINE} strokeWidth={5} /></g>)}
      <Glow x={60} y={1500} r={560} k={0.55} />
      <Glow x={1020} y={1500} r={560} k={0.55} />
      {!tanh && <rect width={W} height={H} fill="#8FC0E8" opacity={ch * 0.22} />}
      <ToiMep k={0.62} cy={54} />
    </g>
  );
};

/* ---------- BIỂN GIAO THỦY ----------
 * variants: chieu (chạng vạng, thuyền gác trên cát: đứng y≈1780) · ben (bến cá nắng, tàu xanh mới: người đứng mũi tàu x≈0.64 y≈980 size 420; người trên bến y≈1800)
 *   · bao (đêm bão, tàu xanh nghiêng không người) · xac (bờ biển xám, chiếu phủ kín: đứng sau chiếu y≈1560 size 640) · chim (dưới nước: người chìm, sợi chỉ đỏ) */
const TauCa: React.FC<{ x: number; y: number; s?: number; toi?: boolean; den?: boolean }> = ({ x, y, s = 1, toi, den }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} style={toi ? { filter: "brightness(0.5) saturate(0.8)" } : undefined}>
    <path d="M-60 -190 L-60 -330 L150 -330 L170 -190Z" fill="#F0EDE4" stroke={LINE} strokeWidth={6} />
    <rect x={-84} y={-354} width={280} height={30} rx={8} fill="#C8462E" stroke={LINE} strokeWidth={6} />
    {[-34, 42, 112].map((d) => <rect key={d} x={d} y={-300} width={50} height={58} rx={6} fill={den ? "#FFD890" : "#8FC4DC"} stroke={LINE} strokeWidth={5} />)}
    <path d="M60 -354 L60 -560 M60 -540 L-330 -190 M60 -540 L360 -200 M60 -470 L230 -420" stroke="#4A3A30" strokeWidth={7} fill="none" />
    <path d="M60 -556 L140 -530 L60 -502Z" fill="#D8281E" stroke={LINE} strokeWidth={4} />
    <path d="M84 -534 l5 12 l12 0 l-10 8 l4 12 l-11 -8 l-10 8 l3 -12 l-9 -8 l12 0Z" fill="#FFE060" />
    <path d="M-430 -232 Q-300 -160 -60 -176 L300 -180 L400 -226 Q392 -60 310 10 L-270 10 Q-390 -80 -430 -232Z" fill="#2F7AB8" stroke={LINE} strokeWidth={7} />
    <path d="M-418 -204 Q-300 -134 -60 -150 L306 -154 L396 -196" stroke="#FFFFFF" strokeWidth={14} fill="none" />
    <path d="M-330 -60 L340 -60 Q330 -20 310 10 L-270 10 Q-310 -20 -330 -60Z" fill="#B83A28" stroke={LINE} strokeWidth={5} />
    <g transform="translate(-340 -120)"><ellipse cx={0} cy={0} rx={34} ry={20} fill="#FFFFFF" stroke={LINE} strokeWidth={5} /><circle cx={-6} cy={0} r={11} fill={LINE} /></g>
    <text x={60} y={-92} textAnchor="middle" fontSize={50} fontWeight={800} fill="#FFFFFF" fontFamily="'Be Vietnam Pro', sans-serif" letterSpacing={4}>NĐ 2715</text>
    {[-220, -120, 220].map((d) => <g key={d}><circle cx={d} cy={-40} r={27} fill="none" stroke="#1A1A1E" strokeWidth={15} /></g>)}
  </g>
);
export const CoBoBien: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("chim"))
    return (
      <g>
        <defs><G id="biSau" s={[[0, "#3E7C9C"], [35, "#14405E"], [100, "#030A16"]]} /></defs>
        <rect width={W} height={H} fill="url(#biSau)" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${260 + i * 130 + Math.sin(f / 30 + i) * 20} -20 L${60 + i * 220} 1300 L${220 + i * 220} 1300 L${330 + i * 130} -20Z`} fill="#CFEFFF" opacity={0.09} />)}
        {/* đáy thuyền nhỏ lật phía trên */}
        <g transform={`translate(700 190) rotate(${16 + Math.sin(f / 22) * 4})`}><path d="M-230 -50 Q0 100 230 -50 Q0 -90 -230 -50Z" fill="#0E2434" stroke="#061019" strokeWidth={6} /><path d="M-150 -20 Q0 50 150 -20" stroke="#4A7A90" strokeWidth={5} fill="none" /></g>
        {/* cậu trai chìm chậm, tay với lên */}
        <g transform={`translate(${500 + Math.sin(f / 26) * 22} ${850 + f * 0.9}) rotate(${-16 + Math.sin(f / 30) * 6})`}>
          <Quang x={0} y={-160} r={340} c="#9AD4F4" k={0.45} />
          <Nguoi look={{ ...L_DOAN, skin: "#B8D0D8", shirt: "#4A7086" }} x={0} y={180} size={720} e="sad" p="wave" loc="brightness(0.72) saturate(0.7)" />
          <path d={`M168 -250 q${20 + Math.sin(f / 9) * 14} -30 ${8 + Math.sin(f / 7) * 12} -74`} stroke="#E8281E" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
        {Array.from({ length: 26 }).map((_, i) => { const t = ((f * (1.4 + (i % 3) * 0.5) + i * 61) % 900) / 900; return <circle key={i} cx={340 + ((i * 97) % 420) + Math.sin(f / 14 + i) * 18} cy={1100 - t * 1150} r={5 + (i % 4) * 5} fill="none" stroke="#DDF4FF" strokeWidth={3} opacity={0.6 * (1 - t)} />; })}
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 140 - 20} 1940 Q${i * 140 + Math.sin(f / 24 + i) * 50} ${1700 - (i % 3) * 60} ${i * 140 + 20 + Math.sin(f / 20 + i) * 70} ${1480 - (i % 4) * 50}`} stroke="#0A2A34" strokeWidth={24} fill="none" strokeLinecap="round" />)}
        <ToiMep k={0.8} cy={42} />
      </g>
    );
  if (has("bao")) {
    const ch = Math.max(0, Math.exp(-((f + 60) % 88) / 6));
    const nghieng = -19 + Math.sin(f / 17) * 8;
    return (
      <g>
        <defs>
          <G id="biBao" s={[[0, "#070B16"], [60, "#22344C"], [100, "#3A5468"]]} />
          <G id="biSong" s={[[0, "#35586E"], [100, "#060E1A"]]} />
        </defs>
        <rect width={W} height={H} fill="url(#biBao)" />
        {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={((i * 190 + f * 2.2) % 1500) - 200} cy={120 + (i % 4) * 110} rx={250} ry={90} fill={i % 2 ? "#141D30" : "#2A3A52"} opacity={0.8} />)}
        <rect width={W} height={900} fill="#CFE4FF" opacity={ch * 0.55} />
        <path d="M760 60 L690 300 L752 310 L640 560 L700 570 L610 800" stroke="#F4FAFF" strokeWidth={12} fill="none" opacity={ch > 0.12 ? 1 : 0} strokeLinejoin="round" />
        <path d="M692 300 L600 420 M640 560 L560 640" stroke="#DCEEFF" strokeWidth={6} fill="none" opacity={ch > 0.2 ? 1 : 0} />
        {/* sóng sau */}
        {[0, 1].map((r) => <path key={r} d={`M-100 ${930 + r * 70} ${Array.from({ length: 6 }).map((_, i) => `q${110} ${-170 - ((i + r) % 2) * 60 + Math.sin(f / 12 + i + r) * 30} 220 0`).join(" ")} L1240 1920 L-100 1920Z`} fill={r ? "#1E3A50" : "#2E5068"} stroke="#0A1420" strokeWidth={5} />)}
        <g transform={`translate(${530 + Math.sin(f / 20) * 26} ${1250 + Math.sin(f / 14) * 34}) rotate(${nghieng})`}>
          <TauCa x={0} y={0} s={1.08} toi />
          <Glow x={60} y={-420} r={120} k={0.5} />
          <path d="M-60 -200 L-190 60" stroke="#6A5A4A" strokeWidth={6} />
        </g>
        {/* sóng trước trùm lên mạn */}
        <path d={`M-100 1330 ${Array.from({ length: 5 }).map((_, i) => `q140 ${-250 - (i % 2) * 70 + Math.sin(f / 10 + i * 2) * 50} 270 0`).join(" ")} L1300 1920 L-100 1920Z`} fill="url(#biSong)" stroke="#0A1420" strokeWidth={6} />
        {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-60 + i * 270} ${1270 + Math.sin(f / 10 + i * 2) * 20} q70 -90 150 -40 q40 26 10 46 M${-20 + i * 270} 1300 q50 -40 90 -20`} stroke="#DCEEF6" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.85} />)}
        <path d={`M-100 1640 ${Array.from({ length: 4 }).map((_, i) => `q170 ${-190 + Math.sin(f / 9 + i * 3) * 50} 340 0`).join(" ")} L1300 1920 L-100 1920Z`} fill="#060E1A" opacity={0.9} />
        <MuaRoi n={120} k={0.65} xien={0.5} w={4} />
        <rect width={W} height={H} fill="#DCEEFF" opacity={ch * 0.12} />
        <ToiMep k={0.6} />
      </g>
    );
  }
  if (has("xac"))
    return (
      <g>
        <defs>
          <G id="biXam" s={[[0, "#7E8A92"], [100, "#C4C8C4"]]} />
          <G id="biCat" s={[[0, "#9A9488"], [100, "#6A6258"]]} />
        </defs>
        <rect width={W} height={900} fill="url(#biXam)" />
        {Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={((i * 260 + f * 0.5) % 1500) - 200} cy={160 + (i % 3) * 130} rx={280} ry={60} fill="#69757E" opacity={0.45} />)}
        {/* biển xám, sóng bạc đầu */}
        <rect y={780} width={W} height={380} fill="#6A7E88" />
        {[0, 1, 2, 3].map((r) => <path key={r} d={`M${-200 + ((f * (0.7 + r * 0.3)) % 180)} ${830 + r * 74} ${Array.from({ length: 9 }).map(() => "q45 -26 90 0 q45 18 90 0").join(" ")}`} stroke="#DDE4E6" strokeWidth={6 + r * 3} fill="none" opacity={0.75} />)}
        <path d={`M0 ${1130 + Math.sin(f / 30) * 14} Q270 ${1100 + Math.sin(f / 26) * 24} 540 1140 Q820 ${1180 + Math.sin(f / 28) * 20} 1080 1126 L1080 1920 L0 1920Z`} fill="url(#biCat)" />
        <path d={`M0 ${1130 + Math.sin(f / 30) * 14} Q270 ${1100 + Math.sin(f / 26) * 24} 540 1140 Q820 ${1180 + Math.sin(f / 28) * 20} 1080 1126`} stroke="#EEF2F2" strokeWidth={16} fill="none" />
        {/* tàu xanh mắc cạn đằng xa, phao, lưới rách, rong */}
        <g transform="rotate(-9 170 960)"><TauCa x={170} y={950} s={0.36} /></g>
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${(i * 89) % W} ${1230 + ((i * 131) % 640)} q18 -10 34 2 q14 10 34 -2`} stroke="#4A5240" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />)}
        {[[60, 1700], [1010, 1480]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r={36} fill="#D8683A" stroke={LINE} strokeWidth={5} /><path d={`M${x} ${y - 36} v72`} stroke="#F0E0C8" strokeWidth={11} /></g>)}
        {/* cái chiếu phủ kín */}
        <g transform="translate(540 1660)">
          <ellipse cx={0} cy={70} rx={430} ry={50} fill="#3A342C" opacity={0.45} />
          <path d="M-410 56 Q-420 -10 -340 -30 Q-260 -86 -180 -60 Q-60 -110 60 -70 Q200 -84 300 -44 Q410 -40 416 50 Q300 92 0 88 Q-300 92 -410 56Z" fill="#C8A868" stroke={LINE} strokeWidth={7} />
          {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-370 + i * 62} ${-22 - Math.sin((i / 12) * Math.PI) * 48} Q${-380 + i * 63} 30 ${-386 + i * 64} 74`} stroke="#9A7A40" strokeWidth={4} fill="none" />)}
          <path d="M-396 34 Q0 66 404 30 M-350 -20 Q0 -50 330 -30" stroke="#A83A28" strokeWidth={8} fill="none" opacity={0.75} />
          {[0, 1, 2, 3, 4, 5].map((i) => { const t = ((f + i * 14) % 80) / 80; return <circle key={i} cx={-380 + i * 150} cy={84 + t * 30} r={5 * (1 - t)} fill="#B8D0DC" />; })}
          {[-300, 280].map((d) => <ellipse key={d} cx={d} cy={-40} rx={42} ry={26} fill="#8A8880" stroke={LINE} strokeWidth={5} />)}
        </g>
        <Suong y={900} k={0.4} c="#E8ECEC" cao={80} />
        <ToiMep k={0.5} cy={60} />
      </g>
    );
  if (has("ben"))
    return (
      <g>
        <defs><G id="biTroi" s={[[0, "#5FB4E4"], [100, "#E4F4F4"]]} /><G id="biNuoc" s={[[0, "#8FD0DC"], [100, "#2E7A9A"]]} /></defs>
        <rect width={W} height={900} fill="url(#biTroi)" />
        <circle cx={190} cy={330} r={88} fill="#FFF4C8" /><Glow x={190} y={330} r={420} k={0.9} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${((i * 430 + f * 0.6) % 1500) - 260} ${300 + i * 110} q50 -60 120 -30 q60 -60 130 0 q80 -10 84 40 q-170 20 -334 -10Z`} fill="#FFFFFF" opacity={0.85} />)}
        <rect y={860} width={W} height={560} fill="url(#biNuoc)" />
        <Gon y0={880} y1={1400} n={30} c="#FFFFFF" k={0.7} />
        {[90, 330, 980].map((x, i) => <TauCa key={x} x={x} y={905} s={0.17 + i * 0.02} />)}
        <TauCa x={610} y={1330 + Math.sin(f / 24) * 8} s={1.24} />
        {/* băng vải, hoa mừng tàu mới */}
        <path d="M120 1082 Q330 1180 560 1120 Q760 1180 1080 1086" stroke="#E8402E" strokeWidth={11} fill="none" />
        {[200, 330, 450, 690, 820, 950].map((x, i) => <path key={x} d={`M${x - 20} ${1126 + (i % 2) * 12} l20 50 l20 -50Z`} fill={["#FFD84A", "#FFFFFF", "#3EA86A"][i % 3]} stroke={LINE} strokeWidth={3} />)}
        {/* bến bê tông, sọt cá, lưới, can dầu */}
        <path d="M0 1430 L1080 1390 L1080 1920 L0 1920Z" fill="#B8AE9C" stroke={LINE} strokeWidth={6} />
        {[1520, 1640, 1790].map((y) => <path key={y} d={`M0 ${y} L1080 ${y - 34}`} stroke="#948A7A" strokeWidth={5} />)}
        <g transform="translate(120 1540)"><ellipse cx={0} cy={0} rx={96} ry={30} fill="#8A6A3E" stroke={LINE} strokeWidth={5} /><path d="M-96 0 L-76 92 Q0 116 76 92 L96 0" fill="#B08A52" stroke={LINE} strokeWidth={5} />{[-50, -16, 22, 54].map((d, i) => <path key={d} d={`M${d - 30} ${-8 - (i % 2) * 10} q26 -24 52 0 l16 -12 v26 l-16 -10 q-26 20 -52 -4Z`} fill="#C8DCE4" stroke={LINE} strokeWidth={3} />)}</g>
        <g transform="translate(960 1560)"><path d="M-130 60 Q-120 -50 0 -60 Q120 -50 130 60Z" fill="#3E8A7A" stroke={LINE} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-110 + i * 26} 50 Q${-40 + i * 20} -20 ${40 + i * 26} 54`} stroke="#8FD0BC" strokeWidth={4} fill="none" />)}{[-80, 0, 80].map((d) => <circle key={d} cx={d} cy={44} r={15} fill="#F0A040" stroke={LINE} strokeWidth={3} />)}</g>
        {[0, 1, 2, 3].map((i) => { const x = ((f * 2.4 + i * 310) % 1300) - 100; const y = 430 + i * 70 + Math.sin(f / 14 + i) * 20; const v = Math.sin(f / 6 + i) * 16; return <path key={i} d={`M${x - 34} ${y - v} Q${x - 14} ${y - 12} ${x} ${y} Q${x + 14} ${y - 12} ${x + 34} ${y - v}`} stroke="#3A4450" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      </g>
    );
  // chạng vạng
  return (
    <g>
      <defs>
        <G id="biChieu" s={[[0, "#2A2A52"], [45, "#A8566A"], [80, "#F2A060"], [100, "#FFD890"]]} />
        <G id="biNc" s={[[0, "#F0B070"], [40, "#8A6A80"], [100, "#34406A"]]} />
        <G id="biCt" s={[[0, "#A8805A"], [100, "#3A2A2E"]]} />
      </defs>
      <rect width={W} height={900} fill="url(#biChieu)" />
      <circle cx={700} cy={850} r={104} fill="#FFE8A8" /><Glow x={700} y={850} r={620} k={1} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${((i * 390 + f * 0.4) % 1500) - 280} ${330 + i * 100} q120 -40 250 -8 q90 -30 190 10 q-210 34 -440 -2Z`} fill={i % 2 ? "#E87A5A" : "#5A3A62"} opacity={0.65} />)}
      <rect y={880} width={W} height={330} fill="url(#biNc)" />
      <Gon y0={890} y1={1190} n={30} c="#FFE8B8" k={0.85} cx={700} rong={420} />
      {[160, 440].map((x, i) => <g key={x} style={{ filter: "brightness(0.35)" }}><TauCa x={x} y={912} s={0.2 - i * 0.05} /></g>)}
      <path d={`M0 ${1190 + Math.sin(f / 26) * 8} Q300 1150 620 1196 Q860 1230 1080 1176 L1080 1920 L0 1920Z`} fill="url(#biCt)" />
      <path d={`M0 ${1190 + Math.sin(f / 26) * 8} Q300 1150 620 1196 Q860 1230 1080 1176`} stroke="#FFE4C0" strokeWidth={10} fill="none" opacity={0.8} />
      {/* ô ruộng muối hắt trời bên trái */}
      {[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 40} ${1290 + i * 96} L${430 + i * 30} ${1270 + i * 96} L${470 + i * 36} ${1346 + i * 100} L${-60 + i * 20} ${1370 + i * 100}Z`} fill={["#F0B488", "#C88A88", "#8A6A8A"][i]} stroke="#4A3438" strokeWidth={7} opacity={0.9} />)}
      {[[90, 1330], [300, 1318], [170, 1430], [390, 1520]].map(([x, y]) => <path key={x} d={`M${x - 48} ${y} Q${x} ${y - 82} ${x + 48} ${y}Z`} fill="#F8ECE4" stroke="#5A4448" strokeWidth={5} />)}
      {/* thuyền gác trên cát */}
      <g transform="rotate(-7 770 1500)" style={{ filter: "brightness(0.72)" }}><TauCa x={770} y={1500} s={0.82} /></g>
      <path d="M420 1520 Q760 1560 1080 1480 L1080 1560 L420 1580Z" fill="#4A3434" />
      {[560, 930].map((x) => <path key={x} d={`M${x} 1530 L${x - 30} 1600 M${x} 1530 L${x + 30} 1600`} stroke="#2E1E1C" strokeWidth={18} strokeLinecap="round" />)}
      <path d="M0 1800 Q300 1740 560 1800 Q800 1850 1080 1780 L1080 1920 L0 1920Z" fill="#241A22" />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i * 72} 1860 q${Math.sin(f / 20 + i) * 8} -50 ${(i % 3) * 12 - 12} -100`} stroke="#1A1218" strokeWidth={8} fill="none" strokeLinecap="round" />)}
      <ToiMep k={0.45} />
    </g>
  );
};

/* ---------- RUỘNG MUỐI trưa nắng (cào muối: đứng x≈0.44 y≈1680 size 720, hold; bé ngồi dưới nón x≈0.82 y≈1560) ---------- */
export const CoBoMuoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const keo = Math.sin(f / 22) * 46;
  return (
    <g>
      <defs><G id="muTroi" s={[[0, "#4AA8DC"], [100, "#F4F4E0"]]} /><G id="muO" s={[[0, "#E8F4F4"], [60, "#A8D4E0"], [100, "#7FB8CC"]]} /></defs>
      <rect width={W} height={800} fill="url(#muTroi)" />
      <circle cx={840} cy={300} r={80} fill="#FFFDE8" /><Glow x={840} y={300} r={640} k={1} />
      <path d="M0 790 Q200 760 420 780 Q700 750 1080 784 L1080 830 L0 830Z" fill="#5A9A8A" />
      {/* chòi, cối xay gió kéo nước */}
      <g transform="translate(180 800)"><path d="M-80 0 L-60 -120 L60 -120 L80 0Z" fill="#8A6A44" stroke={LINE} strokeWidth={5} /><path d="M-100 -110 L0 -200 L100 -110Z" fill="#B8944E" stroke={LINE} strokeWidth={5} /><rect x={-22} y={-80} width={44} height={80} fill="#3A2A1E" /></g>
      <g transform="translate(420 720)"><path d="M-14 100 L-5 -40 L5 -40 L14 100Z" fill="#6A5A48" stroke={LINE} strokeWidth={4} /><g transform={`translate(0 -44) rotate(${f * 2.2})`}>{[0, 90, 180, 270].map((r) => <path key={r} d="M0 0 L-8 -92 L26 -86 L8 0Z" fill="#F4EEE0" stroke={LINE} strokeWidth={4} transform={`rotate(${r})`} />)}<circle r={9} fill="#A83A28" stroke={LINE} strokeWidth={3} /></g></g>
      <rect y={826} width={W} height={1100} fill="#B09A78" />
      {/* ô ruộng, bờ đất */}
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => {
        const y = 850 + [0, 120, 300, 560][r];
        const h = [104, 160, 236, 420][r];
        const t0 = 1 + r * 0.22, t1 = 1 + (r + 1) * 0.24;
        const x = (k: number, t: number) => 540 + (k - 1.5) * 380 * t;
        return <path key={`${r}${c}`} d={`M${x(c, t0) + 9} ${y} L${x(c + 1, t0) - 9} ${y} L${x(c + 1, t1) - 12} ${y + h} L${x(c, t1) + 12} ${y + h}Z`} fill="url(#muO)" stroke="#7A6448" strokeWidth={8} />;
      }))}
      <Gon y0={870} y1={1880} n={40} c="#FFFFFF" k={0.8} />
      {/* đống muối trắng */}
      {[[120, 1030, 0.7], [330, 1010, 0.6], [760, 1030, 0.75], [980, 1010, 0.65], [940, 1290, 1.2], [90, 1330, 1.1]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <ellipse cx={0} cy={4} rx={116} ry={20} fill="#5A8A9A" opacity={0.4} />
          <path d="M-104 0 Q-50 -62 -14 -116 Q4 -134 22 -112 Q60 -50 104 0Z" fill="#FFFFFF" stroke={LINE} strokeWidth={5} />
          <path d="M22 -112 Q60 -50 104 0 L40 0 Q40 -60 22 -112Z" fill="#CFE0E8" />
        </g>
      ))}
      {/* cái cào gỗ dài kéo tới kéo lui trước người */}
      <g transform={`translate(${470 + keo} 1600)`}>
        <path d="M30 -260 L250 120" stroke="#8A6234" strokeWidth={17} strokeLinecap="round" /><path d="M30 -260 L250 120" stroke="#C8985A" strokeWidth={8} strokeLinecap="round" />
        <path d="M140 150 L356 84 L372 128 L156 196Z" fill="#A87844" stroke={LINE} strokeWidth={5} />
        <path d="M130 206 Q250 130 400 132 Q420 176 300 206 Q200 230 130 206Z" fill="#FFFFFF" stroke="#A8C0CC" strokeWidth={4} />
      </g>
      {/* quang gánh tiền cảnh */}
      <g transform="translate(150 1770)"><path d="M-120 -30 L120 -30 L92 90 L-92 90Z" fill="#A87C44" stroke={LINE} strokeWidth={6} /><path d="M-110 -30 Q0 -130 110 -30Z" fill="#FFFFFF" stroke={LINE} strokeWidth={5} /><path d="M-110 -30 Q0 -330 110 -30" stroke="#6A4A28" strokeWidth={7} fill="none" />{[10, 50].map((y) => <path key={y} d={`M${-108 + y * 0.3} ${y} H${108 - y * 0.3}`} stroke="#7A5628" strokeWidth={5} />)}</g>
      {!has("xam") && <rect width={W} height={H} fill="#FFF4D0" opacity={0.1 + Math.sin(f / 40) * 0.02} />}
    </g>
  );
};

/* ---------- TRONG NHÀ CHỊ THƯƠNG ----------
 * Bàn thờ giữa vách, ảnh anh Vịnh. Người đứng y≈1780 size 640; khách ngồi trường kỷ trái sit x≈0.2 y≈1640.
 * variants: ngay (ban ngày) · gio (ngày giỗ, mâm cơm) · dem (đêm, đèn dầu) · giuong (gian buồng: giường, màn, cửa sổ mưa; người ngồi sit x≈0.46 y≈1480 size 620) */
const AnhTho: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-160} width={240} height={310} rx={6} fill="#3A2014" stroke={LINE} strokeWidth={7} />
    <rect x={-104} y={-144} width={208} height={278} fill="none" stroke="#C8912E" strokeWidth={5} />
    <rect x={-94} y={-134} width={188} height={258} fill="#CBCFCC" />
    <path d="M-88 124 Q-86 34 -30 20 L30 20 Q86 34 88 124Z" fill="#5E6A74" stroke="#2E343A" strokeWidth={4} />
    <path d="M-24 22 L0 62 L24 22 L12 8 L-12 8Z" fill="#E8ECE8" stroke="#2E343A" strokeWidth={3} />
    <rect x={-15} y={-8} width={30} height={30} fill="#B8A898" />
    <path d="M-50 -58 Q-52 -4 0 8 Q52 -4 50 -58 Q40 -104 0 -104 Q-40 -104 -50 -58Z" fill="#CFC0AE" stroke="#2E343A" strokeWidth={4} />
    <path d="M-54 -50 Q-64 -120 0 -124 Q64 -120 54 -50 Q48 -88 20 -90 Q-20 -78 -54 -50Z" fill="#26242A" />
    <ellipse cx={-19} cy={-46} rx={5} ry={6} fill="#1E1C22" /><ellipse cx={19} cy={-46} rx={5} ry={6} fill="#1E1C22" />
    <path d="M-30 -62 q11 -7 22 0 M8 -62 q11 -7 22 0" stroke="#1E1C22" strokeWidth={5} fill="none" />
    <path d="M-15 -16 Q0 -6 15 -16" stroke="#7A4A44" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-94 -134 L-20 -134 L-94 20Z" fill="#FFFFFF" opacity={0.22} />
  </g>
);
export const CoBoNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem") || has("giuong");
  if (has("giuong"))
    return (
      <g>
        <defs><G id="ngTuong" s={[[0, "#141C30"], [100, "#2E3A50"]]} /><G id="ngMan" s={[[0, "#C8DCEC", 0.5], [100, "#C8DCEC", 0.16]]} /></defs>
        <rect width={W} height={H} fill="url(#ngTuong)" />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${40 + i * 110} ${240 + (i % 3) * 180} q22 14 50 4`} stroke="#1A2236" strokeWidth={6} fill="none" />)}
        {/* cửa sổ mưa, chớp xanh */}
        <rect x={620} y={330} width={360} height={440} fill="#3A5E80" stroke="#1A0E08" strokeWidth={20} />
        <path d="M630 660 Q720 560 800 640 Q890 560 970 650 L970 760 L630 760Z" fill="#0E1C2C" />
        <MuaRoi n={40} x0={632} x1={968} y0={342} y1={760} k={0.8} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={676 + i * 60} y={330} width={14} height={440} fill="#2A1810" />)}
        <path d="M640 800 L960 800 L1060 1920 L360 1920Z" fill="#8FC0E4" opacity={0.12} />
        {/* áo, nón treo vách; lịch */}
        <g transform="translate(170 520)"><path d="M-90 30 Q-30 -40 0 -80 Q30 -40 90 30 Q0 56 -90 30Z" fill="#9A8A64" stroke={LINE} strokeWidth={5} /></g>
        <g transform="translate(360 420)"><rect x={-70} y={-80} width={140} height={190} fill="#B8B4A8" stroke={LINE} strokeWidth={5} /><rect x={-70} y={-80} width={140} height={46} fill="#8A2A22" /><text x={0} y={66} textAnchor="middle" fontSize={90} fontWeight={800} fill="#3A1E1E" fontFamily="'Be Vietnam Pro', sans-serif">14</text></g>
        {/* giường, chiếu, gối */}
        <rect x={-20} y={1330} width={980} height={70} fill="#4A2A18" stroke={LINE} strokeWidth={6} />
        <path d="M20 1240 L920 1240 L980 1340 L-20 1340Z" fill="#9A8456" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={60 + i * 76} y1={1244} x2={30 + i * 82} y2={1336} stroke="#7A6438" strokeWidth={4} />)}
        <rect x={40} y={1180} width={220} height={84} rx={34} fill="#B8C0D0" stroke={LINE} strokeWidth={5} />
        {/* bé Tép ngủ, chăn */}
        <ellipse cx={700} cy={1196} rx={54} ry={50} fill="#C8B4A4" stroke={LINE} strokeWidth={5} /><path d="M648 1190 Q650 1136 706 1140 Q760 1146 752 1196 Q720 1160 648 1190Z" fill="#14121A" /><path d="M690 1204 q10 6 18 0 M722 1202 q8 6 16 0" stroke={LINE} strokeWidth={4} fill="none" />
        <path d="M600 1250 Q700 1180 900 1230 L960 1330 L560 1330Z" fill="#6A4A5E" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={650 + i * 78} cy={1280 + (i % 2) * 20} r={13} fill="#C89AA8" />)}
        <path d="M70 1400 L70 1620 M880 1400 L880 1620" stroke="#4A2A18" strokeWidth={34} />
        <rect y={1600} width={W} height={320} fill="#1A1E2C" />
        {[1660, 1760, 1880].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#10131E" strokeWidth={5} />)}
        <path d="M560 1700 q60 -18 120 0 l12 20 h-140Z M720 1730 q60 -18 120 0 l12 20 h-140Z" fill="#4A6A8A" stroke={LINE} strokeWidth={4} />
        {/* màn tuyn */}
        <path d={`M-10 250 L1000 250 Q${980 + Math.sin(f / 26) * 10} 800 ${1010 + Math.sin(f / 30) * 14} 1350 L${640 + Math.sin(f / 22) * 12} 1350 Q700 800 560 300 L300 300 Q200 800 ${160 + Math.sin(f / 24) * 12} 1350 L-10 1350Z`} fill="url(#ngMan)" stroke="#DCE8F2" strokeWidth={3} opacity={0.65} />
        {[40, 110, 700, 800, 900].map((x, i) => <path key={x} d={`M${x} 260 Q${x + (i < 2 ? -10 : 30)} 800 ${x + (i < 2 ? 10 : 20)} 1346`} stroke="#E4EEF6" strokeWidth={3} fill="none" opacity={0.4} />)}
        <path d="M-10 240 L1000 240" stroke="#8A9AAC" strokeWidth={6} />
        <Quang x={760} y={640} r={520} c="#8FC0E8" k={0.45} />
        <ToiMep k={0.75} />
      </g>
    );
  return (
    <g>
      <defs>
        <G id={`nhTuong${dem ? 1 : 0}`} s={dem ? [[0, "#22242E"], [100, "#4A3E34"]] : [[0, "#A8BCA8"], [100, "#D8D8B8"]]} />
        <G id={`nhNen${dem ? 1 : 0}`} s={dem ? [[0, "#3A2E28"], [100, "#16120F"]] : [[0, "#B8846A"], [100, "#7A4E3C"]]} />
      </defs>
      <rect width={W} height={H} fill={`url(#nhTuong${dem ? 1 : 0})`} />
      {/* mái ngói nhìn từ trong, xà */}
      <path d="M0 0 H1080 V230 L540 150 L0 230Z" fill={dem ? "#1A120E" : "#6A3A26"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 120} y1={0} x2={i * 120} y2={210} stroke="#2E1710" strokeWidth={10} />)}
      <rect x={0} y={222} width={W} height={26} fill="#4A2A18" stroke={LINE} strokeWidth={5} />
      <path d="M0 1010 H1080" stroke={dem ? "#2A2620" : "#8FA48A"} strokeWidth={9} />
      <rect y={1014} width={W} height={380} fill={dem ? "#2E2A2A" : "#8FB0A0"} opacity={0.7} />
      {/* vết ố, lưới và phao treo, nón */}
      {[[170, 420], [930, 600], [260, 900]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={86} ry={50} fill="#5A6A4A" opacity={0.16} />)}
      <g transform="translate(150 470)"><path d="M-110 -140 Q0 -90 110 -140 Q90 40 20 170 Q-20 190 -60 130 Q-110 10 -110 -140Z" fill="#2E7A6A" opacity={0.75} stroke={LINE} strokeWidth={4} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-100 + i * 36} -126 Q${-60 + i * 22} 20 ${-20 + i * 10} 160`} stroke="#8FD0BC" strokeWidth={3} fill="none" />)}{[-90, -30, 30, 90].map((d) => <circle key={d} cx={d} cy={-124 + Math.abs(d) * -0.1} r={16} fill="#F0A040" stroke={LINE} strokeWidth={4} />)}</g>
      {/* cửa sổ phải */}
      <rect x={850} y={430} width={200} height={300} fill={dem ? "#16263C" : "#CFEAF4"} stroke="#4A2A18" strokeWidth={16} />
      {[0, 1, 2].map((i) => <rect key={i} x={892 + i * 46} y={430} width={12} height={300} fill="#4A2A18" />)}
      {!dem && <path d="M850 740 L1050 740 L760 1900 L260 1900Z" fill="#FFF4C8" opacity={0.2} />}
      {/* bàn thờ chồng: hương án, ảnh, bát hương, đèn quả nhót */}
      <path d="M270 520 H810 V560 H270Z" fill="#8A2A1E" stroke={LINE} strokeWidth={5} /><path d="M290 560 Q300 640 350 600 Q400 660 450 600 Q500 660 540 600 Q590 660 640 600 Q690 660 730 600 Q780 640 790 560Z" fill="#C8382A" stroke={LINE} strokeWidth={4} />
      <AnhTho x={540} y={790} s={0.98} />
      <path d="M430 660 Q540 610 650 660" stroke="#141418" strokeWidth={22} fill="none" /><path d="M540 628 l-26 34 l26 -8 l26 8Z" fill="#141418" />
      <rect x={236} y={960} width={608} height={40} fill="#7A4426" stroke={LINE} strokeWidth={6} />
      <path d="M256 1000 H824 L812 1390 H268Z" fill="#5A2E18" stroke={LINE} strokeWidth={6} />
      {[0, 1, 2].map((i) => <g key={i}><rect x={292 + i * 170} y={1040} width={156} height={300} fill="#6E3C20" stroke="#2A120A" strokeWidth={6} /><path d={`M${318 + i * 170} 1190 q52 -90 104 0 q-52 90 -104 0Z`} fill="none" stroke="#B8803A" strokeWidth={6} /></g>)}
      <g transform="translate(540 960)"><path d="M-62 -66 H62 L48 0 H-48Z" fill="#E4E8E8" stroke={LINE} strokeWidth={5} /><path d="M-46 -38 q14 -14 30 0 q16 14 30 0 q16 -14 30 0" stroke="#3E6AA0" strokeWidth={5} fill="none" />{[-34, -22, -10, 2, 14, 26, 38].map((d, i) => <line key={d} x1={d} y1={-66} x2={d * 1.25} y2={-112 - (i % 3) * 12} stroke="#A83A28" strokeWidth={4} />)}{[-16, 0, 16].map((d) => <g key={d}><line x1={d * 0.6} y1={-66} x2={d} y2={-170} stroke="#C8462E" strokeWidth={5} /><circle cx={d} cy={-172} r={5} fill="#FFB050" /></g>)}</g>
      <KhoiHuong x={540} y={784} cao={360} k={dem ? 0.3 : 0.5} />
      {[310, 770].map((x) => <g key={x} transform={`translate(${x} 960)`}><path d="M-22 0 L-10 -40 L10 -40 L22 0Z" fill="#C8912E" stroke={LINE} strokeWidth={4} /><path d="M0 -40 Q-22 -74 0 -110 Q22 -74 0 -40Z" fill="#FF5A3A" stroke={LINE} strokeWidth={4} /><Glow x={0} y={-74} r={dem ? 230 : 110} k={dem ? 0.9 : 0.5} /></g>)}
      {[[410, 0], [670, 0]].map(([x]) => <g key={x} transform={`translate(${x} 960)`}><ellipse cx={0} cy={-12} rx={50} ry={12} fill="#E4E8E8" stroke={LINE} strokeWidth={3} />{[-22, 0, 22].map((d) => <circle key={d} cx={d} cy={-30} r={17} fill="#F0B040" stroke={LINE} strokeWidth={3} />)}</g>)}
      {/* nền, trường kỷ trái, bàn nước */}
      <rect y={1394} width={W} height={526} fill={`url(#nhNen${dem ? 1 : 0})`} />
      {[1460, 1560, 1690, 1840].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#00000033" strokeWidth={5} />)}
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={540 + (i - 4) * 120} y1={1394} x2={540 + (i - 4) * 250} y2={1920} stroke="#00000033" strokeWidth={5} />)}
      {has("gio") ? (
        <g transform="translate(560 1620)">
          <ellipse cx={0} cy={60} rx={330} ry={46} fill="#000" opacity={0.25} />
          <ellipse cx={0} cy={0} rx={310} ry={96} fill="#C8CCD0" stroke={LINE} strokeWidth={7} /><ellipse cx={0} cy={-8} rx={276} ry={78} fill="#A8AEB4" />
          {[[-170, -16, "#E8E0C8"], [-60, -44, "#8A4A28"], [70, -46, "#5A8A3E"], [176, -14, "#D8A040"], [0, 16, "#F4F0E4"], [-110, 34, "#C8502E"], [120, 34, "#E8D8A8"]].map(([x, y, c]) => <g key={`${x}`} transform={`translate(${x} ${y})`}><ellipse cx={0} cy={4} rx={54} ry={22} fill="#FFFFFF" stroke={LINE} strokeWidth={4} /><path d="M-40 0 Q0 -40 40 0 Q0 14 -40 0Z" fill={c as string} stroke={LINE} strokeWidth={3} /></g>)}
          <path d="M-250 34 l150 36 M-246 46 l150 36" stroke="#8A5A2E" strokeWidth={6} />
        </g>
      ) : (
        <g transform="translate(620 1640)">
          <path d="M-190 0 H190 L176 40 H-176Z" fill="#7A4426" stroke={LINE} strokeWidth={6} /><path d="M-160 40 V190 M160 40 V190" stroke="#5A2E18" strokeWidth={26} />
          <path d="M-70 -8 Q-80 -80 -20 -86 H14 Q66 -78 58 -8Z" fill="#E8ECEC" stroke={LINE} strokeWidth={5} /><path d="M58 -58 q40 -6 46 -32 M-72 -60 q-44 10 -24 42" stroke={LINE} strokeWidth={9} fill="none" /><path d="M-46 -44 q30 -20 60 0 q16 14 -20 20" stroke="#3E6AA0" strokeWidth={5} fill="none" />
          {[-140, 110, 150].map((d) => <path key={d} d={`M${d - 20} -32 h40 l-8 32 h-24Z`} fill="#F4F4EC" stroke={LINE} strokeWidth={4} />)}
        </g>
      )}
      {dem && <rect width={W} height={H} fill="#060A18" opacity={0.3} />}
      <ToiMep k={dem ? 0.75 : 0.4} />
    </g>
  );
};

/* ---------- NGƯỠNG CỬA NHÀ CHỊ THƯƠNG (từ trong nhà nhìn ra) ----------
 * Cửa mở x 250–830, ngưỡng y≈1420. Người trong nhà đứng y≈1860 size 620 ở x≈0.14 hoặc 0.86; bé Tép x≈0.2 y≈1800 size 480.
 * variants: ngoi (người ướt ngồi quay lưng trên ngưỡng) · lac (gần hơn, đầu chậm chậm lắc) · vung (không ai, vũng nước còn đó) · kho (mưa ngoài trời, ngưỡng khô cong) · sang (sáng, nắng) */
export const CoBoCuaNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sang = has("sang");
  return (
    <g>
      <defs>
        <G id={`nuTuong${sang ? 1 : 0}`} s={sang ? [[0, "#B8B498"], [100, "#8A8468"]] : [[0, "#171A26"], [100, "#33302E"]]} />
        <G id={`nuTroi${sang ? 1 : 0}`} s={sang ? [[0, "#9AD4EC"], [100, "#FFF0C8"]] : [[0, "#1E3656"], [60, "#4A7698"], [100, "#2A4A68"]]} />
        <G id={`nuNen${sang ? 1 : 0}`} s={sang ? [[0, "#C8A480"], [100, "#8A6448"]] : [[0, "#34424E"], [100, "#0E1118"]]} />
      </defs>
      <rect width={W} height={H} fill={`url(#nuTuong${sang ? 1 : 0})`} />
      <rect y={0} width={W} height={170} fill="#1A100C" /><rect y={150} width={W} height={34} fill="#4A2A18" stroke={LINE} strokeWidth={5} />
      {/* ngoài trời */}
      <rect x={244} y={330} width={592} height={1100} fill={`url(#nuTroi${sang ? 1 : 0})`} />
      {sang ? <g><circle cx={700} cy={520} r={62} fill="#FFF8DC" /><Glow x={700} y={520} r={420} k={1} /></g> : <Quang x={540} y={760} r={460} ry={560} c="#9ACAEE" k={0.6} />}
      <path d="M244 1010 Q320 960 400 1000 Q520 950 640 1000 Q740 960 836 1004 L836 1090 L244 1090Z" fill={sang ? "#6A9A6A" : "#12243A"} />
      {/* chuối, hàng rào, dây phơi lưới */}
      <path d="M330 1090 L340 780" stroke={sang ? "#6A8A4A" : "#0C1A28"} strokeWidth={34} />
      {[[-1, -60, 60], [1, -80, 30], [-1, -150, 0], [1, -160, -20], [1, -20, 80]].map(([d, a, b], i) => <path key={i} d={`M340 ${800 + i * 8} Q${340 + d * 90} ${780 + a} ${340 + d * 210} ${800 + b + Math.sin(f / 12 + i) * 8}`} stroke={sang ? "#5A9A4A" : "#0E2032"} strokeWidth={40} fill="none" strokeLinecap="round" />)}
      {has("giau") && <g><Quang x={620} y={900} r={190} ry={300} c="#CFE9FF" k={0.55} /><NguoiNon x={620} y={1170} size={380} /></g>}
      {Array.from({ length: 13 }).map((_, i) => <rect key={i} x={250 + i * 46} y={1010} width={20} height={130} rx={5} fill={sang ? "#A8844E" : "#14202E"} stroke={sang ? "#5A4020" : "#070D16"} strokeWidth={4} />)}
      <path d="M244 1050 H836 M244 1104 H836" stroke={sang ? "#8A6A3A" : "#0C1622"} strokeWidth={12} />
      <path d="M244 1130 L836 1130 L836 1430 L244 1430Z" fill={sang ? "#D8B88A" : "#2C4A66"} />
      {!sang && <g><MuaRoi n={76} x0={250} x1={830} y0={336} y1={1420} k={0.85} />{Array.from({ length: 12 }).map((_, i) => { const t = ((f + i * 7) % 20) / 20; return <ellipse key={i} cx={280 + ((i * 149) % 520)} cy={1170 + ((i * 47) % 220)} rx={26 * t} ry={7 * t} fill="none" stroke="#DCEFFC" strokeWidth={3} opacity={1 - t} />; })}</g>}
      {/* nước chảy từ mái hiên xuống */}
      {!sang && [280, 380, 470, 610, 700, 790].map((x, i) => <path key={x} d={`M${x} 336 V${1180 + (i % 3) * 60}`} stroke="#CFE6F6" strokeWidth={4} strokeDasharray="34 26" strokeDashoffset={-f * 34 - i * 17} opacity={0.5} />)}
      {/* khung cửa, cánh gỗ mở, ngưỡng */}
      <path d="M196 1440 V296 H884 V1440 H832 V346 H248 V1440Z" fill={sang ? "#8A5A34" : "#3A2418"} stroke={LINE} strokeWidth={7} />
      {[0, 1].map((k) => <g key={k} transform={k ? "translate(1080 0) scale(-1 1)" : undefined}><path d="M196 300 L60 262 L60 1560 L196 1440Z" fill={sang ? "#7A4A28" : "#2C1B12"} stroke={LINE} strokeWidth={7} /><path d="M176 350 L84 326 L84 860 L176 850Z M176 900 L84 912 L84 1480 L176 1396Z" fill="none" stroke="#1A0E08" strokeWidth={7} /></g>)}
      <path d="M196 1418 H884 L900 1474 H180Z" fill={sang ? "#9A9488" : "#6A6258"} stroke={LINE} strokeWidth={7} />
      {/* nền xi măng trong nhà: ánh trời hắt vào */}
      <path d="M0 1560 L180 1474 H900 L1080 1560 V1920 H0Z" fill={`url(#nuNen${sang ? 1 : 0})`} />
      <path d="M190 1474 H890 L1010 1920 H70Z" fill={sang ? "#FFF0C0" : "#8FC0E4"} opacity={sang ? 0.35 : 0.16} />
      {/* nón, áo tơi, chum gạo, dép */}
      <g transform="translate(990 700)"><path d="M-70 24 Q-24 -40 0 -76 Q24 -40 70 24 Q0 46 -70 24Z" fill={sang ? "#E1C68A" : "#6A5E44"} stroke={LINE} strokeWidth={5} /></g>
      <g transform="translate(980 1640)"><path d="M-84 0 Q-110 -110 -54 -170 H54 Q110 -110 84 0Z" fill={sang ? "#8A4A2A" : "#33221C"} stroke={LINE} strokeWidth={6} /><ellipse cx={0} cy={-170} rx={62} ry={17} fill={sang ? "#B8844A" : "#1E1512"} stroke={LINE} strokeWidth={5} /></g>
      <g transform="translate(110 1660)"><path d="M-44 0 q44 -26 92 0 l8 18 h-108Z M10 44 q44 -26 92 0 l8 18 h-108Z" fill={sang ? "#D85A7A" : "#5A3446"} stroke={LINE} strokeWidth={5} /></g>
      {has("kho") && <Glow x={60} y={1500} r={720} k={0.75} />}
      {has("kho") && <Glow x={1030} y={1500} r={620} k={0.55} />}
      <ToiMep k={sang ? 0.35 : 0.72} cy={52} />
    </g>
  );
};

/* ---------- NGOÀI GIẬU, ĐÊM MƯA: từ hiên nhà chị Thương nhìn ra ----------
 * variants: non (người đội nón sụp kín mặt đứng ngoài giậu) · lac (gần hơn, chậm chậm lắc đầu) · trong (mưa, ngoài giậu không còn ai) */
export const CoBoGiau: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const gan = has("lac");
  const co = has("non") || gan;
  return (
    <g transform={gan ? "translate(540 1060) scale(1.72) translate(-560 -960)" : undefined}>
      <defs>
        <G id="giTroi" s={[[0, "#0A1226"], [60, "#22405E"], [100, "#5A86A6"]]} />
        <G id="giSan" s={[[0, "#3A5266"], [50, "#1E2C3A"], [100, "#0A1018"]]} />
      </defs>
      <rect width={W} height={1200} fill="url(#giTroi)" />
      {[[200, 330, 330, 76], [720, 260, 380, 84], [980, 420, 260, 60]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x + Math.sin(f / 60 + i) * 14} cy={y} rx={rx} ry={ry} fill="#13213A" opacity={0.75} />)}
      <Quang x={560} y={960} r={620} ry={560} c="#CFE9FF" k={co ? 0.75 : 0.45} />
      {/* ruộng muối, xóm xa có đèn, phi lao */}
      <path d="M0 1010 Q150 960 320 996 Q520 950 700 990 Q900 955 1080 1000 V1060 H0Z" fill="#12263C" />
      {[130, 330, 830, 960].map((x, i) => <g key={x}><path d={`M${x - 30} 1010 l30 -26 l30 26 v26 h-60Z`} fill="#0C1828" /><circle cx={x} cy={1020} r={5} fill="#FFC86A" opacity={0.5 + Math.sin(f / 20 + i) * 0.3} /></g>)}
      <rect y={1040} width={W} height={170} fill="#34587A" /><Gon y0={1050} y1={1190} n={24} c="#E4F3FF" k={0.65} />
      {[70, 190, 900, 1010].map((x, i) => <g key={x} transform={`rotate(${Math.sin(f / 18 + i) * 2} ${x} 1180)`}><path d={`M${x} 1200 V${640 + (i % 2) * 90}`} stroke="#0A1420" strokeWidth={15} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${x - 88 + k * 13} ${1030 - k * 82 + (i % 2) * 30} Q${x} ${900 - k * 78 + (i % 2) * 30} ${x + 88 - k * 13} ${1030 - k * 82 + (i % 2) * 30} Q${x} ${980 - k * 80 + (i % 2) * 30} ${x - 88 + k * 13} ${1030 - k * 82 + (i % 2) * 30}Z`} fill="#0E1E30" />)}</g>)}
      {/* đường đất ngoài giậu */}
      <path d="M0 1190 H1080 V1400 H0Z" fill="#2A3E50" />{[[240, 1240, 120], [700, 1225, 150], [960, 1262, 90]].map(([x, y, rx]) => <ellipse key={x} cx={x} cy={y} rx={rx} ry={13} fill="#8FBBD8" opacity={0.5} />)}
      {co && <NguoiNon x={560} y={1440} size={760} lac={gan} />}
      <MuaRoi n={70} k={0.6} y1={1300} c="#CFE4F4" />
      {/* giậu: cọc tre, nẹp ngang, dây dâm bụt; hở một lối giữa có cánh cổng tre khép */}
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={6 + i * 50} y={1226 + (i % 3) * 12} width={20} height={250} rx={7} fill="#1A2A38" stroke="#070D16" strokeWidth={4} />)}
      <path d="M0 1292 H1080 M0 1398 H1080" stroke="#22364A" strokeWidth={19} /><path d="M0 1286 H1080" stroke="#8FB4D0" strokeWidth={4} opacity={0.6} />
      {Array.from({ length: 46 }).map((_, i) => { const x = (i * 97) % 1120 - 20; if (x > 380 && x < 740) return null; const y = 1236 + ((i * 41) % 190); return <g key={i} transform={`translate(${x} ${y + Math.sin(f / 16 + i) * 3}) rotate(${(i * 47) % 360})`}><path d="M0 0 Q26 -30 58 -8 Q36 22 0 0Z" fill={i % 3 ? "#16342E" : "#1E463A"} stroke="#081410" strokeWidth={3} /></g>; })}
      {[[120, 1270], [290, 1330], [850, 1262], [1000, 1340]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-17} rx={12} ry={18} fill="#7A2A36" stroke="#1A0A10" strokeWidth={3} transform={`rotate(${a})`} />)}<circle r={6} fill="#C8A04A" /></g>)}
      <g><path d="M392 1204 V1490 M728 1204 V1490" stroke="#0E1A26" strokeWidth={30} /><path d="M400 1262 H720 M400 1440 H720 M410 1440 L712 1262" stroke="#2C4258" strokeWidth={15} /></g>
      {/* sân trong: gạch ướt, chum, ánh đèn nhà hắt ra */}
      <path d="M0 1476 H1080 V1920 H0Z" fill="url(#giSan)" /><path d="M0 1478 H1080" stroke="#A8CCE4" strokeWidth={5} opacity={0.5} />
      {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={540 + (i - 5) * 120} y1={1480} x2={540 + (i - 5) * 220} y2={1920} stroke="#0A1018" strokeWidth={5} />)}{[1540, 1630, 1750].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#0A1018" strokeWidth={5} />)}
      <path d="M250 1920 L420 1560 H700 L860 1920Z" fill="#FFC070" opacity={0.2} />
      {[[540, 1590, 190, 26], [170, 1700, 150, 26], [900, 1660, 140, 24]].map(([x, y, rx, ry]) => <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} fill="#8FBBD8" opacity={0.4} />)}
      {Array.from({ length: 20 }).map((_, i) => { const t = ((f + i * 7) % 22) / 22; return <ellipse key={i} cx={(i * 211) % W} cy={1500 + ((i * 83) % 390)} rx={28 * t} ry={8 * t} fill="none" stroke="#DCEFFC" strokeWidth={3} opacity={1 - t} />; })}
      <g transform="translate(960 1760)"><path d="M-90 0 Q-120 -120 -58 -190 H58 Q120 -120 90 0Z" fill="#33221C" stroke={LINE} strokeWidth={7} /><ellipse cx={0} cy={-190} rx={68} ry={19} fill="#5A86A6" stroke={LINE} strokeWidth={6} /></g>
      {/* mép mái hiên, nước tranh chảy */}
      <path d="M-20 -20 H1100 V150 Q540 200 -20 150Z" fill="#1A100C" stroke={LINE} strokeWidth={7} />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${20 + i * 75} ${160 + Math.sin((i / 14) * Math.PI) * 20} V${1500 + ((i * 67) % 260)}`} stroke="#DCEFFC" strokeWidth={4} strokeDasharray="44 60" strokeDashoffset={-f * 36 - i * 31} opacity={0.4} />)}
      <rect x={-10} y={120} width={70} height={1800} fill="#2C1B12" stroke={LINE} strokeWidth={7} />
      <MuaRoi n={46} k={0.75} c="#E4F2FC" w={4} />
      <ToiMep k={0.62} cy={54} />
    </g>
  );
};

/* ---------- SÂN NHÀ CHỊ THƯƠNG, SÁNG ----------
 * Hiên và cửa bên phải (đứng cửa x≈0.8 y≈1560 size 560), sân gạch (đứng y≈1800 size 640), cổng mở ra ngõ bên trái (người đi xa x≈0.22 y≈1330 size 330). */
export const CoBoSan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <defs><G id="saTroi" s={[[0, "#7FC0DC"], [60, "#FBE4B8"], [100, "#FFD49A"]]} /><G id="saSan" s={[[0, "#D8A078"], [100, "#A8644A"]]} /></defs>
      <rect width={W} height={1100} fill="url(#saTroi)" />
      <circle cx={250} cy={620} r={84} fill="#FFF6D0" /><Glow x={250} y={620} r={620} k={1} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${((i * 460 + f * 0.4) % 1500) - 280} ${260 + i * 120} q60 -44 130 -14 q60 -36 130 8 q-120 26 -260 6Z`} fill="#FFFFFF" opacity={0.7} />)}
      {/* đồng muối, biển xa, phi lao */}
      <rect y={960} width={W} height={160} fill="#8FC4CC" /><Gon y0={970} y1={1100} n={18} c="#FFFFFF" k={0.7} cx={260} rong={600} />
      {[30, 120, 360, 450, 520].map((x, i) => <g key={x}><path d={`M${x} 1110 V${740 + (i % 3) * 50}`} stroke="#5A4430" strokeWidth={11} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x - 60 + k * 10} ${960 - k * 64 + (i % 3) * 30} Q${x + Math.sin(f / 22 + i) * 10} ${830 - k * 58 + (i % 3) * 30} ${x + 60 - k * 10} ${960 - k * 64 + (i % 3) * 30}Z`} fill={i % 2 ? "#4A7A54" : "#5E8E60"} />)}</g>)}
      {/* tường rào, cổng mở ra ngõ */}
      <rect x={0} y={1080} width={120} height={210} fill="#C8B090" stroke={LINE} strokeWidth={6} /><rect x={350} y={1080} width={260} height={210} fill="#C8B090" stroke={LINE} strokeWidth={6} />
      {[100, 340].map((x) => <g key={x}><rect x={x} y={990} width={44} height={310} fill="#B8986E" stroke={LINE} strokeWidth={6} /><path d={`M${x - 10} 990 h64 l-32 -34Z`} fill="#A85A3A" stroke={LINE} strokeWidth={5} /></g>)}
      <path d="M144 1120 H340 V1300 H144Z" fill="#E8CFA0" /><path d="M200 1120 L284 1120 L330 1300 L150 1300Z" fill="#D8B484" />
      <path d="M144 1060 L80 1030 V1330 L144 1296Z" fill="#4A7A94" stroke={LINE} strokeWidth={5} />
      {/* nhà: hiên, cửa, cột */}
      <path d="M560 640 L640 560 H1100 V700 H560Z" fill="#A8482E" stroke={LINE} strokeWidth={7} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${600 + i * 44} 700 q0 -90 ${40 - i * 3} -136`} stroke="#6A2416" strokeWidth={6} fill="none" />)}
      <path d="M560 700 q22 22 44 0 q22 22 44 0 q22 22 44 0 q22 22 44 0 q22 22 44 0 q22 22 44 0 q22 22 44 0 q22 22 44 0 q22 22 44 0 q22 22 44 0 q22 22 44 0 q22 22 44 0" fill="#8A3420" stroke={LINE} strokeWidth={4} />
      <path d="M480 1294 H660 V1620 H440Z" fill="url(#saSan)" />
      <rect x={640} y={712} width={460} height={800} fill="#E4D8AC" stroke={LINE} strokeWidth={6} />
      <rect x={640} y={1260} width={460} height={250} fill="#8FB0A0" />
      <rect x={760} y={850} width={230} height={664} fill="#2E2018" stroke="#6A3E22" strokeWidth={20} />
      <g transform="translate(880 1090) scale(0.4)" opacity={0.75}><rect x={-150} y={110} width={300} height={40} fill="#7A4426" />{!has("trong") && <AnhTho x={0} y={-40} />}<path d="M-50 110 l10 -60 h80 l10 60Z" fill="#E4E8E8" /></g>
      {[600, 1030].map((x) => <rect key={x} x={x} y={706} width={42} height={860} fill="#9A6A42" stroke={LINE} strokeWidth={6} />)}
      <path d="M540 1510 H1080 V1600 H500Z" fill="#B8AE9C" stroke={LINE} strokeWidth={6} />
      {/* dây phơi cá khô, lưới */}
      <path d="M360 900 Q480 940 620 880" stroke="#3A3430" strokeWidth={5} fill="none" />
      {[400, 450, 500, 550].map((x, i) => <path key={x} d={`M${x} ${918 - (i > 2 ? 12 : 0)} q-20 50 0 96 q20 -46 0 -96 M${x} ${1012 - (i > 2 ? 12 : 0)} l-14 22 h28Z`} fill="#C8B4A0" stroke={LINE} strokeWidth={4} transform={`rotate(${Math.sin(f / 18 + i) * 4} ${x} 918)`} />)}
      {/* sân gạch */}
      <path d="M0 1296 H540 L500 1600 H1080 V1920 H0Z" fill="url(#saSan)" />
      {[1380, 1480, 1600, 1740, 1880].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#7A4030" strokeWidth={4} opacity={0.6} />)}
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 100} y1={1296} x2={i * 150 - 180} y2={1920} stroke="#7A4030" strokeWidth={4} opacity={0.5} />)}
      {/* nong cá phơi, chum nước, gà con */}
      <g transform="translate(960 1770)"><ellipse cx={0} cy={0} rx={170} ry={54} fill="#B88A4A" stroke={LINE} strokeWidth={6} /><ellipse cx={0} cy={-6} rx={146} ry={42} fill="#D8B070" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-112 + (i % 5) * 50} ${-22 + Math.floor(i / 5) * 28} q18 -14 36 0 l10 -7 v14 l-10 -7 q-18 14 -36 0Z`} fill="#E4E8E8" stroke={LINE} strokeWidth={3} />)}</g>
      <g transform="translate(70 1640)"><path d="M-70 0 Q-100 -100 -46 -160 H46 Q100 -100 70 0Z" fill="#8A4A2A" stroke={LINE} strokeWidth={6} /><ellipse cx={0} cy={-160} rx={54} ry={15} fill="#4A90A8" stroke={LINE} strokeWidth={5} /></g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${410 + i * 58} ${1480 + (i % 2) * 26}) rotate(${Math.abs(Math.sin(f / 9 + i)) * 12})`}><ellipse cx={0} cy={0} rx={21} ry={17} fill="#FFD84A" stroke={LINE} strokeWidth={4} /><circle cx={18} cy={-14} r={11} fill="#FFD84A" stroke={LINE} strokeWidth={4} /><path d="M28 -14 l10 4 l-10 4Z" fill="#E8702E" /></g>)}
      <ToiMep k={0.35} />
    </g>
  );
};

/* ---------- NGHĨA ĐỊA NGOÀI BÃI ----------
 * Mộ ở giữa x≈0.56, bia y≈1180–1400. Người đứng trái x≈0.2 y≈1760 size 620; quỳ xa x≈0.84 y≈1560 size 460.
 * variants: dem (đêm, bia TRẦN VĂN VỊNH) · moi (nắng, bia đã nhổ, mộ đào mở, vải đỏ) · xe (nắng, xe khách đậu ở lối ra) · hoi (chữ trên bia nhòe trôi hết) */
export const CoBoNghiaDia: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const hoi = has("hoi") ? interpolate(f, [12, 78], [1, 0], kep) : 1;
  return (
    <g>
      <defs>
        <G id={`ndTroi${dem ? 1 : 0}`} s={dem ? [[0, "#0A1024"], [70, "#24405E"], [100, "#4A6E88"]] : [[0, "#5AB0DC"], [100, "#FBF0D0"]]} />
        <G id={`ndCat${dem ? 1 : 0}`} s={dem ? [[0, "#4A5A68"], [100, "#12181F"]] : [[0, "#F0D8A4"], [100, "#C89A62"]]} />
        <G id={`ndBia${dem ? 1 : 0}`} s={dem ? [[0, "#A8BCC8"], [100, "#56697A"]] : [[0, "#E4E4DC"], [100, "#A8A89C"]]} />
      </defs>
      <rect width={W} height={1000} fill={`url(#ndTroi${dem ? 1 : 0})`} />
      {dem ? <g><Quang x={250} y={370} r={420} c="#CFE8FA" k={0.8} /><circle cx={250} cy={370} r={84} fill="#EEF4EC" /></g> : <g><circle cx={830} cy={300} r={80} fill="#FFFBE4" /><Glow x={830} y={300} r={560} k={1} /></g>}
      {[0, 1, 2].map((i) => <path key={i} d={`M${((i * 440 + f * 0.6) % 1500) - 280} ${280 + i * 130} q80 -50 160 -14 q70 -40 150 10 q-150 28 -310 4Z`} fill={dem ? "#2A3E58" : "#FFFFFF"} opacity={0.7} />)}
      <rect y={900} width={W} height={130} fill={dem ? "#2A4A66" : "#6AB4C8"} /><Gon y0={905} y1={1010} n={18} c="#FFFFFF" k={dem ? 0.4 : 0.8} cx={dem ? 260 : 800} rong={700} />
      <path d="M0 1000 Q260 940 560 1000 Q840 950 1080 1010 V1920 H0Z" fill={`url(#ndCat${dem ? 1 : 0})`} />
      {/* hàng phi lao nghiêng gió */}
      {[40, 170, 900, 1010, 1070].map((x, i) => <g key={x} transform={`rotate(${4 + Math.sin(f / 28 + i) * 1.6} ${x} 1050)`}><path d={`M${x} 1060 V${430 + (i % 3) * 80}`} stroke={dem ? "#0C121C" : "#6A4E36"} strokeWidth={15} />{Array.from({ length: 6 }).map((_, k) => <path key={k} d={`M${x - 84 + k * 10} ${900 - k * 76 + (i % 3) * 40} Q${x + 10} ${750 - k * 70 + (i % 3) * 40} ${x + 92 - k * 10} ${890 - k * 76 + (i % 3) * 40} Q${x} ${860 - k * 74 + (i % 3) * 40} ${x - 84 + k * 10} ${900 - k * 76 + (i % 3) * 40}Z`} fill={dem ? (k % 2 ? "#0E1C28" : "#142636") : k % 2 ? "#4A7E56" : "#5E9464"} />)}</g>)}
      {/* mộ nhỏ xung quanh */}
      {[[170, 1170, 0.5], [350, 1110, 0.42], [840, 1130, 0.46], [980, 1230, 0.6]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-170 40 Q-120 -60 0 -66 Q120 -60 170 40Z" fill={dem ? "#3A4854" : "#D8B880"} stroke={LINE} strokeWidth={8} /><path d="M-50 -40 V-170 Q0 -216 50 -170 V-40Z" fill={`url(#ndBia${dem ? 1 : 0})`} stroke={LINE} strokeWidth={8} /><path d="M-26 -140 H26 M-26 -110 H26" stroke="#8A2A22" strokeWidth={7} opacity={0.7} /></g>)}
      {has("xe") && (
        <g transform="translate(700 1110)">
          <ellipse cx={10} cy={74} rx={330} ry={24} fill="#5A4A34" opacity={0.4} />
          <path d="M-300 -190 Q-300 -226 -262 -226 H280 Q318 -226 326 -186 L338 -50 V50 H-300Z" fill="#F0ECE0" stroke={LINE} strokeWidth={7} />
          <path d="M-300 -56 H338 V-10 H-300Z" fill="#D8462E" /><path d="M-300 -4 H338 V14 H-300Z" fill="#2E6AA8" />
          {[-270, -180, -90, 0, 90].map((x) => <rect key={x} x={x} y={-190} width={76} height={100} rx={8} fill="#8FC4D8" stroke={LINE} strokeWidth={5} />)}<path d="M190 -190 H296 L312 -84 H190Z" fill="#A8DCEC" stroke={LINE} strokeWidth={5} />
          <text x={-40} y={-22} textAnchor="middle" fontSize={34} fontWeight={800} fill="#FFFFFF" fontFamily="'Be Vietnam Pro', sans-serif">NAM ĐỊNH – NGHỆ AN</text>
          {[-200, 220].map((x) => <g key={x}><circle cx={x} cy={50} r={46} fill="#1E1E22" stroke={LINE} strokeWidth={5} /><circle cx={x} cy={50} r={20} fill="#B8BCC0" /></g>)}
        </g>
      )}
      {/* ngôi mộ chính */}
      {has("moi") || has("xe") ? (
        <g transform={has("xe") ? "translate(250 1560) scale(0.8)" : "translate(620 1530)"}>
          <path d="M-360 110 Q-300 -20 0 -34 Q300 -20 360 110 Q0 176 -360 110Z" fill="#D8AE72" stroke={LINE} strokeWidth={7} />
          <path d="M-210 60 Q-190 10 0 2 Q190 10 210 60 Q0 100 -210 60Z" fill="#4A2E20" stroke={LINE} strokeWidth={6} />
          <path d="M-360 100 Q-420 40 -330 14 Q-260 -30 -220 34 Q-270 90 -360 100Z" fill="#B88A54" stroke={LINE} strokeWidth={6} />
          <path d="M260 -190 L190 70" stroke="#8A6234" strokeWidth={16} /><path d="M166 50 L216 66 L196 130 Q164 130 150 104Z" fill="#8A98A4" stroke={LINE} strokeWidth={5} />
          <g transform="translate(300 60) rotate(74)"><path d="M-60 60 V-110 Q0 -164 60 -110 V60Z" fill="#B8B8AC" stroke={LINE} strokeWidth={6} /><path d="M-36 -60 H36 M-36 -20 H36" stroke="#8A2A22" strokeWidth={8} opacity={0.5} /><path d="M-44 -90 L48 40 M44 -96 L-44 40" stroke="#4A4A44" strokeWidth={7} opacity={0.6} /></g>
        </g>
      ) : (
        <g transform="translate(590 1420)">
          <ellipse cx={0} cy={150} rx={430} ry={60} fill="#000" opacity={0.3} />
          <path d="M-390 140 Q-320 -70 0 -90 Q320 -70 390 140 Q0 210 -390 140Z" fill={dem ? "#4E5E6C" : "#DDBB82"} stroke={LINE} strokeWidth={7} />
          {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${-340 + i * 40} ${100 - Math.sin((i / 17) * Math.PI) * 120} q${Math.sin(f / 16 + i) * 7} -34 ${(i % 3) * 9 - 9} -62`} stroke={dem ? "#22343E" : "#7A9A4A"} strokeWidth={8} fill="none" strokeLinecap="round" />)}
          <path d="M-170 60 V-380 Q0 -530 170 -380 V60Z" fill={`url(#ndBia${dem ? 1 : 0})`} stroke={LINE} strokeWidth={9} />
          <path d="M-142 36 V-366 Q0 -488 142 -366 V36Z" fill="none" stroke={dem ? "#3E5060" : "#7E7E74"} strokeWidth={6} />
          <g opacity={hoi} fill="#8E1E18" fontFamily="'Be Vietnam Pro', serif" fontWeight={800} textAnchor="middle">
            <text x={0} y={-300} fontSize={40}>PHẦN MỘ</text>
            <text x={0} y={-214} fontSize={48}>TRẦN VĂN</text><text x={0} y={-136} fontSize={76}>VỊNH</text>
            <text x={0} y={-66} fontSize={30}>mất ngày bão</text>
          </g>
          {has("hoi") && [-90, -40, 20, 70].map((d, i) => <path key={d} d={`M${d} ${-180 + i * 12} q${Math.sin(f / 9 + i) * 6} ${30 + (1 - hoi) * 80} 0 ${50 + (1 - hoi) * 150}`} stroke="#8E1E18" strokeWidth={8} fill="none" opacity={(1 - hoi) * 0.65} strokeLinecap="round" />)}
          <g transform="translate(0 96)"><path d="M-50 -50 H50 L40 10 H-40Z" fill="#DCE4E8" stroke={LINE} strokeWidth={6} />{[-20, 0, 20].map((d) => <g key={d}><line x1={d * 0.7} y1={-50} x2={d} y2={-150} stroke="#B83A28" strokeWidth={6} /><circle cx={d} cy={-152} r={6} fill="#FFB050" /></g>)}{dem && <Glow x={0} y={-150} r={190} k={0.8} />}</g>
        </g>
      )}
      {dem && <Suong y={1500} k={0.5} cao={90} n={5} />}
      {dem && <Suong y={1720} k={0.45} cao={120} n={4} seed={3} />}
      {/* tiền cảnh: muống biển hoa tím */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} transform={`translate(${40 + i * 170} ${1860 + (i % 2) * 24})`}><path d="M-90 20 Q0 -30 90 16" stroke={dem ? "#142028" : "#4A6A34"} strokeWidth={9} fill="none" />{[-56, 0, 52].map((d) => <path key={d} d={`M${d} 0 q-30 -30 0 -54 q30 24 0 54Z`} fill={dem ? "#1A2C36" : "#6A9A48"} stroke={LINE} strokeWidth={3} />)}<circle cx={24} cy={-36} r={20} fill={dem ? "#4A4468" : "#B87AC8"} stroke={LINE} strokeWidth={3} /></g>)}
      <ToiMep k={dem ? 0.65 : 0.35} />
    </g>
  );
};

/* ---------- ẢNH CẬN ---------- */
/* bàn tay xòe ngửa: gốc cổ tay (0,0), ngón hướng lên; s=1 dài ~420 */
const TayNgua: React.FC<{ x: number; y: number; r?: number; s?: number; lat?: boolean; da?: string; ao?: string; nhan?: boolean; children?: React.ReactNode }> = ({ x, y, r = 0, s = 1, lat, da = "#CFA684", ao = "#4A4650", nhan, children }) => {
  const ngon: [number, number, number, number][] = [[-84, -190, -116, -350], [-30, -214, -42, -400], [26, -212, 34, -388], [78, -190, 104, -330]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`}>
      <path d="M-90 60 L-104 420 H104 L90 60Z" fill={ao} stroke={LINE} strokeWidth={9} /><path d="M-94 96 H94" stroke="#00000044" strokeWidth={10} />
      {ngon.map(([a, b, c, d]) => <line key={a} x1={a} y1={b} x2={c} y2={d} stroke={LINE} strokeWidth={66} strokeLinecap="round" />)}
      <line x1={96} y1={-60} x2={176} y2={-176} stroke={LINE} strokeWidth={72} strokeLinecap="round" />
      <path d="M-74 70 Q-92 0 -124 -90 Q-130 -190 -96 -218 Q0 -260 96 -216 Q134 -170 118 -70 Q92 0 74 70Z" fill={da} stroke={LINE} strokeWidth={9} />
      {ngon.map(([a, b, c, d]) => <g key={a}><line x1={a} y1={b} x2={c} y2={d} stroke={da} strokeWidth={50} strokeLinecap="round" /><path d={`M${a * 1.02 - 20} ${(b + d) / 2 + 20} q20 10 40 0 M${c - 18} ${d + 46} q18 10 36 0`} stroke="#8A5E44" strokeWidth={5} fill="none" opacity={0.7} /></g>)}
      <line x1={96} y1={-60} x2={176} y2={-176} stroke={da} strokeWidth={56} strokeLinecap="round" />
      <path d="M-96 -96 Q-10 -150 96 -120 M-84 -40 Q0 -90 60 -10 M70 -150 Q20 -60 40 40" stroke="#8A5E44" strokeWidth={6} fill="none" opacity={0.75} strokeLinecap="round" />
      {nhan && <path d="M-66 20 q20 12 40 2 M-50 44 q24 10 50 0" stroke="#8A5E44" strokeWidth={5} fill="none" opacity={0.6} />}
      {children}
    </g>
  );
};
/* nắm tay nhìn nghiêng, ngón quặp: (0,0) giữa nắm; cánh tay đi về phía +x */
const TayNam: React.FC<{ x: number; y: number; r?: number; s?: number; lat?: boolean; da?: string; ao?: string }> = ({ x, y, r = 0, s = 1, lat, da = "#CFA684", ao = "#4A4650" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`}>
    <path d="M70 -74 L250 -96 V100 L70 78Z" fill={da} stroke={LINE} strokeWidth={9} />
    <path d="M200 -120 L620 -150 V160 L200 124Z" fill={ao} stroke={LINE} strokeWidth={9} /><path d="M226 -116 V120" stroke="#00000044" strokeWidth={10} />
    <path d="M100 -92 Q-40 -130 -96 -70 Q-124 0 -90 76 Q-20 116 100 86Z" fill={da} stroke={LINE} strokeWidth={9} />
    {[-56, -14, 28, 66].map((d, i) => <path key={d} d={`M-20 ${d - 20} Q-110 ${d - 30} -128 ${d} Q-116 ${d + 24} -30 ${d + 20}`} fill={da} stroke={LINE} strokeWidth={7} opacity={i < 4 ? 1 : 0} />)}
    <path d="M60 -80 Q-20 -130 -70 -92 Q-84 -66 -50 -56 Q0 -66 40 -30Z" fill={da} stroke={LINE} strokeWidth={8} />
    <path d="M130 -50 Q150 0 130 50" stroke="#8A5E44" strokeWidth={5} fill="none" opacity={0.6} />
  </g>
);
const VanGo: React.FC<{ c?: string; d?: string; y0?: number }> = ({ c = "#5A3420", d = "#3A1E10", y0 = 0 }) => (
  <g>
    <rect y={y0} width={W} height={H - y0} fill={c} />
    {Array.from({ length: 9 }).map((_, i) => <g key={i}><path d={`M0 ${y0 + 60 + i * 210} H${W}`} stroke={d} strokeWidth={8} /><path d={`M0 ${y0 + 150 + i * 210} Q300 ${y0 + 110 + i * 210} 560 ${y0 + 156 + i * 210} T1080 ${y0 + 140 + i * 210} M${120 + ((i * 237) % 700)} ${y0 + 110 + i * 210} q60 -30 120 0 q-60 30 -120 0Z`} stroke={d} strokeWidth={4} fill="none" opacity={0.6} /></g>)}
  </g>
);
const NenBanTho: React.FC<{ toi?: number }> = ({ toi = 0.35 }) => (
  <g>
    <defs><G id="ccVach" s={[[0, "#2E1A14"], [60, "#6A3E28"], [100, "#2A1510"]]} /></defs>
    <rect width={W} height={H} fill="url(#ccVach)" />
    <path d="M-20 60 H1100 V150 Q1010 320 900 170 Q800 340 690 170 Q590 340 480 170 Q380 340 270 170 Q170 340 60 170 L-20 150Z" fill="#A82A1E" stroke={LINE} strokeWidth={7} /><path d="M0 130 H1080" stroke="#E0B050" strokeWidth={11} />
    <rect width={W} height={H} fill="#080410" opacity={toi} />
  </g>
);

const CanBanTho: React.FC = () => (
  <g>
    <NenBanTho />
    <Quang x={540} y={760} r={700} c="#FFC890" k={0.5} />
    <AnhTho x={540} y={660} s={2.05} />
    <path d="M280 360 Q540 240 800 360" stroke="#101014" strokeWidth={46} fill="none" /><path d="M540 288 l-60 78 l60 -20 l60 20Z" fill="#101014" />
    <Nen x={130} y={1270} h={300} s={1.5} /><Nen x={950} y={1270} h={230} s={1.5} /><Glow x={130} y={780} r={420} k={1} /><Glow x={950} y={880} r={400} k={1} />
    <rect x={-20} y={1260} width={1120} height={60} fill="#8A4A28" stroke={LINE} strokeWidth={8} /><rect x={-20} y={1320} width={1120} height={620} fill="#4A2414" />
    <g transform="translate(540 1270)">
      <path d="M-190 -200 H190 L150 0 H-150Z" fill="#E0E8EC" stroke={LINE} strokeWidth={9} /><path d="M-150 -110 q44 -44 90 0 q48 44 96 0 q48 -44 96 0" stroke="#2E5E98" strokeWidth={13} fill="none" /><path d="M-190 -200 Q0 -164 190 -200 Q0 -240 -190 -200Z" fill="#A89878" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M${-160 + i * 9.7} ${-206 + (i % 3) * 8} l${(i - 17) * 1.6} ${-74 - ((i * 37) % 46)}`} stroke={i % 2 ? "#A83A28" : "#7A2A20"} strokeWidth={6} />)}
      {[-30, 0, 30].map((d) => <g key={d}><path d={`M${d * 0.8} -206 L${d} -440`} stroke="#C8462E" strokeWidth={9} /><circle cx={d} cy={-444} r={10} fill="#FFB050" /></g>)}
    </g>
    <KhoiHuong x={540} y={810} cao={640} k={0.5} />
    {/* ba cái bát giỗ */}
    {[230, 540, 850].map((x, i) => (
      <g key={x} transform={`translate(${x} 1640)`}>
        <ellipse cx={0} cy={92} rx={136} ry={22} fill="#000" opacity={0.4} />
        <path d="M-140 -50 Q-120 90 -50 90 H50 Q120 90 140 -50Z" fill="#F0F0E8" stroke={LINE} strokeWidth={8} /><ellipse cx={0} cy={-50} rx={140} ry={34} fill="#FFFFFF" stroke={LINE} strokeWidth={8} /><path d="M-112 -54 Q-60 -130 0 -126 Q60 -130 112 -54Z" fill="#FFFDF4" stroke={LINE} strokeWidth={6} /><path d="M-106 10 q52 26 104 4 q52 -22 108 -4" stroke="#2E5E98" strokeWidth={8} fill="none" />
        <path d={`M-12 -110 L${-26 - i * 4} -280 M14 -110 L${22 + i * 6} -286`} stroke="#8A4A24" strokeWidth={11} strokeLinecap="round" />
        {i < 2 && <path d={`M-70 -30 q30 14 20 50`} stroke="#8A8A80" strokeWidth={5} fill="none" opacity={0.7} />}
      </g>
    ))}
    <ToiMep k={0.65} />
  </g>
);

const CanDuiHuong: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [24, 60], [0, 1], { ...kep, easing: (v) => v * v * (3 - 2 * v) });
  const than = interpolate(f, [56, 90], [1, 0], kep);
  return (
    <g>
      <NenBanTho toi={0.45} />
      <Quang x={420} y={900} r={640} c="#FFB878" k={0.4} />
      <g opacity={0.55}><AnhTho x={800} y={560} s={1.4} /></g>
      <rect y={1330} width={W} height={60} fill="#8A4A28" stroke={LINE} strokeWidth={8} /><rect y={1390} width={W} height={540} fill="#4A2414" />
      {/* đĩa tàn */}
      <g transform="translate(400 1300)"><ellipse cx={0} cy={44} rx={270} ry={36} fill="#000" opacity={0.4} /><ellipse cx={0} cy={0} rx={260} ry={64} fill="#D8DEE0" stroke={LINE} strokeWidth={9} /><ellipse cx={0} cy={-6} rx={206} ry={42} fill="#8A8684" /><path d="M-120 -10 Q-40 -50 40 -30 Q120 -30 150 0 Q60 26 -120 -10Z" fill="#C8C4C0" />{[-110, -60, 90, 130].map((d, i) => <path key={d} d={`M${d} ${-6 + (i % 2) * 14} l${50 - i * 12} -22`} stroke="#7A2A20" strokeWidth={8} />)}</g>
      {/* ba nén hương chúc đầu xuống, tay bà Tơ */}
      <g transform={`translate(${620 - t * 60} ${760 + t * 216}) rotate(${-22 - t * 6})`}>
        {[-26, 0, 26].map((d) => <g key={d}><path d={`M${d * 0.5 + 40} -120 L${d - 140} 260`} stroke="#B83A28" strokeWidth={11} strokeLinecap="round" /><circle cx={d - 141} cy={264} r={12} fill="#FF8A30" opacity={than} /><Glow x={d - 141} y={264} r={80} k={than} /><circle cx={d - 141} cy={264} r={11} fill="#4A4240" opacity={1 - than} /></g>)}
        <TayNam x={70} y={-60} r={-16} s={1.05} />
      </g>
      {Array.from({ length: 7 }).map((_, i) => { const k = ((f + i * 12) % 84) / 84; return <ellipse key={i} cx={400 + Math.sin(f / 10 + i) * 50 + i * 6} cy={1250 - k * 620} rx={20 + k * 60} ry={24 + k * 46} fill="#C8CCD0" opacity={(1 - k) * 0.4 * (0.35 + t)} />; })}
      {t > 0.95 && Array.from({ length: 10 }).map((_, i) => { const k = Math.min(1, (f - 58 + i) / 26); return k > 0 && k < 1 ? <circle key={i} cx={400 + Math.cos(i * 1.3) * 130 * k} cy={1280 - Math.sin(i * 0.7 + 0.5) * 150 * k + k * k * 130} r={6 * (1 - k)} fill="#FFB050" /> : null; })}
      <ToiMep k={0.75} />
    </g>
  );
};

const CanSoNo: React.FC = () => {
  const f = useCurrentFrame();
  const dong = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7"];
  return (
    <g>
      <VanGo c="#6A4630" d="#4A2C1C" />
      <Glow x={180} y={260} r={900} k={0.9} />
      <g transform="rotate(-4 540 900)">
        <rect x={130} y={410} width={840} height={1060} fill="#000" opacity={0.35} transform="translate(18 22)" />
        <rect x={130} y={410} width={840} height={1060} fill="#F0E8D0" stroke={LINE} strokeWidth={8} /><path d="M250 410 V1470" stroke="#D86A5A" strokeWidth={5} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={140} y1={560 + i * 78} x2={960} y2={560 + i * 78} stroke="#A8C0CC" strokeWidth={4} />)}
        <text x={550} y={516} textAnchor="middle" fontSize={62} fontWeight={800} fill="#2A2A4A" fontFamily="'Be Vietnam Pro', sans-serif">NỢ TÀU ANH VỊNH</text>
        {dong.map((d, i) => {
          const k = interpolate(f, [12 + i * 9, 20 + i * 9], [0, 1], kep);
          return <g key={d}><text x={280} y={624 + i * 78} fontSize={46} fontWeight={600} fill="#2A3A6A" fontFamily="'Be Vietnam Pro', sans-serif">{d}</text><text x={930} y={624 + i * 78} textAnchor="end" fontSize={46} fontWeight={700} fill="#2A3A6A" fontFamily="'Be Vietnam Pro', sans-serif">5.000.000</text><path d={`M264 ${612 + i * 78} L${264 + 680 * k} ${604 + i * 78}`} stroke="#C8281E" strokeWidth={8} strokeLinecap="round" opacity={k > 0 ? 1 : 0} /></g>;
        })}
        <text x={280} y={1250} fontSize={50} fontWeight={800} fill="#B01E18" fontFamily="'Be Vietnam Pro', sans-serif">Đã trả: 180.000.000 đ</text>
        <path d="M276 1274 Q600 1294 880 1266" stroke="#B01E18" strokeWidth={8} fill="none" />
        <text x={280} y={1410} fontSize={42} fontWeight={600} fill="#5A5A6A" fontFamily="'Be Vietnam Pro', sans-serif">Người trả: Thương (vợ)</text>
      </g>
      {/* muối vương, tiền lẻ buộc chun, tay chai */}
      {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={60 + ((i * 173) % 980)} y={1500 + ((i * 97) % 340)} width={13} height={13} fill="#FFFFFF" transform={`rotate(${i * 31} ${60 + ((i * 173) % 980)} ${1500 + ((i * 97) % 340)})`} opacity={0.9} />)}
      <g transform="translate(240 1640) rotate(-12)">{[0, 1, 2].map((i) => <rect key={i} x={-150 + i * 8} y={-64 - i * 14} width={300} height={136} rx={5} fill={["#5E9A8A", "#C88A5A", "#8A6AA8"][i]} stroke={LINE} strokeWidth={6} />)}<rect x={-34} y={-98} width={26} height={176} fill="#D8A02E" stroke={LINE} strokeWidth={4} /></g>
      <TayNam x={880} y={1650} r={26} s={1.05} da="#B8835E" ao="#8A9AA4" />
      <path d="M790 1580 L884 1330" stroke="#2A4AA8" strokeWidth={22} strokeLinecap="round" /><path d="M874 1330 l18 -34 l4 40Z" fill={LINE} />
      <ToiMep k={0.55} />
    </g>
  );
};

const NenThem: React.FC<{ sang?: boolean; uot?: boolean }> = ({ sang, uot }) => (
  <g>
    <defs>
      <G id={`ttTroi${sang ? 1 : 0}`} s={sang ? [[0, "#A8D4E4"], [100, "#FFE8B8"]] : [[0, "#1A3250"], [100, "#4A7698"]]} />
      <G id={`ttBac${sang ? 1 : 0}`} s={sang ? [[0, "#D8CCB4"], [100, "#A89878"]] : [[0, "#4E6272"], [100, "#1E2A36"]]} />
    </defs>
    <rect width={W} height={700} fill={`url(#ttTroi${sang ? 1 : 0})`} />
    <path d="M0 560 Q200 470 420 540 Q640 460 860 530 Q980 490 1080 530 V700 H0Z" fill={sang ? "#7AA87A" : "#0E2034"} />
    <rect y={660} width={W} height={150} fill={sang ? "#D8A078" : "#24405A"} />
    <path d="M0 790 H1080 V1330 H0Z" fill={`url(#ttBac${sang ? 1 : 0})`} /><path d="M0 792 H1080" stroke={sang ? "#FFF6E0" : "#A8D0EC"} strokeWidth={9} opacity={0.8} />
    <path d="M0 1330 H1080 V1920 H0Z" fill={sang ? "#8A7A60" : "#121A24"} /><path d="M0 1330 H1080" stroke={LINE} strokeWidth={10} />
    {[[130, 900], [420, 1200], [760, 880], [960, 1150], [300, 1040]].map(([x, y]) => <path key={x} d={`M${x} ${y} q30 22 80 6 M${x + 40} ${y + 10} q-6 30 20 50`} stroke={sang ? "#8A7A60" : "#16202C"} strokeWidth={5} fill="none" opacity={0.7} />)}
    {uot && <g><path d="M120 1180 Q60 1060 260 980 Q480 860 760 930 Q1010 990 960 1160 Q860 1290 540 1280 Q220 1290 120 1180Z" fill={sang ? "#9AC0D0" : "#6FA8D0"} opacity={0.5} stroke="#E0F2FC" strokeWidth={5} /><Gon y0={980} y1={1260} n={10} c="#F4FBFF" k={0.7} rong={640} /></g>}
  </g>
);

/* vành nón sụp, nước chạy quanh vành, cằm khuất trong bóng tối */
const CanNonSup: React.FC = () => {
  const f = useCurrentFrame();
  const lay = Math.sin(f / 26) * 1.2;
  return (
    <g>
      <defs><G id="nsTroi" s={[[0, "#0C1830"], [60, "#34587A"], [100, "#16263A"]]} /><G id="nsNon" s={[[0, "#D8BC80"], [70, "#9A7E4A"], [100, "#5E4A28"]]} /><G id="nsAo" s={[[0, "#4A6274"], [100, "#1C2A36"]]} /></defs>
      <rect width={W} height={H} fill="url(#nsTroi)" /><Quang x={540} y={760} r={760} ry={900} c="#CFE9FF" k={0.6} />
      <MuaRoi n={60} k={0.5} c="#CFE4F4" />
      {/* vai áo ướt, cổ, cằm trong bóng nón */}
      <path d="M-20 1920 Q10 1440 300 1330 Q540 1270 780 1330 Q1070 1440 1100 1920Z" fill="url(#nsAo)" stroke={LINE} strokeWidth={12} /><path d="M410 1312 L540 1500 L670 1312" fill="#B8A896" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
      {[170, 300, 780, 910].map((x, i) => <path key={x} d={`M${x} ${1440 - (i % 3) * 20} Q${x + 20} 1660 ${x - 10} 1920`} stroke="#16222E" strokeWidth={12} fill="none" opacity={0.8} />)}<path d="M40 1700 Q90 1460 310 1350" stroke="#BFE0F4" strokeWidth={10} fill="none" opacity={0.8} strokeLinecap="round" />
      <path d="M318 1000 Q320 1280 540 1330 Q760 1280 762 1000Z" fill="#8E8074" stroke={LINE} strokeWidth={11} /><path d="M318 1000 Q330 1200 540 1236 Q750 1200 762 1000Z" fill="#0A0F18" opacity={0.82} />
      <path d="M500 1262 q40 18 80 0" stroke="#5E4A40" strokeWidth={7} fill="none" strokeLinecap="round" />
      {/* quai nón */}
      <path d="M332 1030 Q380 1300 540 1346 Q700 1300 748 1030" stroke="#7A3A34" strokeWidth={15} fill="none" />
      <g transform={`rotate(${lay} 540 600)`}>
        <path d="M-40 1010 Q250 560 500 270 Q540 226 580 270 Q830 560 1120 1010 Q540 1250 -40 1010Z" fill="url(#nsNon)" stroke={LINE} strokeWidth={13} strokeLinejoin="round" />
        {[0.2, 0.36, 0.52, 0.68, 0.84].map((t) => <path key={t} d={`M${540 - 570 * t} ${250 + 750 * t} Q540 ${250 + 750 * t + 220 * t} ${540 + 570 * t} ${250 + 750 * t}`} stroke="#6E5630" strokeWidth={7} fill="none" opacity={0.8} />)}
        {Array.from({ length: 15 }).map((_, i) => { const d = (i - 7) / 7; return <path key={i} d={`M${540 + d * 24} 262 Q${540 + d * 300} 640 ${540 + d * 560} ${1126 - d * d * 110}`} stroke="#7E663A" strokeWidth={4} fill="none" opacity={0.6} />; })}
        <path d="M30 960 Q280 570 506 296" stroke="#F4FAFF" strokeWidth={13} fill="none" opacity={0.6} strokeLinecap="round" />
        <path d="M-36 1014 Q540 1252 1116 1014" stroke="#3E2E16" strokeWidth={19} fill="none" />
        {/* nước chạy quanh vành rồi nhỏ xuống */}
        <path d="M-30 1020 Q540 1258 1110 1020" stroke="#DCF0FC" strokeWidth={8} fill="none" strokeDasharray="70 46" strokeDashoffset={-f * 5} opacity={0.85} />
      </g>
      {Array.from({ length: 13 }).map((_, i) => { const x = 40 + i * 83; const y = 1030 + 104 * (1 - ((x - 540) / 560) ** 2); const t = ((f * 1.25 + i * 29) % 52) / 52; return <g key={i}><path d={`M${x} ${y} v${24 + (i % 3) * 22}`} stroke="#E4F4FF" strokeWidth={7} strokeLinecap="round" opacity={0.75} /><path d={`M${x} ${y + 40 + t * t * 760} q-15 34 0 46 q15 -12 0 -46Z`} fill="#DDF2FF" stroke="#4A7A9A" strokeWidth={3} opacity={1 - t * 0.8} /></g>; })}
      <MuaRoi n={40} k={0.7} c="#EAF6FF" w={5} />
      <ToiMep k={0.72} />
    </g>
  );
};

/* bộ quần áo giấy (áo xanh, quần trắng) đã gấp */
const BoGiay: React.FC<{ uot?: boolean }> = ({ uot }) => (
  <g>
    <path d="M-290 100 L-250 -60 L250 -60 L290 100Z" fill={uot ? "#C4CCD0" : "#F0F0EA"} stroke={LINE} strokeWidth={8} /><path d="M-270 40 H270" stroke="#8A989E" strokeWidth={6} />
    <path d="M-262 30 L-230 -130 L-70 -150 L0 -100 L70 -150 L230 -130 L262 30Z" fill={uot ? "#2E6A9A" : "#4A9AD0"} stroke={LINE} strokeWidth={8} />
    <path d="M-70 -150 L0 -40 L70 -150 L30 -164 L0 -120 L-30 -164Z" fill={uot ? "#B8C8D0" : "#FFFFFF"} stroke={LINE} strokeWidth={7} />
    <path d="M0 -40 V28" stroke={LINE} strokeWidth={6} />{[-16, 10].map((d) => <circle key={d} cx={14} cy={d} r={7} fill="#F0D070" stroke={LINE} strokeWidth={3} />)}
    <path d="M-180 -130 L-150 24 M180 -130 L150 24" stroke="#1C4464" strokeWidth={7} />
    <path d="M-200 -40 h60 v52 h-60Z" fill="none" stroke="#1C4464" strokeWidth={6} />
    {["#E8C040", "#E8C040"].map((c, i) => <path key={i} d={`M${100 + i * 46} -66 q12 -16 26 0 q-12 16 -26 0Z`} fill={c} />)}
  </g>
);
const CanDotGiay: React.FC = () => {
  const f = useCurrentFrame();
  const c = Math.min(1, f / 150);
  return (
    <g>
      <defs><G id="dgDem" s={[[0, "#0C1426"], [100, "#2A2226"]]} /></defs>
      <rect width={W} height={H} fill="url(#dgDem)" />
      <path d="M0 620 H1080 V900 H0Z" fill="#1A1C28" /><path d="M120 620 V300 H420 V620Z" fill="#E8A850" opacity={0.35} />
      <rect y={880} width={W} height={1040} fill="#3A2A22" />{[980, 1120, 1300, 1540, 1800].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#1E1410" strokeWidth={7} />)}
      <Glow x={540} y={1040} r={1000} k={1.5} />
      <g transform={`translate(540 ${930 + c * 50}) rotate(${Math.sin(f / 14) * 1.5})`}><BoGiay /><path d={`M-290 100 Q-200 ${60 - c * 120} -80 ${80 - c * 90} Q60 ${40 - c * 130} 170 ${80 - c * 80} Q240 ${40 - c * 100} 290 100Z`} fill="#1A1210" /><path d={`M-290 100 Q-200 ${60 - c * 120} -80 ${80 - c * 90} Q60 ${40 - c * 130} 170 ${80 - c * 80} Q240 ${40 - c * 100} 290 100`} stroke="#FFB040" strokeWidth={12} fill="none" /></g>
      {Array.from({ length: 17 }).map((_, i) => { const x = 240 + i * 38; const h = 190 + Math.abs(Math.sin(f / 5 + i * 1.7)) * 260 * (1 - Math.abs(i - 8) / 11); return <path key={i} d={`M${x - 42} 1240 Q${x - 50 + Math.sin(f / 4 + i) * 20} ${1240 - h * 0.5} ${x + Math.sin(f / 6 + i) * 34} ${1240 - h} Q${x + 48} ${1240 - h * 0.5} ${x + 42} 1240Z`} fill={["#F2602A", "#FF9A30", "#FFD050"][i % 3]} opacity={0.82} />; })}
      <g transform="translate(540 1300)"><ellipse cx={0} cy={120} rx={400} ry={50} fill="#000" opacity={0.5} /><path d="M-390 -80 Q-350 110 -230 130 H230 Q350 110 390 -80Z" fill="#8A929A" stroke={LINE} strokeWidth={10} /><path d="M-390 -80 Q0 10 390 -80 Q0 -20 -390 -80Z" fill="#D8A060" stroke={LINE} strokeWidth={8} /><path d="M-340 0 Q0 80 340 0" stroke="#5A6068" strokeWidth={8} fill="none" /></g>
      {Array.from({ length: 24 }).map((_, i) => { const t = ((f * 1.5 + i * 29) % 170) / 170; return <path key={i} d={`M${280 + ((i * 83) % 540) + Math.sin(f / 12 + i) * 60} ${1150 - t * 1050} l14 -10 l10 14 l-16 8Z`} fill={t < 0.4 ? "#FFC860" : "#2A2020"} opacity={1 - t * 0.7} />; })}
      <TayNam x={930} y={1120} r={14} s={0.95} da="#C08A62" ao="#E0DCD0" />
      <path d="M840 1120 L690 1170" stroke="#A8844E" strokeWidth={17} strokeLinecap="round" />
      <ToiMep k={0.6} cy={58} />
    </g>
  );
};
const CanQuanAoGiay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenThem sang uot />
      <path d="M-40 -40 L420 -40 L820 1330 L120 1330Z" fill="#FFF8DC" opacity={0.28} />
      <ellipse cx={540} cy={1160} rx={370} ry={56} fill="#1E2A34" opacity={0.4} />
      <g transform="translate(540 1050) scale(1.18)"><BoGiay uot /><path d="M-230 -126 Q-120 -110 -80 -146" stroke="#8FC4E8" strokeWidth={9} fill="none" opacity={0.7} /><path d="M120 -130 Q190 -110 222 -60" stroke="#8FC4E8" strokeWidth={8} fill="none" opacity={0.7} /></g>
      {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${250 + ((i * 89) % 580)} ${930 + ((i * 47) % 200)} q-10 16 0 24 q10 -8 0 -24Z`} fill="#E4F6FF" stroke="#4A7A98" strokeWidth={3} />)}
      {[230, 440, 660, 850].map((x, i) => { const t = ((f * 1.2 + i * 19) % 56) / 56; return <path key={x} d={`M${x} ${1330 + t * t * 420} q-13 26 0 36 q13 -10 0 -36Z`} fill="#BFE4F8" stroke="#4A7A98" strokeWidth={3} opacity={1 - t * 0.5} />; })}
      {/* dép nhựa của bé Tép cạnh thềm */}
      <g transform="translate(900 1460) rotate(-10)"><path d="M-80 30 Q-90 -30 0 -36 Q110 -36 110 10 Q100 44 0 46 Q-70 50 -80 30Z" fill="#E86A8A" stroke={LINE} strokeWidth={7} /><path d="M-10 -34 Q30 -74 70 -32" stroke="#FFD0DC" strokeWidth={15} fill="none" /></g>
      <ToiMep k={0.4} />
    </g>
  );
};
/* tay áo giấy xắn lên hai nấc; sau lưng là ảnh thờ người chồng cao lớn */
const CanTayAo: React.FC = () => {
  const f = useCurrentFrame();
  const n1 = interpolate(f, [16, 40], [0, 1], kep), n2 = interpolate(f, [44, 68], [0, 1], kep);
  const tay = (lat: boolean) => (
    <g transform={lat ? "translate(1080 0) scale(-1 1)" : undefined}>
      {/* ống tay: từ vai xuống chéo */}
      <path d="M392 960 L300 1010 L120 1430 L292 1496 L430 1180Z" fill="#3E84B8" stroke={LINE} strokeWidth={10} strokeLinejoin="round" /><path d="M330 1040 L196 1380 M392 1080 L270 1410" stroke="#2A628C" strokeWidth={8} />
      <path d="M312 1020 L146 1410" stroke="#B4DCF4" strokeWidth={9} opacity={0.6} strokeLinecap="round" />
      {/* hai nấc xắn */}
      <g opacity={0.35 + n1 * 0.65}><path d="M92 1400 L300 1480 L276 1552 L64 1470Z" fill="#8FC4E4" stroke={LINE} strokeWidth={10} strokeLinejoin="round" /><path d="M86 1440 L284 1516" stroke="#3E84B8" strokeWidth={6} /></g>
      <g opacity={0.35 + n2 * 0.65}><path d="M116 1330 L326 1410 L302 1482 L90 1402Z" fill="#A8D6F0" stroke={LINE} strokeWidth={10} strokeLinejoin="round" /><path d="M110 1370 L310 1446" stroke="#3E84B8" strokeWidth={6} /></g>
    </g>
  );
  return (
    <g>
      <NenBanTho toi={0.12} />
      <path d="M-40 -40 L360 -40 L900 1920 L120 1920Z" fill="#FFF4CC" opacity={0.16} />
      <Quang x={540} y={520} r={560} c="#FFE0B0" k={0.45} />
      <AnhTho x={540} y={520} s={1.75} />
      <Nen x={150} y={880} h={180} s={1.3} tat /><Nen x={930} y={880} h={150} s={1.3} tat />
      <rect y={870} width={W} height={40} fill="#A8643A" stroke={LINE} strokeWidth={7} /><path d="M0 910 H1080 V1920 H0Z" fill="#7A4426" />{[1060, 1260, 1480, 1720].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#4E2814" strokeWidth={6} />)}
      <ellipse cx={540} cy={1590} rx={430} ry={50} fill="#000" opacity={0.28} />
      {/* thân áo giấy ướt trải trên mặt tủ */}
      <path d="M380 950 L470 926 L540 980 L610 926 L700 950 L740 1560 Q540 1600 340 1560Z" fill="#3A7CB0" stroke={LINE} strokeWidth={10} strokeLinejoin="round" /><path d="M470 926 L540 1090 L610 926 L576 908 L540 960 L504 908Z" fill="#DCE8EE" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /><path d="M540 1090 V1576" stroke={LINE} strokeWidth={7} />{[1150, 1270, 1390, 1500].map((y) => <circle key={y} cx={558} cy={y} r={10} fill="#F0D070" stroke={LINE} strokeWidth={4} />)}
      <path d="M600 1180 h92 v90 h-92Z" fill="none" stroke="#1E4E74" strokeWidth={7} /><path d="M414 990 Q396 1280 372 1530" stroke="#B4DCF4" strokeWidth={9} fill="none" opacity={0.6} />
      {tay(false)}{tay(true)}
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${360 + ((i * 89) % 370)} ${1110 + ((i * 131) % 420)} q-10 18 0 26 q10 -8 0 -26Z`} fill="#E4F6FF" stroke="#4A7A98" strokeWidth={3} />)}
      {/* vạch chỉ hai nấc */}
      <g opacity={interpolate(f, [70, 86], [0, 1], kep)} stroke="#E03A2A" strokeWidth={9} fill="none" strokeLinecap="round"><path d="M44 1330 q-26 60 -20 130 M1036 1330 q26 60 20 130" /><path d="M24 1460 l-14 -22 M24 1460 l20 -16 M1056 1460 l14 -22 M1056 1460 l-20 -16" /></g>
      <ToiMep k={0.5} />
    </g>
  );
};

const CanMamLe: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenBanTho toi={0.3} />
      <Nen x={120} y={860} h={280} s={1.4} /><Nen x={960} y={860} h={340} s={1.4} /><Glow x={120} y={420} r={460} k={1.1} /><Glow x={960} y={340} r={480} k={1.1} />
      <path d="M-20 840 H1100 V1920 H-20Z" fill="#8A1E16" stroke={LINE} strokeWidth={9} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-10 + i * 170} 1900 q46 -130 88 -60 q36 -70 82 60`} stroke="#D8A040" strokeWidth={8} fill="none" opacity={0.65} />)}
      <Quang x={540} y={1060} r={700} c="#D4EEFF" k={0.55} />
      {/* mâm bạc tròn */}
      <ellipse cx={540} cy={1330} rx={500} ry={210} fill="#000" opacity={0.35} /><ellipse cx={540} cy={1280} rx={490} ry={226} fill="#B8C8D2" stroke={LINE} strokeWidth={10} /><ellipse cx={540} cy={1264} rx={446} ry={194} fill="#E4EEF3" stroke="#8FA4B2" strokeWidth={7} />
      {/* thuyền giấy */}
      <g transform={`translate(540 ${1010 + Math.sin(f / 24) * 5}) rotate(${Math.sin(f / 30) * 1.6})`}><ThuyenGiay x={0} y={0} s={2.3} /></g>
      {/* quạt trắng xòe */}
      <g transform="translate(276 1360) rotate(-12)">{Array.from({ length: 9 }).map((_, i) => { const a = -64 + i * 16; return <path key={i} d="M0 0 L-22 -232 Q0 -252 22 -232Z" fill={i % 2 ? "#FFFFFF" : "#EAF2F6"} stroke={LINE} strokeWidth={5} transform={`rotate(${a})`} />; })}{Array.from({ length: 5 }).map((_, i) => <path key={i} d="M-9 -170 q9 -14 18 0 q-9 14 -18 0Z" fill="#8FC0DC" transform={`rotate(${-48 + i * 24})`} />)}<circle r={17} fill="#C8912E" stroke={LINE} strokeWidth={5} /><path d={`M0 12 q${Math.sin(f / 14) * 8} 40 -8 74`} stroke="#C8281E" strokeWidth={9} fill="none" /></g>
      {/* gương tròn */}
      <g transform="translate(800 1250)"><path d="M-22 110 L-16 200 H16 L22 110Z" fill="#C8912E" stroke={LINE} strokeWidth={6} /><circle r={128} fill="url(#cbGuong)" stroke="#C8912E" strokeWidth={24} /><circle r={141} fill="none" stroke={LINE} strokeWidth={5} /><defs><G id="cbGuong" s={[[0, "#F4FCFF"], [100, "#7FB8D4"]]} /></defs><path d="M-70 -50 L30 70 M-24 -84 L80 36" stroke="#FFFFFF" strokeWidth={15} opacity={0.75} /></g>
      {/* lược sừng */}
      <g transform="translate(540 1400) rotate(-7)"><path d="M-130 -30 Q0 -84 130 -30 V0 H-130Z" fill="#E8DCC0" stroke={LINE} strokeWidth={7} />{Array.from({ length: 17 }).map((_, i) => <rect key={i} x={-126 + i * 15} y={0} width={8} height={56} rx={4} fill="#D8C8A0" stroke={LINE} strokeWidth={2.5} />)}<path d="M-60 -32 q30 -22 60 -6 q30 -16 60 6" stroke="#8FB4CC" strokeWidth={6} fill="none" /></g>
      {/* hoa sen trắng rải */}
      {[[110, 1600, 1.1], [960, 1640, 1.2], [540, 1700, 0.9]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>{[-60, -32, 0, 32, 60].map((r) => <path key={r} d="M0 20 Q-30 -40 0 -100 Q30 -40 0 20Z" fill="#FFFFFF" stroke="#7F98A8" strokeWidth={5} transform={`rotate(${r})`} />)}<circle cy={4} r={17} fill="#F0D070" stroke={LINE} strokeWidth={4} /></g>)}
      <KhoiHuong x={540} y={700} cao={620} k={0.35} />
      <ToiMep k={0.55} />
    </g>
  );
};

const CanMaiCheo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><G id="mcNen" s={[[0, "#10182A"], [50, "#3A2A22"], [100, "#1A1210"]]} /><G id="mcCheo" ngang s={[[0, "#FFFFFF"], [60, "#E4EEF4"], [100, "#9DB8CA"]]} /></defs>
      <rect width={W} height={H} fill="url(#mcNen)" />
      {/* nến xa mờ */}
      {[120, 250, 820, 960].map((x, i) => <g key={x}><rect x={x - 14} y={620 + (i % 2) * 40} width={28} height={150} fill="#E8D8B0" opacity={0.7} /><Glow x={x} y={600 + (i % 2) * 40} r={240} k={1} /></g>)}
      <path d="M-20 1100 H1100 V1920 H-20Z" fill="#A87E42" />{Array.from({ length: 19 }).map((_, i) => <path key={i} d={`M${540 + (i - 9) * 56} 1100 L${540 + (i - 9) * 150} 1920`} stroke="#7A5626" strokeWidth={8} />)}{[1150, 1230, 1340, 1490, 1680].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#7A5626" strokeWidth={4} opacity={0.7} />)}<path d="M-20 1130 H1100" stroke="#B03A24" strokeWidth={18} />
      {/* tà áo trắng bên cạnh */}
      <path d={`M760 -20 Q${720 + Math.sin(f / 24) * 14} 600 ${680 + Math.sin(f / 20) * 22} 1290 Q860 1370 1100 1300 V-20Z`} fill="#F0F6FA" stroke={LINE} strokeWidth={10} />{[820, 910, 1010].map((x, i) => <path key={x} d={`M${x} 0 Q${x - 26} 640 ${x - 50 + i * 22} 1300`} stroke="#A9C3D4" strokeWidth={9} fill="none" />)}<path d={`M${692 + Math.sin(f / 20) * 22} 1210 Q880 1290 1090 1220`} stroke="#8FB4CC" strokeWidth={20} fill="none" />
      <Quang x={420} y={980} r={720} c="#CDEBFF" k={0.7} />
      {/* vũng nước soi */}
      <ellipse cx={410} cy={1420} rx={400} ry={130} fill="#2A5478" opacity={0.85} stroke="#DDF2FF" strokeWidth={6} /><path d="M330 1330 Q300 1440 350 1520 H470 Q510 1430 480 1330Z" fill="#DCEBF4" opacity={0.3} />
      <VongNuoc x={410} y={1420} r={390} k={1} v={54} n={4} det={0.33} />
      {/* mái chèo */}
      <g transform={`rotate(${4 + Math.sin(f / 34) * 1.2} 420 0)`}>
        <rect x={388} y={-40} width={64} height={700} fill="url(#mcCheo)" stroke={LINE} strokeWidth={9} />{[180, 216, 480, 516].map((y) => <rect key={y} x={388} y={y} width={64} height={18} fill="#6FA4C4" />)}
        <path d="M388 640 Q266 760 284 1080 Q300 1290 420 1316 Q540 1290 556 1080 Q574 760 452 640Z" fill="url(#mcCheo)" stroke={LINE} strokeWidth={10} />
        <path d="M420 690 V1250 M318 850 Q420 900 522 850 M306 960 Q420 1010 534 960" stroke="#A9C3D4" strokeWidth={9} fill="none" /><path d="M318 1080 q34 -44 68 0 q34 44 68 0 q34 -44 68 0" stroke="#6FA4C4" strokeWidth={10} fill="none" />
        {Array.from({ length: 9 }).map((_, i) => { const t = ((f * 0.7 + i * 31) % 120) / 120; return <path key={i} d={`M${310 + ((i * 67) % 210)} ${760 + t * 470} q-12 26 0 36 q12 -10 0 -36Z`} fill="#BFE4FA" stroke="#4A7A9A" strokeWidth={3} />; })}
      </g>
      {[[400, 0], [350, 22], [460, 40]].map(([x, p]) => { const t = ((f * 1.2 + p) % 54) / 54; return <path key={x} d={`M${x} ${1306 + t * t * 110} q-19 38 0 52 q19 -14 0 -52Z`} fill="#E4F6FF" stroke="#4A7A9A" strokeWidth={4} opacity={t > 0.94 ? 0 : 1} />; })}
      <ToiMep k={0.65} />
    </g>
  );
};

const CanDongHo: React.FC<{ gio: number; phut: number; dap?: boolean }> = ({ gio, phut, dap }) => {
  const f = useCurrentFrame();
  const lac = Math.sin(f / 9.5) * 13;
  const pm = phut + f / 1800;
  const rung = dap && f % 36 < 10 ? Math.sin(f * 2.6) * 5 : 0;
  return (
    <g>
      <defs><G id="dhVach" s={[[0, "#241410"], [50, "#5E3A26"], [100, "#1E100C"]]} /><G id="dhGo" ngang s={[[0, "#4A2010"], [50, "#8E4C26"], [100, "#3E1A0C"]]} /></defs>
      <rect width={W} height={H} fill="url(#dhVach)" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 240 + 60} 0 V1920`} stroke="#170A07" strokeWidth={9} />)}
      <Glow x={160} y={1660} r={900} k={1.1} /><Quang x={960} y={260} r={520} c="#8FC0E8" k={0.45} />
      <path d="M660 330 L980 330 L1080 1600 L800 1600Z" fill="#000" opacity={0.28} />
      <g transform={`translate(${540 + rung} 860)`}>
        <path d="M-300 -470 L0 -640 L300 -470 L270 -430 H-270Z" fill="url(#dhGo)" stroke={LINE} strokeWidth={11} /><circle cx={0} cy={-530} r={30} fill="#D8A848" stroke={LINE} strokeWidth={6} />
        <rect x={-270} y={-440} width={540} height={1120} rx={14} fill="url(#dhGo)" stroke={LINE} strokeWidth={12} /><path d="M-250 680 H250 L190 760 H-190Z" fill="url(#dhGo)" stroke={LINE} strokeWidth={11} />
        <circle cx={0} cy={-170} r={226} fill="#F4ECD4" stroke="#C8912E" strokeWidth={24} /><circle cx={0} cy={-170} r={240} fill="none" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 60 }).map((_, i) => <line key={i} x1={0} y1={-206} x2={0} y2={i % 5 ? -196 : -184} stroke={LINE} strokeWidth={i % 5 ? 4 : 10} transform={`translate(0 -170) rotate(${i * 6})`} />)}
        {Array.from({ length: 12 }).map((_, i) => { const a = ((i + 1) * Math.PI) / 6; return <text key={i} x={Math.sin(a) * 152} y={-170 - Math.cos(a) * 152 + 18} textAnchor="middle" fontSize={50} fontWeight={800} fill="#2A1E1A" fontFamily="'Be Vietnam Pro', serif">{i + 1}</text>; })}
        <g transform="translate(0 -170)"><path d="M-11 22 L-7 -112 L0 -134 L7 -112 L11 22Z" fill="#2A1E1A" transform={`rotate(${((gio % 12) + pm / 60) * 30})`} /><path d="M-8 30 L-5 -168 L0 -188 L5 -168 L8 30Z" fill="#2A1E1A" transform={`rotate(${pm * 6})`} /><path d="M0 36 V-180" stroke="#C8281E" strokeWidth={5} transform={`rotate(${Math.floor(f / 30) * 6 + Math.min(1, (f % 30) / 4) * 6})`} /><circle r={16} fill="#C8912E" stroke={LINE} strokeWidth={5} /></g>
        <rect x={-190} y={120} width={380} height={510} rx={10} fill="#140C0A" stroke="#C8912E" strokeWidth={11} />
        <g transform={`translate(0 130) rotate(${lac})`}><path d="M0 0 V350" stroke="#E0B858" strokeWidth={13} /><circle cx={0} cy={384} r={72} fill="#E0B04A" stroke={LINE} strokeWidth={7} /><circle cx={-18} cy={362} r={22} fill="#FFF0B8" opacity={0.8} /></g>
        <path d="M-180 130 L-40 130 L-180 480Z" fill="#FFFFFF" opacity={0.1} />
      </g>
      {dap && Array.from({ length: 16 }).map((_, i) => { const t = ((f * 1.4 + i * 17) % 70) / 70; return <circle key={i} cx={200 + ((i * 97) % 700)} cy={200 + t * 560} r={5} fill="#C8B090" opacity={(1 - t) * 0.8} />; })}
      <ToiMep k={0.75} />
    </g>
  );
};

const CanVatAo: React.FC = () => {
  const f = useCurrentFrame();
  const v = Math.sin(f / 8) * 13;
  return (
    <g>
      <defs><G id="vaAo" s={[[0, "#5A5664"], [100, "#2A2832"]]} /></defs>
      <rect width={W} height={H} fill="url(#vaAo)" />
      <Glow x={140} y={420} r={900} k={1.1} /><Quang x={1000} y={300} r={640} c="#8FC0E8" k={0.45} />
      <path d="M540 -20 V760" stroke="#1E1C26" strokeWidth={11} />{[130, 380, 640].map((y) => <circle key={y} cx={540} cy={y} r={25} fill="#1E1C26" stroke="#8A8698" strokeWidth={5} />)}
      {[90, 250, 820, 980].map((x, i) => <path key={x} d={`M${x} 0 Q${x + (i < 2 ? 70 : -70)} 460 ${540 + (x - 540) * 0.35} 900`} stroke="#2A2832" strokeWidth={17} fill="none" />)}
      {/* vạt áo bị vò */}
      <path d={`M120 1920 Q160 1400 ${330 + v} 1090 Q430 960 540 980 Q660 960 ${750 - v} 1090 Q920 1400 960 1920Z`} fill="#4A4656" stroke={LINE} strokeWidth={10} />
      {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${410 + i * 26 + v * (i % 2 ? 1 : -1)} 1010 Q${360 + i * 36} 1350 ${190 + i * 70} 1900`} stroke={i % 2 ? "#26242E" : "#7A7688"} strokeWidth={i % 2 ? 13 : 7} fill="none" />)}
      <path d={`M400 1010 Q470 900 ${540 + v} 980 Q610 900 690 1010 Q610 1100 540 1060 Q460 1110 400 1010Z`} fill="#6A6678" stroke={LINE} strokeWidth={9} /><path d={`M440 1000 q50 -40 90 0 q50 -50 110 10`} stroke="#2A2832" strokeWidth={8} fill="none" />
      <TayNam x={720 - v} y={1040 + v * 0.6} r={18} s={1.35} /><TayNam x={360 + v} y={1040 - v * 0.6} r={-18} s={1.35} lat />
      {/* giọt nước mắt rơi trên mu bàn tay */}
      {[0, 46].map((p, i) => { const t = ((f + p) % 92) / 92; return <path key={p} d={`M${470 + i * 190} ${120 + t * t * 820} q-18 36 0 50 q18 -14 0 -50Z`} fill="#DDF2FF" stroke="#4A7A9A" strokeWidth={4} opacity={t > 0.96 ? 0 : 0.95} />; })}
      <ToiMep k={0.7} />
    </g>
  );
};

/* sợi chỉ đỏ tết ba */
const ChiDo: React.FC<{ d: string; w?: number }> = ({ d, w = 1 }) => (
  <g fill="none" strokeLinecap="round"><path d={d} stroke="#5A0C0A" strokeWidth={27 * w} /><path d={d} stroke="#E0281E" strokeWidth={19 * w} /><path d={d} stroke="#8A1410" strokeWidth={19 * w} strokeDasharray={`${5 * w} ${17 * w}`} /><path d={d} stroke="#FF8A70" strokeWidth={5 * w} strokeDasharray={`${11 * w} ${11 * w}`} /></g>
);
const CanChiDo: React.FC = () => {
  const f = useCurrentFrame();
  const r = Math.sin(f / 1.9) * 2.6 + Math.sin(f / 3.3) * 2;
  return (
    <g>
      <defs><G id="cdNen" s={[[0, "#1A1210"], [55, "#5A3A26"], [100, "#1E120C"]]} /></defs>
      <rect width={W} height={H} fill="url(#cdNen)" />
      {Array.from({ length: 17 }).map((_, i) => <path key={i} d={`M${540 + (i - 8) * 70} 900 L${540 + (i - 8) * 160} 1920`} stroke="#8A6434" strokeWidth={8} opacity={0.5} />)}
      {[170, 910].map((x) => <g key={x}><rect x={x - 17} y={300} width={34} height={230} fill="#E8D8B0" opacity={0.6} /><Glow x={x} y={280} r={420} k={1.1} /></g>)}
      <Quang x={540} y={900} r={620} c="#FFC8A8" k={0.5} />
      <g transform={`translate(${r} ${r * 0.6})`}>
        <TayNgua x={540} y={1440} s={1.7} nhan>
          <ChiDo d="M-150 -150 Q-90 -230 -20 -170 Q40 -100 -30 -70 Q-96 -60 -60 -130 Q0 -210 96 -150 Q140 -110 190 -20 Q200 20 176 60" w={0.8} />
          <g stroke="#E0281E" strokeWidth={6} strokeLinecap="round"><path d="M-150 -150 l-30 -8 M-150 -150 l-26 12 M-150 -150 l-20 -26 M176 60 l-12 28 M176 60 l10 28 M176 60 l26 18" /></g>
        </TayNgua>
      </g>
      <ToiMep k={0.75} />
    </g>
  );
};
const CanTraChi: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [30, 110], [0, 1], { ...kep, easing: (v) => v * v * (3 - 2 * v) });
  const r = Math.sin(f / 2.1) * 2.4;
  return (
    <g>
      <defs><G id="tcNen" s={[[0, "#BFE0EC"], [45, "#F4E4B8"], [100, "#C89A62"]]} /></defs>
      <rect width={W} height={H} fill="url(#tcNen)" /><Glow x={860} y={180} r={820} k={1.1} />
      <path d="M0 700 Q300 640 600 690 Q880 640 1080 700 V1920 H0Z" fill="#DDB67A" />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${(i * 71) % 1080} ${780 + ((i * 127) % 1000)} q26 -12 54 0`} stroke="#B88A50" strokeWidth={7} fill="none" />)}
      {[90, 960].map((x, i) => <path key={x} d={`M${x} 720 q-40 -60 0 -110 q40 50 0 110 M${x + 40} 730 q10 -60 56 -70 q0 50 -56 70`} fill="#6A9A48" stroke={LINE} strokeWidth={5} transform={`rotate(${Math.sin(f / 20 + i) * 4} ${x} 720)`} />)}
      <g transform={`translate(${r} 0)`}>
        <TayNgua x={420} y={1560} r={8} s={1.3} nhan /><TayNgua x={680} y={1560} r={-8} s={1.3} lat nhan />
      </g>
      {/* tay bà cụ cầm lấy: ống tay nâu bạc, từ trên xuống */}
      <g transform={`translate(${790 - t * 160} ${300 - t * 60 + (1 - t) * 320})`}>
        <ChiDo d={`M-60 60 Q-120 190 -60 ${290 + Math.sin(f / 12) * 10} Q10 ${380} 70 ${280 + Math.sin(f / 10) * 8} M-40 70 Q40 180 10 ${330}`} w={1.05} />
        <TayNam x={0} y={0} r={-34} s={1.25} da="#B98A68" ao="#6A4A38" />
      </g>
      <ToiMep k={0.45} />
    </g>
  );
};
const CanTraAnh: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [10, 90], [0, 1], { ...kep, easing: (v) => v * v * (3 - 2 * v) });
  return (
    <g>
      <defs><G id="taNen" s={[[0, "#9AD0E0"], [40, "#FBE4B8"], [100, "#B8785A"]]} /></defs>
      <rect width={W} height={H} fill="url(#taNen)" /><Glow x={160} y={300} r={900} k={1.2} />
      <rect x={760} y={-20} width={340} height={1960} fill="#E0D2A4" stroke={LINE} strokeWidth={10} /><rect x={860} y={160} width={260} height={1800} fill="#2E2018" stroke="#6A3E22" strokeWidth={30} />
      <path d="M0 1300 H1080 V1920 H0Z" fill="#C88A66" />{[1390, 1520, 1700].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#8A4A34" strokeWidth={8} />)}
      <g transform={`translate(${610 - t * 110} ${850 + Math.sin(f / 20) * 5}) rotate(${5 - t * 9})`}><rect x={-240} y={-316} width={480} height={620} fill="#000" opacity={0.25} transform="translate(18 26)" /><AnhTho x={0} y={0} s={2} /></g>
      <TayNam x={790 - t * 110} y={1080} r={8} s={1.25} da="#C08A62" ao="#E8E4D8" />
      <TayNam x={-40 + t * 270} y={1150} r={-6} s={1.25} lat da="#C08A62" ao="#6A5A3A" />
      {/* vết trống trên vách: quầng sáng hình chữ nhật */}
      <ToiMep k={0.45} />
    </g>
  );
};
const CanLac: React.FC = () => {
  const f = useCurrentFrame();
  const cu = (x: number, y: number, r: number, s = 1) => (
    <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-74 0 Q-76 -42 -34 -42 Q-6 -42 0 -24 Q10 -44 40 -42 Q80 -38 78 2 Q76 42 36 42 Q8 42 0 24 Q-10 42 -36 42 Q-74 40 -74 0Z" fill="#D8AE6C" stroke={LINE} strokeWidth={7} /><path d="M-60 -10 Q-34 -22 -8 -8 M-60 14 Q-34 4 -8 14 M14 -12 Q42 -24 68 -8 M14 14 Q42 4 68 14 M-36 -36 V36 M42 -36 V36" stroke="#A87A3C" strokeWidth={5} fill="none" /><ellipse cx={-22} cy={20} rx={20} ry={10} fill="#7A4A2A" opacity={0.75} /><ellipse cx={46} cy={-20} rx={15} ry={9} fill="#7A4A2A" opacity={0.7} /></g>
  );
  return (
    <g>
      <NenThem sang />
      <path d="M-40 -40 L460 -40 L900 1330 L160 1330Z" fill="#FFF8DC" opacity={0.36} /><Glow x={200} y={160} r={700} k={1.1} />
      <ellipse cx={540} cy={1200} rx={400} ry={60} fill="#4A3A24" opacity={0.4} />
      {/* lá chuối mở */}
      <path d="M140 1130 Q200 940 420 930 Q660 880 860 960 Q980 1030 950 1150 Q800 1250 520 1240 Q240 1250 140 1130Z" fill="#5E9A44" stroke={LINE} strokeWidth={10} /><path d="M170 1130 Q520 1060 930 1140" stroke="#A8D07A" strokeWidth={13} fill="none" />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${220 + i * 54} ${1120 - Math.sin((i / 12) * Math.PI) * 22} l${-16 + i * 2} -120 M${220 + i * 54} ${1124 - Math.sin((i / 12) * Math.PI) * 22} l${-10 + i * 2} 90`} stroke="#3E7A2E" strokeWidth={5} opacity={0.7} />)}
      {cu(400, 1060, -14)}{cu(560, 1090, 12)}{cu(700, 1050, -30)}{cu(480, 1000, 24)}{cu(630, 985, -6)}{cu(545, 925, 8, 0.95)}{cu(330, 1130, 18, 0.9)}{cu(790, 1120, 20, 0.9)}
      <path d="M520 890 Q500 830 440 810 M520 890 Q540 820 600 800 M520 890 V800" stroke="#7A6A34" strokeWidth={8} fill="none" /><path d="M440 810 q-40 -34 -20 -60 q40 10 20 60 M600 800 q10 -50 50 -50 q10 44 -50 50" fill="#6A9A3E" stroke={LINE} strokeWidth={5} />
      {/* đất cát miền trong */}
      {Array.from({ length: 44 }).map((_, i) => <circle key={i} cx={250 + ((i * 137) % 600)} cy={1080 + ((i * 61) % 180)} r={4 + (i % 4) * 2.4} fill={i % 3 ? "#8A4E2A" : "#B87A44"} />)}
      <path d="M0 1330 H1080" stroke="#FFF4D8" strokeWidth={8} opacity={0.5} />
      {Array.from({ length: 12 }).map((_, i) => { const t = ((f * 0.5 + i * 33) % 260) / 260; return <circle key={i} cx={200 + i * 60 + Math.sin(f / 26 + i) * 30} cy={1200 - t * 1000} r={4} fill="#FFFBE0" opacity={Math.sin(t * Math.PI) * 0.8} />; })}
      <ToiMep k={0.4} />
    </g>
  );
};

const CLOSEUP_CBO_LIST: Record<string, [string, React.FC]> = {
  coBoBanTho: ["(Cô Bơ) ảnh thờ người đàn ông trẻ dải băng đen, bát hương đầy chân nhang, ba bát cơm giỗ", CanBanTho],
  coBoDuiHuong: ["(Cô Bơ) bàn tay bà già dụi tắt ba nén hương vào đĩa tàn", CanDuiHuong],
  coBoSoNo: ["(Cô Bơ) sổ nợ gạch từng tháng: Đã trả 180.000.000 đ, người trả: vợ", CanSoNo],
  coBoNonSup: ["(Cô Bơ) cận vành nón lá sụp kín mặt, nước mưa chạy quanh vành, cằm khuất trong bóng", CanNonSup],
  coBoDotGiay: ["(Cô Bơ) đốt bộ quần áo giấy trong chậu, đêm", CanDotGiay],
  coBoQuanAoGiay: ["(Cô Bơ) bộ quần áo giấy gấp vuông, ướt sũng, trên bậc thềm buổi sáng", CanQuanAoGiay],
  coBoTayAo: ["(Cô Bơ) chiếc áo giấy ướt, hai ống tay xắn lên hai nấc, sau lưng là ảnh thờ người chồng", CanTayAo],
  coBoMamLe: ["(Cô Bơ) mâm lễ trắng dâng Cô Bơ: quạt, lược, gương, con thuyền giấy", CanMamLe],
  coBoMaiCheo: ["(Cô Bơ) mái chèo trắng nhỏ nước xuống chiếu hầu", CanMaiCheo],
  coBoDongHo1: ["(Cô Bơ) đồng hồ quả lắc treo vách: 10 giờ 20", () => <CanDongHo gio={10} phut={20} />],
  coBoDongHo2: ["(Cô Bơ) đồng hồ quả lắc: 11 giờ 40, vách rung vì tiếng đập cửa", () => <CanDongHo gio={11} phut={40} dap />],
  coBoVatAo: ["(Cô Bơ) hai bàn tay bà già vò nát vạt áo", CanVatAo],
  coBoChiDo: ["(Cô Bơ) bàn tay run cầm sợi chỉ đỏ tết ba", CanChiDo],
  coBoTraChi: ["(Cô Bơ) hai bàn tay dâng trả sợi chỉ đỏ, tay bà cụ cầm lấy (nắng)", CanTraChi],
  coBoTraAnh: ["(Cô Bơ) tay vợ đưa tấm ảnh thờ tận tay chồng", CanTraAnh],
  coBoLac: ["(Cô Bơ) nắm lạc còn đất cát trên lá chuối, trên thềm khô, nắng sớm", CanLac],
};
export const CLOSEUP_CBO = Object.keys(CLOSEUP_CBO_LIST);
export const CLOSEUP_CBO_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_CBO_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCBO: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_CBO_LIST[item]?.[1];
  return C ? <C /> : null;
};

type CBODef = { label: string; outdoor?: boolean; variants?: Record<string, string>; render: (variant?: string) => React.ReactNode };
export const CBO_BACKGROUNDS: Record<string, CBODef> = {
  coBoSong: {
    label: "(Cô Bơ) Sông đêm trăng phẳng như gương, CÔ BƠ THOẢI hiện hình trên thuyền trắng giữa sông, bờ đá ở mép dưới (người đứng/quỳ bờ quay lưng y≈1880 size 460–560 ở hai bên x≈0.15 / 0.85)",
    variants: { suong: "sương dày, mới thấy ánh bạc, chưa có Cô", hien: "sương rẽ ra, Cô hiện dần", co: "Cô đứng trên thuyền, cầm chèo", noi: "(kèm co/gan) Cô đang nói", gio: "Cô giơ chèo chỉ tới", don: "Cô chìa tay đón", cheo: "Cô chèo", doan: "cậu trai áo xám đã lên thuyền, cúi chào", di: "thuyền chở cậu trai đi xa dần vào sương", gan: "cận mặt Cô (phụ đề đặt thấp, captionTop 1500)", bia: "bản ảnh bìa: Cô to, mặt ở nửa trên" },
    render: (v) => <CoBoSong variant={v} />,
  },
  coBoSoiBong: {
    label: "(Cô Bơ) Bờ đá ngang khung, mọi người đứng trên bờ, dưới nước soi rõ bóng từng người như gương",
    variants: { mat: "người đàn ông quỳ giữa KHÔNG có bóng, nước chỗ ấy trống", mo: "bóng anh ta hiện lại mờ (người đặt bằng actor: kneel x=0.5 y=790 size 560)" },
    render: (v) => <CoBoSoiBong variant={v} />,
  },
  coBoBien: {
    label: "(Cô Bơ) Biển Giao Thủy chạng vạng: thuyền gác trên cát, ô ruộng muối hắt trời, mặt trời lặn (đứng y≈1780 size 620)",
    variants: { chieu: "chạng vạng (mặc định)", ben: "bến cá nắng, tàu xanh mới sơn treo cờ hoa (người đứng mũi tàu x≈0.3 y≈1090 size 430; trên bến y≈1800)", bao: "đêm bão, tàu xanh nghiêng giữa sóng, không một bóng người", xac: "bờ biển xám, một cái chiếu phủ kín giữa bãi (người đứng sau chiếu y≈1600 size 640)", chim: "dưới nước: thuyền nhỏ lật, cậu trai chìm, sợi chỉ đỏ ở cổ tay" },
    render: (v) => <CoBoBien variant={v} />,
  },
  coBoMuoi: {
    label: "(Cô Bơ) Ruộng muối trưa nắng: ô nước soi trời, đống muối trắng, cối xay gió, cái cào kéo qua lại (người kéo cào hold x≈0.44 y≈1720 size 720; bé ngồi sit x≈0.84 y≈1600)",
    variants: { xam: "bớt nắng" },
    render: (v) => <CoBoMuoi variant={v} />,
  },
  coBoNha: {
    label: "(Cô Bơ) Trong nhà làm muối: bàn thờ giữa vách có ảnh anh chồng, lưới và phao treo, bàn nước (đứng y≈1780 size 640; ngồi sit x≈0.2 y≈1700)",
    variants: { ngay: "ban ngày (mặc định)", gio: "ngày giỗ, mâm cơm trên chiếu", dem: "đêm, đèn quả nhót đỏ", giuong: "gian buồng đêm mưa: giường, màn tuyn, bé ngủ, cửa sổ (người ngồi dậy sit x≈0.4 y≈1440 size 640)" },
    render: (v) => <CoBoNha variant={v} />,
  },
  coBoGiau: {
    label: "(Cô Bơ) Đêm mưa, từ hiên nhà nhìn ra hàng giậu dâm bụt, cổng tre, ruộng muối xa (người trong sân đứng y≈1860 size 600 ở hai bên)",
    variants: { non: "người đội nón lá sụp kín mặt đứng im ngoài giậu", lac: "gần hơn, người đội nón chậm chậm lắc đầu", trong: "ngoài giậu không còn ai" },
    render: (v) => <CoBoGiau variant={v} />,
  },
  coBoCuaNha: {
    label: "(Cô Bơ) Từ trong nhà nhìn ra cửa mở: ngưỡng cửa, sân, hàng rào, cây chuối (người trong nhà đứng x≈0.14/0.86 y≈1860 size 620; bé x≈0.2 y≈1840 size 480)",
    variants: { kho: "đêm mưa, đèn trong nhà hắt ra, không ai", giau: "(kèm kho) người đội nón đứng xa ngoài hàng rào", sang: "sáng nắng" },
    render: (v) => <CoBoCuaNha variant={v} />,
  },
  coBoSan: {
    label: "(Cô Bơ) Sân nhà ven biển buổi sáng: hiên ngói và cửa bên phải, cổng xanh mở ra ngõ bên trái, nong cá phơi, phi lao (đứng sân y≈1800 size 640; đứng cửa x≈0.8 y≈1570 size 560; ngoài ngõ x≈0.22 y≈1330 size 330)",
    variants: { trong: "bàn thờ trong cửa đã gỡ ảnh" },
    render: (v) => <CoBoSan variant={v} />,
  },
  coBoNghiaDia: {
    label: "(Cô Bơ) Nghĩa địa cát ngoài bãi biển, hàng phi lao, mộ TRẦN VĂN VỊNH giữa khung (đứng trái x≈0.16 y≈1780 size 620)",
    variants: { dem: "đêm trăng, sương", hoi: "(kèm dem) chữ trên bia nhòe trôi hết", moi: "nắng: mộ đã mở, bia cũ nhổ nằm gạch chéo", xe: "nắng: xe khách Nam Định – Nghệ An đợi ở lối ra" },
    render: (v) => <CoBoNghiaDia variant={v} />,
  },
};
