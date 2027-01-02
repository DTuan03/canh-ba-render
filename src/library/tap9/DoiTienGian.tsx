import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanThoBa, Bao, BuiBay, Chia, Coc, DenPin, Hom, KhanTay, MamBuon, Nen, Oi, Quang, r01, Tay, ThapTien, Thuyen, To, useHas } from "./DoiTienChung";
import { DA_BA, DA_ON, KH, L, len, Roi, useMocCuoi, useNoi, vach } from "./DoiTienNguoi";

/* GIAN THỜ BÀ CHÚA KHO trong đền làng (thờ vọng, dựng): khám son thếp vàng buông màn đỏ (Bà không hiện), hoành phi hoa văn, cột gỗ son, vách gỗ nâu;
 * hòm công đức gỗ sơn then đỏ khóa đồng đặt bên phải ban; nền gạch Bát Tràng; khói hương dày.
 * Bảng màu: đỏ son, vàng đồng, khói xám ấm; đêm ba giờ chỉ có đèn pin trắng lạnh và đèn dầu đỏ trên ban. */

/** gian thờ nhìn thẳng vào ban: gio "ngay" | "dem". hom: vẽ hòm bên phải. sang: độ sáng đèn ban */
const Gian0: React.FC<{ dem?: boolean; hom?: boolean; homMo?: number; thap?: boolean; thuyen?: boolean }> = ({ dem, hom = true, homMo = 0, thap, thuyen }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={dem ? ["#0A0606", "#140C0A", "#1E1210"] : ["#3A1A12", "#5A2A1A", "#6A3420"]} y={1300} />
      {/* vách gỗ ván dọc, cửa võng chạm */}{vach(24).map((_, i) => <path key={i} d={`M${-300 + i * 70} -300 V1300`} stroke={dem ? "#0E0806" : "#4A2214"} strokeWidth={4} />)}
      <path d="M-300 300 Q540 160 1380 300 V360 Q540 220 -300 360Z" fill={dem ? "#2A1A0E" : "#8A5A1E"} stroke={L} strokeWidth={6} />{vach(12).map((_, i) => <circle key={i} cx={-200 + i * 120} cy={300 - Math.sin((i / 11) * Math.PI) * 120} r={18} fill="none" stroke={dem ? "#4A3418" : "#D8A436"} strokeWidth={4} />)}
      {[-40, 1120].map((c) => <g key={c}><rect x={c - 50} y={-300} width={100} height={1620} fill={dem ? "#2A0C08" : "#8A2218"} stroke={L} strokeWidth={7} /><rect x={c - 30} y={-300} width={20} height={1620} fill="#FFF" opacity={dem ? 0.03 : 0.12} /></g>)}
      <BanThoBa x={540} y={1150} s={0.92} sang={dem ? 0.25 : 0.7} khongMam={thap} />
      {thap && <ThapTien x={300} y={1150} s={0.52} tang={6} thuyen={thuyen} />}
      {hom && <Hom x={900} y={1330} s={0.72} mo={homMo} />}
      {/* nền gạch đỏ */}<path d="M-300 1320 H1380 V2300 H-300Z" fill={dem ? "#1E1210" : "#8A3E2A"} />{vach(9).map((_, i) => <path key={i} d={`M-300 ${1340 + i * i * 12} H1380`} stroke={dem ? "#140C0A" : "#6A2E1E"} strokeWidth={3} />)}{vach(14).map((_, i) => <path key={`d${i}`} d={`M${540 + (i - 7) * 80} 1320 L${540 + (i - 7) * 300} 2300`} stroke={dem ? "#140C0A" : "#6A2E1E"} strokeWidth={3} />)}
      {!dem && vach(5).map((_, i) => { const t = ((f * 0.5 + i * 60) % 300) / 300; return <ellipse key={i} cx={540 + Math.sin(i * 3 + f / 40) * 260} cy={900 - t * 700} rx={180 + t * 120} ry={60 + t * 30} fill="#E8DCCC" opacity={0.1 * Math.sin(t * Math.PI)} />; })}
    </g>
  );
};
/** đám người dự lễ đứng kín gian (lớp gần, thấp đầu) */
const DongGian: React.FC<{ y: number; s?: number; n?: number; seed?: number; quy?: boolean; lung?: boolean; nhin?: number; e?: "neutral" | "sad" | "surprised" | "angry" }> = ({ y, s = 1.5, n = 6, seed = 0, quy, lung, nhin, e = "neutral" }) => (
  <g>{vach(n).map((_, i) => <Roi key={i} who={KH[(i + seed) % 8]} x={60 + i * (960 / (n - 1))} y={y + (i % 2) * 24} s={s * (0.95 + (i % 3) * 0.04)} quy={quy} lung={lung} e={e} mieng="neutral" nhin={nhin ?? (i < n / 2 ? 5 : -5)} them={{ shirt: ["#5A6A8A", "#8A4A3A", "#3E6A5A", "#7A6A4A", "#5A4A6A", "#A8743A"][(i + seed) % 6] }} />)}</g>
);

