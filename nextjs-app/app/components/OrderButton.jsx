import Link from 'next/link';

export default function OrderButton() {
  return (
    <Link href="/contact" className="order-button" aria-label="Place an order">
      <span className="order-button-icon" aria-hidden="true">🛒</span>
      <span>Order Now</span>
    </Link>
  );
}
