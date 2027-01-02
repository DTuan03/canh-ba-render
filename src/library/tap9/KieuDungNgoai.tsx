import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { CayNhan, CoHoi, CongGach, CongMoi, CongSat, CongTre, Chu, DaiToi, Don, GO, GO_D, KieuTruoc, Nen, Oi, PhongBi, Phao, Quang, R, r01, SoXanh, Troi, TrongCai, useHas, VaiLot, XomXa, type Gio } from "./KieuDungChung";
import { L, len, Ng, Roi, useNoi, vach, type P2, type RoiP } from "./KieuDungNguoi";

/* NGOÀI TRỜI làng Đông Chiều (Tiên Lữ, Hưng Yên; dựng): đường làng ngày rước (nắng xuân, cờ ngũ sắc, trống cái), đê sông Luộc chiều, ngõ, lò gạch,
 * quán nước đầu làng, sau đền (gốc nhãn, sương sớm), sân đền. Kiệu nhìn thẳng: đòn đầu bên trái khung là ông Tiệp, bên phải là Trường. */

/* ---------- đoàn kiệu nhìn thẳng ---------- */
type Nguoi = Partial<RoiP> & { who: string };
/** gốc khung 1080×1920: kiệu ở giữa (đáy thân y≈1010), hai người đòn đầu chân y≈1800 (s = 2). trai/phai: người đòn đầu bên trái/phải khung.
 *  buoc: nhún theo nhịp bước · nghieng: kiệu chao (độ) · rung: nhạc lắc · vaiTrai/vaiPhai: còn vải lót vai đỏ ở chỗ người đòn đầu */
