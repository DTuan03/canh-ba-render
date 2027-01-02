import type { BgTap } from "./kieu";
import { CAN_BG } from "./ThuocDuongCan";
import { NGOAI_BG } from "./ThuocDuongNgoai";
import { RUNG_BG } from "./ThuocDuongRung";
import { TRONG_BG } from "./ThuocDuongTrong";

/** Bối cảnh, ảnh cận của tập "Đứa bé lần đầu lên đền mà thuộc từng lối đi" (`dua-be-thuoc-duong`). Khóa bắt đầu bằng "thuocDuong". */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...RUNG_BG, ...TRONG_BG, ...CAN_BG };
