import type { BgTap } from "./kieu";
import { CAN_BG } from "./CheThayCan";
import { DIEN_BG } from "./CheThayDien";
import { KHAC_BG } from "./CheThayKhac";
import { NGO_BG } from "./CheThayNgo";
import { TRONG_BG } from "./CheThayTrong";

/** Bối cảnh, ảnh cận của tập "Tôi chê thầy một câu trên mạng". Khóa bắt đầu bằng "cheThay".
 * Ngõ, nhà số 14, bìa: CheThayNgo.tsx · trong nhà: CheThayTrong.tsx · điện thầy Sính: CheThayDien.tsx · tiệm, lớp, đồn, ngày xưa: CheThayKhac.tsx · ảnh cận: CheThayCan.tsx · đồ chung: CheThayChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGO_BG, ...TRONG_BG, ...DIEN_BG, ...KHAC_BG, ...CAN_BG };
