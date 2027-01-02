import type { BgTap } from "./kieu";
import { CAN } from "./NoiChaoCan";
import { DEN } from "./NoiChaoDen";
import { NGOAI } from "./NoiChaoNgoai";
import { RA } from "./NoiChaoRa";
import { VAO } from "./NoiChaoVao";

/** Bối cảnh, ảnh cận của tập "Nồi cháo đêm nào cũng vơi một bát" (`noi-chao-voi`). Khóa bắt đầu bằng "noiChao".
 *  noiChaoRa (quán nhìn ra) · noiChaoVan (ván ô ăn quan) · noiChaoVao (quán nhìn vào) · noiChaoBep · noiChaoNgoai · noiChaoDen · noiChaoCan.
 *  Người vẽ sẵn trong nền (NoiChaoNguoi.tsx). Script dựng: scripts/build-noi-chao-voi.py */
export const CANH: Record<string, BgTap> = { ...RA, ...VAO, ...NGOAI, ...DEN, ...CAN };
