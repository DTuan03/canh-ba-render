import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BuiBay, Chia, Chu, LoHoa, Nen, Oi, Quang, R, r01, Tay, Thuyen, Troi, useHas } from "./DoiTienChung";
import { DA_ON, L, len, Roi, vach } from "./DoiTienNguoi";

/* CẢNH LẺ tập Đổi tiền lẻ: (1) hồi ức bà Thìa thời trẻ buôn chuyến trên sông Cầu (tông nâu cũ); (2) lò hóa vàng sau đền ban tối, chú Ổn châm lửa đốt con thuyền;
 * (3) nhà văn hóa thôn buổi chiều: ban làng ngồi dãy bàn, chùm chìa đặt giữa, chú Ổn ngồi cuối viết tờ tự khai. Không quốc huy, không tên tổ chức thật. */

/** con đò buôn gỗ mui cói chở thúng hàng: gốc = giữa đáy, dài ~760·s */
const DoBuon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame(), b = Math.sin(f / 14) * 6;
  return <g transform={`translate(${x} ${y + b}) rotate(${Math.sin(f / 18) * 1.4}) scale(${s})`} strokeLinejoin="round">
    <path d="M-380 -60 Q-300 30 0 30 Q300 30 400 -80 L360 -60 H-340Z" fill="#6A4A2A" stroke={L} strokeWidth={6} /><path d="M-340 -60 H360" stroke="#4A2E18" strokeWidth={8} />
    <path d="M-60 -60 V-200 Q80 -260 220 -200 V-60" fill="#B89A5A" stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <path key={i} d={`M${-50 + i * 40} -64 V${-196 - Math.sin((i / 6) * Math.PI) * 40}`} stroke="#8A6E34" strokeWidth={4} />)}
    {[-260, -180, 280].map((c, i) => <g key={i}><path d={`M${c - 50} -60 Q${c} -140 ${c + 50} -60Z`} fill="#C89A4A" stroke={L} strokeWidth={4} /><circle cx={c} cy={-100} r={22} fill={["#E8A020", "#5AA040", "#D84A2A"][i]} stroke={L} strokeWidth={3} /></g>)}
  </g>;
};
const Khac: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 9b · hồi ức: bà Thìa ngày trẻ chống sào con đò buôn chuyến trên sông Cầu lúc sớm; ảnh ngả nâu như ảnh cũ */}
      {has("song") && <g><Troi g="som" y={1100} mx={800} my={420} /><g opacity={0.7}>{vach(5).map((_, i) => <path key={i} d={`M${-200 + i * 320} 1060 Q${-40 + i * 320} ${880 - r01(i, 2) * 80} ${120 + i * 320} 1060Z`} fill="#6A8A6A" />)}</g><path d="M-300 1060 H1380 V2300 H-300Z" fill="#7A9AA0" />{vach(14).map((_, i) => <path key={i} d={`M${-200 + ((i * 170 + f * 2) % 1600)} ${1120 + (i % 5) * 120} q40 -10 80 0`} stroke="#C8DCDC" strokeWidth={4} fill="none" opacity={0.6} />)}
        <Roi who="ba" x={360} y={1380} s={1.9} them={{ hairColor: "#2A1E1C", wrinkles: false, gaunt: false, tap: undefined, headwear: "khanVan", hatColor: "#3A2E2A", shirt: "#5A4A3A", skin: "#D8A47E" }} e="neutral" mieng="neutral" nhin={4} t={[300, 1040]} p={[340, 960]} /><path d="M260 1280 L420 560" stroke="#8A6A3A" strokeWidth={14} strokeLinecap="round" />
        <DoBuon x={540} y={1400} s={1.05} /><path d="M-300 1500 H1380" stroke="#5A7A80" strokeWidth={4} opacity={0.5} />
        <rect x={-300} y={-300} width={1680} height={2600} fill="#8A5A2A" opacity={0.28} /><rect x={-300} y={-300} width={1680} height={2600} fill="none" stroke="#2A1A0E" strokeWidth={120} opacity={0.35} /><Oi k={0.55} c="#2A1A0E" /></g>}
      {/* 12 · tối, lò hóa vàng sau đền: chú Ổn bật lửa châm góc con thuyền; Lanh đứng nhìn bên trái */}
      {has("lo") && <g><Troi g="dem" y={1200} mx={200} my={240} /><path d="M-300 1200 H1380 V2300 H-300Z" fill="#2E2420" /><LoHoa x={720} y={1400} s={1.25} lua={0.5} />
        <Roi who="lanh" x={170} y={1720} s={2.2} e="sad" mieng="neutral" nhin={6} tham /><Roi who="onDem" x={460} y={1760} s={2.4} e="neutral" mat="xuong" mieng="neutral" nhin={6} t={[540, 1290]} p={[600, 1300]} gp={1} />
        <Thuyen x={600} y={1260} s={0.4} r={-14} lua={len(f, 20, 40, 0, 1)} /><g transform="translate(540 1300)"><rect x={-14} y={-10} width={28} height={44} rx={4} fill="#D8282E" stroke={L} strokeWidth={3} /><path d={`M0 -10 q${Math.sin(f / 2) * 4} -20 0 -36`} stroke="#FFB04A" strokeWidth={8} strokeLinecap="round" /></g><Quang x={600} y={1260} r={300} k={0.5} c="#FF9A3A" /><Oi k={0.5} /></g>}
      {/* 12b · cận miệng lò: con thuyền bén lửa rơi vào lò hóa vàng */}
      {has("loChay") && <g><Nen c={["#0E0806", "#1A0E0A", "#24140E"]} y={2000} /><g transform="translate(540 2080) scale(3.2)"><LoHoa x={0} y={0} lua={0.9} /></g>
        <Thuyen x={len(f, 0, 140, 600, 540)} y={len(f, 0, 140, 620, 1560)} s={1.3} r={len(f, 0, 140, -10, 40)} chay lua={1} o={len(f, 140, 160, 1, 0)} /><Oi k={0.5} /></g>}
      {/* 25 · nhà văn hóa thôn, chiều: ban làng ngồi dãy bàn, chùm chìa khóa đặt giữa bàn; chú Ổn ngồi cuối bàn viết tờ tự khai */}
      {has("vanHoa") && <g><Nen c={["#C8C0A8", "#D2CAB2", "#BEB49A"]} y={1300} /><rect x={-300} y={260} width={1680} height={60} fill="#B8282E" stroke={L} strokeWidth={5} /><Chu x={540} y={305} s={40} c="#F2D27A" a="middle" b={800}>NHÀ VĂN HÓA THÔN</Chu>
        {[120, 960].map((c) => <g key={c}><rect x={c - 90} y={420} width={180} height={300} fill="#9AC4E0" stroke={L} strokeWidth={6} /><path d={`M${c} 420 V720 M${c - 90} 570 H${c + 90}`} stroke={L} strokeWidth={5} /><Quang x={c} y={570} r={220} k={0.3} c="#FFE0A0" /></g>)}
        <path d="M-300 1200 H1380 V2300 H-300Z" fill="#A89A80" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1220 + i * i * 14} H1380`} stroke="#8A7E66" strokeWidth={3} />)}
        {[["bl1", 300], ["bl2", 540], ["bl3", 780]].map(([w, x], i) => <Roi key={i} who={w as string} x={x as number} y={1260} s={1.55} e="sad" mieng="neutral" nhin={i === 2 ? -3 : 3} t={[(x as number) - 60, 1130]} p={[(x as number) + 60, 1130]} />)}
        <g transform="translate(540 1180)"><path d="M-460 0 L-420 -60 H420 L460 0Z" fill="#E8E4DA" stroke={L} strokeWidth={5} /><path d="M-460 0 H460 V180 H-460Z" fill="#2E5A8A" stroke={L} strokeWidth={5} />{vach(3).map((_, i) => <g key={i} transform={`translate(${-240 + i * 240} -34)`}><ellipse rx={30} ry={8} fill="#F2F0EA" stroke={L} strokeWidth={2} /><rect x={-14} y={-30} width={28} height={28} fill="#E8E4DA" stroke={L} strokeWidth={2} /></g>)}</g>
        <Chia x={520} y={1150} s={1.2} r={70} />
        <Roi who="on" x={900} y={1640} s={1.9} flip e="sad" mat="xuong" mieng="sad" cui={10} nhin={-2} p={[800, 1400]} t={[960, 1410]} tham /><g transform="translate(830 1420) rotate(-8) scale(0.7)"><rect x={-110} y={-70} width={220} height={150} fill="#F6F4EC" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M-90 ${-44 + i * 20} H${50 + (i % 3) * 14}`} stroke="#3A4A8A" strokeWidth={3} opacity={0.6} />)}</g><Roi who="on" x={900} y={1640} s={1.9} flip chiTay p={[800, 1400]} t={[960, 1410]} /><Oi k={0.3} /></g>}
      <BuiBay n={10} c={has("lo") || has("loChay") ? "#FFB04A" : "#FFF6E0"} />
    </g>
  );
};

export const KHAC_BG: Record<string, BgTap> = {
  doiTienKhac: {
    label: "Cảnh lẻ tập Đổi tiền lẻ: hồi ức người đàn bà trẻ chống đò buôn trên sông (tông nâu cũ); lò hóa vàng sau đền ban tối, người áo da châm lửa đốt con thuyền giấy tiền; nhà văn hóa thôn, ban làng ngồi bàn, chùm chìa giữa bàn, người cuối bàn viết tự khai",
    variants: { song: "hồi ức đò buôn trên sông, tông nâu", lo: "lò hóa vàng tối, châm lửa con thuyền", loChay: "cận con thuyền bén lửa rơi vào lò", vanHoa: "nhà văn hóa thôn, chùm chìa giữa bàn, viết tự khai" },
    render: (v) => <Khac variant={v} />,
  },
};
