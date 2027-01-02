import type { BgTap } from "./kieu";
import { NHA_BG } from "./ThangDamNha";
import { THO_BG } from "./ThangDamTho";
import { NGOAI_BG } from "./ThangDamNgoai";
import { CAN_BG } from "./ThangDamCan";

/** Bối cảnh, ảnh cận của tập "Cầu thang đâm ban thờ" (`cau-thang-dam-ban-tho`). Khóa bắt đầu bằng "thangDam". */
export const CANH: Record<string, BgTap> = { ...NHA_BG, ...THO_BG, ...NGOAI_BG, ...CAN_BG };
