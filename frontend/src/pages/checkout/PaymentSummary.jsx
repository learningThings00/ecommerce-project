import axios from "axios";
import { useNavigate } from "react-router";
import { formatCurrency } from "../../utils/money";

export function PaymentSummary({ paymentSummary, loadCart }) {
  const navigate = useNavigate();

  const createOrder = async () => {
    await axios.post(`/api/orders`);
    await loadCart();
    navigate('/orders');
  }

  return (
    <div className="payment-summary">
      <div className="payment-summary-title">
        Payment Summary
      </div>
      {paymentSummary && (

        <>
          <div data-testid="product-cost-row" className="payment-summary-row">
            <div data-testid="product-quantity">Items ({paymentSummary.totalItems}):</div>
            <div className="payment-summary-money">{formatCurrency(paymentSummary.productCostCents)}</div>
          </div>

          <div data-testid="shipping-cost-row" className="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div className="payment-summary-money">{formatCurrency(paymentSummary.shippingCostCents)}</div>
          </div>

          <div data-testid="total-before-tax-row" className="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div className="payment-summary-money">{formatCurrency(paymentSummary.totalCostBeforeTaxCents)}</div>
          </div>

          <div data-testid="tax-row" className="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div className="payment-summary-money">{formatCurrency(paymentSummary.taxCents)}</div>
          </div>

          <div data-testid="total-row" className="payment-summary-row total-row">
            <div>Order total:</div>
            <div className="payment-summary-money">{formatCurrency(paymentSummary.totalCostCents)}</div>
          </div>

          <button onClick={createOrder} data-testid="place-order" className="place-order-button button-primary">
            Place your order
          </button>
        </>
      )}
    </div>
  )
}