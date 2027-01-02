import React from "react";
import type { BgTap } from "./kieu";
import { CAN_BG } from "./HauDongCan";
import { DenPar, Gian, KhoiLanh, LN, Ng, NuiDa, Oi, Quang, Song, Trang, Troi } from "./HauDongChung";
import { NGOAI_BG } from "./HauDongNgoai";
import { SAN_BG } from "./HauDongSan";
import { TRONG_BG } from "./HauDongTrong";

/* Bối cảnh, ảnh cận của tập "Hầu đồng bán vé cho khách du lịch". Khóa bắt đầu bằng "hauDong".
 * Sân khấu, toàn cảnh, bàn âm thanh, bến sau sân khấu: HauDongSan.tsx · bến đò, giữa sông, quầy vé, giàn phông: HauDongNgoai.tsx
 * cánh gà, nhà bà Sen, hồi tưởng: HauDongTrong.tsx · ảnh cận: HauDongCan.tsx · đồ dùng chung: HauDongChung.tsx */

/** BÌA: đêm rằm, cô gái áo trắng khăn vành đứng im giữa sân khấu dưới đèn xanh, đôi chèo buông dưới sàn; tiền cảnh trái: chủ show áo the hốt hoảng cầm micro. Vật chính trên y≈1130 */
const CBia: React.FC = () => <g><Troi g="dem" y={900} /><Trang x={800} y={230} r={92} /><NuiDa g="dem" y={860} s={0.9} /><Song g="dem" y={860} y1={1000} tx={800} n={8} />
  <path d="M-200 990 H1280 L1400 1260 H-320Z" fill="#4A2820" stroke={LN} strokeWidth={9} /><Gian x0={40} x1={1040} y={1000} yt={160} />
  <DenPar x={420} y={200} x2={620} y2={1080} mau="xanh" s={1.4} /><DenPar x={820} y={200} x2={640} y2={1080} mau="xanh" s={1.2} i={2} /><Quang x={620} y={700} r={420} k={0.8} c="#9AE8FF" />
  <g transform="translate(470 1040) rotate(-82) scale(0.8)"><path d="M0 0 V300" stroke={LN} strokeWidth={18} strokeLinecap="round" /><path d="M0 0 V300" stroke="#F4F4F0" strokeWidth={9} strokeLinecap="round" /></g><g transform="translate(780 1060) rotate(-100) scale(0.8)"><path d="M0 0 V300" stroke={LN} strokeWidth={18} strokeLinecap="round" /><path d="M0 0 V300" stroke="#F4F4F0" strokeWidth={9} strokeLinecap="round" /></g>
  <Ng who="mai" x={630} y={1060} size={760} e="neutral" seed={2} /><KhoiLanh y={1040} o={0.45} />
  <Ng who="tung" x={200} y={1240} size={760} e="surprised" p="point" seed={5} them={{ prop: "tap:hauDongMic" }} />
  <rect x={-300} y={1240} width={1680} height={1100} fill="#0E0A1A" /><Oi k={0.5} /></g>;

export const CANH: Record<string, BgTap> = { ...SAN_BG, ...NGOAI_BG, ...TRONG_BG, ...CAN_BG,
  hauDongBia: { label: "Bìa: đêm rằm, Mai Anh áo trắng khăn vành đứng im dưới đèn xanh, đôi chèo dưới sàn; anh Tùng Bách áo the cầm micro hốt hoảng tiền cảnh trái (vẽ sẵn)", render: () => <CBia /> },
};
