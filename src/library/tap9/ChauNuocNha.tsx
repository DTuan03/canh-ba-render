import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { KH, L, len, Ng, Roi, useNoi, vach } from "./ChauNuocNguoi";
import { BanTho, BongDen, ChaiRuou, ChauDong, ChieuCoi, HopKimChi, PhongBi, Phich, type Nuoc, XeLan } from "./ChauNuocChung";

/* NHÀ ANH TUYÊN ven sông Luộc: gian giữa vôi xanh xám, nền gạch đỏ, ban thờ Quan sơn đỏ, chậu đồng trên chiếu cói (chauNuocNha) ·
 * buồng trong: giường gỗ màn trắng, tủ, lịch (chauNuocTrong) · bếp củi (chauNuocBep). Bảng màu: lam đêm + vàng cam bóng đèn tròn, đồng. */

/* ---------- tường, nền gian giữa ---------- */
const Gian: React.FC<{ dem?: boolean; dien?: boolean; tat?: number; phongBi?: boolean; khongTranh?: boolean; nho?: boolean }> = ({ dem = true, dien = true, tat, phongBi, khongTranh }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={dem ? ["#3E5866", "#58788A", "#6E8C98"] : ["#9AB8C4", "#B8CED4", "#CAD8D8"]} y={1160} />
      {vach(10).map((_, i) => <path key={i} d={`M${r01(i, 2) * 1100} ${220 + r01(i, 5) * 800} q40 -20 80 6 t60 26 q-40 34 -80 16Z`} fill={dem ? "#4E6878" : "#A8C0C8"} opacity={0.6} />)}
      {/* xà, rui */}<path d="M-300 0 H1380 V70 H-300Z" fill="#5A3A26" stroke={L} strokeWidth={9} />{vach(12).map((_, i) => <path key={i} d={`M${-200 + i * 120} 0 V70`} stroke="#3A2416" strokeWidth={8} />)}
      {/* cửa sổ song gỗ bên trái */}<g><R x={40} y={360} w={300} h={400} f="#7A4E2E" k={11} /><rect x={62} y={382} width={256} height={356} fill={dem ? "#0E1A3A" : "#BFE4F4"} />{dem && <g><circle cx={250} cy={460} r={30} fill="#FFF6D0" /><Quang x={250} y={460} r={130} k={0.6} c="#C8D8FF" /></g>}{!dem && <path d="M62 640 Q160 560 318 620 V738 H62Z" fill="#7AB86A" />}{[110, 160, 210, 260].map((x) => <path key={x} d={`M${x} 382 V738`} stroke="#7A4E2E" strokeWidth={14} />)}</g>
      {/* lịch, đồng hồ, quạt treo */}<g><R x={860} y={330} w={150} h={210} f="#FFF8EC" k={7} /><rect x={866} y={336} width={138} height={40} fill="#C8382E" /><Chu x={935} y={470} s={84} b={900} a="middle" c="#C8382E">{dem ? "14" : "8"}</Chu><circle cx={935} cy={200} r={56} fill="#FFF" stroke={L} strokeWidth={8} /><path d="M935 200 V160 M935 200 L962 214" stroke={L} strokeWidth={6} strokeLinecap="round" /></g>
      <g transform="translate(140 220)"><circle r={60} fill="#E8EEF2" stroke={L} strokeWidth={7} /><g transform={`rotate(${f * 14})`}>{[0, 120, 240].map((a) => <ellipse key={a} cy={-30} rx={14} ry={30} transform={`rotate(${a})`} fill="#8AC0E8" />)}</g><circle r={10} fill={L} /></g>
      {/* cửa ra hiên bên phải */}<g><R x={1030} y={300} w={330} h={860} f={dem ? "#121828" : "#F6EED8"} k={12} />{!dem && <path d="M1036 900 H1360 V1150 H1036Z" fill="#C8A878" />}</g>
      <rect x={-300} y={1150} width={1680} height={1000} fill="#B8584A" /><path d="M-300 1150 H1380" stroke={L} strokeWidth={9} />
      <g stroke="#8E3E34" strokeWidth={4} opacity={0.75}>{[0.04, 0.11, 0.21, 0.36, 0.56, 0.84].map((u) => <path key={u} d={`M-300 ${1150 + u * 900} H1380`} />)}{vach(17).map((_, i) => <path key={i} d={`M${540 + (i - 8) * 92} 1150 L${540 + (i - 8) * 320} 2100`} />)}</g>
      {dien ? <BanTho x={540} y={820} tat={tat} phongBi={phongBi} khongTranh={khongTranh} /> : <g><R x={330} y={640} w={420} h={300} f="#8A5A36" k={10} /><R x={360} y={540} w={140} h={100} f="#C8B898" k={6} /><path d="M360 940 V1150 M720 940 V1150" stroke={L} strokeWidth={18} /></g>}
      <BongDen x={720} y={120} r={dem ? 820 : 300} c="#FFD38A" tat={!dem} />
    </g>
  );
};
const CHIEU: [[number, number], [number, number], [number, number], [number, number]] = [[230, 1300], [850, 1300], [1010, 1790], [70, 1790]];

