import { createFileRoute } from "@tanstack/react-router";
import ViewProfile from "../pages/ViewProfile.jsx";

export const Route = createFileRoute("/profile")({
  component: ViewProfile,
});
