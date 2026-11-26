import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="notice">
      <h1>404</h1>
      <p>Trang bạn tìm kiếm không tồn tại.</p>
      <Link to="/" className="btn">
        Về trang chủ
      </Link>
    </div>
  );
}
