import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanInox, Chu, DienThoai, GheNhua, LangHoa, NoiNhom, Oi, Quang, useHas } from "./KhaiTruongChung";
import { CNH, L, Roi, useNoi, vach } from "./KhaiTruongNguoi";

/* TRONG QUÁN "PHỞ NAM ĐỊNH" bên kia đường (dựng): tường xanh ngọc, bảng giá trắng chữ xanh, tivi treo góc, tủ mát nước ngọt, QUẦY THU TIỀN gỗ sáng màu bên trái
 * (chị Nhót tạp dề xanh ngồi đếm tiền), góc quầy LẴNG HOA KHAI TRƯƠNG ĐÃ KHÔ, dải băng đỏ chữ nhũ vàng rủ xuống; bàn inox kín công nhân áo xanh. Sáng, đèn tuýp trắng. */
const Gian: React.FC = () => {
  const f = useCurrentFrame();
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={1600} fill="#A8DCD0" />
    <rect x={-300} y={-300} width={1680} height={260} fill="#E8ECEA" stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <g key={i}><rect x={-100 + i * 380} y={-60} width={260} height={20} rx={10} fill="#F6FAFF" stroke={L} strokeWidth={3} /><Quang x={30 + i * 380} y={-40} r={400} k={0.3} c="#F4FAFF" /></g>)}
    {/* bảng giá */}
    <g transform="translate(540 130)"><rect x={-260} y={0} width={520} height={300} fill="#F8F8F4" stroke={L} strokeWidth={5} /><rect x={-260} y={0} width={520} height={60} fill="#1E8A7E" /><Chu x={0} y={44} s={38} c="#FFF" a="middle" b={900} w={460}>PHỞ NAM ĐỊNH</Chu>{["PHỞ BÒ TÁI LĂN  35K", "PHỞ BÒ CHÍN     35K", "PHỞ GÀ          30K", "QUẨY             5K"].map((t, i) => <Chu key={i} x={-230} y={110 + i * 50} s={32} c="#1E5A54" b={800} w={460}>{t}</Chu>)}</g>
    {/* tivi góc phải */}
    <g transform="translate(1000 160)"><rect x={-150} y={0} width={300} height={190} fill="#16181E" stroke={L} strokeWidth={5} /><rect x={-136} y={14} width={272} height={162} fill="#3A6A9A" /><rect x={-136} y={120} width={272} height={56} fill="#3A8A4A" /><circle cx={-40} cy={110} r={10} fill="#F2F2F2" /></g>
    {/* tủ mát */}
    <g transform="translate(1100 520)"><rect x={-130} y={0} width={260} height={760} fill="#E8ECF0" stroke={L} strokeWidth={5} /><rect x={-110} y={30} width={220} height={700} fill="#BFE4F4" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <g key={i}><path d={`M-110 ${150 + i * 130} H110`} stroke="#8AA8B8" strokeWidth={4} />{vach(5).map((_, k) => <rect key={k} x={-96 + k * 40} y={90 + i * 130} width={26} height={56} rx={6} fill={["#E83A2A", "#3A8A3A", "#F2C23A", "#2A5AA8"][(i + k) % 4]} />)}</g>)}</g>
    {/* gạch men chân tường, nền */}
    <rect x={-300} y={900} width={1680} height={400} fill="#F2F2EE" />{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 120} 900 V1300`} stroke="#000" strokeOpacity={0.08} strokeWidth={3} />)}
    <path d="M-300 1300 H1380 V2300 H-300Z" fill="#C8C0B4" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1330 + i * i * 10} H1380`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}
    {/* bàn đông công nhân phía sau */}
    {vach(7).map((_, i) => { const x = 380 + (i % 4) * 190, y = 1160 + Math.floor(i / 4) * 120; return <g key={i}><Roi who={CNH[i % 6]} x={x} y={y} s={0.9} quy lung={i % 2 === 0} e="happy" mieng="neutral" nhin={(i % 2 ? -1 : 1) * 3} t={i % 3 === 0 ? [x - 20, y - 230 + Math.sin(f / 8 + i) * 10] : undefined} />{i % 2 === 0 && <BanInox x={x + 80} y={y} w={170} s={0.7} />}</g>; })}
    {/* quầy thu tiền trái: mặt gỗ sáng, ngăn kéo, máy tính tiền nhỏ */}
    <rect x={-300} y={1150} width={680} height={460} fill="#C8A070" stroke={L} strokeWidth={6} /><rect x={-300} y={1120} width={700} height={36} fill="#E8C898" stroke={L} strokeWidth={5} />{vach(3).map((_, i) => <rect key={i} x={-240 + i * 200} y={1230} width={160} height={120} fill="none" stroke="#8A6A44" strokeWidth={4} />)}
  </g>;
};
/** chị Nhót ngồi sau quầy (vẽ trước quầy để quầy che nửa dưới): x, s, nói o */
const Nhot: React.FC<{ x: number; y: number; s: number; o?: number; e?: "happy" | "sad" | "neutral"; dem?: boolean }> = ({ x, y, s, o = 0, e = "happy", dem = true }) => { const f = useCurrentFrame(); return <g><Roi who="nhotTapDe" x={x} y={y} s={s} e={e} mieng={e === "happy" ? "neutral" : "sad"} o={o} nhin={4} t={dem ? [x - 60 * s, y - 230 * s + Math.sin(f / 5) * 4] : undefined} p={dem ? [x + 50 * s, y - 226 * s] : undefined} />{dem && <g transform={`translate(${x} ${y - 226 * s})`}>{vach(4).map((_, i) => <rect key={i} x={-40 * s + i * 6} y={-14 * s} width={60 * s} height={28 * s} fill={["#6AA86A", "#C8A0D8", "#5A9AC8", "#E8B05A"][i]} stroke={L} strokeWidth={2} transform={`rotate(${-10 + i * 6})`} />)}</g>}</g>; };

const DoiBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), noi = useNoi("Doi", variant);
  return (
    <g>
      {/* 17 · quầy thu tiền: chị Nhót tạp dề xanh ngồi đếm tiền, cười gượng; góc quầy lẵng hoa khô; Gừng (quay lưng) đứng trước quầy */}
      {has("quay") && <g><Gian /><Nhot x={300} y={1560} s={1.9} e="neutral" /><rect x={-300} y={1150} width={720} height={460} fill="#C8A070" stroke={L} strokeWidth={6} /><rect x={-300} y={1120} width={740} height={36} fill="#E8C898" stroke={L} strokeWidth={5} /><LangHoa x={150} y={1130} s={0.9} kho chu /><Roi who="gung" x={820} y={2160} s={2.6} lung /><Oi k={0.25} /></g>}
      {/* 17b · cận chị Nhót sau quầy, cười gượng nói */}
      {has("nhot") && <g><g transform="translate(-100 -460) scale(1.45)"><Gian /></g><Roi who="nhotTapDe" x={480} y={2420} s={4.2} e="neutral" mieng="neutral" o={noi} nhin={4} /><rect x={-300} y={1700} width={1680} height={700} fill="#C8A070" stroke={L} strokeWidth={6} /><rect x={-300} y={1680} width={1680} height={40} fill="#E8C898" stroke={L} strokeWidth={5} /><Oi k={0.3} /></g>}
      {/* 18b · Gừng giơ điện thoại chụp lẵng hoa khô góc quầy, tay run; chị Nhót quay đi */}
      {has("chup") && (() => <g><g transform="translate(-200 -300) scale(1.3)"><Gian /></g><Nhot x={60} y={1640} s={1.9} e="sad" dem={false} /><rect x={-300} y={1360} width={1680} height={1000} fill="#C8A070" stroke={L} strokeWidth={6} /><rect x={-300} y={1330} width={1680} height={40} fill="#E8C898" stroke={L} strokeWidth={5} /><LangHoa x={420} y={1340} s={1.2} kho chu /><RoiChup /><Oi k={0.3} /></g>)()}
    </g>
  );
};
/** Gừng quay lưng giơ điện thoại, màn hình thấy lẵng hoa */
const RoiChup: React.FC = () => { const f = useCurrentFrame(), run = Math.sin(f * 1.3) * 4; return <g><Roi who="gung" x={760} y={2300} s={3.0} lung t={[660, 1460 + run]} p={[800, 1460 + run]} /><DienThoai x={730} y={1400 + run} s={0.8} r={-4} man="anh" /><Roi who="gung" x={760} y={2300} s={3.0} lung chiTay t={[660, 1460 + run]} p={[800, 1460 + run]} /></g>; };

export const DOI_BG: Record<string, BgTap> = {
  khaiTruongDoi: {
    label: "Trong quán 'PHỞ NAM ĐỊNH' (dựng): tường xanh ngọc, bảng giá, tivi, tủ mát, quầy thu tiền gỗ sáng có lẵng hoa khai trương đã khô với dải băng đỏ chữ nhũ vàng, bàn inox kín công nhân; người vẽ sẵn",
    variants: { quay: "người đàn bà tạp dề xanh ngồi quầy đếm tiền, lẵng hoa khô, cô gái quay lưng", nhot: "cận người đàn bà sau quầy cười gượng nói", chup: "cô gái giơ điện thoại chụp lẵng hoa khô", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <DoiBg variant={v} />,
  },
};
export { GheNhua, NoiNhom };
