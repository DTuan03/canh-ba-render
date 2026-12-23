import type { BgTap } from "./kieu";
import { CAN_BG } from "./AoHoaCan";
import { DIEN_BG } from "./AoHoaDien";
import { NHA_BG } from "./AoHoaNha";
import { TIEC_BG } from "./AoHoaTiec";

/* Bối cảnh tập ao-da-hoa. Khóa bắt đầu bằng "aoHoa".
 * Nhà, quê: AoHoaNha.tsx · trường, điện thầy Tấn: AoHoaDien.tsx · đêm tiệc Cô Bơ: AoHoaTiec.tsx · ảnh cận: AoHoaCan.tsx · đồ dùng chung: AoHoaChung.tsx · dàn vai: AoHoaVai.json */
export const CANH: Record<string, BgTap> = { ...NHA_BG, ...DIEN_BG, ...TIEC_BG, ...CAN_BG };
