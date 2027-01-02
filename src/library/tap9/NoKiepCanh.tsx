import type { BgTap } from "./kieu";
import { CAN_BG } from "./NoKiepCan";
import { DIEN_BG } from "./NoKiepDien";
import { NGOAI_BG } from "./NoKiepNgoai";

/* Bối cảnh tập "Nợ kiếp trước, trả góp mười hai tháng" (22/12/2026). Mọi khóa có tiền tố noKiep. */
export const CANH: Record<string, BgTap> = { ...DIEN_BG, ...NGOAI_BG, ...CAN_BG };
