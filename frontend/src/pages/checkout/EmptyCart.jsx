import { useNavigate } from "react-router";

export function EmptyCart() {
  const navigate = useNavigate();

  function navigateHome() {
    navigate('/');
  }

  return (
    <>
      <div className="empty-cart-message">Your Cart is empty</div>
      <button onClick={navigateHome} className="navigate-home-button button-primary">Add products</button>
    </>
  )
}