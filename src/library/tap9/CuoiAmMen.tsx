import React from "react";
import { DenMenSan } from "../SceneryBaMen";
import type { BgTap } from "./kieu";
import { AnhNgan, AnhThao, HinhNhan, Oi, Quang, useHas } from "./CuoiAmChung";
import { Roi, useNoi } from "./CuoiAmNguoi";

/* ĐỀN BÀ MẾN ven sông Đáy (bản chuẩn denMenSan, không vẽ đền mới): hai nhà mang đôi hình nhân giấy xuống hỏi; bà Mến dặn hóa đi, ảnh ai mang về nhà nấy,
 * hai bà mẹ nhớ con thì sang nhà nhau mà ngồi. Người vẽ sẵn bằng rối Roi đè lên nền denMenSan. */
const MenBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), noi = useNoi("Men", variant);
  return (
    <g>
      {/* 29 · sân đền chiều: Xuyên bê đôi hình nhân giấy, hai bà mẹ ôm ảnh con đi theo vào */}
      {has("ngoi") && <g><DenMenSan variant="chieu" />
        <Roi who="xuyen" x={300} y={1760} s={1.6} lung t={[250, 1440]} p={[360, 1440]} />
        <HinhNhan x={250} y={1470} s={0.55} re /><HinhNhan x={360} y={1470} s={0.55} />
        <Roi who="meSung" x={600} y={1800} s={1.55} lung t={[560, 1500]} p={[650, 1500]} />
        <Roi who="meThao" x={830} y={1820} s={1.55} lung t={[790, 1500]} p={[880, 1500]} />
        <Oi k={0.3} /></g>}
      {/* 29b · gian thờ: bà Mến ngồi, đôi hình nhân dựng trên chiếu trước bà; bà nói chậm */}
      {has("trong") && <g><g transform="translate(-160 -330) scale(1.3)"><DenMenSan variant="trong" /></g>
        <Roi who="baMen" x={360} y={1640} s={2.0} quy e="neutral" mieng="neutral" o={noi * 0.3} nhin={5} />
        <HinhNhan x={640} y={1600} s={0.7} re /><HinhNhan x={780} y={1600} s={0.7} />
        <Quang x={710} y={1500} r={200} k={0.15} c="#FFF0C0" />
        <Roi who="meSung" x={130} y={2140} s={2.4} quy lung /><Roi who="meThao" x={1000} y={2140} s={2.4} quy lung />
        <Oi k={0.35} /></g>}
      {/* 29c · cận bà Mến dặn hai bà mẹ, mỗi người ôm ảnh con trong lòng (tiền cảnh) */}
      {has("san") && <g><g transform="translate(-260 -640) scale(1.5)"><DenMenSan variant="trong" /></g>
        <Roi who="baMen" x={540} y={1760} s={3.0} quy e="neutral" mieng="neutral" o={noi * 0.3} nhin={0} />
        <Roi who="meSung" x={160} y={2160} s={3.4} quy e="sad" mieng="sad" nhin={6} t={[120, 1740]} p={[250, 1740]} />
        <AnhNgan x={190} y={1720} s={0.7} />
        <Roi who="meSung" x={160} y={2160} s={3.4} quy chiTay t={[120, 1740]} p={[250, 1740]} />
        <Roi who="meThao" x={940} y={2160} s={3.4} quy e="sad" mieng="sad" nhin={-6} t={[830, 1740]} p={[960, 1740]} />
        <AnhThao x={890} y={1720} s={0.7} />
        <Roi who="meThao" x={940} y={2160} s={3.4} quy chiTay t={[830, 1740]} p={[960, 1740]} />
        <Oi k={0.4} /></g>}
    </g>
  );
};

export const MEN_BG: Record<string, BgTap> = {
  cuoiAmMen: {
    label: "Đền bà Mến (nền denMenSan) cho tập cưới âm: sân chiều mang đôi hình nhân giấy xuống, gian thờ bà Mến ngồi trước đôi hình nhân dặn hai bà mẹ; người vẽ sẵn",
    variants: { ngoi: "sân chiều, người con bê đôi hình nhân, hai bà mẹ theo sau", trong: "gian thờ, đôi hình nhân trên chiếu trước bà", san: "cận bà Mến dặn, hai bà mẹ ôm ảnh tiền cảnh", noi: "bà Mến nói" },
    outdoor: true,
    render: (v) => <MenBg variant={v} />,
  },
};
