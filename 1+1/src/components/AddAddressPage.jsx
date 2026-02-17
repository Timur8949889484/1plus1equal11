import React from "react";
import { useNavigate } from "react-router-dom";

const AddAddressPage = ({ apartment, updateApartment }) => {
  const navigate = useNavigate();

  const addressRegex = /^[a-zа-я\s]+$/i;
  const houseRegex = /^\d+$/;

  const handleChange = (e) => {
    updateApartment({ [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    const { address, house_num, square } = apartment;
    const errors = [];

    if (!address.trim() || !house_num.trim() || !square) {
      alert("Нужно, чтобы все поля были заполнены!");
      return;
    }

    const isAddressInvalid = !addressRegex.test(address);
    const isHouseInvalid = !houseRegex.test(house_num);

    if (isAddressInvalid) {
      errors.push("В адресе разрешены только буквы");
    }
    if (isHouseInvalid) {
      errors.push("В номере дома разрешены только цифры");
    }

    if (errors.length > 0) {
      alert(errors.join("\n"));
      return;
    }

    navigate("/add_description_apart");
  };

  const getAddressClass = () => {
    if (!apartment.address) return "";
    return !addressRegex.test(apartment.address) ? "input-error" : "";
  };

  const getHouseClass = () => {
    if (!apartment.house_num) return "";
    return !houseRegex.test(apartment.house_num) ? "input-error" : "";
  };

  return (
    <div className="container">
      <h2>Шаг 1: Адрес</h2>
      <div className="form-group">
        <label>Адрес:</label>
        <input
          name="address"
          autoComplete="off"
          className={getAddressClass()}
          placeholder="Например: Ленина"
          value={apartment.address}
          onChange={handleChange}
        />

        <label>Номер дома:</label>
        <input
          name="house_num"
          autoComplete="off"
          className={getHouseClass()}
          placeholder="Например: 45"
          value={apartment.house_num}
          onChange={handleChange}
        />

        <label>Площадь (м²):</label>
        <input
          name="square"
          type="number"
          placeholder="Площадь"
          value={apartment.square}
          onChange={handleChange}
        />

        <button onClick={handleNext}>Далее</button>
      </div>
    </div>
  );
};

export default AddAddressPage;
