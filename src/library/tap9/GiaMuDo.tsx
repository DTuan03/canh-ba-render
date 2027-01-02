import type { DoTap } from "./kieu";
import { LOP } from "./GiaMuNguoi";

/** Áo mũ, đồ cầm tay, miệng nói của tập "Chú tôi giả mù tám năm ở cổng đền". Khóa bắt đầu bằng "giaMu". Vẽ ở GiaMuNguoi.tsx (LOP).
 *  giaMuMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy; script dựng tự gắn. */
export const DO: Record<string, DoTap> = LOP;
