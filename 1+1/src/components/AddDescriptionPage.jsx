import React from "react";
import { useNavigate } from "react-router-dom";

const AddDescriptionPage = ({ apartment, updateApartment, saveApartment }) => {
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateApartment({ image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFinish = () => {
    if (!apartment.description.trim()) {
      alert("Добавьте описание квартиры!");
      return;
    }
    saveApartment();
    navigate("/view_apart");
  };

  return (
    <div className="container">
      <h2>Шаг 2: Описание и Фото</h2>
      <div className="form-group">
        <label>Описание:</label>
        <textarea
          placeholder="Введите описание..."
          spellCheck="false"
          value={apartment.description}
          onChange={(e) => updateApartment({ description: e.target.value })}
          rows="4"
        />

        <label>Фото квартиры:</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ border: "none", padding: "0" }}
        />

        {apartment.image && (
          <img
            src={apartment.image}
            alt="Preview"
            style={{ width: "100%", borderRadius: "8px", marginTop: "10px" }}
          />
        )}

        <button onClick={handleFinish} style={{ marginTop: "20px" }}>
          Добавить квартиру
        </button>
      </div>
    </div>
  );
};

export default AddDescriptionPage;
