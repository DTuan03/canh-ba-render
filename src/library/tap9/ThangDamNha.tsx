import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BuaTa, Bui, CaiBay, Chu, DaiToi, GachVun, KhoiChay, MamLe, Oi, Quang, ThuocLoBan, To, TuiNilon, useHas, SAN1, SAN2, CHIEU_Y, BAT } from "./ThangDamChung";
import { ChieuNghi, NhaCat, O_GOC } from "./ThangDamNhaNen";
import { HH, L, len, Roi, useNoi, vach, type P2 } from "./ThangDamNguoi";

/* CẢNH TRONG NHÀ MỚI (mặt cắt, ThangDamNhaNen.tsx). Người đặt theo tọa độ gốc của mặt cắt rồi phóng (Z) quanh một điểm.
 * Mốc: vế một (mới) mũi bậc k = (110 + 66k, 1640 − 50k), lần hai 9 bậc (110 + 59k, 1640 − 44k); chiếu nghỉ y 1240, x 640–1010; vế hai mũi bậc k = (640 − 59k, 1240 − 50k);
 * cầu thang cũ mũi bậc k = (40 + 42k, 1640 − 50k); đầu thang tầng hai (mới) ~ (170, 845); ban thờ bố x 900 trên sàn tầng hai. */
/** phóng k lần quanh điểm (cx, cy) của mặt cắt, đưa điểm ấy về giữa khung */
const Z: React.FC<{ k: number; cx: number; cy: number; children: React.ReactNode }> = ({ k, cx, cy, children }) => <g transform={`translate(${540 - cx * k} ${960 - cy * k}) scale(${k})`}>{children}</g>;
const b1 = (k: number, n = 8): P2 => n === 9 ? [110 + 58.9 * k, 1640 - 44.4 * k] : [110 + 66.25 * k, 1640 - 50 * k];
const b2 = (k: number): P2 => [640 - 58.75 * k, 1240 - 50 * k];
const bc = (k: number): P2 => [40 + 42 * k, 1640 - 50 * k];
/** họ hàng đứng tầng một / tầng hai */
const HoHang: React.FC<{ d: [number, number, number, boolean?][]; nhin?: number }> = ({ d }) => <g>{d.map(([x, y, s, fl], i) => <Roi key={i} who={HH[i % 8]} x={x} y={y} s={s} flip={fl} e="neutral" mieng="neutral" nhin={fl ? -5 : 5} />)}</g>;

