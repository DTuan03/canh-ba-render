import React from "react";
import type { DoTap } from "./kieu";
import { AoLen, AoTram, AoVien, AoXuyen, Khan, Quat, TapDe, TocVien } from "./VoHaiChung";

/* Áo mũ, đồ cầm tay tập vo-hai-thanh-bao. Khóa bắt đầu bằng "voHai". */
export const DO: Record<string, DoTap> = {
  /** áo kẻ vàng nghệ cổ sáng của chị Xuyến */ voHaiAoXuyen: { than: ({ back }) => (back ? null : <AoXuyen />) },
  /** tạp dề xanh rêu bán bún */ voHaiTapDe: { than: ({ back }) => (back ? null : <TapDe />) },
  /** áo xanh cổ trắng mùa hè của Trâm */ voHaiAoTram: { than: ({ back }) => (back ? null : <AoTram />) },
  /** áo len xanh cổ lọ của Trâm (cảnh trước Tết) */ voHaiAoLen: { than: ({ back }) => (back ? null : <AoLen />) },
  /** áo sơ mi trắng và tóc rẽ ngôi của Viễn */ voHaiAoVien: { than: ({ back }) => (back ? null : <AoVien />) }, voHaiTocVien: { dau: ({ back }) => (back ? null : <TocVien />) },
  /** khăn vấn hồng cài hoa đào giá Cô Chín */ voHaiKhan: { dau: ({ f, back }) => <Khan f={f} back={back} /> },
  /** quạt lông hồng xòe / khép */ voHaiQuat: { tay: () => <Quat s={0.95} /> }, voHaiQuatKhep: { tay: () => <Quat s={0.95} mo={0} /> },
};
