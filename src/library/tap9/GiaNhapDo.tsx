import type { DoTap } from "./kieu";
import { LOP } from "./GiaNhapNguoi";

/** Áo mũ, miệng nói của tập gia-nhap-me-chong. Khóa bắt đầu bằng "giaNhap". Vẽ ở GiaNhapNguoi.tsx (LOP).
 *  giaNhapMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy; script dựng tự gắn. */
export const DO: Record<string, DoTap> = LOP;
