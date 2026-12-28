import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { configureAuthInterceptor } from "./api/authInterceptor.ts";
import { router } from "./routes/index.tsx";
import { queryClient } from "./lib/queryClient.ts";

configureAuthInterceptor(() => {
  queryClient.clear();
  void router.navigate("/login", { replace: true });
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
