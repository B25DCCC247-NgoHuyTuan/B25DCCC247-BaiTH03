import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchProducts, selectProductsStatus } from '../features/products/productsSlice';

export default function MainLayout() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectProductsStatus);

  // Tải danh sách sản phẩm một lần khi ứng dụng khởi động
  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  return (
    <>
      <Header />
      <main className="container main">
        <Outlet />
      </main>
    </>
  );
}
