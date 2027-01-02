import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { AnhBa, BaNoi, BIN, BoGoLim, BuiQuet, ChoiDot, clamp, co, DOAN, DoiGiay, ease, FF, Gio, Giuong, GiuongHai, GiayNha, KinhRam, LINE, LOAN, MatNaTho, Nguoi, NHUNG, Quang, TiVi, TRONG, TUONG, TOAN, XANH, XANH_D, DOAN_NGU, nhatChoi } from "./BanNhaDo";
import { BAN_NHA_CAN, BanNhaCan } from "./SceneryBanNhaCan";

/* "Mẹ bán nhà chữa bệnh cho con theo lời thầy" (Hà Nam, dựng; 15/12/2026).
 * MỘT CĂN NHÀ từ đầu tới cuối: nhà ống hai tầng tường vàng kem, cửa lá xách và lan can xanh cổ vịt, số 27, chữ sơn tay "XÔI NÓNG", giàn hoa giấy,
 * gạch bông, cầu thang tay vịn xanh, chổi đót dựng sau cánh cửa bên phải. Đổi chủ thì đổi đồ, còn các dấu ấy giữ nguyên. */

type V = { variant?: string };
const S4 = { stroke: LINE, strokeWidth: 4, strokeLinejoin: "round" as const };

/* ================= NGÕ ================= */
/* cánh cửa lá xách xanh; w = bề rộng đang thấy */
const Canh: React.FC<{ x: number; y: number; w: number; h: number; phai?: boolean }> = ({ x, y, w, h, phai }) => (
  <g transform={`translate(${x} ${y})${phai ? " scale(-1 1)" : ""}`} {...S4}>
    <rect width={w} height={h} fill={XANH} />
    {[0, 1].map((k) => (
      <g key={k}>
        <rect x={w * 0.14} y={h * (k ? 0.56 : 0.06)} width={w * 0.72} height={h * (k ? 0.38 : 0.44)} fill={XANH_D} strokeWidth={3} />
        {Array.from({ length: k ? 8 : 10 }).map((_, i) => <path key={i} d={`M${w * 0.16} ${h * (k ? 0.58 : 0.08) + 12 + i * h * 0.043} H${w * 0.84}`} stroke="#4FA3A6" strokeWidth={6} />)}
      </g>
    ))}
    <circle cx={w * 0.92} cy={h * 0.53} r={Math.min(7, w * 0.07)} fill="#E3B457" strokeWidth={2.5} />
  </g>
);
const HoaGiay: React.FC<{ pts: [number, number, number][] }> = ({ pts }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {pts.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 26 + i) * 3})`}>
          <circle r={r} fill={i % 3 ? "#4E8A4A" : "#3C7440"} />
          {[0, 1, 2, 3, 4].map((k) => { const a = k * 1.3 + i; return <path key={k} d="M0 -11 L10 6 L-10 6Z" transform={`translate(${Math.cos(a) * r * 0.75} ${Math.sin(a) * r * 0.7}) rotate(${k * 40 + i * 20})`} fill={k % 2 ? "#E8478C" : "#F27FB0"} stroke="#A82A62" strokeWidth={1.6} />; })}
        </g>
      ))}
    </g>
  );
};
const CuaSoSang: React.FC<{ x: number; y: number; w: number; h: number; luc?: number; toi?: boolean }> = ({ x, y, w, h, luc, toi }) => {
  const f = useCurrentFrame();
  const a = luc == null ? 0 : f >= luc ? (f < luc + 5 && f % 2 ? 0.4 : 1) : 0;
  return (
    <g {...S4}>
      <rect x={x} y={y} width={w} height={h} fill={toi ? "#4A5568" : "#8FB0BE"} />
      {a > 0 && <rect x={x} y={y} width={w} height={h} fill="#FFE08A" opacity={a} stroke="none" />}
      <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h * 0.42} H${x + w}`} fill="none" />
    </g>
  );
};

