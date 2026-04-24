import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Index from "./pages/Home";
import About from "./pages/About"
import Footer from "./components/Footer";

export default function App() {
  
  return (
    <Router>
      <Header/>
      
      <Routes>
        <Route exact path="/index" element={<Index />} />
        <Route path="/gioithieu" element={<About/>} />
        <Route path="/lienhe" element={<h1>Contact</h1>} />
        <Route path="*" element={<h1>Page Not Found</h1>} />
        <Route path="/detail/:id" element={<detail/>} />

      </Routes>

      <Footer />
    </Router>
  );
}
