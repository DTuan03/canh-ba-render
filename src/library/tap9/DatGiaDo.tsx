import type { DoTap } from "./kieu";
import { LOP } from "./DatGiaNguoi";

/** Áo mũ, miệng nói của tập "Điện nhận đặt giá trước". Khóa bắt đầu bằng "datGia". Vẽ ở DatGiaNguoi.tsx (LOP).
 *  datGiaMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy. */
export const DO: Record<string, DoTap> = LOP;
