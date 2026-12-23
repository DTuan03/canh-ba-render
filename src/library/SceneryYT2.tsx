import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { FONT } from "./Overlays";
import { Glow } from "./Scenery12";

/* Thư thật "Tiếng gõ ở tầng năm" (11/12/2026): bệnh viện dã chiến trong một chung cư tái định cư mới xây, quận 12, tháng 8/2021. Tiền tố yt (chung với SceneryYT).
 * Không tên bệnh viện, không tên chung cư. Không vẽ thi thể: chỉ túi bọc khử trùng, bàn tay qua lớp bọc. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);

/** đèn tuýp trần, có thể chập chờn */
const Tuyp: React.FC<{ x: number; y: number; w?: number; flick?: boolean }> = ({ x, y, w = 260, flick }) => {
  const f = useCurrentFrame();
  const on = !flick || !(Math.sin(f / 2.3) > 0.82 && Math.sin(f / 37) > 0);
  return (
    <g>
      <rect x={x - w / 2} y={y} width={w} height={20} rx={10} fill={on ? "#EAF6FF" : "#5A6A74"} stroke={LINE} strokeWidth={3} />
      {on && <ellipse cx={x} cy={y + 60} rx={w * 0.9} ry={120} fill="#DDF0FF" opacity={0.12} />}
    </g>
  );
};

/* ---------- Ngoài chung cư: khối nhà 9 tầng mới xây, băng rôn BỆNH VIỆN DÃ CHIẾN, lều trắng, xe cấp cứu ----------
 * variants: night (đêm rằm, trăng tròn) · xe (bốn xe cấp cứu đèn quét) · sang (4 giờ sáng: xe đưa áo quan rời cổng, sương) · nay (bây giờ: có người ở, ban ngày) */
