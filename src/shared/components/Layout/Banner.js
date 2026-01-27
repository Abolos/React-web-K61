import React, { useEffect, useState } from "react";
import { getBanners } from "../../../services/Api";
import { getImageBanner } from "../../ultils";
const Banner = () => {
  const [banners, setBanners] = useState([]);
  const fetchBanners = async () => {
    try {
      const resBanners = await getBanners({
        params: {
          sort: -1,
          limit: 6,
        },
      });
      if (resBanners.data.status === "success") {
        setBanners(resBanners.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);
  return (
    <div id="sidebar" className="col-lg-4 col-md-12 col-sm-12">
      <div id="banner">
        {banners.map((item, index) => {
          return (
            <div key={index} className="banner-item">
              <a href="#">
                <img className="img-fluid" src={getImageBanner(item.image)} />
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Banner;
