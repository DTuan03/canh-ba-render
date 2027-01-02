import type { BgTap } from "./kieu";
import { CAN_BG } from "./DatVuongCan";
import { DIEN_BG } from "./DatVuongDien";
import { NGOAI_BG } from "./DatVuongNgoai";
import { NHA_BG } from "./DatVuongNha";

/** Bối cảnh, ảnh cận của tập "Thầy phán đất ấy vượng" (`dat-vuong-tren-doi`). Khóa bắt đầu bằng "datVuong". Người vẽ sẵn trong nền (DatVuongNguoi.tsx). */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NHA_BG, ...NGOAI_BG, ...CAN_BG };
