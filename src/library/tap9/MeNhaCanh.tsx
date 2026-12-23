import type { BgTap } from "./kieu";
import { CAN_BG } from "./MeNhaCan";
import { NGOAI_BG } from "./MeNhaNgoai";
import { NHA_BG } from "./MeNhaNha";

/* Bối cảnh tập me-de-nha-co-dong. Khóa bắt đầu bằng "meNha".
 * Trong nhà, trước nhà: MeNhaNha.tsx · nơi khác: MeNhaNgoai.tsx · ảnh cận: MeNhaCan.tsx · đồ dùng chung: MeNhaChung.tsx */
export const CANH: Record<string, BgTap> = { ...NHA_BG, ...NGOAI_BG, ...CAN_BG };
