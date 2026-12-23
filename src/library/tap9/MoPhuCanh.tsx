import type { BgTap } from "./kieu";
import { CAN_BG } from "./MoPhuCan";
import { DIEN_BG } from "./MoPhuDien";
import { NGOAI_BG } from "./MoPhuNgoai";

/* Bối cảnh tập mo-phu-ba-lan. Khóa bắt đầu bằng "moPhu". Đồ chung (khăn con cá, mẩu hương, chóe) ở MoPhuChung.tsx. */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NGOAI_BG, ...CAN_BG };
