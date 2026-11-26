import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  fetchProducts,
  selectProductById,
  selectProductsError,
  selectProductsStatus,
} from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';
import { formatPrice } from '../utils/format';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  const dispatch = useAppDispatch();
  const product = useAppSelector((state) => selectProductById(state, productId));
  const status = useAppSelector(selectProductsStatus);
  const error = useAppSelector(selectProductsError);

  if (status === 'idle' || status === 'loading') {
    return <p className="notice">Đang tải sản phẩm...</p>;
  }

  if (status === 'failed') {
    return (
      <div className="notice notice--error">
        <p>{error}</p>
        <button type="button" className="btn" onClick={() => dispatch(fetchProducts())}>
          Thử lại
        </button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="notice">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/" className="btn">
          Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <section className="detail">
      <div className="detail__image">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="detail__info">
        <span className="card__category">{product.category}</span>
        <h1>{product.title}</h1>
        <p className="price price--lg">{formatPrice(product.price)}</p>
        <p>{product.description}</p>
        <div className="row">
          <button type="button" className="btn" onClick={() => dispatch(addToCart(product))}>
            Thêm vào giỏ
          </button>
          <Link to="/" className="btn btn--ghost">
            ← Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    </section>
  );
}
