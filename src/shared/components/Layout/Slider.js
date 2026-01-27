import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { getSliders } from "../../../services/Api";
import { getImageSliders } from "../../ultils";
const Slider = () => {
  const [sliders, setSliders] = useState([]);
  const fetchSlders = async () => {
    try {
      const resSliders = await getSliders({
        params: {
          sort: -1,
          limit: 3,
        },
      });
      if (resSliders.data.status === "success") {
        setSliders(resSliders.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchSlders();
  }, []);
  return (
    <div id="slide" className="carousel slide" data-ride="carousel">
      {/* Indicators */}
      <ul className="carousel-indicators">
        {sliders.map((item, index) => {
          return (
            <li
              key={index}
              data-target="#slide"
              data-slide-to={index}
              className={index == 0 ? "active" : ""}
            />
          );
        })}
      </ul>
      {/* The slideshow */}
      <div className="carousel-inner">
        {sliders.map((item, index) => {
          return (
            <div
              key={index}
              className={index == 0 ? "carousel-item active" : "carousel-item"}
            >
              <img src={getImageSliders(item.image)} alt="Vietpro Academy" />
            </div>
          );
        })}
      </div>
      {/* Left and right controls */}
      <a className="carousel-control-prev" href="#slide" data-slide="prev">
        <span className="carousel-control-prev-icon" />
      </a>
      <a className="carousel-control-next" href="#slide" data-slide="next">
        <span className="carousel-control-next-icon" />
      </a>
    </div>
  );
};

export default Slider;
