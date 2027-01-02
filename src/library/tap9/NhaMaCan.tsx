import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { ChiaKhoa, Chu, LaSo, MayKhau, MayKhauGiay, Nen, Nen1, NhaMa, Oi, PhongBi, Quang, r01, useHas } from "./NhaMaChung";
import { DA_LUOM, DA_NGHIEM, L, len, vach } from "./NhaMaNguoi";

/* ẢNH CẬN tập "Nhà mã ba tầng": tô bánh đà máy khâu giấy, bóc lá sớ khỏi cửa nhà mã, bàn đạp máy khâu khẽ động trong đêm, ban công có máy khâu giấy,
 * cửa sơn lại dán sớ mới, chìa khóa trong ổ khóa kho, lá sớ cuối của mẹ, sổ thầy gạch số, chìa khóa đặt lên mâm. Chữ tự viết tiếng Việt, không logo. */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** bàn tay từ mép khung vào: gốc = đầu ngón (chỗ cầm), r = góc cánh tay (0: tay từ dưới lên), ao = màu tay áo */
const TayCam: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, da = DA_LUOM, ao = "#56683E", children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-70 160 L-80 700 H80 L70 160Z" fill={ao} stroke={L} strokeWidth={7} />
    <path d="M-60 170 Q-80 60 -40 0 Q0 -20 30 0 Q70 60 60 170Z" fill={da} stroke={L} strokeWidth={7} />
    <path d="M-40 4 Q-50 -40 -20 -46 Q0 -40 0 -10 M0 -10 Q4 -60 30 -56 Q50 -40 30 0" fill={da} stroke={L} strokeWidth={6} />
    {children}
  </g>
);

