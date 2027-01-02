import React from "react";
import { useCurrentFrame } from "remotion";
import { BanOng, BanThoBo, BaGac, CauThang, CHIEU_Y, DA, DA_D, DA_S, DenTuyp, DoXay, GACH, GACH_D, Lich, MuoiTieu, Nen, Quang, QuatTuong, r01, SAN1, SAN2, TRAN, TUONG, TUONG_D, XM, XM_D, XM_S, XM_UOT, LIM, LIM_D, LIM_S, BAT, BAT_D, BanTay, type ThangKieu } from "./ThangDamChung";
import { L, vach } from "./ThangDamNguoi";

/* NỀN NHÀ MỚI của mẹ (nhà ống hai tầng Ý Yên), hai kiểu nhìn:
 * 1) NhaCat: MẶT CẮT dọc cả hai tầng (khung 1080×1920). Tầng hai (sàn y 840): ban thờ bố x ~900, ban Ông nhỏ treo tường x ~640; cửa sổ nhôm kính trái.
 *    Tầng một (sàn y 1640, nền gạch men trắng sữa kéo xuống mép dưới): cửa nhôm kính ra sân sau ở gầm chiếu nghỉ, lịch, quạt tường, đèn tuýp.
 *    Trên trần tầng hai (y < 170): sàn mái, tum, trời. Người đứng tầng một chân y 1680–1780 (s 1.2–1.4), tầng hai chân y 840–860.
 * 2) ChieuNghi: GẦN, đứng trên vế một nhìn lên CHIẾU NGHỈ (mặt sàn hình thang, góc trước phải là ô có bàn tay ở ~ (807,1445)), vế hai leo lên trái dọc tường. */
