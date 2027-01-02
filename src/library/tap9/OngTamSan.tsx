import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { CayNhan, CongDen, DanNguyet, DenNgoai, DienThoai, DenPin, HoiUc, KiemGo, Lut, ManClip, Nen1, Oi, Quang, SanGach, ThungGao, Troi, TuongDen, useHas, XomXa, len, r01 } from "./OngTamChung";
import { DA_TAM, L, Roi, useNoi, vach } from "./OngTamNguoi";

/* SÂN ĐỀN LÀNG (dựng): đền ba gian tường vôi trắng ngà, cột gỗ sẫm, mái ngói xám rêu, hiên gạch; sân gạch đỏ bạc màu có rêu; cây nhãn già; cổng hai trụ vôi.
 * Dùng cho: học múa ở sân (chiều), kiếm rơi, trẻ xóm quay điện thoại ở cổng, hiên đền tối (kiếm dựng góc hiên), cổng đền ngày lụt và đêm (ông Tám áo may ô), gánh gạo vào hiên. */
type Gio = "ngay" | "chieu" | "som" | "dem" | "toi";
/** nền sân nhìn vào đền: trời, cây nhãn, đền ba gian, sân gạch */
const NenSan: React.FC<{ g?: Gio; den?: boolean; cuaMo?: boolean }> = ({ g = "chieu", den, cuaMo = true }) => { const dem = g === "dem" || g === "toi"; return <g><Troi g={g} y={1000} mx={g === "chieu" ? 180 : 800} my={g === "chieu" ? 540 : 300} /><CayNhan x={-40} y={1000} s={1.1} toi={dem} /><DenNgoai x0={40} y0={0} s={1} g={g} den={den} cuaMo={cuaMo} /><SanGach y={1034} dem={dem} /></g>; };
/** đòn gánh hai bó lúa trên vai: gốc = vai */
const GanhLua: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), n = Math.sin(f / 6) * 5; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d={`M-150 ${-n} Q0 -24 150 ${n}`} stroke={L} strokeWidth={14} fill="none" /><path d={`M-150 ${-n} Q0 -24 150 ${n}`} stroke="#C8A86A" strokeWidth={8} fill="none" />{[-150, 150].map((c, i) => <g key={c} transform={`translate(${c} ${i ? n : -n})`}><path d="M0 0 V60" stroke={L} strokeWidth={5} /><path d="M-56 60 Q-40 -40 0 -50 Q40 -40 56 60 Q0 80 -56 60Z" fill="#D8B848" stroke={L} strokeWidth={4} transform="translate(0 70)" /><path d="M-36 90 H36" stroke="#8A6A2A" strokeWidth={5} />{[-20, 0, 20].map((k) => <path key={k} d={`M${k} 20 q6 -30 14 -14`} stroke="#E8C84A" strokeWidth={4} fill="none" />)}</g>)}</g>; };

const SanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("San", variant);
  return (
    <g>
      {/* 4 · ban ngày, Vận ngồi hiên đền ôm đàn nguyệt (thẻ tên người kể) */}
      {has("van") && <g><Troi g="ngay" y={1100} mx={840} my={300} /><DenNgoai x0={-250} y0={-300} s={1.5} g="ngay" cuaMo /><SanGach y={1250} />
        <Roi who="van" x={540} y={1400} s={1.9} ngoi mat="mo" mieng="neutral" nhin={-4} t={[440, 1200]} p={[600, 1170]} gt={1} gp={-1} /><DanNguyet x={470} y={1180} s={0.9} r={-55} />
        <Roi who="van" x={540} y={1400} s={1.9} chiTay ngoi t={[440, 1200]} p={[600, 1170]} gt={1} gp={-1} />
        <Oi k={0.3} /></g>}
      {/* 2b + 10 · sân đền chiều: Vận múa mẫu một đường kiếm; ông Tám bắt chước, hai tay ghì chuôi kiếm sát bụng, lưng khom (dáng cày) */}
      {has("mua") && <g><NenSan g="chieu" />
        <Roi who="van" x={300} y={1760} s={1.65} mat="mo" mieng="neutral" nhin={6} t={[180, 1500]} p={[360, 1300]} gt={1} gp={-1} dai={70} /><KiemGo x={360} y={1300} s={0.85} r={-150} />
        <Roi who="van" x={300} y={1760} s={1.65} chiTay t={[180, 1500]} p={[360, 1300]} gt={1} gp={-1} dai={70} />
        <Roi who="tam" x={780} y={1800} s={1.7} khom={18} cui={8} mat="xuong" mieng="neutral" t={[770, 1560]} p={[806, 1554]} gt={1} gp={-1} dai={62} /><KiemGo x={790} y={1556} s={0.85} r={-20} />
        <Roi who="tam" x={780} y={1800} s={1.7} khom={18} chiTay cui={8} t={[770, 1560]} p={[806, 1554]} gt={1} gp={-1} dai={62} />
        <Oi k={0.35} /></g>}
      {/* 10c · cận ông Tám thở, nói "chân cày quen rồi": kiếm gỗ ghì trước bụng */}
      {has("tho") && <g><g transform="translate(-540 -1000) scale(2)"><NenSan g="chieu" /></g>
        <Roi who="tam" x={540} y={2340} s={3.2} khom={8} cui={10} e="sad" mat="mo" mieng="neutral" o={has("noi") ? noi : 0} nhin={-3} t={[500, 1920]} p={[580, 1915]} gt={1} gp={-1} dai={110} /><KiemGo x={540} y={1916} s={1.3} r={-14} />
        <Roi who="tam" x={540} y={2340} s={3.2} khom={8} chiTay cui={10} t={[500, 1920]} p={[580, 1915]} gt={1} gp={-1} dai={110} />
        <Oi k={0.4} /></g>}
      {/* 11 · nhìn từ hiên ra cổng: kiếm gỗ rơi lăn trên gạch, ông Tám (lưng) cúi nhặt; ngoài cổng ba đứa trẻ xóm giơ điện thoại quay */}
      {has("roi") && <g><Troi g="chieu" y={1000} mx={300} my={520} /><XomXa y={996} s={0.8} /><TuongDen y={1000} h={220} x0={-300} x1={1380} mai={false} /><CongDen x={540} y={1000} s={1.0} mo={1} /><SanGach y={1000} />
        {[["tre1", 440, 1010, 0.62], ["tre2", 540, 1020, 0.6], ["tre3", 640, 1012, 0.64]].map(([w, x, y, s], i) => <g key={i}><Roi who={w as string} x={x as number} y={y as number} s={s as number} e="happy" mat="cuoi" mieng="happy" p={[(x as number) + 30, (y as number) - 250]} gp={-1} /><DienThoai x={(x as number) + 30} y={(y as number) - 262} s={0.14} r={-10} sang={0}><rect x={-160} y={-330} width={320} height={660} rx={20} fill="#2A2A30" /></DienThoai></g>)}
        <KiemGo x={400 + len(f, 0, 40, 60, 0)} y={1700} s={1.0} r={82 + len(f, 0, 40, 60, 0)} />
        <Roi who="tam" x={700} y={1860} s={2.0} lung khom={36} cui={10} t={[470, 1720]} p={[560, 1730]} gt={-1} gp={1} dai={120} />
        <Oi k={0.35} /></g>}
      {/* 11b · cận ba đứa trẻ xóm ở cổng đền giơ điện thoại quay, cười khúc khích; màn hình quay cảnh ông Tám múa */}
      {has("tre") && <g><Troi g="chieu" y={1300} mx={200} my={600} /><XomXa y={1296} s={1} /><CongDen x={540} y={1700} s={1.7} mo={1} /><SanGach y={1700} />
        {[["tre1", 230, 1930, 1.45, -6], ["tre2", 540, 1960, 1.5, 0], ["tre3", 850, 1940, 1.45, 6]].map(([w, x, y, s, n], i) => <g key={i}><Roi who={w as string} x={x as number} y={y as number} s={s as number} e="happy" mat="cuoi" mieng="happy" nhin={n as number} t={[(x as number) - 40, (y as number) - 560]} p={[(x as number) + 50, (y as number) - 570]} gt={1} gp={-1} />
          <DienThoai x={(x as number) + 6} y={(y as number) - 600} s={0.3} r={-6} sang={0.4}><ManClip quay><Roi who="tam" x={0} y={210} s={0.55} khom={18} cui={8} mat="xuong" t={[-4, 70]} p={[14, 68]} dai={30} /><KiemGo x={4} y={70} s={0.3} r={-18} /></ManClip></DienThoai>
          <Roi who={w as string} x={x as number} y={y as number} s={s as number} chiTay t={[(x as number) - 40, (y as number) - 560]} p={[(x as number) + 50, (y as number) - 570]} gt={1} gp={-1} /></g>)}
        <Oi k={0.35} /></g>}
      {/* 11c · ông Tám không nói gì, chỉ nhặt kiếm lên: cận lưng khom cúi, tay chạm chuôi kiếm trên gạch */}
      {has("nhat") && <g><g transform="translate(-300 -500) scale(1.6)"><NenSan g="chieu" /></g>
        <KiemGo x={300} y={1800} s={1.4} r={84} />
        <Roi who="tam" x={700} y={1900} s={2.4} khom={40} cui={14} mat="xuong" mieng="sad" nhin={-6} t={[330, 1790]} p={[420, 1800]} gt={1} gp={-1} dai={150} />
        <Oi k={0.4} /></g>}
      {/* 13 · lời mời theo dõi: sân đền chiều muộn vắng, kiếm gỗ nằm trên gạch */}
      {has("moi") && <g><NenSan g="toi" den /><KiemGo x={430} y={1760} s={1.25} r={78} /><Oi k={0.4} /></g>}
      {/* 14 · tối, hiên đền: kiếm gỗ dựng ở góc hiên, Vận khóa cửa đền (quay lưng). Trời không gió */}
      {has("hien") && <g><Troi g="toi" y={1100} mx={900} my={360} /><DenNgoai x0={-250} y0={-300} s={1.5} g="toi" cuaMo={false} /><SanGach y={1250} dem />
        <KiemGo x={150} y={660} s={1.0} r={-8} />
        <Nen1 x={70} y={1140} s={1.1} />
        <Roi who="van" x={560} y={1330} s={1.8} lung t={[470, 1010]} p={[600, 1000]} gt={-1} gp={1} dai={80} />
        <g transform="translate(600 1000)"><path d="M-40 0 H40" stroke="#5A5A60" strokeWidth={10} /><rect x={-16} y={8} width={32} height={34} rx={4} fill="#8A8A90" stroke={L} strokeWidth={3} /></g>
        <Quang x={70} y={1000} r={500} k={0.5} c="#FFB050" /><Oi k={0.5} /></g>}
      {/* 6 · năm lụt: ông Tám ba mươi đứng trước cổng đền chắp tay xin khất, không vào; bên trái ruộng Thánh ngập nước */}
      {has("congNgay") && <g><Troi g="som" y={1000} mx={820} my={300} /><XomXa y={996} s={0.8} /><CayNhan x={1240} y={700} s={0.9} /><TuongDen y={1500} h={300} x0={330} x1={1380} /><CongDen x={700} y={1500} s={1.25} />
        <Lut y0={1000} y1={1500} /><path d="M-300 1500 L330 1500 L330 1200 Q0 1180 -300 1210Z" fill="#8A8A74" />
        <path d="M-300 1500 H1380 V2400 H-300Z" fill="#B89A6A" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1540 + i * i * 12} H1380`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}<path d="M-300 1500 L330 1500 L-100 2400 H-300Z" fill="#8A8A74" opacity={0.6} />
        <Roi who="tamTre" x={700} y={1900} s={1.75} cui={18} mat="nham" e="sad" mieng="sad" t={[690, 1600]} p={[712, 1598]} gt={1} gp={-1} dai={72} />
        <Oi k={0.35} /></g>}
      {/* 8 · đêm, cổng đền đóng: ông Tám sáu mươi hai đứng dưới cột cổng, áo may ô, chân đất, người run */}
      {has("congDem") && <g><Troi g="dem" y={1100} mx={880} my={300} /><XomXa y={1096} toi s={0.8} /><CayNhan x={-60} y={1100} s={1.0} toi /><TuongDen y={1500} h={300} x0={-300} x1={1380} dem /><CongDen x={540} y={1500} s={1.25} dem khoa />
        <path d="M-300 1500 H1380 V2400 H-300Z" fill="#4E4650" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1540 + i * i * 12} H1380`} stroke="#000" strokeOpacity={0.15} strokeWidth={4} />)}
        <Roi who="tamMayO" x={380} y={1880} s={1.7} ng={Math.sin(f / 2.2) * 1.4} tham e="sad" mat="mo" mieng="sad" nhin={4} t={[340, 1620]} p={[420, 1622]} gt={1} gp={-1} />
        <Quang x={880} y={300} r={600} k={0.3} c="#A8C8FF" /><Oi k={0.55} /></g>}
      {/* 8b · bà Tươi cầm đèn pin ra tìm, luồng sáng rọi vào ông đứng ở cổng */}
      {has("pin") && <g><Troi g="dem" y={1100} mx={880} my={300} /><XomXa y={1096} toi s={0.8} /><CayNhan x={-60} y={1100} s={1.0} toi /><TuongDen y={1500} h={300} x0={-300} x1={1380} dem /><CongDen x={640} y={1500} s={1.25} dem khoa />
        <path d="M-300 1500 H1380 V2400 H-300Z" fill="#4E4650" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1540 + i * i * 12} H1380`} stroke="#000" strokeOpacity={0.15} strokeWidth={4} />)}
        <Roi who="tamMayO" x={640} y={1860} s={1.6} ng={Math.sin(f / 2.2) * 1.2} tham e="sad" mat="mo" mieng="sad" nhin={-6} t={[600, 1620]} p={[680, 1622]} gt={1} gp={-1} />
        <Quang x={640} y={1560} r={420} k={0.5} c="#FFF2C0" />
        <Roi who="tuoi" x={170} y={2000} s={1.7} e="surprised" mat="to" mieng="neutral" nhin={8} p={[260, 1760]} gp={1} /><DenPin x={250} y={1760} s={1.1} r={-16} dai={700} />
        <Roi who="tuoi" x={170} y={2000} s={1.7} chiTay p={[260, 1760]} gp={1} />
        <Oi k={0.55} /></g>}
      {/* 8c · cận bà Tươi gọi "Ông ơi, về": tay cầm đèn pin, ông Tám nhỏ ở cổng phía sau */}
      {has("goi") && <g><Troi g="dem" y={1100} mx={880} my={300} /><XomXa y={1096} toi s={0.8} /><TuongDen y={1500} h={300} x0={-300} x1={1380} dem /><CongDen x={760} y={1500} s={1.1} dem khoa />
        <path d="M-300 1500 H1380 V2400 H-300Z" fill="#4E4650" />
        <Roi who="tamMayO" x={760} y={1760} s={1.2} ng={Math.sin(f / 2.2) * 1.2} tham e="sad" mat="mo" mieng="sad" nhin={-6} /><Quang x={760} y={1500} r={300} k={0.45} c="#FFF2C0" />
        <Roi who="tuoi" x={330} y={2320} s={3.0} e="sad" mat="mo" mieng="sad" o={has("noi") ? noi : 0} nhin={6} dau={-4} p={[560, 1860]} gp={1} dai={120} /><DenPin x={540} y={1860} s={1.5} r={-10} dai={600} />
        <Roi who="tuoi" x={330} y={2320} s={3.0} chiTay p={[560, 1860]} gp={1} dai={120} />
        <Oi k={0.5} /></g>}
      {/* 7c · ông Tám tóc bạc gánh hai bó lúa vào sân đền, đặt ở hiên */}
      {has("ganh") && <g><NenSan g="ngay" />
        <ThungGao x={300} y={1030} s={0.6} />
        <Roi who="tamBac" x={len(f, 0, 160, 800, 640)} y={1760} s={1.6} khom={6} mat="xuong" mieng="neutral" nhin={-4} t={[len(f, 0, 160, 800, 640) - 100, 1300]} p={[len(f, 0, 160, 800, 640) + 100, 1300]} gt={1} gp={-1} dai={70} /><GanhLua x={len(f, 0, 160, 800, 640)} y={1300} s={1.15} />
        <Oi k={0.3} /></g>}
      {/* 22c · hồi ức: thúng gạo để ở hiên đền, ông Tám quay lưng đi ra, không vào lễ */}
      {has("gaoHien") && <g><Troi g="ngay" y={1100} mx={840} my={300} /><DenNgoai x0={-250} y0={-300} s={1.5} g="ngay" cuaMo /><SanGach y={1250} />
        <ThungGao x={300} y={1240} s={1.0} />
        <Roi who="tamBac" x={720} y={1900} s={1.9} lung khom={8} />
        <HoiUc k={0.4} /></g>}
    </g>
  );
};

export const SAN_BG: Record<string, BgTap> = {
  ongTamSan: {
    label: "Sân đền làng (dựng): đền ba gian tường vôi trắng ngà, cột gỗ sẫm, mái ngói xám rêu, hiên gạch, sân gạch rêu, cây nhãn; cổng hai trụ vôi. Người đứng sân y≈1760 (s≈1.65)",
    outdoor: true,
    variants: { van: "Vận ngồi hiên ôm đàn (thẻ tên)", mua: "chiều, Vận múa mẫu, ông Tám ghì kiếm dáng cày", tho: "cận ông Tám thở", roi: "nhìn ra cổng: kiếm rơi, ông cúi nhặt, trẻ quay điện thoại", tre: "cận ba trẻ xóm giơ điện thoại", nhat: "cận ông nhặt kiếm", moi: "sân vắng chiều muộn, kiếm trên gạch (lời mời)", hien: "tối, kiếm dựng góc hiên, Vận khóa cửa", congNgay: "năm lụt: ông 30 chắp tay trước cổng", congDem: "đêm: ông áo may ô run dưới cổng", pin: "bà Tươi đèn pin tìm", goi: "cận bà Tươi gọi về", ganh: "ông gánh lúa vào sân đền", gaoHien: "hồi ức: thúng gạo ở hiên, ông quay lưng đi", noi: "người chính mở miệng theo giọng" },
    render: (v) => <SanBg variant={v} />,
  },
};
export const _san_dung = { DA_TAM, r01 };
