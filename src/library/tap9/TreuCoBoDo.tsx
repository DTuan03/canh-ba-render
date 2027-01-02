import type { DoTap } from "./kieu";
import { LOP } from "./TreuCoBoNguoi";

/** Áo khăn của tập "Trêu Cô Bơ một câu" (`treu-co-bo`): áo cánh, dây lưng lỏng, bụng trướng, khăn vuông, áo + khăn vành giá Cô Bơ. */
export const DO: Record<string, DoTap> = Object.fromEntries(Object.entries(LOP).map(([k, v]) => [k, { than: v.than, dau: v.dau }]));
