import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, DtNho, NuiDa, Oi, Quang, r01, Suong, Troi, useHas, Vali, XeKhach, XeMay } from "./ChuHuiChung";
import { KH, L, len, Roi, useNoi, vach } from "./ChuHuiNguoi";

/* BẾN XE ĐẦU THỊ TRẤN (dựng), tờ mờ sáng Rằm tháng Chạp: trời xanh lam xám, sương dày, đèn cao áp cam còn sáng; mái chờ tôn trên cột sắt, ki ốt bán vé "BẾN XE",
 * quán nước ghế nhựa đỏ, núi đá vôi mờ sau; xe khách trắng sọc xanh đi Hà Nội đỗ, nổ máy. Sân bến bê tông, bậc thềm chạy ngang (y ≈ 1360).
 * Bảng màu: xanh lam rạng sáng, cam đèn, trắng xe, vàng áo hầu trong vali (điểm nhấn). */
type BP = { xe?: "dau" | "di" | "khong"; cua?: boolean; may?: boolean; xeMay?: boolean };
export const Ben: React.FC<BP> = ({ xe = "dau", cua, may = true, xeMay }) => {
  const f = useCurrentFrame(), xx = xe === "di" ? 880 + len(f, 0, 220, 0, 700) : 820;
  return (
    <g>
      <Troi g="som" y={1100} mx={900} my={260} />
      <rect x={-300} y={-300} width={1680} height={1400} fill="#2A3A5A" opacity={0.45} />
      <NuiDa y={860} c="#5A6A7E" c2="#6E7E90" />
      <Suong y={760} k={0.55} c="#B8C4D4" />
      {/* đèn cao áp */}{[180, 1000].map((x, i) => <g key={x}><rect x={x - 8} y={300} width={16} height={1000} fill="#4A5060" stroke={L} strokeWidth={3} /><path d={`M${x} 310 q${i ? -60 : 60} -20 ${i ? -90 : 90} 0`} stroke="#4A5060" strokeWidth={10} fill="none" /><ellipse cx={x + (i ? -90 : 90)} cy={316} rx={30} ry={12} fill="#FFC870" /><Quang x={x + (i ? -90 : 90)} y={340} r={420} k={0.5} c="#FFA850" /></g>)}
      {/* mái chờ, ki ốt vé (trái) */}
      <g strokeLinejoin="round"><path d="M-200 760 L460 720 L470 760 L-190 800Z" fill="#5A7A9A" stroke={L} strokeWidth={6} />{[-120, 120, 400].map((x) => <rect key={x} x={x} y={770} width={18} height={540} fill="#3A4250" stroke={L} strokeWidth={3} />)}
        <rect x={-100} y={920} width={260} height={380} fill="#C8C4B8" stroke={L} strokeWidth={5} /><rect x={-70} y={1000} width={200} height={110} fill="#FFE0A0" stroke={L} strokeWidth={4} /><Quang x={30} y={1050} r={200} k={0.45} c="#FFD080" /><rect x={-110} y={860} width={280} height={60} fill="#2A5AA8" stroke={L} strokeWidth={4} /><Chu x={30} y={904} s={34} c="#FFF" a="middle" b={800}>BẾN XE</Chu>
        {/* ghế chờ inox */}<path d="M180 1200 H400 M190 1200 V1260 M390 1200 V1260" stroke="#9AA0A8" strokeWidth={10} /></g>
      {/* quán nước: ghế nhựa đỏ, ấm, bếp than */}
      <g transform="translate(260 1320)">{[[-60, 0], [20, 12], [100, 4]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-22} y={-40} width={44} height={10} fill="#D83A2A" stroke={L} strokeWidth={2} /><path d="M-18 -30 V0 M18 -30 V0" stroke="#D83A2A" strokeWidth={6} /></g>)}<g transform="translate(-140 0)"><path d="M-30 0 L-24 -50 H24 L30 0Z" fill="#6A6A70" stroke={L} strokeWidth={3} /><circle cy={-50} r={14} fill="#FF7A3A" opacity={0.8} />{vach(3).map((_, i) => <path key={i} d={`M${-8 + i * 8} -66 Q${-4 + i * 8 + Math.sin(f / 8 + i) * 8} -120 ${-8 + i * 8} -170`} stroke="#C8CCD4" strokeWidth={5} fill="none" opacity={0.4} />)}</g></g>
      {xe !== "khong" && <XeKhach x={xx} y={1330} s={0.82} may={may} cua={cua} />}
      {/* sân bê tông, bậc thềm */}
      <path d="M-300 1330 H1380 V1380 H-300Z" fill="#8A8E96" stroke={L} strokeWidth={4} /><path d="M-300 1380 H1380 V2300 H-300Z" fill="#6A6E78" />
      {vach(8).map((_, i) => <path key={i} d={`M${-300 + i * 240} 1380 L${-500 + i * 300} 2300`} stroke="#5A5E68" strokeWidth={4} />)}{[1560, 1820].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#5A5E68" strokeWidth={4} />)}
      {vach(6).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={1500 + r01(i, 3) * 700} rx={40 + r01(i, 4) * 60} ry={10} fill="#4E5260" opacity={0.5} />)}
      {xeMay && <g><XeMay x={1080} y={1460} s={0.55} flip mau="#4A2A2A" /><XeMay x={1240} y={1520} s={0.6} flip mau="#2A3A5A" /></g>}
      <Suong y={1300} k={0.35} c="#C8D0DC" />
      <rect x={-300} y={-300} width={1680} height={2600} fill="#1A2440" opacity={0.18} />
    </g>
  );
};

