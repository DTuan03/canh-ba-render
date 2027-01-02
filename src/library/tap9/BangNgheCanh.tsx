import type { BgTap } from "./kieu";
import { CAN_BG } from "./BangNgheCan";
import { DIEN_BG } from "./BangNgheDien";
import { NGOAI_BG } from "./BangNgheNgoai";
import { XUONG_BG } from "./BangNgheXuong";

/** Bối cảnh, ảnh cận của tập "Bằng nghệ nhân hầu đồng". Khóa bắt đầu bằng "bangNghe". */
export const CANH: Record<string, BgTap> = { ...XUONG_BG, ...DIEN_BG, ...NGOAI_BG, ...CAN_BG };
