import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, Chen, Chu, DenBan, Khoi, len, LN, Oi, P, Phieu, Quang, R, r01, SoMo, ThungKinh, Tien, useHas, vach } from "./BocThamChung";
import { Ng, Roi, useNoi, useUid } from "./BocThamNguoi";

/* GIAN SAU ĐỀN (bocThamGian): buồng nhỏ, tường vôi xanh rêu bong tróc, xà gỗ, ban thờ nhỏ treo tường (khăn hồng, bát hương), cửa sổ chấn song,
 * lịch tờ "14 tháng Giêng", BÀN GỖ giữa buồng: đèn bàn chụp sắt xanh ánh vàng, thùng kính, nắm phiếu trắng, sổ, chén. Đêm: vàng ấm đối tím lạnh ở góc. */
const Buong: React.FC<{ som?: boolean }> = ({ som }) => { const id = useUid(), f = useCurrentFrame(); return <g>
  <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={som ? "#8AA098" : "#2E3A34"} /><stop offset="1" stopColor={som ? "#A8B8A8" : "#3E4A40"} /></linearGradient></defs>
  <rect x={-400} y={-400} width={1880} height={1900} fill={`url(#${id})`} />
  {vach(8).map((_, i) => <path key={i} d={`M${r01(i, 21) * 1000} ${300 + r01(i, 22) * 900} q20 -14 46 -2 q10 20 -12 30 q-24 4 -34 -28Z`} fill={som ? "#C8D0C0" : "#56604E"} opacity={0.6} />)}
  {/* xà gỗ */}<R x={-400} y={130} w={1880} h={60} f="#3A2418" k={6} />{[160, 920].map((x) => <R key={x} x={x - 30} y={-400} w={60} h={1900} f="#3A2418" k={6} />)}
  {/* cửa sổ chấn song */}<g transform="translate(720 520)"><R x={-150} y={-160} w={300} h={300} f={som ? "#FFE8C0" : "#1A1430"} k={8} />{som ? <Quang x={0} y={0} r={300} k={0.9} c="#FFE0A8" /> : <g><circle cx={60} cy={-60} r={40} fill="#FFF4DC" opacity={0.9} /><Quang x={60} y={-60} r={140} k={0.5} c="#E8D8F0" /></g>}{vach(5).map((_, i) => <R key={i} x={-130 + i * 60} y={-160} w={16} h={300} f="#4A2E1E" k={4} />)}</g>
  {som && <path d="M570 380 L870 380 L1300 1500 L300 1500Z" fill="#FFE8B0" opacity={0.18} />}
  {/* ban thờ treo tường */}<g transform="translate(300 520)"><R x={-120} y={0} w={240} h={24} f="#5A2E1E" k={5} /><P d="M-124 0 H124 L116 50 H-116Z" f="#E86A90" w={5} /><P d="M-30 0 H30 L24 -40 H-24Z" f="#D8C8A0" w={5} />{[-12, 0, 12].map((a) => <path key={a} d={`M${a} -40 V-80`} stroke="#C83A2A" strokeWidth={4} />)}<Khoi x={0} y={-84} h={160} o={0.25} /><circle cx={70} cy={-20} r={20} fill="#B8722E" stroke={LN} strokeWidth={4} /><circle cx={70} cy={-20} r={13} fill="#C8E0EA" /><R x={-90} y={-30} w={10} h={30} f="#F8EAD8" k={3} /><path d={`M-85 -32 q${-4 + Math.sin(f / 6) * 2} -10 0 -18 q4 8 0 18Z`} fill="#FFC04A" stroke={LN} strokeWidth={2} /></g>
  {/* lịch tờ */}<g transform="translate(120 860)"><R x={-70} y={-90} w={140} h={180} f="#F8F2E6" k={5} /><R x={-70} y={-90} w={140} h={40} f="#C8202A" k={5} /><Chu x={0} y={30} s={78} a="middle" c="#C8202A" b={800}>14</Chu><Chu x={0} y={70} s={18} a="middle" c="#3A2A2A" b={600}>tháng Giêng</Chu></g>
  {/* tủ gỗ phải, thùng giấy */}<g transform="translate(1020 1200)"><R x={-120} y={-500} w={240} h={500} f="#5A3424" k={6} /><path d="M0 -500 V0 M-120 -250 H120" stroke={LN} strokeWidth={4} />{[-60, 60].map((x) => <circle key={x} cx={x / 4} cy={-280} r={6} fill="#C8A040" />)}</g>
  {/* sàn */}<rect x={-400} y={1500} width={1880} height={900} fill={som ? "#8A6A52" : "#3A2A24"} /><path d="M-400 1500 H1480" stroke={LN} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M${-400 + i * 260} 1500 L${-800 + i * 400} 2400`} stroke={som ? "#6A4E3A" : "#2A1E1A"} strokeWidth={4} />)}
</g>; };
/** BÀN GỖ: mặt ở y = 1450 (x 140..940), chân xuống sàn */
const Ban: React.FC<{ som?: boolean; children?: React.ReactNode; thung?: boolean; phieu?: boolean; so?: boolean; chen?: boolean; den?: boolean }> = ({ som, children, thung = true, phieu = true, so, chen, den = true }) => <g>
  {children}
  <P d="M100 1450 H980 L1000 1490 H80Z" f={som ? "#8A5A38" : "#6A3E26"} w={6} /><R x={80} y={1490} w={920} h={40} f={som ? "#6A4228" : "#4A2A18"} k={6} />{[120, 960].map((x) => <R key={x} x={x - 16} y={1530} w={32} h={300} f={som ? "#6A4228" : "#4A2A18"} k={6} />)}
  {den && <DenBan x={200} y={1460} s={1.1} k={som ? 0.3 : 1} />}
  {thung && <ThungKinh x={640} y={1462} s={0.95} n={18} toi={!som} chu={false} />}
  {phieu && <g>{vach(12).map((_, i) => <Phieu key={i} x={340 + r01(i, 31) * 160} y={1454 - r01(i, 32) * 20} r={r01(i, 33) * 80 - 40} s={1.3} />)}</g>}
  {so && <g transform="translate(420 1440) rotate(-4) scale(0.8, 0.5)"><SoMo x={0} y={0} s={1} mau="#7A2A2A" /></g>}
  {chen && <g><Phieu x={420} y={1448} r={-6} s={2} /><Chen x={420} y={1452} s={0.9} /></g>}
</g>;

const CGian: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), som = has("som"), noi = useNoi("Gian", variant);
  return <g>
    <Buong som={som} />
    {has("xa") && <g><Ban><Roi who="kham" x={560} y={1500} s={1.35} e="happy" mat="mo" nhin={6} t={[460, 1440]} p={[900, 1080]} gt={1} gp={1} /></Ban><Ng who="se" x={900} y={1760} size={600} e="neutral" flip seed={3} /><g transform="translate(1000 1760)"><path d="M-90 0 H90" stroke={LN} strokeWidth={0} /></g></g>}
    {has("tap") && <g><Ban phieu={false} /><Roi who="seKhan" x={600} y={1730} s={1.5} mat="bit" e="neutral" t={[640, 1350]} p={[660, 1560]} gt={1} gp={-1} /><Roi who="kham" x={840} y={1790} s={1.65} e="happy" mat="cuoi" o={noi} nhin={-6} dau={-6} t={[655, 1540]} p={[930, 1560]} gt={1} gp={-1} /><Tien x={650} y={1540} s={0.6} r={-70} /></g>}
    {has("chen") && <Ban som chen phieu={false}><Roi who="kham" x={430} y={1560} s={1.75} e="angry" mat="mo" nhin={-2} dau={8} cui={8} t={[380, 1420]} p={[440, 1404]} gt={1} gp={-1} /></Ban>}
    {has("mau") && <Ban thung={false} phieu so={false} />}
    {has("tu") && <Ban so thung phieu={false}>
      <Roi who="kham" x={360} y={1560} s={1.7} e="angry" mat="mo" o={noi} nhin={6} t={[280, 1430]} p={[470, 1440]} gt={1} gp={-1} />
      <Roi who="tu" x={790} y={1560} s={1.65} e="happy" mat="cuoi" nhin={-6} dau={Math.sin(f / 9) * 4} t={[700, 1430]} p={[930, 1380]} gt={1} gp={1} />
    </Ban>}
    {!som && <Bui n={8} c="#FFE8B0" o={0.3} />}
    <Oi k={som ? 0.2 : 0.5} c="#0A0A14" />
  </g>;
};

export const GIAN_BG: Record<string, BgTap> = {
  bocThamGian: { label: "Gian sau đền (trong buồng): tường xanh rêu, ban thờ nhỏ treo tường, lịch tờ 14 tháng Giêng, bàn gỗ, đèn bàn vàng, thùng kính, phiếu trắng; người đứng y≈1700",
    variants: { noi: "người vẽ sẵn nói theo giọng cảnh", xa: "thầy Khảm sau bàn vẫy Sẻ vào", tap: "Sẻ bịt mắt mò thùng, thầy dúi tiền (noi: thầy nói)", som: "sáng sớm (nắng qua cửa sổ)", chen: "(với som) thầy cau mặt đè chén lên tờ phiếu", mau: "bàn có phiếu, sổ (chừa chỗ người đứng trước)", tu: "thầy và cậu Tú bên cuốn sổ nợ (noi: thầy nói)" }, render: (v) => <CGian variant={v} /> },
};
