import type { BgTap } from "./kieu";
import { CAN_BG } from "./ChieuTrenCan";
import { DIEN_BG } from "./ChieuTrenDien";
import { HIEN_BG } from "./ChieuTrenHien";
import { NHA_BG } from "./ChieuTrenNha";

/* Tập "chieu-tren-chieu-duoi": bối cảnh nằm ở ChieuTrenDien, ChieuTrenHien, ChieuTrenNha, ChieuTrenCan. */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...HIEN_BG, ...NHA_BG, ...CAN_BG };
