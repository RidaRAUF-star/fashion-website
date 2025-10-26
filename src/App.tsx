import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import MenPage from "./components/pages/MenPage";
import WomenPage from "./components/pages/WomenPage";
import KidsPage from "./components/pages/KidsPage";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/men" element={<MenPage />} />
          <Route path="/women" element={<WomenPage />} />
          <Route path="/kids" element={<KidsPage />} />
        </Routes>
        <Toaster />
      </>
    </Suspense>
  );
}

export default App;