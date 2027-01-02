import type { BgTap } from "./kieu";
import { CAN_BG } from "./TungLocCan";
import { NGOAI_BG } from "./TungLocNgoai";
import { SAN_BG } from "./TungLocSan";

/* Bối cảnh tập dem-tung-loc. Khóa bắt đầu bằng "tungLoc".
 * Ngoài phố, lán tôn: TungLocNgoai.tsx · sân điện đêm: TungLocSan.tsx · ảnh cận: TungLocCan.tsx · đồ dùng chung: TungLocChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...SAN_BG, ...CAN_BG };
