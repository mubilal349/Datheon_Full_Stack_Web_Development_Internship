import { Minus, Plus, Trash2 } from "lucide-react";

import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/formatCurrency";

export default function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  const itemTotal = Number(item.price) * item.quantity;

  return (
    <article className="cart-item">
      {/* Product Image */}
      <div className="cart-item-image">
        <img src={item.image} alt={item.title} loading="lazy" />
      </div>

      {/* Product Information */}
      <div className="cart-item-content">
        <div className="cart-item-heading">
          <h3 title={item.title}>{item.title}</h3>

          <button
            type="button"
            className="cart-remove-button"
            onClick={() => removeFromCart(item.id)}
            title="Remove item"
            aria-label={`Remove ${item.title} from cart`}
          >
            <Trash2 size={16} />
          </button>
        </div>

        <span className="cart-item-category">{item.category}</span>

        <div className="cart-item-bottom">
          {/* Quantity Controls */}
          <div className="quantity-control">
            <button
              type="button"
              onClick={() => decreaseQuantity(item.id)}
              disabled={item.quantity <= 1}
              aria-label={`Decrease quantity of ${item.title}`}
            >
              <Minus size={13} />
            </button>

            <span>{item.quantity}</span>

            <button
              type="button"
              onClick={() => increaseQuantity(item.id)}
              aria-label={`Increase quantity of ${item.title}`}
            >
              <Plus size={13} />
            </button>
          </div>

          {/* Item Total */}
          <strong className="cart-item-total">
            {formatCurrency(itemTotal)}
          </strong>
        </div>

        <span className="cart-item-unit-price">
          {formatCurrency(Number(item.price))} each
        </span>
      </div>
    </article>
  );
}
