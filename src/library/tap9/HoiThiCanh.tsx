import type { BgTap } from "./kieu";
import { CAN_BG } from "./HoiThiCan";
import { NGOAI_BG } from "./HoiThiNgoai";
import { SAN_BG } from "./HoiThiSan";

/* Bối cảnh, ảnh cận của tập "Hội thi hầu đồng, giải nhất đã có tên trước ngày thi". Khóa bắt đầu bằng "hoiThi".
 * Sân khấu, bàn giám khảo, hậu trường, bìa: HoiThiSan.tsx · trại gà, buồng, hiệu in, phòng làm việc, điện nhỏ: HoiThiNgoai.tsx · ảnh cận: HoiThiCan.tsx · đồ chung, dàn vai vẽ sẵn: HoiThiChung.tsx */
export const CANH: Record<string, BgTap> = { ...SAN_BG, ...NGOAI_BG, ...CAN_BG };