const Nha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant);
  return (
    <g>
      {/* BÌA, 1 · tối nhập trạch: giá Ông (quay lưng) đứng chân cầu thang đá, ngước nhìn lên; thầy Điển cầm cuộn thước đứng bên phải */}
      {(has("bia") || has("mo")) && (() => { const quay = has("mo") ? len(f, 40, 60, 0, 1) : 0; return <Z k={1.55} cx={380} cy={1330}><NhaCat gio="toi" thang="da" noi="day" banKhoi="len" banMoi />
        <Roi who="dien" x={640} y={1730} s={1.35} flip e="sad" mieng="neutral" nhin={-6} t={[560, 1520]} /><ThuocLoBan x={560} y={1525} s={0.55} r={180} dai={60} />
        <Roi who="ong" x={210} y={1710} s={1.42} lung dau={-6 + quay * 14} /><Oi k={0.5} /></Z>; })()}
      {/* 2 · cầu thang cũ đang bị đập dở, gạch vụn chất đống, bụi trắng */}
      {has("dap") && <Z k={1.2} cx={420} cy={1260}><NhaCat gio="ngay" thang="dap" noi="xay" /><GachVun x={330} y={1760} s={1.1} /><GachVun x={640} y={1730} s={0.8} n={14} /><Bui x={420} y={1300} r={360} k={0.3} /><Oi k={0.4} /></Z>}
      {/* 2c · hôm nhập trạch nhìn cả nhà: họ hàng đông hai tầng, giá Ông áo đỏ đứng ở chân cầu thang, thầy ở đầu thang */}
      {has("nhapXa") && <g><NhaCat gio="toi" thang="da" noi="day" banMoi /><HoHang d={[[420, 1760, 1.15], [560, 1780, 1.2, true], [760, 1750, 1.1, true], [880, 1790, 1.2, true], [330, 860, 0.95], [520, 865, 0.95, true]]} /><Roi who="dien" x={230} y={858} s={0.95} flip e="neutral" mieng="neutral" nhin={-4} /><Roi who="ong" x={180} y={1700} s={1.15} nhin={4} e="neutral" mieng="neutral" mat="xuong" /><MamLe x={900} y={1690} s={0.7} /><Oi k={0.45} /></g>}
      {/* 5b · nhà vừa xây xong: cầu thang cũ một vế thẳng, đầu thang chĩa vào ban thờ bố ở tầng hai */}
      {has("cu") && <g><NhaCat gio="sang" thang="cu" noi="trong" /><Oi k={0.4} /></g>}
      {/* 6b · thầy Điển kéo thước Lỗ Ban dọc cầu thang cũ, ông Kiệm đội mũ cối đứng sau, mẹ nép bên tường */}
      {has("do") && (() => { const keo = len(f, 10, 120, 80, 420); return <Z k={1.4} cx={430} cy={1360}><NhaCat gio="ngay" thang="cu" noi="xay" />
        <Roi who="me" x={700} y={1730} s={1.25} flip e="sad" mieng="sad" nhin={-6} t={[640, 1500]} gt={-1} /><Roi who="kiem" x={500} y={1740} s={1.25} flip e="neutral" mieng="neutral" nhin={-5} />
        <Roi who="dien" x={340} y={1760} s={1.3} flip e="neutral" mieng="neutral" nhin={-6} t={[250, 1500]} p={[380, 1560]} /><ThuocLoBan x={250} y={1500} s={0.75} r={-130} dai={keo} chu /><Oi k={0.4} /></Z>; })()}
      {/* 6c · thầy Điển lắc đầu nói với mẹ, cầm cuộn thước */}
      {has("thay") && <Z k={2.1} cx={400} cy={1420}><NhaCat gio="ngay" thang="cu" noi="xay" /><Roi who="me" x={560} y={1760} s={1.3} flip e="sad" mieng="sad" nhin={-7} /><Roi who="dien" x={330} y={1760} s={1.35} e="sad" mieng="neutral" nhin={6} o={noi} dau={Math.sin(f / 9) * 5} t={[280, 1560]} p={[420, 1500]} /><ThuocLoBan x={420} y={1500} s={0.6} r={0} dai={50} /><Oi k={0.45} /></Z>}
      {/* 6d · thầy Điển giơ cuộn thước chỉ lên đầu thang (chĩa vào ban thờ bố), nói tiếp; mẹ đứng sau lưng thầy */}
      {has("thayChi") && <Z k={1.5} cx={560} cy={1250}><NhaCat gio="ngay" thang="cu" noi="xay" /><Roi who="me" x={330} y={1760} s={1.3} e="sad" mieng="sad" nhin={5} dau={-6} /><Roi who="dien" x={560} y={1760} s={1.35} flip e="sad" mieng="neutral" nhin={-3} dau={-8} o={noi} p={[700, 1450]} t={[520, 1560]} /><ThuocLoBan x={700} y={1450} s={0.5} r={-40} dai={40} /><Oi k={0.45} /></Z>}
      {/* 6e · mẹ tái mặt, tay bấu vạt áo; Sởi (áo bomber) đứng sau nhìn mẹ */}
      {has("taiMat") && <Z k={2.6} cx={520} cy={1450}><NhaCat gio="ngay" thang="cu" noi="xay" /><Roi who="soi" x={680} y={1780} s={1.4} flip e="sad" mieng="sad" nhin={-7} /><Roi who="me" x={500} y={1770} s={1.35} e="sad" mieng="sad" tham mat="xuong" t={[450, 1590]} p={[550, 1590]} /><Oi k={0.5} /></Z>}
      {/* 7 · ông Kiệm vung búa tạ đập cầu thang cũ, bụi mù */}
      {has("dapThat") && (() => { const g = Math.sin(f / 5), r = -40 + g * 50, tay: P2 = [380 - 30 * g, 1450 + 20 * g]; return <Z k={1.4} cx={400} cy={1350}><NhaCat gio="ngay" thang="dap" noi="xay" /><GachVun x={300} y={1760} s={0.9} />
        <Roi who="kiem" x={470} y={1750} s={1.35} flip e="angry" mieng="neutral" nhin={-6} t={tay} p={[tay[0] + 20, tay[1] + 30]} /><BuaTa x={tay[0] + 10} y={tay[1] + 15} s={0.85} r={r} /><Bui x={330} y={1350} r={300} k={0.25 + Math.max(0, g) * 0.15} /><Oi k={0.4} /></Z>; })()}
      {/* 7b · cầu thang mới quay ngược đang ghép ván khuôn, chiếu nghỉ giữa; ngoài cửa sau xe ba gác chở đầy gạch vụn */}
      {has("khung") && <g><NhaCat gio="ngay" thang="khung" noi="xay" cuaMo xe={1} /><Roi who="kiem" x={820} y={1236} s={0.95} flip e="neutral" mieng="neutral" nhin={-4} t={[740, 1160]} /><Oi k={0.4} /></g>}
      {/* 9 · tối, mẹ ngồi bệt cạnh cửa, dốc túi nilon tiền chợ ra đếm tờ lẻ; ông Kiệm đứng chờ */}
      {has("dem") && (() => { const g = Math.sin(f / 6) * 10; return <Z k={2.0} cx={760} cy={1450}><NhaCat gio="toi" thang="xm" noi="trong" />
        <Roi who="kiem" x={900} y={1740} s={1.3} flip e="sad" mieng="neutral" nhin={-7} mat="xuong" /><Roi who="me" x={650} y={1790} s={1.2} ngoi e="neutral" mieng="neutral" mat="xuong" dau={6} t={[600 + g, 1640]} p={[720, 1650 - g]} />
        <TuiNilon x={560} y={1700} s={0.5} r={-60} mo />{vach(6).map((_, i) => <To key={i} x={640 + (i % 3) * 36} y={1690 + Math.floor(i / 3) * 14} s={0.22} r={-20 + i * 9} menh={([10, 20, 5, 10, 50, 20] as const)[i]} />)}<Oi k={0.5} /></Z>; })()}
      {/* 9b · ông Kiệm cầm nắm tiền lẻ, đứng nhìn mẹ một lúc lâu rồi quay đi */}
      {has("quayDi") && (() => { const di = f > 110; return <Z k={2.2} cx={820} cy={1430}><NhaCat gio="toi" thang="xm" noi="trong" />
        <Roi who="me" x={680} y={1790} s={1.2} ngoi e="neutral" mieng="neutral" mat="xuong" dau={6} />
        {di ? <Roi key="di" who="kiem" x={len(f, 110, 180, 900, 1000)} y={1740} s={1.3} e="sad" mieng="sad" mat="xuong" nhin={6} /> : <Roi key="dung" who="kiem" x={900} y={1740} s={1.3} flip e="sad" mieng="sad" nhin={-7} t={[860, 1560]} />}
        {!di && <g>{vach(3).map((_, i) => <To key={i} x={850 + i * 6} y={1555 - i * 6} s={0.22} r={-30 + i * 14} menh={([10, 20, 5] as const)[i]} />)}</g>}<Oi k={0.5} /></Z>; })()}
      {/* 10 · đêm, nhà trống; Sởi nằm chiếu trông vật liệu; trên tầng hai đèn thờ đỏ hắt xuống cầu thang; lịch khoanh ngày */}
      {has("nam") && <g><NhaCat gio="dem" thang="xm" noi="trong" lich="23" khoanh /><Roi who="soiAo" x={560} y={1745} s={1.0} ng={-90} e="neutral" mieng="neutral" /><Oi k={0.5} /></g>}
      {/* 10b · Sởi nằm, ánh điện thoại xanh lên mặt (23:48), mắt nhìn lên cầu thang */}
      {has("namGan") && <Z k={2.4} cx={360} cy={1600}><NhaCat gio="dem" thang="xm" noi="trong" /><Roi who="soiAo" x={560} y={1745} s={1.0} ng={-90} e="neutral" mieng="neutral" nhin={6} /><g transform="translate(330 1660) scale(0.16) rotate(-20)"><rect x={-172} y={-332} width={344} height={664} rx={40} fill="#16181E" stroke={L} strokeWidth={8} /><rect x={-150} y={-290} width={300} height={580} rx={14} fill="#1E2A4A" /><Chu x={0} y={-120} s={90} c="#FFF" a="middle" b={300}>23:48</Chu></g><Quang x={330} y={1660} r={160} k={0.5} c="#9AC8FF" /><Oi k={0.55} /></Z>}
      {/* 11b · đêm, khói một nén hương từ ban bố trườn sang đầu thang, chảy xuống theo tay vịn vế hai, xuống chiếu nghỉ */}
      {has("khoi") && (() => { const t = len(f, 0, 200, 0.05, 1); return <Z k={1.25} cx={560} cy={1060}><NhaCat gio="dem" thang="xm" noi="trong" banKhoi="" do1 tan />
        <KhoiChay d={`M900 ${SAN2 - 300} Q860 ${SAN2 - 230} 760 ${SAN2 - 160} Q520 ${SAN2 - 120} 330 ${SAN2 - 110} Q200 ${SAN2 - 100} 175 ${SAN2 - 112} L630 ${CHIEU_Y - 115} Q700 ${CHIEU_Y - 40} 800 ${CHIEU_Y - 14} L960 ${CHIEU_Y - 10}`} t={t} w={30} k={0.45} /><Oi k={0.5} /></Z>; })()}
      {/* 11d · sáng sớm, Sởi ngồi bậc dưới cùng; mẹ xách túi đi chợ ghé qua cửa sau */}
      {has("sang") && <Z k={1.7} cx={500} cy={1420}><NhaCat gio="sang" thang="xm" noi="trong" cuaMo /><Roi who="soiAo" x={330} y={1700} s={1.2} ngoi e="sad" mieng="sad" mat="xuong" /><Roi who="me" x={720} y={1720} s={1.15} flip e="neutral" mieng="neutral" nhin={-6} t={[680, 1560]} /><TuiNilon x={680} y={1620} s={0.45} /><Oi k={0.4} /></Z>}
      {/* 12 · sáng, thầy Điển bước từng bậc, miệng lẩm nhẩm đếm; số bậc hiện dần trên mũi bậc */}
      {has("demBac") && (() => { const n = Math.min(16, Math.floor(len(f, 5, 170, 0, 16.99))), k = Math.min(8, n), pos = n <= 8 ? b1(k) : b2(n - 8); return <Z k={1.18} cx={520} cy={1180}><NhaCat gio="ngay" thang="xm" noi="trong" />
        {vach(n).map((_, i) => { const q = i < 8 ? b1(i + 1) : b2(i - 7); return <g key={i}><circle cx={q[0] + (i < 8 ? -30 : 30)} cy={q[1] + 24} r={17} fill="#F6F2E4" stroke={L} strokeWidth={3} /><Chu x={q[0] + (i < 8 ? -30 : 30)} y={q[1] + 32} s={20} c="#2A2230" a="middle" b={800}>{String(i + 1)}</Chu></g>; })}
        <Roi who="dien" x={pos[0]} y={pos[1] + 4} s={0.95} flip={n > 8} e="neutral" mieng="neutral" nhin={n > 8 ? -5 : 5} /><Oi k={0.4} /></Z>; })()}
      {/* 12b · thầy đứng đầu thang tầng hai quay xuống nói; bậc trên cùng hiện chữ TỬ đỏ; mẹ dưới chân thang ngước lên */}
      {has("thayTu") && <Z k={1.35} cx={420} cy={1000}><NhaCat gio="ngay" thang="xm" noi="trong" />
        {["SINH", "LÃO", "BỆNH", "TỬ"].map((c, i) => { const q = b2(4 + i); return <Chu key={c} x={q[0] + 40} y={q[1] + 34} s={22} c={c === "TỬ" ? "#C8282A" : "#3A3440"} a="middle" b={900}>{c}</Chu>; })}
        <Roi who="dien" x={210} y={852} s={1.0} e="sad" mieng="neutral" nhin={4} o={noi} dau={Math.sin(f / 10) * 4} /><Roi who="me" x={130} y={1720} s={1.1} e="sad" mieng="sad" nhin={4} dau={-6} /><Oi k={0.4} /></Z>}
      {/* 13 · mẹ ngồi bệt ở chân cầu thang; thầy Điển cúi viết số lên mảnh giấy */}
      {has("giay") && <Z k={2.0} cx={420} cy={1460}><NhaCat gio="ngay" thang="xm" noi="trong" /><Roi who="me" x={250} y={1790} s={1.2} ngoi e="sad" mieng="sad" mat="xuong" tham /><Roi who="dien" x={560} y={1760} s={1.3} flip e="neutral" mieng="neutral" mat="xuong" dau={-6} t={[480, 1540]} p={[540, 1530]} />
        <g transform="translate(486 1540) rotate(-10)"><rect x={-44} y={-28} width={88} height={56} fill="#F6F2E4" stroke={L} strokeWidth={3} /><Chu x={0} y={6} s={13} c="#1E2A6A" a="middle" b={800}>90.000.000</Chu></g><Oi k={0.45} /></Z>}
      {/* 15 · đêm, cầu thang quây bạt xanh kín; trong bạt có đèn, bóng một người cầm búa in lên bạt */}
      {has("bat") && (() => { const go = (f % 70) < 6; return <g><NhaCat gio="dem" thang="bat" noi="trong" /><Quang x={560} y={1350} r={520} k={0.45} c="#7AB8FF" />
        <g opacity={0.45} transform={`translate(560 1600) scale(1.2)`}><path d="M-40 0 V-160 Q-44 -200 0 -210 Q44 -200 40 -160 V0Z" fill="#0A1A3A" /><circle cy={-240} r={34} fill="#0A1A3A" /><path d={`M30 -170 L${go ? 120 : 90} ${go ? -120 : -280}`} stroke="#0A1A3A" strokeWidth={20} strokeLinecap="round" /></g><Oi k={0.5} /></g>; })()}
      {/* 16 · gỡ bạt: cầu thang ốp đá bóng như gương, mười bảy bậc; ông Kiệm kéo tấm bạt xuống */}
      {has("goBat") && <g><NhaCat gio="ngay" thang="bat" bat={len(f, 10, 70, 1, 0)} noi="trong" /><Roi who="kiem" x={900} y={1740} s={1.15} flip e="neutral" mieng="neutral" nhin={-5} t={[800, 1640]} p={[850, 1630]} /><path d={`M620 1760 Q640 ${1700 - len(f, 10, 70, 0, 60)} 720 1690 Q790 ${1640 - len(f, 10, 70, 0, 40)} 860 1700 L880 1770 Z`} fill={BAT} stroke={L} strokeWidth={5} opacity={len(f, 10, 70, 0, 1)} /><Oi k={0.4} /></g>}
      {/* 16c · ông Kiệm đứng ở cửa sau, quay mặt ra ngoài, châm thuốc; khói thuốc */}
      {has("thuoc") && <Z k={2.3} cx={820} cy={1420}><NhaCat gio="ngay" thang="da" noi="trong" cuaMo /><Roi who="kiemTran" x={760} y={1740} s={1.3} e="sad" mieng="sad" mat="xuong" nhin={7} p={[850, 1450]} /><path d={`M856 1440 q${Math.sin(f / 10) * 20} -80 ${Math.sin(f / 14) * 10} -180`} stroke="#E8ECF0" strokeWidth={6} fill="none" opacity={0.5} /><Oi k={0.45} /></Z>}
      {/* 17 · thầy Điển vuốt tay dọc tay vịn đá mới, gật gù hài lòng */}
      {has("khen") && (() => { const v = len(f, 0, 120, 0, 1), tay: P2 = [b1(2, 9)[0] + v * 200, b1(2, 9)[1] - 120 - v * 150]; return <Z k={2.0} cx={300} cy={1380}><NhaCat gio="ngay" thang="da" noi="trong" /><Roi who="dien" x={b1(1.2, 9)[0] + 10} y={b1(1.2, 9)[1] + 50} s={1.3} e="happy" mieng="happy" nhin={6} o={noi} dau={Math.sin(f / 12) * 3} p={tay} /><Oi k={0.4} /></Z>; })()}
      {/* 18 · mười sáu tháng Chạp: nhà đông họ hàng, mâm lễ; thầy Điển trên tầng hai cạnh ban; ông Kiệm đứng ở chiếu nghỉ */}
      {has("nhap") && <g><NhaCat gio="toi" thang="da" noi="day" banMoi /><MamLe x={880} y={1700} s={0.75} /><HoHang d={[[360, 1770, 1.15], [520, 1790, 1.2, true], [700, 1760, 1.1, true], [150, 1800, 1.2]]} /><Roi who="dien" x={760} y={858} s={0.95} e="neutral" mieng="neutral" nhin={4} /><Roi who="kiem" x={880} y={1242} s={0.95} flip e="neutral" mieng="neutral" nhin={-4} /><Oi k={0.45} /></g>}
      {/* 20b · giá Ông đi thẳng xuống cầu thang từng bậc; họ hàng dạt sang hai bên */}
      {has("xuong") && (() => { const u = len(f, 0, 200, 0, 1), pos = u < 0.5 ? b2(8 - u * 16) : b1(9 - (u - 0.5) * 18, 9); return <Z k={1.2} cx={500} cy={1250}><NhaCat gio="toi" thang="da" noi="day" banMoi /><HoHang d={[[60, 1790, 1.15], [440, 1780, 1.2, true], [600, 1770, 1.15, true], [880, 1790, 1.2, true]]} /><Roi who="ong" x={pos[0]} y={pos[1] + 4} s={1.0} flip={u >= 0.5 ? false : true} e="neutral" mieng="neutral" mat="xuong" /><Oi k={0.45} /></Z>; })()}
      {/* 20c · tới bậc dưới cùng, giá Ông quay lại, ngước nhìn lên (nhìn nghiêng, mắt khép hờ) */}
      {has("chan") && <Z k={2.0} cx={300} cy={1380}><NhaCat gio="toi" thang="da" noi="day" banMoi /><Roi who="h3" x={520} y={1790} s={1.25} flip e="neutral" mieng="neutral" nhin={-6} /><Roi who="ong" x={240} y={1720} s={1.35} flip e="neutral" mieng="neutral" mat="xuong" dau={-10} nhin={-4} /><Oi k={0.5} /></Z>}
      {/* 21 · giá Ông (quay lưng, tiền cảnh) ở chân thang hỏi lên; thầy Điển đứng ở đầu thang tầng hai */}
      {has("hoi") && <Z k={1.3} cx={380} cy={1220}><NhaCat gio="toi" thang="da" noi="day" banMoi /><Roi who="dien" x={220} y={852} s={1.05} e="sad" mieng="neutral" nhin={2} /><Roi who="h5" x={420} y={860} s={0.95} flip e="neutral" mieng="neutral" /><Roi who="ong" x={210} y={1740} s={1.45} lung dau={-8} /><Oi k={0.45} /></Z>}
      {/* 21b · thầy Điển ở đầu thang, cuống, lí nhí đáp */}
      {has("bam") && <Z k={2.4} cx={250} cy={690}><NhaCat gio="toi" thang="da" noi="day" banMoi /><Roi who="dien" x={230} y={856} s={1.1} e="sad" mieng="sad" nhin={2} dau={4} o={noi * 0.8} t={[180, 720]} p={[290, 715]} /><ThuocLoBan x={260} y={720} s={0.5} r={0} dai={40} /><Oi k={0.5} /></Z>}
      {/* 25 · cả nhà quay lên nhìn thầy; thầy lùi một bước, tay nắm cuộn thước */}
      {has("lui") && (() => { const lui = len(f, 20, 60, 0, -40); return <Z k={1.3} cx={480} cy={1080}><NhaCat gio="toi" thang="da" noi="day" banMoi /><Roi who="dien" x={230 + lui} y={854} s={1.05} e="surprised" mieng="neutral" mat="to" nhin={3} t={[200 + lui, 720]} /><ThuocLoBan x={200 + lui} y={722} s={0.45} r={180} dai={30} /><HoHang d={[[480, 1780, 1.2, true], [640, 1770, 1.15, true], [330, 1790, 1.2]]} /><Roi who="soi" x={760} y={1245} s={1.0} flip e="angry" mieng="neutral" nhin={-6} dau={-6} /><Oi k={0.45} /></Z>; })()}
      {/* 25b · thầy Điển gắt, mặt đỏ, tay vung */}
      {has("gat") && <Z k={2.4} cx={250} cy={690}><NhaCat gio="toi" thang="da" noi="day" banMoi /><Roi who="dien" x={230} y={856} s={1.1} e="angry" mieng="angry" nhin={3} o={noi} dau={Math.sin(f / 6) * 3} p={[330, 690 + Math.sin(f / 5) * 20]} /><Oi k={0.5} /></Z>}
    </g>
  );
};

