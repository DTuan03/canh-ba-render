import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AoTreo, BanChinh, BanCoBay, Bui, Chieu, DaiLed, DaiToi, DenDo, DienThoaiChan, GachHoa, Khoi, len, LN, Lua, MamMoPhu, ManHinh, MayIn, MayQuet, Oi, P, Quang, R, r01, useHas, type TrangThai } from "./MayQuetChung";
import { Ng } from "./MayQuetNguoi";

/* ĐIỆN THẦY TRÁC (mayQuetDien): nhìn thẳng vào ban chính. Ban chính lệch trái, BAN CÔ BẢY ở góc trái, MÀN HÌNH TO trên chân đứng bên phải,
 * MÁY QUÉT trên bàn con chân cao giữa chiếu (đỉnh mặt kính y≈1150 ở cỡ thường). Hai cột gỗ mít tiền cảnh hai bên.
 * gio: ngay (mặc định) · dem (khuya, chỉ đèn thờ và màn hình) · hau (đêm canh hầu tạ: đèn lồng đỏ, khách ngồi kín hai mé chiếu, điện thoại giơ lên) */
const TT: TrangThai[] = ["cho", "quay", "can", "khong", "luu", "tat", "muoi"];
/** khách ngồi hai mé chiếu (quay nghiêng vào giữa), một số giơ điện thoại sáng */
const KhachNgoi: React.FC<{ dt?: boolean; ngac?: boolean }> = ({ dt, ngac }) => { const f = useCurrentFrame(); const T: [string, number, number, number][] = [["k1", 40, 1330, 380], ["k3", 120, 1360, 400], ["k5", 60, 1470, 440], ["k7", 150, 1520, 460], ["k2", 40, 1640, 500]];
  const Ph: [string, number, number, number][] = [["k4", 1040, 1330, 380], ["k6", 960, 1360, 400], ["k8", 1030, 1470, 440], ["k1", 940, 1520, 460], ["k3", 1040, 1650, 500]];
  return <g>{[...T.map((k) => [...k, 0] as const), ...Ph.map((k) => [...k, 1] as const)].sort((a, b) => a[2] - b[2]).map(([w, x, y, s, ben], i) => <g key={i}><Ng who={w} x={x} y={y} size={s} p="sit" e={ngac && i % 2 ? "surprised" : "neutral"} flip={ben === 1} seed={i * 7} />
    {dt && i % 2 === 0 && <g transform={`translate(${x + (ben ? -s * 0.14 : s * 0.14)} ${y - s * 0.78 + Math.sin(f / 20 + i) * 3})`}><R x={-16} y={-28} w={32} h={56} f="#16181E" k={3} r={5} /><R x={-12} y={-23} w={24} h={44} f="#BFE6FF" k={0} r={2} /><Quang x={0} y={0} r={46} k={0.6} c="#BFE6FF" /></g>}</g>)}</g>; };
