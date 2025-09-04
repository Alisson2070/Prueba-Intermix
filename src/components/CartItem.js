
import React, { useState } from 'react';

const CartItem = ({ item, removeFromCart, updateQuantity }) => {
	const [showModal, setShowModal] = useState(false);

	const handleIncrease = () => updateQuantity(item.id, item.quantity + 1);
	const handleDecrease = () => {
		if (item.quantity > 1) updateQuantity(item.id, item.quantity - 1);
	};

	return (
		<div className="cart-item">
			<span style={{ cursor: 'pointer' }} onClick={() => setShowModal(true)}>
				{item.name} x{item.quantity} - ${item.price * item.quantity}
			</span>
			<div>
				<button onClick={handleDecrease} disabled={item.quantity <= 1}>-</button>
				<button onClick={handleIncrease}>+</button>
				<button onClick={() => removeFromCart(item.id)}>Eliminar</button>
			</div>
			{showModal && (
				<div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
					<div style={{ background: '#fff', padding: '2rem', borderRadius: '8px', minWidth: '300px', position: 'relative' }}>
						<h2>{item.name}</h2>
						<p>{item.description}</p>
						{item.image && <img src={item.image} alt={item.name} style={{ maxWidth: '100%' }} />}
						<p>Precio unitario: ${item.price}</p>
						<p>Cantidad: {item.quantity}</p>
						<p>Subtotal: ${item.price * item.quantity}</p>
						<button onClick={() => setShowModal(false)} style={{ position: 'absolute', top: 10, right: 10 }}>Cerrar</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default CartItem;