/* ---------- CHIẾU NGHỈ nhìn gần ---------- */
const [OX, OY] = O_GOC;
const Chieu: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Chieu", variant);
  return (
    <g>
      {/* 8 · hôm đổ chiếu nghỉ: cái Tẹt quỳ, ấn cả bàn tay xuống mặt xi măng ướt ở góc */}
      {has("an") && (() => { const an = len(f, 15, 45, -60, 0); return <g><ChieuNghi mat="uot" tay={f > 45} /><Roi who="tet" x={OX - 170} y={OY + 20} s={1.9} quy e="happy" mieng="happy" nhin={6} mat="xuong" p={[OX - 10, OY + an]} t={[OX - 260, OY - 20]} /><Oi k={0.45} /></g>; })()}
      {/* 8c · ông Kiệm ngồi xổm bên ô xi măng, cười, cầm bay; cái Tẹt ngồi cạnh ngắm tay mình */}
      {has("kiem") && <g><ChieuNghi mat="uot" /><Roi who="tet" x={OX - 520} y={OY + 60} s={2.0} quy e="happy" mieng="happy" nhin={6} mat="xuong" /><Roi who="kiem" x={OX - 200} y={OY + 200} s={2.6} quy e="happy" mieng="happy" nhin={6} o={noi} p={[OX - 30, OY + 60]} /><g transform={`translate(${OX - 30} ${OY + 60})`}><CaiBay x={0} y={0} s={1.2} r={60} /></g><Oi k={0.45} /></g>}
      {/* 11c · khói trườn xuống tới chiếu nghỉ, nằm lại phủ kín bàn tay rồi tan */}
      {has("khoiDong") && (() => { const k = f < 40 ? len(f, 0, 40, 0, 1) : len(f, 150, 230, 1, 0); return <g><ChieuNghi mat="xm" toi doThoRed khoi={k} /><KhoiChay d={`M-200 300 L280 900 Q520 1300 ${OX} ${OY}`} t={len(f, 0, 50, 0, 1)} w={22} k={len(f, 150, 230, 0.6, 0)} /><Oi k={0.55} /></g>; })()}
      {/* 16b · cái Tẹt quỳ trên chiếu nghỉ đá bóng, sờ khắp mặt đá, mếu máo */}
      {has("tet") && (() => { const g = Math.sin(f / 8) * 50; return <g><ChieuNghi mat="da" /><Roi who="tet" x={OX - 230} y={OY + 10} s={1.9} quy e="sad" mieng="sad" mat="khoc" t={[OX - 420 + g, OY + 40]} p={[OX - 40 - g, OY + 30]} /><Oi k={0.45} /></g>; })()}
      {/* 22 · giá Ông quỳ ở chiếu nghỉ, đặt bàn tay lên ô đá ở góc, giữ ở đó (mặt nghiêng, mắt khép) */}
      {has("datTay") && <g><ChieuNghi mat="da" /><Roi who="ongQuy" x={OX - 190} y={OY + 40} s={2.4} quy e="neutral" mieng="neutral" mat="nham" dau={8} nhin={5} p={[OX, OY - 20]} /><Oi k={0.5} /></g>}
      {/* 23 · ông Kiệm quỳ, rút cái bay trong túi áo, cạy ô đá ở góc; mẹ (vẫn mặc áo đỏ) ngồi sụp bên cạnh */}
      {has("cay") && (() => { const lat = len(f, 40, 120, 0, 1); return <g><ChieuNghi mat={lat > 0.5 ? "cay" : "da"} lat={lat} /><Roi who="ongQuy" x={OX - 560} y={OY + 40} s={2.2} quy e="sad" mieng="sad" mat="xuong" nhin={5} /><Roi who="kiemTrong" x={OX - 210} y={OY + 170} s={2.6} quy e="sad" mieng="sad" mat="xuong" dau={6} p={[OX - 20, OY - 10]} t={[OX - 120, OY + 20]} /><g transform={`translate(${OX - 20} ${OY - 10})`}><CaiBay x={0} y={0} s={1.3} r={120 - lat * 40} /></g><Oi k={0.45} /></g>; })()}
      {/* 23c · ông Kiệm quỳ bên ô xi măng trơ bàn tay, cúi đầu khai */}
      {has("khai") && <g><ChieuNghi mat="cay" lat={1} /><Roi who="kiemTran" x={OX - 230} y={OY + 200} s={2.7} quy e="sad" mieng="sad" mat="xuong" nhin={6} dau={8} o={noi} /><Oi k={0.45} /></g>}
      {/* 24b · hồi tưởng: đêm đầu trong bạt, ông Kiệm giơ búa lên rồi khựng lại nhìn bàn tay con bé */}
      {has("batGio") && (() => { const g = len(f, 0, 50, 0, 1), hy = OY - 200 - 480 * g; return <g><ChieuNghi mat="bat" /><Roi who="kiem" x={OX - 330} y={OY + 260} s={2.8} e="sad" mieng="sad" mat="xuong" dau={-4} nhin={6} t={[OX - 120, hy + 30]} p={[OX - 60, hy]} /><BuaTa x={OX - 90} y={hy - 40} s={1.6} r={20 - 10 * g} /><Oi k={0.5} /></g>; })()}
      {/* 25c · ông Kiệm (bỏ mũ) ngồi trên chiếu nghỉ, không nhìn thầy, nói */}
      {has("kiemNoi") && <g><ChieuNghi mat="cay" lat={1} /><Roi who="kiemTran" x={OX - 120} y={OY + 200} s={2.5} quy e="sad" mieng="sad" mat="xuong" nhin={6} o={noi} /><Oi k={0.45} /></g>}
      {/* 25d · ông Kiệm ngẩng lên, nhìn bàn tay trong ô xi măng, nói tiếp */}
      {has("kiemNoi2") && <g><ChieuNghi mat="cay" lat={1} /><Roi who="kiemTran" x={OX - 420} y={OY + 160} s={2.2} quy e="sad" mieng="sad" nhin={6} o={noi} dau={6} /><Oi k={0.45} /></g>}
      {/* 26 · bà Mến chống gậy đứng cạnh mẹ, nhìn bàn tay trong ô xi măng, nói chậm */}
      {has("men") && <g><ChieuNghi mat="cay" lat={1} /><Roi who="ong" x={OX - 450} y={OY + 200} s={2.3} quy e="sad" mieng="sad" mat="xuong" nhin={5} them={{ tap: "thangDamAoOngQuy" }} /><Roi who="baMen" x={OX - 120} y={OY + 120} s={2.4} e="sad" mieng="neutral" mat="xuong" nhin={5} o={noi * 0.7} t={[OX - 230, OY - 40]} /><path d={`M${OX - 230} ${OY - 40} L${OX - 250} ${OY + 120}`} stroke={L} strokeWidth={12} strokeLinecap="round" /><path d={`M${OX - 230} ${OY - 40} L${OX - 250} ${OY + 120}`} stroke="#8A6A40" strokeWidth={6} strokeLinecap="round" /><Oi k={0.45} /></g>}
      {/* 30 · đêm, cầu thang đá bóng, riêng ô góc chiếu nghỉ để trơ xi măng với bàn tay nhỏ và ngày tháng */}
      {has("tro") && <g><ChieuNghi mat="tro" toi doThoRed /><Oi k={0.55} /></g>}
      {/* 30b · gà gáy: mẹ cầm nén hương đi lên, bước qua ô xi măng; dải tối sau chữ CANH BA */}
      {has("ga") && (() => { const u = len(f, 0, 150, 0, 1); const mx = OX - 80 - u * 340, my = OY + 270 - u * 190, sm = 2.5 - u * 0.4, hx = mx + 46 * sm, hy = my - 210 * sm; return <g><ChieuNghi mat="tro" /><Roi who="me" x={mx} y={my} s={sm} lung p={[hx, hy]} /><path d={`M${hx} ${hy} l26 -140`} stroke="#B8282A" strokeWidth={6} /><circle cx={hx + 26} cy={hy - 140} r={6} fill="#FF8A2A" /><path d={`M${hx + 26} ${hy - 146} q${Math.sin(f / 9) * 14} -60 ${Math.sin(f / 13) * 8} -120`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.5} /><DaiToi y={180} h={900} k={0.75} /></g>; })()}
    </g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  thangDamNha: {
    label: "Nhà ống hai tầng mới xây (mặt cắt cả hai tầng): cầu thang cũ một vế đâm vào ban thờ / bị đập / cầu thang mới quay ngược có chiếu nghỉ (xi măng, quây bạt, ốp đá); ban thờ bố và ban Ông Hoàng Cả tầng hai",
    variants: { noi: "(ghép thêm) người đang nói nhép miệng", bia: "bìa: giá Ông ở chân thang đá", mo: "cảnh mở", dap: "cầu thang đang đập", nhapXa: "nhập trạch toàn cảnh", cu: "cầu thang cũ", do: "thầy kéo thước Lỗ Ban", thay: "thầy nói", thayChi: "thầy chỉ lên ban thờ, nói", taiMat: "mẹ tái mặt", dapThat: "búa tạ đập", khung: "ván khuôn thang mới", dem: "mẹ đếm tiền lẻ", quayDi: "ông Kiệm quay đi", nam: "đêm trông nhà", namGan: "nằm nhìn điện thoại", khoi: "khói chảy xuống thang", sang: "sáng sớm", demBac: "thầy đếm bậc", thayTu: "rơi chữ Tử", giay: "viết số tiền", bat: "quây bạt đêm", goBat: "gỡ bạt, đá bóng", thuoc: "ông Kiệm châm thuốc", khen: "thầy vuốt tay vịn", nhap: "nhập trạch", xuong: "giá Ông xuống thang", chan: "giá Ông ở bậc cuối", hoi: "giá Ông hỏi thầy", bam: "thầy đáp", lui: "thầy lùi", gat: "thầy gắt" },
    render: (v) => <Nha variant={v} />,
  },
  thangDamChieu: {
    label: "Chiếu nghỉ cầu thang nhìn gần (y≈1445 là ô góc có bàn tay trẻ con in xi măng): ướt / láng xi măng / ốp đá / ô góc để trơ / tấm đá cạy lên / trong bạt",
    variants: { noi: "(ghép thêm) người đang nói nhép miệng", an: "bé ấn tay vào xi măng", kiem: "ông Kiệm viết ngày", khoiDong: "khói đọng trên bàn tay", tet: "bé tìm bàn tay", datTay: "giá Ông đặt tay", cay: "cạy ô đá", khai: "ông Kiệm khai", batGio: "hồi tưởng giơ búa", kiemNoi: "ông Kiệm nói", kiemNoi2: "ông Kiệm nói tiếp", men: "bà Mến nói", tro: "ô xi măng trơ", ga: "gà gáy" },
    render: (v) => <Chieu variant={v} />,
  },
};
