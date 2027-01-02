import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, clamp, Cua, DenLong, DoCon, FONT, KhucGo, KhucTram, LN, ManhTram, MatNuoc, MAU, MuiTram, Nen, NhangBa, Oi, P, Quang, R, r01, SON, Song, useHas, vach, VANG, VongSong, Xua, BeDa } from "./TramMauChung";

/* ẢNH CẬN tập "Khúc trầm Mẫu trôi về": giấy biên nhận đặt trước, cưa trầm năm đầu, sổ khách đặt, bệ đá rêu, mặt sông sau khi gỗ chìm,
 * khúc trầm đen cộc mạn đò, ngón tay chạm hàng chữ khắc, khúc trầm áp mạn đò đêm, mệ Khế lần chữ, mảnh trầm chẻ đôi lõi trắng, chỗ nứt đen tận lõi. */

/** bàn tay chìa ngón trỏ, nhìn từ trên; gốc = đầu ngón trỏ, cổ tay về hướng r (độ, 0 = cổ tay ở dưới) */
const NgonTay: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; gia?: boolean }> = ({ x, y, s = 1, r = 0, da = "#C8946C", gia }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <P d="M-60 520 Q-90 330 -70 220 Q-60 160 -30 150 L-24 20 Q-22 -6 0 -6 Q22 -6 24 20 L28 150 Q60 120 92 140 Q130 170 110 240 Q90 330 90 520Z" f={da} w={8} />
    <P d="M28 150 Q40 210 30 250 M50 160 Q80 150 100 170 M-30 150 Q-50 170 -66 200" s="#8A5A3A" w={5} />
    <P d="M-14 4 Q0 -2 14 4 L12 26 Q0 30 -12 26Z" f="#F2D8C4" w={3} />
    {gia && <P d="M-16 70 q16 8 32 0 M-18 100 q18 8 36 0 M-40 300 q30 -10 60 4 M-50 360 q40 -12 80 6" s="#8A5A3A" w={4} />}
    <P d="M-60 520 Q-50 470 -80 450 M90 520 Q80 470 110 460" s={LN} w={0} />
  </g>
);

