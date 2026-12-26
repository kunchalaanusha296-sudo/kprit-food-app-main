
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import QRCode from 'react-qr-code';
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';
import confetti from 'canvas-confetti';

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
    const [customerEmail, setCustomerEmail] = useState('');

    const total = items.reduce(
        (sum, x) => sum + x.price * x.quantity, 0
    );

    const finalAmount = total;

    const upiLink = `upi://pay?pa=7396028698@ylb&pn=Foodie&am=${finalAmount.toFixed(2)}&cu=INR`;

    const handleCheckout = () => {
        if (!customerEmail.trim()) {
            toast.error('Please enter your email address!');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
            toast.error('Please enter a valid email address!');
            return;
        }

        if (!items.length) {
            toast.error('Your cart is empty!');
            return;
        }

        const templateParams = {
            order_id: `FOODIE-${Date.now()}`,
            orders: items.map(item => ({
                name: item.name,
                price: (item.price * item.quantity).toFixed(2),
                units: item.quantity
            })),
            cost: {
                shipping: 0,
                tax: 0,
                total: total.toFixed(2)
            },
            email: customerEmail.trim()
        };

        emailjs.send(
            'service_ak980eb',
            'template_uicffs6',
            templateParams,
            'CnbA3ulwUiFeUuqwy'
        )
        .then(() => {
            Swal.fire({
                icon: "success",
                title: "🎉 Order Placed!",
                text: `Your order has been placed successfully.\nOrder ID: ${templateParams.order_id}`,
                showConfirmButton: true,
                confirmButtonText: "Track Order",
                confirmButtonColor: "#2563eb",
                showCancelButton: true,
                cancelButtonText: "Close",
                cancelButtonColor: "#ef4444",
                timer: 3000,
                timerProgressBar: true,
            }).then(() => {

                const duration = 5 * 1000;
                const end = Date.now() + duration;

                (function frame() {
                    confetti({
                        particleCount: 30,
                        angle: 90,
                        spread: 30,
                        startVelocity: 20,
                        origin: {
                            x: Math.random(),
                            y: 1.2
                        },
                        gravity: -0.3,
                        colors: [
                            "#FF0000",
                            "#00FF00",
                            "#0000FF",
                            "#FFFF00",
                            "#FF69B4"
                        ],
                        shapes: ["circle"]
                    });

                    if (Date.now() < end) {
                        requestAnimationFrame(frame);
                    }
                })();

            });
        })
        .catch((error) => {
            console.error('EmailJS error:', error);

            Swal.fire({
                icon: "error",
                title: "Email Sending Failed!",
                text: "Please try again.",
                confirmButtonText: "OK",
                confirmButtonColor: "#ef4444"
            });
        });
    };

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

                            <div style={{ marginTop: '25px' }}>
                                <label>
                                    📧 Enter your Gmail to receive order confirmation
                                </label>

                                <input
                                    type="email"
                                    value={customerEmail}
                                    onChange={(e) => setCustomerEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    style={{
                                        width: '100%',
                                        padding: '12px',
                                        marginTop: '10px',
                                        boxSizing: 'border-box'
                                    }}
                                />
                            </div>

                            <button
                                className="checkout-btn"
                                style={{ marginTop: '15px' }}
                                onClick={handleCheckout}
                            >
                                ✅ Checkout & Send Email
                            </button>
                        </div>
                    </aside>
                </div>
            )}
        </section>
    );
}
