# Hướng Dẫn Sử Dụng Portfolio Lê Huyền

> Tài liệu dành cho người dùng mới sử dụng lần đầu

---

## Mục Lục

1. [Giới Thiệu](#1-giới-thiệu)
2. [Dành Cho Khách Truy Cập](#2-dành-cho-khách-truy-cập)
3. [Dành Cho Quản Trị Viên](#3-dành-cho-quản-trị-viên)
4. [Câu Hỏi Thường Gặp](#4-câu-hỏi-thường-gặp)

---

## 1. Giới Thiệu

**Portfolio Lê Huyền** là website portfolio cá nhân giới thiệu hồ sơ chuyên nghiệp của một Senior QA/Software Tester. Website bao gồm:

- **Trang Portfolio Công Khai**: Hiển thị thông tin cá nhân, kỹ năng, kinh nghiệm làm việc và các dự án
- **Trang Quản Trị (Admin)**: Cho phép chủ sở hữu cập nhật nội dung website

---

## 2. Dành Cho Khách Truy Cập

### 2.1 Điều Hướng Website

Khi truy cập website, bạn sẽ thấy thanh điều hướng (Navigation Bar) ở đầu trang với các mục:

| Mục | Mô tả |
|-----|-------|
| **Home** | Quay về đầu trang |
| **About** | Xem giới thiệu bản thân |
| **Skills** | Xem các kỹ năng chuyên môn |
| **Experience** | Xem lịch sử công việc |
| **Projects** | Xem các dự án đã thực hiện |
| **Contact** | Xem thông tin liên hệ |

**Cách điều hướng:**
- Nhấn vào tên mục để cuộn mượt đến phần tương ứng
- Mục đang xem sẽ được tô sáng trên thanh điều hướng

### 2.2 Các Phần Nội Dung

#### Hero Section (Phần Đầu)
- Ảnh đại diện
- Tên và chức danh
- Nút **"Hire Me"** - Liên hệ tuyển dụng
- Nút **"View Portfolio"** - Xem portfolio

#### About (Giới Thiệu)
- Thông tin tổng quan về kinh nghiệm và chuyên môn
- Các điểm nổi bật trong sự nghiệp

#### Skills (Kỹ Năng)
Các kỹ năng được phân loại theo nhóm:

| Nhóm | Ví dụ |
|------|-------|
| Testing Tools | Playwright, Selenium, Cypress, Postman |
| Languages | JavaScript, TypeScript, Python |
| Frameworks | Jest, Mocha, TestNG |
| Other Tools | Git, Jira, Jenkins |

- Mỗi kỹ năng có **thanh tiến độ** hiển thị mức độ thành thạo (%)

#### Experience (Kinh Nghiệm)
- Hiển thị theo dạng **timeline** (dòng thời gian)
- Mỗi mục bao gồm: Công ty, Vị trí, Thời gian, Mô tả công việc

#### Projects (Dự Án)
- Hiển thị các dự án **nổi bật** (Featured) trước
- Nhấn vào **"View Details"** để xem chi tiết dự án
- Cửa sổ chi tiết hiển thị:
  - Mô tả đầy đủ
  - Công nghệ sử dụng
  - Kết quả đạt được
  - Link GitHub / Demo (nếu có)

#### Contact (Liên Hệ)
Thông tin liên hệ bao gồm:
- Email
- Số điện thoại
- Địa điểm

**Tính năng:**
- Nhấn vào **biểu tượng copy** để sao chép thông tin nhanh
- Nhấn vào các **biểu tượng mạng xã hội** (LinkedIn, GitHub, Twitter) để truy cập trang cá nhân

---

## 3. Dành Cho Quản Trị Viên

### 3.1 Đăng Nhập

1. Truy cập địa chỉ: `your-domain.com/login`
2. Nhập thông tin đăng nhập:
   - **Email**: Email đã đăng ký
   - **Password**: Mật khẩu tài khoản
3. Nhấn nút **"Sign In"**
4. Sau khi đăng nhập thành công, bạn sẽ được chuyển đến trang Admin

### 3.2 Tổng Quan Trang Admin

Sau khi đăng nhập, bạn sẽ thấy:

**Thanh bên trái (Sidebar)** với các mục:
- Dashboard (Trang chính)
- About (Quản lý giới thiệu)
- Skills (Quản lý kỹ năng)
- Experience (Quản lý kinh nghiệm)
- Projects (Quản lý dự án)
- Contact (Quản lý liên hệ)

**Trang Dashboard** hiển thị:
- Lời chào với tên của bạn
- Các thẻ truy cập nhanh đến từng phần quản lý
- Link đến portfolio và GitHub

### 3.3 Quản Lý About (Giới Thiệu)

**Đường dẫn:** Admin → About

**Các bước:**
1. Nhấn vào mục **"About"** trên sidebar
2. Chỉnh sửa nội dung trong ô văn bản
3. Nhấn nút **"Save Changes"** để lưu

### 3.4 Quản Lý Skills (Kỹ Năng)

**Đường dẫn:** Admin → Skills

#### Thêm kỹ năng mới:
1. Nhấn nút **"Add Skill"**
2. Điền thông tin:
   - **Name**: Tên kỹ năng (VD: "Playwright")
   - **Category**: Chọn nhóm (Testing Tools / Languages / Frameworks / Other Tools)
   - **Proficiency**: Kéo thanh trượt để chọn mức độ thành thạo (0-100%)
   - **Order**: Thứ tự hiển thị
3. Nhấn **"Save"** để lưu

#### Sửa kỹ năng:
1. Tìm kỹ năng trong bảng
2. Nhấn nút **"Edit"** (biểu tượng bút chì)
3. Chỉnh sửa thông tin
4. Nhấn **"Save"** để lưu

#### Xóa kỹ năng:
1. Nhấn nút **"Delete"** (biểu tượng thùng rác)
2. Xác nhận xóa trong hộp thoại

### 3.5 Quản Lý Experience (Kinh Nghiệm)

**Đường dẫn:** Admin → Experience

#### Thêm kinh nghiệm mới:
1. Nhấn nút **"Add Experience"**
2. Điền thông tin:
   - **Company**: Tên công ty
   - **Role**: Vị trí công việc
   - **Start Date**: Ngày bắt đầu
   - **End Date**: Ngày kết thúc (để trống nếu đang làm việc)
   - **Description**: Mô tả công việc
3. Nhấn **"Save"** để lưu

#### Sửa/Xóa kinh nghiệm:
- Tương tự như quản lý Skills

### 3.6 Quản Lý Projects (Dự Án)

**Đường dẫn:** Admin → Projects

#### Thêm dự án mới:
1. Nhấn nút **"Add Project"**
2. Điền thông tin:
   - **Title**: Tên dự án
   - **Description**: Mô tả ngắn (hiển thị ở trang chính)
   - **Full Description**: Mô tả chi tiết (hiển thị khi xem chi tiết)
   - **Technologies**: Công nghệ sử dụng
     - Nhập tên công nghệ và nhấn Enter để thêm
     - Nhấn X để xóa tag
   - **Outcomes**: Kết quả đạt được
   - **GitHub URL**: Link GitHub của dự án
   - **Live URL**: Link demo trực tiếp
   - **Featured**: Bật/tắt để đánh dấu dự án nổi bật
   - **Image**: Tải ảnh đại diện cho dự án
   - **Order**: Thứ tự hiển thị
3. Nhấn **"Save"** để lưu

#### Tải ảnh dự án:
1. Nhấn vào vùng **"Upload Image"**
2. Chọn file ảnh từ máy tính
3. Đợi ảnh tải lên hoàn tất
4. Ảnh sẽ hiển thị preview

### 3.7 Quản Lý Contact (Liên Hệ)

**Đường dẫn:** Admin → Contact

**Các trường thông tin:**
- **Email**: Địa chỉ email liên hệ
- **Phone**: Số điện thoại
- **Location**: Địa điểm
- **LinkedIn URL**: Link trang LinkedIn
- **GitHub URL**: Link trang GitHub
- **Twitter URL**: Link trang Twitter

**Cách cập nhật:**
1. Chỉnh sửa thông tin trong các ô
2. Nhấn **"Save Changes"** để lưu

### 3.8 Đăng Xuất

1. Nhấn vào nút **"Logout"** ở góc phải hoặc cuối sidebar
2. Bạn sẽ được chuyển về trang đăng nhập

---

## 4. Câu Hỏi Thường Gặp

### Q: Tôi quên mật khẩu, làm sao để lấy lại?
**A:** Liên hệ với quản trị viên hệ thống để được reset mật khẩu.

### Q: Tại sao thay đổi của tôi không hiển thị ngay?
**A:** Hãy thử làm mới trang (F5 hoặc Ctrl+R). Nếu vẫn không thấy, kiểm tra xem bạn đã nhấn "Save" chưa.

### Q: Ảnh tải lên bị lỗi?
**A:** Kiểm tra các điều kiện:
- Định dạng hỗ trợ: JPG, PNG, GIF, WebP
- Kích thước tối đa: 4MB
- Kết nối internet ổn định

### Q: Làm sao để dự án hiển thị ở đầu danh sách?
**A:** Chỉnh giá trị **Order** nhỏ hơn (VD: 1, 2, 3...). Số nhỏ hơn sẽ hiển thị trước.

### Q: Website không load được?
**A:** Thử các bước sau:
1. Kiểm tra kết nối internet
2. Xóa cache trình duyệt (Ctrl+Shift+Delete)
3. Thử trình duyệt khác
4. Liên hệ hỗ trợ kỹ thuật

---

## Hỗ Trợ

Nếu gặp vấn đề khi sử dụng, vui lòng liên hệ:
- **Email**: [email hỗ trợ]
- **GitHub Issues**: [link repository]

---

*Tài liệu được cập nhật: Tháng 12/2025*
