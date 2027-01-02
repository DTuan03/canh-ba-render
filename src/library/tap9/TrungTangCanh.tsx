import type { BgTap } from "./kieu";
import { CAN_BG } from "./TrungTangCan";
import { HIEN_BG } from "./TrungTangHien";
import { NHA_BG } from "./TrungTangNha";
import { NGOAI_BG } from "./TrungTangNgoai";

/** Bối cảnh, ảnh cận của tập "Bố tôi mất giờ xấu, thầy phán trùng tang" (`trung-tang`). Khóa bắt đầu bằng "trungTang". */
export const CANH: Record<string, BgTap> = { ...NHA_BG, ...HIEN_BG, ...NGOAI_BG, ...CAN_BG };
