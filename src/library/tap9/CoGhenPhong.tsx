import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, BuiChe, Chu, DenSap, DienTrong, DoiXa, Khoi, len, LN, Oi, P, PhongTro, Quang, R, r01, Suong, Troi, useHas } from "./CoGhenChung";
import { AnhBuoi, Ng, Rn } from "./CoGhenNguoi";

const vach = (n: number) => Array.from({ length: n });
/** Bon nằm ngủ trên gối (gốc = giữa gối), mặt nạ khí dung khi kd; má hồng khi khoe */
const BonNam: React.FC<{ x: number; y: number; s?: number; kd?: boolean; chan?: string }> = ({ x, y, s = 1, kd, chan = "#E8EEF4" }) => { const f = useCurrentFrame(), th = Math.sin(f / 14) * 4; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <ellipse cx={0} cy={10} rx={150} ry={50} fill="#F6F6F2" stroke={LN} strokeWidth={5} /><circle cx={-10} cy={-30} r={62} fill="#F0CCA8" stroke={LN} strokeWidth={5} /><path d="M-70 -40 Q-60 -100 0 -96 Q50 -96 54 -60 Q20 -80 -20 -70 Q-50 -70 -70 -40Z" fill="#1F181E" stroke={LN} strokeWidth={4} />
  <path d="M-38 -30 q10 7 20 0 M2 -30 q10 7 20 0" stroke={LN} strokeWidth={4} fill="none" strokeLinecap="round" />
  {kd ? <g><P d="M-44 -14 Q-10 -30 24 -14 Q30 20 -10 30 Q-50 20 -44 -14Z" f="#BFF0D8" w={4} o={0.85} /><path d="M-10 30 Q-20 90 60 120 T200 140" stroke="#BFE0D0" strokeWidth={10} fill="none" /><path d="M-44 -4 Q-90 -30 -70 -70 M24 -4 Q60 -20 50 -56" stroke="#3A8A6A" strokeWidth={3} fill="none" />{vach(3).map((_, i) => <circle key={i} cx={-10 + Math.sin(f / 8 + i) * 16} cy={-26 - ((f * 1.2 + i * 20) % 60)} r={7} fill="#F4FFFA" opacity={0.5 * (1 - ((f * 1.2 + i * 20) % 60) / 60)} />)}</g> : <path d="M-18 2 Q-10 8 -2 2" stroke={LN} strokeWidth={3} fill="none" />}
  {/* chăn */}<P d={`M-60 20 Q40 ${-10 + th} 520 30 V160 Q240 190 -60 150Z`} f={chan} w={5} />{vach(5).map((_, i) => <circle key={i} cx={60 + i * 90} cy={90 + (i % 2) * 20} r={10} fill="#8AB8E0" opacity={0.7} />)}</g>; };

