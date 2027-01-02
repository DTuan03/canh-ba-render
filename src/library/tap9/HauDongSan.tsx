import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, DenBao, DenPar, Do, DoGoDan, DtGio, Gian, gioOf, Khach, KhoiLanh, KIM, LN, LoaDung, MaiCheo, MayLive, Mic, Ng, NuiDa, Oi, P, Quang, R, r01, Song, Trang, Troi, ThuyenGiay, useHas, vach, GheDo, type Gio } from "./HauDongChung";
import { tach } from "./HauDongChung";

/* SÂN KHẤU NỔI bên sông: nhìn từ ghế khách (hauDongSan), toàn cảnh từ sau lưng khách (hauDongToan), nhìn ngược từ phía sông (hauDongNguoc),
 * bàn âm thanh (hauDongBan), bến sau sân khấu (hauDongBenSan). Đèn: biến thể xanh | do | trang | tat (mặc định tím). */
const mauOf = (has: (k: string) => boolean) => (["xanh", "do", "trang", "tat"] as const).find((k) => has(k)) ?? "tim";
const TOC = ["#1A1418", "#D8B868", "#1A1418", "#8A5A3A", "#2A1C1E", "#C87A4A", "#1A1418", "#6A4A34", "#3A2A24", "#1A1418"];
const AO = ["#4A6A8A", "#C8587A", "#5AA08E", "#E8A84A", "#5E62A0", "#8A8A5A", "#D8784A", "#3A4A5A", "#7A5A8A", "#C8C2B4"];

/** tấm phông sau sân khấu: gốc = giữa đáy, rộng 600 */
const Phong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><R x={-300} y={-470} w={600} h={470} f="#5A0E1E" k={10} /><R x={-276} y={-446} w={552} h={422} f="none" s={KIM} k={5} />{vach(4).map((_, i) => <path key={i} d={`M-276 ${-80 + i * 18} q34 -24 69 0 t69 0 t69 0 t69 0 t69 0 t69 0 t69 0 t69 0`} stroke={i % 2 ? "#E8E8F0" : "#9AC8E0"} strokeWidth={5} fill="none" opacity={0.7} />)}
  <Chu x={0} y={-330} s={92} c={KIM} a="middle" b={800} w={500}>ĐÊM TỨ PHỦ</Chu><Chu x={0} y={-250} s={40} c="#FFE8C0" a="middle" b={700} w={420}>HẦU ĐỒNG THẬT · THÁNH NHẬP THẬT</Chu><circle cx={0} cy={-170} r={34} fill="none" stroke={KIM} strokeWidth={5} /><path d="M-24 -170 H24 M0 -194 V-146" stroke={KIM} strokeWidth={4} /></g>;
