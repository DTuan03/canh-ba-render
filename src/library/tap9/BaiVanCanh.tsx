import type { BgTap } from "./kieu";
import { CAN_BG } from "./BaiVanCan";
import { DEN_BG } from "./BaiVanDen";
import { NGOAI_BG } from "./BaiVanNgoai";

/* Bối cảnh tập ten-trong-bai-van. Khóa bắt đầu bằng "baiVan".
 * Trong đền: BaiVanDen.tsx · ngoài trời, nhà ông Chất: BaiVanNgoai.tsx · ảnh cận: BaiVanCan.tsx · đồ dùng chung: BaiVanChung.tsx */
export const CANH: Record<string, BgTap> = { ...DEN_BG, ...NGOAI_BG, ...CAN_BG };