const Can: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 7b · xưởng mã, cận: tay Lượm cầm bút dạ đen tô bánh đà cái máy khâu giấy trên ban công nhà mã, nét run */}
      {has("to") && (() => { const a = f / 9, bx = 596 + Math.cos(a) * 52 + Math.sin(f * 1.7) * 4, by = 988 + Math.sin(a) * 52 + Math.cos(f * 2.3) * 4; return <g><Nen c={["#5A4A3A", "#7A6450", "#8A7058"]} y={1920} /><Quang x={540} y={700} r={900} k={0.5} c="#FFE6B0" />
        <rect x={-300} y={1300} width={1680} height={1000} fill="#D8B88A" stroke={L} strokeWidth={6} /><path d="M-300 1300 H1380" stroke="#B8862A" strokeWidth={14} />
        <rect x={-300} y={500} width={1680} height={800} fill="#F2D4D0" stroke={L} strokeWidth={6} /><rect x={420} y={520} width={300} height={780} fill="#8A2A26" stroke={L} strokeWidth={5} />
        <MayKhauGiay x={440} y={1300} s={6} />
        <path d={`M${596 + 52} 988 A52 52 0 ${a % (2 * Math.PI) > Math.PI ? 1 : 0} 1 ${bx} ${by}`} stroke="#141012" strokeWidth={9} fill="none" opacity={0.6} />
        {vach(13).map((_, i) => <path key={i} d={`M${-260 + i * 120} 1300 V1060`} stroke="#E8B84A" strokeWidth={14} />)}<path d="M-300 1060 H1380" stroke="#B8862A" strokeWidth={16} />
        <TayCam x={bx} y={by} s={1.3} r={-30}><g transform="translate(0 0)"><rect x={-14} y={-10} width={28} height={180} rx={8} fill="#2A2A2E" stroke={L} strokeWidth={4} transform="rotate(20)" /></g></TayCam>
        <Oi k={0.4} /></g>; })()}
      {/* 9b · cận cửa nhà mã: bàn tay thầy (tay áo the mận) bóc lá sớ viết tay khỏi cửa */}
      {has("boc") && (() => { const y = interpolate(f, [20, 70], [0, -260], clamp), r = interpolate(f, [20, 70], [0, -14], clamp); return <g><Nen c={["#C88A5A", "#E8A870", "#F2C890"]} y={1920} />
        <NhaMa x={540} y={2050} s={2.7} so="none" />
        <g transform={`translate(0 ${y})`}><LaSo x={540} y={1645} s={1.3} r={r} tay so={false} /></g>
        <TayCam x={600} y={1430 + y} s={1.5} r={200} da={DA_NGHIEM} ao="#6A2A3E" />
        <Quang x={200} y={300} r={800} k={0.5} c="#FFC070" /><Oi k={0.35} /></g>; })()}
      {/* 12b · đêm, cận bàn đạp lưới của máy khâu phủ khăn: không ai ngồi, bàn đạp khẽ nhún, bánh đà dưới gầm nhích */}
      {has("dap") && (() => { const d = f > 15 ? Math.sin((f - 15) / 7) * 6 * Math.exp(-(f - 15) / 120) : 0; return <g><Nen c={["#0E0810", "#1A0E14", "#2A1418"]} y={1920} /><Quang x={900} y={200} r={1000} k={0.45} c="#FF3A2A" />
        <path d="M-300 1520 H1380 V2300 H-300Z" fill="#2A1C1E" />
        <g transform="translate(-60 -1880) scale(3)"><MayKhau x={180} y={1170} s={1} khan quay={d * 8} dap={d} /></g>
        <Oi k={0.65} /></g>; })()}
      {/* 14b · cận ban công tầng hai: cái máy khâu giấy, bánh đà tô bút đen nét run */}
      {has("banCong") && <g><Nen c={["#E89A5A", "#F2B878", "#F6D29A"]} y={1920} /><NhaMa x={660} y={2152} s={3.6} so="chiem" /><Quang x={480} y={1000} r={300} k={0.2} c="#FFF6D0" /><Oi k={0.4} /></g>}
      {/* 14c · cận cửa chính sơn đỏ mới, lá sớ mới "Hương linh cụ ông Chiêm", mép dưới còn sót mẩu giấy trắng */}
      {has("cua") && <g><Nen c={["#C8483A", "#D8503E", "#C8403A"]} y={1920} />
        <rect x={-300} y={-300} width={1680} height={2600} fill="#E02A26" /><path d="M540 -300 V2300" stroke={L} strokeWidth={8} />{[[-260, 160], [700, 160]].map(([x, y], i) => vach(3).map((_, k) => <rect key={`${i}${k}`} x={x} y={y + k * 600} width={600} height={500} fill="none" stroke="#B8862A" strokeWidth={8} />))}
        {vach(6).map((_, i) => <path key={i} d={`M${100 + i * 160} 200 l40 400`} stroke="#FF6A5A" strokeWidth={10} opacity={0.35} />)}
        <g transform="translate(540 960) rotate(-1)"><rect x={-230} y={-420} width={460} height={760} fill="#F8E8A8" stroke="#8A1616" strokeWidth={10} /><rect x={-200} y={-390} width={400} height={700} fill="none" stroke="#C8302A" strokeWidth={4} />
          <Chu x={0} y={-250} s={58} c="#2A2A2A" a="middle" b={800}>HƯƠNG LINH</Chu><Chu x={0} y={-140} s={60} c="#2A2A2A" a="middle" b={700}>cụ ông</Chu><Chu x={0} y={-30} s={88} c="#2A2A2A" a="middle" b={900}>CHIÊM</Chu>
          {vach(4).map((_, i) => <rect key={i} x={-150} y={50 + i * 46} width={300 - (i % 2) * 60} height={12} fill="#5A5A5A" />)}
          <path d="M-232 340 L-180 400 L-120 360 L-60 420 L0 370 L40 350 L-232 350Z" fill="#FFFFFF" stroke={L} strokeWidth={4} /><path d="M-200 380 q20 -6 40 0" stroke="#22305A" strokeWidth={4} fill="none" /></g>
        <Quang x={540} y={900} r={700} k={0.25} c="#FFF0C0" /><Oi k={0.4} /></g>}
      {/* 16b · đêm, cận tay tra chìa vào ổ khóa đồng của cửa cuốn kho */}
      {has("chia") && (() => { const v = interpolate(f, [10, 30], [0, 35], clamp), mo = f > 40; return <g><Nen c={["#0E1218", "#1A2028", "#242A32"]} y={1920} />{vach(18).map((_, i) => <path key={i} d={`M-300 ${-100 + i * 120} H1380`} stroke="#4A5258" strokeWidth={60} />)}{vach(18).map((_, i) => <path key={`b${i}`} d={`M-300 ${-40 + i * 120} H1380`} stroke="#2A3036" strokeWidth={6} />)}
        <Quang x={700} y={500} r={900} k={0.35} c="#C8DCFF" />
        <g transform="translate(540 980)"><path d={`M-110 -80 Q-110 ${mo ? -330 : -260} 0 ${mo ? -330 : -260} Q110 ${mo ? -330 : -260} 110 ${mo ? -230 : -80}`} stroke="#9AA0A6" strokeWidth={40} fill="none" /><rect x={-170} y={-100} width={340} height={300} rx={30} fill="#C8962E" stroke={L} strokeWidth={8} /><circle cx={0} cy={40} r={30} fill="#3A2A10" /><rect x={-8} y={40} width={16} height={70} fill="#3A2A10" /></g>
        <g transform={`translate(540 1020) rotate(${v})`}><ChiaKhoa x={-30} y={260} s={2.2} r={-90} /></g>
        <TayCam x={560} y={1360} s={1.6} r={10} />
        <Oi k={0.55} /></g>; })()}
      {/* 17b · cận lá sớ cuối: chữ viết tay "Hương linh mẹ Phạm Thị Đậm… con trai Lượm kính dâng", số điện thoại bút đỏ góc dưới */}
      {has("laCuoi") && <g><Nen c={["#2A3236", "#3A4448", "#2A3034"]} y={1920} />{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 120} -300 V2300`} stroke="#22282C" strokeWidth={10} />)}
        <LaSo x={-60} y={960} s={4.6} r={3} i={29} />
        <g transform="translate(560 960) rotate(-2)"><rect x={-300} y={-520} width={600} height={1000} fill="#F8EEC8" stroke="#A8201C" strokeWidth={14} /><rect x={-260} y={-480} width={520} height={920} fill="none" stroke="#C8302A" strokeWidth={5} />
          <Chu x={-210} y={-370} s={58} c="#22305A" b={600} n>Hương linh mẹ</Chu><Chu x={-210} y={-270} s={66} c="#22305A" b={700} n>Phạm Thị Đậm</Chu>
          {vach(4).map((_, i) => <path key={i} d={`M-210 ${-180 + i * 60} q30 -10 60 0 t60 0 t60 -4 t60 2 t50 0`} stroke="#22305A" strokeWidth={5} fill="none" />)}
          <Chu x={-210} y={110} s={56} c="#22305A" b={600} n>con trai Lượm</Chu><Chu x={-210} y={190} s={56} c="#22305A" b={600} n>kính dâng</Chu>
          <Chu x={-220} y={390} s={62} c="#E0201C" b={800} n>09</Chu><path d="M-130 380 q16 -16 32 0 t32 0 t32 -6 t32 4 t32 0 t30 2" stroke="#E0201C" strokeWidth={7} fill="none" />
          <circle cx={0} cy={-500} r={16} fill="#C8C8C8" stroke={L} strokeWidth={4} /></g>
        <Quang x={540} y={200} r={900} k={0.35 + 0.1 * Math.sin(f / 3)} c="#D8ECFF" /><Oi k={0.55} /></g>}
      {/* 20c · cận cuốn sổ của thầy trên bàn điện: danh sách nhà đám chép từ số bút đỏ, gạch dần từng dòng; điện thoại bên cạnh */}
      {has("so") && (() => { const n = Math.min(9, Math.floor(f / 14)); return <g><Nen c={["#3A1A12", "#5A2A1A", "#4A2014"]} y={1920} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${i * 220} Q540 ${i * 220 + 30} 1380 ${i * 220}`} stroke="#3A1A10" strokeWidth={6} fill="none" />)}
        <Quang x={540} y={700} r={900} k={0.4} c="#FFC070" />
        <g transform="translate(500 960) rotate(-4)"><rect x={-420} y={-560} width={840} height={1120} fill="#F2EEE2" stroke={L} strokeWidth={8} /><path d="M0 -560 V560" stroke="#C8BCA4" strokeWidth={6} />
          {vach(9).map((_, i) => <g key={i}><Chu x={-380} y={-460 + i * 110} s={44} c="#2A2A2A" b={600} n>{["Nhà ô. Tuyên", "Nhà cô Hạnh", "Nhà ô. Lộc", "Nhà bà Sáu", "Nhà ô. Khải", "Nhà cụ Tám", "Nhà bà Liên", "Nhà ô. Thục", "Nhà cô Vân"][i]}</Chu><Chu x={40} y={-460 + i * 110} s={46} c="#E0201C" b={700} n>09</Chu><path d={`M110 ${-472 + i * 110} q14 -12 28 0 t28 0 t28 -4 t28 2 t26 0`} stroke="#E0201C" strokeWidth={6} fill="none" />{i < n && <path d={`M-390 ${-476 + i * 110} H360`} stroke="#2A2A2A" strokeWidth={6} />}</g>)}</g>
        <g transform="translate(940 1500) rotate(12)"><rect x={-90} y={-180} width={180} height={360} rx={24} fill="#16181E" stroke={L} strokeWidth={6} /><rect x={-74} y={-156} width={148} height={300} rx={8} fill="#2A3A44" /><circle cx={0} cy={60} r={30} fill="#3AB04A" /></g>
        <Oi k={0.45} /></g>; })()}
      {/* 26d · cận mâm đồng đầy phong bì: tay Lượm đặt chìa khóa kho lên mâm, ánh nến */}
      {has("mam") && (() => { const y = interpolate(f, [0, 30], [-160, 0], clamp); return <g><Nen c={["#1A0E0A", "#2A1610", "#3A2014"]} y={1920} /><Quang x={540} y={1100} r={800} k={0.55} c="#FFA040" />
        <g transform="translate(540 1300)"><ellipse rx={560} ry={200} fill="#B8862E" stroke={L} strokeWidth={8} /><ellipse cy={-20} rx={510} ry={170} fill="#D8A84A" stroke={L} strokeWidth={6} />
          {vach(10).map((_, i) => <PhongBi key={i} x={-380 + (i % 5) * 190} y={-80 + Math.floor(i / 5) * 110} s={1.2} r={(r01(i, 3) - 0.5) * 30} />)}
          <g transform={`translate(40 ${y - 60})`}><ChiaKhoa x={0} y={0} s={1.8} r={-20} /></g></g>
        {[200, 880].map((c) => <Nen1 key={c} x={c} y={900} s={1.4} />)}
        <TayCam x={620} y={1200 + y} s={1.5} r={190} />
        <Oi k={0.5} /></g>; })()}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  nhaMaCan: {
    label: "Ảnh cận tập nhà mã: tô bánh đà máy khâu giấy, bóc lá sớ khỏi cửa nhà mã, bàn đạp máy khâu khẽ động trong đêm, ban công có máy khâu giấy, cửa sơn mới dán sớ 'Hương linh cụ ông Chiêm', chìa khóa ổ khóa kho, lá sớ cuối của mẹ, sổ thầy gạch số, chìa khóa đặt lên mâm phong bì",
    variants: { to: "tay tô bút đen bánh đà máy khâu giấy", boc: "tay thầy bóc lá sớ viết tay khỏi cửa nhà mã", dap: "đêm, bàn đạp máy khâu khẽ động", banCong: "ban công có máy khâu giấy", cua: "cửa sơn mới, sớ mới, mẩu giấy trắng sót",
      chia: "tay tra chìa vào ổ khóa kho", laCuoi: "lá sớ viết tay của con cho mẹ, số điện thoại bút đỏ", so: "sổ danh sách nhà đám gạch dần", mam: "đặt chìa khóa lên mâm phong bì" },
    render: (v) => <Can variant={v} />,
  },
};
export { len, MayKhau };