const DoanKieu: React.FC<{ trai: Nguoi; phai: Nguoi; buoc?: boolean; nghieng?: number; rung?: number; vaiTrai?: boolean; vaiPhai?: boolean; sau?: [string, string] }> = ({ trai, phai, buoc = true, nghieng = 0, rung = 0, vaiTrai = true, vaiPhai = true, sau = ["b1", "b2"] }) => {
  const f = useCurrentFrame(), b = buoc ? Math.abs(Math.sin(f / 5)) * 10 : 0, b2 = buoc ? Math.abs(Math.sin(f / 5 + 1.4)) * 8 : 0;
  const ty = 1800 - b, py = 1800 - b2, tx = trai.x ?? 330, px = phai.x ?? 750, nT = trai.ng ?? 0;
  const vaiT: P2 = [tx + 76 + nT * 4, ty - 510], vaiP: P2 = [px - 76, py - 510];
  return (
    <g>
      {/* hàng thứ hai (sau lưng hai người đòn đầu, ló ra hai bên) */}<Roi who={sau[0]} x={tx - 130} y={1620 - b2} s={1.45} e="neutral" mieng="neutral" nhin={2} p={[tx - 130 + 60, 1620 - b2 - 470]} /><Roi who={sau[1]} x={px + 130} y={1620 - b} s={1.45} e="neutral" mieng="neutral" nhin={-2} t={[px + 130 - 60, 1620 - b - 470]} />
      {/* đòn phía sau, kiệu */}<Don a={[vaiT[0] + 8, 960]} b={vaiT} w1={20} w2={30} bit={false} /><Don a={[vaiP[0] - 8, 960]} b={vaiP} w1={20} w2={30} bit={false} />
      <KieuTruoc x={540} y={1010 - (b + b2) / 2} s={0.78} r={nghieng} rung={rung} />
      {/* hai người đòn đầu: tay trong vịn đòn trước vai */}
      <Roi x={tx} y={ty} s={2} e="neutral" mieng="neutral" nhin={2} p={[vaiT[0] + 6, vaiT[1] + 70]} {...trai} />
      <Roi x={px} y={py} s={2} e="neutral" mieng="neutral" nhin={-2} t={[vaiP[0] - 6, vaiP[1] + 70]} {...phai} />
      {/* đòn trước vai (đè lên vai), vải lót */}<Don a={vaiT} b={[vaiT[0] + 2, vaiT[1] + 150]} w1={30} w2={40} /><Don a={vaiP} b={[vaiP[0] - 2, vaiP[1] + 150]} w1={30} w2={40} />
      {vaiTrai && <VaiLot x={vaiT[0]} y={vaiT[1] + 8} r={90} w={32} />}{vaiPhai && <VaiLot x={vaiP[0]} y={vaiP[1] + 8} r={90} w={32} />}
      <Roi x={tx} y={ty} s={2} chiTay p={[vaiT[0] + 6, vaiT[1] + 70]} khongT {...trai} /><Roi x={px} y={py} s={2} chiTay t={[vaiP[0] - 6, vaiP[1] + 70]} khongP {...phai} />
    </g>
  );
};
/** dân làng đứng hai bên đường (nhỏ, xa) */
const DanXem: React.FC<{ y: number; s: number; x0: number; x1: number; n?: number; seed?: number; lung?: boolean; e?: "neutral" | "surprised" | "sad" }> = ({ y, s, x0, x1, n = 4, seed = 0, lung, e = "neutral" }) => <g>{vach(n).map((_, i) => { const w = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"][(i + seed) % 8]; return <Roi key={i} who={w} x={x0 + ((x1 - x0) * (i + 0.5)) / n} y={y + (i % 2) * 18} s={s * (1 - (i % 2) * 0.06)} e={e} mat={e === "surprised" ? "to" : "mo"} mieng="neutral" nhin={x0 < 540 ? 5 : -5} lung={lung} />; })}</g>;
/** đường làng nắng xuân: trời, xóm xa, đường bê tông, rặng cờ, trống cái phía xa; toi: tông hồi tưởng (vàng úa) */
const Duongnen: React.FC<{ g?: Gio; trong?: boolean; co?: boolean }> = ({ g = "ngay", trong = true, co = true }) => (
  <g>
    <Troi g={g} y={900} mx={260} my={220} /><XomXa y={900} toi={g === "dem"} />
    <path d="M-300 900 H1380 V2000 H-300Z" fill="#9A8A6A" /><path d="M300 900 L780 900 L1300 2000 L-220 2000Z" fill="#C8C0B0" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M${540 - 10 - i * 6} ${940 + i * i * 16} h${20 + i * 12}`} stroke="#E8E2D6" strokeWidth={6 + i} opacity={0.7} />)}
    <path d="M-300 900 L300 900 L-220 2000 H-300Z" fill="#6E9A4A" /><path d="M780 900 L1380 900 V2000 H1300Z" fill="#6E9A4A" />
    {co && <g>{[[380, 960, 0.5], [700, 960, 0.5], [300, 1010, 0.62], [790, 1010, 0.62]].map(([x, y, s], i) => <CoHoi key={i} x={x} y={y} s={s} h={720} i={i} />)}</g>}
    {trong && <TrongCai x={540} y={940} s={0.4} go />}
  </g>
);

const Duong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Duong", variant), xua = has("xua");
  const tr = has("treGan") ? "translate(-560 -900) scale(1.8)" : has("gan") ? "translate(-330 -520) scale(1.6)" : has("tiepGan") ? "translate(-160 -1260) scale(2.2)" : has("truongGan") ? "translate(-1140 -1260) scale(2.2)" : undefined;
  const chao = has("ham") ? Math.sin(Math.min(f, 40) / 6) * len(f, 0, 40, 7, 0) : 0;
  return (
    <g>
      <g transform={tr}>
        <Duongnen g={xua ? "chieu" : "ngay"} trong={!has("tre") && !has("ham")} />
        {/* 2 · kiệu dừng sững trước cổng gạch (chung, không rõ nhà ai) */}
        {has("cong") && <g><CongGach x={1000} y={1500} s={0.95} /><DanXem y={1190} s={0.85} x0={-20} x1={250} n={3} seed={2} /><DoanKieu trai={{ who: "b3" }} phai={{ who: "b4" }} buoc={false} sau={["b5", "b6"]} /></g>}
        {/* 2b · ông Phụng đứng trước cổng gạch chắp tay nói to, kiệu đứng phía sau */}
        {has("phung") && <g><CongGach x={1000} y={1500} s={0.95} /><g transform="translate(140 -40) scale(0.8)"><DoanKieu trai={{ who: "b3" }} phai={{ who: "b4" }} buoc={false} sau={["b5", "b6"]} /></g><Roi who="phung" x={330} y={1880} s={2.5} e="happy" mieng="happy" nhin={6} t={[318, 1300]} p={[342, 1300]} /></g>}
        {/* 2c · 5 · 5b (hồi tưởng, nắng chiều úa): kiệu đứng sững trước cổng nhà Trường; thằng bé mười bốn tuổi ở cổng; ông Tiệp (46) đòn đầu cúi gằm */}
        {xua && <g><CongGach x={980} y={1460} s={0.95} /><Roi who="truongBe" x={960} y={1480} s={1.3} e="surprised" mat="to" mieng="neutral" nhin={-6} /><DanXem y={1180} s={0.82} x0={-20} x1={240} n={3} seed={5} e={has("dan") ? "surprised" : "neutral"} />
          <DoanKieu trai={{ who: "tiepTre", e: "sad", mat: "xuong", mieng: "sad", cui: 10, dau: 10 }} phai={{ who: "b2" }} buoc={false} sau={["b3", "b4"]} />
          {has("dan") && <g>{[[150, 1060], [80, 1100]].map(([x, y], i) => <g key={i} opacity={0.6 + 0.4 * Math.sin(f / 6 + i)}><ellipse cx={x} cy={y} rx={46} ry={26} fill="#FFF" stroke={L} strokeWidth={3} /><path d={`M${x - 20} ${y} h40 M${x - 14} ${y + 10} h28`} stroke="#8A8A9A" strokeWidth={4} /></g>)}</g>}</g>}
        {/* 2d · năm nay: Trường ở đòn đầu, rạng rỡ mà nghiêm; bố đòn bên kia */}
        {has("nay") && <g><DanXem y={1180} s={0.85} x0={-20} x1={240} n={3} seed={1} /><DanXem y={1180} s={0.85} x0={860} x1={1100} n={2} seed={4} /><DoanKieu trai={{ who: "tiepKhieng", e: "neutral", mat: "xuong", mieng: "neutral" }} phai={{ who: "truongKhieng", e: "determined", mieng: "neutral", nhin: -3 }} vaiTrai={false} rung={1} /></g>}
        {/* 15 · kiệu ghé cổng nhà mới xây đã nộp tiền: chủ nhà vái, pháo nổ */}
        {has("moi") && <g><CongMoi x={970} y={1460} s={0.8} /><Phao x={850} y={800} s={0.8} /><Roi who="k7" x={860} y={1500} s={1.35} e="happy" mieng="happy" nhin={-6} t={[846, 1050]} p={[870, 1050]} /><DanXem y={1180} s={0.85} x0={-20} x1={240} n={3} seed={3} /><DoanKieu trai={{ who: "tiepKhieng", e: "neutral", mat: "xuong", mieng: "neutral" }} phai={{ who: "truongKhieng", e: "neutral", mieng: "neutral", nhin: 3 }} buoc={false} vaiTrai={false} /></g>}
        {/* 16 · cổng tre nhà bà Hưởng: bà khăn tang trắng, thằng cháu áo đồng phục; kiệu còn xa (phóng gan: hai bà cháu) */}
        {has("tre") && <g><CongTre x={760} y={1500} s={1.0} /><g transform="translate(300 380) scale(0.42)"><DoanKieu trai={{ who: "tiepKhieng" }} phai={{ who: "truongKhieng" }} vaiTrai={false} rung={1} /></g><Roi who="huong" x={700} y={1640} s={1.8} e="sad" mat="mo" mieng="sad" nhin={-4} p={[860, 1220]} /><Roi who="chau" x={880} y={1640} s={1.45} e="neutral" mieng="neutral" nhin={-5} /></g>}
        {/* 17 · trước cổng tre: ông Tiệp nghiêng vai hãm, Trường gồng bước, kiệu chao rồi đứng */}
        {has("ham") && <g><CongTre x={1000} y={1480} s={0.9} /><Roi who="huong" x={930} y={1500} s={1.3} e="surprised" mat="to" mieng="sad" nhin={-6} /><DoanKieu trai={{ who: "tiepKhieng", e: "sad", mat: "xuong", mieng: "sad", ng: -9, dau: 8 }} phai={{ who: "truongKhieng", e: "angry", mieng: "neutral", nhin: -6, ng: 5 }} buoc={f < 18} nghieng={chao} rung={1} vaiTrai={false} /></g>}
        {/* 18 · ông Phụng chắp tay nói to trước cổng tre; bà Hưởng ôm thằng cháu ngồi sụp */}
        {has("phungTre") && <g><CongTre x={1000} y={1480} s={0.9} /><g transform="translate(-60 -60) scale(0.8)"><DoanKieu trai={{ who: "tiepKhieng", mat: "xuong", mieng: "sad" }} phai={{ who: "truongKhieng", mieng: "neutral" }} buoc={false} vaiTrai={false} rung={1} /></g>
          <Roi who="huong" x={800} y={1720} s={1.7} ngoi e="cry" mat="khoc" mieng="sad" nhin={-4} t={[760, 1450]} p={[900, 1440]} /><Roi who="chau" x={910} y={1690} s={1.25} e="sad" mieng="sad" nhin={-6} /><Roi who="huong" x={800} y={1720} s={1.7} ngoi chiTay t={[760, 1450]} p={[900, 1440]} />
          <Roi who="phung" x={360} y={1880} s={2.3} e="happy" mieng="happy" o={noi} nhin={6} t={[348, 1340]} p={[372, 1340]} /></g>}
        {/* 18b · gần hơn: bà Hưởng ôm cháu ngồi sụp ở tiền cảnh, ông Phụng nói tiếp phía sau */}
        {has("sup") && <g><CongTre x={760} y={1300} s={0.8} /><Roi who="phung" x={300} y={1500} s={1.7} e="happy" mieng="happy" o={noi} nhin={8} t={[290, 1170]} p={[310, 1170]} />
          <Roi who="huong" x={640} y={1900} s={2.6} ngoi e="cry" mat="khoc" mieng="sad" nhin={-4} t={[580, 1560]} p={[800, 1540]} /><Roi who="chau" x={820} y={1900} s={1.9} e="sad" mieng="sad" mat="mo" nhin={-6} /><Roi who="huong" x={640} y={1900} s={2.6} ngoi chiTay t={[580, 1560]} p={[800, 1540]} /></g>}
        {/* 18c · thằng bé áo đồng phục đứng nép cổng tre, nhìn lên; Trường ở đòn nhìn xuống nó */}
        {has("chau") && <g><CongTre x={300} y={1600} s={1.1} /><Roi who="chau" x={330} y={1900} s={2.0} e="sad" mat="mo" mieng="sad" nhin={6} /><Roi who="truongKhieng" x={830} y={1900} s={2.4} e="sad" mat="mo" mieng="sad" nhin={-7} dau={-6} p={[900, 1260]} /><Don a={[900, 700]} b={[905, 1420]} w1={26} w2={44} /><VaiLot x={903} y={1240} r={90} w={36} /></g>}
        {/* 17b · cận mái kiệu đang đứng: bốn quả nhạc đồng vẫn rung đều */}
        {has("nhac") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#F2E2C0" opacity={0.4} /><KieuTruoc x={540} y={1900} s={1.6} rung={1} /></g>}
        {/* 31 · năm sau: kiệu đi một mạch, Trường đòn đầu (phải); nhạc lắc theo bước */}
        {has("thang") && <g><DanXem y={1180} s={0.85} x0={-20} x1={240} n={3} seed={6} /><DanXem y={1180} s={0.85} x0={860} x1={1100} n={2} seed={2} /><DoanKieu trai={{ who: "b6", e: "neutral" }} phai={{ who: "truongKhieng", e: "determined", mieng: "neutral" }} rung={1} /></g>}
        {/* 31b · kiệu đi qua cổng gạch nhà Trường; ông Tiệp (áo nâu) đứng trong cổng, cúi đầu */}
        {has("quaCong") && <g><CongGach x={870} y={1520} s={1.0} /><Roi who="tiep" x={870} y={1500} s={1.5} e="sad" mat="xuong" mieng="sad" cui={10} dau={4} /><g transform={`translate(${len(f, 0, 200, -80, 40)} 40) scale(0.86)`}><DoanKieu trai={{ who: "b6" }} phai={{ who: "truongKhieng", e: "sad", mieng: "sad", nhin: 6 }} rung={1} /></g></g>}
      </g>
      {xua && <rect x={-300} y={-300} width={1680} height={2600} fill="#C89A5A" opacity={0.22} />}
      <Oi k={xua ? 0.6 : 0.28} c={xua ? "#2A1A0A" : "#0E0A18"} />
    </g>
  );
};

/* ---------- đê sông Luộc chiều ---------- */
/** xe máy nhìn thẳng (đi về phía máy quay): gốc = điểm bánh chạm đất; người lái và người ngồi sau vẽ bằng Roi trước khi gọi */
const XeMay: React.FC<{ x: number; y: number; s?: number; mau?: string }> = ({ x, y, s = 1, mau = "#B8282A" }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={6} rx={120} ry={18} fill="#000" opacity={0.3} /><rect x={-22} y={-150} width={44} height={150} rx={20} fill="#1E1E24" stroke={L} strokeWidth={6} /><path d="M-90 -250 H90 L70 -170 H-70Z" fill={mau} stroke={L} strokeWidth={7} /><path d="M-150 -300 H150" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M-150 -300 H150" stroke="#9A9AA2" strokeWidth={7} strokeLinecap="round" />{[-1, 1].map((q) => <g key={q}><circle cx={q * 150} cy={-300} r={14} fill="#2A2A30" stroke={L} strokeWidth={4} /><path d={`M${q * 110} -310 l${q * 30} -70`} stroke={L} strokeWidth={5} /><ellipse cx={q * 150} cy={-386} rx={20} ry={12} fill="#C8CCD4" stroke={L} strokeWidth={4} /></g>)}<circle cy={-220} r={34} fill="#FFF8D8" stroke={L} strokeWidth={6} /><Quang x={0} y={-220} r={90} k={0.4} c="#FFF2C0" /><path d="M-40 -170 H40 L30 -120 H-30Z" fill="#EAEAEE" stroke={L} strokeWidth={4} /><path d={`M-60 -10 q${Math.sin(f) * 3} 4 0 8`} stroke="#000" opacity={0} /></g>;
};
const De: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("De", variant), r = Math.sin(f / 4) * 3;
  return (
    <g>
      <Troi g="chieu" y={980} mx={860} my={420} />
      {/* sông Luộc lấp lánh bên trái, bãi ngô bên phải */}<path d="M-300 760 H1380 V1000 H-300Z" fill="#E8A878" />{vach(10).map((_, i) => <path key={i} d={`M${-100 + ((i * 140 + f * 1.4) % 1300)} ${800 + (i % 4) * 40} h80`} stroke="#FFE0B0" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}<path d="M-300 760 Q200 740 600 770 T1380 760" stroke="#6A8A4A" strokeWidth={30} fill="none" />
      <path d="M-300 1000 H1380 V2000 H-300Z" fill="#7AA84A" /><path d="M380 960 L700 960 L1380 2000 H-300Z" fill="#C8A878" stroke={L} strokeWidth={6} /><path d="M520 960 L560 960 L760 2000 H120Z" fill="#B89868" opacity={0.6} />
      {vach(12).map((_, i) => <path key={i} d={`M${880 + i * 40} 1000 q-10 -120 ${Math.sin(f / 18 + i) * 10} -200`} stroke="#4E8A3A" strokeWidth={10} fill="none" strokeLinecap="round" />)}
      {vach(6).map((_, i) => <path key={i} d={`M${-40 + i * 60} 1040 q10 -60 ${Math.sin(f / 15 + i) * 8} -110`} stroke="#5E9A3E" strokeWidth={8} fill="none" />)}
      {has("xa") && <g><Roi who="k1" x={290} y={1360 + r * 0.5} s={1.05} e="neutral" mieng="neutral" t={[220, 1150]} p={[360, 1150]} /><Roi who="toi" x={300} y={1310 + r * 0.5} s={0.95} e="neutral" mieng="neutral" khongT khongP /><XeMay x={290} y={1390} s={0.75} mau="#2E5A9A" />
        <Roi who="baMen" x={600} y={1480 + r} s={1.25} e="neutral" mieng="neutral" khongT khongP /><Roi who="truong" x={580} y={1560 + r} s={1.45} e="neutral" mieng="neutral" nhin={-2} t={[490, 1240]} p={[670, 1240]} /><XeMay x={580} y={1600} s={1.0} /></g>}
      {has("gan") && <g><Roi who="baMen" x={700} y={1760 + r} s={1.9} e="neutral" mieng="neutral" nhin={-4} khongT khongP /><Roi who="truong" x={560} y={1880 + r} s={2.3} e="sad" mieng="neutral" o={noi} nhin={6} dau={-8} t={[400, 1380]} p={[720, 1380]} /><XeMay x={560} y={1960} s={1.5} /></g>}
      <Oi k={0.3} c="#2A1008" />
    </g>
  );
};

/* ---------- ngõ làng ---------- */
const Ngo: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = has("dem");
  return (
    <g>
      <Troi g={dem ? "dem" : "ngay"} y={760} mx={760} my={200} />
      {/* tường rào gạch hai bên hút về giữa */}<path d="M-300 520 L420 840 L420 1500 L-300 2000Z" fill={dem ? "#5A3A2E" : "#B8704A"} stroke={L} strokeWidth={7} /><path d="M1380 520 L660 840 L660 1500 L1380 2000Z" fill={dem ? "#4E3228" : "#A8643E"} stroke={L} strokeWidth={7} />
      {vach(10).map((_, i) => <g key={i}><path d={`M-300 ${600 + i * 130} L420 ${880 + i * 64}`} stroke={dem ? "#3A2418" : "#8A4A2E"} strokeWidth={3} /><path d={`M1380 ${600 + i * 130} L660 ${880 + i * 64}`} stroke={dem ? "#3A2418" : "#7A4228"} strokeWidth={3} /></g>)}
      <path d="M420 1500 L660 1500 L1380 2000 L-300 2000Z" fill={dem ? "#3A3230" : "#C8BCA8"} />{[[-60, 520], [1140, 520]].map(([cx, cy], k) => <g key={k}>{vach(7).map((_, i) => <circle key={i} cx={cx + Math.cos(i * 0.9) * 150} cy={cy + Math.sin(i * 0.9) * 110 + Math.sin(f / 20 + i) * 4} r={110 - (i % 3) * 14} fill={dem ? (i % 2 ? "#1E2A22" : "#24322A") : i % 2 ? "#4E8A3E" : "#5E9A48"} stroke={L} strokeWidth={5} />)}</g>)}
      {dem && <g><path d="M880 300 V1000" stroke={L} strokeWidth={14} /><path d="M880 320 h-90" stroke={L} strokeWidth={8} /><circle cx={790} cy={340} r={22} fill="#FFF2C0" /><Quang x={790} y={600} r={620} k={0.6} c="#FFD890" /></g>}
      {/* 6b · tối: ông Phụng (trẻ hơn) đặt tay lên vai ông Tiệp (46), nói riêng */}
      {has("rieng") && <g><Roi who="tiepTreNha" x={420} y={1780} s={2.1} e="sad" mat="xuong" mieng="sad" cui={8} dau={6} nhin={4} /><Roi who="phungTre" x={700} y={1760} s={2.05} e="neutral" mieng="neutral" nhin={-6} dau={-6} t={[520, 1300]} /></g>}
      {/* 8b · ngày: bà Uyển cầm phong bì đi sang nhà họ hàng; Trường (mười sáu, mười bảy tuổi) đứng ở cổng nhìn theo */}
      {has("tra") && <g><Roi who="uyen" x={520} y={1560} s={1.6} e="neutral" mieng="neutral" nhin={2} lung t={[470, 1200]} /><PhongBi x={470} y={1200} s={0.2} r={-14} /><Roi who="truongBe" x={240} y={1860} s={2.3} e="neutral" mieng="neutral" nhin={6} them={{ shirt: "#5A7A9A" }} /></g>}
      {/* 30 · cổng sắt đóng chặt; ông Tiệp đứng trước, cầm phong bì */}
      {has("dong") && <g><CongSat x={540} y={1500} s={0.9} /><Roi who="tiep" x={600} y={1880} s={2.4} lung t={[480, 1460]} /><PhongBi x={470} y={1450} s={0.32} r={-8} /></g>}
      <Oi k={dem ? 0.6 : 0.3} c="#0E0A18" />
    </g>
  );
};

/* ---------- lò gạch ---------- */
const Lo: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), nguoi = has("nguoi");
  return (
    <g>
      <Troi g={nguoi ? "toi" : "som"} y={1000} mx={260} my={300} />
      {/* lò tròn gạch, ống khói cao */}<path d="M520 1000 L560 120 H660 L700 1000Z" fill="#8A4A32" stroke={L} strokeWidth={8} />{vach(14).map((_, i) => <path key={i} d={`M${540 + i * 1.4} ${180 + i * 60} H${680 - i * 1.4}`} stroke="#6A3424" strokeWidth={3} />)}
      {!nguoi && <g fill="#4A4448" opacity={0.6}>{vach(6).map((_, i) => <circle key={i} cx={610 + Math.sin(f / 20 + i) * 30 + i * 30} cy={100 - ((f * 1.2 + i * 70) % 420)} r={60 + i * 10} />)}</g>}
      <path d="M200 1000 Q200 700 450 640 Q720 600 900 700 Q1000 800 1000 1000Z" fill="#A8583A" stroke={L} strokeWidth={8} />{[300, 520, 760].map((c) => <g key={c}><path d={`M${c - 50} 1000 V900 Q${c} 840 ${c + 50} 900 V1000Z`} fill={nguoi ? "#2A1A18" : "#FF8A3A"} stroke={L} strokeWidth={6} />{!nguoi && <Quang x={c} y={940} r={140} k={0.8} c="#FF7A2A" />}</g>)}
      <path d="M-300 1000 H1380 V2000 H-300Z" fill="#9A6A48" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1040 + i * 120} H1380`} stroke="#7A4A30" strokeWidth={3} opacity={0.4} />)}
      {/* chồng gạch mộc */}{[[120, 1500], [880, 1400], [980, 1700]].map(([x, y], k) => <g key={k}>{vach(5).map((_, j) => vach(4).map((__, i) => <rect key={`${j}-${i}`} x={x - 120 + i * 60 + (j % 2) * 30} y={y - j * 34} width={56} height={30} fill={nguoi ? "#7A5040" : "#C86A48"} stroke={L} strokeWidth={3} />))}</g>)}
      {/* 6c · ông Tiệp (46) vác gạch trên vai trái; 29b · lò nguội, ông Phụng cầm cuốn sổ, bảng bán lò */}
      {has("vac") && <g><Roi who="tiepTreNha" x={500} y={1820} s={2.3} e="neutral" mat="xuong" mieng="neutral" nhin={4} p={[700, 1380]} them={{ shirt: "#8A6A4E" }} /><g transform="translate(640 1330) rotate(-8)">{vach(3).map((_, i) => <rect key={i} x={-90 + i * 60} y={-40 - (i % 2) * 6} width={56} height={30} fill="#C86A48" stroke={L} strokeWidth={4} />)}</g></g>}
      {nguoi && <g><g transform="translate(260 1280) rotate(-3)"><R x={-150} y={-90} w={300} h={140} f="#F2EEE2" k={6} r={6} /><Chu x={0} y={4} s={56} c="#C8282E" a="middle" b={900}>BÁN LÒ</Chu></g><path d="M260 1330 V1600" stroke={L} strokeWidth={14} /><Roi who="phung" x={680} y={1840} s={2.3} e="sad" mat="xuong" mieng="sad" cui={10} t={[560, 1420]} p={[640, 1430]} /><SoXanh x={600} y={1410} s={0.18} gap={1} r={-70} /></g>}
      <Oi k={0.35} c="#1A0A08" />
    </g>
  );
};