const Nha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant), run = Math.sin(f * 1.3) * 2;
  const nuoc: Nuoc = has("den") ? "den" : "trong";
  const tr = has("bia") ? "translate(-216 -1000) scale(1.4)" : has("gan") ? "translate(-330 -700) scale(1.6)" : has("trai") ? "translate(-60 -560) scale(1.42)" : has("phai") ? "translate(-470 -560) scale(1.42)" : undefined;
  const nho = has("nho");
  let ng: React.ReactNode = null;
  /* 1 · cảnh mở / bìa: Duyến ốm nhúng tay vào chậu, Tuyên quỳ đối diện quát */
  if (has("truc") || has("bia")) ng = <g><Roi who="duyenOmQuy" x={290} y={1680} s={2.15} quy e="sad" mat="mo" mieng="sad" nhin={5} cui={10} dau={8} t={[420, 1480]} p={[470 + run, 1500]} /><ChauDong x={540} y={1470} s={0.9} nuoc="trong" /><Roi who="duyenOmQuy" x={290} y={1680} s={2.15} quy chiTay t={[420, 1480]} p={[470 + run, 1500]} /><Roi who="tuyen" x={810} y={1690} s={2.25} quy e="angry" mat="to" mieng="angry" o={noi} nhin={-6} t={[700, 1480]} p={[860, 1420]} /></g>;
  /* 22 · góc khác: Tuyên chồm sang lay vai vợ */
  else if (has("lay")) ng = <g><ChauDong x={600} y={1520} s={0.85} nuoc="trong" /><Roi who="duyenOmQuy" x={330} y={1700} s={2.3} quy e="sad" mat="nham" mieng="sad" cui={14} dau={14} ng={Math.sin(f / 3) * 3} /><Roi who="tuyen" x={700} y={1640} s={2.3} quy e="surprised" mat="to" mieng="sad" o={noi} nhin={-7} ng={-8} t={[400, 1330 + Math.sin(f / 3) * 8]} p={[470, 1310 + Math.sin(f / 3 + 1) * 8]} gt={-1} gp={-1} /></g>;
  /* 11 · điện mới dựng, Tuyên đứng thắp hương */
  else if (has("dien")) ng = <g><ChauDong x={540} y={1480} s={0.9} nuoc="rong" /><Roi who="tuyen" x={330} y={1640} s={2.3} e="determined" mat="nham" mieng="neutral" t={[430, 1230]} p={[470, 1230]} /><g stroke="#C8382E" strokeWidth={6}>{[-10, 0, 10].map((a) => <path key={a} d={`M${450 + a} 1230 L${540 + a * 3} 1090`} />)}</g><Quang x={540} y={1090} r={50} k={0.8} c="#FF9A4A" /></g>;
  /* 11b · khách ngồi chật, nhìn từ hiên vào */
  else if (has("khach")) ng = <g><ChauDong x={540} y={1400} s={0.75} nuoc="den" /><Roi who="tuyen" x={540} y={1300} s={1.7} quy e="determined" mat="nham" mieng="neutral" t={[470, 1210]} p={[610, 1210]} /><Roi who="k4" x={390} y={1450} s={1.6} quy e="surprised" mat="to" mieng="neutral" nhin={4} t={[470, 1360]} p={[510, 1395]} />{[[90, 1660, 700, 0], [300, 1700, 720, 1], [760, 1690, 720, 2], [990, 1650, 700, 6], [180, 1900, 860, 4], [520, 1930, 880, 5], [880, 1920, 860, 7]].map(([x, y, s, i]) => <Ng key={i} who={KH[i]} x={x} y={y} size={s} back p="kneel" seed={i * 5} />)}</g>;
  /* 12 · Duyến rót nước vào chậu */
  else if (has("lau")) ng = <g><ChauDong x={560} y={1480} s={0.9} nuoc="trong" ngan={0} /><Roi who="duyenKhan" x={330} y={1690} s={2.3} quy e="neutral" mat="mo" mieng="neutral" nhin={6} cui={8} dau={8} t={[420, 1330]} p={[520, 1290]} /><g transform="translate(470 1300) rotate(-62)"><Phich x={0} y={0} s={0.55} /></g><path d={`M556 1312 Q566 ${1380} 560 1470`} stroke="#DFF4FA" strokeWidth={10} opacity={0.75} fill="none" /><HopKimChi x={160} y={1760} s={0.7} /></g>;
  /* 12b · Tuyên và khách bên chậu, Duyến ngồi góc khâu, hộp kim chỉ trong lòng */
  else if (has("goc")) ng = <g><ChauDong x={430} y={1420} s={0.72} nuoc="den" /><Roi who="tuyen" x={300} y={1390} s={1.75} quy e="determined" mat="nham" mieng="neutral" t={[360, 1300]} p={[400, 1300]} /><Roi who="k2" x={590} y={1420} s={1.7} quy e="surprised" mat="to" mieng="neutral" nhin={-6} t={[470, 1415]} p={[640, 1330]} /><Roi who="duyen" x={880} y={1780} s={2.5} quy e="neutral" mat="mo" mieng="neutral" nhin={-6} cui={14} dau={12} t={[810, 1560]} p={[880, 1555]} /><HopKimChi x={850} y={1650} s={0.55} /><path d={`M880 1555 l${30 + Math.sin(f / 5) * 10} -50`} stroke="#E8E8F0" strokeWidth={3} /></g>;
  /* 13 · Tuyên ngồi kinh trước chậu */
  else if (has("kinh")) ng = <g><ChauDong x={540} y={1560} s={0.95} nuoc="rong" /><Roi who="tuyen" x={540} y={1430} s={2.0} quy e="determined" mat="nham" mieng="neutral" o={Math.max(0, Math.sin(f / 4)) * 0.35} t={[470, 1290]} p={[610, 1290]} /></g>;
  /* 13b · có người bảo làm trò, Tuyên giận run */
  else if (has("gian")) ng = <g><ChauDong x={420} y={1520} s={0.8} nuoc="den" /><Roi who="tuyen" x={330} y={1700} s={2.35} e="angry" mat="to" mieng="angry" nhin={6} ng={run * 0.6} t={[260, 1300]} p={[700, 1060 + run * 3]} /><Roi who="k6" x={880} y={1680} s={2.2} e="neutral" mat="mo" mieng="happy" nhin={-6} t={[820, 1340]} p={[940, 1340]} /></g>;
  /* 14b · ông Chuẩn đưa Doãn ngồi xe lăn vào trước chậu */
  else if (has("doan")) ng = <g><ChauDong x={560} y={1470} s={0.78} nuoc="trong" /><Roi who="tuyen" x={540} y={1330} s={1.6} quy e="determined" mat="mo" mieng="neutral" nhin={4} /><XeLan x={300} y={1720} s={1.5} /><Roi who="doan" x={310} y={1580} s={1.95} quy e="neutral" mat="mo" mieng="neutral" nhin={7} dau={-6} /><Roi who="chuan" x={850} y={1730} s={2.3} e="sad" mat="mo" mieng="sad" nhin={-7} cui={8} dau={-6} t={[760, 1390]} p={[880, 1400]} /></g>;
  /* 15 · nước đen, ông Chuẩn khóc đặt phong bì dày lên ban */
  else if (has("chuan")) ng = <g><ChauDong x={330} y={1500} s={0.8} nuoc="den" /><Roi who="chuan" x={700} y={1700} s={2.35} e="cry" mat="khoc" mieng="sad" o={noi} nhin={-6} ng={-4} t={[560, 890]} p={[630, 880]} /><PhongBi x={595} y={858} s={0.4} r={-4} day /><Roi who="tuyen" x={190} y={1700} s={2.2} quy e="neutral" mat="mo" mieng="neutral" nhin={6} /></g>;
  /* 16b · Tuyên đếm phong bì, Duyến ở góc ngẩng nhìn ban */
  else if (has("nhin")) ng = <g><Roi who="tuyen" x={360} y={1700} s={2.35} quy e="happy" mat="mo" mieng="neutral" cui={12} dau={8} t={[400, 1450]} p={[480, 1450]} /><PhongBi x={440} y={1440} s={0.42} day /><Roi who="duyen" x={900} y={1760} s={2.5} quy e="surprised" mat="to" mieng="neutral" nhin={-6} dau={-10} t={[840, 1560]} p={[920, 1560]} /><HopKimChi x={880} y={1650} s={0.5} /></g>;
  /* 17b · lần nào nhang cũng tắt, nước cũng đen */
  else if (has("chin")) ng = <g><ChauDong x={540} y={1460} s={0.9} nuoc="den" /><Roi who="chuan" x={300} y={1700} s={2.2} quy e="sad" mat="nham" mieng="sad" cui={10} dau={10} t={[300, 1380]} p={[340, 1380]} /><Roi who="tuyen" x={800} y={1690} s={2.2} quy e="determined" mat="mo" mieng="neutral" nhin={-5} /></g>;
  /* 20 · Tuyên tự rót nước, Duyến ngồi lả, con gái nhìn qua cửa */
  else if (has("rot")) ng = <g><ChauDong x={560} y={1470} s={0.9} nuoc="trong" /><Roi who="tuyen" x={800} y={1690} s={2.3} quy e="determined" mat="mo" mieng="neutral" nhin={-6} cui={6} t={[640, 1300]} p={[720, 1270]} /><g transform="translate(660 1290) rotate(62)"><Phich x={0} y={0} s={0.55} r={0} /></g><path d="M572 1305 Q560 1390 566 1470" stroke="#DFF4FA" strokeWidth={10} opacity={0.75} fill="none" /><Roi who="duyenOmQuy" x={280} y={1690} s={2.2} quy e="sad" mat="mo" mieng="sad" cui={12} dau={14} nhin={4} /><Roi who="conLon" x={990} y={1380} s={1.6} e="sad" mat="to" mieng="sad" nhin={-6} t={[930, 1100]} p={[1050, 1150]} /></g>;
  /* 20b · chậu tự ngân khi Tuyên cầm tay vợ đưa xuống */
  else if (has("ngan")) ng = <g><Quang x={540} y={1450} r={420} k={0.7} c="#CFE8FF" /><ChauDong x={540} y={1460} s={0.95} nuoc="trong" ngan={1} /><Roi who="duyenOmQuy" x={300} y={1690} s={2.2} quy e="sad" mat="to" mieng="sad" cui={8} dau={10} nhin={5} p={[450, 1360]} /><Roi who="tuyen" x={780} y={1690} s={2.3} quy e="surprised" mat="to" mieng="surprised" nhin={-6} t={[470, 1356]} p={[700, 1400]} /></g>;
  /* 29c · nhớ lại: đêm nào chị cũng ngồi một góc, tay cầm hộp kim chỉ */
  else if (nho) ng = <g><Roi who="duyen" x={860} y={1760} s={2.6} quy e="sad" mat="mo" mieng="sad" nhin={-6} cui={10} dau={6} t={[790, 1560]} p={[920, 1560]} /><HopKimChi x={860} y={1650} s={0.6} /><ChauDong x={360} y={1480} s={0.8} nuoc="den" /></g>;
  return (
    <g>
      <g transform={tr}>
        <Gian dien tat={has("nhin") ? -1 : has("chin") ? -1 : undefined} phongBi={has("nhin")} />
        <ChieuCoi q={CHIEU} />
        {ng}
        {has("khach") && <path d="M-300 1400 H80 V2000 H-300Z M1000 1380 H1380 V2000 H1000Z" fill="#2A1A14" />}
      </g>
      {nho && <rect x={-200} y={-200} width={1480} height={2400} fill="#C8A060" opacity={0.28} />}
      <Oi k={nho ? 0.6 : 0.42} c="#0A1220" />
    </g>
  );
};

