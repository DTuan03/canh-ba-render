import type { BgTap } from "./kieu";
import { CAN_BG } from "./GiaMaCan";
import { NGOAI_BG } from "./GiaMaNgoai";
import { SAN_BG } from "./GiaMaSan";
import { TRONG_BG } from "./GiaMaTrong";

/* Bối cảnh tập gia-ma-doa-den. Khóa bắt đầu bằng "giaMa".
 * Đền, gốc gạo, đường ruộng, nhà ngang, bờ ao: GiaMaNgoai.tsx · sân đền, đám đông, chiếu hầu, bìa: GiaMaSan.tsx · hậu cung, cửa đền, chuồng gà, quán, xã: GiaMaTrong.tsx · ảnh cận: GiaMaCan.tsx · đồ dùng chung: GiaMaChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...SAN_BG, ...TRONG_BG, ...CAN_BG };
