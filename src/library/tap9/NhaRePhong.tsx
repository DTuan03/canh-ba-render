import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Ban, Bua, Chieu, Chu, Chuong, DenDo, Dia, GiaAo, H, HoaVan, KhanXanh as KhanXanhGoc, Khoa, Lo, LN, M, Nen, Ng, NR, Nui, Oi, OmNhau, P, Quang, R, r01, Troi, useHas, useUid, W } from "./NhaReChung";

/* TRONG NHÀ tập nha-re-co-dien: phòng điện thờ nhìn thẳng (nhaRePhong), nhìn từ ban ra cửa (nhaReNguoc), hành lang trước cửa khóa (nhaReHanh), phòng khách (nhaReKhach), phòng có nôi (nhaReCuoi). */

/** tường vôi xanh cũ có mảng bong */
const Tuong2: React.FC<{ y: number; c?: string; c2?: string; sang?: boolean }> = ({ y, c = M.tuong, c2 = M.tuong2 }) => <g><rect x={-600} y={-300} width={W + 1200} height={y + 320} fill={c} /><rect x={-600} y={y - 330} width={W + 1200} height={340} fill={c2} /><path d={`M-600 ${y - 330} H1700`} stroke={LN} strokeWidth={7} /><path d={`M-600 ${y - 350} H1700`} stroke={M.kem} strokeWidth={8} opacity={0.6} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-420 + r01(i, 21) * 1900} ${-40 + r01(i, 22) * (y - 380)} q${30 + r01(i, 23) * 50} -30 ${70 + r01(i, 24) * 60} 10 q20 44 -40 54 q-70 10 -84 -20Z`} fill={i % 2 ? "#fff" : "#1C3A50"} opacity={0.13} />)}</g>;
/** trần gỗ */
const Tran: React.FC<{ y?: number; c?: string }> = ({ y = 96, c = "#8A5A34" }) => <g><rect x={-600} y={-320} width={W + 1200} height={320 + y} fill={c} stroke={LN} strokeWidth={8} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-540 + i * 190} -300 L${-400 + i * 170} ${y}`} stroke="#5E3A1E" strokeWidth={10} />)}</g>;
/** ô cửa sổ nhỏ có chấn song; dong = cánh đóng, lọt vệt sáng */
const CuaSo: React.FC<{ x: number; y: number; s?: number; dong?: boolean; dem?: boolean }> = ({ x, y, s = 1, dong, dem }) => <g transform={`translate(${x} ${y}) scale(${s})`}><R x={-130} y={-170} w={260} h={340} f={M.go} k={9} /><svg x={-106} y={-146} width={212} height={292} viewBox="0 0 700 964">{dong ? <g><rect width={700} height={964} fill="#5E7F4A" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M20 ${50 + i * 80} H680`} stroke={dem ? "#2C3C54" : "#F6E9A8"} strokeWidth={13} />)}<path d="M350 0 V964" stroke={LN} strokeWidth={26} /></g> : <g><Troi g={dem ? "dem" : "ngay"} y={760} /><Nui y={860} /></g>}</svg>{!dong && <path d="M-54 -146 V146 M0 -146 V146 M54 -146 V146 M-106 0 H106" stroke={LN} strokeWidth={13} />}</g>;
const BuiSan: React.FC<{ y: number }> = ({ y }) => <g><rect x={-600} y={y} width={W + 1200} height={H - y + 400} fill="#D6CDB8" opacity={0.6} />{Array.from({ length: 60 }).map((_, i) => <ellipse key={i} cx={-300 + r01(i, 41) * 1700} cy={y + 16 + r01(i, 42) ** 0.7 * 760} rx={16 + r01(i, 43) * 40} ry={4 + r01(i, 44) * 7} fill="#F2EBDA" opacity={0.5} />)}</g>;
const HatBui: React.FC<{ n?: number }> = ({ n = 30 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const u = (r01(i, 5) + f / 420) % 1; return <circle key={i} cx={r01(i, 6) * W + Math.sin(f / 30 + i) * 24} cy={1500 - u * 1300} r={2 + r01(i, 7) * 4} fill="#FFF4D0" opacity={0.6 * Math.sin(u * 3.14)} />; })}</g>; };
const KhoiMu: React.FC<{ k?: number }> = ({ k = 1 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: 11 }).map((_, i) => { const u = (r01(i, 61) + f / 260) % 1; return <ellipse key={i} cx={-60 + r01(i, 62) * 1200 + Math.sin(f / 26 + i) * 46} cy={1500 - u * 1300} rx={170 + r01(i, 63) * 170} ry={76 + r01(i, 64) * 70} fill="#EADFD2" opacity={0.2 * k * Math.sin(u * 3.14)} />; })}</g>; };
const DayBua: React.FC = () => <g><path d="M-300 210 Q540 420 1380 210" stroke={M.dieu} strokeWidth={9} fill="none" />{[-40, 130, 320, 760, 950, 1120].map((x, i) => <Bua key={x} x={x} y={385 - Math.abs(x - 540) ** 2 / 4400} r={(i % 3 - 1) * 7} />)}</g>;

/* ---------- PHÒNG ĐIỆN THỜ nhìn thẳng vào ban ---------- */
const Phong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), bui = has("bui"), f = useCurrentFrame();
  const g = has("gan") ? "translate(540 690) scale(1.42) translate(-540 -690)" : has("phai") ? "translate(300 40)" : has("trai") ? "translate(-290 40)" : undefined;
  return <g><g transform={g}>
    <Tuong2 y={1120} c={has("khoi") ? "#8A5A6A" : M.tuong} c2={has("khoi") ? "#5E3A56" : M.tuong2} /><Tran /><Nen y={1120} c={bui ? "#A89A8A" : "#C09A78"} />
    <CuaSo x={1110} y={470} dong={!has("moCua")} dem={dem} /><GiaAo x={-10} y={1180} s={1.02} bui={bui} />
    <g transform="translate(1075 1180)"><P d="M-110 -330 H110 V0 H-110Z" f={M.go} w={8} /><P d="M-110 -170 H110 M-20 -80 h40" w={7} /><Chuong x={0} y={-330} s={0.8} /></g>
    {/* cái gùi cũ dưới giá áo */}<g transform="translate(-150 1240)"><P d="M-90 -200 H90 L60 0 H-60Z" f="#C8964E" w={8} /><path d="M-86 -160 H86 M-78 -110 H78 M-70 -56 H70 M-40 -196 L-26 -4 M40 -196 L26 -4 M0 -196 V-4" stroke={M.go2} strokeWidth={6} /></g>
    <Ban bui={bui} sang={!has("tatDen")} huong={has("huong")} tuoi={has("tuoi")} nen={has("nen")} trau={!has("khongTrau")} />
    {has("chieu") && <Chieu />}{bui && <BuiSan y={1124} />}{has("bua") && <DayBua />}
    {!dem && <path d="M980 330 L240 1700 H760 L1130 500Z" fill="#FFF4C0" opacity={bui ? 0.16 : 0.09} />}
    {dem && <g><rect x={-600} y={-300} width={W + 1200} height={H + 700} fill="#0C1240" opacity={0.6} /><Quang x={540} y={760} r={760} k={0.8} c="#FF4A38" />{!has("tatDen") && <g><DenDo x={300} y={778} s={0.86} /><DenDo x={780} y={778} s={0.86} /></g>}<Dia x={540} y={926} s={0.36} /></g>}
  </g>
    {has("khoi") && <g><rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#5A1A34" opacity={0.22} /><KhoiMu k={1.5} /></g>}{!has("khoi") && <HatBui n={bui ? 40 : 20} />}
    {has("om") && <OmNhau x={800} y={1640} s={2.25} e="surprised" e2="sad" nhin={-6} />}
    {has("ray") && Array.from({ length: 7 }).map((_, i) => { const u = (f / 40 + r01(i, 71)) % 1; return <g key={i} transform={`translate(${200 + r01(i, 72) * 700} ${420 + u * 900}) rotate(${u * 300 + i * 50}) scale(.7)`} opacity={1 - u * 0.5}><Bua x={0} y={0} /></g>; })}
    <Oi k={dem ? 0.55 : 0.4} /></g>;
};

/* ---------- NHÌN TỪ BAN RA CỬA: mép ban ở dưới, cửa giữa tường đối diện ---------- */
const Nguoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), id = useUid(), f = useCurrentFrame();
  return <g><g transform={has("gan") ? "translate(540 900) scale(1.3) translate(-540 -900)" : undefined}>
    <Tuong2 y={1130} c={dem ? "#3A5478" : "#7FB0B8"} c2={dem ? "#28406A" : "#4E8292"} /><Tran /><Nen y={1130} c={dem ? "#6A5E74" : "#C6A080"} c2={dem ? "#463E58" : "#96745A"} />
    {/* cửa */}<R x={330} y={330} w={420} h={810} f={M.go2} k={10} />{has("mo") ? <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dem ? "#22306A" : "#FFF8DC"} /><stop offset="100%" stopColor={dem ? "#3A4A80" : "#FFD98A"} /></linearGradient></defs><rect x={362} y={362} width={356} height={776} fill={`url(#${id})`} stroke={LN} strokeWidth={7} /><path d="M362 362 L250 300 V1210 L362 1136Z" fill="#4E7A52" stroke={LN} strokeWidth={9} /><path d="M340 420 L272 388 V720 L340 730Z M340 800 L272 806 V1120 L340 1080Z" fill="#3E6444" stroke={LN} strokeWidth={6} />{!dem && <path d={`M362 1138 H718 L${980 + Math.sin(f / 40) * 6} 1700 H120Z`} fill="#FFE9A8" opacity={0.42} />}</g> : <g><rect x={362} y={362} width={356} height={776} fill="#4E7A52" stroke={LN} strokeWidth={7} /><R x={396} y={400} w={288} h={300} f="#3E6444" /><R x={396} y={750} w={288} h={340} f="#3E6444" /><path d="M640 730 h44 v40 h-44Z" fill="#8A929A" stroke={LN} strokeWidth={5} /></g>}
    <GiaAo x={70} y={1190} s={0.92} /><CuaSo x={920} y={520} dong={dem} dem={dem} s={1.05} />
    <g transform="translate(960 1190)"><P d="M-120 -260 H130 V0 H-120Z" f={M.go} w={8} /><P d="M-120 -130 H130 M-16 -196 h40 M-16 -64 h40" w={7} /><Chuong x={0} y={-262} s={0.72} /></g>
    <Chieu y0={1240} y1={1640} w0={620} w1={1000} />
    {has("trong") && <g>{/* phách tre, dùi của bà Mến */}<g transform="translate(888 1420)"><P d="M-70 -14 H70 L76 14 H-76Z" f="#D8A85A" w={6} /><path d="M-40 -40 L30 -24 M-20 -58 L50 -36" stroke={LN} strokeWidth={14} strokeLinecap="round" /><path d="M-40 -40 L30 -24 M-20 -58 L50 -36" stroke="#8A4A22" strokeWidth={7} strokeLinecap="round" /></g></g>}
    {dem && <Quang x={540} y={1500} r={800} k={0.8} c="#FF4A38" />}
  </g><HatBui n={18} /><Oi k={dem ? 0.6 : 0.3} /></g>;
};
/** lớp mép ban, đèn, đĩa trầu ở sát ống kính: vẽ như một nhân vật "đồ" không được, nên nằm trong cảnh cận tự vẽ */
export const MepBan: React.FC<{ y?: number; dem?: boolean; trau?: number }> = ({ y = 1560, trau = 1 }) => <g><P d={`M-200 ${y} H1280 L1320 ${y + 90} H-240Z`} f={M.go} w={11} /><rect x={-240} y={y + 90} width={1560} height={560} fill={M.cham} stroke={LN} strokeWidth={10} /><HoaVan x0={-200} x1={1280} y={y + 116} h={70} n={18} /><DenDo x={92} y={y + 40} s={1.5} /><DenDo x={988} y={y + 40} s={1.5} />{trau > 0 && <Dia x={540} y={y + 46} s={0.5} mieng={trau} />}</g>;
/** CANH HẦU nhìn từ sau đèn thờ: cụ Lìn khăn xanh ngồi giữa chiếu, vợ chồng Nhân ngồi hai bên dâng, bà Mến gõ phách. dang = tay dâng miếng trầu */
const Hau: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), n = Math.sin(f / 26), dang = has("dang"), q = has("quan"), ph = Math.max(0, Math.sin(f / 5)) * 16;
  return <g><Nguoc variant="mo trong" />
    <Ng w="phan" x={948} y={1180} size={620} p="kneel" e="sad" flip loc="brightness(.82)" /><Ng w="thuan" x={330} y={1300} size={690} p="sit" seed={3} />
    <NR w="baMen" x={884} y={1440} s={1.62} quy e="neutral" mat="mo" nhin={-4} t={[836, 1330 - ph]} p={[930, 1310 + ph * 0.6]} />
    <g transform="translate(884 1440)"><P d="M-86 -30 H80 L88 2 H-94Z" f="#D8A85A" w={7} /><path d={`M-48 ${-110 - ph} L-10 -34 M46 ${-130 + ph * 0.6} L20 -34`} stroke={LN} strokeWidth={16} strokeLinecap="round" /><path d={`M-48 ${-110 - ph} L-10 -34 M46 ${-130 + ph * 0.6} L20 -34`} stroke="#8A4A22" strokeWidth={8} strokeLinecap="round" /></g>
    <Ng w="nhan" x={196} y={1420} size={760} p="sit" e="neutral" />
    {/* cụ */}{q ? <g><NR w="lin" x={540} y={1500} s={2.25} quy mat="nham" t={[430, 965]} p={[650, 965]} gt={-1} gp={1} dai={62} /><g transform="translate(540 1500) scale(2.25) translate(-100 -308)"><KhanDau f={f} hien={Math.min(1, f / 60)} /></g></g>
      : <g transform={`rotate(${n * 1.4} 540 1500)`}><NR w="lin" x={540} y={1500} s={2.25} quy mat="diu" e="neutral" cui={3} t={dang ? [470, 1190 + n * 14] : [452, 1330]} p={dang ? [612, 1190 + n * 14] : [630, 1330]} gt={1} gp={-1} dai={60} /><g transform="translate(540 1500) scale(2.25) translate(-100 -305)"><KhanDau f={f} hien={1} /></g>{dang ? <Dia x={541} y={1172 + n * 14} s={0.44} dieu={false} /> : <Dia x={541} y={1384} s={0.42} dieu={false} />}</g>}
    <MepBan y={1610} trau={0} /></g>;
};
const KhanDau: React.FC<{ f: number; hien: number }> = ({ f, hien }) => <g opacity={hien}><KhanXanhGoc f={f} /></g>;

