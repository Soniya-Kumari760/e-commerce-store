import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, totalPrice } = useContext(CartContext);

  return (
    <div>
      <h2>Your Cart</h2>

      {cart.map((item, index) => (
        <div key={index}>
          <h4>{item.title}</h4>
          <p>${item.price}</p>
        </div>
      ))}

      <h3>Total: ${totalPrice}</h3>
    </div>
  );
};

export default Cart;