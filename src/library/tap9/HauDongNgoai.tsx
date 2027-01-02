import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, DaiToi, DenPar, Do, Gian, Khach, KIM, LN, MaiCheo, Ng, NuiDa, Oi, P, Quang, R, r01, Song, Suong, Trang, Troi, TuiLoc, useHas, vach } from "./HauDongChung";
import { tach } from "./HauDongChung";

/* NGOÀI: bến đò làng (hauDongBen), giữa sông (hauDongSong), quầy vé (hauDongQuay), giàn phông ban ngày (hauDongPhong). */
const BUI: Record<string, string[]> = { ngay: ["#4E8A4A", "#3A6E3A"], chieu: ["#7A7A4A", "#5A5A3A"], dem: ["#14223A", "#0E182A"], som: ["#7A8A84", "#5E6E6A"] };
/** bụi tre: gốc = chân */
const Tre: React.FC<{ x: number; y: number; s?: number; g: string }> = ({ x, y, s = 1, g }) => { const f = useCurrentFrame(), c = BUI[g] ?? BUI.ngay; return <g transform={`translate(${x} ${y}) scale(${s})`}>{vach(7).map((_, i) => { const a = -60 + i * 20, l = Math.sin(f / 26 + i) * 8; return <g key={i}><path d={`M${a} 0 Q${a + (i - 3) * 30 + l} -500 ${a + (i - 3) * 90 + l} -900`} stroke={LN} strokeWidth={14} fill="none" /><path d={`M${a} 0 Q${a + (i - 3) * 30 + l} -500 ${a + (i - 3) * 90 + l} -900`} stroke={c[1]} strokeWidth={7} fill="none" />{vach(5).map((_, k) => <ellipse key={k} cx={a + (i - 3) * (20 + k * 16) + l} cy={-300 - k * 130} rx={60} ry={14} fill={c[k % 2]} transform={`rotate(${(i - 3) * 12} ${a + (i - 3) * (20 + k * 16)} ${-300 - k * 130})`} />)}</g>; })}</g>; };
/** bậc đá xuống bến */
const BacDa: React.FC<{ g: string }> = ({ g }) => { const c = g === "dem" ? ["#3A3E50", "#2A2E40"] : g === "som" ? ["#A8A0A8", "#8A8290"] : ["#B8AA90", "#968A70"]; return <g>{vach(6).map((_, i) => <P key={i} d={`M-300 ${1220 + i * 70} H${460 - i * 30} L${480 - i * 30} ${1260 + i * 70} H-300Z`} f={c[i % 2]} w={7} />)}</g>; };
/** nhà bà Sen trên bờ: mái ngói, hiên, cột */
const NhaBen: React.FC<{ x: number; y: number; s?: number; g: string }> = ({ x, y, s = 1, g }) => { const toi = g === "dem"; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><R x={-260} y={-300} w={520} h={300} f={toi ? "#3A3436" : "#D8C8A8"} k={9} /><R x={-80} y={-220} w={160} h={220} f={toi ? "#FFC878" : "#5A3A2A"} k={7} />{toi && <Quang x={0} y={-120} r={260} k={0.9} c="#FFB860" />}<P d="M-320 -290 L0 -470 L320 -290Z" f={toi ? "#4A2A26" : "#A8482E"} w={10} />{vach(6).map((_, i) => <path key={i} d={`M${-260 + i * 104} -300 L${-40 + i * 16} -440`} stroke={toi ? "#3A201E" : "#8A3420"} strokeWidth={5} />)}</g>; };

