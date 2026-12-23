import type { DoTap } from "./kieu";
import { LOP, mieng } from "./KhanThayChung";

/* Áo mũ, đồ cầm tay tập khan-con-the-me. Khóa bắt đầu bằng "khanThay". Vẽ ở KhanThayChung.tsx (LOP).
 * khanThayMieng<số cảnh story>: miệng nghiêm khi nói (khung bắt đầu, khung hết, màu da), dùng ở MIENG trong scripts/build-khan-con-the-me.py */
export const DO: Record<string, DoTap> = {
  ...LOP,
  khanThayMieng16: mieng(5, 100, "#F2D0B0"), khanThayMieng17: mieng(5, 47, "#EBC3A0"), khanThayMieng27: mieng(5, 165, "#E2B088"), khanThayMieng28: mieng(5, 114, "#F2D0B0"), khanThayMieng29: mieng(5, 106, "#EBC3A0"), khanThayMieng30: mieng(5, 96, "#EBC3A0"), khanThayMieng35: mieng(42, 111, "#DDB08A"), khanThayMieng41: mieng(5, 79, "#F2D0B0"), khanThayMieng43: mieng(5, 268, "#E4BA94"), khanThayMieng46: mieng(5, 240, "#DDB08A"), khanThayMieng52: mieng(5, 202, "#F3D7BE"), khanThayMieng53: mieng(5, 179, "#F3D7BE"), khanThayMieng57: mieng(5, 172, "#DDB08A"), khanThayMieng62: mieng(5, 222, "#EBC3A0"),
};
