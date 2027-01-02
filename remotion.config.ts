import { Config } from "@remotion/cli/config";

// Trên máy Mac này, bản chrome-headless-shell Remotion tự tải bị lỗi ICU → dùng Google Chrome đã cài.
// Windows / Linux / GitHub Actions: để Remotion tự tải trình duyệt của nó (chạy bình thường).
if (process.platform === "darwin") {
  Config.setBrowserExecutable("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome");
}
Config.setConcurrency(process.env.CI ? null : 4);
// Khung hình JPEG chất lượng cao (chữ, nét viền sắc). Video CRF 21: mức chuẩn cho đăng mạng,
// hình phẳng nén rất tốt (tập 11 phút ~100MB; CRF 15 trước đây ra 335MB mà mắt thường không thấy khác).
Config.setJpegQuality(95);
Config.setCrf(21);
Config.setPixelFormat("yuv420p");