export const ChungCuYT: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night") || has("xe") || has("sang");
  const nay = has("nay");
  return (
    <g>
      <defs>
        <linearGradient id="ytCcSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={nay ? "#8EC0E4" : has("sang") ? "#1A2438" : night ? "#050912" : "#9CC4DE"} />
          <stop offset="100%" stopColor={nay ? "#E8EEE8" : has("sang") ? "#5A6A78" : night ? "#1A2234" : "#E4E8E0"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ytCcSky)" />
      {night && !has("sang") && (
        <g>
          <circle cx={820} cy={190} r={80} fill="#FFF4D0" />
          <circle cx={820} cy={190} r={150} fill="#FFF4D0" opacity={0.12} />
        </g>
      )}
      {/* khối chung cư */}
      <rect x={90} y={300} width={900} height={1060} fill={night ? "#3A3E4A" : "#D8D4CC"} stroke={LINE} strokeWidth={6} />
      <rect x={70} y={280} width={940} height={30} fill={night ? "#2A2E38" : "#B8B4AC"} stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, r) =>
        Array.from({ length: 6 }).map((_, c) => {
          const lit = night ? (r * 7 + c * 3) % 5 < 2 : false;
          return (
            <g key={`${r}-${c}`}>
              <rect x={130 + c * 142} y={330 + r * 110} width={96} height={64} fill={nay ? ((r + c) % 3 ? "#8AA8BC" : "#E8D8B0") : lit ? "#DDF0FF" : night ? "#151A24" : "#7A8A96"} stroke={LINE} strokeWidth={3} />
              <rect x={124 + c * 142} y={398 + r * 110} width={108} height={10} fill={night ? "#4A4E58" : "#A8A49C"} />
              {nay && (r + c) % 4 === 0 && <path d={`M${134 + c * 142} ${400 + r * 110} q20 18 40 0 q20 18 40 0`} stroke="#4E8A3A" strokeWidth={8} fill="none" />}
            </g>
          );
        })
      )}
      {/* băng rôn */}
      {!nay && (
        <g>
          <rect x={150} y={1150} width={780} height={80} fill="#B8261E" stroke={LINE} strokeWidth={4} />
          <text x={540} y={1205} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#FFE8A0">BỆNH VIỆN DÃ CHIẾN</text>
        </g>
      )}
      {/* sân, lều trắng */}
      <rect y={1360} width={W} height={560} fill={nay ? "#B8B0A0" : night ? "#2A2A30" : "#8A8478"} />
      {!nay && [[60, 1420], [760, 1430]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y + 140} L${x + 40} ${y} L${x + 220} ${y} L${x + 260} ${y + 140}Z`} fill={night ? "#B8C0C8" : "#F4F6F8"} stroke={LINE} strokeWidth={4} />
          <rect x={x + 20} y={y + 140} width={220} height={60} fill={night ? "#9AA2AA" : "#E0E4E8"} stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      {has("xe") && [0, 1, 2, 3].map((k) => {
        const x = 150 + k * 230;
        const fl = (f + k * 5) % 20 < 10;
        return (
          <g key={k} transform={`translate(${x} ${1720 - (k % 2) * 40}) scale(${0.62 - (k % 2) * 0.05})`}>
            <circle cx={0} cy={-260} r={200} fill={fl ? "#FF2A2A" : "#2A5AFF"} opacity={0.18} />
            <rect x={-160} y={-220} width={320} height={200} rx={16} fill="#F4F4F2" stroke={LINE} strokeWidth={6} />
            <rect x={-160} y={-140} width={320} height={26} fill="#C82020" />
            <rect x={-90} y={-250} width={80} height={30} rx={6} fill={fl ? "#FF2020" : "#8A1010"} stroke={LINE} strokeWidth={3} />
            <rect x={10} y={-250} width={80} height={30} rx={6} fill={fl ? "#1020A0" : "#3060FF"} stroke={LINE} strokeWidth={3} />
            {[-100, 100].map((cx) => <circle key={cx} cx={cx} cy={-10} r={40} fill="#0A0A0E" stroke={LINE} strokeWidth={5} />)}
          </g>
        );
      })}
      {has("sang") && (
        <g>
          {/* xe tang lễ màu tối rời cổng, đèn hậu đỏ, sương */}
          <g transform={`translate(${560 + f * 0.6} 1640)`}>
            <rect x={-220} y={-200} width={440} height={180} rx={18} fill="#2A2A30" stroke={LINE} strokeWidth={6} />
            <rect x={-200} y={-180} width={200} height={70} fill="#5A6A80" opacity={0.6} />
            <rect x={200} y={-90} width={24} height={30} fill="#FF3020" />
            <circle cx={212} cy={-75} r={60} fill="#FF3020" opacity={0.2} />
            {[-130, 130].map((cx) => <circle key={cx} cx={cx} cy={-10} r={44} fill="#0A0A0E" stroke={LINE} strokeWidth={5} />)}
          </g>
          {[0, 1, 2].map((k) => <ellipse key={k} cx={(k * 400 + f * 1.2) % 1500 - 200} cy={1500 + k * 120} rx={500} ry={80} fill="#C8D4DC" opacity={0.16} />)}
        </g>
      )}
      {nay && (
        <g>
          {[[200, 1700, "#B83030"], [860, 1720, "#2A4A8A"]].map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(0.8)`}>
              <circle cx={-80} cy={0} r={42} fill="#1A1A1E" stroke={LINE} strokeWidth={4} />
              <circle cx={80} cy={0} r={42} fill="#1A1A1E" stroke={LINE} strokeWidth={4} />
              <path d="M-110 -40 Q-60 -90 20 -80 L60 -50 L100 -70 L110 -30 L-120 -20Z" fill={c as string} stroke={LINE} strokeWidth={4} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/* ---------- Hành lang tầng (căn hộ làm phòng bệnh): dãy cửa căn hộ dán số, đèn tuýp, phối cảnh vào sâu, cửa nhà vệ sinh cuối hành lang ----------
 * đứng giữa hành lang y≈1780 · variants: rung (cửa nhà vệ sinh rung như có người gõ từ trong) · sang (gần sáng, xanh lạnh) · nay (bây giờ có người ở: dép, xe đạp trẻ con, đèn ấm) · tron (bỏ biển khoa khi có chữ to) */
