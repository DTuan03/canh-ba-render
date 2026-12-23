import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Thầy trên mạng bảo tôi có căn" (14/12/2026). Hà Nội và Kim Sơn, Ninh Bình, ngày nay (dựng).
 * PhongTro: phòng trọ sinh viên (giường tầng sắt, bàn học, cửa sổ nhôm nhìn ra dây điện) · hành lang khu trọ.
 * DienThue: điện thờ của "thầy" trong nhà thuê ngoại thành: khám Tam tòa viền led, mâm bồng tiền, loa, chiếu đỏ.
 * Cận: màn hình điện thoại (tin nhắn thoại, chuyển khoản, tin nhắn dọa), lá rừng ướt sương, hộp thiếc, tờ khoán. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const FONT = "-apple-system, Helvetica, Arial, sans-serif";

/* bóng lá rừng lay trên tường (dấu Cô hé) */
const BongLa: React.FC<{ x: number; y: number; w: number; h: number; k?: number }> = ({ x, y, w, h, k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.35 * k}>
      {Array.from({ length: 14 }).map((_, i) => {
        const cx = x + ((i * 137) % w);
        const cy = y + ((i * 89) % h);
        const r = Math.sin(f / 18 + i) * 14;
        return <ellipse key={i} cx={cx + Math.sin(f / 22 + i) * 16} cy={cy} rx={46} ry={16} fill="#1E5A34" transform={`rotate(${30 + i * 23 + r} ${cx} ${cy})`} />;
      })}
    </g>
  );
};

/* ---------- PHÒNG TRỌ ----------
 * Hà ngồi giường dưới: sit x≈0.3 y≈1560 size 520 · đứng giữa phòng y≈1780 size 600 · ngồi sàn sit x≈0.55 y≈1800 size 560
 * variant: dem (đêm, ánh màn hình) · ban (bạn ngủ giường trên và giường phải) · la (bóng lá rừng lay trên tường, lá xanh dưới chân giường)
 * sang (ban ngày) · khac (người thuê sau: đồ đạc khác, điện thoại sáng trên bàn) · hanhLang (hành lang khu trọ: lan can, dãy cửa, đèn tuýp) */
