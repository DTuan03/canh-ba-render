import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AmTich, Bui, Chu, Cong, Da, Dan, Ganh, LN, Ng, Oi, P, Quang, R, r01, Troi, useHas, useUid, vach } from "./CungVanChung";

/* TRONG NHÀ: nhà ông Cử bảy năm trước (cungVanNha), buồng nhỏ ông Cử thu băng (cungVanBuong), trong xe của đoàn (cungVanXe). */
const VachGo: React.FC<{ y: number; toi?: boolean }> = ({ y, toi }) => <g><rect x={-300} y={-300} width={1680} height={y + 300} fill={toi ? "#3A2A24" : "#A8784A"} />{vach(16).map((_, i) => <path key={i} d={`M${-260 + i * 110} -300 V${y}`} stroke={toi ? "#2A1E1A" : "#84582F"} strokeWidth={9} />)}{vach(6).map((_, i) => <path key={i} d={`M${r01(i, 2) * 1000} ${200 + i * 150} q40 -12 80 0`} stroke={toi ? "#2A1E1A" : "#84582F"} strokeWidth={5} fill="none" />)}</g>;
const ChieuCoi: React.FC<{ y: number; toi?: boolean }> = ({ y, toi }) => <g><P d={`M80 ${y} H1000 L1200 ${y + 600} H-120Z`} f={toi ? "#7A6440" : "#E0C27A"} w={9} />{vach(14).map((_, i) => <path key={i} d={`M${-100 + i * 95} ${y + 594} L${90 + i * 66} ${y + 6}`} stroke={toi ? "#5A4A2E" : "#B8964A"} strokeWidth={5} />)}<path d={`M20 ${y + 200} H1060 M-40 ${y + 400} H1120`} stroke="#C8281E" strokeWidth={7} /></g>;

/* ---------- Nhà ông Cử ---------- */
const CNha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), gan = has("gan");
  return <g><g transform={gan ? "translate(540 1150) scale(1.3) translate(-540 -1250)" : undefined}><VachGo y={1080} />
    {/* cửa sổ chấn song, nắng xiên */}<R x={620} y={260} w={360} h={420} f="#F8E8B0" k={12} />{vach(6).map((_, i) => <path key={i} d={`M${660 + i * 56} 260 V680`} stroke={LN} strokeWidth={14} />)}<path d="M640 300 Q700 400 700 640 M900 290 Q960 480 920 660" stroke="#6E9A44" strokeWidth={22} fill="none" opacity={0.6} /><P d="M620 680 L300 1700 H860 L980 680Z" f="#FFF0B8" s="none" o={0.22} />
    {/* đàn nguyệt treo vách */}<g transform="translate(260 300) rotate(-12)"><path d="M0 -400 L-30 -460 L30 -460Z" fill={LN} /><Dan x={0} y={160} s={0.62} r={0} /></g><R x={-20} y={720} w={360} h={30} f="#6A4424" k={7} /><Chu x={160} y={700} s={30} b={700} a="middle" c="#4A2A14">văn chầu chép tay</Chu>{vach(4).map((_, i) => <R key={i} x={10 + i * 80} y={620 + (i % 2) * 10} w={60} h={100 - (i % 2) * 10} f={i % 2 ? "#E8E0C8" : "#D8C8A0"} k={5} />)}
    <rect x={-300} y={1080} width={1680} height={1200} fill="#7A5434" stroke={LN} strokeWidth={10} /><ChieuCoi y={1130} /><AmTich x={540} y={1430} s={0.72} khoi />
    {has("hai") && <g><Ng who="cuNap" x={800} y={1520} size={620} p="sit" flip seed={4} e="neutral" /><Ng who="vinhTreDan" x={300} y={1540} size={600} p="sit" seed={2} e="neutral" /></g>}
  </g><Bui n={16} c="#FFF0C0" /><Oi k={0.3} /></g>;
};

