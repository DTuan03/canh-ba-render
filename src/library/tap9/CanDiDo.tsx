import type { DoTap } from "./kieu";
import { LOP } from "./CanDiNguoi";

/** Áo mũ, đồ cầm tay, miệng nói của tập "Thầy phán có căn đi xa". Khóa bắt đầu bằng "canDi". Vẽ ở CanDiNguoi.tsx (LOP).
 *  canDiMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy; script dựng tự gắn. */
export const DO: Record<string, DoTap> = LOP;
