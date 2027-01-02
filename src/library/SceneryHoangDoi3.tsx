import React from "react";
import { LN, NamXoi } from "./HoangDoiDo";
import { DenMenSan } from "./SceneryBaMen";
import { HoangDoiBep, HoangDoiDien, HoangDoiDuong, useHas } from "./SceneryHoangDoi";
import { HoangDoiBac, HoangDoiCam, HoangDoiCho, HoangDoiDay, HoangDoiNha, HoangDoiTiem, HoangDoiTruong } from "./SceneryHoangDoi2";
import { HOANG_DOI_CAN, HoangDoiCan } from "./SceneryHoangDoiCan";

/* Đăng ký bối cảnh tập "Vay trăm triệu hầu cho bằng bạn" (Ông Hoàng Đôi, 15/12/2026). */

/** Gian thờ đền bà Mến (denMenSan, trong) có lễ mọn: le = đĩa xôi, nải chuối, chén nước · xoi = đúng một nắm xôi bốc hơi */
const HoangDoiDen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  return (
    <g>
      <DenMenSan variant="trong" />
      <g transform="translate(540 1330)">
        <path d="M-210 0 H210 L236 96 H-236Z" fill="#9A5A32" stroke={LN} strokeWidth={6} /><path d="M-190 96 V150 M190 96 V150" stroke="#6A3A20" strokeWidth={24} /><path d="M-222 48 H222" stroke="#C88A50" strokeWidth={6} />
        {has("le") && (
          <g>
            <g transform="translate(0 36)"><ellipse rx={92} ry={18} fill="#F4F2EA" stroke={LN} strokeWidth={5} /><path d="M-70 -4 Q-60 -78 0 -84 Q60 -78 70 -4 Q0 16 -70 -4Z" fill="#F0DE9C" stroke={LN} strokeWidth={5} />{Array.from({ length: 22 }).map((_, i) => <ellipse key={i} cx={-48 + ((i * 37) % 96)} cy={-58 + ((i * 23) % 48)} rx={6} ry={4} fill={i % 4 ? "#FFF8DC" : "#C89A3A"} />)}</g>
            <g transform="translate(-146 40)">{[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 0 Q-16 -60 18 -84 Q36 -40 20 0Z" transform={`rotate(${-50 + i * 24}) translate(-8 0)`} fill={i % 2 ? "#D8C040" : "#E8D058"} stroke={LN} strokeWidth={4} />)}</g>
            <g transform="translate(150 44)"><path d="M-30 -38 H30 L22 0 H-22Z" fill="#EEF2F4" stroke={LN} strokeWidth={5} /><ellipse cy={-38} rx={30} ry={8} fill="#A8D0E0" stroke={LN} strokeWidth={4} /><path d="M-22 -18 q22 10 44 0" stroke="#2E62B4" strokeWidth={4} fill="none" /></g>
          </g>
        )}
        {has("xoi") && <g transform="translate(0 40)"><ellipse rx={120} ry={20} fill="#F4F2EA" stroke={LN} strokeWidth={5} /><NamXoi s={0.62} khoi /></g>}
      </g>
    </g>
  );
};

export const HD_BACKGROUNDS: Record<string, { label: string; outdoor?: boolean; variants?: Record<string, string>; render: (v?: string) => React.ReactNode }> = {
  hoangDoiDien: {
    label: "Điện tư nhân nhà bà đồng giàu, đêm hầu: hai hàng mười hai mâm lễ cao chạm trần, thảm đỏ, ban thờ, đèn nháy (đứng giữa thảm y≈1560 size 560; có khach thì chữ để captionTop≈1600)",
    variants: { khach: "người ngồi dưới giơ điện thoại", ha: "(với khach) điện thoại hạ xuống lần lượt", sau: "quay về cuối điện: cửa bếp tối, sào áo hầu", khoi: "(với sau) khói trầm xanh bay từ bếp", moc: "(với sau) sào áo trống", tat: "hương tắt hết", rap: "nến rạp xuống", nhac: "cung văn, trống bên trái", bong: "bóng vị tướng trên tường", bung: "giấy bóng bung ra", bungXong: "mâm đã bung, lộ biên nhận", trongMam: "không có mâm", it: "bớt đôi mâm gần nhất", ong: "Ông Hoàng Đôi gõ hèo giữa điện", ongSau: "Ông đứng phía sau", ao: "mười hai bộ áo không người đứng thành hàng", hien: "(với ao) áo hiện lần lượt", chi: "hàng áo giơ tay áo chỉ sang phải", tuBep: "nhìn từ bếp tối ra cửa, điện sáng phía sau", toi: "tối bớt" },
    render: (v) => <HoangDoiDien variant={v} />,
  },
  hoangDoiBep: {
    label: "Bếp sau điện: chõ xôi bốc hơi, chồng mâm đồng, két nước ngọt, cửa nhìn lên điện (ngồi trên két sit x≈0.74 y≈1410 size 520; đứng y≈1660)",
    variants: { xoi: "nắm xôi trên ghế con", khongKet: "không có két", heo: "đôi hèo rơi xuống nền", cua: "người đứng ở cửa giơ máy", ha: "(với cua) hạ máy", ong: "Ông Hoàng Đôi hiện từ hơi nắm xôi (captionTop≈1600)", hien: "(với ong) hiện dần" },
    render: (v) => <HoangDoiBep variant={v} />,
  },
  hoangDoiDuong: { label: "Đường làng đêm trăng sương: mười hai bộ áo hầu không người nối nhau đi xa (captionTop≈300)", render: (v) => <HoangDoiDuong variant={v} /> },
  hoangDoiNha: {
    label: "Phòng nhà cấp bốn của nữ công nhân: tủ gỗ, giường, bàn thờ nhỏ, đồng hồ (đứng y≈1640 size 640, x≈0.3)",
    variants: { ngay: "ban ngày", dem: "đêm", pin: "tắt đèn, ánh đèn pin", theu: "máy khâu, áo xanh đang thêu, bàn học", treo: "áo hầu đỏ treo cánh tủ, hơi lạnh", khoa: "tủ khóa", gap: "áo đỏ tự gập giữa nền", xong: "(với gap) đã gập xong", tuMo: "tủ mở, áo xanh thêu", tien: "chiếu trải tiền", g13: "đồng hồ 13 giờ", canhba: "đồng hồ canh ba" },
    render: (v) => <HoangDoiNha variant={v} />,
  },
  hoangDoiBac: {
    label: "Bậc cửa nhà cấp bốn, sáng sớm (đứng trong cửa y≈1330 size 640; ngồi bậc sit y≈1480)",
    variants: { mo: "cửa mở", dem: "đêm", nang: "nắng, ghế gỗ bên trái", ao: "bộ áo đỏ gấp vuông trên bậc", giay: "(với ao) biên nhận trong nếp", tiem: "cửa hàng áo đã đóng, áo tím" },
    render: (v) => <HoangDoiBac variant={v} />,
  },
  hoangDoiDay: { label: "Dãy nhà công nhân cạnh khu công nghiệp, chạng vạng (đứng y≈1700)", variants: { sang: "sáng sớm", xe: "(với sang) hai người đi xe máy ở cổng, giấy xé rơi" }, render: (v) => <HoangDoiDay variant={v} /> },
  hoangDoiTiem: { label: "Cửa hàng bán và cho thuê áo hầu, hai sào áo rực rỡ (đứng y≈1760 size 640)", variants: { gan: "máy lại gần" }, render: (v) => <HoangDoiTiem variant={v} /> },
  hoangDoiCam: { label: "Hiệu cầm đồ: kệ đồ cầm gắn thẻ, quầy song sắt, giấy bán nhà đã ký sẵn một ô (người đứng x≈0.15 y≈1860 size 780)", render: (v) => <HoangDoiCam variant={v} /> },
  hoangDoiCho: { label: "Chợ đầu mối ba giờ sáng: thằng con đội bao hàng to hơn người, xe tải, đèn treo (captionTop≈1600)", render: (v) => <HoangDoiCho variant={v} /> },
  hoangDoiTruong: { label: "Cổng trường đại học, đồng hồ 16 giờ 45, băng rôn tân sinh viên", render: (v) => <HoangDoiTruong variant={v} /> },
  hoangDoiDen: { label: "Gian thờ đền bà Mến có bàn lễ mọn (quỳ x≈0.5 y≈1800 size 600)", variants: { le: "đĩa xôi, nải chuối, chén nước", xoi: "đúng một nắm xôi" }, render: (v) => <HoangDoiDen variant={v} /> },
  hoangDoiCan: { label: "Cận cảnh tập Ông Hoàng Đôi (mỗi biến thể một cận)", variants: HOANG_DOI_CAN, render: (v) => <HoangDoiCan variant={v} /> },
};
