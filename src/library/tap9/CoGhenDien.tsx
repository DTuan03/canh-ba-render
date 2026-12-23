import React from "react";
import { useCurrentFrame } from "remotion";
import type { Expression, Pose } from "../Character";
import type { BgTap } from "./kieu";
import { Bui, DienTrong, gioOf, len, LN, Oi, P, Quang, R, useHas, type Khung } from "./CoGhenChung";
import { AnhBuoi, Ng, Rn, useNoi } from "./CoGhenNguoi";

/* ĐIỆN THẦY KHẮC (coGhenDien): tầng hai nhà ống, nhìn thẳng vào ban Cô Tám. Người vẽ sẵn theo biến thể; khung ảnh cụ Bưởi ở góc ban phải (x≈790). */
const HANG: [string, number, number, number][] = [["k3", 90, 1640, 470], ["k1", 250, 1660, 480], ["k5", 830, 1660, 480], ["k8", 990, 1640, 470], ["k2", 40, 1860, 600], ["k7", 1040, 1860, 600], ["k4", 170, 1500, 380], ["k6", 910, 1500, 380], ["k2", 330, 1490, 360], ["k5", 760, 1490, 360]];
/** con nhang ngồi quay lưng trên chiếu (hai bên lối giữa) */
const DongSau: React.FC<{ it?: boolean; p?: Pose; dung?: boolean; e?: Expression }> = ({ it, p = "sit", dung, e = "neutral" }) => <g>{HANG.filter((_, i) => !it || i < 6).sort((a, b) => a[2] - b[2]).map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={dung ? y - 40 : y} size={dung ? s * 1.25 : s} p={dung ? "idle" : p} e={e} back seed={i * 3} />)}</g>;
/** con nhang ngồi hai bên nhìn nghiêng vào giữa (đêm hầu) */
const DongBen: React.FC<{ e?: Expression; p?: Pose; dt?: boolean }> = ({ e = "neutral", p = "sit", dt }) => <g>{[["k3", 70, 1560, 430], ["k1", 190, 1600, 450], ["k6", 60, 1790, 560], ["k5", 1010, 1560, 430], ["k8", 890, 1600, 450], ["k7", 1030, 1790, 560]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} p={dt && i % 2 === 0 ? "ngheMay" : p} e={e} flip={(x as number) > 540} seed={i * 4} them={dt ? { prop: "phone" } : undefined} />)}</g>;
/** con nhang ngồi nhìn thẳng ra (cảnh 5b: cúi mặt, không ai nói) */
const DongMat: React.FC<{ dt?: boolean }> = ({ dt }) => { const f = useCurrentFrame(); return <g>{[["k3", 170, 1560, 560], ["k8", 420, 1540, 540], ["k2", 680, 1550, 560], ["k6", 920, 1570, 560], ["k5", 300, 1880, 720], ["k4", 800, 1900, 720]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} p={dt ? "hold" : "sit"} e={dt ? (i % 2 ? "surprised" : "neutral") : "sad"} flip={dt ? (Math.floor(f / 50) + i) % 2 === 0 : i % 2 === 1} seed={i * 7} them={dt ? { prop: "phone" } : undefined} />)}</g>; };
const CDien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "ngay"), toi = g === "dem", noi = useNoi("Dien", variant);
  const khung: Khung = has("khungNgua") ? "ngua" : has("khungKhong") ? "khong" : "up", gan = has("gan") ? 1.45 : has("vua") ? 1.18 : 1;
  return <g><g transform={gan !== 1 ? `translate(540 1180) scale(${gan}) translate(-540 -1180)` : undefined}><DienTrong g={g} khung={khung} />
    {has("dong") && <DongSau it={has("it")} />}
    {has("dung") && <DongSau dung e="surprised" />}
    {has("ben") && <DongBen e={has("ngac") ? "surprised" : "neutral"} dt={has("dt2")} />}
    {has("cui") && <DongMat />}
    {has("dt") && <DongMat dt />}
    {/* cảnh 1: Thắm ngồi bệt ôm Bon (bên trái), đèn đỏ */}
    {has("thamBon") && <g><Rn ai="tham" x={800} y={1820} s={1.55} ngoi e="cry" mat="khoc" t={[650, 1560]} p={[880, 1640]} gt={1} gp={-1} dau={-6} flip /><Ng who="bon" x={630} y={1860} size={430} e="sad" p="scared" seed={2} flip /><circle cx={660} cy={1560} r={15} fill="#E8BE98" stroke={LN} strokeWidth={3} /></g>}
    {has("thamLay") && <Rn ai="tham" x={330} y={1760} s={1.45} quy e="sad" mat="nham" t={[300, 1640]} p={[380, 1640]} gt={-1} gp={1} dau={10} cui={26} />}
    {/* cảnh 2c: giá Cô ngồi quay lưng giữa chiếu, cả điện đứng bật dậy */}
    {has("giaLung") && <g><Quang x={540} y={1280} r={320} k={0.7} c="#B8FFC8" /><Ng who="khacGia" x={540} y={1440} size={560} p="sit" back seed={1} /></g>}
    {/* cảnh 14: thầy giằng máy khỏi tay Thắm */}
    {has("giang") && <g><Rn ai="tham" x={330} y={1780} s={1.5} e="surprised" mat="to" t={[300, 1500]} p={[560, 1330]} gt={-1} gp={1} nhin={4} /><Rn ai="khac" x={760} y={1780} s={1.55} e="angry" t={[580, 1310]} p={[600, 1360]} gt={1} gp={1} nhin={-4} o={noi} ng={-5} flip />
      <g transform={`translate(${570 + Math.sin(f / 1.6) * 3} 1320) rotate(-14)`}><R x={-34} y={-60} w={68} h={120} f="#1A1C22" k={5} r={10} /><R x={-28} y={-50} w={56} h={96} f="#CFE0F4" k={0} r={4} /><path d="M-20 -20 L0 -36 L20 -20 V10 H-20Z" fill="#7A6A5A" /></g></g>}
    {/* cảnh 16: thầy ngồi sau bàn ghi lễ, gõ ngón tay, không nhìn Thắm (Thắm đứng quay lưng) */}
    {has("ban") && <g><Rn ai="khac" x={640} y={1560} s={1.35} ngoi e="angry" nhin={5} t={[560, 1386 + Math.max(0, Math.sin(f / 4)) * -14]} p={[740, 1380]} gt={1} gp={-1} o={noi} dau={-4} />
      <g><R x={380} y={1380} w={520} h={40} f="#7A4A2A" k={7} /><R x={400} y={1420} w={480} h={200} f="#5A321C" k={6} /><R x={600} y={1350} w={150} h={34} f="#F6F0E0" k={4} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M612 ${1358 + i * 7} h110`} stroke="#8A8A9A" strokeWidth={2} />)}<R x={460} y={1340} w={80} h={44} f="#C8281E" k={4} /></g>
      <Ng who="tham" x={260} y={1880} size={760} p="idle" back seed={4} /></g>}
    {/* cảnh 19: bà Mến đứng nhìn góc ban (vẽ trong story) */}
    {/* cảnh 27: bà Mến ngồi chiếu trên cạnh khung ảnh úp */}
    {has("soi") && <g><Quang x={790} y={810} r={150} k={0.8} c="#FFF2C8" /><circle cx={790} cy={810} r={70} fill="none" stroke="#FFF2C8" strokeWidth={4} opacity={0.5 + 0.3 * Math.sin(f / 8)} /></g>}
    {has("menChieu") && <Ng who="baMen" x={900} y={1420} size={440} p="sit" flip seed={5} />}
    {/* cảnh 28: thầy hầu giá Cô Tám, hai tay múa hái búp; dung = tay dừng giữa chừng, dáng khác hẳn */}
    {has("hau") && <g><Ng who="hd1" x={260} y={1450} size={430} p="sit" seed={3} /><Ng who="hd2" x={820} y={1450} size={430} p="sit" flip seed={6} /><Ng who="cv" x={1010} y={1620} size={520} p="sit" flip seed={8} />
      {has("dungTay") ? <g><Quang x={540} y={1200} r={280} k={0.55} c="#C8FFD0" /><Rn ai="khacGia" x={540} y={1500} s={1.25} ngoi e="sad" mat="nham" t={[430, 1200]} p={[650, 1215]} gt={1} gp={-1} dau={-8} /></g>
        : <Rn ai="khacGia" x={540} y={1500} s={1.25} ngoi e="neutral" t={[420 + Math.sin(f / 9) * 40, 1170 + Math.cos(f / 9) * 50]} p={[660 - Math.sin(f / 9 + 1) * 40, 1170 + Math.cos(f / 9 + 1) * 50]} gt={1} gp={-1} dau={Math.sin(f / 18) * 6} />}
      {/* búp chè trong tay khi múa */}{!has("dungTay") && [0, 1].map((i) => <circle key={i} cx={i ? 660 - Math.sin(f / 9 + 1) * 40 : 420 + Math.sin(f / 9) * 40} cy={(i ? 1170 + Math.cos(f / 9 + 1) * 50 : 1170 + Math.cos(f / 9) * 50) - 16} r={9} fill="#B8E07A" stroke={LN} strokeWidth={3} />)}</g>}
    {/* cảnh 29: Thắm quỳ dâng phong bì, giá Cô đặt tay đẩy trả */}
    {has("tra") && <g><Ng who="hd1" x={160} y={1450} size={400} p="sit" seed={3} /><Rn ai="khacGia" x={700} y={1560} s={1.4} ngoi e="sad" t={[540, 1390]} p={[800, 1400]} gt={1} gp={-1} o={noi} dau={-6} nhin={-4} flip />
      <g transform={`translate(${len(f, 30, 90, 0, -40)} 0)`}><Rn ai="tham" x={330} y={1820} s={1.5} quy e="sad" t={[500, 1420]} p={[520, 1440]} gt={1} gp={1} nhin={4} /><g transform="translate(510 1420) rotate(-6)"><R x={-56} y={-34} w={112} h={66} f="#C8281E" k={5} r={4} /><path d="M-56 -34 L0 6 L56 -34" stroke="#8A1810" strokeWidth={4} fill="none" /></g></g></g>}
    {/* cảnh 30b: giá Cô ở góc ban, lật khung ảnh lên */}
    {has("lat") && <g><Rn ai="khacGia" x={660} y={1500} s={1.3} ngoi e="sad" t={[740, 1300]} p={[800, 1290]} gt={-1} gp={-1} dau={8} nhin={5} /><g transform={`translate(790 ${862 - len(f, 20, 70, 0, 60)}) scale(0.85)`}><g transform={`rotate(${len(f, 20, 70, 0, 0)})`}><g transform="translate(0 -52)">{f > 45 ? <AnhBuoi w={80} h={104} nho /> : <R x={-40} y={-52} w={80} h={104} f="#6A4422" k={5} r={3} />}</g></g></g><Quang x={790} y={780} r={120} k={len(f, 40, 80, 0, 0.6)} c="#FFF2C8" /></g>}
    </g>
    {toi && <Bui n={10} c="#FFB8C8" o={0.35} />}<Oi k={toi ? 0.5 : 0.25} /></g>;
};

export const DIEN_BG: Record<string, BgTap> = {
  coGhenDien: { label: "Điện thầy Khắc (tầng hai nhà ống, Yên Lập): tường tím hoa cà, khám son viền LED xanh, hai đèn ống đỏ, chiếu hoa đỏ; người ngồi chiếu y≈1500–1860, đứng y≈1780 size 900",
    variants: { ngay: "ngày (mặc định)", dem: "đêm, đỏ tím", gan: "phóng gần", vua: "phóng vừa", khungNgua: "khung ảnh cụ Bưởi ngửa (mặc định úp vào tường)", khungKhong: "không có khung ảnh", dong: "con nhang ngồi quay lưng", it: "(với dong) ít người", dung: "con nhang đứng bật dậy", ben: "con nhang ngồi hai bên nhìn vào", ngac: "(với ben) ngạc nhiên", cui: "con nhang nhìn ra, cúi mặt", dt: "con nhang cầm điện thoại liếc nhau", thamBon: "Thắm ngồi bệt ôm Bon", thamLay: "Thắm quỳ lạy", soi: "khung ảnh góc ban được soi sáng", giaLung: "giá Cô ngồi quay lưng giữa chiếu", giang: "thầy giằng điện thoại của Thắm", ban: "thầy ngồi sau bàn ghi lễ gõ ngón tay", menChieu: "bà Mến ngồi chiếu trên cạnh khung ảnh", hau: "thầy hầu giá Cô Tám múa hái búp, hầu dâng, cung văn", dungTay: "(với hau) tay dừng giữa chừng, dáng khác hẳn", tra: "Thắm quỳ dâng phong bì, giá Cô đẩy trả", lat: "giá Cô lật khung ảnh ngửa lên", noi: "người vẽ sẵn nói" },
    render: (v) => <CDien variant={v} /> },
};
