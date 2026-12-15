
import React from 'react';
import './App.css';

export default function AboutUs() {
  return (
    <section className="about-page">

      <span className="eyebrow">
        OUR STORY
      </span>

      <h1>
        More than food.
        <br />
        <em>It's a feeling.</em>
      </h1>

      <p>
        Foodie started with one simple idea:
        everyone deserves a delicious meal that
        makes their day better. We bring together
        much-loved classics, fresh ingredients and
        the joy of sharing good food.
      </p>

      <div className="about-values">

        <div>
          <b>01</b>
          <h3>Fresh always</h3>
          <p>
            We celebrate flavourful ingredients
            and meals prepared with care.
          </p>
        </div>

        <div>
          <b>02</b>
          <h3>Made for you</h3>
          <p>
            A menu with comforting favourites
            and something new to discover.
          </p>
        </div>

        <div>
          <b>03</b>
          <h3>Food with joy</h3>
          <p>
            Every order is a chance to make
            an ordinary day special.
          </p>
        </div>

      </div>

    </section>
  );
}
