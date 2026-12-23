import type { BgTap } from "./kieu";
import { CAN_BG } from "./TuongChauCan";
import { DEN_BG } from "./TuongChauDen";
import { LANG_BG } from "./TuongChauLang";
import { LE_BG } from "./TuongChauLe";
import { NHA_BG } from "./TuongChauNha";
import { SAU_BG } from "./TuongChauSau";

/** Bối cảnh, ảnh cận của tập "Tượng Chầu biến khỏi đền". Khóa bắt đầu bằng "tuongChau". */
export const CANH: Record<string, BgTap> = { ...DEN_BG, ...LE_BG, ...SAU_BG, ...NHA_BG, ...LANG_BG, ...CAN_BG };
