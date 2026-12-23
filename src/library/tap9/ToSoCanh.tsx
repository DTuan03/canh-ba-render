import type { BgTap } from "./kieu";
import { CAN_BG } from "./ToSoCan";
import { DIEN_BG } from "./ToSoDien";
import { NGOAI_BG } from "./ToSoNgoai";

/* Bối cảnh, ảnh cận tập "to-so-chua-doc" (loạt Mua thần bán thánh). Mọi khóa có tiền tố toSo.
 * Trong điện: ToSoDien.tsx · ngoài điện: ToSoNgoai.tsx · ảnh cận: ToSoCan.tsx · đồ dùng chung (hòm, sớ, loa, áo len): ToSoChung.tsx */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NGOAI_BG, ...CAN_BG };