export const BanNhaNgo: React.FC<V> = ({ variant }) => {
  const h = co(variant), f = useCurrentFrame();
  const dem = h("dem"), som = h("som");
  const toi = dem || som;
  let mo = h("mo") ? 1 : h("he") ? 0.3 : 0;
  if (h("khep")) mo = 1 - ease(f, 14, 46);
  if (h("moRa")) mo = ease(f, 0, 16);
  if (h("khepSau")) mo = 1 - ease(f, KHEP_SAU, KHEP_SAU + 26);
  const cw = 182 * (1 - mo * 0.8);
  const zoom = h("gan") ? "translate(540 1060) scale(1.5) translate(-510 -1120)" : h("ganVua") ? "translate(540 1000) scale(1.22) translate(-520 -1010)" : undefined;
  const bat = h("bat");
  const t = h("troi") ? ease(f, 6, 66) : 1;
  return (
    <g>
      <defs>
        <linearGradient id="bnTroi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={h("chieu") ? "#F0A45A" : "#8CC4DE"} /><stop offset="100%" stopColor={h("chieu") ? "#F8D69A" : "#D8ECEC"} /></linearGradient>
        <linearGradient id="bnDuong" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#A9A39A" /><stop offset="100%" stopColor="#7F7A76" /></linearGradient>
        <linearGradient id="bnTrongCua" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={h("ba") || h("am") || toi ? "#F2B04E" : "#8A6A46"} /><stop offset="100%" stopColor={h("ba") || h("am") || toi ? "#B8642A" : "#5E4430"} /></linearGradient>
      </defs>
      <g transform={zoom}>
        <rect x={-200} width={W + 400} height={1340} fill="url(#bnTroi)" />
        {/* dãy nhà xa trong ngõ */}
        <path d="M-200 620 H120 V420 H230 V1310 H-200Z M830 520 H960 V330 H1300 V1310 H830Z" fill="#B9B2A6" />
        {/* nhà trái: tường xi măng, cửa cuốn, biển sửa xe */}
        <g {...S4}>
          <rect x={-160} y={300} width={356} height={1010} fill="#A7B0B4" />
          <rect x={-170} y={272} width={376} height={36} fill="#8A9296" />
          <rect x={-130} y={860} width={290} height={450} fill="#8E98A2" />
          {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M-130 ${895 + i * 38} H160`} stroke="#6C7680" strokeWidth={4} />)}
          <rect x={-140} y={770} width={310} height={76} fill="#2C5FA0" /><text x={62} y={822} textAnchor="middle" fontSize={40} fontWeight={900} fontFamily={FF} fill="#FFF" stroke="none">SỬA XE</text>
        </g>
        <CuaSoSang x={20} y={440} w={130} h={180} luc={bat ? 12 : undefined} toi={toi} />
        {/* nhà phải: tường hồng, cửa sổ song sắt, dây phơi */}
        <g {...S4}>
          <rect x={896} y={230} width={380} height={1080} fill="#D9A096" />
          <rect x={884} y={200} width={400} height={38} fill="#B87A70" />
          <rect x={940} y={900} width={300} height={410} fill="#7A5A44" /><path d="M1016 900 V1310 M940 1040 H1240" />
        </g>
        <CuaSoSang x={930} y={340} w={124} h={170} luc={bat ? 24 : undefined} toi={toi} />
        <CuaSoSang x={930} y={620} w={124} h={160} luc={bat ? 37 : undefined} toi={toi} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${946 + i * 24} 620 V780`} stroke="#4A4A52" strokeWidth={5} />)}

        {/* ===== CĂN NHÀ ===== */}
        <g {...S4}>
          <rect x={560} y={96} width={150} height={96} rx={44} fill="#C9D2D8" /><path d="M580 192 V222 M690 192 V222 M596 100 V188 M674 100 V188" strokeWidth={3} />
          <rect x={206} y={214} width={668} height={1096} fill={TUONG} />
          <rect x={190} y={206} width={700} height={44} fill="#F6E3B4" />
          <path d="M190 262 H890" stroke="#C89A4A" strokeWidth={8} />
        </g>
        {/* vệt ố, mảng vữa tróc */}
        <path d="M230 260 q10 120 -4 230 M852 262 q-14 160 4 300" stroke="#B98F48" strokeWidth={12} opacity={0.35} fill="none" />
        <path d="M222 1130 q40 -24 62 10 q24 8 20 60 q-30 30 -84 14Z" fill="#C9B18A" stroke="#A88650" strokeWidth={3} />
        {/* tầng hai */}
        <g transform="translate(292 392)"><rect x={-8} y={-10} width={196} height={360} fill="#F6E3B4" {...S4} /><Canh x={0} y={0} w={90} h={350} /><Canh x={180} y={0} w={90} h={350} phai /></g>
        <g>
          <rect x={556} y={384} width={236} height={262} fill="#F6E3B4" {...S4} />
          <rect x={572} y={400} width={204} height={230} fill={h("bongSo") ? "#F6C878" : toi ? "#39424F" : "#6E8E98"} {...S4} />
          {bat && <rect x={572} y={400} width={204} height={230} fill="#000" opacity={0.1} />}
          {[572, 776].map((x, i) => <g key={x}><path d={`M${x} 400 H${x + (i ? -66 : 66)} Q${x + (i ? -34 : 34)} 520 ${x + (i ? -52 : 52)} 630 H${x}Z`} fill="#F3B9BE" opacity={0.95} {...S4} strokeWidth={3} />{[0, 1, 2, 3].map((k) => <circle key={k} cx={x + (i ? -1 : 1) * (18 + (k % 2) * 18)} cy={436 + k * 50} r={8} fill="#D8586E" />)}</g>)}
          {h("bongSo") && <g><clipPath id="bnKinh"><rect x={574} y={402} width={200} height={226} /></clipPath><g clipPath="url(#bnKinh)"><path d="M572 400 H776 V630 H572Z" fill="#F9D79A" opacity={0.85} />{[590, 616, 642, 700, 728, 756].map((x) => <path key={x} d={`M${x} 400 q8 110 -4 232`} stroke="#E2A860" strokeWidth={6} opacity={0.55} fill="none" />)}<g opacity={0.88}><BaNoi x={704 + Math.sin(f / 26) * 5} y={690} s={0.84} bong khongChoi trai /></g></g></g>}
          {!h("bongSo") && <path d="M674 400 V630" {...S4} />}
          <g transform="translate(556 384)"><Canh x={-74} y={8} w={70} h={246} /><Canh x={310} y={8} w={70} h={246} phai /></g>
        </g>
        {/* ban công */}
        <g {...S4}>
          <rect x={186} y={744} width={708} height={40} fill="#F6E3B4" />
          <path d="M196 622 H884" stroke={LINE} strokeWidth={18} /><path d="M196 622 H884" stroke={XANH} strokeWidth={11} />
          {Array.from({ length: 12 }).map((_, i) => <g key={i} transform={`translate(${202 + i * 61.5} 632)`} fill="none" stroke={XANH_D} strokeWidth={6}><path d="M0 0 V112" />{i < 11 && <path d="M30 4 Q58 30 30 56 Q2 82 30 108 M30 4 Q2 30 30 56 Q58 82 30 108" stroke={XANH} strokeWidth={5} />}</g>)}
        </g>
        {/* tầng một: gạch thông gió, cửa */}
        <g {...S4}>
          {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={326 + i * 61.6} y={802} width={61.6} height={48} fill="#E2C48A" /><circle cx={357 + i * 61.6} cy={826} r={13} fill={toi && mo < 0.05 ? "#4A3A30" : "#7A5A3A"} /></g>)}
          <rect x={310} y={852} width={400} height={446} fill="#F6E3B4" />
          <rect x={328} y={868} width={364} height={430} fill="url(#bnTrongCua)" />
          {/* thấy lờ mờ cầu thang bên trong */}
          <clipPath id="bnCua"><rect x={328} y={868} width={364} height={430} /></clipPath>
          <g clipPath="url(#bnCua)" stroke="none">
            {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={560 + i * 26} y={1230 - i * 46} width={200} height={300} fill={i % 2 ? "#6E3E22" : "#8A5230"} opacity={0.55} />)}
            <path d="M548 1298 V1170 L700 900" stroke={XANH_D} strokeWidth={9} fill="none" opacity={0.8} />
            <path d="M328 1250 H692 V1298 H328Z" fill="#D9C08A" opacity={0.5} />
            {h("ba") && <Quang id="bnCuaQ" x={510} y={1110} r={300} k={0.9} />}
          </g>
          {h("ba") && <g style={toi ? { filter: "brightness(1.45) saturate(1.15)" } : undefined}><BaNoi x={500} y={1296} s={0.92} ma={!h("song")} id="bnCuaBa" go={h("baGo") ? 10 : undefined} noi={h("noi") && (!h("khepSau") || (f > 39 && f < 160))} mat={h("song") ? "hien" : "nghiem"} trai={!h("phai")} /></g>}
          <Canh x={328} y={868} w={cw} h={430} /><Canh x={692} y={868} w={cw} h={430} phai />
          {h("khoa") && <g><rect x={494} y={1084} width={32} height={30} rx={5} fill="#E3B457" /><path d="M500 1084 v-12 q10 -14 20 0 v12" fill="none" strokeWidth={6} /></g>}
          <rect x={296} y={1298} width={428} height={30} fill="#B7B2AA" />
        </g>
        {/* số nhà, chữ sơn tay, công tơ */}
        <g>
          <rect x={730} y={880} width={84} height={58} rx={6} fill="#1F4FA0" {...S4} /><text x={772} y={923} textAnchor="middle" fontSize={40} fontWeight={900} fontFamily={FF} fill="#FFF">27</text>
          <g fontFamily={FF} fontWeight={900} fill="#B8382C" opacity={h("moi") ? 0.5 : 0.85} textAnchor="middle"><text x={256} y={940} fontSize={40}>XÔI</text><text x={256} y={984} fontSize={28}>NÓNG</text></g>
          <path d="M222 1002 q34 12 68 0" stroke="#B8382C" strokeWidth={5} fill="none" opacity={0.7} />
        </g>
        {h("toRoi") && <g transform="translate(766 1070) rotate(-3)"><rect x={-74} y={-96} width={148} height={184} fill="#FFF3A8" {...S4} /><g fontFamily={FF} fontWeight={900} textAnchor="middle" fill="#C0201C"><text y={-48} fontSize={30}>BÁN</text><text y={-12} fontSize={30}>NHÀ</text><text y={28} fontSize={36}>GẤP</text></g><path d="M-48 52 H48 M-40 68 H40" stroke="#4A4048" strokeWidth={5} /></g>}
        {/* giàn hoa giấy: chậu, thân leo lên ban công */}
        <g {...S4}><path d="M812 1312 L824 1236 H882 L894 1312Z" fill="#B8653A" /><path d="M852 1240 Q838 1080 866 960 Q884 860 862 770" fill="none" stroke="#6A4A30" strokeWidth={11} /></g>
        <HoaGiay pts={[[866, 1000, 26], [850, 900, 30], [872, 800, 38], [846, 730, 44], [890, 690, 42], [800, 700, 34], [754, 724, 28], [890, 606, 32], [858, 640, 30], [716, 744, 20]]} />
        {h("moi") && (
          // nhà đổi chủ: dây đèn nhấp nháy quanh cửa, hai đèn lồng to, gương bát quái
          <g>
            {Array.from({ length: 34 }).map((_, i) => { const p = i < 11 ? [312, 1290 - i * 40] : i < 23 ? [312 + (i - 11) * 36, 850] : [708, 850 + (i - 23) * 40]; return <circle key={i} cx={p[0]} cy={p[1]} r={9} fill={["#FF4A4A", "#FFD84A", "#4AE08A"][(i + Math.floor(f / 9)) % 3]} stroke={LINE} strokeWidth={2} />; })}
            {(h("tho") ? [284] : [284, 736]).map((x) => <g key={x} transform={`translate(${x} 812)`} {...S4}><path d="M0 -28 V0" /><ellipse cy={42} rx={40} ry={42} fill="#D8281E" /><path d="M-20 4 Q-30 42 -20 80 M20 4 Q30 42 20 80 M0 0 V84" stroke="#F6C23A" fill="none" /><rect x={-20} y={-6} width={40} height={12} fill="#F6C23A" /><path d="M-10 86 V118 M0 86 V126 M10 86 V118" stroke="#F6C23A" strokeWidth={5} /></g>)}
            <g transform="translate(510 712)" {...S4}><path d="M0 -44 L31 -31 L44 0 L31 31 L0 44 L-31 31 L-44 0 L-31 -31Z" fill="#D8281E" /><circle r={25} fill="#CDE6F0" /><path d="M-14 8 L10 -14" stroke="#FFF" strokeWidth={5} /></g>
          </g>
        )}
        {h("tho") && (
          // thợ trên thang treo chiếc đèn lồng thứ hai
          <g>
            <g {...S4} fill="none"><path d="M690 1330 L742 800 M784 1330 L790 800" strokeWidth={13} /><path d="M690 1330 L742 800 M784 1330 L790 800" stroke="#C8A060" strokeWidth={7} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${698 + i * 7} ${1260 - i * 70} H${784}`} stroke="#C8A060" strokeWidth={9} />)}</g>
            <Nguoi l={{ hair: "short", hairColor: "#1F1A24", shirt: "#E07A2A", pants: "#3A4A6A", skin: "#B98A62" }} x={740} y={1130} size={350} p="wave" back />
            <g transform={`translate(${812 + Math.sin(f / 14) * 5} 838)`} {...S4}><ellipse rx={34} ry={36} fill="#D8281E" /><path d="M-16 -32 Q-24 0 -16 32 M16 -32 Q24 0 16 32" stroke="#F6C23A" fill="none" /></g>
          </g>
        )}

        {/* cột điện, dây */}
        <g fill="none" stroke="#2A2630">
          {[[130, 176], [158, 214], [186, 150], [120, 244]].map(([a, b], i) => <path key={i} d={`M-200 ${a} Q400 ${b + 70} 1280 ${a - 30}`} strokeWidth={i % 2 ? 5 : 3.5} />)}
        </g>
        {/* mặt ngõ */}
        <path d="M-200 1310 H1280 V2300 H-200Z" fill="url(#bnDuong)" />
        <path d="M-200 1310 H1280" {...S4} />
        <path d="M-200 1330 H296 M724 1330 H1280" stroke="#6E6A66" strokeWidth={14} />
        {[[0, 1500, 1080], [-60, 1690, 1200]].map(([a, b, c], i) => <path key={i} d={`M${a} ${b} H${c}`} stroke="#6E6964" strokeWidth={4} opacity={0.7} />)}
        <path d="M420 1330 L300 1920 M640 1330 L820 1920 M180 1500 l60 34 -20 40 70 46 M880 1580 l-50 30 24 60" stroke="#6E6964" strokeWidth={4} fill="none" opacity={0.6} />
        <g transform="translate(900 1466)"><rect x={-66} y={-22} width={132} height={44} rx={6} fill="#5A5654" {...S4} />{[-40, -20, 0, 20, 40].map((x) => <path key={x} d={`M${x} -14 V14`} stroke="#2A2628" strokeWidth={7} />)}</g>
        {h("xeMay") && <g transform="translate(96 1500) scale(1.1)" {...S4}><circle cx={-70} r={38} fill="#2A2830" /><circle cx={80} r={38} fill="#2A2830" /><path d="M-80 -30 Q-40 -70 10 -60 L40 -20 L70 -90 L96 -96 L84 -20 L30 0 L-40 0Z" fill="#B8242C" /><path d="M-76 -62 Q-30 -84 14 -66 L8 -52 H-70Z" fill="#2A2028" /></g>}

        {/* ---- gánh xôi của bà lúc sáng sớm ---- */}
        {h("xoi") && (
          <g>
            <g {...S4}>
              <path d="M548 1400 H748 L738 1500 H558Z" fill="#B98A52" /><path d="M560 1440 H736" strokeWidth={3} />
              <path d="M572 1400 Q560 1300 648 1296 Q736 1300 724 1400Z" fill="#C9CED2" /><rect x={580} y={1276} width={136} height={30} rx={8} fill="#E3C78A" /><path d="M612 1278 Q648 1236 684 1278Z" fill="#D8AE74" />
              <path d="M764 1500 V1440 H860 V1500 M760 1440 H868" fill="none" strokeWidth={9} /><path d="M776 1436 q36 -50 78 0Z" fill="#F6EFD8" /><path d="M780 1424 q30 -30 66 0" stroke="#5FA348" strokeWidth={9} fill="none" />
            </g>
            {[0, 1, 2, 3].map((i) => { const u = ((f + i * 24) % 96) / 96; return <path key={i} d={`M${620 + i * 20} ${1262 - u * 190} q16 -24 0 -46 q-16 -24 0 -44`} stroke="#FFF" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.5 * Math.sin(u * Math.PI)} />; })}
            <BaNoi x={430} y={1500} s={1.02} khongChoi id="bnX" />
          </g>
        )}
      </g>

      {toi && <Gio c={dem ? "#6474B4" : "#95A3CE"} />}
      {h("chieu") && <Gio c="#FFD9A8" k={0.5} />}
      <g transform={zoom}>
        {/* đèn đường và ánh hắt từ cửa */}
        {dem && <g><path d="M960 0 V330 Q960 300 900 300" stroke="#1A1A26" strokeWidth={12} fill="none" /><path d="M868 292 H916 L924 316 H860Z" fill="#FFE9B0" stroke={LINE} strokeWidth={3} /><Quang id="bnDen" x={892} y={330} r={430} k={0.75} /><Quang id="bnDen2" x={700} y={1600} r={520} k={0.42} dep={0.4} /></g>}
        {toi && mo > 0.04 && <g opacity={mo}><defs><linearGradient id="bnVet" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFC470" stopOpacity={0.42} /><stop offset="100%" stopColor="#FFC470" stopOpacity={0} /></linearGradient></defs><Quang id="bnHat" x={510} y={1110} r={360} c="#FFB95A" k={h("ba") ? 0.4 : 0.8} /><path d="M330 1330 H690 L860 1860 H160Z" fill="url(#bnVet)" style={{ mixBlendMode: "screen" }} /></g>}
        {h("bongSo") && <Quang id="bnSo" x={674} y={515} r={260} c="#FFC46A" k={0.7} />}
        {h("xoi") && <Quang id="bnXoi" x={600} y={1300} r={420} c="#FFC46A" k={0.7} />}
        {bat && [[85, 530, 12], [992, 425, 24], [992, 700, 37]].map(([x, y, t0]) => f >= t0 && <Quang key={x + y} id={`bnB${x}${y}`} x={x} y={y} r={300} c="#FFE08A" k={0.75} />)}
        {h("moi") && toi && <Quang id="bnLed" x={510} y={1000} r={460} c="#FF8A5A" k={0.5} />}
      </g>

      {/* ---- đồ nằm giữa ngõ (vẽ sau lớp giờ để nổi, tự nhuộm) ---- */}
      <g style={{ filter: dem ? "brightness(0.82) saturate(0.9)" : som ? "brightness(0.94)" : undefined }}>
        {h("dep") && [["da", 250], ["caoGot", 400], ["theThao", 550], ["le", 700], ["boot", 850]].map(([k, x]) => <DoiGiay key={k} k={k as "da"} x={x as number} y={1500} s={0.82} />)}
        {h("do1") && (
          <g>
            <TiVi x={770} y={1560} s={0.95} />
            <g {...S4}>
              {["#D8586E", "#F4F1EA", "#7FA6D8", "#B0287A", "#F3C23A"].map((c, i) => <g key={c}><path d={`M${130 + (i % 2) * 10} ${1600 - i * 34} h220 q14 16 0 34 h-220 q-14 -16 0 -34Z`} fill={c} /><path d={`M${240 + (i % 2) * 10} ${1600 - i * 34} v34`} strokeWidth={2.5} /></g>)}
              <path d="M410 1560 H560 L546 1640 H424Z" fill="#B9C2C8" /><path d="M396 1574 h-22 M574 1574 h22" strokeWidth={10} /><rect x={404} y={1544} width={162} height={20} rx={8} fill="#D5DCE0" /><circle cx={485} cy={1536} r={9} fill="#2A2028" />
              <ellipse cx={520} cy={1730} rx={110} ry={34} fill="#3A3A42" /><ellipse cx={520} cy={1722} rx={86} ry={22} fill="#5A5A64" /><path d="M628 1722 L760 1700" strokeWidth={20} /><path d="M628 1722 L760 1700" stroke="#7A3B22" strokeWidth={12} />
              {[0, 1, 2].map((i) => <path key={i} d={`M${170 + i * 8} ${1740 - i * 22} q60 22 120 0 l-14 24 h-92Z`} fill="#F4F6F8" />)}
            </g>
          </g>
        )}
        {h("do2") && <BoGoLim x={540} y={1670} s={1.12} />}
        {h("giuong") && (
          <g transform={h("xa") ? "translate(520 1640) scale(0.82) translate(-520 -1640)" : undefined}>
            {h("mot") ? (
              <Giuong x={520} y={1770} s={1.12} id="bnG1" trum><Nguoi l={{ ...DOAN_NGU, tham: true }} x={-120} y={-124} size={480} e="surprised" p="sit" seed={1} talk={f > 12 && f < THOAI_1} /></Giuong>
            ) : (
              <GiuongHai x={520} y={1770} s={1.12} id="bnG2" />
            )}
          </g>
        )}
        {h("troi") && <g opacity={interpolate(f, [4, 12], [0, 1], clamp)}><GiuongHai x={510 + Math.sin(f / 20) * 6} y={interpolate(t, [0, 1], [1300, 1770])} s={interpolate(t, [0, 1], [0.48, 1.12])} id="bnG3" nghieng={Math.sin(f / 16) * 0.8} /></g>}
        {h("giay") && [[170, 1640, -24, "NHÀ SỐ 8", 0.42], [880, 1700, 18, "NHÀ SỐ 15", 0.46], [270, 1840, 12, "NHÀ SỐ 3", 0.5], [760, 1860, -12, "NHÀ SỐ 41", 0.5], [60, 1780, 34, "NHÀ SỐ 27", 0.44]].map(([x, y, r, ten, s]) => <GiayNha key={ten as string} x={x as number} y={y as number} r={r as number} s={s as number} ten={ten as string} gia="BÁN GẤP" ngay="49 NGÀY" />)}
      </g>
      {(som || h("nang")) && <g opacity={0.5}>{[0, 1, 2].map((i) => <ellipse key={i} cx={((f * (0.5 + i * 0.2) + i * 480) % 1700) - 300} cy={1360 + i * 90} rx={420} ry={46} fill="#FFF" opacity={som ? 0.16 : 0.05} />)}</g>}
    </g>
  );
};
/* khung cửa khép ở cảnh bà nội gõ chổi; khung hết câu gọi ở cảnh 1 (chỉnh theo src/timings.json) */
export const KHEP_SAU = 168;
const THOAI_1 = 96;

/* ================= TRONG NHÀ, TẦNG MỘT ================= */
/* gạch bông phối cảnh */
const GachBong: React.FC<{ y0: number; vp?: number; cot?: number }> = ({ y0, vp = y0 - 620, cot = 150 }) => {
  const rows = [0]; for (let i = 0, d = 42; rows[rows.length - 1] < H - y0 + 40; i++, d *= 1.24) rows.push(rows[rows.length - 1] + d);
  const X = (j: number, y: number) => 540 + j * cot * ((y - vp) / (y0 - vp));
  return (
    <g>
      <rect x={-200} y={y0} width={W + 400} height={H - y0 + 200} fill="#E9DDBB" />
      {rows.slice(0, -1).map((r, i) => {
        const a = y0 + r, b = y0 + rows[i + 1], m = (a + b) / 2;
        return Array.from({ length: 12 }).map((_, k) => {
          const j = k - 6;
          const cx = (X(j, m) + X(j + 1, m)) / 2, w = X(j + 1, m) - X(j, m), hh = b - a;
          return (
            <g key={`${i}-${k}`}>
              <path d={`M${X(j, a)} ${a} L${X(j + 1, a)} ${a} L${X(j + 1, b)} ${b} L${X(j, b)} ${b}Z`} fill={(i + k) % 2 ? "#EFE5C8" : "#CFE0D6"} stroke="#B7A67E" strokeWidth={2} />
              <path d={`M${cx} ${m - hh * 0.36} L${cx + w * 0.34} ${m} L${cx} ${m + hh * 0.36} L${cx - w * 0.34} ${m}Z`} fill={(i + k) % 2 ? "#B65A3C" : "#3E8A8C"} opacity={0.8} />
              <ellipse cx={cx} cy={m} rx={w * 0.1} ry={hh * 0.12} fill="#F4E7C0" />
            </g>
          );
        });
      })}
    </g>
  );
};
const BanTho: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-120 22 L-96 70 M120 22 L96 70" {...S4} strokeWidth={9} />
      <rect x={-138} y={0} width={276} height={24} fill="#7A3B22" {...S4} /><path d="M-128 24 H128 L118 44 H-118Z" fill="#B8322C" {...S4} strokeWidth={3} />
      <AnhBa x={0} y={-2} />
      {[-92, 92].map((a, i) => <g key={a} {...S4} strokeWidth={3}><path d={`M${a - 12} 0 L${a - 6} -34 H${a + 6} L${a + 12} 0Z`} fill="#E3B457" /><ellipse cx={a} cy={-48} rx={10} ry={15} fill={Math.sin(f / 5 + i) > -0.6 ? "#FF6A4A" : "#E8503A"} /></g>)}
      <path d="M-16 0 Q-22 -26 0 -27 Q22 -26 16 0Z" fill="#F4F6F8" {...S4} strokeWidth={3} transform="translate(44 0)" />
      {[38, 44, 50].map((a, i) => <path key={a} d={`M${a} -26 L${a + (i - 1) * 4} -66`} stroke="#B8322C" strokeWidth={3} />)}
      {[0, 1].map((i) => <path key={i} d={`M${44 + i * 5} -68 q${Math.sin(f / 15 + i) * 14} -34 0 -70 q-12 -30 4 -60`} stroke="#FFF" strokeWidth={5} opacity={0.25} fill="none" />)}
    </g>
  );
};
const Quat: React.FC<{ x: number; y: number }> = ({ x, y }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y})`}><path d="M0 -200 V0" {...S4} strokeWidth={7} /><g transform={`scale(1 0.2) rotate(${f * 14})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 -14 L170 -26 V22 L0 12Z" fill="#D8D2C0" {...S4} transform={`rotate(${a})`} />)}</g><ellipse rx={26} ry={16} fill="#B9B29E" {...S4} /></g>; };

export const BanNhaGian: React.FC<V> = ({ variant }) => {
  const h = co(variant), f = useCurrentFrame();
  const dem = h("dem"), som = h("som"), toi = dem || som;
  const moi = h("moi"), trong = h("trong");
  const cuaDong = (toi || moi) && !h("cuaMo");
  const YS = 1330, n = nhatChoi(f);
  const bx = h("troi") ? interpolate(ease(f, 0, 100), [0, 1], [860, 250]) : 0;
  const nghiengChoi = h("choiNghieng") ? 7 * ease(f, 26, 60) + Math.sin(f / 9) * 2 * ease(f, 26, 60) : h("choiDua") ? Math.sin(f / 12) * 5 : 0;
  return (
    <g>
      <defs><linearGradient id="bnTg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={TRONG} /><stop offset="100%" stopColor="#E0CDA0" /></linearGradient></defs>
      <rect x={-200} y={-100} width={W + 400} height={YS + 110} fill="url(#bnTg)" />
      <rect x={-200} y={-100} width={W + 400} height={230} fill="#D8C79C" /><path d="M-200 130 H1280" {...S4} />
      {[60, 330, 600, 870].map((x) => <rect key={x} x={x} y={-100} width={56} height={216} fill="#B89A66" {...S4} strokeWidth={3} />)}
      {/* chân tường xanh */}
      <rect x={-200} y={1080} width={W + 400} height={250} fill="#8CC0B8" /><path d="M-200 1080 H1280" stroke={XANH_D} strokeWidth={8} />
      <path d="M430 300 q30 40 10 90 M170 190 q-20 50 10 80" stroke="#C9B078" strokeWidth={5} fill="none" opacity={0.6} />
      <Quat x={410} y={250} />

      {/* CỬA RA NGÕ: lỗ cửa, thấy ngõ; hai cánh mở vào trong */}
      <g {...S4}>
        <rect x={104} y={664} width={318} height={668} fill="#F6E3B4" />
        <rect x={124} y={684} width={278} height={648} fill={h("nang") ? "#FFF3CC" : "#BFD8DA"} />
        <clipPath id="bnLo"><rect x={124} y={684} width={278} height={648} /></clipPath>
        <g clipPath="url(#bnLo)">
          <rect x={100} y={684} width={330} height={440} fill="#D9A096" /><rect x={150} y={780} width={90} height={130} fill="#8FB0BE" /><rect x={280} y={860} width={140} height={300} fill="#7A5A44" />
          <path d="M100 1150 H430 V1340 H100Z" fill="#A9A39A" />
          <HoaGiay pts={[[390, 700, 34], [350, 690, 24], [404, 760, 26]]} />
          {h("nguoiCua") && <g stroke="none"><Nguoi l={{ ...NHUNG, shirt: "#6E7A8E" }} x={263} y={1326} size={560} e="cry" p="hug" talk={f > 5 && f < 178} /></g>}
        </g>
        <rect x={108} y={1326} width={310} height={18} fill="#B7B2AA" />
      </g>
      {cuaDong ? (
        <g><Canh x={124} y={684} w={139} h={648} /><Canh x={402} y={684} w={139} h={648} phai /><g {...S4}><rect x={180} y={990} width={170} height={22} rx={6} fill="#7A4A2A" /></g></g>
      ) : (
        <g><g transform="translate(104 0) skewY(-9)"><Canh x={-92} y={688} w={92} h={668} /></g><g transform="translate(422 0) skewY(9)"><Canh x={0} y={610} w={92} h={668} /></g></g>
      )}
      {/* CHỔI ĐÓT dựng sau cánh cửa phải */}
      {!h("khongChoi") && !h("quet") && !h("troi") && <g transform={`rotate(${nghiengChoi} 556 1336)`}><ellipse cx={560} cy={1340} rx={56} ry={9} fill="#000" opacity={0.2} /><ChoiDot x={532} y={1086} s={0.85} r={-6} lat={h("lat")} /></g>}

      {/* tường giữa: ban thờ, đồng hồ, lịch */}
      {!trong && !moi && !h("xua") && <BanTho x={614} y={560} />}
      {trong && !h("ve") && <g><rect x={556} y={408} width={116} height={150} fill="#FBF1D4" /><rect x={476} y={560} width={276} height={24} fill="#FBF1D4" /><circle cx={614} cy={396} r={5} fill={LINE} /></g>}
      {!trong && !moi && <g {...S4}><rect x={206} y={420} width={110} height={142} fill="#FFF" /><rect x={206} y={420} width={110} height={42} fill="#C8322A" /><text x={261} y={530} textAnchor="middle" fontSize={56} fontWeight={900} fontFamily={FF} fill="#26202C" stroke="none">{h("xua") ? "6" : "19"}</text></g>}
      {h("xua") && <g {...S4}><rect x={520} y={420} width={190} height={140} fill="#FFF8E2" /><path d="M540 540 l40 -60 30 34 26 -44 46 70Z" fill="#8FBF7A" /><circle cx={676} cy={452} r={13} fill="#F6C23A" /></g>}
      {moi && (
        <g>
          <g {...S4}><rect x={456} y={392} width={320} height={196} fill="#C8922E" /><rect x={474} y={410} width={284} height={160} fill="#2E6A8E" /><path d="M474 530 q36 -20 71 0 t71 0 t71 0 t71 0 V570 H474Z" fill="#4E9AC0" /><path d="M560 528 H676 L654 552 H580Z" fill="#8A4A22" /><path d="M616 526 V426 Q672 460 666 518 H622 M610 440 Q570 474 572 518 H610Z" fill="#F6D36A" /></g>
          <g {...S4}><rect x={478} y={872} width={256} height={26} fill="#7A3B22" /></g><TiVi x={606} y={872} s={0.8} />
          <g {...S4}><rect x={196} y={430} width={136} height={170} fill="#C0201C" /><text x={264} y={546} textAnchor="middle" fontSize={54} fontWeight={900} fontFamily={FF} fill="#FFD84A" stroke="none">LỘC</text></g>
        </g>
      )}

      {/* CẦU THANG bên phải, tay vịn xanh */}
      <g {...S4}>
        <path d="M900 300 H1290 V860 H900Z" fill="#6E5A44" /><path d="M900 300 H1290" strokeWidth={10} />
        <path d="M600 1332 V1256 H664 V1180 H728 V1104 H792 V1028 H856 V952 H920 V876 H984 V800 H1048 V724 H1290 V1332Z" fill="#E7D3A2" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <g key={i}><rect x={592 + i * 64} y={1250 - i * 76} width={i === 7 ? 260 : 76} height={17} fill="#A2522C" /><path d={`M${600 + i * 64} ${1267 - i * 76} v59`} strokeWidth={3} /></g>)}
        <path d="M900 1332 V1060 H1060 V1332Z" fill={XANH} /><circle cx={924} cy={1206} r={8} fill="#E3B457" /><path d="M916 1080 H1044 V1190 H916Z M916 1216 H1044 V1316 H916Z" fill={XANH_D} strokeWidth={3} />
      </g>
      {h("xua") && <g {...S4}><path d="M760 1332 L768 1250 H868 L876 1332Z" fill="#C9CED2" /><rect x={764} y={1226} width={108} height={28} rx={8} fill="#E3C78A" /></g>}
      <g {...S4}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${634 + i * 64} ${1248 - i * 76} V${1104 - i * 76}`} stroke={LINE} strokeWidth={13} />)}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${634 + i * 64} ${1248 - i * 76} V${1104 - i * 76}`} stroke={XANH} strokeWidth={7} />)}
        <path d="M590 1150 L1120 520" stroke={LINE} strokeWidth={27} strokeLinecap="round" /><path d="M590 1150 L1120 520" stroke={XANH} strokeWidth={18} strokeLinecap="round" />
        <rect x={570} y={1136} width={40} height={196} rx={6} fill={XANH} /><circle cx={590} cy={1120} r={26} fill={XANH} />
      </g>
      <GachBong y0={YS} />
      <path d="M-200 1330 H1280" stroke={LINE} strokeWidth={4} />
      {h("nang") && <path d="M130 1334 H398 L640 1920 H150Z" fill="#FFF0B8" opacity={0.45} />}
      {!toi && !h("nang") && <path d="M130 1334 H398 L600 1860 H140Z" fill="#FFF6D8" opacity={0.28} />}

      {/* đồ đạc */}
      {!trong && !moi && !h("xua") && !h("thoang") && (
        <g {...S4}>
          <ellipse cx={200} cy={1668} rx={190} ry={22} fill="#000" opacity={0.2} stroke="none" />
          <path d="M30 1480 H360 L380 1516 H10Z" fill="#B98A52" /><path d="M40 1516 L28 1668 H54 L70 1516Z M330 1516 L340 1668 H366 L352 1516Z" fill="#8A5E34" />
          <path d="M88 1480 L94 1392 H150 L156 1480Z" fill="#D8586E" /><path d="M96 1394 Q122 1360 148 1394" fill="#B8C2C8" /><path d="M156 1420 q26 8 8 44" fill="none" strokeWidth={8} />
          {[210, 244, 276].map((x, i) => <g key={x}><rect x={x} y={1430 + (i % 2) * 10} width={25} height={50 - (i % 2) * 10} rx={4} fill={["#FFF", "#E8A24A", "#FFF"][i]} /><rect x={x + 3} y={1420 + (i % 2) * 10} width={19} height={12} fill={["#3E8AC8", "#FFF", "#C8322A"][i]} /></g>)}
          <path d="M310 1474 h40 v6 h-40z" fill="#FFF" />
        </g>
      )}
      {moi && !h("thoang") && (
        <g><BoGoLim x={790} y={1600} s={0.84} /></g>
      )}
      {h("thung") && <g {...S4}>{[[200, 1560, 1], [330, 1600, 0.8]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-90} y={-120} width={180} height={120} fill="#C99A5B" /><path d="M-90 -120 L-60 -150 H60 L90 -120 M0 -120 V0" /></g>)}</g>}
      {h("bua") && (
        <g>
          {[[150, 720, -6], [222, 790, 4], [300, 716, 7], [352, 800, -8], [160, 900, 8], [246, 1040, -4], [340, 930, 3], [170, 1080, -9], [330, 1110, 8], [470, 760, 5], [480, 900, -7]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + Math.sin(f / 20 + i) * 1.5})`}><rect x={-26} y={-60} width={52} height={124} fill="#F6C93A" {...S4} strokeWidth={3} /><path d="M-12 -44 H12 M0 -44 V-20 M-14 -18 q14 -12 28 0 q-28 16 0 30 q-26 4 -10 26 M8 24 l-14 22" stroke="#C0201C" strokeWidth={4.5} fill="none" strokeLinecap="round" /></g>)}
          {Array.from({ length: 70 }).map((_, i) => <ellipse key={i} cx={110 + ((i * 97) % 420)} cy={1346 + ((i * 53) % 84)} rx={5} ry={2.6} fill="#FFF" transform={`rotate(${i * 31} ${110 + ((i * 97) % 420)} ${1346 + ((i * 53) % 84)})`} />)}
        </g>
      )}
      {h("gayNam") && <g><ChoiDot x={520} y={1500} r={-64} s={1.25} phan="can" /><ChoiDot x={500} y={1440} r={52} s={1.25} phan="duoi" /></g>}
      {h("chieu") && (
        // chiếu trải ngủ dưới nhà
        <g><path d="M60 1600 L700 1570 L820 1740 L20 1780Z" fill="#E6C77A" {...S4} /><path d="M78 1612 L690 1584 L796 1730 L44 1766Z" fill="none" stroke="#B8322C" strokeWidth={6} />{[0, 1, 2].map((i) => <path key={i} d={`M${220 + i * 170} ${1660 + i * 4} l24 -16 24 16 -24 16Z`} fill="#B8322C" opacity={0.7} />)}</g>
      )}

      {toi && <Gio c={dem ? "#5E6CA8" : "#8E99C2"} />}
      {h("xua") && <Gio c="#FFD79A" k={0.55} />}
      {/* ánh sáng */}
      {som && !moi && <Quang id="bnBong" x={560} y={250} r={720} c="#FFC56A" k={0.85} />}
      {dem && <path d="M124 700 L402 700 L760 1900 H160Z" fill="#8AA6E8" opacity={cuaDong ? 0.07 : 0.2} style={{ mixBlendMode: "screen" }} />}
      {dem && !moi && !h("xua") && !trong && <Quang id="bnTho" x={614} y={520} r={280} c="#FF7A5A" k={0.6} />}
      {h("thangSang") && <g opacity={ease(f, 30, 80)}><Quang id="bnTs" x={1010} y={640} r={640} c="#FFC46A" k={1} /><path d="M920 420 L1290 420 L760 1340 H560Z" fill="#FFC470" opacity={0.25} style={{ mixBlendMode: "screen" }} /></g>}
      {h("denBan") && <g><g {...S4}><path d="M852 1700 H932 L920 1660 H864Z" fill="#B88A3E" /><path d="M868 1660 Q850 1600 892 1584 Q934 1600 916 1660Z" fill="#FFF0C0" /></g><Quang id="bnDb" x={892} y={1620} r={620} c="#FFC46A" k={0.95} /></g>}

      {h("loan") && <g><Nguoi l={{ ...LOAN, prop: "tui" }} x={370} y={1740} size={650} e="happy" p="idle"><KinhRam /></Nguoi></g>}
      {h("loanGan") && <g><Nguoi l={LOAN} x={420} y={2080} size={1180} e="sad" p="point" talk={f > 4 && f < 84}><KinhRam /></Nguoi></g>}
      {h("laBan") && (
        <g><Nguoi l={DOAN} x={400} y={1770} size={720} e="sad" p="hold" talk={f > 4 && f < 280}><g stroke={LINE} strokeWidth={2.5}><ellipse cx={100} cy={232} rx={34} ry={13} fill="#8A5A2E" /><ellipse cx={100} cy={228} rx={34} ry={13} fill="#E3B457" /><ellipse cx={100} cy={228} rx={20} ry={7.5} fill="#FFF8E2" /><path d={`M${100 - 15 * Math.cos(f / 11)} ${228 - 5 * Math.sin(f / 11)} L${100 + 15 * Math.cos(f / 11)} ${228 + 5 * Math.sin(f / 11)}`} stroke="#C0201C" strokeWidth={3} /></g></Nguoi></g>
      )}
      {/* bà nội quét */}
      {h("baXua") && <g>{h("dungCua") ? <BaNoi x={330} y={1470} s={1.15} trai={false} noi={h("noi")} id="bnGx" /> : <g><BaNoi x={470 - n.goc * 5} y={1580} s={1.22} trai quet id="bnGx" /><BuiQuet x={300} y={1574} huong={-1} /></g>}</g>}
      {h("bongChoi") && (
        // tiếng chổi không người: chỉ bóng cái chổi đưa trên nền, vệt bụi chạy dần ra cửa
        <g>
          {(() => { const px = interpolate(f, [0, 170], [800, 320], clamp), py = interpolate(f, [0, 170], [1790, 1440], clamp); return <g><Quang id="bnBc" x={px - 20} y={py} r={330} c="#B9CCFF" k={0.75} dep={0.42} /><g opacity={0.8} transform={`translate(${px} ${py}) scale(1.35 0.84) skewX(-34)`}><g style={{ filter: "brightness(0)" }}><ChoiDot x={0} y={-270} r={20 + n.goc * 16} s={1} /></g></g><BuiQuet x={px - 40} y={py + 8} s={1.5} huong={-1} c="#BFD0FF" /></g>; })()}
        </g>
      )}
      {h("troi") && (
        <g style={{ filter: "brightness(0.86)" }}>
          <Quang id="bnTr" x={bx + 260} y={1400} r={640} c="#FFC46A" k={0.8} />
          <GiuongHai x={bx} y={1690 - (900 - bx) * 0.16} s={0.98 - (900 - bx) * 0.00035} id="bnGt" nghieng={Math.sin(f / 15) * 0.9} />
          {f > 4 && <g opacity={interpolate(f, [4, 18], [0, 1], clamp)}><BaNoi x={bx + 560} y={1760} s={1.25} trai quet ma mat="nghiem" id="bnGb" /><BuiQuet x={bx + 400} y={1752} huong={-1} s={1.3} /></g>}
        </g>
      )}
    </g>
  );
};

