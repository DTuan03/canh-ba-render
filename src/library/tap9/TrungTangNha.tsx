import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chieu, Chu, CUA, CUA_D, DanNguyet, DenTang, GiayKeO, HinhNhan, HomLanh, LinhSang, MamTran, Oi, Quang, QuanTai, r01, Rap, Toi, TUONG, TUONG_D, useHas, VongHoa } from "./TrungTangChung";
import { KIM, L, len, Roi, useNoi, vach, XOM, type P2 } from "./TrungTangNguoi";

/* GIAN GIỮA NHÀ TANG (nhà cấp bốn ba gian của bố mẹ Tèo ở Hưng Hà, dựng): tường vôi xanh ngọc nhạt, xà gỗ, ban thờ gia tiên treo cao,
 * quạt trần; giữa gian QUAN TÀI phủ vải đỏ trên mễ, trước là LINH SÀNG (ảnh thờ bố), bên phải HÒM LẠNH inox; nền gạch hoa, chiếu cói trải trước.
 * Ngày: nắng xiên qua cửa phải · Đêm: đèn tuýp trắng xanh + đèn thờ đỏ · Trưa ngày thứ ba: canh hầu, mâm lễ, cung văn, xóm đứng kín sân. */
type Gio = "ngay" | "dem" | "chieu" | "trua";
/** khăn phủ diện bay lên khi tung (gốc = tâm) */
const KhanBay: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g transform={`translate(${x} ${y - t * 260}) rotate(${-20 + t * 50}) scale(${1 + t * 0.3})`} opacity={1 - Math.max(0, t - 0.75) * 4}><path d="M-120 -40 Q-60 -90 20 -70 Q110 -60 130 10 Q60 -10 0 30 Q-70 50 -130 20Z" fill="#C8201E" stroke={L} strokeWidth={4} /><path d="M-130 20 Q-70 50 0 30 Q60 -10 130 10" stroke={KIM} strokeWidth={5} fill="none" /></g>;
/** lá sớ trấn giấy vàng viền đỏ (thầy cầm hai tay). gốc = tâm */
const So: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-40} y={-90} width={80} height={180} fill="#F2D27A" stroke={L} strokeWidth={3} /><rect x={-32} y={-82} width={64} height={164} fill="none" stroke="#C8281E" strokeWidth={2.4} />{vach(6).map((_, i) => <path key={i} d={`M-22 ${-60 + i * 24} H22`} stroke="#8A3A1A" strokeWidth={2.4} />)}</g>;
/** ba nén hương cầm tay (gốc = nắm tay), khói */
const HuongTay: React.FC<{ x: number; y: number }> = ({ x, y }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y})`}>{[-8, 0, 8].map((c) => <g key={c}><path d={`M${c} 0 L${c * 2} -130`} stroke="#C8382A" strokeWidth={4} /><circle cx={c * 2} cy={-132} r={4} fill="#FF7A3A" /></g>)}<path d={`M0 -136 ${vach(6).map((_, k) => `Q${Math.sin(f / 18 + k) * 26} ${-160 - k * 34} ${Math.sin(f / 24 + k * 1.3) * 14} ${-176 - k * 34}`).join(" ")}`} stroke="#F4F0E8" strokeWidth={4} fill="none" opacity={0.55} strokeLinecap="round" /></g>; };

/** GIAN GIỮA nhìn thẳng vào linh sàng. children = người (vẽ giữa nền và lớp ánh sáng) */
const Gian: React.FC<{ gio: Gio; hau?: boolean; mam?: boolean; giay?: boolean; children?: React.ReactNode }> = ({ gio, hau, mam, giay = true, children }) => {
  const f = useCurrentFrame(), dem = gio === "dem";
  return (
    <g strokeLinejoin="round">
      <rect x={-300} y={-300} width={1680} height={1500} fill={dem ? "#5A7068" : TUONG} />
      {vach(9).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={200 + r01(i, 3) * 800} rx={40 + r01(i, 4) * 90} ry={16 + r01(i, 5) * 40} fill={TUONG_D} opacity={0.35} />)}
      <path d="M-300 700 H1380 V1180 H-300Z" fill={TUONG_D} opacity={0.35} /><path d="M-300 700 H1380" stroke="#6A8A7E" strokeWidth={6} />
      {/* xà, kèo gỗ */}<rect x={-300} y={-300} width={1680} height={230} fill="#4A3020" /><path d="M-300 -70 H1380" stroke={L} strokeWidth={12} />{vach(9).map((_, i) => <path key={i} d={`M${-300 + i * 200} -300 V-70`} stroke="#2E1C12" strokeWidth={20} />)}
      {/* quạt trần quay */}<g transform="translate(540 30)"><path d="M0 -100 V-20" stroke="#3A3A3E" strokeWidth={8} /><ellipse cx={0} cy={-10} rx={34} ry={14} fill="#E8E8E2" stroke={L} strokeWidth={4} />{[0, 120, 240].map((a) => { const g = ((f * 14 + a) * Math.PI) / 180; return <ellipse key={a} cx={Math.cos(g) * 130} cy={-6 + Math.sin(g) * 18} rx={110} ry={14} fill="#E2E0D6" stroke={L} strokeWidth={3} opacity={0.9} />; })}</g>
      {/* ban thờ gia tiên treo cao */}<g transform="translate(540 330)"><rect x={-210} y={0} width={420} height={34} fill="#6A3A1E" stroke={L} strokeWidth={5} /><rect x={-150} y={-170} width={300} height={170} fill="#8A2420" stroke={L} strokeWidth={5} /><rect x={-120} y={-146} width={240} height={110} fill="#C89A3A" opacity={0.55} /><path d="M-190 34 L-160 90 M190 34 L160 90" stroke="#4A2A14" strokeWidth={12} />{[-80, 80].map((c) => <rect key={c} x={c - 16} y={-60} width={32} height={60} fill="#E8C040" stroke={L} strokeWidth={3} />)}<Quang x={0} y={-60} r={160} k={dem ? 0.7 : 0.3} c="#FF4A3A" /><circle cx={0} cy={-20} r={10} fill="#FF3A2A" /></g>
      {/* lịch tờ trái, đèn tuýp */}<g transform="translate(140 380)"><rect x={-60} y={0} width={120} height={150} fill="#F6F2E6" stroke={L} strokeWidth={4} /><rect x={-60} y={0} width={120} height={38} fill="#C8282E" /><Chu x={0} y={118} s={60} c="#C8282E" a="middle" b={800}>18</Chu></g>
      <g transform="translate(860 200)"><rect x={-130} y={-14} width={260} height={28} rx={14} fill={dem ? "#F6FAFF" : "#E8ECEE"} stroke={L} strokeWidth={4} />{dem && <Quang x={0} y={60} r={700} k={0.45} c="#DCEBFF" />}</g>
      {/* cửa buồng phải: rèm hoa */}<g><rect x={960} y={420} width={260} height={760} fill={CUA_D} stroke={L} strokeWidth={8} /><path d="M970 430 Q1030 700 990 1170 H1210 V430Z" fill="#C8A8B8" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M${1010 + i * 40} 440 Q${1030 + i * 40} 800 ${1000 + i * 42} 1160`} stroke="#A88898" strokeWidth={4} fill="none" />)}</g>
      {/* vòng hoa hai bên */}<VongHoa x={-10} y={1200} s={0.9} /><VongHoa x={1090} y={1200} s={0.9} bang="#3A4A8A" />
      {/* nền gạch hoa */}<path d="M-300 1120 H1380 V2300 H-300Z" fill={dem ? "#6A625A" : "#C8B89A"} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1150 + i * i * 10} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}{vach(14).map((_, i) => <path key={`d${i}`} d={`M${-300 + i * 130} 1120 L${-1200 + i * 290} 2300`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}
      <QuanTai x={540} y={1120} s={0.9} toi={dem} />
      <HomLanh x={930} y={1214} s={0.56} toi={dem} />
      <LinhSang x={540} y={1250} s={0.85} giay={giay} toi={dem} />
      <Chieu x={540} y={1300} w1={780} w2={1340} h={420} toi={dem} />
      {hau && <g>{/* mâm lễ, đôi nến đồng, ba hình nhân giấy dựng cạnh linh sàng */}<g transform="translate(250 1380)"><ellipse rx={110} ry={30} fill="#B8862A" stroke={L} strokeWidth={4} />{[-50, 0, 50].map((c, i) => <path key={c} d={`M${c - 26} -6 Q${c} -60 ${c + 26} -6Z`} fill={["#F2F0E6", "#E8D04A", "#C83A3A"][i]} stroke={L} strokeWidth={3} />)}</g><HinhNhan x={120} y={1300} s={0.62} ao="#3A6AB8" /><HinhNhan x={200} y={1290} s={0.6} ao="#C83A3A" /><HinhNhan x={60} y={1310} s={0.64} ao="#3A8A4A" /></g>}
      {mam && <MamTran x={300} y={1520} s={0.5} />}
      {children}
      {gio === "ngay" && <g><path d="M1380 300 L700 2300 L1380 2300Z" fill="#FFF2C8" opacity={0.16} /><Quang x={1200} y={700} r={700} k={0.35} c="#FFF2C0" /></g>}
      {gio === "chieu" && <g><path d="M1380 200 L500 2300 L1380 2300Z" fill="#FFC878" opacity={0.18} /><rect x={-300} y={-300} width={1680} height={2600} fill="#8A4A1A" opacity={0.1} /></g>}
      {gio === "trua" && <g><Quang x={540} y={-200} r={1200} k={0.35} c="#FFF6D8" /></g>}
      {dem && <g><Toi k={0.36} /><Quang x={540} y={980} r={520} k={0.45} c="#FF4A3A" /><Quang x={860} y={260} r={900} k={0.25} c="#DCEBFF" /></g>}
    </g>
  );
};
/** trưa hầu nhìn từ trong sân: rạp bạt trên đầu, xóm đứng kín hai bên và tiền cảnh quay lưng, gian giữa thu nhỏ ở sau */
const SanHau: React.FC<{ children?: React.ReactNode; truoc?: React.ReactNode }> = ({ children, truoc }) => (
  <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={2600} fill="#D8C8A0" />
    <g transform="translate(135 300) scale(0.75)"><Gian gio="trua" hau giay>{children}</Gian></g>
    {/* hiên, cột hai bên khung cửa gian */}{[100, 980].map((c) => <rect key={c} x={c - 34} y={-300} width={68} height={1600} fill="#D8C49A" stroke={L} strokeWidth={6} />)}
    <path d="M-300 1300 H1380 V2300 H-300Z" fill="#B4563E" opacity={0.0} />
    <Rap y={60} nang />
    {/* xóm hai bên mép */}
    {[[-40, 1500, 1.5, "x3"], [1120, 1520, 1.5, "x8"], [60, 1600, 1.6, "x2"], [1020, 1620, 1.6, "x4"]].map(([x, y, s, w], i) => <Roi key={i} who={w as string} x={x as number} y={y as number} s={s as number} e="sad" mieng="neutral" flip={(x as number) > 540} nhin={(x as number) > 540 ? -4 : 4} />)}
    {truoc}
  </g>
);

const GianBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Gian", variant);
  const THAY_SO = (x: number, y: number, s: number, extra?: Partial<React.ComponentProps<typeof Roi>>) => <g><Roi who="huynh" x={x} y={y} s={s} quy flip e="neutral" mat="xuong" mieng="neutral" nhin={-4} t={[x - 150 * s / 1.5, y - 250 * s / 1.5]} p={[x - 120 * s / 1.5, y - 236 * s / 1.5]} gt={-1} {...extra} /><So x={x - 140 * s / 1.5} y={y - 250 * s / 1.5} s={0.55 * s / 1.5} r={-8} /></g>;
  return (
    <g>
      {/* 1 · bìa: giá Quan áo đỏ ngồi chiếu trước linh sàng, hai tay trên gối, không cầm sớ thầy quỳ dâng; mâm đinh trấn */}
      {(has("mo") || has("bia")) && (() => { const B = has("bia"); return <g transform={B ? "translate(-250 -690) scale(1.46)" : undefined}><Gian gio="trua" mam giay>
        <Roi who="kieu" x={470} y={1610} s={1.6} quy e="neutral" mat={has("bia") ? "mo" : "xuong"} mieng="neutral" o={noi} t={[400, 1490]} p={[540, 1490]} />
        {THAY_SO(800, 1650, 1.5)}
      </Gian><Oi k={0.3} /></g>; })()}
      {/* 8 · sáng: thầy Huỳnh ngồi chiếu mở lịch vạn niên, bấm đốt tay; mẹ, chị em, họ hàng ngồi quanh */}
      {has("thay") && <g><Gian gio="ngay">
        <Roi who="x3" x={110} y={1560} s={1.3} quy e="sad" mieng="neutral" nhin={4} /><Roi who="x4" x={980} y={1560} s={1.3} quy flip e="neutral" mieng="neutral" nhin={-4} />
        <Roi who="huynh" x={400} y={1650} s={1.5} quy e="neutral" mat="xuong" mieng="neutral" nhin={2} t={[350, 1380]} p={[470, 1510]} gt={-1} />
        <g transform="translate(420 1560) rotate(-4)"><rect x={-90} y={-30} width={180} height={60} fill="#F4ECD8" stroke={L} strokeWidth={3} /><path d="M0 -30 V30" stroke={L} strokeWidth={2} /><rect x={-90} y={-30} width={180} height={14} fill="#C8382A" /></g>
        <Roi who="me" x={740} y={1660} s={1.5} quy flip e="sad" mieng="neutral" nhin={-4} t={[700, 1520]} p={[780, 1520]} />
        <Roi who="chi" x={900} y={1720} s={1.4} quy flip e="sad" mieng="neutral" nhin={-5} /><Roi who="teoKhoacTang" x={620} y={1760} s={1.45} quy lung />
      </Gian><Oi k={0.3} /></g>}
      {/* 8b · cận thầy bấm đốt ngón tay, nói */}
      {has("can") && <g><g transform="translate(-540 -900) scale(2)"><Gian gio="ngay" giay={false} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A3A34" opacity={0.25} />
        <Roi who="huynh" x={560} y={2300} s={3.3} e="neutral" mieng="neutral" o={noi} nhin={2} t={[420, 1240 + Math.sin(f / 9) * 6]} p={[760, 1720]} gt={-1} />
        <Oi k={0.45} /></g>}
      {/* 8c · thầy nói với mẹ: thầy quay lưng tiền cảnh trái, mẹ và hai chị em nhìn */}
      {has("phan") && <g><Gian gio="ngay">
        <Roi who="me" x={700} y={1600} s={1.6} quy flip e="sad" mieng="neutral" nhin={-4} t={[650, 1460]} p={[740, 1460]} /><Roi who="chi" x={900} y={1620} s={1.45} quy flip e="sad" mieng="neutral" nhin={-6} /><Roi who="teoKhoacTang" x={520} y={1640} s={1.5} quy flip e="sad" mieng="neutral" nhin={-3} />
        <Roi who="huynh" x={250} y={1900} s={2.2} quy e="neutral" mieng="neutral" o={noi} nhin={6} p={[420, 1520]} />
      </Gian><Oi k={0.35} /></g>}
      {/* 9b · thầy viết hạn vào giấy trên chiếu, mẹ quay lưng tiền cảnh phải */}
      {has("liet") && <g><Gian gio="ngay">
        <Roi who="huynh" x={420} y={1640} s={1.55} quy e="neutral" mat="xuong" mieng="neutral" nhin={3} t={[360, 1530]} p={[520, 1560 + Math.sin(f / 4) * 4]} />
        <GiayKeO x={470} y={1590} s={0.34} r={-80} />
        <Roi who="me" x={820} y={1900} s={2.1} quy lung />
      </Gian><Oi k={0.35} /></g>}
      {/* 9c · cận mẹ hỏi nhỏ */}
      {has("hoi") && <g><g transform="translate(-540 -900) scale(2)"><Gian gio="ngay" giay={false} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A3A34" opacity={0.3} />
        <Roi who="me" x={520} y={2350} s={3.3} e="sad" mieng="sad" o={noi} nhin={4} t={[420, 1760]} p={[620, 1760]} />
        <Oi k={0.45} /></g>}
      {/* 9d · thầy liếc sang hai chị em */}
      {has("liec") && <g><Gian gio="ngay">
        <Roi who="chi" x={260} y={1600} s={1.45} quy e="sad" mieng="neutral" nhin={3} /><Roi who="teoKhoacTang" x={430} y={1620} s={1.5} quy e="sad" mieng="neutral" nhin={4} />
        <Roi who="huynh" x={830} y={2150} s={2.8} flip e="neutral" mieng="neutral" o={noi} nhin={-9} />
      </Gian><Oi k={0.35} /></g>}
      {/* 12 · đêm canh: Tèo ngồi bên hòm lạnh, máy nén ù ù */}
      {has("canh") && <g><Gian gio="dem">
        <Roi who="teoKhoacTang" x={700} y={1600} s={1.6} ngoi e="sad" mat="mo" mieng="neutral" nhin={4} tham />
        <Roi who="chi" x={250} y={1640} s={1.4} ngoi e="sad" mat="nham" mieng="neutral" dau={14} />
      </Gian><Oi k={0.5} /></g>}
      {/* 14 · chiều: thầy quỳ bày đồ trấn ra mâm; mẹ đứng nhìn */}
      {has("bay") && <g><Gian gio="chieu" mam>
        <Roi who="huynh" x={470} y={1600} s={1.5} quy e="neutral" mat="xuong" mieng="neutral" nhin={-3} t={[330, 1520]} p={[420, 1500]} />
        <Roi who="me" x={820} y={1660} s={1.55} flip e="sad" mieng="neutral" nhin={-5} />
      </Gian><Oi k={0.35} /></g>}
      {/* 14c · thầy nói, tay chỉ mâm đinh; mẹ */}
      {has("tran") && <g><Gian gio="chieu" mam>
        <Roi who="me" x={780} y={1620} s={1.55} quy flip e="sad" mat="xuong" mieng="neutral" nhin={-5} t={[740, 1480]} p={[820, 1480]} />
        <Roi who="huynh" x={520} y={1640} s={1.6} quy e="neutral" mieng="neutral" o={noi} nhin={4} t={[360, 1540]} />
      </Gian><Oi k={0.35} /></g>}
      {/* 18b · đêm: chị gái ngủ gục bên hòm lạnh (nhà chỉ còn mẹ với hai chị em) */}
      {has("chiNgu") && <g><Gian gio="dem">
        <Roi who="chi" x={760} y={1600} s={1.6} ngoi e="sad" mat="nham" mieng="neutral" dau={18} cui={10} />
      </Gian><Oi k={0.55} /></g>}
      {/* 19b · cận bà Kiều trùm khăn đỏ ngồi trước linh sàng */}
      {has("khan") && <g><g transform="translate(-540 -1000) scale(2)"><Gian gio="trua" hau giay /></g>
        <Roi who="kieuPhu" x={540} y={2200} s={3.2} quy phu t={[400, 1960]} p={[680, 1960]} /><Oi k={0.4} /></g>}
      {/* 20 · khăn còn trùm, đưa một ngón tay về bên trái (ngang, không giơ thẳng) */}
      {has("chiTay") && <g><Gian gio="trua" hau>
        <Roi who="kieuPhu" x={560} y={1620} s={1.65} quy phu t={[300, 1360]} p={[640, 1500]} />
        <g transform="translate(300 1360)"><path d="M-6 -3 H-44" stroke={L} strokeWidth={13} strokeLinecap="round" /><path d="M-6 -3 H-44" stroke="#E2B892" strokeWidth={8} strokeLinecap="round" /></g>
        <Roi who="cv" x={150} y={1640} s={1.4} quy e="neutral" mat="xuong" mieng="neutral" t={[120, 1440]} p={[230, 1480]} /><DanNguyet x={170} y={1480} s={0.6} r={-60} />
      </Gian><Oi k={0.3} /></g>}
      {/* 20b · tung khăn: áo đỏ thêu rồng, khăn xếp đỏ; cung văn khựng tay */}
      {has("khai") && <g><Gian gio="trua" hau>
        <KhanBay x={560} y={1230} t={len(f, 0, 40, 0, 1)} />
        <Roi who="kieu" x={560} y={1620} s={1.65} quy e="neutral" mat="mo" mieng="neutral" t={[440, 1300 + len(f, 0, 30, 0, 180)]} p={[680, 1300 + len(f, 0, 30, 0, 180)]} />
        <Roi who="cv" x={150} y={1640} s={1.4} quy e="surprised" mieng="neutral" nhin={6} t={[120, 1440]} p={[230, 1480]} /><DanNguyet x={170} y={1480} s={0.6} r={-60} />
      </Gian><Oi k={0.3} /></g>}
      {/* 20c · cận ông cung văn ôm đàn nguyệt */}
      {has("cv") && <g><g transform="translate(-200 -1000) scale(2)"><Gian gio="trua" hau /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#3A2A1A" opacity={0.25} />
        <Roi who="cv" x={480} y={2250} s={3.1} quy e="neutral" mieng="neutral" nhin={7} t={[330, 1720]} p={[700, 1790]} /><DanNguyet x={560} y={1800} s={1.4} r={-58} />
        <Oi k={0.45} /></g>}
      {/* 21 · giá Quan cầm ba nén hương tấu trước linh sàng; thầy quỳ dâng sớ */}
      {has("huong") && <g><Gian gio="trua" hau>
        <Roi who="kieu" x={500} y={1600} s={1.6} quy e="neutral" mat="xuong" mieng="neutral" t={[470, 1310]} p={[530, 1310]} />
        <HuongTay x={500} y={1300} />
        {THAY_SO(830, 1660, 1.5)}
      </Gian><Oi k={0.3} /></g>}
      {/* 21b · giá không cầm sớ, quay nhìn mẹ (trái) */}
      {has("nhin") && <g><Gian gio="trua" hau>
        <Roi who="me" x={180} y={1680} s={1.5} quy e="sad" mieng="neutral" nhin={5} t={[140, 1540]} p={[220, 1540]} />
        <Roi who="kieu" x={520} y={1600} s={1.6} quy flip e="sad" mat="mo" mieng="neutral" nhin={-7} t={[450, 1490]} p={[590, 1490]} />
        {THAY_SO(850, 1660, 1.5)}
      </Gian><Oi k={0.3} /></g>}
      {/* 21c · cận giá Quan nói: hiền, nghiêm, buồn */}
      {has("quan") && <g><g transform="translate(-540 -1000) scale(2)"><Gian gio="trua" hau /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#3A1A10" opacity={0.2} />
        <Roi who="kieu" x={540} y={2250} s={3.3} quy e="sad" mat="mo" mieng="neutral" o={noi * 0.8} nhin={-3} t={[400, 1990]} p={[680, 1990]} />
        <Oi k={0.45} /></g>}
      {/* 22 · giá đặt tay lên nắp quan tài, nhìn ra sân, nói */}
      {has("tay") && <g><Gian gio="trua" hau>
        <Roi who="kieu" x={270} y={1240} s={1.5} e="sad" mat="mo" mieng="neutral" o={noi * 0.8} nhin={3} p={[380, 830]} gp={1} />
      </Gian><Oi k={0.3} /></g>}
      {/* 22b · bà Kiều ngồi sụp xuống chiếu (đã thăng); mẹ và Tèo nhìn nhau */}
      {has("sup") && <g><Gian gio="trua" hau>
        <Roi who="kieu" x={470} y={1620} s={1.5} ngoi e="sad" mat="nham" mieng="neutral" dau={10} cui={8} them={{ tap: "trungTangAoQuan" }} />
        <Roi who="me" x={760} y={1660} s={1.5} quy flip e="sad" mieng="neutral" nhin={4} /><Roi who="teoKhoacTang" x={930} y={1680} s={1.5} quy flip e="sad" mieng="neutral" nhin={-6} />
      </Gian><Oi k={0.3} /></g>}
      {/* 23 · chị Dĩnh cúi đặt tờ giấy xuống chiếu, cạnh tờ nhà Tèo; ông cụ và chị trẻ theo sau */}
      {has("dinh") && <g><Gian gio="trua" hau giay={false}>
        <GiayKeO x={600} y={1560} s={0.3} r={-84} /><GiayKeO x={720} y={1570} s={0.3} r={-92} />
        <Roi who="dinh" x={560} y={1650} s={1.55} quy e="sad" mat="xuong" mieng="neutral" nhin={4} t={[640, 1560]} p={[730, 1560]} dau={10} />
        <Roi who="ongCu" x={230} y={1560} s={1.35} e="sad" mieng="neutral" nhin={5} t={[290, 1310]} /><GiayKeO x={290} y={1300} s={0.18} r={-10} />
        <Roi who="chiTre" x={380} y={1580} s={1.35} e="sad" mieng="neutral" nhin={5} p={[450, 1330]} /><GiayKeO x={450} y={1320} s={0.18} r={8} />
        <Roi who="huynh" x={930} y={1640} s={1.5} flip e="surprised" mieng="neutral" nhin={-5} />
      </Gian><Oi k={0.3} /></g>}
      {/* 23b · chị Dĩnh nói (run mà rõ) */}
      {has("dinhNoi") && <g><g transform="translate(-540 -950) scale(2)"><Gian gio="trua" hau giay={false} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#3A2A1A" opacity={0.25} />
        <Roi who="dinh" x={560} y={2300} s={3.2} e="sad" mieng="sad" o={noi} nhin={-3} t={[420, 1760]} p={[700, 1760]} />
        <Oi k={0.45} /></g>}
      {/* 24c · thầy cười gượng rồi gắt, đứng dậy giữa chiếu */}
      {has("gat") && <g><Gian gio="trua" hau giay={false}>
        <GiayKeO x={480} y={1570} s={0.28} r={-84} /><GiayKeO x={600} y={1580} s={0.28} r={-90} /><GiayKeO x={720} y={1570} s={0.28} r={-96} /><GiayKeO x={840} y={1580} s={0.28} r={-88} />
        <Roi who="huynh" x={560} y={1400} s={1.6} e="angry" mieng="angry" o={noi} nhin={-2} t={[380, 1020]} p={[700, 1200]} />
        <Roi who="dinh" x={170} y={1700} s={1.5} quy e="sad" mieng="neutral" nhin={5} /><Roi who="me" x={960} y={1720} s={1.5} quy flip e="sad" mieng="neutral" nhin={-5} />
      </Gian><Oi k={0.3} /></g>}
    </g>
  );
};

