import React from "react";
import { useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Chu, Quang, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { L, len, vach } from "./ChuOngNguoi";
import { ButLong, CauDoi, ChuHan, CuonVo, Khay, KhungKinh, Nen2, ToChu, XapChu, XapTien, type ChuKieu } from "./ChuOngChu";
import { Sot } from "./ChuOngNgoai";

/* ẢNH CẬN tập "Chữ Ông Hoàng Chín": vật chứng (khay tráo chữ, giấy phủ có chấm mực, tờ chữ An trong khung, ba chữ thiếu chấm, cái chấm ông ngoại đặt, cuốn vở tiền công). */
const useDai = (variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === "chuOngCan" && c.variant === variant); return n < 0 ? 200 : ((timings.scenes as unknown as { durationInFrames: number }[])[n]?.durationInFrames ?? 200); };
/** mặt chiếu cói hoa đỏ nhìn từ trên, ánh nến ấm */
const MatChieu: React.FC<{ toi?: number }> = ({ toi = 0 }) => <g>
  <rect x={-200} y={-200} width={1480} height={2400} fill="#D8BC7A" />
  {vach(60).map((_, i) => <path key={i} d={`M-200 ${-200 + i * 40} H1280`} stroke="#B89A58" strokeWidth={4} opacity={0.6} />)}
  {vach(10).map((_, i) => <g key={i} transform={`translate(${r01(i, 3) * 1080} ${r01(i, 5) * 1920})`} opacity={0.45}><circle r={22} fill="#C8382A" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 28} cy={Math.sin((a * Math.PI) / 180) * 28} r={14} fill="#D85A3A" />)}<circle r={8} fill="#F0C060" /></g>)}
  <rect x={-200} y={-200} width={1480} height={2400} fill="#1A0A04" opacity={0.25 + toi} />
</g>;
/** vòng nét đứt đánh dấu chỗ thiếu chấm */
const VongThieu: React.FC<{ x: number; y: number; r: number; k?: number }> = ({ x, y, r, k = 1 }) => { const f = useCurrentFrame(); return <circle cx={x} cy={y} r={r} fill="none" stroke="#F6E08A" strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={-f} opacity={k * (0.7 + 0.3 * Math.sin(f / 6))} />; };
/** vị trí cái chấm trên đầu (tỉ lệ theo cạnh chữ): bộ Thị (24, 8), chữ An (51, 6) */
const CHAM: Record<ChuKieu, [number, number]> = { phuc: [0.24, 0.08], loc: [0.24, 0.08], an: [0.51, 0.06] };

