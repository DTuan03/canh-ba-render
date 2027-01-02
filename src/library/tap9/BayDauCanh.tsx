import type { BgTap } from "./kieu";
import { CHO_BG } from "./BayDauCho";
import { DEN_BG } from "./BayDauDen";
import { DIEN_BG } from "./BayDauDien";
import { KTX_BG } from "./BayDauKtx";
import { LOP_BG } from "./BayDauLop";
import { MAN_BG } from "./BayDauMan";
import { NHA_BG } from "./BayDauNha";
import { PHU_BG } from "./BayDauPhu";
import { QUAN_BG } from "./BayDauQuan";
import { XE_BG } from "./BayDauXe";

/* Bối cảnh tập bay-dau-hieu-co-can ("Bảy dấu hiệu bạn có căn", loạt Có căn). Khóa bắt đầu bằng "bayDau". */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...MAN_BG, ...NHA_BG, ...XE_BG, ...CHO_BG, ...KTX_BG, ...PHU_BG, ...LOP_BG, ...QUAN_BG, ...DEN_BG };
