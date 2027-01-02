import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BoXa, ChongBang, Chu, CocDo, DaiToi, DoGo, HopBang, LoaThung, MatSong, MayQuay, Nen, Oi, PhongBat, Quang, r01, TamBang, ThuyenCat, Troi, useHas, XeBanTai } from "./BangNgheChung";
import { DO, KH, L, len, NHU, Roi, useNoi, vach } from "./BangNgheNguoi";

/* NGOÀI TRỜI tập "Bằng nghệ nhân": bến sông Ninh Cơ (bờ đất, bậc đá, bụi tre, cây bàng), điện Bến Ngang nhìn từ ngoài (nhà ngói ba gian nhỏ, tường vôi trắng,
 * cửa gỗ, hiên gạch), con đê và đường đất ra bến, sân điện ngày lễ (xe bán tải của hội), điện bên kia sông và điện thứ nhất (đỏ vàng chóe), sân nhà ông Đắc. */
type Gio = "chieu" | "toi" | "dem" | "som" | "ngay";
/** điện Bến Ngang nhìn từ ngoài: gốc = giữa chân thềm, rộng ~700·s; den: trong điện có đèn */
export const DienNgoai: React.FC<{ x: number; y: number; s?: number; den?: boolean; toi?: boolean; bat?: boolean }> = ({ x, y, s = 1, den, toi, bat }) => {
  const f = useCurrentFrame(), T = toi ? 0.45 : 1;
  const c = (a: string, b: string) => (toi ? b : a);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {/* mái ngói đỏ sẫm, đầu đao cong nhẹ */}<path d="M-400 -420 Q-200 -520 0 -540 Q200 -520 400 -420 L440 -440 Q420 -400 380 -390 H-380 Q-420 -400 -440 -440Z" fill={c("#8A3A28", "#3A1E18")} stroke={L} strokeWidth={8} />
      {vach(14).map((_, i) => <path key={i} d={`M${-370 + i * 56} -400 L${-330 + i * 50} -505`} stroke={c("#6A2A1C", "#2A1410")} strokeWidth={5} />)}
      <path d="M-30 -540 L0 -580 L30 -540" fill={c("#8A3A28", "#3A1E18")} stroke={L} strokeWidth={5} />
      {/* tường vôi trắng, hai cột, cửa giữa */}<rect x={-340} y={-390} width={680} height={340} fill={c("#ECEAE2", "#4A4E58")} stroke={L} strokeWidth={7} />
      {[-300, 300].map((k) => <rect key={k} x={k - 22} y={-390} width={44} height={340} fill={c("#D8D4C8", "#3A3E48")} stroke={L} strokeWidth={5} />)}
      <rect x={-110} y={-330} width={220} height={280} fill={den ? "#FFD890" : c("#3A2A20", "#14101A")} stroke={L} strokeWidth={6} />{den && <Quang x={0} y={-200} r={360} k={0.7 * T + 0.3} c="#FFD890" />}{den && <g opacity={0.7}><rect x={-60} y={-240} width={120} height={90} fill="#F4F2EA" /><circle cx={0} cy={-170} r={10} fill="#FFB050" /></g>}
      {[-220, 220].map((k) => <g key={k}><rect x={k - 50} y={-310} width={100} height={130} fill={c("#5A4030", "#1A1418")} stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <path key={i} d={`M${k - 36 + i * 24} -306 V-184`} stroke={c("#8A6A4A", "#2A2228")} strokeWidth={5} />)}</g>)}
      {/* hiên gạch, ba bậc */}<path d="M-380 -50 H380 V0 H-380Z" fill={c("#A8584A", "#3A2220")} stroke={L} strokeWidth={6} />{[0, 1].map((i) => <rect key={i} x={-160 - i * 30} y={i * 34} width={320 + i * 60} height={34} fill={c("#9A9488", "#3A3A40")} stroke={L} strokeWidth={5} />)}
      {bat && <g><rect x={-330} y={-370} width={660} height={60} fill={DO} stroke={L} strokeWidth={5} /><Chu x={0} y={-330} s={34} c={NHU} a="middle" b={900} w={600}>LỄ TRAO BẰNG NGHỆ NHÂN</Chu></g>}
      {toi && <rect x={-440} y={-580} width={880} height={650} fill="#0A0A18" opacity={0.15} />}
      {den && <path d={`M0 -560 q${Math.sin(f / 20) * 10} -60 0 -120`} stroke="#C8C8D0" strokeWidth={6} fill="none" opacity={0.15} />}
    </g>
  );
};
/** bụi tre: gốc = chân bụi */
const BuiTre: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}>{vach(9).map((_, i) => { const a = -30 + i * 7.5 + Math.sin(f / 40 + i) * 2; return <g key={i} transform={`rotate(${a})`}><path d="M0 0 Q6 -400 -10 -760" stroke={toi ? "#1E2A22" : "#5A7A3A"} strokeWidth={12} fill="none" />{vach(8).map((__, k) => <path key={k} d={`M${-6 + k * 0} ${-200 - k * 70} q${k % 2 ? 60 : -60} -10 ${k % 2 ? 100 : -100} 20`} stroke={toi ? "#1A2620" : "#6A8A42"} strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>; })}</g>; };
/** bờ sông: bãi đất, bậc đá xuống bến; mặt sông ở y0 */
const Ben: React.FC<{ g: Gio; y0?: number; dien?: boolean; coc?: boolean; denDien?: boolean; do_?: boolean }> = ({ g, y0 = 1000, dien = true, coc = true, denDien, do_ }) => {
  const toi = g === "dem" || g === "toi";
  return (
    <g>
      <Troi g={g === "toi" ? "toi" : g} y={y0} mx={g === "chieu" ? 760 : 820} my={g === "chieu" ? 820 : 260} />
      <BoXa y={y0 - 4} toi={toi} />
      <MatSong y0={y0} g={g} />
      {do_ && <DoGo x={300} y={y0 + 230} s={0.7} />}
      {/* bờ đất bên này, phải */}<path d={`M420 ${y0 + 120} Q700 ${y0 - 40} 1380 ${y0 - 60} V2300 H420Z`} fill={toi ? "#2A2622" : "#8A7458"} />
      <path d={`M420 ${y0 + 120} Q700 ${y0 - 40} 1380 ${y0 - 60}`} stroke={L} strokeWidth={6} fill="none" />
      {dien && <DienNgoai x={860} y={y0 + 10} s={0.62} den={denDien} toi={toi} />}
      <BuiTre x={1060} y={y0 + 40} s={0.9} toi={toi} />
      {vach(5).map((_, i) => <rect key={i} x={480 + i * 40} y={y0 + 150 + i * 30} width={120} height={28} fill={toi ? "#3A3A40" : "#9A948A"} stroke={L} strokeWidth={4} />)}
      {coc && <CocDo x={360} y={y0 + 260} s={0.9} />}
    </g>
  );
};
/** sân điện ngày lễ (nhìn từ cổng vào): điện chính giữa, hiên, xe bán tải đỗ trái; gio ngày */
const San: React.FC<{ xe?: boolean; nguoi?: number; bat?: boolean }> = ({ xe = true, nguoi = 4, bat = true }) => (
  <g>
    <Troi g="ngay" y={900} mx={880} my={200} />
    <BoXa y={880} />
    <BuiTre x={90} y={980} s={0.9} /><BuiTre x={1030} y={980} s={1.0} />
    <DienNgoai x={560} y={1080} s={1.15} den bat={bat} />
    <path d="M-300 1080 H1380 V2300 H-300Z" fill="#B8A88A" />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 180} 2300 L${300 + i * 60} 1080`} stroke="#A8987A" strokeWidth={4} />)}{[1180, 1320, 1500, 1720].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#A8987A" strokeWidth={4} />)}
    {xe && <XeBanTai x={170} y={1300} s={0.62} />}
    {vach(nguoi).map((_, i) => <Roi key={i} who={KH[(i * 3) % 8]} x={760 + i * 80} y={1250 + (i % 2) * 30} s={0.95} e="neutral" mieng="neutral" nhin={-5} />)}
  </g>
);
/** đê và đường đất ra bến nhìn từ cao: gốc toàn khung */
const De: React.FC<{ xe?: number }> = ({ xe = 0 }) => (
  <g>
    <Troi g="ngay" y={700} mx={200} my={240} />
    <BoXa y={690} />
    <path d="M-300 700 H1380 V2300 H-300Z" fill="#7A9A4E" />{vach(14).map((_, i) => <path key={i} d={`M-300 ${760 + i * 100} Q540 ${740 + i * 104} 1380 ${770 + i * 100}`} stroke="#6A8A42" strokeWidth={6} fill="none" />)}
    {/* sông xa */}<path d="M-300 760 Q400 720 1380 790 V850 Q400 790 -300 830Z" fill="#9AB8C8" />
    {/* điện mẹ nhỏ xa bên bến */}<DienNgoai x={880} y={850} s={0.22} />
    {/* thân đê chạy chéo, mặt đê nhựa */}<path d="M-300 1260 L1380 980 V1110 L-300 1440Z" fill="#A89A7A" stroke={L} strokeWidth={6} /><path d="M-300 1300 L1380 1010 V1060 L-300 1360Z" fill="#5A5A5E" /><path d="M-300 1330 L1380 1036" stroke="#E8E2D0" strokeWidth={4} strokeDasharray="30 30" />
    {/* đường đất rẽ xuống, chạy về phía bến */}<path d="M560 1180 Q600 1300 700 1500 Q820 1760 1000 2300 H760 Q620 1800 520 1560 Q460 1400 470 1200Z" fill="#B89A6A" stroke={L} strokeWidth={5} /><path d="M520 1240 Q560 1500 700 1800 Q780 2000 860 2300" stroke="#9A7A4A" strokeWidth={6} fill="none" strokeDasharray="20 24" />
    {vach(8).map((_, i) => <circle key={i} cx={80 + r01(i, 2) * 900} cy={1500 + r01(i, 3) * 700} r={30 + r01(i, 4) * 40} fill="#5A7A3A" />)}
    <g transform={`translate(${len(xe, 0, 1, 380, 640)} ${len(xe, 0, 1, 1230, 1560)}) rotate(${len(xe, 0, 1, -14, 50)})`}><XeBanTai x={0} y={0} s={0.34} chay /></g>
  </g>
);
/** điện khác (bên kia sông, điện thứ nhất): nhiều đỏ, vàng chóe, đèn led; tấm bằng khung kính treo giữa vách */
const DienKhac: React.FC<{ bang?: boolean }> = ({ bang = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={["#2A0E0E", "#4A1A14", "#5A2218"]} y={1200} />
      <path d="M-300 220 H1380 V1200 H-300Z" fill="#8A2A20" stroke={L} strokeWidth={8} />{vach(9).map((_, i) => <path key={i} d={`M${-300 + i * 200} 220 V1200`} stroke="#6A1A14" strokeWidth={30} />)}
      {/* đèn led chạy viền */}{vach(30).map((_, i) => <circle key={i} cx={-20 + i * 38} cy={250} r={7} fill={["#FF3A3A", "#3AFF8A", "#3A8AFF", "#FFE03A"][(i + Math.floor(f / 6)) % 4]} />)}
      {/* ban thờ đỏ vàng, khám đỏ */}<rect x={200} y={600} width={680} height={460} fill="#B8241E" stroke={L} strokeWidth={8} /><rect x={240} y={640} width={600} height={380} fill="#5A0E0A" /><path d="M200 600 Q540 520 880 600" stroke={NHU} strokeWidth={14} fill="none" />{vach(5).map((_, i) => <circle key={i} cx={320 + i * 110} cy={860} r={40} fill={NHU} opacity={0.5} />)}
      <rect x={120} y={1060} width={840} height={70} fill="#D8A436" stroke={L} strokeWidth={7} />
      {bang && <g><TamBang x={540} y={420} s={0.5} khung ten="Trần Thị Hảo" so="041" /><Quang x={540} y={420} r={340} k={0.4} c="#FFE8A0" /></g>}
      <path d="M-300 1200 H1380 V2300 H-300Z" fill="#7A3A2A" />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 180} 2300 L${300 + i * 60} 1200`} stroke="#6A2A1E" strokeWidth={4} />)}
    </g>
  );
};
/** nhà ông Đắc: biệt thự hai tầng sơn vàng kem, cổng sắt, sân lát gạch, ô tô đen đỗ */
const NhaDac: React.FC<{ toi?: boolean }> = ({ toi }) => (
  <g>
    <Troi g={toi ? "toi" : "som"} y={1000} />
    <rect x={100} y={260} width={880} height={820} fill={toi ? "#6A5A48" : "#E8D8A8"} stroke={L} strokeWidth={8} /><path d="M60 270 L540 120 L1020 270Z" fill={toi ? "#4A2A24" : "#A84A3A"} stroke={L} strokeWidth={8} />
    {[[200, 360], [460, 360], [720, 360], [200, 680], [720, 680]].map(([a, b], i) => <g key={i}><rect x={a} y={b} width={160} height={200} fill={toi ? "#FFE0A0" : "#6A8AA4"} stroke={L} strokeWidth={6} /><path d={`M${a + 80} ${b} V${b + 200} M${a} ${b + 100} H${a + 160}`} stroke={L} strokeWidth={4} /></g>)}
    <rect x={440} y={640} width={200} height={440} fill="#5A3A22" stroke={L} strokeWidth={6} />
    <rect x={80} y={600} width={920} height={30} fill="#C8C2B0" stroke={L} strokeWidth={5} />{vach(16).map((_, i) => <path key={i} d={`M${100 + i * 56} 630 V700`} stroke="#C8C2B0" strokeWidth={8} />)}
    <path d="M-300 1080 H1380 V2300 H-300Z" fill={toi ? "#5A524A" : "#C8B8A0"} />{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 160} 1080 V2300`} stroke={toi ? "#4A423A" : "#B8A890"} strokeWidth={4} />)}{[1200, 1360, 1560, 1800].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#4A423A" : "#B8A890"} strokeWidth={4} />)}
  </g>
);
/** ô tô con đen nhìn nghiêng, có tấm bìa "BÁN XE": gốc = giữa đáy */
const OTo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={6} rx={420} ry={22} fill="#000" opacity={0.3} /><path d="M-400 -60 V-170 Q-380 -200 -260 -210 L-160 -310 H160 L260 -210 Q390 -200 400 -150 V-60Z" fill="#1E2028" stroke={L} strokeWidth={8} /><path d="M-140 -290 H140 L220 -214 H-220Z" fill="#4A6A84" stroke={L} strokeWidth={5} /><path d="M0 -290 V-214" stroke={L} strokeWidth={6} />{[-250, 250].map((c) => <g key={c}><circle cx={c} cy={-60} r={62} fill="#141418" stroke={L} strokeWidth={6} /><circle cx={c} cy={-60} r={30} fill="#8A8E96" /></g>)}
    <rect x={-120} y={-270} width={200} height={70} fill="#F6F2E4" stroke={L} strokeWidth={4} /><Chu x={-20} y={-224} s={34} c={DO} a="middle" b={900}>BÁN XE</Chu></g>
);

const NgoaiCanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Ngoai", variant);
  return (
    <g>
      {/* 2c · hoàng hôn: một người đàn ông (Huấn, quay lưng) ôm hộp đi trên con đường đất ra cái điện ven sông */}
      {has("trao") && <g><Ben g="toi" y0={980} denDien coc={false} /><g transform="translate(420 1330)"><HopBang x={0} y={0} s={0.42} /></g><Roi who="huanAo" x={420} y={1720} s={2.2} lung /><Oi k={0.5} /></g>}
      {/* 7 · bến sông Ninh Cơ chiều: điện nhỏ mái ngói sát bến, bậc đá, bụi tre */}
      {has("ngoai") && <g><g transform="translate(-300 -200) scale(1.25)"><Ben g="ngay" y0={1000} denDien coc={false} /></g><Oi k={0.35} /></g>}
      {/* 9 · hoàng hôn: cái cọc tre buộc đò trơ trọi, đầu dây thừng bị cắt cụt (cận) */}
      {has("coc") && <g><Troi g="toi" y={900} mx={300} my={760} /><BoXa y={896} /><MatSong y0={900} g="toi" /><CocDo x={560} y={1640} s={2.4} /><path d="M-300 1700 Q540 1620 1380 1720 V2300 H-300Z" fill="#4A3A30" /><path d="M-300 1700 Q540 1620 1380 1720" stroke={L} strokeWidth={6} fill="none" /><Oi k={0.45} /></g>}
      {/* 9b · Huấn đứng cạnh cọc nhìn ra sông trống (quay lưng) */}
      {has("dung") && <g><Ben g="toi" y0={1000} dien={false} /><Roi who="huan" x={620} y={1640} s={2.0} lung them={{ tap: undefined }} /><Oi k={0.45} /></g>}
      {/* lời mời theo dõi · bến đêm vắng, trăng, điện le lói đèn */}
      {has("moi") && <g><Ben g="dem" y0={1000} denDien /><Oi k={0.5} /></g>}
      {/* 8c · Huấn ngồi bậc cửa điện, nhìn xuống, trong điện có ánh đèn (nhìn từ sân) */}
      {has("bac") && <g><g transform="translate(-720 -1180) scale(2.3)"><Ben g="toi" y0={1000} denDien coc={false} /></g><Roi who="huan" x={560} y={1800} s={2.6} ngoi e="sad" mieng="sad" mat="xuong" nhin={-3} t={[480, 1580]} p={[640, 1580]} them={{ tap: undefined }} /><Oi k={0.5} /></g>}
      {/* 19 · sau điện, cạnh cái cọc đò: Huấn kéo mẹ (áo dài trắng) ra; mẹ quay mặt ra sông */}
      {has("sau") && <g><Ben g="ngay" y0={1040} dien={false} /><Roi who="meAoDai" x={420} y={1600} s={1.9} lung /><Roi who="huanAo" x={760} y={1640} s={2.0} flip e="sad" mieng="sad" nhin={-6} p={[510, 1220]} gp={1} /><Oi k={0.35} /></g>}
      {/* 19b · mẹ đứng quay lưng nhìn ra sông, nói chuyện con đò (cái cọc bên cạnh) */}
      {has("song") && <g><Ben g="ngay" y0={980} dien={false} coc={false} /><CocDo x={210} y={1760} s={2.0} /><Roi who="meAoDai" x={600} y={2060} s={3.4} lung dau={-3} /><Oi k={0.4} /></g>}
      {/* 19c · mẹ nghiêng mặt, không nhìn con, mắt ra sông: "Mẹ sợ mẹ chết, ban Chầu không còn ai thắp hương." */}
      {has("me") && <g><Ben g="ngay" y0={900} dien={false} coc={false} /><Roi who="meAoDai" x={470} y={2140} s={4.2} e="sad" mieng="sad" o={noi} nhin={-8} mat="khoc" /><Oi k={0.4} /></g>}
      {/* 19d · Huấn cận mặt, tái, nhìn xuống, tay ôm hộp bằng rỗng */}
      {has("huan") && <g><Ben g="ngay" y0={900} dien={false} coc={false} /><Roi who="huanAo" x={540} y={2160} s={4.2} e="sad" mieng="sad" mat="xuong" tham t={[420, 1780]} p={[660, 1780]} /><Oi k={0.45} /></g>}
      {/* 29 · rằm tháng Giêng: con đò gỗ cũ bị kéo theo sau thuyền chở cát, đi xuống xuôi; bà Ngoạn đứng bên cọc tre */}
      {has("keo") && (() => { const dx = len(f, 0, 400, 0, -360); return <g><Troi g="som" y={980} /><BoXa y={976} /><MatSong y0={980} g="som" /><ThuyenCat x={700 + dx} y={1180} s={0.55} flip /><path d={`M${950 + dx} 1150 L${1180 + dx} 1170`} stroke="#4A3A2A" strokeWidth={5} /><DoGo x={1300 + dx} y={1200} s={0.5} flip /><path d="M-300 1500 Q540 1440 1380 1520 V2300 H-300Z" fill="#7A6A52" /><CocDo x={300} y={1640} s={1.5} day={false} /><Roi who="me" x={500} y={1700} s={1.6} lung /><Oi k={0.35} /></g>; })()}
      {/* 29b · mẹ đứng cạnh cái cọc nhìn con đò bị kéo đi, không khóc; Huấn đứng sau (cận hơn, góc khác) */}
      {has("nhin") && <g><Troi g="som" y={1000} /><BoXa y={996} /><MatSong y0={1000} g="som" /><ThuyenCat x={260} y={1140} s={0.3} flip /><DoGo x={400} y={1150} s={0.26} flip /><CocDo x={780} y={1900} s={2.6} day={false} /><Roi who="me" x={480} y={2120} s={3.6} e="sad" mieng="sad" nhin={-7} /><Roi who="huanAo" x={980} y={2000} s={2.6} lung /><Oi k={0.4} /></g>}
      {/* 30c · gà gáy: bình minh trên bến, mái điện, cọc tre trống; dải tối sau chữ */}
      {has("ga") && <g><Ben g="som" y0={1060} dien coc /><DaiToi y={180} h={900} k={0.75} /></g>}
      {/* 17 · sân điện ngày lễ: bà Ngoạn áo dài trắng đứng ở bậc; bà Mến ngồi hiên; vài nhà con nhang; xe bán tải của hội */}
      {has("san") && <g><San nguoi={0} /><Roi who="meAoDai" x={560} y={1150} s={1.05} e="neutral" mieng="neutral" /><Roi who="baMen" x={860} y={1110} s={0.95} quy flip e="neutral" mieng="neutral" nhin={-4} />{[[300, 1500, 1.5], [460, 1560, 1.6], [780, 1520, 1.55], [960, 1580, 1.6]].map(([x, y, s], i) => <Roi key={i} who={KH[(i * 3 + 1) % 8]} x={x} y={y} s={s} lung />)}<Oi k={0.35} /></g>}
      {/* 17b · bà Mến ngồi ở hiên, quạt nan trên gối (cận) */}
      {has("hien") && <g><g transform="translate(-1100 -1200) scale(2.4)"><San xe={false} nguoi={0} /></g><Roi who="baMen" x={580} y={1960} s={3.4} quy e="neutral" mieng="neutral" nhin={-5} /><Oi k={0.4} /></g>}
      {/* 18 · bà Ngoạn nhìn thấy Huấn bước xuống thùng xe, tay ôm hộp: mặt sững (cận), Huấn xa sau lưng */}
      {has("thay") && <g><San nguoi={0} xe={false} /><XeBanTai x={850} y={1500} s={0.75} flip /><Roi who="huanAo" x={700} y={1540} s={1.45} e="sad" mieng="sad" nhin={-6} t={[650, 1310]} p={[760, 1310]} /><g transform="translate(705 1360)"><HopBang x={0} y={0} s={0.34} /></g><Roi who="meAoDai" x={300} y={2240} s={4.4} e="sad" mieng="sad" o={noi} nhin={6} mat="to" /><Oi k={0.4} /></g>}
      {/* 22b · ở hiên, bà Mến nhổm dậy, chắp tay nhìn vào điện */}
      {has("men") && (() => { const day = len(f, 10, 50, 0, 1); return <g><g transform="translate(-860 -1080) scale(2.1)"><San xe={false} nguoi={0} /></g><Roi who="baMen" x={560} y={2040 - day * 60} s={3.3} quy={day < 0.5} e="determined" mieng="neutral" nhin={6} t={[500, 1380 - day * 60]} p={[560, 1380 - day * 60]} /><Oi k={0.45} /></g>; })()}
      {/* 16 · xe bán tải rẽ khỏi đê, xuống con đường đất chạy ra bến sông */}
      {has("de") && <g><De xe={len(f, 0, 240, 0, 1)} /><Oi k={0.3} /></g>}
      {/* 16b · Huấn ngồi thùng xe ôm hộp bằng, mặt tái dần, nhìn qua thành thùng; hàng tre chạy lùi */}
      {has("thung") && (() => { const d = (f * 9) % 400; return <g><Troi g="ngay" y={1000} /><g>{vach(6).map((_, i) => <g key={i} transform={`translate(${((i * 400 - d) % 2000) - 300} 0)`}><BuiTre x={0} y={1060} s={0.9} /></g>)}</g><path d="M-300 1060 H1380 V2300 H-300Z" fill="#7A9A4E" /><path d="M-300 1200 H1380 V1300 H-300Z" fill="#B89A6A" />
        <path d="M-300 1380 H1380 V2300 H-300Z" fill="#C8CCD0" /><path d="M-300 1380 H1380" stroke={L} strokeWidth={10} /><rect x={-300} y={1380} width={1680} height={50} fill="#E8EAEC" stroke={L} strokeWidth={6} />
        <Roi who="huanAo" x={560} y={2080} s={3.8} ngoi e="sad" mieng="sad" nhin={5} tham ng={Math.sin(f / 3) * 0.8} t={[430, 1660]} p={[700, 1660]} /><HopBang x={560} y={1810} s={0.85} /><g transform="translate(-60 1520)"><rect x={0} y={0} width={240} height={110} rx={54} fill={DO} stroke={L} strokeWidth={6} /></g><Oi k={0.4} /></g>; })()}
      {/* 2b · điện bên kia sông: tấm bằng khung kính treo giữa vách, khách đông giơ điện thoại chụp */}
      {has("treo") && <g><DienKhac /><Roi who="chuDien" x={540} y={1500} s={1.7} e="happy" mieng="happy" nhin={0} />{[[150, 1700, 2.0], [370, 1760, 2.1], [700, 1760, 2.1], [930, 1700, 2.0]].map(([x, y, s], i) => <g key={i}><Roi who={KH[(i * 2 + 1) % 8]} x={x} y={y} s={s} lung p={[x + 40, y - 420 * s / 2]} /><rect x={x + 22} y={y - 420 * s / 2 - 46} width={40} height={70} rx={6} fill="#16181E" stroke="#E8F2FA" strokeWidth={4} /></g>)}<Oi k={0.4} /></g>}
      {/* 15 · điện thứ nhất: loa phát bản văn thu sẵn, chủ điện áo đỏ cầm bằng cười trước máy quay; Huấn ôm hộp đứng góc */}
      {has("dau") && <g><DienKhac bang={false} /><PhongBat x={160} y={240} w={760} h={330} /><LoaThung x={140} y={1420} s={0.9} keu /><Roi who="chuDien" x={520} y={1420} s={1.6} e="happy" mieng="happy" mat="cuoi" nhin={4} t={[450, 1120]} p={[600, 1120]} /><TamBang x={525} y={1100} s={0.36} khung ten="Đỗ Thị Hằng" /><MayQuay x={880} y={1680} s={0.9} lat /><Roi who="quay" x={980} y={1740} s={1.75} lung /><Roi who="huanAo" x={180} y={1800} s={1.8} e="neutral" mieng="neutral" nhin={4} t={[130, 1400]} p={[240, 1400]} /><g transform="translate(185 1450)"><HopBang x={0} y={0} s={0.38} /></g><Oi k={0.35} /></g>}
      {/* 28 · sân nhà ông Đắc: người đứng kín, tay cầm bằng khung kính, đòi tiền */}
      {has("doi") && <g><NhaDac /><Roi who="dac" x={540} y={1180} s={1.1} e="sad" mieng="sad" mat="xuong" />{[[120, 1560, 1.7], [320, 1640, 1.8], [540, 1700, 1.85], [760, 1640, 1.8], [960, 1560, 1.7], [220, 1880, 2.3], [640, 1940, 2.4], [960, 1900, 2.3]].map(([x, y, s], i) => <g key={i}><Roi who={KH[i % 8]} x={x} y={y} s={s} lung p={[x + 50, y - 420 * s]} /><TamBang x={x + 50} y={y - 420 * s - 30} s={0.1 * s} khung /></g>)}<Oi k={0.35} /></g>}
      {/* 28b · ông Đắc ngồi bậc thềm cúi đầu đếm tiền, ô tô dán chữ BÁN XE */}
      {has("dem") && <g><NhaDac toi /><OTo x={760} y={1500} s={0.7} /><Roi who="dac" x={360} y={1720} s={2.4} ngoi e="sad" mieng="sad" mat="xuong" t={[290, 1460]} p={[440, 1460]} /><g transform="translate(365 1470)">{vach(5).map((_, i) => <rect key={i} x={-80 + i * 3} y={-30 - i * 6} width={160} height={70} rx={6} fill={i % 2 ? "#3E9AB0" : "#4AA8BE"} stroke={L} strokeWidth={4} />)}</g><Oi k={0.45} /></g>}
    </g>
  );
};
export const NGOAI_BG: Record<string, BgTap> = {
  bangNgheNgoai: {
    label: "Ngoài trời tập Bằng nghệ nhân: bến sông Ninh Cơ, cọc buộc đò, điện mái ngói nhỏ sát bến, sân điện ngày lễ, đê và đường đất, điện khác đỏ vàng, nhà ông Đắc; người vẽ sẵn",
    variants: { noi: "người chính mở miệng theo giọng cảnh", trao: "hoàng hôn ôm hộp ra điện", ngoai: "bến chiều, điện sát bến", coc: "cọc tre trống, dây cắt cụt", dung: "Huấn đứng cạnh cọc", moi: "bến đêm (lời mời)", bac: "Huấn ngồi bậc cửa", sau: "sau điện, kéo mẹ ra", song: "mẹ quay lưng nhìn sông", "me": "mẹ nghiêng mặt nói", huan: "Huấn cận mặt tái", keo: "đò bị kéo theo thuyền cát", nhin: "mẹ đứng cạnh cọc nhìn", ga: "gà gáy, bình minh trên bến", san: "sân điện ngày lễ", hien: "bà Mến ngồi hiên", "thay": "mẹ sững thấy Huấn", men: "bà Mến nhổm dậy chắp tay", de: "xe rẽ khỏi đê", thung: "Huấn ngồi thùng xe", treo: "điện có bằng, khách chụp", dau: "điện thứ nhất trao bằng", doi: "người đòi tiền ở sân ông Đắc", dem: "ông Đắc đếm tiền, bán xe" },
    render: (v) => <NgoaiCanh variant={v} />,
  },
};
