import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Cot, CuaMo, DienThoai, GheNhua, HangKhach, NenGach, NonLa, Oi, Quang, Tran, TuongVoi, useHas } from "./DongTinhChung";
import { clampX, Roi, vach } from "./DongTinhNguoi";

/* HÀNG GHẾ KHÁCH nhìn TỪ CHIẾU RA (mắt Dịu lúc đang hầu): ba hàng ghế nhựa gần hơn, cửa đền mở ra sân đêm ở giữa, cửa buồng thay áo bên phải (rèm vải, trong có điện thoại sáng),
 * mẹ Dịu (áo hoa tím, nón trên đùi) hàng hai giữa, ông Toản (sơ mi kẻ) hàng cuối lệch phải. Người ở hàng 1 y≈1500 (s .9), hàng 2 y≈1300 (.75), hàng 3 y≈1120 (.62).
 * "bo" và "chap" là CÙNG MỘT KHUÔN (cảnh 7c và 14b): cận ông Toản hàng cuối, khác nhau vài giây: khoanh tay → hạ tay → chắp → cúi nhỏ. */
const Phong: React.FC<{ children?: React.ReactNode; buong?: boolean }> = ({ children, buong }) => <g>
  <Tran y={300} toi /><TuongVoi y0={280} y1={1000} toi /><CuaMo x={380} y={360} w={320} h={640} dem />
  {buong && <g><rect x={790} y={470} width={230} height={530} fill="#1E1818" stroke="#4A2A18" strokeWidth={24} /><path d="M800 480 Q850 720 810 1000" stroke="#6E3A30" strokeWidth={36} fill="none" /><path d="M830 480 Q920 500 1010 480 L1010 1000 L900 1000 Q870 800 830 480Z" fill="#8A3A30" opacity={0.55} /><Quang x={905} y={760} r={260} k={0.9} c="#A0C8FF" /><DienThoai x={905} y={790} s={0.36} r={-12} gio="03:00" /></g>}
  <Cot x={100} y={1000} h={720} toi /><Cot x={1070} y={1000} h={720} toi />
  <NenGach y0={1000} toi /><Quang x={540} y={1800} r={900} k={0.5} c="#FF9040" />
  {children}
  <Oi k={0.5} />
