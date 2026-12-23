import type { BgTap } from "./kieu";
import { CAN_BG } from "./OngTheCan";
import { NGOAI_BG } from "./OngTheNgoai";
import { TRONG_BG } from "./OngTheTrong";

/* Bối cảnh, ảnh cận của tập "Ống thẻ ở đền mới thay, rút mười lần ra mười thẻ hạ". Khóa bắt đầu bằng "ongThe".
 * Đền bên mương, sau đền, cổng đền, chợ đồ cổ, ngõ nhà dân: OngTheNgoai.tsx · gian đền, canh hầu, nhà, buồng, hiên, viện: OngTheTrong.tsx · ảnh cận, bìa: OngTheCan.tsx · đồ dùng chung: OngTheChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...TRONG_BG, ...CAN_BG };
