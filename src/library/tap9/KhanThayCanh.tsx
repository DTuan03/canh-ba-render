import type { BgTap } from "./kieu";
import { CAN_BG } from "./KhanThayCan";
import { DIEN_BG } from "./KhanThayDien";
import { NHA_BG } from "./KhanThayNha";
import { NUI_BG } from "./KhanThayNui";

/* Bối cảnh tập khan-con-the-me. Khóa bắt đầu bằng "khanThay".
 * Điện thầy Toại: KhanThayDien.tsx · tiệm may, nhà, bếp bánh: KhanThayNha.tsx · Yên Bình: KhanThayNui.tsx · ảnh cận: KhanThayCan.tsx · đồ dùng chung: KhanThayChung.tsx */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NHA_BG, ...NUI_BG, ...CAN_BG };
