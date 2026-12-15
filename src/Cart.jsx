
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
    removeFromCart,
    decreaseQuantity,
    addToCart,
    clearCart
} from './CartSlice';
import { toast } from 'react-toastify';

export default function Cart() {
    const items = useSelector(s => s.cart);
    const dispatch = useDispatch();

    const total = items.reduce(
        (sum, x) => sum + x.price * x.quantity, 0
    );

    return (
        <section className="cart-page">
            <span className="eyebrow">YOUR SELECTION</span>
            <h1>Your <em>cart.</em></h1>

            {!items.length ? (
                <div className="empty-cart">
                    <div>🛍️</div>
                    <h2>Your cart is waiting for something delicious.</h2>
                    <p>Explore the menu and add your favourites.</p>
                    <Link className="primary-btn" to="/home">
                        Explore menu ↗
                    </Link>
                </div>
            ) : (
                <div className="cart-layout">
                    <div className="cart-list">

                        <button
                            className="remove-btn"
                            onClick={() => {
                                dispatch(clearCart());
                                toast.success('Cart cleared successfully!');
                            }}
                        >
                            Clear Cart
                        </button>

                        {items.map(x => (
                            <article className="cart-row" key={x.id}>
                                <img src={x.image} alt={x.name} />

                                <div className="cart-details">
                                    <h3>{x.name}</h3>
                                    <b>₹{x.price}</b>

                                    <div className="quantity">
                                        <button onClick={() => {
                                            dispatch(decreaseQuantity(x.id));
                                            toast.info(`${x.name} quantity decreased.`);
                                        }}>
                                            −
                                        </button>

                                        <span>{x.quantity}</span>

                                        <button onClick={() => {
                                            dispatch(addToCart(x));
                                            toast.success(`${x.name} quantity increased.`);
                                        }}>
                                            +
                                        </button>
                                    </div>
                                </div>

                                <button
                                    className="remove-btn"
                                    onClick={() => {
                                        dispatch(removeFromCart(x.id));
                                        toast.success(`${x.name} removed from cart!`);
                                    }}
                                >
                                    Remove
                                </button>
                            </article>
                        ))}
                    </div>

                    <aside className="bill">
                        <h2>Order summary</h2>

                        <p>
                            <span>Items ({items.reduce((n, x) => n + x.quantity, 0)})</span>
                            <b>₹{total}</b>
                        </p>

                        <p>
                            <span>Delivery</span>
                            <b className="free">FREE</b>
                        </p>

                        <hr />

                        <p className="grand-total">
                            <span>Total</span>
                            <b>₹{total}</b>
                        </p>

                        <button
                            className="checkout-btn"
                            onClick={() => {
                                toast.success('Thank you! Checkout demo completed.');
                            }}
                        >
                            Proceed to checkout →
                        </button>
                    </aside>
                </div>
            )}
        </section>
    );
}