export const PhongTroSv: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem") || has("la") || has("khac");
  if (has("hanhLang"))
    return (
      <g>
        <rect width={W} height={H} fill={dem ? "#1A2030" : "#B8BCC0"} />
        {/* tường dãy phòng, cửa sắt sơn xanh */}
        <rect x={0} y={200} width={W} height={1200} fill={dem ? "#3A4050" : "#D8D4C8"} />
        {[80, 420, 760].map((x, i) => (
          <g key={x}>
            <rect x={x} y={520} width={220} height={760} fill="#3A6A7A" stroke={LINE} strokeWidth={5} />
            <rect x={x + 30} y={560} width={160} height={200} fill={i === 1 && dem ? "#F0D890" : "#2A3A44"} stroke={LINE} strokeWidth={3} />
            {[0, 1, 2].map((k) => <line key={k} x1={x + 30 + k * 53} y1={560} x2={x + 30 + k * 53} y2={760} stroke={LINE} strokeWidth={3} />)}
            <text x={x + 110} y={500} textAnchor="middle" fontSize={34} fontWeight={800} fill="#2A2A30" fontFamily={FONT}>{`40${i + 3}`}</text>
            <circle cx={x + 190} cy={920} r={10} fill="#C8C8C8" />
          </g>
        ))}
        {/* dép trước cửa, xô chậu, xe đạp điện */}
        {[150, 210, 500, 840].map((x, i) => <ellipse key={x} cx={x} cy={1340} rx={34} ry={12} fill={["#D84060", "#3A7AD8", "#E8C030", "#5A5A5A"][i]} />)}
        <ellipse cx={680} cy={1330} rx={60} ry={22} fill="#3A8AD8" stroke={LINE} strokeWidth={3} />
        {/* đèn tuýp */}
        <rect x={380} y={300} width={320} height={22} rx={10} fill="#F4F8FF" />
        <Glow x={540} y={320} r={dem ? 420 : 200} k={dem ? 0.6 : 0.2} />
        {/* dây điện, dây phơi đồ */}
        <path d="M0 260 Q540 330 1080 250" stroke="#1A1A1A" strokeWidth={5} fill="none" />
        <path d="M0 420 Q540 470 1080 410" stroke="#6A6A6A" strokeWidth={3} fill="none" />
        {[160, 300, 620, 900].map((x, i) => (
          <path key={x} d={`M${x - 40} ${440 + Math.sin(f / 15 + i) * 4} l80 0 l-10 110 l-60 0Z`} fill={["#E8A0B0", "#A0C8E8", "#F0F0E0", "#C8E8A0"][i]} stroke={LINE} strokeWidth={3} />
        ))}
        {/* sàn hành lang, lan can tiền cảnh */}
        <rect x={0} y={1380} width={W} height={540} fill={dem ? "#2A2C34" : "#9A9A94"} />
        <rect x={0} y={1600} width={W} height={20} fill="#4A4A4A" />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 96} y={1620} width={10} height={300} fill="#4A4A4A" />)}
        <rect x={0} y={1880} width={W} height={40} fill="#3A3A3A" />
      </g>
    );
  const khac = has("khac");
  return (
    <g>
      <rect width={W} height={H} fill={dem ? "#141A28" : "#D8D0C0"} />
      {/* tường, ổ điện, lịch, gương */}
      <rect x={0} y={0} width={W} height={1380} fill={dem ? "#232A3C" : khac ? "#E8D8E0" : "#E0D8C4"} />
      {has("la") && <BongLa x={100} y={200} w={880} h={900} />}
      {/* cửa sổ nhôm kính phải: dây điện, nhà ống đối diện */}
      <rect x={640} y={240} width={360} height={420} fill={dem ? "#0A1020" : "#A8C8E0"} stroke="#B8B8B8" strokeWidth={14} />
      <rect x={680} y={330} width={140} height={330} fill={dem ? "#1A2234" : "#C8B8A0"} />
      {dem && [0, 1, 2].map((i) => <rect key={i} x={700 + i * 40} y={380 + i * 70} width={26} height={30} fill="#F0D070" />)}
      <path d="M640 300 Q820 360 1000 290 M640 340 Q820 390 1000 330" stroke="#111" strokeWidth={4} fill="none" />
      <line x1={820} y1={240} x2={820} y2={660} stroke="#B8B8B8" strokeWidth={10} />
      {/* rèm hoa */}
      <path d={`M620 230 Q${600 + Math.sin(f / 20) * 6} 450 630 680 L680 680 Q660 450 680 230Z`} fill={khac ? "#E8A0C0" : "#8AB0D8"} opacity={0.9} />
      <rect x={280} y={300} width={140} height={180} fill="#F4F0E8" stroke={LINE} strokeWidth={3} />
      <text x={350} y={360} textAnchor="middle" fontSize={26} fontWeight={800} fill="#C82A20" fontFamily={FONT}>THÁNG 12</text>
      <text x={350} y={440} textAnchor="middle" fontSize={70} fontWeight={900} fill="#2A2A2A" fontFamily={FONT}>15</text>
      <rect x={470} y={330} width={120} height={160} rx={60} fill="#B8D0E0" stroke="#8A8A8A" strokeWidth={6} />
      <rect x={1000} y={900} width={40} height={60} rx={6} fill="#F0F0F0" stroke={LINE} strokeWidth={3} />
      {/* giường tầng sắt trái */}
      <g>
        {[30, 420].map((x) => <rect key={x} x={x} y={300} width={22} height={1300} fill="#5A6A7A" stroke={LINE} strokeWidth={3} />)}
        <rect x={30} y={700} width={412} height={60} fill="#4A5A6A" stroke={LINE} strokeWidth={3} />
        <rect x={52} y={640} width={368} height={60} fill={khac ? "#F0C8D8" : "#D8C8E8"} />
        <rect x={30} y={1380} width={412} height={60} fill="#4A5A6A" stroke={LINE} strokeWidth={3} />
        <rect x={52} y={1300} width={368} height={80} fill={khac ? "#F8E0E8" : "#C8D8E8"} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={442} y1={800 + i * 110} x2={442} y2={800 + i * 110} stroke={LINE} />)}
        {/* thang */}
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={420} y={780 + i * 100} width={60} height={12} fill="#5A6A7A" />)}
        {/* bạn ngủ giường trên: chăn gồ */}
        {has("ban") && <path d="M80 640 Q160 560 260 600 Q340 570 400 640Z" fill="#E8A8B8" stroke={LINE} strokeWidth={3} />}
        {/* gối, gấu bông, sạc */}
        <ellipse cx={110} cy={1290} rx={60} ry={26} fill="#F4F0F8" stroke={LINE} strokeWidth={3} />
        <circle cx={380} cy={1270} r={30} fill="#C89A6A" stroke={LINE} strokeWidth={3} />
        <path d="M100 1300 Q90 1420 60 1500" stroke="#F4F4F4" strokeWidth={4} fill="none" />
        {/* rèm giường */}
        <path d={`M52 780 Q${60 + Math.sin(f / 24) * 8} 1000 52 1300 L110 1300 Q100 1000 110 780Z`} fill={khac ? "#E8B0C8" : "#7A9AC8"} opacity={0.85} />
      </g>
      {/* bàn học phải: laptop, cốc mì, sách, đèn bàn */}
      <rect x={600} y={1100} width={460} height={30} fill="#8A6A4A" stroke={LINE} strokeWidth={4} />
      <rect x={620} y={1130} width={24} height={300} fill="#6A4A30" />
      <rect x={1010} y={1130} width={24} height={300} fill="#6A4A30" />
      <path d="M680 1100 L860 1100 L880 980 L700 980Z" fill="#B8B8C0" stroke={LINE} strokeWidth={3} />
      <rect x={706} y={990} width={164} height={100} fill={dem ? "#3A5A8A" : "#6A8AB8"} />
      {[0, 1, 2].map((i) => <rect key={i} x={900 + i * 30} y={1000 - i * 6} width={26} height={100 + i * 6} fill={["#C83A3A", "#3A6AC8", "#E8C040"][i]} stroke={LINE} strokeWidth={2} />)}
      <path d="M640 1100 L650 1040 L700 1040 L690 1100Z" fill="#F0E0C0" stroke={LINE} strokeWidth={3} />
      <line x1={985} y1={1100} x2={985} y2={960} stroke="#4A4A4A" strokeWidth={6} />
      <path d="M940 960 L1030 960 L1010 920 L960 920Z" fill="#E8D040" stroke={LINE} strokeWidth={3} />
      {/* quạt cây */}
      <g transform="translate(560 1350)">
        <line x1={0} y1={0} x2={0} y2={280} stroke="#8A8A8A" strokeWidth={10} />
        <circle cx={0} cy={0} r={80} fill="none" stroke="#9A9AA0" strokeWidth={6} />
        {[0, 120, 240].map((r) => <ellipse key={r} cx={0} cy={-40} rx={22} ry={40} fill="#A8C8E8" opacity={0.7} transform={`rotate(${r + f * (dem ? 0 : 20)})`} />)}
      </g>
      {/* quần áo treo móc tường */}
      {[120, 230].map((x, i) => (
        <path key={x} d={`M${x + 80} 120 l40 0 l20 160 l-80 0Z`} fill={["#E8E0F0", "#3A4A6A"][i]} stroke={LINE} strokeWidth={3} />
      ))}
      {/* sàn gạch men */}
      <rect x={0} y={1380} width={W} height={540} fill={dem ? "#2A2E3A" : "#C8C0B0"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1440 + i * 90} x2={W} y2={1440 + i * 90} stroke="#00000020" strokeWidth={3} />)}
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 150} y1={1380} x2={i * 150 - 60} y2={1920} stroke="#00000018" strokeWidth={3} />)}
      {/* cốc mì, dép */}
      <path d="M760 1700 L820 1700 L810 1780 L770 1780Z" fill="#F4F0E8" stroke={LINE} strokeWidth={3} />
      <ellipse cx={180} cy={1820} rx={46} ry={14} fill="#E84A6A" />
      <ellipse cx={260} cy={1830} rx={46} ry={14} fill="#E84A6A" />
      {/* lá xanh non ướt sương dưới chân giường */}
      {has("la") && (
        <g transform="translate(330 1640) rotate(-20)">
          <path d="M-70 0 Q0 -46 70 0 Q0 46 -70 0Z" fill="#4ABA5A" stroke="#1E5A2A" strokeWidth={4} />
          <line x1={-70} y1={0} x2={70} y2={0} stroke="#1E5A2A" strokeWidth={3} />
          {[-30, 10, 40].map((x) => <circle key={x} cx={x} cy={-10} r={6} fill="#E8FFFF" opacity={0.9} />)}
        </g>
      )}
      {/* ánh màn hình điện thoại hắt lên giường dưới */}
      {dem && !khac && (
        <g style={{ mixBlendMode: "screen" }}>
          <ellipse cx={330} cy={1300} rx={260} ry={220} fill="#6AA8FF" opacity={0.18 + 0.04 * Math.sin(f / 7)} />
        </g>
      )}
      {/* người thuê sau: điện thoại sáng trên bàn, 2:07 */}
      {khac && (
        <g>
          <rect x={720} y={1060} width={110} height={36} rx={8} fill="#1A1C22" stroke={LINE} strokeWidth={3} />
          <rect x={728} y={1064} width={94} height={28} rx={4} fill="#CFE8FF" opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 10))} />
          <g style={{ mixBlendMode: "screen" }}>
            <ellipse cx={775} cy={1060} rx={200} ry={120} fill="#6AA8FF" opacity={0.25} />
          </g>
        </g>
      )}
      {dem && <rect width={W} height={H} fill="#060A18" opacity={0.25} />}
    </g>
  );
};

