import React from "react";
import type { BgTap } from "./kieu";
import { Noi } from "./AnGioNguoi";
import { MAM } from "./AnGioMam";
import { SAN } from "./AnGioSan";
const VE: Record<string, React.FC<{ v: string[] }>> = { ...MAM, ...SAN };
/** cảnh ngồi quanh mâm: nâng cả hình lên để phụ đề (y≈1690) nằm dưới mâm */
const NANG = new Set(["khach", "loan", "thang", "doiMam", "ghe", "canChen", "rotRuou", "doiXoay", "imNghe", "motMinh"]);
const Bg: React.FC<{ variant?: string }> = ({ variant = "khan" }) => { const v = variant.split(/\s+/), K = VE[v[0]]; if (!K) throw new Error("anGio: " + variant); return <Noi>{NANG.has(v[0]) ? <g transform="translate(0 -120)"><K v={v} /></g> : <K v={v} />}</Noi>; };
export const CANH: Record<string, BgTap> = { anGio: { label: "tạm", variants: { ...Object.fromEntries(Object.keys(VE).map((k) => [k, k])), anh: "kiểu", aoMuc: "kiểu", au: "kiểu", ba: "kiểu", bi: "kiểu", buon: "kiểu", buong: "kiểu", chat: "kiểu", chau: "kiểu", chi: "kiểu", co: "kiểu", cung: "kiểu", cuoi: "kiểu", dat: "kiểu", doi: "kiểu", em: "kiểu", gan: "kiểu", gat: "kiểu", gian: "kiểu", giay: "kiểu", goi: "kiểu", guong: "kiểu", hai: "kiểu", happy: "kiểu", hop: "kiểu", huych: "kiểu", keo: "kiểu", khach: "kiểu", loan: "kiểu", luoc: "kiểu", luom: "kiểu", mam: "kiểu", muc: "kiểu", mung: "kiểu", nai: "kiểu", nghi: "kiểu", nguc: "kiểu", nhin: "kiểu", noi: "kiểu", phai: "kiểu", quay: "kiểu", rau: "kiểu", sad: "kiểu", san: "kiểu", say: "kiểu", so: "kiểu", thang: "kiểu", tho: "kiểu", trai: "kiểu", u: "kiểu", x: "kiểu", xa: "kiểu", xe: "kiểu", xua: "kiểu", xuong: "kiểu" }, render: (variant) => <Bg variant={variant} /> } };
