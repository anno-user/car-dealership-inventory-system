import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import AppProviders from "./app/providers";
import { Toaster } from "react-hot-toast";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <AppProviders>
            <>
                <App />

                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 3000,
                        style: {
                            background: "#ffffff",
                            color: "#111827",
                            border: "1px solid #e5e7eb",
                            borderRadius: "12px",
                        },
                    }}
                />
            </>
        </AppProviders>
    </React.StrictMode>,
);