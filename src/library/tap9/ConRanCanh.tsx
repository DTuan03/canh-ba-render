import type { BgTap } from "./kieu";
import { CAN_BG } from "./ConRanCan";
import { DIEN_BG } from "./ConRanDien";
import { NGOAI_BG } from "./ConRanNgoai";
import { SAU_BG } from "./ConRanSau";

/* Bối cảnh, ảnh cận tập "con-ran-tren-xa" (loạt Mua thần bán thánh). Mọi khóa có tiền tố conRan.
 * Điện, xà nhà: ConRanDien.tsx · gian sau, lồng, hiên: ConRanSau.tsx · sân, chỗ ông Sần, nhà ngoại, đường: ConRanNgoai.tsx · ảnh cận: ConRanCan.tsx · rắn, lồng, đồ vật, dàn vai: ConRanChung.tsx */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...SAU_BG, ...NGOAI_BG, ...CAN_BG };
