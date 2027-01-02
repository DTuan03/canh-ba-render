import type { BgTap } from "./kieu";
import { CAN_BG } from "./ChuocBatCan";
import { DIEN_BG } from "./ChuocBatDien";
import { NGOAI_BG } from "./ChuocBatNgoai";

/* Bối cảnh, ảnh cận tập "chuoc-bat-huong" (loạt Mua thần bán thánh, đợt 2). Mọi khóa có tiền tố chuocBat.
 * Điện, chiếu khách, điện cũ: ChuocBatDien.tsx · đồi chè, cổng, nhà, chái bếp: ChuocBatNgoai.tsx · ảnh cận: ChuocBatCan.tsx · bát, giá, đồi chè dùng chung: ChuocBatChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...DIEN_BG, ...CAN_BG };
