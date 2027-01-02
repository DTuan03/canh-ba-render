import type { BgTap } from "./kieu";
import { CAN_BG } from "./QuanChamCan";
import { NGOAI_BG } from "./QuanChamNgoai";
import { TRONG_BG } from "./QuanChamTrong";

/* Bối cảnh tập quan-cham-bien-che. Khóa bắt đầu bằng "quanCham".
 * Ngoài trời: QuanChamNgoai.tsx · trong nhà: QuanChamTrong.tsx · ảnh cận: QuanChamCan.tsx · đồ dùng chung: QuanChamChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...TRONG_BG, ...CAN_BG };