/* ---------- Buồng nhỏ, đêm: ông Cử hát vào điện thoại cũ ---------- */
const CBuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), gan = has("gan"), f = useCurrentFrame();
  return <g><g transform={gan ? "translate(540 1200) scale(1.45) translate(-470 -1260)" : undefined}><VachGo y={1100} toi /><Quang x={860} y={760} r={700} k={1.2} c="#FFB050" />
    {/* đèn bàn, lịch treo */}<g transform="translate(880 1040)"><path d="M0 0 V-200 L-80 -300" stroke={LN} strokeWidth={14} fill="none" /><P d="M-150 -330 L-30 -380 L10 -260 Q-60 -230 -150 -330Z" f="#3E6A4E" w={8} /><Quang x={-60} y={-260} r={260} k={1.2} c="#FFD080" /></g>
    
    <R x={-300} y={1100} w={1680} h={1200} f="#4A3424" k={10} /><P d="M-120 1180 H900 L1100 1900 H-300Z" f="#8A6A44" w={9} />
    {/* gối, điện thoại cũ đặt trên gối, mẩu băng dính, bút */}<g transform="translate(560 1400)"><P d="M-170 0 Q-190 -90 -140 -110 H140 Q190 -90 170 0 Q0 30 -170 0Z" f="#E8D8C0" w={8} /><path d="M-120 -70 q40 -14 80 0 M30 -60 q40 -14 80 0" stroke="#C8A888" strokeWidth={5} fill="none" /><g transform="translate(0 -64) rotate(-8)"><R x={-48} y={-90} w={96} h={170} f="#3A3A44" k={7} r={12} /><rect x={-36} y={-72} width={72} height={100} rx={4} fill="#9ACADA" /><circle cx={0} cy={-30} r={14} fill="#E84A3A" opacity={0.5 + 0.5 * Math.sin(f / 5)} /><Chu x={0} y={14} s={18} b={800} a="middle" c="#1E2A4A">GHI ÂM</Chu>{vach(9).map((_, i) => <rect key={i} x={-30 + i * 7} y={52 - 6 * Math.abs(Math.sin(f / 3 + i))} width={4} height={12 * Math.abs(Math.sin(f / 3 + i))} fill="#C8D8E8" />)}</g></g>
    <g transform="translate(250 1520) rotate(-14)"><rect x={-60} y={-18} width={120} height={36} fill="#F4F2EA" stroke={LN} strokeWidth={4} /><Chu x={0} y={10} s={22} b={800} a="middle" c="#1E2A6A">MỘT MÙA</Chu></g><g transform="translate(330 1600) rotate(60)"><R x={-6} y={-70} w={12} h={120} f="#E8C048" k={4} /></g><g transform="translate(200 1640)"><R x={-30} y={-20} w={60} h={20} f="#C8CCD4" k={5} r={4} /></g>
    {!has("trong") && <Ng who="cu" x={gan ? 360 : 330} y={1560} size={680} p="sit" seed={4} e="sad" talk />}
  </g><Oi k={0.55} c="#0A0604" /></g>;
};

