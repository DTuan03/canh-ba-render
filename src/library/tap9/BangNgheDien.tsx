import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanChau, ChieuTrang, Chu, DanNguyet, DienThoai, HomAo, KhanDo, LoaThung, MayQuay, Micro, Nen, Oi, PhongBat, Quang, QuatTrang, r01, TamBang, useHas } from "./BangNgheChung";
import { BAC, KH, L, len, NHU, Roi, useCum, useNoi, useUid, vach, type P2 } from "./BangNgheNguoi";

/* ĐIỆN BẾN NGANG (điện của mẹ, sát bến sông Ninh Cơ): gian nhỏ mái ngói, vì kèo gỗ, tường vôi trắng ngả lam, đèn lồng trắng; ban Chầu Đệ Tam toàn đồ trắng
 * (BanChau), cửa sổ song gỗ trái nhìn ra sông, cửa ra hiên bên phải; nền gạch đỏ, chiếu trắng viền lam. Ngày lễ: phông bạt đỏ chữ vàng của hội che nửa vách trái,
 * máy quay chân ba, loa thùng. Bảng màu: trắng ngà, lam bạc, ánh nến vàng; đồ của hội đỏ chóe chen vào. */
type DP = { gio?: "chieu" | "toi" | "dem" | "sang" | "le"; trong?: "lo" | "trong" | "quat" | "bang" | "up"; lau?: number; quat?: number; phong?: boolean; may?: boolean; hom?: boolean; sang?: number };
/** gian điện nhìn thẳng ban Chầu (ban ở x 540, mép trước y 1010; khoảng trống trước bát hương ở ~ (540, 960)). Chiếu từ y 1200 xuống. */
export const Dien: React.FC<DP> = ({ gio = "chieu", trong = "lo", lau = 0, quat = 1, phong, may, hom = true, sang = 0 }) => {
  const f = useCurrentFrame(), toi = gio === "toi" || gio === "dem";
  const ngoai = gio === "chieu" ? ["#E8A070", "#C88A6A"] : gio === "sang" ? ["#DDE8EE", "#C8D8E0"] : gio === "le" ? ["#E8EEF2", "#C8D8E0"] : ["#141C30", "#0C1222"];
  return (
    <g>
      <Nen c={toi ? ["#0C0C12", "#14141C", "#1C1A22"] : ["#2A2422", "#3A322E", "#4A403A"]} y={1200} />
      {/* vì kèo, mái ngói nhìn từ trong */}<path d="M-300 -300 H1380 V270 H-300Z" fill={toi ? "#1A1410" : "#3A2A1E"} />{vach(16).map((_, i) => <path key={i} d={`M${-300 + i * 110} -300 V270`} stroke={toi ? "#120E0A" : "#2A1C12"} strokeWidth={22} />)}
      <path d="M-300 250 H1380" stroke={L} strokeWidth={34} /><path d="M-300 250 H1380" stroke={toi ? "#3A2A1A" : "#6A4A2E"} strokeWidth={24} />
      {/* tường vôi trắng ngả lam */}<path d="M-300 270 H1380 V1200 H-300Z" fill={toi ? "#4A5660" : "#D8E0E0"} stroke={L} strokeWidth={8} />
      {vach(8).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={360 + r01(i, 3) * 700} rx={50 + r01(i, 4) * 80} ry={16 + r01(i, 5) * 30} fill={toi ? "#3E4852" : "#C2CCD0"} opacity={0.5} />)}
      <path d="M-300 1080 H1380 V1200 H-300Z" fill={toi ? "#36404A" : "#A8B8C0"} />
      {/* cửa sổ song gỗ trái: ngoài là sông */}<g><rect x={30} y={470} width={230} height={420} fill={ngoai[0]} stroke={L} strokeWidth={8} /><rect x={30} y={720} width={230} height={170} fill={ngoai[1]} />{!toi && <path d="M30 720 Q140 700 260 724" stroke="#F6E8D0" strokeWidth={4} fill="none" opacity={0.6} />}{toi && <circle cx={190} cy={560} r={26} fill="#F2F0E0" opacity={0.8} />}{vach(6).map((_, i) => <path key={i} d={`M${60 + i * 34} 474 V886`} stroke="#5A3A22" strokeWidth={9} />)}<rect x={18} y={458} width={254} height={444} fill="none" stroke="#5A3A22" strokeWidth={16} /></g>
      {/* cửa ra hiên phải */}<g><rect x={870} y={430} width={250} height={770} fill={ngoai[0]} stroke={L} strokeWidth={8} /><rect x={870} y={980} width={250} height={220} fill={toi ? "#1A1A22" : "#B8A890"} />{!toi && <path d="M880 1000 H1100" stroke="#8A7A62" strokeWidth={6} />}<path d="M870 430 L830 450 V1220 L870 1200Z" fill="#7A5A3A" stroke={L} strokeWidth={6} /></g>
      {/* đèn lồng trắng treo */}{[220, 860].map((c, i) => <g key={c} transform={`translate(${c} 270) rotate(${Math.sin(f / 50 + i) * 2})`}><path d="M0 0 V70" stroke={L} strokeWidth={4} /><ellipse cy={130} rx={50} ry={62} fill="#F4F2EA" stroke={L} strokeWidth={5} />{[-30, 0, 30].map((k) => <path key={k} d={`M${k} 70 Q${k * 1.4} 130 ${k} 190`} stroke="#D2CEC2" strokeWidth={3} fill="none" />)}<rect x={-26} y={186} width={52} height={14} fill="#C8282A" stroke={L} strokeWidth={3} /><path d="M0 200 V240" stroke="#C8282A" strokeWidth={4} />{toi && <Quang x={0} y={130} r={200} k={0.5} c="#FFE0A0" />}</g>)}
      {hom && <HomAo x={150} y={1190} s={0.5} />}
      {phong && <PhongBat x={-40} y={330} w={640} h={560} r={-1.5} />}
      <BanChau x={540} y={1010} s={0.78} trong={trong} lau={lau} quat={quat} sang={sang} khoi={!(gio === "dem")} />
      {/* nền gạch đỏ */}<path d="M-300 1200 H1380 V2300 H-300Z" fill={toi ? "#4A2A24" : "#9A5A48"} />{vach(12).map((_, i) => <path key={i} d={`M${-800 + i * 220} 2300 L${200 + i * 70} 1200`} stroke={toi ? "#3A201A" : "#7E4838"} strokeWidth={4} />)}{[1280, 1390, 1530, 1710, 1930].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#3A201A" : "#7E4838"} strokeWidth={4} />)}
      <ChieuTrang q={[[110, 1230], [970, 1230], [1170, 1960], [-90, 1960]]} />
      {may && <g><MayQuay x={930} y={1420} s={0.62} /><LoaThung x={110} y={1330} s={0.62} /></g>}
      {gio === "sang" && <g><path d="M30 470 L260 470 L700 1500 L300 1700Z" fill="#FFF6D8" opacity={0.18} />{vach(10).map((_, i) => <circle key={i} cx={200 + ((r01(i, 2) * 400 + f * 0.6) % 400)} cy={700 + r01(i, 3) * 700} r={3} fill="#FFF6D8" opacity={0.5} />)}</g>}
      {toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#06060E" opacity={gio === "dem" ? 0.45 : 0.25} />}
      {toi && <Quang x={540} y={850} r={520} k={0.45} c="#FFD08A" />}
      {gio === "le" && <Quang x={540} y={700} r={700} k={0.2} c="#FFF0D0" />}
    </g>
  );
};
/** che mặt người vẽ sẵn bằng vùng tối (ngược sáng): gốc = tâm đầu */
const CheMat: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => { const id = useUid(); return <g><defs><radialGradient id={id}><stop offset="0" stopColor="#0A0810" stopOpacity={0.92} /><stop offset="0.6" stopColor="#0A0810" stopOpacity={0.8} /><stop offset="1" stopColor="#0A0810" stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r * 1.25} ry={r * 1.1} fill={`url(#${id})`} /></g>; };
/** con nhang quỳ trên chiếu (lớp xa) */
const ConNhang: React.FC<{ n: number; y?: number; s?: number }> = ({ n, y = 1330, s = 1.05 }) => {
  const C: [number, number][] = [[180, 0], [900, 6], [300, 40], [790, 44], [120, 90], [960, 96], [420, 70], [680, 76]];
  return <g>{C.slice(0, n).map(([x, dy], i) => <Roi key={i} who={KH[(i + 2) % 8]} x={x} y={y + dy} s={s + dy / 400} quy e="neutral" mieng="neutral" nhin={x < 540 ? 5 : -5} />)}</g>;
};

const DienCanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Dien", variant), cum = useCum("Dien", variant);
  return (
    <g>
      {/* BÌA (khung 0): giá Chầu áo trắng hai tay cầm tấm bằng khung kính úp mặt, sắp đặt xuống chiếu; phông bạt đỏ sau lưng; mặt chìm trong bóng; chữ bìa ở nửa dưới */}
      {has("bia") && <g><Dien gio="le" phong trong="trong" may={false} /><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0610" opacity={0.34} /><Quang x={540} y={1000} r={520} k={0.45} c="#FFE8B0" />
        <Roi who="meChau" mat="xuong" x={540} y={1500} s={2.7} e="neutral" mieng="neutral" khongT khongP />
        <TamBang x={540} y={1000} s={0.52} r={-2} khung ten="" />
        <Roi who="meChau" x={540} y={1500} s={2.7} chiTay dai={42} t={[420, 1070]} p={[660, 1060]} />
        <Oi k={0.55} /></g>}
      {/* 1 · cận: giá Chầu (mặt chìm trong bóng) đặt tấm bằng úp xuống chiếu trước người đàn ông đang quỳ (quay lưng, tiền cảnh phải) */}
      {has("mo") && (() => { const h = len(f, 0, 40, 1250, 1420); return <g><Dien gio="le" phong trong="trong" may={false} /><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0610" opacity={0.28} />
        <g transform="translate(-260 -760) scale(1.6)"><Roi who="meChau" mat="xuong" x={470} y={1560} s={1.5} e="neutral" mieng="neutral" quy khongT khongP /></g>
        <TamBang x={470} y={h} s={0.46} r={2} khung up />
        <g transform="translate(-260 -760) scale(1.6)"><Roi who="meChau" x={470} y={1560} s={1.5} quy chiTay dai={42} t={[400, (h + 760) / 1.6 + 6]} p={[500, (h + 760) / 1.6]} /></g>
        <QuatTrang x={760} y={1080} s={0.42} xoe={0} r={35} />
        <Roi who="huanAo" x={830} y={2020} s={3.1} quy lung /><Oi k={0.55} /></g>; })()}
      {/* 7b · chiều, bà Ngoạn tóc bạc búi gọn đứng lau bát hương trên ban Chầu toàn đồ trắng */}
      {has("lau") && (() => { const k = Math.sin(f / 6) * 16; return <g><g transform="translate(-300 -380) scale(1.55)"><Dien gio="chieu" /></g><Roi who="me" x={850} y={1800} s={2.6} flip e="neutral" mieng="neutral" nhin={-6} p={[560 + k, 1000]} gp={1} t={[700, 1180]} /><g transform={`translate(${560 + k} 1000)`}><path d="M-30 -14 Q0 -24 30 -12 L26 16 Q0 24 -28 14Z" fill="#E8E2D0" stroke={L} strokeWidth={4} /></g><Oi k={0.45} /></g>; })()}
      {/* 8 · rằm chiều tối: chiếu chỉ có hai bà cụ; bà Ngoạn ngồi nhìn ra cửa (đường); Huấn ngồi bậc cửa bên phải, quay lưng */}
      {has("ram") && <g><Dien gio="chieu" /><Roi who="k3" x={420} y={1400} s={1.15} quy e="neutral" mieng="neutral" /><Roi who="k8" x={600} y={1410} s={1.15} quy e="sad" mieng="sad" them={{ hair: "greyBun", glasses: false, shirt: "#5A6A4A" }} /><Roi who="me" x={250} y={1560} s={1.5} quy flip e="sad" mieng="neutral" nhin={7} /><Roi who="huan" x={960} y={1300} s={1.35} ngoi lung /><Oi k={0.4} /></g>}
      {/* 8b · bà Ngoạn cười, không ngẩng lên, tay gấp tiền vàng mã thành thỏi */}
      {has("me") && (() => { const g = Math.sin(f / 8) * 8; return <g><g transform="translate(-380 -700) scale(1.75)"><Dien gio="chieu" /></g><Roi who="me" x={520} y={2060} s={3.6} quy e="happy" mieng="happy" mat="xuong" o={noi * 0.7} dau={4} t={[420, 1640 + g]} p={[640, 1640 - g]} /><g transform={`translate(530 ${1650})`}><rect x={-90} y={-30} width={180} height={60} fill="#E8C24A" stroke={L} strokeWidth={4} /><rect x={-70} y={-20} width={140} height={40} fill="#D8A82A" /></g><Oi k={0.45} /></g>; })()}
      {/* 10 · tối, bà Ngoạn dời lọ hoa sứ trắng sang bên, lau một khoảng trống ngay trước bát hương */}
      {has("toi") && (() => { const lau = len(f, 20, 200, 0, 1); return <g><g transform="translate(-260 -330) scale(1.5)"><Dien gio="toi" trong="trong" lau={lau} /></g><Roi who="me" x={300} y={1900} s={2.7} lung p={[560 + Math.sin(f / 5) * 40, 1080]} gp={1} /><Oi k={0.55} /></g>; })()}
      {/* 11b · sáng: chiếc quạt trắng xòe tròn nằm đúng khoảng trống trên ban (cận ban) */}
      {has("sang") && <g><g transform="translate(-670 -1080) scale(2.24)"><Dien gio="sang" trong="quat" sang={0.25} /></g><Oi k={0.4} /></g>}
      {/* 12 · bà Ngoạn đứng trước ban, hai tay gấp quạt lại, run */}
      {has("gap") && (() => { const run = Math.sin(f * 1.3) * 3, xoe = len(f, 10, 120, 1, 0); return <g><g transform="translate(-260 -330) scale(1.5)"><Dien gio="sang" trong="trong" /></g><Roi who="me" x={540} y={1960} s={2.9} e="sad" mieng="sad" mat="xuong" khongT khongP /><QuatTrang x={540 + run} y={1430} s={0.5} xoe={xoe} nam={0.8} /><Roi who="me" x={540} y={1960} s={2.9} chiTay t={[430 + run, 1460]} p={[650 - run, 1460]} /><Oi k={0.45} /></g>; })()}
      {/* 12b · Huấn đứng ở cửa (quay lưng, tiền cảnh) nhìn mẹ cất quạt vào hòm, xa */}
      {has("nhin") && <g><Dien gio="sang" trong="trong" /><Roi who="me" x={200} y={1300} s={1.3} lung p={[160, 1200]} /><Roi who="huan" x={820} y={2020} s={2.6} lung /><Oi k={0.45} /></g>}
      {/* 20 · ngày lễ: phông bạt đỏ che nửa vách, tấm bằng khung kính dựng trên ban đúng khoảng trống; máy quay, ông Đắc cầm micro; ông cung văn ôm đàn vào chiếu */}
      {has("le") && <g><Dien gio="le" phong trong="bang" may /><Roi who="dac" x={810} y={1500} s={1.6} e="happy" mieng="happy" nhin={-5} t={[760, 1240]} /><Micro x={762} y={1240} s={0.8} r={-10} /><Roi who="quay" x={980} y={1560} s={1.55} e="neutral" mieng="neutral" nhin={-5} /><Roi who="cv" x={330} y={1520} s={1.5} e="neutral" mieng="neutral" nhin={5} t={[290, 1310]} p={[390, 1250]} /><g transform="translate(340 1300) scale(0.5)"><DanNguyet x={0} y={0} r={-30} /></g><Oi k={0.4} /></g>}
      {/* 20b · người của hội định bật loa, bà Ngoạn (áo dài trắng) lắc đầu; ông cung văn ngồi vào chiếu, ôm đàn nguyệt */}
      {has("loa") && (() => { const lac = Math.sin(f / 5) * 7; return <g><g transform="translate(-200 -260) scale(1.4)"><Dien gio="le" phong trong="bang" /></g><LoaThung x={220} y={1640} s={1.0} /><Roi who="quay" x={330} y={1820} s={2.3} e="neutral" mieng="neutral" nhin={5} t={[260, 1420]} /><Roi who="meAoDai" x={720} y={1860} s={2.4} flip e="sad" mieng="sad" dau={lac} nhin={-5} p={[600, 1520]} gp={1} /><Roi who="cv" x={960} y={1820} s={1.7} quy e="neutral" mieng="neutral" nhin={-5} /><g transform="translate(910 1560) scale(0.55)"><DanNguyet x={0} y={0} r={-40} /></g><Oi k={0.4} /></g>; })()}
      {/* 21 · bà Ngoạn trùm khăn đỏ, ngồi lặng trước ban (quay lưng), cung văn ngồi đàn bên chiếu, máy quay */}
      {has("trum") && <g><Dien gio="le" phong trong="bang" may /><ConNhang n={4} y={1520} s={1.2} /><Roi who="meAoDai" x={540} y={1560} s={1.7} quy lung trum /><Roi who="cv" x={880} y={1440} s={1.4} quy flip e="neutral" mieng="neutral" nhin={-5} /><g transform="translate(830 1330) scale(0.45)"><DanNguyet x={0} y={0} r={-50} rung /></g><Oi k={0.45} /></g>}
      {/* 21b · khai khăn: áo trắng, khăn vành trắng, tay cầm quạt trắng gập; khăn đỏ đặt bên */}
      {has("khai") && <g><g transform="translate(-200 -280) scale(1.4)"><Dien gio="le" phong trong="bang" /></g><Roi who="meChau" x={540} y={1960} s={3.0} quy e="neutral" mieng="neutral" mat="xuong" khongP /><QuatTrang x={700} y={1540} s={0.6} xoe={0} r={10} /><Roi who="meChau" x={540} y={1960} s={3.0} quy chiTay dai={42} khongT p={[690, 1560]} /><KhanDo x={250} y={1820} s={1.1} r={-8} /><Oi k={0.45} /></g>}
      {/* 22 · giá Chầu ngồi im, nhìn lên ban rất lâu: thấy cái lưng thẳng, quạt gập trên gối (quay lưng) */}
      {has("lung") && <g><g transform="translate(-160 -200) scale(1.3)"><Dien gio="le" phong trong="bang" sang={0.15} /></g><Roi who="meChau" x={540} y={2040} s={3.3} quy lung dau={-4} /><Oi k={0.5} /></g>}
      {/* 23 · Chầu cầm tấm bằng khỏi ban, đi đến góc phông, đặt úp trước mặt Huấn đang quỳ */}
      {has("dat") && (() => { const h = len(f, 10, 70, 1180, 1500); return <g><g transform="translate(0 -80)"><Dien gio="le" phong trong="trong" may /></g><Roi who="dac" x={840} y={1480} s={1.5} e="surprised" mieng="neutral" nhin={-6} /><Roi who="meChau" mat="xuong" x={420} y={1700} s={2.0} e="neutral" mieng="neutral" nhin={3} khongT khongP dau={6} /><TamBang x={540} y={h} s={0.42} khung up /><Roi who="meChau" x={420} y={1700} s={2.0} chiTay dai={42} t={[460, h - 50]} p={[620, h - 60]} /><Roi who="huanAo" x={700} y={1820} s={1.85} quy flip e="sad" mieng="sad" mat="xuong" /><Oi k={0.45} /></g>; })()}
      {/* 23b · cận: giá Chầu (mặt nghiêm) một tay đặt trên tấm bằng úp trước gối Huấn, nói "Tờ giấy con in… đừng đặt lên ban ta." */}
      {has("phan") && <g><g transform="translate(-300 -500) scale(1.55)"><Dien gio="le" phong trong="trong" /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0610" opacity={0.2} /><Roi who="meChau" mat="xuong" x={380} y={1960} s={3.4} quy e="neutral" mieng="sad" o={noi} nhin={5} khongP /><TamBang x={620} y={1640} s={0.7} khung up r={-3} /><Roi who="meChau" x={380} y={1960} s={3.4} quy chiTay dai={42} khongT p={[600, 1560]} /><Roi who="huanAo" x={930} y={2240} s={3.2} quy lung /><Oi k={0.5} /></g>}
      {/* 24 · Chầu quay lại ban, đặt quạt xòe tròn vào khoảng trống, vái (quay lưng) */}
      {has("quat") && (() => { const xoe = len(f, 10, 50, 0.1, 1), vai = Math.max(0, Math.sin((f - 80) / 18)) * (f > 80 ? 14 : 0); return <g><g transform="translate(-220 -300) scale(1.42)"><Dien gio="le" phong trong={f > 60 ? "quat" : "trong"} sang={f > 60 ? 0.3 : 0} /></g>{f <= 60 && <QuatTrang x={540} y={1040} s={0.5} xoe={xoe} nam={0.6} sang={0.3} />}<Roi who="meChau" x={540} y={1980} s={2.9} lung cui={vai} t={[470, f > 60 ? 1500 - vai * 6 : 1100]} p={[610, f > 60 ? 1500 - vai * 6 : 1100]} /><Oi k={0.45} /></g>; })()}
      {/* 24b · thăng: bà Ngoạn ngồi sụp xuống chiếu, nhìn con; Huấn quỳ (lưng) */}
      {has("sup") && <g><g transform="translate(-200 -280) scale(1.4)"><Dien gio="le" phong trong="quat" /></g><Roi who="meChau" x={330} y={1840} s={2.4} ngoi e="sad" mieng="sad" mat="khoc" nhin={6} them={{ headwear: undefined }} /><Roi who="huanAo" x={830} y={2080} s={3.0} quy lung /><Oi k={0.5} /></g>}
      {/* 25 · Huấn lật tấm bằng, tháo khung, đứng dậy giữa điện */}
      {has("lat") && (() => { const dung = len(f, 30, 60, 0, 1); return <g><Dien gio="le" phong trong="quat" may /><Roi who="dac" x={860} y={1460} s={1.5} e="surprised" mieng="neutral" nhin={-6} /><Roi who="meChau" mat="xuong" x={220} y={1480} s={1.4} ngoi e="sad" mieng="sad" nhin={6} them={{ headwear: undefined }} />{dung < 0.5 ? <g><Roi who="huanAo" x={540} y={1760} s={1.9} quy e="determined" mieng="neutral" mat="xuong" khongT khongP /><TamBang x={540} y={1620} s={0.45} khung r={-8} /><Roi who="huanAo" x={540} y={1760} s={1.9} quy chiTay t={[430, 1610]} p={[650, 1620]} /></g> : <g><Roi who="huanAo" x={540} y={1760} s={1.9} e="determined" mieng="neutral" khongT khongP /><TamBang x={540} y={1290} s={0.42} r={0} /><Roi who="huanAo" x={540} y={1760} s={1.9} chiTay t={[440, 1300]} p={[640, 1300]} /><g transform="translate(250 1700) rotate(-10)"><rect x={-130} y={-96} width={260} height={192} fill="none" stroke={NHU} strokeWidth={14} /></g></g>}<Oi k={0.45} /></g>; })()}
      {/* 25b · Huấn đứng giơ tờ giấy lên dưới đèn, nói "Tấm này cháu in…"; ông Đắc với tay định giành */}
      {has("gio") && (() => { const v = Math.sin(f / 9) * 14; return <g><g transform="translate(-200 -320) scale(1.4)"><Dien gio="le" phong trong="quat" /></g><Roi who="huanAo" x={420} y={2020} s={3.0} e="determined" mieng="sad" o={noi} nhin={4} khongT khongP /><TamBang x={430 + v * 0.2} y={1500} s={0.62} r={-4} /><Roi who="huanAo" x={420} y={2020} s={3.0} chiTay t={[270, 1520]} p={[600, 1500]} /><Roi who="dac" x={940} y={2060} s={2.8} flip e="angry" mieng="angry" nhin={-6} /><Oi k={0.45} /></g>; })()}
      {/* 26c · ông Đắc cười gượng rồi gắt, chỉ tay vào Huấn, micro trong tay kia */}
      {has("gat") && <g><g transform="translate(-300 -500) scale(1.6)"><Dien gio="le" phong trong="quat" /></g><Roi who="dac" x={560} y={2060} s={3.5} e="angry" mieng="angry" o={noi} nhin={-6} t={[230, 1420]} p={[760, 1700]} /><Micro x={762} y={1700} s={1.3} r={10} /><Oi k={0.5} /></g>}
      {/* 27 · bà Mến chống tay bước vào chiếu, nhặt cái khung kính rỗng đặt sang bên, nói với ông Đắc */}
      {has("men") && <g><g transform="translate(-200 -300) scale(1.4)"><Dien gio="le" phong trong="quat" /></g><Roi who="baMen" x={500} y={2000} s={3.1} e="determined" mieng="neutral" o={noi} nhin={6} khongP /><g transform="translate(740 1500) rotate(-8)"><rect x={-150} y={-110} width={300} height={220} fill="none" stroke={L} strokeWidth={24} /><rect x={-150} y={-110} width={300} height={220} fill="none" stroke={NHU} strokeWidth={16} /><path d="M-130 -90 L-40 -90 L-130 30Z" fill="#FFF" opacity={0.18} /></g><Roi who="baMen" x={500} y={2000} s={3.1} chiTay khongT p={[640, 1560]} /><Oi k={0.45} /></g>}
      {/* 27b · đêm, điện vắng: Huấn ngồi trên chiếu chụp ảnh con dấu, đăng tin nhắn lên mạng, màn hình sáng mặt */}
      {has("dang") && <g><g transform="translate(-200 -280) scale(1.4)"><Dien gio="dem" trong="quat" phong={false} /></g><Roi who="huanAo" x={540} y={1920} s={3.0} ngoi e="determined" mieng="neutral" mat="xuong" t={[480, 1500]} p={[620, 1490]} /><Quang x={550} y={1380} r={360} k={0.55} c="#CDE6FF" /><g transform="translate(550 1480) rotate(-6)"><rect x={-50} y={-90} width={100} height={180} rx={14} fill="#16181E" stroke={L} strokeWidth={4} /><rect x={-42} y={-80} width={84} height={160} rx={8} fill="#E8F2FA" /></g><TamBang x={300} y={1820} s={0.5} r={-10} /><Oi k={0.55} /></g>}
      {/* 11 · nửa đêm: Huấn nằm trên phản ở gian ngoài, mở mắt; qua khung cửa thấy ban Chầu le lói (tiếng quạt "phạch") */}
      {has("nam") && <g><Nen c={["#08080E", "#0E0E16", "#14121A"]} y={2000} /><rect x={-300} y={200} width={1680} height={1200} fill="#1E2028" /><g><rect x={300} y={330} width={480} height={860} fill="#000" /><svg x={300} y={330} width={480} height={860} viewBox="270 380 540 968" preserveAspectRatio="xMidYMid slice"><Dien gio="dem" trong="trong" /></svg><rect x={300} y={330} width={480} height={860} fill="none" stroke="#3A2A1E" strokeWidth={22} /></g>
        <path d="M-300 1200 H1380 V2300 H-300Z" fill="#2A1E1A" /><g><path d="M-40 1500 H1120 L1160 1640 H-80Z" fill="#5A3A22" stroke={L} strokeWidth={8} /><path d="M-80 1640 H1160 V1700 H-80Z" fill="#3A2414" stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${i * 200} 1506 L${i * 200 - 20} 1636`} stroke="#4A2E1A" strokeWidth={5} />)}</g>
        <path d="M100 1470 Q540 1400 1040 1480 L1060 1540 Q540 1500 90 1530Z" fill="#6A7A8A" stroke={L} strokeWidth={5} /><Roi who="huanAo" x={980} y={1490} s={1.8} ng={-90} e="surprised" mieng="neutral" nhin={-4} khongT khongP them={{ shirt: "#4A5A6A" }} /><path d="M120 1460 Q540 1420 760 1450 L780 1520 Q500 1500 110 1530Z" fill="#8A6A8A" stroke={L} strokeWidth={5} />
        <Quang x={540} y={760} r={420} k={0.35} c="#FFE0A0" /><rect x={-300} y={-300} width={1680} height={2600} fill="#04040A" opacity={0.25} /><Oi k={0.6} /></g>}
      {/* 30b · tối: ban Chầu cận, quạt trắng xòe tròn ở chỗ dựng tấm bằng ngày ấy; bà Ngoạn (áo cánh) thắp hương, Huấn quỳ bên cạnh */}
      {has("cuoi") && <g><g transform="translate(-420 -560) scale(1.78)"><Dien gio="toi" trong="quat" sang={0.3} /></g><Roi who="me" x={380} y={2000} s={2.3} quy lung p={[440, 1560]} /><Roi who="huanAo" x={760} y={2040} s={2.3} quy lung /><Oi k={0.5} /></g>}
      {/* 10b · cận ban Chầu, tối: khoảng trống vừa lau sạch ngay trước bát hương, lọ hoa dời sang bên; vệt khăn còn ướt */}
      {has("khoang") && <g><g transform="translate(-760 -1060) scale(2.4)"><Dien gio="toi" trong="trong" lau={1} /></g><Oi k={0.5} /></g>}
      {/* 30 · rằm: chiếu có bảy, tám nhà con nhang; trên ban quạt trắng xòe tròn ở khoảng trống; bà Ngoạn làm lễ tạ, Huấn quỳ sau mẹ (quay lưng) */}
      {has("ta") && <g><Dien gio="chieu" trong="quat" sang={0.2} /><ConNhang n={8} y={1380} s={1.0} /><Roi who="meAoDai" x={540} y={1560} s={1.6} quy lung dau={-3} cui={8} /><Roi who="huanAo" x={620} y={1820} s={1.9} quy lung /><Oi k={0.4} /></g>}
    </g>
  );
};
export const DIEN_BG: Record<string, BgTap> = {
  bangNgheDien: {
    label: "Điện Thoải phủ nhỏ ven sông (tập Bằng nghệ nhân): ban Chầu Đệ Tam toàn đồ trắng, khám rèm trắng, đèn lồng trắng, nền gạch đỏ, chiếu trắng viền lam; ngày lễ có phông bạt đỏ của hội; người vẽ sẵn",
    variants: { noi: "người chính mở miệng theo giọng cảnh", bia: "bìa: giá Chầu cầm bằng úp", mo: "cảnh 1: Chầu đặt bằng úp trước người quỳ", lau: "bà Ngoạn lau bát hương", ram: "rằm vắng, hai bà cụ", "me": "bà Ngoạn gấp vàng, nói", toi: "tối, dời lọ, lau khoảng trống", sang: "sáng, quạt xòe trên ban", gap: "mẹ gấp quạt", nhin: "Huấn nhìn mẹ", le: "ngày lễ, phông bạt, máy quay", loa: "mẹ lắc đầu không bật loa", trum: "trùm khăn đỏ", khai: "khai khăn, áo trắng", lung: "giá Chầu ngồi im (lưng)", dat: "Chầu đặt bằng úp trước Huấn", "phan": "Chầu nói câu", quat: "Chầu đặt quạt, vái", sup: "mẹ ngồi sụp", lat: "Huấn lật bằng, đứng dậy", "gio": "Huấn giơ tờ giấy, nói", "gat": "Đắc gắt", "men": "bà Mến nói, nhặt khung", dang: "đêm Huấn đăng tin", nam: "nửa đêm Huấn nằm gian ngoài", ta: "rằm lễ tạ, quạt trên ban", cuoi: "tối, quạt trên ban, mẹ con quỳ", khoang: "cận khoảng trống vừa lau trên ban" },
    render: (v) => <DienCanh variant={v} />,
  },
};