/* ---------- HÀNH LANG trước cửa khóa ---------- */
const ThungGiay: React.FC<{ x: number; y: number; s?: number; t?: string; c?: string }> = ({ x, y, s = 1, t, c = "#D8A868" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-120 -170 L-84 -214 H136 L120 -170Z" f="#E8C088" w={8} /><P d="M120 -170 L136 -214 V-40 L120 0Z" f="#A87840" w={8} /><P d="M-120 -170 H120 V0 H-120Z" f={c} w={8} /><path d="M-22 -170 V-110 M22 -170 V-110" stroke="#A87840" strokeWidth={5} />{t && <Chu x={0} y={-50} s={40} b={800} a="middle" c="#4A3020">{t}</Chu>}</g>;
const Hanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), mo = has("mo");
  return <g><g transform={has("gan") ? "translate(600 800) scale(1.45) translate(-600 -800)" : has("trai") ? "translate(-190 0)" : has("phai") ? "translate(170 0)" : undefined}>
    <Tuong2 y={1330} c={dem ? "#5A5A7A" : "#EBD8A6"} c2={dem ? "#44446A" : "#8FB08A"} /><Tran c="#C8B48A" y={70} /><Nen y={1330} c={dem ? "#5A4E5E" : "#C08E68"} c2="#8A5E44" vx={600} />
    {/* cầu thang bên trái */}<g><P d="M-600 1330 V500 L-60 1020 L170 1330Z" f="#B89468" w={9} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${160 - i * 82} ${1330 - i * 88} h-82 v-88`} stroke={LN} strokeWidth={9} fill="none" />)}<path d="M150 1010 L-560 270" stroke={LN} strokeWidth={30} /><path d="M150 1010 L-560 270" stroke={M.go} strokeWidth={17} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${130 - i * 130} ${990 - i * 136} v250`} stroke={LN} strokeWidth={13} />)}</g>
    {/* khung cửa */}<R x={330} y={330} w={540} h={1006} f={M.go2} k={11} />
    {mo ? <g><svg x={372} y={372} width={456} height={958} viewBox="130 40 820 1723"><Phong variant={`${dem ? "dem " : ""}bui`} /></svg><rect x={372} y={372} width={456} height={958} fill="none" stroke={LN} strokeWidth={9} /><P d="M828 372 L1010 300 V1450 L828 1330Z" f="#4E7A52" w={10} /><P d="M856 430 L980 386 V800 L856 780Z M856 850 L980 876 V1330 L856 1250Z" f="#3E6444" w={7} /><path d="M838 800 l40 8 v70 l-40 -8Z" fill="#8A929A" stroke={LN} strokeWidth={6} />
      <Quang x={600} y={800} r={520} k={0.7} c={dem ? "#FF4A38" : "#FFB080"} /></g>
      : <g><rect x={372} y={372} width={456} height={958} fill="#4E7A52" stroke={LN} strokeWidth={9} /><R x={412} y={420} w={376} h={340} f="#3E6444" k={8} /><R x={412} y={900} w={376} h={380} f="#3E6444" k={8} /><path d="M430 470 q40 40 20 120 M760 940 q-40 60 -10 150 M440 1230 l60 -20" stroke="#8FB08A" strokeWidth={6} opacity={0.6} fill="none" /><P d="M330 800 H480 V850 H330Z M720 800 H880 V850 H720Z" f="#8A929A" w={8} /><path d="M480 825 H720" stroke={LN} strokeWidth={30} /><path d="M480 825 H720" stroke="#8A929A" strokeWidth={16} /><Khoa x={600} y={960} s={0.78} />{has("mui") && <g>{[0, 1, 2].map((i) => <Mui key={i} i={i} />)}</g>}</g>}
    {!mo && <path d="M372 1334 H828" stroke="#FF7A5A" strokeWidth={11} opacity={0.75} />}
    <ThungGiay x={1010} y={1500} s={1.2} t="ÁO QUẦN" /><ThungGiay x={1020} y={1258} s={0.84} t="SỔ SÁCH" c="#C8985A" /><ThungGiay x={60} y={1560} s={1.15} t="NỒI NIÊU" />
    {/* bóng đèn dây */}<path d="M600 60 V196" stroke={LN} strokeWidth={7} /><circle cx={600} cy={226} r={32} fill={dem ? "#6A6A80" : "#FFF4C0"} stroke={LN} strokeWidth={6} />{!dem && <Quang x={600} y={230} r={300} k={0.7} c="#FFE090" />}
  </g><Oi k={dem ? 0.6 : 0.34} /></g>;
};
/** làn mùi trầu lọt qua khe cửa */
const Mui: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), u = ((f + i * 34) % 102) / 102; return <path d={`M${520 + i * 80} ${1290 - u * 330} q${40 + Math.sin(f / 16 + i) * 20} -50 0 -100 t0 -100`} stroke="#8FDC72" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(u * 3.14)} />; };

