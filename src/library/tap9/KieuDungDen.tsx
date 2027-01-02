import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { DanNguyet } from "./DatGiaChung";
import { Chieu, Chu, DaiToi, DenDau, Don, DONG, GO, GO_D, GO_S, Kiem, KieuNgang, KieuTruoc, Nen, Nen1, NonLa, Oi, PhongBi, Quang, R, r01, SON, SON_D, SoXanh, useHas, VaiLot } from "./KieuDungChung";
import { L, len, Ng, Roi, useNoi, vach, VANG, type P2 } from "./KieuDungNguoi";

/* ĐỀN LÀNG ĐÔNG CHIỀU (dựng): gian giữa gỗ lim nâu đỏ, cửa võng chạm vàng, khám thờ Quan (ngai trống phủ khăn lam, không tượng lộ mặt), án gỗ sơn son.
 * Cột lim hai bên, chiếu cói đỏ giữa gian; BÀN THU LỄ kê sát cột trái (ông Phụng ngồi, sổ bìa xanh). Đêm hầu sáng nến vàng cam, khói trầm.
 * Bảng màu: nâu lim + vàng nến + đỏ son, điểm nhấn lam sẫm áo Quan (khác điện vàng nghệ hai-trieu, điện tím neon dat-gia). Mặt chiếu y ≈ 1060–1900. */
