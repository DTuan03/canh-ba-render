import React from "react";
import { Bui, Cay, Chu, clamp, Dem, Doc, H, interpolate, LINE, MayGhi, Ng, NuiDa, Quang, r01, Sao, Suong, useCurrentFrame, useHas, useUid, Vien, W } from "./GheBayChung";

/* LÒNG XE KHÁCH BA MƯƠI CHỖ, máy đứng ở đầu xe nhìn xuống cuối xe, cửa sổ bên TRÁI khung.
 * Phối cảnh một điểm tụ: x = VX + k*X, y = VY + k*Y; k = 1 ở hàng gần nhất.
 * Đánh số kiểu rắn bò: hàng của bà Mến là 16 (cửa sổ), 15; ngay sau lưng là 17 (cửa sổ), 18; rồi 24, 23… */
const VY = 300;
const HANG = [[16, 15, 14], [17, 18, 19], [24, 23, 22], [25, 26, 27], [30, 29, 28]];
const DO_ = "#B84A3E", DO2 = "#8E3230";
export type Day = "tha" | "cai" | "khoa";

/** một ghế nhìn thẳng, gốc = tâm ngang ở mặt sàn; đỉnh tựa đầu cách sàn 800 */
export const Ghe: React.FC<{ so: number; mau?: string; may?: boolean; hong?: boolean; lom?: boolean }> = ({ so, mau = DO_, may, hong, lom }) => {
  const la17 = so === 17;
  return (
    <g strokeLinejoin="round">
      <path d="M-150 -170 L-140 0 H-104 L-108 -170Z M150 -170 L140 0 H104 L108 -170Z" fill="#6A7078" stroke={LINE} strokeWidth={6} /><rect x={-150} y={-170} width={300} height={52} fill="#2A2430" stroke={LINE} strokeWidth={6} />
      <path d="M-160 -260 L-172 -640 Q-172 -704 -112 -708 H112 Q172 -704 172 -640 L160 -260Z" fill={mau} stroke={LINE} strokeWidth={7} />
      <path d="M-172 -640 Q-172 -704 -112 -708 L-92 -706 Q-136 -690 -134 -630 L-124 -260 H-160Z M172 -640 Q172 -704 112 -708 L92 -706 Q136 -690 134 -630 L124 -260 H160Z" fill={DO2} />
      <path d="M-128 -470 Q0 -452 128 -470 M-126 -370 Q0 -352 126 -370" stroke={DO2} strokeWidth={7} fill="none" />{[-60, 0, 60].map((x) => <circle key={x} cx={x} cy={-464 + Math.abs(x) * -0.05} r={8} fill={DO2} />)}
      {lom && <path d="M-86 -330 Q-96 -560 0 -574 Q96 -560 86 -330 Q0 -300 -86 -330Z" fill="#000" opacity={0.16} />}
      {/* tựa đầu bọc vải trắng in số ghế */}
      <rect x={-104} y={-806} width={208} height={150} rx={40} fill={mau} stroke={LINE} strokeWidth={7} />
      <path d="M-104 -770 Q-104 -806 -66 -806 H66 Q104 -806 104 -770 V-668 Q0 -650 -104 -668Z" fill={la17 ? "#FFF6D8" : "#F1EEE6"} stroke={LINE} strokeWidth={6} /><path d="M-96 -682 q12 12 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="#C8B890" strokeWidth={4} fill="none" />
      <Chu x={0} y={-700} s={la17 ? 98 : 84} b={900} a="middle" c={la17 ? "#C8201A" : "#5A5F6E"}>{so}</Chu>
      {/* đệm ngồi, tay vịn */}
      <path d="M-166 -262 Q0 -286 166 -262 L182 -176 Q0 -146 -182 -176Z" fill={mau} stroke={LINE} strokeWidth={7} /><path d="M-160 -246 Q0 -266 160 -246" stroke="#DC7A66" strokeWidth={8} fill="none" />{lom && <ellipse cx={0} cy={-236} rx={104} ry={18} fill="#000" opacity={0.18} />}
      {[-1, 1].map((k) => <path key={k} d={`M${k * 168} -400 H${k * 196} V-256 H${k * 168}Z`} fill="#3A3440" stroke={LINE} strokeWidth={6} />)}
      {may && <MayGhi x={-10} y={-120} s={0.62} so={so} />}
      {hong && <g transform="translate(6 -500) rotate(-4)"><rect x={-98} y={-52} width={196} height={104} fill="#FFFDF0" stroke={LINE} strokeWidth={5} /><path d="M-30 -62 h60 v20 h-60Z" fill="#E8D890" opacity={0.9} /><Chu x={0} y={-4} s={40} b={900} a="middle" c="#1E2A6A">GHẾ</Chu><Chu x={0} y={38} s={40} b={900} a="middle" c="#1E2A6A">HỎNG</Chu></g>}
    </g>
  );
};
/** dây an toàn ghế cửa sổ, cùng hệ tọa độ với Ghe. tha = buông thõng · cai = tự kéo ra, cài vào khóa ở khung `luc` · khoa = đã cài. cang = căng ra như có người */
export const DayAn: React.FC<{ kieu: Day; luc?: number; cang?: boolean }> = ({ kieu, luc = 40, cang = true }) => {
  const f = useCurrentFrame();
  const t = kieu === "tha" ? 0 : kieu === "khoa" ? 1 : interpolate(f, [luc - 34, luc - 6, luc], [0, 0.9, 1], clamp);
  const tho = Math.sin(f / 24) * 3;
  const ph = t >= 1 && cang ? 1 : 0; // phồng như có người ngồi
  // lưỡi khóa đi từ chỗ treo cạnh cửa sổ sang ổ khóa bên phải đệm
  const lx = interpolate(t, [0, 0.55, 1], [-196, -40, 138]), ly = interpolate(t, [0, 0.55, 1], [-330, -420, -262]);
  const vai = `M-206 -690 Q${(-206 + lx) / 2 + 30 + ph * 34} ${(-690 + ly) / 2 - 30 * t - ph * (34 + tho)} ${lx} ${ly}`;
  const bung = `M-190 -236 Q${(-190 + lx) / 2} ${-214 + 40 * (1 - t) - ph * (44 + tho * 0.6)} ${lx} ${ly}`;
  const day = (d: string) => <g fill="none"><path d={d} stroke={LINE} strokeWidth={34} /><path d={d} stroke="#4A5160" strokeWidth={24} /><path d={d} stroke="#8A92A4" strokeWidth={3} strokeDasharray="10 7" /></g>;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x={-232} y={-730} width={46} height={70} rx={10} fill="#3A3F4A" stroke={LINE} strokeWidth={6} />
      {ph === 1 && <path d="M-150 -600 Q0 -470 120 -262 L140 -236 Q-20 -270 -170 -218" fill="#000" opacity={0.2} />}
      {t > 0 || kieu === "tha" ? <>{day(bung)}{day(vai)}</> : null}
      <g transform="translate(150 -238)"><rect x={-26} y={-34} width={52} height={70} rx={8} fill="#22262E" stroke={LINE} strokeWidth={6} /><rect x={-16} y={-24} width={32} height={22} rx={4} fill="#E03A2C" stroke={LINE} strokeWidth={4} /></g>
      {t < 1 && <g transform={`translate(${lx} ${ly}) rotate(${interpolate(t, [0, 1], [80, 30])})`}><rect x={-18} y={-22} width={40} height={44} rx={6} fill="#22262E" stroke={LINE} strokeWidth={5} /><rect x={20} y={-13} width={34} height={26} rx={4} fill="#D8DEE4" stroke={LINE} strokeWidth={5} /></g>}
      {kieu === "cai" && f >= luc && f < luc + 12 && <g stroke="#FFF2B0" strokeWidth={9} opacity={1 - (f - luc) / 12}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={`M${150 + Math.cos(a / 57.3) * 60} ${-240 + Math.sin(a / 57.3) * 60} L${150 + Math.cos(a / 57.3) * (90 + (f - luc) * 4)} ${-240 + Math.sin(a / 57.3) * (90 + (f - luc) * 4)}`} />)}</g>}
    </g>
  );
};
/** túi vải bạt của Dũng đặt trên ghế */
const Tui: React.FC = () => <g strokeLinejoin="round"><path d="M-70 -350 Q-60 -440 0 -440 Q60 -440 70 -350" stroke="#3A4A3E" strokeWidth={16} fill="none" /><path d="M-120 -360 Q0 -384 120 -360 L132 -238 Q0 -214 -132 -238Z" fill="#6A8A5E" stroke={LINE} strokeWidth={7} /><path d="M-122 -326 Q0 -346 124 -326" stroke="#3A4A3E" strokeWidth={8} fill="none" /><path d="M-30 -318 h60 v46 h-60Z" fill="#54704A" stroke={LINE} strokeWidth={5} /><path d="M70 -372 q30 -34 52 -8 l-8 26 h-40Z" fill="#E8E0CC" stroke={LINE} strokeWidth={5} /></g>;
/** gối nhỏ thêu và gói kẹo gừng */
export const GoiKeo: React.FC = () => <g strokeLinejoin="round"><g transform="rotate(-5 -20 -330)"><path d="M-104 -400 Q-20 -422 66 -400 Q82 -330 66 -258 Q-20 -238 -104 -258 Q-120 -330 -104 -400Z" fill="#E9A8B4" stroke={LINE} strokeWidth={7} /><path d="M-86 -384 Q-20 -400 48 -384 Q60 -330 48 -274 Q-20 -260 -86 -274 Q-98 -330 -86 -384Z" fill="none" stroke="#FFF4E0" strokeWidth={5} strokeDasharray="12 8" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={-20} cy={-350} rx={11} ry={18} fill="#C8485A" transform={`rotate(${a} -20 -330)`} />)}<circle cx={-20} cy={-330} r={9} fill="#FFD870" /></g><g transform="translate(96 -276) rotate(8)"><path d="M-42 -46 L-34 -60 H34 L42 -46 V46 H-42Z" fill="#F2B43A" stroke={LINE} strokeWidth={6} /><Chu x={0} y={-10} s={26} b={900} a="middle" c="#8A2A14">KẸO</Chu><Chu x={0} y={20} s={24} b={900} a="middle" c="#8A2A14">GỪNG</Chu><path d="M-40 -46 H40" stroke="#8A2A14" strokeWidth={4} /></g></g>;

