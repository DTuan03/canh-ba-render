import React from "react";
import type { BgTap } from "./kieu";
import { CAN_BG } from "./CungVanCan";
import { Cong, Da, DayLed, LN, LoaThung, Nen, Ng, Oi, Quang, R, TatDien, Troi } from "./CungVanChung";
import { DIEN_BG } from "./CungVanDien";
import { NGOAI_BG } from "./CungVanNgoai";
import { TRONG_BG } from "./CungVanTrong";

/* Bối cảnh, ảnh cận của tập "Cung văn hay nhất vùng hát nhép". Khóa bắt đầu bằng "cungVan".
 * Trong điện: CungVanDien.tsx · cổng đền, sân, sông, hiên: CungVanNgoai.tsx · nhà ông Cử, buồng, trong xe: CungVanTrong.tsx · ảnh cận: CungVanCan.tsx · đồ dùng chung: CungVanChung.tsx */

/** BÌA: điện mất điện, Vĩnh ôm đàn há miệng dưới ánh nến, loa thùng tắt cạnh; qua cửa thấy ông Cử nhỏ dưới gốc đa, đèn bão. Mọi thứ chính nằm trên y≈1130 */
const CBia: React.FC = () => <g><Troi g="dem" y={900} /><Da x={760} y={900} s={0.42} g="dem" /><Cong x={520} y={900} s={0.36} g="dem" /><rect x={-300} y={890} width={1680} height={300} fill="#1E2C2E" /><Quang x={700} y={840} r={140} k={1.2} c="#FFC060" /><Ng who="cuNap" x={700} y={900} size={150} p="sit" seed={4} />
  <path d="M-300 -300 H1380 V1200 H900 V420 H380 V1200 H-300Z" fill="#1E5E5A" stroke={LN} strokeWidth={12} /><R x={350} y={370} w={580} h={56} f="#7E1C16" k={9} /><DayLed x0={-80} y0={180} x1={1160} y1={170} sag={60} tat n={18} /><rect x={-300} y={1190} width={1680} height={1100} fill="#5A3022" stroke={LN} strokeWidth={10} />
  <LoaThung x={880} y={1210} s={0.95} tat usb lat /><TatDien k={0.55} /><Quang x={300} y={900} r={620} k={1.3} c="#FF9A3A" /><Nen x={90} y={1220} s={1.4} q={1.4} />
  <Ng who="vinhDan" x={350} y={1500} size={1150} p="sit" e="surprised" seed={6} them={{ tap: "cungVanDanOm cungVanTai" }} /><Oi k={0.5} c="#04101A" /></g>;

export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NGOAI_BG, ...TRONG_BG, ...CAN_BG,
  cungVanBia: { label: "Bìa: điện mất điện, Vĩnh ôm đàn há miệng dưới ánh nến, loa thùng USB MỘT MÙA; qua cửa thấy ông Cử dưới gốc đa (vẽ sẵn)", render: () => <CBia /> },
};
