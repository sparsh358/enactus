import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { Toaster } from "./components/ui/sonner";
import { SplashScreen } from "./components/SplashScreen";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { PhotoMovingStrip } from "./components/PhotoMovingStrip";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Impact from "./pages/Impact";
import Contact from "./pages/Contact";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  return (
    <div className="App">
      <SplashScreen onComplete={handleSplashComplete} />
      <motion.div
        initial={{ opacity: 0 }}
        animate={showSplash ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <BrowserRouter>
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:projectId" element={<ProjectDetail />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <PhotoMovingStrip />
          <Footer />
          <Toaster position="top-right" />
        </BrowserRouter>
      </motion.div>
    </div>
  );
}

export default App;
