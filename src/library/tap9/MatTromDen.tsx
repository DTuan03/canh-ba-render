import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { useUid, Chu, DaiToi, DenDo, DienThoaiQuay, DoiHeo, gioOf, len, LN, Oi, P, Quang, R, r01, Song, Troi, useHas, vach, type Gio } from "./MatTromChung";
import { BongDung, Ng, useNoi } from "./MatTromNguoi";

/* ĐỀN GÒ SIM (matTromDen, matTromSan, matTromSau). Kiểu điện: điện một gian thấp, tường vàng đất, xà gỗ nâu, lồng đèn đỏ; ban Ông Hoàng Đôi ở BÊN TRÁI, rèm xanh lá viền vàng, giá gỗ đặt đôi hèo;
 * CỬA BÊN PHẢI mở ra bãi bồi; cột gỗ son sẫm ở cuối chiếu (x≈700). Chiếu cói đỏ giữa sàn gạch đỏ. */

/** BAN ÔNG HOÀNG ĐÔI: bàn thờ gỗ, khám rèm xanh lá, bát hương, nến, giá hèo. heo: "ngay" | "lech" | "khong" */
export const BanOng: React.FC<{ x: number; y: number; s?: number; heo?: "ngay" | "lech" | "khong"; toi?: boolean; cuaSo?: boolean; g?: Gio }> = ({ x, y, s = 1, heo = "ngay", toi, cuaSo, g = "ngay" }) => {
  const f = useCurrentFrame(), cid = useUid();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {cuaSo && <g><R x={180} y={-720} w={240} h={260} f="#000" k={0} /><g><clipPath id={cid}><rect x={186} y={-714} width={228} height={248} /></clipPath><g clipPath={`url(#${cid})`}><g transform="translate(300 -560) scale(0.32) translate(-540 -700)"><Troi g={g} y={700} mx={900} my={300} /><Song y={700} h={160} g={g} /><R x={-300} y={860} w={1680} h={600} f="#C8A46A" k={0} /></g></g></g><R x={180} y={-720} w={240} h={260} f="none" k={10} />{[240, 300, 360].map((a) => <path key={a} d={`M${a} -720 V-460`} stroke="#6A3A22" strokeWidth={8} />)}</g>}
    {/* khám */}<P d="M-230 -720 H230 V-300 H-230Z" f="#7A2E1E" w={8} /><P d="M-260 -720 Q0 -800 260 -720 L280 -700 H-280Z" f="#A8402A" w={8} />{vach(5).map((_, i) => <circle key={i} cx={-200 + i * 100} cy={-740} r={10} fill="#E8B83A" stroke={LN} strokeWidth={3} />)}
    <R x={-190} y={-680} w={380} h={360} f={toi ? "#2A1612" : "#3A2018"} k={5} />
    {/* tượng nhỏ áo xanh, không rõ mặt, sau rèm */}<g opacity={0.9}><P d="M-60 -330 Q-70 -470 0 -480 Q70 -470 60 -330Z" f="#2F9A56" w={5} /><circle cx={0} cy={-510} r={34} fill="#C89A6A" stroke={LN} strokeWidth={4} /><P d="M-40 -530 Q0 -560 40 -530 L48 -520 H-48Z" f="#2F7A4A" w={4} /></g>
    <P d="M-196 -686 Q-120 -560 -150 -320 H-196Z M196 -686 Q120 -560 150 -320 H196Z" f="#2F9A56" w={5} /><path d="M-196 -686 Q-120 -560 -150 -320 M196 -686 Q120 -560 150 -320" stroke="#E8C24A" strokeWidth={5} fill="none" /><P d="M-196 -690 H196 V-640 Q0 -610 -196 -640Z" f="#2F9A56" w={5} /><path d="M-196 -650 Q0 -620 196 -650" stroke="#E8C24A" strokeWidth={5} fill="none" />
    {/* bàn thờ */}<P d="M-300 -300 H300 V-260 H-300Z" f="#8A3A24" w={8} /><P d="M-280 -260 H280 V0 H-280Z" f="#6A2A1A" w={8} /><R x={-240} y={-230} w={480} h={180} f="#C8281E" k={6} /><path d="M-240 -190 H240" stroke="#E8C24A" strokeWidth={6} />{vach(6).map((_, i) => <circle key={i} cx={-200 + i * 80} cy={-120} r={14} fill="none" stroke="#E8C24A" strokeWidth={4} />)}
    <P d="M-40 -300 H40 L32 -340 H-32Z" f="#C8A040" w={5} />{[-16, 0, 16].map((a, i) => <g key={a}><path d={`M${a} -340 V-400`} stroke="#B8402A" strokeWidth={4} /><circle cx={a} cy={-402} r={4} fill="#FF8A3A" /><path d={`M${a} -406 q${Math.sin(f / 15 + i) * 10} -30 0 -60`} stroke="#F2F2F2" strokeWidth={3} fill="none" opacity={0.45} /></g>)}
    {[-200, 200].map((a, i) => <g key={a}><R x={a - 9} y={-370} w={18} h={70} f="#F2EAD8" k={4} /><path d={`M${a} -372 q${-6 + Math.sin(f / 6 + i) * 3} -14 0 -28 q6 14 0 28Z`} fill="#FFC04A" stroke={LN} strokeWidth={3} /><Quang x={a} y={-384} r={70} k={toi ? 0.8 : 0.3} c="#FFB040" /></g>)}
    {/* giá hèo trước khám */}<g transform="translate(0 -270)"><P d="M-170 0 V-70 M170 0 V-70" w={10} /><P d="M-170 0 V-70 M170 0 V-70" s="#8A5A2A" w={6} /><P d="M-186 -74 h32 M154 -74 h32" w={10} />
      {heo === "ngay" && <DoiHeo x={0} y={-90} s={1} a={0} />}{heo === "lech" && <g transform="translate(20 -110)"><g transform="rotate(-20)"><DoiHeo x={0} y={0} s={1} a={0} /></g></g>}</g>
  </g>;
};