/* ---------- buồng trong ---------- */
const Buong: React.FC<{ dem: boolean }> = ({ dem }) => (
  <g>
    <Nen c={dem ? ["#3A4E66", "#4E6680", "#5E7690"] : ["#E8D8B0", "#F0E4C4", "#F6EED8"]} y={1180} />
    <path d="M-300 0 H1380 V60 H-300Z" fill="#5A3A26" stroke={L} strokeWidth={9} />
    {/* cửa sổ có nắng / trăng */}<g><R x={700} y={300} w={300} h={360} f="#7A4E2E" k={11} /><rect x={722} y={322} width={256} height={316} fill={dem ? "#0E1A3A" : "#FFF6D0"} />{[770, 830, 890, 940].map((x) => <path key={x} d={`M${x} 322 V638`} stroke="#7A4E2E" strokeWidth={12} />)}{!dem && <path d="M722 322 L978 322 L640 1500 L120 1500Z" fill="#FFF6C0" opacity={0.25} />}</g>
    {/* ảnh cưới treo, tủ gỗ, mắc áo */}<g><R x={260} y={250} w={240} h={180} f="#C8A060" k={8} /><rect x={276} y={266} width={208} height={148} fill="#F7C8D4" /><g transform="translate(345 414)"><path d="M-34 0 Q-38 -56 0 -60 Q38 -56 34 0Z" fill="#FFF" stroke={L} strokeWidth={4} /><circle cy={-78} r={24} fill="#EFCFB2" stroke={L} strokeWidth={4} /><path d="M-24 -80 Q-26 -106 0 -106 Q26 -106 24 -80 Q0 -96 -24 -80Z" fill="#2A1E26" /></g><g transform="translate(420 414)"><path d="M-36 0 Q-40 -58 0 -62 Q40 -58 36 0Z" fill="#2E3A66" stroke={L} strokeWidth={4} /><circle cy={-80} r={25} fill="#D2A27A" stroke={L} strokeWidth={4} /><path d="M-26 -84 Q-26 -110 0 -110 Q26 -110 26 -84 Q0 -96 -26 -84Z" fill="#231C20" /></g></g>
    <g><R x={-120} y={420} w={300} h={760} f="#9A5A32" k={11} /><path d="M30 430 V1176 M-114 800 H174" stroke={L} strokeWidth={8} /><circle cx={10} cy={700} r={10} fill="#F6C22E" stroke={L} strokeWidth={4} /><circle cx={50} cy={700} r={10} fill="#F6C22E" stroke={L} strokeWidth={4} /></g>
    <g><path d="M1060 260 H1300" stroke={L} strokeWidth={10} />{[[1090, "#8E6AA8"], [1180, "#8C949C"], [1260, "#E8584A"]].map(([x, c]) => <path key={x as number} d={`M${x} 262 l-46 40 v130 h92 v-130Z`} fill={c as string} stroke={L} strokeWidth={6} />)}</g>
    <rect x={-300} y={1170} width={1680} height={1000} fill={dem ? "#6A4A40" : "#B88A66"} /><path d="M-300 1170 H1380" stroke={L} strokeWidth={9} /><g stroke={dem ? "#4A3028" : "#8E6448"} strokeWidth={5} opacity={0.7}>{[0.06, 0.16, 0.32, 0.56, 0.9].map((u) => <path key={u} d={`M-300 ${1170 + u * 900} H1380`} />)}</g>
    {dem && <BongDen x={460} y={130} r={760} c="#FFC878" />}
  </g>
);
/** giường gỗ có màn trắng vén. gốc = mép trước giữa mặt giường */
const Giuong: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 760 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><path d={`M${-w / 2} -500 V160 M${w / 2} -500 V160`} stroke={L} strokeWidth={22} /><path d={`M${-w / 2} -500 V160 M${w / 2} -500 V160`} stroke="#8A5232" strokeWidth={12} /><path d={`M${-w / 2 - 10} -500 H${w / 2 + 10}`} stroke="#8A5232" strokeWidth={18} /><path d={`M${-w / 2} -490 Q${-w / 2 + 120 + Math.sin(f / 20) * 8} -200 ${-w / 2 + 40} 0`} fill="#F4F4F8" opacity={0.75} stroke="#C8C8D8" strokeWidth={4} /><path d={`M${w / 2} -490 Q${w / 2 - 120} -200 ${w / 2 - 40} 0`} fill="#F4F4F8" opacity={0.75} stroke="#C8C8D8" strokeWidth={4} /><path d={`M${-w / 2} -40 H${w / 2} V30 H${-w / 2}Z`} fill="#E8C8A0" stroke={L} strokeWidth={8} /><path d={`M${-w / 2} 30 H${w / 2} V110 H${-w / 2}Z`} fill="#8A5232" stroke={L} strokeWidth={9} /><path d={`M${-w / 2 + 30} -60 Q${-w / 2 + 120} -110 ${-w / 2 + 210} -60 V-30 H${-w / 2 + 30}Z`} fill="#F4F0E8" stroke={L} strokeWidth={6} /><path d={`M${w / 2 - 300} -50 Q${w / 2 - 150} -90 ${w / 2 - 10} -50 V-20 H${w / 2 - 300}Z`} fill="#8AC0E0" stroke={L} strokeWidth={6} /></g>; };