const Gian: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Gian", variant), run = Math.sin(f * 1.4) * 4;
  const moc = useMocCuoi("Gian", variant, 60);
  return (
    <g>
      {/* BÌA (khung 0): đỉnh tháp tiền lẻ trên ban, con thuyền tờ hai nghìn cháy sém góc nằm trên cùng; bà Thìa (khăn len) nhìn sững, tay đưa tới (chưa chạm) */}
      {has("bia") && <g><g transform="translate(-540 -760) scale(2)"><Gian0 hom={false} /></g><ThapTien x={420} y={1240} s={1.5} tang={6} thuyen /><Quang x={420} y={760} r={260} k={0.5} c="#FFD27A" />
        <Roi who="ba" x={820} y={1960} s={3.2} flip e="surprised" mat="to" mieng="sad" nhin={-6} ng={4} p={[560, 820]} t={[900, 1500]} gp={1} /><Oi k={0.5} /></g>}
      {/* 1 · bà Thìa run run nhặt con thuyền trên đỉnh tháp xuống, nói như hỏi chính mình */}
      {has("thap1") && (() => { const nhac = len(f, moc, moc + 30, 0, 1); return <g><g transform="translate(-540 -760) scale(2)"><Gian0 hom={false} /></g><ThapTien x={400} y={1420} s={1.5} tang={6} />
        <Thuyen x={400 + nhac * 140} y={1420 - 288 * 1.5 - 26 * 1.5 - 10 - nhac * 80} s={0.63} chay r={run * nhac} />
        <Roi who="ba" x={790} y={2150} s={3.4} flip e="sad" mieng="sad" o={noi} nhin={-6} ng={4} p={[440 + nhac * 140 + run, 930 - nhac * 80]} t={[900, 1650]} gp={1} /><Oi k={0.5} /></g>; })()}
      {/* 5b · ban ngày mùa lễ: người buôn bán bê mâm lễ vào, quỳ khấn trước ban Bà (vay đầu năm, trả cuối năm) */}
      {has("vay") && <g><Gian0 /><DongGian y={1560} s={1.25} n={5} seed={1} quy lung nhin={0} />{[180, 520, 860].map((x, i) => <MamBuon key={i} x={x} y={1400} s={0.7} />)}
        <Roi who="k7" x={300} y={1900} s={2.0} lung t={[230, 1280]} p={[370, 1280]} /><MamBuon x={300} y={1280} s={0.75} /><Roi who="k1" x={820} y={1920} s={2.0} lung p={[900, 1600]} /><Oi k={0.35} /></g>}
      {/* 5c · cận hòm công đức gỗ đỏ khóa đồng; chú Ổn (áo da) cầm chùm chìa cười, ông Chiên lom khom quét sau */}
      {has("hom") && <g><g transform="translate(-700 -900) scale(1.8)"><Gian0 hom={false} /></g><Hom x={700} y={1720} s={1.4} />
        <Roi who="chien" x={1010} y={1500} s={1.5} e="neutral" mat="xuong" mieng="neutral" ng={-10} cui={8} flip t={[960, 1380]} p={[900, 1420]} />
        <Roi who="on" x={300} y={2060} s={3.1} e="happy" mieng="happy" mat="cuoi" nhin={5} t={[200, 1600]} p={[470, 1350]} gp={1} /><Chia x={480} y={1330} s={1.4} r={10} /><Roi who="on" x={300} y={2060} s={3.1} chiTay t={[200, 1600]} p={[470, 1350]} gp={1} /><Oi k={0.4} /></g>}
      {/* 7c · bà Mến (trái) vào đền, thả một tờ chẵn vào khe hòm rồi đi */}
      {has("men") && <g><g transform="translate(-300 -500) scale(1.45)"><Gian0 /></g><DongGian y={1560} s={1.3} n={4} seed={4} quy lung nhin={0} />
        <Roi who="baMen" x={430} y={1900} s={2.6} e="neutral" mieng="neutral" nhin={6} t={[360, 1500]} p={[760, 1210]} gp={1} /><To x={790} y={1200} m="500" s={0.45} r={-70} /><Oi k={0.35} /></g>}
      {/* 9 · bà Thìa (trái) cúng một nửa: đặt xấp tiền vào hòm; Lanh đứng sau ôm khăn tay nửa kia */}
      {has("cung") && <g><g transform="translate(-300 -500) scale(1.45)"><Gian0 /></g><Roi who="lanh" x={180} y={1820} s={2.3} e="sad" mieng="neutral" nhin={6} t={[150, 1450]} p={[240, 1440]} /><KhanTay x={200} y={1440} s={0.45} />
        <Roi who="ba" x={460} y={1950} s={2.7} e="neutral" mat="xuong" mieng="neutral" nhin={6} ng={-8} cui={8} t={[700, 1250]} p={[760, 1240]} gp={1} /><Coc x={740} y={1230} m="2" s={0.5} r={-60} chun={false} /><Oi k={0.35} /></g>}
      {/* 9d · cận khe hòm: bàn tay già thả con thuyền mũi có nếp mui vào khe */}
      {has("tha") && <g><g transform="translate(-1300 -1700) scale(3.2)"><Gian0 hom={false} /></g><g transform="translate(540 2150) scale(3.4)"><Hom x={0} y={0} /></g>
        <Thuyen x={540} y={len(f, 20, 70, 1040, 1180)} s={0.75} r={len(f, 20, 70, -6, -70)} o={len(f, 66, 76, 1, 0)} />
        <Tay x={len(f, 0, 50, 700, 640)} y={len(f, 0, 50, 760, 860)} s={1.6} r={-160} da={DA_BA} ao="#6E3E4E" gia /><Oi k={0.45} /></g>}
      {/* 16 · ba giờ sáng, gian tối: chú Ổn ngậm đèn pin mở hòm, vơ tiền lẻ vào bao; tờ chẵn để lại */}
      {has("dem") && <g><g transform="translate(-200 -360) scale(1.3)"><Gian0 dem hom={false} /></g><Hom x={600} y={1720} s={1.3} mo={1} />
        <Roi who="onDem" x={330} y={1900} s={2.7} e="neutral" mat="xuong" mieng="neutral" nhin={5} cui={6} t={[480 + Math.sin(f / 5) * 20, 1440]} p={[560, 1430]} gp={1} /><DenPin x={352} y={1172} r={52} dai={560} k={0.5} />
        <Bao x={140} y={1780} s={0.8} mo /><Quang x={560} y={1400} r={260} k={0.35} c="#F2F6FF" /><Oi k={0.6} /></g>}
      {/* 16b · cận: tay buộc chun từng cọc ngay trên nắp hòm, vệt đèn pin */}
      {has("chun") && <g><g transform="translate(-700 -900) scale(1.8)"><Gian0 dem hom={false} /></g><g transform="translate(540 2050) scale(2.6)"><Hom x={0} y={0} /></g>
        {[[330, 1310, "2"], [520, 1290, "5"], [740, 1320, "1"]].map(([x, y, m], i) => <Coc key={i} x={x as number} y={y as number} m={m as "2"} s={0.9} r={-6 + i * 6} chun={i < 2 || f > 50} nhau />)}
        <Tay x={660} y={1640} s={1.3} r={-30} da={DA_ON} ao="#2A1E1A" /><Tay x={860} y={1640} s={1.3} r={30} da={DA_ON} ao="#2A1E1A" flip /><Quang x={600} y={1290} r={380} k={0.4} c="#F2F6FF" /><Oi k={0.6} /></g>}
      {/* 19b · sáng lễ trả lộc, gian kín người: chú Ổn bê lên ban mâm tháp tiền lẻ cao nhất đền; bà Thìa đứng cạnh ôm cọc tiền */}
      {has("le") && <g><Gian0 hom /><DongGian y={1620} s={1.45} n={6} seed={2} />
        <Roi who="on" x={len(f, 0, 90, 760, 700)} y={1780} s={2.3} flip e="happy" mat="cuoi" mieng="happy" nhin={-4} t={[len(f, 0, 90, 880, 820), 1590]} p={[len(f, 0, 90, 620, 560), 1590]} /><ThapTien x={len(f, 0, 90, 750, 690)} y={1600} s={0.85} tang={7} /><Roi who="on" x={len(f, 0, 90, 760, 700)} y={1780} s={2.3} flip chiTay t={[len(f, 0, 90, 880, 820), 1590]} p={[len(f, 0, 90, 620, 560), 1590]} />
        <Roi who="ba" x={250} y={1800} s={2.1} e="happy" mat="cuoi" mieng="happy" nhin={6} ng={-6} cui={6} t={[220, 1450]} p={[300, 1450]} /><KhanTay x={260} y={1450} s={0.4} /><Oi k={0.35} /></g>}
      {/* 19c · cận bà Thìa mặt sáng lên vì con, tay ôm cọc tiền của mình */}
      {has("ba") && <g><g transform="translate(-500 -800) scale(1.9)"><Gian0 thap /></g><Roi who="ba" x={520} y={2200} s={3.7} e="happy" mat="cuoi" mieng="happy" nhin={7} ng={-3} cui={6} t={[420, 1640]} p={[640, 1640]} /><KhanTay x={530} y={1640} s={0.8} /><Roi who="ba" x={520} y={2200} s={3.7} chiTay t={[420, 1640]} p={[640, 1640]} /><Oi k={0.35} /></g>}
      {/* 20 · gian đông: trên đỉnh tháp, con thuyền cháy sém góc; bà Thìa với tay nhặt xuống, chú Ổn đứng sững sau */}
      {has("thap") && (() => { const nhac = len(f, 20, 50, 0, 1); return <g><g transform="translate(-300 -500) scale(1.45)"><Gian0 hom={false} /></g><DongGian y={1500} s={1.3} n={5} seed={5} e="surprised" />
        <ThapTien x={560} y={1500} s={1.05} tang={7} /><Thuyen x={560 + nhac * 120} y={1500 - 328 * 1.05 - 30 - nhac * 60} s={0.45} chay r={run * nhac} />
        <Roi who="on" x={880} y={1880} s={2.4} flip e="surprised" mat="to" mieng="neutral" nhin={-6} tham /><Roi who="ba" x={250} y={2000} s={2.9} e="sad" mieng="sad" o={noi} nhin={6} ng={-3} t={[200, 1600]} p={[580 + nhac * 120 + run, 1100 - nhac * 60]} gp={1} /><Oi k={0.45} /></g>; })()}
      {/* 21 · Lanh (trái) rút một tờ năm nghìn ở thân tháp, giơ góc có chấm đỏ; chú Ổn tái mặt giơ tay định giật */}
      {has("cham") && <g><g transform="translate(-500 -800) scale(1.9)"><Gian0 hom={false} /></g><ThapTien x={900} y={1900} s={1.5} tang={7} cham />
        <Roi who="on" x={940} y={1980} s={2.4} flip e="surprised" mat="to" mieng="neutral" nhin={-6} tham p={[790, 1120]} gp={-1} />
        <Roi who="lanh" x={380} y={2260} s={4.0} e="determined" mieng="neutral" o={noi} nhin={6} t={[260, 1760]} p={[640, 1000]} gp={1} /><To x={660} y={970} m="5" s={1.0} r={-10} cham /><Quang x={740} y={942} r={70} k={0.5} c="#FF6A6A" /><Roi who="lanh" x={380} y={2260} s={4.0} chiTay t={[260, 1760]} p={[640, 1000]} gp={1} /><Oi k={0.4} /></g>}
      {/* 23 · cận chú Ổn cười gượng rồi gắt, tay vung về phía mâm */}
      {has("on") && <g><g transform="translate(-500 -800) scale(1.9)"><Gian0 thap hom={false} /></g><Roi who="on" x={560} y={2260} s={4.2} e={f > moc ? "angry" : "neutral"} mieng="neutral" o={noi} nhin={-3} t={[220, 1450]} p={[820, 1700]} gp={1} tham /><Oi k={0.4} /></g>}
      {/* 23b · người dự lễ đứng nhìn mâm tháp tiền lẻ, mặt sượng; bà Thìa đứng giữa, nhìn con */}
      {has("nhin") && <g><g transform="translate(-200 -360) scale(1.3)"><Gian0 thap hom={false} /></g><DongGian y={1700} s={1.7} n={5} seed={3} e="sad" nhin={0} /><Roi who="ba" x={560} y={2060} s={2.8} lung ng={-4} /><Oi k={0.4} /></g>}
      {/* 24 · bà Thìa đặt con thuyền vào lòng bàn tay chú Ổn, gập tay chú lại, hỏi (bà trái, chú phải) */}
      {has("tra") && <g><g transform="translate(-300 -500) scale(1.45)"><Gian0 thap hom={false} /></g>
        <Roi who="on" x={830} y={2020} s={3.1} flip e="sad" mat="xuong" mieng="sad" nhin={-4} cui={6} p={[560, 1480]} t={[930, 1640]} gp={1} tham />
        <Roi who="ba" x={280} y={2060} s={3.1} e="sad" mieng="sad" o={noi} nhin={6} ng={-4} cui={4} t={[540, 1450]} p={[580, 1500]} gp={1} /><Thuyen x={560} y={1470} s={0.32} chay /><Roi who="ba" x={280} y={2060} s={3.1} chiTay t={[540, 1450]} p={[580, 1500]} gp={1} /><Oi k={0.4} /></g>}
      <BuiBay n={14} c={has("dem") || has("chun") ? "#DDE6F4" : "#FFE0A0"} />
    </g>
  );
};

