import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bien, Dem, gioCua, GO, GO_D, GO_S, L, len, LungAo, MAU, Oi, Phao, Quang, r01, Tau, TauTren, TroiBien, useHas, useUid, vach } from "./QuayMuiChung";
import { DenMai } from "./QuayMuiNgoai";
import { Roi } from "./QuayMuiNguoi";

/* NGOÀI BIỂN (quayMuiBien): tàu ông Bạo nhìn từ ngoài, phao cam, tấm lưng áo len nâu (chỉ lưng). Giờ: xam (sau bão) · chieu · dem (mặc định) · rang · sang. */
/** rác biển sau bão: ván gãy, cành cây, rổ nhựa */
const RacBao: React.FC<{ y: number }> = ({ y }) => { const f = useCurrentFrame(), n = Math.sin(f / 20) * 6; return <g strokeLinejoin="round"><path d={`M40 ${y + n} l220 -34 l10 30 l-216 36Z`} fill={GO_S} stroke={L} strokeWidth={5} /><path d={`M70 ${y + 8 + n} l170 -26`} stroke={GO_D} strokeWidth={4} /><g transform={`translate(860 ${y + 90 - n}) rotate(${-8 + n * 0.4})`}><path d="M-150 0 Q0 -30 160 6" stroke={L} strokeWidth={22} fill="none" /><path d="M-150 0 Q0 -30 160 6" stroke={GO_D} strokeWidth={14} fill="none" />{[-90, -30, 40, 100].map((x, i) => <path key={x} d={`M${x} -12 l${20 + i * 5} -52 M${x + 8} -26 l-26 -20`} stroke={GO_D} strokeWidth={8} strokeLinecap="round" />)}<path d="M118 -56 q34 -26 50 10 q-26 14 -50 -10Z" fill="#5E7A3E" stroke={L} strokeWidth={4} /></g></g>; };
/** mép mạn tàu sát ống kính (tiền cảnh dưới) */
const Man: React.FC<{ toi?: boolean }> = ({ toi }) => <g strokeLinejoin="round"><path d="M-300 1640 Q540 1560 1380 1640 V2300 H-300Z" fill={toi ? "#2A2018" : GO} stroke={L} strokeWidth={8} /><path d="M-300 1690 Q540 1610 1380 1690" stroke={toi ? "#4A3826" : GO_S} strokeWidth={20} fill="none" /><path d="M-300 1800 Q540 1730 1380 1800" stroke={L} strokeWidth={5} fill="none" opacity={0.6} />{[120, 960].map((x) => <g key={x}><rect x={x - 24} y={1520} width={48} height={150} rx={10} fill={toi ? "#3A2A1C" : GO_D} stroke={L} strokeWidth={7} /><path d={`M${x - 34} 1590 q34 22 68 0 M${x - 34} 1612 q34 22 68 0`} stroke="#D8C08A" strokeWidth={13} fill="none" /></g>)}</g>;
/** Dần và em, nửa người trên mặt nước, ngược sáng, xa */
const OmEm: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => { const id = useUid(), f = useCurrentFrame(), n = Math.sin(f / 22) * 4; return <g transform={`translate(0 ${n})`}><defs><clipPath id={id}><rect x={-300} y={-300} width={1680} height={y + 300} /></clipPath></defs>
  <Phao x={x + 190 * s} y={y - 4} s={0.8 * s} toi />
  <g clipPath={`url(#${id})`}><Roi who="dan" x={x - 86 * s} y={y + 236 * s * 1.35} s={1.35 * s} dau={16} mat="nham" e="sad" mieng="sad" khongT khongP them={{ shirt: "#36432C", skin: "#8A5A3C" }} /></g>
  <LungAo x={x + 40 * s} y={y} s={0.95 * s} toi toc />
  <g clipPath={`url(#${id})`}><Roi who="dan" x={x - 86 * s} y={y + 236 * s * 1.35} s={1.35 * s} dau={16} chiTay t={[x + 6 * s, y - 60 * s]} p={[x + 96 * s, y - 52 * s]} gt={-1} gp={-1} them={{ shirt: "#36432C", skin: "#8A5A3C" }} /></g>
  {[0, 1, 2].map((i) => <ellipse key={i} cx={x + 20 * s} cy={y + 6} rx={(240 + i * 90 + (f * 1.2) % 90) * s} ry={(26 + i * 12 + (f * 0.16) % 12) * s} fill="none" stroke="#FFE0B8" strokeWidth={5} opacity={0.5 - i * 0.14} />)}
</g>; };
const BienBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioCua(has);
  // 2c, 10c: nhìn từ trên xuống, tàu tự quay mũi, vệt nước cong thành vòng
  if (has("quayTren")) { const a = len(f, 0, 190, -70, 62), R = 330, q = (a * Math.PI) / 180, cx = 470, cy = 1080, tx = cx + Math.cos(q) * R, ty = cy + Math.sin(q) * R; return <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill="#0E2038" />{vach(70).map((_, i) => { const x = r01(i, 21) * 1500 - 200, y = r01(i, 22) * 2100 - 80; return <path key={i} d={`M${x} ${y + Math.sin(f / 20 + i) * 6} q30 -12 60 0 t60 0`} stroke="#4A6E98" strokeWidth={4} fill="none" opacity={0.35 + r01(i, 23) * 0.3} strokeLinecap="round" />; })}
    <Quang x={820} y={420} r={360} k={0.5} c="#C0D4FF" />{vach(9).map((_, i) => <path key={i} d={`M${760 + Math.sin(f / 12 + i) * 12 - i * 4} ${320 + i * 24} h${110 + i * 6}`} stroke="#E8F0FF" strokeWidth={6} opacity={0.4} strokeLinecap="round" />)}
    {vach(26).map((_, i) => { const p = q - 0.18 - i * 0.075, k = 34 + i * 6; return <g key={i} opacity={0.75 - i * 0.026}><circle cx={cx + Math.cos(p) * (R - k * 0.6)} cy={cy + Math.sin(p) * (R - k * 0.6)} r={9 + i * 0.7} fill="#CFE2F2" /><circle cx={cx + Math.cos(p) * (R + k * 0.6)} cy={cy + Math.sin(p) * (R + k * 0.6)} r={8 + i * 0.7} fill="#CFE2F2" /></g>; })}
    <TauTren x={tx} y={ty} s={0.78} r={a + 180} /><Dem k={0.5} cx={tx} cy={ty} r={900} /><Oi k={0.5} /></g>; }
  // 4: rời lạch sáng sớm, biển đục sau bão, sáu người trên boong, đền trên gò xa
  if (has("di")) return <g><TroiBien g="xam" y={800} /><path d="M-300 806 V640 Q-120 560 60 600 Q250 640 420 806Z" fill="#5E7068" stroke={L} strokeWidth={5} /><DenMai x={96} y={606} s={0.2} /><Bien g="xam" y={800} />
    <Tau x={530 + len(f, 0, 200, -40, 50)} y={1230} s={0.9} boLuoi nguoi={<g>{(["bao", "dan", "b1", "toi", "b3"] as const).map((w, i) => <Roi key={w} who={w} x={62 + i * 72} y={6 - i * 6} s={0.62} e="neutral" nhin={3} mieng="neutral" />)}<Roi who="b2" x={-352} y={6} s={0.6} nhin={3} mieng="neutral" /></g>} />
    <RacBao y={1450} /><Oi k={0.35} /></g>;
  // 5b: phao cam, tấm lưng áo len nâu giữa biển xám, nhìn từ mạn tàu
  if (has("phaoXa")) return <g><TroiBien g="xam" y={620} /><Bien g="xam" y={620} /><g transform={`translate(${Math.sin(f / 30) * 10} ${Math.sin(f / 19) * 8}) rotate(${Math.sin(f / 26) * 2} 540 1080)`}><LungAo x={430} y={1090} s={0.95} toc /><Phao x={690} y={1072} s={1.05} r={-6} /><path d="M250 1108 q60 -14 120 0 t120 0 t120 0 t120 0 t90 0" stroke="#DCE6E0" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" /></g><Man /><Oi k={0.4} /></g>;
  // lời mời: tàu bỏ đi, phao ở lại (chiều)
  if (has("boDi")) return <g><TroiBien g="chieu" y={760} mx={300} /><Bien g="chieu" y={760} mx={300} /><Tau x={740 + f * 0.5} y={850} s={0.34} /><g transform={`translate(0 ${Math.sin(f / 19) * 8})`}><LungAo x={400} y={1290} s={0.7} toc /><Phao x={590} y={1276} s={0.78} r={-4} /></g><Oi k={0.45} /></g>;
  // 9: kéo mẻ đầu, tàu nghiêng hẳn, dây căng cứng
  if (has("nghieng")) { const n = len(f, 0, 60, 3, 12) + Math.sin(f / 6) * 0.7; return <g><TroiBien g="dem" y={760} mx={230} /><Bien g="dem" y={760} mx={230} /><Tau x={500} y={1240} s={1.08} ng={n} den toi luoi boLuoi nguoi={<g>{(["b1", "bao", "b3"] as const).map((w, i) => <Roi key={w} who={w} x={70 + i * 100} y={0} s={0.62} e="happy" mieng="happy" ng={-n - 8} t={[30 + i * 100, -190]} p={[116 + i * 100, -200]} gt={-1} gp={1} />)}</g>} />
    <g transform={`translate(985 ${1330 + Math.sin(f / 5) * 4})`}>{[0, 1, 2].map((i) => <ellipse key={i} rx={50 + i * 46 + (f % 40)} ry={14 + i * 12 + (f % 40) * 0.25} fill="none" stroke="#CFE2F2" strokeWidth={6} opacity={0.7 - i * 0.2} />)}</g><Oi k={0.5} /></g>; }
  // 12c: mặt biển trống không, rạng sáng, tàu nhỏ một góc
  if (has("trong")) return <g><TroiBien g="rang" y={800} mx={760} /><Bien g="rang" y={800} lang mx={760} /><Tau x={230} y={900} s={0.3} />{[[620, 420], [700, 390], [560, 460]].map(([x, y], i) => <path key={i} d={`M${x + f * 0.6 - 26} ${y - Math.abs(Math.sin(f / 9 + i)) * 12} q14 -12 26 6 q12 -18 26 -6`} stroke={L} strokeWidth={6} fill="none" strokeLinecap="round" />)}<Oi k={0.4} /></g>;
  // 25b: tàu tắt đèn tự chạy trong đêm sao
  if (has("troiDem")) return <g><TroiBien g="dem" y={900} mx={790} my={420} tr={-f * 0.4} /><Bien g="dem" y={900} lang mx={790} /><Tau x={420 + f * 0.7} y={1240} s={0.8} toi /><path d={`M${40 + f * 0.7} 1262 Q-120 1280 -300 1330`} stroke="#A8C4E4" strokeWidth={12} fill="none" opacity={0.5} /><Oi k={0.5} /></g>;
  // 25d: Thể vẫn ở đấy, tay quàng qua phao, biển phẳng lặng rạng đông ngược sáng
  if (has("phaoGan")) return <g><TroiBien g="rang" y={780} mx={620} /><Bien g="rang" y={780} lang mx={620} /><g transform={`translate(-150 ${-330 + Math.sin(f / 26) * 5}) scale(1.28)`}><Phao x={700} y={1130} s={1.3} toi /><LungAo x={400} y={1150} s={1.08} ta toi toc />{[0, 1].map((i) => <ellipse key={i} cx={520} cy={1172} rx={420 + i * 120 + Math.sin(f / 20) * 14} ry={40 + i * 24} fill="none" stroke="#FFE4C0" strokeWidth={5} opacity={0.45 - i * 0.15} />)}</g><Dem k={0.35} cx={620} cy={760} r={1100} c="#1A1024" /></g>;
  // 26: Dần ôm em, từ xa, ngược sáng, mũi tàu tiền cảnh
  if (has("vot")) return <g><TroiBien g="rang" y={760} mx={560} /><Bien g="rang" y={760} lang mx={560} /><OmEm x={500} y={1230} s={1.6} /><Dem k={0.42} cx={560} cy={760} r={1050} c="#1A1024" /><path d="M-300 1500 Q60 1560 200 1920 V2300 H-300Z M1380 1500 Q1020 1560 880 1920 V2300 H1380Z" fill="#231A1C" stroke={L} strokeWidth={8} /></g>;
  // 28: con tàu nhỏ của riêng Dần (đã có tuổi), mũi buộc chỉ xanh
  if (has("tauCon")) return <g><TroiBien g={g === "dem" ? "sang" : g} y={760} mx={260} /><Bien g={g === "dem" ? "sang" : g} y={760} mx={260} /><Tau x={490 + f * 0.25} y={1230} s={0.92} nho chi nguoi={<g><Roi who="danGia" x={190} y={20} s={0.86} nhin={4} mieng="neutral" p={[300, -262]} gp={1} /></g>} />{/* tay Dần che nắng nhìn xa */}<path d="M40 1520 q70 -20 140 0 t140 0 M700 1560 q70 -20 140 0 t140 0" stroke={MAU.sang.song} strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" /><Oi k={0.3} /></g>;
  return <g><TroiBien g={g} y={800} /><Bien g={g} y={800} /><Tau x={500} y={1200} den={g === "dem"} toi={g === "dem"} /><Oi k={0.4} /></g>;
};
export const BIEN: Record<string, BgTap> = {
  quayMuiBien: {
    label: "Ngoài biển Nghệ An (dựng): tàu gỗ đánh cá xanh lam nhìn từ ngoài, phao cam, tấm lưng áo len nâu (chỉ lưng, xa)",
    outdoor: true,
    variants: { quayTren: "nhìn từ trên: tàu tự quay mũi, vệt nước cong", di: "tàu rời lạch, biển đục sau bão", phaoXa: "phao cam và lưng áo nâu nhìn từ mạn", boDi: "tàu bỏ đi, phao ở lại, chiều", nghieng: "đêm kéo lưới, tàu nghiêng", trong: "biển trống rạng sáng", troiDem: "tàu tắt đèn tự chạy đêm sao", phaoGan: "rạng đông: áo nâu quàng tay qua phao", vot: "Dần ôm em dưới nước, ngược sáng", tauCon: "tàu nhỏ của Dần về sau, chỉ xanh ở mũi", xam: "sau bão", chieu: "chiều", rang: "rạng đông", sang: "ngày" },
    render: (v) => <BienBg variant={v} />,
  },
};