export const HanhLangYT: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const nay = has("nay");
  const rung = has("rung");
  const shake = rung && f % 24 < 10 ? Math.sin(f * 2.2) * 5 : 0;
  // phối cảnh: điểm tụ (540, 820)
  const vx = 540, vy = 820;
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const wallL = (t: number) => lerp(0, 400, t);
  return (
    <g>
      <rect width={W} height={H} fill={nay ? "#E8E0D0" : "#C8D4D0"} />
      {/* trần */}
      <path d={`M0 0 H${W} L680 700 H400Z`} fill={nay ? "#F0ECE4" : "#DCE4E2"} />
      {/* sàn gạch */}
      <path d={`M0 1920 L400 960 H680 L${W} 1920Z`} fill={nay ? "#C8B8A0" : "#9AA8A8"} />
      {Array.from({ length: 9 }).map((_, i) => {
        const t = i / 8;
        const y = lerp(960, 1920, t * t);
        return <line key={i} x1={lerp(400, 0, t * t)} y1={y} x2={lerp(680, W, t * t)} y2={y} stroke="#7A8888" strokeWidth={2} opacity={0.6} />;
      })}
      {/* tường trái, phải */}
      <path d={`M0 0 L400 700 L400 960 L0 1920Z`} fill={nay ? "#E4D8C4" : "#B8C8C4"} stroke={LINE} strokeWidth={4} />
      <path d={`M${W} 0 L680 700 L680 960 L${W} 1920Z`} fill={nay ? "#DCD0BC" : "#B0C0BC"} stroke={LINE} strokeWidth={4} />
      {/* cửa căn hộ hai bên, dán số */}
      {[0.18, 0.52, 0.76].map((t, i) =>
        [0, 1].map((side) => {
          const x0 = wallL(t), x1 = wallL(t + 0.14);
          const top0 = lerp(260, 760, t), top1 = lerp(260, 760, t + 0.14);
          const bot0 = lerp(1760, 940, t), bot1 = lerp(1760, 940, t + 0.14);
          const X = (x: number) => (side ? W - x : x);
          return (
            <g key={`${i}-${side}`}>
              <path d={`M${X(x0)} ${top0} L${X(x1)} ${top1} L${X(x1)} ${bot1} L${X(x0)} ${bot0}Z`} fill={nay ? "#8A5A3A" : "#7A8A96"} stroke={LINE} strokeWidth={3} />
              <path d={`M${X(lerp(x0, x1, 0.25))} ${lerp(top0, top1, 0.25) + 30} L${X(lerp(x0, x1, 0.75))} ${lerp(top0, top1, 0.75) + 28} L${X(lerp(x0, x1, 0.75))} ${lerp(top0, top1, 0.75) + 70} L${X(lerp(x0, x1, 0.25))} ${lerp(top0, top1, 0.25) + 74}Z`} fill="#F4F4F0" stroke={LINE} strokeWidth={2} />
              {!nay && <text x={X(lerp(x0, x1, 0.5))} y={lerp(top0, top1, 0.5) + 66} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={Math.max(12, 30 - t * 24)} fill="#C82020">{`P.${5}0${i * 2 + side + 1}`}</text>}
            </g>
          );
        })
      )}
      {/* cuối hành lang: cửa nhà vệ sinh */}
      <rect x={400} y={700} width={280} height={260} fill={nay ? "#D8CCB8" : "#A8B8B4"} stroke={LINE} strokeWidth={4} />
      <g transform={`translate(${shake} 0)`}>
        <rect x={470} y={740} width={140} height={220} fill={nay ? "#E8E4DC" : "#D8DEE0"} stroke={LINE} strokeWidth={4} />
        <rect x={500} y={760} width={80} height={30} fill="#3A6A9A" />
        <text x={540} y={782} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={18} fill="#FFF">WC</text>
        <circle cx={592} cy={860} r={6} fill="#5A5A5A" />
      </g>
      {rung && (
        <g stroke="#2A2A30" strokeWidth={4} fill="none" opacity={f % 24 < 10 ? 0.8 : 0}>
          <path d="M450 800 q-14 20 0 40 M436 790 q-22 30 0 60 M630 800 q14 20 0 40 M644 790 q22 30 0 60" />
        </g>
      )}
      {/* đèn tuýp trần */}
      <Tuyp x={540} y={120} w={360} flick={!nay} />
      <Tuyp x={540} y={420} w={220} flick={!nay} />
      <Tuyp x={540} y={600} w={130} />
      {/* biển khoa + xe đẩy, bình ô xy dọc tường */}
      {!nay && !has("tron") && (
        <g>
          <rect x={340} y={560} width={400} height={56} fill="#1E5E9A" stroke={LINE} strokeWidth={3} />
          <text x={540} y={598} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#FFF">KHU ĐIỀU TRỊ · TẦNG 3</text>
        </g>
      )}
      {!nay && (
        <g>
          <g transform="translate(900 1500)">
            <rect x={-30} y={-300} width={60} height={300} rx={22} fill="#2E7A5A" stroke={LINE} strokeWidth={4} />
            <rect x={-16} y={-340} width={32} height={44} fill="#B8B8B0" stroke={LINE} strokeWidth={3} />
          </g>
          <g transform="translate(150 1560)">
            <rect x={-90} y={-200} width={180} height={20} fill="#C8D0D4" stroke={LINE} strokeWidth={3} />
            <rect x={-90} y={-110} width={180} height={16} fill="#C8D0D4" stroke={LINE} strokeWidth={3} />
            <path d="M-80 -180 V0 M80 -180 V0" stroke="#8A9298" strokeWidth={6} />
            {[-80, 80].map((x) => <circle key={x} cx={x} cy={10} r={12} fill="#2A2A2E" />)}
            <rect x={-60} y={-240} width={50} height={40} fill="#F4F4F0" stroke={LINE} strokeWidth={2} />
            <rect x={10} y={-236} width={40} height={36} fill="#9AD0E0" stroke={LINE} strokeWidth={2} />
          </g>
        </g>
      )}
      {nay && (
        <g>
          <g transform="translate(180 1700)">
            <circle cx={-50} cy={0} r={40} fill="none" stroke="#C83A3A" strokeWidth={10} />
            <circle cx={60} cy={0} r={40} fill="none" stroke="#C83A3A" strokeWidth={10} />
            <path d="M-50 0 L0 -60 L60 0 M0 -60 L10 -90" stroke="#E85A5A" strokeWidth={10} fill="none" />
          </g>
          {[[860, 1760, "#3A7AC8"], [930, 1780, "#E8B838"]].map(([x, y, c], i) => <ellipse key={i} cx={x as number} cy={y as number} rx={36} ry={14} fill={c as string} stroke={LINE} strokeWidth={2} />)}
          <Glow x={540} y={500} r={600} k={0.5} />
        </g>
      )}
      {has("sang") && <rect width={W} height={H} fill="#1A3A5A" opacity={0.28} />}
      {!nay && !has("sang") && <rect width={W} height={H} fill="#0A1A20" opacity={0.18} />}
    </g>
  );
};