export type Gio = "ngay" | "dem" | "sang" | "chieu" | "toi";
export type NoiThat = "xay" | "trong" | "day" | "none";
/** NHÀ MẶT CẮT. thang: kiểu cầu thang · noi: đồ tầng một · den: đèn tuýp tầng một bật · banKhoi: khói bát hương ban bố · lich: số trên lịch */
export const NhaCat: React.FC<{ gio?: Gio; thang: ThangKieu; noi?: NoiThat; den?: boolean; banKhoi?: "len" | "xuong" | ""; do1?: boolean; tan?: boolean; lich?: string; khoanh?: boolean; bat?: number; cuaMo?: boolean; xe?: number; banMoi?: boolean }> = ({ gio = "ngay", thang, noi = "none", den, banKhoi = "len", do1, tan, lich = "28", khoanh, bat = 1, cuaMo, xe, banMoi }) => {
  const f = useCurrentFrame(), toi = gio === "dem", tuong = toi ? "#5A5444" : gio === "chieu" ? "#E6C890" : TUONG, tuongD = toi ? "#46402F" : TUONG_D;
  const toiNgoai = toi || gio === "toi", ngoai = toiNgoai ? ["#0E1430", "#1A2244"] : gio === "sang" ? ["#C8DCE8", "#EEF0E8"] : gio === "chieu" ? ["#E8945A", "#F6C888"] : ["#8AC4EA", "#D6ECF6"];
  const moCu = thang === "cu" || thang === "dap", mo: [number, number] = moCu ? [380, 712] : [170, 640];
  return (
    <g>
      {/* trời, mái */}<Nen c={toiNgoai ? ["#070A1C", "#10183A", "#1A2448"] : gio === "chieu" ? ["#D87A4A", "#F2A868", "#F8D49A"] : ["#7EBCE6", "#BFE0F2", "#EAF4F2"]} y={TRAN} />
      {toiNgoai && vach(16).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={20 + r01(i, 3) * 100} r={2} fill="#FFF6DC" opacity={0.5 + 0.4 * Math.sin(f / 18 + i)} />)}
      <path d={`M-300 ${TRAN - 40} H1380 V${TRAN} H-300Z`} fill={toi ? "#3A3A40" : "#9A968C"} stroke={L} strokeWidth={6} /><path d={`M560 ${TRAN - 40} V${TRAN - 150} H1000 V${TRAN - 40}`} fill={toi ? "#4A4438" : "#D8C898"} stroke={L} strokeWidth={6} /><path d={`M540 ${TRAN - 150} L780 ${TRAN - 210} L1020 ${TRAN - 150}Z`} fill="#A8402E" stroke={L} strokeWidth={6} />
      {/* TẦNG HAI */}
      <path d={`M-300 ${TRAN} H1380 V${SAN2} H-300Z`} fill={tuong} />
      {vach(6).map((_, i) => <ellipse key={i} cx={r01(i, 7) * 1080} cy={TRAN + 80 + r01(i, 8) * 500} rx={60} ry={20} fill={tuongD} opacity={0.25} />)}
      <path d={`M-300 ${SAN2 - 30} H1380 V${SAN2} H-300Z`} fill={tuongD} />
      {/* cửa sổ nhôm kính tầng hai */}<g><rect x={30} y={300} width={200} height={280} fill={ngoai[0]} stroke={L} strokeWidth={7} /><rect x={30} y={440} width={200} height={140} fill={ngoai[1]} /><path d="M130 300 V580" stroke="#C8CCD4" strokeWidth={8} /><rect x={22} y={292} width={216} height={296} fill="none" stroke="#C8CCD4" strokeWidth={8} />{!toi && <path d="M50 320 L110 320 L60 560Z" fill="#FFF" opacity={0.25} />}</g>
      {/* đèn ốp trần tầng hai */}<ellipse cx={520} cy={TRAN + 14} rx={60} ry={14} fill={gio === "toi" ? "#FFF6D0" : toi ? "#5A5A60" : "#F2F2EE"} stroke={L} strokeWidth={4} />
      {/* đồng hồ treo tường */}<g transform="translate(400 330)"><circle r={42} fill="#F6F2E4" stroke={L} strokeWidth={5} /><path d={`M0 0 L${Math.sin(f / 300) * 24} ${-Math.cos(f / 300) * 24} M0 0 L18 10`} stroke={L} strokeWidth={4} strokeLinecap="round" /></g>
      <BanOng x={640} y={560} s={0.72} toi={toi} />
      <BanThoBo x={900} y={SAN2} s={0.78} toi={toi} khoi={banKhoi} do1={do1} tan={tan} moi={banMoi} />
      {/* sàn tầng hai (dầm, gạch lát), lỗ cầu thang */}
      <path d={`M-300 ${SAN2} H${mo[0]} V${SAN2 + 62} H-300Z M${mo[1]} ${SAN2} H1380 V${SAN2 + 62} H${mo[1]}Z`} fill={XM} stroke={L} strokeWidth={6} />
      <path d={`M-300 ${SAN2} H${mo[0]} V${SAN2 + 12} H-300Z M${mo[1]} ${SAN2} H1380 V${SAN2 + 12} H${mo[1]}Z`} fill={GACH} />
      {/* TẦNG MỘT */}
      <path d={`M-300 ${SAN2 + 62} H1380 V${SAN1} H-300Z`} fill={tuong} />
      {vach(6).map((_, i) => <ellipse key={`b${i}`} cx={r01(i, 9) * 1080} cy={SAN2 + 140 + r01(i, 10) * 600} rx={70} ry={22} fill={tuongD} opacity={0.22} />)}
      {/* cửa nhôm kính ra sân sau (gầm chiếu nghỉ) */}<g><rect x={760} y={1300} width={200} height={340} fill={cuaMo ? ngoai[0] : "#5A7A94"} stroke={L} strokeWidth={6} />{cuaMo ? <g><rect x={760} y={1500} width={200} height={140} fill={toi ? "#1A1A22" : "#B8A890"} />{xe !== undefined && <g transform="translate(860 1630) scale(0.34)"><BaGac x={0} y={0} day={xe} /></g>}<path d="M760 1300 L720 1320 V1640 L760 1640Z" fill="#B8BCC4" stroke={L} strokeWidth={5} /></g> : <g><path d="M860 1300 V1640" stroke="#C8CCD4" strokeWidth={6} /><path d="M780 1320 L840 1320 L790 1500Z" fill="#FFF" opacity={0.2} /></g>}<rect x={752} y={1292} width={216} height={348} fill="none" stroke="#C8CCD4" strokeWidth={7} /></g>
      <Lich x={560} y={980} s={0.55} so={lich} am={lich === "23" ? "16 tháng Chạp" : ""} khoanh={khoanh} />
      <QuatTuong x={300} y={1080} s={0.7} quay={!toi} />
      <DenTuyp x={560} y={SAN2 + 100} s={0.8} bat={!!den || gio === "toi"} />{gio === "toi" && <g><Quang x={520} y={TRAN + 60} r={520} k={0.35} c="#FFE8B0" /><Quang x={560} y={SAN2 + 260} r={600} k={0.3} c="#FFF0C8" /></g>}
      {/* chân tường */}<path d={`M-300 ${SAN1 - 26} H1380 V${SAN1} H-300Z`} fill={tuongD} />
      <CauThang kieu={thang} toi={toi} bat={bat} />
      {/* nền gạch men tầng một kéo xuống (phối cảnh) */}
      <path d={`M-300 ${SAN1} H1380 V2400 H-300Z`} fill={toi ? "#5A5650" : GACH} />
      {vach(14).map((_, i) => <path key={i} d={`M${540 + (i - 7) * 90} ${SAN1} L${540 + (i - 7) * 260} 2400`} stroke={toi ? "#4A4640" : GACH_D} strokeWidth={4} />)}
      {[1690, 1760, 1850, 1970, 2130].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#4A4640" : GACH_D} strokeWidth={4} />)}
      {!toi && <path d={`M-300 ${SAN1} H1380 V${SAN1 + 8} H-300Z`} fill="#000" opacity={0.08} />}
      {noi === "xay" && <g><DoXay x={880} y={1700} s={0.7} kieu="bao" /><DoXay x={1010} y={1720} s={0.6} kieu="gach" /><DoXay x={150} y={1760} s={0.8} kieu="cat" /><DoXay x={430} y={1720} s={0.7} kieu="xo" /></g>}
      {noi === "trong" && <g><DoXay x={1000} y={1700} s={0.6} kieu="bao" /><DoXay x={880} y={1700} s={0.5} kieu="xo" /></g>}
      {noi === "day" && <g>{/* bộ bàn ghế gỗ, tủ ti vi */}<g transform="translate(900 1720)"><rect x={-120} y={-60} width={240} height={50} fill={LIM} stroke={L} strokeWidth={5} /><path d="M-110 -10 V40 M110 -10 V40" stroke={LIM_D} strokeWidth={12} /><path d="M-60 -60 Q0 -76 60 -60" fill="none" /></g></g>}
      {toi && <rect x={-300} y={-300} width={1680} height={2700} fill="#05060E" opacity={0.42} />}
      {toi && <Quang x={900} y={500} r={460} k={0.5} c="#FF3A2A" />}
      {gio === "sang" && <path d="M30 300 L230 300 L620 1100 L260 1200Z" fill="#FFF6D8" opacity={0.16} />}
    </g>
  );
};

