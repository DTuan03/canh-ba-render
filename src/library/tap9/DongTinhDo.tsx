import type { DoTap } from "./kieu";
import { LOP } from "./DongTinhNguoi";

/* Áo mũ tập "Đồng tỉnh" vẽ đè lên người (dùng qua CharacterLook.tap): áo trắng/khăn xếp trắng Quan Đệ Tam, áo xanh lá/khăn chàm củ ấu Chầu Lục (khanLech: lệch),
 * áo hồng/khăn vấn hồng Cô Chín, khăn vấn đen/ngọc/nâu, áo the ông Vịnh, áo dài mận bà Sa, sơ mi kẻ ông Toản, áo hoa tím mẹ, áo dài hầu dâng, sơ mi công sở. */
export const DO: Record<string, DoTap> = Object.fromEntries(Object.entries(LOP).map(([k, v]) => [k, { than: v.than, dau: v.dau }]));
