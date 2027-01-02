import type { BgTap } from "./kieu";
import { CAN_BG } from "./NhaMaCan";
import { DAM_BG } from "./NhaMaDam";
import { DIEN_BG } from "./NhaMaDien";
import { KHO_BG } from "./NhaMaKho";
import { LO_BG } from "./NhaMaLo";
import { MEN_BG } from "./NhaMaMen";
import { NHA_BG } from "./NhaMaNha";

/** Bối cảnh, ảnh cận của tập "Nhà mã ba tầng đốt cho mẹ". Khóa bắt đầu bằng "nhaMa". */
export const CANH: Record<string, BgTap> = { ...LO_BG, ...DIEN_BG, ...NHA_BG, ...DAM_BG, ...KHO_BG, ...CAN_BG, ...MEN_BG };
