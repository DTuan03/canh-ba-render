import type { BgTap } from "./kieu";
import { BAI_BG } from "./XungTuoiBai";
import { CAN_BG } from "./XungTuoiCan";
import { DIEN_BG } from "./XungTuoiDien";
import { NHA_BG } from "./XungTuoiNha";
import { XE_BG } from "./XungTuoiXe";

/** Bối cảnh, ảnh cận của tập "Tài xế bị phán xung tuổi với xe" (`xung-tuoi-voi-xe`). Khóa bắt đầu bằng "xungTuoi". */
export const CANH: Record<string, BgTap> = { ...BAI_BG, ...XE_BG, ...NHA_BG, ...DIEN_BG, ...CAN_BG };
