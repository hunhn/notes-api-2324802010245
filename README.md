# Bài 1 — Lập trình trên máy ảo đám mây đầu tiên

**Nguyễn Xuân Hương — MSSV 2324802010245 — GitHub hunhn**  
Hạn nộp theo đề: **05/11/2026**.

Mã nguồn và báo cáo mẫu đã được chuẩn bị. Các thao tác tài khoản, số liệu đo và minh chứng phải được hoàn thành trên Codespaces; nội dung “Chưa…” trong báo cáo không phải kết quả thực nghiệm.

## 1. Tạo repo trên trình duyệt

1. Đăng nhập GitHub bằng tài khoản `hunhn`.
2. Mở template `tdmu-cloud-lab` của giảng viên → **Use this template → Create a new repository**.
3. Đặt tên **notes-api-2324802010245**, chọn **Public**.
4. Ghi thời điểm bấm **Code → Codespaces → Create codespace on main**, rồi ghi thời điểm terminal sẵn sàng. Chạy `node -v` và ghi thời gian, phiên bản.
5. Đưa các tệp trong bộ bài này vào thư mục gốc của repo bằng Explorer trong Codespaces. Bật hiển thị tệp ẩn khi cần: nhớ cả `.gitignore` và `.devcontainer/devcontainer.json`. Có thể mở thư mục đã giải nén trên máy rồi kéo các tệp/thư mục vào Explorer của Codespace. Không cần cài Node.js lên máy cá nhân.

Nếu template đã có `.devcontainer/devcontainer.json` giống bản này thì giữ nguyên. Nếu thay cấu hình môi trường, dùng **Codespaces: Rebuild Container**.

## 2. Chạy API và kiểm tra trong Codespace

```bash
npm install
npm test
npm start
```

Nếu `postCreateCommand` đã cài dependency thành công thì vẫn có thể chạy lại `npm install`. Lệnh tạo `package-lock.json`; commit tệp này cùng mã nguồn để lưu phiên bản dependency đã giải quyết.

Mở cổng **3000 → Open in Browser**. API `GET /` trả các trường:

| Trường | Ý nghĩa |
| --- | --- |
| message | Xin chào từ đám mây! |
| host | Hostname nhìn từ môi trường chạy API |
| platform | Hệ điều hành và phiên bản kernel |
| cpus | Số CPU mà `os.cpus()` nhìn thấy |
| memoryGB | Tổng RAM mà `os.totalmem()` nhìn thấy, làm tròn 1 chữ số |
| uptimeSec | Uptime của hệ thống nhìn từ Node.js, không phải thời gian từ lúc chạy API |
| time | Thời điểm phản hồi theo ISO 8601 |

Trong terminal khác có thể gọi:

```bash
curl http://localhost:3000/
```

Mở **Ports → cổng 3000 → Port Visibility → Public**, thử URL HTTPS trên điện thoại, sau đó chuyển về **Private**. Thao tác trên điện thoại phải được xác nhận thực tế.

## 3. Hoàn thiện báo cáo

Mở `docs/index.html`, tìm tất cả chữ **Chưa** và thay bằng kết quả của bạn:

- Mốc thời gian tạo Codespace, terminal sẵn sàng, `node -v` chạy thành công.
- CPU, RAM, hệ điều hành của máy cá nhân và kết quả API trong Codespace. Dùng thông tin hệ thống sẵn có trên máy cá nhân, không phải cài Node.js nếu chưa có.
- Usage trong **Settings → Billing → Usage**, kèm ảnh chụp nộp riêng.
- Kết quả kiểm tra điện thoại và trạng thái cổng sau khi thử.
- Host và thời điểm gọi hai lần cách nhau một ngày, có Stop/Start ở giữa. Nếu chưa đủ một ngày thì ghi rõ chưa đủ điều kiện đo; không tự tạo kết quả.

Phần đối chiếu NIST và câu hỏi phản biện đã có nội dung giải thích để bạn đọc, kiểm tra và điều chỉnh theo trải nghiệm thật. Bài này không đo được tính tự động co giãn theo tải và hostname không chứng minh danh tính máy chủ vật lý.

## 4. Commit và bật GitHub Pages

Chạy trong Codespace:

```bash
git status
git add .
git commit -m "Bai 1: Hello Cloud API va trang ket qua"
git push
```

Trong GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: main → Folder: /docs → Save**. Chờ triển khai xong rồi mở trang để kiểm tra.

Địa chỉ dự kiến sau khi tạo và xuất bản thành công:

- Repo: https://github.com/hunhn/notes-api-2324802010245
- Báo cáo: https://hunhn.github.io/notes-api-2324802010245/

GitHub Pages chỉ chạy trang HTML tĩnh; API vẫn chạy riêng trong Codespace. Nếu GitHub hiển thị tên tài khoản thực tế khác, sửa cả link README và link trong báo cáo.

## 5. Sản phẩm nộp

- [ ] Link repo Public có mã nguồn và `.devcontainer/devcontainer.json`.
- [ ] Link GitHub Pages có bảng số liệu đã điền và 5 đặc tính NIST.
- [ ] Ảnh chụp Billing Usage từ tài khoản của bạn.
- [ ] Đã thử API trên điện thoại và chuyển cổng về Private.
- [ ] Đã Stop Codespace khi rời máy.

Không commit `.env`. Đặt **Settings → Codespaces → Default idle timeout = 30 phút** và bật 2FA theo đề. Bài 1 chỉ cần tài khoản GitHub; chưa cần đăng ký các nền tảng cho bài sau.
