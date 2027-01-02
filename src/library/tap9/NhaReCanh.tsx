import type { BgTap } from "./kieu";
import { CAN_BG } from "./NhaReCan";
import { NGOAI_BG } from "./NhaReNgoai";
import { PHONG_BG } from "./NhaRePhong";

/* Bối cảnh tập nha-re-co-dien. Khóa bắt đầu bằng "nhaRe".
 * Phòng điện, hành lang, phòng khách: NhaRePhong.tsx · ngoài nhà, xe khách, phường: NhaReNgoai.tsx · ảnh cận: NhaReCan.tsx · đồ dùng chung: NhaReChung.tsx */
export const CANH: Record<string, BgTap> = { ...PHONG_BG, ...NGOAI_BG, ...CAN_BG };
