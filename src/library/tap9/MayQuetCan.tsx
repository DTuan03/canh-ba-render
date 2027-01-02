import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, Khoi, len, LN, LucLac, ManHinh, MayIn, Oi, P, PhieuCan, Quang, R, r01, useHas, VanTay } from "./MayQuetChung";
import { AO_TIM, AO_TIM_SANG, BoMoi, DA_LANH, DA_NHAI, DA_THONG, DA_TRAC } from "./MayQuetNguoi";

/* ẢNH CẬN tập may-quet-can (mayQuetCan, variant = món). Mọi cận có mặt nền (gỗ, chiếu, vải) và ánh sáng có nguồn. */
/** bàn tay nhìn từ trên, ngón trỏ duỗi (gốc = cổ tay; r = hướng ngón, 0 = hướng lên) */
const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; da?: string; ao?: string; tro?: boolean; run?: number }> = ({ x, y, r = 0, s = 1, da = DA_NHAI, ao = "#7A4E34", tro = true, run = 0 }) => { const f = useCurrentFrame(), j = run ? Math.sin(f * 1.9) * run : 0; return <g transform={`translate(${x + j} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <P d="M-62 280 L-52 10 H52 L62 280Z" f={ao} w={6} /><P d="M-52 10 H52" w={6} />
  {tro ? <g><P d="M-50 0 Q-62 -60 -44 -96 Q-30 -112 30 -112 Q56 -96 52 -40 L48 0Z" f={da} w={5} />{[-30, -6, 18].map((a) => <path key={a} d={`M${a} -108 q10 -12 20 0`} stroke={LN} strokeWidth={3} fill="none" />)}<P d="M-38 -100 L-34 -236 Q-22 -252 -10 -236 L-8 -104" f={da} w={5} /><path d="M-30 -226 q8 -6 16 0" stroke="#C88A6A" strokeWidth={3} fill="none" /><P d="M-50 -40 Q-84 -60 -96 -104 Q-88 -114 -76 -106 Q-64 -78 -44 -70" f={da} w={5} /></g>
    : <g><P d="M-48 0 Q-60 -70 -46 -110 L-40 -200 Q-30 -214 -20 -200 L-16 -128 L-10 -226 Q0 -240 10 -226 L12 -130 L22 -214 Q32 -226 42 -212 L36 -116 Q60 -96 52 -40 L48 0Z" f={da} w={5} /><path d="M-46 -60 Q-80 -80 -92 -130 Q-84 -140 -72 -132 Q-60 -100 -40 -90" fill={da} stroke={LN} strokeWidth={5} /></g>}</g>; };
/** mặt máy quét nhìn gần: khối trắng xám, mặt kính đen, vòng đèn */
const MatKinh: React.FC<{ do_?: boolean }> = ({ do_ }) => { const f = useCurrentFrame(), c = do_ ? "#FF4A3A" : "#5AD8FF"; return <g><P d="M-420 260 L-360 -120 Q-350 -170 -290 -170 H290 Q350 -170 360 -120 L420 260Z" f="#D8DCE4" w={10} /><path d="M-400 160 H400" stroke="#A8AEB8" strokeWidth={8} />
  <ellipse cx={0} cy={-40} rx={270} ry={90} fill="#081018" stroke={LN} strokeWidth={8} /><ellipse cx={0} cy={-40} rx={296} ry={104} fill="none" stroke={c} strokeWidth={10} opacity={0.6} /><circle cx={Math.cos(f / 5) * 296} cy={-40 + Math.sin(f / 5) * 104} r={16} fill={c} /><Quang x={0} y={-40} r={420} k={0.5} c={c} />
  <path d="M-200 -90 L-120 -110" stroke="#FFFFFF" strokeWidth={10} opacity={0.15} strokeLinecap="round" /><circle cx={330} cy={100} r={18} fill={do_ ? "#FF4A3A" : "#5AF08A"} stroke={LN} strokeWidth={4} /></g>; };
/** mặt chiếu hoa (nền cận) */
const NenChieu: React.FC<{ toi?: boolean }> = ({ toi }) => <g><rect x={-300} y={-300} width={1680} height={2600} fill={toi ? "#5A4428" : "#C8A870"} />{Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M-300 ${-300 + i * 66} H1380`} stroke={toi ? "#4A3820" : "#B09058"} strokeWidth={4} />)}<path d="M-300 300 H1380 M-300 1700 H1380" stroke="#B82A22" strokeWidth={20} /></g>;
const NenGo: React.FC<{ c?: string; c2?: string }> = ({ c = "#6A4226", c2 = "#5A3620" }) => <g><rect x={-300} y={-300} width={1680} height={2600} fill={c} />{Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M-300 ${-200 + i * 110} Q540 ${-160 + i * 110 + r01(i, 2) * 40} 1380 ${-200 + i * 110}`} stroke={c2} strokeWidth={5} fill="none" />)}</g>;
/** điện thoại cầm tay (gốc = giữa máy) */
const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; children: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><R x={-270} y={-540} w={540} h={1080} f="#14161C" k={10} r={50} /><R x={-236} y={-470} w={472} h={930} f="#F4F6FA" k={4} r={10} /><g>{children}</g><R x={-60} y={-516} w={120} h={20} f="#2A2C34" k={0} r={10} /></g>;
/** khung video "máy đọc căn" thu nhỏ: màn hình to, thầy Trác cạnh máy (hình phẳng) */
const KhungVideo: React.FC<{ x: number; y: number; w: number; h: number; live?: boolean }> = ({ x, y, w, h, live }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y})`}><rect x={0} y={0} width={w} height={h} fill="#2E1C16" /><rect x={w * 0.5} y={h * 0.1} width={w * 0.42} height={h * 0.42} rx={6} fill="#061828" stroke="#14161C" strokeWidth={6} /><g transform={`translate(${w * 0.71} ${h * 0.31})`}><VanTay x={0} y={0} r={h * 0.14} c="#7AE8FF" quay={1} w={3} /></g>
  <circle cx={w * 0.25} cy={h * 0.4} r={h * 0.14} fill={DA_TRAC} stroke={LN} strokeWidth={4} />{[-1, 1].map((d) => <ellipse key={d} cx={w * 0.25 + d * h * 0.05} cy={h * 0.41} rx={h * 0.014} ry={h * 0.02} fill={LN} />)}<path d={`M${w * 0.25 - h * 0.04} ${h * 0.47} Q${w * 0.25} ${h * 0.5} ${w * 0.25 + h * 0.04} ${h * 0.47}`} stroke={LN} strokeWidth={3} fill="none" /><path d={`M${w * 0.25 - h * 0.15} ${h * 0.36} Q${w * 0.25} ${h * 0.16} ${w * 0.25 + h * 0.15} ${h * 0.36} Q${w * 0.25} ${h * 0.28} ${w * 0.25 - h * 0.15} ${h * 0.36}Z`} fill="#16161E" /><P d={`M${w * 0.06} ${h} Q${w * 0.08} ${h * 0.6} ${w * 0.25} ${h * 0.56} Q${w * 0.42} ${h * 0.6} ${w * 0.44} ${h}Z`} f="#232A3C" w={4} />
  {[0, 1, 2, 3].map((i) => <g key={i}><circle cx={w * (0.55 + i * 0.12)} cy={h * 0.9} r={h * 0.09} fill={["#CE9C74", "#EFC8A6", "#D8AC88", "#C48E64"][i]} stroke={LN} strokeWidth={3} /><path d={`M${w * (0.55 + i * 0.12) - h * 0.09} ${h * 0.88} Q${w * (0.55 + i * 0.12)} ${h * 0.76} ${w * (0.55 + i * 0.12) + h * 0.09} ${h * 0.88}`} fill="#1F181E" />{[-1, 1].map((d) => <circle key={d} cx={w * (0.55 + i * 0.12) + d * h * 0.03} cy={h * 0.91} r={h * 0.01} fill={LN} />)}<rect x={w * (0.55 + i * 0.12) - 10} y={h * 0.64 + Math.sin(f / 10 + i) * 4} width={20} height={30} fill="#FFFDF4" stroke={LN} strokeWidth={2} /></g>)}
  {live && <g><rect x={12} y={12} width={150} height={40} rx={6} fill={f % 30 < 18 ? "#E8281C" : "#8A1A14"} /><Chu x={87} y={42} s={24} c="#FFF" a="middle" b={800}>TRỰC TIẾP</Chu></g>}</g>; };

