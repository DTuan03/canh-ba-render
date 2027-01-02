import type { BgTap } from "./kieu";
import { CAN_BG } from "./DuaBeCan";
import { NGOAI_BG } from "./DuaBeNgoai";
import { TRONG_BG } from "./DuaBeTrong";

/* Bối cảnh tập dua-be-chua-ten. Khóa bắt đầu bằng "duaBe".
 * Bến sông, lán hầu, giấc mơ: DuaBeNgoai.tsx · trong nhà: DuaBeTrong.tsx · ảnh cận: DuaBeCan.tsx · đồ dùng chung: DuaBeChung.tsx */
export const CANH: Record<string, BgTap> = { ...TRONG_BG, ...NGOAI_BG, ...CAN_BG };