/* ---------- Quầy trực ở sảnh tầng: bàn trực, sổ, máy tính cũ, bình nước, hai tô mì bốc khói, bảng ghi tên bệnh nhân, đồng hồ treo ----------
 * đứng sau quầy x≈0.3/0.7 y≈1560 size 560 (thân dưới bị quầy che) · đứng trước quầy y≈1820 · variants: mi (hai tô mì trên quầy) · khuya (đồng hồ gần 12 giờ, đèn tắt bớt) */
export const QuayYT: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const khuya = has("khuya");
  return (
    <g>
      <rect width={W} height={1300} fill="#B8CCC8" />
      <rect y={1420} width={W} height={500} fill="#8A9896" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={1420 + i * 110} x2={W} y2={1300 + i * 110} stroke="#7A8886" strokeWidth={3} />)}
      <Tuyp x={540} y={80} w={420} flick />
      {/* bảng trắng ghi bệnh nhân */}
      <rect x={90} y={260} width={480} height={360} fill="#F8F8F4" stroke={LINE} strokeWidth={5} />
      <text x={330} y={310} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#1E5E9A">DANH SÁCH TẦNG 3</text>
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i}>
          <line x1={120} y1={350 + i * 38} x2={540} y2={350 + i * 38} stroke="#C8D0D8" strokeWidth={2} />
          <rect x={130} y={330 + i * 38} width={60 + ((i * 53) % 120)} height={10} fill="#3A4A6A" opacity={0.6} />
          <rect x={420} y={330 + i * 38} width={50} height={10} fill={i % 3 === 0 ? "#C82020" : "#3A8A4A"} opacity={0.7} />
        </g>
      ))}
      {/* đồng hồ treo */}
      <g transform="translate(830 400)">
        <circle r={100} fill="#F8F8F4" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={Math.sin((i * Math.PI) / 6) * 80} y1={-Math.cos((i * Math.PI) / 6) * 80} x2={Math.sin((i * Math.PI) / 6) * 90} y2={-Math.cos((i * Math.PI) / 6) * 90} stroke={LINE} strokeWidth={4} />)}
        <line x1={0} y1={0} x2={khuya ? -6 : 40} y2={khuya ? -55 : 30} stroke={LINE} strokeWidth={8} strokeLinecap="round" />
        <line x1={0} y1={0} x2={khuya ? -14 : -50} y2={khuya ? -78 : -60} stroke={LINE} strokeWidth={5} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.sin(f / 5) * 80} y2={-Math.cos(f / 5) * 80} stroke="#C82020" strokeWidth={2} />
      </g>
      {/* quầy trực (phía sau người đứng) */}
      <g transform="translate(0 -200)">
        <rect x={-20} y={1300} width={1120} height={50} fill="#E8E4DA" stroke={LINE} strokeWidth={5} />
        <rect x={-20} y={1350} width={1120} height={270} fill="#C8D8E0" stroke={LINE} strokeWidth={5} />
        <rect x={-20} y={1400} width={1120} height={16} fill="#1E5E9A" />
        <rect x={90} y={1210} width={170} height={100} fill="#D8D4C8" stroke={LINE} strokeWidth={3} />
        <rect x={104} y={1222} width={142} height={72} fill="#2A3A4A" />
        <rect x={300} y={1270} width={120} height={36} fill="#F4F0E4" stroke={LINE} strokeWidth={3} transform="rotate(-4 360 1288)" />
        <rect x={880} y={1170} width={70} height={140} rx={10} fill="#DDEEF8" opacity={0.85} stroke={LINE} strokeWidth={3} />
        {has("mi") && [[500, "#E8E0D0"], [680, "#F0E8E0"]].map(([x, c], i) => (
          <g key={i} transform={`translate(${x} 1296)`}>
            <path d="M-70 -50 H70 Q64 10 0 14 Q-64 10 -70 -50Z" fill={c as string} stroke={LINE} strokeWidth={4} />
            <path d="M-60 -50 Q-30 -64 0 -50 Q30 -64 60 -50" fill="#E8C060" stroke={LINE} strokeWidth={2} />
            <path d="M40 -60 L90 -130 M52 -56 L100 -124" stroke="#8A6A40" strokeWidth={5} />
            {[-24, 6, 30].map((dx, k) => <path key={k} d={`M${dx} -70 q${8 + Math.sin(f / 10 + k) * 8} -40 0 -80`} stroke="#F4F4F0" strokeWidth={5} fill="none" opacity={0.5} />)}
          </g>
        ))}
      </g>
      {khuya && <rect width={W} height={H} fill="#0A1A2A" opacity={0.35} />}
    </g>
  );
};