const CDien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), hau = has("hau"), dem = has("dem") || hau, gan = has("gan"), xa = has("xa");
  const tt = TT.find((k) => has(k)) ?? "cho", lua = has("lua") ? 1 : 0;
  const tuong = dem ? "#4A2E22" : "#E2B86A", tuongToi = dem ? "#2E1C16" : "#C89A50";
  const z = has("goc") ? "translate(540 1060) scale(2.3) translate(-140 -820)" : gan ? "translate(540 1250) scale(1.45) translate(-560 -1180)" : xa ? "translate(540 1100) scale(0.86) translate(-540 -1100)" : undefined;
  return <g>
    <g transform={z}>
      {/* tường, xà, mái */}<rect x={-400} y={-400} width={1880} height={1420} fill={tuong} /><rect x={-400} y={-400} width={1880} height={560} fill={tuongToi} />
      {[60, 1020].map((x) => <R key={x} x={x - 30} y={-300} w={60} h={1310} f={dem ? "#3A2418" : "#8A5A34"} k={6} />)}
      <R x={-400} y={150} w={1880} h={56} f={dem ? "#3A2418" : "#7A4A2A"} k={7} /><DaiLed y={214} />
      {/* cửa sổ con tiện bên phải (ngày có nắng) */}{!dem && <g><R x={1100} y={420} w={160} h={320} f="#FFF0B0" k={6} />{[1130, 1170, 1210].map((x) => <path key={x} d={`M${x} 420 V740`} stroke="#8A5A34" strokeWidth={8} />)}<Quang x={1180} y={600} r={300} k={0.5} c="#FFF2B0" /></g>}
      <BanChinh x={430} y={1000} s={0.58} toi={dem} khongBien={gan || has("goc")} />
      <BanCoBay x={110} y={1000} s={0.52} moi={has("moiKhong") ? "khong" : has("moiChay") ? "chay" : "dung"} rung={has("rung") ? 1 : 0} thang={has("thang")} toi={dem} />
      {[[250, 236, 0], [640, 236, 1], [930, 236, 2]].map(([x, y, i]) => <DenDo key={i} x={x} y={y} s={hau ? 0.85 : 0.7} i={i} day={20} />)}
      <GachHoa y={1000} toi={dem} />
      <Chieu y0={1040} y1={1960} x0={360} x1={620} toi={dem} />
      {has("mam") && <MamMoPhu x={430} y={1090} s={0.75} />}
      {has("ao") && <AoTreo x={250} y={1290} s={0.62} />}
      {hau && <g>{/* hầu dâng ngồi hai bên chỗ thanh đồng trước ban, cung văn ngồi mé chiếu */}<Ng who="hd1" x={300} y={1110} size={300} p="sit" seed={3} /><Ng who="hd2" x={560} y={1110} size={300} p="sit" flip seed={5} /><Ng who="cv" x={700} y={1130} size={320} p="sit" flip seed={9} /></g>}
      {has("khach") && !hau && <g>{[["k2", 900, 1240, 420], ["k6", 980, 1280, 440], ["k3", 1060, 1330, 460]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} p={i === 0 ? "hold" : "idle"} flip seed={i * 4} them={i === 0 ? { prop: "tap:mayQuetPhieu" } : undefined} />)}</g>}
      {/* màn hình to, máy in, máy quét */}<ManHinh x={830} y={1250} s={0.62} tt={tt} lua={lua} />
      <MayIn x={700} y={1290} s={0.6} nha={has("in") ? len(f, 10, 60, 0, 1) : 0} />
      {!has("khongMay") ? <MayQuet x={520} y={1520} s={1} den={tt === "khong" ? "do" : tt === "tat" ? "tat" : "xanh"} day={[790, 1250]} /> : <g><ellipse cx={520} cy={1520} rx={90} ry={16} fill="#000" opacity={0.2} /><path d="M440 1500 q80 20 160 0" stroke="#6A4A2A" strokeWidth={4} fill="none" opacity={0.6} /></g>}
      {has("live") && <DienThoaiChan x={950} y={1560} s={0.95} />}
      {hau && <KhachNgoi dt={has("dt")} ngac={has("ngac")} />}
      {lua > 0 && <g><Quang x={520} y={1100} r={520} k={0.5 + Math.sin(f / 3) * 0.08} c="#FF9A3A" /></g>}
    </g>
    {/* cột tiền cảnh */}{has("cot") && <g><R x={-40} y={-300} w={150} h={2600} f={dem ? "#2A1810" : "#6A4226"} k={8} /><path d="M70 -300 V2300" stroke={dem ? "#4A2A1A" : "#8A5A34"} strokeWidth={10} /></g>}
    {dem ? <Bui n={10} c="#FFD8A0" o={0.35} /> : <Bui n={14} />}
    <Oi k={dem ? 0.5 : 0.22} />{has("ga") && <DaiToi y={400} h={680} k={0.85} />}
  </g>;
};

/* GIAN TRONG (mayQuetTrong): phòng nhỏ sau điện, bàn gỗ, laptop, dây cáp sang máy quét để trên bàn, quạt cây, giá sách; cửa gian bên trái mở sang chỗ bà Nhài ngồi khâu.
 * gio: ngay | dem (mặc định) · khau: bà Nhài ngồi khâu áo hầu thuê bên gian cạnh (qua khung cửa) · hoi: hồi tưởng màu nâu cũ */
