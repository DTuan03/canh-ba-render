import type { BgTap } from "./kieu";
import { CAN_BG } from "./BayNamCan";
import { DEN_BG } from "./BayNamDen";
import { NHA_BG } from "./BayNamNha";
import { TRUONG_BG } from "./BayNamTruong";

/* Tập "Bảy năm không ra bệnh" (bay-nam-khong-ra-benh, loạt Có căn, 25/12/2026): gom bối cảnh từ các file BayNam*.tsx.
 * bayNamDen (đền bà Nhỡ, cổng, cây gạo, bậc sông) · bayNamNha (nhà mẹ đẻ, nhà cấp bốn) · bayNamTruong, bayNamDuong, bayNamVien · bayNamCan (ảnh cận). Người vẽ sẵn trong nền: BayNamNguoi.tsx. */
export const CANH: Record<string, BgTap> = { ...DEN_BG, ...NHA_BG, ...TRUONG_BG, ...CAN_BG };
