# Hướng dẫn tự cập nhật dự án

Mỗi dự án = **1 file nội dung** + **1 ảnh thumbnail**.

| Thành phần | Vị trí |
|---|---|
| File nội dung | `src/content/projects/<ten-du-an>.md` |
| Ảnh thumbnail | `src/assets/projects/<ten-du-an>.jpg` |
| Địa chỉ trang | `/projects/<ten-du-an>/` (lấy theo tên file) |

Tên file: chữ thường, không dấu, nối bằng gạch ngang. Ví dụ `banking-app.md`.

## 1. Sửa một dự án demo
1. Mở `src/content/projects/sample-project-1.md`.
2. Sửa phần đầu file (giữa hai dòng `---`):

```yaml
---
title: "Banking App Redesign"          # Tên dự án
summary: "Mô tả ngắn 1–2 câu."          # Hiện trên thẻ dự án
year: 2025                              # Năm
role: "UI/UX Designer"                  # Vai trò
tools: ["Figma", "Protopie"]            # Công cụ
tags: ["Mobile", "Fintech"]             # Nhãn
order: 1                                # Thứ tự hiển thị (nhỏ đứng trước)
cover: "../../assets/projects/banking-app.jpg"   # Ảnh thumbnail
coverAlt: "Màn hình chính của ứng dụng ngân hàng" # Mô tả ảnh
placeholder: false                      # Đổi thành false khi là dự án thật
---
```

3. Viết nội dung chi tiết bên dưới dòng `---` thứ hai (dùng `## Tiêu đề` cho từng mục).
4. Muốn đổi địa chỉ trang thì đổi tên file, ví dụ `sample-project-1.md` → `banking-app.md`.

## 2. Thêm ảnh thumbnail
- Đặt ảnh vào `src/assets/projects/`.
- Định dạng JPG/PNG/WebP, tỉ lệ **4:3**, rộng tối thiểu **1600px**.
- Website tự nén và tạo nhiều kích thước, không cần tự tối ưu.
- Chưa có ảnh: xóa dòng `cover` → thẻ hiện khung sparkle mặc định.

## 3. Thêm ảnh trong nội dung chi tiết
Đặt ảnh cạnh ảnh thumbnail rồi chèn vào nội dung:

```markdown
![Mô tả ảnh](../../assets/projects/banking-app-flow.jpg)
```

## 4. Thêm / ẩn / xóa dự án
| Muốn | Cách làm |
|---|---|
| Thêm | Copy một file demo, đổi tên, sửa nội dung |
| Ẩn khỏi trang chủ (vẫn giữ trang chi tiết) | Thêm dòng `featured: false` |
| Xóa | Xóa file `.md` và ảnh tương ứng |

## 5. Lưu ý
- Giữ nguyên dấu `"` và `---`; sai cú pháp thì build sẽ báo lỗi kèm tên file.
- Dự án còn `placeholder: true` sẽ hiện nhãn "Placeholder" và không được Google lập chỉ mục.
- Sau khi xuất bản (GĐ7), chỉ cần lưu thay đổi lên GitHub là website tự cập nhật.
