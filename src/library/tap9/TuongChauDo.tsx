import type { DoTap } from "./kieu";
import { LOP } from "./TuongChauNguoi";

/** Áo mũ, miệng nói của tập "Tượng Chầu biến khỏi đền". Khóa bắt đầu bằng "tuongChau". Vẽ ở TuongChauNguoi.tsx (LOP).
 *  tuongChauMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy; script dựng tự gắn. */
export const DO: Record<string, DoTap> = LOP;
