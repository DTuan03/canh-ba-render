import type { BgTap } from "./kieu";
import { CAN_BG } from "./BoThuocCan";
import { DIEN_BG } from "./BoThuocDien";
import { NGOAI_BG } from "./BoThuocNgoai";

/* Bối cảnh tập bo-thuoc. Khóa bắt đầu bằng "boThuoc". */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NGOAI_BG, ...CAN_BG };
