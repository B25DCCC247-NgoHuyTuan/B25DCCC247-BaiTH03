import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { clearCart, selectCartItems, selectCartTotal } from '../features/cart/cartSlice';
import { formatPrice } from '../utils/format';

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const [ordered, setOrdered] = useState(false);

  const handleOrder = () => {
    dispatch(clearCart());
    setOrdered(true);
  };

  if (ordered) {
    return (
      <div className="notice notice--success">
        <h1>Đặt hàng thành công! 🎉</h1>
        <p>Cảm ơn bạn đã mua sắm tại ShopMini.</p>
        <Link to="/" className="btn">
          Về trang chủ
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="notice">
        <h1>Thanh toán</h1>
        <p>Giỏ hàng trống, không có gì để thanh toán.</p>
        <Link to="/" className="btn">
          Mua sắm ngay
        </Link>
      </div>
    );
  }

  return (
    <section>
      <h1>Thanh toán</h1>
      <ul className="checkout-list">
        {items.map((item) => (
          <li key={item.id}>
            <span>
              {item.title} × {item.quantity}
            </span>
            <strong>{formatPrice(item.price * item.quantity)}</strong>
          </li>
        ))}
      </ul>
      <div className="cart-summary">
        <p>
          Tổng tiền: <strong className="price price--lg">{formatPrice(total)}</strong>
        </p>
        <button type="button" className="btn" onClick={handleOrder}>
          Đặt hàng
        </button>
      </div>
    </section>
  );
}