/** cảnh ngoài cửa sổ, chạy lùi */
const Ngoai: React.FC<{ kieu: "ngay" | "deo" | "dem" | "rang" | "chieu" | "dung"; w?: number }> = ({ kieu, w = 900 }) => {
  const f = useCurrentFrame(), id = useUid(), v = kieu === "dung" ? 0 : f * 5;
  const [a, b] = { ngay: ["#8FCBE6", "#E4F2EC"], deo: ["#A8C4D0", "#E2E8E4"], dem: ["#101A38", "#2E3E62"], rang: ["#6A7AA8", "#F6C8A0"], chieu: ["#8AA0C0", "#F2D0A0"], dung: ["#8FCBE6", "#E4F2EC"] }[kieu];
  const da = kieu === "deo" || kieu === "dem" || kieu === "rang";
  return (
    <g>
      <defs><Doc id={id} a={a} b={b} /></defs><rect x={-60} y={-60} width={w + 120} height={1300} fill={`url(#${id})`} />
      {kieu === "dem" && <><Sao n={26} h={420} /><circle cx={120} cy={250} r={40} fill="#FFF2C8" /></>}
      {da ? [0, 1, 2, 3].map((i) => <NuiDa key={i} x={((i * 330 - v * 0.55) % 1320 + 1320) % 1320 - 160} y={1010} w={400} h={610 + r01(i, 9) * 170} i={i + 2} c={kieu === "dem" ? ["#3E4C6A", "#2C3854", "#2E4A44"] : kieu === "rang" ? ["#7E84A0", "#5E6684", "#4E6A5E"] : undefined} />)
        : <g><path d="M-60 760 Q160 640 400 720 T1000 690 V1000 H-60Z" fill={kieu === "chieu" ? "#8A9A78" : "#8CBE7C"} />{[0, 1, 2, 3].map((i) => <Cay key={i} x={((i * 290 - v) % 1160 + 1160) % 1160 - 120} y={860} s={1.5} c={kieu === "chieu" ? "#7A8A50" : undefined} />)}</g>}
      <path d="M-60 900 H1000 V1300 H-60Z" fill={kieu === "dem" ? "#243048" : kieu === "deo" ? "#7A9A6A" : "#9AB86A"} />
      {kieu === "rang" && <Suong y={860} o={0.6} />}
    </g>
  );
};

