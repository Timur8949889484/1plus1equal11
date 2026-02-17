import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import AddAddressPage from "./components/AddAddressPage";
import AddDescriptionPage from "./components/AddDescriptionPage";
import ViewApartPage from "./components/ViewApartPage";
import { useApartments } from "./hooks/useApartments";
import "./components/styles.css";

function App() {
  const {
    apartments,
    currentApart,
    updateCurrentApart,
    saveApartment,
    deleteApartment,
    theme,
    toggleTheme,
  } = useApartments();

  return (
    <Router>
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "light" ? (
          <i className="fa-solid fa-moon"></i>
        ) : (
          <i className="fa-solid fa-sun"></i>
        )}
      </button>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/add_apart_address"
          element={
            <AddAddressPage
              apartment={currentApart}
              updateApartment={updateCurrentApart}
            />
          }
        />

        <Route
          path="/add_description_apart"
          element={
            <AddDescriptionPage
              apartment={currentApart}
              updateApartment={updateCurrentApart}
              saveApartment={saveApartment}
            />
          }
        />

        <Route
          path="/view_apart"
          element={
            <ViewApartPage
              apartments={apartments}
              deleteApartment={deleteApartment}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