/* ---------- Cầu thang bộ bê tông thô, tối, đèn pin lia (đi lên: x≈0.4/0.6 y≈1780 back) · variants: lau (sáng hơn, xô lau nhà) ---------- */
export const CauThangYT: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const lau = has("lau");
  return (
    <g>
      <rect width={W} height={H} fill={lau ? "#9AA4A4" : "#2A2E34"} />
      {/* bậc thang đi lên xa */}
      {Array.from({ length: 14 }).map((_, i) => {
        const t = i / 13;
        const y = 1920 - i * 80;
        const w = 1080 - t * 560;
        return <rect key={i} x={540 - w / 2} y={y - 80} width={w} height={80} fill={lau ? (i % 2 ? "#B8BCBA" : "#A8ACAA") : i % 2 ? "#3E434A" : "#363A40"} stroke={LINE} strokeWidth={3} />;
      })}
      {/* lan can sắt */}
      <path d="M60 1920 L340 840" stroke="#5A5A5A" strokeWidth={12} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={60 + i * 28} y1={1920 - i * 108} x2={60 + i * 28} y2={1920 - i * 108 - 120} stroke="#5A5A5A" strokeWidth={5} />)}
      {/* số tầng trên tường */}
      <text x={820} y={760} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={120} fill={lau ? "#5A6A6A" : "#6A6E74"} opacity={0.8}>5</text>
      {!lau && (
        <g style={{ mixBlendMode: "screen" }}>
          <ellipse cx={540 + Math.sin(f / 18) * 180} cy={700 + Math.cos(f / 23) * 60} rx={190} ry={120} fill="#FFF4C8" opacity={0.28} />
          <path d={`M540 1500 L${400 + Math.sin(f / 18) * 180} 640 L${680 + Math.sin(f / 18) * 180} 760Z`} fill="#FFF4C8" opacity={0.08} />
        </g>
      )}
      {lau && (
        <g transform="translate(860 1720)">
          <path d="M-70 -120 H70 L56 0 H-56Z" fill="#3A7AC8" stroke={LINE} strokeWidth={4} />
          <path d="M40 -120 L-10 -420" stroke="#C8A060" strokeWidth={10} />
        </g>
      )}
    </g>
  );
};

/* ---------- Tầng năm: căn hộ trống làm chỗ tạm. Ba cỗ áo quan gỗ mộc trên nền xi măng, một cỗ đang đóng nắp; hai băng ca có túi bọc khử trùng trắng ----------
 * đứng y≈1800 size 600 · variants: the (tấm thẻ giấy kẹp trên túi bọc gần, sáng) · dong (búa, đinh, nắp đang đóng, dư chấn) */
