import React from "react";
import { useCurrentFrame } from "remotion";
import { Chu, Quang, R, r01 } from "./ToSoChung";
import { L, len, useUid, vach } from "./DatGiaNguoi";

/* Đồ vật dùng chung tập "Điện nhận đặt giá trước". Gốc tọa độ ghi ở từng món.
 * BẢNG THỰC ĐƠN mica trắng viền đỏ: "THỰC ĐƠN GIÁ THÁNH · ĐIỆN PHÚC CƯỜNG", ba dòng giá (giống nhau mọi cảnh).
 * PHONG BÌ LỄ: phong bì trắng ngà dày, chữ mực xanh "Lễ khách Hương · Kiến An".
 * ĐIẾU THUỐC dâng ban Ông: cắm đứng trong chén cát men lam trên ban. HỘP SẮT tiền học: hộp bánh quy tròn sơn đỏ, hoa văn trắng (không chữ, không nhãn).
 * Giao diện điện thoại tự vẽ, không logo. */
export const FONT = "Be Vietnam Pro, sans-serif";
export const DO_LED = "#FF2E5A", HONG = "#FF6FA8";

/* ---------- phong bì ---------- */
/** gốc = tâm, rộng 300 (s = 1). chu: có chữ khách Kiến An */
export const PhongBi: React.FC<{ x: number; y: number; s?: number; r?: number; chu?: boolean }> = ({ x, y, s = 1, r = 0, chu = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-150 -86 H150 V96 H-150Z" fill="#D8CDB4" stroke={L} strokeWidth={7} transform="translate(8 10)" />
    <path d="M-150 -90 H150 V90 H-150Z" fill="#F4ECD8" stroke={L} strokeWidth={7} />
    <path d="M-150 -90 L0 6 L150 -90" fill="none" stroke="#C8BC9E" strokeWidth={5} />
    {chu && <g><text x={0} y={34} fontFamily={FONT} fontSize={30} fontWeight={600} fill="#1E3A8A" textAnchor="middle" fontStyle="italic">Lễ khách Hương</text><text x={0} y={70} fontFamily={FONT} fontSize={28} fontWeight={600} fill="#1E3A8A" textAnchor="middle" fontStyle="italic">Kiến An</text></g>}
  </g>
);

/* ---------- điếu thuốc trên ban ---------- */
/** gốc = đáy chén cát; s = 1: điếu cao ~200. kieu: tat (tắt ngấm, khói đứt) · chay (cháy đỏ, tàn dài không rơi, k = phần đã cháy 0..1) */
export const DieuThuoc: React.FC<{ x: number; y: number; s?: number; kieu: "tat" | "chay"; k?: number; tatLuc?: number }> = ({ x, y, s = 1, kieu, k = 0.3, tatLuc = 20 }) => {
  const f = useCurrentFrame(), id = useUid(), top = -230, loc = -60, chay = kieu === "chay", dau = chay ? top + (loc - top) * k : top + 14;
  const khoi = chay ? 1 : len(f, tatLuc, tatLuc + 18, 1, 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#E8EEF4" /><stop offset="1" stopColor="#3E6AAE" /></linearGradient></defs>
      {/* chén cát */}<path d="M-70 -50 H70 L56 20 Q0 34 -56 20Z" fill="#E8EEF4" stroke={L} strokeWidth={7} /><path d="M-62 -20 H62" stroke="#3E6AAE" strokeWidth={8} /><ellipse cy={-50} rx={70} ry={14} fill="#CFC2A0" stroke={L} strokeWidth={6} />
      {/* thân thuốc trắng, đầu lọc vàng cam */}<rect x={-11} y={loc} width={22} height={-loc - 46} fill="#E0A050" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <circle key={i} cx={-4 + (i % 2) * 8} cy={loc + 14 + i * 6} r={1.6} fill="#A86A2A" />)}
      {dau < loc - 2 && <rect x={-11} y={dau} width={22} height={loc - dau} fill="#F6F4EE" stroke={L} strokeWidth={5} />}
      {chay ? <g>
        {/* tàn dài xám, không rơi */}<rect x={-12} y={top} width={24} height={dau - top} rx={6} fill="#A8A4A0" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M-12 ${top + 10 + i * ((dau - top - 10) / 6)} h24`} stroke="#7A7672" strokeWidth={2} />)}
        <Quang x={0} y={dau} r={120} k={0.9 + 0.1 * Math.sin(f / 3)} c="#FF5A20" /><ellipse cy={dau} rx={13} ry={9} fill="#FF4A1A" /><ellipse cy={dau - 2} rx={7} ry={4} fill="#FFE08A" opacity={0.6 + 0.4 * Math.sin(f / 2)} />
      </g> : <g><rect x={-11} y={top + 10} width={22} height={6} fill="#5A5654" /><ellipse cy={top + 8} rx={11} ry={5} fill={f < tatLuc ? "#FF4A1A" : "#6A6460"} stroke={L} strokeWidth={3} /></g>}
      {/* khói */}<g fill="none" stroke="#EEF2F6" strokeLinecap="round" opacity={0.55 * khoi}>{[0, 1].map((i) => <path key={i} d={`M0 ${(chay ? dau : top) - 10} q${18 + Math.sin(f / 9 + i) * 10} -60 0 -120 t${Math.sin(f / 7 + i) * 14} -130`} strokeWidth={9 - i * 3} strokeDasharray={chay ? undefined : `${60 * khoi} 400`} />)}</g>
    </g>
  );
};

/* ---------- bảng thực đơn mica ---------- */
const GIA: [string, string][] = [["Cô Chín", "3.000.000đ"], ["Ông Mười", "4.000.000đ"], ["Ông Hoàng Bảy", "5.000.000đ"]];
/** gốc = tâm, rộng 620 (s = 1). be: bẻ đôi (0..1 = độ gập), nghieng: rơi lệch */
export const BangThucDon: React.FC<{ x: number; y: number; s?: number; r?: number; be?: number; sang?: boolean }> = ({ x, y, s = 1, r = 0, be = 0, sang = true }) => {
  const f = useCurrentFrame(), noi = (
    <g>
      <rect x={-310} y={-400} width={620} height={800} rx={26} fill="#FBFAF6" stroke={L} strokeWidth={9} />
      <rect x={-290} y={-380} width={580} height={150} rx={14} fill="#C8202E" />
      <Chu x={0} y={-318} s={48} c="#FFF6E0" a="middle" b={900} w={520}>THỰC ĐƠN GIÁ THÁNH</Chu>
      <Chu x={0} y={-258} s={34} c="#FFD86A" a="middle" b={800}>ĐIỆN PHÚC CƯỜNG</Chu>
      {GIA.map(([a, b], i) => <g key={a} transform={`translate(0 ${-130 + i * 120})`}>{i === 2 && <rect x={-292} y={-62} width={584} height={96} rx={12} fill="#FFE6A8" />}<Chu x={-270} y={0} s={i === 2 ? 40 : 42} c="#2A1E22" b={800} w={i === 2 ? 272 : undefined}>{a}</Chu><Chu x={270} y={0} s={i === 2 ? 44 : 42} c="#C8202E" a="end" b={900} w={i === 2 ? 236 : undefined}>{b}</Chu><path d="M-270 22 H270" stroke="#C8BCB0" strokeWidth={3} strokeDasharray="6 10" /></g>)}
      <Chu x={0} y={250} s={30} c="#5A4A4E" a="middle" b={600}>Chuyển khoản trước 3 ngày</Chu>
      <Chu x={0} y={296} s={30} c="#5A4A4E" a="middle" b={600}>Gửi sớ qua tin nhắn</Chu>
      <rect x={-200} y={322} width={400} height={50} rx={25} fill="#1B7A96" /><Chu x={0} y={358} s={28} c="#FFF" a="middle" b={800}>XEM TRỰC TIẾP MỖI TỐI</Chu>
      {sang && <path d={`M${-260 + ((f * 4) % 700)} -400 l120 0 l-240 800 l-120 0Z`} fill="#FFF" opacity={0.25} />}
    </g>
  );
  if (!be) return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{noi}</g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <g transform={`rotate(${-be * 24} 0 0) translate(${-be * 30} 0)`}><clipPath id="datGiaBeA"><path d="M-330 -420 H330 V-20 L180 10 L60 -30 L-80 20 L-200 -10 L-330 10Z" /></clipPath><g clipPath="url(#datGiaBeA)">{noi}</g></g>
      <g transform={`rotate(${be * 28} 0 0) translate(${be * 30} ${be * 40})`}><clipPath id="datGiaBeB"><path d="M-330 420 H330 V-20 L180 10 L60 -30 L-80 20 L-200 -10 L-330 10Z" /></clipPath><g clipPath="url(#datGiaBeB)">{noi}</g></g>
    </g>
  );
};

/* ---------- điện thoại trên giá ba chân, vòng đèn ---------- */
/** gốc = chân giá (mặt sàn), cao ~900 (s = 1); live: chấm đỏ nhấp nháy; vong: có vòng đèn LED quanh máy */
export const GiaQuay: React.FC<{ x: number; y: number; s?: number; live?: boolean; vong?: boolean; lung?: boolean }> = ({ x, y, s = 1, live = true, vong, lung }) => {
  const f = useCurrentFrame(), nhay = Math.floor(f / 15) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 -380 L-170 0 M0 -380 L170 0 M0 -380 L0 10" stroke={L} strokeWidth={16} /><path d="M0 -380 L-170 0 M0 -380 L170 0 M0 -380 L0 10" stroke="#3A3A44" strokeWidth={9} />
      <path d="M0 -380 V-720" stroke={L} strokeWidth={18} /><path d="M0 -380 V-720" stroke="#5A5A66" strokeWidth={10} />
      {vong && <g><Quang x={0} y={-860} r={300} k={0.55} c="#FFF2F8" /><circle cy={-860} r={190} fill="none" stroke={L} strokeWidth={40} /><circle cy={-860} r={190} fill="none" stroke="#FFF6FA" strokeWidth={28} /></g>}
      <g transform="translate(0 -860)"><rect x={-80} y={-150} width={160} height={300} rx={22} fill="#1A1A22" stroke={L} strokeWidth={6} />{!lung ? <g><rect x={-66} y={-134} width={132} height={268} rx={12} fill="#3A2030" /><rect x={-66} y={-134} width={132} height={268} rx={12} fill="#FF6FA8" opacity={0.25} />{live && <g><rect x={-56} y={-124} width={58} height={26} rx={6} fill={nhay ? "#E8203A" : "#9A1426"} /><Chu x={-27} y={-104} s={18} c="#FFF" a="middle" b={900}>LIVE</Chu></g>}</g> : <g><circle cx={-40} cy={-110} r={16} fill="#2A2A36" stroke="#5A5A6A" strokeWidth={4} /><circle cx={-40} cy={-70} r={12} fill="#2A2A36" stroke="#5A5A6A" strokeWidth={4} />{live && <circle cx={50} cy={-118} r={8} fill={nhay ? "#FF3040" : "#6A1420"} />}</g>}</g>
    </g>
  );
};

/* ---------- đàn nguyệt nhỏ gọn (vẽ riêng: cần chéo, thùng tròn) ---------- */
/** gốc = tâm thùng đàn, đường kính thùng 200 (s = 1); r = góc nghiêng cần đàn */
export const DanNguyet: React.FC<{ x: number; y: number; s?: number; r?: number; rung?: boolean }> = ({ x, y, s = 1, r = -40, rung }) => {
  const f = useCurrentFrame(), w = rung ? Math.sin(f * 1.6) * 2 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <rect x={-16} y={-560} width={32} height={480} fill="#5A2E1A" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M-18 ${-520 + i * 52} h36`} stroke="#E8D8B0" strokeWidth={5} />)}
      <path d="M-24 -620 H24 L18 -560 H-18Z" fill="#3A1C10" stroke={L} strokeWidth={5} /><path d="M-24 -604 h-16 M24 -590 h16 M-24 -580 h-16" stroke={L} strokeWidth={8} />
      <circle r={104} fill="#8A4A24" stroke={L} strokeWidth={8} /><circle r={84} fill="#B8703A" stroke="#6A3418" strokeWidth={4} /><path d="M-60 -30 Q0 -70 60 -30" stroke="#E0A060" strokeWidth={6} fill="none" opacity={0.6} />
      <rect x={-34} y={44} width={68} height={16} rx={4} fill="#2A140A" />
      {[-6, 6].map((d) => <path key={d} d={`M${d} -600 Q${d + w} -250 ${d} 52`} stroke="#F4EEDC" strokeWidth={2.4} fill="none" />)}
    </g>
  );
};

