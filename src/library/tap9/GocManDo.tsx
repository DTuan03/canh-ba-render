import type { DoTap } from "./kieu";
import { LOP } from "./GocManNguoi";

/** Áo mũ, đồ cầm tay của tập "Đêm nào con tôi cũng nói chuyện với người đứng góc màn" (`nguoi-goc-man`). Khóa bắt đầu bằng "gocMan". */
export const DO: Record<string, DoTap> = Object.fromEntries(Object.entries(LOP).map(([k, v]) => [k, { than: v.than, dau: v.dau }]));
