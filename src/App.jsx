// src/App.jsx

import React, { useState, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Route-based lazy loading
const Home = React.lazy(() => import("./pages/Home"));
const About = React.lazy(() => import("./components/About"));
const Contact = React.lazy(() => import("./components/Contact"));

// Button-based lazy loading (manually triggered)
const LazyAbout = React.lazy(() => import("./components/About"));
const LazyContact = React.lazy(() => import("./components/Contact"));

function App() {
  const [showAbout, setShowAbout] = useState(false);
  const [showContact, setShowContact] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-2xl font-bold mb-4">Lazy Loading Demo</h1>

        {/* Navigation */}
        <nav className="space-x-4 mb-6">
          <Link to="/" className="text-blue-600 hover:underline">Home</Link>
          <Link to="/about" className="text-blue-600 hover:underline">About</Link>
          <Link to="/contact" className="text-blue-600 hover:underline">Contact</Link>
        </nav>

        {/* Route-based Lazy Loading */}
        <Suspense fallback={<p className="text-white bg-amber-500">Loading page...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>

        <hr className="my-6" />

        {/* Button-based Lazy Loading */}
        <h2 className="text-xl font-semibold mb-2">Button-based Lazy Loading</h2>
        <button
          onClick={() => setShowAbout(!showAbout)}
          className="px-4 py-2 bg-green-500 text-white rounded mr-2"
        >
          Toggle About
        </button>
        <button
          onClick={() => setShowContact(!showContact)}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Toggle Contact
        </button>

        <div className="mt-4 space-y-4">
          <Suspense fallback={<p className="bg-orange-500 text-2xl text-bold">Loading component...</p>}>
            {showAbout && <LazyAbout />}
            {showContact && <LazyContact />}
          </Suspense>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
