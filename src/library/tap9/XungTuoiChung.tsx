import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { ChiaKhoa, PhongBi } from "./NhaMaChung";
import { L, vach } from "./XungTuoiNguoi";

/* Đồ vật dùng chung tập "Thầy phán anh tài xế hai mươi năm xung tuổi với xe" (xung-tuoi-voi-xe). Gốc tọa độ ghi ở từng món.
 * XE KHÁCH GIƯỜNG NẰM nhà xe ông Sĩ (dựng): thân trắng ngà, sọc cam đỏ và xanh rêu chạy dọc, hai tầng cửa kính màu trà, chữ "CAO BẰNG ⇄ HÀ NỘI · GIƯỜNG NẰM",
 *   khoang hàng dưới gầm có cửa lật, vải đỏ buộc gương (lễ cúng xe), biển số tự đặt. LỐI ĐI TRONG XE: hai dãy giường hai tầng, thảm cao su sọc ở lối đi cuối,
 *   TẤM VÁN MỚI bốn vít sáng, NGĂN TÔN hàn dưới sàn. THÙNG CÁC TÔNG in chữ "BÁNH QUY" (trong là PHÁO HỘP, dây ngòi đỏ; không vẽ nổ, không lửa).
 * SỔ HÀNG GỬI bìa xanh, PHONG BÌ ĐỎ, CHÙM CHÌA KHÓA XE, TUA VÍT, ĐIỆN THOẠI CŨ màn hình nứt, GIẤY NỢ gấp tư, TỜ SỚ ĐỎ giải xung, MÂM CÚNG XE, THẺ ĐẾM NGƯỢC.
 * Bảng màu tập: núi đá xám xanh Cao Bằng, sân bãi xi măng bụi, xe trắng ngà sọc cam; điện ông Đẩu mái ngói, tường vàng vôi, đèn dầu, áo lam giá Ông là điểm nhấn. */
export { Chieu, Chu, ChiaKhoa, DaiToi, Nen, Nen1, Oi, PhongBi, Quang, R, r01, Troi, useHas };
export const XE = "#F2ECDC", XE_D = "#D8CFB8", CAM = "#E0602A", REU = "#3E6A4E", KINH = "#3A2E26";

/* ---------- XE KHÁCH ---------- */
type XeP = { x: number; y: number; s?: number; flip?: boolean; vaiDo?: boolean; khoang?: "dong" | "mo" | "trong"; trieu?: number; cua?: number; den?: number; bun?: boolean };
/** xe khách giường nằm nhìn ngang, ĐẦU XE BÊN TRÁI (flip: đầu bên phải). Gốc = mặt đất giữa xe; dài ~1600·s, cao ~600·s.
 *  khoang: cửa khoang hàng gầm (mo: lật lên thấy trong; trong: mở mà trống) · trieu: độ trĩu đuôi (độ) · cua: cửa lên xuống mở (0..1) · den: đèn pha sáng · bun: bụi bẩn đường dài */
