import type { BgTap } from "./kieu";
import { CAN_BG } from "./KhocThueCan";
import { DIEN_BG } from "./KhocThueDien";
import { NGOAI_BG } from "./KhocThueNgoai";
import { TRONG_BG } from "./KhocThueTrong";

/* Bối cảnh, ảnh cận tập "khoc-thue" (loạt Mua thần bán thánh). Mọi khóa có tiền tố khocThue.
 * Điện cậu Tường: KhocThueDien.tsx · chợ, phố, đê, cổng viện, ruộng, cổng nhà chị Nụ: KhocThueNgoai.tsx · bệnh viện, trụ sở xã: KhocThueTrong.tsx · ảnh cận: KhocThueCan.tsx · khăn tím, mặt Loan, dàn vai: KhocThueChung.tsx */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NGOAI_BG, ...TRONG_BG, ...CAN_BG };
