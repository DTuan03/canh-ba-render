import type { BgTap } from "./kieu";
import { CAN_BG } from "./CoGhenCan";
import { DIEN_BG } from "./CoGhenDien";
import { NGOAI_BG } from "./CoGhenNgoai";
import { PHONG_BG } from "./CoGhenPhong";

/* Bối cảnh, ảnh cận của tập "Tôi đi lễ đền khác, thầy bảo Cô ghen". Khóa bắt đầu bằng "coGhen".
 * Điện thầy Khắc: CoGhenDien.tsx · phố, chân đồi, đền Mẫu, đồi bên kia suối, bến xe: CoGhenNgoai.tsx · viện, nhà trọ, cầu thang, hồi ức, bìa: CoGhenPhong.tsx
 * ảnh cận: CoGhenCan.tsx · đồ chung: CoGhenChung.tsx · người: CoGhenNguoi.tsx */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NGOAI_BG, ...PHONG_BG, ...CAN_BG };
