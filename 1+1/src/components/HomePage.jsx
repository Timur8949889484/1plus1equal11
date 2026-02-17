import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => (
  <div className="container">
    <div className="header-flex">
      <h1>О нас</h1>
      <Link to="/add_apart_address">
        <button>Добавить квартиру</button>
      </Link>
    </div>
    <p>
      Мы помогаем находить уютное жилье. Начните регистрацию вашей квартиры
      прямо сейчас!
    </p>

    <div
      style={{
        marginTop: "20px",
        borderTop: "1px solid #eee",
        paddingTop: "20px",
      }}
    >
      <Link to="/view_apart">
        <button className="secondary-button">
          Посмотреть сохраненные квартиры
        </button>
      </Link>
    </div>
  </div>
);

export default HomePage;