const Can: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dai = useDai(variant);
  /* 2, 20 · khay sơn son: giấy phủ lật lên, dưới là đôi câu đối gấp và xấp chữ mực đã khô cong giấy */
  if (has("khay")) {
    const phu = has("lat") ? len(f, 10, 60, 1, 0) : 0.05;
    return <g><MatChieu /><Quang x={540} y={900} r={800} k={0.55} c="#FFB060" /><Nen2 x={120} y={700} s={1.1} /><Nen2 x={960} y={720} s={1.1} /><Khay x={540} y={1150} w={980} phu={phu} doi n={9} />{phu < 0.5 && <g>{[[300, 1500, "an", -10], [790, 1520, "phuc", 8]].map(([x, y, k, r], i) => <g key={i} transform={`translate(${x} ${y}) scale(1 0.7)`}><ToChu k={k as ChuKieu} x={0} y={0} w={220} r={r as number} thieu kho /></g>)}</g>}<Oi k={0.5} c="#0A0402" /></g>;
  }
  /* 13b · tiền cọc một trăm triệu trên ban, tờ biên nhận viết tay */
  if (has("coc")) return <g><rect x={-200} y={-200} width={1480} height={2400} fill="#6A1410" />{vach(20).map((_, i) => <path key={i} d={`M-200 ${i * 110} H1280`} stroke="#5A0E0A" strokeWidth={6} opacity={0.6} />)}<Quang x={540} y={900} r={760} k={0.5} c="#FFC070" />
    <XapTien x={400} y={1100} s={1.3} n={Math.round(len(f, 0, 50, 3, 8))} r={-6} />
    <g transform="translate(700 820) rotate(5)" strokeLinejoin="round"><rect x={-230} y={-300} width={460} height={600} fill="#F4EEDC" stroke={L} strokeWidth={6} />{vach(10).map((_, i) => <path key={i} d={`M-200 ${-220 + i * 52} H200`} stroke="#B8C4D8" strokeWidth={2} />)}
      {[["GIẤY NHẬN CỌC", 40, 900, -240], ["Ông Cự · xưởng giày", 30, 600, -170], ["Câu đối chữ Ông", 30, 600, -118], ["Cọc: 100.000.000đ", 36, 800, -60], ["Còn: 200.000.000đ", 30, 600, -4], ["Lấy chữ đêm hầu tạ", 28, 600, 54], ["20 tháng Chạp", 28, 600, 104]].map(([t, s, b, y], i) => <Chu key={i} x={i === 0 ? 0 : -200} y={y as number} s={s as number} c={i === 3 ? "#B8201A" : "#1E2A5A"} a={i === 0 ? "middle" : "start"} b={b as number} n={i > 0}>{t}</Chu>)}
      <path d="M60 200 q20 -30 40 0 t30 -10 q16 -20 40 4" stroke="#1E2A8A" strokeWidth={4} fill="none" /><circle cx={-120} cy={210} r={56} fill="none" stroke="#C8202A" strokeWidth={6} opacity={0.75} /><circle cx={-120} cy={210} r={40} fill="none" stroke="#C8202A" strokeWidth={3} opacity={0.75} /></g>
    <Oi k={0.5} c="#0A0402" /></g>;
  /* 15b · sọt tre: tờ giấy phủ khay nào nhấc lên cũng có một chấm mực tròn ngay giữa */
  if (has("sot")) return <g><Nen c={["#1A1410", "#2A2018", "#3A2C20"]} y={2000} /><Quang x={540} y={500} r={800} k={0.7} c="#FFD080" /><Sot x={540} y={1760} s={2.4} />
    {[[260, 1060, -14], [560, 980, 6], [820, 1090, 16]].map(([x, y, r], i) => <g key={i} transform={`translate(0 ${len(f, i * 12, i * 12 + 20, 120, 0)})`} opacity={len(f, i * 12, i * 12 + 10, 0, 1)}><ToChu x={x} y={y} w={280} r={r} chamMuc mep={false} /></g>)}
    <Oi k={0.5} c="#060404" /></g>;
  /* 10b · cận khung kính: tờ chữ An trong khung cứ tự trượt lệch dần, khung và đinh vẫn thẳng */
  if (has("khung")) return <g><Nen c={["#4A3E2A", "#5A4A30", "#6A5838"]} y={2000} /><Quang x={540} y={200} r={900} k={0.6} c="#FFD890" /><KhungKinh k="an" x={540} y={1000} w={680} lech={len(f, 0, dai, 0, 11)} /><Oi k={0.55} c="#0A0806" /></g>;
  /* 11c · cận chữ An trong khung (đã chỉnh lại thẳng): tôi nhìn mãi thấy lạ */
  if (has("anLa")) return <g><Nen c={["#3A3020", "#4A3E2A", "#5A4A30"]} y={2000} /><Quang x={540} y={300} r={900} k={0.5} c="#FFD890" /><g transform={`translate(540 980) scale(${len(f, 0, dai, 1, 1.08)}) translate(-540 -980)`}><KhungKinh k="an" x={540} y={980} w={760} lech={2} dinh={false} /></g><Oi k={0.6} c="#0A0806" /></g>;
  /* 24 · nhớ lại tờ chữ An nhà tôi: chỗ cái chấm trên mái nhà để trống */
  if (has("anNho")) return <g><Nen c={["#2A2418", "#3A3020", "#4A3E2A"]} y={2000} /><KhungKinh k="an" x={540} y={980} w={760} lech={2} dinh={false} sang={0.2} /><VongThieu x={540 - 0.78 * 760 * 0.36 + 0.78 * 760 * 0.72 * 0.51} y={980 - 0.78 * 760 * 0.36 + 0.78 * 760 * 0.72 * 0.06} r={46} k={len(f, 20, 40, 0, 1)} /><rect x={-200} y={-200} width={1480} height={2400} fill="#3A2A10" opacity={0.18} /><Oi k={0.65} c="#0A0806" /></g>;
  /* 24b · ba chữ trên chiếu: Phúc, Lộc, An, chỗ chấm trên đầu để trống; chữ Phúc trên câu đối vừa đủ chấm */
  if (has("baChu")) {
    const T: [ChuKieu, number, number][] = [["phuc", 330, 720], ["loc", 820, 800], ["an", 640, 1260]];
    return <g><MatChieu /><Quang x={540} y={900} r={800} k={0.5} c="#FFB060" />
      {T.map(([k, x, y], i) => { const w = 330, s = w * 0.72, c = CHAM[k]; return <g key={k}><ToChu k={k} x={x} y={y} w={w} thieu kho mep={false} /><VongThieu x={x - w * 0.36 + s * c[0]} y={y - w * 0.36 + s * c[1]} r={30} k={len(f, 30 + i * 18, 44 + i * 18, 0, 1)} /></g>; })}
      <CauDoi x={150} y={1460} h={640} chamPhuc={1} mot />
      <Oi k={0.5} c="#0A0402" /></g>;
  }
  /* 5 · hồi ức, cận: bàn tay ông giáo trẻ nắm bàn tay bé, bút chấm lên tờ báo kín chấm mực */
  if (has("bao")) {
    const nhun = Math.max(0, Math.sin(f / 9)) * 40, cx = 560, cy = 1180;
    return <g><rect x={-200} y={-200} width={1480} height={2400} fill="#C8A060" /><g transform="translate(540 1200) scale(1 0.8)"><rect x={-500} y={-560} width={1000} height={1120} fill="#E8E0C8" stroke={L} strokeWidth={6} />{vach(16).map((_, i) => <path key={i} d={`M-460 ${-500 + i * 66} H460`} stroke="#9A9488" strokeWidth={8} strokeDasharray="70 18" opacity={0.5} />)}{vach(Math.floor(len(f, 0, dai, 60, 90))).map((_, i) => <ellipse key={i} cx={(r01(i, 2) - 0.5) * 900} cy={(r01(i, 3) - 0.5) * 1000} rx={20} ry={17} fill="#0C0808" />)}</g>
      <g transform={`translate(${cx} ${cy - 160 - nhun})`}><ButLong x={0} y={160} s={0.9} r={-10} /><g strokeLinejoin="round"><path d="M-140 40 Q-60 -20 20 10 Q60 30 50 70 Q20 100 -60 90 Q-140 80 -160 60Z" fill="#F0D0B2" stroke={L} strokeWidth={6} /><path d="M-260 -40 Q-120 -120 40 -60 Q110 -30 100 30 Q80 90 -20 90 Q-160 80 -280 40Z" fill="#DDB08A" stroke={L} strokeWidth={7} /><path d="M-40 -60 Q0 -40 10 0 M0 -70 Q40 -50 50 -10" stroke={L} strokeWidth={4} fill="none" /><path d="M-280 40 L-420 120 M-260 -40 L-420 -10" stroke="#F2F0E8" strokeWidth={60} /></g></g>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#A86A2A" opacity={0.15} /><Oi k={0.5} c="#3A1A06" /></g>;
  }
  /* 21 · bút lơ lửng không chấm mực, đầu bút đi qua trên đầu từng chữ */
  if (has("butDi")) {
    const T: [ChuKieu, number][] = [["phuc", 190], ["an", 540], ["loc", 890]], u = len(f, 6, dai - 10, 0, 1), bx = 120 + u * 840;
    return <g><MatChieu /><Quang x={bx} y={900} r={500} k={0.4} c="#FFC070" />{T.map(([k, x], i) => <g key={k} transform={`translate(${x} 1150) scale(1 0.8)`}><ToChu k={k} x={0} y={0} w={320} r={(i - 1) * 4} thieu kho mep={false} /></g>)}
      <g transform={`translate(0 ${Math.sin(f / 10) * 8})`}><ButLong x={bx} y={930} s={1.3} r={-8} muc={false} /><path d={`M${bx - 30} 1060 q30 12 60 0`} stroke="#000" strokeWidth={14} opacity={0.15} fill="none" /></g>
      <g transform={`translate(${bx + 130} 560) rotate(-8)`}><path d="M-120 60 Q-60 -40 40 -30 Q120 -20 120 40 Q100 110 0 110 Q-90 110 -120 60Z" fill="#D6A882" stroke={L} strokeWidth={6} /><path d="M80 -30 L300 -200 L360 -60 L120 70Z" fill="#1C181C" stroke={L} strokeWidth={6} /><path d="M100 -20 L300 -180" stroke="#F2EEE4" strokeWidth={10} /></g>
      <Oi k={0.55} c="#0A0402" /></g>;
  }
  /* 23b · tay ông giáo run, đỡ bút, đặt cái chấm tròn và ngay lên đầu chữ Phúc trên câu đối */
  if (has("cham")) {
    const run = Math.sin(f * 1.7) * 5 * (f > dai * 0.45 ? 0.3 : 1), q = len(f, dai * 0.38, dai * 0.5, 0, 1), xuong = len(f, dai * 0.3, dai * 0.42, 0, 1) - len(f, dai * 0.5, dai * 0.6, 0, 1);
    const S = 620, x0 = 540 - S / 2, y0 = 760, tx = x0 + S * 0.24, ty = y0 + S * 0.08;
    return <g><MatChieu /><Quang x={540} y={900} r={760} k={0.55} c="#FFB060" />
      <rect x={x0 - 60} y={y0 - 120} width={S + 120} height={1400} fill="#C21E26" stroke={L} strokeWidth={6} />{vach(16).map((_, i) => <circle key={i} cx={x0 - 40 + r01(i, 3) * (S + 80)} cy={y0 - 100 + r01(i, 5) * 1300} r={5} fill="#E8BE52" opacity={0.7} />)}
      <ChuHan k="phuc" x={x0} y={y0} s={S} cham={q} />
      <g transform={`translate(${tx + run} ${ty - 40 - (1 - xuong) * 110})`}><ButLong x={0} y={40} s={1.6} r={-6} /><g strokeLinejoin="round"><path d="M-90 -230 Q-20 -300 70 -260 Q130 -230 120 -170 Q100 -110 20 -120 Q-70 -130 -100 -180Z" fill="#D2A880" stroke={L} strokeWidth={7} /><path d="M-60 -250 q20 10 30 30 M-20 -270 q20 10 30 34 M20 -270 q16 14 24 36" stroke="#9A7050" strokeWidth={4} fill="none" /><path d="M110 -200 L330 -330 L380 -230 L150 -130Z" fill="#56624E" stroke={L} strokeWidth={7} /><path d="M140 -170 L-200 -130 Q-280 -100 -240 -60 L60 -110Z" fill="#C89A74" stroke={L} strokeWidth={6} opacity={0.95} /><path d="M-240 -60 L-420 30" stroke="#56624E" strokeWidth={70} /></g></g>
      <Oi k={0.5} c="#0A0402" /></g>;
  }
  /* 27b · cuốn vở học trò cũ mở trên chiếu: từng dòng ngày tháng, "20 tờ · 1.000.000đ", chữ ký nguệch ngoạc */
  if (has("vo")) return <g><MatChieu /><Quang x={540} y={900} r={760} k={0.5} c="#FFB060" /><CuonVo x={540} y={1000} w={470} r={-3} /><g transform="translate(900 1560) rotate(30)"><path d="M-60 0 L40 -150 L120 -100 L20 40Z" fill="#56624E" stroke={L} strokeWidth={6} /><path d="M-60 0 Q-120 40 -90 90 Q-40 110 20 40Z" fill="#D2A880" stroke={L} strokeWidth={6} /></g><Oi k={0.5} c="#0A0402" /></g>;
  return <g><MatChieu /><XapChu x={540} y={960} w={500} n={6} /></g>;
};

export const CAN_BG: Record<string, BgTap> = {
  chuOngCan: {
    label: "Ảnh cận tập Chữ Ông Hoàng Chín: khay sơn son tráo chữ, giấy phủ có chấm mực, tờ chữ An trong khung, ba chữ Phúc Lộc An thiếu chấm, cái chấm, cuốn vở tiền công",
    variants: { khay: "khay: giấy phủ lật, câu đối gấp, xấp chữ khô (thêm lat: lật dần)", coc: "tiền cọc + giấy nhận cọc", sot: "sọt giấy phủ khay, tờ nào cũng có chấm mực giữa", khung: "khung kính, tờ chữ An tự trượt lệch", anLa: "cận chữ An trong khung", anNho: "nhớ lại chữ An: vòng nét đứt chỗ thiếu chấm", baChu: "ba chữ Phúc Lộc An thiếu chấm + câu đối đủ chấm", bao: "hồi ức: tay ông cầm tay bé chấm báo", butDi: "bút lơ lửng đi qua trên đầu từng chữ", cham: "tay run đặt cái chấm lên chữ Phúc", vo: "cuốn vở tiền công", lat: "(với khay) giấy phủ lật dần" },
    render: (v) => <Can variant={v} />,
  },
};
