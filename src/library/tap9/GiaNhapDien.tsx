import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Quang, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { Ng, Roi, vach } from "./GiaNhapNguoi";
import { Coc500, Guong, len, Luoc, Mam, San, ThoCam, To500, TuongCo } from "./GiaNhapChung";

/* ĐIỀM 1, cảnh 15–16: Diễm đang nói, người trong gương tròn NGẬM MIỆNG nhìn thẳng ra. */
const L = "#2B2233";
const Phong: React.FC = () => { const f = useCurrentFrame(); return <g><Nen c={["#3A2E84", "#4A3CA0", "#7A4AA8"]} y={2100} />{vach(13).map((_, i) => <path key={i} d={`M${-60 + i * 100} -200 q26 900 0 1900`} stroke="#33287A" strokeWidth={22} fill="none" />)}<path d="M-200 -200 H1280 V60 Q1100 210 920 80 Q720 230 540 80 Q340 230 160 80 Q-20 210 -200 60Z" fill="#FF6FA8" stroke={L} strokeWidth={10} />{vach(14).map((_, i) => <circle key={i} cx={-10 + i * 86} cy={104 + Math.abs(Math.sin(i * 1.05)) * 46} r={17} fill={(Math.floor(f / 8) + i) % 3 === 0 ? "#FFFBD0" : ["#8AF0FF", "#FFE04A", "#FF9AC8"][i % 3]} stroke={L} strokeWidth={5} />)}</g>; };
const noiKhac = (f: number) => Math.max(0, Math.sin(f / 2.7)) * (0.55 + 0.35 * Math.sin(f / 7));

const GuongC: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), can = has("can"), up = has("up");
  if (can) return (
    <g><Phong /><Quang x={600} y={820} r={900} k={0.9} c="#CFE8FF" /><g transform={`translate(0 ${len(f, 0, 150, 20, -10)})`}><Guong x={600} y={820} s={3.5} chan={false}><rect x={-120} y={-120} width={240} height={240} fill="#8AA8D0" /><Quang x={0} y={0} r={130} k={0.8} c="#E8F6FF" /><g transform="translate(0 0)"><Roi who="diemThue" x={0} y={362} s={1.18} e="neutral" mat="to" mieng="neutral" /></g></Guong></g>
      {/* tiền cảnh: nửa mặt Diễm thật đang nói */}<g transform="rotate(-6 60 1500)"><Roi who="diemThue" x={120} y={2690} s={4.4} e="neutral" mat="to" nhin={7} dau={8} o={noiKhac(f)} /></g><Oi k={0.5} c="#0E0826" /></g>
  );
  if (up) return (
    <g><Phong /><San y={1330} c="#C83246" d="#8A1E34" /><path d="M-200 1180 H1280 V1330 H-200Z" fill="#E04A3A" stroke={L} strokeWidth={10} /><ThoCam x={-120} y={1215} w={1320} h={84} /><Roi who="diemThue" x={520} y={2020} s={4} e="sad" mat="to" mieng="surprised" nhin={6} dau={-5} t={[330, 1330]} khongP /><g transform="translate(790 1150) rotate(8) scale(1.2 .8)"><Guong x={0} y={0} s={1.5} chan={false} up /></g><Roi who="diemThue" x={520} y={2020} s={4} chiTay khongT p={[820, 1040]} gp={1} /><g stroke="#FFF" strokeWidth={12} strokeLinecap="round" opacity={f < 30 ? 1 : 0}>{[-60, -20, 20, 60].map((a) => <path key={a} d="M0 -180 V-230" transform={`translate(740 1130) rotate(${a})`} />)}</g><Oi k={0.42} c="#0E0826" /></g>
  );
  return (
    <g><Phong /><Quang x={760} y={760} r={760} k={0.8} c="#CFE8FF" /><TuongCo x={260} y={760} s={0.9} /><path d="M-200 1150 H1280 V1260 H-200Z" fill="#E04A3A" stroke={L} strokeWidth={10} /><path d="M-200 1260 H1280 V2200 H-200Z" fill="#C83246" stroke={L} strokeWidth={10} /><ThoCam x={-120} y={1290} w={1320} h={96} />
      <Guong x={760} y={800} s={1.9}><rect x={-120} y={-120} width={240} height={240} fill="#8AA8D0" /><Quang x={0} y={0} r={120} k={0.7} c="#E8F6FF" /><Roi who="diemThue" x={0} y={330} s={1.04} e="neutral" mat="to" mieng="neutral" /></Guong><Luoc x={980} y={1140} s={0.9} r={-8} /><Mam x={90} y={1158} s={0.5} k={3} />
      <Roi who="diemThue" x={300} y={2130} s={3.6} e="neutral" mat="mo" nhin={6} dau={4} o={noiKhac(f)} t={[190, 1560]} p={[520, 1480]} /><Oi k={0.44} c="#0E0826" /></g>
  );
};

const Khach: React.FC<{ variant?: string }> = () => { const f = useCurrentFrame(), v = Math.abs(Math.sin(f / 8)) * 8; return (
  <g><g transform="translate(0 -110)"><Nen c={["#8CBF5E", "#B4D878", "#D8EC9C"]} y={1300} /><rect x={-300} y={1090} width={1680} height={150} fill="#5E9A52" stroke={L} strokeWidth={8} /><San y={1230} c="#E8A070" d="#B86E48" />{["k6", "k7", "k4"].map((w, i) => <Ng key={w} who={w} x={170 + i * 370} y={1290} size={720} p="bow" e="surprised" seed={i * 5} />)}{["k1", "k3", "k2"].map((w, i) => <Roi key={w} who={w} x={190 + i * 350} y={1530 + v * (i % 2 ? 1 : -1)} s={2.05} quy e="surprised" mat="to" dau={v * 0.6} cui={v} t={[172 + i * 350, 1296 + v]} p={[210 + i * 350, 1296 + v]} gt={1} gp={-1} />)}
    <path d="M60 1560 H1020 L1090 1730 H-10Z" fill="#E04A3A" stroke={L} strokeWidth={11} strokeLinejoin="round" /><To500 x={240} y={1632} s={0.62} r={-10} /><To500 x={420} y={1610} s={0.62} r={8} /><To500 x={350} y={1660} s={0.62} r={-3} /><Coc500 x={680} y={1680} s={0.9} n={5 + Math.min(4, Math.floor(f / 22))} />{f > 20 && <To500 x={870} y={len(f, 20, 40, 1400, 1640)} s={0.62} r={12} />}</g><Oi k={0.3} c="#1E2A10" /></g>
); };
export const DIEN_BG: Record<string, BgTap> = {
  giaNhapGuong: { label: "Gương tròn khung cánh sen bạc trên ban thờ: Diễm đang nói mà bóng trong gương ngậm miệng (vẽ sẵn)", variants: { can: "cận mặt gương", up: "Diễm úp gương xuống" }, render: (v) => <GuongC variant={v} /> },
  giaNhapKhach: { label: "Khách vái rối rít, đặt thêm tiền lên mặt ban (vẽ sẵn)", render: (v) => <Khach variant={v} /> },
};
