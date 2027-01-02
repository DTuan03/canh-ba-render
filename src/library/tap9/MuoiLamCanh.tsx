import type { BgTap } from "./kieu";
import { CAN_BG } from "./MuoiLamCan";
import { DEN_BG } from "./MuoiLamDen";
import { NGOAI_BG } from "./MuoiLamNgoai";
import { NHA_BG } from "./MuoiLamNha";

/* Bối cảnh tập muoi-lam-nguoi-nhap. Khóa bắt đầu bằng "muoiLam".
 * Đền Cô Bé: MuoiLamDen.tsx · sân đền, rừng, đèo, ngõ, trọ, ủy ban: MuoiLamNgoai.tsx · bếp, lòng xe, hồi ức: MuoiLamNha.tsx · ảnh cận: MuoiLamCan.tsx · đồ dùng chung: MuoiLamChung.tsx */
export const CANH: Record<string, BgTap> = { ...DEN_BG, ...NGOAI_BG, ...NHA_BG, ...CAN_BG };
