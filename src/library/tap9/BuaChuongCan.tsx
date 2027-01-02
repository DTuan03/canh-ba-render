import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { CanTreo, Chu, CocRao, DienThoai, Lon, Nen, Oi, Quang, r01, SO, Suong, ToBua, useHas, XapTien } from "./BuaChuongChung";
import { DA_LUNG, DA_ME, DA_NHAN, DA_TRUC, DA_MEN, L, len, vach, VANG_Q, XANH_TY } from "./BuaChuongNguoi";

/* ẢNH CẬN tập "Dịch tả lợn về xóm, thầy bán bùa dán chuồng": tay xé bùa, cân treo và tiền, tờ bùa cài cọc rào, ảnh trong điện thoại,
 * mặt sau tờ bùa có số, so số với thùng xe. Mỗi cận có hậu cảnh (vân gỗ, chiếu, sương, đèn). */

/** bàn tay cận: gốc = cổ tay; tay áo màu ao kéo về phía (dx,dy) */
const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; da: string; ao: string; vien?: string; nam?: boolean }> = ({ x, y, r = 0, s = 1, da, ao, vien, nam }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <path d="M-60 0 L-60 400 H60 L60 0Z" fill={ao} stroke={L} strokeWidth={6} />{vien && <path d="M-60 12 H60" stroke={vien} strokeWidth={16} />}
  <path d={nam ? "M-56 -10 Q-70 -120 -20 -150 Q30 -160 52 -110 Q70 -60 56 -10Z" : "M-56 -10 Q-64 -90 -40 -120 L-44 -200 Q-40 -220 -24 -214 L-14 -140 L-10 -230 Q-4 -248 12 -240 L14 -140 L22 -220 Q30 -236 44 -226 L40 -130 L52 -170 Q64 -180 70 -164 L58 -60 Q60 -30 56 -10Z"} fill={da} stroke={L} strokeWidth={5} />
</g>;
const GoBan: React.FC<{ c?: string }> = ({ c = "#6A4226" }) => <g><rect x={-300} y={-300} width={1680} height={2600} fill={c} />{vach(18).map((_, i) => <path key={i} d={`M-300 ${-200 + i * 140} Q540 ${-180 + i * 140 + (i % 3) * 20} 1380 ${-210 + i * 140}`} stroke="#000" strokeOpacity={0.12} strokeWidth={8} fill="none" />)}</g>;
/** ảnh xe tải chụp đêm qua khe cửa: xe bịt bạt đỗ sát mương, người dội nước rửa thùng; thùng sơn "THU MUA LỢN" và dãy số. gốc = tâm, rộng ~w */
const AnhXe: React.FC<{ w?: number }> = ({ w = 220 }) => { const k = w / 220; return <g transform={`scale(${k})`} strokeLinejoin="round">
  <rect x={-110} y={-200} width={220} height={400} fill="#0A1018" />
  <Quang x={40} y={-90} r={120} k={0.6} c="#E8F0C0" /><circle cx={40} cy={-120} r={8} fill="#F4F4D0" />
  <rect x={-90} y={-40} width={150} height={56} fill="#1E4A5A" stroke="#000" strokeWidth={2} /><rect x={-92} y={14} width={156} height={34} fill="#2E3A4A" stroke="#000" strokeWidth={2} />
  <Chu x={-14} y={30} s={13} c="#E8E8E0" a="middle" b={900} w={130}>THU MUA LỢN</Chu><Chu x={-14} y={45} s={11} c="#E8E8E0" a="middle" b={800} w={96}>{SO}</Chu>
  <path d="M60 -10 H92 Q100 -10 100 0 V48 H60Z" fill="#9A9A92" stroke="#000" strokeWidth={2} /><circle cx={-56} cy={52} r={13} fill="#000" /><circle cx={70} cy={52} r={13} fill="#000" />
  <path d="M-74 140 Q0 120 74 140 V200 H-74Z" fill="#3A2420" /><path d="M-60 60 Q-70 100 -64 140" stroke="#8A9AAA" strokeWidth={4} fill="none" opacity={0.7} /><path d="M-90 0 l-10 20 l6 20" stroke="#C8C0B0" strokeWidth={6} fill="none" />
  <rect x={-108} y={-196} width={50} height={18} fill="#000" opacity={0.5} /><Chu x={-104} y={-182} s={10} c="#FFF" b={600}>23:47</Chu>
</g>; };

const CanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 2d · cận tay áo vàng xé đôi tờ bùa trên chiếu cói, ánh đèn dầu */}
      {has("xe") && (() => { const x = len(f, 30, 70, 0, 120); return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A1A10" /><Quang x={540} y={900} r={900} k={0.6} c="#FFB050" />
        <path d="M-300 1300 H1380 V2300 H-300Z" fill="#E2D6B6" />{vach(20).map((_, i) => <path key={i} d={`M${-300 + i * 90} 1300 V2300`} stroke="#C8AA66" strokeWidth={3} />)}<path d="M-300 1340 H1380" stroke="#2E6A5A" strokeWidth={16} />
        <ToBua x={540} y={900} s={3.2} to rach={x} />
        <Tay x={320 - x} y={800} r={55} s={1.4} da={DA_MEN} ao={VANG_Q} vien="#B8282A" /><Tay x={760 + x} y={800} r={-55} s={1.4} da={DA_MEN} ao={VANG_Q} vien="#B8282A" />
        <Oi k={0.5} /></g>; })()}
      {/* 12b · cận: con lợn ốm móc trên cân treo, xấp tiền mặt, thùng xe sơn chữ trắng và dãy số */}
      {has("can") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0E141C" />
        <g transform="translate(700 1220) scale(1.7)"><rect x={-380} y={-380} width={500} height={250} fill="#1E4A5A" stroke={L} strokeWidth={6} /><rect x={-390} y={-160} width={520} height={90} fill="#2E3A4A" stroke={L} strokeWidth={6} /><Chu x={-130} y={-122} s={34} c="#F4F4EE" a="middle" b={900} w={420}>THU MUA LỢN</Chu><Chu x={-130} y={-82} s={30} c="#F4F4EE" a="middle" b={800} w={300}>{SO}</Chu></g>
        <Quang x={900} y={500} r={600} k={0.55} c="#E8F0FF" />
        <g transform="translate(820 260)"><CanTreo x={0} y={0} s={1.8} lac={Math.sin(f / 10) * 4} /><g transform="translate(-20 560)"><Lon x={0} y={0} s={1.3} kieu="nam" tim toi /></g></g>
        <g transform="translate(300 1640)"><Tay x={0} y={120} r={-10} s={1.2} da="#B07E58" ao="#5E6066" nam /><XapTien x={20} y={-40} s={1.4} r={-14} n={4} /></g>
        <Oi k={0.5} /></g>}
      {/* 14b · cận: tờ bùa gấp đôi cài vào cọc rào tre sát mép đường; xa sau là cổng tre còn cài then, sương */}
      {has("coc") && <g><Nen c={["#B8C4C8", "#D6DCDA", "#ECEAE0"]} y={2000} />
        <path d="M-300 1300 H1380 V2300 H-300Z" fill="#A88A62" opacity={0.7} />
        <g transform="translate(240 1300) scale(0.8)"><rect x={-200} y={-500} width={40} height={500} fill="#8A7448" stroke={L} strokeWidth={5} /><rect x={160} y={-500} width={40} height={500} fill="#8A7448" stroke={L} strokeWidth={5} /><rect x={-160} y={-460} width={320} height={440} fill="none" stroke={L} strokeWidth={5} />{vach(7).map((_, i) => <path key={i} d={`M${-140 + i * 46} -456 V-24`} stroke="#B8A070" strokeWidth={14} />)}<path d="M-170 -240 H170" stroke="#5A4A2A" strokeWidth={14} /></g>
        <Suong y={1100} k={0.6} />
        <CocRao x={640} y={2300} h={1700} s={1} bua={false} />
        <ToBua x={640} y={1100} s={2.6} gap r={-6} cu />
        <path d="M480 1060 H800" stroke="#6A5A34" strokeWidth={10} opacity={0.4} />
        <Oi k={0.3} /></g>}
      {/* 17b · cận màn hình điện thoại: ảnh chụp ban đêm qua khe cửa, xe tải rửa thùng sát mương */}
      {has("anh") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#3A3A32" /><Quang x={540} y={900} r={800} k={0.25} c="#E8F0FF" />
        <Tay x={760} y={1500} r={20} s={1.3} da="#CC9C78" ao="#4E5E6A" nam />
        <DienThoai x={540} y={1000} s={2.6} h={460} r={4}><AnhXe w={204} /></DienThoai>
        <Oi k={0.4} /></g>}
      {/* 18 · cận: tay Trực mở tờ bùa của mẹ, lật mặt sau: dãy số viết bút bi */}
      {has("lat") && (() => { const l = len(f, 30, 60, 0, 1); return <g><GoBan c="#7A6A52" /><Quang x={540} y={800} r={900} k={0.35} c="#FFF2D8" />
        <g transform={`translate(540 950) scale(${l < 0.5 ? 1 - l * 2 : (l - 0.5) * 2} 1)`}><ToBua x={0} y={0} s={4.0} sau={l >= 0.5} cu /></g>
        <Tay x={320} y={1240} r={45} s={1.3} da={DA_TRUC} ao={XANH_TY} /><Tay x={760} y={1240} r={-45} s={1.3} da={DA_TRUC} ao={XANH_TY} />
        <Oi k={0.35} /></g>; })()}
      {/* 18b · so: mặt sau tờ bùa (số bút bi) cạnh màn hình điện thoại (số sơn trên thùng xe): cùng một dãy */}
      {has("so") && <g><GoBan c="#7A6A52" /><Quang x={540} y={900} r={900} k={0.35} c="#FFF2D8" />
        <ToBua x={300} y={900} s={3.0} sau cu r={-4} />
        <DienThoai x={780} y={920} s={2.0} h={460} r={5}><AnhXe w={204} /></DienThoai>
        <g transform="translate(540 1480)"><path d="M-240 0 H240" stroke="#C8242A" strokeWidth={6} strokeDasharray="20 12" /></g>
        <Tay x={800} y={1500} r={14} s={1.2} da={DA_TRUC} ao={XANH_TY} nam />
        <Oi k={0.35} /></g>}
      {/* 26 · trong đền: tay chị Nhặn lật tờ bùa của mình, đặt cạnh điện thoại của Trực */}
      {has("so2") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#3A2416" /><Quang x={540} y={800} r={900} k={0.5} c="#FFB050" />
        <path d="M-300 1500 H1380 V2300 H-300Z" fill="#E2D6B6" />{vach(20).map((_, i) => <path key={i} d={`M${-300 + i * 90} 1500 V2300`} stroke="#C8AA66" strokeWidth={3} />)}
        <ToBua x={330} y={960} s={3.0} sau r={-6} />
        <Tay x={250} y={1340} r={-20} s={1.3} da={DA_NHAN} ao="#8A3236" />
        <DienThoai x={790} y={980} s={1.9} h={460} r={6}><AnhXe w={204} /></DienThoai>
        <Tay x={820} y={1520} r={12} s={1.25} da={DA_TRUC} ao={XANH_TY} nam />
        <Oi k={0.45} /></g>}
      {void r01}{void DA_LUNG}{void DA_ME}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  buaChuongCan: {
    label: "Ảnh cận tập bùa dán chuồng: tay áo vàng xé bùa trên chiếu, cân treo lợn ốm và tiền mặt trước thùng xe 'THU MUA LỢN', tờ bùa gấp cài cọc rào trong sương, ảnh xe rửa thùng trong điện thoại, mặt sau tờ bùa có số, so số với điện thoại",
    variants: { xe: "tay áo vàng xé đôi tờ bùa", can: "cân treo, tiền, thùng xe có số", coc: "tờ bùa gấp cài cọc rào, cổng cài, sương", anh: "ảnh xe rửa thùng trong điện thoại", lat: "tay lật tờ bùa thấy số", so: "số sau tờ bùa cạnh số trên xe trong điện thoại", so2: "tay người đàn bà lật bùa cạnh điện thoại, trong đền" },
    render: (v) => <CanBg variant={v} />,
  },
};
