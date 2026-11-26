import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  fetchProducts,
  selectProducts,
  selectProductsError,
  selectProductsStatus,
} from '../features/products/productsSlice';

export default function HomePage() {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectProducts);
  const status = useAppSelector(selectProductsStatus);
  const error = useAppSelector(selectProductsError);
  const [keyword, setKeyword] = useState('');

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return q ? products.filter((p) => p.title.toLowerCase().includes(q)) : products;
  }, [products, keyword]);

  return (
    <section>
      <h1>Sản phẩm</h1>
      <input
        type="search"
        className="input search"
        placeholder="Tìm kiếm sản phẩm theo tên..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      {(status === 'idle' || status === 'loading') && <p className="notice">Đang tải sản phẩm...</p>}

      {status === 'failed' && (
        <div className="notice notice--error">
          <p>{error}</p>
          <button type="button" className="btn" onClick={() => dispatch(fetchProducts())}>
            Thử lại
          </button>
        </div>
      )}

      {status === 'succeeded' &&
        (filtered.length === 0 ? (
          <p className="notice">Không tìm thấy sản phẩm phù hợp.</p>
        ) : (
          <div className="grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ))}
    </section>
  );
}
