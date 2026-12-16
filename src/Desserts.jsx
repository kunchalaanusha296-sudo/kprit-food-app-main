
import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import { dishes } from './data';
import { toast } from 'react-toastify';
import './Desserts.css';

export default function Desserts() {
    const dispatch = useDispatch();

    return (
        <section className="menu-page">
            <div className="menu-intro">
                <span className="eyebrow">SWEET MOMENTS</span>
                <h1>Delicious <em>desserts.</em></h1>
                <p>End your meal with something sweet, creamy and delightful.</p>
            </div>

            <div className="dish-grid">
                {dishes.filter(d => d.category === 'dessert').map(d => (
                    <article className="dish-card" key={d.id}>
                        <img
                            src={d.image}
                            alt={d.name}
                            onError={e => e.currentTarget.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800'}
                        />

                        <div className="dish-info">
                            <span>🍰 {d.tag}</span>
                            <h3>{d.name}</h3>

                            <div className="dish-bottom">
                                <b>₹{d.price}</b>

                                <button onClick={() => {
                                    dispatch(addToCart(d));
                                    toast.success(`Product ${d.name} added to cart successfully!`);
                                }}>
                                    Add +
                                </button>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
