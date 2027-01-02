import type { DoTap } from "./kieu";
import { LOP } from "./QuyenTienNguoi";

/** Áo mũ, đồ cầm tay, miệng nói của tập "Đền quyên tám trăm triệu cứu lũ". Khóa bắt đầu bằng "quyenTien". Vẽ ở QuyenTienNguoi.tsx (LOP).
 *  quyenTienMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy; script dựng tự gắn. */
export const DO: Record<string, DoTap> = LOP;