export const GIAN_BG: Record<string, BgTap> = {
  doiTienGian: {
    label: "Gian thờ Bà Chúa Kho ở đền làng (khám son buông màn đỏ, hoành phi hoa văn, cột son, hòm công đức gỗ đỏ khóa đồng, khói hương); mâm tháp tiền lẻ, con thuyền giấy tiền; người vẽ sẵn",
    variants: { bia: "bìa: đỉnh tháp tiền có thuyền cháy góc, bà cụ khăn len nhìn sững", thap1: "bà cụ run run nhặt con thuyền trên đỉnh tháp", vay: "người buôn bán bê mâm, quỳ khấn", hom: "cận hòm công đức, người áo da cầm chùm chìa, ông cụ quét", men: "bà cụ áo nâu thả tờ tiền chẵn vào hòm",
      cung: "bà cụ khăn len đặt tiền vào hòm, cô gái đứng sau", tha: "cận khe hòm, bàn tay già thả con thuyền", dem: "ba giờ sáng, người áo da ngậm đèn pin mở hòm vơ tiền", chun: "cận tay buộc chun cọc tiền trên nắp hòm, đèn pin", le: "lễ trả lộc, người áo da bê mâm tháp tiền lên ban",
      ba: "cận bà cụ cười, ôm cọc tiền", thap: "gian đông, bà cụ nhặt con thuyền trên đỉnh tháp, người áo da sững", cham: "cô gái giơ tờ tiền có chấm đỏ, người áo da tái mặt", on: "cận người áo da cười gượng rồi gắt", nhin: "người dự lễ nhìn mâm tháp, bà cụ quay lưng", tra: "bà cụ đặt con thuyền vào tay người áo da",
      noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Gian variant={v} />,
  },
};