/* ---------- PHÒNG KHÁCH ---------- */
const Khach: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), f = useCurrentFrame();
  return <g><g transform={has("gan") ? "translate(540 950) scale(1.35) translate(-540 -950)" : has("lat") ? "translate(1080 0) scale(-1 1)" : undefined}>
    <Tuong2 y={1200} c={dem ? "#5A5276" : "#F0DDB0"} c2={dem ? "#443E66" : "#C88E6A"} /><Tran c={dem ? "#3E3652" : "#D8C49A"} y={84} /><Nen y={1200} c={dem ? "#4E4660" : "#B8765A"} c2={dem ? "#36304A" : "#8A4E3A"} />
    {/* cửa ra sân */}<R x={-40} y={400} w={330} h={820} f={M.go2} k={10} /><svg x={-10} y={430} width={270} height={780} viewBox="0 0 540 1560"><Troi g={dem ? "dem" : "ngay"} y={900} /><Nui y={1080} c={dem ? "#2E3A66" : undefined} c2={dem ? "#1E2C4E" : undefined} /><rect y={1080} width={540} height={500} fill={dem ? "#2A3A44" : "#A8C46A"} /></svg><rect x={-10} y={430} width={270} height={780} fill="none" stroke={LN} strokeWidth={8} />{!dem && <path d="M-10 1210 H260 L560 1760 H40Z" fill="#FFF0B0" opacity={0.4} />}
    {/* cửa sổ */}<R x={600} y={420} w={380} h={330} f="#5E7F4A" k={10} /><svg x={626} y={446} width={328} height={278} viewBox="0 300 1000 848"><Troi g={dem ? "dem" : "ngay"} y={900} /><Nui y={1080} c={dem ? "#2E3A66" : undefined} c2={dem ? "#1E2C4E" : undefined} /></svg><path d="M626 446 h328 v278 h-328Z M708 446 V724 M790 446 V724 M872 446 V724" stroke={LN} strokeWidth={9} fill="none" />
    {/* quạt trần */}<path d="M560 80 V190" stroke={LN} strokeWidth={14} /><g transform="translate(560 200)"><ellipse rx={260 * Math.abs(Math.cos(f / (dem ? 9 : 4))) + 30} ry={13} fill="#8A929A" stroke={LN} strokeWidth={6} /><circle r={30} fill="#C8D0D6" stroke={LN} strokeWidth={7} /></g>
    {/* phản gỗ */}<g><P d="M520 1050 H1200 V1120 H500Z" f={M.go} w={9} /><P d="M530 1120 V1270 H580 V1120 M1010 1120 V1270 H1060 V1120" f={M.go2} w={8} /><P d="M530 1050 V880 H1200" w={16} /><P d="M530 1050 V880 H1200" s={M.go} w={7} />{[620, 720, 820, 920, 1020].map((x) => <path key={x} d={`M${x} 884 V1048`} stroke={LN} strokeWidth={9} />)}</g>
    {/* khung ảnh trống còn vết trên tường: chủ cũ gỡ đi */}<rect x={380} y={460} width={140} height={180} fill="#fff" opacity={dem ? 0.08 : 0.3} /><circle cx={450} cy={446} r={6} fill={LN} />
    {has("do") && <g><ThungGiay x={420} y={1330} s={1.05} t={has("lat") ? undefined : "CHĂN MÀN"} /><ThungGiay x={420} y={1118} s={0.78} t={has("lat") ? undefined : "TÃ LÓT"} c="#E8B8A0" /><g transform="translate(980 1400)"><P d="M-90 0 V-150 H90 V0Z" f="#5AA0C8" w={8} /><path d="M-90 -100 H90 M-90 -50 H90" stroke={LN} strokeWidth={5} /><P d="M-60 -150 q60 -60 120 0" f="#F6CE5E" w={7} /></g></g>}
    {has("ban") && <g transform="translate(540 1500)"><ellipse cy={64} rx={330} ry={34} fill="#000" opacity={0.25} /><P d="M-280 -60 L-250 70 H-200 L-220 -60 M280 -60 L250 70 H200 L220 -60" f={M.go2} w={8} /><P d="M-310 -130 H310 L350 -60 H-350Z" f={M.go} w={9} /></g>}
    {dem && <Quang x={560} y={420} r={560} k={0.8} c="#FFC070" />}
  </g><Oi k={dem ? 0.5 : 0.28} /></g>;
};