const CTrong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = !has("ngay"), hoi = has("hoi");
  return <g>
    <rect x={-300} y={-300} width={1680} height={1500} fill={dem ? "#2A2A34" : "#D8C8A0"} />{/* vôi cũ loang */}<ellipse cx={820} cy={420} rx={220} ry={120} fill={dem ? "#22222C" : "#C8B488"} opacity={0.7} />
    {/* khung cửa gian bên */}<R x={60} y={300} w={360} h={900} f={dem ? "#1A1416" : "#8A6A44"} k={8} /><R x={84} y={324} w={312} h={876} f={dem ? "#3A2A22" : "#E8D2A0"} k={0} />{has("khau") && <g><Quang x={240} y={760} r={260} k={0.7} c="#FFC870" /><Ng who="nhai" x={240} y={1150} size={520} p="sit" seed={2} /><g transform="translate(300 1030)"><P d="M-80 0 Q0 -30 90 10 L70 60 Q0 40 -90 50Z" f="#E8E0F0" w={4} /><path d="M-60 20 H60" stroke="#C82A22" strokeWidth={4} /></g><Lua x={130} y={900} s={0.9} /></g>}
    {/* giá sách, lịch tường, ổ điện */}<R x={640} y={220} w={360} h={320} f={dem ? "#3A2A22" : "#9A6A3E"} k={6} />{[300, 390, 480].map((y) => <path key={y} d={`M644 ${y} H996`} stroke={LN} strokeWidth={5} />)}{Array.from({ length: 12 }).map((_, i) => <R key={i} x={660 + (i % 6) * 54} y={232 + Math.floor(i / 6) * 90} w={34} h={62} f={["#C83A2A", "#2A6AC8", "#E8C24A", "#3A8A5A", "#8A5AB0", "#E8E0D0"][i % 6]} k={3} />)}
    <R x={1010} y={600} w={120} h={160} f="#F2EEE4" k={4} /><rect x={1010} y={600} width={120} height={36} fill="#C82A22" /><path d="M1024 660 H1116 M1024 690 H1100 M1024 720 H1110" stroke="#8A8A9A" strokeWidth={4} />
    {/* sàn */}<rect x={-300} y={1200} width={1680} height={1100} fill={dem ? "#3A2620" : "#A8703E"} /><path d="M-300 1200 H1380" stroke={LN} strokeWidth={8} />
    {/* bàn gỗ, laptop, máy quét thử, cáp */}<P d="M300 1300 H1100 L1140 1380 H260Z" f={dem ? "#5A3A26" : "#8A5A34"} w={8} /><R x={290} y={1380} w={840} h={40} f={dem ? "#3E2618" : "#6A4226"} k={7} />{[320, 1080].map((x) => <R key={x} x={x} y={1420} w={30} h={420} f={dem ? "#3E2618" : "#6A4226"} k={6} />)}
    <g transform="translate(720 1300)"><Quang x={0} y={-140} r={360} k={dem ? 0.8 : 0.3} c="#8AD8FF" /><P d="M-190 0 L-160 -250 H160 L190 0Z" f="#3A3E48" w={7} /><R x={-150} y={-238} w={300} h={220} f="#0A1418" k={4} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-130 + (i % 2) * 30} y={-214 + i * 32} width={len(f, i * 8, i * 8 + 20, 0, 140 + r01(i, 3) * 100)} height={10} fill={["#5AE08A", "#7AC8FF", "#E8C24A"][i % 3]} />)}<P d="M-220 0 H220 L200 30 H-200Z" f="#9AA0AA" w={6} /></g>
    <g transform="translate(470 1290) scale(0.6)"><MayQuet x={0} y={0} ban={false} den={has("luu") ? "xanh" : "tat"} /></g><path d="M530 1270 Q600 1320 560 1350 Q520 1380 600 1390" stroke="#2A2E38" strokeWidth={6} fill="none" />
    {has("ghe") && <g transform="translate(540 1760)"><P d="M-130 -560 Q-140 -620 -100 -640 H100 Q140 -620 130 -560 V-150 H-130Z" f="#7A4A2A" w={8} /><R x={-100} y={-600} w={200} h={40} f="#9A6238" k={5} /><P d="M-170 -150 H170 L150 -100 H-150Z" f="#9A6238" w={7} />{[-150, 150].map((a) => <path key={a} d={`M${a} -100 V0`} stroke={LN} strokeWidth={14} />)}</g>}
    {/* quạt cây, cốc trà, đèn bàn */}<g transform="translate(1180 1700)"><path d="M0 0 V-360" stroke={LN} strokeWidth={12} /><ellipse cx={0} cy={0} rx={70} ry={14} fill="#3A3E48" stroke={LN} strokeWidth={5} /><circle cx={0} cy={-420} r={90} fill="#C8D0D8" stroke={LN} strokeWidth={6} opacity={0.9} />{[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={-420} rx={80} ry={18} fill="#8A96A4" transform={`rotate(${f * 24 + i * 60} 0 -420)`} />)}</g>
    <g transform="translate(980 1296)"><P d="M-24 0 L-20 -50 H20 L24 0Z" f="#F2EEE4" w={5} /><ellipse cx={0} cy={-50} rx={20} ry={5} fill="#A86A2A" /><Khoi x={0} y={-56} h={90} o={0.3} /></g>
    {dem && <g><Quang x={420} y={1180} r={200} k={0.4} c="#FFE0A0" /></g>}
    {hoi && <rect x={-300} y={-300} width={1680} height={2600} fill="#8A6A3A" opacity={0.4} />}
    <Oi k={dem ? 0.55 : 0.25} />{has("hoi") && <Oi k={0.5} c="#3A2410" />}</g>;
};