/* ---------- Bến đò làng ---------- */
const CBen: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = has("som") ? "som" : has("dem") ? "dem" : has("chieu") ? "chieu" : "ngay", f = useCurrentFrame(), som = g === "som";
  return <g><g transform={has("gan") ? `translate(${has("ga") ? 800 : 640} 1400) scale(1.45) translate(${has("ga") ? -800 : -640} -1400)` : undefined}>
    <Troi g={g} y={1000} />{g === "dem" && <Trang x={800} y={240} />}{som && <g><Quang x={820} y={820} r={500} k={0.8} c="#FFC890" /><circle cx={820} cy={840} r={60} fill="#FFE8C0" /></g>}{g === "chieu" && <Quang x={860} y={700} r={600} k={0.8} c="#FFB070" />}
    <NuiDa g={g} y={980} s={1.15} dx={60} /><Song g={g} y={980} tx={g === "dem" ? 800 : 820} />{som && <Suong y={980} o={0.7} />}
    {/* bên kia sông: giàn đèn sân khấu đang dựng */}{(has("chieu") || has("bkia")) && <g transform="translate(860 1000) scale(0.22)"><Gian x0={-400} x1={400} y={0} yt={-900} mau="#C8CCD4" /></g>}
    <NhaBen x={140} y={1060} s={0.55} g={g} /><Tre x={-60} y={1210} s={0.9} g={g} /><BacDa g={g} />
    <Do x={has("chieu") ? 620 : 600} y={1480} s={0.95} den={!som}>
      {has("chieu") && <Ng who="senNon" x={330} y={-30} size={360} p="sit" seed={3} flip />}
      {som && <g><Ng who="sen" x={-270} y={-30} size={350} p="sit" seed={3} e="happy" /><Ng who="maiTap" x={310} y={-30} size={380} p="sit" seed={2} flip e="neutral" /></g>}
    </Do>
    {(has("chieu") || som) && <MaiCheo x={has("chieu") ? 920 : 900} y={1290} r={22 + Math.sin(f / 14) * 6} s={0.75} />}
    </g>{g === "dem" && <Oi k={0.45} />}{som && <Suong y={1500} o={0.35} />}{has("ga") && <DaiToi y={260} h={980} k={0.92} />}</g>;
};

