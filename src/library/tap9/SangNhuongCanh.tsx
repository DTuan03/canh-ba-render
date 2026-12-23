import type { BgTap } from "./kieu";
import { CAN_BG } from "./SangNhuongCan";
import { DIEN_BG } from "./SangNhuongDien";
import { NGOAI_BG } from "./SangNhuongNgoai";
import { TRONG_BG } from "./SangNhuongTrong";

/* Bối cảnh, ảnh cận tập "sang-nhuong-dien" (loạt Mua thần bán thánh). Mọi khóa có tiền tố sangNhuong.
 * Điện, sân nhìn từ ban, gian bàn nước: SangNhuongDien.tsx · sân, cổng, bến, cầu, chuồng, nhà bà ngoại: SangNhuongNgoai.tsx · phòng trọ, buồng đêm: SangNhuongTrong.tsx · ảnh cận: SangNhuongCan.tsx · sổ, biên nhận, dàn vai: SangNhuongChung.tsx */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NGOAI_BG, ...TRONG_BG, ...CAN_BG };
