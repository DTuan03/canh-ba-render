import type { BgTap } from "./kieu";
import { CAN_BG } from "./RuocCauCan";
import { DIEN_BG } from "./RuocCauDien";
import { NGOAI_BG } from "./RuocCauNgoai";
import { NHA_BG } from "./RuocCauNha";
import { PHIM_BG } from "./RuocCauPhim";

/* Bối cảnh, ảnh cận tập "ruoc-cau-ve-nuoi" (loạt Mua thần bán thánh). Mọi khóa có tiền tố ruocCau.
 * Chợ: RuocCauNgoai.tsx · nhà, nhà bà ngoại, phòng khám: RuocCauNha.tsx · điện thầy Quảng: RuocCauDien.tsx · đoạn phim đêm, phông chiếu: RuocCauPhim.tsx · ảnh cận: RuocCauCan.tsx · búp bê, mâm cơm, dàn vai: RuocCauChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...NHA_BG, ...DIEN_BG, ...PHIM_BG, ...CAN_BG };
