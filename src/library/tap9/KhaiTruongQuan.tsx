import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanChau, BanInox, BatPho, Chu, CuaCuon, DienThoai, Dua, GheNhua, LichTo, NoiNhom, Oi, Phieu, Quang, r01, useHas } from "./KhaiTruongChung";
import { CNH, L, len, Roi, useNoi, vach } from "./KhaiTruongNguoi";

/* TRONG QUÁN BÀ SẮN (gian nhà ống thuê, dựng): tường dưới ốp gạch men trắng, trên sơn vàng kem, GÁC LỬNG gỗ lan can sắt ở trên (Gừng ngủ trông quán),
 * QUẦY gỗ bên trái (tờ phiếu thầy ký dán ở mặt quầy, tủ kính bánh phở, máy tính), BẾP GA với NỒI NHÔM to, BAN CHẦU nhỏ trên vách phải (đèn thờ đỏ),
 * bàn inox, ghế nhựa đỏ, bảng giá, quạt treo tường, đèn tuýp. Nhìn ra trước: CỬA CUỐN (kín / hé khe / mở ra đường).
 * Sáng mở cửa vàng ấm; đóng cửa ban ngày xám mờ, vệt sáng ở khe; đêm chỉ còn đèn thờ đỏ. */
type Gio = "sang" | "dong" | "dem" | "toi";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** GIAN QUÁN nhìn vào vách trong: gio, banDua hướng đũa, ghe: ghế úp trên bàn (đóng cửa), noi: nồi trên bếp có hơi */
const LICH: Record<Gio, [string, string]> = { sang: ["2", "THÁNG BẢY"], dong: ["28", "THÁNG TÁM"], dem: ["28", "THÁNG TÁM"], toi: ["5", "THÁNG MƯỜI"] };
const Gian: React.FC<{ gio: Gio; dua?: "trong" | "ra" | "none"; ghe?: boolean; noi?: number; phieu?: boolean; noiNho?: boolean; lich?: [string, string] }> = ({ gio, dua = "trong", ghe = gio !== "sang", noi = 1, phieu = true, noiNho, lich = LICH[gio] }) => {
  const f = useCurrentFrame(), dem = gio === "dem", toi = gio === "toi", dong = gio === "dong";
  const tuong = dem ? "#2A1C1C" : toi ? "#B8A274" : dong ? "#C8BC98" : "#F4E2AC", gach = dem ? "#3A3032" : toi ? "#C8C4BA" : dong ? "#C8C8C0" : "#F2F2EE";
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={1600} fill={tuong} />
    {/* gác lửng: sàn gỗ, lan can sắt, đệm, quạt; cầu thang sắt bên trái */}
    <rect x={-300} y={-300} width={1680} height={520} fill={dem ? "#1A1012" : "#8A6A4A"} /><rect x={-300} y={180} width={1680} height={60} fill={dem ? "#2A1A14" : "#6A4A2E"} stroke={L} strokeWidth={6} />
    {vach(30).map((_, i) => <path key={i} d={`M${-300 + i * 60} 120 V180`} stroke={dem ? "#2A2A30" : "#3A3A40"} strokeWidth={6} />)}<path d="M-300 120 H1380" stroke={dem ? "#2A2A30" : "#3A3A40"} strokeWidth={8} />
    {!dem && <g><rect x={560} y={40} width={300} height={80} rx={14} fill="#E8A0B0" stroke={L} strokeWidth={4} /><rect x={150} y={20} width={160} height={100} fill="#4A6A8A" stroke={L} strokeWidth={3} /></g>}
    <g>{vach(7).map((_, i) => <path key={i} d={`M${-40 + i * 34} ${240 + i * 100} h120`} stroke={dem ? "#2A2A30" : "#4A4A52"} strokeWidth={10} />)}<path d="M-60 240 L180 960 M60 240 L300 960" stroke={dem ? "#2A2A30" : "#4A4A52"} strokeWidth={10} /></g>
    {/* gạch men tường dưới */}
    <rect x={-300} y={760} width={1680} height={560} fill={gach} />{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 120} 760 V1320`} stroke="#000" strokeOpacity={0.08} strokeWidth={3} />)}{vach(5).map((_, i) => <path key={i} d={`M-300 ${760 + i * 120} H1380`} stroke="#000" strokeOpacity={0.08} strokeWidth={3} />)}
    {/* bảng giá, lịch, quạt treo tường */}
    <g transform="translate(470 330)"><rect x={-150} y={0} width={300} height={260} fill={dem ? "#2A1414" : "#C8241E"} stroke={L} strokeWidth={5} />{["PHỞ BÒ TÁI   35K", "PHỞ BÒ CHÍN  35K", "PHỞ GÀ       30K", "TRỨNG CHẦN    5K", "TRÀ ĐÁ       3K"].map((t, i) => <Chu key={i} x={-130} y={52 + i * 46} s={28} c={dem ? "#5A3A20" : "#F8E0A0"} b={800} w={260}>{t}</Chu>)}</g>
    <LichTo x={760} y={300} s={0.7} so={lich[0]} am={lich[1]} />
    <g transform="translate(980 330)"><circle r={70} fill={dem ? "#2A2A30" : "#E8ECF0"} stroke={L} strokeWidth={4} />{vach(3).map((_, i) => <ellipse key={i} rx={60} ry={14} fill={dem ? "#3A3A40" : "#9AC0E0"} transform={`rotate(${i * 120 + (gio === "sang" ? f * 12 : 0)})`} />)}<circle r={14} fill="#5A5A60" /></g>
    {/* đèn tuýp */}
    <rect x={300} y={260} width={340} height={22} rx={10} fill={dem ? "#3A3A40" : "#F6FAFF"} stroke={L} strokeWidth={3} />{(gio === "sang" || toi) && <Quang x={470} y={300} r={700} k={0.35} c="#F4FAFF" />}
    {/* ban Chầu trên vách phải */}
    <BanChau x={930} y={860} s={0.95} dua={dua} den={dem ? 1 : 0.6} khoi={gio === "sang" ? 0.6 : 0} />
    {/* nền gạch hoa */}
    <path d="M-300 1300 H1380 V2300 H-300Z" fill={dem ? "#2A2224" : "#D8CCB8"} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1330 + i * i * 10} H1380`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 150} 1300 L${-1100 + i * 300} 2300`} stroke="#000" strokeOpacity={0.07} strokeWidth={4} />)}
    {/* quầy trái: tủ kính bánh phở, mặt quầy gỗ, tờ phiếu dán */}
    <g><rect x={-300} y={1000} width={560} height={420} fill={dem ? "#2A1A12" : "#8A5A34"} stroke={L} strokeWidth={6} /><rect x={-300} y={980} width={580} height={30} fill={dem ? "#3A2418" : "#B8824A"} stroke={L} strokeWidth={5} /><rect x={-260} y={860} width={300} height={120} fill={dem ? "#1E2228" : "#D8ECF0"} stroke={L} strokeWidth={4} opacity={0.9} />{!dem && vach(6).map((_, i) => <path key={i} d={`M${-240 + i * 46} 940 q20 -30 40 0`} stroke="#F8F4E8" strokeWidth={10} fill="none" />)}
      {phieu && <Phieu x={150} y={1150} s={0.32} r={-3} />}<rect x={-120} y={1060} width={150} height={20} fill="#000" opacity={0.15} /></g>
    {/* bếp ga, nồi nhôm */}
    <g><rect x={300} y={1180} width={300} height={130} fill={dem ? "#2A2A2E" : "#8A9096"} stroke={L} strokeWidth={5} /><NoiNhom x={450} y={1190} s={noiNho ? 0.5 : 0.78} khoi={noi} nap={noi === 0} />{noi > 0 && <path d="M400 1190 q50 -20 100 0" stroke="#4A8AFF" strokeWidth={8} fill="none" opacity={0.6 + 0.3 * Math.sin(f / 3)} />}</g>
    {/* bàn inox, ghế nhựa; đóng cửa thì ghế úp trên bàn */}
    {[[160, 1600, 300], [760, 1560, 280], [520, 1840, 340]].map(([x, y, w], i) => <g key={i}><BanInox x={x} y={y} w={w} lo={!ghe} />{ghe ? <g>{[-60, 60].map((d) => <g key={d} transform={`translate(${x + d} ${y - 50}) scale(1 -1)`}><GheNhua x={0} y={0} s={0.9} /></g>)}</g> : <g>{[-1, 1].map((k) => <GheNhua key={k} x={x + k * (w / 2 + 30)} y={y + 140} s={0.9} />)}</g>}</g>)}
    {dong && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#1A1E2A" opacity={0.25} /><Quang x={540} y={2200} r={900} k={0.4} c="#E8F0FF" /></g>}
    {dem && <g><Quang x={930} y={700} r={900} k={0.55} c="#FF2A1A" /><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0414" opacity={0.42} /></g>}
    {toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#1A1008" opacity={0.22} />}
  </g>;
};
/** NHÌN RA CỬA: cửa cuốn kéo ngang khung; mo = phần mở, ngoai = cảnh đường ngoài khe (quán bên kia đông) */
const Cua: React.FC<{ mo: number; gio?: "sang" | "chieu"; dong?: number }> = ({ mo, gio = "sang", dong = 8 }) => {
  const f = useCurrentFrame(), top = 300, h = 1100, hh = h * (1 - mo);
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={2600} fill="#C8BC98" />
    {/* ngoài cửa: đường, quán bên kia nắng, người đông */}
    <g><rect x={20} y={top} width={1040} height={h} fill={gio === "chieu" ? "#F2C890" : "#DCE8F0"} /><rect x={20} y={top + 600} width={1040} height={500} fill="#5E6268" /><rect x={20} y={top + 520} width={1040} height={90} fill="#C8B8A4" />
      <rect x={160} y={top + 120} width={760} height={410} fill="#9ED4C8" stroke={L} strokeWidth={4} /><rect x={230} y={top + 160} width={620} height={90} fill="#1E8A7E" stroke={L} strokeWidth={3} /><Chu x={540} y={top + 222} s={56} c="#FFF" a="middle" b={900} w={560}>PHỞ NAM ĐỊNH</Chu>
      {vach(dong).map((_, i) => <Roi key={i} who={CNH[i % 6]} x={120 + i * 120} y={top + 600 + (i % 2) * 20} s={0.72} quy lung={i % 3 === 0} e="happy" mieng="neutral" nhin={2} />)}
      <Quang x={540} y={top + 300} r={700} k={0.4} c="#FFF6D0" /></g>
    {/* khung cửa, cửa cuốn */}
    <rect x={-300} y={-300} width={320} height={2600} fill="#E8D8A8" stroke={L} strokeWidth={6} /><rect x={1060} y={-300} width={340} height={2600} fill="#E8D8A8" stroke={L} strokeWidth={6} /><rect x={-300} y={-300} width={1680} height={600} fill="#D8C898" stroke={L} strokeWidth={6} />
    <CuaCuon x={20} y={top} w={1040} h={h} mo={mo} trong="transparent" />
    {mo < 0.2 && <path d={`M20 ${top + hh} H1060`} stroke="#FFF6D0" strokeWidth={6} opacity={0.8} />}
    <path d={`M20 ${top + hh} L-300 2300 H1380 L1060 ${top + hh}Z`} fill="#FFF6D0" opacity={mo < 0.3 ? 0.12 : 0.05} />
    <rect x={-300} y={1400} width={1680} height={1000} fill="#B8AC94" /><rect x={-300} y={1400} width={1680} height={12} fill="#8A8070" />
    <rect x={-300} y={-300} width={1680} height={2600} fill="#141A28" opacity={0.18 + 0.02 * Math.sin(f / 40)} />
  </g>;
};
/** GÁC LỬNG ban đêm: đệm, chăn hoa, Gừng nằm nghiêng mở mắt; qua lan can thấy quán tối, quầng đỏ đèn thờ dưới nhà */
const Gac: React.FC = () => {
  const f = useCurrentFrame();
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={2600} fill="#140C12" />
    <Quang x={760} y={1900} r={900} k={0.5 + 0.05 * Math.sin(f / 9)} c="#FF2A1A" />
    {/* trần, mái tôn sát đầu */}
    <path d="M-300 -300 H1380 V260 L-300 420Z" fill="#20181E" />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 180} ${-300} L${-300 + i * 180} ${420 - i * 16}`} stroke="#2E242A" strokeWidth={10} />)}
    {/* sàn gác, đệm, gối, chăn */}
    <path d="M-300 1100 H1380 V1240 H-300Z" fill="#3A2418" stroke={L} strokeWidth={6} />
    <rect x={-200} y={960} width={1180} height={150} rx={20} fill="#5A3A4A" stroke={L} strokeWidth={5} /><rect x={-170} y={900} width={240} height={90} rx={30} fill="#7A5A6A" stroke={L} strokeWidth={4} />
    <rect x={520} y={900} width={260} height={90} rx={30} fill="#7A5A6A" stroke={L} strokeWidth={4} /><Roi who="gung" x={120} y={1010} s={1.55} ng={90} e="sad" mat="to" mieng="neutral" nhin={-4} tham khongP khongT />
    <path d="M-160 1000 Q120 920 420 950 L450 1100 H-160Z" fill="#8A4A5A" stroke={L} strokeWidth={4} />{vach(8).map((_, i) => <circle key={i} cx={-120 + i * 70} cy={1010 + (i % 2) * 30} r={10} fill="#C87A8A" opacity={0.7} />)}
    <g transform="translate(860 860)"><rect x={-40} y={-70} width={80} height={140} rx={12} fill="#16181E" stroke={L} strokeWidth={4} /><rect x={-32} y={-58} width={64} height={110} rx={4} fill="#1E2430" /></g>
    {/* lan can sắt trước, dưới là quán tối đỏ */}
    <path d="M-300 1240 H1380 V2300 H-300Z" fill="#1A0E10" /><Quang x={760} y={1800} r={600} k={0.6} c="#FF3A2A" />
    {vach(6).map((_, i) => <g key={i} transform={`translate(${-100 + i * 260} 1900)`}><path d="M-110 0 L-80 -30 H80 L110 0Z" fill="#3A2A2E" /></g>)}
    <path d="M-300 1260 H1380" stroke="#0E0A0C" strokeWidth={14} />{vach(30).map((_, i) => <path key={i} d={`M${-300 + i * 60} 1260 V1480`} stroke="#0E0A0C" strokeWidth={8} />)}<path d="M-300 1480 H1380" stroke="#0E0A0C" strokeWidth={14} />
  </g>;
};

const QuanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Quan", variant);
  return (
    <g>
      {/* 4b · sáng: bà Sắn buộc tạp dề đứng cạnh nồi nước dùng, Gừng lau bàn */}
      {has("sang") && <g><Gian gio="sang" /><Roi who="san" x={470} y={1420} s={1.6} e="happy" mieng="happy" nhin={-3} t={[380, 1230]} p={[560, 1230]} /><Roi who="gung" x={760} y={1700} s={1.9} flip e="happy" mieng="happy" nhin={-4} p={[700 + Math.sin(f / 6) * 50, 1500]} t={[880, 1480]} /><Oi k={0.25} /></g>}
      {/* 5 · góc quán: bà Sắn với tay đặt bát phở đầu nồi lên ban Chầu */}
      {has("ban") && <g><g transform="translate(-820 -560) scale(1.75)"><Gian gio="sang" dua="none" /></g><Roi who="san" x={560} y={2080} s={2.6} lung t={[440, 1520]} p={[760, 1180]} gp={1} /><BatPho x={760} y={1150} s={0.62} khoi={1} /><Roi who="san" x={560} y={2080} s={2.6} lung chiTay t={[440, 1520]} p={[760, 1180]} gp={1} /><Oi k={0.3} /></g>}
      {/* 5c · bà Sắn đứng trước ban Chầu, chắp tay, quay sang nói với con */}
      {has("me") && <g><g transform="translate(-900 -640) scale(1.85)"><Gian gio="sang" /></g><Roi who="san" x={430} y={2260} s={3.6} e="happy" mieng="neutral" o={noi} nhin={3} t={[480, 1620]} p={[560, 1620]} /><Oi k={0.3} /></g>}
      {/* 9b · nhìn ra cửa: bà Sắn hai tay kéo cửa cuốn xuống */}
      {has("cuon") && (() => { const m = len(f, 10, 110, 0.75, 0.08), y = 300 + 1100 * (1 - m); return <g><Cua mo={m} dong={6} /><Roi who="san" x={560} y={1640} s={2.4} lung t={[470, y]} p={[650, y]} gt={-1} gp={1} /><Oi k={0.3} /></g>; })()}
      {/* 10c · bà Sắn đứng sau khe cửa cuốn, điện thoại áp tai, tay kia cầm muôi; ngoài khe quán bên kia đông */}
      {has("khe") && <g><Cua mo={0.3} dong={10} /><Roi who="san" x={420} y={1700} s={2.5} lung t={[330, 960]} gt={-1} p={[580, 1440]} /><g transform="translate(330 950) rotate(-20)"><rect x={-26} y={-60} width={52} height={110} rx={8} fill="#16181E" stroke={L} strokeWidth={3} /></g><g transform="translate(580 1440) rotate(150)"><path d="M0 0 V-200" stroke="#9AA0A6" strokeWidth={10} /><ellipse cy={-220} rx={34} ry={26} fill="#B8C0C6" stroke={L} strokeWidth={3} /></g><Roi who="san" x={420} y={1700} s={2.5} lung chiTay t={[330, 960]} gt={-1} p={[580, 1440]} /><Oi k={0.3} /></g>}
      {/* 12 · sáng sớm quán đóng: bà Sắn múc bát đầu nồi nhỏ để lên ban */}
      {has("ninh") && <g><Gian gio="dong" noiNho /><Roi who="san" x={560} y={1440} s={1.6} e="neutral" mieng="neutral" nhin={-3} t={[430, 1250]} p={[640, 1200]} /><Oi k={0.35} /></g>}
      {/* 12b · đêm, gác lửng: Gừng nằm mở mắt */}
      {has("gac") && <g><Gac /><Oi k={0.5} /></g>}
      {/* 12c · đêm, quán đóng kín: tối, chỉ đèn thờ đỏ, ghế úp trên bàn, bát phở trên ban */}
      {has("dem") && <g><Gian gio="dem" noi={0} /><Oi k={0.55} /></g>}
      {/* 13b · sáng hôm sau: Gừng đứng trước ban, xoay đôi đũa vào lại */}
      {has("xep") && <g><g transform="translate(-900 -640) scale(1.85)"><Gian gio="dong" dua="none" /></g><Roi who="gung" x={600} y={2200} s={3.0} lung t={[520, 1620]} p={[800, 950]} gp={1} /><Dua x={820} y={935} g={len(f, 20, 60, 172, 352)} dai={240} w={8} /><Roi who="gung" x={600} y={2200} s={3.0} lung chiTay t={[520, 1620]} p={[800, 950]} gp={1} /><Oi k={0.35} /></g>}
      {/* 14 · bà Sắn cầm đôi đũa, mặt tái, thì thào; Gừng sau lưng */}
      {has("cam") && <g><g transform="translate(-700 -500) scale(1.7)"><Gian gio="dong" dua="none" /></g><Roi who="gung" x={820} y={2000} s={2.6} flip e="sad" mieng="neutral" nhin={-4} /><Roi who="san" x={400} y={2240} s={3.4} e="sad" mieng="sad" o={noi * 0.6} nhin={3} tham t={[420, 1560]} p={[520, 1540]} /><Dua x={470} y={1540} g={-70} dai={260} w={8} /><Roi who="san" x={400} y={2240} s={3.4} chiTay t={[420, 1560]} p={[520, 1540]} /><Oi k={0.4} /></g>}
      {/* 15b · tối, bà Sắn ngồi ghế nhựa cạnh bàn inox, sổ chi tiêu, máy tính, mệt */}
      {has("ngoi") && <g><Gian gio="toi" noi={0} /><Roi who="san" x={330} y={1640} s={1.6} quy e="sad" mat="xuong" mieng="sad" t={[380, 1470]} p={[470, 1480]} /><BanInox x={480} y={1600} w={300} lo={false} /><g transform="translate(460 1560) rotate(-6)"><rect x={-90} y={-30} width={180} height={40} fill="#F2EEE2" stroke={L} strokeWidth={3} /></g><Oi k={0.4} /></g>}
      {/* 19 · tối: Gừng đặt điện thoại có ảnh dải băng cạnh tờ phiếu dán ở quầy; bà Sắn ngồi im trên ghế nhựa */}
      {has("toi") && <g><g transform="translate(60 -200) scale(1.15)"><Gian gio="toi" noi={0} /></g><Roi who="san" x={820} y={1720} s={1.7} quy e="sad" mat="xuong" mieng="sad" /><Roi who="gung" x={480} y={1900} s={2.4} lung t={[360, 1300]} p={[560, 1500]} /><DienThoai x={355} y={1120} s={0.42} r={-6} man="anh" /><Roi who="gung" x={480} y={1900} s={2.4} lung chiTay t={[360, 1150]} p={[560, 1500]} /><Oi k={0.4} /></g>}
      {/* 19c · cận bà Sắn ngồi ghế nhựa, giọng khàn, nhìn xuống */}
      {has("khan") && <g><g transform="translate(-300 -300) scale(1.4)"><Gian gio="toi" noi={0} /></g><Roi who="san" x={540} y={2500} s={4.4} quy e="sad" mat="xuong" mieng="sad" o={noi * 0.6} tham /><Oi k={0.45} /></g>}
      {/* 27b · tháng đầu: quán mở, lác đác hai khách, bà Sắn múc phở */}
      {has("vang") && <g><Gian gio="sang" lich={["20", "THÁNG MƯỜI"]} /><Roi who="san" x={470} y={1420} s={1.6} e="neutral" mieng="neutral" nhin={3} t={[400, 1210]} p={[560, 1210]} /><Roi who="cn3" x={200} y={1700} s={1.7} quy lung /><Roi who="cn6" x={900} y={1660} s={1.6} quy e="neutral" mieng="neutral" nhin={-3} /><Oi k={0.25} /></g>}
    </g>
  );
};