/* ================= CẦU THANG NHÌN THẲNG ================= */
const bac = (k: number) => ({ y: 1770 - 96 * k * (1 - k * 0.02), hw: 452 * (1 - k * 0.05) });
export const BanNhaThang: React.FC<V> = ({ variant }) => {
  const h = co(variant), f = useCurrentFrame();
  const dem = h("dem"), ba = h("ba");
  const N = 11;
  const am = ba || h("giuong") || h("bui");
  const kb = h("giuong") ? interpolate(ease(f, 4, 118), [0, 1], [10.2, -1.6]) : 0;
  const bk = ba ? Math.min(8, interpolate(f, [0, 60, 84, 144, 168, 228, 252, 400], [1, 1, 3, 3, 5, 5, 7, 7], clamp)) : 0;
  const sb = bac(bk), g = bac(Math.max(kb, -2));
  return (
    <g>
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={TRONG} />
      {/* hai tường bên */}
      <path d="M-200 -200 H330 V1000 L40 1920 H-200Z" fill="#E6D3A4" /><path d="M1280 -200 H750 V1000 L1040 1920 H1280Z" fill="#DCC794" />
      <path d="M330 -200 V880 L-60 1560 V2000 H-200 V-200Z" fill="none" /><path d="M330 780 L-200 1500 V2100 L60 1900 L330 1000Z" fill="#8CC0B8" /><path d="M330 780 L-200 1500" stroke={XANH_D} strokeWidth={8} />
      <path d="M750 780 L1280 1500 V2100 L1020 1900 L750 1000Z" fill="#7FB5AD" /><path d="M750 780 L1280 1500" stroke={XANH_D} strokeWidth={8} />
      <path d="M330 -200 V1000 M750 -200 V1000" {...S4} />
      {/* chiếu nghỉ: cửa sổ hoa sắt, rèm hoa */}
      <rect x={330} y={-200} width={420} height={1120} fill="#F4E9CC" />
      <g {...S4}><rect x={404} y={330} width={272} height={380} fill="#F6E3B4" /><rect x={422} y={348} width={236} height={344} fill={dem ? "#1E2C56" : "#BFE0EA"} />{dem && <circle cx={600} cy={430} r={38} fill="#F8F0CC" stroke="none" />}
        <path d="M540 348 V692 M422 520 H658" strokeWidth={6} />
        {[0, 1].map((i) => <path key={i} d={`M${i ? 658 : 422} 348 h${i ? -74 : 74} q${i ? 40 : -40} 170 ${i ? 14 : -14} 344 h${i ? 60 : -60}Z`} fill="#F3B9BE" />)}
        {[0, 1, 2, 3].map((k) => <g key={k} fill="#D8586E" stroke="none"><circle cx={440 + (k % 2) * 16} cy={390 + k * 76} r={8} /><circle cx={640 - (k % 2) * 16} cy={390 + k * 76} r={8} /></g>)}
      </g>
      {/* ảnh gia đình trên tường trái */}
      {!h("moi") && [[210, 620, 110, 136, -5], [86, 850, 124, 150, -5]].map(([x, y, w, hh], i) => <g key={i} transform={`translate(${x} ${y}) skewY(-24)`} {...S4}><rect x={-w / 2} y={-hh / 2} width={w} height={hh} fill="#8A5230" /><rect x={-w / 2 + 10} y={-hh / 2 + 10} width={w - 20} height={hh - 20} fill="#CFE0E6" />{i === 0 ? <g strokeWidth={2.5}><circle cy={-8} r={18} fill="#E6C4A2" /><path d="M-28 50 Q-24 14 0 14 Q24 14 28 50Z" fill="#7B4B2C" /></g> : <g strokeWidth={2.5}><circle cx={-22} cy={-4} r={16} fill="#EBC8A8" /><circle cx={22} cy={-12} r={17} fill="#B98A62" /><path d="M-46 58 Q-40 18 -22 18 Q-2 18 0 58Z" fill="#C9788A" /><path d="M0 58 Q2 12 22 12 Q42 12 46 58Z" fill="#4E7A58" /></g>}</g>)}
      {/* bậc */}
      {Array.from({ length: N }).map((_, i) => {
        const k = N - 1 - i, a = bac(k), b = bac(k + 1);
        return <g key={k} {...S4} strokeWidth={3.5}><path d={`M${540 - a.hw} ${a.y} L${540 - b.hw} ${b.y} H${540 + b.hw} L${540 + a.hw} ${a.y}Z`} fill={k % 2 ? "#E9D6A6" : "#E2CC98"} /><path d={`M${540 - b.hw - 8} ${b.y - 4} H${540 + b.hw + 8} L${540 + b.hw + 12} ${b.y + 20} H${540 - b.hw - 12}Z`} fill="#A2522C" /></g>;
      })}
      <path d="M-200 1770 H1280 V2200 H-200Z" fill="#E9DDBB" /><path d="M-200 1770 H1280" {...S4} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${-40 + i * 145} 1846 l58 -44 58 44 -58 52Z`} fill={i % 2 ? "#B65A3C" : "#3E8A8C"} opacity={0.75} />)}
      {/* tay vịn xanh bên phải */}
      {Array.from({ length: N }).map((_, i) => { const k = N - 1 - i, a = bac(k + 0.5), l = 250 * (1 - k * 0.055), x = 540 + a.hw - 16; return <g key={k}><path d={`M${x} ${a.y} V${a.y - l}`} stroke={LINE} strokeWidth={17 - k} /><path d={`M${x} ${a.y} V${a.y - l}`} stroke={XANH} strokeWidth={10 - k * 0.6} /></g>; })}
      <path d={`M${540 + bac(0).hw} ${1770 - 258} L${540 + bac(N).hw - 10} ${bac(N).y - 110}`} stroke={LINE} strokeWidth={30} strokeLinecap="round" /><path d={`M${540 + bac(0).hw} ${1770 - 258} L${540 + bac(N).hw - 10} ${bac(N).y - 110}`} stroke={XANH} strokeWidth={20} strokeLinecap="round" />
      <g {...S4}><rect x={962} y={1500} width={56} height={290} rx={8} fill={XANH} /><circle cx={990} cy={1480} r={36} fill={XANH} /></g>

      {h("binGan") && <Nguoi l={BIN} x={420} y={1510} size={760} e="neutral" p="sit" />}
      {dem && <Gio c={am ? "#857EA8" : "#5E6CA8"} />}
      {h("som") && <Gio c="#8E98C0" />}
      {dem && <path d="M430 350 H650 L900 1780 H180Z" fill="#9AB4F0" opacity={0.15} style={{ mixBlendMode: "screen" }} />}
      {am && !h("bui") && <Quang id="bnTh" x={540} y={h("giuong") ? g.y - 260 : sb.y - 120} r={720} c="#FFBE62" k={0.95} />}
      {ba && <g><BaNoi x={540 - 60 * (sb.hw / 452)} y={sb.y - 6} s={1.5 * (sb.hw / 452)} quet ma mat="nghiem" id="bnTb" /><BuiQuet x={540 + 130 * (sb.hw / 452)} y={sb.y - 10} s={1.4 * (sb.hw / 452)} /></g>}
      {h("giuong") && (
        <g>
          {kb < 6.5 && (() => { const k2 = Math.min(10, kb + 5.2), q = bac(k2); return <g opacity={interpolate(kb, [5.2, 6.5], [1, 0], clamp)}><BaNoi x={600} y={q.y} s={1.35 * (q.hw / 452)} trai quet ma mat="nghiem" id="bnTb2" /></g>; })()}
          <g style={{ filter: "brightness(0.95)" }}><GiuongHai x={540} y={g.y + 20} s={1.12 * (g.hw / 452)} id="bnTg2" nghieng={Math.sin(f / 10) * 1.1} bong={false} /></g>
        </g>
      )}
      {(h("bui") || h("buiNhe")) && (
        // khoảng bụi sáng hình người ngồi nhìn ở bậc ba
        <g style={{ mixBlendMode: "screen" }} opacity={h("buiNhe") ? 0.65 : ease(f, 20, 80)}>
          <Quang id="bnBui" x={h("buiNhe") ? 700 : 540} y={1390} r={330} c="#FFE2A0" k={0.8} />
          {Array.from({ length: 130 }).map((_, i) => {
            const a = i * 2.399, R = Math.sqrt((i % 65) / 65);
            const dau = i < 48, X = (dau ? 70 * Math.sqrt(i / 48) * Math.cos(a) + 44 : R * 128 * Math.cos(a)), Y = dau ? 70 * Math.sqrt(i / 48) * Math.sin(a) - 206 : R * 128 * Math.sin(a) - 16;
            return <circle key={i} cx={(h("buiNhe") ? 700 : 540) + X + Math.sin(f / 30 + i) * 6} cy={1410 + Y + Math.cos(f / 26 + i * 2) * 6} r={2.4 + (i % 4) * 1.3} fill="#FFF1C4" opacity={0.45 + 0.45 * Math.sin(f / 12 + i)} />;
          })}
        </g>
      )}
    </g>
  );
};

/* ================= BUỒNG NGỦ TẦNG HAI ================= */
export const BanNhaNgu: React.FC<V> = ({ variant }) => {
  const h = co(variant), f = useCurrentFrame();
  const dem = h("dem") || h("cu");
  const ba = h("ba") || h("di");
  const mo = h("ba") ? ease(f, 6, 40) : h("di") ? 1 : 0.12;
  const di = h("di") ? ease(f, 14, 130) : 0;
  // chổi thò vào trước, bà tới sau
  const bx = h("ba") ? interpolate(ease(f, 34, 84), [0, 1], [1120, 850]) : 900;
  return (
    <g>
      <rect x={-200} y={-200} width={W + 400} height={1600} fill={TRONG} /><rect x={-200} y={1120} width={W + 400} height={270} fill="#8CC0B8" /><path d="M-200 1120 H1280" stroke={XANH_D} strokeWidth={8} />
      <path d="M-200 150 H1280" stroke="#C9B078" strokeWidth={10} />
      {/* cửa sổ rèm hoa */}
      <g {...S4}><rect x={70} y={420} width={330} height={420} fill="#F6E3B4" /><rect x={92} y={442} width={286} height={376} fill="#22305E" /><circle cx={290} cy={530} r={34} fill="#F8F0CC" stroke="none" /><path d="M92 700 L160 660 H260 L300 700 H378 V818 H92Z" fill="#151C38" strokeWidth={3} /><rect x={180} y={700} width={34} height={36} fill="#F2C060" strokeWidth={2} /><path d="M235 442 V818 M92 600 H378" strokeWidth={6} />
        {[0, 1].map((i) => <path key={i} d={`M${i ? 402 : 68} 420 h${i ? -110 : 110} q${i ? 60 : -60} 210 ${i ? 22 + Math.sin(f / 22) * 6 : -22 + Math.sin(f / 22) * 6} 420 h${i ? 88 : -88}Z`} fill="#F3B9BE" />)}
        {[0, 1, 2, 3, 4].map((k) => <g key={k} fill="#D8586E" stroke="none"><circle cx={92 + (k % 2) * 24} cy={470 + k * 76} r={9} /><circle cx={378 - (k % 2) * 24} cy={470 + k * 76} r={9} /></g>)}
        <path d="M50 420 H420" strokeWidth={14} /><path d="M50 420 H420" stroke="#E3B457" strokeWidth={8} />
      </g>
      {/* cửa buồng bên phải, ngoài là hành lang có ánh đèn bếp */}
      <g {...S4}>
        <rect x={696} y={560} width={352} height={834} fill="#F6E3B4" /><rect x={718} y={582} width={308} height={812} fill={ba ? "#F2AE54" : "#4A3A34"} />
        <clipPath id="bnBuong"><rect x={718} y={582} width={308} height={812} /></clipPath>
        <g clipPath="url(#bnBuong)"><path d="M718 1240 H1026 V1394 H718Z" fill={ba ? "#C8793A" : "#3A2C28"} stroke="none" /><path d="M940 1240 V1000 M980 1240 V1000 M1020 1240 V1000 M900 1000 H1060" stroke={XANH} strokeWidth={12} /></g>
        <Canh x={718} y={582} w={Math.max(34, 308 * (1 - mo * 0.9))} h={812} />
      </g>
      {h("cu") ? (
        <g {...S4}><rect x={470} y={470} width={150} height={190} fill="#FFF" /><path d="M490 620 l34 -60 28 36 22 -44 34 68Z" fill="#8FBF7A" strokeWidth={3} /><circle cx={590} cy={506} r={13} fill="#F6C23A" strokeWidth={3} /><rect x={480} y={700} width={130} height={90} rx={6} fill="#F7E3A0" /><text x={545} y={758} textAnchor="middle" fontSize={34} fontWeight={900} fontFamily={FF} fill="#3E6A8A" stroke="none">BIN</text></g>
      ) : (
        <g {...S4}><rect x={448} y={520} width={200} height={270} fill="#E3B457" /><rect x={464} y={536} width={168} height={238} fill="#F7C6D4" /><circle cx={518} cy={630} r={25} fill="#E8C6A2" strokeWidth={3} /><circle cx={580} cy={636} r={24} fill="#F6DCC4" strokeWidth={3} /><path d="M484 774 Q486 664 520 664 Q550 664 552 774Z" fill="#26202C" strokeWidth={3} /><path d="M540 774 Q544 668 580 668 Q614 668 618 774Z" fill="#FFF" strokeWidth={3} /><path d="M548 560 q12 -16 22 0 q10 -16 22 0 q0 16 -22 30 q-22 -14 -22 -30" fill="#D8281E" strokeWidth={2.5} /></g>
      )}
      {/* sàn gỗ */}
      <path d="M-200 1390 H1280 V2200 H-200Z" fill="#B98658" /><path d="M-200 1390 H1280" {...S4} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-200 ${1440 + i * i * 22 + i * 46} H1280`} stroke="#8A5E3A" strokeWidth={4} />)}
      {[100, 420, 760, 980].map((x, i) => <path key={x} d={`M${x} ${i % 2 ? 1440 : 1508} v70`} stroke="#8A5E3A" strokeWidth={4} />)}
      {/* tủ đầu giường, đồng hồ 4 giờ */}
      <g {...S4}><rect x={452} y={1240} width={170} height={170} fill="#7A3B22" /><path d="M452 1322 H622" /><circle cx={537} cy={1282} r={8} fill="#E3B457" /><circle cx={537} cy={1366} r={8} fill="#E3B457" /><rect x={476} y={1168} width={122} height={72} rx={10} fill="#1C1C24" /><text x={537} y={1221} textAnchor="middle" fontSize={36} fontWeight={900} fontFamily={FF} fill="#FF5A4A" stroke="none">{h("cu") ? "01:20" : "04:00"}</text></g>

      {h("cu") && (
        <g>
          <Giuong x={420} y={1740} s={1.08} cu id="bnCu"><Nguoi l={BIN} x={-30} y={-120} size={430} e={h("binh") ? "sad" : "cry"} p="sit">{h("binh") ? <MatNaTho /> : undefined}</Nguoi></Giuong>
          {h("binh") && <g {...S4} transform="translate(812 1740)"><path d="M-42 0 V-260 Q-42 -310 0 -312 Q42 -310 42 -260 V0Z" fill="#3E7AC0" /><rect x={-14} y={-350} width={28} height={40} fill="#B9C2C8" /><circle cx={40} cy={-336} r={22} fill="#FFF" /><path d="M40 -336 l10 -10" /><path d="M-20 -330 Q-160 -380 -300 -250" fill="none" stroke="#A8D4E0" strokeWidth={8} /><text x={0} y={-130} textAnchor="middle" fontSize={40} fontWeight={900} fontFamily={FF} fill="#FFF" stroke="none">O₂</text></g>}
        </g>
      )}
      <Gio c={ba ? "#8A7EA6" : h("cu") ? "#8C96C6" : "#6472AE"} />
      <path d="M100 450 H370 L640 1900 H60Z" fill="#9AB4F0" opacity={0.16} style={{ mixBlendMode: "screen" }} />
      <Quang id="bnDh" x={537} y={1204} r={130} c="#FF6A5A" k={0.5} />
      {ba && <g opacity={mo}><Quang id="bnBh" x={880} y={1040} r={620} c="#FFBE62" k={0.95} /><path d="M720 1394 H1024 L900 1900 H300Z" fill="#FFC470" opacity={0.22} style={{ mixBlendMode: "screen" }} /></g>}
      {h("cu") && <g><g {...S4}><path d="M196 1010 H224 V1050 H196Z" fill="#B88A3E" /><path d="M160 1010 L182 930 H238 L260 1010Z" fill="#FFE9B0" /></g><Quang id="bnNgu" x={210} y={985} r={620} c="#FFD08A" k={0.75} /></g>}
      {/* bà ở cửa */}
      {ba && <g clipPath={h("ba") ? "url(#bnBuong2)" : undefined}><clipPath id="bnBuong2"><rect x={500} y={500} width={526} height={960} /></clipPath><BaNoi x={h("di") ? 880 : bx} y={1420} s={1.5} trai ma mat="nghiem" noi={h("noi") && f > NOI_22} quet={h("di")} id="bnNb" /></g>}
      {!h("cu") && (
        <g style={{ filter: "brightness(0.9)" }} transform={h("di") ? `translate(${di * 560} ${-di * 130}) scale(${1 - di * 0.12})` : undefined}>
          <GiuongHai x={h("ba") ? 330 : 400} y={1790} s={h("ba") ? 0.94 : 1.06} id="bnNg" nghieng={h("di") ? Math.sin(f / 12) * 1.2 * Math.min(1, f / 20) : 0} e={h("ngo") ? "neutral" : "surprised"} />
        </g>
      )}
    </g>
  );
};
const NOI_22 = 66;

