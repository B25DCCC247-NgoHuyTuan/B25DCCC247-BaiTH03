# ShopMini

Ứng dụng cửa hàng mini xây dựng bằng **React + TypeScript (Vite)**, quản lý state bằng **Context API** và **Redux Toolkit**.

## Chạy dự án

```bash
npm install
npm run dev      # chạy môi trường phát triển
npm run build    # kiểm tra kiểu TypeScript + build production
```

## Tính năng

- Trang: `/` (trang chủ), `/products/:id`, `/cart`, `/login`, `/checkout` (protected), `*` (404)
- Lưới sản phẩm responsive: 1 cột (điện thoại) / 2 cột (tablet) / 4 cột (desktop), tìm kiếm theo tên
- Header dùng chung: số lượng giỏ hàng, tên người dùng, đăng xuất, đổi theme sáng/tối
- Đăng nhập giả lập: nhập tên bất kỳ, mật khẩu đúng là `123456`
- `/checkout` chưa đăng nhập → chuyển sang `/login`, đăng nhập xong quay lại trang trước đó
- Nút "Đặt hàng" xoá giỏ hàng và hiện thông báo thành công
- API: https://fakestoreapi.com/products

## Phân chia state: useState / Context / Redux và lý do

| Dữ liệu | Nơi lưu | Lý do |
|---|---|---|
| Từ khoá tìm kiếm (`HomePage`) | `useState` | Chỉ dùng trong một component, không cần chia sẻ, thay đổi liên tục khi gõ phím nên giữ cục bộ để tránh render lại toàn app. |
| Giá trị ô nhập tên/mật khẩu, thông báo lỗi form (`LoginPage`) | `useState` | Dữ liệu tạm thời của form, bỏ đi sau khi submit. |
| Cờ `ordered` (đã đặt hàng) ở `CheckoutPage` | `useState` | Chỉ phục vụ hiển thị thông báo thành công của riêng trang này. |
| Theme sáng/tối (`theme`, `toggleTheme`) | **Context** (`ThemeContext`) | Nhiều component ở nhiều nơi cần đọc/đổi (Header, toàn bộ giao diện), nhưng ít thay đổi và là dữ liệu giao diện thuần tuý → Context là đủ, đơn giản, không cần Redux. |
| Người dùng đăng nhập (`user`, `login`, `logout`) | **Context** (`AuthContext`) | Cần ở Header, `ProtectedRoute`, `LoginPage`; ít thay đổi, logic đơn giản, hợp với Context + custom hook `useAuth()`. |
| Danh sách sản phẩm + `status` (`idle/loading/succeeded/failed`) + `error` | **Redux** (`productsSlice`) | Dữ liệu lấy từ API bất đồng bộ, dùng ở nhiều trang (Trang chủ, Chi tiết). `createAsyncThunk` quản lý loading/succeeded/failed rõ ràng, tải một lần rồi dùng lại, không gọi API lặp. |
| Giỏ hàng (`items`) và các selector tổng số lượng, tổng tiền | **Redux** (`cartSlice`) | State dùng chung nhiều nơi (Header, Card, Detail, Cart, Checkout), có nhiều thao tác cập nhật (thêm/xoá/sửa/xoá hết) và giá trị suy ra (selector) → reducer tập trung dễ kiểm soát, selector chỉ re-render component cần thiết. |

Ngoài ra, theme và user được lưu thêm vào `localStorage` để giữ lại khi tải lại trang.
