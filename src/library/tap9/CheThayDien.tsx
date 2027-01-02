import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanOng, Chieu, Chu, Cot, DayLed, GiaQuay, H, HangLung, LN, MamDa, Ng, Oi, P, Phong, Phu, Quang, R, r01, Troi, useHas, W } from "./CheThayChung";

/* ĐIỆN THẦY SÍNH: phông bạt đỏ in rồng như sân khấu, đèn LED, ba điện thoại trên giá quay; sập trải chiếu đỏ, ban Ông Bảy rèm lam.
 * Khác các điện tập trước: nền đỏ thẫm pha hồng sen, cột đỏ trơn hoa văn vàng, không hoành phi chữ. */
const SAN = 1120;
/** gian điện nhìn từ chiếu lên ban. toi = đêm không đèn, chỉ đèn dầu; ngay = ban ngày tắt đèn LED */
const Gian: React.FC<{ toi?: boolean; ngay?: boolean; sap?: boolean }> = ({ toi, ngay, sap = true }) => { const f = useCurrentFrame(); return <g>
  <rect x={-300} y={-300} width={W + 600} height={SAN + 300} fill={toi ? "#0E0608" : "#3A0A14"} /><Phong x={-60} y={60} w={1200} h={860} toi={toi || ngay} />
  <BanOng x={540} y={820} s={1.05} toi={toi} thuoc={toi ? "tat" : "khong"} />{!toi && !ngay && <DayLed y={40} />}
  {sap && <g><path d="M120 900 H960 L1000 1000 H80Z" fill={toi ? "#2A0C10" : "#8A1A22"} stroke={LN} strokeWidth={8} /><rect x={80} y={1000} width={920} height={120} fill={toi ? "#1E080A" : "#5A0E16"} stroke={LN} strokeWidth={8} /><path d="M100 1040 h880 M100 1080 h880" stroke={toi ? "#4A2A14" : "#E8B03A"} strokeWidth={5} opacity={0.6} /></g>}
  <Cot x={40} y0={-300} y1={SAN} w={90} toi={toi} /><Cot x={1040} y0={-300} y1={SAN} w={90} toi={toi} />
  <rect x={-300} y={SAN} width={W + 600} height={H - SAN + 300} fill={toi ? "#120608" : "#4A1018"} /><path d={`M-300 ${SAN} H1380`} stroke={LN} strokeWidth={9} />
  {!toi && <Chieu y0={SAN + 20} y1={2000} />}
  {!toi && !ngay && <g><Quang x={540} y={500} r={800} k={0.9} c="#FF2A4A" /><Quang x={200} y={200} r={400} k={0.5 + 0.1 * Math.sin(f / 7)} c="#FF7AB0" /><Quang x={900} y={240} r={400} k={0.5 + 0.1 * Math.sin(f / 9)} c="#FF7AB0" /></g>}
  {ngay && <Quang x={540} y={300} r={700} k={0.4} c="#FFE8C8" />}</g>; };
