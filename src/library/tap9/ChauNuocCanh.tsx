import type { BgTap } from "./kieu";
import { CAN_BG } from "./ChauNuocCan";
import { DEN_BG } from "./ChauNuocDen";
import { NGOAI_BG } from "./ChauNuocNgoai";
import { NHA_BG } from "./ChauNuocNha";

/** Bối cảnh, ảnh cận của tập "Chồng tôi trục vong bằng chậu nước". Khóa bắt đầu bằng "chauNuoc". */
export const CANH: Record<string, BgTap> = { ...NHA_BG, ...NGOAI_BG, ...DEN_BG, ...CAN_BG };
