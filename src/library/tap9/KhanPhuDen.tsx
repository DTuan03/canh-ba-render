import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { DenMenSan } from "../SceneryBaMen";
import { DaiToi, DienThoai, KhanGap, KhanMo, Nen1, Oi, Quang, useHas, vach } from "./KhanPhuChung";
import { KhanKin, L, Roi, useNoi } from "./KhanPhuNguoi";

/* ĐỀN BÀ MẾN ven sông Đáy (bản chuẩn `DenMenSan` ở src/library/SceneryBaMen.tsx; gian thờ Cô: khám y 360–920, ban thờ 920–1260, chiếu từ 1380).
 * Người vẽ lên trên: Nhi áo trắng ngồi giữa chiếu (y≈1720), bà Mến đứng sau (y≈1560), cung văn chiếu trái (y≈1680), hầu dâng hai bên (y≈1780).
 * Ngoài sân: bậc thềm y≈1080–1120, sân gạch từ 1080. Thánh không hiện hình; khăn phủ kín khi Thánh chưa về. */

/** đàn nguyệt trên tay cung văn: gốc = thùng đàn */
const DanNguyet: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = -30 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><circle r={60} fill="#C8A060" stroke={L} strokeWidth={4} /><circle r={48} fill="#E8C880" /><path d="M0 -60 L0 -260" stroke="#6A4A2A" strokeWidth={14} /><path d="M-10 -260 H10 V-300 H-10Z" fill="#3A2414" stroke={L} strokeWidth={3} /><path d="M-4 -60 L-4 -258 M4 -60 L4 -258" stroke="#F4E8C0" strokeWidth={1.6} />{vach(5).map((_, i) => <path key={i} d={`M-8 ${-100 - i * 32} H8`} stroke={L} strokeWidth={2} />)}</g>;
/** phách tre và trống con trên chiếu */
const PhachTrong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-60 0 H60 V-36 H-60Z" fill="#B88A48" stroke={L} strokeWidth={3} /><path d="M-40 -36 l10 -50 M20 -36 l16 -46" stroke="#6A4A2A" strokeWidth={6} /><g transform="translate(140 0)"><ellipse rx={50} ry={16} fill="#B8382A" stroke={L} strokeWidth={3} /><path d="M-50 0 V-50 Q0 -62 50 -50 V0" fill="#B8382A" stroke={L} strokeWidth={3} /><ellipse cy={-50} rx={50} ry={16} fill="#E8D8B0" stroke={L} strokeWidth={3} /></g></g>;
/** dàn cung văn + hầu dâng quanh chiếu (gian thờ): cv trái với đàn nguyệt, người phách; hai hầu dâng quỳ hai bên */
const Dan: React.FC<{ hau?: boolean; hat?: boolean }> = ({ hau = true, hat }) => {
  const f = useCurrentFrame(), g = hat ? Math.sin(f / 8) * 4 : 0;
  return <g>
    <Roi who="cv" x={170} y={1700} s={1.15} ngoi e="neutral" mieng="neutral" mat="nham" nhin={6} dau={g} o={hat ? 0.5 + Math.sin(f / 5) * 0.4 : 0} t={[150, 1560]} p={[250, 1520]} gt={-1} gp={1} /><DanNguyet x={262} y={1560} s={0.75} r={14} /><Roi who="cv" x={170} y={1700} s={1.15} ngoi chiTay t={[150, 1560]} p={[250, 1520]} gt={-1} gp={1} />
    <PhachTrong x={120} y={1850} s={0.7} />
    {hau && <g><Roi who="hau1" x={380} y={1840} s={1.2} quy e="neutral" mieng="neutral" mat="xuong" nhin={6} cui={8} /><Roi who="hau2" x={780} y={1840} s={1.2} quy e="neutral" mieng="neutral" mat="xuong" nhin={-6} cui={8} flip /></g>}
  </g>;
};

const DenBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Den", variant);
  const NHI = 1740;
  return (
    <g>
      {/* 2d · nhìn xa trong cung: Nhi áo trắng dưới khăn kín giữa chiếu, bà Mến đứng sau hai tay đặt lên khăn, cung văn, hầu dâng; không máy quay */}
      {has("xa") && <g><DenMenSan variant="trong" /><Dan hat />
        <Roi who="men" x={560} y={1560} s={1.25} e="neutral" mieng="neutral" mat="xuong" nhin={0} cui={6} dau={4} t={[480, 1380]} p={[640, 1380]} />
        <Roi who="nhiTrang" x={560} y={NHI} s={1.35} ngoi e="neutral" mieng="neutral" mat="nham" t={[470, 1690]} p={[650, 1690]} /><KhanKin x={560} y={NHI} s={1.35} ngoi />
        <Roi who="men" x={560} y={1560} s={1.25} chiTay t={[480, 1380]} p={[640, 1380]} />
        <Oi k={0.5} /></g>}
      {/* 22b · sân đền chiều: Nhi 20 tóc đen bước lên bậc thềm ôm bọc vải đỏ, Khương đi sau tay thọc túi */}
      {has("bac") && <g><DenMenSan variant="chieu" />
        <Roi who="khuongLen" x={900} y={1620} s={1.45} e="neutral" mieng="neutral" mat="mo" nhin={-8} dau={-4} flip t={[850, 1420]} p={[950, 1420]} gt={1} gp={-1} />
        <Roi who="nhi20" x={540} y={1480} s={1.5} e="neutral" mieng="neutral" mat="mo" nhin={-8} dau={-6} cui={4} flip t={[470, 1260]} p={[600, 1250]} gt={-1} gp={1} /><g transform="translate(535 1250)"><path d="M-80 -30 Q0 -60 80 -30 L90 50 Q0 80 -90 50Z" fill="#C8241E" stroke={L} strokeWidth={4} /><path d="M-60 0 Q0 -20 60 0" stroke="#8A1612" strokeWidth={3} fill="none" /><path d="M-20 -46 Q0 -70 20 -46" stroke="#E8C24A" strokeWidth={5} fill="none" /></g><Roi who="nhi20" x={540} y={1480} s={1.5} chiTay flip t={[470, 1260]} p={[600, 1250]} gt={-1} gp={1} />
        <Oi k={0.35} /></g>}
      {/* 23 · trong cung, đàn lễ: cung văn gảy đàn, Nhi áo trắng ngồi giữa chiếu tay trên gối chưa khăn, bà Mến đứng sau hai tay cầm khăn mở */}
      {has("cung") && <g><DenMenSan variant="trong" /><Dan hat />
        <Roi who="men" x={560} y={1560} s={1.25} e="neutral" mieng="neutral" mat="xuong" nhin={0} cui={4} t={[440, 1300]} p={[680, 1300]} /><KhanMo x={560} y={1290} s={0.62} r={0} lay /><Roi who="men" x={560} y={1560} s={1.25} chiTay t={[440, 1300]} p={[680, 1300]} />
        <Roi who="nhiTrang" x={560} y={NHI} s={1.35} ngoi e="neutral" mieng="neutral" mat="nham" nhin={0} dau={0} t={[470, 1690]} p={[650, 1690]} />
        <Oi k={0.5} /></g>}
      {/* 23b · cận: bà Mến hạ khăn phủ kín đầu Nhi (từ trên xuống), mặt bà nghiêm hiền; khăn kín, không hở mắt */}
      {has("phu") && <g><g transform="translate(-300 -600) scale(1.55)"><DenMenSan variant="trong" /></g>
        <Roi who="men" x={340} y={2250} s={2.6} e="neutral" mieng="neutral" mat="xuong" nhin={10} cui={8} dau={10} t={[520, 1700]} p={[880, 1660]} gp={1} />
        <Roi who="nhiTrang" x={700} y={2500} s={2.8} ngoi e="neutral" mieng="neutral" mat="nham" t={[520, 2440]} p={[880, 2440]} /><KhanKin x={700} y={2500} s={2.8} ngoi />
        <Roi who="men" x={340} y={2250} s={2.6} chiTay t={[520, 1700]} p={[880, 1660]} gp={1} />
        <Oi k={0.5} /></g>}
      {/* 24c · cận bà Mến đứng bên, nghe cháu nói dưới khăn, gật nhẹ: mặt hiền nghiêm, ánh nến */}
      {has("gat") && <g><g transform="translate(-200 -900) scale(1.8)"><DenMenSan variant="trong" /></g>
        <Roi who="men" x={520} y={2450} s={3.2} e="neutral" mieng="neutral" mat="mo" nhin={-4} cui={4} dau={4 + Math.sin(f / 10) * 3} t={[320, 2200]} p={[700, 2180]} />
        <Nen1 x={940} y={1700} s={1.4} /><Oi k={0.5} /></g>}
      {/* 25 · khăn tung ra: Nhi ngẩng mặt, nước mắt, mắt sáng; bà Mến lùi lại một bước; cung văn đổi khổ văn */}
      {has("tung") && (() => { const t = Math.min(1, f / 20); return <g><DenMenSan variant="trong" /><Dan hat />
        <Roi who="men" x={300} y={1620} s={1.2} e="neutral" mieng="neutral" mat="mo" nhin={8} t={[260, 1440]} p={[360, 1450]} />
        <Roi who="nhiTrang" x={560} y={NHI} s={1.35} ngoi e="happy" mieng="neutral" mat="mo" nhin={0} dau={-6} t={[420, 1600]} p={[700, 1600]} nuocMat />
        {t < 1 && <KhanKin x={560} y={NHI} s={1.35} ngoi tung={t} />}
        <g transform={`translate(${560 + t * 240} ${1520 + t * 200}) rotate(${t * 60})`} opacity={t}><KhanMo x={0} y={0} s={0.7} r={20} /></g>
        <Oi k={0.45} /></g>; })()}
      {/* 25b · Nhi ngồi hết canh: áo trắng, khăn đỏ bây giờ vắt vai, hai tay chưa quen nhịp; hầu dâng hai bên, cung văn hát; xa, ấm */}
      {has("ngoi") && <g><DenMenSan variant="trong" /><Dan hat />
        <Roi who="nhiTrang" x={560} y={NHI} s={1.35} ngoi e="neutral" mieng="neutral" mat="xuong" nhin={0} dau={Math.sin(f / 14) * 3} t={[450 + Math.sin(f / 12) * 20, 1540]} p={[670 - Math.sin(f / 12) * 20, 1540]} gt={-1} gp={1} />
        <path d={`M500 1440 Q520 1560 480 1660 L440 1660 Q470 1560 460 1440Z`} fill="#C8241E" stroke={L} strokeWidth={4} /><path d="M470 1480 Q490 1560 470 1640" stroke="#8A1612" strokeWidth={3} fill="none" />
        <Oi k={0.45} /></g>}
      {/* 26 · sân đền tối: Khương đứng ở cửa đền cầm điện thoại màn tắt, Nhi bước ra khoác áo ôm khăn gấp tư */}
      {(has("sanToi") || has("vang")) && !has("sanToiNhi") && <g><DenMenSan variant="dem" />
        {!has("vang") && <g>
          <Roi who="khuongLen" x={300} y={1400} s={1.2} e="neutral" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={8} t={[330, 1200]} p={[380, 1220]} gt={-1} gp={1} /><DienThoai x={360} y={1210} s={0.32} r={-70} man="toi" /><Roi who="khuongLen" x={300} y={1400} s={1.2} chiTay t={[330, 1200]} p={[380, 1220]} gt={-1} gp={1} />
          <Roi who="nhi20" x={620} y={1560} s={1.4} e="neutral" mieng="neutral" mat="mo" nhin={-8} flip t={[560, 1360]} p={[680, 1360]} gt={-1} gp={1} them={{ shirt: "#F2EEE4" }} /><KhanGap x={620} y={1380} s={0.6} /><Roi who="nhi20" x={620} y={1560} s={1.4} chiTay flip t={[560, 1360]} p={[680, 1360]} gt={-1} gp={1} them={{ shirt: "#F2EEE4" }} />
        </g>}
        <Oi k={0.5} /></g>}
      {/* 26b · cận Nhi ngoài sân tối, ôm khăn gấp tư, nói "Khỏi. Lần này tao nhớ được rồi.", mặt bình thản, hơi cười */}
      {has("sanToiNhi") && <g><g transform="translate(-300 -900) scale(1.8)"><DenMenSan variant="dem" /></g>
        <Roi who="nhi20" x={560} y={2400} s={3.2} e="happy" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={6} dau={4} t={[380, 1870]} p={[760, 1860]} gt={-1} gp={1} them={{ shirt: "#F2EEE4" }} /><KhanGap x={570} y={1900} s={1.3} /><Roi who="nhi20" x={560} y={2400} s={3.2} chiTay t={[380, 1870]} p={[760, 1860]} gt={-1} gp={1} them={{ shirt: "#F2EEE4" }} />
        <Quang x={-100} y={1400} r={700} k={0.45} c="#FFC070" /><Oi k={0.5} /></g>}
      {/* 28 · gà gáy: sân đền sáng dần (dải tối trên cho chữ CANH BA) */}
      {has("ga") && <g><DenMenSan /><g opacity={Math.max(0, 1 - f / 90)}><DenMenSan variant="dem" /></g>
        <g transform="translate(880 1140)"><path d="M0 0 Q-30 -60 -10 -110 Q20 -130 40 -100 Q70 -120 60 -60 L30 0Z" fill="#B8382A" stroke={L} strokeWidth={4} /><path d="M40 -100 Q60 -140 50 -170 Q30 -150 20 -170 Q10 -140 30 -110" fill="#E8482A" stroke={L} strokeWidth={3} /><path d="M-10 -110 Q-60 -200 -80 -130 Q-100 -60 -40 -40" fill="#2A4A3A" stroke={L} strokeWidth={4} /><path d="M50 -150 l18 -6 l-14 10" fill="#E8C050" stroke={L} strokeWidth={2} /></g>
        <DaiToi y={200} h={900} k={0.6} /><Oi k={0.35} /></g>}
    </g>
  );
};

export const DEN_BG: Record<string, BgTap> = {
  khanPhuDen: {
    label: "Đền bà Mến ven sông Đáy (bọc DenMenSan): gian thờ Cô (Nhi ngồi giữa chiếu y≈1740, bà Mến đứng sau y≈1560, cung văn trái), sân đền chiều/đêm/sáng",
    variants: { xa: "trong cung nhìn xa: Nhi dưới khăn kín, bà Mến tay trên khăn", bac: "Nhi 20 ôm bọc đỏ lên bậc đền chiều, Khương sau", cung: "đàn lễ: cung văn, Nhi áo trắng, bà Mến cầm khăn", phu: "cận bà Mến phủ khăn kín", gat: "cận bà Mến gật", tung: "khăn tung ra, Nhi nước mắt mắt sáng", ngoi: "Nhi ngồi hết canh, khăn vắt vai", sanToi: "sân đền tối: Khương cầm điện thoại tắt, Nhi ôm khăn", sanToiNhi: "cận Nhi ngoài sân tối", vang: "sân đền đêm vắng", ga: "gà gáy, sân đền sáng dần", noi: "người chính mở miệng theo giọng" },
    render: (v) => <DenBg variant={v} />,
  },
};
