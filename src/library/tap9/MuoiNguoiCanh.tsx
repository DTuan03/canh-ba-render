import type { BgTap } from "./kieu";
import { CAN_BG } from "./MuoiNguoiCan";
import { CUNG_BG } from "./MuoiNguoiCung";
import { SAN_BG } from "./MuoiNguoiSan";

/* Bối cảnh tập muoi-nguoi-mot-cai-ghe ("Mười người, một cái ghế", loạt Có căn). Khóa bắt đầu bằng "muoiNguoi".
 * muoiNguoiCung: trong cung (ban thờ, cái ghế phủ vải cạnh cung, chiếu) · muoiNguoiSan: sân đền chân đồi, xe mười sáu chỗ, mưa · muoiNguoiCan: ảnh cận (ghế, điện thoại, phong bì, giấy, bát nhang, xôi). */
export const CANH: Record<string, BgTap> = { ...CUNG_BG, ...SAN_BG, ...CAN_BG };
