
import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import { dishes } from './data';
import { toast } from 'react-toastify';
import './Drinks.css';

export default function Drinks() {
    const dispatch = useDispatch();

    return (
        <section className="menu-page">
            <div className="menu-intro">
                <span className="eyebrow">REFRESH YOURSELF</span>
                <h1>Refreshing <em>drinks.</em></h1>
                <p>Cool, refreshing and delicious drinks for every mood.</p>
            </div>

            <div className="dish-grid">
                {dishes.filter(d => d.category === 'drink').map(d => (
                    <article className="dish-card" key={d.id}>
                        <img
                            src={d.image}
                            alt={d.name}
                            onError={e => e.currentTarget.src = 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800'}
                        />

                        <div className="dish-info">
                            <span>🥤 {d.tag}</span>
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
