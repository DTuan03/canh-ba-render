import type { BgTap } from "./kieu";
import { BEN_BG } from "./ChuHuiBen";
import { CAN_BG } from "./ChuHuiCan";
import { CHO_BG } from "./ChuHuiCho";
import { DIEN_BG } from "./ChuHuiDien";
import { XOM_BG } from "./ChuHuiXom";

/** Bối cảnh, ảnh cận của tập "Cô đồng làm chủ hụi" (`co-dong-chu-hui`). Khóa bắt đầu bằng "chuHui". */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...CHO_BG, ...BEN_BG, ...CAN_BG, ...XOM_BG };
