import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, CUA, CUA_D, DaiToi, DenTang, DienThoai, GACH, GACH_D, GheMay, GiayKeO, Oi, Quang, r01, Rap, Toi, Troi, TUONG, TUONG_D, useHas, XeKhach } from "./TrungTangChung";
import { L, len, Roi, useNoi, vach } from "./TrungTangNguoi";

/* HIÊN NHÀ bố mẹ Tèo (dựng): mặt tiền nhà cấp bốn tường vôi xanh ngọc, mái ngói đỏ, cửa gỗ sơn xanh lá, hiên gạch đỏ một bậc thềm;
 * CÁI GHẾ MÂY cũ của bố trên hiên; bên phải sân gạch, tường rào, cổng sắt thấp, NGÕ bê tông chạy ra đầu ngõ (nơi xe khách đỗ).
 * Ghế "úp sát tường" = quay lưng về khung; "quay ra ngõ" = quay mặt về khung (về phía ngõ bên phải-trước). */
type Gio = "tet" | "dem" | "toi" | "sang" | "chieu" | "rang";
const GHE_X = 610, GHE_Y = 1380, GHE_S = 0.9, NGOI_Y = GHE_Y - 185 * GHE_S;
/** mặt tiền + hiên + sân + ngõ. tang: đang có đám (rạp, đèn tang ở cổng) */
const Hien: React.FC<{ gio: Gio; tang?: boolean; children?: React.ReactNode; ghe?: React.ReactNode }> = ({ gio, tang = true, children, ghe }) => {
  const f = useCurrentFrame(), dem = gio === "dem" || gio === "toi";
  const troi = gio === "tet" || gio === "chieu" ? "chieu" : gio === "sang" ? "ngay" : gio === "rang" ? "som" : "dem";
  return (
    <g strokeLinejoin="round">
      <Troi g={troi} y={1200} mx={gio === "rang" ? 1000 : 960} my={gio === "rang" ? 900 : 300} />
      {gio === "rang" && <g><Quang x={1000} y={900} r={700} k={0.6} c="#FFB890" /><rect x={-300} y={-300} width={1680} height={1500} fill="#F8B8A0" opacity={0.18} /></g>}
      {/* lũy tre, mái nhà hàng xóm xa bên phải */}
      <path d={`M780 980 ${vach(14).map((_, i) => `Q${800 + i * 46} ${880 - r01(i, 6) * 120} ${822 + i * 46} 960`).join(" ")} V1100 H780Z`} fill={dem ? "#1A2A22" : "#4A6A3E"} />
      <path d="M1000 900 L1100 820 L1400 820 V1000 H1000Z" fill={dem ? "#3A2A2A" : "#A84A34"} stroke={L} strokeWidth={4} />
      {/* tường rào, cổng sắt, ngõ */}
      <rect x={780} y={1020} width={620} height={120} fill={dem ? "#5A5A58" : "#D8D2C2"} stroke={L} strokeWidth={5} />
      <path d="M900 1300 L980 1060 H1100 L1260 1300Z" fill={dem ? "#4A4A4E" : "#A8A49C"} />
      <g><rect x={940} y={900} width={16} height={240} fill="#2A2A30" /><rect x={1110} y={900} width={16} height={240} fill="#2A2A30" />{vach(5).map((_, i) => <path key={i} d={`M${960 + i * 30} 940 V1130`} stroke="#3A3A40" strokeWidth={6} />)}</g>
      {tang && <DenTang x={950} y={860} s={0.6} sang={dem ? 0.8 : 0.3} />}
      {tang && <g transform="translate(1180 1010)"><path d="M-80 0 H160 V-40 H-80Z" fill={dem ? "#6A6E7E" : "#F2F0EA"} stroke={L} strokeWidth={3} /><path d="M-80 0 Q-40 14 0 0 Q40 14 80 0 Q120 14 160 0" fill="#6A4A9A" stroke={L} strokeWidth={3} /></g>}
      {/* mái ngói đỏ, mặt tiền */}
      <path d="M-300 120 H860 L940 380 H-300Z" fill={dem ? "#5A2A22" : "#B04A32"} stroke={L} strokeWidth={6} />{vach(20).map((_, i) => <path key={i} d={`M${-300 + i * 62} 126 L${-280 + i * 64} 376`} stroke={dem ? "#3A1A14" : "#8A3424"} strokeWidth={4} />)}
      <rect x={-300} y={380} width={1120} height={880} fill={dem ? "#4A6058" : TUONG} stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <ellipse key={i} cx={r01(i, 7) * 800} cy={500 + r01(i, 8) * 600} rx={60} ry={30} fill={TUONG_D} opacity={0.4} />)}
      {/* cửa gỗ xanh hai cánh (mở), trong nhà sáng */}
      <rect x={40} y={540} width={360} height={720} fill={dem ? "#E8D8A8" : "#3A2A1E"} stroke={L} strokeWidth={8} />{dem && <Quang x={220} y={900} r={420} k={0.5} c="#FFE8B0" />}
      <path d="M40 540 L-40 580 V1300 L40 1260Z M400 540 L470 580 V1300 L400 1260Z" fill={CUA} stroke={L} strokeWidth={6} />{[0, 1].map((q) => <path key={q} d={q ? "M410 640 L460 660 V1180 L410 1170Z" : "M30 640 L-30 660 V1180 L30 1170Z"} fill="none" stroke={CUA_D} strokeWidth={5} />)}
      {/* cửa sổ song sắt, câu đối giấy đỏ (không chữ) */}
      <rect x={520} y={600} width={220} height={300} fill={dem ? "#2A2A36" : "#3A3A40"} stroke={L} strokeWidth={7} />{vach(4).map((_, i) => <path key={i} d={`M${560 + i * 46} 604 V896`} stroke={CUA} strokeWidth={8} />)}
      {/* cột hiên vuông */}<rect x={800} y={380} width={56} height={900} fill={dem ? "#7A7A6E" : "#E2D6B8"} stroke={L} strokeWidth={6} />
      {/* hiên gạch, bậc thềm */}
      <path d="M-300 1260 H900 L940 1420 H-300Z" fill={dem ? "#6A3A30" : GACH} stroke={L} strokeWidth={5} />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 130} 1260 L${-320 + i * 136} 1420`} stroke={GACH_D} strokeWidth={3} />)}
      <path d="M-300 1420 H940 V1460 H-300Z" fill={dem ? "#5A3A32" : "#9A5040"} stroke={L} strokeWidth={4} />
      {/* sân gạch */}
      <path d="M-300 1460 H1400 V2300 H-300Z" fill={dem ? "#4A2E28" : "#B86A50"} />{vach(9).map((_, i) => <path key={i} d={`M-300 ${1490 + i * i * 11} H1400`} stroke="#8A4632" strokeWidth={4} />)}{vach(13).map((_, i) => <path key={`d${i}`} d={`M${-300 + i * 140} 1460 L${-1000 + i * 260} 2300`} stroke="#8A4632" strokeWidth={3} />)}
      <path d="M900 1300 L940 1460 H1400 V1300Z" fill={dem ? "#3A2A26" : "#A86048"} />
      {/* chum nước, chậu cây ở góc trái hiên */}
      <g transform="translate(-140 1300)"><path d="M-70 0 Q-96 -120 -50 -170 H50 Q96 -120 70 0Z" fill="#6A5240" stroke={L} strokeWidth={5} /><ellipse cy={-170} rx={52} ry={12} fill="#2A3A4A" stroke={L} strokeWidth={4} /></g>
      {gio === "tet" && <g>{/* cành đào trong lọ, bánh chưng trên bàn */}<g transform="translate(470 1260)"><path d="M-30 0 Q-40 -80 -24 -100 H24 Q40 -80 30 0Z" fill="#3A6AB8" stroke={L} strokeWidth={4} /><path d="M0 -100 Q-40 -260 -120 -330 M0 -100 Q30 -240 110 -310 M-50 -200 Q-110 -220 -150 -200" stroke="#5A3A2A" strokeWidth={7} fill="none" />{vach(16).map((_, i) => <circle key={i} cx={-140 + r01(i, 2) * 270} cy={-180 - r01(i, 3) * 170} r={10} fill="#F28AA8" stroke={L} strokeWidth={1.6} />)}</g></g>}
      {tang && <g transform="translate(560 -300)"><Rap y={170} toi={dem} /></g>}
      {ghe}
      {children}
      {gio === "tet" && <rect x={-300} y={-300} width={1680} height={2600} fill="#B87A30" opacity={0.18} />}
      {gio === "dem" && <g><Toi k={0.42} c="#06101E" /><Quang x={220} y={900} r={500} k={0.35} c="#FFE0A0" /><Quang x={950} y={950} r={260} k={0.35} c="#FFF2D8" /></g>}
      {gio === "toi" && <g><Toi k={0.3} c="#100A06" /><Quang x={300} y={380} r={900} k={0.55} c="#FFD27A" /><g transform="translate(300 400)"><path d="M0 -20 V10" stroke={L} strokeWidth={4} /><circle cy={26} r={18} fill="#FFF2C0" stroke={L} strokeWidth={3} /></g></g>}
      {gio === "sang" && <Quang x={960} y={300} r={900} k={0.3} c="#FFF6D0" />}
      {gio === "chieu" && <rect x={-300} y={-300} width={1680} height={2600} fill="#C8742A" opacity={0.12} />}
    </g>
  );
};
/** ghế mây ở chỗ của nó trên hiên */
const Ghe: React.FC<{ lung?: boolean; suong?: number; kho?: boolean; toi?: boolean; x?: number; y?: number; s?: number }> = ({ lung, suong, kho, toi, x = GHE_X, y = GHE_Y, s = GHE_S }) => <GheMay x={x} y={y} s={s} lung={lung} suong={suong} kho={kho} toi={toi} />;
/** gà trống trên bờ tường rào (cảnh gà gáy) */
const GaTrong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), n = Math.max(0, Math.sin(f / 8)) * 12; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-10 0 V-40 M10 0 V-40" stroke="#E8A030" strokeWidth={5} /><path d="M-70 -110 Q-120 -190 -60 -230 Q-90 -170 -40 -130" fill="#2A4A3A" stroke={L} strokeWidth={4} /><path d="M-60 -60 Q-70 -140 0 -140 Q50 -140 50 -80 Q40 -36 0 -36 Q-50 -36 -60 -60Z" fill="#C8462A" stroke={L} strokeWidth={4} /><g transform={`rotate(${-n} 30 -140)`}><path d="M20 -130 Q20 -190 50 -196 Q78 -190 72 -150 Z" fill="#D8562A" stroke={L} strokeWidth={4} /><path d="M40 -196 Q44 -214 54 -204 Q60 -218 66 -200" fill="#E83A2A" stroke={L} strokeWidth={3} /><path d="M72 -170 L92 -164 L72 -158Z" fill="#F2B830" stroke={L} strokeWidth={2.4} /><circle cx={58} cy={-176} r={3.4} fill={L} /></g></g>; };

const HienBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Hien", variant);
  const nguoiGhe = (who: string, extra: Partial<React.ComponentProps<typeof Roi>>) => <Roi who={who} x={GHE_X} y={NGOI_Y + 38 * 1.5} s={1.5} ngoi {...extra} />;
  return (
    <g>
      {/* 5b · hồi ức Tết: bố ngồi ghế mây từ chiều, nhìn ra đầu ngõ; xe khách đỗ đầu ngõ xa */}
      {has("tet") && <Hien gio="tet" tang={false} ghe={<Ghe />}><g transform="translate(1110 1080) scale(0.22)"><XeKhach x={0} y={0} /></g>{nguoiGhe("boTet", { e: "neutral", mat: "mo", mieng: "neutral", nhin: 8, t: [560, 1180], p: [690, 1180] })}<Oi k={0.3} /></Hien>}
      {/* 12b · đêm, gần ba giờ: ghế mây đã quay mặt ra ngõ, ướt sương; Tèo đứng ở cửa nhìn */}
      {has("quay") && <Hien gio="dem" ghe={<Ghe suong={1} kho toi />}><Roi who="teoKhoacTang" x={230} y={1500} s={1.7} lung e="sad" t={[150, 1180]} /><Oi k={0.5} /></Hien>}
      {/* 13b · sáng: thầy đứng cạnh ghế gật gù nói; Tèo đứng nghe */}
      {has("sang") && <Hien gio="sang" ghe={<Ghe />}><Roi who="huynh" x={860} y={1640} s={1.65} flip e="neutral" mieng="neutral" o={noi} nhin={-5} dau={Math.sin(f / 10) * 4} t={[700, 1180]} /><Roi who="teo" x={300} y={1560} s={1.6} e="sad" mieng="neutral" nhin={5} /><Oi k={0.3} /></Hien>}
      {/* 15b · chiều: mẹ ngồi bậc thềm cạnh ghế mây, không ngồi lên ghế */}
      {has("meNgoi") && <Hien gio="chieu" ghe={<Ghe />}><Roi who="me" x={420} y={1500} s={1.6} ngoi e="sad" mat="xuong" mieng="neutral" nhin={5} t={[380, 1380]} p={[470, 1380]} /><Oi k={0.35} /></Hien>}
      {/* 16 · đêm: mẹ và Tèo ngồi bậc thềm. CÒN 12 GIỜ */}
      {has("dem") && <Hien gio="toi" ghe={<Ghe />}><Roi who="me" x={300} y={1500} s={1.6} ngoi e="sad" mat="xuong" mieng="neutral" nhin={4} /><Roi who="teo" x={520} y={1510} s={1.6} ngoi flip e="sad" mieng="neutral" nhin={-5} /><Oi k={0.4} /></Hien>}
      {/* 16b · mẹ đưa điện thoại cho Tèo, chỉ vào cuộc gọi */}
      {has("dua") && <g><g transform="translate(-160 -640) scale(1.5)"><Hien gio="toi" ghe={<Ghe />}><Roi who="me" x={300} y={1500} s={1.6} ngoi e="sad" mat="xuong" mieng="neutral" nhin={4} p={[420, 1290]} gp={1} /><Roi who="teo" x={560} y={1510} s={1.6} ngoi flip e="sad" mat="xuong" mieng="neutral" nhin={-4} t={[440, 1300]} /><DienThoai x={430} y={1290} s={0.12} r={-10} nen="#9ADCB0" /><Quang x={430} y={1290} r={70} k={0.5} c="#C8FFE0" /></Hien></g><Oi k={0.4} /></g>}
      {/* 16c · mẹ nói (khàn): cận mẹ, vai Tèo tiền cảnh */}
      {has("loa") && <g><g transform="translate(-700 -1300) scale(2.1)"><Hien gio="toi" ghe={<Ghe />} /></g><Roi who="me" x={430} y={2300} s={3.1} e="cry" mat="khoc" mieng="sad" o={noi} nhin={4} t={[330, 1780]} p={[540, 1780]} /><Roi who="teo" x={1010} y={2600} s={3.4} lung /><Oi k={0.45} /></g>}
      {/* 17c · mẹ nói, nghiêng mặt; ghế mây sau lưng */}
      {has("cho") && <g><g transform="translate(-500 -1100) scale(1.9)"><Hien gio="toi" ghe={<Ghe />} /></g><Roi who="me" x={690} y={2300} s={3.1} flip e="sad" mieng="sad" o={noi} nhin={-6} t={[560, 1800]} p={[800, 1800]} /><Oi k={0.45} /></g>}
      {/* 18 · mẹ úp mặt vào hai bàn tay; Tèo ngồi cạnh cầm điện thoại */}
      {has("up") && <Hien gio="toi" ghe={<Ghe />}><Roi who="me" x={330} y={1500} s={1.7} ngoi e="cry" mat="khoc" mieng="sad" dau={16} cui={14} t={[300, 1210]} p={[380, 1210]} /><Roi who="teo" x={560} y={1510} s={1.65} ngoi flip e="sad" mat="xuong" mieng="neutral" nhin={-3} t={[490, 1330]} /><DienThoai x={492} y={1322} s={0.11} r={-6} nen="#9ADCB0" /><Oi k={0.4} /></Hien>}
      {/* 18c · cận mẹ: "Mẹ thì thôi. Còn hai đứa." */}
      {has("thoi") && <g><g transform="translate(-300 -1250) scale(2.1)"><Hien gio="toi" ghe={<Ghe />} /></g><Roi who="me" x={560} y={2320} s={3.3} e="cry" mat="xuong" mieng="sad" o={noi} nhin={2} t={[450, 1800]} p={[680, 1800]} /><Oi k={0.5} /></g>}
      {/* 11b · tối dưới đèn hiên: người mua đất đếm tiền đưa mẹ, mẹ ký giấy trên ghế nhựa; thầy ngồi trong nhà */}
      {has("coc") && <Hien gio="toi" ghe={<Ghe lung />}>
        <Roi who="huynh" x={200} y={1240} s={1.1} ngoi e="neutral" mieng="neutral" nhin={6} />
        <g transform="translate(470 1480)"><rect x={-90} y={-130} width={180} height={20} fill="#C83A3A" stroke={L} strokeWidth={4} /><path d="M-80 -110 L-90 0 M80 -110 L90 0" stroke="#A82A2A" strokeWidth={10} /><GiayKeO x={0} y={-140} s={0.2} r={-84} mau="#FFFFFF" dong={["GIẤY NHẬN", "ĐẶT CỌC"]} gio="" /></g>
        <Roi who="me" x={330} y={1560} s={1.55} quy e="sad" mat="xuong" mieng="neutral" nhin={6} t={[420, 1340]} p={[470, 1350 + Math.sin(f / 5) * 3]} />
        <Roi who="muaDat" x={760} y={1620} s={1.6} flip e="neutral" mat="xuong" mieng="neutral" nhin={-3} t={[600, 1260]} p={[660, 1260]} />
        <g transform={`translate(630 ${1250 + Math.sin(f / 4) * 3})`}>{vach(4).map((_, i) => <rect key={i} x={-40 + i * 4} y={-20 - i * 3} width={80} height={36} rx={3} fill="#5AB8C8" stroke={L} strokeWidth={2} transform={`rotate(${-10 + i * 6})`} />)}</g>
        <Oi k={0.35} /></Hien>}
      {/* 11c · Tèo nói: "Mẹ, đất của bố đấy." */}
      {has("teoNoi") && <g><g transform="translate(-200 -1200) scale(2)"><Hien gio="toi" ghe={<Ghe lung />} /></g><Roi who="teo" x={540} y={2300} s={3.2} e="sad" mieng="sad" o={noi} nhin={-5} t={[430, 1790]} p={[650, 1790]} /><Oi k={0.45} /></g>}
      {/* 11d · mẹ không ngẩng lên, nói */}
      {has("meNoi") && <g><g transform="translate(-600 -1250) scale(2)"><Hien gio="toi" ghe={<Ghe lung />} /></g><Roi who="me" x={540} y={2320} s={3.3} e="sad" mat="xuong" mieng="sad" o={noi} dau={8} t={[430, 1820]} p={[660, 1850]} /><Oi k={0.45} /></g>}
      {/* 28 · tối: Tèo tự kê ghế mây ra hiên, quay mặt ra ngõ */}
      {has("ke") && <Hien gio="toi" tang={false} ghe={<Ghe x={GHE_X - len(f, 0, 50, 60, 0)} />}><Roi who="teo" x={GHE_X - 230 - len(f, 0, 50, 60, 0)} y={1460} s={1.6} e="sad" mat="xuong" mieng="neutral" nhin={6} p={[GHE_X - 120 - len(f, 0, 50, 60, 0), 1060]} t={[GHE_X - 150 - len(f, 0, 50, 60, 0), 1120]} them={{ tap: "trungTangAoPhong" }} /><Oi k={0.4} /></Hien>}
      {/* 28b · gà gáy: rạng đông, Tèo ngồi ghế mây nhìn về đầu ngõ; gà trống trên tường rào; dải tối sau chữ CANH BA */}
      {has("ga") && <Hien gio="rang" tang={false} ghe={<Ghe />}><GaTrong x={860} y={1022} s={0.7} />{nguoiGhe("teo", { e: "sad", mat: "mo", mieng: "neutral", nhin: 8, them: { tap: "trungTangAoPhong" }, t: [560, 1180], p: [690, 1180] })}<Oi k={0.3} /><DaiToi y={380} h={1000} k={0.75} /></Hien>}
    </g>
  );
};

export const HIEN_BG: Record<string, BgTap> = {
  trungTangHien: {
    label: "Hiên nhà quê Thái Bình (dựng): mặt tiền nhà cấp bốn tường xanh ngọc, mái ngói đỏ, cửa gỗ xanh, hiên gạch một bậc thềm, CÁI GHẾ MÂY cũ; sân gạch, cổng sắt, ngõ bê tông; người vẽ sẵn (đứng y≈1500–1640, ngồi bậc thềm y≈1500)",
    outdoor: true,
    variants: { noi: "người chính mở miệng theo giọng cảnh",  tet: "hồi ức Tết chiều: bố ngồi ghế mây nhìn ra ngõ, xe khách đầu ngõ", quay: "đêm: ghế đã quay ra ngõ, ướt sương, chỗ ngồi khô; Tèo đứng ở cửa", sang: "sáng: thầy đứng cạnh ghế nói", meNgoi: "chiều: mẹ ngồi bậc thềm cạnh ghế",
      dem: "tối: mẹ và Tèo ngồi bậc thềm", dua: "mẹ đưa điện thoại cho Tèo", loa: "cận mẹ khóc nói", cho: "cận mẹ nghiêng mặt nói", up: "mẹ úp mặt vào tay, Tèo cầm điện thoại", thoi: "cận mẹ nói",
      coc: "tối dưới đèn hiên: người mua đất đưa tiền, mẹ ký giấy", teoNoi: "cận Tèo nói", meNoi: "cận mẹ cúi mặt nói", ke: "Tèo kê ghế ra hiên", ga: "rạng đông: Tèo ngồi ghế, gà trống trên tường (gà gáy)" },
    render: (v) => <HienBg variant={v} />,
  },
};
export { Chu };