/* ================= ĐIỆN THẦY ĐOAN: gọn, trắng, như phòng đọc sách ================= */
export const BanNhaDien: React.FC<V> = () => {
  const f = useCurrentFrame();
  const mau = ["#7A3A2A", "#3E5A4A", "#8A6A3A", "#4A4A6A", "#A0885A", "#5A2E3A"];
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={1500} fill="#ECE7DA" />
      <path d="M-100 1080 H1180 V1400 H-100Z" fill="#D9D0BC" />
      {/* cửa sổ tròn nhìn khóm trúc */}
      <g {...S4}><circle cx={800} cy={560} r={210} fill="#8A6A48" /><circle cx={800} cy={560} r={184} fill="#DDEBDC" /><clipPath id="bnTron"><circle cx={800} cy={560} r={184} /></clipPath><g clipPath="url(#bnTron)">{[690, 760, 850, 920].map((x, i) => <g key={x} transform={`rotate(${Math.sin(f / 30 + i) * 1.6} ${x} 760)`}><path d={`M${x} 760 Q${x + 10} 560 ${x - 6} 360`} stroke="#5E8A4A" strokeWidth={13} fill="none" />{[430, 500, 570, 640].map((y, k) => <path key={y} d={`M${x} ${y} q${k % 2 ? 50 : -50} -10 ${k % 2 ? 80 : -80} 26 q${k % 2 ? -46 : 46} 10 ${k % 2 ? -80 : 80} -26`} fill="#7FAE62" strokeWidth={2} />)}</g>)}</g></g>
      {/* giá sách cũ */}
      <g {...S4}>
        <rect x={40} y={300} width={430} height={860} fill="#7A5636" />
        {[0, 1, 2, 3].map((r) => (
          <g key={r}><rect x={62} y={322 + r * 208} width={386} height={186} fill="#4E341F" />
            {r === 1 ? <g><path d="M120 716 Q100 620 160 610 Q220 620 200 716Z" fill="#DCE6EA" /><path d="M134 660 q26 18 52 0" stroke="#3E6AA8" fill="none" /><path d="M262 716 V640 H420 V716Z" fill="#B89A66" /><circle cx={340} cy={676} r={30} fill="#F4EAD2" /><path d="M340 652 V700 M316 676 H364" strokeWidth={3} /><path d="M340 676 l12 -18" stroke="#C0201C" strokeWidth={5} /></g>
              : Array.from({ length: 12 }).map((_, i) => { const hh = 112 + ((i * 37 + r * 19) % 52); return <rect key={i} x={70 + i * 31} y={508 + r * 208 - hh} width={28} height={hh} fill={mau[(i + r) % 6]} strokeWidth={2.5} />; })}
          </g>
        ))}
      </g>
      {/* chữ TÂM và tấm biển không nhận tiền lễ */}
      <g {...S4}><rect x={656} y={830} width={290} height={150} fill="#F8F2E0" /><rect x={644} y={822} width={314} height={16} fill="#7A5636" /><rect x={644} y={972} width={314} height={16} fill="#7A5636" /></g>
      <g fontFamily={FF} fontWeight={800} textAnchor="middle" fill="#4A3424"><text x={801} y={894} fontSize={34}>KHÔNG NHẬN</text><text x={801} y={942} fontSize={34}>TIỀN LỄ</text></g>
      {/* sàn gỗ, chiếu, bàn trà thấp */}
      <path d="M-100 1380 H1180 V2100 H-100Z" fill="#C39A6A" /><path d="M-100 1380 H1180" {...S4} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M-100 ${1430 + i * 110 + i * i * 10} H1180`} stroke="#9A7448" strokeWidth={3} />)}
      <path d="M140 1560 H940 L1040 1860 H40Z" fill="#E9DCB0" {...S4} /><path d="M166 1574 H914 L1004 1844 H76Z" fill="none" stroke="#8A9A6A" strokeWidth={7} />
      <g {...S4}><path d="M300 1300 H380 L372 1380 H308Z" fill="#F4F6F8" /><path d="M340 1300 Q300 1180 250 1150 M340 1300 Q350 1170 410 1130 M340 1300 Q330 1200 330 1120" stroke="#5E8A4A" strokeWidth={7} fill="none" />{[[250, 1146], [412, 1126], [330, 1112]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-13} rx={9} ry={14} fill="#F6EAF6" strokeWidth={2} transform={`rotate(${r})`} />)}<circle r={5} fill="#C85A9A" strokeWidth={1.5} /></g>)}</g>
      <path d="M900 380 L1180 300 V1900 L560 1900Z" fill="#FFF8DC" opacity={0.22} />
      {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={(i * 137 + f * 0.4) % 1080} cy={(i * 211 + f * 0.6) % 1500} r={3} fill="#FFF" opacity={0.5} />)}
    </g>
  );
};
/* bàn trà: vẽ rời để người ngồi sau bàn (biến thể "ban" đặt cùng người vẽ sẵn) */
const BanTra: React.FC = () => { const f = useCurrentFrame(); return <g {...S4}><path d="M330 1640 H750 L776 1690 H304Z" fill="#8A5A34" /><path d="M330 1690 V1760 H366 V1690 M714 1690 V1760 H750 V1690" fill="#6A4224" /><path d="M500 1640 Q486 1580 540 1576 Q594 1580 580 1640Z" fill="#8A4A34" /><path d="M580 1606 l34 -22" strokeWidth={10} /><circle cx={540} cy={1570} r={8} fill="#8A4A34" />{[410, 660].map((x) => <path key={x} d={`M${x - 24} 1606 h48 l-8 34 h-32Z`} fill="#F4EFE2" />)}<path d={`M410 1596 q${Math.sin(f / 14) * 12} -30 0 -56`} stroke="#FFF" strokeWidth={6} opacity={0.6} fill="none" /></g>; };

/* ================= BỆNH VIỆN ================= */
export const BanNhaVien: React.FC<V> = ({ variant }) => {
  const h = co(variant), f = useCurrentFrame();
  if (h("hanhLang")) {
    const sang = interpolate(f, [30, 150], [0, 1], clamp);
    return (
      <g>
        <rect x={-100} y={-100} width={W + 200} height={1500} fill="#D8E4E0" /><rect x={-100} y={980} width={W + 200} height={400} fill="#9CC4BC" />
        <g {...S4}>
          <rect x={70} y={420} width={560} height={420} fill="#F4F6F4" /><rect x={92} y={442} width={516} height={376} fill="#1E2A50" />
          <g opacity={sang}><rect x={92} y={442} width={516} height={376} fill="#F8C88A" stroke="none" /><circle cx={420} cy={800 - sang * 120} r={56} fill="#FFF2C0" stroke="none" /></g>
          <path d="M92 760 H170 V690 H250 V740 H340 V660 H430 V730 H520 V700 H608 V818 H92Z" fill="#10162C" strokeWidth={3} /><path d="M350 442 V818" strokeWidth={8} />
          <rect x={720} y={420} width={290} height={960} fill="#F4F6F4" /><rect x={742} y={442} width={246} height={938} fill="#6FA8A0" /><rect x={806} y={560} width={118} height={170} fill="#E8F4F2" /><circle cx={766} cy={930} r={12} fill="#C9D2D8" />
          <rect x={706} y={322} width={318} height={76} fill="#2C6FA8" /><text x={865} y={373} textAnchor="middle" fontSize={36} fontWeight={900} fontFamily={FF} fill="#FFF" stroke="none">HẬU PHẪU TIM</text>
          <circle cx={350} cy={300} r={58} fill="#FFF" /><path d={`M350 300 L${350 + 26 * Math.sin(f / 8)} ${300 - 26 * Math.cos(f / 8)} M350 300 L${350 + 42 * Math.sin(f / 1.6)} ${300 - 42 * Math.cos(f / 1.6)}`} strokeWidth={5} />
        </g>
        <path d="M-100 1380 H1180 V2100 H-100Z" fill="#C6D2CE" /><path d="M-100 1380 H1180" {...S4} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-100 ${1450 + i * 120} H1180`} stroke="#A3B4AE" strokeWidth={3} />)}
        <g {...S4}>{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M${80 + i * 150} 1300 h124 v30 h-124z`} fill="#3E7AC0" /><path d={`M${84 + i * 150} 1150 h116 v130 h-116z`} fill="#4E8AD0" /></g>)}<path d="M70 1340 H670 M100 1340 V1480 M640 1340 V1480" strokeWidth={12} /></g>
        <g transform="translate(560 1290)" {...S4}><path d="M-26 -6 Q-30 -64 10 -70 Q52 -66 50 -6Z" fill="#F2B51E" /><path d="M-40 -4 H62 L54 10 H-34Z" fill="#F2B51E" /></g>
        <Gio c="#5A6A9A" k={0.8 * (1 - sang)} /><g opacity={sang}><path d="M100 450 H600 L900 1900 H140Z" fill="#FFD9A0" opacity={0.3} style={{ mixBlendMode: "screen" }} /></g>
        <g style={{ filter: `brightness(${0.72 + 0.28 * sang})` }}><Nguoi l={{ ...TOAN, tham: true }} x={366} y={1520} size={620} e="sad" p="sit" /></g>
      </g>
    );
  }
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={1500} fill="#E6EFEA" /><rect x={-100} y={1000} width={W + 200} height={400} fill="#A9CFC6" /><path d="M-100 1000 H1180" stroke="#6FA098" strokeWidth={7} />
      <g {...S4}>
        <rect x={90} y={330} width={380} height={430} fill="#FFF" /><rect x={112} y={352} width={336} height={386} fill="#BFE4F0" /><path d="M112 640 Q180 560 250 620 Q330 540 448 630 V738 H112Z" fill="#7FB078" strokeWidth={3} /><path d="M280 352 V738 M112 540 H448" strokeWidth={7} />
        {[90, 470].map((x, i) => <path key={x} d={`M${x} 316 h${i ? -70 : 70} q${i ? 20 : -20} 230 ${i ? 8 : -8} 440 h${i ? 62 : -62}Z`} fill="#9FD0DC" />)}
        {/* màn theo dõi nhịp tim */}
        <path d="M845 780 V1390 M780 1392 H910" strokeWidth={16} /><rect x={690} y={560} width={310} height={230} rx={12} fill="#2A3038" /><rect x={710} y={580} width={270} height={170} fill="#0C1A18" />
      </g>
      <clipPath id="bnTim"><rect x={710} y={580} width={270 * (((f % 70) + 8) / 78)} height={170} /></clipPath>
      <path d="M710 680 H760 l10 -14 10 14 H800 l10 24 14 -90 14 100 10 -34 H880 l10 -12 12 12 H920 l8 22 14 -84 12 92 8 -30 H980" stroke="#4AF09A" strokeWidth={6} fill="none" clipPath="url(#bnTim)" />
      <text x={950} y={630} textAnchor="end" fontSize={44} fontWeight={900} fontFamily={FF} fill="#4AF09A">92</text>
      <path d="M-100 1390 H1180 V2100 H-100Z" fill="#D3DDD8" /><path d="M-100 1390 H1180" {...S4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M-100 ${1470 + i * 140} H1180`} stroke="#B0C0BA" strokeWidth={3} />)}
      {/* cọc truyền */}
      <g {...S4}><path d="M150 720 V1640 M110 730 H190" strokeWidth={10} /><path d="M110 740 h44 v96 q-22 22 -44 0Z" fill="#DDF0F6" /><path d="M132 846 Q140 1200 300 1330" stroke="#A8D4E0" strokeWidth={5} fill="none" /></g>
      {/* giường bệnh, Bin nửa ngồi, băng ngực */}
      <g transform="translate(480 1700)" {...S4}>
        <ellipse cy={6} rx={380} ry={26} fill="#000" opacity={0.2} stroke="none" />
        <path d="M-330 -120 V-430 Q-330 -460 -300 -460 H-60 Q-30 -460 -30 -430 V-120" fill="#FFF" transform="translate(170 0)" /><path d="M-120 -400 H100" stroke="#9FC4D0" strokeWidth={14} />
        <rect x={-340} y={-250} width={680} height={110} rx={22} fill="#FFF" /><path d="M-120 -250 Q-130 -370 -90 -374 H70 Q112 -370 104 -250Z" fill="#EAF4F8" />
        <g><Nguoi l={{ ...BIN, shirt: "#A8D8E8", tham: false }} x={-8} y={-170} size={460} e="happy" p="sit" /></g>
        <path d="M-346 -240 Q-200 -280 0 -252 Q200 -280 346 -240 L352 -140 H-352Z" fill="#CFEAF0" /><path d="M-200 -250 Q-190 -190 -210 -142 M180 -256 Q170 -200 190 -142" strokeWidth={3} opacity={0.4} fill="none" />
        <rect x={-356} y={-146} width={712} height={40} rx={10} fill="#B9C6CC" /><path d="M-310 -106 V-20 M310 -106 V-20" strokeWidth={16} /><circle cx={-310} cy={-8} r={18} fill="#3A3A42" /><circle cx={310} cy={-8} r={18} fill="#3A3A42" />
      </g>
      <path d="M120 360 H440 L760 1900 H180Z" fill="#FFF6D0" opacity={0.28} />
    </g>
  );
};

