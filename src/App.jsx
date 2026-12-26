
import React from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Home from './Home';
import Veg from './Veg';
import NonVeg from './NonVeg';
import Desserts from './Desserts';
import Drinks from './Drinks';
import AboutUs from './AboutUs';
import Cart from './Cart';

import Register from './Register';
import Login from './Login';

import './App.css';

export default function App() {
    const count = useSelector(s =>
        s.cart.reduce((n, x) => n + x.quantity, 0)
    );

    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    const logoutLogics = () => {
        localStorage.removeItem("loggedInUser");
        window.location.reload();
    };

    return (
        <BrowserRouter>
            <div className="site">

                <header className="navbar">
                    <Link to="/home" className="brand">
                        food<span>ie.</span>
                        <small>GOOD FOOD, GOOD MOOD</small>
                    </Link>

                    <nav>
                        {[
                            ['/home', 'Home'],
                            ['/veg', 'Veg'],
                            ['/nonveg', 'Non-Veg'],
                            ['/desserts', 'Desserts'],
                            ['/drinks', 'Drinks'],
                            ['/aboutus', 'About Us']
                        ].map(([to, label]) =>
                            <NavLink key={to} to={to}>
                                {label}
                            </NavLink>
                        )}

                        <NavLink className="cart-link" to="/cart">
                            🛒 Cart <b>{count}</b>
                        </NavLink>

                        <NavLink to="/register">Register</NavLink>

                        {user ? (
                            <>
                                <span>Welcome {user.name}</span>
                                <button onClick={logoutLogics}>Logout</button>
                            </>
                        ) : (
                            <NavLink to="/login">Login</NavLink>
                        )}
                    </nav>
                </header>

                <main>
                    <Routes>
                        <Route path="/" element={<Navigate to="/home" replace />} />
                        <Route path="/home" element={<Home />} />
                        <Route path="/veg" element={<Veg />} />
                        <Route path="/nonveg" element={<NonVeg />} />
                        <Route path="/desserts" element={<Desserts />} />
                        <Route path="/drinks" element={<Drinks />} />
                        <Route path="/aboutus" element={<AboutUs />} />
                        <Route path="/cart" element={<Cart />} />

                        <Route path="/register" element={<Register />} />
                        <Route path="/login" element={<Login />} />
                    </Routes>
                </main>

                <footer>
                    © 2026 Foodie. Made with ❤️ for food lovers.
                </footer>

                <ToastContainer
                    position="top-right"
                    autoClose={2000}
                />

            </div>
        </BrowserRouter>
    );
}
