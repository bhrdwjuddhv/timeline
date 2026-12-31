import React from "react";

import ReactDOM from "react-dom/client";

import App from "./App.jsx";

import MaintenancePage from "./app/maintenancePage.jsx";

import { ThemeProvider } from "./app/providers/ThemeContext.jsx";

import "./index.css";

import "bootstrap-icons/font/bootstrap-icons.css";

import {
    Provider,
} from "react-redux";

import store from "@/store/store.js";

/* Set VITE_MODE=maintenance and redeploy: Vite reads it at build time. */
const maintenance = import.meta.env.VITE_MODE?.trim().toLowerCase() === "maintenance";

ReactDOM
    .createRoot(
        document.getElementById("root")
    )
    .render(

        maintenance ? (
            <ThemeProvider>
                <MaintenancePage />
            </ThemeProvider>
        ) : (
            <Provider store={store}>
                <App />
            </Provider>
        )
    );