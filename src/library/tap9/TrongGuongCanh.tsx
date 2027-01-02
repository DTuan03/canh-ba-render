import type { BgTap } from "./kieu";
import { CAN } from "./TrongGuongCan";
import { GUONG } from "./TrongGuongGuong";
import { HO } from "./TrongGuongHo";
import { NHA } from "./TrongGuongNha";
import { PHONG } from "./TrongGuongPhong";
import { PHU } from "./TrongGuongPhu";
import { TANG } from "./TrongGuongTang";

/** Bối cảnh, ảnh cận của tập "Người thứ hai trong gương" (`nguoi-trong-guong`). Khóa bắt đầu bằng "trongGuong":
 *  Guong (nhìn vào gương tròn, bộ chủ đạo) · Phong (cùng phòng, nhìn ngược từ gương ra) · Tang (nhà tang lễ) · Nha (buồng Hân, phòng trọ, nhà bà Nhuần) · Ho (Hồ Tây, sân phủ) · Phu (trong phủ) · Can (ảnh cận). */
export const CANH: Record<string, BgTap> = { ...GUONG, ...PHONG, ...TANG, ...NHA, ...HO, ...PHU, ...CAN };
