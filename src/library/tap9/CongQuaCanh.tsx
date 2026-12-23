import type { BgTap } from "./kieu";
import { CAN_BG } from "./CongQuaCan";
import { DIEN_BG } from "./CongQuaDien";
import { NHA_BG } from "./CongQuaNha";
import { PHONG_BG } from "./CongQuaPhong";
import { QUAN_BG } from "./CongQuaQuan";

/* Bối cảnh, ảnh cận tập "ba-nam-cong-qua" (loạt Mua thần bán thánh). Mọi khóa có tiền tố congQua.
 * Phòng trọ, cửa sau: CongQuaPhong.tsx · nhà Mây, giấc mơ rừng: CongQuaNha.tsx · điện, đêm hầu: CongQuaDien.tsx · quán cơm: CongQuaQuan.tsx · ảnh cận: CongQuaCan.tsx · đồ vật, dàn vai: CongQuaChung.tsx */
export const CANH: Record<string, BgTap> = { ...PHONG_BG, ...NHA_BG, ...DIEN_BG, ...QUAN_BG, ...CAN_BG };