/** sàn sân khấu nhìn từ trước: mép sau yb, mép trước yf */
const San: React.FC<{ yb: number; yf: number; g: Gio; mau: string }> = ({ yb, yf, g, mau }) => { const sang = g === "ngay" ? ["#9A6A4A", "#7A4E36"] : ["#5A3022", "#3E2018"], hl = mau === "xanh" ? "#3AD0E8" : mau === "do" ? "#FF3A3A" : mau === "trang" ? "#E8F0FF" : mau === "tat" ? "#3A3A4A" : "#B85AF0"; return <g><path d={`M-120 ${yb} H1200 L1400 ${yf} H-320Z`} fill={sang[0]} stroke={LN} strokeWidth={9} />{vach(13).map((_, i) => { const t = i / 12; return <path key={i} d={`M${-120 + t * 1320} ${yb} L${-320 + t * 1720} ${yf}`} stroke={sang[1]} strokeWidth={5} />; })}{g !== "ngay" && <ellipse cx={540} cy={(yb + yf) / 2 + 30} rx={460} ry={(yf - yb) * 0.4} fill={hl} opacity={mau === "tat" ? 0.08 : 0.22} />}<path d={`M-320 ${yf} H1400 V${yf + 90} H-320Z`} fill="#141018" stroke={LN} strokeWidth={8} />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 180} ${yf + 4} v84`} stroke="#2A2230" strokeWidth={6} />)}</g>; };

/* ---------- Nhìn từ ghế khách ---------- */
const CSan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), mau = g === "ngay" ? "tat" : mauOf(has), dem = g !== "ngay";
  return <g><g transform={has("gan") ? "translate(540 1100) scale(1.3) translate(-540 -1100)" : undefined}>
    <Troi g={g} y={980} />{dem && <Trang x={has("ram") ? 760 : 820} y={250} r={has("ram") ? 96 : 70} />}<NuiDa g={g} y={930} /><Song g={g} y={930} y1={1120} tx={dem ? 800 : undefined} />
    {has("ben") && <g><Do x={990} y={1080} s={0.34} den lat><Ng who="sen" x={-330} y={-30} size={300} p="sit" seed={3} flip /></Do></g>}
    <Phong x={540} y={1050} s={has("ram") ? 0.92 : 1} /><San yb={1040} yf={1420} g={g} mau={mau} /><Gian x0={60} x1={1020} y={1060} yt={330} />
    {[200, 380, 700, 880].map((x, i) => <DenPar key={i} x={x} y={370} x2={540 + (i - 1.5) * 140} y2={1250} mau={mau === "tim" ? (i % 2 ? "tim" : "vang") : mau} i={i} />)}
    <LoaDung x={150} y={1330} s={0.72} tat={mau === "tat"} /><LoaDung x={930} y={1330} s={0.72} tat={mau === "tat"} />
    {has("doGo") && <DoGoDan x={300} y={1300} s={0.7} />}{has("cheoSan") && <g><MaiCheo x={470} y={1330} r={-80} s={0.7} c="#F4F4F0" /><MaiCheo x={600} y={1350} r={-100} s={0.7} c="#F4F4F0" /></g>}
    {has("mai") && <Ng who="mai" x={540} y={1300} size={520} e="determined" seed={2} />}
    {has("thuyen") && [[220, 1424, -6], [420, 1430, 4], [660, 1430, -3], [860, 1424, 6]].map(([x, y, r], i) => <ThuyenGiay key={i} x={x} y={y} s={0.7} r={r} tien={has("tien")} />)}
    {has("khoi") && <KhoiLanh y={1360} c={mau === "do" ? "#FFC8D0" : "#DDE8FF"} />}
    {has("khach") && <g>{[[1600, 0.95, 9], [1760, 1.15, 8], [1930, 1.4, 6]].map(([y, s, n], k) => <g key={k}>{vach(n).map((_, i) => { const j = i + k * 3; return <Khach key={i} x={(i + (k % 2) * 0.5) * (1200 / n) - 40} y={y} s={s} toc={k < 2 ? TOC[(j * 3) % 10] : TOC[j % 10]} ao={AO[j % 10]} dt={has("dt") && r01(j, 4) > 0.55} i={j} />; })}</g>)}</g>}
    {has("ghe") && [[1560, 0.9], [1720, 1.1], [1900, 1.35]].map(([y, s], k) => <g key={k}>{vach(8).map((_, i) => <GheDo key={i} x={i * 150 + (k % 2) * 70} y={y} s={s} c={["#C8303A", "#3A7AC8"][(i + k) % 2]} />)}</g>)}
  </g>{dem && <Oi k={0.45} />}{mau === "do" && <rect x={-300} y={-300} width={1680} height={2600} fill="#FF1A2A" opacity={0.08} />}</g>;
};

/* ---------- Toàn cảnh từ sau lưng khách ---------- */
const CToan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), mau = mauOf(has), f = useCurrentFrame(), dung = has("dung");
  return <g><Troi g="dem" y={560} /><Trang x={has("ram") ? 300 : 840} y={has("ram") ? 220 : 190} r={has("ram") ? 90 : 56} /><NuiDa g="dem" y={540} s={0.7} /><Song g="dem" y={540} y1={720} tx={has("ram") ? 300 : 840} n={10} />
    <g transform="translate(540 700) scale(0.36) translate(-540 -1420)"><Phong x={540} y={1050} /><San yb={1040} yf={1420} g="dem" mau={mau} /><Gian x0={60} x1={1020} y={1060} yt={330} />{[200, 380, 700, 880].map((x, i) => <DenPar key={i} x={x} y={370} x2={540 + (i - 1.5) * 120} y2={1250} mau={mau === "tim" ? (i % 2 ? "tim" : "vang") : mau} i={i} />)}{!has("vang") && <Ng who={has("phu") ? "maiPhu" : "mai"} x={540} y={1300} size={480} p={has("phu") ? "kneel" : "idle"} seed={2} />}</g>
    {/* hàng ghế, khách quay lưng: xa nhỏ, gần to */}
    {vach(9).map((_, k) => { const t = k / 8, y = 780 + Math.pow(t, 1.35) * 1120, s = 0.32 + t * 1.15, n = Math.round(22 - t * 15); return <g key={k}>{vach(n).map((_, i) => { const j = i * 7 + k * 13; return <Khach key={i} x={(i + (k % 2) * 0.5) * (1180 / n) - 50} y={y + (dung ? -40 * s : 0)} s={s} toc={TOC[j % 10]} ao={AO[(j * 3) % 10]} dt={!has("tat") && !dung && r01(j, 2) > (has("dt") ? 0.35 : 0.7)} dung={dung} i={j} />; })}</g>; })}
    {has("live") && <MayLive x={930} y={1560} s={1.05} lat />}
    {mau === "do" && <rect x={-300} y={-300} width={1680} height={2600} fill="#FF1A2A" opacity={0.07} />}{has("tat") && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0E20" opacity={0.25 + 0.03 * Math.sin(f / 20)} />}<Oi k={0.5} /></g>;
};

/* ---------- Nhìn ngược từ phía sông: diễn viên quay mặt ra sông, khách ở sau lưng cô ---------- */
const CNguoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), mau = mauOf(has);
  return <g><Troi g="dem" y={700} /><NuiDa g="dem" y={640} s={0.6} dx={200} />
    {/* khán đài: hàng mặt người hướng về sân khấu */}<rect x={-300} y={620} width={1680} height={560} fill="#1A1630" stroke={LN} strokeWidth={8} />
    {vach(6).map((_, k) => { const y = 690 + k * 80, s = 0.5 + k * 0.1, n = 16 - k; return <g key={k}>{vach(n).map((_, i) => { const j = i * 5 + k * 11, x = (i + (k % 2) * 0.5) * (1200 / n) - 50; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 70 Q-60 0 0 -6 Q60 0 60 70Z" fill={AO[j % 10]} stroke={LN} strokeWidth={6} opacity={0.85} /><ellipse cy={-44} rx={32} ry={38} fill={["#E8C0A0", "#F2D6C4", "#D8A880"][j % 3]} stroke={LN} strokeWidth={6} /><path d="M-32 -50 Q-30 -86 0 -84 Q30 -86 32 -50 Q16 -66 0 -64 Q-16 -66 -32 -50Z" fill={TOC[j % 10]} />{r01(j, 3) > 0.6 && <DtGio x={36} y={-20} s={0.7} />}</g>; })}</g>; })}
    <Gian x0={40} x1={1040} y={1300} yt={240} /><DenPar x={250} y={280} x2={300} y2={1240} mau={mau === "tim" ? "vang" : mau} /><DenPar x={830} y={280} x2={780} y2={1240} mau={mau === "tim" ? "tim" : mau} i={2} />
    {/* sàn sân khấu nhìn từ sau */}<path d="M-320 1180 H1400 V2300 H-320Z" fill="#5A3022" stroke={LN} strokeWidth={9} />{vach(12).map((_, i) => <path key={i} d={`M${-200 + i * 120} 1180 L${-700 + i * 220} 2300`} stroke="#3E2018" strokeWidth={6} />)}
    <LoaDung x={60} y={1330} s={0.8} tat={mau === "tat"} /><LoaDung x={1020} y={1330} s={0.8} tat={mau === "tat"} />
    {has("ben") && <Quang x={1080} y={1500} r={520} k={1.1} c="#FFB860" />}<Oi k={0.45} /></g>;
};

/* ---------- Bàn âm thanh ---------- */
const BanTron: React.FC<{ tat?: boolean }> = ({ tat }) => { const f = useCurrentFrame(); return <g strokeLinejoin="round"><P d="M500 1360 H1300 V2300 H420Z" f="#2A2630" w={10} /><P d="M520 1360 L470 1480 H1300 V1360Z" f="#1A1A22" w={8} />
  {vach(10).map((_, i) => { const x = 520 + i * 62, h = tat ? 6 : 10 + Math.abs(Math.sin(f / 4 + i)) * 40; return <g key={i}><path d={`M${x} 1500 V1700`} stroke="#0A0A10" strokeWidth={8} /><R x={x - 16} y={1560 + (i % 3) * 30} w={32} h={20} f="#C8CCD4" k={4} r={3} /><R x={x - 8} y={1404 + 50 - h} w={16} h={h} f={i < 7 ? "#3AF06A" : "#FFC83A"} k={0} /><circle cx={x} cy={1740} r={12} fill="#4A4A5A" stroke={LN} strokeWidth={3} /><circle cx={x} cy={1790} r={12} fill="#4A4A5A" stroke={LN} strokeWidth={3} /></g>; })}
  {/* laptop phát nhạc thu sẵn */}<g transform="translate(1080 1360)"><P d="M-130 0 L-110 -200 H130 L150 0Z" f="#3A3A44" w={7} /><rect x={-104} y={-186} width={226} height={170} fill={tat ? "#1A2030" : "#2A4A7A"} /><Chu x={-90} y={-150} s={20} c="#E8ECF4" b={700}>nhac-co-bo.mp3</Chu><rect x={-90} y={-120} width={190} height={14} fill="#1A2A44" /><rect x={-90} y={-120} width={tat ? 120 : 120 + (f % 60)} height={14} fill="#5AC8F0" /></g></g>; };
const CBan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), mau = mauOf(has), bet = has("bet");
  return <g><Troi g="dem" y={760} /><Trang x={has("ram") ? 220 : 860} y={200} r={64} /><NuiDa g="dem" y={720} s={0.75} /><Song g="dem" y={720} y1={900} tx={has("ram") ? 220 : 860} n={8} />
    <g transform="translate(560 1010) scale(0.55) translate(-540 -1420)"><Phong x={540} y={1050} /><San yb={1040} yf={1420} g="dem" mau={mau} /><Gian x0={60} x1={1020} y={1060} yt={330} />{[200, 380, 700, 880].map((x, i) => <DenPar key={i} x={x} y={370} x2={540 + (i - 1.5) * 120} y2={1250} mau={mau === "tim" ? (i % 2 ? "tim" : "vang") : mau} i={i} />)}{!bet && <Ng who="mai" x={540} y={1300} size={520} e="determined" seed={2} />}{bet && <g><MaiCheo x={470} y={1330} r={-80} s={0.7} c="#F4F4F0" /><MaiCheo x={600} y={1350} r={-100} s={0.7} c="#F4F4F0" /></g>}</g>
    {vach(3).map((_, k) => <g key={k}>{vach(12 - k * 2).map((_, i) => { const j = i * 3 + k * 7; return bet && r01(j, 6) > 0.4 ? null : <Khach key={i} x={(i + (k % 2) * 0.5) * (1200 / (12 - k * 2)) - 50} y={1110 + k * 110} s={0.55 + k * 0.2} toc={TOC[j % 10]} ao={AO[(j * 3) % 10]} dt={!has("tat") && !bet && r01(j, 2) > 0.6} i={j} />; })}</g>)}
    <BanTron tat={has("tat") || bet} />{has("micBan") && <Mic x={760} y={1500} r={-70} s={0.9} />}
    {bet && <g><Ng who="tung" x={280} y={1840} size={760} p="sit" e="sad" seed={5} them={{ prop: "tap:hauDongGiayVo" }} /></g>}
    {mau === "do" && <rect x={-300} y={-300} width={1680} height={2600} fill="#FF1A2A" opacity={0.06} />}<Oi k={0.45} /></g>;
};

/* ---------- Bến sau sân khấu (đêm) ---------- */
const CBenSan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), len = has("len"), om = has("om");
  return <g><g transform={has("gan") ? "translate(600 1450) scale(1.4) translate(-600 -1450)" : undefined}>
    <Troi g="dem" y={900} /><Trang x={760} y={230} r={80} /><NuiDa g="dem" y={860} s={0.85} dx={-100} /><Song g="dem" y={860} tx={760} />
    {/* lưng sân khấu bên trái: vách phông, đèn hắt, bậc gỗ xuống bến */}<P d="M-300 300 H260 V1240 H-300Z" f="#1E1626" w={9} /><Quang x={120} y={700} r={500} k={0.9} c={has("xanh") ? "#3AD0E8" : "#B85AF0"} /><Gian x0={-60} x1={240} y={1240} yt={280} />
    {vach(6).map((_, i) => <P key={i} d={`M${-40 + i * 50} ${1240 + i * 32} H${230 + i * 50} V${1272 + i * 32} H${-40 + i * 50}Z`} f="#6A4630" w={6} />)}
    <P d="M-300 1430 H520 L540 1470 H-300Z" f="#7A5236" w={8} />{[60, 300, 500].map((a) => <path key={a} d={`M${a} 1470 V1620`} stroke={LN} strokeWidth={14} />)}
    <Do x={520} y={1560} s={1.05} den>
      {!len && !om && <Ng who="sen" x={330} y={-30} size={340} p="sit" seed={3} flip />}
      {len && <g><Ng who="sen" x={-250} y={-30} size={330} p="sit" seed={3} /><Ng who="mai" x={300} y={-40} size={460} e="neutral" seed={2} flip /></g>}
      {om && <g><Ng who="sen" x={60} y={-30} size={350} p="sit" seed={3} e="sad" /><Ng who="maiKhongKhan" x={140} y={-10} size={330} p="sit" seed={2} e="cry" flip r={-24} /><path d="M-120 -70 q40 -14 80 2 q30 16 0 24 q-50 4 -80 -26Z" fill="#FFFFFF" stroke={LN} strokeWidth={4} /></g>}
    </Do>
    {!len && !om && <MaiCheo x={930} y={1340} r={24} s={0.85} />}
  </g><Oi k={0.45} /></g>;
};

export const SAN_BG: Record<string, BgTap> = {
  hauDongSan: { label: "Sân khấu nổi bên sông nhìn từ ghế khách: phông ĐÊM TỨ PHỦ, giàn đèn, loa, núi đá vôi, trăng. Diễn viên đứng y≈1380 (size 800–950)", outdoor: true, variants: tach({ "dem": "đêm (bắt buộc ghi, không ghi là ban ngày tập)", "xanh/do/trang/tat": "màu đèn", "tim": "đèn tím vàng (mặc định)", "khach": "ba hàng khách quay lưng sát ống kính (dt: giơ điện thoại)", "ghe": "ghế nhựa trống (buổi tập)", "doGo": "đò gỗ dán", "thuyen": "thuyền giấy mép sân khấu", "tien": "thuyền giấy có tiền", "dt": "khách giơ điện thoại", "khoi": "khói lạnh", "mai": "Mai Anh áo trắng đứng im giữa sân khấu (vẽ sẵn)", "cheoSan": "đôi chèo nhựa buông dưới sàn", "ben": "con đò đèn bão nhỏ bên phải", "ram": "trăng rằm to", "gan": "phóng gần" }), render: (v) => <CSan variant={v} /> },
  hauDongToan: { label: "Toàn cảnh sáu trăm khách từ sau lưng, điện thoại giơ lên, sân khấu xa; live: máy quay livestream đèn đỏ bên phải", outdoor: true, variants: tach({ "xanh/do/trang/tat/tim": "đèn", "dt": "nhiều điện thoại hơn", "dung": "cả bãi đứng dậy, hạ điện thoại", "live": "máy quay livestream", "ram": "trăng rằm to bên trái", "phu": "Mai Anh trùm khăn đỏ quỳ", "vang": "sân khấu không người" }), render: (v) => <CToan variant={v} /> },
  hauDongNguoc: { label: "Nhìn ngược từ phía sông: sàn sân khấu, sau lưng diễn viên là khán đài kín mặt người. Diễn viên đứng y≈1600 quay mặt ra sông", outdoor: true, variants: tach({ "ben": "ánh đèn bão hắt từ phải (con đò)", "xanh/do/trang/tat": "đèn" }), render: (v) => <CNguoc variant={v} /> },
  hauDongBan: { label: "Bàn âm thanh tiền cảnh phải (cần gạt, laptop nhạc thu sẵn), sân khấu xa có Mai Anh. Người đứng trái x≈0.3", outdoor: true, variants: tach({ "xanh/do/trang/tat": "đèn", "micBan": "micro đặt trên bàn", "bet": "anh Tùng Bách ngồi bệt cạnh bàn, khách về gần hết", "ram": "trăng bên trái" }), render: (v) => <CBan variant={v} /> },
  hauDongBenSan: { label: "Bến gỗ sau sân khấu đêm rằm: bậc gỗ xuống bến, con đò đèn bão, bà Sen ngồi đuôi đò", outdoor: true, variants: tach({ "len": "Cô (Mai Anh áo trắng) đứng đuôi đò, bà Sen lùi lên mũi", "om": "Mai Anh gục vào lòng bà Sen, khăn vành rơi", "xanh": "ánh đèn xanh", "gan": "phóng gần con đò" }), render: (v) => <CBenSan variant={v} /> },
};
