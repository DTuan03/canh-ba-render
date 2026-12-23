import type { BgTap } from "./kieu";
import { CAN_BG } from "./CatDuyenCan";
import { DAN_BG } from "./CatDuyenDan";
import { NGOAI_BG } from "./CatDuyenNgoai";
import { TRONG_BG } from "./CatDuyenTrong";

/* Bối cảnh, ảnh cận tập "cat-duyen-am" (loạt Mua thần bán thánh, đợt 2). Mọi khóa có tiền tố catDuyen.
 * Vườn, cổng, phố, rạp cưới: CatDuyenNgoai.tsx · trong nhà, điện: CatDuyenTrong.tsx · đàn lễ đêm: CatDuyenDan.tsx · ảnh cận: CatDuyenCan.tsx · chỉ, kéo, hình nhân, dàn vai: CatDuyenChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...TRONG_BG, ...DAN_BG, ...CAN_BG };