/* ---------- VIỆN HUYỆN, phòng nhi (coGhenVien) ---------- */
const CVien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), toi = has("dem");
  if (has("hanhLang")) return <g><R x={-300} y={-300} w={1680} h={2600} f={toi ? "#1A2228" : "#D8E4DC"} k={0} />{/* trần đèn tuýp */}{[200, 700].map((a) => <g key={a}><R x={a - 120} y={90} w={240} h={22} f="#F4FAFF" k={4} /><Quang x={a} y={110} r={300} k={0.55} c="#E8F4FF" /></g>)}
    <R x={-300} y={1000} w={1680} h={60} f="#6AA890" k={0} /><R x={-300} y={1060} w={1680} h={300} f={toi ? "#2A3A36" : "#A8C8B8"} k={0} />
    {/* cửa kính phòng bệnh, Bon ngủ phía sau */}<R x={520} y={300} w={500} h={1000} f={toi ? "#22343A" : "#BFD8E0"} k={9} /><svg x={540} y={320} width={460} height={960} overflow="hidden"><rect width={460} height={960} fill={toi ? "#263A44" : "#D0E4EA"} /><R x={30} y={520} w={420} h={30} f="#E8ECF0" k={4} /><BonNam x={120} y={500} s={0.6} kd /><R x={340} y={340} w={70} h={120} f="#E8ECF0" k={4} /><Quang x={230} y={420} r={240} k={0.35} c="#FFF2D8" /></svg><path d="M540 360 L1000 1240" stroke="#FFF" strokeWidth={14} opacity={0.18} /><R x={720} y={350} w={100} h={40} f="#E8EEF4" k={4} /><Chu x={770} y={378} s={22} c="#2A6A5A" a="middle" b={800}>NHI 3</Chu>
    {/* ghế băng inox */}<g transform="translate(160 1430)"><R x={-200} y={-90} w={400} h={30} f="#C8CCD4" k={5} /><R x={-200} y={-180} w={400} h={20} f="#C8CCD4" k={5} />{[-180, 180].map((a) => <path key={a} d={`M${a} -60 V40`} stroke={LN} strokeWidth={8} />)}</g>
    <P d="M-300 1360 H1380 V2300 H-300Z" f={toi ? "#2A3036" : "#C8CCC4"} w={6} />{vach(6).map((_, i) => <path key={i} d={`M${-300 + i * 300} 1360 L${-500 + i * 360} 2300`} stroke={toi ? "#22282C" : "#B0B4AC"} strokeWidth={4} />)}<Oi k={toi ? 0.5 : 0.25} c="#08141A" /></g>;
  return <g><R x={-300} y={-300} w={1680} h={2600} f={toi ? "#18262A" : "#CFE4D8"} k={0} />{/* tường ốp gạch men xanh */}<R x={-300} y={760} w={1680} h={500} f={toi ? "#1E3034" : "#B4D4C8"} k={0} />{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 150} 760 V1260`} stroke={toi ? "#14242A" : "#98BCAE"} strokeWidth={3} />)}{vach(4).map((_, i) => <path key={i} d={`M-300 ${760 + i * 125} H1380`} stroke={toi ? "#14242A" : "#98BCAE"} strokeWidth={3} />)}
    {/* cửa sổ, rèm */}<R x={620} y={240} w={380} h={420} f={toi ? "#0A1424" : "#E8F2F6"} k={8} /><path d="M810 240 V660 M620 450 H1000" stroke={LN} strokeWidth={6} />{toi && <circle cx={900} cy={340} r={40} fill="#E8EEFF" />}<P d={`M600 220 Q${640 + Math.sin(f / 20) * 10} 440 620 700 H700 Q680 440 690 220Z`} f="#E8D8B8" w={5} />
    {/* tranh cổ động vẽ hươu cao cổ, đồng hồ */}<R x={100} y={300} w={240} h={300} f="#FFF6E0" k={6} /><path d="M180 560 V420 Q170 360 210 350" stroke="#E8A24A" strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={214} cy={344} r={20} fill="#E8A24A" /><Chu x={220} y={590} s={20} c="#2A6A5A" a="middle" b={800}>RỬA TAY SẠCH</Chu>
    <circle cx={480} cy={360} r={60} fill="#FFF" stroke={LN} strokeWidth={6} /><path d={`M480 360 L480 320 M480 360 L${toi ? 510 : 500} ${toi ? 370 : 380}`} stroke={LN} strokeWidth={5} />
    {/* giường sắt trắng, Bon nằm thở khí dung, máy khí dung, cọc truyền */}<R x={180} y={1150} w={860} h={40} f="#F2F4F6" k={6} /><R x={180} y={1190} w={860} h={110} f={toi ? "#5A6A78" : "#7AA0C0"} k={6} />{[200, 1000].map((a) => <R key={a} x={a} y={1300} w={22} h={180} f="#F2F4F6" k={5} />)}<R x={160} y={920} w={36} h={560} f="#F2F4F6" k={6} />
    <BonNam x={300} y={1130} s={1.05} kd={!has("khoi")} chan={toi ? "#8AA0B8" : "#E8EEF4"} />
    {!has("khoi") && <g transform="translate(110 1260)"><R x={-90} y={-120} w={180} h={120} f="#F4F6F8" k={6} r={12} /><circle cx={-40} cy={-60} r={18} fill="#5AC88A" stroke={LN} strokeWidth={3} /><R x={10} y={-90} w={60} h={40} f="#3A4A5A" k={3} /><Chu x={40} y={-62} s={20} c="#8AFFB0" a="middle" b={800}>{toi ? "ON" : "ON"}</Chu><R x={-110} y={0} w={220} h={300} f="#C8CCD4" k={6} /></g>}
    <g transform="translate(1040 1200)"><path d="M0 0 V-900" stroke={LN} strokeWidth={8} /><path d="M0 0 V-900" stroke="#D8DCE4" strokeWidth={4} /><R x={-40} y={-900} w={80} h={120} f="#E8F6FF" k={4} r={10} o={0.9} /></g>
    {/* đêm: Thắm ngồi ghế nhựa gục bên giường, điện thoại sáng trên mép chăn */}
    {has("gat") && <g><Ng who="tham" x={800} y={1720} size={640} p="sit" e="sad" flip seed={3} /><g transform="translate(600 1236)"><R x={-30} y={-14} w={60} h={28} f="#1A1C22" k={3} r={4} />{has("sang") && <g><R x={-26} y={-10} w={52} h={20} f="#CFE6FF" k={0} r={2} /><Quang x={0} y={0} r={130} k={0.9} c="#9AC8FF" /></g>}</g></g>}
    <P d="M-300 1480 H1380 V2300 H-300Z" f={toi ? "#22282C" : "#D8DCD4"} w={6} />{vach(8).map((_, i) => <path key={i} d={`M${-300 + i * 220} 1480 L${-520 + i * 280} 2300`} stroke={toi ? "#1A2024" : "#BCC0B8"} strokeWidth={4} />)}
    {toi && <Quang x={540} y={1000} r={600} k={0.2} c="#8AB8E0" />}<Oi k={toi ? 0.55 : 0.22} c="#08141A" /></g>;
};

/* ---------- NHÀ TRỌ (coGhenTro) ---------- */
const CTro: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), toi = has("dem"), rung = has("rung") ? Math.sin(f * 2.2) * 4 : 0;
  return <g><PhongTro g={toi ? "dem" : "ngay"} thung={has("thung")} />
    {has("rung") && <g><BonNam x={60} y={1040} s={0.85} chan="#C86A7A" /><Rn ai="tham" x={420} y={1360} s={1.3} ngoi e="surprised" mat="to" t={[300, 1180]} p={[500, 1150]} gt={-1} gp={1} nhin={4} them={{ shirt: "#6A2E2A" }} />
      <g transform={`translate(${380 + rung} 1050) rotate(${rung})`}><R x={-50} y={-24} w={100} h={48} f="#1A1C22" k={4} r={8} /><R x={-44} y={-18} w={88} h={36} f="#E8F2FF" k={0} r={4} /><Quang x={0} y={0} r={240} k={1} c="#9AC8FF" />{[0, 1].map((i) => <path key={i} d={`M${-70 - i * 16} -10 q-10 10 0 20 M${70 + i * 16} -10 q10 10 0 20`} stroke="#E8F2FF" strokeWidth={4} fill="none" opacity={(f % 12) < 6 ? 0.9 : 0.2} />)}</g></g>}
    {/* video gọi: điện thoại dựng trên thùng, chồng ở cổng khu công nghiệp */}
    {has("video") && <g transform="translate(720 1210)"><R x={-90} y={-170} w={180} h={300} f="#1A1C22" k={6} r={18} /><svg x={-80} y={-156} width={160} height={270} overflow="hidden"><rect width={160} height={270} fill="#A8C8E0" /><R x={0} y={150} w={160} h={120} f="#C8C8C0" k={0} /><R x={10} y={60} w={140} h={90} f="#E8E4D8" k={3} /><Chu x={80} y={90} s={13} c="#2A5A8A" a="middle" b={800}>KHU CÔNG NGHIỆP</Chu><svg x={30} y={90} width={100} height={200} overflow="visible"><Ng who="chong" x={50} y={200} size={190} e="happy" p="wave" seed={2} /></svg><R x={110} y={10} w={40} h={60} f="#9A3E34" k={2} r={4} /></svg><path d="M-40 130 L-70 170 M40 130 L70 170" stroke={LN} strokeWidth={8} /></g>}
    {has("oto") && <g><R x={760} y={1560} w={160} h={8} f="#8A6A4A" k={0} /></g>}
    <Oi k={toi ? 0.6 : 0.2} c="#0A0E18" /></g>;
};

/* ---------- CẦU THANG lên điện (coGhenCau): hẹp, dốc lên trái; cửa trên cùng hắt đỏ ---------- */
const CCau: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), toi = has("toi");
  const bac = (i: number) => ({ x: 700 - i * 70, y: 1900 - i * 110 });
  return <g><R x={-300} y={-300} w={1680} h={2600} f={toi ? "#1A1420" : "#D8C8D0"} k={0} />{/* tường, tay vịn, ô thoáng */}
    <R x={-300} y={-300} w={420} h={2600} f={toi ? "#120E18" : "#B8A8B8"} k={0} /><path d="M120 -300 V2300" stroke={LN} strokeWidth={6} />
    {/* cửa trên cùng: điện, ánh đỏ */}<R x={-120} y={160} w={260} h={420} f="#C8283A" k={8} /><Quang x={10} y={380} r={420} k={toi ? 1 : 0.6} c="#FF2A3A" /><path d="M-100 580 V170" stroke="#3E8AFF" strokeWidth={4} opacity={0.6} />
    {vach(12).map((_, i) => { const b = bac(i); return <g key={i}><P d={`M${b.x - 40} ${b.y} H1380 V${b.y + 110} H${b.x - 40}Z`} f={toi ? (i % 2 ? "#2A2230" : "#241C2A") : i % 2 ? "#B8A090" : "#C8B0A0"} w={5} /><path d={`M${b.x - 40} ${b.y} H1380`} stroke={toi ? "#4A3A4A" : "#E8D8C8"} strokeWidth={6} /></g>; })}
    <path d="M1100 600 L1100 2000" stroke={LN} strokeWidth={6} /><path d="M1060 520 Q700 900 200 1500" stroke={LN} strokeWidth={14} fill="none" /><path d="M1060 520 Q700 900 200 1500" stroke={toi ? "#5A3A2A" : "#8A5A3A"} strokeWidth={7} fill="none" />{vach(8).map((_, i) => <path key={i} d={`M${1000 - i * 110} ${580 + i * 120} v140`} stroke={LN} strokeWidth={5} />)}
    {/* ô thoáng hoa gió, dép để bậc dưới */}<R x={850} y={200} w={300} h={240} f={toi ? "#2A2434" : "#E8E0D8"} k={6} />{vach(4).map((_, i) => <circle key={i} cx={890 + (i % 2) * 110 + 30} cy={260 + Math.floor(i / 2) * 110} r={40} fill="none" stroke={LN} strokeWidth={5} />)}{vach(4).map((_, i) => <P key={i} d={`M${760 + i * 70} 1960 q20 -14 40 0 v10 h-40Z`} f={["#C8281E", "#3A6AA8", "#E8B84A", "#5A5A5A"][i]} w={3} />)}
    {has("len") && <Ng who="tham" x={560} y={1690} size={620} p="idle" back seed={4} />}
    {toi && <Bui n={8} c="#FFB8C8" o={0.3} />}<Oi k={toi ? 0.6 : 0.25} /></g>;
};

/* ---------- HỒI ỨC (coGhenNho): màu ảnh cũ ngả nâu, viền mờ, hạt phim ---------- */
const Phim: React.FC = () => { const f = useCurrentFrame(); return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#C89A60" opacity={0.3} />{vach(30).map((_, i) => <circle key={i} cx={r01(i + f % 7, 71) * 1080} cy={r01(i + f % 5, 72) * 1920} r={1.5 + r01(i, 73) * 2} fill="#FFF8E8" opacity={0.4} />)}{f % 23 < 2 && <path d={`M${r01(f, 74) * 1080} 0 V1920`} stroke="#FFF8E8" strokeWidth={3} opacity={0.4} />}<Oi k={0.7} c="#2A1A0E" /></g>; };
const CNho: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame();
  if (has("dienCu")) return <g><DienTrong g="dem" khung="khong" />{/* canh hầu mười hai năm trước: thầy (tóc còn đen) hầu giữa chiếu, khách đông; máy rung trên kệ, không ai nghe */}
    <Ng who="hd1" x={260} y={1450} size={430} p="sit" seed={3} /><Ng who="cv" x={1000} y={1620} size={520} p="sit" flip seed={8} /><Rn ai="khacGia" x={540} y={1500} s={1.25} ngoi e="happy" t={[400 + Math.sin(f / 7) * 50, 1170]} p={[680 - Math.sin(f / 7) * 50, 1170]} gt={1} gp={-1} them={{ hairColor: "#3A3236", wrinkles: false, shirt: "#C83A3A" }} />
    {[["k3", 90, 1700, 520], ["k1", 250, 1760, 560], ["k6", 860, 1740, 540], ["k2", 1010, 1700, 520]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} p="cheer" e="happy" back seed={i * 3} />)}
    <g transform={`translate(${170 + Math.sin(f * 2) * 3} 860)`}><R x={-40} y={-70} w={80} h={140} f="#3A3E48" k={5} r={10} /><R x={-32} y={-58} w={64} h={70} f="#CFFFB8" k={0} r={3} /><Chu x={0} y={-24} s={20} c="#2A4A2A" a="middle" b={800}>Mẹ</Chu><Quang x={0} y={-20} r={90} k={0.8} c="#CFFFB8" />{[0, 1].map((i) => <path key={i} d={`M${-56 - i * 14} -10 q-8 10 0 20 M${56 + i * 14} -10 q8 10 0 20`} stroke="#E8FFE0" strokeWidth={4} fill="none" opacity={(f % 12) < 6 ? 0.9 : 0.2} />)}</g><Phim /></g>;
  return <g><Troi g="ngay" y={900} /><DoiXa g="ngay" y={840} /><path d="M-300 1260 Q300 1200 700 1240 Q1100 1270 1400 1220 V2300 H-300Z" fill="#7A9A5A" stroke={LN} strokeWidth={6} />{/* đền còn nguyên, chè được tỉa */}
    <DenSap x={540} y={1300} s={0.82} g="ngay" lop={1} ban />{vach(6).map((_, i) => <BuiChe key={i} x={-60 + i * 230} y={1500 + (i % 2) * 60} s={0.5} g="ngay" k={i} />)}
    {has("cuBe") && <g><Ng who="buoi" x={460} y={1840} size={680} p="hold" e="happy" seed={2} them={{ hairColor: "#6A6460", hunch: false }} /><Ng who="bon" x={620} y={1860} size={360} p="idle" e="happy" seed={6} them={{ shirt: "#E8E0D0", tap: "", pants: "#5A4A3A" }} /></g>}
    {has("diDi") && <g><Ng who="buoi" x={470} y={1360} size={330} p="wave" e="sad" seed={2} them={{ hairColor: "#B8B4AE" }} /><g transform={`translate(${len(f, 0, 240, 0, 160)} ${len(f, 0, 240, 0, 80)})`}><Ng who="khacTre" x={700} y={1880} size={720} p="hold" back seed={3} them={{ prop: "tui" }} /></g></g>}
    <Suong y={1200} n={3} o={0.25} c="#F2E8D8" /><Phim /></g>; };

/* ---------- BÌA: đêm điện đỏ, thầy chỉ tay, Thắm ôm Bon; mọi thứ chính trên y≈1130 ---------- */
const CBia: React.FC = () => <g><g transform="translate(540 600) scale(0.95) translate(-540 -1100)"><DienTrong g="dem" khung="up" den={1} /></g>
  <Rn ai="khac" x={790} y={1180} s={1.55} e="angry" t={[380, 640]} p={[860, 880]} gt={1} gp={-1} nhin={-5} flip /><Rn ai="tham" x={250} y={1200} s={1.45} ngoi e="cry" mat="khoc" t={[200, 1030]} p={[380, 960]} gt={-1} gp={1} dau={6} /><Ng who="bon" x={400} y={1230} size={420} e="sad" p="scared" seed={2} /><circle cx={362} cy={962} r={14} fill="#E8BE98" stroke={LN} strokeWidth={3} />
  <Quang x={540} y={900} r={600} k={0.4} c="#FF2A3A" /><Oi k={0.45} /></g>;

export const PHONG_BG: Record<string, BgTap> = {
  coGhenVien: { label: "Viện huyện, phòng nhi: tường gạch men xanh, giường sắt trắng, bé Bon nằm thở khí dung, máy khí dung, cọc truyền; ngồi cạnh giường y≈1640", variants: { ngay: "ngày (mặc định)", dem: "đêm", khoi: "Bon đã đỡ, bỏ mặt nạ", gat: "Thắm ngồi gục bên giường", sang: "(với gat) điện thoại sáng trên mép chăn", hanhLang: "hành lang: cửa kính phòng Nhi 3, Bon ngủ phía sau, ghế băng inox; người đứng y≈1800" }, render: (v) => <CVien variant={v} /> },
  coGhenTro: { label: "Phòng trọ: tường vôi xanh loang, giường sắt chăn hoa, móc áo, quạt đứng, sàn gạch hoa cũ; ngồi giường y≈1300, ngồi sàn y≈1700", variants: { dem: "đêm", rung: "(đêm) điện thoại rung trên gối, Bon ngủ, Thắm bật dậy", thung: "thùng các-tông xếp đồ", video: "điện thoại dựng gọi video, chồng ở cổng khu công nghiệp" }, render: (v) => <CTro variant={v} /> },
  coGhenCau: { label: "Cầu thang hẹp lên điện tầng hai, cửa trên cùng hắt đỏ, tay vịn gỗ, ô thoáng hoa gió; người đứng bậc y≈1800–1900", variants: { toi: "tối", len: "Thắm leo lên (quay lưng)" }, render: (v) => <CCau variant={v} /> },
  coGhenNho: { label: "Hồi ức màu ảnh cũ: đền cụ Bưởi còn nguyên trên đồi chè; điện mười hai năm trước", outdoor: true, variants: { cuBe: "cụ Bưởi dắt đứa bé", diDi: "anh Khắc xách túi bỏ đi, cụ đứng ở cửa đền", dienCu: "điện mười hai năm trước: canh hầu đông, máy rung trên kệ" }, render: (v) => <CNho variant={v} /> },
  coGhenBia: { label: "Bìa tập Cô ghen: đêm điện đỏ, thầy Khắc chỉ tay, Thắm ôm Bon", render: () => <CBia /> },
};
