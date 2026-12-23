import type { BgTap } from "./kieu";
import { CAN_BG } from "./VangDucCan";
import { NGOAI_BG } from "./VangDucNgoai";
import { PHU_BG } from "./VangDucPhu";

/* Bối cảnh tập vang-duc-tuong. Khóa bắt đầu bằng "vangDuc".
 * Phủ ven biển: VangDucPhu.tsx · bãi đúc, xưởng, phố, bãi ngao, ngày xưa: VangDucNgoai.tsx · ảnh cận: VangDucCan.tsx · đồ dùng chung: VangDucChung.tsx */
export const CANH: Record<string, BgTap> = { ...PHU_BG, ...NGOAI_BG, ...CAN_BG };
