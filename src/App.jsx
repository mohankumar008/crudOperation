import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Registration from "./Registration";
import Home from "./Home";
import Database from "./Database";
import Navbar from "./Navbar";

const STORAGE_KEY = "norwood-vale-employees";

function App() {
  const [savedData, setSavedData] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedData));
  }, [savedData]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home count={savedData.length} />} />
        <Route
          path="/registration"
          element={
            <Registration savedData={savedData} setSavedData={setSavedData} />
          }
        />
        <Route
          path="/database"
          element={
            <Database savedData={savedData} setSavedData={setSavedData} />
          }
        />
      </Routes>
    </>
  );
}

export default App;