export const QUAN_BG: Record<string, BgTap> = {
  khaiTruongQuan: {
    label: "Trong quán phở nhà ống thuê (dựng): gạch men trắng, tường vàng kem, gác lửng lan can sắt, quầy gỗ dán tờ phiếu, bếp ga nồi nhôm, ban Chầu nhỏ đèn đỏ trên vách phải, bàn inox ghế nhựa đỏ, bảng giá; nhìn ra cửa cuốn (kín, hé khe thấy quán bên kia đông); gác lửng ban đêm; người vẽ sẵn",
    variants: { sang: "sáng: bà chủ buộc tạp dề cạnh nồi, con gái lau bàn", ban: "đặt bát phở đầu nồi lên ban Chầu", me: "bà chủ đứng trước ban nói", cuon: "kéo cửa cuốn xuống", khe: "đứng sau khe cửa cuốn, điện thoại, cái muôi",
      ninh: "quán đóng, sáng sớm múc bát đầu nồi nhỏ", gac: "đêm, con gái nằm trên gác lửng mở mắt", dem: "đêm, quán tối chỉ đèn thờ đỏ", xep: "con gái xoay đôi đũa trên ban", cam: "bà chủ cầm đôi đũa mặt tái",
      ngoi: "tối, ngồi ghế nhựa cộng sổ", toi: "tối, đặt điện thoại cạnh tờ phiếu ở quầy", khan: "cận bà chủ ngồi, giọng khàn", vang: "quán mở, lác đác khách", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <QuanBg variant={v} />,
  },
};
export { interpolate, clamp, r01 };
