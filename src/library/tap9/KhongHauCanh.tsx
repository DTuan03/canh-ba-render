import type { BgTap } from "./kieu";
import { CAN_BG } from "./KhongHauCan";
import { DEN_BG } from "./KhongHauDen";
import { NGOAI_BG } from "./KhongHauNgoai";
import { NHA_BG } from "./KhongHauNha";
import { XUONG_BG } from "./KhongHauXuong";

/* Bối cảnh tập "Người có căn không ra hầu" (nguoi-co-can-khong-ra-hau). */
export const CANH: Record<string, BgTap> = { ...XUONG_BG, ...DEN_BG, ...NGOAI_BG, ...NHA_BG, ...CAN_BG };
