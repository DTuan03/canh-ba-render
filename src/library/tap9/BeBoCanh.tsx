import type { BgTap } from "./kieu";
import { CAN_BG } from "./BeBoCan";
import { DEN_BG } from "./BeBoDen";
import { NGOAI_BG } from "./BeBoNgoai";

/* Bối cảnh tập be-bo-cong-den. Khóa bắt đầu bằng "beBo".
 * Sân, hiên, gian thờ, giấc mơ: BeBoDen.tsx · cổng, quán nước, bến, phòng xã: BeBoNgoai.tsx · ảnh cận: BeBoCan.tsx · đồ dùng chung: BeBoChung.tsx */
export const CANH: Record<string, BgTap> = { ...DEN_BG, ...NGOAI_BG, ...CAN_BG };
