import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { ButNhu, Chu, DauDo, DienThoai, GocSong, HomAo, HopBang, KinhLup, ManBanDo, ManGoiNho, ManTin, Nen, Oi, Quang, r01, TamBang, useHas } from "./BangNgheChung";
import { DA_DAC, DA_HUAN, DO, L, len, NHU, vach } from "./BangNgheNguoi";

/* ẢNH CẬN tập "Bằng nghệ nhân": số giấu trong làn sóng (kính lúp), bản đồ "Điện có nghệ nhân", tờ đặt in phông bạt, bút nhũ viết tên, hộp bằng rỗng,
 * hòm áo khóa, góc bằng số 300 và dấu in phẳng, tin nhắn đặt hàng, màn khóa nhiều cuộc gọi nhỡ. Màn hình tự vẽ, không logo. */
/** bàn tay cầm điện thoại từ dưới lên: gốc = giữa đáy máy */
const TayCam: React.FC<{ x: number; y: number; s?: number; da?: string }> = ({ x, y, s = 1, da = DA_HUAN }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-120 420 Q-150 160 -190 40 Q-200 0 -170 -10 Q-140 -14 -130 30 L-100 120" fill={da} stroke={L} strokeWidth={8} /><path d="M120 420 Q150 200 180 120 Q194 80 172 60 L196 -60 Q200 -90 176 -94 Q152 -96 148 -66 L130 60" fill={da} stroke={L} strokeWidth={8} /><path d="M-130 420 Q-120 200 -60 140 H80 Q130 200 140 420Z" fill={da} stroke={L} strokeWidth={8} /></g>
);
/** bàn tay trỏ ngón nằm ngang (chỉ vào vật): gốc = đầu ngón trỏ, bàn tay và cổ tay kéo về +x; r xoay quanh đầu ngón (r dương: tay chếch xuống phải, ngón chỉ lên trái).
 *  Thấy rõ ngón cái đặt dọc ngón trỏ và ba ngón co, không có ngón nào dựng đứng. */
const TayChi: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string }> = ({ x, y, s = 1, r = 30, da = DA_HUAN, ao = "#7A5A3E" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M230 -34 L520 -50 L540 96 L236 92Z" fill={ao} stroke={L} strokeWidth={8} />
    <path d="M120 -26 Q170 -44 236 -36 L246 88 Q170 104 128 78 Q100 40 120 -26Z" fill={da} stroke={L} strokeWidth={7} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${132 + k * 30} ${26 + k * 6} q-30 4 -32 26 q2 22 34 18`} fill={da} stroke={L} strokeWidth={6} />)}
    <path d="M14 -12 H128 Q138 0 128 12 H14 Q0 12 0 0 Q0 -12 14 -12Z" fill={da} stroke={L} strokeWidth={6} />
    <path d="M10 -6 q-6 6 0 12" stroke={L} strokeOpacity={0.35} strokeWidth={3} fill="none" />
    <path d="M196 -40 Q150 -52 104 -30 Q90 -20 104 -14 Q150 -26 190 -14Z" fill={da} stroke={L} strokeWidth={6} />
  </g>
);
/** mặt bàn gỗ làm nền ảnh cận */
const MatBan: React.FC<{ toi?: boolean }> = ({ toi }) => <g><Nen c={toi ? ["#1E140E", "#2A1C14", "#3A2618"] : ["#6A4428", "#8A5A34", "#7A4C2C"]} y={1920} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${80 + i * 170} Q540 ${60 + i * 172 + (i % 2) * 20} 1380 ${90 + i * 170}`} stroke={toi ? "#2E1E14" : "#6A4024"} strokeWidth={6} fill="none" />)}</g>;