export const Tang5YT: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const hit = has("dong") && f % 18 < 3 ? 6 : 0;
  const quan = (x: number, y: number, s: number, open?: boolean) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-300 -60 L300 -60 L320 60 L-320 60Z" fill="#8A6A48" stroke={LINE} strokeWidth={6} />
      <path d="M-300 -60 L300 -60 L310 -100 L-310 -100Z" fill={open ? "#4A3A2A" : "#A07A52"} stroke={LINE} strokeWidth={5} />
      {!open && <path d="M-240 -80 H240" stroke="#6A4A30" strokeWidth={4} />}
      <path d="M-320 60 L-300 120 H300 L320 60" fill="#6A4A30" stroke={LINE} strokeWidth={5} />
    </g>
  );
  const tui = (x: number, y: number, s: number, the?: boolean) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-300} y={20} width={600} height={24} fill="#C8D0D4" stroke={LINE} strokeWidth={4} />
      {[-260, 260].map((dx) => <path key={dx} d={`M${dx} 44 V140`} stroke="#8A9298" strokeWidth={8} />)}
      <path d="M-280 20 Q-300 -60 -200 -70 L240 -70 Q300 -60 280 20Z" fill="#F4F6F8" stroke={LINE} strokeWidth={5} />
      {[-160, -40, 80, 200].map((dx) => <path key={dx} d={`M${dx} -70 L${dx + 10} 20`} stroke="#D8C048" strokeWidth={8} opacity={0.8} />)}
      <path d="M-260 -30 Q0 -50 260 -30" stroke="#C8D0D8" strokeWidth={3} fill="none" />
      {the && (
        <g transform="translate(-120 -100) rotate(-6)">
          <rect x={-60} y={-40} width={120} height={70} fill="#FFFDF4" stroke={LINE} strokeWidth={3} />
          <rect x={-6} y={-52} width={12} height={20} fill="#8A8A90" />
          {[0, 1, 2].map((k) => <rect key={k} x={-44} y={-24 + k * 18} width={k === 0 ? 70 : 88} height={7} fill="#3A3A50" opacity={0.6} />)}
        </g>
      )}
    </g>
  );
  return (
    <g transform={`translate(0 ${hit})`}>
      <rect width={W} height={1180} fill="#A8A8A2" />
      {[[150, 300, 160], [800, 560, 140]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.5} fill="#7A7A74" opacity={0.25} />)}
      {/* cửa sổ chưa lắp kính, đêm */}
      <rect x={640} y={220} width={320} height={420} fill="#0A1018" stroke={LINE} strokeWidth={6} />
      <circle cx={860} cy={320} r={40} fill="#FFF4D0" opacity={0.8} />
      {/* bóng đèn dây treo */}
      <line x1={420} y1={0} x2={420} y2={260} stroke={LINE} strokeWidth={3} />
      <circle cx={420} cy={280} r={24} fill="#FFF0C0" stroke={LINE} strokeWidth={3} />
      <Glow x={420} y={340} r={520} k={0.6} />
      {/* nền xi măng */}
      <rect y={1180} width={W} height={740} fill="#8A8A84" />
      <path d="M0 1180 H1080" stroke={LINE} strokeWidth={5} />
      {quan(250, 1110, 0.72, false)}
      {quan(830, 1130, 0.75, false)}
      {quan(540, 1330, 1.05, has("dong"))}
      {has("dong") && (
        <g transform="translate(820 1180) rotate(-30)">
          <rect x={-6} y={-140} width={12} height={140} fill="#8A6A48" stroke={LINE} strokeWidth={3} />
          <rect x={-40} y={-170} width={80} height={36} fill="#5A5A60" stroke={LINE} strokeWidth={3} />
        </g>
      )}
      {tui(250, 1560, 0.78)}
      {tui(800, 1600, 0.85, has("the"))}
      <rect width={W} height={H} fill="#0A1018" opacity={0.2} />
    </g>
  );
};

/* ---------- Phòng bệnh (căn hộ làm phòng): giường sắt, ô xy treo tường, máy monitor, cửa sổ ----------
 * nằm giường: lie x≈0.5 y≈1330 size 560 · ngồi giường: sit x≈0.44 y≈1500 · ngồi ghế cạnh: sit x≈0.84 y≈1700
 * variants: night (đèn trực xanh) · day */
export const PhongBenhYT: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const beat = (f % 30) / 30;
  return (
    <g>
      <rect width={W} height={1300} fill={night ? "#5A7A84" : "#C8DCDC"} />
      <rect y={1300} width={W} height={620} fill={night ? "#5A6466" : "#A8B4B2"} />
      {/* cửa sổ */}
      <rect x={90} y={220} width={340} height={420} fill={night ? "#0A1220" : "#B8D8EC"} stroke={LINE} strokeWidth={6} />
      <line x1={260} y1={220} x2={260} y2={640} stroke={LINE} strokeWidth={5} />
      {/* ô xy tường + monitor */}
      <rect x={560} y={560} width={420} height={50} fill="#E8ECEE" stroke={LINE} strokeWidth={4} />
      {[620, 700, 780].map((x, i) => <circle key={x} cx={x} cy={585} r={12} fill={["#2E7A5A", "#F4F4F0", "#3A6AC8"][i]} stroke={LINE} strokeWidth={2} />)}
      <g transform="translate(860 360)">
        <rect x={-120} y={-100} width={240} height={170} rx={12} fill="#1A1E24" stroke={LINE} strokeWidth={5} />
        <path d={`M-100 -10 ${Array.from({ length: 10 }).map((_, i) => `L${-100 + i * 20} ${i === Math.floor(beat * 10) ? -60 : -10}`).join(" ")}`} stroke="#3AE07A" strokeWidth={4} fill="none" />
        <text x={-90} y={50} fontFamily="monospace" fontWeight={700} fontSize={32} fill="#3AD0FF">SpO2 82</text>
        <text x={40} y={50} fontFamily="monospace" fontSize={26} fill="#FF6A6A">39.8°</text>
      </g>
      {/* ống ô xy xuống giường */}
      <path d="M700 600 Q680 900 560 1150" stroke="#9AD0E0" strokeWidth={6} fill="none" opacity={0.85} />
      {/* giường sắt */}
      <rect x={120} y={1260} width={840} height={110} fill="#F4F4F0" stroke={LINE} strokeWidth={5} />
      <rect x={120} y={1370} width={840} height={30} fill="#C8D0D4" stroke={LINE} strokeWidth={4} />
      <path d="M140 1400 V1640 M940 1400 V1640" stroke="#8A9298" strokeWidth={14} />
      <path d="M120 1100 V1400 M120 1120 H200 V1260" stroke="#8A9298" strokeWidth={14} fill="none" />
      <ellipse cx={240} cy={1250} rx={100} ry={30} fill="#FFF" stroke={LINE} strokeWidth={3} />
      <path d="M460 1250 Q700 1220 950 1260 L950 1370 L460 1370Z" fill="#9AC0D8" stroke={LINE} strokeWidth={3} />
      {/* cọc truyền dịch */}
      <g transform="translate(1010 1660)">
        <path d="M0 0 V-1000" stroke="#8A9298" strokeWidth={8} />
        <rect x={-30} y={-1000} width={60} height={100} rx={12} fill="#E8F4FA" opacity={0.85} stroke={LINE} strokeWidth={3} />
      </g>
      {night && <rect width={W} height={H} fill="#0A2A3A" opacity={0.3} />}
    </g>
  );
};

