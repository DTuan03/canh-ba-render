import type { BgTap } from "./kieu";
import { BEP } from "./BonTiengBep";
import { CAN } from "./BonTiengCan";
import { DEN } from "./BonTiengDen";
import { GOC } from "./BonTiengGoc";
import { NGOAI } from "./BonTiengNgoai";
import { NHA } from "./BonTiengNha";

/* Bối cảnh tập bon-tieng-xem-vo-hau ("Bốn tiếng ngồi xem vợ hầu", loạt Có căn). Khóa bắt đầu bằng "bonTieng". */
export const CANH: Record<string, BgTap> = { ...DEN, ...GOC, ...BEP, ...NHA, ...NGOAI, ...CAN };
