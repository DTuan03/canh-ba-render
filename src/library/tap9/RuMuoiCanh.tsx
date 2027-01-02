import type { BgTap } from "./kieu";
import { CAN_BG } from "./RuMuoiCan";
import { DIEN_BG } from "./RuMuoiDien";
import { MO_BG } from "./RuMuoiMo";
import { NGOAI_BG } from "./RuMuoiNgoai";
import { TRONG_BG } from "./RuMuoiTrong";

/* Bối cảnh, ảnh cận tập "ru-du-muoi-nguoi" (loạt Mua thần bán thánh). Mọi khóa có tiền tố ruMuoi.
 * Khu trọ, phố, cổng: RuMuoiNgoai.tsx · trong nhà: RuMuoiTrong.tsx · điện bà Điền, đàn mở phủ: RuMuoiDien.tsx · giấc mơ cái dốc: RuMuoiMo.tsx · ảnh cận: RuMuoiCan.tsx · vở, chóe, dây chun, dàn vai: RuMuoiChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...TRONG_BG, ...DIEN_BG, ...MO_BG, ...CAN_BG };
