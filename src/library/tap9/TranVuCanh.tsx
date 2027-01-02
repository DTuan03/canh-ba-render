import type { BgTap } from "./kieu";
import { BUONG_BG } from "./TranVuBuong";
import { CAN_BG } from "./TranVuCan";
import { DIEN_BG } from "./TranVuDien";
import { GIAN_BG } from "./TranVuGian";
import { NGOAI_BG } from "./TranVuNgoai";
import { QUAN_BG } from "./TranVuQuan";

/** Bối cảnh, ảnh cận của tập "Thầy mở giá Trấn Vũ, bán kiếm trấn tà". Khóa bắt đầu bằng "tranVu". */
export const CANH: Record<string, BgTap> = { ...GIAN_BG, ...BUONG_BG, ...NGOAI_BG, ...DIEN_BG, ...QUAN_BG, ...CAN_BG };