/* ---------- quán nước đầu làng ---------- */
const QuanNuoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Quan", variant);
  return (
    <g>
      <Troi g="ngay" y={900} mx={900} my={200} /><XomXa y={900} />
      <path d="M-300 900 H1380 V2000 H-300Z" fill="#B8A888" />
      {/* mái tôn, cột tre, quầy kẹo lạc, phích, ấm */}<path d="M-100 380 L1180 500" stroke={L} strokeWidth={0} /><path d="M-200 360 H1280 L1220 470 H-140Z" fill="#7A8A9A" stroke={L} strokeWidth={8} />{vach(14).map((_, i) => <path key={i} d={`M${-180 + i * 100} 364 L${-130 + i * 100} 466`} stroke="#5A6A7A" strokeWidth={4} />)}
      {[40, 1040].map((c) => <g key={c}><path d={`M${c} 470 V1700`} stroke={L} strokeWidth={26} /><path d={`M${c} 470 V1700`} stroke="#C8B070" strokeWidth={16} /></g>)}
      <g transform="translate(860 1130)"><R x={-150} y={-40} w={300} h={260} f="#8A5A3A" k={7} />{[[-110, -120, "#F2D27A"], [-30, -130, "#E8A0B0"], [50, -120, "#A8D88C"]].map(([x, y, c], i) => <g key={i}><rect x={x as number} y={y as number} width={64} height={80} rx={10} fill="#E8F2F4" opacity={0.6} stroke={L} strokeWidth={4} /><rect x={(x as number) + 8} y={(y as number) + 30} width={48} height={42} fill={c as string} /></g>)}<g transform="translate(120 -40)"><rect x={-20} y={-110} width={40} height={110} rx={8} fill="#D84A3A" stroke={L} strokeWidth={4} /><rect x={-12} y={-126} width={24} height={18} fill="#8A8A90" stroke={L} strokeWidth={3} /></g></g>
      <g transform="translate(470 1330)"><path d="M-240 0 H240 V30 H-240Z" fill="#6A4A2E" stroke={L} strokeWidth={6} /><path d="M-210 30 V200 M210 30 V200" stroke={L} strokeWidth={14} /><path d="M-60 0 Q-70 -70 -30 -70 Q10 -70 0 0Z" fill="#E8E4DA" stroke={L} strokeWidth={4} />{[40, 100, 150, -140].map((c) => <path key={c} d={`M${c - 16} 0 L${c - 12} -36 H${c + 12} L${c + 16} 0Z`} fill="#E8E2C8" stroke={L} strokeWidth={3} />)}<path d={`M-30 -80 q${6 + Math.sin(f / 8) * 6} -40 0 -80`} stroke="#FFF" strokeWidth={8} opacity={0.4} fill="none" /></g>
      {/* 11 · mấy ông ngồi ghế nhựa thấp cười nói; một ông giơ mười ngón tay; "tôi" ngồi quay lưng ở tiền cảnh */}
      {has("ban") && <g><Roi who="k4" x={230} y={1520} s={1.5} ngoi e="happy" mieng="happy" nhin={6} t={[150, 1100]} p={[310, 1100]} />{[150, 310].map((c) => <g key={c}>{vach(5).map((_, i) => <path key={i} d={`M${c - 16 + i * 8} 1100 v-26`} stroke={L} strokeWidth={5} strokeLinecap="round" />)}</g>)}<Roi who="k8" x={480} y={1500} s={1.45} ngoi e="happy" mieng="happy" mat="cuoi" nhin={-4} /><Roi who="k6" x={720} y={1520} s={1.5} ngoi e="neutral" mieng="happy" nhin={-6} /><Roi who="toi" x={420} y={2100} s={2.6} ngoi lung /></g>}
      {/* 11b · cận ông cụ hạ giọng, tay chỉ ra đường làng */}
      {has("ke") && <g><Roi who="k8" x={480} y={2020} s={3.2} ngoi e="neutral" mieng="neutral" o={noi} nhin={6} t={[300, 1760]} p={[900, 1300]} /></g>}
      <Oi k={0.25} />
    </g>
  );
};

