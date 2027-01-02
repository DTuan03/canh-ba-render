import type { BgTap } from "./kieu";
import { BEP_BG } from "./GiaNhapBep";
import { CAN_BG } from "./GiaNhapCan";
import { DEN_BG } from "./GiaNhapDen";
import { DIEN_BG } from "./GiaNhapDien";
import { NGOAI_BG } from "./GiaNhapNgoai";
import { NHA_BG } from "./GiaNhapNha";

/** Bối cảnh, ảnh cận của tập "Tôi giả Thánh nhập để mẹ chồng thôi mắng". Khóa bắt đầu bằng "giaNhap". */
export const CANH: Record<string, BgTap> = { ...BEP_BG, ...NHA_BG, ...DIEN_BG, ...DEN_BG, ...CAN_BG, ...NGOAI_BG };
