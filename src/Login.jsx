
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {
    const { register, handleSubmit, reset } = useForm();

    const navigate = useNavigate();

    let loginLogics = (loginData) => {
        const registeredUsers =
            JSON.parse(localStorage.getItem("users")) || [];

        const validUser = registeredUsers.find(
            (user) =>
                user.email === loginData.email &&
                user.password === loginData.password
        );

        if (validUser) {
            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(validUser)
            );

            alert("Login successful!");
            navigate("/home");
            window.location.reload();
        } else {
            alert("Login failed! Please check your details.");
            reset();
        }
    };

    return (
        <div className="login-page">
            <h2>Login</h2>

            <form onSubmit={handleSubmit(loginLogics)}>
                <input
                    type="email"
                    placeholder="Enter Email"
                    {...register("email", { required: true })}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    {...register("password", { required: true })}
                />

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;