const Can: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return <g>
    {/* 2d · ngày: khúc trầm đen nổi áp mạn đò */}
    {has("tra") && <g><Song g="sang" y={-200} sang={300} /><DoCon x={760} y={760} s={2.4} lat r={4} lac={0.4} /><KhucTram x={480} y={1180} s={1.5} r={-6} chu={0} bong={1} /><MatNuoc g="sang" x={480} y={1210} w={760} h={140} o={0.6} /><VongSong x={480} y={1220} r={500} n={3} /><Oi k={0.35} /></g>}
    {/* 4b · giấy biên nhận đặt trước một mảnh trầm Mẫu */}
    {has("giay") && <g><Nen c={["#5A3A2A", "#7A5038", "#4A2E22"]} y={2000} />{vach(8).map((_, i) => <path key={i} d={`M-100 ${200 + i * 230} Q540 ${180 + i * 232} 1200 ${210 + i * 230}`} stroke="#3A2418" strokeWidth={6} fill="none" opacity={0.5} />)}<Quang x={700} y={600} r={900} k={0.5} c="#FFD8A0" />
      <g transform="translate(540 900) rotate(-4)"><R x={-360} y={-470} w={720} h={940} f="#FBF6E6" k={8} /><path d="M-300 -370 H300" stroke={SON} strokeWidth={8} />
        <Chu x={0} y={-390} s={40} b={900} a="middle" c={SON} w={560}>GIẤY BIÊN NHẬN ĐẶT TRƯỚC</Chu>
        {[["Món:", "Trầm Mẫu, 1 mảnh"], ["Người đặt:", "chị Diên (Nam Định)"], ["Số tiền:", "300.000.000đ"], ["Đã nhận:", "đủ"], ["Trao tay:", "tối ngày rước,"], ["", "lễ khai trầm"]].map(([a, b], i) => <g key={i}><Chu x={-300} y={-280 + i * 90} s={34} b={600} c="#5A5A6A">{a}</Chu><Chu x={-90} y={-280 + i * 90} s={38} b={800} c={i === 2 ? SON : "#2A3A6A"}>{b}</Chu></g>)}
        <circle cx={200} cy={330} r={80} fill="none" stroke={SON} strokeWidth={8} opacity={0.75} /><Chu x={200} y={342} s={30} b={900} a="middle" c={SON} o={0.75}>ĐIỆN</Chu><path d="M-280 340 q40 -40 80 0 t80 0" stroke="#2A3A6A" strokeWidth={5} fill="none" /></g>
      <g transform="translate(220 1560) rotate(10)"><R x={-120} y={-230} w={240} h={460} f="#1E1E26" k={8} r={30} /><R x={-104} y={-200} w={208} h={380} f="#3A4A6A" k={4} r={10} /></g><Oi k={0.4} /></g>}
    {/* 7b · đêm năm đầu: cưa khúc gỗ thành mảnh, gói vải đỏ, bảng giá */}
    {has("cua") && <g><Nen c={["#2A1814", "#3A2018", "#1E120E"]} y={2000} /><Quang x={540} y={700} r={900} k={0.8} c="#FFB060" /><P d="M-200 1000 H1300 V2100 H-200Z" f="#D8B870" w={6} />{vach(12).map((_, i) => <path key={i} d={`M${-100 + i * 110} 1000 L${-300 + i * 150} 2100`} stroke="#B8944E" strokeWidth={4} />)}
      <KhucGo x={480} y={1180} s={1.4} r={-4} uot /><Cua x={700} y={1120} s={1.2} r={70 + Math.sin(f / 4) * 4} />
      {[[260, 1500], [500, 1560], [760, 1500]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><P d="M-90 -50 L90 -60 L100 50 L-100 56Z" f={SON} w={6} /><path d="M-10 -56 L-4 52" stroke={VANG} strokeWidth={8} /></g>)}
      <g transform="translate(820 640) rotate(4)"><R x={-200} y={-110} w={400} h={220} f="#FFFDF2" k={7} /><Chu x={0} y={-30} s={44} b={900} a="middle" c={SON}>TRẦM MẪU</Chu><Chu x={0} y={50} s={54} b={900} a="middle" c={LN}>30 TRIỆU</Chu></g>
      <Xua /></g>}
    {/* 7c · sổ khách đặt trước năm nay (từ Tết) */}
    {has("so") && <g><Nen c={["#4A2E22", "#6A4434", "#3A2218"]} y={2000} /><Quang x={540} y={800} r={900} k={0.6} c="#FFD8A0" />
      <g transform="translate(540 960) rotate(3)"><P d="M-420 -560 Q-200 -600 0 -560 Q200 -600 420 -560 V560 Q200 520 0 560 Q-200 520 -420 560Z" f="#FBF4DC" w={8} /><path d="M0 -560 V560" stroke="#C8B890" strokeWidth={6} />
        <Chu x={-210} y={-470} s={40} b={900} a="middle" c={SON}>KHÁCH ĐẶT TRẦM</Chu><Chu x={210} y={-470} s={34} b={800} a="middle" c="#2A3A6A">từ Tết</Chu>
        {["1. Anh Hưng, Đà Nẵng", "2. Chị Diên, Nam Định", "3. Cô Liên, Vinh", "4. Anh Tài, Sài Gòn", "5. Bà Lựu, Huế", "6. Anh Phát, Quảng Trị", "7. Chị Ngà, Hà Nội"].map((t, i) => <g key={i}><Chu x={i < 4 ? -390 : 30} y={-360 + (i % 4) * 230} s={34} b={700} c="#2A3A6A">{t}</Chu><Chu x={i < 4 ? -390 : 30} y={-300 + (i % 4) * 230} s={42} b={900} c={SON}>300 triệu</Chu><path d={`M${i < 4 ? -390 : 30} ${-280 + (i % 4) * 230} H${i < 4 ? -30 : 390}`} stroke="#C8B890" strokeWidth={3} /></g>)}</g><Oi k={0.4} /></g>}
    {/* 8b · bệ đá rêu, ba nén nhang, bóng mờ cái miếu cũ */}
    {has("nhang") && <g><Nen c={MAU.chieu.troi} y={1100} /><Song g="chieu" y={1000} sang={600} /><g opacity={0.22} transform="translate(540 1500)"><R x={-260} y={-760} w={520} h={560} f="none" s="#FFF0D0" k={8} /><P d="M-330 -760 Q-260 -790 -230 -850 H230 Q260 -790 330 -760Z" s="#FFF0D0" w={8} /></g>
      <P d="M-200 1400 Q540 1360 1300 1420 V2100 H-200Z" f={MAU.chieu.dat[0]} w={6} /><BeDa x={540} y={1580} s={2.2} g="chieu" /><Oi k={0.35} /></g>}
    {/* 12b · mặt sông phẳng lì sau khi gỗ chìm, mấy cái bọt */}
    {has("bot") && <g><Song g="sang" y={-200} sang={540} n={20} im />{vach(8).map((_, i) => { const u = ((f / 40 + r01(i, 2)) % 1), lan = interpolate(f, [0, 120], [1, 0.1], clamp); return <g key={i} opacity={lan}><circle cx={440 + r01(i, 3) * 200} cy={1000 - u * 30} r={10 + r01(i, 4) * 16} fill="none" stroke="#F2FFF8" strokeWidth={4} opacity={1 - u} /><ellipse cx={540} cy={1000} rx={60 + u * 300} ry={(60 + u * 300) * 0.25} fill="none" stroke="#F2FFF8" strokeWidth={3} opacity={(1 - u) * 0.6} /></g>; })}<P d="M-200 -200 Q100 200 -200 700Z" f={MAU.sang.la[0]} w={6} o={0.9} /><Oi k={0.35} /></g>}
    {/* 13 · khúc gỗ đen cộc vào mạn đò (nhìn từ trong đò) */}
    {has("coc") && <g><Song g="sang" y={-200} sang={300} /><KhucTram x={520} y={1040} s={1.8} r={8} chu={0} bong={1} /><MatNuoc g="sang" x={520} y={1080} w={900} h={260} o={0.55} /><VongSong x={600} y={1080} r={500} n={3} />
      <P d="M-200 1300 Q540 1220 1300 1300 V2100 H-200Z" f="#A8743E" w={10} /><P d="M-200 1300 Q540 1220 1300 1300 L1300 1350 Q540 1270 -200 1350Z" f="#D8A45C" w={8} />{vach(8).map((_, i) => <path key={i} d={`M${-100 + i * 160} 1360 L${-140 + i * 170} 2100`} stroke="#6E4622" strokeWidth={6} />)}
      {f % 60 < 6 && <g>{[0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 30} 1240 l${20 + i * 10} -${30 + i * 8}`} stroke="#FFF" strokeWidth={6} opacity={0.8} />)}</g>}<Oi k={0.35} /></g>}
    {/* 15b · ngày: ngón tay thầy chạm hàng chữ khắc trên thớ gỗ đen */}
    {has("chu") && <g><Nen c={["#8A5A3A", "#6A3A2A", "#4A2418"]} y={2000} /><Quang x={540} y={500} r={900} k={0.5} c="#FFF0C8" /><KhucTram x={540} y={940} s={2.5} r={-4} chu={2} /><NgonTay x={300 + interpolate(f, [0, 150], [0, 160], clamp)} y={960} s={1.25} r={-30} />{vach(5).map((_, i) => <circle key={i} cx={200 + i * 180} cy={1150 + (i % 2) * 40} r={8} fill="#BFE8F8" opacity={0.7} />)}<Oi k={0.4} /></g>}
    {/* 20b · đêm: khúc trầm đen nằm áp mạn đò nhà */}
    {has("mep") && <g><Song g="dem" y={-200} sang={540} /><Quang x={300} y={300} r={700} k={0.6} c="#FF7A40" /><DoCon x={620} y={700} s={2.6} lat dem lac={0.3} /><KhucTram x={500} y={1120} s={1.65} r={4} chu={1} bong={1} /><MatNuoc g="dem" x={500} y={1160} w={820} h={200} o={0.6} /><VongSong x={500} y={1160} r={500} c="#9AC0E8" n={2} />{vach(4).map((_, i) => <rect key={i} x={240 + i * 30} y={1240 + i * 60} width={160 - i * 20} height={10} rx={5} fill="#FF7A40" opacity={0.4} />)}<Oi k={0.55} /></g>}
    {/* 21b · đêm: ngón tay già của mệ Khế lần theo hàng chữ, đọc được */}
    {has("lan") && <g><Nen c={["#0E1428", "#1A2238", "#0A1020"]} y={2000} /><Quang x={540} y={600} r={900} k={0.6} c="#FF9A60" /><KhucTram x={540} y={920} s={2.55} r={-2} chu={2} uot bong={1} /><MatNuoc g="dem" x={540} y={1060} w={1300} h={1000} o={0.55} /><NgonTay x={190 + interpolate(f, [0, 200], [0, 660], clamp)} y={952} s={1.2} r={-12} da="#D8AE8E" gia /><Oi k={0.5} /></g>}
    {/* 25b · mảnh trầm chẻ đôi: lớp đen mỏng một chỉ, lõi trắng ngà; dao cau, mâm trầu */}
    {has("loi") && <g><Nen c={["#2A1410", "#3A2018", "#1E0E0A"]} y={2000} /><Quang x={540} y={700} r={900} k={0.7} c="#FFB060" /><P d="M-200 1050 H1300 V2100 H-200Z" f="#D8B870" w={6} />{vach(10).map((_, i) => <path key={i} d={`M${-100 + i * 130} 1050 L${-300 + i * 170} 2100`} stroke="#B8944E" strokeWidth={4} />)}
      <g transform="translate(850 1500)"><ellipse rx={200} ry={60} fill={VANG} stroke={LN} strokeWidth={6} />{[-90, -30, 30, 90].map((k) => <path key={k} d={`M${k} -10 q20 -50 40 0`} fill="#4E8A3E" stroke={LN} strokeWidth={4} />)}<g transform="translate(-40 -20) rotate(-20)"><path d="M-10 0 V-120 Q40 -130 44 -80 L18 0Z" fill="#D8DEE4" stroke={LN} strokeWidth={5} /><rect x={-14} y={0} width={30} height={90} rx={8} fill="#7A4A2A" stroke={LN} strokeWidth={5} /></g></g>
      <ManhTram x={500} y={1060} s={2.0} tach={interpolate(f, [6, 30], [0, 1], clamp)} /><Oi k={0.4} /></g>}
    {/* 25c · khúc của vạn đò: chỗ nứt nào cũng đen tận lõi */}
    {has("nut") && <g><Nen c={["#0E1428", "#1A2238", "#0A1020"]} y={2000} /><Quang x={540} y={700} r={900} k={0.6} c="#FF9A60" /><KhucTram x={540} y={960} s={2.6} r={6} chu={0} nut bong={1} /><MuiTram x={560} y={760} h={300} o={0.35} /><Oi k={0.45} /></g>}
  </g>;
};

export const CAN_BG: Record<string, BgTap> = {
  tramMauCan: {
    label: "Ảnh cận tập Khúc trầm Mẫu trôi về: khúc trầm đen áp mạn đò, giấy biên nhận đặt trước 300 triệu, cưa gỗ dó năm đầu (30 triệu), sổ bảy khách đặt, bệ đá rêu ba nén nhang, mặt sông còn bọt, khúc đen cộc mạn đò, ngón tay chạm hàng chữ khắc, mệ lần chữ, mảnh trầm chẻ đôi lõi trắng, chỗ nứt đen tận lõi",
    variants: { tra: "khúc trầm đen nổi cạnh đò (ngày)", giay: "giấy biên nhận đặt trước", cua: "cưa gỗ dó năm đầu, bảng 30 triệu (phim cũ)", so: "sổ khách đặt trầm từ Tết", nhang: "bệ đá rêu, ba nén nhang, bóng miếu cũ", bot: "mặt sông phẳng lì, bọt", coc: "khúc đen cộc mạn đò", chu: "ngón tay thầy chạm hàng chữ khắc", mep: "đêm: khúc trầm áp mạn đò", lan: "đêm: ngón tay mệ lần hàng chữ đọc được", loi: "mảnh trầm chẻ đôi lõi trắng, dao cau, mâm trầu", nut: "khúc vạn đò nứt đen tận lõi" },
    render: (v) => <Can variant={v} />,
  },
};