/* ---------- ĐIỆN THUÊ CỦA THẦY ----------
 * thầy trùm khăn ngồi giữa: sit x≈0.5 y≈1500 size 520 · khách quỳ hàng dưới: kneel y≈1820 size 460 (back) · người quỳ trước ban kneel x≈0.5 y≈1700
 * variant: hau (đêm hầu, led chạy, nến) · rung (điện thoại khách sáng rung trên chiếu) · xanh (đèn led tắt, ánh xanh lá dịu từ ban) · vang (vắng, cửa cuốn kéo nửa) */
export const DienThue: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const xanh = has("xanh");
  const vang = has("vang");
  return (
    <g>
      <rect width={W} height={H} fill="#1A0C0C" />
      {/* tường gạch sơn đỏ, trần thạch cao */}
      <rect x={0} y={0} width={W} height={1240} fill={xanh ? "#0E1A14" : "#4A1A18"} />
      <rect x={0} y={0} width={W} height={140} fill={xanh ? "#0A120E" : "#2A0E0C"} />
      {/* khám Tam tòa: ba khám, rèm, viền led */}
      <rect x={150} y={300} width={780} height={640} fill="#6A1410" stroke={LINE} strokeWidth={6} />
      {[230, 450, 670].map((x, i) => (
        <g key={x}>
          <rect x={x} y={360} width={180} height={420} fill="#2A0806" stroke="#E8B830" strokeWidth={5} />
          <path d={`M${x} 360 Q${x + 90} 460 ${x + 180} 360 L${x + 180} 400 Q${x + 90} 500 ${x} 400Z`} fill={["#C83A30", "#3A8A50", "#E8E0D0"][i]} opacity={0.9} />
        </g>
      ))}
      {!vang &&
        Array.from({ length: 30 }).map((_, i) => {
          const x = 160 + i * 26;
          return <circle key={i} cx={x} cy={300} r={7} fill={xanh ? "#203024" : ["#FF4040", "#40FF60", "#4080FF", "#FFE040"][(i + Math.floor(f / 4)) % 4]} />;
        })}
      {!vang && !xanh &&
        Array.from({ length: 11 }).map((_, i) => (
          <g key={i}>
            <circle cx={150} cy={330 + i * 56} r={7} fill={["#FF40C0", "#40E0FF"][(i + Math.floor(f / 5)) % 2]} />
            <circle cx={930} cy={330 + i * 56} r={7} fill={["#40E0FF", "#FF40C0"][(i + Math.floor(f / 5)) % 2]} />
          </g>
        ))}
      {/* ban thờ, mâm bồng tiền, nến */}
      <rect x={120} y={940} width={840} height={70} fill="#B88A30" stroke={LINE} strokeWidth={5} />
      <rect x={160} y={1010} width={760} height={230} fill="#5A1410" stroke={LINE} strokeWidth={5} />
      {[260, 820].map((cx) => (
        <g key={cx}>
          <path d={`M${cx - 70} 940 L${cx + 70} 940 L${cx + 40} 900 L${cx - 40} 900Z`} fill="#E8C040" stroke={LINE} strokeWidth={3} />
          {[0, 1, 2, 3].map((k) => <rect key={k} x={cx - 50 + k * 8} y={860 - k * 36} width={100 - k * 16} height={36} fill={["#3A9A5A", "#E8D040", "#4A80D8", "#E86040"][k]} stroke={LINE} strokeWidth={2} />)}
        </g>
      ))}
      {[420, 660].map((x) => (
        <g key={x}>
          <rect x={x - 12} y={860} width={24} height={80} fill="#E8D8B0" stroke={LINE} strokeWidth={3} />
          {!xanh && <path d={`M${x} 860 q${-8 + Math.sin(f / 4 + x) * 4} -20 0 -36 q8 16 0 36`} fill="#F6B53C" />}
          {!xanh && !vang && <Glow x={x} y={840} r={160} k={0.6} />}
        </g>
      ))}
      {/* loa thùng, ghế thầy đỏ bên phải, quạt cây */}
      <rect x={20} y={1000} width={110} height={200} fill="#1A1A1A" stroke={LINE} strokeWidth={4} />
      {[1060, 1140].map((y) => <circle key={y} cx={75} cy={y} r={34} fill="#3A3A3A" stroke="#5A5A5A" strokeWidth={4} />)}
      <rect x={960} y={980} width={110} height={240} fill="#A81A14" stroke={LINE} strokeWidth={4} />
      <path d="M950 980 Q1015 900 1080 980" fill="#C8A030" stroke={LINE} strokeWidth={4} />
      {/* cửa cuốn sau (vắng thì kéo nửa) */}
      {vang && (
        <g>
          <rect width={W} height={H} fill="#000" opacity={0.35} />
          {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={0} y={i * 50} width={W} height={44} fill="#6A6A70" stroke="#3A3A40" strokeWidth={4} />)}
        </g>
      )}
      {/* sàn, chiếu đỏ */}
      <rect x={0} y={1240} width={W} height={680} fill="#3A1A14" />
      <path d="M80 1300 L1000 1300 L1080 1920 L0 1920Z" fill={xanh ? "#2A3A2A" : "#A82A24"} stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={80 + i * 100} y1={1300} x2={i * 110} y2={1920} stroke="#00000030" strokeWidth={3} />)}
      {/* điện thoại khách sáng rung trên chiếu */}
      {has("rung") &&
        [
          [180, 1420],
          [330, 1560],
          [760, 1480],
          [880, 1640],
          [560, 1760],
          [120, 1800],
        ].map(([x, y], i) => {
          const j = Math.sin(f * 2.4 + i) * 4;
          return (
            <g key={i} transform={`translate(${x + j} ${y})`}>
              <rect x={-30} y={-50} width={60} height={100} rx={10} fill="#1A1C22" stroke={LINE} strokeWidth={3} />
              <rect x={-24} y={-42} width={48} height={82} rx={4} fill="#DCEEFF" />
              <g style={{ mixBlendMode: "screen" }}>
                <circle cx={0} cy={0} r={110} fill="#7AB8FF" opacity={0.22} />
              </g>
            </g>
          );
        })}
      {/* ánh xanh lá dịu từ ban (Cô hé) */}
      {xanh && (
        <g style={{ mixBlendMode: "screen" }}>
          <defs>
            <radialGradient id="dtXanh">
              <stop offset="0%" stopColor="#C8FFD8" stopOpacity={0.5} />
              <stop offset="45%" stopColor="#7AF0A0" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#7AF0A0" stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={540} cy={640} rx={620} ry={680} fill="url(#dtXanh)" opacity={0.8 + 0.2 * Math.sin(f / 10)} />
          <BongLa x={150} y={300} w={780} h={600} k={0.8} />
        </g>
      )}
      {/* khói nhang */}
      {!vang &&
        [0, 1, 2].map((i) => {
          const t = ((f + i * 40) % 120) / 120;
          return <ellipse key={i} cx={540 + Math.sin(f / 13 + i) * 30} cy={880 - t * 500} rx={16 + t * 40} ry={20 + t * 30} fill="#E8E0E0" opacity={0.28 * (1 - t)} />;
        })}
    </g>
  );
};

