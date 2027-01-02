import type { BgTap } from "./kieu";
import { CANH as CAN } from "./CuThiemCan";
import { CANH as DEN } from "./CuThiemDen";
import { CANH as NHA } from "./CuThiemNha";
import { CANH as SAN } from "./CuThiemSan";
import { CANH as VE } from "./CuThiemVe";

/* Bối cảnh tập canh-hau-cuoi-cua-cu-thiem ("Canh hầu cuối của cụ Thiêm", loạt Có căn). Khóa bắt đầu bằng "cuThiem".
 * Người ở CuThiemNguoi.tsx, đồ vật ở CuThiemChung.tsx. */
export const CANH: Record<string, BgTap> = { ...NHA, ...SAN, ...DEN, ...CAN, ...VE };