/* ---------- hộp sắt tiền học ---------- */
/** gốc = tâm đáy hộp, rộng 360 (s = 1). mo: nắp mở dựng bên cạnh; tien: mức tiền 0..1; doc: dốc nghiêng đổ tiền */
export const HopSat: React.FC<{ x: number; y: number; s?: number; mo?: boolean; tien?: number; doc?: number }> = ({ x, y, s = 1, mo, tien = 0.4, doc = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={10} rx={200} ry={30} fill="#000" opacity={0.25} />
      {mo && <g transform="translate(250 -60) rotate(12)"><ellipse rx={190} ry={60} fill="#B8202A" stroke={L} strokeWidth={7} /><ellipse rx={150} ry={44} fill="none" stroke="#F4EEE4" strokeWidth={5} />{vach(8).map((_, i) => <circle key={i} cx={Math.cos(i * 0.785) * 100} cy={Math.sin(i * 0.785) * 30} r={8} fill="#F4EEE4" />)}<circle r={16} fill="#F4EEE4" /></g>}
      <g transform={`rotate(${doc * 40} 180 0)`}>
        <path d="M-180 -150 V0 Q0 40 180 0 V-150Z" fill="#C8282E" stroke={L} strokeWidth={8} /><path d="M-180 -60 Q0 -20 180 -60" stroke="#F4EEE4" strokeWidth={8} fill="none" /><path d="M-180 -40 Q0 0 180 -40" stroke="#F4EEE4" strokeWidth={3} fill="none" />
        {vach(6).map((_, i) => <circle key={i} cx={-140 + i * 56} cy={-100 + Math.sin(i) * 6} r={9} fill="#F4EEE4" />)}
        <path d="M-150 -100 Q-140 -60 -150 -20" stroke="#FF8A8A" strokeWidth={10} opacity={0.5} fill="none" />
        <ellipse cy={-150} rx={180} ry={50} fill="#7A1218" stroke={L} strokeWidth={8} />
        {mo && tien > 0 && <g>{vach(Math.round(tien * 14)).map((_, i) => <rect key={i} x={-140 + r01(i, 3) * 220} y={-170 - r01(i, 5) * 40 * tien} width={90} height={42} rx={4} fill={i % 3 === 0 ? "#6AA8E0" : i % 3 === 1 ? "#D8B060" : "#E89AA8"} stroke={L} strokeWidth={3} transform={`rotate(${r01(i, 7) * 50 - 25} ${-95 + r01(i, 3) * 220} -150)`} />)}</g>}
      </g>
      {doc > 0 && vach(9).map((_, i) => { const t = ((f / 40 + r01(i, 2)) % 1); return <rect key={i} x={-260 + r01(i, 4) * 160 - t * 80} y={-40 + t * 120} width={90} height={42} rx={4} fill={i % 2 ? "#6AA8E0" : "#D8B060"} stroke={L} strokeWidth={3} transform={`rotate(${t * 90 + i * 20} ${-215 + r01(i, 4) * 160} 0)`} opacity={1 - t * 0.3} />; })}
    </g>
  );
};
/** xấp tiền lẻ trên bàn: gốc = giữa */
export const TienLe: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 10 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{vach(n).map((_, i) => <rect key={i} x={-200 + r01(i, 3) * 300} y={-30 + r01(i, 5) * 60} width={100} height={46} rx={4} fill={i % 3 === 0 ? "#6AA8E0" : i % 3 === 1 ? "#D8B060" : "#E89AA8"} stroke={L} strokeWidth={3} transform={`rotate(${r01(i, 7) * 60 - 30} ${-150 + r01(i, 3) * 300} 0)`} />)}</g>;

