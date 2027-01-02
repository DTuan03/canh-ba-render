import type { BgTap } from "./kieu";
import { BAN } from "./DongTinhBan";
import { BUONG } from "./DongTinhBuong";
import { CAN } from "./DongTinhCan";
import { DEN } from "./DongTinhDen";
import { GHE } from "./DongTinhGhe";
import { NGOAI } from "./DongTinhNgoai";
import { NHA } from "./DongTinhNha";

/* Tập "Đồng tỉnh" (dong-tinh, loạt Có căn, 25/12/2026): một canh hầu kể hai lần. Bối cảnh (khóa dongTinh…):
 * dongTinhDen   gian đền nhìn TỪ BAN RA (lần một, mắt Dịu: người hầu quay mặt về máy, hàng ghế, bố, mẹ sau lưng)
 * dongTinhBan   gian đền nhìn VÀO BAN từ góc ông Vịnh (lần hai: lưng ông Vịnh + đàn tiền cảnh, Dịu trên chiếu, ban thờ, khay mồi)
 * dongTinhGhe   hàng ghế khách nhìn từ chiếu ra (khuôn bố khoanh tay / chắp tay)
 * dongTinhBuong buồng thay áo sau đền · dongTinhNgoai ngoài đền ven đê · dongTinhNha nhà Dịu · dongTinhCan ảnh cận
 * Người vẽ sẵn trong nền (DongTinhNguoi.tsx), đồ vật DongTinhChung.tsx. Script dựng: scripts/build-dong-tinh.py */
export const CANH: Record<string, BgTap> = { ...DEN, ...BAN, ...GHE, ...BUONG, ...NGOAI, ...NHA, ...CAN };
