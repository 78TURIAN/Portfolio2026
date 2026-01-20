import Home from "./pages/Home";
import Api from "./pages/Api";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function LoadApp() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/api" element={<Api />} />
    </Routes>
  );
}

export default function App() {
  return <LoadApp />;
}
