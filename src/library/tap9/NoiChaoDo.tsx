import type { DoTap } from "./kieu";
import { LOP } from "./NoiChaoNguoi";

/** Áo mũ của tập "Nồi cháo đêm nào cũng vơi một bát" (`noi-chao-voi`). Khóa bắt đầu bằng "noiChao": áo lính bạc của anh Sáo, áo hoa + tạp dề chị Thơm,
 *  gi-lê len bà Mận, tóc tết hai bên (Mận bé), áo vàng + khăn xếp vàng giá Ông Hoàng Mười, khăn chàm hầu dâng, khăn nâu + áo bà Mến, áo khoác, mũ bảo hiểm. */
export const DO: Record<string, DoTap> = Object.fromEntries(Object.entries(LOP).map(([k, v]) => [k, { than: v.than, dau: v.dau }]));