/* ---------- sau đền: gốc nhãn, sương sớm ---------- */
const Suong: React.FC<{ y: number; o?: number }> = ({ y, o = 0.45 }) => { const f = useCurrentFrame(); return <g fill="#EEF2F2" opacity={o}>{vach(6).map((_, i) => <ellipse key={i} cx={((i * 260 + f * (0.6 + i * 0.1)) % 1500) - 200} cy={y + (i % 3) * 120} rx={360} ry={70} />)}</g>; };
const SauDen: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Sau", variant);
  return (
    <g>
      <Troi g="som" y={1000} /><Suong y={600} o={0.55} />
      {/* tường hậu đền rêu, mái ngói cong */}<path d="M-300 640 H760 V1200 H-300Z" fill="#9A9080" stroke={L} strokeWidth={8} />{vach(30).map((_, i) => <circle key={i} cx={-200 + r01(i, 2) * 940} cy={700 + r01(i, 3) * 480} r={10 + r01(i, 4) * 26} fill="#5E7A4A" opacity={0.5} />)}<path d="M-320 650 H780 L840 560 Q700 590 600 520 H-320Z" fill="#6A3A2A" stroke={L} strokeWidth={8} />
      <path d="M-300 1200 H1380 V2000 H-300Z" fill="#6E8A5A" /><path d="M-300 1200 H1380" stroke="#4E6A3E" strokeWidth={8} />
      <CayNhan x={840} y={1500} s={1.25} /><Suong y={1300} o={0.35} />
      {/* 13 · ông Tiệp kéo Trường ra gốc nhãn, nói khẽ, mắt nhìn đi chỗ khác */}
      {has("hai") && <g><Roi who="tiepDo" x={420} y={1800} s={2.3} e="sad" mat="mo" mieng="sad" o={noi} nhin={-8} dau={-6} p={[640, 1290]} /><Roi who="truongDo" x={740} y={1820} s={2.4} e="neutral" mieng="neutral" nhin={-6} /></g>}
      {/* 13b · cận Trường sững · 13c cận ông Tiệp không nhìn con */}
      {has("truong") && <g><Roi who="tiepDo" x={160} y={1880} s={2.4} e="sad" mat="xuong" mieng="sad" lung /><Roi who="truongDo" x={640} y={2160} s={3.6} e="surprised" mat="to" mieng="sad" o={noi} nhin={-6} /></g>}
      {has("tiep") && <g><Roi who="truongDo" x={900} y={1900} s={2.4} lung /><Roi who="tiepDo" x={460} y={2160} s={3.6} e="sad" mat="xuong" mieng="sad" o={noi} nhin={-9} dau={-8} /></g>}
      {/* 14 · Trường đứng một mình dưới gốc nhãn, nhìn theo lưng bố đi vào sương · 14b cận Trường */}
      {has("mot") && <g><Roi who="tiepDo" x={len(f, 0, 200, 300, 220)} y={1400} s={1.1} lung /><Suong y={1250} o={0.4} /><Roi who="truongDo" x={760} y={1860} s={2.3} e="sad" mieng="sad" nhin={-7} /></g>}
      {has("canTruong") && <g><Roi who="truongDo" x={560} y={2200} s={3.9} e="sad" mieng="sad" nhin={-4} dau={4} /></g>}
      <Suong y={1700} o={0.3} /><Oi k={0.3} c="#2A3A3A" />
    </g>
  );
};

