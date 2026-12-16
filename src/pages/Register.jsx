import { useForm } from "react-hook-form";
import Input from "../components/Input";
import Button from "../components/Button";
import service from "../service";
import storage from "../storage/localStorage";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onSubmit" });

  const [error, setError] = useState("");

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const user = await service.register(data);
      if (user) {
        const userData = await service.login({
          username: data.username,
          password: data.password,
        });
        if (!userData) {
          setError("Credentials are invalid try again...");
        } else {
          await storage.setData(userData);
          await navigate({ to: "/", replace: true });
        }
      }
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="email">Email</label>
        <Input
          name="email"
          type="email"
          aria-invalid={errors.email ? "true" : "false"}
          {...register("email", {
            required: "Email is required Field",
            pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
        <hr />
        <label htmlFor="username">Username</label>
        <Input
          name="username"
          type="text"
          aria-invalid={errors.username ? "true" : "false"}
          {...register("username", { required: "Username is required field" })}
        />
        {errors.username && <p>{errors.username.message}</p>}
        <hr />
        <label htmlFor="password">Password</label>
        <Input
          name="password"
          type="password"
          aria-invalid={errors.password ? "true" : "false"}
          {...register("password", {
            required: "password is required field",
            maxLength: 10,
            minLength: 8,
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}
        <hr />
        <label htmlFor="select">Role</label>
        <select
          name="role"
          id="role"
          aria-invalid={errors.role ? "true" : "false"}
          {...register("role", {
            required: "role is required",
          })}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="guest">guest</option>
        </select>
        {errors.role && <p>{errors.role.message}</p>}
        <hr />
        <Button type="submit" disabled={isSubmitting}>
          {" "}
          {isSubmitting ? "Register..." : "Register"}{" "}
        </Button>
      </form>
      <Link to={"/login"}>Have you already account !!</Link>
      {error && <p>{error}</p>}
    </div>
  );
}

export default Register;
