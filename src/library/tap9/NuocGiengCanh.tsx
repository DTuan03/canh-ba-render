import type { BgTap } from "./kieu";
import { CAN_BG } from "./NuocGiengCan";
import { DEN_BG } from "./NuocGiengDen";
import { NGOAI_BG } from "./NuocGiengNgoai";

/** Bối cảnh, ảnh cận của tập "Nước giếng Chầu năm mươi nghìn một chai". Khóa bắt đầu bằng "nuocGieng".
 * Cổng, sân quầy, điện thờ, kho, bìa: NuocGiengDen.tsx · chợ, đường, ruộng, bụi tre, giếng cũ, lấp giếng, đập nền: NuocGiengNgoai.tsx · ảnh cận: NuocGiengCan.tsx · đồ dùng chung: NuocGiengChung.tsx */
export const CANH: Record<string, BgTap> = { ...NGOAI_BG, ...DEN_BG, ...CAN_BG };