/* ---------- quán bánh đa ---------- */
/** nồi nước dùng to trên bếp than tổ ong: gốc = đáy bếp, rộng 360 */
export const NoiNuoc: React.FC<{ x: number; y: number; s?: number; khoi?: boolean }> = ({ x, y, s = 1, khoi = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-120 0 V-150 H120 V0Z" fill="#5A5A60" stroke={L} strokeWidth={7} />{vach(3).map((_, i) => <circle key={i} cx={-60 + i * 60} cy={-75} r={16} fill="#FF6A2A" opacity={0.6 + 0.4 * Math.sin(f / 4 + i)} />)}<Quang x={0} y={-100} r={180} k={0.5} c="#FF8A3A" />
      <path d="M-190 -150 H190 L170 -400 H-170Z" fill="#B8BCC4" stroke={L} strokeWidth={8} /><path d="M-150 -380 Q-160 -250 -150 -170" stroke="#FFF" strokeWidth={14} opacity={0.6} fill="none" />
      <ellipse cy={-400} rx={170} ry={30} fill="#C85A2A" stroke={L} strokeWidth={7} /><ellipse cx={30} cy={-402} rx={60} ry={10} fill="#E88A3A" />{vach(5).map((_, i) => <circle key={i} cx={-100 + i * 50} cy={-400 + (i % 2) * 6} r={8} fill="#F0B040" opacity={0.8} />)}
      {[-1, 1].map((q) => <path key={q} d={`M${q * 190} -330 h${q * 30} v40 h${-q * 30}`} fill="none" stroke={L} strokeWidth={10} />)}
      {khoi && <g fill="none" stroke="#FFF" strokeLinecap="round" opacity={0.4}>{[-80, 0, 80].map((d, i) => <path key={d} d={`M${d} -430 q${20 + Math.sin(f / 10 + i) * 14} -80 0 -160 t${Math.sin(f / 8 + i) * 20} -170`} strokeWidth={22 - i * 4} />)}</g>}
    </g>
  );
};
/** bát bánh đa cua: gốc = tâm miệng bát, rộng 200 */
export const BatBanhDa: React.FC<{ x: number; y: number; s?: number; khoi?: boolean }> = ({ x, y, s = 1, khoi }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-100 0 Q-90 90 0 96 Q90 90 100 0Z" fill="#F4F2EA" stroke={L} strokeWidth={6} /><path d="M-96 24 Q0 50 96 24" stroke="#3E6AAE" strokeWidth={6} fill="none" /><ellipse rx={100} ry={22} fill="#D86A2A" stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${-70 + i * 26} -4 q8 -10 16 0`} stroke="#B84A3A" strokeWidth={6} fill="none" />)}<circle cx={-30} cy={-6} r={12} fill="#E8A040" /><circle cx={34} cy={-2} r={10} fill="#E8A040" /><path d="M40 -12 l20 -20 M50 -6 l26 -14" stroke="#4E9A3A" strokeWidth={7} strokeLinecap="round" />{khoi && <path d={`M-20 -20 q${10 + Math.sin(f / 8) * 8} -50 0 -100`} stroke="#FFF" strokeWidth={10} fill="none" opacity={0.35} strokeLinecap="round" />}</g>; };
/** ống đũa tre + điện thoại dựng vào: gốc = đáy ống, cao ~260. man: màn hình (live = canh hầu đỏ, mai = mái điện quay ngược, up = máy úp) */
export const OngDua: React.FC<{ x: number; y: number; s?: number; man?: "live" | "mai" | "up" | "khong" }> = ({ x, y, s = 1, man = "live" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {man === "up" ? <g><rect x={20} y={-26} width={240} height={26} rx={8} fill="#1A1A22" stroke={L} strokeWidth={5} /></g> : man !== "khong" && <g transform="translate(110 -10) rotate(-8)"><rect x={-80} y={-290} width={160} height={290} rx={18} fill="#1A1A22" stroke={L} strokeWidth={6} /><rect x={-68} y={-278} width={136} height={266} rx={10} fill={man === "mai" ? "#3A1E2A" : "#4A1424"} />
        {man === "live" && <g><Quang x={0} y={-150} r={150} k={0.6} c="#FF4A7A" /><circle cx={0} cy={-190} r={22} fill="#1B7A96" /><path d="M-30 -168 H30 L40 -90 H-40Z" fill="#1B7A96" /><path d="M-60 -60 H60" stroke="#FF6FA8" strokeWidth={6} /><rect x={-60} y={-270} width={44} height={18} rx={4} fill="#E8203A" /><circle cx={40 + Math.sin(f / 5) * 6} cy={-60 - ((f * 2) % 120)} r={7} fill="#FF6FA8" opacity={0.8} /></g>}
        {man === "mai" && <g>{vach(6).map((_, i) => <path key={i} d={`M-68 ${-260 + i * 44} H68`} stroke="#6A3A2A" strokeWidth={10} />)}<circle cx={0} cy={-130} r={26} fill="#FF2E5A" opacity={0.7} /><Quang x={0} y={-130} r={90} k={0.6} c="#FF2E5A" /></g>}
      </g>}
      <path d="M-50 -220 H50 L44 0 H-44Z" fill="#C8A060" stroke={L} strokeWidth={6} /><path d="M-50 -160 H50 M-48 -80 H48" stroke="#8A6A3A" strokeWidth={4} />
      {vach(9).map((_, i) => <path key={i} d={`M${-36 + i * 9} -220 L${-40 + i * 10} -330`} stroke={i % 3 ? "#E8D8B0" : "#C8202E"} strokeWidth={7} strokeLinecap="round" />)}
    </g>
  );
};
/** ghế nhựa đỏ thấp: gốc = giữa chân trước */
export const GheNhua: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#D8302E" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-80 -150 H80 L90 -130 H-90Z" fill={c} stroke={L} strokeWidth={6} /><path d="M-80 -130 L-90 0 M80 -130 L90 0 M-60 -130 L-50 -20 M60 -130 L50 -20" stroke={L} strokeWidth={14} /><path d="M-80 -130 L-90 0 M80 -130 L90 0" stroke={c} strokeWidth={8} /></g>;
/** bàn inox thấp: gốc = giữa mặt bàn, rộng w */
export const BanInox: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 600, h = 260 }) => <g strokeLinejoin="round"><path d={`M${x - w / 2 + 30} ${y} V${y + h} M${x + w / 2 - 30} ${y} V${y + h}`} stroke={L} strokeWidth={20} /><path d={`M${x - w / 2 + 30} ${y} V${y + h} M${x + w / 2 - 30} ${y} V${y + h}`} stroke="#B8BCC4" strokeWidth={10} /><path d={`M${x - w / 2} ${y - 20} H${x + w / 2} V${y + 14} H${x - w / 2}Z`} fill="#D8DCE2" stroke={L} strokeWidth={7} /><path d={`M${x - w / 2 + 20} ${y - 8} H${x + w / 2 - 80}`} stroke="#FFF" strokeWidth={5} opacity={0.7} /></g>;
/** bóng đèn tròn treo dây: gốc = bóng */
export const BongDen: React.FC<{ x: number; y: number; r?: number; c?: string; k?: number }> = ({ x, y, r = 520, c = "#FFD890", k = 1 }) => { const f = useCurrentFrame(); return <g><path d={`M${x} -200 V${y - 30}`} stroke={L} strokeWidth={6} /><Quang x={x} y={y} r={r} k={k * (0.92 + 0.08 * Math.sin(f / 5 + x))} c={c} /><path d={`M${x - 22} ${y - 30} H${x + 22} V${y - 12} H${x - 22}Z`} fill="#4A4A50" stroke={L} strokeWidth={4} /><circle cx={x} cy={y + 14} r={28} fill="#FFF6D0" stroke={L} strokeWidth={5} /></g>; };

