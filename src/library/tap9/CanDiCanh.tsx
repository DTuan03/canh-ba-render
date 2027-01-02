import type { BgTap } from "./kieu";
import { CAN_BG } from "./CanDiCan";
import { DIEN_BG } from "./CanDiDien";
import { NGOAI_BG } from "./CanDiNgoai";
import { SAN_BG } from "./CanDiSan";
import { TRONG_BG } from "./CanDiTrong";

/* Bối cảnh, ảnh cận của tập "Thầy phán có căn đi xa". Khóa bắt đầu bằng "canDi".
 * Sân điện đêm tiễn đoàn, bìa: CanDiSan.tsx · điện thầy Lý: CanDiDien.tsx · xóm, ngõ, cổng, hiên, sân bay, công an: CanDiNgoai.tsx
 * nhà ông Thìn, ngân hàng, lớp học, văn phòng: CanDiTrong.tsx · ảnh cận: CanDiCan.tsx · đồ chung: CanDiChung.tsx · người: CanDiNguoi.tsx */
export const CANH: Record<string, BgTap> = { ...SAN_BG, ...DIEN_BG, ...NGOAI_BG, ...TRONG_BG, ...CAN_BG };
