import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, DemNguoc, DienThoai, LoiDi, NuiCB, Oi, Quang, SoHang, ThungBanh, Troi, useHas, XeTruoc } from "./XungTuoiChung";
import { L, len, Roi, useNoi, vach } from "./XungTuoiNguoi";

/* TRONG VÀ QUANH CHIẾC XE: cabin đêm trên đèo quốc lộ 3, lối đi giữa hai dãy giường (thảm, tấm ván mới, ngăn tôn), giường đầu của phụ xe, cửa lên xuống,
 * xe tuyến huyện năm sau giữa đồng. */

/** cabin nhìn từ sau ghế lái ra kính trước: đêm, đèn pha quét cua đèo, vách đá phải, hộ lan; vô lăng, cốc trà kẹp cạnh */
const Cabin: React.FC = () => {
  const f = useCurrentFrame(), q = Math.sin(f / 40) * 30;
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0C14" />
    {/* kính trước: đường đèo */}
    <g><path d="M-100 200 H1180 L1120 1060 H-40Z" fill="#0C1022" /><NuiCB y={700} toi /><path d={`M${380 + q} 640 Q${700 + q} 720 ${1180} 700 L1180 1060 H-40 L${200 + q} 640Z`} fill="#3A3A40" /><path d={`M${430 + q} 660 Q${740 + q} 760 1180 760`} stroke="#E8E2C8" strokeWidth={8} fill="none" strokeDasharray="40 30" />
      <path d={`M${200 + q} 640 L${-40} 1060 H${700} Q${560 + q} 820 ${440 + q} 650Z`} fill="#FFF2B0" opacity={0.28} /><path d={`M${380 + q} 640 L-40 980`} stroke="#B8B8B0" strokeWidth={10} />{vach(6).map((_, i) => <path key={i} d={`M${330 + q - i * 70} ${700 + i * 56} v40`} stroke="#E8E8E0" strokeWidth={8} />)}
      <path d={`M820 300 Q1000 380 1180 340 V720 Q980 700 ${760 + q} 660Z`} fill="#4A4A52" opacity={0.9} /><Quang x={560 + q} y={760} r={420} k={0.35} c="#FFF2B0" /></g>
    {/* khung kính, taplô */}
    <path d="M-300 -300 H1380 V200 H-300Z M-300 1060 H1380 V2300 H-300Z" fill="#14161E" /><path d="M-100 200 H1180 L1120 1060 H-40Z" fill="none" stroke="#26283A" strokeWidth={30} />
    <path d="M-300 1060 H1380 V1300 Q540 1220 -300 1300Z" fill="#1E2030" stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <circle key={i} cx={420 + i * 70} cy={1150} r={24} fill="#0A0C14" stroke="#3AA0FF" strokeWidth={3} opacity={0.8} />)}<Quang x={540} y={1150} r={260} k={0.4} c="#3AA0FF" />
    {/* vô lăng */}
    <g transform="translate(360 1400)"><circle r={300} fill="none" stroke={L} strokeWidth={50} /><circle r={300} fill="none" stroke="#2A2A30" strokeWidth={38} /><path d="M-290 30 H290 M0 30 V300" stroke="#2A2A30" strokeWidth={40} /><circle cy={30} r={70} fill="#22222A" stroke={L} strokeWidth={6} /></g>
    {/* cốc trà đặc kẹp cạnh vô lăng */}
    <g transform="translate(760 1210)"><path d="M-40 0 L-34 -110 H34 L40 0Z" fill="#C88A3A" opacity={0.85} stroke={L} strokeWidth={4} /><path d="M-36 -80 H36" stroke="#8A4A1A" strokeWidth={30} opacity={0.7} /><rect x={-50} y={-20} width={100} height={30} fill="#3A3A40" stroke={L} strokeWidth={3} /></g>
  </g>;
};
/** giường đầu của phụ xe (cận): rèm, chăn kẻ, gối, ô kính rạng sáng */
const GiuongDau: React.FC = () => <g strokeLinejoin="round">
  <rect x={-300} y={-300} width={1680} height={2600} fill="#8A7E70" />
  <rect x={120} y={260} width={760} height={420} rx={20} fill="#D8C8A0" stroke={L} strokeWidth={6} /><path d="M120 470 H880" stroke={L} strokeWidth={4} /><Quang x={500} y={460} r={500} k={0.6} c="#FFE8B0" />
  <path d="M-300 160 Q-200 600 -260 1300 L60 1300 Q20 700 80 160Z" fill="#9A3A2E" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M${-250 + i * 60} 180 Q${-200 + i * 60} 700 ${-240 + i * 60} 1290`} stroke="#6A2A20" strokeWidth={6} fill="none" />)}
  <rect x={-300} y={1300} width={1680} height={1000} fill="#5A4E44" /><path d="M-300 1240 H1380 V1380 H-300Z" fill="#C8B89A" stroke={L} strokeWidth={5} />
</g>;

const XeBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Xe", variant);
  return (
    <g>
      {/* 4 · đêm, cabin nhìn từ sau ghế lái: đường đèo trong đèn pha, anh Hựu cầm lái (lưng, vai), cốc trà kẹp cạnh vô lăng */}
      {has("deo") && <g><Cabin /><Roi who="huu" x={300} y={2160} s={2.5} lung t={[150, 1380]} p={[520, 1290]} /><Oi k={0.5} /></g>}
      {/* 4b · nhìn từ ngoài kính trước vào cabin đêm: anh Hựu sau vô lăng (trái), Tuân ngồi bậc cửa kẹp sổ hàng bìa xanh (phải), đèn taplô hắt xanh */}
      {has("lai") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0C0E18" />
        <rect x={-300} y={500} width={1680} height={900} fill="#1A1E2C" /><Quang x={540} y={1200} r={700} k={0.35} c="#3A8AFF" />
        <Roi who="huu" x={330} y={1560} s={1.9} e="neutral" mieng="neutral" mat="mo" nhin={2} t={[230, 1200]} p={[430, 1190]} />
        <g transform="translate(330 1210)"><ellipse rx={150} ry={100} fill="none" stroke={L} strokeWidth={34} /><ellipse rx={150} ry={100} fill="none" stroke="#2A2A30" strokeWidth={24} /><path d="M-140 10 H140 M0 10 V100" stroke="#2A2A30" strokeWidth={20} /></g>
        <Roi who="huu" x={330} y={1560} s={1.9} chiTay t={[230, 1200]} p={[430, 1190]} />
        <Roi who="tuan" x={800} y={1500} s={1.7} quy e="neutral" mieng="neutral" mat="xuong" nhin={-3} t={[720, 1340]} p={[880, 1340]} /><SoHang x={800} y={1330} s={0.24} viet={0.4} /><Roi who="tuan" x={800} y={1500} s={1.7} quy chiTay t={[720, 1340]} p={[880, 1340]} />
        <path d="M-300 -300 H1380 V500 H-300Z M-300 1400 H1380 V2300 H-300Z" fill="#14161E" /><path d="M-300 1400 H1380 V1460 H-300Z" fill="#26283A" /><path d="M-80 500 H1160" stroke="#26283A" strokeWidth={30} />
        <path d="M-100 520 L200 800 M900 520 L1180 760" stroke="#FFF" strokeOpacity={0.06} strokeWidth={60} />
        <Oi k={0.5} /></g>}
      {/* 12 · đêm mùng mười, gara: lối đi cuối xe bị tháo sàn (tối hun hút), hai thợ lạ quỳ bắt tấm ván mới vít sáng, Kình khoanh tay đứng xem; đèn công trường */}
      {has("thay") && <g><LoiDi san="thay" sang="dem" />
        <Quang x={540} y={1200} r={420} k={0.6} c="#FFE8A0" />
        <Roi who="tho1" x={420} y={1500} s={1.1} quy e="neutral" mieng="neutral" mat="xuong" nhin={3} t={[400, 1390]} p={[500, 1420]} />
        <Roi who="tho2" x={660} y={1510} s={1.1} quy e="neutral" mieng="neutral" mat="xuong" nhin={-3} t={[580, 1420]} p={[690, 1400]} />
        <g transform="translate(540 1640) rotate(-4)"><rect x={-200} y={-30} width={400} height={60} fill="#C8A26A" stroke={L} strokeWidth={4} />{[-180, 180].map((v) => [-14, 14].map((w) => <circle key={`${v}${w}`} cx={v} cy={w} r={7} fill="#F4F8FC" stroke={L} strokeWidth={2} />))}</g>
        <Roi who="kinh" x={860} y={1880} s={1.8} e="neutral" mieng="neutral" mat="mo" nhin={-4} t={[800, 1610]} p={[900, 1600]} />
        <DemNguoc ngay="ĐÊM MÙNG 10" con="CÒN 5 NGÀY" />
        <Oi k={0.5} /></g>}
      {/* 14 · rạng sáng mười hai: Tuân ngồi dậy ở giường đầu, chăn kẻ, nhìn xuống lối đi; thẻ đếm ngược */}
      {has("ngu") && <g><GiuongDau />
        <Roi who="tuan" x={560} y={1720} s={2.6} quy e="surprised" mieng="neutral" mat="to" nhin={6} dau={4} />
        <path d="M-300 1500 Q300 1440 1380 1520 V2300 H-300Z" fill="#B83A34" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M${-260 + i * 200} 1480 V2300`} stroke="#E8D8B0" strokeWidth={10} opacity={0.6} />)}{vach(4).map((_, i) => <path key={i} d={`M-300 ${1600 + i * 160} H1380`} stroke="#E8D8B0" strokeWidth={10} opacity={0.5} />)}
        <DemNguoc ngay="SÁNG MÙNG 12" con="CÒN 3 NGÀY" />
        <Oi k={0.35} /></g>}
      {/* 14b · điềm 1: lối đi cuối xe, tấm thảm cao su cuộn gọn sát vách đuôi, lộ tấm ván mới bốn vít sáng; không có ai */}
      {has("cuon") && <g><LoiDi san="cuon" sang="som" /><Oi k={0.55} c="#06040C" /></g>}
      {/* 20c · chập tối rằm: Tuân quỳ ở lối đi cuối xe cuộn tấm thảm, anh Hựu đứng phía sau (lưng, tiền cảnh) */}
      {has("quy") && <g><LoiDi san="cuon" sang="chieu" />
        <Roi who="tuan" x={540} y={1460} s={1.0} quy e="neutral" mieng="neutral" mat="xuong" t={[460, 1360]} p={[620, 1360]} />
        <Roi who="huu" x={300} y={2300} s={2.8} lung />
        <Oi k={0.45} /></g>}
      {/* 21 · tấm ván bật lên: ngăn tôn hàn dưới sàn xếp chặt thùng bánh quy (cận lối đi cuối xe) */}
      {has("ngan") && <g><g transform="translate(-1080 -2300) scale(3)"><LoiDi san="mo" sang="chieu" /></g>
        <Roi who="tuan" x={760} y={1900} s={2.0} quy e="surprised" mieng="neutral" mat="to" nhin={-6} dau={-6} />
        <Oi k={0.5} /></g>}
      {/* 21c · từ trong xe nhìn ra cửa: khách đứng ở bậc cửa lùi lại, sân điện chập tối */}
      {has("cua") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A2420" />
        <Troi g="toi" y={1300} />
        <rect x={-300} y={-300} width={420} height={2600} fill="#3A322C" stroke={L} strokeWidth={6} /><rect x={960} y={-300} width={420} height={2600} fill="#3A322C" stroke={L} strokeWidth={6} />
        <rect x={120} y={1300} width={840} height={1000} fill="#8A8278" />
        {[[260, 1500, "k1", 0], [520, 1440, "k3", 0], [780, 1500, "k4", 0], [400, 1700, "k7", 1], [680, 1720, "k8", 1]].map(([x, y, w, g], i) => <Roi key={i} who={w as string} x={x as number} y={(y as number) - len(f, 0, 40, 0, 30)} s={g ? 1.7 : 1.3} e="surprised" mieng="neutral" mat="to" dau={(i % 2 ? -1 : 1) * 4} t={[(x as number) - 80, (y as number) - 300]} p={[(x as number) + 70, (y as number) - 360]} />)}
        <path d="M-300 1800 H1380 V2300 H-300Z" fill="#4A423A" stroke={L} strokeWidth={6} /><path d="M-300 1880 H1380" stroke="#6A6058" strokeWidth={14} />
        <Oi k={0.5} /></g>}
      {/* 22 · anh Hựu đứng giữa lối đi, giơ chiếc điện thoại cũ màn hình nứt, nói khàn */}
      {has("huu") && <g><g transform="translate(-540 -760) scale(2)"><LoiDi san="mo" sang="chieu" /></g>
        <Roi who="huu" x={560} y={2300} s={3.0} e="sad" mat="mo" mieng="sad" o={has("noi") ? noi : 0} nhin={1} p={[860, 1680]} />
        <DienThoai x={880} y={1600} s={0.6} r={6} man="toi" />
        <Oi k={0.5} /></g>}
      {/* 22c · Tuân cầm điện thoại anh Hựu hai tay, đọc to tin nhắn */}
      {has("doc") && <g><LoiDi san="mo" sang="chieu" />
        <rect x={-300} y={-300} width={1680} height={2600} fill="#1A1410" opacity={0.4} />
        <Roi who="tuan" x={540} y={2280} s={3.0} e="sad" mat="xuong" mieng="neutral" o={has("noi") ? noi : 0} t={[440, 1800]} p={[640, 1800]} />
        <DienThoai x={540} y={1740} s={0.62} r={-8} man="tin" />
        <Roi who="tuan" x={540} y={2280} s={3.0} chiTay t={[440, 1800]} p={[640, 1800]} />
        <Quang x={540} y={1300} r={500} k={0.3} c="#C8DCFF" /><Oi k={0.45} /></g>}
      {/* 26 · xe khách cũ tuyến huyện chạy giữa đồng, núi đá xa, ban ngày */}
      {has("huyen") && <g><Troi g="ngay" y={1000} /><NuiCB y={1000} />
        <rect x={-300} y={1000} width={1680} height={1300} fill="#8ABA5A" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1040 + i * i * 12} H1380`} stroke="#6A9A3A" strokeWidth={6} />)}
        <path d="M380 1000 L-300 2300 H1380 L700 1000Z" fill="#6A6A70" /><path d="M540 1000 V2300" stroke="#E8E2C8" strokeWidth={10} strokeDasharray="60 50" />
        <XeTruoc x={540} y={1500 + Math.sin(f / 5) * 3} s={0.9} cu so="11B-009.12" />
        <Oi k={0.25} /></g>}
    </g>
  );
};

export const XE_BG: Record<string, BgTap> = {
  xungTuoiXe: {
    label: "Trong và quanh xe giường nằm (dựng): cabin đêm trên đèo, lối đi giữa hai dãy giường, thảm và tấm ván cuối xe, ngăn tôn chứa thùng bánh quy",
    variants: { deo: "cabin đêm trên đèo, tài xế quay lưng", lai: "tài xế và phụ xe nhìn qua kính trước", thay: "thợ lạ thay tấm sàn cuối xe, đếm ngược 5 ngày", ngu: "phụ xe ngủ dậy ở giường đầu", cuon: "điềm: thảm tự cuộn lộ ván mới bốn vít", quy: "phụ xe quỳ cuộn thảm", ngan: "ván bật lên: ngăn tôn đầy thùng", cua: "khách ở cửa xe lùi lại", huu: "tài xế giơ điện thoại", doc: "phụ xe đọc tin nhắn", huyen: "xe tuyến huyện giữa đồng", noi: "người chính mở miệng theo giọng" },
    render: (v) => <XeBg variant={v} />,
  },
};
export { Chu, ThungBanh };
