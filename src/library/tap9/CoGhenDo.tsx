import type { DoTap } from "./kieu";
import { LOP } from "./CoGhenNguoi";

/** Áo mũ, đồ cầm tay của tập "Tôi đi lễ đền khác, thầy bảo Cô ghen". Khóa bắt đầu bằng "coGhen". Vẽ ở CoGhenNguoi.tsx (LOP).
 *  coGhenMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy; script dựng tự gắn. */
export const DO: Record<string, DoTap> = LOP;
