import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Tay } from "./DongXuChung";
import { Ban } from "./AoHoaDien";
import { AoTreo, Cheo, Cot, DayDen, LN, Lung, MacAo, Mat, Ng, NGOC, Oi, P, Quang, San, TayAo, Troi, useHas, VayCa } from "./AoHoaChung";

/* ĐÊM TIỆC CÔ BƠ trong sân điện, dưới rạp bạt sọc nghệ và ngọc, đèn lồng.
 * aoHoaTiec: từ hàng khách nhìn lên chiếu · aoHoaCot: ngồi mé cột, ông Sáng nép sau · aoHoaKhan: đứng trên chiếu nhìn xuống khách · aoHoaBa: cảnh mở đầu, ống tay áo choán khung. */
const TOI = ["#0C2A3C", "#164A5A", "#2E7476"];
/** diềm rạp sọc */
const Rap: React.FC<{ y: number; h?: number; k?: number }> = ({ y, h = 120, k = 108 }) => <g strokeLinejoin="round">{Array.from({ length: Math.ceil(1500 / k) }).map((_, i) => { const x = -200 + i * k; return <g key={i}><path d={`M${x + (540 - x) * 0.18} -200 L${x} ${y} H${x + k} L${x + k + (540 - x - k) * 0.18} -200Z`} fill={i % 2 ? "#F2B63C" : "#F9EBC8"} stroke={LN} strokeWidth={6} /><path d={`M${x} ${y} H${x + k} V${y + h * 0.5} Q${x + k / 2} ${y + h * 1.3} ${x} ${y + h * 0.5}Z`} fill={i % 2 ? NGOC : "#F9EBC8"} stroke={LN} strokeWidth={7} /></g>; })}</g>;
/** chiếu hầu trải ngang */
const ChieuHau: React.FC<{ y: number; y1: number; a?: number; b?: number }> = ({ y, y1, a = 130, b = 950 }) => <g><P d={`M${a} ${y} H${b} L${b + 110} ${y1} H${a - 110}Z`} f="#EACB82" w={9} /><path d={`M${a + 26} ${y + 14} H${b - 26} L${b + 66} ${y1 - 20} H${a - 66}Z`} fill="none" stroke="#C8503A" strokeWidth={13} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${a - 14 * i} ${y + 30 + (i * (y1 - y - 40)) / 7} H${b + 14 * i}`} stroke="#C49A4E" strokeWidth={4} opacity={0.6} />)}</g>;
/** thầy Tấn mặc áo, cầm đôi chèo, múa */
const TanCheo: React.FC<{ x: number; y: number; s: number; dung?: boolean; e?: "happy" | "neutral" | "surprised" }> = ({ x, y, s, dung, e = "happy" }) => { const f = useCurrentFrame(), a = dung ? 0 : Math.sin(f / 15); return <MacAo who="tan" x={x} y={y} s={s} e={e} t={[24 - a * 12, 196 + a * 16]} p={[176 - a * 12, 196 - a * 16]} gt={1} gp={-1} ng={a * 1.6} cam={<Cheo r={-13 + a * 14} />} camP={<Cheo r={13 + a * 14} />} />; };

const Tiec: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), im = has("im"); return <g><g transform={has("gan") ? "translate(-330 -560) scale(1.5)" : has("ganTrai") ? "translate(-60 -470) scale(1.42)" : undefined}><Troi c={TOI} y={1100} sao={30} /><VayCa x={90} y={430} w={900} h={760} c="#2A938C" /><Rap y={300} /><DayDen a={[-60, 430]} b={[540, 400]} vo={50} n={5} /><DayDen a={[540, 400]} b={[1140, 430]} vo={50} n={5} />
  <San y={1190} c="#B8866A" v="#5A2E2A" /><Ban x={540} y={1210} s={0.9} /><Quang x={540} y={820} r={900} k={0.8} c="#FFC468" /><ChieuHau y={1220} y1={1560} /><Cot x={60} y={1290} h={960} /><Cot x={1020} y={1290} h={960} />
  {!has("vang") && <g><Ng who="hd1" x={150} y={1450} size={520} p="sit" e={im ? "surprised" : "neutral"} /><Ng who="hd2" x={930} y={1450} size={520} p="sit" flip seed={4} e={im ? "surprised" : "neutral"} /></g>}{has("cv") && <g><Ng who="cv" x={930} y={1640} size={560} p="sit" flip seed={6} /><Ng who="cv2" x={1050} y={1700} size={570} p="sit" flip seed={9} /></g>}
  {has("cheo") && <TanCheo x={540} y={1500} s={1.9} />}{has("dung") && <TanCheo x={has("lech") ? 720 : 540} y={1500} s={1.9} dung e={im ? "surprised" : "happy"} />}
  {has("moi") && <g><MacAo who="tan" x={430} y={1520} s={1.95} e="happy" t={[30, 238]} p={[196, 188]} gp={-1} /><g transform="translate(633 1130) rotate(38)"><rect x={-13} y={-20} width={26} height={100} rx={10} fill="#2A2A36" stroke={LN} strokeWidth={6} /><circle cy={-42} r={29} fill="#C8D0DA" stroke={LN} strokeWidth={7} /></g></g>}
  {has("cui") && <MacAo who="tan" x={700} y={1510} s={1.95} e="sad" cui={9} uot nhin={-3} t={[70, 236]} p={[130, 236]} gt={1} gp={-1} />}
  {has("datAo") && <g transform="translate(400 1330) scale(.62 .4) rotate(-4)"><AoTreo x={0} y={0} s={1.2} lac={0} /></g>}
  {has("dam") && <g><Lung y={1850} size={560} n={6} seed={2} gio loc="brightness(0.72) saturate(0.9)" /><Lung y={2040} size={680} n={5} seed={5} x0={-60} x1={1150} loc="brightness(0.52) saturate(0.85)" /></g>}
  </g><Oi k={0.42} /></g>; };

/* ---------- mé cột: cột to chắn giữa khung, chiếu hầu sáng ở xa bên trái ---------- */
const CotMe: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant); return <g><Troi c={TOI} y={1200} sao={26} /><Rap y={240} h={100} k={128} />
  {/* sân khấu xa bên trái */}<VayCa x={-260} y={520} w={640} h={620} c="#2A938C" /><Ban x={110} y={1130} s={0.62} /><Quang x={110} y={860} r={640} k={1.1} c="#FFC468" /><DayDen a={[-80, 440]} b={[700, 380]} vo={40} n={6} /><DayDen a={[700, 380]} b={[1200, 460]} vo={40} n={4} />
  <San y={1130} c="#9A6E5E" v="#4A2226" vx={120} /><P d="M-200 1150 H380 L420 1290 H-200Z" f="#EACB82" w={8} />{has("tan") && <TanCheo x={120} y={1270} s={1.12} />}<Lung y={1370} size={420} n={7} seed={3} x0={-60} x1={860} loc="brightness(0.6) saturate(0.85)" />
  {has("sang") && <Ng who="sang" x={800} y={1690} size={1010} e="sad" p="hold" flip them={{ prop: "tap:aoHoaGiay" }} />}<Cot x={has("giua") ? 540 : 640} y={1720} h={1500} w={190} /><Oi k={0.45} /></g>; };

/* ---------- đứng trên chiếu nhìn xuống khách ---------- */
const Khan: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), im = has("im"), nhin = has("nhin"); return <g><g transform={has("gan") ? "translate(-270 -380) scale(1.5)" : undefined}><Troi c={TOI} y={1200} sao={40} trang={[200, 520]} /><Rap y={250} h={110} k={118} /><DayDen a={[-60, 390]} b={[1140, 390]} vo={70} n={9} />
  <g fill="#0E2E3A"><path d="M-200 900 V760 H60 V700 H220 V790 H420 V730 H640 V800 H820 V690 H1000 V770 H1280 V900Z" /></g><San y={880} c="#8A5E54" v="#4A2226" />
  <Mat y={1080} size={380} n={10} seed={1} x0={-50} x1={1130} e={im ? ["surprised", "neutral"] : ["neutral", "happy"]} loc="brightness(0.6) saturate(0.8)" /><Mat y={1190} size={450} n={8} seed={4} x0={-60} x1={1140} e={im ? ["surprised", "sad", "surprised"] : ["neutral", "sad"]} loc="brightness(0.74) saturate(0.88)" />
  <Cot x={930} y={1300} h={960} w={104} />{has("sang") && <Ng who="sang" x={832} y={1310} size={640} e="sad" p="hold" flip them={{ prop: "tap:aoHoaGiay" }} />}{has("sangRa") && <Ng who="sang" x={760} y={1420} size={760} e="sad" p="hold" flip them={{ prop: "tap:aoHoaGiay" }} />}
  {has("truoc") && <Mat y={1350} size={560} n={6} seed={6} x0={-60} x1={has("sang") ? 760 : 1140} e={nhin ? ["sad", "surprised"] : im ? ["surprised", "neutral"] : ["neutral"]} loc="brightness(0.88)" />}
  {!has("khongChieu") && <P d="M-200 1430 H1280 V2200 H-200Z" f="#EACB82" w={9} />}{!has("khongChieu") && <g><path d="M-200 1466 H1280" stroke="#C8503A" strokeWidth={16} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-200 ${1510 + i * 62} H1280`} stroke="#C49A4E" strokeWidth={5} opacity={0.6} />)}</g>}
  </g><Oi k={0.45} /></g>; };