/** một hàng người ngồi chiếu quay lưng / nghiêng (vẽ sẵn) */
const HangNgoi: React.FC<{ xs: number[]; y: number; size: number; who?: string[]; back?: boolean; seed?: number; flip?: boolean }> = ({ xs, y, size, who = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"], back, seed = 0, flip }) => <g>{xs.map((x, i) => <Ng key={i} who={who[(i + seed) % who.length]} x={x} y={y + (i % 2) * 12} size={size} p="sit" back={back} flip={flip} seed={i * 3 + seed} />)}</g>;

/* ---------- ĐIỆN, ĐÊM CANH HẦU (và sáng sớm) ---------- */
const CDen: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), cid = useUid(), g = gioOf(has, "ram"), dem = g === "ram" || g === "dem", noi = useNoi("Den", variant);
  const tuong = dem ? "#8A4A34" : "#E2B86A", xa = dem ? "#4A2418" : "#7A4A2A", san = dem ? "#7A3A2A" : "#C8786A";
  return <g><g transform={has("gan") ? "translate(640 1300) scale(1.3) translate(-640 -1300)" : has("ban") ? "translate(260 1000) scale(1.35) translate(-260 -1000)" : undefined}>
    <R x={-300} y={-300} w={1680} h={1500} f={tuong} k={0} />{vach(7).map((_, i) => <path key={i} d={`M-300 ${-100 + i * 170} H1380`} stroke={dem ? "#7A3E2C" : "#D2A858"} strokeWidth={4} opacity={0.6} />)}
    {/* xà gỗ trên */}<R x={-300} y={180} w={1680} h={60} f={xa} k={7} /><R x={-300} y={40} w={1680} h={40} f={xa} k={6} />{[160, 620, 980].map((x) => <R key={x} x={x - 20} y={40} w={40} h={200} f={xa} k={6} />)}
    {/* cửa phải mở ra bãi */}<g><R x={850} y={400} w={300} h={760} f="#000" k={0} /><clipPath id={cid}><rect x={856} y={406} width={300} height={748} /></clipPath><g clipPath={`url(#${cid})`}><g transform="translate(1000 760) scale(0.62) translate(-540 -700)"><Troi g={dem ? "ram" : g} y={700} mx={760} my={260} /><R x={-300} y={700} w={1680} h={800} f={dem ? "#3A3448" : "#C8A46A"} k={0} /><Song y={900} h={120} g={dem ? "ram" : g} /></g></g><P d="M850 1160 V400 H1150" w={12} /><P d="M850 1160 V400 H1150" s="#5A2A1A" w={7} />{dem ? null : <Quang x={1000} y={800} r={500} k={0.5} c="#FFF2C8" />}</g>
    <BanOng x={300} y={1100} s={0.95} heo={has("heoLech") ? "lech" : has("heoKhong") || has("canh") ? "khong" : "ngay"} toi={dem} />
    {/* sàn gạch đỏ, chiếu cói */}<R x={-300} y={1100} w={1680} h={1200} f={san} k={7} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1140 + i * i * 14} H1380`} stroke={dem ? "#5A2A1E" : "#A85A4A"} strokeWidth={4} />)}
    <P d="M200 1180 H880 L1040 1760 H40Z" f={dem ? "#A8402E" : "#D86A4A"} w={6} />{vach(10).map((_, i) => <path key={i} d={`M${200 - i * 16} ${1180 + i * 58} H${880 + i * 16}`} stroke={dem ? "#C8603A" : "#F09A6A"} strokeWidth={3} opacity={0.7} />)}<path d="M200 1180 L40 1760 M880 1180 L1040 1760" stroke="#E8C24A" strokeWidth={6} />
    {/* lồng đèn đỏ */}{[[120, 300, 0], [560, 300, 1], [980, 290, 2]].map(([x, y, i]) => <DenDo key={i} x={x} y={y} s={0.9} i={i} day={60} k={dem ? 1 : 0.35} />)}
    {/* cột gỗ cuối chiếu */}<g><R x={500} y={-300} w={70} h={1900} f="#7A2418" k={8} /><path d="M520 -300 V1600" stroke="#A8402A" strokeWidth={8} opacity={0.6} /><R x={480} y={1560} w={110} h={40} f="#8A8A80" k={6} /></g>
    {/* ĐÊM CANH HẦU: hầu dâng hai bên thanh đồng, cung văn bên chiếu, người xem kín hai bên */}
    {has("canh") && <g>
      <Ng who="cv" x={120} y={1500} size={560} p="sit" seed={2} /><Ng who="cv" x={40} y={1560} size={600} p="sit" seed={5} them={{ prop: "none" }} />
      <Ng who="hd1" x={300} y={1330} size={460} p="sit" seed={3} /><Ng who="hd1" x={560} y={1330} size={460} p="sit" seed={6} them={{ hair: "short", headwear: "khanDong" }} />
      <HangNgoi xs={[860, 960, 1060]} y={1400} size={500} seed={1} flip />
      {has("dong") && <g><HangNgoi xs={[-20, 140, 300, 470, 640, 810, 980]} y={1900} size={640} back seed={3} /><DienThoaiQuay x={300} y={1500} s={1.1} r={-6} /><DienThoaiQuay x={640} y={1470} s={1.1} r={4} /><DienThoaiQuay x={930} y={1300} s={0.9} r={-8} /></g>}
      {has("bongNgoi") && <g><Ng who="huan" x={950} y={1600} size={560} p="sit" seed={4} flip /><Ng who="bongGay" x={810} y={1640} size={580} p="sit" e="neutral" seed={7} flip /></g>}
      {has("menCot") && <g><Ng who="baMen" x={640} y={1560} size={520} p="sit" seed={8} them={{ prop: "fan" }} /><Ng who="toi" x={740} y={1590} size={520} p="sit" seed={9} /></g>}
      {has("tuatCua") && <Ng who="tuatHd" x={960} y={1180} size={600} e="surprised" p="idle" seed={5} flip />}
      {has("bongDung") && <g><Ng who="huan" x={960} y={1640} size={560} p="sit" e="surprised" seed={4} flip /><BongDung x={660} y={1600} size={900} p="idle" e="determined" /></g>}
      {has("bongChi") && <g><Ng who="huan" x={1000} y={1660} size={560} p="sit" e="surprised" seed={4} flip /><BongDung x={640} y={1600} size={900} p="point" who="bongHeo" e="determined" noi={noi} /></g>}
      {has("hapGia") && <Ng who="hapGia" x={400} y={1640} size={880} e="surprised" p="hold" seed={2} />}
      {has("bongChia") && <BongDung x={700} y={1600} size={900} p="point" e="determined" flip />}
    </g>}
    {has("heoLech") && !dem && <Quang x={560} y={700} r={400} k={0.4} c="#FFF2C8" />}
  </g>{dem ? <Oi k={0.45} c="#1A0606" /> : <Oi k={0.2} />}{has("ga") && <DaiToi y={430} h={620} />}</g>;
};

/* ---------- SÂN ĐỀN ban ngày: người xếp hàng, mâm lễ tạ, bảng "Ông chỉ" ---------- */
const MamTa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={90} ry={22} fill="#C8A040" stroke={LN} strokeWidth={5} />{[[-40, -20, "#F2A030"], [-10, -30, "#E84A3A"], [24, -22, "#F2D24A"], [0, -48, "#7ACB4A"]].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={22} fill={c as string} stroke={LN} strokeWidth={4} />)}<R x={40} y={-44} w={40} h={26} f="#E83A2A" k={3} r={2} /></g>;
export const ToGiay: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = -3 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><R x={-210} y={-130} w={420} h={260} f="#FFF8E6" k={6} r={4} /><circle cx={0} cy={-118} r={8} fill="#C8281E" stroke={LN} strokeWidth={3} /><Chu x={0} y={-50} s={46} c="#B82A1A" a="middle" b={800} w={360}>Mất xe Wave</Chu><Chu x={0} y={20} s={40} c="#2A2A4A" a="middle" b={700} w={330}>Ông chỉ: bãi mía</Chu><Chu x={0} y={90} s={44} c="#2A2A4A" a="middle" b={800} w={370}>tạ 1.800.000đ</Chu></g>;
const CSan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has, "ngay");
  return <g><Troi g={g} y={900} mx={880} my={220} />
    {/* mặt đền */}<R x={60} y={420} w={960} h={520} f="#E2B86A" k={8} /><P d="M-40 440 Q260 400 380 300 H700 Q820 400 1120 440 L1140 470 H-60Z" f="#9A3A2A" w={8} />{vach(9).map((_, i) => <path key={i} d={`M${0 + i * 125} 450 L${60 + i * 110} 330`} stroke="#7A2A1E" strokeWidth={5} />)}<Chu x={540} y={400} s={44} c="#F2D24A" a="middle" b={800} w={300}>ĐỀN GÒ SIM</Chu>
    {[170, 430, 650, 910].map((x) => <R key={x} x={x - 22} y={470} w={44} h={470} f="#7A2418" k={6} />)}<R x={460} y={560} w={160} h={380} f="#3A1E16" k={6} /><DenDo x={540} y={520} s={0.6} k={0.3} />
    <R x={-300} y={940} w={1680} h={1300} f="#D8A880" k={7} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${980 + i * i * 16} H1380`} stroke="#B8866A" strokeWidth={5} />)}
    {/* bảng dán giấy tạ */}<g><R x={680} y={1000} w={30} h={420} f="#6A3A22" k={6} /><ToGiay x={695} y={1000} s={0.66} /></g>
    {has("hang") && <g>{[[200, 1160, "k3"], [320, 1200, "k1"], [440, 1250, "k7"], [560, 1310, "k4"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={420 + i * 40} p="hold" seed={i} them={{ prop: "phongBi" }} />)}<MamTa x={150} y={1500} s={0.9} /><MamTa x={380} y={1560} /><Ng who="kiem" x={940} y={1640} size={640} e="happy" p="hold" seed={2} them={{ prop: "phongBi" }} /></g>}
    {has("ban") && <g>{[[180, 1250, "k2", "point"], [300, 1270, "k6", "idle"], [430, 1240, "k3", "idle"], [640, 1300, "k7", "point"], [760, 1280, "k8", "idle"]].map(([x, y, w, p], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={520} p={p as "idle"} flip={i % 2 === 1} seed={i * 2} />)}</g>}
    <Oi k={0.2} /></g>;
};

/* ---------- GIAN SAU ĐỀN: bàn gỗ, phong bì tạ, sổ, đèn bàn ---------- */
const CSau: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return <g><g transform={has("gan") ? "translate(540 1300) scale(1.25) translate(-540 -1300)" : undefined}><R x={-300} y={-300} w={1680} h={1600} f="#5A3424" k={0} />{vach(10).map((_, i) => <path key={i} d={`M${-200 + i * 140} -300 V1300`} stroke="#4A2A1C" strokeWidth={8} />)}
    {/* tủ, bàn thờ phụ */}<R x={40} y={420} w={320} h={560} f="#3A2018" k={7} />{[0, 1, 2].map((i) => <R key={i} x={60} y={450 + i * 170} w={280} h={140} f="#4A2A1E" k={5} />)}<R x={760} y={500} w={260} h={170} f="#E8D8B0" k={6} /><Chu x={890} y={600} s={40} c="#8A2A1A" a="middle" b={800} w={220}>LỊCH 2026</Chu>
    <R x={-300} y={1150} w={1680} h={1200} f="#3A2218" k={7} />
    {/* thầy Hạp vẽ sẵn sau bàn (biến thể dem) */}{has("hapDem") && <Ng who="hap" x={540} y={1460} size={780} e="neutral" p="hold" seed={4} them={{ prop: "phongBi" }} />}
    {/* bàn */}<P d="M80 1180 H1000 L1060 1300 H20Z" f="#8A5A32" w={8} /><R x={20} y={1300} w={1040} h={60} f="#6A3E22" k={7} /><R x={60} y={1360} w={40} h={400} f="#5A3420" k={6} /><R x={980} y={1360} w={40} h={400} f="#5A3420" k={6} />
    {/* đèn bàn */}<g transform="translate(900 1180)"><Quang x={-40} y={-120} r={460} k={0.85} c="#FFC870" /><P d="M0 0 V-160 L-60 -220" w={8} /><P d="M-110 -250 L-10 -250 L-30 -200 H-90Z" f="#2E5A3A" w={6} /><R x={-40} y={-8} w={80} h={14} f="#2A2A30" k={4} /></g>
    {/* phong bì tạ, sổ */}{vach(9).map((_, i) => <g key={i} transform={`translate(${200 + (i % 5) * 70} ${1220 + Math.floor(i / 5) * 30}) rotate(${-10 + r01(i, 3) * 20})`}><R x={-34} y={-20} w={68} h={40} f="#E83A2A" k={4} r={3} /><path d="M-34 -20 L0 0 L34 -20" stroke="#F2C84A" strokeWidth={3} fill="none" /></g>)}
    {has("vo") && <g transform="translate(640 1250) rotate(-6)"><P d="M-110 -40 L110 -46 L114 46 L-106 50Z" f="#F6F2E6" w={5} /><path d="M2 -44 V48" stroke="#8A8A9A" strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M${-96} ${-26 + i * 15} h86 M${14} ${-28 + i * 15} h86`} stroke="#3A4A9A" strokeWidth={3} opacity={0.8} />)}</g>}
    {has("so") && <g transform="translate(640 1240) rotate(4)"><R x={-90} y={-36} w={180} h={72} f="#2A4A2E" k={5} r={4} /><Chu x={0} y={10} s={26} c="#E8D8A8" a="middle" b={800}>SỔ LỄ</Chu></g>}
  </g><Oi k={0.45} c="#140804" /></g>;
};

export const DEN_BG: Record<string, BgTap> = {
  matTromDen: { label: "Điện đền Gò Sim (Mất trộm lên đền hỏi): ban Ông Hoàng Đôi bên trái, cửa mở ra bãi bên phải, cột son cuối chiếu x≈535. Người đứng giữa chiếu y≈1640", variants: { ram: "đêm rằm, đèn đỏ (mặc định)", ngay: "ban ngày", som: "sáng sớm", canh: "đêm canh hầu: cung văn, hầu dâng, người xem hai bên", dong: "(canh) người xem kín, ba điện thoại quay", bongNgoi: "(canh) ông Bổng, bà Huân ngồi cuối chiếu", menCot: "(canh) bà Mến và tôi ngồi gần cột", tuatCua: "(canh) Tuất nép ở cửa", bongDung: "(canh) ông Bổng (x≈650) vịn cột đứng một chân", bongChi: "(canh) ông Bổng cầm hèo chỉ ra cửa (noi: Ông nói)", bongChia: "(canh) ông Bổng đứng chìa tay", hapGia: "(canh) thầy Hạp áo giá Ông đứng sững giữa chiếu (vẽ sẵn, cho bìa)", heoLech: "đôi hèo trên giá nằm chéo", heoKhong: "giá hèo trống", gan: "cận phía cột, cửa", ban: "cận phía ban thờ", noi: "người vẽ sẵn nói", ga: "dải tối đỡ chữ" }, render: (v) => <CDen variant={v} /> },
  matTromSan: { label: "Sân đền Gò Sim ban ngày: mặt đền vàng đất, bảng dán giấy tạ \"Mất xe Wave\"", outdoor: true, variants: { hang: "người xếp hàng bưng mâm lễ tạ, anh Kiểm cầm phong bì", ban: "người làng đứng túm tụm bàn tán", som: "sáng sớm", chieu: "chiều" }, render: (v) => <CSan variant={v} /> },
  matTromSau: { label: "Gian sau đền: bàn gỗ, phong bì tạ đỏ, đèn bàn xanh. Người đứng y≈1650", variants: { hapDem: "thầy Hạp vẽ sẵn sau bàn, cầm phong bì", vo: "cuốn vở mở trên bàn", so: "sổ lễ trên bàn", gan: "cận" }, render: (v) => <CSau variant={v} /> },
};
