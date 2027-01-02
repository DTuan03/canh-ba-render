import type { DoTap } from "./kieu";
import { LOP } from "./BonTiengNguoi";

/** Áo mũ, đồ cầm tay của tập "Bốn tiếng ngồi xem vợ hầu". Khóa bắt đầu bằng "bonTieng". */
export const DO: Record<string, DoTap> = Object.fromEntries(Object.entries(LOP).map(([k, v]) => [k, { than: v.than, dau: v.dau }]));
