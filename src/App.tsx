import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import AppShell from "@/components/AppShell";
import ScrollToTop from "@/components/ScrollToTop";
import Home from "@/pages/Home";
import Treatments from "@/pages/Treatments";
import Gallery from "@/pages/Gallery";
import About from "@/pages/About";
import Contact from "@/pages/Contact";

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <AppShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/treatments" element={<Treatments />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </HashRouter>
  );
}
