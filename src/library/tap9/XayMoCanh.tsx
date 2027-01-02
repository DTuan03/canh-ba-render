import type { BgTap } from "./kieu";
import { CAN_BG } from "./XayMoCan";
import { DEN_BG } from "./XayMoDen";
import { DONG_BG } from "./XayMoDong";
import { NHA_BG } from "./XayMoNha";
import { PHO_BG } from "./XayMoPho";

/** Bối cảnh, ảnh cận của tập "Làm ăn lụi bại, thầy bảo tại mộ ông nội" (`xay-lai-mo-ong`). Khóa bắt đầu bằng "xayMo". */
export const CANH: Record<string, BgTap> = { ...DONG_BG, ...NHA_BG, ...PHO_BG, ...DEN_BG, ...CAN_BG };
