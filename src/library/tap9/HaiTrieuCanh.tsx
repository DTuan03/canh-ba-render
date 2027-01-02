import type { BgTap } from "./kieu";
import { CAN_BG } from "./HaiTrieuCan";
import { NGOAI_BG } from "./HaiTrieuNgoai";
import { TRONG_BG } from "./HaiTrieuTrong";

/* Bối cảnh, ảnh cận tập "hai-trieu-mot-cau" (loạt Mua thần bán thánh, đợt 3). Mọi khóa có tiền tố haiTrieu.
 * Điện, chiếu khách, phòng nước, gian nhà cụ Ấm: HaiTrieuTrong.tsx · sân có vạch vôi, cửa điện, ngõ: HaiTrieuNgoai.tsx · ảnh cận: HaiTrieuCan.tsx · ba tờ giấy, kiếm, ban thờ, dàn vai: HaiTrieuChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...TRONG_BG, ...CAN_BG };
