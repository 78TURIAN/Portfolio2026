import Home from "./pages/Home";
import Api from "./pages/Api";

import iconeJour from "./assets/images/logo/logojour/android-chrome-512x512.png";
import iconeNuit from "./assets/images/logo/logonuit/android-chrome-512x512.png";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

function setFavicon(href) {
  let link = document.querySelector("link[rel='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.href = href;
}

function LoadApp() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    setFavicon(theme === "dark" ? iconeNuit : iconeJour);
  }, [theme]);

  return (
    <Routes>
      <Route path="/" element={<Home theme={theme} setTheme={setTheme} />} />
      <Route path="/api" element={<Api theme={theme} setTheme={setTheme} />} />
    </Routes>
  );
}

export default function App() {
  return <LoadApp />;
}
