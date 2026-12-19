import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

// One row in the cart. It shows data and reports clicks upward; it owns no state.
function CartItem({ line, onChangeQty, onRemove, onUpdateNote }) {
  const { item, qty, note } = line
  const { user } = useAuth()

  return (
    <li className="cart-line">
      <div>
        <p className="cart-name">{item.name}</p>
        <p className="muted">RM {item.price.toFixed(2)} each</p>
      </div>

      <div className="qty">
        <button type="button" onClick={() => onChangeQty(item.id, -1)}>-</button>
        <span>{qty}</span>
        {/* Increase quantity by 1  */}
        <button type="button" onClick={() => onChangeQty(item.id, 1)}>+</button>
      </div>

      {/* Line total: price × qty, 2 decimals */}
      <p className="line-total">RM {(item.price * qty).toFixed(2)}</p>

      {/* Feature 7: Order notes per item */}
      <div style={{ width: '100%', marginTop: '0.5rem' }}>
        {user ? (
          <textarea
            placeholder="Add order note (e.g. less spicy, no onions)..."
            value={note || ''}
            onChange={(e) => onUpdateNote(item.id, e.target.value)}
            rows="2"
            style={{ width: '100%', resize: 'vertical' }}
          />
        ) : (
          <p className="muted">
            <Link to="/login">Log in</Link> to add notes
          </p>
        )}
      </div>

      {/* Remove item from cart */}
      <button type="button" className="link danger" onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </li>
  )
}

export default CartItem