import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, DienThoai, Giuong, KhanGap, KhanMo, LoDauGio, Nen, Oi, Quang, Ruong, useHas, vach } from "./KhanPhuChung";
import { DA_BA, DA_NHI, L, len, vach as v2 } from "./KhanPhuNguoi";

/* ẢNH CẬN của tập: trong rương, điện thoại rung, hai bàn tay bà gấp khăn, nhìn từ dưới khăn (đèn vàng / nến đỏ), khăn trên tay, khăn trên gối, hồi tưởng dầu gió.
 * Bàn tay vẽ riêng (BanTay): gốc = cổ tay, ngón hướng lên; r xoay. */
const BanTay: React.FC<{ x: number; y: number; s?: number; r?: number; da: string; gia?: boolean; nam?: number }> = ({ x, y, s = 1, r = 0, da, gia, nam = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-60 0 Q-70 -80 -50 -130 L50 -130 Q70 -80 60 0Z" fill={da} stroke={L} strokeWidth={4} />
    {[-44, -16, 12, 40].map((c, i) => <path key={c} d={`M${c} -126 Q${c - 2} ${-190 + (i === 0 || i === 3 ? 20 : 0) + nam * 50} ${c + 4} ${-200 + (i === 0 || i === 3 ? 24 : 0) + nam * 60} Q${c + 22} ${-200 + nam * 60} ${c + 24} ${-126}`} fill={da} stroke={L} strokeWidth={4} />)}
    <path d="M-60 -70 Q-110 -90 -112 -130 Q-100 -150 -76 -130 Q-60 -110 -54 -90" fill={da} stroke={L} strokeWidth={4} />
    {gia && <g opacity={0.5}>{vach(5).map((_, i) => <path key={i} d={`M${-40 + i * 18} -100 q6 -10 10 -22`} stroke="#8A5A40" strokeWidth={2} fill="none" />)}<path d="M-50 -40 Q0 -60 50 -40" stroke="#8A5A40" strokeWidth={2} fill="none" /></g>}
  </g>
);

const CanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 5b · cận trong rương mở: áo hầu gấp vuông (đỏ, vàng, xanh), khăn đỏ gấp tư trên cùng, hai bàn tay Nhi khẽ chạm; ánh đèn vàng */}
      {has("ruongMo") && <g><Nen c={["#2A1A10", "#4A2E1C", "#2A1A10"]} y={1920} />
        <Ruong x={540} y={1500} s={2.2} mo={0.9} trong khoa={false} />
        <BanTay x={300} y={1900} s={1.3} r={-18} da={DA_NHI} /><BanTay x={820} y={1900} s={1.3} r={18} da={DA_NHI} />
        <Quang x={540} y={1050} r={700} k={0.35} c="#FFD890" /><Oi k={0.5} /></g>}
      {/* 7 · điện thoại rung trên bàn học, mặt bàn gỗ, sách, cốc; thông báo chồng lên nhau */}
      {has("dienThoaiRung") && (() => { const r = Math.sin(f * 2.2) * 2.5; return <g><Nen c={["#3A3A44", "#6A5A48", "#8A6A48"]} y={1920} />
        <rect x={-300} y={1000} width={1680} height={1200} fill="#7A5A3A" />{v2(8).map((_, i) => <path key={i} d={`M-300 ${1040 + i * 110} H1380`} stroke="#5A3A20" strokeWidth={3} opacity={0.5} />)}
        {[0, 1, 2].map((i) => <rect key={i} x={-100 + i * 6} y={930 - i * 40} width={420} height={40} fill={["#C84A4A", "#3A6AA8", "#E8C050"][i]} stroke={L} strokeWidth={3} />)}
        <g transform="translate(980 1000)"><rect x={-60} y={-130} width={120} height={130} fill="#F2E8D0" stroke={L} strokeWidth={4} /><path d="M60 -100 q50 20 0 60" stroke={L} strokeWidth={5} fill="none" /></g>
        <g transform={`translate(${r} 0) rotate(${r * 0.3} 540 1380)`}><DienThoai x={540} y={1380} s={1.6} r={-8} man="sang" />
          {[0, 1, 2, 3].map((i) => { const t = ((f + i * 22) % 88) / 88; return <g key={i} transform={`translate(540 ${1180 - t * 160}) rotate(-8)`} opacity={1 - t}><rect x={-230} y={-40} width={460} height={80} rx={20} fill="#2A2C34" stroke="#5A5A66" strokeWidth={2} /><circle cx={-190} cy={0} r={22} fill={["#E8A0B0", "#8AB8E8", "#B86A5A", "#C8907A"][i]} /><Chu x={-150} y={-6} s={22} c="#FFF" b={800}>{["hoa.lee", "minhquan88", "thuhuong_nd", "loan.ng"][i]}</Chu><Chu x={-150} y={24} s={20} c="#C8C8D0" b={600}>{["đã thích video của bạn", "đã bình luận: chuyển cảnh đỉnh", "đã bình luận: khăn phủ diện mà…", "đã bình luận: xóa đi em ơi"][i]}</Chu></g>; })}
        </g>
        {[-1, 1].map((q) => <path key={q} d={`M${540 + q * 300} 1240 q${q * 30} 60 0 120 M${540 + q * 340} 1220 q${q * 40} 80 0 160`} stroke="#FFF" strokeWidth={6} fill="none" opacity={0.5 + Math.sin(f) * 0.3} />)}
        <Quang x={540} y={1380} r={600} k={0.5} c="#C8DCFF" /><Oi k={0.5} /></g>; })()}
      {/* 12 · cận hai bàn tay già gấp lại nếp khăn đỏ trên đùi: khăn mở, hai tay bà vuốt mép; áo cánh nâu, đèn vàng */}
      {has("tayGap") && <g><Nen c={["#3A2410", "#6A4A2A", "#4A3020"]} y={1920} />
        <path d="M-300 1500 Q540 1380 1380 1500 V2300 H-300Z" fill="#6A4A3A" stroke={L} strokeWidth={4} /><path d="M-300 1700 Q540 1580 1380 1700" stroke="#4A3020" strokeWidth={4} fill="none" />
        <KhanMo x={540} y={1560} s={2.4} r={-2} />
        <BanTay x={300} y={1900} s={1.5} r={-22 + Math.sin(f / 20) * 2} da={DA_BA} gia nam={0.3} /><BanTay x={800} y={1900} s={1.5} r={22 - Math.sin(f / 20) * 2} da={DA_BA} gia nam={0.3} />
        <Quang x={540} y={800} r={800} k={0.35} c="#FFD890" /><Oi k={0.5} /></g>}
      {/* 12c · nhìn từ dưới khăn: màn hình tối dần, ánh đèn vàng xuyên qua vải đỏ (sợi vải, nếp khăn), thở nhẹ */}
      {has("duoiKhan") && (() => { const t = len(f, 0, 60, 0, 1), th = Math.sin(f / 18) * 10; return <g>
        <rect x={-300} y={-300} width={1680} height={2600} fill="#C8241E" />
        <Quang x={540 + th} y={700} r={900} k={0.9 * (1 - t * 0.5)} c="#FFE090" />
        {v2(60).map((_, i) => <path key={i} d={`M${-300 + i * 30} -300 Q${-280 + i * 30 + th} 900 ${-300 + i * 30} 2300`} stroke="#8A1612" strokeWidth={3} fill="none" opacity={0.35} />)}
        {v2(40).map((_, i) => <path key={i} d={`M-300 ${-300 + i * 70} Q900 ${-280 + i * 70 + th} 1380 ${-300 + i * 70}`} stroke="#8A1612" strokeWidth={3} fill="none" opacity={0.35} />)}
        {[[0, 500], [1080, 700], [540, 1600]].map(([x, y], i) => <path key={i} d={`M${x - 400} ${y} Q${x} ${y - 200} ${x + 400} ${y + 100}`} stroke="#5A0C08" strokeWidth={60} fill="none" opacity={0.3} />)}
        <rect x={-300} y={-300} width={1680} height={2600} fill="#2A0604" opacity={t * 0.55} />
        <Oi k={0.7} /></g>; })()}
      {/* 14b · khăn gấp tư trong hai bàn tay trẻ của Nhi, nhìn xuống; đùi áo hồng đất */}
      {has("khanTrenTay") && <g><Nen c={["#3A2410", "#6A4A2A", "#4A3020"]} y={1920} />
        <path d="M-300 1500 Q540 1400 1380 1500 V2300 H-300Z" fill="#B86A6A" stroke={L} strokeWidth={4} />
        <BanTay x={380} y={2000} s={1.5} r={-30} da={DA_NHI} nam={0.4} /><BanTay x={700} y={2000} s={1.5} r={30} da={DA_NHI} nam={0.4} />
        <KhanGap x={540} y={1640} s={1.6} r={-3} />
        <Quang x={540} y={700} r={800} k={0.3} c="#FFD890" /><Oi k={0.5} /></g>}
      {/* 20b · sáng sớm: khăn gấp tư trên gối hoa, ngay cạnh má Nhi đang nằm (một phần tóc nâu và má); ánh cửa sổ xanh nhạt */}
      {has("goi") && <g><Nen c={["#6A6A80", "#A89880", "#C8B890"]} y={1920} />
        <Giuong x={-700} y={1900} w={2400} s={2.2} goi={false} chan={false} />
        <g transform="translate(540 1420) scale(1.25)"><path d="M-520 0 Q-540 -300 -300 -320 L300 -320 Q540 -300 520 0 Q0 60 -520 0Z" fill="#F6F0E4" stroke={L} strokeWidth={5} />{v2(7).map((_, i) => <g key={i} transform={`translate(${-400 + i * 130} ${-180 + (i % 2) * 90})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-14} rx={8} ry={16} fill="#E8A0B0" transform={`rotate(${r})`} />)}<circle r={6} fill="#E8C050" /></g>)}</g>
        {/* đầu Nhi nằm ngửa nhìn từ trên xuống, trọn trong khung: tóc nâu xòa trên gối, mắt nhắm, má hồng */}
        <g transform="translate(400 1150)">
          <path d="M-330 -60 Q-400 260 -220 400 L240 400 Q420 260 340 -60 Q300 -400 0 -400 Q-300 -400 -330 -60Z" fill="#7A4A2A" stroke={L} strokeWidth={5} />
          {v2(6).map((_, i) => <path key={i} d={`M${-250 + i * 100} ${-300 + (i % 2) * 40} Q${-280 + i * 110} 60 ${-240 + i * 96} 380`} stroke="#5A3A20" strokeWidth={3} fill="none" />)}
          <circle r={240} fill="#F0C8A8" stroke={L} strokeWidth={5} />
          <path d="M-238 -40 Q-200 -250 0 -240 Q200 -250 238 -40 Q150 -120 60 -100 Q0 -60 -60 -100 Q-150 -120 -238 -40Z" fill="#7A4A2A" stroke={L} strokeWidth={4} />
          <ellipse cx={-130} cy={90} rx={40} ry={22} fill="#E89090" opacity={0.45} /><ellipse cx={130} cy={90} rx={40} ry={22} fill="#E89090" opacity={0.45} />
          <path d="M-130 20 Q-90 60 -50 20 M50 20 Q90 60 130 20" stroke={L} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M-26 150 Q0 168 26 150" stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
        <KhanGap x={820} y={1330} s={1.45} r={-6} />
        <path d="M-300 -300 L600 -300 L-300 1200Z" fill="#DCE8F0" opacity={0.25} />
        <Quang x={100} y={300} r={900} k={0.35} c="#DCE8F0" /><Oi k={0.45} /></g>}
      {/* 24 · nhìn từ dưới khăn trong đền: ánh nến đỏ qua vải (hai đốm nến), hai bàn tay Nhi trên gối áo trắng, run rồi thôi run */}
      {has("duoiKhanDen") && (() => { const run = Math.max(0, 1 - f / 110) * Math.sin(f * 1.6) * 6, th = Math.sin(f / 16) * 8; return <g>
        <rect x={-300} y={-300} width={1680} height={2600} fill="#B81E18" />
        {[300, 780].map((x, i) => <Quang key={x} x={x + th} y={500} r={500} k={0.9 + Math.sin(f / 4 + i) * 0.08} c="#FFC860" />)}
        {v2(60).map((_, i) => <path key={i} d={`M${-300 + i * 30} -300 Q${-280 + i * 30 + th} 900 ${-300 + i * 30} 2300`} stroke="#7A0E0C" strokeWidth={3} fill="none" opacity={0.35} />)}
        {v2(40).map((_, i) => <path key={i} d={`M-300 ${-300 + i * 70} Q900 ${-280 + i * 70 + th} 1380 ${-300 + i * 70}`} stroke="#7A0E0C" strokeWidth={3} fill="none" opacity={0.35} />)}
        <path d="M-300 1300 Q540 1200 1380 1300 V2300 H-300Z" fill="#F2EEE4" opacity={0.9} stroke={L} strokeWidth={4} />
        <BanTay x={320 + run} y={1900} s={1.5} r={-10} da={DA_NHI} nam={0.6} /><BanTay x={760 - run} y={1900} s={1.5} r={10} da={DA_NHI} nam={0.6} />
        <rect x={-300} y={-300} width={1680} height={2600} fill="#3A0604" opacity={0.3} />
        <Oi k={0.6} /></g>; })()}
      {/* 24b · hồi tưởng (nâu sepia, viền mờ): bà ngồi mép giường xoa dầu gió lên bắp chân, lọ dầu mở, mùi tỏa (vạch sóng) */}
      {has("dauGio") && <g><Nen c={["#4A3A28", "#8A6A48", "#6A4A30"]} y={1920} />
        <path d="M-300 1500 Q540 1440 1380 1500 V2300 H-300Z" fill="#8A6A48" />
        <g transform="translate(540 1600)"><path d="M-220 0 Q-240 -200 -160 -320 L-20 -340 Q60 -200 40 0Z" fill="#CDAA86" stroke={L} strokeWidth={5} /><path d="M-200 -40 Q-100 -70 20 -40" stroke="#B8906A" strokeWidth={3} fill="none" /><path d="M-240 -340 Q-100 -400 80 -340 L80 -280 Q-100 -330 -240 -280Z" fill="#5A4A6A" stroke={L} strokeWidth={4} /></g>
        <BanTay x={520} y={1620} s={1.4} r={-70} da={DA_BA} gia nam={0.2} />
        <LoDauGio x={820} y={1500} s={2} mo />
        {v2(4).map((_, i) => <path key={i} d={`M${790 + i * 20} ${1300 - ((f * 2 + i * 40) % 160)} q${10 + i * 2} -20 0 -40 q-10 -20 0 -40`} stroke="#A8E8C8" strokeWidth={4} fill="none" opacity={0.5 - ((f * 2 + i * 40) % 160) / 320} />)}
        <rect x={-300} y={-300} width={1680} height={2600} fill="#6A4A20" opacity={0.3} />
        <Oi k={0.8} c="#2A1A08" /></g>}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  khanPhuCan: {
    label: "Ảnh cận của tập: trong rương mở, điện thoại rung, tay bà gấp khăn, nhìn từ dưới khăn (đèn vàng / nến đền), khăn trên tay, khăn trên gối, hồi tưởng dầu gió",
    variants: { ruongMo: "trong rương: áo hầu, khăn gấp tư, tay Nhi chạm", dienThoaiRung: "điện thoại rung, thông báo chồng", tayGap: "hai bàn tay già gấp nếp khăn", duoiKhan: "nhìn từ dưới khăn, đèn vàng qua vải đỏ, tối dần", khanTrenTay: "khăn gấp tư trong tay Nhi", goi: "khăn gấp tư trên gối cạnh má Nhi", duoiKhanDen: "dưới khăn trong đền, nến đỏ, tay trên gối hết run", dauGio: "hồi tưởng bà xoa dầu gió" },
    render: (v) => <CanBg variant={v} />,
  },
};