/* ---------- Trong xe ---------- */
const CXe: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), f = useCurrentFrame(), id = useUid();
  if (has("cuaKinh")) return <g><defs><clipPath id={id}><path d="M140 300 H940 Q1000 300 1000 380 V1240 H80 V380 Q80 300 140 300Z" /></clipPath></defs>
    <rect x={-300} y={-300} width={1680} height={2600} fill="#1A1E26" /><g clipPath={`url(#${id})`}><g transform="translate(540 780) scale(0.95) translate(-540 -1100)"><Troi g="dem" y={1080} /><rect x={-300} y={760} width={1680} height={330} fill="#3A4646" /><Cong x={330} y={1100} s={0.8} g="dem" sang /><Da x={850} y={1180} s={0.86} g="dem" /><rect x={-300} y={1090} width={1680} height={900} fill="#24363A" /><Quang x={790} y={900} r={300} k={1.2} c="#FFC060" /><Ganh x={700} y={1500} s={0.55} don /><Ng who="cu" x={900} y={1520} size={560} p="hold" flip seed={4} e="neutral" /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#9AB8D8" opacity={0.12} /><path d="M200 340 L120 900 M420 320 L300 1000" stroke="#fff" strokeWidth={20} opacity={0.08} /></g>
    <path d="M140 300 H940 Q1000 300 1000 380 V1240 H80 V380 Q80 300 140 300Z" fill="none" stroke="#0E0E14" strokeWidth={40} /><rect x={-300} y={1240} width={1680} height={1100} fill="#2A2C36" stroke={LN} strokeWidth={10} /><path d="M-300 1300 H1380" stroke="#3A3E4A" strokeWidth={12} />{vach(14).map((_, i) => <circle key={i} cx={r01(i, 1) * 900 + 100} cy={r01(i, 2) * 900 + 320} r={4 + r01(i, 3) * 6} fill="#C8E0F0" opacity={0.35} />)}<Oi k={0.5} c="#04060A" /></g>;
  return <g>{/* kính hậu, trời ngoài */}<rect x={-300} y={-300} width={1680} height={2600} fill={dem ? "#101218" : "#2E3440"} /><P d="M100 220 H980 L1040 700 H40Z" f={dem ? "#0E1A26" : "#9ACCE0"} w={14} />{!dem && <g opacity={0.5}><path d="M100 600 Q300 520 520 600 T1000 580" stroke="#5E8A4E" strokeWidth={60} fill="none" /></g>}{dem && <g><Quang x={300} y={500} r={200} k={0.6} c="#FFC060" /><circle cx={300} cy={500} r={10} fill="#FFD080" /></g>}
    {/* ghế sau */}<P d="M0 700 Q-20 620 60 610 H1020 Q1100 620 1080 700 L1100 1300 H-20Z" f={dem ? "#2A2630" : "#5A5048"} w={11} />{[250, 540, 830].map((x) => <path key={x} d={`M${x} 640 V1280`} stroke={dem ? "#1E1A22" : "#4A4038"} strokeWidth={10} />)}
    {has("vinh") && <Ng who="vinhMu" x={560} y={1260} size={620} p="sit" seed={2} e="sad" />}
    {dem && has("laptop") && <g><Ng who="vinhMu" x={540} y={1330} size={900} p="sit" seed={2} e="neutral" them={{ tap: "cungVanMu cungVanTaiNghe" }} /><g transform="translate(540 1420)"><P d="M-160 0 L-130 -190 H130 L160 0Z" f="#2A2A34" w={8} /><rect x={-118} y={-178} width={236} height={160} fill="#5A8ACA" /><path d={`M-100 -100 ${vach(20).map((_, i) => `L${-100 + i * 10} ${-100 + (i < 16 ? Math.sin(f / 2 + i * 1.7) * 40 : 0)}`).join(" ")}`} stroke="#E8F4FF" strokeWidth={4} fill="none" /><Quang x={0} y={-120} r={300} k={0.7} c="#8AB8FF" /></g></g>}
    {/* hai ghế trước, nhìn từ táp-lô */}<P d="M-160 1220 Q-200 1000 -80 980 H300 Q380 1000 360 1220 L380 2300 H-180Z" f={dem ? "#1E1C24" : "#3E3834"} w={11} /><P d="M720 1220 Q700 1000 780 980 H1160 Q1280 1000 1240 1220 L1260 2300 H700Z" f={dem ? "#1E1C24" : "#3E3834"} w={11} />
    {has("hao") && <g><Ng who="haoTien" x={200} y={2020} size={860} p="hold" seed={2} e="happy" /><g transform="translate(280 1620)"><R x={-90} y={-40} w={180} h={80} f="#E8A0C0" k={6} r={6} /><R x={-70} y={-60} w={180} h={80} f="#7AC8A8" k={6} r={6} /></g></g>}
    <Oi k={dem ? 0.6 : 0.35} c="#04060A" /></g>;
};

export const TRONG_BG: Record<string, BgTap> = {
  cungVanNha: { label: "Nhà ông Cử bảy năm trước: vách gỗ treo đàn nguyệt, giá sách văn chép tay, cửa sổ chấn song nắng xiên, chiếu cói, ấm tích giữa chiếu; người ngồi chiếu sit x≈0.28 / x≈0.75 y≈1540", variants: { hai: "ông Cử (nắp ấm) và Vĩnh hai mươi hai tuổi ôm đàn ngồi đối diện (vẽ sẵn)", gan: "gần" }, render: (v) => <CNha variant={v} /> },
  cungVanBuong: { label: "Buồng nhỏ ban đêm: ông Cử ngồi hát vào điện thoại cũ đặt trên gối, đèn bàn, lịch tháng 9, mẩu băng dính MỘT MÙA, cây bút, USB", variants: { trong: "không vẽ ông Cử", gan: "gần" }, render: (v) => <CBuong variant={v} /> },
  cungVanXe: { label: "Trong xe nhìn từ táp-lô ra ghế sau; người ngồi ghế sau sit x≈0.6 y≈1340", variants: { dem: "ban đêm", hao: "chị Hảo ghế trước đếm tiền", vinh: "Vĩnh đội mũ lưỡi trai ngồi ghế sau nhìn ra cửa", laptop: "(với dem) Vĩnh đeo tai nghe, máy tính sóng âm", cuaKinh: "nhìn qua cửa kính xe ra cổng đền đêm: ông Cử dọn gánh nhìn về phía xe" }, render: (v) => <CXe variant={v} /> },
};