/* ---------- Giữa sông, đò nhìn ngang ---------- */
const CSong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = has("dem") ? "dem" : "chieu", f = useCurrentFrame(), dem = g === "dem";
  if (has("trong")) return <g><Troi g={g} y={1000} />{dem && <Trang x={760} y={330} r={74} />}{!dem && <Quang x={800} y={760} r={600} k={0.7} c="#FFB070" />}<NuiDa g={g} y={980} s={1.1} /><Song g={g} y={980} tx={780} />
    {/* lòng đò nhìn từ mũi: ván sàn, hai mạn chụm về đuôi */}<P d="M-300 2200 L300 1260 H780 L1380 2200Z" f="#4A3426" w={10} />{vach(7).map((_, i) => <path key={i} d={`M${-100 + i * 200} 2200 L${360 + i * 60} 1300`} stroke="#3A2618" strokeWidth={6} />)}<P d="M-300 1900 L300 1240 H330 L-300 2000Z" f="#2E5A48" w={9} /><P d="M1380 1900 L780 1240 H750 L1380 2000Z" f="#2E5A48" w={9} />{dem && <g><path d="M190 1700 V1180" stroke={LN} strokeWidth={14} /><path d="M190 1700 V1180" stroke="#8A6A40" strokeWidth={7} /><DenBaoT x={230} y={1190} /></g>}<MaiCheo x={900} y={1180} r={-150} s={0.8} />
    {dem && <Oi k={0.4} />}</g>;
  return <g><Troi g={g} y={900} />{dem && <Trang x={330} y={230} r={84} />}{!dem && <Quang x={860} y={700} r={600} k={0.8} c="#FFB070" />}<NuiDa g={g} y={860} s={0.9} />
    {/* bờ bên kia: sân khấu */}<g transform="translate(820 900) scale(0.3)">{dem ? <g><Quang x={0} y={-400} r={900} k={1} c="#B85AF0" /><Gian x0={-400} x1={400} y={0} yt={-900} /><DenPar x={-200} y={-860} x2={-100} y2={-60} mau="vang" /><DenPar x={200} y={-860} x2={100} y2={-60} mau="tim" i={2} /><rect x={-500} y={-30} width={1000} height={60} fill="#3E2018" />{vach(20).map((_, i) => <path key={i} d={`M${-900 + i * 90} 110 v-110`} stroke="#0E0A18" strokeWidth={50} strokeLinecap="round" />)}</g> : <g><Gian x0={-400} x1={400} y={0} yt={-900} mau="#C8CCD4" />{[-260, 180].map((a, i) => <g key={a}><path d={`M${a} 0 v-180`} stroke="#2A2A34" strokeWidth={40} /><circle cx={a} cy={-210} r={34} fill="#2A2A34" /><path d={`M${a - 40} -150 l-40 -80`} stroke="#2A2A34" strokeWidth={22} /></g>)}</g>}</g>
    <Song g={g} y={880} tx={dem ? 330 : 860} />
    <Do x={540} y={1440} s={1.12} den lac={1.2}>
      {!dem && <g><Ng who="baMen" x={-260} y={-30} size={330} p="sit" seed={1} /><Ng who="toi" x={-120} y={-30} size={320} p="sit" seed={4} /><Ng who="senNon" x={330} y={-30} size={350} p="sit" seed={3} flip /></g>}
      {dem && <g><Ng who="sen" x={-260} y={-30} size={330} p="sit" seed={3} /><Ng who="mai" x={320} y={-30} size={370} p="sit" seed={2} flip e="neutral" /></g>}
    </Do>
    <MaiCheo x={980} y={1240} r={18 + Math.sin(f / 14) * 8} s={0.95} />
    {/* vệt nước sau đuôi đò */}{vach(4).map((_, i) => <path key={i} d={`M${1080 + i * 50 + (f * 2) % 60} ${1440 + i * 14} q30 -10 60 0`} stroke={dem ? "#7A84C8" : "#FFE8C8"} strokeWidth={6} fill="none" opacity={0.6 - i * 0.12} />)}
    {dem && <Oi k={0.4} />}</g>;
};
const DenBaoT: React.FC<{ x: number; y: number }> = ({ x, y }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 18) * 4})`}><Quang x={0} y={60} r={420} k={1.3} c="#FFC060" /><path d="M-26 10 H26 L34 30 H-34Z" fill="#3E5A6E" stroke={LN} strokeWidth={5} /><path d="M-28 30 Q-44 70 -28 110 H28 Q44 70 28 30Z" fill="#FFF0C0" stroke={LN} strokeWidth={5} /><path d="M0 100 Q-14 76 0 50 Q14 76 0 100Z" fill="#F47A1E" /><path d="M-34 110 H34 V126 H-34Z" fill="#3E5A6E" stroke={LN} strokeWidth={5} /></g>; };

/* ---------- Quầy vé ---------- */
const CQuay: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), bay = has("bay"), f = useCurrentFrame();
  return <g><Troi g="dem" y={900} /><NuiDa g="dem" y={860} s={0.8} />
    {/* phông lớn trên giàn */}<Gian x0={60} x1={1020} y={1160} yt={200} /><R x={110} y={240} w={860} h={560} f="#9E1A26" k={10} /><R x={134} y={264} w={812} h={512} f="none" s={KIM} k={6} />{vach(3).map((_, i) => <path key={i} d={`M134 ${700 + i * 22} q50 -30 101 0 t101 0 t101 0 t101 0 t101 0 t101 0 t101 0 t101 0`} stroke={i % 2 ? "#F0F0F8" : "#9AC8E0"} strokeWidth={6} fill="none" opacity={0.7} />)}
    <Chu x={540} y={400} s={120} c={KIM} a="middle" b={800} w={760}>ĐÊM TỨ PHỦ</Chu><Chu x={540} y={510} s={64} c="#FFFFFF" a="middle" b={800} w={600}>HẦU ĐỒNG THẬT</Chu><Chu x={540} y={600} s={64} c="#FFE070" a="middle" b={800} w={640}>THÁNH NHẬP THẬT</Chu>
    {/* dây đèn */}<path d="M-100 860 Q540 980 1180 860" stroke={LN} strokeWidth={5} fill="none" />{vach(14).map((_, i) => { const t = (i + 0.5) / 14, x = -100 + t * 1280, y = 860 + 4 * t * (1 - t) * 120; return <g key={i}><circle cx={x} cy={y + 14} r={22} fill="#FFD27A" opacity={0.3 + 0.2 * Math.sin(f / 6 + i)} /><circle cx={x} cy={y + 14} r={9} fill="#FFE8A8" stroke={LN} strokeWidth={3} /></g>; })}
    <rect x={-300} y={1160} width={1680} height={1200} fill="#2A2232" stroke={LN} strokeWidth={8} />
    {/* chị Nụ sau quầy (vẽ sẵn) */}<Ng who={bay ? "nu" : "nu"} x={760} y={1560} size={620} p={bay ? "point" : "hold"} seed={4} e="neutral" />
    <P d="M440 1320 H1200 V1620 H420Z" f="#C8202A" w={9} /><P d="M440 1320 H1200 V1360 H440Z" f="#E8B84A" w={6} /><Chu x={820} y={1480} s={52} c={KIM} a="middle" b={800} w={460}>VÉ 350.000đ</Chu><Chu x={820} y={1560} s={30} c="#FFE8C8" a="middle" b={700}>Hầu đồng · Hát văn · Múa Cô</Chu>
    {!bay && <g>{vach(9).map((_, i) => <TuiLoc key={i} x={520 + (i % 5) * 46 + Math.floor(i / 5) * 22} y={1320 - Math.floor(i / 5) * 40} s={0.7} />)}<ellipse cx={600} cy={1322} rx={130} ry={20} fill="#C89A4A" stroke={LN} strokeWidth={5} /></g>}
    {bay && <g><g transform="translate(560 1310) rotate(-4)"><R x={-120} y={-40} w={240} h={40} f="#F4F0E4" k={5} /><path d="M-100 -26 h180 M-100 -14 h140" stroke="#3A3A44" strokeWidth={4} /></g><g transform="translate(960 1300) rotate(5)"><R x={-90} y={-40} w={180} h={40} f="#E8D8A8" k={5} /><path d="M0 -40 v40" stroke={LN} strokeWidth={4} /></g>
      {vach(7).map((_, i) => <Khach key={i} x={-40 + i * 190} y={1820 + (i % 2) * 40} s={1.3} toc={["#1A1418", "#D8B868", "#8A5A3A", "#1A1418", "#C87A4A", "#2A1C1E", "#6A4A34"][i]} ao={["#4A6A8A", "#C8587A", "#5AA08E", "#E8A84A", "#5E62A0", "#8A8A5A", "#D8784A"][i]} dt i={i} />)}</g>}
    {/* bảng giá đứng bên trái quầy */}<g transform="translate(270 1340)"><path d="M-60 0 L-80 300 M60 0 L80 300" stroke={LN} strokeWidth={12} /><R x={-150} y={-300} w={300} h={320} f="#FFF4DC" k={8} r={8} /><Chu x={0} y={-250} s={30} c="#9E1A26" a="middle" b={800} w={250}>BẢNG GIÁ LỘC</Chu><Chu x={-130} y={-190} s={26} c="#2A2230" b={700} w={260}>Lộc Cô: 200.000đ</Chu><Chu x={-130} y={-140} s={26} c="#2A2230" b={700} w={260}>Xin Cô gọi tên: 500.000đ</Chu>
      <R x={-50} y={-110} w={100} h={100} f="#FFFFFF" k={4} />{vach(36).map((_, i) => r01(i, 7) > 0.5 ? <rect key={i} x={-44 + (i % 6) * 15} y={-104 + Math.floor(i / 6) * 15} width={14} height={14} fill="#1A1A20" /> : null)}<Chu x={0} y={6} s={18} c="#5A5060" a="middle" b={600}>quét mã chuyển khoản</Chu></g>
    <Oi k={0.4} /></g>;
};

/* ---------- Giàn phông ban ngày ---------- */
const CPhong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), go = has("go");
  return <g transform={has("gan") ? "translate(540 600) scale(1.5) translate(-540 -600)" : undefined}><Troi g="ngay" y={1000} /><NuiDa g="ngay" y={960} s={1.05} dx={has("song") ? 200 : 0} />
    {has("song") && <g><Song g="ngay" y={960} y1={1250} tx={900} /><g transform="translate(860 1000) scale(0.4)"><Do x={0} y={0} s={0.6} /><Do x={300} y={60} s={0.6} den /></g><P d="M700 1010 H1100 L1120 1030 H700Z" f="#B8AA90" w={5} /></g>}
    <rect x={-300} y={has("song") ? 1240 : 960} width={1680} height={1300} fill="#C8B490" stroke={LN} strokeWidth={9} />{vach(14).map((_, i) => <path key={i} d={`M${r01(i, 1) * 1140 - 30} ${1280 + r01(i, 2) * 560} q30 -10 60 0`} stroke="#A8946E" strokeWidth={8} fill="none" />)}
    <g transform={has("song") ? "translate(-170 0)" : undefined}><Gian x0={120} x1={960} y={1300} yt={260} mau="#C8CCD4" />
    {!go && <g><R x={170} y={330} w={740} h={520} f="#F4E8C0" k={10} /><R x={190} y={350} w={700} h={480} f="none" s="#9E1A26" k={6} /><Chu x={540} y={460} s={80} c="#9E1A26" a="middle" b={800} w={640}>RẰM THÁNG CHẠP</Chu><Chu x={540} y={590} s={120} c="#1E2A6A" a="middle" b={800} w={420}>600 VÉ</Chu><Chu x={540} y={690} s={56} c="#9E1A26" a="middle" b={800} w={620}>ĐÒ LỘC CÙNG CÔ</Chu><Chu x={540} y={780} s={64} c="#C87A10" a="middle" b={800} w={460}>2.000.000đ</Chu>
      {/* thang nhôm */}<g transform="translate(1010 1340) rotate(-4)"><path d="M-50 0 L-20 -760 M50 0 L80 -760" stroke={LN} strokeWidth={14} /><path d="M-50 0 L-20 -760 M50 0 L80 -760" stroke="#C8CCD4" strokeWidth={7} />{vach(9).map((_, i) => <path key={i} d={`M${-48 + i * 3.4} ${-40 - i * 80} H${52 + i * 3.4}`} stroke="#C8CCD4" strokeWidth={8} />)}</g></g>}
    {go && <g><g transform="rotate(14 170 330)"><R x={170} y={330} w={740} h={420} f="#9E1A26" k={10} /><Chu x={540} y={480} s={80} c={KIM} a="middle" b={800} w={600}>ĐÊM TỨ PHỦ</Chu><Chu x={540} y={620} s={70} c="#FFE070" a="middle" b={800} w={620}>THÁNH NHẬP THẬT</Chu></g><path d="M900 340 L960 420" stroke={LN} strokeWidth={6} /></g>}</g>
    {go && <g><R x={420} y={1300} w={460} h={170} f="#E8E2D0" k={8} /><path d="M460 1470 V1620 M840 1470 V1620" stroke={LN} strokeWidth={14} /><R x={470} y={1180} w={360} h={110} f="#FFFFFF" k={6} /><Chu x={650} y={1255} s={44} c="#9E1A26" a="middle" b={800} w={320}>HOÀN TIỀN VÉ</Chu>{[["k1", 380, 1640], ["t1", 250, 1660], ["k4", 130, 1680], ["t3", 10, 1700]].map(([w, x, y], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={520 + i * 20} p={i === 0 ? "hold" : "idle"} seed={i + 2} flip />)}</g>}
    <Quang x={900} y={240} r={500} k={0.4} c="#FFE8A0" /></g>;
};

export const NGOAI_BG: Record<string, BgTap> = {
  hauDongBen: { label: "Bến đò làng dưới chân núi đá vôi: bậc đá, bụi tre, nhà bà Sen, con đò xanh rêu đèn bão. Người đi trên bậc đá trái y≈1500", outdoor: true, variants: tach({ "chieu": "chiều vàng, bà Sen ngồi đuôi đò cầm nón, bên kia sông giàn đèn đang dựng", "som": "sáng sớm sương: Mai Anh chèo chân đuôi đò, bà Sen ngồi mũi", "dem": "đêm trăng", "ga": "dải tối đỡ chữ CANH BA", "gan": "phóng gần con đò" }), render: (v) => <CBen variant={v} /> },
  hauDongSong: { label: "Giữa sông, con đò nhìn ngang to: chiều (bà Sen chèo, bà Mến và tôi ngồi mũi, bờ kia dựng giàn đèn) · đêm (Cô áo trắng chèo chân, bà Sen ngồi mũi, bờ kia sân khấu)", outdoor: true, variants: tach({ "chieu": "chiều", "dem": "đêm rằm", "trong": "trong lòng đò nhìn về đuôi (nền cho người ngồi cận, y≈2050)" }), render: (v) => <CSong variant={v} /> },
  hauDongQuay: { label: "Quầy vé dưới phông đỏ ĐÊM TỨ PHỦ · HẦU ĐỒNG THẬT · THÁNH NHẬP THẬT, chị Nụ sau rổ túi lộc, bảng giá lộc có mã chuyển khoản. Người đứng trái x≈0.2", outdoor: true, variants: tach({ "bay": "chị Nụ bày sổ chi, tờ kịch bản lên quầy, khách giơ điện thoại chụp" }), render: (v) => <CQuay variant={v} /> },
  hauDongPhong: { label: "Ban ngày, giàn phông: băng rôn RẰM THÁNG CHẠP · 600 VÉ · ĐÒ LỘC CÙNG CÔ · 2.000.000đ, thang nhôm", outdoor: true, variants: tach({ "song": "lệch trái, thấy sông và bến đò bên kia (người chỉ sang phải)", "gan": "phóng gần băng rôn", "go": "phông THÁNH NHẬP THẬT gỡ xuống một nửa, bàn HOÀN TIỀN VÉ, khách xếp hàng" }), render: (v) => <CPhong variant={v} /> },
};

