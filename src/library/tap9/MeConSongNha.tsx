import React from "react";
import type { BgTap } from "./kieu";
import { AnhSang, BanTho, Chu, Cong, DaiToi, DienThoai, Gian, Khoi, L, Loe, NhaGiay, Nen, Oi, Quang, SanGach, Troi, useHas, XeMay, GU, GU_D, GU_S, FONT } from "./MeConSongChung";
import { DA_HA, DO, KIM, len, Mat, Roi, THAN, useNhip, vach, type P2 } from "./MeConSongNguoi";
import type { RoiP } from "./NoiChaoNguoi";

/* GIAN THỜ nhà Tuấn. meConSongNha: bàn thờ có ảnh mẹ, bát canh; các cận mặt Tuấn, Hà ngay trước bàn thờ. */
/** người nghe điện thoại, tay phải khung áp máy vào tai */
export const Nghe: React.FC<RoiP & { sang?: boolean; trai?: boolean }> = ({ sang = true, trai, ...k }) => { const m = trai ? -1 : 1, h: P2 = [k.x + m * 60 * k.s, k.y - 284 * k.s]; return <g><Roi {...k} khongP={!trai} khongT={trai} /><DienThoai x={k.x + m * 55 * k.s} y={k.y - 296 * k.s} s={k.s * 0.6} r={m * -10} sang={sang} /><Roi {...k} chiTay khongT={!trai} khongP={trai} t={trai ? h : k.t} p={trai ? k.p : h} /></g>; };
/** nền bàn thờ mờ phía sau cho cận mặt */
export const NenTho: React.FC<{ x?: number; s?: number; y?: number; trong?: boolean; canh?: boolean }> = ({ x = 700, s = 1.5, y = 1240, trong, canh }) => <g><Gian y={1500} /><BanTho x={x} y={y} s={s} trong={trong} canh={canh} /><rect x={-300} y={-300} width={1680} height={2600} fill="#16101E" opacity={0.35} /></g>;

const NhaBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), { f, o, mc } = useNhip("Nha", variant);
  // bìa
  if (has("bia")) return <g><Gian y={1420} /><BanTho x={540} y={1000} s={1.18} chay={0.3} /><AnhSang a="dem" x={540} y={620} r={1150} k={0.85} /><Loe x={540} y={560} r={520} k={0.45} />
    <Mat who="csTuanTang" x={235} y={900} R={165} e="sad" mieng="sad" mat="to" nhin={3} hoi /><Oi k={0.5} /></g>;
  // 1: Hà đặt bát canh trước ảnh mẹ, Tuấn đứng sát máy, điện thoại áp tai
  if (has("mo")) return <g><Gian y={1400} /><BanTho x={620} y={980} s={1.08} chay={0.25} /><Roi who="csHaTang" x={850} y={1720} s={2.15} lung t={[790, 1010]} p={[930, 1010]} cui={3} /><AnhSang a="dem" x={600} y={760} r={1150} k={0.75} /><Loe x={620} y={560} r={520} k={0.4} />
    <Nghe who="csTuanTang" x={300} y={2080} s={3.35} e="sad" mieng="sad" mat="to" nhin={2 + Math.sin(f / 24) * 2} trai run={0.6} /><Oi k={0.45} /></g>;
  // 2: cận mặt Tuấn, sau vai là ảnh mẹ
  if (has("tuan")) return <g><NenTho x={860} y={1010} s={1.35} /><AnhSang a="dem" x={760} y={760} r={1100} k={0.7} /><Mat who="csTuanTang" x={430} y={960} R={270} e="sad" mieng="sad" mat={f % 90 > 60 ? "to" : "mo"} nhin={Math.sin(f / 30) * 3} hoi run={0.5} /><Oi k={0.45} /></g>;
  // 2c: bàn thờ nhìn thẳng, tay Tuấn chỉnh khung ảnh cho ngay
  if (has("lap")) return <g><Gian y={1560} /><BanTho x={540} y={1180} s={1.22} canh={false} chay={0.1} /><AnhSang a="dem" x={540} y={760} r={1050} k={0.8} /><Loe x={540} y={680} r={560} k={0.45} /><Roi who="csTuanTang" x={330} y={2330} s={3.4} lung p={[600, 1165]} t={[210, 1800]} /><Oi k={0.5} /></g>;
  // 9b: Tuấn quay lưng trước bàn thờ, tờ lịch 49 ngày
  if (has("giu")) return <g><Gian y={1500} /><BanTho x={600} y={1100} s={1.1} chay={0.6} /><g transform="translate(170 560)"><rect x={-90} y={-130} width={180} height={260} fill="#FFF" stroke={L} strokeWidth={6} /><rect x={-90} y={-130} width={180} height={60} fill={DO} stroke={L} strokeWidth={6} /><text x={0} y={-86} fontFamily={FONT} fontWeight={800} fontSize={34} fill="#FFF" textAnchor="middle">CÒN</text><text x={0} y={66} fontFamily={FONT} fontWeight={800} fontSize={116} fill="#2A2638" textAnchor="middle">49</text><text x={0} y={112} fontFamily={FONT} fontWeight={700} fontSize={32} fill="#2A2638" textAnchor="middle">ngày</text></g><AnhSang a="dem" x={600} y={760} r={1150} k={0.8} /><Roi who="csTuanTang" x={330} y={2050} s={2.7} lung cui={5} dau={-3} /><Oi k={0.45} /></g>;
  // 11: Tuấn nghe máy cạnh bàn thờ, mắt lần tới bát canh
  if (has("nghe")) return <g><Gian y={1460} /><BanTho x={700} y={1060} s={1.2} chay={0.4} /><AnhSang a="dem" x={760} y={800} r={1100} k={0.78} /><Loe x={900} y={900} r={380} k={0.4} /><Nghe who="csTuan" x={260} y={2000} s={3} e={f > 70 ? "surprised" : "neutral"} mieng="sad" mat={f > 70 ? "to" : "mo"} nhin={len(f, 50, 84, -2, 6)} trai dau={len(f, 50, 84, 0, 5)} /><Oi k={0.45} /></g>;
  // 11c: Tuấn cứng mặt
  if (has("so")) return <g><NenTho x={900} y={1080} s={1.5} canh /><AnhSang a="dem" x={760} y={800} r={1050} k={0.8} /><Mat who="csTuan" x={420} y={940} R={285} e="surprised" mieng="sad" mat="to" nhin={5} hoi run={0.8} /><Oi k={0.5} /></g>;
  // 21: bàn nước: cọc tiền, giấy bán đất; hai chủ nợ đứng ngoài cửa
  if (has("coc")) return <g><Gian y={1180} /><g><rect x={560} y={330} width={420} height={850} fill="#C9D4D0" stroke={L} strokeWidth={7} /><Quang x={770} y={700} r={420} k={0.7} c="#FFFFFF" /><rect x={560} y={1000} width={420} height={180} fill="#B8694C" /><Roi who="csNo1" x={680} y={1150} s={1.45} e="angry" t={[718, 930]} p={[640, 920]} gt={9} gp={-9} /><Roi who="csNo2" x={880} y={1160} s={1.42} e="determined" t={[912, 945]} p={[846, 936]} gt={9} gp={-9} /><path d="M560 1180 V330 H980 V1180" fill="none" stroke={L} strokeWidth={36} /><path d="M560 1180 V330 H980 V1180" fill="none" stroke={GU} strokeWidth={24} /></g>
    <Roi who="csVuong" x={300} y={1850} s={2.75} e="neutral" mieng="happy" mat="mo" nhin={5} o={o} p={[520, 1440]} dau={3} /><path d="M-300 1470 H1380 V2300 H-300Z" fill={GU} stroke={L} strokeWidth={7} /><path d="M-300 1400 H1380 V1480 H-300Z" fill={GU_S} stroke={L} strokeWidth={7} />
    <g transform="translate(600 1440)">{vach(6).map((_, i) => <g key={i} transform={`translate(${(i % 3) * 104 - 60} ${-Math.floor(i / 3) * 46})`}><rect x={-50} y={-46} width={100} height={44} fill={i % 2 ? "#5E9AC8" : "#4E8AB8"} stroke={L} strokeWidth={5} /><rect x={-14} y={-46} width={28} height={44} fill="#F6F2E6" stroke={L} strokeWidth={3} /></g>)}</g><Roi who="csVuong" x={300} y={1850} s={2.75} chiTay khongT p={[500, 1420]} /><AnhSang a="som" x={620} y={900} r={1400} k={0.7} /><Oi k={0.35} /></g>;
  // 21c: mắt Tuấn đảo từ cọc tiền sang nhà giấy
  if (has("dao")) return <g><Gian y={1500} /><g transform="translate(930 1330)"><NhaGiay x={0} y={0} s={1.15} /></g><g transform="translate(130 1300)">{vach(6).map((_, i) => <g key={i} transform={`translate(${(i % 2) * 130 - 80} ${-Math.floor(i / 2) * 60})`}><rect x={-62} y={-58} width={124} height={56} fill="#5E9AC8" stroke={L} strokeWidth={6} /><rect x={-16} y={-58} width={32} height={56} fill="#F6F2E6" stroke={L} strokeWidth={4} /></g>)}</g><rect x={-300} y={1300} width={1680} height={1100} fill={GU} stroke={L} strokeWidth={6} /><AnhSang a="chieu" x={540} y={820} r={1200} k={0.8} /><Mat who="csTuan" x={540} y={880} R={250} e="sad" mieng="sad" mat="to" nhin={Math.sin(f / 11) * 7} hoi run={0.5} /><Oi k={0.45} /></g>;
  // 24: đêm: Hà ngủ gục cạnh mâm bát, điện thoại rung sáng trên phản
  if (has("rung")) return <g><Gian y={1240} /><BanTho x={760} y={900} s={0.86} chay={0.8} /><path d="M-300 1300 H1380 L1500 1640 H-420Z" fill={GU_S} stroke={L} strokeWidth={8} /><rect x={-420} y={1640} width={1920} height={90} fill={GU_D} stroke={L} strokeWidth={7} />{vach(5).map((_, i) => <path key={i} d={`M-300 ${1340 + i * 62} H1400`} stroke={GU} strokeWidth={5} />)}
    <Roi who="csHa" x={270} y={1560} s={2.1} ngoi mat="nham" mieng="neutral" dau={18} cui={10} /><g>{vach(5).map((_, i) => <path key={i} d={`M${660 - 60} ${1440 - i * 20} q8 -26 60 -26 q52 0 60 26Z`} fill="#F6F7F3" stroke={L} strokeWidth={4} />)}{vach(4).map((_, i) => <path key={i} d={`M${820 - 60} ${1450 - i * 20} q8 -26 60 -26 q52 0 60 26Z`} fill="#F6F7F3" stroke={L} strokeWidth={4} />)}</g><AnhSang a="demSau" x={640} y={1300} r={1050} />
    <g transform={`translate(${620 + Math.sin(f * 1.4) * 4} 1560) rotate(${78 + Math.sin(f * 1.3) * 2})`}><DienThoai x={0} y={0} s={1.5} sang /></g><Oi k={0.5} /></g>;
  // 25: Tuấn vớ chìa khóa, chạy ngang bàn thờ
  if (has("chay")) { const x = len(f, 0, 60, 60, 620); return <g><Gian y={1460} /><BanTho x={560} y={1060} s={1.1} trong chay={0.9} /><AnhSang a="demSau" x={560} y={700} r={1000} /><Roi who="csTuan" x={x} y={1880} s={2.3} e="surprised" mieng="sad" mat="to" nhin={5} ng={6} cui={Math.abs(Math.sin(f / 4)) * 5} t={[x - 130, 1560 + Math.sin(f / 4) * 40]} p={[x + 130, 1560 - Math.sin(f / 4) * 40]} /><Oi k={0.5} /></g>; }
  // 25b: đứng sững
  if (has("sung")) return <g><NenTho x={930} y={1090} s={1.5} trong /><AnhSang a="demSau" x={700} y={760} r={1100} /><Loe x={860} y={620} r={420} k={0.35} /><Mat who="csTuan" x={400} y={960} R={280} e="surprised" mieng="sad" mat="to" nhin={7} dau={4} hoi run={1} /><Oi k={0.5} /></g>;
  return <g><Gian y={1400} /><BanTho x={540} y={1020} s={1.1} /><AnhSang a="dem" x={540} y={760} r={1200} k={0.8} /><Oi k={0.4} /></g>;
};

