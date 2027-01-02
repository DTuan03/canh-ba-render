import type { BgTap } from "./kieu";
import { CAN_BG } from "./BocThamCan";
import { GIAN_BG } from "./BocThamGian";
import { NGOAI_BG } from "./BocThamNgoai";
import { SAN_BG } from "./BocThamSan";

/** Bối cảnh, ảnh cận của tập "Bốc thăm lộc Cô". Khóa bắt đầu bằng "bocTham".
 *  Sân đền đêm tiệc, giữa chiếu, xe giải, cuối sân, bìa: BocThamSan.tsx · cổng đền, sân sau khuya, đường dốc: BocThamNgoai.tsx · gian sau: BocThamGian.tsx · ảnh cận: BocThamCan.tsx · đồ chung: BocThamChung.tsx · người: BocThamNguoi.tsx */
export const CANH: Record<string, BgTap> = { ...SAN_BG, ...NGOAI_BG, ...GIAN_BG, ...CAN_BG };