const Z: React.FC<{ cx: number; cy: number; k: number; children: React.ReactNode }> = ({ cx, cy, k, children }) => <g transform={`translate(${540 - cx * k} ${960 - cy * k}) scale(${k})`}>{children}</g>;
/** người dây hụi đứng vây (quay mặt vào giữa), quanh tâm (cx, cy) */
const Vay: React.FC<{ cx: number; cy: number; s?: number; n?: number; sau?: boolean }> = ({ cx, cy, s = 1, n = 7, sau }) => {
  const C: [number, number, boolean][] = [[-380, -120, false], [-250, -150, false], [260, -150, false], [390, -110, false], [-120, -170, false], [130, -170, false], [-440, 120, true], [450, 130, true]];
  return <g>{C.slice(0, n).filter(([, , lung]) => (sau ? lung : !lung)).map(([dx, dy, lung], i) => <Roi key={i} who={KH[(i + 5) % 8]} x={cx + dx * s} y={cy + dy * s} s={s * (1 + dy / 900)} lung={lung} e={i % 2 ? "sad" : "neutral"} mieng="neutral" nhin={dx < 0 ? 5 : -5} />)}</g>;
};

const BenCanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Ben", variant);
  return (
    <g>
      {/* 2 · bến xe tờ mờ sáng, xe khách nổ máy; giữa sân một chiếc vali mở toang, người đứng vây quanh */}
      {has("vali") && <g><Z cx={540} cy={1480} k={1.25}><Ben xeMay /><Vay cx={540} cy={1700} s={1.0} n={6} /><Vali x={540} y={1720} s={0.62} mo /><Vay cx={540} cy={1700} s={1.0} n={8} sau /></Z><Oi k={0.5} /></g>}
      {/* 2b · cô Thiềng ôm chặt vali đứng giữa đám người dây hụi (nhìn xa, nhiều người quay lưng) */}
      {has("keo") && <g><Z cx={560} cy={1420} k={1.35}><Ben cua xeMay /><Roi who="thiengPhao" x={560} y={1560} s={1.05} e="sad" mieng="sad" mat="xuong" khongT khongP /><Vali x={560} y={1500} s={0.3} tay={false} /><Roi who="thiengPhao" x={560} y={1560} s={1.05} chiTay t={[524, 1420]} p={[600, 1420]} /><Roi who="hoi" x={410} y={1600} s={1.08} e="angry" mieng="neutral" nhin={6} /><Roi who="ngoan" x={720} y={1610} s={1.08} e="sad" mieng="neutral" nhin={-6} />{([[170, 1800], [330, 1840], [800, 1830], [960, 1800]] as [number, number][]).map(([x, y], i) => <Roi key={i} who={["k1", "k4", "k7", "chong"][i]} x={x} y={y} s={1.15} lung />)}</Z><Oi k={0.5} /></g>}
      {/* 15 · xe khách đi Hà Nội nổ máy, ba chiếc xe máy chặn đầu xe, người dây hụi nhảy xuống */}
      {has("chan") && <g><Ben cua /><XeMay x={980} y={1500} s={0.7} flip den mau="#4A2A2A" /><XeMay x={760} y={1560} s={0.72} flip den mau="#2A3A5A" /><Roi who="hoi" x={600} y={1560} s={1.1} e="angry" mieng="neutral" nhin={6} t={[640, 1300]} gt={-1} them={{ tap: "chuHuiAoBaoHo chuHuiMuBH" }} /><Roi who="chong" x={360} y={1600} s={1.1} lung /><Roi who="ngoan" x={200} y={1650} s={1.15} e="surprised" mieng="neutral" nhin={6} /><Oi k={0.5} /></g>}
      {/* 15b · cận cửa xe khách: anh Hới đứng trên bậc dìu cô Thiềng xuống; cô ôm chặt vali, không giằng */}
      {has("diu") && <Z cx={760} cy={1100} k={1.55}><Ben cua /><Roi who="hoi" x={820} y={1270} s={1.1} e="angry" mieng="neutral" nhin={-5} t={[720, 1060]} /><Roi who="thiengPhao" x={680} y={1340} s={1.1} e="sad" mieng="sad" mat="xuong" khongT khongP /><Vali x={680} y={1310} s={0.34} tay={false} /><Roi who="thiengPhao" x={680} y={1340} s={1.1} chiTay t={[640, 1200]} p={[720, 1200]} /></Z>}
      {/* 16 · nhìn từ trên: vali mở giữa bến, áo hầu vàng gấp vuông, sổ hụi, phong bì, vé xe; chân người đứng vây */}
      {has("mo") && <Z cx={540} cy={1680} k={1.65}><Ben /><Vali x={540} y={1720} s={0.62} mo /><Vay cx={540} cy={1700} s={1.0} n={8} sau /></Z>}
      {/* 16c · anh Hới quỳ xuống lật tung vali, ngẩng lên quát */}
      {has("hoi") && <Z cx={540} cy={1500} k={1.5}><Ben /><Vali x={600} y={1720} s={0.62} mo /><Roi who="hoi" x={420} y={1700} s={1.25} quy e="angry" mieng="neutral" o={noi * 0.9} nhin={6} t={[470, 1560]} p={[560, 1590]} /><Roi who="thiengPhao" x={860} y={1660} s={1.15} ngoi e="sad" mieng="sad" mat="xuong" /></Z>}
      {/* 17 · cô Thiềng ngồi bệt xuống bậc bến, run run đưa điện thoại cho Ngoãn */}
      {has("bac") && (() => { const run = Math.sin(f * 1.4) * 3; return <Z cx={560} cy={1300} k={1.45}><Ben xe="dau" may /><Roi who="thiengPhao" x={430} y={1520} s={1.2} ngoi e="sad" mieng="sad" mat="mo" nhin={6} tham p={[570 + run, 1300]} /><DtNho x={574 + run} y={1296} s={0.9} /><Roi who="ngoan" x={720} y={1560} s={1.3} e="sad" mieng="neutral" nhin={-6} t={[600, 1310]} /></Z>; })()}
      {/* 18b · cận cô Thiềng ngồi bậc, nhìn xuống chân, nói nhỏ đứt quãng */}
      {has("thieng") && <Z cx={470} cy={1260} k={2.0}><Ben may /><Roi who="thiengPhao" x={470} y={1520} s={1.2} ngoi e="sad" mieng="sad" mat="xuong" o={noi * 0.5} tham t={[430, 1380]} p={[520, 1380]} /></Z>}
      {/* 18c · cô ôm điện thoại vào ngực, ngẩng nhìn về phía xe đi Hà Nội, nói */}
      {has("tim") && <Z cx={600} cy={1250} k={1.6}><Ben may /><Roi who="thiengPhao" x={520} y={1520} s={1.2} ngoi e="sad" mieng="sad" mat="mo" o={noi * 0.5} nhin={8} tham t={[500, 1330]} p={[560, 1330]} /><DtNho x={530} y={1320} s={0.8} /></Z>}
      {/* 19b · người dây hụi đứng im lặng quanh cô, sáng dần */}
      {has("im") && <g><Z cx={540} cy={1500} k={1.35}><Ben may={false} /><Roi who="thiengPhao" x={540} y={1640} s={1.1} ngoi e="sad" mieng="sad" mat="xuong" tham /><Vay cx={540} cy={1700} s={1.05} n={6} /><Vay cx={540} cy={1700} s={1.05} n={8} sau /></Z><rect x={-300} y={-300} width={1680} height={2600} fill="#FFE8C0" opacity={len(f, 0, 200, 0, 0.12)} /><Oi k={0.45} /></g>}
      {/* 19c · xe khách đi Hà Nội rời bến; cô ngồi bệt một mình nhìn theo, vali mở bên cạnh */}
      {has("xa") && <g><Ben xe="di" /><Roi who="thiengPhao" x={380} y={1700} s={1.3} ngoi e="sad" mieng="sad" mat="mo" nhin={8} tham /><Vali x={700} y={1760} s={0.45} mo /><Oi k={0.5} /></g>}
    </g>
  );
};

export const BEN_BG: Record<string, BgTap> = {
  chuHuiBen: {
    label: "Bến xe thị trấn miền núi tờ mờ sáng (tập Cô đồng làm chủ hụi): sương, đèn cao áp cam, mái chờ, ki ốt BẾN XE, quán nước ghế nhựa đỏ, xe khách đi Hà Nội nổ máy; người vẽ sẵn",
    outdoor: true,
    variants: { noi: "người chính mở miệng theo giọng cảnh", vali: "vali mở giữa bến, người vây", keo: "cô ôm vali giữa đám người", chan: "xe máy chặn đầu xe khách", diu: "anh Hới dìu cô xuống xe", mo: "cận vali mở", hoi: "anh Hới lật vali quát", bac: "cô ngồi bậc đưa điện thoại", thieng: "cận cô nói", tim: "cô nhìn về Hà Nội, nói", im: "mọi người im lặng", xa: "xe rời bến, cô ngồi một mình" },
    render: (v) => <BenCanh variant={v} />,
  },
};
