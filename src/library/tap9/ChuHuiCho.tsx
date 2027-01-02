import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanMuoi, Chu, CuaCuon, DaiToi, DtNho, GachHoa, GiayHen, MetNa, Nen, NuiDa, Oi, Quang, r01, SoHui, Suong, Troi, useHas, Vali, XeMay } from "./ChuHuiChung";
import { DO, KH, L, len, Roi, useNoi, vach, VANG } from "./ChuHuiNguoi";

/* CHỢ THỊ TRẤN (Chi Lăng, dựng): nhìn ngang qua đường, dãy nhà ống hai ba tầng mặt chợ (ban công sắt, biển hiệu tôn, dây điện chằng), sau mái là núi đá vôi
 * chìm sương; điện cô Thiềng là nhà ống thứ ba, cửa cuốn mở thấy ban Chầu vàng và led đỏ bên trong. Tiền cảnh: sạp na của Ngoãn (bàn gỗ, mẹt na, ô bạt, cân đồng hồ).
 * Đường nhựa vỉa hè từ y 1240. Gian thuê (kết): phòng nhỏ tường vàng cũ, ban Chầu nhỏ gắn kệ, sạp na trước cửa. */
type Gio = "sang" | "trua" | "chieu" | "dem" | "ga";
type CP = { gio?: Gio; cua?: number; den?: number; sap?: boolean; ban?: boolean };
const NHA = [
  { x: -120, w: 250, h: 760, c: "#D8C8A8", bien: "TẠP HÓA" }, { x: 130, w: 230, h: 900, c: "#C8D4C8", bien: "SỬA XE" },
  { x: 360, w: 320, h: 840, c: "#E8DCC0", bien: "" }, { x: 680, w: 240, h: 980, c: "#D4C0B4", bien: "THUỐC" }, { x: 920, w: 300, h: 820, c: "#CCD0D8", bien: "ĐIỆN THOẠI" },
];
/** dãy phố chợ. Điện cô Thiềng: nhà x 360–680, cửa cuốn x 400–640 (y 760–1240). den = số nhà đã bật đèn (cảnh 14) */
export const Cho: React.FC<CP> = ({ gio = "sang", cua = 1, den = 5, sap = true, ban = true }) => {
  const f = useCurrentFrame(), toi = gio === "dem";
  const troi = gio === "ga" ? "som" : gio === "dem" ? "dem" : gio === "chieu" ? "chieu" : gio === "trua" ? "ngay" : "som";
  return (
    <g>
      <Troi g={troi} y={1000} mx={880} my={240} />
      <NuiDa y={760} c={toi ? "#1E2430" : "#8A9A98"} c2={toi ? "#2A3040" : "#A8B6B2"} />
      {(gio === "sang" || gio === "ga" || toi) && <Suong y={640} k={toi ? 0.25 : 0.6} c={toi ? "#6A7488" : "#E8EEF0"} />}
      {NHA.map((n, i) => {
        const y0 = 1240 - n.h, sang = toi && i < den && i !== 2;
        return <g key={i} strokeLinejoin="round">
          <rect x={n.x} y={y0} width={n.w} height={n.h} fill={toi ? "#2E3240" : n.c} stroke={L} strokeWidth={6} />
          {vach(Math.floor((n.h - 300) / 230)).map((_, k) => { const yy = y0 + 60 + k * 230; return <g key={k}><rect x={n.x + 30} y={yy} width={n.w - 60} height={130} fill={sang ? "#FFD88A" : toi ? "#1A1E28" : "#5A6A7A"} stroke={L} strokeWidth={4} />{sang && <Quang x={n.x + n.w / 2} y={yy + 60} r={160} k={0.4} c="#FFC870" />}<path d={`M${n.x + 10} ${yy + 150} H${n.x + n.w - 10}`} stroke={L} strokeWidth={8} />{vach(Math.floor(n.w / 26)).map((__, m) => <path key={m} d={`M${n.x + 14 + m * 26} ${yy + 150} v40`} stroke={L} strokeWidth={3} />)}<path d={`M${n.x + 10} ${yy + 190} H${n.x + n.w - 10}`} stroke={L} strokeWidth={5} /></g>; })}
          {n.bien && <g><rect x={n.x + 16} y={1240 - 520} width={n.w - 32} height={70} fill={toi ? "#3A2A2A" : ["#C8302A", "#2A5AA8", "", "#2A8A4A", "#E8A02A"][i]} stroke={L} strokeWidth={4} /><Chu x={n.x + n.w / 2} y={1240 - 472} s={34} c={toi ? "#8A7A7A" : "#FFF"} a="middle" b={800} w={Math.min(n.w - 60, n.bien.length * 24)}>{n.bien}</Chu></g>}
          {i !== 2 && <rect x={n.x + 24} y={1240 - 420} width={n.w - 48} height={420} fill={toi ? "#0E0E14" : "#3A3430"} />}{i !== 2 && !toi && vach(3).map((_, k) => <g key={`k${k}`}><path d={`M${n.x + 34} ${1240 - 330 + k * 110} H${n.x + n.w - 34}`} stroke="#6A5A4A" strokeWidth={8} />{vach(Math.floor((n.w - 70) / 34)).map((__, m) => <rect key={m} x={n.x + 38 + m * 34} y={1240 - 370 + k * 110} width={24} height={38} fill={["#C8302A", "#E8C03A", "#3A8AC8", "#6AAA4A"][(m + k + i) % 4]} opacity={0.8} />)}</g>)}
          {i !== 2 && <CuaCuon x0={n.x + 24} x1={n.x + n.w - 24} y0={1240 - 420} y1={1240} ha={toi ? 0 : 0.9} toi={toi} />}
        </g>;
      })}
      {/* điện cô Thiềng: cửa cuốn, trong thấy ban Chầu vàng, led đỏ */}
      <g><rect x={400} y={800} width={240} height={440} fill={toi ? "#140E12" : "#4A3A30"} />{ban && <g transform="translate(520 1140) scale(0.3)"><BanMuoi x={0} y={0} so="ban" led /></g>}{(ban && (toi || gio === "ga")) && <Quang x={520} y={1000} r={260} k={0.5} c="#FF8A5A" />}<CuaCuon x0={400} x1={640} y0={800} y1={1240} ha={cua} toi={toi} />
        <rect x={380} y={680} width={280} height={80} fill={VANG} stroke={L} strokeWidth={4} /><Chu x={520} y={734} s={30} c={DO} a="middle" b={800}>ĐIỆN THỜ</Chu></g>
      {/* dây điện chằng chịt, cột điện */}
      <g><rect x={300} y={240} width={24} height={1000} fill={toi ? "#3A3A40" : "#8A8A88"} stroke={L} strokeWidth={4} />{[[-300, 300, 1400, 360], [-300, 330, 1400, 300], [-300, 360, 1400, 420]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} Q312 ${(b + d) / 2 + 60} ${c} ${d}`} stroke="#1A1A1E" strokeWidth={3} fill="none" />)}{toi && <g><path d="M312 300 h60" stroke="#3A3A40" strokeWidth={8} /><circle cx={372} cy={310} r={12} fill="#FFC870" /><Quang x={372} y={330} r={420} k={0.55} c="#FFB050" /></g>}</g>
      {/* vỉa hè, đường */}
      <path d="M-300 1240 H1380 V1320 H-300Z" fill={toi ? "#3A3A42" : "#B8B2A6"} stroke={L} strokeWidth={4} />
      <path d="M-300 1320 H1380 V2300 H-300Z" fill={toi ? "#22242C" : "#6A6A70"} />{[1500, 1760].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#2E3038" : "#7A7A80"} strokeWidth={4} />)}<path d="M-300 1640 H1380" stroke="#E8E4D8" strokeWidth={10} strokeDasharray="80 70" opacity={toi ? 0.3 : 0.7} />
      {/* sạp na của Ngoãn (tiền cảnh trái) */}
      {sap && <g strokeLinejoin="round"><path d="M-80 1180 L360 1150 L380 1230 L-60 1260Z" fill={toi ? "#2A4A6A" : "#3A7AB8"} stroke={L} strokeWidth={5} /><path d="M140 1200 V1560" stroke={L} strokeWidth={10} />
        <rect x={-60} y={1460} width={420} height={40} fill="#7A5232" stroke={L} strokeWidth={5} /><path d="M-40 1500 V1660 M340 1500 V1660" stroke={L} strokeWidth={12} />
        <MetNa x={60} y={1460} s={0.55} /><MetNa x={250} y={1462} s={0.5} n={7} />
        <g transform="translate(330 1440)"><rect x={-34} y={-20} width={68} height={24} fill="#C8302A" stroke={L} strokeWidth={3} /><circle cy={-50} r={36} fill="#F4F0E6" stroke={L} strokeWidth={4} /><path d="M0 -50 l18 -16" stroke={DO} strokeWidth={4} /><ellipse cy={-92} rx={52} ry={10} fill="#C8C8D0" stroke={L} strokeWidth={3} /></g></g>}
      {gio === "trua" && <rect x={-300} y={-300} width={1680} height={2600} fill="#FFF4D8" opacity={0.08} />}
      {toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0C18" opacity={0.25} />}
    </g>
  );
};

/** gian thuê nhỏ của cô Thiềng (kết): tường vàng cũ bong vôi, ban Chầu nhỏ trên kệ gỗ gắn tường, mặt trước mở ra chợ, sạp na hai người ngồi; toi = tối rằm */
export const GianThue: React.FC<{ toi?: boolean; so?: boolean; sap?: boolean }> = ({ toi, so = true, sap = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={toi ? ["#1A1410", "#2A2018"] : ["#C8B080", "#B89A6A"]} y={1300} />
      <path d="M-300 -300 H1380 V1300 H-300Z" fill={toi ? "#4A3E2A" : "#D8C08A"} />{vach(9).map((_, i) => <ellipse key={i} cx={r01(i, 4) * 1080} cy={200 + r01(i, 5) * 900} rx={40 + r01(i, 6) * 80} ry={20 + r01(i, 7) * 30} fill={toi ? "#3A3020" : "#C4A870"} opacity={0.6} />)}
      {/* kệ ban Chầu nhỏ */}<g transform="translate(540 760)"><rect x={-260} y={0} width={520} height={30} fill="#6A4A2A" stroke={L} strokeWidth={5} /><path d="M-220 30 L-200 100 M220 30 L200 100" stroke={L} strokeWidth={8} /></g>
      <g transform="translate(540 760) scale(0.42)"><BanMuoi x={0} y={0} so={so ? "ban" : "khong"} led={false} toi={toi} /></g>
      {toi && <g><Quang x={540} y={600} r={380} k={0.55} c="#FFC070" />{[-180, 180].map((d) => <g key={d} transform={`translate(${540 + d} 740)`}><rect x={-8} y={-50} width={16} height={50} fill="#C8282E" /><ellipse cy={-58 + Math.sin(f / 3 + d) * 2} rx={7} ry={12} fill="#FFD070" /></g>)}</g>}
      {/* lịch, áo phao treo móc, chiếu cuộn góc */}
      <g transform="translate(160 520)"><rect x={-60} y={-70} width={120} height={150} fill="#F4F0E6" stroke={L} strokeWidth={4} /><rect x={-60} y={-70} width={120} height={36} fill={DO} /><Chu x={0} y={30} s={60} c={DO} a="middle" b={800}>15</Chu></g>
      <g transform="translate(900 480)"><path d="M0 -60 V0" stroke={L} strokeWidth={6} /><path d="M-70 0 Q0 -20 70 0 L80 220 H-80Z" fill="#3A3A4A" stroke={L} strokeWidth={5} /></g>
      <GachHoa y0={1300} toi={toi} c={["#B8A888", "#8A6A4A"]} />
      {sap && <SapTruoc />}
    </g>
  );
};

/** sạp na trước cửa gian thuê (tiền cảnh): mặt gỗ, hai mẹt na, cân */
const SapTruoc: React.FC = () => <g><rect x={-60} y={1500} width={1200} height={44} fill="#7A5232" stroke={L} strokeWidth={5} /><path d="M-60 1544 H1140 V1760 H-60Z" fill="#5A3A22" stroke={L} strokeWidth={5} />{vach(6).map((_, i) => <path key={i} d={`M-60 ${1580 + i * 30} H1140`} stroke="#4A2E18" strokeWidth={4} />)}<MetNa x={200} y={1500} s={0.6} /><MetNa x={880} y={1500} s={0.6} n={8} /><g transform="translate(540 1490)"><rect x={-40} y={-24} width={80} height={28} fill="#C8302A" stroke={L} strokeWidth={3} /><circle cy={-60} r={40} fill="#F4F0E6" stroke={L} strokeWidth={4} /><path d="M0 -60 l20 -18" stroke={DO} strokeWidth={4} /></g></g>;
/** khung phóng */
const Z: React.FC<{ cx: number; cy: number; k: number; children: React.ReactNode }> = ({ cx, cy, k, children }) => <g transform={`translate(${540 - cx * k} ${960 - cy * k}) scale(${k})`}>{children}</g>;
/** gậy chống của bà Mến: gốc = bàn tay */
const Gay: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 220 }) => <path d={`M${x} ${y - 20} V${y + h}`} stroke="#5A3A1A" strokeWidth={12} strokeLinecap="round" />;
/** đám người dây hụi đứng trên vỉa hè (quay mặt về điện = quay lưng khung), n người */
const DamLung: React.FC<{ n: number; y0?: number; s?: number }> = ({ n, y0 = 1700, s = 1.1 }) => {
  const C: [number, number][] = [[120, 0], [320, 20], [760, 10], [960, 30], [540, 60], [220, 110], [860, 120], [430, 150], [650, 160], [40, 180], [1060, 190]];
  return <g>{C.slice(0, n).map(([x, dy], i) => <Roi key={i} who={KH[(i + 2) % 8]} x={x} y={y0 + dy} s={s * (1 + dy / 700)} lung />)}</g>;
};
const DamMat: React.FC<{ n: number; y0?: number; s?: number }> = ({ n, y0 = 1400, s = 0.9 }) => {
  const C: [number, number][] = [[140, 0], [300, -10], [780, 6], [940, -4], [220, 70], [860, 74], [60, 110], [1020, 118]];
  return <g>{C.slice(0, n).map(([x, dy], i) => <Roi key={i} who={KH[(i + 4) % 8]} x={x} y={y0 + dy} s={s * (1 + dy / 600)} e={i % 2 ? "sad" : "neutral"} mieng="neutral" nhin={x < 540 ? 5 : -5} />)}</g>;
};

const ChoCanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Cho", variant);
  return (
    <g>
      {/* 4 · sáng sớm chợ na: Ngoãn (trái) xếp na ở sạp, sau là dãy phố, điện cô Thiềng đầu chợ, núi đá vôi chìm sương */}
      {has("sang") && <g><Cho gio="sang" /><Roi who="ngoan" x={150} y={1700} s={1.35} e="happy" mieng="happy" nhin={4} t={[110, 1440]} p={[230, 1430]} /><Roi who="k3" x={760} y={1420} s={0.75} e="neutral" mieng="neutral" nhin={-4} /><Roi who="k6" x={900} y={1440} s={0.8} lung /><XeMay x={640} y={1330} s={0.38} mau="#8A2A2A" /><Oi k={0.3} /></g>}
      {/* 8c · trưa: Chĩnh ngồi trên xe tay ga đỏ mới bóng loáng dựng trước điện, mấy người bán hàng ngó sang */}
      {has("xe") && <Z cx={560} cy={1180} k={1.35}><Cho gio="trua" sap={false} /><XeMay x={560} y={1420} s={0.75} mau="#C8202A" ga /><Roi who="chinh" x={540} y={1400} s={1.15} e="happy" mieng="happy" nhin={-4} t={[650, 1200]} p={[690, 1210]} them={{}} /><Roi who="k7" x={160} y={1460} s={1.05} e="neutral" mieng="neutral" nhin={6} /><Roi who="k2" x={940} y={1460} s={1.05} e="neutral" mieng="neutral" nhin={-6} /></Z>}
      {/* 9c · sân điện: anh Hới gầy, áo bảo hộ, cầm tờ giấy hẹn, nói gắt; cô Thiềng đứng trước cửa xua tay cười */}
      {has("san") && <Z cx={520} cy={1150} k={1.45}><Cho gio="trua" sap={false} /><Roi who="hoi" x={340} y={1460} s={1.35} e="angry" mieng="neutral" o={noi * 0.8} nhin={6} p={[440, 1180]} /><GiayHen x={450} y={1170} s={0.22} r={-8} /><Roi who="thieng" x={700} y={1460} s={1.3} e="happy" mieng="happy" nhin={-6} t={[600, 1160]} gt={-1} /></Z>}
      {/* 10 · tờ mờ sáng, điện còn tối: Ngoãn cầm giẻ kéo cửa cuốn lên (quay lưng), bên trong ban vàng lờ mờ */}
      {has("cuaSang") && (() => { const ha = len(f, 10, 120, 0.15, 0.6); return <Z cx={520} cy={1020} k={1.6}><Cho gio="ga" cua={ha} sap={false} /><rect x={-300} y={-300} width={1680} height={2600} fill="#0A1420" opacity={0.3} /><Roi who="ngoanLen" x={520} y={1460} s={1.25} lung t={[470, 1240 - ha * 380]} p={[570, 1240 - ha * 380]} gt={1} gp={-1} /></Z>; })()}
      {/* 10c · tối: Ngoãn kéo cửa cuốn xuống, bấm ổ khóa, nhìn lại */}
      {has("khoa") && <Z cx={520} cy={1080} k={1.6}><Cho gio="dem" cua={0} sap={false} den={4} /><Roi who="ngoanLen" x={620} y={1460} s={1.25} e="sad" mieng="neutral" nhin={-6} t={[530, 1220]} /><g transform="translate(520 1222)"><rect x={-14} y={-10} width={28} height={30} rx={4} fill="#C8A83A" stroke={L} strokeWidth={3} /><path d="M-9 -10 V-24 Q0 -34 9 -24 V-10" stroke="#9AA0A8" strokeWidth={5} fill="none" /></g></Z>}
      {/* 12 · Chĩnh đeo ba lô, đưa chìa khóa xe tay ga đỏ cho người mua, đếm tiền */}
      {has("banXe") && <Z cx={560} cy={1150} k={1.4}><Cho gio="chieu" sap={false} /><XeMay x={760} y={1420} s={0.7} mau="#C8202A" ga /><Roi who="k1" x={820} y={1430} s={1.25} e="neutral" mieng="neutral" nhin={-6} t={[700, 1200]} /><Roi who="chinh" x={420} y={1440} s={1.3} e="neutral" mieng="neutral" mat="xuong" t={[380, 1230]} p={[470, 1240]} /><g transform="translate(400 1190)"><rect x={-90} y={-60} width={80} height={120} rx={20} fill="#2A3A4A" stroke={L} strokeWidth={4} /></g></Z>}
      {/* 13 · ba giờ sáng Rằm, sương dày: Ngoãn chở hai sọt na trên xe máy đi ngang phố, đèn pha rọi sương; cửa điện hé sáng */}
      {has("dem3") && (() => { const x = len(f, 0, 240, 260, 520); return <g><Cho gio="dem" cua={0.3} sap={false} den={0} /><Suong y={1400} k={0.7} c="#8A94A8" /><XeMay x={x} y={1620} s={0.95} sot den mau="#2A3A6A" /><Roi who="ngoan" x={x + 10} y={1560} s={1.15} ngoi e="neutral" mieng="neutral" nhin={5} p={[x + 150, 1360]} t={[x + 130, 1370]} them={{ tap: "chuHuiAoPhao chuHuiMuBHDo" }} /><Oi k={0.55} /></g>; })()}
      {/* 13b · cửa điện mở hé, đèn ban Chầu sáng; cô Thiềng kéo vali, ngồi lên sau xe ôm */}
      {has("xeOm") && <Z cx={560} cy={1220} k={1.3}><Cho gio="dem" cua={0.45} sap={false} den={0} /><Suong y={1500} k={0.5} c="#8A94A8" /><XeMay x={700} y={1500} s={0.8} flip mau="#3A3A42" den /><Roi who="xeOm" x={630} y={1450} s={1.05} ngoi e="neutral" mieng="neutral" nhin={-5} t={[540, 1250]} p={[560, 1260]} /><Roi who="thiengPhao" x={820} y={1450} s={1.05} ngoi e="sad" mieng="sad" mat="xuong" t={[760, 1300]} /><Vali x={930} y={1490} s={0.42} /></Z>}
      {/* 13c · Ngoãn (quay lưng, tiền cảnh trái) đứng cạnh xe máy, gọi theo; xa trong sương, đèn hậu đỏ xe ôm nhỏ dần */}
      {has("goi") && (() => { const s = len(f, 0, 200, 0.4, 0.22); return <g><Cho gio="dem" cua={0.45} sap={false} den={0} /><Suong y={1300} k={0.8} c="#8A94A8" /><XeMay x={1000 - (0.4 - s) * 400} y={1360} s={s} hau mau="#3A3A42" /><XeMay x={260} y={1960} s={1.2} sot mau="#2A3A6A" /><Roi who="ngoan" x={300} y={1960} s={2.1} lung p={[440, 1360]} them={{ tap: "chuHuiAoPhao chuHuiMuBHDo" }} /><Oi k={0.55} /></g>; })()}
      {/* 14 · Ngoãn đứng giữa đường, áp điện thoại vào tai, mặt hoảng; sương, đèn đường */}
      {has("bam") && <Z cx={540} cy={1180} k={1.35}><Cho gio="dem" cua={0.45} sap={false} den={1} /><Suong y={1500} k={0.6} c="#8A94A8" /><Roi who="ngoan" x={540} y={1560} s={1.4} e="surprised" mieng="sad" mat="to" t={[460, 1150]} gt={-1} /><DtNho x={462} y={1148} s={0.9} /></Z>}
      {/* 14b · đèn các nhà lần lượt bật sáng, người chạy ra đường, xe máy nổ máy */}
      {has("den") && (() => { const n = Math.min(5, Math.floor(len(f, 0, 150, 1, 5.99))); return <g><Cho gio="dem" cua={0.45} sap={false} den={n} /><Roi who="chong" x={260} y={1640} s={1.2} e="surprised" mieng="neutral" nhin={6} /><Roi who="k4" x={820} y={1600} s={1.1} e="surprised" mieng="neutral" nhin={-6} /><XeMay x={600} y={1760} s={0.85} den mau="#4A2A2A" /><Roi who="hoi" x={580} y={1700} s={1.1} ngoi e="angry" mieng="neutral" nhin={5} t={[700, 1500]} p={[720, 1510]} them={{ tap: "chuHuiAoBaoHo chuHuiMuBH" }} /><Oi k={0.5} /></g>; })()}
      {/* 20b · trưa: bà Mến áo nâu, chống gậy bước tới cửa điện; người trong dây đứng đón hai bên */}
      {has("menDen") && <g><Cho gio="trua" sap={false} cua={1} /><Roi who="baMen" x={300} y={1580} s={1.3} e="neutral" mieng="neutral" nhin={5} p={[380, 1400]} /><Gay x={382} y={1400} h={190} /><Roi who="k2" x={720} y={1460} s={1.05} e="sad" mieng="neutral" nhin={-6} /><Roi who="hoi" x={860} y={1470} s={1.1} e="neutral" mieng="neutral" nhin={-6} /><Roi who="ngoan" x={600} y={1450} s={1.0} e="sad" mieng="neutral" nhin={-5} /><Oi k={0.3} /></g>}
      {/* 21 · bà Mến đứng trước cửa điện, nói với ba mươi người trong dây (quay lưng, tiền cảnh) */}
      {has("men") && <Z cx={520} cy={1300} k={1.1}><Cho gio="chieu" sap={false} /><Roi who="baMen" x={520} y={1330} s={1.2} e="neutral" mieng="neutral" o={noi * 0.5} t={[440, 1140]} p={[600, 1150]} /><Gay x={600} y={1150} h={170} />{([[120, 1660], [300, 1690], [760, 1680], [940, 1700], [40, 1820], [220, 1840], [860, 1830], [1060, 1850]] as [number, number][]).map(([x, y], i) => <Roi key={i} who={KH[(i + 2) % 8]} x={x} y={y} s={1.1 * (1 + (y - 1660) / 700)} lung />)}</Z>}
      {/* 21b · cận bà Mến, tay chỉ vào trong điện (ban Chầu), nói */}
      {has("menGan") && <Z cx={560} cy={1110} k={1.9}><Cho gio="chieu" sap={false} /><Roi who="baMen" x={620} y={1440} s={1.2} e="neutral" mieng="neutral" o={noi * 0.5} nhin={-5} t={[500, 1150]} gt={-1} p={[700, 1260]} /><Gay x={700} y={1260} h={170} /></Z>}
      {/* 21c · anh Hới khoanh tay trong đám đông, nói mỉa */}
      {has("hoiMia") && <Z cx={540} cy={1160} k={1.7}><Cho gio="chieu" sap={false} /><Roi who="k5" x={340} y={1460} s={1.15} e="sad" mieng="neutral" nhin={6} /><Roi who="k8" x={760} y={1460} s={1.15} e="neutral" mieng="neutral" nhin={-6} /><Roi who="hoi" x={560} y={1480} s={1.25} e="angry" mieng="neutral" o={noi * 0.7} nhin={-5} t={[580, 1240]} p={[540, 1250]} gt={-1} gp={1} /></Z>}
      {/* 21d · bà Mến quay sang anh Hới nói; sau lưng bà, cô Thiềng cúi đầu đứng trong cửa điện */}
      {has("menDay") && <Z cx={520} cy={1150} k={1.6}><Cho gio="chieu" sap={false} /><Roi who="thieng" x={520} y={1330} s={1.0} e="sad" mieng="sad" mat="xuong" dau={6} /><Roi who="baMen" x={380} y={1470} s={1.25} e="neutral" mieng="neutral" o={noi * 0.5} nhin={6} p={[460, 1270]} /><Gay x={462} y={1270} h={190} /><Roi who="hoi" x={800} y={1500} s={1.25} lung /></Z>}
      {/* 29 · gian thuê: cô Thiềng (gác khăn, tóc bạc hơn, áo phao cũ) ngồi bán na sạp cạnh Ngoãn */}
      {has("thue") && <g><GianThue sap={false} /><Roi who="thiengGac" x={720} y={1560} s={1.35} quy e="neutral" mieng="neutral" mat="xuong" /><Roi who="ngoanLen" x={360} y={1560} s={1.35} quy e="neutral" mieng="neutral" nhin={5} /><SapTruoc /><Oi k={0.3} /></g>}
      {/* 29b · cận ban Chầu nhỏ trên kệ, cuốn sổ hụi nằm yên trên ban */}
      {has("banNho") && <Z cx={540} cy={680} k={2.1}><GianThue /></Z>}
      {/* 29c · tối rằm: cô Thiềng đứng trước ban nhỏ mở sổ đọc to; Ngoãn ngồi sau (quay lưng) */}
      {has("ram") && <g><GianThue toi so={false} /><Roi who="thiengGac" x={540} y={1380} s={1.3} e="sad" mieng="neutral" mat="xuong" o={Math.max(0, Math.sin(f / 3)) * 0.4} khongT khongP /><SoHui x={540} y={1110} s={0.32} mo /><Roi who="thiengGac" x={540} y={1380} s={1.3} chiTay dai={46} t={[450, 1110]} p={[630, 1110]} /><Roi who="ngoanLen" x={300} y={1900} s={1.6} quy lung /><Oi k={0.5} /></g>}
      {/* lời mời theo dõi giữa chừng · chiều chợ vắng, sạp na không người, cửa điện mở, led đỏ trong ban */}
      {has("moi") && <Z cx={540} cy={1100} k={1.2}><Cho gio="chieu" /><Roi who="k3" x={880} y={1400} s={0.8} lung /></Z>}
      {/* 29d · gà gáy: chợ rạng sáng trong sương, cửa điện cũ đóng, dải tối sau chữ */}
      {has("ga") && <g><Cho gio="ga" cua={0} sap ban={false} /><Roi who="ngoan" x={170} y={1700} s={1.3} e="neutral" mieng="neutral" nhin={4} t={[110, 1440]} p={[230, 1430]} /><DaiToi y={160} h={900} k={0.78} /></g>}
    </g>
  );
};

export const CHO_BG: Record<string, BgTap> = {
  chuHuiCho: {
    label: "Phố chợ thị trấn miền núi (tập Cô đồng làm chủ hụi): dãy nhà ống mặt chợ, điện thờ cửa cuốn ở giữa, núi đá vôi chìm sương, sạp na tiền cảnh trái; gian thuê nhỏ có ban Chầu; người vẽ sẵn",
    outdoor: true,
    variants: { noi: "người chính mở miệng theo giọng cảnh", sang: "sáng, Ngoãn ở sạp na", xe: "Chĩnh trên xe tay ga mới", san: "anh Hới cầm giấy hẹn gắt", cuaSang: "tờ mờ, Ngoãn kéo cửa cuốn", khoa: "tối, khóa cửa cuốn", banXe: "Chĩnh bán xe", dem3: "3 giờ sáng chở na", xeOm: "cô lên xe ôm với vali", goi: "Ngoãn gọi theo, đèn hậu xa", bam: "Ngoãn gọi điện giữa đường", den: "đèn các nhà bật, người chạy ra", menDen: "bà Mến chống gậy tới", men: "bà Mến nói trước dây hụi", menGan: "cận bà Mến chỉ vào điện", hoiMia: "anh Hới mỉa", menDay: "bà Mến dạy, cô cúi đầu", thue: "gian thuê, hai người bán na", banNho: "cận ban nhỏ có sổ", ram: "rằm cô đọc sổ", ga: "gà gáy, chợ sáng sương", moi: "chiều chợ vắng (cảnh lời mời)" },
    render: (v) => <ChoCanh variant={v} />,
  },
};