/* ---------- CHIẾU NGHỈ nhìn gần ---------- */
/** tứ giác mặt chiếu nghỉ: sau trái, sau phải, trước phải, trước trái */
export const Q: [number, number][] = [[60, 1040], [900, 1040], [1040, 1580], [-260, 1580]];
/** điểm trên mặt chiếu nghỉ theo (u ngang 0..1, v sâu 0 sau → 1 trước) */
export const diem = (u: number, v: number): [number, number] => { const [a, b, c, d] = Q, l = [a[0] + (d[0] - a[0]) * v, a[1] + (d[1] - a[1]) * v], r = [b[0] + (c[0] - b[0]) * v, b[1] + (c[1] - b[1]) * v]; return [l[0] + (r[0] - l[0]) * u, l[1] + (r[1] - l[1]) * u]; };
/** ô góc có bàn tay: tâm ở (u 0.833, v 0.75) */
export const O_GOC = diem(0.833, 0.75);
export type MatChieu = "uot" | "xm" | "da" | "tro" | "cay" | "bat";
/** CHIẾU NGHỈ GẦN. mat: uot (xi măng ướt, ván khuôn) | xm (láng xi măng) | da (ốp đá, ô góc kín) | tro (ô góc để trơ xi măng) | cay (ô góc vừa cạy, tấm đá dựng) | bat (trong bạt xanh, đèn treo)
 *  toi: đêm · tay: dấu bàn tay hiện (khi mặt xi măng) · khoi: lớp khói phủ bàn tay (0..1) · ngay: chữ ngày viết (0..1) */
