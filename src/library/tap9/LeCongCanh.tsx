import type { BgTap } from "./kieu";
import { CAN_BG } from "./LeCongCan";
import { NGOAI_BG } from "./LeCongNgoai";
import { TRONG_BG } from "./LeCongTrong";

/** Bối cảnh, ảnh cận của tập "Lên đền phải mua lễ năm triệu ở cổng" (`le-cong-den`). Khóa bắt đầu bằng "leCong". */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...TRONG_BG, ...CAN_BG };
