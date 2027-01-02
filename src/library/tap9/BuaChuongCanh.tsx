import type { BgTap } from "./kieu";
import { CAN_BG } from "./BuaChuongCan";
import { DEN_BG } from "./BuaChuongDen";
import { ME_BG } from "./BuaChuongMe";
import { NHAN_BG } from "./BuaChuongNhan";
import { THAY_BG } from "./BuaChuongThay";
import { XOM_BG } from "./BuaChuongXom";

/** Bối cảnh, ảnh cận của tập "Dịch tả lợn, bùa dán chuồng" (`bua-chuong-lon`). Khóa bắt đầu bằng "buaChuong". */
export const CANH: Record<string, BgTap> = { ...XOM_BG, ...NHAN_BG, ...ME_BG, ...DEN_BG, ...THAY_BG, ...CAN_BG };
