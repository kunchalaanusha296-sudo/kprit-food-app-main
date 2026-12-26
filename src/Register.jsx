
import React from "react";
import { useForm } from "react-hook-form";

function Register() {
    const { register, handleSubmit, reset } = useForm();

    let registerLogics = (userdata) => {
        let users = JSON.parse(localStorage.getItem("users")) || [];

        users.push(userdata);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful!");
        reset();
    };

    return (
        <div className="register-page">
            <h2>Create Account</h2>

            <form onSubmit={handleSubmit(registerLogics)}>
                <input
                    type="text"
                    placeholder="Enter User name"
                    {...register("name", { required: true })}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    {...register("password", { required: true })}
                />

                <input
                    type="email"
                    placeholder="Enter Email Address"
                    {...register("email", { required: true })}
                />

                <input
                    type="tel"
                    placeholder="Phone Number"
                    {...register("phone", { required: true })}
                />

                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Register;
