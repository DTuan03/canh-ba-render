import { CAN_BG } from "./BaoDoCan";
import { NGOAI_BG } from "./BaoDoNgoai";
import { TRONG_BG } from "./BaoDoTrong";
import type { BgTap } from "./kieu";

/* Bối cảnh, ảnh cận tập "le-bao-do" (loạt Mua thần bán thánh). Mọi khóa có tiền tố baoDo.
 * Điện, buồng học, ban thờ nhà: BaoDoTrong.tsx · sân, đường, bãi ve chai, trường: BaoDoNgoai.tsx · ảnh cận: BaoDoCan.tsx · dàn vai, sổ, bùa, chữ bút lông: BaoDoChung.tsx · bàn, đồ cầm tay: BaoDoDo.tsx */
export const CANH: Record<string, BgTap> = { ...TRONG_BG, ...NGOAI_BG, ...CAN_BG };