/* ---------- trưa ngày thứ ba nhìn từ sân ---------- */
const HauBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const lung = (xs: [number, string][], y: number, s: number) => xs.map(([x, w], i) => <Roi key={i} who={w} x={x} y={y + (i % 2) * 30} s={s} lung />);
  return (
    <g>
      {/* 2d · giá Quan áo đỏ ngồi trên chiếu, thầy quỳ dâng sớ; xóm đứng xem */}
      {has("xa") && <SanHau truoc={lung([[60, "x6"], [330, "x1"], [640, "x7"], [940, "x5"]], 2200, 2.3)}>
        <Roi who="kieu" x={500} y={1610} s={1.6} quy e="neutral" mat="xuong" mieng="neutral" t={[430, 1490]} p={[570, 1490]} />
        <Roi who="huynh" x={800} y={1650} s={1.5} quy flip e="neutral" mat="xuong" mieng="neutral" t={[650, 1400]} p={[680, 1414]} /><So x={660} y={1400} s={0.55} r={-8} />
      </SanHau>}
      {/* 19 · bà Kiều trùm khăn đỏ ngồi trước linh sàng, cung văn ôm đàn, mâm đồ trấn, ba hình nhân; người xóm đứng kín sân. CÒN 1 GIỜ */}
      {has("hau") && <SanHau truoc={lung([[120, "x2"], [420, "x8"], [720, "x6"], [1000, "x1"]], 2240, 2.3)}>
        <MamTran x={720} y={1520} s={0.42} />
        <Roi who="kieuPhu" x={540} y={1610} s={1.6} quy phu t={[470, 1490]} p={[610, 1490]} />
        <Roi who="cv" x={170} y={1640} s={1.4} quy e="neutral" mat="xuong" mieng="neutral" t={[140, 1440]} p={[250, 1480]} /><DanNguyet x={190} y={1480} s={0.6} r={-60} />
        <Roi who="huynh" x={880} y={1640} s={1.45} quy flip e="neutral" mieng="neutral" nhin={-4} />
      </SanHau>}
      {/* 20d · giá Quan ngự, ngồi nghiêm; người xóm nín nhìn */}
      {has("ngu") && <SanHau truoc={lung([[30, "x5"], [300, "x3"], [760, "x4"], [1060, "x7"]], 2220, 2.4)}>
        <Roi who="kieu" x={540} y={1610} s={1.65} quy e="neutral" mat="mo" mieng="neutral" t={[470, 1490]} p={[610, 1490]} />
        <Roi who="cv" x={170} y={1640} s={1.4} quy e="surprised" mieng="neutral" nhin={6} t={[140, 1440]} p={[250, 1480]} /><DanNguyet x={190} y={1480} s={0.6} r={-60} />
        <Roi who="me" x={880} y={1660} s={1.45} quy flip e="sad" mieng="neutral" nhin={-4} />
      </SanHau>}
    </g>
  );
};

