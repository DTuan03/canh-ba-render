import type { BgTap } from "./kieu";
import { DIEN_BG } from "./ChuOngDien";
import { NGOAI_BG } from "./ChuOngNgoai";
import { NHA_BG } from "./ChuOngNha";
import { CAN_BG } from "./ChuOngCan";

/** Bối cảnh, ảnh cận của tập "Chữ Ông Hoàng Chín viết lúc ngự, hai triệu một chữ". Khóa bắt đầu bằng "chuOng".
 *  Vẽ ở ChuOngDien.tsx (điện), ChuOngNgoai.tsx (làng, sân điện, cửa Cờn, hậu điện), ChuOngNha.tsx (nhà bố mẹ tôi, nhà ông giáo), ChuOngCan.tsx (ảnh cận);
 *  chữ Phúc, Lộc, An vẽ tay và đồ vật chứng ở ChuOngChu.tsx; người ở ChuOngNguoi.tsx. */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NGOAI_BG, ...NHA_BG, ...CAN_BG };
