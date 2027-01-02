import type { BgTap } from "./kieu";
import { CAN_BG } from "./NoThanhCan";
import { DIEN_BG } from "./NoThanhDien";
import { NGOAI_BG } from "./NoThanhNgoai";
import { NHA_BG } from "./NoThanhNha";

/* Bối cảnh tập no-thanh-cua-bo. Khóa bắt đầu bằng "noThanh".
 * Ngõ, cổng, cột loa, đê: NoThanhNgoai.tsx · nhà, hiên, bếp: NoThanhNha.tsx · điện thầy Kính: NoThanhDien.tsx · ảnh cận: NoThanhCan.tsx · đồ dùng chung: NoThanhChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...NHA_BG, ...DIEN_BG, ...CAN_BG };