/* ---------- CẬN: ĐIỆN THOẠI ---------- */
const PH = { x: 230, y: 260, w: 620, h: 1260 };
/* điện thoại cầm trên tay, giữa khung; con vẽ theo toạ độ màn hình (0,0) = góc trái trên vùng hiển thị 580×1180 */
const DienThoai: React.FC<{ nen: string; gio: string; ten?: string; sang?: string; children?: React.ReactNode; tay?: boolean }> = ({ nen, gio, ten, sang = "#F4F6FA", children, tay = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill={nen} />
      {/* chăn, gối mờ phía sau */}
      <path d={`M0 1300 Q300 ${1240 + Math.sin(f / 30) * 6} 600 1320 Q860 1380 1080 1300 L1080 1920 L0 1920Z`} fill="#2A3048" opacity={0.8} />
      <g style={{ mixBlendMode: "screen" }}>
        <ellipse cx={540} cy={900} rx={620} ry={760} fill="#6AA0FF" opacity={0.14} />
      </g>
      <g transform={`translate(${PH.x} ${PH.y + Math.sin(f / 40) * 4})`}>
        <rect x={0} y={0} width={PH.w} height={PH.h} rx={70} fill="#16181E" stroke={LINE} strokeWidth={6} />
        <rect x={20} y={40} width={580} height={1180} rx={40} fill={sang} />
        <rect x={250} y={56} width={120} height={28} rx={14} fill="#16181E" />
        {/* thanh trạng thái */}
        <text x={60} y={82} fontSize={30} fontWeight={700} fill="#1A1A1A" fontFamily={FONT}>{gio}</text>
        <rect x={500} y={62} width={50} height={22} rx={5} fill="none" stroke="#1A1A1A" strokeWidth={3} />
        <rect x={504} y={66} width={14} height={14} fill="#D02020" />
        {ten && (
          <g>
            <rect x={20} y={100} width={580} height={110} fill="#FFFFFF" />
            <circle cx={90} cy={155} r={36} fill="#7A2A1A" stroke="#E8B830" strokeWidth={4} />
            <path d="M70 160 Q90 120 110 160 Q90 150 70 160Z" fill="#E8B830" />
            <text x={140} y={150} fontSize={30} fontWeight={800} fill="#1A1A1A" fontFamily={FONT}>{ten}</text>
            <circle cx={150} cy={180} r={10} fill="#2A7AF0" />
            <path d="M145 180 l4 4 l7 -8" stroke="#FFF" strokeWidth={3} fill="none" />
            <text x={168} y={188} fontSize={24} fill="#2AA84A" fontFamily={FONT}>Đã xác minh · Đang hoạt động</text>
            <line x1={20} y1={210} x2={600} y2={210} stroke="#E0E0E0" strokeWidth={2} />
          </g>
        )}
        <g transform="translate(20 220)">{children}</g>
      </g>
      {/* tay cầm */}
      {tay && (
        <g>
          <path d="M150 1700 Q170 1460 250 1380 L330 1420 Q260 1520 260 1920 L120 1920Z" fill="#E8C0A0" stroke={LINE} strokeWidth={6} />
          <path d="M860 1200 Q930 1220 920 1300 Q900 1340 850 1330" fill="#E8C0A0" stroke={LINE} strokeWidth={6} />
          <path d="M860 1340 Q940 1360 930 1440 Q900 1480 850 1460" fill="#E8C0A0" stroke={LINE} strokeWidth={6} />
          <path d="M760 1520 Q860 1560 940 1700 L1000 1920 L760 1920Z" fill="#E8C0A0" stroke={LINE} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

/* bong bóng tin nhắn bên trái (của thầy), dòng chữ tách sẵn */
const Bong: React.FC<{ y: number; lines: string[]; mau?: string; chu?: string; dam?: boolean; co?: number }> = ({ y, lines, mau = "#ECEEF2", chu = "#1A1A1A", dam, co = 30 }) => (
  <g>
    <rect x={30} y={y} width={500} height={lines.length * (co + 12) + 34} rx={30} fill={mau} />
    {lines.map((l, i) => (
      <text key={i} x={56} y={y + 46 + i * (co + 12)} fontSize={co} fontWeight={dam ? 800 : 500} fill={chu} fontFamily={FONT}>
        {l}
      </text>
    ))}
  </g>
);

const SongAm: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 26 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const h = 8 + Math.abs(Math.sin(f / 3 + i * 0.9)) * 40 * (0.5 + 0.5 * Math.sin(i / 3));
        return <rect key={i} x={x + i * 12} y={y - h / 2} width={6} height={h} rx={3} fill="#2A6AE0" />;
      })}
    </g>
  );
};

const TinThoai: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 150], [0, 1], { extrapolateRight: "clamp" });
  return (
    <DienThoai nen="#06080E" gio="2:07" ten="Phúc Đức Thượng Ngàn">
      <Bong y={60} lines={["Con đã chuyển chưa?"]} />
      <Bong y={170} lines={["Còn 20 triệu nữa thôi con."]} />
      <rect x={30} y={300} width={500} height={120} rx={30} fill="#ECEEF2" />
      <circle cx={92} cy={360} r={34} fill="#2A6AE0" />
      <path d="M82 342 L108 360 L82 378Z" fill="#FFF" />
      <SongAm x={146} y={360} />
      <rect x={146} y={404} width={330 * p} height={4} fill="#2A6AE0" />
      <text x={470} y={400} fontSize={24} fill="#6A6A6A" fontFamily={FONT}>0:09</text>
      <text x={30} y={470} fontSize={24} fill="#8A8A8A" fontFamily={FONT}>2:07 · Tin nhắn thoại</text>
      <rect x={30} y={1010} width={520} height={70} rx={35} fill="#F0F0F4" stroke="#D0D0D8" strokeWidth={2} />
      <text x={70} y={1056} fontSize={28} fill="#9A9AA0" fontFamily={FONT}>Nhắn tin…</text>
    </DienThoai>
  );
};