export const XeKhach: React.FC<XeP> = ({ x, y, s = 1, flip, vaiDo, khoang = "dong", trieu = 0, cua = 0, den = 0, bun = true }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={820} ry={26} fill="#000" opacity={0.25} />
    <g transform={`rotate(${-trieu} -700 -60)`}>
      {/* thân */}
      <path d="M-800 -80 L-800 -540 Q-800 -610 -730 -616 L760 -616 Q800 -612 800 -570 L800 -80 Z" fill={XE} stroke={L} strokeWidth={7} />
      <path d="M-800 -540 Q-800 -610 -730 -616 L-700 -616 L-760 -330 L-800 -330Z" fill="#E8E0CC" />
      {/* kính lái nghiêng, cửa sổ tầng trên, tầng dưới */}
      <path d="M-796 -330 L-748 -590 L-690 -596 L-690 -330Z" fill={KINH} stroke={L} strokeWidth={5} /><path d="M-770 -360 L-730 -560" stroke="#FFF" strokeOpacity={0.25} strokeWidth={14} />
      {vach(7).map((_, i) => <g key={i}><rect x={-650 + i * 200} y={-590} width={186} height={110} rx={10} fill={KINH} stroke={L} strokeWidth={4} /><path d={`M${-630 + i * 200} -500 L${-560 + i * 200} -580`} stroke="#FFF" strokeOpacity={0.16} strokeWidth={10} /></g>)}
      {vach(7).map((_, i) => <rect key={`d${i}`} x={-650 + i * 200} y={-430} width={186} height={104} rx={10} fill={KINH} stroke={L} strokeWidth={4} />)}
      {/* sọc cam, xanh rêu */}
      <path d="M-800 -470 H800 V-446 H-800Z" fill={CAM} /><path d="M-800 -310 Q-200 -330 200 -260 T800 -300 V-260 Q400 -230 200 -226 T-800 -270Z" fill={CAM} /><path d="M-800 -262 Q-200 -280 200 -214 T800 -252 V-232 Q400 -204 200 -200 T-800 -246Z" fill={REU} />
      <Chu x={-80} y={-350} s={46} c={REU} b={900} w={560}>CAO BẰNG ⇄ HÀ NỘI</Chu><Chu x={-80} y={-170} s={30} c="#6A5A44" b={700} w={300}>GIƯỜNG NẰM CAO CẤP</Chu>
      {/* cửa lên xuống ngay sau bánh trước */}
      <g><rect x={-680} y={-320} width={120} height={236} fill={cua > 0 ? "#2A2420" : XE_D} stroke={L} strokeWidth={5} />{cua > 0 && <g><rect x={-670} y={-150} width={100} height={20} fill="#6A6058" /><rect x={-670} y={-110} width={100} height={20} fill="#6A6058" /><Quang x={-620} y={-200} r={140} k={0.4 * cua} c="#FFE0A0" /></g>}{cua < 1 && <rect x={-680} y={-320} width={120 * (1 - cua)} height={236} fill={XE_D} stroke={L} strokeWidth={4} opacity={0.95} />}</g>
      {/* khoang hàng gầm */}
      {[-420, -120, 180].map((k, i) => <g key={k}>{khoang !== "dong" && i < 2 ? <g><rect x={k} y={-190} width={260} height={110} fill={khoang === "mo" ? "#2A2420" : "#3A3430"} stroke={L} strokeWidth={4} />{khoang === "trong" && <path d={`M${k + 10} -90 H${k + 250}`} stroke="#5A524A" strokeWidth={6} />}<path d={`M${k} -190 L${k + 20} -300 H${k + 240} L${k + 260} -190Z`} fill={XE_D} stroke={L} strokeWidth={4} /></g> : <g><rect x={k} y={-190} width={260} height={110} fill={XE_D} stroke={L} strokeWidth={4} /><rect x={k + 110} y={-146} width={40} height={12} rx={4} fill="#8A8278" /></g>}</g>)}
      {/* đuôi: đèn hậu đỏ */}
      <rect x={770} y={-300} width={30} height={90} rx={6} fill="#C8201E" stroke={L} strokeWidth={4} /><rect x={770} y={-200} width={30} height={40} rx={6} fill="#E8A020" stroke={L} strokeWidth={3} />
      {/* đầu: đèn pha, cản, gương có vải đỏ */}
      <rect x={-806} y={-170} width={40} height={50} rx={8} fill={den > 0 ? "#FFF6C8" : "#D8D8C8"} stroke={L} strokeWidth={4} />{den > 0 && <Quang x={-830} y={-150} r={260} k={0.7 * den} c="#FFF2B0" />}
      <path d="M-812 -100 H-640 V-70 H-812Z" fill="#5A5A60" stroke={L} strokeWidth={4} />
      <path d="M-790 -520 Q-860 -540 -870 -470 L-876 -400" stroke={L} strokeWidth={8} fill="none" /><rect x={-896} y={-420} width={40} height={74} rx={8} fill="#2A2A2E" stroke={L} strokeWidth={4} />
      {vaiDo && <g><path d={`M-870 -480 q-30 10 -40 40 q${-6 + Math.sin(f / 10) * 4} 40 -30 80`} stroke="#D8202A" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M-870 -480 q-20 30 -10 70" stroke="#D8202A" strokeWidth={10} fill="none" /><circle cx={-872} cy={-482} r={14} fill="#D8202A" stroke={L} strokeWidth={3} /></g>}
      {bun && <path d="M-800 -120 Q-400 -150 0 -110 T800 -130 V-80 H-800Z" fill="#8A7A62" opacity={0.28} />}
    </g>
    {/* bánh xe */}
    {[-560, 420, 600].map((k) => <g key={k}><path d={`M${k - 110} -80 A110 110 0 0 1 ${k + 110} -80`} fill="#1E1A18" /><circle cx={k} cy={-70} r={78} fill="#1A1818" stroke={L} strokeWidth={5} /><circle cx={k} cy={-70} r={40} fill="#9AA0A6" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <circle key={i} cx={k + Math.cos(i) * 24} cy={-70 + Math.sin(i) * 24} r={5} fill="#5A5A60" />)}</g>)}
  </g>;
};
/** xe khách nhìn thẳng đầu xe: gốc = mặt đất giữa, rộng ~620·s. vaiDo: dải vải đỏ buộc gương · bua: lá bùa dán kính · so: biển số · den: pha */
export const XeTruoc: React.FC<{ x: number; y: number; s?: number; vaiDo?: boolean; bua?: boolean; so?: string; den?: number; cu?: boolean }> = ({ x, y, s = 1, vaiDo, bua, so = "11B-027.39", den = 0, cu }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={360} ry={22} fill="#000" opacity={0.25} />
    <path d="M-300 -60 L-310 -760 Q-300 -820 -240 -826 H240 Q300 -820 310 -760 L300 -60Z" fill={cu ? "#D8D0B0" : XE} stroke={L} strokeWidth={7} />
    <path d="M-280 -380 L-270 -700 Q-260 -740 -220 -744 H220 Q260 -740 270 -700 L280 -380Z" fill={KINH} stroke={L} strokeWidth={6} /><path d="M-200 -420 L-120 -720 M-120 -420 L-60 -640" stroke="#FFF" strokeOpacity={0.18} strokeWidth={22} />
    <rect x={-240} y={-800} width={480} height={44} rx={8} fill="#1E1A18" /><Chu x={0} y={-768} s={30} c="#F2A23A" b={800} a="middle" w={380}>{cu ? "TUYẾN HUYỆN" : "CAO BẰNG – HÀ NỘI"}</Chu>
    {!cu && <path d="M-300 -330 H300 V-300 H-300Z" fill={CAM} />}<path d="M-300 -290 H300 V-276 H-300Z" fill={cu ? "#5A7A9A" : REU} />
    {[-1, 1].map((k) => <g key={k}><rect x={k * 230 - 50} y={-230} width={100} height={60} rx={10} fill={den > 0 ? "#FFF6C8" : "#D8D8C8"} stroke={L} strokeWidth={5} />{den > 0 && <Quang x={k * 230} y={-200} r={280} k={0.7 * den} c="#FFF2B0" />}<path d={`M${k * 300} -720 Q${k * 380} -730 ${k * 386} -640 L${k * 390} -560`} stroke={L} strokeWidth={9} fill="none" /><rect x={k * 390 - 24} y={-580} width={48} height={96} rx={10} fill="#2A2A2E" stroke={L} strokeWidth={4} />
      {vaiDo && <g><path d={`M${k * 384} -660 q${k * 20} 40 ${k * 6 + Math.sin(f / 10 + k) * 6} 110`} stroke="#D8202A" strokeWidth={16} fill="none" strokeLinecap="round" /><path d={`M${k * 384} -660 q${k * 30} 20 ${k * 40} 80`} stroke="#E83A3A" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={k * 384} cy={-662} r={15} fill="#D8202A" stroke={L} strokeWidth={3} /></g>}</g>)}
    <rect x={-160} y={-250} width={320} height={110} rx={10} fill="#3A3A40" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M-140 ${-230 + i * 20} H140`} stroke="#6A6A70" strokeWidth={6} />)}
    <rect x={-310} y={-120} width={620} height={60} rx={8} fill="#4A4A50" stroke={L} strokeWidth={5} />
    <rect x={-110} y={-112} width={220} height={46} rx={4} fill="#F4F4F0" stroke={L} strokeWidth={4} /><Chu x={0} y={-78} s={34} c="#1E1E22" b={800} a="middle" w={190}>{so}</Chu>
    {bua && <g transform="translate(180 -470) rotate(4)"><rect x={-34} y={-70} width={68} height={140} fill="#F2D23A" stroke="#A8302A" strokeWidth={3} /><path d="M-18 -50 Q0 -30 18 -50 M0 -40 V50 M-20 0 H20 M-14 30 Q0 44 14 30" stroke="#C8201C" strokeWidth={4} fill="none" /></g>}
    {[-260, 260].map((k) => <rect key={k} x={k - 40} y={-60} width={80} height={60} fill="#1A1818" stroke={L} strokeWidth={4} />)}
  </g>;
};

/* ---------- LỐI ĐI TRONG XE (nhìn từ đầu xe về đuôi) ---------- */
/** san: trạng thái tấm thảm lối đi cuối xe · "phang" trải phẳng, "cuon" cuộn gọn lộ ván mới 4 vít, "long" một vít lỏng, "mo" ván bật lộ ngăn tôn xếp thùng bánh quy, "thay" ván tháo ra (đang thay, tối dưới)
 *  sang: "som" ánh sáng sớm qua rèm, "dem" đèn trần xanh, "chieu" chập tối đèn vàng. Toạ độ cố định theo khung 1080×1920. */
export const LoiDi: React.FC<{ san: "phang" | "cuon" | "long" | "mo" | "thay"; sang?: "som" | "dem" | "chieu"; ruch?: boolean }> = ({ san, sang = "som", ruch }) => {
  const f = useCurrentFrame(), dem = sang === "dem", ch = sang === "chieu";
  const tuong = dem ? "#2A3040" : ch ? "#5A4A3E" : "#B8AE9C", khung = dem ? "#3A3E50" : ch ? "#7A6250" : "#B8AC98", hoc = dem ? "#14161E" : ch ? "#2A2018" : "#4A4038", nemC = dem ? "#4A5070" : ch ? "#8A6A50" : "#C8B89A", rem = dem ? "#4A3A5A" : "#8A2A26";
  // điểm tụ ở (540, 760); P(t, x, y): điểm (x, y) của mặt phẳng gần đưa vào sâu t (0 gần … 1 vách đuôi)
  const P = (t: number, x: number, y: number): [number, number] => [540 + (x - 540) * (1 - 0.78 * t), 760 + (y - 760) * (1 - 0.78 * t)];
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={2600} fill={tuong} />
    {/* trần, dải đèn trần */}
    <path d={`M-300 -300 H1380 L${P(1, 830, 0)[0]} ${P(1, 830, 0)[1]} H${P(1, 250, 0)[0]}Z`} fill={dem ? "#1E2230" : ch ? "#4A3C32" : "#D8D0C0"} /><path d={`M540 -300 L540 ${P(1, 540, 0)[1]}`} stroke={dem ? "#6AA0FF" : "#FFF2D0"} strokeWidth={24} opacity={dem ? 0.45 : 0.6} />
    {/* vách đuôi xe + kính sau */}
    <path d={`M${P(1, 250, 0).join(" ")} L${P(1, 830, 0).join(" ")} L${P(1, 830, 1920).join(" ")} L${P(1, 250, 1920).join(" ")}Z`} fill={dem ? "#1A1E2A" : "#8A8074"} stroke={L} strokeWidth={4} />
    <rect x={P(1, 300, 0)[0]} y={P(1, 0, 250)[1]} width={P(1, 780, 0)[0] - P(1, 300, 0)[0]} height={90} rx={6} fill={dem ? "#0A0E1A" : ch ? "#C07050" : "#E8D8B0"} stroke={L} strokeWidth={3} />
    {/* hai dãy giường hai tầng: mỗi ô có khung, khoang giường tối, nệm, gối, rèm */}
    {[250, 830].map((xi) => <g key={xi}>
      <path d={`M${xi < 540 ? -300 : 1380} -300 L${P(1, xi, 0).join(" ")} L${P(1, xi, 1920).join(" ")} L${xi < 540 ? -300 : 1380} 2300Z`} fill={khung} stroke={L} strokeWidth={5} />
      {vach(4).map((_, i) => { const t0 = 0.08 + i * 0.23, t1 = t0 + 0.19; return <g key={i}>{[[90, 600], [930, 1400]].map(([ya, yb], j) => { const q = (t: number, y: number) => P(t, xi, y).join(" "); const nem = [P(t0, xi, yb - 90), P(t1, xi, yb - 90)]; return <g key={j}>
        <path d={`M${q(t0, ya)} L${q(t1, ya)} L${q(t1, yb)} L${q(t0, yb)}Z`} fill={hoc} stroke={L} strokeWidth={4} />
        <path d={`M${nem[0].join(" ")} L${nem[1].join(" ")} L${q(t1, yb)} L${q(t0, yb)}Z`} fill={nemC} stroke={L} strokeWidth={3} />
        <path d={`M${q(t0 + 0.02, yb - 90)} L${q(t0 + 0.06, yb - 90)} L${q(t0 + 0.06, yb - 160)} L${q(t0 + 0.02, yb - 150)}Z`} fill={dem ? "#8A9AB8" : "#F2EEE4"} stroke={L} strokeWidth={2} />
        <path d={`M${q(t1 - 0.05, ya)} L${q(t1, ya)} L${q(t1, yb)} L${q(t1 - 0.04, yb)}Z`} fill={rem} stroke={L} strokeWidth={2} />
      </g>; })}</g>; })}
    </g>)}
    {/* sàn lối đi */}
    <path d={`M${P(0, 250, 1920).join(" ")} L${P(1, 250, 1920).join(" ")} L${P(1, 830, 1920).join(" ")} L${P(0, 830, 1920).join(" ")}Z`} fill={dem ? "#2E2E34" : "#6A625A"} stroke={L} strokeWidth={5} />
    {/* thảm cao su sọc ở đoạn đầu lối đi (gần) */}
    <path d="M250 1920 L380 1400 H700 L830 1920Z" fill={dem ? "#1E1E22" : "#2E2C2C"} />{vach(10).map((_, i) => { const y0 = 1400 + i * 52, k = (y0 - 1400) / 520; return <path key={i} d={`M${380 - 130 * k} ${y0} H${700 + 130 * k}`} stroke="#444" strokeWidth={6} />; })}
    {/* đoạn cuối lối đi (xa): tấm ván mới + thảm theo trạng thái */}
    {(() => {
      const a: [number, number] = [448, 1130], b: [number, number] = [632, 1130], c: [number, number] = [700, 1400], d: [number, number] = [380, 1400];
      const van = <g><path d={`M${a.join(" ")} L${b.join(" ")} L${c.join(" ")} L${d.join(" ")}Z`} fill="#C8A26A" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <path key={i} d={`M${436 + i * 2} ${1186 + i * 54} H${644 - i * 2 + i * 10}`} stroke="#A8824A" strokeWidth={3} />)}{[[462, 1146], [618, 1146], [400, 1384], [680, 1384]].map(([vx, vy], i) => { const long = san === "long" && i === 3; return <g key={i}><circle cx={vx} cy={vy - (long ? 6 : 0)} r={long ? 12 : 9} fill="#E8ECF0" stroke={L} strokeWidth={2.4} /><path d={`M${vx - 5} ${vy - (long ? 6 : 0)} h10`} stroke={L} strokeWidth={2} />{long && <ellipse cx={vx} cy={vy + 4} rx={12} ry={4} fill="#2A2420" />}</g>; })}<path d={`M${a[0]} ${a[1] + 4} L${d[0]} ${d[1] - 4}`} stroke="#F4E8C8" strokeWidth={3} opacity={0.6} /></g>;
      if (san === "phang") return <g><path d={`M${a.join(" ")} L${b.join(" ")} L${c.join(" ")} L${d.join(" ")}Z`} fill={dem ? "#1E1E22" : "#2E2C2C"} />{vach(5).map((_, i) => <path key={i} d={`M${428 - i * 8} ${1160 + i * 52} H${652 + i * 8}`} stroke="#444" strokeWidth={5} />)}</g>;
      if (san === "cuon" || san === "long") return <g>{van}{/* cuộn thảm gọn ở đầu tấm ván, sát vách đuôi */}<g transform="translate(540 1110)"><rect x={-98} y={-38} width={196} height={60} rx={30} fill="#2E2C2C" stroke={L} strokeWidth={4} /><ellipse cx={-98} cy={-8} rx={20} ry={30} fill="#3A3838" stroke={L} strokeWidth={3} /><path d="M-98 -8 m-10 0 a10 12 0 1 0 20 0 a6 8 0 1 0 -12 0" stroke="#5A5858" strokeWidth={3} fill="none" />{vach(6).map((_, i) => <path key={i} d={`M${-74 + i * 30} -36 V20`} stroke="#444" strokeWidth={4} />)}</g></g>;
      if (san === "thay") return <g><path d={`M${a.join(" ")} L${b.join(" ")} L${c.join(" ")} L${d.join(" ")}Z`} fill="#0E0C0C" stroke={L} strokeWidth={4} /><path d={`M${a[0] + 10} ${a[1] + 10} H${b[0] - 10}`} stroke="#3A3A3E" strokeWidth={6} /></g>;
      // mo: ván dựng nghiêng bên phải, ngăn tôn đầy thùng bánh quy
      return <g><path d={`M${a.join(" ")} L${b.join(" ")} L${c.join(" ")} L${d.join(" ")}Z`} fill="#6A6E74" stroke={L} strokeWidth={5} /><path d={`M${a[0] + 8} ${a[1] + 8} L${b[0] - 8} ${b[1] + 8} L${c[0] - 12} ${c[1] - 10} L${d[0] + 12} ${d[1] - 10}Z`} fill="#3A3E44" />
        {vach(6).map((_, i) => { const cx = 470 + (i % 3) * 72, cy = 1190 + Math.floor(i / 3) * 110; return <g key={i}><ThungBanh x={cx} y={cy} s={0.3 + Math.floor(i / 3) * 0.05} /></g>; })}
        <g transform="translate(700 1250) rotate(-62)"><rect x={-140} y={-24} width={280} height={48} fill="#C8A26A" stroke={L} strokeWidth={4} />{[-120, 120].map((v) => <circle key={v} cx={v} cy={0} r={8} fill="#E8ECF0" stroke={L} strokeWidth={2} />)}</g>
        <g transform="translate(430 1300) rotate(10)"><rect x={-90} y={-20} width={180} height={40} rx={20} fill="#2E2C2C" stroke={L} strokeWidth={3} /></g></g>;
    })()}
    {ruch && <rect x={-300} y={-300} width={1680} height={2600} fill="#000" opacity={0.05 + 0.03 * Math.sin(f / 4)} />}
    {sang === "som" && <path d="M410 660 L-300 1600 L-300 1900 L670 780Z" fill="#FFF2D0" opacity={0.1} />}
  </g>;
};

/* ---------- THÙNG BÁNH QUY / PHÁO ---------- */
/** thùng các tông in chữ BÁNH QUY, hình bánh tròn, băng dính nâu; gốc = giữa mặt trước, rộng ~300·s. mo: nắp rạch mở lộ pháo hộp */
export const ThungBanh: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean }> = ({ x, y, s = 1, r = 0, mo }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <path d="M-150 -100 L-100 -150 H200 L150 -100Z" fill="#C89A62" stroke={L} strokeWidth={5} /><path d="M150 -100 L200 -150 V50 L150 100Z" fill="#A87A48" stroke={L} strokeWidth={5} />
  <rect x={-150} y={-100} width={300} height={200} fill="#D8AA70" stroke={L} strokeWidth={5} />
  <path d="M-150 -100 L-100 -150 H200 L150 -100 Z" fill="none" /><path d="M0 -100 L50 -150" stroke="#8A6A3A" strokeWidth={14} opacity={0.6} />
  <circle cx={-90} cy={0} r={40} fill="#E8B860" stroke="#8A4A1E" strokeWidth={4} />{vach(5).map((_, i) => <circle key={i} cx={-90 + Math.cos(i * 1.3) * 22} cy={Math.sin(i * 1.3) * 22} r={4} fill="#8A4A1E" />)}
  <Chu x={50} y={-6} s={50} c="#B8241E" b={900} a="middle" w={170}>BÁNH</Chu><Chu x={50} y={48} s={50} c="#B8241E" b={900} a="middle" w={170}>QUY</Chu><Chu x={0} y={86} s={18} c="#6A4A2A" b={600} a="middle" w={240}>HÀNG KHÔ · DỄ VỠ</Chu>
  {mo && <g><path d="M-140 -110 L-100 -150 H190 L150 -110Z" fill="#5A3A1E" /><g transform="translate(20 -132)">{vach(9).map((_, i) => <g key={i} transform={`translate(${-90 + (i % 5) * 44 + (i > 4 ? 22 : 0)} ${i > 4 ? 12 : -6})`}><ellipse rx={20} ry={9} fill="#E02A26" stroke={L} strokeWidth={2.4} /><ellipse rx={8} ry={4} fill="#4A1A14" /></g>)}<path d="M-100 0 Q-140 -60 -100 -90 Q-60 -110 -40 -70" stroke="#E8201C" strokeWidth={6} fill="none" /><path d="M-100 0 Q-140 -60 -100 -90 Q-60 -110 -40 -70" stroke="#F8D060" strokeWidth={2} fill="none" strokeDasharray="6 8" /></g><path d="M-150 -100 L-190 -170 L-110 -150Z M150 -100 L230 -130 L200 -150Z" fill="#C89A62" stroke={L} strokeWidth={4} /></g>}
</g>;
/** hộp pháo bóc ra (cận): khối ống tròn giấy đỏ, dây ngòi đỏ cuộn; gốc = giữa đáy, rộng ~360·s */
export const PhaoHop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M-180 0 V-200 L-120 -260 H240 V-60 L180 0Z" fill="#B8201C" stroke={L} strokeWidth={6} /><path d="M180 0 V-200 L240 -260" fill="none" stroke={L} strokeWidth={6} /><path d="M180 -200 H-180" stroke={L} strokeWidth={6} />
  <rect x={-180} y={-200} width={360} height={200} fill="#C8241E" stroke={L} strokeWidth={6} />{vach(3).map((_, i) => <path key={i} d={`M-180 ${-150 + i * 50} H180`} stroke="#E8C24A" strokeWidth={6} />)}
  <path d="M-180 -200 L-120 -260 H240 L180 -200Z" fill="#9A1A16" stroke={L} strokeWidth={5} />{vach(15).map((_, i) => <ellipse key={i} cx={-130 + (i % 5) * 66 + Math.floor(i / 5) * 20} cy={-212 - Math.floor(i / 5) * 18} rx={22} ry={8} fill="#2A0A08" stroke="#E8C24A" strokeWidth={2} />)}
  <path d="M-170 -100 Q-260 -140 -240 -240 Q-220 -320 -140 -300 Q-80 -290 -110 -250" stroke="#E8201C" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-170 -100 Q-260 -140 -240 -240 Q-220 -320 -140 -300" stroke="#F8D060" strokeWidth={3} fill="none" strokeDasharray="8 10" />
</g>;

/* ---------- SỔ, GIẤY, TIỀN ---------- */
/** sổ hàng gửi bìa xanh mở đôi, chữ bút bi; gốc = giữa gáy, rộng ~760·s. dong: hiện dòng "14 thùng hàng nhà, dỡ lại bãi, 23/12" · hl: tô đậm dòng ấy · viet: chữ đang viết dở (0..1) */
export const SoHang: React.FC<{ x: number; y: number; s?: number; r?: number; hl?: boolean; viet?: number }> = ({ x, y, s = 1, r = 0, hl, viet = 1 }) => {
  const dong = [["21/12", "Bà Lụa – 2 bao măng khô", "60k"], ["22/12", "Cửa hàng Tín – 1 thùng nhớt", "80k"], ["22/12", "Chị Hoa – 3 bao hạt dẻ", "90k"], ["23/12", "14 thùng hàng nhà,", ""], ["", "dỡ lại bãi", ""]];
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-400} y={-300} width={800} height={600} rx={10} fill="#2A5A9A" stroke={L} strokeWidth={6} />
    <path d="M-380 -280 H-6 V280 H-380Z M6 -280 H380 V280 H6Z" fill="#F6F2E6" stroke={L} strokeWidth={4} />{vach(11).map((_, i) => <path key={i} d={`M-370 ${-220 + i * 46} H-16 M16 ${-220 + i * 46} H370`} stroke="#B8CCE0" strokeWidth={2} />)}<path d="M-300 -280 V280 M90 -280 V280 M300 -280 V280" stroke="#E8A0A0" strokeWidth={2} />
    <Chu x={-190} y={-238} s={26} c="#2A3A6A" b={800} a="middle">SỔ HÀNG GỬI</Chu><Chu x={190} y={-238} s={22} c="#2A3A6A" b={700} a="middle">THÁNG CHẠP</Chu>
    {dong.slice(0, 3).map(([d, t, g], i) => <g key={i}><Chu x={-370} y={-180 + i * 92} s={24} c="#1E3A8A" b={600} n>{d}</Chu><Chu x={-290} y={-180 + i * 92} s={24} c="#1E3A8A" b={600} n w={200}>{t}</Chu></g>)}
    {dong.slice(0, 3).map(([, , g], i) => <Chu key={`g${i}`} x={-24} y={-180 + i * 92} s={24} c="#1E3A8A" b={600} n a="end">{g}</Chu>)}
    {hl && <rect x={20} y={-200} width={350} height={110} fill="#F8E86A" opacity={0.55} />}
    <Chu x={24} y={-170} s={26} c="#1E3A8A" b={700} n w={70}>23/12</Chu><Chu x={110} y={-170} s={30} c="#1E3A8A" b={700} n w={250 * viet}>14 thùng hàng nhà,</Chu>
    {viet > 0.7 && <Chu x={110} y={-124} s={30} c="#1E3A8A" b={700} n w={180}>dỡ lại bãi</Chu>}
    {viet > 0.9 && <path d="M110 -112 Q200 -100 300 -116" stroke="#1E3A8A" strokeWidth={3} fill="none" />}
  </g>;
};
/** tờ "tuổi lái phụ" viết tay ông Sĩ đưa thầy; gốc = giữa, rộng ~460·s */
export const ToTuoi: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <rect x={-230} y={-300} width={460} height={600} fill="#F6F4EC" stroke={L} strokeWidth={4} />{vach(11).map((_, i) => <path key={i} d={`M-210 ${-200 + i * 44} H210`} stroke="#C8D4E0" strokeWidth={2} />)}
  <Chu x={0} y={-236} s={34} c="#1E1E22" b={800} a="middle">TUỔI LÁI PHỤ</Chu>
  {[["Xe 027.39", ""], ["Hựu", "Thân"], ["Tuân", "Tý"], ["Xe 118.06", ""], ["Bảo", "Mão"], ["Lộc", "Dậu"]].map(([a, b], i) => <g key={i}><Chu x={-190} y={-168 + i * 68} s={34} c="#2A3A8A" b={b ? 600 : 800} n>{a}</Chu>{b && <Chu x={150} y={-168 + i * 68} s={34} c="#2A3A8A" b={600} n a="end">{b}</Chu>}</g>)}
  <ellipse cx={30} cy={-100} rx={160} ry={34} fill="none" stroke="#C8201C" strokeWidth={4} transform="rotate(-4 30 -100)" />
  <Chu x={0} y={260} s={22} c="#6A6A6A" b={600} a="middle">… còn ba xe nữa</Chu>
</g>;
/** đơn xin nghỉ viết tay trên giấy kẻ ô; gốc = giữa, rộng ~520·s; viet: phần chữ đã viết (0..1) */
export const DonNghi: React.FC<{ x: number; y: number; s?: number; r?: number; viet?: number }> = ({ x, y, s = 1, r = 0, viet = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <rect x={-260} y={-340} width={520} height={680} fill="#F8F6EE" stroke={L} strokeWidth={4} />{vach(13).map((_, i) => <path key={i} d={`M-240 ${-220 + i * 44} H240`} stroke="#C8D4E0" strokeWidth={2} />)}
  <Chu x={0} y={-270} s={38} c="#1E2A6A" b={800} a="middle" w={400}>ĐƠN XIN NGHỈ VIỆC</Chu>
  {["Tôi tên là Nông Văn Hựu,", "lái xe 027.39.", "Nay tôi tự nguyện", "xin nghỉ việc,", "không có ý kiến gì."].map((t, i) => (i + 1) / 5 <= viet + 0.01 ? <Chu key={i} x={-226} y={-176 + i * 88} s={34} c="#1E2A6A" b={600} n>{t}</Chu> : null)}
  {viet >= 1 && <g><Chu x={200} y={290} s={36} c="#1E2A6A" b={700} n a="end">Hựu</Chu><path d="M80 300 q40 12 70 -8 q24 -12 54 6" stroke="#1E2A6A" strokeWidth={4} fill="none" /></g>}
</g>;
/** tờ sớ đỏ giải xung (giấy hồng điều, chữ Việt nét bút lông); gốc = giữa, rộng ~300·s */
export const SoDo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <rect x={-150} y={-420} width={300} height={840} fill="#D8302A" stroke={L} strokeWidth={5} /><rect x={-130} y={-400} width={260} height={800} fill="none" stroke="#F2C84A" strokeWidth={4} />
  {["SỚ", "GIẢI", "XUNG"].map((t, i) => <Chu key={t} x={0} y={-290 + i * 110} s={84} c="#1A1210" b={900} a="middle" w={t.length > 2 ? 210 : undefined}>{t}</Chu>)}
  {vach(4).map((_, i) => <path key={i} d={`M-90 ${70 + i * 70} q40 -16 90 0 q40 12 90 -4`} stroke="#1A1210" strokeWidth={6} fill="none" opacity={0.8} />)}
  <rect x={40} y={300} width={70} height={70} fill="none" stroke="#F2C84A" strokeWidth={4} />
</g>;
/** cọc tiền polime năm trăm nghìn buộc chun; gốc = giữa, rộng ~300·s */
export const CocTien: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 6 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{vach(n).map((_, i) => <g key={i} transform={`translate(${i * 4} ${-i * 6})`}><rect x={-150} y={-70} width={300} height={140} rx={8} fill="#7EB8C8" stroke={L} strokeWidth={3} /><circle cx={-70} cy={0} r={40} fill="#5A98AA" /><Chu x={70} y={18} s={44} c="#2A5A6A" b={800} a="middle">500</Chu></g>)}<rect x={-20 + n * 2} y={-80 - n * 6} width={24} height={160} fill="#E8C060" stroke={L} strokeWidth={2} /></g>;
/** giấy nợ gấp tư (mở ra): "GIẤY VAY TIỀN … 40.000.000 đ"; gốc = giữa, rộng ~520·s; gap: còn nếp gấp */
export const GiayNo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <path d="M-260 -340 H260 V340 H-260Z" fill="#F2EEE0" stroke={L} strokeWidth={4} /><path d="M0 -340 V340 M-260 0 H260" stroke="#C8C0A8" strokeWidth={4} /><path d="M-260 -340 l30 30 M260 340 l-30 -30" stroke="#B8B098" strokeWidth={3} />
  <Chu x={0} y={-260} s={38} c="#1E1E22" b={800} a="middle" w={380}>GIẤY VAY TIỀN</Chu>
  {["Tôi Nông Văn Hựu", "vay anh Sĩ", "tiền mổ cho vợ:", "", "trừ dần vào lương."].map((t, i) => <Chu key={i} x={-220} y={-180 + i * 70} s={32} c="#2A2A6A" b={600} n>{t}</Chu>)}
  <Chu x={0} y={50} s={58} c="#B8201C" b={900} a="middle">40.000.000 đ</Chu>
  <Chu x={-200} y={270} s={30} c="#2A2A6A" b={700} n>Hựu</Chu><Chu x={210} y={270} s={30} c="#2A2A6A" b={700} n a="end">Sĩ</Chu>
</g>;
/** tua vít cán đỏ: gốc = mũi, r = góc */
export const TuaVit: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-5} y={0} width={10} height={120} fill="#B8C0C8" stroke={L} strokeWidth={3} /><path d="M-5 0 L0 -12 L5 0" fill="#B8C0C8" stroke={L} strokeWidth={2} /><rect x={-16} y={116} width={32} height={110} rx={12} fill="#D8302A" stroke={L} strokeWidth={4} />{[140, 170, 200].map((v) => <path key={v} d={`M-10 ${v} h20`} stroke="#8A1A16" strokeWidth={3} />)}</g>;
/** điện thoại cũ màn hình nứt: gốc = giữa; man: "tin" tin nhắn ông Sĩ, "toi" tắt, "goi" đang gọi ông Sĩ */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; man?: "tin" | "toi" | "goi"; nut?: boolean }> = ({ x, y, s = 1, r = 0, man = "toi", nut = true }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <rect x={-100} y={-200} width={200} height={400} rx={26} fill="#1A1C22" stroke={L} strokeWidth={6} /><rect x={-86} y={-176} width={172} height={350} rx={8} fill={man === "toi" ? "#1E2430" : "#F2F0EA"} />
  {man === "goi" && <g><rect x={-86} y={-176} width={172} height={350} rx={8} fill="#2A3A4A" /><circle cy={-80} r={36} fill="#8A9AAA" /><Chu x={0} y={-14} s={24} c="#FFF" a="middle" b={700}>Anh Sĩ</Chu><Chu x={0} y={16} s={16} c="#C8D8E8" a="middle" b={500}>Đang gọi…</Chu><circle cy={120} r={26} fill="#E83A2A" /></g>}
  {man === "tin" && <g><rect x={-86} y={-176} width={172} height={44} fill="#3A6AA8" /><Chu x={0} y={-146} s={20} c="#FFF" a="middle" b={800}>Anh Sĩ</Chu><Chu x={0} y={-108} s={13} c="#8A8A8A" a="middle" b={600}>23 tháng Chạp · 21:47</Chu>
    <rect x={-80} y={-92} width={156} height={150} rx={14} fill="#E4E8EE" stroke="#B8C0CC" strokeWidth={2} />{["Không chở thì", "ra Giêng để", "thầy xem tuổi", "cho."].map((t, i) => <Chu key={i} x={-68} y={-58 + i * 32} s={19} c="#1E1E22" b={600} w={t.length > 4 ? 132 : undefined}>{t}</Chu>)}
    <rect x={-80} y={110} width={156} height={40} rx={20} fill="#FFF" stroke="#C8C8C8" strokeWidth={2} /></g>}
  {nut && <path d="M-60 -170 L-10 -60 L-40 40 M-10 -60 L60 -20 L40 120 M-40 40 L-80 90" stroke="#FFF" strokeOpacity={0.55} strokeWidth={2.4} fill="none" />}
</g>;
/** thẻ đếm ngược dán góc phải trên: dong1 nhỏ (ngày), so to ("CÒN 7 NGÀY" hoặc chữ), gốc = góc trên phải */
export const DemNguoc: React.FC<{ x?: number; y?: number; ngay: string; con: string; s?: number; do_?: boolean }> = ({ x = 1040, y = 150, ngay, con, s = 1, do_ }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <rect x={-380} y={0} width={380} height={170} rx={14} fill="#14121A" opacity={0.82} stroke={do_ ? "#E8302A" : "#E8C24A"} strokeWidth={4} />
  <Chu x={-190} y={52} s={34} c="#E8E2D2" a="middle" b={700} w={330}>{ngay}</Chu><Chu x={-190} y={130} s={62} c={do_ ? "#FF5A4A" : "#F8D860"} a="middle" b={900} w={con.length > 9 ? 340 : undefined}>{con}</Chu>
</g>;

/* ---------- MÂM CÚNG XE ---------- */
/** mâm cúng xe đặt trên bàn nhựa: gà luộc, đĩa xôi gấc, rượu, hoa quả, bát hương, chìa khóa (khoa = số chùm); gốc = giữa mép trước mặt bàn, rộng ~520·s */
export const MamCung: React.FC<{ x: number; y: number; s?: number; khoa?: number; nho?: boolean; khoi?: number }> = ({ x, y, s = 1, khoa = 5, nho, khoi = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {!nho && <g><path d="M-260 0 L-220 -70 H220 L260 0Z" fill="#D8302A" stroke={L} strokeWidth={5} /><rect x={-260} y={0} width={520} height={20} fill="#A8201C" stroke={L} strokeWidth={4} />{[-230, 230].map((k) => <path key={k} d={`M${k} 20 L${k + (k < 0 ? -10 : 10)} 200`} stroke="#A8201C" strokeWidth={14} />)}</g>}
    {nho && <g><rect x={-200} y={-10} width={400} height={30} fill="#5A7A9A" stroke={L} strokeWidth={4} />{[-170, 170].map((k) => <path key={k} d={`M${k} 20 V160`} stroke="#3A5A7A" strokeWidth={12} />)}</g>}
    <ellipse cy={-50} rx={nho ? 150 : 210} ry={nho ? 26 : 34} fill="#C8A040" stroke={L} strokeWidth={4} />
    {!nho && <g transform="translate(-100 -78)"><ellipse rx={70} ry={16} fill="#F4F0E6" stroke={L} strokeWidth={3} /><path d="M-50 -6 Q-50 -60 0 -62 Q50 -60 54 -10 Q30 -30 20 -6Z" fill="#E8B850" stroke={L} strokeWidth={4} /><path d="M40 -40 q20 -20 30 -10 l-14 10" fill="#C8302A" stroke={L} strokeWidth={3} /></g>}
    <g transform={`translate(${nho ? -40 : 30} -74)`}><ellipse rx={56} ry={14} fill="#F4F0E6" stroke={L} strokeWidth={3} /><path d="M-40 -4 Q-30 -46 0 -46 Q30 -46 40 -4Z" fill="#D8402A" stroke={L} strokeWidth={4} /></g>
    {!nho && <g transform="translate(130 -70)"><rect x={-14} y={-90} width={28} height={90} rx={6} fill="#E8E4D8" opacity={0.85} stroke={L} strokeWidth={3} /><rect x={-8} y={-112} width={16} height={24} fill="#C8201C" stroke={L} strokeWidth={2} /></g>}
    <g transform={`translate(${nho ? 60 : 190} -66)`}><path d="M-30 0 Q-34 -40 0 -42 Q34 -40 30 0Z" fill="#B8862E" stroke={L} strokeWidth={3} />{[-8, 6].map((c, i) => <g key={c}><path d={`M${c} -42 V-96`} stroke="#B8282A" strokeWidth={3} /><circle cx={c} cy={-98} r={3} fill="#FF6A3A" /><path d={`M${c} -102 q${Math.sin(f / 14 + i) * 12} -40 ${Math.sin(f / 20 + i) * 6} -90`} stroke="#E8ECF0" strokeWidth={3} fill="none" opacity={0.35 * khoi} /></g>)}</g>
    {vach(khoa).map((_, i) => <ChiaKhoa key={i} x={-150 + i * 62} y={-34 + (i % 2) * 6} s={0.42} r={-20 + i * 14} />)}
  </g>;
};
/** hạt gạo muối rắc bay (chùm), gốc = tay rắc, hướng sang phải-xuống */
export const GaoMuoi: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>{vach(26).map((_, i) => { const t = ((f / 24 + r01(i, 5)) % 1); return <circle key={i} cx={20 + t * (120 + r01(i, 2) * 120)} cy={t * t * 260 + r01(i, 3) * 30} r={3 + r01(i, 4) * 2.5} fill={i % 3 ? "#F8F6EE" : "#E8E0C8"} opacity={1 - t * 0.6} />; })}</g>; };
/** đèn công an nháy xanh đỏ (quầng): gốc = đèn */
export const DenCA: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), o = Math.floor(f / 8) % 2; return <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={-40} y={0} r={420} k={o ? 0.6 : 0.15} c="#3A6AFF" /><Quang x={40} y={0} r={420} k={o ? 0.15 : 0.6} c="#FF2A2A" /><rect x={-70} y={-20} width={70} height={36} rx={10} fill={o ? "#6A9AFF" : "#2A3A8A"} stroke={L} strokeWidth={3} /><rect x={0} y={-20} width={70} height={36} rx={10} fill={o ? "#8A1A1A" : "#FF4A4A"} stroke={L} strokeWidth={3} /></g>; };
/** núi đá vôi Cao Bằng nhiều lớp làm nền xa: y = chân núi, toi: tối */
export const NuiCB: React.FC<{ y: number; toi?: boolean; k?: number }> = ({ y, toi, k = 1 }) => <g opacity={k}>
  <path d={`M-300 ${y} L-200 ${y - 380} Q-160 ${y - 460} -120 ${y - 380} L-40 ${y - 200} L60 ${y - 520} Q100 ${y - 600} 150 ${y - 520} L240 ${y - 260} L360 ${y - 440} Q400 ${y - 500} 440 ${y - 430} L560 ${y - 220} L700 ${y - 560} Q750 ${y - 640} 800 ${y - 560} L900 ${y - 300} L1020 ${y - 470} Q1060 ${y - 520} 1100 ${y - 460} L1380 ${y - 200} V${y}Z`} fill={toi ? "#1A2030" : "#7A9098"} />
  <path d={`M-300 ${y} L-100 ${y - 220} Q-60 ${y - 270} -20 ${y - 220} L160 ${y - 100} L320 ${y - 300} Q360 ${y - 350} 400 ${y - 300} L600 ${y - 110} L820 ${y - 330} Q860 ${y - 380} 900 ${y - 330} L1100 ${y - 120} L1380 ${y - 260} V${y}Z`} fill={toi ? "#121826" : "#5E767E"} />
</g>;
