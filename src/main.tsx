import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { DemoProvider } from "./hooks/useDemoStore";
import { ToastProvider } from "./components/Toast";
import { AppRoutes } from "./routes/AppRoutes";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <DemoProvider>
          <AppRoutes />
        </DemoProvider>
      </ToastProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
