import type { BgTap } from "./kieu";
import { CAN_BG } from "./CaChepCan";
import { NGOAI_BG } from "./CaChepNgoai";
import { TRONG_BG } from "./CaChepTrong";

/* Bối cảnh, ảnh cận tập "ca-chep-tha-ba-lan" (loạt Mua thần bán thánh, đợt 2). Mọi khóa có tiền tố caChep.
 * Ngoài trời: CaChepNgoai.tsx · rạp hầu, gian điện, nhà: CaChepTrong.tsx · ảnh cận: CaChepCan.tsx · cá, chậu, cơm nắm, thuyền, nước: CaChepChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...TRONG_BG, ...CAN_BG };
