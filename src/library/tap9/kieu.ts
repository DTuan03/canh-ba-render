import type React from "react";

/** Một bối cảnh của tập (giống BgDef trong registry.tsx) */
export type BgTap = { label: string; variants?: Record<string, string>; outdoor?: boolean; render: (variant?: string) => React.ReactNode };

/** Món riêng của tập, vẽ đè lên nhân vật. Trong K.CAST: "tap": "<khóa>" (nhiều khóa cách nhau dấu cách) cho than/dau/truoc;
 *  "prop": "tap:<khóa>" cho tay (tay phải; "propL" là tay trái). Hệ tọa độ: đầu tâm (100,84) bán kính 50, thân x 54–146, y 140–260. */
export type DoTap = {
  /** đồ cầm tay: gốc (0,0) = bàn tay, trục luôn thẳng đứng */
  tay?: React.FC<{ f: number }>;
  /** áo khoác, hoa văn vẽ đè lên thân, dưới tay và đầu */
  than?: React.FC<{ f: number; back: boolean }>;
  /** mũ, khăn, khẩu trang: vẽ đè lên đầu, nghiêng theo đầu */
  dau?: React.FC<{ f: number; back: boolean }>;
  /** vật ôm trước người, vẽ trên cùng (không vẽ khi quay lưng) */
  truoc?: React.FC<{ f: number }>;
};
