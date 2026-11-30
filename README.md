# Chú Mèo Con Phiêu Lưu Ký · Little Kitty Adventure

Game phiêu lưu 3D trên trình duyệt, chạy bằng Three.js với nhân vật và môi trường dựng từ geometry procedural. Kitty có rig bốn chân, nhịp đi/chạy, nhảy/rơi, chớp mắt, cử động tai và đuôi. Cảnh có đường đi rộng, thảm thực vật xa và NPC.

## Chạy game

- Nhấp đúp `start-game.command` trên macOS; hoặc
- Chạy `python3 run_game.py` trong thư mục này, rồi mở địa chỉ localhost được in ra.
- Cần mạng để tải Three.js và font.

## Điều khiển

- `W A S D` hoặc phím mũi tên: di chuyển; `Shift`: chạy.
- `Space`: nhảy kép.
- `J` hoặc `X`: tấn công khi đứng gần kẻ địch/Boss; bấm nhanh hai lần để Kitty vung cả hai chân trước, gây đòn kép.
- `B`: mở rương để chọn thuốc tim hoặc Bom Sao; nút 🧪 trên HUD dùng vật phẩm đang chọn.
- `E`: trò chuyện với Mimi hoặc Bắp khi đứng gần.
- Kéo chuột: xoay camera; `ESC`: mở menu.
- Mobile: phím hướng, chạy, nhảy, tấn công, trò chuyện, mở rương 🎒 và dùng vật phẩm 🧪. Bấm nhanh nút đánh hai lần để tung combo hai chân.

## Kitty, vật phẩm và cửa hàng

NPC Mimi và Bắp có hội thoại; Thornling đuổi theo Kitty và có thể bị đánh bại; Boss xuất hiện ở cuối các màn Boss. Cá vàng cộng 5 xu, ngôi sao cộng 25 xu; đánh bại Thornling được 15 xu và Boss được 50 xu. Xu cùng vật phẩm đã mua được lưu trong LocalStorage. Kitty có bốn màu lông; cửa hàng có khăn đỏ, bộ thám hiểm, vương miện sao, kính/tàn nhang/má sao, thuốc tim và Bom Sao. Tủ đồ cho phép chọn màu lông và màu mắt tùy ý. Mở **NHÂN VẬT & TRANG PHỤC** để đổi hoặc **CỬA HÀNG** để mua.

Có 30 màn trong sáu thế giới. Mỗi màn được tải từ một module `src/levels/LevelXX.js`. Cảnh được dựng procedural và dùng cấu hình riêng cho từng màn.
