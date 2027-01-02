import type { BgTap } from "./kieu";
import { CAN_BG } from "./OngDoiCan";
import { LANG_BG } from "./OngDoiLang";
import { NGOAI_BG } from "./OngDoiNgoai";
import { TRONG_BG } from "./OngDoiTrong";

/* Bối cảnh, ảnh cận của tập "Thầy bảo Ông đòi mảnh vườn nhà bà tôi". Khóa bắt đầu bằng "ongDoi".
 * Vườn nhãn, sân đền, hiên nhà bà Ngư, bãi sông: OngDoiNgoai.tsx · điện đền, trong nhà, bìa: OngDoiTrong.tsx
 * chợ, tiệm sửa xe, hồi ức 1986, rạp lễ động thổ: OngDoiLang.tsx · ảnh cận: OngDoiCan.tsx · đồ chung: OngDoiChung.tsx · người: OngDoiNguoi.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...TRONG_BG, ...LANG_BG, ...CAN_BG };
