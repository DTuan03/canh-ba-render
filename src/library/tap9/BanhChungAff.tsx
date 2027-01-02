import React from "react";

/* Món tiếp thị (DoAff.tsx) nạp trễ, lúc vẽ mới lấy: DoAff đọc LINE của Character ở cấp module, mà Character lại nạp tap9, nên import thẳng ở đầu file là vòng lặp. */
type Mon = typeof import("../DoAff");
const lay = <K extends "BoAmChen" | "DenDauThuyTinh" | "HopMutLac" | "ChaiRuaBat">(k: K): Mon[K] => ((p: object) => {
  const C = (require("../DoAff") as Mon)[k] as React.FC<object>;
  return <C {...p} />;
}) as unknown as Mon[K];
export const BoAmChen = lay("BoAmChen"), DenDauThuyTinh = lay("DenDauThuyTinh"), HopMutLac = lay("HopMutLac"), ChaiRuaBat = lay("ChaiRuaBat");
