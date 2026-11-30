# Chú Mèo Con Phiêu Lưu Ký · Little Kitty Adventure

Game phiêu lưu 3D chạy trên trình duyệt, dùng Three.js và hình học procedural. Kitty có thể đi, chạy, nhảy kép, rơi, thu thập vật phẩm và đánh bại Boss. Ba mươi màn được tải riêng theo yêu cầu, chia thành sáu thế giới với bảng màu, cảnh quan và landmark riêng. Cá vàng và sao được bố trí dọc tuyến đường; cổng kết thúc mở khi thu đủ 10 cá và hạ Boss ở các màn Boss.

## Chạy game

- Nhấp đúp `start-game.command` trên macOS; giữ Terminal mở trong lúc chơi.
- Hoặc vào thư mục này, chạy `python3 run_game.py`, rồi mở địa chỉ localhost được in ra.
- Game tải Three.js từ jsDelivr và font từ Google Fonts, nên cần kết nối Internet.

## Điều khiển

- `W A S D` hoặc phím mũi tên: di chuyển.
- `Space`: nhảy, nhấn lần hai để nhảy kép.
- `Shift`: chạy nhanh.
- `J` hoặc `X`: vả Boss khi đứng gần.
- Kéo chuột: xoay camera; `ESC`: về màn chọn.
- Mobile: joystick, nhảy, tấn công.

Tiến trình lưu trong LocalStorage. Nút **RESET GAME** xóa tiến trình. Màn tiếp theo mở khóa sau khi hoàn thành màn hiện tại.

## Cấu trúc

- `src/game.js`: vòng lặp Three.js, điều khiển và trạng thái gameplay.
- `src/maps/world-builder.js`: dựng địa hình, landmark, cá, sao, bẫy, cổng và Boss bằng geometry.
- `src/maps/manager.js`: tải/dispose từng màn theo yêu cầu.
- `src/levels/Level01.js` … `Level30.js`: dữ liệu thiết kế độc lập cho từng màn.
- `src/core/SaveManager.js`, `LevelConfig.js`: cấu hình và lưu tiến trình.

Các mesh nhân vật và môi trường được tạo procedural, vì vậy game không cần tải model bên ngoài. Hiệu ứng âm thanh và lớp ambience theo thế giới được tổng hợp bằng Web Audio; nút âm thanh lưu tùy chọn trong LocalStorage. Level design hiện dùng cùng bộ dựng cảnh với cấu hình riêng cho từng màn; các bẫy là vùng va chạm làm Kitty mất một tim và hồi sinh tại điểm xuất phát.
