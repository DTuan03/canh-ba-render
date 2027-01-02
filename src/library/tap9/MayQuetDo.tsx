import type { DoTap } from "./kieu";
import { LOP } from "./MayQuetNguoi";

/** Áo mũ, đồ cầm tay, miệng nói của tập "Thầy xem căn bằng máy quét vân tay". Khóa bắt đầu bằng "mayQuet". Vẽ ở MayQuetNguoi.tsx (LOP).
 *  mayQuetMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy; script dựng tự gắn. */
export const DO: Record<string, DoTap> = LOP;
