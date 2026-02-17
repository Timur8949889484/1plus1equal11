import { useState, useEffect } from "react";

export const useApartments = () => {
  const [apartments, setApartments] = useState(() => {
    const saved = localStorage.getItem("apartmentsList");
    return saved ? JSON.parse(saved) : [];
  });

  const [currentApart, setCurrentApart] = useState({
    address: "",
    house_num: "",
    square: "",
    description: "",
    image: null,
  });

  useEffect(() => {
    localStorage.setItem("apartmentsList", JSON.stringify(apartments));
  }, [apartments]);

  const updateCurrentApart = (newData) => {
    setCurrentApart((prev) => ({ ...prev, ...newData }));
  };

  const saveApartment = () => {
    const newApart = { ...currentApart, id: Date.now() };
    setApartments((prev) => [...prev, newApart]);
    setCurrentApart({
      address: "",
      house_num: "",
      square: "",
      description: "",
      image: null,
    });
  };

  const deleteApartment = (id) => {
    setApartments((prev) => prev.filter((apart) => apart.id !== id));
  };

  const [theme, setTheme] = useState(() => {
    return sessionStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    sessionStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return {
    apartments,
    currentApart,
    updateCurrentApart,
    saveApartment,
    deleteApartment,
    theme,
    toggleTheme,
  };
};