const ChuyenKhoan: React.FC = () => {
  const rows = [
    ["14/12", "LE CO DOI", "-20.000.000"],
    ["02/12", "LE CO DOI", "-15.000.000"],
    ["18/11", "LE CO DOI", "-25.000.000"],
    ["03/10", "LE CO DOI", "-10.000.000"],
    ["21/08", "LE CO DOI", "-5.000.000"],
    ["30/06", "LE CO DOI", "-9.000.000"],
    ["11/04", "LE CO DOI", "-3.000.000"],
  ];
  return (
    <DienThoai nen="#0A0E14" gio="2:09" sang="#FFFFFF">
      <rect x={0} y={-120} width={580} height={130} fill="#1A5A9A" />
      <text x={290} y={-40} textAnchor="middle" fontSize={34} fontWeight={800} fill="#FFF" fontFamily={FONT}>Lịch sử giao dịch</text>
      {rows.map((r, i) => (
        <g key={i} transform={`translate(0 ${40 + i * 110})`}>
          <text x={30} y={30} fontSize={24} fill="#8A8A8A" fontFamily={FONT}>{r[0]}</text>
          <text x={30} y={70} fontSize={32} fontWeight={700} fill="#1A1A1A" fontFamily={FONT}>{r[1]}</text>
          <text x={550} y={70} textAnchor="end" fontSize={32} fontWeight={800} fill="#D02020" fontFamily={FONT}>{r[2]}</text>
          <line x1={30} y1={96} x2={550} y2={96} stroke="#E8E8E8" strokeWidth={2} />
        </g>
      ))}
      <rect x={20} y={840} width={540} height={150} rx={24} fill="#FFF0F0" stroke="#D02020" strokeWidth={4} />
      <text x={290} y={900} textAnchor="middle" fontSize={30} fill="#6A2A2A" fontFamily={FONT}>Tổng đã chuyển</text>
      <text x={290} y={960} textAnchor="middle" fontSize={52} fontWeight={900} fill="#D02020" fontFamily={FONT}>87.000.000 đ</text>
    </DienThoai>
  );
};

const BinhLuan: React.FC = () => {
  const f = useCurrentFrame();
  const txt = "sao em xem giá này lại khóc ạ";
  const n = Math.min(txt.length, Math.floor(f / 3));
  return (
    <DienThoai nen="#06080E" gio="0:48" sang="#111318">
      {/* video giá hầu áo xanh lá nhạt múa */}
      <rect x={0} y={-120} width={580} height={600} fill="#3A1410" />
      <circle cx={290} cy={140} r={200} fill="#E8B060" opacity={0.25} />
      <g transform={`translate(290 400) rotate(${Math.sin(f / 10) * 6})`}>
        <path d="M-90 0 Q-110 -150 -70 -260 L70 -260 Q110 -150 90 0Z" fill="#B8E8B0" stroke={LINE} strokeWidth={4} />
        <rect x={-75} y={-150} width={150} height={20} fill="#3E8A4A" />
        <circle cx={0} cy={-300} r={44} fill="#F2D4B8" stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-330} rx={60} ry={22} fill="none" stroke="#3E8A4A" strokeWidth={14} />
        <path d={`M70 -240 Q${150 + Math.sin(f / 6) * 20} -300 170 -360`} stroke="#F2D4B8" strokeWidth={18} strokeLinecap="round" fill="none" />
      </g>
      <text x={20} y={520} fontSize={28} fontWeight={700} fill="#FFF" fontFamily={FONT}>Giá Cô Đôi Thượng Ngàn ❤ 12K</text>
      <text x={20} y={600} fontSize={26} fill="#AAA" fontFamily={FONT}>Bình luận</text>
      {["Cô đẹp quá 🙏", "Con lạy Cô ạ", "Văn hay quá"].map((t, i) => (
        <g key={i} transform={`translate(20 ${640 + i * 80})`}>
          <circle cx={24} cy={20} r={22} fill={["#8A6AD8", "#D86A8A", "#6AB8D8"][i]} />
          <text x={60} y={30} fontSize={28} fill="#DDD" fontFamily={FONT}>{t}</text>
        </g>
      ))}
      <rect x={20} y={1000} width={540} height={80} rx={40} fill="#2A2C34" stroke="#2A6AE0" strokeWidth={4} />
      <text x={50} y={1052} fontSize={30} fill="#FFF" fontFamily={FONT}>{txt.slice(0, n)}{f % 30 < 15 ? "|" : ""}</text>
    </DienThoai>
  );
};

const TinThay: React.FC = () => (
  <DienThoai nen="#06080E" gio="1:12" ten="Phúc Đức Thượng Ngàn">
    <text x={290} y={40} textAnchor="middle" fontSize={22} fill="#9A9A9A" fontFamily={FONT}>Tin nhắn chờ · 20 phút trước</text>
    <Bong y={70} lines={["Thầy xem qua rồi.", "Con căn Cô Đôi, căn nặng lắm."]} />
    <Bong y={230} lines={["Cả nghìn người xem giá ấy,", "chỉ con mới khóc."]} />
    <Bong y={390} lines={["Cô đang gọi con đấy."]} dam />
    <text x={30} y={540} fontSize={22} fill="#9A9A9A" fontFamily={FONT}>Đã xem</text>
  </DienThoai>
);

const LeTrinh: React.FC = () => (
  <DienThoai nen="#06080E" gio="23:20" ten="Phúc Đức Thượng Ngàn">
    <rect x={30} y={40} width={500} height={330} rx={24} fill="#5A1410" />
    {[120, 270, 420].map((cx, i) => (
      <g key={cx}>
        {[0, 1, 2].map((k) => <rect key={k} x={cx - 50 + k * 10} y={300 - k * 40} width={100 - k * 20} height={40} fill={["#E8C040", "#E86040", "#3A9A5A"][(k + i) % 3]} stroke={LINE} strokeWidth={2} />)}
      </g>
    ))}
    <circle cx={280} cy={110} r={60} fill="#FFD890" opacity={0.3} />
    <Bong y={400} lines={["Lễ trình: 3.000.000", "Thầy làm hộ ở điện,", "con không cần về."]} />
    <rect x={260} y={610} width={290} height={70} rx={30} fill="#2A6AE0" />
    <text x={405} y={655} textAnchor="middle" fontSize={28} fill="#FFF" fontFamily={FONT}>Vâng ạ</text>
  </DienThoai>
);

const TinDo: React.FC = () => (
  <DienThoai nen="#0E0406" gio="2:41" ten="Phúc Đức Thượng Ngàn">
    <Bong y={60} lines={["Thầy đã nói rồi."]} />
    <Bong y={170} lines={["Con không lo cho Cô,", "thì Cô bắt người thân con trước."]} />
    <Bong y={330} lines={["Lưng mẹ con,", "mới là khởi đầu thôi."]} mau="#FFE4E4" chu="#C01818" dam co={36} />
  </DienThoai>
);

