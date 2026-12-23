import type { BgTap } from "./kieu";
import { CAN_BG } from "./HomDucCan";
import { DEN_BG } from "./HomDucDen";
import { NGOAI_BG } from "./HomDucNgoai";

/* Bối cảnh tập tam-trieu-hom-cong-duc. Khóa bắt đầu bằng "homDuc".
 * Đền, sân, hòm: HomDucDen.tsx · xưởng, đường làng, viện, nhà: HomDucNgoai.tsx · ảnh cận: HomDucCan.tsx · đồ dùng chung: HomDucChung.tsx */
export const CANH: Record<string, BgTap> = { ...DEN_BG, ...NGOAI_BG, ...CAN_BG };
