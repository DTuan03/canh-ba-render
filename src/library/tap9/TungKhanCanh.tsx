import type { BgTap } from "./kieu";
import { CAN_BG } from "./TungKhanCan";
import { DIEN_BG } from "./TungKhanDien";
import { NHA_BG } from "./TungKhanNha";

/* Bối cảnh tập tung-khan. Khóa bắt đầu bằng "tungKhan".
 * Điện cụ Đính: TungKhanDien.tsx · nhà, phố, ngõ, hiên đền: TungKhanNha.tsx · ảnh cận: TungKhanCan.tsx · đồ dùng chung: TungKhanChung.tsx */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NHA_BG, ...CAN_BG };