const BangGia: React.FC = () => (
  <DienThoai nen="#06080E" gio="3:02" ten="Phúc Đức Thượng Ngàn">
    <rect x={30} y={60} width={520} height={560} rx={30} fill="#ECEEF2" />
    {[
      ["Giải hạn cho mẹ", "15.000.000"],
      ["Mở phủ", "120.000.000"],
      ["Cọc trước", "60.000.000"],
    ].map((r, i) => (
      <g key={i} transform={`translate(60 ${130 + i * 110})`}>
        <text x={0} y={0} fontSize={32} fill="#1A1A1A" fontFamily={FONT}>{r[0]}</text>
        <text x={460} y={0} textAnchor="end" fontSize={34} fontWeight={800} fill="#1A1A1A" fontFamily={FONT}>{r[1]}</text>
      </g>
    ))}
    <line x1={60} y1={460} x2={520} y2={460} stroke="#C0C0C0" strokeWidth={3} />
    <text x={60} y={530} fontSize={34} fontWeight={900} fill="#C01818" fontFamily={FONT}>Hạn chót: Rằm tháng Chạp</text>
    <text x={60} y={580} fontSize={26} fill="#6A6A6A" fontFamily={FONT}>Qua rằm thầy không cứu được.</text>
  </DienThoai>
);

const LoiGd: React.FC = () => {
  const f = useCurrentFrame();
  const den = f > 110;
  return (
    <DienThoai nen="#04060A" gio="23:41" sang={den ? "#050506" : "#FFFFFF"}>
      {!den && (
        <g>
          <circle cx={290} cy={260} r={110} fill="#FFE8E8" />
          <path d="M240 210 L340 310 M340 210 L240 310" stroke="#D02020" strokeWidth={22} strokeLinecap="round" />
          <text x={290} y={470} textAnchor="middle" fontSize={40} fontWeight={900} fill="#D02020" fontFamily={FONT}>Giao dịch</text>
          <text x={290} y={520} textAnchor="middle" fontSize={40} fontWeight={900} fill="#D02020" fontFamily={FONT}>không thành công</text>
          <text x={290} y={600} textAnchor="middle" fontSize={28} fill="#6A6A6A" fontFamily={FONT}>Số tiền: 20.000.000 đ</text>
          <text x={290} y={650} textAnchor="middle" fontSize={28} fill="#6A6A6A" fontFamily={FONT}>Nội dung: LE CO DOI</text>
          <text x={290} y={740} textAnchor="middle" fontSize={30} fontWeight={800} fill="#D02020" fontFamily={FONT}>{`Lần ${Math.min(3, 1 + Math.floor(f / 40))}/3`}</text>
        </g>
      )}
      <BongLa x={-200} y={-200} w={900} h={1300} k={0.8} />
    </DienThoai>
  );
};

const LaUot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#1E2430" />
      <rect x={0} y={0} width={W} height={1100} fill="#2A3244" />
      <BongLa x={40} y={80} w={1000} h={900} k={1.4} />
      <rect x={0} y={1100} width={W} height={820} fill="#3A3E4A" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={1180 + i * 150} x2={W} y2={1180 + i * 150} stroke="#00000030" strokeWidth={4} />)}
      {/* chân giường sắt */}
      <rect x={60} y={700} width={36} height={900} fill="#5A6A7A" stroke={LINE} strokeWidth={3} />
      {/* lá non ướt sương */}
      <g transform={`translate(560 1480) rotate(${-18 + Math.sin(f / 30) * 2})`}>
        <path d="M-260 0 Q0 -170 260 0 Q0 170 -260 0Z" fill="#4ABA5A" stroke="#1E5A2A" strokeWidth={8} />
        <line x1={-260} y1={0} x2={260} y2={0} stroke="#1E5A2A" strokeWidth={6} />
        {[-160, -60, 40, 140].map((x, i) => <path key={x} d={`M${x} 0 Q${x + 40} ${i % 2 ? 60 : -60} ${x + 90} ${i % 2 ? 90 : -90}`} stroke="#2A7A3A" strokeWidth={4} fill="none" />)}
        {[-120, -20, 80, 170, -200].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={i % 2 ? 30 : -40} r={16} fill="#E8FFFF" opacity={0.85} />
            <circle cx={x - 4} cy={(i % 2 ? 30 : -40) - 5} r={5} fill="#FFFFFF" />
          </g>
        ))}
      </g>
      <ellipse cx={560} cy={1560} rx={300} ry={40} fill="#0A1A10" opacity={0.3} />
      {/* giọt nước rơi từ lá */}
      {[0, 1].map((i) => {
        const t = ((f + i * 50) % 100) / 100;
        return <circle key={i} cx={760 + i * 40} cy={1520 + t * 120} r={8} fill="#E8FFFF" opacity={1 - t} />;
      })}
    </g>
  );
};

const Atm: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#1A2030" />
    <rect x={160} y={160} width={760} height={1300} rx={30} fill="#3A4A5A" stroke={LINE} strokeWidth={6} />
    <rect x={240} y={260} width={600} height={420} rx={14} fill="#1A5A9A" />
    <text x={540} y={420} textAnchor="middle" fontSize={44} fontWeight={800} fill="#FFF" fontFamily={FONT}>Rút tiền thành công</text>
    <text x={540} y={500} textAnchor="middle" fontSize={56} fontWeight={900} fill="#FFE860" fontFamily={FONT}>3.000.000 đ</text>
    <text x={540} y={580} textAnchor="middle" fontSize={30} fill="#CDE" fontFamily={FONT}>Số dư: 214.000 đ</text>
    <rect x={340} y={860} width={400} height={30} rx={10} fill="#0A0A0A" />
    {/* xấp tiền polymer nhô ra */}
    <rect x={380} y={820} width={320} height={60} fill="#3AA8C8" stroke={LINE} strokeWidth={3} />
    {/* tay cầm giấy báo học phí */}
    <g transform="translate(560 1300) rotate(-8)">
      <rect x={-260} y={-200} width={520} height={340} fill="#F8F4EA" stroke={LINE} strokeWidth={4} />
      <text x={0} y={-130} textAnchor="middle" fontSize={34} fontWeight={800} fill="#1A1A1A" fontFamily="serif">GIẤY BÁO HỌC PHÍ</text>
      <text x={-220} y={-60} fontSize={28} fill="#1A1A1A" fontFamily="serif">Học kỳ II · năm thứ tư</text>
      <text x={-220} y={0} fontSize={28} fill="#1A1A1A" fontFamily="serif">Số tiền: <tspan fontWeight={800}>9.800.000 đ</tspan></text>
      <text x={-220} y={60} fontSize={28} fill="#C01818" fontFamily="serif">Hạn nộp: 15/01</text>
    </g>
    <path d="M820 1600 Q900 1480 1000 1460 L1080 1500 L1080 1920 L860 1920Z" fill="#E8C0A0" stroke={LINE} strokeWidth={6} />
  </g>
);

