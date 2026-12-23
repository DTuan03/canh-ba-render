/** Các kiểu máy quay: [zoom đầu, zoom cuối, lệch x đầu, lệch x cuối, mô tả]. */
export const CAMERA: Record<string, [number, number, number, number, string]> = {
  still: [1, 1, 0, 0, "đứng yên (màn kết)"],
  wide: [1, 1.06, 0, 0, "toàn cảnh, zoom rất nhẹ"],
  push: [1, 1.16, 0, 0, "đẩy vào dần (nhấn cảm xúc)"],
  pull: [1.18, 1, 0, 0, "kéo ra dần (lộ toàn cảnh, kết đoạn)"],
  panRight: [1.16, 1.16, 80, -80, "lia sang phải"],
  panLeft: [1.16, 1.16, -80, 80, "lia sang trái"],
  shake: [1.04, 1.12, 0, 0, "rung máy ở cụm phụ đề cuối (dùng với sfx crack)"],
};