/** BÌA: đêm canh hầu, màn hình to đỏ KHÔNG CĂN, thầy Trác quát, bà Nhài nhấc ngón tay khỏi máy; mọi thứ quan trọng trên y≈1130 */
const CBia: React.FC = () => { const f = useCurrentFrame(); return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#2E1C16" />
  <R x={-300} y={60} w={1680} h={44} f="#3A2418" k={6} /><DaiLed y={112} />
  <g transform="translate(-80 -40) scale(0.9)"><BanCoBay x={190} y={980} s={0.5} toi rung={0.4} /></g>
  {[[120, 140, 0], [960, 140, 2]].map(([x, y, i]) => <DenDo key={i} x={x} y={y} s={0.7} i={i} day={30} />)}
  <ManHinh x={540} y={1190} s={0.8} tt="khong" chan={false} />
  <GachHoa y={880} toi /><Chieu y0={900} y1={1960} x0={420} x1={700} toi />
  <MayQuet x={540} y={1330} s={0.85} den="do" />
  {[["k1", 60, 1040, 340], ["k5", 150, 1080, 360], ["k4", 1020, 1040, 340], ["k8", 930, 1080, 360]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} p="sit" e="surprised" flip={(x as number) > 540} seed={i * 5} />)}
  <Ng who="nhai" x={190} y={1420} size={640} p="idle" e="sad" seed={2} />
  <Ng who="trac" x={880} y={1440} size={700} p="point" e="angry" flip seed={4} />
  <Quang x={600} y={300} r={600} k={0.4 + Math.sin(f / 8) * 0.05} c="#FF3A2A" /><Oi k={0.45} /></g>; };

export const DIEN_BG: Record<string, BgTap> = {
  mayQuetDien: { label: "Điện thầy Trác (Đông Anh, dựng): ban chính lệch trái, ban Cô Bảy góc trái, màn hình to bên phải, máy quét vân tay trên bàn con giữa chiếu; người đứng y≈1560 size 600–760", outdoor: false,
    variants: { ngay: "ban ngày (mặc định)", dem: "khuya vắng", hau: "đêm canh hầu tạ: đèn lồng, hầu dâng, cung văn, khách ngồi kín hai mé", dt: "(hau) khách giơ điện thoại", ngac: "(hau) khách sững sờ",
      cho: "màn hình chờ: Đặt ngón trỏ", quay: "vân tay quay như la bàn", can: "ra căn Cô Bảy", muoi: "ra căn Ông Hoàng Mười", khong: "chữ đỏ KHÔNG CĂN", luu: "đã lưu vân tay", tat: "màn hình tắt",
      in: "máy in nhả phiếu", rung: "lục lạc rung", thang: "khói hương đứng thẳng", moiKhong: "đôi bó mồi đã cầm đi", moiChay: "đôi bó mồi cháy dở", ao: "áo tím treo mắc", mam: "mâm lễ mở phủ", live: "điện thoại phát trực tiếp trên chân máy",
      khach: "khách xếp hàng bên phải", lua: "ánh lửa mồi hắt lên màn hình", khongMay: "máy đã bị thu, chỉ còn vết", cot: "cột gỗ tiền cảnh trái", gan: "gần (quanh máy)", goc: "gần (góc ban Cô Bảy)", xa: "lùi xa", ga: "dải tối đỡ chữ gà gáy" }, render: (v) => <CDien variant={v} /> },
  mayQuetTrong: { label: "Gian trong nhà thầy Trác: bàn gỗ, laptop, máy quét thử nối cáp, giá sách, quạt cây; cửa gian bên trái. Người ngồi bàn y≈1700", outdoor: false,
    variants: { dem: "đêm (mặc định)", ngay: "ngày", ghe: "ghế tựa gỗ giữa bàn (người ngồi x≈0.5, y≈1600)", khau: "bà Nhài ngồi khâu bên gian cạnh", luu: "máy quét thử sáng", hoi: "hồi tưởng, phủ màu nâu cũ" }, render: (v) => <CTrong variant={v} /> },
  mayQuetBia: { label: "Bìa tập máy quét căn: màn hình to KHÔNG CĂN, bà Nhài, thầy Trác quát (vẽ sẵn)", outdoor: false, render: () => <CBia /> },
};