const HopThiec: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#2A1C12" />
      {/* mặt chiếu cói */}
      <rect x={0} y={500} width={W} height={1420} fill="#B89A5A" />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={0} y1={520 + i * 48} x2={W} y2={520 + i * 48} stroke="#9A7A3A" strokeWidth={3} />)}
      <Glow x={540} y={900} r={700} k={0.35} />
      {/* hộp thiếc mở nắp */}
      <path d="M180 760 L900 760 L860 400 L220 400Z" fill="#8A8A86" stroke={LINE} strokeWidth={6} />
      <path d="M240 430 L840 430 L870 740 L210 740Z" fill="#C0C0BC" opacity={0.6} />
      <text x={540} y={600} textAnchor="middle" fontSize={44} fontWeight={800} fill="#6A2A2A" opacity={0.5} fontFamily="serif">BÁNH QUY</text>
      <rect x={160} y={780} width={760} height={560} fill="#7A7A76" stroke={LINE} strokeWidth={6} />
      <rect x={190} y={800} width={700} height={500} fill="#3A3A38" />
      {/* giấy tờ: sổ hộ khẩu, giấy khai sinh */}
      <rect x={220} y={830} width={320} height={420} fill="#E8D8B0" stroke={LINE} strokeWidth={3} transform="rotate(-4 380 1040)" />
      <text x={380} y={900} textAnchor="middle" fontSize={28} fontWeight={700} fill="#5A3A2A" fontFamily="serif" transform="rotate(-4 380 1040)">GIẤY KHAI SINH</text>
      {/* tờ giấy đỏ ố gấp tư */}
      <g transform={`translate(660 1020) rotate(${8 + Math.sin(f / 40)})`}>
        <rect x={-150} y={-170} width={300} height={340} fill="#B8402A" stroke={LINE} strokeWidth={4} />
        <rect x={-150} y={-170} width={300} height={340} fill="#E8C080" opacity={0.25} />
        <line x1={0} y1={-170} x2={0} y2={170} stroke="#7A2418" strokeWidth={3} />
        <line x1={-150} y1={0} x2={150} y2={0} stroke="#7A2418" strokeWidth={3} />
        <ellipse cx={-60} cy={80} rx={60} ry={40} fill="#8A6A3A" opacity={0.35} />
      </g>
      {/* sợi dây xanh bạc màu */}
      <path d="M260 1280 Q420 1180 520 1260 Q640 1340 820 1250" stroke="#6AA88A" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M260 1280 Q420 1180 520 1260 Q640 1340 820 1250" stroke="#A8D0B8" strokeWidth={4} fill="none" strokeDasharray="10 14" />
    </g>
  );
};

const ToKhoan: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#1E140C" />
    <rect x={0} y={1300} width={W} height={620} fill="#B89A5A" />
    <Glow x={540} y={900} r={760} k={0.45} />
    <g transform="rotate(-3 540 900)">
      <rect x={140} y={300} width={800} height={1100} fill="#B23A24" stroke={LINE} strokeWidth={6} />
      <rect x={140} y={300} width={800} height={1100} fill="#E8C890" opacity={0.3} />
      <line x1={540} y1={300} x2={540} y2={1400} stroke="#7A2418" strokeWidth={4} opacity={0.6} />
      <line x1={140} y1={850} x2={940} y2={850} stroke="#7A2418" strokeWidth={4} opacity={0.6} />
      {/* chữ nho mờ: mỗi chữ vài nét bút lông khác nhau (ngang, sổ, phẩy, mác, chấm, khung) */}
      {Array.from({ length: 4 }).map((_, c) =>
        Array.from({ length: 5 }).map((_, r) => {
          const x = 800 - c * 140;
          const y = 400 + r * 100;
          const k = (c * 5 + r * 3) % 6;
          const net = [
            `M${x - 30} ${y - 26} h56 M${x - 4} ${y - 34} v70 M${x - 30} ${y + 4} q14 18 -6 34 M${x + 8} ${y + 2} q16 20 26 30`,
            `M${x - 28} ${y - 30} h22 v56 h-22z M${x + 6} ${y - 24} h26 M${x + 18} ${y - 32} v66 M${x + 4} ${y + 36} q18 -6 30 -2`,
            `M${x - 32} ${y - 20} q30 -10 62 -4 M${x} ${y - 36} q-6 40 -32 70 M${x} ${y - 6} q12 26 32 40 M${x - 22} ${y + 16} h40`,
            `M${x - 6} ${y - 38} l6 8 M${x - 30} ${y - 20} h60 M${x - 22} ${y - 2} h44 v34 h-44z`,
            `M${x - 30} ${y - 30} q6 30 -4 64 M${x - 18} ${y - 26} h46 M${x + 4} ${y - 26} v60 q-4 6 -12 2 M${x - 14} ${y + 8} h36`,
            `M${x - 26} ${y - 34} l12 12 M${x - 32} ${y - 4} l12 6 M${x - 28} ${y + 34} q10 -16 20 -30 M${x} ${y - 30} h30 v62 M${x} ${y} h30`,
          ][k];
          return <path key={`${c}-${r}`} d={net} opacity={0.62} stroke="#1A0A06" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />;
        }),
      )}
      {/* dòng quốc ngữ */}
      <text x={540} y={1000} textAnchor="middle" fontSize={56} fontWeight={800} fill="#1A0A06" fontFamily="serif">Đinh Thị Thu Hà</text>
      <text x={540} y={1080} textAnchor="middle" fontSize={40} fill="#1A0A06" fontFamily="serif">sinh năm 2004</text>
      <text x={540} y={1160} textAnchor="middle" fontSize={40} fontStyle="italic" fill="#1A0A06" fontFamily="serif">khoán cho Cô · năm 2007</text>
      {/* dấu son, dây xanh buộc mép */}
      <rect x={720} y={1220} width={120} height={120} fill="none" stroke="#E81810" strokeWidth={10} />
      <path d="M140 360 Q100 420 140 480" stroke="#6AA88A" strokeWidth={14} fill="none" />
      <ellipse cx={300} cy={1300} rx={110} ry={60} fill="#7A5A2A" opacity={0.35} />
    </g>
  </g>
);

