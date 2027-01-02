import type { BgTap } from "./kieu";
import { CAN_BG } from "./DamMayCan";
import { NGOAI_BG } from "./DamMayNgoai";
import { TRONG_BG } from "./DamMayTrong";

/* Bối cảnh, ảnh cận tập "dam-may-hinh-mau" (loạt Mua thần bán thánh). Mọi khóa có tiền tố damMay.
 * Sân đền, đường đồi, quầy ảnh, giàn chụp, canh hầu, phông chiếu: DamMayNgoai.tsx · phòng Quân, phòng khách, xe, viện: DamMayTrong.tsx · ảnh cận: DamMayCan.tsx · cây hương, đám mây, tấm ảnh, dàn vai: DamMayChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...TRONG_BG, ...CAN_BG };