</g>;
const GheBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  // cận ông Toản hàng cuối (cùng khuôn cho "bo" và "chap")
  if (has("bo") || has("chap")) {
    const t = has("chap") ? f : 0, ha = interpolate(t, [50, 95], [0, 1], clampX), ch = interpolate(t, [100, 140], [0, 1], clampX), cu = interpolate(t, [150, 185, 230], [0, 1, 0.7], clampX);
    const x = 640, y = 1560, s = 1.55;
    // khoanh tay: tay trái tới ngực phải và ngược lại; hạ: xuống đùi; chắp: hai bàn tay gặp trước ngực
    const tK: [number, number] = [x + 34 * s, y - 128 * s], pK: [number, number] = [x - 34 * s, y - 132 * s], tH: [number, number] = [x - 40 * s, y - 60 * s], pH: [number, number] = [x + 40 * s, y - 60 * s], tC: [number, number] = [x - 7, y - 150 * s], pC: [number, number] = [x + 7, y - 150 * s];
    const mix = (a: [number, number], b: [number, number], k: number): [number, number] => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    const tt = mix(mix(tK, tH, ha), tC, ch), pp = mix(mix(pK, pH, ha), pC, ch);
    return <Phong>
      <GheNhua x={200} y={1370} s={0.72} c="#2E5C9E" /><Roi who="k3" x={200} y={1372} s={0.75} quy e="neutral" mieng="neutral" mat="xuong" t={[192, 1262]} p={[208, 1262]} gt={1} gp={-1} />
      <GheNhua x={1060} y={1370} s={0.72} /><Roi who="k5" x={1060} y={1372} s={0.75} quy e="sad" mieng="neutral" mat="khoc" t={[1052, 1262]} p={[1068, 1262]} gt={1} gp={-1} />
      <GheNhua x={x} y={y - 4} s={s * 0.95} c="#2E5C9E" />
      <Roi who="toan" x={x} y={y} s={s} quy e="neutral" mieng="neutral" mat="mo" nhin={2} dau={cu * 4} cui={cu * 18} t={tt} p={pp} gt={1} gp={-1} dai={56} />
      <Roi who="me" x={-40} y={1620} s={1.3} quy lung t={[-90, 1420]} p={[10, 1420]} gt={-1} gp={1} /><NonLa x={-40} y={1560} s={0.8} r={-10} />
    </Phong>;
  }
  // ông Toản đứng dậy đi ra cửa (giữa giá Cô), mẹ Dịu quay nhìn theo
  if (has("ra")) { const k = interpolate(f, [0, 90], [0, 1], clampX); return <Phong>
    <HangKhach d={[[160, 1120, 0.6, "k3"], [340, 1120, 0.6, "k4"], [520, 1120, 0.6, "k9"]]} vai e="happy" />
    <GheNhua x={880} y={1118} s={0.58} c="#2E5C9E" />
    <Roi who="toan" x={880 - k * 300} y={1120 - k * 180} s={0.62 - k * 0.1} flip={false} lung={k > 0.25} e="neutral" mieng="neutral" mat="xuong" cui={6} t={[850 - k * 300, 1000 - k * 180]} p={[910 - k * 300, 1010 - k * 180]} gt={1} gp={-1} />
    <HangKhach d={[[80, 1300, 0.75, "k1"], [300, 1300, 0.75, "k6"], [820, 1300, 0.75, "k7"], [1040, 1300, 0.75, "k8"]]} vai e="happy" />
    <GheNhua x={560} y={1298} s={0.72} /><Roi who="me" x={560} y={1300} s={0.75} quy e="sad" mieng="neutral" mat="mo" nhin={8} dau={-10 + k * 6} t={[520, 1200]} p={[600, 1200]} gt={-1} gp={1} /><NonLa x={560} y={1260} s={0.6} r={-6} />
    <HangKhach d={[[-20, 1500, 0.9, "k2"], [230, 1500, 0.9, "k10"], [860, 1500, 0.9, "thinh"], [1120, 1500, 0.9, "k4"]]} vai e="happy" />
  </Phong>; }
  // thay: hàng ghế bình thường, mẹ với nón hàng hai, cửa buồng phải có điện thoại sáng; vai: khách vái rộ, có người khóc, bố cuối khoanh tay
  const vai = has("vai");
  return <Phong buong={has("thay")}>
    <HangKhach d={[[160, 1120, 0.6, "k3"], [340, 1120, 0.6, "k4"], [520, 1120, 0.6, "k9"], [700, 1120, 0.6, "k5"]]} vai={vai} e={vai ? "happy" : "neutral"} />
    <GheNhua x={880} y={1118} s={0.58} c="#2E5C9E" /><Roi who="toan" x={880} y={1120} s={0.62} quy e="neutral" mieng="neutral" nhin={-2} t={[902, 1040]} p={[858, 1042]} gt={1} gp={-1} />
    <HangKhach d={[[80, 1300, 0.75, "k1"], [300, 1300, 0.75, "k6"], [820, 1300, 0.75, "k7"], [1040, 1300, 0.75, "k8"]]} vai={vai} e={vai ? "happy" : "neutral"} />
    <GheNhua x={560} y={1298} s={0.72} /><Roi who="me" x={560} y={1300} s={0.75} quy e={vai ? "happy" : "neutral"} mieng="neutral" t={vai ? [550, 1130] : [520, 1220]} p={vai ? [570, 1130] : [600, 1220]} gt={vai ? -1 : 1} gp={vai ? 1 : -1} /><NonLa x={560} y={1262} s={0.62} r={-6} />
    <HangKhach d={[[-20, 1500, 0.9, "k2"], [230, 1500, 0.9, "k10"], [860, 1500, 0.9, "thinh"], [1120, 1500, 0.9, "k4"]]} vai={vai} e={vai ? "sad" : "neutral"} />
    {vai && <g>{vach(3).map((_, i) => <circle key={i} cx={868 + i * 6} cy={1370 + i * 30 + (f % 30)} r={4} fill="#C8E8FF" opacity={0.8} />)}</g>}
  </Phong>;
};
export const GHE: Record<string, BgTap> = {
  dongTinhGhe: {
    label: "Hàng ghế khách nhìn TỪ CHIẾU RA (mắt Dịu): ba hàng ghế nhựa (y 1120/1300/1500), mẹ nón hàng hai, bố Toản hàng cuối phải, cửa đền sau, cửa buồng phải",
    variants: { thay: "khách ngồi; cửa buồng phải có điện thoại sáng; nón mẹ hàng hai", vai: "khách vái rộ, có người khóc; bố cuối khoanh tay", bo: "cận ông Toản hàng cuối khoanh tay (khuôn cảnh 7)", chap: "cùng khuôn bo: khoanh tay → hạ → chắp → cúi nhỏ (cảnh 14)", ra: "ông Toản đứng dậy đi ra cửa, mẹ nhìn theo" },
    render: (v) => <GheBg variant={v} />,
  },
};
