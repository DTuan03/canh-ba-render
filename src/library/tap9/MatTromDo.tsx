import type { DoTap } from "./kieu";
import { LOP } from "./MatTromNguoi";

/** Áo mũ, đồ cầm tay, miệng nói của tập "Mất trộm lên đền hỏi, lần nào Ông cũng chỉ đúng chỗ". Khóa bắt đầu bằng "matTrom". Vẽ ở MatTromNguoi.tsx (LOP).
 *  matTromMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng cảnh ấy; script dựng tự gắn. */
export const DO: Record<string, DoTap> = LOP;