/* cận hai anh em cãi nhau ở cửa bếp, mặt chia hai nửa khung: meConSongMat */
export const MatBg: React.FC<{ variant?: string; o?: number }> = ({ variant, o: oNgoai }) => {
  const has = useHas(variant), nh = useNhip("Mat", variant), f = nh.f, o = oNgoai ?? nh.o;
  const nenBep = <g><Nen c={["#8A6A48", "#A9814F", "#6E4E34"]} y={2300} />{vach(12).map((_, i) => <path key={i} d={`M${-40 + i * 104} -300 V2300`} stroke="#7A5A38" strokeWidth={5} opacity={0.6} />)}<Quang x={900} y={1300} r={620} k={0.7} c="#FF9A3A" /></g>;
  const nenSan = <g><Troi g="ngay" y={1100} mx={900} my={200} /><Cong x={620} y={1250} s={0.9} /><SanGach y={1250} /></g>;
  // 12c Tuấn ấp úng
  if (has("tuan12")) return <g>{nenBep}<Mat who="csTuan" x={540} y={900} R={285} e="sad" mieng="sad" mat="mo" nhin={-6} o={o} dau={-4} hoi /><AnhSang a="bep" x={820} y={1100} r={1200} k={0.75} /><Oi k={0.4} /></g>;
  // 12b Hà ngẩng lên, giận
  if (has("ha12")) return <g>{nenBep}<Mat who="csHaTang" x={540} y={900} R={285} e="angry" mieng="sad" mat="to" nhin={4} o={o} /><AnhSang a="bep" x={820} y={1100} r={1200} k={0.75} /><Oi k={0.4} /></g>;
  // 12d Hà run giọng, nước mắt
  if (has("haKhoc")) return <g>{nenBep}<Mat who="csHaTang" x={540} y={880} R={310} e="cry" mieng="cry" mat="uot" nhin={4} o={o} run={0.8} /><AnhSang a="bep" x={820} y={1100} r={1200} k={0.7} /><Oi k={0.45} /></g>;
  // 13 Tuấn há miệng rồi im; Hà quay lưng thổi lửa phía sau
  if (has("im")) return <g>{nenBep}<Roi who="csHaTang" x={860} y={1560} s={1.7} xom lung /><Mat who="csTuan" x={400} y={920} R={280} e="sad" mieng={f > 60 ? "neutral" : "sad"} mat={f % 80 > 58 ? "nham" : "mo"} nhin={f > 60 ? 0 : 6} o={f > 34 && f < 58 ? 0.45 : 0} hoi /><AnhSang a="bep" x={860} y={1200} r={1200} k={0.8} /><Oi k={0.45} /></g>;
  // 20b sợ
  if (has("so20")) return <g><Troi g="som" y={1500} /><Cong x={760} y={1500} s={1} /><SanGach y={1500} /><g transform="translate(880 1480)"><NhaGiay x={0} y={0} s={1.35} /></g><AnhSang a="lanh" x={540} y={800} r={1300} k={0.7} /><Mat who="csTuan" x={370} y={920} R={270} e="surprised" mieng="sad" mat="to" nhin={7} hoi run={0.8} /><Oi k={0.4} /></g>;
  // 38: Hà gào giữa sân
  if (has("haGao")) return <g>{nenSan}<Mat who="csHa" x={540} y={880} R={320} e="cry" mieng="cry" mat="uot" o={o * 1.25} run={1.6} /><AnhSang a="den" x={540} y={820} r={1300} k={0.5} /><Oi k={0.45} /></g>;
  // 39b: Hà: "Mẹ tha, con không tha!"
  if (has("haKhong")) return <g>{nenSan}<Mat who="csHa" x={540} y={880} R={330} e="angry" mieng="cry" mat="uot" nhin={-3} o={o * 1.2} run={1} /><AnhSang a="den" x={540} y={820} r={1300} k={0.5} /><Oi k={0.45} /></g>;
  return <g>{nenBep}</g>;
};
export const NHA: Record<string, BgTap> = {
  meConSongNha: { label: "Gian thờ nhà vôi xanh: bàn thờ gỗ gụ có ảnh cụ bà ngồi ghế, bát canh bốc khói; người vẽ sẵn", variants: { noi: "người nói mở miệng theo giọng", mo: "Hà đặt bát canh, Tuấn nghe điện", tuan: "cận mặt Tuấn", lap: "Tuấn lập bàn thờ", giu: "tờ lịch còn 49 ngày", nghe: "Tuấn nhìn bát canh", so: "cận mặt sợ", coc: "ông Vượng đặt cọc tiền", dao: "mắt đảo giữa tiền và nhà giấy", rung: "đêm, điện thoại rung", chay: "chạy ngang bàn thờ", sung: "đứng sững", bia: "ảnh bìa" }, render: (v) => <NhaBg variant={v} /> },
  meConSongMat: { label: "Cận mặt Tuấn, Hà (bếp, sân)", variants: { noi: "người nói mở miệng theo giọng", tuan12: "Tuấn ấp úng", ha12: "Hà giận", haKhoc: "Hà khóc", im: "Tuấn há miệng rồi im", so20: "Tuấn sợ nhà giấy", haGao: "Hà gào", haKhong: "Hà không tha" }, render: (v) => <MatBg variant={v} /> },
};
void [DaiToi, Khoi, XeMay, Chu, DA_HA, THAN, KIM];