const VANG_N = "#F2C46A";
/** gian đền nền (không người). toi: đêm hầu; kieu: ngày, kiệu đặt trên giá giữa gian */
const Gian: React.FC<{ toi?: boolean; kieu?: boolean; khuya?: boolean }> = ({ toi = true, kieu, khuya }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={khuya ? ["#120808", "#1E0E0A", "#2A140C"] : toi ? ["#2A120A", "#3E1C10", "#4E2614"] : ["#4A2A18", "#6A3E24", "#7A4A2A"]} y={1060} />
      {/* ván gỗ tường hậu */}{vach(12).map((_, i) => <path key={i} d={`M${-40 + i * 100} 180 V1060`} stroke={GO_D} strokeWidth={6} opacity={0.6} />)}
      {/* xà, trần */}<path d="M-300 0 H1380 V120 H-300Z" fill={GO_D} /><path d="M-300 120 H1380 V170 H-300Z" fill={GO} stroke={L} strokeWidth={8} />{vach(8).map((_, i) => <path key={i} d={`M${-60 + i * 160} 0 L${-20 + i * 160} 120`} stroke={GO} strokeWidth={14} />)}
      {/* cửa võng chạm vàng */}<path d="M150 170 H930 V230 Q820 216 780 300 Q680 250 540 280 Q400 250 300 300 Q260 216 150 230Z" fill="#9A1E16" stroke={L} strokeWidth={8} strokeLinejoin="round" /><path d="M164 198 H916" stroke={VANG} strokeWidth={7} />{vach(9).map((_, i) => <circle key={i} cx={200 + i * 85} cy={222 + Math.abs(i - 4) * 4} r={12} fill={VANG} stroke={L} strokeWidth={3} />)}
      {/* hoành phi trơn viền vàng (không chữ) */}<R x={360} y={300} w={360} h={70} f={SON_D} k={6} r={6} /><rect x={374} y={312} width={332} height={46} fill="none" stroke={VANG} strokeWidth={4} />{vach(3).map((_, i) => <circle key={i} cx={460 + i * 80} cy={335} r={13} fill={VANG} opacity={0.85} />)}
      {/* khám thờ Quan */}<g><R x={330} y={390} w={420} h={400} f="#1A0806" k={9} /><Quang x={540} y={640} r={330} k={toi ? 0.9 : 0.6} c="#FF9A4A" />
        <g transform="translate(540 780)"><path d="M-100 0 V-230 Q-100 -290 -64 -300 H64 Q100 -290 100 -230 V0Z" fill="#C8902A" stroke={L} strokeWidth={7} /><path d="M-82 -220 H82 M-82 -130 H82" stroke="#FFE08A" strokeWidth={7} /><path d="M-64 -300 Q0 -360 64 -300" fill={VANG} stroke={L} strokeWidth={5} /><path d="M-86 -120 Q0 -150 86 -120 L92 -20 H-92Z" fill="#2450A4" stroke={L} strokeWidth={5} /><path d="M-86 -116 Q0 -144 86 -116" stroke={VANG} strokeWidth={4} fill="none" /></g>
        {[-1, 1].map((q) => <path key={q} d={`M${540 + q * 210} 390 Q${540 + q * 150} 520 ${540 + q * 196} 700 Q${540 + q * 226} 540 ${540 + q * 226} 390Z`} fill="#D8A030" stroke={L} strokeWidth={5} />)}</g>
      {/* án thờ sơn son */}<path d="M200 790 H880 V840 H200Z" fill={SON} stroke={L} strokeWidth={8} /><path d="M216 840 H864 V1050 H216Z" fill={SON_D} stroke={L} strokeWidth={8} /><path d="M240 870 H840 M240 1020 H840" stroke={VANG} strokeWidth={5} />{vach(4).map((_, i) => <path key={i} d={`M${280 + i * 150} 945 q35 -40 70 0 q-35 40 -70 0Z`} fill="none" stroke={VANG} strokeWidth={4} />)}
      {/* bát hương, nến, mâm quả trên án */}<g strokeLinejoin="round"><path d="M500 790 Q500 740 540 740 Q580 740 580 790Z" fill={DONG} stroke={L} strokeWidth={5} />{[-14, 0, 14].map((d) => <path key={d} d={`M${540 + d} 744 V690`} stroke="#C8302A" strokeWidth={4} />)}<path d={`M540 690 q${6 + Math.sin(f / 7) * 6} -40 0 -80 t${Math.sin(f / 9) * 8} -90`} stroke="#EEE" strokeWidth={6} fill="none" opacity={0.35} />
        <Nen1 x={300} y={790} s={0.9} /><Nen1 x={780} y={790} s={0.9} /><g transform="translate(400 790)"><ellipse rx={56} ry={10} fill={DONG} stroke={L} strokeWidth={4} />{[-22, 0, 22].map((d) => <circle key={d} cx={d} cy={-18 - Math.abs(d) * 0.3} r={17} fill="#F2A62E" stroke={L} strokeWidth={3} />)}</g><g transform="translate(680 790)"><ellipse rx={56} ry={10} fill={DONG} stroke={L} strokeWidth={4} />{[-22, 0, 22].map((d) => <circle key={d} cx={d} cy={-18 - Math.abs(d) * 0.3} r={17} fill="#E8483A" stroke={L} strokeWidth={3} />)}</g></g>
      {/* đôi hạc đồng, lọng hai bên */}{[-1, 1].map((q) => <g key={q} transform={`translate(${540 + q * 400} 1050)`} strokeLinejoin="round"><path d="M0 0 V-420" stroke={L} strokeWidth={10} /><path d="M-80 -400 Q0 -470 80 -400 L60 -380 Q0 -430 -60 -380Z" fill="#C8302A" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M${-70 + i * 35} -386 v34`} stroke={VANG} strokeWidth={4} />)}</g>)}
      {/* sàn gạch bát */}<rect x={-300} y={1060} width={1680} height={1000} fill={toi ? "#5A2E1E" : "#8A5A3A"} />{vach(9).map((_, i) => <path key={i} d={`M${-400 + i * 230} 2000 L${100 + i * 110} 1060`} stroke={GO_D} strokeWidth={4} opacity={0.5} />)}{[1160, 1300, 1480, 1720].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={GO_D} strokeWidth={4} opacity={0.5} />)}
      {!kieu && <Chieu q={[[220, 1080], [860, 1080], [1000, 1560], [80, 1560]]} n={14} />}
      {/* cột lim hai bên (tiền cảnh trung) */}{[-30, 1110].map((c) => <g key={c}><rect x={c - 70} y={0} width={140} height={2000} fill={GO} stroke={L} strokeWidth={9} /><rect x={c - 40} y={0} width={30} height={2000} fill={GO_S} opacity={0.5} /><rect x={c - 70} y={1880} width={140} height={60} fill="#7A7A72" stroke={L} strokeWidth={6} /></g>)}
      {toi && <g><Quang x={540} y={700} r={760} k={0.35} c="#FF8A3A" /><g fill="none" stroke="#F4EEE6" strokeLinecap="round" opacity={0.16}>{[300, 760].map((x, i) => <path key={x} d={`M${x} 760 q${30 + Math.sin(f / 20 + i) * 20} -200 0 -400 t${Math.sin(f / 16 + i) * 30} -300`} strokeWidth={40} />)}</g></g>}
    </g>
  );
};

/* ---------- người trong đền ---------- */
/** giá Quan Đệ Nhị trên ông đồng Lũy, đứng. kieu: chong (chống mũi kiếm xuống chiếu) · mua (múa kiếm, mũi kiếm chỉ lên trời, không chĩa người) · lung (quay lưng) */
const Quan: React.FC<{ x: number; y: number; s: number; kieu?: "chong" | "mua" | "lung"; o?: number; nhin?: number; flip?: boolean }> = ({ x, y, s, kieu = "chong", o, nhin = -6, flip }) => {
  const f = useCurrentFrame(), k = s / 2;
  if (kieu === "lung") return <g><Roi who="luyDung" x={x} y={y} s={s} lung t={[x - 110 * k, y - 330 * k]} p={[x + 120 * k, y - 440 * k]} /><Kiem x={x + 120 * k} y={y - 440 * k} s={0.9 * k} r={0} /></g>;
  if (kieu === "mua") { const a = Math.sin(f / 9) * 30; const tay: P2 = [x + 150 * k + Math.sin(f / 9) * 40 * k, y - 560 * k]; return <g><Roi who="luyDung" x={x + Math.sin(f / 12) * 10} y={y} s={s} e="determined" mieng="neutral" nhin={nhin} ng={Math.sin(f / 9) * 4} t={[x - 190 * k, y - 330 * k]} p={tay} flip={flip} /><Kiem x={tay[0]} y={tay[1]} s={0.9 * k} r={180 + a} /></g>; }
  const tay: P2 = [x, y - 330 * k], t: P2 = [x - 12 * k, y - 318 * k], p: P2 = [x + 12 * k, y - 342 * k];
  return <g><Roi who="luyDung" x={x} y={y} s={s} e="determined" mat="mo" mieng="neutral" o={o} nhin={nhin} t={t} p={p} flip={flip} /><Kiem x={tay[0]} y={tay[1]} s={0.6 * k} r={0} /><Roi who="luyDung" x={x} y={y} s={s} chiTay t={t} p={p} flip={flip} /></g>;
};
/** hàng người khiêng áo đỏ ngồi chiếu đầu, quay mặt về phía giá Quan. ngoài cùng (trái) là ông Tiệp, kế là Trường. tiep: dáng riêng của ông Tiệp */
const HangKhieng: React.FC<{ x: number; y: number; s: number; dx?: number; tiep?: "ngoi" | "dung" | "khong"; truongNhin?: number; ai?: "tiep" | "truong"; o?: number; quay?: boolean }> = ({ x, y, s, dx = 150, tiep = "ngoi", truongNhin = 6, o, quay }) => {
  const f = useCurrentFrame(), ds = ["b1", "b2", "b3", "b4", "b5", "b6"];
  return <g>
    {ds.map((w, i) => <Roi key={w} who={w} x={x + (i + 2) * dx} y={y - (i + 2) * 6} s={s * (1 - (i + 2) * 0.02)} quy e={quay ? "surprised" : "neutral"} mat={quay ? "to" : "mo"} nhin={quay ? -6 : 6} mieng="neutral" t={[x + (i + 2) * dx - 40 * s, y - 120 * s]} p={[x + (i + 2) * dx + 40 * s, y - 120 * s]} />)}
    <Roi who="truongDo" x={x + dx} y={y - 6} s={s * 0.98} quy e={quay ? "sad" : "neutral"} mat={quay ? "to" : "mo"} nhin={quay ? -7 : truongNhin} mieng="neutral" t={[x + dx - 40 * s, y - 120 * s]} p={[x + dx + 40 * s, y - 120 * s]} />
    {tiep === "ngoi" && <Roi who="tiepDo" x={x} y={y} s={s} quy e="sad" mat="xuong" mieng="sad" cui={6} t={[x - 40 * s, y - 120 * s]} p={[x + 40 * s, y - 120 * s]} />}
    {tiep === "dung" && <Roi who="tiepDo" x={x} y={y + 10} s={s * 1.05} e="sad" mat="mo" mieng="sad" o={o} nhin={6} ng={len(f, 0, 20, -8, 0)} t={[x - 50 * s, y - 150 * s]} p={[x + 30 * s, y - 120 * s]} />}
  </g>;
};
/** bàn thu lễ kê sát cột: mặt bàn y, sổ bìa xanh mở, ống bút, chồng phong bì. phung: ông Phụng ngồi sau bàn (ghi / đứng vái / gập sổ) */
const BanThu: React.FC<{ x: number; y: number; s?: number; phung?: "ghi" | "vai" | "gap" | "sup" | "khong"; o?: number; so?: "mo" | "gap" | "khong" }> = ({ x, y, s = 1, phung = "ghi", o, so = "mo" }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {phung === "ghi" && <Roi who="phung" x={0} y={-20} s={1.5} quy e="neutral" mat="xuong" mieng="neutral" cui={8} dau={6} t={[-60, -230]} p={[60 + Math.sin(f / 3) * 8, -200]} />}
    {phung === "vai" && <Roi who="phung" x={0} y={40} s={1.6} e="happy" mat="mo" mieng="happy" o={o} nhin={8} dau={6} t={[-6, -310]} p={[14, -310]} />}
    {phung === "gap" && <Roi who="phung" x={0} y={-20} s={1.5} quy e="surprised" mat="to" mieng="sad" nhin={6} t={[-120, -150 + Math.sin(f * 1.3) * 5]} p={[110, -150 + Math.sin(f * 1.5) * 5]} />}
    {phung === "sup" && <Roi who="phung" x={0} y={-20} s={1.5} quy e="sad" mat="xuong" mieng="sad" cui={14} dau={-8} t={[-50, -120]} p={[60, -120]} />}
    <path d="M-260 0 V180 M260 0 V180" stroke={L} strokeWidth={22} /><path d="M-260 0 V180 M260 0 V180" stroke={GO_S} strokeWidth={12} /><path d="M-300 -30 H300 V10 H-300Z" fill="#6A3A1E" stroke={L} strokeWidth={8} /><path d="M-290 0 H290 V150 H-290Z" fill="#B8241E" stroke={L} strokeWidth={6} /><path d="M-290 20 H290" stroke={VANG} strokeWidth={5} />
    {so === "mo" && <SoXanh x={-40} y={-56} s={0.22} r={0} trang="nay" />}{so === "gap" && <SoXanh x={-40} y={-56} s={0.22} trang="nay" gap={1} r={-80} />}
    <g transform="translate(200 -30)"><path d="M-24 0 V-70 H24 V0Z" fill="#8A6A3A" stroke={L} strokeWidth={4} />{[-10, 0, 12].map((d) => <path key={d} d={`M${d} -70 l${d * 0.3} -50`} stroke={L} strokeWidth={5} />)}</g>
    {vach(4).map((_, i) => <g key={i} transform={`translate(${170 - i * 6} ${-40 - i * 14}) rotate(${i * 3 - 4})`}><rect x={-60} y={-18} width={120} height={36} fill="#F6F2E4" stroke={L} strokeWidth={3} /></g>)}
  </g>;
};
/** khách dự hầu ngồi kín phía sau (quay lưng hoặc nghiêng) */
const Khach: React.FC<{ y: number; s: number; n?: number; x0?: number; x1?: number; seed?: number; lung?: boolean }> = ({ y, s, n = 6, x0 = 100, x1 = 980, seed = 0, lung = true }) => <g>{vach(n).map((_, i) => { const w = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"][(i + seed) % 8]; return <Roi key={i} who={w} x={x0 + ((x1 - x0) * (i + 0.5)) / n + r01(i, seed + 3) * 20} y={y + (i % 2) * 14} s={s} quy lung={lung} t={[0, 0]} p={[0, 0]} khongT khongP />; })}</g>;
/** cung văn ngồi ôm đàn nguyệt bên phải chiếu; ngung: tay rời dây đàn */
const CungVan: React.FC<{ x: number; y: number; s: number; ngung?: boolean }> = ({ x, y, s, ngung }) => {
  const k = s / 2, t: P2 = [x - 40 * k, y - 330 * k], p: P2 = ngung ? [x + 40 * k, y - 120 * k] : [x - 10 * k, y - 190 * k];
  return <g><Roi who="cv" x={x} y={y} s={s} quy e={ngung ? "surprised" : "neutral"} mat={ngung ? "to" : "mo"} mieng="neutral" nhin={-6} dau={-4} t={t} p={p} flip /><DanNguyet x={x - 10 * k} y={y - 170 * k} s={0.7 * k} r={-22} rung={!ngung} /><Roi who="cv" x={x} y={y} s={s} quy chiTay t={t} p={p} flip /></g>;
};
const Hau: React.FC = () => <g><Roi who="hd1" x={300} y={1240} s={1.25} quy e="neutral" mieng="neutral" nhin={5} /><Roi who="hd2" x={780} y={1240} s={1.25} quy e="neutral" mieng="neutral" nhin={-5} flip /></g>;

/** kiệu đặt ngang trên hai giá gỗ giữa gian; hai đòn dài nằm ngang (đòn trước: chỗ bố ở đầu trái có vải lót vai). lun: đòn chỗ bố lún xuống (px) */
const KieuGia: React.FC<{ toi?: boolean; lun?: number; vaiBo?: boolean }> = ({ toi, lun = 0, vaiBo = true }) => (
  <g>{[200, 880].map((c) => <g key={c}><path d={`M${c - 70} 1560 L${c} 1330 L${c + 70} 1560`} stroke={L} strokeWidth={22} fill="none" /><path d={`M${c - 70} 1560 L${c} 1330 L${c + 70} 1560`} stroke={toi ? GO_D : GO_S} strokeWidth={12} fill="none" /></g>)}
    <Don a={[-80, 1290]} b={[1160, 1290]} w1={30} w2={30} /><KieuNgang x={540} y={1300} s={0.78} />
    <g transform={`rotate(${lun * 0.12} 1160 1336)`}><Don a={[-120, 1336 + lun]} b={[1200, 1336]} w1={38} w2={38} />{vaiBo && <VaiLot x={60} y={1334 + lun * 0.9} r={0} w={38} />}<VaiLot x={1010} y={1336} r={0} w={38} /></g>
    {!toi && <path d="M-80 1326 H1180" stroke="#FFF" strokeWidth={5} opacity={0.35} />}</g>
);
const Den: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Den", variant);
  const tr = has("matQuan") ? "translate(-1380 -1700) scale(3.2)" : has("gan") ? "translate(-330 -500) scale(1.6)" : has("trai") ? "translate(-40 -760) scale(1.7)" : has("phai") ? "translate(-640 -700) scale(1.6)" : has("ban") ? "translate(-60 -1180) scale(2.2)" : undefined;
  return (
    <g>
      <g transform={tr}>
        <Gian kieu={has("kieu") || has("canh")} khuya={has("canh")} toi={!has("kieu")} />
        {/* 1 · bìa · 22: giá Quan đứng giữa chiếu chống mũi kiếm, quay về hàng người khiêng (trái dưới) */}
        {(has("hoi") || has("bia")) && <g><Khach y={1880} s={1.4} n={5} x0={420} x1={1100} seed={2} /><Hau /><Quan x={640} y={1430} s={2.2} o={has("bia") ? 0 : noi} nhin={-7} /><HangKhieng x={150} y={1990} s={1.5} dx={170} /><CungVan x={980} y={1420} s={1.5} ngung /></g>}
        {/* 20 · tối hầu, đền đông kín: bàn thu lễ bên cột trái, bà Hưởng đặt phong bì; người khiêng ngồi chiếu đầu bên phải */}
        {has("thu") && <g><Hau /><CungVan x={950} y={1380} s={1.4} /><BanThu x={250} y={1260} s={0.95} /><Roi who="huong" x={500} y={1500} s={1.7} e="sad" mat="xuong" mieng="sad" cui={8} nhin={-4} t={[380, 1170 + Math.sin(f * 1.5) * 4]} p={[420, 1180]} /><PhongBi x={380} y={1170 + Math.sin(f * 1.5) * 4} s={0.3} r={-10} day /><HangKhieng x={560} y={1720} s={1.25} dx={70} /><Khach y={1900} s={1.5} n={6} x0={-40} x1={1120} /></g>}
        {/* 21 · giá Quan múa kiếm (mũi kiếm lên trời) · 21b đứng phắt, chống kiếm, cung văn ngừng tay */}
        {has("mua") && <g><Hau /><Quan x={560} y={1400} s={2.1} kieu="mua" nhin={-4} /><CungVan x={960} y={1420} s={1.5} /><HangKhieng x={80} y={1880} s={1.4} dx={150} /><Khach y={1900} s={1.4} n={3} x0={700} x1={1120} seed={4} /></g>}
        {has("phat") && <g><Hau /><Quan x={600} y={1400} s={2.1} nhin={-8} /><CungVan x={960} y={1420} s={1.5} ngung /><HangKhieng x={80} y={1880} s={1.4} dx={150} quay /><Khach y={1900} s={1.4} n={3} x0={700} x1={1120} seed={4} /></g>}
        {/* 22 · cận mặt ông đồng (phóng matQuan) */}
        {has("matQuan") && <Quan x={600} y={1400} s={2.1} o={noi} nhin={-8} />}
        {/* 23 · ông Phụng đứng dậy sau bàn thu, chắp tay vái, cười gượng; giá Quan vẫn quay về hàng khiêng */}
        {has("phung") && <g><Quan x={760} y={1380} s={1.9} nhin={-8} /><BanThu x={330} y={1360} s={1.1} phung="vai" o={noi} /><HangKhieng x={60} y={1900} s={1.3} dx={140} quay /></g>}
        {/* 23b · nhìn qua vai giá Quan (quay lưng, phải) về hàng tám người khiêng ngồi chiếu */}
        {has("hang") && <g><HangKhieng x={140} y={1440} s={1.35} dx={110} /><Khach y={1180} s={1.0} n={6} x0={120} x1={960} lung={false} seed={1} /><Quan x={880} y={2100} s={3.0} kieu="lung" /></g>}
        {/* 24 · ông Tiệp chống tay đứng dậy ở đầu hàng; Trường quay sang · 25 cận ông Tiệp nói */}
        {has("tiep") && <g><Quan x={940} y={1300} s={1.6} nhin={-8} /><HangKhieng x={260} y={1820} s={1.9} dx={190} tiep="dung" o={noi} truongNhin={-8} quay /></g>}
        {/* 25b · toàn cảnh: ông Tiệp đứng nói với cả đền; ông Phụng ngồi sụp sau bàn thu */}
        {has("toan") && <g><Quan x={640} y={1360} s={1.9} nhin={-8} /><BanThu x={190} y={1200} s={0.8} phung="sup" /><HangKhieng x={330} y={1760} s={1.3} dx={110} tiep="dung" o={noi} quay /><Khach y={1900} s={1.4} n={5} x0={600} x1={1120} lung={false} seed={5} /></g>}
        {/* 26 · bà Mến bước tới bàn thu lễ, cầm sổ lật ngược */}
        {has("men") && <g><Quan x={880} y={1320} s={1.6} nhin={-8} /><BanThu x={360} y={1360} s={1.15} phung="sup" so="khong" /><Roi who="baMen" x={620} y={1640} s={2.0} e="determined" mat="xuong" mieng="neutral" o={noi} t={[460, 1150]} p={[640, 1160]} /><SoXanh x={550} y={1140} s={0.26} trang="dau" r={-6} /><Roi who="baMen" x={620} y={1640} s={2.0} chiTay t={[460, 1150]} p={[640, 1160]} /></g>}
        {/* 27b · cuối chiếu: bà Uyển buông rơi cái nón */}
        {has("non") && <g><Khach y={1500} s={1.3} n={4} x0={60} x1={1000} seed={3} lung={false} /><Roi who="uyen" x={560} y={1860} s={2.2} quy e="cry" mat="khoc" mieng="sad" t={[430, 1600]} p={[690, 1600]} /><NonLa x={len(f, 0, 14, 700, 820)} y={len(f, 0, 14, 1500, 1800)} s={0.9} r={len(f, 0, 14, 0, 30)} /></g>}
        {/* 27c · cận Trường nghẹn hỏi bố (phóng) */}
        {has("truong") && <g><Roi who="tiepDo" x={220} y={1460} s={2.0} e="sad" mat="xuong" mieng="sad" cui={8} dau={6} /><Roi who="truongDo" x={660} y={1700} s={2.9} quy e="cry" mat="khoc" mieng="sad" o={noi} nhin={-8} dau={-6} /></g>}
        {/* 28 · giá Quan đặt kiếm ngang lên án, vái, rồi thăng: ông đồng ngồi sụp */}
        {has("thang") && <g><Hau /><g transform="translate(540 780) rotate(90)"><Kiem x={0} y={-260} s={0.95} /></g><Roi who="luy" x={540} y={1320} s={1.9} quy e="sad" mat="nham" mieng="neutral" cui={len(f, 20, 50, 0, 20)} dau={len(f, 20, 50, 0, -10)} t={[450, 1040]} p={[630, 1040]} /><CungVan x={960} y={1420} s={1.5} ngung /><HangKhieng x={60} y={1900} s={1.3} dx={140} quay /></g>}
        {/* 28b · cận bàn thu: ông Phụng với tay gập sổ, tay run (phóng ban) */}
        {has("gapSo") && <g><BanThu x={330} y={1360} s={1.15} phung="gap" so={f > 30 ? "gap" : "mo"} /></g>}
        {/* 10 · ngày: kiệu đặt trên giá giữa gian, hai đòn bóng lên vì vai người */}
        {has("kieu") && <g><KieuGia toi={false} /></g>}
        {/* 12 · đêm canh kiệu: đèn dầu, Trường nằm chiếu cạnh kiệu; đòn bên trái (chỗ bố) lún như có người ghé vai */}
        {has("canh") && <g><KieuGia toi lun={Math.max(0, Math.sin(f / 14)) * 10} />
          <Chieu q={[[300, 1600], [1000, 1600], [1100, 1900], [200, 1900]]} n={10} /><Roi who="truongDo" x={720} y={1840} s={1.9} quy e="surprised" mat="to" mieng="neutral" nhin={-8} dau={4} /><DenDau x={960} y={1660} s={0.9} />
          <rect x={-300} y={-300} width={1680} height={2600} fill="#06040A" opacity={0.35} /><Quang x={900} y={1500} r={560} k={0.55} c="#FFB050" /></g>}
        {/* 12b · sáng: cận lòng kiệu, mảnh vải đỏ lót vai gấp vuông đặt ngay ngắn trên ngai */}
        {has("ngai") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A140C" opacity={0.55} /><KieuTruoc x={540} y={2250} s={2.5} vai toi /><Quang x={540} y={1300} r={420} k={0.35} c="#FFE0B0" /></g>}
        {/* 26b · 27 · cận cuốn sổ thu bìa xanh: trang đầu (mười năm trước) / các trang sau; dòng cần đọc sáng dần */}
        {(has("so") || has("so2")) && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#1A0A06" opacity={0.75} /><Quang x={540} y={900} r={700} k={0.5} c="#FFB060" /><SoXanh x={540} y={900} s={1.0} r={-3} trang={has("so") ? "dau" : "sau"} nhan={len(f, 20, 60, 0, 1)} /></g>}
      </g>
      <Oi k={has("canh") ? 0.7 : 0.45} c="#0C0604" />
      {has("bia") && <DaiToi y={1050} h={900} k={0.5} />}
    </g>
  );
};

export const DEN_BG: Record<string, BgTap> = {
  kieuDungDen: {
    label: "Đền làng Đông Chiều (dựng): gian giữa gỗ lim, cửa võng vàng, khám Quan ngai phủ khăn lam, án sơn son, chiếu cói đỏ, cột lim; bàn thu lễ sát cột trái (sổ bìa xanh). Người vẽ sẵn",
    variants: { hoi: "giá Quan Đệ Nhị áo lam rồng vàng chống mũi kiếm, quay về hàng tám người khiêng áo đỏ ngồi chiếu (cảnh 1, 22)", bia: "ảnh bìa (như hoi, không mở miệng, dải tối dưới)", thu: "tối hầu đông kín: ông Phụng ghi sổ ở bàn thu, bà Hưởng đặt phong bì", mua: "giá Quan múa kiếm, mũi kiếm lên trời", phat: "giá Quan đứng phắt chống kiếm, cung văn ngừng tay", matQuan: "cận mặt ông đồng", phung: "ông Phụng đứng vái cười gượng", hang: "qua vai giá Quan nhìn hàng người khiêng", tiep: "ông Tiệp chống tay đứng dậy, Trường quay sang", toan: "toàn cảnh ông Tiệp đứng nói, ông Phụng ngồi sụp", men: "bà Mến cầm sổ thu lật ngược", non: "bà Uyển buông rơi cái nón", truong: "cận Trường nghẹn, bố cúi đầu", thang: "kiếm đặt ngang án, ông đồng ngồi sụp", gapSo: "ông Phụng gập sổ, tay run", ngai: "cận lòng kiệu: vải đỏ gấp vuông trên ngai (điềm 1)", so: "cận sổ thu trang đầu: Dừng nhắc nhà Tiệp 20tr, Đòn: Tiệp, Công: không (dòng sáng dần)", so2: "cận sổ các trang sau: Công đòn: Tiệp 2tr", kieu: "ban ngày: kiệu đặt trên giá giữa gian, hai đòn bóng, vải lót vai đỏ", canh: "đêm canh kiệu: đèn dầu, Trường nằm chiếu, đòn chỗ bố lún", noi: "người vẽ sẵn mở miệng theo giọng cảnh", gan: "phóng gần giữa gian", trai: "phóng bên trái", phai: "phóng bên phải", ban: "phóng sát bàn thu" },
    render: (v) => <Den variant={v} />,
  },
};