const PHONE = () => <g><GiaQuay x={150} y={1560} s={1.05} vong /><GiaQuay x={930} y={1580} s={1.05} lat /><GiaQuay x={700} y={1380} s={0.75} /></g>;
const DT_HANG = ["dt1", "dt2", "dt3", "dt4", "dt5"];
const CDien: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame();
  if (has("dong")) return <g><Troi g="chieu" y={800} /><rect x={-300} y={300} width={W + 600} height={1000} fill="#B8A890" stroke={LN} strokeWidth={9} /><R x={100} y={560} w={880} h={740} f="#8A9098" k={8} />{Array.from({ length: 17 }).map((_, i) => <path key={i} d={`M100 ${600 + i * 42} H980`} stroke="#6A7078" strokeWidth={5} />)}
    <g transform="translate(540 940) rotate(-6)"><R x={-200} y={-50} w={400} h={100} f="#F4F2EA" k={5} /><Chu x={0} y={-6} s={34} b={900} a="middle" c="#C8281E">NIÊM PHONG</Chu><Chu x={0} y={34} s={22} b={700} a="middle" c="#3A3A3A">Không tự ý tháo gỡ</Chu><circle cx={150} cy={10} r={30} fill="none" stroke="#C8281E" strokeWidth={5} opacity={0.8} /></g>
    <g transform="translate(540 440) rotate(3)"><R x={-380} y={-60} w={760} h={110} f="#A86A6A" k={6} /><path d="M-360 -40 L360 30 M-200 40 L300 -50" stroke="#8A5050" strokeWidth={8} /><Chu x={0} y={14} s={52} b={900} a="middle" c="#E8C8A8" o={0.55} w={600}>ĐIỆN THỜ · LỄ GIẢI HẠN</Chu></g>
    <rect x={-300} y={1300} width={W + 600} height={900} fill="#8A8478" /><path d="M-300 1300 H1380" stroke={LN} strokeWidth={9} />{Array.from({ length: 10 }).map((_, i) => <path key={i} transform={`translate(${r01(i, 1) * 1080} ${1340 + r01(i, 2) * 400 + Math.sin(f / 30 + i) * 4}) rotate(${i * 40})`} d="M-24 0 Q0 -14 24 0 Q0 14 -24 0Z" fill={["#C8A040", "#A8783A", "#8A9A4A"][i % 3]} stroke={LN} strokeWidth={3} />)}<Oi k={0.3} /></g>;
  if (has("toi")) return <g><Gian toi sap={false} /><Quang x={300} y={760} r={360} k={0.9 + 0.1 * Math.sin(f / 5)} c="#FF9A3A" /><g transform="translate(300 820)"><path d="M-30 0 Q-30 -50 0 -54 Q30 -50 30 0Z" fill="#C8A060" stroke={LN} strokeWidth={5} /><path d="M0 -54 Q-10 -80 0 -100 Q10 -80 0 -54Z" fill="#FFB040" /></g>
    <Ng who="kienMu" x={640} y={1500} size={1000} p="hold" back seed={4} them={{ prop: "tap:cheThayBatLua" }} /><Phu c="#04020A" k={0.35} /><Oi k={0.65} /></g>;
  const gan = has("gan"), t = gan ? "translate(-540 -560) scale(2)" : undefined;
  return <g><g transform={t}><Gian ngay={has("ngay")} sap />
    {/* trên sập */}{has("sap") && has("phu") && <g><Ng who="soiPhu" x={540} y={1010} size={600} p="sit" seed={2} /></g>}
    {has("sap") && has("ong") && <g><Ng who="soiThuoc" x={540} y={1010} size={620} e="neutral" p="sit" seed={2} /><Quang x={540} y={700} r={360} k={0.6} c="#8AD0FF" /></g>}
    {has("sap") && <g><Ng who="cv" x={100} y={1260} size={560} p="sit" seed={6} /><Ng who="hd1" x={280} y={1110} size={420} p={has("ong") ? "kneel" : "sit"} flip={false} seed={3} /><Ng who="hd2" x={800} y={1110} size={420} p="sit" flip seed={8} /></g>}
    {has("ngay") && <g><MamDa x={540} y={980} s={0.7} con={0} phongBi={false} /><g transform="translate(540 960)">{[0, 1, 2, 3].map((i) => <rect key={i} x={-60 + i * 6} y={-20 - i * 10} width={120} height={50} rx={4} fill={i % 2 ? "#7FB8DC" : "#BFE0F0"} stroke={LN} strokeWidth={3} />)}</g></g>}
    {has("xuong") && <g><Ng who="mo" x={420} y={1560} size={620} p="kneel" back seed={1} /><MamDa x={420} y={1440} s={0.55} con={2} /><Ng who="soiDa" x={820} y={1420} size={820} e="neutral" p="hold" flip seed={2} /><Ng who="sinh" x={190} y={1380} size={700} e="surprised" p="idle" seed={5} /></g>}
    {has("hang") && <g>{DT_HANG.map((w, i) => <Ng key={w} who={w} x={260 + i * 170} y={1300 + i * 40} size={560 + i * 70} e="neutral" p="hold" flip seed={i * 3} them={{ prop: "tap:cheThayMuTay" }} />)}<Ng who="kien" x={1060} y={1560} size={920} e="sad" p="bow" flip seed={7} /><Cot x={150} y0={-300} y1={1500} w={120} /></g>}
    {has("bong") && <g>{DT_HANG.map((w, i) => <Ng key={w} who={w} x={620 + i * 120} y={1180 + i * 16} size={460 + i * 30} p="idle" flip seed={i} them={{ shirt: "#12101A", robe: "#12101A", skin: "#2A1E22", trim: undefined }} />)}<Ng who="soiDa" x={360} y={1620} size={1080} p="hold" back seed={2} /><Phu c="#1A0008" k={0.2} /></g>}
    {has("doc") && <g>{(has("kien") ? [...DT_HANG.slice(0, 4), "kien"] : DT_HANG.slice(0, 4)).map((w, i) => <Ng key={w} who={w} x={700 + i * 90} y={1180 + i * 110} size={420 + i * 130} e={w === "kien" ? "sad" : "neutral"} p={w === "kien" ? "bow" : "hold"} flip seed={i * 4} them={w === "kien" ? undefined : { prop: "tap:cheThayMuTay" }} />)}
      {has("ong") && <g><Ng who="sinh" x={260} y={1180} size={420} e="surprised" p="idle" seed={5} /><Ng who="soiDa" x={470} y={1440} size={760} e="neutral" p="hold" seed={2} /></g>}<Quang x={760} y={900} r={500} k={0.5} c="#FF4A6A" /></g>}
    {has("chieu") && !gan && <g>{has("ong") ? null : <MamDa x={760} y={1700} s={0.9} />}</g>}
    {(has("chieu") || has("rong")) && !gan && has("mo") && <Ng who="mo" x={540} y={1760} size={860} p="kneel" back seed={1} />}
    {(has("chieu") || has("rong") || has("san")) && !gan && <PHONE />}
    {has("rong") && <g><Ng who="cv" x={120} y={1300} size={560} p="sit" seed={6} /><MamDa x={540} y={1520} s={0.7} />{DT_HANG.slice(0, 4).map((w, i) => <Ng key={w} who={w} x={830 + i * 60} y={1220 + i * 30} size={480} p="hold" flip seed={i * 3} them={{ prop: "tap:cheThayMuTay" }} />)}<Ng who="sinh" x={330} y={1300} size={600} e="happy" p="point" seed={5} /><HangLung y={1960} size={620} /></g>}
    {has("goc") && <g><HangLung y={1360} size={440} ai={["k2", "k5", "k1", "k6", "k3", "k4"]} /><rect x={-300} y={-300} width={260} height={2600} fill="#2A060E" /><path d="M-40 -300 V2300" stroke={LN} strokeWidth={9} /></g>}
    {has("chieu") && !gan && <HangLung y={1990} size={560} ai={["k3", "k6", "k1", "k4"]} />}</g>
    {gan && <Phu c="#2A0410" k={0.18} />}<Phu c="#3A0010" k={0.1} /><Oi k={0.5} c="#14000A" /></g>; };
