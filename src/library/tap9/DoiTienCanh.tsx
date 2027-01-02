import type { BgTap } from "./kieu";
import { CAN_BG } from "./DoiTienCan";
import { CONG_BG } from "./DoiTienCong";
import { DEN_BG } from "./DoiTienDen";
import { GIAN_BG } from "./DoiTienGian";
import { KHAC_BG } from "./DoiTienKhac";
import { NHA_BG } from "./DoiTienNha";

/** Bối cảnh, ảnh cận của tập "Đổi tiền lẻ ở cổng đền Bà Chúa Kho". Khóa bắt đầu bằng "doiTien". */
export const CANH: Record<string, BgTap> = { ...CONG_BG, ...DEN_BG, ...GIAN_BG, ...NHA_BG, ...CAN_BG, ...KHAC_BG };
