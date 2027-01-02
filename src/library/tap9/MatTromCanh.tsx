import type { BgTap } from "./kieu";
import { CAN_BG } from "./MatTromCan";
import { DEN_BG } from "./MatTromDen";
import { LAN_BG } from "./MatTromLan";
import { NGOAI_BG } from "./MatTromNgoai";

/* Bối cảnh, ảnh cận của tập "Mất trộm lên đền hỏi, lần nào Ông cũng chỉ đúng chỗ". Khóa bắt đầu bằng "matTrom".
 * Điện, sân, gian sau đền: MatTromDen.tsx · bãi, ngõ, nhà ông Bổng, đường, bụi tre, xã: MatTromNgoai.tsx · lán vịt bên trong: MatTromLan.tsx · ảnh cận: MatTromCan.tsx
 * Đồ chung (xe ba bánh, ghế đỏ, trâu đồng, đôi hèo, vở): MatTromChung.tsx · người: MatTromNguoi.tsx
 * Bìa: matTromDen biến thể "canh dong bongChi hapGia". */
export const CANH: Record<string, BgTap> = { ...DEN_BG, ...NGOAI_BG, ...LAN_BG, ...CAN_BG };