export const DIEN_BG: Record<string, BgTap> = {
  cheThayDien: { label: "Điện thầy Sính: phông bạt đỏ in rồng, đèn LED, ban Ông Bảy rèm lam, sập chiếu đỏ, ba điện thoại trên giá quay. Đứng/quỳ y≈1760. Biến thể: le (đêm lễ, đèn đỏ) · ngay (ban ngày, mâm tiền) · toi (đêm tối, đèn dầu, người cắm thuốc quay lưng) · chieu (+mo: chị Mơ quỳ quay lưng, mâm đá) · rong (toàn cảnh) · goc (góc chiếu, con nhang ngồi) · hang (hàng đệ tử bên cột) · bong (giá Ông cầm đá đi về hàng người tối) · san (chỗ trống cho thầy) · sap phu / sap ong (bà Sợi trùm khăn / hầu giá Ông) · xuong (giá Ông bước xuống chiếu) · doc (dọc hàng đệ tử; +ong, +kien) · gan (phóng to nền) · dong (điện đóng cửa, niêm phong)",
    variants: { le: "le", ngay: "ngay", toi: "toi", dong: "dong", chieu: "chieu", mo: "mo", rong: "rong", goc: "goc", hang: "hang", bong: "bong", san: "san", sap: "sap", phu: "phu", ong: "ong", xuong: "xuong", doc: "doc", kien: "kien", gan: "gan", dung: "dung" }, render: (v) => <CDien variant={v} /> },
};