const Trong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Trong", variant), dem = !has("sang") && !has("say"), run = Math.sin(f * 1.2) * 2;
  return (
    <g>
      <g transform={has("gan") ? "translate(-280 -520) scale(1.5)" : undefined}>
        <Buong dem={dem} />
        {has("say") && <g><Giuong x={540} y={1300} /><g transform="rotate(-84 560 1250)"><Roi who="tuyenSay" x={560} y={1250} s={1.9} e="sad" mat="nham" mieng="neutral" t={[460, 1000]} p={[640, 1010]} /></g>{[[260, 1560, 80, 0.2], [520, 1620, -70, 0], [860, 1580, 92, 0.1], [700, 1700, 20, 0]].map(([x, y, r, m], i) => <ChaiRuou key={i} x={x} y={y} s={0.7} r={r + (i === 1 ? f * 1.5 : 0)} muc={m} />)}<Roi who="duyen" x={140} y={1820} s={2.4} e="sad" mat="mo" mieng="sad" nhin={6} t={[110, 1480]} p={[240, 1460]} /></g>}
        {has("dap") && <g><Phich x={600} y={1600} s={1.1} vo /><Roi who="tuyenSay" x={720} y={1720} s={2.4} e="angry" mat="to" mieng="angry" ng={run} t={[600, 1520]} p={[820, 1060 + Math.sin(f / 4) * 20]} /><Roi who="duyen" x={280} y={1760} s={2.35} e="surprised" mat="to" mieng="sad" nhin={6} ng={-4} t={[250, 1360]} p={[330, 1360]} /><HopKimChi x={290} y={1430} s={0.62} /><Ng who="con" x={150} y={1800} size={520} e="cry" p="scared" /></g>}
        {(has("noi") && has("sang")) && <g><Giuong x={540} y={1300} /><Roi who="tuyenSay" x={720} y={1400} s={2.0} quy e="sad" mat="nham" mieng="sad" cui={14} dau={16} t={[680, 1000]} p={[790, 990]} /><Roi who="duyen" x={330} y={1420} s={2.05} quy e="determined" mat="mo" mieng="sad" o={noi} nhin={6} t={[290, 1310]} p={[420, 1290]} /></g>}
        {has("om") && <g><Giuong x={540} y={1300} /><Roi who="duyenOmQuy" x={480} y={1400} s={2.1} quy e="sad" mat="nham" mieng="sad" ng={Math.sin(f / 3) * 2.5} cui={10 + Math.abs(Math.sin(f / 5)) * 8} dau={12} t={[430, 1150]} p={[520, 1240]} /><path d={`M520 ${1240 + len(f % 90, 20, 50, 0, 160)} l6 30`} stroke="#E8E8F0" strokeWidth={4} /><path d="M360 1240 Q480 1210 600 1250 L620 1300 H340Z" fill="#8AC0E0" stroke={L} strokeWidth={6} /></g>}
        {has("giuc") && <g><Giuong x={540} y={1300} /><Roi who="duyenOmQuy" x={400} y={1400} s={1.9} quy e="sad" mat="nham" mieng="sad" cui={12} dau={14} /><Roi who="tuyen" x={820} y={1730} s={2.4} e="determined" mat="mo" mieng="neutral" nhin={-6} t={[700, 1400]} p={[990, 1120 + Math.sin(f / 5) * 20]} /><Roi who="conLon" x={600} y={1760} s={1.95} e="sad" mat="to" mieng="sad" nhin={6} t={[720, 1400]} p={[740, 1420]} /></g>}
        {has("tran") && <g><Giuong x={540} y={1300} /><Roi who="duyenOmQuy" x={420} y={1420} s={2.15} quy e="sad" mat="nham" mieng="sad" cui={6} dau={8} /><Roi who="tuyen" x={730} y={1740} s={2.45} e="determined" mat="mo" mieng="neutral" o={noi} nhin={-6} t={[430, 880]} p={[820, 1400]} /></g>}
      </g>
      <Oi k={dem ? 0.42 : 0.24} c={dem ? "#0A1220" : "#4A3018"} />
    </g>
  );
};

