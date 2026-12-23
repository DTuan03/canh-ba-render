import React from "react";
import { useCurrentFrame } from "remotion";
import { useHas } from "../SceneryVotVong";
import type { BgTap } from "./kieu";
import { Ng, Roi, useNoi, useUid, vach } from "./TuongChauNguoi";
import { Chu, Chum, DenTuyp, Ganh, Gach, len, Nen, Oi, Phich, Phu, Quang, r01, Sao, Suong, Thung, Trang } from "./TuongChauChung";

/* NHÀ NHẠN cuối làng: nhà cấp bốn dột mái, tường vôi XÁM bong, cửa gỗ XANH BẠC, hiên đất, CHUM ĐÁ bên trái cửa, dây phơi, bờ ao bên phải, bụi chuối.
 * tuongChauNha ngoài nhà · tuongChauTrong trong nhà (giường bà nội, chõng, bàn phích, cửa sổ chấn song, đèn tuýp) */
const L = "#2B2233";
type Gio = "ngay" | "dem" | "sang" | "chieu";
const TROI: Record<Gio, string[]> = { ngay: ["#9CCFE8", "#D8EDF0", "#F2EED8"], dem: ["#0C1A2C", "#1A3448", "#2E4E5E"], sang: ["#7A8AC0", "#F4B898", "#FCE4B8"], chieu: ["#E89A6A", "#F6C890", "#FCE8C0"] };
const ChuoiCay: React.FC<{ x: number; y: number; s?: number; i?: number; c?: string }> = ({ x, y, s = 1, i = 0, c = "#4A8A3E" }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-20 0 Q-10 -200 -16 -380 H16 Q10 -200 20 0Z" fill="#7A9A5A" stroke={L} strokeWidth={6} />{vach(5).map((_, k) => <path key={k} transform={`rotate(${-70 + k * 35 + Math.sin(f / 20 + i + k) * 4} 0 -380)`} d="M0 -380 Q60 -470 20 -660 Q-40 -500 0 -380Z" fill={k % 2 ? c : "#5EA04A"} stroke={L} strokeWidth={6} />)}</g>; };
/** mặt nhà cấp bốn. gốc = góc dưới trái nền hiên, rộng ~900 */
const NhaCap4: React.FC<{ x: number; y: number; s?: number; toi?: boolean; den?: boolean }> = ({ x, y, s = 1, toi, den }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M0 0 V-460 H900 V0Z" fill={toi ? "#5A6066" : "#B8BCB8"} stroke={L} strokeWidth={9} />{vach(10).map((_, i) => <ellipse key={i} cx={40 + r01(i, 3) * 820} cy={-60 - r01(i, 5) * 360} rx={30 + r01(i, 6) * 60} ry={20 + r01(i, 2) * 30} fill={toi ? "#3E4448" : "#8A8E8A"} opacity={0.6} />)}{vach(4).map((_, i) => <g key={i}>{vach(2).map((_, k) => <rect key={k} x={80 + r01(i, 7) * 700 + k * 26} y={-120 - r01(i, 8) * 280 + k * 22} width={50} height={20} fill="#9A5A44" stroke={L} strokeWidth={2.4} />)}</g>)}
  <path d="M-60 -440 L120 -640 H780 L960 -440Z" fill={toi ? "#5A3A30" : "#9A5A46"} stroke={L} strokeWidth={9} />{vach(20).map((_, i) => <path key={i} d={`M${-30 + i * 50} -446 L${130 + i * 34} -630`} stroke="#6A3A2E" strokeWidth={4} />)}<path d="M380 -600 L440 -560 L420 -510 L360 -540Z" fill="#2A2026" />{/* lỗ dột */}
  <path d="M340 0 V-330 H560 V0Z" fill={den ? "#FFE6A0" : "#2A2420"} stroke={L} strokeWidth={8} />{den && <Quang x={450} y={-160} r={300} k={0.8} c="#FFD080" />}{[340, 560].map((a, i) => <path key={a} d={`M${a} 0 V-330 L${a + (i ? 60 : -60)} -310 V20Z`} fill="#5E8A8E" stroke={L} strokeWidth={7} />)}
  <path d="M640 -200 H820 V-340 H640Z" fill={den ? "#F0D890" : "#1E1A1A"} stroke={L} strokeWidth={7} />{vach(5).map((_, i) => <path key={i} d={`M${660 + i * 34} -340 V-200`} stroke="#5E8A8E" strokeWidth={8} />)}
  <path d="M-40 0 H940 V40 H-40Z" fill="#8A7A66" stroke={L} strokeWidth={7} />
</g>;
const Ngoai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid() + "ga";
  const gio: Gio = has("dem") ? "dem" : has("sang") ? "sang" : has("chieu") ? "chieu" : "ngay";
  const phoi = has("phoi"), nho = has("nho"), hien = has("hien"), chum = has("chum"), con = has("con"), xa = has("xa"), ao = has("ao");
  const tr = chum ? "translate(-260 -760) scale(1.62)" : con ? "translate(-200 -560) scale(1.45)" : hien ? "translate(-300 -600) scale(1.5)" : ao ? "translate(-640 -360) scale(1.4)" : undefined;
  return (
    <g><g transform={tr}>
      <Nen c={TROI[gio]} y={1000} />{gio === "dem" && <g><Sao n={30} y={600} /><Trang x={880} y={260} r={50} /></g>}{gio === "sang" && <g><circle cx={820} cy={820} r={70} fill="#FFE8B0" /><Quang x={820} y={820} r={420} k={0.8} c="#FFD090" /></g>}
      <path d="M-300 980 Q200 900 700 960 T1380 940 V1200 H-300Z" fill={gio === "dem" ? "#14262A" : "#6A9A5A"} />
      <ChuoiCay x={-30} y={1180} s={1.1} c={gio === "dem" ? "#1E3A2E" : "#4A8A3E"} />
      <NhaCap4 x={60} y={1200} s={0.92} toi={gio === "dem"} den={hien || (gio === "dem" && ao)} />
      <path d="M-300 1200 H1380 V2300 H-300Z" fill={gio === "dem" ? "#2E2620" : "#A8805A"} /><path d="M-300 1200 H1380" stroke={L} strokeWidth={8} />
      {/* ao bên phải */}<path d="M620 1420 Q900 1340 1380 1380 V2300 H760 Q560 1900 620 1420Z" fill={gio === "dem" ? "#16323A" : gio === "sang" ? "#8AAEB8" : "#5A8A8A"} stroke={L} strokeWidth={8} />{vach(5).map((_, i) => <path key={i} d={`M${760 + i * 90} ${1500 + i * 80} q40 -8 80 0`} stroke="#D8F0F2" strokeWidth={4} opacity={0.4 + 0.3 * Math.sin(f / 10 + i)} fill="none" />)}{gio === "dem" && <path d="M1000 1600 q20 -4 40 0" stroke="#FFF6D6" strokeWidth={8} opacity={0.6} />}
      {(gio === "sang" || ao) && <Suong y={1440} o={0.5} />}
      <Chum x={150} y={1260} s={0.62} muc={chum || con || xa ? 1 : 0.15} tran={chum} canh={chum} sang={chum ? 0.7 : 0} />
      {/* dây phơi */}<path d="M300 1060 Q600 1100 920 1050" stroke="#3A3A3A" strokeWidth={4} fill="none" />{(phoi || nho) && vach(5).map((_, i) => <g key={i} transform={`translate(${360 + i * 110} ${1074 + Math.sin(i) * 6}) rotate(${Math.sin(f / 14 + i) * 3})`}><path d="M-40 0 H40 L46 120 H-46Z" fill={["#8A5A3A", "#E8E0D0", "#5A6A8A", "#D8A0A8", "#8A5A3A"][i]} stroke={L} strokeWidth={5} /></g>)}
      {phoi && <g><Ng who="noi" x={500} y={1210} size={360} p="sit" e="happy" /><Roi who="nhan" x={780} y={1560} s={1.55} e="neutral" mat="mo" nhin={-3} t={[700, 1110]} p={[800, 1110]} gt={-1} gp={1} /></g>}
      {nho && <g><Roi who="nhan" x={640} y={1500} s={1.35} e="sad" mat="xuong" t={[600, 1120]} p={[690, 1120]} gt={-1} gp={1} /><Ng who="k3" x={170} y={1820} size={700} e="angry" flip /><Ng who="k7" x={360} y={1860} size={700} e="angry" flip seed={3} /><path d="M80 1880 Q300 1900 520 1870" stroke="#5A6A5A" strokeWidth={30} fill="none" /></g>}
      {hien && <g><Roi who="nhan" x={480} y={1340} s={1.4} e="sad" mat="mo" nhin={5} t={[440, 1150]} p={[520, 1150]} gt={1} gp={-1} /></g>}
      {(has("thung")) && <g><Thung x={300} y={1290} s={0.55} /><Thung x={380} y={1300} s={0.55} /><path d="M240 1250 L460 1240" stroke="#C8A25A" strokeWidth={10} /></g>}
      {chum && <g><Roi who="nhan" x={460} y={1340} s={1.0} e="surprised" mat="to" nhin={-6} t={[400, 1150]} p={[520, 1140]} /><path d="M370 1170 L560 1100" stroke="#C8A25A" strokeWidth={8} strokeLinecap="round" /></g>}
      {con && <g><Ng who="nhanCon" x={480} y={1360} size={420} p="hug" them={{ beCon: "#F2C8D0" }} e="happy" /></g>}
      {xa && <g><Ng who="nhanCon" x={500} y={1300} size={300} p="hug" them={{ beCon: "#F2C8D0" }} e="happy" /><g transform={`translate(${len(f, 0, 300, 420, 230)} 1700)`}><Ng who="thuGia" x={0} y={0} size={360} back them={{ prop: "ganh" }} /></g></g>}
      {ao && <g><Roi who="nhan" x={len(f, 0, 240, 760, 900)} y={1500} s={1.3} e="sad" mat="mo" t={[700, 1250]} p={[830, 1250]} gt={1} gp={-1} /><Ganh x={len(f, 0, 240, 760, 900)} y={1230} s={0.55} den /></g>}
    </g>
      {gio === "dem" && <Phu c="#0A1A30" o={0.25} />}
      {xa && <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1020" stopOpacity={0.82} /><stop offset=".45" stopColor="#1A1020" stopOpacity={0.74} /><stop offset=".7" stopColor="#1A1020" stopOpacity={0.56} /><stop offset=".86" stopColor="#1A1020" stopOpacity={0.24} /><stop offset="1" stopColor="#1A1020" stopOpacity={0} /></linearGradient></defs><rect x={-100} y={-100} width={1280} height={1300} fill={`url(#${id})`} /></g>}<Oi k={0.45} c="#06080E" /></g>
  );
};

/* ---------- trong nhà ---------- */
const Trong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Trong", variant);
  const gach = has("gach"), toi = has("toi"), me = has("me"), mat = has("mat"), nhin = has("nhin"), ke = has("ke"), tay = has("tay");
  const chop = mat ? (f > 60 && f < 72 ? 0 : f > 74 && f < 78 ? 0 : 1) : 1;
  const tr = me ? "translate(-80 -320) scale(1.3)" : mat ? "translate(-932 -2040) scale(2.3)" : nhin ? "translate(-500 -1137) scale(1.75)" : ke ? "translate(-644 -1362) scale(1.85)" : tay ? "translate(-420 -640) scale(1.6)" : undefined;
  return (
    <g><g transform={tr}>
      <rect x={-300} y={-300} width={1680} height={2600} fill={gach ? "#A8A49A" : "#5E625E"} />{vach(9).map((_, i) => <ellipse key={i} cx={r01(i, 3) * 1080} cy={200 + r01(i, 5) * 900} rx={60 + r01(i, 6) * 80} ry={40} fill="#3E423E" opacity={0.35} />)}
      {/* cửa sổ chấn song */}<g><path d="M640 380 H1000 V840 H640Z" fill={gach ? "#F6C890" : "#14243A"} stroke={L} strokeWidth={10} />{!gach && <g><Sao n={8} y={500} /></g>}{gach && <Quang x={820} y={600} r={460} k={0.8} c="#FFC070" />}{vach(5).map((_, i) => <path key={i} d={`M${680 + i * 70} 380 V840`} stroke="#5E8A8E" strokeWidth={14} />)}{gach && <path d="M760 500 l40 -30 l20 50 l-30 40Z" fill="#2A2020" />}</g>
      <DenTuyp x={300} y={330} s={1} bat={toi || me || mat || nhin || ke || tay ? chop : 0} />
      <g><path d="M90 400 H300 V640 H90Z" fill="#E8E0CC" stroke={L} strokeWidth={6} /><Chu x={195} y={450} s={22} b={800} a="middle" c="#C8382E" w={180}>THÁNG 8 ÂM</Chu><Chu x={195} y={560} s={88} b={900} a="middle" c="#2A2A3A">14</Chu></g>
      <path d="M-300 1200 H1380 V2300 H-300Z" fill="#6A5E4E" /><path d="M-300 1200 H1380" stroke={L} strokeWidth={8} />
      {/* giường tre bà nội trái */}<path d="M-120 1150 H420 L440 1300 H-140Z" fill="#B8985A" stroke={L} strokeWidth={8} />{vach(9).map((_, i) => <path key={i} d={`M${-110 + i * 62} 1160 L${-120 + i * 64} 1296`} stroke="#8A6A3A" strokeWidth={4} />)}<path d="M-120 1300 V1420 M420 1300 V1420" stroke={L} strokeWidth={16} />
      {/* bàn phích */}<path d="M600 1080 H960 V1110 H600Z M630 1110 V1300 M930 1110 V1300" fill="#7A5A3A" stroke={L} strokeWidth={8} />
      <Phich x={860} y={1080} s={0.55} vo={gach} />{!gach && <g><path d="M680 1080 q20 -50 60 0Z" fill="#E8E0D0" stroke={L} strokeWidth={4} /></g>}
      {gach && <g><Gach x={len(f, 0, 14, 820, 760)} y={len(f, 0, 14, 600, 1050)} s={0.8} r={f * 9} />{f > 14 && vach(8).map((_, i) => <path key={i} d={`M${760 + r01(i, 2) * 200} ${1040 + r01(i, 5) * 40} l${(r01(i, 3) - 0.5) * 60} ${-20 - r01(i, 4) * 40}`} stroke="#E8F2F6" strokeWidth={5} />)}<Ng who="noi" x={180} y={1210} size={420} p="sit" e="happy" /><Roi who="nhan" x={560} y={1640} s={2.1} e="surprised" mat="to" mieng="surprised" nhin={6} t={[520, 1450]} p={[620, 1450]} gt={1} gp={-1} dau={-6} /></g>}
      {/* chõng tre giữa, Nhạn ngồi */}{(toi || me || mat || nhin || ke || tay) && <g><Ng who="noi" x={160} y={1200} size={380} p="sit" e="neutral" /><path d="M360 1500 H900 L920 1560 H340Z" fill="#B8985A" stroke={L} strokeWidth={8} /><path d="M370 1560 V1700 M890 1560 V1700" stroke={L} strokeWidth={14} />
        <Roi who="nhan" x={640} y={1560} s={1.6} ngoi e="sad" mat={mat ? "mo" : nhin ? "mo" : ke ? "xuong" : "xuong"} mieng="sad" o={me ? 0 : noi} nhin={nhin ? 8 : 0} dau={nhin ? 8 : 0} cui={ke ? 4 : 0} t={tay ? [600, 1360] : [600, 1380]} p={[690, 1380]} gt={1} gp={-1} />
        <Roi who="baMen" x={300} y={1700} s={1.75} ngoi e="neutral" mieng="neutral" o={me ? noi : 0} nhin={6} t={tay ? [600, 1366] : [330, 1520]} p={[380, 1520]} gt={tay ? -1 : 1} gp={-1} />
        <Roi who="toi" x={960} y={1720} s={1.7} ngoi e="sad" mat="xuong" nhin={-6} />
      </g>}
    </g>{(toi || me || mat || nhin || ke || tay) && chop === 0 && <Phu c="#000" o={0.55} />}<Oi k={0.5} c="#06080E" /></g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  tuongChauNha: { label: "Tượng Chầu · Nhà Nhạn cuối làng: cấp bốn dột mái, tường xám, cửa gỗ xanh bạc, chum đá trái cửa, dây phơi, bờ ao phải, bụi chuối. Giờ: ngay / dem / sang / chieu. phoi = Nhạn phơi đồ, bà nội ở cửa · nho = hai bà đi qua nhổ xuống rãnh · hien = Nhạn đứng hiên (đêm) · thung = đôi thùng cạnh chum · chum = chum đầy tràn, cánh ngọc lan (gần sáng) · con = Nhạn bế con · xa = ông già gánh nước đi xa · ao = Nhạn gánh nước men bờ ao (đêm)", variants: { ao: "ao", chum: "chum", con: "con", dem: "dem", hien: "hien", ngay: "ngay", nho: "nho", phoi: "phoi", sang: "sang", thung: "thung", xa: "xa" }, render: (v) => <Ngoai variant={v} /> },
  tuongChauTrong: { label: "Tượng Chầu · Trong nhà Nhạn: giường tre bà nội, chõng giữa, bàn phích, cửa sổ chấn song, đèn tuýp, lịch '14'. gach = chiều, hòn gạch vỡ phích · toi = đêm, Nhạn ngồi chõng, bà Mến, người dẫn · me = cận bà Mến hỏi · mat = cận mặt Nhạn, đèn tắt phụt · nhin = Nhạn nhìn ra cửa sổ · ke = Nhạn kể (noi) · tay = bà Mến đặt tay lên tay Nhạn", variants: { gach: "gach", ke: "ke", mat: "mat", me: "me", nhin: "nhin", noi: "noi", tay: "tay", toi: "toi" }, render: (v) => <Trong variant={v} /> },
};
