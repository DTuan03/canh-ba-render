import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { L, len, vach, DA_BO, DA_NHUAN } from "./GuiVangNguoi";
import { AnhBa, BanTinh, DenTho, GiayCoc, GiayNau, GO, GO_D, Gon, GoiVai, HomSon, HopThiec, MamCo, Nhan, TrangVo, VANG, VoXanh } from "./GuiVangChung";

/* ẢNH CẬN tập "Bà tôi gửi vàng lên ban cho Bà Chúa Kho giữ": vật chính trên y ≈ 1600 (phụ đề captionTop 1710).
 * Tên người trong vở: xem GuiVangChung.tsx (DONG). */
const Z = (cx: number, cy: number, k: number, tx = 540, ty = 860) => `translate(${tx - cx * k} ${ty - cy * k}) scale(${k})`;
/** mặt gỗ bàn thờ, vân gỗ */
const MatGo: React.FC<{ y?: number; c?: string; v?: string }> = ({ y = 1100, c = "#6A2A16", v = "#4A1A0C" }) => <g><rect x={-300} y={y} width={1680} height={1300} fill={c} />{vach(14).map((_, i) => <path key={i} d={`M-300 ${y + 40 + i * 70} Q200 ${y + 20 + i * 70 + (i % 3) * 20} 540 ${y + 50 + i * 70} T1380 ${y + 40 + i * 70}`} stroke={v} strokeWidth={5} fill="none" opacity={0.6} />)}<path d={`M-300 ${y} H1380`} stroke={L} strokeWidth={8} /></g>;
/** bàn tay (mu bàn tay nhìn từ trên): gốc = đầu ngón giữa; r = góc */
const Tay: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string; lat?: boolean }> = ({ x, y, s = 1, r = 0, da = DA_BO, ao = "#6E6252", lat }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round"><path d="M-70 300 L-80 140 Q-90 60 -60 20 L-40 -10 Q-20 -30 0 -10 L10 30 Q40 -20 60 0 Q80 30 60 80 L70 140 L60 300Z" fill={da} stroke={L} strokeWidth={6} /><path d="M-40 -10 L-30 60 M0 -10 L0 60 M30 0 L24 60" stroke={L} strokeWidth={3} opacity={0.5} /><path d="M-90 300 H80 L90 420 H-100Z" fill={ao} stroke={L} strokeWidth={6} /></g>;

const Can: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 2b · hòm sơn son khóa đồng trên ban Bà, khói hương, ánh đèn đỏ */}
      {has("homKhoa") && <g><rect x={-300} y={-300} width={1680} height={1500} fill="#1C2C24" /><Quang x={540} y={700} r={700} k={0.6} c="#FF7A3A" /><rect x={240} y={-100} width={600} height={700} fill="#6A0E10" stroke={L} strokeWidth={8} /><path d="M260 0 Q540 -40 820 0 V600 H260Z" fill="#E8B83A" opacity={0.9} stroke={L} strokeWidth={5} /><path d="M540 0 V600" stroke="#C89020" strokeWidth={6} /><MatGo y={1180} c="#5A1A10" v="#3A0C08" /><HomSon x={540} y={1300} s={1.6} /><DenTho x={160} y={1240} s={1.3} /><DenTho x={920} y={1240} s={1.3} />{vach(4).map((_, i) => <g key={i} transform={`translate(${200 + i * 230} 1420)`}><path d="M-34 0 L-24 -30 H24 L34 0Z" fill={VANG} stroke={L} strokeWidth={4} /></g>)}<g fill="none" stroke="#F4F0EA" strokeLinecap="round" opacity={0.35}>{[0, 1].map((i) => <path key={i} d={`M${150 + i * 780} 1000 q${20 + Math.sin(f / 9 + i) * 14} -200 0 -400 t${Math.sin(f / 11 + i) * 30} -400`} strokeWidth={14} />)}</g></g>}
      {/* 7b · tương truyền: kho lương nhà Lý ở núi Kho (tranh màu nâu cũ, không vẽ Bà) */}
      {has("khoXua") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#E8D4A8" />{vach(30).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={r01(i, 3) * 1920} r={20 + r01(i, 4) * 80} fill="#C8AE78" opacity={0.25} />)}
        <g transform={`translate(${-len(f, 0, 240, 0, 80)} 0)`}><path d="M-200 900 Q100 420 380 620 Q560 380 800 600 Q1000 460 1300 880Z" fill="#8A9A6A" stroke="#4A3A20" strokeWidth={6} /><path d="M-200 1000 Q200 760 520 900 Q820 760 1300 960Z" fill="#6A7A4A" stroke="#4A3A20" strokeWidth={6} />
          {/* các dãy kho mái tranh */}{vach(4).map((_, i) => <g key={i} transform={`translate(${120 + i * 250} ${1080 + (i % 2) * 40})`}><path d="M-120 0 L0 -130 L120 0Z" fill="#B8904A" stroke="#4A3A20" strokeWidth={6} />{vach(6).map((_, j) => <path key={j} d={`M${-100 + j * 40} -4 L${-10 + j * 6} -120`} stroke="#8A6A30" strokeWidth={3} />)}<rect x={-100} y={0} width={200} height={140} fill="#A87A4A" stroke="#4A3A20" strokeWidth={6} /><rect x={-30} y={40} width={60} height={100} fill="#4A3020" /></g>)}
          {/* người gánh thóc, thuyền chở lương (dáng xa, nét mực) */}{vach(5).map((_, i) => { const x = 100 + i * 200 + ((f * 0.8 + i * 70) % 200); return <g key={i} transform={`translate(${x} ${1420 + (i % 2) * 60})`} stroke="#3A2A18" strokeWidth={6} fill="none" strokeLinecap="round"><circle cx={0} cy={-120} r={18} fill="#3A2A18" /><path d="M0 -100 V-30 M0 -30 L-20 20 M0 -30 L20 20 M-70 -100 H70" /><path d="M-70 -100 V-60 M70 -100 V-60" /><ellipse cx={-70} cy={-46} rx={26} ry={16} fill="#C8A060" /><ellipse cx={70} cy={-46} rx={26} ry={16} fill="#C8A060" /></g>; })}
          <path d="M-200 1600 Q540 1540 1300 1620 V1700 H-200Z" fill="#7A9AA8" opacity={0.7} /><path d="M300 1600 q80 -40 200 0 l-30 30 h-140Z" fill="#6A4A2A" stroke="#3A2A18" strokeWidth={5} /></g>
        <rect x={-300} y={-300} width={1680} height={2600} fill="none" stroke="#6A4A20" strokeWidth={360} opacity={0.35} /><Chu x={540} y={300} s={54} c="#5A3A18" a="middle" b={800} n>Kho lương núi Kho</Chu></g>}
      {/* 7e · gói vải đỏ đặt vào hòm, nắp sập, khóa */}
      {has("homDat") && <g><rect x={-300} y={-300} width={1680} height={1500} fill="#2A3A30" /><Quang x={540} y={760} r={600} k={0.5} c="#FFC070" /><MatGo y={1220} /><HomSon x={540} y={1400} s={1.9} mo={len(f, 30, 60, 1, 0)} trong="day" khoa={f > 60} />{f < 30 && <g><GoiVai x={540} y={len(f, 0, 28, 780, 1010)} s={0.9} /><Tay x={420} y={len(f, 0, 28, 760, 990)} s={0.8} r={-150} da="#D0A480" ao="#5A4632" /><Tay x={660} y={len(f, 0, 28, 760, 990)} s={0.8} r={150} da={DA_BO} ao="#6A4A30" lat /></g>}</g>}
      {/* 5b · tờ giấy nhận cọc trên mâm cỗ */}
      {has("coc") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#E2C884" />{vach(26).map((_, i) => <path key={i} d={`M-300 ${i * 80} H1380`} stroke="#C8A458" strokeWidth={4} opacity={0.6} />)}<g transform={`translate(0 ${len(f, 0, 200, 0, -40)})`}><MamCo x={240} y={1500} s={1.3} nguoi /><GiayCoc x={600} y={900} s={1.1} r={-6} /></g></g>}
      {/* 15b · bàn tính: một hạt hàng chục, hai hạt hàng đơn vị gẩy lên. Mười hai */}
      {has("banTinh") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A3A48" /><Quang x={540} y={700} r={700} k={0.5} c="#E8F4FF" /><path d="M-300 1060 H1380 V2200 H-300Z" fill={GO} stroke={L} strokeWidth={8} /><path d="M-300 1050 H1380 L1380 1090 H-300Z" fill="#D8C89A" /><BanTinh x={540} y={900} s={1.6} so={12} sang gay={len(f, 0, 8, 0.85, 1)} /><Gon x={940} y={880} k={0.5} />{f > 20 && <g><rect x={800} y={1180} width={220} height={120} rx={14} fill="#000" opacity={0.4} /><Chu x={910} y={1268} s={84} c="#FFE27A" a="middle" b={900}>12</Chu></g>}</g>}
      {/* 16b · cuốn vở bìa xanh dưới lớp giấy báo ố */}
      {has("voBia") && <g><rect x={-300} y={-300} width={1680} height={2600} fill={GO} /><path d="M100 300 L1000 260 L1040 1500 L60 1540Z" fill="#D8C89A" stroke={L} strokeWidth={6} />{vach(18).map((_, i) => <path key={i} d={`M${140 + (i % 2) * 420} ${360 + Math.floor(i / 2) * 120} h${300 - (i % 3) * 40}`} stroke="#8A7A5A" strokeWidth={8} opacity={0.5} />)}<circle cx={300} cy={1300} r={90} fill="#B89A60" opacity={0.4} /><VoXanh x={540} y={880} s={1.6} r={-4} /></g>}
      {/* 17 · 17b · 18 · 18b · 23b: trang vở kẻ cột như sổ kho */}
      {(has("voTrang") || has("voCot") || has("voDong12") || has("voChu") || has("voDo")) && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#4A3A30" />
        <g transform={has("voCot") ? Z(940, 700, 1.9) : has("voDong12") ? Z(480, 1120, 1.4) : has("voChu") ? Z(380, 1180, 1.8) : has("voDo") ? Z(400, 470, 1.55) : `translate(${-len(f, 0, 240, 0, 30)} ${-len(f, 0, 240, 0, 40)}) scale(${1 + len(f, 0, 240, 0, 0.05)})`}>
          <g transform="translate(40 300) scale(0.75)"><TrangVo x={0} y={0} hang={has("voTrang") || has("voCot") ? 11 : 12} sang={has("voDong12") ? 12 : has("voDo") ? (f < 90 ? 1 : 2) : 0} ngon={has("voDo") ? (f < 90 ? 1 : 2) : 0} /></g>
        </g></g>}
      {/* 19b · chiếc nhẫn khắc "Nhuận" trong lòng bàn tay */}
      {has("nhanKhac") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#3A2A22" /><Quang x={540} y={800} r={600} k={0.55} c="#FFD890" />{[[250, 520, -14], [420, 400, -4], [590, 410, 4], [750, 520, 14]].map(([x, y, r], i) => <rect key={i} x={x - 62} y={y} width={124} height={520} rx={62} fill={DA_NHUAN} stroke={L} strokeWidth={8} transform={`rotate(${r} ${x} ${y + 500})`} />)}<path d="M860 1100 Q1000 980 1060 820 Q1090 760 1040 740 Q980 740 940 820 L840 960Z" fill={DA_NHUAN} stroke={L} strokeWidth={8} /><path d="M120 1700 Q100 1000 200 860 Q540 780 840 860 Q960 1000 940 1700Z" fill={DA_NHUAN} stroke={L} strokeWidth={8} /><path d="M300 1100 Q500 1000 760 1100 M360 1300 Q540 1220 720 1320" stroke="#B88A6A" strokeWidth={6} fill="none" /><Nhan x={540} y={1000} s={3.2} nghieng={0.35} chu /></g>}
      {/* 20b · hộp thiếc: mười chiếc nhẫn chưa nấu, tờ giấy gửi nấu có chữ ký thầy Uẩn */}
      {has("hopThiec") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A201C" /><Quang x={540} y={700} r={700} k={0.6} c="#FFB060" /><path d="M-300 1000 H1380 V2200 H-300Z" fill="#5A341E" stroke={L} strokeWidth={8} /><HopThiec x={360} y={1260} s={1.3} mo nhan={10} /><GiayNau x={800} y={1050} s={0.78} r={6} /></g>}
      {/* 27b · bà Mến mở cái hòm sơn son: chỉ còn mấy mảnh giấy niêm */}
      {has("homRong") && <g><rect x={-300} y={-300} width={1680} height={1500} fill="#1C2C24" /><Quang x={540} y={700} r={700} k={0.55} c="#FF7A3A" /><MatGo y={1180} c="#5A1A10" v="#3A0C08" /><HomSon x={540} y={1420} s={2.0} mo={len(f, 0, 24, 0.2, 1)} trong="rong" /><Tay x={200} y={len(f, 0, 24, 980, 760)} s={0.8} r={-110} da="#E0B894" ao="#7A5234" /><Tay x={880} y={len(f, 0, 24, 980, 760)} s={0.8} r={110} da="#E0B894" ao="#7A5234" lat /></g>}
      {/* 32 · ban thờ bà nội: bàn tính, vở bìa xanh, mười chiếc nhẫn trong hộp thiếc, ảnh bà */}
      {has("banTho") && <g><rect x={-300} y={-300} width={1680} height={1500} fill="#C8A86A" /><Quang x={800} y={300} r={800} k={0.5} c="#FFE8B0" /><AnhBa x={540} y={560} s={1.6} /><MatGo y={1060} /><DenTho x={140} y={1060} s={1.2} /><DenTho x={940} y={1060} s={1.2} /><BanTinh x={330} y={1220} s={0.62} r={-4} /><VoXanh x={800} y={1230} s={0.5} r={80} /><HopThiec x={560} y={1500} s={0.8} mo nhan={10} /></g>}
      <Oi k={0.45} c="#06040A" />
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  guiVangCan: { label: "Ảnh cận tập Bà tôi gửi vàng cho Bà Chúa Kho giữ (vật chính trên y 1600, captionTop 1710)", variants: { homKhoa: "hòm sơn son khóa đồng trên ban Bà", khoXua: "tranh kho lương núi Kho thời Lý (không vẽ Bà)", homDat: "gói vải đỏ đặt vào hòm, nắp sập, khóa", coc: "giấy nhận cọc trên mâm cỗ", banTinh: "bàn tính gẩy lên số mười hai", voBia: "vở bìa xanh dưới giấy báo", voTrang: "trang vở mười một dòng", voCot: "cột cuối: thầy mang đi nấu ở ông Kiêm", voDong12: "dòng thứ mười hai: Nguyễn Thị Nhuận", voChu: "chữ: Gửi để con cháu tôi có cái mà đòi", voDo: "ngón tay bố dò dòng một, dòng hai", nhanKhac: "nhẫn khắc Nhuận trong lòng bàn tay", hopThiec: "hộp thiếc mười nhẫn và giấy gửi nấu", homRong: "bà Mến mở hòm: chỉ còn giấy niêm", banTho: "ban thờ bà: bàn tính, vở, hộp nhẫn" }, render: (v) => <Can variant={v} /> },
};
