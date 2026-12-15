
import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import { dishes } from './data';
import { toast } from 'react-toastify';
import './Veg.css';

export default function Veg() {
    const dispatch = useDispatch();

    return (
        <section className="menu-page">
            <div className="menu-intro">
                <span className="eyebrow">FRESH FROM THE GARDEN</span>
                <h1>Vegetarian <em>delights.</em></h1>
                <p>Colourful, wholesome and full of flavour. Find your new favourite.</p>
            </div>

            <div className="dish-grid">
                {dishes.filter(d => d.category === 'veg').map(d => (
                    <article className="dish-card" key={d.id}>
                        <img
                            src={d.image}
                            alt={d.name}
                            onError={e => e.currentTarget.src = 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800'}
                        />

                        <div className="dish-info">
                            <span>🥬 {d.tag}</span>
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
