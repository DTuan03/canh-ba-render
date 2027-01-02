import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { ChiaKhoa, CocTien, DaiToi, DemNguoc, DienThoai, DonNghi, MamCung, Nen, Oi, PhaoHop, PhongBi, Quang, SoDo, SoHang, ThungBanh, ToTuoi, Troi, TuaVit, useHas } from "./XungTuoiChung";
import { DA_AN, DA_HUU, DA_SI, DA_TUAN, L, len, Roi, vach } from "./XungTuoiNguoi";

/* ẢNH CẬN tập "Xung tuổi với xe": mặt tài xế trong cabin đêm, sổ hàng đang ghi, tờ tuổi lái phụ trao tay, đơn xin nghỉ bị rút đi, sớ đỏ và cọc tiền vay,
 * bánh xe trong đêm, tấm ván mới bốn vít, con vít lỏng, lạt buộc mâm, túi phụ xe (phong bì, chìa, tua vít), thùng pháo rạch, tin nhắn, dòng sổ, mặt anh Hựu năm sau. */
/** bàn tay từ mép khung vào: gốc = chỗ cầm, r = góc cánh tay (0: tay từ dưới lên), ao = màu tay áo */
const Tay: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, da = DA_TUAN, ao = "#2A3450", children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-70 160 L-80 900 H80 L70 160Z" fill={ao} stroke={L} strokeWidth={7} />
    <path d="M-60 170 Q-80 60 -40 0 Q0 -20 30 0 Q70 60 60 170Z" fill={da} stroke={L} strokeWidth={7} />
    <path d="M-40 4 Q-50 -40 -20 -46 Q0 -40 0 -10 M0 -10 Q4 -60 30 -56 Q50 -40 30 0" fill={da} stroke={L} strokeWidth={6} />
    {children}
  </g>
);
/** ngón trỏ chỉ (nằm ngang theo r): gốc = đầu ngón */
const NgonTro: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string }> = ({ x, y, s = 1, r = 0, da = DA_TUAN, ao = "#2A3450" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M60 -50 L700 -70 V90 L60 70Z" fill={ao} stroke={L} strokeWidth={7} />
    <path d="M70 -54 Q0 -60 -20 -30 L-150 -26 Q-176 -14 -150 4 L-20 6 Q-40 40 0 70 L70 66Z" fill={da} stroke={L} strokeWidth={7} />
  </g>
);
const BanGo: React.FC<{ c?: string }> = ({ c = "#7A4A2E" }) => <g><rect x={-300} y={-300} width={1680} height={2600} fill={c} />{vach(14).map((_, i) => <path key={i} d={`M-300 ${-200 + i * 180} Q540 ${-160 + i * 180} 1380 ${-210 + i * 180}`} stroke="#000" strokeOpacity={0.12} strokeWidth={8} fill="none" />)}</g>;

const CanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 4c · cận anh Hựu cầm lái đêm, đèn taplô hắt xanh, mắt trũng mỏi */}
      {has("volang") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0C16" /><Quang x={540} y={1700} r={900} k={0.4} c="#3A8AFF" />
        <Roi who="huu" x={540} y={2500} s={4.2} e="sad" mieng="sad" mat="mo" tham nhin={0} />
        <g transform="translate(540 1900)"><ellipse rx={560} ry={150} fill="none" stroke={L} strokeWidth={70} /><ellipse rx={560} ry={150} fill="none" stroke="#24242C" strokeWidth={54} /></g>
        <Oi k={0.6} /></g>}
      {/* 5c · cận sổ hàng bìa xanh, tay Tuân viết dòng "14 thùng hàng nhà, dỡ lại bãi" */}
      {has("so") && <g><Nen c={["#6A5A48", "#8A7660", "#5A4A3A"]} y={1920} />
        <SoHang x={540} y={1000} s={1.25} r={-3} viet={len(f, 10, 120, 0.15, 1)} />
        <Tay x={760 + len(f, 10, 120, -60, 120)} y={900} s={1} r={-30}><path d="M-10 -10 L-90 -150" stroke="#1E3A8A" strokeWidth={14} strokeLinecap="round" /></Tay>
        <Oi k={0.35} /></g>}
      {/* 6b · tay ông Sĩ (áo da) đưa tờ tuổi lái phụ cho tay thầy Ẩn (áo the) trên mâm cúng */}
      {has("totuoi") && <g><Troi g="som" y={1300} /><rect x={-300} y={1100} width={1680} height={1300} fill="#B8B2A6" />
        <MamCung x={540} y={1700} s={1.4} khoi={0.6} />
        <ToTuoi x={560} y={880} s={1.05} r={-4} />
        <Tay x={330} y={1180} s={1.1} r={35} da={DA_SI} ao="#2A2426" />
        <Tay x={820} y={1000} s={1.1} r={-40} da={DA_AN} ao="#3A3A44" />
        <Oi k={0.35} /></g>}
      {/* 9c · đơn xin nghỉ viết xong trên đầu xe, tay ông Sĩ (áo da) rút đi */}
      {has("don") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#E8E0CC" /><path d="M-300 1500 H1380 V2300 H-300Z" fill="#C8BFA8" />
        <g transform={`translate(${len(f, 20, 120, 0, 160)} ${len(f, 20, 120, 0, -80)})`}><DonNghi x={540} y={960} s={1.2} r={-3} />
          <Tay x={900} y={480} s={1.1} r={140} da={DA_SI} ao="#2A2426" /></g>
        <Oi k={0.35} /></g>}
      {/* 10b · tờ sớ đỏ giải xung trên bàn, tay chị Hựu đặt cọc tiền vay chun buộc bên cạnh */}
      {has("sodo") && <g><BanGo />
        <SoDo x={330} y={980} s={1.25} r={-6} />
        <CocTien x={760} y={len(f, 0, 30, 1180, 1220)} s={1.1} r={8} n={7} />
        <Tay x={820} y={1260} s={1.1} r={-20} da="#DDB08C" ao="#8A3A3A" />
        <Oi k={0.35} /></g>}
      {/* 11c · bánh xe sau trong đêm ở bãi, ánh đèn đường */}
      {has("lop") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#1A1C24" /><rect x={-300} y={-300} width={1680} height={1400} fill="#E8E0CC" opacity={0.2} /><path d="M-300 1100 H1380" stroke="#C8501E" strokeWidth={40} opacity={0.6} />
        <g transform="translate(540 1200)"><path d="M-420 -100 A420 420 0 0 1 420 -100" fill="#0E0E12" /><circle r={340} fill="#141414" stroke={L} strokeWidth={10} />{vach(24).map((_, i) => <path key={i} d="M0 -340 v40" stroke="#2A2A2E" strokeWidth={14} transform={`rotate(${i * 15})`} />)}<circle r={170} fill="#8A9096" stroke={L} strokeWidth={8} />{vach(8).map((_, i) => <circle key={i} cx={Math.cos(i * 0.785) * 110} cy={Math.sin(i * 0.785) * 110} r={14} fill="#4A4A50" />)}<circle r={50} fill="#5A5A60" stroke={L} strokeWidth={5} /></g>
        <rect x={-300} y={1540} width={1680} height={800} fill="#2A2A2E" /><Quang x={900} y={300} r={600} k={0.3} c="#FFD890" />
        <Oi k={0.6} /></g>}
      {/* 12b · cận tấm ván mới bốn vít sáng, vệt keo; thảm cao su đang trải đè lên; tay thợ cầm tua vít */}
      {has("vit") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#1E1E22" /><Quang x={540} y={900} r={700} k={0.5} c="#FFE8A0" />
        <path d="M60 300 H1020 L1080 1600 H0Z" fill="#C8A26A" stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${54 - i * 9} ${480 + i * 200} H${1026 + i * 9}`} stroke="#A8824A" strokeWidth={5} />)}
        <path d="M60 310 H1020 M10 1590 H1070" stroke="#F4E8C8" strokeWidth={12} opacity={0.6} />
        {[[150, 400], [930, 400], [110, 1480], [970, 1480]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={30} fill="#EEF2F6" stroke={L} strokeWidth={5} /><path d={`M${x - 16} ${y} h32 M${x} ${y - 16} v32`} stroke={L} strokeWidth={5} /></g>)}
        <path d={`M-300 ${1600 - len(f, 0, 200, 0, 900)} H1380 V2300 H-300Z`} fill="#2E2C2C" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1640 - len(f, 0, 200, 0, 900) + i * 80} H1380`} stroke="#444" strokeWidth={8} />)}
        <Tay x={1000} y={420} s={0.9} r={160} da="#C88E64" ao="#26304A"><TuaVit x={0} y={-10} s={1.2} r={180} /></Tay>
        <Oi k={0.5} /></g>}
      {/* 14c · sáng mười ba: cận con vít lỏng ra nửa vòng ở góc tấm ván, mép thảm cuộn; thẻ đếm ngược */}
      {has("vitlong") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#6A625A" />
        <path d="M-300 600 H1380 V2300 H-300Z" fill="#C8A26A" stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <path key={i} d={`M-300 ${760 + i * 200} H1380`} stroke="#A8824A" strokeWidth={6} />)}
        <g transform="translate(540 1150) scale(2.2)"><ellipse cx={0} cy={40} rx={120} ry={40} fill="#2A2018" /><rect x={-36} y={-10 - len(f, 10, 80, 0, 30)} width={72} height={60} fill="#B8C0C8" stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <path key={i} d={`M-36 ${10 + i * 12 - len(f, 10, 80, 0, 30)} h72`} stroke="#7A828A" strokeWidth={4} />)}<ellipse cy={-14 - len(f, 10, 80, 0, 30)} rx={90} ry={34} fill="#EEF2F6" stroke={L} strokeWidth={6} /><path d={`M-50 ${-14 - len(f, 10, 80, 0, 30)} h100`} stroke={L} strokeWidth={8} transform={`rotate(${len(f, 10, 80, 0, -90)} 0 ${-14 - len(f, 10, 80, 0, 30)})`} /></g>
        <g transform="translate(540 380)"><rect x={-900} y={-120} width={1800} height={240} rx={120} fill="#2E2C2C" stroke={L} strokeWidth={6} />{vach(12).map((_, i) => <path key={i} d={`M${-800 + i * 140} -116 V116`} stroke="#444" strokeWidth={8} />)}</g>
        <path d="M-300 600 L1380 1400 V600Z" fill="#FFF2D0" opacity={0.12} />
        <DemNguoc ngay="SÁNG MÙNG 13" con="CÒN 2 NGÀY" y={700} />
        <Oi k={0.5} /></g>}
      {/* 15d · cận hai tay anh Hựu kéo lạt buộc chặt mâm lễ giải xung */}
      {has("lat") && <g><BanGo c="#8A5A34" />
        <g transform="translate(540 1500) scale(2.2)"><ellipse cy={0} rx={200} ry={34} fill="#C8A040" stroke={L} strokeWidth={4} /><SoDo x={-90} y={-170} s={0.32} r={-6} />{vach(6).map((_, i) => <circle key={i} cx={-10 + (i % 3) * 44} cy={-50 - Math.floor(i / 3) * 40} r={26} fill={["#E8A020", "#5AA040", "#E04A2A"][i % 3]} stroke={L} strokeWidth={3} />)}<path d="M-200 0 Q-210 -260 0 -300 Q210 -260 200 0" fill="#E8F4FF" opacity={0.25} stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={3} /><path d={`M-200 -40 Q0 ${-10 - len(f, 10, 60, 0, 40)} 200 -40`} stroke="#C8A060" strokeWidth={7} fill="none" /></g>
        <Tay x={160 + len(f, 10, 60, 0, -40)} y={1360} s={1} r={60} da={DA_HUU} ao="#5E6844" /><Tay x={920 + len(f, 10, 60, 0, 40)} y={1360} s={1} r={-60} da={DA_HUU} ao="#5E6844" />
        <Oi k={0.35} /></g>}
      {/* 20b · túi áo phụ xe: tay Tuân sờ phong bì đỏ, rồi chùm chìa xe, cây tua vít */}
      {has("tui") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A3450" />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 180} -300 V2300`} stroke="#22293F" strokeWidth={10} />)}
        <path d="M120 700 H960 V1700 Q540 1800 120 1700Z" fill="#3E5276" stroke={L} strokeWidth={8} /><path d="M120 700 Q540 820 960 700" stroke="#2A3A5A" strokeWidth={14} fill="none" />
        <PhongBi x={420} y={900} s={2.2} r={-8} do_ />
        <TuaVit x={760} y={760} s={2.2} r={-170} />
        <Tay x={len(f, 0, 90, 440, 660)} y={1120} s={1.1} r={-10} da={DA_TUAN} ao="#2A3450"><ChiaKhoa x={0} y={-60} s={2.2} r={len(f, 0, 90, 0, 30)} /></Tay>
        <Quang x={540} y={600} r={600} k={0.25} c="#FFB050" /><Oi k={0.5} /></g>}
      {/* 21b · cận thùng "bánh quy" bị rạch: bên trong là pháo hộp giấy đỏ, dây ngòi đỏ (không nổ, không lửa) */}
      {has("phao") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#3A3E44" />
        <ThungBanh x={420} y={700} s={1.3} r={-4} />
        <PhaoHop x={560} y={1500} s={1.5} />
        <Tay x={950} y={1180} s={1} r={120} da={DA_TUAN} ao="#2A3450"><path d="M0 -10 L-60 -140" stroke="#E8E8EC" strokeWidth={20} strokeLinecap="round" /><path d="M0 -10 L-30 -70" stroke="#E8C82A" strokeWidth={24} strokeLinecap="round" /></Tay>
        <Quang x={540} y={1100} r={700} k={0.3} c="#FFB050" /><Oi k={0.55} /></g>}
      {/* 22b · màn hình điện thoại nứt trong tay anh Hựu: tin nhắn của ông Sĩ tối 23 tháng Chạp */}
      {has("tinnhan") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#1E1A18" />
        <Tay x={540} y={1500} s={1.3} r={0} da={DA_HUU} ao="#5E6844" />
        <DienThoai x={540} y={1000} s={2.4} man="tin" />
        <Quang x={540} y={1000} r={600} k={0.35} c="#C8DCFF" /><Oi k={0.5} /></g>}
      {/* 23 · dòng sổ Tuân tự ghi hôm 23: ngón tay chỉ dòng tô vàng */}
      {has("sodong") && <g><Nen c={["#3A2E26", "#5A4A3A", "#3A2E26"]} y={1920} />
        <SoHang x={540} y={1000} s={1.2} hl />
        <NgonTro x={700} y={860} s={0.8} r={0} />
        <Quang x={540} y={900} r={600} k={0.3} c="#FFD890" /><Oi k={0.5} /></g>}
      {/* 26c · gà gáy: cận anh Hựu năm sau ở bãi xe huyện, sáng sớm, mặt bình thản (dải tối sau chữ CANH BA) */}
      {has("cuoi") && <g><Troi g="som" y={1400} /><rect x={-300} y={1200} width={1680} height={1200} fill="#B8B2A6" />
        <Roi who="huu" x={560} y={2500} s={4.0} e="neutral" mieng="neutral" mat="mo" nhin={-4} />
        <DaiToi y={200} h={900} k={0.6} /><Oi k={0.35} /></g>}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  xungTuoiCan: {
    label: "Ảnh cận tập Xung tuổi với xe: sổ hàng, tờ tuổi, đơn xin nghỉ, sớ đỏ, tấm ván bốn vít, con vít lỏng, thùng pháo bánh quy, tin nhắn, túi phụ xe",
    variants: { volang: "mặt tài xế cabin đêm", so: "sổ hàng đang ghi", totuoi: "trao tờ tuổi lái phụ", don: "đơn xin nghỉ bị rút", sodo: "sớ đỏ và cọc tiền vay", lop: "bánh xe trong đêm", vit: "tấm ván mới bốn vít, trải thảm", vitlong: "con vít lỏng, đếm ngược 2 ngày", lat: "tay buộc lạt mâm lễ", tui: "túi phụ xe: phong bì, chìa, tua vít", phao: "thùng bánh quy rạch ra pháo hộp", tinnhan: "tin nhắn trên điện thoại nứt", sodong: "ngón tay chỉ dòng sổ", cuoi: "mặt tài xế năm sau (gà gáy)" },
    render: (v) => <CanBg variant={v} />,
  },
};
