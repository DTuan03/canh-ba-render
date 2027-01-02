import type { BgTap } from "./kieu";
import { CAN_BG } from "./MayQuetCan";
import { DIEN_BG } from "./MayQuetDien";
import { NGOAI_BG } from "./MayQuetNgoai";

/* Bối cảnh, ảnh cận của tập "Thầy xem căn bằng máy quét vân tay". Khóa bắt đầu bằng "mayQuet".
 * Điện thầy Trác, gian trong, bìa: MayQuetDien.tsx · sân, cổng, phòng trọ, bàn nước, xóm trọ, đền nhỏ: MayQuetNgoai.tsx · ảnh cận: MayQuetCan.tsx · đồ chung: MayQuetChung.tsx · người: MayQuetNguoi.tsx */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NGOAI_BG, ...CAN_BG };
