import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BongDen, ChumDen, DienThoaiQuay, len, LN, Oi, P, Quang, R, r01, TrauDong, useHas, vach, VoNho, XeBaBanh, XeMay } from "./MatTromChung";
import { Ng } from "./MatTromNguoi";

/* LÁN VỊT bên trong (matTromLan): vách phên tre, cột tre, nền đất, bóng đèn tròn nối ắc quy; xe ba bánh giữa lán, hai xe máy dựng sát vách sau, cuốn vở treo đinh ở cột trái.
 * Cửa lán bên PHẢI. Người đứng y≈1650. */
const CLan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), pin = has("pin") || has("quy") || has("trau") || has("om");
  const sang = !has("toi");
  return <g><g transform={has("gan") ? "translate(380 1350) scale(1.35) translate(-380 -1350)" : undefined}>
    <R x={-300} y={-300} w={1680} h={1700} f="#3A2E22" k={0} />{vach(22).map((_, i) => <path key={i} d={`M${-280 + i * 72} -300 V1300`} stroke="#4A3A28" strokeWidth={14} />)}{vach(9).map((_, i) => <path key={i} d={`M-300 ${-200 + i * 170} H1380`} stroke="#2A2018" strokeWidth={6} opacity={0.7} />)}
    {/* mái lá nhìn từ dưới, kẽ hở trăng */}<P d="M-300 -300 H1380 V220 Q540 120 -300 220Z" f="#2A2216" w={0} />{vach(16).map((_, i) => <path key={i} d={`M${-260 + i * 90} 220 Q${-200 + i * 90} 80 ${-150 + i * 90} -300`} stroke="#4A3E26" strokeWidth={10} fill="none" />)}{[[200, 90], [760, 60]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={30} ry={8} fill="#C8C8E8" opacity={0.5} />)}
    {/* cột tre */}{[-40, 1100].map((x) => <g key={x}><R x={x - 26} y={-300} w={52} h={1700} f="#8A7A4A" k={7} />{vach(6).map((_, i) => <path key={i} d={`M${x - 26} ${i * 260} h52`} stroke="#5A4A2A" strokeWidth={5} />)}</g>)}
    {/* cửa lán bên phải */}<R x={920} y={420} w={180} h={880} f={pin ? "#2A2840" : "#0E0C18"} k={7} />{pin && <g><ChumDen x={1000} y={700} a={168} l={900} w={200} k={0.5} /><ChumDen x={1060} y={880} a={190} l={800} w={160} k={0.45} /></g>}
    {/* nền đất, rơm */}<R x={-300} y={1250} w={1680} h={1100} f="#5A4632" k={7} />{vach(30).map((_, i) => <path key={i} d={`M${r01(i, 91) * 1200 - 60} ${1300 + r01(i, 92) * 600} l${r01(i, 93) * 40 - 20} -14`} stroke="#B89A5A" strokeWidth={4} strokeLinecap="round" opacity={0.7} />)}
    {/* vở treo đinh cột trái */}<g><circle cx={-6} cy={760} r={6} fill="#8A8A92" stroke={LN} strokeWidth={2} /><path d="M-6 760 L-30 800 M-6 760 L20 800" stroke="#C8B898" strokeWidth={3} /><VoNho x={-6} y={880} s={0.9} r={4} /></g>
    {/* hai xe máy nhà khác, dựng sát vách sau */}<XeMay x={300} y={1250} s={0.62} mau="#3A3A44" ga /><XeMay x={720} y={1240} s={0.58} mau="#C8283A" flip />
    {/* ắc quy nối bóng đèn */}<R x={820} y={1200} w={90} h={60} f="#2A2A30" k={5} r={4} /><path d="M860 1200 Q880 900 820 600 Q700 300 540 260" stroke={LN} strokeWidth={5} fill="none" />{sang && <BongDen x={540} y={420} s={1} day={160} k={pin ? 0.6 : 1} />}
    {/* XE BA BÁNH giữa lán */}<XeBaBanh x={500} y={1560} s={0.92} toi bat={has("bat")} batMo={len(f, 0, 30, 0, 1)} acquy={has("acquy")} coi={has("coi")} />
    {has("batLat") && <P d="M40 1520 Q-40 1400 20 1300 Q140 1280 120 1420 Q110 1500 40 1520Z" f="#1E4A5A" w={6} />}
    {/* người làng đứng ở cửa, điện thoại quay (pin) */}{has("pin") && <g>{["k1", "k6", "k2", "k8"].map((w, i) => <Ng key={i} who={w} x={830 + i * 70} y={1290 + (i % 2) * 30} size={540} e="surprised" p="idle" flip seed={i * 3} />)}<DienThoaiQuay x={900} y={950} s={1} r={-8} /></g>}
    {has("quy") && <g><Ng who="hapGiaTay" x={1020} y={1330} size={620} e="surprised" p="idle" flip seed={4} them={{ hoangDoi: "ao" }} />{["k3", "k7"].map((w, i) => <Ng key={i} who={w} x={800 - i * 80} y={1380 + i * 30} size={520} e="surprised" p="scared" flip seed={i * 5} />)}</g>}
  </g>{has("coi") && <R x={-300} y={-300} w={1680} h={2600} f="#FFE6A0" k={0} o={0.06 + 0.06 * Math.sin(f / 3)} />}<Oi k={0.55} c="#0A0604" /></g>;
};

export const LAN_BG: Record<string, BgTap> = {
  matTromLan: { label: "Lán vịt bên trong (Mất trộm lên đền hỏi): xe ba bánh giữa lán, hai xe máy sau, bóng đèn nối ắc quy, vở treo cột trái, cửa bên phải. Người đứng y≈1650", variants: { bat: "thùng xe phủ bạt (bạt hé dần)", batLat: "bạt đã giật xuống đất, lộ ghế đỏ", acquy: "ắc quy tháo đặt dưới đất", coi: "còi kêu: vòng sóng, ánh nháy", toi: "tắt đèn", pin: "đèn pin quét từ cửa, người làng, điện thoại quay", quy: "thầy Hạp áo giá xộc xệch ở cửa, người lùi ra", gan: "cận phía thùng xe" }, render: (v) => <CLan variant={v} /> },
};
export { TrauDong, Quang };
