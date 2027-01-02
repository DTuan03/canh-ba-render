import type { DoTap } from "./kieu";
import { LOP } from "./BocThamNguoi";

/** Áo mũ, đồ cầm tay, miệng nói của tập "Bốc thăm lộc Cô". Khóa bắt đầu bằng "bocTham". Vẽ ở BocThamNguoi.tsx (LOP).
 *  bocThamMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy. */
export const DO: Record<string, DoTap> = LOP;
