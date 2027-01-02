import type { DoTap } from "./kieu";
import { LOP } from "./OngDoiNguoi";

/** Áo mũ, đồ cầm tay, miệng nói của tập "Thầy bảo Ông đòi mảnh vườn nhà bà tôi". Khóa bắt đầu bằng "ongDoi". Vẽ ở OngDoiNguoi.tsx (LOP).
 *  ongDoiMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy; script dựng tự gắn. */
export const DO: Record<string, DoTap> = LOP;