/* ---------- Giấc mơ: sương trắng xanh, con đường mờ dẫn tới một căn nhà lạ cửa hé tối ----------
 * đi về phía nhà: x≈0.4/0.56 y≈1700 back size 520 */
export const MoYT: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <radialGradient id="ytMoG" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#C8DCE4" />
          <stop offset="100%" stopColor="#3A5060" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ytMoG)" />
      {/* căn nhà lạ: mái ngói cũ, cửa gỗ hé tối */}
      <g transform="translate(540 1000)">
        <path d="M-260 -200 L0 -380 L260 -200Z" fill="#5A4A48" stroke={LINE} strokeWidth={5} />
        <rect x={-220} y={-200} width={440} height={300} fill="#8A8480" stroke={LINE} strokeWidth={5} />
        <rect x={-70} y={-120} width={140} height={220} fill="#050508" stroke={LINE} strokeWidth={4} />
        <path d="M-70 -120 L-20 -110 L-20 90 L-70 100Z" fill="#5A4030" stroke={LINE} strokeWidth={3} />
        {[-160, 160].map((x) => <rect key={x} x={x - 30} y={-150} width={60} height={60} fill="#1A1A20" stroke={LINE} strokeWidth={3} />)}
        <rect x={-36} y={-190} width={72} height={30} fill="#C82020" opacity={0.7} />
      </g>
      <path d="M540 1100 L200 1920 H880Z" fill="#8A9AA4" opacity={0.5} />
      {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={(k * 280 + f * (0.8 + k * 0.3)) % 1500 - 200} cy={1000 + k * 170} rx={420} ry={90} fill="#E8F0F4" opacity={0.2} />)}
    </g>
  );
};

/* ---------- Cận cảnh ---------- */
const NenCan: React.FC<{ c: string; id: string }> = ({ c, id }) => (
  <>
    <defs>
      <radialGradient id={id} cx="50%" cy="50%" r="62%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#06080C" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </>
);

