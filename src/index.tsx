import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./app";
import "./index.css";

// if ("serviceWorker" in navigator) {
//   window.addEventListener("load", () => {
//     navigator.serviceWorker
//       .register("/sw.js")
//       .then((registration: ServiceWorkerRegistration) => {
//         console.log("Service Worker зарегистрирован:", registration);
//       })
//       .catch((error: any) => {
//         console.log("Ошибка регистрации Service Worker:", error);
//       });
//   });
// }

const root = ReactDOM.createRoot(
	document.getElementById("root") as HTMLElement
);
root.render(<App />);
