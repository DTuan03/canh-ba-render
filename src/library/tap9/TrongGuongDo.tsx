import type { DoTap } from "./kieu";
import { LOP } from "./TrongGuongNguoi";

/** Áo mũ, đồ cầm tay của tập "Người thứ hai trong gương" (`nguoi-trong-guong`). Khóa bắt đầu bằng "trongGuong":
 *  áo len tím Giáng, áo cánh nâu bà Nhuần (túi trái/phải khung), tạp dề và đuôi ngựa của Hân, áo hồng và khăn vấn hồng giá Cô Chín, áo nâu bà Mến, áo khoác ông bố, áo hầu dâng. */
export const DO: Record<string, DoTap> = Object.fromEntries(Object.entries(LOP).map(([k, v]) => [k, { than: v.than, dau: v.dau }]));