type P = { h: number; c: number; who: string; e?: "happy" | "neutral" | "sad" | "surprised" | "cry" | "angry" | "determined"; p?: "sit" | "point" | "apTuong"; flip?: boolean; back?: boolean; ng?: number };
const KHACH: P[] = [{ h: 1, c: 1, who: "k3" }, { h: 1, c: 2, who: "g8" }, { h: 2, c: 0, who: "k1" }, { h: 2, c: 1, who: "k4" }, { h: 2, c: 2, who: "g3" }, { h: 3, c: 0, who: "k2" }, { h: 3, c: 1, who: "k5" }, { h: 3, c: 2, who: "k6" }, { h: 4, c: 1, who: "k1" }, { h: 4, c: 0, who: "k3" }];

/** LÒNG XE. hang = hàng gần nhất (0: hàng 16–15; 1: hàng 17–18). vx = điểm tụ */
export const LongXe: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const id = useUid();
  const dem = has("dem"), h17 = has("h17"), gan = has("gan");
  const dau = h17 ? 1 : 0, VX = h17 ? 850 : 770;
  const ngoai = dem ? "dem" : has("rang") ? "rang" : has("deo") ? "deo" : has("chieu") ? "chieu" : has("dung") ? "dung" : "ngay";
  const X = (x: number, k: number) => VX + x * k, Y = (y: number, k: number) => VY + y * k;
  const K = [1, 0.62, 0.45, 0.35, 0.285], kc = 0.25;
  const cot = [-520, -85, 390];
  const quad = (p: [number, number, number][]) => p.map(([x, y, k]) => `${X(x, k).toFixed(1)} ${Y(y, k).toFixed(1)}`).join(" L");
  const TX = -780, PX = 1150, k0 = 1.5; // tường trái, tường phải, mép gần
  const kinh: [number, number][] = [[1.42, 0.98], [0.93, 0.66], [0.63, 0.48], [0.462, 0.375], [0.363, 0.305]];
  const xoc = has("dung") || dem ? 0 : Math.sin(f / 3.1) * 2.4 + (f % 53 < 3 ? 4 : 0);
  const day: Day = has("cai") ? "cai" : has("khoa") ? "khoa" : "tha";
  const luc = has("som") ? 26 : 62;
  const khach = has("khach") ? KHACH : [];
  const noi = has("noi"), nhin = has("nhin");
  const g17: [number, number] = [X(cot[0], K[1 - dau]), Y(1300, K[1 - dau])];
  return (
    <g transform={`translate(0 ${xoc})`}>
      <g transform={gan ? `translate(${540 - g17[0] * 1.5} ${(has("thap") ? 1500 : 1010) - (g17[1] - 440) * 1.5}) scale(1.5)` : undefined}>
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#4A4650" />
        {/* trần, đèn trần */}
        <path d={`M${quad([[TX, -440, k0], [TX, -440, kc], [PX, -440, kc], [PX, -440, k0]])}Z`} fill="#E4DEC8" stroke={LINE} strokeWidth={5} />
        <path d={`M${quad([[120, -438, k0], [120, -438, kc], [230, -438, kc], [230, -438, k0]])}Z`} fill={dem ? "#8A8470" : "#FFFBE2"} stroke={LINE} strokeWidth={4} />
        {/* vách cuối xe */}
        <rect x={X(TX, kc)} y={Y(-440, kc)} width={(PX - TX) * kc} height={1740 * kc} fill="#C8BEA4" stroke={LINE} strokeWidth={5} />
        {(() => { const x = X(-420, kc), y = Y(-160, kc); return <g><svg x={x} y={y} width={300} height={130} viewBox="0 300 900 390" preserveAspectRatio="xMidYMid slice"><Ngoai kieu={ngoai} /></svg><rect x={x} y={y} width={300} height={130} rx={12} fill="none" stroke={LINE} strokeWidth={7} /></g>; })()}
        {/* sàn, lối đi */}
        <path d={`M${quad([[TX, 1300, k0], [TX, 1300, kc], [PX, 1300, kc], [PX, 1300, k0]])}Z`} fill="#6E6A72" stroke={LINE} strokeWidth={5} /><path d={`M${quad([[110, 1300, k0], [110, 1300, kc], [200, 1300, kc], [200, 1300, k0]])}Z`} fill="#4E5A78" stroke={LINE} strokeWidth={4} />
        {/* tường trái và cửa kính */}
        <path d={`M${quad([[TX, -440, k0], [TX, -440, kc], [TX, 1300, kc], [TX, 1300, k0]])}Z`} fill="#D8CEB4" stroke={LINE} strokeWidth={5} />
        <path d={`M${quad([[TX, 640, k0], [TX, 640, kc], [TX, 1300, kc], [TX, 1300, k0]])}Z`} fill="#2E8A7E" stroke={LINE} strokeWidth={5} />
        <defs>{kinh.map(([a, b], i) => <clipPath key={i} id={`${id}k${i}`}><path d={`M${quad([[TX, -150, a], [TX, -150, b], [TX, 590, b], [TX, 590, a]])}Z`} /></clipPath>)}</defs>
        {kinh.map(([a, b], i) => <g key={i}><g clipPath={`url(#${id}k${i})`}><Ngoai kieu={ngoai} />{!dem && <path d={`M${quad([[TX, -150, a - 0.02], [TX, -150, (a + b) / 2], [TX, 590, a - 0.12], [TX, 590, a]])}Z`} fill="#FFF" opacity={0.2} />}</g><path d={`M${quad([[TX, -150, a], [TX, -150, b], [TX, 590, b], [TX, 590, a]])}Z`} fill="none" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
          {/* rèm */}<path d={`M${quad([[TX, -170, b + (a - b) * 0.3], [TX, -170, b], [TX, 610, b], [TX, 610, b + (a - b) * 0.18], [TX, 300, b + (a - b) * 0.12]])}Z`} fill="#E0A85A" stroke={LINE} strokeWidth={4} strokeLinejoin="round" /></g>)}
        {/* giá hành lý */}
        <path d={`M${quad([[TX, -210, k0], [TX, -210, kc], [TX + 230, -230, kc], [TX + 230, -230, k0]])}Z`} fill="#A8A08C" stroke={LINE} strokeWidth={5} />
        {[["#C8503E", 0.96], ["#4A7A9A", 0.7], ["#7A9A4A", 0.52], ["#9A6AA0", 0.4]].map(([c, k]) => { const kk = k as number; return <g key={c as string} transform={`translate(${X(TX + 130, kk)} ${Y(-226, kk)}) scale(${kk})`}><path d="M-90 0 Q-104 -110 -30 -116 H60 Q120 -110 106 0Z" fill={c as string} stroke={LINE} strokeWidth={7} /><path d="M-20 -116 Q14 -160 48 -116 M-92 -52 H108" stroke={LINE} strokeWidth={7} fill="none" /></g>; })}
        {/* các hàng ghế, xa vẽ trước */}
        {[4, 3, 2, 1, 0].map((r) => {
          const so = HANG[r + dau]; if (!so) return null; const k = K[r];
          return (
            <g key={r}>
              {[2, 1, 0].map((c) => {
                const n = so[c], la17 = n === 17;
                const ng = khach.filter((q) => q.h === r + dau && q.c === c);
                return (
                  <g key={c} transform={`translate(${X(cot[c], k)} ${Y(1300, k)}) scale(${k})`}>
                    <Ghe so={n} may={(la17 && has("may")) || (n === 16 && has("may"))} hong={la17 && has("hong")} lom={la17 && day !== "tha" && (day === "khoa" || f > luc)} />
                    {la17 && has("tui") && <Tui />}{la17 && has("goi") && <GoiKeo />}{la17 && has("mayNem") && <MayGhi x={-20} y={-300} s={0.8} so={17} r={-6} quang={1.6} />}
                    {la17 && !has("khongDay") && <DayAn kieu={day} luc={luc} cang={!has("goi")} />}
                    {ng.map((q) => { const im = noi ? (r + c) % 3 : 0; return <Ng key={q.who} who={q.who} x={0} y={-18} size={900} p={nhin ? "sit" : noi && im === 1 ? "point" : "sit"} e={nhin ? "surprised" : noi ? (im === 0 ? "happy" : im === 1 ? "sad" : "surprised") : "neutral"} flip={c === 0 && noi} seed={r * 3 + c} talk={noi && im !== 2} them={{ ngoeo: noi || nhin ? (c === 0 ? 9 : -9) : 0 }} />; })}
                  </g>
                );
              })}
            </g>
          );
        })}
        {has("bui") && <Bui n={20} o={0.35} />}
        {dem && <Dem c="#6672AA" k={0.92} />}
        {dem && has("den") && <Quang x={X(170, 0.6)} y={Y(-420, 0.6)} r={520} k={0.8} c="#FFD080" />}
        {dem && (() => { const k = K[1 - dau]; return <g>{has("may") && <g transform={`translate(${X(cot[0], k)} ${Y(1300, k)}) scale(${k})`}><MayGhi x={-10} y={-120} s={0.62} so={17} quang={2} /></g>}<path d={`M${quad([[TX, 0, 1.2], [TX, 0, 0.7], [-260, 1300, 0.9], [-420, 1300, 1.4]])}Z`} fill="#A8C4FF" opacity={0.1} /></g>; })()}
        {has("rang") && <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#FFB87A" opacity={0.14} />}
      </g>
      {has("thap") && <g><defs><linearGradient id="gheBayThap" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A1430" stopOpacity={0.85} /><stop offset="62%" stopColor="#1A1430" stopOpacity={0.7} /><stop offset="100%" stopColor="#1A1430" stopOpacity={0} /></linearGradient></defs><rect x={-60} y={-60} width={1200} height={1050} fill="url(#gheBayThap)" /></g>}<Vien k={dem ? 0.7 : 0.4} />
    </g>
  );
};

/** GHẾ LÁI nhìn từ kính trước: Dũng vẽ sẵn, tay vô lăng, khách ngồi sau, gương chiếu hậu */
export const Lai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const xoc = Math.sin(f / 3.1) * 2.4, quay = Math.sin(f / 19) * 7, liec = f % 90 > 34;
  return (
    <g>
      <rect width={W} height={H} fill="#D8CEB4" /><path d="M0 0 H1080 V150 Q540 210 0 150Z" fill="#E4DEC8" stroke={LINE} strokeWidth={6} />
      <g transform={`translate(0 ${xoc})`}>
        {/* hai dãy cửa kính bên */}
        {[0, 1].map((k) => <g key={k}><svg x={k ? 850 : 0} y={330} width={230} height={520} viewBox={k ? "400 330 230 520" : "0 330 230 520"}><Ngoai kieu={has("deo") ? "deo" : "ngay"} /></svg><rect x={k ? 850 : -10} y={330} width={240} height={520} fill="none" stroke={LINE} strokeWidth={9} /></g>)}
        <rect x={230} y={280} width={620} height={760} fill="#BFB498" stroke={LINE} strokeWidth={6} />
        {/* khách ở mấy hàng sau */}
        {[[330, 700, "k5", 0], [540, 680, "k2", 1], [750, 700, "k3", 2]].map(([x, y, w, i]) => <g key={w as string}><rect x={(x as number) - 74} y={(y as number) - 300} width={148} height={330} rx={26} fill={DO_} stroke={LINE} strokeWidth={5} /><Ng who={w as string} x={x as number} y={(y as number) + 110} size={420} p="sit" e={i === 1 ? "happy" : "neutral"} seed={i as number} talk={i !== 2} /></g>)}
        {[[230, 960, "g3", "sad", 9], [450, 940, "k4", "surprised", -9], [860, 950, "k1", "happy", 6]].map(([x, y, w, e, n], i) => <g key={w as string}><rect x={(x as number) - 104} y={(y as number) - 420} width={208} height={460} rx={34} fill={DO_} stroke={LINE} strokeWidth={6} /><rect x={(x as number) - 70} y={(y as number) - 446} width={140} height={84} rx={18} fill="#F1EEE6" stroke={LINE} strokeWidth={5} /><Ng who={w as string} x={x as number} y={(y as number) + 210} size={620} p="sit" e={e as "sad"} seed={i + 4} talk={i !== 1} them={{ ngoeo: n as number }} /></g>)}
        {/* ghế lái và Dũng */}
        <rect x={360} y={900} width={360} height={700} rx={60} fill="#4A5A6A" stroke={LINE} strokeWidth={8} /><rect x={440} y={850} width={200} height={130} rx={36} fill="#5E7082" stroke={LINE} strokeWidth={7} />
        <Ng who="dung" x={540} y={1900} size={1130} p="hold" e="neutral" them={{ ngoeo: liec ? -10 : 0 }} />
        {/* gương chiếu hậu */}
        <path d="M540 120 V190" stroke={LINE} strokeWidth={18} /><rect x={290} y={180} width={500} height={150} rx={46} fill="#2A2E38" stroke={LINE} strokeWidth={7} /><rect x={310} y={198} width={460} height={114} rx={34} fill="#C8D8DA" stroke={LINE} strokeWidth={4} />
        {[[390, "g3"], [470, "k4"], [610, "k1"], [690, "k5"]].map(([x, w], i) => <svg key={w as string} x={(x as number) - 48} y={204} width={96} height={104} viewBox="30 96 140 130"><g transform="translate(0 0)"><Ng who={w as string} x={100} y={400} size={400} p="sit" e={i % 2 ? "surprised" : "sad"} seed={i} talk={i % 2 === 0} /></g></svg>)}
      </g>
      {/* bảng táp lô, vô lăng */}
      <path d="M0 1560 Q540 1450 1080 1560 V1920 H0Z" fill="#3A3E4A" stroke={LINE} strokeWidth={8} /><path d="M0 1590 Q540 1480 1080 1590" stroke="#5E6474" strokeWidth={8} fill="none" />
      <path d="M572 1180 L664 1192 L690 1560 H400 L430 1400 L540 1380 L580 1300Z" fill="#8B6A42" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /><path d="M572 1180 L580 1300 L540 1380 V1560" stroke={LINE} strokeWidth={6} fill="none" />
      {[-1, 1].map((k) => <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${540 + k * 116} 1226 Q${540 + k * 196} 1330 ${540 + k * 196} 1420`} stroke={LINE} strokeWidth={86} /><path d={`M${540 + k * 116} 1226 Q${540 + k * 196} 1330 ${540 + k * 196} 1420`} stroke="#3F7486" strokeWidth={70} /></g>)}
      <g transform={`translate(540 1610) rotate(${quay})`}><circle r={250} fill="none" stroke={LINE} strokeWidth={62} /><circle r={250} fill="none" stroke="#2A2E38" strokeWidth={46} /><circle r={250} fill="none" stroke="#5A6274" strokeWidth={6} strokeDasharray="30 16" /><path d="M-240 20 H240 M0 0 V240" stroke={LINE} strokeWidth={54} /><path d="M-236 20 H236 M0 0 V236" stroke="#2A2E38" strokeWidth={40} /><circle r={72} fill="#3A4252" stroke={LINE} strokeWidth={8} /><Chu x={0} y={15} s={40} b={900} a="middle" c="#F2B43A">DŨNG</Chu>
        {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 206} -142) rotate(${k * 52})`}><rect x={-44} y={-52} width={88} height={104} rx={36} fill="#D6A47C" stroke={LINE} strokeWidth={7} /><path d="M-40 -22 H40 M-42 4 H42 M-38 28 H38" stroke="#9A6A48" strokeWidth={5} /></g>)}</g>
      {/* dầu gió, kẹo gừng, xấp vé trên táp lô */}
      <g transform="translate(130 1560)"><rect x={-26} y={-92} width={52} height={92} rx={8} fill="#3E9A5E" stroke={LINE} strokeWidth={6} /><rect x={-14} y={-116} width={28} height={26} fill="#F2D03A" stroke={LINE} strokeWidth={5} /><rect x={-26} y={-66} width={52} height={36} fill="#FFF6D8" /></g><g transform="translate(960 1530) rotate(6)"><path d="M-60 -76 H60 L70 0 H-70Z" fill="#F2B43A" stroke={LINE} strokeWidth={6} /><Chu x={0} y={-28} s={26} b={900} a="middle" c="#8A2A14" w={108}>KẸO GỪNG</Chu></g>
      <Vien k={0.4} />
    </g>
  );
};
