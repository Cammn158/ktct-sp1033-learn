# KTCT SP1033 — Web Học Thuộc (Quizlet Learn)

Bộ web học thuộc trắc nghiệm & bài tập tính toán môn Kinh tế chính trị Mác – Lênin (SP1033), gồm **437 câu trắc nghiệm** (trong đó có **125 câu nâng cao: Lý thuyết bẫy, Vận dụng & Tư duy** cho Chương 2–6) và **18 bài tập Chương 3** tách riêng thành 15 file `.js` trong thư mục `data/`.

## 1. Cách đưa lên mạng để học trên điện thoại (Miễn phí)

### Cách nhanh nhất (Netlify Drop — 30 giây, không cần Git)
1. Truy cập https://app.netlify.com/drop (đăng nhập miễn phí).
2. Kéo thả cả thư mục `KTCT_Quiz_Web` vào trang đó.
3. Nhận đường link `https://...netlify.app` -> mở trên điện thoại -> bấm **Chia sẻ → Thêm vào Màn hình chính** (iPhone) hoặc **Menu ⋮ → Cài đặt ứng dụng** (Android) để dùng như app (có hỗ trợ học offline sau lần mở đầu tiên).

### Cách tiện sửa câu hỏi lâu dài (GitHub Pages)
1. Tạo 1 repository mới trên GitHub (ví dụ `ktct-learn`), tải toàn bộ nội dung thư mục `KTCT_Quiz_Web` lên nhánh `main`.
2. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/root`) → Save**.
3. Đợi ~30 giây sẽ có link `https://<ten-tai-khoan>.github.io/ktct-learn/`.
4. Khi cần sửa/thêm câu hỏi (kể cả trên điện thoại): mở file `data/chuongX.js` ngay trên GitHub -> bấm biểu tượng bút chì sửa -> **Commit changes**. Sau ~30 giây tải lại web là có câu mới.

## 2. Cách chỉnh sửa / thêm câu hỏi bằng file `.js`

Mở bất kỳ file nào trong `data/` (VD: `data/chuong1.js`):

```js
{
  "id": "c1_27", // Đặt mã duy nhất không trùng các câu khác
  "question": "Nội dung câu hỏi (có thể viết công thức như $m' = \\frac{m}{v} \\cdot 100\\%$)",
  "options": [
    "Đáp án A",
    "Đáp án B",
    "Đáp án C",
    "Đáp án D"
  ],
  "answer": 1, // 0 = A, 1 = B, 2 = C, 3 = D
  "explanation": "Giải thích ngắn gọn hiển thị sau khi trả lời."
}
```

### Thêm hẳn một bộ đề `.js` mới
1. Tạo file mới trong `data/`, ví dụ `data/de_tu_soan.js` theo mẫu các file sẵn có (đổi `id`, `title`, `shortTitle`).
2. Mở `index.html`, thêm 1 dòng `<script src="data/de_tu_soan.js"></script>` trước `<script src="app.js"></script>`.
3. (Tùy chọn) Thêm `"./data/de_tu_soan.js"` vào mảng `CORE_ASSETS` trong `sw.js`.

## 3. Đồng bộ tiến độ giữa Máy tính & Điện thoại
Bấm biểu tượng tải xuống ở góc trên bên phải web để **Sao chép mã tiến độ** (hoặc tải file `.json`) từ thiết bị này rồi dán **Khôi phục** trên thiết bị kia.
