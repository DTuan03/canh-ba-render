import type { BgTap } from "./kieu";
import { DEO_BG } from "./KhucCuaDeo";
import { TRONG_BG } from "./KhucCuaTrong";
import { XUA_BG } from "./KhucCuaXua";

/** Bối cảnh, ảnh cận của tập "Khúc cua Cô quở". Khóa bắt đầu bằng "khucCua". */
export const CANH: Record<string, BgTap> = { ...DEO_BG, ...TRONG_BG, ...XUA_BG };
