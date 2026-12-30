# ChipBaby

Web app học cho bé 2–3 tuổi. TypeScript + React + Vite, PWA chạy offline, xoay ngang, khung 16:9 cố định co giãn.

## Chạy
```
npm install
npm run dev      # http://localhost:5173
npm run build    # ra thư mục dist/
```
Mở nhanh một màn hình để thử: `#list/know`, `#mode/1`, `#game/<id>/<learn|practice|play>`, `#gate`, `#settings`.

## Cấu trúc
- `src/data/games.ts` danh sách 18 trò, 3 khu vực, chế độ chơi
- `src/lib/settings.ts` cài đặt (localStorage), `voice.ts` giọng đọc (mp3 trước, Web Speech dự phòng), `sfx.ts` âm hiệu ứng
- `src/screens/` Trang chủ, Danh sách, Chọn chế độ, Cổng phụ huynh, Cài đặt, GameHost (chỗ gắn các trò)
- `public/art/` ảnh từ bản thiết kế; `public/audio/<vi|en>/<key>.mp3` giọng mp3 tạo sẵn (chưa có thì dùng Web Speech)

## Deploy Cloudflare Pages
Build command `npm run build`, output directory `dist`.

## Các kiểu chơi dùng chung (mốc 2)
- `components/Quiz.tsx` hỏi đáp chọn 2–4 đáp án, không trừ điểm, độ khó tự điều chỉnh (`lib/progress.ts`)
- `components/Explorer.tsx` chạm từng hình để nghe tên, chạm hết thì hoàn thành
- `components/GameFrame.tsx`, `Done.tsx`, `lib/fx.ts` (hiệu ứng sao)
- `games/*.tsx` 18 trò dùng các kiểu trên (catalog.tsx lo màu sắc, hình khối, động vật, trái cây, phương tiện, đồ dùng, cảm xúc)

## Giọng mp3 và nhạc nền
- Mọi câu app đọc nằm trong `scripts/lines.json` (tạo bằng `npm run voice:lines`).
- Tạo giọng: `pip install piper-tts`, rồi `npm run voice:make` (cần ffmpeg). Ra `public/audio/vi/*.mp3` và `public/audio/en/*.mp3`; tên file là mã băm của câu, trùng với `voiceId()` trong `src/lib/voice.ts`. Chưa có file nào thì app tự dùng giọng trình duyệt.
- Nhớ đọc giấy phép của từng giọng Piper (MODEL_CARD) trước khi phát hành.
- Nhạc nền: `public/audio/bgm.mp3` là bài ru tự soạn (miễn phí bản quyền), sinh lại bằng `npm run music:make`. Chỉ phát ở màn chính, danh sách, chọn chế độ và cài đặt; tắt hẳn trong màn chơi. Bật/tắt ở Cài đặt.

Lưu ý giọng Việt: Piper đọc từ một âm tiết đứng riêng (bốn, cá, gà...) rất cụt và khó nghe. `scripts/make-voice.py` (hàm `spoken_vi`) đọc chúng trong một câu ngắn như "Đây là số bốn", "Đây là con cá" nhưng vẫn đặt tên file theo từ gốc. Đã đo bằng nhận dạng giọng nói: số 0–10 nhận ra 10/10.