export const ChieuNghi: React.FC<{ mat: MatChieu; toi?: boolean; tay?: boolean; khoi?: number; ngay?: number; doThoRed?: boolean; lat?: number }> = ({ mat, toi, tay = true, khoi = 0, ngay = 1, doThoRed, lat = 0 }) => {
  const f = useCurrentFrame(), da = mat === "da" || mat === "tro" || mat === "cay", tuong = toi ? "#4E4838" : TUONG, mat0 = mat === "uot" ? XM_UOT : da ? DA : XM_S;
  const quad = Q.map((p) => p.join(" ")).join(" L");
  const cell = (u0: number, u1: number, v0: number, v1: number) => [diem(u0, v0), diem(u1, v0), diem(u1, v1), diem(u0, v1)].map((p) => p.join(" ")).join(" L");
  return (
    <g>
      {/* tường sau, cửa sổ thông gió */}<path d="M-300 -300 H1380 V1060 H-300Z" fill={tuong} />{vach(7).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={200 + r01(i, 3) * 700} rx={70} ry={22} fill={TUONG_D} opacity={0.25} />)}
      <g><rect x={640} y={330} width={260} height={360} fill={toi ? "#10183A" : "#9ACCEA"} stroke={L} strokeWidth={8} /><path d="M770 330 V690 M640 510 H900" stroke="#C8CCD4" strokeWidth={8} />{toi && <circle cx={840} cy={400} r={22} fill="#F6F2E0" opacity={0.8} />}{!toi && <path d="M660 350 L740 350 L670 600Z" fill="#FFF" opacity={0.3} />}</g>
      <path d="M-300 1010 H1380 V1060 H-300Z" fill={da ? DA_D : XM_D} />
      {/* mặt chiếu nghỉ */}
      <path d={`M${quad}Z`} fill={mat0} stroke={L} strokeWidth={8} />
      {mat === "uot" && <g><path d={`M${quad}Z`} fill="#3A3834" opacity={0.2} />{vach(5).map((_, i) => <path key={i} d={`M${diem(0.1 + i * 0.18, 0.1)[0]} ${diem(0.1 + i * 0.18, 0.1)[1]} q60 ${20 + i * 6} 120 0`} stroke="#E8ECEC" strokeWidth={4} opacity={0.3 + 0.2 * Math.sin(f / 9 + i)} fill="none" />)}{/* ván khuôn viền */}<path d={`M${Q[3][0]} ${Q[3][1]} L${Q[2][0]} ${Q[2][1]} L${Q[2][0]} ${Q[2][1] + 40} L${Q[3][0]} ${Q[3][1] + 40}Z`} fill="#C8A86A" stroke={L} strokeWidth={5} />{vach(6).map((_, i) => <path key={`s${i}`} d={`M${-40 + i * 120} 1060 q6 -60 -6 -120`} stroke="#6A3A2A" strokeWidth={6} fill="none" />)}</g>}
      {da && <g>{/* lưới đá 3 × 2, vân muối tiêu, bóng sáng */}{[0, 1, 2].map((i) => [0, 1].map((j) => { const goc = i === 2 && j === 1; if (goc && mat !== "da") return null; return <g key={`${i}${j}`}><path d={`M${cell(i / 3, (i + 1) / 3, j / 2, (j + 1) / 2)}Z`} fill={(i + j) % 2 ? DA : "#DCDCD8"} stroke={DA_D} strokeWidth={4} /><MuoiTieu x={diem(i / 3, j / 2)[0] + 20} y={diem(i / 3, j / 2)[1] + 20} w={300} h={200} n={18} i={i * 3 + j} /></g>; }))}
        <path d={`M${diem(0.1, 0.15)[0]} ${diem(0.1, 0.15)[1]} L${diem(0.5, 0.15)[0]} ${diem(0.5, 0.15)[1]} L${diem(0.35, 0.6)[0]} ${diem(0.35, 0.6)[1]}Z`} fill="#FFF" opacity={toi ? 0.08 : 0.25} /></g>}
      {(mat === "tro" || mat === "cay") && <g>{/* ô góc trơ xi măng */}<path d={`M${cell(2 / 3, 1, 0.5, 1)}Z`} fill={XM} stroke={L} strokeWidth={5} /><path d={`M${cell(2 / 3, 1, 0.5, 1)}Z`} fill="none" stroke={XM_D} strokeWidth={10} opacity={0.5} /></g>}
      {(mat === "xm" || mat === "bat") && <path d={`M${diem(0.05, 0.2)[0]} ${diem(0.05, 0.2)[1]} L${diem(0.6, 0.2)[0]} ${diem(0.6, 0.2)[1]}`} stroke="#FFF" strokeWidth={6} opacity={0.2} />}
      {/* bàn tay ở ô góc (khi mặt xi măng) */}
      {tay && mat !== "da" && <g transform={`translate(${O_GOC[0]} ${O_GOC[1]}) scale(1 0.62) rotate(-8)`}><BanTay x={0} y={-10} s={1.25} uot={mat === "uot"} ngay={ngay} khoi={khoi} /></g>}
      {mat === "cay" && <g transform={`translate(${diem(0.9, 0.52)[0] + 60} ${diem(0.9, 0.52)[1] - 20}) rotate(${-14 - lat * 6})`}>{/* tấm đá vừa cạy, dựng nghiêng vào tường */}<path d="M-130 0 L130 0 L150 -240 L-110 -250Z" fill={DA} stroke={L} strokeWidth={6} /><MuoiTieu x={-110} y={-230} w={240} h={220} n={20} i={77} /><path d="M-130 0 L130 0 L132 12 L-128 12Z" fill={XM} stroke={L} strokeWidth={4} /></g>}
      {/* vế hai: bậc leo lên trái dọc tường */}
      {vach(7).map((_, k) => { const x = 230 - k * 80, y = 1040 - k * 92, mat2 = da ? DA_S : mat === "uot" ? "#8A847A" : XM_S, ma = da ? DA : mat === "uot" ? "#7A746A" : XM; return <g key={k} strokeLinejoin="round"><path d={`M${x - 420} ${y - 92} H${x} L${x + 40} ${y - 70} H${x - 380}Z`} fill={mat2} stroke={L} strokeWidth={5} /><path d={`M${x - 380} ${y - 70} H${x + 40} V${y} H${x - 380}Z`} fill={ma} stroke={L} strokeWidth={5} />{da && <MuoiTieu x={x - 370} y={y - 66} w={400} h={60} n={8} i={k + 50} />}</g>; }).reverse()}
      {/* tay vịn vế hai và lan can chiếu nghỉ (gỗ lim, con tiện) */}
      {mat !== "uot" && <g strokeLinecap="round">{vach(7).map((_, k) => { const x = 250 - k * 80, y = 1040 - k * 92 - 40; return <g key={k}><path d={`M${x} ${y} V${y - 150}`} stroke={L} strokeWidth={14} /><path d={`M${x} ${y} V${y - 150}`} stroke={toi ? LIM_D : LIM_S} strokeWidth={7} /></g>; })}<path d="M300 900 L-260 256" stroke={L} strokeWidth={30} /><path d="M300 900 L-260 256" stroke={toi ? LIM_D : LIM} strokeWidth={20} /><path d="M300 896 L-260 252" stroke={LIM_S} strokeWidth={5} opacity={0.6} />
        <rect x={282} y={880} width={36} height={170} fill={toi ? LIM_D : LIM} stroke={L} strokeWidth={5} /><circle cx={300} cy={872} r={20} fill={LIM_S} stroke={L} strokeWidth={5} /></g>}
      {mat === "bat" && <g>{/* trong bạt: vách bạt xanh hai bên, bóng đèn treo */}<path d="M-300 -300 H1380 V1060 H-300Z" fill={BAT} opacity={0.55} />{vach(9).map((_, i) => <path key={i} d={`M${-200 + i * 160} -300 Q${-190 + i * 160 + Math.sin(f / 30 + i) * 10} 400 ${-200 + i * 160} 1060`} stroke={BAT_D} strokeWidth={14} fill="none" opacity={0.6} />)}<g transform={`translate(540 0) rotate(${Math.sin(f / 40) * 3})`}><path d="M0 0 V360" stroke={L} strokeWidth={4} /><Quang x={0} y={400} r={700} k={0.65} c="#FFD890" /><circle cy={390} r={26} fill="#FFF2C0" stroke={L} strokeWidth={4} /></g></g>}
      {/* mép trước chiếu nghỉ và bậc đầu vế một đi xuống (gần máy) */}
      <path d={`M${Q[3][0]} ${Q[3][1]} L${Q[2][0]} ${Q[2][1]} L${Q[2][0] + 40} ${Q[2][1] + 70} L${Q[3][0] - 40} ${Q[3][1] + 70}Z`} fill={da ? DA_D : XM_D} stroke={L} strokeWidth={6} />
      {[0, 1, 2].map((k) => <path key={k} d={`M-400 ${1650 + k * 110} H1480 V${1690 + k * 110} H-400Z`} fill={da ? (k % 2 ? DA : DA_S) : XM_S} stroke={L} strokeWidth={5} />)}
      {[0, 1, 2].map((k) => <path key={`r${k}`} d={`M-400 ${1690 + k * 110} H1480 V${1760 + k * 110} H-400Z`} fill={da ? DA_D : XM} stroke={L} strokeWidth={5} />)}
      {toi && <rect x={-300} y={-300} width={1680} height={2700} fill="#06060E" opacity={doThoRed ? 0.35 : 0.42} />}
      {toi && doThoRed && <Quang x={-100} y={200} r={900} k={0.4} c="#FF3A2A" />}
    </g>
  );
};
