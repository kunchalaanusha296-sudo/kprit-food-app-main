
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import QRCode from 'react-qr-code';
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

    const [showQR, setShowQR] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('');

    const total = items.reduce(
        (sum, x) => sum + x.price * x.quantity, 0
    );

    const finalAmount = total;

    const upiLink = `upi://pay?pa=7396028698@ylb&pn=Foodie&am=${finalAmount.toFixed(2)}&cu=INR`;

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
                                setShowQR(false);
                                setPaymentMethod('');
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
                                            setShowQR(false);
                                            setPaymentMethod('');
                                            toast.info(`${x.name} quantity decreased.`);
                                        }}>
                                            −
                                        </button>

                                        <span>{x.quantity}</span>

                                        <button onClick={() => {
                                            dispatch(addToCart(x));
                                            setShowQR(false);
                                            setPaymentMethod('');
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
                                        setShowQR(false);
                                        setPaymentMethod('');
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
                            <span>
                                Items ({items.reduce((n, x) => n + x.quantity, 0)})
                            </span>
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

                        <div className="qr-payment">
                            <h3>Select Payment Method</h3>

                            <button
                                className="checkout-btn"
                                onClick={() => {
                                    setPaymentMethod('upi');
                                    setShowQR(true);
                                }}
                            >
                                📱 UPI Scanner
                            </button>

                            <button
                                className="checkout-btn"
                                style={{ marginTop: '12px' }}
                                onClick={() => {
                                    setPaymentMethod('cash');
                                    setShowQR(false);
                                    toast.success('Cash on Delivery selected!');
                                }}
                            >
                                💵 Cash on Delivery
                            </button>

                            {paymentMethod === 'upi' && showQR && (
                                <div style={{ marginTop: '20px' }}>
                                    <h4>
                                        Scan UPI QR to Pay ₹{finalAmount.toFixed(2)}
                                    </h4>

                                    <div className="qr-code-box">
                                        <QRCode
                                            value={upiLink}
                                            size={220}
                                            level="M"
                                        />
                                    </div>

                                    <p>UPI ID: 7396028698@ylb</p>
                                    <p>Scan using any supported UPI app.</p>
                                </div>
                            )}

                            {paymentMethod === 'cash' && (
                                <div style={{ marginTop: '20px' }}>
                                    <h4>Cash on Delivery Selected</h4>
                                    <p>
                                        Pay ₹{finalAmount.toFixed(2)} when your order is delivered.
                                    </p>
                                </div>
                            )}
                        </div>
                    </aside>
                </div>
            )}
        </section>
    );
}