/* ---------- PHÒNG KHÔNG KHÓA: nửa ban thờ, nửa nôi ---------- */
/** NÔI gỗ có bé nằm trong; gốc = giữa chân. cuoi = bé cười */
export const Noi: React.FC<{ x: number; y: number; s?: number; lac?: boolean }> = ({ x, y, s = 1, lac = true }) => { const f = useCurrentFrame(), a = lac ? Math.sin(f / 22) * 4 : 0; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={6} rx={270} ry={24} fill="#000" opacity={0.22} /><path d="M-230 0 L-190 -430 M230 0 L190 -430 M-270 0 H-180 M180 0 H270" stroke={LN} strokeWidth={30} strokeLinecap="round" /><path d="M-230 0 L-190 -430 M230 0 L190 -430 M-270 0 H-180 M180 0 H270" stroke="#E8B878" strokeWidth={17} strokeLinecap="round" />
  <g transform={`rotate(${a} 0 -430)`}><path d="M-170 -320 Q-160 -90 0 -90 Q160 -90 170 -320Z" fill="#FFF3D8" stroke={LN} strokeWidth={9} />
    <g transform="translate(-56 -300)"><circle r={66} fill="#F6D4B8" stroke={LN} strokeWidth={7} /><path d="M-66 -8 Q-62 -76 0 -78 Q62 -76 66 -8 Q34 -34 0 -32 Q-34 -34 -66 -8Z" fill={M.xanh} stroke={LN} strokeWidth={6} /><circle cy={-80} r={14} fill="#FFF" stroke={LN} strokeWidth={5} /><path d="M-32 4 q10 -12 20 0 M12 4 q10 -12 20 0" stroke={LN} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-18 24 Q0 48 18 24Z" fill="#B8384A" stroke={LN} strokeWidth={5} /><circle cx={-40} cy={22} r={10} fill="#F2A0A0" opacity={0.8} /><circle cx={40} cy={22} r={10} fill="#F2A0A0" opacity={0.8} /></g>
    <path d="M10 -262 Q90 -320 160 -262 L168 -300 H176 Q172 -84 0 -84 Q-172 -84 -176 -300 L-140 -262 Q-60 -210 10 -262Z" fill="#F6CE5E" stroke={LN} strokeWidth={8} />{[[-90, -190], [-20, -150], [50, -200], [110, -170], [0, -220], [60, -130]].map(([a1, b]) => <circle key={a1} cx={a1} cy={b} r={11} fill="#fff" />)}
    <path d="M-196 -330 H196 M-190 -326 Q-170 -76 0 -76 Q170 -76 190 -326" stroke={LN} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-196 -330 H196 M-190 -326 Q-170 -76 0 -76 Q170 -76 190 -326" stroke="#E8B878" strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d="M-190 -330 L-190 -430 M190 -330 V-430" stroke={LN} strokeWidth={9} /></g><path d="M-196 -430 H196" stroke={LN} strokeWidth={28} strokeLinecap="round" /><path d="M-196 -430 H196" stroke="#E8B878" strokeWidth={15} strokeLinecap="round" />{[-90, 0, 90].map((k, i) => <g key={k} transform={`translate(${k} -420) rotate(${Math.sin(f / 18 + i) * 10})`}><path d="M0 0 V46" stroke={LN} strokeWidth={5} /><circle cy={58} r={17} fill={[M.dieu, M.xanh, M.vang][i]} stroke={LN} strokeWidth={5} /></g>)}</g>; };
const Cuoi: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), som = has("som");
  return <g><g transform={has("gan") ? "translate(300 900) scale(1.3) translate(-300 -900)" : undefined}><Tuong2 y={1220} c={som ? "#F2D8B8" : "#BFE3DA"} c2={som ? "#D8A88A" : "#86BFB4"} /><Tran c="#D8B888" y={76} /><Nen y={1220} c="#D8AC84" c2="#AC7C5A" />
    {/* cửa sổ lớn mở */}<R x={640} y={250} w={380} h={520} f={M.go} k={10} /><svg x={666} y={276} width={328} height={468} viewBox="0 200 1000 1427"><Troi g={som ? "som" : "ngay"} y={1160} /><Nui y={1340} /><rect y={1330} width={1000} height={400} fill="#8FC46A" /></svg><path d="M666 276 h328 v468 h-328Z M830 276 V744" stroke={LN} strokeWidth={10} fill="none" /><path d="M640 236 H1030 M650 236 Q690 420 650 560 L600 560 V236Z M1020 236 Q980 420 1020 560 L1080 560 V236Z" fill="#FFF6DC" stroke={LN} strokeWidth={8} strokeLinejoin="round" /><path d="M666 744 L340 1800 H1000 L994 744Z" fill="#FFF2B0" opacity={0.3} />
    {/* ban thờ nửa bên trái */}<g transform="translate(-76 356) scale(.74)"><Ban tuoi huong trau={!has("khongTrau")} /></g>
    <Noi x={786} y={1500} s={0.92} />
  </g><HatBui n={16} /><Oi k={0.2} c="#4A2A20" /></g>;
};
/** CẬN hai vợ chồng ngồi trong điện đêm: Thuấn ôm vai vợ, Nhân đặt tay lên bụng, khóc (vẽ sẵn). khoi = cảnh mở đầu */
const Om: React.FC = () => <g><g transform="translate(540 760) scale(1.5) translate(-540 -760)"><Phong variant="dem" /></g><OmNhau x={540} y={1900} s={3.1} e="sad" e2="cry" quy mat="nham" /><rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#0C1240" opacity={0.2} /><Quang x={60} y={500} r={620} k={0.7} c="#FF4A38" /></g>;
export { Cuoi, CuaSo, Hanh, HatBui, Khach, KhoiMu, Lo, Nguoc, OmNhau, Phong, ThungGiay, Tran, Tuong2 };

