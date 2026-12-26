import { renderToString } from "react-dom/server";

import MainPage from "./App";

export function render() {
	return renderToString(<MainPage />);
}
