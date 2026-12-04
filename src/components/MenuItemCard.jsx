import { useState } from 'react'
import { memo } from 'react'

function MenuItemCard({ item, onAdd }) {
    const [imgFailed, setImgFailed] = useState(false)

    return (
        <article className="card menu-card">
        {item.photoUrl && !imgFailed ? (
            <img
            src={item.photoUrl}
            alt={item.name}
            className="thumb menu-photo"
            onError={() => setImgFailed(true)}
            />
        ) : (
            <div className="thumb" aria-hidden="true">
            {item.name.charAt(0)}
            </div>
        )}
        <p className="tag">{item.category}</p>
        <h3>{item.name}</h3>
        <p className="muted">{item.description}</p>
        <p className="price">RM {Number(item.price).toFixed(2)}</p>
        <button className="btn" disabled={!item.available} onClick={() => onAdd(item)}>
            {item.available ? 'Add to cart' : 'Sold out'}
        </button>
        </article>
    )
}

export default memo(MenuItemCard)