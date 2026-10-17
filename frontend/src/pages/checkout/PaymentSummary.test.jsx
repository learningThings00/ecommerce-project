import { beforeEach, describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router";
import userEvent from "@testing-library/user-event";
import { PaymentSummary } from "./PaymentSummary";



function Location() {
  const location = useLocation();
  return (
    <div data-testid="url-path">{location.pathname}</div>
  )
}

describe('PaymentSummary component', () => {
  let paymentSummary;
  let loadCart;

  beforeEach(() => {
    paymentSummary = {
      totalItems: 1,
      productCostCents: 1090,
      shippingCostCents: 0,
      totalCostBeforeTaxCents: 1090,
      taxCents: 109,
      totalCostCents: 1199
    }

    loadCart = vi.fn();
  })

  it('displays price correctly', () => {
    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
      </MemoryRouter>
    )

    expect(screen.getByTestId('product-cost-row')).toBeInTheDocument('$10.90');
    expect(screen.getByTestId('product-quantity')).toBeInTheDocument('1');
    expect(screen.getByTestId('shipping-cost-row')).toBeInTheDocument('$0.00');
    expect(screen.getByTestId('total-before-tax-row')).toBeInTheDocument('$10.90');
    expect(screen.getByTestId('tax-row')).toBeInTheDocument('$1.09');
    expect(screen.getByTestId('total-row')).toBeInTheDocument('$11.99');
  });

  it('navigate to orders', () => {
    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        <Location />
      </MemoryRouter>
    )

    const user = userEvent.setup();

    const placeOrder = screen.getByTestId('place-order');

    user.click(placeOrder);

    const navigation = screen.getByTestId('url-path');

    expect(navigation).toBeInTheDocument('/orders');
  });
});