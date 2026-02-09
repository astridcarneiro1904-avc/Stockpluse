import { BrowserRouter, Routes, Route } from "react-router-dom";
import Portfolio from "./pages/Dashboard";
import Market from "./pages/Market";
import Stock from "./pages/Stock";
import Watchlist from "./pages/Watchlist";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/market" element={<Market />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/stock/:symbol" element={<Stock />} />
      </Routes>
    </BrowserRouter>
  );
}
