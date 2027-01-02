import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { clamp, FONT, Quang, useHas, useUid } from "../SceneryVotVong";
import { Phim } from "./HauHoDien";
import { DA_HOAI, DA_ME } from "./HauHoDo";
import { LN, Ng } from "./HauHoNguoi";

/* MÀN HÌNH: điện thoại của Hoài, Thu, cậu Lâm; máy tính lồng tên. Bà cụ áo nâu CHỈ vẽ trong máy Hoài (biến thể có "ba"). Giao diện tự vẽ, không logo. */
const DA_THU = "#F0CDB0", DA_LAM = "#EDC8A4";
const T: React.FC<{ x: number; y: number; s: number; c?: string; w?: number; a?: "start" | "middle" | "end"; dam?: number; children: React.ReactNode }> = ({ x, y, s, c = "#FFFFFF", w, a = "start", dam = 700, children }) => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontFamily={FONT} fontWeight={dam} {...(w ? { textLength: w, lengthAdjust: "spacingAndGlyphs" } : {})}>{children}</text>;

/** cái điện thoại: (x, y) = tâm; w = bề ngang; vb = vùng nội dung (tỉ lệ quyết định chiều cao) */
export const May: React.FC<{ x: number; y: number; w: number; r?: number; vb?: [number, number, number, number]; vo?: string; tay?: string; children: React.ReactNode }> = ({ x, y, w, r = 0, vb = [0, 0, 1080, 1920], vo = "#1C1F2A", tay, children }) => {
  const h = (w * vb[3]) / vb[2], v = Math.max(14, w * 0.035);
  const id = `hauHo-${useUid()}-`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x={-w / 2 - v + 10} y={-h / 2 - v * 1.6 + 16} width={w + v * 2} height={h + v * 3.2} rx={v * 2.4} fill="#000" opacity={0.35} />
      <rect x={-w / 2 - v} y={-h / 2 - v * 1.6} width={w + v * 2} height={h + v * 3.2} rx={v * 2.4} fill={vo} stroke={LN} strokeWidth={7} />
      <defs><clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={v} /></clipPath></defs>
      <g clipPath={`url(#${id})`}><svg x={-w / 2} y={-h / 2} width={w} height={h} viewBox={vb.join(" ")} preserveAspectRatio="xMidYMid slice">{children}</svg></g>
      <path d={`M${-w * 0.3} ${-h / 2 + 4} L${w * 0.02} ${-h / 2 + 4} L${-w * 0.36} ${h * 0.2} L${-w * 0.47} ${h * 0.2} V${-h * 0.2}Z`} fill="#FFFFFF" opacity={0.05} />
      <circle cx={0} cy={-h / 2 - v * 0.75} r={v * 0.28} fill="#4A5264" />
      {tay && [-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}>{[0, 1, 2].map((i) => <rect key={i} x={w / 2 - w * 0.02} y={h * 0.1 + i * w * 0.135} width={w * 0.15} height={w * 0.12} rx={w * 0.06} fill={tay} stroke={LN} strokeWidth={5} />)}</g>)}
    </g>
  );
};
/** bàn tay chỉ một ngón; đầu ngón ở (x, y), r = hướng cánh tay (0 = từ dưới lên) */
export const TayChi: React.FC<{ x: number; y: number; r?: number; s?: number; da: string; ao: string }> = ({ x, y, r = 0, s = 1, da, ao }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-60 330 L-84 640 H84 L64 330Z" fill={ao} stroke={LN} strokeWidth={7} /><path d="M-62 340 Q-80 250 -56 190 Q-40 160 -20 170 V22 Q-20 -4 0 -4 Q20 -4 20 22 V166 Q74 164 76 230 Q78 300 60 340Z" fill={da} stroke={LN} strokeWidth={7} strokeLinejoin="round" /><path d="M22 172 V214 M48 178 V220 M-20 172 Q-34 220 0 236" stroke={LN} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-10 6 Q0 -4 10 6 V20 H-10Z" fill="#FFF" opacity={0.5} /></g>
);
/** mặt chăn hoa / mặt bàn phòng trọ làm nền cho máy */
const Nen0: React.FC<{ kieu?: "chan" | "ban" | "go" }> = ({ kieu = "chan" }) => {
  const f = useCurrentFrame();
  const id = `hauHo-${useUid()}-`;
  const c = kieu === "chan" ? ["#2E3E66", "#141C34"] : kieu === "ban" ? ["#4E6A74", "#22343E"] : ["#8A5A38", "#4E2E20"];
  return (
    <g>
      <defs><radialGradient id={id} cx="50%" cy="46%" r="75%"><stop offset="0%" stopColor={c[0]} /><stop offset="100%" stopColor={c[1]} /></radialGradient></defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
      {kieu === "chan" && <g>{Array.from({ length: 28 }).map((_, i) => { const x = (i % 5) * 250 + (Math.floor(i / 5) % 2) * 120, y = Math.floor(i / 5) * 340 + 60; return <g key={i} transform={`translate(${x} ${y})`} opacity={0.5}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-30} rx={20} ry={30} fill="#6E7EB8" transform={`rotate(${a})`} />)}<circle r={13} fill="#E8B0B8" /></g>; })}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-40 + i * 270} -20 Q${120 + i * 240 + Math.sin(f / 60 + i) * 14} 900 ${-60 + i * 290} 1940`} stroke="#0E1428" strokeWidth={24} opacity={0.35} fill="none" />)}</g>}
      {kieu === "ban" && <g>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M0 ${120 + i * 250} H${W} M${i * 160} 0 V${H}`} stroke="#8AA8AE" strokeWidth={4} opacity={0.25} />)}<g transform="translate(150 1730)"><circle r={120} fill="#F0E8DC" stroke={LN} strokeWidth={7} /><circle r={88} fill="#E8B26A" stroke={LN} strokeWidth={5} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-76 ${-40 + i * 11} q38 ${i % 2 ? 24 : -24} 76 0 t76 0`} stroke="#F6D890" strokeWidth={7} fill="none" />)}<path d="M20 -130 L170 60 M46 -136 L190 40" stroke="#8A4A2A" strokeWidth={11} strokeLinecap="round" /></g><g transform="translate(930 1760)"><rect x={-90} y={-60} width={180} height={120} rx={14} fill="#F4F1EA" stroke={LN} strokeWidth={6} /><path d="M-64 -26 H50 M-64 2 H64 M-64 30 H20" stroke="#8A94A8" strokeWidth={7} /></g></g>}
      {kieu === "go" && Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 ${i * 230} H${W} M0 ${90 + i * 230} q300 -30 540 6 t540 -8`} stroke="#3A2016" strokeWidth={6} fill="none" opacity={0.4} />)}
    </g>
  );
};
/** khung nhỏ của cùng canh hầu, cho lưới hai mươi máy */
const Mini: React.FC<{ ba?: boolean; i: number }> = ({ ba, i }) => {
  const f = useCurrentFrame();
  return (
    <g><rect width={180} height={260} fill="#5A3222" /><rect x={54} y={26} width={72} height={76} fill="#1E4454" stroke="#8A3E22" strokeWidth={6} /><path d="M40 6 H140 L134 22 H46Z" fill="#8E1F1A" /><path d="M0 116 H180 V260 H0Z" fill="#6E4636" /><path d="M24 158 H168 L186 236 H-4Z" fill="#D8BC7E" stroke={LN} strokeWidth={3} />
      <path d="M14 134 H66 L70 152 H8Z" fill="#F0DCA2" stroke="#C0321E" strokeWidth={3} />
      {!ba && [118, 144, 166].map((x, k) => <g key={x}><rect x={x - 11} y={114} width={22} height={34} rx={6} fill={["#3E6E9A", "#B87A3A", "#56745A"][k]} stroke={LN} strokeWidth={2.5} /><circle cx={x} cy={104} r={12} fill="#E2B892" stroke={LN} strokeWidth={2.5} /></g>)}
      {ba && <g transform={`translate(39 ${142 + Math.sin(f / 9 + i) * 0.6})`}><path d="M-19 4 Q-22 -34 0 -36 Q22 -34 19 4Z" fill="#7C4A2E" stroke={LN} strokeWidth={3} /><circle cy={-48} r={16} fill={DA_ME} stroke={LN} strokeWidth={3} /><path d="M-16 -50 Q-14 -66 0 -66 Q14 -66 16 -50 Q0 -60 -16 -50Z" fill="#B0AAA4" stroke={LN} strokeWidth={2.5} /><circle cy={-67} r={6} fill="#B0AAA4" stroke={LN} strokeWidth={2.5} /><circle cx={-5} cy={-46} r={1.8} fill={LN} /><circle cx={5} cy={-46} r={1.8} fill={LN} /><ellipse cx={Math.sin(f / 5 + i) * 1.5} cy={-14} rx={6} ry={9} fill={DA_ME} stroke={LN} strokeWidth={2.4} /></g>}
      <path d="M70 226 Q66 150 86 124 Q104 104 122 124 Q142 150 138 226 Q104 238 70 226Z" fill="#F6FAFC" stroke={LN} strokeWidth={4} /><path d="M74 212 Q104 226 134 212" stroke="#6FA0BC" strokeWidth={3} fill="none" />
      {[16, 166].map((x) => <g key={x}><rect x={x - 4} y={206} width={8} height={40} fill="#F6F2E6" stroke={LN} strokeWidth={2} /><path d={`M${x} 204 q-7 -8 0 -20 q7 12 0 20`} fill="#FFB040" /></g>)}
    </g>
  );
};
export const TEN20 = ["Nguyễn Văn Thịnh", "Trần Thị Lành", "Lê Văn Đạo", "Phạm Thị Nhàn", "Hoàng Văn Sáu", "Vũ Thị Mơ", "Đỗ Văn Tạo", "Bùi Thị Hợi", "Ngô Văn Quý", "Đặng Thị Xoan", "Mai Văn Bền", "Trịnh Thị Gái", "Lưu Văn Chắt", "Hà Thị Bưởi", "Tống Văn Khoa", "Cao Thị Dần", "Lại Văn Hưởng", "Đinh Thị Tý", "Phan Văn Mười", "Bùi Thị Lụa"];
const Luoi: React.FC<{ ba?: boolean }> = ({ ba }) => {
  const f = useCurrentFrame();
  return <g><Nen0 kieu={ba ? "chan" : "go"} />{Array.from({ length: 20 }).map((_, i) => { const x = 60 + (i % 4) * 248, y = 190 + Math.floor(i / 4) * 296, m = ba ? 1 : interpolate(f, [4 + i * 3.4, 10 + i * 3.4], [0, 1], clamp); return <g key={i} transform={`translate(${x + 90} ${y + 130}) scale(${0.6 + m * 0.4}) translate(-90 -130)`} opacity={m}><rect x={-12} y={-14} width={228} height={286} rx={20} fill="#1C1F2A" stroke={LN} strokeWidth={6} /><svg x={2} y={0} width={200} height={258} viewBox="0 0 180 232" preserveAspectRatio="xMidYMin slice"><Mini ba={ba} i={i} /></svg><rect x={2} y={224} width={200} height={34} fill="#0E1420" opacity={0.88} /><T x={102} y={248} s={20} a="middle" w={180}>{TEN20[i]}</T></g>; })}</g>;
};
const HAI: [number, number, number, number] = [30, 470, 760, 1290];
const Vong: React.FC<{ x: number; y: number; rx: number; ry: number; c?: string }> = ({ x, y, rx, ry, c = "#FFE27A" }) => { const f = useCurrentFrame(); return <ellipse cx={x} cy={y} rx={rx + Math.sin(f / 7) * 5} ry={ry + Math.sin(f / 7) * 5} fill="none" stroke={c} strokeWidth={9} strokeDasharray="34 16" strokeDashoffset={-f} opacity={0.9} />; };
const Khung: React.FC<{ dau: string; phu?: string; children: React.ReactNode; nen?: string }> = ({ dau, phu, children, nen = "#EAF0F4" }) => <g><rect width={W} height={H} fill={nen} /><rect width={W} height={220} fill="#2F7E96" /><circle cx={120} cy={130} r={54} fill="#F6FAFC" stroke={LN} strokeWidth={5} /><path d="M94 162 Q92 96 120 88 Q148 96 146 162Z" fill="#CFE0EA" stroke={LN} strokeWidth={4} /><T x={200} y={122} s={54} dam={900}>{dau}</T><T x={200} y={176} s={34} c="#CDEBF2">{phu ?? "đang hoạt động"}</T>{children}</g>;
const Bong: React.FC<{ y: number; h: number; phai?: boolean; w?: number; dong: string[]; mo?: number; c?: string }> = ({ y, h, phai, w = 720, dong, mo = 1, c }) => <g opacity={mo}><rect x={phai ? W - 60 - w : 60} y={y} width={w} height={h} rx={36} fill={c ?? (phai ? "#BFE6EE" : "#FFFFFF")} stroke="#B4C4CE" strokeWidth={4} />{dong.map((t, i) => <T key={i} x={(phai ? W - 60 - w : 60) + 40} y={y + 68 + i * 62} s={46} c="#1E2A38">{t}</T>)}</g>;