const BaPhone: React.FC = () => {
  const f = useCurrentFrame();
  const names = ["Trang", "Mẹ Trang", "Chị Hoa"];
  return (
    <g>
      <rect width={W} height={H} fill="#1A0606" />
      <rect x={0} y={1100} width={W} height={820} fill="#8A2420" />
      {names.map((n, i) => {
        const x = 40 + i * 340;
        const j = Math.sin(f * 2.2 + i) * 3;
        return (
          <g key={n} transform={`translate(${-40 + i * 360 + j} ${300 + (i % 2) * 160}) scale(1.3)`}>
            <rect x={0} y={0} width={320} height={640} rx={36} fill="#16181E" stroke={LINE} strokeWidth={5} />
            <rect x={12} y={20} width={296} height={600} rx={22} fill="#F4F6FA" />
            <g style={{ mixBlendMode: "screen" }}>
              <ellipse cx={160} cy={320} rx={260} ry={420} fill="#7AB8FF" opacity={0.12} />
            </g>
            <circle cx={50} cy={70} r={22} fill="#7A2A1A" stroke="#E8B830" strokeWidth={3} />
            <text x={82} y={64} fontSize={18} fontWeight={800} fill="#1A1A1A" fontFamily={FONT}>Phúc Đức</text>
            <text x={82} y={86} fontSize={18} fontWeight={800} fill="#1A1A1A" fontFamily={FONT}>Thượng Ngàn</text>
            <text x={160} y={128} textAnchor="middle" fontSize={18} fill="#8A8A8A" fontFamily={FONT}>{`gửi ${n} · 0:00`}</text>
            <rect x={24} y={150} width={272} height={300} rx={20} fill="#ECEEF2" />
            {["Con căn Cô Đôi,", "căn nặng lắm.", "Cả nghìn người xem", "giá ấy, chỉ con", "mới khóc.", "Cô đang gọi con đấy."].map((l, k) => (
              <text key={k} x={40} y={190 + k * 42} fontSize={22} fill="#1A1A1A" fontFamily={FONT}>
                {l}
              </text>
            ))}
          </g>
        );
      })}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${60 + i * 360} 1920 Q${70 + i * 360} ${1420 + (i % 2) * 160} ${150 + i * 360} ${1320 + (i % 2) * 160} L${330 + i * 360} ${1320 + (i % 2) * 160} Q${360 + i * 360} ${1500 + (i % 2) * 160} ${330 + i * 360} 1920Z`} fill={["#E8C0A0", "#D8A888", "#F0D0B4"][i]} stroke={LINE} strokeWidth={6} />
      ))}
    </g>
  );
};

const TraLai: React.FC = () => (
  <DienThoai nen="#0E1410" gio="9:15" sang="#FFFFFF">
    <rect x={0} y={-120} width={580} height={130} fill="#1A5A9A" />
    <text x={290} y={-40} textAnchor="middle" fontSize={34} fontWeight={800} fill="#FFF" fontFamily={FONT}>Biến động số dư</text>
    <circle cx={290} cy={190} r={100} fill="#E4F6E8" />
    <path d="M240 190 L280 230 L350 150" stroke="#1A9A3A" strokeWidth={20} fill="none" strokeLinecap="round" />
    <text x={290} y={400} textAnchor="middle" fontSize={64} fontWeight={900} fill="#1A9A3A" fontFamily={FONT}>+60.000.000 đ</text>
    <text x={290} y={470} textAnchor="middle" fontSize={30} fill="#6A6A6A" fontFamily={FONT}>Nội dung: TRA LAI</text>
    <text x={290} y={530} textAnchor="middle" fontSize={26} fill="#9A9A9A" fontFamily={FONT}>từ: NGUYEN VAN PHUC</text>
    <rect x={40} y={640} width={500} height={110} rx={20} fill="#FFF4E4" />
    <text x={290} y={690} textAnchor="middle" fontSize={28} fill="#8A5A2A" fontFamily={FONT}>Đã chuyển đi: 87.000.000 đ</text>
    <text x={290} y={734} textAnchor="middle" fontSize={28} fontWeight={800} fill="#C01818" fontFamily={FONT}>Còn thiếu: 27.000.000 đ</text>
  </DienThoai>
);

const TinMoi: React.FC = () => (
  <DienThoai nen="#06080E" gio="2:07" ten="Thiên Ân Thượng Ngàn" tay={false}>
    <text x={290} y={40} textAnchor="middle" fontSize={22} fill="#9A9A9A" fontFamily={FONT}>Tin nhắn chờ · trang mới tạo</text>
    <Bong y={70} lines={["Cả nghìn người xem giá ấy,", "chỉ con mới khóc."]} dam />
    <Bong y={230} lines={["Cô đang gọi con đấy."]} />
  </DienThoai>
);

const CLOSEUP_DC_LIST: Record<string, [string, React.FC]> = {
  tinThoai: ["điện thoại lúc 2:07: tin nhắn thoại của trang \"thầy\" đang phát, sóng âm nhảy", TinThoai],
  chuyenKhoan: ["ứng dụng ngân hàng: lịch sử chuyển khoản \"LE CO DOI\", tổng 87.000.000 đ", ChuyenKhoan],
  binhLuan: ["điện thoại: video giá Cô Đôi áo xanh lá nhạt, đang gõ bình luận \"sao em xem giá này lại khóc ạ\"", BinhLuan],
  tinThay: ["tin nhắn đầu của \"thầy\": \"Con căn Cô Đôi… Cô đang gọi con đấy\"", TinThay],
  leTrinh: ["tin nhắn có ảnh mâm lễ, \"Lễ trình: 3.000.000\"", LeTrinh],
  tinDo: ["tin nhắn dọa chữ đỏ: \"Lưng mẹ con, mới là khởi đầu thôi\"", TinDo],
  bangGia: ["bảng giá trong tin nhắn: giải hạn, mở phủ 120 triệu, cọc 60, hạn chót rằm tháng Chạp", BangGia],
  loiGd: ["23:41, \"Giao dịch không thành công\" ba lần rồi màn hình tắt; bóng lá rừng lay", LoiGd],
  laUot: ["bóng lá rừng trên tường phòng trọ, chiếc lá non ướt sương dưới chân giường", LaUot],
  atm: ["cây ATM: rút 3 triệu, số dư 214 nghìn; tay cầm giấy báo học phí", Atm],
  hopThiec: ["hộp thiếc bánh quy mở trên chiếu: giấy tờ, sợi dây xanh bạc, tờ giấy đỏ ố gấp tư", HopThiec],
  toKhoan: ["tờ khoán giấy đỏ ố: chữ nho mờ, tên Đinh Thị Thu Hà, \"khoán cho Cô · năm 2007\", dấu son", ToKhoan],
  baPhone: ["ba điện thoại cạnh nhau, ba người nhận, cùng một tin nhắn y hệt của \"thầy\"", BaPhone],
  traLai: ["biến động số dư +60.000.000 đ, \"TRA LAI\", còn thiếu 27 triệu", TraLai],
  tinMoi: ["điện thoại 2:07, tin nhắn chờ từ một trang \"thầy\" mới tạo, cùng câu cũ", TinMoi],
};
export const CLOSEUP_DC = Object.keys(CLOSEUP_DC_LIST);
export const CLOSEUP_DC_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_DC_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupDC: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_DC_LIST[item]?.[1];
  return C ? <C /> : null;
};