const Can: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 5b · cận qua kính lúp: góc tấm bằng, giữa làn sóng ba chữ số li ti (số chạy theo tờ ra khỏi máy) */}
      {has("so") && (() => { const so = String(Math.min(300, 120 + Math.floor(f / 6))).padStart(3, "0"); return <g><MatBan /><Quang x={540} y={700} r={900} k={0.45} c="#FFD890" /><TamBang x={720} y={560} s={2.4} r={-4} so={so} /><KinhLup x={420} y={1040} s={2.6}><g transform="translate(-60 40) scale(3.4)"><rect x={-60} y={-80} width={200} height={140} fill="#F6EEDA" /><GocSong so={so} /></g></KinhLup><Oi k={0.4} /></g>; })()}
      {/* 6b · cận màn hình: bản đồ "Điện có nghệ nhân", chấm đỏ là điện có bằng */}
      {has("bando") && <g><Nen c={["#2A2420", "#3A302A", "#4A3E34"]} y={1900} /><Quang x={540} y={900} r={700} k={0.35} c="#FFC870" /><DienThoai x={540} y={960} s={1.62} sang={0.45}><ManBanDo /></DienThoai><TayCam x={540} y={1480} s={1.6} da={DA_DAC} /><Oi k={0.4} /></g>}
      {/* 14 · cận tờ đặt in phông bạt ông Đắc đưa: tay Đắc (măng sét com lê) chìa ra */}
      {has("phieu") && <g><MatBan /><Quang x={540} y={800} r={900} k={0.4} c="#FFD890" /><g transform="translate(540 900) rotate(-5)"><rect x={-380} y={-520} width={760} height={1040} fill="#F6F6F0" stroke={L} strokeWidth={8} /><Chu x={0} y={-430} s={46} c="#1A2A4A" a="middle" b={900}>ĐƠN ĐẶT IN</Chu><path d="M-320 -400 H320" stroke="#9AA0A8" strokeWidth={4} />
        <Chu x={-320} y={-330} s={30} c="#3A3A40" b={600}>Hàng: phông bạt 4 m × 2,5 m</Chu><Chu x={-320} y={-276} s={30} c="#3A3A40" b={600}>Số lượng: 3 tấm</Chu><Chu x={-320} y={-222} s={30} c="#3A3A40" b={600}>Nội dung:</Chu>
        <rect x={-330} y={-190} width={660} height={240} fill={DO} stroke={L} strokeWidth={5} /><Chu x={0} y={-110} s={40} c={NHU} a="middle" b={900} w={600}>LỄ TRAO BẰNG NGHỆ NHÂN</Chu><Chu x={0} y={-50} s={26} c="#FFF2C0" a="middle" b={800} w={600}>HỘI BẢO TỒN HẦU ĐỒNG BẠCH NGỌC</Chu><Chu x={0} y={10} s={24} c={NHU} a="middle" b={700}>Rằm tháng Chạp</Chu>
        <Chu x={-320} y={120} s={30} c="#3A3A40" b={600}>Giao: theo xe hội, rằm tháng Chạp</Chu><Chu x={-320} y={176} s={30} c="#3A3A40" b={600}>Đi 3 điện, có quay phim</Chu><Chu x={-320} y={232} s={30} c="#3A3A40" b={600}>Thợ in đi theo dựng phông</Chu><path d="M100 380 q30 -40 60 -6 q24 26 50 -20 q16 -24 40 6" stroke="#1A2A6A" strokeWidth={5} fill="none" /><Chu x={180} y={440} s={24} c="#3A3A40" a="middle" b={600}>Trưởng hội</Chu></g>
        <g transform="translate(980 1460) rotate(-60)"><path d="M-70 0 H70 V400 H-70Z" fill="#6E747C" stroke={L} strokeWidth={8} /><rect x={-60} y={-30} width={120} height={50} fill="#F4F2EE" stroke={L} strokeWidth={5} /><ellipse cx={0} cy={-60} rx={70} ry={50} fill={DA_DAC} stroke={L} strokeWidth={7} /></g><Oi k={0.4} /></g>}
      {/* 18b · cận: ông Đắc rút tấm cuối trong hộp, viết tên bằng bút nhũ vàng */}
      {has("ten") && (() => { const v = len(f, 15, 150, 0, 1), ten = "Vũ Thị Ngoạn", n = Math.round(ten.length * v); return <g><MatBan /><Quang x={540} y={900} r={900} k={0.45} c="#FFF0D0" /><HopBang x={830} y={1660} s={0.9} mo rong /><TamBang x={500} y={900} s={1.55} r={-3} ten={ten} viet={v} /><ButNhu x={500 - 140 * 1.55 + n * 26} y={930} s={1.5} r={34} /><g transform={`translate(${500 - 140 * 1.55 + n * 26 + 80} 1050) rotate(-20)`}><path d="M-60 0 Q-70 -40 -30 -50 L60 -40 Q90 0 70 60 L40 200 H-50Z" fill={DA_DAC} stroke={L} strokeWidth={7} /><path d="M-60 160 H50 V400 H-70Z" fill="#6E747C" stroke={L} strokeWidth={7} /></g><Oi k={0.4} /></g>; })()}
      {/* 18c · cận hộp bằng mở, rỗng không: tờ cuối cùng đã lấy ra */}
      {has("hop") && <g><Nen c={["#C8D4DC", "#B8C4CC", "#A8B4BC"]} y={1920} /><path d="M-300 1100 H1380 V2300 H-300Z" fill="#B8A88A" /><HopBang x={540} y={1380} s={2.0} mo rong /><g transform="translate(-40 0)"><path d="M120 1500 Q80 1300 130 1180 L240 1200 Q260 1340 260 1500Z" fill={DA_HUAN} stroke={L} strokeWidth={8} /></g><g transform="translate(40 0)"><path d="M960 1500 Q1000 1300 950 1180 L840 1200 Q820 1340 820 1500Z" fill={DA_HUAN} stroke={L} strokeWidth={8} /></g><Oi k={0.4} /></g>}
      {/* 11c · cận: cái hòm gỗ đựng áo hầu bên vách, khóa đồng vẫn khóa; nắng sớm */}
      {has("hom") && <g><Nen c={["#C8D0D2", "#B8C2C4", "#A8B2B4"]} y={1300} /><path d="M-300 1300 H1380 V2300 H-300Z" fill="#9A5A48" />{vach(6).map((_, i) => <path key={i} d={`M-300 ${1340 + i * 160} H1380`} stroke="#7E4838" strokeWidth={5} />)}<path d="M-100 0 L300 0 L900 2000 L300 2000Z" fill="#FFF6D8" opacity={0.15} /><HomAo x={540} y={1500} s={2.3} sang={0.4} /><Oi k={0.45} /></g>}
      {/* 26 · cận góc dưới tờ bằng: trong làn sóng số "300" (ngón tay Huấn chỉ), rồi trượt sang dấu đỏ in phẳng lì, cạnh một dấu đóng tay để so */}
      {has("ba") && (() => { const t = len(f, 120, 170, 0, 1), dx = -t * 1300, sang = 0.6 + 0.4 * Math.sin(f / 6); return <g><MatBan /><Quang x={540} y={900} r={900} k={0.5} c="#FFF0D0" />
        <g transform={`translate(${dx} 0)`}><g transform="translate(560 880) scale(6.2)"><rect x={-100} y={-120} width={600} height={180} fill="#F6EEDA" stroke={L} strokeWidth={0.8} /><rect x={-86} y={-106} width={600} height={150} fill="none" stroke={DO} strokeWidth={2.4} /><g transform="translate(-60 20)"><GocSong so="300" sang={sang} /></g><g transform="translate(140 -40)"><DauDo x={70} y={0} s={0.8} /></g></g>
          {t < 0.2 ? <TayChi x={585} y={995} s={1.5} r={32} /> : null}</g>
        {t > 0.6 && <g opacity={(t - 0.6) / 0.4}><g transform="translate(250 1440)"><rect x={-180} y={-180} width={360} height={360} fill="#EFE6CC" stroke={L} strokeWidth={5} /><DauDo x={0} y={0} s={2.4} tay /></g><g transform="translate(830 1440)"><rect x={-180} y={-180} width={360} height={360} fill="#F6EEDA" stroke={L} strokeWidth={5} /><DauDo x={0} y={0} s={2.4} /></g><path d="M440 1440 H640" stroke="#F6EEDA" strokeWidth={8} strokeDasharray="20 16" /></g>}
        <Oi k={0.4} /></g>; })()}
      {/* 26b · cận màn hình Huấn: tin nhắn đặt hàng của ông Đắc "300 phôi bằng, 300k/tấm, in kèm dấu" */}
      {has("tin") && <g><Nen c={["#2A1E1C", "#3A2826", "#4A3230"]} y={1900} /><DienThoai x={540} y={960} s={1.62} sang={0.55}><ManTin hien={len(f, 4, 20, 0.2, 1)} /></DienThoai><TayCam x={540} y={1480} s={1.6} /><Oi k={0.4} /></g>}
      {/* 27c · sáng ra: màn khóa điện thoại ông Đắc, hơn trăm cuộc gọi nhỡ, máy rung trên mặt bàn kính */}
      {has("goi") && (() => { const rung = f % 40 < 14 ? Math.sin(f * 3) * 6 : 0, n = Math.min(128, 96 + Math.floor(f / 4)); return <g><Nen c={["#C8C2B4", "#B8B2A4", "#A8A294"]} y={1920} />{vach(6).map((_, i) => <path key={i} d={`M-300 ${200 + i * 300} L1380 ${100 + i * 300}`} stroke="#FFF" strokeWidth={6} opacity={0.2} />)}<g transform={`rotate(${rung * 0.3} 540 960)`}><DienThoai x={540 + rung} y={960} s={1.62} sang={0.4}><ManGoiNho n={n} /></DienThoai></g><Oi k={0.35} /></g>; })()}
    </g>
  );
};
export const CAN_BG: Record<string, BgTap> = {
  bangNgheCan: {
    label: "Ảnh cận tập Bằng nghệ nhân: số giấu trong làn sóng, bản đồ điện có nghệ nhân, đơn đặt in phông bạt, viết tên bằng bút nhũ, hộp rỗng, hòm áo khóa, số 300 và dấu in phẳng, tin nhắn đặt hàng, cuộc gọi nhỡ",
    variants: { so: "kính lúp soi số", bando: "bản đồ điện có nghệ nhân", phieu: "đơn đặt in phông bạt", ten: "viết tên bút nhũ", hop: "hộp bằng rỗng", hom: "hòm áo vẫn khóa", ba: "số 300, dấu in phẳng", tin: "tin nhắn đặt hàng", goi: "128 cuộc gọi nhỡ" },
    render: (v) => <Can variant={v} />,
  },
};
