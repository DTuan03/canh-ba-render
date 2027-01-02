import type { BgTap } from "./kieu";
import { AO_BG } from "./KhanPhuAo";
import { BUONG_BG } from "./KhanPhuBuong";
import { CAN_BG } from "./KhanPhuCan";
import { DEN_BG } from "./KhanPhuDen";
import { MAN_BG } from "./KhanPhuMan";
import { NHA_BG } from "./KhanPhuNha";
import { TRO_BG } from "./KhanPhuTro";

/* Bối cảnh tập khan-phu-dien-cua-ba ("Khăn phủ diện của bà", loạt Có căn, 25/12/2026). Khóa bắt đầu bằng "khanPhu".
 * Người vẽ sẵn trong nền (KhanPhuNguoi.tsx: rối Roi, khăn đội kín KhanKin / đội ngược hở mắt KhanHoMat), mở miệng theo giọng ở biến thể có "noi".
 * Đồ vật, màn hình điện thoại tự vẽ: KhanPhuChung.tsx. Mỗi file một bối cảnh: Buong (buồng bà), Tro (phòng trọ), Ao (bờ ao), Man (màn hình), Nha (sân, bếp, cổng), Den (đền bà Mến), Can (ảnh cận). */
export const CANH: Record<string, BgTap> = { ...BUONG_BG, ...TRO_BG, ...AO_BG, ...MAN_BG, ...NHA_BG, ...DEN_BG, ...CAN_BG };
