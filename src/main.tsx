import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import MainPage from "./App";

import "./styles.css";

const root = document.getElementById("root")!;
const app = (
	<StrictMode>
		<MainPage />
	</StrictMode>
);

if (import.meta.env.PROD) {
	hydrateRoot(root, app);
} else {
	createRoot(root).render(app);
}
