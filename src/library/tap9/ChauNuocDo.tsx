import type { DoTap } from "./kieu";
import { LOP } from "./ChauNuocNguoi";

/** Áo mũ, miệng nói của tập "Chồng tôi trục vong bằng chậu nước". Khóa bắt đầu bằng "chauNuoc". Vẽ ở ChauNuocNguoi.tsx (LOP).
 *  chauNuocMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy. */
export const DO: Record<string, DoTap> = LOP;
