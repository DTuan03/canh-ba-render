import type { BgTap } from "./kieu";
import { CAN_BG } from "./DatThanhCan";
import { NGOAI_BG } from "./DatThanhNgoai";
import { TRONG_BG } from "./DatThanhTrong";

/* Bối cảnh, ảnh cận tập "dat-thanh-chon" (loạt Mua thần bán thánh). Mọi khóa có tiền tố datThanh.
 * Ngoài trời: DatThanhNgoai.tsx · trong nhà: DatThanhTrong.tsx · ảnh cận: DatThanhCan.tsx · đồ dùng chung (gậy tre, bát hương sành, nắp tiểu, cây mít, dép): DatThanhChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...TRONG_BG, ...CAN_BG };
