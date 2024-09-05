// /pages/payment.js
import PayPalButton from '../components/PayPalButton';

export default function Payment() {
  return (
    <div>
      <h1>Payment Page</h1>
      <PayPalButton amount="10.00" />
    </div>
  );
}