const CCan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  /* NGÓN TRỎ ĐẶT LÊN MẶT KÍNH (5, 18, 22): ai = khach | nhai | lanh; nhaiCo: tay bà Nhài (giá Cô) đặt tay chị Lành */
  if (has("van")) { const da = has("lanh") ? DA_LANH : has("khach") ? "#CE9C74" : DA_NHAI, ao = has("lanh") ? "#3E7AB8" : has("khach") ? "#C8603A" : "#7A4E34", xuong = len(f, 0, 24, -160, 0); return <g><NenChieu toi={!has("khach")} />
    <g transform="translate(540 -40) scale(0.9)"><ManHinh x={0} y={1000} s={1} tt={has("khong") ? "khong" : f > 40 ? "quay" : "cho"} chan={false} /></g>
    <g transform="translate(540 1320)"><MatKinh do_={has("khong")} /></g>
    {has("nhaiCo") && <Tay x={300} y={1800 + xuong * 0.6} r={22} s={1.5} da={DA_NHAI} ao="#7A4E34" tro={false} />}
    <Tay x={560} y={1520 + xuong} r={-6} s={1.7} da={da} ao={ao} />{has("an") && <Tay x={760} y={1830 + xuong} r={-38} s={1.5} da={DA_TRAC} ao="#232A3C" tro={false} />}
    {f > 24 && <g opacity={len(f, 24, 40, 0, 0.8)}><VanTay x={500} y={1290} r={50} c="#BFF2FF" w={3} /></g>}<Oi k={0.4} /></g>; }
  /* XẤP PHIẾU (2): ba tờ xòe trên chiếu */
  if (has("phieu")) return <g><NenChieu /><Quang x={700} y={300} r={800} k={0.6} c="#FFF2C8" />
    <PhieuCan x={300} y={1080} s={0.95} r={-14} chu="CĂN CẬU BÉ" so="0188" /><PhieuCan x={780} y={1060} s={0.95} r={12} chu="CĂN ÔNG MƯỜI" so="0245" /><PhieuCan x={540} y={1000} s={1.05} r={-2} chu="CĂN CÔ BẢY" so="0271" />
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${160 + i * 190} ${1600 + (i % 2) * 40}) rotate(${-20 + i * 9})`}><R x={-90} y={-130} w={180} h={260} f="#FFFDF4" k={4} r={3} /><rect x={-88} y={-128} width={176} height={30} fill="#1E5A9A" /><rect x={-60} y={-40} width={120} height={14} fill="#C82A22" /></g>)}<Oi k={0.3} /></g>;
  /* MÁY IN NHẢ PHIẾU (5b) */
  if (has("in")) return <g><NenGo /><Quang x={540} y={700} r={700} k={0.5} c="#8AD8FF" /><g transform="translate(540 1500) scale(3.4)"><MayIn x={0} y={0} nha={len(f, 6, 70, 0.1, 1)} chu="CĂN CÔ BẢY KIM GIAO" /></g><Chu x={540} y={420} s={46} c="#BFF2FF" a="middle" b={700} o={0.6}>Lễ mở phủ: 38.000.000đ</Chu><Oi k={0.35} /></g>;
  /* MÀN HÌNH TO KHÔNG CĂN, ĐÃ LƯU, ÔNG HOÀNG MƯỜI (gần) */
  if (has("man")) { const tt = has("khong") ? "khong" : has("luu") ? "luu" : has("muoi") ? "muoi" : "quay"; return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#140C0C" />
    <g transform="translate(540 1760) scale(1.48)"><ManHinh x={0} y={0} s={1} tt={tt} chan={false} lua={has("lua") ? 1 : 0} /></g>
    {has("muoi") && <g transform={`translate(${len(f, 0, 30, 1300, 780)} 1540) rotate(-8)`}><Tay x={60} y={420} r={-20} s={1.3} da={DA_LANH} ao="#3E7AB8" tro={false} /><PhieuCan x={0} y={0} s={0.9} chu="CĂN CÔ BẢY" so="0271" ten="Nguyễn Thị Lành" /></g>}
    {has("luu") && <g><Tay x={420} y={1900} r={10} s={1.6} da={DA_NHAI} /><Tay x={760} y={1950} r={-26} s={1.5} da={DA_THONG} ao="#5E6874" tro={false} /></g>}
    {has("khong") && <g><Quang x={540} y={1000} r={900} k={0.35 + Math.sin(f / 6) * 0.06} c="#FF2A1A" /></g>}<Oi k={0.45} /></g>; }
  /* HAI LẦN HAI CĂN (23b): hai tờ phiếu một người */
  if (has("hai")) return <g><NenChieu toi /><Quang x={540} y={700} r={800} k={0.5} c="#8AD8FF" />
    <PhieuCan x={310} y={900} s={1} r={-8} chu="CĂN CẬU BÉ" so="0302" ten="Lần 1" /><g opacity={len(f, 20, 34, 0, 1)}><PhieuCan x={770} y={960} s={1} r={7} chu="CĂN CÔ CHÍN" so="0303" ten="Lần 2" /></g>
    <Chu x={310} y={1300} s={52} c="#FFD24A" a="middle" b={800}>LẦN 1</Chu><Chu x={770} y={1360} s={52} c="#FFD24A" a="middle" b={800} o={len(f, 20, 34, 0, 1)}>LẦN 2</Chu><Tay x={560} y={1900} r={-4} s={1.5} da="#C89468" ao="#2E8A6A" /><Oi k={0.4} /></g>;
  /* DÒNG CODE trên máy tính (25, 26): sang = dòng hai sáng lên */
  if (has("code")) { const sang = has("sang"); return <g><NenChieu toi /><Quang x={540} y={900} r={900} k={0.5} c="#7AC8FF" />
    <g transform="translate(540 1000)"><P d="M-480 420 L-430 -420 H430 L480 420Z" f="#3A3E48" w={10} /><R x={-410} y={-400} w={820} h={780} f="#0A1218" k={6} />
      {[["# đọc căn", "#5A7A8A"], ["can = chon_bua(danh_sach_cac_vi)", "#7AE8A8"], ["", ""], ["# riêng mẹ", "#5A7A8A"], ["neu van_tay == ME:", "#FFD27A"], ["    in('KHÔNG CĂN')", "#FF8A7A"]].map(([t, c], i) => <Chu key={i} x={-370} y={-300 + i * 92} s={i === 1 || i >= 4 ? 40 : 32} c={c} b={i === 1 || i >= 4 ? 700 : 500} w={i === 1 ? 730 : undefined}>{t}</Chu>)}
      {sang && <rect x={-400} y={-56} width={800} height={200} fill="#FFD27A" opacity={0.12 + Math.sin(f / 8) * 0.05} stroke="#FFD27A" strokeWidth={4} />}
      <rect x={-370 + ((f / 15) % 2 < 1 ? 0 : 2000)} y={180} width={22} height={40} fill="#E8F6FF" /><P d="M-540 420 H540 L500 500 H-500Z" f="#8A8E98" w={8} /></g>
    {sang && <Tay x={980} y={1500} r={-60} s={1.4} da={DA_THONG} ao="#5E6874" />}<Oi k={0.4} /></g>; }
  /* ĐIỆN THOẠI: video hơn một triệu lượt xem (14) */
  if (has("video")) return <g><NenGo c="#2A2016" c2="#22180E" /><Quang x={540} y={900} r={800} k={0.5} c="#9AD8FF" />
    <DienThoai x={540} y={960} r={-3}><KhungVideo x={-236} y={-470} w={472} h={300} /><Chu x={-210} y={-120} s={34} c="#1A1A20" b={800} w={420}>Máy đọc căn đầu tiên</Chu><Chu x={-210} y={-76} s={26} c="#5A5A6A" b={600} w={420}>1.240.000 lượt xem · 3 tháng</Chu>{[0, 1, 2].map((i) => <g key={i}><circle cx={-180} cy={10 + i * 120} r={30} fill={["#C8603A", "#E8C24A", "#4A7A6A"][i]} /><rect x={-130} y={-8 + i * 120} width={300} height={14} rx={7} fill="#B8BCC8" /><rect x={-130} y={18 + i * 120} width={200 - i * 30} height={12} rx={6} fill="#D8DCE4" /></g>)}<Chu x={-210} y={420} s={24} c="#2A6AC8" b={700}>86 nghìn lượt thích · 12 nghìn bình luận</Chu></DienThoai>
    <Oi k={0.4} c="#0A0604" /></g>;
  /* ĐIỆN THOẠI PHÁT TRỰC TIẾP, ngón tay run bấm trượt (27) */
  if (has("live")) return <g><NenChieu toi /><Quang x={540} y={900} r={800} k={0.45} c="#9AD8FF" />
    <DienThoai x={540} y={900} s={0.95}><KhungVideo x={-236} y={-470} w={472} h={700} live /><Chu x={-210} y={300} s={30} c="#1A1A20" b={800}>2.140 người đang xem</Chu><R x={-150} y={360} w={300} h={70} f="#E8281C" k={0} r={35} /><Chu x={0} y={406} s={28} c="#FFF" a="middle" b={800}>KẾT THÚC</Chu></DienThoai>
    <Tay x={720 + Math.sin(f / 2) * 18} y={1820} r={-30} s={1.5} da={DA_TRAC} ao="#232A3C" run={6} /><Oi k={0.45} /></g>;
  /* LỤC LẠC trên ban Cô Bảy (13, 20b): rung, khói thẳng; then = cửa cài then phía sau */
  if (has("lucLac")) return <g><NenGo c="#2A1C22" c2="#22161A" />{has("then") && <g><R x={640} y={200} w={420} h={1100} f="#4A3226" k={7} />{[700, 800, 900, 1000].map((x) => <path key={x} d={`M${x} 200 V1300`} stroke="#3A2418" strokeWidth={6} />)}<R x={600} y={720} w={480} h={50} f="#8A6A4A" k={6} /><R x={760} y={690} w={60} h={110} f="#6A4A30" k={5} /></g>}
    <Quang x={360} y={900} r={600} k={0.5} c="#C89AFF" /><R x={-300} y={1300} w={1680} h={1100} f={AO_TIM} k={8} /><path d="M-300 1340 H1380" stroke="#E8C24A" strokeWidth={12} />{[-100, 200, 500, 800].map((a) => <path key={a} d={`M${a} 1600 q40 -50 80 0 q-40 40 -80 0`} stroke={AO_TIM_SANG} strokeWidth={6} fill="none" />)}
    <g transform="translate(240 1300)"><P d="M-90 0 H90 L74 -110 H-74Z" f="#F2EEE6" w={7} /><path d="M-60 -56 q30 -24 60 0 q30 24 60 0" stroke="#2A6AC8" strokeWidth={5} fill="none" /><path d="M0 -110 V-220" stroke="#C83A2A" strokeWidth={6} /><circle cx={0} cy={-222} r={6} fill="#FF8A3A" /><Khoi x={0} y={-228} h={700} o={0.45} thang={has("thang")} /></g>
    <LucLac x={560} y={300} s={2.6} rung={has("rung") ? 1 : 0} /><Oi k={0.45} /></g>;
  /* HAI TAY XOA NHAU bên đôi bó mồi (11) */
  if (has("tay")) { const x = Math.sin(f / 5) * 24; return <g><NenGo c="#3A2418" c2="#2E1C12" /><R x={-300} y={1250} w={1680} h={1100} f={AO_TIM} k={8} /><path d="M-300 1290 H1380" stroke="#E8C24A" strokeWidth={12} /><Quang x={540} y={900} r={500} k={0.5} c="#FFB060" />
    <g transform="translate(820 1230) rotate(14) scale(3)"><BoMoi f={f} /></g><g transform="translate(940 1240) rotate(22) scale(3)"><BoMoi f={f} /></g>
    <Tay x={420 + x} y={1640} r={70} s={1.6} tro={false} /><Tay x={560 - x} y={1660} r={-70} s={1.6} tro={false} />{[0, 1, 2].map((i) => <circle key={i} cx={490 + i * 30} cy={1080 - ((f * 2 + i * 40) % 160)} r={8} fill="#FFD27A" opacity={0.6 * (1 - ((f * 2 + i * 40) % 160) / 160)} />)}<Oi k={0.4} /></g>; }
  /* ÁO TÍM gấp cất xuống đáy hòm (10b) */
  if (has("ao")) return <g><NenGo c="#4A3020" c2="#3A2418" /><Quang x={540} y={700} r={700} k={0.4} c="#FFC870" />
    <g transform="translate(540 1200)"><P d="M-420 -360 H420 V360 H-420Z" f="#6A4226" w={10} /><R x={-380} y={-320} w={760} h={640} f="#2E1C12" k={6} /><g transform={`translate(0 ${len(f, 0, 60, -260, 80)})`}><R x={-260} y={-120} w={520} h={220} f={AO_TIM} k={8} r={10} /><path d="M-260 -60 H260" stroke="#E8C24A" strokeWidth={10} /><path d="M-200 40 Q0 80 200 40" stroke="#E8C24A" strokeWidth={6} fill="none" />{[-140, 0, 140].map((a) => <path key={a} d={`M${a - 30} 0 q30 -36 60 0 q-30 30 -60 0`} stroke="#E8C24A" strokeWidth={5} fill={AO_TIM_SANG} />)}</g></g>
    <Tay x={200} y={1800} r={30} s={1.4} tro={false} /><Tay x={880} y={1800} r={-30} s={1.4} tro={false} /><Oi k={0.45} /></g>;
  /* TỜ PHIẾU KHÔNG CĂN kẹp trong ví (31) */
  if (has("vi")) return <g><NenGo c="#8A6A4A" c2="#7A5A3A" /><Quang x={700} y={300} r={900} k={0.7} c="#FFE8B0" />
    <g transform="translate(540 1100) rotate(-4)"><R x={-400} y={-300} w={800} h={600} f="#3A2A22" k={9} r={30} /><R x={-360} y={-260} w={720} h={520} f="#5A4232" k={5} r={20} /><g transform="translate(-40 10) rotate(-6)"><PhieuCan x={0} y={0} s={0.9} khong so="0301" ten="Trần Thị Nhài" /></g></g>
    <Tay x={950} y={1800} r={-30} s={1.5} da={DA_THONG} ao="#5E6874" tro={false} /><Oi k={0.3} /></g>;
  return <g><NenGo /><Khoi x={540} y={1500} /></g>;
};

export const CAN_BG: Record<string, BgTap> = {
  mayQuetCan: { label: "Ảnh cận tập máy quét căn", variants: { van: "ngón trỏ đặt lên mặt kính máy quét, màn hình quay vân tay", khach: "(van) tay khách", lanh: "(van) tay chị Lành", nhaiCo: "(van) tay bà Nhài dắt tay chị Lành", an: "(van) tay thầy Trác ấn tay vợ xuống", khong: "(van, man) chữ đỏ KHÔNG CĂN",
    phieu: "xấp phiếu CĂN CÔ BẢY, CĂN ÔNG MƯỜI, CĂN CẬU BÉ", in: "máy in nhả phiếu", man: "màn hình to gần", luu: "(man) ĐÃ LƯU VÂN TAY, tay mẹ và tay con", muoi: "(man) CĂN ÔNG HOÀNG MƯỜI, phiếu cũ CĂN CÔ BẢY giơ cạnh", lua: "(man) ánh lửa mồi",
    hai: "hai tờ phiếu một người quét hai lần", code: "hai dòng code trên máy tính", sang: "(code) dòng hai sáng lên, tay chỉ", video: "điện thoại: video hơn một triệu lượt xem", live: "điện thoại phát trực tiếp, ngón tay run",
    lucLac: "lục lạc đồng trên ban Cô Bảy", rung: "(lucLac) rung", thang: "(lucLac) khói hương đứng thẳng", then: "(lucLac) cửa cài then phía sau", tay: "hai tay xoa nhau cạnh đôi bó mồi", ao: "áo tím gấp cất xuống đáy hòm", vi: "tờ phiếu KHÔNG CĂN kẹp trong ví" }, render: (v) => <CCan variant={v} /> },
};