/* ---------- BUỒNG TRONG: giường gỗ, màn vén, đèn bàn vàng; cửa ra hiên (bên phải) thấy ghế mây ---------- */
const BuongBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const boNam = (nhin: number) => <g>
    {/* bố nằm nghiêng ngửa, đầu trái trên gối, chăn bông đắp tới ngực; mắt mở nhìn về cửa */}
    <ellipse cx={250} cy={1090} rx={90} ry={44} fill="#F2EEE2" stroke={L} strokeWidth={4} />
    <g transform="translate(650 1100) rotate(-90) scale(1.25) translate(-100 -384)"><Roi who="bo" x={100} y={384} s={1} e="sad" mat="mo" mieng="neutral" nhin={nhin} tham khongT khongP /></g>
    <path d="M330 1010 Q560 980 880 1010 L900 1150 Q600 1180 320 1160Z" fill="#7A9AB8" stroke={L} strokeWidth={5} /><path d="M330 1010 Q560 980 880 1010" stroke="#F2F2EC" strokeWidth={14} fill="none" />{vach(5).map((_, i) => <path key={i} d={`M${420 + i * 100} 1000 Q${430 + i * 100} 1080 ${410 + i * 100} 1160`} stroke="#5A7A98" strokeWidth={3} fill="none" />)}
  </g>;
  const phong = (children: React.ReactNode) => <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={1500} fill="#9AB4A8" /><rect x={-300} y={-300} width={1680} height={200} fill="#3E2A1C" />
    {/* cửa ra hiên phải: đêm ngoài trời xanh, ghế mây trên hiên */}<rect x={820} y={300} width={300} height={820} fill="#141C30" stroke={L} strokeWidth={10} /><g transform="translate(1000 1050) scale(0.45)"><rect x={-400} y={-80} width={800} height={90} fill="#5A3A30" /></g>
    <g transform="translate(980 1020) scale(0.4)"><GheMayNho /></g><rect x={806} y={290} width={30} height={840} fill={CUA} stroke={L} strokeWidth={4} />
    {/* tủ, ảnh cưới cũ trên tường, quần áo móc */}<g transform="translate(130 360)"><rect x={-80} y={0} width={160} height={200} fill="#6A4A2A" stroke={L} strokeWidth={5} /><rect x={-64} y={16} width={128} height={168} fill="#C8C2B0" /><circle cx={-16} cy={84} r={26} fill="#B8907A" /><circle cx={22} cy={90} r={24} fill="#C89E84" /></g>
    {/* giường gỗ, màn vén */}<path d="M120 900 H960 V1200 H120Z" fill="#7A4E2A" stroke={L} strokeWidth={8} /><rect x={140} y={1040} width={800} height={60} fill="#E8E0C8" stroke={L} strokeWidth={4} /><path d="M100 1200 V700 M980 1200 V700" stroke="#5A3418" strokeWidth={26} />
    <path d="M100 640 Q200 900 160 1100 M980 640 Q880 900 920 1100" stroke="#F2F2EA" strokeWidth={30} fill="none" opacity={0.8} /><path d="M100 640 H980" stroke="#F2F2EA" strokeWidth={16} opacity={0.8} />
    <path d="M-300 1200 H1380 V2300 H-300Z" fill="#6A5A48" />
    {/* bàn đầu giường: đèn bàn vàng, phích, lọ thuốc */}<g transform="translate(-20 1330)"><rect x={-120} y={-120} width={240} height={120} fill="#5A3A22" stroke={L} strokeWidth={5} /><path d="M0 -120 V-220" stroke="#3A3A3E" strokeWidth={8} /><path d="M-60 -220 L-40 -290 H40 L60 -220Z" fill="#F2D27A" stroke={L} strokeWidth={4} /><Quang x={0} y={-230} r={420} k={0.7} c="#FFD27A" /><rect x={50} y={-180} width={26} height={60} fill="#E8E8F0" stroke={L} strokeWidth={3} /></g>
    {children}
    <Toi k={0.22} c="#1A1008" /><Quang x={0} y={1100} r={900} k={0.25} c="#FFC870" />
  </g>;
  return (
    <g>
      {/* 5 · bố nằm, mắt mở hướng ra cửa; mẹ ngồi bên quạt nan */}
      {has("nam") && phong(<g>{boNam(0)}<Roi who="meNha" x={700} y={1640} s={1.6} flip ngoi e="sad" mat="xuong" mieng="neutral" nhin={-3} p={[580, 1380 + Math.sin(f / 6) * 20]} />
        <g transform={`translate(580 ${1380 + Math.sin(f / 6) * 20}) rotate(${Math.sin(f / 6) * 12})`}><path d="M0 0 L-40 -120 Q0 -150 40 -120Z" fill="#D8C08A" stroke={L} strokeWidth={4} />{[-24, -8, 8, 24].map((c) => <path key={c} d={`M0 0 L${c} -128`} stroke="#A88A5A" strokeWidth={2} />)}</g></g>)}
      {/* 16d · hồi ức đêm thứ Năm: mẹ cầm điện thoại bật loa áp sát tai bố */}
      {has("loa") && phong(<g>{boNam(0)}<Roi who="meNha" x={470} y={1560} s={1.6} ngoi e="cry" mat="khoc" mieng="sad" nhin={-6} dau={-8} p={[300, 1060]} gp={1} />
        <g transform="translate(300 1060) rotate(-20)"><rect x={-22} y={-40} width={44} height={80} rx={7} fill="#1E1E24" stroke={L} strokeWidth={3} /><rect x={-17} y={-32} width={34} height={60} fill="#9ADCB0" /><Quang x={0} y={0} r={90} k={0.5} c="#B8FFD0" /></g></g>)}
      {/* 13 · mẹ đứng ở cửa buồng, tay bám khung cửa, nhìn ra cái ghế mây ngoài hiên */}
      {has("cua") && phong(<g><Roi who="meNha" x={760} y={1760} s={2.2} lung e="sad" p={[830, 1080]} t={[690, 1300]} /></g>)}
    </g>
  );
};
/** ghế mây bé (nhìn qua cửa) */
const GheMayNho: React.FC = () => <g strokeLinejoin="round"><path d="M-130 0 L-140 -170 M130 0 L140 -170" stroke="#8E6E3E" strokeWidth={14} /><path d="M-170 -150 Q0 -120 170 -150 L150 -220 Q0 -244 -150 -220Z" fill="#B8945A" stroke={L} strokeWidth={7} /><path d="M-140 -210 Q-160 -390 0 -420 Q160 -390 140 -210Z" fill="#8E6E3E" stroke={L} strokeWidth={7} /></g>;

