import type { BgTap } from "./kieu";
import { CAN_BG } from "./GiaMuCan";
import { NGOAI_BG } from "./GiaMuNgoai";
import { SAN_BG } from "./GiaMuSan";

/* Bối cảnh, ảnh cận của tập "Chú tôi giả mù tám năm ở cổng đền". Khóa bắt đầu bằng "giaMu".
 * Sân đền, canh hầu trên sập, bìa: GiaMuSan.tsx · bậc đá, cổng, nhà lá, suối, rừng, phòng khám: GiaMuNgoai.tsx · ảnh cận: GiaMuCan.tsx · đồ chung: GiaMuChung.tsx · người: GiaMuNguoi.tsx */
export const CANH: Record<string, BgTap> = { ...SAN_BG, ...NGOAI_BG, ...CAN_BG };