/* ---------- bếp củi đêm ---------- */
const Bep: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), lua = 0.85 + 0.15 * Math.sin(f / 3) * Math.sin(f / 7);
  return (
    <g>
      <g transform={has("gan") ? "translate(-300 -560) scale(1.5)" : undefined}>
        <Nen c={["#1A1E2A", "#2A2A36", "#3A3440"]} y={1200} />
        {vach(12).map((_, i) => <path key={i} d={`M${-100 + i * 110} 0 V1200`} stroke="#22202A" strokeWidth={14} />)}
        <path d="M-300 1190 H1380 V2200 H-300Z" fill="#4A3A34" /><path d="M-300 1190 H1380" stroke={L} strokeWidth={9} />
        {/* gác bếp, rổ rá, nồi */}<path d="M-300 380 H1380" stroke="#3A2416" strokeWidth={26} />{[[120, 380], [340, 380], [880, 380]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-80 0 Q0 90 80 0Z" fill="#B88A4A" stroke={L} strokeWidth={7} /><path d="M-60 20 H60 M-40 50 H40" stroke="#8A5A26" strokeWidth={4} /></g>)}
        {/* kiềng ba chân, nồi, than */}<g transform="translate(760 1360)"><Quang x={0} y={0} r={720 * lua} k={1} c="#FF9A3A" /><path d="M-120 60 Q0 -10 120 60" fill="#2A1A14" />{vach(9).map((_, i) => <circle key={i} cx={-90 + i * 22} cy={40 + Math.sin(i) * 8} r={12} fill={i % 2 ? "#FF6A2A" : "#FFB040"} opacity={0.6 + 0.4 * Math.sin(f / 4 + i)} />)}<path d="M-100 -120 Q-110 -10 -60 10 H60 Q110 -10 100 -120Z" fill="#3A3A40" stroke={L} strokeWidth={8} /><ellipse cy={-120} rx={100} ry={24} fill="#4A4A54" stroke={L} strokeWidth={7} /><path d="M-200 70 L-60 40 M200 70 L60 40 M-180 110 L-40 70" stroke="#6A4A2A" strokeWidth={22} strokeLinecap="round" /></g>
        <g transform="translate(1000 1300)"><R x={-60} y={-180} w={120} h={180} f="#8A6A4A" k={7} /><path d="M-60 -120 H60 M-60 -60 H60" stroke="#5A3A26" strokeWidth={5} /></g>
        <Roi who="duyen" x={380} y={1700} s={2.5} quy e="sad" mat="mo" mieng="sad" nhin={4} cui={12} dau={6} t={[330, 1470]} p={[470, 1470]} />
        <HopKimChi x={400} y={1560} s={0.7} mo={!has("dong")} />
        <Roi who="duyen" x={380} y={1700} s={2.5} quy chiTay t={[300, 1500]} p={[500, 1500]} />
        <Quang x={420} y={1450} r={300} k={0.4} c="#FFB060" />
      </g>
      <Oi k={0.55} c="#0A0608" />
    </g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  chauNuocNha: { label: "Gian giữa nhà anh Tuyên đêm: ban thờ Quan áo lam sơn đỏ, chậu đồng trên chiếu cói (người vẽ sẵn)", variants: { truc: "Duyến ốm nhúng tay vào chậu, Tuyên quỳ đối diện (thêm noi = Tuyên nói)", bia: "như truc, cho ảnh bìa", lay: "Tuyên lay vai vợ (noi)", dien: "điện mới dựng, Tuyên thắp hương", khach: "khách ngồi chật, nhìn từ hiên vào", lau: "Duyến rót nước vào chậu", goc: "Tuyên trục cho khách, Duyến ngồi góc khâu", kinh: "Tuyên ngồi kinh nhắm mắt", gian: "Tuyên giận run chỉ người bảo làm trò", doan: "ông Chuẩn đưa Doãn ngồi xe lăn vào", chuan: "ông Chuẩn khóc đặt phong bì (noi)", nhin: "Tuyên cầm phong bì, nhang tắt, Duyến nhìn lên ban", chin: "nhang tắt, nước đen, ông Chuẩn cúi đầu", rot: "Tuyên tự rót nước, con gái đứng cửa", ngan: "chậu đồng tự ngân", nho: "nhớ lại: Duyến ngồi góc ôm hộp kim chỉ (ngả vàng)", noi: "người nói mấp máy theo giọng", gan: "đẩy gần", trai: "gần bên trái", phai: "gần bên phải" }, render: (v) => <Nha variant={v} /> },
  chauNuocTrong: { label: "Buồng trong nhà Tuyên: giường gỗ màn trắng, tủ, ảnh cưới (người vẽ sẵn)", variants: { say: "ngày: Tuyên say nằm dài, vỏ chai lăn", dap: "đêm: Tuyên đập phích, Duyến ôm hộp kim chỉ, con nép sau", sang: "sáng: Duyến ngồi mép giường (đi với noi)", noi: "người nói mấp máy theo giọng", om: "Duyến ốm ho, kim rơi", giuc: "con gái giục đi viện, Tuyên gạt", tran: "Tuyên đặt tay lên trán vợ", gan: "đẩy gần" }, render: (v) => <Trong variant={v} /> },
  chauNuocBep: { label: "Bếp củi đêm, Duyến ngồi một mình mở hộp kim chỉ", variants: { dem: "đêm (mặc định)", dong: "hộp đã đóng", gan: "gần" }, render: (v) => <Bep variant={v} /> },
};