/** khăn vấn nâu đè lên đầu bà Mến khi vẽ quay lưng (Ng back để lộ tóc bạc thành khối trắng): x, y, size như Ng */
export const KhanLung: React.FC<{ x: number; y: number; size: number }> = ({ x, y, size }) => { const k = size / 900; return <g transform={`translate(${x} ${y - 0.79 * size}) scale(${k})`}><circle r={114} fill="#5A3A22" stroke={L} strokeWidth={6} /><path d="M-110 -10 Q0 -60 110 -10 M-104 30 Q0 -20 104 30" stroke="#3E2614" strokeWidth={8} fill="none" /><circle cy={-96} r={30} fill="#E8E4DC" stroke={L} strokeWidth={5} /></g>; };

/* ---------- màn hình điện thoại (cận) ---------- */
/** khung máy cầm tay: gốc = tâm, rộng 640, cao 1240 (s = 1). Con là nội dung màn hình, hệ tọa độ (-290..290, -560..560) */
export const May: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode; nen?: string }> = ({ x, y, s = 1, r = 0, children, nen = "#F4F6FA" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-330} y={-610} width={660} height={1240} rx={70} fill="#000" opacity={0.3} transform="translate(16 20)" />
    <rect x={-320} y={-620} width={640} height={1240} rx={70} fill="#1C1C24" stroke={L} strokeWidth={10} />
    <clipPath id="datGiaManMay"><rect x={-292} y={-590} width={584} height={1180} rx={46} /></clipPath>
    <g clipPath="url(#datGiaManMay)"><rect x={-292} y={-590} width={584} height={1180} fill={nen} />{children}</g>
    <rect x={-60} y={-582} width={120} height={26} rx={13} fill="#1C1C24" />
  </g>
);
/** tay cầm máy (ngón cái che dòng dưới khi che = true): vẽ sau May, gốc như May */
export const NgonCai: React.FC<{ x: number; y: number; s?: number; da?: string; cheY?: number }> = ({ x, y, s = 1, da = "#D6A47E", cheY = 200 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d={`M420 ${cheY + 340} Q300 ${cheY + 120} 120 ${cheY + 40} Q60 ${cheY + 10} 70 ${cheY - 34} Q90 ${cheY - 60} 160 ${cheY - 40} Q260 ${cheY - 20} 340 ${cheY - 20} L500 ${cheY + 60}`} fill={da} stroke={L} strokeWidth={8} /><path d={`M96 ${cheY - 30} Q118 ${cheY - 44} 140 ${cheY - 30}`} stroke="#F4E0D0" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
);
