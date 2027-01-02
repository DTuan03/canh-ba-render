import type { BgTap } from "./kieu";
import { CAN_BG } from "./DatGiaCan";
import { DIEN_BG } from "./DatGiaDien";
import { NGOAI_BG } from "./DatGiaNgoai";
import { QUAN_BG } from "./DatGiaQuan";

/** Bối cảnh, ảnh cận của tập "Điện nhận đặt giá trước". Khóa bắt đầu bằng "datGia". */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...QUAN_BG, ...NGOAI_BG, ...CAN_BG };
