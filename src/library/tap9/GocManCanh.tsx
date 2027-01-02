import type { BgTap } from "./kieu";

/** Bối cảnh, ảnh cận của tập "Đêm nào con tôi cũng nói chuyện với người đứng góc màn" (`nguoi-goc-man`). Khóa bắt đầu bằng "gocMan". */
import { MAN } from "./GocManMan";
import { NHA } from "./GocManNha";
import { DUONG } from "./GocManDuong";
import { DEN } from "./GocManDen";
export const CANH: Record<string, BgTap> = { ...MAN, ...NHA, ...DUONG, ...DEN };
