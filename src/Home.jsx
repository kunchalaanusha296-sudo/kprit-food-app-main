
import React from 'react';
import { Link } from 'react-router-dom';
import { dishes } from './data';
import './Home.css';

export default function Home() {
  return (
    <>
      <section className="hero">

        <div className="hero-copy">
          <span className="eyebrow">
            FRESH • TASTY • DELIVERED
          </span>

          <h1>
            Your cravings,
            <br />
            <em>our mission.</em>
          </h1>

          <p>
            Discover delicious meals made with love
            and delivered straight to your door.
          </p>

          <div className="hero-actions">
            <Link to="/veg" className="primary-btn">
              Explore menu ↗
            </Link>

            <Link to="/nonveg" className="text-btn">
              Order non-veg
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <b>30 min</b>
              <small>Average delivery</small>
            </div>

            <div>
              <b>4.8 ★</b>
              <small>Customer rating</small>
            </div>

            <div>
              <b>100%</b>
              <small>Fresh ingredients</small>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1200"
            alt="Delicious food spread"
          />

          <div className="image-note">
            Made fresh, just for you ✨
          </div>
        </div>

      </section>

      <section className="section">

        <div className="section-heading">
          <div>
            <span className="eyebrow">
              THE CROWD FAVOURITES
            </span>

            <h2>
              Popular <em>right now</em>
            </h2>
          </div>

          <Link to="/veg">
            View all dishes →
          </Link>
        </div>

        <div className="dish-grid">
          {dishes.slice(0, 4).map(d => (
            <article className="dish-card" key={d.id}>

              <img
                src={d.image}
                alt={d.name}
                onError={e =>
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1547592180-85f173990554?w=800'
                }
              />

              <div className="dish-info">
                <span>{d.tag}</span>
                <h3>{d.name}</h3>
                <b>₹{d.price}</b>
              </div>

            </article>
          ))}
        </div>

      </section>

      <section className="promo">

        <div>
          <span className="eyebrow">
            A LITTLE SOMETHING FOR EVERYONE
          </span>

          <h2>
            Good food brings
            <br />
            people together.
          </h2>
        </div>

        <Link to="/aboutus" className="primary-btn">
          Our story ↗
        </Link>

      </section>
    </>
  );
}
