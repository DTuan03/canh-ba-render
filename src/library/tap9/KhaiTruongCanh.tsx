import type { BgTap } from "./kieu";
import { CAN_BG } from "./KhaiTruongCan";
import { DIEN_BG } from "./KhaiTruongDien";
import { DOI_BG } from "./KhaiTruongDoi";
import { DUONG_BG } from "./KhaiTruongDuong";
import { QUAN_BG } from "./KhaiTruongQuan";

/** Bối cảnh, ảnh cận của tập "Thầy chọn ngày khai trương quán phở" (`cho-ngay-khai-truong`). Khóa bắt đầu bằng "khaiTruong". */
export const CANH: Record<string, BgTap> = { ...DUONG_BG, ...QUAN_BG, ...DIEN_BG, ...DOI_BG, ...CAN_BG };