/* ---------- mở đầu: ống tay áo choán khung, Quyên bật dậy chỉ vào miếng vá ---------- */
const Ba: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(), k = Math.sin(f / 13); return <g><Troi c={TOI} y={1200} sao={20} /><Rap y={has("bia") ? 170 : 240} h={100} k={118} /><VayCa x={-260} y={has("bia") ? 330 : 400} w={1600} h={800} c="#2A938C" /><Quang x={300} y={900} r={900} k={1} c="#FFC468" /><g transform={has("bia") ? "translate(0 -255)" : undefined}><San y={1180} c="#B8866A" v="#5A2E2A" /><Mat y={1300} size={500} n={7} seed={2} x0={-80} x1={1120} e={["surprised", "neutral", "surprised"]} loc="brightness(0.62) saturate(0.85)" />
  {/* Quyên đứng dậy */}<g transform={`translate(${Math.sin(f / 2.4) * 2} 0)`}><Ng who="quyen" x={235} y={2030} size={1480} e="surprised" p="idle" talk={!has("bia")} them={{ prop: undefined }} /></g>
  {/* người thầy: vai, đầu ở mép phải; ống tay vươn ngang */}<g transform={`translate(${1010} ${2440 + k * 4}) scale(4.6)`}><g transform="translate(-100 -384)"><rect x={92} y={118} width={16} height={24} fill="#E6B790" stroke={LN} strokeWidth={2.5} /></g></g>
  <MacAo who="tan" x={985} y={2230} s={4.3} e="surprised" motTay p={[151, 330]} nhin={-6} />
  <g transform={`rotate(${k * 1.2} 900 1200)`}><g transform="translate(560 1330) rotate(-62)"><rect x={-17} y={-700} width={34} height={1100} rx={15} fill="#E2B06A" stroke={LN} strokeWidth={10} /><path d="M-17 -700 Q-70 -760 -62 -940 Q0 -990 62 -940 Q70 -760 17 -700Z" fill="#F2CC8C" stroke={LN} strokeWidth={10} /></g><TayAo x={690} y={1230} r={9} s={0.94} dai={560}><g><path d="M-330 -84 Q-440 -110 -478 -40 Q-494 40 -440 84 Q-380 116 -300 96Z" fill="#E6B790" stroke={LN} strokeWidth={11} strokeLinejoin="round" />{[-46, 0, 46].map((v) => <path key={v} d={`M-476 ${v} q46 -12 84 4`} stroke={LN} strokeWidth={8} fill="none" />)}</g></TayAo></g>
  <g transform={`translate(${Math.sin(f / 2.2) * 5} 0)`}><Tay x={590} y={1330} r={128} s={0.72} da="#F0C8A2" ao="#F3B32C" vien="#FFD878" kieu="cam" lat /></g></g>
  <Oi k={0.4} /></g>; };

