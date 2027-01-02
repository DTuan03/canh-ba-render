import type { BgTap } from "./kieu";
import { CAN_BG } from "./GuiVangCan";
import { DIEN_BG } from "./GuiVangDien";
import { NGOAI_BG } from "./GuiVangNgoai";
import { NHA_BG } from "./GuiVangNha";
import { XUONG_BG } from "./GuiVangXuong";

/** Bối cảnh, ảnh cận của tập "Bà tôi gửi vàng lên ban cho Bà Chúa Kho giữ". Khóa bắt đầu bằng "guiVang". */
export const CANH: Record<string, BgTap> = { ...NHA_BG, ...DIEN_BG, ...XUONG_BG, ...NGOAI_BG, ...CAN_BG };
