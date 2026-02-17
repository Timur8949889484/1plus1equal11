import React from "react";
import { Link } from "react-router-dom";

const ViewApartPage = ({ apartments, deleteApartment }) => {
  return (
    <div className="container" style={{ maxWidth: "800px" }}>
      <h2>Список всех квартир ({apartments.length})</h2>

      {apartments.length === 0 ? (
        <p>Квартир пока нет.</p>
      ) : (
        apartments.map((apart) => (
          <div
            key={apart.id}
            className="card"
            style={{ marginBottom: "20px", position: "relative" }}
          >
            <button
              onClick={() => deleteApartment(apart.id)}
              className="delete-btn"
            >
              Удалить
            </button>
            <p>
              <strong>Адрес:</strong> {apart.address}
            </p>
            <p>
              <strong>Дом:</strong> {apart.house_num}
            </p>
            <p>
              <strong>Площадь:</strong> {apart.square} м²
            </p>
            <p>
              <strong>Описание:</strong> {apart.description}
            </p>
            {apart.image && (
              <div style={{ marginBottom: "15px" }}>
                <img
                  src={apart.image}
                  alt="Apartment"
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />
              </div>
            )}
          </div>
        ))
      )}

      <Link to="/" className="back-link">
        ← На главную
      </Link>
    </div>
  );
};

export default ViewApartPage;