export const TIEC_BG: Record<string, BgTap> = {
  aoHoaTiec: { label: "Áo đã hóa: đêm tiệc, từ hàng khách nhìn lên chiếu hầu, rạp sọc nghệ ngọc, ban thờ vỏ sò. Đứng trên chiếu y≈1500", variants: { cv: "cung văn bên chiếu", cheo: "thầy Tấn múa chèo", dung: "thầy Tấn đứng cầm chèo", lech: "thầy đứng lệch phải", moi: "thầy đưa micro", dam: "đám đông quay lưng", im: "hầu dâng sững sờ", cui: "thầy cúi đầu, áo trĩu nước", datAo: "áo trải trên chiếu", vang: "không có hầu dâng", gan: "gần giữa", ganTrai: "gần bên trái" }, render: (v) => <Tiec variant={v} /> },
  aoHoaCot: { label: "Áo đã hóa: đêm tiệc nhìn từ mé cột, chiếu hầu sáng ở xa bên trái. Cận y≈1900", variants: { tan: "thầy múa ở xa", giua: "cột ở giữa khung", sang: "ông Sáng nép sau cột" }, render: (v) => <CotMe variant={v} /> },
  aoHoaKhan: { label: "Áo đã hóa: đêm tiệc, đứng trên chiếu nhìn xuống đám khách. Đứng y≈1720", variants: { im: "khách sững sờ", nhin: "khách nhìn trách", sang: "ông Sáng nép cột", sangRa: "ông Sáng bước ra", truoc: "thêm hàng khách trước", gan: "gần", khongChieu: "không có chiếu" }, render: (v) => <Khan variant={v} /> },
  aoHoaBa: { label: "Áo đã hóa: ống tay áo có miếng vá con cá choán khung, Quyên chỉ tay (người vẽ sẵn)", variants: { bia: "cho ảnh bìa" }, render: (v) => <Ba variant={v} /> },
};