export const MayCanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const hien = (a: number) => interpolate(f, [a, a + 8], [0, 1], clamp);
  if (has("luoi")) return <Luoi ba={has("ba")} />;
  if (has("bia")) return <g><Nen0 /><g transform="translate(0 130)"><May x={540} y={640} w={1000} r={-2} vb={[20, 540, 700, 860]}><Phim v="ba" /></May><Vong x={330} y={650} rx={250} ry={310} /></g></g>;
  if (has("goc")) // cận góc hàng đầu trong máy; "ba" = máy Hoài, không có = máy Thu
    return <g><Nen0 /><May x={540} y={870} w={has("gan") ? 920 : 880} r={has("ba") ? -2 : 2} vo={has("ba") ? "#1C1F2A" : "#C84A78"} tay={has("ba") ? DA_HOAI : DA_THU} vb={has("gan") ? [40, 690, 440, 700] : [20, 560, 600, 1080]}><Phim v={has("ba") ? "ba" : ""} /></May>{!has("ba") && <Vong x={has("gan") ? 540 : 440} y={has("gan") ? 890 : 810} rx={has("gan") ? 410 : 290} ry={has("gan") ? 190 : 130} />}</g>;
  if (has("hai")) {
    const nen = has("tat") ? "tat" : has("daTat") ? "daTat" : "";
    const vb: [number, number, number, number] = has("canNen") ? [0, 1120, 460, 780] : HAI;
    return <g><Nen0 kieu="ban" /><Quang x={540} y={860} r={760} k={0.5} c="#9AD8F0" />
      <May x={282} y={880} w={450} r={-2} vb={vb}><Phim v={`${has("ba") ? "ba" : ""} ${has("baMo") ? "baMo" : ""} ${nen}`} /></May><May x={798} y={880} w={450} r={2} vo="#C84A78" vb={vb}><Phim v={nen} /></May>
      {[["Bùi Thị Lụa", 282, "#1C1F2A"], ["Đinh Văn Phúc", 798, "#C84A78"]].map(([t, x, c]) => <g key={x as number}><rect x={(x as number) - 226} y={392} width={452} height={84} rx={18} fill={c as string} stroke={LN} strokeWidth={6} /><T x={(x as number)} y={430} s={26} a="middle" c="#CDE4EE">cầu cho</T><T x={x as number} y={464} s={34} a="middle" dam={900}>{t}</T></g>)}
      {has("vong") && <g><Vong x={196} y={820} rx={160} ry={170} /><Vong x={714} y={900} rx={150} ry={80} c="#BFE8F4" /></g>}
    </g>;
  }
  if (has("baThang")) return <g><Nen0 />{[0, 1, 2].map((i) => <g key={i} opacity={hien(i * 22)}><May x={[300, 790, 540][i]} y={[540, 700, 1230][i]} w={[430, 430, 470][i]} r={[-6, 5, -2][i]} vb={[30, 640, 480, 620]}><Phim v="ba" /></May><g transform={`translate(${[300, 790, 540][i]} ${[224, 384, 890][i]})`}><rect x={-120} y={-44} width={240} height={74} rx={16} fill="#E8506A" stroke={LN} strokeWidth={6} /><T x={0} y={12} s={46} a="middle" dam={900}>{`LẦN ${i + 1}`}</T></g></g>)}</g>;
  if (has("phim")) return <g><Nen0 /><May x={540} y={850} w={820} r={-1.5} tay={DA_HOAI} vb={[0, 0, 1080, 1900]}><Phim v={has("ba") ? "ba" : ""} ten="Bùi Thị Lụa" /></May></g>;
  if (has("tho")) return <g><Nen0 kieu="go" /><May x={540} y={840} w={860} r={2} tay={DA_LAM} vb={[0, 0, 1080, 1760]}><rect width={W} height={H} fill="#A8C4D4" /><path d="M0 0 H1080 V300 L0 380Z" fill="#5E7E90" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 260} 0 V1200`} stroke="#3E5A6A" strokeWidth={34} />)}<path d="M0 620 H1080 V700 H0Z M0 980 H1080 V1050 H0Z" fill="#E8963A" stroke={LN} strokeWidth={6} />{Array.from({ length: 16 }).map((_, i) => { const u = ((f * 3 + i * 23) % 60) / 60, a = i * 0.7; return <circle key={i} cx={880 + Math.cos(a) * u * 190} cy={760 + Math.sin(a) * u * 130 + u * u * 120} r={8 * (1 - u)} fill="#FFE080" />; })}<Ng who="tho" x={500} y={2400} size={2100} e={has("khoc") ? "cry" : "sad"} seed={2} talk={!has("khoc")} /><rect x={760} y={60} width={270} height={400} rx={24} fill="#DCE8EE" stroke="#FFFFFF" strokeWidth={9} /><svg x={766} y={66} width={258} height={388} viewBox="0 0 258 388"><rect width={258} height={388} fill="#C8DEDC" /><path d="M20 40 V250 M20 60 h40 v50 h-20Z" stroke="#7E98A0" strokeWidth={8} fill="#EAF6FA" /><Ng who="boTho" x={150} y={520} size={440} e="sad" /><path d="M0 290 Q130 240 258 290 V388 H0Z" fill="#F4F8FA" stroke={LN} strokeWidth={5} /></svg><rect x={762} y={462} width={266} height={66} rx={14} fill="#1C2433" stroke={LN} strokeWidth={5} /><T x={895} y={510} s={38} a="middle" dam={900}>Bố, viện tỉnh</T><circle cx={540} cy={1640} r={70} fill="#E8402E" stroke={LN} strokeWidth={6} /><path d="M506 1650 q34 -30 68 0" stroke="#FFF" strokeWidth={16} fill="none" strokeLinecap="round" /></May></g>;
  if (has("tin")) {
    const ds: [string, string, string][] = [["Nhật Bản", "Cậu ơi hầu giúp mẹ cháu với", "#D8402E"], ["Hàn Quốc", "Bố em mổ tuần sau cậu ạ", "#3E6EB8"], ["Đài Loan", "Em không về được, nhờ cậu", "#2E8A6A"], ["Nga", "Cầu cho hai cụ khỏe", "#6A4EA8"], ["Đức", "Cậu nhận giúp chị một vấn", "#D8A02E"], ["Nhật Bản", "Bao giờ cậu hầu được ạ?", "#D8402E"], ["Ma-lai-xi-a", "Mẹ em yếu lắm rồi", "#C8508A"]];
    const rung = Math.sin(f * 1.9) * (Math.floor(f / 16) % 2 ? 6 : 0);
    return <g><Nen0 kieu="go" /><g transform={`translate(${rung} 0)`}><May x={540} y={850} w={860} vb={[0, 0, 1080, 1780]}><rect width={W} height={H} fill="#1E3A4E" /><path d="M0 1300 Q300 1100 560 1260 T1080 1180 V1920 H0Z" fill="#2E5A6A" /><T x={540} y={170} s={120} a="middle" dam={900}>21:36</T>{ds.map(([a, b, c], i) => { const m = hien(4 + i * 13); return <g key={i} opacity={m} transform={`translate(0 ${(1 - m) * -60})`}><rect x={40} y={240 + i * 212} width={1000} height={190} rx={40} fill="#F6F8FA" stroke={LN} strokeWidth={5} /><circle cx={140} cy={335 + i * 212} r={58} fill={c} stroke={LN} strokeWidth={5} /><T x={140} y={352 + i * 212} s={50} a="middle" dam={900}>{a[0]}</T><T x={230} y={316 + i * 212} s={44} c="#3E6A7E" dam={900}>{a}</T><T x={230} y={382 + i * 212} s={48} c="#1E2A38">{b}</T></g>; })}</May></g></g>;
  }
  if (has("gui")) return <g><Nen0 /><May x={540} y={850} w={860} r={-2} tay={DA_HOAI} vb={[0, 0, 1080, 1760]}><Khung dau="Cậu Lâm · đền bến sông"><Bong y={290} h={230} phai dong={["Cậu ơi, mẹ em mới mất.", "Em ở Đài Loan không về được.", "Cậu hầu cho mẹ em một vấn."]} w={820} /><Bong y={570} h={110} dong={["Được chị ạ. Một vấn năm triệu."]} w={780} mo={hien(26)} /><g opacity={hien(66)}><rect x={210} y={760} width={810} height={440} rx={40} fill="#FFFFFF" stroke="#3EA87A" strokeWidth={10} /><circle cx={615} cy={860} r={60} fill="#3EA87A" /><path d="M586 862 l20 22 l40 -46" stroke="#FFF" strokeWidth={14} fill="none" strokeLinecap="round" /><T x={615} y={990} s={46} c="#4A5A68" a="middle">Đã chuyển</T><T x={615} y={1080} s={84} c="#1E2A38" a="middle" dam={900}>5.000.000đ</T><T x={615} y={1150} s={40} c="#4A5A68" a="middle">Hầu cho: Bùi Thị Lụa</T></g></Khung></May></g>;
  if (has("chuyen")) return <g><Nen0 /><g transform="translate(540 330)"><rect x={-330} y={-170} width={660} height={400} rx={18} fill="#FFFDF4" stroke={LN} strokeWidth={8} /><rect x={-330} y={-170} width={660} height={96} fill="#E8506A" stroke={LN} strokeWidth={8} /><T x={0} y={-104} s={58} a="middle" dam={900}>{`THÁNG ${f < 50 ? "HAI" : f < 100 ? "BA" : "TƯ"}`}</T>{Array.from({ length: 28 }).map((_, i) => <g key={i}><rect x={-296 + (i % 7) * 86} y={-54 + Math.floor(i / 7) * 66} width={74} height={54} rx={8} fill={i === 11 ? "#F6D048" : "#F0EADC"} /><T x={-259 + (i % 7) * 86} y={-15 + Math.floor(i / 7) * 66} s={32} c={LN} a="middle">{i + 1}</T></g>)}{[-200, 0, 200].map((x) => <rect key={x} x={x - 10} y={-200} width={20} height={56} rx={10} fill="#8A94A0" stroke={LN} strokeWidth={5} />)}</g>{[0, 1, 2].map((i) => { const m = hien([4, 50, 100][i]); return <g key={i} opacity={m} transform={`translate(${540 + [-30, 34, -10][i]} ${830 + i * 270 + (1 - m) * 90}) rotate(${[-4, 3, -2][i]})`}><rect x={-370} y={-112} width={740} height={226} rx={30} fill="#FFFFFF" stroke={LN} strokeWidth={7} /><circle cx={-280} cy={0} r={52} fill="#3EA87A" stroke={LN} strokeWidth={5} /><path d="M-304 2 l18 20 l34 -40" stroke="#FFF" strokeWidth={12} fill="none" strokeLinecap="round" /><T x={-196} y={-26} s={42} c="#4A5A68">Đã chuyển cậu Lâm</T><T x={-196} y={58} s={78} c="#1E2A38" dam={900}>5.000.000đ</T></g>; })}</g>;
  if (has("tang")) { // hình đứng, vòng chờ quay
    return <g><Nen0 /><May x={540} y={850} w={860} r={-2} tay={DA_HOAI} vb={[0, 0, 1080, 1740]}><rect width={W} height={H} fill="#A8B4B0" /><path d="M0 520 Q240 420 520 500 T1080 470 V1000 H0Z" fill="#7E9684" /><path d="M0 760 H1080 V1920 H0Z" fill="#9A9078" /><path d="M420 760 Q470 1100 260 1920 H900 Q700 1100 560 760Z" fill="#C4B490" />{[[180, 640], [860, 610], [980, 690]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q-10 -180 0 -260 q-90 -20 -110 60 q50 -50 110 -40 q60 -60 120 10 q-60 -20 -110 30`} fill="#5E7E5A" stroke="#4A6450" strokeWidth={6} />)}
      {[[520, 900, 330], [430, 1010, 400], [620, 1040, 410], [360, 1190, 500], [560, 1240, 520], [740, 1230, 510]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s / 500})`}><path d="M-80 0 Q-96 -190 -50 -262 H50 Q96 -190 80 0Z" fill="#F4F4F0" stroke={LN} strokeWidth={8} /><circle cy={-320} r={66} fill="#2A2228" stroke={LN} strokeWidth={8} /><path d="M-68 -340 Q0 -372 68 -340 V-308 Q0 -338 -68 -308Z M-10 -316 L-24 -150 H18 L10 -316Z" fill="#FFFFFF" stroke={LN} strokeWidth={6} /></g>)}<path d="M330 900 V560 M330 566 Q400 540 460 580 Q400 620 330 640Z" stroke={LN} strokeWidth={9} fill="#F4F4F0" />
      {[140, 420, 700, 980, 1260].map((y, i) => <rect key={y} x={i % 2 ? 0 : 200} y={y} width={880} height={36} fill="#DCE6E4" opacity={0.55} />)}<rect width={W} height={H} fill="#1A2430" opacity={0.34} /><circle cx={540} cy={800} r={96} fill="none" stroke="#FFFFFF" strokeOpacity={0.3} strokeWidth={22} /><path d="M540 704 a96 96 0 0 1 96 96" stroke="#FFFFFF" strokeWidth={22} fill="none" strokeLinecap="round" transform={`rotate(${f * 9} 540 800)`} /><T x={540} y={1010} s={62} a="middle" dam={900}>Mạng yếu, đang kết nối lại</T></May></g>;
  }
  if (has("anhMe")) return <g><Nen0 kieu="go" /><May x={540} y={840} w={850} r={-2} tay={DA_HOAI} vb={[0, 0, 1080, 1700]}><rect width={W} height={H} fill="#2A2028" /><rect x={110} y={150} width={860} height={1150} fill="#4A2418" stroke="#E9B949" strokeWidth={14} /><rect x={170} y={210} width={740} height={1030} fill="#BFD4D8" stroke={LN} strokeWidth={7} /><svg x={174} y={214} width={732} height={1022} viewBox="174 214 732 1022"><path d="M174 900 Q540 760 906 900 V1240 H174Z" fill="#9AB8B4" /><Ng who="me" x={540} y={2350} size={2200} e="happy" /></svg><path d="M170 210 L420 210 L170 700Z" fill="#FFF" opacity={0.16} /><g transform="translate(540 1440)"><path d="M-70 60 Q-86 -10 -56 -24 H56 Q86 -10 70 60Z" fill="#F4F6F6" stroke={LN} strokeWidth={7} />{[-18, 0, 18].map((a) => <g key={a}><path d={`M${a} -24 L${a * 1.6} -110`} stroke="#B8322C" strokeWidth={7} /><circle cx={a * 1.6} cy={-114} r={7} fill="#FF9A40" /></g>)}</g></May></g>;
  return <Nen0 />;
};

/** hai cô chụm đầu, hai máy giơ về phía người xem. noiHoai / noiThu = đang nói; motThu = chỉ Thu */
export const SoMay: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const mot = has("motThu"), vb: [number, number, number, number] = [30, 640, 560, 700];
  const chi = Math.sin(f / 8) * 8;
  return (
    <g>
      <rect width={W} height={H} fill="#141C34" />{[0, 1].map((k) => <g key={k} opacity={0.7}><rect x={k ? 760 : -40} y={120} width={360} height={900} fill="#22305A" stroke={LN} strokeWidth={7} /><path d={`M${k ? 760 : -40} 420 h360 M${k ? 760 : -40} 460 h360`} stroke="#4E62A0" strokeWidth={12} /></g>)}<rect x={350} y={190} width={380} height={420} fill="#0C1830" stroke="#4E62A0" strokeWidth={12} />{Array.from({ length: 24 }).map((_, i) => <rect key={i} x={372 + (i % 6) * 58} y={300 + Math.floor(i / 6) * 74} width={30} height={40} fill={(i * 7) % 5 < 2 ? "#FFD27A" : "#1E3258"} />)}
      <Quang x={540} y={1000} r={760} k={0.75} c="#9AD8F0" />
      {!mot && <Ng who="hoai" x={300} y={1700} size={1300} e={has("noiHoai") ? "surprised" : "sad"} seed={1} talk={has("noiHoai")} />}
      <Ng who="thu" x={mot ? 540 : 780} y={mot ? 1900 : 1700} size={mot ? 1600 : 1300} e="surprised" seed={4} talk={has("noiThu")} />
      {!mot && <May x={286} y={1270} w={440} r={-4} tay={DA_HOAI} vb={vb}><Phim v="ba" /></May>}
      <May x={mot ? 540 : 794} y={mot ? 1310 : 1270} w={mot ? 580 : 440} r={mot ? 0 : 4} vo="#C84A78" tay={DA_THU} vb={vb}><Phim /></May>
      {!mot && <g><Vong x={244} y={1200} rx={134} ry={160} /><TayChi x={350 + chi} y={1330 + chi} r={-36} s={0.62} da={DA_HOAI} ao="#5F8E88" /></g>}
      {mot && <Vong x={450} y={1330} rx={180} ry={86} c="#BFE8F4" />}
    </g>
  );
};

/** MÁY TÍNH của cậu Lâm, cận màn hình */
export const Man: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const thanh = (y: number, c: string, n = 40, k = 1) => Array.from({ length: n }).map((_, i) => { const h = (12 + Math.abs(Math.sin(i * 1.7) * 46 + Math.sin(i * 0.6) * 30)) * k; return <rect key={i} x={70 + i * 23.4} y={y - h / 2} width={13} height={h} rx={5} fill={c} />; });
  const nhan = Math.floor(f / 24) % 20;
  const xoa = interpolate(f, [40, 90], [1, 0], clamp);
  const goc = has("goc"), gan = has("gan");
  return (
    <g>
      <rect width={W} height={H} fill="#2A1E22" /><Quang x={540} y={760} r={900} k={0.6} c="#7EC8E8" />
      <rect x={14} y={150} width={1052} height={1130} rx={36} fill="#3A3F4C" stroke={LN} strokeWidth={9} /><rect x={50} y={190} width={980} height={1040} fill="#141A26" stroke={LN} strokeWidth={6} />
      <svg x={53} y={193} width={974} height={1034} viewBox="0 0 974 1034">
        <rect width={974} height={1034} fill="#1C2634" /><rect width={974} height={74} fill="#2E3E52" /><circle cx={40} cy={37} r={13} fill="#E8604E" /><circle cx={78} cy={37} r={13} fill="#F0C040" /><circle cx={116} cy={37} r={13} fill="#5EC07A" />
        <T x={487} y={52} s={36} a="middle" c="#CDDCE8">{goc ? "canh hầu · bản gốc" : has("xoa") ? "canh hầu · 20 bản" : "canh hầu đẹp nhất"}</T>
        {(goc || has("phu")) && <svg x={gan ? 0 : 200} y={74} width={gan ? 974 : 574} height={960} viewBox={gan ? "20 620 700 690" : "0 120 1080 1806"} preserveAspectRatio="xMidYMid slice"><Phim v="" /></svg>}
        {(has("copy") || has("ghep")) && <g><svg x={30} y={104} width={400} height={520} viewBox="60 700 1010 1000" preserveAspectRatio="xMidYMid slice"><Phim /></svg><rect x={460} y={104} width={484} height={520} rx={18} fill="#26344A" /><T x={490} y={164} s={38} c="#9FC4D8">Tên trong sớ</T>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={484} y={188 + i * 70} width={436} height={58} rx={10} fill={i === Math.min(5, Math.floor(f / 28)) ? "#3E9AB8" : "#1C2634"} /><T x={506} y={230 + i * 70} s={36}>{TEN20[i + (has("ghep") ? 6 : 0)]}</T></g>)}</g>}
        {has("copy") && <g><rect x={280} y={600} width={460} height={390} rx={18} fill="#F4F6F8" stroke={LN} strokeWidth={6} />{["Mở phim", "Sao chép", "Đổi tên", "Gửi đi"].map((t, i) => <g key={t}>{i === 1 && <rect x={286} y={696} width={448} height={92} fill="#3E9AB8" />}<T x={330} y={668 + i * 94} s={52} c={i === 1 ? "#FFFFFF" : "#1E2A38"} dam={i === 1 ? 900 : 700}>{t}</T></g>)}</g>}
        {has("ghep") && <g><rect x={20} y={654} width={934} height={170} rx={14} fill="#26344A" /><rect x={20} y={840} width={934} height={170} rx={14} fill="#26344A" />{thanh(745, "#5EC0A0")}<rect x={360} y={850} width={250} height={150} rx={14} fill="#E8963A" stroke="#FFE0A0" strokeWidth={6} />{thanh(925, "#FFFFFF", 40, 0.8).filter((_, i) => i > 12 && i < 23)}<path d={`M${40 + ((f * 5) % 890)} 644 V1020`} stroke="#FF5A4A" strokeWidth={7} /></g>}
        {has("xoa") && <g>{Array.from({ length: 20 }).map((_, i) => { const m = interpolate(f, [54 + (i % 7) * 7, 66 + (i % 7) * 7], [1, 0], clamp); return <g key={i} transform={`translate(${36 + (i % 5) * 186} ${100 + Math.floor(i / 5) * 200})`} opacity={m}><svg width={164} height={150} viewBox="0 30 180 165"><Mini i={i} /></svg><T x={82} y={180} s={22} a="middle" c="#CDDCE8" w={156}>{TEN20[i]}</T></g>; })}<g opacity={xoa}><rect x={167} y={360} width={640} height={320} rx={26} fill="#F4F6F8" stroke={LN} strokeWidth={7} /><T x={487} y={460} s={50} a="middle" c="#1E2A38" dam={900}>Xóa hẳn canh hầu này?</T><rect x={327} y={530} width={320} height={104} rx={20} fill="#D8402E" stroke={LN} strokeWidth={6} /><T x={487} y={602} s={56} a="middle" dam={900}>XÓA</T></g></g>}
        {has("mi") && <g><rect x={24} y={96} width={926} height={920} rx={16} fill="#26344A" />{TEN20.map((t, i) => <g key={t} transform={`translate(${50 + (i % 2) * 452} ${120 + Math.floor(i / 2) * 88})`}><rect width={430} height={74} rx={10} fill={i === 19 ? "#E8963A" : "#1C2634"} /><T x={66} y={50} s={34}>{t}</T><path d="M18 38 l12 13 l22 -26" stroke={i === 19 ? "#FFF" : "#5EC07A"} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}</g>}
      </svg>
      {/* bàn phím, bàn */}
      <path d={`M-20 1300 H1100 V${H + 20} H-20Z`} fill="#6A4030" stroke={LN} strokeWidth={6} /><path d="M30 1286 H1050 L1090 1600 H-10Z" fill="#565C6A" stroke={LN} strokeWidth={8} />{[0, 1, 2, 3].map((r) => Array.from({ length: 12 }).map((_, i) => <rect key={`${r}-${i}`} x={64 - r * 9 + i * (80 + r * 1.6)} y={1312 + r * 56} width={66} height={44} rx={8} fill="#22262F" stroke={LN} strokeWidth={3} />))}
      {has("copy") && <TayChi x={560} y={960 + Math.max(0, Math.sin(f / 10)) * 16} r={-14} s={0.95} da={DA_LAM} ao="#4E5E86" />}
      {has("xoa") && <TayChi x={560} y={interpolate(f, [0, 40, 60], [900, 806, 900], clamp)} r={-14} s={0.95} da={DA_LAM} ao="#4E5E86" />}
      {has("mi") && <g transform="translate(620 1700)"><ellipse cy={60} rx={260} ry={50} fill="#000" opacity={0.3} /><path d="M-230 -70 Q-210 110 -100 130 H100 Q210 110 230 -70Z" fill="#E8503E" stroke={LN} strokeWidth={8} /><path d="M-214 0 Q0 60 214 0" stroke="#FFF" strokeWidth={16} fill="none" /><ellipse cy={-70} rx={230} ry={64} fill="#F0C070" stroke={LN} strokeWidth={8} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M-190 ${-96 + i * 6} q48 ${i % 2 ? 30 : -26} 96 0 t96 0 t96 0 t88 0`} stroke="#FFE6A0" strokeWidth={9} fill="none" />)}<ellipse cx={70} cy={-84} rx={50} ry={26} fill="#FFF" stroke={LN} strokeWidth={5} /><circle cx={70} cy={-86} r={17} fill="#F6A830" />{[0, 1, 2].map((i) => <path key={i} d={`M${-80 + i * 80} -140 q${Math.sin(f / 10 + i) * 30} -60 0 -120 t${Math.sin(f / 14 + i) * 20} -90`} stroke="#FFF" strokeWidth={14} fill="none" opacity={0.35} strokeLinecap="round" />)}<g transform={`translate(0 ${Math.sin(f / 9) * 12})`}><path d="M-60 -90 L150 -420 M-20 -84 L196 -400" stroke={LN} strokeWidth={24} strokeLinecap="round" /><path d="M-60 -90 L150 -420 M-20 -84 L196 -400" stroke="#C8843E" strokeWidth={13} strokeLinecap="round" /></g></g>}
    </g>
  );
};
