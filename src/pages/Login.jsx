import { useForm } from "react-hook-form";
import Input from "../components/Input";
import Button from "../components/Button";
import service from "../service";
import storage from "../storage/localStorage";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const user = await service.login(data);
      if (!user) {
        setError("credentials are invalid...");
      } else {
        await storage.setData(user);
        await navigate({ to: "/", replace: true });
      }
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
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
        <Button type="submit" disabled={isSubmitting}>
          {" "}
          {isSubmitting ? "Login..." : "Login"}{" "}
        </Button>
      </form>
      <Link to={"/register"}> create new account !! </Link>
      {error && <p>{error}</p>}
    </div>
  );
}

export default Login;
