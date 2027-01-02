import type { BgTap } from "./kieu";
import { CAN_BG } from "./CuoiAmCan";
import { CUOI_BG } from "./CuoiAmCuoi";
import { DIEN_BG } from "./CuoiAmDien";
import { MEN_BG } from "./CuoiAmMen";
import { NGOAI_BG } from "./CuoiAmNgoai";
import { NHA_BG } from "./CuoiAmNha";

/** Bối cảnh, ảnh cận của tập "Em gái mất, nhà tôi làm đám cưới âm" (`cuoi-am-em-gai`). Khóa bắt đầu bằng "cuoiAm".
 * Nhà Xuyên: CuoiAmNha.tsx · cổng khu công nghiệp, bệnh viện, quán bánh cuốn, đầu ngõ ven đê, ngân hàng, ủy ban: CuoiAmNgoai.tsx
 * điện thầy Triển ban ngày: CuoiAmDien.tsx · đêm cưới ở điện: CuoiAmCuoi.tsx · đền bà Mến: CuoiAmMen.tsx · ảnh cận: CuoiAmCan.tsx
 * đồ vật dùng chung: CuoiAmChung.tsx · người, áo mũ, dàn vai: CuoiAmNguoi.tsx */
export const CANH: Record<string, BgTap> = { ...NHA_BG, ...NGOAI_BG, ...DIEN_BG, ...CUOI_BG, ...MEN_BG, ...CAN_BG };