/** Bàn tay nắm chặt qua lớp túi bọc trong suốt */
const TayNam: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#3A4448" id="ytCuTayNam" />
      <path d="M120 760 Q540 640 960 760 L980 1300 Q540 1380 100 1300Z" fill="#F4F6F8" opacity={0.85} stroke={LINE} strokeWidth={5} />
      <g opacity={0.7}>
        <path d="M-40 1060 Q200 1000 420 1010 L460 1120 Q220 1140 -40 1180Z" fill="#C8B4A8" stroke={LINE} strokeWidth={4} />
        <path d="M420 960 Q560 930 640 990 Q690 1060 640 1140 Q560 1180 450 1150 Q400 1060 420 960Z" fill="#C8B0A4" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M${470 + k * 40} 990 q20 30 0 70`} stroke={LINE} strokeWidth={4} fill="none" />)}
        <path d="M440 1010 Q480 1060 470 1100" stroke={LINE} strokeWidth={4} fill="none" />
      </g>
      <path d="M200 820 Q540 760 880 820" stroke="#FFF" strokeWidth={8} opacity={0.5} fill="none" />
      {[300, 540, 780].map((x) => <path key={x} d={`M${x} 700 L${x + 20} 1340`} stroke="#D8C048" strokeWidth={10} opacity={0.7} />)}
      <rect width={W} height={H} fill="#0A1A20" opacity={0.12 + 0.04 * Math.sin(f / 20)} />
    </g>
  );
};

/** Tấm thẻ giấy kẹp trên túi bọc: THY · 22 TUỔI */
const The: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#4A5054" id="ytCuThe" />
      <rect y={0} width={W} height={H} fill="#E8ECEE" opacity={0.15} />
      <g transform={`translate(540 940) rotate(${-4 + Math.sin(f / 30)})`}>
        <rect x={-340} y={-200} width={680} height={400} fill="#FFFDF4" stroke={LINE} strokeWidth={6} />
        <rect x={-30} y={-240} width={60} height={70} rx={8} fill="#8A8A90" stroke={LINE} strokeWidth={4} />
        <text x={0} y={-80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110} fill="#1A1A2A">THY</text>
        <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={70} fill="#C82020">22 TUỔI</text>
        <line x1={-280} y1={90} x2={280} y2={90} stroke="#C8C0B0" strokeWidth={3} />
        <rect x={-260} y={120} width={300} height={16} fill="#3A3A50" opacity={0.35} />
        <rect x={-260} y={150} width={420} height={16} fill="#3A3A50" opacity={0.35} />
      </g>
      <Glow x={540} y={700} r={500} k={0.4} />
    </g>
  );
};

/** Đồng hồ treo tường gần 12 giờ đêm */
const DongHo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#3A4A50" id="ytCuDh" />
      <g transform="translate(540 940)">
        <circle r={380} fill="#F8F8F4" stroke={LINE} strokeWidth={14} />
        {Array.from({ length: 12 }).map((_, i) => (
          <text key={i} x={Math.sin((i * Math.PI) / 6) * 300} y={-Math.cos((i * Math.PI) / 6) * 300 + 26} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={72} fill={LINE}>{i === 0 ? 12 : i}</text>
        ))}
        <line x1={0} y1={0} x2={-14} y2={-180} stroke={LINE} strokeWidth={22} strokeLinecap="round" />
        <line x1={0} y1={0} x2={-30} y2={-270} stroke={LINE} strokeWidth={12} strokeLinecap="round" />
        <line x1={0} y1={40} x2={Math.sin(f / 5) * 300} y2={-Math.cos(f / 5) * 300} stroke="#C82020" strokeWidth={5} />
        <circle r={20} fill={LINE} />
      </g>
    </g>
  );
};

const CLOSEUP_YT2_LIST: Record<string, [string, React.FC]> = {
  ytTayNam: ["YT · Bàn tay nắm chặt qua lớp túi bọc khử trùng trong suốt", TayNam],
  ytThe: ["YT · Tấm thẻ giấy kẹp trên túi bọc: THY · 22 TUỔI", The],
  ytDongHo: ["YT · Đồng hồ treo tường gần 12 giờ đêm", DongHo],
};
export const CLOSEUP_YT2 = Object.keys(CLOSEUP_YT2_LIST);
export const CLOSEUP_YT2_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_YT2_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupYT2: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_YT2_LIST[item]?.[1];
  return C ? <C /> : null;
};

export const YT2_BACKGROUNDS = {
  ytChungCu: {
    label: "YT: chung cư mới xây làm BỆNH VIỆN DÃ CHIẾN, lều trắng (đứng sân y≈1800)",
    variants: { night: "đêm rằm trăng tròn", xe: "bốn xe cấp cứu đèn quét", sang: "4 giờ sáng: xe tang rời cổng, sương", nay: "bây giờ: có người ở, ban ngày" },
    render: (v?: string) => <ChungCuYT variant={v} />,
  },
  ytHanhLang: {
    label: "YT: hành lang tầng chung cư làm phòng bệnh: cửa căn hộ dán số, đèn tuýp, cửa WC cuối (đứng y≈1780)",
    variants: { rung: "cửa WC rung như có người gõ", sang: "gần sáng, xanh lạnh", nay: "bây giờ có người ở", tron: "bỏ biển khoa (khi có chữ to)" },
    render: (v?: string) => <HanhLangYT variant={v} />,
  },
  ytQuay: {
    label: "YT: quầy trực sảnh tầng: bảng danh sách, đồng hồ, máy tính, bình nước (đứng trước quầy y≈1800 size 560)",
    variants: { mi: "hai tô mì bốc khói", khuya: "đồng hồ gần 12 giờ, tối hơn" },
    render: (v?: string) => <QuayYT variant={v} />,
  },
  ytCauThang: { label: "YT: cầu thang bộ bê tông lên tầng 5, đèn pin lia (đi lên x≈0.4/0.6 y≈1780 back)", variants: { lau: "sáng hơn, xô lau nhà" }, render: (v?: string) => <CauThangYT variant={v} /> },
  ytTang5: {
    label: "YT: tầng 5 căn hộ trống: ba áo quan gỗ mộc, hai băng ca túi bọc khử trùng (đứng y≈1800 size 600)",
    variants: { the: "tấm thẻ kẹp trên túi bọc gần", dong: "nắp áo quan đang đóng, búa" },
    render: (v?: string) => <Tang5YT variant={v} />,
  },
  ytPhongBenh: {
    label: "YT: phòng bệnh dã chiến: giường sắt, ô xy tường, monitor, cọc truyền (nằm lie x≈0.5 y≈1330 size 560; ngồi giường sit x≈0.44 y≈1500; ngồi cạnh sit x≈0.84 y≈1700)",
    variants: { night: "đèn trực xanh" },
    render: (v?: string) => <PhongBenhYT variant={v} />,
  },
  ytMo: { label: "YT: giấc mơ sương xanh, đường mờ dẫn tới căn nhà lạ cửa hé tối (đi về phía nhà y≈1700 back size 520)", render: (v?: string) => <MoYT variant={v} /> },
};
