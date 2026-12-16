
import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import { dishes } from './data';
import { toast } from 'react-toastify';
import './NonVeg.css';

export default function NonVeg() {
    const dispatch = useDispatch();

    return (
        <section className="menu-page">
            <div className="menu-intro">
                <span className="eyebrow">RICH • HEARTY • SATISFYING</span>
                <h1>Non-veg <em>favourites.</em></h1>
                <p>Big flavours, satisfying bites and meals worth looking forward to.</p>
            </div>

            <div className="dish-grid">
                {dishes.filter(d => d.category === 'nonveg').map(d => (
                    <article className="dish-card" key={d.id}>
                        <img
                            src={d.image}
                            alt={d.name}
                            onError={e => e.currentTarget.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800'}
                        />

                        <div className="dish-info">
                            <span>🍗 {d.tag}</span>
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
