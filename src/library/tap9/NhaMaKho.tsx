import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { DenPin, KetTien, LaSo, NhaMa, NuiDa, Oi, OTo, Quang, r01, Troi, useHas, VachSo, XeBaGac } from "./NhaMaChung";
import { KH, L, len, Roi, useNoi, vach } from "./NhaMaNguoi";

/* KHO MÃ CỦA THẦY NGHIÊM ở bãi đất chân núi đá (dựng): kho mái tôn, cửa cuốn khóa; trong kho đèn tuýp chập chờn xanh lạnh, nhà lầu, ô tô, két giấy
 * xếp chồng tới mái (có cái ám khói); vách sau ghim 31 lá sớ thành hàng, góc lá nào cũng có số điện thoại bút đỏ. Bảng màu: xanh lạnh đèn tuýp, đêm đen núi đá. */
/** đèn tuýp chập chờn: trả về độ sáng 0..1 theo khung */
const chap = (f: number) => (f % 47 < 3 || f % 113 < 2 ? 0.25 : 0.9 + Math.sin(f / 2) * 0.05);
/** chồng đồ mã (nhà, ô tô, két) xếp tới mái: gốc = đáy chồng */
const Chong: React.FC<{ x: number; y: number; s?: number; k?: number; flip?: boolean }> = ({ x, y, s = 1, k = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-290, 240].map((c) => <rect key={c} x={c} y={-940} width={16} height={960} fill="#5A6268" stroke={L} strokeWidth={3} />)}{[0, -170, -560].map((h) => <rect key={h} x={-300} y={h} width={560} height={20} fill="#5A6268" stroke={L} strokeWidth={4} />)}
    <KetTien x={-140} y={0} s={0.6} khoi={k % 2 === 0} /><OTo x={110} y={0} s={0.55} khoi={k % 3 === 0} />
    <NhaMa x={-40} y={-170} s={0.5} khoi={k % 2 === 1} may={false} /><KetTien x={190} y={-170} s={0.5} />
    <OTo x={0} y={-560} s={0.5} khoi /><NhaMa x={150} y={-560} s={0.36} may={false} khoi={k % 3 === 1} />
  </g>
);
/** TRONG KHO nhìn vào vách sau: sang = độ sáng đèn tuýp, so: hiện vách sớ, goTat: phần lá đã bị gỡ */
const Trong: React.FC<{ sang: number; so?: boolean; goTat?: number; pha?: number; sangCuoi?: number }> = ({ sang, so = true, goTat = 0, pha = 0, sangCuoi = 0 }) => (
  <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={1600} fill="#3A4448" />
    {/* mái tôn, kèo sắt */}<path d="M-300 -300 H1380 V200 H-300Z" fill="#4A5258" />{vach(30).map((_, i) => <path key={i} d={`M${-300 + i * 60} -300 V200`} stroke="#3A4248" strokeWidth={14} />)}{[0, 1].map((i) => <path key={i} d={`M-300 ${160 + i * 40} H1380`} stroke="#2A2E32" strokeWidth={14} />)}
    {/* vách tôn sau */}{vach(24).map((_, i) => <path key={i} d={`M${-300 + i * 70} 200 V1300`} stroke="#2E363A" strokeWidth={8} />)}
    {so && <VachSo x={105} y={330} s={0.8} goTat={goTat} sang={sangCuoi} />}
    <path d="M-300 1260 H1380 V2300 H-300Z" fill="#2A2C2E" />{vach(8).map((_, i) => <path key={i} d={`M${-300 + i * 220} 1260 L${-900 + i * 400} 2300`} stroke="#1E2022" strokeWidth={4} />)}
    {/* đèn tuýp */}<rect x={380} y={110} width={320} height={26} rx={13} fill={sang > 0.5 ? "#F2F8FF" : "#8A9096"} stroke={L} strokeWidth={4} />
    <Quang x={540} y={500} r={1000} k={0.55 * sang} c="#D8ECFF" />
    {pha > 0 && <path d="M1380 1500 L200 700 L200 1600 L1380 2100Z" fill="#FFF6C8" opacity={0.25 * pha} />}
    <rect x={-300} y={-300} width={1680} height={2600} fill="#0A1018" opacity={0.55 - 0.35 * sang} />
  </g>
);
/** NGOÀI KHO đêm: núi đá đen, kho mái tôn, cửa cuốn (mo 0..1 kéo lên), ổ khóa */
const Ngoai: React.FC<{ mo?: number; sangTrong?: number; xe?: boolean }> = ({ mo = 0, sangTrong = 0, xe = true }) => (
  <g strokeLinejoin="round">
    <Troi g="dem" y={1300} mx={200} my={260} />
    <NuiDa y={1200} toi x={-60} s={1.05} />
    {/* kho */}<path d="M100 560 L540 420 L980 560 V1260 H100Z" fill="#4A5258" stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M${120 + i * 62} ${560 - Math.min(i, 7) * 20 + Math.max(0, i - 7) * 20} V1260`} stroke="#3A4248" strokeWidth={6} />)}
    <path d="M70 580 L540 400 L1010 580" stroke="#2A3036" strokeWidth={20} fill="none" />
    <rect x={280} y={760} width={520} height={500} fill="#1A1E22" stroke={L} strokeWidth={6} />
    {sangTrong > 0 && <g><rect x={286} y={766} width={508} height={494} fill="#9AB4C8" opacity={0.5 * sangTrong} /><Quang x={540} y={1100} r={600} k={0.5 * sangTrong} c="#C8E0F0" /></g>}
    <g>{vach(Math.round(16 * (1 - mo))).map((_, i) => <path key={i} d={`M286 ${772 + i * 31} H794`} stroke="#6A7278" strokeWidth={24} />)}{vach(Math.round(16 * (1 - mo))).map((_, i) => <path key={`b${i}`} d={`M286 ${786 + i * 31} H794`} stroke="#4A5258" strokeWidth={4} />)}</g>
    {mo < 0.2 && <g transform="translate(540 1230)"><path d="M-20 -30 Q-20 -60 0 -60 Q20 -60 20 -30" stroke="#9AA0A6" strokeWidth={8} fill="none" /><rect x={-28} y={-34} width={56} height={46} rx={6} fill="#C8962E" stroke={L} strokeWidth={4} /></g>}
    <path d="M-300 1260 H1380 V2300 H-300Z" fill="#2A2622" />{vach(14).map((_, i) => <ellipse key={i} cx={-200 + r01(i, 2) * 1400} cy={1320 + r01(i, 3) * 800} rx={30 + r01(i, 4) * 40} ry={8} fill="#1A1816" />)}
    {xe && <XeBaGac x={1000} y={1460} s={0.75} flip />}
    <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0818" opacity={0.25} />
  </g>
);

const KhoBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Kho", variant), s = chap(f);
  return (
    <g>
      {/* 16 · đêm, chân núi đá: Lượm cúi mở ổ khóa cửa cuốn bằng chìa của mình */}
      {has("ngoai") && <g><Ngoai /><Roi who="luom" x={520} y={1560} s={1.9} lung cui={8} /><Quang x={540} y={1230} r={160} k={0.35} c="#FFF0C0" /><Oi k={0.5} /></g>}
      {/* 16c · trong kho: nhà lầu, ô tô, két xếp chồng tới mái, có cái ám khói; đèn tuýp chập chờn */}
      {has("trong") && <g><Trong sang={s} so={false} /><Chong x={180} y={1500} s={1.1} k={0} /><Chong x={880} y={1520} s={1.1} k={1} flip /><Chong x={520} y={1320} s={0.8} k={2} /><Oi k={0.55} /></g>}
      {/* 17 · vách sau ghim 31 lá sớ thành hàng; Lượm nhỏ đứng trước (quay lưng) */}
      {has("vach") && <g><Trong sang={s} /><Chong x={-120} y={1600} s={0.9} k={1} /><Chong x={1200} y={1600} s={0.9} k={2} flip />
        <Roi who="luom" x={540} y={1760} s={1.6} lung t={[470, 1400]} /><DenPin x={470} y={1400} r={-80} dai={500} k={0.25} /><Oi k={0.5} /></g>}
      {/* 18 · sát sau lưng Lượm đứng trước vách sớ (lá cuối sáng nhẹ) */}
      {has("lung") && <g><g transform="translate(-200 -200) scale(1.35)"><Trong sang={s} sangCuoi={0.4} /></g>
        <Roi who="luom" x={420} y={2500} s={4.2} lung t={[300, 1900]} /><Oi k={0.6} /></g>}
      {/* 18b · Lượm quay phắt lại, mặt tái; sau lưng (phía ống kính) là dãy nhà giấy tối */}
      {has("quay") && <g><Trong sang={s * 0.7} so={false} /><Chong x={250} y={1500} s={1.15} k={0} /><Chong x={830} y={1500} s={1.15} k={1} flip /><Chong x={540} y={1100} s={0.6} k={2} />
        <rect x={-300} y={-300} width={1680} height={2600} fill="#06080E" opacity={0.35} />
        <Roi who="luom" x={540} y={2440} s={4.4} e="surprised" mat="to" mieng="neutral" nhin={-5} tham dau={-4} /><Oi k={0.65} /></g>}
      {/* 19 · đèn pha ba gác rọi vào kho; Tòng ôm két giấy đi vào, cười khẩy; Lượm đứng trước vách */}
      {has("tong") && <g><Trong sang={s * 0.6} pha={1} /><Chong x={-160} y={1640} s={0.9} k={2} />
        <Roi who="luom" x={230} y={1780} s={1.9} e="surprised" mieng="neutral" nhin={6} />
        <Roi who="tong" x={720} y={1940} s={2.8} e="neutral" mat="cuoi" mieng="happy" o={noi} nhin={-6} t={[610, 1420]} p={[850, 1420]} />
        <KetTien x={730} y={1530} s={0.7} />
        <Roi who="tong" x={720} y={1940} s={2.8} chiTay t={[610, 1420]} p={[850, 1420]} />
        <Quang x={1100} y={1400} r={600} k={0.3} c="#FFF6C8" /><Oi k={0.5} /></g>}
      {/* 27 · đêm, cửa cuốn kéo lên; người áo tang soi đèn pin lên vách, gỡ sớ nhà mình; một bà cụ ôm lá sớ áp ngực */}
      {has("soi") && <g><Trong sang={0.55} goTat={Math.min(0.95, 0.2 + f / 160)} />
        {vach(5).map((_, i) => { const x = 40 + i * 250; return <g key={i}><Roi who={KH[(i + 1) % 8]} x={x} y={1800 + (i % 2) * 30} s={1.7} lung t={[x - 20, 1250]} /><DenPin x={x - 20} y={1250} r={-70 - i * 4} dai={500} k={0.2} /></g>; })}
        <Roi who="cuBa" x={560} y={2380} s={3.2} e="cry" mat="khoc" mieng="sad" nhin={0} t={[500, 1640]} p={[620, 1640]} />
        <LaSo x={560} y={1640} s={1.2} r={-6} />
        <Roi who="cuBa" x={560} y={2380} s={3.2} chiTay t={[500, 1640]} p={[620, 1640]} />
        <Oi k={0.5} /></g>}
      {/* 27b · ngoài bãi: thầy Nghiêm ngồi bệt trên đất, người qua lại cầm sớ không ai đỡ */}
      {has("bet") && <g><g transform="translate(-160 -240) scale(1.25)"><Ngoai mo={1} sangTrong={0.8} xe={false} /></g>
        {vach(3).map((_, i) => <Roi key={i} who={KH[(i + 3) % 8]} x={150 + i * 330 + len(f, 0, 200, 0, 40)} y={1500 + (i % 2) * 30} s={1.4} e="sad" mieng="neutral" nhin={i === 0 ? 5 : -5} />)}
        <Roi who="nghiem" x={540} y={2020} s={2.7} ngoi e="sad" mat="xuong" mieng="sad" cui={8} t={[400, 1800]} p={[680, 1800]} />
        <Oi k={0.55} /></g>}
    </g>
  );
};

export const KHO_BG: Record<string, BgTap> = {
  nhaMaKho: {
    label: "Kho hàng mã mái tôn ở bãi đất chân núi đá (dựng): ngoài cửa cuốn khóa đêm, ba gác; trong đèn tuýp chập chờn, nhà lầu, ô tô, két giấy xếp chồng tới mái, có cái ám khói; vách sau ghim 31 lá sớ có số điện thoại bút đỏ; người vẽ sẵn",
    variants: { ngoai: "đêm, mở khóa cửa cuốn", trong: "trong kho, đồ mã xếp chồng", vach: "vách 31 lá sớ, người đứng trước", lung: "sát sau lưng trước vách sớ", quay: "người quay phắt lại, dãy nhà giấy tối",
      tong: "đèn pha rọi vào, người chở cùng ôm két giấy cười khẩy", soi: "người áo tang soi đèn pin gỡ sớ, bà cụ ôm lá sớ", bet: "thầy ngồi bệt ngoài bãi", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <KhoBg variant={v} />,
  },
};
