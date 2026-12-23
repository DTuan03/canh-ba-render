import type { BgTap } from "./kieu";
import { CAN_BG } from "./VoHaiCan";
import { DIEN_BG } from "./VoHaiDien";
import { NHA_BG } from "./VoHaiNha";

/* Bối cảnh tập vo-hai-thanh-bao. Khóa bắt đầu bằng "voHai".
 * Điện, chiếu khách, mặt người: VoHaiDien.tsx · nhà, chợ, quán: VoHaiNha.tsx · ảnh cận: VoHaiCan.tsx · người, đồ dùng chung: VoHaiChung.tsx */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NHA_BG, ...CAN_BG };
