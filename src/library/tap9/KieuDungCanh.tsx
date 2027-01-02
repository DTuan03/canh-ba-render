import type { BgTap } from "./kieu";
import { DEN_BG } from "./KieuDungDen";
import { NGOAI_BG } from "./KieuDungNgoai";
import { NHA_BG } from "./KieuDungNha";

/** Bối cảnh, ảnh cận của tập "Kiệu dừng trước nhà nào, nhà ấy phải cúng hai mươi triệu". Khóa bắt đầu bằng "kieuDung". */
export const CANH: Record<string, BgTap> = { ...DEN_BG, ...NGOAI_BG, ...NHA_BG };