const mau = (r: React.FC<{ variant?: string }>) => (v?: string) => React.createElement(r, { variant: v });
export const PHONG_BG: Record<string, BgTap> = {
  nhaRePhong: { label: "Điện thờ Chầu Bé trong phòng nhỏ (nhà hai tầng cũ), nhìn thẳng ban: vòm tranh núi, tượng áo chàm khăn xanh, hai đèn điện đỏ, giá áo, chuông; người đứng y≈1720, ngồi chiếu y≈1560", variants: { om: "vợ chồng Nhân đứng ôm nhau bên phải (vẽ sẵn)", bui: "bụi phủ, mạng nhện", dem: "đêm, chỉ hai đèn đỏ", gan: "lại gần ban", phai: "ban dạt sang phải", trai: "ban dạt sang trái", khoi: "khói mù, ánh đỏ tía", bua: "dây bùa vàng căng ngang", ray: "bùa rơi", chieu: "trải chiếu", nen: "hai cây nến", huong: "có hương cháy", tuoi: "hoa tươi", moCua: "cửa sổ mở", tatDen: "đèn tắt", khongTrau: "không có đĩa trầu" }, render: mau(Phong) },
  nhaReNguoc: { label: "Điện thờ nhìn từ ban ra cửa: cửa giữa tường, giá áo trái, cửa sổ phải, chiếu; người đứng y≈1500 (ở ngưỡng cửa: x≈0.5 y≈1200 size≈760)", variants: { mo: "cửa mở, sáng", dem: "đêm, ánh đỏ", gan: "lại gần", trong: "có bộ phách" }, render: mau(Nguoc) },
  nhaReHau: { label: "Canh hầu Chầu Bé nhìn từ sau đèn thờ: cụ Lìn khăn xanh ngồi giữa, bà Mến gõ phách, vợ chồng dâng (vẽ sẵn người)", variants: { quan: "đang quấn khăn", dang: "nâng đĩa trầu", bay: "têm trầu" }, render: mau(Hau) },
  nhaReHanh: { label: "Hành lang trước căn phòng khóa: cửa gỗ xanh, then sắt, ổ khóa gỉ, cầu thang, thùng đồ; người đứng y≈1720", variants: { mo: "cửa bật mở thấy điện thờ", dem: "đêm", gan: "lại gần cửa", trai: "lệch trái", phai: "lệch phải", mui: "mùi trầu lọt khe cửa" }, render: mau(Hanh) },
  nhaReKhach: { label: "Phòng khách nhà cũ dưới chân núi: phản gỗ, cửa sổ nhìn núi, quạt trần; người đứng y≈1720", variants: { do: "thùng đồ dọn về", dem: "đêm", gan: "lại gần", lat: "lật gương", ban: "có bàn thấp" }, render: mau(Khach) },
  nhaReOm: { label: "Cận hai vợ chồng Thuấn, Nhân ngồi ôm nhau trong điện đêm (vẽ sẵn)", variants: {}, render: () => React.createElement(Om) },
  nhaReCuoi: { label: "Phòng không khóa: nửa trái ban thờ Chầu Bé hoa tươi, nửa phải kê nôi có em bé, cửa sổ lớn; người đứng x≈0.45 y≈1740", variants: { som: "sớm mai", gan: "lại gần", khongTrau: "chưa đặt trầu" }, render: mau(Cuoi) },
};
