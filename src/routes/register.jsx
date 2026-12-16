import { createFileRoute } from "@tanstack/react-router";
import Register from "../pages/Register.jsx";

export const Route = createFileRoute("/register")({
  component: Register,
});
