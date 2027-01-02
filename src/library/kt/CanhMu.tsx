import React from "react";
import { em, kep, nay, roi, tron, useNhip } from "./nhip";
import { Meo, Mu, N, Nguoi, buoc, type Mat2, type P } from "./Nguoi";
import { Bui, Cam, Chau, Cho, Chu, Dua, Duong, Keo, MinhHoa, MoHoi, Mua, MuNgua, Nhan, No, S, San, Thung, Toi, Tuong, Xe } from "./Vat";

/** Tập "Mũ còn mới, ông Tư cắt quai vứt đi". Mỗi biến thể là một cảnh dựng sẵn cả người, hình bám theo chữ trong lời. */
const TU = "ktOngTu", SAU = "ktBaSau";
const DO = "#E0342B", XANH = "#2F7FC1", LA = "#3E9B6E";
/** mũ cầm trên tay, đặt quanh bàn tay */
const Cam_ = ({ x = 0, y = 0, r = 0, s = 1, children }: { x?: number; y?: number; r?: number; s?: number; children: React.ReactNode }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>;

/* 1 */
const C1: React.FC = () => {
  const { f, chu } = useNhip();
  const tien = chu("sáu trăm", 24), bong = chu("bóng loáng", 60), keo = chu("cầm kéo", 90), cat = chu("cắt đứt", 118), vut = chu("rồi vứt", 150);
  if (f < vut) {
    const dut = f > cat + 12;
    const goc = f < keo ? 24 : f < cat ? 24 + 5 * Math.sin(f / 3) : dut ? 3 : tron(26, 2, kep((f - cat - 6) / 6));
    const kx = tron(330, 126, em(f, keo - 6, keo + 14));
    return <Cam z={1 + f * 0.0007} y={900}><San /><Nguoi ai="tu" x={500} y={1830} s={2.5} mat={{ mat: dut ? "hip" : "thuong", mieng: "thang", nhin: [0.1, 0.9] }}
      tayT={[-112, -196]} camT={<Cam_ x={98} y={-44} r={-4} s={0.98}><Mu quai={dut ? "cat" : "lanh"} bong={f > bong - 4 && f < bong + 22 ? (f - bong + 4) / 26 : undefined} /></Cam_>}
      tayP={[kx, -170]} camP={<Cam_ x={-64} y={-6} r={8}><Keo mo={goc} /></Cam_>} />
      {dut && <g transform={`translate(${640 + (f - cat) * 3} ${1430 + (f - cat - 12) ** 2 * 1.4}) rotate(${(f - cat) * 12})`}><path d="M0 0 Q20 60 70 80" fill="none" stroke={N} strokeWidth={36} /><path d="M0 0 Q20 60 70 80" fill="none" stroke="#3B4252" strokeWidth={20} /></g>}
      <No x={690} y={1330} at={cat + 11} r={130} t="XOẸT" /><Nhan x={800} y={300} t="600.000đ" at={tien} xoay={8} s={62} /></Cam>;
  }
  const t = f - vut, bay = kep((t - 8) / 16);
  return <Cam z={1 + t * 0.0012} x={520}><San cua={0.9} />
    <Thung x={250} y={1440} s={1.35} lac={t > 24 && t < 40 ? Math.sin(t * 1.3) * (40 - t) * 0.5 : 0}>{bay >= 1 && <Cam_ y={-262} r={-24} s={0.98}><Mu quai="cat" /></Cam_>}</Thung>
    <Nguoi ai="tu" flip x={760} y={1500} s={1.62} mat={{ mieng: "thang", mat: t > 34 ? "hip" : "thuong", nhin: [0.5, 0.2] }} nghieng={t < 8 ? -10 : t < 24 ? 12 : 2}
      tayP={t < 8 ? [40, -520] : t < 26 ? [190, -400] : [54 + 10 * Math.sin(t / 2), -280]} tayT={t < 26 ? [-110, -230] : [22 - 10 * Math.sin(t / 2), -262]} />
    {bay < 1 && t >= 8 && <g transform={`translate(${tron(560, 252, bay)} ${tron(800, 1080, bay) - Math.sin(bay * Math.PI) * 260}) rotate(${-bay * 340}) scale(1.3)`}><Mu quai="cat" /></g>}
    <No x={250} y={1010} at={vut + 23} r={150} t="BỤP" /></Cam>;
};
/* 2 */
const C2: React.FC = () => {
  const { f, noi } = useNhip(); const k = nay(f, 0, 12);
  return <Cam x={500} y={870} z={1.02 + f * 0.0008}><San tuong={false} /><clipPath id="ktsautuong"><rect x={-300} y={-300} width={1700} height={1470} /></clipPath>
    <g clipPath="url(#ktsautuong)"><Nguoi ai="sau" x={430} y={1690 + (1 - k) * 700} s={2.05} mat={{ mat: "to", mieng: "ngac", may: 1.2, nhin: [0.7, 0.5], mo: noi(SAU) }} dau={Math.sin(f / 5) * 2} tayT={[-150, -404]} tayP={[150, -404]} /></g>
    <Tuong x={-300} w={900} y={880} day={1180} /><g>{[[130, 850], [735, 850]].map(([x], i) => i === 0 && <g key={x} fill="#F3C9A5" {...S}>{[0, 1, 2, 3].map((q) => <rect key={q} x={98 + q * 27} y={826 + (1 - k) * 300} width={27} height={58} rx={13} />)}</g>)}</g>
    <Thung x={830} y={1500} s={1.5}><Cam_ y={-262} r={-24} s={1}><Mu quai="cat" bong={(f % 50) / 26} /></Cam_></Thung></Cam>;
};
/* 3 */
const C3: React.FC = () => {
  const { f, chu } = useNhip();
  const truoc = chu("nhìn trước", 60), sau = chu("nhìn sau", 88), roi_ = chu("rồi", 110), nhat = chu("nhặt", 130);
  const di = kep(f / (truoc - 8)), an = f > truoc - 8;
  const lay = em(f, nhat - 5, nhat + 12);
  const nhin: P = f < truoc ? [0.8, 0] : f < sau ? [1, 0] : f < roi_ ? [-1.6, 0] : f < nhat ? [0.9, 0.8] : [0.6, 0.6];
  const vao = em(f, truoc - 22, truoc + 2);
  return <Cam x={tron(560, 440, em(f, truoc - 10, truoc + 10))} y={900} z={tron(1, 1.14, em(f, truoc - 10, truoc + 10))}><San cua={f < truoc - 10 ? 1 : 1 - em(f, truoc - 10, truoc)} />
    {!an && <Nguoi ai="tu" x={tron(560, 880, di)} y={tron(1420, 1220, di)} s={tron(1.55, 1.12, di)} mat={{ mieng: "thang", nhin: [1, 0] }} {...buoc(f * 0.32, 44, 26)} tayT={[-80 - 40 * Math.sin(f * 0.32), -215]} tayP={[80 - 40 * Math.sin(f * 0.32), -215]} />}
    <Nguoi ai="sau" x={tron(-240, 250, vao)} y={1520} s={1.65} nghieng={lay > 0 ? 9 * (1 - lay) : f > roi_ ? 9 : 2} mat={{ mat: f > nhat ? "nhay" : "to", mieng: f > nhat ? "toe" : "nhech", nhin }}
      dau={f < sau ? 0 : f < roi_ ? -8 : 4} {...(vao < 1 ? buoc(f * 0.5, 36, 40) : {})} tayT={f > nhat ? [tron(120, -60, lay), tron(-330, -300, lay)] : [-60, -330]}
      tayP={f < roi_ ? [58, -330] : [tron(176, 74, lay), tron(-302, -300, lay)]} camP={lay > 0 ? <Cam_ x={tron(0, -66, lay)} y={-20} r={-24 * (1 - lay)} s={0.86}><Mu quai="cat" bong={(f - nhat - 10) / 20} /></Cam_> : undefined} />
    <Thung x={620} y={1540} s={1.35}>{lay <= 0 && <Cam_ y={-262} r={-24} s={0.98}><Mu quai="cat" /></Cam_>}</Thung></Cam>;
};
/* 4 */
const C4: React.FC = () => {
  const { f, chu } = useNhip(); const cho = chu("đội đi chợ", 76);
  if (f < cho) { const q = (f % 26) / 26, ny = Math.sin(q * Math.PI * 2);
    return <g><rect x={-200} y={-200} width={1500} height={2400} fill="#F7D9A8" /><circle cx={880} cy={330} r={190} fill="#FFF1CF" /><rect x={-200} y={1330} width={1500} height={900} fill="#A8703F" /><path d="M-200 1330 H1300" {...S} />
      <Cam x={540} y={860} z={1 + f * 0.001}><g transform="translate(470 900) scale(3.1)"><Mu quai="khau" /></g>
        <g transform={`translate(${790 + ny * 50} ${1130 - ny * 66}) rotate(28)`}><path d="M-120 0 H60" stroke={N} strokeWidth={16} strokeLinecap="round" /><path d="M-120 0 H60" stroke="#E6EBF0" strokeWidth={8} strokeLinecap="round" /><path d="M60 0 Q200 60 150 230" fill="none" stroke="#FF5FA8" strokeWidth={8} /><path d="M20 -34 Q70 -64 120 -34 L330 80 L250 260 L70 60 Q0 20 20 -34Z" fill="#F3C9A5" {...S} /><path d="M330 80 L520 190 L440 380 L250 260Z" fill="#C93C78" {...S} /></g>
      </Cam></g>; }
  const t = f - cho;
  return <Cam z={1.02}><Cho troi={t * 7} /><Nguoi ai="sau" x={500} y={1500} s={1.75} mat={{ mat: "nhay", mieng: "cuoi", may: 0.7 }} dau={-4 + Math.sin(t * 0.3) * 3} {...buoc(t * 0.3, 46, 30)} tayT={[-120, -240 + Math.sin(t * 0.3) * 16]} tayP={[116, -222]} camP={<g transform="translate(0 20)"><path d="M-70 40 Q0 -60 70 40" fill="none" {...S} strokeWidth={9} /><path d="M-86 40 H86 L66 128 H-66Z" fill="#D9A45B" {...S} /><path d="M-30 40 q-20 -60 6 -90 q20 40 14 90 M10 40 q0 -50 36 -66 q8 40 -12 66" fill="#5FAE55" {...S} strokeWidth={5} /></g>} mu={<Mu quai="khau" />} /></Cam>;
};
const C4b: React.FC = () => {
  const { f, chu, noi } = useNhip(); const che = chu("người ta chê", 40), n2 = chu("tôi nhặt", 60);
  return <Cam z={1 + f * 0.001} y={820}><Cho ngac /><Nguoi ai="sau" x={540} y={1830} s={2.5} mat={{ mat: f > n2 ? "nhay" : "thuong", mieng: "toe", may: 0.9, mo: noi(SAU), nhin: f > che && f < n2 ? [-0.7, 0] : [0.3, 0] }} dau={Math.sin(f / 6) * 4}
    tayP={f < che ? [138, -540 + Math.sin(f / 3) * 8] : f < n2 ? [170, -330] : [60, -330]} tayT={[-128, -230]} mu={<Mu quai="khau" bong={((f + 14) % 46) / 26} />} />
    <Nhan x={810} y={360} t="600.000đ" at={6} xoay={9} s={58} /></Cam>;
};
/* 5 */
const C5: React.FC = () => {
  const { f, chu } = useNhip(); const tai = chu("tái mặt", 26), chay = chu("chạy theo", 50), giat = chu("giật xuống", 74), vut = chu("vứt lại", 98);
  if (f < chay) { const xanh = f > tai;
    return <Cam z={xanh ? 1.12 : 1} y={760}><Cho /><Nguoi ai="tu" x={520 + (xanh ? Math.sin(f * 1.6) * 5 : 0)} y={1840} s={2.55} tai={xanh} mat={{ mat: xanh ? "to" : "thuong", mieng: xanh ? "ngac" : "thang", may: xanh ? 1.6 : 0, nhin: [1, 0.1] }} tayT={[-110, -220]} tayP={[90, xanh ? -330 : -230]} />{xanh && <><MoHoi x={330} y={500} s={1.8} /><MoHoi x={735} y={450} s={1.5} /></>}</Cam>; }
  if (f < giat) { const t = f - chay;
    return <Cam><Cho troi={t * 24} ngac /><Nguoi ai="sau" x={840} y={1470} s={1.45} mat={{ mat: "nhay", mieng: "cuoi" }} {...buoc(t * 0.35, 44, 30)} tayT={[-110, -240]} tayP={[116, -220]} mu={<Mu quai="khau" />} />
      <Nguoi ai="tu" x={tron(40, 440, em(t, 0, giat - chay))} y={1520} s={1.6} nghieng={16} mat={{ mat: "to", mieng: "nghien", may: -0.8, nhin: [1, 0] }} {...buoc(t * 0.85, 92, 90)} tayT={[60 * Math.sin(t * 0.85) - 40, -270]} tayP={[190, -400 + Math.sin(t) * 14]} />
      <g stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${40 + ((i * 170 + t * 40) % 300)} ${760 + i * 150} h-130`} />)}</g></Cam>; }
  if (f < vut) { const t = f - giat, k = em(t, 1, 9);
    return <Cam z={1.06}><Cho ngac /><Nguoi ai="sau" x={730} y={1640} s={1.9} mat={{ mat: "to", mieng: "ngac", may: 1.4, nhin: [-1.4, -0.4] }} dau={k * 10} tayT={[-60, -420]} tayP={[120, -330]} mu={k < 0.1 ? <Mu quai="khau" /> : undefined} />
      <Nguoi ai="tu" x={280} y={1640} s={1.85} nghieng={tron(16, -8, k)} mat={{ mat: "thuong", mieng: "nghien", may: -1, nhin: [1, 0] }} tayT={[-90, -230]} tayP={[tron(212, 120, k), tron(-520, -600, k)]} camP={k >= 0.1 ? <Cam_ x={20} y={-50} r={18} s={1}><Mu quai="khau" /></Cam_> : undefined} /><No x={500} y={250} at={giat + 2} r={150} t="PHỰT" /></Cam>; }
  const t = f - vut, b = roi(t, 2, 11);
  return <Cam z={1.1}><San /><Thung x={430} y={1500} s={2.1} lac={t > 11 && t < 28 ? Math.sin(t * 1.4) * (28 - t) * 0.5 : 0}>{<Cam_ y={tron(-700, -262, b)} r={(1 - b) * 200 + 14} s={1}><Mu quai="khau" /></Cam_>}</Thung>
    <Nguoi ai="tu" flip x={860} y={1640} s={1.85} mat={{ mieng: "nghien", may: -1, nhin: [0.8, 0.7] }} tayP={[tron(150, 128, b), t < 14 ? -440 : -440 + Math.sin(t * 0.9) * 26]} tayT={[-40, -210]} /><No x={430} y={860} at={vut + 11} r={190} t="BỤP" /></Cam>;
};
/* 6 */
const Trom: React.FC<{ x: number; mat: Mat2; tay: P; cam?: boolean; f: number; di?: boolean; s?: number; y?: number }> = ({ x, mat, tay, cam, f, di, s = 1.75, y = 1560 }) => (
  <Nguoi ai="sau" x={x} y={y} s={s} nghieng={di ? 10 : 4} mat={mat} {...(di ? buoc(f * 0.26, 46, 60) : {})} tayT={cam ? [-46, -286] : [-40, -340]} tayP={tay} camP={cam ? <Cam_ x={-62} y={-16} s={0.95}><Mu quai="khau" /></Cam_> : undefined} />
);
const C6: React.FC = () => {
  const { f, d } = useNhip(); const t = kep(f / (d * 0.7));
  return <Cam z={1.02}><San dem /><Trom f={f} di={t < 1} x={tron(-160, 330, t)} mat={{ mat: "to", mieng: "nhech", nhin: [t < 0.5 ? 0.8 : f % 26 < 13 ? -1.3 : 0.9, 0.2] }} tay={t < 1 ? [66, -340] : [170, -320]} />
    <Thung x={690} y={1560} s={1.45}><Cam_ y={-262} r={14}><Mu quai="khau" bong={(f % 44) / 26} /></Cam_></Thung><Toi o={0.34} /></Cam>;
};
const C6b: React.FC = () => {
  const { f, noi } = useNhip(); const k = f > 5;
  return <Cam z={1.04 + f * 0.0006} y={840}><San dem /><Toi o={0.62} />{k && <path d="M1180 700 L330 330 Q120 760 250 1240 L1180 800Z" fill="#FFF3B0" opacity={0.42} />}{k && <ellipse cx={440} cy={790} rx={330} ry={470} fill="#FFF3B0" opacity={0.5} />}
    <Trom f={f} x={430} y={1790} s={2.35} cam mat={{ mat: k && f < 18 ? "to" : "thuong", mieng: "ngac", may: f < 18 ? 1.4 : -1, nhin: [1, 0], mo: noi(SAU) }} tay={[78, -290]} />
    <g transform="translate(1010 800) rotate(196)"><path d="M0 -44 L60 -66 V66 L0 44Z" fill="#FFF3B0" {...S} /><rect x={-190} y={-38} width={194} height={76} rx={14} fill="#4A5570" {...S} /></g></Cam>;
};
/* 7: bàn giữa sân */
const Ban: React.FC<{ y?: number }> = ({ y = 1240 }) => <g><rect x={40} y={y} width={1000} height={58} rx={12} fill="#B9793F" {...S} /><path d={`M110 ${y + 58} V1990 M970 ${y + 58} V1990`} stroke={N} strokeWidth={64} /><path d={`M110 ${y + 58} V1990 M970 ${y + 58} V1990`} stroke="#94602F" strokeWidth={50} /><path d={`M70 ${y + 24} H640`} stroke="#D79A5C" strokeWidth={9} strokeLinecap="round" /></g>;
const C7: React.FC = () => {
  const { f, chu, noi } = useNhip(); const dua = chu("hai quả dưa", 60), k = nay(f, dua - 4);
  return <Cam z={1.02 + f * 0.0006}><San /><Nguoi ai="tu" x={600} y={1720} s={2.15} mat={{ mieng: "thang", mat: f < 26 ? "hip" : "thuong", may: f > dua ? 1 : 0, nhin: [-0.5, 0.2], mo: noi(TU) }} tayT={[-170, -262]} tayP={[f < 14 ? tron(190, 100, em(f, 0, 14)) : 100, -262]} />
    <Ban /><Cam_ x={250} y={1218} s={1.55}><Mu quai="khau" /></Cam_><Cam_ x={830} y={1218 - (1 - em(f, 0, 12)) * 200} s={1.55}><Mu bong={(f - 14) / 26} /></Cam_>
    {k > 0 && <g transform={`translate(250 480) scale(${k})`}><circle cx={150} cy={190} r={18} fill="#fff" {...S} /><circle cx={110} cy={150} r={28} fill="#fff" {...S} /><ellipse rx={230} ry={140} fill="#fff" {...S} /><g transform="translate(-96 10) scale(0.72)"><Dua mat="khong" /></g><g transform="translate(96 10) scale(0.72)"><Dua mat="khong" /></g></g>}</Cam>;
};
const C8: React.FC = () => {
  const { f, chu } = useNhip(); const a = chu("ông vừa mua", 6), b = chu("bà vừa nhặt", 44), sinh = chu("sinh đôi", 100), doi = chu("mỗi cái đội", 130);
  const h = em(f, doi, doi + 16), lac = Math.sin(f / 4) * (f > sinh && f < doi ? 5 : 0);
  return <g><Cam z={1 + f * 0.0005} y={880}><San /><Ban y={1200} />{[[290, a, "MỚI MUA", LA, "lanh"], [790, b, "BÀ NHẶT", "#C93C78", "khau"]].map(([x, at, t, c, q]) => { const k = nay(f, at as number); return <g key={x as number}>
    <path d={`M${(x as number) - 90} 1200 q90 -70 180 0Z`} fill="#8D6138" {...S} />
    <g transform={`translate(${x} 1080) scale(1.35)`} opacity={f > doi - 20 ? 1 : 0}><Dua mat={h < 1 ? "so" : "vui"} /></g>
    <g transform={`translate(${x} ${tron(860, 1030, h)}) rotate(${lac}) scale(${1.72 * k})`}><Mu quai={h > 0.7 ? "deo" : (q as "lanh")} bong={(f - sinh) / 24} /></g>{h > 0.7 && q === "khau" && <g transform={`translate(${x} 1036) scale(1.72)`} stroke="#FF5FA8" strokeWidth={6} strokeLinecap="round"><path d="M58 52 L82 66 M50 62 L74 78" /></g>}
    <Nhan x={x as number} y={500} t={t as string} at={at as number} bg={c as string} c="#fff" s={56} /></g>; })}</Cam><MinhHoa /></g>;
};
/** quả dưa đội mũ */
const DuaMu: React.FC<{ khau?: boolean; mat?: "vui" | "so" }> = ({ khau, mat = "so" }) => <g><Cam_ y={24} s={0.86}><Dua mat={mat} /></Cam_><Mu quai="deo" />{khau && <path d="M56 52 L82 66 M48 62 L74 78" stroke="#FF5FA8" strokeWidth={6} strokeLinecap="round" />}</g>;
const C9: React.FC = () => {
  const { f, chu } = useNhip(); const cao = chu("giơ cao", 46), tha = chu("thả", 74);
  const leo = em(f, 0, cao - 6), g = em(f, cao - 2, cao + 12), r = Math.max(0, f - tha - 1);
  const y = tron(1660, 1290, leo), hy = tron(-300, -330, g), bx = tron(120, 205, g);
  return <g><Cam y={tron(1020, 800, leo)} x={540} z={1.04}><g transform="translate(0 300)"><San /></g>
    <Chau x={90} y={1640} s={1.1} />{f > cao && <g transform={`translate(${110 + em(f, cao, cao + 10) * 40} 1530)`}><Meo x={0} y={110} s={0.9} mat="to" /></g>}<Chau x={60} y={1660} s={1.1} />
    <g fill="none" strokeLinecap="round">{[N, "#C98F4E"].map((c, i) => <path key={c} d="M380 1900 L470 900 M700 1900 L610 900 M396 1720 H684 M412 1540 H668 M430 1360 H650 M446 1180 H634 M462 1010 H618" stroke={c} strokeWidth={i ? 22 : 36} />)}</g>
    <Nguoi ai="tu" x={540} y={y} s={1.62} mat={{ mat: f > tha ? "to" : "thuong", mieng: f > tha ? "ngac" : "nghien", nhin: f > tha ? [-0.2, 1.2] : [0, f > cao ? 0.6 : -0.6] }} tayT={[-bx, hy]} tayP={[bx, hy]} chanT={leo < 1 ? [-34, -40 * Math.abs(Math.sin(f / 5))] : [-34, 0]} chanP={leo < 1 ? [34, -40 * Math.abs(Math.cos(f / 5))] : [34, 0]} />
    {[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * (bx + 22) * 1.62} ${y + (hy - 40) * 1.62 + r * r * 3.4}) rotate(${k * Math.min(r * 2, 14)}) scale(1.35)`}><DuaMu khau={k > 0} /></g>)}</Cam><MinhHoa /></g>;
};
const C10: React.FC = () => {
  const { f, chu } = useNhip(); const b1 = chu("bốp", 6), b2 = b1 + 17, dep = chu("đẹp như nhau", 70);
  const rung = [b1, b2].reduce((s, b) => s + (f >= b && f < b + 9 ? (9 - f + b) * 3 * Math.sin(f * 2.4) : 0), 0);
  const Rot = (x: number, at: number, khau: boolean) => { const t = f - at; const y = t < 0 ? 1260 + t * 190 : 1260 - Math.abs(Math.sin(kep(t / 13) * Math.PI)) * 74; return <g transform={`translate(${x} ${y}) rotate(${khau ? 7 : -6}) scale(${1.9 * (t >= 0 && t < 4 ? 1.1 : 1)} ${1.9 * (t >= 0 && t < 4 ? 0.86 : 1)})`}><Mu quai="deo" bong={(f - dep) / 26} />{khau && <path d="M56 52 L82 66 M48 62 L74 78" stroke="#FF5FA8" strokeWidth={6} strokeLinecap="round" />}</g>; };
  return <g><Cam z={1.03}><g transform={`translate(0 ${rung})`}><San /><ellipse cx={290} cy={1430} rx={210} ry={24} fill="#A98A5C" opacity={0.6} /><ellipse cx={790} cy={1430} rx={210} ry={24} fill="#A98A5C" opacity={0.6} />{Rot(290, b1, false)}{Rot(790, b2, true)}<Bui x={290} y={1420} at={b1} s={1.3} /><Bui x={790} y={1420} at={b2} s={1.3} /><No x={290} y={880} at={b1} r={230} t="BỐP" /><No x={790} y={880} at={b2} r={230} t="BỐP" /></g></Cam><MinhHoa /></g>;
};
const C10b: React.FC = () => {
  const { f, noi } = useNhip();
  return <g><Cam z={1.03 + f * 0.0008}><San /><Nguoi ai="sau" x={540} y={1560} s={2} mat={{ mat: "nhay", mieng: "toe", may: 1, mo: noi(SAU) }} dau={Math.sin(f / 4) * 5} tayT={[-190, -540 + Math.sin(f / 3) * 12]} tayP={[190, -540 - Math.sin(f / 3) * 12]} />
    <Cam_ x={210} y={1330} r={-6} s={1.7}><Mu quai="deo" /></Cam_><Cam_ x={870} y={1330} r={7} s={1.7}><Mu quai="deo" /></Cam_></Cam><MinhHoa /></g>;
};
const C11: React.FC = () => {
  const { f, chu } = useNhip(); const n1 = chu("nhấc cái mũ mới", 4), ng = chu("còn nguyên", 34), n2 = chu("mũ của bà", 60), vo = chu("vỡ đôi", 100);
  const a = em(f, n1 + 6, n1 + 24), b = em(f, vo - 22, vo), v = f < vo - 10 ? 0 : 0.35 + 0.65 * nay(f, vo - 2, 12);
  const cx = tron(tron(420, 300, em(f, 0, 20)), 780, em(f, n2 - 10, n2 + 8));
  return <g><Cam x={cx} y={940} z={1.42}><San /><ellipse cx={290} cy={1240} rx={200} ry={22} fill="#A98A5C" opacity={0.6} /><ellipse cx={790} cy={1240} rx={230} ry={24} fill="#A98A5C" opacity={0.6} />
    <g transform="translate(290 1132) scale(1.25)"><Dua mat={f < ng ? "xoay" : "vui"} /></g><g transform="translate(790 1132) scale(1.25)"><Dua vo={v} /></g>
    {[[290, a, false], [790, b, true]].map(([x, k, kh]) => <g key={x as number} transform={`translate(${x} ${1092 - (k as number) * 330}) rotate(${(k as number) * (kh ? 12 : -12)})`}><g transform="scale(1.45)"><Mu quai={(k as number) > 0.1 ? (kh ? "khau" : "lanh") : "deo"} /></g>{(k as number) > 0 && <g><path d={`M0 -150 L${kh ? 60 : -60} -420`} stroke={N} strokeWidth={84} strokeLinecap="round" /><path d={`M0 -150 L${kh ? 60 : -60} -420`} stroke={kh ? "#E9B98F" : "#E9B98F"} strokeWidth={68} strokeLinecap="round" /><circle cy={-150} r={48} fill="#E9B98F" {...S} /></g>}</g>)}
    <Nhan x={290} y={1284} t="NGUYÊN" at={ng} bg={LA} c="#fff" s={48} /><Nhan x={790} y={1284} t="VỠ" at={vo} bg="#D8232A" c="#fff" s={56} /></Cam><MinhHoa /></g>;
};
const C12: React.FC = () => {
  const { f, noi } = useNhip(); const k = em(f, 2, 26);
  return <g><Cam z={1.05 + f * 0.0016} y={760}><San /><rect x={-300} y={-300} width={1700} height={2600} fill="#3B5BA5" opacity={0.38} /><Nguoi ai="sau" tai={f > 14} x={540 + Math.sin(f * 1.3) * 3} y={1850} s={2.6} mat={{ mat: "to", mieng: "meu", may: 1.4, nhin: [0, -0.7], mo: noi(SAU) * 0.45 }} tayP={[tron(110, 84, k), tron(-240, -574, k)]} tayT={[-50, -300]} /><MoHoi x={300} y={520} s={2} /><MoHoi x={790} y={600} s={1.6} /></Cam></g>;
};
/* 13 */
const C13: React.FC = () => {
  const { f, chu } = useNhip(); const nga = chu("ngã xe", 56), dap = chu("đầu đập", 84), dung = chu("đứng dậy", 116), phui = chu("phủi quần", 134), ve = chu("đi về", 150), xuoc = chu("một vết xước", 178) + 4;
  const Tua = f < 22 ? <g><rect x={-100} y={-100} width={1300} height={2200} fill="#E8D9B0" opacity={0.55 * (1 - f / 22)} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-100} y={(i * 430 + f * 120) % 2100} width={1300} height={34} fill="#fff" opacity={0.5} />)}</g> : null;
  if (f < dap) { const t = Math.max(0, f - nga), x = em(t, 0, 24);
    return <g><Cam z={1.04}><Duong troi={Math.min(f, nga + 12) * 22} mua />
      {t > 0 && <Meo bong x={tron(1240, -300, kep(t / 26))} y={1330} s={1.25} dang="chay" flip />}
      <Xe x={tron(500, 560, x)} y={1500 - Math.sin(x * Math.PI) * 60} s={1.35} xoay={x * -34}>
        <Nguoi ai="tu" x={-50 + x * 190} y={-60 - x * 330} s={1.02} nghieng={x * 74} hong={30} mat={{ mat: t > 0 ? "to" : "thuong", mieng: t > 0 ? "ngac" : "thang", may: t > 0 ? 1.5 : 0, nhin: [1, 0.3] }} chanT={[60, 0]} chanP={[74, 4]} gapChan={-1} tayT={[126, -300]} tayP={[134, -296]} mu={<Mu quai="deo" />} />
      </Xe><Mua /></Cam>{Tua}<Nhan x={540} y={300} t="TUẦN TRƯỚC" at={2} s={62} /></g>; }
  if (f < dung) { const t = f - dap, k = roi(t, 0, 7), n = t > 7 ? Math.exp(-(t - 7) / 6) * Math.sin((t - 7) * 1.2) * 16 : 0;
    return <Cam z={1.05}><rect x={-200} y={-200} width={1500} height={2400} fill="#4D5668" /><rect x={-200} y={1210} width={1500} height={900} fill="#A39C95" {...S} /><rect x={-200} y={1150} width={1500} height={90} fill="#C9C3BB" {...S} /><path d="M160 1160 V1238 M560 1160 V1238 M930 1160 V1238" {...S} strokeWidth={5} />
      <g transform={`translate(${tron(300, 520, k)} ${tron(300, 905, k) - Math.abs(n)}) rotate(${128 + n * 0.4})`}><g transform="translate(-505 1176) translate(505 0) translate(0 -1176)"><Nguoi ai="tu" x={0} y={1176} s={2.42} mat={{ mat: t > 7 ? "nhay" : "to", mieng: t > 7 ? "nghien" : "ngac", may: 1 }} tayT={[-130, -330]} tayP={[130, -330]} mu={<Mu quai="deo" />} /></g></g>
      <Mua /><No x={600} y={1010} at={dap + 6} r={280} t="CỐP" /></Cam>; }
  if (f < xuoc) { const di = f > ve, t = f - ve, dg = em(f, dung, dung + 12), ph = f > phui && !di;
    return <Cam z={1.04}><Duong mua /><Xe x={760} y={1330} s={1} xoay={-8} /><Nguoi ai="tu" x={di ? 430 + t * 7 : 430} y={1600 + (1 - dg) * 200} s={1.75} nghieng={ph ? 12 : (1 - dg) * 40} mat={{ mieng: "thang", mat: "hip", nhin: ph ? [0.2, 1] : [0.5, 0] }} {...(di ? buoc(t * 0.36, 46, 28) : {})}
      tayT={ph ? [-70, -150 + Math.sin(f * 1.1) * 44] : [-96, -210]} tayP={ph ? [70, -150 - Math.sin(f * 1.1) * 44] : [96, -210]} mu={<Mu quai="deo" xuoc />} />{ph && <Bui x={430} y={1420} at={phui + 2} s={0.7} />}<Mua /></Cam>; }
  const t = f - xuoc;
  return <Cam z={1.1 + t * 0.002} x={600} y={820}><rect x={-200} y={-200} width={1500} height={2400} fill="#6F86A8" /><circle cx={540} cy={880} r={560} fill="#8FA5C4" /><Cam_ x={540} y={1010} s={4.1}><Mu quai="lanh" xuoc bong={(t - 6) / 26} /></Cam_><g transform={`translate(775 745) scale(${nay(f, xuoc + 8)})`}><circle r={118} fill="none" stroke={N} strokeWidth={26} /><circle r={118} fill="none" stroke="#FFE27A" strokeWidth={14} /></g></Cam>;
};
/* 14, 15: cắt lớp */
const vong = (cx: number, cy: number, r: number, lom: (a: number) => number, a0: number, a1: number) => { const p: string[] = []; for (let i = 0; i <= 72; i++) { const a = a0 + ((a1 - a0) * i) / 72, q = r - lom(a); p.push(`${(cx + Math.cos(a) * q).toFixed(1)} ${(cy + Math.sin(a) * q).toFixed(1)}`); } return p; };
const A = -Math.PI * 0.32; // hướng cú đập: chếch trên bên phải
const lomCua = (sau: number) => (a: number) => sau * Math.exp(-(((a - A) / 0.34) ** 2));
const CatLop: React.FC<{ xop: number; vo: number; khoi: number; dau: number; mat: Mat2; ten?: number }> = ({ xop, vo, khoi, dau, mat, ten = 0 }) => {
  const cx = 500, cy = 960, a0 = -Math.PI * 1.04, a1 = Math.PI * 0.04, khong = () => 0;
  const dai = (r1: number, l1: (a: number) => number, r2: number, l2: (a: number) => number) => `M${vong(cx, cy, r1, l1, a0, a1).join(" L")} L${vong(cx, cy, r2, l2, a0, a1).reverse().join(" L")}Z`;
  const ux = Math.cos(A), uy = Math.sin(A);
  return <g><rect x={cx - 62} y={1190} width={124} height={130} fill="#D79F74" {...S} /><path d={`M${cx - 330} 2000 Q${cx - 330} 1310 ${cx - 70} 1282 Q${cx} 1340 ${cx + 70} 1282 Q${cx + 330} 1310 ${cx + 330} 2000Z`} fill="#8A5A36" {...S} /><path d={`M${cx - 70} 1282 L${cx} 1520 L${cx + 70} 1282 Q${cx} 1340 ${cx - 70} 1282Z`} fill="#F4F1E8" {...S} />
    <path d={dai(392, lomCua(xop), 268, khong)} fill="#5B5266" /><path d={dai(388, lomCua(xop), 268, khong)} fill="#FBF8F0" {...S} strokeWidth={5} />
    {[...Array(66)].map((_, i) => { const a = a0 + 0.08 + ((i * 0.618) % 1) * (a1 - a0 - 0.16), k = 0.12 + ((i * 0.377) % 1) * 0.76, day = 388 - lomCua(xop)(a) - 268; const r = 268 + day * k; return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={9 * Math.min(1, day / 90)} fill="none" stroke="#CFC8B8" strokeWidth={4} />; })}
    {xop > 30 && <path d={`M${vong(cx, cy, 340, lomCua(xop * 0.55), A - 0.34, A + 0.34).join(" L")}`} fill="none" stroke="#D8232A" strokeWidth={8} strokeDasharray="20 14" strokeLinecap="round" />}
    <path d={dai(440, lomCua(vo), 394, lomCua(vo))} fill={DO} {...S} /><path d={`M${vong(cx, cy, 424, khong, -Math.PI * 0.9, -Math.PI * 0.66).join(" L")}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.8} />
    <g transform={`translate(${cx - ux * dau} ${cy - uy * dau}) scale(2.62)`}><DauTran mat={mat} /></g>
    {ten > 0 && [-0.24, 0, 0.24].map((q) => { const a = A + q, r0 = 470, r1 = tron(420, 90, ten); return <g key={q} opacity={0.95}><path d={`M${cx + Math.cos(a) * r0} ${cy + Math.sin(a) * r0} L${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1}`} stroke="#fff" strokeWidth={44} strokeLinecap="round" /><path d={`M${cx + Math.cos(a) * r0} ${cy + Math.sin(a) * r0} L${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1}`} stroke="#E8232A" strokeWidth={26} strokeLinecap="round" /><path transform={`translate(${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1}) rotate(${(a * 180) / Math.PI + 180})`} d="M44 0 L-10 -40 L-10 40Z" fill="#E8232A" stroke="#fff" strokeWidth={8} strokeLinejoin="round" /></g>; })}
    <g transform={`translate(${cx + ux * (440 - vo + khoi)} ${cy + uy * (440 - vo + khoi)}) rotate(${(A * 180) / Math.PI + 90})`}><rect x={-230} y={-330} width={460} height={330} rx={10} fill="#A39C95" {...S} /><path d="M-160 -60 l40 -30 M40 -90 l50 20 M-60 -200 l60 10 M120 -230 l40 -20" stroke="#7F7872" strokeWidth={9} strokeLinecap="round" /></g></g>;
};
/** riêng cái đầu ông Tư, không thân */
const DauTran: React.FC<{ mat: Mat2 }> = ({ mat }) => <g><clipPath id="ktdautran"><path d="M-130 -140 H130 V86 H40 V112 H-40 V86 H-130Z" /></clipPath><g clipPath="url(#ktdautran)"><Nguoi ai="tu" x={0} y={486} mat={mat} tayT={[-90, -100]} tayP={[90, -100]} /></g></g>;
const NenCat: React.FC<{ c?: string }> = ({ c = "#1F4E6B" }) => <g><rect x={-300} y={-300} width={1700} height={2600} fill={c} /><g stroke="#fff" opacity={0.08} strokeWidth={4}>{[...Array(14)].map((_, i) => <path key={i} d={`M${i * 100 - 100} -300 V2300 M-300 ${i * 150 - 100} H1400`} />)}</g></g>;
const C14: React.FC = () => {
  const { f, chu } = useNhip(); const xop = chu("một lớp xốp", 62), dap = chu("lúc đập", 92), bep = chu("bẹp xuống", 104), hong = chu("nó hỏng", 170);
  const den = em(f, dap - 8, bep), nen = em(f, bep, bep + 34), lui = em(f, bep + 44, bep + 66);
  return <Cam z={tron(1, 1.12, em(f, 0, 40)) + f * 0.0002} x={530} y={900}><NenCat /><CatLop xop={nen * 88} vo={nen * 84 * (1 - lui)} khoi={tron(560, 0, den) + lui * 300} dau={0} ten={f > bep && lui < 1 ? 0.3 * nen : 0} mat={{ mat: f < bep ? "thuong" : f < hong ? "to" : "nhay", mieng: f < bep ? "thang" : f < hong ? "nghien" : "cuoi", nhin: [0.8, -0.8] }} />
    <Nhan x={230} y={440} t="VỎ" at={chu("lớp vỏ", 40)} bg={DO} c="#fff" s={52} /><Nhan x={215} y={560} t="XỐP" at={xop} bg="#fff" s={52} />{f > hong && <Nhan x={760} y={430} t="XỐP BẸP" at={hong} s={54} xoay={6} />}{f > hong + 30 && <Nhan x={500} y={1290} t="ĐẦU CÒN NGUYÊN" at={hong + 30} bg={LA} c="#fff" s={52} />}</Cam>;
};
const C15: React.FC = () => {
  const { f, chu } = useNhip(); const lan2 = chu("đập thêm", 66), noi_ = chu("không đỡ nổi", 100), ngoai = chu("khổ cái", 132);
  if (f >= ngoai) { const t = f - ngoai; return <Cam z={1 + t * 0.0012} y={860}><San /><Cam_ x={500} y={1080} s={3.3}><Mu quai="lanh" bong={(t % 46) / 26} /></Cam_>{[[840, 520], [180, 560], [880, 1160]].map(([x, y], i) => <Chu key={x} x={x} y={y + Math.sin((f + i * 20) / 9) * 14} s={190} c="#FFE27A" vien={N} xoay={(i - 1) * 14}>?</Chu>)}</Cam>; }
  const den = em(f, lan2, noi_ - 4), r = f > noi_ - 4 ? Math.sin(f * 2.6) * 12 * Math.exp(-(f - noi_ + 4) / 9) : 0, xuyen = em(f, noi_ - 4, noi_ + 10);
  return <Cam z={1.12} x={530 + r} y={900}><NenCat c={xuyen > 0 ? "#6B2430" : "#1F4E6B"} /><CatLop xop={88 + xuyen * 20} vo={xuyen * 104} khoi={tron(560, 0, den)} dau={xuyen * 26} ten={xuyen} mat={{ mat: xuyen > 0 ? "nhay" : "to", mieng: xuyen > 0 ? "nghien" : f < lan2 ? "meu" : "ngac", may: xuyen > 0 ? -1.2 : 1.2, nhin: [0.8, -0.8] }} />
    <Nhan x={215} y={470} t="LẦN HAI" at={lan2} bg="#D8232A" c="#fff" s={56} xoay={-5} /><No x={730} y={560} at={noi_ - 3} r={230} t="ĐAU" /></Cam>;
};
/* 16 */
const Hai: React.FC<{ ai: "tu" | "sau"; cam?: React.ReactNode; matTu?: Mat2; matSau?: Mat2; z?: number; tuT?: P; tuP?: P; sauT?: P; sauP?: P; camSau?: React.ReactNode }> = ({ ai, cam, matTu, matSau, z = 1.32, tuT = [-92, -210], tuP = [92, -210], sauT = [-96, -230], sauP = [96, -230], camSau }) => {
  const { f } = useNhip();
  return <Cam x={ai === "tu" ? 690 : 370} y={ai === "tu" ? 830 : 850} z={z + f * 0.0006}><San /><Nguoi ai="sau" x={310} y={1560} s={1.7} mat={matSau} tayT={sauT} tayP={sauP} camP={camSau} /><Nguoi ai="tu" flip x={770} y={1560} s={1.75} mat={matTu} tayP={tuP} tayT={tuT} camP={cam} /></Cam>;
};
const C16: React.FC = () => { const { f, noi } = useNhip(); return <Hai ai="tu" tuP={[70, -400 + Math.sin(f / 7) * 5]} cam={<g><path d="M0 0 Q30 60 -6 130 Q-20 170 10 200" fill="none" stroke={N} strokeWidth={26} strokeLinecap="round" /><path d="M0 0 Q30 60 -6 130 Q-20 170 10 200" fill="none" stroke="#3B4252" strokeWidth={14} strokeLinecap="round" /><path d="M-4 36 l36 10 M-4 54 l36 10" stroke="#FF5FA8" strokeWidth={8} strokeLinecap="round" /></g>} matTu={{ mat: "thuong", mieng: "thang", nhin: [0.8, 0], mo: noi(TU) }} matSau={{ mat: "to", mieng: "meu", nhin: [1, 0] }} />; };
const C16b: React.FC = () => { const { f, noi } = useNhip(); return <Hai ai="sau" sauT={[-160, -330 + Math.sin(f / 3) * 10]} sauP={[170, -330 - Math.sin(f / 3) * 10]} matSau={{ mat: "to", mieng: "ngac", may: -1, nhin: [1, 0], mo: noi(SAU) }} matTu={{ mieng: "thang", nhin: [0.8, 0] }} />; };
const C16c: React.FC = () => { const { f, chu, noi } = useNhip(); const g = chu("giàu", 50); return <Hai ai="tu" z={1.4} tuT={[-30, -250]} tuP={[36, -262]} matTu={{ mat: f > g ? "hip" : "thuong", mieng: "thang", may: f > g ? 0.8 : 0, nhin: [f > g ? 0 : 0.8, 0], mo: noi(TU) * 0.8 }} matSau={{ mat: "hip", mieng: "meu", nhin: [1, 0] }} />; };
/* 17 */
const C17: React.FC = () => { const { f, noi, chu } = useNhip(); const gia = chu("năm chục", 60); return <Cam z={1.02 + f * 0.0006}><San /><Nguoi ai="sau" x={540} y={1760} s={2.3} mat={{ mat: "nhay", mieng: "toe", may: 0.9, mo: noi(SAU) }} dau={Math.sin(f / 5) * 4} tayT={[-112, -300]} tayP={[112, -300]} /><Cam_ x={540} y={1090 + Math.sin(f / 5) * 8} s={2.2}><Mu mau={XANH} quai="lanh" mo /></Cam_><g fill="#F3C9A5" {...S}><circle cx={300} cy={1100} r={54} /><circle cx={780} cy={1100} r={54} /></g><Nhan x={820} y={420} t="50.000đ" at={gia} xoay={8} s={60} /></Cam>; };
const Nen: React.FC<{ c: string }> = ({ c }) => <g><rect x={-300} y={-300} width={1700} height={2600} fill={c} /><circle cx={540} cy={820} r={520} fill="#fff" opacity={0.22} /></g>;
const Ngon: React.FC<{ x: number; y: number; r?: number; ai?: "tu" | "sau"; s?: number }> = ({ x, y, r = 0, ai = "tu", s = 1 }) => { const da = ai === "tu" ? "#E9B98F" : "#F3C9A5", ao = ai === "tu" ? "#F4F1E8" : "#C93C78"; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-62 210 L-120 1700 H160 L96 210Z" fill={ao} {...S} /><path d="M-56 230 Q-86 120 -60 40 L-26 -8 Q-10 -20 0 0 L6 40 L20 -20 Q34 -34 44 -14 L46 44 Q66 0 82 12 Q96 60 92 230Z" fill={da} {...S} /><path d="M6 40 L10 90 M46 44 L46 92" {...S} strokeWidth={5} /></g>; };
const C17b: React.FC = () => { const { f, chu } = useNhip(); const lat = chu("lật lớp vải", 14), nhua = chu("là nhựa", 60), het = chu("hết", 84); const k = em(f, lat + 4, nhua - 6);
  return <Cam z={1 + em(f, nhua - 4, nhua + 10) * 0.12} y={860}><Nen c="#F0C36B" /><Cam_ x={540} y={820} s={1.75}><MuNgua mau={XANH} xop={false} vai={k} nong={112} /></Cam_><Ngon x={tron(640, 560, k)} y={tron(960, 470, k)} r={tron(-16, -30, k)} s={1.1} /><Nhan x={300} y={420} t="NHỰA" at={nhua} bg="#fff" s={72} xoay={-6} />{f > het && <g transform={`translate(860 560)`}><Meo x={0} y={0} s={0} /></g>}</Cam>; };
const C17c: React.FC = () => { const { f, chu, noi } = useNhip(); const b = chu("bẹp", 60); const go = f % 14 < 4 && f < 40 ? 14 : 0; return <Cam z={1.04 + f * 0.0006}><San /><Nguoi ai="tu" x={540} y={1760} s={2.35} mat={{ mat: f > b - 6 ? "hip" : "thuong", mieng: "thang", nhin: [0.2, f < 40 ? 0.7 : 0], mo: noi(TU) * 0.85, may: f > b - 6 ? 0.8 : 0 }} tayT={[-104, -250]} tayP={[100 - go, -330 + go]} camT={<Cam_ x={92} y={-24} s={0.98}><Mu mau={XANH} mo quai="lanh" /></Cam_>} /></Cam>; };
/* 18: bốn việc tự xem */
const Tick: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => { const { f } = useNhip(); const k = nay(f, at); return k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><circle r={74} fill={LA} {...S} /><path d="M-34 2 L-8 30 L38 -28" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /></g>; };
const C18: React.FC = () => {
  const { f, chu } = useNhip(); const xop = chu("dưới lớp vải", 60), cr = chu("tem CR", 120), quai = chu("cài quai", 140), roi_ = chu("lỡ tay", 178), nga = chu("nhưng đã ngã", 220), thay = chu("thì thay", 262);
  if (f < cr) { const k = em(f, 26, xop + 10), an = f > xop + 16 ? Math.abs(Math.sin(f / 6)) * 22 : 0; return <Cam y={860} z={1 + f * 0.0005}><Nen c="#7CC4B8" /><Cam_ x={540} y={820} s={1.75}><MuNgua mau={LA} vai={k} nong={112} /></Cam_><Ngon x={tron(660, 560, k)} y={tron(960, 640, k) + an} r={-18} s={1.05} /><Nhan x={540} y={370} t="XỐP DÀY, CHẮC" at={xop} s={66} /><Tick x={870} y={560} at={xop + 22} /></Cam>; }
  if (f < quai) { const t = f - cr; return <Cam y={860} z={1.05 + t * 0.002}><Nen c="#F0C36B" /><Cam_ x={540} y={1090} s={4}><Mu mau={LA} quai="lanh" /></Cam_><g transform={`translate(400 880) scale(${nay(f, cr)})`}><circle r={128} fill="#fff" {...S} /><circle r={104} fill="none" stroke="#1F4E9B" strokeWidth={9} /><Chu x={0} y={38} s={108} c="#1F4E9B">CR</Chu></g><Nhan x={540} y={370} t="CÓ TEM CR" at={cr + 2} s={66} /><Tick x={880} y={560} at={cr + 10} /></Cam>; }
  if (f < roi_) { const t = f - quai, k = em(t, 8, 22); return <Cam y={840} z={1.3 + t * 0.001} x={540}><Nen c="#E9A3B5" /><Nguoi ai="sau" x={540} y={1650} s={2.35} mat={{ mat: "thuong", mieng: "cuoi", nhin: [0, -0.4] }} mu={<Mu mau={LA} quai="deo" />} tayT={[-120, -200]} tayP={[120, -200]} /><g transform={`translate(${tron(760, 620, k)} ${tron(1000, 742, k)}) rotate(-58)`}><path d="M-30 -10 H-150" stroke={N} strokeWidth={0} />{[-19, 19].map((q) => <rect key={q} x={q - 18} y={-70} width={36} height={190} rx={18} fill="#E9B98F" {...S} />)}<path d="M-54 100 Q-60 60 0 64 Q60 60 62 110 L70 420 H-60Z" fill="#E9B98F" {...S} /></g><Nhan x={540} y={1150} t="VỪA HAI NGÓN TAY" at={quai + 6} s={50} /></Cam>; }
  if (f < nga) { const t = f - roi_, b = roi(t, 4, 14), nh = t > 14 ? Math.abs(Math.sin((t - 14) / 4)) * 90 * Math.exp(-(t - 14) / 9) : 0; return <Cam z={1.03}><San /><Nguoi ai="sau" x={330} y={1560} s={1.75} mat={{ mat: t < 24 ? "to" : "nhay", mieng: t < 24 ? "ngac" : "cuoi", nhin: [0.8, 1] }} tayT={[-90, -300]} tayP={[140, -330]} /><g transform={`translate(700 ${tron(960, 1450, b) - nh}) rotate(${b * 14}) scale(1.6)`}><Mu mau={LA} quai="lanh" /></g><Bui x={700} y={1530} at={roi_ + 14} /><Nhan x={540} y={330} t="RƠI KHÔNG: THƯỜNG KHÔNG SAO" at={roi_ + 20} s={38} bg={LA} c="#fff" /></Cam>; }
  const t = f - nga, k = em(f, thay, thay + 12);
  return <Cam y={860} z={1 + t * 0.0007}><Nen c={k > 0.5 ? "#7CC4B8" : "#C9566B"} /><g transform={`translate(${540 - k * 900} 960) rotate(${-k * 40}) scale(3.3)`}><Mu quai="lanh" xuoc /></g><g transform={`translate(${1500 - k * 960} 960) scale(3.3)`}><Mu mau={LA} quai="lanh" bong={(f - thay - 10) / 24} /></g><Nhan x={540} y={390} t="ĐÃ NGÃ ĐẬP ĐẦU" at={nga + 4} s={64} bg="#fff" /><Nhan x={540} y={540} t="THÌ THAY" at={thay} s={86} xoay={-3} /></Cam>;
};
/* 19, 20 */
const MuMeo: React.FC<{ x: number; y: number; s: number; mat: "ngu" | "mo" | "liec" | "to"; quay?: number }> = ({ x, y, s, mat, quay }) => <Cam_ x={x} y={y} s={s}><MuNgua khau nong={62}><Meo x={0} y={-4} s={1.08} dang="nam" mat={mat} quay={quay} /></MuNgua></Cam_>;
const C19: React.FC = () => {
  const { f, chu } = useNhip(); const nam = chu("con mướp nằm", 54); const k = em(f, nam - 22, nam + 6);
  return <Cam x={tron(540, 560, k)} y={tron(860, 1150, k)} z={tron(1, 1.42, k) + f * 0.0003}><San /><Xe x={tron(640, 1500, em(f, 8, nam + 4))} y={1300} s={0.86}><Nguoi ai="sau" x={-150} y={-70} s={1} hong={30} chanT={[60, 0]} chanP={[74, 0]} mat={{ mat: "nhay", mieng: "cuoi" }} tayT={[60, -300]} tayP={[84, -300]} mu={<Mu mau="#8E5BC4" quai="deo" />} /><Nguoi ai="tu" x={-10} y={-60} s={1} hong={30} chanT={[60, 0]} chanP={[74, 0]} mat={{ mieng: "cuoi" }} tayT={[90, -300]} tayP={[108, -300]} mu={<Mu mau={LA} quai="deo" />} /></Xe>
    <Chau x={130} y={1500} s={1.1} /><ellipse cx={560} cy={1590} rx={320} ry={30} fill="#A98A5C" opacity={0.6} /><MuMeo x={560} y={1330} s={1.12} mat="ngu" />{f > nam && [0, 1, 2].map((i) => { const q = ((f - nam + i * 22) % 66) / 66; return <Chu key={i} x={420 - q * 90} y={1170 - q * 170} s={40 + q * 40} c="#fff" vien={N} xoay={-10}>z</Chu>; })}</Cam>;
};
const C20: React.FC = () => { const { f, noi } = useNhip(); return <Cam z={1.03 + f * 0.0006}><San /><Nguoi ai="tu" flip x={840} y={1720} s={1.8} mat={{ mieng: "thang", nhin: [0.6, 0] }} mu={<Mu mau={LA} quai="deo" />} /><Nguoi ai="sau" x={270} y={1720} s={1.9} mat={{ mat: "thuong", mieng: "thang", may: 1, nhin: [1, 0], mo: noi(SAU) }} dau={4} tayP={[110, -330 + Math.sin(f / 5) * 8]} tayT={[-100, -230]} mu={<Mu mau="#8E5BC4" quai="deo" />} /></Cam>; };
const C20b: React.FC = () => {
  const { f, chu, noi } = useNhip(); const kia = chu("kia kìa", 50), c2 = Math.min(kia, 70) - 16;
  const cat = Math.max(26, c2);
  if (f < cat) return <Cam z={1.1 + f * 0.001} y={820}><San /><Nguoi ai="tu" x={540} y={1800} s={2.4} mat={{ mat: "hip", mieng: "thang", may: -0.7, nhin: [-1, 1], mo: noi(TU) }} tayT={[-150, -300]} tayP={[92, -210]} mu={<Mu mau={LA} quai="deo" />} /></Cam>;
  const t = f - cat, hoi = nay(f, cat + 14), lia = em(t, 44, 58);
  return <Cam z={1.06 + t * 0.0012} y={900}><San /><ellipse cx={540} cy={1420} rx={420} ry={34} fill="#A98A5C" opacity={0.6} /><MuMeo x={540} y={1070} s={1.55} mat={t < 10 ? "ngu" : t < 44 ? "to" : "liec"} quay={lia} />
    {hoi > 0 && <g transform={`translate(700 440) scale(${hoi})`}><circle cx={-190} cy={250} r={20} fill="#fff" {...S} /><circle cx={-150} cy={196} r={32} fill="#fff" {...S} /><clipPath id="ktbongmua"><ellipse rx={300} ry={180} /></clipPath><ellipse rx={306} ry={186} fill="#fff" {...S} /><g clipPath="url(#ktbongmua)"><g transform="scale(0.42) translate(-540 -1200)"><Duong mua /><Meo bong x={tron(1300, 300, (t % 34) / 34)} y={1330} s={1.7} dang="chay" flip /><Mua /></g></g><ellipse rx={300} ry={180} fill="none" {...S} /></g>}
    {t > 58 && <MoHoi x={330} y={790} s={1.6} />}</Cam>;
};
/** tờ mẫu nhân vật, dùng khi soát hình */
const Mau: React.FC = () => <g><rect x={-10} y={-10} width={1100} height={1940} fill="#F7E3BC" /><Nguoi ai="tu" x={290} y={820} s={1.05} mat={{ mieng: "cuoi" }} /><Nguoi ai="sau" x={780} y={820} s={1.05} mat={{ mat: "to", mieng: "ngac", may: 1 }} mu={<Mu quai="deo" />} tayP={[170, -480]} /><Meo x={200} y={1200} /><MuMeo x={680} y={1130} s={0.9} mat="ngu" /><Meo x={300} y={1640} dang="chay" /><g transform="translate(760 1560) scale(1.3)"><Mu quai="khau" xuoc /></g></g>;

const CANH: Record<string, [React.FC, string]> = {
  mau: [Mau, "tờ mẫu ông Tư, bà Sáu, con Mướp"], s1: [C1, "ông Tư cắt quai mũ đỏ, vứt thùng rác"], s2: [C2, "bà Sáu thò qua tường, mắt tròn"], s3: [C3, "bà Sáu ngó trước sau rồi nhặt mũ"], s4: [C4, "khâu quai chỉ hồng, đi chợ"], s4b: [C4b, "bà Sáu khoe mũ giữa chợ"], s5: [C5, "ông Tư đuổi, giật mũ, vứt lại"], s6: [C6, "đêm, bà Sáu rón rén tới thùng rác"], s6b: [C6b, "đèn pin rọi trúng bà Sáu ôm mũ"], s7: [C7, "ông Tư, hai mũ giống nhau trên bàn, nghĩ tới dưa"],
  s8: [C8, "hai mũ đội cho hai quả dưa"], s9: [C9, "ông Tư trên thang thả hai mũ"], s10: [C10, "hai mũ chạm sân, vẫn bóng"], s10b: [C10b, "bà Sáu đắc thắng"], s11: [C11, "nhấc mũ: dưa nguyên, dưa vỡ"], s12: [C12, "bà Sáu sờ đầu, tái mặt"], s13: [C13, "tuần trước: mưa, ngã xe, đập đầu, đi về"], s14: [C14, "cắt lớp mũ: xốp bẹp đỡ cú đập"], s15: [C15, "cắt lớp lần hai: xốp hết đỡ nổi"],
  s16: [C16, "ông Tư giơ đoạn quai"], s16b: [C16b, "bà Sáu trách"], s16c: [C16c, "ông Tư tỉnh bơ"], s17: [C17, "bà Sáu khoe mũ năm chục"], s17b: [C17b, "lật lớp vải: toàn nhựa"], s17c: [C17c, "ông Tư gõ mũ nhựa"], s18: [C18, "bốn việc tự xem mũ: xốp, tem CR, quai, đã ngã thì thay"], s19: [C19, "con Mướp ngủ trong mũ lật ngửa"], s20: [C20, "bà Sáu hỏi, hai người đội mũ mới"], s20b: [C20b, "con Mướp là thủ phạm"],
};
export const KT_BACKGROUNDS: Record<string, { label: string; variants: Record<string, string>; render: (v?: string) => React.ReactNode }> = {
  ktMu: { label: "Tập mũ bảo hiểm (kênh kiến thức): cảnh dựng sẵn cả người, không thêm nhân vật; máy quay để still, phụ đề captionTop 1420", variants: Object.fromEntries(Object.entries(CANH).map(([k, v]) => [k, v[1]])), render: (v) => { const C = (CANH[v ?? "mau"] ?? CANH.mau)[0]; return <C />; } },
};