/* ---------- sân đền ---------- */
const SanDen: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = has("dem");
  return (
    <g>
      <Troi g={dem ? "dem" : "ngay"} y={900} mx={dem ? 860 : 220} my={200} />
      {/* tam quan đền: mái cong ba tầng, cổng giữa */}<g strokeLinejoin="round"><path d="M100 900 V560 H980 V900Z" fill={dem ? "#5A4232" : "#C8A878"} stroke={L} strokeWidth={8} /><path d="M40 570 Q300 600 540 520 Q780 600 1040 570 L960 470 H120Z" fill={dem ? "#3A2A26" : "#8A3A2A"} stroke={L} strokeWidth={8} /><path d="M200 470 Q380 490 540 430 Q700 490 880 470 L820 390 H260Z" fill={dem ? "#3A2A26" : "#8A3A2A"} stroke={L} strokeWidth={8} /><path d="M420 900 V660 Q540 600 660 660 V900Z" fill={dem ? "#1A0E0A" : "#4A2A1A"} stroke={L} strokeWidth={6} />{dem && <Quang x={540} y={760} r={300} k={0.8} c="#FF9A4A" />}{[200, 880].map((c) => <rect key={c} x={c - 40} y={640} width={80} height={110} fill={dem ? "#E8A050" : "#5A3A2A"} stroke={L} strokeWidth={5} />)}</g>
      <path d="M-300 900 H1380 V2000 H-300Z" fill={dem ? "#4A3A34" : "#C89A78"} />{vach(12).map((_, i) => <path key={i} d={`M${-400 + i * 160} 2000 L${200 + i * 60} 900`} stroke={dem ? "#3A2A24" : "#A87A5A"} strokeWidth={4} />)}{[1000, 1150, 1350, 1600].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={dem ? "#3A2A24" : "#A87A5A"} strokeWidth={4} />)}
      {/* lư hương đá giữa sân */}<g transform="translate(540 1080)"><path d="M-70 0 H70 L50 -100 H-50Z" fill="#8A8A82" stroke={L} strokeWidth={6} /><path d="M-90 -100 H90 L70 -150 H-70Z" fill="#9A9A92" stroke={L} strokeWidth={6} /></g>
      {/* 29 · đêm: bà Hưởng ôm phong bì về, bước ra cổng đền */}
      {has("ve") && <g><Roi who="huong" x={540} y={1340} s={1.6} e="sad" mat="xuong" mieng="sad" cui={6} t={[500, 1020]} p={[580, 1020]} /><PhongBi x={540} y={1010} s={0.26} r={-6} day /><Roi who="huong" x={540} y={1340} s={1.6} chiTay t={[500, 1020]} p={[580, 1020]} /><DanXem y={1700} s={1.6} x0={-40} x1={360} n={2} seed={1} lung /><DanXem y={1700} s={1.6} x0={720} x1={1120} n={2} seed={3} lung /></g>}
      {/* 29c · ngày: ông Phụng quỳ giữa sân tạ, cả làng đứng nhìn, không ai đỡ */}
      {has("quy") && <g><DanXem y={1230} s={1.15} x0={-20} x1={1100} n={7} seed={2} /><DanXem y={1610} s={2.3} x0={-120} x1={340} n={2} seed={5} /><DanXem y={1610} s={2.3} x0={740} x1={1200} n={2} seed={6} />
        <path d="M360 1560 H720 L760 1640 H320Z" fill="#B8302A" stroke={L} strokeWidth={5} /><path d="M380 1572 H700 L734 1628 H346Z" fill="#E2C884" /><Roi who="phung" x={540} y={1580} s={2.3} quy e="sad" mat="xuong" mieng="sad" cui={12} dau={-4} t={[508, 1300]} p={[572, 1300]} /><Roi who="phung" x={540} y={1580} s={2.3} quy chiTay t={[508, 1300]} p={[572, 1300]} /></g>}
      <Oi k={dem ? 0.6 : 0.3} c="#0E0A18" />
    </g>
  );
};