export const BN_BACKGROUNDS: Record<string, { label: string; variants: Record<string, string>; outdoor?: boolean; render: (v?: string) => React.ReactNode }> = {
  banNhaNgo: {
    label: "(Bán nhà) Ngõ phố nhỏ, mặt tiền nhà ống hai tầng tường vàng, cửa lá xách xanh, số 27, chữ XÔI NÓNG, giàn hoa giấy (đứng giữa ngõ y≈1700–1800, sát cửa y≈1400)",
    variants: {
      dem: "đêm, đèn đường", som: "tờ mờ sáng, sương", chieu: "chiều", nang: "nắng sớm", mo: "cửa mở", he: "cửa hé", khep: "cửa đang khép (đầu cảnh)", moRa: "cửa tự mở", khepSau: "cửa khép ở cuối câu", am: "trong cửa sáng ấm",
      giuong: "giường đôi giữa ngõ, hai vợ chồng ôm nhau (dùng captionTop ≈ 1200)", mot: "(với giuong) ông chồng ngồi dậy gọi, vợ trùm chăn", xa: "(với giuong) giường nhỏ hơn", troi: "giường trôi từ trong cửa ra giữa ngõ",
      ba: "bà nội đứng trong cửa", song: "(với ba) lúc còn sống", baGo: "(với ba) gõ chổi hai cái vào bậu cửa", noi: "(với ba) đang nói", phai: "(với ba) quay phải", bongSo: "bóng bà cụ sau rèm cửa sổ tầng hai", xoi: "bà bán xôi trước cửa",
      toRoi: "tờ BÁN NHÀ GẤP", moi: "đổi chủ: đèn nháy, đèn lồng, gương bát quái", tho: "(với moi) thợ trên thang treo đèn", bat: "hàng xóm bật đèn lần lượt", khoa: "cửa có khóa", xeMay: "xe máy dựng bên trái",
      dep: "giày dép xếp hàng giữa ngõ", do1: "quần áo, nồi niêu, tivi giữa ngõ", do2: "bộ bàn ghế gỗ giữa ngõ", giay: "giấy mua nhà vương quanh", gan: "cận cửa", ganVua: "gần hơn",
    },
    render: (v) => <BanNhaNgo variant={v} />,
  },
  banNhaGian: {
    label: "(Bán nhà) Gian dưới nhà số 27: cửa ra ngõ bên trái, chổi đót dựng sau cánh cửa, cầu thang tay vịn xanh bên phải, gạch bông (đứng y≈1700–1800; ngồi bậc thang x≈0.7 y≈1120 size 400)",
    variants: {
      dem: "đêm", som: "bốn năm giờ sáng, bóng điện vàng", nang: "nắng vào cửa", cuaMo: "(với dem/som) cửa mở", xua: "hồi bà còn sống: chõ xôi, tranh trẻ con", baXua: "bà nội đang quét", dungCua: "(với baXua) bà đứng ở mép cửa", noi: "bà đang nói",
      moi: "đồ của chủ mới: bàn ghế gỗ, tivi, tranh thuyền buồm, chữ LỘC", thoang: "không bàn ghế", trong: "nhà trống, vệt ban thờ cũ", ve: "(với trong) đã về", thung: "thùng các-tông", bua: "bùa dán kín cửa, gạo muối", choiNghieng: "cái chổi tự nghiêng", choiDua: "cái chổi khẽ đưa",
      khongChoi: "không có chổi", lat: "chổi đã buộc lạt", gayNam: "chổi gãy nằm trên nền", bongChoi: "bóng chổi tự quét ra cửa", quet: "giấu cái chổi dựng (đang có người cầm)", thangSang: "ánh ấm từ cầu thang", troi: "giường trôi qua phòng khách, bà quét theo sau", chieu: "chiếu trải ngủ", denBan: "đèn ngủ trên nền", loan: "bà Loan kính râm đứng giữa nhà", loanGan: "bà Loan kính râm, cận", laBan: "thầy Đoan cầm la bàn đứng giữa nhà", nguoiCua: "chị Nhung đứng ngoài cửa nhìn vào",
    },
    render: (v) => <BanNhaGian variant={v} />,
  },
  banNhaThang: {
    label: "(Bán nhà) Cầu thang nhìn thẳng từ dưới lên, tay vịn xanh, cửa sổ rèm hoa ở chiếu nghỉ (ngồi bậc y≈1480 size 600; đứng chân thang y≈1830)",
    variants: { dem: "đêm trăng", som: "tờ mờ sáng", moi: "đã gỡ ảnh gia đình", ba: "bà nội quét từng bậc đi lên", giuong: "giường trôi xuống thang, bà quét theo sau", bui: "khoảng bụi sáng hình người ngồi", buiNhe: "bụi sáng lệch phải, cạnh đứa bé", binGan: "Bin ngồi bậc thang, cận" },
    render: (v) => <BanNhaThang variant={v} />,
  },
  banNhaNgu: {
    label: "(Bán nhà) Buồng ngủ tầng hai: cửa sổ rèm hoa bên trái, cửa buồng bên phải, giường giữa khung",
    variants: { dem: "đêm", cu: "hồi nhà chị Nhung: giường mộc, Bin ốm (người ngồi cạnh x≈0.86 y≈1800)", binh: "(với cu) Bin thở bằng bình", ngo: "hai vợ chồng nằm nghe, mặt ngơ", ba: "cửa mở, chổi thò vào, bà nội đứng ở cửa", noi: "bà đang nói", di: "giường trôi ra cửa buồng" },
    render: (v) => <BanNhaNgu variant={v} />,
  },
  banNhaDien: {
    label: "(Bán nhà) Điện thầy Đoan: như phòng đọc sách, giá sách cũ, cửa sổ tròn nhìn trúc, bàn trà, biển KHÔNG NHẬN TIỀN LỄ",
    variants: { ban: "thầy và chị Nhung ngồi hai bên bàn trà" },
    render: (v) => <g><BanNhaDien />{v?.includes("ban") && <g><Nguoi l={DOAN} x={250} y={1720} size={640} p="sit" e="happy" /><Nguoi l={NHUNG} x={850} y={1720} size={600} p="sit" e="sad" seed={2} flip /><BanTra /></g>}</g>,
  },
  banNhaVien: {
    label: "(Bán nhà) Phòng hậu phẫu: Bin nửa ngồi trên giường bệnh, màn nhịp tim (đứng y≈1800)",
    variants: { hanhLang: "hành lang, anh Toản ngồi ghế tới lúc trời sáng" },
    render: (v) => <BanNhaVien variant={v} />,
  },
  banNhaCan: { label: "(Bán nhà) Ảnh cận", variants: BAN_NHA_CAN, render: (v) => <BanNhaCan item={v} /> },
};
