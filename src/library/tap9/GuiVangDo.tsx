import type { DoTap } from "./kieu";
import { LOP } from "./GuiVangNguoi";

/** Áo mũ, miệng nói của tập "Bà tôi gửi vàng lên ban cho Bà Chúa Kho giữ". Khóa bắt đầu bằng "guiVang". Vẽ ở GuiVangNguoi.tsx (LOP).
 *  guiVangMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy. */
export const DO: Record<string, DoTap> = LOP;