export const NGOAI_BG: Record<string, BgTap> = {
  kieuDungDuong: {
    label: "Đường làng ngày rước (nắng xuân, cờ ngũ sắc, trống cái): kiệu bát cống nhìn thẳng, hai người đòn đầu (trái ông Tiệp, phải Trường), các cổng nhà hai bên. Người vẽ sẵn",
    outdoor: true,
    variants: { cong: "kiệu dừng sững trước cổng gạch", phung: "ông Phụng chắp tay trước cổng gạch", xua: "hồi tưởng nắng chiều úa: kiệu đứng trước cổng nhà Trường, thằng bé ở cổng, ông Tiệp đòn đầu cúi gằm", dan: "(với xua) dân xì xào", tiepGan: "phóng sát người đòn đầu trái", truongGan: "phóng sát người đòn đầu phải", nay: "năm nay: Trường đòn đầu", moi: "ghé cổng nhà mới xây, chủ nhà vái, pháo nổ", treGan: "(với tre) phóng vào hai bà cháu", tre: "cổng tre bà Hưởng khăn tang và thằng cháu, kiệu còn xa", ham: "trước cổng tre: ông Tiệp hãm, kiệu chao rồi đứng", phungTre: "ông Phụng nói to trước cổng tre, bà Hưởng ôm cháu ngồi sụp", nhac: "cận mái kiệu đứng, bốn quả nhạc đồng vẫn rung (điềm 2)", sup: "gần: bà Hưởng ôm cháu ngồi sụp, ông Phụng nói phía sau", chau: "thằng bé áo đồng phục nép cổng, Trường ở đòn nhìn xuống", thang: "năm sau: kiệu đi một mạch, Trường đòn đầu", quaCong: "kiệu đi qua cổng nhà Trường, ông Tiệp đứng trong cổng cúi đầu", gan: "phóng gần", noi: "người vẽ sẵn mở miệng theo giọng cảnh" },
    render: (v) => <Duong variant={v} />,
  },
  kieuDungDe: { label: "Đê sông Luộc chiều: đường đất trên đê, sông lấp lánh, bãi ngô; xe máy đi về phía máy quay (Trường chở bà Mến)", outdoor: true, variants: { xa: "hai xe máy trên đê", gan: "gần: Trường vừa lái vừa kể", noi: "mở miệng theo giọng" }, render: (v) => <De variant={v} /> },
  kieuDungNgo: { label: "Ngõ làng tường gạch hai bên: ngày hoặc đêm đèn đường", outdoor: true, variants: { dem: "đêm, đèn đường", rieng: "(với dem) ông Phụng nói riêng với ông Tiệp", tra: "bà Uyển cầm phong bì đi, Trường đứng nhìn", dong: "cổng sắt đóng chặt, ông Tiệp cầm phong bì" }, render: (v) => <Ngo variant={v} /> },
  kieuDungLo: { label: "Lò gạch ông Phụng: lò tròn, ống khói, chồng gạch mộc", outdoor: true, variants: { vac: "ông Tiệp vác gạch, lò đỏ lửa, khói", nguoi: "lò nguội, bảng BÁN LÒ, ông Phụng cầm sổ" }, render: (v) => <Lo variant={v} /> },
  kieuDungQuan: { label: "Quán nước đầu làng: mái tôn, cột tre, quầy lọ kẹo, ấm chén, ghế nhựa thấp", outdoor: true, variants: { ban: "mấy ông ngồi kể, một ông giơ mười ngón tay", ke: "cận ông cụ chỉ tay ra đường", noi: "mở miệng theo giọng" }, render: (v) => <QuanNuoc variant={v} /> },
  kieuDungSau: { label: "Sau đền sáng sớm: tường rêu, mái ngói, gốc nhãn già, sương", outdoor: true, variants: { hai: "ông Tiệp nói khẽ với Trường", truong: "cận Trường", tiep: "cận ông Tiệp nhìn đi chỗ khác", mot: "Trường một mình nhìn theo lưng bố", canTruong: "cận Trường buồn", noi: "mở miệng theo giọng" }, render: (v) => <SauDen variant={v} /> },
  kieuDungSan: { label: "Sân đền làng: tam quan mái cong, sân gạch, lư hương đá", outdoor: true, variants: { dem: "đêm", ve: "(với dem) bà Hưởng ôm phong bì ra về", quy: "ông Phụng quỳ giữa sân, cả làng đứng nhìn" }, render: (v) => <SanDen variant={v} /> },
};