export const NHA_BG: Record<string, BgTap> = {
  trungTangGian: {
    label: "Gian giữa nhà tang ở quê Thái Bình (dựng): tường vôi xanh ngọc, ban thờ gia tiên treo cao, quạt trần; quan tài phủ vải đỏ, linh sàng có ảnh thờ ông cụ, hòm lạnh inox, vòng hoa, chiếu cói; người vẽ sẵn",
    variants: { noi: "người chính mở miệng theo giọng cảnh",  mo: "trưa: giá Quan áo đỏ ngồi chiếu, không cầm sớ thầy quỳ dâng, mâm đinh (nói)", bia: "như trên, phóng to nửa trên cho ảnh bìa", thay: "sáng: thầy mở lịch bấm tay, họ hàng ngồi quanh", can: "cận thầy bấm đốt tay (nói)",
      phan: "thầy quay lưng tiền cảnh nói với mẹ và hai chị em", liet: "thầy viết hạn vào giấy, mẹ quay lưng", hoi: "cận mẹ hỏi", liec: "thầy liếc sang hai chị em (nói)", canh: "đêm: Tèo ngồi canh bên hòm lạnh",
      bay: "chiều: thầy bày mâm đinh trấn, mẹ đứng", tran: "thầy nói, tay chỉ mâm đinh", chiNgu: "đêm: chị gái ngủ gục bên hòm lạnh", khan: "cận bà đồng trùm khăn phủ diện đỏ", chiTay: "trùm khăn, đưa một ngón tay về bên trái",
      khai: "tung khăn, áo đỏ thêu rồng; cung văn khựng", cv: "cận cung văn ôm đàn nguyệt", huong: "giá Quan tấu hương, thầy quỳ dâng sớ", nhin: "giá không cầm sớ, nhìn sang mẹ", quan: "cận giá Quan nói",
      tay: "giá đặt tay lên nắp quan tài (nói)", sup: "bà đồng ngồi sụp; mẹ và Tèo", dinh: "chị Dĩnh đặt giấy xuống chiếu, hai nhà theo sau", dinhNoi: "cận chị Dĩnh nói", gat: "thầy đứng giữa bốn tờ giấy, gắt" },
    render: (v) => <GianBg variant={v} />,
  },
  trungTangHau: {
    label: "Canh hầu trưa ở đám tang nhìn từ sân: rạp bạt trắng viền tím, cột hiên, gian giữa (linh sàng, quan tài) ở sau, người xóm quay lưng tiền cảnh",
    variants: { noi: "người chính mở miệng theo giọng cảnh",  xa: "giá Quan áo đỏ ngồi, thầy quỳ dâng sớ", hau: "bà đồng trùm khăn đỏ, cung văn, mâm đồ trấn", ngu: "giá Quan ngự, cung văn sững, mẹ" },
    render: (v) => <HauBg variant={v} />,
  },
  trungTangBuong: {
    label: "Buồng trong nhà quê: giường gỗ, màn vén, đèn bàn vàng, tủ gỗ; cửa ra hiên đêm thấy cái ghế mây",
    variants: { noi: "người chính mở miệng theo giọng cảnh",  nam: "bố ốm nằm mắt nhìn ra cửa, mẹ quạt nan", loa: "hồi ức: mẹ cầm điện thoại bật loa áp tai bố", cua: "mẹ đứng ở cửa buồng nhìn ra ghế mây" },
    render: (v) => <BuongBg variant={v} />,
  },
};
export type { P2 };
export { XOM };
