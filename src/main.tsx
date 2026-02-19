import { createRoot } from "react-dom/client";
import App from "./App";
import FullPageLoader from "./components/FullPageLoader";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <>
    <FullPageLoader />
    <App />
  </>
);

